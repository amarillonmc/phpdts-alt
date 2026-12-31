// Real item shortcuts, accessible labels, safe cancel, and irreversible costs.
import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer} from './player.mjs'
import {inventory,token} from '../integration/solo.mjs'

const options=[
  ['universal','en',320,'i02025','eternal','150 shots'],
  ['classic','en',1100,'i02025','burn','250 HP and 200 SP'],
  ['mobile','zh-Hant',375,'i02028','arb','350'],
  ['nouveau','zh-Hans',998,'i02027','ara','250'],
  ['universal','en',393,'i02029','ara','35 base ATK'],
  ['universal','en',1440,'i01543','core','halve'],
  ['universal','en',320,'i02022','2','current HP and SP']
]
export const modificationChoices=config=>withPlayer({...config,touch:true},'modify',async({p,world,player,page,$,act,loadGame,log,shots})=>{
  page.setDefaultTimeout(15500)
  const menu=$('#gamecmd .bf-modify')
  const submit=$('#gamecmd .bf-modify+input.cmdbutton')
  const click=async (command,button)=>{
    await page.waitForFunction(()=>!window.lastRun||Date.now()-window.lastRun>window.delay+40)
    return act(command,()=>button.click())
  }
  let tests=0
  for(const [skin,lang,width,tool,choice,cost] of options){
    const tag=skin+'-'+width+'-'+choice
    const seed={...inventory({1:[token(tool),'Y',1,'1',''],2:[token('i00878'),'WP',201,'58','p']}),
      hp:900,mhp:900,sp:800,msp:800,att:171,def:121,inf:'',action:'',bid:0,state:0,clbpara:p.clbpara,
      wep:token('i02139'),wepk:'WG',wepe:70,weps:'60',wepsk:'Z',weppara:'',
      arb:token('i01727'),arbk:'DB',arbe:70,arbs:'60',arbsk:'',arbpara:'',
      ara:token('i01730'),arak:'DA',arae:70,aras:'60',arask:'',arapara:''}
    await world.store.turn(({view})=>view.write(
      'UPDATE bra_players SET '+Object.keys(seed).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(seed),p.pid))
    await loadGame(skin,lang,width)
    const open=async()=>{
      await click('itm1',$('#gamecmd [id="11"]').first())
      await menu.waitFor()
      assert.equal(await menu.locator('[name=command]:checked').inputValue(),'menu')
    }
    await open()
    const before=await player()
    assert.equal(before.itm1,seed.itm1)
    if(!tests){
      await click('command=menu',submit)
      await menu.waitFor({state:'detached'})
      const back=await player()
      for(const field of ['hp','sp','wepe','weps','wepsk','weppara','itm1','itms1'])assert.equal(back[field],before[field])
      await open()
    }
    const label=menu.locator('label:has(#xm_'+choice+')')
    await label.locator('span').first().click()
    assert.equal(await menu.locator('[name=command]:checked').inputValue(),'xm_'+choice)
    const words=await menu.innerText()
    assert.ok(words.toLowerCase().includes(cost.toLowerCase()),tag+' '+words)
    assert.doesNotMatch(words,/[⟪⟦⟬]/)
    if(lang==='en')assert.doesNotMatch(words,/\p{Script=Han}|[（）。，！？]|\d[a-zA-Z]|\b\d+(?: HP| SP)[a-z]/u)
    await submit.scrollIntoViewIfNeeded()
    const size=await menu.evaluate(async el=>{
      await document.fonts.ready
      const root=document.documentElement
      const rows=[...el.querySelectorAll('legend,label')]
      return {page:root.scrollWidth-root.clientWidth,form:el.scrollWidth-el.clientWidth,
        extra:Math.max(...rows.map(row=>row.scrollWidth-row.clientWidth)),
        hit:Math.min(...rows.slice(1).map(row=>row.getBoundingClientRect().height))}
    })
    log(tag,size)
    assert.ok(size.page<=2&&size.form<=2&&size.extra<=2&&size.hit>=40)
    await page.screenshot({path:path.join(shots,'modify-'+tag+'.png')})
    await click('command=xm_'+choice,submit)
    const after=await player()
    assert.equal(after.itm1,'')
    if(tool==='i02025')assert.deepEqual([after.hp,after.sp,after.wepe,String(after.weps)],
      choice==='burn'?[650,600,123,'12']:[1,0,56,'150'])
    if(tool==='i02027')assert.deepEqual([after.hp,after.sp,after.arae,String(after.aras)],[650,550,570,'180'])
    if(tool==='i02028')assert.deepEqual([after.mhp,after.arbe,String(after.arbs)],[550,35,'24'])
    if(tool==='i02029')assert.deepEqual([after.msp,after.att,after.arae,String(after.aras)],[520,136,35,'24'])
    if(tool==='i01543')assert.deepEqual([after.mhp,after.msp,after.def,after.arbe,String(after.arbs)],[450,400,60,1,'80'])
    if(tool==='i02022')assert.deepEqual([after.hp,after.sp,after.itm2,after.wepe],[450,400,'',240])
    tests++
  }
  return {tests,cancelled:1}
})
