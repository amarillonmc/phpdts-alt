import {describe,expect,it} from 'vitest'
import {recipeLink,recipeTarget} from '../packages/engine/recipes.mjs'
import {from} from '../packages/engine/values.mjs'
const basic='⟦i00600⟧',mixed='⟦m00001⟧⟦i00600⟧[+5]',crafted='Ada’s Trophy⟬r28⟭',hidden='Hidden⟬r33⟭'
const room={
  objects:{data:new Set(['i00600'])},
  f:{get_mixinfo:()=>from([
    {class:'normal',stuff:[mixed,basic],result:[crafted]},
    {class:'hidden',stuff:[basic],result:[hidden]}
  ])}
}
describe('crafting links',()=>{
  it('keeps canonical, submitted and compound ingredient names out of scripts',()=>{
    for(const text of [basic,mixed,crafted]){
      const key=recipeLink(text)
      expect(key).toMatch(/^@[irx][a-zA-Z0-9_-]+$/)
      expect(recipeTarget(room,key)).toBe(text)
    }
    expect(recipeLink(basic)).toBe('@i00600')
    expect(recipeLink(crafted)).toBe('@r28')
  })
  it('ignores withdrawn, hidden, forged and malformed inputs',()=>{
    for(const key of [recipeLink(hidden),recipeLink('not in public recipes'),'@r29','@i99999',
      null,'@i00600!','Battery','unknown',[],{key:basic},'@x'+'Q'.repeat(2049)]){
      expect(recipeTarget(room,key)).toBe('')
    }
  })
})
