// Read the actual compiled rules. They contain identifiers and titles only.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {Catalog} from '../apps/server/catalog.ts'
import {olderSets,cardEvents} from '../packages/engine/audio.mjs'
import main from '../packages/rules/gamedata/cache/audio_1.mjs'
import old from '../packages/rules/gamedata/ruleset/YELLOWKNIFE/cache/audio_1.mjs'
import raid from '../packages/rules/gamedata/ruleset/RAIDCAGEDBIRD/cache/audio_1.mjs'
import axiom from '../packages/rules/gamedata/ruleset/LAIKAADVENT/cache/audio_1.mjs'
import cards from '../packages/rules/gamedata/ruleset/FCG/cache/audio_1.mjs'

const config=fn=>{
  const data={}
  fn({f:{defined:k=>k==='IN_GAME'},options:{},table:(file,key)=>JSON.parse(fs.readFileSync('resources/rules/'+file+'.json','utf8'))[key]},data)
  return data
}
export function audioDocument(){
  const source=config(main),bgm=source.bgmlist
  const catalog=new Catalog('.')
  const rows=[
    '# BUFFALO 本地配乐索引',
    '',
    '服务器可在没有音源时运行。播放列表只使用已安装的本地文件，不连接站外。清单按发布时的资源生成，曲名只用于核对。请仅安装可在本站播放和分发的授权音源。',
    '',
    '1. 在安装目录的 `public` 下创建 `audio` 目录。将音源放入其中，文件名区分大小写，编号不补零。文件会由网站公开提供。',
    '2. 表中以 `.mp3` 为例，同名 `.ogg` 也可以。请使用真正对应格式的文件。两种都有时优先 MP3。空文件、子目录、链接和未列出的编号不参与播放。',
    '3. 重启服务后刷新游戏。浏览器若限制自动播放，请在游戏中操作播放控件。替换同名文件后可清除浏览器和反向代理缓存。',
    '',
    '## 主房和其他房间',
    '',
    '主房和采用主房配置的模式使用 `BUFFALO`。'+olderSets.map(k=>'`'+k+'`').join('、')+' 沿用 0 至 123 号。若其中一张表需要单独配置，使用同编号的模式文件覆盖。例如 `YELLOWKNIFE-0.ogg` 只覆盖该模式的 0 号。124 至 132 号仅属于主房表。',
    '',
    '入场后的常规曲集为 `besynthed`。位置和剧情可切换曲集，事件优先。曲集对应关系可在 `resources/rules/模式/audio_1.json` 查看。单独添加一个音源不会让其他曲集使用它。',
    '',
    '| 文件名 | 曲集 | 曲名 |',
    '| --- | --- | --- |'
  ]
  const title=name=>{
    const names=new Set(['zh-Hans','en'].map(lang=>catalog.render(name,lang)))
    return [...names].join(' / ').replaceAll('|','\\|')
  }
  assert.equal(Object.keys(bgm).length,133)
  for(const other of [old,raid,axiom]){
    const {bgmlist}=config(other)
    for(let i=0;i<124;i++)assert.equal(bgmlist[i].name,bgm[i].name)
    assert.equal(bgmlist[124].name,'')
  }
  for(const [id,t] of Object.entries(bgm)){
    const tags=Object.keys(source.bgmbook).filter(k=>source.bgmbook[k].includes(Number(id)))
    assert.equal(t.url,'')
    rows.push('| BUFFALO-'+id+'.mp3 | '+(tags.join('、')||'预留')+' | '+title(t.name)+' |')
  }
  rows.push('','## FCG 牌室','','配乐编号独立。前五项随当前场景循环播放。后三项在原版中预留，可按需添加。未配置的事件继续使用场景配乐。','','| 文件名 | 场景或事件 | 用途 |','| --- | --- | --- |')
  for(const [id,t] of Object.entries(config(cards).bgm_Query)){
    rows.push('| FCG-'+id+'.mp3 | '+t.id+' | '+title(t.name)+' |')
  }
  const descriptions={opponent_20:'第 20 位对手（循环）',victory:'胜利结算（单次）',defeat:'落败结算（单次）'}
  for(const [k,id] of Object.entries(cardEvents))rows.push('| FCG-'+id+'.mp3 | '+k+' | '+descriptions[k]+' |')
  const file=rows.join('\n')+'\n'
  assert.doesNotMatch(file,/https?:|⟪|⟦/)
  return file
}
if(import.meta.main)fs.writeFileSync('deploy/AUDIO.md',audioDocument())
