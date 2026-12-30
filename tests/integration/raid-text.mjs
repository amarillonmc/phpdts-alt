import assert from 'node:assert/strict'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import {scene} from '../../apps/server/replay.ts'
import * as R from '../../packages/engine/values.mjs'
import {gzipSync,gunzipSync} from 'node:zlib'
const rule='gamedata/ruleset/RAIDCAGEDBIRD/'
const news=[
  ['raid_boss_spawn','North'],['raid_boss_spawn',''],
  ['raid_boss_move','East','','West'],['raid_boss_move','East'],
  ['raid_boss_charge','East','3'],['raid_boss_charge','East','1'],
  ['raid_boss_wipe','East'],['raid_boss_dispersed','East','South',1],
  ['raid_boss_dispersed','East','West',0],['raid_extract','O’Malley','111'],
  ['raid_container_open','T & J','Depot',3],['raid_pve_ready'],
  ['end8','Nim'],['death61','Nim'],['death62','Nim']
]
const langs=['zh-Hans','zh-Hant','en']
const clean=t=>t.replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
export function raidText({log=()=>{},inspect=()=>{}}={}){
  const c=new RuleContext({modules,strict:true,seed:53,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1}})
  c.run(rule+'include/ruleset.func.php')
  const g=c.globals,f=c.f
  const catalog=new Catalog('.')
  const verify=(tag,source)=>{
    const rows=langs.map(lang=>clean(catalog.render(source,lang)))
    for(const text of rows)assert.doesNotMatch(text,/[⟪⟫⟦⟧⟬⟭]|\\u27e[abcd]|%e2%9f%a[abcd]/iu)
    assert.doesNotMatch(rows[2],/\p{Script=Han}/u)
    inspect(tag,...rows)
    return rows
  }
  assert.equal(f.ruleset_format_news_hook('other',0),null)
  const lines=[]
  for(const entry of news){
    const [key,...args]=entry
    const raw=f.ruleset_format_news_hook(key,1674899013,...args)
    lines.push(raw)
    const en=verify(key,raw)[2]
    if(key==='raid_boss_move'&&args.length===3)assert.ok(en.includes('from 【West】 to 【East】'))
    if(key==='raid_boss_charge')assert.ok(args[1]==='1'?en.includes('next boss action'):en.includes('3 boss actions'))
    if(key==='raid_boss_wipe')assert.ok(en.includes('except unopened containers'))
    if(key==='raid_boss_dispersed')assert.equal(en.includes('stopped charging'),!!args[2])
    if(key==='raid_extract')assert.ok(en.includes('O’Malley')&&en.includes('111'))
    if(key==='raid_container_open')assert.ok(en.includes('T &amp; J')&&en.includes('Depot'))
  }
  for(const value of ['Elle "A" & Lee','Tina{from}2','$1 $& $`','<not an element>']){
    const raw=f.ruleset_format_news_hook('raid_extract',1674899013,value,72)
    const escaped=f.raid_html(value)
    for(const lang of langs){
      assert.ok(catalog.render(raw,lang).includes(escaped))
      const packet=JSON.stringify([raw,raw])
      assert.deepEqual(JSON.parse(catalog.render(packet,lang)),[catalog.render(raw,lang),catalog.render(raw,lang)])
    }
  }
  const pve=f.raid_get_config('pve')
  const parts=R.vals(pve.parts)
  assert.equal(parts.length,3)
  const actor=R.from({name:'Tester',pid:7,hp:500,sp:450,pls:11,pgroup:0,clbpara:{},money:0,type:0})
  const ref=R.temp(actor),state=R.value(f.raid_routes_state())
  for(const name of ['material','boss_spawned','boss_pls','boss_charging','boss_action_counter','boss_charge_remaining','target_name'])R.put(state,name,0)
  state.parts_released=true
  state.progress=50000
  state.material=R.from({itm:'⟦i00002⟧',itmk:'HH'})
  state.boss_spawned=true
  state.boss_pls=1
  state.boss_charging=true
  state.boss_action_counter=2
  state.boss_charge_remaining=3
  state.target_name='Orion'
  g.plsinfo=R.from({1:'Hill',2:'Bridge',3:'Shore',11:'Depot',12:'Dock',13:'Court'})
  let states=0
  for(const status of ['dropped','held','corpse','deployed']){
    state.parts=R.record()
    for(const [index,part] of parts.entries()){
      R.slot(state.parts,part.id).value=R.from({...R.plain(part),pickup:index+1,map:index+1,deploy:index+11,
        status,deployed:status==='deployed',holder_pid:7,holder_name:'Orion'+index})
    }
    const tasks=f.raid_sync_tasks(ref,false)
    const partsView=tasks.raid_parts
    assert.ok(partsView)
    assert.equal(partsView.progress,status==='deployed'?3:0)
    const text=verify('parts.'+status,partsView.step_desc)
    const frame=JSON.stringify({panel:partsView.step_desc})
    for(const [i,lang] of langs.entries()){
      const val=JSON.parse(catalog.render(frame,lang)).panel
      assert.equal(clean(val),text[i])
      assert.ok(val.includes('Depot')&&val.includes('Dock')&&val.includes('Court'))
    }
    if(status==='held')assert.ok(text[2].includes('Orion1 has Seal Component 【Locking Pin】 at Bridge. Deploy it at Dock'))
    if(status==='corpse')assert.ok(text[2].includes('Orion0’s body at Hill. Deploy it at Depot'))
    if(status==='dropped')assert.ok(text[2].includes('at Shore. Deploy it at Court'))
    if(status==='deployed')assert.ok(text[2].includes('deployed at Court'))
    for(const key of ['raid_bird','raid_pvp','raid_pve']){
      const task=tasks[key]
      const text=verify(key,task.title+' / '+task.step_desc)
      if(key==='raid_bird')assert.ok(text[2].includes('Orion')&&text[2].includes('Hill')&&text[2].includes('3'))
    }
    states++
  }
  // Serialize the same private scene as a compressed frame. No localized copy
  // is stored. One reader can seek and switch locale without needing the game.
  const input={page:'command',post:{command:'raid_extract'}}
  const frame=scene({globals:g,output:JSON.stringify({innerHTML:{log:lines.join(''),cmd:'ok'}})},input,actor,1674899013000)
  assert.ok(frame)
  const binary=gzipSync(JSON.stringify(frame))
  const original=gunzipSync(binary).toString('utf8')
  for(const lang of langs){
    const translated=JSON.parse(catalog.render(original,lang))
    const text=translated.log.map(r=>r.t).join('')
    assert.ok(text.includes('O’Malley')&&text.includes('Depot')&&text.includes('West'))
    assert.ok(text.includes(catalog.title(lang,'n00200')))
    assert.doesNotMatch(text,/[⟪⟫⟦⟧⟬⟭]/)
    if(lang==='en')assert.doesNotMatch(text,/\p{Script=Han}/u)
  }
  const config=f.raid_get_config('scoring')
  const trophies=Object.entries(config.trophy_values)
  for(const [item,price] of trophies){
    const a=R.from({itm:item,itmk:'RAIDT',itme:1,itms:1,itmsk:'Z',itmpara:''})
    assert.equal(f.raid_calculate_item_score(a),price)
    for(const lang of langs){
      const label=catalog.render(item,lang)
      assert.notEqual(label,item)
      assert.equal(f.raid_calculate_item_score(R.from({...R.plain(a),itm:label})),1)
    }
  }
  const report={news:news.length,states,trophies:trophies.length,frame:binary.length}
  log(report)
  return report
}
