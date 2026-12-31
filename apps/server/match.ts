import {json,Notice} from './contracts.ts'
import {Office,batch,marks,numberOf,plainText} from './office.ts'
import {tables,ident,type Row,type Cell} from '../../packages/storage/projection.ts'
import {plain,at,keys,put} from '../../packages/engine/values.mjs'
import type {Context} from '../../packages/engine/game.mjs'
import {digest} from './identity.ts'

const minimumIdleMinutes=3
function recount(o:Office,c:Context){
  const row=o.view.read('SELECT COUNT(CASE WHEN type=0 THEN 1 END) AS validnum,'+
    'COUNT(CASE WHEN type=0 AND hp>0 THEN 1 END) AS alivenum,'+
    'COUNT(CASE WHEN hp<=0 OR state>=10 THEN 1 END) AS deathnum FROM '+o.prefix+'players')[0]!
  Object.assign(c.globals,row)
  return row
}
function refreshRooms(o:Office,c:Context){
  for(const row of o.view.read('SELECT groomid FROM bra_game WHERE groomid>0')){
    const n=Number(o.view.read('SELECT COUNT(*) AS n FROM bra_users WHERE roomid=?',Number(row.groomid))[0]!.n)
    if(n)o.view.write('UPDATE bra_game SET groomnums=? WHERE groomid=?',n,Number(row.groomid))
    else c.f.roommng_close_room!(Number(row.groomid),0,0)
  }
}
// Match numbers can repeat after closing and reopening a numbered room.
const roomKey=(instance:unknown)=>instance?digest('office/room/'+String(instance)):''
function checkRoom(o:Office,round:unknown,instance:unknown){
  if(o.writing&&(o.integer('round')!==Number(round)||o.text('roomKey')!==roomKey(instance)))
    throw new Notice('conflict',409)
}
function round(o:Office){
  const action=o.action
  if(o.writing)o.permit(action==='repair'?2:action==='afk'?4:5)
  return json(o.rules(c=>{
    const f=c.f,g=c.globals
    checkRoom(o,c.globals.gamenum,c.roomInstance)
    const now=Number(g.now),state=Number(g.gamestate)
    const log=(what:string,...args:unknown[])=>f.addnews!(now,what,...args)
    if(!o.writing){
      const base={round:Number(g.gamenum),state,room:o.room,roomKey:roomKey(c.roomInstance),alive:Number(g.alivenum),weather:Number(g.weather),
        hack:Number(g.hack),starttime:Number(g.starttime),areatime:Number(g.areatime),now,
        zones:Number(g.areanum),afkMin:minimumIdleMinutes}
      if(o.rank<5)return base
      const bots=o.room===0?{
        enabled:o.world.settings.bots,paused:!!at(g.gamevars,'botsPaused'),
        waiting:Number(at(g.gamevars,'botplayer')||0),scheduled:keys(at(g.gamevars,'botid')).length,
        start:Number(g.rsgame_bots||0),respawn:Number(o.world.arena.settings.botRespawnChance??35)
      }:undefined
      return {...base,bots,states:plain(g.gstate,true),weathers:plain(g.wthinfo,true),places:plain(g.plsinfo,true),
        order:plain(g.arealist),areaadd:Number(g.areaadd)}
    }
    let affected=1,selected=0
    switch(action){
      case 'bots':{
        if(o.room!==0||state<20||!o.world.settings.bots)throw new Notice('conflict',409)
        selected=o.integer('value',0,1)
        if(!!at(g.gamevars,'botsPaused')===!!selected)throw new Notice('conflict',409)
        put(g.gamevars,'botsPaused',!!selected)
        affected=keys(at(g.gamevars,'botid')).length+Number(at(g.gamevars,'botplayer')||0)
        break
      }
      case 'repair':
        if(state>=20){
          recount(o,c)
          f.movehtm?.()
        }
        refreshRooms(o,c)
        break
      case 'weather':{
        selected=o.integer('value')
        if(at(g.wthinfo,selected)==null)throw new Notice('invalid')
        if(Number(g.weather)===selected)throw new Notice('conflict',409)
        g.weather=selected
        log('syswthchg',selected)
        break
      }
      case 'hack':{
        selected=o.integer('value',0,1)
        if(Number(g.hack)===selected)throw new Notice('conflict',409)
        g.hack=selected
        log('syshackchg',selected)
        break
      }
      case 'state':{
        selected=o.integer('value')
        if(at(g.gstate,selected)==null)throw new Notice('invalid')
        if(state===selected||selected>0&&selected<state||state<20&&selected>20)throw new Notice('conflict',409)
        if(selected>20){
          g.gamestate=selected
          log('sysgschg',selected)
        }else if(selected===20){
          g.starttime=now
          log('sysgschg',selected)
        }else if(selected===10)g.starttime=now+Number(g.startmin)*60
        else if(selected===0)f.gameover!(now,'end6')
        else throw new Notice('invalid')
        break
      }
      case 'schedule':{
        selected=o.integer('value',1,Number.MAX_SAFE_INTEGER)
        if(state!==0||selected<=now)throw new Notice('conflict',409)
        g.starttime=selected
        break
      }
      case 'zones':
        if(state<=10||Number(g.areanum)===0&&Number(g.starttime)+30>now||
          Number(g.areanum)>0&&Number(g.areatime)-Number(g.areahour)*60+30>now)throw new Notice('conflict',409)
        g.areatime=now
        log('sysaddarea')
        break
      case 'afk':{
        if(state<20)throw new Notice('conflict',409)
        selected=o.integer('value',minimumIdleMinutes,525600)
        const victims=o.view.read('SELECT pid,name,pls FROM '+o.prefix+'players WHERE type=0 AND endtime<? AND hp>0 AND state<10',now-selected*60)
        affected=victims.length
        for(const target of victims){
          o.view.write('UPDATE '+o.prefix+'players SET hp=0,state=32,bid=0 WHERE pid=?',Number(target.pid))
          log('death32',target.name,'',target.pls)
        }
        recount(o,c)
        break
      }
      default:throw new Notice('invalid')
    }
    f.save_gameinfo!()
    o.audit('round.'+action,{room:o.room,round:g.gamenum,selected,affected})
    return {ok:true,affected}
  },o.room))
}
function rooms(o:Office){
  o.permit(5)
  if(!o.writing)return json({rows:o.view.read('SELECT groomid,gamenum,gamestate,groomnums,alivenum,gruleset,groomownid,roominstance FROM bra_game WHERE groomid>0').map(r=>({
    room:r.groomid,round:r.gamenum,roomKey:roomKey(r.roominstance),state:r.gamestate,people:r.groomnums,alive:r.alivenum,mode:r.gruleset,owner:r.groomownid
  }))})
  if(o.action!=='close'&&o.action!=='idle')throw new Notice('invalid')
  const ids=o.action==='idle'?o.view.read('SELECT groomid FROM bra_game WHERE groomid>0').map(row=>Number(row.groomid)):[o.integer('room',1)]
  if(o.action==='close'){
    const game=o.roomInfo()
    checkRoom(o,game.gamenum,game.roominstance)
  }
  const closed=o.rules(c=>{
    const changed:number[]=[]
    for(const id of ids){
      c.f.roommng_close_room!(id,0,o.action==='idle'?1:0)
      if(!o.view.read('SELECT groomid FROM bra_game WHERE groomid=?',id).length)changed.push(id)
    }
    return changed
  })
  o.audit('rooms.'+o.action,{closed})
  return json({closed})
}
const privateFields=new Set(['ip','pid','pass','type','name','teamPass','cmdnum','cdsec','cdmsec','cdtime','vcode'])
const actorFields=Object.keys(tables.players!.columns).filter(key=>!privateFields.has(key))
const actorStamp=(row:Row)=>digest(JSON.stringify(row))
function displayFields(row:Row){
  const data:Row={}
  for(const k of actorFields){
    const value=row[k]
    data[k]=typeof value==='string'?value.replace(/[⟦⟪]([a-z]?\d+)[⟧⟫]/g,'[[$1]]').replace(/⟬r(\d+)⟭/g,'[[r$1]]'):value??null
  }
  return data
}
function details(o:Office,bucket:string){
  const id=o.integer('id',1)
  const row=o.view.read('SELECT * FROM '+bucket+' WHERE pid=?',id)[0]
  if(!row)throw new Notice('missing',404)
  return {row,id}
}
function changeFields(o:Office,c:Context,bucket:string){
  const {row,id}=details(o,bucket)
  if(o.text('stamp')!==actorStamp(row))throw new Notice('conflict',409)
  let data
  try{data=JSON.parse(o.text('fields'))}catch{throw new Notice('invalid')}
  if(!data||typeof data!=='object'||Array.isArray(data))throw new Notice('invalid')
  const fields=[],params:Cell[]=[]
  for(const [key,input] of Object.entries(data)){
    if(!actorFields.includes(key))throw new Notice('invalid')
    const kind=tables.players!.columns[key]![0]
    let next:Cell
    if(kind==='integer')next=numberOf(input,-2147483648,4294967295)
    else if(kind==='real'){
      next=Number(input)
      if(!Number.isFinite(next))throw new Notice('invalid')
    }else{
      const text=plainText(input,65000)
      if(key==='clbpara'&&text){
        try{
          const obj=JSON.parse(text)
          if(obj==null||typeof obj!=='object'||/(?:__proto__|constructor|prototype)"\s*:/.test(text))throw new Notice('invalid')
        }catch{throw new Notice('invalid')}
      }
      next=text.replace(/\[\[([a-z]?\d+)\]\]/g,(_match,id:string)=>{
        if(/^r\d{1,15}$/.test(id)){
          if(!o.view.read('SELECT iid FROM bra_approved_recipes WHERE iid=?',Number(id.slice(1))).length)throw new Notice('invalid')
          return '⟬'+id+'⟭'
        }
        if(!o.world.catalog.source.has(id))throw new Notice('invalid')
        return /^\d/.test(id)?'⟪'+id+'⟫':'⟦'+id+'⟧'
      })
    }
    fields.push(ident(key)+'=?')
    params.push(next)
  }
  if(!fields.length)throw new Notice('invalid')
  o.view.write('UPDATE '+bucket+' SET '+fields.join(',')+' WHERE pid=?',...params,id)
  if(!Number(row.type))c.f.addnews!(c.globals.now,'editpc',row.name)
  if(Object.hasOwn(data,'hp')||Object.hasOwn(data,'state'))recount(o,c)
  return [id]
}
function actors(o:Office){
  o.permit(5)
  const bucket=o.prefix+'players'
  const game=o.roomInfo()
  if(!o.view.has(bucket))return json({rows:[],round:game.gamenum,next:false})
  if(!o.writing){
    if(o.text('id')){
      const {id,row}=details(o,bucket)
      return json({id,name:row.name,fields:displayFields(row),stamp:actorStamp(row),round:game.gamenum})
    }
    const search=plainText(o.text('q'),100).toLocaleLowerCase()
    const kind=o.text('kind')
    const rows=o.view.read('SELECT pid,name,type,pls,hp,mhp,sp,msp,club,lvl,state,killnum,endtime FROM '+bucket+
      (kind==='bot'?" WHERE pass='bot'":kind==='npc'?' WHERE type!=0':' WHERE type=0')+' ORDER BY pid')
      .filter(row=>!search||[String(row.pid),String(row.pls)].includes(search)||
        o.world.catalog.matches(String(row.name),search,o.req.language))
    return json({round:game.gamenum,next:rows.length>o.offset+50,rows:rows.slice(o.offset,o.offset+50)})
  }
  return json(o.rules(c=>{
    checkRoom(o,c.globals.gamenum,c.roomInstance)
    const {action}=o
    let changed:number[]=[]
    if(action==='edit'){
      changed=changeFields(o,c,bucket)
    }else{
      if(!['kill','revive','remove'].includes(action))throw new Notice('invalid')
      const ids=batch(o.fields.ids)
      const rows=o.view.read('SELECT pid,type,name,hp FROM '+bucket+' WHERE pid IN ('+marks(ids)+')',...ids)
      if(rows.length!==ids.length)throw new Notice('conflict',409)
      for(const row of rows){
        const living=Number(row.hp)>0,pid=Number(row.pid)
        if(action==='kill'&&!living||action==='revive'&&living)continue
        const update=action==='kill'?'hp=0,state=15,bid=0':action==='revive'?'hp=mhp,state=0':
          (living?'hp=0,state=16,':'')+'bid=0,weps=0,arbs=0,arhs=0,aras=0,arfs=0,arts=0,itms0=0,itms1=0,itms2=0,itms3=0,itms4=0,itms5=0,itms6=0,money=0'
        o.view.write('UPDATE '+bucket+' SET '+update+' WHERE pid=?',pid)
        if(!Number(row.type)){
          if(action!=='remove'||living)c.f.addnews!(c.globals.now,action==='kill'?'death15':action==='revive'?'alive':'death16',row.name)
          if(action==='remove')c.f.addnews!(c.globals.now,'delcp',row.name)
        }
        changed.push(pid)
      }
      recount(o,c)
    }
    c.f.save_gameinfo!()
    o.audit('actors.'+action,{room:o.room,round:c.globals.gamenum,ids:changed})
    return {ok:true,count:changed.length}
  },o.room))
}
export function manageMatch(o:Office){
  switch(o.req.page){
    case 'v1/admin/round':return round(o)
    case 'v1/admin/actors':return actors(o)
    case 'v1/admin/rooms':return rooms(o)
    default:throw new Notice('missing',404)
  }
}
