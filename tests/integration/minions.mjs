// Use the original chatter selector, including its non-random and direct
// messages. Verify the projection, PostgreSQL recovery and actual chat reader.
import {playSolo,token} from './solo.mjs'
import {event,events} from '../../packages/engine/events.mjs'
import {from,keys,plain} from '../../packages/engine/values.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

export async function testMinions(database){
  return playSolo(database,async t=>{
    const messages=JSON.parse(readFileSync('tools/port/minions.json','utf8'))
    const fields={'[pls]':'South Gate','[newpls]':'West Pier','[caller]':'Taylor',
      '[plyr]':'Aria & Kit','[wth]':'Downpour','[status]':'HP 52/111','[itm]':token('i00588'),'[song]':token('s00004')}
    const values=from(fields)
    const source=Object.fromEntries(messages.map(([text,key])=>[events[key][0],text]))
    const before=(await t.row('SELECT max(cid) AS cid FROM bra_chat')).cid??0
    const post=()=>t.world.store.turn(({view})=>{
      const c=t.world.arena.request(view,{page:'clock',systemRoom:0,now:t.stamp,strict:true,seed:1661})
      c.include('include/game/aievent_minion.func.php',c.globals,true)
      const say=k=>c.f.ai93_chat('Soldier',k,values)
      say('drip_in')
      const pool=c.statics.get('ai93_chat').pool
      for(const key of keys(pool)){
        const n=keys(pool[key]).length
        for(let i=0;i<(n===1?1:24);i++)say(key)
      }
      for(const [,key,template] of messages.slice(-2))say(event(key,template))
      return view.read('SELECT cid,msg FROM bra_chat WHERE cid>? AND type=? ORDER BY cid',before,'2')
    },t.stamp)
    const rows=await post()
    const seen=new Set()
    for(const {msg} of rows){
      const code=Number(msg.match(/^⟪r(\d{5})⟫/)?.[1])
      if(!code)continue
      seen.add(code)
      const expected=source[code].replace(/\[\w+\]/g,m=>fields[m])
      assert.equal(t.render(msg,'zh-Hans'),t.render(expected,'zh-Hans'))
      assert.doesNotMatch(t.render(msg),/[\p{Script=Han}⟪⟫⟦⟧]|\[\w+\]/u)
    }
    assert.equal(seen.size,38)
    await t.restart()
    const reloaded=await t.world.store.turn(({view})=>{
      const c=t.world.arena.request(view,{page:'clock',systemRoom:0,now:t.stamp,strict:true,seed:1650})
      return plain(c.f.getchat(before,'',rows.length+12).msg,true)
    },t.stamp)
    for(const {cid,msg} of rows){
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const chat=t.render(reloaded[cid],lang)
        assert.ok(chat.includes(t.render(msg,lang).replaceAll('&','&amp;')),chat)
        assert.doesNotMatch(chat,/[⟪⟫⟦⟧]|img\/emoticons|Aria & Kit/u)
      }
    }
    return {variants:seen.size,roundTrips:rows.length}
  })
}
