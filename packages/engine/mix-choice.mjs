// An option number only has meaning for one set of materials and recipes.
// Recompute the same list on selection. A translated label is not a key.
import {createHmac} from 'node:crypto'
import {itemStamp} from './placement.mjs'
import * as R from './values.mjs'

function offer(c,p,slots,results){
  const u=c.options.principal,g=c.globals
  const indices=R.vals(slots).map(i=>R.int(i))
  const materials=indices.map(i=>[i,itemStamp(c,p,i)])
  const choices=R.vals(results).map(t=>[t.type,R.plain(t.result)])
  const stamp=createHmac('sha256',c.options.authKey||'')
    .update(JSON.stringify(['mix',R.int(u?.uid),R.int(u?.roomid),c.roomInstance,
      R.int(g.gamenum),R.int(g.starttime),R.int(p.pid),materials,choices]))
    .digest('base64url').slice(0,24)
  const mask=indices.reduce((n,i)=>n|(1<<(i-1)),0)
  return {stamp,mask,options:choices.map(([type,result],index)=>({index,type,name:R.str(result[0])}))}
}

export function checkMixChoice(c,$){
  const post=c.options.post
  const count=R.size($.mix_res)
  const submitted=post?.command==='itemmix'&&(post.itemselect!=null||post.mixstamp!=null)
  if($.itemselect==null)$.itemselect=-1
  if(submitted){
    return count>1&&typeof post.itemselect==='string'&&/^(0|[1-9]\d{0,2})$/.test(post.itemselect)&&
      Number(post.itemselect)<count&&Number(post.itemselect)===R.int($.itemselect)&&
      post.mixstamp===offer(c,$.data,$.mlist,$.mix_res).stamp
  }
  // An assisted route finds its own result index during this request.
  if(R.int($.itemselect)>=0)return R.int($.itemselect)<count
  if(count>1)c.mixOffer=offer(c,$.data,$.mlist,$.mix_res)
  return true
}

export function showMixChoice(c,$){
  const stamp=c.mixOffer?.stamp
  if(!stamp)return ''
  let form='<input type="hidden" name="mode" id="mode" value="itemmain">'+
    '<input type="hidden" name="command" id="command" value="itemmix">'+
    '<input type="hidden" name="mixmask" id="mixmask" value="'+R.int($.mixmask)+'">'+
    '<input type="hidden" name="mixstamp" value="'+stamp+'">'+
    '<input type="hidden" name="itemselect" id="itemselect" value="999">'
  const button=(i,label)=>'<button type="button" class="cmdbutton" data-result="'+i+
    '" onclick="$(\'itemselect\').value=\''+i+'\';postCmd(\'gamecmd\',\'command.php\');this.disabled=true;">'+label+'</button>'
  let group=''
  form+='<div class="bf-combinations">'
  for(const [i,row] of R.vals($.mix_res).entries()){
    if(row.type!==group){
      if(group)form+='</section>'
      group=row.type
      form+='<section data-method="'+group+'"><strong>'+R.str($.mix_type[group])+' · ⟪011750⟫</strong>'
    }
    form+=button(i,c.f.htmlspecialchars(R.str(row.result[0]),3,'UTF-8'))
  }
  if(group)form+='</section>'
  return form+button(999,'⟪016656⟫')+'</div>'
}

// Called only after play-draft authenticates the unchanged actor and slots.
// This path is a read. No attempt, title, reputation or crafting event.
export function reopenMixChoice(c,$,mask){
  if(mask<1||mask>63)return false
  const chosen=[1,2,3,4,5,6].filter(i=>mask&(1<<(i-1)))
  if(chosen.length<2||chosen.some(i=>!R.bool($.pdata['itms'+i])))return false
  c.include('include/game/itemmix.func.php',$,true)
  const slots=R.list(chosen)
  const results=c.f.itemmix_get_result(slots,R.slot($,'pdata'))
  if(R.size(results)<2)return false
  c.mixOffer=offer(c,$.pdata,slots,results)
  $.cmd=c.f.itemmix_option_show(results,mask)
  $.main='itemmix_tips'
  $.mode='itemmain'
  return true
}
