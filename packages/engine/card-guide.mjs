import * as R from './values.mjs'
import {jsonStringify} from './codecs.mjs'

// A card can carry nested effects separated by semicolons. Only the outer
// level corresponds to individual glossary rows.
export function effects(ops){
  let depth=0,from=0
  const out=[]
  for(let i=0;i<ops.length;i++){
    if(ops[i]==='(')depth++
    else if(ops[i]===')')depth--
    else if(!depth&&ops[i]===';'){
      if(ops.slice(from,i).trim())out.push(ops.slice(from,i).trim())
      from=i+1
    }
    if(depth<0)throw Error('Unbalanced effect arguments')
  }
  if(depth)throw Error('Unbalanced effect arguments')
  if(ops.slice(from).trim())out.push(ops.slice(from).trim())
  return out
}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;')
const json=x=>jsonStringify(x,271)
const languageIndex={'zh-Hans':0,'zh-Hant':1,en:2}
// Stable IDs for Combo, Resonance, Mastery, Miracle, Hoard and Ambush.
const unlockable=new Set(['k055','k046','k083','k086','k089'])
const ambush='k072'
function compile(card,bindings){
  const {ops,...info}=card
  const tokens=effects(ops)
  const resColors=new Set()
  let relay=null,combo=null,unlocks=false,trap=false
  const rows=tokens.map(op=>{
    const code=op.replace(/\s+/g,'')+(op==='surge_hand'&&card.pair===134?'@spell':'')
    const entry=bindings[code]
    if(!Array.isArray(entry))throw Error('Unknown effect on card '+card.id)
    if(entry.some(k=>unlockable.has(k)))unlocks=true
    if(entry.includes(ambush))trap=true
    const match=/^combo(?:\((\d+),|_(\d+)_)/.exec(code)
    if(match)combo=Math.min(Number(match[1]??match[2]),combo??Infinity)
    const color=/^resonance\(([^,]+),/.exec(code)
    if(color)resColors.add(color[1])
    const price=/^relay\((ALL|[WRYGB]),(\d+),/.exec(code)
    if(price&&!relay)relay={color:price[1],cost:Number(price[2])}
    return entry
  })
  return {info:{...info,combo_min:combo,res_colors:[...resColors],escort:tokens.includes('escort'),
    refactor:ops.includes('refactor('),relay,unlocks,ambush:trap},rows}
}
export class CardGuide{
  #cards
  #labels
  #cache=new Map()
  constructor(library,read){
    const cards=R.plain(library.table('FCG/base/cards','cards'))
    const bindings=read('card-effects.json')
    this.#labels=read('ui/card-effects.json')
    this.#cards=cards.map((card,id)=>{
      if(card.id!==id||!Number.isInteger(card.pair)||typeof card.ops!=='string')throw Error('Invalid card '+id)
      const row=compile(card,bindings)
      for(const [key,...tags] of row.rows){
        for(const k of [key+'.label',key+'.text',...tags]){
          const t=this.#labels[k]
          if(!Array.isArray(t)||t.length!==3||!t.every(s=>typeof s==='string'&&s.length>0))throw Error('Missing card caption '+k)
        }
      }
      return row
    })
  }
  serialize(language){
    if(this.#cache.has(language))return this.#cache.get(language)
    const caption=id=>this.#labels[id][languageIndex[language]??0]
    const cards=this.#cards.map(({info,rows})=>{
      const glossary=rows.map(([key,...tags])=>({label:caption(key+'.label'),text:caption(key+'.text'),keywords:tags.map(caption)}))
      const rules=language==='en'?glossary.map(g=>g.text).join(' '):glossary.map(g=>g.text.replace(/。$/,'')).join('；')+'。'
      const short_rules=escape(glossary.map(g=>'【'+g.label+'】').join(' ')).replace(/(\d+(?:\.\d+)?)/g,'<strong class="fcg-num">$1</strong>')
      return {...info,rules,short_rules,glossary}
    })
    const body=json(cards)
    this.#cache.set(language,body)
    return body
  }
  #opponents
  // Only accept the viewer-oriented response after fcg_public_side has
  // hidden the opponent's hand, traps and both players' deck order.
  replay(c,m){
    if(!m.id||!m.sides?.[0]||!m.sides[1])return
    const values=a=>['W','R','Y','G','B'].map(color=>R.int(a?.[color]))
    const card=id=>{
      const info=this.#cards[R.int(id)]?.info
      return {id:R.int(id),name:R.str(info?.name),color:R.str(info?.color)}
    }
    const side=(s,done,enemy)=>{
      const monster=s.monster,field=s.field
      return {
        hp:R.int(s.hp),attack:R.int(s.atk),defense:R.int(s.def),done:R.bool(done),
        deck:R.int(s.deck_count),hand:enemy?R.int(s.hand_count):R.size(s.hand),
        energy:values(s.energy),growth:values(s.gen),
        monster:monster?{...card(monster.id),hp:R.int(monster.hp),attack:R.int(monster.atk),defense:R.int(monster.def)}:null,
        field:!field?null:field.hidden||enemy&&field.kind==='trap'?'hidden':{...card(field.id),turns:R.int(field.turns)}
      }
    }
    const self=m.sides[0]
    this.#opponents??=R.plain(c.f.fcg_opponents())
    const name=m.names?.[1]??this.#opponents[m.opponent]?.name
    const board={
      kind:m.live?'live':m.draft?'draft':m.pvp?'mirror':m.hard?'hard':'practice',
      turn:R.int(m.turn),result:m.result??null,opponent:R.str(name),
      self:side(self,m.my_turn_done,false),opponentSide:side(m.sides[1],m.opp_turn_done,true),
      hand:R.keys(self.hand).map(i=>({...card(self.hand[i]),cost:R.int(self.costs?.[i])}))
    }
    return {match:R.str(m.id),board,lines:R.vals(m.log).slice(-8).map(R.str),command:R.str(c.globals.input?.action??'status')}
  }
  bootstrap(c,state,csrf,shop){
    // Only the public card definitions are reused. The player, shop offers,
    // revision, room titles, unlocks and request token are always read afresh.
    const f=c.f
    const opponents=R.vals(f.fcg_opponents()).map(o=>{
      const {deck,...visible}=R.plain(o)
      return visible
    })
    const emotes=R.vals(f.glob('/img/emoticons/*.png')).map(file=>f.basename(file,'.png'))
    const fields=[
      ['state',state],['csrf',csrf],['shop',shop],['opponents',opponents],
      ['quiz_defs',f.fcg_quiz_definitions()],['starter_decks_meta',f.fcg_color_starter_decks()],
      ['bgm',f.fcg_load_bgm_config()],['emotes',emotes],['catalog',f.array_values(f.fcg_catalog())],
      ['draft_tiers',f.fcg_draft_tiers()],['titles',R.plain(c.globals.titles_list,true)],['stickers',R.plain(f.fcg_stickers(),true)]
    ]
    return '{"cards":'+this.serialize(c.options.language)+','+fields.map(([k,v])=>'"'+k+'":'+json(v)).join(',')+'}'
  }
}
