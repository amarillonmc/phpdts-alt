import type {World} from './world.ts'
import type {Turn} from '../../packages/storage/postgres.ts'
import {json,Notice,type Caller,type Request,type Response} from './contracts.ts'
import {from,plain} from '../../packages/engine/values.mjs'
import {Office,plainText} from './office.ts'
import {managePeople} from './people.ts'
import {manageMatch} from './match.ts'
import {manageShop} from './shop.ts'
import {readJson,jsonStringify} from '../../packages/engine/codecs.mjs'
import {digest} from './identity.ts'

function atLeast(o:Office){
  return {
    actor:o.user.username,rank:o.rank,
    counts:o.view.read('SELECT (SELECT COUNT(*) FROM bra_users) AS accounts,(SELECT COUNT(*) FROM bra_game) AS rooms,(SELECT COUNT(*) FROM bra_vncreation WHERE status=0) AS pending')[0],
    time:Date.now(),offset:o.world.arena.settings.utcOffsetMinutes,
    rooms:o.view.read('SELECT groomid,gamestate,gamenum,groomownid,groomnums,gruleset,starttime,areatime,weather,hack,validnum,alivenum,deathnum FROM bra_game ORDER BY groomid')
  }
}
async function files(o:Office):Promise<Response>{
  o.permit(6)
  const data=o.world.content
  const file=o.text('file')
  if(!o.writing){
    if(!file)return json({files:data.files(o.rank)})
    const revision=o.integer('version',0,Number.MAX_SAFE_INTEGER,0)
    if(revision)return json(await data.earlier(file,revision,o.rank))
    const resource=data.read(file,o.rank)
    // Keep tokens intact in the editor. Display the local caption beside each
    // raw object reference, independently of the text that will be saved.
    const labels:Record<string,string>=Object.create(null)
    if(resource.file.endsWith('.csv')){
      for(const token of resource.body.match(/⟦[a-z]\d{5}⟧|⟪\d{6}⟫/g)??[]){
        if(!labels[token])labels[token]=o.world.catalog.render(token,o.req.language)
      }
    }
    return json({...resource,labels,history:await data.history(file,o.rank)})
  }
  if(o.action==='reload'){
    o.permit(7)
    data.reload(o.turn,o.user.uid)
    return {...json({ok:true}),reload:true}
  }
  if(o.action!=='save'||!file||typeof o.fields.body!=='string')throw new Notice('invalid')
  const result=data.stage(o.turn,o.user.uid,o.rank,o.world.catalog,{file,body:o.text('body')},o.text('revision'))
  return {...json(result),reload:true}
}
function submissions(o:Office){
  o.permit(5)
  const rules='rules/BUFFALO/vncreation_1.json'
  const source=o.world.content.read(rules,7)
  const cfg=JSON.parse(source.body)
  if(!o.writing){
    const kind=o.text('kind')==='item'?'item':'npc'
    const status=o.integer('status',0,2,0)
    const rows=o.view.read('SELECT * FROM bra_vncreation WHERE kind=? AND status=? ORDER BY id DESC LIMIT 21 OFFSET ?',kind,status,o.offset)
    const result=o.rules(c=>{
      c.include('include/vnworld/vncreation.func.php',c.globals,true)
      const config=c.f.vncreation_config!()
      const info=plain(config,true) as Record<string,unknown>
      return {enabled:!!info.enabled,count:info.npc_count,version:source.revision,
        next:rows.length>20,rows:rows.slice(0,20).map(row=>{
          const content=JSON.parse(String(row.content))
          return {id:row.id,creator:row.creator,uid:row.uid,status:row.status,spent:row.spent,note:row.note,updated:row.updated,
            content,stamp:c.f.vncreation_stamp!(from(row)),summary:plain(c.f.vncreation_describe!(kind,from(content),config))}
        })}
    })
    return json(result)
  }
  if(o.action==='quota'){
    const count=o.integer('count',0,100)
    if(!cfg.vncreation_cfg.enabled)throw new Notice('invalid')
    const ordered=readJson(source.body)
    ordered.vncreation_npc_count=count
    // A reviewer may change this one integer, never arbitrary rule data.
    o.world.content.stage(o.turn,o.user.uid,7,o.world.catalog,{file:rules,body:jsonStringify(ordered,448)+'\n'},o.text('revision'))
    o.audit('creations.quota',{count})
    return {...json({count}),reload:true}
  }
  if(o.action!=='review')throw new Notice('invalid')
  const id=o.integer('id',1),status=o.integer('status',0,2)
  const note=plainText(o.text('note'),255)
  o.rules(c=>{
    c.include('include/vnworld/vncreation.func.php',c.globals,true)
    const row=c.f.vncreation_get!(id)
    const stamp=c.f.vncreation_stamp!(row)
    if(!row||stamp!==o.text('stamp'))throw new Notice('conflict',409)
    c.f.vncreation_review!(c.globals.udata,id,status,note,stamp)
  })
  o.audit('creations.review',{id,status})
  return json({ok:true})
}
const recipeStamp=(row:unknown)=>digest(JSON.stringify(row))
function recipes(o:Office){
  o.permit(5)
  const table=o.text('source')==='approved'?'approved_recipes':'vnmixitem'
  if(!o.writing){
    const rows=o.view.read('SELECT * FROM bra_'+table+' ORDER BY iid DESC LIMIT 51 OFFSET ?',o.offset)
    return json({next:rows.length>50,rows:rows.slice(0,50).map(r=>({...r,stamp:recipeStamp(r)}))})
  }
  const id=o.integer('id',1)
  const row=o.view.read('SELECT * FROM bra_'+table+' WHERE iid=?',id)[0]
  if(!row||recipeStamp(row)!==o.text('stamp'))throw new Notice('conflict',409)
  if(o.action==='withdraw'&&table==='approved_recipes'){
    o.view.write('INSERT INTO bra_vnmixitem SELECT * FROM bra_approved_recipes WHERE iid=?',id)
    o.view.write('UPDATE bra_vnmixitem SET istatus=0 WHERE iid=?',id)
    o.view.write('DELETE FROM bra_approved_recipes WHERE iid=?',id)
  }else if(o.action==='approve'&&table==='vnmixitem'){
    o.rules(c=>{
      c.include('include/vnworld/vnmix.func.php',c.globals,true)
      const recipe=from(row)
      // Use the same result and ingredient validation as the submission form.
      const error=c.f.check_post_queue_vmix!(recipe,1)
      if(error)throw new Notice('invalid')
      c.f.writeover_vn_mixilst!(recipe)
    })
    o.view.write('DELETE FROM bra_vnmixitem WHERE iid=?',id)
  }else if(o.action==='reject'&&table==='vnmixitem'){
    o.view.write('UPDATE bra_vnmixitem SET istatus=2 WHERE iid=?',id)
  }else throw new Notice('invalid')
  o.audit('recipes.'+o.action,{id})
  o.turn.afterCommit(()=>o.world.clearCache())
  return json({ok:true})
}
export class Admin{
  readonly world:World
  constructor(world:World){this.world=world}
  async handle(req:Request,turn:Turn,user:Caller):Promise<Response>{
    const o=new Office(this.world,req,turn,user)
    o.permit(2)
    try{
      switch(req.page){
        case 'admin':
        case 'v1/admin':
          if(o.writing)throw new Notice('method',405)
          return json(atLeast(o))
        case 'v1/admin/files':return await files(o)
        case 'v1/admin/shop':return manageShop(o)
        case 'v1/admin/creations':return submissions(o)
        case 'v1/admin/recipes':return recipes(o)
        case 'v1/admin/audit':{
          o.permit(7)
          if(o.writing)throw new Notice('method',405)
          const items=await this.world.store.db.selectFrom('buffalo.audit').selectAll().orderBy('id','desc').offset(o.offset).limit(51).execute()
          return json({next:items.length>50,rows:items.slice(0,50)})
        }
        case 'v1/admin/cache':
          o.permit(4)
          if(!o.writing)throw new Notice('method',405)
          o.audit('cache.clear')
          turn.afterCommit(()=>this.world.clearCache())
          return {...json({ok:true}),reload:true}
        case 'v1/admin/accounts':
        case 'v1/admin/rewards':
        case 'v1/admin/codes':return await managePeople(o)
        case 'v1/admin/round':
        case 'v1/admin/actors':
        case 'v1/admin/rooms':return manageMatch(o)
        default:throw new Notice('missing',404)
      }
    }catch(error){
      if(error instanceof Error&&error.name==='InvalidArgumentException')throw new Notice('invalid')
      throw error
    }
  }
}
