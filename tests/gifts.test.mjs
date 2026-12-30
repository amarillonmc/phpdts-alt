import {describe,it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import {Library,decodeTable} from '../packages/engine/library.mjs'
import {plain} from '../packages/engine/values.mjs'
import {ObjectIndex} from '../packages/engine/objects.mjs'

const source=JSON.parse(readFileSync('resources/rules.json','utf8')).filter(a=>/\/random\w+_\d+$/.test(a.id))
const key='BUFFALO/randomitem_1'
const full=['⟦i01758⟧','WP','60','∞','Zz']
const parse=items=>decodeTable(key,JSON.stringify({itmlow:items}),['itmlow'],new Set(['i01758']))
describe('editable draw tables',()=>{
  it('resolves every slot to an item, keeping repeated entries and ordering',()=>{
    const lib=new Library(),objects=new ObjectIndex(),ids=new Set()
    let tiers=0,slots=0
    for(const {id,keys} of source)for(const group of keys){
      tiers++
      const rows=plain(lib.table(id,group))
      for(const row of rows){
        slots++
        const ref=row[0].slice(1,-1)
        if(!objects.data.has(ref))throw Error('Missing '+ref)
        ids.add(ref)
      }
    }
    expect([source.length,tiers,slots,ids.size]).toEqual([45,180,1668,256])
  })
  it('retains identical rows as individual draws',()=>{
    expect(plain(parse([full,full]))).toEqual({itmlow:[full,full]})
  })
  it('rejects broken tables before they are published',()=>{
    for(const value of [[],[{}],[full.slice(0,4)],[[...full,'']],[['⟦i00000⟧',...full.slice(1)]],
      [['Face',...full.slice(1)]],[[full[0],'WP',60,'1','']],[[full[0],'WP','60','0','']]])
      expect(()=>parse(value)).toThrow(/gift/)
  })
})
