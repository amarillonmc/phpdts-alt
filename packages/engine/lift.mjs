import {event} from './events.mjs'
import {bool,int} from './values.mjs'

// Show a locked control with the reason beside it. Apply this only to the
// actual panel, never to the dispatcher. It still validates each request.
export function liftControls(html,e,s,floor){
  const travelling=e.state==='travel',inside=bool(s.in),proposed=bool(e.endless_vote)
  const questions=int(floor)===-8&&int(s.riddle_step??0)<3
  const reason=command=>{
    if(command==='event'){
      return e.event?.type==='fragment'&&e.event.stage!=='resolve'?'elTapWait':''
    }
    if(e.state==='hold')return 'elDoorWait'
    // Passengers elsewhere can still respond to an existing proposal,
    // including before their third question in the Parlor.
    if(command==='vote'&&proposed)return ''
    if(travelling&&inside)return proposed||![7,-7,-8].includes(int(floor))?'elExitWait':'elArriveWait'
    if(questions)return inside?'elRiddleWait':'elListenWait'
    if(travelling&&command==='vote')return 'elStartWait'
    return ''
  }
  const shown=new Set()
  return html.replace(/<button type="button" data-el-command="elevator_(event|escape|vote)"/g,(tag,command)=>{
    const key=reason(command)
    if(!key)return tag
    const hint=shown.has(key)?'':'<p class="el-muted el-lock" id="'+key+'">'+event(key)+'</p>'
    shown.add(key)
    return hint+tag+' disabled aria-describedby="'+key+'"'
  })
}
