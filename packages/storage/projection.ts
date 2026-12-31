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
// BUFFALO writes strings into numeric columns with sql_mode=''. Match the
// stored value, including arithmetic in raw UPDATEs, before the next read.
// Primary keys are identities allocated by the new service. Never rewrite
// one to a different identity when the legacy sequence would overflow.
const integerBits:Record<string,number>={tinyint:8,smallint:16,mediumint:24,int:32}
function numericBounds(column:string){
  const m=/^(tinyint|smallint|mediumint|int|decimal)(?:\((\d+)(?:,(\d+))?\))?( unsigned)?$/.exec(column)
  if(!m)throw Error('Unknown numeric column '+column)
  const unsigned=Boolean(m[4])
  if(m[1]==='decimal'){
    const places=Number(m[3]),max=(10**Number(m[2])-1)/10**places
    if(!Number.isFinite(max))throw Error('Invalid fixed point type '+column)
    return {min:unsigned?0:-max,max,places}
  }
  const span=2**(integerBits[m[1]!]!-(unsigned?0:1))
  return {min:unsigned?0:-span,max:span-1,places:0}
}
function normalizeColumns(db:DatabaseSync,t:Table,bucket:string){
  const checks:string[]=[],sets:string[]=[],fields:string[]=[]
  for(const [key,[type,value,column]] of Object.entries(t.columns)){
    if(type==='text'||t.pk.includes(key))continue
    const {min,max,places}=numericBounds(column)
    const field=ident(key),cell='NEW.'+field
    // INTEGER affinity has already handled decimal digit strings. Keep the
    // usual case to comparisons only. Coerce empty or malformed values to
    // their leading numeric part and round halves away from zero.
    fields.push(field)
    const extra=places?cell+' IS NULL OR '+cell+'<>ROUND('+cell+','+places+')':'typeof('+cell+")<>'integer'"
    const check=cell+' NOT BETWEEN '+min+' AND '+max+' OR '+extra
    const convert='MIN('+max+',MAX('+min+',ROUND(IFNULL('+cell+',0),'+places+')))'
    checks.push(value===null?cell+' IS NOT NULL AND ('+check+')':check)
    sets.push(field+'='+(value===null?'CASE WHEN '+cell+' IS NULL THEN NULL ELSE '+convert+' END':convert))
  }
  if(!sets.length)return
  for(const op of ['INSERT','UPDATE']){
    const when=op==="UPDATE"?"UPDATE OF "+fields.join(","):op
    db.exec(`CREATE TRIGGER "numeric_${bucket}_${op}" AFTER ${when} ON ${ident(bucket)}
      WHEN ${checks.join(' OR ')}
      BEGIN
        UPDATE ${ident(bucket)} SET ${sets.join(',')} WHERE rowid=NEW.rowid;
      END`)
  }
}
export class Projection {
  #db:DatabaseSync
  active=false
  #managed=false
  #known=new Set<string>()
  #pending=new Set<string>()
  #prepared=new Map<string,StatementSync>()
  #snapshots=new Map<string,{stmt:StatementSync,keys:string[]}>()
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
          if(trigger?.startsWith('numeric_')&&arg2==='typeof')return constants.SQLITE_OK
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
    // BUFFALO's affected_rows() counts changed rows. SQLite normally also
    // counts matches that keep all values unchanged. Ignore those before the
    // write so a second sweep cannot clear the same corpses twice. Compare
    // stored bytes even if an account lookup uses a case-insensitive index.
    const same=Object.keys(t.columns).map(k=>'OLD.'+ident(k)+' COLLATE BINARY IS NEW.'+ident(k)).join(' AND ')
    this.#db.exec(`CREATE TRIGGER "skip_${bucket}_unchanged" BEFORE UPDATE ON ${name}
      WHEN ${same}
      BEGIN SELECT RAISE(IGNORE); END`)
    for(const op of ['INSERT','UPDATE','DELETE']){
      const record=op==='DELETE'?'OLD':'NEW'
      const id=t.pk.map(k=>record+'.'+ident(k)).join(',')
      this.#db.exec(`CREATE TRIGGER "track_${bucket}_${op}" AFTER ${op} ON ${name}
        WHEN (SELECT enabled FROM _state)=1
        BEGIN
          INSERT INTO _changes VALUES('${bucket}',json_array(${id})) ON CONFLICT DO NOTHING;
        END`)
    }
    // If an identity changes, the durable transaction must remove its old
    // value as well as insert the new row. Reusing the old key later in this
    // turn is safe because the snapshot reads the final contents of both.
    const pk=t.pk.map(ident)
    this.#db.exec(`CREATE TRIGGER "track_${bucket}_key" BEFORE UPDATE OF ${pk.join(',')} ON ${name}
      WHEN (SELECT enabled FROM _state)=1 AND (${pk.map(k=>'OLD.'+k+' COLLATE BINARY IS NOT NEW.'+k).join(' OR ')})
      BEGIN
        INSERT INTO _changes VALUES('${bucket}',json_array(${pk.map(k=>'OLD.'+k).join(',')})) ON CONFLICT DO NOTHING;
      END`)
    normalizeColumns(this.#db,t,bucket)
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
  // A turn may generate thousands of ground items. Fetch the final rows in
  // a single indexed query per affected table. A missing row is a deletion.
  // Read only identities from _changes, never scan a whole arena on a turn.
  private snapshot(bucket:string){
    let reader=this.#snapshots.get(bucket)
    if(reader)return reader
    const t=definition(bucket)
    const by=t.pk.map((key,i)=>{
      const value="json_extract(d.identity,'$["+i+"]')",column='t.'+ident(key)
      // Keep the indexed lookup and then disambiguate a case-only key
      // change. The old identity must be removed from PostgreSQL.
      return column+'='+value+(key==='username'?' AND '+column+' COLLATE BINARY='+value:'')
    }).join(' AND ')
    const stmt=this.#db.prepare('SELECT d.identity,t.rowid,t.* FROM _changes d LEFT JOIN '+ident(bucket)+
      ' t ON '+by+' WHERE d.bucket=? ORDER BY d.identity')
    stmt.setReturnArrays(true)
    reader={stmt,keys:Object.keys(t.columns)}
    this.#snapshots.set(bucket,reader)
    return reader
  }
  changes(){
    if(!this.active)throw Error('No active turn')
    const rows:RowChange[]=[]
    for(const entry of this.#db.prepare('SELECT DISTINCT bucket FROM _changes ORDER BY bucket').iterate()){
      const bucket=String(entry.bucket)
      const {stmt,keys}=this.snapshot(bucket)
      // node:sqlite returns arrays after setReturnArrays, with identity and
      // rowid before the fields in projection schema order.
      for(const row of stmt.iterate(bucket) as unknown as Iterable<Cell[]>){
        const body:Row|null=row[1]===null?null:Object.create(null)
        if(body)for(let i=0;i<keys.length;i++)body[keys[i]!]=row[i+2]!
        rows.push({bucket,identity:String(row[0]),body})
      }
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
        this.#snapshots.clear()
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
