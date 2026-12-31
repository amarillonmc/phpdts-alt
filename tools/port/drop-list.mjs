// Leave the BUFFALO per-row classification, inventory source and cache key
// intact. Compact the repeated markup and group rows before the first write.
export function dropList(file,code){
  if(file==='itemhelp.php'){
    const add='R.modify(R.slot($, "itemhelpinfo"), ".", '
    const start=code.indexOf('$.itemhelpinfo = "')
    const stop=code.indexOf('";\n',start)
    const raw=JSON.parse(code.slice(start+'$.itemhelpinfo = '.length,stop+1))
    const labels=Array.from(raw.matchAll(/<span>([^<>]+)<\/span>/g),m=>m[1])
    if(labels.length!==6)throw Error('Missing drop headers')
    const replace=add+'"</table></div><br>\\n");'
    const row=add+'("<tr><td'
    if(!code.includes(replace)||!code.includes(row))throw Error('Missing drop table')
    code=code.slice(0,start)+'const drops=new DropTable('+JSON.stringify(labels)+');\n    $.itemhelpinfo = "";'+code.slice(stop+2)
    code=code.replace(row,add+'drops.row($));\n        '+add+'("<td')
      .replace(replace,'$.itemhelpinfo = drops.finish($.itemhelpinfo);')
      .replaceAll(String.raw`<td class=\"b3\" height=20px><span>`,'<td>')
      .replaceAll(String.raw`<td class=\"b3\"><span>`,'<td>')
      .replaceAll(String.raw`</span></td>\n`,'</td>')
      .replaceAll(String.raw`</span></td></tr>\n`,'</td></tr>')
    return 'import {DropTable} from "../engine/drop-list.mjs"\n'+code
  }
  if(file==='gamedata/templates/1_itemhelpmain.tpl.php'){
    const begin=code.indexOf('  c.emit(')
    const end=code.lastIndexOf('  c.include(c.f.template("footer")')
    if(begin<0||end<=begin)throw Error('Missing drop-table page')
    code=code.slice(0,begin)+'  dropGuide(c,$);\n'+code.slice(end)
    return 'import {dropGuide} from "../../../engine/drop-list.mjs"\n'+code
  }
  return code
}
