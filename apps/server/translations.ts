import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {translationSchema,translationLanguages as locales,reviewIssue,type TranslationRow,type TranslationPack,type ReviewState} from '../../packages/protocol/translations.ts'
import {assertLabel,labelFile} from './catalog.ts'

type Flags=Record<string,{state?:ReviewState,code?:string,description?:string}>
type TextFile=Record<string,string>
type UiFile=Record<string,[string,string,string]>
export class TranslationProblem extends Error{}
export type BulkDraft={file:string,body:string,revision:string}
const hash=(text:string)=>createHash('sha256').update(text).digest('hex')
function fingerprint(r:TranslationRow){
  return hash(JSON.stringify([r.id,r.group,r.code,r.state,r.description,...locales.map(lang=>r[lang])])).slice(0,32)
}
export function toJson(pack:TranslationPack){
  return '{\n  "format": "'+translationSchema+'",\n  "rows": [\n'+pack.rows.map(row=>'    '+JSON.stringify(row)).join(',\n')+'\n  ]\n}\n'
}
export function allTranslations(root:string){
  const base=path.join(root,'resources')
  const sources=new Map<string,{text:string,data:unknown}>()
  function source<T>(name:string):T{
    if(!sources.has(name)){
      const text=fs.readFileSync(path.join(base,name),'utf8').replace(/^\uFEFF/,'')
      sources.set(name,{text,data:JSON.parse(text)})
    }
    return sources.get(name)!.data as T
  }
  const flags=source<Flags>('review.json')
  const entries=new Map<string,TranslationRow>()
  function add(id:string,group:string,values:string[]){
    if(entries.has(id))throw new TranslationProblem('重复编号 '+id)
    const info=flags[id]
    const row:TranslationRow={
      id,group,code:info?.code??'','zh-Hans':values[0], 'zh-Hant':values[1],en:values[2],
      state:info?.state??(group.startsWith('ui/')?'初稿':'待校'),description:info?.description??'',revision:''
    }
    const error=reviewIssue(row,row)
    if(error)throw new TranslationProblem(id+' '+error)
    row.revision=fingerprint(row)
    entries.set(id,row)
  }
  for(const group of source<{groups:string[]}>('languages.json').groups){
    if(!/^(?:names|messages)\/[\w-]+(?:\/[\w.-]+)?$/.test(group)||group.includes('..'))throw new TranslationProblem('无效分组')
    const data=locales.map(lang=>source<TextFile>(labelFile(group,lang)))
    for(const id of Object.keys(data[0])){
      const values=data.map(part=>part[id])
      for(const value of values)assertLabel(id,value)
      add(id,group,values)
    }
  }
  for(const file of fs.readdirSync(path.join(base,'ui')).filter(n=>/^[\w-]+\.json$/.test(n)).sort()){
    const group='ui/'+file.slice(0,-5),data=source<UiFile>('ui/'+file)
    for(const [key,values] of Object.entries(data))add(group+'/'+key,group,values)
  }
  const pack:TranslationPack={format:translationSchema,rows:[...entries.values()]}
  return {pack,plan(input:unknown){
    if(!input||typeof input!=='object'||!('format' in input&&input.format===translationSchema&&'rows' in input&&Array.isArray(input.rows)))
      throw new TranslationProblem('请选择 BUFFALO 译名表或修订文件。')
    const seen=new Set<string>(),changed=new Set<string>()
    let count=0
    const saved=new Map<string,unknown>()
    function writable<T>(file:string){
      if(!saved.has(file))saved.set(file,structuredClone(source<T>(file)))
      changed.add(file)
      return saved.get(file) as T
    }
    for(const row of input.rows as TranslationRow[]){
      const id=row?.id
      const old=entries.get(id)
      if(!old)throw new TranslationProblem('找不到对应的文字编号。')
      if(seen.has(id))throw new TranslationProblem('重复编号 '+id)
      seen.add(id)
      const issue=reviewIssue(row,old)
      if(issue)throw new TranslationProblem(id+' '+issue)
      const value=fingerprint(row)
      // An untouched row from an older full export must never revert a newer
      // site edit. An already-applied patch can be submitted again safely.
      if(row.revision===value||value===old.revision)continue
      if(row.revision!==old.revision)throw new TranslationProblem(id+' 已被其他人修改，请从站点重新导出再合并。')
      count++
      if(row.state!==old.state||row.description!==old.description){
        const info=writable<Flags>('review.json')
        info[id]={...info[id],state:row.state,description:row.description}
      }
      for(const [offset,language] of locales.entries()){
        if(row[language]===old[language])continue
        if(old.group.startsWith('ui/')){
          const file=old.group+'.json'
          writable<UiFile>(file)[id.slice(old.group.length+1)][offset]=row[language]
        }else{
          assertLabel(id,row[language])
          writable<TextFile>(labelFile(old.group,language))[id]=row[language]
        }
      }
    }
    const changes:BulkDraft[]=[]
    for(const file of changed){
      const record=sources.get(file)!
      changes.push({file,body:JSON.stringify(saved.get(file),null,2)+'\n',revision:hash(record.text)})
    }
    return {checked:seen.size,count,changes}
  }}
}
