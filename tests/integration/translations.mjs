import fs from 'node:fs'
import path from 'node:path'
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'
import {parseSettings} from '../../apps/server/config.ts'
import {World} from '../../apps/server/world.ts'
import {allTranslations,toJson} from '../../apps/server/translations.ts'
import {failure} from '../../apps/server/notices.ts'
import {Notice} from '../../apps/server/contracts.ts'

export async function translationFixture(database,scratch){
  const root=fs.mkdtempSync(path.resolve(scratch,'terms-'))
  fs.cpSync('resources',path.join(root,'resources'),{recursive:true})
  const settings=parseSettings(root,{database,founder:'Director',secret:randomBytes(42).toString('base64url')})
  const context=new World(settings)
  await context.store.open()
  const apply=async change=>{
    const {count,changes}=allTranslations(root).plan(change)
    if(count)await context.store.turn(turn=>context.content.stageTranslations(turn,1,context.catalog,changes))
    return count
  }
  let changed
  try{
    await context.accounts.initialize(randomBytes(18).toString('hex'))
    assert.equal(await context.accounts.checkFounder(),1)
    const {pack,plan}=allTranslations(root)
    assert.equal(new Set(pack.rows.map(r=>r.code).filter(Boolean)).size,116)
    assert.equal(plan(JSON.parse(toJson(pack))).count,0)
    const row=id=>structuredClone(pack.rows.find(t=>t.id===id))
    const sample=(...rows)=>({format:pack.format,rows})
    const core=pack.rows.find(t=>t.code==='E08')
    const noun=row('i00600'),message=row('ui/notices/busy')
    const template=pack.rows.find(t=>/\{\w+\}/.test(t.en))
    assert(core&&noun&&message&&template)
    const marks=context.catalog.render('⟦i00600⟧', 'en')
    const adjust={...noun,en:'Fixture Object','zh-Hans':'试验物品','zh-Hant':'測試物品',description:'fixture',state:'定稿'}
    const expected={...core,en:'Fixture Term'}
    const bad=sample(adjust,{...template,en:'no parameters'})
    assert.throws(()=>plan(bad),/参数/)
    assert.equal(context.catalog.render('⟦i00600⟧', 'en'),marks)
    for(const text of ['<fake>','⟦i00100⟧','a\nb','a\\u27e6a',''])assert.throws(()=>plan(sample({...noun,en:text})))
    assert.throws(()=>plan(sample(noun,{...noun,en:'Other'})),/重复/)
    assert.throws(()=>plan(sample({...noun,group:'ui/admin'})),/分组/)
    const change=sample(adjust,expected,{...message,en:'Fixture notice'})
    assert.equal(await apply(change),3)
    assert.equal(await apply(change),0)
    assert.equal(await apply(pack),0)
    assert.equal(context.catalog.render('⟦i00600⟧', 'en'),'Fixture Object')
    assert.equal(context.catalog.render('⟦i00600⟧', 'zh-Hant'),'測試物品')
    assert.equal(context.catalog.render('⟦i00600⟧', 'zh-Hans'),'试验物品')
    assert.equal(context.catalog.title('en',core.id),'Fixture Term')
    const result=failure({page:'v1/me',language:'en',method:'GET'},new Notice('busy'),context.catalog)
    assert.equal(JSON.parse(result.data).error,'Fixture notice')
    changed=allTranslations(root)
    assert.throws(()=>changed.plan(sample({...noun,en:'Would overwrite'})),/已被其他人修改/)
    assert.equal(changed.pack.rows.find(r=>r.id===noun.id).state,'定稿')
    assert.equal((await context.content.history('names/en/items.json',9)).length,1)
  }finally{await context.close()}
  const resumed=new World(settings)
  await resumed.store.open()
  try{
    await resumed.content.recover()
    assert.equal(resumed.catalog.title('en','i00600'),'Fixture Object')
    assert.equal((await resumed.content.history('ui/notices.json',9)).length,1)
    assert.deepEqual(allTranslations(root).pack,changed.pack)
    return {checked:changed.pack.rows.length,changed:3,restarted:true}
  }finally{await resumed.close()}
}
