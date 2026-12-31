import assert from 'node:assert/strict'
import * as R from '../../packages/engine/values.mjs'
import {withLift} from './lift-room.mjs'

const floorPls=(floor,index=0)=>10000+Math.abs(floor)*32+(floor<0?16:0)+index
const scenes=(p,level=1)=>JSON.parse(p.clbpara).elevator.floors[level].environment??{}
const relics=p=>{
  const items=[]
  for(let n=0;n<=6;n++)if(p['itmk'+n]==='ER')items.push(JSON.parse(p['itmpara'+n]).rr_uid)
  for(const item of JSON.parse(p.clbpara).elevator.pending)if(item.itmk==='ER')items.push(item.itmpara.rr_uid)
  assert.equal(new Set(items).size,items.length)
  return items
}

export async function liftFloors(database,{log=()=>{},inspect=()=>{}}={}){
  return withLift(database,{log,inspect},async t=>{
    const {id,catalog,player,players,sstate,args,button,panel,act,run,restart,advance}=t
    const db='bra_s'+id+'_'
    const state=async uid=>sstate(await player(uid))
    const peek=async()=>R.plain((await run(2,'game')).globals.gamevars.elevator)
    const click=async(uid,cmd,choice)=>act(uid,cmd,button(await panel(uid),cmd,b=>choice===undefined||b.value===choice))
    const scene=(uid,value)=>click(uid,'environment',value)
    const move=async(uid,i,floor=1)=>{
      const dest=floorPls(floor,i)
      const html=await panel(uid)
      assert.ok(html.includes('data-el-native="move" data-el-args="{&quot;moveto&quot;:'+dest+'}"'),String(dest))
      const {after,clean}=await act(uid,'move',{moveto:dest})
      assert.equal(after.pls,dest,clean('en'))
      return after
    }
    // Place mechanisms in a predictable order. Move all random encounters
    // to the fourth location so no combat or pickup prompt masks the puzzle.
    await run(2,'game',null,(c,view)=>{
      const f=c.f,d=f.elevator_floor_read(1)
      d.tpls=R.from([507,604,504,101])
      d.objects=R.list([])
      f.elevator_floor_save(1,d)
      const e=c.globals.gamevars.elevator
      e.last_event_stop=1
      R.put(e.plan,34,R.from({tpls:[701,608],objects:[],bias:0,armory_word:'listen'}))
      f.save_gameinfo()
      for(const field of ['mapitem','players'])
        view.write('UPDATE '+db+field+' SET pls=? WHERE pls BETWEEN ? AND ?',floorPls(1,4),floorPls(1,1),floorPls(1,15))
    })
    await click(2,'leave')
    await move(2,1)
    const step=async value=>scenes((await scene(2,value)).after)[1].step
    assert.equal(await step('left'),1)
    assert.equal(await step('left'),0)
    assert.equal(await step('left'),1)
    await restart()
    assert.equal(await step('right'),2)
    const solved=await scene(2,'left')
    assert.ok(scenes(solved.after)[1].done)
    const first=relics(solved.after)
    assert.equal(first.length,1)
    assert.equal(args(await panel(2,'echo'),'environment').length,0)
    const repeated=await act(2,'environment',{},solved.post)
    assert.deepEqual(relics(repeated.after),first)
    const reclick=await act(2,'environment',{value:'left'})
    assert.deepEqual(relics(reclick.after),first)
    assert.equal(relics(await move(2,2)).length,2)
    const invalid=await scene(2,'unlock')
    assert.equal(!!scenes(invalid.after)[2]?.done,false)
    const wait=await scene(2,'knock')
    assert.equal(sstate(invalid.after).budget-sstate(wait.after).budget,12)
    assert.ok(scenes(wait.after)[2].done)
    assert.equal(relics(wait.after).length,3)
    await move(2,3)
    const notice=await scene(2,'inspect')
    assert.ok(scenes(notice.after)[3].done)
    assert.equal(relics(notice.after).length,3)
    log('notices',(await state(2)).messages.map(s=>catalog.render(s,'en')))
    await move(2,0)
    await click(2,'call')
    await click(3,'leave')
    await move(3,2)
    assert.equal(!!scenes(await player(3))[2]?.done,false)
    const key=await player(3)
    await run(3,'game',null,(c,view)=>{
      view.write('UPDATE '+players+' SET itm6=?,itmk6=?,itme6=1,itms6=? WHERE pid=?','⟦i02592⟧','X','1',key.pid)
    })
    const free=await scene(3,'unlock')
    assert.ok(scenes(free.after)[2].done)
    assert.equal(free.after.itm6,'')
    assert.equal(sstate(key).budget-sstate(free.after).budget,2)
    assert.equal(relics(free.after).length,1)
    await move(3,0)
    await click(3,'call')
    const closing=await peek()
    assert.equal(closing.state,'closing')
    assert.equal(closing.reqs[0]?.floor,1)
    await advance(20)
    assert.ok((await state(2)).in)
    assert.ok((await state(3)).in)
    await click(2,'target',7)
    await advance(32)
    assert.equal((await peek()).floor,7)
    await click(2,'vote',1)
    await click(3,'vote',-1)
    await advance(117)
    assert.equal((await peek()).phase,'finite')
    await advance(1)
    assert.equal((await peek()).phase,'endless')
    assert.ok((await state(2)).endless)
    assert.equal((await state(3)).result,'escape')
    assert.equal((await state(3)).escape_floor,7)
    assert.ok((await state(3)).vote_escape)
    assert.equal((await player(3)).state,64)
    const cabin=await panel(2,'cabin')
    assert.match(cabin,/id="el-destination"/)
    assert.deepEqual(args(cabin,'escape'),[])
    await act(2,'target',{value:'34'})
    await advance(95)
    assert.equal((await peek()).floor,34)
    const top=await state(2)
    assert.deepEqual(top.curses,{903:3,904:3,906:2,erosion:1})
    assert.equal(top.curse_depth,9)
    assert.equal(top.curse_claimed,0)
    const offer=top.endless_step
    assert.equal(offer.depth,1)
    assert.equal(new Set(offer.choices).size,3)
    const offerPanel=async label=>{
      const html=await panel(2,label)
      const offered=args(html,'endless_skill')
      assert.equal(offered.length,3)
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const local=catalog.render(html,lang)
        assert.deepEqual(args(local,'endless_skill'),offered)
        const part=local.match(/<h4 class="el-recap">[^<>]+<\/h4><p>[^<>]+<\/p><div class="el-goods el-recap">/)?.[0]
        assert.ok(part,lang+' missing power selection')
        if(lang==='en'&&label==='powers'){
          assert.match(part,/Gift 1 · Choose a power<\/h4><p>Gifts waiting: 9\. /)
          assert.ok(local.includes('Frailty Lv. 3'))
          assert.match(catalog.render(top.messages.at(-1),lang),/Assimilation rose to level 1\. /)
        }
      }
      return offered
    }
    const offered=await offerPanel('powers')
    await restart()
    assert.deepEqual(await offerPanel('reloaded'),offered)
    const current=await state(2)
    assert.deepEqual(current.endless_step,offer)
    const bad=await act(2,'endless_skill',{...offered[1],value:9})
    assert.deepEqual(sstate(bad.after).endless_step,offer)
    await act(2,'endless_skill',{...offered[1],token:'expired'})
    assert.deepEqual((await state(2)).endless_step,offer)
    for(const input of [{token:offered[1].token},{...offered[1],value:'0oops'}])
      assert.deepEqual(sstate((await act(2,'endless_skill',input)).after).endless_step,offer)
    const claimed=await act(2,'endless_skill',offered[1])
    assert.equal(sstate(claimed.after).curse_claimed,1)
    const learned=offer.choices[1]
    if(learned!=='el_572')assert.ok(Object.values(JSON.parse(claimed.after.clbpara).skill).includes(learned))
    const next=sstate(claimed.after).endless_step
    assert.equal(next.depth,2)
    assert.notEqual(next.step_id,offer.step_id)
    assert.equal(sstate((await act(2,'endless_skill',{},claimed.post)).after).curse_claimed,1)
    const denied=await act(2,'endless_skill',offered[0])
    assert.deepEqual(sstate(denied.after).endless_step,next)
    assert.equal(sstate(denied.after).curse_claimed,1)
    log('gift',sstate(claimed.after).messages.slice(-1).map(s=>catalog.render(s,'en')))
    const gained=new Set([learned])
    for(let n=2;n<=9;n++){
      const current=await state(2)
      const choices=current.endless_step.choices
      assert.equal(current.curse_claimed,n-1)
      assert.equal(current.endless_step.depth,n)
      assert.equal(new Set(choices).size,3)
      const choice=choices.findIndex(sk=>sk!=='el_572')
      const gainedSkill=choices[choice]
      assert.ok(!gained.has(gainedSkill))
      const accepted=await click(2,'endless_skill',choice)
      assert.ok(Object.values(JSON.parse(accepted.after.clbpara).skill).includes(gainedSkill))
      const message=catalog.render(sstate(accepted.after).messages.at(-1),'en')
      assert.match(message,/^You learned .+\. .+/)
      assert.doesNotMatch(message,/[「」。]|\p{Script=Han}/u)
      gained.add(gainedSkill)
    }
    const exhausted=await state(2)
    assert.equal(exhausted.curse_claimed,9)
    assert.equal(exhausted.endless_step,undefined)
    assert.deepEqual(args(await panel(2),'endless_skill'),[])
    await advance(20)
    await act(2,'target',{value:'34'})
    await click(2,'leave')
    // Expose the 34th floor clue without an intervening pickup prompt.
    await run(2,'game',null,(c,view)=>{
      for(const field of ['mapitem','players'])
        view.write('UPDATE '+db+field+' SET pls=? WHERE pls=?',floorPls(34,2),floorPls(34,1))
    })
    await move(2,1,34)
    const prompt=await scene(2,'inspect')
    const word=scenes(prompt.after,34)[1].word
    assert.ok(['yesterday','a gentle promise','the light you left behind'].includes(word))
    // Independent copy of the printed alphabet. Sending a translated
    // answer would change this puzzle and spoil the shared manual.
    const cipher=word.replace(/[a-z]/g,ch=>'ΑΗΛРΨΩΜДВΞЁЙПХЖЫКТЦЩИЛОФΔΘЮЪЭ'[ch.charCodeAt(0)-97])
    const wall=await panel(2,'whistle')
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const shown=catalog.render(wall,lang)
      assert.ok(shown.includes('<p class="el-cipher">'+cipher+'</p>'))
      assert.match(shown,/id="el-word"/)
      assert.ok(catalog.render(sstate(prompt.after).messages.at(-1),lang).includes(cipher))
    }
    const nope=await act(2,'environment',{value:'not the word'})
    assert.match(nope.clean('en'),/5 seconds/)
    assert.equal(scenes(nope.after,34)[1].word,word)
    assert.ok(Math.abs(sstate(prompt.after).budget-sstate(nope.after).budget-7.2)<1e-6)
    assert.equal(relics(nope.after).length,3)
    await restart()
    const answered=await act(2,'environment',{value:' '+word.toUpperCase()+' '})
    assert.equal(scenes(answered.after,34)[1].done,true)
    assert.equal(relics(answered.after).length,4)
    assert.doesNotMatch(await panel(2),/id="el-word"/)
    assert.equal(relics((await act(2,'environment',{value:word})).after).length,4)
    return {commands:t.commands,skills:gained.size,floor:34,word,cipher}
  })
}
