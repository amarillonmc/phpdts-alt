// Adapter for the static rule modules. Quoted values become bound arguments.
// Only the in-memory game model accepts rule queries. PostgreSQL, credentials,
// replay frames and session tokens are not addressable from this adapter.
import * as R from './values.mjs'
import {definition,tables,ident} from '../storage/projection.ts'
import {settlement} from './settlements.mjs'
import {addslashes} from './strings.mjs'
export const playerFields=Object.keys(tables.players.columns)
export function playerStructure(kind=0){
  return kind?R.from(Object.fromEntries(Object.entries(tables.players.columns).map(([k,v])=>[k,v[2]]))):R.list(playerFields)
}
class Rows {
  constructor(rows){this.rows=rows;this.at=0}
}
function normalize(value,col){
  if(value==null&&col[1]===null)return null
  if(col[0]==='text')return R.isArray(value)?JSON.stringify(R.plain(value)):R.str(value)
  if(value==null||value==='')return 0
  // The original array writers convert values to strings before storage.
  // Let the projection apply the column's signed range and rounding once.
  return Number.isSafeInteger(value)?value:R.str(value)
}
function asRecord(row){
  if(!row)return false
  const out=R.record()
  for(const [k,v] of Object.entries(row))R.put(out,k,v==null?null:String(v))
  return out
}
function unescapeSQL(s,q){
  return s.replace(/\\[\s\S]|''|""/g,part=>{
    if(part[0]!=='\\')return part[0]===q?q:part
    return ({n:'\n',r:'\r',t:'\t',b:'\b',0:'\0',Z:'\x1a'})[part[1]]??part[1]
  })
}
function parsed(source){
  // Handle X'..' JSON fields as UTF-8. Bare SQL tokens are limited by the
  // projection's authorizer and are never forwarded to PostgreSQL.
  const params=[]
  let sql=source.trim().replace(/;$/,'').replace(/(?:[xX]'[\da-fA-F]*'|'(?:''|\\.|[^'\\])*'|"(?:""|\\.|[^"\\])*"|`[\w]+`)/gs,s=>{
    if(s[0]==='`')return ident(s.slice(1,-1))
    params.push(s[0].toLowerCase()==='x'?Buffer.from(s.slice(2,-1),'hex').toString('utf8'):unescapeSQL(s.slice(1,-1),s[0]))
    return '?'
  })
  if(sql.includes("'")||sql.includes(';')||sql.includes('\0'))throw Error('Malformed rule query')
  sql=sql.replace(/\bINSERT IGNORE INTO\b/gi,'INSERT OR IGNORE INTO')
    .replaceAll('&&',' AND ').replaceAll('||',' OR ')
    .replace(/\bBINARY\s+(?=\w)/gi,'').replace(/\s+FOR UPDATE\s*$/i,'')
    .replace(/\bNOW\(\)/gi,'unix_timestamp()')
    .replace(/\bLIMIT\s+(\d+)\s*,\s*(\d+)/gi,'LIMIT $2 OFFSET $1')
  const capped=/^((?:DELETE\s+FROM|UPDATE)\s+("?\w+"?)(?:\s+SET\s+.*?)?)\s+WHERE\s+(.+)\s+LIMIT\s+(\d+|\?)$/is.exec(sql)
  if(capped)sql=capped[1]+' WHERE rowid IN (SELECT rowid FROM '+capped[2]+' WHERE '+capped[3]+' LIMIT '+capped[4]+')'
  return {sql,params}
}
function tableFields(bucket){
  const t=definition(bucket)
  return Object.entries(t.columns).map(([field,[type,value,original]])=>({
    Field:field,Type:original,Null:value==null?'YES':'NO',Key:t.pk.includes(field)?'PRI':'',
    Default:value,Extra:t.auto&&t.pk.includes(field)?'auto_increment':''
  }))
}
export class RuleDatabase {
  constructor(view,options={}){
    this.view=view
    this.count=0
    this.aff=0
    this.inserted=0
    this.lastError=null
    this.options=options
    this.nested=false
    this.con=this
  }
  connect(){return true}
  select_db(){return true}
  close(){return true}
  escape_string(s){return addslashes(s)}
  real_escape_string(s){return addslashes(s)}
  affected_rows(){return this.aff}
  insert_id(){return this.inserted}
  errno(){return this.lastError?1:0}
  error(){return this.lastError?'Rule query failed':''}
  // Restrict the two PvE scans before expanding SQL rows into game records.
  // Read uncommitted changes too. Identical scores use the first map row.
  mapMaterial(prefix,material){
    const table=R.str(prefix)+'mapitem'
    const name=R.str(material.itm)
    const kind=R.bool(material.itmk)?R.str(material.itmk):null
    const sql='SELECT * FROM '+ident(table)+" WHERE itms<>'0' AND itm=?"+(kind===null?'':' AND itmk=?')+' ORDER BY iid'
    const params=kind===null?[name]:[name,kind]
    this.count++
    this.lastError=null
    this.aff=0
    this.options.trace?.(sql,params)
    return new Rows(this.view.read(sql,...params))
  }
  fetch_array(result,type=1){
    const row=result?.rows?.[result.at++]
    if(!row)return false
    const a=asRecord(row)
    if(type!==1)for(const [i,v] of R.vals(a).entries())R.put(a,i,v)
    return a
  }
  fetch_row(result){
    const r=this.fetch_array(result)
    return r?R.list(R.vals(r)):false
  }
  result(result,i){if(!result?.rows)return false;result.at=R.int(i);return this.fetch_row(result)?.[0]??false}
  data_seek(result,i){if(!result?.rows)return false;result.at=R.int(i);return result.at<result.rows.length}
  num_rows(result){return result?.rows?.length??0}
  num_fields(result){return Object.keys(result?.rows?.[0]??{}).length}
  free_result(result){if(result?.rows)result.rows=[];return true}
  next_result(){return false}
  more_results(){return false}
  store_result(){return false}
  #table(name){
    if(!this.view.has(name))this.view.ensure(name)
    return definition(name)
  }
  queries(s){
    // Reset directives originate only in the bundled bootstrap, no statement
    // splitting or DDL is permitted from arbitrary request strings.
    const directives=R.str(s).matchAll(/\b(?:DROP\s+TABLE(?:\s+IF EXISTS)?|RESET)\s+`?(bra_\w+)/gi)
    for(const [,bucket] of directives){
      if(!definition(bucket).scoped)throw Error('Cannot reset an account table')
      this.view.reset(bucket)
    }
    return true
  }
  // A list of contracts is only a hint. Test a successful candidate
  // against the current room without reloading equipment or timed skills.
  mercenaryPosition(prefix,id){
    if(!/^bra_(s[1-9]\d{0,6}_)?$/.test(prefix))throw Error('Invalid mercenary scope')
    const table=prefix+'players'
    this.#table(table)
    const sql='SELECT hp,pls,pgroup,horizon FROM '+ident(table)+' WHERE pid=? AND type=25'
    const pid=R.int(id)
    this.count++
    this.options.trace?.(sql,[pid])
    return this.view.read(sql,pid)[0]
  }
  locate(prefix,bucket,input,actorType=0){
    if(!['players','mapitem','maptrap'].includes(bucket)||!/^bra_(s[1-9]\d{0,6}_)?$/.test(prefix))throw Error('Invalid console scope')
    const table=prefix+bucket
    this.#table(table)
    const actors=bucket==='players'
    const column=actors?'name':'itm'
    const clause=actors?'type=? AND hp>0 AND ':''
    const params=actors?[R.int(actorType)]:[]
    let key=R.str(input)
    if(this.options.locate&&(!actors||params[0]!==0)){
      // Only offer the resolver distinct names from this category in this
      // room. Numeric actor type 0 is a player and keeps literal nicknames.
      const names=this.view.read('SELECT DISTINCT '+column+' AS label FROM '+ident(table)+' WHERE '+clause+column+"<>''",...params)
      key=this.options.locate(names.map(r=>String(r.label)),key)
    }
    if(!key)return new Rows([])
    return new Rows(this.view.read('SELECT * FROM '+ident(table)+' WHERE '+clause+column+'=?',...params,key))
  }
  query(source,type=''){
    this.count++
    this.lastError=null
    this.aff=0
    let sql='',params=[]
    try{
      ;({sql,params}=parsed(R.str(source)))
      this.options.trace?.(sql,params)
      if(!sql)return false
      let m
      const ledger=/^UPDATE (bra_(?:s[1-9]\d{0,6}_)?players) AS corpse INNER JOIN /.exec(sql)
      if(ledger)this.#table(ledger[1])
      if(ledger||/^UPDATE bra_users(?:,| u JOIN )/i.test(sql)){
        this.aff=settlement(this.view,sql,params)?2:0
        return true
      }
      if(/^(?:LOCK TABLES|UNLOCK TABLES)\b/i.test(sql))return true
      if(/^(?:START TRANSACTION|BEGIN)$/i.test(sql)){
        if(!this.nested)this.view.savepoint('SAVEPOINT')
        this.nested=true
        return true
      }
      if(/^(?:COMMIT|ROLLBACK)$/i.test(sql)){
        if(this.nested){if(/^ROLLBACK/i.test(sql))this.view.savepoint('ROLLBACK TO');this.view.savepoint('RELEASE')}
        this.nested=false
        return true
      }
      if((m=/^(?:SHOW COLUMNS FROM|DESCRIBE|DESC|SHOW FIELDS FROM)\s+"?(\w+)"?(?:\s+(?:LIKE\s+)?("?[\w?]+"?))?/i.exec(sql))){
        const field=params[0]??m[2]?.replaceAll('"','')
        return new Rows(tableFields(m[1]).filter(x=>!field||x.Field===field))
      }
      if((m=/^SHOW (?:KEYS|INDEX) FROM\s+"?(\w+)/i.exec(sql)))return new Rows(definition(m[1]).pk.map((name,i)=>({Key_name:'PRIMARY',Column_name:name,Seq_in_index:i+1})))
      if(/^(?:SHOW TABLES LIKE|SELECT TABLE_NAME FROM information_schema\.TABLES)/i.test(sql)){
        const bucket=params.at(-1)
        return new Rows(this.view.has(bucket)?[{TABLE_NAME:bucket}]:[])
      }
      if((m=/^CREATE TABLE(?: IF NOT EXISTS)?\s+"?(\w+)/i.exec(sql))){this.#table(m[1]);return true}
      if((m=/^(?:DROP TABLE(?: IF EXISTS)?|TRUNCATE(?: TABLE)?)\s+"?(\w+)/i.exec(sql))){
        if(!definition(m[1]).scoped)throw Error('Cannot reset global data')
        this.view.reset(m[1])
        return true
      }
      if(/^(?:ALTER|CREATE|GRANT|ATTACH|COPY|SET|WITH)\b/i.test(sql))throw Error('Schema is managed at installation')
      for(const token of sql.matchAll(/\b(?:FROM|UPDATE|JOIN|INTO)\s+"?(bra_\w+)/ig))this.#table(token[1])
      if(/^SELECT\b/i.test(sql)){
        const rows=this.view.read(sql,...params)
        this.aff=rows.length
        return new Rows(rows)
      }
      // An omitted numeric value was stored as 0 by the arena schema.
      if((m=/^UPDATE\s+"?(bra_\w+)"?\s+SET\s+/i.exec(sql))){
        const t=definition(m[1])
        let p=0
        for(const x of sql.matchAll(/(?:"?(\w+)"?\s*=\s*)?\?/g)){
          if(x[1]&&t.columns[x[1]]&&t.columns[x[1]][0]!=='text'&&params[p]==='')params[p]=0
          p++
        }
      }
      if(params.length>3000){
        const header=/^INSERT\s+INTO\s+"?bra_\w+"?\s*\([^)]+\)\s+VALUES\s+/i.exec(sql)?.[0]
        if(!header)throw Error('Oversized query')
        const tuples=sql.slice(header.length).split(/\)\s*,\s*\(/)
        let at=0
        for(let i=0;i<tuples.length;i+=160){
          let part=tuples.slice(i,i+160).join('),(')
          if(i)part='('+part
          if(i+160<tuples.length)part+=')'
          const n=part.split('?').length-1
          const res=this.view.write(header+part,...params.slice(at,at+n))
          at+=n
          this.aff+=Number(res.changes)
          if(!i)this.inserted=Number(res.lastInsertRowid)-Number(res.changes)+1
        }
        if(at!==params.length)throw Error('Incomplete bulk insert')
        return true
      }
      const result=this.view.write(sql,...params)
      this.aff=Number(result.changes)
      if(/^(INSERT|REPLACE)\b/i.test(sql))this.inserted=Number(result.lastInsertRowid)
      return true
    }catch(error){
      this.lastError=error
      this.options.onError?.(error,sql)
      if(R.str(type).toUpperCase()==='SILENT'&&!this.options.strict)return false
      throw new Error('Rule data operation failed: '+error.message+' ['+sql.slice(0,200)+']',{cause:error})
    }
  }
  array_insert(bucket,data,update=0,keycol=''){
    const schema=this.#table(bucket)
    const input=R.vals(data)
    const rows=R.isArray(input[0])?input:[data]
    this.aff=0
    let last='',startId
    for(const row of rows){
      if(!R.size(row))continue
      const cols=R.keys(row).filter(k=>!(schema.auto&&schema.pk[0]===k&&!R.int(row[k])))
      if(!cols.length)continue
      for(const k of cols)if(!Object.hasOwn(schema.columns,k))throw Error('Unknown field '+bucket+'.'+k)
      const binds=cols.map(k=>normalize(row[k],schema.columns[k]))
      const fields=cols.map(ident).join(',')
      let sql='INSERT INTO '+ident(bucket)+'('+fields+') VALUES('+cols.map(()=>'?').join(',')+')'
      if(update){
        const edits=cols.filter(k=>k!==keycol&&!schema.pk.includes(k)).map(k=>ident(k)+'=excluded.'+ident(k))
        sql+=' ON CONFLICT DO '+(edits.length?'UPDATE SET '+edits.join(','):'NOTHING')
      }
      const result=this.view.write(sql,...binds)
      this.count++
      this.aff+=Number(result.changes)
      startId??=Number(result.lastInsertRowid)
      last=sql
    }
    this.inserted=startId??0
    return last
  }
  array_update(bucket,data,where,old=null){
    return this.#update(bucket,data,parsed(R.str(where)),old)
  }
  #update(bucket,data,filter,old=null){
    const t=this.#table(bucket)
    const cols=R.keys(data).filter(k=>!old||R.at(old,k)==null||!R.eq(old[k],data[k],true))
    if(!cols.length){this.aff=0;return ''}
    for(const k of cols)if(!Object.hasOwn(t.columns,k))throw Error('Unknown field '+bucket+'.'+k)
    const values=cols.map(k=>normalize(data[k],t.columns[k]))
    const sql='UPDATE '+ident(bucket)+' SET '+cols.map(k=>ident(k)+'=?').join(',')+' WHERE '+filter.sql
    const result=this.view.write(sql,...values,...filter.params)
    this.count++
    this.aff=Number(result.changes)
    return sql
  }
  multi_update(bucket,rows,by,extra=''){
    if(extra)throw Error('Unsupported compound update')
    // The filter is already native SQL. Never send a quoted column
    // through the legacy literal reader, where "username" is a value.
    const table=this.#table(bucket)
    if(!Object.hasOwn(table.columns,by))throw Error('Unknown batch key '+bucket+'.'+by)
    const filter=ident(by)+'=?'
    let changes=0,sql=''
    for(const row of R.vals(rows)){
      if(!Object.hasOwn(row,by))throw Error('Missing batch key '+bucket+'.'+by)
      sql=this.#update(bucket,row,{sql:filter,params:[normalize(row[by],table.columns[by])]})
      changes+=this.aff
    }
    this.aff=changes
    return sql
  }
}
