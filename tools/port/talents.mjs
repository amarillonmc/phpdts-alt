import {unbindHint} from './messages.mjs'

// Preserve the numeric account rules. Each price, number of points and
// effect is one message with explicit fields, including in the tree cards.
export function talentText(file,code){
  function replace(pattern,text){
    const hits=Array.from(code.matchAll(pattern))
    if(hits.length!==1)throw Error('Missing talent text '+file+' '+pattern)
    unbindHint(hits[0][0])
    code=code.replace(pattern,()=>text)
  }
  if(file==='gamedata/templates/1_user_talent.tpl.php'){
    replace(/⟪017366⟫[\s\S]*?⟪017370⟫ <b>"\);\s+c\.emit\(R\.at\(\$\.talent_user, "credits2"\)\);\s+c\.emit\("<\/b>/g,
      String.raw`");
    const bold=value=>"<b>"+R.int(value)+"</b>";
    c.emit(event("talentSummary",{
      earned:bold($.talent_data.earned_points),purchased:bold($.talent_data.bought_points),
      allocated:bold($.talent_used)+" / "+bold($.talent_limit),free:bold($.talent_free),balance:bold($.talent_user.credits2)
    }));
    c.emit("`)
    replace(/⟪007735⟫ 1 ⟪017371⟫[\s\S]*?⟪017372⟫/g,'");\n    c.emit(event("talentBuy",{price:$.talent_buy_price}));\n    c.emit("')
    replace(/⟪017374⟫[\s\S]*?⟪017372⟫/g,'");\n    c.emit(event("talentReset",{price:$.talent_reset_price}));\n    c.emit("')
    replace(/c.emit\(R.at\(\$\.node, "cost"\)\);\s+c.emit\(" ⟪000340⟫/g,
      'c.emit(event(R.int($.node.cost)===1?"talentOne":"talentMany",{count:$.node.cost}));\n            c.emit("')
    replace(/⟪017381⟫"\);\s+c.emit\(R.at\(\$\.raceinfo, R.at\(\$\.node, "value"\)\)\);/g,
      '");\n              c.emit(event("talentRace",{race:$.raceinfo[$.node.value]}));')
  }else if(file==='include/talent.func.php'){
    replace(/return \(R.str\("⟪024725⟫".*;/g,'return R.bool($.cost)?event("talentPaid",{amount:$.cost}):event("talentSaved");')
    return 'import {event} from "../../engine/events.mjs"\n'+code
  }else if(file==='gamedata/cache/talent_1.php'){
    replace(/"desc", .*⟪005538⟫.*?implode\("、"[\s\S]*?R.str\("。"\)\)/g,
      '"desc", event("talentStats",{bonus:R.keys($.talent_tree.bonus).map(key=>c.table("BUFFALO/talent_1","names")[key]+" +"+$.talent_tree.bonus[key]).join(event("list"))})')
    replace(/"desc", .*⟪005538⟫.*?implode\("；"[\s\S]*?R.str\("。"\)\)/g,
      String.raw`"desc", event("talentCurrent",{bonus:R.keys($.talent_tree.benefit).map(key=>{
          const message=c.table("BUFFALO/talent_1","descs")[key];
          return event(message,{amount:$.talent_tree.benefit[key]});
        }).reduce((first,next)=>first?event("talentBenefits",{first,next}):next,"")})`)
  }else return code
  return 'import {event} from "../../../engine/events.mjs"\n'+code
}
