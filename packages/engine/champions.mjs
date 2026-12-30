import {from} from './values.mjs'
import {term} from './events.mjs'

// Explicit public columns. A player row can include passwords, IP addresses,
// private class state, pending choices and other data which must never follow it.
export const snapshotColumns=`
  nick type endtime gd sNo icon club hp mhp sp msp ss mss att def pls lvl exp money bid inf
  rage pose tactic killnum killnum2 state wp wk wg wc wd wf teamID teamMate teamIcon
  wep wepk wepe weps arb arbk arbe arbs arh arhk arhe arhs ara arak arae aras arf arfk arfe arfs art artk arte arts
  itm0 itmk0 itme0 itms0 itm1 itmk1 itme1 itms1 itm2 itmk2 itme2 itms2 itm3 itmk3 itme3 itms3
  itm4 itmk4 itme4 itms4 itm5 itmk5 itme5 itms5 itm6 itmk6 itme6 itms6
  motto wmode vnum gtime gstime getime hdmg hdp hkill hkp
  wepsk arbsk arhsk arask arfsk artsk itmsk0 itmsk1 itmsk2 itmsk3 itmsk4 itmsk5 itmsk6
`.trim().split(/\s+/)

const routes=new Map([
  ['jiejin_v',[3,'E04']],['jiejin_Zv',[3,'E05']],
  ['jieli_phantom',[7,'E09']],['jieli_true',[7,'E10']]
])
function branch(wmode,route){
  const pair=routes.get(route)
  return pair?.[0]===Number(wmode)?pair[1]:null
}

export function champion(gid,name,data,gamevars){
  const row={gid,name}
  for(const column of snapshotColumns)row[column]=data[column]??''
  const route=gamevars?.ending_subroute
  if(branch(row.wmode,route))row.clbpara=JSON.stringify({ending_subroute:route})
  return from(row)
}

export function victoryLabel(fallback,wmode,metadata){
  if(!metadata)return fallback
  let route
  try{route=JSON.parse(metadata)?.ending_subroute}catch{return fallback}
  const code=branch(wmode,route)
  return code?term(code):fallback
}
