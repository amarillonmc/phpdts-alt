import {unbindHint} from './messages.mjs'
export function mailText(file,code){
  if(file==='gamedata/templates/1_messages.tpl.php'){
    const start=code.indexOf('  c.emit(')
    if(start<0)throw Error('Missing mailbox template')
    unbindHint(code.slice(start))
    return 'import {mailbox} from "../../../engine/mailbox.mjs"\n'+code.slice(0,start)+'  c.emit(mailbox($));\n  return 1;\n}\n'
  }
  if(file==='gamedata/templates/1_message_page.tpl.php'){
    return code.replace('onsubmit=\\"messages.php\\"','onsubmit=\\"return false\\"')
      .replace('id=\\"info\\"','id=\\"info\\" role=\\"status\\"')
  }
  if(file==='include/messages.func.php'){
    const claim=/R\.child\(R\.slot\(\$, "mv"\), "encl_hint"\).value = .*⟪024338⟫.*;/
    const hit=code.match(claim)
    if(!hit)throw Error('Missing direct claim link')
    unbindHint(hit[0])
    return code.replace(claim,'R.child(R.slot($, "mv"), "encl_hint").value = "";')
  }
  if(file!=='messages.php')return code
  const lines=code.split('\n')
  for(const [id,message] of [
    ['024784','event("mailSpent",{amount:$.cost})'],
    ['024785','R.int($.checked_count)===1?event("mailCollectOne"):event("mailCollected",{count:$.checked_count})'],
    ['024787','event("mailDeleted",{count:$.dnum})'],
    ['024788','event("mailPurged",{count:$.dnum})'],
    ['024789','event("mailRestored",{count:$.rnum})']
  ]){
    const i=lines.findIndex(line=>line.includes('⟪'+id+'⟫'))
    if(i<0)throw Error('Missing mail status '+id)
    const old=lines[i]
    unbindHint(old)
    lines[i]=old.slice(0,old.indexOf('.value = '))+'.value = '+message+';'
  }
  return 'import {event} from "../engine/events.mjs"\n'+lines.join('\n')
}
