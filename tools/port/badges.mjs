import {unbindHint} from './messages.mjs'

// A student number, the room suffix and a calendar day all used 号. Keep
// each layout and give the translator control of the entire expression.
export function displayBadges(file,code){
  const before=code
  const badge=(gd,n)=>'event("arenaNumber",{sex:R.str(R.at($.sexinfo,'+gd+')),n:R.str('+n+')})'
  const change=(pattern,make)=>{
    const rows=[...code.matchAll(pattern)]
    if(!rows.length)throw Error('Missing number in '+file)
    code=code.replace(pattern,(line,...args)=>{
      unbindHint(line)
      return make(line,...args)
    })
  }
  if(file==='api.php'){
    change(/"title", \(R\.str\(R\.at\(\$\.sexinfo,[^\n]*⟪000055⟫"\),/g,
      line=>'"title", '+(line.includes('$.tdata')?badge('$.tdata.gd','$.tdata.sNo'):badge('$.w_gd','$.w_sNo'))+',')
  }else if(file==='include/init.func.php'){
    change(/\.value = [^\n]*⟪024325⟫[^\n]*;/g,()=>'.value = "("+'+badge('$.pa.gd','$.pa.sNo')+'+")";')
    code=code.replaceAll('"？？？"','event("obscured")')
  }else if(file==='include/game/revbattle.func.php'){
    code=code.replaceAll('"？？？"','event("obscured")')
  }else if(/^gamedata\/templates\/[13]_(?:battle_rev|validover)\.tpl\.php$/.test(file)){
    const actor=file.includes('battle_rev')?'$.sdata.':'$.'
    change(/c\.emit\(R\.at\(\$\.sexinfo,[^\n]+\n\s*c\.emit\([^\n]*sNo[^\n]*\n\s*c\.emit\("⟪000055⟫/g,
      ()=>'c.emit('+badge(actor+'gd',actor+'sNo')+');\n  c.emit("')
  }else if(/^gamedata\/templates\/[123]_index\.tpl\.php$/.test(file)){
    change(/⟪014501⟫"\);\s+c\.emit\(\$\.groomid\);\s+c\.emit\(" ⟪000055⟫/g,
      ()=>'");\n    c.emit(event("currentRoomNo",{id:$.groomid}));\n    c.emit("')
  }else if(file==='include/roommng.func.php'){
    change(/\("⟪024601⟫ " \+ R\.str\(\$\.rkey\) \+ " ⟪000055⟫<br>"\)/g,
      ()=>'event("closedRoomNo",{id:$.rkey})+"<br>"')
  }else if(file==='bot/revbot.func.php'||/^gamedata\/ruleset\/(?:ACBRA_2009|ACDTS_2011|ACDTS_298SP4(?:_AR)?)\/valid\.php$/.test(file)){
    change(/\(R\.str\(R\.at\(\$\.sexinfo, \$\.gd\)\) \+ (?:" " \+ )?R\.str\(\$\.sNo\) \+ " ?⟪000055⟫"\)/g,
      ()=>'event("newsBadge",{gender:R.str(R.at($.sexinfo,$.gd)),number:R.str($.sNo)})')
  }
  if(before!==code&&!code.includes('import {event}')){
    const root='../'.repeat(file.split('/').length)
    code='import {event} from "'+root+'engine/events.mjs"\n'+code
  }
  return code
}
