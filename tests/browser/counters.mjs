// Reload the command block while the census and each conditional count
// are visible. A stale/duplicate ID used to make the destination ambiguous.
import assert from 'node:assert/strict'
import {withPlayer} from './player.mjs'

const cases=[['classic','en',1220],['nouveau','zh-Hans',1440],['mobile','zh-Hant',393],
  ['universal','en',1440],['universal','zh-Hans',320],['classic','zh-Hant',393]]
const keys=['rp','randver1','randver2','randver3','diceRolled','traitorRoll']
export function counters(options){
  return withPlayer(options,'counters',async({page,$,p,world,act,player,loadGame,log})=>{
    page.setDefaultTimeout(17500)
    const instrument=async n=>world.store.turn(({view})=>{
      const data={...JSON.parse(p.clbpara),BGMBrand:'rixolamal',
        randver1:381+n,randver2:526+n,randver3:755+n,diceRolled:811+n,traitorRoll:902+n}
      view.write('UPDATE bra_players SET club=19,nick=69,rp=?,clbpara=? WHERE pid=?',107+n,JSON.stringify(data),p.pid)
    })
    const verify=async()=>{
      const record=await player()
      assert.equal(await $('[id=anum]').count(),1)
      const want=[record.rp,...keys.slice(1).map(key=>JSON.parse(record.clbpara)[key])].map(String)
      const values=await $('#gamecmd [data-roll]').evaluateAll(nodes=>nodes.map(node=>[node.dataset.roll,node.textContent]))
      assert.deepEqual(values,keys.map((key,i)=>[key,want[i]]))
      return want[0]
    }
    for(const [skin,locale,width] of cases){
      await instrument(0)
      await loadGame(skin,locale,width)
      const before=await verify()
      assert.equal((await $('#anum').textContent()).trim(),'1')
      if(skin==='classic'&&locale==='en'){
        const t=await $('#anum').evaluate(element=>element.parentElement.textContent)
        assert.match(t,/Survivors:\s*1$/)
      }
      await instrument(12)
      const res=await act('command=menu',()=>page.evaluate(()=>{
        document.getElementById('anum').textContent='…'
        window.postCmd('gamecmd','command.php')
      }))
      const fields=(await res.json()).innerHTML
      assert.equal(String(fields.anum),'1')
      await page.waitForFunction(()=>document.getElementById('anum')?.textContent==='1')
      assert.notEqual(await verify(),before)
      log(skin,locale,width,keys.length)
    }
  })
}
