// The wire format deliberately has no executable markup. Each frame can be
// sought independently. Updating the engine never changes a recorded outcome.
export const tones=new Set('yellow red orange pink green blue lime white cyan gold purple grey gray b3 danger heal'.split(' '))
export type Run={t:string,tone?:string}
export type PlayedCard={id:number,name:string,color:string}
export type CardSide={
  hp:number;attack:number;defense:number;done:boolean
  deck:number;hand:number;energy:number[];growth:number[]
  monster:(PlayedCard&{hp:number;attack:number;defense:number})|null
  field:(PlayedCard&{turns:number})|'hidden'|null
}
export type CardBoard={
  kind:'practice'|'hard'|'live'|'mirror'|'draft'
  turn:number
  result:'win'|'loss'|'draw'|null
  opponent:string
  self:CardSide
  opponentSide:CardSide
  hand:(PlayedCard&{cost:number})[]
}
export interface ReplayFrame {
  at:number
  action:string
  subject?:string
  board?:CardBoard
  place:string
  weather:string
  club:string
  pose:string
  tactic:string
  stats:Record<string,number>
  gear:Array<{slot:string,name:string,effect:number,count:number|'∞'}>
  log:Run[]
  prompt:Run[]
}
export interface Recording {
  id:string
  actor:string
  versus?:string
  table?:CardBoard['kind']
  room:number
  round:number
  mode:string
  started:string
  updated:string
  complete:boolean
  published:boolean
  frames:number
  bytes:number
}
export interface Film {
  format:'buffalo.replay/1'
  recording:Recording
  frames:ReplayFrame[]
}

// Local files may predate card replays. Only the optional board can select
// card art, and the renderer always constructs its own numeric asset path.
export function validBoard(b:CardBoard){
  const n=Number.isSafeInteger
  const card=(k:PlayedCard)=>k&&n(k.id)&&k.id>=0&&k.id<470&&typeof k.name==='string'&&/^[WRYGB]$/.test(k.color)
  const five=(a:number[])=>Array.isArray(a)&&a.length===5&&a.every(n)
  const side=(s:CardSide)=>s&&[s.hp,s.attack,s.defense,s.deck,s.hand].every(n)&&typeof s.done==='boolean'&&
    five(s.energy)&&five(s.growth)&&
    (s.monster===null||card(s.monster)&&[s.monster.hp,s.monster.attack,s.monster.defense].every(n))&&
    (s.field===null||s.field==='hidden'||card(s.field)&&n(s.field.turns))
  return b&&n(b.turn)&&['practice','hard','live','mirror','draft'].includes(b.kind)&&
    ['win','loss','draw',null].includes(b.result)&&typeof b.opponent==='string'&&side(b.self)&&side(b.opponentSide)&&
    Array.isArray(b.hand)&&b.hand.length<=512&&b.hand.length===b.self.hand&&b.hand.every(k=>card(k)&&n(k.cost))
}
