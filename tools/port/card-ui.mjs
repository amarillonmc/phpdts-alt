// Parameter order belongs to each language. Data arguments below are numbers,
// escaped labels, or the renderer’s own number markup. Client strings in
// template files never execute as JavaScript or enter event attributes.
// The classroom is modal. Loading the entire list behind it brings in
// several megabytes of portraits before a new player can start the quiz.
const lobbyPortraits=`  const showPortrait=img=>{
    if(!img.dataset.foeSrc||!img.isConnected)return;
    img.src=img.dataset.foeSrc;
    delete img.dataset.foeSrc;
    img.style.visibility='';
  };
  const portraits=window.IntersectionObserver&&new IntersectionObserver(rows=>{
    for(const entry of rows)if(entry.isIntersecting){
      portraits.unobserve(entry.target);
      if(!dialog.open)showPortrait(entry.target);
    }
  },{rootMargin:'140px 0px'});
  function queuePortraits(){
    if(portraits)portraits.disconnect();
    if(dialog.open)return;
    for(const image of content.querySelectorAll('img[data-foe-src]')){
      if(portraits)portraits.observe(image);
      else showPortrait(image);
    }
  }
  dialog.addEventListener('close',queuePortraits);
`
const paint="content.innerHTML=({lobby,battle:()=>uiMode==='table'?battleTable():battleClassic(),deck,shop,draft:expedition}[tab]||lobby)();"
export const cardUi=[
  ["  function render() {",lobbyPortraits+"  function render() {"],
  [paint,paint+"\n    requestAnimationFrame(queuePortraits);"],
  [`+'<img src="'+esc(o.portrait)+'" alt="'+esc(o.name)+'"><div><h3>`,
    `+'<img width="64" height="80" style="visibility:hidden" loading="lazy" decoding="async" data-foe-src="'+esc(o.portrait)+'" alt="'+esc(o.name)+'"><div><h3>`],
  [`<img src="img/fcg/stickers/'+String(id)`,`<img loading="lazy" decoding="async" src="img/fcg/stickers/'+String(id)`],
  ["const app = document.getElementById('fcg-app')",`const duelLabels=/* buffalo:duels */{};
  const line=(name,values={})=>esc(duelLabels[name]).replace(/\\{(\\w+)\\}/g,(_,k)=>values[k]);
  const app = document.getElementById('fcg-app')`],
  ["埃尔文·露比","'+line('ruby')+'"],
  ["保琳·斯诺","'+line('snow')+'"],
  ["第 '+m.turn+' 回合","'+line('turn',{turn:m.turn})+'"],
  ["第 '+num(m.turn)+' 回合","'+line('turn',{turn:num(m.turn)})+'"],
  ["第 '+r.layer+' / 5 层 · '+r.wins+' 胜","'+line('progress',{floor:r.layer,wins:r.wins})+'"],
  ["第 '+(r.circle+1)+' 圈 · 第 '+(r.pick+1)+' / 8 包","'+line('picks',{circle:r.circle+1,pack:r.pick+1})+'"],
  ["第 '+r.layer+' 层通过 · 胜利奖励三选一","'+line('passed',{floor:r.layer})+'"],
  ["第 '+r.layer+' 层 · 火光的另一端","'+line('versus',{floor:r.layer})+'"],
  ["进入第 '+r.layer+' 层战斗","'+line('host',{floor:r.layer})+'"],
  ["远征结束 · '+r.wins+' 胜","'+line('end',{wins:r.wins})+'"],
  ["r.wins+' 胜 · 永久卡片 '+r.cards.length+' 张 · 余烬印花 +'+r.embers+' · 入场花费 '+num(r.total_cost)+' 切糕","line('receipt',{wins:r.wins,cards:r.cards.length,stamps:r.embers,price:num(r.total_cost)})+'"],
  ["本次 '+r.wins+' 胜 · '+n+' 张永久卡片 · '+t.embers+' 枚余烬印花'","'+line('prize',{wins:r.wins,cards:n,stamps:t.embers})"],
  ["wins+' 胜 '+(t.deck+t.upgraded+t.rare)+' 张'","line('tier',{wins,cards:t.deck+t.upgraded+t.rare})"],
  ["t.rare+' 张稀有'","line('rare',{n:t.rare})"],
  ["t.upgraded+' 张升级'","line('upgraded',{n:t.upgraded})"],
  [".join('、')",".join(line('separator'))"],
  [".join('；')",".join(line('break'))"],
  ["'（含 '+guaranteed+' 保底）'","line('guarantee',{types:guaranteed})"],
  ["'（卡片含 '+guaranteed+' 保底）'","line('guarantee',{types:guaranteed})"],
  ["上次远征：'+state.last_reward.wins+' 胜，奖励已领取。","'+line('last',{wins:state.last_reward.wins})+'"],
  ["第 '+page+' / '+pages+' 页 · '+total+' 张 · 每页 '+pageSize+' 张","'+line('album',{page,pages,total,size:pageSize})+'"],
  ["共 '+r.cards.length+' 包 · 花费 '+num(r.total_cost)+' 切糕","'+line('bought',{amount:r.cards.length,price:num(r.total_cost)})+'"],
  ["已拥有 '+(state.collection[x.card]||0)+' 张'","'+line('held',{n:state.collection[x.card]||0})"],
  ["'一键领取今日剩余（'+amount+' 包）'","line('free',{amount})"],
  ["n+' 连 · '+price+' 切糕（'+(n===5?'9':'8')+'折）'","line(n===5?'bundle5':'bundle10',{price})"],
  ["colors[m.ai_color][0]+'色推演 · 第 '+esc(m.ai_gen)+' 世代","line('ai',{color:esc(colors[m.ai_color][0]),generation:esc(m.ai_gen)})+'"],
  ["余烬回收桶 · '+state.embers+' 枚印花","'+line('shop',{stamps:state.embers})+'"],
  ["colors[c.color][0]+'色能量 '+c.cost+'\"","line('curve',{color:esc(colors[c.color][0]),cost:c.cost})+'\""],
  ["25–100 张，同卡通常最多 7 张。普通与升级卡分别计算。","'+line('cardCap')+'"],
  // Preserve the voices and show the setup before the response, also on phones.
  ["function hosts(ruby,snow) {","function hosts(ruby,snow,snowFirst=false) {"],
  ["return '<div class=\"fcg-hosts\"><div class=\"fcg-host\"><img src=\"img/fcg/hosts/ruby.png\"","const first='<div class=\"fcg-host\"><img src=\"img/fcg/hosts/ruby.png\""],
  ["esc(ruby)+'</p></div></div><div class=\"fcg-host\">","esc(ruby)+'</p></div></div>';const second='<div class=\"fcg-host\">"],
  ["esc(snow)+'</p></div></div></div>';","esc(snow)+'</p></div></div>';return '<div class=\"fcg-hosts\">'+(snowFirst?second+first:first+second)+'</div>';"],
  ["hosts(l[2],l[1])","hosts(l[2],l[1],true)"]
]
