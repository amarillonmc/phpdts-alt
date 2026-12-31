import assert from 'node:assert/strict'
import {checkReferences} from '../../tools/locale/references.mjs'
import {RuleContext} from '../../packages/engine/context.mjs'
import {modules} from '../../packages/rules/modules.mjs'
import {Catalog} from '../../apps/server/catalog.ts'
import * as R from '../../packages/engine/values.mjs'

export function references(){
  const stats=checkReferences()
  const catalog=new Catalog('.')
  const labels=Object.values(catalog.labels)
  // Vary the actual percentile, leave selection within each bucket to the
  // rule. A player with a matching display name must not get an NPC line.
  let percentile=0
  const c=new RuleContext({modules,strict:true,seed:10,constants:{GAME_ROOT:'/',IN_GAME:true},
    overrides:{rand:(lo,hi)=>{
      assert.deepEqual([lo,hi],[1,100])
      return percentile
    }}})
  c.run('include/game/vanity_skills.func.php')
  const table=c.table('BUFFALO/game/vanity_skills.func','char_lines')
  for(const id of ['n00015','n00016','n00017','n00243'])assert.ok(table['⟦'+id+'⟧'])
  const actors=R.keys(table)
  assert.ok(actors.length>=38)
  const utterances=new Set()
  for(const name of actors){
    assert.match(name,/^⟦n\d{5}⟧$/)
    const pool=R.vals(table[name])
    assert.ok(pool.length)
    const actor=R.from({type:7,hp:200,mhp:200,name})
    const heard=new Set()
    for(percentile=1;percentile<=100;percentile++){
      const line=c.f.vanity_build_confess_line(actor)
      assert.equal(pool.includes(line),percentile<=65,name+' '+percentile)
      if(percentile<=65)heard.add(line)
    }
    assert.deepEqual(heard,new Set(pool))
    for(const line of heard){
      utterances.add(line)
      for(const lang of Object.keys(catalog.labels)){
        const rendered=catalog.render(line,lang)
        assert.ok(rendered.trim().length)
        assert.doesNotMatch(rendered,/[⟪⟬⟦]/)
        if(lang==='en')assert.doesNotMatch(rendered,/\p{Script=Han}/u)
      }
    }
    percentile=1
    for(const names of labels)for(const type of [0,7]){
      const other=R.from({type,hp:200,mhp:200,name:names[name.slice(1,-1)]})
      assert.ok(!pool.includes(c.f.vanity_build_confess_line(other)))
    }
  }
  return {...stats,actors:actors.length,lines:utterances.size}
}
