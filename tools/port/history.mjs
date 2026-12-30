import {event} from '../../packages/engine/events.mjs'
import {unbindHint} from './messages.mjs'
import {snapshotColumns} from '../../packages/engine/champions.mjs'

export function history(file,code){
  const swap=(old,fresh)=>{
    const parts=code.split(old)
    if(parts.length!==2)throw Error('Missing or ambiguous history binding: '+file)
    code=parts.join(fresh)
  }
  if(file==='gamedata/templates/1_ending_routes_story.tpl.php'){
    // Keep references to the real item labels. The stored events remain
    // language neutral and use the same content as the inventory.
    for(const [fragment,template] of [
      ['⟪012476⟫',event('storyRedirect',{key:'⟦i00405⟧'})],
      ['⟪012478⟫',event('storyShards',{key:'⟦i00405⟧'})],
      ['⟪012480⟫ID⟪012481⟫',event('storyCards',{key:'⟦i00405⟧'})],
      ['⟪012483⟫HOROU」「ORIHIME」「SAYA⟪012484⟫',event('storyExecutors')],
      ['⟪012543⟫·⟪012544⟫·⟪012545⟫',event('storyKey',{fire:'⟦i00200⟧',ice:'⟦i00205⟧',key:'⟦i00405⟧'})],
      ['⟪012550⟫AZURE RONDO · AQUAMARINE⟪012551⟫',event('storyFunnels')],
      ['⟪012593⟫·⟪012594⟫',event('storyToken',{token:'⟦i00409⟧'})],
      ['⟪012588⟫',event('storyDream',{ending:'⟪000476⟫'})],
      ['⟪012624⟫·⟪012625⟫',event('storyBlade',{blade:'⟦i02706⟧'})],
      ['⟪012626⟫ＥＸ⟪012627⟫',event('storyAnchor')],
      ['⟪012628⟫·⟪012629⟫',event('storyReality',{token:'⟦i00410⟧'})]
    ]){
      swap(fragment,template)
      unbindHint(fragment)
    }
  }
  if(file==='include/system.func.php'){
    const query=code.split('\n').find(line=>line.includes('winners (gid,nick,name,pass,'))
    const columns=query.match(/winners \((gid,nick,name,[^)]+)\) VALUES/)[1].replaceAll('`','').split(',')
    const publicFields=columns.filter(key=>!['gid','name','pass','teamPass'].includes(key))
    if(publicFields.join(' ')!==snapshotColumns.join(' '))throw Error('Winner columns changed')
    swap(query.trim(),'$.db.array_insert($.gtablepre+"winners",champion($.gamenum,$.winner_account,$.pdata,c.globals.gamevars));')
    code='import {champion} from "../../engine/champions.mjs"\n'+code
  }else if(file==='winner.php'){
    swap('hdp,hdmg,hkp,hkill FROM ','hdp,hdmg,hkp,hkill,clbpara FROM ')
    swap('R.extract($, $.pdata);','$.endingMetadata=$.pdata?.clbpara;\n    R.extract($, $.pdata);')
  }else if(/^gamedata\/templates\/\d+_winner(info|list)\.tpl\.php$/.test(file)){
    code='import {event} from "../../../engine/events.mjs"\n'+code
    if(file.includes('winnerlist')){
      for(const field of ['largest_mark','larger_mark','start','smaller_mark','smallest_mark']){
        const re=new RegExp('⟪007132⟫"\\);(\\s*)c\\.emit\\(\\$\\.'+field+'\\);(\\s*)c\\.emit\\("⟪017518⟫')
        const receipt=code.match(re)
        if(!receipt)throw Error('Missing round link '+field)
        unbindHint(receipt[0])
        swap(receipt[0],'");'+receipt[1]+'c.emit(event("hallRound",{round:R.str($.'+field+')}));'+receipt[2]+'c.emit("')
      }
      swap('c.emit(R.at($.gwin, R.at($.info, "wmode")));',
        'c.emit(victoryLabel(R.at($.gwin,$.info.wmode),$.info.wmode,$.info.clbpara));')
    }else{
      const fields='⟪007132⟫ ");\n  c.emit($.gid);\n  c.emit(" ⟪017509⟫<br>\\n⟪017510⟫ ");\n  c.emit($.vnum);\n  c.emit(" ⟪008716⟫'
      swap(fields,'");\n  c.emit(event("hallMatch",{round:R.str($.gid)}));\n  c.emit("<br>\\n");\n  c.emit(event("hallCount",{count:R.str($.vnum)}));\n  c.emit("')
      unbindHint(fields)
      swap('c.emit(R.at($.gwin, $.wmode));',
        'c.emit(victoryLabel(R.at($.gwin,$.wmode),$.wmode,$.endingMetadata));')
    }
    code='import {victoryLabel} from "../../../engine/champions.mjs"\n'+code
  }
  return code
}
