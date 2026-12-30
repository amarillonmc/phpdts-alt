export type Language='zh-Hans'|'zh-Hant'|'en'
export type Skin='classic'|'mobile'|'nouveau'|'universal'
export type Fields=Record<string,unknown>
export type Method='GET'|'POST'
export interface Request {
  page:string
  method:Method
  get:Fields
  post:Fields
  raw?:string
  ip:string
  userAgent:string
  secure:boolean
  cookies:Record<string,string>
  session?:string
  nonce?:string
  language:Language
  skin:Skin
}
export interface Caller {
  uid:number
  username:string
  group:number
  room:number
  round:number
  ruleset:string
}
export interface Cookie {
  name:string
  value:string
  maxAge?:number
  private?:boolean
}
export interface Response {
  status:number
  type?:string
  data?:string|Uint8Array
  location?:string
  cookies?:Cookie[]
  audience?:{room:number,round:number,kind:string}
  cache?:number
  reload?:boolean
}
export type Call={id:number,request:Request}
export type Answer={id:number,result:Response}|{id:0,ready:boolean}|{id:0,shutdown:true}
export class Notice extends Error {
  status:number
  constructor(code:string,status=400){super(code);this.status=status}
}
export function json(value:unknown,status=200):Response{
  return {status,type:'application/json; charset=utf-8',data:JSON.stringify(value)}
}
export function go(location:string):Response{return {location,status:303}}
export function value(f:Fields,name:string):string{return typeof f[name]==='string'?f[name]:''}
export const textType='text/plain; charset=utf-8'
export const htmlType='text/html; charset=utf-8'
export const cookieName='buffalo.sid'
export const languages:Language[]=['zh-Hans','zh-Hant','en']
export const skins:Skin[]=['universal','classic','nouveau','mobile']
