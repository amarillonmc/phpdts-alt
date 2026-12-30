// Make a specific random stop repeatable through the original fourth argument
// of elevator_intrusion_arbiter. This gateway runs only in the test process.
import assert from 'node:assert/strict'
import {World} from '../../apps/server/world.ts'
import {value} from '../../packages/engine/values.mjs'
import {temporaryServer} from './server.mjs'
import {inspectRoom,liftUI} from './rooms.mjs'

export async function ruleStop({database,scratch,log,shots,executablePath}){
  let triggered=false,failure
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
  assert.equal(result.result.choiceMade,'volunteer')
  assert.equal(result.result.floor,2)
  return result
}
