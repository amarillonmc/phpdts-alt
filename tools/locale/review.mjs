import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import {build} from 'vite'
import vue from '@vitejs/plugin-vue'
import {allTranslations,toJson} from '../../apps/server/translations.ts'

export async function review(){
  const {pack}=allTranslations(process.cwd())
  const result=await build({
    configFile:false,publicDir:false,plugins:[vue()],logLevel:'warn',define:{'process.env.NODE_ENV':'"production"'},
    build:{write:false,target:'es2022',minify:true,lib:{entry:path.resolve('apps/review/main.ts'),name:'BuffaloReview',formats:['iife']}}
  })
  const output=(Array.isArray(result)?result:[result]).flatMap(r=>r.output)
  const code=output.find(t=>t.type==='chunk').code
  const css=output.filter(t=>t.type==='asset'&&t.fileName.endsWith('.css')).map(t=>t.source).join('\n')
  const sources='tools/port/label-sources.json'
  const context=fs.existsSync(sources)?JSON.parse(fs.readFileSync(sources,'utf8')):[]
  const records=Object.fromEntries(context.map(([id,...values])=>[id,values]))
  const script=o=>JSON.stringify(o).replaceAll('<','\\u003c').replaceAll('>','\\u003e')
  const html=`<!DOCTYPE html>
<html lang="zh-Hans"><head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>三语译名表 · BUFFALO</title>
<style>${css}</style></head>
<body><div id="review"><noscript>请启用 JavaScript，或直接编辑同目录的 translations.json。</noscript></div>
<script type="application/json" id="data">${script(pack)}</script>
<script type="application/json" id="origins">${script(records)}</script>
<script>${code.replace(/<\/script/gi,'<\\/script')}</script></body></html>`
  fs.mkdirSync('artifacts',{recursive:true})
  fs.writeFileSync('artifacts/translations.json',toJson(pack))
  fs.writeFileSync('artifacts/translations.html',html)
  console.log('Offline glossary',pack.rows.length,'rows',context.length,'source references')
}
if(pathToFileURL(process.argv[1]||'').href===import.meta.url)await review()
