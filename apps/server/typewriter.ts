// Start, complete, erase and blank times as a percentage of the BUFFALO cycle.
// Keep those beats when the number of graphemes changes in a translation.
const timing=[
  [0,4.52196,11.56331,15.18088],
  [18.41085,22.93282,29.97416,33.59173],
  [36.82171,41.34367,48.38501,52.00258],
  [55.23256,58.78553,65.82687,68.66925],
  [71.89922,74.4832,81.52455,83.59173],
  [86.82171,88.43669,95.47804,96.77003]
] as const
const graphemes=new Intl.Segmenter('und',{granularity:'grapheme'})
const cssString=(s:string)=>'"'+s.replace(/["\\<>\x00-\x1f\x7f]/g,c=>'\\'+c.codePointAt(0)!.toString(16)+' ')+'"'

export function typewriter(rows:Record<string,string[]>,index:number){
  const frames:string[]=[]
  const texts:string[]=[]
  function add(at:number,text:string){
    frames.push(Number(at.toFixed(5))+'%{content:'+cssString('\u200b'+text)+'}')
  }
  for(const [i,[start,full,erase,end]] of timing.entries()){
    const s=rows['line'+(i+1)]?.[index]
    if(typeof s!=='string'||!s.trim()||s.length>152)throw Error('Invalid typewriter line '+i)
    const chars=Array.from(graphemes.segment(s),v=>v.segment)
    texts.push(s)
    for(let j=0;j<chars.length;j++){
      const progress=j/Math.max(1,chars.length-1)
      add(start+(full-start)*progress,chars.slice(0,j+1).join(''))
    }
    for(let j=0;j<chars.length;j++){
      const progress=j/Math.max(1,chars.length-1)
      add(erase+(end-erase)*progress,chars.slice(0,chars.length-1-j).join(''))
    }
  }
  add(100,'')
  return '.typewritersong::before{content:'+cssString(texts[0]!)+
    ';white-space:break-spaces;animation:bf-type 30.96s steps(1,end) 1s infinite}'+
    '.typewritersong::after{content:"";display:inline-block;padding-right:.1ch;border-right:1ch solid currentColor;animation:bf-caret .75s linear 1s infinite}'+
    '@keyframes bf-type{'+frames.join('')+'}@keyframes bf-caret{75%{border-color:transparent}}'+
    '@media(prefers-reduced-motion:reduce){.typewritersong::before,.typewritersong::after{animation:none}.typewritersong::after{display:none}}'
}
