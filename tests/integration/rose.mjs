import {playSolo,inventory,token,contents} from './solo.mjs'
import {scene,packFrame} from '../../apps/server/replay.ts'
import {roseMask} from '../../packages/engine/clues.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const rose=token('i01484'),banner=token('i01731'),scarlet=token('i01485')
const parts=[['i01483','WK',1926,'∞','HNnrpc'],['i00091','Y'],['i02678','X'],['i00239','X']]
const pool=JSON.parse(readFileSync('resources/rules/BUFFALO/game/itemmix.func.json','utf8')).slip_list
const packet=parts=>inventory(Object.fromEntries(parts.map(([id,kind,e=1,s=1,sk=''],i)=>[i+1,[token(id),kind,e,s,sk]])))
const selected=p=>contents(p).filter(v=>v[0])

export function testRose(database,log=()=>{}){
  return playSolo(database,async t=>{
    const {row,arrange,player,advance,cmd,render}=t
    const saved=async()=>JSON.parse((await row('SELECT gamevars FROM bra_game WHERE groomid=0')).gamevars).random_mixlist?.royal_rose
    const request=(mixmask)=>({mode:'itemmain',command:'itemmix',mixmask})
    const combine=async(mixmask,seed)=>{
      advance(4500)
      const result=await cmd(request(mixmask),{seed})
      log('combine',mixmask,t.text(result).slice(-332))
      return result
    }
    const pack=async key=>{
      if((await player()).itm0===key){
        advance(2500)
        await cmd({mode:'itemmain',command:'itemadd'})
      }
      const pos=contents(await player()).findIndex(v=>v[0]===key)
      assert.ok(pos>0,'Expected crafted item '+key)
      return pos
    }
    assert.ok(!(await saved()))
    let answer
    for(const seed of [176,1337]){
      await arrange({...packet(parts),action:'',bid:0})
      const made=await combine('15',seed)
      assert.ok(t.text(made).includes('You crafted '+render(rose,'en')+' from '))
      const savedRow=await saved()
      assert.equal(savedRow.class,'hidden')
      const solution=savedRow.stuff[2]
      assert.deepEqual(savedRow.stuff,[rose,banner,solution])
      assert.ok(pool.includes(solution))
      if(answer)assert.equal(solution,answer)
      answer=solution
      const frame=scene(made,{post:request('15'),page:'command'},await player(),t.stamp)
      assert.ok(frame?.log.length)
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const name=render(solution,lang),hint=roseMask(name,lang)
        const clip=packFrame(frame).toString('utf8')
        for(const blob of [made.output,clip]){
          const response=t.world.catalog.response({language:lang},{data:blob})
          const json=JSON.parse(response.data)
          const rendered=JSON.stringify(json)
          assert.ok(rendered.includes(hint),'Missing localized clue in '+lang)
          assert.ok(!rendered.includes(solution.slice(1,-1)),'Item ID exposed')
          assert.ok(!rendered.includes(name),'Revealed solution instead of mask in '+lang)
          assert.doesNotMatch(rendered,/[⟪⟫⟦⟧⟬⟭]/u)
        }
      }
      const pos=await pack(rose)
      const fresh=await t.restart()
      assert.equal(fresh['itm'+pos],rose)
      assert.deepEqual(await saved(),savedRow)
    }
    const lookup=async (key,lang='en')=>{
      advance(2600)
      const form={mode:'command',command:'itemmain',itemcmd:'itemmix'}
      if(key)form.itemindex=key
      const ctx=await cmd(form,{language:lang})
      const out=t.world.catalog.response({language:lang},{data:ctx.output}).data
      const payload=JSON.parse(out)
      const ui=Object.values(payload.innerHTML??{}).join('')
      const dialog=/<dialog id="itemmix_tips"[^>]*>([\s\S]*?)<\/dialog>/.exec(ui)?.[1]
      const list=/<form[^>]*id="maincmd"[^>]*>[\s\S]*?id="itemindex"[^>]*>([\s\S]*?)<\/form>/.exec(ui)?.[1]
      log('lookup',key,lang,dialog?.length,list?.length,
        (key?dialog:list)?.replace(/<[^>]*?>/g,' ').replace(/\s+/g,' ').trim().slice(0,150))
      assert.ok(key?dialog:list,'Expected a crafting panel')
      assert.doesNotMatch(ui,/NotInThisRoom/)
      return key?dialog:list
    }
    const held=await player()
    for(const lang of ['en','zh-Hans','zh-Hant']){
      const other=await lookup('@i01485',lang)
      assert.ok(other.includes(render(rose,lang)), 'Missing public recipe')
      assert.ok(other.includes(render(token('i02922'),lang)), 'Missing masked ingredient')
      assert.ok(!other.includes(render(answer,lang)), 'Recipe search exposed the actual material')
      assert.ok(!other.includes(answer.slice(1,-1)), 'Recipe search exposed the actual ID')
      assert.ok(other.includes("@i01484"), 'No stable link to the original Rose')
      assert.doesNotMatch(other,/[⟪⟫⟦⟧⟬⟭]/u)
    }
    const forged=await lookup('@xNotInThisRoom')
    assert.ok(!forged.includes('NotInThisRoom'))
    const pos=contents(held).findIndex(v=>v[0]===rose)
    const free=Array.from({length:6},(_,i)=>i+1).filter(i=>i!==pos)
    const [i,j]=free
    const wrong=pool.find(v=>v!==answer)
    await arrange({['itm'+i]:banner,['itmk'+i]:'X',['itme'+i]:1,['itms'+i]:'1',
      ['itm'+j]:wrong,['itmk'+j]:'X',['itme'+j]:1,['itms'+j]:'1'})
    const mask=String([i,j,pos].reduce((n,k)=>n|(1<<(k-1)),0))
    const before=selected(await player())
    assert.ok(!(await lookup('')).includes("class=\"yellow\" onclick=\"$('itemindex').value='@i01485'"),'False positive for a wrong ingredient')
    const refused=await combine(mask,152)
    assert.match(t.text(refused),/You can’t combine/)
    assert.deepEqual(selected(await player()),before,'Wrong red material consumed ingredients')
    await arrange({['itm'+j]:answer})
    const ready=await lookup('')
    assert.ok(ready.includes("class=\"yellow\" onclick=\"$('itemindex').value='@i01485'"),'Backpack suggestions missed a craftable hidden recipe')
    await combine(mask,153)
    const final=await pack(scarlet)
    const completed=await t.restart()
    assert.equal(selected(completed).length,1)
    assert.deepEqual(contents(completed)[final].slice(0,5),[scarlet,'WK',179310,'∞','BNnrfcV'])
    return {recipes:2,locales:3,replay:true,repeat:true,wrongItem:true,links:true,smartmix:true}
  })
}
