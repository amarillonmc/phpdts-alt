import {BlockList,isIP} from 'node:net'
import path from 'node:path'
import fs from 'node:fs'
import {z} from 'zod'
import type {Draft} from './content.ts'
import {Notice} from './contracts.ts'

const rule=z.string().min(1).max(256)
const shape=z.object({namePatterns:z.array(rule).max(512),ipRanges:z.array(rule).max(4096)}).strict()
export class Registration{
  #addresses=new BlockList()
  #patterns:RegExp[]=[]
  constructor(root:string,draft?:Draft){
    const content=draft?.file==='registration.json'?draft.body:fs.readFileSync(path.join(root,'resources/registration.json'),'utf8')
    const data=shape.parse(JSON.parse(content.replace(/^\uFEFF/,'')))
    for(const text of data.namePatterns){
      if(/\\[1-9]|\(\?|\(\*|[()]/.test(text))throw new Error('Use plain character classes for name restrictions')
      this.#patterns.push(new RegExp(text.normalize('NFKC'),'iu'))
    }
    for(const text of data.ipRanges){
      const parts=text.split('/')
      if(parts.length>2||!parts[0]||!isIP(parts[0]))throw Error('Use an IP address or subnet')
      const ip=parts[0],type=isIP(ip)===6?'ipv6':'ipv4'
      if(parts.length===1)this.#addresses.addAddress(ip,type)
      else{
        if(!/^\d{1,3}$/.test(parts[1]!))throw Error('Use a numeric prefix')
        this.#addresses.addSubnet(ip,Number(parts[1]),type)
      }
    }
  }
  check(name:string,ip:string){
    const normalized=name.normalize('NFKC')
    if(normalized.length>60||this.#patterns.some(r=>r.test(normalized)))throw new Notice('bad_name')
    this.checkAddress(ip)
  }
  checkAddress(ip:string){
    const type=isIP(ip)
    if(type&&this.#addresses.check(ip,type===6?'ipv6':'ipv4'))throw new Notice('address_blocked',403)
  }
}
