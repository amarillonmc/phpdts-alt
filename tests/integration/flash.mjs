// Cover actual shared combat hooks referenced by the traveler's journal. The
// d20 is the only substituted calculation. The attack and shield are native.
import assert from 'node:assert/strict'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import * as R from '../../packages/engine/values.mjs'
const root='gamedata/ruleset/FLASH/'
const languages=['zh-Hans','zh-Hant','en']
export function flashFixture({log=()=>{},inspect=()=>{}}={}){
  const catalog=new Catalog('.')
  let die=20,rolls=0
  const c=new RuleContext({modules,strict:true,seed:42,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1},
    overrides:{diceroll:sides=>{assert.equal(sides,20);rolls++;return die}}})
  const g=c.globals,f=c.f
  c.run(root+'include/flash.content.php')
  g.flash_config=c.table('FLASH/gamecfg_1','flash_config')
  g.gamevars=R.from({flash:{start:1770000000}})
  const check=(tag,text)=>{
    const rows=languages.map(lang=>catalog.render(text,lang))
    inspect(tag,...rows)
    for(const t of rows)assert.ok(t&&!/[⟪⟫⟦⟧⟬⟭]/.test(t),tag+' '+t)
    assert.doesNotMatch(rows[2],/\p{Script=Han}/u)
    return rows
  }
  assert.equal(f.flash_cfg('seconds'),3600)
  assert.equal(f.flash_cfg('revivals'),11)
  assert.equal(f.flash_cfg('boundary_revives'),7)
  const permits=['first','horou','orihime','saya','final','button']
  for(const key of permits){
    const row=check(key,f.flash_report_text(key))
    if(key==='horou'){
      assert.ok(row[2].includes('1,000 final damage or more'))
      assert.ok(row[0].includes('达到 1000')&&row[1].includes('達到 1000'))
    }
    if(key==='saya'){
      assert.ok(row[2].includes('more than 10,000 DEF')&&row[2].includes('200 HP'))
      assert.ok(row[0].includes('防御高于一万')&&row[1].includes('防禦高於一萬'))
    }
    if(key==='first'){
      assert.ok(row[2].includes('Club Member ID'))
      assert.ok(row[2].includes('Challenger’s Seal'))
      assert.ok(row[2].includes('Lock Release Key'))
    }
  }
  const dead=new Set()
  for(let n=1;n<=12;n++){
    const row=check('revival.'+n,f.flash_revival_text(n))
    dead.add(row[2])
  }
  assert.equal(dead.size,12)
  const save=(flash={},killnum=0)=>R.from({killnum,clbpara:{flash:{finished:1770000030,result:'normal',deaths:3,...flash}}})
  const options=[
    [1,{}],[1,{jojo_missing:true}],[2,{result:'true',deaths:6}],[2,{result:'true',deaths:7}],
    [3,{result:'lost',reason:'timeout'}],[3,{result:'lost',reason:'death'}],
    [4,{result:'easter',reason:'gameover'}],[4,{result:'easter',reason:'button'}],[5,{result:'escape_bad'}]
  ]
  const endings=new Set()
  for(const [id,flash] of options){
    const [title,body]=R.vals(f.flash_ending_copy(save(flash)))
    const row=check('ending.'+id,title+' / '+body)
    assert.ok(row.every(s=>s.startsWith('FL'+id)))
    endings.add(row[2])
  }
  assert.equal(endings.size,options.length)
  const set={deaths:1,fed:12,death_places:{5:3},finished:1770003000,gate_trips:3,jojo_missing:true}
  const extras=Object.entries(f.flash_ending_extras(save(set,35)))
  for(const [i,[title,text]] of extras.entries())check('extra.'+i,title+' / '+text)
  assert.equal(extras.length,7)
  const from=(v,n=34)=>R.keys(f.flash_ending_extras(save(v,n))).length
  assert.equal(from({deaths:2,fed:11,death_places:{5:2},finished:1770002999,gate_trips:2,origin_trips:15}),0)
  assert.equal(from({origin_trips:16}),1)
  assert.equal(from({result:'escape_bad',jojo_missing:true}),0)
  c.run('include/global.func.php')
  c.run('include/game/mianhuping.func.php')
  c.run('include/game/revattr.func.php')
  const fighter=(type,skills,data={})=>R.temp(R.from({type,name:'Traveler',nm:'Traveler',
    ex_keys:[],wepe:420,def:10000,hp:630,mhp:700,weppara:{},clbpara:{skill:skills,skillpara:{npc_mecstasy:{active:1}}},...data}))
  const reflected=[
    [999,1,0],[1000,1,777770],[1000,2,1000],[1000,19,1000],[1000,20,0],
    [50001,2,30000,19,'⟦n00032⟧'],[50001,2,50001,19,'Crimson'],[50001,2,50001,19,'红暮'],
    [50001,1,30000,19,'⟦n00032⟧'],[50001,2,50001,0,'⟦n00032⟧'],
    [1000,2,333,0,'Witness',667],[1000,2,0,0,'Witness',1111]
  ]
  for(const [damage,d,expected,type=0,name='Tester',shield=0] of reflected){
    die=d;rolls=0;g.log=''
    const pa=fighter(type,[],{final_damage:damage,name}),pd=fighter(16,['npc_overrainbow'])
    R.put(pa.value.clbpara,'binglai_shield',shield)
    assert.equal(R.copy(pa.value).clbpara.binglai_shield,shield)
    f['revattr\\get_hurt_events'](pa,pd,true)
    assert.equal(rolls,damage>=1000?1:0)
    assert.equal(pa.value.overrainbow_damage??0,expected)
    assert.equal(pa.value.hp,630) // deferred to the end of the hit
    if(shield)assert.equal(pa.value.clbpara.binglai_shield??0,Math.max(shield-damage,0))
  }
  const boundaries=[
    [10001,201,0],[10000,201,1],[9999,201,1],[10000,200,420],
    [10000,199,420],[10000,620,420],[10000,619,419],[10000,621,420],
    [10000,201,420,[]],[10000,201,0,['fireseed3']],[10000,201,0,['fireseed4']]
  ]
  for(const [def,hp,value,skills=['npc_perfectspy']] of boundaries)for(const owner of [0,1]){
    const pa=fighter(0,owner?[]:['npc_mecstasy'])
    const pd=fighter(16,owner?[...skills,'npc_mecstasy']:skills,{hp,def})
    assert.equal(f['revattr\\get_fix_damage'](pa,pd,true),value)
  }
  const report={notes:permits.length,revivals:dead.size,endings:endings.size,extras:extras.length,
    reflection:reflected.length,ecstasy:boundaries.length*2}
  log(report)
  return report
}
