import fs from 'node:fs'
import {roseMask} from '../../packages/engine/clues.mjs'
import {termId} from '../../packages/engine/events.mjs'
import {EventText} from './events.ts'
import {typewriter} from './typewriter.ts'
import {attachGoals} from './goals.ts'
import path from 'node:path'
import {languages,Notice,value,type Language,type Fields,type Request,type Response} from './contracts.ts'

type Labels=Record<string,string>
type LangMap<T>=Record<Language,T>
type Manifest={locales:Language[],groups:string[]}
const byLanguage=<T>(fn:(lang:Language)=>T)=>Object.fromEntries(languages.map(l=>[l,fn(l)])) as LangMap<T>
const load=<T>(file:string)=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')) as T
const idPattern=/^(?:[a-z]\d{5}|\d{6})$/
const markers=/[⟦⟧⟪⟫⟬⟭]|\\+u27e[67abcd]|%e2%9f%a[67abcd]/iu
const roseCodes=/(?:⟪|\\+u27ea|%e2%9f%aa)rose(\d{5})(?:⟫|\\+u27eb|%e2%9f%ab)/giu
const dateValues=/(?:⟪|\\+u27ea|%e2%9f%aa)(\d{6})(?:⟫|\\+u27eb|%e2%9f%ab)~(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)~/giu
const submitted=/(?:⟬|\\+u27ec|%e2%9f%ac)r\d{1,15}(?:⟭|\\+u27ed|%e2%9f%ad)/giu
const tokens=/(?:⟦|⟪|\\+u27e[6a]|%e2%9f%a[6a])([a-z]\d{5}|\d{6})(?:⟧|⟫|\\+u27e[7b]|%e2%9f%a[7b])/giu
// English needs spaces across interpolation boundaries, including an inline
// colour change. Never walk across block tags, alter player input or split IDs.
// Command JSON may encode the slash in a closing tag (e.g. <\/b>).
const englishTokens=new RegExp(tokens.source+String.raw`((?:<\\*/(?:span|b|i|em|strong|a|kbd)>)*)([。？！：，；]?)`,'giu')
const punctuation:Record<string,string>={'。':'.','？':'?','！':'!', '：':': ', '，':', ', '；':'. '}
const leftInline=/(?:<(?:\\*\/)?(?:span|b|i|em|strong|a|kbd)(?:\s+[^>]{0,192})?>)+$/i
const rightInline=/^(?:<(?:\\*\/)?(?:span|b|i|em|strong|a|kbd)(?:\s+[^>]{0,192})?>)+/i
const wordOrPunctuation=/[\p{Letter}\p{Number}\])!?:;,.%·—】》」』”’☆★×]/u
const wordOrSymbol=/[\p{Letter}\p{Number}(“‘·—【「《『☆★■◎✦◆×]/u
function english(s:string,labels:Labels){
  let last=-1,tail='',lastItem=false
  return s.replace(englishTokens,(full:string,id:string,tags:string,mark:string,offset:number)=>{
    const text=labels[id]
    if(text===undefined)throw Error('Missing translation '+id)
    const end=offset+full.length
    if(full.startsWith('%'))return encodeURIComponent(text)+tags+mark
    // m00008 is the paired frame around an Echo Weapon name. Do not
    // insert a space between the player's final letter and the closing mark.
    if(id==='m00008'||id.startsWith('g')||id.startsWith('h'))return text+tags+mark
    let a=offset,b=end
    if(s[a-1]==='>')a-=leftInline.exec(s.slice(Math.max(0,a-256),a))?.[0].length??0
    if(s[b]==='<')b+=rightInline.exec(s.slice(b,b+256))?.[0].length??0
    const adjacent=offset===last||a===last
    let before=adjacent?tail:(s[a-1]??'')
    // Item labels are whole names, even when framed by custom glyphs or
    // emoji. Treat them as words without splitting UTF-16 surrogate pairs.
    const item=id[0]==='i'
    let previousItem=adjacent&&lastItem
    const after=s[b]??''
    // A translated tooltip between consecutive words has its own token.
    // Read the preceding label outside the tag, not the tooltip’s last word.
    if(a>=8 && (before==='⟫'||before==='⟧') && (s[a-8]==='⟪'||s[a-8]==='⟦')){
      previousItem=s[a-7]==='i'
      before=labels[s.slice(a-7,a-1)]?.at(-1)??before
    }
    const pre=(item||wordOrSymbol.test(text[0]!))&&(previousItem||wordOrPunctuation.test(before))?' ':''
    const signedValue=(after==='+'||after==='-'||after==='−')&&/[0-9]/.test(s[b+1]??'')&&b!==end
    const post=!mark&&(item||wordOrPunctuation.test(text.at(-1)!))&&(signedValue||wordOrSymbol.test(after)||text.endsWith(':')&&b!==end&&s[end]==='<'&&s[end+1]!=='/'&&s[end+1]!=='\\')?' ':''
    const suffix=punctuation[mark]??mark
    last=end
    lastItem=item&&!suffix&&!post
    tail=(suffix||post||text).at(-1)!
    return pre+text+post+tags+suffix
  })
}
const hanRun=/[\p{Script=Han}々ー・「」『』，。？！：、；“”《》【】（）…～—￥×％]+/gu
// Public help tables are cached before localization. Bind complete sentences
// only to the engine's quantity/location markers, never to player text.
const dropLine=/(?:(\d{1,5})⟪010133⟫|⟪022781⟫)(?:(⟪014713⟫)|⟪019728⟫(⟪\d{6}⟫|⟦[a-z]\d{5}⟧))?⟪011871⟫(\d{1,9})⟪007061⟫/g
const shopLine=/(\d{1,5})⟪015858⟫\((\d{1,14})⟪000047⟫\)/g
const normalize=(s:string)=>s.normalize('NFKC').toLowerCase().trim().replace(/[\u2018\u2019]/g,"'").replace(/\s+/g,' ')
const quotes=(s:string)=>s.replaceAll("'∞'","‘∞’").replace(/'/g,'’').replace(/"/g,'”')
const refs=(id:string)=>'⟦'+id+'⟧'
export const labelFile=(group:string,language:Language)=>group.replace('/','/'+language+'/')+'.json'
export function assertLabel(id:string,caption:unknown):asserts caption is string{
  if(!idPattern.test(id)||typeof caption!=='string'||!caption.length||caption.length>4096||
      /[<>\u0000-\u001f\u007f\u2028\u2029\\\x60{}]/u.test(caption)||markers.test(caption))
    throw Error('Invalid plain-text caption '+id)
}
function safeAliases(){
  // BUFFALO contains separate entries differing only in case, full-width
  // signs or a trailing space. Prefer the actual label and never guess a tie.
  const exact=new Map<string,string>()
  const folded=new Map<string,string>()
  function addTo(map:Map<string,string>,key:string,token:string){
    const entry=map.get(key)
    map.set(key,entry==null||entry===token?token:'')
  }
  return {
    add(name:string,token:string){
      addTo(exact,name,token)
      addTo(folded,normalize(name),token)
    },
    get(name:string){return exact.get(name)??exact.get(name.trim())??folded.get(normalize(name))??''},
    ambiguous(name:string){return (exact.get(name)??exact.get(name.trim())??folded.get(normalize(name)))===''}
  }
}
function checkInput(data:unknown,level=0):void{
  if(level>12)throw new Notice('nesting')
  if(typeof data==='string'){
    if(markers.test(data))throw new Notice('field_value')
  }else if(data&&typeof data==='object'){
    for(const [k,v] of Object.entries(data)){
      if(markers.test(k))throw new Notice('field_name')
      if(level||!['password','pass','opass','npass','rnpass'].includes(k))checkInput(v,level+1)
    }
  }
}
const canonicalName=(key:string,entry?:{canonical?:string})=>entry?.canonical||refs(key)
export class Catalog{
  readonly labels=byLanguage<Labels>(()=>Object.create(null))
  readonly items=byLanguage(()=>safeAliases())
  readonly canonical=new Map<string,string>()
  readonly songs=byLanguage(()=>safeAliases())
  readonly groups:string[]
  readonly root:string
  readonly client:Record<string,Labels>
  readonly notices:Record<string,[string,string,string]>
  readonly duels:LangMap<string>
  readonly city:LangMap<string>
  readonly songPanel:LangMap<string>
  readonly fireseedPanel:LangMap<string>
  readonly questPanel:LangMap<string>
  readonly typing:LangMap<string>
  readonly appearance:LangMap<string>
  readonly eventText:EventText
  readonly spawns:Record<string,[string,string,string]>
  readonly source=new Map<string,string>()
  #clientScripts=byLanguage(()=>new Map<string,string>())
  constructor(root:string,change?:{file:string,body:string}){
    this.root=root
    const base=path.join(root,'resources')
    const manifest=load<Manifest>(path.join(base,'languages.json'))
    this.groups=manifest.groups
    for(const group of this.groups){
      if(!/^(?:names|messages)\/[\w-]+(?:\/[\w.-]+)?$/.test(group)||group.includes('..'))throw Error('Invalid locale group')
      let ids:string[]=[]
      for(const lang of languages){
        const file=labelFile(group,lang)
        const body:Labels=change?.file===file?JSON.parse(change.body):load<Labels>(path.join(base,file))
        if(lang==='zh-Hans')ids=Object.keys(body)
        if(Object.keys(body).length!==ids.length)throw Error('Unequal label count in '+group+'/'+lang)
        const dest=this.labels[lang]
        for(const id of ids){
          const caption=body[id]
          assertLabel(id,caption)
          if(dest[id]!=null)throw Error('Duplicate label '+id)
          dest[id]=quotes(caption)
          if(lang==='zh-Hans')this.source.set(id,group)
        }
      }
    }
    const items:Record<string,{canonical?:string}>=change?.file==='traits/items.json'?JSON.parse(change.body):load(path.join(base,'traits/items.json'))
    for(const lang of languages)for(const [id,caption] of Object.entries(this.labels[lang])){
      if(id.startsWith('i')){
        const name=canonicalName(id,items[id])
        this.canonical.set(id,name)
        this.items[lang].add(caption,name)
      }
      if(id.startsWith('s')){
        this.songs[lang].add(caption,refs(id))
        this.items[lang].add('【'+caption+'】','【'+refs(id)+'】')
      }
    }
    const goals:Record<string,string[]>=change?.file==='ui/goals.json'?JSON.parse(change.body):load(path.join(base,'ui/goals.json'))
    attachGoals(goals,languages.map(lang=>this.labels[lang]))
    const album:Record<string,string[]>=change?.file==='ui/album.json'?JSON.parse(change.body):load(path.join(base,'ui/album.json'))
    const cards=['p00001','p00002','p00003','p00004','p00005','p00006','p61100','p61110','p61120',...Array.from({length:45},(_,i)=>'p'+(630+i)+'00')]
    if(Object.keys(album).length!==cards.length)throw Error('Invalid card count')
    for(const id of cards){
      const row=album[id]
      if(!Array.isArray(row)||row.length!==languages.length)throw Error('Invalid card '+id)
      for(const [i,lang] of languages.entries()){
        const text=row[i]
        assertLabel(id,text)
        this.labels[lang][id]=quotes(text)
      }
    }
    const terms:Record<string,string[]>=change?.file==='ui/terms.json'?JSON.parse(change.body):load(path.join(base,'ui/terms.json'))
    for(const code of ['E04','E09','F18'])if(!Object.hasOwn(terms,code))throw Error('Missing core term '+code)
    for(const [code,row] of Object.entries(terms)){
      if(!Array.isArray(row)||row.length!==languages.length)throw Error('Invalid glossary row '+code)
      const id=termId(code)
      for(const [j,lang] of languages.entries()){
        const text=row[j]
        if(Object.hasOwn(this.labels[lang],id))throw Error('Repeated glossary ID '+code)
        assertLabel(id,text)
        this.labels[lang][id]=quotes(text)
      }
    }
    const guide:Record<string,string[]>=change?.file==='ui/guide.json'?JSON.parse(change.body):load(path.join(base,'ui/guide.json'))
    const captions=Object.keys(guide).length
    if(captions<24)throw Error('Incomplete guide captions')
    for(let i=1;i<=captions;i++){
      const id='q'+String(i).padStart(5,'0')
      const row=guide[id]
      if(!Array.isArray(row)||row.length!==languages.length)throw Error('Missing guide caption '+id)
      for(const [j,lang] of languages.entries()){
        const text=row[j]
        assertLabel(id,text)
        this.labels[lang][id]=quotes(text)
      }
    }
    const events=change?.file==='ui/events.json'?JSON.parse(change.body):load<Record<string,string[]>>(path.join(base,'ui/events.json'))
    this.eventText=new EventText(events)
    const wardrobe=change?.file==='paperdoll/catalog.json'?change.body:fs.readFileSync(path.join(base,'paperdoll/catalog.json'),'utf8').replace(/^\uFEFF/,'')
    const typing=change?.file==='ui/typewriter.json'?JSON.parse(change.body):load(path.join(base,'ui/typewriter.json'))
    const browserTemplates=(file:string)=>{
      const templates:Record<string,[string,string,string]>=change?.file===file?JSON.parse(change.body):load(path.join(base,file))
      return byLanguage(lang=>{
        const labels:Labels=Object.create(null)
        for(const [key,row] of Object.entries(templates)){
          const template=row[languages.indexOf(lang)]
          if(!/^[a-zA-Z0-9._-]+$/.test(key)||typeof template!=='string'||!template||/[<>\u0000\u2028\u2029]/.test(template))throw Error('Invalid template '+file+' '+key)
          labels[key]=template
        }
        return JSON.stringify(labels)
      })
    }
    this.duels=browserTemplates('ui/duels.json')
    this.city=browserTemplates('ui/city.json')
    this.songPanel=browserTemplates('ui/song-panel.json')
    this.fireseedPanel=browserTemplates('ui/fireseeds.json')
    this.questPanel=browserTemplates('ui/quest-panel.json')
    this.typing=byLanguage(lang=>typewriter(typing,languages.indexOf(lang)))
    this.appearance=byLanguage(lang=>{
      const text=this.render(wardrobe,lang)
      JSON.parse(text)
      return text
    })
    this.client=load<Record<string,Labels>>(path.join(base,'client-labels.json'))
    this.spawns=change?.file==='ui/spawns.json'?JSON.parse(change.body):load(path.join(base,'ui/spawns.json'))
    for(const id of ['start','wave','each','count','location','shop','shopStart']){
      const row=this.spawns[id]
      if(!Array.isArray(row)||row.length!==3||row.some(text=>typeof text!=='string'||!text||/[<>\u0000-\u001f\u007f\\\x60⟦⟧⟪⟫]/u.test(text)))throw Error('Invalid spawn template '+id)
    }
    this.notices=change?.file==='ui/notices.json'?JSON.parse(change.body):load(path.join(base,'ui/notices.json'))
    for(const key of ['invalid','created','back','home',...Object.keys(this.notices)]){
      const triple=this.notices[key]
      if(!Array.isArray(triple)||triple.length!==3||triple.some(t=>typeof t!=='string'||!t||/[<>\u0000⟦⟧⟪⟫]/.test(t)))throw Error('Invalid notice '+key)
    }
  }
  title(lang:Language,id:string){
    const text=this.labels[lang][id]
    if(text===undefined)throw Error('Missing translation '+id)
    return text
  }
  private supplyLines(s:string,lang:Language){
    const idx=languages.indexOf(lang)
    const format=(id:string,data:Record<string,string>={})=>quotes(this.spawns[id]![idx]!).replace(/\{(\w+)\}/g,(_,key:string)=>data[key]??'')
    const waveText=(wave:string)=>wave==='0'?format('start'):!wave?format('each'):format('wave',{wave})
    return s.replace(dropLine,(_,wave,random,place,count)=>{
      const where=place||random
      return format(where?'location':'count',{when:waveText(wave),count,where})
    }).replace(shopLine,(_,wave,price)=>format(wave==='0'?'shopStart':'shop',{when:waveText(wave),price}))
  }
  render(s:string,lang:Language){
    if(!markers.test(s))return s
    if(/rose\d{5}/i.test(s))s=s.replace(roseCodes,(all,id)=>{
      const mask=roseMask(this.title(lang,'i'+id),lang)
      return all.startsWith('%')?encodeURIComponent(mask):mask
    })
    if(s.includes('~'))s=s.replace(dateValues,(all,id,Y,m,d,H,i,sec)=>{
      const fields:Record<string,string>={Y,m,d,H,i,s:sec}
      const text=this.title(lang,id).replace(/[YmdHis]/g,key=>fields[key]!)
      return all.startsWith('%')?encodeURIComponent(text):text
    })
    if(s.includes('r000')||s.includes('r99999'))s=this.eventText.render(s,lang)
    if(s.includes('⟪007061⟫')||s.includes('⟪015858⟫'))s=this.supplyLines(s,lang)
    s=s.replace(submitted,'')
    if(lang==='en')return english(s,this.labels[lang])
    return s.replace(tokens,(entry:string,id:string)=>{
      const name=this.title(lang,id)
      return entry.startsWith('%')?encodeURIComponent(name):name
    })
  }
  response(req:Request,result:Response){
    if(typeof result.data!=='string'||!markers.test(result.data))return result
    let body=result.data
    // Select controls submit a language-independent song key. Free-text
    // inputs such as a custom name are interpreted only at their own boundary.
    body=body.replace(/(value=\\?["'])(?:⟦|\\+u27e6)(s\d{5})(?:⟧|\\+u27e7)(?=\\?["'])/gi,'$1$2')
    return {...result,data:this.render(body,req.language)}
  }
  validate(req:Request){
    checkInput(req.get)
    checkInput(req.post)
    if(req.raw){
      if(markers.test(req.raw))throw new Notice('field_value')
      let json:unknown
      try{json=JSON.parse(req.raw)}catch{throw new Notice('field_value')}
      checkInput(json)
    }
  }
  recipe(post:Fields,lang:Language,approved:{iid:unknown,itm:unknown}[]):Fields{
    const result={...post}
    const aliases=safeAliases()
    const products=new Map<string,string>()
    for(const row of approved){
      const label=String(row.itm)
      const canonical=label+'⟬r'+row.iid+'⟭'
      products.set('@r'+row.iid,canonical)
      aliases.add(label,canonical)
    }
    for(let i=0;i<5;i++){
      const name='vsname'+i
      const raw=value(post,name)
      if(!raw.trim())continue
      const direct=raw.trim().replace(/^@/,'')
      const selected=products.get(raw.trim())
      if(!selected&&/^@r\d+$/u.test(raw.trim()))throw new Notice('recipe_unknown')
      const builtin=this.canonical.get(direct)||this.items[lang].get(raw)
      if(!selected&&!builtin&&aliases.ambiguous(raw))throw new Notice('recipe_ambiguous')
      result[name]=selected||builtin||aliases.get(raw)||raw.trim()
    }
    return result
  }
  command(post:Fields,lang:Language):Fields{
    const out={...post}
    const song=value(post,'songkind')
    if(song){
      const id=/^s\d{5}$/.test(song)&&this.labels[lang][song]?refs(song):this.songs[lang].get(song)
      if(!id)throw new Notice('field_value')
      out.songkind=id
    }
    // A Ventriloquism menu mixes song IDs with fixed signals (G, D, F,
    // birdsong and random). Only song IDs need an internal reference.
    const sound=value(post,'tl_v_sound')
    if(/^s\d{5}$/.test(sound)&&this.labels[lang][sound])out.tl_v_sound=refs(sound)
    if(value(post,'usemode')==='supernametag'){
      const input=value(post,'rename')
      if(input){
        const alias=(input.startsWith('@')&&this.canonical.get(input.slice(1)))||this.items[lang].get(input)
        if(alias)out.rename=alias
      }
    }
    return out
  }
  locate(names:string[],input:string,filtered:string,lang:Language){
    // The operator has paid for an exact match, including crafted names,
    // map affixes and player submissions. Never use a partial search here.
    const raw=input||filtered
    const id=/^@([nis]\d{5})$/.exec(raw.trim())?.[1]
    if(id&&this.labels[lang][id]){
      const token=id.startsWith('s')?'【'+refs(id)+'】':this.canonical.get(id)??refs(id)
      return names.includes(token)?token:''
    }
    const aliases=safeAliases()
    for(const name of names)aliases.add(this.render(name,lang),name)
    return aliases.get(raw)||(filtered!==raw?aliases.get(filtered):'')
  }
  matches(name:string,query:string,lang:Language){
    if(typeof query!=='string'||!query.trim())return false
    return normalize(this.render(name,lang)).includes(normalize(query))
  }
  script(key:string,lang:Language){
    const labels=this.client[key]
    if(!labels)return
    if(!/^[\w./-]+\.(?:js|css)$/.test(key)||key.includes('..'))throw Error('Invalid client label group')
    const cache=this.#clientScripts[lang]
    if(!cache.has(key)){
      const original=fs.readFileSync(path.join(this.root,'public',key),'utf8')
      const body=original.replace(hanRun,phrase=>labels[phrase]?this.render(labels[phrase],lang):phrase)
      cache.set(key,body.replaceAll('/* buffalo:typewriter */',()=>this.typing[lang])
        .replaceAll('/* buffalo:duels */{}',()=>this.duels[lang])
        .replaceAll('/* buffalo:city */{}',()=>this.city[lang])
        .replaceAll('__BUFFALO_SIS_TEXT__',()=>this.songPanel[lang])
        .replaceAll('__BUFFALO_SEED_TEXT__',()=>this.fireseedPanel[lang])
        .replaceAll('__BUFFALO_PANEL_TEXT__',()=>this.questPanel[lang]))
    }
    return cache.get(key)!
  }
}
