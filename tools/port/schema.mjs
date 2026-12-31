// Import table layouts for the transient, transaction-scoped game model. Only
// column types, defaults and keys are retained. The backing store is PostgreSQL.
import {read} from './files.mjs'
import fs from 'node:fs'
const tables={}
function splitFields(source){
  let depth=0,p=0,fields=[],quote=''
  for(let i=0;i<source.length;i++){
    const c=source[i]
    if(quote){if(c===quote&&source[i-1]!=='\\')quote='';continue}
    if("'\"`".includes(c))quote=c
    else if(c==='(')depth++
    else if(c===')')depth--
    else if(c===','&&!depth){fields.push(source.slice(p,i).trim());p=i+1}
  }
  return [...fields,source.slice(p).trim()].filter(Boolean)
}
for(const [file,scoped] of [
  ['install/bra.sql',false],['gamedata/sql/vnworld.sql',false],
  ['gamedata/sql/reset.sql',true],['gamedata/sql/players.sql',true],['gamedata/sql/shopitem.sql',true],
  ['include/fcg/account.php',false],['include/fcg/social.php',false],
  ['gamedata/ruleset/ELEVATOR/include/elevator.world.php',false]
]){
  const sql=read(file).replace(/\{\$g?tablepre\}/g,'bra_').replace(/^\s*--.*$/gm,'').replaceAll('`','')
  for(const [,name,body] of sql.matchAll(/CREATE TABLE (?:IF NOT EXISTS )?bra_(\w+)\s*\(([\s\S]*?)\)\s*(?:TYPE|ENGINE)\s*=/gi)){
    const table={scoped:scoped||name==='elevator_floor',columns:{},pk:[],auto:false,unique:[],indices:[]}
    tables[name]=table
    for(const row of splitFields(body)){
      let key=/^(PRIMARY KEY|UNIQUE KEY|KEY|INDEX)(?:\s+\w+)?\s*\(([^)]+)\)/i.exec(row)
      if(key){
        let cols=key[2].split(',').map(k=>k.trim())
        if(key[1]==='PRIMARY KEY'||(name==='winners'&&key[1]==='UNIQUE KEY'))table.pk=cols
        else if(key[1]==='UNIQUE KEY')table.unique.push(cols)
        else table.indices.push(cols)
        continue
      }
      const m=/^(\w+)\s+([A-Za-z]+)(?:\s*(\([^)]*\)))?(.*)$/s.exec(row)
      if(!m)throw Error(name+' '+row)
      const [,id,kind,args='',rest]=m
      const type=kind.toLowerCase()
      const rawDefault=/\bDEFAULT\s+(?:'([^']*)'|(\S+))/i.exec(rest)
      const def=rawDefault?.[1]??rawDefault?.[2]
      const numeric=/(int|numeric|decimal|double|float)$/.test(type)
      const nullable=/\bNULL\b/i.test(rest)&&!/\bNOT NULL/i.test(rest)
      if(/auto_increment/i.test(rest))table.auto=true
      if(/primary key/i.test(rest))table.pk=[id]
      const dataType=numeric?type.endsWith('int')?'integer':'real':'text'
      const value=nullable&&(!def||def==='NULL')?null:numeric?Number(def||0):def??''
      const unsigned=numeric&&/\bunsigned\b/i.test(rest)
      table.columns[id]=[dataType,value,type+args+(unsigned?' unsigned':'')]
    }
    for(const ks of [table.pk,...table.unique,...table.indices])if(!ks.length||ks.some(k=>!Object.hasOwn(table.columns,k)))throw Error('Missing key for '+name+' '+ks)
  }
}
// Empty translations inherit the original, versioned label from the rules.
tables.shop_items.columns.locales=['text','{}','text']
tables.game.columns.gruleset=['text','','varchar(50)']
// Room numbers and start seconds can be reused after a disband.
tables.game.columns.roominstance=['text','','varchar(32)']
// The public last words and their combat result share an ID within a room.
// Zero means that there is no public clue for that news entry.
tables.newsinfo.columns.deathcid=['integer',0,'int unsigned']
for(const name of ['talentdata','fcgdata'])tables.users.columns[name]=['text',null,'mediumtext']
// ELEVATOR starts location IDs at 10,000. Archive the same value as in
// the live room even where an old winner field was only a tinyint.
for(const t of Object.values(tables))if(t.columns.pls)t.columns.pls[2]='int unsigned'
for(const [name,columns] of Object.entries({
  players:[['pls','pgroup','hp'],['type','hp'],['name','type']],mapitem:[['pls'],['itm']],maptrap:[['pls']],
  log:[['toid','prcsd']],newsinfo:[['time']],chat:[['time']],users:[['roomid','uid']]
})){
  const t=tables[name]
  for(const index of columns)if(index.every(k=>Object.hasOwn(t.columns,k))&&!t.indices.some(keys=>String(keys)===String(index)))t.indices.push(index)
}
// Approved community recipes retain the submission ID and the original
// material order. They are committed together with the moderation decision.
tables.approved_recipes={...tables.vnmixitem,auto:false}
console.log(Object.entries(tables).map(([k,t])=>k+':'+Object.keys(t.columns).length+' '+t.pk+(t.auto?'*':'')).join(' | '))
fs.mkdirSync('packages/storage',{recursive:true})
fs.writeFileSync('packages/storage/tables.json',JSON.stringify(tables,null,2).replace(/\[\n        (".*?"),\n        (.*?),\n        (".*?")\n      \]/g,'[$1, $2, $3]')+'\n')
