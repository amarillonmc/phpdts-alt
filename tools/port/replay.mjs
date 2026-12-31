// Attach the displayed stats at the same scope as their native renderer.
// Fail the conversion if a renderer moves rather than silently losing data.
const renderers=new Map([
  ['ANOTHER/include/another.ui.php',['anotherView','$.weather = R.copy',1]],
  ['ELEVATOR/include/elevator.ui.php',['elevatorView','$.state = R.copy(R.at(R.dict(["idle"',1]],
  ['FLASH/include/flash.ui.php',['flashView','</p><template id=\\"flash-quest-source\\">',0]]
])
export function replayViews(file,code){
  if(file==='include/system.func.php'){
    // A longer-running match may need a new global winner number after a
    // different room has finished. Remember the number used on admission
    // until rs_game clears gamevars, so private film IDs are immutable.
    const number='$.gamenum = R.add($.db.result($.result, 0), 1);'
    if(code.split(number).length!==2)throw Error('Missing winner renumbering')
    return code.replace(number,()=>number+
      '\n        R.child(R.slot(c.globals, "gamevars"), "replayOrigin").value = $.rec_gamenum;')
  }
  if(file==='fcg.php'){
    const source='R.copy(c.f.fcg_request($.input, $.now))'
    if(!code.includes(source))throw Error('Missing public FCG status')
    return code.replace(source,'($.fcg_state = '+source+')')
  }
  if(file==='include/game/item.ending.php'){
    const line=code.split('\n').find(l=>l.includes('R.alias(R.slot($, "itm"),'))
    if(!line)throw Error('Missing ending item')
    return code.replace(line,()=>line+'\n      c.replayEndingItem = R.str($.itm);')
  }
  // Bind the result at the renderer. The rest of a journal contains
  // navigation, other people's standings and, sometimes, older matches.
  // Only cards that are presented to the player. The rest of the panel
  // includes private notes, trades, lockers and other passengers' scores.
  function recap(anchor){
    if(code.split(anchor).length!==2)throw Error('Missing lift replay region '+anchor)
    code=code.replace(anchor,()=>anchor.replace('el-card','el-card el-recap'))
  }
  if(file==='gamedata/ruleset/ELEVATOR/include/elevator.curses.php'){
    const anchor='R.remove($.s, "endless_step");'
    if(code.split(anchor).length!==2)throw Error('Missing accepted gift')
    code=code.replace(anchor,()=>anchor+
      '\n      c.liftChoice = {depth:R.int($.offer.depth), choice:1+R.int($.choice), text:c.f.elevator_skill_description($.offer.choices[$.choice])};')
  }
  if(file==='gamedata/ruleset/ELEVATOR/include/elevator.actions.php'){
    const anchor='c.f.elevator_fireseed(R.slot($, "e"), R.slot($, "p"), $.arg, $.at);'
    if(code.split(anchor).length!==2)throw Error('Missing accepted answer')
    code=code.replace(anchor,()=>anchor+
      '\n        c.liftChoice = {step:R.int($.s.riddle_step),letter:"ABCD"[R.int($.arg)]};')
  }
  if(file==='gamedata/ruleset/ELEVATOR/include/elevator.ui.php'){
    recap('<div class=\\"el-card\\">");')
    recap('<div class=\\"el-card\\"><h3>⟪008573⟫')
    recap('<section class=\\"el-card\\"><h3>⟪000284⟫')
    recap('<section class=\\"el-card el-event\\">')
    const line=code.split('\n').find(l=>l.includes('c.f.elevator_html($.heading)')&&l.includes('$.afterglow'))
    if(!line?.trim().startsWith('c.emit(')||!line.endsWith(');'))throw Error('Missing elevator result')
    const result=line.trim().slice('c.emit('.length,-2)
    code=code.replace(line,()=>[
      '        const report = '+result+';',
      '        if ($.result.round_id && $.result.round_id === $.gamevars.elevator?.round) c.replayEnding = report;',
      '        c.emit(report);'
    ].join('\n'))
  }
  if(file==='gamedata/ruleset/FLASH/include/ruleset.func.php'){
    const line=code.split('\n').find(l=>l.includes('$.flash_body = ')&&l.includes('c.f.flash_html($.etitle)'))
    if(!line?.includes('$.extras')||!line.includes('<p><a href='))throw Error('Missing flash result')
    return code.replace(line,()=>line+'\n        c.replayEnding = $.flash_body.slice(0, $.flash_body.lastIndexOf("<p><a href="));')
  }
  const render=renderers.get(file.replace(/^gamedata\/ruleset\//,''))
  if(!render)return code
  const [fn,anchor,after]=render
  const lines=code.split('\n')
  const index=lines.findIndex(l=>l.includes(anchor))
  if(index<0||lines.findLastIndex(l=>l.includes(anchor))!==index)throw Error('Replay scope changed in '+file)
  const pad=lines[index].match(/^\s*/)[0]
  lines.splice(index+after,0,pad+fn+'(c, $);')
  return 'import {'+fn+'} from "../../../../../engine/replay-view.mjs"\n'+lines.join('\n')
}
