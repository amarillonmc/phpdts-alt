import {createRequire} from 'node:module'
import fs from 'node:fs'
import {read} from './files.mjs'
const sass=createRequire(import.meta.url)('sass')
const paths=JSON.parse(fs.readFileSync('resources/static.json','utf8')).filter(f=>f.endsWith('.css'))
const compiled=new Map()
function compile(source){
  if(compiled.has(source))return compiled.get(source)
  // Seed the purely decorative interference so repeated builds have the
  // same stylesheet; gameplay randomness comes from the room instead.
  const seeded=source.replaceAll('random(', 'buffalo-random(')
  const result=sass.compileString(seeded.includes('buffalo-random')?
    seeded.replace(/buffalo-random\((\d+)\)/g,'(1 + (($i * 43 + 1337) % $1))'):source,
    {logger:sass.Logger.silent,style:'compressed'})
  compiled.set(source,result.css)
  return result.css
}
for(const filename of paths){
  let s=read(filename)
  if(!s.includes('typed.scss'))continue
  // The host composes the typewriter animation from whole localized lines.
  s=s.replace(/@import\s+['"]typed\.scss['"]\s*;/,'')
    .replace(/\.typewritersong\s*\{[^}]*\}/g,'/* buffalo:typewriter */')
    .replace(/@mixin glitchCopy[\s\S]*?@keyframes glitch-skew[^]*?\n  }/g,m=>compile(m))
  fs.writeFileSync('public/'+filename,s)
}
console.log('Compiled',compiled.size,'distinct SCSS fragments.')

const album='templates/default/assets/achievement-album.css'
fs.writeFileSync('public/'+album,read(album)+'\n'+fs.readFileSync('apps/web/album.css','utf8'))

const lift='gamedata/ruleset/ELEVATOR/elevator.css'
// The upstream overlay forced the floating Nouveau chat window back to
// normal flow over the command terminal. Leave placement to its manager.
const sheet=read(lift).replace(/body\.nouveau-ui:has\(\.el-panel\) #nv-chat-window\{[^}]*\}/g,'')
if(sheet.includes('#nv-chat-window'))throw Error('Legacy chat override still present')
fs.writeFileSync('public/'+lift,sheet+'\n'+fs.readFileSync('apps/web/elevator.css','utf8'))
