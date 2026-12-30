type Fields = Record<string,string|number>
export declare function target(name:string):string
export declare function asActor(key:string,actor:string,fields?:Fields):string
export declare function duelOpening(key:string,a:string,d:string,side:'attack'|'defend',fields?:Fields):string
export declare function defeated(dead:string,killer:string):string
