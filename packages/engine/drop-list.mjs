import {int,str,bool} from './values.mjs'
import {event} from './events.mjs'

const option=(key,name)=>`<option value="${key}">${name}</option>`
const waveText=wave=>wave===0?event('dropAtStart'):wave===99?event('dropEveryWave'):event('dropAtWave',{wave})
export class DropTable{
  places=new Map()
  waves=new Set()
  count=0
  constructor(labels){this.labels=labels}
  row($){
    const place=int($.imap),wave=int($.iarea)
    this.places.set(place,str($.pls_label))
    this.waves.add(wave)
    const group=this.count%32===0?(this.count?'</tbody><tbody>':'<tbody>'):''
    this.count++
    return group+`<tr data-p="${place}" data-w="${wave}">`
  }
  finish(rows){
    const order=(a,b)=>a-b
    const places=Array.from(this.places.keys()).sort(order).map(id=>option(id,this.places.get(id))).join('')
    const waves=Array.from(this.waves).sort(order).map(id=>option(id,waveText(id))).join('')
    return `<form id="bf-drop-filter" hidden role="search" autocomplete="off">
      <label><span>${event('dropFilter')}</span><input type="search" name="query" maxlength="96" placeholder="${event('dropQuery')}"></label>
      <label><span>${this.labels[0]}</span><select name="place">${option('',event('dropAllPlaces'))}${places}</select></label>
      <label><span>${this.labels[5]}</span><select name="wave">${option('',event('dropAllWaves'))}${waves}</select></label>
      <button type="reset">${event('dropReset')}</button>
      <output aria-live="polite" aria-label="${event('dropShown')}"><b>${this.count}</b> / ${this.count}</output>
    </form>
    <p id="bf-drop-none" role="status" hidden>${event('dropNoMatch')}</p>
    <table id="bf-drop-table" aria-labelledby="bf-drop-name"><thead><tr>${this.labels.map((name,i)=>`<th scope="col" id="drop-col-${i}">${name}</th>`).join('')}</tr></thead>${rows}${this.count?'</tbody>':''}</table>`
  }
}

export function dropGuide(c,$){
  const closing=c.options.language==='en'?')':'）'
  const room=bool($.help_ruleset_name)?'⟪015422⟫'+str($.help_ruleset_name)+closing:'⟪015423⟫'
  c.emit(`<section class="bf-drops">
  <header><h1 id="bf-drop-name">⟪008697⟫ ⟪015421⟫ <small>${room}</small></h1>
   <a href="help.php#guide-19">${event('dropRecipe')} <span aria-hidden="true">↗</span></a></header>
  <div class="bf-drop-intro"><p>⟪015424⟫</p>
  <p>⟪015425⟫ ⟪015426⟫<span class="yellow">⟪015427⟫</span>⟪015428⟫<a href="help.php#guide-19">⟪015429⟫</a>⟪015430⟫<span class="yellow">⟪015431⟫</span>⟪015432⟫</p></div>`,
  $.itemhelpinfo,
  `<form name="backindex" action="help.php" method="get"><button type="submit">⟪015433⟫</button></form></section>`)
}
