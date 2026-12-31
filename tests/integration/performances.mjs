// Real multi-player commands. Test fixtures can equip rare and unreleased
// cards without adding those cards to the public pools. The singer, a
// listener and an out-of-range listener enter independently.
import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {playSolo,inventory,contents,token} from './solo.mjs'
const key=n=>'s'+String(n).padStart(5,'0')
const song=n=>token(key(n))
const lyrics=p=>JSON.parse(p.clbpara)
const locales=['zh-Hans','zh-Hant','en']
const prof=['wp','wk','wg','wc','wd','wf']
const costs=[0,30,90,98,30,88,77,39,60,99,48,49,69,68,70,50,100,117,200,1,60,80,233,233,233,233]
const base={...inventory(),hp:580,mhp:1000,sp:580,msp:1000,ss:600,mss:600,att:70,def:90,pose:0,tactic:2,
  wp:187,wk:180,wg:175,wc:154,wd:124,wf:119,inf:'',rage:0,rp:2000,club:0,money:777,pgroup:0,pls:2,
  action:'',bid:0,state:0,wep:token('i00588'),wepk:'WK',wepe:80,weps:'30',wepsk:'',weppara:'',
  arb:token('i02635'),arbk:'DB',arbe:20,arbs:'20',arbsk:'',arbpara:'',art:'',artk:'',arte:0,arts:'0',artsk:'',artpara:''}
