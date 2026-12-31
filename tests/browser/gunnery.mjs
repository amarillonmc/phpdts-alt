import assert from 'node:assert/strict'
import {withPlayer} from './player.mjs'
import path from 'node:path'

const profiles=[
  ['universal','en',360,'c4_roar'],['mobile','zh-Hant',393,'c4_sniper'],
  ['classic','en',1130,'c4_sniper'],['nouveau','zh-Hans',1000,'c4_roar']
]
export const gunChoice=config=>withPlayer({...config,touch:true},'gunnery',async({p,world,player,page,$,act,loadGame,log,shots})=>{
  const data={...JSON.parse(p.clbpara),skill:['s_hp','s_ad','f_heal','c4_stable','c4_break','c4_aiming','c4_loot','c4_roar','c4_sniper','c4_headshot'],skillpara:{}}
  const seed=()=>world.store.turn(({view})=>view.write(
    "UPDATE bra_players SET club=4,lvl=9,skillpoint=1,hp=500,mhp=500,sp=500,msp=500,pls=2,pgroup=0,rage=100,state=0,bid=0,action='',clbpara=? WHERE pid=?",JSON.stringify(data),p.pid))
  const menu=$('#skillpage[open]')
  const buttons=menu.locator('input[onclick*="actskill_c4_"]')
  const open=async()=>{
    await $('[name=skillstable]:visible').first().click()
    await menu.waitFor()
  }
  for(const [skin,lang,width,key] of profiles){
    await seed()
    await loadGame(skin,lang,width)
    await open()
    assert.equal(await buttons.count(),2)
    assert.equal(await menu.locator('[value="Unlock"],[value="解锁"],[value="解鎖"]').count(),2)
    const locks=await menu.locator('.bf-skill-lock').evaluateAll(nodes=>nodes.map(lock=>{
      const preview=lock.querySelector('fieldset[disabled]')
      const reason=lock.querySelector('.bf-skill-reason')
      return Boolean(preview&&reason&&preview.getBoundingClientRect().bottom<=reason.getBoundingClientRect().top+1&&
        !preview.querySelector('input:enabled,select:enabled,button:enabled'))
    }))
    assert.ok(locks.length>=2&&locks.every(Boolean))
    const choice=menu.locator('input[onclick*="actskill_'+key+'"]')
    await choice.scrollIntoViewIfNeeded()
    const info=await choice.evaluate(el=>{
      const r=el.getBoundingClientRect()
      const d=el.closest('dialog')
      return {x:r.x,w:r.width,text:el.value,clip:el.scrollWidth-el.clientWidth,over:d.scrollWidth-d.clientWidth}
    })
    log('choice',skin,key,info)
    await page.screenshot({path:path.join(shots,'gunnery-'+skin+'.png')})
    assert.equal(info.text,lang==='en'?'Unlock':lang==='zh-Hant'?'解鎖':'解锁')
    assert.ok(info.clip<=4&&info.over<=2&&info.x>=0&&info.w>0&&info.x+info.w<=width)
    await act('actskill_'+key,()=>width<500?choice.tap():choice.click())
    const {skillpara}=JSON.parse((await player()).clbpara)
    assert.equal(skillpara[key].active,1)
    assert.equal(skillpara[key==='c4_roar'?'c4_sniper':'c4_roar'].disable,1)
    await loadGame(skin,lang,width)
    await open()
    assert.equal(await buttons.count(),0)
    if(lang==='en')assert.doesNotMatch(await menu.innerText(),/\p{Script=Han}|[⟦⟬⟪]/u)
  }
})
