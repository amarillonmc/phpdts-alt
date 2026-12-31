import {withPlayer} from './player.mjs'
import assert from 'node:assert/strict'
import {token,inventory,contents} from '../integration/solo.mjs'
import path from 'node:path'

const profiles=[['universal',320],['mobile',375],['classic',1090],['nouveau',940],['universal',1440]]
const long=token('i01763')
const knife=[long,'WK',47,'13','c',JSON.stringify({number:7})]
const held=inventory({2:knife,3:[token('i00947'),'HH',65,'2',''],4:[token('i00673'),'WP',40,'22','v']})
const props=p=>JSON.parse(p.clbpara)
export const pouchMenus=config=>withPlayer(config,'pouch',async({p,world,page,$,act,shots,player,loadGame,log})=>{
  const seed={...held,action:'',bid:0,hp:500,mhp:500,sp:500,msp:500,clbpara:JSON.stringify({
    ...props(p),skill:['s_hp','tl_raid_pouch_3'],raid_tl:{pouch:[]},rdskill_nonce:42})}
  const panel=$('#skillpage')
  const launch=async()=>{
    await $('[name=skillstable]:visible').first().click()
    await $('#skillpage[open]').waitFor()
  }
  const action=key=>panel.locator('[onclick*="rdskill_pouch_'+key+'"]')
  const sizes=locator=>locator.evaluate(node=>({
    page:document.documentElement.scrollWidth-document.documentElement.clientWidth,
    panel:node.closest('dialog').scrollWidth-node.closest('dialog').clientWidth,
    button:node.scrollWidth-node.clientWidth,height:node.scrollHeight-node.clientHeight,
    value:(node.value||node.textContent).trim().replace(/\s+/g,' ')}))
  let commands=0
  for(const [skin,width] of profiles){
    const tag=skin+'-'+width
    await world.store.turn(({view})=>view.write(
      'UPDATE bra_players SET '+Object.keys(seed).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(seed),p.pid))
    await loadGame(skin,'en',width)
    await launch()
    const stash=action('put_2')
    await stash.scrollIntoViewIfNeeded()
    const info=await sizes(stash)
    log(tag,info)
    await page.screenshot({path:path.join(shots,'pouch-'+tag+'.png')})
    assert.match(info.value,/Store Sharpened Electrified Venomous Song of the Dawn Soul Mk II \[\+4\] from slot 2/)
    assert.equal(info.page,0)
    assert.equal(info.panel,0)
    assert.ok(info.button<=3&&info.height<=3)
    assert.equal(await action('put_4').count(),0)
    const result=await act('rdskill_pouch_put_2',()=>stash.click())
    assert.equal(new URLSearchParams(result.request().postData()).get('rdskill_nonce'),'42')
    await $('#skillpage:not([open])').waitFor({state:'attached'})
    assert.equal(props(await player()).raid_tl.pouch[0].itm,long)
    commands++
    await launch()
    const retrieve=action('take_0')
    await retrieve.scrollIntoViewIfNeeded()
    const text=await panel.innerText()
    assert.match(text,/Folding Pouch \(1 \/ 3\)/)
    assert.match(text,/Effect 47 \/ Durability 13/)
    assert.doesNotMatch(text,/[\p{Script=Han}⟬⟦⟪]/u)
    log(tag,'take',await sizes(retrieve))
    await page.screenshot({path:path.join(shots,'pouch-'+tag+'-filled.png')})
    if(width<940){
      await loadGame(skin,'zh-Hant',width)
      await launch()
      assert.match(await panel.innerText(),/摺疊收納夾（1 \/ 3）/)
    }
    const back=await act('rdskill_pouch_take_0',()=>retrieve.click())
    assert.equal(new URLSearchParams(back.request().postData()).get('rdskill_nonce'),'43')
    const p2=await player()
    assert.equal(props(p2).raid_tl.pouch.length,0)
    assert.deepEqual(contents(p2)[1],knife)
    commands++
  }
  return {profiles:profiles.length,commands}
})
