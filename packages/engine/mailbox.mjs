// Feed the same BUFFALO display rows to the first render and each refresh.
// Reward descriptions and dates have already been formatted by message_disp.
import {event} from './events.mjs'
import * as R from './values.mjs'
const t=(id,fields)=>event('mail'+id,fields)
const button=(mode,text,disabled=false)=>'<button type="button" class="b_button bc_black" data-mail-action="'+mode+'"'+(disabled?' disabled':'')+'>'+t(text)+'</button>'
const placeholder='__quantity__'
export function mailbox($){
  const trash=['showdel','recover','del2'].includes($.mode)
  const ids=R.keys($.messages)
  const price=R.int($.message_rec_cost)
  let html='<div class="mail-app" data-mail-cost="'+price+'" data-mail-error="'+t('Retry')+'"><div class="mail-tools">'
  html+=trash?button('showmail','Return'):button('showdel','Trash')
  if(ids.length){
    html+=button('all','All')+button('invert','Invert')
    html+=trash?button('recover','Restore',true)+button('del2','Purge',true):button('check','Collect',true)+button('del','Delete',true)
    html+='<output data-mail-selected="'+t('Selected',{count:placeholder})+'">'+t('Selected',{count:0})+'</output>'
  }
  html+='</div>'
  if(!ids.length)return html+'<p class="grey">'+t(trash?'TrashEmpty':'Empty')+'</p></div>'
  html+='<div class="mail-check" hidden data-del="'+t('AskDelete',{count:placeholder})+'" data-del2="'+t('AskPurge',{count:placeholder})+
    '" data-recover="'+t('AskRestore',{count:placeholder,price,total:'__cost__'})+'"><strong role="status"></strong>'+
    button('confirm','Confirm')+button('cancel','Cancel')+'</div><div class="mail-grid">'
  for(const key of ids){
    const row=$.messages[key],mid=R.int(key)
    const claim=!trash&&R.bool(row.enclosure)&&!R.bool(row.checked)
    html+='<article class="message_box"><label class="mail-text" for="message_sl'+mid+'"><span class="mail-subject">'+
      '<input class="message_sl" type="checkbox" name="sl'+mid+'" id="message_sl'+mid+'" value="1"'+(claim?' data-unclaimed':'')+'>'+
      '<strong>'+R.str(row.title)+'</strong>'+(R.bool(row.rd)?'':'<span class="mail-new">'+t('New')+'</span>')+'</span>'+
      '<span class="mail-copy">'+R.str(row.content)+'</span></label>'
    if(R.bool(row.enclosure)){
      html+='<div class="mail-rewards"><div>'+R.str(row.encl_disp)+'</div><div>'+
        (claim?button('collect','Open'):R.str(row.encl_hint))+'</div></div>'
    }
    html+='<div class="mail-time">'+(trash?t('Time',{date:row.del_time_disp}):R.str(row.time_disp))+'</div></article>'
  }
  return html+'</div></div>'
}
