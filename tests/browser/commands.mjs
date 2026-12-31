import assert from 'node:assert/strict'
import {withPlayer} from './player.mjs'
import {inventory,token} from '../integration/solo.mjs'
import path from 'node:path'

const locales=['en','zh-Hans','zh-Hant']
const layouts={universal:1440,classic:1280,nouveau:1080,mobile:393}
export async function classPanels(options){
  return withPlayer(options,'classes',async({player,p,world,page,$,act,loadGame,log,shots})=>{
    const seed=values=>world.store.turn(({view})=>{
      const fields={...inventory(),clbpara:p.clbpara,club:0,hp:500,mhp:500,sp:500,msp:500,
        state:0,action:'',bid:0,pls:2,inf:'',pgroup:0,...values}
      assert.ok(Object.keys(fields).every(k=>Object.hasOwn(p,k)&&k!=='pid'))
      view.write('UPDATE bra_players SET '+Object.keys(fields).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(fields),p.pid)
    })
    for(const [skin,width] of Object.entries(layouts)){
      log('Dice Rebel',skin)
      await seed(inventory({2:[token('i02204'),'ZB',24,'1','']}))
      for(const lang of locales){
        await loadGame(skin,lang,width)
        const button=$('[onclick*="useClub24Card(2)"]:visible').first()
        await button.waitFor({state:'visible'})
        let message
        page.once('dialog',async dialog=>{message=dialog.message();await dialog.dismiss()})
        await button.click()
        assert.ok(message?.length>60,message)
        assert.doesNotMatch(message,/[⟪⟦⟬]/)
        if(lang==='en')assert.doesNotMatch(message,/\p{Script=Han}/u)
        assert.equal((await player()).club,0)
        if(lang==='zh-Hant'){
          page.once('dialog',dialog=>dialog.accept())
          await act('c24_confirm',()=>button.click())
          assert.equal((await player()).club,24)
        }
      }
      log('Stray Cat',skin)
      await seed({club:25,...inventory({3:[token('i00947'),'HB',20,'2',''],5:[token('i00567'),'TN',36,'5','']})})
      await loadGame(skin,'en',width)
      await $('#side-panel-button').first().click()
      await act('board',()=>$('#sliding-panel.open #c25-tab-button').click())
      const board=$('#c25-board')
      const target=board.locator('#c25-target')
      await target.selectOption('3')
      await board.locator('#c25-kind').selectOption('poison')
      assert.doesNotMatch(await board.innerText(),/[\p{Script=Han}⟪⟦⟬]/u)
      await act('c25_kind',()=>board.locator('[onclick*="(\'trip\')"]').click())
      assert.equal(JSON.parse((await player()).itmpara3).c25_trip.mode,'poison')
      await target.selectOption('5')
      await board.locator('#c25-count').selectOption('3')
      await act('c25_count',()=>board.locator('[onclick*="(\'deploy\')"]').click())
      assert.equal((await player()).itms5,'2')
      if(skin==='mobile'||skin==='universal')await page.screenshot({path:path.join(shots,'cat-'+skin+'.png')})
    }
  })
}
