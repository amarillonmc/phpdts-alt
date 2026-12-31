import {int,str,from,list,at} from './values.mjs'
import {event} from './events.mjs'
const weekdays=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const months=['January','February','March','April','May','June','July','August','September','October','November','December']
const two=n=>(''+n).padStart(2,'0')
// Both the calendar suffix and Sunday are written 日 in the source.
// Keep only the weekday as a translatable label inside the date.
export function arenaDate(data){
  return event('arenaDate',{month:two(int(data.month)),day:two(int(data.day)),
    weekday:str(at(data.week,str(data.wday))),hour:two(int(data.hour)),minute:two(int(data.min))})
}
function values(ts){
  const d=new Date(int(ts)*1000),year=d.getUTCFullYear(),mon=d.getUTCMonth()+1,wday=d.getUTCDay()
  const day=d.getUTCDate(),hours=d.getUTCHours(),minutes=d.getUTCMinutes(),seconds=d.getUTCSeconds()
  const yday=Math.floor((d-Date.UTC(year,0,1))/86400000)
  return {year,mon,wday,mday:day,hours,minutes,seconds,yday,weekday:weekdays[wday],month:months[mon-1]}
}
function format(fmt,ts){
  const {year,mon,wday,mday,hours,minutes,seconds,yday,weekday,month}=values(ts)
  const vars={
    Y:year,y:(''+year).slice(-2),w:wday,N:wday||7,z:yday,m:two(mon),n:mon,F:month,M:month.slice(0,3),
    j:mday,d:two(mday),l:weekday,D:weekday.slice(0,3),
    H:two(hours),G:hours,g:hours%12||12,h:two(hours%12||12),i:two(minutes),s:two(seconds),
    a:hours<12?'am':'pm',A:hours<12?'AM':'PM',U:int(ts),t:new Date(Date.UTC(year,mon,0)).getUTCDate(),
    T:'GMT',Z:0,P:'+00:00',O:'+0000',c:new Date(int(ts)*1000).toISOString().replace('.000Z','+00:00')
  }
  return str(fmt).replace(/\\.|[A-Za-z]/g,m=>m[0]==='\\'?m[1]:vars[m]??m)
}
export function time(c){
  // The rules apply the arena's configured UTC offset themselves.
  const now=()=>Math.floor(c.clock()/1000)
  // A localized date pattern is a whole label. Keep the game-local numeric
  // components until the response or recording is viewed in a language.
  const date=(fmt,ts=now())=>/^⟪\d{6}⟫$/.test(str(fmt))?
    str(fmt)+'~'+format('YmdHis',ts)+'~':format(fmt,ts)
  return {
    date,gmdate:date,time:now,
    microtime:(float=false)=>{
      const t=c.clock()/1000
      return float?t:(t%1).toFixed(8)+' '+Math.floor(t)
    },
    mktime:(h,i,s,m,d,y)=>{
      const def=values(now())
      y=int(y??def.year)
      if(y>=0&&y<70)y+=2000
      else if(y>=70&&y<=100)y+=1900
      return Math.floor(Date.UTC(y,int(m??def.mon)-1,int(d??def.mday),int(h??def.hours),int(i??def.minutes),int(s??def.seconds))/1000)
    },
    getdate:(ts=now())=>from({...values(ts),0:int(ts)}),
    localtime:(ts=now(),assoc=false)=>{
      const {seconds,minutes,hours,mday,mon,year,wday,yday}=values(ts)
      const row={tm_sec:seconds,tm_min:minutes,tm_hour:hours,tm_mday:mday,tm_mon:mon-1,tm_year:year-1900,tm_wday:wday,tm_yday:yday,tm_isdst:0}
      return assoc?from(row):list(Object.values(row))
    },
    date_default_timezone_set:()=>true
  }
}
