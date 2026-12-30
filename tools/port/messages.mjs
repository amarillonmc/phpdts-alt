// Static labels are identified at migration time. Messages in a room and its
// history stay neutral between clients. The browser only sees its own locale.
import {walk} from './files.mjs'
import {event,termId} from '../../packages/engine/events.mjs'
import {goalTemplate,originalGoals} from './goals.mjs'
import fs from 'node:fs'
import path from 'node:path'
// Prepare locale-neutral sentences before the original, single-pass strtr.
// Neither a player's name nor a location may act as a second template.
const minions=new Map(JSON.parse(fs.readFileSync(new URL('minions.json',import.meta.url),'utf8'))
  .map(([source,key,fields])=>[source,event(key,fields)]))
const han=/\p{Script=Han}/u
const groupRx=/[\p{Script=Han}々ー・「」『』，。？！：、；“”《》【】（）…～—￥×％]+/gu
const inlineText=/(?<=>)[^<>{}"'`\\\r\n=\[\]]+(?=<)/gu
const sentence=/^[^<>{}"'`$\\\r\n&=|/%#;:^~*\[\]⟦⟧⟪⟫]{1,260}$/u
const technical=/^(?:(?:SELECT|UPDATE|INSERT|REPLACE|CREATE|ALTER|DELETE|DROP)\s|https?:|\.?\.?\/|[\w-]*[\w.]+\/[\w.]+\/)/i
const origin='tools/port/language-ids.json'
const originals=fs.existsSync(origin)?JSON.parse(fs.readFileSync(origin,'utf8')):{}
const ids=new Map(Object.entries(originals).map(([id,s])=>[s,id]))
const report=new Map()
const safeFile=s=>s.replace(/\.php$/,'').replace(/\.tpl$/,'').replace(/^[123]_/,'')
function section(file){
  if(file.startsWith('gamedata/templates/'))return 'screen/'+safeFile(path.basename(file))
  if(file.startsWith('gamedata/ruleset/'))return 'rooms/'+file.split('/')[2]
  if(file.startsWith('gamedata/cache/'))return 'data/'+safeFile(path.basename(file))
  if(file.startsWith('include/game/'))return 'rules/'+safeFile(path.basename(file)).split(/[._]/)[0]
  if(file.startsWith('include/'))return 'rules/'+(file.split('/')[1]||'game').split('.')[0]
  if(file.startsWith('client/'))return 'browser/'+(file.split('/')[1]||'game').split('.')[0]
  return 'site/'+safeFile(path.basename(file)).split('.')[0]
}
function touch(s,file,line,fixture,mark=false){
  if(!mark&&!han.test(s))return s
  let id=ids.get(s)
  if(!id){
    if(fixture)return s
    if(ids.size>=999999)throw Error('Label capacity')
    id=String(ids.size+1).padStart(6,'0')
    ids.set(s,id);originals[id]=s
  }
  if(!fixture){
    let data=report.get(id)
    if(!data)report.set(id,data={id,zh:s,group:section(file),file,line,uses:0})
    data.uses++
  }
  return '⟪'+id+'⟫'
}
function single(s){
  if(!sentence.test(s)||technical.test(s))return false
  if(/^[-+._?!,]/.test(s)||/\b(?:class|html|function|var|style|onclick)\b/.test(s))return false
  if(/^\d+$/.test(s))return false
  return true
}
// These explanatory captions replace the clues once implicit in a Chinese
// object's spelling. No label participates in deciding what item it is.
export function weaponHints(){
  return {
    fist:touch('拳类钝器。「宗师」使用它时，物理伤害的降幅较小。','include/game/revattr.func.php',1285,false),
    club:touch('棍棒类钝器。可用钉子强化，多重武器及码语行人除外。','include/game/item.weapon_mod.php',73,false)
  }
}
export function localizeLiteral(value,file,line=0,fixture=false,inline=false){
  // Keep the entire supplied display line together, including kana. Both
  // the player's log and the announcement in chat use the same caption.
  if(file==='include/game/song.inc.php'&&value.includes('♪')){
    value=value.replace(/♪([^♪<>\r\n]+)♪/gu,(all,row)=>
      /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(row)
        ?'♪'+touch(row.trim(),file,line,fixture,true)+'♪':all)
  }
  if(file==='include/game/fortune.func.php'&&value.includes('「')){
    // File names, IP-free code examples and numbers are part of the joke.
    value=value.replace(/(?<=>)「[^<>\r\n\\\x60{}⟪⟫⟦⟧]+」(?=<)/gu,row=>touch(row,file,line,fixture))
  }
  if(file==='include/game/item.nachster_booster.php'||file==='include/game/dissociation.func.php'||file==='include/game/item.test.php'){
    value=value.replace(/你毅然决然地高喊了一句：“我·太·酷·啦~”|「我·太·酷·啦~」|「我　太　强　啦！」|按下这个按钮后，你突然觉得你很牛Ｂ。于是你仰天长啸：|你卸下外部武装，推门踏入猩红视界笼罩的真实湾城（模式ＥＸ）。|东方幻想乡这作游戏里面EXTRA的最终攻击|被老外们称作『幻月的Rape Time』，当然对象是你。/gu,row=>touch(row,file,line,fixture))
  }
  if(!han.test(value))return value
  const bind=(s)=>touch(s,file,line,fixture)
  const part=t=>{
    const v=t.trim()
    return han.test(v)&&single(v)?t.replace(v,()=>bind(v)):t.replace(groupRx,bind)
  }
  if(!inline&&single(value.trim()))return part(value)
  if(value.includes('>')&&value.includes('<'))value=value.replace(inlineText,part)
  return value.replace(groupRx,bind)
}
// Old storyboard artwork used English capitals inside every language.
// Reuse the same terms as the live win log, including Classic Modes (F04).
const titleLabels={
  'TIME REPLAY':'时光重现','LAST SURVIVOR':'最后幸存','LOCK RELEASE':'锁定解除',
  'DISSOCIATION':'幻境解离','NUCLEAR END':'核爆全灭','GAME CLEAR':'游戏通关',
  'CHAOS CLEAR':'混沌通关','PRICE ACCEPTED':'代价已支付','WORLD AS PAYMENT':'以世界为代价',
  'AXIOM OUTRUN':'超越公理','AXIOM DISMANTLED':'拆解公理','NO SURVIVORS':'无人幸存'
}
const titleRx=new RegExp('\\b(?:'+Object.keys(titleLabels).join('|')+')\\b','g')
export function localize(ast,file,t){
  const fixture=file.includes('/tests/'),template=file.startsWith('gamedata/templates/')
  if(fixture&&file.endsWith('/fcg_test.php'))return ast
  const scope=new WeakMap(),func=new WeakMap(),calls=new WeakMap()
  walk(ast,(n,p,k)=>{
    if(n.nativeBody||n.itemReference)return false
    const fn=n.kind==='function'?n.name.name:func.get(p)
    func.set(n,fn)
    const group=n.kind==='assign'&&n.left.kind==='variable'?n.left.name:scope.get(p)
    scope.set(n,group)
    const call=n.kind==='call'?n:calls.get(p)
    calls.set(n,call)
    if(!['inline','string','nowdoc'].includes(n.kind)||typeof n.value!=='string')return
    let s=n.value
    if(n.kind==='string'&&file==='include/game/aievent_minion.func.php'&&/^「.*\[\w+\].*」$/u.test(s)){
      if(!minions.has(s))throw Error('Unbound minion line at '+n.loc.start.line)
      n.value=minions.get(s)
      return
    }
    if(n.kind==='string'&&file.endsWith('/cache/elementmix_1.php')&&group==='emix_slip'){
      n.value=s.replace(/[^<>]+(?=<br>)/g,line=>touch(line,file,n.loc.start.line,fixture))
      return
    }
    if(n.kind==='string'&&han.test(s)&&!/[⟪⟦<>]/u.test(s)&&(
      file==='gamedata/ruleset/ELEVATOR/include/elevator.skills.config.php'&&group==='defs' ||
      file==='gamedata/ruleset/ELEVATOR/include/elevator.content.php'&&
        (group==='names'||group==='copy'||group==='texts'||fn==='elevator_objects') ||
      file==='gamedata/ruleset/ELEVATOR/questcfg_1.php'&&p?.key?.value==='desc'
    )){
      n.value=touch(s,file,n.loc.start.line,fixture)
      return
    }
    if(file==='gamedata/ruleset/ANOTHER/include/another.talents.php'&&n.kind==='string'&&p?.key?.value==='text'&&han.test(s)){
      n.value=touch(s,file,n.loc.start.line,fixture)
      return
    }
    if(n.kind==='string'&&file==='gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php'){
      if(fn==='laika_generate_tax_demands'){
        if(s===' 点'){n.value=' ';return}
        if(/^%最大(?:生命|体力)$/.test(s)){
          n.value=touch(s,file,n.loc.start.line,fixture)
          return
        }
      }
      if(fn==='laika_install_dynamic_dialogue')
        s=n.value=s.replace('（Cog of Cosmic Axiom）','')
      if(/^(?:laika_install_dynamic_dialogue|laika_generate_tax_demands)$/.test(fn)&&/^[（），。]$/.test(s)){
        n.value=touch(s,file,n.loc.start.line,fixture,true)
        return
      }
    }
    if(n.kind==='string'&&file==='gamedata/ruleset/LAIKAADVENT/cache/dialogue_1.php'&&group==='dialogues'){
      // Bind the nouns in the warning to the inventory. In particular,
      // "移动PC" must not be interpreted as the command "Move" plus "PC".
      s=n.value=s.replace(/移动PC(?=亮起的瞬间|只会招来一次警告)/g,'⟦i01152⟧')
      if(s.includes('挑战者之印、黑色碎片、【我想要领略真正的红杀之力】或破灭之诗')){
        const list=touch('、',file,n.loc.start.line,fixture,true)
        s=n.value=s.replace('挑战者之印、黑色碎片、【我想要领略真正的红杀之力】或破灭之诗',
          '⟦i01733⟧'+list+'⟦i01734⟧'+list+'⟦i01735⟧或⟦i00406⟧')
      }
    }
    if(n.kind==='string'&&file==='gamedata/ruleset/LAIKAADVENT/laika_1.php'&&han.test(s)&&
       (p?.key?.value==='desc'||p?.key?.value==='buff_desc')){
      n.value=touch(s,file,n.loc.start.line,fixture)
      return
    }
    if(n.kind==='string'&&/^gamedata\/ruleset\/(?:story_config|(?:LAIKAADVENT|RAIDCAGEDBIRD)\/story_1)\.php$/.test(file)){
      if(s.includes('RuleSet')&&s.includes('<br>')&&/Ruleset story|This ruleset/.test(s)){
        n.value=touch(s.split('<br>')[0].replace('RuleSet','规则集'),file,n.loc.start.line,fixture)
        return
      }
      if(s.includes('■'))s=n.value=s.replace(/■[^■]*■/g,title=>
        title.replace(titleRx,name=>touch(titleLabels[name],file,n.loc.start.line,fixture)))
    }
    if(file==='gamedata/ruleset/ACDTS_2011/cache/resources_1.php'&&n.kind==='string'&&/："[^"]+"$/.test(s)&&!/[<>]/.test(s)){
      n.value=touch(s.replace(/："([^"]+)"$/,'：“$1”'),file,n.loc.start.line,fixture)
      return
    }
    // A numeric requirement in a literal tooltip is not a closing tag.
    // Keep strict comparisons distinct from the original inclusive ≥.
    if(file.endsWith('/cache/tooltip_1.php')&&p?.key?.value==='title'&&
        !s.includes('<')&&s.includes('需当前生命>'))
      s=n.value=s.replace(/需当前生命>(?=\d)/g,'需当前生命高于')
    if(file==='include/game/aievent.func.php'&&n.loc.start.line>=104&&n.loc.start.line<146)return
    if(/^gamedata\/(?:ruleset\/(?:LAIKAADVENT|RAIDCAGEDBIRD|YELLOWKNIFE)\/)?cache\/npc_1\.php$/.test(file)
       &&n.kind==='string'&&p?.key?.value==='description'&&p.value===n){
      // Bind prefixes like SCP-173 and Master Artisan IDs with the sentence
      // that names them. Keep the colored hint separate and independently editable.
      n.value=s.replace(/<[^<>]+>|[^<>]+/g,part=>{
        if(part.startsWith('<'))return part
        const caption=part.trim()
        if(!caption)return part
        return part.replace(caption,()=>touch(caption,file,n.loc.start.line,fixture,true))
      })
      return
    }
    if(file==='gamedata/cache/ending_skills_1.php'&&group==='er_skills'&&n.kind==='string'&&han.test(s)){
      n.value=touch(s,file,n.loc.start.line,fixture)
      return
    }
    if(file.endsWith('/cache/achievement_1.php')&&n.kind==='string'){
      if(s==='地=月'){n.value=touch(s,file,n.loc.start.line,fixture);return}
      const template=goalTemplate(s)
      if(template){
        n.value=template.replace(groupRx,t=>touch(t,file,n.loc.start.line,fixture))
        return
      }
      // Full goal sentences that contain a literal percentage or an inequality.
      if(/^(?:在 LAIKAADVENT 中启动|在 RAID：暴走笼中鸟 中单局结算积分)/.test(s)&&!/[<>]/.test(s)){
        n.value=touch(s,file,n.loc.start.line,fixture)
        return
      }
    }
    if(file==='gamedata/cache/laika_titles.php'&&s.includes('生命上限>120')){
      n.value=touch(s.replace('生命上限>120','生命上限大于120'),file,n.loc.start.line,fixture)
      return
    }
    // The effect, its flavor line and the unlock condition are distinct
    // captions. Keep percentages, IDs and qualifiers together for translators.
    if(n.kind==='string'&&han.test(s)&&!/[<>⟦⟧{}`\\]|\[|\]|\$[A-Za-z_]/.test(s)&&(
      /\/cache\/(?:titles_1|clubskills_1|tooltip_1)\.php$/.test(file)&&(
        group==='title_desc'||p?.kind==='entry'&&['desc','bdesc','title'].includes(p.key?.value)
      )||/^gamedata\/cache\/(?:flash|laika|raid)_titles\.php$/.test(file))){
      let line=n.loc.start.line
      n.value=s.replace(/[^\r\n]+|[\r\n]/g,part=>{
        if(part==='\n'||part==='\r'){line++;return part}
        if(!han.test(part)||part.length>640)return localizeLiteral(part,file,line,fixture)
        const main=part.replace(/^\s*(?:-\s+)?/,'').trimEnd()
        return part.replace(main,()=>touch(main.replaceAll('\t','　'),file,line,fixture))
      })
      return
    }
    if((file==='gamedata/cache/fcgskills_1.php'||file==='gamedata/cache/build_titles.php'||file==='include/build/catalog.php'||file==='gamedata/cache/title_rewards_1.php'||fn==='account_boon_perks')&&n.kind==='string'&&han.test(s)&&!/[<>⟦⟧\r\n]/.test(s)){
      n.value=touch(s,file,n.loc.start.line,fixture)
      return
    }
    if(file==='gamedata/ruleset/FCG/cards.php'&&n.kind==='nowdoc'){
      // Bind complete fields, not just runs of Han characters. Card names mix
      // abbreviations, proper names and numbers, and some jokes need moving
      // the punchline. Keep typographic rarity marks and literal code outside.
      const cards=JSON.parse(s)
      let cursor=0
      const rows=s.split('\n')
      for(let i=0;i<rows.length;i++){
        const match=/^(\s*"(?:name|flavor)"\s*:\s*)("(?:[^"\\]|\\.)*")(,?\s*)$/.exec(rows[i])
        if(!match)continue
        const caption=JSON.parse(match[2])
        const prefix=/^(?:◆|✦|' OR 1=1 -- )?/.exec(caption)[0]
        const id=touch(caption.slice(prefix.length),file,n.loc.start.line+i+1,fixture)
        rows[i]=match[1]+JSON.stringify(prefix+id)+match[3]
        cursor++
      }
      if(cursor!==cards.length*2)throw Error('Missing FCG captions')
      n.value=rows.join('\n')
      return
    }
    if(fixture&&(/^(?:\/|#|~)/.test(s)||/\bSELECT\b|\bUPDATE\b|\bINSERT\b/.test(s)))return
    if((n.kind==='string'&&n.isDoubleQuote&&s.startsWith('/')&&/\/[iumsxD]*$/.test(s))||/^[/#~].+[/#~][uismD]*$/s.test(s))return
    if(call?.arguments[0]===n&&/^preg_/.test(call.what.name))return
    if(call?.arguments[0]===n&&/^(?:gm)?date$/.test(call.what.name)&&han.test(s)){
      if(!/^[YmdHis年月日時时分秒 :/.|-]+$/u.test(s))throw Error('Check localized time mask in '+file)
      n.value=touch(s,file,n.loc.start.line,fixture)
      return
    }
    if(/^(?:fcg_short_token|fcg_token_keywords|fcg_illustration_source|fcg_format_amount)$/.test(fn))return
    if(file.endsWith('include/fcg/presentation.php'))return
    if(!template&&/^(?:SELECT |UPDATE |INSERT |CREATE |SHOW |ALTER |REPLACE |DELETE )/i.test(s.trim()))return
    if(/\.(?:jpg|jpeg|png|gif|webp|php|js|mp4|htm|css)$/i.test(s)&&!s.includes('<'))return
    // The counter belongs to the noun. Keep both in the same caption so
    // "rivet number 3" doesn't gain a spurious generic "units" in English.
    if(file==='include/game/item.xharmer_mod.php'&&group==='log')
      n.value=n.value.replace('枚<span class="tmagenta">恶魔角铆钉','<span class="tmagenta">枚恶魔角铆钉')
    const before=n.value
    n.value=localizeLiteral(before,file,n.loc.start.line,fixture,n.kind==='inline'||p?.kind==='encapsedpart')
    if(/^(?:gamedata\/)(?:ruleset\/(?:LAIKAADVENT|RAIDCAGEDBIRD|YELLOWKNIFE)\/)?cache\/club(?:2[345])?skills_1\.php$/.test(file))
      n.value=n.value.replace(/[，。；～]/g,mark=>touch(mark,file,n.loc.start.line,fixture,true))
    // Final punctuation following an interpolated number, item or closing
    // colour tag is separate from prose. Mark static source only, never UGC.
    if(!template&&typeof group==='string'&&/^(?:log|.*_msg)$/.test(group)){
      n.value=n.value.replace(/[（）。！？；，：]/g,mark=>touch(mark,file,n.loc.start.line,fixture,true))
    }
    if(template&&n.kind==='inline'||typeof group==='string'&&/(log|news|message|msg)$/.test(group)){
      n.value=n.value.replace(/(?<![。！？])([。！？；，：])(?=<\/(?:span|strong|p|div|td)>|<br\s*\/?>|\s*\n)/igu,
        mark=>touch(mark,file,n.loc.start.line,fixture,true))
    }
  })
  return ast
}
export function captureClients(){
  const files=JSON.parse(fs.readFileSync('resources/static.json','utf8')),clients={}
  for(const name of [...files,'shell/panel.js']){
    if(!/\.(js|css)$/.test(name))continue
    let content=fs.readFileSync(path.join('public',name),'utf8')
    if(!han.test(content))continue
    const fname='client/'+name
    const keys={}
    for(const [i,t] of content.split('\n').entries()){
      if(/^\s*(?:\/\/|\/\*|\*)/.test(t))continue
      for(const [str] of t.matchAll(groupRx))if(han.test(str))keys[str]=touch(str,fname,i+1,false)
    }
    if(Object.keys(keys).length)clients[name]=keys
  }
  fs.writeFileSync('resources/client-labels.json',JSON.stringify(clients,null,2)+'\n')
}
// Loadout records keep category, price and appearance IDs. Only the visible
// label travels to the language pack. Reruns preserve hand-edited equipment.
function captureAppearance(){
  const source='gamedata/paperdoll/catalog.json'
  const original=fs.readFileSync(path.join('.work/base',source),'utf8').replace(/^\uFEFF/,'')
  const rows=JSON.parse(original)
  const file='resources/paperdoll/catalog.json'
  const data=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
  let changed=false
  for(const name of ['hair','top','bottom','accessories']){
    for(const entry of rows[name]){
      const line=original.slice(0,original.indexOf(JSON.stringify(entry.label))).split('\n').length
      const token=touch(entry.label,source,line,false)
      const current=data[name].find(row=>row.id===entry.id)
      if(current?.label===entry.label){current.label=token;changed=true}
    }
  }
  if(changed)fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n')
}
// Remove one occurrence of an obsolete hint after the rule table has
// replaced it with references to the actual award and stage.
export function unbindHint(text){
  for(const [,id] of text.matchAll(/⟪(\d{6})⟫/g)){
    const row=report.get(id)
    if(!row||row.uses<1)throw Error('Missing original title hint '+id)
    if(--row.uses===0)report.delete(id)
  }
}
export function saveMessages(){
  captureAppearance()
  captureClients()
  fs.mkdirSync('.work/report',{recursive:true})
  const sorted=[...report.values()].sort((a,b)=>a.id.localeCompare(b.id))
  fs.writeFileSync(origin,JSON.stringify(originals,null,2)+'\n')
  fs.writeFileSync('.work/report/messages.json',JSON.stringify(sorted))
  console.log('Translatable message IDs',report.size,'occurrences',sorted.reduce((t,v)=>t+v.uses,0))
}
const sourceTerms=Object.fromEntries(fs.readFileSync('docs/glossary.md','utf8').split('\n')
  .filter(line=>/^\| [A-Z]\d\d /.test(line)).map(line=>{
    const [,code,zh]=line.split('|')
    return [termId(code.trim()),zh.trim()]
  }))
export function messageText(s){return typeof s==='string'?originalGoals(s).replace(/⟪(u\d{5})⟫/g,(m,k)=>sourceTerms[k]??m).replace(/⟪(\d{6})⟫/g,(m,k)=>originals[k]??m):s}
