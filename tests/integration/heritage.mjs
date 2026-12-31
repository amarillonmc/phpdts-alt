// Play the five historical rulesets through the same room and command
// dispatchers as the modern round. Each room uses a fresh transaction view.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Arena} from '../../packages/engine/game.mjs'
import {chance} from '../../packages/engine/chance.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {Catalog} from '../../apps/server/catalog.ts'
import * as R from '../../packages/engine/values.mjs'
const modes=['ACBRA_2009','ACDTS_2011','ACDTS_298SP4','ACDTS_298SP4_AR','YELLOWKNIFE']
// Measured in the supplied BUFFALO build via index.php → valid.php.
// These are the active room rules. The standalone historical valid.php files
// under individual rulesets are not the path taken from the lobby.
const stock={
  ACBRA_2009:[288,4226,68],
  ACDTS_2011:[277,5714,131],
  ACDTS_298SP4:[331,6746,150],
  ACDTS_298SP4_AR:[331,6746,150],
  YELLOWKNIFE:[460,7312,208]
}
const users=['Rover','Pier']
const skins=['universal','classic','mobile','nouveau']
const langs=['zh-Hans','zh-Hant','en']
const valid=(gender,club)=>({mode:'enter',race:'0',club,gender,icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
const fields='pid gd sNo hp mhp sp msp ss mss exp money def att pose tactic club pls wep arb arbs itm1 itm2 itm3 itm4'.split(' ')
const summary=p=>fields.map(k=>p[k]).join('|')
const config=mode=>JSON.parse(readFileSync('resources/rules/'+mode+'/gamecfg_1.json','utf8'))

export function heritage({log=()=>{},inspect=()=>{},rules=modes}={}){
  const arena=new Arena({founder:users[0],authKey:'testing'})
  const catalog=new Catalog('.')
  const result=[]
  for(const [index,mode]of rules.entries()){
    const data=config(mode)
    const view=new Projection()
    const sqlRandom=chance({seed:2009})
    const ip=uid=>'127.0.0.'+(uid+1)
    let now=1780000000000
    const raw=(fn,commit=true)=>{
      view.begin(now,()=>sqlRandom.random()/0x80000000)
      try{
        const out=fn()
        view.finish(commit)
        return out
      }catch(error){view.finish(false);throw error}
    }
    const query=(sql,...args)=>raw(()=>view.read(sql,...args))
    const record=(sql,...args)=>query(sql,...args)[0]
    const run=(page,{post,uid=1,skin='universal',language='en',seed=125+uid,...other}={})=>{
      const response=raw(()=>{
        const c=arena.request(view,{page,post,uid,skin,language,ip:ip(uid),now,seed,
          strict:true,database:{strict:true},overrides:{random_int:chance({seed:seed+1000}).random},...other})
        for(const [k,v]of c.writes)if(v)arena.assets.set(k,v)
        return c
      })
      assert.ok(response.status<400,mode+' '+page+' '+response.status)
      return response
    }
    const command=(name,options={},uid=1)=>{
      now+=4000
      const c=run('command',{post:{mode:'command',command:name,...options},uid})
      const reply=JSON.parse(c.output)
      const visible=catalog.render(reply.innerHTML?.log??'', 'en').replace(/<[^<>]+>/g,' ').replace(/\s+/g,' ').trim()
      assert.doesNotMatch(visible,/[⟦⟧⟪⟫]/u)
      log(mode,name,visible.slice(-180))
      return {c,reply,visible}
    }
    try{
      raw(()=>{
        arena.init(view,now)
        for(const [i,name]of users.entries()){
          view.write('INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,9,?,?,10000,10000,?)',
            name,'test-only-'+i,i?'f':'m','{"nicks":[0]}',ip(i+1))
        }
      })
      run('index')
      const created=run('index',{post:{roomact:'create_ruleset',ruleset:mode}})
      assert.ok(JSON.parse(created.output).url,mode+' create')
      const rid=record('SELECT roomid FROM bra_users WHERE uid=1').roomid
      assert.ok(Number.isInteger(rid)&&rid>0)
      const prefix='bra_s'+rid+'_'
      const room=()=>record('SELECT * FROM bra_game WHERE groomid=?',rid)
      const who=i=>record('SELECT * FROM '+prefix+'players WHERE type=0 AND name=?',users[i])
      const count=table=>record('SELECT COUNT(*) n FROM '+prefix+table).n
      assert.equal(room().gruleset,mode)
      const joined=run('index',{uid:2,post:{roomact:'join'+rid}})
      assert.ok(JSON.parse(joined.output).url,mode+' join')
      assert.equal(record('SELECT roomid FROM bra_users WHERE uid=2').roomid,rid)
      now+=61000
      run('index')
      const start=room()
      const npcs=count('players'),items=count('mapitem'),stores=count('shopitem')
      log(mode,'round',rid,start.gamestate,start.areanum,start.areatime-start.starttime,npcs,items,stores)
      assert.equal(start.gamestate,20)
      assert.deepEqual([npcs,items,stores],stock[mode],mode+' inventory')
      for(let i=0;i<2;i++){
        const uid=i+1
        const enter=run('valid',{uid})
        assert.ok(enter.output.includes('name="valid"'),mode+' entry options')
        const post=valid(i?'f':'m','0')
        const response=run('valid',{uid,post})
        const p=who(i)
        if(!p)log('entry',response.status,catalog.render(response.output,'en').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(-390))
        assert.ok(p,mode+' '+users[i])
        log('player',summary(p))
        assert.equal(p.gd,post.gender)
        assert.equal(p.sNo,uid)
        assert.equal(p.type,0)
        assert.deepEqual([p.hp,p.mhp,p.sp,p.msp],[data.hplimit,data.hplimit,data.splimit,data.splimit],mode)
        assert.deepEqual([p.ss,p.mss,p.exp,p.money,p.pose,p.tactic,p.club,p.pls],[30,30,0,20,3,2,0,0])
        assert.equal(p.att+p.def,200)
        assert.deepEqual([p.arb,p.arbs,p.itm1,p.itm2],['⟦i02169⟧','5','⟦i00947⟧','⟦i01930⟧'])
        assert.match(p.itm3,/^⟦i0269[234]⟧$/u)
        for(const slot of ['wep','itm4'])assert.match(p[slot],/^⟦i\d{5}⟧$/u,mode+' '+slot)
      }
      assert.equal(room().validnum,2)
      for(const skin of skins){
        const c=run('game',{skin})
        assert.ok(c.output.includes('gamecmd'))
        for(const lang of langs){
          const content=catalog.render(c.output,lang)
          assert.doesNotMatch(content.slice(0,320),/[⟦⟧⟪⟫]/u)
          assert.ok(!/[⟦⟧⟪⟫]/u.test(content),mode+' '+skin+' key')
          inspect({mode,skin,lang,content})
        }
      }
      command('end_dialogue')
      const pre=who(0)
      const move=command('move',{moveto:'1'})
      const after=who(0)
      assert.doesNotMatch(move.visible,/spent\s+Stamina|burned\s+HP/iu)
      assert.match(move.visible,data.movesp?/You spent 15 Stamina and moved to/u:/You moved to/u)
      log(mode,'move',pre.pls,after.pls,after.action,after.itms0,after.hp,after.sp)
      const random=mode==='ACDTS_298SP4_AR'
      assert.equal(raw(()=>move.c.f.is_all_random_mode()),random)
      if(!random)assert.equal(after.pls,1)
      else assert.ok(after.pls!==pre.pls&&after.pls!==34)
      const r=room()
      const area=R.plain(move.c.globals.arealist)
      const second=ts=>(ts-arena.settings.utcOffsetMinutes*60)*1000
      const step=ts=>{
        now=second(ts)
        const task=arena.clock.due(room(),now,false)
        if(task)run(task,{uid:0,systemRoom:rid})
        const g=room()
        log(mode,'clock',ts-r.areatime,task,g.gamestate,g.areawarn,g.areanum,g.alivenum,g.deathnum,g.areatime-ts,who(0).pls,who(1).pls)
        return g
      }
      log(mode,'zones',area?.slice(0,8),r.gamestate,r.areatime,r.starttime,r.areawarn)
      assert.equal(pre.sp-after.sp,data.movesp??0)
      const warn=data.areawarntime?1:0
      const early=step(r.areatime-60)
      assert.deepEqual([early.areawarn,early.areanum],[0,0])
      const notice=step(r.areatime-59)
      assert.deepEqual([notice.areawarn,notice.areanum],[warn,0])
      const boundary=step(r.areatime)
      assert.deepEqual([boundary.areawarn,boundary.areanum],[warn,0])
      // Match the source's strict comparison. The first closed area is the
      // start. One participant moved away, the other is still there.
      const next=step(r.areatime+1)
      assert.equal(next.areanum,data.areaadd)
      assert.equal(next.areawarn,0)
      assert.equal(next.areatime-r.areatime,data.areahour*60)
      assert.equal(next.alivenum,data.areaesc?2:1)
      assert.equal(who(1).hp>0,!!data.areaesc)
      assert.ok(who(0).hp>0)
      const zones=area.slice(0,next.areanum).map(Number)
      assert.equal(zones[0],0)
      if(data.areaesc)assert.ok(!zones.includes(who(1).pls))
      assert.equal(step(r.areatime+2).areanum,data.areaadd)
      result.push({mode,npcs,items,stores,frequency:r.areatime-r.starttime,areaCount:area?.length,first:after.pls,closed:next.areanum})
    }finally{
      view.close()
      arena.assets.clear()
    }
  }
  return result
}
