// Load the same room resources and routines as the server. Only the single
// floor lookup is substituted, to enumerate all the mutually exclusive pools.
import assert from 'node:assert/strict'
import {RuleContext} from '../../packages/engine/context.mjs'
import {Arena} from '../../packages/engine/game.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import * as R from '../../packages/engine/values.mjs'
const root='gamedata/ruleset/ELEVATOR/include/'
const languages=['zh-Hans','zh-Hant','en']
export function liftText({log=()=>{},inspect=()=>{}}={}){
  const catalog=new Catalog('.'),arena=new Arena()
  let floor=R.from({floor:1,bias:0,tpls:[101],armory_word:'listen'})
  const c=new RuleContext({modules,resources:arena.resources,library:arena.library,objects:arena.objects,
    strict:true,seed:80,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1},
    overrides:{elevator_floor_read:()=>R.copy(floor)}})
  c.run('include/game/elevator.func.php')
  for(const name of ['config','content','objects','trade','skills.config','events','world','quests','ui']){
    c.run(root+'elevator.'+name+'.php')
  }
  c.run(root+'randrecipe.func.php')
  const f=c.f
  const metrics={maps:0,items:0,objects:0,abilities:0,quests:0,voices:0,events:0,choices:0,endings:0}
  const verify=(tag,raw)=>{
    const lines=languages.map(lang=>catalog.render(raw,lang))
    inspect(tag,...lines)
    for(const text of lines)assert.ok(text&&!/[⟪⟫⟦⟧⟬⟭]/.test(text),tag+' '+text.slice(0,125))
    assert.doesNotMatch(lines[2],/\p{Script=Han}/u,tag+' '+lines[2].slice(0,145))
    return lines
  }
  const who=(level=-8,data={})=>R.from({pid:1,pls:f.elevator_pls(level),hp:400,sp:400,name:'Reed',
    clbpara:{elevator:{in:false,floor:level,floors:{},messages:[],pending:[],...data},quest:{active:{}}}})
  for(const level of [1,-1,7,-7,-8,8,35,-44]){
    const names=verify('floor'+level,f.elevator_floor_label(level))
    if(level!==-8)assert.ok(names[2].startsWith('Floor '+(level<0?'−':'+')+Math.abs(level)))
  }
  const maps=f.elevator_maps(),items=f.elevator_catalog()
  for(const id of R.keys(maps)){
    const row=maps[id]
    verify('map'+id,row.name+' — '+row.text)
    metrics.maps++
  }
  const first=new Map()
  for(const id of R.keys(items)){
    const item=f.elevator_item(id,'test')
    assert.match(item.itm,/^⟦i\d{5}⟧$/)
    assert.equal(item.itmpara.elevator_item,+id)
    assert.equal(item.itmpara.elevator_round,'test')
    assert.ok(maps[items[id].map])
    if(!first.has(item.itm))first.set(item.itm,+id)
    assert.equal(+f.elevator_item_id(item.itm),first.get(item.itm))
    verify('item'+id,f.elevator_item_label(item)+' / '+f.elevator_item_text(id))
    metrics.items++
  }
  assert.equal(f.elevator_item_id(''),0)
  for(const [id,[name,description]] of Object.entries(R.plain(f.elevator_skill_definitions()))){
    verify('skill'+id,name+' — '+description)
    metrics.abilities++
  }
  for(const id of R.keys(f.elevator_objects())){
    const basic=verify('object'+id,f.elevator_object_panel(who(1),+id))
    assert.match(basic[2],/elevator_object/)
    const book=verify('objectBook'+id,f.elevator_object_panel(who(1,{dictionary:true}),+id))
    if(f.elevator_objects()[id][3]==='armory'){
      assert.ok(book[2].includes(f.elevator_cipher('a b c d e f g h i j k l m n o p q r s t u v w x y z')))
      assert.ok(!basic[2].includes('a b c d e f g h i j k l m n o p q r s t u v w x y z'))
      assert.match(basic[2],/LISTEN/)
    }
    metrics.objects++
  }
  const made=new Set(),definitions=f.elevator_quest_config()
  for(const level of [1,-7,14,-14])for(const bias of [0,1]){
    floor=R.from({floor:level,bias,tpls:[101,201,301,401,501,601,701,801]})
    const d=R.temp(floor)
    f.elevator_quest_board(d)
    floor=d.value
    const player=who(level,{dictionary:true})
    const initial=verify('accept'+level+':'+bias,f.elevator_quest_panel(player))
    for(const qid of R.keys(floor.quests)){
      const q=floor.quests[qid]
      const spec=definitions[q.key]
      assert.ok(spec)
      assert.equal(q.need,spec.need+(Math.abs(level)>=9&&spec.need>1?1:0))
      assert.ok(initial.every(raw=>raw.includes(qid)))
      R.put(player.clbpara.quest.active,qid,R.from({progress:0,progress_max:q.need,ready_to_claim:false}))
      made.add(q.key)
    }
    const progress=verify('board'+level+':'+bias,f.elevator_quest_panel(player))
    assert.match(progress[2],/LIFE GAME/)
    assert.ok(progress[2].includes(f.elevator_cipher('abcdefghijklmnopqrstuvwxyz')))
    for(const qid of R.keys(floor.quests))player.clbpara.quest.active[qid].ready_to_claim=true
    const done=verify('reward'+level+':'+bias,f.elevator_quest_panel(player))
    assert.equal(done[2].match(/&quot;claim&quot;/g)?.length,R.keys(floor.quests).length)
  }
  metrics.quests=made.size
  assert.deepEqual([...made].sort(),R.keys(definitions).sort())
  for(const merchant of ['⟪008450⟫','⟦n00236⟧','⟦n00237⟧','⟦n00238⟧']){
    for(const key of ['greet','buy','sell','info','tip','attack']){
      const arg=key==='info'?f.elevator_floor_label(-7):'⟦i02980⟧'
      const text=verify(merchant+key,f.elevator_merchant_voice(merchant,key,arg))
      if(['buy','sell','info'].includes(key))assert.ok(text.every((t,i)=>t.includes(catalog.render(arg,languages[i]))))
      metrics.voices++
    }
  }
  for(const type of R.keys(f.elevator_intrusion_names())){
    for(const stage of ['announce','active'])for(const inside of [false,true]){
      const e=R.from({event:{type,stage,id:'a',deadline:1100,npcs:[],participants:[1,2],actions:1}})
      const panel=verify('event'+type+stage+inside,f.elevator_event_panel(who(1,{in:inside}),e,1000))
      assert.match(panel[2],/data-el-countdown="100"/)
      if(!inside)assert.ok(!panel[2].includes('data-el-command='))
    }
    metrics.events++
  }
  const qs=f.elevator_questions()
  for(let i=0;i<3;i++){
    const player=who(-8,{riddle_step:i,dictionary:false})
    const encoded=verify('unread'+i,f.elevator_fireseed_panel(player))
    player.clbpara.elevator.dictionary=true
    const decoded=verify('decoded'+i,f.elevator_fireseed_panel(player))
    for(const text of encoded){
      for(const src of [qs[i][0],...R.vals(qs[i][1])]){
        assert.ok(!text.includes(src))
        assert.ok(text.includes(f.elevator_cipher(src)))
      }
      assert.equal(text.match(/data-el-command="elevator_riddle"/g).length,4)
    }
    for(const text of decoded)for(const src of [qs[i][0],...R.vals(qs[i][1])])assert.ok(text.includes(src))
  }
  let perfect=0
  for(let n=0;n<64;n++){
    const p=R.temp(who()),e=R.temp(R.record())
    let score=0
    for(let i=0;i<3;i++){
      const choice=(n>>(2*i))&3
      if(choice===qs[i][2])score++
      f.elevator_fireseed(e,p,choice,0)
      const player=p.value.clbpara.elevator
      assert.equal(player.riddle_step,i+1)
      assert.equal(player.riddle_correct??0,score)
      assert.equal(Boolean(player.perfect_riddle),i===2&&score===3)
      assert.equal(Boolean(player.dictionary),i===2&&score===3)
      const text=verify('reply'+n+':'+i,R.vals(player.messages).join('\n'))
      if(choice===qs[i][2])assert.ok(text[2].includes(qs[i][3]))
    }
    const result=verify('riddle'+n,f.elevator_fireseed_panel(p.value))
    assert.ok(!result[2].includes('elevator_riddle')&&result[2].includes('exit'))
    assert.throws(()=>f.elevator_fireseed(e,p,0,1))
    if(score===3)perfect++
    assert.equal(p.value.itm1==='⟦i02588⟧',score===3)
    metrics.choices++
  }
  assert.equal(perfect,1)
  for(const [level,win] of [[7,false],[-7,false],[-8,false],[-8,true],[2,false]]){
    const end=f.elevator_escape_copy(level,win)
    verify('ending'+level+':'+win,[end.log,end.title,end.afterglow].join(' · '))
    metrics.endings++
  }
  log(metrics)
  assert.deepEqual(metrics,{maps:64,items:131,objects:26,abilities:30,quests:17,voices:24,events:7,choices:64,endings:5})
  return metrics
}
