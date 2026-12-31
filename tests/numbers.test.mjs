import {describe,it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import {Projection,tables} from '../packages/storage/projection.ts'
import {RuleDatabase} from '../packages/engine/database.mjs'
import * as R from '../packages/engine/values.mjs'

const reference=JSON.parse(readFileSync('tests/reference/number-cells.json','utf8'))

// The PHP drivers set sql_mode to the empty string, then bind scalar fields
// as quoted strings. The fixture contains actual rows from a private temporary
// table with the types below, each NOT NULL DEFAULT 0. First cell is input.
describe('BUFFALO numeric storage',()=>{
  it('matches MariaDB for 43 inputs across ten column types',()=>{
    const fields=reference.types.map((_,i)=>'n'+i)
    const columns={id:['integer',0,'int']}
    reference.types.forEach((v,i)=>columns[fields[i]]=[v.startsWith('DECIMAL')?'real':'integer',0,v.toLowerCase()])
    const view=new Projection()
    const table='numeric_sample'
    expect(tables[table]).toBeUndefined()
    tables[table]={columns,pk:['id'],unique:[],indices:[],auto:false,scoped:true}
    try{
      view.begin()
      view.ensure('bra_'+table)
      const sql='INSERT INTO bra_'+table+' VALUES('+Array.from({length:fields.length+1},()=>'?').join(',')+')'
      for(const [id,[input,...expected]] of reference.rows.entries()){
        view.write(sql,id,...fields.map(()=>input))
        const [row]=view.read('SELECT * FROM bra_'+table+' WHERE id=?',id)
        expect(fields.map(k=>row[k]),JSON.stringify(input)).toEqual(expected.map(Number))
      }
      expect(view.changes().rows).toHaveLength(reference.rows.length)
    }finally{
      view.finish(false)
      view.close()
      delete tables[table]
    }
  })
  for(const prefix of ['bra_','bra_s3_']){
    it('agrees across insert, update, arithmetic, rollback and restore in '+prefix,()=>{
      const players=prefix+'players',bet=prefix+'gambling'
      const view=new Projection()
      let snapshot
      try{
        view.begin()
        view.ensure(players)
        view.ensure(bet)
        const db=new RuleDatabase(view,{strict:true})
        const status=()=>view.read('SELECT hp,rp,money,wk,rage,pls FROM '+players+' WHERE pid=1')[0]
        db.array_insert(players,R.from({name:'River',hp:191.5,rp:-3.5,money:-85,wk:70000,rage:256,pls:10144}))
        expect(status()).toEqual({hp:192,rp:-4,money:0,wk:65535,rage:255,pls:10144})
        db.array_update(players,R.from({hp:'9.25',money:'8.5',wk:3.5,rp:-2.2}),'pid=1')
        expect(status()).toMatchObject({hp:9,money:9,wk:4,rp:-2})
        db.query("UPDATE "+players+" SET money=money-'13',hp=hp-'2.5',rp=rp-'3.5' WHERE pid='1'")
        expect(status()).toMatchObject({money:0,hp:7,rp:-6})
        view.savepoint('SAVEPOINT')
        view.write('UPDATE '+players+' SET hp=?,money=?,type=?',-8,4294967296,-130)
        expect(status()).toMatchObject({hp:0,money:4294967295})
        view.savepoint('ROLLBACK TO')
        view.savepoint('RELEASE')
        expect(status()).toMatchObject({money:0,hp:7,rp:-6})
        view.write('INSERT INTO '+bet+'(wager,odds) VALUES(?,?)',12.5,'4.425349')
        expect(view.read('SELECT wager,odds FROM '+bet)[0]).toEqual({wager:13,odds:4.4253})
        snapshot=view.changes()
        expect(snapshot.rows).toHaveLength(2)
        view.finish(true)
      }finally{view.finish(false);view.close()}
      const restored=new Projection()
      try{
        restored.restore(snapshot.rows,snapshot.sequences)
        restored.begin()
        expect(restored.read('SELECT money,hp,rp FROM '+players)[0]).toEqual({money:0,hp:7,rp:-6})
        expect(restored.read('SELECT odds FROM '+bet)[0].odds).toBe(4.4253)
        expect(restored.changes().rows).toHaveLength(0)
      }finally{restored.finish(false);restored.close()}
    })
  }
})
