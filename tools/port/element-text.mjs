import {lineRender} from './line-render.mjs'

// A label like 次 denotes a secondary trait here and a count elsewhere.
// Keep the recipe order and RNG calls unchanged while rebuilding the prose.
export function elementText(file,code){
  const {lines,patch,say,shade}=lineRender(file,code)
  if(file.endsWith('1_itemmix_tips.tpl.php')){
    patch(/c\.emit\(R\.at\(\$\.pdata, \$\.enum\)\)/,
      'c.emit(event("elementStored",{amount:R.int(R.at($.pdata,$.enum))}));')
    patch('000026',old=>old.trim().replace(' ⟪000026⟫',''))
  }else if(file.endsWith('elementmix.calc.php')){
    const clue=',amount:'+shade('$.esnum','red')+',element:R.str(R.at($.elements_info,$.esid))})'
    patch('019820',say('event("elementCorpseClue",{body:R.str(R.at($.typeinfo,R.at($.edata,"type")))'+clue,'grey'))
    patch('019823',say('event("elementItemClue",{item:R.str(R.at($.edata,"itm"))'+clue,'grey'))
  }else{
    patch(/\$\.emixarr = R\.record\(\);/,old=>'if(!validBatches($.list,$.nums)) { '+say('event("elementInvalid")')+' return null; }\n'+old)
    lines.unshift('import {validBatches} from "../../../engine/elements.mjs"')
    patch(/\$\.tagdesc = /,'')
    patch(/\$\.tag = .*\.tagskdesc/,'$.tag=event($.etype==="dom"?"elementPrimary":"elementSecondary",{trait:R.str($.tagskdesc)});')
    patch('019826','R.modify(R.slot($,"smhint"),".",event("elementPrimary",{trait:R.str(c.f.parse_kinfo_desc($.slist))}));')
    patch('000574','R.modify(R.slot($,"smhint"),".",event("elementSecondary",{trait:R.str(c.f.parse_skinfo_desc($.slist))}));')
    patch(/smhint.*\.slist.*⟪000026⟫/,'R.modify(R.slot($,"smhint"),".",event("elementBatch",{amount:R.at($.slist,1),element:R.str(R.at($.r_elements_info,R.at($.slist,0)))}));',2)
    patch('019834',say('event("elementDenied",{name:R.str(R.at($.edata,"name")),action:$.desc})'))
    patch('019837',old=>say('event("elementBreak",{source:R.str('+(old.includes('$.iid')?'$["itm"+$.iid]':'R.at($.edata,"name")')+')})','grey'),2)
    patch('019838',say('event("elementSmoke",{name:R.str(R.at($.edata,"name"))})','grey'))
    patch('007645',old=>old.includes('$.add_ev')?
      say('event("elementGain",{amount:$.add_ev,element:$.e_info})'):
      say('event("elementGain",{amount:$.ev,element:R.str(R.at($.elements_info,$.e_key))})'),2)
    patch('001284',say('event("elementSpent",{amount:$.add_ev,element:$.e_info})','grey'))
    patch('019841',old=>{
      const corpse=old.includes('$.ev_arr')
      return say('event("elementSurprise",{item:'+shade(corpse?'R.at(R.at($.ev_arr,"result"),0)':'R.at($.ev,0)')+'})')+
        say(corpse?'"⟪019842⟫"':'"⟪019847⟫"')
    },2)
    patch('019851',say('event("elementLow",{element:R.str(R.at($.elements_info,R.at($.emixarr,$.i)))})'))
    patch('019852','')
    patch(/dom_log.*\.eid/,'R.child(R.slot($,"dom_log")).value=event("elementBatch",{amount:$.enum,element:R.str(R.at($.elements_info,$.eid))});')
    patch(/implode\(.*\.dom_log\)/,say('event("elementTaken",{batches:c.f.implode(event("list"),$.dom_log)})'))
    patch('019853',old=>old.trim().replace('⟪025703⟫<br>',''))
    for(const [id,key]of [['019855','First'],['019858','More'],['019861','Oops'],['019865','Final']]){
      patch(id,say('event("element'+key+'",{ingredient:R.str(R.at($.emix_tips_arr,c.f.array_rand($.emix_tips_arr)))})','grey')+
        (key==='Final'?'R.modify(R.slot($,"log"),".","<br>");':''))
    }
    patch('019856',say('event("elementFortune",{outlook:R.str(R.at($.emix_luck_info,$.emix_flag))})','grey'))
    patch('019857',say('event("elementShape",{kind:'+shade('R.at($.iteminfo,$.emix_itmk)')+'})','clan'))
    patch('019859',say('event("elementWhisper",{amount:'+shade('R.add($.emix_itme,$.emix_itms)')+
      ',element:R.str(R.at($.elements_info,R.at($.emlist,R.at($.domkey,0))))})','clan'))
    patch('019862',say('event("elementSmell",{element:R.str(R.at($.elements_info,R.at($.emlist,c.f.array_rand($.emlist)))),amount:'+
      shade('c.f.count($.subtags)')+'})','clan'))
  }
  lines.unshift('import {event} from "../../../engine/events.mjs"')
  return lines.join('\n')
}
