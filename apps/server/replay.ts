import {sql} from 'kysely'
import {createHmac} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
import {Parser} from 'htmlparser2'
import {prefix,type Row} from '../../packages/storage/projection.ts'
import type {WorldStore,Turn} from '../../packages/storage/postgres.ts'
import {clipText as clipReplayText} from '../../packages/engine/excerpt.mjs'
import {at} from '../../packages/engine/values.mjs'
import {event} from '../../packages/engine/events.mjs'
import type {Context} from '../../packages/engine/game.mjs'
import {tones,type ReplayFrame,type Run} from '../../packages/protocol/replay.ts'
import {Notice,json,value,type Request,type Response,type Caller} from './contracts.ts'

const ignored=new Set('script style link audio video option noscript template iframe object svg canvas select textarea'.split(' '))
const block=new Set('p br section h1 h2 h3 h4 h5 tr article div li hr button'.split(' '))
export {clipReplayText}
function visible(markup:string,focus:string|RegExp=''){
  const runs:Run[]=[]
  let total=0,depth=0,fieldDepth=0
  const stack:{tone:string,exclude:boolean,include:boolean}[]=[]
  const add=(t:string,tone?:string)=>{
    if(!t||total>=24000||runs.length>1600)return
    t=t.slice(0,24000-total)
    total+=t.length
    const last=runs.at(-1)
    if(t==='\n'&&(!last||last.t.endsWith('\n')))return
    // A translated sentence can reorder its fields. A colour change inside
    // one must not turn its parameters into fragments of the JSON envelope.
    if(last&&(fieldDepth>0||last.tone===tone))last.t+=t
    else runs.push(tone?{t,tone}:{t})
    if(t.includes('⟪r'))for(const m of t.matchAll(/⟪r(\d{5})⟫/g)){
      if(m[1]==='99999')fieldDepth=Math.max(0,fieldDepth-1)
      else if(m[1]!=='00000')fieldDepth++
    }
  }
  const parse=new Parser({
    onopentag(name,attrs){
      const parent=stack.at(-1)
      const classes=(attrs.class??'').split(/\s+/)
      const include=!focus||!!parent?.include||(typeof focus==='string'?
        attrs.id===focus||classes.includes(focus):focus.test(attrs.id||''))
      const exclude=!!parent?.exclude||ignored.has(name)||Object.hasOwn(attrs,'hidden')||
        /display:\s*none/i.test(attrs.style||'')||depth>120
      const tone=classes.find(c=>tones.has(c))??parent?.tone??''
      stack.push({include,exclude,tone})
      depth++
      if(!include||exclude)return
      if(block.has(name))add('\n')
      if(name==='input'&&/^(?:button|submit)$/i.test(attrs.type||'')&&attrs.value)add('〔'+attrs.value+'〕','blue')
      if(name==='img'&&attrs.alt)add(attrs.alt.slice(0,150),tone||undefined)
    },
    ontext(text){
      const node=stack.at(-1)
      if(node?.exclude||focus&&!node?.include)return
      const t=text.replace(/\s+/g,' ')
      if(t.trim())add(t,node?.tone||undefined)
    },
    onclosetag(name){
      const node=stack.pop()
      depth--
      if(node?.include&&!node.exclude&&block.has(name))add('\n')
    }
  })
  parse.end(markup)
  if(runs.at(-1)?.t==='\n')runs.pop()
  const tail=runs.at(-1)
  if(tail&&(total>=24000||runs.length>1600))tail.t=clipReplayText(tail.t,tail.t.length)
  return runs
}
const str=(v:unknown)=>typeof v==='string'?v:''
const label=(v:unknown)=>clipReplayText(visible(str(v)).map(r=>r.t).join('').trim(),180)
const numbers='hp mhp sp msp rage ss mss money att def lvl exp skillpoint killnum wp wk wg wc wd wf pls icon'.split(' ')
const slots='wep wep2 arb arh ara arf art itm0 itm1 itm2 itm3 itm4 itm5 itm6'.split(' ')
// A recording belongs to the account that joined the match, but its camera
// follows that player's controlled character. Never trust a request field
// or a target in the battle context as proof of ownership.
function perspective(turn:Turn,user:Caller,ctx:Context,bucket:string,master:Row){
  const pid=ctx.replayView?.pid||Number(at(ctx.globals.pdata,'pid'))
  if(!Number.isSafeInteger(pid)||pid<=0||pid===Number(master.pid))return master
  const body=turn.view.read('SELECT * FROM '+bucket+' WHERE type=0 AND pid=?',pid)[0]
  if(!body)return master
  try{
    const meta=JSON.parse(String(body.clbpara))
    if(user.ruleset==='ANOTHER'){
      if(meta?.another?.owner===user.username&&Number(meta.another.owner_uid)===user.uid)return body
    }else if(meta?.ai_master===user.username)return body
  }catch{ /* Unreadable state cannot authorize another perspective. */ }
  return master
}
function liftPrompt(prompt:Run[],panel:string){
  const cards=visible(panel,'el-recap')
  if(!cards.length)return prompt
  return prompt.length?[...cards,{t:'\n'},...prompt]:cards
}
export function scene(ctx:Context,req:Request,row:Row,atMs:number,actor?:string):ReplayFrame|undefined{
  const g=ctx.globals
  const view=ctx.replayView?.pid===Number(row.pid)?ctx.replayView:undefined
  const subject=view?.subject??(actor&&actor!==row.name?str(row.name):'')
  let markup=ctx.output,ending=false
  let log:Run[]=[],prompt:Run[]=[],place='',weather=''
  if(markup.trimStart().startsWith('{')){
    const res=JSON.parse(markup)
    if(res.error)return
    if(res.url){
      // A stale request after settlement is just a redirect. The command
      // that ended the game carries the item that the actor actually used.
      if(req.page!=='command'||res.url!=='end.php'||g.url!=='end.php'||!ctx.replayEndingItem)return
      const item=label(ctx.replayEndingItem)
      if(!item)return
      log=visible(event('actionUse',{item})+'<br>'+str(res.innerHTML?.log))
      prompt=visible(str(at(g.gwin,Number(g.winmode))))
      markup=''
    }else if(res.html)markup=str(res.html)
    else if(res.innerHTML){
      const ui=res.innerHTML
      log=visible(str(ui.log)||str(ui.notice))
      prompt=visible(str(ui.cmd)||str(ui['dialogue-container']))
      if(ui['elevator-panel'])prompt=liftPrompt(prompt,str(ui['elevator-panel']))
      place=label(ui.pls)
      weather=label(ui['weather-name'])
      markup=''
    }else if(res.page==='game'&&res.playerState){
      // A native client receives a structured scene instead of DOM patches.
      // Capture the same public-facing log and command text. Never serialize
      // the entire response, private inventory metadata or connection fields.
      const ui=at(g.gamedata,'innerHTML')
      log=visible(str(res.actionLog)||str(at(ui,'log')))
      prompt=visible(str(at(ui,'cmd'))||str(at(ui,'dialogue-container'))||str(g.cmd))
      if(ctx.liftCursor)prompt=liftPrompt(prompt,str(at(ui,'elevator-panel')))
      place=label(at(ui,'pls'))
      weather=label(at(ui,'weather-name'))
      markup=''
    }else return
  }
  if(markup){
    const another=markup.includes('id="another-app"')
    if(req.page==='end'||(another&&req.method==='GET'&&markup.includes('an-result'))){
      // Capture only the pages that can be read by stepping through the
      // storyboard. No page counters, footer, forms or alternate journals.
      if(ctx.replayEnding)log=visible(ctx.replayEnding)
      else if(another)log=visible(markup,'an-result')
      else if(Number(row.hp)<=0||Number(row.state)>=6||Number(g.gamestate)===0){
        log=visible(markup,/^op_sht_[0-9]+$/)
        const title=Number(row.hp)<=0?at(g.stateinfo,Number(row.state)):at(g.gwin,Number(g.winmode))
        if(log.length&&title)prompt=visible(str(title))
      }
      if(!log.length)return
      ending=true
    }else if(another){
      log=visible(markup,'an-logs')
      prompt=visible(markup,'an-location')
    }else{
      log=visible(markup,'log')
      prompt=visible(markup,'cmd')
      if(ctx.liftCursor)prompt=liftPrompt(prompt,markup)
    }
  }
  const pick=ctx.liftChoice
  if(pick){
    const summary='letter' in pick?event('elAnswerPick',pick):
      event('elGiftPick',{depth:pick.depth,choice:pick.choice})+'<br>'+pick.text
    log=[...visible(summary),...(log.length?[{t:'\n'},...log]:[])]
  }
  const stats=Object.fromEntries(numbers.map(field=>[field,Number(row[field])||0]))
  if(view)Object.assign(stats,view.stats)
  const gear=slots.map(slot=>{
    const part=slot.startsWith('itm')?'itm':slot
    const digit=part==='itm'?slot.slice(3):''
    const uses=row[part+'s'+digit]
    const count:number|'∞'=uses==='∞'?'∞':Number(uses)||0
    return {slot,name:uses==null||count?label(row[slot]):'',effect:Number(row[part+'e'+digit])||0,count}
  }).filter(v=>v.name)
  const lookup=(key:string,index:unknown)=>label(at(g[key],Number(index)||0))
  const id=value(req.post,'command')||value(req.post,'action')||req.page
  const action=ending?'end':/^[\w.-]{1,60}$/.test(id)?id:'command'
  const location=lookup('plsinfo',row.pls)||label(at(at(g.hplsinfo,Number(row.pgroup)),Number(row.pls)))
  const another=view?.stats.rep!=null
  return {at:atMs,action,stats,gear,log,prompt,...(subject?{subject:label(subject)}:{}),
    place:label(view?.place)||place||location,weather:label(view?.weather)||weather||lookup('wthinfo',g.weather),
    club:another?'':lookup('clubinfo',row.club),pose:another?'':lookup('poseinfo',row.pose),
    tactic:another?'':lookup('tacinfo',row.tactic)}
}
// A pathologically verbose scene cannot cancel the player's action. Trim
// complete text runs only, keeping stats, equipment, action and time.
export function packFrame(frame:ReplayFrame){
  let raw=Buffer.from(JSON.stringify(frame))
  while(raw.length>262144){
    const logBytes=Buffer.byteLength(JSON.stringify(frame.log)),promptBytes=Buffer.byteLength(JSON.stringify(frame.prompt))
    const runs=logBytes>=promptBytes?frame.log:frame.prompt
    if(!runs.length||Math.max(logBytes,promptBytes)<32)throw Error('Replay metadata exceeds frame limit')
    if(runs.length===1){
      const first=runs[0]!
      first.t=clipReplayText(first.t,Math.floor(first.t.length/2))+'…'
    }else{
      runs.length=Math.floor((runs.length-1)/2)
      runs.push({t:'…'})
    }
    raw=Buffer.from(JSON.stringify(frame))
  }
  return raw
}
function unpack(body:Buffer):ReplayFrame{
  return JSON.parse(gunzipSync(body,{maxOutputLength:262144}).toString('utf8'))
}
function matchup({board}:ReplayFrame){
  if(board)return {versus:board.opponent,table:board.kind}
}
const columns=['id','actor','room','round','mode','started','updated','complete','published','frames','bytes'] as const
const info=<T extends {round:number,bytes:number}>(r:T)=>({...r,round:Number(r.round),bytes:Number(r.bytes)})
export class Replays {
  readonly store:WorldStore
  #secret:string
  #lift=new Map<number,string>()
  constructor(store:WorldStore,secret:string){this.store=store;this.#secret=secret}
  private id(user:Caller,row:Row,instance?:string){
    const parts=[user.uid,user.room,user.round,user.ruleset,row.validtime,row.pid]
    // A room number can be recycled within the same second. Keep prior
    // main-arena and legacy archive IDs stable where no instance exists.
    if(user.room&&instance)parts.push(instance)
    const key=parts.join('/')
    return createHmac('sha256',this.#secret).update('replay/'+key).digest('hex').slice(0,32)
  }
  async enabled(uid:number){
    return (await this.store.db.selectFrom('buffalo.recording').select('enabled').where('uid','=',uid).executeTakeFirst())?.enabled??true
  }
  private async cardTable(turn:Turn,user:Caller,duel:NonNullable<Context['replayMatch']>){
    const {board,command}=duel
    const id=createHmac('sha256',this.#secret).update('table/'+user.uid+'/'+duel.match).digest('hex').slice(0,32)
    const done=board.result!=null
    // Repeated status polls must not write new frames, even after a restart.
    // Keep an opaque cursor separately so deleting a finished recording
    // cannot cause a refresh of the same result to recreate the recording.
    const signature=createHmac('sha256',this.#secret).update(id).update(JSON.stringify([board,duel.lines])).digest('hex')
    const last=await this.store.db.selectFrom('buffalo.card_cursor').select('signature').where('uid','=',user.uid).executeTakeFirst()
    if(last?.signature===signature)return
    if(!await this.enabled(user.uid)){
      if(done)turn.onCommit(async db=>{
        await db.updateTable('buffalo.replays').set({complete:true}).where('id','=',id).where('complete','=',false).execute()
      })
      return
    }
    const now=new Date()
    const steps=['start','play','discard','destroy','surrender','end_turn','mirror','accept','draft_battle']
    const frame:ReplayFrame={
      at:now.getTime(),action:'fcg_'+(steps.includes(command)?command:'status'),place:board.opponent,
      weather:'',club:'',pose:'',tactic:'',board,stats:{hp:board.self.hp,att:board.self.attack,def:board.self.defense},
      gear:[],log:visible(duel.lines.join('<br>')),prompt:[]
    }
    turn.onCommit(async db=>{
      await db.insertInto('buffalo.card_cursor').values({uid:user.uid,signature})
        .onConflict(c=>c.column('uid').doUpdateSet({signature})).execute()
    })
    this.append(turn,user,frame,id,now,done)
  }
  async capture(turn:Turn,user:Caller,req:Request,ctx:Context,result:Response){
    if(result.status!==200||!result.data)return
    if(req.page==='fcg'&&user.ruleset==='FCG'&&ctx.replayMatch)return this.cardTable(turn,user,ctx.replayMatch)
    const command=value(req.post,'command')
    const poll=command==='elevator_status'
    if(!['game','command','end'].includes(req.page)||
       req.get.another_poll||command==='flash_status'||(poll&&(!ctx.liftCursor||user.ruleset!=='ELEVATOR'))||
       req.page==='command'&&req.method!=='POST')return
    const bucket=prefix(user.room)+'players'
    turn.view.ensure(bucket)
    const row=turn.view.read('SELECT * FROM '+bucket+' WHERE type=0 AND name=?',user.username)[0]
    if(!row)return
    const done=Number(ctx.globals.gamestate)===0
    const origin=done&&Number(at(ctx.globals.gamevars,'replayOrigin'))
    const id=this.id(origin?{...user,round:origin}:user,row,ctx.roomInstance)
    const cursor=ctx.liftCursor&&id+'/'+ctx.liftCursor
    if(poll&&this.#lift.get(user.uid)===cursor)return
    const active=await this.enabled(user.uid)
    if(!active){
      if(req.page==='game'&&typeof result.data==='string')result.data=result.data.replaceAll('stopRecording()','startRecording()').replace(/(<a\b[^>]*\bdata-bf-record\b[^>]*\bdata-start="([^"]*)"[^>]*>)[^<]*/g,'$1$2')
      return
    }
    const now=new Date()
    const bodyRow=perspective(turn,user,ctx,bucket,row)
    if(ctx.replayView&&ctx.replayView.pid!==Number(bodyRow.pid))return
    const frame=scene(ctx,req,bodyRow,now.getTime(),user.username)
    if(!frame)return
    const owner=origin?{...user,round:Number(ctx.globals.gamenum)}:user
    this.append(turn,owner,frame,id,now,done)
    // Keep an idle panel from generating a film of its countdown. A new
    // worker can start with one fresh visible scene. On rollback allow retry.
    if(cursor||done)turn.afterCommit(()=>{
      this.#lift.delete(user.uid)
      if(!cursor||done)return
      if(this.#lift.size>=8192)this.#lift.delete(this.#lift.keys().next().value!)
      this.#lift.set(user.uid,cursor)
    })
  }
  private append(turn:Turn,user:Caller,frame:ReplayFrame,id:string,now:Date,done:boolean){
    const body=gzipSync(packFrame(frame),{level:3})
    turn.onCommit(async db=>{
      // Viewing the same ending in a second language (or after a restart)
      // should not extend the film. Compare only the public story and actor.
      if(frame.action==='end'){
        const last=await db.selectFrom('buffalo.frames').select(['kind','body'])
          .where('replay','=',id).orderBy('seq','desc').limit(1).executeTakeFirst()
        if(last?.kind==='end'){
          const prior=unpack(last.body)
          if(prior.subject===frame.subject&&JSON.stringify([prior.log,prior.prompt])===JSON.stringify([frame.log,frame.prompt]))return
        }
      }
      const and={updated:now,complete:done}
      const record=await db.insertInto('buffalo.replays').values({id,uid:user.uid,room:user.room,
        round:user.round,mode:user.ruleset,actor:user.username,started:now,...and,published:false,frames:1,bytes:body.length})
        .onConflict(c=>c.column('id').doUpdateSet({...and,round:user.round,frames:sql<number>`"replays".frames+1`,bytes:sql<number>`"replays".bytes+${body.length}`}))
        .returning('frames').executeTakeFirstOrThrow()
      await db.insertInto('buffalo.frames').values({replay:id,seq:record.frames-1,at:now,kind:frame.action,base:true,body}).execute()
    })
  }
  private finished(turn:Turn,r:{room:number,round:number,complete:boolean,mode:string}){
    // Card rooms do not go through the survival round clock. In particular
    // state zero must never let a player publish an unfinished hand.
    if(r.mode==='FCG')return r.complete
    if(r.complete)return true
    const round=turn.view.read('SELECT gamenum,gamestate,gruleset FROM bra_game WHERE groomid=?',r.room)[0]
    return !round||Number(round.gamestate)<10||Number(round.gamenum)!==Number(r.round)||String(round.gruleset||'BUFFALO')!==r.mode
  }
  async route(turn:Turn,req:Request,user?:Caller):Promise<Response>{
    const db=this.store.db,uid=user?.uid
    if(req.page==='v1/recording'){
      if(!uid)throw new Notice('session',401)
      if(req.method==='GET')return json({enabled:await this.enabled(uid)})
      if(!['0','1'].includes(value(req.post,'enabled')))throw new Notice('invalid')
      const enabled=req.post.enabled==='1'
      turn.onCommit(async tx=>{
        await tx.insertInto('buffalo.recording').values({uid,enabled}).onConflict(c=>c.column('uid').doUpdateSet({enabled})).execute()
      })
      return json({enabled})
    }
    if(req.page==='v1/replays'){
      const shared=req.get.scope==='shared'
      if(!shared&&!uid)throw new Notice('session',401)
      const cursor=Math.min(100000,Math.max(0,Number(req.get.start)|0))
      let query=db.selectFrom('buffalo.replays').select(columns)
      query=shared?query.where('published','=',true).where('complete','=',true):query.where('uid','=',uid!)
      const results=await query.orderBy('updated','desc').orderBy('id','desc').offset(cursor).limit(51).execute()
      const page=results.slice(0,50)
      // The first frame holds the public names in all supported languages.
      // Batch only the current page of card matches, after the access check.
      const ids=page.filter(r=>r.mode==='FCG').map(r=>r.id)
      const openings=ids.length?await db.selectFrom('buffalo.frames').select(['replay','body'])
        .where('seq','=',0).where('replay','in',ids).execute():[]
      const opponents=new Map(openings.map(r=>[r.replay,matchup(unpack(r.body))]))
      return json({more:results.length>50,list:page.map(r=>({...info(r),complete:this.finished(turn,r),...opponents.get(r.id)}))})
    }
    const match=/^v1\/replays\/([a-f0-9]{32})$/.exec(req.page)
    if(!match)throw new Notice('missing',404)
    const id=match[1]
    const row=await db.selectFrom('buffalo.replays').select([...columns,'uid']).where('id','=',id).executeTakeFirst()
    if(!row)throw new Notice('missing',404)
    const {uid:owner,...content}=row
    const own=uid===Number(owner)
    const complete=this.finished(turn,row)
    if(req.method==='POST'){
      if(!own)throw new Notice('forbidden',403)
      const action=value(req.post,'action')
      if(action==='delete'){
        turn.onCommit(async tx=>{await tx.deleteFrom('buffalo.replays').where('id','=',id).where('uid','=',uid!).execute()})
        return json({removed:true})
      }
      if(!['publish','private'].includes(action))throw new Notice('invalid')
      const published=action==='publish'
      if(published&&!complete)throw new Notice('conflict',409)
      turn.onCommit(async tx=>{
        await tx.updateTable('buffalo.replays').set({published,complete}).where('id','=',id).where('uid','=',uid!).execute()
      })
      return json({published})
    }
    if(!own&&(!row.published||!row.complete))throw new Notice('missing',404)
    const start=Math.max(0,Number(req.get.start)|0),limit=Math.min(100,Math.max(1,Number(req.get.limit??50)|0))
    const batch=await db.selectFrom('buffalo.frames').select('body')
      .where('replay','=',id).where('seq','>=',start).orderBy('seq').limit(limit).execute()
    const frames=batch.map(r=>unpack(r.body))
    return json({format:'buffalo.replay/1',recording:{...info(content),complete,...(frames[0]&&matchup(frames[0]))},start,frames})
  }
}
