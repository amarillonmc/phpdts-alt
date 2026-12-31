import {events} from '../../packages/engine/events.mjs'
import {languages,type Language} from './contracts.ts'

type Pair={fields:string[],text:string[]}
const slots=/\{(\w+)\}/g
const wire=/(⟪|\\+u27ea|%e2%9f%aa)r(\d{5})(?:⟫|\\+u27eb|%e2%9f%ab)/giu
export class EventText{
  private readonly codes=new Map<number,Pair>()
  constructor(table:Record<string,string[]>){
    for(const [name,[id,keys]] of Object.entries(events)){
      const fields=keys?keys.split(' '):[]
      const expected=[...fields].sort().join(' ')
      if(this.codes.has(id)||id<=0||id>=99999)throw Error('Invalid event ID '+name)
      const row=table[name]
      if(!Array.isArray(row)||row.length!==languages.length)throw Error('Missing event '+name)
      const text=row.map(value=>{
        if(typeof value!=='string'||value.trim()===''||value.length>800||
          /[<>{}\u0000-\u001f\u007f\u2028\u2029\\\x60⟪⟫⟦⟧⟬⟭]/u.test(value.replace(slots,''))||
          Array.from(value.matchAll(slots),m=>m[1]).sort().join(' ')!==expected)
          throw Error('Invalid event text or fields for '+name)
        if(fields.includes('highlight')&&fields.includes('close')&&value.indexOf('{highlight}')>value.indexOf('{close}'))
          throw Error('Mismatched emphasis in '+name)
        return value.replace(/'/g,'’').replace(/"/g,'”')
      })
      this.codes.set(id,{text,fields})
    }
  }
  // Each separator is reserved by the same input guard as regular labels.
  // Read once, without regex backtracking across arbitrary HTML or JSON.
  render(input:string,lang:Language){
    const locale=languages.indexOf(lang)
    // A structured place name can occur inside an action or a headline.
    // Keep nested translations inside their own argument. Plain strings
    // are copied once, and are never reparsed as template instructions.
    type Open={pair:Pair,escaped:boolean,adjacent:boolean,values:string[],pending:string}
    const stack:Open[]=[]
    let cursor=0,output='',sentenceEnd=-1
    for(const m of input.matchAll(wire)){
      const code=Number(m[2]),offset=m.index
      const parent=stack.at(-1),text=input.slice(cursor,offset)
      cursor=offset+m[0].length
      if(code!==0&&code!==99999){
        if(stack.length>=16)throw Error('Too many nested messages')
        const pair=this.codes.get(code)
        if(!pair)throw Error('Unknown event '+code)
        if(parent)parent.pending+=text
        else output+=text
        // Only join complete translated sentences that touch in the wire
        // format. Preserve all literal text, usernames and identifiers.
        const adjacent=sentenceEnd===offset
        stack.push({pair,escaped:m[1]!.startsWith('%'),adjacent,values:[],pending:''})
        continue
      }
      if(!parent)throw Error('Unmatched event boundary')
      const {pair,values}=parent
      if(pair.fields.length||text||parent.pending||!code)values.push(parent.pending+text)
      parent.pending=''
      if(!code)continue
      if(values.length!==pair.fields.length)throw Error('Unexpected event arity')
      const template=pair.text[locale]!
      const write=(s:string)=>parent.escaped?encodeURIComponent(s):s
      let n=0,value=parent.adjacent&&/^[A-Z(“\[]/.test(template)?write(' '):''
      for(const token of template.matchAll(slots)){
        value+=write(template.slice(n,token.index))+values[pair.fields.indexOf(token[1]!)]
        n=token.index+token[0].length
      }
      value+=write(template.slice(n))
      if(lang==='en'&&/[.!?…]$/.test(template))sentenceEnd=cursor
      stack.pop()
      const outer=stack.at(-1)
      if(outer)outer.pending+=value
      else output+=value
    }
    if(stack.length)throw Error('Unclosed event')
    return output+input.slice(cursor)
  }
}
