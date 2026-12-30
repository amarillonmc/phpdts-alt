// Migration-only changes to presentation. No hit, damage, resource,
// turn order or visibility computation is moved across a logging boundary.
import {lineRender} from './line-render.mjs'
import {unbindHint} from './messages.mjs'

export function battleText(file,code){
  const paths=['revcombat','revcombat_extra','revattr','revattr_extra','itemmain']
  const unit=paths.find(name=>file==='include/game/'+name+'.func.php')
  if(!unit)return code
  const {lines,patch,shade,say}=lineRender(file,code)
  const save=(who,body,br=true)=>'R.modify(R.child(R.slot($,"'+who+'"),"logsave"),".",'+body+(br?'+"<br>"':'')+');'
  const pa='R.at($.pa,"nm")',pd='R.at($.pd,"nm")'
  const def='target('+pd+')'
  const weapon='R.at($.pa,"wep")'
  const actor=(key,who,fields='')=>`asActor("${key}",${who},{${fields}})`
  const counter=(key,tone)=>say(actor(key,pd),tone)
  if(unit==='revcombat_extra'){
    const opening=(key,side,tone)=>say('duelOpening("'+key+'",'+pa+','+pd+',"'+side+'")',tone)
    patch('023388',say(actor('duelShout',pa,'target:'+def+',words:R.str(R.at($.pa,"message"))'),'lime'))
    patch('023389','$.w_log = '+shade('event("tauntIn",{enemy:R.str(R.at($.pa,"name")),text:R.str(R.at($.pa,"message"))})','lime')+'+"<br>";')
    patch('023390',line=>opening('duelChase',line.includes('023396')?'attack':'defend'),2)
    patch('023392',opening('duelFirst','defend'))
    patch('023393',opening('duelCover','defend','yellow'),2)
    patch('023397',opening('duelJump','attack'))
    patch('023398',opening('duelRush','attack'))
    patch('023391',opening('duelAttack','defend'))
    const kind='R.at($.itemspkinfo,$.choice)'
    patch('023382',say(actor('duelPaper',pd,'effect:'+kind+',trait:'+shade(kind))))
    patch('023385',save('pd','event("duelPaperLog",{effect:'+kind+'})'))
    for(const [id,key,status] of [['023407','001576','e'],['023413','001602','e'],['023414','001615','p']]){
      patch(id,say('event("duelAfflict",{target:'+def+',status:R.at($.exdmginf,"'+status+'"),skill:"⟪'+key+'⟫"})','yellow'))
    }
    patch('023419',say(actor('duelTakeNone',pa,'target:'+def),'yellow'))
    patch('023421',line=>line.includes('logsave')?
      save('pa','event("duelTake",{target:R.at($.pd,"name"),cash:$.earn})'):
      say('event("duelTake",{target:'+def+',cash:$.earn})','yellow'),2)
    patch('023424',say(actor('duelCalm',pd,'status:R.at($.exdmginf,$.heal_inf)'),'yellow'))
  }
  if(unit==='revattr_extra'){
    const input=shade('R.at($.pd,"wep")','red')
    patch('023174',say(shade('"⟪023174⟫"')+'+"<br>"+'+shade('event("minaTake",{item:'+input+'})','neonblue')))
    patch('023175',say(shade('"⟪023175⟫"')+'+"<br>"+'+shade('event("minaScan",{item:'+input+',slot:'+shade('$.dice2','red')+'})+"<br>⟪019586⟫~”"','neonblue')))
  }
  if(unit==='revattr'){
    patch('019700',say(actor('brutalCost',pa,'number:'+shade('$.hp_d','red')+',type:'+shade('"⟪019702⟫"','red'))))
    patch('023071',say(actor('pierceArmor',pa,'victim:target('+pd+')'),'yellow'),2)
    patch('023075',say(actor('halveDamage',pd,'attacker:target('+pa+')'),'yellow'))
    patch('022986','R.child(R.slot($,"pa"),"bskilllog").value = '+shade(actor('duelSkill',pa,'target:'+def+',skill:$.bsk_name'),'lime')+'+"<br>";')
    for(const [id,k,who,enemy] of [['022987','In','pd','pa'],['022988','Out','pa','pd']])
      patch(id,save(who,'event("duelSkill'+k+'",{name:'+shade('R.at($.'+enemy+',"name")')+',skill:'+shade('$.bsk_name','red')+'})',false))
    patch('019527',say(actor('duelSlow',pd),'red'))
    patch('023156',say(actor('duelSteal',pa,'target:'+def+',skill:"⟪001976⟫",cash:$.loot_money'),'yellow'))
    patch(/exdmginf, \$\.which.*007048/,say(actor('duelWound',pd,'injury:R.at($.exdmginf,$.which)')))
    patch(/event\("elementInflict"/,line=>line.trim().replace('target:R.str(R.at($.pd,"nm"))','target:'+def))
    patch(/event\("elementTraining"/,line=>line.trim().replace('target:R.str(R.at($.pd,"nm"))','target:'+def))
  }
  if(unit==='itemmain'){
    const held='item:'+weapon+',amount:$.hurtvalue'
    patch('019566',line=>say(line.includes('$.hurtvalue')?
      actor('durabilityLoss',pa,held):
      actor('durabilityLoss','$.nm','item:R.at($.pa,$.which),amount:$.x'),'grey'),2)
    patch('019692',say(actor('attackLoss',pa,held),'grey'))
    patch('019696',say(actor('ammoLoss',pa,held),'grey'))
    patch('019694',line=>say(actor(line.includes('022727')?'ammoUse':'weaponUse',pa,held),'grey'),2)
    for(const [id,name] of [['019693','weaponSpent'],['019695','weaponEmpty'],['022726','outOfAmmo'],['022729','outOfArrows']])
      patch(id,say(actor(name,pa,'item:'+shade(weapon,'red'))))
    patch('019698',say(actor('armorSpent','$.nm','item:'+shade('R.at($.pa,$.which)','red'))))
    patch('022728',say('event("newArrows",{item:'+weapon+',amount:c.f.abs($.hurtvalue)})','grey'))
  }
  if(unit==='revcombat'){
    patch('000486',say(actor('duelSwing',pa,'weapon:'+weapon+',move:'+shade('R.at($.attinfo,R.at($.pa,"wep_kind"))')+',target:'+def)))
    patch('019476',counter('duelCounter','red'))
    patch('023353',say('event("duelCarry",{target:'+def+'})','lime'))
    patch('023357',say(actor('duelTitle',pa,'number:$.title_base')))
    patch('023360',say('event("duelTitleAdjust",{number:$.c23_damage})','yellow'))
    patch('023363',say('event("cardSeries",{count:13,hits:R.at($.pa,"hitrate_times")})+(R.bool(R.at($.pa,"hitrate_times"))?"":"⟪023364⟫")'))
    patch('023365',say('event("duelRevive",{skill:"⟪005641⟫",target:'+def+',hp:1})'))
    patch('023368',save('pd','event("lastChance",{skill:"⟪005641⟫",hp:1})'))
    patch('023369',say(actor('duelLost',pd,'target:target('+pa+')'),'red'))
    patch('023371',say('defeated('+pd+','+pa+')','red'))
    patch(/019685.*023356/,say('event("duelTrue",{number:'+shade('$.damage','red')+'})'))
    const logStart=lines.findIndex(l=>l.trim()==='R.modify(R.slot($, "log"), ".", "⟪019685⟫");')
    const logEnd=lines.findIndex(l=>l.includes('⟪006864⟫'))
    if(logStart<0||logEnd<=logStart)throw Error('Missing physical calculation')
    // Route the numerical factors into one field. Multiplication and
    // rounding still happen in their original order.
    let factors=0
    for(let i=logStart+1;i<logEnd;i++){
      const before=lines[i]
      lines[i]=before.replace('R.slot($, "log")','R.slot($, "physicalText")')
      if(lines[i]!==before)factors++
    }
    if(factors!==3)throw Error('Missing physical multipliers')
    patch(/"\.", "⟪019685⟫"\);/,'$.physicalText = "";')
    patch('006864',say('event("duelPhysical",{number:$.physicalText+'+shade('$.damage','red')+'})'))
    // No translated heading participates in the arithmetic or in inserting
    // parentheses around a sum of multiple elemental hits.
    patch(/\$\.elog = \(R\.str\("⟪019685⟫"\) \+ R\.str\(\$\.elog\)\);/,'')
    patch('023358','$.elog = "("+R.str($.elog);')
    patch(/\$\.elog = .*019685.*ex_damage/,'$.elog = R.str($.ex_damage);')
    patch('023359',say('event("duelElements",{number:R.str($.elog)+"＝"+'+shade('$.ex_damage','red')+'})'))
    patch(/019545⟫<span/,say('event("duelTotal",{number:'+shade('$.damage','red')+'})','yellow'))
    const start=lines.findIndex(l=>l.includes('⟪019545⟫'))
    const end=lines.findIndex((l,i)=>i>start&&l.includes('"</span>⟪025703⟫</span><br>"'))
    if(start<0||end-start!==8)throw Error('Missing final attack calculation')
    const indent=lines[start].match(/^\s*/)[0]
    for(let i=start;i<=end;i++)unbindHint(lines[i])
    lines.splice(start,end-start+1,
      indent+'const prefix = $.fd_log==null ? "" : R.str($.fd_log)+"＝";',
      indent+'const change = $.o_damage!=null && !R.eq($.o_damage,$.damage) ? "⟪026052⟫"+R.str($.o_damage)+"⟪026051⟫" : "";',
      indent+say('event("duelTotal",{number:prefix+'+shade('R.str($.damage)+change','red')+'})','yellow'))
  }
  if(!code.includes('import {event}'))lines.unshift('import {event} from "../../../engine/events.mjs"')
  return 'import {asActor,duelOpening,target,defeated} from "../../../engine/combat-text.mjs"\n'+lines.join('\n')
}
