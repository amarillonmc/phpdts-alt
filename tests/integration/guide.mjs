import {vals} from '../../packages/engine/values.mjs'
import {Arena} from '../../packages/engine/game.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {Catalog} from '../../apps/server/catalog.ts'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const digest=text=>createHash('sha256').update(text).digest('hex')
const rules=['','FLASH','ELEVATOR','FCG','BUILD','ANOTHER','YELLOWKNIFE','LAIKAADVENT','RAIDCAGEDBIRD','ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR']

// Check the public tooltip against each actual supply row, including rooms
// that alias a table or add their own set of place names.
function placement(context,catalog,mode){
  const g=context.globals,f=context.f
  const lines=key=>{
    const file=f.config(key,g.gamecfg)
    if(!f.file_exists(file))return []
    return String(f.file_get_contents(file)).split('\n').filter(l=>l.includes(',')).map(l=>l.split(','))
  }
  const descriptions=new Map()
  const check=(name,expected)=>{
    if(!descriptions.has(name)){
      const hint=f.get_item_place(name)
      const text=['zh-Hans','zh-Hant','en'].map(lang=>catalog.render(hint,lang))
      for(const row of text)assert.doesNotMatch(row,/[⟪⟦⟬]/u)
      descriptions.set(name,text)
    }
    descriptions.get(name).forEach((value,i)=>{
      const part=expected[i]
      assert.ok(value.includes(part),mode+' '+name+' lacks '+part+' in '+value.slice(0,200))
    })
  }
  let map=0,shop=0
  for(const [wave,location,count,name] of lines('mapitem')){
    if(!name||!/^\d+$/.test(wave))continue
    const when=wave==='99'?'每禁':wave+'禁'
    const time=wave==='99'?'Every zone wave':wave==='0'?'Wave 0 (start)':'Zone wave '+wave
    const where=g.plsinfo?.[location]??vals(g.hplsinfo).map(group=>group[location]).find(Boolean)
    const at=lang=>catalog.render(String(where??''),lang)
    const site=lang=>location==='99'?(lang==='zh-Hans'?'全图随机':'全圖隨機'):(lang==='zh-Hans'?'于':'於')+at(lang)
    const spot=location==='99'?'Random locations across the map':at('en')
    check(name,[when+site('zh-Hans')+'刷新'+count+'个',when+site('zh-Hant')+'刷新'+count+'個',time+' · '+spot+' · Quantity '+count])
    map++
  }
  for(const [kind,,price,wave,name] of lines('shopitem')){
    if(!name||!/^\d+$/.test(kind))continue
    if(kind==='0'){
      assert.doesNotMatch(catalog.render(f.get_item_place(name),'en'),/In shops from the start for  Cash/)
      continue
    }
    const show='In shops from '+(wave==='0'?'the start':'zone wave '+wave)+' for '+price+' Cash'
    check(name,[wave+'禁起在商店中出售('+price+'元)',wave+'禁起在商店中出售('+price+'元)',show])
    shop++
  }
  return {map,shop,lookups:descriptions.size}
}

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
        const drops=name==='itemhelp'?context.globals.itemhelpinfo:null
        const rows=drops?vals(context.f.openfile(context.globals.mapitemfile)).slice(1).filter(s=>s.includes(',')).map(s=>s.split(',')):null
        const sources=name==='help'&&options.cachedGuide===false?placement(context,catalog,mode):null
        return {ms,sources,body:context.output,room:context.globals.help_ruleset_id,status:context.status,drops,rows}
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
      const report={mode:mode||'BUFFALO',first:first.ms,control:original.ms,cached:warm.ms,repeat:repeated.ms,chars:first.body.length,sources:original.sources}
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const text=catalog.render(warm.body,lang)
        assert.doesNotMatch(text.slice(0,230),/[⟪⟦]/u)
        assert.ok(!/[⟪⟦]/u.test(text),lang+' '+mode)
      }
      const table=page('itemhelp')
      const second=page('itemhelp',{uid:2,seed:3,skin:'classic',language:'zh-Hant'})
      assert.equal(table.status,200)
      assert.equal(table.room||'',mode)
      assert.equal(digest(table.drops),digest(second.drops),mode+' shared static table')
      const tableRows=[...table.drops.matchAll(/<tr data-p="(-?\d+)" data-w="(-?\d+)">([\s\S]*?)<\/tr>/g)]
      assert.equal(tableRows.length,table.rows.length,mode+' row count')
      for(let i=0;i<tableRows.length;i++){
        const [,where,when,cells]=tableRows[i]
        const data=Array.from(cells.matchAll(/<td>([\s\S]*?)<\/td>/g),m=>m[1])
        const [wave,place,n,name,,effect,durability]=table.rows[i]
        assert.equal(data.length,6)
        assert.deepEqual([where,when,data[1],data[3]],[String(Number(place)),String(Number(wave)),name,effect+'/'+durability],mode+' drop '+i)
        assert.ok(data[5].includes('⟪011871⟫'+n+'⟪007061⟫'),mode+' quantity '+i)
      }
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const rendered=catalog.render(table.drops,lang)
        assert.ok(!/[⟪⟦]/u.test(rendered),lang+' '+mode+' drop labels')
        if(lang==='en')assert.equal(rendered.match(/.{0,30}[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}].{0,30}/u)?.[0],undefined,mode+' drop text')
      }
      report.drops=table.rows.length
      result.push(report)
      log(JSON.stringify(report))
    }finally{view.finish(false);view.close()}
  }
  arena.guide.clear()
  return result
}
