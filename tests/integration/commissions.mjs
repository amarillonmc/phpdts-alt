// Test the private Snowtrace offers from the first search to delivery. Use the
// original quest terminal to select every branch without forcing quest state.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {randomBytes} from 'node:crypto'
import {playSolo,contents,inventory,token} from './solo.mjs'
const config=name=>JSON.parse(readFileSync('resources/rules/BUFFALO/base/'+name+'_1.json','utf8'))
const {questcfg}=config('questcfg')
const items=config('questitem').questiteminfo
const label=key=>items[key].itm
const slot=(p,key)=>contents(p).findIndex(([itm])=>itm===label(key))
const meta=p=>JSON.parse(p.clbpara)
const clean=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
const reset={action:'',bid:0,state:0,pgroup:0,pls:2,inf:'',club:0,pose:0,tactic:2,hp:50000,mhp:50000,sp:20000,msp:20000}
const gear={...reset,att:6000,def:2500,wk:500,wep:token('i00588'),wepk:'WK',wepe:900,weps:'300',wepsk:'',weppara:''}
const terminal=[token('i01327'),'Y',1,'1','']
export const commissions=(database,log=()=>{})=>playSolo(database,async t=>{
  const {arrange,player,initial,advance,cmd,row,visit,restart,text}=t
  const edit=(sql,...args)=>t.world.store.turn(({view})=>view.write(sql,...args))
  const quest=async()=>meta(await player()).quest
  const active=async q=>(await quest()).active[q]
  const npc=id=>row('SELECT * FROM bra_players WHERE pid=?',id)
  const linked=async q=>npc((await active(q)).linked_npc_id)
  let calls=0
  const act=async(command,mode='command',extra={},options={})=>{
    advance(4000)
    const result=await cmd({mode,command,...extra},{seed:821+337*calls++,...options})
    const en=text(result)
    if(command!=='search'||en.includes('QUEST'))log(command,en.slice(0,98),en.length>98?en.slice(-65):'')
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const note=text(result,lang)
      assert.doesNotMatch(note,/[⟪⟫⟦⟧⟬⟭]/)
      if(lang==='en')assert.doesNotMatch(note,/\p{Script=Han}/u)
    }
    return result
  }
  const pack=async key=>{
    const p=await player()
    if(p.itm0===label(key))await act('itemadd','itemmain')
    const after=await player(),i=slot(after,key)
    assert.ok(i>0,'Missing '+key+' '+contents(after).map(([v])=>v).join('/'))
    return i
  }
  const use=async key=>act('itm'+await pack(key))
  const open=async()=>{
    await arrange({...gear,...inventory({1:terminal})})
    const popup=await act('itm1')
    const pending=(await quest()).pending
    assert.equal(pending.source,'debug')
    assert.deepEqual(Object.keys(pending.candidates),['Q1','Q2','Q3','Q4','Q5','Q6','Q7'])
    const html=t.render(String(popup.globals.gamedata.innerHTML.cmd))
    assert.ok(html.includes('questselect')&&html.includes('quest_accept'),html.slice(0,127))
    assert.doesNotMatch(clean(html),/[\p{Script=Han}⟪⟫⟦⟧]/u)
  }
  const accept=async q=>{
    await open()
    const result=await act('quest_accept','quest',{questselect:q})
    const data=await quest(),p=await player()
    assert.equal(data.active[q]?.id,q)
    assert.equal(Object.keys(data.active).length,1)
    assert.ok(!data.pending)
    assert.equal(data.cooldown.assign-data.active[q].start_time,120)
    assert.equal(p.itm0,label(questcfg[q].items.start[0]))
    assert.ok(text(result).length>5)
    await pack(questcfg[q].items.start[0])
  }
  // Equip compatible test gear, but only use the actual reward, in the slot
  // where the game put it. Check the real two-stage menu for each mod.
  const applied=[]
  const applyReward=async(q,key)=>{
    const choice={Q1:'5',Q2:'arb',Q4:'burn',Q5:'arh',Q6:'ara'}[q]
    const armor={arb:'i01727',arh:'i01728',ara:'i01730'}[choice]
    const material=q==='Q1'?{itm5:token('i01727'),itmk5:'DB',itme5:200,itms5:'60',itmsk5:'p',itmpara5:''}:{}
    const equip=armor?{[choice]:token(armor),[choice+'k']:'D'+choice[2].toUpperCase(),[choice+'e']:70,[choice+'s']:'60',[choice+'sk']:'',[choice+'para']:''}:
      q==='Q7'?{wep:token('i02139'),wepk:'WG',wepsk:'uiS'}:{}
    const id=slot(await player(),key)
    assert.ok(id>0&&(q!=='Q1'||id!==5))
    await arrange({...gear,...material,...equip})
    const activate=await act('itm'+id)
    if(choice){
      const html=t.render(String(activate.globals.gamedata.innerHTML.cmd))
      assert.ok(html.includes('name="itmp" value="'+id+'"')&&html.includes('value="xm_'+choice+'"'),html.slice(0,296))
      assert.doesNotMatch(clean(html),/[\p{Script=Han}⟪⟫⟦⟧]/u)
      await act('xm_'+choice,'item',{usemode:'xharmer_mod',itmp:String(id)})
    }
    if(q==='Q3'){
      const one=await player()
      assert.equal(one['itms'+id],'1')
      assert.equal(one.wepe,1120)
      await act('itm'+id)
    }
    const p=await player()
    const info=JSON.parse(p[(armor?choice:'wep')+'para'])
    assert.equal(p['itm'+id],'')
    if(q==='Q1')assert.deepEqual([p.wepe,+p.weps,p.hp,p.sp,p.itm5,info.x_fed],[1070,336,25000,10000,'',1])
    if(q==='Q2'||q==='Q5')assert.deepEqual([p[choice+'e'],+p[choice+'s'],info.x_liner,info.DecreaseDamagePercentage],[620,210,1,18])
    if(q==='Q3')assert.deepEqual([p.wepe,info.x_rivets,info.AddDamagePercentage],[1340,2,16])
    if(q==='Q4')assert.deepEqual([p.wepe,+p.weps,info.x_temper,info.AddDamageRaw],[1575,12,'burn',280])
    if(q==='Q6')assert.deepEqual([p.arae,+p.aras,info.x_shackle,info.IgnoreUpperBreak],[570,180,1,1])
    if(q==='Q7')assert.deepEqual([p.wepe,info.x_arc,info.AddDamageRaw],[1320,1,220])
    applied.push(q)
    if(meta(p).dialogue)await act('skip_dialogue')
  }
  const done=async(q,reason='')=>{
    const data=await quest()
    const p=await player()
    assert.equal(data.completed[q]?.reason,reason,JSON.stringify(data.active))
    assert.equal(Object.keys(data.active).length,0)
    const reward=q.toLowerCase()+'_reward'
    assert.equal(p.itm0,label(reward))
    assert.equal(+p.itms0,items[reward].itms)
    await pack(reward)
    const after=await player()
    if(meta(after).dialogue)await act('skip_dialogue')
    await applyReward(q,reward)
    return data.completed[q]
  }
  const meet=foe=>arrange({...gear,action:'enemy',bid:foe.pid,pls:foe.pls})
  const duel=async(foe,other,keep=false)=>{
    for(let i=0;i<15;i++){
      if(!keep)await edit('UPDATE bra_players SET hp=1,def=0,tactic=0,pose=0 WHERE pid=?',foe.pid)
      if(other){
        const fields={...gear,action:'enemy',bid:foe.pid,pls:foe.pls}
        await edit('UPDATE bra_players SET '+Object.keys(fields).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(fields),other.pid)
      }else await meet(foe)
      await act('K','revcombat',{},other?.options)
      const now=await npc(foe.pid)
      if(!now||now.hp<=0)return now
    }
    assert.fail('Failed to resolve battle '+foe.name)
  }

  await edit('UPDATE bra_game SET weather=0 WHERE groomid=0')
  await edit('UPDATE bra_players SET pls=8 WHERE pls=2 AND type>0')
  for(const name of ['mapitem','maptrap'])await edit('UPDATE bra_'+name+' SET pls=8 WHERE pls=2')
  await arrange({...reset,...inventory(),ss:55,lvl:6})
  let offered
  for(let n=1;n<=120;n++){
    const candidate=await act('search','command',{},{seed:124+n})
    if(n===3)log(n,text(candidate).slice(-180))
    const data=await quest()
    if(data.pending){
      assert.equal(data.pending.source,'wander')
      assert.equal(n%3,0)
      assert.deepEqual(Object.keys(data.pending.candidates),[data.pending.qid])
      offered=data.pending.qid
      break
    }
    assert.equal(data.cooldown.assign_steps,n%3)
  }
  assert.ok(offered)
  log('found',offered,calls)
  await act('quest_accept','quest',{questselect:'QD4'})
  assert.equal((await quest()).pending.qid,offered)
  await act('quest_reject','quest')
  for(let left=5;left>=0;left--){
    const data=await quest()
    assert.equal(data.cooldown.reject_steps,left)
    assert.ok(!data.pending)
    if(left)await act('search')
  }
  await open()
  await act('quest_cancel','quest')
  assert.ok(!(await quest()).pending)
  await accept('Q3')
  await arrange({att:299})
  const pre=await player()
  await use('q3_check')
  assert.ok(await active('Q3'))
  await arrange({att:300})
  await use('q3_check')
  const paid=await player()
  assert.equal(paid.money,pre.money+150)
  assert.equal(paid.exp,pre.exp+60)
  await done('Q3')

  await accept('Q2')
  await use('q2_summon')
  const guard=await linked('Q2')
  assert.equal(+meta(guard).linked_player_id,initial.pid)
  await pack('q2_guard')
  await edit('UPDATE bra_players SET hp=100 WHERE pid=?',guard.pid)
  await arrange({hp:10})
  await use('q2_guard')
  assert.equal((await npc(guard.pid)).hp,100)
  await arrange({hp:100})
  await use('q2_guard')
  assert.equal((await player()).hp,90)
  assert.equal((await npc(guard.pid)).hp,120)
  assert.equal(meta(await npc(guard.pid)).buff_level,2)
  await restart()
  const zone=await row('SELECT areanum FROM bra_game WHERE groomid=0')
  await edit('UPDATE bra_game SET areanum=1 WHERE groomid=0')
  await use('q2_guard')
  assert.equal((await active('Q2')).ready_to_claim,1)
  await use('q2_token')
  await done('Q2')
  await edit('UPDATE bra_game SET areanum=? WHERE groomid=0',zone.areanum)

  await accept('Q4')
  await use('q4_photo')
  const phantom=await linked('Q4')
  await pack('q4_flower')
  assert.equal(await duel(phantom,null,true),undefined)
  await done('Q4')
  await accept('Q5')
  await use('q5_summon')
  const experiment=await linked('Q5')
  await edit('UPDATE bra_players SET hp=201,mhp=1000 WHERE pid=?',experiment.pid)
  await use('q5_purifier')
  assert.ok(await active('Q5'))
  await edit('UPDATE bra_players SET hp=200 WHERE pid=?',experiment.pid)
  await use('q5_purifier')
  await done('Q5')
  await accept('Q6')
  for(let found=0;found<3;found++){
    const tool=await pack('q6_glasses')
    await use('q6_glasses')
    let target=await linked('Q6')
    assert.ok(target.hp>0)
    if(!found){
      await use('q6_glasses')
      assert.equal((await linked('Q6')).pid,target.pid)
      await edit('DELETE FROM bra_players WHERE pid=? AND type=93',target.pid)
      await use('q6_glasses')
      assert.notEqual((await linked('Q6')).pid,target.pid)
      target=await linked('Q6')
    }
    assert.equal(+(await player())['itms'+tool],2-found)
    assert.equal(await duel(target,null,true),undefined)
    assert.equal((await active('Q6')).progress,found+1)
    const candy=await pack('q6_candy')
    const packNow=contents(await player())
    const extra=packNow.findIndex(([id],i)=>i!==candy&&id===label('q6_candy'))
    if(extra>0)await act('itemmerge','itemmain',{merge1:String(extra),merge2:String(candy)})
    assert.equal(+(await player())['itms'+candy],found+1)
    if(!found)assert.match(text(await use('q6_candy')),/Stack Items/)
  }
  await use('q6_candy')
  await done('Q6')
  await accept('Q7')
  await use('q7_cheerstick')
  const idol=await linked('Q7')
  await meet(idol)
  for(const n of [1,2,3]){
    await act('quest_cheer','revcombat')
    if(n===3)break
    const activeShow=await active('Q7')
    assert.deepEqual([activeShow.cheer_points,activeShow.cheer_turns],[n*200,n])
    if(n===1)await restart()
  }
  assert.equal(await npc(idol.pid),undefined)
  await done('Q7','cheer_success')
  const name='Rival'
  const other={options:{uid:3,ip:'127.0.0.3',language:'zh-Hant'}}
  await edit('INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,?,1000,1000,?)',
      name,randomBytes(12).toString('hex'),'f','{"nicks":[0]}',other.options.ip)
  await visit('valid',{mode:'enter',race:'0',club:'0',gender:'f',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''},other.options)
  await act('end_dialogue','command',{},other.options)
  other.pid=(await row('SELECT pid FROM bra_players WHERE type=0 AND name=?',name)).pid
  await accept('Q1')
  await use('q1_summon')
  await duel(await linked('Q1'),other)
  assert.equal((await quest()).failed.Q1.reason,'target_killed_by_other')
  assert.ok(!(await active('Q1')))
  await accept('Q1')
  await use('q1_summon')
  await duel(await linked('Q1'))
  await done('Q1')
  await restart()
  const data=await quest()
  assert.equal(Object.keys(data.completed).length,7)
  assert.equal(new Set(applied).size,7)
  return {calls,offered,applied,complete:Object.keys(data.completed),failed:Object.keys(data.failed)}
})
