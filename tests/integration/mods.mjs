// Check the public command path, not just the transformation helper.
// The catalog row specifies a destination. It may also be a source in a
// longer cycle. Trailing spaces in the first two fields are significant.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inventory,playSolo,token,contents} from './solo.mjs'
const knife=token('i00588'),landmine=token('i00567'),bread=token('i00947')
const base={wep:knife,wepk:'WK',wepe:24,weps:'26',wepsk:'',weppara:'',state:0,action:'',bid:0,pls:2,pgroup:0}
const trap=[landmine,'TO',90,'1','','']
const power=[token('i00600'),'B',1,'3','','']
const venom=[token('i00751'),'Y',5,'3','','']
const langs=['en','zh-Hans','zh-Hant']

export function mods(database,log=()=>{}){
  return playSolo(database,async t=>{
    const {arrange,player,advance,cmd,restart,text,render}=t
    let turns=0
    const step=async params=>{
      advance(12000)
      const context=await cmd({mode:'command',...params},{language:langs[turns++%3]})
      const panel=context.globals.gamedata?.innerHTML?.cmd??''
      for(const lang of langs){
        const line=text(context,lang)
        assert.doesNotMatch(line,/[⟪⟦⟬]/)
        if(lang==='en')assert.doesNotMatch(line,/\p{Script=Han}/u)
        assert.doesNotMatch(render(panel,lang),/[⟪⟦⟬]/)
      }
      return {p:await player(),note:text(context),panel:render(panel,'en')}
    }
    const special=(sp_cmd,choice)=>step({command:'special',sp_cmd,...(choice==null?{}:{choice:String(choice)})})
    const add=()=>special('sp_adtsk')
    const infuse=n=>special('sp_trapadtskselected',n)
    for(const [club,source,effect,mod] of [[7,power,'e','m00003'],[8,venom,'p','m00004']]){
      await arrange({...base,club,...inventory({1:trap,2:[landmine,'TOc',1,'2'],4:source,6:trap})})
      const start=await add()
      log('modified',club,start.note)
      assert.equal(start.p.wep,token(mod)+knife)
      assert.equal(start.p.wepsk,effect)
      assert.equal(start.p.itms4,'2')
      assert.equal((await add()).p.itms4,'2')
      const options=await special('sp_trapadtsk')
      assert.match(options.panel,/sp_trapadtskselected/)
      for(const bad of [0,2,4,7]){
        const fail=await infuse(bad)
        assert.equal(fail.p.itms4,'2')
        assert.deepEqual(contents(fail.p),contents(start.p))
      }
      const a=await infuse(1)
      log('trap',club,a.note)
      assert.deepEqual(contents(a.p)[1],[token(mod)+landmine,...trap.slice(1)])
      assert.equal(a.p.itms4,'1')
      const twice=await infuse(1)
      assert.match(twice.note,/already/)
      assert.deepEqual(contents(twice.p),contents(a.p))
      const final=await infuse(6)
      assert.equal(final.p.itm6,token(mod)+landmine)
      assert.equal(final.p.itm4,'')
      assert.equal(final.p.itme4,0)
      assert.equal((await special('sp_trapadtsk')).p.itm4,'')
      assert.equal((await restart()).itm1,final.p.itm1)
      for(const bad of [{wepk:'WN'},{wepe:0},{weps:'0'},{wepsk:'j'},{wepsk:'x'.repeat(40)}]){
        await arrange({...base,...bad,club,...inventory({2:source})})
        const r=await add()
        assert.equal(r.p.itms2,'3')
        // A weapon with no durability is discarded by the equipment check.
        assert.equal(r.p.wep,bad.weps==='0'?token('i00428'):knife)
        if(bad.weps==='0')assert.equal(r.p.wepk,'WN')
      }
    }
    // A translated label alone grants neither the object nor the affix.
    await arrange({...base,club:8,...inventory({1:trap,3:['Poison','Y',3,'2']})})
    assert.equal((await add()).p.wep,knife)
    assert.equal((await infuse(1)).p.itm1,landmine)
    await arrange({club:8,...inventory({1:[bread,'HS',99,'1'],4:[bread,'PS',99,'2']})})
    const test=await special('sp_poison')
    assert.match(test.panel,/chkp1/)
    assert.match(test.panel,/chkp4/)
    assert.doesNotMatch(test.panel,/chkp[2356]/)
    const check=n=>step({mode:'special',command:'chkp'+n})
    assert.match((await check(4)).note,/is poisoned/)
    assert.match((await check(1)).note,/is safe/)
    assert.deepEqual(contents((await check(2)).p),contents(test.p))
    await arrange({club:7})
    assert.doesNotMatch((await check(4)).note,/is poisoned/)

    const rows=readFileSync('resources/tables/cache/wepchange_1.csv','utf8').trimEnd().split(/\r?\n/).map(line=>line.split(','))
    assert.equal(rows.length,50)
    for(const [source] of rows){
      const [,item,kind,power,uses,attr]=rows.find(x=>x[0]===source)
      await arrange({...base,wep:source,wepsk:'j'})
      const {p,note}=await special('sp_weapon')
      assert.deepEqual([p.wep,p.wepk,p.wepe,p.weps,p.wepsk.trimEnd()],[item,kind,+power,uses,attr],note+' '+source)
    }
    await arrange({...base,wep:rows[0][0]})
    assert.equal((await special('sp_weapon')).p.wep,rows[0][0])
    await arrange({...base,wep:'Unknown',wepsk:'j'})
    assert.equal((await special('sp_weapon')).p.wep,'Unknown')

    const data={club:99,lvl:6,hp:202,mhp:253,sp:221,msp:405,rage:13,att:37,def:89,wp:11,wk:12,wg:13,wc:14,wd:15,wf:16}
    await arrange({...base,...data,...inventory()})
    const confirm=()=>step({mode:'sp_pbomb',command:'YES'})
    assert.match((await special('sp_pbomb')).panel,/sp_pbomb/)
    assert.equal((await step({mode:'sp_pbomb',command:'menu'})).p.club,99)
    const result=await confirm()
    log('X',result.note)
    assert.equal(result.p.club,17)
    assert.equal(result.p.rage,data.rage+data.lvl*10)
    const again=await confirm()
    for(const key of ['hp','mhp','sp','msp','att','def','wp','wk','wg','wc','wd','wf']){
      const factor=['hp','mhp','sp','msp'].includes(key)?1.15:1.2
      assert.equal(result.p[key],Math.ceil(data[key]*factor),key)
      assert.equal(again.p[key],result.p[key])
    }
    const last=await restart()
    assert.equal(last.club,17)
    assert.equal(last.rage,result.p.rage)
    return {turns,weaponRows:rows.length}
  })
}
