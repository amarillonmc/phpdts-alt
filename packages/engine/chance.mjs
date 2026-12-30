// The draft format stores an MT19937 seed. Keep its stream compatible with the
// existing FCG deck generator. Live matches use a fresh server-side stream.
import {randomBytes} from 'node:crypto'
import {int} from './values.mjs'
class DraftStream {
  constructor(seed){
    this.state=new Uint32Array(624)
    this.state[0]=seed
    for(let i=1;i<624;i++){
      const n=this.state[i-1]
      this.state[i]=Math.imul(1812433253,n^(n>>>30))+i
    }
    this.index=624
  }
  next(){
    const a=this.state
    if(this.index===624){
      for(let j=0;j<624;j++){
        const y=(a[j]&0x80000000)|(a[(j+1)%624]&0x7fffffff)
        a[j]=a[(j+397)%624]^(y>>>1)^((y&1)?0x9908b0df:0)
      }
      this.index=0
    }
    let y=a[this.index++]
    y^=y>>>11
    y^=(y<<7)&0x9d2c5680
    y^=(y<<15)&0xefc60000
    y^=y>>>18
    return y>>>0
  }
}
export function chance({seed,tape,onRoll}={}){
  let stream=seed==null?null:new DraftStream(seed),pool,index=0,pos=0
  function raw(){
    if(stream)return stream.next()
    if(!pool||index>=pool.length){pool=randomBytes(1024);index=0}
    const n=pool.readUInt32LE(index)
    index+=4
    return n
  }
  function random(min,max) {
    let v
    const whole=min==null
    min=int(min)
    max=whole?0x7fffffff:int(max)
    if(max<min)[min,max]=[max,min]
    if(tape){
      v=tape[pos++]
      if(!Number.isInteger(v)||v<min||v>max)throw Error('Roll outside range at '+(pos-1)+' ['+min+', '+max+']')
    }else if(whole)v=raw()>>>1
    else{
      const width=max-min+1
      if(width>0x100000000){
        const next=()=>raw()%0x200000*0x100000000+raw()
        const threshold=0x20000000000000-0x20000000000000%width
        let n=next()
        while(n>=threshold&&threshold>0)n=next()
        v=n%width+min
      }else{
        let n=raw()
        const threshold=0x100000000-0x100000000%width
        while(n>=threshold)n=raw()
        v=min+n%width
      }
    }
    onRoll?.(v,min,max)
    return v
  }
  return {random,reseed(seed){stream=seed==null?null:new DraftStream(int(seed))}}
}
