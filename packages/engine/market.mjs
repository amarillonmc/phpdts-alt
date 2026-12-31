// Keep the gamecmd fields used by all four skins. The rows contain the
// existing, tooltip-aware name / type / attribute fragments from shoplist.
import {event} from './events.mjs'
import {bool,int,str} from './values.mjs'
const send="postCmd('gamecmd','command.php');this.disabled=true;"
export function department(kind,caption){
  const n=int(kind)
  return `<button type="button" class="cmdbutton" data-dept="${n}" name="${n}" onclick="$('command').value='shop${n}';${send}">${caption}</button>`
}
export function stockRow(row,multiple,buy){
  const n=int(row.sid)
  const quantity=bool(multiple)&&row.itms!=='∞'
  const setQty=quantity?"$('buynum').value=$('buynum"+n+"').value;":"$('buynum').value='1';"
  const power=str(row.itme),uses=str(row.itms)
  const info=event('tradeStats',{power,uses})
  const cost=event('tradeCost',{price:int(row.price)})
  const stock=event('supportStock',{left:int(row.num)})
  const extras=bool(row.itmsk_words)?'<span class="stock-extras">'+row.itmsk_words+'</span>':''
  const field=quantity?`<input type="number" aria-label="${event('tradeQty')}" aria-describedby="stock-name-${n}" id="buynum${n}" value="1" min="1" max="1000" inputmode="numeric">`:''
  return `<div class="shoprow" data-product="${n}"><div class="stock-detail"><strong id="stock-name-${n}">${row.item_words}</strong>
<span class="stock-type">${row.itmk_words}</span>${extras}
<span class="stock-stats">${info}</span>
<span class="stock-quote" id="stock-quote-${n}"><b>${cost}</b><span>${stock}</span></span></div>
<div class="stock-actions">${field}<input type="button" class="cmdbutton" aria-describedby="stock-name-${n} stock-quote-${n}" value="${buy}" onclick="$('command').value='${n}';${setQty}${send}"></div></div>`
}
