import {it,expect,describe} from 'vitest'
import {Projection} from '../packages/storage/projection.ts'
import {RuleDatabase} from '../packages/engine/database.mjs'
import * as R from '../packages/engine/values.mjs'
import assert from 'node:assert/strict'

// Use data with both a negative location key and a composite round/player
// identity. Neither should be coerced or reassembled from translated labels.
describe('durable game row collection',()=>{
  it('collapses repeated moves, preserves item data and sees final deletions',()=>{
    const view=new Projection()
    const n=12000
    const db=new Map()
    const accept=rows=>{
      for(const row of rows){
        const id=row.bucket+row.identity
        if(row.body)db.set(id,row)
        else db.delete(id)
      }
    }
    const items='bra_s22_mapitem'
    const list=()=>view.read('SELECT * FROM '+items+' ORDER BY iid')
    let original
    try{
      view.begin()
      view.ensure(items)
      const sql='INSERT INTO '+items+'(itm,itmk,itme,itms,itmsk,itmpara,pls) VALUES(?,?,?,?,?,?,?)'
      for(let i=1;i<=n;i++)view.write(sql,'⟦i00588⟧','WK',i,i%3?'31':'∞','d',JSON.stringify({name:"Sky's "+i}),10000+(i%653))
      const bulk=view.changes()
      expect(bulk.rows).toHaveLength(n)
      accept(bulk.rows)
      view.finish(true)
      view.begin()
      view.write('UPDATE '+items+' SET pls=20200 WHERE iid%2=0')
      view.write('UPDATE '+items+' SET pls=20999 WHERE iid%4=0')
      view.write('DELETE FROM '+items+' WHERE iid%10=0')
      view.write('UPDATE '+items+' SET itm=itm WHERE iid%2=1')
      const records=view.changes()
      expect(records.rows.length).toBe(n/2)
      expect(records.rows.filter(r=>!r.body)).toHaveLength(n/10)
      accept(records.rows)
      original=list()
      assert.deepEqual(original,Array.from(db.values(),r=>r.body).sort((a,b)=>a.iid-b.iid))
      view.finish(true)
      view.begin()
      view.reset(items)
      view.write(sql,'one','WK',2,'1','','',2)
      const replaced=view.changes()
      expect(replaced.rows).toHaveLength(n-n/10)
      expect(replaced.rows.filter(r=>r.body).map(r=>[r.identity,r.body.itm])).toEqual([['[1]','one']])
      view.finish(false)
      view.begin()
      assert.deepEqual(list(),original)
      expect(view.changes().rows).toHaveLength(0)
    }finally{view.finish(false);view.close()}
  })
  it('tracks both identities on key changes and leaves no stale result',()=>{
    const view=new Projection()
    try{
      const k='r-03',user='星/3 "+😀',alias='07'
      view.begin()
      view.write("INSERT INTO bra_elevator_results(round_id,username,direction,depth) VALUES(?,?,-1,7)",k,user)
      view.write("INSERT INTO bra_elevator_floor(floor,data) VALUES(-8,'empty')")
      expect(view.changes().rows).toHaveLength(2)
      view.finish(true)
      view.begin()
      view.write('UPDATE bra_elevator_results SET username=? WHERE round_id=? AND username=?',alias,k,user)
      view.write("UPDATE bra_elevator_floor SET data='stored' WHERE floor=-8")
      const changes=view.changes().rows
      expect(changes).toContainEqual({bucket:'bra_elevator_floor',identity:'[-8]',body:{floor:-8,data:'stored'}})
      expect(changes).toContainEqual({bucket:'bra_elevator_results',identity:JSON.stringify([k,user]),body:null})
      const added=changes.find(r=>r.identity===JSON.stringify([k,alias]))
      expect(added?.body).toMatchObject({round_id:k,username:alias,direction:-1,depth:7})
      expect(changes).toHaveLength(3)
    }finally{view.finish(false);view.close()}
  })
  it('counts changed corpses once, excluding fresh or previously cleared bodies',()=>{
    const view=new Projection()
    try{
      view.begin()
      for(let i=0;i<24;i++)view.write(
        'INSERT INTO bra_players(name,hp,endtime,pls,weps,money) VALUES(?,0,?,?,?,?)',
        'body'+i,i<22?123:321,i===0?2:1,i<18?'1':'0',i<19?10:0)
      view.finish(true)
      view.begin()
      const clear="UPDATE bra_players SET weps='0',money='0' WHERE hp<=0 AND endtime<=200"
      expect(view.write(clear).changes).toBe(19)
      expect(view.write(clear).changes).toBe(0)
      const move="UPDATE bra_players SET pls=2 WHERE hp<=0 AND endtime<=200"
      expect(view.write(move).changes).toBe(21)
      expect(view.write(move).changes).toBe(0)
      expect(view.changes().rows).toHaveLength(22)
      expect(view.read('SELECT COUNT(*) AS n FROM bra_players WHERE endtime>200 AND pls=1')[0].n).toBe(2)
    }finally{view.finish(false);view.close()}
  })
  it('treats a case-only change as a new storage key, even for a case-insensitive lookup',()=>{
    const view=new Projection()
    try{
      view.begin()
      view.write("INSERT INTO bra_elevator_results(round_id,username,direction,depth) VALUES('r','Aki',1,5)")
      view.finish(true)
      view.begin()
      const rename="UPDATE bra_elevator_results SET username='aki' WHERE username='AKI'"
      expect(view.write(rename).changes).toBe(1)
      const rows=view.changes().rows
      expect(rows).toContainEqual({bucket:'bra_elevator_results',identity:'["r","Aki"]',body:null})
      expect(rows.find(r=>r.identity==='["r","aki"]')?.body?.username).toBe('aki')
      expect(rows).toHaveLength(2)
      expect(view.write(rename).changes).toBe(0)
    }finally{view.finish(false);view.close()}
  })
  it('can recreate the same room table after an aborted setup',()=>{
    const view=new Projection()
    try{
      for(const text of ['original','retry']){
        view.begin()
        view.ensure('bra_s17_elevator_floor')
        view.write('INSERT INTO bra_s17_elevator_floor(floor,data) VALUES(0,?)',text)
        expect(view.changes().rows).toEqual([{bucket:'bra_s17_elevator_floor',identity:'[0]',body:{floor:0,data:text}}])
        view.finish(text==='retry')
      }
    }finally{view.finish(false);view.close()}
  })
})

