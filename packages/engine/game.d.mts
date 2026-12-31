import type {Projection,Row} from '../storage/projection.ts'
export const routes:Set<string>
export interface Context {
  globals:Record<string,unknown>
  roomInstance?:string
  liftCursor?:string
  liftChoice?:{step:number;letter:string}|{depth:number;choice:number;text:string}
  replayEnding?:string
  replayEndingItem?:string
  replayMatch?:{match:string;board:import('../protocol/replay.ts').CardBoard;lines:string[];command:string}
  replayView?:{pid:number;subject?:string;place?:string;weather?:string;stats:Record<string,number>}
  output:string
  status:number
  headers:Map<string,string>
  cookies:Map<string,{value:string,expires:number,path:string}>
  writes:Map<string,Buffer|null>
  include:(file:string,local?:Record<string,unknown>,once?:boolean,required?:boolean)=>unknown
  f:Record<string,(...args:unknown[])=>unknown>
  options:{principal?:Row}
}
export interface GameRequest {
  page:string
  uid?:number
  skin?:string
  language?:string
  method?:string
  now?:number
  ip?:string
  userAgent?:string
  secure?:boolean
  cookies?:Record<string,string>
  get?:Record<string,unknown>
  post?:Record<string,unknown>
  session?:Record<string,unknown>
  raw?:string
  constants?:Record<string,unknown>
  typedName?:string
  cachedGuide?:boolean
  strict?:boolean
  seed?:number
  locate?:(names:string[],filtered:string)=>string
  findItem?:(item:string,query:string)=>boolean
  passwordChanged?:boolean
  systemRoom?:number
  manage?:(ctx:Context)=>void
}
export class Arena {
  constructor(config?:{root?:string,settings?:Record<string,unknown>,founder?:string,authKey?:string,assets?:Map<string,Buffer|null>,override?:{file:string,body:string}})
  guide:{clear():void}
  clock:{due(row:Row,now:number,bots:boolean):'clock'|'bot/revbotservice'|null}
  settings:Record<string,unknown>
  assets:Map<string,Buffer|null>
  init(view:Projection,now?:number):void
  request(view:Projection,input:GameRequest):Context
}
