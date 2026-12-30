// Read-only input for parity testing and one-time generation. Never read a running installation.
import { execFileSync } from 'node:child_process'
import { mkdirSync, existsSync, writeFileSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
export const commit = 'f9b507c8e0b8f15c4abaec91c9982c7530642c29'
export const ref = resolve('.work/base')
const upstream = resolve(process.argv[2] || '../phpdts')
const git = (...args) => execFileSync('git', ['-c','safe.directory='+upstream.replaceAll('\\','/'), '-C', upstream,...args],{encoding:'utf8',maxBuffer:16777216})
if (git('show','-s','--format=%T',commit).trim() !== '30ba9f639b6302a9f82b18af2d0ab92d5245f2fa') throw Error('Wrong BUFFALO tree')
if(existsSync(ref+'/BASELINE')) {
 if(readFileSync(ref+'/BASELINE','utf8')!==commit) throw Error('Existing reference belongs to another version')
 console.log('Isolated BUFFALO reference already present.')
} else {
 mkdirSync(ref,{recursive:true})
 const out=resolve('.work/base.tar')
 git('archive','--format=tar','--output='+out,commit,'--','.',...['doc','pastlogs','state','tools','.cursor','test','gamedata/bak','gamedata/templates','bot/lock','gamedata/players.sql','gamedata/chat.sql','config.inc.php','gamedata/adminlog.php','gamedata/gameinfo.php','gamedata/process.lock','gamedata/combatinfo.php','gamedata/newsinfo.php','gamedata/banlist.list','gamedata/banlist.php','gamedata/systemmsg.htm','gamedata/adminmsg.htm'].map(x=>':(exclude,top)'+x))
 execFileSync('tar',['-xf',out,'-C',ref])
 writeFileSync(ref+'/BASELINE',commit)
 console.log('Reference isolated',commit)
}
// Read-only badge images for the upstream GLB comparison fixture.
if(!existsSync(ref+'/tools/showcase/insignia/rook.png')){
 const out=resolve('.work/badges.tar')
 git('archive','--format=tar','--output='+out,commit,'--','tools/showcase/insignia')
 execFileSync('tar',['-xf',out,'-C',ref])
}
