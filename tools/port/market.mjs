// Preserve the original category loop and exclusions, SKU order and bulk
// purchase rules. Only replace the contents of the resulting rows.
import {unbindHint} from './messages.mjs'
const define=(name,body)=>'import {'+name+'} from "../../../engine/market.mjs"\n'+body
export function marketText(file,code){
  if(file==='gamedata/templates/1_sp_shop.tpl.php'){
    const lines=code.split('\n')
    const start=lines.findIndex(l=>l.includes('$.raid_cagedbird_shop ='))
    const loop=lines.findIndex(l=>l.includes('$.sid, "%", 2'))
    const end=lines.findIndex(l=>l.includes("';postCmd")&&l.includes('disabled=true')&&l.trim().length<115)
    if(start<0||loop<start||end<loop||!lines[loop-1].includes('$.raid_cagedbird_shop'))throw Error('Missing shop departments')
    lines.splice(loop,end-loop+1,'        c.emit(department($.sid,$.scmt));')
    for(const [code,id] of [[30,'011912'],[19,'017085']]){
      const i=lines.findIndex(l=>l.includes('⟪'+id+'⟫'))
      if(i<0||!lines[i].includes("value='shop"+code+"'"))throw Error('Missing special market '+code)
      lines[i]='      c.emit(department('+code+',"⟪'+id+'⟫"));'
    }
    const finish=lines.findIndex(l=>l.trim()==='return 1;')
    lines.splice(finish,0,'  c.emit("</div>");')
    lines.splice(start,0,'  c.emit(\'<div class="store-departments">\');')
    return define('department',lines.join('\n'))
  }
  if(file==='gamedata/templates/1_shop.tpl.php'){
    const lines=code.split('\n')
    const start=lines.findIndex(l=>l.includes('shoprow'))
    const end=lines.findIndex(l=>l.includes('</div>\\n</div>\\t'))
    if(start<0||end<=start||!lines[start-1].includes('$.buynumflag')||!lines[start].includes('⟪007735⟫'))throw Error('Missing stock row')
    const original=lines.splice(start,end-start+1,'        c.emit(stockRow($.idata,$.buynumflag,"⟪007735⟫"));')
    unbindHint(original.join('\n').replace('⟪007735⟫',''))
    return define('stockRow',lines.join('\n'))
  }
  return code
}
