import {describe,it,expect} from 'vitest'
import {RuleContext} from '../packages/engine/context.mjs'
import userRules from '../packages/rules/include/user.func.mjs'

// The HTTP service resolves proxies. No second interpretation by game rules.
describe('room request identity',()=>{
  it.each(['192.0.2.17','2001:db8::17'])('keeps the host supplied address %s',ip=>{
    const c=new RuleContext({constants:{IN_GAME:true},
      globals:{cuser:'Visitor'},
      server:{REMOTE_ADDR:ip,HTTP_X_FORWARDED_FOR:'192.0.2.63',HTTP_CLIENT_IP:'192.0.2.78'}
    })
    userRules(c,c.globals)
    expect(c.f.real_ip()).toBe(ip)
    c.globals.cuser='Player'
    expect(c.f.real_ip()).toBe(ip)
  })
  it('keeps the authoritative binding even when loading the user module twice',()=>{
    const c=new RuleContext({constants:{IN_GAME:true},server:{REMOTE_ADDR:'192.0.2.1'},overrides:{real_ip:()=>'2001:db8::3'}})
    userRules(c,c.globals)
    userRules(c,c.globals)
    expect(c.f.real_ip()).toBe('2001:db8::3')
  })
})
