import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer,trackMenus} from './player.mjs'
import {inventory,contents,token} from '../integration/solo.mjs'
import {battleClock} from '../integration/duel-flow.mjs'

const materials=inventory({
  1:[token('i01678'),'WC04',75,'7','s','{"serial":730}'],
  6:[token('i01679'),'WC04',105,'12','','{"serial":885}']
})
const ids=['i02154','i02157','i02158','i01895','i01896','i01898','i01899']
export const choiceMenus=options=>withPlayer({...options,touch:true},'choices',async tools=>{
  const {p,world,page,$,act,player,loadGame,log,shots}=tools
  const {form,swap,posts}=trackMenus(tools)
  battleClock().attach(world)
  const set=data=>world.store.turn(({view})=>view.write(
    'UPDATE bra_players SET '+Object.keys(data).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(data),p.pid))
  const menu=form.locator('.bf-combinations')
  const preview=async(key,language)=>{
    await menu.waitFor()
    const rows=await menu.locator('button').evaluateAll(nodes=>nodes.map(el=>{
      const r=el.getBoundingClientRect()
      return {id:el.dataset.result,name:el.innerText.trim(),off:r.left < -1||r.right>innerWidth+1||
        el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2||r.width<50}
    }))
    log(key,language,rows.length,rows.filter(row=>row.off))
    assert.deepEqual(rows.map(row=>row.id),['0','1','2','3','4','5','6','999'])
    assert.deepEqual(rows.slice(0,7).map(row=>row.name),ids.map(id=>world.catalog.render(token(id),language)))
    assert.ok(rows.every(row=>!row.off))
    if(language==='en')assert.doesNotMatch(await menu.innerText(),/[\p{Script=Han}⟬⟦⟪]/u)
    await menu.screenshot({path:path.join(shots,'choices-'+key+'.png')})
    return form.locator('[name=mixstamp]').inputValue()
  }
  const offer=async()=>{
    await act('itemcmd=itemmix',()=>form.locator('[name=itemmix]').click())
    await form.locator('#mitm1').check()
    await form.locator('#mitm6').check()
    await act('command=itemmix',()=>form.locator('#zz').click())
    await menu.waitFor()
  }
  await set({...materials,pls:2,state:0,club:0,bid:0,action:'',hp:720,mhp:720,sp:720,msp:720})
  await loadGame('universal','en',360)
  await offer()
  const original=await preview('universal','en')
  await swap('language','zh-Hant')
  await swap('skin','mobile')
  assert.equal(await preview('mobile','zh-Hant'),original)
  await page.setViewportSize({width:1396,height:935})
  await swap('skin','nouveau')
  await swap('language','zh-Hans')
  assert.equal(await preview('nouveau','zh-Hans'),original)
  await swap('skin','classic')
  await swap('language','en')
  assert.equal(await preview('classic','en'),original)
  assert.equal(posts.length,2)
  await act('itemselect=2',()=>menu.locator('[data-result="2"]').press('Enter'))
  assert.equal(posts.length,3)
  assert.equal(posts.at(-1).get('mixstamp'),original)
  const result=contents(await player()).filter(row=>row[0])
  assert.equal(result.length,1)
  assert.equal(result[0][0],token('i02158'))

  await set(materials)
  await loadGame('universal','en',320)
  await offer()
  await preview('narrow','en')
  await act('itemselect=999',()=>menu.locator('[data-result="999"]').tap())
  await menu.waitFor({state:'detached'})
  assert.equal((await player()).itm1,materials.itm1)
  await offer()
  await set({itmpara6:'{"serial":889}'})
  const stale=await act('itemselect=6',()=>menu.locator('[data-result="6"]').tap())
  assert.match(await stale.text(),/ingredients|changed/i)
  assert.equal((await player()).itmpara6,'{"serial":889}')
  assert.equal((await player()).itm1,materials.itm1)
})
