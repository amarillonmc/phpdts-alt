// Bind operations to content IDs before splitting executable code and data.
// All recognition of legacy Chinese spellings lives in development tools.
import {walk} from './files.mjs'
import {isPrizeTable,prizeRows} from './gamedata.mjs'
import {ref,item,selectors,traits,patterns,banks} from './object-data.mjs'
const q=JSON.stringify
const privileges=new Map([['Amarillo_NMC','sandbox'],['霜火协奏曲','memorial'],['时期','memorialHard'],['枪毙的某神','tdg'],['精灵们的手指舞','tdg']])
const native={
  itemmix_name_proc:'return c.objects.material($.n);',
  check_valid_overlay_material:'return c.objects.overlay($.itm, $.itmsk, $.star);',
  item_extract_namefrag_check:'return c.objects.fragments(c,$.itm,"extract");',
  item_add_namefrag_check:'return c.objects.fragments(c,$.itm,"factor");',
  namefrag_unique:'return c.objects.fragments(c,$.itm,"unique");',
  song_sis_check_order:'return c.objects.songOrder($.segments);'
}
function matchLabel(k){
  if(k.startsWith('妖精羽翼·')&&k.length===6)return ref('m','妖精羽翼·')+ref('m',k.at(-1))
  const composite=/^(红杀将军|红杀菁英|武神|天神|真职人) (.+)$/.exec(k)
  if(composite&&ref('n',composite[2]))return ref('v',composite[1])+' '+ref('n',composite[2])
  return ''
}
const narrow=new Set(['炎','霜','雷','鸣','毒'])
function caption(s,file,group,parent,ctx,n,txt){
  if(!s||s.length>200||s.trim()==='')return s
  if(file.includes('/fcg/')||file.endsWith('/fcg_test.php'))return s
  if(file==='gamedata/cache/title_entry.php'&&group==='cards'&&['海洋','大地','星空'].includes(s)){
    const card=item('歌词卡片【'+s+'】')
    if(!card)throw Error('Missing lyric card '+s)
    return card
  }
  if(group==='cskills'&&ctx==='name')return s
  if(file.endsWith('/vanity_skills.func.php')&&group==='char_lines'&&parent?.key===n){
    // Confessions used the callsign for the three prototypes, while their
    // spawn records include the model. Bind each to its actual actor once.
    const models={HOROU:'FP-T0KI 「HOROU」',ORIHIME:'FP-TOK1 「ORIHIME」',SAYA:'FP-TO2I 「SAYA」'}
    const actor=ref('n',Object.hasOwn(models,s)?models[s]:s)
    if(!actor)throw Error('Missing confession actor '+s)
    return actor
  }
  if(parent?.kind==='assign'&&/^\$titles_list\[\d+\]$/.test(txt(parent.left))&&banks.t.has(s))return ref('t',s)
  if(file.endsWith('dissociation.func.php')&&group==='names'&&parent?.value===n){
    const value=item('旧红杀·'+s)
    if(!value)throw Error('Missing Old Crimson Swear weapon')
    return value
  }
  if(file.endsWith('FLASH/include/ruleset.func.php')&&group==='wep_names'&&parent?.value===n){
    const value=item('醒来时攥着的'+s)
    if(!value)throw Error('Missing FLASH starting weapon')
    return value
  }
  if(file.includes('/tests/')){
    if(banks.t.has(s)&&!banks.i.has(s)&&!banks.n.has(s)&&!(ctx==='clubinfo'||txt(parent).includes('$clubinfo[')))return ref('t',s)
    if(s.startsWith('12,99,500,0,'))return '12,99,500,0,'+item(s.split(',')[4])
    if(s.startsWith('★幻影·')&&s.length>4)return ref('m','★幻影·')+(item(s.slice(4))||s.slice(4))
    if(/\[\+\d+\]$/.test(s)&&item(s))return item(s)
  }
  if(selectors.has(s)&&file.includes('ELEVATOR/'))return selectors.get(s)
  if(group==='no_itm_to_e_list'&&traits.has(s))return traits.get(s)
  if(group==='item_name_fragment_list')return ref('f',s)||s
  if(/^emix_name_(?:prefix|tail|meta)/.test(group))return ref('e',s)||s
  if(ctx==='title'&&s.includes(' / ')&&s.split(' / ').every(name=>banks.t.has(name)))return s.split(' / ').map(name=>ref('t',name)).join(' / ')
  if(banks.t.has(s)&&(file.endsWith('/achievement_flavor_1.php')||group.endsWith('_title_defs')||group==='titles_list'||group==='title'||parent?.what?.name==='get_title'||ctx==='title'||s==='KEY男'))return ref('t',s)
  if(banks.m.has(s)){
    if(narrow.has(s)){
      if((group==='elements'&&file.endsWith('talent.func.php'))||group==='names'&&file.endsWith('ending_combat.func.php'))return ref('m',s)
      return s
    }
    if(s==='■'&&!file.endsWith('item2.func.php'))return ref('n',s)
    return ref('m',s)
  }
  if(banks.s.has(s)&&!(s==='当'&&!(file.includes('song')||group==='song'||group==='noiseinfo'||/account_rewards|item\.nachster|item\.nouveau|achievement|song/.test(file))))return ref('s',s)
  if(banks.v.has(s)){
    if(s==='吉祥物')return s
    return ref('v',s)
  }
  if(banks.k.has(s))return ref('k',s)
  if(banks.n.has(s)&&banks.i.has(s)&&(ctx==='name'||/npc_\d|lwinfo/.test(file)||s==='晓魂之歌'))return ref('n',s)
  if(banks.i.has(s)||s.startsWith('【')&&s.endsWith('】')&&banks.s.has(s.slice(1,-1)))return item(s)
  if(banks.n.has(s)){
    if(s==='221'&&ctx!=='name'&&group!=='lwinfo'&&!/npc|achievement|combat/.test(file))return s
    return ref('n',s)
  }
  return matchLabel(s)||s
}
export function identify(ast,file,t){
  // A skill sharing a name with food must not change when the food is renamed.
  if(file==='gamedata/ruleset/ELEVATOR/include/elevator.skills.config.php')return ast
  if(isPrizeTable(file)){
    // Give the ordinary resource extractor arrays, avoiding all line-ending
    // dependence. Only the name column is an item, even if a stat looks like one.
    for(const stmt of ast.children)if(stmt.expression?.kind==='assign'){
      const value=stmt.expression.right,loc=value.loc
      const list=parts=>({kind:'array',loc,items:parts.map(value=>({kind:'entry',value,loc}))})
      stmt.expression.right=list(prizeRows(value).map(row=>{
        const token=item(row[0])
        if(!token)throw Error('Missing gift item binding '+file+' '+row[0])
        row[0]=token
        return list(row.map(value=>({kind:'string',value,loc,itemReference:true})))
      }))
    }
    return ast
  }
  const tree=new WeakMap(),group=new WeakMap(),context=new WeakMap()
  const src=n=>n?.loc?t.slice(n.loc.start.offset,n.loc.end.offset):''
  const fixture=file.includes('/tests/'),template=file.startsWith('gamedata/templates/')
  const has=(n,v,key)=>{n.port=e=>'c.objects.position('+e.expr(v)+', '+q(key)+')'}
  const trait=(n,v,key)=>{n.port=e=>'c.objects.has('+e.expr(v)+', '+q(key)+')'}
  walk(ast,(n,p,k)=>{
    tree.set(n,p)
    let top=group.get(p)||'',ctx=context.get(p)||''
    if(n.kind==='assign'&&n.left.kind==='variable')top=typeof n.left.name==='string'?n.left.name:''
    if(n.kind==='entry'&&n.key?.kind==='string')ctx=n.key.value
    group.set(n,top);context.set(n,ctx)
    if(n.kind==='function'&&Object.hasOwn(native,n.name.name)&&!fixture){
      n.nativeBody=native[n.name.name];return false
    }
    if(file.includes('ruleset/ELEVATOR/')){
      // Both the merchant and the test inventory define this enhancement
      // statically. Carry its numeric value through every inventory operation.
      if(n.kind==='array'){
        const itm=n.items.find(el=>el?.key?.value==='itm')?.value
        const level=itm?.kind==='string'&&/\[\+(\d+)\]$/.exec(itm.value)
        if(level){
          let param=n.items.find(el=>el?.key?.value==='itmpara')?.value
          const pair=(key,value)=>({kind:'entry',key:{kind:'string',value:key,loc:itm.loc},value,loc:itm.loc})
          if(!param){
            param={kind:'array',items:[],loc:itm.loc}
            n.items.push(pair('itmpara',param))
          }
          if(param.kind!=='array')throw Error('Missing numeric enhancement data')
          param.items.push(pair('el_upgrade',{kind:'number',value:level[1],loc:itm.loc}))
        }
        const rule=n.items.find(el=>el?.key?.value==='contains')
        if(rule){
          if(rule.value.value!=='[+5]')throw Error('Unbound blueprint condition')
          rule.key.value='upgrade'
          rule.value={kind:'number',value:'5',loc:rule.value.loc}
        }
      }
      if(n.kind==='string'&&n.value==='contains')n.value='upgrade'
      if(n.kind==='call'&&n.what?.name==='strpos'&&file.endsWith('/randrecipe.func.php')&&src(n.arguments[1])==="$s['contains']"){
        n.port=()=>'(R.int($.item.itmpara?.el_upgrade)===R.int($.s.upgrade)?0:false)'
        return false
      }
    }
    if(n.kind==='bin'&&(n.type==='=='||n.type==='===')&&n.right?.kind==='string'&&privileges.has(n.right.value)&&file.endsWith('valid.php')&&src(n.left)==='$name'){
      n.port=e=>'c.hasGrant('+q(privileges.get(n.right.value))+')';return false
    }
    if(file.endsWith('dissociation.func.php')&&n.kind==='bin'&&n.type==='.'&&
       n.left?.value==='旧红杀·'&&src(n.right)==='$names[$kind]'){
      n.port=e=>e.expr(n.right)
      n.itemReference=true
      return false
    }
    if(file.endsWith('ELEVATOR/include/elevator.account.php')&&n.kind==='bin'&&n.type==='.'&&n.left?.value==='乘客制式'){
      const mapping=n.right.what.items.flatMap(entry=>[Number(entry.key.value),item('乘客制式'+entry.value.value)])
      if(mapping.length!==12||mapping.some(v=>!v))throw Error('Missing passenger kit')
      n.port=e=>'R.at(R.dict('+q(mapping)+'),'+e.expr(n.right.offset)+')'
      n.itemReference=true
      return false
    }
    if(file.endsWith('FLASH/include/ruleset.func.php')&&n.kind==='bin'&&n.type==='.'&&
       n.left?.value==='醒来时攥着的'&&src(n.right)==='$wep_names[$kind]'){
      n.port=e=>e.expr(n.right)
      n.itemReference=true
      return false
    }
    if(file==='gamedata/cache/title_entry.php'&&n.kind==='bin'&&n.type==='.'&&n.left.left?.value==='歌词卡片【'&&n.right.value==='】'){
      // Shuffle the item references themselves. Display strings cannot be
      // recombined to obtain a valid ingredient in any of the three locales.
      n.port=e=>e.expr(n.left.right)
      n.itemReference=true
      return false
    }
    if(n.kind==='bin'&&n.type==='.'&&n.right?.value==='之令牌'){
      const tokens=Array.from('车象马兵王后炮士',s=>item(s+'之令牌'))
      if(file==='gamedata/showcase.php'){
        const keys=['rook','bishop','knight','pawn','king','queen','cannon','guard']
        n.port=()=> 'R.at(R.dict('+q(keys.flatMap((id,i)=>[id,tokens[i]]))+'), $.id)'
      }else if(file.endsWith('ending_npc_1.php'))n.port=()=> 'R.at(R.list('+q(tokens)+'),$.er_i)'
      else throw Error('Unbound instructor piece')
      return false
    }
    if(fixture&&n.kind==='bin'&&n.type==='.'&&n.left?.value==='永恒之'&&src(n.right)==='$part'){
      n.port=e=>'c.fixtureItem("永恒之" + c.observe('+e.expr(n.right)+'))';return false
    }
    if(template&&file.endsWith('_help.tpl.php')&&n.kind==='inline')
      n.value=n.value.replaceAll('装有H173的注射器 / 人生重来炮',item('装有H173的注射器')+' / '+item('人生重来炮'))
    if(n.kind==='string'){
      const s=n.value
      if(!s)return
      if(file.endsWith('fishing.func.php')&&s.includes('★深水感应水雷★')){
        n.value=s.replaceAll('★深水感应水雷★',item('★深水感应水雷★'))
        return
      }
      if(file==='gamedata/cache/mianhuping.php'&&/^binglai_(?:pot|food)$/.test(ctx)&&s.includes('binglai_inventory(')){
        // Runtime checks dispatch to the native inventory predicate by key.
        n.value=ctx
        return
      }
      if(p?.kind==='encapsedpart'||/\b(?:name|itm\d?|wep|ar[bahft])\x60?\s*(?:=|<>|!=)\s*'/.test(s)){
        // Keep SQL string literals bound when only other columns are dynamic.
        n.value=s.replace(/\b(name|itm\d?|wep|ar[bahft])(\x60?\s*(?:=|<>|!=)\s*)'([^'\n]+)'/giu,(m,col,op,x)=>col+op+"'"+((col==='name'?ref('n',x):item(x))||x)+"'")
        return
      }
      if(p?.kind==='call'&&/^(?:strpos|stripos|mb_strpos|preg_match|str_replace)$/.test(p.what?.name)&&n===p.arguments[0]&&p.what.name==='preg_match')return
      if(file.includes('LAIKAADVENT')&&s.includes('宇宙公理之齿轮（Cog of Cosmic Axiom）')){
        n.value=s.replace('宇宙公理之齿轮',ref('m','宇宙公理之齿轮'));return
      }
      n.value=caption(s,file,top,p,ctx,n,src)
      return
    }
    if(n.kind!=='call'||n.what?.kind!=='name')return
    const name=n.what.name.toLowerCase(),a=n.arguments
    const first=a[0]?.value,second=a[1]?.value,from=src(a[0])
    if(name==='explode'&&(file==='include/game/item.giftbox.php'||file==='include/game/item.other.php')&&
       ((first==='\r\n'&&src(a[1])==='$itemflag')||(first===','&&src(a[1])==='$itemflag[$rand]'))){
      n.port=e=>e.expr(a[1])
      return false
    }
    if(name==='preg_replace'&&file==='include/global.func.php'&&typeof first==='string'&&first.includes('锋利的|电气|毒性'))n.port=e=>'c.objects.tooltip('+e.expr(a[2])+', '+first.includes('贪食的')+')'
    if(name==='strpos'&&file.endsWith('wheelchair_route.func.php')&&from==="$recipe['result'][0]"&&src(a[1])==='$input'){
      n.port=e=>'c.searchItem('+e.expr(a[0])+','+e.expr(a[1])+')';return
    }
    if(name==='strpos'&&file.endsWith('_help.tpl.php')&&from==='$wn'){
      // Every BUFFALO ruleset uses 8/9/12 for these three low-visibility conditions.
      const ids=second==='雾'?[8,9]:second==='暴风雪'?[12]:null
      if(!ids)throw Error('Missing weather reference')
      n.itemReference=true
      n.port=()=> '('+q(ids)+'.includes(R.int($.wi)) ? 0 : false)'
      return false
    }
    if(name==='strpos'||name==='mb_strpos'){
      if(typeof second==='string'&&traits.has(second)&&a.length===2){
        if(second==='■'&&name!=='mb_strpos')return
        has(n,a[0],traits.get(second))
      }else if(name==='mb_strpos'&&src(a[1])==='$discover_frag')n.port=e=>'c.objects.findFragment('+e.expr(a[0])+','+e.expr(a[1])+')'
      else if(file.endsWith('fishing.func.php')&&['$rod_key','$aw_item'].includes(src(a[1])))n.port=e=>'c.objects.find('+e.expr(a[0])+','+e.expr(a[1])+')'
    }
    if(name==='preg_match'){
      const pattern=typeof first==='string'?first.replace(/^\//,'').replace(/\/[iusD]*$/,''):''
      if(patterns.has(pattern))trait(n,a[1],patterns.get(pattern))
      if(pattern==='^提示纸条([ABCD])$')n.port=e=>'c.objects.slip('+e.expr(a[1])+','+e.slot(a[2])+')'
      if(pattern==='(A|B|C|D)'&&file.endsWith('item.main.php'))n.port=e=>'c.objects.slip('+e.expr(a[1])+')'
      if(file.endsWith('elementmix.calc.php')&&from.includes('$no_itm'))n.port=e=>'c.objects.has('+e.expr(a[1])+', $.no_itm)'
      if(file.endsWith('elevator.loot.php')&&from.includes("['theme']"))n.port=e=>'c.objects.has('+e.expr(a[1])+', $.cfg.theme)'
      if(file.endsWith('elevator.quests.php')&&from.includes("['names']"))n.port=e=>'c.objects.has('+e.expr(a[1])+', $.match.names)'
    }
    if(file.endsWith('vnworld/vnmix.func.php')){
      // No submitted text can mint an affix. Preserve descriptive words
      // while retaining the original delimiter and control restrictions.
      if(name==='preg_replace'&&typeof first==='string'&&first.includes('锋利的')){
        n.port=()=>String.raw`R.str($.itm).replace(/[,\x23;\p{Cc}<>\x22]/gu,"")`
      }
      if(name==='mb_strlen'&&from==='$itm')n.port=()=>'c.objects.width($.itm)'
    }
    if(name==='str_replace'&&first==='棍棒'&&second==='钉棍棒')n.port=e=>'c.objects.spike('+e.expr(a[2])+')'
    if(name==='mb_strlen'&&/^(?:\$o_itm|\$itmc2|\$itmn_result|\$prefix\s*\.|(?:\(string\))?\$name_str)/.test(from))n.port=e=>'c.objects.width('+e.expr(a[0])+')'
    if(name==='mb_substr'&&file.endsWith('elementmix.calc.php')&&from==='$tmp_k_name')n.port=e=>'c.objects.dualStem('+e.expr(a[0])+')'
    if(name==='mb_substr'&&file.endsWith('club21.func.php')&&from==='$itmn_result')n.port=e=>'c.objects.truncate('+e.expr(a[0])+', '+e.expr(a[2])+')'
    if(name==='preg_replace'&&file.endsWith('itemmain.func.php')&&src(a[2])==='$mitm')n.port=e=>'c.objects.legacyMaterial($.mitm)'
  })
  return ast
}
