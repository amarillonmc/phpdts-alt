export const olderSets:readonly string[]
export const cardEvents:{opponent_20:6,victory:7,defeat:8}
type Track={name:string,type:'audio/mpeg'|'audio/ogg'}
export class LocalAudio {
  constructor(root:string)
  readonly files:ReadonlySet<string>
  readonly slots:ReadonlyMap<string,Track>
  track(group:string,id:number|string):Track|undefined
  apply(group:string,tracks:Record<string,Record<string,unknown>>,events?:Record<string,string>):void
}
