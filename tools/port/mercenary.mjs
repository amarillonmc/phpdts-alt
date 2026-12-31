// Pay is checked by several original modules. Preserve the BUFFALO count
// by default. In the opt-in rule, searches and assists count as one,
// dispatches and attacks use the same multipliers as their command fees.
export function mercenaryRules(file,code){
  const strict='c.options.arena?.countMercenaryActions===true'
  const field='R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "mms"), $.mkey)'
  const paid='c.f.skill_merc_paid($.sk, $.mkey, R.slot($, "mdata"))'
  const units=key=>'c.f.get_skillvars($.sk, "'+key+'")'
  function swap(before,after){
    if(code.split(before).length!==2)throw Error('Missing or ambiguous mercenary rule '+file+' / '+before)
    code=code.replace(before,()=>after)
  }
  if(file==='include/game/revclubskills_extra.func.php'){
    const check='$.mms = R.add(R.at(c.f.get_skillpara($.sk, "mms", $.clbpara), $.mkey), 1);'
    swap(check,[
      'const counted='+strict+';',
      '      const units=counted?R.int(_args[3]??1):1;',
      '      $.mms=R.add(R.at(c.f.get_skillpara($.sk,"mms",$.clbpara),$.mkey),units);',
      '      if(counted)'+field+'.value=$.mms;'
    ].join('\n'))
    const wages=code.indexOf('const counted='+strict)
    const reset=field+'.value = 0;'
    const at=code.indexOf(reset,wages)
    if(wages<0||at<wages||at>code.indexOf('c.declare("skill_merc_move"'))throw Error('Missing salary period reset')
    code=code.slice(0,at)+field+'.value = counted?Math.max(0,$.mms-R.int($.mst)):0;'+code.slice(at+reset.length)
    const leave='c.f.skill_merc_fire($.sk, $.mkey, R.slot($, "mdata"), 1);'
    swap(leave+'\n          return null;',leave+'\n          return false;')
    swap(paid+';','if('+paid.slice(0,-1)+','+units('movep')+')===false)return null;')
    const after='R.modify('+field+', "+", '+units('movep')+');'
    swap(after,'if(!('+strict+'))'+after)
  }else if(file==='include/game/revcombat.func.php'){
    // When the opponent attacks first, the local counterattack is recorded
    // on pd, not pa. Keep any independent assist earned by the opponent.
    const done='if (R.bool(c.f.function_exists("ruleset_battle_finish_hook"))) {'
    swap(done,[
      'if (!R.bool($.active) && !R.bool($.pd.type) && R.num($.pa.hp)>0 && R.num($.pd.hp)>0 && R.bool($.pd.coveratk_flag)) {',
      '              R.put($.pd,"action","cover");',
      '              R.put($.pd,"bid",$.pa.pid);',
      '              R.put($.pd.clbpara,"coveratk",$.pd.coveratk_flag);',
      '            }',
      '            '+done
    ].join('\n'))
  }else if(file==='include/game/revattr.func.php'){
    const guard='if (R.bool((R.bool(!R.eq(R.at($.mdata, "pls"), R.at($.pd, "pls"))) || R.bool((R.cmp(R.at($.mdata, "hp"), 10) < 0))))) {'
    swap(guard,'if (!canAssist($.pd,$.mdata) || R.int($.mdata.hp)<10) {')
    code='import {canAssist} from "../../../engine/mercenaries.mjs"\n'+code
  }else if(file==='include/game/revcombat_extra.func.php'){
    const helper='R.at(c.f.get_skillpara($.sk, "id", R.at($.pa, "clbpara")), $.mkey)'
    const offer='R.child(R.slot($, "pa"), "coveratk_flag").value = R.copy('+helper+');'
    swap(offer,[
      'const id='+helper+';',
      '                if (!canAssist($.pa,c.options.db.mercenaryPosition(c.globals.tablepre,id))) continue;',
      '                R.put($.pa,"coveratk_flag",id);'
    ].join('\n'))
    const golem='if (R.bool((R.bool(!R.eq(R.at($.mdata, "pls"), R.at($.pd, "pls"))) || R.bool((R.cmp(R.at($.mdata, "hp"), 1) < 0))))) {'
    swap(golem,'if (!canAssist($.pd,$.mdata) || !canAssist($.pa,$.mdata)) {')
    code='import {canAssist} from "../../../engine/mercenaries.mjs"\n'+code
    // A shuffled list of flags loses both its contract numbers and the
    // pairing between each local mercenary, their odds and their PID.
    // Shuffle the keys with the same number of draws, including absentees.
    swap('c.f.shuffle(R.slot($, "cancovers"));',[
      'const contracts=R.temp(R.list(R.keys($.cancovers)));',
      '          c.f.shuffle(contracts);',
      '          $.cancovers=R.dict(R.vals(contracts.value).flatMap(k=>[k,R.at($.cancovers,k)]));'
    ].join('\n'))
  }else if(file==='include/game/search.func.php'){
    // Dismissal already wrote the departure. Do not write back a stale
    // location or reinstate a coverage flag for the dismissed member.
    swap(paid+';','if('+paid+'===false)continue;')
  }else if(file==='include/game/revbattle.func.php'){
    const candidate='$.mdata = R.copy(c.f.fetch_playerdata_by_pid($.mid));'
    const selected='$.mid = R.copy(R.at(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "id"), $.mkey));\n            '+candidate
    const option='$.mid = R.copy(R.at(c.f.get_skillpara($.sk, "id", R.at($.pdata, "clbpara")), $.mkey));\n                  '+candidate
    const check='$.cdata = R.copy(c.f.fetch_playerdata_by_pid($.coid));'
    // Recheck the fee BEFORE payroll. The original boundary case with just
    // enough for a dispatch is legal even when a salary is due as well.
    const quote='$.mccost = (R.num(c.f.get_skillvars($.sk, "atkp")) * R.num(R.at(c.f.get_skillpara($.sk, "paid", $.clbpara), $.mkey)));'
    swap(quote+'\n            ','')
    swap(selected,[
      selected,
      '            '+quote,
      '            const away=!canAssist($.data,$.mdata);',
      '            if (away || R.num($.money)<$.mccost) {',
      '              R.modify(R.slot($,"log"),".",away?"⟪023188⟫<br>":"⟪023197⟫<br>");',
      '              c.f["revbattle\\\\findenemy_rev"]($.edata);',
      '              return null;',
      '            }'
    ].join('\n'))
    swap(option,option+'\n                  if (!canAssist($.pdata,$.mdata)) continue;')
    swap(check,check+'\n          if (!canAssist($.data,$.cdata)) {R.modify(R.slot($,"log"),".","⟪023188⟫<br>");$.mode="command";return null;}')
    code='import {canAssist} from "../../../engine/mercenaries.mjs"\n'+code
    const cover='c.f.skill_merc_paid("c11_merc", $.cokey, R.slot($, "cdata"))'
    swap(cover+';','if('+cover+'===false)return null;')
    const attack='R.modify('+field+', "+", '+units('atkp')+');'
    swap(attack,'if(!('+strict+'))'+attack)
    swap(paid+';','if('+paid.slice(0,-1)+','+units('atkp')+')===false)return null;')
  }
  return code
}
