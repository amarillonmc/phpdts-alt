import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'

const token=()=>randomBytes(12).toString('hex')
export async function openTable({send},name,language='en'){
  const html=await send(name,'fcg',undefined,{language})
  const m=html.match(/<script[^<>]*id="fcg-bootstrap"[^>]*>([\s\S]*?)<\/script>/)
  assert.ok(m,'no bootstrap')
  const {state:initial,csrf}=JSON.parse(m[1])
  assert.ok(initial.in_room)
  let state=initial
  const action=async(action,options={},repeat=false,expected=200)=>{
    const raw=JSON.stringify({action,csrf,token:token(),rev:state.rev,match:state.match?.id,turn:state.match?.turn,...options})
    const perform=async()=>send(name,'fcg',{},{raw,language,expected})
    const response=await perform()
    if(expected!==200){assert.ok(response.error,action);return response.error}
    assert.ok(response.state,action)
    state=response.state
    if(repeat){
      const copy=await perform()
      assert.equal(copy.state.match.id,state.match.id)
    }
    return state.match
  }
  return {get state(){return state},action,status:()=>action('status')}
}
