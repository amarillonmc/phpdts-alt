// Real room, real accounts. All five bodies start with the game's own kit.
// Discover opponents, gear and ground loot through player commands.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {parseFields} from '../../apps/server/form.ts'

const value=(html,name)=>new RegExp('name="'+name+'" value="([^"]*)"').exec(html)?.[1]
const state=p=>JSON.parse(p.clbpara).another
const meta=(p,slot='wep')=>JSON.parse(p[slot==='wep'?'weppara':'itmpara'+slot]||'{}')?.another
const slots=[1,2,3,4,5,6]
const item=(p,id)=>slots.find(i=>meta(p,i)?.id===id)
const visible=html=>html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
  .replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
const routes={L1:2,L2:2,L3:1,L4:1,L5:1,L6:1,L7:1,LU:1}
const verify=(html,language)=>{
  const text=visible(html)
  assert.doesNotMatch(text,/[⟬⟦⟪]/u)
  if(language==='en'){
    const hit=text.replace(/简体中文|繁體中文/g,'').match(/.{0,42}[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}].{0,42}/u)
    assert.ok(!hit,hit?.[0])
  }
}

export function anotherRun(database,log=()=>{}){
  return players(database,async t=>{
    const {founder:a,users:[b,c],send,row}=t
    const language=actor=>actor===a?'en':actor===b?'zh-Hant':'zh-Hans'
    const account=actor=>row('SELECT roomid,credits,credits2,validgames,wingames,achrev FROM bra_users WHERE username=?',actor)
    const created=await send(a,'index',{roomact:'create_ruleset',ruleset:'ANOTHER'})
    assert.equal(created.url,'index.php')
    const {roomid:id}=await account(a)
    assert.ok(id>0)
    const room=()=>row('SELECT * FROM bra_game WHERE groomid=?',id)
    const prefix='bra_s'+id+'_'
    const all=(table,where='1')=>t.world.store.turn(({view})=>view.read('SELECT * FROM '+prefix+table+' WHERE '+where))
    const body=pid=>row('SELECT * FROM '+prefix+'players WHERE pid=?',pid)
    const humans=async actor=>(await all('players','type=0 ORDER BY pid')).filter(p=>state(p).owner===actor)
    const ground=async()=>(await all('mapitem')).map(r=>JSON.parse(r.itmpara).another_object)
    for(const actor of [b,c]){
      const html=await send(actor,'index',null,{get:{roomview:'1'}})
      const roomstamp=new RegExp('data-room="'+id+'" data-stamp="([a-zA-Z0-9_-]+)"').exec(html)?.[1]
      assert.ok(roomstamp)
      const joined=await send(actor,'index',{roomact:'join'+id,roomstamp})
      log('join',actor,joined.url)
      assert.equal(joined.url,'index.php')
      assert.equal((await account(actor)).roomid,id)
    }
    const start=1000*((await room()).starttime-t.world.arena.settings.utcOffsetMinutes*60)
    let now=start,seed=822,commands=0
    function clock(){
      const request=t.world.arena.request.bind(t.world.arena)
      t.world.arena.request=(view,input)=>request(view,{...input,now,seed:seed++})
    }
    clock()
    for(let i=0;i<5;i++)await t.world.tick(now+=1000)
    const page=new Map(),initial=new Map()
    const refresh=async actor=>{
      const html=await send(actor,'game',null,{language:language(actor)})
      verify(html,language(actor))
      page.set(actor,html)
      assert.ok(html.includes('id="another-app"'))
      return html
    }
    for(const actor of [a,b,c]){
      initial.set(actor,await account(actor))
      const lang=language(actor)
      const welcome=await send(actor,'valid',null,{language:lang})
      verify(welcome,lang)
      const csrf=value(welcome,'csrf'),count=actor===c?1:2
      assert.ok(csrf)
      const params=new URLSearchParams({csrf,controls:String(count)})
      for(let slot=1;slot<=count;slot++)for(const [id,level]of Object.entries(routes)){
        const key='talents'+slot+'['+id+']'
        assert.ok(welcome.includes('name="'+key+'"'))
        params.set(key,String(level))
      }
      await send(actor,'valid',parseFields(params.toString()),{language:lang,expected:303})
      const ps=await humans(actor)
      log('joined',actor,ps.map(p=>[p.pid,p.pls,p.hp,p.sp,p.money,state(p).slot,state(p).talents?.LU]))
      assert.equal(ps.length,count)
      assert.ok(ps.every(p=>state(p).talents?.LU===1))
      await refresh(actor)
    }
    const [main,other]=(await humans(a)).map(p=>p.pid)
    const [first,second]=(await humans(b)).map(p=>p.pid)
    const rival=(await humans(c))[0].pid
    const act=async(actor,action,fields={})=>{
      const current=page.get(actor)
      const csrf=current.match(/data-csrf="([^"]+)"/)?.[1]
      const seq=current.match(/data-seq="(\d+)"/)?.[1]
      assert.ok(csrf&&seq)
      const form={csrf,seq,action,...Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,String(v)]))}
      now+=2000
      commands++
      const result=await send(actor,'command',form,{language:language(actor)})
      assert.equal(result.seq,Number(seq)+1)
      verify(result.html,language(actor))
      page.set(actor,result.html)
      const root=state((await humans(actor))[0])
      const p=await body(root.active_pid)
      log(commands,actor,action,fields,'active',p.pid,p.hp,p.sp,p.pls,p.wepk,result.ended)
      return p
    }
    const pickup=async(actor,pid,id)=>{
      const p=await body(pid)
      const loot=(await ground()).find(g=>g.pls===p.pls&&g.item?.para?.another?.id===id&&state(p).known_ground[g.id])
      assert.ok(loot,id+' unknown')
      const after=await act(actor,'pickup',{id:loot.id})
      assert.equal(after.pid,pid)
      const slot=item(after,id)
      assert.ok(slot,id+' not in bag')
      return slot
    }
    await act(a,'switch',{target_pid:other})
    const gun=await pickup(a,other,'gun_mid')
    const defender=await act(a,'equip',{slot:gun})
    assert.equal(meta(defender)?.id,'gun_mid')
    await act(a,'switch',{target_pid:main})
    const blade=await pickup(c,rival,'slash_mid')
    const attacker=await act(c,'equip',{slot:blade})
    assert.equal(meta(attacker)?.id,'slash_mid')
    async function discover(actor,pid,target){
      for(let turns=0;turns<100;turns++){
        const p=await body(pid)
        if(state(p).known_players[target])return
        if(p.sp<10){
          await act(actor,'rest')
          now+=90000
        }
        await act(actor,'search')
      }
      assert.fail('Failed to discover '+target)
    }
    await discover(c,rival,other)
    const after=await act(c,'attack',{target_pid:other})
    const fired=await body(other)
    const untouched=await body(main)
    log('crossfire',fired.hp,after.hp,meta(fired)?.ammo,meta(after)?.wear)
    assert.equal(state(untouched).active_pid,main)
    assert.equal(untouched.hp,untouched.mhp)
    assert.equal(meta(fired).ammo,meta(defender).ammo-1)
    assert.equal(meta(fired).wear,2)
    assert.equal(meta(after).wear,2)
    assert.ok(after.hp<attacker.hp&&fired.hp<defender.hp)
    assert.ok(state(fired).known_players[rival])
    await refresh(a)
    await act(a,'switch',{target_pid:other})
    const messages=state(fired).messages.filter(m=>m.time===state(fired).messages.at(-1).time)
    assert.ok(messages.length>=3)
    const matching=state(after).messages.slice(-messages.length)
    assert.deepEqual(matching,messages)
    for(const entry of messages)assert.ok(visible(page.get(a)).includes(t.world.catalog.render(entry.text,'en')))
    // Invite a second dual-control account. Its entire pair changes team.
    await discover(a,other,first)
    await act(a,'invite',{target_pid:first})
    assert.ok(state(await body(first)).invites[other])
    await refresh(b)
    await act(b,'accept_team',{target_pid:other})
    const squad=[main,other,first,second]
    for(const pid of squad)assert.equal((await body(pid)).teamID,defender.teamID)
    assert.notEqual((await body(rival)).teamID,defender.teamID)
    await refresh(a)
    const money=(await body(other)).money
    const gave=await act(a,'give_money',{target_pid:second,amount:127})
    assert.equal(gave.money,money-127)
    assert.equal((await body(second)).money,427)
    const disarmed=await act(a,'give',{target_pid:second,slot:'wep'})
    assert.ok(!meta(disarmed))
    const receiver=await body(second)
    const passed=item(receiver,'gun_mid')
    assert.ok(passed)
    assert.deepEqual(meta(receiver,passed),meta(fired))
    await act(b,'switch',{target_pid:second})
    const equipped=await act(b,'equip',{slot:passed})
    assert.deepEqual(meta(equipped),meta(fired))
    // Only the second of the director's two bodies goes to the newspaper office.
    await act(a,'move',{to:3})
    assert.equal((await body(main)).pls,1)
    assert.equal((await body(other)).pls,3)
    let signal
    for(let i=0;i<80;i++){
      const p=await body(other)
      signal=(await ground()).find(g=>g.pls===p.pls&&g.item?.para?.another?.id==='satellite'&&state(p).known_ground[g.id])
      if(signal)break
      if(p.sp<10){
        await act(a,'rest')
        now+=120000
      }
      await act(a,'search')
    }
    assert.ok(signal,'No satellite phone found')
    const phone=await pickup(a,other,'satellite')
    seed=3
    const missed=await act(a,'hack')
    assert.ok(state(missed).hack_used)
    assert.ok(!state(await body(main)).hack_used)
    assert.equal((await room()).gamestate,20)
    assert.equal(item(missed,'satellite'),phone)
    await act(a,'move',{to:1})
    await act(a,'give',{slot:phone,target_pid:main})
    const holding=await act(a,'switch',{target_pid:main})
    assert.ok(item(holding,'satellite'))
    log('signal',commands,(now-start)/1000)
    await t.restart()
    clock()
    await refresh(a)
    assert.ok(state(await body(other)).hack_used)
    assert.ok(!state(await body(main)).hack_used)
    seed=5
    await act(a,'hack')
    const closed=await room(),result=JSON.parse(closed.gamevars).another.result
    log('result',closed.gamestate,closed.winmode,closed.winner,result)
    assert.equal(result.kind,'escape')
    assert.deepEqual(result.winners,squad)
    assert.equal(closed.gamestate,0)
    assert.equal(closed.winmode,3)
    assert.equal(closed.winner,a)
    const ledger=await row('SELECT * FROM bra_winners WHERE gid=?',closed.gamenum)
    const mirrors=JSON.parse(ledger.clbpara).another_victors
    assert.deepEqual(mirrors.map(m=>m.name),[a+'①',a+'②',b+'①',b+'②'])
    for(const mirror of mirrors)assert.equal(mirror.talents.LU,1)
    assert.equal(result.time,Math.floor(now/1000)+t.world.arena.settings.utcOffsetMinutes*60)
    const settled=new Map()
    for(const actor of [a,b,c]){
      const before=initial.get(actor),final=await account(actor)
      const awards=['validgames','wingames','credits2'].map(k=>final[k]-before[k])
      log(actor,awards)
      const win=actor!==c
      // End 3 also pays the first level of achievement 18 once per account.
      assert.deepEqual(awards,[1,+win,win?310:10])
      const ach=JSON.parse(final.achrev||'{}')[18]
      assert.deepEqual([ach?.v??0,ach?.l??0],[+win,+win])
      settled.set(actor,final)
    }
    await t.restart()
    for(const actor of [a,b,c]){
      const lang=language(actor)
      const ending=await send(actor,'end',null,{language:lang})
      verify(ending,lang)
      assert.ok(visible(ending).includes('AN:OTHER'))
      const film=(await send(actor,'v1/replays')).list.find(x=>x.mode==='ANOTHER')
      assert.ok(film?.complete)
      for(const language of ['zh-Hans','zh-Hant','en']){
        const {frames}=await send(actor,'v1/replays/'+film.id,null,{language,get:{limit:'100'}})
        const last=frames.at(-1)
        assert.equal(last.action,'end')
        const line=last.log.map(r=>r.t).join('')
        verify(line,language)
        assert.ok(line.includes({en:'Winning team','zh-Hans':'胜队','zh-Hant':'勝隊'}[language]),line.slice(0,200))
        assert.doesNotMatch(line,/csrf|owner_uid|known_ground|an-logs|an-network|<script/)
      }
      assert.deepEqual(await account(actor),settled.get(actor))
    }
    return {bodies:5,commands,mirrors:mirrors.length,winningAccounts:2}
  },{users:['Amber','Berry'],founder:'Director'})
}
