// Edit presentation statements only. The occurrence check detects any layout
// drift from the fixed BUFFALO input and stale message bindings.
import {unbindHint} from './messages.mjs'
export function lineRender(file,code){
  const lines=code.split('\n')
  function patch(match,change,count=1){
    const hits=[]
    for(const [i,line] of lines.entries())if(
      typeof match==='string'?line.includes('⟪'+match+'⟫'):match.test(line))hits.push(i)
    if(hits.length!==count)throw Error(file+' '+match+' found '+hits.length+', expected '+count)
    for(const i of hits){
      const old=lines[i]
      const text=typeof change==='function'?change(old):change
      if(text===undefined||text===old.trim())throw Error('Unchanged '+match)
      unbindHint(old.replace(/⟪\d{6}⟫/g,m=>text.includes(m)?'':m))
      lines[i]=text?old.match(/^\s*/)[0]+text:''
    }
  }
  const shade=(expression,tone='yellow')=>`'<span class="${tone}">'+R.str(${expression})+'</span>'`
  const say=(body,tone,br=true)=>'R.modify(R.slot($,"log"),".",'+(tone?shade(body,tone):body)+(br?'+"<br>"':'')+');'
  return {lines,patch,shade,say}
}
