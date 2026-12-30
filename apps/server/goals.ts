// Each slot corresponds to text on one side of an original, fixed formatting
// tag. Captions are kept plain, so quoting a tooltip or serializing it to JSON
// never introduces markup supplied by a translator.
type Labels=Record<string,string>
const symbols=/\{(\w+)\}/g
const boundaries=/\{(?:hi|end|br)\}/g
function syntax(text:string){
  return [text.match(boundaries)?.join(''),text.match(symbols)?.sort().join('')].join(':')
}
export function attachGoals(data:Record<string,string[]>,targets:Labels[]){
  for(const [id,row] of Object.entries(data)){
    if(!/^[ah]\d{3}_\d$/.test(id)||!Array.isArray(row)||row.length!==targets.length)throw Error('Invalid goal '+id)
    const prefix=(id[0]==='h'?'h':'g')+id.slice(1,4)+id.slice(5)
    for(const [i,t] of row.entries()){
      if(typeof t!=='string'||!t||t.length>4096||/[<>\u0000-\u001f\u007f\\\x60⟦⟧⟪⟫⟬⟭\u2028\u2029]/.test(t)||
         /[{}]/.test(t.replace(symbols,''))||syntax(t)!==syntax(row[0]!))throw Error('Invalid goal text '+id)
      const labels=targets[i]!
      const slots=t.replaceAll("'",'’').replaceAll('"','”').split(boundaries)
      if(slots.length>10||slots.length<3)throw Error('Invalid goal shape '+id)
      for(const [position,slot] of slots.entries()){
        labels[prefix+position]=slot.replace(symbols,(_,key:string)=>{
          if(!/^[is]\d{5}$/.test(key)||labels[key]===undefined)throw Error('Missing object '+id+'/'+key)
          return labels[key]!
        })
      }
    }
  }
}
