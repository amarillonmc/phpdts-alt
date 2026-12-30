// Render a BUILD city directly from the supplied run-length encoded sprites.
// Use byte buffers throughout. Text codecs would corrupt isolated RGB bytes.
import {deflateSync,crc32} from 'node:zlib'
import {text} from './bytes.mjs'
import {keys,vals,int,round} from './values.mjs'
function chunk(tag,body){
  const b=Buffer.alloc(body.length+12)
  b.writeUInt32BE(body.length)
  b.write(tag,4,'ascii')
  body.copy(b,8)
  b.writeUInt32BE(crc32(b.subarray(4,b.length-4)),b.length-4)
  return b
}
export function encodeRGB(width,height,scanlines){
  const header=Buffer.alloc(13)
  header.writeUInt32BE(width);header.writeUInt32BE(height,4)
  header[8]=8;header[9]=2
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',deflateSync(scanlines,{level:6})),chunk('IEND',Buffer.alloc(0))])
}
export function cityImage(state,metrics,tiles,pack){
  const {width:w,height:h,half_w:hw,half_h:hh,grid_size:n,cells,origin_x:x0,origin_y:y0}=metrics
  if(n<3||n>7||w>1024||h>1024)throw Error('Invalid city grid')
  const stride=w*3+1
  const pixels=Buffer.alloc(h*stride)
  const span=(y,start,end,color)=>{
    start=Math.max(start,0);end=Math.min(end,w-1)
    if(y<0||y>=h||start>end)return
    let at=y*stride+start*3+1
    for(let i=start;i<=end;i++){
      pixels[at++]=color>>>16;pixels[at++]=color>>>8;pixels[at++]=color
    }
  }
  const diamond=(cx,cy,a,b,tint)=>{
    for(let dy=-b;dy<=b;dy++){
      const d=Math.floor(a*(1-Math.abs(dy)/Math.max(1,b)))
      span(cy+dy,cx-d,cx+d,tint)
    }
  }
  function draw(key,left,top,align=true){
    const t=tiles[key]
    if(!t||!pack)return
    if(align)left-=int(t.ax)
    top-=int(t.ay)
    let p=int(t.off),end=Math.min(p+int(t.len),pack.length)
    while(p+7<=end){
      const py=top+pack.readUInt16BE(p),px=left+pack.readUInt16BE(p+2)
      const count=pack.readUInt16BE(p+4),step=pack[p+6]===1?3:4
      p+=7
      const next=p+count*step
      if(next>end)throw Error('Truncated tile data')
      if(py>=0&&py<h&&px+count>0&&px<w){
        const start=Math.max(0,-px),stop=Math.min(count,w-px)
        let to=py*stride+(px+start)*3+1
        if(step===3)pack.copy(pixels,to,p+3*start,p+3*stop)
        else for(let j=start;j<stop;j++){
          const addr=p+4*j,alpha=pack[addr+3]
          for(let k=0;k<3;k++){
            pixels[to]=Math.trunc((pack[addr+k]*alpha+pixels[to]*(255-alpha))/255)
            to++
          }
        }
      }
      p=next
    }
  }
  for(let y=0;y<h;y++){
    const t=y/(h-1),k=t<.28?t/.28:(t-.28)/.72
    const rgb=t<.28?[32+34*k,44+46*k,66+48*k]:[98-22*k,116-24*k,96-20*k]
    span(y,0,w-1,(rgb[0]<<16)|(rgb[1]<<8)|int(rgb[2]))
  }
  const road=0x444954,pavement=0x9a9ea6,wall=0x7c7f87,paved=0xb2b5bc
  diamond(x0,y0+n*hh,n*hw+16,n*hh+8,pavement)
  diamond(x0,y0+n*hh,n*hw+10,n*hh+5,road)
  if(n>=5){
    const first=cells['0,'+(n-1)],last=cells[(n-1)+','+(n-1)],steps=n*6
    for(let s=-2;s<=steps+2;s++){
      const x=round(first.cx+(last.cx-first.cx)*(s/steps)+42),y=round(first.cy+(last.cy-first.cy)*(s/steps)+21)
      diamond(x-3,y-2,24,12,wall);diamond(x,y,22,11,s%3===0?0x5292b8:0x3c789e)
    }
  }
  if(n>=6)for(let c=0;c<n;c++){
    const {cx,cy}=cells['0,'+c]
    diamond(cx-28,cy-16,30,14,0x5d7558)
    span(cy-10,cx-38,cx-8,wall)
  }
  const used=new Set(),front=new Map()
  for(const b of vals(state.buildings)){
    if(b.row==null||b.col==null)continue
    const r=int(b.row),c=int(b.col),bw=int(b.w??1),bh=int(b.h??1)
    if(bw<1||bh<1||bw>n||bh>n)continue
    for(let i=0;i<bh;i++)for(let j=0;j<bw;j++)used.add((r+i)+','+(c+j))
    front.set((r+bh-1)+','+(c+bw-1),b)
  }
  for(const k of keys(cells)){
    const {cx,cy,r,c,water}=cells[k]
    diamond(cx,cy,hw,hh,road)
    if((r+c)%2===0)span(cy-hh+3,cx-3,cx+3,0xe6e8ec)
    diamond(cx,cy,hw-6,hh-3,pavement)
    diamond(cx,cy,hw-9,hh-5,used.has(k)?paved:water?0x729c8c:0x78966e)
  }
  for(let depth=0;depth<=2*(n-1);depth++)for(let r=0;r<n;r++){
    const c=depth-r
    if(c<0||c>=n)continue
    const k=r+','+c,cell=cells[k],{cx,cy}=cell
    if(!used.has(k)){
      const style=(r*7+c*13+n)%5
      if(style<=1)draw('prop_tree2',cx-8,cy+2)
      else if(style===2)draw('prop_cherry',cx+6,cy+3)
      draw('prop_lamp',cx-hw+10,cy,false)
    }else if(front.has(k)){
      const b=front.get(k),top=cells[b.row+','+b.col]
      if(!top)continue
      const center=int((cx+top.cx)/2),level=int(b.level??1)
      if(b.w>1||b.h>1)diamond(center,int((top.top_y+cell.bot_y)/2),int(b.w)*hw-6,int(b.h)*hh-3,paved)
      draw(b.sprite??'shop_1a',center,cell.bot_y-6)
      draw('prop_lamp',cell.left_x+9,cy+2,false)
      if(level>=2)draw(depth%2===0?'prop_car1':'prop_car2',cell.right_x-16,cy+8)
      if(level>=3)draw(b.type==='edu'||b.type==='park'?'prop_cherry':'prop_tree2',cell.left_x+18,cy-4)
    }
  }
  return encodeRGB(w,h,pixels)
}
export function renderCity(c,state,uid=0,write=true){
  c.cityTiles??=c.include('gamedata/build_assets/manifest.php',Object.create(null))
  const bytes=c.resources.read('gamedata/build_assets/tiles.pack.php')
  const metric=c.f.build_city_layout_metrics(state.grid_size??3)
  const png=cityImage(state,metric,c.cityTiles,bytes)
  if(write&&uid>0)c.writes.set('gamedata/city_cache/city_'+int(uid)+'.png',png)
  return text(png)
}
