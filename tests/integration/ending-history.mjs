import {readFileSync} from 'node:fs'
import {events} from '../../packages/engine/events.mjs'
import assert from 'node:assert/strict'

const variants={
  jiejin_v:[3,'E04',5],jiejin_Zv:[3,'E05',5],
  jieli_phantom:[7,'E09',5],jieli_true:[7,'E10',7]
}

export async function assertEnding(t,{ending,final,winner,gid,choice,opening},log=()=>{}){
  const [mode,code,pages]=variants[ending]
  const {visit,row}=t
  assert.equal(final.winmode,mode)
  assert.equal(final.winner,choice.name)
  assert.equal(winner?.wmode,mode)
  assert.equal(winner?.gid,gid)
  assert.equal(JSON.parse(final.gamevars).ending_subroute,ending)
  assert.deepEqual(JSON.parse(winner.clbpara),{ending_subroute:ending})
  assert.equal(winner.pass,'')
  assert.equal(winner.teamPass,'')
  const epilogue=await visit('end',null,choice.options)
  assert.equal(epilogue.status,200)
  assert.equal(Number(epilogue.globals.state),6)
  assert.ok(epilogue.output.includes('id="op_sht_endpage" class="shootings">'+pages+'<'))
  log('branch',typeof epilogue.globals.clbpara,epilogue.globals.clbpara?.ending_wheelchair,epilogue.globals.gamevars.ending_wheelchair,epilogue.globals.gamevars.ending_df_key,epilogue.output.match(/op_sht_0"[^>]*>[\s\S]{1,253}/)?.[0])
  const marker=events[opening]?'r'+String(events[opening][0]).padStart(5,'0'):opening
  assert.ok(epilogue.output.includes('⟪'+marker+'⟫'),'Missing branch text '+opening)
  const proof=mode===3?'i00405':ending==='jieli_true'?'i00410':'i00409'
  assert.ok(epilogue.output.includes('⟦'+proof+'⟧'))
  if(ending==='jiejin_Zv')for(const part of ['i00200','i00205'])assert.ok(epilogue.output.includes('⟦'+part+'⟧'))
  for(let i=0;i<=pages;i++)assert.ok(epilogue.output.includes('id="op_sht_'+i+'"'))
  log('finale',ending,pages+1,epilogue.output.length)
  await t.restart()
  const stored=await row('SELECT clbpara FROM bra_winners WHERE gid=?',gid)
  assert.equal(JSON.parse(stored.clbpara).ending_subroute,ending)
  const labels=JSON.parse(readFileSync('resources/ui/terms.json'))[code]
  const gnum=String(gid)
  for(const get of [{command:'info',gnum},{winner_show_winner:choice.name,['winner_show_wmode_'+mode]:'1'}]){
    const history=await visit('winner',null,{get,...choice.options})
    for(const [i,lang] of ['zh-Hans','zh-Hant','en'].entries()){
      const body=t.render(history.output,lang)
      assert.ok(body.includes(labels[i]),'Missing '+labels[i]+' in '+(get.command||'results'))
      assert.ok(body.includes(choice.name))
      assert.doesNotMatch(body,/[⟪⟫⟦⟧⟬⟭]/u)
      assert.doesNotMatch(t.render(epilogue.output,lang),/[⟪⟫⟦⟧⟬⟭]/u)
    }
  }
  const wrong=await visit('winner',null,{get:{['winner_show_wmode_'+(mode===7?3:7)]:'1'},...choice.options})
  assert.ok(!t.render(wrong.output).includes(labels[2]))
  const news=await visit('winner',null,{get:{command:'news',gnum},...choice.options})
  const archive=news.globals.hnewsinfo
  log('news',archive?.length,t.render(String(archive||'')).replace(/<[^>]*>/g,' ').slice(-190))
  assert.ok(archive?.length>20,'Missing archived news')
  for(const lang of ['en','zh-Hans','zh-Hant']){
    const body=t.render(archive,lang)
    assert.ok(body.includes(choice.name))
    if(lang==='en'){
      assert.ok(body.includes('entered the battlefield.'))
      assert.ok(!body.includes(' Restore '))
      assert.ok(!body.includes('We’re in the middle of a war'))
      assert.ok(!body.includes(' No.)'))
    }
    assert.doesNotMatch(body,/[⟪⟫⟦⟧⟬⟭]/u)
  }
}
