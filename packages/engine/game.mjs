import fs from 'node:fs'
import {LocalAudio} from './audio.mjs'
import {cardAccounts,initializeMarket} from './cards.mjs'
import path from 'node:path'
import {approvedFormulas,approveFormula} from './recipes.mjs'
import {universal} from './universal.mjs'
import {renderCity} from './city.mjs'
import {customName} from './nametags.mjs'
import {battleLine} from './strings.mjs'
import {itemPlace,itemSources} from './item-sources.mjs'
import {modules} from '../rules/modules.mjs'
import {Resources,idOf} from './resources.mjs'
import {ObjectIndex} from './objects.mjs'
import {LocationRequests} from './locations.mjs'
import {Library} from './library.mjs'
import {CardGuide} from './card-guide.mjs'
import {GuideSections} from './guide.mjs'
import {RoundClock} from './clock.mjs'
import {sidePanel} from './panel.mjs'
import {RuleContext} from './context.mjs'
import {RuleDatabase,playerStructure} from './database.mjs'
import * as R from './values.mjs'
const skins={classic:1,nouveau:2,mobile:3,universal:1}
const directories=['','default','nouveau','mobile']
const readJson=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
export const routes=new Set([
  'register','index','game','command','valid','alive','map','help','itemhelp','news','rank','winner','end','chat','announce',
  'api','stat','getmix','gambling','messages','vnworld','vn_create','vn_postitem','user','user_profile',
  'fireseed_shop','fireseed_data','v1/panel','v1/terminal','build','build_avatar','fcg','admin'
])
const fieldNames=new Set(`mode sendmode lastcid templateid action page moveto sp_cmd roomact ruleset command cmd subcmd enter start enterroom
  username gender icon nick motto killmsg lastword title club race talent talentid nickname url target
  teamID teamname teamPass teampswd teammsg teampass teamid team join name item itmn itmid itemid
  shopid itmk iid sid bid pid uid tid mid cid gid rid id num number count amount quantity count1
  pay price buy kind type area pls plsnum equip wep weapon weapon2 itme itms itmsk item1 item2
  gbmode vnmode art act pose tactic atk_method tacticid atkmethod battle bskill skill sk skillname skillid
  skillnum sknum skillact choice option stat hazard password pass phrase code target_id
  message msg send chat chattype chatmsg to recv text voice info query keyword search sort order
  link starttime endtime get pageid offset limit section filter keyword desc page_num
  newpass newpass2 opass npass rnpass hotkeyon volume u_templateid alivemode newsmode gnum gbid gbinum vaction vncmd editid pagecmd pagemode
  bet buynum c11_merc c23_patch_mode c24_reforge_target c25_net_item change_emax change_emr
  checkmode choice2 choose clubsel controls csc csnm cstype cwth deploy_mode deploy_pls dndeath dngender dnicon
  dnname dropitm0 elementmix emax emixitmemax emixitmer emixlist emixnums enhance_fireseed_id enhance_item
  equip_slot evrsk exmode extracmd fireseed_id fireseed_item_id fireseed_manage fishing from horizon
  item_id item_id_panel itemdrop itemencase itemget itemindex itemmain itemmerge itemmix itemout itemselect itmp
  merge1 merge2 mixmask mixstamp newkillmsg newlastword newmotto no nteamID nteamPass ntitm qty questselect quit
  rename rest rest1 rest2 rest3 sell_slot shoptype skillstable sl slot song songkind sis_order sp_add_trait sp_adtsk
  sp_consume_trait sp_depot sp_extract_trait sp_mercpage sp_pbomb sp_poison sp_shop sp_terminal sp_trapadtsk
  sp_weapon split_itm subcmd2 sw_weapon teamjoin teammake teamquit ticon tl_g_head tl_g_tail tl_sp_slot tl_v_sound
  tmode tree usemode vrck vre vrk vrname vrs vrsk w1 w2 wager winner_show_winner winner_show_wmode_1 winner_show_wmode_2 winner_show_wmode_4 winner_show_wmode_6
  winner_show_wmode_3 winner_show_wmode_5 winner_show_wmode_7 stitle scontent senclosure urcmd urorder urorder2 select_icon channel
  combine mixnum mix1 mix2 mix3 mix4 mix5 mix6 mix7 drug effect equipment logid
  typeid who give getmoney show showtype kindid index_item money pgroup select extra
  actid postitem intro weaponkind event eventid buyitem num1 num2 num3 num4 num5 num6
  battlecmd bcmd killtype pick itemcmd amount1 amount2 amount3 amount4 amount5 amount6
  toid revote limitid gamemode control attacks attack heal hand nickname chatmode`.trim().split(/\s+/))