describe('rule batch writes',()=>{
  it('updates each account by its column value, including names that resemble numbers and identifiers',()=>{
    const view=new Projection()
    const names=['Amber',"O\'Hara",'007','7','A&&B||C','username']
    try{
      view.begin()
      const db=new RuleDatabase(view,{strict:true})
      names.forEach((name,i)=>view.write('INSERT INTO bra_users(username,credits2) VALUES(?,?)',name,i))
      const results=()=>view.read('SELECT username,credits2 FROM bra_users ORDER BY uid').map(p=>p.credits2)
      db.multi_update('bra_users',R.from([{username:names[1],credits2:11},{username:'007',credits2:22},
        {username:'unknown',credits2:99},{username:'username',credits2:55}]),'username')
      expect(db.affected_rows()).toBe(3)
      expect(results()).toEqual([0,11,22,3,4,55])
      db.multi_update('bra_users',R.from([{username:'missing',credits2:88}]),'username')
      expect(db.affected_rows()).toBe(0)
      db.array_update('bra_users',R.from({credits2:44}),"username='A&&B||C'")
      expect(results()).toEqual([0,11,22,3,44,55])
      expect(()=>db.multi_update('bra_users',R.from([{credits2:1}]),'username')).toThrow('Missing batch key')
      expect(()=>db.multi_update('bra_users',R.from([]),'not_a_column')).toThrow('Unknown batch key')
      view.finish(false)
    }finally{view.close()}
  })
  it('filters living actors by type before writing their new positions by numeric pid',()=>{
    const view=new Projection()
    try{
      view.begin()
      view.ensure('bra_s22_players')
      const db=new RuleDatabase(view,{strict:true})
      for(const [id,type,hp] of [[1,14,30],[2,14,0],[3,12,100],[4,14,500]])
        view.write('INSERT INTO bra_s22_players(pid,name,type,pls,hp) VALUES(?,?,?,2,?)',id,'Unit'+id,type,hp)
      const found=db.query('SELECT pid FROM bra_s22_players WHERE type=14 && (hp>0 || hp<0) ORDER BY pid')
      const rows=found.rows.map(row=>({pid:String(row.pid),pls:row.pid+5}))
      expect(rows).toEqual([{pid:'1',pls:6},{pid:'4',pls:9}])
      db.multi_update('bra_s22_players',R.from(rows),'pid')
      expect(db.affected_rows()).toBe(2)
      expect(view.read('SELECT pls FROM bra_s22_players ORDER BY pid').map(r=>r.pls)).toEqual([6,2,2,9])
      view.finish(false)
    }finally{view.close()}
  })
})
