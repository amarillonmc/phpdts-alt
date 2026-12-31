// Play the two Bay City routes in the same round. Set up the prerequisites
// in the test database. Use command.php for the pass, battles and actual exit.
import {assertEnding} from './ending-history.mjs'
import {playSolo,inventory,token,contents} from './solo.mjs'
import {chance} from '../../packages/engine/chance.mjs'
import {randomBytes} from 'node:crypto'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const schema=JSON.parse(readFileSync('packages/storage/tables.json')).players.columns
const conf=p=>JSON.parse(p.clbpara)
const deadline=p=>conf(p).dissociation_deadline
const list=p=>contents(p).filter(v=>v[0])
const pass=token('i02254'),sand=token('i00409'),actual=token('i00410')
const carry=(item,kind='ticket')=>[item,kind,1,1,'']
const gear={p:'i03279',k:'i03280',g:'i03281',c:'i03282',d:'i03283',f:'i03284'}

export async function testDecoupling(database,log=()=>{},sandbox=false,inspect=()=>{}){
  return playSolo(database,async t=>{
    const {row,initial,advance,visit,text}=t
    // BUFFALO also uses an independent die for evasion, counters and
    // status stacks. Seeding rand alone cannot replay an instructor fight.
    let dice=825
    const cmd=(post,options={})=>t.cmd(post,{...options,
      overrides:{random_int:chance({seed:1000+(options.seed??dice++)}).random}})
    await t.world.store.turn(({view})=>view.write('UPDATE bra_game SET weather=0 WHERE groomid=0'))
    const db=fn=>t.world.store.turn(({view})=>fn(view),t.stamp)
    const update=(pid,data)=>db(view=>{
      const cols=Object.keys(data)
      assert.ok(cols.every(k=>Object.hasOwn(schema,k)&&k!=='pid'))
      view.write('UPDATE bra_players SET '+cols.map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(data),pid)
    })
    const player=pid=>row('SELECT * FROM bra_players WHERE pid=?',pid)
    const game=()=>row('SELECT * FROM bra_game WHERE groomid=0')
    const foes=type=>db(view=>view.read('SELECT * FROM bra_players WHERE pgroup=3 AND hp>0 AND type=? ORDER BY pid',type))
    const actions=[]
    const speak=(ctx,tag)=>{
      const views=['en','zh-Hans','zh-Hant'].map(lang=>text(ctx,lang))
      actions.push({tag,views,source:String(ctx.globals.log??'')})
      for(const v of views)assert.doesNotMatch(v,/[⟪⟫⟦⟧⟬⟭]/u)
      return views
    }
    const volunteers=[]
    async function newcomer(name){
      const uid=volunteers.length+2,options={uid,ip:'127.0.0.'+uid}
      let p=initial
      if(uid>2){
        await db(view=>view.write(
          'INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,?,1000,1000,?)',
          name,randomBytes(12).toString('hex'),'f','{"nicks":[0]}',options.ip))
        await visit('valid',{mode:'enter',race:'0',club:'0',gender:'f',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''},options)
        await cmd({mode:'command',command:'end_dialogue'},options)
        p=await row('SELECT * FROM bra_players WHERE name=? AND type=0',name)
      }
      assert.equal(p?.name,name)
      const person={pid:p.pid,name,options}
      volunteers.push(person)
      return person
    }
    async function board(person,kind,gentle,assist=false,done=7){
      advance(3000)
      const p=await player(person.pid)
      const meta=conf(p)
      meta.sendo={done:Array(done).fill(1),gentle:Array(gentle).fill(1)}
      if(assist)meta.wheelchair={learned:{wc_grow:1}}
      const stats=Object.fromEntries(Object.keys(gear).map(k=>['w'+k,k===kind?455:66]))
      await update(p.pid,{...inventory({1:carry(pass),2:carry(token('i00600'),'Y')}),
        ...stats,hp:10000,mhp:10000,sp:10000,msp:10000,club:0,race:'0',
        pgroup:0,pls:3,state:0,action:'',bid:0,horizon:0,clbpara:JSON.stringify(meta)})
      const ctx=await cmd({mode:'command',command:'itm1'},person.options)
      const after=await player(p.pid)
      const [en,zh,tw]=speak(ctx,'entry-'+person.name+'-'+gentle)
      log(person.name,kind,gentle,assist,after.pgroup,after.horizon,after.wep,en.slice(0,181))
      assert.doesNotMatch(en,/\p{Script=Han}/u)
      if(done<7||gentle<4){
        assert.equal(after.pgroup,0)
        assert.equal(after.itm1,pass)
        assert.match(en,/four Gentle Resolutions/)
        return
      }
      const ex=gentle===7&&!assist
      assert.equal(after.pgroup,3)
      assert.equal(after.pls,120)
      assert.equal(conf(after).dissociation_route,ex?'true':'phantom')
      assert.equal(after.horizon,ex?2:0)
      assert.equal(!!conf(after).ex_lock,ex)
      assert.equal(deadline(after),ctx.globals.now+4500)
      assert.equal(after.wep,token(gear[kind]))
      assert.deepEqual([after.wepk,after.wepe,after.weps,after.wepsk],['W'+kind.toUpperCase(),1200,kind==='g'?'60':'300','n'])
      assert.deepEqual(JSON.parse(after.weppara),{dissociation_growth:1,growth_skill:kind,growth_value:455})
      assert.deepEqual([after.arb,after.arh,after.ara,after.arf],['i02636','i02637','i02638','i02089'].map(token))
      assert.deepEqual(list(after).map(row=>[row[1],row[2],row[3]]),[
        ['HB',5000,'5'],['Y',1,'2'],...(kind==='g'?[['GB',1,'120']]:[])])
      assert.match(en,/75-minute Spacetime Anchor/)
      assert.ok(zh.includes('七十五分钟')&&tw.includes('七十五分鐘'))
      if(assist){
        assert.match(en,/Decoupling \(Sandbox\)\./)
        assert.ok(!en.includes('Standard Lock Release')&&zh.includes('伪·解离')&&tw.includes('偽·解離'))
      }
      person.anchor=deadline(after)
      person.ex=ex
    }
    const alpha=await newcomer('Alpha')
    await board(alpha,'k',3)
    await board(alpha,'k',6,false,6)
    await board(alpha,'k',7)
    for(const [name,kind,gentle,assist] of [
      ['Bravo','g',7],['Coral','p',4],['Dawn','c',5],['Echo','d',6],['Foxtrot','f',7,true]
    ])await board(await newcomer(name),kind,gentle,assist)
    assert.equal((await foes(40)).length,1)
    assert.equal((await foes(35)).length,2)
    const animals=await foes(37)
    assert.equal(animals.length,4)
    assert.equal(new Set(animals.map(p=>conf(p).er_sub)).size,4)
    assert.deepEqual(animals.map(p=>p.pls),[121,122,123,124])
    const supplies=await row('SELECT COUNT(*) AS n FROM bra_mapitem WHERE pls>=120 AND pls<=129')
    assert.equal(supplies.n,40)
    await t.restart()
    for(const {pid,anchor} of volunteers)assert.equal(deadline(await player(pid)),anchor)
    log('Ready',(await game()).gamestate,volunteers.map(p=>p.anchor))
    const setBag=(id,item)=>update(id,{itm5:item,itmk5:'Y',itme5:1,itms5:'1',itmsk5:'',itmpara5:''})
    const use=(person,index=5)=>cmd({mode:'command',command:'itm'+index},person.options)
    await setBag(alpha.pid,sand)
    const wrong=speak(await use(alpha),'wrong')[0]
    assert.match(wrong,/can’t open an exit/)
    assert.equal((await player(alpha.pid)).itm5,sand)
    await setBag(alpha.pid,actual)
    const blocked=speak(await use(alpha),'locked')[0]
    assert.match(blocked,/still standing/)
    assert.equal((await player(alpha.pid)).itm5,actual)
    // Remove only the artificial token used to check early refusals.
    await update(alpha.pid,{itm5:'',itmk5:'',itme5:0,itms5:'0',itmsk5:'',itmpara5:''})
    const bagSlot=(p,item)=>contents(p).findIndex(v=>v[0]===item)
    async function pack(hero,item){
      const p=await player(hero.pid)
      if(p.itm0===item){
        advance(2200)
        const add=await cmd({mode:'itemmain',command:'itemadd'},hero.options)
        log('pack',item,text(add).slice(-121))
      }
      const after=await player(hero.pid)
      assert.ok(bagSlot(after,item)>0,hero.name+' did not pack '+item+' '+list(after).map(v=>v[0]).join('/'))
      if(after.action==='corpse'){
        advance(2100)
        await cmd({mode:'corpse',command:'back'},hero.options)
      }
    }
    const loot=async(hero,npc)=>{
      const item=npc.itm6
      const p=await player(hero.pid)
      assert.equal(p.bid,npc.pid)
      assert.ok([token('i00429'),token('i00431'),token('i00458'),token('i00460')].includes(item))
      advance(2600)
      const found=await cmd({mode:'corpse',command:'itm6'},hero.options)
      log('loot',item,text(found).slice(0,132))
      speak(found,'take-'+item)
      await pack(hero,item)
      assert.equal((await player(npc.pid)).itm6,'')
    }
    const craft=async(hero,npcs,proof)=>{
      const p=await player(hero.pid)
      const slots=npcs.map(npc=>bagSlot(p,npc.itm6))
      assert.ok(slots.every(i=>i>0))
      const mixmask=String(slots.reduce((a,i)=>a|(1<<(i-1)),0))
      advance(3500)
      const made=await cmd({mode:'itemmain',command:'itemmix',mixmask},hero.options)
      log('craft',p.action,slots,mixmask,text(made).slice(-146))
      speak(made,'craft-'+proof)
      await pack(hero,proof)
      const after=await player(hero.pid)
      assert.equal(list(after).filter(v=>v[0]===proof).length,1)
      assert.equal(after['itmsk'+bagSlot(after,proof)],proof===actual?'Zv':'v')
      for(const npc of npcs)assert.equal(bagSlot(after,npc.itm6),-1)
    }
    const beforeClock=()=>Math.floor(t.stamp/1000)+t.world.arena.settings.utcOffsetMinutes*60
    let stageTime=alpha.anchor-4500,won=0
    const hits=[]
    let breaks=0
    // A real retreat helps restore Fighting Spirit and thins Blinding
    // Foxfire. Repeating the same low-accuracy attack can exhaust the clock.
    async function retreat(hero,foe) {
      for(let n=0;n<12;n++){
        const start=await player(hero.pid),conditions=conf(start)
        advance(6000)
        await update(hero.pid,{state:0,action:'enemy',bid:foe.pid,pls:foe.pls,pose:0,tactic:2,
          hp:250000,mhp:500000,sp:40000,msp:80000,inf:'',att:6000,def:2300,flare:0})
        const left=await cmd({mode:'revcombat',command:'back'},{...hero.options,seed:313+131*n+breaks})
        const [en,zh]=speak(left,'retreat')
        const end=await player(hero.pid),next=conf(end)
        log('retreat',n,end.hp,end.sp,end.action,en.slice(-175))
        if(!zh.includes('安全距离'))continue
        assert.match(en,/safe distance/)
        assert.ok(end.hp>0)
        assert.ok(end.hp<=end.mhp&&end.sp<=end.msp)
        if(!breaks&&n===0){
          assert.equal(end.hp,375000)
          assert.equal(end.sp,60000)
        }
        const lost=conditions.animal_debuff||{}
        const now=next.animal_debuff||{}
        for(const [k,v] of Object.entries(lost))assert.ok((now[k]??0)<=v,'Pressure increased during retreat')
        assert.ok((next.animal_spirit??100)>=(conditions.animal_spirit??100))
        breaks++
        return
      }
      throw Error('Could not retreat from '+foe.name)
    }
    async function win(foe,{hero=alpha,bonus=false}={}){
      assert.ok(foe?.pid,'Missing target')
      const first=await player(hero.pid)
      // Only shorten the fight. Keep the enemy's class, skills, weapon,
      // revival, defeat hook and room state intact.
      const key=first.wepk[1]
      const max=64
      for(let attempt=0;attempt<max;attempt++){
        advance(6000)
        await update(hero.pid,{state:0,action:'enemy',bid:foe.pid,pls:foe.pls,pose:0,tactic:2,
          hp:500000,mhp:500000,sp:80000,msp:80000,inf:'',att:6000,def:2300,flare:0})
        await update(foe.pid,{hp:1,def:0,pose:0,tactic:0})
        const encounter=await cmd({mode:'revcombat',command:key},{...hero.options,seed:3861+attempt*773+won})
        const [en,zh,tw]=speak(encounter,'battle-'+foe.type+'-'+attempt)
        const after=await player(hero.pid),other=await player(foe.pid)
        const value=deadline(after)-deadline(first)
        const flags=conf(after),enemy=conf(other)
        const state={gear:after.wep,uses:after.weps,spirit:flags.animal_spirit,debuff:flags.animal_debuff,luck:enemy.luck_charge}
        hits.push({attempt,name:foe.name,hero:hero.name,detail:en,zh,raw:actions.at(-1).source,value,state})
        log(foe.type,foe.name,attempt,value,other?.hp,after.action,en.slice(0,141),en.slice(-119))
        assert.ok(after.hp>0,foe.name+" state="+after.state+" HP="+after.hp+" "+en.slice(-1370))
        if(other.hp>0){
          if((conf(after).animal_debuff?.[2]??0)>=3){
            for(let locks=3;locks>0;locks--){
              const prior=await player(hero.pid)
              advance(2800)
              const free=await cmd({mode:'command',command:'ending_struggle'},hero.options)
              const updated=await player(hero.pid)
              const [en]=speak(free,'struggle')
              log('free',prior.sp,updated.sp,locks,conf(updated).animal_debuff?.[2],en.slice(-84))
              assert.equal(conf(updated).animal_debuff?.[2]??0,locks-1)
              assert.equal(prior.sp-updated.sp,50)
            }
          }
          if(foe.type===35&&((flags.animal_debuff?.[4]??0)>=3||(flags.animal_spirit??100)<60))
            await retreat(hero,foe)
          continue
        }
        won++
        if(bonus){
          const expected=Math.floor(Math.max(0,900-(beforeClock()-stageTime))/2)
          assert.equal(value,expected)
          assert.ok(expected>0&&en.includes(expected+' seconds')&&zh.includes('时空锚定')&&tw.includes('時空錨定'))
          for(const who of volunteers){
            if(who.ex)who.anchor+=expected
            const current=await player(who.pid)
            assert.equal(deadline(current),who.anchor)
          }
          stageTime=beforeClock()
        }
        return
      }
      throw Error('Battle did not end '+foe.name+' '+JSON.stringify(hits.at(-1)?.state)+' '+hits.at(-1)?.detail.slice(-290))
    }
    try{
      for(const type of [40,40,40,12]){
        const rows=await foes(type)
        assert.equal(rows.length,1)
        await win(rows[0],{bonus:true})
      }
      const instructors=await foes(39)
      assert.equal(instructors.length,8)
      for(const npc of instructors){
        assert.equal((await foes(41)).length,0)
        await win(npc)
      }
      const guardians=await foes(41)
      assert.equal(guardians.length,2)
      assert.ok(guardians.some(g=>g.name===token('n00091')))
      await t.restart()
      for(const who of volunteers)assert.equal(deadline(await player(who.pid)),who.anchor)
      const expiry=volunteers[1]
      // Test a separate character expiring in the presence of OMICRON.
      const cutoff=beforeClock()+5
      const old=conf(await player(expiry.pid))
      await update(expiry.pid,{clbpara:JSON.stringify({...old,dissociation_deadline:cutoff})})
      advance(4000)
      await visit('game')
      assert.ok((await player(expiry.pid)).hp>0)
      advance(1000)
      await visit('game')
      const timed=await player(expiry.pid)
      log('expiry',timed.hp,timed.state,conf(timed).dissociation_taunt)
      assert.ok(timed.hp<=0)
      assert.equal(conf(timed).dissociation_taunt,1)
      for(const npc of guardians){await win(npc);await loot(alpha,npc)}
      await craft(alpha,guardians,actual)
      assert.equal((await foes(41)).length,0)
      const phantom=volunteers[2]
      const helper=volunteers[3]
      const skills=['npc_honor_fist','npc_endurance','npc_joint_lock','npc_fighting_spirit','npc_foxfire','npc_gnaw','npc_luck_charge']
      for(const animal of animals){
        const index=conf(animal).er_sub
        if(index!==6)await win(animal,{hero:helper})
        else {
          const meet=()=>update(helper.pid,{state:0,action:'enemy',bid:animal.pid,pls:animal.pls,sp:15000,msp:15000})
          advance(5500)
          await meet()
          const resist=await cmd({mode:'revcombat',command:'C'},helper.options)
          speak(resist,'kiko-attack')
          let other=await player(animal.pid)
          log('Kiko resists',conf(other).kiko_count,other.hp)
          assert.equal(other.hp,animal.hp)
          assert.ok(conf(other).kiko_count>=4)
          let count=conf(other).kiko_count
          assert.ok(count<10)
          for(;count>=0;count--){
            advance(5500)
            await meet()
            const flee=await cmd({mode:'revcombat',command:'back'},helper.options)
            const [en]=speak(flee,'kiko-back')
            other=await player(animal.pid)
            log('Kiko',count,other.hp,en.slice(0,86))
            if(count>0)assert.equal(conf(other).kiko_count,count-1)
            else assert.equal(conf(other).kiko_wander_defeat,1)
          }
          assert.equal(other.hp,0)
          won++
        }
        for(const actor of await foes(35)){
          const powers=Object.values(conf(actor).skill)
          assert.ok(!powers.includes(skills[index]))
        }
      }
      assert.equal((await foes(37)).length,0)
      const pair=await foes(35)
      await retreat(phantom,pair[0])
      assert.equal(breaks,1)
      for(const npc of pair){await win(npc,{hero:phantom});await loot(phantom,npc)}
      await craft(phantom,pair,sand)
      assert.equal((await foes(35)).length,0)
      const choice=sandbox?phantom:alpha
      await t.restart()
      const chosen=await player(choice.pid)
      const proof=sandbox?sand:actual
      const slot=contents(chosen).findIndex(v=>v[0]===proof)
      log('exit',choice.name,chosen.action,chosen.hp,slot,chosen.pls,list(chosen).map(v=>v[0]))
      assert.equal(list(chosen).filter(v=>v[0]===proof).length,1)
      assert.ok(slot>=1&&slot<=6)
      const go=await game()
      await update(choice.pid,{action:'',bid:0})
      advance(12000)
      const finish=await use(choice,slot)
      const final=await game()
      const winner=await row("SELECT name,wmode,gid,clbpara,pass,teamPass FROM bra_winners WHERE name=?",choice.name)
      log('ended',finish.globals.url,finish.exitCode,go.gamenum,final.gamenum,final.gamestate,final.winmode,final.winner,winner?.wmode,text(finish).slice(0,164))
      const ending=sandbox?'jieli_phantom':'jieli_true'
      await assertEnding(t,{ending,final,winner,gid:go.gamenum,choice,opening:sandbox?'012567':'012610'},log)
      assert.ok(!list(await player(choice.pid)).some(v=>v[0]===proof))
      assert.equal(won,20)
      for(const entry of hits){
        assert.doesNotMatch(entry.detail,/You’s|\p{Script=Han}|You I’m up|You is|He’s back in strength/u)
      }
    }finally{
      inspect(hits)
    }
    return {pass:volunteers.length,log:actions.length,won,breaks,sandbox}
  },{name:'Alpha'})
}
