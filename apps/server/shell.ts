import fs from 'node:fs'
import {createHash} from 'node:crypto'
import path from 'node:path'
import {htmlType,languages,type Request,type Response} from './contracts.ts'

type Page='archive'|'admin'|'studio'
type Labels=Record<string,[string,string,string]>
function safeJson(labels:unknown){
  return JSON.stringify(labels).replace(/[<>&\u2028\u2029]/g,s=>'\\u'+s.charCodeAt(0).toString(16).padStart(4,'0'))
}
function escape(text:string){
  return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
export class Shells {
  root:string
  #texts=new Map<string,{mtime:number,data:Labels}>()
  #stamps=new Map<string,string>()
  constructor(root:string){this.root=root}
  #version(file:string){
    if(!this.#stamps.has(file)){
      const buffer=fs.readFileSync(path.join(this.root,'public/shell/client',file))
      this.#stamps.set(file,createHash('sha256').update(buffer).digest('hex').slice(0,20))
    }
    return this.#stamps.get(file)!
  }
  labels(group:string){
    const file=path.join(this.root,'resources/ui',group+'.json')
    const mtime=fs.statSync(file).mtimeMs
    if(this.#texts.get(group)?.mtime!==mtime){
      const data:Labels=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
      this.#texts.set(group,{mtime,data})
    }
    return this.#texts.get(group)!.data
  }
  page(req:Request,page:Page,title:string):Response{
    const i=languages.indexOf(req.language)
    const strings={...this.labels('common'),...this.labels(page)}
    const labels=Object.fromEntries(Object.entries(strings).map(([k,v])=>[k,v[i]]))
    let options=''
    if(page==='studio'){
      const read=(name:string)=>JSON.parse(fs.readFileSync(path.join(this.root,'resources/rules/BUFFALO/build',name+'.json'),'utf8').replace(/^\uFEFF/,''))
      options='<script type="application/json" id="studio-options">'+safeJson({
        colors:read('selfy'),parts:read('selfy_seeds').selfy_seeds
      })+'</script>'
    }
    return {type:htmlType,status:200,data:`<!doctype html>
<html lang="${req.language}" data-theme="${req.skin}" data-page="${page}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="color-scheme" content="dark">
  <title>${escape(labels[title]!)} · BUFFALO</title>
  <link rel="icon" href="/favicon.ico">
  <link rel="stylesheet" href="/shell/client/style.css?v=${this.#version('style.css')}">
  <script type="application/json" id="interface-copy">${safeJson(labels)}</script>${options}
  <script type="module" src="/shell/client/${page}.js?v=${this.#version(page+'.js')}"></script>
</head>
<body><div id="app"></div></body>
</html>`}
  }
}
