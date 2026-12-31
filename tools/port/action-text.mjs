// Bind complete action messages to named values. Only the presentation
// statements are replaced. lineRender verifies their occurrence counts.
import {lineRender} from './line-render.mjs'
export function actionText(file,code){
  const unit=file.match(/^include\/game\/(.+)\.php$/)?.[1]
  if(!["search.func","itemmain.func","team.func","item.other","revclubskills_extra.func","revbattle.func","revbattle.calc","revcombat.func","revcombat_extra.func","revclubskills.func","item.ammo","item.cure","item.dice","item.enhance","item.skillbook","item.trap","item.poison","item.radar","item.npc","item2.func","item.main","item.xharmer_mod","item.nouveau_booster1","item.nachster_booster","item.special_effect","item.weapon_mod","ending_combat.func","special.func","setitems.func","club24.func","revattr.func","itemmix.func","club25.items","fishing.func","vanity_skills.func","song.inc","ending_routes.func","build_skills.func","item.weather"].includes(unit))return code
  const {lines,patch,say,shade}=lineRender(file,code)
  const red=expr=>shade(expr,'red'),gold=expr=>shade(expr)
  if(unit==='search.func'){
    patch('023454','')
    patch('023456',say('(R.eq($.moveto,$.destination)?event("stepRight",{steps:$.steps}):event("stepAside",{place:$.dance_place,steps:$.steps}))','lime'))
    patch('023463',say('event("emptyHeal",{amount:'+shade('$.burnhp','lime')+'})'))
    patch('023471',say('event("weatherHail",{weather:'+shade('"⟪003288⟫"','blue')+',amount:'+red('$.damage')+'})'))
    patch('023476',say('event("weatherDust",{dust:'+shade('"⟪023475⟫"','green')+',amount:'+red('$.mhpdown')+'})'))
    patch('023480',say('event("weatherUv",{light:'+shade('"⟪023479⟫"','purple')+',amount:'+red('$.defdown')+'})'))
    patch('023483','$.meta_act=R.eq($.act,"move")?event("wanderMove",{destination:$.destination_name}):event("wanderSearch");')
    patch('023486',say(red('$.meta_act+"<br>"+event("wanderWake",{place:'+gold('$.moveto_info')+'})')+'+"<br>……"'))
    patch('023489',say('event("rollSong",{roll:'+gold('$.roll')+',gain:'+gold('$.rg_gain')+'})','lime'))
    patch('023493','$.crushed=$.db.affected_rows()>0;')
    patch('023494',say('event($.crushed?"trainTrap":"trainSong",{stops:'+gold('R.at($.clbpara,"japari_line")')+'})','lime'))
    patch('023497',say('event("journeyCharge",{added:'+gold('$.add_charge')+',current:'+gold('R.at($.clbpara,"kimi_charge")')+',limit:'+gold('$.limit_mss')+'})','clan'))
    patch('001840','')
    patch('023503',say('event($.sis_extra>=6?"sunlightOverflow":"sunlightHeal",{hp:'+gold('$.hp_gain')+',sp:'+gold('$.sp_gain')+',extra:$.sis_cleanse})','lime'))
    const status='condition:R.at($.infwords,$.inf_ky)'
    patch('023505',say('event("statusStepLoss",{'+status+',hp:'+red('$.damage')+'})'))
    patch(/023504.*c\.f\.abs\(\$\.damage/,say('event("statusStepHeal",{'+status+',hp:'+shade('c.f.abs($.damage)','lime')+'})'))
    const storm='storm:'+shade('"⟪002135⟫"','glitchb')
    patch(/023508.*\$\.sp_down/,say('event("stormStepSp",{'+storm+',amount:'+red('$.sp_down')+'})'))
    patch(/023508.*\$\.damage/,say('event("stormStepHp",{'+storm+',amount:'+red('$.damage')+'})'))
    const orb='hp:'+shade('$.hp_up','minirainbow')+',sp:'+shade('$.sp_up','minirainbow')
    patch('023509',say(shade('"⟪023509⟫"','minirainbow')+'+"<br>"+event($.hp_up&&$.sp_up?"orbBoth":$.hp_up?"orbHp":"orbSp",{'+orb+'})',undefined,false))
    patch(/\$\.hp_up.*⟪010345⟫/,'')
    patch(/\$\.sp_up.*⟪019202⟫/,'')
    patch('023511',say('event("stockProfit",{money:$.earn})','yellow'))
    patch('023515',say('event("ownTrapFound",{item:'+gold('$.itm0')+'})'))
    patch('023517',say('event("seedMeeting",{name:R.at($.edata,"name")})','yellow'))
    patch('023518',say('event("seedFriendly",{name:R.at($.edata,"name")})','lime'))
  }
  if(unit==='itemmain.func'){
    const item=gold('$.itm'),mine=gold('$.itm0')
    patch('022627','R.modify(R.child(R.slot($,"pa"),"skilllog"),".",event("mineMaster",{item:'+gold('R.at($.pa,"itm0")')+'}));')
    patch('021897',say('event("mineProtected",{name:$.name})','yellow'))
    patch('022632',say('event("mineSpy",{name:$.name})','yellow'))
    patch('006864',say('event("mineHurt",{damage:'+shade('$.damage','dmg')+'})'))
    patch('022634',say('event("mineStatus",{status:R.at($.exdmginf,R.at($.trappara,"ai93_inf"))})','yellow'))
    patch('019173',say('event("mineLastWord",{name:$.trname,words:$.killmsg})','yellow'))
    const trap='event(R.bool($.selflag)?"mineYour":R.bool($.trname)?"mineWhose":"mineLoose",{name:'+gold('$.trname')+',item:'+mine+'})'
    for(const [id,key] of [['022649','mineSafe'],['022650','mineSpotted'],['022651','mineRuined'],['022653','mineEvaded']])
      patch(id,say('event("'+key+'",{trap:'+trap+'})'))
    patch('022657',say('event("stackInHand",{item:'+gold('$.wep')+'})',undefined,false))
    patch('022659',say('event("stackInBag",{item:'+mine+'})',undefined,false))
    patch('022666',say('event("discardAltered",{item:'+shade('$.itm','yellow b')+'})'))
    patch('022667',say('event("backspaceErased",{item:c.f.htmlspecialchars($.itm,c.constant("ENT_QUOTES"),"UTF-8")})'))
    patch('022668',say('event("scatterDust",{item:$.itm})'))
    patch('022669',say('event("destroyItem",{item:'+red('$.itm')+'})'))
    patch('022670',say('event("discardItem",{item:'+red('$.itm')+'})'))
    patch('022673',say('event("stuckGear",{item:$.itm})'))
    patch('022675',say('event("removedGear",{item:'+item+'})'))
    patch('022683',say('event("mergeStacks",{item:'+gold('$.it2')+'})',undefined,false),2)
    for(const [id,key] of [['022684','stackDifferentType'],['022685','stackUnrelated'],['022686','stackDifferentEffect']])
      patch(id,say('event("'+key+'",{first:'+gold('$.it1')+',second:'+gold('$.it2')+'})',undefined,false))
    patch('022687',say('event("stackVanished",{item:'+red('$.itm')+'})'))
    patch(/\$\.itm\).*021479/,'if(R.bool($.itm)) '+say('event("stackExhausted",{item:'+red('$.itm')+'})'))
    patch(/\$\.pa.*021479/,say('event("stackExhausted",{item:'+red('R.at($.pa,"itm"+R.str($.i))')+'})'))
    patch('022701',say('event("bodyDestroyed",{name:R.at($.edata,"name")})+"<br>⟪022702⟫"'))
    patch('022708',say('event("bodyHandsFull",{item:'+mine+'})'))
    patch('022711',say('event("bodyMoney",{amount:'+gold('$.loot_money')+'})'))
    patch('022712',say('event("bodyMoneyTalent",{amount:$.extra_money})','lime'))
    patch('022713',say('event("bodyScavenge",{item:'+mine+'})','lime'))
    patch('022715','$.sweplog=event("putWeaponAway",{item:'+gold('$.wep2')+'});')
    patch('022716','$.sweplog=R.bool($.no_wepflag)?event("drawWeaponNow",{item:'+gold('$.wep')+'}):event("swapTwoWeapons",{old:'+gold('$.wep2')+',next:'+gold('$.wep')+'});')
    const comma=lines.findIndex(line=>line.includes('"sweplog"), ".", "，"'))
    if(!lines[comma-1]?.includes('$.sweplog')||lines[comma+1]?.trim()!=='}')throw Error('Missing weapon separator')
    lines.splice(comma-1,3)
    patch(/R\.str\(\$\.sweplog\).*025703/,say('$.sweplog'))
    patch('022722',say('event("weaponCopies",{item:R.at($.pa,"wep"),count:c.f.abs($.hurtvalue)})','grey'))
    patch('022724',say('event("weaponRounds",{item:R.at($.pa,"wep"),count:c.f.abs($.hurtvalue)})','grey'))
  }
  if(unit==='team.func'){
    const team=gold('$.teamID'),target=gold('$.tID')
    patch('023944',say('event("partyAlready",{team:'+team+'})'),3)
    patch('023946',say('event("partyNeedCreate",{amount:'+gold('$.team_sp')+'})'),2)
    patch('023947',say('event("partyNeedJoin",{amount:'+gold('$.teamj_sp')+'})'),2)
    patch('023952',say('event("partyReserved",{team:'+red('$.tID')+'})'),2)
    for(const [id,key,name] of [
      ['023954','partyExists',target],['023955','partyCreated',team],
      ['023957','partyMissing',target],['023958','partyAtCap',target],
      ['023959','partyJoined',team],['023960','partyDenied',target],['023961','partyLeft',team]
    ])patch(id,say('event("'+key+'",{team:'+name+'})'))
  }
  if(unit==='item.other'){
    const item='{item:'+gold('$.itm')+'}'
    patch('021835',say('event("codeRenew",'+item+')'))
    patch('021836',say('event("codeEmbers",{item:'+red('$.itm')+'})'),9)
    const start='event("codeSwallow",'+item+')+"<br>"+'
    const voice=phrase=>'+"<br><br>"+'+shade('"⟪021838⟫<br>"+'+phrase,'blueseed')
    const partial='($.addsp>0?"<br>"+event("codeOnlyStamina",{sp:'+gold('$.addsp')+'}):"")'
    patch('021839',say(start+'"⟪021839⟫"+'+partial+voice('event("codeTooWeak")')))
    patch('021849',say(start+'"⟪021849⟫"'+voice('event("codeTooWeak")')),3)
    const remaining='{amount:$.gainless}'
    const charge='event("codeCharge",'+remaining+')+"<br>"+event("codeChargeWarning")'
    patch('021841',line=>say(start+'event("codeRestore",{hp:'+gold('$.addhp')+',sp:'+gold('$.addsp')+'})'+
      (line.includes('021838')?voice(charge):'')),2)
    for(const [id,key,amount] of [['021850','codeSkill','$.addw'],['021854','codeMax','$.addmhp'],['021857','codeDef','$.adddef']]){
      patch(id,line=>say(start+'event("'+key+'",{amount:'+gold(amount)+'})'+
        (line.includes('021838')?voice('event("'+key+'Cap",'+remaining+')'):'')),2)
    }
    patch('021873',say('event("toolEmpty",'+item+')'))
  }
  if(unit==='revclubskills_extra.func'){
    patch('019380',say('event("ragePrice",{amount:'+gold('$.ragecost')+'})'),2)
    patch('023249',say('event("rageFloor",{amount:'+gold('$.minrage')+'})'))
    const skill='{skill:'+shade('$.gsk_name','lime')+'}'
    patch('023261',say('event("skillFlash",'+skill+')'))
    patch('023263',say('event("skillKnown",'+skill+')'))
    patch('023267',say(shade('event("shieldAllies",{count:$.sldt})','lime')+'+"<br>⟪023268⟫"'))
    patch('023271',say('event("showerAlready",{weather:R.at($.wthinfo,18)})'))
    patch('007645',say('event("elementGain",{amount:$.add_ev,element:$.info})'))
    patch('023283',say('event("fragmentPoints",{cost:$.skillpoint_cost})'))
    patch('023285',say('event("fragmentCreate",{cost:$.sp_cost})'))
    patch('023287',say('event("fragmentStamina",{cost:$.spcost})'))
    patch('023288',say('event("fragmentHealth",{cost:$.hpcost})'))
    patch('023289',say('event("fragmentFound",{field:'+gold('$.new_frag')+'})'))
    patch('023291',say('event("skillUnavailable",{skill:$.gskid})'),2)
    patch('023293',say('event("skillBadDuration",{skill:$.gskid,duration:$.gsklst})'))
    patch('023318',say('event("bodyCrumble",{name:R.at($.edata,"name")})+"<br>⟪023319⟫"'))
    patch('023321',say('event("bodySwing",{name:'+red('R.at($.edata,"name")')+'})+"<br>……"'))
  }
  if(unit==='revbattle.func'){
    const foe='R.at($.edata,"name")'
    patch('019168',say('event("teamDeparted",{name:'+gold(foe)+',place:'+gold('R.at($.plsinfo,$.pls)')+'})'))
    patch('019471',say('event("foeAlreadyDead",{name:'+red(foe)+'})'))
    patch(/R\.modify.*019163/,say('event("foeSpotted",{name:'+gold(foe)+'})'))
    patch(/\.battle_log = .*019163/,'$.battle_log=event("foeSpotted",{name:'+shade('R.at($.pd,"name")','lime')+'})+"<br>⟪023223⟫<br>";')
    patch('023198','$.sk_desc=R.bool($.unlock)?"⟪023197⟫":event("mercCommandHint",{cash:'+gold('$.mccost')+
      ',name:'+gold('R.at($.mdata,"name")')+',lock:'+gold('"⟪023200⟫"')+',chase:'+gold('"⟪002359⟫"')+'});')
  }
  if(unit==='revbattle.calc'){
    patch('023184',say('event("enemyIsDizzy",{name:R.at($.pd,"name")})'))
  }
  if(unit==='revcombat.func'){
    patch('023350',say('event("reportStart",{name:R.at($.pa,"name")})','yellow'))
    patch('023356',say('event("costPureDamage",{amount:'+red('R.at($.pa,"c24_self_damage")')+'})'))
    patch('023361',say('event("catFrontal",{damage:$.cat_damage})','yellow'))
    patch('019501',say('event("foeTransforms",{name:'+gold('R.at($.pd,"name")')+'})'))
  }
  if(unit==='revcombat_extra.func'){
    patch('023376',say('event("armorNoSignal",{part:$.part})'))
    const saved=(actor,text)=>'R.modify(R.child(R.slot($,"'+actor+'"),"logsave"),".",'+text+'+"<br>");'
    patch('023400',saved('pa','event("stunOtherLog",{name:'+gold('R.at($.pd,"name")')+'})'))
    patch('023423',saved('pd','event("pickpocketLoss",{cash:$.earn})'))
  }
  if(unit==='revclubskills.func'){
    patch('023241','R.modify(R.slot($,"sk_desc"),".",R.lookup($.itemspkinfo,$.choice)!=null?'+
      'event("sheetEnchant",{effect:R.at($.itemspkinfo,$.choice)}):"⟪023242⟫");')
  }
  if(unit==='item.ammo'){
    patch('021475',say('event("ammoCannot",{weapon:$.wep})','red'))
    patch('021476',say('event("ammoAlready",{weapon:$.wep})','red',false))
  }
  if(unit==='item.cure'){
    patch('021536',line=>{
      const condition=line.match(/R\.at\(\$\.exdmginf, "[puie]"\)/)[0]
      const key=line.includes('021535')?'fakeMedicineFirst':'fakeMedicine'
      return say('event("'+key+'",{item:'+red('$.itm')+',effect:'+condition+'})')
    },4)
    patch('021539',say('event("fakeMedicineLast",{item:'+red('$.itm')+',effect:R.at($.exdmginf,"w")})'))
    patch('021542',say('event("medicineMystery",{item:'+red('$.itm')+'})'))
  }
  if(unit==='item.dice'){
    patch('021555',line=>say('event("actionGain",{item:'+gold(line.match(/\$\.itm[1-6]\b/)[0])+'})'),18)
  }
  if(unit==='item.enhance'||unit==='item.skillbook'){
    const book=unit==='item.skillbook'
    const stat=book?'$.wsname':'$.mdname',n=book?'$.vefct':'$.mefct'
    patch(book?'021970':'021574',say('event("'+(book?'studyItem':'actionTake')+'",{item:'+red('$.itm')+'})'))
    patch('021578',say((book?'"⟪021982⟫<br>"':'"⟪021577⟫<br>"')+'+event("actionImprove",{stat:'+stat+',amount:'+gold(n)+'})'))
    patch('021582',say((book?'"⟪021984⟫<br>⟪021985⟫<br>"':'"⟪021580⟫<br>⟪021581⟫<br>"')+
      '+event("actionWeaken",{stat:'+stat+',amount:'+red(n)+'})'))
  }
  if(unit==='item.trap'){
    patch('022166',say('"⟪022167⟫<br>"+event("bladeEat",{item:'+gold('$.itm')+'})'))
    patch('022169',say('event("rngMine",{item:'+red('$.itm')+'})'))
  }
  if(unit==='item.poison'){
    patch('021893',say('event("poisonMeal",{item:'+red('$.itm')+',amount:'+gold('$.itme')+'})'))
    patch('021897',say('event("poisonImmune",{name:$.name})','yellow'))
  }
  if(unit==='item.radar'){
    patch('021941',say('event("useTool",{item:'+red('$.itm')+'})'),2)
  }
  if(unit==='item.npc'){
    const maple=text=>shade('"⟪'+text+'⟫"','evergreen')
    patch('021789',say(gold('event("actionUse",{item:$.itm})')+'+"<br>"+'+maple('021789')+'+"<br>"+'+maple('021790')+'+"⟪021791⟫"'))
    patch('021792',line=>say('event("actionEmpty",{item:'+gold('$.itm')+'})+"<br>"+'+
      maple(line.includes('021793')?'021793':'021794')+'+"⟪021791⟫"'),2)
    patch('021819',say('"⟪021818⟫<br>"+event("npcFireseeds",{place:R.at($.plsinfo,$.npls)})'))
    patch('021831',say('event("npcSketch",{item:'+gold('$.itm')+'})'))
    patch('021833',say('event("npcSketchAwake",{place:R.at($.plsinfo,$.npls)})','lime'))
  }
  if(unit==='item2.func'){
    const start='event("actionUse",{item:'+gold('$.itm')+'})+"<br>"+'
    patch('022484',say('event("actionUse",{item:$.itm})+"<br>"+'+red('"⟪022484⟫"')))
    patch('022485',say(start+'"⟪022485⟫"',undefined,false))
    patch('022159',say(start+'event("staffSky",{weather:'+red('R.at($.wthinfo,$.weather)')+'})'))
    patch('022489',say('event("needCell",{item:'+gold('$.itm')+',battery:'+gold('"⟪014651⟫"')+'})'))
    patch('021944',say('event("radarCost",{device:'+gold('$.itm')+'})'),2)
    patch('021945',say('event("radarQuick",{device:'+gold('$.itm')+'})'))
    patch('022496',say('event("batteryDepleted",{item:'+red('$.itm')+'})',undefined,false))
    patch('022539',say('event("holyGear",{item:$.itm})','yellow'))
    patch('022016',say('event("actionFinished",{item:$["itm"+R.str($.ntitm)]})','yellow'),2)
    patch('021479',line=>say('event("itemSpent",{item:'+shade(line.match(/\$\.(?:poison|baoshi|itm)\b/)[0],
      line.includes('red b')?'red b':'red')+'})'),3)
  }
  if(unit==='item.main'){
    patch('021592','$.slipSources="";')
    patch(/"【".*R\.at\(\$\.itemspkinfo, \$\.skey\)/,'$.slipSources+="【"+R.str(R.at($.itemspkinfo,$.skey))+"】";')
    patch('021593',say('"<br>"+'+gold('event("slipBonus")+"<br>"+event("slipField",{sources:$.slipSources,result:$.s_result})')))
    patch('021596',say('"<br>⟪021595⟫<br>"+event("slipEat",{item:$.itm})'))
  }
  if(unit==='item.xharmer_mod'){
    patch('021479',say('event("itemSpent",{item:'+red('$.used_name')+'})'))
  }
  const uses={ 'item.ammo':1,'item.cure':1,'item.enhance':1,'item.main':1,'item.npc':5,
    'item.poison':2,'item.radar':1,'item.skillbook':1,'item.trap':2,'item.weather':1,'song.inc':1 }
  if(Object.hasOwn(uses,unit)){
    patch('021479',say('event("itemSpent",{item:'+red('$.itm')+'})'),uses[unit])
  }
  if(unit==='item.nouveau_booster1'){
    const book='{book:'+red('$.itm')+'}'
    for(const [id,title] of [['021773','readRescue'],['021781','readReversal'],['021782','readSurvive']]){
      patch(id,say('event("'+title+'",'+book+')'))
    }
    const skill=key=>line=>say('event("'+key+'",{skill:'+gold(line.match(/R\.at\(R\.at\(\$\.cskills, "tl_(?:2ndchance|oncemore)"\), "name"\)/)[0])+'})')
    patch('021774',skill('readUnveils'),3)
    patch('021783',skill('readBonus'))
    patch('021776',skill('readLearnt'),4)
    patch('021777',say('event("readDevour",'+book+')'),3)
    patch('021784',say('event("nukeEquip",{item:'+red('$.itm')+'})'))
    patch('021785',say('event("nukeAlready",{weapon:'+gold('$.wep')+'})'))
    patch('021787',say('event("nukeReady",{weapon:'+gold('$.wep')+'})'))
  }
  if(unit==='item.nachster_booster'){
    const item='{item:'+gold('$.itm')+'}',bold='{item:'+shade('$.itm','yellow b')+'}'
    patch('021598',say('event("mysteryParcel",'+item+')'))
    patch('021612',say('event("parcelGone",{item:'+gold('$.itm0')+'})+"<br>⟪021614⟫"'))
    patch(/021621.*harukaBoxDamage/,say('event("parcelHurt",{amount:'+gold('$.harukaBoxDamage')+'})'))
    patch('021623',say('event("parcelPalm",'+item+')+"<br>⟪021625⟫<br>"+'+
      shade('"⟪021624⟫<br>⟪021626⟫"','blueseed')+'+"<br>"+event("parcelSky")'))
    patch('021724',say('event("parcelCash",{cash:'+gold('$.diff')+'})'))
    patch('021727',say('event("actionUse",'+bold+')'))
    patch('021730',say('"<br>"+event("polyhedronFaces",'+bold+')'))
    patch('021731',say('event("polyhedronChange",'+bold+')'))
  }
  if(unit==='item.special_effect'){
    const pocket=shade('R.str($.sparkle)+"⟪011938⟫"+R.str($.sparkle)','sparkle')
    patch('021993',say('"<br>"+event("pocketFlies",{pocket:'+pocket+'})+"<br>"'))
    patch('022002',say('event("tradeSkills",{hp:'+gold('$.hpdown')+',sp:'+gold('$.spdown')+',up:'+gold('$.up')+'})'))
    const trade='{down:'+gold('$.down')+',up:'+gold('$.up')+'}'
    patch('022006',say('event("tradeDefense",'+trade+')'))
    patch('022009',say('event("tradeAttack",'+trade+')'))
    patch('022016',say('event("actionFinished",{item:$.itm})','yellow'),2)
    patch('022017',say('event("studyKarma",{item:'+gold('$.itm')+',amount:'+shade('$.rp_down','lime')+'})'))
  }
  if(unit==='item.weapon_mod'){
    const improve=tone=>'{tool:'+tone('$.itm')+',weapon:'+tone('$.wep')+',power:'+tone('$.wepe')+'}'
    patch('022185',line=>say(line.includes('022186')?'event("improveFail",'+improve(red)+')':'event("improveWeapon",'+improve(gold)+')'),4)
    patch('022187',say('event("improveBreak",{tool:'+red('$.itm')+',weapon:'+red('$.wep')+'})'),2)
    patch('022210',say('event("patchBody",{tool:'+gold('$.itm')+',armor:'+gold('$.arb')+',value:'+gold('$.arbe')+'})'))
    const mod=(key,tag)=>'$.kind=event("'+key+'",{tool:'+gold('$.itm')+',weapon:$.wep,stat:'+gold('"⟪'+tag+'⟫"')+'});'
    patch('022234',mod('modType','016418'))
    patch('022235',mod('modDurable','007659'))
    patch(/\.kind = .*021578/,mod('modAttack','002956'))
    patch(/R\.modify.*021727.*\$\.kind/,say('$.kind'))
    const fruit=gold('$["itm"+R.str($.i)]')
    patch('022247',say('"⟪022246⟫<br>"+event("peelExpert",{fruit:'+fruit+',result:'+gold('"⟪022248⟫"')+'})+"<br>⟪022249⟫"'))
    patch('022250',say('event("peelWaste",{fruit:'+fruit+'})+"<br>⟪022252⟫"'))
    patch('022255',say('event("bladeDull",{tool:'+red('$.itm')+'})'))
  }
  if(unit==='item.xharmer_mod'){
    const band=(value,tone='tmagenta')=>shade(value,tone)
    const skill=keys=>gold('"【"+'+keys.map(k=>'R.str(R.at($.itemspkinfo,'+k+'))').join('+"+"+')+'+"】"')
    const weapon=gold('$.wep'),menuWeapon=gold('c.f.htmlspecialchars($.wep,c.constant("ENT_QUOTES"),"UTF-8")')
    const menu=content=>'$.cmd=R.copy(c.f.xmod_build_menu($.itmn,'+content+',$.opts));'
    const opt=(key,desc)=>'R.child(R.slot($,"opts"),"xm_"+R.str('+key+')).value='+desc+';'
    const stats='slot:c.f.xmod_slot_label($.slot),item:$.s_nm,power:$[$.slot+"e"],durability:$[$.slot+"s"]'
    const armor='armor:'+gold('$[$.choice]')+',total:'+gold('$[$.choice+"e"]')+',durability:'+gold('$[$.choice+"s"]')
    patch('022260',say('event("xmodUseless",{item:'+band('$.itm')+'})','yellow'))
    for(const [id,key] of [['022265','xmodFed'],['022295','xmodSparks'],['022310','xmodBranded']]){
      patch(id,say('event("'+key+'",{weapon:'+weapon+'})'))
    }
    patch('022268',opt('$.i','event("xmodFeedSlot",{slot:$.i,item:$.s_nm,power:$["itme"+R.str($.i)],durability:$["itms"+R.str($.i)]})'))
    patch('022272',menu('event("xmodFeed",{weapon:'+menuWeapon+'})'))
    patch('022311','"xm_burn",event("xmodBurnChoice"),')
    patch('022316','"xm_eternal",event("xmodForeverChoice")')
    patch('022323',menu('event("xmodPact",{weapon:'+menuWeapon+',power:$.wepe,durability:$.weps})'))
    patch(/xmod_slot_label.*013075.*013076(?!.*022339)/,opt('$.slot','event("xmodArmorChoice",{'+stats+'})'),3)
    patch('022330',menu('event("xmodLine")'))
    patch('022339',opt('$.slot','event("xmodLimbChoice",{'+stats+',bonus:$.extra_desc})'))
    patch('022349',menu('"⟪022349⟫<br>"+'+red('event("xmodWingWarn",{hp:$.est_loss})')))
    // ATK is floored at 1 on application. Show the effective cost on both screens.
    patch('022358',menu('"⟪022358⟫<br>"+'+red('event("xmodPaintWarn",{sp:$.est_msp_loss,attack:Math.max(0,Math.min($.est_att_loss,R.num($.att)-1))})')))
    patch('022364',say('event("xmodFull",{armor:'+gold('$.arb')+'})'))
    patch('022366','$.opts=R.dict(["xm_core",event("xmodHeartChoice",{item:$.s_nm})]);')
    patch('022278','$.sk_msg=event("xmodPierce",{trait:'+skill(['"N"'])+'});')
    patch('022280','$.sk_msg=event("xmodAwaken",{trait:'+skill(['"n"'])+'});')
    patch('022282','$.pct_msg=event("xmodBonus",{bonus:'+gold('R.str(R.at($.wpara,"AddDamagePercentage"))+"%"')+'});')
    patch('022284','$.wear_msg=event("xmodWear",{durability:'+red('$.weps')+'});')
    const boost='weapon:'+weapon+',gain:'+gold('$.eff_gain')+',total:'+gold('$.wepe')
    patch('022285',say('event("xmodRivet",{count:'+gold('$.rivets')+',rivet:'+band('event("xmodRivetName")')+',weapon:'+gold('$.old_wep')+'})+"<br>"+'
      +'event("xmodPower",{'+boost+'})+$.sk_msg+$.pct_msg+"<br>"+$.wear_msg+event("xmodShock",{sp:'+red('120')+'})'))
    patch('022291',say('event("xmodOverload",{damage:$.recoil_dmg})','red'))
    const extra=gold('"【"+c.f.implode(" / ",c.f.array_unique($.extra_sk))+"】"')
    patch('022299',say(band('event("xmodWire",{weapon:$.old_wep})')+'+"<br>"+'+shade('"⟪022301⟫"','grey')+'+"<br>"+'
      +'event("xmodArc",{weapon:'+weapon+',gain:'+gold('420')+',total:'+gold('$.wepe')+',damage:'+gold('220')+',traits:'+extra+'})'))
    patch('022383','$.inherited_msg=event("xmodInherit",{trait:'+skill(['$.picked_ek'])+'});')
    patch('022385','$.dur_msg=R.cmp($.dur_gain,0)>0?event("xmodDurable",{gain:'+gold('$.dur_gain')+',total:'+gold('$.weps')+'}):"";')
    const bond=gold('"⟪022388⟫"')
    patch('022386',say(band('event("xmodDissolve",{item:$.sac_name})')+'+"<br>"+'
      +'event("xmodAbsorb",{'+boost+',durability:$.dur_msg,bond:'+bond+'})+$.inherited_msg+"<br>"+'
      +'event("xmodDrain",{hp:'+red('$.hp')+',sp:'+red('$.sp')+'})'))
    const intro=(id,tone)=>band('"⟪'+id+'⟫"',tone)+'+"<br>"+'
    patch('022400',say(intro('022400')+'event("xmodBurn",{'+boost+',durability:'+red('$.weps')+',damage:'+gold('280')+',trait:'+skill(['"c"'])+'})'
      +'+"<br>"+$.gun_lock_msg+event("xmodScorch",{hp:'+red('250')+',sp:'+red('200')+'})'))
    patch('022409','$.dur_desc=event("xmodLoader",{rounds:'+gold('150')+'});')
    patch('022411','$.dur_desc=event("xmodQuiver",{rounds:'+gold('150')+'});')
    patch('022413','$.dur_desc=event("xmodEndless",{limit:'+gold('"∞"')+'});')
    patch('022415',say(intro('022415')+'event("xmodForever",{weapon:'+weapon+',power:'+gold('$.wepe')+',durability:$.dur_desc,bond:'+bond+'})+"<br>"+'+red('"⟪022419⟫"')))
    patch('022423','$.res_msg=event("xmodResist",{trait:'+skill(['$.picked_rk'])+'});')
    const percent=gold('R.str(R.at($.apara,"DecreaseDamagePercentage"))+"%"')
    patch('022426',say(intro('022426')+'event("xmodLiner",{'+armor+',gain:'+gold('550')+',percent:'+percent+',resistance:$.res_msg})+"<br>"+'+red('"⟪022430⟫"')))
    const limb=(key,parts,injury)=>'$.limb_msg=event("'+key+'",{traits:'+skill(parts)+',injury:'+shade('"⟪'+injury+'⟫"','lime')+'});'
    patch('022435',line=>line.includes('022436')?limb('xmodArms',['"H"'],'022436'):limb('xmodLegs',['"m"','"M"'],'022439'),2)
    patch('022441',say(band('event("xmodSnap",{slot:c.f.xmod_slot_label($.choice)})')+'+"<br>"+'
      +'event("xmodShackle",{'+armor+',gain:'+gold('500')+',reduction:'+gold('200')+'})+"<br>"+$.limb_msg+'
      +'event("xmodCost",{hp:'+red('250')+',sp:'+red('250')+'})'))
    const enamel=(id,key,trait,price)=>say(intro(id,'spitem2')+'event("'+key+'",{armor:'+gold('$[$.choice]')+',trait:'+skill([trait])
      +',defense:'+red('$[$.choice+"e"]')+',durability:'+red('$[$.choice+"s"]')+',curse:'+red('"⟪022453⟫"')+'})+"<br>"+'+red(price))
    patch('022448',enamel('022448','xmodWing','"B"','event("xmodWingPrice",{loss:$.mhp_loss,hp:$.mhp})'))
    patch(/^\s*\$\.att_loss = /,line=>'const beforePaint=R.num($.att); '+line.trim())
    patch('022460',enamel('022460','xmodPaint','"b"','event("xmodPaintPrice",{loss:$.msp_loss,sp:$.msp,attack:Math.max(0,beforePaint-R.num($.att))})'))
    patch('022468',say(intro('022468','spitem2')+'event("xmodHeart",{armor:'+gold('$.arb')+',traits:'+skill(['"B"','"b"'])+',durability:'+gold('80')+'})+"<br>"+'
      +red('event("xmodHeartPrice",{hpLoss:$.mhp_loss,hp:$.mhp,spLoss:$.msp_loss,sp:$.msp,defLoss:$.def_loss})')))
  }
  if(unit==='item.xharmer_mod'){
    // Keep the command values and the safe Return default. Native labels
    // make every line tappable, including wrapped costs and warnings.
    patch(/\.html = .*xharmer_mod.*000046/,
      '$.html='+JSON.stringify('<input type="hidden" name="mode" value="item"><input type="hidden" name="usemode" value="xharmer_mod"><input type="hidden" name="itmp" value="')
      +'+R.int($.itmn)+'+JSON.stringify('"><fieldset class="bf-modify"><legend>')+'+R.str($.prompt)+'
      +JSON.stringify('</legend><label><input type="radio" name="command" id="menu" value="menu" checked><span>⟪000046⟫</span></label>')+';')
    patch(/R\.modify\(R\.slot\(\$, "html"\).*radio.*\$\.label/,
      'R.modify(R.slot($,"html"),".",'+JSON.stringify('<label><input type="radio" name="command" id="')
      +'+$.id+'+JSON.stringify('" value="')+'+$.id+'+JSON.stringify('"><span>')+'+R.str($.label)+"</span></label>");')
    patch(/R\.modify.*"html".*011508/,line=>line.trim().replace('<br><input','</fieldset><input'))
  }
  if(unit==='ending_combat.func'){
    const actor=(key,side='pa')=>'event("'+key+'",{actor:R.at($.'+side+',"name")})'
    patch('019904',say(actor('ercBoiler','source'),'clan'))
    patch('019907',say('event("ercWhisper",{level:$.nl})','purple'))
    patch('019909',say(actor('ercStall','source'),'yellow'))
    const lock='event("ercLock",{actor:R.at($.source,"name"),words:R.at($.jwords,$.lv)})'
    patch('019913',say('(R.cmp($.lv,3)>=0?'+red(lock)+':'+gold(lock)+')'))
    patch('019914',say(actor('ercFan','source'),'yellow'))
    patch('019946',say(actor('ercPunchHeld'),'yellow'))
    patch('019947',say(actor('ercGauntlets'),'red'))
    patch('019949',say('event("ercTalisman",{count:$.rem_talisman})','clan'))
    patch('019970',say('event("ercBlood",{level:$.bp})','purple'))
    patch('019974',say('event("ercSpirit",{actor:R.at($.pa,"name"),spirit:R.at(R.at($.pd,"clbpara"),"animal_spirit")})','clan'))
    patch('019975',say(actor('ercWrench'),'yellow'))
    patch('019986',say('event("ercSteal",{item:R.at($.item,"itm")})','purple'))
    const notice=msg=>say(msg,'lime').replace('R.slot($,"log")','R.child(R.temp(c.globals),"log")')
    patch('019990',notice('event("ercFormation",{actor:R.at($.victim,"name"),skill:$.sk_label})'))
    patch('019993',notice('event("ercWind",{sp:R.num(R.at($.killer,"sp"))-R.num($.before_sp)})'))
  }
  if(unit==='special.func'){
    for(const [id,empty,field,key] of [['023882','023881','nmotto','fieldMotto'],['023884','023883','nlastword','fieldLast'],['023886','023885','nkillmsg','fieldKill']]){
      patch(id,say('R.eq($.'+field+',"")?"⟪'+empty+'⟫":event("'+key+'",{message:'+gold('$.'+field)+'})+"<br>"',undefined,false))
    }
    const part='R.str(R.at($.infinfo,$.infpos))'
    const note=(id,body)=>patch(id,say(body,undefined,false))
    patch('023919',say('event("healTransformDenied",{weapon:'+gold('$.oldw')+'})'))
    patch('023921',say('event("healInject",{status:R.str(R.at($.exdmginf,$.status))})'))
    note('023925','event("healAllShort",{sp:$.spdown})')
    note('023927','event("healAll",{sp:'+gold('$.spdown')+'})')
    note('023929','event("healBoon",{part:'+part+',left:R.at($.clbpara,"boon_bandage_left")})')
    patch('023931',say('event("healWhiteCoat",{part:'+part+'})'))
    note('023933','event("healWoundShort",{sp:$.inf_sp})')
    note('023934','event("healWound",{part:'+part+',sp:'+gold('$.inf_sp')+'})')
    note('023935','event("healStatusShort",{sp:$.inf_sp_2})')
    note('023936','event("healStatus",{status:R.str(R.at($.exdmginf,$.infpos)),sp:'+gold('$.inf_sp_2')+'})')
  }
  if(unit==='setitems.func'){
    const progress='event("setProgress",{name:R.at($.info,"name"),count:$.count,total:$.total})'
    patch('023527',say('event("setMissing",{progress:'+gold(progress)+',list:c.f.implode(event("list"),$.missing)})'))
    patch('023528',say('event("setTear",{text:R.str(R.at(R.at($.cskills,"set_bandage"),"desc"))})'))
    patch('023529',say('event("setUnlock",{skill:R.at($.skill,"name"),text:R.str(R.at($.skill,"desc"))})'))
    const name='R.str(R.at(R.at($.cskills,$.sk),"name"))'
    patch('023530',say('event("setFades",{skill:'+name+'})'))
    patch('023532',say('event("setAwarded",{set:R.at(R.at($.set_items_info,$.sid),"name"),kind:$.label,skill:'+name+'})','yellow'))
  }
  if(unit==='club24.func'){
    const prices=['priceBargain','priceReduced','priceEven','priceRise','priceSurge']
    for(const [n,key] of prices.entries())patch('01937'+(n+2),say('event("'+key+'",{rate:$.mult})',n<2?'lime':n<4?'yellow':'red'))
    patch('019380',say('event("wheelCost",{rage:$.cost})'))
    patch('019387',say('event("wheelRoll",{item:R.at($.data,"itm"+R.str($.slot))})'))
    patch('019404',say('event("highStakes",{base:$.base,rolled:$.rolled})'))
  }
  if(unit==='revattr.func'){
    patch('023076',say('event("attrEnchant",{trait:'+gold('R.at($.itemspkinfo,R.at($.pa,"skill_c3_enchant_ex"))')+'})','lime'))
    patch(/"ivlog".*、/,line=>line.trim().replace('"、"','event("list")'))
    patch('023084',say('event("attrFail",{traits:R.str($.ivlog)})'))
    patch('023147','R.modify(R.child(R.slot($,"pa"),"log_save"),".",event("attrSpark",{actor:R.at($.pd,"name")}));')
    const amount=gold('$.actual_damage')
    patch(/019441.*actual_damage/,say('event("attrSplash",{target:R.at($.player,"name"),amount:'+amount+'})'))
    patch('023172','c.f.logsave(R.at($.player,"pid"),$.now,'+red('event("attrSurge",{actor:R.at($.pa,"name"),amount:'+amount+'})')+'+"<br>","c");')
  }
  if(unit==='itemmix.func'){
    const parts=gold('$.itmstr'),result=gold('$.itm0')
    patch('022732',say('event("mixNoMatch",{parts:'+parts+'})'))
    patch('022736',say('event("mixNoItem",{slot:$.val})',undefined,false))
    patch('007490',say('($.tpstr?event("mixSpecial",{type:$.tpstr,parts:'+parts+',result:'+result+'}):event("mixProduct",{parts:'+parts+',result:'+result+'}))'))
    patch('022740',say('event("mixThaw",{item:$.other})'))
    patch('022747',say('event("mixExtra",{item:'+gold('R.at($.extra,0)')+'})'))
  }
  if(unit==='club25.items'){
    const item=gold('$.safe_item'),damage=shade('$.damage','dmg')
    patch('019444',say('event("snareBite",{item:'+item+',maker:'+gold('$.safe_maker')+'})+"<br>"+event("snareBitten",{damage:'+damage+'})'))
    for(const [id,key] of [['019449','snarePoison'],['019450','snareBlast'],['019451','snareClick']])
      patch(id,say('event("'+key+'",{item:'+item+',damage:'+damage+'})'))
    patch('019455',say('(R.bool($.new_poison)?event("snareMist",{effect:'+shade('event("snareEffect")','purple')+'}):event("snareResist"))'))
  }
  if(unit==='search.func'){
    // The failed array_key_exists guard deliberately has no place to look up.
    patch('023447',say('event("moveInvalid")'),2)
    patch('023450',say('event("moveUnsafe",{place:R.str(R.at($.plsinfo,$.moveto))})'),2)
    patch('023460',say('event("siteUnsafe",{place:R.str(R.at($.plsinfo,$.pls))})'))
  }
  if(unit==='fishing.func'){
    patch('020119',say('event("fishMine",{damage:'+red('$.dmg')+'})'))
    patch('020121','$.wound_msg=true;')
    patch('020122',say('event("fishBite",{damage:'+red('$.dmg')+'})'))
    patch('020124',say('event($.wound_msg?"fishWounded":"fishEscape",{item:'+gold('R.at($.p,0)')+'})'))
    patch('020127',say('event("fishChange",{cash:'+gold('$.gain')+'})'))
    patch('020129',say('event("fishFur",{item:'+gold('R.at($.d,0)')+'})'))
    patch('020132',say('event("fishJackpot",{item:'+shade('R.at($.jp,0)','yellow b')+'})'))
    patch('020144',say('event("fishHorizon",{item:'+shade('R.at($.caught,"name")','lime')+'})'))
  }
  if(unit==='vanity_skills.func'){
    patch('019380',say('event("ragePrice",{amount:'+gold('$.ragecost')+'})'),5)
  }
  if(unit==='song.inc'){
    patch('023600',say('event("singDuplicate",{note:$.itm})','yellow'))
    patch('023609',line=>say('event("singMute",{count:'+gold(line.includes('$.data')?'R.at(R.at($.data,"clbpara"),"setsuna_mute")':'R.at($.clbpara,"setsuna_mute")')+'})','cyan'),2)
    patch('023611',say('event("singIncomplete",{count:c.f.count($.segments)})','yellow'))
    patch('023624',say('event("singCollect",{count:c.f.count($.sis_segs)})','yellow'))
  }
  if(unit==='itemmix.func'){
    patch(/\$\.itmstr = R\.copy\(c\.f\.implode\(" ", /,line=>line.trim().replace('implode(" ",','implode(" + ",'))
  }
  if(unit==='ending_routes.func')patch('020019',say('event("ibisArrival")'))
  if(unit==='build_skills.func'){
    const write=(id,body)=>patch(id,'c.f.build_skill_log($.p,event('+body+'));')
    write('019188','"cityLunch",{effect:$.eff,uses:$.k.uses_left}')
    write('019194','"cityMarker",{place:$.pname,left:$.an.sets_left}')
    write('019200','"cityReturn",{place:$.pname,stamina:$.recover}')
    patch(/slot\(\$, "reports"\).*\.tnm/,'R.child(R.slot($,"reports")).value=event("cityBeacon",{place:$.pnm,name:$.tnm,level:R.int($.r.lvl)});')
    patch('019203','$.msg=R.bool($.reports)?event("cityScan",{targets:c.f.implode(event("list"),$.reports)}):"⟪019204⟫";')
    write('019205','"cityScanLeft",{result:$.msg,left:R.int($.c.boon_radar_left)}')
    write('019208','"cityFix",{seed:$.label,repairs:c.f.implode(event("list"),$.fixed)}')
    write('019210','"cityTrap",{amount:$.gain}')
    write('019212','"cityWeld",{durability:$.p.itms0}')
    write('019213','"cityMix",{left:R.int($.c.boon_mix_left)}')
    patch('019221','$.moved_note=$.pnm;')
    patch('019222','c.f.build_skill_log($.p,$.moved_note?event("citySmoke",{place:$.moved_note}):event("cityDoll"));')
    patch('019223','$.lines=R.list([event($.steps>=11?"cityRepairNext":"cityRepairSoon",{steps:Math.max(1,12-$.steps)}),"⟪019225⟫","⟪019226⟫"]);')
  }
  if(unit==='revbattle.func'){
    patch('023224','$.battle_log=event("enemyUnaware",{name:'+red('R.at($.pd,"name")')+'})+"<br>⟪023225⟫<br>";')
  }
  if(!code.includes('import {event}'))lines.unshift('import {event} from "../../../engine/events.mjs"')
  return lines.join("\n")
}
