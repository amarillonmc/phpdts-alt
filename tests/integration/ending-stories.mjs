// Read the actual branches used by opening_story and ending_story. Checking the
// source tables alone misses lazily registered chapters and winner selection.
import assert from 'node:assert/strict'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import {vals} from '../../packages/engine/values.mjs'
const enter='gamedata/ruleset/story_config.php'
const modes=['ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR','LAIKAADVENT','RAIDCAGEDBIRD']
const locales=['zh-Hans','zh-Hant','en']
const visible=s=>s.replace(/<br\s*\/?>/gi,' | ').replace(/<[^<>]+>/g,'').trim()
export function endingStories({inspect=()=>{},log=()=>{},strict=true}={}){
  const catalog=new Catalog('.'),problems=[],totals={}
  let edited=0,pages=0,branches=0
  for(const name of modes){
    const c=new RuleContext({modules,strict:true,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1}})
    c.run(enter)
    const raw=(...args)=>vals(c.f.get_ruleset_story_pages(name,...args))
    const story=(key,hp=0,state=0,win=0)=>{
      const part=key==='opening'?'opening':'ending'
      if(part==='ending')assert.equal(c.f.get_ruleset_ending_story_key(hp,state,win),key)
      const rows=raw(part,hp,state,win)
      assert.deepEqual(rows,vals(c.globals.ruleset_story_pages[name][key]),name+' '+key)
      assert.ok(rows.length>0)
      for(const row of rows){
        const rendered=locales.map(lang=>visible(catalog.render(row,lang)))
        if(rendered.some(v=>!v||/[⟪⟫⟦⟧⟬⟭]/u.test(v))||/[\p{Script=Han}]|DISSOCIAT/iu.test(rendered[2]))
          problems.push([name,key,...rendered])
        inspect(name,key,...rendered)
      }
      pages+=rows.length
      branches++
      return rows
    }
    const start=pages
    story('opening')
    story('death',0,1,name==='RAIDCAGEDBIRD'?8:2)
    story('end1',10,0,1)
    if(name==='RAIDCAGEDBIRD'){
      story('extract',0,63,0)
      const win=story('end8_winner',1,5,8)
      const out=story('end8_other',0,63,8)
      assert.notDeepEqual(win,out)
      assert.deepEqual(raw('ending',3,6,8),win)
      assert.deepEqual(raw('ending',3,2,8),out)
      // Exercise the neutral fallback for older records without a perspective.
      delete c.globals.ruleset_story_pages[name].end8_other
      assert.deepEqual(raw('ending',0,63,8),vals(c.globals.ruleset_story_pages[name].end8))
    }else{
      for(const ending of [2,3,5,7]){
        const win=story('end'+ending+'_winner',7,5,ending)
        const out=story('end'+ending+'_other',4,0,ending)
        assert.notDeepEqual(win,out)
        assert.deepEqual(raw('ending',1,6,ending),win)
        if(ending===7){
          const title=win.find(v=>v.includes('■'))
          assert.ok(title?.includes('⟪000476⟫'),name)
          const normal=catalog.labels.en['000476']
          try{
            catalog.labels.en['000476']='Test Phrase'
            assert.ok(catalog.render(title,'en').includes('Test Phrase'))
            assert.ok(catalog.render(title,'zh-Hans').includes('幻境解离'))
            edited++
          }finally{catalog.labels.en['000476']=normal}
        }
      }
    }
    assert.equal(c.f.get_ruleset_ending_story_key(-10,6,7),'death')
    const missing=vals(c.f.get_ruleset_story_pages('NOT_REGISTERED','opening'))
    assert.equal(missing.length,1)
    for(const lang of locales)assert.ok(!catalog.render(missing[0],lang).includes('<br>'))
    totals[name]=pages-start
  }
  assert.equal(edited,5)
  log({totals,edited,pages,branches,problems:problems.length})
  if(problems.length)log(problems.slice(0,4))
  if(strict)assert.equal(problems.length,0)
  return {pages,branches,edited,totals}
}
