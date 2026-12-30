import fs from 'node:fs'
import {describe,it,expect} from 'vitest'
import {Catalog} from '../apps/server/catalog.ts'
import {EventText} from '../apps/server/events.ts'
import {clipReplayText,packFrame,scene} from '../apps/server/replay.ts'
import type {Request} from '../apps/server/contracts.ts'
import type {Context} from '../packages/engine/game.mjs'
import type {ReplayFrame} from '../packages/protocol/replay.ts'
import {event,events,term,termId} from '../packages/engine/events.mjs'
import {asActor,duelOpening,defeated} from '../packages/engine/combat-text.mjs'
import {languages} from '../apps/server/contracts.ts'
const table=JSON.parse(fs.readFileSync('resources/ui/events.json','utf8'))
const catalog=new Catalog('.')
const packet=event('move',{bird:'⟦n00200⟧',from:'Helix 3',to:'Tailwind'})
const unicode=(s:string)=>s.replace(/[⟦⟧⟪⟫]/gu,t=>'\\u'+t.charCodeAt(0).toString(16))
describe('localizable event fields',()=>{
  it('keeps the two Central Protocol redirects distinct even after editing the glossary',()=>{
    const pack=JSON.parse(fs.readFileSync('resources/ui/terms.json','utf8'))
    const gate=(code:string)=>event('protocolRedirect',{route:term(code)})
    const sandbox=gate('E09'),standard=gate('E04')
    expect(catalog.render(sandbox,'zh-Hans')).toContain('【伪·解离】路线。')
    expect(catalog.render(standard,'zh-Hant')).toContain('【偽·解禁】路線。')
    expect(catalog.render(sandbox,'en')).toContain('Decoupling (Sandbox).')
    expect(catalog.render(standard,'en')).toContain('Standard Lock Release.')
    pack.E09[2]='Sandbox Victory'
    pack.F18[2]='Anchor Timer'
    const changed=new Catalog('.',{file:'ui/terms.json',body:JSON.stringify(pack)})
    expect(changed.render(unicode(sandbox),'en')).toContain('Sandbox Victory.')
    expect(changed.render(standard,'en')).toBe(catalog.render(standard,'en'))
    const bonus=event('anchorWin',{anchor:term('F18'),amount:60})
    const chain=event('echoStage',{who:'⟦n00094⟧',bonus})
    expect(changed.render(chain,'en')).toContain('60 seconds on their Anchor Timer.')
    expect(changed.render(chain,'zh-Hans')).toContain('时空锚定延长了 60 秒')
    expect(()=>termId('e09')).toThrow()
    delete pack.E04
    expect(()=>new Catalog('.',{file:'ui/terms.json',body:JSON.stringify(pack)})).toThrow('E04')
  })
  it('distinguishes the viewer from a player named You in all perspectives',()=>{
    const me='⟦v00003⟧',en=(text:string)=>catalog.render(text,'en')
    expect(en(duelOpening('duelAttack',me,'Bravo','defend'))).toBe('You attack <span class="red">Bravo</span>!')
    expect(en(duelOpening('duelAttack','You','Bravo','defend'))).toBe('You attacks <span class="red">Bravo</span>!')
    expect(en(duelOpening('duelChase','You',me,'attack'))).toBe('<span class="red">You</span> goes after you again!')
    expect(en(asActor('durabilityLoss',me,{item:'⟦i00588⟧',amount:3}))).toBe('Your Fruit Knife loses 3 durability.')
    expect(en(defeated('Bravo',me))).toBe('You killed Bravo!')
    expect(en(defeated(me,'Alpha'))).toBe('Alpha killed you!')
    expect(en(defeated('Delta','Alpha'))).toBe('Alpha killed Delta!')
  })
  it('lets each language choose the natural order and keeps substitutions literal',()=>{
    const template=structuredClone(table)
    template.move[2]='Destination {to} · origin {from} · actor {bird}'
    const view=new EventText(template)
    const raw=event('move',{bird:'$&',from:'{bird} $1',to:'{from}'})
    expect(view.render(raw,'en')).toBe('Destination {from} · origin {bird} $1 · actor $&')
    expect(view.render(raw,'zh-Hans')).toBe('$&从【{bird} $1】沿地图路线移动至【{from}】。')
  })
  it.each(['{from}{from}{to}','{to}', '{bird}<img>{from}{to}', '{bird}{from}{to}{extra}', '⟪000001⟫{bird}{from}{to}'])('refuses invalid templates %s',text=>{
    const changed=structuredClone(table)
    changed.move[2]=text
    expect(()=>new EventText(changed)).toThrow('Invalid event')
  })
  it('recognizes all event codes, including escaped JSON and URI values',()=>{
    for(const [name,[,fields]] of Object.entries(events)){
      const keys=fields?fields.split(' '):[]
      const values=Object.fromEntries(keys.map(k=>[k,'arg_'+k+'_']))
      const neutral=event(name,values)
      for(const lang of languages){
        const rendered=catalog.render(neutral,lang)
        for(const value of Object.values(values))expect(rendered).toContain(value)
        expect(catalog.render(unicode(neutral),lang)).toEqual(rendered)
        expect(decodeURIComponent(catalog.render(encodeURIComponent(neutral),lang))).toEqual(rendered)
        expect(rendered).not.toMatch(/[⟪⟫⟦⟧]/)
      }
    }
    expect(catalog.render(unicode(packet),'en')).toContain('Caged Bird Unbound moved from 【Helix 3】 to 【Tailwind】')
    expect(decodeURIComponent(catalog.render(encodeURIComponent(packet),'en'))).toEqual(catalog.render(packet,'en'))
  })
  it('renders nested floor references once, including encoded locations',()=>{
    const inner=event('elFloor',{level:'+2'})
    const message=event('moveTo',{bird:'Canary',to:inner})
    for(const lang of languages){
      const rendered=catalog.render(message,lang)
      expect(rendered).toContain(lang==='en'?'Floor +2':lang==='zh-Hant'?'+2 層':'+2 层')
      expect(catalog.render(unicode(message),lang)).toEqual(rendered)
      expect(decodeURIComponent(catalog.render(encodeURIComponent(message),lang))).toEqual(rendered)
    }
    const view=new EventText(table)
    expect(()=>view.render('⟪r00001⟫'.repeat(17),'en')).toThrow('nested')
    expect(()=>view.render('⟪r00049⟫'+'x'+event('ready'),'en')).toThrow('Unclosed')
    expect(()=>view.render('⟪r99999⟫','en')).toThrow('Unmatched')
    expect(()=>view.render('⟪r00049⟫AA⟪r00000⟫BB⟪r99999⟫','en')).toThrow('arity')
  })
  it('round-trips the active alert with an edited character reference',()=>{
    const snapshot=catalog.labels.en.n00200!
    try{
      catalog.labels.en.n00200='Songbird'
      expect(catalog.render(packet,'en')).toContain('Songbird moved from')
      expect(catalog.render(packet,'zh-Hant')).toContain('暴走籠中鳥')
    }finally{catalog.labels.en.n00200=snapshot}
  })
})
const action:Request={page:'command',post:{command:'raid_extract'},method:'POST',get:{},ip:'127.0.0.1',
  userAgent:'vitest',secure:false,cookies:{},language:'en',skin:'classic'}
