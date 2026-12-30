import fs from 'node:fs/promises'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {createReadStream,createWriteStream} from 'node:fs'
import {pipeline} from 'node:stream/promises'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'

export const version='26.15.1'
// Pinned from https://nodejs.org/dist/v26.15.1/SHASUMS256.txt
export const platforms={
  'win-x64':{type:'zip',sha256:'d2547f11d5f9b9d227c73ae32ce7c47ea9acfdf1fe77421268909c5e0c37de1e',bin:'node.exe'},
  'linux-x64':{type:'tar.gz',sha256:'1866b4e5a0116e006cdffd40c32980429760613406df18fa5e8900efd0a662cd',bin:'bin/node'}
}
export async function checksum(file){
  const hash=createHash('sha256')
  for await(const chunk of createReadStream(file))hash.update(chunk)
  return hash.digest('hex')
}
export async function runtime(platform,cache='.work/runtimes'){
  if(!Object.hasOwn(platforms,platform))throw Error('Unsupported runtime')
  const {type,sha256,bin}=platforms[platform]
  const folder='node-v'+version+'-'+platform
  const name=folder+'.'+type
  const file=path.resolve(cache,name)
  await fs.mkdir(cache,{recursive:true})
  const hash=await checksum(file).catch(e=>{if(e.code!=='ENOENT')throw e})
  if(hash!==sha256){
    console.log('Fetching',name)
    const result=await fetch('https://nodejs.org/dist/v'+version+'/'+name,{redirect:'error',signal:AbortSignal.timeout(360000)})
    if(!result.ok)throw Error('Node distribution returned '+result.status)
    const part=file+'.'+process.pid+'.part'
    await pipeline(result.body,createWriteStream(part,{flags:'wx'}))
    if(await checksum(part)!==sha256)throw Error('Incorrect checksum for '+name)
    await fs.rename(part,file)
  }
  const picked=[folder+'/'+bin,folder+'/LICENSE']
  if(process.platform!=='win32'&&type==='zip')execFileSync('unzip',['-oq',file,...picked,'-d',cache])
  else execFileSync('tar',['-xf',file,'-C',cache,...picked],{windowsHide:true})
  const [binary,license]=picked.map(f=>path.resolve(cache,f))
  console.log('Verified',name,sha256)
  return {binary,license,sha256}
}
if(pathToFileURL(process.argv[1]||'').href===import.meta.url)for(const platform of Object.keys(platforms))await runtime(platform)
