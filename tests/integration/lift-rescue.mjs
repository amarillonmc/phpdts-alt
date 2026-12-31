// Real boarding and command endpoints. Grant catalog items in slot 6 so
// random shop stock and combat drops don't determine the tested branch.
import assert from 'node:assert/strict'
import * as R from '../../packages/engine/values.mjs'
import {withLift} from './lift-room.mjs'

const langs=['en','zh-Hans','zh-Hant']
const strip=html=>html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'')
  .replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
const meta=p=>JSON.parse(p.clbpara)
const stock=p=>meta(p).skillpara?.el_755?.uses
export function liftRescue(database,{log=()=>{}}={}){
  return withLift(database,{log,inspect:()=>{}},async t=>{
    const {catalog,player,players,sstate,run,act,advance,restart,panel,row,read,id}=t
    const account=uid=>row('SELECT validgames,wingames,credits2,achrev,nicksrev FROM bra_users WHERE uid=?',uid)
    const result=async uid=>row('SELECT * FROM bra_elevator_results WHERE roomid=? AND username=?',id,(await player(uid)).name)
    const initial=await account(2)
    const passenger=await player(2)
    const regular=await account(3)
    const other=await player(3)
    const sample=async(plugin,fields={})=>{
      const p=await player(2)
      await run(2,'game',null,(c,v)=>{
        const lift=c.globals.gamevars.elevator
        const item=plugin(c.f,lift)
        const extra=Object.keys(fields)
        assert.ok(extra.every(x=>['hp','mhp','inf','sp'].includes(x)))
        v.write('UPDATE '+players+' SET itm6=?,itmk6=?,itme6=?,itms6=?,itmsk6=?,itmpara6=?'+
          extra.map(k=>','+k+'=?').join('')+' WHERE pid=?',item.itm,item.itmk,Number(item.itme),String(item.itms),
          String(item.itmsk??''),JSON.stringify(R.plain(item.itmpara??R.record())),...Object.values(fields),p.pid)
      })
    }
    const useCount=[]
    const submit=async(uid,command)=>{
      const p=await player(uid),s=sstate(p)
      const post={mode:'command',command,el_seq:String(s.seq),el_pls:String(p.pls),el_csrf:s.csrf}
      const c=await run(uid,'command',post)
      const next=await player(uid)
      const response=JSON.parse(c.output)
      const text=langs.map(lang=>strip(catalog.render(response.innerHTML?.log??'',lang)))
      const u=sstate(next)
      log(command,next.hp,next.pls,next.itmk6,u.deaths,u.revive,stock(next),u.result,text[0].slice(-155))
      for(const line of text)assert.doesNotMatch(line,/[⟬⟦⟪]/u)
      assert.equal(u.seq,s.seq+1)
      useCount.push(command)
      return {p:next,s:u,post,text,response}
    }
    const use=()=>submit(2,'itm6')
    const poison=(hp)=>sample(()=>({itm:'⟦i00947⟧',itmk:'PH',itme:600,itms:'1'}),{hp,inf:''})
    const skill=f=>f.elevator_skill_book('el_755')
    const item=id=>(f,e)=>f.elevator_item(id,e.round)
    const journal=async uid=>{
      const raw=(await run(uid,'end')).output
      return langs.map(lang=>{
        const text=strip(catalog.render(raw,lang))
        if(lang==='en')log('journal',uid,text.slice(0,378))
        assert.ok(raw.includes('ELEVATOR / JOURNAL'),text.slice(0,170))
        assert.doesNotMatch(text,/[⟬⟦⟪]/u)
        if(lang==='en')assert.doesNotMatch(text,/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u)
        return text
      })
    }
    // A cabin protects against direct damage. Poison is a separate status.
    assert.equal(await result(2),undefined)
    await poison(35)
    const safe=await use()
    assert.equal(safe.p.hp,35)
    assert.equal(safe.p.inf,'p')
    assert.ok(safe.s.in)
    assert.equal(safe.p.itm6,'')
    await sample(skill,{inf:'',hp:passenger.mhp})
    const book=await use()
    assert.equal(stock(book.p),2)
    assert.equal(book.p.itm6,'')
    const firstExit=await act(2,'leave')
    assert.equal(sstate(firstExit.after).in,false)
    const entrance=firstExit.after.pls
    await sample(item(5007))
    const dictionary=await use()
    assert.ok(dictionary.s.dictionary&&dictionary.s.notes['5007'])
    assert.equal(dictionary.p.itm6,'⟦i02597⟧')
    await sample(item(3010),{sp:25})
    const screen=await use()
    assert.ok(screen.s.notes['3010'])
    assert.equal(screen.p.itm6,'')
    assert.equal(screen.p.sp,55)
    // A recipe is scoped to the current journey. A stale copy must stay put.
    const manual=round=>({itm:'Blueprint',itmk:'R',itme:1,itms:1,itmsk:'1',itmpara:R.from({elevator_round:round})})
    await sample(()=>manual('expired'))
    const rejected=await use()
    assert.notEqual(rejected.s.view?.kind,'recipes')
    assert.equal(rejected.p.itm6,'Blueprint')
    await sample((f,e)=>manual(e.round))
    const accepted=await use()
    assert.deepEqual(accepted.s.view,{kind:'recipes',key:1,slot:'6'})
    assert.equal(accepted.p.itm6,'Blueprint')
    await act(2,'panel')
    const expected=Math.ceil(passenger.mhp*.3)
    for(const [index,[uses,revive]] of [[1,1],[0,1],[0,0]].entries()){
      await poison(15)
      const recovered=await use()
      assert.deepEqual([recovered.p.hp,recovered.p.state,recovered.p.pls,recovered.p.inf],[expected,0,entrance,''])
      assert.deepEqual([stock(recovered.p),recovered.s.revive,recovered.s.deaths],[uses,revive,index+1])
      assert.ok(recovered.s.protected&&!recovered.s.result)
      assert.equal(recovered.p.itm6,'')
      assert.equal(await result(2),undefined)
      if(!index){
        await sample(skill)
        const duplicate=await use()
        assert.equal(stock(duplicate.p),1)
        assert.equal(duplicate.p.itmk6,'VS')
        await restart()
        assert.equal(stock(await player(2)),1)
      }
    }
    const alive=await account(2)
    assert.equal(alive.credits2,initial.credits2)
    await poison(15)
    const dead=await use()
    assert.deepEqual([dead.p.hp,dead.p.pls,dead.p.state,dead.s.result,dead.s.deaths],[0,0,65,'dead',4])
    const paid=await result(2),after=await account(2)
    assert.deepEqual([paid.paid,paid.result,paid.reward],[1,'dead',2])
    const checkControls=(raw,escaped=false)=>{
      assert.ok(raw)
      for(const lang of langs){
        const html=catalog.render(raw,lang)
        const caption=catalog.render('⟪008819⟫',lang)
        const status=catalog.render(escaped?'⟪008818⟫':'⟪008820⟫',lang)
        assert.ok(html.includes('href="end.php">'+caption+'</a>')&&html.includes(status),strip(html).slice(0,218))
      }
    }
    checkControls((await run(2,'game')).output)
    checkControls(dead.response.innerHTML?.cmd)
    // Five portions of potency 30 or more award achievement 30, even
    // when the first bite does no damage in the cabin.
    assert.equal(JSON.parse(alive.achrev)['30'].v,4)
    assert.equal(JSON.parse(after.achrev)['30'].v,5)
    assert.equal(JSON.parse(after.achrev)['30'].l,1)
    assert.equal(after.credits2,alive.credits2+2+10+5)
    assert.equal(after.validgames,initial.validgames+1)
    assert.equal(after.wingames,initial.wingames)
    assert.equal(JSON.parse(after.achrev)['620'].l,1)
    const notice=await journal(2)
    assert.ok(notice[1].includes('灯光仍为下一位亮着'))
    assert.ok(notice[2].includes('燈光仍為下一位亮著'))
    assert.equal((await player(3)).hp,other.hp)
    assert.equal(await result(3),undefined)
    await restart()
    assert.deepEqual(await journal(2),notice)
    assert.deepEqual(await account(2),after)
    assert.deepEqual(await result(2),paid)
    assert.ok(sstate(await player(3)).in)
    await panel(3)
    await act(3,'target',{value:'3'})
    await advance(20)
    const ride=await run(3,'game')
    const traveling=ride.globals.gamevars.elevator
    assert.deepEqual([traveling.floor,traveling.state],[1,'travel'])
    const remaining=traveling.travel_end-ride.globals.now
    assert.ok(remaining>0&&remaining<=6)
    if(remaining>1)await advance(remaining-1)
    assert.equal((await run(3,'game')).globals.gamevars.elevator.state,'travel')
    await advance(1)
    const lift=(await run(3,'game')).globals.gamevars.elevator
    log('destination',lift.floor,lift.state)
    assert.equal(lift.floor,3)
    // A cabin event may interrupt arrival. The same escape command
    // must be blocked until resolution and any brief stun have expired.
    let arrived=lift
    if(arrived.state==='hold'){
      const blocked=await act(3,'escape')
      assert.equal(sstate(blocked.after).result,null)
      assert.equal(await result(3),undefined)
      for(let i=0;i<4;i++){
        const c=await run(3,'game')
        arrived=c.globals.gamevars.elevator
        if(arrived.state!=='hold')break
        log('hold',arrived.event.type,arrived.event.stage)
        await advance(arrived.event.deadline-c.globals.now)
      }
      assert.equal(arrived.state,'doors')
      const left=(sstate(await player(3)).stun_until??0)-arrived.last_tick
      if(left>0)await advance(left)
    }
    const done=await act(3,'escape')
    assert.deepEqual([done.after.hp,done.after.state,sstate(done.after).result],[0,64,'escape'])
    checkControls(done.response.innerHTML?.cmd,true)
    const won=await result(3)
    assert.deepEqual([won.paid,won.result,won.reward],[1,'escape',5])
    const finished=await account(3)
    assert.equal(finished.validgames,regular.validgames+1)
    assert.equal(finished.wingames,regular.wingames+1)
    assert.equal(finished.credits2,regular.credits2+15)
    const escaped=await journal(3)
    assert.notDeepEqual(escaped,notice)
    await restart()
    assert.deepEqual(await journal(3),escaped)
    assert.deepEqual(await account(2),after)
    assert.deepEqual(await account(3),finished)
    assert.equal((await read('SELECT * FROM bra_elevator_results WHERE roomid=?',id)).length,2)
    return {uses:useCount.length,revivals:3,settlements:2,languages:3,restarts:3}
  })
}
