import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer} from './player.mjs'
import {contents,inventory,token} from '../integration/solo.mjs'

const settings=[['universal',1440,'en'],['classic',1220,'en'],['nouveau',1100,'zh-Hans'],
  ['nouveau',1440,'en'],['mobile',393,'zh-Hant'],['universal',320,'en'],['classic',393,'en']]
const recipe=inventory({1:[token('i00950'),'X',1,'1'],2:[token('i00760'),'X',1,'1']})
const supplies=Array.from({length:6},(_,i)=>'element'+i)

export const mixingPanel=options=>withPlayer(options,'mixing',async({world,page,p,$,act,player,loadGame,log,shots})=>{
  page.setDefaultTimeout(15500)
  const patch=fields=>world.store.turn(({view})=>view.write('UPDATE bra_players SET '+
    Object.keys(fields).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(fields),p.pid))
  const fresh={clbstatusa:0,club:20,lvl:20,pls:2,state:0,action:'',bid:0,hp:500,mhp:500,sp:500,msp:500,
    ...inventory(),...Object.fromEntries(supplies.map(k=>[k,60])),
    clbpara:JSON.stringify({...JSON.parse(p.clbpara),elements:{info:{d:{d0:1,d1:1}}}})}
  const form=$('#gamecmd'),main=$('#main .mix-notebook'),panel=form.locator('.element-plan')
  const problems=[]
  for(const [skin,width,lang]of settings){
    const inspect=async(tag,widget)=>{
      const info=await widget.evaluate(el=>{
        const r=el.getBoundingClientRect()
        const wide=[]
        for(const field of el.querySelectorAll('input:not([type=hidden]),button,table,a')){
          const rect=field.getBoundingClientRect()
          if(!rect.width)continue
          if(rect.right>Math.min(innerWidth,r.right)+3||rect.left<Math.max(0,r.left)-3||
             field.type==='button'&&field.scrollWidth>field.clientWidth+3)
            wide.push([field.id||field.value||field.className,Math.round(rect.left),Math.round(rect.right),field.scrollWidth-field.clientWidth])
        }
        const text=el.innerText
        return {page:document.documentElement.scrollWidth-innerWidth,overflow:el.scrollWidth-el.clientWidth,
          visible:Math.round(r.width),wide:wide.slice(0,4),cn:/\p{Script=Han}/u.test(text),markers:/[⟪⟫⟦⟧⟬⟭]/u.test(text)}
      })
      log('mix',skin,width,lang,tag,info)
      if(info.wide.length||info.page>4||info.overflow>3||!info.visible||info.markers||lang==='en'&&info.cn)
        problems.push([skin,width,lang,tag,info])
      if(skin!=='classic'||width===393)
        await page.screenshot({path:path.join(shots,'mixing-'+skin+'-'+width+'-'+tag+'.png')})
    }
    await patch(fresh)
    await loadGame(skin,lang,width)
    await act('itemcmd=elementmix',()=>form.locator('[name=elementmix]').click())
    await panel.waitFor()
    await main.waitFor()
    assert.equal(await main.locator('.infotable').count(),6)
    assert.equal(await panel.locator('.element-bin').count(),6)
    const add=panel.locator('[onclick^="AddElementsToList(0,"]')
    const quick=panel.locator('[onclick^="AddMixElements("]')
    const qty=form.locator('#e0num'),msg=form.locator('#element-alert')
    // The pinned rules discard Untainted Glory after reading the table.
    assert.equal(await quick.count(),2)
    const check=async(i,n)=>assert.equal(await form.locator('#e'+i+'num').inputValue(),String(n))
    const queue=async(ids,nums)=>{
      assert.equal(await form.locator('#emixlist').inputValue(),ids)
      assert.equal(await form.locator('#emixnums').inputValue(),nums)
    }
    await qty.fill('0')
    await add.click()
    assert.ok((await msg.innerText()).trim())
    await queue('','')
    await qty.fill('33')
    await add.click()
    await queue('0','33')
    await check(0,27)
    await qty.fill('28')
    await add.click()
    await queue('0','33')
    await quick.first().click()
    await queue('0+4','20+20')
    await check(0,40)
    await check(4,40)
    await panel.locator('[onclick="removeElements(false)"]').click()
    await queue('0','20')
    await check(4,60)
    await panel.locator('[onclick="removeElements(true)"]').click()
    await queue('','')
    await check(0,60)
    await quick.nth(1).click()
    await queue('0+1+2+3+4+5','7+7+7+7+7+7')
    await add.click()
    assert.ok((await msg.innerText()).trim())
    await quick.nth(1).click()
    assert.equal(await msg.innerText(),'')
    await inspect('elements',main)
    await form.locator('#change_emax').check()
    await form.locator('#emitme_max_r').fill('37')
    const cap=Number(await form.locator('#emax').inputValue())
    assert.ok(cap>1)
    assert.equal(await form.locator('#s_emitme_max').innerText(),String(Math.ceil(cap*37/100)))
    await form.locator('#change_emr').check()
    for(const ratio of [20,21,80,79]){
      await form.locator('#emitme_r').fill(String(ratio))
      assert.equal(await form.locator('#s_emitms_r').innerText(),String(100-ratio))
      assert.equal(await form.locator('#sr_warning').isVisible(),ratio<21||ratio>79)
    }
    await inspect('offer',panel)
    const response=await act('command=elementmix',()=>form.locator('#zz').click())
    const body=new URLSearchParams(response.request().postData())
    for(const [k,v]of Object.entries({emixlist:'0+1+2+3+4+5',emixnums:'7+7+7+7+7+7',
      change_emax:'1',change_emr:'1',emixitmemax:'37',emixitmer:'79'}))assert.equal(body.get(k),v,k)
    const result=await player()
    const stock=supplies.map(k=>result[k])
    log('element result',cap,stock,contents(result).map(x=>x[0]))
    assert.deepEqual(stock,[53,53,53,53,53,53])
    assert.ok(contents(result).some(row=>row[0]===token('i00403')))
    await panel.waitFor({state:'detached'})

    await patch({...fresh,club:0,clbpara:p.clbpara,...recipe})
    await loadGame(skin,lang,width)
    await act('itemcmd=itemmix',()=>form.locator('[name=itemmix]').click())
    await main.waitFor()
    const link=main.locator('a[onclick*="@i01456"]').first()
    await link.waitFor()
    await form.locator('#mitm1').check()
    await inspect('book',main)
    assert.equal(await link.getAttribute('href'),'#itemmix_tips')
    const open=await act('itemindex',()=>skin==='universal'?link.press('Enter'):link.click())
    assert.equal(new URLSearchParams(open.request().postData()).get('itemindex'),'@i01456')
    const dialog=$('#itemmix_tips')
    await dialog.waitFor()
    assert.ok((await dialog.innerText()).includes(world.catalog.render(token('i01456'),lang)))
    await inspect('formula',dialog)
    const more=dialog.locator('a[onclick*="@i00950"]').first()
    await act('itemindex',()=>more.click())
    await dialog.waitFor()
    const close=dialog.locator('.notebook-close')
    if(skin==='universal'){
      const ingredient=dialog.locator('a[onclick*="@i00950"]').first()
      await ingredient.hover()
      await $('#bf-hint:popover-open').waitFor()
      const clear=await close.evaluate(button=>{
        const r=button.getBoundingClientRect()
        return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===button
      })
      assert.ok(clear,'Recipe hint blocks the close control')
    }
    await close.click()
    await dialog.waitFor({state:'hidden'})
    assert.ok(await form.locator('#mitm1').isChecked())
    assert.ok(!await form.locator('#mitm2').isChecked())
    await form.locator('#mitm2').check()
    await act('command=itemmix',()=>form.locator('#zz').click())
    const product=contents(await player())
    log('mix result',product.map(x=>x.slice(0,4)))
    assert.ok(product.some(x=>x[0]===token('i01456')&&x[2]===120))
    assert.ok(!product.some(x=>recipe.itm1===x[0]||recipe.itm2===x[0]))
  }
  assert.deepEqual(problems,[])
})
