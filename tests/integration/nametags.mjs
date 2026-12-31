// Distinguish the printed label from the physical object and its current
// material. Only fixtures and the team encounter itself are arranged.
import {players} from './players.mjs'
import {inventory,token} from './solo.mjs'
import assert from 'node:assert/strict'

const guesses=['i02604','i02605','i02606','i00408','i00111','i00099']
const languages=['zh-Hans','zh-Hant','en']
const decode=data=>Buffer.from(data,'base64url').toString('utf8')
function verifyStamp(raw,name,origin,locale,tool){
  const para=JSON.parse(raw)
  assert.ok(para.dtsRename)
  assert.equal(para.dtsRename.tool,tool)
  assert.equal(para.dtsRename.locale,locale)
  assert.equal(decode(para.dtsRename.original),origin)
  assert.equal(decode(para.dtsRename.input),name)
  return para
}
const rawTool=(key,n='1')=>[token(key),'Y',1,n,'']
const superTool=n=>rawTool('i02180',n)
const ordinary=n=>rawTool('i02044',n)
export function nametags(database,log=()=>{}){
  return players(database,async t=>{
    const {users,cmd,send,enter,player,row,restart}=t
    const [a,b,...rest]=users
    const prepare=(actor,data)=>t.world.store.turn(({view})=>view.write(
      'UPDATE bra_players SET '+Object.keys(data).map(key=>key+'=?').join(',')+' WHERE type=0 AND name=?',...Object.values(data),actor))
    const rename=(actor,tool,from,to,name,options={})=>cmd(actor,'ren'+to,{mode:'item',usemode:tool,ntitm:String(from),rename:name},options)
    let stamp=Date.now(),actions=0
    const clock=()=>{
      const next=t.world.arena.request.bind(t.world.arena)
      t.world.arena.request=(view,fields)=>{
        if(fields.page==='command'){
          stamp=Math.max(stamp+3800,Date.now())
          fields={...fields,now:stamp,seed:70+actions++}
        }
        return next(view,fields)
      }
    }
    clock()
    for(const user of users)await enter(user)
    const tools={1:ordinary('3'),2:superTool('5'),3:[token('i00547'),'WD',16,'3','Z']}
    const original=token('i00463')
    await prepare(a,{...inventory({...tools,4:[original,'A',40,'1','','{"AddDamageRaw":11}']}),
      wep:token('i00672'),wepk:'WP',wepe:55,weps:'8',wepsk:'Z',weppara:'{"lore":"test"}'})
    const same=(id,language)=>t.world.catalog.title(language,id)
    const unchanged=await player(a)
    await rename(a,'supernametag',2,'itm4',same('i00463','en').toLowerCase())
    const originalAgain=await player(a)
    assert.equal(originalAgain.itm4,unchanged.itm4)
    assert.equal(originalAgain.itmpara4,unchanged.itmpara4)
    assert.equal(originalAgain.itms2,'4')
    for(const [slot,n] of [['itm1',1],['itm2',1],['itm2',2],['itm1',2],['itm6',2]]){
      await rename(a,n===1?'nametag':'supernametag',n,slot,'Bad')
    }
    const before=await player(a)
    assert.equal(before.itms1,'3')
    assert.equal(before.itms2,'4')
    const invalid=()=>rename(a,'supernametag',2,'itm3','A'.repeat(257),{expected:400})
    await invalid()
    await rename(a,'supernametag',2,'itm8','Bad',{expected:400})
    await rename(a,'supernametag',2,'itm4',token('i00415'),{expected:400})
    assert.equal((await player(a)).itms2,'4')
    const menu=await cmd(a,'itm2')
    const panel=menu.innerHTML.cmd
    assert.match(panel,/name="rename"/)
    for(const id of guesses)assert.ok(!panel.includes(same(id,'en')),'Secret in input form')
    const handle="Keeper's Edge & Echo"
    const echo=await rename(a,'nametag',1,'wep',handle)
    const s=(echo.innerHTML.log||'').replace(/<[^>]+>/g,'')
    log('custom',s.slice(-191))
    assert.ok(s.includes('You renamed Iron Pipe to ■Keeper&#39;s Edge &amp; Echo■.'))
    const eq=await player(a)
    assert.equal(eq.wep,'⟦m00008⟧Keeper&#39;s Edge &amp; Echo⟦m00008⟧')
    assert.equal(eq.wepsk,'x🔰')
    assert.equal(eq.itms1,'2')
    assert.equal(verifyStamp(eq.weppara,handle,token('i00672'),'en','i02044').lore,'test')
    // An ordinary tag never grants an item's mechanics, including a forbidden
    // spelling. It keeps the marker that bars name-fragment extraction.
    const imitation=same('i00099','zh-Hant')
    await rename(a,'nametag',1,'itm3',imitation,{language:'zh-Hant'})
    const mundane=await player(a)
    assert.equal(mundane.itm3,'⟦m00008⟧'+imitation+'⟦m00008⟧')
    assert.equal(mundane.itmsk3,'x🔰')
    assert.ok(mundane.hp>0)
    verifyStamp(mundane.itmpara3,imitation,token('i00547'),'zh-Hant','i02044')
    // A rewritten name does change the material. The following rewrite must
    // keep the first item in its provenance, even across a restart.
    await rename(a,'supernametag',2,'itm4',same('i00425','zh-Hans'),{language:'zh-Hans'})
    const alias=await player(a)
    assert.equal(alias.itm4,token('i00425'))
    assert.equal(JSON.parse(alias.itmpara4).showcase_renamed,1)
    await restart()
    clock()
    const label=same('i00415','en').toLowerCase()
    const write=()=>rename(a,'supernametag',2,'itm4',label,{nonce:'repeat_name_101'})
    const [one,two]=await Promise.all([write(),write()])
    assert.deepEqual(one,two)
    const copy=await player(a)
    assert.equal(copy.itm4,token('i00415'))
    assert.equal(copy.itms2,'2')
    const para=verifyStamp(copy.itmpara4,label,original,'en','i02180')
    assert.equal(para.AddDamageRaw,11)
    assert.equal(para.showcase_renamed,1)
    log('forgery',label,copy.itms2,para.showcase_renamed)
    const join={mode:'team',nteamID:'RedKites',nteamPass:'two',ticon:'4'}
    await cmd(a,'teammake',join)
    await cmd(b,'teamjoin',join)
    const partner=await player(b)
    assert.equal(partner.teamID,'RedKites')
    await prepare(b,{...inventory({3:[token('i00425'),'A',5,'1',''],5:[token('i00405'),'Y',1,'1','v']}),pls:2,pgroup:0})
    await prepare(a,{action:'team',bid:partner.pid,pls:2,pgroup:0})
    await cmd(a,'itm4',{mode:'senditem',message:'For your collection'})
    assert.equal((await player(a)).itm4,'')
    await restart()
    clock()
    const received=await player(b)
    assert.equal(received.itm1,copy.itm4)
    assert.deepEqual(JSON.parse(received.itmpara1),para)
    const display=await send(b,'game',null,{language:'zh-Hant'})
    assert.ok(display.includes(same('i00415','zh-Hant')))
    assert.ok(!display.includes('dtsRename')&&!display.includes(para.dtsRename.input))
    // The six restricted answers use the same loss condition. Repeating them
    // through different language packs must not disclose a public answer list.
    for(const [i,id] of guesses.entries()){
      const user=rest[i],language=languages[i%3]
      await prepare(user,inventory({1:superTool(),2:[token('i00673'),'WP',11,'2','']}))
      await rename(user,'supernametag',1,'itm2',same(id,language),{language})
      const dead=await player(user)
      log('guess',i,language,dead.hp,dead.state)
      assert.ok(dead.hp<=0&&dead.state>=10)
    }
    await cmd(b,'itm5')
    const end=await row('SELECT winmode,winner FROM bra_game WHERE groomid=0')
    assert.equal(end.winmode,3)
    assert.equal(end.winner,b)
    const collection=JSON.parse((await row('SELECT showcase FROM bra_users WHERE username=?',b)).showcase)
    log('collection',Object.keys(collection.items))
    assert.equal(collection.items.paw.count,1)
    assert.equal(collection.items.chess,undefined)
    return {languages:3,actions,players:users.length,restarts:2,restrictions:guesses.length}
  },{users:['Amber','Birch','Coral','Dawn','Ember','Fern','Grace','Hill']})
}
