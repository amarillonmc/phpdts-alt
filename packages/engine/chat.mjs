// Public and team posts are player text. Store them once as parameters and
// escape at display time. Ordinary bracketed words are not image requests.
import {from,str} from './values.mjs'
import {event} from './events.mjs'

export function emotes(c,escaped){
  return str(escaped).replace(/\[(\w+)\]/g,(raw,name)=>{
    const path='img/emoticons/'+name+'.png'
    return c.resources.has(path)?'<img src="'+path+'" alt="'+raw+'">':raw
  })
}

export function chat(c,$){
  const sender=c.options.principal
  const prefix=$.tablepre
  const latest=str($.lastcid||0)
  const view=$.db.view
  const notice=text=>from({lastcid:latest,msg:['<span class="red">'+text+'</span><br>']})
  if(!sender||sender.groupid<1)return notice(event('chatOutside'))
  // Team identity comes from the current room, including on a refresh.
  const row=view.read('SELECT teamID FROM '+prefix+'players WHERE type=0 AND name=?',sender.username)[0]
  const team=row?.teamID??''
  let message=c.globals._POST.chatmsg
  if($.sendmode==='send'&&typeof message==='string'&&message.length){
    if(!row&&!view.read("SELECT 1 FROM bra_game WHERE groomid=? AND gruleset='FCG'",sender.roomid).length)
      return notice(event('chatOutside'))
    let type=str($.chattype||'0')
    if(message.startsWith('/')){
      if(sender.groupid<=1)return notice('⟪000083⟫ / ⟪000084⟫')
      if(!message.startsWith('/post'))return notice('⟪000082⟫')
      message=message.slice(6)
      type='4'
    }else if(type!=='0'&&(type!=='1'||!team))return notice('⟪000082⟫')
    if(message)$.db.array_insert(prefix+'chat',from({
      type,time:$.now,send:sender.username,recv:type==='1'?team:'',msg:message
    }))
  }
  return c.f.getchat(latest,team)
}
