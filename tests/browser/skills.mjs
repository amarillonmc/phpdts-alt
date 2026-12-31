import {withPlayer} from './player.mjs'
import assert from 'node:assert/strict'
import path from 'node:path'

const options=['G','D','F','s00002','s00003','birdsong']
const profiles=[['universal',1440],['classic',1090],['nouveau',920],['mobile',393],['universal',320]]
const skills=['s_hp','s_ad','c11_merc','tl_allin','tl_ventrilo','tl_sponsor','c5_focus','c21_creation']
const troops=p=>JSON.parse(p.clbpara).skillpara.c11_merc
export const activeSkills=config=>withPlayer(config,'skills',async({player,p,world,page,$,act,loadGame,log,shots})=>{
  const data={...JSON.parse(p.clbpara),skill:skills,skillpara:{c11_merc:{active_t:0},c5_focus:{choice:1},c21_creation:{choice:'A'}}}
  const seed=()=>world.store.turn(({view})=>view.write(
    "UPDATE bra_players SET club=11,lvl=35,skillpoint=45,att=90,def=70,money=30000,hp=500,mhp=500,sp=500,msp=500,pls=2,pgroup=0,rage=100,state=0,bid=0,action='',clbpara=? WHERE pid=?",JSON.stringify(data),p.pid))
  const screenshot=tag=>page.screenshot({path:path.join(shots,'skills-'+tag+'.png')})
  const skillsOpen=async()=>{
    await $('[name=skillstable]:visible').first().click()
    await $('#skillpage[open]').waitFor()
  }
  const metrics=(selector)=>$(selector).evaluate(d=>{
    const over=el=>Math.max(0,el.scrollWidth-el.clientWidth)
    const inputs=[...d.querySelectorAll('input[type=button],button,select,input[type=number]')].filter(el=>el.offsetWidth)
    const tooSmall=inputs.filter(el=>el.scrollWidth>el.clientWidth+4).map(el=>(el.value||el.name||el.textContent).trim().slice(0,38))
    return {page:over(document.documentElement),dialog:over(d),inputs:inputs.length,tooSmall}
  })
  const checkSize=result=>{
    assert.equal(result.page,0)
    assert.equal(result.dialog,0)
    assert.deepEqual(result.tooSmall,[])
    assert.ok(result.inputs)
  }
  let cases=0,hires=0
  for(const [skin,width] of profiles){
    const tag=skin+width
    await seed()
    await loadGame(skin,'en',width)
    await skillsOpen()
    const size=await metrics('#skillpage')
    log('skills',tag,size)
    await screenshot(tag)
    checkSize(size)
    const visible=await $('#skillpage').innerText()
    assert.match(visible,/Pay is due at 25/)
    assert.doesNotMatch(visible,/\p{Script=Han}|[⟦⟪]/u)
    const sounds=$('#skillpage select[name="tl_v_sound"]')
    assert.deepEqual(await sounds.locator('option').evaluateAll(o=>o.map(x=>x.value)),['random',...options])
    const boxes=$('#skillpage input[name=upgskill_s_hp_nums]')
    await boxes.fill('7')
    const submit=await act('upgskill_s_hp',()=>$('#skillpage [onclick*="upgskill_s_hp"]').first().click())
    const body=new URLSearchParams(submit.request().postData())
    assert.equal(body.get('upgskill_s_hp_nums'),'7')
    assert.equal((await player()).mhp,521)
    await loadGame(skin,'en',width)
    await skillsOpen()
    await sounds.selectOption('s00003')
    const voice=await act('upgskill_tl_ventrilo',()=>$('#skillpage [onclick*="upgskill_tl_ventrilo"]').first().click())
    assert.equal(new URLSearchParams(voice.request().postData()).get('tl_v_sound'),'s00003')
    assert.equal((await player()).rage,85)
    await loadGame(skin,'en',width)
    await skillsOpen()
    const pick=$('#skillpage [name=c21_creationupgpara]')
    await act('swtskill_c21_creation',()=>pick.selectOption('+'))
    assert.equal(JSON.parse((await player()).clbpara).skillpara.c21_creation.choice,'+')
    await loadGame(skin,'en',width)
    await skillsOpen()
    await act('upgskill_c11_merc',()=>$('#skillpage [onclick*="upgskill_c11_merc"]').first().click())
    const hired=await player()
    const army=troops(hired)
    const key=Object.keys(army.id)[0]
    assert.equal(hired.money,28500)
    assert.ok(key)
    const open=async()=>{
      await loadGame(skin,'en',width)
      await $('[name=sp_mercpage]').first().click()
      await $('#mercpage[open]').waitFor()
    }
    await open()
    const costs=await metrics('#mercpage')
    log('soldier',tag,costs)
    await screenshot('merc-'+tag)
    checkSize(costs)
    const roster=await $('#mercpage').innerText()
    assert.doesNotMatch(roster,/\p{Script=Han}|[⟦⟪]/u)
    assert.match(roster,/Mercenaries hired · 1/)
    assert.match(roster,/Pay counter · 0\/25/)
    assert.match(roster,/Can assist/)
    assert.match(roster,new RegExp('Move fee · '+(army.paid[key]*2)+' Cash'))
    const name='c11_merc'+key+'moveto'
    const move=$('#mercpage select[name="'+name+'"]')
    await move.selectOption('5')
    const req=await act('actskill_c11_merc',()=>move.locator('xpath=following-sibling::input[1]').click())
    const fields=new URLSearchParams(req.request().postData())
    assert.equal(fields.get(name),'5')
    assert.equal(fields.get('c11_mercmkey'),key)
    const money=(await player()).money
    assert.equal(money,28500-2*army.paid[key])
    await open()
    await act('c11_mercfire',()=>$('#mercpage input[onclick*="c11_mercfire"]').first().click())
    assert.deepEqual(Object.keys(troops(await player()).id),[])
    hires++
    cases++
  }
  log('skills checked',cases,hires)
})
