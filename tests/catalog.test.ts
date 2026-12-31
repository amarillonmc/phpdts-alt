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
  it('round-trips both ventriloquism song options separately from fixed signals',()=>{
    for(const id of ['s00002','s00003']){
      const ref='⟦'+id+'⟧'
      const option='<option value="'+ref+'">'+ref+'</option>'
      const req={language} as Parameters<Catalog['response']>[0]
      const data={data:option} as Parameters<Catalog['response']>[1]
      expect(catalog.response(req,data).data).toBe('<option value="'+id+'">'+catalog.title(language,id)+'</option>')
      expect(catalog.command({tl_v_sound:id},language).tl_v_sound).toBe(ref)
    }
    for(const key of ['G','D','F','birdsong','random'])expect(catalog.command({tl_v_sound:key},language).tl_v_sound).toBe(key)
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
  for(const slash of ['/','\\/','\\\\/']){
    const balance='<span>220<'+slash+'span>⟪000047⟫'
    expect(catalog.render(balance,'en')).toBe('<span>220<'+slash+'span> Cash')
    const marked='<i>⟪001280⟫<'+slash+'i>。'
    expect(catalog.render(marked,'en')).toBe('<i>Health<'+slash+'i>.')
  }
  expect(catalog.render('我给它起名叫：「盾」！','en')).toBe('我给它起名叫：「盾」！')
  expect(catalog.render('⟪001280⟫+abc-1','en')).toBe('Health+abc-1')
})
it('spaces full item names even when both ends are icons or emoji',()=>{
  for(const id of ['i02120','i00202','i00244','i01542','i01328','i01711','i01881']){
    const tag='⟦'+id+'⟧',name=catalog.render(tag,'en')
    expect(catalog.render('Lost'+tag+'today','en')).toBe('Lost '+name+' today')
    expect(catalog.render('⟪001280⟫<b>'+tag+'</b>⟪001184⟫','en')).toBe('Health<b> '+name+'</b> Shield')
    expect(catalog.render('I found '+tag+'!','en')).toBe('I found '+name+'!')
    expect(catalog.render('带上'+tag+'吧','zh-Hans')).toBe('带上'+catalog.render(tag,'zh-Hans')+'吧')
  }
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
      const escaped=String.raw`\u27earose00165\u27eb`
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
  it('never applies an item mask to the same number in the handbook',()=>{
    const captions=JSON.parse(readFileSync('resources/ui/guide.json','utf8'))
    for(const [index,lang] of languages.entries()){
      for(const id of Object.keys(captions)){
        const key='⟪'+id+'⟫',item='⟦i'+id.slice(1)+'⟧'
        const clue=roseHint(item)
        const display=catalog.render(item,lang)
        const label=catalog.render(key,lang)
        expect(label).toContain(captions[id][index].slice(0,12))
        expect(label).not.toContain('＊')
        expect(catalog.render(key+'<br>'+clue,lang)).toBe(label+'<br>'+roseMask(display,lang))
        expect(catalog.render(encodeURIComponent(key),lang)).toBe(encodeURIComponent(label))
      }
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

describe.each(languages)('Fireseed names across modes (%s)',language=>{
  it('uses the same names in the arena, the FCG opponent list and the fortune text',()=>{
    for(const [actor,opponent,fortune] of [
      ['n00053','018854','020922'],['n00054','018855','020932'],['n00055','018856','020936'],
      ['n00056','000470','020942'],['n00057','018857','020945']
    ] as const){
      const name=catalog.title(language,opponent)
      expect(catalog.title(language,actor).replace(/^✦\s*/,''),actor).toBe(name)
      expect(catalog.title(language,fortune),fortune).toContain(name)
    }
  })
})

it('keeps the identity of all five song rewards after editorial changes',()=>{
  const file='names/en/items.json'
  const names=JSON.parse(readFileSync('resources/'+file,'utf8'))
  const ids=['i03285','i03286','i03287','i03288','i03289']
  for(const [i,id] of ids.entries())names[id]='Gift from the song '+(i+1)
  const preview=new Catalog(process.cwd(),{file,body:JSON.stringify(names)})
  for(const id of ids){
    const material='⟦'+id+'⟧'
    expect(preview.render(material,'en')).toBe(names[id])
    expect(preview.recipe({vsname0:names[id]},'en',[]).vsname0).toBe(material)
    expect(preview.command({usemode:'supernametag',rename:names[id]},'en').rename).toBe(material)
    for(const lang of ['zh-Hans','zh-Hant'] as const)expect(preview.title(lang,id)).toBe(catalog.title(lang,id))
  }
})
