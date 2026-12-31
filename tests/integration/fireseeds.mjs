import assert from 'node:assert/strict'
import {playSolo,inventory,token} from './solo.mjs'
import {readFileSync} from 'node:fs'

const cfg=JSON.parse(readFileSync('resources/rules/BUFFALO/club22cfg.json','utf8'))
const slots=p=>JSON.parse(p.clbpara).skillpara.c22_ember.slots
const pets=p=>JSON.parse(p.clbpara).fireseed
const item=(id,kind,e,s,special='')=>[token(id),kind,e,String(s),special,'']
const idle={action:'',bid:0,state:0}
const firework=item('i00400','A',50,50,'H')
const trap=item('i00567','TN',40,1)
export function testFireseeds(database,log=()=>{}){
  return playSolo(database,async t=>{
    const {initial,cmd,text,arrange,player,advance,restart,row}=t
    const action=async(form,seed=518)=>{
      advance(4500)
      const ctx=await cmd({mode:'command',...form},{seed})
      const p=await player()
      const en=text(ctx)
      log(form.sp_cmd||form.command,p.club,p.lvl,en.slice(0,177))
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const line=text(ctx,lang)
        assert.doesNotMatch(line,/[⟪⟦⟬]/)
        if(lang==='en')assert.doesNotMatch(line,/[\p{Script=Han}」]/u)
      }
      return {p,ctx,en}
    }
    const meta=JSON.parse(initial.clbpara)
    meta.skill=['c22_ember']
    meta.skillpara={c22_ember:{slots:{}}}
    await arrange({...idle,club:22,clbpara:JSON.stringify(meta),lvl:1,exp:0,skillpoint:1,pls:2,...inventory()})
    const write=(slot,type)=>action({mode:'revskpts',command:'upgskill_c22_ember',c22_slot:String(slot),
      c22_act:type?'plant':'harvest',c22_seed:type||''})
    const blocked=await write(3,'love')
    assert.equal(blocked.p.skillpoint,1)
    assert.match(blocked.en,/5/)
    const short=await write(1,'hope')
    assert.equal(short.p.skillpoint,1)
    assert.match(short.en,/2/)
    await arrange({skillpoint:4})
    assert.equal((await write(1,'hope')).p.skillpoint,2)
    assert.equal((await write(2,'refrain')).p.skillpoint,1)
    assert.equal(slots((await write(1)).p)[1].rem,6)
    assert.equal(slots((await write(2,'love')).p)[2].type,'refrain')
    // At level one the threshold for gaining 6 levels in one action is
    // (2*1+1 + 2*5)*9 = 117 XP. A regular mine gives exactly the last point.
    await arrange({exp:116,...inventory({1:trap})})
    const level=await action({command:'itm1'})
    assert.equal(level.p.lvl,7)
    assert.equal(slots(level.p)[1].rem,0)
    assert.equal(slots(level.p)[2].rem,0)
    assert.match(level.en,/page 1.*page 2/)
    await restart()
    const packed=inventory(Object.fromEntries(Array.from({length:6},(_,i)=>[i+1,trap])))
    await arrange(packed)
    const full=(await write(1)).p
    assert.equal(slots(full)[1].rem,0)
    assert.equal(full.mhp,level.p.mhp)
    await arrange(inventory())
    const harvest=await write(1)
    assert.equal(harvest.p.itm1,firework[0])
    assert.equal(harvest.p.itms1,'50')
    for(const [key,n] of Object.entries({mhp:15,msp:25,wp:8,wk:8,wg:8,wc:8,wd:8,wf:8,mss:20,ss:20})){
      assert.equal(harvest.p[key],full[key]+n,key)
    }
    assert.equal(slots((await write(1)).p)[1],undefined)
    assert.equal((await write(2)).p.itm2,token('i00001'))
    assert.equal((await restart()).itm1,firework[0])

    // Remaining four slots unlock at 5, 9, 13 and 17. Check the exact
    // boundaries rather than granting six already-mature pages.
    for(const [slot,lvl] of [[3,5],[4,9],[5,13],[6,17]]){
      const type=['love','compassion','obsession','hope'][slot-3]
      await arrange({lvl:lvl-1,skillpoint:8})
      const locked=await write(slot,type)
      assert.equal(locked.p.skillpoint,8)
      await arrange({lvl})
      const planted=await write(slot,type)
      assert.equal(planted.p.skillpoint,8-cfg.fireseed_ember_types[type].cost)
      assert.equal(slots(planted.p)[slot].rem,cfg.fireseed_ember_types[type].levels)
    }
    await arrange({exp:404,...inventory({1:trap})})
    const lvl23=await action({command:'itm1'})
    assert.equal(lvl23.p.lvl,23)
    assert.equal(slots(lvl23.p)[6].rem,0)
    await arrange(inventory({0:trap}))
    const love=(await write(3)).p
    assert.equal(love.wp,lvl23.p.wp+8)
    const mercy=(await write(4)).p
    assert.equal(mercy.mhp,love.mhp+15)
    const will=(await write(5)).p
    assert.equal(will.att,mercy.att+10)
    assert.equal(will.def,mercy.def+15)
    assert.equal(will.itm3,token('i00312'))
    // The HP and Song Energy bars can have been permanently forfeited.
    const sealed={...JSON.parse(will.clbpara),kimi_no_hp:1,kimi_no_ss:1}
    await arrange({clbpara:JSON.stringify(sealed)})
    const protectedBars=(await write(6)).p
    assert.equal(protectedBars.mhp,will.mhp)
    assert.equal(protectedBars.mss,will.mss)
    assert.equal(protectedBars.msp,will.msp+25)
    assert.equal(protectedBars.itm0,trap[0])
    assert.equal(protectedBars.itm4,firework[0])
    const unsealed=JSON.parse(protectedBars.clbpara)
    delete unsealed.kimi_no_hp
    delete unsealed.kimi_no_ss
    await arrange({clbpara:JSON.stringify(unsealed),...inventory()})

    const corpses=await t.world.store.turn(({view})=>{
      const list=view.read('SELECT pid FROM bra_players WHERE type=92 AND hp>0 ORDER BY pid LIMIT 4')
      for(const {pid} of list)view.write("UPDATE bra_players SET hp=0,sp=0,pls=2,clbpara='{}' WHERE pid=?",pid)
      return list.map(r=>r.pid)
    })
    const follower=pid=>row('SELECT * FROM bra_players WHERE pid=?',pid)
    for(const bid of corpses){
      await arrange({action:'corpse',bid,pls:2})
      const revive=await action({mode:'corpse',command:'fireseed_recruit'})
      assert.equal(pets(revive.p)[bid].level,1)
      const unit=await follower(bid)
      assert.equal(unit.hp,unit.mhp)
      assert.equal(Number(JSON.parse(unit.clbpara).owner),initial.pid)
    }
    await arrange({...idle,...inventory({1:firework,2:item('i01627','A',1,3)})})
    const special=(sp_cmd,extra)=>action({command:'special',sp_cmd:'sp_fireseed_'+sp_cmd,...extra})
    const enhance=(pid,slot)=>special('enhance',{enhance_fireseed_id:String(pid),enhance_item:String(slot)})
    const [seeker,drainer,followerId,hidden]=corpses
    const base=await follower(seeker)
    await enhance(seeker,1)
    const eight=await follower(seeker)
    for(const key of ['hp','mhp','sp','msp','att','def','wepe','arbe'])assert.equal(eight[key],base[key]*8,key)
    assert.equal((await enhance(seeker,1)).p.itms1,'49')
    assert.equal((await enhance(seeker,2)).p.itms2,'2')
    assert.equal((await enhance(seeker,1)).p.itms1,'49')
    assert.equal((await follower(seeker)).hp,base.hp*32)
    await enhance(drainer,2)
    const deploy=(pid,mode,pls)=>special('deploy',{fireseed_id:String(pid),deploy_mode:String(mode),deploy_pls:String(pls)})
    const poses=[1,3,2,4]
    for(const [mode,id,place] of [[1,seeker,3],[2,drainer,4],[0,followerId,2],[3,hidden,5]]){
      const res=await deploy(id,mode,place)
      assert.equal(Number(pets(res.p)[id].mode),mode)
      assert.equal((await follower(id)).pose,poses[mode])
    }
    const saved=await restart()
    assert.equal(pets(saved)[drainer].level,32)
    assert.equal((await follower(drainer)).pls,4)
    const marker=JSON.stringify({basket:"Fin's box",list:[1,3]})
    const enemies=await t.world.store.turn(({view})=>{
      const list=view.read('SELECT pid FROM bra_players WHERE type>0 AND type<>92 AND hp>0 ORDER BY pid LIMIT 2')
      assert.equal(list.length,2)
      // A single eligible item at Snowtown makes the draw deterministic.
      view.write('UPDATE bra_mapitem SET pls=7 WHERE pls=3')
      view.write("INSERT INTO bra_mapitem(itm,itmk,itme,itms,itmsk,itmpara,pls) VALUES(?,'HB',25,'2','',?,3)",token('i00947'),marker)
      for(const [i,npc] of list.entries())view.write('UPDATE bra_players SET hp=37,def=?,pls=4 WHERE pid=?',10000+i,npc.pid)
      return list.map(r=>r.pid)
    })
    await arrange({...idle,pls:2,sp:500,msp:500,inf:'',...inventory()})
    const move=await action({command:'move',moveto:'6'})
    assert.equal(Number(move.p.pls),6)
    assert.equal((await follower(followerId)).pls,6)
    assert.equal((await follower(hidden)).pls,5)
    assert.equal((await follower(seeker)).pls,3)
    assert.equal((await follower(enemies[0])).hp,1)
    assert.equal((await follower(enemies[1])).hp,37)
    const pool=pets(await restart())[seeker].items
    assert.equal(pool[0].itm,token('i00947'))
    assert.equal(pool[0].itmpara,marker)
    assert.equal((await row('SELECT COUNT(*) AS n FROM bra_mapitem WHERE pls=3')).n,0)
    const take=()=>special('getitem',{fireseed_item_id:String(seeker),item_id:'0'})
    await arrange({...idle,...inventory()})
    const receive=await take()
    assert.equal(receive.p.itm0,pool[0].itm)
    assert.equal(receive.p.itms0,'2')
    assert.deepEqual(JSON.parse(receive.p.itmpara0),JSON.parse(marker))
    assert.equal(Object.keys(pets(receive.p)[seeker].items).length,0)
    await t.world.store.turn(({view})=>view.write(
      "INSERT INTO bra_mapitem(itm,itmk,itme,itms,itmsk,itmpara,pls) VALUES(?,'HB',25,'2','',?,3)",token('i00947'),marker))
    await arrange({...idle,...inventory()})
    const explore=await action({command:'search'})
    assert.equal(pets(explore.p)[seeker].items[0].itmpara,marker)
    await arrange({...idle,...inventory({0:trap})})
    const handsFull=await take()
    assert.equal(handsFull.p.itm0,trap[0])
    // The global hands-full guard precedes sp_fireseed_getitem in BUFFALO.
    // Its later ground-drop fallback is not reached for an occupied slot 0.
    assert.equal(pets(handsFull.p)[seeker].items[0].itmpara,marker)
    assert.match(handsFull.en,/hands are full/i)
    const number=async()=>(await row('SELECT COUNT(*) AS n FROM bra_mapitem WHERE pls=6 AND itmpara=?',marker)).n
    assert.equal(await number(),0)
    await restart()
    assert.equal((await action({mode:'itemmain',command:'dropitm0'})).p.itm0,'')
    const retry=await take()
    assert.equal(retry.p.itm0,pool[0].itm)
    assert.equal(Object.keys(pets(retry.p)[seeker].items).length,0)
    await action({mode:'itemmain',command:'dropitm0'})
    assert.equal(await number(),1)
    await restart()
    const repeat=await take()
    assert.equal(repeat.p.itm0,'')
    assert.equal(await number(),1)
    return {corpses,levels:[level.p.lvl,lvl23.p.lvl],types:Object.keys(cfg.fireseed_ember_types),taken:2}
  })
}
