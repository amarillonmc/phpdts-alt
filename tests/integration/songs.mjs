import assert from 'node:assert/strict'
import {playSolo,inventory,token} from './solo.mjs'

const card=n=>'【'+token('s'+String(n).padStart(5,'0'))+'】'
const slip=i=>token('i0'+String(1210+i))
const status=p=>JSON.parse(p.clbpara)
const prof=['wp','wk','wg','wc','wd','wf']
const languages=['en','zh-Hans','zh-Hant']

export function testSongs(database,log=()=>{}){
  return playSolo(database,async t=>{
    const {row,arrange,player,advance,cmd,render,restart}=t
    const game=()=>row("SELECT gamevars,arealist,weather FROM bra_game WHERE groomid=0")
    const field=async()=>JSON.parse((await game()).gamevars)
    const gear=n=>({art:card(n),artk:'ss',arte:1,arts:1,artsk:'',artpara:''})
    const actions=[]
    const step=async(form,lang='en',seed=3241)=>{
      advance(3400)
      const req=t.world.catalog.command(form,lang)
      const ctx=await cmd(req,{language:lang,seed})
      const p=await player()
      const progress=status(p).sis?.segments?.length
      const line=t.text(ctx).replace(/♪[^♪]*♪/g,'…')
      log(form.command,p.ss,progress,line.slice(0,104))
      for(const lang of languages){
        const view=render(String(ctx.globals.log??''),lang)
        assert.doesNotMatch(view,/[⟪⟫⟦⟧⟬⟭]/u)
      }
      actions.push(form.command)
      return {ctx,p,params:status(p),line}
    }
    const sing=(id,lang='en')=>step({mode:'command',command:'song',...(id?{songkind:id}:{})},lang)
    const sis=(cmd,order)=>step({mode:'sis',command:cmd,sis_order:order.join(',')})
    const take=async(i,lang)=>{
      const item=slip(i)
      await arrange({...inventory({1:[item,'Y',1,'1','']}),action:'',bid:0})
      return step({mode:'command',command:'itm1'},lang,510+i)
    }
    await arrange({...inventory(),...gear(21),ss:500,mss:500,action:'',bid:0})
    const locked=await sing('s00025')
    assert.equal(locked.p.ss,500,'Showcase used before unlock')
    assert.equal(locked.params.sis,undefined)
    const open=await sing(null)
    assert.equal(open.p.ss,420)
    assert.equal(open.params.sis.active,1)
    assert.deepEqual([...open.params.sis.pool].sort(),[0,1,2,3,4,5,6,7])
    const pool=open.params.sis.pool
    const x=await take(0,'en')
    assert.deepEqual(x.params.sis.segments,[pool[0]])
    assert.deepEqual(x.params.sis.used_shop,['A'])
    assert.equal(x.p.itm1,'')
    const again=await take(0,'zh-Hans')
    assert.deepEqual(again.params.sis.segments,[pool[0]])
    assert.equal(again.p.itm1,slip(0),'Duplicate shop note spent')
    const early=await sis('sing',[pool[0]])
    assert.equal(early.p.art,card(21))
    let complete
    for(let i=1;i<14;i++){
      const picked=await take(i,languages[i%3])
      assert.equal(picked.p.itm1,'')
      assert.equal(picked.params.sis.segments.length,i+1)
      if(i===7){
        const after=await restart()
        assert.deepEqual(status(after).sis.segments,pool)
        const rejected=await sis('sort',[0,0,1,2,3,4,5,6])
        assert.deepEqual(rejected.params.sis.segments,pool)
      }
      complete=picked
    }
    assert.deepEqual(complete.params.sis.used_shop,['A','B','C','D'])
    const original=[...pool,8,9,10,11,12,13]
    assert.deepEqual(complete.params.sis.segments,original)
    const extra=await take(14,'en')
    assert.deepEqual(extra.params.sis.segments,original)
    assert.equal(extra.p.itm1,slip(14))
    const wrong=[1,0,2,3,4,5,6,7,8,9,10,11,12,13]
    const silent=await sis('sort_silent',wrong)
    assert.deepEqual(silent.params.sis.segments,wrong)
    assert.deepEqual(status(await restart()).sis.segments,wrong)
    const miss=await sis('sing',wrong)
    assert.equal(miss.p.art,card(21))
    assert.ok(!((await field()).sunisshining?.[miss.p.pls]))
    const correct=[0,1,6,7,4,5,2,3,13,12,11,10,9,8]
    const sorted=await sis('sort',correct)
    assert.deepEqual(sorted.params.sis.segments,correct)
    assert.equal(sorted.p.ss,420)
    const loc=Number(sorted.p.pls)
    const npc=await row("SELECT pid FROM bra_players WHERE type<>0 AND hp>0 AND pls<>? LIMIT 1",loc)
    await t.world.store.turn(({view})=>{
      view.write('UPDATE bra_game SET weather=3 WHERE groomid=0')
      const data=JSON.stringify({smeo:[[3,'item','sample']],reserve:302})
      view.write('UPDATE bra_players SET pls=?,clbpara=? WHERE pid=?',loc,data,npc.pid)
      view.write("INSERT INTO bra_players(name,hp,mhp,pls,clbpara,type) VALUES('Local',400,900,?,?,0)",loc,data)
      view.write("INSERT INTO bra_players(name,hp,mhp,pls,clbpara,type) VALUES('Remote',400,900,254,?,0)",data)
      view.write("INSERT INTO bra_maptrap(itm,itmk,itme,itms,itmsk,pls,itmpara) VALUES('probe','TO',5,1,'',?,'')",loc)
    })
    const ok=await sis('sing',correct)
    assert.ok(ok.line.includes('Sunlit Sanctuary'))
    assert.equal(ok.p.art,'')
    assert.equal(ok.p.ss,420)
    assert.equal(ok.params.sis,undefined)
    for(const attr of ['mhp','msp'])assert.equal(ok.p[attr],sorted.p[attr]+60)
    for(const k of prof)assert.equal(ok.p[k],sorted.p[k]+30,k)
    assert.equal(ok.p.hp,ok.p.mhp)
    assert.equal(ok.p.sp,ok.p.msp)
    assert.equal((await field()).sunisshining[loc].extra,6)
    assert.equal((await game()).weather,1)
    assert.equal((await row('SELECT COUNT(*) AS n FROM bra_maptrap WHERE pls=?',loc)).n,0)
    assert.notEqual((await row('SELECT pls FROM bra_players WHERE pid=?',npc.pid)).pls,loc)
    const saved=await restart()
    for(const pid of [npc.pid,(await row("SELECT pid FROM bra_players WHERE name='Local'")).pid]){
      const info=status(await row('SELECT clbpara FROM bra_players WHERE pid=?',pid))
      assert.deepEqual(info.smeo,[])
      assert.equal(info.reserve,302)
    }
    assert.deepEqual(status(await row("SELECT clbpara FROM bra_players WHERE name='Remote'")).smeo,[[3,'item','sample']])
    assert.equal(saved.art,'')
    assert.equal((await field()).sunisshining[loc].extra,6)
    assert.equal(status(saved).sis,undefined)
    const replay=await sis('sing',correct)
    assert.equal(replay.p.mhp,saved.mhp)
    assert.equal(replay.p.wp,saved.wp)
    // An Element Master reads the reverse and consumes the item before
    // music progress is checked. A duplicate shop letter still grants an
    // element hint, though it can't grant another song segment.
    const elementParams={...open.params,skill:[],elements:{info:{}}}
    await arrange({...inventory(),...gear(21),ss:500,mss:500,action:'',bid:0,club:20,
      clbpara:JSON.stringify(elementParams)})
    const notes=doc=>Object.keys(doc.elements?.info?.sd??{})
    const checkHint=step=>{
      for(const [index,lang] of languages.entries()){
        const message=t.text(step.ctx,lang)
        assert.ok(message.includes(['one more hint','再送你一条提示','再送你一條提示'][index]))
        if(lang==='en')assert.doesNotMatch(message,/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u)
      }
    }
    const fieldNote=await take(5,'zh-Hant')
    checkHint(fieldNote)
    assert.equal(fieldNote.p.itm1,'')
    assert.deepEqual(fieldNote.params.sis.segments,[pool[0]])
    assert.equal(notes(fieldNote.params).length,1)
    await arrange({...inventory({1:[slip(0),'Y',1,'2','']})})
    const fromShop=await step({mode:'command',command:'itm1'},'en',551)
    checkHint(fromShop)
    assert.deepEqual([fromShop.p.itm1,fromShop.p.itms1],[slip(0),'1'])
    assert.deepEqual(fromShop.params.sis.segments,pool.slice(0,2))
    assert.ok(notes(fromShop.params).some(k=>/^sd[012]$/.test(k)))
    const copy=await step({mode:'command',command:'itm1'},'zh-Hans',550)
    checkHint(copy)
    assert.equal(copy.p.itm1,'')
    assert.deepEqual(copy.params.sis.segments,pool.slice(0,2))
    assert.deepEqual(copy.params.sis.used_shop,['A'])
    const resumed=status(await restart())
    assert.deepEqual(resumed.sis,copy.params.sis)
    assert.deepEqual(notes(resumed),notes(copy.params))
    return {actions:actions.length,notes:14,duplicates:2,locales:3,sanctuary:true,restarts:4,sharedNotes:3}
  })
}
