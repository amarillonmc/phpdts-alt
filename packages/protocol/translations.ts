export const reviewStates=['待校','初稿','待选','沿用','作者','定稿'] as const
export type ReviewState=typeof reviewStates[number]
export const translationSchema='buffalo.translations/1'
export const translationLanguages=['zh-Hans','zh-Hant','en'] as const
export type TranslationLocale=typeof translationLanguages[number]
export type TranslationRow={
  id:string
  group:string
  code:string
  state:ReviewState
  description:string
  revision:string
}&Record<TranslationLocale,string>
export interface TranslationPack {format:typeof translationSchema;rows:TranslationRow[]}

export function reviewIssue(row:TranslationRow,old:TranslationRow){
  if(row.id!==old.id||row.group!==old.group||row.code!==old.code)return '分组、编号和术语代码必须保留'
  if(!reviewStates.includes(row.state))return '请选择有效的审订状态'
  if(typeof row.description!=='string'||row.description.length>1000||row.description.includes('\0'))return '备注应在 1000 字符以内'
  const ui=row.group.startsWith('ui/')
  const placeholders=(v:string)=>(v.match(/\{\w+\}/g)??[]).sort().join('/')
  for(const name of translationLanguages){
    const value=row[name]
    if(typeof value!=='string'||!value.trim()&&value!==old[name])return name+' 不能为空'
    if(value.length>(ui?16384:4096))return name+' 超出长度限制'
    if(/[<>\u0000\u2028\u2029⟪⟫⟦⟧⟬⟭]/u.test(value)||/\\+u27e[67abcd]|%e2%9f%a[67abcd]/i.test(value))return name+' 请只用纯文本'
    if(ui&&placeholders(value)!==placeholders(old[name]))return name+' 请保留原来的参数 '+placeholders(old[name])
    if(!ui&&/[\u0000-\u001f\u007f\\\x60{}]/u.test(value))return name+' 请去掉控制字符、反斜线、反引号或花括号'
  }
  return ''
}
export function different(a:TranslationRow,b:TranslationRow){
  return a.state!==b.state||a.description!==b.description||translationLanguages.some(l=>a[l]!==b[l])
}
