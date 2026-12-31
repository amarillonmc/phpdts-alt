// Migration-only markup updates for the supplied BUFFALO handbook. Preserve
// its section numbers, colored examples, dynamic tables and Classic artwork.
import {event} from '../../packages/engine/events.mjs'
const toc='常见问题 参加游戏 游戏流程 禁区和连斗 游戏界面 指令说明 战斗说明 熟练度 基础姿态 应战策略 道具说明 武器 属性 战术界面 受伤与状态 毒药和陷阱 内定称号 天赋与种族 歌唱与任务 道具合成 特殊道具 天气 NPC简介 房间与模式 物品掉落表 游戏周边 单机版安装指南 玩家守则'.split(' ')
const anchor=key=>'guide-'+toc.indexOf(key)
const refs=new RegExp('help\\.php#('+toc.join('|')+')','gu')
const picture=/\s*<img [^>]+src="img\/help\/help([013])\.gif"[^>]+>/g
// Include the fixed Latin abbreviation in the phrase. The plural and the
// place of the subject differ between English and the two Chinese versions.
const rosterPhrases=[
  ['此类NPC对玩家','q00011'],
  ['当然，如果成功击杀了这些NPC，它们也会掉落','q00012'],
  ['以下BOSS NPC将于开局时刷出：','q00013'],
  ['以下BOSS NPC将于使用二阶段NPC解除钥匙（','q00014'],
  ['此类NPC在开局对','q00015'],
  ['当然，击杀这些NPC后可以获取','q00016'],
  ['以下NPC将于开局时刷出：','q00017'],
  ['以下全息幻象NPC将于使用对应的NPC解除钥匙后刷出：','q00018'],
  ['使用特殊NPC钥匙','q00019'],
  ['点击查看电掣NPC第二形态','q00020'],
  ['初始不会出现，可通过合成或商店售卖的一阶段NPC钥匙召唤。此类NPC对玩家基本没有主动危险性，','q00021'],
  ['此NPC危险性极高，但只会追击满足','q00022'],
  ['佣兵是「富家子弟」称号技能召唤出的NPC。不同的佣兵实力差距很大，能召唤出哪位佣兵取决于运气与资金投入：','q00023'],
  ['天神称号授予对ACFUN大逃杀的创造和发展有里程碑式贡献的人物。该等级的NPC对玩家基本是','q00024']
]
export function guideTemplate(file,t){
  if(file==='gamedata/templates/1_npchelp.tpl.php'){
    // One of the longer entries also contains the generic NPC warning.
    for(const [text,key] of rosterPhrases.toSorted(([a],[b])=>b.length-a.length)){
      if(!t.includes(text))throw Error('Missing NPC help passage '+key)
      t=t.replaceAll(text,'⟪'+key+'⟫')
    }
  }
  if(t.includes('help.php#'))t=t.replace(refs,(_,key)=>'help.php#'+anchor(key))
  if(file==='gamedata/templates/1_npcinfohelp.tpl.php'){
    // Keep every NPC in the DOM for find-in-page and in-page links. Many
    // portraits belong to dialogs that the reader will never open.
    const picture='<img width="140" src="'
    if(t.split(picture).length!==3)throw Error('Missing NPC portrait')
    return t.replaceAll(picture,'<img loading="lazy" decoding="async" width="140" src="')
  }
  if(file!=='gamedata/templates/1_help.tpl.php')return t
  const take='红暮</span>拾取<span class="ltcrimson">'
  if(!t.includes(take))throw Error('Missing instructor challenge guide')
  t=t.replace(take,take.replace('拾取','⟪q00026⟫'))
  const start=t.indexOf('<p><a name="单机版安装指南"')
  const end=t.indexOf('<p><a name="玩家守则"',start)
  if(start<0||end<=start||!t.slice(start,end).includes('short_open_tag'))throw Error('Missing local setup section')
  t=t.slice(0,start)+`<section class="bf-guide-setup">
<p><a name="单机版安装指南"><span class="subtitle2">⟪q00001⟫</span></a></p>
<p>⟪q00002⟫</p><ol>
<li>⟪q00003⟫</li>
<li><strong>Windows</strong> · ⟪q00004⟫</li>
<li><strong>Linux</strong> · ⟪q00005⟫</li>
<li>⟪q00006⟫</li>
</ol></section>
`+t.slice(end)
  let pictures=0
  t=t.replace(picture,(_,id)=>{
    pictures++
    const label=({0:'q00008',1:'q00009',3:'q00010'})[id]
    return `<details class="bf-guide-picture"><summary>⟪q00007⟫</summary><figure><figcaption>⟪${label}⟫</figcaption><img loading="lazy" decoding="async" lang="zh-Hans" src="img/help/help${id}.gif" alt=""></figure></details>`
  })
  let headings=0
  t=t.replace(/<a name="([^"]+)">/gi,(html,name)=>{
    if(!toc.includes(name))return html
    headings++
    return '<a class="bf-guide-anchor" id="'+anchor(name)+'">'
  })
  if(pictures!==3||headings!==toc.length)throw Error('Missing handbook examples or anchors')
  // Render the index as a wrapping navigation list, preserving original hrefs.
  const table=t.indexOf('<TABLE class=menutbl')
  const boundary=t.indexOf('</TABLE>',table)
  const intro=t.slice(table,boundary)
  const title=intro.match(/<B style="[^"]+">([^<]+)<\/B>/i)?.[1]
  const links=Array.from(intro.matchAll(/<A href="help\.php#(guide-\d+)">([^<]+)<\/A>/gi),m=>'<a href="#'+m[1]+'">'+m[2]+'</a>')
  if(!title||table<0||links.length!==toc.length)throw Error('Missing handbook entries '+links.length)
  return t.slice(0,table)+'<nav class="bf-guide-index"><strong>'+title+'</strong>'+links.join('')+'</nav>\n'+t.slice(boundary+8)
}

// Seven buttons and one dropdown in the text are illustrations, not actions.
// Make their captions selectable and keep them tied to the actual commands.
export function guideCommands(file,code){
  if(file==='gamedata/templates/1_npchelp.tpl.php')
    return code.replaceAll('、',event('list')).replace(' ⟪016333⟫','⟪016333⟫')
  if(file!=='gamedata/templates/1_help.tpl.php')return code
  code=code.replace(/ ⟪(013225|013353|013360|013371|013396|013438|014006|014008|014467)⟫/g,'⟪$1⟫')
  let examples=0,stops=0
  const key=id=>{
    examples++
    const caption=id==='⟪011508⟫'?'" + (c.options.extensions?.entryCaption?.(c) ?? "⟪011508⟫") + "':id
    return '<kbd class=\\"bf-guide-command\\">'+caption+'</kbd>'
  }
  code=code.replace(/<input type=\\"button\\" (?:class=\\"cmdbutton\\" )?value=\\"(⟪\d{6}⟫)\\">/g,(_,id)=>key(id))
    .replace(/<select><option>(⟪013238⟫) <\/option><\/select>/g,(_,id)=>key(id)+' ')
    .replace(/(⟪01344[0-2]⟫<\/span>)、/g,(_,text)=>{stops++;return text+'⟪q00025⟫'})
    .replaceAll('、',event('list'))
  if(examples!==8||stops!==3||!code.includes('entryCaption'))throw Error('Missing handbook controls')
  return code
}
