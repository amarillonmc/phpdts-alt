// Static SVG artwork and slot geometry, shared by the browser and the
// reference tests. No template parser or game server is needed for previews.
import fs from 'node:fs'
import {transformSync} from 'esbuild'
import {read} from './files.mjs'
const t=read('include/build/selfy.php').split('function build_selfy_fallback_svg')[1]
const start=t.indexOf('$hair_id = ')
const stop=t.indexOf('$hair_palettes = ')
const fields=t.slice(start,stop).trim().split('\n').map(l=>{
  const m=/\$(\w+_id) = \(int\)\(\$items\['([a-z]+)'\] \?\? (\d+)\);/.exec(l)
  if(!m)throw Error('Missing portrait slot')
  return '  const '+m[1]+'=items.'+m[2]+'??'+m[3]
})
const skin=t.slice(t.indexOf('$skin_tones = '),t.indexOf('$hp = ')).match(/#[a-f0-9]{6}/ig)
const pairs=Array.from({length:skin.length/2},(_,i)=>skin.slice(2*i,2*i+2))
const first=t.indexOf('$hp = ')
const end=t.indexOf('return $svg;')
if(first<0||end<=first||fields.length!==12||pairs.length!==4)throw Error('Unknown portrait layout')
const expressions=t.slice(first,end).split('\n').map(l=>{
  let s=l.trimEnd().replace(/^\t+/g,t=>'  '.repeat(t.length))
  if(s.startsWith('$'))s='  '+s
  if(/^ *\$svg /.test(s)){
    return s.replace(/^  \$svg = /,'  let svg=').replace(/\$svg \.= /,'svg+=')
      .replace(/'\./g,"'+").replace(/\.'/g,"+'").replaceAll('$','').replace(/;$/,'')
  }
  return s.replace(/^(\s*)\$(\w+) = /,'$1const $2=').replaceAll('$','')
    .replaceAll('elseif','else if').replaceAll('abs(','Math.abs(')
    .replaceAll(/count\((\w+)\)/g,'$1.length').replace(/;(\s*\/\/.*)?$/,'$1')
}).join('\n')
const code=`// BUFFALO · local SF1 artwork. Regenerate with tools/port/portrait.mjs.
import type {Look,Swatches} from './appearance.ts'
const intdiv=(n:number,d:number)=>Math.trunc(n/d)
const skin_tones=${JSON.stringify(pairs)}

export function portrait(items:Look,{hair_palettes,cloth_palettes,eye_colors}:Swatches){
${fields.join('\n')}
${expressions.trimEnd()}
  return svg
}
`
transformSync(code,{loader:'ts',target:'es2022'})
fs.writeFileSync('packages/protocol/portrait.ts',code)
