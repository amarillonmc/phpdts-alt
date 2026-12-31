// The coordinator already owns the world transaction. Use a smaller
// savepoint for paired writes because some callers recover from a failed
// grant and still commit the rest of the action (notably game entry).
export function paired(view,apply){
  view.savepoint('SAVEPOINT')
  try{
    const success=apply()
    if(!success)view.savepoint('ROLLBACK TO')
    return !!success
  }catch(e){
    view.savepoint('ROLLBACK TO')
    throw e
  }finally{view.savepoint('RELEASE')}
}

function claim(view,sql,params){
  // Constrain the adapter to this one statement. The three pairs at the end
  // are COALESCE defaults and snapshots of the account when mail was opened.
  const shape=/^UPDATE bra_users, bra_messages SET bra_users\.credits=bra_users\.credits\+(\d+),bra_users\.credits2=bra_users\.credits2\+(\d+),bra_messages\.checked=1,bra_messages\.rd=1,bra_users\.nicksrev=\?,bra_users\.achrev=\?,bra_users\.boons=\? WHERE bra_users\.uid=(\d+) AND bra_messages\.mid=(\d+) AND bra_messages\.receiver=bra_users\.username AND bra_messages\.checked=0/
  const m=shape.exec(sql)
  const suffix=['nicksrev','achrev','boons'].map(k=>' AND COALESCE(bra_users.'+k+',?)=?').join('')
  if(!m||sql.slice(m[0].length)!==suffix||params.length!==9)throw Error('Unexpected mail settlement')
  const [points,currency,uid,mid]=m.slice(1).map(Number)
  const [titles,achievements,queue,...checks]=params
  return paired(view,()=>{
    const paid=view.write('UPDATE bra_users SET credits=credits+?,credits2=credits2+?,nicksrev=?,achrev=?,boons=? '+
      'WHERE uid=? AND COALESCE(nicksrev,?)=? AND COALESCE(achrev,?)=? AND COALESCE(boons,?)=? '+
      'AND credits<=? AND credits2<=?',points,currency,titles,achievements,queue,uid,...checks,2147483647-points,8388607-currency)
    if(!paid.changes)return false
    return view.write('UPDATE bra_messages SET checked=1,rd=1 WHERE mid=? AND checked=0 AND receiver=(SELECT username FROM bra_users WHERE uid=?)',mid,uid).changes
  })
}
const boonColumn=/^(?:m?hp|m?sp|att|def|w[pkgcdf]|money|clbpara|m?ss|skillpoint|itm(?:k|e|s|sk|para)?[1-6])$/
function boon(view,sql,params){
  const m=/^UPDATE bra_users, bra_players SET (.+),bra_users\.boons=\? WHERE bra_users\.uid=(\d+) AND bra_players\.pid=(\d+)$/.exec(sql)
  if(!m)throw Error('Unexpected entry blessing settlement')
  let at=0
  const fields=[]
  const changes=m[1].split(',').map(set=>{
    const part=/^bra_players\."(\w+)"=(\?|[0-9]{1,10})$/.exec(set)
    const col=part?.[1]
    if(!col||!boonColumn.test(col))throw Error('Unexpected entry blessing field')
    fields.push(part[2]==='?'?params[at++]:Number(part[2]))
    return '"'+col+'"=?'
  })
  if(params.length!==at+1)throw Error('Missing entry blessing fields')
  const uid=Number(m[2]),pid=Number(m[3])
  return paired(view,()=>{
    const received=view.write('UPDATE bra_players SET '+changes.join(',')+
      ' WHERE pid=? AND type=0 AND name=(SELECT username FROM bra_users WHERE uid=?)',...fields,pid,uid)
    if(!received.changes)return false
    return view.write('UPDATE bra_users SET boons=? WHERE uid=?',params.at(-1),uid).changes
  })
}
function elevator(view,sql,params){
  const m=/^UPDATE bra_users u JOIN bra_elevator_results r ON r\.username=u\.username SET u\.credits2=u\.credits2\+r\.reward\+(\d+),u\.validgames=u\.validgames\+1,u\.wingames=u\.wingames\+([01]), u\.achrev=\?,u\.nicksrev=\?,r\.paid=1 WHERE r\.round_id=\? AND r\.username=\? AND r\.paid=0$/.exec(sql)
  if(!m||params.length!==4)throw Error('Unexpected elevator settlement')
  const [achievements,titles,round,name]=params
  return paired(view,()=>{
    const r=view.read('SELECT reward FROM bra_elevator_results WHERE round_id=? AND username=? AND paid=0',round,name)[0]
    if(!r)return false
    const paid=view.write('UPDATE bra_users SET credits2=credits2+?,validgames=validgames+1,wingames=wingames+?,achrev=?,nicksrev=? WHERE username=?',
      Number(r.reward)+Number(m[1]),Number(m[2]),achievements,titles,name)
    if(!paid.changes)return false
    return view.write('UPDATE bra_elevator_results SET paid=1 WHERE round_id=? AND username=? AND paid=0',round,name).changes
  })
}
// MySQL allowed the original to compare both snapshots and replace two
// players in one UPDATE JOIN. Preserve the compare-and-swap semantics even
// when the second predicate fails: the corpse keeps its complete ledger.
function ledger(view,sql,params){
  const bucket=/^UPDATE (bra_(?:s[1-9]\d{0,6}_)?players) AS corpse /.exec(sql)?.[1]
  const shape='UPDATE '+bucket+' AS corpse INNER JOIN '+bucket+' AS finder ON finder.pid=? '+
    'SET corpse.clbpara=?, finder.clbpara=? WHERE corpse.pid=? AND corpse.hp<=0 AND corpse.state<>63 AND corpse.pls=? '+
    'AND COALESCE(corpse.clbpara,?)=? AND finder.type=0 AND finder.hp>0 AND finder.state<10 AND finder.pls=? '+
    'AND COALESCE(finder.clbpara,?)=?'
  if(!bucket||sql!==shape||params.length!==10)throw Error('Unexpected RAID ledger transfer')
  const [finder,spent,received,owner,where,empty,old,at,blank,previous]=params
  if(where!==at||finder===owner||empty!==''||blank!=='')return false
  return paired(view,()=>{
    const take=view.write('UPDATE '+bucket+' SET clbpara=? WHERE pid=? AND hp<=0 AND state<>63 AND pls=? '+
      'AND COALESCE(clbpara,?)=?',spent,owner,where,empty,old)
    if(take.changes!==1)return false
    const grant=view.write('UPDATE '+bucket+' SET clbpara=? WHERE pid=? AND type=0 AND hp>0 AND state<10 AND pls=? '+
      'AND COALESCE(clbpara,?)=?',received,finder,at,blank,previous)
    return grant.changes===1
  })
}
export function settlement(view,statement,params){
  const sql=statement.replace(/\s+/g,' ')
  if(sql.includes(' AS corpse INNER JOIN '))return ledger(view,sql,params)
  if(sql.startsWith('UPDATE bra_users, bra_messages '))return claim(view,sql,params)
  if(sql.startsWith('UPDATE bra_users, bra_players '))return boon(view,sql,params)
  if(sql.startsWith('UPDATE bra_users u JOIN bra_elevator_results '))return elevator(view,sql,params)
  throw Error('Unknown settlement type')
}
