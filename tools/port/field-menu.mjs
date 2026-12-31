import {unbindHint} from './messages.mjs'

// Capture the options in the *same* branches that draw the radio buttons.
// No matching against translated labels and no need to re-run effect checks.
const labels={
  element_split:'000040',c20_zombie:'000041',fireseed_recruit:'012002',destory:'000042',
  cstick:'000043',pickpocket:'000044',corpsebox:'012005',loot_depot:'000045',
  raid_claim_corpse:'012008',back:'000046'
}
export function fieldMenu(file,code){
  if(file==='game.php'){
    const view='$.cmd = R.copy(($.main = ""));'
    const start=code.indexOf(view)+view.length
    const next=code.indexOf('$.showcoldtimer',start)
    const end=code.lastIndexOf('\n',next)
    const contact=code.slice(start,end)
    if(start<view.length||next<0||!contact.includes('c.f.findcorpse(')||
       !contact.includes('findenemy_rev')||!contact.includes('findneut'))throw Error('Missing contact view')
    return 'import {resumeContact} from "../engine/contact.mjs"\n'+
      code.slice(0,start)+'\n  resumeContact(c,$);'+code.slice(end)
  }
  if(file==='include/game/revbattle.func.php'){
    const ready='if (R.bool($.pos_a)) {'
    if(!code.includes(ready))throw Error('Missing encounter arrow readiness')
    return code.replace(ready,'if (!c.revisiting && R.bool($.pos_a)) {')
  }
  if(file==='include/game/wheelchair.func.php'){
    const seen='if (R.bool((R.bool(c.f.wheelchair_has($.self, "wc_hunt")) && R.bool(!R.bool($.fog)))))'
    if(!code.includes(seen))throw Error('Missing observation')
    return code.replace(seen,seen.replace('if (','if (!c.revisiting && '))
  }
  if(file==='include/game/search.func.php'){
    const allied='R.eq($.teamID, R.at($.edata, "teamID"))'
    if(!code.includes(allied))throw Error('Missing allied search')
    return code.replace(allied,'R.str($.teamID)===R.str($.edata.teamID)')
  }
  if(file==='include/game/team.func.php'){
    const access='R.eq($.tPass, R.at($.teaminfo, "teamPass"))'
    if(!code.includes(access))throw Error('Missing team access')
    return code.replace(access,'R.str($.tPass)===R.str($.teaminfo.teamPass)')
  }
  if(file==='command.php'){
    const target='if (R.bool(R.eq($.action, "tpmove")))'
    const choice='              if (R.bool(!R.bool(($.choice != null))))'
    const start=code.indexOf('R.eq($.sp_cmd, "sp_pickpocket_selected")')
    const anchor=code.lastIndexOf('if (R.bool(!R.bool(!R.bool($.action))))',code.indexOf(target))
    if(anchor<0||start<=anchor||!code.slice(start,start+149).includes(choice))throw Error('Missing placement selection')
    return 'import {takePlacement} from "../engine/placement.mjs"\n'+code.slice(0,anchor)+
      'takePlacement(c,$.pdata);\n          '+code.slice(anchor,start)+
      code.slice(start).replace(choice,'              if (!/^[1-6]$/.test(R.str($.choice)))')
  }
  if(file==='include/game/itemmain.func.php'){
    const choice='$.mode = "sp_pickpocket";'
    if(!code.includes(choice))throw Error('Missing placement offer')
    return 'import {offerPlacement} from "../../../engine/placement.mjs"\n'+
      code.replace(choice,'offerPlacement(c,$.data,$.edata);\n        '+choice)
  }
  if(file==='include/game/revclubskills_extra.func.php'){
    const lines=code.split('\n')
    const start=lines.findIndex(t=>t.includes('$.id = R.copy(c.f.end(')||t.includes('$.id = R.copy(R.at(c.f.end(')&&t.includes('"smeo"'))
    if(start<0||!lines[start+2].includes('$.edata = R.copy($.db.fetch_array'))throw Error('Missing placement lookup')
    lines.splice(start,3,'      $.edata = placementBody(c,$.pdata,$.itmn);')
    for(const skill of ['tl_cstick','tl_pickpocket']){
      const at=lines.findIndex(t=>t.includes('$.lock = R.copy(c.f.check_skill_unlock("'+skill+'"'))
      if(at<0)throw Error('Missing skill activation '+skill)
      lines.splice(at+1,0,'      const shortage = !R.bool($.lock)&&c.f.check_skill_cost("'+skill+'",$.pdata);',
        '      if (R.bool(shortage)) { R.modify(R.slot($,"log"),".",R.str(shortage)+"<br>"); return null; }')
    }
    lines.unshift('import {placementBody} from "../../../engine/placement.mjs"')
    return lines.join('\n')
  }
  if(file==='gamedata/templates/1_corpse.tpl.php'){
    const seen=new Set()
    const lines=code.split('\n').map(line=>{
      if(!line.includes('name=\\"command\\"'))return line
      const key=line.match(/value=\\"(\w+)\\"/)?.[1]
      if(!key||seen.has(key))throw Error('Missing or duplicate corpse option '+key)
      seen.add(key)
      const title=labels[key]
      if(title&&!code.includes('⟪'+title+'⟫'))throw Error('Missing caption for '+key)
      const args=title?', "⟪'+title+'⟫"':key==='money'?', "⟪000047⟫"':''
      const indent=line.match(/^\s*/)[0]
      return indent+'if (c.corpseMenu) recordOption(c.corpseMenu,$,"'+key+'"'+args+');\n'+line
    })
    if(seen.size!==25||Object.keys(labels).some(k=>!seen.has(k)))throw Error('Unexpected corpse menu size '+seen.size)
    const start=lines.findIndex(l=>l.includes('export default function run(c, $)'))
    if(start<0)throw Error('Missing corpse template')
    lines.splice(start+1,0,'  c.corpseMenu=c.globals._GET?.is_new!=null?{actions:[],items:[]}:null;')
    lines.unshift('import {recordOption} from "../../../engine/field-api.mjs"')
    return lines.join('\n')
  }
  if(file==='api.php'){
    const start=code.indexOf('  c.declare("getcorpseaction"')
    const end=code.indexOf('  c.declare("getbattleskills"',start)
    if(start<0||end<=start||!code.slice(start,end).includes('"getcorpseitems"'))throw Error('Missing original loot API')
    unbindHint(code.slice(start,end))
    return code.slice(0,start)+
      '  c.declare("getcorpseaction",()=>R.list(c.corpseMenu?.actions??[]));\n'+
      '  c.declare("getcorpseitems",()=>R.list(c.corpseMenu?.items??[]));\n'+code.slice(end)
  }
  if(file==='include/game/battle.func.php'){
    // A prior include_once of the depot module binds the list in an
    // unrelated function. Always read the game's configured list.
    const source='c.f.in_array($.w_type, $.can_lootdepot_type)'
    if(!code.includes(source))throw Error('Missing depot type check')
    const area='!R.eq(R.at($.edata, "pls"), $.pls)'
    const team='!R.eq(R.at($.edata, "teamID"), $.teamID)'
    const choice='$.itmn = R.copy(c.f.substr($.command, 3));'
    if([area,team,choice].some(part=>code.split(part).length!==2))throw Error('Missing teammate transfer checks')
    // The game page loads a raw row on reload. Pass the same decoded
    // metadata to the shared template as the original search result did.
    const decoded='$.w_cpara_arr = R.copy(c.f.get_clbpara(($.w_clbpara ?? "")));'
    if(code.split(decoded).length!==2)throw Error('Missing corpse metadata')
    return code.replace(source,'c.f.in_array($.w_type,c.globals.can_lootdepot_type)')
      .replace(decoded,decoded+'\n      $.w_clbpara = $.w_cpara_arr;')
      .replace(area,area+' || !R.eq($.edata.pgroup,$.pgroup)')
      .replace(team,'R.str($.edata.teamID)!==R.str($.teamID)')
      .replace(choice,'$.itmn = /^itm[1-6]$/.test(R.str($.command)) ? $.command.slice(3) : -1;')
  }
  return code
}
