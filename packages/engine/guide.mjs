// These two published reference sections are built from the room's rules and
// dummy characters. Never retain a context, live actor, account, page header,
// mailbox, room status, CSRF field or player contribution in this cache.
export class GuideSections {
  #entries=new Map()
  #key($,section){
    return JSON.stringify([section,$.help_ruleset_id??'',!!$.help_ending_v2,$.gamecfg])
  }
  clear(){this.#entries.clear()}
  hasRoster($){return this.#entries.has(this.#key($,'npchelp'))}
  attach(resources){
    for(const section of ['npchelp','skillhelp']){
      const id='gamedata/templates/1_'+section+'.tpl.php'
      const render=resources.modules.get(id)
      if(!render)throw Error('Missing guide section '+section)
      resources.extensions.set(id,(c,$)=>{
        if(c.options.guide!==this)return render(c,$)
        const key=this.#key($,section)
        let text=this.#entries.get(key)
        if(text==null){
          // Capture after successful rendering. A throw cannot leave a
          // truncated reference table for subsequent visitors.
          const buffer=[]
          c.buffers.push(buffer)
          try{render(c,$)}finally{c.buffers.pop()}
          text=buffer.join('')
          if(this.#entries.size>=40)this.#entries.delete(this.#entries.keys().next().value)
          this.#entries.set(key,text)
        }
        c.emit(text)
        return 1
      })
    }
  }
}
