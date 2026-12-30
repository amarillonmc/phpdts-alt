import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import assert from 'node:assert/strict'

const sets=['BUFFALO','YELLOWKNIFE','LAIKAADVENT','RAIDCAGEDBIRD']
const fields=['posetips','tactips','tps_names','tps_name','tps_name_lore','tps_ik','tps_isk']
export function tooltipFixture(log=()=>{}){
  const catalog=new Catalog('.'), errors=[],report={}
  for(const name of sets){
    const prefix=name==='BUFFALO'?'gamedata/cache/':'gamedata/ruleset/'+name+'/cache/'
    const config=(kind,index=1)=>{
      const file=kind+'_'+index+'.php'
      return modules.has(prefix+file)?prefix+file:'gamedata/cache/'+file
    }
    const c=new RuleContext({modules,strict:true,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1},overrides:{config}})
    c.run('include/global.func.php')
    c.run(prefix+'clubskills_1.php')
    c.run(prefix+'tooltip_1.php')
    let count=0
    for(const field of fields){
      for(const [k,v] of Object.entries(c.globals[field]??{})){
        const line=typeof v==='string'?v:v?.title
        if(!line)continue
        const caption=catalog.render(line,'en')
        count++
        if(/\p{Script=Han}|[⟪⟫⟦⟧]/u.test(caption))errors.push([name,field,k,caption.slice(0,78)])
      }
    }
    const equipment=(name,kind='WP',lang='en')=>catalog.render(c.f.parse_nameinfo_desc(name,0,'','','',kind),lang)
    for(const id of ['i00915','i00916','i00917','i03107','i00879','i00673']){
      const name='⟦'+id+'⟧'
      assert.match(equipment(name),/Club.*Nails/)
      assert.match(equipment(name+c.objects.refs.modified),/Club.*Nails/)
      assert.doesNotMatch(equipment(name,'WK'),/Club.*Nails/)
      assert.match(equipment(name,'WP','zh-Hans'),/棍棒类钝器/)
      assert.match(equipment(name,'WP','zh-Hant'),/棍棒類鈍器/)
    }
    for(const id of ['i00026','i02080','i02493','i02712','i02824']){
      const name='⟦'+id+'⟧'
      assert.match(equipment(name),/Fist.*Grandmaster/)
      assert.match(equipment(c.objects.refs.voracious+name+'[+5]'),/Fist.*Grandmaster/)
      assert.match(equipment(name,'WP','zh-Hans'),/拳类钝器/)
      assert.match(equipment(name,'WP','zh-Hant'),/拳類鈍器/)
    }
    // A book, a plain text custom name or a renamed rod is not a weapon tag.
    assert.doesNotMatch(equipment('⟦i01192⟧','V'),/Fist.*Grandmaster/)
    for(const value of ['棍棒','拳套','Clubs and Fists','⟦i00878⟧']){
      assert.doesNotMatch(equipment(value),/Club.*Nails|Fist.*Grandmaster/)
    }
    const desc=(id,lang='en')=>catalog.render(c.globals.tps_name['⟦'+id+'⟧']?.title||'',lang)
    if(name==='BUFFALO'){
      for(const [id,health] of [['i02026',200],['i02027',250]]){
        const row=desc(id)
        assert.ok(row.includes('more than '+health+' Health'),row)
        assert.ok(desc(id,'zh-Hans').includes('高于'+health))
        assert.ok(desc(id,'zh-Hant').includes('高於'+health))
      }
      assert.ok(desc('i02027').includes('at least 250 Stamina'))
      assert.ok(desc('i02022').includes('85%'))
      assert.ok(desc('i02025').includes('1.75'))
      assert.ok(desc('i02025').includes('Soulbound'))
    }
    assert.ok(count>130,name)
    log(name,count)
    report[name]=count
  }
  if(errors.length)log(errors.length,errors.slice(0,12))
  assert.equal(errors.length,0)
  return report
}