const cookieNames=new Set('volume dts_ui_mode nowbgmid bgmbrand hotkeyon gamevolume'.split(' '))
function configFiles(root,assets,override){
  const read=f=>override?.file===f?JSON.parse(override.body):readJson(path.join(root,'resources',f))
  const manifest=read('index.json')
  for(const [key,def] of Object.entries(manifest)){
    if(!/^[\w.-]+(?:\/[\w.-]+)*$/.test(def.file)||def.file.split('/').includes('..'))throw Error('Invalid resource path')
    const data=override?.file===def.file?Buffer.from(override.body):fs.readFileSync(path.join(root,'resources',def.file))
    assets.set(key,def.binary?data:Buffer.from('\n'.repeat(def.skip)+data.toString('utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n')))
  }
  for(const name of read('static.json')){
    if(name.includes('..')||name.includes('\\')||path.isAbsolute(name))throw Error('Invalid static file path')
    assets.set(name,()=>fs.readFileSync(path.join(root,'public',name)))
  }
  for(const name of modules.keys()){
    const m=/^gamedata\/templates\/([123])_(.+)\.tpl\.php$/.exec(name)
    if(m)assets.set('templates/'+directories[m[1]]+'/'+m[2]+'.htm','')
  }
  for(const [file,names] of Object.entries({players:'players',shopitem:'shopitem',reset:'log chat mapitem maptrap newsinfo gambling itemdepot'})){
    assets.set('gamedata/sql/'+file+'.sql',names.split(' ').map(k=>'RESET bra_'+k+';').join('\n'))
  }
  for(const name of ['activation','vncreation','vnworld'])assets.set('gamedata/sql/'+name+'.sql','')
  for(const name of ['systemmsg','adminmsg'])assets.set('gamedata/'+name+'.htm','')
  return read('arena.json')
}
function settings(c,$){
  const arena=c.options.arena
  for(const k of ['startmode','starthour','startmin','gamecfg','iplimit','iconlimit','newslimit','alivelimit','ranklimit','winlimit','noiselimit','chatlimit','chatrefresh','chatinnews'])$[k]=arena[k]
  Object.assign($,{allowcsscache:1,isLogin:1,gameversion:arena.version,checkstr:'\n'})
  Object.assign(c.constants,{STYLEID:'1',TEMPLATEID:1,TPLDIR:'./templates/default'})
}
// An open skill menu sends its other selectors too. Import only the
// fields owned by the active command, never an arbitrary variable name.
function skillFields($,post){
  if(post.mode!=='revskpts'||typeof post.command!=='string')return
  const forward=name=>{if(typeof post[name]==='string')$[name]=post[name]}
  const cmd=post.command
  if(/^upgskill_(?:s_hp|s_ad|tl_allin)$/.test(cmd))forward(cmd+'_nums')
  if(/^swtskill_(?:c1_veteran|c5_focus|c10_inspire|c21_creation)$/.test(cmd))forward(cmd.slice(9)+'upgpara')
  if(cmd==='actskill_c11_merc'&&typeof post.c11_mercmkey==='string'&&/^\d{1,6}$/.test(post.c11_mercmkey)){
    forward('c11_mercmkey')
    forward('c11_mercfire')
    forward('c11_mercchase')
    forward('c11_merc'+post.c11_mercmkey+'moveto')
  }
}
function bootstrap(c,$){
  const {arena,principal,server,db,founder,authKey}=c.options
  Object.assign(c.constants,{IN_GAME:true,GAME_ROOT:'/',GAMENAME:'bra'})
  c.include('include/global.func.php',$)
  c.include('include/user.func.php',$)
  $.magic_quotes_gpc=false
  const get=c.f.gstrfilter(c.globals._GET)
  const post=c.f.gstrfilter(c.globals._POST)
  c.globals._REQUEST=c.f.gstrfilter(c.globals._REQUEST)
  for(const input of [post,get]){
    for(const k of R.keys(input))if(fieldNames.has(k)||/^(?:itm|item|itms|itmk|mix|itmn|mitm|c22_seed_|vsname|skill|hotkey|command|var|value|cmd)[0-9]{1,2}$/.test(k))$[k]=input[k]
  }
  if(server.REQUEST_METHOD==='POST'){
    const profile=server.PHP_SELF==='/user.php'||server.PHP_SELF==='/valid.php'
    const command=server.PHP_SELF==='/command.php'
    if(profile||command)for(const field of ['motto','killmsg','lastword']){
      const key=profile?field:'new'+field
      if(typeof c.globals._POST[key]==='string')$[key]=battleLine(c.globals._POST[key],profile?120:60)
    }
  }
  // JS adds these to a command at submission time. Keep them private to
  // command POSTs. The same names elsewhere can be ordinary room variables.
  if(server.PHP_SELF==='/command.php'&&server.REQUEST_METHOD==='POST'){
    skillFields($,post)
    if(c.options.typedName&&c.options.typedName===c.globals._POST.rename){
      $.rename=customName(c.options.typedName)
    }
    for(const key of ['teamcmd','c24_confirm','c25_target','c25_kind','c25_count']){
      if(typeof post[key]==='string')$[key]=post[key]
    }
    if(['deploy','items','enhance'].includes(post.select_type)&&typeof post.fireseed_id==='string'&&
      /^[1-9]\d{0,9}$/.test(post.fireseed_id)){
      $.select_type=post.select_type
      $.fireseed_id=post.fireseed_id
    }
  }
  for(const k of cookieNames)if(c.globals._COOKIE[k]!=null)$[k]=c.globals._COOKIE[k]
  // The recipe form takes the author and the payer from the same
  // authenticated account, regardless of optional browser form fields.
  if(c.constants.CURSCRIPT==='vn_postitem')$.cid=principal?.uid
  const time=arena.utcOffsetMinutes
  Object.assign($,{db,tablepre:'bra_',gtablepre:'bra_',gamefounder:founder,authkey:authKey,
    slave_level:0,magic_quotes_gpc:false,cookiepath:'/',cookiedomain:'',headercharset:0,
    onlinehold:900,postinterval:1,moveut:Math.trunc(time/60),moveutmin:time%60,
    charset:'utf-8',dbcharset:'utf8',attackevasive:0,tplrefresh:0,bbsurl:'',homepage:'/',
    gameurl:'/',title:arena.title,errorinfo:0,gamecfg:1,now:c.f.time()+time*60,
    bra_user:principal?.username??null,bra_pass:principal?.password??null})
  ;[$.sec,$.min,$.hour,$.day,$.month,$.year,$.wday]=c.f.date('s,i,H,j,n,Y,w',$.now).split(',')
}
export class Arena {
  constructor({root=process.cwd(),settings={},assets=new Map(),founder='',authKey='',override=null}={}){
    const files=new Map()
    this.settings={...configFiles(root,files,override),...settings}
    this.resources=new Resources({modules,assets:files,version:1,extensions:new Map([
      ['gamedata/cache/vnmixitem_1.php',approvedFormulas],['gamedata/system.php',settingsModule],['include/template.func.php',()=>1],['include/masterslave.func.php',()=>1]
    ])})
    this.guide=new GuideSections()
    this.guide.attach(this.resources)
    this.layouts=universal(root,override)
    this.assets=assets
    this.library=new Library(root,override)
    this.objects=new ObjectIndex(root,override)
    const resource=file=>override?.file===file?JSON.parse(override.body):readJson(path.join(root,'resources',file))
    this.locations=new LocationRequests(resource)
    this.clock=new RoundClock(this)
    this.cards=new CardGuide(this.library,resource)
    this.grants=resource('starting-grants.json')
    this.announcements=new Map()
    const content=resource('announcements.json')
    for(const name of ['adminmsg','systemmsg']){
      this.announcements.set('gamedata/'+name+'.htm',content[name].map(line=>
        Buffer.from(line.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/\r?\n/g,'<br>'))))
    }
    this.audio=new LocalAudio(root)
    this.founder=founder
    this.authKey=authKey
  }
  init(view,now=Date.now()){
    const arena=this.settings
    if(!view.read('SELECT groomid FROM bra_game WHERE groomid=0').length){
      const start=arena.startmode===0?0:Math.floor(now/1000)+arena.utcOffsetMinutes*60
      view.write("INSERT INTO bra_game(groomid,starttime,gamevars,noisevars) VALUES(0,?,'{}','{}')",start)
    }
  }
  request(view,input={}){
    const page=input.page??'index'
    const internal=input.systemRoom!=null
    if(!routes.has(page)&&!internal)throw Error('No such game screen')
    const db=new RuleDatabase(view,{...input.database,locate:input.locate})
    const principal=input.uid?view.read('SELECT * FROM bra_users WHERE uid=?',input.uid)[0]:null
    if(principal&&principal.groupid<=0)throw Error('Account suspended')
    if(page==='admin'&&(!principal||principal.groupid<2||typeof input.manage!=='function'))throw Error('No administrative rights')
    const server={REQUEST_METHOD:input.method??(input.post?'POST':'GET'),REMOTE_ADDR:input.ip??'127.0.0.1',
      HTTP_USER_AGENT:input.userAgent??'',HTTP_HOST:'localhost',SCRIPT_NAME:'/'+page+'.php',
      PHP_SELF:'/'+page+'.php',QUERY_STRING:new URLSearchParams(input.get??{}).toString(),
      HTTPS:input.secure?'on':'off',...input.server}
    const cookies=Object.fromEntries(Object.entries(input.cookies??{}).filter(([k])=>cookieNames.has(k)))
    const fixed=input.now??Date.now()
    const arena=this.settings
    const overrides={
      build_render_city_png:(...args)=>renderCity(c,...args),
      get_item_place:name=>itemPlace(c,name),
      get_item_npcdrop:name=>itemSources(c).drops.get(name)??'',
      fcg_ensure_storage:()=>initializeMarket(view,this.library),
      fcg_bootstrap:(state,token,shop)=>this.cards.bootstrap(c,state,token,shop),
      ...cardAccounts(view,()=>c,input.language),
      writeover_vn_mixilst:row=>approveFormula(view,row),
      vn_adminlog:()=>null,
      update_db_player_structure:playerStructure,
      is_reverse_migration_mode:()=>false,get_user_sync_status:()=>null,get_reverse_migration_status:()=>null,should_auto_sync:()=>false,
      real_ip:()=>server.REMOTE_ADDR,
      template:(name,id=0,folder='')=>{
        if(!/^[a-zA-Z0-9_-]+$/.test(name))throw Error('Invalid template')
        if(folder)id=directories.indexOf(folder.split('/').at(-1))
        id=Number(id)||Number(c.globals.TEMPLATEID_OVERRIDE)||1
        const direct='gamedata/templates/'+id+'_'+name+'.tpl.php'
        return this.resources.modules.has(direct)?direct:'gamedata/templates/1_'+name+'.tpl.php'
      },
      dts_resolve_ui_template:()=>{
        const skin=input.skin??'universal'
        const id=Object.hasOwn(skins,skin)?skins[skin]:1
        return R.list([id,'./templates/'+directories[id]])
      },
      ...input.overrides
    }
    const c=new RuleContext({
      guide:page==='help'&&input.cachedGuide!==false?this.guide:undefined,
      extensions:input.skin==='universal'?this.layouts:input.skin?this.layouts.original:undefined,language:input.language??'zh-Hans',
      db,arena,bootstrap,principal,skinIndex:({classic:0,universal:1,nouveau:2,mobile:3})[input.skin]??1,findItem:input.findItem,library:this.library,objects:this.objects,locations:this.locations,grants:principal&&this.grants[principal.uid],systemRoom:input.systemRoom,passwordChanged:input.passwordChanged,founder:this.founder,authKey:this.authKey,
      resources:this.resources,env:{REMOTE_ADDR:server.REMOTE_ADDR},server,
      get:input.get,post:input.post,cookies,raw:input.raw,session:input.session,typedName:input.typedName,
      audio:this.audio,
      clock:()=>fixed,seed:input.seed,overrides,strict:input.strict??true,constants:input.constants,
      onMissing:input.onMissing,onLog:input.onLog,onRoll:input.onRoll,
      read:key=>this.announcements.get(key)?.[input.language==='en'?2:input.language==='zh-Hant'?1:0]??(this.assets.has(key)?this.assets.get(key)??false:undefined),
      exists:key=>this.assets.has(key)&&this.assets.get(key)!=null
    })
    input.onContext?.(c)
    if(internal&&page==='bot/revbotservice')c.globals._GET=R.from({oneshot:'1',respawn_chance:String(arena.botRespawnChance??35)})
    if(internal&&page==='clock'){
      c.constants.CURSCRIPT='index'
      c.run('include/common.inc.php')
    }else if(page==='v1/panel'||page==='v1/terminal'){
      sidePanel(c,view,page==='v1/terminal')
    }else if(page==='admin'){
      c.constants.CURSCRIPT='admin'
      c.constants.IN_ADMIN=true
      c.include('include/common.inc.php')
      c.globals.mygroup=principal.username===this.founder?10:R.int(principal.groupid)
      input.manage(c)
    }else c.run(page+'.php')
    if(page==='fcg'&&c.globals.fcg_state?.in_room&&c.globals.fcg_state.match){
      c.replayMatch=this.cards.replay(c,c.globals.fcg_state.match)
    }
    return c
  }
}
function settingsModule(c,$){settings(c,$);return 1}
