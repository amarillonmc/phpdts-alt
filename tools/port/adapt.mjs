import {bulletinText} from './news.mjs'
import {history} from './history.mjs'
import {outputText} from './output-text.mjs'
import {battleText} from './battle-text.mjs'
// The new service supplies authentication, the clock and a per-turn database.
// The remainder of the source module contains the original round transitions.
import {weaponHints,unbindHint} from './messages.mjs'
// Track each field instead of relying on the Chinese concatenation order.
function anotherEvents(file,code){
  const messages='R.child(R.slot($, "messages")).value = '
  const name=v=>'c.f.another_talent_name($.'+v+')'
  const strike='attacker:'+name('a')+',target:'+name('d')+',weapon:$.w.name'
  const actor='actor:'+name('p')
  const rows=file.endsWith('combat.php')?[
    ['007187',messages+'event("anHit",{'+strike+',damage:$.lost});'],
    ['007190',messages+'event("anMiss",{'+strike+'});'],
    ['007181',messages+'event("anBroken",{'+actor+',weapon:$.weapon.name});'],
    ['007200',messages+'event("anEliminate",{attacker:'+name('killer')+',target:'+name('dead')+',cash:$.reward[0],rep:$.rep});'],
    ['007202','$.notice = event("anReward",{marker:'+name('marker')+',recipient:'+name('beneficiary')+',rep:$.rep});']
  ]:file.endsWith('talents.php')?[
    ['007641','$.error = event("anTalent",{talent:$.defs[$.id].name});'],
    ['007648',messages+'event("anGuard",{'+actor+'});'],
    ['007651',messages+'event("anEffect",{'+actor+',effect:$.kind==="poison"?"⟪001616⟫":"⟪007642⟫",hp:$.lost});','001616 007642'],
    ['007653',messages+'event("anLevel",{'+actor+',levels:$.levels,hp:$.dhp,sp:$.dsp,attack:$.datt,defense:$.ddef});']
  ]:[
    ['007410','R.child(R.slot($,"text")).value = event("anLoaded",{rounds:R.int($.meta.ammo??0)});'],
    ['007475','$.bcast=event($.qty>1?"anLaunch":"anSingle",{place:$.place,count:$.qty,seconds:$.cfg.balloon_seconds});']
  ]
  for(const [id,line,keep=''] of rows){
    const tag='⟪'+id+'⟫',offset=code.indexOf(tag)
    if(offset<0||offset!==code.lastIndexOf(tag))throw Error('Missing AN:OTHER phrase '+id)
    const p=code.lastIndexOf('\n',offset)+1,q=code.indexOf('\n',offset),old=code.slice(p,q)
    const retained=new Set(keep.split(' '))
    unbindHint(old.replace(/⟪(\d+)⟫/g,(s,n)=>retained.has(n)?'':s))
    code=code.slice(0,p)+old.match(/^\s*/)[0]+line+code.slice(q)
  }
  if(file.endsWith('items.php')){
    code=code.replace('c.f.implode("、", $.parts)','c.f.implode(event("list"), $.parts)')
      .replace('c.f.implode("；", $.text)','c.f.implode(event("anSplit"), $.text)')
      .replace('R.str("%；")','R.str("%"+event("anSplit"))')
  }
  return 'import {event} from "../../../../../engine/events.mjs"\n'+code
}
// Make complete sentences editable without leaking a player's language into
// a room or its replay. Counts guard each targeted replacement on regeneration.
function bindEventText(file,code){
  const lines=code.split('\n')
  const replace=(id,change,count=1,match=()=>true)=>{
    const anchor='⟪'+id+'⟫'
    let found=0
    for(const [i,line] of lines.entries())if(line.includes(anchor)&&match(line)){
      const next=line.match(/^\s*/)[0]+(typeof change==='function'?change(line).trim():change)
      if(!next||next===line)throw Error('Missing binding for '+id)
      unbindHint(line.replace(/⟪\d{6}⟫/g,m=>next.includes(m)?'':m))
      lines[i]=next
      found++
    }
    if(found!==count)throw Error(file+' expected '+count+' occurrence(s) of '+id+' found '+found)
  }
  const shade=(expression,color='yellow')=>`'<span class="${color}">'+R.str(${expression})+'</span>'`
  const report=(id,name,values,tone)=>replace(id,`R.modify(R.slot($,"log"),".",${tone?shade('event("'+name+'",{'+values+'})',tone):'event("'+name+'",{'+values+'})'}+"<br>");`)
  const basket=shade('"⟦i02645⟧"')
  if(file==='include/game/combat.func.php'||file==='include/game/revcombat.func.php'){
    const legacy=file==='include/game/combat.func.php'
    const append=(key,values)=>'R.modify(R.slot($,"w_log"),".",event("'+key+'",{'+values+'})+"<br>");'
    // The defender's log has a different point of view. In revcombat, pa is
    // always the striker. In the historical branch it is the requesting user.
    const opponent=who=>'weapon:'+shade(legacy?'$.wep_temp':'R.at($.'+who+',"wep_name")','red')+
      ',enemy:'+shade(legacy?'$.name':'R.at($.'+who+',"name")')
    const att=shade('$.att_dmg'),def=shade('$.def_dmg')
    for(const [id,heading,source,detail,args] of [
      ['019486','ambushLog','pa','counterLog','taken:'+att+',dealt:'+def],
      ['019491','initiativeLog','pd','strikeLog',legacy?'dealt:'+def+',taken:'+att:'dealt:'+att+',taken:'+def]
    ]){
      const start='$.w_log = event("'+heading+'",{'+opponent(source)+'})+"<br>"'
      if(legacy)replace(id,start+'+event("'+detail+'",{'+args+'})+"<br>"+R.str($.w_inf_log);')
      else{
        replace(id,start+';')
        replace(detail==='strikeLog'?'019493':'019488',append(detail,args))
      }
    }
    const fighters='attacker:R.str($.p1),defender:R.str($.p2)'
    const bulletin=(key,params)=>'$.words = event("damage'+key+'",{'+fighters+','+params+'});'
    replace('019619',bulletin('Heal','amount:'+shade('c.f.abs($.d)','lime')))
    const thresholds=[100,150,200,250,300,400,500,600,750,1000,5000,10000,50000]
    for(const [i,low] of thresholds.slice(0,-1).entries()){
      const high=thresholds[i+1]
      replace(i===0?'019621':String(19620+2*i).padStart(6,'0'),line=>{
        if(!line.includes(low+'-'+high+'）'))throw Error('Missing damage range '+low)
        return bulletin(low,'low:'+low+',high:'+high)
      })
    }
    for(const [id,key] of [['019644',50000],['019647',200000],['019651',500000]])
      replace(id,bulletin(key,'amount:$.d'))
    if(legacy){
      report('019472','tauntOut','enemy:R.str(R.at($.edata,"name")),text:R.str($.message)','lime')
      replace('019473','$.w_log = '+shade('event("tauntIn",{enemy:R.str($.name),text:R.str($.message)})','lime')+'+"<br>";')
      report('019474','openAttack','enemy:'+shade('$.w_name','red'))
      replace('019485','R.modify(R.slot($,"w_inf_log"),".",event("combatInjury",{status:R.str($.w_inf_words)})+"<br>");')
      replace('019495',line=>{
        const local=line.includes('$.w_name')
        const enemy=local?'R.str($.w_name)':shade('$.name')
        const text=shade('event("combatKill",{enemy:'+enemy+'})','red')
        return 'R.modify(R.slot($,"'+(local?'log':'w_log')+'"),".",'+text+'+"<br>");'
      },3)
      replace('019496','R.modify(R.slot($,"w_log"),".",'+shade('event("combatBomb",{enemy:R.str($.name)})','lime')+'+"<br>");')
      replace('019499','R.modify(R.slot($,"w_log"),".",'+shade('event("combatAurora",{enemy:R.str($.name)})','lime')+'+"<br>");')
      report('019502','combatBomb','enemy:R.str($.w_name)','yellow')
      report('019527','combatClumsy','enemy:R.str($.w_name)','red')
      const card='card:'+shade('"⟦i02960⟧"')+',damage:'+shade('$.gm','red')
      report('019539','combatFriend','enemy:R.str($.w_name),'+card)
      report('019614','combatFriendSelf',card)
      replace('019565',line=>{
        const [item,amount]=[...line.matchAll(/R\.str\((\$\.\w+)\)/g)].map(m=>m[1])
        if(!item||!amount)throw Error('Unrecognized gear hit')
        return 'R.modify(R.slot($,"log"),".",event("gearHit",{item:'+shade(item,'red')+',amount:'+shade(amount,'red')+'})+"<br>");'
      },9)
      replace('019548',line=>{
        const item=line.match(/R\.str\((.*)\) \+ "<\/span>⟪019549⟫/)?.[1]
        if(!item)throw Error('Unrecognized ash message')
        return 'R.modify(R.slot($,"log"),".",event("gearAsh",{item:'+shade(item)+'})+"<br>");'
      },7)
      const weapon='item:'+shade('$.wep','red')
      replace('019582','R.modify(R.slot($,"log"),".",'+shade('"⟪019580⟫"')+'+"<br>"+'+shade('event("minaTake",{'+weapon+'})','neonblue')+'+"<br>");')
      replace('019584','R.modify(R.slot($,"log"),".",'+shade('"⟪019583⟫"')+'+"<br>"+'+shade('event("minaScan",{'+weapon+',slot:'+shade('$.dice2','red')+'})+"<br>⟪019586⟫~”"','neonblue')+'+"<br>");')
    }
  }else if(file==='include/game/revattr.calc.php'){
    const actor='target:R.str(R.at($.pd,"nm"))'
    replace('022982','R.modify(R.slot($,"log"),".",'+shade('event("elementPoisonHeal",{'+actor+',amount:'+shade('$.ex_dmg','lime')+'})','purple')+'+"<br>");')
    // BUFFALO applies the factor before reporting it. Exactly 1 is neutral,
    // although the old two-way message called that case a reduction.
    replace('022983','const factor = R.num(R.at($.ex_inf_punish,$.ex));')
    replace('022984','R.modify(R.child(R.slot($,"pa"),"ex_dmgpsh_log"),".",event(factor>1?"vulnerability":factor<1?"protection":"unaffected",{'+actor+',status:R.at($.exdmginf,R.at($.ex_inf,$.ex)),kind:R.at($.exdmgname,$.ex)}));')
  }else if(file==='include/game/revattr.func.php'){
    const actor='target:R.str(R.at($.pd,"nm"))'
    const append=(key,args,tone)=>'R.modify(R.slot($,"log"),".",'+
      (tone?shade('event("'+key+'",{'+args+'})',tone):'event("'+key+'",{'+args+'})')+');'
    const idx=lines.findIndex(line=>line.trim()==='R.modify(R.slot($, "log"), ".", R.at($.exdmgname, $.ex));')
    if(idx<0)throw Error('Missing element damage source')
    lines[idx]=lines[idx].match(/^\s*/)[0]+append('elementName','kind:R.at($.exdmgname,$.ex)')
    replace('019676',append('combatSeries','count:R.at($.pa,"hitrate_max_times"),hits:'+shade('R.at($.pa,"hitrate_times")')))
    replace('023088',append('elementFullyBlocked','notice:'+shade('"⟪019678⟫"','red')+',amount:'+shade('$.total_ex_dmg','red'))+' R.modify(R.slot($,"log"),".","<br>");')
    replace('023089',append('elementTraining','title:"⟪005654⟫",'+actor+',rage:30'))
    replace('023090',append('elementReduced',''))
    replace('019685',append('elementDamage','amount:'+shade('$.ex_dmg','red')),1,line=>line.includes('$.ex_dmg)'))
    replace('023091',append('elementInflict',actor+',status:R.at($.exdmginf,R.at($.pa,"ex_dmginf_log"))'))
    report('023092','elementShieldBreak',actor,'red')
    report('023095','elementShieldWeak',actor,'grey')
  }else if(file==='include/game/fishing.func.php'){
    report('020100','fishRest','rest:$.rest_word,basket:"⟦i02645⟧"','clan')
    report('020103','fishCount','count:'+shade('$.count'))
    report('020138','fishRod','rod:$.rod.name','lime')
    report('020145','fishCaught','rod:$.rod.name,item:'+shade('$.caught.name'))
    report('020147','fishHand','item:'+shade('$.caught.name'))
    report('020152','fishTraining','rod:$.rod.name,stat:$.stat_name,amount:$.stat_increase','lime')
    report('020155','fishQuiet','stat:$.stat_name,amount:$.stat_increase','lime')
    report('020156','fishStore','basket:'+basket+',count:c.f.count($.basket_items)')
    report('020159','fishPack','basket:'+basket)
    report('020161','fishHold','basket:'+basket)
    report('020163','fishDrop','basket:'+basket)
    replace('020111',line=>line.replace('⟪020110⟫','⟦i02963⟧'))
    replace('020137',line=>line.replace('⟪020135⟫','⟦i02018⟧'))
  }else if(file==='include/game/item.nouveau_booster1.php'){
    report('021733','fishLeft','basket:"⟦i02645⟧",count:$.cnt')
    report('021739','fishExtract','basket:"⟦i02645⟧",item:'+shade('$.itm0'))
    report('021748','fishGrill','count:$.total_portions,result:'+shade('$.itm0'))
    report('021744','fishTreat','result:'+shade('$.itm0')+',toxin:'+shade('"⟦i00751⟧"','purple'))
    report('021747','fishUnsafe','result:'+shade('$.itm0','purple'))
    report('021760','fishCoins','pouch:'+shade('$.itm')+',amount:'+shade('$.gain'))
    report('021764','fishWater','bottle:'+shade('$.itm')+',amount:'+shade('$.addsp'))
    report('021771','fishAid','kit:'+shade('$.itm')+',amount:'+shade('$.addhp'))
    report('021786','nuclearInstall','item:'+shade('$.itm','red'))
  }else if(file==='include/game/item.giftbox.php'||file==='include/game/item.other.php'){
    const gift=file.endsWith('giftbox.php')
    const message=(name,field,value)=>
      `R.modify(R.slot($,"log"),".",event("${name}",{${field}:'<span class="yellow">'+${value}+'</span>'})+"<br>");`
    replace('021583',message('giftOpen','box','R.str($.itm)'),gift?4:2)
    if(gift){
      replace('021585',message('giftReturn','box','R.str($.itm)'))
      replace('021586',message('giftRebate','money','R.str($.refund)+"⟪000047⟫"'))
    }
  }else if(file==='gamedata/cache/vnworld_1.php'){
    replace('006472','$.vnmix_top_tips = event("recipeGuide",{limit:30})+"<br>"+event("unlimitedGuide");')
    replace('006476','$.vnmix_top_tips += " "+event("recipeCost",{cost:$.vnmix_c2_cost});')
    replace('006478','$.vncreation_npc_tips = event("npcGuide",{name:40,item:30})+"<br>"+event("npcGearGuide");')
    replace('006482','$.vncreation_item_tips = event("projectionGuide",{name:30,count:$.vnmix_max_sk})+"<br>"+event("unlimitedGuide")+" "+event("projectionSpawn");')
  }else if(file==='gamedata/cache/wheelchair.php'){
    replace('006505',line=>line.slice(0,line.indexOf('"title",'))+
      '"title",event("manualUse",{skill:R.at($.wc_info,0)})+" "+R.str($.wc_desc)+" ⟪006506⟫"]);')
  }else if(file==='gamedata/cache/mianhuping.php'){
    const parts='bread:"⟦i00947⟧",water:"⟦i01930⟧",jam:"⟦i01461⟧"'
    replace('002763','"desc", event("cakeStart",{pan:"⟦i00691⟧",rage:10,'+parts+'})+"<br>⟪002762⟫<br>"+event("cakeShield",{limit:200}),')
    replace('002773',`"lockdesc", R.dict(["type","⟪002772⟫","binglai_pot",event("cakePan",{pan:'<span class="yellow">⟦i00691⟧</span>'}),"binglai_food",event("cakeFood",{${parts}})])`)
    replace('002776',line=>line.replace('"⟪002776⟫"','event("cakeTitle",{pan:"⟦i00691⟧",power:40,skill:"⟪002761⟫",rage:10})'))
  }else return code
  return 'import {event} from "../../../engine/events.mjs"\n'+lines.join('\n')
    .replaceAll('c.f.implode("、",','c.f.implode(event("list"),')
}
export function adapt(file,code){
  if(file==='include/game/itemplace.func.php'){
    const check='if (R.bool(!R.bool(!R.bool($.itemindex)))) {'
    const match='R.child(R.slot($, "ma"), "type").value = "normal";'
    const link="$(\'itemindex\').value='\" + R.str($.itemindex)"
    for(const pattern of [check,match,link])if(code.split(pattern).length!==2)throw Error('Missing recipe lookup anchor '+pattern)
    // Keep smartmix_check_available intact when all ingredients are present.
    code='import {recipeLink,recipeTarget} from "../../../engine/recipes.mjs"\n'+code
      .replace(check,check+'\n        $.itemindex = recipeTarget(c,$.itemindex);\n        if (!$.itemindex) return "";')
      .replace(match,'if ($.ma.class === "hidden") continue;\n      '+match)
      .replace(link,link.replace('R.str','recipeLink'))
  }
  if(file==='include/game/itemmix.func.php'){
    const original='$.royal_rose_stuff = R.copy(c.f.preg_replace("/[^红]/u", "＊", $.royal_rose_stuff));'
    if(!code.includes(original))throw Error('Missing Royal Rose clue')
    code='import {roseHint} from "../../../engine/clues.mjs"\n'+code.replace(original,
      '$.royal_rose_stuff = roseHint($.royal_rose_stuff);')
  }
  code=bindEventText(file,code)
  if(/^gamedata\/templates\/[123]_game\.tpl\.php$/.test(file)){
    if(file.endsWith('2_game.tpl.php')){
      // The room script does not export elevator_ruleset_enabled. The shared
      // panel already guards both the module and the player's room state.
      const gate='if (R.bool(!R.bool(!R.bool($.elevator_ruleset_enabled)))) {'
      const panel='c.include(c.f.template("elevator"), $, false, false);'
      const block=gate+'\n    '+panel+'\n  }'
      const header='c.include(c.f.template("header"), $, false, false);'
      if(!code.includes(block)||!code.includes(header))throw Error('Missing Nouveau room boundary')
      code=code.replace(block,'').replace(header,header+'\n  '+panel)
    }
    const before=code
    code=code.replace(/\$\.location_image = R\.copy\(\(\(_v\) => R\.bool\(_v\) \? _v : R\.int\(\$\.pls\)\)\((.*)\)\);/,'$.location_image = locationStill($.pls, $1);')
    if(before===code)throw Error('Missing location preview in '+file)
    code='import {locationStill} from "../../../engine/scenes.mjs"\n'+code
  }
  if(file==='include/game/elementmix.calc.php'){
    // A third, nonexistent component used to yield a notice and an empty
    // suffix. Draw only the two actual weapon tails, in their original order.
    const expected='R.cmp($.k, c.f.count($.tmp_kind)) <= 0'
    if(!code.includes(expected)||!code.includes('c.objects.dualStem('))throw Error('Missing dual weapon name')
    code=code.replace(expected,'R.cmp($.k, c.f.count($.tmp_kind)) < 0')
  }
  if(file==='include/game/itemmain.func.php'){
    const parts=code.split('\n')
    for(const [id,key] of [['022656','pickup'],['022677','packed']]){
      const idx=parts.findIndex(l=>l.includes('⟪'+id+'⟫'))
      if(idx<0||!parts[idx].includes('R.str($.itm0)'))throw Error('Missing inventory message '+id)
      unbindHint(parts[idx])
      parts[idx]=parts[idx].match(/^\s*/)[0]+'R.modify(R.slot($,"log"),".",event("'+key+'",{item:\'<span class="yellow">\'+R.str($.itm0)+\'</span>\'})+"<br>");'
    }
    for(const [id,key,arg] of [['022691','slotMove','slot:paint($.to)'],['022692','slotSwap','other:paint($.t)']]){
      const idx=parts.findIndex(l=>l.includes('⟪'+id+'⟫'))
      if(idx<0||!parts[idx].includes('R.str($.f)'))throw Error('Missing backpack action '+id)
      unbindHint(parts[idx])
      parts[idx]=`        R.modify(R.slot($,"log"),".",event("${key}",{item:paint($.f),${arg}})+"<br>");`
    }
    code=`import {event} from "../../../engine/events.mjs"
const paint=v=>'<span class="yellow">'+R.str(v)+'</span>'
`+parts.join('\n')
  }
  if(file.endsWith('ELEVATOR/include/elevator.config.php')){
    const parts=code.split('\n'),idx=parts.findIndex(l=>l.includes('⟪007858⟫'))
    if(idx<0||!parts[idx].includes('$.floor'))throw Error('Missing signed floor')
    unbindHint('⟪007858⟫')
    parts[idx]=`    return event("elFloor",{level:($.floor>0?"+":"−")+Math.abs($.floor)})+($.floor===7?" ⟪007859⟫":$.floor===-7?" ⟪007860⟫":"");`
    code='import {event} from "../../../../../engine/events.mjs"\n'+parts.join('\n')
  }
  if(file.endsWith('ELEVATOR/include/elevator.objects.php')){
    // Scores still address the canonical puzzle by number. Only a reply
    // already made visible by the game gets a translation.
    for(const [before,after] of [
      ['R.at(R.at($.questions, $.step), 3)','event("dreamReply"+$.step)'],
      ['"That is all right. Thank you for listening."','event("dreamMiss")'],
      ['"Thank you for listening to an old dream. You may leave now, or keep walking."','event("dreamFinish")']
    ]){
      if(!code.includes(before))throw Error('Missing Fireseed reply')
      code=code.replace(before,after)
    }
    code='import {event} from "../../../../../engine/events.mjs"\n'+code
  }
  if(file.endsWith('ELEVATOR/include/elevator.ui.php')){
    const parts=code.split('\n'),idx=parts.findIndex(l=>l.includes('⟪008653⟫'))
    if(idx<0||!parts[idx].includes('"upgrade"'))throw Error('Missing elevator upgrade badge')
    unbindHint(parts[idx])
    parts[idx]='            $.label += event("elGrade",{grade:$.part.upgrade});'
    function rewrites(id,edits){
      const index=parts.findIndex(l=>l.includes('⟪'+id+'⟫'))
      if(index<0)throw Error('Missing lift panel section '+id)
      for(const [before,after] of edits){
        if(!parts[index].includes(before))throw Error('Missing lift panel text '+before)
        unbindHint(before)
        parts[index]=parts[index].replace(before,()=>after)
      }
    }
    rewrites('008526',[
      ['⟪001845⟫ <b>',''],[' ⟪000574⟫</b>',''],
      ['R.int(R.at($.s, "revive"))','event("elRevive",{count:"<b>"+R.int($.s.revive)+"</b>"})']
    ])
    rewrites('008607',[
      ['⟪008607⟫ ',''],[' ⟪001492⟫</p>','</p>'],
      ['R.int((R.lookup($.state, "fails", true) ?? 0))','event("elFails",{count:R.int($.state?.fails??0)})']
    ])
    const taps=parts.findIndex(l=>l.includes('⟪008640⟫'))
    if(taps<0||!parts[taps].includes('"actions"'))throw Error('Missing fragment progress')
    unbindHint(parts[taps])
    parts[taps]=`      $.html+="<p>"+event("elTaps",{count:$.v.actions,goal:Math.max(3,2*c.f.count($.v.participants))})+"</p>";`
    rewrites('008659',[
      ['⟪002513⟫180⟪008659⟫ ',''],[' ⟪001359⟫</p>','</p>'],
      ['c.f.max(0, (R.num(R.at(R.at($.merchant, "clbpara"), "stock_until")) - R.num($.at)))',
        'event("elStock",{period:180,seconds:Math.max(0,R.num($.merchant.clbpara.stock_until)-R.num($.at))})']
    ])
    // Never translate the input to the original alphabet substitution. A
    // player without a dictionary still sees just the original symbols.
    const tip=parts.findIndex(l=>l.includes('⟪008642⟫'))
    if(tip<0||!parts[tip].includes('$.step'))throw Error('Missing Fireseed hint')
    unbindHint(parts[tip])
    parts[tip]=`    return $.html+'<p class="el-muted">'+event("dreamStep",{step:$.step+1})+'</p></section>';`
    for(const [before,after] of [
      ['c.f.elevator_html(R.at($.q, 0))','c.f.elevator_html(event("dreamQuestion"+$.step))'],
      ['$.dictionary) ? $.answer : c.f.elevator_cipher($.answer)','$.dictionary) ? event("dreamChoice"+$.step+$.i) : c.f.elevator_cipher($.answer)']
    ]){
      const index=parts.findIndex(line=>line.includes(before))
      if(index<0)throw Error('Missing Fireseed question')
      parts[index]=parts[index].replace(before,after)
    }
    rewrites('008706',[
      ['⟪001280⟫/⟪001913⟫400⟪008706⟫8⟪008707⟫300⟪008708⟫','"+event("elKit",{base:400,kits:8,money:300})+"']
    ])
    code='import {event} from "../../../../../engine/events.mjs"\n'+parts.join('\n')
  }
  if(file==='gamedata/ruleset/ANOTHER/include/another.ui.php'){
    code='import {event} from "../../../../../engine/events.mjs"\n'+code.replaceAll('c.f.implode("、",','c.f.implode(event("list"),')
  }
  if(file==='gamedata/ruleset/ANOTHER/include/another.config.php'){
    const map='"stock", R.copy(R.at($.drop, 2))'
    if(!code.includes(map))throw Error('Missing AN:OTHER stock info')
    code=code.replace(map,map+', "variant", R.str(R.at($.drop,3))')
  }
  if(file==='gamedata/ruleset/ANOTHER/include/another.core.php'){
    const alias='R.child(R.slot($, "item"), "name").value = R.copy(R.at($.drop, "name"));'
    const mirror='R.child(R.slot($, "weapon"), "name").value = R.copy(R.at(R.at($.loadouts, $.kind), "name"));'
    if(!code.includes(alias)||!code.includes(mirror))throw Error('Missing AN:OTHER weapon variant')
    code=code.replace(alias,alias+'\n                if($.drop.variant)R.put($.item.para.another,"variant",$.drop.variant);')
      .replace(mirror,mirror+'\n        R.put($.weapon.para.another,"variant","mirror-"+$.kind);')
  }
  if(file==='gamedata/ruleset/ANOTHER/include/another.items.php'){
    const compared='R.eq(R.at($.a, "name"), R.at($.b, "name"), true)'
    if(!code.includes(compared))throw Error('Missing AN:OTHER stacking rule')
    // Metadata already includes catalog ID, variant, poison, status and
    // ammunition. Match those fields even when an edited label collides.
    code=code.replace(compared,'c.f.another_item_id($.a)!==""')
  }
  if(/^gamedata\/ruleset\/ANOTHER\/include\/another\.(?:combat|talents|items)\.php$/.test(file))code=anotherEvents(file,code)
  if(file==='gamedata/ruleset/RAIDCAGEDBIRD/include/ruleset.func.php'){
    const a=code.indexOf('    $.spawn_where = R.copy(',code.indexOf('function rule_ruleset_format_news_hook'))
    const b=code.indexOf('\n    return null;\n  });',a)
    if(a<0||b<=a||!code.slice(a,b).includes('death62'))throw Error('Missing raid news boundary')
    // Keep the shared clock mask. Time is formatted only for the reader.
    unbindHint(code.slice(a,b).replace('⟪007136⟫',''))
    code=code.slice(0,a)+'    return raidNews(c.f,$.news,$.time,$.a,$.b,$.c);'+code.slice(b)
    code='import {raidNews} from "../../../../../engine/raid.mjs"\n'+code
  }
  if(file==='gamedata/ruleset/RAIDCAGEDBIRD/include/raid.routes.php'){
    const where=code.indexOf('          $.deploy_name = R.copy(')
    const a=code.indexOf('\n',where),b=code.indexOf('          $.slot = R.copy(c.f.raid_find_part_slot(',a)
    const button='"label", (R.str("⟪010857⟫") + R.str(R.at($.part, "name"))),'
    const join='c.f.implode("；", $.part_lines)'
    if(where<0||a<0||b<=a||!code.includes(join)||!code.includes(button))throw Error('Missing raid part boundaries')
    unbindHint(code.slice(a,b)+button)
    code=code.slice(0,a)+'\n          R.child(R.slot($,"part_lines")).value=raidPart(c.f,$.part,$.deploy_name);\n'+code.slice(b)
    code=code.replace(button,'"label", event("deploy",{part:R.str($.part.name)}),').replace(join,'c.f.implode(event("separator"), $.part_lines)')
    const lines=[
      ['⟪010832⟫','"desc", event("countdown",{actions:$.actions,threshold:$.spawn_threshold})'],
      ['⟪010835⟫','$.desc = event("target",{place:c.f.raid_routes_location_name($.boss_pls),target:$.target,progress:$.counter});'],
      ['⟪010838⟫','$.desc += $.remaining===1?event("lastAction"):event("charging",{count:$.remaining});'],
      ['⟪010841⟫','R.child(R.slot($,"stored")).value = event("stash",{item:$.entry.name,points:$.entry.score});'],
      ['⟪010773⟫','c.f.raid_routes_log(event("banked",{count:$.auto_count,score:$.auto_score}),"lime");'],
      ['⟪010794⟫','c.f.raid_routes_log(event("claimed",{score:$.score,count:c.f.count($.items)}),"lime");']
    ]
    for(const [marker,body] of lines){
      const offset=code.indexOf(marker)
      if(offset<0||offset!==code.lastIndexOf(marker))throw Error('Missing raid message '+marker)
      const start=code.lastIndexOf('\n',offset)+1,end=code.indexOf('\n',offset)
      const line=code.slice(start,end)
      unbindHint(line)
      code=code.slice(0,start)+line.match(/^ */)[0]+body+code.slice(end)
    }
    code=code.replaceAll('c.f.implode("、", $.','c.f.implode(event("list"), $.')
    code='import {raidPart} from "../../../../../engine/raid.mjs"\nimport {event} from "../../../../../engine/events.mjs"\n'+code
  }
  if(file==='gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php'){
    const a=code.indexOf('          $.last_page = R.copy(c.f.end(R.at($.dialogues, "thiphase")));')
    const b=code.indexOf('\n        }\n      }\n      return $.blessing_state_changed;',a)
    if(a<0||b<=a||!code.slice(a,b).includes('$.cog_pages'))throw Error('Missing Laika chapter boundary')
    code=code.slice(0,a)+'          c.attachGearPages(R.at($.dialogues,"thiphase"),$.cog_pages);'+code.slice(b)
  }
  if(file==='include/global.func.php'){
    const end='      if (R.bool(!R.bool(!R.bool($.info_tp)))) {\n        $.escaped_tp ='
    if(code.split(end).length!==2)throw Error('Missing name tooltip boundary')
    const hints=weaponHints()
    code=code.replace(end,`      if ($.itmk === "WP") {
        if (c.objects.has($.info, "club")) $.info_tp += ($.info_tp ? "\\r" : "") + "${hints.club}";
        if (c.objects.has($.info, "fist")) $.info_tp += ($.info_tp ? "\\r" : "") + "${hints.fist}";
      }
`+end)
  }
  if(file==='include/game/aievent.func.php'){
    const a=code.indexOf('          $.checkcdata = R.record();')
    const b=code.indexOf('          if (R.bool(!R.bool(!R.bool($.checkitms)))) {',a)
    const cursor='$.nowchatid = R.copy(R.at($.chat, "cid"));'
    if(a<0||b<=a||!code.includes(cursor)||!code.includes("`name` = '⟦n00161⟧'"))throw Error('Missing location request boundary')
    // A descending result must advance to its newest row. A burst of public
    // messages must not repeat all but the oldest question on the next turn.
    code=code.slice(0,a)+'          $.checkitms = c.options.locations?.match($.chatdata) ?? R.list();\n'+code.slice(b)
    code=code.replace(cursor,'$.nowchatid = Math.max($.nowchatid,R.int(R.at($.chat, "cid")));')
  }
  if(file==='include/game/achievement_album.func.php'){
    // Card fronts have their own compact captions. Do not truncate a localized
    // sentence at a full stop (a build version can also contain one).
    const old='$.desc = R.copy(R.at(c.f.explode("。", $.desc, 2), 0));'
    const a=code.indexOf('              $.effect = R.copy(R.at(c.f.preg_split(')
    const b=code.indexOf('              R.child(R.slot($, "effects")',a)
    if(!code.includes(old)||a<0||b<=a)throw Error('Missing album summary boundary')
    code=code.slice(0,a)+'              $.effect = c.albumEffect(c.f.strip_tags($.effect),$.key);\n'+code.slice(b)
    code=code.replace(old,'$.desc = c.albumGoal($.id,$.stage,$.desc);')
      .replace('c.f.implode("、", $.sets)','c.f.implode("⟪p00002⟫", $.sets)')
    const count='R.str($.target) + " ⟪000574⟫"'
    if(code.split(count).length!==3)throw Error('Missing album progress label')
    code=code.replaceAll(count,'(R.int($.target)===1?"⟪p00001⟫":'+count+')')
  }
  if(file==='include/build/account.php'){
    code=code.replace('"normal_pull", R.int(', '"hourly_cap", R.num(R.at($.cfg,"max_qiegao_per_hour") ?? 1.20), "daily_free", Math.max(0,R.int(R.at($.cfg,"daily_free_pulls") ?? 1)), "normal_pull", R.int(')
  }
  if(file==='include/build/selfy.php'){
    // A built-in destination is available even when no external studio exists.
    const start=code.indexOf('function rule_build_selfy_studio_url')
    const at=code.indexOf('if (R.bool(',start)
    const end=code.indexOf(' {',at)
    if(start<0||at<0||end<=at||!code.slice(at,end).includes('https?'))throw Error('Missing Selfy URL guard')
    code=code.slice(0,at)+'if ($.base !== "/studio" && !/^https?:\\/\\//i.test($.base))'+code.slice(end)
  }
  if(file==='include/common.inc.php'){
    const start=code.indexOf('{\n',code.indexOf('export default function run'))
    const end=code.indexOf('  $.gamecfg = 1;')
    if(start<0||end<=start)throw Error('Missing arena bootstrap boundary')
    code=code.slice(0,start+2)+'  c.options.bootstrap(c,$);\n'+code.slice(end)
    code=code.replace('  $.groomid = R.copy(', '  $.groomid = c.options.systemRoom ?? R.copy(')
  }
  // Authentication is owned by the account service. Keep the form and profile
  // mechanics but drop sync endpoints, weak credentials and guest creation SQL.
  if(file==='register.php'){
    const a=code.indexOf('  c.include("./gamedata/banlist.list"')
    const b=code.indexOf('    $.icon = 0;')
    const end=code.indexOf('  } else if',b)
    if(a<0||b<=a||end<=b)throw Error('Missing registration form boundary')
    code=code.slice(0,a)+code.slice(b,end)+'  return 1;\n}\n'
  }
  if(file==='user.php'){
    const a=code.indexOf('  } else if (R.bool(R.eq($.mode, "sync_master"')
    const b=code.indexOf('  } else if (R.bool(R.eq($.mode, "edit"')
    const start=code.indexOf('    $.has_pass_input =')
    const end=code.indexOf('    $.credits =',start)
    if(a<0||b<=a||start<=b||end<=start)throw Error('Missing profile edit boundary')
    code=code.slice(0,a)+code.slice(b,start)+[
      '    $.has_pass_input = !!c.options.passwordChanged;',
      '    $.passqry = "";',
      '    if ($.has_pass_input) R.modify(R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "info"), ".", R.str(R.at($._INFO,"pass_success"))+"<br>");',
      ''
    ].join('\n')+code.slice(end)
  }
  if(file==='user.php'){
    const start=code.indexOf('    $.templateid = R.copy(')
    const end=code.indexOf('    c.f.dts_set_ui_mode_cookie(',start)
    const link=code.indexOf('    c.f.dts_set_ui_mode_cookie("desktop");',end)
    const query=code.indexOf('    c.method(',link)
    const cutoff=code.indexOf('\n    }',link)
    if(start<0||end<=start||link<=end||cutoff<=link)throw Error('Missing layout boundary')
    code=code.slice(0,start)+'    $.templateid = [0,1,2,3].includes(R.int($.templateid)) && $.templateid != null ? R.int($.templateid) : c.options.skinIndex;\n'+code.slice(cutoff+6)
  }
  if(file.endsWith('_user.tpl.php')||file.endsWith('_usergdicon.tpl.php')){
    const input=file.endsWith('_user.tpl.php')?'us_tplid':'u_templateid'
    const start=code.indexOf('{\n',code.indexOf('export default function run'))
    code=code.slice(0,start+2)+'  $.u_templateid = c.options.skinIndex;\n'+code.slice(start+2)
    code=code.replace(/ *if \(R.bool\(\(R.cmp\(\$.us_gid, 9\) < 0\)\)\) \{\n *c.emit\(" is-disabled\\n"\);\n *\}\n/g,'')
      .replace(/if \(R.bool\(\(R.cmp\((?:\$.us_gid|R.at\(\$.udata, "groupid"\)), 9\) < 0\)\)\) \{\n *c.emit\("disabled\\n"\);\n *\} else if \(R.bool\(R.eq\(\$.(?:us_tplid|u_templateid), 1\)\)\)/g,'if (R.bool(R.eq($.'+input+', 1)))')
      .replace(/(placeholder=\\"⟪\d+⟫)24(⟪\d+⟫\\")/g,(_,a,b)=>a+'256'+b)
  }
  if(file==='include/build/catalog.php'){
    let hosts=0
    code=code.replace(/"speaker", "⟪(009742|009847)⟫"/g,(s,key)=>{
      hosts++
      return s+', "host", "'+(key==='009742'?'ruby':'snow')+'"'
    })
    if(hosts!==6)throw Error('Missing district hosts')
  }
  if(file==='help.php'){
    const roster='$.npcinfo = R.copy(c.f.get_npc_helpinfo($.npcinfo));'
    if(!code.includes(roster))throw Error('Missing NPC guide')
    code=code.replace(roster,'if (!c.options.guide?.hasRoster($)) '+roster)
  }
  if(file==='include/game/console.func.php'){
    let replaced=0
    code=code.replace(/^(\s*\$\.result = R\.copy\()\$\.db\.query\(\("SELECT \* FROM " \+ R\.str\(\$\.tablepre\) \+ ("players WHERE name|R\.str\(\$\.tablename\) \+ " WHERE itm)[^\n]+$/gm,
      (_,before,query)=>{
        replaced++
        return before+'$.db.locate($.tablepre, '+(query.startsWith('"players')?'"players", $.nm, $.ntype':'$.tablename, $.nm')+'));'
      })
    if(replaced!==2)throw Error('Missing console lookup')
  }
  if(file.endsWith('/audio_1.php')){
    const pack=file.split('/').at(-3)
    const group=pack==='gamedata'?'BUFFALO':pack
    code=code.replace(/^([ \t]*([0-9]+), R\.dict\(\[\s*"(?:name|id)", "(?:[^"\\]|\\.)*",\s*"url", )"[^"]*"/gm,
      (_,before,id)=>before+'(c.options.track?.('+JSON.stringify(group)+','+id+')??"")')
    if(/https?:\/\//.test(code))throw Error('Remote audio reference')
  }
  if(file.startsWith('gamedata/templates/')){
    code=code.replace(/<script[^<>]*tracker\.dts\.gay[^<>]*><\/script>/gi,'')
      .replace(/<script[^<>]*src=\\"include\/(?:pako|record|javascript\/jquery.min)\.js\\"><\/script>/gi,'')
      .replace(/<script[^<>]*id=\\"sourcecode\\">(?:\\n)?jQuery\.noConflict\(\);(?:\\n)?<\/script>/gi,'')
      .replaceAll("jQuery('.message_sl').each(", "forEachMessage(")
  }
  return outputText(file,battleText(file,history(file,bulletinText(file,code))))
}
