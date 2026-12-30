import fs from 'node:fs/promises'
import path from 'node:path'
import {builtinModules} from 'node:module'
import {pathToFileURL} from 'node:url'
import {build as bundle} from 'esbuild'
import {build as web} from 'vite'

export async function build({outdir='dist'}={}){
  const files=new Set()
  await web({configFile:'apps/web/vite.config.ts',plugins:[{
    name:'buffalo-licenses',
    generateBundle(_,output){
      for(const chunk of Object.values(output))if(chunk.type==='chunk')
        for(const [id,m] of Object.entries(chunk.modules))if(m.renderedLength)files.add(id)
    }
  }]})
  const result=await bundle({
    entryPoints:{server:'apps/server/main.ts',worker:'apps/server/worker.ts',manage:'apps/server/manage.ts'},
    platform:'node',target:'node26',format:'esm',bundle:true,metafile:true,
    banner:{js:`import {createRequire as __req} from 'node:module';import {fileURLToPath as __path} from 'node:url';import {dirname as __dir} from 'node:path';const require=__req(import.meta.url),__filename=__path(import.meta.url),__dirname=__dir(__filename);`},
    outdir,splitting:true,chunkNames:'part-[hash]',outExtension:{'.js':'.mjs'},
    legalComments:'inline',charset:'utf8',logLevel:'warning',
    external:['pg-native','pg-cloudflare','@fastify/view','@fastify/static/index.js','better-sqlite3']
  })
  const outputs=Object.keys(result.metafile.outputs).map(file=>path.basename(file))
  for(const [file,out] of Object.entries(result.metafile.outputs)){
    for(const [input,stat] of Object.entries(out.inputs))if(stat.bytesInOutput)files.add(input)
    for(const dep of out.imports)if(dep.external&&!dep.path.startsWith('node:')&&!builtinModules.includes(dep.path))
      console.log(path.basename(file),'optional:',dep.path)
    console.log(path.basename(file),Math.round(out.bytes/1024)+' KiB')
  }
  await fs.writeFile(path.join(outdir,'notices.txt'),await licenses(files))
  outputs.push('notices.txt','files.json')
  await fs.writeFile(path.join(outdir,'files.json'),JSON.stringify(outputs,null,2)+'\n')
  return outputs
}
async function licenses(files){
  const used=new Map()
  for(let f of files){
    f=f.replace(/^\0/,'').split('?')[0]
    if(!f.includes('node_modules/')||f.includes('\0'))continue
    let d=path.dirname(path.resolve(f))
    while(d!==path.dirname(d)&&d!==process.cwd()){
      const data=await fs.readFile(path.join(d,'package.json'),'utf8').catch(()=>undefined)
      if(data){
        const {name,version,license}=JSON.parse(data)
        if(name&&version){
          const key=name+'@'+version
          if(!used.has(key)){
            const names=(await fs.readdir(d)).filter(n=>/^(?:license|licence|notice|copyright)(?:[.\-_]|$)/i.test(n)).sort()
            const notes=[]
            for(const n of names)if((await fs.stat(path.join(d,n))).isFile())notes.push((await fs.readFile(path.join(d,n),'utf8')).trim())
            if(!notes.length&&license==='MIT'){
              const info=(await fs.readdir(d)).find(n=>/^readme\.md$/i.test(n))
              const text=info?(await fs.readFile(path.join(d,info),'utf8')).split(/^## license\s*$/im).at(-1).trim():''
              if(text.includes('Permission is hereby granted'))notes.push(text)
              else if(name==='abstract-logging')notes.push('James Sumners • '+text+'\n\n'+(await fs.readFile('licenses/PHPDTS.txt','utf8')).split('Permission is hereby')[1].replace(/^/,'Permission is hereby').trim())
            }
            if(!notes.length)throw Error('Missing copyright text: '+key)
            used.set(key,[key+' ('+(license||'see package')+')',...notes].join('\n\n'))
          }
          break
        }
      }
      d=path.dirname(d)
    }
  }
  return 'BUFFALO • Server and web client dependencies\n\n'+[...used.values()].sort().join('\n\n'+'-'.repeat(72)+'\n\n')+'\n'
}
if(pathToFileURL(process.argv[1]||'').href===import.meta.url)await build()
