import * as R from './values.mjs'
import {jsonStringify} from './codecs.mjs'
import {paired} from './settlements.mjs'
import {event} from './events.mjs'

// Single-player matches omit the name list. A live player (or a mirror)
// whose username is "You" is still a named third-person subject.
export function cardLine(c,m,side,key,fields={}){
  return R.int(side)===0&&m.names?.[side]==null?event(key+'Self',fields):
    event(key,{actor:c.f.fcg_side_name(m,side),...fields})
}

// Worlds start empty. A live catalogue belongs to its operators and does
// not need old MySQL schema upgrades or display-name based replacements.
export function initializeMarket(view,library){
  if(view.read('SELECT 1 FROM bra_shop_items LIMIT 1').length)return
  const rows=library.table('BUFFALO/base/fcg_shop','fcg_shop_seed')
  for(const entry of R.vals(rows)){
    const [id,category,name,description,price,type,payload,daily,total]=R.vals(entry)
    view.write('INSERT INTO bra_shop_items(item_id,category,name,description,price_credits2,reward_type,reward_payload,daily_limit,total_limit,sort_order) VALUES(?,?,?,?,?,?,?,?,?,?)',
      id,category,name,description,price,type,jsonStringify(payload,320),daily,total,id)
  }
}

// Shared by the game and the persistence regression suite.
export function cardAccounts(view,getContext,language='zh-Hans'){
  return {
    fcg_catalog:(all=false)=>{
      const rows=view.read('SELECT * FROM bra_shop_items'+(R.bool(all)?'':' WHERE enabled=1')+' ORDER BY sort_order,item_id')
      const out=R.record()
      for(const entry of rows){
        const {locales,...item}=entry
        const text=JSON.parse(locales||'{}')[language]
        if(text?.name!=null)item.name=text.name
        if(text?.description!=null)item.description=text.description
        R.put(out,item.item_id,R.from(Object.fromEntries(Object.entries(item).map(([k,v])=>[k,R.str(v)]))))
      }
      return out
    },
    fcg_account_save:(old,user,data,evolution=null,now=0)=>{
      const id=R.int(old.uid),debit=R.int(old.credits2)-R.int(user.credits2)
      const current=view.read('SELECT fcgdata,nicksrev,credits2 FROM bra_users WHERE uid=?',id)[0]
      if(!current||R.str(current.fcgdata)!==R.str(old.fcgdata)||current.credits2<debit)return false
      const title=R.str(old.nicksrev)!==R.str(user.nicksrev)
      if(title&&R.str(current.nicksrev)!==R.str(old.nicksrev))return false
      const c=getContext()
      const blob=c.f.fcg_json(data)
      return paired(view,()=>{
        if(evolution!=null){
          const updated=view.write('UPDATE bra_fcg_mirrors SET data=?,updated=? WHERE uid=0 AND data=?',c.f.fcg_json(evolution.state),R.int(now),R.str(evolution.raw))
          if(!updated.changes)return false
        }
        return view.write('UPDATE bra_users SET fcgdata=?,credits2=credits2-?,nicksrev=? WHERE uid=?',blob,debit,title?R.str(user.nicksrev):current.nicksrev,id).changes===1
      })
    },
  }
}
