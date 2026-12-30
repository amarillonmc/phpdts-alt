import fs from 'node:fs'
import {locationStill} from '../../packages/engine/scenes.mjs'
import {cardUi} from './card-ui.mjs'
import {cityUi} from './city-ui.mjs'
import {read} from './files.mjs'
function replace(source,edits){
  for(const [a,b] of edits){
    if(!source.includes(a))throw Error('Missing client boundary '+a.slice(0,39))
    source=source.replaceAll(a,b)
  }
  return source
}
const other='gamedata/ruleset/ANOTHER/assets/another'
const mapCode=fs.readFileSync('apps/web/another-map.js','utf8')
fs.writeFileSync('public/'+other+'.css',read(other+'.css')+'\n'+fs.readFileSync('apps/web/another-map.css','utf8'))
fs.writeFileSync('public/'+other+'.js',replace(read(other+'.js'),[
  ["    let busy = false;",mapCode+"\n    let busy = false;"],
  ["const scroll = window.scrollY;","const scroll = window.scrollY;\n        const mapLeft=document.querySelector('#an-full-map[open] .an-map-scroll')?.scrollLeft;"],
  ['restoreDrafts(); resetClock();',"layoutAnMap(document.getElementById('an-full-map'),mapLeft);\n        restoreDrafts(); resetClock();"]
]))
const base='public/include/'
fs.writeFileSync(base+'build/build.css',read('include/build/build.css')+'\n'+fs.readFileSync('apps/web/city.css','utf8'))
fs.writeFileSync(base+'build/build.js',replace(read('include/build/build.js'),[
  ...cityUi,
  ["ev.speaker === '露比' || ev.host === 'ruby'","ev.host === 'ruby'"]
]))
const game=read('include/game20130526.js')
const controls=game.slice(0,game.indexOf('function selectRecordedFile()'))+game.slice(game.indexOf('// 辅助技能按钮'))
if(controls.length>=game.length||!controls.includes('bskill_c25_net'))throw Error('Missing gameplay controls')
fs.writeFileSync(base+'game20130526.js',replace(controls,[
  ["(scene || locationId) + '.jpg'","locationStill(locationId,scene) + '.jpg'"],
  ['var changeLocationVideo;',locationStill.toString()+'\nvar changeLocationVideo;'],
  ['setTimeout("updateTime(t,tm)",1000)','setTimeout(function(){updateTime(t,tm)},1000)'],
  ['setInterval("demiSecTimer()",itv)','setInterval(demiSecTimer,itv)'],
  [`setTimeout("chat('news',rtime)",rtime)`,`setTimeout(function(){chat('news',rtime)},rtime)`],
  [`setTimeout("chat('ref',rtime)",rtime)`,`setTimeout(function(){chat('ref',rtime)},rtime)`],
  [`$('gbgm').src = bgmlist[nowbgm].url;`,`if(bgmlist[nowbgm].url) $('gbgm').src=bgmlist[nowbgm].url; else $('gbgm').removeAttribute('src');`]
]))
fs.writeFileSync(base+'json.js',`// JSON replies are data. Never execute them as script.
Object.defineProperty(String.prototype,'parseJSON',{
  configurable:true,enumerable:false,value:function(){return JSON.parse(String(this))}
})
`)
const common=read('include/common.js')
fs.writeFileSync(base+'common.js',common.slice(0,common.indexOf('function dtsSwitchUiMode(mode)'))+
  `function dtsSwitchUiMode(mode) {
    window.buffaloPreference({skin:mode==='mobile'?'mobile':'classic'})
    return false
  }
`)

// Highlighting follows the rule flags, independently of editable keyword labels.
fs.writeFileSync(base+'fcg/fcg.js',replace(read('include/fcg/fcg.js'),[
  ...cardUi,
  ["c.keywords.some(k=>['连击','余韵','极意','奇迹','囤积'].includes(k))","c.unlocks"],
  ["boot.cards[id].keywords.includes('伏击')","boot.cards[id].ambush"],
  ["a.localeCompare(b,'zh-CN')","a.localeCompare(b,document.documentElement.lang||'en')"],
  ["const keywordEntries={};","const keywordEntries=Object.create(null);"],
  ["key.includes(query)||keywordEntries[key]","key.toLocaleLowerCase().includes(query)||keywordEntries[key]"]
]))

// The static tail is shared by Classic, Nouveau and mobile. Leave all mutable
// state and generated controls in the view. Keep the public global function
// names used by buttons, and keep Unicode for the label extraction step.
const {transformSync}=await import('esbuild')
const panel=read('templates/default/slidingpanel.htm')
const tail=panel.slice(panel.indexOf('<style>'))
const sections=tail.match(/^<style>([\s\S]+?)<\/style>\s*<script>([\s\S]+?)<\/script>\s*$/)
if(!sections||/<!--\{|\{\$|<\?/.test(tail))throw Error('Non-static panel resource')
// Separate counts and buttons from the locale's word order. The server
// substitutes the shared, editable multilingual panel text after minification.
function replacePanelPart(input,start,end,body){
  const i=input.indexOf(start),j=input.indexOf(end,i+1)
  if(i<0||j<=i)throw Error('Missing panel fragment '+start)
  return input.slice(0,i)+body+'\n    '+input.slice(j)
}
let script=replacePanelPart(sections[2],'function sisSyncOrderSilent(','function sisMoveSegment(',
  fs.readFileSync('apps/web/song-panel.js','utf8'))
script=replacePanelPart(script,'var shopText = usedShop.length','if (segs.length === 0)',
  'var html = songPanelSummary(mainCount,extraCount,usedShop);')
script=replace(script,[['onclick="sisCmd(', 'onclick="songPanelCommand(']])
const panelStyles=sections[1]+'\n'+fs.readFileSync('apps/web/song-panel.css','utf8')
for(const [loader,text] of [['css',panelStyles],['js',script]]){
  const result=transformSync(text,{
    loader,charset:'utf8',target:'es2020',minifySyntax:true,minifyWhitespace:true,
    legalComments:'none',...(loader==='js'?{drop:['console','debugger']}:{}),
  })
  fs.writeFileSync('public/shell/panel.'+loader,result.code)
}
