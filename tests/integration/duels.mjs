// Start a BUFFALO round with two independent registered characters. Arrange
// the encounter and equipment only. Let the server perform the whole attack.
import {playSolo,inventory,token} from './solo.mjs'
import {randomBytes} from 'node:crypto'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const schema=JSON.parse(readFileSync('packages/storage/tables.json')).players.columns
const base={
  ...inventory(),hp:10000,mhp:10000,sp:10000,msp:10000,att:70,def:90,pose:0,tactic:2,wp:400,wk:395,wg:380,
  wc:100,wd:100,wf:100,inf:'',rage:0,club:0,money:777,pgroup:0,pls:2,action:'',bid:0,state:0,
  wep:token('i00588'),wepk:'WK',wepe:80,weps:30,wepsk:'',weppara:'',
  arb:token('i02635'),arbk:'DB',arbe:15,arbs:20,arbsk:'',arbpara:''
}
for(const slot of ['arh','ara','arf','art','wep2'])for(const tail of ['','k','e','s','sk','para']){
  const col=slot+tail
  base[col]=schema[col][1]
}
export async function testDuels(database,{log=()=>{},inspect=()=>{}}={}){
  return playSolo(database,async t=>{
    const {initial,visit,player,row,advance,cmd,render}=t
    const name='Bravo'
    await t.world.store.turn(({view})=>view.write(
      'INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,?,1000,1000,?)',
      name,randomBytes(12).toString('hex'),'f','{"nicks":[0]}','127.0.0.3'))
    const second={uid:3,ip:'127.0.0.3',language:'zh-Hant'}
    await visit('valid',{mode:'enter',race:'0',club:'0',gender:'f',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''},second)
    await cmd({mode:'command',command:'end_dialogue'},second)
    const other=()=>row("SELECT * FROM bra_players WHERE type=0 AND name=?",name)
    const rival=await other()
    assert.ok(rival)
    const update=(who,changes)=>t.world.store.turn(({view})=>{
      const fields={...base,clbpara:who.clbpara,...changes}
      assert.ok(Object.keys(fields).every(k=>Object.hasOwn(schema,k)&&k!=='pid'))
      view.write('UPDATE bra_players SET '+Object.keys(fields).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(fields),who.pid)
    })
    const logRows=[]
    const plain=(s,lang='en')=>render(String(s??''),lang).replace(/<br\s*\/?>/gi,' ').replace(/<[^>]*>/g,'').trim()
    const variants=['','r','u','uid','pie','rue','nd','cru']
    let returned=0
    for(let i=0;i<variants.length;i++){
      advance(15000)
      await update(initial,{action:'enemy',bid:rival.pid,wepsk:variants[i]})
      await update(rival,{wep:token('i00673'),wepk:'WP',wepe:60,wepsk:i%2?'e':''})
      const before=(await row('SELECT max(lid) AS last FROM bra_log'))?.last??0
      const battle=await cmd({mode:'revcombat',command:'K',message:i?'':'Good luck!'},{seed:617*i+821})
      const a=await player(),b=await other()
      const reply=await row("SELECT lid,log FROM bra_log WHERE toid=? AND type='c' AND lid>? ORDER BY lid DESC LIMIT 1",b.pid,before)
      const result={i,attack:plain(battle.globals.log),zh:plain(battle.globals.log,'zh-Hans'),raw:String(battle.globals.log),
        pid:a.pid,other:b.pid,hp:a.hp,rival:b.hp,action:a.action,bid:a.bid,
        response:render(reply?.log??'','en'),rivalText:reply?.log??''}
      inspect(result)
      log([i,result.attack.slice(0,120),a.hp,b.hp,reply?.lid])
      assert.ok(reply?.lid>before,'Missing combat record')
      assert.equal(a.action,'')
      assert.ok(a.hp>0&&a.hp<=base.hp&&b.hp>0&&b.hp<=base.hp)
      const dealt=base.hp-b.hp,taken=base.hp-a.hp
      assert.equal(plain(reply.log),'Alpha attacks you with Fruit Knife! You take '+dealt+' damage and counter for '+taken+'.')
      assert.match(result.attack,/You attack Bravo! You use Fruit Knife against Bravo\. \(Slash or stab\)/)
      if(!i)assert.ok(result.attack.includes('You shout at Bravo, “Good luck!”'))
      if(result.attack.includes('Bravo counterattacks!')){
        returned++
        assert.ok(result.attack.includes('Bravo uses Club against you. (Strike)'))
      }
      for(const message of [result.raw,reply.log]){
        for(const lang of ['en','zh-Hans','zh-Hant']){
          const out=plain(message,lang)
          assert.doesNotMatch(out,/[⟪⟫⟦⟧]/u)
          if(lang==='en')assert.doesNotMatch(out,/\p{Script=Han}|You’s|You is|You Use|You to |!Dealt|」/u)
          else if(message===reply.log){
            assert.ok(out.includes('Alpha')&&out.includes(String(dealt))&&out.includes(String(taken)),out)
          }
        }
      }
      logRows.push({id:reply.lid,neutral:reply.log})
    }
    assert.ok(returned>0)
    // Supply different multipliers. In BUFFALO the defense message names
    // the attacker even though only the defender's skill is used.
    const release=(who,level)=>JSON.stringify({...JSON.parse(who.clbpara),
      skill:['npc_wrelease'],skillpara:{npc_wrelease:{active:1,level}}})
    for(const reverse of [false,true]){
      const [x,y]=reverse?[rival,initial]:[initial,rival]
      let ctx
      for(let attempt=0;attempt<8;attempt++){
        advance(15000)
        await update(x,{action:'enemy',bid:y.pid,clbpara:release(x,3)})
        await update(y,{clbpara:release(y,2)})
        ctx=await cmd({mode:'revcombat',command:'K'},{...reverse?second:{},seed:821+337*attempt})
        // Weather may cause a miss. Never skip a hit with missing copy.
        if((await (reverse?player():other())).hp!==base.hp)break
      }
      assert.ok((await (reverse?player():other())).hp<base.hp,'Wild Release needs a landed blow')
      const en=plain(ctx.globals.log)
      const zh=plain(ctx.globals.log,'zh-Hans')
      const hant=plain(ctx.globals.log,'zh-Hant')
      log('wild release',x.name,en.slice(0,320))
      assert.ok(en.includes('You trigger Wild Release. Your base Attack is multiplied by 3!'),en)
      assert.ok(en.includes(y.name+' triggers Wild Release. Base Defense is multiplied by 2!'),en)
      assert.ok(zh.includes(y.name+'进行了野生解放，基础防御力变为原来的2倍！'))
      assert.ok(hant.includes(y.name+'進行了野生解放'))
      assert.doesNotMatch(en,/You triggers|You’s/)
    }
    await t.restart()
    for(const entry of logRows){
      const after=await row("SELECT toid,log FROM bra_log WHERE lid=?",entry.id)
      assert.equal(after?.toid,rival.pid)
      assert.equal(after?.log,entry.neutral)
      assert.ok(plain(after.log,'zh-Hant').includes('水果刀'))
    }
    return {fights:variants.length,wildRelease:2,counters:returned,restored:logRows.length}
  },{name:'Alpha'})
}
