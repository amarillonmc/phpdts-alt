import {it,expect,describe} from 'vitest'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'

const css=readFileSync('public/shell/pixel/faces.css','utf8')
const faces=[...css.matchAll(/@font-face\{font-family:'FusionPixel(\d+)px';src:url\('\/shell\/pixel\/(bay-\d+-(\w+)-(\w+)\.woff2)'\) format\('woff2'\);font-display:swap;unicode-range:([^}]+)}/g)]
describe('original pixel typefaces',()=>{
  it('keeps unlike scripts out of the initial transfer',()=>{
    expect(faces).toHaveLength(9)
    expect(gzipSync(css).length).toBeLessThan(32*1024)
  })
  for(const size of [8,10,12])it('covers every code point exactly once for '+size+'px',()=>{
    const ranges=[],lengths={}
    for(const [,px,name,kind,tag,points] of faces){
      if(Number(px)!==size)continue
      const font=readFileSync('public/shell/pixel/'+name)
      expect(font.subarray(0,4).toString('ascii')).toBe('wOF2')
      expect(createHash('sha256').update(font).digest('hex').slice(0,12)).toBe(tag)
      lengths[kind]=font.length
      for(const token of points.split(',')){
        const [,a,b]=/^U\+([\dA-F]+)(?:-([\dA-F]+))?$/.exec(token)
        ranges.push([parseInt(a,16),parseInt(b??a,16),kind])
      }
    }
    const original=readFileSync('public/img/assets/font/fusion-pixel-'+size+'px-proportional-zh_hans.woff2')
    expect(lengths.text).toBeLessThan(30*1024)
    expect(lengths.text+lengths.ui).toBeLessThan(original.length*.50)
    ranges.sort(([a],[b])=>a-b)
    let next=0
    for(const [a,b] of ranges){
      if(a!==next||a>b)throw Error('Missing or duplicated range at '+next.toString(16))
      next=b+1
    }
    expect(next).toBe(0x110000)
    const slice=c=>ranges.find(([a,b])=>a<=c.codePointAt(0)&&b>=c.codePointAt(0))?.[2]
    for(const c of 'English简体中文繁體')expect(slice(c)).toBe('text')
    for(const c of '战场戰場')expect(slice(c)).toBe('ui')
    expect(slice('갇')).toBe('extra')
  })
})
