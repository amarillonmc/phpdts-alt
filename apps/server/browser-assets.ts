import fs from 'node:fs'
import path from 'node:path'
import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import type {FastifyRequest,FastifyReply} from 'fastify'
import {languages,type Language,type Request} from './contracts.ts'
import type {Catalog} from './catalog.ts'

type Content={type:string,raw:Buffer,compressed:Buffer,checksum:string}
type Bundle={url:string,assets:Set<string>,content:Content}
const codeType=(css:boolean)=>css?'text/css; charset=utf-8':'application/javascript; charset=utf-8'
const repeatedScripts=['shell/bridge.js','include/common.js','include/game20130526.js','include/json.js']
const repeatedStyles=['include/fcg/titles.css','gamedata/cache/style_20240120.css','templates/default/assets/classic.css','shell/base.css']
function content(body:string,css:boolean):Content{
  const raw=Buffer.from(body)
  const checksum=createHash('sha256').update(raw).digest('hex').slice(0,20)
  return {type:codeType(css),raw,compressed:raw.length<900?raw:gzipSync(raw,{level:6}),checksum}
}
function styles(text:string,name:string){
  const dir=path.posix.dirname('/'+name)
  return text.replace(/url\((["']?)([.\w/-][^'")\s]*)\1\)/gi,(s,quote,url)=>{
    if(url.includes(':')||url.startsWith('/'))return s
    return 'url("'+path.posix.resolve(dir,url)+'")'
  })
}
function replyWith(req:FastifyRequest,res:FastifyReply,item:Content,fixed:boolean){
  res.type(item.type)
  res.header('Vary',fixed?'Accept-Encoding':'Cookie, Accept-Encoding, Accept-Language')
  res.header('Cache-Control',fixed?'public, max-age=31536000, immutable':'private, max-age=3600')
  const tag='W/"'+item.checksum+'"'
  res.header('ETag',tag)
  if(req.headers['if-none-match']===tag)return res.code(304).send()
  if(item.raw!==item.compressed&&/\bgzip\b/.test(req.headers['accept-encoding']||'')){
    res.header('Content-Encoding','gzip')
    return res.send(item.compressed)
  }
  return res.send(item.raw)
}
export class BrowserAssets{
  readonly catalog:Catalog
  readonly root:string
  readonly pixelFaces:string
  #packed=new Map<string,Bundle>()
  #static=new Map<string,Content>()
  #known=new Map<string,Content>()
  constructor(root:string,catalog:Catalog){
    this.root=path.join(root,'public')
    this.catalog=catalog
    this.pixelFaces=fs.readFileSync(path.join(this.root,'shell/pixel/faces.css'),'utf8')
    for(const lang of languages){
      this.#make('base',lang,repeatedScripts,false)
      this.#make('panel',lang,['shell/panel.js','shell/play-draft.js'],false)
      this.#make('story',lang,['shell/story.js'],false)
      this.#make('story-style',lang,['shell/story.css'],true)
      this.#make('drops',lang,['shell/drops.js'],false)
      this.#make('drops-style',lang,['shell/drops.css'],true)
      this.#make('mailbox',lang,['shell/mailbox.js'],false)
      this.#make('mailbox-style',lang,['shell/mailbox.css'],true)
      this.#make('community',lang,['shell/community.js'],false)
      this.#make('community-style',lang,['shell/community.css'],true)
      this.#make('survivors',lang,['shell/survivors.js'],false)
      this.#make('survivor-style',lang,['shell/survivors.css'],true)
      this.#make('panel-style',lang,['shell/panel.css'],true)
      this.#make('classic',lang,repeatedStyles,true)
      this.#make('universal',lang,[...repeatedStyles,'shell/arena.css'],true)
    }
  }
  #read(key:string,lang:Language){
    const source=this.catalog.script(key,lang)??fs.readFileSync(path.join(this.root,key),'utf8')
    if(key==='shell/bridge.js')return source+'\n;\n'+fs.readFileSync(path.join(this.root,'shell/hints.js'),'utf8')
    if(key==='shell/base.css')return source+'\n'+fs.readFileSync(path.join(this.root,'shell/hints.css'),'utf8')
    if(!key.endsWith('.css')||!source.includes('fusion-pixel-'))return source
    // Keep the original CSS family selectors for every skin. Only the
    // supplied pixel typefaces are split; their metrics and coverage match.
    let inserted=false
    return source.replace(/@font-face\s*\{[^{}]*\bfusion-pixel-(?:8|10|12)px-proportional-zh_hans\.woff2[^{}]*\}/gi,()=>{
      if(inserted)return ''
      inserted=true
      return this.pixelFaces
    })
  }
  #make(kind:string,lang:Language,files:string[],css:boolean){
    const text=files.map(name=>{
      const data=this.#read(name,lang)
      return css?styles(data,name):data
    }).join(css?'\n':'\n;\n')
    const item=content(text,css)
    const url='shell/packed/'+kind+'-'+item.checksum+(css?'.css':'.js')
    this.#packed.set(kind+'@'+lang,{url,assets:new Set(files),content:item})
    this.#known.set(url,item)
  }
  send(key:string,lang:Language,req:FastifyRequest,res:FastifyReply){
    const built=this.#known.get(key)
    if(built)return replyWith(req,res,built,true)
    const localized=Object.hasOwn(this.catalog.client,key)
    const id=localized?lang+':'+key:key
    let item=this.#static.get(id)
    if(!item){
      const onDisk=path.join(this.root,key)
      if(!fs.existsSync(onDisk)||!fs.statSync(onDisk).isFile())return res.code(404).send()
      item=content(this.#read(key,lang),key.endsWith('.css'))
      this.#static.set(id,item)
    }
    return replyWith(req,res,item,false)
  }
  pack(request:Request,html:string){
    const end=html.search(/<\/head>/i)
    if(end<0)return html
    let head=html.slice(0,end)
    const js=this.#packed.get('base@'+request.language)!
    if([...js.assets].every(f=>head.includes(f))){
      let inserted=false
      head=head.replace(/<script\b[^>]*\bsrc="\/?([^"?]+)(?:\?[^"]*)?"[^>]*><\/script>/gi,(tag,src:string)=>{
        if(!js.assets.has(src))return tag
        if(inserted)return ''
        inserted=true
        return '<script src="/'+js.url+'"></script>'
      })
    }
    const css=this.#packed.get(request.skin+'@'+request.language)
    if(css&&[...css.assets].every(f=>head.includes(f))){
      let inserted=false
      head=head.replace(/<link\b[^>]*\bhref="\/?([^"?]+)(?:\?[^"]*)?"[^>]*>/gi,(tag,src:string)=>{
        if(!css.assets.has(src))return tag
        if(inserted)return ''
        inserted=true
        return '<link id="css" rel="stylesheet" href="/'+css.url+'">'
      })
    }
    let tail=html.slice(end)
    if((request.page==='end'||request.page==='game')&&tail.includes('id="op_sht_markpage"')){
      const ui=this.#packed.get('story@'+request.language)!
      const style=this.#packed.get('story-style@'+request.language)!
      head+='<link rel="stylesheet" href="/'+style.url+'"><script defer src="/'+ui.url+'"></script>'
    }
    if(request.page==='itemhelp'){
      const ui=this.#packed.get('drops@'+request.language)!
      const style=this.#packed.get('drops-style@'+request.language)!
      head+='<link rel="stylesheet" href="/'+style.url+'"><script defer src="/'+ui.url+'"></script>'
    }
    if(request.page==='messages'){
      const ui=this.#packed.get('mailbox@'+request.language)!
      const style=this.#packed.get('mailbox-style@'+request.language)!
      head+='<link rel="stylesheet" href="/'+style.url+'"><script defer src="/'+ui.url+'"></script>'
    }
    if(['vnworld','vn_create','vn_postitem'].includes(request.page)){
      const ui=this.#packed.get('community@'+request.language)!
      const style=this.#packed.get('community-style@'+request.language)!
      head+='<link rel="stylesheet" href="/'+style.url+'"><script defer src="/'+ui.url+'"></script>'
    }
    if(request.page==='alive'&&tail.includes('id="aliveinfo"')){
      const js=this.#packed.get('survivors@'+request.language)!
      const style=this.#packed.get('survivor-style@'+request.language)!
      head+='<link rel="stylesheet" href="/'+style.url+'"><script defer src="/'+js.url+'"></script>'
    }
    // All four layouts include the same task controls. The bundle contains
    // no per-player data, and its content hash changes with the locale.
    const marker='<link rel="stylesheet" href="/shell/panel.css"><script defer src="/shell/panel.js"></script>'
    if(tail.includes(marker)){
      const style=this.#packed.get('panel-style@'+request.language)!
      const panel=this.#packed.get('panel@'+request.language)!
      tail=tail.replace(marker,'')
      head+='<link rel="stylesheet" href="/'+style.url+'"><script defer src="/'+panel.url+'"></script>'
    }
    return head+tail
  }
}
