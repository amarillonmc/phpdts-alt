import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {Catalog} from '../../apps/server/catalog.ts'

const raw=f=>JSON.parse(readFileSync('resources/rules/BUFFALO/'+f+'_1.json','utf8'))
const recipes=Object.values(raw('mixitem').mixinfo).map(r=>r.result).filter(row=>/^🎆[HVOD]$/u.test(row?.[1]))
const items=[...recipes,...raw('randomFS').sundata]
assert.equal(items.length,20)
const catalog=new Catalog('.')
const c=new RuleContext({modules,strict:true,seed:1,budget:8000000,
  constants:{IN_GAME:true,CURSCRIPT:'command',GAME_ROOT:'/'},globals:{log:'',nosta:'∞'}})
c.include('include/game/item.other.php')
const input=[]
const labels=['HPRecover','Prof','HP','Def']
const caps=[[510,1080,2330,5730],[201,502,2003,8011],[1001,3002,5003,8008],[1001,3002,5003,8008]]
const base={name:'Willow',mhp:1000,hp:705,msp:500,sp:470,wp:51,wk:87,wg:10,wc:61,wd:99,wf:100,def:85}
const types=['🎆H','🎆V','🎆O','🎆D']
for(const [i,[itm,kind,effect]]of items.entries()){
  const rank=Math.floor(i/4),k=i%4,amount=Number(effect)
  assert.equal(kind,types[k])
  const cap=caps[k][rank]??50000
  const label='fireseedmax'+labels[k]+'Add'
  for(const slot of [1,3,6])for(const uses of ['1','2','∞']){
    for(const n of [0,1,cap-amount-1,cap-amount,cap-amount+1,cap-1,cap,cap+1]){
      const clbpara={fireseedmaxProfAdd:0,fireseedmaxHPAdd:0,fireseedmaxDefAdd:0}
      if(k)clbpara[label]=n
      const hp=k?base.hp:base.mhp+n
      input.push([slot,{...base,hp,sp:n%2?480:500,clbpara,
        ['itm'+slot]:itm,['itmk'+slot]:kind,['itme'+slot]:amount,['itms'+slot]:uses,['itmsk'+slot]:'r'}])
    }
  }
}
for(const kind of types)for(const uses of ['1','2','∞'])input.push([5,{...base,
  itm5:'⟦i00588⟧',itmk5:kind,itme5:1,itms5:uses,itmsk5:'',clbpara:{fixture:1}}])
const probe=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1','tests/reference/embers.php'],{
  input:input.map(row=>catalog.render(JSON.stringify(row),'zh-Hans')).join('\n')+'\n',
  maxBuffer:20000000,encoding:'utf8'})
assert.equal(probe.status,0,probe.stderr.slice(-730))
const expected=probe.stdout.trim().split('\n').map(l=>JSON.parse(l))
assert.equal(input.length,expected.length)
const plain=s=>s.replace(/<[^<>]+>/g,'').replace(/\s+/g,'')
const messages=new Set()
let capped=0,stamina=0
for(const [index,[slot,profile]] of input.entries()){
  const p=R.from(profile)
  c.globals.log=''
  c.f.item_fireworks(slot,R.temp(p))
  const actual=JSON.parse(catalog.render(JSON.stringify(R.plain(p)),'zh-Hans'))
  const [ref,log]=expected[index]
  assert.deepEqual(actual,ref,'actor '+index)
  const zh=plain(catalog.render(c.globals.log,'zh-Hans'))
  // BUFFALO applies Stamina before its "no HP" notice. Preserve the
  // amount even when HP is full and add one explicit sentence about it.
  const spOnly=ref.sp>profile.sp&&ref.hp===profile.hp
  const extra=spOnly?'体力恢复了'+(ref.sp-profile.sp)+'点。':''
  assert.equal(zh,plain(log).replace('但是似乎并没有回复生命！','但是似乎并没有回复生命！'+extra),'original wording '+index+' '+zh)
  messages.add(zh)
  for(const lang of ['en','zh-Hans','zh-Hant']){
    const text=catalog.render(c.globals.log,lang)
    assert.ok(text&&!/[⟪⟦⟬]/u.test(text))
    if(spOnly){
      const amount=ref.sp-profile.sp
      const msg=lang==='en'?'You still recover '+amount+' Stamina.':lang==='zh-Hans'?extra:'體力恢復了'+amount+'點。'
      assert.ok(text.replace(/<[^<>]+>/g,'').includes(msg),lang+' '+text.slice(0,250))
    }
    if(lang==='en')assert.doesNotMatch(text,/\p{Script=Han}|You give |Xyz|\d+(?:more|HP|Stamina)/u)
  }
  if(zh.includes('更高的代码片段'))capped++
  if(p.sp>profile.sp&&p.hp===profile.hp)stamina++
}
assert.equal(capped,612)
assert.equal(stamina,36)
console.log({examples:input.length,items:items.length,distinct:messages.size,capped,staminaOnly:stamina})
