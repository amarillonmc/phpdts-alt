import * as R from './values.mjs'
import {resumeContact} from './contact.mjs'

// A Laika decision belongs to the interrupting dialogue. Keep the pending
// contact until the player can use the underlying action. The ruleset hook
// is still responsible for checking the choice and resolving it.
export function laikaChoice($){
  const type=$.clbpara?.laika?.pending?.type
  return (type==='blessing'||type==='tax')&&$.mode==='command'&&typeof $.command==='string'&&
    $.command.startsWith('dialogue_choice laika_'+type+' ')
}

export function resumeAfterChoice(c,$){
  if($.ruleset_command_blocked||R.bool($.clbpara?.laika?.pending?.type))return
  if(!R.bool($.action)||!R.bool($.bid)||R.bool($.itms0)||R.num($.hp)<=0)return
  if(!['enemy','team','corpse','pacorpse','chase','pchase','dfight','cover','neut'].includes($.action))return
  // A courier delivers exactly once on the original contact. Never run
  // findneut again: it transfers the parcel and consumes the courier.
  const log=$.log
  if(!resumeContact(c,$)){
    $.action=''
    $.bid=0
    $.mode='command'
  }
  $.log=log
}
