import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer} from './player.mjs'
import {inventory,token} from '../integration/solo.mjs'

const settings=[['universal',1440,'en'],['classic',1220,'zh-Hans'],['nouveau',1100,'en'],
  ['mobile',393,'zh-Hant'],['universal',320,'en'],['classic',393,'en']]
export const marketPanel=options=>withPlayer(options,'market',async({world,page,p,player,$,act,loadGame,log,shots})=>{
  const params={...inventory(),money:5000,pls:14,club:0,pgroup:0,action:'',bid:0,state:0}
  const turn=fn=>world.store.turn(({view})=>fn(view))
  const water=await turn(view=>view.read('SELECT * FROM bra_shopitem WHERE item=? AND kind=1',token('i01930'))[0])
  const menu=$('#gamecmd')
  const problems=[]
  const inspect=async(tag,skin,width,lang)=>{
    const info=await menu.evaluate((form)=>{
      const bad=[],r=form.getBoundingClientRect()
      const visible=form.innerText
      for(const row of form.querySelectorAll('.store-departments button,.stock-detail,.stock-actions input,.shoprow')){
        const box=row.getBoundingClientRect()
        if(!box.width||row.scrollWidth-row.clientWidth>3||box.right>r.right+4||box.left<r.left-3||box.right>innerWidth+2||box.left<-2)
          bad.push([row.className||row.id,Math.round(box.left),Math.round(box.right),row.scrollWidth-row.clientWidth,row.innerText.slice(0,48)])
      }
      return {bad:bad.slice(0,3),width:Math.round(r.width),raw:/[⟪⟫⟦⟧⟬⟭]/.test(visible),cn:/\p{Script=Han}/u.test(visible)}
    })
    log('market',tag,skin,width,lang,info.width,info.bad)
    if(info.bad.length||info.raw||(lang==='en'&&info.cn))problems.push([tag,skin,width,lang,info])
  }
  for(const [skin,width,lang]of settings){
    await turn(view=>view.write('UPDATE bra_players SET '+Object.keys(params).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(params),p.pid))
    await loadGame(skin,lang,width)
    const click=(key,control)=>act(key,()=>control.click())
    const departments=menu.locator('.store-departments button')
    await click('sp_shop',menu.locator('[name=sp_shop]'))
    await departments.first().waitFor()
    assert.equal(await departments.count(),20)
    await inspect('departments',skin,width,lang)
    for(const kind of [19,1]){
      await click('shop'+kind,menu.locator('[data-dept="'+kind+'"]'))
      await menu.locator('.shoprow').first().waitFor()
      await inspect('shelf'+kind,skin,width,lang)
      if(kind===19){
        if(lang==='en')assert.match(await menu.innerText(),/Ticket/)
        await click('command=shop',menu.locator("input[onclick*=\"value='shop'\"]"))
        await departments.first().waitFor()
      }else{
        const line=menu.locator('[data-product="'+water.sid+'"]')
        const amount=line.locator('input[type=number]')
        await amount.fill('3')
        if(skin==='universal'){
          await line.scrollIntoViewIfNeeded()
          await page.screenshot({path:path.join(shots,'market-'+width+'.png')})
        }
        const res=await click('buynum=3',line.locator('input[type=button]'))
        const fields=new URLSearchParams(res.request().postData())
        assert.equal(fields.get('command'),String(water.sid))
        assert.equal(fields.get('shoptype'),'1')
        const after=await player()
        assert.deepEqual([after.money,after.itm1,Number(after.itms1)],[4961,water.item,3])
      }
    }
  }
  assert.deepEqual(problems,[])
})
