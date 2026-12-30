import {randomBytes} from 'node:crypto'
import {json,Notice} from './contracts.ts'
import {Office,batch,marks,plainText} from './office.ts'
import {from,plain,at} from '../../packages/engine/values.mjs'
import type {Context} from '../../packages/engine/game.mjs'
import type {Row} from '../../packages/storage/projection.ts'
import {prefix} from '../../packages/storage/projection.ts'

const sortFields=new Set(['uid','username','ip','groupid','credits','credits2','validgames','wingames','lastgame','roomid'])
function accounts(o:Office){
  const search=plainText(o.text('q'),100),sort=o.text('sort')
  const order=sortFields.has(sort)?sort:'uid'
  const dir=o.text('dir')==='asc'?' ASC':' DESC'
  const scope=o.text('scope')
  const criteria=[scope==='staff'?'groupid>1':scope==='suspended'?'groupid=0':scope==='inactive'?'lastgame=0 AND groupid=1':'1']
  const params:string[]=[]
  if(search){
    criteria.push('(instr(lower(username),lower(?))>0 OR instr(ip,?)>0 OR CAST(uid AS TEXT)=?)')
    params.push(search,search,search)
  }
  const rows=o.view.read('SELECT uid,username,groupid,roomid,ip,credits,credits2,validgames,wingames,lastgame,nick,nicksrev FROM bra_users WHERE '+
    criteria.join(' AND ')+' ORDER BY '+order+dir+',uid DESC LIMIT 51 OFFSET ?',...params,o.offset)
  return json({next:rows.length>50,rows:rows.slice(0,50)})
}
function loadRewards(c:Context){
  c.include('include/activation.func.php',c.globals,true)
}
function rewards(o:Office){
  if(o.writing)throw new Notice('method',405)
  return json(o.rules(c=>{
    loadRewards(c)
    const source=plain(c.f.account_reward_catalog!(),true) as Record<string,Record<string,Record<string,unknown>>>
    const achievements=Object.entries(source.achievements??{}).map(([id,a])=>({id,name:a.name,level:a.lvl}))
    return {titles:source.titles,achievements,stats:plain(c.f.account_boon_stats!()),perks:plain(c.f.account_boon_perks!())}
  }))
}
function codes(o:Office){
  if(!o.writing){
    const rows=o.view.read(`SELECT c.id,c.code,c.bound_uid,c.per_account_once,c.limited,c.enabled,c.title,c.content,c.enclosure,c.created_at,
      u.username AS bound_name,(SELECT COUNT(*) FROM bra_activation_uses r WHERE r.code_id=c.id) AS used_count
      FROM bra_activation_codes c LEFT JOIN bra_users u ON u.uid=c.bound_uid ORDER BY c.id DESC LIMIT 51 OFFSET ?`,o.offset)
    return json({rows:rows.slice(0,50),next:rows.length>50,seed:randomBytes(32).toString('hex')})
  }
  if(o.action==='disable'){
    const id=o.integer('id',1)
    if(!o.view.write('UPDATE bra_activation_codes SET enabled=0 WHERE id=?',id).changes)throw new Notice('missing',404)
    o.audit('codes.disable',{id})
    return json({ok:true})
  }
  if(o.action!=='generate')throw new Notice('invalid')
  const generated=o.rules(c=>{
    loadRewards(c)
    return plain(c.f.activation_generate!(from(o.fields))) as string[]
  })
  o.audit('codes.generate',{count:generated.length,custom:!!o.text('custom_code')})
  return json({codes:generated})
}
function send(o:Office,rows:Row[]){
  o.rules(c=>{
    loadRewards(c)
    c.include('include/messages.func.php',c.globals,true)
    const mail=c.f.account_reward_mail_text!(o.text('stitle'),o.text('scontent'))
    const rewards=c.f.account_reward_encode!(c.f.account_reward_from_form!(from(o.fields)))
    for(const row of rows)c.f.message_create!(row.username,at(mail,0),at(mail,1),rewards)
  })
}
function title(o:Office,rows:Row[]){
  const id=o.integer('title',1)
  return o.rules(c=>{
    const handler=o.action==='grant'?c.f.titles_get_new!:c.f.titles_delete!
    if(!at(c.globals.titles_list,id))throw new Notice('invalid')
    let changes=0
    for(const row of rows){
      const data=from(row)
      if(!handler(data,id))continue
      const updated=String(at(data,'nicksrev'))
      if(!JSON.parse(updated)?.nicks)throw new Notice('invalid')
      const reset=o.action==='revoke'&&Number(row.nick)===id
      o.view.write('UPDATE bra_users SET nicksrev=?,nick=? WHERE uid=?',updated,reset?'0':String(row.nick),Number(row.uid))
      changes++
    }
    return changes
  })
}
function change(o:Office){
  const ids=batch(o.fields.ids)
  const rows=o.view.read('SELECT uid,username,groupid,roomid,lastgame,nick,nicksrev FROM bra_users WHERE uid IN ('+marks(ids)+')',...ids)
  if(rows.length!==ids.length)throw new Notice('conflict',409)
  const action=o.action
  if(action==='mail'){
    send(o,rows)
    o.audit('accounts.mail',{ids})
    return json({count:ids.length})
  }
  if(rows.some(r=>Number(r.groupid)>=o.rank||r.username===o.world.settings.founder||Number(r.uid)===o.user.uid))throw new Notice('forbidden',403)
  if(action==='grant'||action==='revoke'){
    const count=title(o,rows)
    o.audit('accounts.'+action,{ids,title:o.integer('title',1),count})
    return json({count})
  }
  const where=' WHERE uid IN ('+marks(ids)+')'
  if(action==='delete'||action==='purge'){
    if(action==='purge'&&rows.some(r=>Number(r.lastgame)!==0||r.groupid!==1))throw new Notice('conflict',409)
    for(const row of rows){
      if(Number(row.roomid))throw new Notice('conflict',409)
      const table=prefix(0)+'players'
      if(o.view.has(table)&&o.view.read('SELECT pid FROM '+table+' WHERE type=0 AND name=? AND hp>0',String(row.username)).length)
        throw new Notice('conflict',409)
      for(const folder of ['messages','del_messages'])o.view.write('DELETE FROM bra_'+folder+' WHERE receiver=?',String(row.username))
    }
    o.view.write('DELETE FROM bra_users'+where,...ids)
    o.turn.onCommit(async db=>{
      await db.deleteFrom('buffalo.sessions').where('uid','in',ids).execute()
      await db.deleteFrom('buffalo.receipts').where('uid','in',ids).execute()
      await db.deleteFrom('buffalo.recording').where('uid','in',ids).execute()
      await db.deleteFrom('buffalo.replays').where('uid','in',ids).execute()
      // Retired handles remain reserved so a new registrant cannot inherit
      // name-bound community submissions or old match affiliations.
      await db.updateTable('buffalo.credentials').set({locked:true,verifier:''}).where('uid','in',ids).execute()
    })
    o.audit('accounts.'+action,{ids})
  }else{
    let group=0
    if(action==='role'){
      o.permit(9)
      group=o.integer('group',1,o.rank-1)
    }else if(action==='restore'){
      if(rows.some(r=>Number(r.groupid)!==0))throw new Notice('conflict',409)
      group=1
    }else if(action!=='suspend')throw new Notice('invalid')
    o.view.write('UPDATE bra_users SET groupid=?'+where,group,...ids)
    o.turn.onCommit(async db=>{
      await db.updateTable('buffalo.credentials').set({locked:group===0}).where('uid','in',ids).execute()
      await db.deleteFrom('buffalo.sessions').where('uid','in',ids).execute()
    })
    o.audit('accounts.'+action,{ids,group})
  }
  return json({count:ids.length})
}
export async function managePeople(o:Office){
  o.permit(6)
  switch(o.req.page){
    case 'v1/admin/accounts':return o.writing?change(o):accounts(o)
    case 'v1/admin/rewards':return rewards(o)
    case 'v1/admin/codes':return codes(o)
    default:throw new Notice('missing',404)
  }
}
