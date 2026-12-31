// Run real offers and pending-event assembly under every legal pairing.
// Only the two random candidate lists are narrowed to make coverage exhaustive.
import assert from 'node:assert/strict'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import * as R from '../../packages/engine/values.mjs'
const root='gamedata/ruleset/LAIKAADVENT/'
const langs=['zh-Hans','zh-Hant','en']
const asText=s=>s.replace(/<br\s*\/?>/gi,' | ').replace(/<[^<>]+>/g,'').trim()
const pcItem='i01152'
export function laika({log=()=>{},inspect=()=>{}}={}){
  const catalog=new Catalog('.')
  const c=new RuleContext({modules,strict:true,seed:183,constants:{GAME_ROOT:'/',IN_GAME:true,CURSCRIPT:'game',TEMPLATEID:1}})
  c.run(root+'include/ruleset.func.php')
  c.run(root+'cache/dialogue_1.php')
  const g=c.globals,f=c.f
  const verify=(tag,line)=>{
    const text=langs.map(lang=>asText(catalog.render(line,lang)))
    inspect(tag,...text)
    for(const t of text)assert.ok(t&&!/[⟪⟫⟦⟧⟬⟭]/u.test(t),tag+' '+t)
    assert.doesNotMatch(text[2],/\p{Script=Han}|DISSOCIAT/iu,tag+' '+text[2])
    return text
  }
  const pages=key=>R.vals(g.dialogues[key]).join('<br>')
  const labels=key=>R.vals(g.dialogue_branch[key])
  const player=()=>R.from({pid:7,name:'Witness',hp:900,mhp:1000,sp:500,msp:500,exp:0,money:300,att:300,def:450,rp:53,wp:230,
    wep:'⟦i00405⟧',wepk:'Y',wepe:1,weps:1,itm1:'⟦i00002⟧',itmk1:'HH',itme1:90,itms1:3,itmsk1:'',clbpara:{}})
  const intro=verify('intro',pages('laika_intro'))
  const pc=verify('warning',pages('laika_pc_warning'))
  for(const [i,l] of langs.entries()){
    for(const key of [pcItem,'i01733','i01735','i01734','i00406'])assert.ok(pc[i].includes(catalog.title(l,key)),key+' '+l)
    assert.ok(intro[i].includes(catalog.title(l,pcItem)))
  }
  const old=catalog.labels.en[pcItem]
  catalog.labels.en[pcItem]='Field Terminal'
  for(const name of ['laika_intro','laika_pc_warning'])assert.ok(catalog.render(pages(name),'en').includes('Field Terminal'))
  catalog.labels.en[pcItem]=old
  const gear=g.laika_mode_config.cog,base=R.vals(g.dialogues.thiphase)
  const routes=new Set()
  let routeCases=0
  for(const info of R.vals(gear.trigger_items)){
    for(const team of [false,true]){
      routes.add(info.route)
      const ref=R.temp(player())
      f.laika_init_state(ref)
      R.put(ref.value.clbpara,'dialogue','thiphase')
      R.put(ref.value.clbpara.laika,'cog',R.from({active:1,route:info.route,route_name:info.name,budget:info.budget,member_pids:team?[7,8]:[7]}))
      for(let i=0;i<3;i++)f.laika_install_dynamic_dialogue(ref)
      const extra=R.vals(g.dialogues.laika_cog_start)
      assert.equal(extra.length,3)
      assert.deepEqual(R.vals(g.dialogues.thiphase),[...base,...extra])
      const row=verify('route.'+info.route+'.'+team,pages('laika_cog_start'))
      assert.ok(row[2].includes(String(info.budget)))
      assert.equal(row[2].includes('shared budget'),team)
      routeCases++
    }
  }
  assert.equal(routes.size,4)
  const cfg=g.laika_mode_config.blessing
  const full=R.copy(cfg.pool),negatives=new Set(),pool=Object.entries(full)
  let pairs=0
  assert.equal(pool.length,16)
  for(const [name,positive] of pool){
    for(const negative of R.vals(positive.allowed_debuffs)){
      negatives.add(negative)
      const entry=R.copy(positive)
      entry.allowed_debuffs=R.from([negative])
      cfg.pool=R.from({[name]:entry})
      const ref=R.temp(player())
      g.log=''
      f.laika_init_state(ref)
      const state=ref.value.clbpara.laika
      state.actions=state.next_blessing
      assert.equal(f.laika_maybe_offer_blessing(ref),true)
      const offer=state.pending.offers[0]
      assert.equal(offer.id,name)
      assert.equal(offer.debuff_id,negative)
      const branches=labels('laika_blessing')
      assert.equal(branches.length,3)
      const before=pages('laika_blessing')+'<br>'+branches.join('<br>')
      for(const field of ['debuff_desc','debuff_name','debuff_comment'])assert.ok(!before.includes(offer[field]))
      const prompt=verify(name+'.offer',before)
      assert.ok(prompt[2].includes(catalog.render(offer.buff_desc,'en')))
      assert.ok(prompt[2].includes(cfg.skip_sp_cost+' SP')&&prompt[2].includes(cfg.skip_money_cost+' Cash'))
      assert.equal(f.laika_resolve_blessing(ref,0),true)
      assert.equal(state.blessing.id,name)
      assert.equal(state.blessing.debuff_id,negative)
      assert.equal(state.stats.blessings_taken,1)
      assert.equal(state.pending,undefined)
      assert.equal(ref.value.clbpara.noskip_dialogue,undefined)
      verify(name+'.'+negative,g.log)
      for(const field of ['debuff_desc','debuff_name','debuff_comment'])assert.ok(g.log.includes(offer[field]))
      assert.equal(f.laika_resolve_blessing(ref,0),false)
      g.log=''
      const count=state.blessing.remaining
      const cash=ref.value.money
      assert.ok(count>0)
      for(let i=1;i<count;i++)f.laika_tick_blessing(ref)
      assert.equal(state.blessing.remaining,1)
      f.laika_tick_blessing(ref)
      assert.equal(state.blessing,undefined)
      assert.equal(ref.value.money,negative==='wealth_reclaim'?cash-Math.floor(cash*0.4):cash)
      verify(name+'.expired',g.log)
      pairs++
    }
  }
  cfg.pool=full
  assert.equal(negatives.size,R.keys(cfg.debuff_pool).length)
  assert.equal(negatives.size,13)
  // The skip uses strictly more SP than the quoted cost. At the boundary the
  // cash payment is used instead. Without either payment the event stays open.
  const sp=cfg.skip_sp_cost,money=cfg.skip_money_cost
  for(const [energy,cash,success] of [[sp+1,0,true],[sp,money,true],[sp,money-1,false]]){
    const ref=R.temp(player())
    Object.assign(ref.value,{sp:energy,money:cash})
    f.laika_init_state(ref)
    const s=ref.value.clbpara.laika
    s.actions=s.next_blessing
    assert.ok(f.laika_maybe_offer_blessing(ref))
    for(let i=s.rerolls_left;i>0;i--){
      const before=R.vals(s.pending.offers).map(v=>v.id)
      assert.equal(before.length,3)
      assert.ok(f.laika_resolve_blessing(ref,3))
      assert.equal(s.rerolls_left,i-1)
      assert.ok(R.vals(s.pending.offers).every(v=>!before.includes(v.id)))
    }
    assert.equal(labels('laika_blessing').length,4)
    assert.equal(f.laika_resolve_blessing(ref,3),success)
    assert.equal(ref.value.sp,energy>sp?1:energy)
    assert.equal(ref.value.money,cash>=money?0:cash)
    assert.equal(!!s.pending,!success)
  }
  // Crossing 2–3 milestones in a single action gives only one toll.
  // Describe both the highest milestone and what can actually be lost.
  const table=g.laika_mode_config.tax
  let milestones=0
  for(const name of R.keys(table.stat_thresholds)){
    const list=R.vals(table.stat_thresholds[name])
    for(let n=0;n<list.length;n++)for(const pay of [false,true]){
      const ref=R.temp(player())
      const d=ref.value
      Object.assign(d,{mhp:400,hp:398,sp:120,msp:400,att:149,def:190,wp:99})
      const field=({mastery:'wc',armor_power:'arbe',weapon_power:'wepe'})[name]??name
      R.put(d,field,list[n]+5)
      f.laika_init_state(ref)
      const state=d.clbpara.laika
      assert.equal(f.laika_check_stat_thresholds(ref),true,name)
      const due=state.pending,rollback=due.rollback
      assert.equal(rollback.threshold,list[0])
      assert.deepEqual(R.vals(rollback.keys),list.slice(0,n+1).map(v=>name+':'+v))
      const options=labels('laika_tax')
      const tag='threshold.'+name+'.'+n
      const choice=verify(tag,options.at(-1))
      const intro=verify(tag+'.details',pages('laika_tax'))
      for(const [i,lang] of langs.entries()){
        assert.ok(choice[i].includes(catalog.render(table.stat_labels[name],lang)),choice[i])
        assert.ok(choice[i].includes(String(list[0])),choice[i])
        assert.ok(intro[i].includes(String(list[n])),intro[i])
      }
      const active=R.vals(due.demands).findIndex(d=>d.type==='condition')
      assert.ok(active>=0)
      assert.equal(f.laika_resolve_tax(ref,pay?active:options.length-1),pay)
      assert.equal(d[field],pay?list[n]+5:list[0])
      for(const k of R.vals(rollback.keys))assert.equal(Boolean(state.thresholds[k]),pay)
      milestones++
    }
  }
  assert.equal(milestones,54)
  const fees=new Set(),types=new Set()
  for(let n=0;n<21;n++){
    const ref=R.temp(player())
    const severity=['ordinary','important','threshold'][n%3]
    assert.equal(f.laika_schedule_tax(ref,'threshold','⟪010365⟫',R.record(),severity),true)
    const demands=ref.value.clbpara.laika.pending.demands
    const buttons=labels('laika_tax')
    assert.equal(buttons.length,R.keys(demands).length+1)
    for(const d of R.vals(demands)){
      types.add(d.type)
      if(d.type==='condition')fees.add(d.condition_key)
    }
    verify('levy.'+severity,pages('laika_tax')+'<br>'+buttons.join('<br>'))
  }
  assert.equal(fees.size,3)
  assert.equal(types.size,3)
  const report={pairs,milestones,blessings:pool.length,downsides:negatives.size,routeCases,fees:fees.size}
  log(report)
  return report
}
