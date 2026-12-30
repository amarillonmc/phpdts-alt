// IDs in alternate rooms (e.g. 10032 in the tower) are map coordinates.
// Only the core locations have one JPEG per ID. The room panel renders its
// own artwork, including the ELEVATOR tile sheet.
export function locationStill(id,scene){
  if(/^(?:source\/(?:stall|empty)|bay\/12\d)$/.test(scene))return scene
  const n=Number(id)
  if(Number.isInteger(n)&&(n>=0&&n<=34||n===134))return String(n)
  return 'source/empty'
}
