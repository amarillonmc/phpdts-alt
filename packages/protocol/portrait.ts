// BUFFALO · local SF1 artwork. Regenerate with tools/port/portrait.mjs.
import type {Look,Swatches} from './appearance.ts'
const intdiv=(n:number,d:number)=>Math.trunc(n/d)
const skin_tones=[["#ffe5d4","#f2c6ad"],["#fff0e5","#f5d3be"],["#f7d7c1","#e3b598"],["#fce8dc","#ebc5b0"]]

export function portrait(items:Look,{hair_palettes,cloth_palettes,eye_colors}:Swatches){
  const hair_id=items.hair??1001
  const face_id=items.face??2001
  const top_id=items.top??3001
  const bot_id=items.bottom??4001
  const shoe_id=items.shoe??5001
  const coat_id=items.coat??0
  const hat_id=items.hat??0
  const back_id=items.back??0
  const accef_id=items.accef??0
  const accen_id=items.accen??0
  const acceh_id=items.acceh??0
  const motion_id=items.motion??0
  const hp=hair_palettes[Math.abs(hair_id * 7 + intdiv(hair_id, 13)) % hair_palettes.length]
  const ec=eye_colors[Math.abs(face_id * 5 + intdiv(face_id, 7)) % eye_colors.length]
  const ec2=((face_id % 17) === 0) ? eye_colors[(face_id + 5) % eye_colors.length] : ec // 稀有异色瞳基因
  const tp=cloth_palettes[Math.abs(top_id * 3 + intdiv(top_id, 11)) % cloth_palettes.length]
  const bp=cloth_palettes[Math.abs(bot_id * 5 + intdiv(bot_id, 9)) % cloth_palettes.length]
  const cp=coat_id ? cloth_palettes[Math.abs(coat_id * 11) % cloth_palettes.length] : tp
  const hatp=hat_id ? cloth_palettes[Math.abs(hat_id * 13) % cloth_palettes.length] : tp
  const sk=skin_tones[Math.abs(face_id) % skin_tones.length]

  const tilt=(motion_id > 0) ? ((motion_id % 5) - 2) * 2.2 : 0
  const bob_y=(motion_id > 0) ? ((motion_id % 3) - 1) * 3 : 0
  const hair_back_style=Math.abs(hair_id) % 6
  const bang_style=Math.abs(intdiv(hair_id, 6)) % 5
  const eye_style=Math.abs(face_id) % 4
  const mouth_style=Math.abs(intdiv(face_id, 4)) % 4
  const top_style=Math.abs(top_id) % 5
  const bot_style=Math.abs(bot_id) % 4
  const hat_style=hat_id ? (Math.abs(hat_id) % 5 + 1) : 0
  const back_style=back_id ? (Math.abs(back_id) % 4 + 1) : 0

  let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 380" width="260" height="380">'
  svg+='<defs>'
  svg+='<radialGradient id="aura" cx="50%" cy="46%" r="48%"><stop offset="0%" stop-color="'+hp[2]+'" stop-opacity="0.30"/><stop offset="100%" stop-color="'+tp[0]+'" stop-opacity="0"/></radialGradient>'
  svg+='<linearGradient id="hairG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+hp[2]+'"/><stop offset="35%" stop-color="'+hp[0]+'"/><stop offset="100%" stop-color="'+hp[1]+'"/></linearGradient>'
  svg+='</defs>'

  // 柔和地面投影与微光灵晕
  svg+='<ellipse cx="130" cy="350" rx="54" ry="12" fill="#0b0f19" opacity="0.32"/>'
  svg+='<circle cx="130" cy="180" r="112" fill="url(#aura)"/>'

  svg+='<g transform="translate(0,'+bob_y+') rotate('+tilt+',130,210)" stroke="#1a1d29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">'

  // 1. 背饰槽 (back)
  if(back_style === 1) { // 小恶魔/妖精光翼
    svg+='<path d="M98,195 C52,155 40,210 82,232 C62,248 76,272 104,242 Z" fill="'+hp[2]+'" fill-opacity="0.82"/>'
    svg+='<path d="M162,195 C208,155 220,210 178,232 C198,248 184,272 156,242 Z" fill="'+hp[2]+'" fill-opacity="0.82"/>'
  } else if(back_style === 2) { // 大飘带披风
    svg+='<path d="M92,186 L68,312 L108,298 L130,315 L152,298 L192,312 L168,186 Z" fill="'+tp[1]+'"/>'
  } else if(back_style === 3) { // 背后环绕火轮星环
    svg+='<circle cx="130" cy="175" r="76" fill="none" stroke="'+hp[2]+'" stroke-width="3.5" stroke-dasharray="10 6"/>'
  } else if(back_style === 4) { // 书包/机械匣
    svg+='<rect x="82" y="188" width="96" height="68" rx="10" fill="'+bp[0]+'"/>'
  }

  // 2. 后发轮廓 (hair back)
  if(hair_back_style === 0) { // 短发波波
    svg+='<path d="M74,118 C68,162 78,196 92,202 L168,202 C182,196 192,162 186,118 Z" fill="url(#hairG)"/>'
  } else if(hair_back_style === 1) { // 及腰直长发
    svg+='<path d="M72,115 C64,185 66,265 82,296 L105,284 L130,298 L155,284 L178,296 C194,265 196,185 188,115 Z" fill="url(#hairG)"/>'
  } else if(hair_back_style === 2) { // 双马尾
    svg+='<path d="M78,112 C42,120 34,205 52,262 C64,254 74,235 78,196 Z" fill="url(#hairG)"/>'
    svg+='<path d="M182,112 C218,120 226,205 208,262 C196,254 186,235 182,196 Z" fill="url(#hairG)"/>'
    svg+='<path d="M78,118 C74,158 82,188 94,194 L166,194 C178,188 186,158 182,118 Z" fill="url(#hairG)"/>'
  } else if(hair_back_style === 3) { // 蓬松卷发
    svg+='<path d="M68,120 C52,168 62,238 86,268 C104,282 156,282 174,268 C198,238 208,168 192,120 Z" fill="url(#hairG)"/>'
  } else if(hair_back_style === 4) { // 高单马尾/侧马尾
    svg+='<path d="M164,88 C212,86 226,165 202,232 C188,218 182,185 174,148 Z" fill="url(#hairG)"/>'
    svg+='<path d="M76,118 C72,158 82,188 94,194 L166,194 C178,188 188,158 184,118 Z" fill="url(#hairG)"/>'
  } else { // 双团子头 + 披肩发
    svg+='<circle cx="76" cy="82" r="22" fill="url(#hairG)"/><circle cx="184" cy="82" r="22" fill="url(#hairG)"/>'
    svg+='<path d="M74,118 C68,175 74,232 90,252 L170,252 C186,232 192,175 186,118 Z" fill="url(#hairG)"/>'
  }

  // 3. 素体腿部与鞋袜 (shoe)
  const sock_col=(shoe_id % 2 === 0) ? '#f5f6fa' : '#2b2f3d'
  const shoe_col=cloth_palettes[Math.abs(shoe_id) % cloth_palettes.length][0]
  svg+='<rect x="105" y="266" width="17" height="68" rx="7" fill="'+sk[0]+'"/>'
  svg+='<rect x="138" y="266" width="17" height="68" rx="7" fill="'+sk[0]+'"/>'
  const sock_y=(shoe_id % 3 === 0) ? 282 : 302
  svg+='<rect x="104" y="'+sock_y+'" width="19" height="'+(336 - sock_y)+'" rx="6" fill="'+sock_col+'"/>'
  svg+='<rect x="137" y="'+sock_y+'" width="19" height="'+(336 - sock_y)+'" rx="6" fill="'+sock_col+'"/>'
  svg+='<ellipse cx="113" cy="340" rx="14" ry="9" fill="'+shoe_col+'"/>'
  svg+='<ellipse cx="147" cy="340" rx="14" ry="9" fill="'+shoe_col+'"/>'

  // 4. 下装槽 (bottom)
  if(bot_style === 0) { // 百褶短裙
    svg+='<path d="M96,242 L82,284 L178,284 L164,242 Z" fill="'+bp[0]+'"/>'
    svg+='<line x1="108" y1="246" x2="100" y2="283" stroke="'+bp[1]+'" stroke-width="2"/>'
    svg+='<line x1="130" y1="246" x2="130" y2="283" stroke="'+bp[1]+'" stroke-width="2"/>'
    svg+='<line x1="152" y1="246" x2="160" y2="283" stroke="'+bp[1]+'" stroke-width="2"/>'
  } else if(bot_style === 1) { // 蓬松南瓜裤/灯笼裙
    svg+='<path d="M95,242 C76,258 82,288 112,288 L126,278 L134,278 L148,288 C178,288 184,258 165,242 Z" fill="'+bp[0]+'"/>'
  } else if(bot_style === 2) { // 荷叶边双层长裙
    svg+='<path d="M96,240 L74,306 C105,316 155,316 186,306 L164,240 Z" fill="'+bp[0]+'"/>'
    svg+='<path d="M80,296 C108,306 152,306 180,296" fill="none" stroke="'+bp[2]+'" stroke-width="3"/>'
  } else { // 修身短裤配皮带
    svg+='<path d="M98,242 L96,278 L125,278 L130,264 L135,278 L164,278 L162,242 Z" fill="'+bp[0]+'"/>'
  }

  // 5. 手臂与上装槽 (top) + 外套槽 (coat)
  svg+='<path d="M96,190 L74,244 C72,250 80,255 85,249 L104,206 Z" fill="'+sk[0]+'"/>'
  svg+='<path d="M164,190 L186,244 C188,250 180,255 175,249 L156,206 Z" fill="'+sk[0]+'"/>'
  svg+='<path d="M98,184 L94,248 L166,248 L162,184 Q130,192 98,184 Z" fill="'+tp[0]+'"/>'
  if(top_style === 0) { // 水手领蝴蝶结
    svg+='<path d="M98,185 L130,214 L162,185 L150,182 L130,198 L110,182 Z" fill="'+tp[2]+'"/>'
    svg+='<polygon points="130,210 116,204 120,220 130,214 140,220 144,204" fill="#d9485f"/>'
  } else if(top_style === 1) { // 连帽卫衣领与口袋
    svg+='<path d="M104,184 Q130,204 156,184" fill="none" stroke="'+tp[2]+'" stroke-width="5"/>'
    svg+='<rect x="108" y="220" width="44" height="20" rx="6" fill="'+tp[1]+'"/>'
  } else if(top_style === 2) { // 哥特前襟系带
    svg+='<rect x="116" y="186" width="28" height="60" fill="'+tp[2]+'"/>'
    svg+='<line x1="122" y1="196" x2="138" y2="208" stroke="'+tp[0]+'" stroke-width="2"/>'
    svg+='<line x1="138" y1="196" x2="122" y2="208" stroke="'+tp[0]+'" stroke-width="2"/>'
  } else if(top_style === 3) { // 巫女/书院交领
    svg+='<line x1="112" y1="184" x2="144" y2="246" stroke="'+tp[2]+'" stroke-width="4"/>'
    svg+='<rect x="96" y="236" width="68" height="12" fill="'+bp[0]+'"/>'
  } else { // 泡泡袖小礼服
    svg+='<circle cx="94" cy="198" r="13" fill="'+tp[0]+'"/><circle cx="166" cy="198" r="13" fill="'+tp[0]+'"/>'
    svg+='<circle cx="130" cy="204" r="4" fill="'+tp[2]+'"/><circle cx="130" cy="222" r="4" fill="'+tp[2]+'"/>'
  }

  if(coat_id > 0) { // 外套开衫/斗篷披肩
    svg+='<path d="M95,184 L74,242 L92,256 L108,256 L112,190 Z" fill="'+cp[0]+'"/>'
    svg+='<path d="M165,184 L186,242 L168,256 L152,256 L148,190 Z" fill="'+cp[0]+'"/>'
  }

  // 6. 颈饰槽 (accen)
  if(accen_id > 0) {
    svg+='<path d="M108,180 Q130,194 152,180 L146,198 Q130,206 114,198 Z" fill="'+hatp[0]+'"/>'
  }

  // 7. 颈部与头部脸型 + 五官 (face)
  svg+='<rect x="121" y="168" width="18" height="20" rx="5" fill="'+sk[1]+'"/>'
  svg+='<path d="M78,122 C78,78 182,78 182,122 C182,158 158,176 130,176 C102,176 78,158 78,122 Z" fill="'+sk[0]+'"/>'
  // 腮红
  svg+='<ellipse cx="98" cy="148" rx="9" ry="4.5" fill="#ff8da1" opacity="0.48" stroke="none"/>'
  svg+='<ellipse cx="162" cy="148" rx="9" ry="4.5" fill="#ff8da1" opacity="0.48" stroke="none"/>'

  // 眼睛
  if(eye_style === 3) { // 俏皮单眨眼
    svg+='<path d="M94,136 Q105,128 116,136" fill="none" stroke="#1a1d29" stroke-width="3.2"/>'
  } else {
    const ry=(eye_style === 1) ? 10 : 13
    svg+='<ellipse cx="105" cy="136" rx="10.5" ry="'+ry+'" fill="#ffffff" stroke-width="2.2"/>'
    svg+='<ellipse cx="106" cy="137" rx="7.5" ry="'+(ry - 2)+'" fill="'+ec+'" stroke="none"/>'
    svg+='<circle cx="106" cy="138" r="3.5" fill="#1a1d29" stroke="none"/>'
    svg+='<circle cx="102" cy="132" r="3.0" fill="#ffffff" stroke="none"/>'
  }
  const ry2=(eye_style === 1) ? 10 : 13
  svg+='<ellipse cx="155" cy="136" rx="10.5" ry="'+ry2+'" fill="#ffffff" stroke-width="2.2"/>'
  svg+='<ellipse cx="154" cy="137" rx="7.5" ry="'+(ry2 - 2)+'" fill="'+ec2+'" stroke="none"/>'
  svg+='<circle cx="154" cy="138" r="3.5" fill="#1a1d29" stroke="none"/>'
  svg+='<circle cx="150" cy="132" r="3.0" fill="#ffffff" stroke="none"/>'

  // 嘴巴
  if(mouth_style === 0) {
    svg+='<path d="M124,157 Q130,163 136,157" fill="none" stroke="#a34b56" stroke-width="2.4"/>'
  } else if(mouth_style === 1) { // 猫嘴 :3
    svg+='<path d="M122,157 Q126,162 130,157 Q134,162 138,157" fill="none" stroke="#a34b56" stroke-width="2.2"/>'
  } else if(mouth_style === 2) { // 开心微张口
    svg+='<path d="M124,155 Q130,166 136,155 Z" fill="#e06c78" stroke="#8c3540" stroke-width="1.8"/>'
  } else { // 无口安静风
    svg+='<line x1="126" y1="158" x2="134" y2="158" stroke="#a34b56" stroke-width="2.2"/>'
  }

  // 8. 面饰槽 (accef: 眼镜/贴纸)
  if(accef_id > 0) {
    if((accef_id % 2) === 0) {
      svg+='<circle cx="105" cy="136" r="14" fill="none" stroke="#42495c" stroke-width="2.2"/>'
      svg+='<circle cx="155" cy="136" r="14" fill="none" stroke="#42495c" stroke-width="2.2"/>'
      svg+='<line x1="119" y1="136" x2="141" y2="136" stroke="#42495c" stroke-width="2.2"/>'
    } else {
      svg+='<polygon points="168,146 171,151 176,151 172,154 174,159 168,156 162,159 164,154 160,151 165,151" fill="#ffd166" stroke="none"/>'
    }
  }

  // 9. 前刘海与鬓发 (hair front)
  if(bang_style === 0) { // 齐刘海姬发鬓
    svg+='<path d="M74,118 C76,72 184,72 186,118 L182,162 L170,158 L170,120 L90,120 L90,158 L78,162 Z" fill="url(#hairG)"/>'
  } else if(bang_style === 1) { // 碎刘海 + 呆毛
    svg+='<path d="M130,72 C124,52 142,46 146,60" fill="none" stroke="'+hp[0]+'" stroke-width="4"/>'
    svg+='<path d="M74,118 C78,70 182,70 186,118 L176,150 L166,116 L150,128 L138,112 L126,128 L110,114 L94,126 L84,150 Z" fill="url(#hairG)"/>'
  } else if(bang_style === 2) { // 斜分长刘海
    svg+='<path d="M74,120 C76,70 184,70 186,120 L176,156 L166,122 C142,126 114,116 92,102 L86,156 Z" fill="url(#hairG)"/>'
  } else if(bang_style === 3) { // 中分空气刘海
    svg+='<path d="M74,120 C76,70 184,70 186,120 L178,158 C170,122 152,104 130,100 C108,104 90,122 82,158 Z" fill="url(#hairG)"/>'
  } else { // 精灵露额碎发
    svg+='<path d="M75,116 C78,68 182,68 185,116 L174,136 L158,108 L130,124 L102,108 L86,136 Z" fill="url(#hairG)"/>'
  }

  // 10. 头饰/帽子槽 (hat)
  if(hat_style === 1) { // 大蝴蝶结发箍
    svg+='<polygon points="130,74 100,56 106,86 130,78 154,86 160,56" fill="'+hatp[0]+'"/>'
  } else if(hat_style === 2) { // 贝雷帽
    svg+='<ellipse cx="136" cy="76" rx="48" ry="18" transform="rotate(-10,136,76)" fill="'+hatp[0]+'"/>'
  } else if(hat_style === 3) { // 小魔女尖帽
    svg+='<ellipse cx="130" cy="84" rx="58" ry="12" fill="'+hatp[1]+'"/>'
    svg+='<path d="M96,82 L134,26 L164,82 Z" fill="'+hatp[0]+'"/>'
  } else if(hat_style === 4) { // 筑城小安全帽/猫耳帽
    svg+='<polygon points="88,84 96,54 116,74" fill="'+hatp[0]+'"/><polygon points="172,84 164,54 144,74" fill="'+hatp[0]+'"/>'
  } else if(hat_style === 5) { // 发光小皇冠/发卡
    svg+='<polygon points="110,74 115,54 130,66 145,54 150,74" fill="#ffd166"/>'
  }

  // 11. 手持/伴生灵火球 (acceh + 种火本源标识)
  const wisp_col=(acceh_id > 0) ? eye_colors[Math.abs(acceh_id) % eye_colors.length] : hp[2]
  svg+='<g transform="translate(204,218)" stroke="none">'
  svg+='<circle cx="0" cy="0" r="16" fill="'+wisp_col+'" opacity="0.32"/>'
  svg+='<path d="M0,-16 C9,-6 12,6 0,13 C-12,6 -9,-6 0,-16 Z" fill="'+wisp_col+'" stroke="#1a1d29" stroke-width="2"/>'
  svg+='<circle cx="0" cy="2" r="4.5" fill="#ffffff"/>'
  svg+='</g>'

  svg+='</g></svg>'
  return svg
}
