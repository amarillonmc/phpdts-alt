// Some of the historical subtemplates have sparse array keys. The live
// BUFFALO initializer falls back to the blank base NPC for those keys.
// Only substitute the caption at the display sites. In particular do not
// change any database rows, combat lookups, death checks or loot tables.
export function npcLabels(file,code){
  const init=file==='include/init.func.php'
  const view=/^gamedata\/templates\/[123]_battle_rev\.tpl\.php$/.test(file)
  const combat=/^include\/game\/(?:rev)?(?:battle|combat|combat_extra|attr)\.(?:func|calc)\.php$/.test(file)
  if(!init&&!view&&!combat)return code
  const lines=code.split('\n')
  let substitutions=0
  for(const [i,line] of lines.entries()){
    if(init&&!line.includes('"nameinfo").value = R.copy(R.at($.pa, "name"))'))continue
    if(view&&!line.includes('c.emit(R.at($.tdata, "name"))'))continue
    if(combat&&!/^\s*(?:\$\.(?:nm|w_log|battle_log)\s*=|R\.modify\(R\.(?:slot\(\$,\s*"log"|child\(R\.slot\(\$,\s*"p[ad]"\),\s*"logsave")|R\.child\(R\.slot\(\$,\s*"p[ad]"\),\s*"nm"\)\.value)/.test(line))continue
    lines[i]=line.replace(/R\.at\(\$\.(pa|pd|edata|tdata),\s*"name"\)/g,(expr,ref)=>{
      substitutions++
      return 'npcCaption($.'+ref+')'
    })
  }
  if(!substitutions)return code
  return 'import {npcCaption} from "'+(init?'../..':'../../..')+'/engine/combat-text.mjs"\n'+lines.join('\n')
}
