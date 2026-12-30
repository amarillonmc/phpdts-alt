// Real four-tier draw, encode/decode the room, then re-enter with a new RNG.
import assert from 'node:assert/strict'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import * as R from '../../packages/engine/values.mjs'
import {jsonStringify,readJson} from '../../packages/engine/codecs.mjs'
export function fragmentDraw(log=()=>{}){
  let saves=0,snapshot=''
  const make=(seed,gamevars)=>{
    const c=new RuleContext({modules,strict:true,seed,globals:{gamevars},constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1},
      overrides:{save_gameinfo(){saves++;snapshot=jsonStringify(c.globals.gamevars)}}})
    c.run('include/game/club21.func.php')
    return c
  }
  const first=make(923,R.record())
  first.f.item_extract_namefrag_check('⟦i00001⟧')
  assert.equal(saves,1)
  const sets=first.globals.gamevars.name_fragment_list
  const expected=R.vals(first.table('BUFFALO/base/club21cfg','name_fragment_available_num'))
  assert.deepEqual(expected,[45,30,30,20])
  assert.deepEqual(R.vals(sets).map(R.size),expected)
  const picked=R.vals(sets).flatMap(R.vals)
  assert.ok(picked.every(k=>/^⟦f\d{5}⟧$/.test(k)))
  assert.equal(snapshot,jsonStringify(first.globals.gamevars))
  const second=make(4271,readJson(snapshot))
  assert.equal(jsonStringify(R.copy(second.globals.gamevars)),snapshot)
  let hits=0,fragments=0
  for(const key of first.objects.data.keys()){
    if(!/^i\d{5}$/.test(key))continue
    const name='⟦'+key+'⟧'
    const a=first.f.item_extract_namefrag_check(name)
    const b=second.f.item_extract_namefrag_check(name)
    assert.equal(a,b,key)
    if(a){
      hits++
      for(const token of a.match(/⟦f\d{5}⟧/g)??[]){
        fragments++
        assert.ok(picked.includes(token))
      }
    }
  }
  assert.ok(fragments>=hits&&hits>100)
  assert.equal(saves,1)
  log({sizes:expected,hits,fragments,saves})
}
