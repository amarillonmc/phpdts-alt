import {Arena} from '../../packages/engine/game.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {Catalog} from '../../apps/server/catalog.ts'
import assert from 'node:assert/strict'
import {performance} from 'node:perf_hooks'

export function cardGuideFixture(log=()=>{}){
  const arena=new Arena({settings:{startmode:0},authKey:'testing'})
  const view=new Projection(),catalog=new Catalog('.')
  view.begin()
  try{
    arena.init(view)
    for(const name of ['Player One','Player Two']){
      view.write('INSERT INTO bra_users(username,password,groupid,gender,nicksrev) VALUES(?,?,1,?,?)',name,name,'m','{"nicks":[0]}')
    }
    const show=(language,legacy=false,uid=1,page='fcg')=>{
      const start=performance.now()
      const req={page,uid,skin:'universal',language,now:1700000000000,seed:42,
        onContext:c=>{if(legacy)delete c.overrides.fcg_bootstrap}}
      const c=arena.request(view,req)
      if(page==='fcg'&&legacy){
        const opponents=Object.values(c.f.fcg_opponents())
        assert.deepEqual(opponents.map(o=>o.id),Array.from({length:34},(_,i)=>i))
        assert.equal(opponents[21].name,'⟪018874⟫')
        assert.equal(opponents.filter(opponent=>opponent.has_hard).length,28)
        for(const locale of ['zh-Hans','zh-Hant','en']){
          const description=catalog.render('⟪014269⟫',locale)
          assert.match(description,/34/)
          assert.match(description,/28/)
        }
      }
      const raw=c.output.match(/<script id="fcg-bootstrap" type="application\/json">([\s\S]*?)<\/script>/)?.[1]
      assert.ok(raw,'Missing bootstrap')
      const data=JSON.parse(catalog.render(raw,language))
      log(page,language,uid,legacy?'original':'native',Math.round(performance.now()-start),data.cards.length)
      return data
    }
    const original=show('zh-Hans',true)
    const zh=show('zh-Hans')
    assert.equal(zh.cards.length,470)
    assert.equal(zh.opponents.length,34)
    for(const lang of ['zh-Hans','zh-Hant','en']){
      assert.equal(catalog.title(lang,'016211').includes(String(zh.opponents.length)),true,'Roster size in '+lang)
    }
    const snapshot=data=>Object.fromEntries(Object.entries(data).filter(([k])=>!['cards','state','csrf'].includes(k)))
    for(const field in snapshot(zh)){
      try{assert.deepEqual(zh[field],original[field])}catch(e){throw Error('Different '+field+': '+e.message.slice(0,360))}
    }
    const en=show('en')
    const second=show('en',false,2)
    const shop=show('zh-Hant',false,1,'fireseed_shop')
    assert.equal(shop.shop,true)
    assert.equal(en.shop,false)
    assert.notEqual(en.csrf,second.csrf)
    assert.deepEqual(en.cards,second.cards)
    for(const field of ['cards','opponents','quiz_defs','starter_decks_meta','catalog','bgm','emotes','stickers','titles']){
      const missing=JSON.stringify(en[field]).match(/[\p{Script=Han}]+|⟪\d+⟫|⟦\w+⟧/gu)
      assert.ok(!missing,field+' missing English '+missing?.slice(0,12).join(', '))
    }
    const keywords=new Set()
    let terms=0
    for(const [i,card]of original.cards.entries()){
      const {unlocks,ambush,...current}=zh.cards[i]
      assert.deepEqual(current,card,'Original card '+i)
      const all=card.glossary.flatMap(v=>v.keywords)
      assert.equal(ambush,all.includes('伏击'))
      assert.equal(unlocks,all.some(k=>['连击','余韵','极意','奇迹','囤积'].includes(k)))
      for(const row of en.cards[i].glossary){
        assert.ok(!/\p{Script=Han}/u.test(JSON.stringify(row)),i+' '+row.label)
        for(const k of row.keywords)keywords.add(k)
        terms++
      }
      for(const row of [en.cards[i],shop.cards[i]]){
        for(const key of ['id','pair','type','color','rare','upgraded','cost','atk','def','hp','unlimited','series','art','combo_min','res_colors','escort','refactor','relay','unlocks','ambush']){
          assert.deepEqual(row[key],zh.cards[i][key],'Locale changed '+key+' on '+i)
        }
      }
      assert.equal(en.cards[i].glossary.length,card.glossary.length)
      assert.equal(shop.cards[i].glossary.length,card.glossary.length)
      assert.ok(!Object.hasOwn(en.cards[i],'ops'))
    }
    assert.ok(zh.opponents.every(row=>!Object.hasOwn(row,'deck')))
    assert.equal(terms,1217)
    assert.equal(keywords.size,118)
    log('Terms',terms,'keywords',keywords.size)
    return true
  }finally{view.finish(false);view.close()}
}
