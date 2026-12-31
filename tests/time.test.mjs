import {describe,expect,it} from 'vitest'
import {gzipSync,gunzipSync} from 'node:zlib'
import {time,arenaDate} from '../packages/engine/time.mjs'
import base from '../resources/rules/BUFFALO/resources_1.json' with {type:'json'}
import {Catalog} from '../apps/server/catalog.ts'
import {scene} from '../apps/server/replay.ts'
import {json} from '../apps/server/contracts.ts'

const clock=Date.UTC(2024,1,29,23,7,5)
const {date}=time({clock:()=>clock})
const catalog=new Catalog('.')

describe.each([
  ['000154','2024年02月29日23时07分05秒','2024年02月29日23時07分05秒','2024-02-29 23:07:05'],
  ['007136','23时07分05秒','23時07分05秒','23:07:05'],
  ['025784','2024年02月29日 23:07:05','2024年02月29日 23:07:05','2024-02-29 23:07:05'],
  ['025785','02月29日 23:07','02月29日 23:07','02-29 23:07']
])('local game time %s',(id,hans,hant,en)=>{
  const raw=date('⟪'+id+'⟫')
  it('keeps the original timestamp in HTML, JSON and replay frames',()=>{
    const command={innerHTML:{log:'<b>'+raw+'</b>',cmd:''}}
    const ctx={output:JSON.stringify(command),globals:{}}
    const frame=scene(ctx,{post:{command:'search'},page:'command'},{},clock)
    const recording=gzipSync(JSON.stringify(frame))
    for(const [language,expected] of [['zh-Hans',hans],['zh-Hant',hant],['en',en]]){
      const req={language}
      expect(catalog.render(raw,language)).toBe(expected)
      expect(decodeURIComponent(catalog.render(encodeURIComponent(raw),language))).toBe(expected)
      expect(catalog.render(raw.replace('⟪','\\u27ea').replace('⟫','\\u27eb'),language)).toBe(expected)
      const dto=JSON.parse(catalog.response(req,json(command)).data)
      expect(dto.innerHTML.log).toBe('<b>'+expected+'</b>')
      const replay=json({frames:[JSON.parse(gunzipSync(recording).toString())]})
      const loaded=JSON.parse(catalog.response(req,replay).data).frames[0]
      expect(loaded.log[0].t).toBe(expected)
      expect(loaded.at).toBe(clock)
    }
  })
})
it('uses the calendar suffix only in Chinese, even when the real weekday is Sunday',()=>{
  const names=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
  for(const [wday,weekday] of names.entries()){
    const raw=arenaDate({week:base.week,wday,month:3,day:3+wday,hour:0,min:4})
    expect(catalog.render(raw,'en')).toBe('03/0'+(3+wday)+' · '+weekday+' 00:04')
    for(const lang of ['zh-Hans','zh-Hant']){
      expect(catalog.render(raw,lang)).toBe('03月0'+(3+wday)+'日 星期'+'日一二三四五六'[wday]+' 00:04')
    }
  }
})
it('keeps control masks and midnight rollover numeric',()=>{
  expect(date('YmdHis')).toBe('20240229230705')
  expect(date('j/n/Y H:i',clock/1000+3600)).toBe('1/3/2024 00:07')
})
it('preserves every outfit ID and never sends markers to the separate appearance endpoint',()=>{
  const langs=['en','zh-Hans','zh-Hant']
  const rows=langs.map(lang=>{
    const data=JSON.parse(catalog.appearance[lang])
    const all=['hair','top','bottom','accessories'].flatMap(k=>data[k])
    expect(all.length).toBe(76)
    for(const item of all){
      expect(item.label).not.toMatch(/[⟦⟪]/u)
      if(lang==='en')expect(item.label).not.toMatch(/[\p{Script=Han}]/u)
    }
    return all.map(({label,...rest})=>rest)
  })
  expect(rows[1]).toEqual(rows[0])
  expect(rows[2]).toEqual(rows[0])
})
