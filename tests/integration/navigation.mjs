// Play the help skills using the same account, form and persistence paths as
// the interactive clients. Only prepare the rare ingredients and the title.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {players} from './players.mjs'
import {token,inventory,contents} from './solo.mjs'
const skills=Object.keys(JSON.parse(readFileSync('resources/rules/BUFFALO/wheelchair.json','utf8')).wheelchair_skills)
const locales=['en','zh-Hans','zh-Hant']
const picks=result=>Array.from((result.innerHTML.log||'').matchAll(/wc_route_pick_([a-f0-9]{40})/g),m=>m[1])
const wc=p=>JSON.parse(p.clbpara).wheelchair
const ingredient=id=>[token(id),'X',1,'1','']
const key='i01569'
const clean=(text,language)=>{
  assert.doesNotMatch(text,/[⟪⟫⟦⟧⟬⟭]/)
  if(language==='en')assert.doesNotMatch(text,/\p{Script=Han}/u)
}
export function navigation(database,log=()=>{}){
  return players(database,async t=>{
    const {users:[a,b,c],player,row,send,cmd,enter,restart}=t
    let now=Date.now(),actions=0
    const clock=()=>{
      const next=t.world.arena.request.bind(t.world.arena)
      t.world.arena.request=(view,input)=>{
        if(input.page==='command'){
          now=Math.max(now+3100,Date.now())
          input={...input,now,seed:400+actions++}
        }
        return next(view,input)
      }
    }
    const change=(name,data)=>t.world.store.turn(({view})=>view.write(
      'UPDATE bra_players SET '+Object.keys(data).map(key=>key+'=?').join(',')+' WHERE type=0 AND name=?',...Object.values(data),name))
    const label=(id,language='en')=>t.world.catalog.title(language,id)
    const act=async(name,command,extra={},language='en')=>{
      const result=await cmd(name,command,extra,{language})
      assert.ok(result.assist,command+' '+JSON.stringify(result).slice(0,100))
      const {penaltyDivisor,review}=result.assist
      const text=(result.innerHTML.log??'').replace(/<[^>]*>/g,'')
      log(name,command.slice(0,15),language,penaltyDivisor,review.length,text.slice(0,86))
      assert.ok(review.length<=12)
      clean(review.join(' ')+text,language)
      return result
    }
    const find=(text,language='en')=>act(a,'wc_route_find',{wc_target:text},language)
    const pick=(id,lang)=>act(a,'wc_route_pick_'+id,{},lang)
    clock()
    await enter(a,{llm_assist:'1'})
    await enter(c)
    const initial=JSON.parse((await player(a)).clbpara)
    assert.ok(skills.every(s=>initial.skill.includes(s)))
    const disabled=await act(c,'wc_route_find',{wc_target:label(key)})
    assert.equal(disabled.assist.penaltyDivisor,1)
    assert.equal(disabled.assist.power,null)
    assert.deepEqual(picks(disabled),[])
    const routes=[]
    for(const language of locales){
      const result=await find(label(key,language),language)
      assert.equal(result.assist.penaltyDivisor,32)
      assert.ok(result.assist.power>0)
      const list=picks(result)
      assert.equal(list.length,2)
      if(!routes.length)routes.push(...list)
      assert.deepEqual(list,routes)
      const body=result.innerHTML.log
      assert.ok(body.includes(label('i01567',language))&&body.includes(label('i01155',language)))
    }
    assert.deepEqual(picks(await find('  emErALd cuB  ')),routes)
    assert.deepEqual(picks(await find('  ')),[])
    // The live ending routes also hide two otherwise public recipes for the key.
    for(const hidden of ['i00405','i00409','i00410','i02745','i01712','i00406','i00402','i01713','i00408','i00407','i01714','i01715','i01716']){
      assert.deepEqual(picks(await find(label(hidden))),[],hidden)
    }
    const many=await find('a')
    assert.equal(picks(many).length,30)
    assert.ok(many.innerHTML.log.includes(label('024278')))
    const long=wc(await player(a)).review.at(-1)
    assert.ok(long.includes(token('i01456'))&&!long.includes('⟪024278⟫'),long)
    assert.ok(long.includes('⟪r00797⟫')&&long.endsWith('⟪r99999⟫'))
    assert.ok(Array.from(long.split('⟪r00000⟫').at(-1).slice(0,-8)).length<=240)
    for(const language of locales){
      const current=await act(a,'menu',{},language)
      assert.equal(current.assist.review.length,12)
      assert.ok(current.assist.review.some(s=>s.includes(label('i01456',language))))
    }
    await pick('f'.repeat(40))
    assert.ok(!wc(await player(a)).recipe)
    await change(a,{club:20})
    await pick(routes[0])
    assert.ok(!wc(await player(a)).recipe)
    await change(a,{club:0})
    for(const s of ['wc_prepare','wc_grow','wc_route'])await act(a,'wc_toggle_'+s)
    const chosen=await pick(routes[0],'zh-Hans')
    assert.equal(chosen.assist.target,label(key,'zh-Hans'))
    assert.ok(!wc(await player(a)).paused.wc_route)
    await restart()
    clock()
    const saved=wc(await player(a))
    assert.equal(saved.target,token(key))
    assert.equal(saved.recipe,routes[0])
    for(const language of locales){
      const page=await send(a,'game',null,{language})
      assert.ok(page.includes('wc_target'))
      assert.ok(page.includes('value="'+label(key,language)+'"'))
    }
    await act(a,'wc_route_stop')
    assert.ok(!wc(await player(a)).recipe)
    for(const [i,recipe] of routes.entries()){
      const match=await pick(recipe)
      const two=match.innerHTML.log.includes(label('i01567'))
      const ids=two?['i01567','i01568']:['i01155','i01156']
      const items=Object.fromEntries(ids.map((id,k)=>[k+(i?0:1),ingredient(id)]))
      await change(a,{...inventory(items),action:'',bid:0})
      await act(a,'search',{},locales[2-i])
      const bag=contents(await player(a))
      assert.ok(bag.some(([name,,,count])=>name===token(key)&&Number(count)===(two?2:1)),JSON.stringify(bag))
      assert.ok(!bag.some(([name])=>ids.some(id=>token(id)===name)))
      await act(a,'wc_route_stop')
    }
    await t.world.store.turn(({view})=>view.write('UPDATE bra_users SET nicksrev=? WHERE username=?','{"nicks":[0,9301]}',b))
    await enter(b,{nick:'9301'})
    const opened=await player(b)
    assert.equal(Number(opened.nick),9301)
    const books=contents(opened).slice(1)
    for(const [i,book] of books.entries()){
      assert.equal(book[1],'VS')
      assert.equal(book[4],'v')
      assert.equal(JSON.parse(book[5]).wheelchair_skill,skills[i])
    }
    const depot=()=>t.world.store.turn(({view})=>view.read('SELECT * FROM bra_itemdepot WHERE itmowner=? AND itmpw=0 ORDER BY iid',b))
    const stored=await depot()
    for(const food of ['i00947','i01930']){
      const entry=stored.find(s=>s.itm===token(food))
      assert.ok(entry&&entry.itme>=180&&Number(entry.itms)>=20)
    }
    assert.ok(stored.every(item=>JSON.parse(item.itmpara).wheelchair_free_depot===1))
    let divisor=1
    for(const s of ['wc_review','wc_route','wc_hunt','wc_prepare','wc_grow','wc_appraise']){
      const slot=skills.indexOf(s)+1
      const learned=await act(b,'itm'+slot)
      if(s!=='wc_review')divisor*=2
      assert.equal(learned.assist.penaltyDivisor,divisor)
      assert.ok(JSON.parse((await player(b)).clbpara).skill.includes(s))
    }
    const paused=await act(b,'wc_toggle_wc_route')
    assert.equal(paused.assist.penaltyDivisor,32)
    assert.equal(wc(await player(b)).paused.wc_route,1)
    const hunt=(kind,target)=>act(b,'wc_hunt_set',{wc_hunt_kind:kind,wc_hunt_target:target})
    await hunt('player',b)
    await hunt('npc','0')
    assert.ok(!wc(await player(b)).hunt)
    await hunt('minion','')
    assert.equal(wc(await player(b)).hunt.target,'90')
    await hunt('npc','1')
    assert.equal(wc(await player(b)).hunt.target,'1')
    await hunt('player',a)
    assert.equal(wc(await player(b)).hunt.label,a)
    await act(b,'wc_hunt_stop')
    assert.ok(!wc(await player(b)).hunt)
    await change(b,{pls:5,money:300})
    const atDepot=command=>act(b,command,{mode:'depot'})
    await atDepot('loaditem_0')
    const first=await player(b)
    const slot=contents(first).findIndex(v=>v[0]===stored[0].itm)
    assert.ok(slot>=1)
    assert.equal(first.money,300)
    assert.ok(!first['itmpara'+slot].includes('wheelchair_free_depot'))
    await atDepot('saveitem_'+slot)
    assert.equal((await player(b)).money,280)
    const savedItems=await depot()
    const reloaded=savedItems.findIndex(x=>x.itm===stored[0].itm&&!x.itmpara.includes('wheelchair_free_depot'))
    assert.ok(reloaded>=0)
    await restart()
    clock()
    await atDepot('loaditem_'+reloaded)
    assert.equal((await player(b)).money,60)
    assert.equal((await depot()).length,stored.length-1)
    assert.equal(wc(await player(b)).review.length,12)
    return {actions,books:skills.length,divisor,variants:routes.length,stored:stored.length}
  })
}
