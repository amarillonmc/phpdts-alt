import fs from 'node:fs'
import path from 'node:path'
import {build} from './build.mjs'
import {audioDocument} from './audio-index.mjs'
import {review} from './locale/review.mjs'
import {checkReferences} from './locale/references.mjs'
import {runtime,version,checksum,platforms} from './runtime.mjs'
import {writeTar,writeZip} from './archive.mjs'

const read=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const args=process.argv.slice(2)
console.log('Checked locale references',checkReferences())
const outputs=args.includes('--built')?read('dist/files.json'):await build()
const select=args.find(x=>Object.hasOwn(platforms,x))
const base=new Map()
function addTree(map,source,destination,allowed){
  for(const f of fs.readdirSync(source,{withFileTypes:true})){
    if(f.name.startsWith('.'))continue
    const host=path.join(source,f.name)
    const key=destination?destination+'/'+f.name:f.name
    if(f.isDirectory())addTree(map,host,key,allowed)
    else if(!f.isFile()||!allowed.test(key))throw Error('Unlisted distribution file '+key)
    else if(/\.(?:cmd|ps1)$/.test(f.name))map.set(key,()=>fs.readFileSync(host,'utf8').replace(/\r?\n/g,'\r\n'))
    else if(/\.(?:sh|service)$/.test(f.name))map.set(key,()=>fs.readFileSync(host,'utf8').replace(/\r\n/g,'\n'))
    else map.set(key,host)
  }
}
for(const f of outputs){
  if(!/^(?:notices\.txt|files\.json|[\w-]+\.mjs)$/.test(f))throw Error('Bad build output '+f)
  base.set('dist/'+f,'dist/'+f)
}
for(const name of read('resources/static.json')){
  if(name.startsWith('.')||name.startsWith('/')||name.includes('..')||/\.php|\.htaccess|\.sql|\.(?:mp3|ogg)$|^audio\//i.test(name))throw Error('Unexpected public asset '+name)
  const file='public/'+name
  if(!fs.lstatSync(file).isFile())throw Error('Not a regular asset: '+file)
  base.set(file,file)
}
addTree(base,'public/shell','public/shell',/\.(?:css|js|woff2|webp|svg|png)$/)
addTree(base,'licenses','licenses',/\.txt$/)
addTree(base,'resources','resources',/\.(?:csv|pack|json)$/)
base.set('nginx.location.conf','deploy/nginx.location.conf')
base.set('INSTALL.md','deploy/INSTALL.md')
const audio=audioDocument()
base.set('AUDIO.md',()=>audio)
base.set('TERMS.md','docs/glossary.md')
for(const doc of ['content','verification'])if(fs.existsSync('docs/'+doc+'.md'))base.set(doc+'.md','docs/'+doc+'.md')
await review()
for(const f of ['translations.html','translations.json'])if(fs.existsSync('artifacts/'+f))base.set(f,'artifacts/'+f)
const manifest=[]
fs.mkdirSync('artifacts',{recursive:true})
for(const platform of select?[select]:Object.keys(platforms)){
  const win=platform==='win-x64'
  const dist=await runtime(platform)
  const files=new Map(base)
  files.set('runtime/'+(win?'node.exe':'node'),dist.binary)
  files.set('licenses/Node.txt',dist.license)
  addTree(files,'deploy/'+(win?'windows':'linux'),'',/\.(?:service|cmd|sh|cs|ps1)$/)
  const pkg=read('package.json')
  const info={
    name:'BUFFALO',version:pkg.version,platform,source:'f9b507c8e0b8f15c4abaec91c9982c7530642c29',
    node:version,distributionSHA256:dist.sha256
  }
  files.set('release.json',()=>JSON.stringify(info,null,2)+'\n')
  const name='BUFFALO-'+pkg.version+'-'+(win?'windows-server-x64.zip':'baota-linux-x64.tar.gz')
  const dest='artifacts/'+name
  const temp=dest+'.'+process.pid+'.part'
  console.log('Writing',name,files.size+1,'files')
  if(win)writeZip(temp,files)
  else await writeTar(temp,files)
  const digest=await checksum(temp)
  fs.renameSync(temp,dest)
  const line=digest+'  '+name+'\n'
  fs.writeFileSync(dest+'.sha256',line)
  manifest.push(line)
  console.log(line.trim(),fs.statSync(dest).size,'bytes')
}
if(!select)fs.writeFileSync('artifacts/SHA256SUMS',manifest.join(''))
