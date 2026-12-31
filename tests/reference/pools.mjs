import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {RuleContext} from '../../packages/engine/context.mjs'
import {RuleDatabase} from '../../packages/engine/database.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import * as R from '../../packages/engine/values.mjs'

const names=['Amber','Birch','Coral','Drake','Echo']
const skills=['wc_appraise','wc_prepare','wc_route','wc_hunt','wc_grow']
function scenario(i){
  const area=[0,1,2,3,4,5,8,11][i%8]
  const mode=i===0?2:[2,3,5,7,0,1,4,6,9][Math.floor(i/8)%9]
  const players={},users=[],bets=[]
  for(const [j,name]of names.entries()){
    const n=i?(i+j)%6:0
    const skill=skills.slice(0,Math.max(0,n-1))
    const learned=n?{[skills[n-1]]:1}:{}
    const clbpara=JSON.stringify({skill,wheelchair:{learned}})
    players[name]={name,type:0,race:0,clbpara,credits:[0,3999,4000,9999,10000,10001,53000][Math.floor(i/7)%7],
      cmdnum:i?[0,98,99,100,101][(j+i)%5]:0,validtime:4900,deathtime:j%2?4999:0}
    users.push({uid:j+1,username:name,credits2:2000+j*300})
    if(i===0&&j>=3||i&&j>=(i*17%6))continue
    const winner=i===0?j<2:(j+i)%3!==0
    const target=winner?3:2
    const wager=i===0?[130,37,691][j]:(i*17+j*941)%1000+1
    const odds=i===0?[4.4253,4.5455,5][j]:Number((900/(181+(i+j*267)%419)).toFixed(4))
    bets.push({uid:j+1,uname:name,bid:target+1,bname:names[target],wager,odds})
  }
  return {players,users,bets,area,mode,winner:'Drake'}
}
const rows=Array.from({length:576},(_,i)=>scenario(i))
// Include the no-vote case, a self-backed winner and late rounds in
// which the payout must refund principal instead of reducing it.
for(const i of [1,3,5,7,8,10,14,16,19,23,24,27,29,30,31]){
  for(const side of ['Drake','Echo']){
    const s=scenario(i)
    s.bets=names.map((uname,n)=>({uid:n+1,uname,bname:side,bid:side==='Drake'?4:5,wager:n*93+12,odds:n+1}))
    rows.push(s)
  }
}
// On the normal route the last save resets validnum before payout.
// Run the original save as well as the helper-only reference cases.
for(const amount of [0,399,999,1000,1999,2000,2001,4000,9999,10000,10001,80000]){
  for(const area of [0,5]){
    const s=scenario(0)
    for(const p of Object.values(s.players))p.credits=amount
    rows.push({...s,area,closed:true})
  }
}
const cli=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/pools.php'],
  {input:JSON.stringify(rows),encoding:'utf8',maxBuffer:8000000})
assert.equal(cli.status,0,cli.stderr.slice(-840))
const reference=JSON.parse(cli.stdout)
const catalog=new Catalog('.')
const view=new Projection(),db=new RuleDatabase(view,{strict:true})
const c=new RuleContext({modules,strict:true,db,constants:{IN_GAME:true,CURSCRIPT:'index',GAME_ROOT:'/'}})
c.include('include/global.func.php')
c.include('include/system.func.php')
const g=c.globals
Object.assign(g,{db,tablepre:'bra_',gtablepre:'bra_',now:5000,areaadd:4})
let paid=0,refunds=0,nobody=0
for(const [i,s]of rows.entries()){
  view.begin()
  try{
    for(const user of s.users)db.array_insert('bra_users',R.from(user))
    for(const {name,clbpara}of Object.values(s.players))db.array_insert('bra_players',R.from({name,clbpara}))
    for(const bet of s.bets)db.array_insert('bra_gambling',R.from(bet))
    Object.assign(g,{validnum:names.length,areanum:4*s.area,gamevars:R.record()})
    if(s.closed){
      Object.assign(g,{groomid:0,gamestate:0,gamenum:1,winmode:s.mode,winner:s.winner,starttime:5600,
        areatime:5600,arealist:R.from([0,1,2]),areawarn:0,weather:0,hack:0,combonum:0})
      c.f.save_gameinfo()
      assert.equal(g.validnum,0)
    }
    const update=c.f.get_gambling_result(R.from(s.players),s.winner,s.mode)
    const raw=String(g.gamevars.gblog)
    const text=catalog.render(raw,'zh-Hans')
    const notes=R.vals(g.gamevars.bwlist).map(n=>[catalog.render(n.uname,'zh-Hans'),Number(n.crup),Number(n.crrst)])
    assert.deepEqual([JSON.parse(JSON.stringify(R.plain(update))),text,notes],reference[i],'Payout case '+i)
    assert.doesNotMatch(catalog.render(raw,'en'),/[\p{Script=Han}⟪⟦]/u)
    if(i===0){
      assert.equal(notes[0][1],601)
      console.log('Precision boundary',text,notes)
      // Without the fixed-point column, a naive port gives Amber one extra
      // Qiegao. Exercise the exact same settlement on the unrounded numbers.
      view.write('UPDATE bra_gambling SET odds=? WHERE uid=1',(31*5+99*4.24528)/130)
      view.write('UPDATE bra_gambling SET odds=? WHERE uid=2',4.54545)
      c.f.get_gambling_result(R.from(s.players),s.winner,s.mode)
      assert.equal(g.gamevars.bwlist.Amber.crup,602)
    }
    if(notes.length)paid++
    if(text.includes('少于本金'))refunds++
    if(text.includes('无判断正确者'))nobody++
  }finally{view.finish(false)}
}
view.close()
assert.ok(paid&&refunds&&nobody)
console.log({cases:rows.length,paid,refunds,nobody})
