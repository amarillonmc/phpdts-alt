// Real browser interaction from the login form all the way to the archive.
// Only the starting bag, local terrain and randomness are arranged. The browser
// must discover and pick up each part and submit the real crafting controls.
import assert from 'node:assert/strict'
import {withPlayer} from './player.mjs'
import {contents,inventory,token} from '../integration/solo.mjs'
import path from 'node:path'

export function escapeMatch(config,language){
  const english=language==='en'
  const width=english?1440:393
  const label=english?'E05':'E04'
  const expected=english?'jiejin_Zv':'jiejin_v'
  const pieces=(english?['i00200','i00205']:Array(3).fill('i00099')).map(token)
  const clean=(value,where)=>{
    const bad=english?/[⟪⟦⟬\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u:/[⟪⟦⟬]/
    // The language selector always shows each language in its own script.
    value=value.replace(/简体中文\s+繁體中文\s+English/,'English')
    const at=value.search(bad)
    if(at!==-1)assert.fail(where+' '+value.slice(Math.max(0,at-52),at+67))
    return value
  }
  async function onboard({page,$,base,username,password}){
    page.setDefaultTimeout(28000)
    page.setDefaultNavigationTimeout(65000)
    await page.context().addCookies([{name:'buffalo.skin',value:'universal',url:base},{name:'buffalo.lang',value:language,url:base}])
    await page.setViewportSize({width,height:english?940:844})
    await page.goto('/index.php')
    clean(await $('body').innerText(),'lobby')
    const form=$('.bf-access form[name=login]')
    await form.locator('[name=username]').fill(username)
    await form.locator('[name=password]').fill(password)
    await form.locator('button[type=submit]').click()
    await $('form[name=togame] button[type=submit]').click()
    const entry=$('#bf-entry')
    await entry.waitFor()
    clean(await entry.innerText(),'entry')
    await entry.locator('[type=submit]').click()
    const enter=$('input[type=submit][name=enter]')
    await enter.waitFor()
    clean(await $('body').innerText(),'assigned character')
    await enter.click()
    await $('#opening').waitFor()
    assert.match(page.url(),/\/game\.php/)
  }
  return withPlayer({...config,touch:!english,onboard},'escape-'+label,async({page,$,p,world,player,base,act,log,shots})=>{
    const row=(sql,...params)=>world.store.turn(({view})=>view.read(sql,...params)[0])
    const match=()=>row('SELECT * FROM bra_game WHERE groomid=0')
    const gid=(await match()).gamenum
    await world.store.turn(({view})=>{
      const bag=inventory()
      view.write('UPDATE bra_players SET '+Object.keys(bag).map(key=>key+'=?').join(',')+',pls=1,pgroup=0 WHERE pid=?',...Object.values(bag),p.pid)
      view.write('UPDATE bra_players SET pls=2 WHERE pls=1 AND type<>0')
      // The full-damage wild Claymore can spawn here. Its kill screen is covered
    // by the trap test. Keep this isolated route free of traps and opponents.
    view.write('UPDATE bra_maptrap SET pls=2 WHERE pls=1')
    view.write('UPDATE bra_mapitem SET pls=2 WHERE pls=1')
      for(const piece of pieces)view.write("INSERT INTO bra_mapitem (itm,itmk,itme,itms,pls) VALUES(?,'X',1,'1',1)",piece)
    })
    let index=0,stamp=Date.now()
    const execute=world.arena.request.bind(world.arena)
    world.arena.request=(view,input)=>{
      if(input.page==='command'){
        stamp=Math.max(stamp+3500,Date.now())
        input={...input,now:stamp,seed:454+(index++)}
      }
      return execute(view,input)
    }
    const story=async phase=>{
      const end=Number(await $('#op_sht_endpage').textContent())
      if(phase==='end')assert.equal(end,5)
      else assert.ok(Number.isInteger(end)&&end>0&&end<64)
      const pages=[]
      for(let number=0;number<=end;number++){
        const part=$('#op_sht_'+number)
        await part.waitFor()
        const text=clean((await part.innerText()).trim(),phase+' '+number)
        assert.ok(text.length>0)
        const pos=$('#storyboard_control output')
        await pos.waitFor()
        assert.equal(await pos.textContent(),(number+1)+' / '+(end+1))
        const size=await part.evaluate(async el=>{
          for(const image of el.querySelectorAll('img'))await image.decode()
          const root=document.documentElement,frame=el.closest('#shootings_container')
          const a=el.getBoundingClientRect(),b=frame.getBoundingClientRect()
          const top=frame.scrollTop
          frame.scrollTop=frame.scrollHeight
          const tail=el.getBoundingClientRect().bottom
          frame.scrollTop=0
          return [root.scrollWidth-root.clientWidth,frame.scrollWidth-frame.clientWidth,top,
            Math.round(b.top-a.top),Math.round(tail-b.bottom)]
        })
        assert.ok(size.every(d=>d<=3),phase+' '+number+' bounds '+size.join('/'))
        pages.push(text)
        if(phase==='end'&&number===0&&shots)await page.screenshot({path:path.join(shots,'escape-'+label+'.png')})
        if(number===1){
          await $('#shootings_container').focus()
          await page.keyboard.press('ArrowLeft')
          await $('#op_sht_0').waitFor()
          assert.equal(await pos.textContent(),'1 / '+(end+1))
          await page.keyboard.press('ArrowRight')
          await part.waitFor()
          await $('#shooting_previous').press('Enter')
          await $('#op_sht_0').waitFor()
          await $('#shooting_next').click()
          await part.waitFor()
        }
        if(number!==end)await $('#shooting_next').click()
      }
      log(label,phase,pages.length,pages[0].slice(0,72))
      return pages.join('\n')
    }
    const press=async (command,button)=>{
      await page.waitForFunction(()=>!window.lastRun||Date.now()-window.lastRun>window.delay+40)
      const r=await act(command,()=>$(button).click())
      const data=new URLSearchParams(r.request().postData())
      log(label,index,data.get('mode'),data.get('command'),data.get('mitm1'))
      if(!/^itm\d$/.test(command)){
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
        clean(await $('#gamecmd').innerText(),command)
      }
    }
    await story('opening')
    await press('end_dialogue','#shooting_ending')
    const items=async()=>contents(await player())
    const carried=async()=> (await items()).slice(1).map(v=>v[0]).filter(Boolean)
    const gameButton=key=>'#gamecmd [name='+key+']'
    for(let i=0;i<18&&(await carried()).length<pieces.length;i++){
      await press('search',gameButton('search'))
      const item=(await player()).itm0
      assert.ok((await player()).hp>0,'Died while collecting '+label+' components')
      if(!item)continue
      assert.ok(pieces.includes(item))
      await press('itemget',gameButton('itemget'))
    }
    assert.deepEqual((await carried()).sort(),pieces.slice().sort())
    await press('itemmix',gameButton('itemmix'))
    await $('#mitm1').check()
    await press('itemmix','#gamecmd #zz')
    await $('#mitm1').waitFor()
    assert.deepEqual((await carried()).sort(),pieces.slice().sort())
    for(let i=1;i<=pieces.length;i++)await $('#mitm'+i).check()
    await press('itemmix','#gamecmd #zz')
    if((await player()).itm0===token('i00405'))await press('itemadd','#gamecmd #zz')
    assert.deepEqual(await carried(),[token('i00405')])
    const bag=await items()
    const slot=bag.findIndex(v=>v[0]===token('i00405'))
    assert.equal(bag[slot][4],english?'Zv':'v')
    await press('itm'+slot,'#gamecmd [id="'+slot+slot+'"]')
    await page.waitForURL(base+'/end.php')
    const final=await match()
    assert.equal(final.winmode,3)
    assert.equal(final.winner,p.name)
    assert.equal(JSON.parse(final.gamevars).ending_subroute,expected)
    const script=await story('end')
    if(english)assert.match(script,/Lock Release Key/)
    await $('#shooting_ending').click()
    await $('.bf-more summary').click()
    await $('.bf-more a[href="winner.php"]').click()
    const link=$('a[href="winner.php?command=info&gnum='+gid+'"]')
    await link.waitFor()
    clean(await $('body').innerText(),'winners')
    await link.click()
    await page.waitForURL(base+'/winner.php?command=info&gnum='+gid)
    await $('form[name=back]').waitFor()
    const detail=clean(await $('body').innerText(),'detail')
    assert.ok(detail.includes(p.name))
    const winner=await row('SELECT clbpara FROM bra_winners WHERE gid=?',gid)
    assert.equal(JSON.parse(winner.clbpara).ending_subroute,expected)
    log(label,'history',gid,detail.trim().slice(-107))
    if(english){
      // A separate display-only fixture for the earlier seventh ending. Make
      // sure its randomized text is still decorated after guarding other routes.
      const vars=JSON.parse(final.gamevars)
      delete vars.ending_subroute
      await world.store.turn(({view})=>view.write(
        'UPDATE bra_game SET winmode=7,gamevars=? WHERE groomid=0',JSON.stringify(vars)))
      await page.goto('/end.php')
      const decorated=await page.evaluate(()=>['j','p'].map((key,i)=>Array.from({length:i?17:16},(_,n)=>{
        const el=document.getElementById(key+(n+1))
        return el&&[parseInt(el.style.fontSize,10),el.style.color,el.style.fontWeight]
      })))
      log('seventh ending',decorated.map(rows=>rows.filter(Boolean).length))
      for(const [i,rows] of decorated.entries())for(const item of rows){
        assert.ok(item)
        assert.ok(i?item[0]===13:item[0]>=11&&item[0]<=29)
        assert.ok(item[1]&&item[2])
      }
      clean(await $('#op_sht_0').innerText(),'seventh')
    }
  })
}
