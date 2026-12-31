// English needs different case, agreement and word order for the same
// event seen by an attacker, a counterattacker and an observer. Do this
// before rendering names so a person named You remains a third party.
// This pass may edit log writes only. The original effect, conditions,
// random draws, block order and numeric expressions remain in place.
export function impactText(unit,{patch,shade,say}){
  if(unit!=='revattr'&&unit!=='revcombat_extra')return
  const a='R.at($.pa,"nm")',d='R.at($.pd,"nm")'
  const owned=(who,head=false)=>'possessive('+who+','+head+')'
  const own=owned(a),their=owned(d),A=owned(a,true),D=owned(d,true)
  const target='target('+d+')',source='target('+a+')'
  const pairs=o=>'{'+Object.entries(o).map(([k,v])=>k+':'+v).join(',')+'}'
  const text=(k,f={})=>'event("'+k+'",'+pairs(f)+')'
  const role=(who,k,f={})=>'asActor("'+k+'",'+who+','+pairs(f)+')'
  const attack=(k,f)=>role(a,k,f),defend=(k,f)=>role(d,k,f)
  const label=id=>'"⟪'+id+'⟫"'
  const red=expr=>shade(expr,'red')
  function entry(id,phrase,color='yellow',count=1,br=true){
    patch(id,line=>{
      if(!line.includes('R.modify(R.slot($, "log"), ".",'))throw Error('Not a combat log '+id)
      return say(phrase,color,br)
    },count)
  }
  const both={whose:A,enemy:their}
  if(unit==='revattr'){
    entry('022989',text('fieldAlert',{who:source}),'lime')
    const prep=expr=>'R.modify(R.child(R.slot($,"pa"),"skilllog"),".",'+shade(expr)+'+"<br>");'
    patch('022991',prep(attack('strikeAmbush',{target})))
    patch('022993',prep(attack('strikeOpening',{whose:their})))
    const tracer='"⟦i00217⟧"'
    entry('022995',text('weaponLifeline',{whose:A,line:own}),'red')
    entry('022997',attack('traceTry',{tracer,whose:their}))
    entry('022999',text('traceBurst',{tracer,whose:D,hands:own}),'red',2)
    entry('023002',text('traceBlack',{who:source}),'red',2)
    entry('023003',attack('traceHurt'),'red')
    entry('023004',attack('traceHuge'),'red')
    entry('023005',attack('traceSuccess'))
    entry('019522',text('traceChange',{tracer,weapon:red('R.at($.pd,"wep")')})+'+"<br>"')
    entry('023006',role('$.player_name','designatedIgnore',{skill:label('001253'),whose:owned('$.npc_name'),number:0}))
    const field=role('$.mec_owner_nm','fieldEcstasy')+'+" "+'
    entry('023010',field+defend('fieldImmune'),'red')
    entry('023012',field+text('fieldFixed'),'red',2)
    entry('023013',text('fieldLimit',{skill:label('001251'),whose:D,number:200}))
    entry('018917','duelDamage("duelPhysical",'+a+','+d+','+red('$.damage')+')',null)
    entry('023015',text('graceBypass',{whose:A,skill:label('001540')}))
    entry('023016',text('graceBlock',{whose:own,skill:label('001540')}))
    const shield=label('004311')
    entry('023018',text('shieldBlock',{whose:D,shield,attacker:own}),'red',2)
    entry('023020',text('shieldFades',{whose:D,shield}),'red')
    entry('023021',attack('stingAttack',{weapon:'"⟦i00239⟧"',target}))
    entry('023022',text('stingHit',{target,number:350}),'lime')
    entry('023025',text('stingGuard',{whose:their,attacker:source}),'lime')
    entry('023028',text('stingPoison',{target}),'lime')
    entry('019524',text('randomHarm',{number:red('$.damage')}),null)
    entry('023031',text('randomHeal',{target,number:shade('c.f.abs($.damage)','lime')}),null)
    entry('023047',attack('strikeFlurry',{number:'$.sk_dmg'}))
    patch('023048','')
    entry('023049','($.log_sp_cost!=null?'+attack('spiritCost',{cost:'$.log_sp_cost',power:'$.f'})+':'+text('spiritPower',{power:'$.f'})+')',null)
    entry('023054',attack('strikePotential'))
    entry('023055',attack('strikePummel',{target,percent:'$.sk_p'}))
    const boost=(id,name,skill)=>entry(id,text(name,{whose:own,skill:label(skill),percent:'$.sk_p'}))
    boost('023057','strikeBoost','001438')
    boost(/023059.*023058/,'strikeBoost','001447')
    boost('023060','strikeBoost','001456')
    boost('023061','strikeBoost','001666')
    entry('023062',text('strikeReduced',{skill:label('001958'),whose:own}))
    entry('023065',attack('strikeShame',{percent:'$.sk_p'}))
    entry(/023066.*019295/,text('weaponScale',{whose:A,factor:'$.p'}))
    entry(/023067.*019295/,text('accessoryScale',{whose:A,factor:'$.p'}))
    entry('023068',text('strikeThrough',both))
    entry('019666',text('guardFailed',{whose:D}),null)
    entry('019670',text('guardHalf',{whose:D}),null)
    entry('023070',text('guardKind',{whose:D,effect:'R.str(R.at($.itemspkinfo,R.at($.def_kind,R.at($.pa,"wep_kind"))))'}),null)
    entry('023073',text('guardBroken',both),null)
    entry('019703',attack('strikeConfused',{target}),'red',2,false)
    entry('019704',attack('strikeAngry',{target}),'red',2,false)
    entry('023074',text('guardAbsorb',both),'red')
    entry('023077',text('strikeEnchant',{whose:A,element:shade('R.at($.exarr,R.at($.pa,"skill_c3_enchant_ex"))'),percent:'$.exr_gain'}),'lime')
    entry('023078',text('strikeMist',{target:source}),'purple')
    entry('023083',text('elementFailed',{whose:D}),null)
    entry('023085',text('strikeElementBreak',both))
    entry('023087',text('elementPass',both),null)
    boost(/023059.*023096/,'strikeElement','001447')
    boost('023097','strikeElement','001625')
    const seed=label('000120')
    entry(/023099⟫75%/,text('guardSeedScale',{seed,tier:'"I"',whose:their,percent:75}))
    entry(/023099⟫50%/,text('guardSeedScale',{seed,tier:'"II"',whose:their,percent:50}))
    entry('021899',text('guardSeedZero',{seed,tier:'"IV"',whose:their,number:0}))
    entry('023100',text('guardSeedOne',{seed,tier:'"III"',whose:their,number:1}))
    boost('023101','strikeFinal','001348')
    entry('023104',red(label('023103'))+'+" "+'+shade(text('strikeFinal',{skill:label('001355'),whose:own,percent:'$.sk_p'}),'lime'),null)
    boost('023105','strikeFinal','001433')
    entry('023106',attack('strikeFocus'),'lime')
    boost('023107','strikeFinal','001710')
    entry('023108',text('strikeWeaken',{skill:label('001796'),whose:own,percent:'$.sk_p'}),'yellow',2)
    // Percentages and fixed amounts are different stages in BUFFALO.
    for(const [part,key] of [['arb','Body'],['arh','Head'],['ara','Arm'],['arf','Feet'],['art','Charm']]){
      const slot=text('armor'+key)
      const value=tail=>'R.str(R.at(R.at($.pd,"'+part+'para"),"DecreaseDamage'+tail+'"))'
      const ref=tail=>new RegExp('023109.*'+part+'para.*DecreaseDamage'+tail)
      entry(ref('Percentage'),text('armorReduce',{slot,whose:own,percent:value('Percentage')}))
      entry(ref('Raw'),text('armorFlat',{slot,whose:own,amount:value('Raw')}))
    }
    entry('023115',defend('guardSurvive'))
    entry('023116',text('guardLast',{skill:label('001234'),target,hp:1}))
    entry('023119',text('guardMiracle',{skill:label('001236'),target,hp:1}))
    entry('023122',attack('strikeHold'))
    entry('023123',defend('strikeBlackjack',{skill:label('001321'),number:shade('$.sk_dmg')}),null)
    entry('023124',text('blackjackNone',{skill:label('001321')}),null)
    entry('023125',text('carveDamage',{skill:label('001332'),number:'$.sk_dmg'}))
    entry('023126',defend('guardThrow',{weapon:'R.at($.pd,"wep")',number:red('$.offset_dmg')}))
    entry('023128',attack('strikeFragments'),null)
    entry('023129',text('fragmentsBoth',{effect:'R.str(R.at($.exdmginf,R.at($.ex_inf,R.at($.sk_tot,$.i))))'}))
    for(const key of ['rand_hurt_key','key']){
      entry(new RegExp('023130.*\\$\\.'+key+'\\)'),text('fragmentsTarget',{target,effect:'R.str(R.at($.exdmginf,R.at($.hurts,$.'+key+')))'}))
    }
    entry('023131',text('fragmentsDamage',{number:red('$.blaster_dmg')}))
    entry('023132',text('strikeCap',both),'gold')
    entry('019672',text('guardCap',{whose:D}),null)
    entry('019673',text('guardCapFail',{whose:D}),null)
    entry(/023135.*019441/,text('redeemHit',{skill:label('001812'),target,number:red('$.rp_dmg')}))
    entry('023136',attack('redeemMove',{skill:label('001812'),target}))
    entry('023137',attack('strikeBurn',{number:red('$.sk_dmg')}))
    entry('023138',text('strikeWhite',{element:'R.str(R.at($.elements_info,0))',whose:own,number:'R.at($.pa,"bskill_c20_lighting_white_dmg")'}),'mtgcolorless')
    entry('023141',text('guardShield',{skill:label('001184'),whose:their,number:'$.sk_var'}),'lime')
    entry('023142',defend('guardDeflect',{number:'$.sk_var'}))
    entry('023143',text('guardMerc',{merc:'R.at($.mdata,"name")',target,number:'$.max_cover_dmg'}))
    entry('023145',defend('guardSpark'))
    entry('023148',attack('strikeHead',{target}))
    entry(/023066.*AddDamageRaw/,text('weaponFlat',{whose:A,number:'R.at(R.at($.pa,"weppara"),"AddDamageRaw")'}))
    entry(/023067.*AddDamageRaw/,text('accessoryFlat',{whose:A,number:'R.at(R.at($.pa,"artpara"),"AddDamageRaw")'}))
    entry('023151',text('shieldBacklash',{skill:label('001184'),target:source}))
    entry('023152',text('iceBacklash',{skill:label('001511'),whose:own}))
    entry('023154',text('skyFeather',{skill:label('005756'),whose:own,item:'"⟦i00444⟧"',number:72}),null)
    entry('023160',defend('reflectRainbow')+'+"<br>⟪023159⟫"','minirainbow',3)
    const reflected={number:'$.reflected_damage'}
    entry('023165',attack('reflectHit',reflected),'minirainbow')
    entry('023166',attack('reflectCaught',{whose:their}),'minirainbow')
    entry('023170',attack('reflectHurt',reflected))
    entry('023171',text('strikeNuclear',{whose:A}),'red')
  }else{
    const save=(who,expr)=>'R.modify(R.child(R.slot($,"'+who+'"),"logsave"),".",'+expr+'+"<br>");'
    const enemy=shade('R.at($.pd,"name")')
    entry('023372',text('strikeWhatIf',{actor:source,weapon:'R.str(R.at($.weapon,0))'}))
    entry('023402',text('strikeParalyze',{target}))
    patch('023405',save('pa',text('strikeCurrentReport',{target:enemy})))
    entry('023408',defend('guardResist',{skill:label('001576')}))
    entry('023409',text('strikePulse',{target}))
    patch('023412',save('pa',text('strikePulseReport',{target:enemy})))
    entry('023415',defend('guardDoubt',{skill:label('001615')}))
    entry('023416',defend('guardResist',{skill:label('001615')}))
    entry('023417',text('strikeCurse',{skill:label('001965'),target}))
    entry('023426',text('guardGrace',{whose:D,skill:label('001540')}))
    patch('023427',save('pd',shade(text('sparkReport',{name:'R.at($.pa,"name")',place:'$.sp_name'}),'grey')))
    entry('023428',text('sparkRelocate',{target,place:'$.sp_name'}))
    entry('023431',attack('strikePan',{target}),'lime')
    entry('023432',attack('strikeDouble'))
    entry('023433',attack('strikeDash',{target}),'lime')
    entry('023434',attack('strikePunch'),'lime')
    patch('023438','R.child(R.slot($,"pd"),"cannot_counter_log").value='+text('strikeSpare',{target})+'+"<br>⟪023440⟫";')
  }
}
