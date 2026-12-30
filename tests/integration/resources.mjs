// Check the messages that are assembled by the rules. Loading JSON alone
// misses extra opponents, map entries and radio sequences added at run time.
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import assert from 'node:assert/strict'
import * as R from '../../packages/engine/values.mjs'

const era=['ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR']
const modes=[...era,'ANOTHER','ELEVATOR','FLASH','BUFFALO','YELLOWKNIFE','LAIKAADVENT','RAIDCAGEDBIRD']
const fields=['_ERROR','_INFO','action_list','gstate','gwin','week','clubinfo','wthinfo','raceinfo','poseinfo','tacinfo','typeinfo',
  'stateinfo','killmsginfo','lwinfo','infinfo','attinfo','skillinfo','noiseinfo','exdmgname','exdmginf','infwords','chatinfo',
  'npcchat','iteminfo','itemspkinfo','plsinfo','horizoninfo','hplsinfo','areainfo','dinfo','syschatinfo']
const list=x=>Object.entries(x??{})
const textOnly=s=>s.replace(/<br\s*\/?>/gi,' | ').replace(/<[^<>]+>/g,'').trim()
export function resourcesFixture(log=()=>{},inspect=()=>{}){
  const catalog=new Catalog('.')
  const problems=[],report={},unique=new Set()
  for(const name of modes){
    const prefix=name==='BUFFALO'?'gamedata/cache/':'gamedata/ruleset/'+name+'/cache/'
    for(const enabled of name==='BUFFALO'?[false,true]:[false]){
      const mode=name+(enabled?'+endings':'')
      const c=new RuleContext({modules,strict:true,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1},
        overrides:{ending_routes_enabled:()=>enabled,config:(kind,n=1)=>'gamedata/cache/'+kind+'_'+n+'.php'}})
      c.run(prefix+'resources_1.php')
      const g=c.globals
      const checked={}
      report[mode]=checked
      for(const field of fields){
        let n=0
        const check=(v,loc)=>{
          if(v && typeof v==='object'){
            for(const [key,val] of list(v))if(key!=='color')check(val,loc+'/'+key)
          }else if(typeof v==='string'&&v&&/[⟪⟦\p{Script=Han}]/u.test(v)){
            n++
            const outputs=['zh-Hans','zh-Hant','en'].map(lang=>{
              const out=catalog.render(v,lang)
              if(/[⟪⟫⟦⟧⟬⟭]/.test(out)||lang==='en'&&/\p{Script=Han}/u.test(out))problems.push([mode,loc,lang,out.slice(0,128)])
              return textOnly(out)
            })
            if(!unique.has(v)){
              unique.add(v)
              inspect(mode,loc,...outputs)
            }
          }
        }
        check(g[field],field)
        checked[field]=n
      }
      const total=Object.values(checked).reduce((a,b)=>a+b,0)
      log(mode,total,checked.npcchat,checked.dinfo,checked.areainfo,checked.syschatinfo)
      if(era.includes(name)){
        assert.ok(total>95)
        assert.ok(checked.npcchat>8&&checked.areainfo>10)
      }else if(name==='ANOTHER'){
        // This mode replaces the NPC roster with its own talent / map layer.
        assert.equal(checked.npcchat,0)
        assert.equal(checked.areainfo,19)
        assert.equal(checked.dinfo,36)
      }else{
        assert.ok(total>600)
        assert.ok(checked.npcchat>200)
        assert.ok(checked.dinfo>20&&checked.areainfo>1)
      }
      if(name==='BUFFALO'){
        assert.equal(!!g.npcchat[34],enabled)
        assert.equal(!!g.dinfo[62],enabled)
        if(enabled){
          const en=s=>catalog.render(R.str(s),'en')
          assert.match(en(g.dinfo[61]),/Shattered Skull/)
          assert.match(en(g.dinfo[62]),/75 minutes/)
          assert.match(en(g.hplsinfo[3][125]),/Azure Bridge/)
          assert.match(en(g.npcchat[34]['⟦n00213⟧'][0]),/Rook/)
          assert.match(en(g.npcchat[34]['⟦n00215⟧'][0]),/Knight/)
          assert.match(en(g.npcchat[34]['⟦n00219⟧'][0]),/PAO/)
          assert.match(en(g.dinfo[42]),/20 Battle Points/)
          assert.match(en(g.dinfo[42]),/1 win/)
          assert.match(en(g.dinfo[11]),/News/)
          assert.ok(en(g.dinfo[12]).includes(catalog.title('en','i00793')))
        }
      }
    }
  }
  if(problems.length)log(problems.length,problems.slice(0,12))
  assert.equal(problems.length,0)
  return {unique:unique.size,report}
}
