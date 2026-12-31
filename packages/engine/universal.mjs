import {entryTag,playDraftField} from './play-draft.mjs'
import {arenaDate} from './time.mjs'
import {escapeHtml} from './strings.mjs'
import {locationStill} from './scenes.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {bool,str,int,at,keys,vals} from './values.mjs'

const template=name=>'gamedata/templates/1_'+name+'.tpl.php'
const html=text=>str(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const sub=(c,$,name)=>c.include(c.f.template(name),$)
function fragment(c,$,name,id=template(name)){
  c.buffers.push([])
  try{
    c.resources.modules.get(id)(c,$)
    return c.buffers.at(-1).join('')
  }finally{c.buffers.pop()}
}
const logo='<svg viewBox="0 0 42 38" aria-hidden="true"><path d="M3 0H14L21 8 28 0H39L27 14 32 19 41 11V23L22 38 1 23V11L10 19 15 14Z"/><path class="bf-cut" d="M21 19 27 24 21 29 15 24Z"/></svg>'
const globe='<svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9"/><ellipse cx="10" cy="10" rx="4" ry="9"/><path d="M1 10h18"/></svg>'
const chevron='<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M2 8H14M8 2L14 8 8 14"/></svg>'
const pin='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22S4 14 4 9a8 8 0 1116 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/></svg>'

function texts(root,override){
  const read=name=>override?.file==='ui/'+name+'.json'?JSON.parse(override.body):JSON.parse(fs.readFileSync(path.join(root,'resources/ui',name+'.json'),'utf8').replace(/^\uFEFF/,''))
  const all={...read('common'),...read('arena')}
  const copies=['zh-Hans','zh-Hant','en'].map((lang,i)=>{
    const entries=Object.fromEntries(Object.entries(all).map(([id,line])=>{
      if(!Array.isArray(line)||line.length!==3||!line[i])throw Error('Missing arena label '+id+'/'+lang)
      return [id,html(line[i])]
    }))
    return (id,values={})=>(entries[id]||id).replace(/\{(\w+)\}/g,(s,key)=>html(values[key]??s))
  })
  return c=>copies[c.options.language==='en'?2:c.options.language==='zh-Hant'?1:0]
}
function select(name,choice,options,label){
  return `<select aria-label="${label}" name="${name}" onchange="buffaloPreference({${name}:this.value})">${options.map(([id,text])=>`<option value="${id}"${id===choice?' selected':''}>${text}</option>`).join('')}</select>`
}
export function switcher(t,lang,skin){
  return `<div class="bf-prefs" data-save-error="${t('displayError')}" onkeydown="event.stopPropagation()" onkeyup="event.stopPropagation()"><label>${globe}${select('language',lang,[['zh-Hans','简体中文'],['zh-Hant','繁體中文'],['en','English']],t('language'))}</label>
    <label>${select('skin',skin,[['universal',t('universal')],['classic',t('classic')],['nouveau','Nouveau'],['mobile',t('mobile')]],t('theme'))}</label></div>`
}

// An entry draft may travel only within this account, room and round.
function entryKey(c,$){
  const tag=entryTag(c,$)
  return tag?' data-bf-entry="'+tag+'"':''
}
function originalHeader(c,$,t,skin,id){
  const template=fragment(c,$,'header',id).replace('<span>⟪006497⟫</span>','<span>'+t('siteMenu')+'</span>')
  const controls=switcher(t,c.options.language,skin)
  if(skin==='classic'){
    c.emit(template,playDraftField(c),`<div class="bf-classic-tools"${entryKey(c,$)}>${controls}</div>`)
    return 1
  }
  const mobile=skin==='mobile'
  const trigger=`<button type="button" class="bf-display-toggle${mobile?' mb-topbar__btn':''}" aria-label="${t('displaySettings')}" title="${t('displaySettings')}" popovertarget="bf-display">${globe}<span>${c.options.language==='en'?'EN':c.options.language==='zh-Hant'?'繁':'简'}</span></button>`
  const panel=`<section popover="auto" id="bf-display" aria-label="${t('displaySettings')}"${entryKey(c,$)}>
    <div><strong>${t('displaySettings')}</strong><button type="button" popovertarget="bf-display" popovertargetaction="hide" aria-label="${t('close')}">×</button></div>
    ${controls}</section>`
  const place=mobile?'<a href="?ui_mode=desktop" class="mb-topbar__btn':'<a href="?ui_mode=mobile" class="nv-topbar__tool"'
  const start=template.indexOf(place)
  if(start<0)throw Error('Missing layout switch '+skin)
  // Mobile keeps the direct Classic shortcut in its navigation drawer.
  const after=mobile?template.indexOf('</a>',start)+4:start
  const source=template.slice(0,start)+trigger+template.slice(after)
  const pos=source.indexOf('<main ')
  if(pos<0)throw Error('Missing layout body '+skin)
  c.emit(source.slice(0,pos),playDraftField(c),panel,source.slice(pos))
  return 1
}

function header(c,$,t){
  const base=fragment(c,$,'header')
  const cut=base.indexOf('<div class="title"')
  if(cut===-1)throw Error('Missing shared page header')
  // Preserve the template's script order, hotkeys and page-specific callbacks.
  const page=c.constants.CURSCRIPT
  const logged=bool($.cuser)
  const link=(key,url=key+'.php',label=key,extra='')=>`<a href="${url}" ${key===page?'aria-current="page"':''}>${t(label)}${extra}</a>`
  c.emit(base.slice(0,cut).replace(/<!DOCTYPE[^>]*>/i,'<!doctype html>').replace(/<title>[^<]*<\/title>/,'<title>'+t('title')+' · BUFFALO</title>'))
  c.emit(playDraftField(c),`<header class="bf-bar"${entryKey(c,$)}><div class="bf-inner">
    <a class="bf-brand" href="/" title="${t('title')}">${logo}<span>BUFFALO</span></a>
    <nav>${link('index','/','lobby')}${link('game')}${link('map')}${link('news')}${link('record','record.php','replay')}${link('help')}
      <details class="bf-more">
        <summary aria-label="${t('otherNav')}">${t('other')}<span></span></summary>
        <div>
        ${link('alive')}${link('winner')}${link('rank')}${link('fireseed_shop')}${link('build')}
        ${link('vnworld')}${link('vn_create','vn_create.php?kind=npc','npcDesign')}${link('vn_create','vn_create.php?kind=item','itemDesign')}
        ${link('admin')}${link('community','https://bbs.brdts.online/')}${link('credits','https://bbs.brdts.online/?thread-2.htm')}
        ${page==='game'?`<a href="#" data-bf-record data-start="${t('startRecording')}" data-stop="${t('stopRecording')}" onclick="stopRecording();return false">${t('stopRecording')}</a>`:''}
        </div>
      </details>
    </nav>
    <div class="bf-user">${logged?
      link('messages','messages.php','messages',bool($.new_messages)?'<i>NEW</i>':'')+link('user_profile','user_profile.php','profile'):
      link('register')}</div>
    ${switcher(t,c.options.language,'universal')}
  </div></header><main class="bf-page">`)
}
function footer(c,$){
  const base=fragment(c,$,'footer')
  const cut=base.indexOf('<div width="100%" id="footer">')
  if(cut<0)throw Error('Missing game credits')
  c.emit('</main>',base.slice(cut))
}
const serverTime=$=>'<time>'+arenaDate($)+'</time>'
const battleLines=[['motto','011702','017391'],['killmsg','017244','017392'],['lastword','003513','017393']]
function portrait(c,$,t,icon=0){
  const gender=(id,field)=>`<label><input id="${id}" type="radio" name="gender" value="${field}"${($.gender==='f')===(field==='f')?' checked':''}>${html(at($.sexinfo,field))}</label>`
  return `<h2>${t('entryPreview')}</h2>
      <div id="userIconImg"><img width="140" height="80" src="${html(c.f.avatar_image_path($.gender,icon))}" alt="${icon}"></div>
      ${bool($.username)?`<strong>${html($.username)}</strong>`:''}
      <div class="bf-gender" role="group" aria-label="⟪011577⟫">${gender('male','m')}${gender('female','f')}</div>
      <div class="bf-portrait-number">
        <button type="button" data-step="-1" aria-label="${t('entryPrev')}">‹</button>
        <select id="icon" name="icon" aria-label="⟪011580⟫">${vals($.iconarray).map(str).join('')}</select>
        <button type="button" data-step="1" aria-label="${t('entryNext')}">›</button>
      </div>
      <small>${t('entryRandom')}</small>`
}

function registration(c,$,t){
  sub(c,$,'header')
  c.emit(`<section class="bf-entry bf-registration">
    <header>
      <div><h1>${t('register')}</h1><p>${t('registrationIntro')}</p></div>
      <a href="/">${t('registrationBack')}${chevron}</a>
    </header>
    <form method="post" action="register.php" name="reg" id="reg" data-offline="${t('registrationError')}">
      <input type="hidden" name="cmd" value="post_register">
      <section class="bf-credentials">
        <h2>${t('registrationDetails')}</h2>
        <label>${t('username')}
          <input type="text" name="username" maxlength="15" autocomplete="username" required spellcheck="false" autocapitalize="off" aria-describedby="signup-name">
        </label>
        <small id="signup-name">⟪017383⟫</small>
        <div class="bf-pass-pair">
          <label>${t('password')}
            <input id="npass" type="password" name="npass" minlength="8" maxlength="256" autocomplete="new-password" required aria-describedby="signup-pass">
          </label>
          <label>${t('registrationConfirm')}
            <input id="rnpass" type="password" name="rnpass" minlength="8" maxlength="256" autocomplete="new-password" required aria-describedby="signup-pass">
          </label>
        </div>
        <small id="signup-pass">${t('registrationPasswordHint')}</small>
      </section>
      <section class="bf-identity">${portrait(c,$,t)}</section>
      <section class="bf-register-lines">
        <h2>${t('entryLines')} <small>${t('entryLimit')}</small></h2>
        <div>${battleLines.map(([key,label,help])=>`<label><span>⟪${label}⟫</span>
          <input type="text" name="${key}" maxlength="30" aria-describedby="guide-${key}" placeholder="${t('hint_'+key)}">
          <small id="guide-${key}">⟪${help}⟫</small></label>`).join('')}</div>
        <output id="notice" role="alert" tabindex="-1"></output>
        <div class="bf-entry-actions">
          <button type="reset" id="reset" name="reset">⟪016631⟫</button>
          <button type="submit" id="post">${t('register')}${chevron}</button>
        </div>
      </section>
    </form>
  </section>`)
  sub(c,$,'footer')
}

// Keep the entry form tied to the same eligible titles, classes, races and
// portrait limits as the other layouts. A hidden option must never grant it.
function entry(c,$,t){
  sub(c,$,'header')
  const icon=int($.select_icon)
  const current=icon>=0&&icon<=c.f.player_icon_limit($.gender)?icon:0
  const opt=(key,label)=>`<option value="${int(key)}">${html(label)}</option>`
  const classes=(values,label)=>`<optgroup label="⟪${label}⟫">${vals(values).map(k=>opt(k,at($.clubinfo,k))).join('')}</optgroup>`
  const titles=bool($.udata)?vals(at($.nicksrev,'nicks')).map(id=>{
    const about=str(at(at($.title_desc,id),'title')).replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]*>/g,'').trim()
    return `<option value="${int(id)}"${int(at($.udata,'nick'))===int(id)?' selected':''} data-effect="${html(about)}">${html(at($.titles_list,id))}</option>`
  }).join(''):''
  const hasClass=titles&&bool($.t1_list)&&bool($.t2_list)
  c.emit(`<section class="bf-entry">
    <header><img src="img/story_0.gif" alt="" width="90" height="90">
      <div><h1>${t('entryTitle')}<small>${t('entryMatch',{n:int($.gamenum)})}</small></h1>
      <p>${t('entryWelcome')}</p></div></header>
    <form method="post" action="valid.php" name="valid" id="bf-entry" autocomplete="off">
    <input type="hidden" name="mode" value="enter">
    <section class="bf-identity">
      ${portrait(c,$,t,current)}
      ${c.f.talent_enabled()?`<label class="bf-race">${t('entryAppearance')}
      <select name="race">${keys($.entry_races).map(key=>opt(key,at($.entry_races,key))).join('')}</select></label>
      <small>⟪017401⟫</small>`:''}
    </section>
    <section class="bf-entry-fields">
     ${titles?`<h2>${t(hasClass?'entryLoadout':'entryWeapon')}</h2>
      <div class="bf-entry-selections">
        <div><label>⟪011670⟫<select name="nick" id="nick" aria-describedby="nickcmt">${titles}</select></label>
         <small>⟪017227⟫</small></div>
        ${hasClass?`<div><label>⟪013209⟫<select name="club">${classes($.t2_list,'010102')}${classes($.t1_list,'010103')}</select></label>
          <small>${t('entryClassHelp')}</small></div>`:''}
      </div><output id="nickcmt" for="nick" aria-live="polite"></output>`:''}
     <h2>${t('entryLines')} <small>${t('entryLimit')}</small></h2>
     ${battleLines.map(([key,label,help])=>`<label class="bf-entry-line"><span>⟪${label}⟫</span><input type="text" name="${key}" maxlength="30" title="⟪${help}⟫" placeholder="${t('hint_'+key)}" value="${escapeHtml($[key],3,'UTF-8',false)}"></label>`).join('')}
     <div class="bf-entry-actions">
      <button type="reset" name="reset">⟪016631⟫</button>
      <button type="submit" name="enter" value="1">${t('entryStart')}${chevron}</button>
     </div>
    </section>
    </form>
  </section>`)
  sub(c,$,'footer')
}
function lobby(c,$,t){
  sub(c,$,'header')
  const playing=int($.gamestate)>10
  const hasTime=playing||int($.starttime)>int($.now)
  const room=int($.groomid),round=int($.gamenum)
  const background=$.hour<5?129:$.hour<12?121:$.hour<19?125:124
  const zone=(label,value)=>`<div><dt>${t(label)}</dt><dd>${value}</dd></div>`
  const stat=(label,key)=>`<div><dt>${t(label)}</dt><dd id="${key}">${int($[key])}</dd></div>`
  c.emit(`<div class="bf-lobby">
    <div class="bf-hero">
      <img class="bf-cover" alt="" fetchpriority="high" src="/img/location/bay/${background}.jpg">
      <div class="bf-intro">
        <div class="bf-edition"><span>${html($.gameversion)}</span><i></i>${room?t('room',{n:room}):t('mainRoom')}</div>
        <h1>${t('gameName')}</h1>
        <div class="bf-match"><strong>${t('round',{n:round})}</strong><span>${str(at($.gstate,$.gamestate))}</span></div>
        <div class="bf-time">${t(playing?'elapsed':'startsIn')} <strong id="timing">${hasTime?'00:00:00':t('pending')}</strong>
        ${hasTime?`<script>updateTime(${Math.max(1,int($.timing))},${playing?1:0});</script>`:''}</div>
      </div>
      <section class="bf-access">
        ${bool($.cuser)?`<a class="bf-account" href="user_profile.php"><small>${t('profileDetails')}</small><strong>${html($.cuser)}</strong></a>
          <form method="post" name="togame" action="game.php"><input type="hidden" name="mode" value="main">
            <button type="submit" class="bf-primary" name="enter">${t('game')}${chevron}</button></form>
          <form method="post" name="quitgame" action="game.php"><input type="hidden" name="mode" value="quit">
            <button type="submit" name="quit" class="bf-quiet">${t('logout')}</button></form>`:
          `<form method="post" name="login" action="login.php">
            <input type="hidden" name="mode" value="main">
            <label>${t('username')}<input name="username" type="text" autocomplete="username" maxlength="20" required></label>
            <label>${t('password')}<input name="password" type="password" autocomplete="current-password" maxlength="256" required></label>
            <button type="submit" class="bf-primary" name="enter">${t('login')}${chevron}</button>
            <a href="register.php">${t('register')}</a>
          </form>`}
      </section>
    </div>
    <div class="bf-census"><dl>${stat('total','validnum')}${stat('survivors','alivenum')}${stat('dead','deathnum')}</dl>
      <div class="bf-clock">${t('serverTime')}${serverTime($)}</div>
      <button type="button" class="bf-rooms" onclick="showModalDialog(document.getElementById('roomlist'))">${t('rooms')}${chevron}</button>
    </div>
    <div class="bf-panels">
      <section class="bf-zones">
        <h2>${t('zones')}</h2>
        <dl>${zone('openZones',int($.areanum))}${zone('interval',t('minuteCount',{n:int($.areahour)}))}
          ${zone('increase','+'+int($.areaadd))}${zone('cutoff',t('afterZone',{n:int($.arealimit)}))}
          ${zone('escape',bool($.areaesc)&&int($.gamestate)<40?t('on'):t('off'))}
        </dl><p>${t('warning')}</p>
      </section>
      <section class="bf-board">
        <h2>${t('notice')}</h2>
        <div class="bf-notice">${str($.adminmsg).trim()||t('quiet')}</div>
        ${str($.systemmsg).trim()?`<h3>${t('announced')}</h3><div>${str($.systemmsg)}</div>`:''}
        <dl>${!room?zone('lastRound',`<span id="lastwin">${round<=1&&!bool($.winner)?t('noRounds'):str(at($.gwin,$.winmode))}</span>`):''}
        ${!room&&bool($.winner)?zone('lastWinner',`<span id="lastwinner">${html($.winner)}</span>`):''}
        ${bool($.hplayer)?zone(playing?'bestDamage':'lastDamage',`${html($.hplayer)} · ${int($.hdamage)}`):''}</dl>
        <a class="bf-guide" href="help.php"><b>${t('firstGame')}</b>${t('readGuide')}${chevron}</a>
      </section>
    </div>
  </div>`)
  sub(c,$,'roomlist')
  sub(c,$,'footer')
}

