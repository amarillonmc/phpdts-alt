// Static replacements only. Make punctuation and plurals part of the same
// editable sentence without changing admission, production or draw results.
import {lineRender} from './line-render.mjs'

export function cityText(file,code){
  const {lines,patch}=lineRender(file,code)
  if(file==='include/account_rewards.func.php'){
    patch('017730','R.child(R.slot($,"parts")).value=event("cityCarry",{item:$.boon.item.itm});')
    patch(/return .*implode\("、", \$\.parts\)/,
      'return $.prefix+event("cityBenefit",{name:$.boon.name,benefits:c.f.implode(event("list"),$.parts)});')
    lines.unshift('import {event} from "../../engine/events.mjs"')
    return lines.join('\n')
  }
  const assign=(key,expr)=>'R.child(R.slot($,"'+key+'")).value='+expr+';'
  const note=(id,expr)=>patch(id,assign('notices','event('+expr+')'))
  const got=(id,expr)=>patch(id,assign('got','event('+expr+')'))
  const warn=(id,expr)=>patch(id,'throw c.create("InvalidArgumentException",[event('+expr+')]);')
  const seed=path=>path+'.serial+" "+'+path+'.name'
  const size=path=>path+'+"×"+'+path
  const grid=size('$.next_size'),pos='row:R.add($.row,1),col:R.add($.col,1)'
  note('018258','"cityAchieve",{achievement:$.aname,title:$.tname,amount:$.c2}')
  patch('018267','"notices", R.list([event("cityEvent",{speaker:$.ev.speaker,speech:$.ev.text,power:$.gain})])')
  note('018270','"cityDepotFull",{cap:$.wh_cap}')
  got('018273','($.wh_cap>0?"cityStored":"cityQueued")+($.moved===1?"One":"Many"),{count:$.moved}')
  got('018276','"cityUnlockPart",{part:$.pool[$.pick]}')
  got('018278','"cityStray",{seed:'+seed('$.wild')+'}')
  patch('018280','c.f.array_unshift(R.slot($,"notices"),event("cityClaim",{income:c.f.implode(event("list"),$.got)}));')
  note('018290','$.count===1?"cityDrillOne":"cityDrillMany",{count:$.count}')
  patch(/\$\.joined_ssr = R.copy/,line=>line.trim().replace('implode("、"','implode(event("list")'))
  patch('018292','$.ssr_dialogue = R.dict(["snow",event("cityTrueFlame",{names:$.joined_ssr}),"ruby","⟪018294⟫"]);')
  warn('018298','"cityExpandCost",{size:'+grid+',cost:$.cost}')
  note('018300','"cityExpand",{size:'+grid+',version:c.f.build_version_label($.next_size)}')
  note('018302','"cityPlaceWonder",{name:$.wname,'+pos+'}')
  note('018305','"cityPlace",{'+pos+'}')
  note('018316','"cityAssign",{chirp:$.chirp,seed:'+seed('$.fs_item')+',building:$.b_label}')
  note('018319','"cityLeave",{seed:'+seed('$.fs_item')+'}')
  note('018323','"citySecretary",{seed:'+seed('$.state.fireseeds[$.fid]')+',title:"⟦t00138⟧"}')
  note('018327','"citySecondary",{color:c.f.build_color_labels()[$.sub]}')
  warn('018330','"cityMaxLevel",{level:$.lvl}')
  note('018332','"cityDensity",{building:$.fams[$.b1.type].name,level:$.new_lvl}')
  warn('018334','"cityNoDuplicate",{name:$.wonders[$.wtype].name}')
  warn('018335','"cityFusionSpace",{size:'+size('$.wc.min_grid')+'}')
  warn('018338','"cityMaterial",{level:$.req_lvl,type:$.fam_name}')
  note('018340','"cityFinished",{name:$.wc.name}')
  note('018342','"cityFused",{name:$.wc.name,size:$.wc.w+"×"+$.wc.h}')
  note('018351','"cityBreedTrue",{gen:$.new_gen,seed:'+seed('$.child')+'}')
  note('018354','"cityBreed",{gen:$.new_gen,seed:'+seed('$.child')+',rarity:$.child_rarity}')
  note('018366','"cityQueue",{blessing:$.boon.name}')
  note('018371','"cityStore",{blessing:$.boon.name}')
  note('018372','"citySalvage",{blessing:$.boon.name,power:$.refund}')
  lines.unshift('import {event} from "../../../engine/events.mjs"')
  return lines.join('\n')
}
