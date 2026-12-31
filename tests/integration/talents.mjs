import assert from 'node:assert/strict'
import {players} from './players.mjs'

// The public forms include both an account proof and the version that
// the player saw. Always use that pair, including for the stale-tab check.
function form(html){
  const read=k=>html.match(new RegExp('name="'+k+'" value="([a-f0-9]+)"'))?.[1]
  const result={mode:'talent',base:read('base'),talent_csrf:read('talent_csrf')}
  assert.ok(result.base&&result.talent_csrf,'Missing talent form')
  return result
}
const notice=html=>html.match(/class="ut-notice"[^>]*>([\s\S]*?)<\/div>/)?.[1]?.trim()
const trees=['blasty','dante','akane','holly','sandy','albert','kiko','rook','bishop','knight','pawn','king','queen','cannon','guard','electro']
const prices=[100,200,400,800,1200]
const resetPrices=[100,300,600,1000]
const learn=(tree,node)=>({talent_action:'learn',tree,node:String(node)})
const buy={talent_action:'buy'},reset={talent_action:'reset'}

export const talents=(database,log=()=>{})=>players(database,async t=>{
  const {users:[a,b,c],send,player,row,enter,restart}=t
  const get=async name=>{
    const record=await row('SELECT credits2,talentdata,nicksrev FROM bra_users WHERE username=?',name)
    return {balance:record.credits2,points:JSON.parse(record.talentdata||'{}'),titles:JSON.parse(record.nicksrev||'{}').nicks}
  }
  let requests=0
  const post=async(name,page,fields,language='en')=>{
    requests++
    const result=await send(name,'user',{...form(page),...fields},{language})
    assert.ok(notice(result),'No talent response')
    return result
  }
  const prep=(name,ach,balance)=>t.world.store.turn(({view})=>{
    const awards=Object.fromEntries(Array.from({length:ach},(_,i)=>[630+i,{l:1}]))
    view.write('UPDATE bra_users SET credits2=?,achrev=? WHERE username=?',balance,JSON.stringify(awards),name)
  })
  await prep(a,0,500000)
  let page=await send(a,'user')
  const stale=page
  assert.equal((page.match(/class="ut-node\b(?!-)/g)||[]).length,96)
  const results=await Promise.all([post(a,page,buy),post(a,stale,buy)])
  let record=await get(a)
  log('one purchase, two tabs',results.map(notice))
  assert.equal(record.points.bought_points,1)
  assert.equal(record.balance,499900)
  page=await send(a,'user')
  for(const [index,fields] of [learn('blasty',2),learn('blasty',6),learn('unknown',0),learn('blasty','1bad')].entries()){
    const rejected=await post(a,page,fields)
    assert.deepEqual(await get(a),record,'Invalid node '+index)
    assert.ok(!notice(rejected).includes('⟪'))
  }
  for(let n=1;n<80;n++){
    page=await post(a,page,buy,n%3===0?'zh-Hans':n%3===1?'zh-Hant':'en')
    const after=await get(a)
    assert.equal(after.points.bought_points,n+1,'Point '+n)
    assert.equal(record.balance-after.balance,prices[Math.min(4,Math.floor(n/10))])
    record=after
  }
  log('cap',notice(await post(a,page,buy)))
  assert.deepEqual(await get(a),record)
  const allocate=async(name,html,tree)=>{
    for(let i=0;i<6;i++){
      html=await post(name,html,learn(tree,i))
      const state=await get(name)
      assert.equal(state.points.alloc?.[tree]?.at(-1),i,tree+' '+i+' '+notice(html))
      if(i===2){
        const duplicate=await post(name,html,learn(tree,i))
        assert.ok(notice(duplicate))
        assert.deepEqual(await get(name),state)
      }
    }
    return html
  }
  for(let i=0;i<8;i++)page=await allocate(a,page,trees[i])
  let current=await get(a)
  assert.equal(Object.keys(current.points.alloc).length,8)
  await post(a,page,learn(trees[8],0))
  assert.deepEqual(await get(a),current,'Allocation over the cap')
  for(let n=0;n<5;n++){
    const before=current
    page=await post(a,page,reset)
    current=await get(a)
    assert.equal(before.balance-current.balance,resetPrices[Math.min(3,n)],'Reset '+n+' '+notice(page))
    assert.equal(current.points.resets,n+1)
    assert.deepEqual(current.points.unlocked_titles,before.points.unlocked_titles)
    assert.deepEqual(current.points.unlocked_skills,before.points.unlocked_skills)
    assert.deepEqual(current.points.unlocked_races,before.points.unlocked_races)
    assert.equal(Object.keys(current.points.alloc).length,0)
    await post(a,page,reset)
    assert.deepEqual(await get(a),current)
    if(!n)for(let i=8;i<16;i++)page=await allocate(a,page,trees[i])
    else if(n<4)page=await post(a,page,learn('blasty',0))
    current=await get(a)
  }
  assert.deepEqual(current.points.unlocked_titles,trees.map((_,i)=>9310+i))
  assert.deepEqual(current.points.unlocked_races.slice().sort(),[0,1,2,3,4,5])
  assert.equal(Object.keys(current.points.unlocked_skills).length,16)
  await prep(b,28,5)
  let second=await send(b,'user')
  const original=await get(b)
  log('funds',notice(await post(b,second,buy)))
  assert.deepEqual(await get(b),original)
  for(const id of ['blasty','dante'])second=await allocate(b,second,id)
  const earned=await get(b)
  assert.equal(earned.points.earned_points,28)
  assert.equal(earned.balance,5)
  await prep(b,28,2000)
  await restart()
  assert.deepEqual(await get(a),current)
  await enter(a,{nick:'9310',race:'2'})
  await enter(b,{nick:'9310',race:'2'})
  await enter(c)
  const [first,other,base]=await Promise.all([a,b,c].map(player))
  for(const p of [first,other]){
    const data=JSON.parse(p.clbpara)
    assert.equal(p.nick,'9310')
    assert.equal(p.race,'2')
    assert.equal(p.arbk,'DB')
    assert.equal(p.arbe,50)
    assert.equal(p.arbs,'∞')
    assert.equal(data.talent_tree,'blasty')
    assert.deepEqual(Object.keys(data.talent_skills).sort(),['npc_honor_fist','npc_honor_guard'])
    assert.ok(Object.keys(data.talent_skills).every(key=>data.skill.includes(key)))
  }
  const bonus=p=>JSON.parse(p.clbpara).talent_bonus
  assert.equal(Object.keys(bonus(first)).length,0)
  assert.deepEqual(bonus(other),{mhp:40,kill_sp:3,msp:80,supply_food:10})
  assert.equal(other.mhp-first.mhp,40)
  assert.equal(other.msp-first.msp,80)
  const food=p=>[1,2,3,4,5,6].reduce((n,i)=>n+(p['itmk'+i]==='HH'?Number(p['itms'+i]):0),0)
  assert.equal(food(other)-food(first),10)
  assert.ok(!JSON.parse(base.clbpara).talent_tree)
  const inRound=await get(b)
  log('alive',notice(await post(b,second,reset)),current.balance,requests)
  assert.deepEqual(await get(b),inRound)
  return {requests,trees:trees.length,cap:80,permanent:16}
})
