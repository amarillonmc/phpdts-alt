import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,contents,token} from './solo.mjs'
import {chance} from '../../packages/engine/chance.mjs'

const read=p=>JSON.parse(p.clbpara)
const flash=p=>read(p).flash
const val=(s,k)=>s.split('name="'+k+'"')[1]?.match(/value="([^"]*)"/)?.[1]??''
const text=html=>String(html).replace(/<br\s*\/?>/gi,'\n').replace(/<[^<>]+>/g,'').trim()
const choices=(html,action)=>Array.from(html.matchAll(new RegExp('data-action="'+action+'" data-arg="([^"]*)"[^>]*>','g')),m=>m[1])
const languages=['en','zh-Hans','zh-Hant']

export const flashRecovery=(database,log=()=>{})=>players(database,async t=>{
  const {founder:actor,send,row,restart}=t
  const created=await send(actor,'index',{roomact:'create_ruleset',ruleset:'FLASH'})
  assert.equal(created.url,'index.php')
  const {groomid:id,starttime}=await row('SELECT g.* FROM bra_game g JOIN bra_users u ON u.roomid=g.groomid WHERE u.username=?',actor)
  assert.ok(id>0)
  const db='bra_s'+id+'_'
  const hero=()=>row('SELECT * FROM '+db+'players WHERE type=0')
  let now=1000*(starttime-t.world.arena.settings.utcOffsetMinutes*60)
  for(let i=1;i<=5;i++)await t.world.tick(now+=1000)
  let seed=501,commands=0
  const clock=()=>{
    const request=t.world.arena.request.bind(t.world.arena)
    t.world.arena.request=(view,input)=>{
      const overrides={...input.overrides}
      // Always take the shared encounter path. Jojo returns after step
      // one and must stay a companion on subsequent searches.
      if(input.post?.command==='flash_explore')overrides['revbattle\\calc_meetman_rate']=()=>100
      if(input.post?.command==='flash_use'&&input.post.arg==='6'){
        // Force just the explosion result of the three-way button roll.
        const rand=chance({seed}).random
        overrides.mt_rand=(a,b)=>a===1&&b===10?7:rand(a,b)
      }
      return request(view,{...input,now,overrides,seed:seed++})
    }
  }
  clock()
  const welcome=await send(actor,'valid')
  await send(actor,'valid',{flash_csrf:val(welcome,'flash_csrf'),club:'0',weapon:'WP'})
  const start=await hero()
  assert.equal(start.wep,token('i03228'))
  const panel=async(language='en',skin='universal')=>send(actor,'game',null,{language,skin})
  async function arrange(patch){
    await t.world.store.turn(({view})=>view.write('UPDATE '+db+'players SET '+Object.keys(patch).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(patch),start.pid))
  }
  async function act(action,arg='',{post,nonce,language='en'}={}){
    const who=await hero()
    const before=flash(who)
    const form=post??{mode:'command',command:'flash_'+action,arg:String(arg),extra:'',flash_rev:String(before.revision),flash_csrf:before.csrf}
    now+=1000
    const reply=await send(actor,'command',form,{nonce,language})
    const after=await hero()
    const s=flash(after),html=reply.innerHTML?.cmd??'',line=text(reply.innerHTML?.log??'')
    log(action,arg,s.revision,s.deaths,after.hp,after.action,s.parcel.length,line.slice(-146))
    assert.ok(html.includes('id="flash-state"'),action+' missing command panel')
    if(!post)assert.equal(s.revision,before.revision+(action==='status'?0:1),action+' '+line.slice(-94))
    commands++
    return {after,s,reply,html,line,form}
  }
  const slots=contents(start)
  const key=token('i00099')
  await arrange({...inventory({
    1:[token('i00689'),'HB',201,'7','',JSON.stringify({order:12})],
    2:[token('i01054'),'X',9,'1','',JSON.stringify({order:13})],
    3:slots[3],4:slots[4],
    5:[key,'X',1,'1'],6:[token('i00710'),'Y',1,'1']
  }),arh:token('i01101'),arhk:'DH',arhe:102,arhs:'74',arhsk:'F',arhpara:JSON.stringify({grade:17}),att:137,wp:61})
  const lost=await act('use','6')
  assert.equal(lost.after.hp,0)
  assert.equal(lost.after.state,30)
  assert.equal(lost.s.deaths,1)
  assert.ok(lost.s.pending)
  assert.equal(lost.after.itm6,'')
  assert.deepEqual(choices(lost.html,'revive'),[''])
  assert.ok(read(lost.after).quest.completed.FL_report_first)
  assert.ok(read(lost.after).quest.completed.FL_report_button,'button death report missing')
  for(const language of languages){
    const html=await panel(language)
    assert.deepEqual(choices(html,'revive'),[''])
    if(language==='en')assert.match(text(html),/Strange Button Explosion/)
  }
  assert.equal((await act('revive')).after.hp,1)
  const kept=await act('keep','weapon')
  assert.equal(kept.s.pending,false)
  assert.equal(kept.after.wep,start.wep)
  assert.equal(kept.after.arh,'')
  assert.equal(kept.after.itm1,key)
  assert.equal(kept.after.att,100)
  assert.equal(kept.after.wp,50)
  const qid='FL_recover_1'
  const quest=p=>read(p).quest.active[qid]
  const q=quest(kept.after)
  assert.equal(q.progress,0)
  assert.equal(q.need,2)
  assert.equal(q.loss.stats.att,37)
  assert.equal(q.loss.stats.wp,11)
  assert.equal(q.loss.equipment.arh.itmpara.grade,17)
  assert.equal(q.loss.bag.length,4)
  assert.deepEqual(choices(kept.html,'claim'),[qid])
  assert.match(kept.html,/Searches or kills: 0 \/ 2\./)
  assert.match(kept.html,/Recover the package lost on death 1/)
  assert.match(kept.html,/data-action="claim"[^>]+disabled/)
  const premature=await act('claim',qid)
  assert.deepEqual(quest(premature.after),q)
  assert.match(premature.reply.innerHTML.log,/role="alert"/)
  // Clear a small training area, leaving other maps and NPCs intact.
  const clearRoom=()=>t.world.store.turn(({view})=>{
    for(const table of ['mapitem','maptrap'])view.write('UPDATE '+db+table+' SET pls=6 WHERE pls=0')
    view.write('UPDATE '+db+'players SET pls=6 WHERE type>0 AND pls=0')
  })
  await clearRoom()
  for(let n=1;n<=2;n++){
    const step=await act('explore','1')
    assert.equal(quest(step.after).progress,n)
    assert.equal(step.after.itm0,'')
    assert.equal(step.after.wp,50,'Practice attack on a companion: '+step.line)
    assert.equal(step.after.hp,400)
    assert.equal(step.after.bid,0)
    const buddy=await row('SELECT * FROM '+db+'players WHERE type=97')
    assert.equal(read(buddy).flash_npc.role,'jojo')
    assert.equal(buddy.pls,step.after.pls)
    assert.equal(buddy.hp,buddy.mhp)
    if(n===2)assert.doesNotMatch(step.html,/data-action="claim"[^>]+disabled/)
  }
  const recovered=await act('claim',qid,{nonce:'flash_claim_request_01'})
  assert.equal(quest(recovered.after),undefined)
  assert.ok(read(recovered.after).quest.completed[qid])
  assert.equal(recovered.after.att,127)
  assert.equal(recovered.after.wp,58)
  assert.equal(recovered.after.itm4,token('i01101'))
  assert.equal(recovered.after.itms4,'74')
  assert.equal(recovered.after.itmsk4,'F')
  assert.equal(JSON.parse(recovered.after.itmpara4).grade,17)
  assert.equal(recovered.after.itm5,token('i00689'))
  assert.equal(recovered.after.itm6,token('i01054'))
  assert.equal(JSON.parse(recovered.after.itmpara6).order,13)
  assert.deepEqual(recovered.s.parcel.map(it=>it.itm),[slots[3][0],slots[4][0]])
  assert.deepEqual(choices(recovered.html,'parcel'),['0','1'])
  log('quests',text(recovered.html.match(/<template id="flash-quest-source">([\s\S]+?)<\/template>/)?.[1]).slice(0,395))
  assert.match(recovered.html,/Quests \/ Storage \(2\)/)
  const normal=contents(recovered.after)
  const actions=recovered.s.actions
  const blocked=await act('parcel',0)
  assert.deepEqual(blocked.s.parcel,recovered.s.parcel)
  assert.deepEqual(contents(blocked.after),normal)
  assert.match(blocked.line,/pack is full/i)
  assert.equal(blocked.s.actions,actions)
  const retried=await act('claim',qid)
  assert.deepEqual(retried.s.parcel,recovered.s.parcel)
  assert.equal(retried.after.att,127)
  assert.equal(retried.after.wp,58)
  await restart()
  clock()
  const fresh=await hero()
  const duplicate=await act('claim',qid,{post:recovered.form,nonce:'flash_claim_request_01'})
  assert.deepEqual(duplicate.reply,recovered.reply)
  assert.deepEqual(duplicate.after,fresh)
  for(const [i,language] of languages.entries()){
    const current=await panel(language,['classic','nouveau','mobile'][i])
    assert.deepEqual(choices(current,'parcel'),['0','1'])
    assert.equal(val(current,'flash_rev'),String(flash(fresh).revision))
    assert.ok(current.includes(t.world.catalog.title(language,slots[3][0].slice(1,-1))))
    assert.ok(current.includes(t.world.catalog.title(language,slots[4][0].slice(1,-1))))
  }
  await act('drop',6)
  const took=await act('parcel',0)
  assert.equal(took.after.itm6,slots[3][0])
  assert.equal(took.s.parcel.length,1)
  assert.equal(took.s.parcel[0].itm,slots[4][0])
  assert.deepEqual(choices(took.html,'parcel'),['0'])
  await act('drop',5)
  await restart()
  clock()
  // The other package now occupies index zero and there is room in
  // inventory. A stale browser must not take it via its former neighbor.
  const before=await hero()
  const stale=await act('parcel',0,{post:took.form})
  assert.equal(stale.s.revision,flash(before).revision)
  assert.deepEqual(stale.s.parcel,flash(before).parcel)
  assert.equal(stale.after.itm5,'')
  assert.match(stale.reply.innerHTML.log,/role="alert"/)
  const wrong=await act('parcel',1)
  assert.equal(wrong.after.itm5,'')
  assert.equal(wrong.s.parcel.length,1)
  const last=await act('parcel',0)
  assert.equal(last.after.itm5,slots[4][0])
  assert.equal(last.line,'You took Panacea out of storage.')
  assert.equal(last.after.itms5,'3')
  assert.equal(last.s.parcel.length,0)
  assert.equal(last.s.actions,actions)
  assert.deepEqual(choices(last.html,'parcel'),[])
  const journal=await act('journal')
  log('journal',journal.line.slice(0,387))
  assert.ok(journal.line.includes('Strange Button Explosion'))
  assert.doesNotMatch(journal.line,/\p{Script=Han}/u)
  assert.match(journal.line,/Rewind 1 · .+ · Strange Button Explosion/)
  // An acquired skill with no extra stat points or unkept items is
  // still a loss. Its saved level should return with the package.
  const trained=read(journal.after)
  trained.skill=['c1_crit']
  trained.skillpara={c1_crit:{lvl:2}}
  await arrange({...inventory({1:[key,'X',1,'1']}),clbpara:JSON.stringify(trained),att:100,wp:50})
  const again=await act('rewind')
  assert.equal(again.s.deaths,2)
  assert.deepEqual(again.s.loss.skill,['c1_crit'])
  const wake=await act('revive')
  assert.match(wake.line,/Awakening 2 · Newly collapsed areas:/)
  const reset=await act('keep','weapon')
  assert.ok(!Object.values(read(reset.after).skill??{}).includes('c1_crit'))
  const second=read(reset.after).quest.active.FL_recover_2
  assert.ok(second,'Unrecoverable skill after rewind')
  assert.equal(second.need,3)
  assert.deepEqual(second.loss.skill,['c1_crit'])
  assert.deepEqual(Object.values(second.loss.equipment),[])
  assert.deepEqual(second.loss.bag,[])
  assert.equal(Object.values(second.loss.stats).reduce((a,b)=>a+b,0),0)
  assert.equal(second.loss.skillpara.c1_crit.lvl,2)
  await clearRoom()
  for(let step=1;step<=3;step++){
    const found=await act('explore','1')
    assert.equal(read(found.after).quest.active.FL_recover_2.progress,step)
  }
  await restart()
  clock()
  const restored=await act('claim','FL_recover_2')
  assert.ok(Object.values(read(restored.after).skill).includes('c1_crit'))
  assert.equal(read(restored.after).skillpara.c1_crit.lvl,2)
  assert.ok(read(restored.after).quest.completed.FL_recover_2)
  // Keeping the existing skill with no actual loss must not produce a
  // free quest. No lost gear, unkept weapons or upgrades in this fixture.
  await arrange({wep:token('i00428'),wepk:'WN',wepe:0,weps:'∞',...inventory({1:[key,'X',1,'1']})})
  await act('rewind')
  await act('revive')
  const intact=await act('keep','stats')
  assert.equal(read(intact.after).quest.active?.FL_recover_3,undefined)
  assert.equal(read(intact.after).skillpara.c1_crit.lvl,2)
  return {commands,reports:2,recoveries:2}
},{users:['Witness']})
