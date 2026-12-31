import {unbindHint} from './messages.mjs'

// A completed square can light multiple lines in a single action. Store all
// messages in the actor's language-neutral log, including a passive award.
export function dailyText(file,code){
  const one=(pattern,value)=>{
    const matches=Array.from(code.matchAll(pattern))
    if(matches.length!==1)throw Error('Missing daily template '+file+' '+pattern)
    unbindHint(matches[0][0])
    code=code.replace(pattern,()=>value)
  }
  const line=(pattern,value)=>one(new RegExp('R\\.modify\\(R\\.slot\\(\\$, "log"\\), [^\\n]*?'+pattern+'[^\\n]*;','g'),
    'R.modify(R.slot($, "log"), ".", '+value+');')
  if(file==='include/game/daily_bingo.func.php'){
    one(/R\.modify\(R\.slot\(\$, "log"\), [^\n]*⟪019749⟫[\s\S]*?⟪017386⟫[^\n]*;/g,
      String.raw`const tasks=R.vals($.done).reduce((first,next)=>first?event("dailyTogether",{first,next}):next,"");
      const lines=R.int($.lines);
      const award=[event("dailyDone",{tasks})];
      if(lines)award.push(lines===1?event("dailyOneLine"):event("dailyLines",{lines}));
      if($.first)award.push(event("dailyFirst"));
      award.push(event("dailyGain",{points:$.c1,qiegao:$.gain}));
      R.modify(R.slot($, "log"), ".", '<span class="lime">'+award.join(" ")+"</span><br>");`)
  }else if(file==='include/game/title_rewards.func.php'){
    line('⟪023978⟫','event("dailyPractice")+"<br>"')
    line('⟪023980⟫','(R.int($.gain)===1?event("dailyResidentOne"):event("dailyResident",{count:$.gain,bonus:30*R.int($.gain)}))+"<br>"')
  }else if(file==='include/game/item.tool.php'){
    for(const [key,verb] of [['022153','sweep'],['022155','gather']]){
      line('⟪'+key+'⟫',String.raw`event("dailyUse",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+(R.int($.cnum)===1?event("${verb}Body"):event("${verb}Bodies",{count:$.cnum}))+"<br>"`)
    }
  }else if(file==='include/game/item.cure.php'){
    const dose=String.raw`event("cureDose",{medicine:'<span class="red">'+R.str($.itm)+'</span>'})`
    line('⟪021530⟫[^\\n]*⟪025703⟫',dose+'+"<br>"')
    line('⟪021530⟫[^\\n]*⟪025707⟫"\\)\\);?',dose.replace('cureDose','cureFirst'))
    line('⟪021530⟫[^\\n]*⟪025707⟫<br>',dose.replace('cureDose','cureFirst')+'+"<br>"')
    for(const value of ['ck','value']){
      line('\\$\\.'+value+'\\)\\) \\+ "⟪021531⟫','event("cureCondition",{condition:R.at($.exdmginf,$.'+value+')})+"<br>"')
    }
  }else return code
  if(code.includes('import {event}'))return code
  return 'import {event} from "../../../engine/events.mjs"\n'+code
}
