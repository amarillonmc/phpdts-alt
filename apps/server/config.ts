import fs from 'node:fs'
import path from 'node:path'
import {z} from 'zod'
import type pg from 'pg'
const database=z.object({
  host:z.string().min(1),port:z.number().int().min(1).max(65535).default(5432),
  database:z.string().min(1),user:z.string().min(1),password:z.string().min(1),
  ssl:z.boolean().default(false)
})
const config=z.object({
  port:z.number().int().min(1).max(65535).default(3300),
  listen:z.string().default('127.0.0.1'),
  publicOrigin:z.string().optional(),
  trustProxy:z.array(z.string()).default([]),
  database,
  founder:z.string().min(1),
  secret:z.string().min(40),
  registration:z.boolean().default(true),
  sessionDays:z.number().int().min(1).max(365).default(30),
  maxPending:z.number().int().min(8).max(4096).default(256),
  logLevel:z.enum(['fatal','error','warn','info','debug']).default('info'),
  bots:z.boolean().default(true),
  maintenance:z.boolean().default(false)
}).strict()
export type Settings=z.infer<typeof config>&{root:string}
export function configPath(root=process.cwd()){
  return path.resolve(root,process.env.BUFFALO_CONFIG||'private/site.json')
}
export function parseSettings(root:string,input:unknown):Settings{
  const c=config.parse(input)
  if(c.publicOrigin){
    const url=new URL(c.publicOrigin)
    if(!/^https?:$/.test(url.protocol)||url.origin!==c.publicOrigin.replace(/\/$/,''))throw Error('Use an HTTP(S) origin with no path')
    c.publicOrigin=url.origin
  }
  return {...c,root:path.resolve(root)}
}
export function readSettings(root=process.cwd()):Settings{
  const file=configPath(root)
  if(!fs.existsSync(file))throw Error('Missing private/site.json. Run the server setup first.')
  let result:Settings
  try{result=parseSettings(root,JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')))}
  catch(e){
    const msg=e instanceof z.ZodError?e.issues.map(i=>i.path.join('.')+' '+i.code).join(', '):'Invalid JSON or origin'
    throw Error('Review private/site.json. '+msg)
  }
  return result
}
export function databaseOptions(settings:Settings):pg.PoolConfig{return {...settings.database}}