const equipped=n=>({art:'【'+song(n)+'】',artk:'ss',arte:costs[n],arts:'1'})
const stats=p=>[p.wep,p.wepk,p.wepe,p.weps,p.wepsk,p.weppara]
const gains=(p,amount)=>{for(const k of prof)assert.equal(p[k],base[k]+amount,k)}
const changes=(view,actor,data)=>{
  assert.ok(Object.keys(data).every(k=>Object.hasOwn(actor,k)&&k!=='pid'))
  view.write('UPDATE bra_players SET '+Object.keys(data).map(k=>k+'=?').join(',')+' WHERE pid=?',...Object.values(data),actor.pid)
}
export function performances(database,log=()=>{}){
  return playSolo(database,async t=>{
    const {initial,player,visit,advance,cmd,row,restart,text}=t
    const game=()=>row("SELECT gamevars,arealist,areanum,areatime,weather FROM bra_game WHERE groomid=0")
    const vars=async()=>JSON.parse((await game()).gamevars)
    const world=fn=>t.world.store.turn(({view})=>fn(view))
    const get=pid=>row('SELECT * FROM bra_players WHERE pid=?',pid)
    const when=(actor,data)=>world(view=>changes(view,actor,data))
    const enter=async (name,uid)=>{
      const ip='127.0.0.'+uid
      await world(view=>view.write(
        'INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,?,1000,1000,?)',
        name,randomBytes(12).toString('hex'),'f','{"nicks":[0]}',ip))
      const auth={uid,ip,language:locales[uid%3]}
      await visit('valid',{mode:'enter',race:'0',club:'0',gender:'f',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''},auth)
      await cmd({mode:'command',command:'end_dialogue'},auth)
      const p=await row('SELECT * FROM bra_players WHERE type=0 AND name=?',name)
      assert.ok(p)
      return [p,auth]
    }
    const [alto,listener]=await enter('Alto',3)
    const [bass,bassAuth]=await enter('Bass',4)
    const hear=()=>get(alto.pid),distant=()=>get(bass.pid)
    const para=(person,extra)=>JSON.stringify({...lyrics(person),randver1:68,randver2:150,randver3:666,...extra})
    const place=async(n,data={},others={},weather=1,extra={})=>world(view=>{
      changes(view,initial,{...base,...(n?equipped(n):{}),clbpara:para(initial,extra),...data})
      changes(view,alto,{...base,clbpara:para(alto,{}),pls:data.pls??base.pls,...others})
      changes(view,bass,{...base,clbpara:para(bass,{}),pls:9})
      view.write('UPDATE bra_game SET weather=? WHERE groomid=0',weather)
    })
    let calls=0
    const seen=new Set()
    const play=async(n,{lang=locales[calls%3],label=false,seed=1432,readCard=false,ok=true}={})=>{
      advance(3600)
      const title=t.world.catalog.title(lang,key(n))
      const form={mode:'command',command:'song',...readCard?{}:{songkind:label?title:key(n)}}
      const ct=await cmd(t.world.catalog.command(form,lang),{language:lang,seed})
      const p=await player()
      const en=text(ct)
      log(++calls,key(n),p.ss,p.hp,en.replace(/♪[^♪]*♪/gu,'…').slice(0,183))
      for(const locale of locales){
        const v=text(ct,locale)
        assert.doesNotMatch(v,/[⟪⟫⟦⟧⟬⟭]/u)
        if(locale==='en')assert.doesNotMatch(v,/\p{Script=Han}/u)
      }
      const meta=lyrics(p)
      if(ok){
        assert.ok(meta.songbook?.[song(n)],'Not learned '+key(n)+' at '+calls+' '+JSON.stringify([p.pls,p.hp,p.state,p.action,p.bid,p.inf,p.ss,p.art,p.artk,p.arts,p.itm0,meta.showcase_done,meta.dialogue,meta.noskip_dialogue,ct.status])+': '+en.slice(-310))
        seen.add(n)
      }
      return {p,meta,en,ct}
    }
    // A forged selection or insufficient energy cannot start a song.
    await place(1,{ss:29})
    assert.equal((await play(1,{ok:false})).p.ss,29)
    assert.equal((await play(3,{ok:false})).p.ss,29)
    await place(1)
    const first=await play(1,{readCard:true})
    assert.equal(first.p.def,120)
    assert.equal(first.p.ss,570)
    assert.equal((await hear()).def,120)
    assert.equal((await distant()).def,90)
    await place(2)
    assert.equal((await play(2,{label:true})).p.att,100)
    assert.equal((await hear()).att,100)
    assert.equal((await distant()).att,70)
    await place(3)
    const love=await play(3,{label:true,lang:'en'})
    assert.deepEqual([love.p.ss,love.p.mss,love.p.rp],[522,620,1950])
    const marker=JSON.stringify({effect:42})
    await place(4,{weppara:marker},{weppara:marker})
    const npc=await row("SELECT * FROM bra_players WHERE type>0 AND hp>0 AND pls=2 LIMIT 1")
    assert.ok(npc)
    const chicken=await play(4,{label:true,lang:'zh-Hant'})
    const weapon=[token('i02595'),'WC',55,'55','z','']
    assert.deepEqual(stats(chicken.p),weapon)
    assert.deepEqual(stats(await hear()),weapon)
    assert.deepEqual(stats(await distant()),stats(base))
    assert.deepEqual(stats(await get(npc.pid)),stats(npc))
    assert.deepEqual(stats(await restart()),weapon)
    assert.deepEqual(stats(await hear()),weapon)
    await place(4)
    await when(bass,{pls:2,hp:0})
    await play(4)
    assert.deepEqual(stats(await distant()),stats(base))
    // Saihate counts every eligible body, but the original scans for the
    // best item only until it has found the first body with any loot.
    const trio=await world(view=>view.read('SELECT * FROM bra_players WHERE type>0 AND hp>0 AND type NOT IN (88,92) ORDER BY pid LIMIT 4'))
    await place(5,{}, {},5)
    await world(view=>{
      for(const actor of trio.slice(0,3))changes(view,actor,{hp:0,pls:254})
      view.write('UPDATE bra_players SET pls=254 WHERE hp<=0 AND pls=2')
    })
    const empty=await play(5)
    assert.equal((await game()).weather,0)
    assert.deepEqual([empty.p.hp,empty.p.sp,empty.p.rp],[610,610,1985])
    const prize=[token('i02595'),'WC',3600,'7','z',marker]
    await place(5,{hp:130,sp:175},{},17)
    for(const [i,actor] of trio.entries()){
      await when(actor,{...base,...inventory({6:prize}),money:88+i,hp:0,pls:2,
        wepe:i===1?8500:200,...(i>=2?{type:i===2?88:92}:{})})
    }
    const sail=(await play(5)).p
    assert.deepEqual([sail.hp,sail.mhp,sail.sp,sail.mss,sail.ss,sail.rp,sail.money],[630,1030,675,620,532,1880,954])
    gains(sail,20)
    assert.deepEqual(contents(sail)[0],prize)
    for(let i=0;i<4;i++){
      const c=await get(trio[i].pid)
      assert.deepEqual([c.pls,c.money,c.wep,c.itm6],i<2?[254,0,token('i00428'),'']:[2,88+i,base.wep,prize[0]])
    }
    assert.equal((await game()).weather,17)
    assert.deepEqual(contents(await restart())[0],prize)
    for(const p of trio)await when(p,Object.fromEntries(Object.keys({...base,type:0}).map(k=>[k,p[k]])))
    for(const [pls,prev,rng,effect] of [[2,'',666,''],[3,'',500,'x'],[12,'',499,'k'],[18,'x',500,'xk'],[20,'xk',666,'xk']]){
      await place(6,{pls,wepsk:prev},{},1,{randver3:rng})
      const stun=await play(6)
      const target=await hear()
      assert.equal(stun.meta.setsuna_mute,3)
      assert.equal(target.inf,'i')
      assert.equal(lyrics(target).lasttimes.inf_dizzy,5)
      assert.equal((await distant()).inf,'')
      assert.equal(stun.p.wepsk,effect)
      assert.equal(stun.p.wepe,prev==='xk'?110:80)
      assert.equal(Number(stun.p.weps),prev==='xk'?40:30)
    }
    await place(7,{inf:'habf'})
    const roll=await play(7)
    assert.deepEqual([roll.p.inf,roll.p.rage,roll.meta.song_rolling],['',100,1])
    await when(initial,{rage:145})
    const second=await play(7)
    assert.deepEqual([second.p.rage,second.meta.song_rolling],[145,2])
    await place(8,{pls:12},{},7)
    const sky=await play(8)
    assert.equal((await game()).weather,1)
    assert.equal(sky.p.sp,680)
    const soar=(await play(8)).p
    assert.deepEqual([soar.hp,soar.mhp,soar.sp,soar.msp,soar.rp],[640,1060,1060,1060,1920])
    gains(soar,15)
    const wings=await play(8)
    assert.ok(Object.values(wings.meta.skill).includes('npc_flying'))
    gains(wings.p,30)
    gains((await play(8)).p,40)
    for(const n of [1,2,5,6]){
      await place(9,{inf:'habf',wepe:6500,arbs:'∞'}, {},1,{song_philosophyz:n-1})
      const {p,meta}=await play(9)
      const inc=n<=5?Math.ceil(100/n):0
      const max=n<=5?1000+Math.round(84/n):1000
      assert.deepEqual([p.att,p.def,p.hp,p.mhp,p.inf],[70+inc,90+inc,max,max,''])
      assert.deepEqual([p.wepe,Number(p.weps),p.arbe,p.arbs],[6500+(n<=5?Math.ceil(500/n):0),30+(n<=5?Math.ceil(4.5/n):0),20+(n<=5?Math.ceil(3/n):0),'∞'])
      assert.deepEqual([p.rp,p.mss,meta.song_philosophyz,meta.rewrite_kagari_shield],[1400,580,n,1])
    }
    const dango=new Map([
      [token('i03285'),['HB',120,'2','u']],
      [token('i03286'),['HH',250,'2','z']],
      [token('i03287'),['HM',null,'1','']],
      [token('i03288'),['MD',15,'2','']],
      [token('i03289'),['HB',80,'4','']]
    ])
    const remaining=new Set(dango.keys())
    for(let i=0;i<60&&remaining.size;i++){
      await place(10,{hp:990,sp:990},{},18)
      const {p}=await play(10,{seed:517+i})
      assert.deepEqual([p.rp,p.hp,p.sp],[1950,1040,1040])
      assert.ok(dango.has(p.itm0),p.itm0)
      const [k,e,s,sk]=dango.get(p.itm0)
      if(e===null)assert.ok(p.itme0>=10&&p.itme0<=68)
      assert.deepEqual(contents(p)[0],[p.itm0,k,e??p.itme0,s,sk,''])
      if(!remaining.delete(p.itm0))continue
      advance(3000)
      await cmd({mode:'itemmain',command:'itemget'})
      assert.deepEqual(contents(await player())[1],contents(p)[0])
      if(k==='HH'||k==='HB'){
        await when(initial,{hp:400,sp:500})
        advance(3000)
        const use=await cmd({mode:'command',command:'itm1'})
        assert.doesNotMatch(text(use),/[\p{Script=Han}⟪⟦]/u)
        const after=await player()
        assert.deepEqual([after.hp,Number(after.itms1)],[400+e,Number(s)-1])
        assert.equal(after.sp,k==='HB'?500+e:500)
      }
    }
    assert.equal(remaining.size,0)
    await place(11,{exp:0,rage:17,wepsk:'Vx',arbsk:'IV',artsk:'V'},{exp:0,rage:9,bid:initial.pid,action:'enemy'},1,{skill:['inf_cursed']})
    await world(view=>{
      for(const pls of [2,9])view.write("INSERT INTO bra_maptrap(itm,itmk,itme,itms,itmsk,pls,itmpara) VALUES('probe','TO',5,1,'',?,'')",pls)
    })
    const friendly=await play(11)
    assert.equal((await row("SELECT COUNT(*) AS n FROM bra_maptrap WHERE pls=2")).n,0)
    assert.equal((await row("SELECT COUNT(*) AS n FROM bra_maptrap WHERE pls=9 AND itm='probe'")).n,1)
    assert.ok(!Object.values(friendly.meta.skill||{}).includes('inf_cursed'))
    const friend=friendly.p
    assert.deepEqual([friend.sp,friend.rage,friend.exp,friend.wepsk,friend.arbsk,friend.artsk],[614,0,17,'x','I',''])
    assert.deepEqual(contents(friend)[0],[token('i02691'),'HB',150,'2','z',''])
    const other=await hear()
    assert.deepEqual([other.sp,other.rage,other.exp,other.bid,other.action],[598,0,9,0,''])
    const area=g=>g.arealist.split(',').map(Number)
    const prior=await game()
    const anchor=area(prior).find((v,i)=>i>prior.areanum&&v>=1&&v<=12)
    await place(12,{pls:anchor,inf:'habf',hp:411,sp:435})
    const link=await play(12)
    assert.deepEqual([link.p.hp,link.p.sp,link.p.inf,link.meta.star_mark_pls],[706,718,'ha',anchor])
    const skyChart=await game()
    assert.equal(skyChart.weather,17)
    assert.deepEqual(area(skyChart),[...area(prior).filter(n=>n!==anchor),anchor])
    assert.equal(lyrics(await restart()).star_mark_pls,anchor)
    await when(initial,{pls:anchor===2?3:2})
    const again=await play(12)
    assert.equal(again.p.pls,anchor)
    assert.equal(again.meta.star_mark_pls,undefined)
    // An invalid spot must be replaced with a safe location.
    await place(12,{}, {},1,{star_mark_pls:254})
    const fallback=await play(12)
    assert.ok(area(skyChart).slice(skyChart.areanum+1).includes(fallback.p.pls))
    const food=inventory(Object.fromEntries(['HH','HS','HB','HM','WK','HB'].map((k,i)=>[i+1,[token('i03286'),k,18,i===5?'∞':'2','']])))
    await place(13,food)
    const beat=await play(13)
    assert.deepEqual([beat.meta.japari_line,beat.p.pose,beat.p.wp,beat.p.wk],[5,6,227,180])
    assert.deepEqual(contents(beat.p).slice(1).map(a=>a[3]),['3','3','3','2','2','∞'])
    for(const [w,refund] of [[2,false],[3,true],[7,true],[8,false],[12,true],[13,true],[14,false]]){
      await place(14,{hp:999,sp:999,inf:'abi'}, {},w,{randver1:160})
      const {p,meta}=await play(14)
      assert.deepEqual([p.ss,p.inf,p.arbsk,meta.charge1],[530+(refund?35:0),'ab','I',101])
      assert.ok(meta.randver1>=128&&meta.randver1<=160)
      assert.ok(p.hp>=1119&&p.hp<=999+3*meta.randver1)
      assert.equal(p.hp,p.sp)
      gains(p,refund?25:0)
    }
    for(const [w,mult] of [[2,1],[3,2],[16,2],[17,1]]){
      await place(15,{inf:'habf',hp:15,sp:15}, {},w)
      const {p,meta}=await play(15)
      assert.deepEqual([p.def,p.mhp,p.inf],[90+80*mult,1000+120*mult,''])
      const total=meta.randver1+meta.randver2+meta.randver3
      assert.ok(p.hp>=15+Math.round(total/2)&&p.hp<=15+total)
      assert.equal(p.sp,Math.min(p.hp,p.msp))
      assert.ok(Object.values(meta.skill).includes('buff_shield'))
      const shield=meta.skillpara.buff_shield.svar
      assert.ok(shield>=Math.round(total/4)&&shield<=Math.round(total/2))
    }
    // Type 90 can also be robbed. Place them away from the single-target scenarios.
    await world(view=>view.write('UPDATE bra_players SET pls=9 WHERE type=90 AND hp>0'))
    for(const [pls,prev,w,expected] of [[7,'',8,0],[16,'l',16,0],[29,'l*',17,17],[2,'',7,7]]){
      await place(16,{pls,wepsk:prev},{...inventory({5:prize}),clbpara:para(alto,{smeo:[[9,'item','sample']]}),bid:initial.pid,action:'enemy'},w)
      await when(bass,{clbpara:para(bass,{smeo:[[3,'item','other']]})})
      const forest=await play(16)
      const victim=await hear()
      assert.equal((await game()).weather,expected)
      assert.deepEqual([lyrics(victim).smeo,victim.bid,victim.action],[[],0,''])
      assert.equal(lyrics(victim).randver3,666)
      assert.deepEqual(lyrics(await distant()).smeo,[[3,'item','other']])
      assert.deepEqual([forest.p.sp,forest.p.pose],pls===2?[580,0]:[1000,4])
      assert.equal(forest.p.wepsk,'l*')
      assert.equal(forest.p.wepe,prev==='l*'?180:80)
      assert.deepEqual(contents(forest.p)[0],prize)
      assert.deepEqual([victim.itm5,victim.itmpara5],['',''])
      if(pls===7){
        await restart()
        assert.deepEqual(lyrics(await hear()).smeo,[])
        assert.deepEqual(lyrics(await distant()).smeo,[[3,'item','other']])
      }
    }
    for(const [id,booze] of [['i00593',true],['i00600',false]]){
      await place(17,{...inventory({6:[token(id),'HS',1,'1','']}),arb:booze?token('i01554'):base.arb},{wepk:'WKF',wepsk:'nnxs'})
      const original=await game()
      const {p}=await play(17)
      const next=await game()
      assert.equal(next.areatime,original.areatime+300)
      const delayed=[3,12,18,20].filter(n=>area(original).indexOf(n)>original.areanum)
      assert.deepEqual(area(next),[...area(original).filter(n=>!delayed.includes(n)),...delayed])
      assert.deepEqual([p.wepe,p.wepsk,p.arbe,p.arbsk],booze?[100,'v',25,'v']:[100,'v',20,''])
      const audience=await hear()
      assert.deepEqual([audience.wepk,audience.wepsk,(await distant()).wepk],['WP','xs','WK'])
      assert.deepEqual([p.rage,p.att],booze?[255,170]:[0,70])
      gains(p,booze?50:0)
    }
    await place(20)
    const gravity=await play(20)
    assert.ok(Object.values(gravity.meta.skill).includes('gravity'))
    assert.deepEqual([gravity.p.mhp,gravity.p.hp],[1000,580])
    assert.deepEqual([(await hear()).mhp,(await hear()).hp,(await distant()).mhp],[1010,590,1000])
    // The title only refunds the first performance in one of four towns.
    await place(2,{nick:125},{},1,{skill:['tl_reward_125']})
    assert.equal((await play(2)).p.ss,510)
    await when(initial,{pls:3})
    const refund=await play(2)
    assert.deepEqual([refund.p.ss,refund.meta.tr_125],[510,1])
    await when(initial,{pls:20})
    assert.equal((await play(2)).p.ss,420)
    await when(initial,{nick:0})
    // Performing the season set uses the instrument itself. It neither
    // teaches Love Song nor changes the singer's Song Energy.
    await place(0,{wep:token('i01546'),wepk:'WF',arb:token('i01554')},{},1,{skill:['set_season'],setitems:{season:2}})
    advance(3000)
    const tour=await cmd({mode:'revskpts',command:'upgskill_set_season'})
    const singer=await player()
    log('season',text(tour).slice(0,320))
    assert.equal(singer.wep,token('i00428'))
    assert.equal(singer.ss,600)
    assert.equal(lyrics(singer).songbook?.[song(3)],undefined)
    assert.equal(lyrics(singer).achvars.ach506,undefined)
    const season=JSON.parse((await row('SELECT achrev FROM bra_users WHERE uid=2')).achrev)[506]
    assert.deepEqual([season.v,season.l],[1,1])
    const field=await vars()
    for(const town of [3,12,18,20]){
      const e=field.songecho[town]
      assert.deepEqual([e.song,e.season,e.power],[song(3),1,98])
    }
    await place(1,{ss:5000,mss:5000})
    for(const i of [0,1,2,2]){
      const r=await play(1)
      const e=(await vars()).songecho[2]
      assert.deepEqual([e.song,e.resonance,e.power,e.expire-r.ct.globals.now],[song(1),i,Math.floor(30*1.5**i),300+150*i])
    }
    const turnCard=async n=>when(initial,{...inventory(),...equipped(n),action:'',bid:0,hp:900,pls:2})
    for(const n of [2,3,7,8,9,10,11,13]){
      await turnCard(n)
      await play(n)
    }
    const nine=lyrics(await player())
    assert.equal(Object.keys(nine.songbook).length,9)
    assert.ok(!nine.showcase)
    await turnCard(22)
    const blocked=await play(22,{ok:false})
    assert.ok(!blocked.meta.showcase_sung)
    await turnCard(14)
    const ten=await play(14)
    assert.equal(Object.keys(ten.meta.songbook).length,10)
    assert.equal(ten.meta.showcase,1)
    assert.equal(lyrics(await restart()).showcase,1)
    await when(initial,{art:'',arts:'0',artk:'',arte:0})
    const snow=await play(22,{label:true})
    const worldEcho=(await vars()).worldecho
    assert.deepEqual([snow.meta.showcase_sung[song(22)],worldEcho.song,worldEcho.power,worldEcho.double,(await game()).weather],[1,song(22),233,1,7])
    // Each listener hears the local echo on their first action and then
    // the island echo. A reconnect cannot collect either echo twice.
    const localEcho=(await vars()).songecho[2]
    await world(view=>view.write('UPDATE bra_players SET pls=9 WHERE type<>0 AND hp>0'))
    await when(alto,{ss:599,mss:600,pls:2})
    const listen=async()=>{
      // Keep another player from ambushing the singer during an echo search.
      await when(initial,{pls:9})
      await when(alto,{...inventory(),bid:0,action:'',pls:2,hp:1000,sp:1000})
      advance(3600)
      const ct=await cmd({mode:'command',command:'search'},{...listener,seed:77})
      const r=await hear()
      await when(initial,{pls:2})
      log('listener',r.ss,r.mss,text(ct).slice(0,170))
      return r
    }
    const local=await listen()
    assert.deepEqual([local.ss,local.mss,lyrics(local).echo_claimed[2],lyrics(local).echo_claimed.world],[606,606,localEcho.serial,undefined])
    await restart()
    const island=await listen()
    assert.deepEqual([island.ss,island.mss,lyrics(island).echo_claimed.world],[636,636,worldEcho.serial])
    assert.equal((await listen()).ss,636)
    await play(22)
    const echoed=await vars()
    assert.equal(echoed.worldecho.serial,worldEcho.serial)
    assert.equal(echoed.songecho[2].song,song(22))
    assert.ok(!echoed.songecho[2].double)
    assert.equal((await listen()).ss,651)
    // An expired serial cannot be claimed even after a restart.
    const lastEcho=await play(2)
    advance(300000)
    assert.equal((await listen()).ss,651)
    const old=Number(snow.ct.globals.now)
    const current=Number(lastEcho.ct.globals.now)+303
    for(const [i,p] of trio.slice(0,2).entries())await when(p,{hp:0,pls:9,endtime:i===0?old-10000:current})
    const dance=await play(23)
    assert.equal((await get(trio[0].pid)).pls,2)
    assert.equal((await get(trio[1].pid)).pls,9)
    assert.equal(dance.meta.showcase_sung[song(23)],1)
    const caramel=await play(24)
    assert.equal(caramel.meta.dance_step,10)
    const priorStep=await game()
    const choices=area(priorStep).slice(priorStep.areanum+1).filter(n=>n!==2).sort((a,b)=>a-b)
    const at=choices.indexOf(5)
    assert.ok(at>0)
    // A real AI interceptor or a mine at the Command Center can kill
    // the singer between the dance and the finale. Spend Catstep on every
    // move, retaining all song counters and checking the resulting location.
    const danceClub=caramel.p.club
    for(let i=10;i>=0;i--){
      const before=await player()
      await when(initial,{...inventory(),pls:2,action:'',bid:0,inf:'',hp:1000,sp:1000,club:25,
        clbpara:JSON.stringify({...lyrics(before),c25_catstep:1})})
      advance(3500)
      await cmd({mode:'command',command:'move',moveto:'5'},{seed:322+i})
      const step=await player()
      assert.ok(step.hp>0,'dance '+i+' ended in state '+step.state)
      assert.ok(!lyrics(step).c25_catstep)
      assert.equal(lyrics(step).dance_step,i>1?i-1:undefined)
      if(i)assert.ok([choices[at-1],choices[at+1]].includes(step.pls),'Dance step to '+step.pls)
      else assert.equal(step.pls,5)
    }
    await when(initial,{club:danceClub})
    // The eleventh move really lands at the Command Center. A natural
    // encounter there requires a reply before another command can run.
    const arrival=lyrics(await player())
    if(arrival.noskip_dialogue){
      assert.equal(arrival.dialogue,'xharmer_meet')
      advance(3600)
      await cmd({mode:'command',command:'dialogue_choice xharmer_meet 1'})
      const reply=lyrics(await player())
      assert.equal(reply.xharmer_chosen,1)
      assert.ok(!reply.noskip_dialogue&&!reply.dialogue&&!reply.xharmer_platform)
    }
    // A single eligible target makes all six shots independently observable.
    await world(view=>{
      view.write('UPDATE bra_players SET pls=2 WHERE hp>0')
      changes(view,bass,{pls:9,hp:60000,mhp:60000,def:90})
      changes(view,initial,{...inventory(),pls:2,bid:0,action:'',ss:1900,mss:2400})
    })
    const finale=await play(25)
    const injured=await distant()
    log('finale',finale.en.slice(-430))
    assert.ok(injured.hp<60000)
    const shots=/Bass takes ((?:\d+, ){5}\d+) damage\./.exec(finale.en)
    assert.ok(shots,finale.en.slice(-300))
    assert.equal(shots[1].split(', ').reduce((n,s)=>n+Number(s),0),60000-injured.hp)
    assert.doesNotMatch(finale.en,/You take|、/u)
    const report=await visit('game',{},bassAuth)
    const received=text(report)
    log('received',received.slice(-350))
    assert.ok(received.includes('“Moonlight Shadow” deals '+(60000-injured.hp)+' damage in total!'),received.slice(-410))
    assert.ok(text(report,'zh-Hans').includes('共造成'+(60000-injured.hp)+'点伤害！'))
    assert.ok(text(report,'zh-Hant').includes('共造成'+(60000-injured.hp)+'點傷害！'))
    assert.equal(finale.meta.showcase_done,1)
    assert.equal(finale.p.itm0,token('i02690'))
    advance(3000)
    await cmd({mode:'itemmain',command:'itemget'})
    assert.equal((await restart()).itm1,token('i02690'))
    const encore=await play(25)
    assert.equal((await distant()).hp,injured.hp)
    assert.equal(encore.p.itm0,'')
    assert.equal(contents(encore.p).filter(a=>a[0]===token('i02690')).length,1)
    await place(19)
    const home=await play(19,{label:true})
    assert.deepEqual([home.p.ss,home.p.mss,home.meta.kimi_recorded_mss,home.meta.kimi_no_ss,home.meta.kimi_charge],[0,0,600,1,0])
    await when(initial,equipped(20))
    const blockedAgain=await play(20,{ok:false})
    assert.ok(!blockedAgain.meta.songbook[song(20)])
    assert.equal(blockedAgain.p.ss,0)
    await place(18,{ss:199},{},1)
    assert.equal((await play(18,{ok:false})).p.hp,580)
    await when(initial,{ss:200})
    const farewell=await play(18)
    assert.equal(farewell.p.hp<=0,true)
    assert.equal(farewell.p.rp,1000)
    assert.deepEqual([(await hear()).rp,(await distant()).rp],[1000,1000])
    assert.equal((await restart()).hp<=0,true)
    assert.equal(seen.size,24)
    return {calls,songs:seen.size}
  })
}
