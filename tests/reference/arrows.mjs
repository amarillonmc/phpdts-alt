// Manual use in the PHP caller passes an unset local variable. Its automatic
// combat path passes the real player and supplies the reference result.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {originals} from '../../tools/port/object-data.mjs'
import * as R from '../../packages/engine/values.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const inputs=[]
const raw=text=>text.replace(/⟦([a-z]\d{5})⟧/g,(_,id)=>{assert.ok(originals[id],id);return originals[id]})
const catalog=new Catalog('.')
for(const [id,sk] of [['i02012','c'],['i02013','u'],['i02014','p'],['i02015','d'],['i02012','rc'],['i02015','']])
  for(const wc of [0,199,200,399,400,799,800,1024])
    for(const wepsk of ['Nc','ic','r','er'])
      for(const stock of ['1','2','7']){
        const i=[1,3,6][inputs.length%3]
        inputs.push([i,{wep:'⟦i01960⟧',wepk:'WB',wepe:360,weps:'∞',wepsk,wc,['itm'+i]:'⟦'+id+'⟧',
          ['itmk'+i]:'GA',['itmsk'+i]:sk,['itme'+i]:1,['itms'+i]:stock}])
      }
const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/arrows.php'],
  {encoding:'utf8',input:raw(JSON.stringify(inputs)),maxBuffer:4_000_000})
if(php.status!==0||php.error)throw php.error??Error(php.stderr.slice(0,359))
assert.equal(php.stderr,'')
const expected=php.stdout.trim().split('\n').map(s=>JSON.parse(s))
assert.equal(expected.length,inputs.length)
const c=new RuleContext({modules,strict:true,seed:1,budget:3500000,
  constants:{IN_GAME:true,GAME_ROOT:'/',CURSCRIPT:'game'},globals:{log:'',nosta:'∞'}})
for(const unit of ['global.func','game/item2.func','game/itemmain.func','game/item.ammo'])c.include('include/'+unit+'.php',c.globals,true)
c.run('gamedata/cache/resources_1.php')
let warnings=0,pairs=0
for(const [n,[idx,profile]] of inputs.entries()){
  const [reference,unmodified,missingStat,message]=expected[n]
  assert.deepEqual(unmodified,JSON.parse(raw(JSON.stringify(profile))))
  if(missingStat)warnings++
  if(+reference.weps===2)pairs++
  for(const manual of [true,false]){
    c.globals.log=''
    const p=R.temp(R.from(profile))
    if(manual)c.f.item_ammo_arrows(String(idx),p)
    else c.f.itemuse_ugb(p,idx)
    assert.deepEqual(JSON.parse(raw(JSON.stringify(R.plain(p.value)))),reference)
    for(const locale of ['zh-Hans','zh-Hant','en']){
      const text=catalog.render(c.globals.log,locale).replace(/<[^>]*>/g,'').trim()
      assert.doesNotMatch(text,/[⟬⟦⟪]/u)
      if(locale==='zh-Hans')assert.equal(text,message.trim())
      if(locale==='en'){
        assert.doesNotMatch(text,/\p{Script=Han}/u)
        assert.match(text,/Compound Bow/)
      }
    }
  }
}
assert.ok(pairs>0&&warnings>0)
console.log({examples:inputs.length,pairs,missingSkillInPHP:warnings,paths:2})
