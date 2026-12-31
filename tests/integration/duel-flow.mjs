// Enter through the account API, then let discovery, live battle, defeat,
// looting, news and the two private recordings run as normal.
import {chance} from '../../packages/engine/chance.mjs'
import {players} from './players.mjs'
import {inventory,token,contents} from './solo.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const playerSchema=JSON.parse(readFileSync('packages/storage/tables.json')).players.columns
export const strip=html=>String(html??'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
export const spoils=token('i00976')
export function battleClock(){
  let now=Date.now(),seed=510
  return {
    attach(world){
      const defaultRequest=world.arena.request.bind(world.arena)
      world.arena.request=(view,input)=>{
        if(input.page==='command'){
          // BUFFALO uses distinct sources for rand and random_int. Only
          // this test supplies repeatable numbers to the latter.
          const overrides={...input.overrides,random_int:chance({seed:seed+1000}).random}
          return defaultRequest(view,{...input,overrides,seed:seed++,now:now+=5100})
        }
        return defaultRequest(view,{...input,seed:511,now})
      }
    },
    set(value){seed=value}
  }
}
export async function sparring(world,first,second){
  return world.store.turn(({view})=>{
    const row=(sql,...args)=>view.read(sql,...args)[0]
    const common={lvl:9,exp:0,hp:5000,mhp:5000,sp:5000,msp:5000,att:85,def:85,wp:270,wk:320,
      inf:'',rage:80,pose:0,tactic:2,pgroup:0,pls:2,horizon:0,money:777}
    for(const slot of ['arh','ara','arf','art','wep2'])for(const tail of ['','k','e','s','sk','para']){
      const name=slot+tail
      common[name]=playerSchema[name][1]
    }
    const gear={arb:token('i02635'),arbk:'DB',arbe:15,arbs:20,arbsk:'',arbpara:'',weps:30,wepsk:'',weppara:''}
    const arrange=(name,patch)=>{
      const fields={...common,...gear,...patch}
      view.write('UPDATE bra_players SET '+Object.keys(fields).map(k=>k+'=?').join(',')+
        ' WHERE type=0 AND name=?',...Object.values(fields),name)
      const person=row('SELECT * FROM bra_players WHERE type=0 AND name=?',name)
      assert.ok(person&&person.action===''&&!person.bid)
      return person
    }
    // Leave just two players in an otherwise empty location.
    view.write('UPDATE bra_game SET weather=0 WHERE groomid=0')
    view.write('UPDATE bra_players SET pls=3 WHERE pls=2')
    view.write('UPDATE bra_mapitem SET pls=3 WHERE pls=2')
    view.write('UPDATE bra_maptrap SET pls=3 WHERE pls=2')
    const a=arrange(first,{...inventory(),wep:token('i00588'),wepk:'WK',wepe:95})
    const b=arrange(second,{...inventory({6:[spoils,'ER',1,'1','2']}),wep:token('i00673'),wepk:'WP',wepe:60,
      hp:2000,mhp:2000})
    return {a,b}
  })
}
export const duelFlow=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b],cmd,send,player,enter,row,restart}=t
  const clock=battleClock()
  clock.attach(t.world)
  await enter(a,{club:'2',killmsg:"It's you & me."})
  await enter(b,{club:'1',lastword:"I've left a gift <3"})
  const start=await sparring(t.world,a,b)
  assert.ok(JSON.parse(start.a.clbpara).skill.includes('c2_butcher'))
  let strikes=0,counters=0,searches=0,finisher
  const lines=[]
  const act=async(command,fields={},options={})=>{
    const packet=await cmd(a,command,fields,options)
    const p=await player(a),v=await player(b)
    const line=strip(packet.innerHTML?.log)
    if(p.action==='enemy'||line.includes('counterattack')||p.killnum)log(command,[p.hp,v.hp,p.sp,p.rage,p.action].join('/'),line.slice(0,115))
    if(line.includes('counterattack'))counters++
    lines.push(line)
    if(p.action==='corpse'&&!finisher)finisher=line
    assert.doesNotMatch(line,/[⟬⟦⟪\p{Script=Han}]|\bYou (?:is|against)\b|\bat You\b|You’s/u)
    return {p,v,packet,line}
  }
  clock.set(517)
  for(let i=0;i<91;i++){
    const p=await player(a)
    if(p.action==='corpse')break
    if(!p.action){
      const {packet,p:next}=await act('search')
      searches++
      if(next.action==='enemy'){
        assert.match(packet.innerHTML.cmd,/bskill_c2_butcher/)
        assert.match(strip(packet.innerHTML.cmd),/Costs 5 Rage/)
      }
      continue
    }
    assert.ok(['enemy','chase','pchase','dfight'].includes(p.action),p.action)
    assert.equal(p.bid,start.b.pid)
    const skill={mode:'revcombat',message:'Watch out!'}
    const {line}=await act('bskill_c2_butcher',skill)
    assert.match(line,/You use Carve on Birch!/)
    assert.match(line,/Watch out!/)
    strikes++
  }
  const last=await player(a),other=await player(b)
  assert.equal(last.action,'corpse')
  assert.equal(last.killnum,1)
  assert.equal(other.hp,0)
  assert.equal(last.bid,other.pid)
  assert.equal(other.bid,last.pid)
  assert.equal(other.state,22)
  assert.ok(strikes>=2&&counters>=1)
  assert.match(finisher,/You killed Birch!/)
  assert.match(finisher,/Birch cries out with one last breath, “I&#039;ve left a gift &lt;3”/)
  assert.match(finisher,/You tell Birch, “It&#039;s you &amp; me.”/)
  assert.match(lines.join(' '),/You take .*damage!/)
  assert.match(lines.join(' '),/You deal .*damage!/)
  const view=await send(b,'game',undefined,{language:'zh-Hant'})
  assert.doesNotMatch(view,/Histats|tracker\.dts\.gay/i)
  const film=async(who,language='en')=>{
    const listing=await send(who,'v1/replays')
    const result=await send(who,'v1/replays/'+listing.list[0].id,undefined,{language,get:{limit:'100'}})
    return result.frames.map(f=>({action:f.action,hp:f.stats.hp,killnum:f.stats.killnum,log:f.log.map(run=>run.t).join(''),prompt:f.prompt.map(run=>run.t).join('')}))
  }
  const dead=(await film(b)).at(-1)
  log('defeat',dead.hp,dead.log.slice(-267),dead.prompt.slice(-335))
  assert.equal(dead.hp,0)
  assert.match(dead.log,/Amber uses Carve on you!/)
  assert.doesNotMatch(dead.log,/![A-Z]|[⟪⟦⟬\p{Script=Han}]/u)
  assert.match(dead.prompt,/Killed by a player/)
  assert.ok(dead.prompt.includes(a))
  // Finishing a story and changing locales must not multiply end frames.
  await send(b,'end',null,{language:'zh-Hant'})
  const news=await send(b,'news')
  assert.match(strip(news),/Amber\s+cut down Attendee Birch with Fruit Knife/)
  assert.ok(news.includes("I&#039;ve left a gift &lt;3"))
  const open=await send(a,'game')
  assert.match(open,/name="mode" value="corpse"/)
  const request={nonce:'corpse_receive_6_001'}
  const {packet}=await act('itm6',{mode:'corpse'},request)
  assert.ok(contents(await player(a)).some(v=>v[0]===spoils))
  assert.equal((await player(b)).itm6,'')
  await restart()
  clock.attach(t.world)
  assert.deepEqual(await cmd(a,'itm6',{mode:'corpse'},request),packet)
  assert.equal(contents(await player(a)).filter(v=>v[0]===spoils).length,1)
  assert.equal((await player(b)).money,start.b.money)
  for(const language of ['zh-Hans','zh-Hant','en']){
    const frames=await film(a,language)
    const kill=frames.filter(f=>f.killnum===1)[0]
    assert.ok(kill.log.includes("It's you & me.")&&kill.log.includes("I've left a gift <3"))
    assert.ok(kill.log.includes(b))
    await send(b,'end',null,{language})
    const loss=await film(b,language)
    const defeat=loss.at(-1)
    assert.equal(defeat.action,'end')
    assert.equal(loss.filter(f=>f.action==='end').length,1)
    assert.ok(defeat.log.includes("I've left a gift <3"),defeat.log)
    if(language==='en'){
      assert.match(defeat.log,/Time of death:\s*\d{4}-\d\d-\d\d \d\d:\d\d:\d\d/)
      assert.match(defeat.log,/Killed by:\s*Amber/)
      assert.match(defeat.prompt,/Killed by a player/)
    }
    const text=frames.map(f=>f.log+' '+f.prompt).join(' ')+defeat.prompt+defeat.log
    assert.doesNotMatch(text,/[⟬⟦⟪]/)
    if(language==='en')assert.doesNotMatch(text,/\p{Script=Han}|\bYou is\b|\bat You\b|You’s/u)
    else assert.match(text,/解牛/)
  }
  // A third account can follow the fight using only the actual matching
  // death and public last words, in another language, after the restart.
  const watcher=t.users[2]
  const pair=await row("SELECT n.time,n.a,n.b,n.c,c.send,c.recv FROM bra_newsinfo n JOIN bra_chat c ON n.time=c.time AND n.deathcid=c.cid WHERE n.news='death22' AND c.type='3' ORDER BY n.nid DESC LIMIT 1")
  log('public',pair)
  assert.equal(Number(pair.recv),2)
  await enter(watcher,{llm_assist:'1'})
  await t.world.store.turn(({view})=>{
    view.write('UPDATE bra_players SET pls=4 WHERE type=0 AND name=?',watcher)
    view.write('UPDATE bra_game SET areatime=? WHERE groomid=0',pair.time+900)
  })
  for(const s of ['wc_prepare','wc_route','wc_grow'])await cmd(watcher,'wc_toggle_'+s)
  await cmd(watcher,'wc_hunt_set',{wc_hunt_kind:'player',wc_hunt_target:a},{language:'zh-Hant'})
  const hunt=await cmd(watcher,'search')
  log('pursuit',strip(hunt.innerHTML.log).slice(-308))
  assert.match(strip(hunt.innerHTML.log),/Public death notices/)
  assert.equal((await player(watcher)).pls,2)
  return {kills:last.killnum,strikes,counters,searches,loot:1,observed:true}
})
