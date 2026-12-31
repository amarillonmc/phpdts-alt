import assert from 'node:assert/strict'
import {withPlayer} from './player.mjs'
import path from 'node:path'

const skins=['universal','classic','nouveau','mobile']
const start=[1,0,2,3,4,5,6,7,8,9,10,11,12,13],correct=[...start].sort((a,b)=>a-b)
export async function songPanel(options){
  return withPlayer(options,'songs',async({player,p,world,page,$,act,loadGame,log,shots,issues})=>{
    const stored=async()=>JSON.parse((await player()).clbpara).sis?.segments
    const rows=$('#sis-board .sis-lyric-item')
    const visible=()=>rows.evaluateAll(els=>els.map(e=>Number(e.dataset.seg)))
    const open=async(skin,language,width)=>{
      await loadGame(skin,language,width)
      await $('#side-panel-button').first().click()
      await $('#sliding-panel.open #sis-tab-button').click()
      await rows.first().waitFor({state:'visible'})
      const saved=await stored()
      assert.deepEqual(await visible(),saved)
      const board=$('#sis-board')
      const text=await board.innerText()
      assert.doesNotMatch(text,/[⟪⟫⟦⟧⟬⟭]/)
      if(language==='en'){
        assert.doesNotMatch(text,/\p{Script=Han}/u)
        assert.doesNotMatch(text,/\bfirst8verse\b|\bsegments6\b/)
      }
      assert.equal(await board.locator('.bf-song-stat strong').last().textContent(),'45%')
      assert.equal(await board.locator('.bf-note.is-used').count(),4)
      const disclosure=board.locator('.bf-song-tip')
      assert.ok(!await disclosure.locator('p').isVisible())
      await disclosure.locator('summary').click()
      assert.ok(await disclosure.locator('p').isVisible())
      await disclosure.locator('summary').click()
      const measures=await board.evaluate(el=>{
        const host=el.closest('#sliding-panel')
        const r=el.getBoundingClientRect()
        return [Math.round(r.left),Math.round(r.right),el.scrollWidth-el.clientWidth,host.scrollWidth-host.clientWidth]
      })
      log(skin,language,width,measures)
      if(measures[2]>3||measures[3]>3)issues.push([skin,width,...measures])
    }
    const data=JSON.parse(p.clbpara)
    data.sis={active:1,pool:[],segments:start,used_shop:['A','B','C','D']}
    await world.store.turn(({view})=>view.write(
      "UPDATE bra_players SET art=?,artk='ss',arts=1,arte=1,artsk='',artpara='',clbpara=?,action='',bid=0 WHERE pid=?",
      '【⟦s00021⟧】',JSON.stringify(data),p.pid))
    await open('universal','en',1440)
    await page.screenshot({path:path.join(shots,'songs-desktop.png')})
    await act('sort_silent',()=>rows.nth(1).dragTo(rows.first()))
    assert.deepEqual(await visible(),correct)
    assert.deepEqual(await stored(),correct)
    // Hold the first request while making the opposite move. The UI should
    // update immediately and the server must end with the second ordering.
    let unblock
    const gate=new Promise(resolve=>{unblock=resolve})
    let seen=0
    const hold=async route=>{
      if(route.request().postData()?.includes('sort_silent')&&++seen===1)await gate
      await route.continue()
    }
    await page.route('**/command.php',hold)
    const firstPost=page.waitForRequest(r=>r.postData()?.includes('sort_silent'))
    const moveDown=()=>rows.first().locator('.sis-move-btn').last().click()
    await moveDown()
    await firstPost
    assert.deepEqual(await visible(),start)
    await moveDown()
    assert.deepEqual(await visible(),correct)
    const secondReply=page.waitForResponse(r=>r.request().postData()?.includes('sort_silent')&&seen===2)
    unblock()
    assert.equal((await secondReply).status(),200)
    assert.deepEqual(await stored(),correct)
    assert.equal(seen,2)
    await page.unroute('**/command.php',hold)
    for(const skin of skins)for(const lang of ['en','zh-Hans','zh-Hant']){
      await open(skin,lang,skin==='classic'?1280:393)
      if(lang==='en'&&skin==='universal')await page.screenshot({path:path.join(shots,'songs-phone.png')})
      const prev=await visible()
      await act('sort_silent',()=>rows.first().locator('.sis-move-btn').last().click())
      const next=prev.slice()
      ;[next[0],next[1]]=[next[1],next[0]]
      assert.deepEqual(await visible(),next)
      assert.deepEqual(await stored(),next)
    }
    await open('universal','en',320)
    assert.deepEqual(await visible(),correct)
    await act('sort',()=>$('#sis-board .sis-sing-bar .cmdbutton').click())
    assert.deepEqual(await stored(),correct)
    await open('universal','en',1440)
    await act('sing',()=>$('#sis-board .sis-sing-bar .update-button').click())
    assert.equal(await stored(),undefined)
    assert.equal((await player()).art,'')
    assert.equal((await player()).mhp,p.mhp+60)
    await page.goto('/game.php')
    assert.ok(!await $('#sis-tab-button').isVisible())
  })
}
