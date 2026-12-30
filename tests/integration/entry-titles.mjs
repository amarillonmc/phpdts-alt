import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {World} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'
import {keys} from '../../packages/engine/values.mjs'

const materials=['⟦i00473⟧','⟦i00492⟧','⟦i00480⟧']
const slots=Array.from({length:6},(_,i)=>'itm'+(i+1))

export async function testTitleItems(database,log=()=>{}){
  const settings=parseSettings('.',{database,bots:false,founder:'Director',secret:randomBytes(42).toString('hex')})
  let world=new World(settings)
  await world.store.open()
  try{await world.accounts.initialize(randomBytes(23).toString('hex'))}finally{await world.close()}
  world=await new World(settings).open()
  const row=(sql,...args)=>world.store.turn(({view})=>view.read(sql,...args)[0])
  try{
    const players=['Film','Basil','Gale']
    const languages=['en','zh-Hans','zh-Hant']
    const start=(await row('SELECT starttime FROM bra_game WHERE groomid=0')).starttime
    const base=1000*(start-world.arena.settings.utcOffsetMinutes*60)
    for(let i=1;i<=5;i++)await world.tick(base+i*1000)
    const page=(i,name,post,language=languages[i])=>world.store.turn(({view})=>world.arena.request(view,{
      page:name,uid:i+2,post,now:base+6000,ip:'127.0.0.'+(i+2),strict:true,skin:'classic',seed:300+i,language
    }),base+6000)
    const allItems=async i=>row('SELECT * FROM bra_players WHERE type=0 AND name=?',players[i])
    await world.store.turn(({view})=>{
      for(const [i,name] of players.entries())view.write('INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,?,1000,1000,?)',
        name,randomBytes(12).toString('hex'),'m','{"nicks":[0,90,91]}','127.0.0.'+(i+2))
    })
    const c=await page(0,'valid')
    const picked=new Set()
    let grants=0
    for(let n=0;n<16;n++)for(let id=1;id<=125;id++){
      const entry=c.f.title_reward_entry(id)
      for(const slot of [...slots,'wep','arb','arh','ara','art','arf']){
        if(!entry[slot])continue
        assert.match(entry[slot],/^(?:⟦i\d{5}⟧|【⟦s\d{5}⟧】)$/,id+'/'+slot)
        grants++
      }
      if([90,91].includes(id)){
        const active=keys(entry).filter(k=>slots.includes(k)).map(k=>entry[k])
        assert.equal(new Set(active).size,id===90?1:2)
        for(const m of active){
          assert.ok(materials.includes(m))
          picked.add(m)
        }
      }
    }
    assert.equal(picked.size,3)
    log('direct title grants',grants,'distinct draw results',picked.size)
    for(const [i,name] of players.entries()){
      const id=i===0?'90':'91'
      await page(i,'valid',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:id,motto:'',killmsg:'',lastword:''})
      await page(i,'command',{mode:'command',command:'end_dialogue'})
      const p=await allItems(i)
      assert.ok(p,name+' entry')
      const active=slots.map((s,k)=>[k+1,p[s]]).filter(([,label])=>materials.includes(label))
      assert.equal(active.length,i?2:1,JSON.stringify(slots.map(s=>p[s])))
      const missing=materials.filter(key=>!active.some(([,label])=>key===label))
      let mask=active.reduce((a,[k])=>a|(1<<(k-1)),0)
      for(const label of missing){
        const k=slots.findIndex((s,k)=>!(mask&(1<<k)))+1
        await world.store.turn(({view})=>view.write(
          `UPDATE bra_players SET itm${k}=?,itmk${k}='Y',itme${k}=1,itms${k}=1,itmsk${k}='',itmpara${k}='' WHERE pid=?`,label,p.pid))
        mask|=1<<(k-1)
      }
      const result=await page(i,'command',{mode:'itemmain',command:'itemmix',mixmask:String(mask)},languages[(i+1)%3])
      const bag=await allItems(i)
      const held=['itm0',...slots].map(k=>bag[k])
      assert.ok(held.includes('⟦i00406⟧'),JSON.stringify([held,result.output.slice(-170)]))
      assert.equal(held.filter(key=>materials.includes(key)).length,0)
      log(name,id,active.map(a=>a[1]).join(' '),'->',world.catalog.render('⟦i00406⟧',languages[i]))
    }
    return {grants,crafted:players.length}
  }finally{await world.close()}
}
