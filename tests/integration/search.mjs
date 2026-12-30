import assert from 'node:assert/strict'
import {Arena} from '../../packages/engine/game.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {Catalog} from '../../apps/server/catalog.ts'
import {RuleDatabase} from '../../packages/engine/database.mjs'

export function searchFixture(log=()=>{}){
  const arena=new Arena({authKey:'testing'})
  const view=new Projection(),catalog=new Catalog('.')
  let now=1780000000000,queries=0
  view.begin()
  try{
    arena.init(view,now)
    const username='Crimson'
    view.write('INSERT INTO bra_users(username,password,groupid,gender,nicksrev) VALUES(?,?,1,?,?)',username,username,'m','{"nicks":[0]}')
    const play=(page,post,language='zh-Hans')=>{
      now+=2100
      const ctx=arena.request(view,{page,uid:1,skin:'universal',language,now,seed:120,post,
        locate:(names,filtered)=>catalog.locate(names,post?.csnm,filtered,language)})
      if(page==='command')assert.equal(ctx.status,200)
      return ctx
    }
    play('index')
    play('valid',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
    play('game')
    play('command',{mode:'command',command:'end_dialogue'})
    const game=()=>JSON.parse(view.read('SELECT gamevars FROM bra_game WHERE groomid=0')[0].gamevars)
    const api=value=>view.write('UPDATE bra_game SET gamevars=? WHERE groomid=0',JSON.stringify({...game(),api:value}))
    const byName=()=>view.read('SELECT * FROM bra_players WHERE type=0 AND name=?',username)[0]
    const player=byName()
    const grant=on=>view.write('UPDATE bra_players SET clbpara=? WHERE pid=?',on?JSON.stringify({...JSON.parse(player.clbpara),console:1}):player.clbpara,player.pid)
    const npc=view.read('SELECT * FROM bra_players WHERE hp>0 AND type>0 AND name LIKE ? ORDER BY pid LIMIT 1','⟦n%⟧')[0]
    const item='⟦i00600⟧'
    const rare='⟦m00001⟧'+item+'[+5]'
    const custom='Somnus⟬r104⟭'
    for(const name of [item,rare,custom])view.write('INSERT INTO bra_mapitem(itm,pls,itms) VALUES(?,1,1)',name)
    view.write('INSERT INTO bra_maptrap(itm,pls,itms) VALUES(?,2,1)',rare)
    const check=(lang,kind,name,type=0,success=true)=>{
      const before=game().api
      const post={mode:'command',command:'consle_search',csc:'csearch'+kind,csnm:name,cstype:String(type)}
      const ctx=play('command',post,lang)
      const msg=JSON.parse(ctx.output).innerHTML?.log??''
      queries++
      log(lang,kind,name,type,before,game().api,catalog.render(msg,lang).slice(-180))
      assert.equal(game().api,before-(success?1:0),lang+' '+name+' '+msg.slice(-240))
      if(success)assert.ok(msg.includes('yellow'),msg.slice(-200))
    }
    api(30)
    check('en',0,catalog.render(item,'en'),0,false)
    grant(true)
    for(const lang of ['en','zh-Hans','zh-Hant']){
      check(lang,0,catalog.render(item,lang))
      check(lang,1,catalog.render(rare,lang))
      check(lang,2,catalog.render(npc.name,lang),npc.type)
      check(lang,2,username,0)
      check(lang,0,'Somnus')
      check(lang,0,'Som',0,false)
    }
    check('en',0,'@i00600')
    check('en',1,'@i00600',0,false)
    check('en',2,username,99,false)
    view.write('UPDATE bra_players SET hp=0 WHERE type=? AND name=?',npc.type,npc.name)
    check('en',2,catalog.render(npc.name,'en'),npc.type,false)
    api(0)
    check('en',0,'@i00600',0,false)
    view.ensure('bra_s5_mapitem')
    const db=new RuleDatabase(view,{locate:names=>catalog.locate(names,'@i00600','','en')})
    assert.equal(db.num_rows(db.locate('bra_s5_','mapitem','@i00600')),0)
    assert.throws(()=>db.locate('bra_','users',''))
    return {queries}
  }finally{view.finish(false);view.close()}
}
