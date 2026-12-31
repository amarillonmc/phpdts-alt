// Type 14 is a fixed group. Exercise the real summon, including the
// news and room persistence, with and without a surviving target.
import assert from 'node:assert/strict'
import {playSolo,inventory,token} from './solo.mjs'

export const polyhedron=(database,log=()=>{})=>playSolo(database,async t=>{
  const {cmd,arrange,player,advance,restart,text,render,initial}=t
  const rows=(sql,...args)=>t.world.store.turn(({view})=>view.read(sql,...args))
  const edit=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  const targets=()=>rows('SELECT pid,name,hp,pls FROM bra_players WHERE type=14 ORDER BY pid')
  const others=()=>rows('SELECT pid,pls FROM bra_players WHERE type NOT IN (0,14) ORDER BY pid')
  const news=()=>rows("SELECT a,b FROM bra_newsinfo WHERE news='npcmove' ORDER BY nid")
  const group=await targets()
  log('group',group)
  assert.equal(group.length,3)
  assert.ok(group.every(p=>p.hp>0))
  const original=await others()
  const item=token('i02746')
  const use=async ()=>{
    await arrange({...inventory({1:[item,'Z',1,'1','Z']}),action:'',bid:0,state:0,pls:2})
    advance(3000)
    return cmd({mode:'command',command:'itm1'})
  }
  await edit('UPDATE bra_players SET hp=0 WHERE pid=?',group[0].pid)
  const c=await use()
  const moved=await targets()
  log('summon',text(c),moved,await news())
  assert.equal(moved[0].pls,group[0].pls)
  assert.equal((await player()).itm1,'')
  const events=await news()
  assert.equal(events.length,2)
  for(const lang of ['en','zh-Hans','zh-Hant']){
    const line=text(c,lang)
    assert.doesNotMatch(line,/[⟬⟦⟪]/)
    if(lang==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
    assert.ok(!line.includes(render(group[0].name,lang)))
    for(const p of moved.slice(1)){
      assert.ok(p.pls>0&&p.pls!==group.find(q=>q.pid===p.pid).pls)
      assert.ok(events.some(e=>e.a===initial.name&&e.b===p.name))
      assert.ok(line.includes(render(p.name,lang)))
    }
  }
  await restart()
  assert.deepEqual(await targets(),moved)
  assert.deepEqual(await others(),original)
  await edit('UPDATE bra_players SET hp=0 WHERE type=14')
  await use()
  assert.equal((await player()).itm1,item)
  assert.deepEqual(await news(),events)
  assert.deepEqual((await targets()).map(p=>p.pls),moved.map(p=>p.pls))
  return {moved:2,unchanged:original.length+1,emptyRetained:true}
})
