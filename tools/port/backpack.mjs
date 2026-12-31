// Use the original slot, durability and encumbrance rules. Make the spill
// contingent on a valid discard and bind it to the owner passed to itemdrop.
export function backpack(file,code){
  if(file==='include/game/itemmain.func.php'){
    const lines=code.split('\n')
    const start=lines.findIndex(l=>l.includes('$.dflag = true;'))-1
    const end=lines.findIndex(l=>l.includes('c.f.drop_itembag();'))+3
    if(start<0||!lines[start].includes('$.itmsk, "^"')||end<=start||!lines[end].includes('$.itmk, "XX"'))throw Error('Missing bag drop')
    const drop=lines.splice(start,end-start)
    const target=lines.findIndex((l,i)=>i>=start&&l.includes('R.eq($.itm, "⟦i02068⟧")'))
    const include=drop.find(l=>l.includes('/itembag.func.php'))
    if(!include||target<start||!lines.slice(start,target).some(l=>l.includes('⟪022665⟫')))throw Error('Missing discard guard')
    lines.splice(target,0,'      if (R.str($.itmsk).includes("^") && !anotherPack($.data,$.itmn)) {',
      '        '+include.trim(),'        c.f.drop_itembag(R.slot($,"data"));','      }')
    return 'import {anotherPack} from "../../../engine/backpack.mjs"\n'+lines.join('\n')
  }
  if(file==='include/game/itembag.func.php'){
    const start=code.indexOf('c.declare("drop_itembag"')
    const end=code.indexOf('c.declare("replace_itembag"',start)
    if(start<0||end<=start)throw Error('Missing bag contents')
    const body=code.slice(start,end)
      .replace('R.bindArgs(R.scope(), _args, [])','R.bindArgs(R.scope(), _args, ["owner"], [0])')
      .replace(/R\.slot\(c\.globals, "(itembag|itmnum|itmnumlimit|pls)"\)/g,'R.slot($.owner ?? c.globals, "$1")')
      .replace(/^ +\$\.db\.query\(\("INSERT INTO .+mapitem .+;$/m,`        const meta = R.isArray($.itmpara) ? c.f.json_encode($.itmpara,c.constant("JSON_UNESCAPED_UNICODE")) : R.str($.itmpara);
        $.db.array_insert(R.str($.tablepre)+"mapitem",R.dict(["itm",$.itm,"itmk",$.itmk,"itme",$.itme,"itms",$.itms,"itmsk",$.itmsk,"itmpara",meta,"pls",$.pls]));`)
    if(!body.includes('const meta =')||!body.includes('["owner"]')||body.split('$.owner ??').length!==5)throw Error('Missing owner or item data')
    const combined=code.slice(0,start)+body+code.slice(end)
    return combined.replace('R.at($.itemspkinfo, R.at($.item, "itmsk"))','c.f.parse_skinfo_desc($.item.itmsk,$.item.itmk)')
  }
  if(file==='gamedata/templates/1_itemout.tpl.php'){
    return code.replace('c.emit(R.at(R.at($.itemlist, $.iid), "itms"));',line=>line+
      '\n      const stored=R.at($.itemlist,$.iid);\n      c.emit(" · "+c.f.parse_skinfo_desc(stored.itmsk,stored.itmk));')
  }
  if(file==='gamedata/templates/1_itemencase.tpl.php'){
    return code.replace(/c\.emit\(\$\.itms([1-6])\);/g,(line,i)=>line+
      '\n    c.emit(" · "+c.f.parse_skinfo_desc($.itmsk'+i+',$.itmk'+i+'));')
  }
  return code
}
