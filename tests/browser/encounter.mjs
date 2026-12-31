import assert from 'node:assert/strict'
import path from 'node:path'
import {withPlayer} from './player.mjs'
import {inventory,contents,token} from '../integration/solo.mjs'

const settings=[['universal',1440,'en'],['universal',320,'en'],['classic',1220,'zh-Hans'],
  ['classic',393,'en'],['mobile',393,'en'],['nouveau',1100,'zh-Hant'],['nouveau',1440,'en']]
const label='encounter'
export const fieldEncounter=options=>withPlayer(options,label,async({world,page,p,player,$,act,loadGame,log,shots})=>{
  page.setDefaultTimeout(12800)
  const turn=fn=>world.store.turn(({view})=>fn(view))
  const row=(sql,...args)=>turn(view=>view.read(sql,...args)[0])
  const base=(await row('SELECT arealist,areanum FROM bra_game WHERE groomid=0'))
  const here=base.arealist.split(',').map(Number).find((v,i)=>i>base.areanum&&v>0&&v<20)
  const foe=await row('SELECT * FROM bra_players WHERE type=90 AND hp>0 ORDER BY pid LIMIT 1')
  const bag=token('i00976')
  const write=(pid,data)=>turn(view=>view.write('UPDATE bra_players SET '+Object.keys(data).map(k=>k+'=?').join(',')+
      ' WHERE pid=?',...Object.values(data),pid))
  const control=$('#gamecmd')
  const main=$('#main')
  const logbox=$('#log')
  const battle=main.locator('.battle,.mb-battle-view').first()
  await turn(view=>view.write('UPDATE bra_game SET weather=0 WHERE groomid=0'))
  const hero={...inventory(),hp:10000,mhp:10000,sp:5000,msp:5000,wk:1000,wp:500,inf:'',att:2000,def:500,club:0,
    wep:token('i00588'),wepk:'WKP',wepe:1200,weps:'99',wepsk:'',weppara:'',
    wep2:token('i00673'),wep2k:'WP',wep2e:200,wep2s:'99',wep2sk:'',wep2para:'',
    pose:0,tactic:2,pgroup:0,pls:here,money:777,horizon:0,state:0,bid:foe.pid,action:'chase',clbpara:p.clbpara}
  const rival={...inventory({6:[bag,'ER',1,'1','2']}),hp:1,mhp:300,sp:280,msp:300,inf:'',att:22,def:15,club:0,
    wep:token('i00673'),wepk:'WP',wepe:20,weps:'30',wepsk:'',weppara:'',
    money:320,pose:0,tactic:2,pgroup:0,pls:here,state:0,bid:p.pid,action:'pchase',
    clbpara:JSON.stringify({skill:['npc_wrelease'],skillpara:{npc_wrelease:{active:1,level:2}}})}
  const seen=[]
  const snap=(name)=>page.screenshot({path:path.join(shots,label+'-'+name+'.png')})
  const press=(value,btn)=>act('command='+value,()=>btn.click())
  const report=async(tag,widget,skin,width,lang)=>{
    const info=await widget.evaluate(node=>{
      const r=node.getBoundingClientRect()
      const bad=[]
      for(const field of node.querySelectorAll('input:not([type=hidden]),button,select')){
        const rect=field.getBoundingClientRect()
        if(!rect.width)continue
        if(rect.right>Math.min(innerWidth,r.right)+3||rect.left<Math.max(0,r.left)-3||
           field.type==='button'&&field.scrollWidth>field.clientWidth+3)
          bad.push([field.id||field.value,Math.round(rect.left),Math.round(rect.right),field.scrollWidth-field.clientWidth])
      }
      const text=node.innerText
      return {page:document.documentElement.scrollWidth-innerWidth,overflow:node.scrollWidth-node.clientWidth,
        width:Math.round(r.width),outside:Math.max(-r.left,r.right-innerWidth,0),bad:bad.slice(0,4),
        markup:/[⟪⟫⟦⟧⟬⟭]/.test(text),cn:/\p{Script=Han}/u.test(text),sample:text.replace(/\s+/g,' ').slice(0,167)}
    })
    log('encounter',skin,width,tag,info)
    if(info.bad.length||info.page>4||info.overflow>3||info.outside>3||!info.width||info.markup||lang==='en'&&info.cn)
      seen.push([skin,width,lang,tag,info])
  }
  for(const [skin,width,lang]of settings){
    const tag=skin+'-'+width
    await write(p.pid,hero)
    await write(foe.pid,rival)
    await loadGame(skin,lang,width)
    log(tag,'initial',await main.innerText().then(s=>s.replace(/\s+/g,' ').slice(0,150)),await control.innerText().then(s=>s.replace(/\s+/g,' ').slice(0,90)))
    await snap(tag+'-duel')
    await battle.waitFor()
    await report('battle',battle,skin,width,lang)
    await report('buttons',control,skin,width,lang)
    const details=main.locator('[onclick*="enemy_skillpage"]').first()
    await details.click()
    const preview=$('#enemy_skillpage')
    await preview.waitFor()
    await report('skills',preview,skin,width,lang)
    await snap(tag+'-skills')
    await page.keyboard.press('Escape')
    await preview.waitFor({state:'hidden'})
    assert.equal(await control.locator('#aa').count(),1)
    assert.equal(await control.locator('#cc').count(),1)
    for(let i=0;i<9;i++){
      await control.locator('[name=message]').fill('Over here!')
      const res=await press('K',control.locator('#enemy #zz'))
      const packet=await res.json()
      const msg=packet.innerHTML.log.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ')
      const a=await player()
      const b=await row('SELECT name,hp,state FROM bra_players WHERE pid=?',foe.pid)
      log(tag,i,a.action,b.hp,msg.slice(0,182),msg.slice(-96))
      if(lang==='en')assert.doesNotMatch(msg,/\p{Script=Han}/u)
      assert.ok(msg.includes('Over here!'))
      if(b.hp===0){
        assert.equal(a.action,'corpse')
        assert.equal(a.bid,foe.pid)
        break
      }
      await write(p.pid,{action:'chase',bid:foe.pid})
      await loadGame(skin,lang,width)
    }
    const loot=control.locator('input[name=command][value=itm6]')
    await loot.waitFor()
    await report('corpse',control,skin,width,lang)
    await snap(tag+'-corpse')
    await loot.check()
    await press('itm6',control.locator('#zz'))
    let after=await player()
    if(after.itm0===bag){
      await press('itemget',control.locator('#zz'))
      after=await player()
    }
    assert.ok(contents(after).slice(1).some(x=>x[0]===bag))
    assert.ok(!(await row('SELECT itm6 FROM bra_players WHERE pid=?',foe.pid)).itm6)
    if(after.action==='corpse'){
      await control.locator('#back').check()
      await press('back',control.locator('#zz'))
    }
    assert.equal((await player()).action,'')
    assert.ok(await logbox.count())
  }
  assert.deepEqual(seen,[])
})
