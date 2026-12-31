import fs from 'node:fs'
import path from 'node:path'
import * as R from './values.mjs'

// Music is optional. Only activate numbered local files in published slots.
// The three older sets have identical titles through 123. Their empty slot
// 124 does not correspond to BUFFALO 124. FCG has its own numbering.
export const olderSets=['LAIKAADVENT','RAIDCAGEDBIRD','YELLOWKNIFE']
export const cardEvents={opponent_20:6,victory:7,defeat:8}
const formats={mp3:'audio/mpeg',ogg:'audio/ogg'}
function supported(group,id){
  return group==='BUFFALO'?id<=132:group==='FCG'?id>=1&&id<=8:olderSets.includes(group)&&id<124
}

export class LocalAudio{
  files=new Set()
  slots=new Map()
  constructor(root){
    const dir=path.join(root,'public','audio')
    if(!fs.existsSync(dir)||!fs.lstatSync(dir).isDirectory())return
    for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
      if(!entry.isFile())continue
      const {name}=entry
      const m=/^([A-Z]+)-(0|[1-9]\d{0,2})\.(mp3|ogg)$/.exec(name)
      if(!m||!supported(m[1],Number(m[2])))continue
      const info=fs.lstatSync(path.join(dir,name))
      if(!info.isFile()||!info.size)continue
      const key=m[1]+'-'+m[2]
      this.files.add('audio/'+name)
      if(m[3]==='mp3'||!this.slots.has(key))this.slots.set(key,{name,type:formats[m[3]]})
    }
  }
  track(group,id){
    return this.slots.get(group+'-'+id)??(olderSets.includes(group)&&Number(id)<124?this.slots.get('BUFFALO-'+id):undefined)
  }
  apply(group,tracks,events){
    const cards=group==='FCG'
    if(!cards&&!this.slots.size)return
    for(const id of R.keys(tracks)){
      const file=this.track(group,id)
      if(!file&&!cards)continue
      R.put(tracks[id],'url',file?(cards?'':'/audio/')+file.name:'')
      if(file)R.put(tracks[id],'type',file.type)
    }
    if(cards)for(const [event,id] of Object.entries(cardEvents)){
      R.put(events,event,this.track('FCG',id)?.name??'')
    }
  }
}
