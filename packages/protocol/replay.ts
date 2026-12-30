// The wire format deliberately has no executable markup. Each frame can be
// sought independently. Updating the engine never changes a recorded outcome.
export const tones=new Set('yellow red orange pink green blue lime white cyan gold purple grey gray b3 danger heal'.split(' '))
export type Run={t:string,tone?:string}
export interface ReplayFrame {
  at:number
  action:string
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