function logFrame(source:string){
  const ctx={output:JSON.stringify({innerHTML:{log:source}}),globals:{}} as Context
  return scene(ctx,action,{hp:733,sp:122,wep:'⟦i00405⟧'},1_000_000)!
}
describe('bounded, independently readable replay frames',()=>{
  it('never leaves a partial event or half a surrogate pair at a clipping boundary',()=>{
    const nested=event('moveTo',{bird:'Mine',to:event('elFloor',{level:'+2'})})
    const combined='⬟🪶⟦i00405⟧'+packet+nested+event('ready')+'⟪007136⟫~20261111153407~'
    for(let i=0;i<combined.length;i++){
      const part=clipReplayText(combined,i)
      expect(part.length).toBeLessThanOrEqual(i)
      expect(part.isWellFormed()).toBe(true)
      const line=catalog.render(part+packet,'en')
      expect(line).not.toMatch(/[⟦⟧⟪⟫~]/)
      expect(line).toContain('Caged Bird Unbound moved from')
    }
  })
  it('keeps infinite quantities and nested, multi-colour messages in independently readable runs',()=>{
    const markup='<b>'+event('slotSwap',{item:'<span class="yellow">⟦i00405⟧</span>',other:'<span class="green">Satellite</span>'})+'</b>'
    const ctx={output:JSON.stringify({innerHTML:{log:markup}}),globals:{}} as Context
    const f=scene(ctx,action,{wep:'Albatross',weps:'∞',wepe:131,itm3:'Prism',itms3:'∞',itme3:42},11)!
    expect(f.gear).toEqual([{name:'Albatross',effect:131,count:'∞',slot:'wep'},{name:'Prism',effect:42,count:'∞',slot:'itm3'}])
    expect(f.log).toHaveLength(1)
    const template=structuredClone(table)
    template.slotSwap[2]='{other} replaces {item}.'
    const frame=new EventText(template).render(packFrame(f).toString(),'en')
    expect(JSON.parse(catalog.render(frame,'en')).log).toEqual([{t:'Satellite replaces Lock Release Key.'}])
    const truncated=logFrame('x'.repeat(23987)+markup)
    expect(catalog.render(truncated.log[0]!.t,'en')).toMatch(/x…$/)
  })
  it('keeps the next frame readable if a very long log reaches the limit inside an event',()=>{
    const frames=[logFrame('x'.repeat(23978)+packet),logFrame(packet)]
    const view:ReplayFrame[]=JSON.parse(catalog.render(JSON.stringify(frames),'en'))
    expect(view[0]!.log[0]!.t).toMatch(/x…$/)
    expect(view[1]!.log[0]!.t).toContain('Caged Bird Unbound')
    expect(view[1]!.gear[0]!.name).toBe('Lock Release Key')
  })
  it.each([1,2,1601])('shrinks oversized logs with %i runs and preserves stats and inventory',runs=>{
    const frame=logFrame('short')
    frame.log=Array.from({length:runs},()=>({t:'文'.repeat(Math.ceil(131072/runs))+packet,tone:'danger'}))
    frame.prompt=[{t:'UNRELATED'}]
    const raw=packFrame(frame)
    expect(raw.length).toBeLessThanOrEqual(262144)
    const copy=JSON.parse(catalog.render(raw.toString(),'en'))
    expect(copy).toMatchObject({stats:{hp:733,sp:122},at:1000000,action:'raid_extract',prompt:[{t:'UNRELATED'}]})
    expect(copy.gear[0].name).toBe('Lock Release Key')
  })
})
