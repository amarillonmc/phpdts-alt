import fs from 'node:fs'
import path from 'node:path'
import {Engine} from 'php-parser'
import {guideTemplate} from './guide.mjs'
export const dir = path.resolve('.work/base')
export const parser = new Engine({parser:{version:'7.4',suppressErrors:false,extractDoc:false},lexer:{short_tags:true}, ast:{withPositions:true}})
export function walk(a,visit,parent=null,key=null) {
 if(!a || typeof a !== 'object')return
 if(a.kind && visit(a,parent,key)===false)return
 for(let k in a) if(k!=='loc' && k!=='errors' && a[k] && typeof a[k]==='object') walk(a[k],visit,Array.isArray(a)?parent:a,k)
}
export const read=file=>fs.readFileSync(path.join(dir,file),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n')
export function* files(tests=false) {
 for(const file of fs.readdirSync(dir,{recursive:true}).map(f=>f.replaceAll('\\','/')).sort()){
 if(file==='gamedata/build_assets/tiles.pack.php' || /^gamedata\/templates\/1_(?:report|fireseedpage)\.tpl\.php$/.test(file))continue
 // The Node admin handles both /admin.php and /v1/admin. Do not expose
 // unreachable PHP administration actions or obsolete installer strings.
 if(/^(?:admin\.php$|include\/admin\/|gamedata\/templates\/[123]_admin(?:_|\.))/.test(file))continue
 if(!file.endsWith('.php') || file.includes('.bak.') || (file.includes('/tests/')&&!tests))continue
 if(/^(?:config\.|devtools|autoload|login_old|login\.|install|rector|chmod|record_backend|record\.|botservice|errorpage|error\.|include\/(?:db_|weibolog|gameencrypt|template\.|JSON\.|masterslave\.)|gamedata\/(?:admincfg|clearlog|adminlog|banlist|gameinfo|newsinfo|combatinfo)|templates\/[^/]+\/templates\.lang|bot\/(?!rev))/.test(file))continue
 let t=read(file)
 if(/^gamedata\/(?:ruleset\/(?:LAIKAADVENT|RAIDCAGEDBIRD|YELLOWKNIFE)\/)?cache\/clubskills_1\.php$/.test(file)){
   // The long descriptions pointed at a cost or omitted a unit while the
   // combat layer and the short descriptions agree. Keep the actual costs.
   const caption=(id,from,to)=>{
     const pos=t.indexOf("'"+id+"' => Array")
     const at=t.indexOf(from,pos)
     if(pos<0||at<pos||at-pos>1100)throw Error('Missing club skill '+file+' / '+id)
     t=t.slice(0,at)+to+t.slice(at+from.length)
   }
   caption('c13_wingchun','[:ragecost:]%</span>殴熟','[:phydmgr:]%</span>殴熟')
   caption('c4_aiming','[:phydmgr:]</span>，命中率','[:phydmgr:]%</span>，命中率')
   caption('c12_garrison','「底力」升级成功。','「根性」升级成功。')
   caption('c19_woesea','<span class="yellow">超量</span>恢复','<span class="yellow">超量恢复</span>')
   caption('c19_nirvana',"[:rpr:]</span>点{$sktprp}","[:rpr:]</span>{$sktprp}")
   caption('c1_burnsp','[:maxgrg:]点</span>怒气','[:maxgrg:]</span>点怒气')
   caption('c1_burnsp','[:burnspr:]%</span>点','[:burnspr:]%</span>')
   // This is a damage element, not a general item trait.
   t=t.replace('>属性/纯粹</span>','>属性伤害/纯粹伤害</span>')
      .replace('{$sktpemsdmg}伤害；','{$sktpemsdmg}；')
      .replace('【冷冰冰】：造成冻气伤害\\r【冷冰冰】：造成冻气伤害','【冷冰冰】：造成冻气伤害')
   caption('c13_master','若武器是带“拳”字的钝器则减少','若武器是拳类钝器则减少')
   caption('npc_wisp','你对除<span class="yellow">[:targets:]%</span>以外其他玩家战斗造成和受到的伤害均变为0。','与目标名单以外的玩家战斗时，双方造成的伤害均为0。')
   caption('npc_mecstasy','打开后你对敌人以及敌人对你造成的伤害全部变为真实判定。（对防御特别高的玩家不适用）','开启后，双方武器直接造成等同于武器效果值的真实伤害。防守方拥有种火III、种火IV或防御力高于10000时，伤害为0。')
 }
 if(file.startsWith('gamedata/templates/'))t=guideTemplate(file,t)
 // Server-specific moderation announcements must never follow the ruleset
 // into a fresh deployment. Share the lobby's localized, escaped messages.
 if(file==='gamedata/templates/1_announce.tpl.php')t=`<?php
 if(!defined('IN_GAME'))exit('Access Denied');
 include template('header');
 $local_admin=file_get_contents('gamedata/adminmsg.htm');
 $local_system=file_get_contents('gamedata/systemmsg.htm');
 ?><section class="bf-announcements"><h2>服务器公告</h2>
 <?php if(!$local_admin&&!$local_system){ ?><p>暂无公告。</p><?php } ?>
 <p><?php echo $local_admin; ?></p><p><?php echo $local_system; ?></p>
 </section><?php include template('footer'); ?>`
 // The old template compiler breaks class names around {eval echo ...}.
 if(/^gamedata\/templates\/[23]_header\.tpl\.php$/.test(file)){
   t=t.replace(/((?:nv|mb)-page-|data-(?:nv|mb)-script=")\s*<\?php echo CURSCRIPT; \?>\s*"/g,'$1<?php echo CURSCRIPT; ?>"')
 }
 if(file==='gamedata/templates/1_slidingpanel.tpl.php'){
   const start=t.indexOf('<style>')
   if(start<=0||t.slice(start).includes('<?')||!t.slice(start).endsWith('</script>\n'))throw Error('Missing static panel boundary')
   t=t.slice(0,start)+'<link rel="stylesheet" href="/shell/panel.css"><script defer src="/shell/panel.js"></script>\n'
 }
 if(file==='gamedata/templates/2_game.tpl.php'){
   // On a fresh render we have the same ongoing encounter as the action
   // endpoint. A profile instead of the opponent loses access to skills.
   const profile="<?php include template('profile'); ?>"
   if(t.split(profile).length!==2)throw Error('Missing Nouveau main view')
   t=t.replace(profile,"<?php if($main=='battle_rev'){ include template('battle_rev'); } elseif($main=='battle'){ include template('battle'); } elseif($main=='itemmix_tips'){ include template('itemmix_tips'); } else { include template('profile'); } ?>")
 }
 if(file==='gamedata/templates/1_command.tpl.php'){
   // An unlocked terminal installs a long datalist. A second player's
   // unlock should not append it to every other player's command pane.
   t=t.replace("if(isset($gamevars['apis']))", "if(isset($gamevars['apis']) && isset($clbpara['console']))")
 }
 if(file==='gamedata/templates/1_itemmix_tips.tpl.php'){
   t=t.replace('<div style="width:720px">','<div class="mix-notebook" data-mb-main-kind="notebook">')
     .replace('<div style="width:720px max-width:740px">','<div class="mix-notebook element-notes" data-mb-main-kind="notebook">')
     .replaceAll('<div style="min-width: 500px;', '<div class="mix-pages" style="')
     .replace('<div id="tipsinfo">', '<button autofocus type="button" class="notebook-close" onclick="closeDialog(this.closest(\'dialog\'))">关闭</button><div id="tipsinfo">')
   if(t.split('class="mix-pages"').length!==3||!t.includes('notebook-close'))throw Error('Missing recipe notebook')
 }
 if(file==='gamedata/templates/1_sp_terminal.tpl.php'){
   t=t.replace('<div style="text-align: center; width: 608px;">','<div class="terminal-layout">')
     .replaceAll('<div style="width: 476px; float: left; margin-right: 5px;', '<div class="terminal-chart" tabindex="0" style="')
     .replace('<div style="width: 118px; float: right; margin-left: 5px;">','<div class="terminal-options">')
     .replace('<img class="dialog-background"', '<button type="button" class="terminal-close" onclick="closeDialog(this.closest(\'dialog\'))">关闭</button><img class="dialog-background"')
   if(!['terminal-chart','terminal-layout','terminal-options'].every(cls=>t.includes(cls)))throw Error('Missing terminal layout')
 }
 if(file==='gamedata/templates/1_radar.tpl.php'){
   t=t.replace('<?php echo $radarscreen?>','<section class="field-radar"><div class="mb-table-scroll radar-grid" role="region" aria-label="生命探测" tabindex="0"><?php echo $radarscreen?></div></section>')
 }
 if(file.endsWith('_sp_console_search.tpl.php')){
   const start=t.indexOf("<?php include_once config('itmlist',")
   const end=t.indexOf('</datalist>',start)
   if(start<0||end<=start)throw Error('Missing terminal suggestions')
   t=(t.slice(0,start)+t.slice(end+'</datalist>'.length))
     .replace('list="vsnamelist" maxlength="20"','list="terminal-suggestions" maxlength="256" autocomplete="off"')
     .replace('style="display;"','')
     .replace(/id="csearch([012])"/g,(_,n)=>'id="csearch'+n+'" onchange="this.form.elements.cstype.style.display='+(n==='2'?"''":"'none'")+'"')
 }
 if(file.endsWith('_vn_postitem.tpl.php')){
   let ingredients=0
   t=t.replace(/(<input type="text" name="vsname[0-4]"[^]*?maxlength=")30"/g,(_,head)=>{ingredients++;return head+'256"'})
   if(ingredients!==5)throw Error('Missing recipe ingredients in '+file)
 }
 if(!t.trim())continue
 let csv=!t.includes('<?')||/\/cache\/(?:mapitem|shopitem)_\d+\.php$/.test(file)
 if(!file.includes('/tests/')&&file!=='gamedata/system.php'&&file.startsWith('gamedata/')&&!file.startsWith('gamedata/templates/')&&t.includes('?>')&& !t.slice(t.indexOf('?>')+2).includes('<?') && /\S/.test(t.slice(t.indexOf('?>')+2))) {
 const remainder=t.slice(t.indexOf('?>')+2).trim()
 if(!remainder.startsWith('<'))csv=true
 }
 yield {file,t,csv}
 }
}
export function parse(t,file) {return parser.parseCode(t,file)}
