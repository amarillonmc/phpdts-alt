import {describe,expect,it} from 'vitest'
import {at,from,bool,lookup} from '../packages/engine/values.mjs'
import {champion,victoryLabel} from '../packages/engine/champions.mjs'

describe('optional fields on string values',()=>{
  it('distinguishes a serialized class state from the decoded map',()=>{
    const s='{"ending_wheelchair":1}'
    expect(at(s,0)).toBe('{')
    expect(lookup(s,'ending_wheelchair')).toBeNull()
    expect(lookup(s,'ending_wheelchair',true)).toBeNull()
    expect(lookup(from(JSON.parse(s)),'ending_wheelchair')).toBe(1)
  })
  it('preserves string offset and fallback behavior recorded from the baseline',()=>{
    for(const [key,isset,empty,coalesced] of [
      ['a',false,true,'M'],['0a',false,true,'a'],['01',true,false,'b'],['-1',true,true,'0'],
      ['1.5',false,true,'M'],['+1',true,false,'b'],[' 1',true,false,'b'],['1 ',false,true,'b'],
      ['1e2',false,true,'M'],[true,true,false,'b'],[null,true,false,'a'],[false,true,false,'a'],
      [1.8,true,false,'b'],['',false,true,'M'],[8,false,true,'M'],['2e-2',false,true,'M'],
      ['2foo',false,true,'c'],['0x2',false,true,'a'],[',1',false,true,'M'],['2.',false,true,'M'],
      ['2. ',false,true,'M'],['.1',false,true,'M'],['\v2',true,false,'c'],['\n2',true,false,'c'],
      ['2e',false,true,'c'],['2a2',false,true,'c'],[from([]),false,true,'a'],[from([1]),false,true,'b']
    ]){
      const value=lookup('abc0',key)
      expect(value!=null).toBe(isset)
      expect(!bool(value)).toBe(empty)
      expect(lookup('abc0',key,true)??'M').toBe(coalesced)
    }
  })
})

describe('public champion snapshots',()=>{
  it('allows a route for its own ending only and excludes private state',()=>{
    const hero={name:'Guest#AI1',wmode:'7',pass:'player',teamPass:'secret',clbpara:'private',ip:'127.0.0.1'}
    const snapshot=champion(3,'Guest',hero,{ending_subroute:'jieli_true'})
    expect(snapshot.name).toBe('Guest')
    for(const key of ['pass','teamPass','ip'])expect(Object.hasOwn(snapshot,key)).toBe(false)
    expect(JSON.parse(snapshot.clbpara)).toEqual({ending_subroute:'jieli_true'})
    expect(victoryLabel('generic',7,snapshot.clbpara)).toBe('⟪u00510⟫')
    expect(victoryLabel('generic',3,snapshot.clbpara)).toBe('generic')
    for(const raw of ['','not json','null','{}','{"ending_subroute":"unapproved"}'])
      expect(victoryLabel('generic',7,raw)).toBe('generic')
    expect(champion(3,'Guest',hero,{ending_subroute:'jiejin_Zv'}).clbpara).toBeUndefined()
  })
})
