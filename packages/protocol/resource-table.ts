// BUFFALO tables use positional fields. Preserve their original trailing
// columns, line endings and nested JSON, including commas inside f99 modifiers.
export const objectColumns=['objectRef','itemCode','itemPower','itemLife','itemFlags']
const tables:Record<string,string[]>={
  mapitem:['zoneIndex','mapIndex','spawnCount',...objectColumns,'parameters'],
  shopitem:['category','stock','price','zoneIndex',...objectColumns,'parameters'],
  overlay:[...objectColumns,'starRank','requiredCount'],
  synitem:[...objectColumns,'starRank','recipePart','recipePart'],
  wepchange:['sourceItem',...objectColumns,'parameters']
}
export function columnsFor(file:string){
  const key=file.split('/').at(-1)?.replace(/_\d+\.csv$/,'')??''
  return tables[key]??[...objectColumns,'parameters']
}
export function splitRow(row:string){
  const values:string[]=[]
  let string=false,escaped=false,depth=0,start=0
  for(let i=0;i<row.length;i++){
    const ch=row[i]
    if(string){
      if(escaped)escaped=false
      else if(ch==='\\')escaped=true
      else if(ch==='"')string=false
    }else if(ch==='"'&&depth)string=true
    else if(ch==='{'||ch==='[')depth++
    else if((ch==='}'||ch===']')&&depth)depth--
    else if(ch===','&&!depth){values.push(row.slice(start,i));start=i+1}
  }
  values.push(row.slice(start))
  return values
}
export function tableRows(text:string){
  return text.split(/(\r?\n)/).map((part,i)=>i%2||!part.trim()||/^\s*(?:#|\/\/)/.test(part)?[part]:splitRow(part))
}
export function tableText(rows:string[][]){
  return rows.map(fields=>fields.join(',')).join('')
}
export function insertCopy(rows:string[][],index:number){
  const end=rows[index+1]?.[0]??rows[1]?.[0]??'\n'
  rows.splice(index,0,rows[index]!.slice(),[end])
}
export function deleteRow(rows:string[][],index:number){
  if(index===rows.length-1&&index>0)rows.splice(index-1,2)
  else rows.splice(index,2)
}
