// Dynamic controls supply extra form values at click time. Exercise the
// command route, including the bootstrap boundary which function fixtures skip.
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'
import {playSolo,inventory,token} from './solo.mjs'

const load=p=>JSON.parse(p.clbpara)
const active={state:0,club:0,hp:500,mhp:500,sp:500,msp:500,action:'',bid:0,pls:2,inf:'',pgroup:0}
export function testCommands(database,log=()=>{}){
  return playSolo(database,async t=>{
    const {initial,visit,player,row,advance,cmd,arrange,restart,text}=t
    const name='Bravo'
    await t.world.store.turn(({view})=>view.write(
      'INSERT INTO bra_users(username,password,groupid,gender,icon,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,2,?,1000,1000,?)',
      name,randomBytes(12).toString('hex'),'f','{"nicks":[0]}','127.0.0.3'))
    const second={uid:3,ip:'127.0.0.3',language:'zh-Hant'}
    await visit('valid',{mode:'enter',race:'0',club:'0',gender:'f',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''},second)
    await cmd({mode:'command',command:'end_dialogue'},second)
    const other=()=>row("SELECT * FROM bra_players WHERE type=0 AND name=?",name)
    let steps=0
    const step=async(form,options={})=>{
      advance(4500)
      const ctx=await cmd({mode:'command',...form},options)
      log(++steps,form.command,text(ctx).slice(0,164))
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const line=text(ctx,lang)
        assert.doesNotMatch(line,/[⟪⟦⟬]/)
        if(lang==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
      }
      return ctx
    }
    const team={mode:'team',command:'teammake',nteamID:'RedKites',nteamPass:'two',ticon:'4'}
    const join={...team,command:'teamjoin'}
    const quit={command:'team',teamcmd:'teamquit'}
    await arrange({...active,sp:1})
    await step({command:'team',teamcmd:'teammake'})
    assert.equal((await player()).teamID,'')
    await arrange(active)
    await step(team)
    assert.equal((await player()).teamID,team.nteamID)
    await step({...join,nteamPass:'wrong'},second)
    assert.equal((await other()).teamID,'')
    await step(join,second)
    assert.equal((await other()).teamID,team.nteamID)
    assert.equal((await other()).teamIcon,4)
    await restart()
    await step(quit,second)
    assert.equal((await other()).teamID,'')
    assert.equal((await other()).teamPass,'')
    assert.equal((await player()).teamID,team.nteamID)
    await step(quit)
    assert.equal((await player()).teamID,'')

    // Dice Rebel's second confirmation is added by the client, not the
    // normal item HTML. The unconfirmed attempt must not consume the card.
    const dice={command:'itm2'}
    await arrange({...active,...inventory({2:[token('i02204'),'ZB',24,'1','']})})
    await step(dice)
    assert.equal((await player()).club,0)
    assert.equal((await player()).itms2,'1')
    await step({...dice,c24_confirm:'1'})
    const rebel=await restart()
    assert.equal(rebel.club,24)
    assert.equal(rebel.itms2,'0')
    assert.equal(load(rebel).BGMBrand,'rixolamal')
    assert.ok(['c24_coin','c24_dice'].every(id=>load(rebel).skill.includes(id)))

    // An ordinary class card, one stack of supplies, and five regular mines.
    await arrange({...active,clbpara:initial.clbpara,...inventory({
      1:[token('i02062'),'ZB',25,'1',''],3:[token('i00947'),'HB',20,'2',''],5:[token('i00567'),'TN',36,'5','']
    })})
    await step({command:'itm1'})
    assert.equal((await player()).club,25)
    const wire={mode:'club25',command:'trip',c25_target:'3',c25_kind:'poison'}
    await step({...wire,c25_kind:'invalid'})
    assert.equal((await player()).itmpara3,'')
    await step(wire)
    const tagged=JSON.parse((await player()).itmpara3)
    assert.equal(tagged.c25_trip.mode,'poison')
    assert.equal(tagged.c25_trip.owner,initial.pid)
    const traps=()=>t.world.store.turn(({view})=>view.read('SELECT * FROM bra_maptrap WHERE itmsk=? ORDER BY tid',String(initial.pid)))
    const before=(await traps()).length
    await step({mode:'club25',command:'deploy',c25_target:'5',c25_count:'3'})
    const armed=await restart()
    assert.equal(armed.itms5,'2')
    assert.equal(armed.itms3,'2')
    const mines=(await traps()).slice(before)
    assert.equal(mines.length,9)
    assert.deepEqual(mines.map(m=>m.itme),[36,18,18,36,18,18,36,18,18])
    assert.equal(mines.filter(m=>JSON.parse(m.itmpara).c25_mine.copy).length,6)

    await arrange({...active,club:22,clbpara:initial.clbpara})
    const save={command:'special',sp_cmd:'sp_save_fireseed_select'}
    const keys={deploy:'93',items:'105',enhance:'112'}
    for(const [select_type,fireseed_id] of Object.entries(keys))await step({...save,select_type,fireseed_id})
    await step({...save,select_type:'other',fireseed_id:'33'})
    await step({...save,select_type:'deploy',fireseed_id:'bad'})
    assert.deepEqual(load(await restart()).fireseed_ui_state,keys)
    return {steps,team:2,rebel:rebel.club,traps:mines.length,choices:keys}
  })
}
