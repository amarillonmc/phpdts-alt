import {playSolo,inventory,token,contents} from './solo.mjs'
import {assertEnding} from './ending-history.mjs'
import assert from 'node:assert/strict'

export function testLockRelease(database,variant='true',log=()=>{}){
  return playSolo(database,async t=>{
    const {row,initial,advance,cmd,arrange,player,text}=t
    const boosted=variant==='assist',dark=variant==='dark'
    const trueKey=variant==='true'||boosted
    const ending=variant==='true'?'jiejin_Zv':'jiejin_v'
    const opening=variant==='true'?'012542':boosted?'012474':dark?'storyShards':'storyCards'
    const key=token('i00405')
    const parts=trueKey?['i00200','i00205']:Array(3).fill('i00099')
    const bag=dark?{1:[key,'Y',1,1,'vx']}:Object.fromEntries(parts.map((id,i)=>[i+1,[token(id),'X',1,1,'']]))
    const clb=JSON.parse(initial.clbpara)
    if(boosted)clb.wheelchair={learned:{wc_grow:1}}
    await arrange({...inventory(bag),clbpara:JSON.stringify(clb),teamPass:'private'})
    const game=()=>row("SELECT * FROM bra_game WHERE groomid=0")
    const go=await game()
    if(!dark){
      advance(4500)
      const made=await cmd({mode:'itemmain',command:'itemmix',mixmask:trueKey?'3':'7'})
      log('combine',text(made).slice(-180))
      if((await player()).itm0===key){
        advance()
        await cmd({mode:'itemmain',command:'itemadd'})
      }
    }
    await t.restart()
    const before=contents(await player())
    const slot=before.findIndex(v=>v[0]===key)
    assert.ok(slot>=1&&slot<=6,'No key in inventory')
    assert.equal(before[slot][4],trueKey?'Zv':dark?'vx':'v')
    assert.ok(!before.some(v=>parts.includes(v[0].slice(1,-1))))
    advance(12800)
    const result=await cmd({mode:'command',command:'itm'+slot})
    const final=await game()
    const winner=await row("SELECT * FROM bra_winners WHERE gid=?",go.gamenum)
    log('release',variant,text(result).slice(-192),final.winner,final.winmode)
    const state=JSON.parse(final.gamevars)
    assert.equal(state.ending_wheelchair,Number(boosted))
    assert.equal(state.ending_df_key,Number(dark))
    if(boosted)assert.match(text(result),/Standard Lock Release/)
    await assertEnding(t,{ending,final,winner,gid:go.gamenum,choice:{name:initial.name,options:{}},opening},log)
    assert.ok(!contents(await player()).some(v=>v[0]===key))
    return {variant,ending}
  })
}
