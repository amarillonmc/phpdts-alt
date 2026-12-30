import fs from 'node:fs'
import {describe,it,expect} from 'vitest'
import {Catalog} from '../apps/server/catalog.ts'
import {languages} from '../apps/server/contracts.ts'

const catalog=new Catalog('.')
const modes=['BUFFALO','YELLOWKNIFE','LAIKAADVENT','RAIDCAGEDBIRD']
const table=(path:string)=>JSON.parse(fs.readFileSync('resources/rules/'+path+'.json','utf8'))
const pairs=[...Array.from('HSBMTR',kind=>['H'+kind,'P'+kind]),['🎆','P🎆']]
describe.each(modes)('suspicious supplies in %s',mode=>{
  const tips=table(mode+'/tooltip_1').tps_ik
  const types=table(mode+'/resources_1').iteminfo
  it.each(languages)('keeps the original degree of misdirection in %s',lang=>{
    const label=(s:string)=>catalog.render(s,lang)
    for(const [good,bad] of pairs as [string,string][]){
      // A shared kind label cannot reveal the result. In the description,
      // one near-homophone becomes one adjacent transposition in English.
      expect(label(types[good])).toBe(label(types[bad]))
      const a=label(tips[good].title), b=label(tips[bad].title)
      const changes=[...a].flatMap((v,i)=>v===b[i]?[]:[i])
      expect(a).toHaveLength(b.length)
      if(lang==='en'){
        expect(a+b).not.toMatch(/\p{Script=Han}/u)
        expect(changes).toHaveLength(2)
        const [i,j]=changes as [number,number]
        expect(j).toBe(i+1)
        expect(a[i]).toBe(b[j])
        expect(a[j]).toBe(b[i])
      }else expect(changes).toHaveLength(1)
    }
    expect(tips.PB2.title).toBe(tips.PB.title)
  })
})
