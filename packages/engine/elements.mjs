import {at,bool,int,keys,str} from './values.mjs'
import {event} from './events.mjs'

// Checked before indexing player resources. Repeated IDs are distinct
// ordered batches. The rule itself checks cumulative stock and the six-
// batch penalty, and the same function is used by direct game clients.
export function validBatches(ids,amounts){
  const indices=keys(ids)
  if(!indices.length||indices.length!==keys(amounts).length)return false
  return indices.every(i=>/^[0-5]$/.test(str(ids[i]))&&
    /^[1-9]\d*$/.test(str(amounts[i]))&&Number.isSafeInteger(Number(amounts[i])))
}

export function selection(data,descriptions){
  const fields=[]
  for(let i=0;i<6;i++){
    const name=at(descriptions,i)
    const spoken=str(name).replace(/<[^>]*>/g,'').replaceAll('"','&quot;')
    const n=int(data['element'+i])
    if(!(n>0))continue
    fields.push(`<div class="element-bin">
      <label id="edesc${i}" for="e${i}num">${name}</label>
      <input type="hidden" id="maxe${i}num" value="${n}">
      <input type="number" id="e${i}num" min="0" max="${n}" value="${n}" step="1" inputmode="numeric"
        aria-label="${event('elementCount',{element:spoken})}" aria-describedby="estock${i}">
      <span class="element-stock" id="estock${i}">/ ${n}</span>
      <input type="button" class="cmdbutton" onclick="AddElementsToList(${i},$('e${i}num').value)" value="⟪012037⟫" aria-describedby="edesc${i}">
    </div>`)
  }
  return `<input type="hidden" name="mode" value="itemmain"><input type="hidden" id="command" name="command" value="menu">
  <input type="hidden" id="emixlist" name="emixlist" value=""><input type="hidden" id="emixnums" name="emixnums" value="">
  <div class="element-plan" data-limit="${event('elementLimit')}" data-stock="${event('elementShort')}"
       data-quick="${event('elementQuickShort')}" data-invalid="${event('elementInvalid')}">
    <div>⟪012034⟫<br>⟪012035⟫</div>
    <div class="grey">${event('elementSlots')}</div>
    <div class="emixpage">${fields.join('')||'<p>'+event('elementPouch')+'</p>'}</div>
    <div id="emixinfotop" hidden>
      <span class="yellow">⟪012036⟫</span>
      <div id="emixinfo" aria-live="polite"></div>
      <button type="button" class="cmdbutton" onclick="removeElements(false)">${event('elementUndo')}</button>
      <button type="button" class="cmdbutton" onclick="removeElements(true)">${event('elementReset')}</button>
    </div>
    <div class="red" role="alert" id="element-alert"></div>`
}
export function settings(cap,quick){
  const action=bool(quick)?`<section class="element-quick"><strong class="yellow">⟪012039⟫</strong><br>
    <span class="grey">${event('elementQuick')}</span><br>${str(quick)}</section>`:''
  return `${action}
    <section><strong class="yellow">⟪012040⟫</strong>
      <p>${event('elementNumerology')}</p><p>${event('elementOddEven')}</p>
    </section>
    <section>
      <input type="hidden" id="emax" name="emax" value="${int(cap)}">
      <label><input type="checkbox" id="change_emax" name="change_emax" value="1">
        <strong class="yellow">⟪012050⟫</strong> <span class="grey">⟪012051⟫</span></label>
      <label for="emitme_max_r">${event('elementTotal')}</label>
      <input type="range" class="range" id="emitme_max_r" name="emixitmemax" min="1" max="100" value="100" oninput="getEmitmeR(1)">
      <div class="yellow">${event('elementMax',{cap:'<span id="s_emitme_max">'+int(cap)+'</span>'})}</div>
      <p class="grey">${event('elementCapHint')}</p>
    </section>
    <section>
      <label><input type="checkbox" id="change_emr" name="change_emr" value="1">
        <strong class="yellow">⟪012062⟫</strong> <span class="grey">⟪012051⟫</span></label>
      <label for="emitme_r">${event('elementAdjust')}</label>
      <input type="range" class="range" id="emitme_r" name="emixitmer" min="2" max="98" value="55" oninput="getEmitmeR(0)">
      <div class="yellow">${event('elementRatio',{effect:'<span id="s_emitme_r">55</span>',uses:'<span id="s_emitms_r">45</span>'})}</div>
      <span id="sr_warning" role="status" class="red" hidden>${event('elementVariation')}</span>
    </section>
    <input type="button" class="cmdbutton" id="zz" name="submit" value="[Z]⟪011508⟫"
      onclick="if(validateElements()){itemmixchooser();$('command').value='elementmix';postCmd('gamecmd','command.php');this.disabled=true;}">
    <input type="button" class="cmdbutton" id="x" name="submit" value="[X]⟪012068⟫"
      onclick="postCmd('gamecmd','command.php');this.disabled=true;">
  </div>`
}
