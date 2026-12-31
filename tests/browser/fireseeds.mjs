import assert from 'node:assert/strict'
import {withPlayer} from './player.mjs'
import path from 'node:path'

const controls={deploy:'fireseed_id_panel',items:'fireseed_item_id_panel',enhance:'enhance_fireseed_id_panel'}
export function manageFireseeds(options){
  return withPlayer(options,'fireseeds',async({p,player,world,page,$,act,loadGame,log,shots})=>{
    const ids=await world.store.turn(({view})=>{
      const state=JSON.parse(p.clbpara)
      const list=view.read('SELECT pid,clbpara FROM bra_players WHERE type=92 AND hp>0 ORDER BY pid LIMIT 4')
      assert.equal(list.length,4)
      state.fireseed={}
      for(const {pid,clbpara} of list){
        state.fireseed[pid]={level:1,mode:0,horizon:0,items:[],recruited_time:0}
        const meta={...JSON.parse(clbpara||'{}'),owner:p.pid}
        view.write('UPDATE bra_players SET clbpara=?,pls=2,pose=1 WHERE pid=?',JSON.stringify(meta),pid)
      }
      const bread={itm:'⟦i00947⟧',itmk:'HB',itme:20,itms:'2',itmsk:'',itmpara:''}
      state.fireseed[list[2].pid].items={3:bread,8:{...bread,itm:'⟦i00780⟧',itmk:'WK',itme:80}}
      view.write("UPDATE bra_players SET club=22,clbpara=?,pls=2,action='',bid=0,itm6=?,itme6=50,itmk6='A',itms6='2',itmsk6='H',itmpara6='' WHERE pid=?",
        JSON.stringify(state),'⟦i00400⟧',p.pid)
      return list.map(r=>String(r.pid))
    })
    const saved={deploy:ids[1],items:ids[2],enhance:ids[3]}
    const getState=async()=>JSON.parse((await player()).clbpara)
    const panel=$('#fireseed-tab')
    let queries=0
    page.on('request',req=>{if(req.url().endsWith('/fireseed_data.php'))queries++})
    const open=async(skin,language,width)=>{
      log(skin,language,width)
      const before=queries
      await loadGame(skin,language,width)
      assert.equal(queries,before,'Roster fetched before opening the panel')
      await $('#side-panel-button').first().click()
      await $('#sliding-panel.open .tab-button[onclick*="fireseed-tab"]').click()
      await page.waitForFunction(()=>document.querySelector('.bf-seed-status tr[data-seed] td:nth-child(5)')?.textContent==='11/11')
      assert.equal(await panel.locator('.bf-seed-status tr[data-seed]').count(),4)
      assert.equal(await panel.locator('.bf-seed-status tr[data-seed] td').count(),36)
      const bounds=await panel.evaluate(tab=>{
        const host=tab.closest('#sliding-panel').getBoundingClientRect()
        return [...tab.querySelectorAll('td,select')].filter(cell=>{
          const rect=cell.getBoundingClientRect()
          return rect.width>0&&(rect.left<host.left-1||rect.right>host.right+1||cell.tagName==='TD'&&cell.scrollWidth>cell.clientWidth+2)
        }).map(cell=>cell.textContent.slice(0,22))
      })
      assert.deepEqual(bounds,[])
      const text=await panel.innerText()
      assert.doesNotMatch(text,/[⟪⟦⟬]/)
      if(language==='en'){
        assert.doesNotMatch(text,/\p{Script=Han}/u)
        assert.doesNotMatch(text,/undefined|NaN/)
      }
    }
    await open('universal','en',1440)
    for(const [key,name] of Object.entries(controls)){
      const select=$('#'+name)
      await act('sp_save_fireseed_select',()=>select.selectOption(saved[key]))
      assert.equal((await getState()).fireseed_ui_state[key],saved[key])
    }
    const choose=$('#fireseed_id_panel')
    let first=true
    const late=async route=>{
      if(first&&route.request().postData()?.includes('sp_save_fireseed_select')){
        first=false
        await new Promise(resolve=>setTimeout(resolve,240))
      }
      await route.continue()
    }
    await page.route('**/command.php',late)
    await choose.selectOption(ids[2])
    await choose.selectOption(ids[3])
    await act('fireseed_id='+saved.deploy,()=>choose.selectOption(saved.deploy))
    assert.equal(first,false)
    await page.unroute('**/command.php',late)
    assert.equal((await getState()).fireseed_ui_state.deploy,saved.deploy)
    for(const args of [['classic','en',1280],['nouveau','zh-Hans',1100],['mobile','zh-Hant',393],['universal','en',320],['universal','en',393]]){
      await open(...args)
      for(const [key,name] of Object.entries(controls))assert.equal(await $('#'+name).inputValue(),saved[key],key)
    }
    await page.screenshot({path:path.join(shots,'fireseeds.png')})
    await $('#deploy_mode_panel').selectOption('1')
    await $('#deploy_pls_panel').selectOption('3')
    await act('sp_fireseed_deploy',()=>panel.locator('[onclick="deployFireseed()"]').click())
    const seed=(await getState()).fireseed[saved.deploy]
    assert.equal(Number(seed.mode),1)
    assert.equal(Number(seed.pls),3)
    const real=await world.store.turn(({view})=>view.read('SELECT pls,pose FROM bra_players WHERE pid=?',Number(saved.deploy))[0])
    assert.equal(real.pose,3)
    assert.equal(real.pls,3)
    assert.equal((await player()).pose,p.pose)
    log('Deployed',saved,real)
    const active=()=>$('#sliding-panel.open .tab-button[onclick*="fireseed-tab"]').click()
    await $('#side-panel-button').first().click()
    await active()
    const enhance=$('#enhance_item_panel')
    assert.match(await enhance.innerText(),/×8/)
    await enhance.selectOption('6')
    await act('sp_fireseed_enhance',()=>$('#enhance_fireseed_button').click())
    assert.equal((await getState()).fireseed[saved.enhance].level,8)
    assert.equal((await player()).itms6,'1')
    await $('#side-panel-button').first().click()
    await active()
    const items=$('#fireseed-items-'+saved.items)
    await items.locator('input[value="8"]').check()
    await act('sp_fireseed_getitem',()=>items.locator('button').click())
    const rest=(await getState()).fireseed[saved.items].items
    assert.deepEqual(Object.keys(rest),['3'])
    assert.equal(rest[3].itm,'⟦i00947⟧')
    log('Enhanced and collected',queries)
  })
}
