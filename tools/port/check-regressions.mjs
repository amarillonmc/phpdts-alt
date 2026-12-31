// Execute converted original assertions against the JS rules with their own
// database fakes. Test files and read-only source checks are never shipped.
import {modules} from '../../packages/rules/modules.mjs'
import {tests} from '../../.work/regression/imports.mjs'
import {renderCity} from '../../packages/engine/city.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {Resources,idOf} from '../../packages/engine/resources.mjs'
import * as R from '../../packages/engine/values.mjs'
import {bytes,text} from '../../packages/engine/bytes.mjs'
import fs from 'node:fs'
import vm from 'node:vm'
import {messageText} from './messages.mjs'
import {EventText} from '../../apps/server/events.ts'
const notifications=new EventText(JSON.parse(fs.readFileSync('resources/ui/events.json','utf8')))
import {originals,item} from './object-data.mjs'
import {cardAccounts} from '../../packages/engine/cards.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {playerStructure,RuleDatabase} from '../../packages/engine/database.mjs'
import {ObjectIndex} from '../../packages/engine/objects.mjs'
import {dir,parse} from './files.mjs'
const assets=new Map()
for(const path of fs.readdirSync(dir,{recursive:true})){
  const name=path.replaceAll('\\','/')
  if(name.endsWith('/'))continue
  if(!/\.[\w]{1,6}$/.test(name))continue
  const p=dir+'/'+name
  assets.set(name,()=>fs.readFileSync(p))
}
for(const [id,d] of Object.entries(JSON.parse(fs.readFileSync('resources/index.json','utf8')))){
  if(d.binary)continue
  const content=fs.readFileSync('resources/'+d.file,'utf8')
  assets.set(id,Buffer.from('\n'.repeat(d.skip)+content))
}
const resources=new Resources({modules:new Map([...modules,...tests]),assets})
for(const [name,value] of assets)if(name.includes('/mapitem_')&&Buffer.isBuffer(value)&&!value.toString().trim())resources.extensions.set(name,()=>1)
resources.extensions.set('include/common.inc.php',()=>1)
resources.extensions.set('include/template.func.php',()=>1)
let sequence=0
function csv(s,d=',',quote='"',escape='\\'){
  let field='',fields=[],quoted=false
  for(let i=0;i<s.length;i++){
    const ch=s[i]
    if(quoted){
      if(ch===escape&&s[i+1]===quote)field+=ch+s[++i]
      else if(ch!==quote)field+=ch
      else if(s[i+1]===quote)field+=s[++i]
      else quoted=false
    }else if(ch===d){fields.push(field);field=''}
    else if(ch===quote&&!field.trim()){field='';quoted=true}
    else field+=ch
  }
  fields.push(field)
  return R.list(fields)
}
function countElements(v,m){return R.size(v)+(m?R.vals(v).reduce((a,v)=>a+(R.isArray(v)?countElements(v,m):0),0):0)}
function fileLines(t,flags=0){
  if(t===false)return false
  let a=t.split(/(?<=\n)/)
  if(a.at(-1)==='')a.pop()
  if(flags&2)a=a.map(x=>x.replace(/\r?\n$/,''))
  if(flags&4)a=a.filter(x=>x.trim())
  return R.list(a)
}
const fixtureObjects=new ObjectIndex()
// Legacy fixtures construct synthetic items absent from the actual game.
// Bind equivalent test-only properties without adding them to the live catalog.
const samples=new Map([
  ['木棍棒',['club']],['钥匙剑',['protectedDrop']],['义肢动力甲',['prosthesis']],['义肢腿',['prosthesis']]
])
const basePosition=fixtureObjects.position.bind(fixtureObjects)
fixtureObjects.position=(s,k)=>samples.get(s)?.includes(k)?0:basePosition(s,k)
const auxiliary=name=>tests.get('gamedata/tests/virtual/'+name+'.php')
class FixtureContext extends RuleContext{
  cityPreview(file,db,now,uid){
    if(process.env.DTS_OLD_EXPECTATIONS)return file
    if(this.f.is_file(file))throw Error('The layout was not saved with a cold city cache')
    const raw=R.at(R.at(R.at(db,'users'),uid),'citydata')
    if(!raw)throw Error('Missing saved city')
    const state=this.f.build_load_account(raw,now)
    if(state.grid_size!==3||R.size(state.buildings)!==2)throw Error('Unexpected initial layout')
    const png=this.f.build_render_city_png(state,uid,true)
    if(!png||this.f.file_get_contents(file)!==png)throw Error('City preview does not match the cached image')
    this.deviations=['build_ruleset_test:212 — render the saved layout on first image request']
    return file
  }
  damagedOutfit(original,sample){
    if(sample!==original||process.env.DTS_OLD_EXPECTATIONS)return sample
    if(!original.endsWith('AA'))throw Error('Incorrect SF1 negative fixture')
    this.deviations=[...this.deviations??[],'build_ruleset_test — original AA suffix already present, used QA for the negative sample']
    return original.slice(0,-2)+'QA'
  }
  inspectVault(thief){
    if(process.env.DTS_OLD_EXPECTATIONS)return
    const entries=R.vals(thief.clbpara.dimension_store??R.dict([]))
    if(this.vaultInspected){
      if(entries.length)throw Error('Vault was not cleared before repeat callback')
      return
    }
    const expected=[['长剑','WK',100,100],['盔甲','DB',300,100],['⟦i00428⟧','WN',0,65535]]
    const actual=entries.map(({owner,item})=>{
      if(owner!==10)throw Error('Incorrect vault owner')
      return [item.itm,item.itmk,item.itme,item.itms]
    })
    if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error('Unexpected vault contents '+JSON.stringify(actual))
    this.vaultInspected=true
  }
  verifyVault(owner,found,before){
    if(process.env.DTS_OLD_EXPECTATIONS)return found===before
    this.deviations=['ending_combat_test:140 — three thefts, two real items returned, unarmed WN remains a stance']
    return this.vaultInspected&&before===3&&found===2&&owner.wepk==='WN'&&owner.weps===65535&&
      owner.itm1==='长剑'&&owner.itmk1==='WK'&&owner.itme1===100&&owner.itms1===100&&
      owner.itm2==='盔甲'&&owner.itmk2==='DB'&&owner.itme2===300&&owner.itms2===100&&
      owner.itmpara2?.custom==='keep'
  }
  verifyShopRename(actual,legacyAssertion){
    const row=R.vals(this.table('BUFFALO/base/fcg_shop','fcg_shop_seed')).find(r=>r[0]===24)
    if(process.env.DTS_OLD_EXPECTATIONS)return this.observe(actual)===legacyAssertion
    this.deviations=['fcg_database_test:289 — compared product 24 with the pinned BUFFALO seed and update']
    return this.observe(actual)==='「共犯」'&&this.observe(row?.[2])===this.observe(actual)&&row[6]?.title===9105
  }
  childRequest(lines,status){
    const child=context(this.script)
    for(const [k,v] of this.writes)child.writes.set(k,v)
    const album=this.script.endsWith('achievement_album_test.php')
    const fire=this.script.endsWith('/club22_test.php')
    const modules=child.options.extensions
    modules.set('include/common.inc.php',fire?auxiliary('c22_common'):tests.get(this.script))
    if(!album){
      modules.set('include/game.func.php',ctx=>ctx.declare('location_scene',()=>''))
      modules.set('view.php',ctx=>ctx.emit(ctx.globals.view))
      modules.set('include/game/search.func.php',ctx=>ctx.declare('search',()=>ctx.globals.log=R.str(ctx.globals.log)+'search-ok'))
      modules.set('include/game/revbattle.func.php',ctx=>ctx.declare('revbattle\\findenemy_rev',p=>ctx.globals.cmd='enemy:'+R.value(p).pid))
      modules.set('include/game/battle.func.php',ctx=>ctx.declare('findcorpse',p=>ctx.globals.cmd='corpse:'+R.value(p).pid))
    }else{
      child.overrides.template=child.f.template=(name,id,folder)=>{
        const tag=Number(id||child.globals.TEMPLATEID_OVERRIDE||1)
        const theme=folder||(tag===3?'mobile':tag===2?'nouveau':'default')
        return child.f.parse_template(name,tag,theme)
      }
    }
    child.run(album?'user_profile.php':'command.php')
    for(const cb of child.after)cb()
    for(const [k,v] of child.writes)if(/^[\w.-]+\.json$/.test(k))this.writes.set(k,v)
    const parts=child.output.trimEnd().split('\n')
    lines.value=R.list(parts)
    status.value=child.exitCode||0
    return parts.at(-1)
  }
  launchCase(scenario,status){
    const child=context(this.script,[scenario])
    child.run(this.script)
    this.emit(child.output)
    status.value=child.exitCode||0
  }
  botCheck(entry,another,pipes){
    const child=context(this.script)
    if(entry==='botservice.php')child.options.extensions.set(entry,auxiliary('botservice'))
    if(another)child.options.extensions.set('include/common.inc.php',ctx=>ctx.include('gamedata/ruleset/ANOTHER/include/another.account.php'))
    child.options.extensions.set('include/game.func.php',ctx=>ctx.exit('legacy_allowed=1\n'))
    child.run(entry)
    const handle=this.f.tmpfile()
    handle.status=child.exitCode||0
    const out=this.f.tmpfile()
    this.f.fwrite(out,child.output)
    this.f.rewind(out)
    pipes.value=R.dict([1,out,2,this.f.tmpfile()])
    return handle
  }
  include(file,local=this.globals,once=false,required=true){
    const id=idOf(file)
    const root=this.constants.GAME_ROOT
    if(id==='gamedata/templates/998_stub.tpl.php'&&this.writes.has(id))return 1
    if(this.script?.endsWith('/native_smoke_test.php')&&id==='include/common.inc.php'){
      this.f.ob_start()
      this.f.ruleset_round_clock_hook()
      return 1
    }
    if(this.script?.endsWith('/club25_command_test.php')&&id==='include/common.inc.php'){
      return super.include('include/game/title_search.func.php',local,once,required)
    }
    if(typeof root==='string'&&root.startsWith('/tmp/')&&id.startsWith(idOf(root))){
      const relative=id.slice(idOf(root).length).replace(/^\/+/,'')
      if(this.script.endsWith('/club25_command_test.php')){
        if(relative==='include/game.func.php'){this.declare('location_scene',()=>'');return 1}
        if(relative==='include/game/song.inc.php'){this.declare('song_sis_panel_visible',()=>false);return 1}
        if(relative==='templates/stub.php'){this.emit('template:',this.globals.selected_template);return 1}
        if(relative==='include/game/revbattle.func.php')return auxiliary('c25_revbattle')(this,local)
        if(relative==='include/game/battle.func.php')return auxiliary('c25_battle')(this,local)
      }
      if(relative==='gamedata/bak/db_player_structure.config.php'){
        local.db_player_structure=playerStructure()
        local.db_player_structure_types=playerStructure(1)
        return 1
      }
      if(this.writes.has(id)||this.resources.modules.has(relative))return super.include(relative,local,once,required)
    }
    return super.include(file,local,once,required)
  }
  fixtureItem(s){return item(s)||s}
  searchItem(s,query){return this.observe(s).includes(this.observe(query))?0:false}
  observe(s){
    // Baseline assertions inspect the visible Chinese messages, including
    // the recipient and exact payout of every individual Fire mark.
    if(typeof s==='string'&&s.includes('r99999'))s=notifications.render(s,'zh-Hans')
    return typeof s==='string'?messageText(s).replace(/⟦([a-z]\d{5})⟧/g,(t,k)=>originals[k]??t):s
  }
  classes=Object.assign(R.scope(),{RuntimeException:class extends Error{getMessage(){return this.message}},Exception:class extends Error{getMessage(){return this.message}}})
  declare(id,fn){
    // Several old fakes declare get_itmpara by reference even though the game
    // returns the parsed block by value. Reads have the same behavior in both.
    if(id==='get_itmpara')return super.declare(id,(...args)=>R.value(fn(...args)))
    super.declare(id,fn)
  }
  catches(e,name){
    if(e.constructor===this.classes[name])return true
    return super.catches(e,name)
  }
  defineClass(id,parent,init,methods){
    const base=parent?this.classes[parent]:class{}
    if(!base)throw Error('Missing fixture parent '+parent)
    const type=class extends base{
      constructor(){
        super()
        init.call(this)
      }
    }
    const cxt=this
    if(id==='AnNativeDB'){
      // The reference now binds the account name as a byte literal. The old
      // fixture only recognizes quoted names for single-column reads.
      // Newer winner code checks the actual row count before granting prizes.
      methods.affected_rows=function(){return this.changed??0}
      const query=methods.query
      methods.query=function(sql,...args){
        sql=sql.replace(/^(SELECT (?:daily|achrev|motto) FROM bra_users WHERE username=)X'([0-9a-f]+)'$/,
          (_,prefix,hex)=>prefix+"'"+Buffer.from(hex,'hex').toString('utf8')+"'")
        sql=sql.replace(/^SELECT name,type,race,clbpara FROM bra_players WHERE name=X'([0-9a-f]+)' AND type=0 LIMIT 1$/,
          (_,hex)=>"SELECT * FROM bra_players WHERE name='"+Buffer.from(hex,'hex').toString('utf8')+"' AND type=0")
        if(sql==='SELECT name,type,clbpara FROM bra_players WHERE type=0'){
          const players=R.vals(this.tables.bra_players).filter(p=>!R.int(p.type))
          const result=new cxt.classes.AnNativeRows()
          result.__construct(R.list(players.map(p=>R.dict(['name',p.name,'type',p.type,'clbpara',p.clbpara]))))
          return result
        }
        const count=R.size(this.tables.bra_winners)
        const result=query.call(this,sql,...args)
        this.changed=R.size(this.tables.bra_winners)-count
        return result
      }
    }
    if(id==='AnNativeDB'){
      const insert=methods.array_insert
      methods.array_insert=function(table,data,...args){
        const before=R.size(this.tables.bra_winners)
        const result=insert.call(this,table,data,...args)
        if(table==='bra_winners')this.changed=R.size(this.tables.bra_winners)-before
        return result
      }
    }
    if(['ShowcaseAwardDb','TalentRaceDb'].includes(id)){
      // These test doubles detect a successful or failed archive and inspect
      // its contents in query(). Send the new bound row to that same detector.
      const insert=methods.array_insert
      methods.array_insert=function(table,data,...args){
        if(!table.endsWith('winners'))return insert.call(this,table,data,...args)
        if(R.keys(data).some(k=>['pass','teamPass'].includes(k)))throw Error('Private winner column')
        const fields=R.keys(data).join(',')
        const values=R.vals(data).map(v=>"'"+R.str(v).replaceAll("'","''")+"'").join(',')
        return this.query('INSERT INTO '+table+' ('+fields+') VALUES ('+values+')')
      }
    }
    Object.assign(type.prototype,methods)
    this.classes[id]=type
  }
  create(name,args) {
    if(name==='RecursiveDirectoryIterator'){
      const prefix=idOf(args[0])
      return R.list([...this.writes.keys()].filter(k=>k.startsWith(prefix)).map(k=>({isDir:()=>false,getPathname:()=>k})))
    }
    if(name==='RecursiveIteratorIterator')return args[0]
    if(name==='ArrayObject'||name==='ArrayIterator'){
      const items=R.vals(args[0]);let i=0
      return {seek:n=>{i=n},current:()=>items[i]??false,next:()=>{i++},count:()=>items.length}
    }
    if(Object.hasOwn(this.classes,name)&&!['Exception','RuntimeException'].includes(name)){
      const obj=new this.classes[name]()
      obj.__construct?.(...args)
      return obj
    }
    return super.create(name,args)
  }
  instanceOf(v,name){return this.classes[name]?v instanceof this.classes[name]:super.instanceOf(v,name)}
  loadFunction(file,name) {
    const orig=this.f,loaded=new Set(this.loaded)
    try{
      this.f=Object.assign(R.scope(),orig)
      this.include(file)
      const fn=this.f[name]
      if(!fn)throw Error('Cannot isolate function '+name)
      orig[name]=fn
    }finally{this.f=orig;this.loaded=loaded}
  }
}
// Database fixtures always get a fresh projection. Do not connect this script
// to a deployment. Concurrent HTTP requests are exercised separately against
// PostgreSQL. Within a coordinator actions have a serial order.
function attachDatabase(c,view){
  const adapter=class extends RuleDatabase{
    constructor(){super(view,{onError:(e,sql)=>{if(process.env.DTS_DB_TRACE)console.log('query',e.message,sql.slice(0,480))}})}
    query(sql,...rest){
      sql=sql.replace(/\b(?:fcgtest|rewardtest)_[a-f0-9]{12}_/g,'bra_')
      if(/^DROP TABLE (?:IF EXISTS )?\x60?bra_\w+\x60?$/.test(sql))return true // Entire projection is discarded after the case.
      if(/^ALTER TABLE bra_(?:users|messages|players) ENGINE=InnoDB$/.test(sql))return true // Storage-engine choice belongs to deployment.
      const result=super.query(sql,...rest)
      // The stripped-down FCG test schema supplies its own defaults. The real
      // account creation route supplies these columns as explicit values.
      if(c.script.endsWith('fcg_database_test.php')&&/^INSERT INTO bra_users \([^)]+\)/.test(sql)&&!sql.split(')')[0].includes('icon')){
        view.write("UPDATE bra_users SET gender='m',icon=1 WHERE icon=0")
      }
      return result
    }
  }
  c.classes.dbstuff=adapter
  c.options.extensions.set('config.inc.php',(ctx,$)=>{$.dbhost='127.0.0.1'})
  c.options.extensions.set('include/db_mysqli.class.php',()=>1)
  const open=c.f.fopen
  const overrides={
    ...cardAccounts(view,()=>c),
    mysqli_connect:()=>new adapter(),mysqli_close:db=>db.close(),
    fopen:(p,m)=>p==='php://temp'?open('/tmp/'+(++sequence),'w+'):open(p,m),
    reward_parallel:(action,params)=>{
      const result=[]
      for(const row of R.vals(params)){
        const worker=context(c.script,['--worker',c.globals.gtablepre,action,...R.vals(row)],view)
        worker.run(c.script)
        if(worker.exitCode)throw Error('Reward request failed')
        result.push(worker.output.trim())
      }
      return R.list(result.sort())
    },
    reward_endpoint:(page,post)=>{
      const child=context('reward-endpoint')
      const ext=child.options.extensions
      ext.set('include/common.inc.php',(ctx,$)=>{
        Object.assign(ctx.constants,{TEMPLATEID:1,TPLDIR:'./templates/default'})
        Object.assign($,{gtablepre:'bra_',tablepre:'bra_',now:1800000000,groomid:0,tplrefresh:1,
          magic_quotes_gpc:false,cuser:'RewardOne',cpass:'test-pass',db:new adapter(),_POST:R.copy(post)})
        $._SERVER.REQUEST_METHOD='POST'
        for(const file of ['global','user','messages'])ctx.include('include/'+file+'.func.php',$,true)
        $.udata=ctx.f.format_userdata($.db.fetch_array($.db.query('SELECT * FROM bra_users WHERE uid=1')))
        R.extract($,ctx.f.gstrfilter($._POST))
      })
      ext.set('include/masterslave.func.php',()=>1)
      child.run(page)
      return R.from(JSON.parse(child.output))
    }
  }
  Object.assign(c.overrides,overrides)
  Object.assign(c.f,overrides)
}
function context(name,argv=[],view){
  let c
  const locks=new Map(),templates=new Map()
  function verifyTemplate(source){
    const key=templates.get(source)
    if(!key||!resources.modules.has(key))throw Error('Missing compiled screen '+key)
    // The test only checks syntax, never the token values. Verify both the
    // pinned template grammar and the linked JS implementation.
    return parse(source,key).children.length
  }
  const stderr={write:b=>{c.emit(text(b));return b.length}}
  const env={PHP_SAPI:'cli',IN_GAME:true,GAME_ROOT:'/',STDERR:stderr,STDOUT:stderr,
    IMAGETYPE_JPEG:2,IMAGETYPE_PNG:3,FILE_IGNORE_NEW_LINES:2,FILE_SKIP_EMPTY_LINES:4,E_NOTICE:8,E_WARNING:2,E_ERROR:1,
    PHP_EOL:'\n',DEBUG_BACKTRACE_IGNORE_ARGS:2,PHP_URL_PATH:5}
  const overrides={
    proc_close:h=>{c.f.fclose(h);return h.status},
    token_get_all:source=>verifyTemplate(source),
    escapeshellarg:k=>JSON.stringify(k),
    exec:(cmd,lines,status)=>{
      if(name.endsWith('/fishing_test.php')){
        const match=/^php -d short_open_tag=1 -l (.+) 2>&1$/.exec(cmd)
        if(!match)throw Error('Unexpected template check')
        verifyTemplate(c.f.file_get_contents(JSON.parse(match[1])))
        status.value=0
        lines.value=R.list()
        return ''
      }
      throw Error('Fixture needs an isolated JS request for '+name)
    },
    flock:(h,flags)=>{
      if(!h||h.closed)return false
      const current=locks.get(h.k)
      if((flags&3)===3){
        if(current===h)locks.delete(h.k)
        return true
      }
      if(current&&!current.closed&&current!==h)return false
      locks.set(h.k,h)
      return true
    },
    build_render_city_png:(...args)=>renderCity(c,...args),
    ft_load_function:(file,key)=>c.loadFunction(file,key),
    count:(v,m)=>typeof v?.count==='function'?v.count():countElements(v,m),
    chdir:()=>true,krsort:(a,flags)=>{c.f.ksort(a,flags);R.relist(a.value,R.keys(a.value).reverse().map(k=>[k,a.value[k]]),true);return true},
    current:a=>R.point(a),getcwd:()=>'/',
    getimagesize:k=>{const b=resources.read(idOf(k));if(!b)return false
      if(b.slice(1,4).toString()==='PNG')return R.from({0:b.readUInt32BE(16),1:b.readUInt32BE(20),2:3,mime:'image/png'})
      if(b.subarray(8,12).toString()==='WEBP'){
        const format=b.subarray(12,16).toString()
        const [width,height]=format==='VP8X'?[b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1]:format==='VP8L'?[(b.readUInt32LE(21)&16383)+1,((b.readUInt32LE(21)>>>14)&16383)+1]:[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383]
        return R.from({0:width,1:height,2:18,mime:'image/webp'})
      }
      if(b[0]===255&&b[1]===216)for(let i=2;i+10<b.length&&b[i]===255;i+=2+b.readUInt16BE(i+2))if([192,193,194,195].includes(b[i+1]))return R.from({0:b.readUInt16BE(i+7),1:b.readUInt16BE(i+5),2:2,mime:'image/jpeg'})
      return false},
    file:(path,flags)=>fileLines(c.f.file_get_contents(path),flags),
    parse_template:(file,tag,dir)=>{
      const theme=dir?.includes('mobile')?3:dir?.includes('nouveau')?2:1
      const k='gamedata/templates/'+tag+'_'+file+'.tpl.php'
      const key='gamedata/templates/'+theme+'_'+file+'.tpl.php'
      const actual=resources.modules.has(key)?key:'gamedata/templates/1_'+file+'.tpl.php'
      const original=resources.modules.get(actual)
      if(!original)throw Error('Missing template '+file)
      c.options.extensions.set(k,original)
      const content=resources.read(actual)
      if(!content)throw Error('Missing compiled source '+actual)
      c.writes.set(k,content)
      templates.set(text(content),actual)
      return k
    },
    realpath:p=>'/'+idOf(p),restore_error_handler:()=>true,debug_backtrace:()=>R.from([...new Error().stack.matchAll(/at [^\n]*?rule_(\w+)/g)].map(([,fn])=>({function:fn.replace(/^revattr_/,'revattr\\')}))),
    sys_get_temp_dir:()=>'/tmp',tempnam:(d,prefix)=>{const k=d+'/'+prefix+(++sequence);c.options.extensions.set(idOf(k),()=>1);c.writes.set(idOf(k),Buffer.alloc(0));return k},
    tmpfile:()=>c.f.fopen('/tmp/'+(++sequence),'w+'),
    uniqid:(prefix='')=>prefix+(++sequence),fflush:()=>true,
    register_shutdown_function:(fn,...args)=>c.after.push(()=>c.invoke(fn,args)),
    serialize:a=>JSON.stringify(R.plain(a)),unserialize:s=>R.from(JSON.parse(s)),
    srand:n=>c.reseed(n),str_getcsv:csv,
    rewind:h=>c.f.fseek(h,0)===0,stream_get_contents:h=>c.f.fread(h,1e7),
    array_diff_key:(a,b)=>{const out=R.copy(a);for(const k of R.keys(b))R.remove(out,k);return out},
    array_diff_assoc:(a,b)=>{const out=R.copy(a);for(const k of R.keys(b))if(R.eq(a[k],b[k]))R.remove(out,k);return out},
    uasort:(a,fn)=>c.f.asort(a,(x,y)=>c.invoke(fn,[x,y])),
    copy:(from,to)=>{
      const key=idOf(to),source=idOf(from),run=resources.modules.get(source)
      if(run){
        const copy=source==='gamedata/cache/vncreation_1.php'?(ctx,local)=>{
          run(ctx,local)
          const line=ctx.f.file_get_contents(key).match(/\$vncreation_npc_count\s*=\s*(\d+);/)
          if(!line)throw Error('Missing spawn count in test config')
          local.vncreation_npc_count=Number(line[1])
          return 1
        }:run
        c.options.extensions.set(key,copy)
      }
      const data=c.f.file_get_contents(from)
      if(data===false)return false
      c.writes.set(key,bytes(data))
      return true
    },
    hex2bin:s=>text(Buffer.from(s,'hex')),rmdir:()=>true,
    parse_url:(s,part)=>{const u=new URL(s,'http://fixture.invalid');return part===5?u.pathname:R.from({path:u.pathname,query:u.search.slice(1)})}
  }
  c=new FixtureContext({resources,objects:fixtureObjects,extensions:new Map(),constants:env,globals:{argv:R.list(['/'+name,...argv])},overrides,strict:true,seed:67,budget:8000000})
  if(/(?:ANOTHER\/tests\/native_smoke|club25_command)_test/.test(name))delete c.constants.GAME_ROOT
  c.script=name
  c.after=[]
  if(view)attachDatabase(c,view)
  return c
}
const filter=process.argv[2]||''
const results=[]
fs.mkdirSync('.work/report/runs',{recursive:true})
const helpers=/\/(?:browser_router|fixture|daily_bingo_db|elevator_extensions_test)\.php$/
const dbOnly=/\/(?:account_rewards|fcg_database)_test\.php$/
const entries=[...tests.keys()].filter(name=>name.includes('/tests/')&&!name.includes('/virtual/')&&name.match(new RegExp(filter)))
for(const file of entries)if(helpers.test(file))results.push({name:file,id:file.split('/').at(-1),status:'helper'})
for(const name of entries){
  if(helpers.test(name))continue
  const view=dbOnly.test(name)?new Projection():undefined
  if(view)view.begin()
  const c=context(name,view?['--local-db']:process.argv.slice(3),view)
  const id=name.replace(/^gamedata\//,'').replaceAll('/','_').replace(/\.php$/,'')
  const start=performance.now()
  let err
  try{
    if(/(ending_routes_timeout|title_mix)_test/.test(name))c.include('include/game/vanity_skills.func.php',c.globals,true)
    // These scripts replay many complete encounters or database operations
    // inside one VM invocation. Keep the watchdog separate from game time.
    const longRun=/ai93|build_ruleset|fcg_(?:database_)?test|ANOTHER_tests_(?:combat|http|another_session)|FLASH_tests_|showcase_test/.test(id)
    vm.runInNewContext('run()', {run:()=>c.run(name)}, {timeout:Number(process.env.DTS_TEST_MS||(longRun?180000:22000))})
    for(const cb of c.after)cb()
  }catch(e){err=e}
  finally{if(view){view.finish(false);view.close()}}
  const status=err?'error':c.exitCode?'fail':!c.output.trim()?'silent':/Access Denied|FAIL:/.test(c.output)?'fail':'ran'
  const ms=Math.round(performance.now()-start)
  const lines=c.output.trim().split('\n').map(l=>l.replace('on MyISAM.', 'on the isolated Node projection.'))
  const stack=err?.stack?.replace(/^file:\/\/\/[^\n]+\n[^\n]+\n[^\n]*\n\n/,'').split('\n').slice(0,9).map(l=>l.replaceAll(process.cwd().replaceAll('\\','/')+'/','').slice(0,220)).join('\n')??''
  if(process.env.DTS_TRACE_VARS&&c.globals.full?.album){
    const a=R.plain(c.globals.full.album)
    const missing=Object.values(a.pages).flatMap(page=>Object.values(page.cards))
      .filter(card=>!card.done||!card.flavor||Object.values(card.effects).includes(''))
    console.log('album',a.unlocked,a.total,missing.length,JSON.stringify(missing.map(x=>[x.id,x.stage,x.done,x.flavor,x.reward,x.effects])).slice(0,1420))
  }
  if(process.env.DTS_TRACE_VARS&&c.globals.permanent)console.log('order',R.keys(c.globals.permanent).slice(0,18),R.keys(c.globals.data?.collection).slice(0,18))
  const result={id,name,status,ms,deviations:c.deviations,lines:lines.length,exit:c.exitCode,last:lines.at(-1)?.slice(-200),stack}
  results.push(result)
  if(process.env.DTS_TRACE_VARS)for(const k of process.env.DTS_TRACE_VARS.split(','))console.log(k,JSON.stringify(R.plain(k.split('.').reduce((v,k)=>v?.[k],c.globals)))?.slice(0,2000))
  fs.writeFileSync('.work/report/runs/'+id+'.log',c.output+'\n'+stack)
  console.log(status,id,ms,lines.length,(err?.message??result.last??'').slice(0,100))
  if(filter&&entries.length<=5)console.log(stack)
}
if(!results.some(x=>x.status==='ran')||results.some(x=>!['helper','ran'].includes(x.status)))process.exitCode=1
const groups=Object.groupBy(results,x=>x.status)
console.log(Object.fromEntries(Object.entries(groups).map(([k,a])=>[k,a.length])))
fs.writeFileSync('.work/report/'+(filter?'select':'all')+'.json',JSON.stringify(results,null,2))
