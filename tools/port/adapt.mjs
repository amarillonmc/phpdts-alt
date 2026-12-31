import {fieldMenu} from './field-menu.mjs'
import {backpack} from './backpack.mjs'
import {bulletinText} from './news.mjs'
import {history} from './history.mjs'
import {replayViews} from './replay.mjs'
import {talentText} from './talents.mjs'
import {dropList} from './drop-list.mjs'
import {dailyText} from './daily.mjs'
import {displayBadges} from './badges.mjs'
import {mailText} from './mailbox.mjs'
import {mercenaryRules} from './mercenary.mjs'
import {actionText} from './action-text.mjs'
import {outputText} from './output-text.mjs'
import {cardText} from './card-text.mjs'
import {marketText} from './market.mjs'
import {guideCommands} from './guide.mjs'
import {npcLabels} from './npc-labels.mjs'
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
  code=fieldMenu(file,backpack(file,code))
  if(/^gamedata\/templates\/1_skill_(?:c10_inspire|c11_merc|c1_veteran|c21_creation|c3_enchant|c4_roar|c4_sniper|c5_focus|temp)\.tpl\.php$/.test(file)){
    // The old mouse-over area superimposed the reason for a lock on the
    // description. Put them in reading order. Preview controls must not
    // dispatch commands from a keyboard, but the live choice still can.
    const literal=s=>JSON.stringify(s).slice(1,-1)
    const preview=literal('<div style="position:relative; height:100%; width:100%;" onmouseover="skill_unacquired_mouseover.call(this,event)" onmouseout="skill_unacquired_mouseout.call(this,event)">\n        <div class="skill_unacquired">')
    const hint=literal('</div>\n        <div class="skill_unacquired_hint">')
    if(!code.includes(preview)||!code.includes(hint))throw Error('Missing locked skill preview '+file)
    code=code.replace(preview,literal('<div class="bf-skill-lock"><fieldset class="bf-skill-preview" disabled>'))
      .replace(hint,literal('</fieldset><div class="bf-skill-reason">'))
    if(file.includes('skill_c4_')){
      const dummy=literal('<input type="button" style="width:47px;margin-right:25px;float:right;" value="⟪016695⟫">')
      if(!code.includes(dummy))throw Error('Missing duplicate unlock button')
      code=code.replace(dummy,'')
    }
  }
  if(file==='include/game/revattr_extra.func.php'){
    // Mina copies an equipped weapon, files a copy in slots 1..5, or
    // transfers the opponent's occupied inventory slots. Move the original
    // instance data in the last case, clone it in the first two.
    const moves=[
      ['"weps").value = R.copy(R.at($.pd, "weps"));',
       'R.put($.pa,"weppara",R.copy(R.at($.pd,"weppara")??""));'],
      ['R.str($.dice2))).value = R.copy(R.at($.pd, "weps"));',
       'R.put($.pa,"itmpara"+$.dice2,R.copy(R.at($.pd,"weppara")??""));'],
      ['R.str($.i))).value = R.copy(R.at($.pd, (R.str("itms") + R.str($.i))));',
       'R.put($.pa,"itmpara"+$.i,R.copy(R.at($.pd,"itmpara"+$.i)??"")); R.put($.pd,"itmpara"+$.i,"");']
    ]
    const lines=code.split('\n')
    for(const [suffix,action]of moves){
      const ids=lines.flatMap((line,i)=>line.endsWith(suffix)?[i]:[])
      if(ids.length!==1)throw Error('Missing Mina transfer '+suffix)
      lines.splice(ids[0]+1,0,lines[ids[0]].match(/^\s*/)[0]+action)
    }
    code=lines.join('\n')
  }
  if(file==='include/game/elementmix.func.php'){
    // The dispatcher resets mode. Use the actual operation selected for
    // this body, after all eligibility and affordability checks pass.
    const action='R.eq($.mode, "element_split")'
    if(code.split(action).length!==2)throw Error('Missing split news condition')
    code=code.replace(action,'R.eq($.emode, "element_split")')
  }
  if(file==='include/game/item.nachster_booster.php'){
    // A solved octahedron remains the same instance. Newly minted items
    // and cleared slots must not inherit the previous occupant's data.
    const empty='$.itme = R.copy(($.itms = 0));'
    const box='$.itmpara = "";'
    const cards='$.itm1 = "⟦i02658⟧";'
    const power='$.itm0 = (R.str($.name) + R.str("⟪021712⟫"));'
    for(const [key,n] of [[empty,25],[box,1],[cards,1],[power,1]])
      if(code.split(key).length!==n+1)throw Error('Missing novelty item assignment '+key)
    const low=code.indexOf('⟪021667⟫')
    const hit=code.indexOf(empty,low)
    if(low<0||hit<low||hit>code.indexOf('⟪021669⟫'))throw Error('Missing low-HP cannon')
    // Finish the failure before rerolling stats or teleporting. Otherwise
    // the second branch overwrites 1 HP with a nonpositive maximum.
    code=(code.slice(0,hit+empty.length)+' return null;'+code.slice(hit+empty.length))
      .replace('⟪021667⟫<br>', '⟪021667⟫<br></span>')
      .replaceAll(empty,empty+' R.put($.data,"itmpara"+$.itmn,"");')
      .replace(box,'R.put($.data,"itmpara0","");')
      .replace(power,power+' R.put($.data,"itmpara0","");')
      .replace(cards,cards+' for(let i=1;i<=6;i++)R.put($.data,"itmpara"+i,"");')
  }
  if(file==='include/game/item.recovery.php'){
    const spent='$.itme = R.copy(($.itms = 0));'
    if(code.split(spent).length!==7)throw Error('Missing recovery stack cleanup')
    code=code.replaceAll(spent,spent+' R.put($.data,"itmpara"+$.itmn,"");')
  }
  if(file==='include/game/item.giftbox.php'){
    // Five fixed fields, then an optional JSON object (possibly including
    // commas) and a trailing separator in BUFFALO's f99 table.
    const marker='  c.declare("item_debug_box"'
    const split=code.indexOf(marker)
    const reward='$.itmsk0 = R.copy($.isk);'
    const fields='c.f.explode(",", R.at($.plist1, $.rand1))'
    if(split<0||code.slice(0,split).split(reward).length!==4||code.slice(split).split(fields).length!==2)
      throw Error('Missing gift parameters')
    code=code.slice(0,split).replaceAll(reward,reward+' $.itmpara0 = "";')+
      code.slice(split).replace(fields,'c.f.explode(",", R.str(R.at($.plist1,$.rand1)).replace(/,\\s*$/,""),6)')
  }
  if(file==='include/game/item.dice.php'){
    // Replacing a whole slot must replace its instance data too. Keep
    // BUFFALO's with-replacement draws from the initial map snapshot.
    const fromMap=/^( +)\$\.itmsk([1-6]) = R\.copy\(R\.at\(\$\.mi, "itmsk"\)\);$/gm
    const fresh=/^( +)\$\.itm0 = "⟦i(?:02648|02649|02650|00154)⟧";$/gm
    if(code.match(fromMap)?.length!==18||code.match(fresh)?.length!==4)throw Error('Missing dice rewards')
    code=code.replace(fromMap,(line,indent,i)=>line+'\n'+indent+'$.itmpara'+i+' = R.copy(R.at($.mi,"itmpara") ?? "");')
      .replace(fresh,(line,indent)=>line+'\n'+indent+'$.itmpara0 = "";')
  }
  if(file==='include/game/item.ammo.php'){
    // The slot arrives as "0" from the menu, or 0 from an assisted pickup.
    // Nocking in-place could otherwise overwrite the item awaiting pickup.
    const manual='c.f.itemuse_ugb(R.slot($, "pdata"), $.itmn);',pending='R.eq(0, $.itmn, true)'
    if(!code.includes(manual)||!code.includes(pending))throw Error('Missing bow slot checks')
    code=code.replace(manual,'c.f.itemuse_ugb(R.slot($,"data"),$.itmn);').replace(pending,'R.int($.itmn)===0')
  }
  if(file==='include/game/item2.func.php'){
    // In BUFFALO skillinfo is out of scope here. Keep the *observed*
    // two-shot rapid-fire limit. The combat hit cap is calculated separately.
    const lines=code.split('\n'),start=lines.findIndex(l=>l.includes('c.declare("itemuse_ugb"'))
    const cap=lines.findIndex((l,i)=>i>start&&l.includes('$.arrowmax ='))
    const swap=lines.findIndex((l,i)=>i>start&&l.includes('c.f.itemget();'))
    if(start<0||cap<start||swap<cap||!lines[cap].includes('$.skillinfo'))throw Error('Missing arrow handling')
    lines[cap]='      $.arrowmax = c.f.in_array("r",$.itmsk_arr)||c.f.in_array("r",$.wepsk_arr)?2:1;'
    lines[swap]='        c.f.itemget(R.slot($,"pdata"));'
    code=lines.join('\n')
  }
  if(file==='include/game/item2.func.php'){
    // A second use on an eliminated target still spends a page and gives
    // the same inconclusive result as a wrong face. Never settle death twice.
    const target=/players WHERE name='" \+ R\.str\(\$\.dnname\) \+ "' AND type = 0/g
    if(code.match(target)?.length!==1)throw Error('Missing live target lookup')
    code=code.replace(target,query=>query+' AND hp > 0')
  }
  // Apply amplifiers before a single ordinary death check. The named
  // scripted deaths retain their own protections, even if they restore HP.
  if(/^(?:gamedata\/ruleset\/[^/]+\/)?include\/game\/event\.func\.php$/.test(file)&&!file.includes('ACBRA_2009')){
    if(!code.includes('c.f.death("event");')||!code.includes('c.f.death("gradius");'))throw Error('Missing event result')
    code=code.replace('c.f.death("event");','if (!c.mapEvent) c.f.death("event");')
      .replace(/c\.f\.death\("(?:gradius|kagari[123])"\);/g,match=>'if (c.mapEvent) c.mapEvent.instant=true; '+match)
  }
  if(file==='include/game/revbattle.calc.php'){
    // calc_clbskill_active_rate did not import the current time. With
    // wall-clock timestamps the caster's two initiative dice never grew.
    const clock='$.wthlastime = (R.num($.now) - R.num(R.at($.gamevars, "wth18stime")));'
    if(code.split(clock).length!==2)throw Error('Missing Orb Shower initiative clock')
    code=code.replace(clock,clock.replace('$.now','c.globals.now'))
  }
  if(file==='include/game/search.func.php'){
    // Orb Shower rolls HP and SP separately. The second value was sent
    // to HP in BUFFALO, contradicting the skill and the player's log.
    const gain='R.modify(R.slot($, "hp"), "+", $.sp_up);'
    if(code.split(gain).length!==2)throw Error('Missing Orb Shower stamina gain')
    code=code.replace(gain,'R.modify(R.slot($, "sp"), "+", $.sp_up);')
    const a=code.indexOf('$.event_hp_before = R.copy($.hp);')
    const b=code.indexOf('if (R.bool($.event_flag)) {',a)
    if(a<0||b<=a||!code.slice(a,b).includes('ruleset_damage_immunity_hook'))throw Error('Missing event boundary')
    code='import {resolveMapEvent} from "../../../engine/map-events.mjs"\n'+code.slice(0,a)+'if (resolveMapEvent(c,$)) {'+
      code.slice(b+'if (R.bool($.event_flag)) {'.length)
  }
  // Match a combat result to its own public last words. The news uses
  // "title|name", while the public broadcast has a localized type prefix.
  // Never guess a match by stripping text or by timestamp alone.
  if(file==='include/state.func.php'){
    const boundary='$.dtype, $.kname, R.at($.pa, "wep_name"), $.lastword);'
    if(code.split(boundary).length!==2)throw Error('Missing public combat announcement')
    code=code.replace(boundary,'$.dtype, $.kname, R.at($.pa, "wep_name"), $.lastword, $.db.insert_id?.() ?? 0);')
  }
  if(file==='include/global.func.php'){
    const columns='newsinfo (`time`,`news`,`a`,`b`,`c`,`d`,`e`)'
    const values='R.str($.e) + "\')"'
    const line=code.split('\n').find(row=>row.includes(columns))
    if(!line||!line.includes(values))throw Error('Missing combat news values')
    code=code.replace(line,line.replace(columns,columns.slice(0,-1)+',`deathcid`)')
      .replace(values,'R.str($.e) + "\'," + R.int(R.value(_args[7]??0)) + ")"'))
  }
  if(file==='include/game/wheelchair_action.func.php'){
    for(const [old,replacement] of [
      ['SELECT time,send,recv FROM ','SELECT time,cid,recv FROM '],
      ['R.str(R.at($.row, "send"))','R.str(R.at($.row, "cid"))'],
      ['SELECT time,news,a,b,c FROM ','SELECT time,news,a,b,c,deathcid FROM '],
      ['R.str($.victim));','R.str(R.at($.row, "deathcid")));']
    ]){
      if(code.split(old).length!==2)throw Error('Public clues: missing '+old)
      code=code.replace(old,replacement)
    }
  }
  if(file==='include/game/wheelchair.func.php'){
    const original=/\$\.details = R\.copy\(\(R\.bool\(c\.f\.function_exists\("mb_substr"\)\).*?;\n\s*\$\.row = .*?⟪024201⟫.*?;/
    if(!original.test(code))throw Error('Missing wheelchair review')
    const note=/R\.modify\(R\.slot\(\$, "log"\), "\.", .*?【.*?\$\.skill.*?htmlspecialchars\(\$\.message,.*?;\n/
    if(!note.test(code))throw Error('Missing assist note')
    code=code.replace(note,()=>`R.modify(R.slot($, "log"), ".", '<span class="lime">'+event("assistNote",{skill:$.skill,text:c.f.htmlspecialchars($.message,c.constant("ENT_QUOTES"),"UTF-8")})+'</span><br>');\n`)
      .replace('<input name=\\"wc_target\\"','<input aria-label=\\"⟪024216⟫\\" name=\\"wc_target\\"')
      .replace('<select name=\\"wc_hunt_kind\\"','<select aria-label=\\"⟪005493⟫\\" name=\\"wc_hunt_kind\\"')
      .replace('<input name=\\"wc_hunt_target\\"','<input aria-label=\\"⟪024224⟫／⟪011574⟫\\" name=\\"wc_hunt_target\\"')
    code='import {clipReview} from "../../../engine/excerpt.mjs"\nimport {event} from "../../../engine/events.mjs"\n'+code
      .replace(original,()=>[
        '$.details = clipReview($.details);',
        '    $.row = event("reviewStep",{time:c.f.date("H:i:s",$.now),changes:c.f.implode(event("list"),$.delta)||"⟪024201⟫",excerpt:$.details});'
      ].join('\n'))
      .replace('c.f.implode("、", c.f.wheelchair_plan_names','c.f.implode(event("list"), c.f.wheelchair_plan_names')
  }
  if(file==='include/game/club21.func.php'){
    // A previous tab can point at a slot whose contents have changed.
    // Revalidate the action when applying it, before moving any attributes.
    const load='R.extract($, $.data, c.constant("EXTR_REFS"));'
    const sections=code.split(load)
    if(sections.length!==3)throw Error('Missing Code Fragment checks')
    const invalid=' { R.modify(R.slot($,"log"),".","⟪019237⟫<br>"); $.mode="command"; return null; }'
    code=sections[0]+load+sections[1]
      .replace('$.tmp_trait = ',()=>'if(!["itm","itme","itms","itmsk"].includes($.which))'+invalid+'\n      $.tmp_trait = ')+
      load+'\n      if($.data["itmk"+$.item_position]!=="🥚"||!R.bool($.data["itms"+$.item_position]))'+invalid+sections[2]
    if(!code.includes('includes($.which)'))throw Error('Missing extract field')
    // An attribute such as 🧰 or 🍎 occupies one slot. Deduplicating its
    // individual UTF-8 bytes would corrupt both attributes and the save.
    const unique='c.f.implode(c.f.array_unique(c.f.str_split($.itmskc2)))'
    if(!code.includes(unique))throw Error('Missing equipment trait merge')
    code=code.replace(unique,'[...new Set(R.str($.itmskc2))].join("")')
  }
  if(file==='include/game/item2.func.php'){
    let n=0
    code=code.replace(/R\.modify\(R\.slot\(\$, "log"\), "\.", \(R\.str\(\$\.rn0\) \+ "⟪022544⟫.*?;\n/g,line=>{
      unbindHint(line)
      n++
      return 'R.modify(R.slot($, "log"), ".", renameResult(c,$,'+line.includes('⟪025704⟫')+'));\n'
    })
    if(n!==2)throw Error('Missing rename branches')
    code='import {renameResult} from "../../../engine/nametags.mjs"\n'+code
  }
  if(file==='game.php'||file==='command.php'){
    const screen=file==='game.php'
    const marker=screen?'c.include(c.f.template("game"), $, false, false);':'$.jgamedata = R.copy(c.f.compatible_json_encode($.gamedata));'
    const fn=screen?'preparePlayDraft':'updatePlayDraft'
    if(code.split(marker).length!==(screen?2:3))throw Error('Missing layout switch '+file)
    const offset=code.lastIndexOf(marker)
    code='import {'+fn+'} from "../engine/play-draft.mjs"\n'+code.slice(0,offset)+fn+'(c,$);\n  '+code.slice(offset)
  }
  if(/^gamedata\/templates\/1_sp_(?:add|consume)_trait\.tpl\.php$/.test(file)){
    // Earlier forms had three successful controls all called "choice".
    // Keep exactly one value for each input, plus an explicit safe return.
    let fields=0
    code=code.replace(/<input type=\\"hidden\\" id=\\"choice2?\\" name=\\"choice\\" value=\\"menu\\" \/>\\n/g,'')
      .replace(/<select name=\\"(choice2?)\\" onclick=sl\('choice2?'\); href=\\"javascript:void\(0\);\\"/g,(_,name)=>{
        fields++
        const label=file.includes('_consume_')?'017007':name==='choice'?'015436':'015438'
        return '<select data-code-slot data-power=\\"⟪007408⟫\\" data-uses=\\"⟪007659⟫\\" id=\\"'+name+'\\" name=\\"'+name+'\\" aria-label=\\"⟪'+label+'⟫\\"'
      })
    const cancel='<input type="button" class="cmdbutton" data-fragment-return value="⟪016656⟫" onclick="this.form.elements.command.value=\'menu\';postCmd(\'gamecmd\',\'command.php\');this.disabled=true;">'
    if(fields!==(file.includes('_consume_')?1:2)||code.includes('id=\\"choice\\" name=\\"choice\\" value=\\"menu'))throw Error('Missing fragment select '+file)
    code=code.replace('  return 1;',()=> '  c.emit('+JSON.stringify(' '+cancel)+');\n  return 1;')
  }
  if(file==='gamedata/templates/1_game.tpl.php'){
    // Keep the live count replaceable in place. Put the unit in the label,
    // so the browser never needs to infer a plural after an AJAX update.
    const suffix='</span>⟪008716⟫</span>】'
    if(!code.includes(suffix)||!code.includes('⟪013156⟫'))throw Error('Missing survivors counter')
    unbindHint('⟪008716⟫')
    code=code.replace(suffix,'</span></span>】')
  }
  if(file==='gamedata/templates/1_command.tpl.php'||file==='gamedata/templates/1_battle_rev.tpl.php'){
    // Retribution, Dream values and die rolls shared the census DOM id.
    const fields=file.includes('command')?['rp','randver1','randver2','randver3','diceRolled','traitorRoll']:['rp']
    let index=0
    code=code.replaceAll('id=\\"anum\\"',()=>'data-roll=\\"'+fields[index++]+'\\"')
    if(index!==fields.length)throw Error('Unexpected live marker in '+file)
  }
  if(file==='gamedata/templates/1_skill_mercpage.tpl.php'){
    const start=code.indexOf('  c.emit(')
    if(start<0)throw Error('Missing mercenary view '+file)
    unbindHint(code.slice(start))
    return 'import {mercenaryPanel} from "../../../engine/mercenaries.mjs"\n'+code.slice(0,start)+'  c.emit(mercenaryPanel(c,$));\n  return 1;\n}\n'
  }
  if(/^gamedata\/templates\/(?:[123]_(?:profile|index)|1_news)\.tpl\.php$/.test(file)){
    if(!file.endsWith('3_profile.tpl.php')){
      const start=code.indexOf('c.emit($.month);')
      const last='c.emit($.min);'
      const end=code.indexOf(last,start)+last.length
      if(start<0||end<=start||!code.slice(start,end).includes('⟪003246⟫'))throw Error('Missing date '+file)
      unbindHint(code.slice(start,end))
      code=code.slice(0,start)+'c.emit(arenaDate($));'+code.slice(end)
      code='import {arenaDate} from "../../../engine/time.mjs"\n'+code
    }
    if(file.endsWith('_profile.tpl.php')){
      const start=code.indexOf('c.emit(R.at($.sexinfo, $.gd));')
      const end=code.indexOf('⟪000055⟫',start)
      if(start<0||end<=start)throw Error('Missing player number '+file)
      unbindHint('⟪000055⟫')
      code=code.slice(0,start)+'c.emit(event("arenaNumber",{sex:R.str(R.at($.sexinfo,$.gd)),n:R.str($.sNo)}));\n  c.emit("'+code.slice(end+'⟪000055⟫'.length)
      if(file.endsWith('2_profile.tpl.php')||file.endsWith('3_profile.tpl.php')){
        const mobile=file.endsWith('3_profile.tpl.php')
        const a=code.indexOf(mobile?'c.emit(" · ⟪007132⟫ ':'c.emit(" · No.")',start)
        const tail=mobile?'⟪017518⟫':'c.emit($.gamenum);'
        const b=code.indexOf(tail,a)+tail.length
        if(a<0||b<=a)throw Error('Missing round number '+file)
        unbindHint(code.slice(a,b))
        code=code.slice(0,a)+'c.emit(" · ",event("hallRound",{round:R.str($.gamenum)}));'+(mobile?'\n  c.emit("':'')+code.slice(b)
      }
      code='import {event} from "../../../engine/events.mjs"\n'+code
    }
  }
  if(/^gamedata\/templates\/1_end(?:ing_story)?\.tpl\.php$/.test(file)){
    // Only the original seventh ending contains the two decorated passages.
    // Other routes still load this script, including alternate endings for mode 7.
    for(const [letter,count] of [['j',16],['p',17]]){
      const loop='for (i=1;i<='+count+';i++){'
      if(!code.includes(loop))throw Error('Missing ending decoration '+file)
      code=code.replace(loop,'for (var i=1;i<='+count+';i++){if(!document.getElementById(\\"'+letter+'\\"+i))continue;')
    }
  }
  if(/^gamedata\/templates\/1_(?:opening|ending)\.tpl\.php$/.test(file)){
    // Preserve the template's actual actions (including postCmd), while
    // allowing keyboard focus and the browser's native activation behavior.
    let controls=0
    code=code.replace(/<div class=\\"glow_buttons h25 w125\\" id=\\"shooting_(?:previous|next|ending)\\".*?<\/div>/g,tag=>{
      controls++
      return tag.replace('<div ','<button type=\\"button\\" ').replace('</div>','</button>')
    })
    if(controls!==3)throw Error('Missing story controls '+file)
    code=code.replace('id=\\"shootings_container\\"','id=\\"shootings_container\\" tabindex=\\"0\\"')
  }
  if(file==='gamedata/templates/1_fcg_skillpanel.tpl.php'){
    const swap=(from,to,replacement)=>{
      const start=code.indexOf(from),end=code.indexOf(to,start)
      if(start<0||end<=start||start!==code.lastIndexOf(from))throw Error('Missing pouch panel '+from)
      unbindHint(code.slice(start,end))
      code=code.slice(0,start)+replacement+code.slice(end)
    }
    swap('⟪013071⟫','</small>',
      '"); c.emit(event("pouchPanel",{used:$.rd_pouch_cnt,cap:$.rd_cap})); c.emit("</b><br><small>"); c.emit(event("pouchDirections")); c.emit("')
    swap('⟪013075⟫','\\n<input type=',
      ' "); c.emit(event("pouchStats",{effect:$.rd_pitem.itme,uses:$.rd_pitem.itms})); c.emit("')
    swap('⟪013077⟫','\\" onclick=',
      '"); c.emit(event("pouchStore",{slot:$.rd_si,item:c.f.htmlspecialchars(R.str($.rd_cand.itm),c.constant("ENT_QUOTES"),"UTF-8")})); c.emit("')
    code='import {event} from "../../../engine/events.mjs"\n'+code
  }
  if(file==='gamedata/templates/1_rest.tpl.php'){
    const state='c.emit(R.at($.restinfo, $.state));'
    const running=' ⟪016632⟫',exit='⟪000046⟫'
    if(code.split(state).length!==3||!code.includes(running)||!code.includes(exit))throw Error('Missing rest controls')
    unbindHint(running+exit)
    const say=keys=>'c.emit(event(['+keys.map(JSON.stringify).join(',')+'][R.int($.state)-1]??"restRecovering"));'
    code=code.replace(state,say(['restSleeping','restTreating','restRecovering']))
      .replace(running,'').replace(state,say(['restMoreSleep','restMoreCare','restMoreRecovery']))
      .replace(exit,'"); c.emit(event("restExit")); c.emit("')
    code='import {event} from "../../../engine/events.mjs"\n'+code
  }
  if(file==='gamedata/templates/2_rest.tpl.php'){
    const heading='Recovery Mode / ⟪017608⟫'
    if(!code.includes(heading))throw Error('Missing rest window heading')
    unbindHint(heading)
    code='import {event} from "../../../engine/events.mjs"\n'+code.replace(heading,'"); c.emit(event("restWindow")); c.emit("')
  }
  if(file==='gamedata/templates/1_raid_status.tpl.php'){
    const alert='event($.rd_rem===1?"raidAlarmLast":"raidAlarm",{place:$.rd_loc,remaining:\'<strong class="yellow">\'+$.rd_rem+"</strong>"})'
    for(const [key,text] of [['016611',alert],['016615','event("raidNear",{place:$.rd_loc})']]){
      const a=code.indexOf('⟪'+key+'⟫'),b=code.indexOf('</span>',a)
      if(a<0||b<a)throw Error('Missing raid warning '+key)
      unbindHint(code.slice(a,b))
      code=code.slice(0,a)+'");\n      c.emit('+text+');\n      c.emit("'+code.slice(b)
    }
    code='import {event} from "../../../engine/events.mjs"\n'+code
  }
  if(file==='gamedata/templates/1_dialogue.tpl.php'){
    // These LAIKA messages use the dialogue lock without choices or
    // custom finishes. Supply a final button after the choice and custom
    // ending paths. The original does not expose a means to leave them.
    const spot='c.emit(R.at($.dialogue_end, $.dialogue_id));\n        c.emit("    \\n");'
    if(!code.includes(spot))throw Error('Missing opening dialogue end')
    code=code.replace(spot,spot+
      '\n      } else if (R.bool(R.lookup($.clbpara,"noskip_dialogue")) && ["laika_intro","laika_pc_warning","laika_cog_start"].includes($.dialogue_id)) {'+
      '\n        c.emit(`<button type="button" class="cmdbutton" data-finish-opening>`,$.dialogue_id==="laika_intro"?"⟪016430⟫":"⟪008569⟫","</button>");')
  }
  // Page refresh and post-skill menu redraws are not new encounters.
  // Keep the post-combat pacorpse entry intact: that can be a new body.
  if(file==='command.php'){
    const view='c.f.findcorpse(R.slot($, "edata"));'
    const parts=code.split(view)
    if(parts.length!==4)throw Error('Missing corpse view '+file)
    code=parts.map((part,i)=>!i?part:(i===3?view:'c.f.findcorpse(R.slot($,"edata"),true);')+part).join('')
  }
  if(file==='command.php'){
    // The appraisal credit belongs to the find in hand. Declining,
    // dismantling or consuming it must not subsidize a later purchase.
    const savePlayer='c.f.race_ai_sync_master(R.slot($, "pdata"));'
    if(code.split(savePlayer).length!==2)throw Error('Missing hand resolution')
    code=code.replace(savePlayer,
      'if (!R.bool($.pdata.itm0) || !R.bool($.pdata.itms0)) R.remove($.clbpara,"raid_ground_find");\n        '+savePlayer)
    // Do not turn a response to a pending Laika offer into an attack or a
    // fresh field action. Keep the validation in ruleset_command_prepare_hook.
    const holding=code.split('\n').find(l=>l.includes('R.list(["itemget", "itm0", "dropitm0", "split_itm"])'))
    const start='$.ruleset_command_blocked = false;'
    const finish='$.just_made_choice = '
    const conditions=code.split('\n').filter(l=>l.includes('R.list(["chase", "pchase", "dfight", "cover"]))')&&
      l.includes('R.eq($.mode, "revcombat", true)')&&!l.includes('function_exists')&&l.trim().startsWith('if ('))
    const release=code.split('\n').find(l=>l.includes('!R.eq($.mode, "corpse", true)')&&l.includes('!R.eq($.mode, "senditem", true)'))
    if(!holding||!release||conditions.length!==2||!code.includes(start)||!code.includes(finish))throw Error('Missing Laika dialogue boundaries')
    const passive=code.split('\n').find(l=>l.trim().startsWith('if (')&&l.includes('R.eq($.action, "pacorpse")')&&l.includes('R.cmp($.gamestate, 40)'))
    if(!passive)throw Error('Missing passive loot preview')
    // A kill levy deliberately releases an ordinary corpse. Other players
    // can reach the remains while payment and a new search are pending.
    const lines=new Set([holding,passive,...conditions])
    code='import {laikaChoice,resumeAfterChoice} from "../engine/encounter.mjs"\n'+code.split('\n')
      .map(line=>line===release?line.replace('if (','if ((!$.isLaikaChoice || ($.action==="corpse" && $.clbpara.laika.pending?.type==="tax")) && '):
        lines.has(line)?line.replace('if (','if (!$.isLaikaChoice && '):line).join('\n')
      .replace(start,()=> '$.isLaikaChoice = laikaChoice($);\n        '+start)
      .replace(finish,()=> 'if ($.isLaikaChoice) resumeAfterChoice(c,$);\n        '+finish)
    // A non-choice warning may coincide with a pickup or encounter. This
    // acknowledgement is not an action. Preserve the existing transient
    // menu just as skip_dialogue does, but never skip a pending decision.
    const before='        if (R.bool(R.eq($.command, "skip_dialogue", true))) {'
    if(!code.includes(before))throw Error('Missing dialogue dispatch')
    code=code.replace(before,[
      // A stale final-page click must not silently decline a locked choice.
      // Let the existing blocked-action path request the same dialog again.
      '        if (R.str($.command).startsWith("end_dialogue") && R.bool(R.lookup($.clbpara,"noskip_dialogue")) &&',
      '            R.bool(R.lookup($.dialogue_branch,R.lookup($.clbpara,"dialogue",true),true))) $.command="menu";',
      '        if ($.command==="end_dialogue" && R.bool(R.lookup($.clbpara,"noskip_dialogue")) && (R.bool($.itms0)||R.bool($.action))) {',
      '          const id=R.lookup($.clbpara,"dialogue");',
      '          const pending=R.lookup(R.lookup(R.lookup($.clbpara,"laika",true),"pending",true),"type",true);',
      '          if (!R.bool(pending) && (id==="laika_pc_warning"||id==="laika_cog_start") && R.lookup($.dialogue_branch,id)==null) {',
      '            R.modify(R.slot($,"log"),".",R.lookup($.dialogue_log,id,true)??"");',
      '            R.remove($.clbpara,"dialogue"); R.remove($.clbpara,"noskip_dialogue");',
      '            $.dialogue_skipped=true; _jump="ruleset_command_finished"; continue _flow;',
      '          }',
      '        }',before
    ].join('\n'))
  }
  if(file==='gamedata/ruleset/FLASH/include/flash.combat.php'){
    // discover() checks the DB row before the full character load. The
    // mode-specific encounters already pass an object. Accept both here.
    const role='return (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash_npc", true), "role", true) ?? "");'
    if(code.split(role).length!==2)throw Error('Missing FLASH role filter')
    code=code.replace(role,`const raw=$.p?.clbpara;
    const state=typeof raw==="string" ? c.f.json_decode(raw,true) : raw;
    return state?.flash_npc?.role ?? "";`)
  }
  if(file==='gamedata/ruleset/FLASH/include/flash.state.php'){
    // Both the special-item roll and natural button death pass state 30.
    // The localised cause is a message token, never an item label.
    const clause='!R.eq(c.objects.position($.reason, "button"), false, true)'
    if(!code.includes(clause))throw Error('Missing FLASH button report')
    code=code.replace(clause,'$.state===30 || c.objects.has($.reason,"button")')
    // The existing collection path already restores lost skills and the
    // maximum of each numeric parameter. Also offer it for a skill-only
    // loss. A class skill already reinstated at the same level costs nothing.
    const loss='if (R.bool($.has_loss)) {'
    if(!code.includes(loss))throw Error('Missing FLASH loss check')
    code=code.replace(loss,`if ($.has_loss || R.vals($.lost.skill).some(sk=>{
      if(!c.globals.cskills?.[sk])return false
      const now=$.p.clbpara
      if(!R.vals(now.skill).includes(sk))return true
      const prior=$.lost.skillpara?.[sk]
      return R.keys(prior).some(k=>c.f.is_numeric(prior[k])&&R.num(prior[k])>R.num(now.skillpara?.[sk]?.[k]))
    })) {`)
  }
  if(file==='gamedata/templates/1_flash.tpl.php'){
    const band='width=\\"720\\"'
    if(!code.includes(band))throw Error('Missing FLASH frame')
    code=code.replace(band,'class=\\"flash-sheet\\"')
  }
  if(/^gamedata\/templates\/[123]_vn_postitem\.tpl\.php$/.test(file)){
    const end='c.emit("    </datalist>'
    if(!code.includes(end))throw Error('Missing ingredient list')
    const button='onClick=\\"$(\'vnmode\').value=\'postmode\';postCmd(\'vn_postitem\',\'vn_postitem.php\');disabled=true;setTimeout(function(){disabled=false;},1000);\\"'
    if(!code.includes(button))throw Error('Missing recipe submit control')
    code='import {submittedOptions,ingredientField,ingredientOption} from "../../../engine/recipes.mjs"\n'+code
      .replace(end,'c.emit(submittedOptions(c));\n    '+end)
      .replace(button,'data-publish')
      .replace('c.emit($.in);','c.emit(ingredientOption(c,$.in));')
      .replace(/c\.emit\(R\.at\(\$\.carr, "(stf[0-4])"\)\);/g,'c.emit(ingredientField(c,$.carr.$1));')
      .replace('name=\\"vrname\\" list=\\"vsnamelist\\"','name=\\"vrname\\" placeholder=\\"⟦i02695⟧\\"')
      .replace('c.emit(R.at($.carr, "itm"));','if($.self_edit_flag)c.emit(c.f.htmlspecialchars($.carr.itm,3));')
  }
  if(file==='gamedata/templates/1_vn_records.tpl.php'){
    code=code.replace(' onsubmit=\\"vn_postitem.php\\"','')
  }
  if(file==='include/vnworld/vnmix.func.php'){
    // The upstream denial was a discarded string literal. Keep its text
    // and make the non-author branch return it to both editors.
    const msg='"<span class=\\"red\\">⟪024765⟫<br>";'
    if(!code.includes(msg))throw Error('Missing author guard')
    code=code.replace(msg,'return '+msg)
      .replace('!R.eq($.name, R.at($.varr, "creator"))','R.str($.name)!==R.str($.varr.creator)')
  }
  if(file==='vn_postitem.php'){
    code=code.replace('c.f.gexit($.flag, "/vn_postitem.php", 36);','c.f.gexit($.carr, "/vn_postitem.php", 36);')
  }
  if(file==='include/roommng.func.php'){
    const header='game (gamenum,groomid,groomownid,gamestate,starttime,gruleset)'
    const end='R.str($.ruleset_sql) + ")"'
    if(!code.includes(header)||code.split(end).length!==2)throw Error('Missing room allocation')
    code=code.replace(header,header.slice(0,-1)+',roominstance)')
      .replace(end,'R.str($.ruleset_sql) + ",\'" + c.f.bin2hex(c.f.random_bytes(16)) + "\')"')
  }
  if(file==='include/fcg/social.php'){
    // Temporary-card mirrors validate exactly the room key used when saved.
    const scope='SELECT m.data,g.groomid,g.gamenum,g.starttime,g.gruleset FROM '
    if(!code.includes(scope))throw Error('Missing borrowed mirror lookup')
    code=code.replace(scope,scope.replace(' FROM ',',g.roominstance FROM '))
    const start=code.indexOf('c.declare("fcg_room_key"')
    const body=code.indexOf('    return (R.str(',start)
    const stop=code.indexOf('\n',body)
    if(start<0||body<0||!code.slice(body,stop).includes('"starttime"'))throw Error('Missing table identity')
    code=code.slice(0,body)+code.slice(body,stop-1)+' + ($.room?.roominstance?":"+$.room.roominstance:"");'+code.slice(stop)
  }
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
      .replace('><a ")) + R.str((R.bool($.sstyle)', '><a href=\\"#itemmix_tips\\" ")) + R.str((R.bool($.sstyle)')
      .replace("postCmd('maincmd','command.php');", "postCmd('maincmd','command.php');return false;")
    if(!code.includes('#itemmix_tips'))throw Error('Missing focusable recipe link')
  }
  if(file==='gamedata/templates/1_itemmix_result.tpl.php'){
    const start=code.indexOf('  c.emit("<input ')
    const end=code.lastIndexOf('  return 1;')
    if(start<0||end<=start||!code.includes('itemselect'))throw Error('Missing recipe alternatives')
    unbindHint(code.slice(start,end))
    code='import {showMixChoice} from "../../../engine/mix-choice.mjs"\n'+code.slice(0,start)+
      '  c.emit(showMixChoice(c,$));\n'+code.slice(end)
  }
  if(file==='include/game/itemmix.func.php'){
    const options='$.mix_res = R.copy(c.f.itemmix_get_result($.mlist, R.slot($, "data")));'
    if(!code.includes(options))throw Error('Missing crafting result lookup')
    code='import {checkMixChoice} from "../../../engine/mix-choice.mjs"\n'+code.replace(options,options+
      '\n      if(!checkMixChoice(c,$)){ $.log=R.str($.log)+"⟪010055⟫<br>"; $.mode="itemmix"; $.itemcmd="itemmix"; return null; }')
    const material='return c.objects.material($.n);'
    if(!code.includes(material))throw Error('Missing recipe ingredient handler')
    code='import {currentProduct} from "../../../engine/recipes.mjs"\n'+code.replace(material,'return currentProduct(c,c.objects.material($.n));')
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
      // The first Nouveau frame omitted the assist controls. All other
      // skins and later command responses have them inside gamecmd.
      const cmd=/<div id=\\"cmd\\">(?:\\n|\s)*"\);/
      if(!cmd.test(code)||code.includes('c.emit($.wheelchair_panel)'))throw Error('Missing Nouveau command boundary')
      code=code.replace(cmd,line=>line+'\n  c.emit($.wheelchair_panel);')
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
    // Infinite uses are a marker, never a stack count. Multiplying the
    // marker in itembuy consumed cash and stock for an unusable item.
    const quantity='$.itms0 = (R.num(R.at($.iteminfo, "itms")) * R.num($.bnum));'
    const single=code.split('\n').find(line=>line.includes('R.at($.iteminfo, "itmk")')&&line.includes('R.cmp($.bnum, 1)'))
    if(!single||!code.includes(quantity))throw Error('Missing shop quantity validation')
    const infinite='R.at($.iteminfo, "itms") === (c.globals.nosta ?? "∞")'
    code=code.replace(single,()=>single.replace('else if (','else if (($.bnum>1 && '+infinite+') || '))
      .replace(quantity,()=> '$.itms0 = '+infinite+' ? R.at($.iteminfo, "itms") : '+quantity.slice('$.itms0 = '.length))
    const parts=code.split('\n')
    // A client may put a found item straight into a free slot with
    // itemadd. Only that successful path bypasses the normal itemget
    // award. Use the same one-shot source flag, never credit a swap,
    // purchase, discarded item or corpse find with a previous marker.
    const clear='R.remove($.clbpara, "c24_pickup");'
    const resets=parts.flatMap((line,index)=>line.trim()===clear?[index]:[])
    if(resets.length!==4||!parts[resets[1]-1].includes('⟪022677⟫'))throw Error('Missing item source changes')
    for(const [i,index] of resets.entries()){
      const indent=parts[index].match(/^\s*/)[0]
      parts[index]+='\n'+indent+(i===1?
        'if ($.clbpara?.raid_ground_find) { R.remove($.clbpara,"raid_ground_find"); if (c.f.function_exists("raid_skill_on_ground_pickup")) c.f.raid_skill_on_ground_pickup(R.slot($,"data")); }':
        'R.remove($.clbpara,"raid_ground_find");')
    }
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
  if(file==='include/game/elevator.func.php'){
    // A call during the five seconds after this stop has closed cannot
    // board on this opening. If another trip is already waiting it will
    // open here before departure. Otherwise register a fresh stop.
    const head=code.indexOf('c.declare("elevator_request",')
    const same='if (R.bool(R.eq(R.at($.r, "floor"), $.floor, true))) {'
    const match=code.indexOf(same,head)
    if(head<0||match<head||!code.slice(head,match).includes('R.at($.e, "route")')||
      code.slice(head,match).includes('R.at($.e, "reqs")'))throw Error('Missing committed elevator stop')
    code=code.slice(0,match)+'if ($.r.floor===$.floor && !($.via==="call" && $.e.state==="closing" && $.e.floor===$.floor && !R.bool($.e.reqs))) {'+code.slice(match+same.length)
  }
  if(file.endsWith('ELEVATOR/include/ruleset.func.php')){
    // The ordinary death screen deliberately disables its joke button.
    // These two lift states promise a journal, so use the existing controls slot.
    const action='"button", "⟪008819⟫"'
    if(code.split(action).length!==3)throw Error('Missing lift result controls')
    const link='<a class="bf-lift-journal" href="end.php">⟪008819⟫</a>'
    code=code.replaceAll(action,action+',"controls",'+JSON.stringify(link))
  }
  if(file.endsWith('ELEVATOR/include/elevator.actions.php')){
    // A missing form value must not silently spend a gift on choice zero.
    const call='c.f.elevator_choose_endless_skill(R.slot($, "p"), R.int($.arg), $.token, $.e);'
    if(!code.includes(call))throw Error('Missing endless gift action')
    code=code.replace(call,call.replace('R.int($.arg)','/^(?:0|[1-9][0-9]*)$/.test($.arg)?R.int($.arg):-1'))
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
    const end=parts.findIndex(line=>line.includes('id=\\"el-help\\"'))+1
    if(!end||!parts[end]?.includes('return (R.str($.html)'))throw Error('Missing lift panel end')
    parts.splice(end,0,'      $.html = liftControls($.html, $.e, $.s, $.floor);')
    code='import {liftControls} from "../../../../../engine/lift.mjs"\nimport {event} from "../../../../../engine/events.mjs"\n'+parts.join('\n')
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
    // The source tests supply their own small fake DB. Keep that path, and
    // keep the original location, scoring and material predicates in both.
    const allItems=`$.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE itms<>'0'"))`
    if(code.split(allItems).length!==3)throw Error('Missing raid material scans')
    code=code.replaceAll(allItems,'(typeof $.db.mapMaterial==="function"?$.db.mapMaterial($.tablepre,$.material):'+allItems+')')
    const where=code.indexOf('          $.deploy_name = R.copy(')
    const a=code.indexOf('\n',where),b=code.indexOf('          $.slot = R.copy(c.f.raid_find_part_slot(',a)
    const button='"label", (R.str("⟪010857⟫") + R.str(R.at($.part, "name"))),'
    const join='c.f.implode("；", $.part_lines)'
    if(where<0||a<0||b<=a||!code.includes(join)||!code.includes(button))throw Error('Missing raid part boundaries')
    unbindHint(code.slice(a,b)+button)
    code=code.slice(0,a)+'\n          R.child(R.slot($,"part_lines")).value=raidPart(c.f,$.part,$.deploy_name);\n'+code.slice(b)
    code=code.replace(button,'"label", event("deploy",{part:R.str($.part.name)}),').replace(join,'c.f.implode(event("separator"), $.part_lines)')
    const lines=[
      ['⟪010780⟫','c.f.raid_routes_log(event("raidBank",{item:$.entry.name,points:$.score}),"lime");'],
      ['⟪010784⟫','c.f.raid_routes_log(event("raidExtracted",{score:$.final_score}),"lime");'],
      ['⟪010801⟫','c.f.raid_routes_log(event("raidConverted",{item:$.item.itm,points:$.value}),"lime");'],
      ['⟪010803⟫','c.f.raid_routes_log(event("raidDelivered",{list:c.f.implode(event("list"),$.part_coords)}),"evergreen");'],
      ['⟪010806⟫','c.f.raid_routes_log(raidReturn($.part.name,$.reason,c.f.raid_routes_location_name($.pickup)),"cyan");'],
      ['⟪010812⟫','c.f.raid_routes_log(event("raidWhere",{part:$.part.name,place:c.f.raid_routes_location_name($.part.deploy)}),"red");'],
      ['⟪010814⟫','c.f.raid_routes_log(event("raidLocked",{part:$.part.name}),"lime");'],
      ['⟪010815⟫','c.f.raid_routes_log(event("raidAnchorOne",{place:$.deploy_loc_name,total:$.total_parts}),"cyan");'],
      ['⟪010818⟫','$.rem_hint=c.f.is_array($.remaining_part)?event("raidLastSite",{part:$.remaining_part.name,place:c.f.raid_routes_location_name($.remaining_part.deploy)}):"";'],
      ['⟪010820⟫','c.f.raid_routes_log(event("raidAnchorTwo",{count:$.deployed_count,total:$.total_parts,hint:$.rem_hint}),"evergreen");'],
      ['⟪010825⟫','c.f.systemputchat($.now,"raid_part_deploy",event("raidAnchorNotice",{part:$.part.name,place:$.deploy_loc_name,count:$.deployed_count,total:$.total_parts}));'],
      ['⟪010826⟫','c.f.raid_routes_log(event("raidWarpBack",{place:c.f.raid_routes_location_name($.return_pls)}),"cyan");'],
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
    code=code.replace(/^ *\$\.coord_summary = .*$/m,'')
    code=code.replaceAll('c.f.implode("、", $.','c.f.implode(event("list"), $.')
    code='import {raidPart,raidReturn} from "../../../../../engine/raid.mjs"\nimport {event} from "../../../../../engine/events.mjs"\n'+code
  }
  if(file==='gamedata/ruleset/LAIKAADVENT/include/ruleset.func.php'){
    const end='$.did_action = !R.bool(!R.bool(R.lookup($.state, "action_in_progress")));'
    const inventory='$.npc_update = R.copy(c.f.array_merge($.npc_update, R.at($.rollback, "npc_inventory")));'
    const update='$.db.array_update((R.str($.tablepre) + "players"), $.npc_update,'
    for(const point of [end,inventory,update])if(code.split(point).length!==2)throw Error('Missing Laika death boundary')
    code='import {recordDeathChanges,restoreDeathChanges,priorStacks,recordStacks,undoPickup} from "../../../../../engine/levy.mjs"\n'+code
      .replace(end,'recordDeathChanges(c,$.state);\n      '+end)
      .replace(inventory,'$.npc_update = restoreDeathChanges(c,$.rollback,$.npc_update);')
      .replace(update,'if ($.npc_update) '+update)
    const counts='R.child(R.slot($, "state"), "important_items_before").value = R.copy(c.f.laika_collect_important_item_counts($.data));'
    const direct='"before_count", R.copy(c.f.laika_count_inventory_item($.data, $.item_name)),'
    const queued='"before_count", R.add($.before, $.already_queued),'
    const gain='"kind", "item", "item_name", R.copy(R.at($.candidate, "name")),'
    const rollback='c.f.laika_remove_inventory_item(R.slot($, "data"), R.at($.rollback, "item_name"), c.f.intval(R.at($.rollback, "amount")));'
    for(const point of [counts,direct,queued,gain,rollback])if(code.split(point).length!==2)throw Error('Missing Laika item boundary '+point)
    code=code.replace(counts,counts+'\n      recordStacks($.data,$.state.important_items_before);')
      .replace(direct,direct+'\n        "prior", priorStacks($.data,$.item_name),')
      .replace(queued,queued+' "prior", R.copy($.before_counts?._stacks?.[$.item_name] ?? null),')
      .replace(gain,gain+' "prior", R.copy($.candidate.prior ?? null),')
      .replace(rollback,'undoPickup(c,R.slot($,"data"),$.rollback);')
    // The command epilogue also runs on rejected commands. Only the single
    // displayed refusal index can roll back progress and count as refusal.
    const refuse='$.refuse_idx = R.copy(c.f.count($.demands));'
    if(code.split(refuse).length!==2)throw Error('Missing Laika tax choices')
    code=code.replace(refuse,refuse+'\n      if (!Number.isSafeInteger($.choice)||$.choice<0||$.choice>$.refuse_idx) return false;')
    // The activation request has fresh gear scenes in memory. Teammates
    // and players returning after a reload only have the persistent state.
    // Rebuild these pages for them as well, without advancing any counters.
    const guard='if (R.bool(!R.bool(c.f.laika_has_pending_event($.data)))) {\n        return false;\n      }\n      $.changed = R.copy(c.f.laika_install_dynamic_dialogue'
    if(code.split(guard).length!==2)throw Error('Missing Laika page reload guard')
    code=code.replace(guard,guard.replace('return false;',[
      'const meta=$.data?.clbpara;',
      'if (R.bool(meta?.laika?.cog?.active) && ["laika_cog_start","thiphase"].includes(meta.dialogue)) {',
      '  c.f.laika_install_dynamic_dialogue(R.slot($,"data"));',
      '}',
      'return false;'
    ].join('\n        ')))
    const a=code.indexOf('          $.last_page = R.copy(c.f.end(R.at($.dialogues, "thiphase")));')
    const b=code.indexOf('\n        }\n      }\n      return $.blessing_state_changed;',a)
    if(a<0||b<=a||!code.slice(a,b).includes('$.cog_pages'))throw Error('Missing Laika chapter boundary')
    code=code.slice(0,a)+'          c.attachGearPages(R.at($.dialogues,"thiphase"),$.cog_pages);'+code.slice(b)
  }
  if(file==='include/global.func.php'){
    const end='      if (R.bool(!R.bool(!R.bool($.info_tp)))) {\n        $.escaped_tp ='
    if(code.split(end).length!==2)throw Error('Missing name tooltip boundary')
    const init='      R.alias(R.slot($, "tps_ik"), R.slot(c.globals, "tps_ik"));'
    const marker=code.indexOf(init,code.indexOf('function rule_parse_kinfo_desc'))
    if(marker<0)throw Error('Missing category caption')
    code='import {event} from "../../engine/events.mjs"\n'+code.slice(0,marker)+'      if ($.info==="ticket") return event("ticketKind");\n'+code.slice(marker)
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
    // A worker restart loses the PNG cache, not the player's layout. Render
    // on demand on the image route. A revision only tracks a real change.
    const dirty='$.layout_dirty = (R.bool($.is_first_init) || R.bool(!R.bool(c.f.is_file(c.f.build_city_cache_file($.uid)))));'
    const paint='c.f.build_render_city_png($.state, $.uid, true);'
    if(!code.includes(dirty)||code.split(paint).length!==2)throw Error('Missing city cache invalidation')
    code=code.replace(dirty,'$.layout_dirty = $.is_first_init;').replace(paint,'c.f.unlink(c.f.build_city_cache_file($.uid));')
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
  if(file==='chat.php'){
    // Keep the room bootstrap, chat labels, ordered JSON and original hooks.
    const a=code.indexOf('  if (R.bool(')
    const b=code.indexOf('  c.f.ob_clean();',a)
    if(a<0||b<=a||!code.slice(a,b).includes('getchat('))throw Error('Missing chat boundary')
    code='import {chat} from "../engine/chat.mjs"\n'+code.slice(0,a)+'  $.chatdata = chat(c,$);\n'+code.slice(b)
  }
  if(file==='include/global.func.php'){
    const lines=code.split('\n')
    const game=lines.findIndex(line=>line.includes('$.gameinfo = R.copy($.db.fetch_array($.result))'))
    if(game<0)throw Error('Missing room instance binding')
    lines[game]+='\n      c.roomInstance = R.str($.gameinfo?.roominstance);'
    const emote=lines.findIndex(line=>line.includes('img/emoticons/$1.png'))
    const image=lines.findIndex(line=>line.includes('insertEm('))
    if(emote<0||image<0)throw Error('Missing chat emoticons')
    lines[emote]='        R.child(R.slot($, "chat"), "msg").value = emotes(c, R.at($.chat, "msg"));'
    lines[image]=lines[image].replace('<img src=',"<img loading='lazy' decoding='async' src=")
    code='import {emotes} from "../../engine/chat.mjs"\n'+lines.join('\n')
  }
  if(file==='gamedata/templates/1_chat.tpl.php'){
    const start=code.indexOf('  c.emit("</div>\\n</form>')
    if(start<0)throw Error('Missing chat status location')
    const controls=['send','read'].map(type=>{
      const warning=type==='send'?'chatSendIssue':'chatReadIssue'
      return '  c.emit('+JSON.stringify('<span class="red" hidden role="status" id="chat-'+type+'-issue">')+',event("'+warning+'"),"</span>");'
    })
    code='import {event} from "../../../engine/events.mjs"\n'+code.slice(0,start)+'  c.emit("</div>");\n'+controls.join('\n')+'\n'+code.slice(start).replace('</div>','')
  }
  if(file==='include/user.func.php'){
    // The host supplies the client address once. Do not retain old account
    // exceptions or re-interpret proxy headers in a standalone rule context.
    const a=code.indexOf('  c.declare("real_ip",')
    const b=code.indexOf('  c.declare("player_icon_limit",',a)
    if(a<0||b<=a||!code.slice(a,b).includes('"REMOTE_ADDR"'))throw Error('Missing client address binding')
    code=code.slice(0,a)+'  c.declare("real_ip", () => c.options.server?.REMOTE_ADDR ?? "0.0.0.0");\n'+code.slice(b)
  }
  if(file==='include/common.inc.php'){
    const start=code.indexOf('{\n',code.indexOf('export default function run'))
    const end=code.indexOf('  $.gamecfg = 1;')
    if(start<0||end<=start)throw Error('Missing arena bootstrap boundary')
    code=code.slice(0,start+2)+'  c.options.bootstrap(c,$);\n'+code.slice(end)
    code=code.replace('  $.groomid = R.copy(', '  $.groomid = c.options.systemRoom ?? R.copy(')
    // Only the lobby reads the directory. Avoid pulling every room's
    // serialized game data into every action or clock tick.
    const list=code.indexOf('  $.result = ',code.indexOf('  $.roomlist = R.record();'))
    const after=code.indexOf('  $.udata = null;',list)
    const query=code.slice(list,after)
    if(list<0||after<0||!query.includes('game WHERE groomid>0'))throw Error('Missing room directory')
    const visible='groomid,groomownid,groomnums,gamestate,gamenum,gruleset,roominstance'
    code=code.slice(0,list)+'  if (c.constants.CURSCRIPT==="index" && c.options.systemRoom==null) {\n'+
      query.replace('SELECT * FROM ','SELECT '+visible+' FROM ').replace(/^  /gm,'    ')+'  }\n'+code.slice(after)
    code=code.replace('SELECT * FROM " + R.str($.gtablepre) + "game WHERE groomid=','SELECT groomid FROM " + R.str($.gtablepre) + "game WHERE groomid=')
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
  if(file==='include/game/revclubskills_extra.func.php'){
    // Choosing an exclusive skill is distinct from being able to fire it.
    // The menu offers the choice while the activation flag is the first
    // unmet condition. A low level or an unloaded weapon must not re-open it.
    const choose=code.split('\n').find(line=>line.includes('check_skill_unlock("c4_roar", $.pdata)'))
    if(!choose?.includes('check_skill_unlock("c4_sniper", $.pdata)'))throw Error('Missing specialization check')
    code=code.replace(choose,'      if (c.f.check_skill_unlock($.csk,$.pdata)!=="skillpara|"+$.csk+"-active" || '+
      '["c4_roar","c4_sniper"].some(sk=>R.bool($.pdata.clbpara?.skillpara?.[sk]?.active))) {')
    // addnpc only takes five arguments. The owner's position used to be
    // passed as an ignored seventh argument while cancover was set to 1.
    const hire='c.f.addnpc(25, $.merc, 1, $.now, R.dict(["clbpara",'
    const match=code.split('\n').find(line=>line.includes(hire))
    if(!match||!match.includes(', null, $.pls), 0)'))throw Error('Missing mercenary spawn')
    code=code.replace(match,match.replace(hire,'c.f.addnpc(25, $.merc, 1, $.now, R.dict(["pls",R.int($.pls),"pgroup",R.int($.pgroup),"horizon",R.int($.horizon),"clbpara",')
      .replace(', null, $.pls), 0)', '), 0)'))
  }
  if(file==='include/game/revclubskills.func.php'){
    // A numeric choice of 0 matched any nonnumeric string under PHP 7.
    // Accept the exact scalar option values sent by this skill's own UI.
    const options='R.at(R.at($.cskills, $.sk), "choice")'
    const check='c.f.in_array($.choice, '+options+')'
    if(!code.includes(check))throw Error('Missing skill option check')
    code=code.replace(check,'Object.values('+options+').some(v=>R.str(v)===R.str($.choice))')
  }
  if(file==='include/game/vanity_skills.func.php'){
    // addnoise checks the explosive weapon flag d, not just the D mode.
    // The projected explosion was previously silent even after paying Rage.
    const signal='c.f.addnoise($.nmode, "__",'
    if(!code.includes(signal))throw Error('Missing ventriloquism source')
    code=code.replace(signal,'c.f.addnoise($.nmode, $.nmode==="D"?"d":"__",')
  }
  if(file==='include/game/song.inc.php'){
    // The players table has no smeo column. Keep sight in the player's
    // serialized class data, as lost_searchmemory() and search() do. This
    // affects two sanctuary branches and the listeners of Norwegian Wood.
    const empty='R.child(R.slot($, "odata"), "smeo").value = "";'
    const check='R.lookup($.odata, "smeo")'
    if(code.split(empty).length!==4||code.split(check).length!==2)throw Error('Unexpected sight resets in songs')
    code=code.replace(check,'R.lookup(R.at($.odata,"clbpara"),"smeo")')
      .replaceAll(empty,'R.put($.odata,"clbpara",c.f.get_clbpara(R.at($.odata,"clbpara"))); R.put(R.at($.odata,"clbpara"),"smeo",R.record());')
    // BUFFALO's player variant referenced a nonexistent wepes column. Use
    // the same six fields as the working idol variant. The singer's current
    // character will be saved after this command, so update it in memory too.
    const broken=code.indexOf('players SET weps=wepes=55')
    const start=code.lastIndexOf('        $.db.query(("UPDATE "',code.indexOf("players SET wep='⟦i02595⟧'"))
    const end=code.indexOf('        c.f.addnoise($.sn',broken)
    if(start<0||broken<=start||end<=broken||(code.slice(start,end).match(/\.db\.query/g)||[]).length!==4)
      throw Error('Unexpected Chicken Song statements')
    code=code.slice(0,start)+[
      '        $.db.query("UPDATE "+R.str($.tablepre)+"players SET wep=\\\'⟦i02595⟧\\\', wepk=\\\'WC\\\', wepe=55, weps=\\\'55\\\', wepsk=\\\'z\\\', weppara=\\\'\\\' WHERE pls="+R.int($.pls)+" AND hp>0 AND type=0");',
      '        Object.assign($.pdata,{wep:"⟦i02595⟧",wepk:"WC",wepe:55,weps:55,wepsk:"z",weppara:""});',
      ''
    ].join('\n')+code.slice(end)
  }
  if(file==='include/game/fortune.func.php'){
    // This is a literal sample of the old template grammar in fortune 604.
    // Leaving it as a live HTML comment would hide the punchline.
    const sample='<!--{if ...}-->'
    if(!code.includes(sample))throw Error('Missing fortune example')
    code=code.replace(sample,'<code>&lt;!--{if ...}--&gt;</code>')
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
      (_,before)=>before+'""')
    const params=group==='FCG'?'$.bgm_Query,$.event_bgm_list':'$.bgmlist'
    const hook='  c.options.audio?.apply('+JSON.stringify(group)+','+params+');'
    code=code.replace('  return 1;',()=>hook+'\n  return 1;')
    if(!code.includes(hook))throw Error('Missing local audio binding '+group)
    if(/https?:\/\//.test(code))throw Error('Remote audio reference')
  }
  if(file.startsWith('gamedata/templates/')){
    code=code.replace(/<a>\\n<!-- Histats\.com  START[\s\S]*?<!-- Histats\.com  END  -->\\n<\/a>/gi,'')
      .replace(/<script[^<>]*tracker\.dts\.gay[^<>]*><\/script>/gi,'')
      .replace(/<script[^<>]*src=\\"include\/(?:pako|record|javascript\/jquery.min)\.js\\"><\/script>/gi,'')
      .replace(/<script[^<>]*id=\\"sourcecode\\">(?:\\n)?jQuery\.noConflict\(\);(?:\\n)?<\/script>/gi,'')
      .replaceAll("jQuery('.message_sl').each(", "forEachMessage(")
  }
  code=replayViews(file,code)
  if(file==='include/game/ending_combat.func.php'){
    // Keep an unarmed target in the original combat draw. Empty-equipment
    // projections can affect the boss, but cannot become undroppable items
    // in the backpack, on the ground, or in the player's loot talent.
    const empty='["WN","DN"]'
    for(const [anchor,guard] of [
      ['$.pid = R.int(R.at($.entry, "owner"));','if ('+empty+'.includes(R.at(R.at($.entry,"item"),"itmk"))) continue;'],
      ['$.item = R.copy(c.f.erc_slot_item($.victim, $.slot));','if ('+empty+'.includes(R.at($.item,"itmk"))) continue;']
    ]){
      if(code.split(anchor).length!==2)throw Error('Missing dimension transfer '+anchor)
      code=code.replace(anchor,match=>match+' '+guard)
    }
  }
  code=mercenaryRules(file,code)
  code=dailyText(file,code)
  code=dropList(file,code)
  if(file==='api.php'){
    const view='c.emit(c.f.json_encode(R.dict(['
    const at=code.lastIndexOf('])));')
    if(!code.includes(view)||at<code.indexOf(view))throw Error('Missing structured game view')
    code='import {clientView} from "../engine/field-api.mjs"\n'+
      (code.slice(0,at)+']))));'+code.slice(at+5)).replace(view,'c.emit(c.f.json_encode(clientView(c,$,R.dict([')
  }
  code=guideCommands(file,code)
  code=talentText(file,code)
  code=mailText(file,code)
  code=marketText(file,code)
  code=cardText(file,code)
  code=outputText(file,battleText(file,history(file,bulletinText(file,code))))
  return npcLabels(file,displayBadges(file,actionText(file,code)))
}
