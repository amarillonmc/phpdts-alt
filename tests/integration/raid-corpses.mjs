// Branch from the real wipe in raid-bird, then undo each branch to run
// the next one against the same boss, players, map and ledger.
import assert from 'node:assert/strict'
import {meta} from './expedition.mjs'
import {inventory} from './solo.mjs'
import {plain} from '../../packages/engine/values.mjs'
const raid=p=>meta(p).raid
const empty={money:0,wepe:0,wep2e:0,arhs:'0',arbe:0,aras:'0',arfs:'0',arts:'0',...inventory()}
const languages=['zh-Hans','zh-Hant','en']

export async function inspectRaidCorpses(t,dead,casualty,box,log){
  const [runner,singer]=t.actors
  const {table,id}=t,site=dead.pls
  const start=[await t.player(runner),await t.player(singer)]
  const before=await t.room()
  const abort=new Error('observation complete')
  const mutations=async check=>{
    await assert.rejects(t.db(view=>{
      const update=(pid,record)=>view.write('UPDATE '+table+' SET '+Object.keys(record).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(record),pid)
      const player=pid=>view.read('SELECT * FROM '+table+' WHERE pid=?',pid)[0]
      let now=t.stamp
      const request=(who,page,options={})=>t.world.arena.request(view,{page,uid:t.uid[who],now:now+=6000,language:'en',
        skin:'universal',strict:true,seed:520,database:{strict:true},...options})
      check({view,update,player,request})
      throw abort
    }),e=>e===abort)
    assert.deepEqual(await t.room(),before)
    assert.deepEqual(await t.player(dead.name),dead)
  }
  let wipes=0,searches=0,pages=0
  for(const retainPlayer of [true,false])for(const retainNPC of [true,false]){
    await mutations(({player,request})=>{
      const ctx=request(runner,'game')
      const cfg=ctx.f.raid_get_config('boss')
      cfg.leave_player_corpses_on_wipe=retainPlayer
      cfg.leave_npc_corpses_on_wipe=retainNPC
      assert.equal(ctx.f.raid_get_config('boss').leave_player_corpses_on_wipe,retainPlayer)
      const outcome=plain(ctx.f.raid_boss_map_wipe(site))
      log('second wipe',retainPlayer,retainNPC,outcome)
      assert.deepEqual([outcome.players,outcome.npcs],[0,0])
      const human=player(dead.pid),npc=player(casualty.pid)
      assert.equal(human.pls,retainPlayer?site:254)
      assert.equal(human.itm4,retainPlayer?dead.itm4:'')
      assert.equal(raid(human).score,retainPlayer?9000:0)
      assert.equal(raid(human).stored_items.length,Number(retainPlayer))
      assert.equal(npc.pls,retainNPC?site:254)
      assert.equal(Boolean(raid(npc).stash_destroyed),!retainNPC)
      assert.equal(player(box.pid).hp,box.hp)
      assert.equal(Number(ctx.globals.deathnum),before.deathnum)
      wipes++
    })
  }
  // With no visible gear, money or items, only a nonempty ledger should
  // make the body discoverable. Test this in both normal and combo phases.
  for(const stage of [20,40])for(const kind of ['score','items','both','claimed']){
    await mutations(({view,player,update,request})=>{
      const has=kind!=='claimed'
      const ledger=meta(dead)
      ledger.raid.ledger_claimed=Number(!has)
      ledger.raid.score=kind==='score'||kind==='both'?9000:0
      if(kind==='score'||!has)ledger.raid.stored_items=[]
      const area=site===2?3:2
      view.write('UPDATE bra_game SET gamestate=? WHERE groomid=?',stage,id)
      view.write('UPDATE '+table+' SET pls=? WHERE pls=? AND pid<>?',area,site,dead.pid)
      update(dead.pid,{...empty,clbpara:JSON.stringify(ledger)})
      for(const [i,name] of [runner,singer].entries()){
        const pid=start[i].pid
        update(pid,{...empty,pls:site,bid:0,action:'',horizon:dead.horizon,sp:390,pgroup:dead.pgroup})
        // Only one candidate. Suppress map-event and trap rolls and pick
        // the encounter/search branch. No edits to the discovery filter.
        const ctx=request(name,'command',{post:{mode:'command',command:'search'},overrides:{
          'revbattle\\calc_meetman_rate':()=>100,rand:(_,max)=>max}})
        const found=player(pid)
        searches++
        log('look',stage,kind,name,ctx.globals.gamestate,found.action,found.bid,t.text(ctx).slice(-131))
        assert.equal(Number(ctx.globals.gamestate),stage)
        assert.equal(found.action,has?'corpse':'')
        if(!has)break
        assert.equal(found.bid,dead.pid)
        assert.ok(ctx.globals.cmd.includes('value="raid_claim_corpse"'),'No initial claim option '+stage+' '+kind)
        // Keep only the remains in range for the next searcher.
        update(pid,{pls:area})
      }
      if(!has)return
      for(const actor of start)update(actor.pid,{pls:site})
      for(const language of languages){
        const html=t.render(request(runner,'game',{language}).output,language)
        assert.ok(html.includes('value="raid_claim_corpse"'),'No claim option after reload '+stage+' '+kind)
        const api=request(runner,'game',{get:{is_new:'1'},language})
        const choices=JSON.parse(api.output).searchState?.findEnemy?.actionList
        const caption=choices?.find(x=>x.key==='raid_claim_corpse')?.title
        assert.ok(caption&&html.includes(t.render(caption,language)),'Ledger not available in client '+language)
        pages+=2
      }
      for(const [i,name] of [runner,singer].entries()){
        const received=request(name,'command',{post:{mode:'corpse',command:'raid_claim_corpse'}})
        const actor=player(start[i].pid)
        log('claim',kind,name,raid(actor).score,t.text(received).slice(-155))
        assert.equal(raid(actor).score,i?0:ledger.raid.score)
        assert.equal(raid(actor).stored_items.length,i?0:ledger.raid.stored_items.length)
        assert.equal(raid(player(dead.pid)).ledger_claimed,1)
      }
    })
  }
  return {wipes,searches,pages}
}
