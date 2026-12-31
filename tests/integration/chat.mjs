import assert from 'node:assert/strict'
import {players} from './players.mjs'

const body=reply=>Object.values(reply.msg).join('\n')
export const testChat=(database,log=()=>{})=>players(database,async t=>{
  const {founder,users:[a,b,other],cmd,enter,row,player,send,restart}=t
  const post=(sender,message,fields={},options)=>send(sender,'chat',{
    sendmode:'send',chatmsg:message,lastcid:'0',chattype:'0',...fields
  },options)
  const read=(sender,lastcid=0,language='en')=>send(sender,'chat',{
    sendmode:'ref',teamID:'Comets',lastcid:String(lastcid)
  },{language})
  const frames=()=>t.world.store.db.selectFrom('buffalo.frames').select(eb=>eb.fn.countAll().as('n')).executeTakeFirstOrThrow()
  const count=async text=>(await row('SELECT COUNT(*) AS n FROM bra_chat WHERE msg=?',text)).n
  assert.match(body(await post(b,'not joined')),/Join this round/)
  assert.equal(await count('not joined'),0)
  for(const name of [founder,a,b,other])await enter(name)
  const team={mode:'team',nteamID:'Comets',nteamPass:'two',ticon:'4'}
  await cmd(a,'teammake',team)
  await cmd(b,'teamjoin',team)
  assert.equal((await player(b)).teamID,'Comets')
  const baseline=await frames()
  assert.ok(Number(baseline.n)>0)
  const last=(await read(other)).lastcid
  const publicText="I'll wait at B & C <3 \\ [west] [Crimson_1] 🎈"
  const once={nonce:'post_e2e_message_a'}
  const replies=await Promise.all([post(a,publicText,{},once),post(a,publicText,{},once)])
  assert.deepEqual(replies[0],replies[1])
  assert.equal(await count(publicText),1)
  for(const language of ['zh-Hans','zh-Hant','en']){
    const reply=await read(other,last,language)
    const line=body(reply)
    log(language,line.slice(0,177))
    assert.ok(line.includes('wait at B &amp; C &lt;3 \\ [west]'),line)
    assert.match(line,/Crimson_1\.png/)
    assert.doesNotMatch(line,/west\.png|&amp;amp;|⟪|⟦/)
    assert.ok(line.includes('🎈'))
    assert.equal(body(await read(other,reply.lastcid,language)),'')
  }
  await post(a,'0')
  assert.equal(await count('0'),1)
  await post(other,'/post wrong channel')
  assert.equal(await count('wrong channel'),0)
  await post(founder,'/post Flag raised')
  assert.match(body(await read(other)),/Flag raised/)
  assert.equal((await row("SELECT type FROM bra_chat WHERE msg='Flag raised'")).type,'4')
  const secret='Only Comets see this'
  const teamFields={chattype:'1',teamID:'Elsewhere'}
  await post(a,secret,teamFields)
  assert.equal((await row('SELECT recv FROM bra_chat WHERE msg=?',secret)).recv,'Comets')
  assert.ok(body(await read(b)).includes(secret))
  assert.ok(!body(await read(other)).includes(secret))
  await post(other,'not a teammate',teamFields,{expected:403})
  assert.equal(await count('not a teammate'),0)
  assert.deepEqual(await frames(),baseline)
  await restart()
  assert.ok(body(await read(b)).includes(secret))
  assert.equal(await count(publicText),1)
  assert.deepEqual(await post(a,publicText,{},once),replies[0])
  assert.equal(await count(publicText),1)
  await post(a,'different content',{}, {...once,expected:409})
  assert.equal(await count('different content'),0)
  await cmd(b,'team',{teamcmd:'teamquit'})
  assert.equal((await player(b)).teamID,'')
  assert.ok(!body(await read(b)).includes(secret))
  await post(b,'after leaving',teamFields,{expected:403})
  assert.equal(await count('after leaving'),0)
  return {players:4,locales:3,team:2,receipts:1,chatFrames:0}
})
