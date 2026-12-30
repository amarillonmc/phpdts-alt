import {sql} from 'kysely'
import {createHmac} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
import {Parser} from 'htmlparser2'
import {prefix,type Row} from '../../packages/storage/projection.ts'
import type {WorldStore,Turn} from '../../packages/storage/postgres.ts'
import {at} from '../../packages/engine/values.mjs'
import type {Context} from '../../packages/engine/game.mjs'
import {tones,type ReplayFrame,type Run} from '../../packages/protocol/replay.ts'
import {Notice,json,value,type Request,type Response,type Caller} from './contracts.ts'

const ignored=new Set('script style link audio video option noscript template iframe object svg canvas select textarea'.split(' '))
const block=new Set('p br section h1 h2 h3 h4 h5 tr article div li hr button'.split(' '))
// Stop on a field boundary if the source hits a frame budget in the middle
// of an event. A dangling parameter must never swallow the next frame.
export function clipReplayText(s:string,limit:number){
  const prefix=s.slice(0,limit)
  let open=-1,depth=0
  if(prefix.includes('⟪r'))for(const m of prefix.matchAll(/⟪r(\d{5})⟫/g)){
    if(m[1]==='99999'){
      if(--depth===0)open=-1
    }else if(m[1]!=='00000'&&depth++===0)open=m.index
  }
  let safe=open===-1?prefix:prefix.slice(0,open)
  safe=safe.replace(/(?:[⟪⟦⟬][^⟪⟫⟦⟧⟬⟭]{0,25}|⟪\d{6}⟫~\d{0,14})$/u,'').replace(/[\ud800-\udbff]$/,'')
  if(safe.length===s.length)return safe
  if(safe.length===limit)return safe
  return safe+'…'
}
function visible(markup:string,focus=''){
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
      const include=!focus||!!parent?.include||attrs.id===focus||classes.includes(focus)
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
const slots='wep wep2 arb arh ara arf art itm1 itm2 itm3 itm4 itm5 itm6'.split(' ')
export function scene(ctx:Context,req:Request,row:Row,atMs:number):ReplayFrame|undefined{
  const g=ctx.globals
  let markup=ctx.output
  let log:Run[]=[],prompt:Run[]=[],place='',weather=''
  if(markup.trimStart().startsWith('{')){
    const res=JSON.parse(markup)
    if(res.url||res.error)return
    if(res.html)markup=str(res.html)
    else if(res.innerHTML){
      const ui=res.innerHTML
      log=visible(str(ui.log)||str(ui.notice))
      prompt=visible(str(ui.cmd)||str(ui['dialogue-container'])||str(ui['elevator-panel']))
      place=label(ui.pls)
      weather=label(ui['weather-name'])
      markup=''
    }else return
  }
  if(markup){
    if(markup.includes('id="another-app"')){
      log=visible(markup,'an-logs')
      prompt=visible(markup,'an-location')
    }else{
      log=visible(markup,'log')
      prompt=visible(markup,'cmd')
    }
  }
  const stats=Object.fromEntries(numbers.map(field=>[field,Number(row[field])||0]))
  const gear=slots.map(slot=>{
    const part=slot.startsWith('itm')?'itm':slot
    const digit=part==='itm'?slot.slice(3):''
    const uses=row[part+'s'+digit]
    const count:number|'∞'=uses==='∞'?'∞':Number(uses)||0
    return {slot,name:label(row[slot]),effect:Number(row[part+'e'+digit])||0,count}
  }).filter(v=>v.name&&v.name!=='None')
  const lookup=(key:string,index:unknown)=>label(at(g[key],Number(index)||0))
  const id=value(req.post,'command')||value(req.post,'action')||req.page
  const action=/^[\w.-]{1,60}$/.test(id)?id:'command'
  return {at:atMs,action,stats,gear,log,prompt,place:place||lookup('plsinfo',row.pls),
    weather:weather||lookup('wthinfo',g.weather),club:lookup('clubinfo',row.club),
    pose:lookup('poseinfo',row.pose),tactic:lookup('tacinfo',row.tactic)}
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
const columns=['id','actor','room','round','mode','started','updated','complete','published','frames','bytes'] as const
const info=<T extends {round:number,bytes:number}>(r:T)=>({...r,round:Number(r.round),bytes:Number(r.bytes)})
export class Replays {
  readonly store:WorldStore
  #secret:string
  constructor(store:WorldStore,secret:string){this.store=store;this.#secret=secret}
  private id(user:Caller,row:Row){
    const key=[user.uid,user.room,user.round,user.ruleset,row.validtime,row.pid].join('/')
    return createHmac('sha256',this.#secret).update('replay/'+key).digest('hex').slice(0,32)
  }
  async enabled(uid:number){
    return (await this.store.db.selectFrom('buffalo.recording').select('enabled').where('uid','=',uid).executeTakeFirst())?.enabled??true
  }
  async capture(turn:Turn,user:Caller,req:Request,ctx:Context,result:Response){
    if(!['game','command','end'].includes(req.page)||result.status!==200||!result.data||
       req.get.another_poll||['elevator_status','flash_status'].includes(value(req.post,'command'))||
       req.page==='command'&&req.method!=='POST')return
    const bucket=prefix(user.room)+'players'
    turn.view.ensure(bucket)
    const row=turn.view.read('SELECT * FROM '+bucket+' WHERE type=0 AND name=?',user.username)[0]
    if(!row)return
    const active=await this.enabled(user.uid)
    if(!active){
      if(req.page==='game'&&typeof result.data==='string')result.data=result.data.replaceAll('stopRecording()','startRecording()').replace(/(<a\b[^>]*\bdata-bf-record\b[^>]*\bdata-start="([^"]*)"[^>]*>)[^<]*/g,'$1$2')
      return
    }
    const now=new Date()
    const frame=scene(ctx,req,row,now.getTime())
    if(!frame)return
    const raw=packFrame(frame)
    const body=gzipSync(raw,{level:3})
    const id=this.id(user,row)
    const done=Number(ctx.globals.gamestate)===0
    turn.onCommit(async db=>{
      const and={updated:now,complete:done}
      const record=await db.insertInto('buffalo.replays').values({id,uid:user.uid,room:user.room,
        round:user.round,mode:user.ruleset,actor:user.username,started:now,...and,published:false,frames:1,bytes:body.length})
        .onConflict(c=>c.column('id').doUpdateSet({...and,frames:sql<number>`"replays".frames+1`,bytes:sql<number>`"replays".bytes+${body.length}`}))
        .returning('frames').executeTakeFirstOrThrow()
      await db.insertInto('buffalo.frames').values({replay:id,seq:record.frames-1,at:now,kind:frame.action,base:true,body}).execute()
    })
  }
  private finished(turn:Turn,r:{room:number,round:number,complete:boolean,mode:string}){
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
      return json({more:results.length>50,list:results.slice(0,50).map(r=>({...info(r),complete:this.finished(turn,r)}))})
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
    const frames=batch.map(r=>JSON.parse(gunzipSync(r.body,{maxOutputLength:262144}).toString('utf8')))
    return json({format:'buffalo.replay/1',recording:{...info(content),complete},start,frames})
  }
}
