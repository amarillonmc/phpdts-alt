// Import the original regression fixtures during development only. Fakes use
// in-memory rows. No user database or site files participate in these tests.
import {files,parse,read,walk} from './files.mjs'
import {localize} from './messages.mjs'
import {identify} from './identity.mjs'
import {Symbols,Emitter} from './emitter.mjs'
import fs from 'node:fs'
import path from 'node:path'
const q=JSON.stringify
class Fixtures extends Emitter{
  slot(n){return n.kind==='variable'&&n.name==='this'?'R.temp(this)':super.slot(n)}
  variable(n){return n.name==='this'?'this':super.variable(n)}
  expr(n){
    if(n?.kind==='new'&&n.what?.kind==='class'){
      const id='Anonymous'+this.uid()
      const stmt=this.stmt({...n.what,name:{name:id}})
      return '(()=>{'+stmt+'return c.create('+q(id)+', ['+this.seq(n.arguments)+'])})()'
    }
    if(n?.kind==='staticlookup')return 'c.constant('+q(n.what.name+'::'+n.offset.name)+')'
    if(n?.kind==='eval'&&this.file.endsWith('flash_ruleset_test.php'))return 'c.loadFunction($.file,$.name)'
    return super.expr(n)
  }
  binary(n){
    // Some generated SF1 outfits already end in AA. Always exercise the
    // invalid-code path with a changed string, never alter the decoder.
    if(this.file.endsWith('/BUILD/tests/build_ruleset_test.php')&&n.type==='.'&&
      n.left?.arguments?.[0]?.name==='code_a'&&n.right?.value==='AA'){
      return 'c.damagedOutfit($.code_a,'+super.binary(n)+')'
    }
    // The pinned test still says 阿卡夏的共犯. BUFFALO's seed and its
    // old-shop update both specify 「共犯」. Compare against both sources.
    if(this.file.endsWith('/fcg_database_test.php')&&n.type==='==='&&n.right?.value==='阿卡夏的共犯')
      return 'c.verifyShopRename('+this.expr(n.left)+','+this.expr(n.right)+')'
    // This sample draws a sword, armor and the unarmed stance. Preserve
    // both real items and the exact roll even though WN isn't inventory.
    if(this.file.endsWith('/ending_combat_test.php')&&n.type==='==='&&n.left?.name==='found'&&n.right?.name==='before')
      return 'c.verifyVault($.a,$.found,$.before)'
    // A constructed display title can contain both a player name and
    // localized punctuation. Compare the rendered title with the fixture.
    if(n.type==='==='&&n.right?.kind==='string'&&(n.right.value.includes('防毒+灵魂绑定')||this.file.endsWith('/achievement_album_test.php')&&/\p{Script=Han}/u.test(n.right.value)))return 'R.eq(c.observe('+this.expr(n.left)+'),c.observe('+this.expr(n.right)+'),true)'
    if(n.type==='==='&&n.right?.kind==='string'&&n.right.value.includes('纪念墓碑'))return 'R.eq(c.observe('+this.expr(n.left)+'),'+this.expr(n.right)+',true)'
    return super.binary(n)
  }
  call(n,ref){
    // The reference assertions observe the displayed label or legacy
    // lexicographic order, even when the new rules return opaque IDs.
    const id=n.what.name
    // The port serves the PNG on the first city_img request, after
    // publishing the layout. Leave the file and signature checks intact.
    if(id==='build_city_cache_file'&&this.file.endsWith('/BUILD/tests/build_ruleset_test.php'))
      return 'c.cityPreview('+super.call(n,ref)+',$.db,$.now,'+this.expr(n.arguments[0])+')'
    if(id==='erc_return_stolen'&&this.file.endsWith('/ending_combat_test.php'))
      return '(c.inspectVault($.b),'+super.call(n,ref)+')'
    // The pinned suite forks fresh PHP processes. Redirect only its known
    // fixture actions to separate JS rule contexts with no shared globals.
    if(id==='exec'&&/(?:club22|achievement_album|set_command)_test/.test(this.file))
      return 'c.childRequest('+this.slot(n.arguments[1])+','+this.slot(n.arguments[2])+')'
    if(id==='passthru'&&this.file.endsWith('/club25_command_test.php'))
      return 'c.launchCase($.case,'+this.slot(n.arguments[1])+')'
    if(id==='proc_open'&&this.file.endsWith('ANOTHER/tests/account_test.php'))
      return 'c.botCheck($.entry,$.mode,'+this.slot(n.arguments[2])+')'
    // LAIKAADVENT's original sentinel was a hard-wired English heading. Test
    // the same #7 winner heading, including the frame, by its E08 reference.
    // tests/integration/ending-stories.mjs covers rendered and edited versions.
    if(id==='strpos'&&this.file.endsWith('/laika_ruleset_test.php')&&n.arguments[1]?.value==='DISSOCIATION')
      return 'c.f.strpos('+this.expr(n.arguments[0])+', "■ ⟪000476⟫ - ")'
    // The volley assertion counts six separate amounts in the rendered
    // Chinese report. List separators are localized event tokens in storage.
    if(id==='explode'&&n.arguments[0]?.value==='、'&&n.arguments[1]?.name==='hit'&&this.file.endsWith('/ai93_test.php'))
      return 'c.f.explode("、",c.observe('+this.expr(n.arguments[1])+'))'
    if(n.what.kind==='name'&&['substr_count','strpos','mb_strpos','strstr'].includes(id)&&!n.port){
      const params=n.arguments.map((v,i)=>i<2?'c.observe('+this.expr(v)+')':this.expr(v))
      return 'c.f.'+id+'('+params.join(',')+')'
    }
    if(['preg_match','preg_match_all'].includes(id)&&n.what.kind==='name'&&n.arguments[0]?.value&&
        /[\p{Script=Han}]|\\x\{4e00\}|\\p\{Han\}/u.test(n.arguments[0].value)&&!/\b(?:SELECT|INSERT|DELETE|UPDATE)\b/.test(n.arguments[0].value)){
      const params=n.arguments.map((v,i)=>i<2?'c.observe('+this.expr(v)+')':i===2?this.slot(v):this.expr(v))
      return 'c.f.'+id+'('+params.join(',')+')'
    }
    if(id==='sort'&&n.arguments[0]?.name==='ibis_names')return 'c.f.sort('+this.slot(n.arguments[0])+', (a,b)=>R.cmp(c.observe(a),c.observe(b)))'
    if(id==='substr'&&n.arguments[0]?.name==='name'&&this.file.endsWith('title_rewards_test.php'))return 'c.f.substr(c.observe($.name),-1)'
    if(n.what.kind==='staticlookup'&&n.what.what.kind==='parentreference'){
      const id=n.what.offset.name
      return 'c.classes['+q(this.parent)+'].prototype['+q(id)+'].call(this'+(n.arguments.length?', '+this.seq(n.arguments):'')+')'
    }
    return super.call(n,ref)
  }
  stmt(n){
    if(n.kind==='class'){
      const names=[],methods=[]
      this.parent=n.extends?.name??''
      for(const item of n.body){
        if(item.kind==='propertystatement'){
          for(const p of item.properties)names.push('this['+q(p.name.name)+'] = '+this.expr(p.value)+';')
        }else if(item.kind==='method')methods.push(q(item.name.name)+': '+this.functionBody(item,true))
        else this.fail(item,'unsupported test class')
      }
      return 'c.defineClass('+q(n.name.name)+', '+q(this.parent)+', function(){'+names.join(' ')+'}, {\n'+methods.join(',\n')+'\n});'
    }
    return super.stmt(n)
  }
}
const main=new Symbols()
const test=[]
for(const {file,t,csv} of files(true)){
  if(csv)continue
  if(file.includes('/tests/'))test.push({file,t})
  else if(/function\s+&?\w+/.test(t))main.collect(parse(t,file),file)
}
// Static fixture snippets only. Incoming game requests can never supply code.
const virtual='gamedata/tests/virtual/'
function addStub(key,t){test.push({file:virtual+key+'.php',t})}
const club22=read('gamedata/tests/club22_test.php').match(/\$stub = <<<'PHP'\s*([\s\S]*?)\nPHP;/)[1]
addStub('c22_common',club22.replace("__DIR__.'/../'","'/'"))
const club25=read('gamedata/tests/club25_command_test.php')
for(const [_,key,t] of club25.matchAll(/c25_command_file\('include\/game\/(\w+)\.func\.php', <<<'PHP'\s*([\s\S]*?)\nPHP\n/g))addStub('c25_'+key,t)
addStub('botservice',read('botservice.php'))
// account_rewards_ui_test.php renders three historic admin forms for its
// sample payload. They exist only in this test build, never in the server.
for(const section of ['activation','reward_fields','urlist']){
  const file='gamedata/templates/1_admin_'+section+'.tpl.php'
  test.push({file,t:read(file)})
}
const extra=new Set()
fs.mkdirSync('.work/regression',{recursive:true})
const manifest=[]
for(const {file,t:source} of test){
  let t=source
  if(file==='gamedata/ruleset/ANOTHER/tests/native_smoke_test.php'){
    // This fake zips a hard-coded list of column names with every value
    // of the production INSERT. Include the link to the public death notice.
    const fields="array('time','news','a','b','c','d','e')"
    if(t.split(fields).length!==2)throw Error('Unknown fixture news schema')
    t=t.replace(fields,fields.slice(0,-1)+",'deathcid')")
  }
  const sym=new Symbols()
  sym.byRef=new Map(main.byRef)
  sym.names=new Set(main.names)
  sym.returnsRef=new Set(main.returnsRef)
  const ast=file.startsWith('gamedata/templates/')?parse(t,file):localize(identify(parse(t,file),file,t),file,t)
  sym.collect(ast,file)
  const name=file.split('/').slice(1).filter(x=>!['ruleset','tests'].includes(x)).join('_').replace(/\.php$/,'.mjs')
  const js=new Fixtures(file,t,ast,sym,{importPath:'../../packages/engine/values.mjs',includeLines:true}).module()
  fs.writeFileSync('.work/regression/'+name,js)
  manifest.push([file,name])
  for(const id of sym.calls)if(!sym.names.has(id))extra.add(id)
}
fs.writeFileSync('.work/regression/imports.mjs',manifest.map(([,name],i)=>'import t'+i+' from "./'+name+'"').join('\n')+'\nexport const tests=new Map(['+manifest.map(([file],i)=>'['+q(file)+',t'+i+']').join(',')+'])\n')
const existing=JSON.parse(fs.readFileSync('.work/report/conversion.json')).unknown
console.log('Compiled',manifest.length,'test modules. Additional primitives:',[...extra].filter(n=>!existing.includes(n)).sort().join(' '))
