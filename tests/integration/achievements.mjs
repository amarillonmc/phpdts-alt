import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {World} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'
import * as R from '../../packages/engine/values.mjs'

const {set_items}=JSON.parse(readFileSync('resources/rules/BUFFALO/setitems_1.json','utf8'))
function gear(set){
  const result={}
  for(const [slot,names] of Object.entries(set_items)){
    for(const [id,s] of Object.entries(names))if(s===set){
      result[slot]=id
      result[slot+'s']=1
      break
    }
  }
  return result
}

// Run the actual account checks, including title grants, currency and weekly progress.
// Each threshold is checked against an unmodified new account.
export async function achievementFixture(database,log=()=>{}){
  const settings=parseSettings('.',{database,founder:'Director',secret:randomBytes(42).toString('hex')})
  let world=new World(settings)
  await world.store.open()
  try{await world.accounts.initialize(randomBytes(23).toString('hex'))}
  finally{await world.close()}
  world=await new World(settings).open()
  const data=view=>view.read('SELECT credits,credits2,achrev,nicksrev FROM bra_users WHERE uid=1')[0]
  try{
    const final=await world.store.turn(({view})=>{
      const c=world.arena.request(view,{page:'user_profile',uid:1,ip:'127.0.0.1',strict:true,skin:'universal',language:'en'})
      for(const module of ['titles','wheelchair','showcase_achievement','achievement_routes','daily_bingo'])
        c.include('include/game/'+module+'.func.php',c.globals,true)
      const acct=()=>data(view)
      const ach=()=>JSON.parse(acct().achrev||'{}')
      const base=acct()
      const actor={type:0,ip:'127.0.0.1',name:'Director',validtime:900,clbpara:{}}
      const take=takedmg=>c.f.check_misc_achievement_rev(R.temp(R.from({...actor,clbpara:{achvars:{takedmg}}})))
      take(999999)
      assert.equal(ach()[205],undefined)
      assert.equal(acct().credits2,base.credits2)
      take(1000000)
      assert.equal(ach()[205].v,1000000)
      assert.equal(ach()[205].l,1)
      assert.equal(acct().credits2-base.credits2,1919)
      assert.notEqual(acct().nicksrev,base.nicksrev)
      take(1234567)
      take(1100000)
      assert.equal(ach()[205].v,1234567)
      assert.equal(acct().credits2-base.credits2,1919)
      log('205',ach()[205])
      const wear=(set,override={})=>c.f.check_misc_achievement_rev(R.temp(R.from({
        ...actor,...gear(set),...override,clbpara:{setitems:1,achvars:{}}
      })))
      wear('card')
      wear('nurse',{arhs:0})
      assert.equal(ach()[208],undefined)
      for(const [i,set] of ['nurse','jc','fan','paper','fs2'].entries()){
        wear(set)
        wear(set)
        const cur=ach()[208]
        assert.equal(cur.l,[1,1,2,2,3][i])
        assert.equal(cur.v.length,i+1)
        assert.equal(acct().credits2-base.credits2-1919,[233,233,467,467,702][i])
      }
      log('208',ach()[208])
      const kill=(rarity,validtime=900,ip='127.0.0.2')=>c.f.check_battle_achievement_rev(
        R.temp(R.from(actor)),R.from({type:0,ip,state:10,name:'Other',validtime,clbpara:{achvars:{['gacha_'+rarity]:1}}}))
      kill('ssr',900,actor.ip)
      assert.equal(ach()[69],undefined)
      kill('sr')
      assert.equal(ach()[69].l,1)
      kill('sr')
      assert.equal(ach()[69].l,1)
      kill('ssr')
      assert.equal(ach()[69].l,2)
      kill('ssr',901)
      assert.equal(ach()[69].l,2)
      kill('ssr')
      assert.equal(ach()[69].l,3)
      assert.equal(ach()[69].v,1)
      log('69',ach()[69])
      const titles=()=>JSON.parse(acct().nicksrev).nicks
      for(let i=1;i<=31;i++){
        c.f.check_mixitem_achievement_rev('Director','⟦i01555⟧')
        assert.equal(ach()[14].v,i)
        assert.equal(ach()[14].l,i>=30?3:i>=5?2:1)
        assert.equal(titles().filter(t=>t===7).length,i>=5?1:0)
        assert.equal(titles().filter(t=>t===8).length,i>=30?1:0)
      }
      log('14',ach()[14])
      return acct()
    })
    await world.close()
    world=await new World(settings).open()
    assert.deepEqual(await world.store.turn(({view})=>data(view)),final)
    return {account:'Director',verified:[14,69,205,208],restart:true}
  }finally{await world.close()}
}
