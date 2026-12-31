import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer,trackMenus} from './player.mjs'
import {fragmentsForTest} from '../integration/traits.mjs'
import {battleClock,strip} from '../integration/duel-flow.mjs'
import {inventory,token} from '../integration/solo.mjs'

export function traitMenus(options){
  return withPlayer(options,'traits',async({world,page,p,player,$,act,base,loadGame,log,shots})=>{
    const helper=battleClock()
    helper.attach(world)
    const source=token('i00006'),knife=token('i00588')
    await fragmentsForTest(world,p.pid,p.clbpara)
    const update=data=>world.store.turn(({view})=>view.write('UPDATE bra_players SET '+
      Object.keys(data).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(data),p.pid))
    await update(inventory({1:[source,'DB',14,'6',''],2:[knife,'WK',35,'13','ec'],
      3:[knife,'WK',65,'8','en'],4:[knife,'WK',1,'∞',''],5:[knife,'WK',6,'4','']}))
    const {posts,form,swap}=trackMenus({page,$,base})
    const one=form.locator('select[name=choice]')
    const two=form.locator('select[name=choice2]')
    const show=async kind=>{
      const key='sp_'+kind+'_trait'
      const button=form.locator('input[name="'+key+'"]')
      await act('sp_cmd='+key,()=>button.click())
      await form.locator('[name=sp_cmd][value='+key+'_selected]').waitFor({state:'attached'})
      const tag=(await $('#bf-draft').inputValue()).split(':')[3]?.split('.')[0]
      log('menu',kind,tag)
      assert.equal(tag,key)
    }
    const select=async choice=>{
      const button=form.locator('input[onclick*="value=\''+choice+'\'"]')
      await act('choice='+choice,()=>button.click())
      await form.locator('[name=sp_extract_trait]').waitFor()
    }
    const submit=async(name,a,b)=>{
      const response=await act('sp_cmd=sp_'+name+'_trait_selected',()=>form.locator('#zz').click())
      const params=posts.at(-1)
      assert.deepEqual(params.getAll('choice'),[a])
      assert.deepEqual(params.getAll('choice2'),b?[b]:[])
      await form.locator('[name=sp_extract_trait]').waitFor()
      const message=strip((await response.json()).innerHTML.log)
      log('submit',name,a,b,message.slice(0,95))
      assert.doesNotMatch(message,/[⟬⟦⟪]/u)
    }
    try{
      await loadGame('universal','en',1400)
      await show('extract')
      await swap('language','zh-Hant')
      await swap('skin','classic')
      await select('itm1')
      const first=await player()
      assert.equal(first.itmk1,'🥚')
      await show('extract')
      await select('itme2')
      assert.equal((await player()).sp,465)
      await show('add')
      await one.selectOption('1')
      await two.selectOption('2')
      await swap('language','en')
      await swap('skin','mobile')
      await page.setViewportSize({width:360,height:824})
      assert.equal(await one.inputValue(),'1')
      assert.equal(await two.inputValue(),'2')
      const details=form.locator('output.bf-code-slot:not([hidden])')
      await details.nth(1).waitFor()
      assert.equal(await details.count(),2)
      assert.match(await details.nth(0).innerText(),/Code Fragment/)
      assert.match(await details.nth(1).innerText(),/Effect 35 · Durability 1/)
      assert.ok(await details.evaluateAll(rows=>rows.every(e=>e.scrollWidth<=e.clientWidth+1)))
      await details.nth(1).scrollIntoViewIfNeeded()
      await page.screenshot({path:path.join(shots,'traits-mobile.png')})
      for(const select of [one,two]){
        const bounds=await select.boundingBox()
        assert.ok(bounds&&bounds.x>=0&&bounds.x+bounds.width<=360,JSON.stringify(bounds))
      }
      await submit('add','1','2')
      assert.equal((await player()).itmk2,'🥚')
      await show('add')
      await one.selectOption('2')
      await two.selectOption('3')
      await submit('add','2','3')
      const inserted=await player()
      assert.equal(inserted.itme3,132)
      assert.equal(inserted.rage,50)
      await show('extract')
      await select('itms4')
      await show('consume')
      await one.selectOption('4')
      await swap('language','zh-Hans')
      assert.equal(await one.inputValue(),'4')
      await act('command=menu',()=>form.locator('[data-fragment-return]').click())
      assert.equal((await player()).itmk4,'🥚')
      await show('consume')
      await one.selectOption('4')
      await submit('consume','4')
      assert.equal(JSON.parse((await player()).clbpara).consumpt,120)
      // A revision in a different tab invalidates the entire pending menu.
      await show('extract')
      await update({itme5:30})
      await swap('language','en')
      assert.equal(await form.locator('[name=sp_cmd][value=sp_extract_trait_selected]').count(),0)
      assert.equal((await player()).itme5,30)
      log('total commands',posts.length)
    }catch(error){
      log('last menu',(await form.innerText()).slice(-253),posts.at(-1)?.get('sp_cmd'))
      throw error
    }
  })
}
