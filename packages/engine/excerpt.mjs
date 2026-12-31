// Stop on a field boundary if the source hits a frame budget in the middle
// of an event. A dangling parameter must never swallow the next message.
export function clipText(s,limit){
  const prefix=s.slice(0,limit)
  let open=-1,depth=0
  if(prefix.includes('⟪r'))for(const m of prefix.matchAll(/⟪r(\d{5})⟫/g)){
    if(m[1]==='99999'){
      if(--depth===0)open=-1
    }else if(m[1]!=='00000'&&depth++===0)open=m.index
  }
  let safe=open===-1?prefix:prefix.slice(0,open)
  safe=safe.replace(/(?:[⟪⟦⟬][^⟪⟫⟦⟧⟬⟭]{0,25}|⟪\d{6}⟫~\d{0,14})$/u,'').replace(/[\ud800-\udbff]$/,'')
  if(safe.length===s.length)return safe
  if(safe.length===limit)return safe
  return safe+'…'
}

// The Review skill uses a 240-code-point allowance. The replay has a
// separate UTF-16 budget. Both carry the same language-independent events.
export function clipReview(value){
  let count=0,end=0
  for(const char of value){
    if(++count>240)break
    end+=char.length
  }
  return clipText(value,end)
}
