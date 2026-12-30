// The PostgreSQL rows are authoritative. This process-local relational index
// serves synchronous rule queries between inputs. It has no database file.
// Only the coordinator holding the PostgreSQL advisory lock may mutate it.
import {DatabaseSync, constants, type StatementSync, type SQLInputValue} from 'node:sqlite'
import schema from './tables.json' with {type:'json'}
export type Cell=string|number|null
export type Row=Record<string,Cell>
export interface RowChange {bucket:string, identity:string, body:Row|null}
export interface Table {
  scoped:boolean
  columns:Record<string,['text'|'real'|'integer',Cell,string]>
  pk:string[]
  auto:boolean
  unique:string[][]
  indices:string[][]
}
export const tables=schema as unknown as Record<string,Table>
export const ident=(s:string)=>{if(!/^[a-zA-Z_]\w*$/.test(s))throw Error('Invalid column');return '"'+s+'"'}
export const prefix=(room:number)=>room===0?'bra_':'bra_s'+room+'_'
const literal=(v:Cell)=>v===null?'NULL':typeof v==='string'?"'"+v.replaceAll("'","''")+"'":String(v)
export function definition(bucket:string):Table{
  const match=/^bra_(?:s([1-9]\d{0,6})_)?([a-z][a-z0-9_]*)$/.exec(bucket)
  const table=match&&Object.hasOwn(tables,match[2]!)?tables[match[2]!]:undefined
  if(!match||!table||match[1]&&!table.scoped)throw Error('Invalid arena table '+bucket.slice(0,80))
  return table
}
const allowedFunctions=new Set('abs avg cast ceil char coalesce concat count date floor glob hex if ifnull instr json_array json_extract length like lower ltrim max min nullif pow rand random replace round rtrim strftime substr substring sum time trim unix_timestamp upper field least greatest group_concat'.split(' '))
export class Projection {
  #db:DatabaseSync
  active=false
  #managed=false
  #known=new Set<string>()
  #pending=new Set<string>()
  #prepared=new Map<string,StatementSync>()
  #lastSequences=new Map<string,number>()
  #now=0
  #random:()=>number=Math.random
  constructor(){
    const db=this.#db=new DatabaseSync(':memory:',{
      allowExtension:false,enableDoubleQuotedStringLiterals:false,
      enableForeignKeyConstraints:true
    })
    db.exec(`PRAGMA temp_store=MEMORY;
      PRAGMA recursive_triggers=ON;
      CREATE TABLE _changes(bucket TEXT, identity TEXT, PRIMARY KEY(bucket,identity)) WITHOUT ROWID;
      CREATE TABLE _state(enabled INTEGER PRIMARY KEY);
      INSERT INTO _state VALUES(0);`)
    db.function('rand',()=>this.#random())
    db.function('unix_timestamp',()=>Math.floor(this.#now/1000))
    db.function('field',{varargs:true},(x,...values)=>values.indexOf(x)+1)
    db.function('least',{varargs:true},(...args)=>Math.min(...args.map(Number)))
    db.function('greatest',{varargs:true},(...args)=>Math.max(...args.map(Number)))
    db.function('if',(v,t,f)=>v?t:f)
    // Only the query adapter enters managed mode. Schema and change-log
    // maintenance run exclusively through the private database handle.
    db.setAuthorizer((action,arg1,arg2,_dbname,trigger)=>{
      if(!this.#managed)return constants.SQLITE_OK
      switch(action){
        case constants.SQLITE_SELECT:return constants.SQLITE_OK
        case constants.SQLITE_READ:
        case constants.SQLITE_INSERT:
        case constants.SQLITE_UPDATE:
        case constants.SQLITE_DELETE:
          if(trigger?.startsWith('track_')&&(arg1==='_state'||arg1==='_changes'))return constants.SQLITE_OK
          return arg1&&this.#known.has(arg1)?constants.SQLITE_OK:constants.SQLITE_DENY
        case constants.SQLITE_FUNCTION:
          return allowedFunctions.has(String(arg2).toLowerCase())?constants.SQLITE_OK:constants.SQLITE_DENY
        default:return constants.SQLITE_DENY
      }
    })
    for(const table of Object.keys(tables))this.ensure(prefix(0)+table)
    db.exec('UPDATE _state SET enabled=1')
  }
  has(bucket:string){return this.#known.has(bucket)}
  ensure(bucket:string){
    if(this.#known.has(bucket))return
    const t=definition(bucket),name=ident(bucket)
    const columns=Object.entries(t.columns).map(([field,[type,value]])=>{
      if(t.auto&&t.pk[0]===field)return ident(field)+' INTEGER PRIMARY KEY AUTOINCREMENT'
      const collate=field==='username'?' COLLATE NOCASE':''
      return ident(field)+' '+type+collate+' DEFAULT '+literal(value)
    })
    if(!t.auto)columns.push('PRIMARY KEY('+t.pk.map(ident).join(',')+')')
    for(const index of t.unique)columns.push('UNIQUE('+index.map(ident).join(',')+')')
    this.#db.exec('CREATE TABLE '+name+'('+columns.join(',')+')')
    for(const [i,index] of t.indices.entries())
      this.#db.exec(`CREATE INDEX "idx_${bucket}_${i}" ON ${name}(${index.map(ident).join(',')})`)
    for(const op of ['INSERT','UPDATE','DELETE']){
      const record=op==='DELETE'?'OLD':'NEW'
      const id=t.pk.map(k=>record+'.'+ident(k)).join(',')
      const unchanged=op==='UPDATE'?' AND ('+Object.keys(t.columns).map(k=>'OLD.'+ident(k)+' IS NOT NEW.'+ident(k)).join(' OR ')+')':''
      this.#db.exec(`CREATE TRIGGER "track_${bucket}_${op}" AFTER ${op} ON ${name}
        WHEN (SELECT enabled FROM _state)=1 ${unchanged}
        BEGIN
          INSERT INTO _changes VALUES('${bucket}',json_array(${id})) ON CONFLICT DO NOTHING;
        END`)
    }
    this.#known.add(bucket)
    if(this.active)this.#pending.add(bucket)
  }
  restore(rows:RowChange[],sequences:Record<string,number>={}){
    if(this.active)throw Error('Cannot restore during a turn')
    const statements=new Map<string,StatementSync>()
    this.#db.exec('BEGIN; UPDATE _state SET enabled=0')
    try{
      for(const {bucket,body} of rows){
        if(!body)continue
        this.ensure(bucket)
        const schema=definition(bucket)
        const keys=Object.keys(schema.columns)
        let stmt=statements.get(bucket)
        if(!stmt){
          stmt=this.#db.prepare('INSERT INTO '+ident(bucket)+'('+keys.map(ident).join(',')+') VALUES('+keys.map(()=>'?').join(',')+')')
          statements.set(bucket,stmt)
        }
        stmt.run(...keys.map(k=>Object.hasOwn(body,k)?body[k]:schema.columns[k][1]))
      }
      for(const [bucket,n] of Object.entries(sequences)){
        this.ensure(bucket)
        if(!definition(bucket).auto||!Number.isSafeInteger(n)||n<0)throw Error('Invalid sequence')
        const {changes}=this.#db.prepare('UPDATE sqlite_sequence SET seq=MAX(seq,?) WHERE name=?').run(n,bucket)
        if(!changes)this.#db.prepare('INSERT INTO sqlite_sequence(name,seq) VALUES(?,?)').run(bucket,n)
      }
      this.#db.exec('UPDATE _state SET enabled=1; COMMIT')
      this.#lastSequences=this.sequences()
    }catch(e){this.#db.exec('ROLLBACK');throw e}
  }
  begin(now=Date.now(),random:()=>number=Math.random){
    if(this.active)throw Error('Concurrent turns must be serialized')
    this.#now=now
    this.#random=random
    this.#db.exec('BEGIN')
    this.active=true
  }
  private sequences(){
    const out=new Map<string,number>()
    for(const {name,seq} of this.#db.prepare('SELECT name,seq FROM sqlite_sequence').iterate())out.set(String(name),Number(seq))
    return out
  }
  changes(){
    if(!this.active)throw Error('No active turn')
    const rows:RowChange[]=[]
    const selects=new Map<string,StatementSync>()
    for(const item of this.#db.prepare('SELECT bucket,identity FROM _changes').iterate()){
      const bucket=String(item.bucket),identity=String(item.identity)
      let stmt=selects.get(bucket)
      if(!stmt){
        stmt=this.#db.prepare('SELECT * FROM '+ident(bucket)+' WHERE '+definition(bucket).pk.map(k=>ident(k)+'=?').join(' AND '))
        selects.set(bucket,stmt)
      }
      const body=stmt.get(...JSON.parse(identity)) as Row|undefined
      rows.push({bucket,identity,body:body??null})
    }
    const current=this.sequences()
    const changed=[...current].some(([name,n])=>n!==this.#lastSequences.get(name))||this.#lastSequences.size!==current.size
    return {rows,sequences:changed?Object.fromEntries(current):undefined}
  }
  finish(commit:boolean){
    if(!this.active)return
    if(commit){
      this.#db.exec('DELETE FROM _changes; COMMIT')
      this.#lastSequences=this.sequences()
    }else{
      this.#db.exec('ROLLBACK')
      if(this.#pending.size){
        this.#prepared.clear()
        for(const k of this.#pending)this.#known.delete(k)
      }
    }
    this.#pending.clear()
    this.active=false
  }
  savepoint(kind:'SAVEPOINT'|'ROLLBACK TO'|'RELEASE'){
    if(!this.active)throw Error('No active transaction')
    this.#db.exec(kind+' game_action')
  }
  reset(bucket:string){
    if(!this.active)throw Error('No active transaction')
    this.ensure(bucket)
    this.#db.exec('DELETE FROM '+ident(bucket))
    if(definition(bucket).auto)this.#db.prepare('DELETE FROM sqlite_sequence WHERE name=?').run(bucket)
  }
  statement(sql:string){
    if(!this.active)throw Error('No active transaction')
    let stmt=this.#prepared.get(sql)
    if(stmt)return stmt
    if(/;|\/\*|--|\0/.test(sql))throw Error('Multiple statements and comments are disabled')
    this.#managed=true
    try{stmt=this.#db.prepare(sql)}
    finally{this.#managed=false}
    if(sql.length<12000){
      if(this.#prepared.size>=512)this.#prepared.delete(this.#prepared.keys().next().value!)
      this.#prepared.set(sql,stmt)
    }
    return stmt
  }
  read(sql:string,...args:SQLInputValue[]):Row[]{
    if(!/^\s*SELECT\b/i.test(sql))throw Error('Expected a read query')
    return this.statement(sql).all(...args) as Row[]
  }
  write(sql:string,...args:SQLInputValue[]){
    if(!/^\s*(INSERT|REPLACE|UPDATE|DELETE)\b/i.test(sql))throw Error('Unsupported write query')
    return this.statement(sql).run(...args)
  }
  close(){this.#db.close()}
}
