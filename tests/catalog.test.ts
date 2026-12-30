import {describe,expect,it} from 'vitest'
import {readFileSync} from 'node:fs'
import {roseMask,roseHint} from '../packages/engine/clues.mjs'
import {event} from '../packages/engine/events.mjs'
import {Catalog} from '../apps/server/catalog.ts'
import {languages} from '../apps/server/contracts.ts'

const catalog=new Catalog(process.cwd())
describe.each(languages)('localized item input (%s)',language=>{
  it('resolves every item by label and ID, including song and compound aliases',()=>{
    const misses:string[]=[]
    for(const [id,expected] of catalog.canonical){
      const label=catalog.title(language,id)
      const byName=catalog.command({usemode:'supernametag',rename:label},language).rename
      const byNumber=catalog.command({usemode:'supernametag',rename:'@'+id},language).rename
      const recipe=catalog.recipe({vsname0:label,vsname1:'@'+id},language,[])
      if([byName,byNumber,recipe.vsname0,recipe.vsname1].some(v=>v!==expected))misses.push(id+' '+label)
    }
    expect(misses).toEqual([])
    expect(catalog.canonical.size).toBeGreaterThan(3100)
  })
  it('does not reinterpret ordinary custom names',()=>{
    const rename=catalog.title(language,'i00600')
    expect(catalog.command({usemode:'nametag',rename},language).rename).toBe(rename)
    expect(catalog.command({usemode:'supernametag',rename:'@i99999'},language).rename).toBe('@i99999')
  })
})
it('prefers exact spelling to case folding and does not resolve an ambiguous spelling',()=>{
  const names=catalog.items['zh-Hans']
  expect(names.get('■DarthNote■')).toBe('⟦i00044⟧')
  expect(names.get('■Darthnote■')).toBe('⟦i01768⟧')
  expect(names.get('■DARTHNOTE■')).toBe('')
  expect(catalog.items.en.get('  eMPTY   Bottle ')).toBe('⟦i00579⟧')
})

it('renders one cached table in all languages and preserves unrelated player text',()=>{
  const row='1⟪010133⟫⟪019728⟫⟪004409⟫⟪011871⟫9⟪007061⟫'
  expect(catalog.render(row,'zh-Hans')).toBe('第 1 禁于RF高校刷新 9 个')
  expect(catalog.render(row,'zh-Hant')).toBe('第 1 禁於RF高校刷新 9 個')
  expect(catalog.render(row,'en')).toBe('Zone wave 1 · RF High School × 9')
  expect(catalog.render('0⟪010133⟫⟪011871⟫3⟪007061⟫','en')).toBe('Match start × 3')
  expect(catalog.render('⟪022781⟫⟪014713⟫⟪011871⟫15⟪007061⟫','en')).toBe('Every zone wave · Random location × 15')
  expect(catalog.render('2⟪015858⟫(35⟪000047⟫)','en')).toBe('In shops from Zone wave 2 · 35 Cash')
  expect(catalog.render('0禁全图随机刷新12个','en')).toBe('0禁全图随机刷新12个')
})
it('keeps spaces across tooltips, nested inline tags and signed values without editing player text',()=>{
  const text='⟪001280⟫<span tooltip="⟪001280⟫"><b>⟪001184⟫</b></span><i>+20</i>'
  expect(catalog.render(text,'en')).toBe('Health<span tooltip="Health"><b> Shield </b></span><i>+20</i>')
  expect(catalog.render(text,'zh-Hans')).toBe('生命<span tooltip="生命"><b>护盾</b></span><i>+20</i>')
  expect(catalog.render('我给它起名叫：「盾」！','en')).toBe('我给它起名叫：「盾」！')
  expect(catalog.render('⟪001280⟫+abc-1','en')).toBe('Health+abc-1')
})
it('looks up player creations, equipment with affixes and exact spelling only',()=>{
  const names=['⟦i00600⟧','⟦m00001⟧⟦i00600⟧[+5]','Somnus⟬r104⟭']
  for(const name of names)for(const lang of languages){
    const text=catalog.render(name,lang)
    expect(catalog.locate(names,text,text,lang)).toBe(name)
  }
  expect(catalog.locate(names,'Som','Som','en')).toBe('')
  expect(catalog.locate(names,'@i00600','','en')).toBe(names[0])
})

describe('Royal Rose clues',()=>{
  const material='⟦i00165⟧'
  const hint=roseHint(material)
  it('renders only the writing system’s clue in every output encoding',()=>{
    for(const lang of languages){
      const name=catalog.render(material,lang)
      const mask=roseMask(name,lang)
      const escaped=String.raw`\u27eaq00165\u27eb`
      expect(mask).not.toContain(name)
      expect(catalog.render(hint,lang)).toBe(mask)
      expect(catalog.render(escaped,lang)).toBe(mask)
      expect(catalog.render(encodeURIComponent(hint),lang)).toBe(encodeURIComponent(mask))
      const inner=event('separator')
      const nested=event('arrive',{bird:hint+inner})
      expect(catalog.render(nested,lang)).toContain(mask)
      expect(catalog.render(nested,lang)).not.toContain(name)
    }
  })
  it('changes the clue after a name edit without changing the saved material',()=>{
    const file='names/en/items.json'
    const names=JSON.parse(readFileSync('resources/'+file,'utf8'))
    names.i00165='★Azure Ribbon'
    const preview=new Catalog(process.cwd(),{file,body:JSON.stringify(names)})
    expect(preview.render(material,'en')).toBe(names.i00165)
    expect(preview.render(hint,'en')).toBe('＊A＊＊＊＊ ＊＊＊＊＊＊')
    expect(catalog.render(hint,'en')).toBe('T＊＊＊ ＊＊＊ ＊＊＊＊ ＊＊＊')
    expect(roseMask('蜜红玫瑰','zh-Hans')).toBe('＊红＊＊')
    expect(roseMask('蜜紅玫瑰','zh-Hant')).toBe('＊紅＊＊')
    expect(roseMask('💐','en')).toBe('＊')
    expect(roseHint(material)).toBe(hint)
    expect(()=>roseHint('Azure Ribbon')).toThrow()
  })
})
