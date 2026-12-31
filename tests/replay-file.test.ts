import {describe,it,expect} from 'vitest'
import type {Recording,ReplayFrame} from '../packages/protocol/replay.ts'
import {batch,openFilm,exportFilm} from '../packages/protocol/replay-file.ts'
const start='2026-03-05T00:00:00.000Z'
const meta=(frames:number):Recording=>({id:'c'.repeat(32),room:0,round:33,actor:'Crimson',mode:'BUFFALO',complete:true,
  started:start,updated:start,frames,published:false,bytes:0})
const frame=(i:number):ReplayFrame=>({action:'move',at:10*i,place:'紅暮／隱藏區 🌧️',weather:'雨',club:'',pose:'',tactic:'',
  stats:{hp:433-i},gear:[{slot:'wep',name:'午餐',count:'∞',effect:3}],log:[{t:'∞\n",]}\n🐦'+i,tone:'gold'}],prompt:[]})
const source=(n:number)=>Array.from({length:n},(_,i)=>frame(i))
describe('local replay JSON',()=>{
  it.each([1,50,51,100,123])('retains the original format and indexes %i frames by byte position',async n=>{
    const rows=source(n+1)
    const recording=meta(n)
    const file=await exportFilm(recording,async i=>rows.slice(i,i+batch))
    const expected={format:'buffalo.replay/1',recording,frames:rows.slice(0,n)}
    expect(JSON.parse(await file!.text())).toEqual(expected)
    for(const input of [file!,new Blob([JSON.stringify(expected)]),new Blob([JSON.stringify(expected,null,2)])]){
      const film=await openFilm(input)
      expect(film.recording).toEqual(recording)
      for(let i=Math.floor((n-1)/batch)*batch;i>=0;i-=batch)expect(await film.read(i)).toEqual(rows.slice(i,Math.min(i+batch,n)))
    }
  })
  it('handles a four-byte character crossing the chunk boundary',async()=>{
    const rows=source(51)
    for(let i=0;i<48;i++)rows[i].log[0].t='🪶'.repeat(6157)+'芒'
    const file=await exportFilm(meta(rows.length),async i=>rows.slice(i,i+batch))
    expect(file!.size).toBeGreaterThan(1048576)
    const film=await openFilm(file!)
    expect(await film.read(batch)).toEqual([rows.at(-1)])
    expect(await film.read(0)).toEqual(rows.slice(0,50))
  })
  it('cancels partial export and rejects an incomplete or malformed later page',async()=>{
    const rows=source(51)
    const load=async(i:number)=>rows.slice(i,i+batch)
    expect(await exportFilm(meta(51),load,()=>false)).toBeUndefined()
    await expect(exportFilm(meta(52),load)).rejects.toThrow()
    const file=await exportFilm(meta(51),load)
    await expect(openFilm(file!.slice(0,-2))).rejects.toThrow()
    await expect(openFilm(new Blob([(await file!.text()).replace('"at":500','"at":"bad"')]))).rejects.toThrow()
  })
})
