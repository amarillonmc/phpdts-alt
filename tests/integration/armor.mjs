// Real player, game clock, inventory, secondary item menu, transaction and
// reload. Exact HP/SP thresholds deliberately differ on the same item.
import {World} from '../../apps/server/world.ts'
import {parseSettings} from '../../apps/server/config.ts'
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'
const tag=id=>'⟦'+id+'⟧'
const layers=['arb','ara','arf','arh']
export async function testArmor(database,log=()=>{}){
  const settings=parseSettings('.',{database,bots:false,founder:'Director',secret:randomBytes(42).toString('hex')})
  let world=new World(settings)
  await world.store.open()
  try{await world.accounts.initialize(randomBytes(23).toString('hex'))}finally{await world.close()}
  world=await new World(settings).open()
  const row=(sql,...args)=>world.store.turn(({view})=>view.read(sql,...args)[0])
  try{
    const start=(await row('SELECT starttime FROM bra_game WHERE groomid=0')).starttime
    const base=1000*(start-world.arena.settings.utcOffsetMinutes*60)
    for(let i=1;i<=5;i++)await world.tick(base+i*1000)
    await world.store.turn(({view})=>view.write('INSERT INTO bra_users(username,password,groupid,gender,nicksrev,credits,credits2,ip) VALUES(?,?,3,?,?,1000,1000,?)',
      'Minner',randomBytes(12).toString('hex'),'m','{"nicks":[0]}','127.0.0.2'))
    const player=()=>row("SELECT * FROM bra_players WHERE type=0 AND name='Minner'")
    let stamp=base+6000
    const visit=(page,post,language='en')=>world.store.turn(({view})=>world.arena.request(view,{
      page,uid:2,post,now:stamp,ip:'127.0.0.2',strict:true,skin:'classic',seed:454,language
    }),stamp)
    const cmd=(post,language='en')=>visit('command',post,language)
    const use=(lang='en')=>cmd({mode:'command',command:'itm1'},lang)
    const fit=(slot,lang='en')=>cmd({mode:'item',itmp:'1',usemode:'xharmer_mod',command:'xm_'+slot},lang)
    await visit('valid',{mode:'enter',race:'0',club:'0',gender:'m',icon:'1',nick:'0',motto:'',killmsg:'',lastword:''})
    await cmd({mode:'command',command:'end_dialogue'})
    const p=await player()
    assert.ok(p)
    const input=async (tool,hp,sp,slot,dur=60,change='')=>{
      stamp+=2000
      const u=layers.indexOf(slot)
      assert.ok(u>=0)
      await world.store.turn(({view})=>view.write(`UPDATE bra_players SET
        hp=?,mhp=900,sp=?,msp=800,inf='',itm1=?,itmk1='Y',itme1=1,itms1=1,itmsk1='',itmpara1='',
        ${slot}=?,${slot}k=?,${slot}e=70,${slot}s=?,${slot}sk='^',${slot}para=''
        WHERE pid=?`,hp,sp,tag(tool),tag(['i01727','i01730','i01729','i01728'][u]),'D'+slot[2].toUpperCase(),String(dur),p.pid))
      // '^' prevents modifications. Clear it for the ordinary equipment cases.
      if(change!=='locked')await world.store.turn(({view})=>view.write(`UPDATE bra_players SET ${slot}sk='' WHERE pid=?`,p.pid))
    }
    const liner='i02026',lock='i02027'
    const denied=async(tool,slot,hp,sp,flag)=>{
      await input(tool,hp,sp,slot,60,flag)
      const posted=await use()
      assert.equal(posted.output.includes('xm_'+slot),false,'should not offer '+slot)
      await fit(slot)
      const saved=await player()
      assert.deepEqual([saved.hp,saved.sp,Number(saved[slot+'e']),Number(saved[slot+'s']),saved.itm1],
        [hp,sp,70,60,tag(tool)],JSON.stringify([slot,saved.hp,saved.sp,saved.itm1]))
    }
    const checks=[]
    await denied(liner,'arb',200,300)
    await denied(lock,'ara',250,250)
    await denied(lock,'ara',251,249)
    await denied(lock,'arb',500,750)
    await denied(lock,'arf',500,750,'locked')
    log('blocked five initial and stale choices')
    let count=0
    for(const [tool,slot,hp,sp] of [[liner,'arb',201,300],[liner,'arh',201,390],[liner,'ara',303,505],[liner,'arf',320,400],[lock,'ara',251,250],[lock,'arf',251,250]]){
      const lining=tool===liner
      await input(tool,hp,sp,slot)
      const menu=await use(['zh-Hans','en','zh-Hant'][count%3])
      assert.ok(menu.output.includes('xm_'+slot),JSON.stringify([tool,slot,menu.output.slice(-245),menu.globals.log?.slice(-182)]))
      const fitted=await fit(slot,['zh-Hant','zh-Hans','en'][count%3])
      checks.push(menu,fitted)
      const saved=await player()
      const fields=[Number(saved.hp),Number(saved.sp),Number(saved[slot+'e']),Number(saved[slot+'s']),saved.itm1]
      assert.deepEqual(fields,[hp-(lining?200:250),sp-(lining?0:250),lining?620:570,lining?210:180,''],
        JSON.stringify([fields,slot,fitted.globals.log?.slice(-186)]))
      assert.ok(saved[slot+'sk'].includes(lining?'V':'v'))
      assert.ok(saved[slot+'para'].includes(lining?'x_liner':'x_shackle'))
      if(lining)assert.ok(/[UIEWq]/.test(saved[slot+'sk']))
      else{
        assert.ok(saved.inf.includes(slot[2]))
        assert.ok(saved[slot+'para'].includes(slot==='ara'?'IgnoreUpperBreak':'IgnoreLowerBreak'))
      }
      log(tool,slot,hp,sp,fields.slice(0,4))
      count++
    }
    // A second copy must not consume resources or increase stats again.
    await world.store.turn(({view})=>view.write("UPDATE bra_players SET hp=550,sp=450,itm1=?,itmk1='Y',itme1=1,itms1=1 WHERE pid=?",tag(lock),p.pid))
    await fit('arf')
    const check=await player()
    assert.equal(check.itm1,tag(lock))
    assert.equal(Number(check.arfe),570)
    assert.equal(check.hp,550)
    assert.equal(check.sp,450)
    await world.close()
    world=await new World(settings).open()
    const reload=await player()
    assert.equal(reload.arfpara,check.arfpara)
    assert.equal(reload.arfsk,check.arfsk)
    let rejected=6
    const render=(result,note='')=>{
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const body=world.catalog.render(String(result.globals.log||''),lang).replace(/<[^>]*?>/g,' ')
          .replace(/\s+/g,' ').replace(/ +([.,!?)])/g,'$1').trim()
        assert.doesNotMatch(body,/[⟪⟦⟬]/)
        if(lang==='en'){
          assert.doesNotMatch(body,/\p{Script=Han}|[（）。，！？]|\b(?:Dot|Point)\s*!/u,note+' '+body)
          assert.doesNotMatch(world.catalog.render(result.output,lang),/[⟪⟦⟬]/)
          assert.doesNotMatch(body,/[.!?][A-Z][a-z]/,note+' '+body)
          if(note)log(note,body)
        }
      }
    }
    for(let i=0;i<checks.length;i++)render(checks[i],'fit '+i)
    const wing='i02028',paint='i02029',heart='i01543'
    const give=async(tool,more='',args=[])=>{
      stamp+=2000
      await world.store.turn(({view})=>view.write(`UPDATE bra_players SET
        itm1=?,itmk1='Y',itme1=21,itms1=1,itmsk1='',itmpara1=''${more} WHERE pid=?`,tag(tool),...args,p.pid))
    }
    const gloss=async(tool,slot,h,s,dur=60,flag='')=>{
      await input(tool,h,s,slot,dur)
      await give(tool,`,mhp=?,msp=?,att=171,def=121,${slot}sk=?`,[h,s,flag])
    }
    const equipStats=(user,key)=>[user[key],user[key+'k'],String(user[key+'e']),String(user[key+'s']),user[key+'sk'],user[key+'para']]
    const burden=user=>[user.hp,user.mhp,user.sp,user.msp,user.att,user.def,user.itm1,user.itms1]
    const blocked=async(slot,choice,allowMenu=false)=>{
      const before=await player()
      const menu=await use()
      render(menu)
      if(choice){
        if(!allowMenu)assert.ok(!menu.output.includes('xm_'+choice),choice+' offered')
        render(await fit(choice))
      }
      const after=await player()
      assert.deepEqual(burden(after),burden(before),[before.itm1,slot,choice].join(' '))
      assert.deepEqual(equipStats(after,slot),equipStats(before,slot))
      rejected++
    }
    for(const [tool,slot,h,s,flag,choice] of [
      [wing,'arh',549,600],[wing,'ara',900,500],[paint,'arh',900,500],[paint,'arf',800,349],
      [wing,'arb',900,550,'B'],[wing,'arb',900,550,'b'],[paint,'ara',901,551,'b'],[paint,'arf',901,551,'B'],
      [heart,'arb',599,550,'','core'],[heart,'arb',600,399,'','core'],[heart,'arb',650,410,'Bb','core']
    ]){
      await gloss(tool,slot,h,s,60,flag)
      await blocked(slot,choice||slot)
    }
    for(const [tool,slot,h,s,dur] of [
      [wing,'arb',550,600,60],[wing,'arh',1481,600,'∞'],[paint,'ara',800,350,91],
      [paint,'arf',800,875,1],[paint,'arb',800,730,'∞']
    ]){
      await gloss(tool,slot,h,s,dur)
      const winged=tool===wing
      const menu=await use('zh-Hant')
      render(menu,tool+' open')
      assert.ok(menu.output.includes('xm_'+slot))
      render(await fit(slot),tool+' '+slot)
      const saved=await player()
      const h2=winged?h-Math.max(350,Math.ceil(h*.30)):h
      const s2=winged?s:s-Math.max(220,Math.ceil(s*.35))
      const d2=dur==='∞'?25:Math.min(35,Math.max(1,Math.floor(dur*.4)))
      assert.deepEqual(burden(saved).slice(0,7),[h2,h2,s2,s2,winged?171:136,121,''])
      assert.deepEqual(equipStats(saved,slot).slice(2,4),['35',String(d2)])
      for(const key of [winged?'B':'b','V'])assert.ok(saved[slot+'sk'].includes(key))
      assert.ok(saved[slot+'para'].includes('x_null'))
      await give(winged?paint:wing)
      await blocked(slot,slot)
      count++
    }
    // The paint formula has a minimum cost of 1, but ATK itself cannot fall
    // below 1. The confirmation prompt and the result must agree with the save.
    for(const [attack,cost] of [[1,0],[2,1],[6,2],[171,35]]){
      await gloss(paint,'ara',800,700)
      await give(paint,',att=?',[attack])
      const menu=await use()
      assert.ok(menu.output.includes('xm_ara'))
      const after=await fit('ara')
      assert.equal((await player()).att,attack-cost)
      for(const lang of ['en','zh-Hans','zh-Hant']){
        const delta=lang==='en'?cost+' base ATK':cost+' '+(lang==='zh-Hans'?'点基础攻击力':'點基礎攻擊力')
        const describe=text=>world.catalog.render(text,lang).replace(/<[^>]*?>/g,'').trim()
        const prompt=describe(menu.globals.cmd)
        const loss=describe(after.globals.log)
        assert.ok(prompt.includes(delta),lang+' '+prompt.slice(0,296))
        assert.ok(loss.includes(lang==='en'?delta:
          (lang==='zh-Hans'?'基础攻击力永久降低了 ':'基礎攻擊力永久降低了 ')+cost+' '),lang+' '+loss)
      }
      count++
    }
    const paste='i02022',studded='i02023',arc='i02024',pact='i02025'
    const prepare=async(tool,kind='WK',hp=700,sp=600,skills='Z',dur=60,effect=70)=>{
      await give(tool,`,hp=?,sp=?,mhp=900,msp=800,inf='',wep=?,wepk=?,wepe=?,weps=?,wepsk=?,weppara='',
        itm2=?,itmk2='WP',itme2=201,itms2=58,itmsk2='p',itmpara2=''`,
        [hp,sp,tag(kind==='WG'?'i02139':'i00588'),kind,effect,String(dur),skills,tag('i00878')])
    }
    for(const [tool,kind,h,s,choice,sk,dur] of [
      [pact,'WB',301,301,'burn'],[pact,'WP',251,199,'burn'],[pact,'WP',250,201,'burn'],
      [pact,'WP',251,200,'burn','',9],[pact,'WK',299,300,'eternal'],[pact,'WF',300,299,'eternal'],
      [paste,'WP',149,300,'2'],[paste,'WP',200,149,'2'],[paste,'WK',200,200,'1'],
      [studded,'WD',500,200],[studded,'WG',500,119],[arc,'WK',500,400],[arc,'WG',500,279],
      [arc,'WFq',500,400],[arc,'WG',500,400,'','j']
    ]){
      await prepare(tool,kind,h,s,sk,dur)
      await blocked('wep',choice,tool===pact)
    }
    for(const [kind,dur,power] of [['WK',61,100],['WG',160,2000],['WB',19,70],['WF','∞',70]]){
      await prepare(paste,kind,151,150,'Z',dur,power)
      if(kind==='WG')await give(paste,",itme2=1000,itms2='∞'")
      const menu=await use()
      render(menu)
      assert.ok(menu.output.includes('xm_2'))
      render(await fit('2'),paste+' '+kind)
      const saved=await player()
      assert.deepEqual([saved.hp,saved.sp,saved.itm1,saved.itm2],[75,75,'',''])
      assert.deepEqual(equipStats(saved,'wep').slice(2,4),
        [String(power+(kind==='WG'?650:170)),String(kind==='WK'?95:dur)])
      assert.ok(saved.weppara.includes('x_fed'))
      for(const skill of ['p','v','🔰'])assert.ok(saved.wepsk.includes(skill),saved.wepsk)
      // Metal Activation Paste alone opts out of stripping the elite flag.
      assert.ok(saved.wepsk.includes('Z'))
      count++
    }
    for(const kind of ['WP','WG','WB']){
      await prepare(studded,kind,852,510)
      for(let rung=1;rung<=4;rung++){
        if(rung>1)await give(studded)
        render(await use(),studded+' '+kind+' '+rung)
        const saved=await player()
        assert.deepEqual([saved.sp,saved.itm1],[510-120*rung,''])
        assert.ok(saved.hp>=1&&saved.hp<=852)
        assert.ok(saved.inf.includes('a'))
        assert.deepEqual(equipStats(saved,'wep').slice(2,4),[String(70+(kind==='WG'?32:21)*rung),
          String(kind==='WP'?[51,43,36,30][rung-1]:60)])
        assert.ok(!saved.wepsk.includes('Z'))
        assert.ok(saved.wepsk.includes('N'))
        assert.equal(saved.wepsk.includes('n'),rung>1)
        assert.ok(saved.weppara.includes('AddDamagePercentage'))
        assert.ok(saved.weppara.includes(String(Math.min(24,rung*8))))
        count++
      }
    }
    for(const kind of ['WF','WD','WG','WC']){
      await prepare(arc,kind,700,280,'ZuiS')
      render(await use(),arc+' '+kind)
      const saved=await player()
      assert.deepEqual([saved.sp,saved.itm1,Number(saved.wepe)],[0,'',490])
      for(const key of 'yefk')assert.ok(saved.wepsk.includes(key),key)
      for(const key of 'eu')assert.ok(saved.inf.includes(key))
      assert.ok(!saved.wepsk.includes('S'))
      assert.ok(saved.weppara.includes('x_arc'))
      assert.ok(saved.weppara.includes('220'))
      await give(arc,',sp=500')
      await blocked('wep')
      count++
    }
    for(const [kind,dur,effect,choice] of [
      ['WG',10,70,'burn'],['WP',200,1600,'burn'],['WG',12,71,'eternal'],['WB',1,21,'eternal'],['WK',10,1,'eternal']
    ]){
      const burn=choice==='burn'
      await prepare(pact,kind,burn?251:300,burn?200:300,'Z',dur,effect)
      const menu=await use('en')
      render(menu,pact+' open')
      assert.ok(menu.output.includes('xm_'+choice))
      render(await fit(choice,'zh-Hans'),pact+' '+kind+' '+choice)
      const saved=await player()
      assert.deepEqual([saved.hp,saved.sp,saved.itm1],[1,0,''])
      assert.deepEqual(equipStats(saved,'wep').slice(2,4),
        [String(burn?effect+Math.min(900,Math.round(effect*.75)):Math.max(1,Math.floor(effect*.8))),
         String(burn?Math.min(12,Math.floor(dur*.2)):kind==='WK'?'∞':150)])
      assert.ok(saved.wepsk.includes('v'))
      assert.equal(saved.wepsk.includes('o'),kind==='WG')
      assert.equal(saved.wepsk.includes('c'),burn)
      assert.ok(saved.weppara.includes(choice))
      await give(pact,',hp=490,sp=420')
      await blocked('wep',choice)
      count++
    }
    await gloss(heart,'arb',601,401,'∞','b')
    const menu=await use()
    render(menu,heart+' open')
    assert.ok(menu.output.includes('xm_core'))
    render(await fit('core','zh-Hant'),heart+' accepted')
    const pactSaved=await player()
    assert.deepEqual(burden(pactSaved).slice(0,7),[300,300,200,200,171,60,''])
    assert.deepEqual(equipStats(pactSaved,'arb').slice(2,4),['1','80'])
    for(const key of 'BbV')assert.ok(pactSaved.arbsk.includes(key))
    assert.ok(pactSaved.arbpara.includes('x_null'))
    count++
    await world.close()
    world=await new World(settings).open()
    const final=await player()
    assert.deepEqual(burden(final),burden(pactSaved))
    for(const key of [...layers,'wep'])assert.deepEqual(equipStats(final,key),equipStats(pactSaved,key))
    return {fitted:count,rejected}
  }finally{await world.close()}
}
