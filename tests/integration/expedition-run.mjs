// Real player requests only, from registration through a main-room settlement
// to the paid room. The harness controls the wall clock and random streams.
import assert from 'node:assert/strict'
import {chance} from '../../packages/engine/chance.mjs'
import {players} from './players.mjs'
import {contents} from './solo.mjs'

export const plain=value=>String(value??'').replace(/<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>/gi,'')
  .replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
export const info=p=>JSON.parse(p.clbpara)
export const bag=p=>contents(p).map(x=>x[0]&&[...x.slice(0,4)].join('/'))

export function campaign(database,mode,log,exercise,{users=['Amber'],seeds=501,club='0',admission,cost=1}={}){
  return players(database,async t=>{
    const {row,send,cmd}=t,[actor,...guests]=users
    const account=(name=actor)=>row('SELECT uid,roomid,validgames,wingames,credits,credits2,achrev,groupid FROM bra_users WHERE username=?',name)
    const main=()=>row('SELECT * FROM bra_game WHERE groomid=0')
    const offset=t.world.arena.settings.utcOffsetMinutes*60
    const stamp=at=>1000*(at-offset)
    const start=(await main()).starttime
    let now=stamp(start+6),seed=511,commands=0
    function instrument(){
      const request=t.world.arena.request.bind(t.world.arena)
      t.world.arena.request=(view,input)=>{
        const id=seed++
        return request(view,{...input,now:input.now??now,seed:id,overrides:{...input.overrides,random_int:chance({seed:id+1000}).random}})
      }
    }
    instrument()
    async function restart(){
      await t.restart()
      instrument()
    }
    const create=nonce=>send(actor,'index',{roomact:'create_ruleset',ruleset:mode},{nonce})
    const initial=await account()
    assert.equal(initial.groupid,1)
    assert.equal(initial.credits2,0)
    assert.ok((await create('campaign_denied_0001')).innerHTML.roomerror)
    assert.equal((await account()).roomid,0)
    await t.enter(actor)
    for(let i=0;i<12;i++){
      const game=await main()
      if(game.gamestate<20||game.starttime!==start)break
      now=Math.max(now+2000,stamp(game.areatime+1))
      await t.world.tick(now)
      const next=await main()
      log('main',i,game.gamestate,game.areanum,game.alivenum,'->',next.gamestate,next.winmode)
    }
    const paid=await account()
    log('settlement',paid.validgames,paid.wingames,paid.credits,paid.credits2)
    assert.equal(paid.validgames,1)
    assert.ok(paid.credits2>=10)
    await restart()
    assert.deepEqual(await account(),paid)
    seed=seeds
    const open=()=>create('campaign_'+mode+'_1000')
    const reply=await open()
    assert.equal(reply.url,'index.php')
    const opened=await account(),id=opened.roomid
    assert.ok(id>0)
    assert.deepEqual(await open(),reply)
    assert.equal((await account()).credits2,paid.credits2-cost)
    const prefix='bra_s'+id+'_'
    const room=()=>row('SELECT * FROM bra_game WHERE groomid=?',id)
    const player=(name=actor)=>row('SELECT * FROM '+prefix+'players WHERE type=0 AND name=?',name)
    const all=(table,where,...args)=>t.world.store.turn(({view})=>view.read('SELECT * FROM '+prefix+table+' WHERE '+where,...args))
    const vars=async()=>JSON.parse((await room()).gamevars)
    for(const name of guests){
      const html=await send(name,'index',undefined,{get:{roomview:'1'}})
      const roomstamp=new RegExp('data-room="'+id+'" data-stamp="([a-zA-Z0-9_-]+)"').exec(html)?.[1]
      assert.ok(roomstamp)
      await send(name,'index',{roomact:'join'+id,roomstamp})
      assert.equal((await account(name)).roomid,id)
    }
    now=stamp((await room()).starttime)
    for(let i=0;i<5;i++)await t.world.tick(now+=1000)
    assert.equal((await room()).gamestate,20,mode)
    assert.equal((await room()).gruleset,mode)
    const warnings=new Set()
    function inspect(label,s){
      const body=plain(s).replace(/简体中文|繁體中文/g,'')
      for(const m of body.matchAll(/.{0,41}[⟬⟦⟪\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}].{0,41}/gu)){
        if(warnings.size<10)warnings.add(label+' '+m[0])
      }
    }
    const step=async(command,post={},options={},name=actor)=>{
      commands++
      now+=2200
      const result=await cmd(name,command,post,options)
      const p=await player(name)
      const parts=result.innerHTML
      if(!options.language||options.language==='en'){
        for(const [key,value] of Object.entries(parts??{}))inspect(commands+'/'+key,value)
      }
      const msg=plain(parts?.log)
      log(commands,name,command,p?.pls,p?.hp,p?.sp,p?.action,p?.bid,msg.slice(0,168))
      return {p,parts,msg,result}
    }
    for(const name of users){
      const page=await send(name,'valid')
      inspect('valid',page)
      const entry=admission?admission(page,name):{mode:'enter',race:'0',club,gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''}
      await send(name,'valid',entry,admission?{expected:303}:undefined)
      assert.ok(await player(name),name)
      if(!admission)await step('end_dialogue',{},{},name)
      const p=await player(name)
      log('entry',name,p.pls,p.money,p.wep,p.club,bag(p))
      inspect('game',await send(name,'game'))
    }
    const report=await exercise({actor,users,room,player,account,row,all,vars,send,step,restart,inspect,log,prefix,paid,
      streams:v=>seed=v,advance:ms=>now+=ms,get now(){return now},get world(){return t.world},get commands(){return commands}})
    assert.deepEqual([...warnings],[])
    return {mode,commands,...report}
  },{users})
}
