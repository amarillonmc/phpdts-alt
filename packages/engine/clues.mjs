// Private marker for the material drawn by the room. Distinct from ordinary
// item references so no generic renderer substitutes the answer into a hint.
export function roseHint(material){
  const found=/^⟦i(\d{5})⟧$/u.exec(material)
  if(!found)throw Error('Royal Rose requires a catalog item')
  // A named prefix cannot collide with any one-letter catalog key,
  // in particular the q00001…q00010 handbook captions.
  return '⟪rose'+found[1]+'⟫'
}

export function roseMask(label,language){
  const letters=Array.from(label)
  if(language!=='en')return letters.map(x=>x==='红'||x==='紅'?x:'＊').join('')
  // Preserve word boundaries. Pink Daisy, Pomegranate Juice and Flaming
  // Lips have no literal "Red" in English. Use a single initial consistently.
  const exposed=letters.findIndex(ch=>/\p{L}/u.test(ch))
  return letters.map((ch,i)=>i===exposed&&letters.length>1||ch===' '?ch:'＊').join('')
}
