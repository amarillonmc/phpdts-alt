import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {setTimeout as delay} from 'node:timers/promises'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {once} from 'node:events'
import net from 'node:net'
import {execFileSync,spawn,spawnSync} from 'node:child_process'
import {checksum} from '../../tools/runtime.mjs'
import {hash} from '../../tools/archive.mjs'

const read=f=>fs.readFileSync(f,'utf8')
function file(dir,n){return path.resolve(dir,n)}
function filtered(s){return String(s||'').split('\n').map(l=>l.slice(0,200)).slice(0,18).join('\n')}
export async function inspectPackage(archive,scratch=os.tmpdir()){
  const zip=archive.endsWith('.zip')
  const target=fs.mkdtempSync(path.resolve(scratch,'BUFFALO test '))
  const dir=path.join(target,'buffalo')
  const expected=read(archive+'.sha256').split(' ')[0]
  assert.equal(await checksum(archive),expected)
  const names=execFileSync('tar',['-tf',archive],{encoding:'utf8'}).trim().split(/\r?\n/).filter(f=>!f.endsWith('/'))
  const list=new Set()
  for(const name of names){
    assert(name.startsWith('buffalo/')&&!name.includes('..')&&!name.includes('\\'),name)
    assert(!/\/(?:node_modules|tests|private|\.work|\.git|src|phpbench)\/|\.(?:php|sql|env|bak|log|ts|mysql|map)$/i.test(name),name)
    assert(!list.has(name.toLowerCase()),name)
    list.add(name.toLowerCase())
  }
  assert(list.size>2450)
  if(!zip){
    const attrs=execFileSync('tar',['-tvf',archive],{encoding:'utf8'}).split(/\r?\n/)
    for(const n of ['runtime/node','install.sh','start.sh','manage.sh']){
      const line=attrs.find(t=>t.endsWith('buffalo/'+n))
      assert(line,'missing '+n)
      assert(/^[-.]rwxr-xr-x/.test(line),line)
    }
  }
  if(zip&&process.platform!=='win32')execFileSync('unzip',['-q',archive,'-d',target])
  else execFileSync('tar',['-xf',archive,'-C',target],{windowsHide:true})
  const sums=read(file(dir,'SHA256SUMS')).trim().split('\n')
  assert.equal(sums.length+1,list.size)
  for(const line of sums){
    const [sum,n]=line.split(/  (.*)/)
    assert(list.has('buffalo/'+n.toLowerCase()))
    assert.equal(hash(fs.readFileSync(file(dir,n))),sum,n)
  }
  const rel=JSON.parse(read(file(dir,'release.json')))
  assert.equal(rel.platform,zip?'win-x64':'linux-x64')
  if(!zip){
    const fd=fs.openSync(file(dir,'runtime/node'),'r')
    const header=Buffer.alloc(64)
    fs.readSync(fd,header);fs.closeSync(fd)
    assert.equal(header.readUInt32BE(),0x7f454c46)
    assert.equal(header[4],2)
    assert.equal(header.readUInt16LE(18),62)
    for(const script of ['install','start','manage'])assert(!read(file(dir,script+'.sh')).includes('\r'))
  }
  console.log('Extracted and checked',list.size,'files',rel.platform,'at',dir)
  return {dir,rel}
}

async function freePort(){
  const s=net.createServer()
  s.listen(0,'127.0.0.1')
  await once(s,'listening')
  const {port}=s.address()
  s.close()
  await once(s,'close')
  return port
}

export async function exercisePackage({dir,rel},database,{useLocalNode=false,extra}={}){
  const node=useLocalNode?process.execPath:file(dir,rel.platform==='win-x64'?'runtime/node.exe':'runtime/node')
  const port=await freePort()
  const env={...process.env}
  for(const k of ['NODE_PATH','NODE_OPTIONS','BUFFALO_CONFIG'])delete env[k]
  const opts={cwd:dir,env,windowsHide:true}
  const run=(args,input,code=0)=>{
    const result=spawnSync(node,args,{input,encoding:'utf8',timeout:45000,...opts})
    assert.equal(result.status,code,args.join(' ')+' '+filtered(result.error)+' '+filtered(result.stderr)+' '+filtered(result.stdout))
    return result.stdout.trim()
  }
  if(!useLocalNode)assert.equal(run(['-v']),'v'+rel.node)
  const password=randomBytes(20).toString('hex')
  const founder='AdminTest'
  const setup=JSON.stringify({founder,password,database,port})
  const config=file(dir,'private/site.json')
  assert(!fs.existsSync(config))
  run(['dist/manage.mjs','setup','--stdin'],JSON.stringify({founder,password:'x',database,port}),1)
  assert(!fs.existsSync(config))
  run(['dist/manage.mjs','setup','--stdin'],setup)
  const settings=read(config)
  assert(!settings.includes(password))
  run(['dist/manage.mjs','setup','--stdin'],setup,1)
  assert.equal(read(config),settings)
  assert.match(run(['dist/manage.mjs','check']),/PostgreSQL.*UTF8/)
  const base='http://127.0.0.1:'+port
  let cookie=''
  for(let n=0;n<2;n++){
    const server=spawn(node,['dist/server.mjs','--service'],{...opts,stdio:'pipe'})
    const exited=once(server,'exit')
    let output=''
    server.stdout.setEncoding('utf8').on('data',t=>output+=t)
    server.stderr.setEncoding('utf8').on('data',t=>output+=t)
    try{
      for(let i=0;i<300&&!output.includes('BUFFALO ready at');i++){
        if(server.exitCode!==null)break
        await delay(100)
      }
      assert(output.includes('BUFFALO ready at'),filtered(output))
      const get=url=>fetch(base+url,{headers:{cookie},redirect:'manual',signal:AbortSignal.timeout(12000)})
      assert.equal((await get('/health/ready')).status,200)
      if(!n){
        assert.match(run(['dist/manage.mjs','health']),/ready/)
        run(['dist/manage.mjs','check'],undefined,1)
        for(const name of ['/','/img/location/0.jpg','/shell/client/admin.js','/shell/bridge.js'])
          assert.equal((await get(name)).status,200,name)
        for(const name of ['/private/site.json','/resources/arena.json','/dist/server.mjs','/SHA256SUMS'])
          assert((await get(name)).status>=400,name)
        const login=await fetch(base+'/login.php',{method:'POST',headers:{Origin:base},body:new URLSearchParams({username:founder,password}),redirect:'manual'})
        assert.equal(login.status,303)
        cookie=login.headers.getSetCookie().find(c=>c.startsWith('buffalo.sid=')).split(';')[0]
        if(extra)await extra({base,username:founder,password})
      }
      assert.equal((await (await get('/v1/me')).json()).user.username,founder)
      assert.equal((await get('/admin.php')).status,200)
      assert.equal((await get('/record.php')).status,200)
      console.log(rel.platform,n?'restart + saved session':'setup + conflict + static + admin + archive OK')
    }finally{
      if(server.exitCode===null){
        server.stdin.end('shutdown\n')
        const timer=setTimeout(()=>server.kill(),36000)
        try{await exited}finally{clearTimeout(timer)}
      }
    }
    assert.equal(server.exitCode,0,filtered(output))
    assert(!output.includes(password))
  }
  assert.equal(read(config),settings)
  console.log(rel.platform,'shutdown + preservation OK')
}
