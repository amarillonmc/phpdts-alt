// Keep billing authoritative. BUFFALO discounts deep pulls only. The PHP
// client advertised the same discount on normal pulls but charged full price.
export const cityUi=[
  ["var catalog = boot.catalog || {};",String.raw`var catalog = boot.catalog || {};
  var cityLabels = /* buffalo:city */{};
  function cityText(key,data){
    return cityLabels[key].replace(/\{(\w+)\}/g,function(_,k){return String(data[k])})
  }
  function cityLine(key,data){return esc(cityText(key,data))}`],
  ["var hostNm = isRuby ? '埃尔文·露比' : '保琳·斯诺';","var hostNm = cityText(isRuby?'ruby':'snow');"],
  ["埃尔文·露比","' + cityLine('ruby') + '"],
  ["保琳·斯诺","' + cityLine('snow') + '"],
  ["区块算力：<strong","区块算力： <strong"],
  ["低保切糕：<strong","低保切糕： <strong"],
  ["限定衣橱研发进度：<strong","限定衣橱研发进度： <strong"],
  ["共鸣色：<strong","共鸣色： <strong"],
  ["外观基因码：<code","外观基因码： <code"],
  ["规模门槛：'","规模门槛： '"],
  ["入驻：'","入驻： '"],
  ["部位：'","部位： '"],
  [">+' + (state.rates ? (state.rates.budget_ph != null ? state.rates.budget_ph : (state.rates.budget_per_hour || 0)) : 0) + ' / 小时</strong>　|　",">' + cityLine('hourly',{n:state.rates.budget_ph??state.rates.budget_per_hour??0}) + '</strong><br>"],
  [">+' + (state.rates ? (state.rates.qiegao_ph != null ? state.rates.qiegao_ph : (state.rates.qiegao_per_hour || 0)) : 0) + ' / 小时</strong>（全城封顶 1.20/h，每日最多领 ' + state.qiegao_daily_cap + ' 切糕）　|　",">' + cityLine('hourly',{n:state.rates.qiegao_ph??state.rates.qiegao_per_hour??0}) + '</strong> (' + cityLine('limit',{rate:state.prices.hourly_cap,amount:state.qiegao_daily_cap}) + ')<br>"],
  ["(state.prices && state.prices.normal_pull) || 200","state.prices.normal_pull"],
  ["(state.prices && state.prices.deep_pull) || 30","state.prices.deep_pull"],
  ["Math.round(pNorm * 5 * 0.9)","pNorm * 5"],
  ["Math.round(pNorm * 10 * 0.8)","pNorm * 10"],
  ["'🏗 扩建 ' + ns + '×' + ns + ' (' + state.next_expand_cost + '算力)'","cityText('expand',{size:ns,cost:state.next_expand_cost})"],
  ["'免费单次钻探 (今日剩余' + freeLeft + ')' : ('单次钻探 (' + pNorm + ' 算力)')","cityText('remaining',{n:freeLeft}) : cityText('normal',{cost:pNorm})"],
  ["5连钻探 (' + norm5Cost + '算力)","' + cityLine('multi',{n:5,cost:norm5Cost}) + '"],
  ["10连钻探 (' + norm10Cost + '算力)","' + cityLine('multi',{n:10,cost:norm10Cost}) + '"],
  ["单次精钻 (' + pDeep + '切糕)","' + cityLine('deep',{cost:pDeep}) + '"],
  ["5连精钻 (' + deep5Cost + '切糕)","' + cityLine('deep5',{cost:deep5Cost}) + '"],
  ["10连精钻 (' + deep10Cost + '切糕·保底SR+)","' + cityLine('deep10',{cost:deep10Cost}) + '"],
  ["每次钻探固定产出 1 座建筑部件 + 1 只独立伴生小种火（互不绑定）","' + cityLine('drillYield') + '"],
  ["消耗湾城自产「区块算力」，每日享 1 次免费配额。","' + cityLine('standardDesc',{n:state.prices.daily_free}) + '"],
  ["消耗账户「切糕」，5连九折、10连八折且保底 SR+ 种火！","' + cityLine('deepDesc') + '"],
  ["第' + fs.gen + '代","' + cityLine('generation',{n:fs.gen}) + '"],
  ["' + fs.gen + '代","' + cityLine('generation',{n:fs.gen}) + '"],
  ["🧬 伴生种火遗传培育室 (2合1)","' + cityLine('breed') + '"],
  ["可选锁定亲代 A 的外观槽位（最多 2 项：第 1 项免费，锁定第 2 项耗费 ' + ((state.prices && state.prices.breed_lock2) || 250) + ' 算力）：","' + cityLine('lock',{cost:state.prices.breed_lock2}) + '"],
  ["((state.prices && state.prices.breed_lock2) || 250)","state.prices.breed_lock2"],
  ["state.prices.merge_costs[b.level] || 200","state.prices.merge_costs[b.level] ?? 200"],
  ["备注中文/昵称（最多12字）","' + cityLine('nickname') + '"],
  ["每局大房间入场仅消耗队首 1 份赐福，绝不叠加超模","' + cityLine('rule') + '"],
  ["📦 城内教育与市政建筑已产出 ' + ready.length + ' 份新赐福，点击顶部「一键收取产出」即可入库！","' + cityLine('ready',{n:ready.length}) + '"],
  ["指派白色「⚪器物」或蓝色「🔵秘仪」小种火入驻商业街区（或落成「下层」地下商业街），即可随时间累计衣橱研发进度，集齐 12 件湾城限定服饰！","' + cityLine('wardrobe',{n:Object.keys(pdPool).length}) + '"],
  ["+ '算力)","+ ' 算力)"]
]

// An accepted POST can lose its response. A retry of that POST refers to
// the same account-scoped receipt, including a ten-pull or a fusion.
export function cityTransport(script){
  const first=script.indexOf("fetch('build.php', {")
  const stop=script.indexOf('.then(function (res) {',first)
  const api=script.indexOf('function api(payload, onSuccess) {')
  if(api<0||first<api||stop<first||!script.slice(first,stop).includes('return r.json()'))throw Error('Missing city submission')
  const client=String.raw`var pendingCity = null;
  async function submitCity(payload){
    const body=JSON.stringify(payload)
    const headers={'Content-Type':'application/json'}
    if(payload.action!=='status'){
      if(!pendingCity||pendingCity.body!==body){
        const bytes=crypto.getRandomValues(new Uint8Array(16))
        pendingCity={body,key:Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('')}
      }
      headers['X-DTS-Request']=pendingCity.key
    }
    for(let i=0;i<2;i++){
      try{
        const res=await fetch('build.php',{method:'POST',credentials:'same-origin',headers,body,signal:AbortSignal.timeout(25000)})
        const result=await res.json()
        if(pendingCity?.body===body)pendingCity=null
        return result
      }catch(error){
        if(i||payload.action==='status')throw error
        await new Promise(resolve=>setTimeout(resolve,300))
      }
    }
  }

  `
  return script.slice(0,api)+client+script.slice(api,first)+'submitCity(payload)\n      '+script.slice(stop)
}
