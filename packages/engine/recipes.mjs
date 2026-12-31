import * as R from './values.mjs'
const columns=['iid','creator','class','stf0','stf1','stf2','stf3','stf4','itm','itmk','itme','itms','itmsk']
// An existing backpack and an older recipe can hold a previous spelling
// of the same submitted product. Rejoin using its numeric identity in the
// current transaction. A newly approved homonym has a different identity.
export function currentProduct(c,value){
  const key=/⟬r(\d{1,15})⟭$/u.exec(value)?.[1]
  if(!key)return value
  const map=c.approvedNames??=names(c.options.db.view.read('SELECT iid,itm FROM bra_approved_recipes'))
  return map.get(key)??value
}
const names=rows=>new Map(rows.map(row=>[String(row.iid),row.itm+'⟬r'+row.iid+'⟭']))
export function ingredientField(c,value){
  const name=R.str(value)
  const handle=recipeLink(name)
  // Reopening an existing recipe must keep its precise ingredient even
  // if another item has since received the same display name.
  return handle.startsWith('@x')?c.f.htmlspecialchars(name,3):handle
}
export function ingredientOption(c,value){
  const caption=c.f.htmlspecialchars(R.str(value),3)
  const handle=recipeLink(value)
  return handle.startsWith('@i')?handle+'" label="'+caption:caption
}
export function submittedOptions(c){
  const rows=c.options.db.view.read("SELECT iid,itm FROM bra_approved_recipes WHERE class<>'hidden' ORDER BY iid")
  return rows.map(({iid,itm})=>'<option value="@r'+R.int(iid)+'" label="'+c.f.htmlspecialchars(itm,3)+'"></option>').join('')
}
export function approvedFormulas(c,$){
  const view=c.options.db.view
  const queue=view.read('SELECT * FROM bra_approved_recipes ORDER BY iid')
  c.approvedNames=names(queue)
  $.vn_mixinfo=R.list(queue.map(row=>{
    const stuff=[]
    for(let i=0;i<5;i++)if(row['stf'+i])stuff.push(currentProduct(c,row['stf'+i]))
    return R.from({
      class:row.class,name:row.creator,stuff,
      result:[row.itm+'⟬r'+row.iid+'⟭',row.itmk,row.itme,row.itms,row.itmsk]
    })
  }))
  return 1
}
export function approveFormula(view,row){
  const id=R.int(row.iid)
  if(id<=0||!view.read('SELECT iid FROM bra_vnmixitem WHERE iid=?',id).length)throw Error('Missing recipe')
  const values=columns.map(k=>k==='iid'||k==='itme'?R.int(row[k]):R.str(row[k]))
  view.write('INSERT INTO bra_approved_recipes ('+columns.join(',')+') VALUES ('+columns.map(()=>'?').join(',')+')',...values)
}

// Crafting links contain only stable ASCII handles. The actual field remains
// in the room. In particular, user-created names never enter inline script.
export function recipeLink(name){
  const value=R.str(name)
  const id=/^⟦(i\d{5})⟧$/u.exec(value)?.[1]??/⟬(r\d{1,15})⟭$/u.exec(value)?.[1]
  return id?'@'+id:'@x'+Buffer.from(value).toString('base64url')
}
export function recipeTarget(c,handle){
  if(typeof handle!=='string')return ''
  const id=/^@(i\d{5})$/.exec(handle)?.[1]
  if(id)return c.objects.data.has(id)?'⟦'+id+'⟧':''
  // Only serve names that belong to a current public recipe. Retired
  // submissions and forged compound handles must not echo any input.
  if(!/^@(?:r\d{1,15}|x[A-Za-z0-9_-]{1,2048})$/.test(handle))return ''
  for(const entry of R.vals(c.f.get_mixinfo())){
    if(entry.class==='hidden')continue
    for(const name of [entry.result?.[0],...R.vals(entry.stuff)]){
      if(name&&recipeLink(name)===handle)return name
    }
  }
  return ''
}
