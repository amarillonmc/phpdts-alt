import fs from 'node:fs'
import path from 'node:path'
import {readJson} from './codecs.mjs'
import {assertSwatches,assertWardrobe} from '../protocol/appearance.ts'
import {keys,isRecord,copy,plain} from './values.mjs'
function json(filename){return fs.readFileSync(filename,'utf8').replace(/^\uFEFF/,'')}
export class Library{
  #data=new Map()
  constructor(root=process.cwd(),override=null){
    const dir=path.join(root,'resources')
    const manifest=JSON.parse(json(path.join(dir,'rules.json')))
    let itemKeys
    for(const {id,keys} of manifest){
      if(!/^[A-Z_0-9]+\/[\w.-]+(?:\/[\w.-]+)?$/.test(id)||id.includes('..'))throw Error('Bad content ID')
      const file='rules/'+id+'.json'
      const src=override?.file===file?override.body:json(path.join(dir,file))
      if(isDrawPool(id)&&!itemKeys){
        const items=override?.file==='traits/items.json'?override.body:json(path.join(dir,'traits/items.json'))
        itemKeys=new Set(Object.keys(JSON.parse(items)))
      }
      const data=decodeTable(id,src,keys,itemKeys)
      this.#data.set(id,data)
    }
  }
  option(id,key){
    const data=this.#data.get(id)
    return data&&Object.hasOwn(data,key)?copy(data[key]):undefined
  }
  table(id,key){
    const data=this.#data.get(id)
    if(!data||!Object.hasOwn(data,key))throw Error('Unknown rule resource '+id+'/'+key)
    return copy(data[key])
  }
}
const isDrawPool=id=>/\/random\w+_\d+$/.test(id)
function validateDraws(id,table,items){
  for(const [tier,rows] of Object.entries(plain(table))){
    if(!Array.isArray(rows)||!rows.length)throw Error('Empty gift pool '+id+'/'+tier)
    for(const [i,row] of rows.entries()){
      const [name,kind,power,quantity,effects]=Array.isArray(row)?row:[]
      const key=typeof name==='string'&&/^⟦(i\d{5})⟧$/.exec(name)?.[1]
      if(!key||items&&!items.has(key)||row.length!==5||row.some(field=>typeof field!=='string')||
        !/^(?:\w|🎆|🎲){1,30}$/u.test(kind)||!/^\d{1,9}$/.test(power)||
        !/^(?:[1-9]\d{0,8}|∞)$/.test(quantity)||/[\s<>,⟦⟧⟪⟫]/u.test(effects))
        throw Error('Invalid gift row '+id+'/'+tier+' '+(i+1))
    }
  }
}
export function decodeTable(id,source,required,items){
  if(source.includes('\0'))throw Error('Invalid character in '+id)
  let result
  try{result=readJson(source)}catch{throw Error('Invalid JSON in '+id)}
  if(!isRecord(result))throw Error('Expected object in '+id)
  for(const name of required)if(!Object.hasOwn(result,name))throw Error('Missing '+name+' in '+id)
  for(const name of keys(result))if(!required.includes(name))throw Error('Unknown group '+name+' in '+id)
  if(isDrawPool(id))validateDraws(id,result,items)
  if(id==='BUFFALO/build/selfy')assertSwatches(plain(result))
  if(id==='BUFFALO/build/selfy_seeds')assertWardrobe(plain(result.selfy_seeds))
  return result
}
let cached
export function defaults(){
  return cached??=new Library()
}
