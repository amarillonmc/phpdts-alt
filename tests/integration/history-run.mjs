// Play the live BUFFALO room path with two newly registered accounts.
// No inserts, grants or overrides of gameplay functions.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {campaign,bag,plain} from './expedition-run.mjs'

const users=['Amber','Mika']
// The active PHP lobby, including the first movement and its AI call.
// A sparse variant index in 2009 selects 61 unnamed base NPCs. Four of
// the five room versions have no type 15 reinforcement template.
const expected={
  ACBRA_2009:      [288,3,3,15,250,500,'⟦i00590⟧/HB/55/3'],
  ACDTS_2011:      [277,3,4,0,500,400,'⟦i01048⟧/WK/100/12'],
  ACDTS_298SP4:    [331,4,2,0,500,400,'⟦i00931⟧/WP/76/5'],
  ACDTS_298SP4_AR: [331,4,2,40,1542,408,'⟦i01288⟧/MH/10/4'],
  YELLOWKNIFE:     [460,4,3,15,550,408,'⟦i01082⟧/DB/15/15']
}
const anonymous={'2':4,'3':50,'4':3,'5':2,'8':2}
const tape=f=>f.log.map(span=>span.t).join('')

export function historyRun(database,mode,log){
  const cost=mode.startsWith('ACDTS_298SP4')?5:1
  const old=mode==='ACBRA_2009',early=mode==='ACDTS_2011',random=mode.endsWith('_AR')
  const [count,increment,closure,sp,foeHP,heroHP,item]=expected[mode]
  const autoEscape=old||mode==='YELLOWKNIFE'
  return campaign(database,mode,log,async t=>{
    const {actor,room,player,account,step,send,inspect,streams,restart}=t
    const guest=users[1]
    const before=await room(),initial=await player()
    const config=JSON.parse(readFileSync('resources/rules/'+mode+'/gamecfg_1.json','utf8'))
    const stamp=ts=>1000*(ts-t.world.arena.settings.utcOffsetMinutes*60)
    const advance=ts=>{assert.ok(stamp(ts)>=t.now);t.advance(stamp(ts)-t.now)}
    const movies=async name=>(await send(name,'v1/replays')).list.filter(r=>r.mode===mode)
    const zones=before.arealist.split(',').map(Number)
    const ids=new Map()
    for(const name of users){
      const films=await movies(name)
      assert.equal(films.length,1)
      assert.equal(films[0].frames,2)
      assert.ok(!films[0].complete)
      ids.set(name,films[0].id)
    }
    const census=async()=>{
      const foes=await t.all('players','type<>0')
      const byType={}
      for(const row of foes)if(row.name==='')byType[row.type]=(byType[row.type]??0)+1
      assert.equal(foes.length,count)
      assert.deepEqual(byType,old?anonymous:{})
      return foes
    }
    await census()
    assert.deepEqual([initial.pls,before.validnum,before.alivenum,before.areanum],[0,2,2,0])
    const target=zones.at(-1)
    streams(11)
    let first=await step('move',{moveto:String(target)})
    const place=first.p.pls
    if(random){
      assert.notEqual(place,target)
      assert.equal(place,7)
      assert.match(first.msg,/\[All Random\]/)
    }else assert.equal(place,target)
    assert.ok(zones.indexOf(place)>closure*increment)
    assert.equal(first.p.sp,initial.sp-sp)
    const approach=['move']
    if(random){
      assert.match(first.msg,/fall into the pool!/)
      for(let j=11;j<=13;j++){
        streams(j)
        first=await step('search')
        approach.push('search')
        if(j<13){
          assert.ok(first.p.itm0)
          await step('dropitm0',{mode:'itemmain'})
          approach.push('dropitm0')
        }
      }
    }
    assert.equal(first.p.action,'enemy')
    const foe=(await census()).find(n=>n.pid===first.p.bid)
    assert.equal(foe.hp,foeHP)
    if(old){
      assert.equal(foe.name,'')
      assert.equal(foe.type,3)
      assert.match(first.msg,/You spot an enemy, Unnamed NPC\s*!/)
      assert.match(plain(first.parts.main),/Unnamed NPC/)
    }
    const attack=(first.parts.cmd??'').match(/name="w1"[^>]+\.value='([A-Za-z])'/)?.[1]
    assert.equal(attack,old?'P':'C')
    streams(628)
    const beat=await step(attack,{mode:'revcombat'})
    const [stricken]=await t.all('players','pid=?',foe.pid)
    assert.equal(stricken.hp,foeHP-(old?0:1))
    assert.equal(stricken.name,foe.name)
    assert.equal(beat.p.hp,heroHP)
    if(old)assert.match(beat.msg,/You attack Unnamed NPC/)
    else assert.match(beat.msg,/You deal 1 damage!/)
    for(let i=0;i<closure;i++){
      const r=await room()
      advance(r.areatime-12)
      streams(11)
      const {p}=await step('search')
      assert.ok(p.itm0)
      if(!i){
        streams(35)
        const collected=await step('itemget',{mode:'itemmain'})
        assert.equal(bag(p)[0],item)
        assert.equal(bag(collected.p)[5],random?'⟦i01288⟧/MH/2/7':item)
        if(random)assert.match(collected.msg,/\[All Random\]/)
        else assert.equal(collected.p.itmsk5,p.itmsk0)
      }else await step('dropitm0',{mode:'itemmain'})
      advance(r.areatime+1)
      streams(23)
      await t.world.tick(t.now)
      const game=await room(),peer=await player(guest)
      log('tick',i,game.gamestate,game.areanum,game.alivenum,game.winner,peer.pls,peer.state)
      assert.equal(game.areanum,(i+1)*increment)
      assert.equal(game.areatime-r.areatime,config.areahour*60)
      if(i+1<closure){
        assert.equal(game.gamestate,20)
        assert.equal(game.alivenum,autoEscape?2:1)
        if(autoEscape)assert.ok(zones.indexOf(peer.pls)>game.areanum)
        else assert.deepEqual([peer.hp,peer.state],[0,11])
      }
      if(!i){
        const prior=await player()
        await restart()
        assert.deepEqual(await player(),prior)
        assert.equal((await room()).areanum,increment)
        assert.equal((await movies(actor))[0].id,ids.get(actor))
      }
    }
    const final=await room(),hero=await player(),peer=await player(guest)
    // 2011 has no antiAFKertime. BUFFALO treats that as zero and removes
    // even a character who acted seconds before the final clock boundary.
    const expectedEnd=early?[1,'']:[2,actor]
    assert.equal(final.gamestate,0)
    assert.deepEqual([final.winmode,final.winner],expectedEnd)
    assert.deepEqual([hero.hp,hero.state,peer.hp,peer.state],[early?0:heroHP,early?32:5,0,autoEscape?32:11])
    const ledger=await t.row('SELECT name,wmode,vnum,hp FROM bra_winners WHERE gid=?',final.gamenum)
    assert.deepEqual([ledger.wmode,ledger.name,ledger.vnum,ledger.hp],[...expectedEnd,2,hero.hp])
    const captures=[]
    for(const name of users){
      const leading=name===actor,earned=await account(name)
      const expectedPay=early?[20,19,2,0]:[heroHP===408?211:210,97-cost,2,1]
      assert.deepEqual([earned.credits,earned.credits2,earned.validgames,earned.wingames],leading?expectedPay:[10,10,1,0])
      const [oldFilm]=await movies(name)
      assert.ok(oldFilm.complete&&!oldFilm.published)
      assert.equal(oldFilm.round,final.gamenum)
      assert.equal(oldFilm.id,ids.get(name))
      const report=await send(name,'end')
      inspect('journal',report)
      const films=await movies(name)
      assert.equal(films.length,1)
      const [record]=films
      assert.equal(record.frames,oldFilm.frames+1)
      assert.equal(record.id,ids.get(name))
      captures.push(record.frames)
      const turns=Array.from({length:closure},(_,i)=>['search',i?'dropitm0':'itemget']).flat()
      const actions=['end_dialogue','game',...(leading?[...approach,attack,...turns]:[]),'end']
      for(const language of ['en','zh-Hans','zh-Hant']){
        const {frames}=await send(name,'v1/replays/'+record.id,null,{language,get:{limit:'100'}})
        assert.deepEqual(frames.map(f=>f.action),actions)
        const story=frames.map(tape).join('\n')
        assert.doesNotMatch(story,/[⟦⟬⟪]/u)
        assert.ok(tape(frames.at(-1)).trim())
        if(language==='en')inspect('film',story)
        if(leading&&old){
          const caption={en:'Unnamed NPC','zh-Hans':'无名 NPC','zh-Hant':'無名 NPC'}[language]
          for(const k of [2,3])assert.ok(tape(frames[k]).includes(caption),tape(frames[k]))
        }
      }
      assert.equal((await account(name)).credits2,earned.credits2)
    }
    await restart()
    for(const [i,name] of users.entries()){
      const [film]=await movies(name)
      assert.deepEqual([film.id,film.round,film.frames],[ids.get(name),final.gamenum,captures[i]])
    }
    return {winner:final.winner,captures,increment,closure}
  },{users,cost})
}
