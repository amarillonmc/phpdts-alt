// Turn the BUFFALO descriptions into editable trilingual captions once.
// The live server looks up instructions by opcode. It never parses labels.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {Converter} from 'opencc-js'
import {modules} from '../../packages/rules/modules.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import * as R from '../../packages/engine/values.mjs'
const read=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
const write=(file,data)=>fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n')
const converter=Converter({from:'cn',to:'tw'})
const keywords=read('tools/locale/card-keywords.json')
const body=read('tools/locale/card-en.json')
const c=new RuleContext({modules,constants:{GAME_ROOT:'/',IN_GAME:true}})
c.include('include/fcg/engine.php')
c.include('include/fcg/presentation.php')
const f=c.f
const words='resources/ui/card-effects.json',refs='resources/card-effects.json'
const old=fs.existsSync(words)?read(words):{}
const keep=!process.argv.includes('--refresh')
const guide={},content={}
const names={W:'white',R:'red',B:'blue',G:'green',Y:'yellow',ALL:'all colors'}
const grouped=op=>op.replace(/\s+/g,'').replace(/\d+(?:\.\d+)?/g,'#').replace(/([,(])[WRYGB](?=,|\))/g,'$1C')
const normalize=s=>s.replace(/\s+/g,'')
const types=Object.keys(keywords)
const keyword=k=>{
  const id=types.indexOf(k)
  if(id<0)throw Error('Missing keyword '+k)
  return 'k'+String(id).padStart(3,'0')
}
function caption(id,zh,en){
  if(!zh||!en||/[\p{Script=Han}{}]|undefined|NaN/u.test(en))throw Error('Check caption '+id+' / '+en)
  if(content[id]&&content[id][0]!==zh)throw Error('Collision '+id)
  content[id]=keep&&old[id]?old[id]:[zh,converter(zh),en]
}
for(const [cn,en] of Object.entries(keywords))caption(keyword(cn),cn,en)
const split=ops=>R.vals(f.fcg_tokens(ops))
const field=' This takes your only field slot. Discard its previous card.'
const short=s=>s.replace(/[\p{Script=Han}／]+/gu,(key,at)=>{
  if(!keywords[key])throw Error('Untranslated '+key)
  return (/[0-9]/.test(s[at-1]??'')?' ':'')+keywords[key]+(/[\d]/.test(s[at+key.length]??'')?' ':'')
}).replaceAll('：',': ').replace(/\s+/g,' ').replace(/:\s*(?=\/)/g,' ').trim()
function detail(op,card){
  const nested=src=>split(src).map(sub=>detail(sub,card)).join(' ')
  let m
  if(m=/^relay\((ALL|[WRYGB]),\s*(\d+),\s*(.*)\)$/.exec(op)){
    const cost=m[1]==='ALL'?m[2]+' energy in each color':m[2]+' '+names[m[1]]+' energy'
    return 'Relay. On play, if you have '+cost+', spend it automatically for the following bonus. Sunder, ATK and DEF gains, Barrier and buffs resolve before this card’s Strike or Shield Slam. '+nested(m[3])
  }
  if(m=/^countdown\((\d+),\s*(.*)\)$/.exec(op))return 'Countdown '+m[1]+'. Reduce by 1 at each turn end. At zero, discard this field and apply the following effect.'+field+' '+nested(m[2])
  if(m=/^gamble\((.*)\)$/.exec(op))return 'All In. Discard your other card with the lowest current cost, choosing the rightmost on a tie. An empty hand also qualifies. This costs no HP regeneration and can trigger Rebuild. Then apply the following effect. '+nested(m[1])
  if(m=/^refactor\((.*)\)$/.exec(op))return 'Rebuild. If discarded manually or by All In, pay no HP regeneration penalty and apply the following effect for free. '+nested(m[1])
  if(m=/^mastery\(([WRYGB]),\s*(\d+),\s*(.*)\)$/.exec(op))return 'Mastery. Requires at least '+m[2]+' '+names[m[1]]+' production. '+nested(m[3])
  if(m=/^resonance\(([WRYGB]),\s*(.*)\)$/.exec(op))return 'Resonance. Applies if the previous card was '+names[m[1]]+'. '+nested(m[2])
  if(m=/^combo\((\d+),\s*(.*)\)$/.exec(op))return 'Combo. Applies from card '+m[1]+' of this turn onward. '+nested(m[2])
  const key=grouped(op)
  const base=body[key]
  if(!base)throw Error('Missing rule '+op)
  const args=op.match(/\d+(?:\.\d+)?/g)??[]
  const cn=f.fcg_card_rules(R.from({...card,ops:op}))
  const numbers=cn.match(/\d+(?:\.\d+)?/g)??[]
  const color=names[op.match(/[,(]\s*([WRYGB])(?=[,)])/)?.[1]]
  let s=base.replace(/{([\w:]+)}/g,(_,slot)=>{
    if(slot==='color')return color
    if(slot==='pct')return String(Math.round(Number(args[0])*10))
    if(slot.startsWith('z'))return numbers[Number(slot.slice(1))]
    const [arg,noun]=slot.split(':')
    return noun?noun+(Number(args[arg])===1?'':'s'):args[arg]
  })
  if(op==='aura_bug_draw(0)')s='While in play and unfrozen, draw 1 card whenever your opponent plays a non-energy card.'
  if(normalize(op)==='hoard_slides(3,4)')s=s.replace('gain 1 white','gain 2 white')
  if(op==='programmer_husband(2)')s='Set the higher of your opponent’s ATK and DEF to 1, choosing ATK on a tie. Set their ally’s ATK to 1 and their most abundant energy color to 1.'
  if(op==='aura_jojo_grow(2)')s=s.replace('2 ATK','2 ATK, 1 HP and 1 max HP')
  if(key==='clone_monster_stats(#)')s=s.replace(args[0]+'%',String(Math.round(Number(args[0])*100))+'%')
  if(op==='surge_hand'&&card.pair===134)s=s.replace('playing another card','playing a spell')
  if(key==='set_evade(self,#)'&&args[0]==='2')s=s.replace('to 2 damage.','to 1 damage and reflect the original damage back at the attacker.')
  if(key==='trap_set(on_enemy_heavy_hit,mirror_backfire_#)'&&args[0]==='2')s=s.replace('original damage','original damage plus 6')
  if(op==='field_domain(peep_room_2)')s=s.replace(' at turn end.',' and draw 1 card at turn end.')
  if(op==='field_domain(baycity_park_2)')s=s.replace('and 1 DEF.',', gain 1 DEF and recover 2 HP.').replace(' ,',',')
  if(op.startsWith('field_countdown('))s=s.replace(/^Countdown (\d+)\./,'Countdown $1. Reduce by 1 at each turn end.')
  if(op.startsWith('field_'))s+=field
  if(op.startsWith('trap_set('))s='Ambush. Set face down in your only field slot, discarding the previous card. '+s+' Discard after triggering.'
  if(op.startsWith('miracle_')){
    const lock=cn.includes('锁定大成功')
    s+=' Jackpot chance is 50%. Guaranteed if you have less HP than your opponent'+(lock?', Loaded Dice or a jackpot lock.':' or Loaded Dice.')
  }
  return s
}
for(const card of R.plain(f.fcg_cards())){
  const terms=R.plain(f.fcg_card_glossary(R.from(card)))
  split(card.ops).forEach((op,i)=>{
    const code=normalize(op)+(op==='surge_hand'&&card.pair===134?'@spell':'')
    const {label,text,keywords:tags}=terms[i]
    const id=op.split('(')[0]+'_'+createHash('sha256').update(code).digest('hex').slice(0,10)
    if(guide[code]&&content[id+'.text'][0]!==text)throw Error('Effect depends on card '+code)
    guide[code]=[id,...tags.map(keyword)]
    caption(id+'.label',label,short(label))
    caption(id+'.text',text,detail(op,card))
  })
}
write(words,content)
write(refs,guide)
console.log(Object.keys(guide).length,'effects,',Object.keys(content).length,'trilingual entries')
