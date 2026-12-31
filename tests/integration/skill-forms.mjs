// Values come from generated names in skill_temp, skill_c5_focus and
// skill_mercpage. A missing field silently falls back to one or to no-op.
import assert from 'node:assert/strict'
import {playSolo,inventory} from './solo.mjs'
const meta=p=>JSON.parse(p.clbpara)
const prepared={...inventory(),action:'',bid:0,hp:500,mhp:500,att:70,def:80,sp:500,msp:500,skillpoint:45,
  pls:2,pgroup:0,lvl:35,club:11,state:0,inf:'',rage:100,money:30000}
const troops=p=>meta(p).skillpara.c11_merc
export const skillForms=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,cmd,text,arrange,player,row,advance,restart}=t
  const choices={c1_veteran:['K','q','W'],c5_focus:['0','2','1'],c10_inspire:['3','9','12'],c21_creation:['g','G','+','*','🍎','🧰']}
  const skills=['s_hp','s_ad','tl_allin','c11_merc','tl_turnabout',...Object.keys(choices)]
  const info={...meta(initial),skill:skills,skillpara:{c11_merc:{active_t:0},c1_veteran:{choice:'D'},
    c5_focus:{choice:1},c10_inspire:{choice:1,lvl:0},c21_creation:{choice:'A'}}}
  let actions=0
  const step=async(command,values={},seed=371)=>{
    advance(5000)
    const language=['en','zh-Hans','zh-Hant'][actions++%3]
    const submit={mode:'revskpts',command,...values}
    const ctx=await cmd(t.world.catalog.command(submit,language),{seed,language})
    log('form',actions,command,text(ctx).slice(-180))
    for(const l of ['en','zh-Hans','zh-Hant'])assert.doesNotMatch(text(ctx,l),/[⟪⟦⟬]/)
    assert.doesNotMatch(text(ctx),/\p{Script=Han}/u)
    return player()
  }
  const many=(id,n,others={})=>step('upgskill_'+id,{['upgskill_'+id+'_nums']:String(n),...others})
  const status=p=>[p.skillpoint,p.hp,p.mhp,p.att,p.def]
  await arrange({...prepared,clbpara:JSON.stringify(info)})
  assert.deepEqual(status(await many('s_hp',7,{upgskill_s_ad_nums:'19'})),[38,521,521,70,80])
  const paid=await many('s_ad',6)
  assert.deepEqual(status(paid),[32,521,521,94,116])
  for(const n of [0,-5,33])assert.deepEqual(status(await many('s_hp',n)),status(paid))
  assert.deepEqual(status(await step('upgskill_s_hp')),[31,524,524,94,116])
  for(const [id,values]of Object.entries(choices)){
    const choose=v=>step('swtskill_'+id,{[id+'upgpara']:v})
    for(const v of values)assert.equal(String(meta(await choose(v)).skillpara[id].choice),v)
    const invalid=await choose('not-an-option')
    assert.equal(String(meta(invalid).skillpara[id].choice),values.at(-1))
  }
  await restart()
  const keep=meta(await player())
  for(const [id,values]of Object.entries(choices))assert.equal(String(keep.skillpara[id].choice),values.at(-1))
  for(const target of [0,76,108]){
    await arrange({rage:90})
    const cast=await many('tl_allin',target)
    assert.equal(meta(cast).tl_allin_val,target)
    assert.equal(cast.rage,40)
    assert.equal(cast.nikstatusa,4)
  }
  const blocked=await many('tl_allin',12)
  assert.equal(meta(blocked).tl_allin_val,108)
  // Hire through the skill path, and address a specific member by key.
  await arrange({...prepared,clbpara:JSON.stringify(info),nikstatusa:0,nikstatuse:0})
  const recruit=seed=>step('upgskill_c11_merc',{},seed)
  await arrange({money:1499})
  assert.equal((await recruit(8)).money,1499)
  await arrange({money:30000})
  const first=await recruit(72)
  const hired=await recruit(189)
  assert.equal(first.money,28500)
  assert.equal(hired.money,27000)
  const group=troops(hired)
  const keys=Object.keys(group.id)
  assert.equal(group.active_t,2)
  assert.equal(keys.length,2)
  const [a,b]=keys
  const merc=k=>row('SELECT * FROM bra_players WHERE pid=?',Number(group.id[k]))
  for(const i of keys){
    const m=await merc(i)
    assert.equal(m.pls,2)
    assert.equal(m.type,25)
    assert.equal(Number(meta(m).oid),initial.pid)
  }
  const order=(key,extra={})=>step('actskill_c11_merc',{c11_mercmkey:String(key),...extra})
  const field=i=>'c11_merc'+i+'moveto'
  const move=(i,to)=>order(i,{[field(i)]:String(to)})
  await restart()
  const sent=await order(b,{[field(a)]:'4',[field(b)]:'5'})
  assert.equal((await merc(a)).pls,2)
  assert.equal((await merc(b)).pls,5)
  assert.equal(sent.money,hired.money-2*group.paid[b])
  assert.equal(troops(sent).cancover[b],0)
  assert.equal((await move(b,5)).money,sent.money)
  assert.equal((await move('87',8)).money,sent.money)
  const back=await move(b,2)
  assert.equal((await merc(b)).pls,2)
  assert.equal(troops(back).cancover[b],1)
  // Back in the employer's zone. Send the second recruit, reacquire the
  // marked target, and then move away to release the mark.
  const foe=(await row('SELECT pid FROM bra_players WHERE type NOT IN (0,25) AND hp>0 AND type<10 ORDER BY pid LIMIT 1')).pid
  const settle=fn=>t.world.store.turn(({view})=>fn(view))
  await settle(v=>v.write("UPDATE bra_players SET pls=2,pgroup=0,hp=500000,mhp=500000,att=1,wepe=1,wepsk='',pose=0,tactic=4 WHERE pid=?",foe))
  await arrange({bid:foe,action:'enemy'})
  advance(5000)
  const sentOut=await cmd({mode:'revcombat',command:'bskill_c11_merc'+b},{seed:349})
  const paidAttack=await player()
  log('dispatch',text(sentOut).slice(0,248),troops(paidAttack).mms)
  assert.equal(paidAttack.money,back.money-10*group.paid[b])
  assert.equal(Number(meta(await merc(b)).mercchase),foe)
  assert.equal(troops(paidAttack).mms[b],14)
  await restart()
  await arrange({action:'',bid:0})
  const pursue=await order(b,{c11_mercchase:'', [field(b)]:'8'})
  // The legacy attack adds ten before checking its extra unit. At
  // 14 + 10 + 1 it charges the periodic wage AND the attack fee.
  assert.equal(pursue.money,paidAttack.money-11*group.paid[b])
  assert.equal(troops(pursue).mms[b],0)
  assert.equal((await merc(b)).pls,2)
  await arrange({action:'',bid:0})
  const stamp=async(who,n)=>{
    const data=meta(await player())
    data.skillpara.c11_merc.mms[who]=n
    await arrange({clbpara:JSON.stringify(data)})
  }
  // At exactly the dispatch fee the original menu still permits the
  // attack. Salary is checked first. An unsigned balance persists as 0.
  await stamp(b,14)
  await arrange({action:'enemy',bid:foe,money:10*group.paid[b]})
  advance(5000)
  const limit=await cmd({mode:'revcombat',command:'bskill_c11_merc'+b},{seed:349})
  log('payday boundary',text(limit).slice(0,186))
  const paidInFull=await player()
  assert.equal(troops(paidInFull).mms[b],0)
  assert.equal(paidInFull.money,0)
  assert.equal((await restart()).money,0)
  await arrange({action:'',bid:0,money:pursue.money})
  const away=await move(b,4)
  assert.equal(meta(await merc(b)).mercchase,0)
  // The legacy move checks first and only then adds two.
  assert.equal(away.money,pursue.money-2*group.paid[b])
  assert.equal(troops(away).mms[b],2)
  const search=async()=>{
    await arrange({pls:2,sp:500,bid:0,action:''})
    advance(5000)
    const result=await cmd({mode:'command',command:'search'},{seed:742})
    const after=await player()
    log('payroll',troops(after).mms,after.money,text(result).slice(0,147))
    return after
  }
  await settle(v=>{
    v.write('UPDATE bra_players SET pls=10 WHERE type>0 AND pls=2')
    v.write('UPDATE bra_mapitem SET pls=10 WHERE pls=2')
    v.write('UPDATE bra_maptrap SET pls=10 WHERE pls=2')
  })
  assert.equal(t.world.arena.settings.countMercenaryActions,false)
  const legacy=await search()
  assert.equal(troops(legacy).mms[a],0)
  assert.equal(troops(legacy).mms[b],2)
  assert.equal(legacy.money,away.money)
  t.world.arena.settings.countMercenaryActions=true
  const normal=await search()
  assert.equal(troops(normal).mms[a],1)
  assert.equal(troops(normal).mms[b],3)
  await stamp(b,23)
  const at24=await search()
  assert.equal(troops(at24).mms[b],24)
  assert.equal(at24.money,normal.money)
  const initialSalary=(await merc(b)).money
  const payday=await search()
  assert.equal(troops(payday).mms[b],0)
  assert.equal(payday.money,normal.money-group.paid[b])
  assert.equal((await merc(b)).money,initialSalary+group.paid[b])
  assert.equal(troops(payday).coverp[b],troops(at24).coverp[b]+(troops(at24).coverp[b]<90?3:0))
  await stamp(b,24)
  const over=await move(b,3)
  assert.equal(troops(over).mms[b],1)
  assert.equal(over.money,payday.money-3*group.paid[b])
  const fire=i=>order(i,{c11_mercfire:String(i)})
  await fire(a)
  const left=troops(await restart())
  assert.equal(left.id[a],undefined)
  assert.equal(left.id[b],group.id[b])
  await fire(b)
  assert.deepEqual(Object.keys(troops(await player()).id),[])
  // Only an active contract can trigger non-payment. The employer loses
  // the remainder and survives at exactly one HP. No stale cover state.
  const freshHire=await recruit(721)
  const next=troops(freshHire)
  const last=Object.keys(next.id)[0]
  assert.ok(next.paid[last]>0)
  await stamp(last,24)
  await arrange({money:next.paid[last]-1})
  t.world.arena.settings.countMercenaryActions=true
  const broke=await search()
  assert.equal(broke.hp,1)
  assert.equal(broke.money,0)
  for(const key of ['id','paid','coverp','mms','leave','cancover'])assert.equal(troops(broke)[key]?.[last],undefined)
  const saved=await restart()
  assert.equal(saved.money,0)
  assert.equal(saved.hp,1)
  assert.deepEqual(Object.keys(troops(saved).id),[])
  return {actions,choices:Object.keys(choices).length,hires:keys.length+1,payrolls:2,chases:1}
},{name:'Officer'})
