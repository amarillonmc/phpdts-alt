import {describe,it,expect} from 'vitest'
import {Script} from 'node:vm'
import {transformSync} from 'esbuild'
import {Catalog} from '../apps/server/catalog.ts'
import {languages} from '../apps/server/contracts.ts'
import {RuleContext} from '../packages/engine/context.mjs'
import {plain} from '../packages/engine/values.mjs'
import buildCatalog from '../packages/rules/include/build/catalog.mjs'

const catalog=new Catalog('.')
describe.each(languages)('client assets %s',lang=>{
  it('parses localized browser scripts and ES modules with the right grammar',()=>{
    for(const key of Object.keys(catalog.client)){
      if(!key.endsWith('.js'))continue
      const code=catalog.script(key,lang)
      if(key==='templates/default/assets/showcase-model.js'){
        expect(()=>transformSync(code,{loader:'js',format:'esm',sourcefile:key}),key).not.toThrow()
      }else expect(()=>new Script(code,{filename:key}),key).not.toThrow()
    }
  })
  it('uses the whole line for each typewriter cycle',()=>{
    let found=0
    for(const key of Object.keys(catalog.client)){
      if(!/style_(20190718|20240120)\.css$/.test(key))continue
      const css=catalog.script(key,lang)
      expect(css.includes('/* buffalo:typewriter */')).toBe(false)
      expect(css.includes('@keyframes bf-type')).toBe(true)
      expect(css.includes('prefers-reduced-motion')).toBe(true)
      found++
    }
    expect(found).toBe(8)
  })
  it('preserves editable card-table templates and numbers',()=>{
    const script=catalog.script('include/fcg/fcg.js',lang)
    expect(script.includes('/* buffalo:duels */')).toBe(false)
    expect(script.includes(lang==='en'?'Turn {turn}':'第 {turn} 回合')).toBe(true)
    if(lang==='en'){
      expect(script.includes('Erwin Ruby')).toBe(true)
      expect(script.includes('10% off')).toBe(true)
      expect(script.includes('20% off')).toBe(true)
    }
  })
  it('distinguishes BUILD hosts by a stable event field',()=>{
    const script=catalog.script('include/build/build.js',lang)
    expect(script.includes("ev.host === 'ruby'")).toBe(true)
    expect(script.includes('ev.speaker ===')).toBe(false)
  })
})
it('includes the correct host IDs in the six district events',()=>{
  const context=new RuleContext({constants:{IN_GAME:true}})
  buildCatalog(context,context.globals)
  const events=plain(context.f.build_daily_events_pool())
  expect(Object.values(events).map(e=>e.host)).toEqual(['snow','ruby','snow','ruby','snow','ruby'])
})
