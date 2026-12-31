import assert from 'node:assert/strict'
import {withPlayer} from './player.mjs'

export function questPanel(options){
  return withPlayer(options,'quest',async({p,world,page,$,base,loadGame,log,act,player})=>{
    const messages=()=>world.store.turn(({view})=>view.read('SELECT prcsd FROM bra_log WHERE toid=? AND log=?',p.pid,'UnreadSentinel'))
    const frames=async()=>(await (await page.request.get('/v1/replays')).json()).list.reduce((sum,r)=>sum+Number(r.frames),0)
    const panelGet=action=>Promise.all([page.waitForResponse(r=>r.url()===base+'/v1/panel'),action()]).then(([r])=>r)
    await loadGame('universal','en',1440)
    const original=await frames()
    assert.ok(original>0)
    const fullSize=(await page.content()).length
    await world.store.turn(({view})=>{
      const param=JSON.parse(p.clbpara)
      param.charge2=48
      param.sendo={done:{QD1:1},guard_kills:1}
      const variables=JSON.parse(view.read('SELECT gamevars FROM bra_game WHERE groomid=0')[0].gamevars)
      variables.sendo={...variables.sendo,cycle:2,points:[1,2,3,4,5],bye:2,end:0,bye_end:0}
      variables.jiaotou_challenge=1
      variables.jiaotou_final=0
      view.write('UPDATE bra_game SET gamevars=? WHERE groomid=0',JSON.stringify(variables))
      view.write('UPDATE bra_players SET clbpara=? WHERE pid=?',JSON.stringify({...param,privateTest:'PrivateSentinel'}),p.pid)
      view.write('INSERT INTO bra_log(toid,time,prcsd,log) VALUES(?,?,0,?)',p.pid,Math.trunc(Date.now()/1000),'UnreadSentinel')
    })
    let reloaded=false
    page.on('request',req=>{if(new URL(req.url()).pathname==='/game.php')reloaded=true})
    const response=await panelGet(()=>$('#side-panel-button').first().click())
    assert.equal(response.status(),200)
    const raw=await response.text()
    assert.doesNotMatch(raw,/PrivateSentinel|UnreadSentinel|[⟪⟦⟬\p{Script=Han}]/u)
    const data=JSON.parse(raw)
    assert.equal(data.charge2,48)
    assert.equal(Object.keys(data.sendo_tasks).length,7)
    assert.ok(raw.length<fullSize/2)
    assert.equal(reloaded,false)
    const r=await panelGet(()=>$('#update-button').click())
    assert.equal(r.status(),200)
    assert.equal(reloaded,false)
    assert.equal(await frames(),original)
    assert.deepEqual((await messages()).map(x=>x.prcsd),[0])
    const hidden=await page.request.get('/v1/panel?uid=1000&pid=1')
    assert.deepEqual(await hidden.json(),data)
    const visitor=await page.context().browser().newContext({baseURL:base})
    try{assert.equal((await visitor.request.get('/v1/panel')).status(),401)}finally{await visitor.close()}
    assert.equal((await page.request.post('/v1/panel',{form:{},headers:{Origin:base}})).status(),405)
    assert.equal(await frames(),original)
    assert.deepEqual((await messages()).map(x=>x.prcsd),[0])
    await page.goto('/game.php',{waitUntil:'load'})
    assert.ok((await page.content()).includes('UnreadSentinel'))
    assert.deepEqual((await messages()).map(x=>x.prcsd),[1])
    assert.equal(await frames(),original+1)
    log({fullSize,panelSize:raw.length,original,after:await frames(),tasks:Object.keys(data.sendo_tasks).length})
    // Start with an eligible master and deploy a real alternate body. Neither
    // the UI nor this read endpoint should infer ownership from a name alone.
    await world.store.turn(({view})=>{
      view.write('UPDATE bra_players SET race=5,skillpoint=20,action=?,state=0,bid=0,money=777 WHERE pid=?','',p.pid)
    })
    for(const [skin,width] of Object.entries({classic:1280,nouveau:1080,mobile:393,universal:1440})){
      await loadGame(skin,'en',width)
      const deploy=$('input[onclick*="race_ai_deploy"]:visible').first()
      const change=$('input[onclick*="race_ai_switch"]:visible').first()
      log('AI controls',skin,await deploy.count(),await change.count())
      assert.equal(await deploy.count(),1)
      assert.equal(await change.count(),1)
      assert.doesNotMatch(await deploy.inputValue(),/[\p{Script=Han}⟪⟦⟬]/u)
    }
    let confirm
    page.once('dialog',dialog=>{confirm=dialog.message();return dialog.accept()})
    await act('race_ai_deploy',()=>$('input[onclick*="race_ai_deploy"]:visible').first().click())
    assert.ok(confirm)
    assert.doesNotMatch(confirm,/[\p{Script=Han}⟪⟦⟬]/u)
    const master=await player()
    assert.equal(master.skillpoint,0)
    assert.equal(master.money,777)
    const body=await world.store.turn(({view})=>view.read('SELECT * FROM bra_players WHERE type=0 AND pid<>?',p.pid)[0])
    assert.equal(body.money,0)
    const meta=JSON.parse(body.clbpara)
    assert.equal(meta.ai_master,p.name)
    const reset=(owner,hp=270)=>world.store.turn(({view})=>view.write(
      'UPDATE bra_players SET hp=?,clbpara=? WHERE pid=?',hp,JSON.stringify({...meta,ai_master:owner,charge2:91,ai_active:1}),body.pid))
    await reset(p.name)
    const pick=$('select[name="body"]:visible').first()
    await pick.selectOption(String(body.pid))
    await act('race_ai_switch',()=>$('input[onclick*="race_ai_switch"]:visible').first().click())
    const control=JSON.parse((await player()).clbpara)
    assert.equal(Number(control.ai_active_pid),body.pid)
    const swappedFrames=await frames()
    const active=async()=>{
      const r=await page.request.get('/v1/panel?pid='+body.pid)
      assert.equal(r.status(),200)
      return (await r.json()).charge2
    }
    assert.equal(await active(),91)
    const originalRace=async projected=>world.store.turn(({view})=>view.write(
      'UPDATE bra_players SET race=1,clbpara=? WHERE pid=?',
      JSON.stringify({...control,platform:{active:1,original:{race:projected}}}),p.pid))
    await originalRace(1)
    assert.equal(await active(),48)
    await originalRace(5)
    assert.equal(await active(),91)
    await reset('NotPlayer')
    assert.equal(await active(),48)
    await reset(p.name,0)
    assert.equal(await active(),48)
    assert.equal(Number(JSON.parse((await player()).clbpara).ai_active_pid),body.pid)
    assert.equal(await frames(),swappedFrames)
    log({master:p.pid,body:body.pid,swappedFrames})
  })
}
