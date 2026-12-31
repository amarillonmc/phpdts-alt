// Start on the one natural high-damage Claymore from this match.
// The escape tests clear traps to isolate the crafting route. Here the same
// search button must actually trigger it, stop play and leave readable advice.
import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer} from './player.mjs'
import {token} from '../integration/solo.mjs'

const layouts=[
  ['universal','en',1440],['universal','en',320],
  ['mobile','zh-Hant',375],['classic','en',1100],['nouveau','zh-Hans',965]
]
export const deathAdvice=config=>withPlayer(config,'fatal',async({world,page,p,player,$,act,shots,loadGame,log})=>{
  const claymore=token('i00979')
  await world.store.turn(({view})=>{
    const found=view.read('SELECT tid,itmk,itme FROM bra_maptrap WHERE itm=?',claymore)
    assert.equal(found.length,1)
    assert.equal(found[0].itmk,'TO')
    assert.equal(found[0].itme,800)
    view.write('UPDATE bra_maptrap SET pls=2 WHERE pls=1')
    view.write('UPDATE bra_maptrap SET pls=1 WHERE tid=?',found[0].tid)
    view.write('UPDATE bra_game SET weather=0 WHERE groomid=0')
    view.write('UPDATE bra_players SET pls=2 WHERE pls=1 AND type<>0')
    view.write('UPDATE bra_players SET pls=1,pgroup=0,hp=100,def=20 WHERE pid=?',p.pid)
  })
  const execute=world.arena.request.bind(world.arena)
  world.arena.request=(view,input)=>{
    // First encounter the trap, then fail the separate escape roll.
    let dice=0
    if(input.page==='command')input={...input,now:Date.now()+5000,seed:455,
      overrides:{random_int:(min,max)=>dice++===0?min:max}}
    return execute(view,input)
  }
  let actions=0
  for(const [skin,language,width] of layouts){
    await loadGame(skin,language,width)
    if(!actions){
      const response=await act('search',()=>$('#gamecmd [name=search]').click())
      const user=await player()
      log('damage',user.hp,user.state)
      assert.ok(user.hp<=0)
      assert.equal(user.state,27)
      assert.ok((await response.text()).includes('Wild High-Damage Claymore'))
      await world.store.turn(({view})=>assert.equal(view.read('SELECT tid FROM bra_maptrap WHERE itm=?',claymore).length,0))
      actions++
    }
    const panel=$('.seedhint:visible').first()
    await panel.waitFor()
    await panel.scrollIntoViewIfNeeded()
    const result=await panel.evaluate(async el=>{
      await document.fonts.ready
      const root=document.documentElement
      const lines=[...el.querySelectorAll(':scope > :is(.redseed,.blueseed)')]
      const image=new Image()
      const name=getComputedStyle(lines[0],'::before').backgroundImage
      if(name.startsWith('url(')){
        image.src=name.split('"')[1]
        await image.decode()
      }
      return {page:root.scrollWidth-root.clientWidth,image:image.naturalWidth,
        extra:el.scrollWidth-el.clientWidth,
        rows:lines.map(row=>[row.className,row.clientHeight,row.scrollWidth-row.clientWidth,
          Number.parseInt(getComputedStyle(row).paddingLeft),Number.parseInt(getComputedStyle(row,'::before').width)])}
    })
    log(skin,width,result)
    assert.equal(result.image,300)
    assert.ok(result.page<=2&&result.extra<=2)
    assert.deepEqual(result.rows.map(row=>row[0]),['blueseed','redseed','blueseed','redseed'])
    for(const [,height,extra,left,icon] of result.rows){
      assert.ok(height>=36&&extra<=2&&left>=icon+6&&icon>=32)
    }
    await page.screenshot({path:path.join(shots,'death-'+skin+'-'+width+'.png')})
    if(skin==='classic')for(const next of [1100,1440,1070,1280,393,1120]){
      await page.setViewportSize({width:next,height:900})
      await page.waitForFunction(width=>{
        const target=document.getElementById('side-panel-button')
        const menu=document.getElementById('gamecmd').getBoundingClientRect()
        const anchored=!!target?.closest('.bf-classic-tools')
        return !!target&&innerWidth===width&&target.offsetWidth>0&&
          (width!==1440||!anchored)&&(width>1120||anchored)&&
          (anchored||target.getBoundingClientRect().left>=menu.right+4)
      },next)
    }
    const words=await panel.innerText()
    assert.doesNotMatch(words,/[⟪⟦⟬]/)
    if(language==='en'){
      assert.match(words,/Trap Detection or Trap Interception/)
      assert.doesNotMatch(words,/\p{Script=Han}/u)
    }
    assert.equal(await $('#gamecmd [name=search]:enabled').count(),0)
  }
})
