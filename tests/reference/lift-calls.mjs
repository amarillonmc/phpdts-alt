import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import path from 'node:path'
import {RuleContext} from '../../packages/engine/context.mjs'
import * as R from '../../packages/engine/values.mjs'
import {modules} from '../../packages/rules/modules.mjs'

const input=[]
for(const floor of [-8,-3,1,7])for(const busy of [false,true])for(let n=0;n<16;n++)input.push([floor,busy,n])
const php=spawnSync(process.env.DTS_PHP??'php',['-d','short_open_tag=1',path.resolve('tests/reference/lift-calls.php')],
  {cwd:'.work/base',input:JSON.stringify(input),encoding:'utf8'})
if(php.error)throw php.error
assert.equal(php.status,0,php.stderr)
assert.equal(php.stderr,'')
const expected=php.stdout.trim().split('\n').map(line=>JSON.parse(line))
assert.equal(expected.length,input.length)
const c=new RuleContext({modules,strict:true,seed:1,budget:4000000,
  constants:{IN_GAME:true,CURSCRIPT:'command',GAME_ROOT:'/'}})
c.run('include/game/elevator.func.php')
c.run('gamedata/ruleset/ELEVATOR/include/elevator.actions.php')
const f=c.f
let recovered=0
for(const [i,[floor,busy,offset]] of input.entries()){
  const e=R.temp(f.elevator_room(1000))
  e.value.floor=floor
  const players=R.temp(R.record())
  for(const pid of [1,2])R.put(players.value,pid,R.dict(['pid',pid,'pls',f.elevator_pls(floor),'type',0,
    'clbpara',R.dict(['elevator',f.elevator_player_state(floor,1000)])]))
  f.elevator_action(e,R.child(players,1),'elevator_call',R.record(),1000)
  f.elevator_tick(e,players,1000)
  if(busy)f.elevator_request(e,floor>0?floor-2:floor+2,'cabin',1,1000)
  f.elevator_tick(e,players,1000+offset)
  f.elevator_action(e,R.child(players,2),'elevator_call',R.record(),1000+offset)
  f.elevator_tick(e,players,1000+offset)
  const checks=[]
  for(const at of [1000+offset,1029,1060]){
    f.elevator_tick(e,players,at)
    const s=players.value[2].clbpara.elevator
    checks.push([e.value.state,e.value.floor,R.keys(e.value.route).length,R.keys(e.value.reqs).length,
      s.in,!!s.board_req,s.rides,s.protected,s.budget])
  }
  const ref=expected[i],tag=JSON.stringify(input[i])
  if(!busy&&offset>=8&&offset<13){
    // PHP accepts the call, then clears the old stop and leaves the
    // passenger in protected wait with no route and nobody on the way.
    assert.deepEqual(ref[2].slice(0,8),['idle',floor,0,0,false,true,0,true],tag)
    assert.equal(checks[0][3],1,tag+' missing stop during door close')
    assert.deepEqual(checks[2].slice(0,8),['idle',floor,0,0,true,false,1,true],tag)
    recovered++
  }else assert.deepEqual(checks,ref,tag)
}
assert.equal(recovered,20)
console.log({timelines:input.length,matching:input.length-recovered,recovered})
