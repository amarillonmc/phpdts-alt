// Real rule entry points. Render every level and each combat variant so a
// translated tooltip cannot swallow an effective stat, dynamic field or cost.
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import assert from 'node:assert/strict'
const modes=['BUFFALO','YELLOWKNIFE','LAIKAADVENT','RAIDCAGEDBIRD']
const group=['zh-Hans','zh-Hant','en']
const clean=s=>s.replace(/<br\s*\/?>/gi,' | ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim()
export function skillFixture(log=()=>{},inspect=()=>{}){
  const catalog=new Catalog('.')
  const report={},errors=[]
  const verify=(mode,name,which,value)=>{
    const text=R.str(value)
    const zh=catalog.render(text,group[0])
    for(const lang of group){
      const out=catalog.render(text,lang)
      if(/[⟦⟧⟪⟫]|\[\:[\w|.-]+:\]|\[\^[\w|.-]+\^\]/.test(out)||lang==='en'&&/\p{Script=Han}/u.test(out))errors.push([mode,name,lang,which,out.slice(0,115)])
      if(lang==='en'&&mode==='BUFFALO')inspect(name,which,clean(zh),clean(out))
    }
    return clean(zh)
  }
  for(const mode of modes){
    let variants=0
    const prefix=mode==='BUFFALO'?'gamedata/cache/':'gamedata/ruleset/'+mode+'/cache/'
    const config=(kind,index=1)=>{
      const file=kind+'_'+index+'.php'
      return modules.has(prefix+file)?prefix+file:'gamedata/cache/'+file
    }
    const c=new RuleContext({modules,strict:true,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1},overrides:{config}})
    for(const name of ['include/global.func.php','include/game/revclubskills.func.php',prefix+'clubskills_1.php'])c.run(name)
    const g=c.globals
    g.now=100
    const entries=Object.entries(g.cskills)
    const skillpara=Object.fromEntries(entries.map(([name,v])=>[name,{...R.plain(v.svars),active:1,lvl:0}]))
    const player=R.from({type:0,club:1,lvl:22,rage:70,wc:154,rp:-175,
      clbpara:{skillpara,skill:entries.map(([key])=>key),
        starttimes:Object.fromEntries(entries.map(([k])=>[k,81])),
        lasttimes:Object.fromEntries(entries.map(([k])=>[k,60]))}})
    for(const [name,v] of entries){
      const chk=(key,value)=>verify(mode,name,key,value)
      for(const field of ['name','log','input','clog'])if(v[field])chk(field,v[field].replaceAll?.('[:cost:]','7')?.replace?.(/\[:[\w|.-]+:\]/g,'3')??'')
      for(let lvl=0;lvl<=(v.maxlvl??0);lvl++){
        player.clbpara.skillpara[name].lvl=lvl
        assert.equal(c.f.get_skilllvl(name,player),lvl)
        if(v.ndesc){
          player.type=1
          const text=c.f.parse_skilldesc(name,player,0)
          player.type=0
          const line=chk('npc'+lvl,text)
          if(name==='npc_joint_lock')assert.ok(line.includes('三锁'),mode+' '+line)
          variants++
        }
        for(const brief of [0,1]){
          if(brief?!v.bdesc:!v.desc)continue
          const text=c.f.parse_skilldesc(name,player,brief)
          const line=chk((brief?'short':'long')+lvl,text)
          if(name==='c13_wingchun'){
            assert.ok(line.includes([25,33,50][lvl]+'%'),mode+' '+line)
            assert.ok(line.includes(String([30,40,45][lvl])),mode+' '+line)
          }
          if(name==='npc_joint_lock')assert.ok(line.includes('最多两处'),mode+' '+line)
          if(name==='c4_aiming')assert.ok(line.includes('+'+v.vars.phydmgr+'%'),mode+' '+line)
          variants++
        }
      }
    }
    assert.ok(g.cskills.c12_garrison.log!==g.cskills.c12_enmity.log)
    for(const [lang,pair] of [['zh-Hans',['根性','底力']],['zh-Hant',['根性','底力']],['en',['Grit','Last Stand']]]){
      for(const [i,name] of ['c12_garrison','c12_enmity'].entries())
        assert.ok(catalog.render(g.cskills[name].log,lang).includes(pair[i]))
    }
    assert.ok(!R.vals(g.club_skillslist[9]).includes('c9_kotodama'))
    report[mode]={skills:entries.length,variants,locales:group.length}
    log(mode,report[mode])
  }
  if(errors.length)log('errors',errors.length,errors.slice(0,10))
  assert.equal(errors.length,0)
  return report
}
