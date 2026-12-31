import {describe,it,expect} from 'vitest'
import {collections} from '../packages/engine/collections.mjs'
import * as R from '../packages/engine/values.mjs'
import {npcCaption} from '../packages/engine/combat-text.mjs'
import {event} from '../packages/engine/events.mjs'

// PHP 7.4.33, including the missing subtemplate in the historical rooms.
describe('merging the base character and its variant',()=>{
  const methods=collections({})
  for(const name of ['array_merge','array_merge_recursive','array_replace','array_replace_recursive']){
    it(name+' rejects missing or scalar arrays without a partial result',()=>{
      const f=methods[name]
      const base=R.from({type:15,name:'',sub:[{hp:9}]})
      for(const absent of [null,undefined,false,2,'']){
        expect(f(base,absent)).toBeNull()
        expect(f(absent,base)).toBeNull()
        expect(f(base,absent,R.record())).toBeNull()
      }
      const copy=f(base,R.record())
      expect(R.plain(copy)).toEqual(R.plain(base))
      R.put(copy.sub[0],'hp',3)
      expect(base.sub[0].hp).toBe(9)
      const merge=name.startsWith('array_merge')
      expect(R.plain(f(R.list([4]),R.list([1])))).toEqual(merge?[4,1]:[1])
    })
  }
  it('distinguishes scalar values inside a valid array from invalid arrays',()=>{
    const a=R.from({kind:'first',item:{one:1}})
    const b=R.from({kind:'second',item:{two:2}})
    expect(R.plain(methods.array_merge_recursive(a,b))).toEqual({kind:['first','second'],item:{one:1,two:2}})
    expect(R.plain(methods.array_replace_recursive(a,b))).toEqual({kind:'second',item:{one:1,two:2}})
    expect(R.plain(methods.array_merge(a,b))).toEqual({kind:'second',item:{two:2}})
  })
  it('uses the fallback only as a caption for a genuinely unnamed NPC',()=>{
    const person=R.from({type:'3',name:''})
    expect(npcCaption(person)).toBe(event('namelessNpc'))
    expect(person.name).toBe('')
    for(const name of ['0','Amber',event('obscured'),'⟦n00160⟧'])expect(npcCaption(R.from({type:3,name}))).toBe(name)
    expect(npcCaption(R.from({type:0,name:''}))).toBe('')
  })
})
