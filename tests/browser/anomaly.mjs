// Make a specific random stop repeatable through the original fourth argument
// of elevator_intrusion_arbiter. This gateway runs only in the test process.
import assert from 'node:assert/strict'
import {World} from '../../apps/server/world.ts'
import {put,value} from '../../packages/engine/values.mjs'
import {temporaryServer} from './server.mjs'
import {inspectRoom,liftUI} from './rooms.mjs'

export async function ruleStop({database,scratch,log,shots,executablePath}){
  let triggered=false,found=false,failure
  async function createGateway(settings){
    const world=await new World(settings).open()
    const file='gamedata/ruleset/ELEVATOR/include/elevator.events.php'
    const {modules,extensions}=world.arena.resources
    const load=modules.get(file)
    assert.ok(load)
    extensions.set(file,(ctx,scope)=>{
      const result=load(ctx,scope)
      const choose=ctx.f.elevator_intrusion_arbiter
      ctx.f.elevator_intrusion_arbiter=(state,players,at)=>{
        if(triggered||Number(value(state).floor)!==2)return false
        const seen=choose(state,players,at,'rule')
        if(seen)triggered=true
        return seen
      }
      return result
    })
    // Guarantee a pickup in the first room. Only control the result of the
    // random discovery. The real UI must still issue a separate action.
    const searchFile='include/game/search.func.php'
    const search=modules.get(searchFile)
    assert.ok(search)
    extensions.set(searchFile,(ctx,scope)=>{
      const result=search(ctx,scope)
      const discover=ctx.f.discover
      ctx.f.discover=(chance,ref,catstep=false)=>{
        const p=value(ref)
        if(found||!triggered||!p||p.name!==settings.founder||Number(p.clbpara?.elevator?.floor)!==2)
          return discover(chance,ref,catstep)
        for(const [k,v] of Object.entries({itm0:'⟦i00579⟧',itmk0:'X',itme0:1,itms0:'1',itmsk0:'',itmpara0:''}))put(p,k,v)
        found=true
        return true
      }
      return result
    })
    let ticking=false
    const timer=setInterval(async()=>{
      if(ticking||failure)return
      ticking=true
      try{await world.tick()}catch(e){failure=e}finally{ticking=false}
    },1000)
    return {
      ready:true,
      handle:request=>world.handle(request),
      close:async()=>{clearInterval(timer);await world.close()}
    }
  }
  const result=await temporaryServer({database,scratch,copyFiles:false,createGateway},info=>
    inspectRoom({...info,log,shots,executablePath,mode:'ELEVATOR',exercise:liftUI}))
  if(failure)throw failure
  assert.ok(triggered)
  assert.ok(found)
  assert.ok(result.result.dropped)
  assert.equal(result.result.choiceMade,'volunteer')
  assert.equal(result.result.floor,2)
  return result
}
