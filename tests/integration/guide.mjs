import {Arena} from '../../packages/engine/game.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {Catalog} from '../../apps/server/catalog.ts'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const digest=text=>createHash('sha256').update(text).digest('hex')
const rules=['','FLASH','ELEVATOR','FCG','BUILD','ANOTHER','YELLOWKNIFE','LAIKAADVENT','RAIDCAGEDBIRD','ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR']

export function guideFixture(log=()=>{},modes=rules){
  const arena=new Arena({founder:'Director',authKey:'testing'})
  const catalog=new Catalog('.')
  const result=[]
  for(const mode of modes){
    const view=new Projection()
    view.begin()
    try{
      const now=1780000000000
      arena.init(view,now)
      for(const [name,rank] of [['Director',9],['Strategist',1]]){
        view.write('INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,?, ?,?,10000,10000,?)',name,name+'-private',rank,'m','{"nicks":[0]}','127.0.0.1')
      }
      const page=(name,options={})=>{
        const start=performance.now()
        const context=arena.request(view,{page:name,uid:1,skin:'universal',language:'en',now,seed:120,...options})
        const ms=Math.round(performance.now()-start)
        for(const [key,data] of context.writes)if(data)arena.assets.set(key,data)
        return {ms,body:context.output,room:context.globals.help_ruleset_id,status:context.status}
      }
      page('index')
      if(mode){
        const created=page('index',{post:{roomact:'create_ruleset',ruleset:mode}})
        assert.ok(created.body.includes('"url"'),mode+' '+created.body.slice(0,128))
        view.write('UPDATE bra_users SET roomid=(SELECT roomid FROM bra_users WHERE uid=1) WHERE uid=2')
      }
      const first=page('help')
      assert.equal(first.status,200)
      assert.equal(first.room||'',mode,mode+' rules')
      const warm=page('help',{uid:2,seed:3,skin:'mobile',language:'zh-Hant'})
      const original=page('help',{uid:2,seed:3,skin:'mobile',language:'zh-Hant',cachedGuide:false})
      const repeated=page('help')
      if(digest(warm.body)!==digest(original.body)){
        let at=0
        while(warm.body[at]===original.body[at])at++
        throw Error(mode+' guide differs at '+at+' '+warm.body.slice(at-75,at+73)+' / '+original.body.slice(at-75,at+73))
      }
      assert.equal(digest(first.body),digest(repeated.body),'repeat '+mode)
      assert.ok(!warm.body.includes('Director-private'))
      assert.ok(!warm.body.includes('Strategist-private'))
      const report={mode:mode||'BUFFALO',first:first.ms,control:original.ms,cached:warm.ms,repeat:repeated.ms,chars:first.body.length}
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const text=catalog.render(warm.body,lang)
        assert.doesNotMatch(text.slice(0,230),/[⟪⟦]/u)
        assert.ok(!/[⟪⟦]/u.test(text),lang+' '+mode)
      }
      result.push(report)
      log(JSON.stringify(report))
    }finally{view.finish(false);view.close()}
  }
  arena.guide.clear()
  return result
}
