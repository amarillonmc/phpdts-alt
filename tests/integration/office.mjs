import {World} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'
import fs from 'node:fs'
import path from 'node:path'
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'

// Call only with an empty, isolated PostgreSQL database and a writable scratch
// directory. No test writes to the actual game's resource files.
export async function officeFixture(database,scratch,log=()=>{}){
  const root=fs.mkdtempSync(path.resolve(scratch,'office-'))
  fs.cpSync('resources',path.join(root,'resources'),{recursive:true})
  const settings=parseSettings(root,{database,founder:'Director',secret:randomBytes(42).toString('hex')})
  const password=randomBytes(16).toString('hex')
  let world=new World(settings)
  await world.store.open()
  assert.equal(await world.accounts.initialize(password),true)
  await world.close()
  world=new World(settings)
  const sessions=new Map()
  async function send(name,page,post,get={},expected=200,nonce,raw,{ip='127.0.0.1',language='en'}={}){
    const req={page,method:post?'POST':'GET',post:post??{},get,cookies:{},nonce,raw,ip,userAgent:'test',secure:false,skin:'universal',language,session:sessions.get(name)}
    const res=await world.handle(req)
    for(const c of res.cookies??[])if(c.name==='buffalo.sid')sessions.set(name,c.value)
    const body=String(res.data||'')
    log(page,name,res.status,body.length)
    assert.equal(res.status,expected,page+' '+(res.status>=400?body.slice(0,196):'unexpected status'))
    return res.type?.includes('application/json')?JSON.parse(body):body
  }
  const gm=(section,post,get,code,nonce)=>send('Director','v1/admin'+(section?'/'+section:''),post,get,code,nonce)
  const login=async name=>send(name,'login',{username:name,password},{},303)
  const register=async name=>send(name,'register',{username:name,npass:password,rnpass:password})
  try{
    await world.open()
    await login('Director')
    await register('Reviewer')
    await register('Guest')
    await send('Guest','v1/admin',null,{},403)
    await send('Guest','v1/admin/files',null,{file:'arena.json'},403)
    assert.equal((await gm('')).rank,10)
    const list=await gm('accounts')
    const guest=list.rows.find(row=>row.username==='Guest').uid
    const reviewer=list.rows.find(row=>row.username==='Reviewer').uid
    assert(!JSON.stringify(list).includes('password'))
    await gm('accounts',{action:'role',ids:String(reviewer),group:'5'})
    await login('Reviewer')
    const reviewerCall=(key,p,g={},s=200)=>send('Reviewer','v1/admin/'+key,p,g,s)
    await reviewerCall('accounts',null,{},403)
    await reviewerCall('files',null,{file:'arena.json'},403)
    const approval=await reviewerCall('creations')
    assert.equal(approval.count,3)
    await reviewerCall('creations',{action:'quota',count:'0',revision:approval.version})
    assert.equal((await gm('creations')).count,0)
    await reviewerCall('creations',{action:'quota',count:'3',revision:approval.version},{},409)
    const files=await gm('files')
    assert(files.files.length>350)
    await gm('files',null,{file:'../private/site.json'},404)
    const file='announcements.json'
    const old=await gm('files',null,{file})
    const update={action:'save',file,revision:old.revision,body:JSON.stringify({adminmsg:['测试','測試','Notice!'],systemmsg:['','','']})}
    await gm('files',update)
    assert.match(await send('Guest','index'),/Notice!/)
    await gm('files',update,{},409)
    const saved=await gm('files',null,{file})
    assert.equal(saved.history[0].state,'published')
    assert.equal((await gm('files',null,{file,version:String(saved.history[0].id)})).body,old.body)
    await gm('files',{...update,revision:saved.revision,body:'{}'},{},400)
    const manual=path.join(root,'resources',file)
    fs.writeFileSync(manual,saved.body.replace('Notice!','Changed on disk'))
    await gm('files',{...update,revision:saved.revision},{},409)
    await gm('files',{action:'reload'})
    assert.match(await send('Guest','index'),/Changed on disk/)
    const policyFile='registration.json'
    const rules={namePatterns:['^Guest$'],ipRanges:['192.0.2.128/25','2001:db8:14::/48']}
    const policy=await gm('files',null,{file:policyFile})
    await reviewerCall('files',null,{file:policyFile},403)
    await gm('files',{action:'save',file:policyFile,revision:policy.revision,body:JSON.stringify(rules)})
    // The address list applies to both authentication paths. The name
    // patterns apply only when registering and do not lock existing users.
    const fromAddress=(ip,page,post,language='en',expected=200)=>
      send('Visitor',page,post,{is_new:'1'},expected,undefined,undefined,{ip,language})
    const blocked=async()=>{
      for(const [ip,locale,pattern] of [
        ['192.0.2.128','zh-Hans',/禁止登录/],
        ['2001:db8:14::726','zh-Hant',/禁止登入/],
        ['::ffff:192.0.2.254','en',/blocked from this IP/]
      ]){
        const rejected=await fromAddress(ip,'login',{username:'Guest',password},locale,403)
        assert.equal(rejected.code,'address_blocked')
        assert.match(rejected.error,pattern)
        const closed=await fromAddress(ip,'register',{username:'Sample',npass:password,rnpass:password},locale)
        assert.equal(closed.code,'address_blocked')
        assert.match(closed.info,pattern)
        assert.ok(!sessions.get('Visitor'))
      }
    }
    await blocked()
    const invalid=await fromAddress('192.0.2.127','register',{username:'guest',npass:password,rnpass:password})
    assert.equal(invalid.code,'bad_name')
    await fromAddress('192.0.2.127','login',{username:'Guest',password},'en',303)
    assert.equal((await send('Visitor','v1/me')).user.uid,guest)
    await fromAddress('192.0.2.128','login',{mode:'quit'},'en',303)
    assert.equal((await send('Visitor','v1/me')).user,null)
    const rooms=await gm('rooms')
    assert(Array.isArray(rooms.rows))
    const info=await gm('round')
    log('Round',info.state,info.round)
    const round=String(info.round)
    const weather=String(info.weather?0:1)
    await gm('round',{action:'weather',room:'0',round,value:weather})
    assert.equal(String((await gm('round')).weather),weather)
    await gm('round',{action:'afk',room:'0',round,value:'2'},{},400)
    assert.equal(info.afkMin,3)
    const npcs=await gm('actors',null,{kind:'npc'})
    assert(npcs.rows.length>1)
    const npc=npcs.rows.find(x=>x.hp>0)
    const actor={round,room:'0',ids:String(npc.pid)}
    await gm('actors',{...actor,action:'kill'})
    const detail=await gm('actors',null,{id:actor.ids})
    assert.equal(detail.fields.hp,0)
    assert(!('pass' in detail.fields))
    await gm('actors',{...actor,action:'revive'})
    await gm('actors',{...actor,id:actor.ids,action:'edit',stamp:detail.stamp,fields:'{"money":42}'},{},409)
    const updated=await gm('actors',null,{id:actor.ids})
    assert.equal(updated.fields.hp,updated.fields.mhp)
    await gm('actors',{...actor,id:actor.ids,action:'edit',stamp:updated.stamp,fields:'{"money":42}'})
    assert.equal((await gm('actors',null,{id:actor.ids})).fields.money,42)
    await gm('round',{action:'repair',room:'0',round})
    const catalog=await gm('rewards')
    assert(Object.keys(catalog.titles).length>20)
    await reviewerCall('shop',null,{},403)
    const shop=await gm('shop')
    assert.ok(shop.items.length>=30)
    assert.ok(Object.keys(shop.titles).length>20)
    const product={action:'save',item_id:'0',category:'fcg_pack',reward_type:'fcg_pack',pack_series:'vol1',
      pack_color:'all',pack_upgraded:'no',pack_rare:'all',price_credits2:'5',daily_limit:'2',total_limit:'12',sort_order:'-1',enabled:'1',
      'name_zh-Hans':'自选测试包','name_zh-Hant':'自選測試包',name_en:'Fixture Pack',
      'description_zh-Hans':'测试','description_zh-Hant':'測試',description_en:'Only for tests'}
    await gm('shop',{...product,pack_series:'future'},{},400)
    const created=await gm('shop',product)
    const first=(await gm('shop')).items[0]
    assert.equal(first.item_id,created.id)
    assert.equal(first.translations.en.name,product.name_en)
    const storePage=await send('Guest','fireseed_shop')
    assert.match(storePage,/Fixture Pack/)
    assert(!storePage.includes(product['name_zh-Hant']))
    const csrf=storePage.match(/"csrf"\s*:\s*"([\da-f]+)"/)?.[1]
    assert.ok(csrf)
    const credit=()=>world.store.turn(t=>Number(t.view.read('SELECT credits2 FROM bra_users WHERE uid=?',guest)[0].credits2))
    await world.store.turn(t=>t.view.write('UPDATE bra_users SET credits2=100 WHERE uid=?',guest))
    let rev=Number(storePage.match(/"rev"\s*:\s*(\d+)/)?.[1])
    assert.ok(Number.isInteger(rev))
    const purchase=(nonce,expected=200,p={})=>send('Guest','fcg',{}, {},expected,nonce,
      JSON.stringify({action:'buy',item:created.id,price:5,count:1,csrf,rev,token:'shop-'+nonce.replaceAll('_','-'),...p}))
    await purchase('test_shop_price',409,{price:1})
    const [order,retry]=await Promise.all([purchase('test_shop_first'),purchase('test_shop_first')])
    assert.deepEqual(order,retry)
    assert.equal(await credit(),95)
    await purchase('test_shop_stale',409)
    rev=order.state.rev
    const second=await purchase('test_shop_second')
    rev=second.state.rev
    assert.equal(await credit(),90)
    await purchase('test_shop_third',409)
    assert.equal(await credit(),90)
    const edit={...product,item_id:String(first.item_id),stamp:first.stamp,enabled:'0'}
    await gm('shop',edit)
    await gm('shop',edit,{},409)
    assert(!(await send('Guest','fireseed_shop')).includes('Fixture Pack'))
    await purchase('test_shop_pulled',409)
    await gm('accounts',{action:'grant',title:'1',ids:String(guest)})
    let profile=(await gm('accounts',null,{q:'Guest'})).rows[0]
    assert.ok(JSON.parse(profile.nicksrev).nicks.map(Number).includes(1))
    await gm('accounts',{action:'revoke',title:'1',ids:String(guest)})
    profile=(await gm('accounts',null,{q:'Guest'})).rows[0]
    assert(!JSON.parse(profile.nicksrev).nicks.map(Number).includes(1))
    const reward={stitle:'Fixture',scontent:'Test only',reward_credits:'50',reward_credits2:'99'}
    const posted={action:'mail',ids:String(guest),...reward,reward_titles:'1',reward_achievements:'0:1',boon_name:'Test',boon_mhp:'50',boon_att:'10'}
    await gm('accounts',posted,{},200,'test_fixture_delivery')
    await gm('accounts',posted,{},200,'test_fixture_delivery')
    assert.equal((await world.store.turn(t=>t.view.read("SELECT COUNT(*) AS n FROM bra_messages WHERE receiver='Guest' AND title='Fixture'")))[0].n,1)
    const row=(statement,...params)=>world.store.turn(t=>t.view.read(statement,...params)[0])
    const account=()=>row('SELECT credits,credits2,boons,nicksrev,achrev FROM bra_users WHERE uid=?',guest)
    const formField=(html,name)=>{
      const m=String(html).match(new RegExp('name="'+name+'"[^>]*?value="([^"]*)"','i'))
      if(!m)throw Error('Missing fixture control '+name)
      return m[1]
    }
    const before=await account()
    const mid=(await row('SELECT mid FROM bra_messages WHERE receiver=? AND title=?','Guest','Fixture')).mid
    const reward_csrf=formField(await send('Guest','messages'),'reward_csrf')
    const claim={mode:'check',['sl'+mid]:'1',reward_csrf}
    const claimed=await Promise.all([send('Guest','messages',claim),send('Guest','messages',claim)])
    const after=await account()
    assert.equal(after.credits,before.credits+50)
    assert.equal(after.credits2,before.credits2+99)
    assert.ok(JSON.parse(after.nicksrev).nicks.map(Number).includes(1))
    assert.equal(JSON.parse(after.achrev)[0].l,1)
    assert.equal(JSON.parse(after.boons).length,1)
    assert.equal((await row('SELECT checked FROM bra_messages WHERE mid=?',mid)).checked,1)
    assert.ok(claimed.every(x=>x.innerHTML?.messages))
    const seed=(await gm('codes')).seed
    const generate={action:'generate',...reward,seed,count:'3',bound_username:'Guest'}
    const codes=await gm('codes',generate)
    assert.equal(codes.codes.length,3)
    assert.deepEqual((await gm('codes',generate)).codes,codes.codes)
    const issued=await gm('codes')
    assert.equal(issued.rows.length,3)
    await gm('codes',{action:'disable',id:String(issued.rows[0].id)})
    const activation=await send('Guest','user')
    const redeem={mode:'redeem',activation_request:formField(activation,'activation_request'),activation_code:issued.rows[1].code,reward_csrf:formField(activation,'reward_csrf')}
    const delivery=await Promise.all([send('Guest','user',redeem),send('Guest','user',redeem)])
    assert.equal((await row('SELECT COUNT(*) AS n FROM bra_activation_uses WHERE uid=?',guest)).n,1)
    assert.ok(delivery[0].value?.activation_request)
    const enter={mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''}
    await send('Guest','valid',enter)
    const player=await row('SELECT mhp,clbpara FROM bra_players WHERE name=? AND type=0','Guest')
    assert.equal(JSON.parse(player.clbpara).entry_boon.name,'Test')
    assert.equal(JSON.parse((await account()).boons).length,0)
    await world.store.turn(t=>t.view.write('UPDATE bra_users SET credits2=900 WHERE uid=?',guest))
    const material=(id,locale='en')=>world.catalog.render('⟦'+id+'⟧',locale)
    const formula={vnmode:'postmode',cid:String(reviewer),vsname0:material('i00579'),vsname1:'@i00600',vrname:'Amber Test Flask',
      vrk:'HH',vre:'35',vrs:'2',vrsk:'',vrck:'h'}
    const submit=()=>send('Guest','vn_postitem',formula,{},200,'test_recipemix_first')
    const [submission,repeat]=await Promise.all([submit(),submit()])
    log('submit',submission)
    assert.deepEqual(submission,repeat)
    assert.equal(await credit(),700)
    const proposed=(await reviewerCall('recipes')).rows
    assert.equal(proposed.length,1)
    const pending=proposed[0]
    assert.equal(pending.stf0,'⟦i00579⟧')
    assert.equal(pending.stf1,'⟦i00600⟧')
    assert.equal(world.catalog.render(pending.stf1,'zh-Hans'),material('i00600','zh-Hans'))
    const approve={action:'approve',stamp:pending.stamp,id:String(pending.iid)}
    await send('Guest','v1/admin/recipes',approve,{},403)
    await reviewerCall('recipes',approve)
    await reviewerCall('recipes',approve,{},409)
    const published=(await reviewerCall('recipes',null,{source:'approved'})).rows[0]
    assert.equal(published.itm,formula.vrname)
    await send('Guest','command',{mode:'command',command:'end_dialogue'})
    await world.store.turn(t=>t.view.write("UPDATE bra_players SET itm1=?,itmk1='Y',itme1=1,itms1=1,itmsk1='',"+
      "itm2=?,itmk2='Y',itme2=1,itms2=1,itmsk2='' WHERE type=0 AND name='Guest'",pending.stf0,pending.stf1))
    const lookUpSubmission=async()=>{
      const key='@r'+pending.iid
      const packet=await send('Guest','command',{mode:'command',command:'itemmain',itemcmd:'itemmix',itemindex:key})
      const ui=Object.values(packet.innerHTML??{}).join('')
      const dialog=/<dialog id="itemmix_tips"[^>]*>([\s\S]*?)<\/dialog>/.exec(ui)?.[1]
      assert.ok(dialog,'Crafting lookup dialog missing')
      return world.catalog.render(dialog,'en')
    }
    const beforeCraft=await lookUpSubmission()
    assert.ok(beforeCraft.includes(formula.vrname))
    assert.ok(beforeCraft.includes("@r"+pending.iid))
    assert.ok(beforeCraft.includes("@i00600"))
    assert.ok(!beforeCraft.includes(".value='"+formula.vrname+"'"))
    const crafted=await send('Guest','command',{mode:'itemmain',command:'itemmix',mixmask:'3'})
    const carried=await row("SELECT itm0,itm1,itm2,itm3,itm4,itm5,itm6 FROM bra_players WHERE type=0 AND name='Guest'")
    const productKey=formula.vrname+'⟬r'+pending.iid+'⟭'
    log('recipe',carried,crafted.innerHTML?.log?.slice(-158))
    assert.ok(Object.values(carried).includes(productKey))
    assert.equal(world.catalog.render(productKey,'en'),formula.vrname)
    assert.equal(world.catalog.recipe({vsname0:formula.vrname},'en',[published]).vsname0,productKey)
    await gm('accounts',{action:'suspend',ids:String(guest)})
    assert.equal((await send('Guest','v1/me')).user,null)
    await send('Guest','login',{username:'Guest',password},{},403)
    await gm('accounts',{action:'restore',ids:String(guest)})
    await login('Guest')
    await world.close()
    world=new World(settings)
    await world.open()
    await blocked()
    const restored=await gm('files',null,{file:policyFile})
    await gm('files',{action:'save',file:policyFile,revision:restored.revision,body:policy.body})
    await fromAddress('2001:db8:14::726','login',{username:'Guest',password},'en',303)
    await fromAddress('2001:db8:14::726','login',{mode:'logout'},'en',303)
    assert.equal((await gm('creations')).count,0)
    assert.equal((await gm('codes')).rows[0].enabled,0)
    const inDb=(await reviewerCall('recipes',null,{source:'approved'})).rows[0]
    assert.equal(inDb.itm,formula.vrname)
    assert.ok((await lookUpSubmission()).includes(formula.vrname))
    await reviewerCall('recipes',{source:'approved',id:String(inDb.iid),stamp:inDb.stamp,action:'withdraw'})
    assert.ok(!(await lookUpSubmission()).includes(formula.vrname))
    assert.equal((await reviewerCall('recipes',null,{source:'approved'})).rows.length,0)
    assert.equal((await reviewerCall('recipes')).rows[0].iid,inDb.iid)
    assert.match(await send('Guest','index'),/Changed on disk/)
    await world.store.turn(t=>t.view.write('UPDATE bra_users SET credits2=90000 WHERE uid=?',guest))
    const customItem={name:'Ink vial',k:'HH',e:'25',s:'1',count:'3',place:'-1'}
    const customNpc={name:'Lighthouse Keeper',level:'1',equip:{wep:{name:'Weather vane',tier:'2',k:'WP'}}}
    const submitCreation=async(kind,data)=>{
      const get={kind,mode:'post'},before=await credit()
      const edit=await send('Guest','vn_create',null,get)
      const token=formField(edit,'token')
      const quoted=await send('Guest','vn_create',{token,data,action:'quote'},get)
      assert.equal(await credit(),before)
      const form={action:'save',data,token:formField(quoted,'token')}
      await send('Guest','vn_create',form,get,303)
      const saved=await credit()
      assert.ok(saved<before)
      await send('Guest','vn_create',form,get)
      assert.equal(await credit(),saved)
      const waiting=await reviewerCall('creations',null,{kind,status:'0'})
      assert.equal(waiting.rows.length,1)
      const r=waiting.rows[0]
      assert.equal(r.spent,before-saved)
      assert.equal(r.content.name,data.name)
      assert.equal(r.creator,'Guest')
      assert.ok(r.summary.length)
      return r
    }
    const reviewedItem=await submitCreation('item',customItem)
    const originalNpc=await submitCreation('npc',customNpc)
    const approveCreation=r=>({action:'review',id:String(r.id),status:'1',stamp:r.stamp,note:'OK'})
    const rerollGet={kind:'npc',id:String(originalNpc.id)}
    const rerollView=await send('Guest','vn_create',null,rerollGet)
    await send('Guest','vn_create',{action:'reroll',slot:'wep',token:formField(rerollView,'token')},rerollGet,303)
    await reviewerCall('creations',approveCreation(originalNpc),{},409)
    const afterRoll=(await reviewerCall('creations',null,{kind:'npc',status:'0'})).rows[0]
    assert.ok(afterRoll.spent>originalNpc.spent)
    await reviewerCall('creations',approveCreation(afterRoll))
    await reviewerCall('creations',approveCreation(reviewedItem))
    await reviewerCall('creations',approveCreation(reviewedItem),{},409)
    const current=(await reviewerCall('creations',null,{kind:'npc',status:'1'}))
    assert.equal(current.rows.length,1)
    await reviewerCall('creations',{action:'quota',count:'1',revision:current.version})
    const amount=async()=>Number((await row('SELECT COUNT(*) AS n FROM bra_mapitem WHERE itm=?',customItem.name)).n)
    assert.equal(await amount(),0)
    await gm('round',{action:'state',room:'0',round,value:'0'})
    const schedule=await row('SELECT gamestate,starttime FROM bra_game WHERE groomid=0')
    assert.equal(schedule.gamestate,0)
    assert.ok(schedule.starttime>0)
    const future=(Number(schedule.starttime)-world.arena.settings.utcOffsetMinutes*60)*1000
    await world.tick(future)
    const spawn=await row('SELECT name,wep,wepk FROM bra_players WHERE type=95 AND name=?',customNpc.name)
    log('custom NPC',spawn,await amount())
    assert.equal(spawn.wep,customNpc.equip.wep.name)
    assert.equal(spawn.wepk,'WP')
    assert.equal(await amount(),3)
    await world.tick(future+2000)
    assert.equal(await amount(),3)
    assert((await gm('audit')).rows.length>=12)
    return true
  }finally{await world.close()}
}
