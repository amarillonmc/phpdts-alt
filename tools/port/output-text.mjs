import {cityText} from './city-text.mjs'
import {elementText} from './element-text.mjs'
// Pin item, role and glossary references before the server sees any wording.
// These replacements are confined to the construction of messages.
import {lineRender} from './line-render.mjs'
import {unbindHint} from './messages.mjs'
import {term} from '../../packages/engine/events.mjs'

const pages=['combat.func','dissociation.func','item.ending','item.recovery','flash_skills.func','item.ammo','item.tool','battle.func','depot.func','item.skillbook','wheelchair_route.func','wheelchair_action.func','club23.func',
  'mianhuping.func','revclubskills_extra.func','revbattle.func','club21.func','special.func','item2.func','item.radar','console.func','item.quest','quest.func','quest_sendo.func','item.trap','item.poison','itembag.func','itemmain.func','club25.func','itemplace.func','race.func','raid_skills.func','vanity_skills.func','club22.func','song.inc','item.platform','ending_routes.func','revattr.calc','revcombat.calc','title_battle.func','title_rewards.func','club24.func']
const literal=code=>JSON.stringify(term(code))

export function outputText(file,code){
  if(file==='include/build/account.php'||file==='include/account_rewards.func.php')return cityText(file,code)
  const unit=pages.find(page=>file==='include/game/'+page+'.php')
  const lift=file.match(/^gamedata\/ruleset\/ELEVATOR\/include\/elevator\.(objects|curses|skills)\.php$/)?.[1]
  if(lift){
    const {lines,patch}=lineRender(file,code)
    const personal=(id,body)=>patch(id,'c.f.elevator_personal(R.slot($,"p"),event('+body+'));')
    if(lift==='curses'){
      personal('008140','"elCurseGain",{name:c.f.elevator_curse_names()[$.key],level:$.s.curses[$.key],story:$.flavor}')
      patch('008144','$.html+=($.s.curses[$.key]?event("elCurseLevel",{name:c.f.elevator_html($.name),level:$.s.curses[$.key]}):c.f.elevator_html($.name)+" ⟪008145⟫")+"　";')
      patch('008146','$.html+=\'</p><p class="el-muted">\'+event("elCurseTips")+"</p>";')
      patch('008151','$.html+=\'<h4 class="el-recap">\'+event("elGiftHeading",{depth:$.offer.depth})+"</h4><p>"+event("elGiftWaiting",{count:$.s.curse_depth-($.s.curse_claimed??0)})+\'</p><div class="el-goods el-recap">\';')
    }
    if(lift==='skills'){
      personal('008416','"elSkillKnown",{name:$.defs[$.id][0]}')
      personal('008418','"elSkillLearn",{name:$.defs[$.id][0],detail:$.defs[$.id][1]}')
      personal('008433','"elSkillRebirth",{count:$.s.uses}')
      personal('008435','"elSkillManual",{amount:$.item.itme}')
    }
    if(lift==='objects'){
      personal('008285','"elWordClue",{cipher:c.f.elevator_cipher($.word)}')
      patch('008272','throw c.create("RuntimeException",[$.state.locked?"⟪008271⟫":event("elWordFail",{count:c.f.elevator_config("armory_fails")-$.state.fails})]);')
      patch('008274','throw c.create("RuntimeException",[event("elArmoryCost",{price:c.f.elevator_config("armory_price")})]);')
    }
    if(!code.includes('import {event}'))lines.unshift('import {event} from "../../../../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php'){
    const {lines,patch,say}=lineRender(file,code)
    // The narrative reports the highest milestone crossed, but refusing
    // rolls back to the lowest. Show the real price at the point of choice.
    patch('010319',`const undo=$.pending.rollback;
        R.child(R.slot($,"branches")).value = undo?.kind==="threshold" && undo.stat
          ? event("starUndoStat",{stat:c.f.laika_get_config("tax").stat_labels[undo.stat],amount:undo.threshold})
          : undo?.kind==="npc" ? event("starUndoKill") : undo?.kind==="item" ? event("starUndoItem") : "⟪010319⟫";`)
    patch('010350',say('event("starDust",{item:c.f.laika_html($.data[$.slot]),power:$.boost})','lime'))
    patch('010359',"return '<li>'+event(\"newsClock\",{hour:c.f.date(\"H\",R.int($.time)),minute:c.f.date(\"i\",R.int($.time)),second:c.f.date(\"s\",R.int($.time))})+'<span class=\"clan\">'+event(\"starTrace\",{actor:c.f.laika_html($.a),place:c.f.laika_html($.b)})+'</span><br>\\n';")
    patch('010364',say('event("starFlame",{items:c.f.implode(event("list"),$.upgraded)})','lime'))
    patch('010367','$.description=event("starKillToll",{enemy:$.pd.name,points:$.new_points,limit:$.threshold});')
    patch('010374',say('event("starShield",{items:c.f.implode(event("list"),c.f.array_unique($.restored_names))})','lime'))
    for(const id of ['010377','010382'])patch(id,line=>line.replace('implode("、",','implode(event("list"),'))
    patch('010386',say('event("starPactBreak",{blessing:c.f.laika_html($.bname)})','red'))
    patch('010405',say('event("starKeep",{item:c.f.laika_html($.candidate.name)})','lime'))
    patch('010407','return c.f.laika_schedule_tax(R.slot($,"data"),"important_item",event("starItem",{item:$.candidate.name}),$.rollback,"important");')
    patch('010408',say('event("starFree",{stat:$.cfg.stat_labels[$.stat],threshold:$.highest_crossed})','lime'))
    patch('010410','return c.f.laika_schedule_tax(R.slot($,"data"),"stat_threshold",event("starThreshold",{stat:$.cfg.stat_labels[$.stat],threshold:$.highest_crossed}),$.rollback,"threshold");')
    patch('010411',say('event("starTithe")','yellow b'))
    patch('026090','R.child(R.slot($,"loss_desc")).value=event("starBlood",{amount:$.condition.hp_loss_percent});')
    patch('026091','R.child(R.slot($,"loss_desc")).value=event("starStamina",{amount:$.condition.sp_loss_percent});')
    patch('010418','"description",event("starTerms",{name:$.condition.name,turns:R.int($.condition.actions),loss:c.f.implode(event("list"),$.loss_desc)}),')
    patch('010423',say('event("starSacrifice",{amount:R.int($.chosen_demand.amount),stat:c.f.laika_html($.chosen_demand.name)})','lime'))
    patch('010425',say('event("starGiveStat",{amount:R.int($.chosen_demand.amount),stat:c.f.laika_html($.chosen_demand.name)})','lime'))
    patch('010427',say('event("starGiveItem",{item:c.f.laika_html($.chosen_demand.name)})','lime'))
    patch(/^ *if \(R.bool\(!R.bool\(\$\.paid\)\)\) \{$/,old=>
      'if ($.paid && $.pending.rollback?.kind==="npc" && !$.data.action && $.pending.rollback.after_death) '+
      say('event("starAfterKill")','grey')+'\n'+old)
    patch('010430',say('event("starAccept",{name:c.f.laika_html($.cname),turns:$.cacts})','lime'))
    patch('010436',say('event("starDrain",{loss:c.f.implode(event("list"),$.parts)})','grey'))
    patch('010437',say('event("starExpired",{names:c.f.laika_html(c.f.implode(event("list"),c.f.array_unique($.expired_names)))})','lime'))
    patch('010391',say('event("gearStart",{route:c.f.laika_html($.trigger.name),budget:$.state.cog.budget})','red b'))
    patch('010394',say('event("gearRefund",{reason:c.f.laika_html($.reason_text),value:$.new_progress,budget:$.budget})','lime'))
    patch('010396','$.ok=c.f.laika_rebate_cog_progress(R.slot($,"data"),$.rebate,event("gearRebate",{label:$.label,amount:R.int($.rebate)}),$.checkpoint_key);')
    patch('010397',old=>say('event("gearTick",{value:$.'+(old.includes('$.to)')?'to':'step')+',budget:$.budget})','grey'),2)
    patch('010398',say('event("gearErosion",{stage:$.stage,lost:c.f.implode(event("list"),$.eroded)})','red'))
    for(const [id,kind,field]of [['010401','Attack','att'],['010402','Defense','def'],['010403','Health','mhp'],['010404','Stamina','msp']]){
      patch(id,'R.child(R.slot($,"eroded")).value=event("gearLoss'+kind+'",{amount:$.old_'+field+'-R.num($.data.'+field+')});')
    }
    lines.unshift('import {event} from "../../../../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='gamedata/ruleset/ANOTHER/include/another.actions.php'){
    const {lines,patch}=lineRender(file,code)
    const message='R.child(R.slot($,"messages")).value='
    patch('007137',message+'event("anWindfall",{cash:$.config.economy.fortune_money});')
    patch('007139',line=>{
      const key=line.includes('⟪007140⟫')?'anSpottedEquipment':line.includes('⟪007141⟫')?'anSpottedElite':
        line.includes('⟪007142⟫')?'anSpottedEcho':'anSpotted'
      return message+'event("'+key+'",{target:c.f.another_name($.target)});'
    },4)
    patch('007149',message+'event("anArrive",{place:$.config.maps[$.to].name});')
    for(const [id,key]of [['007157','anSignalBreach'],['007160','anSignalFailed']]){
      patch(id,'c.f.another_notice(R.slot($,"room"),event("'+key+'",{place:$.place}),$.now);')
    }
    for(const [id,key]of [['007168','anInvite'],['007176','anSent']]){
      patch(id,'c.f.another_personal_notice(R.child(R.slot($,"players"),$.target_id),event("'+key+'",{actor:c.f.another_name($.actor)}),$.now);')
    }
    lines.unshift('import {event} from "../../../../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='gamedata/ruleset/ANOTHER/include/another.core.php'){
    const {lines,patch}=lineRender(file,code)
    const notice=body=>'c.f.another_notice(R.slot($,"room"),'+body+',$.now);'
    patch('007348',notice('$.wcopy[$.room.weather]??event("anWeather",{weather:$.wname})'))
    patch('007349','$.rem_label=$.rem%60===0?event("anDelayMinutes",{value:$.rem/60}):event("anDelaySeconds",{value:$.rem});')
    patch('007350',notice('event("anWarning",{places:c.f.implode(event("list"),$.wnames),delay:$.rem_label})'))
    patch('007353',notice('event("anClosed",{places:c.f.implode(event("list"),$.names)})'))
    patch('007356',notice('event("anFallen",{actor:c.f.another_name($.dead)})'))
    patch('007357','c.f.another_personal_notice(R.slot($,"sib"),event("anTwinFallen",{actor:c.f.another_name($.dead)}),$.now);')
    patch('007361',notice('event("anMirrors",{actors:c.f.implode(event("list"),$.spawned_names)})'))
    patch('007366','throw c.create("RuntimeException",[event("anBuildError",{index:$.i,reason:$.error})]);')
    patch('007368',notice('event($.count===2?"anDualEntry":"anSoloEntry",{actor:$.user.username})'))
    patch('007370','$.msg=event($.players[$.to].hp>0?"anTwinSwitch":"anLostSwitch",{place:$.place,actor:c.f.another_name($.players[$.to])});')
    lines.unshift('import {event} from "../../../../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='gamedata/ruleset/FLASH/include/flash.state.php'){
    const {lines,patch}=lineRender(file,code)
    patch('010078','c.f.flash_say(event("flashFallen",{cause:$.reason}));')
    patch('010081','c.f.flash_story(R.slot($,"p"),event("flashAwake",{number:$.s.deaths,step:$.step,tier:c.f.flash_tier($.p)}),c.f.flash_revival_text($.s.deaths));')
    lines.unshift('import {event} from "../../../../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='gamedata/ruleset/FLASH/include/flash.actions.php'){
    const {lines,patch}=lineRender(file,code)
    for(const [id,message,fields] of [
      ['009869','flashArrival','place:c.globals.plsinfo[$.dest]'],
      ['009871','flashBounce','place:c.globals.plsinfo[$.bounce]'],
      ['009872','flashAmbush','foe:$.n.name'],['009875','flashRush','foe:$.enemy.name'],
      ['009908','flashFeedWeapon','item:$.item.itm'],['009910','flashFeedGear','item:$.item.itm'],
      ['009912','flashFeedMedicine','item:$.item.itm'],['009914','flashFeedSnack','item:$.item.itm'],
      ['009916','flashFeedFood','item:$.item.itm'],['009941','flashMineswept','count:$.count'],
      ['009964','flashStrategy','choice:$.arg==="attack"?"⟪009965⟫":"⟪009966⟫"']
    ])patch(id,'c.f.flash_say(event("'+message+'",{'+fields+'}));')
    patch('009883','$.nose=R.bool($.jojo_here)?c.f.flash_html($.steps>1?event("flashScent",{count:$.steps}):"⟪009885⟫")+"<br>":"";')
    patch('009886','$.badge=$.steps>1?\'<span class="grey">\'+event("flashSequence",{count:$.steps})+"</span><br>":"";')
    patch('009888','c.f.flash_say(event(R.bool($.jojo_here)?"flashSniffed":"flashNothing",{count:$.steps}));')
    patch('009894','c.f.flash_say(event(R.bool($.jojo_here)?"flashIntercept":"flashInterceptSolo",{foe:$.enemy.name}));')
    patch('009900','c.f.flash_say(event(R.bool($.jojo_here)?"flashSweptWithJojo":"flashSwept",{count:$.cleared,cash:R.bool($.gold)?event("flashSweepFunds",{amount:$.gold}):""}));')
    patch('009949','c.f.flash_say(event("flashPickup",{item:$.item.itm}));')
    lines.unshift('import {event} from "../../../../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='gamedata/ruleset/FLASH/include/flash.ui.php'){
    const {lines,patch}=lineRender(file,code)
    patch('010110',"$.html='<p>⟪010110⟫<span class=\"yellow\">'+c.f.flash_html($.route_label)+'</span><br>'+event(\"flashSupplies\",{tier:c.f.flash_tier($.p)})+'</p>';")
    patch('010116',"$.html+='<div class=\"progress-item\"><div class=\"progress-label\">'+event(\"flashRecover\",{number:R.int($.q.death)})+'</div>';")
    patch('010118',"$.html+='<div class=\"quest-item\">'+event(\"flashRecoveredAll\",{count:R.int($.q.progress),total:R.int($.q.need??1)})+'</div>';")
    patch('010124','$.html+="<p>"+event("flashClear",{count:R.int($.q.progress),total:R.int($.q.need),cash:1500})+"</p>";')
    patch('010130','$.html+="<details><summary>"+event("flashRewound",{number:$.n,place:c.f.flash_html(c.globals.plsinfo?.[$.entry.place]??""),cause:c.f.flash_html($.entry.reason)})+"</summary><p>"+c.f.flash_html($.entry.text)+"</p></details>";')
    patch('010132','$.html+="<p>FLASH · "+event("flashStats",{used:Math.min(c.f.flash_cfg("revivals"),R.int($.s.deaths)),limit:c.f.flash_cfg("revivals"),tier:$.tier});')
    patch(/\$\.parcel_badge = /,'$.parcel_badge=R.bool($.s.parcel)?event("flashStored",{count:c.f.count($.s.parcel)}):event("flashStorage");')
    patch('010145',line=>line.replace('⟪010145⟫ / ⟪010146⟫',''))
    patch('010151','R.modify(R.slot($, "html"), ".", c.f.flash_button(event("flashSweep"), "sweep"));')
    patch('010164','R.modify(R.slot($, "local_btns"), ".", c.f.flash_button(event("flashTalk",{person:$.flabel}), "talk", $.fkey));')
    lines.unshift('import {event} from "../../../../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='index.php'){
    const {lines,patch}=lineRender(file,code)
    patch(/c\.include\("\.\/include\/common\.inc\.php"/,old=>old.trim()+
      '\n      if(!R.bool($.roomact)&&c.options.get?.roomview==="1"){c.emit(roomPanel(c,$));return 1;}'+
      '\n      if(R.bool($.roomact)&&staleSelection(c,$))return 1;')
    patch(/"category", R\.copy\(.*"special" : "history"/,'"category", roomGroup($.ruleset_id),')
    lines.unshift('import {roomGroup,roomPanel,staleSelection} from "../engine/rooms.mjs"')
    return lines.join('\n')
  }
  if(file==='gamedata/templates/1_roomlist.tpl.php'){
    const start=code.indexOf('  c.emit("<dialog id=')
    const end=code.lastIndexOf('  return 1;')
    if(start<0||end<=start||!code.includes('function createRulesetRoom('))throw Error('Missing room chooser')
    const retained=new Set('016431 016635 016636 016637 016643 016559 016644 016645 016646 016651 016654 016657 016658 016659 016660'.split(' '))
    unbindHint(code.slice(start,end).replace(/⟪(\d{6})⟫/g,(m,id)=>retained.has(id)?'':m))
    return 'import {roomDialog} from "../../../engine/rooms.mjs"\n'+code.slice(0,start)+'  c.emit(roomDialog());\n'+code.slice(end)
  }
  if(file==='gamedata/templates/1_gambling.tpl.php'){
    const start=code.indexOf('  if (R.bool((R.bool($.cuser)')
    const end=code.lastIndexOf('  return 1;')
    if(start<0||end<=start||!code.includes("'gbid';postCmd('gamecmd'"))throw Error('Missing sponsor form')
    // Standalone labels still used by the shared order panel.
    const retain=new Set('013139 013140 013142 013143 013144 013148 013153 000066'.split(' '))
    unbindHint(code.slice(start,end).replace(/⟪(\d{6})⟫/g,(s,n)=>retain.has(n)?'':s))
    return 'import {supportPanel} from "../../../engine/survivors.mjs"\n'+code.slice(0,start)+'  c.emit(supportPanel(c,$));\n'+code.slice(end)
  }
  if(file==='gamedata/templates/1_alive.tpl.php'){
    const start=code.indexOf('<p>\\n<input type=\\"button\\" value=\\"⟪011755⟫')
    const end=code.indexOf('  if (R.bool((R.bool($.gamblingon)',start)
    if(start<0||end<=start)throw Error('Missing survivors menu')
    unbindHint(code.slice(start,end).replace('⟪011759⟫',''))
    code=code.slice(0,start)+'");\n  c.emit(survivorNavigation($));\n'+code.slice(end)
    code=code.replace('c.emit("<p>\\n");','c.emit("<div id=\\"support-panel\\">");').replace('c.emit("</p>\\n");','c.emit("</div>");')
      .replace('c.emit("<p>\\n");','c.emit("<div class=\\"bf-results\\">");').replace('c.emit("</p>\\n");','c.emit("</div>");')
    return 'import {survivorNavigation} from "../../../engine/survivors.mjs"\n'+code
  }
  if(file==='gamedata/templates/1_alivelist.tpl.php'){
    const start=code.indexOf('c.emit(R.at($.sexinfo, R.at($.alive, "gd")));')
    const end=code.indexOf('⟪000055⟫',start)
    if(start<0||end<=start||!code.includes('<IMG src=\\"img/'))throw Error('Missing survivor labels')
    unbindHint('⟪000055⟫')
    code=code.slice(0,start)+'c.emit(event("arenaNumber",{sex:R.str($.sexinfo[$.alive.gd]),n:R.str($.alive.sNo)}));\n      c.emit("'+code.slice(end+'⟪000055⟫'.length)
    code=code.replace('<IMG src=\\"img/','<img loading=\\"lazy\\" alt=\\"\\" src=\\"').replace('<img src=\\"img/t_','<img loading=\\"lazy\\" src=\\"img/t_')
    return 'import {event} from "../../../engine/events.mjs"\n'+code
  }
  if(file==='alive.php'){
    const {lines,patch}=lineRender(file,code)
    // The BUFFALO column is DECIMAL(8,4). The live multiplier retains five
    // decimal places until a first or incremental stake is actually stored.
    for(const [sql,field]of [['gambling SET bid=', 'odds'],['gambling (uid,uname,bid,bname,wager,odds)', 'nowodds']]){
      const matches=lines.filter(line=>line.includes(sql))
      const marker='R.str($.'+field+')'
      if(matches.length!==1||!matches[0].includes(marker))throw Error('Missing wager write '+field)
      const idx=lines.indexOf(matches[0])
      lines[idx]=matches[0].replace(marker,'R.str(R.round($.'+field+',4))')
    }
    const note=(id,body)=>patch(id,'R.modify(R.slot($,"gbinfo"),".",'+body+');')
    note('000024','event("supportOrder",{cost:$.cost_credits2,count:$.bnum,item:$.iteminfo.item})+"<br>"')
    note('000027','event("supportRoute",{name:$.bdata.name})+"<br>"')
    note('000033','event(R.int($.gbudata.wager)>0?"betMore":"betFirst",{name:$.bname})')
    note('000035','event("betFirst",{name:$.bname})')
    note('000036','\'<span class="yellow">\'+event("betState",{name:$.gbudata.bname,total:$.gbudata.wager})+"</span><br>"')
    patch(/"iconImg"\)\.value/,'R.put($.apdata,"iconImg",c.f.avatar_image_path($.apdata.gd,$.apdata.icon));')
    patch(/c\.f\.addnews\(\$\.now, "gpost"/,'c.f.addnews($.now,"gpost",$.sponsor_title+" "+$.udata.username,$.iteminfo.item,recipient(c,$.bdata),$.bdata.pls,$.bnum);')
    patch(/if \(_jump === "gb_result"\)/,line=>line.trim()+'\n              if (!_jump) readSupport($);')
    patch(/\$\.jgamedata = /,line=>'supportUpdate(c,$);\n        '+line.trim())
    lines.unshift('import {event} from "../engine/events.mjs"','import {readSupport,recipient,supportUpdate} from "../engine/survivors.mjs"')
    return lines.join('\n')
  }
  if(/^(?:gamedata\/ruleset\/[^/]+\/)?include\/game\/event\.func\.php$/.test(file)){
    const {lines,patch,say,shade}=lineRender(file,code)
    if(file.includes('/ACBRA_2009/')){
      const notice=name=>'event("'+name+'",{amount:'+shade('$.dice2','red b')+'})'
      for(const id of ['006858','006867'])patch(id,say('"⟪'+id+'⟫<br>"+'+notice('oldStamina')),2)
      for(const [id,key,n] of [['006863','oldCrows',3],['006871','oldRocks',1],['006875','oldNail',1],['006878','oldDog',1]])
        patch(id,say(notice(key)),n)
    }else{
      const notice=name=>'event("'+name+'",{highlight:\'<span class="red">\',amount:$.dice2,close:"</span>"})'
      patch('007012',say('"⟪007011⟫<br>"+'+notice('mapMask')))
      if(!file.includes('/ACDTS_2011/'))patch('007060',say('"⟪007011⟫<br>"+'+notice('mapWallet')))
      patch('007015',say('"⟪007016⟫<br>"+'+notice('mapWater')))
      patch('007023',say(notice('mapHammer')))
      patch(/⟪007026⟫.*\.dice2/,say(notice('mapCrows')),2)
      patch('007030',say(notice('mapBarrage')))
      patch('007035',say('"⟪007035⟫"+'+notice('mapDash')))
      patch('007047',say('event("mapWound",{injury:$.infwords[$.value]})','red'))
    }
    const root=file.startsWith('include/')?'../../../':'../../../../../../'
    lines.unshift('import {event} from "'+root+'engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='include/game/search.func.php'){
    const {lines,patch,shade,say}=lineRender(file,code)
    // Some historical profiles have no base price at all. Describe the
    // action alone in that case, without changing any numeric comparisons.
    const place=shade('$.moveto_info')
    patch('023459',say('($.actlog ? event("walkCost",{action:$.actlog,place:'+place+'}) : event("walkFree",{place:'+place+'}))'))
    patch('023461',say('($.actlog ? event("searchCost",{action:$.actlog}) : event("searchFree"))'))
    patch('023464','$.actlog = event("travelWings");')
    const hp='event("travelHealth",{points:'+shade('($.costsp??0)','red')+'})'
    const sp='event("travelStamina",{points:'+shade('($.costsp??0)')+'})'
    patch('023468','$.actlog = !R.str($.costsp)&&!R.bool($.silver) ? "" : R.eq($.flag,"hp") ? '+hp+' : '+sp+';')
    patch('023469','$.actlog = event("travelAhead",{action:$.actlog});')
    lines.unshift('import {event} from "../../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='include/game.func.php'){
    const {lines,patch,shade}=lineRender(file,code)
    const swap='asActor("battleSwap",R.at($.pa,"nm"),{old:'+shade('$.oldwep')+',weapon:'+shade('R.at($.pa,"wep")')+'})'
    patch('018976','R.child(R.slot($,"pa"),"change_wep_log").value='+swap+'+"<br>";')
    patch('018978','R.modify(R.slot($,"npcwords"),".",event("npcSays",{actor:R.at($.pa,"nm"),target:target(R.at($.pd,"nm")),words:R.str(R.at($.nchat,13))}));')
    lines.unshift('import {event} from "../../engine/events.mjs"','import {asActor,target} from "../../engine/combat-text.mjs"')
    return lines.join('\n')
  }
  if(file==='command.php'||file==='game.php'){
    const {lines,patch,shade,say}=lineRender(file,code)
    if(file==='command.php'){
      patch('000129',say('event("dialogueAccepted",{reply:'+shade('R.at(R.at($.dialogue_branch,$.dialogue_id),$.choice_index)')+'})'))
      patch('000122',say('event("seedHand",{seed:$.fs_name})','lime'))
      patch('000123',say('event("seedDrop",{seed:$.fs_name,item:R.at($.item,"itm")})','lime'))
      lines.unshift('import {event} from "../engine/events.mjs"')
    }
    patch('000086',say('heard($,"Seconds",$.noisesec)','yellow'))
    patch('000088',say('heard($,"Minutes",$.noisemin)','yellow'))
    lines.unshift('import {heard} from "../engine/combat-text.mjs"')
    return lines.join('\n')
  }
  if(file==='include/state.func.php'){
    const {lines,patch,shade,say}=lineRender(file,code)
    const who='R.at($.pd,"nm")', killer='R.at($.pa,"nm")'
    // The local and the observer paths both emit revival messages. In a
    // counterattack the recipient can also be the person reading this log.
    const perspective=(self,other)=>'('+who+'==="⟦v00003⟧"?'+self+':'+other+')'
    const home='song:"⟦s00019⟧",actor:'+who
    patch('024612',say(perspective('event("songHomeSelf",{song:"⟦s00019⟧"})','event("songHome",{'+home+',again:'+who+'})'),'clan'))
    patch('024616',say(perspective('event("songGoneSelf",{song:"⟦s00019⟧"})','event("songGone",{'+home+'})'),'clan'))
    patch('024619',say(perspective('event("songRollSelf")','event("songRoll",{actor:'+who+'})'),'lime'))
    const place=shade('$.star_place_name')
    patch('024622',say(perspective('"⟪024610⟫"+'+place+'+"⟪025704⟫"',
      'event("songStar",{song:"⟦s00012⟧",actor:'+who+',place:'+place+'})'),'clan'))
    patch('024625',say('asActor("reviveOrbs",'+who+',{again:'+who+'})','lime'))
    patch('019499',say('event("battleAurora",{target:target('+who+')})','lime'))
    patch('024627',say('asActor("battlePhoenix",'+who+')','lime'))
    patch('024631',line=>{
      const slot=line.includes('$.equip')?'$.equip':'"itm"+R.str($.i)'
      return say('asActor("battleAsh",'+who+',{item:'+shade('R.at($.pd,'+slot+')')+'})')
    },2)
    patch('024650',say('event("battleXp",{skill:"⟪001666⟫",target:target('+killer+'),xp:$.sk_up})','yellow'))
    patch('024628',say('asActor("duelLast",'+who+',{words:$.last})','evergreen'))
    patch('019172',say('asActor("duelTell",'+killer+',{target:target('+who+'),words:$.killmsg})','evergreen'))
    patch('024634',say('event("killCash",{actor:'+killer+',amount:$.lootgold})','yellow'))
    patch('024635',say('event("killRage",{actor:'+killer+',amount:$.rageback})','yellow'))
    patch('024636',say('event("killStats",{actor:'+killer+',attack:$.sk_att_vars,defense:$.sk_def_vars})','yellow'))
    patch('024648',say('event("killNoXP",{actor:'+killer+'})','yellow'))
    const tip=(key,fields)=>'R.child(R.slot($,"tips")).value=event("'+key+'",{'+fields+'})+"<br>……<br>";'
    const dreamPlace=row=>shade('R.at($.plsinfo,R.at('+row+',"pls"))','yellow b')
    const dreamItem=row=>shade('R.at('+row+',"itm")','yellow b')
    patch('024669',say('event("restStamina",{amount:'+shade('$.upsp')+'})+" "',null,false))
    patch('024671',say('event("restHealth",{amount:'+shade('$.uphp','yellow b')+'})+" "',null,false))
    patch('024673',say('"<br>⟪024672⟫<br>"+event("restRage",{amount:'+shade('$.rageup')+'})+" "',null,false))
    patch('023421',say('event("restCure",{condition:R.at($.exdmginf,$.refinfstr)})','yellow'))
    // An empty pool used to generate a nameless mine at a blank location.
    // Keep an empty entry in the shuffle, preserving all other hints.
    patch('024694','if ($.traps?.[0]) '+tip('dreamMine','place:'+dreamPlace('R.at($.traps,0)')+',trap:'+dreamItem('R.at($.traps,0)'))+
      ' else R.child(R.slot($,"tips")).value="";')
    patch('024696',old=>{
      const actor=old.includes('$.tip_edata')?'$.tip_edata':'$.ed'
      return tip('dreamWalk','who:'+shade('R.at('+actor+',"name")','red b')+',place:'+dreamPlace(actor))
    },3)
    patch('024697',old=>{
      const row=old.includes('$.tip_mi')?'$.tip_mi':'$.mi'
      return tip('dreamFind','place:'+dreamPlace(row)+',item:'+dreamItem(row))
    },2)
    patch('024652',`$.lvlup_log = '<span class="yellow">'+asActor("rise",R.at($.pa,"nm"),{levels:$.lvup,hp:$.lvuphp,sp:$.lvupsp,attack:$.lvupatt,defense:$.lvupdef});`)
    patch(/\$\.sklog = /,'$.sklog = event("riseWeapon",{skill:R.str(R.at($.sklanginfo,$.skname)),amount:$.lvupskill});')
    patch('024657','R.modify(R.slot($,"lvlup_log"),".",event("riseRestore",{sp:$.lvupspref,points:$.lvup})+"</span><br>");')
    lines.unshift('import {asActor,target} from "../../engine/combat-text.mjs"','import {event} from "../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file.endsWith('_sp_console_search.tpl.php')){
    const {lines,patch}=lineRender(file,code)
    patch('017002',old=>old.trim()
      .replace('⟪016996⟫/NPC⟪016997⟫','【"+event("cslPeople")+"】')
      .replace('⟪017000⟫/⟪000673⟫/⟪017001⟫/NPC⟪017002⟫','"+event("cslName")+"'))
    lines.unshift('import {event} from "../../../engine/events.mjs"')
    return lines.join('\n')
  }
  if(file==='gamedata/templates/1_elementmix.tpl.php'){
    const lines=code.split('\n')
    const start=lines.findIndex(l=>l.includes('⟪012031⟫'))
    const mid=lines.findIndex(l=>l.includes('c.f.quick_add_mix_elements('))
    const end=lines.findIndex(l=>l.trim()==='return 1;')
    if(start<0||mid<=start||end<=mid||!lines[mid-1].includes('elementmix.func.php'))throw Error('Missing element mix prompt')
    const original=lines.splice(start,end-start,'  c.emit(selection($.pdata,$.elements_info));',
      lines[mid-1],lines[mid],'  c.emit(settings($.emax,$.quickmix));')
    const keep=new Set('012034 012035 012036 012037 012039 012040 012050 012051 012062 011508 012068'.split(' '))
    unbindHint(original.join('\n').replace(/⟪(\d{6})⟫/g,(m,id)=>keep.has(id)?'':m))
    lines.unshift('import {selection,settings} from "../../../engine/elements.mjs"')
    return lines.join('\n')
  }
  if(['include/game/elementmix.func.php','include/game/elementmix.calc.php','gamedata/templates/1_itemmix_tips.tpl.php'].includes(file))return elementText(file,code)
  if(!unit)return code
  const {lines,patch,shade,say}=lineRender(file,code)
  const red=expr=>shade(expr,'red')
  if(unit==='item.recovery'){
    const item='item:'+red('$.itm')
    patch('021894',old=>{
      if(old.includes('⟪021842⟫'))return say('event("recoverBoth",{'+item+',hp:'+shade('$.addhp')+',sp:'+shade('$.addsp')+'})')
      for(const [field,key]of [['addhp','recoverHealth'],['addsp','recoverStamina'],['oldss','recoverSong']]){
        if(old.includes('$.'+field))return say('event("'+key+'",{'+item+',points:'+shade('$.'+field)+'})')
      }
    },4)
    patch('021959',say('event("gainSong",{'+item+',points:'+shade('$.itme')+'})'))
    patch('021965',say('event("gainRage",{'+item+',points:'+shade('$.oldrage','yellow b')+'})'))
    patch('021479',say('event("itemSpent",{'+item+'})'),6)
  }
  if(unit==='dissociation.func'||unit==='item.ending'){
    const route=unit==='item.ending'?'E04':'E09'
    patch('019782',say('event("protocolRedirect",{route:'+literal(route)+'})'))
  }
  if(unit==='dissociation.func'){
    const anchor='anchor:'+literal('F18')
    patch('019798','$.extra_msg = R.cmp($.extra,0)>0 ? event("anchorWin",{'+anchor+',amount:'+shade('$.extra','lime')+
      '}) : R.cmp($.extra,0)<0 ? event("anchorLoss",{'+anchor+',amount:'+red('c.f.abs($.extra)')+
      '}) : event("anchorSame",{'+anchor+'});')
    const who='R.at($.victim,"name")'
    const stage=(first,second,tone='yellow')=>
      'R.modify(R.child(R.temp(c.globals),"log"),".",'+shade(first+'+"<br>"+'+second,tone)+'+"<br>");'
    patch('019803',stage('event("echoFade",{who:'+who+',bonus:$.extra_msg})',
      'event("echoMove",{who:$.next_name,place:$.next_pls_name})'))
    patch('019806',stage('event("echoBlade",{who:'+who+',bonus:$.extra_msg})',
      'event("echoRift",{place:$.next_pls_name,who:"⟦n00024⟧"})'))
    patch('019810',stage('event("echoStage",{who:"⟦n00094⟧",bonus:$.extra_msg})','"⟪019812⟫"','red'))
  }
  if(unit==='combat.func'){
    patch('019172',say('event("duelTellSelf",{target:$.w_name,words:$.killmsg})','yellow'))
    patch('019700',say('asActor("brutalCost",$.nm,{number:'+red('$.hp_d')+',type:'+red('"⟪019702⟫"')+'})'))
    lines.unshift('import {asActor} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='flash_skills.func'){
    patch('020194','c.f.flash_skill_log($.ally,event("battleJojo",{whose:possessive($.foe_nm)}));')
    lines.unshift('import {possessive} from "../../../engine/combat-text.mjs"')
    patch('020202',say('event("dudSpark",{damage:$.hurt,rage:40})','clan'))
    patch('020204',say('event("dudLaunch",{destination:$.dest_nm})','lime'))
  }
  if(unit==='item.ammo'){
    const weapon=red('$.wep')
    patch('021477',say('event("reloadGun",{weapon:'+weapon+',ammo:'+red('$.itm')+',again:'+weapon+',count:'+shade('$.bullet')+'})'),2)
  }
  if(unit==='battle.func'){
    const name=shade('$.w_name'),other='R.at($.edata,"name")'
    const item=shade('R.at($.edata,"itm"+R.str($.i))')
    patch('019162',say('event("teamFind",{name:'+name+'})'))
    patch('019164',say('event("bodyFind",{name:'+red('$.w_name')+'})'))
    patch('019168',say('event("teamDeparted",{name:'+shade(other)+',place:'+shade('R.at($.plsinfo,$.pls)')+'})'))
    patch('019171',say('event("teamTell",{name:'+other+',text:$.message})','lime'))
    patch('019173','$.w_log = '+shade('event("teamHear",{name:$.name,text:$.message})','lime')+'+"<br>";')
    patch('019179',say('event("teamGive",{item:'+item+',name:'+name+'})'))
    patch('019180','$.w_log = event("teamReceive",{name:'+shade('$.name')+',item:'+item+'});')
    patch('019181',say('event("teamFull",{name:'+name+'})'))
  }
  if(unit==='depot.func'){
    patch('019756',say('event("lockerTransfer",{name:$.tn})'))
    patch('019765',say('event("lockerStore",{item:'+shade('$["itm"+R.str($.i)]')+'})+"<br>"+event("lockerFee",{amount:'+shade('$.saveitem_cost')+'})'))
    patch('019771',say('event("lockerGet",{item:'+shade('$.itm0')+'})'))
    patch('019772',say('($.cost?event("lockerCollect",{amount:'+shade('$.cost')+'}):'+shade('"⟪019773⟫"','lime')+')'))
  }
  if(unit==='item.skillbook'){
    const skill=shade('R.at(R.at($.cskills,$.bookskill),"name")')
    patch('021774',say('event("bookTheory",{skill:'+skill+'})+"<br>"+event("bookLearn",{skill:'+skill+'})+"<br>"+event("bookFeast",{item:'+red('$.itm')+'})'))
  }
  if(unit==='wheelchair_route.func'){
    const guide=(id,text)=>patch(id,'c.f.wheelchair_log("⟪006497⟫",'+text+');')
    patch('024288','c.f.wheelchair_log("⟪024287⟫",event("assistPurchase",{reason:$.reason,amount:R.num($.before)-R.num($.data.money),item:$.row.item}));')
    guide('024291','event("assistFinished",{item:$.node.name})')
    guide('024293','event("assistUnequip",{result:$.next.name,part:$.child.name})')
    guide('024298','event("assistFunds",{item:$.name,price:$.price})')
    patch('024303','return c.f.wheelchair_move_choice(R.slot($,"data"),R.list([R.copy($.destination)]),"⟪006497⟫",event("assistSource",{item:$.name}));')
    guide('024305','event("assistExplore",{item:$.name})')
    guide('024308','event("assistNoSource",{item:$.name,places:c.f.str_replace("\\r"," ",c.f.strip_tags(c.f.get_item_place($.name)))})')
    const parts=recipe=>'c.f.implode(event("routePlus"),R.at('+recipe+',"stuff"))'
    patch('024277','$.label = event("routeOption",{item:$.recipe.result[0],traits:$.recipe.result[4]??"⟪024277⟫",parts:'+parts('$.recipe')+'});')
    patch('024282','c.f.wheelchair_log("⟪006497⟫",event("routeChosen",{item:$.recipes[$.id].result[0],parts:'+parts('$.recipes[$.id]')+'}));')
    patch('024295','c.f.wheelchair_log("⟪006497⟫",event("routeDone",{item:$.next.name}));')
  }
  if(unit==='wheelchair_action.func'){
    const prep=(id,text)=>patch(id,'c.f.wheelchair_log("⟪006495⟫",'+text+');')
    const health='hp:$.hp,newHp:$.data.hp,sp:$.sp,newSp:$.data.sp'
    const place='($.plsinfo?.[$.data.pls]??$.hplsinfo?.[$.data.pgroup]?.[$.data.pls]??$.data.pls)'
    patch('024229','c.f.wheelchair_log($.skill,event("assistArrive",{reason:$.reason,place:'+place+'}));')
    patch('024230','c.f.wheelchair_log($.skill,event("assistFailed",{reason:$.reason}));')
    prep('024231','event("assistSpace",{item:$.item.itm})')
    prep('024233','event("assistEquipped",{item:$.item.itm,before:$.before,after:$.after})')
    prep('024235','event("assistReject",{item:$.item.itm})')
    prep('024237','event("assistStack",{item:$.item.itm})')
    prep('024238','event("assistKeep",{item:$.item.itm})')
    prep('024239','event("assistHeal",{stat:R.bool($.lowhp)?"⟪001280⟫":"⟪001913⟫",item:$.name,'+health+'})')
    prep('024242','event("assistSelfHeal",{'+health+'})')
    prep('024243','event("assistEquipped",{item:$.item.itm,before:$.before,after:c.f.wheelchair_power($.data,true)})')
    patch('024244','c.f.wheelchair_log("⟪006500⟫",event("assistLearn",{skill:$.cskills[$.skill].name,points:R.num($.before)-R.num($.data.skillpoint)}));')
    patch('024248','c.f.wheelchair_log("⟪005493⟫",event("assistPose",{stance:$.poseinfo[1]}));')
    patch('024260','c.f.wheelchair_log("⟪006497⟫",event("assistRemains",{item:$.item.itm}));')
    patch('024261','c.f.wheelchair_log("⟪006497⟫",event("assistSightLoot",{item:$.item.itm}));')
    patch('024274','c.f.wheelchair_log("⟪005493⟫",event("pursuitChosen",{target:$.label}));')
  }
  if(unit==='itemplace.func'){
    const item='item:'+shade('$.itemindex','blueseed b')
    patch('022772','R.modify(R.slot($,"smhint"),".",event("craftUsing",{'+item+'})+"<br><ul>");',2)
    patch('022773','R.modify(R.slot($,"smhint"),".",event("craftMissing",{'+item+',why:'+shade('"⟪022775⟫"','grey')+'}));')
    patch('022776','R.modify(R.slot($,"mhint"),".",'+shade('event("craftNow")','blueseed b')+'+"<br>");')
    patch(/\$\.show_str = .*⟪015452⟫/,old=>{
      const bold=old.includes('class=')
      const parts=bold?shade('$.mstuff','b'):'"<span>"+$.mstuff+"</span>"'
      return '$.show_str = event("craftReady",{parts:'+parts+',kind:$.mtstr})+"<ul>"+$.mresult+"</ul>'+(bold?'':'<br>')+'";'
    },2)
  }
  if(unit==='item.quest'){
    patch('021912',say('event("questHeal",{cost:$.hp_cost,heal:$.heal})'))
    patch('021928',say('event("questStill",{place:$.target_name})'))
    patch('021930','R.child(R.slot($,"qstate"),"step_desc").value = event("questFind",{index:R.add($.progress,1),need:$.need});')
    patch('021932',say('event("questSee",{place:R.at($.plsinfo,$.target_pls)})'))
  }
  if(unit==='quest.func'){
    patch('022889',say('event("questStart",{title:R.at(R.at(R.at(R.at($.clbpara,"quest"),"active"),$.qid),"title")})','yellow'))
    const grant=(suffix='')=>say('event(R.bool($.is_quest_item)?"questItem'+suffix+'":"questReward'+suffix+'",{item:'+shade('R.at($.item,"itm")')+'})')
    patch('022891','')
    patch(/\$\.(?:item_label).*⟪025703⟫/,grant())
    patch('022893',grant('Ground'))
    patch('022903','R.child(R.slot($,"qstate"),"step_desc").value = event("questCandy",{count:R.at($.qstate,"progress"),need:$.need});')
  }
  if(unit==='quest_sendo.func'){
    const place=expr=>'(R.lookup($.plsinfo,'+expr+',true)??"⟪019139⟫")'
    const append=message=>'R.modify(R.slot($,"desc"),"."," "+'+message+');'
    patch('022923',append('event("sendoPlace",{place:'+place('R.at(R.at($.w,"points"),$.index)')+'})'))
    patch('022924','$.progress = event("sendoGuard",{seconds:c.f.min(150,$.seconds),count:R.bool($.same_cycle)?R.int(R.lookup($.s,"guard_kills",true)??0):0});')
    patch('022930','$.progress = event("sendoEscort",{step:$.step,total:c.f.count(R.at($.s,"lantern_route"))});')
    patch('022931',append('event("sendoNext",{place:'+place('R.at(R.at($.s,"lantern_route"),$.step)')+'})'))
    patch('022933','$.progress = R.bool(R.lookup($.s,"batteries"))?event("sendoBattery",{status:R.bool(R.lookup(R.lookup($.s,"gentle",true),$.qid))?"⟪022933⟫":"⟪022934⟫"}):event("sendoNoBattery");')
    patch('022935',append('event("sendoBye",{place:'+place('R.at($.w,"bye")')+',seconds:c.f.max(0,R.num(R.at($.w,"bye_end"))-R.num($.now))})'))
  }
  if(unit==='item.trap'){
    patch('022171',say('event("trapPlaced",{item:'+red('$.itm')+'})+"<br>⟪022172⟫"'))
    // The slot and the local item variable are aliases. Keep a display copy
    // through the last charge without moving consumption or changing RNG.
    patch(/\$\.trpnum = R\.copy\(.*\$\.trapresult/,old=>'$.detector = R.str($.itm);\n      '+old.trim())
    patch('022173',say('event("trapClear",{tool:'+shade('$.detector')+',mine:'+shade('$.deld')+'})+"<br>"+'+red('"⟪022175⟫"')))
    patch('022176',say('event("trapMiss",{tool:'+shade('$.detector')+'})'))
  }
  if(unit==='item.poison'){
    const details='food:'+shade('$.itm')+',damage:'+shade('$.damage','dmg')
    patch('021901',say('event("poisonOwner",{owner:'+shade('R.at($.wdata,"name")')+','+details+'})'))
    patch('021903',say('event("poisonWild",{'+details+'})'))
  }
  if(unit==='itembag.func'){
    patch('022606',say('"<br>"+event("bagUsed",{used:'+shade('$.itmnum','lime')+',limit:'+shade('$.itmnumlimit','lime')+'})'))
    patch('022610',line=>say('event("'+(line.includes('022611')?'bagPart':'bagMerged')+'",{item:'+shade('$.git')+'})'),2)
    patch('022612',say('event("bagStored",{item:'+shade('$.git')+'})'))
  }
  if(unit==='itemmain.func'){
    const mine='mine:'+shade('$.itm0'), owner='owner:'+shade('$.trname')
    patch('022633',old=>say('(R.bool($.selflag)?event("trapOwn",{'+mine+'}):R.bool($.trname)?event("trapHost",{'+owner+','+mine+'}):event("trapOther",{'+mine+'}))',undefined,old.includes('<br>')),2)
    patch('022635',say('(R.bool($.selflag)?event("trapKilledSelf"):R.bool($.trname)?event("trapKilledBy",{'+owner+'}):event("trapKilledWild"))',undefined,false))
    const notify=(label,killed=false)=>'$.w_log = '+shade('event("trapPrivate'+label+'",{victim:$.name,mine:$.itm0})',killed?'red':'yellow')+(killed?';':'+"<br>";')
    patch('022639',old=>old.includes('⟪022640⟫')?notify('Kill',true):notify(old.includes('⟪022643⟫')?'Safe':'Hit'),3)
    patch('022641','R.modify(R.slot($,"w_log"),".",'+shade('event("trapPrivateBomb",{victim:$.name})','lime')+');')
    patch('022647',notify('Miss'))
  }
  if(unit==='club25.func'){
    const escape=field=>'c.f.htmlspecialchars('+field+',c.constant("ENT_QUOTES"),"UTF-8")'
    const details='victim:'+escape('R.at($.victim,"name")')+',item:'+escape('$.source_item')
    patch('019440','$.notice = R.cmp($.damage,0)>0?event("effectHurt",{'+details+',damage:$.damage}):event("effectInfected",{'+details+'});')
    patch('019441','')
  }
  if(unit==='console.func'){
    // Keep result values locale-neutral. The ordering of counts, places,
    // type and name is part of the sentence, not of the SQL query.
    const tip='R.str(R.at($.console_tips,1))'
    const channel='R.str(R.at($.console_tips,2))'
    const feedback=(before,content,tail='"</span><br><br>"')=>say(before+'+'+tip+'+'+content+'+'+tail,undefined,false)
    const none='"⟪019721⟫<br><br>"', found='"⟪019725⟫<br><br>"'
    patch('019716',feedback('"⟪019715⟫<br>⟪019714⟫<br>"','event("cslWeather",{sky:R.at($.wthinfo,$.weather)})','"</span><br>"+'+channel+'+"<br><br>"'))
    patch('019723',feedback(none,'event("cslMissingActor",{who:R.str(R.at($.typeinfo,$.ntype))+" "+R.str($.nm)})'))
    patch('019727',feedback(found,'event("cslGroup",{count:'+shade('$.spnums','clan')+'})'))
    const spot=shade('R.at($.plsinfo,$.spls)')
    patch('019729',say('"· "+event("cslActorsAt",{place:'+spot+',count:'+shade('$.snums')+'})'))
    patch('019730',say('"· "+event("cslActorAt",{place:'+spot+',who:$.snm})+"<br>"+event("cslHealth",{health:R.at($.hpinfo,$.shp)})'))
    patch('019734',feedback(none,'event("cslMissingItem",{what:$.nm})'))
    patch('019735',feedback(found,'event("cslItems",{count:'+shade('$.inums','clan')+'})'))
    patch('019732','')
    patch(/R\.str\(\$\.tipdesc\)/,say('event(R.eq($.kind,0)?"cslItemAt":"cslTrapAt",{what:$.nm,place:'+shade('R.at($.plsinfo,$.ipls)')+',count:'+shade('$.inums')+'})'))
    patch('019740',feedback('"⟪019737⟫<br>⟪019714⟫<br>"','event("cslDeadline",{seconds:5})','"</span><br>"+'+channel+'+"<br><br>"'))
  }
  if(unit==='item.tool'){
    const charging='{slot:$.i,device:'+shade('$["itm"+R.str($.i)]')+'}'
    patch('021949',say('event("batteryTop",'+charging+')',undefined,false),2)
    patch('022151',say('event("callNpc",{name:'+shade('$.key')+',place:'+shade('$.npls')+'})'))
    patch('021941',say('event("useTool",{item:'+shade('$.itm')+'})'))
    patch('022159',say('"⟪022160⟫<br>"+event("staffSky",{weather:'+shade('R.at($.wthinfo,$.weather)','red')+'})'))
    patch('022163',say('event("fitSuppressor",{weapon:'+shade('$.wep')+',tool:'+shade('$.itm')+'})'))
  }
  if(unit==='item.ending'){
    patch('021569',say('event("buttonInert",{button:'+shade('$.itm')+'})',undefined,false))
    patch('021572',say('"⟪021571⟫<br>"+event("buttonLabel",{warning:"⟪010223⟫"})'))
  }
  if(unit==='item.radar'){
    patch('021939',say('event("radarRefund")'))
    patch('021942',say('event("radarOff",{device:$.itm})'),2)
    patch('021943',say('event("radarEmpty",{device:$.itm})'),2)
    patch('021944',say('event("radarCost",{device:'+shade('$.itm')+'})'),2)
    patch('021946',say('event("radarQuick",{device:'+shade('$.itm')+'})'))
    const charging='{slot:$.i,device:'+shade('$["itm"+R.str($.i)]')+'}'
    patch('021947',say('event("batteryCap",'+charging+')'))
    patch('021949',say('event("batteryTop",'+charging+')',undefined,false))
  }
  if(unit==='club21.func'){
    const storm='storm:'+shade('"⟪002135⟫"','glitchb')
    patch('019241',say('event("fragmentFind",{fragment:'+shade('$.discover_frag')+'})'))
    patch('019248',say('event("fragmentCost",{points:$.sp_cost})'),4)
    patch('019259',say('event("fragmentReset",{'+storm+'})'))
    patch('019260',say('event("fragmentDrain",{'+storm+'})'),3)
    patch('019263',say('event("fragmentBurn",{'+storm+'})+"<br>⟪019262⟫"'))
    patch('019265',say('event("fragmentLimit",{'+storm+',points:$.hp_cost})'))
    patch('019268',say('event("fragmentBlood",{points:$.hp_cost})'))
  }
  if(unit==='special.func'){
    patch('023893',say('event("challengeAbsent")'))
    patch('023895',say('event("challengeFunds",{cost:1500})'))
    patch('023898','$.taunt=event("challengeCry",{actor:$.sf,target:$.sb});')
    patch('023905',line=>say('event("modElectric",{material:$.itm,item:'+(line.includes('$.citm')?'$.citm':'$.wep')+'})','yellow'),2)
    patch('023910',line=>say('event("modToxic",{'+(line.includes('$.citm')?'material:$.itm,item:$.citm':'material:"⟦i00751⟧",item:$.wep')+'})','yellow'),2)
    patch('021479',say('event("itemSpent",{item:'+red('$.itm')+'})'),4)
    patch('023918',say('event("modSwitch",{old:'+shade('$.oldw')+',next:'+shade('$.wep')+'})'))
    patch('023940',say('event("modFoodToxic",{item:$.itm})','red',false))
    patch('023941',say('event("modFoodSafe",{item:$.itm})','yellow',false))
  }
  if(unit==='item2.func'){
    const bow=shade('$.wep','red b')
    const nock=key=>say('event("'+key+'",{bow:'+bow+',arrow:'+shade('$.itm','red b')+',again:'+bow+',count:'+shade('$.arrownum','yellow b')+'})')
    patch('022601',nock('bowNock'))
    patch('022603',nock('bowChange'))
    patch('022499',say('event("radarStorm",{storm:'+shade('"⟪022498⟫"','linen')+'})'))
    const food='dose:'+red('$.poison')+',food:'+shade('$["itm"+R.str($.itmn)]')
    patch('022479',say('event("poisonPure",{'+food+'})'))
    patch('022480',say('event("poisonAdd",{'+food+'})'))
    // Both versions present the ordinary notebook until it backfires.
    patch('022518',say('event("noteFail",{book:"⟦i00091⟧"})+"<br>⟪022517⟫"'),2)
    patch('022519',say('event("noteEntry",{book:"⟦i00091⟧",name:'+shade('$.dnname','yellow b')+'})'),2)
    patch('022520',say('event("noteTarget",{target:'+shade('$.dnname','yellow b')+'})'))
    patch('022524',say('event("noteSpent",{book:"⟦i00091⟧"})'))
  }
  if(unit==='race.func'){
    patch('022945','c.f.logsave(R.at($.master,"pid"),$.now,'+shade('event("clusterReturn",{body:R.at($.victim,"name")})','clan')+'+"<br>","s");')
    patch('022947','R.modify(R.child(R.temp(c.globals),"log"),".",'+red('event("clusterStop",{count:$.shut_cnt})')+'+"<br>");')
    const name=shade('c.f.htmlspecialchars($.name,c.constant("ENT_QUOTES"),"UTF-8")')
    patch('022954',say('event("cashOut",{item:'+name+',amount:$.price})'))
  }
  if(unit==='raid_skills.func'){
    patch('022958',say('($.cap===1?event("pouchSingleLimit"):event("pouchLimit",{cap:$.cap}))'))
    patch(/^ *\$\.sp_gain = /,old=>'const beforeStamina=R.int($.p.sp);\n'+old)
    patch('022969',say('R.int($.p.sp)>beforeStamina?event("salvageBonus",{stamina:R.int($.p.sp)-beforeStamina}):event("salvageFull")','lime'))
    patch('022960',say('event("pouchIn",{item:$.nm,used:c.f.count($.pouch),cap:$.cap})','lime'))
    patch('022964',say('event("pouchOut",{item:$.nm})','lime'))
    patch('022966',say('event("battlePouch",{whose:possessive($.who),count:$.dropped})','yellow'))
    lines.unshift('import {possessive} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='revbattle.func'){
    patch('023189',say('event("mercAttack",{cash:$.mccost,name:R.at($.mdata,"name")})','yellow'))
  }
  if(unit==='revclubskills_extra.func'){
    const selected='skill:R.at(R.at($.cskills,$.csk),"name")'
    patch('023297',say('event("gunUnavailable",{'+selected+'})'))
    patch('023298',say('event("gunCommitted")'))
    patch('023299',say('event("gunChosen",{'+selected+'})','yellow'))
    patch('023329',say('(c.placementChanged?event("placementChanged"):"⟪023329⟫")'))
    patch('023248',say('event("lockRoll",{cost:$.ragecost,value:'+shade('$.target_val')+'})','lime'))
    patch('023279',say('event("mercHire",{cash:$.mcost,name:R.at(R.at($.mercinfo,$.merc),"name")})'))
    patch('023306','')
    patch('023307',say('event("mercDead",{name:R.at($.mdata,"name")})'))
    patch('023311','$.leave_desc=event(R.bool($.leave_flag)?"mercAway":"mercStay");')
    patch('023313',say('event("mercBreak",{name:R.at($.mdata,"name")})','red'))
    patch('023314',say('event("mercDismiss",{name:R.at($.mdata,"name")})',undefined,false))
    patch('023315',say('(R.num(R.at($.mdata,"hp"))>0?$.leave_desc:event("mercFallen"))'))
    const name='name:R.at($.mdata,"name")'
    patch('023245',say('event("finderSight",{cost:$.ragecost,place:$.from_pls,item:'+shade('R.at($.mi,"itm")')+'})','lime'))
    patch('023252',say('event("reverseTraps",{rage:'+shade('$.cost_rage')+',count:'+red('$.trap_num')+
      ',mine:'+shade('"⟪023254⟫"')+',eff:$.trap_eff})','lime'))
    patch('023301',say('event("mercPay",{cash:$.paid,'+name+',number:$.mkey})','yellow'))
    patch('023303',say('event("mercDebt",{'+name+',number:$.mkey})+"<br>⟪023304⟫"','yellow'))
    patch('023309',say('event("mercCall",{cash:$.mpaid,'+name+',place:R.at($.plsinfo,$.moveto)})'))
  }
  if(unit==='mianhuping.func'){
    const actor='actor:R.at($.pa,"nm")'
    patch('022841',say('event("pancakeCook",{'+actor+',ingredients:c.f.implode(event("list"),$.spent),name:R.at($.roll,"name"),flavor:$.flavour})','lime'))
    patch('022842',say('event("pancakeShield",{'+actor+',amount:$.gain})','lime'))
    patch('022843',say('asActor("pancakeBlock",$.name,{amount:$.absorbed})','lime'))
    patch('022844',say('event("pancakeSpill",{'+actor+',name:R.at(R.at($.pa,"binglai_roll"),"name"),count:c.f.count($.players)})','yellow'))
    lines.unshift('import {asActor} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='club22.func'){
    const seed='R.at($.fireseed_data,"name")'
    const blessing='R.at($.seed_cfg,"name")'
    patch('019272',say('event("seedRecruited",{seed:R.at($.npc,"name")})','lime'))
    patch('019277',say('event("seedDeployed",{seed:$.fireseed_name,mode:$.mode_name,stance:$.pose_name,place:$.location})','lime'))
    patch('019279','')
    patch(/"\u27ea025703\u27eb<\/span><br>"\);$/,'')
    patch('019282',say('event("seedFound",{seed:$.finder_name,place:R.at($.plsinfo,$.location),item:R.at($.item_data,"itm")})','lime'))
    patch('019283',say('event("seedDrain",{seed:$.drainer_name,place:R.at($.plsinfo,$.location),who:R.at($.npc,"name"),damage:$.drain_amount})','lime'))
    patch('019289',say('event("seedNoBoost",{seed:'+seed+',old:$.old_level,item:$.item_name,multiplier:$.multiplier})','yellow'))
    patch('019292',say('event("seedBoost",{seed:'+seed+',item:$.item_name})','lime'))
    patch('019294',say('event("seedBoostValue",{multiplier:$.multiplier})','yellow'))
    patch('019296',say('event("seedFollow",{count:$.moved_count,place:R.at($.plsinfo,$.target_pls)})','lime'))
    patch('019299',say('event("emberLocked",{slot:$.slot,level:$.need_lvl})','yellow'))
    patch('019303',say('event("emberShort",{seed:'+blessing+',cost:$.cost})','yellow'))
    patch('019311',say('event("emberPlant",{cost:$.cost,glow:$.glow,slot:$.slot,seed:'+blessing+',levels:R.at($.seed_cfg,"levels")})','lime'))
    patch('019318',say('event("emberWaiting",{slot:$.slot,seed:$.cur_name,levels:$.rem})','yellow'))
    patch('019320',say('event("emberPending",{slot:$.slot,seed:$.cur_name})','yellow'))
    patch(/\$\.gain_str = /,'$.gain_str=R.bool($.gain_logs)?event("emberGain",{gains:c.f.implode(event("emberSeparator"),$.gain_logs)}):"";')
    patch('019329',say('event("emberHarvest",{glow:$.hglow,slot:$.slot,seed:'+blessing+',gains:$.gain_str,item:'+shade('R.at($.item,"itm")')+'})','lime'))
    patch('019332','R.child(R.slot($,"matured")).value=event("emberPage",{slot:$.slot,seed:$.sname});')
    patch('019333','R.modify(R.slot($,"lvlup_log"),".",'+shade('event("emberReady",{pages:c.f.implode(event("list"),$.matured)})','lime')+'+"<br>");')
  }
  if(unit==='song.inc'){
    // Report the shooter's and listener's perspectives independently. Do
    // not translate the shared fragment "受到" into a second-person subject.
    patch('023590','c.f.logsave(R.at($.target,"pid"),$.now,'+
      shade('event("moonHurt",{who:$.source,song:"⟦s00025⟧",damage:$.damage})','red')+'+"<br>"+R.str($.log));')
    patch(/return .*\.victim.*\.hits/,'return event("moonHits",{who:$.victim,hits:c.f.implode(event("list"),$.hits)});')
    patch('023643',say('event("moonFinale",{result:$.hit})','red'))
    patch('023587',say('event("songEcho",{song:$.song,gain:$.gain})','clan'))
    patch('023597',say('event("showReward",{item:'+shade('"⟦i02690⟧"')+',where:$.where})','clan'))
    patch('023627',say('event("songCost",{cost:'+shade('$.r')+',title:'+shade('$.song_title')+'})'))
    patch('023628',say('event("songNeed",{cost:'+shade('$.r')+'})'))
    patch('023630',say('event("songRefund",{towns:c.f.implode(event("list"),$.chorus),gain:$.r})','lime'))
    patch('023640',say('event("songGather",{count:$.count})'))
    patch('023682',say('event("songRemember",{limit:'+shade('$.recorded_mss')+'})','clan'))
    patch('023689',say('event("songFarewell",{count:'+shade('$.corpse_cnt')+',gain:'+shade('$.sk_up')+'})','lime'))
    patch('023691',say('event("songToken",{item:'+shade('$.itm0')+'})','clan'))
    patch('023693',say('event("songMemorial",{heal:'+shade('$.d_heal')+'})','lime'))
    patch('023717',say('event("songFreeze",{count:'+shade('$.frozen_cnt')+'})','cyan'))
    patch('023719',say('event("songCrystal",{weapon:'+shade('$.wep')+',trait:'+shade('$.sk_name')+'})','clan'))
    patch('023720',say('event("songMemory",{weapon:'+shade('$.wep')+'})','clan'))
    patch('023735',say('event("songRolling",{state:'+shade('event("songStacks",{count:R.at($.clbpara,"song_rolling")})')+'})','lime'))
    patch('023767',say('event("songRewrite",{hp:'+shade('$.mhp_gain')+',power:'+shade('$.att_gain')+'})','clan'))
    const item=shade('R.at($.picked,"n")'),place=shade('R.at($.plsinfo,$.pls)')
    patch('023782',say('event("songTreat",{item:'+item+'})','lime'))
    patch('023783',say('event("songTreatDrop",{item:'+item+'})','lime'))
    patch('023805',say('event("songMark",{place:'+place+'})','clan'))
    patch('023807',say('event("songReturn",{place:'+place+'})','clan'))
    patch('023813',say('event("songTrain",{stance:'+shade('"⟪003320⟫"')+',count:'+shade('$.boosted_food')+'})','lime'))
    patch('023818',say('event("songStorm",{gain:'+shade('$.ss_refund')+'})','cyan'))
    patch('023820',say('event("songSky",{heal:'+shade('$.over_heal')+'})','clan'))
    patch('023835',say('event("songGravity",{who:$.target_name,song:"⟦s00020⟧"})','lime'))
    patch('023842',say('event("songDream",{defense:'+shade('$.def_gain')+',hp:'+shade('$.mhp_gain')+
      ',heal:'+shade('$.dream_heal')+',shield:'+shade('$.shield_val')+'})','lime'))
    patch('023856','$.stole_msg = event("songSteal",{who:'+shade('R.at($.target,"name")')+',item:'+shade('$.itm0')+'});')
    patch('023858',say('event("songForest",{theft:$.stole_msg})','clan'))
  }
  if(unit==='item.platform'){
    patch('021878',say('event("platformCapacity",{limit:'+shade('$.duration')+'})'))
    patch('021880',say('event("platformName",{target:'+shade('$.target_name')+'})'))
    patch('021885','$.generated_name = c.f.platform_config_value($.itmpara,R.list(["GeneratedItm","generatedItm"]),event("platformDevice",{owner:$.owner_name}));')
    patch('021886',say('event("platformRecorded",{item:'+shade('$.generated_name')+'})'))
  }
  if(unit==='ending_routes.func')patch('020015',say('event("platformDropped",{item:'+shade('R.at($.item,"itm")')+'})'))
  if(unit==='vanity_skills.func'){
    patch('024020',line=>line.trim().replace('"⟪024020⟫"','event("ventRiff",{song:"⟦s00002⟧"})')
      .replace('"⟪024021⟫"','event("ventTune",{song:"⟦s00003⟧"})'))
    patch('024156','$.note_tip = R.bool($.note_added)?event("prankNote"):"";')
    patch('024157',say('event("prankSet",{rage:$.ragecost,body:'+red('R.at($.edata,"name")')+',extra:$.note_tip})+"<br>⟪024159⟫"','lime'))
    patch('024161',say('event("prankPop",{body:R.at($.w_pdata,"name")})','red b'))
    patch('024163',say('event("prankWho",{name:$.safe_pranker})','yellow'))
    patch('024165','$.scream = event("prankShriek",{body:R.at($.w_pdata,"name")});')
    patch('024168','$.w_log = '+shade('event("prankNotice",{player:R.at($.finder,"name"),place:$.p_name,body:R.at($.w_pdata,"name")})','lime')+'+"<br>";')
    patch('024184','"itm", event("memorialStone",{name:R.at($.pd,"name")}),')
    patch('024142',say('"⟪024143⟫<br>"+'+shade('event("playDead",{count:'+shade('$.left')+'})','lime')))
    patch('024150',say('event("ventGlitch",{place:'+shade('$.target_name')+'})','lime'))
    patch('024152',say('event("ventSend",{sound:'+shade('R.at($.sounds,$.nmode)')+',place:'+shade('$.target_name')+'})','lime'))
    patch('024187',say('event("sponsorMark",{item:'+shade('$.safe_itm')+',name:'+shade('R.at($.data,"name")','gold')+'})','lime'))
    patch('024190','$.ad_msg = event("sponsorShow",{item:$.clean_item,name:$.sponsor});')
    for(const [id,key,fields]of [
      ['024024','Cash','cash:$.money'],['024027','Hazard','item:$.h_itm'],['024029','Bag','item:$.b_itm'],
      ['024030','Clutter','item:$.b_itm'],['024032','Weapon','item:R.at($.pd,"wep")'],['024035','Armor','item:R.at($.pd,"arb")'],
      ['024037','Health','hp:$.hp'],['024040','Rage','rage:R.at($.pd,"rage")'],['024042','Kills','count:$.kills'],['024045','Pose','stance:$.pose_clean']
    ])patch(id,'R.child(R.slot($,"live_pool")).value=event("truth'+key+'",{'+fields+'});')
    patch('024140','R.child(R.slot($,"pd"),"logsave").value=R.str(R.at($.pd,"logsave"))+'+
      shade('event("truthReport",{who:R.at($.pa,"name")})')+'+"<br>";')
    patch('024139',say('event("truthHeard",{who:R.at($.pd,"nm"),line:$.safe_line})','yellow'))
    patch('024144',say('event("graffitiWrite",{line:'+shade('$.full_msg')+'})','lime'))
    patch('024147',say('event("graffitiRead",{author:'+shade('$.by')+',line:$.msg})','clan'))
    const stats='who:R.at($.pd,"name"),level:$.lvl,miss:$.empty_cnt,food:$.food_cnt,cash:$.left_money'
    patch('024171','$.msg = event("obituary",{'+stats+',kills:$.kills});')
    patch('024179','$.tomb_lore = event("headstone",{'+stats+'});')
  }
  if(unit==='club24.func'){
    patch('019401',say('(R.bool(R.at($.pa,"c24_selfshot"))?event("battleOwnShot",{number:$.dice}):event("battleLuckyShot",{number:$.dice,target:target(R.at($.pd,"nm"))}))'))
    lines.unshift('import {target} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='title_rewards.func'){
    patch('023976',say('asActor("titlePhase",R.lookup($.p,"nm",true)??"⟦v00003⟧",{value:80})','lime'))
    lines.unshift('import {asActor} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='title_battle.func'){
    const actor='R.at($.p,"nm")'
    patch('023963','$.msg=event("titleGuardValue",{title:"⟪005681⟫",amount:$.cut});')
    patch('023964','$.msg=event("titleGuardValue",{title:"⟪005724⟫",amount:$.cut});')
    patch(/⟪001824⟫.*\.msg/,say('event("titleGuard",{whose:possessive('+actor+',true),block:$.msg})'))
    patch('023965',say('asActor("titleRestore",'+actor+')'))
    patch('023966',say('event("titleFireworks",{title:"⟪005649⟫",target:target('+actor+'),value:25})'))
    patch('023969',say('event("titleEveryone",{title:"⟪005762⟫",whose:possessive('+actor+'),value:10})'))
    patch('023971',say('asActor("titleSix",'+actor+')'))
    patch('023973',say('asActor("titleLunch",'+actor+',{title:"⟪005765⟫"})'))
    lines.unshift('import {asActor,possessive,target} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='revattr.calc'){
    const actor='possessive(R.at($.pa,"nm"))'
    const proficiency='event("battleMastery",{skill:"⟪001549⟫",whose:'+actor+',amount:c.f.ceil($.sk_fix)})'
    patch('022978','R.modify(R.child(R.slot($,"pa"),"bskilllog2"),".",'+shade(proficiency)+'+"<br>");')
    patch('022980',say('event("battleHighYield",{skill:"⟪001485⟫",whose:'+actor+'})','yellow'))
    lines.unshift('import {possessive} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='revcombat.calc'){
    const a='R.at($.pa,"nm")',d='R.at($.pd,"nm")'
    patch('023222',say('event("battleStandoff",{first:'+a+',second:target('+d+')})','red'))
    patch('023338',say('asActor("battleDisappear",'+d+',{whose:possessive('+a+')})','grey'),2)
    patch('023339',say('asActor("battlePursue",'+a+',{target:target('+d+')})','red'))
    lines.unshift('import {asActor,possessive,target} from "../../../engine/combat-text.mjs"')
  }
  if(unit==='club23.func'){
    const from='R.at($.source,"nm")',who='R.at($.target,"nm")'
    patch('019348','')
    patch('019350',say('event(R.bool($.vacancy)?"battleEmptySeat":"battleForget",{target:target('+who+')})','purple'))
    patch('019341',say(shade('"⟪019340⟫"','purple')+'+"<br>"+event("memoryPack",{item:'+shade('"⟦i02631⟧"')+'})'))
    const answer=who+'==="⟦v00003⟧"?event("memoryAnswerSelf"):event("memoryAnswer",{who:'+who+',again:'+who+'})'
    patch('019354',say(shade('('+answer+')','purple')+'+"<br>"+'+red('asActor("memoryCollapse",'+who+')')))
    patch('019360',say('asActor("memoryStretch",'+from+',{item:'+shade('"⟦i02631⟧"','purple')+',target:target('+who+')})'))
    patch('019363',say('asActor("memoryStop",'+from+')','grey'))
    patch('019365',say('event("memoryScars",{target:target('+who+')})','purple'))
    lines.unshift('import {asActor,target} from "../../../engine/combat-text.mjs"')
  }
  if(!code.includes('import {event}'))lines.unshift('import {event} from "../../../engine/events.mjs"')
  return lines.join('\n')
}
