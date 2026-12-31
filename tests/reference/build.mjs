import {portrait} from '../../packages/protocol/portrait.ts'
import {encodeLook,decodeLook} from '../../packages/protocol/appearance.ts'
import {Arena} from '../../packages/engine/game.mjs'
import {Projection} from '../../packages/storage/projection.ts'
import {from,plain} from '../../packages/engine/values.mjs'
import {bytes} from '../../packages/engine/bytes.mjs'
import {inflateSync} from 'node:zlib'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {performance} from 'node:perf_hooks'
import assert from 'node:assert/strict'
const sum=b=>createHash('sha256').update(b).digest('hex')
function pixels(png){
  assert.equal(png.toString('ascii',1,4),'PNG')
  const width=png.readUInt32BE(16),height=png.readUInt32BE(20)
  assert.equal(png.readUInt16BE(24),0x0802)
  const data=[]
  for(let at=8;at<png.length;){
    const len=png.readUInt32BE(at)
    if(png.toString('ascii',at+4,at+8)==='IDAT')data.push(png.subarray(at+8,at+8+len))
    at+=len+12
  }
  const pix=inflateSync(Buffer.concat(data))
  assert.equal(pix.length,(width*3+1)*height)
  for(let y=0;y<height;y++)assert.equal(pix[y*(width*3+1)],0)
  return {width,height,pix}
}
function assertSame(a,b,subject){
  if(sum(a)===sum(b))return
  let i=0
  while(a[i]===b[i]&&i<a.length)i++
  throw Error(subject+' first difference at '+i+' '+a.subarray(i-6,i+36).toString('hex')+' vs '+b.subarray(i-6,i+36).toString('hex'))
}
export function renderFixture(log=()=>{}){
  const arena=new Arena({settings:{startmode:0}})
  const view=new Projection()
  view.begin()
  try{
    arena.init(view)
    const c=arena.request(view,{page:'index',seed:123})
    c.include('include/build/catalog.php',c.globals,true)
    c.include('include/build/selfy.php',c.globals,true)
    c.include('include/build/city_render.php',c.globals,true)
    const codes=c.f.build_config()
    assert.equal(codes.selfy_url,'')
    assert.equal(codes.selfy_token,'')
    const keys=Object.keys(c.include('gamedata/build_assets/manifest.php',Object.create(null)))
    const buildings=keys.filter(k=>!/^(prop|wonder)_/.test(k))
    const wonders=keys.filter(k=>/^wonder_/.test(k))
    const cities=[]
    let cursor=0
    for(let n=3;n<=7;n++){
      cities.push({grid_size:n,buildings:[]})
      const lots=Array.from({length:n*n},(_,j)=>{
        const sprite=buildings[cursor++%buildings.length]
        return {row:Math.floor(j/n),col:j%n,level:1+(j%4),type:sprite.split('_')[0],sprite,w:1,h:1}
      })
      cities.push({grid_size:n,buildings:lots})
    }
    for(const [i,sprite] of wonders.entries()){
      const dim=i%2+2
      cities.push({grid_size:7,buildings:[
        {row:1,col:1,w:dim,h:dim,sprite,level:4,type:'wonder'},
        {row:5,col:3,w:1,h:1,sprite:'shop_3a',level:3,type:'shop'},
        {row:2,col:6,w:1,h:1,sprite:'park_4',level:4,type:'park'},
        {row:null,col:null,sprite:'core_1',level:1}
      ]})
    }
    const avatars=[{hair:1001,face:2010,top:3123,bottom:4005,shoe:5521},
      {hair:1002,face:2001,top:3001,bottom:4001,shoe:5001,coat:69,hat:311,accef:76,accen:6,acceh:1,back:581,motion:0}]
    for(const color of ['W','R','Y','G','B'])avatars.push(plain(c.f.build_selfy_local_random_items(color,'SSR')))
    for(let n=1;n<=30;n++){
      avatars.push({hair:100+n,face:303+n,top:117+n,bottom:400+n,shoe:50+n,hat:60+n,coat:92+n,accef:n,accen:n,acceh:n,back:n,motion:n})
    }
    const swatches=Object.fromEntries(['hair_palettes','eye_colors','cloth_palettes'].map(k=>[k,plain(arena.library.table('BUFFALO/build/selfy',k))]))
    // The historic fixture always replaces the last two characters by AA.
    // AA is already the actual end of some valid outfits, so prove that case
    // using unmodified PHP, the game codec and the browser-side studio codec.
    const sharing=Array.from({length:1024},(_,i)=>{
      const items={hair:1001+i,face:2010,top:3123,bottom:4005,shoe:5521,hat:60,back:581}
      const code=encodeLook(items)
      const broken=code.slice(0,-2)+(code.endsWith('AA')?'QA':'AA')
      return {items,code,broken}
    })
    const input=JSON.stringify({cities,avatars,sharing})
    const t=performance.now()
    const php=spawnSync(process.env.DTS_PHP||process.env.PHP||'php',['-d','short_open_tag=1','-d','allow_url_fopen=0','tests/reference/build.php'],{input,encoding:'utf8',maxBuffer:48*1024*1024})
    assert.equal(php.status,0,php.error?.message||php.stderr.slice(0,400))
    const ref=JSON.parse(php.stdout)
    const dtPhp=performance.now()-t
    let unchanged=0
    for(const [i,{items,code,broken}] of sharing.entries()){
      assert.equal(ref.sharing[i].code,code)
      assert.deepEqual(ref.sharing[i].items,items)
      assert.equal(ref.sharing[i].rejected,true)
      assert.equal(c.f.build_selfy_encode(from(items)),code)
      assert.deepEqual({...plain(c.f.build_selfy_decode(code))},items)
      assert.deepEqual(decodeLook(code),items)
      assert.notEqual(code,broken)
      assert.throws(()=>c.f.build_selfy_decode(broken),error=>error.name==='InvalidArgumentException')
      assert.throws(()=>decodeLook(broken))
      if(code.endsWith('AA'))unchanged++
    }
    assert.ok(unchanged>0)
    log({codes:sharing.length,unchangedWithOriginalFixture:unchanged,invalidRejected:sharing.length})
    let x=0
    const renderStart=performance.now()
    for(const [i,state] of cities.entries()){
      const baseline=pixels(Buffer.from(ref.cities[i],'base64'))
      const actual=pixels(bytes(c.f.build_render_city_png(from(state),0,false)))
      assert.equal(actual.width,baseline.width)
      assert.equal(actual.height,baseline.height)
      assertSame(actual.pix,baseline.pix,'city '+i)
      x+=actual.width*actual.height
    }
    log({cities:cities.length,regular:buildings.length,wonders:wonders.length,pixels:x,php:Math.round(dtPhp),node:Math.round(performance.now()-renderStart)})
    for(const [i,items] of avatars.entries()){
      const code=c.f.build_selfy_encode(from(items))
      assert.equal(code,ref.avatars[i].code)
      assert.equal(encodeLook(items),code)
      assert.deepEqual(decodeLook(code),{...items})
      assert.equal(c.f.build_selfy_studio_url(code),'/studio/#look='+code)
      assertSame(Buffer.from(portrait(items,swatches)),Buffer.from(ref.avatars[i].svg),'local studio '+i)
      const roundTrip=plain(c.f.build_selfy_decode(code))
      for(const [key,val] of Object.entries(items))assert.equal(roundTrip[key],val)
      const svg=c.f.build_selfy_fallback_svg(from(items),code)
      assertSame(Buffer.from(svg),Buffer.from(ref.avatars[i].svg),'appearance '+i)
      const res=arena.request(view,{page:'build_avatar',get:{code}})
      assert.equal(res.status,200)
      assert.match(res.headers.get('content-type'),/^image\/svg\+xml/)
      assertSame(Buffer.from(res.output),Buffer.from(svg),'avatar endpoint '+i)
    }
    for(const url of ['', 'https://workshop.example']){
      c.globals.build_selfy_url=''
      c.globals.build_selfy_public_url=url
      c.f.build_config(true)
      const code=ref.avatars[0].code
      assert.equal(c.f.build_selfy_studio_url(code),url?url+'/#look='+code:'')
    }
    const bad=arena.request(view,{page:'build_avatar',get:{code:'bad'}})
    assert.equal(bad.status,400)
    log({avatars:avatars.length,invalid:bad.status})
    return {cities:cities.length,pixels:x,avatars:avatars.length,sharing:sharing.length,unchanged}
  }finally{view.finish(false);view.close()}
}
