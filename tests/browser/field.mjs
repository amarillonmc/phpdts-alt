// Real HTTP, session cookies, language selection, worker thread and PG.
import {request} from '@playwright/test'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {setTimeout as delay} from 'node:timers/promises'

export async function inspectField({base,username,password,log=()=>{}}){
  assert.equal(new URL(base).hostname,'127.0.0.1')
  const client=await request.newContext({baseURL:base,timeout:60000})
  const get=path=>client.get(path,{maxRedirects:0})
  const post=(path,form,headers={})=>client.post(path,{form,maxRedirects:0,headers:{Origin:base,...headers}})
  const json=async res=>{
    assert.equal(res.status(),200)
    assert.match(res.headers()['content-type'],/^application\/json/)
    const data=await res.json()
    assert.doesNotMatch(JSON.stringify(data),/[⟪⟦⟬]/)
    return data
  }
  const recordings=async()=>(await json(await get('/v1/replays'))).list
  try{
    assert.equal((await post('/v1/bot',{command:'search'})).status(),401)
    const login=await post('/login.php',{username,password})
    assert.equal(login.status(),303)
    assert.match(login.headers()['set-cookie']||'',/buffalo\.sid=.*httponly/i)
    await json(await post('/v1/preferences',{language:'en'}))
    for(let i=0;i<80;i++){
      const {rooms}=await json(await get('/v1/lobby'))
      if(rooms.some(r=>r.groomid===0&&r.gamestate===20))break
      if(i===79)assert.fail('main room did not open')
      await delay(500)
    }
    const joined=await post('/valid.php',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',
      motto:'',killmsg:'',lastword:''})
    assert.equal(joined.status(),200)
    const begin=await json(await post('/command.php?is_new=1',{mode:'command',command:'end_dialogue'}))
    assert.equal(begin.playerState.playerInfo.name,username)
    const before=await json(await get('/game.php?is_new=1'))
    assert.equal(before.page,'game')
    assert.ok(before.playerState.area.publishedCount<before.playerState.area.areaList.length)
    const initial=Number((await recordings())[0].frames)
    const form={command:'move',var1:'1'}
    const headers={'X-DTS-Request':randomUUID()}
    assert.equal((await post('/v1/bot',form,{...headers,Origin:'https://other.invalid'})).status(),403)
    assert.equal((await get('/botservice.php?command=move&var1=1')).status(),405)
    assert.equal((await post('/v1/bot',{command:'search',username})).status(),400)
    const results=[]
    for(const [language,path] of [['en','/v1/bot'],['zh-Hant','/botservice.php'],['zh-Hans','/api.php']]){
      await json(await post('/v1/preferences',{language}))
      const packet=await json(await post(path,form,headers))
      const p=packet.playerState
      assert.equal(Number(p.area.nowArea),1)
      assert.equal(p.playerInfo.name,username)
      assert.equal(packet.match.round,before.match.round)
      log(language,path,packet.actionLog.replace(/<[^>]*>/g,'').slice(0,83))
      if(language==='en')assert.doesNotMatch(packet.actionLog,/\p{Script=Han}/u)
      else assert.match(packet.actionLog,/\p{Script=Han}/u)
      results.push(packet)
    }
    assert.equal(new Set(results.map(r=>r.actionLog)).size,3)
    assert.equal(new Set(results.map(r=>r.playerState.mp.nowMp)).size,1)
    assert.equal(Number((await recordings())[0].frames),initial+1)
    assert.equal((await post('/v1/bot',{...form,var1:'2'},headers)).status(),409)
    const after=await json(await get('/v1/bot'))
    assert.equal(Number(after.playerState.area.nowArea),1)
    assert.equal((await post('/login.php',{mode:'quit'})).status(),303)
    assert.equal((await post('/v1/bot',{command:'search'})).status(),401)
    log('clients',results.length,'new frames',1)
  }finally{await client.dispose()}
}
