// From a clean account to the gate. No direct writes to the game tables.
// Time and a reproducible stream of request seeds are the only controls.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {chance} from '../../packages/engine/chance.mjs'
import {token,contents} from './solo.mjs'

const flash=p=>JSON.parse(p.clbpara).flash
const meta=n=>JSON.parse(n.clbpara).flash_npc
const text=value=>String(value??'').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
  .replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
const slots=[1,2,3,4,5,6]
export function flashJourney(database,log=()=>{},hard=false){
  return players(database,async t=>{
    const {founder:actor,row,send}=t
    let baseSeed=113
    const baseRequest=t.world.arena.request.bind(t.world.arena)
    const seeded=(view,input,seed)=>baseRequest(view,{...input,seed,overrides:{...input.overrides,
      random_int:chance({seed:seed+1000}).random}})
    t.world.arena.request=(view,input)=>seeded(view,input,baseSeed++)
    const checkEnglish=new Map()
    const inspect=(source,html)=>{
      const plain=text(html).replace(/简体中文|繁體中文/g,'')
      for(const m of plain.matchAll(/.{0,30}[⟬⟦⟪\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}].{0,26}/gu)){
        if(checkEnglish.size<10&&!checkEnglish.has(m[0]))checkEnglish.set(m[0],source)
      }
    }
    const created=await send(actor,'index',{roomact:'create_ruleset',ruleset:'FLASH'})
    assert.equal(created.url,'index.php')
    const {roomid:id}=await row('SELECT roomid FROM bra_users WHERE username=?',actor)
    assert.ok(id>0)
    const room=()=>row('SELECT * FROM bra_game WHERE groomid=?',id)
    const prefix='bra_s'+id+'_'
    const hero=()=>row('SELECT * FROM '+prefix+'players WHERE type=0')
    const all=(table,condition)=>t.world.store.turn(({view})=>view.read('SELECT * FROM '+prefix+table+' WHERE '+condition))
    const npcs=async role=>(await all('players','type<>0')).filter(n=>meta(n)?.role===role)
    const jojo=async()=>(await npcs('jojo'))[0]
    const foe=()=>row('SELECT * FROM '+prefix+'players WHERE pid=?',p.bid)
    const start=1000*((await room()).starttime-t.world.arena.settings.utcOffsetMinutes*60)
    let now=start,seed=501
    for(let i=0;i<5;i++)await t.world.tick(now+=1000)
    t.world.arena.request=(view,input)=>seeded(view,{...input,now},seed++)
    const welcome=await send(actor,'valid')
    inspect('valid',welcome)
    const csrf=welcome.split('name="flash_csrf"')[1]?.match(/value="([^"]*)"/)?.[1]
    assert.ok(csrf)
    await send(actor,'valid',{flash_csrf:csrf,club:'2',weapon:'WK'})
    let p=await hero(),s=flash(p),last=await send(actor,'game')
    inspect('game',last)
    const buttons=action=>[...last.matchAll(/<button [^>]*data-action="([^"]*)" data-arg="([^"]*)"[^>]*>/g)]
      .filter(m=>m[1]===action&&!m[0].includes('disabled')).map(m=>m[2])
    async function act(command,arg=''){
      if(typeof command==='string'&&!['status','use','drop'].includes(command)){
        assert.ok(buttons(command).includes(String(arg)),s.revision+' missing '+command+' '+arg+' '+buttons(command).join(',')+' '+text(last).slice(-138))
      }
      const was=s.revision
      const form={mode:'command',...(typeof command==='string'?{command:'flash_'+command,arg:String(arg),extra:''}:command),
        flash_rev:String(was),flash_csrf:s.csrf}
      now+=2000
      const reply=await send(actor,'command',form)
      p=await hero()
      s=flash(p)
      const line=text(reply.innerHTML?.log)
      for(const [id,html] of Object.entries(reply.innerHTML??{}))inspect(s.revision+'/'+id,html)
      const n=p.bid?await foe():null
      const j=await jojo()
      log([s.revision,form.command,arg,'@'+p.pls,p.hp+'/'+p.sp,'$'+p.money,p.itm0,
        p.action,n?meta(n)?.role+':'+n.hp:'','J'+j.hp+'/'+j.mhp,s.result,line.slice(-118)].filter(Boolean).join(' '))
      assert.equal(s.revision,was+(command==='status'?0:1),form.command+' '+line.slice(-163))
      assert.doesNotMatch(line,/[⟬⟦⟪]/u)
      assert.ok(!reply.innerHTML?.log?.includes('role="alert"'),form.command+' '+line.slice(-222))
      last=[reply.innerHTML?.cmd,reply.innerHTML?.['flash-companion']].join(' ')
      return line
    }
    const show=()=>log(contents(p).filter(v=>v[0]).map(v=>v.slice(0,4).join(' ')).join(' | '))
    const pos=code=>slots.find(i=>p['itm'+i]===token(code))
    async function wake(){
      if(!s.pending)return
      if(p.hp<=0)await act('revive')
      await act('keep','weapon')
      assert.equal(p.pls,0)
      assert.ok(!s.pending&&p.hp>0)
    }
    async function energy(n=170){
      while(p.sp<n&&(pos('i01930')||pos('i00003'))){
        const before=p.sp
        await act('use',pos('i01930')||pos('i00003'))
        assert.ok(p.sp>before)
      }
    }
    async function back(){
      if(p.action==='corpse')await act({mode:'corpse',command:'back'})
      else if(p.action&&p.bid)await act({mode:'revcombat',command:'back'})
      assert.ok(!p.action)
    }
    // Keep the starting blade through the ambush, then only travel by
    // the on-screen route list. Exclude the three mined districts.
    await act('talk','cook')
    await act('move',buttons('move')[0])
    await wake()
    await back()
    show()
    const visited=new Set([0,3,25,26,34])
    for(let steps=0;steps<16;steps++){
      await energy(140)
      const choices=buttons('move').map(Number).filter(x=>!visited.has(x))
      if(!choices.length&&p.pls!==0){await act('move',0);continue}
      const place=choices[0]
      if(!place)break
      visited.add(place)
      await act('move',place)
      await wake()
      for(let i=0;i<3;i++){
        await energy(80)
        await act('sweep')
        const again=p.bid&&!s.pending&&p.hp>=200&&meta(await foe())?.role==='minion'
        if(!s.pending)await back()
        if(!again)break
      }
      await wake()
      if(p.hp<300&&pos('i00947'))await act('use',pos('i00947'))
    }
    if(p.pls!==0)await act('move',0)
    async function buy(code,amount=1){
      const item=await row('SELECT * FROM '+prefix+'shopitem WHERE item=? AND num>=? ORDER BY price LIMIT 1',token(code),amount)
      assert.ok(item,code)
      const money=p.money
      await act({mode:'shop',command:String(item.sid),shoptype:String(item.kind),buynum:String(amount)})
      assert.ok(p.money<money,'Purchase failed '+item.item)
      return p.itm0===item.item?0:pos(code)
    }
    const meal=async(code,n=1)=>{
      for(let i=0;i<n;i++){
        const was=s.fed
        await act('feed',await buy(code))
        assert.equal(s.fed,(was??0)+1)
      }
    }
    // Buy weapons to sharpen Jojo’s claws and stock up on potions.
    const initial=await jojo()
    await meal('i01959',Math.min(11,Math.floor((p.money-1100)/800)))
    await meal('i01946',32)
    if(pos('i02611'))await act('drop',pos('i02611'))
    if(pos('i02612'))await act('drop',pos('i02612'))
    await buy('i00003',10)
    await buy('i00002',20)
    await act('status')
    await act('talk','nurse')
    show()
    log('trained',p.lvl,p.wepe,p.weps,p.wk,p.mhp)
    const trained=await jojo()
    assert.ok(trained.att>initial.att&&trained.wk>initial.wk&&trained.mhp>initial.mhp)
    await act('stance','suppress')
    await act('attack_crimson')
    for(let i=0;i<30&&p.action!=='corpse'&&!s.jojo_missing;i++){
      let j=await jojo()
      while(j.hp<j.mhp-630&&pos('i00002')){
        await act('feed',pos('i00002'))
        j=await jojo()
      }
      await energy()
      await act('jojo')
    }
    show()
    log(text(last).slice(0,194))
    assert.equal(p.action,'corpse')
    const code=hard?'i02602':'i01733'
    const corpse=await foe()
    assert.equal(meta(corpse).role,'crimson')
    log('>>> Crimson',corpse.money,contents(corpse).map(v=>v[0]))
    const slot=slots.find(i=>corpse['itm'+i]===token(code))
    assert.ok(slot)
    await act({mode:'corpse',command:'itm'+slot})
    if(p.itm0)await act({command:'itemget'})
    await back()
    assert.ok(pos(code))
    await act('use',pos(code))
    const list=await npcs('enforcer')
    assert.equal(list.length,3)
    assert.ok(list.every(n=>meta(n).route===(hard?'hard':'normal')))
    const scout=await act('scout')
    for(const n of list)assert.ok(scout.includes(t.world.catalog.render(n.name,'en')),n.name)
    for(const code of ['i00947','i01930','i00002'])if(pos(code))await act('drop',pos(code))
    if(hard)await meal('i01987',2)
    else await meal('i01986',3)
    const tonic=hard?'i01935':'i01934'
    await buy(tonic,15)
    await act('status')
    async function heal(){
      const power=hard?4500:2364
      for(let i=0;i<20&&pos(tonic);i++){
        const j=await jojo()
        if(j.hp>j.mhp-power*.87)break
        await act('feed',pos(tonic))
        assert.ok((await jojo()).hp>j.hp)
      }
    }
    const card=token('i00099')
    const cards=()=>slots.filter(i=>p['itm'+i]===card)
    async function fight(role){
      assert.ok(p.bid,'not in combat')
      assert.equal(meta(await foe()).role,role)
      for(let turn=0;turn<30&&!s.pending&&!s.result&&p.action!=='corpse';turn++){
        await heal()
        await energy()
        await act('jojo')
      }
      assert.equal(s.pending,false)
      if(!s.result)assert.equal(p.action,'corpse')
    }
    // A fragment and an enforcer may share a location. Leave and follow
    // the trail again until the right opponent is within reach.
    for(let i=0;i<3;i++){
      await heal()
      await energy(300)
      if(i)await act('scout')
      const living=(await npcs('enforcer')).filter(n=>n.hp>0)
      const found=living.find(n=>buttons('rush').includes(String(n.pls)))
      assert.ok(found,'Cannot follow scent to enforcer')
      for(let attempt=0;attempt<12;attempt++){
        await energy()
        await act('rush',found.pls)
        if(p.bid===found.pid)break
        await back()
        await act('move',0)
      }
      await fight('enforcer')
      const down=await foe()
      assert.equal(down.pid,found.pid)
      const target=slots.find(n=>down['itm'+n]===card)
      assert.ok(target)
      await act({mode:'corpse',command:'itm'+target})
      if(p.itm0)await act({command:'itemget'})
      await back()
      assert.equal(cards().length,i+1)
      assert.ok(cards().every(n=>p['itmsk'+n].includes(hard?'Z':'v')))
      await act('move',0)
      if(i<2){
        await meal(hard?'i01950':'i01962',2)
        if(!pos('i00003')||p['itms'+pos('i00003')]<5)await buy('i00003',9)
        await act('status')
      }
      show()
    }
    assert.equal(cards().length,3)
    const mixmask=cards().reduce((mask,i)=>mask|(1<<(i-1)),0)
    await act({mode:'itemmain',command:'itemmix',mixmask:String(mixmask)})
    show()
    if(p.itm0)await act({command:'itemget'})
    assert.equal(cards().length,0)
    const key=pos('i00405')
    assert.ok(key)
    assert.equal(p['itmsk'+key].includes('Z'),hard)
    await act('status')
    await heal()
    await energy(300)
    await act('use',key)
    assert.ok(s.gate_opened)
    const target=await foe()
    assert.equal(target.hp,hard?24000:5600)
    await fight('final')
    assert.equal(s.result,hard?'true':'normal')
    assert.equal((await row('SELECT hp FROM '+prefix+'players WHERE pid=?',target.pid)).hp,0)
    assert.equal(pos('i00405'),undefined)
    const completed=await room()
    assert.deepEqual([completed.gamestate,completed.winner,completed.winmode],[0,actor,hard?5:3])
    const account=()=>row('SELECT credits,credits2,validgames,wingames,achrev,nicksrev FROM bra_users WHERE username=?',actor)
    const after=await account()
    assert.deepEqual([after.validgames,after.wingames],[1,1])
    const beforeRestart=await send(actor,'end')
    inspect('end',beforeRestart)
    assert.ok(text(beforeRestart).includes(hard?'FL2':'FL1'))
    await t.restart()
    for(const language of ['zh-Hans','zh-Hant','en']){
      const story=text(await send(actor,'end',null,{language}))
      assert.ok(story.includes(hard?'FL2':'FL1'))
      assert.doesNotMatch(story,/[⟬⟦⟪]/u)
      if(language==='en')assert.equal(story,text(beforeRestart))
    }
    assert.deepEqual(await account(),after)
    assert.deepEqual([...checkEnglish],[])
    return {deaths:s.deaths,actions:s.revision,result:s.result,hp:target.mhp,feeds:s.fed}
  },{users:[]})
}
