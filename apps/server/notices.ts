import {htmlType,json,type Language,type Request,type Response,Notice} from './contracts.ts'
import type {Catalog} from './catalog.ts'

export function notice(catalog:Catalog,code:string,lang:Language){
  const messages=catalog.notices
  return (Object.hasOwn(messages,code)?messages[code]:messages.invalid)[lang==='en'?2:lang==='zh-Hant'?1:0]
}
export function failure(req:Request,error:Notice,catalog:Catalog):Response{
  const message=notice(catalog,error.message,req.language)
  if(req.page==='vn_postitem'&&req.method==='POST'&&['recipe_unknown','recipe_ambiguous'].includes(error.message))
    return json({error:message,code:error.message,innerHTML:{vmixprint:message}})
  if(req.page==='login'&&!req.get.is_new||req.method==='GET'&&!req.page.startsWith('v1/')&&req.page!=='command'){
    const [back,home]=['back','home'].map(k=>notice(catalog,k,req.language))
    return {status:error.status,type:htmlType,data:`<!doctype html><html lang="${req.language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BUFFALO</title><link rel="stylesheet" href="/shell/base.css"></head><body class="alert-view"><main><h1>BUFFALO</h1><p role="alert">${message}</p><a href="/" onclick="if(history.length>1){history.back();return false}">${back}</a> · <a href="/">${home}</a></main></body></html>`}
  }
  return json({error:message,code:error.message,info:message,innerHTML:{info:message,notice:message,roomerror:message}},
    ['register','user','valid'].includes(req.page)&&error.status<500?200:error.status)
}
