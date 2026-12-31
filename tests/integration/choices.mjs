import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {token,inventory,contents} from './solo.mjs'
import {battleClock,strip} from './duel-flow.mjs'

const synchro=['i02154','i02157','i02158']
const xyz=['i01895','i01896','i01898','i01899']
const all=[...synchro,...xyz]
const pair=(tuner='s',other={})=>({...inventory({
  1:[token('i01678'),'WC04',75,'7',tuner,'{"serial":730}'],
  6:[token('i01679'),'WC04',105,'12','','{"serial":885}']
}),...other})
const request={mode:'itemmain',command:'itemmix',mixmask:'33'}
const lang=['en','zh-Hans','zh-Hant']
export const choices=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b],enter,send,player,restart}=t
  const clock=battleClock()
  clock.attach(t.world)
  for(const name of [a,b])await enter(name)
  const put=(name,data)=>t.world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(data).map(k=>k+'=?').join(',')+' WHERE name=? AND type=0',
    ...Object.values(data),name))
  const bag=async name=>contents(await player(name))
  const craft=(name,post={},options={})=>send(name,'command',{...request,...post},options)
  const inventoryFor=async(name,values=pair())=>{
    await put(name,values)
    return bag(name)
  }
  const offer=async(name,language='en',expected=all)=>{
    const start=await bag(name)
    const result=await craft(name,{},{language})
    const html=result.innerHTML?.cmd??''
    const text=strip(html)
    log(language,'menu',text.slice(0,164),html.slice(0,157))
    assert.deepEqual(await bag(name),start)
    assert.ok(html.includes('name="itemselect"'))
    const stamp=/name="mixstamp" value="([\w-]+)"/.exec(html)?.[1]
    assert.ok(stamp,'no mix stamp')
    const names=expected.map(id=>t.world.catalog.render(token(id),language))
    let prev=0
    for(const n of names){
      const offset=html.indexOf(n,prev)
      assert.ok(offset>prev,'missing '+n)
      prev=offset+n.length
    }
    assert.doesNotMatch(html,/[⟬⟪⟦]/)
    if(language==='en')assert.doesNotMatch(html,/\p{Script=Han}/u)
    return {mixstamp:stamp}
  }
  const start=await inventoryFor(a)
  await inventoryFor(b)
  const first=await offer(a)
  const old=await offer(b)
  assert.notEqual(first.mixstamp,old.mixstamp)
  for(const itemselect of ['7','99','-2','0.0','1e0','yes','01']){
    await craft(a,{...first,itemselect})
    assert.deepEqual(await bag(a),start,'consumed materials for '+itemselect)
  }
  await craft(a,{...old,itemselect:'0'})
  assert.deepEqual(await bag(a),start,'different person')
  await craft(a,{itemselect:'3'})
  assert.deepEqual(await bag(a),start,'unsigned button')
  await craft(a,{...first,itemselect:'999'})
  assert.deepEqual(await bag(a),start)
  for(const next of [pair('',{}),pair('s',{itmpara6:'{"serial":886}'}),pair('s',{itms6:'13'}),
    inventory({1:[token('i00950'),'X',1,'1'],6:[token('i00760'),'X',1,'1']})]){
    const before=await inventoryFor(a,next)
    const denied=await craft(a,{...first,itemselect:'0'})
    assert.deepEqual(await bag(a),before,'stale recipe choice')
    assert.match(JSON.stringify(denied),/ingredients|changed/i)
  }
  for(const [index,id] of all.entries()){
    await inventoryFor(a)
    const form=await offer(a,lang[index%3])
    if(index===1){await restart();clock.attach(t.world)}
    const options={nonce:'choice_craft_001_'+index,language:lang[(index+1)%3]}
    const select=()=>craft(a,{...form,itemselect:String(index)},options)
    const made=await select()
    const result=(await bag(a)).filter(it=>it[0])
    log(index,id,result.map(it=>it.slice(0,5)))
    assert.equal(result.length,1)
    assert.equal(result[0][0],token(id))
    assert.equal(result[0][3],id==='i02154'?'100':'∞')
    if(index===4)assert.deepEqual(await select(),made)
  }
  await inventoryFor(a,pair(''))
  await offer(a,'en',xyz)
  const mobile=(values={})=>send(a,'v1/bot',{command:'itemmix',mask:'33',...values})
  const view=await mobile()
  const offered=view.searchState?.mixChoices
  assert.ok(offered)
  assert.equal(offered.mask,33)
  assert.deepEqual(offered.options.map(v=>v.itemId),xyz)
  assert.deepEqual(offered.options.map(v=>v.type),Array(4).fill('overlay'))
  const status=await mobile({mixstamp:offered.stamp,itemselect:'3'})
  assert.equal(status.searchState.mixChoices,undefined)
  assert.ok((await bag(a)).some(it=>it[0]===token(xyz[3])))
  return {synchro:synchro.length,xyz:xyz.length,changed:4,invalid:7}
})
