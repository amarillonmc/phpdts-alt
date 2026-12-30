// Import only published client assets and tabular data from the supplied source.
import {dir,files} from './files.mjs'
import fs from 'node:fs'
import path from 'node:path'
const out=path.resolve('public')
function write(f,data,overwrite=true){
  if(!overwrite&&fs.existsSync(f))return
  fs.mkdirSync(path.dirname(f),{recursive:true})
  fs.writeFileSync(f,data)
}
const all=[]
let bytes=0
for(const f of fs.readdirSync(dir,{recursive:true}).map(x=>x.replaceAll('\\','/')).sort()){
  if(!/^(?:BRLOGO\.jpg|favicon\.ico|(?:img|include|map|gamedata|templates)\/)/.test(f))continue
  if(!/\.(?:css|js|ico|gif|png|jpg|webp|svg|mp4|glb|woff2|jpeg)$/i.test(f))continue
  if(/\/tests\/|\/luluxia\/|^include\/(?:game|record|pako|javascript\/jquery\.min)\.js$|\.bak\./i.test(f))continue
  const p=path.join(out,f)
  const src=path.join(dir,f)
  fs.mkdirSync(path.dirname(p),{recursive:true})
  if(!fs.existsSync(p)||process.argv.includes('--overwrite'))fs.copyFileSync(src,p)
  all.push(f);bytes+=fs.statSync(p).size
}
const data={}
for(const {file,t,csv} of files()){
  if(!csv)continue
  const key=file.replace(/^gamedata\//,'').replace(/\.php$/,'.csv')
  const header=t.includes('?>')?t.slice(0,t.indexOf('?>')+2):''
  const lines=header.split('\n').length-1
  const content=t.slice(header.length).replace(/^\s*\n/,'')
  data[file]={file:'tables/'+key,skip:header?lines+1:0}
  write('resources/'+data[file].file,content,false)
}
for(const f of ['gamedata/paperdoll/catalog.json','gamedata/ruleset/ELEVATOR/cache/items.json']){
  data[f]={file:f.replace('gamedata/',''),skip:0}
  write('resources/'+data[f].file,fs.readFileSync(path.join(dir,f)),false)
}
const b=fs.readFileSync(dir+'/gamedata/build_assets/tiles.pack.php')
b.fill(0,0,b.indexOf('?>')+2)
data['gamedata/build_assets/tiles.pack.php']={file:'build/tiles.pack',binary:true}
write('resources/build/tiles.pack',b)
write('resources/index.json',JSON.stringify(data,null,2)+'\n')
write('resources/static.json',JSON.stringify(all,null,2)+'\n')
write('licenses/PHPDTS.txt',fs.readFileSync(dir+'/LICENSE'))
for(const f of ['img/assets/font/OFL.txt','img/assets/font/Vonwaon_license.txt','gamedata/ruleset/ELEVATOR/img/ASSETS.txt','gamedata/ruleset/FLASH/img/ASSETS.txt'])
  write('licenses/'+f.replaceAll('/','-'),fs.readFileSync(dir+'/'+f))
console.log('Assets',all.length,Math.round(bytes/1048576)+' MiB','resources',Object.keys(data).length)
