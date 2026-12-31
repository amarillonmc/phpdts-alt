import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import path from 'node:path'
import {withPlayer,trackMenus} from './player.mjs'
import {battleClock,sparring} from '../integration/duel-flow.mjs'
import {inventory,token} from '../integration/solo.mjs'
export const transfers=options=>withPlayer({...options,touch:true},'teammates',async tools=>{
  const {p,world,page,player,$,act,base,loadGame,log,shots}=tools
  const {form,swap,posts}=trackMenus(tools)
  const clock=battleClock()
  clock.attach(world)
  const friend=await page.context().browser().newContext({baseURL:base})
  const request=async(route,fields)=>{
    const response=await friend.request.post(route+'.php',{form:fields,headers:{Origin:base}})
    assert.equal(response.status(),200)
  }
  const name='Birch'
  const edit=(sql,...args)=>world.store.turn(({view})=>view.write(sql,...args))
  const other=()=>world.store.turn(({view})=>view.read("SELECT * FROM bra_players WHERE type=0 AND name=?",name)[0])
  try{
    const password=randomBytes(18).toString('hex')
    await request('/register',{username:name,npass:password,rnpass:password})
    await request('/valid',{mode:'enter',race:'0',club:'0',gender:'f',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
    await request('/command',{mode:'command',command:'end_dialogue'})
    const {a,b}=await sparring(world,p.name,name)
    const gear=inventory({1:[token('i00588'),'WK',21,'7','e'],2:[token('i00588'),'WK',39,'8','nc'],
      6:[token('i00106'),'WK',1122,'999','en']})
    await edit("UPDATE bra_players SET teamID='Amber' WHERE pid IN (?,?)",a.pid,b.pid)
    await edit('UPDATE bra_players SET '+Object.keys(gear).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(gear),p.pid)
    await loadGame('universal','en',360)
    clock.set(519)
    await act('command=search',()=>form.locator('[name=search]:visible').click())
    const message=form.locator('input[name=message]')
    await message.waitFor()
    const preview=async tag=>{
      await form.locator('[name=itm6]').scrollIntoViewIfNeeded()
      const metrics=await form.evaluate(el=>{
        const over=x=>Math.round(x.scrollWidth-x.clientWidth)
        const buttons=[...el.querySelectorAll('[name^=itm]')].filter(e=>e.offsetWidth)
        return {page:over(document.documentElement),form:over(el),buttons:buttons.length,clip:buttons.map(over)}
      })
      log(tag,metrics)
      await page.screenshot({path:path.join(shots,'teammates-'+tag+'.png')})
      assert.equal(metrics.buttons,3)
      assert.ok(metrics.page<=3&&metrics.form<=3&&metrics.clip.every(n=>n<4))
    }
    await preview('en')
    const note='The second one is yours!'
    await message.fill(note)
    await swap('language','zh-Hant')
    assert.equal(await message.inputValue(),note)
    await swap('skin','mobile')
    await preview('mobile')
    assert.equal(await message.inputValue(),note)
    await page.setViewportSize({width:1150,height:875})
    await swap('skin','classic')
    await swap('language','zh-Hans')
    await preview('classic')
    assert.equal(await message.inputValue(),note)
    const response=await act('command=itm2',()=>form.locator('[name=itm2]').click())
    assert.equal(new URLSearchParams(response.request().postData()).get('message'),note)
    assert.equal(posts.length,2)
    assert.equal((await player()).itm2,'')
    assert.equal((await other()).itme1,39)
    assert.equal((await other()).itmsk1,'nc')
  }finally{await friend.close()}
})
