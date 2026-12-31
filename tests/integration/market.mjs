// Real stock, actual selection forms, separate accounts. Only the player
// loadouts, zone counter and location are changed in the fixture.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {contents,inventory,token} from './solo.mjs'
const plain=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
const carry=(p,item)=>contents(p).filter(([id])=>id===item).reduce((n,x)=>n+Number(x[3]),0)
export const market=(database,log=()=>{})=>players(database,async t=>{
  const {users:[buyer,rival,dice],row,cmd,enter,restart,player}=t
  const turn=fn=>t.world.store.turn(({view})=>fn(view))
  const edit=(sql,...args)=>turn(view=>view.write(sql,...args))
  const stock=sid=>row('SELECT * FROM bra_shopitem WHERE sid=?',sid)
  const history=()=>row("SELECT COUNT(*) AS n FROM bra_newsinfo WHERE news='itembuy'")
  const ready=(name,data)=>edit('UPDATE bra_players SET '+Object.keys(data).map(k=>k+'=?').join(',')+
      ' WHERE name=? AND type=0',...Object.values(data),name)
  const initial={}
  for(const name of t.users){
    await enter(name)
    initial[name]=await player(name)
  }
  const shopFixture=async(name,{cash=90000,club=0,where=14,group=0,boon=false}={})=>{
    const params=JSON.parse(initial[name].clbpara)
    if(boon)params.entry_boon_perk='shop_discount_85'
    if(group===3)params.dissociation_deadline=4102444800
    await ready(name,{...inventory(),money:cash,pls:where,pgroup:group,state:0,club,inf:'',action:'',bid:0,clbpara:JSON.stringify(params)})
  }
  const all=await turn(view=>view.read('SELECT * FROM bra_shopitem ORDER BY sid'))
  assert.equal(all.length,249)
  const {areanum}=await row('SELECT areanum FROM bra_game WHERE groomid=0')
  await edit('UPDATE bra_game SET areanum=0 WHERE groomid=0')
  let purchases=0,refused=0,displayed=0
  const logs=(packet,language)=>{
    const text=plain(packet.innerHTML.log)
    if(language==='en')assert.doesNotMatch(text,/\p{Script=Han}/u)
    assert.doesNotMatch(text,/[⟦⟧⟪⟫⟬⟭]/)
    return text
  }
  const lists=async(name,kind,language='en')=>{
    const packet=await cmd(name,'shop'+kind,{mode:'special'},{language})
    const html=packet.innerHTML.cmd
    const text=plain(html)
    if(language==='en')assert.doesNotMatch(text,/\p{Script=Han}/u)
    assert.doesNotMatch(text,/[⟦⟧⟪⟫⟬⟭]/)
    assert.ok(html.includes('name="shoptype" value="'+kind+'"'),text.slice(0,272))
    const rows=html.split('class="shoprow"').slice(1)
    displayed+=rows.length
    log('catalog',kind,language,rows.length,plain(rows[0]).slice(0,114),logs(packet,language).slice(-65))
    return rows
  }
  const purchase=(name,s,amount,options={},kind=s.kind)=>cmd(name,String(s.sid),{mode:'shop',shoptype:String(kind),buynum:String(amount)},options)
  const reject=async(name,s,n,kind=s.kind)=>{
    const before=await player(name),qty=(await stock(s.sid)).num,events=await history()
    const result=await purchase(name,s,n,{},kind)
    const p=await player(name)
    log('reject',s.sid,n,logs(result,'en').slice(-98))
    assert.equal(p.money,before.money)
    assert.deepEqual(contents(p),contents(before))
    assert.equal((await stock(s.sid)).num,qty)
    assert.deepEqual(await history(),events)
    refused++
  }
  const success=async(name,s,n,price,language='en',twice=false)=>{
    const before=await player(name),qty=(await stock(s.sid)).num,events=await history()
    const buy=()=>purchase(name,s,n,{language,nonce:twice?'repeated_order_0001':undefined})
    const result=await buy()
    if(twice){
      await restart()
      assert.deepEqual(await buy(),result)
    }
    const p=await player(name)
    const message=logs(result,language)
    log('buy',s.sid,n,price,p.money,message.slice(-95))
    assert.equal(p.money,before.money-n*price,message)
    assert.equal((await stock(s.sid)).num,qty-n)
    assert.equal(carry(p,s.item),carry(before,s.item)+Number(s.itms)*n)
    assert.equal((await history()).n,events.n+1)
    purchases++
  }
  await shopFixture(buyer)
  const first=[]
  for(let kind=1;kind<=20;kind++){
    const products=all.filter(s=>s.kind===kind&&s.area===0&&s.price>0&&s.num>0)
    const rows=await lists(buyer,kind)
    assert.equal(rows.length,products.length)
    for(const [i,s]of products.entries()){
      const html=rows[i],text=plain(html)
      assert.ok(html.includes("value='"+s.sid+"'"),'Wrong SKU '+s.sid)
      assert.ok(text.includes(t.world.catalog.render(s.item,'en')),text)
      assert.ok(text.includes('Unit price '+s.price)&&text.includes(s.num+' in stock'),text)
      assert.ok(text.includes('Effect '+s.itme+' · Durability '+s.itms.trim()),text)
      if(s.itmk==='ticket')assert.ok(text.includes('Ticket'),text)
      assert.equal(html.includes('id="buynum'+s.sid+'"'),[1,2,6,7,8,10,11,12,20].includes(kind))
    }
    if(products.length)first.push(products[0])
  }
  const water=all.find(s=>s.kind===1&&s.item===token('i01930'))
  const future=all.find(s=>s.kind===1&&s.area===1)
  const armor=all.find(s=>s.kind===9&&s.area===0&&s.num>=2)
  const city=all.find(s=>s.kind===30&&s.area===0)
  assert.equal(water.price,13)
  await reject(buyer,water,0)
  await reject(buyer,water,-2)
  await reject(buyer,water,water.num+1)
  await reject(buyer,armor,2)
  await reject(buyer,future,1)
  await reject(buyer,city,1)
  await shopFixture(buyer,{cash:12})
  await reject(buyer,water,1)
  await shopFixture(buyer,{where:2})
  await reject(buyer,water,1)
  await shopFixture(buyer,{cash:39})
  await success(buyer,water,3,13,'en',true)
  await shopFixture(buyer,{cash:100,club:11})
  await success(buyer,water,2,10,'zh-Hans')
  await shopFixture(buyer,{cash:100,club:11,boon:true})
  await success(buyer,water,2,9,'zh-Hant')
  await shopFixture(buyer,{cash:100,boon:true})
  await success(buyer,water,1,12)
  await shopFixture(dice,{club:24})
  await reject(dice,water,1)
  const offers=await lists(dice,1)
  const roll=JSON.parse((await player(dice)).clbpara)
  const price=Math.max(1,Math.ceil(water.price*roll.c24_shopmult))
  assert.equal(roll.c24_shopkind,1)
  assert.ok(plain(offers.find(html=>html.includes("value='"+water.sid+"'"))).includes('Unit price '+price))
  await reject(dice,water,1,2)
  await restart()
  await success(dice,water,1,price)

  await shopFixture(buyer)
  await edit('UPDATE bra_game SET areanum=4 WHERE groomid=0')
  await success(buyer,future,1,future.price)
  await edit('UPDATE bra_game SET areanum=? WHERE groomid=0',areanum)
  for(const spot of [120,126]){
    await shopFixture(buyer,{where:spot,group:3})
    await reject(buyer,water,1)
    const rows=await lists(buyer,30)
    assert.ok(rows.some(html=>html.includes("value='"+city.sid+"'")))
    await success(buyer,city,1,city.price)
  }
  await shopFixture(buyer,{where:121,group:3})
  await reject(buyer,city,1)

  // Two players order the final item concurrently. Only one can be charged.
  const limited=all.find(s=>s.kind===17&&s.area===0&&s.num===1)
  for(const name of [buyer,rival])await shopFixture(name,{cash:1000})
  const base=(await history()).n
  const results=await Promise.all([purchase(buyer,limited,1),purchase(rival,limited,1)])
  log('race',results.map(r=>logs(r,'en').slice(-116)))
  await restart()
  const records=await Promise.all([player(buyer),player(rival)])
  assert.equal((await stock(limited.sid)).num,0)
  assert.equal((await history()).n,base+1)
  assert.deepEqual(records.map(p=>p.money).sort((a,b)=>a-b),[1000-limited.price,1000])
  for(const p of records)assert.equal(carry(p,limited.item),p.money<1000?Number(limited.itms):0)
  await reject(rival,limited,1)
  const after=await lists(buyer,17,'zh-Hant')
  assert.ok(after.every(html=>!html.includes("value='"+limited.sid+"'")))
  return {catalogues:first.length,displayed,purchases:purchases+1,refused:refused+1,lastUnit:limited.sid}
})
