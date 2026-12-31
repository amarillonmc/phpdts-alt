// Compare the entire returned row, not just its type. Identical item names
// are common in the wild, including different instance data on the same tile.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {RuleContext} from '../../packages/engine/context.mjs'
import {RuleDatabase} from '../../packages/engine/database.mjs'
import * as R from '../../packages/engine/values.mjs'
import {modules} from '../../packages/rules/modules.mjs'

const kinds=['WK','WG','DB','DH','A','HH','HS','HB','X','Y','ER','Q','ticket','ss','PS','']
const input=[]
for(let n=0;n<4096;n++){
  const count=n<64?n:n<2048?2:1+n%19
  const items=Array.from({length:count},(_,i)=>{
    const itmk=n>=64&&n<2048?['WK','X'][i]:kinds[(i+7*n)%kinds.length]
    return {iid:String(7+i*19),itm:'One',itmk,itme:String(n%17),itms:n%5?'1':'∞',itmpara:JSON.stringify({serial:n*100+i})}
  })
  input.push([3000+n*79,items])
}
const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/dragon.php'],
  {encoding:'utf8',input:JSON.stringify(input),maxBuffer:8000000})
if(php.error)throw php.error
assert.equal(php.status,0,php.stderr.slice(-510))
assert.equal(php.stderr,'')
const expected=php.stdout.trim().split('\n').map(line=>JSON.parse(line))
assert.equal(expected.length,input.length)
const c=new RuleContext({modules,strict:true,seed:1,budget:8000000,
  constants:{IN_GAME:true,CURSCRIPT:'command',GAME_ROOT:'/'}})
c.include('include/game/race.func.php')
let rows
const db=new RuleDatabase({has:name=>name==='bra_mapitem',read:()=>rows})
c.globals.db=db
const sample={WK:0,X:0}
for(const [i,[seed,items]] of input.entries()){
  c.reseed(seed)
  rows=items
  const result=db.query("SELECT * FROM bra_mapitem WHERE pls = '2'")
  const picked=c.f.race_dragon_pick_item(result,db.num_rows(result))
  assert.deepEqual([picked?{...R.plain(picked)}:null,result.at,c.f.mt_rand(1,999999)],expected[i],'case '+i)
  if(i>=64&&i<2048)sample[picked.itmk]++
}
assert.ok(sample.X>sample.WK&&sample.WK>0)
console.log({examples:input.length,mixed:sample,kinds:kinds.length})
