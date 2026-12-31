// Start several independent FLASH rooms from the normal lobby. Seed the
// last inventory choice (or a sufficiently strong melee loadout), then run
// the actual key, gate battle and item commands and replay the final click.
import assert from 'node:assert/strict'
import {players} from './players.mjs'
import {inventory,token} from './solo.mjs'
import {chance} from '../../packages/engine/chance.mjs'

const paths=[
  // owner, object, tier, reason, FL, end*, credits, Qiegao, achievements, titles
  ['Amber','i00405','normal','',1,3,100,35,[658],[9341]],
  ['Birch','i00405','true','',2,5,400,122,[658,659],[9341,9342,9343]],
  ['Coral','i01714','easter','gameover',4,7,200,85,[660],[9344]],
  ['Dawn','i00710','easter','button',4,7,200,85,[660],[9344]],
  ['Elm','i01716','escape_bad','escape',5,6,0,0,[],[]]
]
const languages=['en','zh-Hans','zh-Hant']
const status=p=>JSON.parse(p.clbpara).flash
const visible=html=>String(html).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
  .replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
const noMarkers=s=>assert.doesNotMatch(s,/[⟬⟦⟪]/u)
export function flashEndings(database,log=()=>{}){
  return players(database,async t=>{
    const {row,send,restart}=t
    const account=actor=>row('SELECT credits,credits2,validgames,wingames,achrev,nicksrev FROM bra_users WHERE username=?',actor)
    const update=(sql,...params)=>t.world.store.turn(({view})=>view.write(sql,...params))
    const starts=new Map()
    const resultFor=id=>row('SELECT * FROM bra_game WHERE groomid=?',id)
    const started=[]
    for(const [actor] of paths){
      await update('UPDATE bra_users SET groupid=9 WHERE username=?',actor)
      const created=await send(actor,'index',{roomact:'create_ruleset',ruleset:'FLASH'})
      log(actor,'created',created.url,visible(created.innerHTML?.notice??'').slice(0,100))
      assert.equal(created.url,'index.php')
      const {roomid:id}=await row('SELECT roomid FROM bra_users WHERE username=?',actor)
      assert.ok(id>0)
      const room=await resultFor(id)
      assert.equal(room.gruleset,'FLASH')
      started.push(room.starttime-t.world.arena.settings.utcOffsetMinutes*60)
      starts.set(actor,id)
    }
    assert.equal(new Set(starts.values()).size,paths.length)
    let now=1000*Math.max(...started)
    for(let i=0;i<5;i++)await t.world.tick(now+=1000)
    let seed=381
    function clock(){
      const request=t.world.arena.request.bind(t.world.arena)
      t.world.arena.request=(view,input)=>{
        const overrides={...input.overrides}
        if(input.post?.command==='flash_use'){
          const rand=chance({seed}).random
          overrides.mt_rand=(a,b)=>a===1&&b===10?5:rand(a,b)
        }
        return request(view,{...input,now,overrides,seed:seed++})
      }
    }
    clock()
    const receipts=[]
    const endings=new Set()
    let actions=0
    for(const [actor,object,result,reason,code,winmode,c1,c2,achieved,titles] of paths){
      const id=starts.get(actor),players='bra_s'+id+'_players'
      const hero=()=>row('SELECT * FROM '+players+' WHERE type=0')
      const welcome=await send(actor,'valid')
      const csrf=welcome.split('name="flash_csrf"')[1]?.match(/value="([^"]*)"/)?.[1]
      assert.ok(csrf,actor+' inactive')
      await send(actor,'valid',{flash_csrf:csrf,club:'0',weapon:'WP'})
      const original=await hero()
      assert.equal(original.name,actor)
      const before=await account(actor)
      const hard=result==='true',gate=code<=2
      const kit=inventory({1:[token(object),'Y',1,'1',hard?'Z':''],...hard?{
        2:[token('i00164'),'HB',500,'150',''],
        3:[token('i01950'),'WK',800,'30','e'],
        4:[token('i01950'),'WK',800,'30','e'],
        5:[token('i01950'),'WK',800,'30','e']
      }:{}})
      if(gate&&!hard)Object.assign(kit,{att:4000,def:4000,wepe:2800,wp:2700})
      await update('UPDATE '+players+' SET '+Object.keys(kit).map(key=>key+'=?').join(',')+' WHERE pid=?',...Object.values(kit),original.pid)
      let last
      const action=async(name,arg='')=>{
        const current=status(await hero())
        const form={mode:'command',command:'flash_'+name,arg,extra:'',flash_rev:String(current.revision),flash_csrf:current.csrf}
        const options={nonce:'finish_flash_'+actor+'_'+String(++actions).padStart(3,'0'),language:languages[actions%3]}
        now+=1000
        const reply=await send(actor,'command',form,options)
        const p=await hero(),s=status(p)
        const line=visible(reply.innerHTML?.log??'')
        log(actor,name,p.hp,p.state,p.bid,s.revision,s.result,line.slice(-146))
        assert.equal(s.revision,current.revision+1)
        noMarkers(line)
        last={actor,form,options,reply}
        return p
      }
      if(hard){
        // Use the same hard-route companion fixture as the original test.
        await update('UPDATE '+players+' SET att=att+1800,def=def+1800,hp=9500,mhp=9500 WHERE type=97')
        const cover=await action('stance','suppress')
        assert.equal(status(cover).stance,'suppress')
        for(const slot of ['3','4','5'])await action('feed',slot)
        const trainee=await row('SELECT * FROM '+players+' WHERE type=97')
        assert.deepEqual([trainee.att,trainee.wk,trainee.hp],[2640,360,11900])
      }
      let final=await action('use','1')
      if(gate){
        const foe=await row('SELECT * FROM '+players+' WHERE pid=?',final.bid)
        assert.ok(foe)
        const info=JSON.parse(foe.clbpara).flash_npc
        assert.equal(info.route,hard?'hard':'normal')
        assert.equal(foe.mhp,hard?24000:5600)
        assert.equal(final.itm1,token(object))
        for(let i=0;i<28&&!status(final).result&&!status(final).pending;i++){
          if(hard){
            const companion=await row('SELECT * FROM '+players+' WHERE type=97')
            if(companion.hp>0&&companion.hp<companion.mhp*.7)await action('feed','2')
            if(final.sp<160)await action('use','2')
          }
          final=await action(hard?'jojo':'burst')
        }
        const defeated=await row('SELECT * FROM '+players+' WHERE pid=?',foe.pid)
        assert.equal(defeated.hp,0)
      }
      const s=status(final)
      assert.deepEqual([s.result,s.reason,final.itm1],[result,reason,''])
      assert.equal(final.state,code===5?39:6)
      const completed=await resultFor(id)
      assert.equal(completed.gamestate,0)
      assert.equal(completed.winmode,winmode)
      assert.equal(completed.winner,code===5?'':actor)
      const after=await account(actor)
      const awards=[after.credits-before.credits,after.credits2-before.credits2,after.validgames-before.validgames,after.wingames-before.wingames]
      log(actor,completed.winmode,awards)
      assert.deepEqual(awards,[c1,c2,1,code===5?0:1])
      const ach=JSON.parse(after.achrev),nicks=JSON.parse(after.nicksrev).nicks
      for(const key of [658,659,660]){
        assert.equal(ach[key]?.l??0,+achieved.includes(key))
        assert.equal(ach[key]?.v??0,+achieved.includes(key))
      }
      for(const key of [9341,9342,9343,9344])assert.equal(nicks.includes(key),titles.includes(key))
      const readEnding=async language=>{
        const out=await send(actor,'end',null,{language})
        const text=visible(out)
        noMarkers(text)
        assert.ok(text.includes('FL'+code),text.slice(0,239))
        if(language==='en')assert.doesNotMatch(text.replace(/简体中文|繁體中文/g,''),/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u)
        return text
      }
      let english
      for(const language of languages){
        const line=await readEnding(language)
        if(language==='en'){
          english=line
          log('story',actor,line.slice(line.indexOf('FL'+code),line.indexOf('FL'+code)+105))
          endings.add(line.slice(line.indexOf('FL'+code),line.indexOf('FL'+code)+164))
        }
      }
      assert.deepEqual(await account(actor),after)
      const [film]=(await send(actor,'v1/replays')).list
      assert.equal(film.mode,'FLASH')
      const checkFilm=async language=>{
        const {frames,recording}=await send(actor,'v1/replays/'+film.id,null,{language,get:{limit:'100'}})
        assert.equal(recording.frames,film.frames)
        assert.equal(frames.filter(f=>f.action==='end').length,1)
        const story=frames.at(-1).log.map(r=>r.t).join('')
        assert.ok(story.includes('FL'+code),story)
        assert.doesNotMatch(story,/flash_csrf|返回常|Return to|⟪|⟦/u)
        if(language==='en')assert.doesNotMatch(story,/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u)
      }
      for(const language of languages)await checkFilm(language)
      receipts.push({...last,readEnding,english,after,checkFilm})
    }
    assert.equal(endings.size,paths.length)
    await restart()
    clock()
    for(const {actor,form,options,reply,readEnding,english,after,checkFilm} of receipts){
      assert.deepEqual(await send(actor,'command',form,options),reply,actor+' duplicate action')
      assert.equal(await readEnding('en'),english)
      await checkFilm('en')
      assert.deepEqual(await account(actor),after,actor+' settled twice')
    }
    return {rooms:paths.length,actions,locales:languages.length,endingCopies:endings.size,retries:receipts.length}
  },{users:paths.map(opt=>opt[0])})
}
