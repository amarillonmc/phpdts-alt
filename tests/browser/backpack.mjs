import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer,trackMenus} from './player.mjs'
import {battleClock,strip} from '../integration/duel-flow.mjs'
import {inventory,token} from '../integration/solo.mjs'

export function packMenus(options){
  return withPlayer(options,'backpack',async({world,page,p,player,$,act,base,loadGame,log,shots})=>{
    const helper=battleClock()
    helper.attach(world)
    const knife=token('i00588')
    const update=data=>world.store.turn(({view})=>view.write('UPDATE bra_players SET '+
      Object.keys(data).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(data),p.pid))
    await update({arb:token('i02169'),arbk:'DB',arbe:5,arbs:5,arbsk:'^',arbpara:'',itembag:'[]',
      getitem:'[]',itmnum:0,itmnumlimit:5,...inventory({1:[knife,'WK',71,'8','en'],2:[knife,'WK',87,'7','cn'],
        3:[token('i00567'),'TO',15,'1','e'],4:[knife,'WK',71,'8','c']})})
    const {posts,form,swap}=trackMenus({page,$,base})
    const check=i=>form.locator('#mitm'+i)
    const take=i=>form.locator('input[onclick*="usebagitm_'+i+'"]')
    const menu=async kind=>{
      await act('itemcmd='+kind,()=>form.locator('#'+kind).click())
      await (kind==='itemout'?take(0):check(1)).waitFor()
      const current=(await $('#bf-draft').inputValue()).split(':')[3]?.split('.')[0]
      log(kind,current,strip(await form.innerText()).slice(0,164))
      assert.equal(current,kind)
    }
    const show=()=>form.locator('input[onclick*="iteminfo"]')
    const info=async()=>{
      await show().waitFor()
      const rsp=await act('command=iteminfo',()=>show().click())
      return strip((await rsp.json()).innerHTML.log)
    }
    try{
      await loadGame('universal','en',1400)
      await menu('itemencase')
      assert.match(await form.innerText(),/Shock\+Piercing/)
      for(let i=1;i<=3;i++)await check(i).check()
      await swap('language','zh-Hant')
      await swap('skin','classic')
      for(let i=1;i<=4;i++)assert.equal(await check(i).isChecked(),i<=3)
      assert.equal((await player()).itmnum,0)
      await act('command=itemencase',()=>form.locator('#zz').click())
      for(let i=1;i<=3;i++)assert.equal(posts.at(-1).get('mitm'+i),String(i))
      assert.equal((await player()).itmnum,3)
      const usage=await info()
      assert.match(usage,/背包已用格數\s*3\s*\/\s*5/)
      await menu('itemout')
      await swap('language','en')
      await swap('skin','mobile')
      await page.setViewportSize({width:360,height:814})
      assert.match(await form.innerText(),/Shock\+Piercing/)
      assert.match(await form.innerText(),/87\/7/)
      for(let i=0;i<3;i++){
        const button=await take(i).boundingBox()
        assert.ok(button&&button.x>=0&&button.x+button.width<=360)
      }
      await take(1).scrollIntoViewIfNeeded()
      await page.screenshot({path:path.join(shots,'backpack-mobile.png')})
      await act('command=usebagitm_1',()=>take(1).click())
      const returned=await player()
      assert.equal(returned.itme1,87)
      assert.equal(returned.itmsk1,'cn')
      assert.deepEqual(Object.keys(JSON.parse(returned.itembag)),['0','2'])
      assert.match(await info(),/Backpack slots used\s*2\s*\/\s*5/)
      await menu('itemout')
      await swap('language','zh-Hans')
      assert.equal(await take(1).count(),0)
      assert.equal(await take(2).count(),1)
      // A new bag state from another tab invalidates the previous menu.
      const items=JSON.parse(returned.itembag)
      items[0].itme=120
      await update({itembag:JSON.stringify(items)})
      await swap('language','en')
      assert.equal(await take(0).count(),0)
      assert.equal(await show().count(),1)
      assert.equal((await player()).itmnum,2)
      log('commands',posts.length)
    }catch(error){
      log('menu',strip(await form.innerText()).slice(-351),'last submit',posts.at(-1)?.get('command'))
      throw error
    }
  })
}
