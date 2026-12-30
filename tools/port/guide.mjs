// Migration-only markup updates for the supplied BUFFALO handbook. Preserve
// its section numbers, colored examples, dynamic tables and Classic artwork.
const toc='常见问题 参加游戏 游戏流程 禁区和连斗 游戏界面 指令说明 战斗说明 熟练度 基础姿态 应战策略 道具说明 武器 属性 战术界面 受伤与状态 毒药和陷阱 内定称号 天赋与种族 歌唱与任务 道具合成 特殊道具 天气 NPC简介 房间与模式 物品掉落表 游戏周边 单机版安装指南 玩家守则'.split(' ')
const anchor=key=>'guide-'+toc.indexOf(key)
const refs=new RegExp('help\\.php#('+toc.join('|')+')','gu')
const picture=/\s*<img [^>]+src="img\/help\/help([013])\.gif"[^>]+>/g
export function guideTemplate(file,t){
  if(t.includes('help.php#'))t=t.replace(refs,(_,key)=>'help.php#'+anchor(key))
  if(file!=='gamedata/templates/1_help.tpl.php')return t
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
