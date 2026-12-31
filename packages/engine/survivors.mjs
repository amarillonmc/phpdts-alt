// Survivors, wagers and sponsorships share one form. The actual order,
// delivery, settlement and stock mutations are still BUFFALO rules.
import {bool,from,int,keys,put,round,str,vals} from './values.mjs'
import {event} from './events.mjs'

const html=value=>str(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const selected=(key,value)=>str(key)===str(value)?' selected':''
const viewOf=($,name)=>$.tablepre+name
const several=/^(WC|WD|WF|Y|B|C|TN|GB|H|V|M)/
const amount=n=>/^[1-9]\d{0,5}$/.test(str(n))?str(n):'1'

// Read back the state at the end of the turn. In the original the branch
// for repeat bets edits only the amount held in memory. An account with
// a shipment but no previous wager therefore loses its target in the UI.
export function readSupport($){
  if($.uid==null||!['gamble','gsponsor'].includes($.gbmode))return
  const rows=$.db.view.read('SELECT uid,bid,bname,wager,bnid,odds FROM '+viewOf($,'gambling'))
  $.gbnum=rows.length
  $.gbpool=0
  for(const p of vals($.alivedata)){
    put(p,'gbnum',0)
    put(p,'gbsum',0)
  }
  for(const row of rows){
    $.gbpool+=row.wager
    const p=$.alivedata[row.bid]
    if(p){p.gbnum++;p.gbsum+=row.wager}
    if(row.uid===int($.uid))put($.gbeddata,row.uid,from(row))
  }
}

export function recipient(c,b){
  const nick=int(b.nick)
  return (nick?c.f.titles_get_desc(nick)+' ':'')+b.name
}

export function survivorNavigation($){
  const button=(mode,text)=>`<input type="button" value="${text}" data-list="${mode}"
    onclick="$('alivemode').value='${mode}';$('gbmode').value='none';postCmd('alive','alive.php');">`
  return `<div class="bf-survivor-nav">${button('last',event('survivorsTop',{count:$.alivelimit}))}
    <span id="survivor-count">${event('survivorsCount',{count:$.alivenum})}</span>${button('all','⟪011759⟫')}</div>`
}

function goods(c,$){
  // shoplist supplies localized type and effect labels. The raw kind and
  // undiscounted price are what the sponsorship rules actually test.
  const offered=new Map($.db.view.read('SELECT sid,price,itmk,num FROM '+viewOf($,'shopitem')+' WHERE price>0 AND num>0')
    .map(row=>[row.sid,row]))
  const rate=Number($.credits2_values)
  const entries=['<option value="main">⟪013144⟫</option>']
  for(const kind of keys($.gshoplist)){
    const group=[]
    for(const item of vals(c.f.shoplist(kind,1))){
      const stock=offered.get(int(item.sid))
      if(!stock)continue
      const {price,itmk,num}=stock
      const single=!several.test(itmk)
      const max=Math.min(single?1:num,Math.floor(Number($.credits2)*rate/price))
      const pieces=[item.item,item.itmk,item.itme,item.itms,item.itmsk_words]
      const name=html(str(item.item).replace(/<[^>]*>/g,''))
      const text=pieces.filter(t=>t!==''&&t!=null).map(t=>html(str(t).replace(/<[^>]*>/g,''))).join(' / ')
      const extra=max<=0?event('supportShort'):single?event('supportSingle'):event('supportLimit',{max})
      const priceTag=event('supportPrice',{price:round(price/rate)})
      const stockTag=event('supportStock',{left:num})
      group.push(`<option value="${stock.sid}" data-price="${price}" data-max="${max}" data-details="${text} · ${priceTag} · ${stockTag} · ${extra}"${selected(stock.sid,$.gbid)}>${name} · ${priceTag} · ${stockTag}</option>`)
    }
    if(group.length)entries.push(`<optgroup label="${html($.gshoplist[kind])}">${group.join('')}</optgroup>`)
  }
  return entries.join('')
}

function targets($){
  const tag=(key,name)=>`<option value="${int(key)}"${selected(key,$.bet)}>${html(name)}</option>`
  const entries=['<option value="none">⟪013143⟫</option>']
  for(const p of vals($.alivedata))entries.push(tag(p.pid,p.name))
  // Retain a selected player on switching back to the short list.
  if(int($.bet)>0&&!$.alivedata[int($.bet)]&&$.alivemode==='last'){
    const p=$.db.view.read('SELECT pid,name,clbpara FROM '+viewOf($,'players')+' WHERE pid=? AND type=0 AND hp>0',int($.bet))[0]
    if(p){
      let master
      try{master=JSON.parse(p.clbpara)?.ai_master}catch{}
      if(!int(master))entries.push(tag(p.pid,event('supportTo',{name:p.name})))
    }
  }
  return entries.join('')
}

export function supportPanel(c,$){
  const pool=$.gbpool>0?event('supportPool',{total:$.gbpool,odds:$.nowodds}):event('supportAvailable',{odds:$.nowodds})
  const notice=`<div role="status" id="gbinfo" class="yellow">${$.gbinfo??''}</div>`
  const noBet=Number($.now)-Number($.starttime)>=600||Number($.areanum)>=Number($.areaadd)
  if(!$.cuser||$.credits2==null)return `<div id="support-pool">${pool}</div>`+notice
  const button=(mode,text)=>`<input type="button" value="${text}" data-action="${mode}"
    onclick="$('gbmode').value='${mode}';postCmd('alive','alive.php');">`
  const add=Number($.gbudata?.wager)>0
  const wager=noBet?`<span>${event('supportClosed')}</span>`:
    `<div class="bf-support-order"><label>${event('supportWager')} <input type="text" inputmode="numeric" name="wager" value="${amount($.wager)}" size="4" maxlength="6"></label>${button('gamble',add?'⟪013153⟫':'⟪013139⟫')}</div>`
  return `<div class="bf-support-head">
    <div><strong>${event('supportFunds')} <span class="yellow" id="credits2">${int($.credits2)}</span></strong>
    <div>${event('supportIntro')}</div></div>
    <label>⟪013142⟫ <select name="bet">${targets($)}</select></label>
  </div>
  <div class="bf-support-body">
    <div class="bf-supplies">
      <label id="gbshop_box">⟪013140⟫
        <select id="gbid" name="gbid" aria-describedby="gb-details" data-rate="${Number($.credits2_values)}">${goods(c,$)}</select>
      </label>
      <output for="gbid" id="gb-details"></output>
      <div class="bf-support-order">
        <label>⟪000066⟫ <input type="text" inputmode="numeric" name="gbinum" id="gbinum" value="${amount($.gbinum)}" size="4" maxlength="6"></label>
        ${button('gsponsor','⟪013148⟫')}
        <output for="gbid gbinum" id="gb-total" data-quote="${event('supportQuote',{amount:'#'})}"></output>
      </div>
    </div>
    <div class="bf-wager"><div id="support-pool">${pool}</div>${wager}</div>
  </div>${notice}`
}

export function supportUpdate(c,$){
  const nodes=$.adata.innerHTML
  put(nodes,'survivor-count',event('survivorsCount',{count:$.alivenum}))
  if(!bool($.gamblingon)||int($.gamestate)<20)return
  // An operation rejected before the balance lookup must not remove the
  // working sponsor form, e.g. when a bet expires while viewing the page.
  if($.credits2==null&&$.cuser&&int($.gamestate)<30&&c.options.principal?.uid){
    $.credits2=$.db.view.read('SELECT credits2 FROM '+$.gtablepre+'users WHERE uid=?',c.options.principal.uid)[0]?.credits2
    $.gbudata=$.gbeddata[c.options.principal.uid]
  }
  put(nodes,'support-panel',supportPanel(c,$))
}