// Keep the original cells (including their action bindings and inline tooltips).
// Only structural tags count. A subtable in the wound graphic must stay intact.
function tablesIn(source){
  const found=[],stack=[]
  for(const match of source.matchAll(/<(\/?)(table|tr|td)\b[^>]*>/gi)){
    const end=match[1],tag=match[2].toLowerCase(),pos=match.index
    if(tag==='table'&&!end){
      const section={start:pos,finish:-1,depth:stack.length,rows:[],cell:0}
      found.push(section)
      stack.push(section)
      continue
    }
    const current=stack.at(-1)
    if(!current)continue
    if(tag==='table'){current.finish=pos+match[0].length;stack.pop()}
    else if(tag==='tr'&&!end)current.rows.push([])
    else if(tag==='td'){
      if(!end)current.cell=pos+match[0].length
      else current.rows.at(-1)?.push(source.slice(current.cell,pos))
    }
  }
  return found
}
function profile(c,$,t){
  const source=fragment(c,$,'profile')
  const tables=tablesIn(source)
  const data=tables.find(x=>x.rows.length===10&&x.rows[0].length===4&&source.slice(x.start,x.start+300).includes('id="nickinfo"'))
  const gear=tables.filter(x=>x.start>data?.finish&&x.rows.length===7&&x.rows[0].length===5)
  if(!data||gear.length!==2||data.rows.map(x=>x.length).join(',')!=='4,6,4,4,4,6,6,6,6,6'){
    c.emit('<div class="bf-scroll">',source,'</div>')
    return
  }
  const r=data.rows
  const wrapper=tables.find(x=>x.start<data.start&&x.finish>gear[1].finish)
  const stat=(row,col,label='')=>`<div><dt>${label||r[row][col]}</dt><dd>${r[row][col+1]}</dd></div>`
  const gauge=(row,key,cap)=>`<div class="bf-${key}" data-bf-value="${int($[key])}" data-bf-max="${int($[cap])}"><dt>${t(key)}</dt>
    <dd>${r[row][3]}</dd><span style="--pct:${Math.max(0,Math.min(100,100*int($[key])/Math.max(1,int($[cap]))))}%"></span></div>`
  const model=r[1][5].replace(/((?:top|left|height|width|right|bottom):\s*-?\d+)(?=;|")/ig,'$1px')
  const hostile=int($.gamestate)===40?'<b class="yellow">⟪016545⟫</b>':int($.gamestate)===50?'<b class="red">⟪016546⟫</b>':''
  const table=(entry,key)=>`<section class="bf-list" id="bf-${key}"><h3>${t(key)}</h3>
    ${source.slice(entry.start,entry.finish)}</section>`
  c.emit(source.slice(0,wrapper?.start??data.start),
    `<div class="bf-player" id="bf-player">
      <div class="bf-summary"><strong id="nickinfo">${r[0][0]}</strong>
        <span>${t('playerNo',{sex:str(at($.sexinfo,$.gd)),n:str($.sNo)})}</span>
        <span>${t('weather')} · <span id="weather-name">${str(at($.wthinfo,$.weather))}</span></span>
        <span>${serverTime($)} ${hostile}</span>
      </div>
      <div class="bf-stats">
        <div class="bf-identity"><div class="bf-avatar">${r[1][0]}</div>
          <dl>${stat(5,0,t('att'))}${stat(6,0,t('def'))}</dl>
          <dl class="bf-choices">${stat(7,0)}${stat(8,0)}${stat(9,0)}</dl>
        </div>
        <div class="bf-condition">
          <dl class="bf-gauges">${gauge(8,'hp','mhp')}${gauge(7,'sp','msp')}${gauge(9,'ss','mss')}</dl>
          <dl>${stat(1,1,t('lvl'))}${stat(2,0,t('exp'))}${stat(3,0)}${stat(4,0)}${stat(5,2,t('money'))}${stat(6,2)}</dl>
        </div>
        <div class="bf-expertise"><dl>
          ${stat(1,3)}${stat(2,2)}${stat(3,2)}${stat(4,2)}${stat(5,4)}${stat(6,4)}
          ${stat(7,4,t('rage'))}${stat(8,4,t('skillpoint'))}${stat(9,4,t('killnum'))}
        </dl></div>
        <div class="bf-model">${model}</div>
      </div>
    </div>
    <div class="bf-equipment">${table(gear[0],'gearShort')}${table(gear[1],'bag')}</div>`,
    wrapper?source.slice(wrapper.finish):'')
}
function field(c,$,t){
  sub(c,$,'header')
  sub(c,$,'elevator')
  sub(c,$,'flash_companion')
  c.emit('<div id="dialogue-container">')
  if($.dialogue_id!=null)sub(c,$,'dialogue')
  $.bgm=c.f.init_bgm(1)
  $.location_scene=c.f.location_scene($.pdata)
  $.location_image=locationStill($.pls,$.location_scene)
  const scene=/^[\w/-]*$/.test(str($.location_scene))?str($.location_scene):''
  c.emit(`</div><div id="notice"></div>
  <div id="ingamebgm" style="display:none">${str($.bgm)}</div>
  <script>var CURSCRIPT='game'</script>
  <style>body{background-image:url("img/location/${$.location_image}.jpg");background-position:center;background-size:cover;background-attachment:fixed}</style>
  <video id="location-video" muted loop playsinline hidden aria-hidden="true"></video>`)
  sub(c,$,'weather_effects')
  c.emit(`<script>updateBackgroundImage(${int($.pls)},'${scene}')</script>`)
  if(bool($.horizon))c.emit('<style>html{filter:hue-rotate(5deg)}.bf-field{--bf-line:#464869;--bf-card:#171935ed}</style>')
  const place=at($.plsinfo,$.pls)??at(at($.hplsinfo,$.pgroup),$.pls)
  c.emit(`<nav class="bf-jump" aria-label="${t('jumpToGame')}">
    <a href="#bf-controls">${t('controls')}</a><a href="#main">${t('status')}</a>
    <a href="#bf-gearShort">${t('gearShort')}</a><a href="#chat">${t('radio')}</a>
  </nav>
  <div class="bf-field">
    <section class="bf-main"><div id="main">`)
  sub(c,$,['battle','battle_rev','itemmix_tips'].includes($.main)?$.main:'profile')
  c.emit('</div><div id="hidden-model">')
  if(at($.clbpara,'noskip_dialogue')==='opening')sub(c,$,'opening')
  c.emit(`</div></section>
  <section class="bf-controls" id="bf-controls">
    <div class="bf-place"><a href="map.php" target="_blank" rel="noopener" title="${t('map')}">${pin}<strong id="pls">${str(place)}</strong></a>
      <span>${t('survivors')} <b id="anum">${int($.alivenum)}</b></span></div>
    <aside class="bf-mini" hidden></aside>
    <div id="log" role="log">${str($.log)}</div>
    <form method="post" id="gamecmd" name="gamecmd"><div id="cmd">`)
  c.emit($.wheelchair_panel)
  if(int($.hp)<=0)sub(c,$,'death')
  else if(bool(at($.clbpara,'flash')))c.emit($.cmd)
  else if(int($.state)>=1&&int($.state)<=3)sub(c,$,'rest')
  else if(bool($.itms0))sub(c,$,'itemfind')
  else if(bool($.cmd))c.emit($.cmd)
  else sub(c,$,'command')
  c.emit(`</div></form></section><section class="bf-chat">`)
  sub(c,$,'chat')
  c.emit('</section></div>')
  sub(c,$,'slidingpanel')
  sub(c,$,'footer')
}

export function universal(root,override){
  const translator=texts(root,override),handlers=new Map()
  for(const [name,view] of Object.entries({header,footer,index:lobby,game:field,profile,valid:entry,register:registration})){
    handlers.set(template(name),(c,$)=>{view(c,$,translator(c));return 1})
  }
  handlers.entryCaption=c=>translator(c)('entryStart')
  handlers.original=new Map()
  // The old layouts share one credentials table for sign-up and password
  // changes. Only the latter may leave both new-password fields empty.
  handlers.original.set(template('userbasicdata'),(c,$)=>{
    const fields=fragment(c,$,'userbasicdata')
    const t=translator(c)
    c.emit(c.constants.CURSCRIPT==='register'?fields
      .replace('⟪017384⟫',t('registrationPasswordHint'))
      .replace('⟪017384⟫',t('registrationRepeatHint')):fields)
    return 1
  })
  for(const [index,skin] of ['classic','nouveau','mobile'].entries()){
    const id=`gamedata/templates/${index+1}_header.tpl.php`
    handlers.original.set(id,(c,$)=>originalHeader(c,$,translator(c),skin,id))
  }
  return handlers
}
