import {describe,it,expect} from 'vitest'
import {Projection} from '../packages/storage/projection.ts'
import {RuleDatabase} from '../packages/engine/database.mjs'
import {RuleContext} from '../packages/engine/context.mjs'
import {modules} from '../packages/rules/modules.mjs'
import * as R from '../packages/engine/values.mjs'

const oldLedger=JSON.stringify({raid:{score:3500,stored_items:[{name:"O'Brien",score:3500}]}})
const current=JSON.stringify({raid:{score:800,stored_items:[]}})
const marker=JSON.stringify({raid:{score:841,stored_items:[]},changed:true})
function attempt(prefix,change,check){
  const view=new Projection()
  const table=prefix+'players'
  const c=new RuleContext({modules,strict:true,seed:53,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'command',TEMPLATEID:1},
    overrides:{raid_sync_tasks:()=>true}})
  c.run('gamedata/ruleset/RAIDCAGEDBIRD/include/ruleset.func.php')
  let traced=0
  const db=new RuleDatabase(view,{strict:true,trace(sql){
    if(!sql.includes(' AS corpse '))return
    traced++
    if(change)view.write('UPDATE '+table+' SET '+change[0]+' WHERE pid=?',...change.slice(1))
  }})
  view.begin()
  try{
    view.ensure(table)
    const p={name:'Lyn',pid:91,pls:4,hp:470,type:0,rp:21,state:0,clbpara:current}
    db.array_insert(table,R.from(p))
    db.array_insert(table,R.from({name:'Ace',pid:43,pls:4,hp:0,type:0,state:62,clbpara:oldLedger}))
    Object.assign(c.globals,{db,tablepre:prefix,nosta:'∞',mode:'corpse',action:'corpse',bid:43,log:'',now:200})
    const read=pid=>view.read('SELECT clbpara FROM '+table+' WHERE pid=?',pid)[0].clbpara
    const finder=R.temp(R.from(p))
    const result=c.f.raid_claim_corpse_ledger(finder,43)
    expect(traced).toBe(1)
    check({result,corpse:read(43),claimant:read(91),finder:finder.value})
  }finally{view.finish(false);view.close()}
}
describe('RAID recovery ledger',()=>{
  for(const prefix of ['bra_','bra_s37_']){
    it('transfers exactly once and preserves the finder’s existing score in '+prefix,()=>{
      attempt(prefix,null,({result,corpse,claimant,finder})=>{
        expect(result).toBe(true)
        expect(JSON.parse(corpse).raid).toMatchObject({score:0,stored_items:[],ledger_claimed:1})
        expect(JSON.parse(claimant).raid).toMatchObject({score:4300,stored_items:[{name:"O'Brien",score:3500}],corpse_inherited_score:3500})
        expect(finder.rp).toBe(45)
        expect(finder.clbpara.raid.score).toBe(4300)
      })
    })
    for(const [label,change]of [
      ['modified ledger',['clbpara=?',marker,43]],
      ['modified finder',['clbpara=?',marker,91]],
      ['departed finder',['pls=?',9,91]],
      ['fallen finder',['hp=?',0,91]],
      ['extracted owner',['state=?',63,43]],
      ['revived owner',['hp=?',100,43]]
    ])it('does not partly claim after '+label+' in '+prefix,()=>{
      attempt(prefix,change,({result,corpse,claimant,finder})=>{
        expect(result).toBe(false)
        expect(corpse).toBe(label==='modified ledger'?marker:oldLedger)
        expect(claimant).toBe(label==='modified finder'?marker:current)
        expect(finder.rp).toBe(21)
        expect(finder.clbpara.raid.score).toBe(800)
      })
    })
  }
})
