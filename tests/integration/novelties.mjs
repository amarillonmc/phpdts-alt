import assert from 'node:assert/strict'
import {playSolo,inventory,contents,token} from './solo.mjs'

const prism=token('i02068'),candy=token('i02664')
const serial=i=>JSON.stringify({serial:i})
const gear=(id,i,sk='')=>[token('i'+id),'Y',1,'1',sk,serial(i)]
const before=i=>'51734062'+Array.from({length:8},(_,k)=>(k+8-i)%8<3?7:0).join('')
const slot=(p,i)=>contents(p)[i]
const clear=(p,i)=>assert.deepEqual(slot(p,i),['','',0,'0','',''])

export const novelties=(database,log=()=>{})=>playSolo(database,async t=>{
  const {initial,arrange,row,cmd,advance,text,player,restart}=t
  const base={action:'',bid:0,state:0,inf:'',pls:2,pgroup:0,att:50,def:30,exp:130,
    hp:500,mhp:600,sp:410,msp:800,money:777,rage:150,clbpara:JSON.stringify({
      ...JSON.parse(initial.clbpara),randver1:128,randver2:256,randver3:1024})}
  const give=(items,other={})=>arrange({...base,...inventory(items),...other})
  let commands=0
  const act=async(i,tape=[],drop=false)=>{
    advance(3300)
    const command=(drop?'dropitm':'itm')+i
    const c=await cmd({mode:drop?'itemmain':'command',command},{
      seed:1704+commands++,language:['en','zh-Hans','zh-Hant'][i%3],overrides:{diceroll:max=>{
        const n=tape.shift()
        assert.ok(n>=0&&n<=max,'unexpected die '+max)
        return n
      }}})
    const p=await player()
    const line=text(c)
    log(commands,command,slot(p,i).slice(0,5),[p.hp,p.mhp,p.state,p.pls,p.inf],line.slice(-195))
    assert.equal(tape.length,0)
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const label=text(c,lang)
      assert.doesNotMatch(label,/[⟪⟬⟦]/)
      if(lang==='en')assert.doesNotMatch(label,/\p{Script=Han}/u)
    }
    return p
  }
  for(let i=0;i<7;i++){
    await give({[i]:gear('02068',i,before(i))})
    assert.deepEqual(slot(await act(i),i),[candy,'HM',88,'8','x',serial(i)])
  }
  await give({3:gear('02068',3)})
  const open=slot(await act(3),3)
  assert.equal(open[0],prism)
  assert.match(open[4],/^[0-7]{16}$/)
  assert.equal(new Set(open[4].slice(0,8)).size,8)
  const ground=async()=>row('SELECT * FROM bra_mapitem ORDER BY iid DESC LIMIT 1')
  let previous=(await ground()).iid
  const checkDrop=async (i,expected)=>{
    clear(await act(i,[],true),i)
    const dropped=await ground()
    assert.ok(dropped.iid>previous)
    previous=dropped.iid
    assert.deepEqual(['itm','itmk','itme','itms','itmsk','itmpara'].map(k=>dropped[k]),expected)
  }
  const numbers=open[4].slice(8).split('').map(Number)
  for(const idx of [7,0,1])numbers[idx]=(numbers[idx]+1)%8
  await checkDrop(3,[...open.slice(0,4),open[4].slice(0,8)+numbers.join(''),serial(3)])
  await give({1:gear('02068',1,before(7))})
  await checkDrop(1,[candy,'HM',88,'8','x',serial(1)])
  await restart()
  assert.equal((await ground()).itm,candy)

  await give({4:gear('02076',4,'600')},{itmpara0:serial(0)})
  const safe=await act(4,[66,0])
  assert.equal(safe.itmsk4,'666')
  assert.equal(safe.itmpara4,serial(4))
  assert.deepEqual(slot(safe,0),[token('i02655'),'TN8',1,'1','x',''])
  await give({4:gear('02076',4,'600')},{itmpara0:serial(0)})
  const hurt=await act(4,[67,0,100,2])
  assert.deepEqual([hurt.hp,hurt.sp,hurt.inf],[200,110,'a'])
  clear(hurt,4)
  clear(hurt,0)
  await give({4:gear('02076',4,'600')})
  const survives=await act(4,[67,0,150,3,1020])
  // The 1 HP rescue branch bypasses the arm injury in BUFFALO.
  assert.deepEqual([survives.hp,survives.sp,survives.inf],[1,1,''])
  await give({2:gear('02070',2)},{itmpara0:serial(103)})
  const power=await act(2,[50])
  assert.equal(power.hp,250)
  assert.equal(power.sp,205)
  assert.deepEqual([power.itme0,power.itmk0,power.itmpara0],[455,'HB',''])
  clear(power,2)
  await give({2:gear('02072',2)})
  const cash=await act(2,[50])
  assert.deepEqual([cash.hp,cash.sp,cash.mhp,cash.msp,cash.money],[300,400,300,400,1477])
  clear(cash,2)
  await give({1:gear('02071',1)},{mhp:99,hp:99})
  assert.deepEqual(slot(await act(1),1),gear('02071',1))
  await give({1:gear('02071',1)},{mhp:101,hp:101})
  const strong=await act(1)
  assert.deepEqual([strong.hp,strong.mhp],[1,1])
  clear(strong,1)
  for(const mhp of [199,200]){
    await give({2:gear('02947',2)},{mhp,hp:150})
    const failed=await act(2)
    assert.deepEqual([failed.hp,failed.mhp,failed.sp,failed.msp,failed.pls,failed.state],[1,mhp,410,800,2,0])
    assert.equal(JSON.parse(failed.clbpara).randver1,128)
    clear(failed,2)
  }
  await give({2:gear('02947',2)},{mhp:201,hp:150})
  const fresh=await act(2)
  assert.deepEqual([fresh.hp,fresh.mhp,fresh.sp,fresh.msp],[1,1,600,600])
  await give(Object.fromEntries(Array.from({length:6},(_,i)=>[i+1,gear(i===2?'02069':'02068',i+1)])))
  const cards=await act(3)
  for(let i=1;i<=6;i++){
    assert.equal(cards['itm'+i],token('i0'+(2657+i)))
    assert.equal(cards['itmpara'+i],'','new card carries former item data')
    assert.equal(cards['itme'+i],i===4?20:1)
  }
  assert.deepEqual(contents(await restart()),contents(cards))

  const traps=()=>row("SELECT count(*) n FROM bra_maptrap WHERE itmk='TO' AND itmsk=? AND itme=30",String(initial.pid))
  const existing=(await traps()).n
  await give({1:gear('01542',1),3:gear('02068',3)})
  const boom=await act(1,[1,6])
  log('fireworks',boom.hp,boom.money,boom.state,boom.itms1,boom.itms3)
  assert.equal(boom.hp,0)
  assert.equal((await traps()).n-existing,7)
  const saved=await restart()
  assert.equal(saved.hp,0)
  // The actual PHP command finishes with player_save after the direct
  // UPDATE in the item routine. Preserve the final corpse and its loot.
  assert.equal(saved.state,50)
  assert.equal(saved.money,777)
  assert.deepEqual(slot(saved,1),gear('01542',1))
  assert.deepEqual(slot(saved,3),gear('02068',3))
  assert.equal((await traps()).n-existing,7)
  return {commands,octahedron:8,traps:7}
})
