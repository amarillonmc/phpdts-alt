import {describe,expect,it} from 'vitest'
import fs from 'node:fs'
import {deleteRow,insertCopy,splitRow,tableRows,tableText} from '../packages/protocol/resource-table.ts'

describe('editor and BUFFALO positional tables',()=>{
  const manifest:Record<string,{file:string}>=JSON.parse(fs.readFileSync('resources/index.json','utf8'))
  const files=Object.values(manifest).map(row=>row.file).filter(f=>f.endsWith('.csv'))
  it('covers the pinned file set',()=>expect(files).toHaveLength(81))
  it.each(files)('preserves %s without rewriting whitespace or empty fields',file=>{
    const raw=fs.readFileSync('resources/'+file,'utf8')
    const data=tableRows(raw)
    expect(tableText(data)).toBe(raw)
    const index=data.findIndex(row=>row.length>1)
    if(index>=0){
      insertCopy(data,index)
      expect(data[index]).toEqual(data[index+2])
      deleteRow(data,index)
      expect(tableText(data)).toBe(raw)
    }
  })
  it('keeps structured F99 parameters together',()=>{
    const fields=splitRow('item,WG,20,4,,{"AddDamageRaw":100,"AddDamagePercentage":10},')
    expect(fields[5]).toBe('{"AddDamageRaw":100,"AddDamagePercentage":10}')
    expect(fields[6]).toBe('')
  })
  it('roundtrips mixed newlines and a last row without EOL',()=>{
    const raw='# notes\r\nr1,,2,\r\n\nr2,88,,'
    const rows=tableRows(raw)
    expect(tableText(rows)).toBe(raw)
    insertCopy(rows,6)
    deleteRow(rows,6)
    expect(tableText(rows)).toBe(raw)
  })
})
