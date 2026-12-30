import {htmlType,type Request,type Response} from './contracts.ts'

const viewport='<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
export function renderPage(req:Request,response:Response){
  if(response.type!==htmlType||typeof response.data!=='string')return response
  let body=response.data
  if(!/<head[\s>]/i.test(body))return response
  // The self-hosted game never loads counters or retired external scripts.
  body=body.replace(/<\/html>\s*<!DOCTYPE html[^]*?\bgaJsHost\b[^]*$/i,'</html>')
    .replace(/<!--\s*Histats\.com\s+START[\s\S]*?Histats\.com\s+END\s*-->/gi,'')
    .replace(/<!--\[if [^>]+>[\s\S]*?<!\[endif\]-->/gi,'')
    .replace(/<script\b[^>]*?\bsrc=["'](?:https?:)?\/\/[^>]+>[\s\S]*?<\/script>/gi,'')
    .replace(/<html\b[^>]*>/i,`<html lang="${req.language}" data-theme="${req.skin}" data-page="${req.page.replace(/[^\w-]/g,'-')}">`)
    .replace(/<input\b[^>]*\btype=["']password["'][^>]*>/gi,s=>s.replace(/maxlength=["']\d+["']/i,'maxlength="256"'))
    .replace(/(<source[^>]*id="gbgm"[^>]+)src=""/gi,'$1')
    .replace(/<img(?=\s+src=['"](?:\.\/)?img\/emoticons\/)/gi,'<img loading="lazy" decoding="async"')
  const head=(/\bname=["']viewport["']/i.test(body)?'':viewport)+
    '<link rel="icon" href="/favicon.ico"><script src="/shell/bridge.js"></script>'
  body=body.replace(/<head(\s[^>]*)?>/i,s=>s+head)
    .replace(/<\/head>/i,'<link rel="stylesheet" href="/shell/base.css">'+(req.skin==='universal'?'<link rel="stylesheet" href="/shell/arena.css"><script defer src="/shell/arena.js"></script>':'')+'</head>')
  return {...response,data:body}
}
