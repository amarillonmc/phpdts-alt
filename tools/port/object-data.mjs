// Migration-only mapping from the fixed BUFFALO input. Once allocated, IDs
// are retained even if the captions are corrected or replaced in every locale.
import fs from 'node:fs'
import {read} from './files.mjs'
export const originals=JSON.parse(fs.readFileSync(new URL('object-names.json',import.meta.url),'utf8'))
export const banks={}
for(const [id,key] of Object.entries(originals))(banks[id[0]]??=new Map()).set(key,id)
export const token=id=>id?'⟦'+id+'⟧':''
export const ref=(kind,key)=>token(banks[kind]?.get(key))
export const songCard=key=>key?.[0]==='【'&&key.endsWith('】')&&banks.s.has(key.slice(1,-1))?'【'+ref('s',key.slice(1,-1))+'】':''
export const ingredientBase=caption=>caption.replace(/^★幻影·/,'').replace(/贪食的|锋利的|电气|毒性|-改/g,'').replaceAll('钉棍棒','棍棒')
export function item(key){
  if(typeof key!=='string')return ''
  if(key==='Iku <a>Fever!!</a>')key='Iku Fever!!'
  const card=songCard(key)
  if(card)return card
  if(key.trim()!==key&&banks.i.has(key.trim()))return key.replace(key.trim(),()=>item(key.trim()))
  const upgrade=/^(.*)(\[\+\d+\])$/.exec(key)
  if(upgrade&&banks.i.has(upgrade[1]))return ref('i',upgrade[1])+upgrade[2]
  return ref('i',key)
}
export const traits=new Map(Object.entries({
 '钉':'nail','棍棒':'club','磨刀石':'whetstone','针线包':'sewingKit','阔剑':'broadsword',
 '无面黑袍剪影':'faceless','宇宙公理之齿轮':'axiomGear','【歌单】':'songbook','妖精羽翼·':'fairyWings',
 '方块':'cube','宝石方块':'jewelCube','姜太公的直钩':'sageHook','直钩':'straightHook','拖网':'trawl',
 '钓竿':'rod','钓鱼竿':'fishingRod','小黄的钓鱼竿':'yellowRod','小黄的草帽':'yellowHat','小黄的行军靴':'yellowBoots',
 '提示纸条':'hintSlip','溶剂SCP-294':'solution294','RP回复设备':'rpRestorer','锋利的':'sharpened','-改':'modified',
 '宝石』':'jewel','永恒之':'eternal','-仮':'replica','★幻影·':'phantom','小黄的':'yellowSet',
 '电池':'battery','湾城通票':'bayPass','请柬':'invitation','解离凭证':'phasePass','拳':'fist','义肢':'prosthesis',
 '镇静':'sedative','酒':'alcohol','伏特加':'vodka','电气':'electric','毒性':'toxic','贪食的':'voracious',
 '静流':'shizuru','蒸汽羊':'steamSheep','米娜':'mina','白神':'shirakami','白凰':'whitePhoenix','SANMA_TK':'sanma',
 'HOROU':'horou','ORIHIME':'orihime','SAYA':'saya','☢':'radioactive','◆':'seed1','✦':'seed2','★':'seed3',
 '☾':'seed4','☼':'seed5','■':'marked','（＊）':'hiddenIngredient','Query failed':'dbError','按钮':'button','KEY男':'keyTitle'
}))
export const patterns=new Map(Object.entries({
 '药|针|绷带|急救|试剂':'medicine',
 '饼干|甜|糖|巧克|蛋糕|布丁|团子|奶茶|汽水|果汁|可乐|冰淇淋|点心|果冻|薯片|饮料|咖啡|奶':'snack',
 '钥匙|半身像|小黄|咏叹调|覆唱诗|碎片|呼唤器|挑战者|破灭|代码':'protectedDrop',
 '钉$':'nailConsumable','钉\\[':'nailEnhanced'
}))
const elevator='gamedata/ruleset/ELEVATOR/'
const themes=read(elevator+'include/elevator.loot.php').split('function elevator_pool_loot')[0]
const quests=read(elevator+'questcfg_1.php')
export const selectors=new Map()
for(const x of [...themes.matchAll(/'([^'\n]+?\|[^'\n]+?)'/gu),...quests.matchAll(/'names'\s*=>\s*'([^']+)'/gu)]){
  if(!selectors.has(x[1]))selectors.set(x[1],'elevatorPool'+(selectors.size+1))
}
export function csvData(file,text){
  const key=file.split('/').at(-1)
  const lines=text.split('\n')
  for(let i=0;i<lines.length;i++){
    const row=lines[i]
    if(!row.trim()||/^\s*(?:\/\/|#)/.test(row))continue
    const a=row.split(',')
    if(a.length<2)continue
    if(key.startsWith('shopitem_')&&(!a[0]||a[0]==='0')){
      const extra={'弹药和箭矢':'017078','七日送行':'017085','湾城黑市':'011912'}
      a[4]=item(a[4])||(extra[a[4]]?'⟪'+extra[a[4]]+'⟫':a[4])
      lines[i]=a.join(',')
      continue
    }
    const columns=key.startsWith('shopitem_')?[4]:key.startsWith('mapitem_')?[3]:key.startsWith('wepchange_')?[0,1]:[0]
    for(const k of columns)if(a[k])a[k]=item(a[k])||a[k]
    if(key.startsWith('synitem_'))for(let j=6;j<a.length;j++)a[j]=a[j].split('+').map(s=>item(s)||s).join('+')
    lines[i]=a.join(',')
  }
  return lines.join('\n')
}
export function elevatorItems(raw){
  const all=JSON.parse(raw)
  for(const entry of Object.values(all)){
    const id=item(entry.name)
    if(!id)throw Error('Missing elevator item '+entry.name)
    entry.name=id
  }
  return JSON.stringify(all,null,2)+'\n'
}
