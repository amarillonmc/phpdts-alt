// Real, independently registered players. Use the lobby to open the room,
// then drive the same rule entry points under a repeatable room clock.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {players} from './players.mjs'
import {putResources} from '../../apps/server/world.ts'
const columns=JSON.parse(readFileSync('packages/storage/tables.json','utf8')).players.columns
export const clearTags=s=>String(s??'').replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
export const meta=p=>JSON.parse(p.clbpara)
export const expedition=(database,mode,run,{users,log=()=>{}}={})=>players(database,async t=>{
  const {send,row,users:actors}=t
  const [owner,...guests]=actors
  const account=name=>row('SELECT uid,roomid,credits2,groupid FROM bra_users WHERE username=?',name)
  const uid=Object.fromEntries(await Promise.all(actors.map(async name=>[name,(await account(name)).uid])))
  const make={roomact:'create_ruleset',ruleset:mode}
  const create=()=>send(owner,'index',make,{nonce:'open_'+mode+'_1'})
  if(['LAIKAADVENT','RAIDCAGEDBIRD'].includes(mode)){
    const a=await account(owner)
    assert.equal(a.groupid,1)
    assert.equal(a.credits2,0)
    const refused=await send(owner,'index',make)
    log(mode,'new account',Object.keys(refused??{}).slice(0,6))
    assert.equal((await account(owner)).roomid,0)
    assert.equal((await row('SELECT COUNT(*) AS n FROM bra_game WHERE groomid>0')).n,0)
    await t.world.store.turn(({view})=>view.write('UPDATE bra_users SET credits2=1 WHERE uid=?',a.uid))
  }
  const result=await create()
  const id=(await account(owner)).roomid
  assert.ok(Number.isInteger(id)&&id>0,mode+' creation '+JSON.stringify(result).slice(-147))
  assert.deepEqual(await create(),result)
  assert.equal((await account(owner)).credits2,0)
  const room=()=>row('SELECT * FROM bra_game WHERE groomid=?',id)
  const info=await room()
  assert.equal(info.gruleset,mode)
  const serverStart=1000*(info.starttime-t.world.arena.settings.utcOffsetMinutes*60)
  for(const name of guests){
    await send(name,'index',{roomact:'join'+id})
    assert.equal((await account(name)).roomid,id,'Joining '+mode+' as '+name)
  }
  for(let i=1;i<=5;i++)await t.world.tick(serverStart+i*1000)
  assert.equal((await room()).gamestate,20,mode+' opens')
  const prefix='bra_s'+id+'_'
  const table=prefix+'players'
  let stamp=serverStart+7000,actions=0
  const advance=(ms=5000)=>stamp+=ms
  const db=fn=>t.world.store.turn(({view})=>fn(view),stamp)
  const read=(query,...args)=>db(view=>view.read(query,...args))
  const player=name=>row('SELECT * FROM '+table+' WHERE type=0 AND name=?',name)
  const npc=type=>read('SELECT * FROM '+table+' WHERE type=? AND hp>0 ORDER BY pid',type)
  const update=(who,data)=>db(view=>{
    const names=Object.keys(data)
    assert.ok(names.length>0&&names.every(k=>Object.hasOwn(columns,k)&&k!=='pid'))
    const selector=typeof who==='number'?'pid=?':'type=0 AND name=?'
    return view.write('UPDATE '+table+' SET '+names.map(k=>k+'=?').join(',')+' WHERE '+selector,...Object.values(data),who)
  })
  const render=(s,lang='en')=>t.world.catalog.render(s,lang)
  const text=(ctx,lang='en')=>clearTags(render(String(ctx.globals.log??''),lang))
  const visit=(actor,page,post,extra={})=>{
    assert.ok(uid[actor])
    return t.world.store.turn(turn=>{
      const answer=t.world.arena.request(turn.view,{uid:uid[actor],ip:'127.0.0.'+uid[actor],page,post,now:stamp,
        language:'en',skin:'universal',seed:607+actions,strict:true,database:{strict:true},...extra})
      putResources(answer,turn,t.world.arena)
      return answer
    },stamp)
  }
  const cmd=async(actor,command,post={},extra={})=>{
    actions++
    advance()
    const ctx=await visit(actor,'command',{mode:'command',command,...post},extra)
    const result=text(ctx)
    log(actions,actor,command,command==='sing'?'[performance]':result.slice(0,218))
    for(const lang of ['en','zh-Hans','zh-Hant'])assert.doesNotMatch(text(ctx,lang),/[⟦⟧⟪⟫⟬⟭]/)
    assert.doesNotMatch(result,/[\p{Script=Han}]/u)
    return ctx
  }
  const join=async(actor,additional={})=>{
    const valid=await visit(actor,'valid')
    assert.ok(valid.output.includes('name="valid"'),mode+' entry')
    const entry=await visit(actor,'valid',{mode:'enter',race:'0',club:'0',gender:uid[actor]%2?'f':'m',icon:'1',
      nick:'0',motto:'',killmsg:'',lastword:'',...additional})
    const p=await player(actor)
    assert.ok(p,mode+' valid '+actor+' '+clearTags(render(entry.output)).slice(-156))
    await cmd(actor,'end_dialogue')
    return player(actor)
  }
  const team=async(actor,action,teamName='Sparrows')=>{
    const ctx=action==='quit'?await cmd(actor,'team',{teamcmd:'teamquit'}):
      await cmd(actor,action==='make'?'teammake':'teamjoin',{mode:'team',nteamID:teamName,nteamPass:'two',ticon:'4'})
    assert.equal((await player(actor)).teamID,action==='quit'?'':teamName,text(ctx).slice(0,175))
  }
  return run({get world(){return t.world},get stamp(){return stamp},get actions(){return actions},restart:t.restart,
    actors,id,uid,table,prefix,room,advance,db,read,row,player,npc,update,render,text,visit,cmd,join,team,send})
},{users})
