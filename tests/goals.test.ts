import fs from 'node:fs'
import {describe,it,expect} from 'vitest'
import {Catalog} from '../apps/server/catalog.ts'
import {languages} from '../apps/server/contracts.ts'
import {attachGoals} from '../apps/server/goals.ts'

const raw:Record<string,string>=JSON.parse(fs.readFileSync('tools/port/goals.json','utf8'))
const ui:Record<string,string[]>=JSON.parse(fs.readFileSync('resources/ui/goals.json','utf8'))
const {ach_list:assets}=JSON.parse(fs.readFileSync('resources/rules/BUFFALO/achievement_1.json','utf8'))
const history=JSON.parse(fs.readFileSync('resources/rules/LAIKAADVENT/achievement_1.json','utf8')).ach_list
const source=(id:string):string=>(id.startsWith('h')?history:assets)[Number(id.slice(1,4))].desc[Number(id.slice(5))]
const catalog=new Catalog('.')
const counts=(text:string)=>text.replaceAll(',','').match(/\d+/g)?.map(Number).sort((a,b)=>a-b)??[]
const tags=(text:string)=>text.match(/<[^>]+>/g)?.map(t=>t.replace(/tooltip="[^"]+"/g,'tooltip=""'))
describe('Formatted achievement goals',()=>{
  it('covers each stage of the baseline and does not lose the old tags or wording',()=>{
    expect(Object.keys(raw)).toHaveLength(70)
    expect(Object.keys(ui)).toEqual(Object.keys(raw))
    for(const [id,cn] of Object.entries(raw)){
      const text=source(id)
      expect(text,id).toContain((id.startsWith('h')?'⟪h':'⟪g')+id.slice(1,4)+id.slice(5)+'0⟫')
      expect(catalog.render(text,'zh-Hans'),id).toBe(cn)
      for(const lang of languages){
        const value=catalog.render(text,lang)
        expect(value,id).not.toMatch(/[⟦⟧⟪⟫{}]/u)
        expect(tags(value),id).toEqual(tags(cn))
        if(lang==='en'){
          expect(value,id).not.toMatch(/\p{Script=Han}/u)
          // English spells out “one” or “once” in some first-stage goals.
          expect(counts(value.replace(/\b(?:one|once|single(?= hit| use))\b/g,'1')),id).toEqual(counts(cn.replace('一次','1次')))
        }else expect(counts(value),id).toEqual(counts(cn))
      }
    }
  })
  it('preserves the source wording of goals reused in each historical mode',()=>{
    for(const [mode,count] of [['LAIKAADVENT',61],['YELLOWKNIFE',61],['RAIDCAGEDBIRD',63]] as const){
      const data=JSON.parse(fs.readFileSync('resources/rules/'+mode+'/achievement_1.json','utf8')).ach_list
      let total=0
      for(const [id,cn] of Object.entries(raw)){
        const value=data[Number(id.slice(1,4))]?.desc[Number(id.slice(5))]
        if(value?.includes(id.startsWith('h')?'⟪h':'⟪g')){
          expect(catalog.render(value,'zh-Hans'),mode+id).toBe(cn)
          total++
        }
      }
      expect(total,mode).toBe(count)
    }
  })
  it('makes every item and song reference follow the active language pack',()=>{
    const shapes=languages.map(lang=>structuredClone(catalog.labels[lang]))
    for(const shape of shapes){
      shape.i01152='Portable terminal'
      shape.s00003='Renamed song'
    }
    attachGoals(ui,shapes)
    for(const shape of shapes){
      expect(shape.g06501).toBe('Portable terminal')
      expect(shape.g50602).toContain('Renamed song')
    }
  })
  it('rejects altered markup, missing tags or missing references',()=>{
    for(const bad of ['{end}X{hi}','<span>X</span>','{hi}{i99999}{end}']){
      const shape=()=>attachGoals({a001_0:['{hi}X{end}',bad]},[{},{}])
      expect(shape).toThrow()
    }
  })
})

describe('Compact album captions',()=>{
  it('keeps build versions, qualifying score, thresholds and every part of a victory condition',()=>{
    const cards:Record<string,string[]>=JSON.parse(fs.readFileSync('resources/ui/album.json','utf8'))
    expect(catalog.render('⟪p00001⟫','en')).toBe('once')
    expect(catalog.render('⟪p00002⟫','en')).toBe(', ')
    expect(Object.keys(cards)).toHaveLength(54)
    for(const [marker,values] of Object.entries(cards)){
      if(marker.startsWith('p000'))continue
      const id=marker.slice(1,4),i=marker[4]
      const cn=catalog.render(assets[id].desc[i!],'zh-Hans').replace(/<[^>]+>/g,'').split('。')[0]!.replace(' > ','大于 ')
      expect(values[0]).toBe(cn)
      for(const [index,lang] of languages.entries()){
        const rendered=catalog.render('⟪'+marker+'⟫',lang)
        expect(rendered).toBe(values[index])
        if(lang==='en')expect(rendered).not.toMatch(/\p{Script=Han}/u)
        // The first task of 611 expresses a positive score in words.
        if(marker!=='p61100'||lang!=='en')expect(counts(rendered),marker).toEqual(counts(cn))
      }
    }
    expect(cards.p66100![2]).toContain('0.16')
    expect(cards.p66600![2]).toContain('either win or personally defeat')
    expect(cards.p67200![2]).toContain('RP ≥ 150')
    expect(cards.p61100![2]).toContain('positive score')
  })
})

describe('Early title unlock labels',()=>{
  it('uses the same achievement, stage and object ID as the award in all four tables',()=>{
    const load=(mode:string,id:string)=>JSON.parse(fs.readFileSync('resources/rules/'+mode+'/'+id+'_1.json','utf8'))
    for(const mode of ['BUFFALO','LAIKAADVENT','YELLOWKNIFE','RAIDCAGEDBIRD']){
      const {titles_list,title_desc}=load(mode,'titles')
      const {ach_list}=load(mode,'achievement')
      let count=0
      for(const [key,d] of Object.entries(title_desc) as Array<[string,{title?:string}]>){
        const hint=d.title?.trim().split(/\n\s+-\s+/).pop()??''
        if(!hint.startsWith('⟪p00003⟫'))continue
        count++
        const matches=Object.values(ach_list).flatMap((a:any)=>Object.entries(a.title??{})
          .filter(([,id])=>id===titles_list[key]).map(([i])=>({a,index:Number(i)})))
        expect(matches,mode+' #'+key).toHaveLength(1)
        const {a,index}=matches[0]!
        expect(hint).toContain(a.name[0])
        if(a.lvl>1)expect(hint).toContain('⟪p0000'+(index+4)+'⟫')
        for(const lang of languages){
          const value=catalog.render(hint,lang)
          expect(value).not.toMatch(/[⟦⟧⟪⟫]/)
          if(lang==='en')expect(value).not.toMatch(/\p{Script=Han}/u)
        }
      }
      expect(count).toBe(mode==='BUFFALO'?36:20)
      if(mode==='BUFFALO'){
        const hint=(id:number)=>catalog.render(title_desc[id].title.split('\n')[2],'en')
        expect(hint(7)).toContain('Guided by the Bonfire · Stage 2')
        expect(hint(8)).toContain('Guided by the Bonfire · Stage 3 · Earth = Moon')
        expect(hint(105)).toContain('King of the Clear Pool')
      }
    }
  })
})
