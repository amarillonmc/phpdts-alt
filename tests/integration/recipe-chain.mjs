import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,token} from './solo.mjs'

export const recipeChain=(database,log=()=>{})=>players(database,async t=>{
  const {users:[chef,reader],founder:editor,player,enter,send,cmd,row,restart}=t
  const write=(query,...args)=>t.world.store.turn(({view})=>view.write(query,...args))
  const credit=async()=>(await row('SELECT credits2 FROM bra_users WHERE username=?',chef)).credits2
  const pending=()=>row('SELECT * FROM bra_vnmixitem ORDER BY iid DESC LIMIT 1')
  const submit=(data,lang='en',owner=chef)=>send(owner,'vn_postitem',data,{language:lang})
  const review=async(action,id)=>{
    const source=action==='withdraw'?'approved':'pending'
    const {rows}=await send(editor,'v1/admin/recipes',undefined,{get:{source}})
    const entry=rows.find(v=>Number(v.iid)===id)
    assert.ok(entry)
    await send(editor,'v1/admin/recipes',{action,source,id:String(id),stamp:entry.stamp})
  }
  const prep=async(items)=>{
    const values=inventory(items)
    await write('UPDATE bra_players SET '+Object.keys(values).map(k=>k+'=?').join(',')+' WHERE type=0 AND name=?',...Object.values(values),chef)
  }
  const contents=async()=>{
    const p=await player(chef)
    return Array.from({length:7},(_,i)=>p['itm'+i])
  }
  const mix=()=>cmd(chef,'itemmix',{mode:'itemmain',mixmask:'3'})
  await enter(chef)
  await write('UPDATE bra_users SET credits2=1000 WHERE username=?',chef)
  const name='锋利的电气毒性-改'
  const f={vnmode:'postmode',vsname0:'@i00579',vsname1:'@i00600',vrname:name,vrk:'HH',vre:'35',vrs:'2',vrsk:'',vrck:'h'}
  await submit(f,'zh-Hans')
  const first=await pending()
  assert.equal(first.itm,name)
  assert.equal(first.itmsk,'')
  assert.equal(await credit(),800)
  const edit={...f,exmode:'ep+'+first.iid,vrname:'Second edition'}
  const blocked=await submit(edit,'en',reader)
  assert.ok(JSON.stringify(blocked).length)
  assert.equal((await pending()).itm,name)
  assert.equal((await pending()).creator,chef)
  await review('approve',first.iid)
  const firstRef='@r'+first.iid
  const firstProduct=name+'⟬r'+first.iid+'⟭'
  const prepared=await send(chef,'vn_postitem')
  assert.ok(prepared.includes('value="'+firstRef+'"'))
  await prep({1:[token('i00579'),'Y',1,'1'],2:[token('i00600'),'Y',1,'1']})
  await mix()
  assert.ok((await contents()).includes(firstProduct))
  await submit({...f,vsname1:'@i00588'},'zh-Hant')
  const second=await pending()
  assert.notEqual(first.iid,second.iid)
  await review('approve',second.iid)
  const thirdRecipe={...f,vsname0:name,vrname:'Amber Test Flask'}
  const bad1=await submit(thirdRecipe)
  assert.equal(bad1.code,'recipe_ambiguous')
  assert.match(bad1.innerHTML.vmixprint,/@r/)
  const bad2=await submit({...thirdRecipe,vsname0:'@r999999'},'zh-Hant')
  assert.equal(bad2.code,'recipe_unknown')
  assert.match(bad2.innerHTML.vmixprint,/選擇/)
  assert.equal(await credit(),600)
  await submit({...thirdRecipe,vsname0:firstRef})
  const third=await pending()
  assert.equal(third.stf0,firstProduct)
  await review('approve',third.iid)
  assert.equal(await credit(),400)
  const final=thirdRecipe.vrname+'⟬r'+third.iid+'⟭'
  const load=(product)=>prep({1:[product,'HH',35,'2'],2:[token('i00600'),'Y',1,'1']})
  const sameName=name+'⟬r'+second.iid+'⟭'
  await load(sameName)
  await mix()
  assert.ok((await contents()).includes(sameName))
  assert.ok(!(await contents()).includes(final))
  await load(firstProduct)
  await review('withdraw',first.iid)
  const bad3=await submit({...thirdRecipe,vsname0:firstRef})
  assert.equal(bad3.code,'recipe_unknown')
  await submit(edit)
  assert.equal((await pending()).itm,edit.vrname)
  assert.equal(await credit(),400)
  await review('approve',first.iid)
  await restart()
  const lookup=await cmd(chef,'itemmain',{itemcmd:'itemmix',itemindex:firstRef})
  const ui=Object.values(lookup.innerHTML??{}).join('')
  const hint=/<dialog id="itemmix_tips"[^>]*>([\s\S]*?)<\/dialog>/.exec(ui)?.[1]??''
  log('lookup',Object.keys(lookup.innerHTML??{}),hint.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(-420))
  assert.ok(hint,'Crafting lookup dialog missing')
  assert.ok(hint.includes(edit.vrname)&&hint.includes(third.itm))
  assert.ok((await contents()).includes(firstProduct),'The original item is still in the pack')
  const after=await mix()
  log('reapproved recipe',after.innerHTML?.log?.slice(-175))
  assert.ok((await contents()).includes(final))
  assert.equal(await credit(),400)
  return {approved:3,spent:600,stale:3,oldLabelMatched:true}
})
