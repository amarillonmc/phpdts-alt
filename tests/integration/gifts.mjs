import assert from 'node:assert/strict'
import {playSolo,token,inventory,contents} from './solo.mjs'
import {readFileSync} from 'node:fs'
const table=name=>JSON.parse(readFileSync('resources/rules/BUFFALO/random'+name+'_1.json','utf8'))
export const testGifts=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,player,cmd,arrange,advance,restart,text}=t
  const scenarios=[
    ['i00005','ps',1,'item','antimeta'],['i00322','🎆B',1,'FS','sundata'],
    ['i02120','🎆C',1,'FSW','superjoke'],['i02178','p0KEY',3,'KEY','itmlow'],
    ['i02740','p000',1,'00','antimeta'],['i02740','p0P',2,'WP','itmlow'],
    ['i02740','p0K',2,'WK','itmlow'],['i02740','p0G',2,'WG','itmlow'],
    ['i02740','p0C',2,'WC','itmlow'],['i02740','p0D',2,'WD','itmlow'],
    ['i02740','p0F',2,'WF','itmlow'],['i02740','p0O1',2,'O1','itmlow']
  ]
  const results=[]
  for(const [id,kind,forced,name,tier] of scenarios){
    advance()
    const language=['en','zh-Hans','zh-Hant'][results.length%3]
    await arrange({...inventory({1:[token(id),kind,1,1,'']}),clbpara:initial.clbpara,
      nikstatusa:forced,nikstatuse:999,state:initial.state,action:initial.action})
    const rolls=[]
    const ctx=await cmd({mode:'command',command:'itm1'},{seed:322+results.length,language,onRoll:(...v)=>rolls.push(v)})
    const after=await player(),got=contents(after).filter(row=>row[0])
    const info={kind,got,log:text(ctx),forced:after.nikstatusa,rolls:rolls.slice(-5)}
    log(info)
    assert.equal(got.length,1,JSON.stringify(info))
    assert.ok(table(name)[tier].some(row=>row.every((v,i)=>String(got[0][i])===v)),JSON.stringify(info))
    assert.equal(+after.nikstatusa,0)
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const msg=text(ctx,lang)
      assert.doesNotMatch(msg,/[⟪⟦⟬]/)
      if(lang==='en')assert.doesNotMatch(msg,/\p{Script=Han}/u)
    }
    results.push(got[0])
  }
  const saved=await player()
  assert.deepEqual(contents(await restart()),contents(saved))
  // opened_pack must survive restart. The repeated bag is relisted at
  // a fixed price even if this particular weapon bag has never been opened.
  const relisted=()=>t.row("SELECT count(*) AS n FROM bra_shopitem WHERE item=? AND itmk='p0K' AND kind=17 AND num=1 AND price=20 AND area=0",token('i02740'))
  const before=await relisted()
  advance()
  await arrange({...inventory({1:[token('i02740'),'p0K',1,1,'']}),nikstatusa:1,nikstatuse:999})
  const repeat=await cmd({mode:'command',command:'itm1'},{seed:9903})
  const returned=await player()
  log('Repeated',text(repeat),contents(returned).filter(row=>row[0]))
  assert.equal(returned.itm1,token('i02926'))
  assert.equal(returned.itmk1,'X')
  assert.equal(+(await relisted()).n,+before.n+1)
  assert.ok(text(repeat).includes('shop'))
  // A full bag must leave the new object in hand. Verify neither the other
  // items nor an unconsumed second box is lost on the prompt or on restart.
  const occupied=Object.fromEntries([2,3,4,5,6].map(i=>[i,[token('i00947'),'HB',100,1,'']]))
  const full=inventory({1:[token('i00005'),'ps',1,2,''],...occupied})
  advance()
  await arrange({...full,itmnum:6,itmnumlimit:6,clbpara:initial.clbpara,nikstatusa:1,nikstatuse:999})
  const ask=await cmd({mode:'command',command:'itm1'},{seed:1540})
  const waiting=await player()
  log('Full',text(ask),contents(waiting).map(r=>r[0]))
  for(const i of [1,2,3,4,5,6])assert.equal(waiting['itm'+i],full['itm'+i])
  assert.equal(+waiting.itms1,1)
  assert.ok(table('item').antimeta.some(row=>row[0]===waiting.itm0))
  assert.deepEqual(contents(await restart()),contents(waiting))
  return {opened:results.length,relisted:1,full:1}
})
