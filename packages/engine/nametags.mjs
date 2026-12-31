// An Echo Weapon changes the visible text. Superimaginary Spacetime can
// also change the material. Neither operation creates a new physical item.
import * as R from './values.mjs'
import {event} from './events.mjs'

const encoded=s=>Buffer.from(R.str(s),'utf8').toString('base64url')

// Store exact spelling apart from the effective name. It can contain quotes,
// markup or a string resembling another player's label. It is never executed,
// parsed as a rule, displayed as a tooltip or used to test a recipe.
function remember(c,$,superTag){
  const suffix=/^itm([1-6])$/.exec($.item)?.[1]
  const key=suffix?'itmpara'+suffix:$.item+'para'
  if(!suffix&&!/^(wep|arb|arh|ara|arf|art)$/.test($.item))return
  const raw=c.globals[key]
  const data=R.asArray(c.f.get_itmpara(raw??''))
  const prev=data.dtsRename
  const record=R.from({
    original:prev?.original||encoded($.rn0),
    input:encoded(c.options.typedName??$.rename),
    locale:c.options.language,tool:superTag?'i02180':'i02044'
  })
  R.put(data,'dtsRename',record)
  R.put(c.globals,key,R.isArray(raw)?data:c.f.json_encode(data,c.constant('JSON_UNESCAPED_UNICODE')))
}
export function renameResult(c,$,superTag){
  // BUFFALO still spends one charge for rewriting an item as itself.
  // Leave the original instance and any prior metadata completely intact.
  const changed=!superTag||c.f.rtrim($.rn,' ')!==c.f.rtrim($.rn0,' ')
  if(R.bool($.rns)&&changed)remember(c,$,superTag)
  return event(superTag?'nameRewritten':'nameEcho',{
    before:R.str($.rn0),after:'<span class="yellow">'+R.str($.rn)+'</span>'
  })+'<br>'
}

// The normal form filter strips apostrophes and backslashes. Literal names
// are HTML text in the old diagrams and commands. Preserve these characters
// with entities. Known answers have already been resolved to neutral IDs.
export function customName(input){
  return input.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'",'&#39;').replaceAll('\\','&#92;')
}
