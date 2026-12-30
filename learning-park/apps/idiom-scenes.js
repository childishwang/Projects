/* 成語小達人：第8～12課的插圖（畫法與第1～7課相同）。 */
(function(){
"use strict";
const ROOT = document.documentElement;
if (!ROOT || ROOT.hasAttribute("data-xdr-scenes")) return;
/* ---- 與第1～7課相同的粉彩小朋友畫法 ---- */
const C={skin:"#FFE6D2",line:"#C98B6B",hair:"#B5703F",eye:"#6B4A38",blush:"#FFA3BC",mouth:"#FF7A8A"};
let gid=0;
function svg(inner,c1,c2){const id="xg"+(++gid);return `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="240" height="160" fill="url(#${id})"/>${inner}</svg>`;}
const ground=(c,y)=>`<rect y="${y}" width="240" height="${160-y}" fill="${c}"/>`;
function star(x,y,r,c){return `<path d="M${x} ${y-r}l${r*.3} ${r*.7}l${r*.7} ${r*.3}l${-r*.7} ${r*.3}l${-r*.3} ${r*.7}l${-r*.3} ${-r*.7}l${-r*.7} ${-r*.3}l${r*.7} ${-r*.3}z" fill="${c||"#FFD23F"}"/>`;}
function heart(x,y,s,c){return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6l-8-8a5 5 0 0 1 8-6a5 5 0 0 1 8 6z" fill="${c||"#FF7A9A"}"/>`;}
function drop(x,y,s){return `<path transform="translate(${x} ${y}) scale(${s||1})" d="M0 0q5 8 0 12q-5-4 0-12z" fill="#7FD3FF"/>`;}
function note(x,y,c,ch){return `<text x="${x}" y="${y}" font-size="22" font-weight="700" fill="${c}" font-family="sans-serif">${ch||"♪"}</text>`;}
function txt(x,y,t,size,c){return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${c}" font-family="'Iansui','PingFang TC','Microsoft JhengHei',sans-serif">${t}</text>`;}
function bubble(x,y,w,h,tx,ty){const cx=x+w/2,cy=y+h,a=[cx+(tx-cx)*.45,cy+(ty-cy)*.45],b=[cx+(tx-cx)*.8,cy+(ty-cy)*.8];return `<g fill="#fff" stroke="#FFB3CB" stroke-width="2.5"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(14,h/2)}"/><circle cx="${a[0]}" cy="${a[1]}" r="4.5"/><circle cx="${b[0]}" cy="${b[1]}" r="3"/></g>`;}
function kid(x,y,s,o){
  o=o||{};const sh=o.shirt||"#6ECBFF",hc=o.hairC||C.hair,sk=o.skin||C.skin,bw=o.thin?14:30,lw=o.thin?5:9;let g="";
  const arm=a=>(a||[]).map((p,i)=>{if(!p)return "";const sx=i?bw-8:-(bw-8);return `<path d="M${sx} 36L${p[0]} ${p[1]}" stroke="${sh}" stroke-width="${o.thin?5:8}" stroke-linecap="round"/><circle cx="${p[0]}" cy="${p[1]}" r="5.5" fill="${sk}" stroke="${C.line}" stroke-width="1.5"/>`;}).join("");
  if(o.legs){const L=o.legs==="run"?"M-8 58L-26 82M8 58L22 84":"M-9 58V84M9 58V84";g+=`<path d="${L}" stroke="${o.pants||"#7BA7FF"}" stroke-width="${lw}" stroke-linecap="round"/>`;}
  if(o.girl)g+=`<circle cx="-29" cy="-4" r="9" fill="${hc}"/><circle cx="29" cy="-4" r="9" fill="${hc}"/><circle cx="-22" cy="-15" r="4" fill="#FF8FB1"/><circle cx="22" cy="-15" r="4" fill="#FF8FB1"/>`;
  if(o.under)g+=o.under;
  g+=`<path d="M${-bw} 64Q${-bw+2} 26 0 26Q${bw-2} 26 ${bw} 64Z" fill="${sh}"/>`;
  if(o.onShirt)g+=o.onShirt;
  g+=arm(o.arms);
  g+=`<circle r="28" fill="${sk}" stroke="${C.line}" stroke-width="2.5"/><path d="M-28 -2Q-27 -30 0 -30Q27 -30 28 -2Q20 -18 6 -17Q0 -24 -6 -17Q-20 -18 -28 -2Z" fill="${hc}"/>`;
  const st=`stroke="${C.eye}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const E={
    dot:`<circle cx="-10" cy="2" r="4" fill="${C.eye}"/><circle cx="10" cy="2" r="4" fill="${C.eye}"/><circle cx="-8.6" cy="0.6" r="1.4" fill="#fff"/><circle cx="11.4" cy="0.6" r="1.4" fill="#fff"/>`,
    happy:`<path d="M-14 4q4-6 8 0M6 4q4-6 8 0" ${st}/>`,
    closed:`<path d="M-14 2q4 5 8 0M6 2q4 5 8 0" ${st}/>`,
    squint:`<path d="M-15 -2l7 4l-7 4M15 -2l-7 4l7 4" ${st}/>`,
    wow:`<circle cx="-10" cy="2" r="5.5" fill="${C.eye}"/><circle cx="10" cy="2" r="5.5" fill="${C.eye}"/><circle cx="-8" cy="0" r="2" fill="#fff"/><circle cx="12" cy="0" r="2" fill="#fff"/>`,
    heart:heart(-10,4,.6,"#FF5C8A")+heart(10,4,.6,"#FF5C8A"),
    star:star(-10,2,7)+star(10,2,7),
    tired:`<path d="M-15 3h9M6 3h9" ${st}/>`,
    smug:`<path d="M-15 1h9M6 1h9" ${st}/><circle cx="-10" cy="3.5" r="2.5" fill="${C.eye}"/><circle cx="10" cy="3.5" r="2.5" fill="${C.eye}"/>`
  };
  g+=E[o.eyes||"dot"];
  const B={angry:"M-16 -10l10 4M16 -10l-10 4",worry:"M-16 -6l10-4M16 -6l-10-4",proud:"M-16 -9q5-5 10 0M6 -9q5-5 10 0"};
  if(o.brows)g+=`<path d="${B[o.brows]}" stroke="#9B6040" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  if(o.blush!==false)g+=`<ellipse cx="-18" cy="10" rx="5" ry="3" fill="${C.blush}"/><ellipse cx="18" cy="10" rx="5" ry="3" fill="${C.blush}"/>`;
  const ms=`stroke="${C.line}" stroke-width="2" fill="none" stroke-linecap="round"`;
  const M={
    smile:`<path d="M-5 12q5 5 10 0" ${ms}/>`,
    grin:`<path d="M-7 10q7 11 14 0z" fill="${C.mouth}" stroke="${C.line}" stroke-width="1.5" stroke-linejoin="round"/>`,
    open:`<ellipse cy="14" rx="5" ry="4.5" fill="${C.mouth}" stroke="${C.line}" stroke-width="1.5"/>`,
    o:`<circle cy="14" r="3.5" fill="${C.mouth}"/>`,
    flat:`<path d="M-5 14h10" ${ms}/>`,
    sad:`<path d="M-6 16q6-6 12 0" ${ms}/>`,
    wavy:`<path d="M-8 14q2-3 4 0t4 0t4 0t4 0" ${ms}/>`,
    none:""
  };
  g+=M[o.mouth||"smile"]||"";
  if(o.extra)g+=o.extra;
  g+=arm(o.armsF);
  return `<g transform="translate(${x} ${y}) scale(${s})${o.rot?` rotate(${o.rot})`:""}">${g}</g>`;
}
/* 小道具 */
const P=(x,y,r,c,op)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${op?` opacity="${op}"`:""}/>`;
const puffs=(a,c,op)=>a.map(p=>P(p[0],p[1],p[2],c,op)).join("");
function burst(x,y,r,c){let d="";for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.45:r;d+=(i?"L":"M")+(x+Math.cos(a)*q).toFixed(1)+" "+(y+Math.sin(a)*q).toFixed(1);}return `<path d="${d}Z" fill="${c||"#FFD23F"}"/>`;}
const glasses=`<g fill="#fff" fill-opacity=".35" stroke="#6B4A38" stroke-width="2"><circle cx="-10" cy="2" r="8"/><circle cx="10" cy="2" r="8"/></g><path d="M-2 2h4" stroke="#6B4A38" stroke-width="2"/>`;
const topBun=c=>`<circle cx="0" cy="-33" r="10" fill="${c}"/>`;
function leaf(x,y,r,c){return `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0q6-8 14 0q-8 8-14 0z" fill="${c}"/>`;}
function tulip(x,y,c,h){h=h||18;return `<path d="M${x} ${y}v${h}" stroke="#4FB84A" stroke-width="2.5" stroke-linecap="round"/><path d="M${x-6} ${y-8}q0 10 6 10q6 0 6-10l-3 4l-3-5l-3 5z" fill="${c}"/>`;}
function apple(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M0 -6q-10-6-11 4q0 10 8 11q3 0 3-1q0 1 3 1q8-1 8-11q-1-10-11-4z" fill="#FF6B6B"/><path d="M0 -6q0-5 4-7" stroke="#8B5E3C" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M2 -10q5-4 8 0q-5 3-8 0z" fill="#6CCB7A"/></g>`;}
function book(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-14 -8q7-4 14 0q7-4 14 0v16q-7-4-14 0q-7-4-14 0z" fill="${c||"#6ECBFF"}"/><path d="M-11 -6q5-3 11 0v13q-6-3-11 0zM11 -6q-5-3-11 0v13q6-3 11 0z" fill="#fff"/><path d="M0 -6v13" stroke="${c||"#6ECBFF"}" stroke-width="1.5"/></g>`;}
const NEW = {
"寄人籬下":()=>{
  let fence="";for(let i=0;i<7;i++){const x=4+i*17;fence+=`<path d="M${x} 138V104l6-8l6 8v34z" fill="#F7DDB8" stroke="#D9A066" stroke-width="1.5" stroke-linejoin="round"/>`;}
  const patch=`<rect x="6" y="42" width="11" height="11" fill="#FFD98A" stroke="#C98B5E" stroke-width="1.2" stroke-dasharray="2 2"/>`;
  return svg(`${ground("#E9DFC9",136)}
<circle cx="100" cy="22" r="10" fill="#FFE89A"/>${star(76,40,3.5,"#FFE89A")}${star(124,44,3,"#FFE89A")}
<rect x="130" y="60" width="110" height="78" fill="#FFDDB0"/><path d="M118 64L184 20L250 64Z" fill="#FF9EB5"/><rect x="214" y="26" width="12" height="20" fill="#E8859C"/>
${txt(184,54,"別人的家",12,"#fff")}
<rect x="152" y="76" width="58" height="44" rx="4" fill="#FFF3B8" stroke="#fff" stroke-width="4"/>
${kid(181,100,.5,{eyes:"smug",brows:"proud",mouth:"flat",shirt:"#B9A6FF"})}
<rect x="150" y="120" width="62" height="18" fill="#FFDDB0"/><rect x="147" y="117" width="68" height="6" rx="2" fill="#fff"/>
<rect x="222" y="98" width="18" height="40" fill="#D9925B"/><circle cx="227" cy="120" r="2" fill="#FFD23F"/>
<rect x="0" y="112" width="124" height="5" fill="#E3A26B"/><rect x="0" y="126" width="124" height="5" fill="#E3A26B"/>${fence}
${bubble(8,8,50,32,50,56)}<path d="M22 28l11-10l11 10v8h-22z" fill="#FFC2D4"/><rect x="30" y="29" width="6" height="7" fill="#fff"/>${heart(48,20,.4)}
<rect x="18" y="122" width="26" height="20" rx="3" fill="#C9A27E" stroke="#A9825E" stroke-width="1.5"/><path d="M26 122q5-8 10 0" stroke="#A9825E" stroke-width="2" fill="none"/><rect x="22" y="128" width="6" height="6" fill="#FFD98A"/>
${kid(72,82,.72,{legs:1,pants:"#A9B8D6",eyes:"dot",brows:"worry",mouth:"sad",shirt:"#B9C8D8",onShirt:patch,arms:[[-30,54],[30,54]]})}
${drop(58,86,.7)}`,"#E8EEF9","#FFF4E6");
},
"金蟬脫殼":()=>{
  const cic=(x,y,s,r,body,wing)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})">${wing?`<ellipse cx="-12" cy="4" rx="7" ry="16" transform="rotate(28 -12 4)" fill="${wing}" stroke="#9FD8F5" stroke-width="1"/><ellipse cx="12" cy="4" rx="7" ry="16" transform="rotate(-28 12 4)" fill="${wing}" stroke="#9FD8F5" stroke-width="1"/>`:""}<ellipse cx="0" cy="4" rx="7.5" ry="13" fill="${body}"/><ellipse cx="0" cy="-10" rx="8.5" ry="5.5" fill="${body}"/><path d="M-6 2h12M-5.5 8h11" stroke="#fff" stroke-width="1.2" opacity=".7"/><circle cx="-6" cy="-11" r="2.2" fill="#3A2A1E"/><circle cx="6" cy="-11" r="2.2" fill="#3A2A1E"/></g>`;
  return svg(`${ground("#C9EFB5",142)}
<rect x="24" width="50" height="160" fill="#D9A877"/><path d="M36 20v26M58 60v30M40 118v24M62 8v20" stroke="#C08C5A" stroke-width="2.5" stroke-linecap="round"/>
<path d="M72 34Q104 26 132 8" stroke="#D9A877" stroke-width="10" stroke-linecap="round" fill="none"/>
${puffs([[112,8,13],[134,2,12],[92,16,10]],"#7FD88A")}
<ellipse cx="50" cy="92" rx="25" ry="30" fill="#fff" fill-opacity=".4" stroke="#FF8FB1" stroke-width="3"/><path d="M33 72l34 40M67 72l-34 40M50 62v60M25 92h50" stroke="#FF8FB1" stroke-width=".8" opacity=".55"/>
<g transform="translate(50 92) scale(1.35)"><path d="M-7 -4l-9-5M-7 4l-10 2M-6 12l-8 7M7 -4l9-5M7 4l10 2M6 12l8 7" stroke="#B5703F" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="8.5" ry="14" fill="#F6E3C3" stroke="#B5703F" stroke-width="1.5" stroke-dasharray="3 2"/><ellipse cx="0" cy="-11" rx="9" ry="6" fill="#F6E3C3" stroke="#B5703F" stroke-width="1.5" stroke-dasharray="3 2"/><circle cx="-5" cy="-12" r="1.8" fill="#fff" stroke="#B5703F" stroke-width="1"/><circle cx="5" cy="-12" r="1.8" fill="#fff" stroke="#B5703F" stroke-width="1"/><path d="M0 -6l-2.5 5l3 5l-3 6l2 6" stroke="#8B5E3C" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
<path d="M66 70Q98 24 160 34" stroke="#FFC93C" stroke-width="2.2" stroke-dasharray="4 4" fill="none" stroke-linecap="round"/>
${cic(182,36,1.15,58,"#FFC93C","#E3F6FF")}
${star(210,16,5)}${star(158,14,4)}${star(214,56,3.5)}
<path d="M72 106L126 124" stroke="#C98B5E" stroke-width="4" stroke-linecap="round"/>
${kid(156,110,.72,{eyes:"wow",brows:"worry",mouth:"o",shirt:"#6ECBFF",arms:[[-44,16],[-26,26]]})}
${bubble(118,58,104,22,152,90)}${txt(170,74,"咦？只剩空殼！",12,"#C0703A")}`,"#E6FAEC","#FFFDF0");
},
"物以類聚":()=>svg(`${ground("#DDF5D0",138)}
<ellipse cx="62" cy="98" rx="58" ry="54" fill="#fff" fill-opacity=".55" stroke="#7FC8F0" stroke-width="2.5" stroke-dasharray="6 5"/>
<ellipse cx="178" cy="98" rx="58" ry="54" fill="#fff" fill-opacity=".55" stroke="#FFB07A" stroke-width="2.5" stroke-dasharray="6 5"/>
${kid(38,92,.6,{eyes:"happy",shirt:"#6ECBFF",arms:[[-20,46],[20,46]]})}${book(38,121,.85,"#FF8FB1")}
${kid(88,92,.6,{girl:1,eyes:"happy",shirt:"#6ECBFF",arms:[[-20,46],[20,46]]})}${book(88,121,.85,"#FFC93C")}
${kid(152,88,.6,{legs:1,eyes:"happy",mouth:"grin",shirt:"#FFA06E",arms:[[-32,26],[30,40]]})}
${kid(204,88,.6,{legs:1,hairC:"#6B4A38",eyes:"happy",mouth:"grin",shirt:"#FFA06E",arms:[[-30,40],[32,26]]})}
<circle cx="178" cy="134" r="10" fill="#fff" stroke="#6B4A38" stroke-width="1.5"/><path d="M178 128l5 4l-2 6h-6l-2-6z" fill="#6B4A38"/><path d="M178 128v-4M183 132l4-2M181 138l3 4M175 138l-3 4M173 132l-4-2" stroke="#6B4A38" stroke-width="1.2"/>
${txt(62,34,"愛看書",14,"#2E9AD0")}${txt(178,34,"愛踢球",14,"#E8742C")}`,"#EFE8FF","#FFFDF0"),
"守口如瓶":()=>{
  const zip=`<path d="M-11 14h21" stroke="#8A8FA3" stroke-width="4" stroke-linecap="round"/><path d="M-8.5 11.5v5M-5 11.5v5M-1.5 11.5v5M2 11.5v5M5.5 11.5v5" stroke="#fff" stroke-width="1.2"/><rect x="9" y="10" width="6" height="8" rx="1.5" fill="#FFD23F" stroke="#C98B00" stroke-width="1"/>`;
  return svg(`${ground("#FFE6C7",140)}
<path d="M50 44h20v12q16 6 16 22v54q0 8-8 8h-36q-8 0-8-8v-54q0-16 16-22z" fill="#DDF3FF" stroke="#7FC8F0" stroke-width="3" stroke-linejoin="round"/>
<rect x="48" y="26" width="24" height="20" rx="4" fill="#D9925B" stroke="#B5703F" stroke-width="1.5"/><path d="M52 32h16M52 38h16" stroke="#B5703F" stroke-width="1"/>
<g transform="rotate(-7 60 108)"><rect x="41" y="92" width="38" height="30" rx="3" fill="#FFF6D6" stroke="#F0C27B" stroke-width="1.5"/>${txt(60,112,"祕密",13,"#E8742C")}</g>
<path d="M42 84v40" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
${star(92,40,5)}${star(26,66,4,"#FFB3CB")}
${kid(136,84,.92,{eyes:"closed",mouth:"none",extra:zip,shirt:"#FF9EC1",arms:[[-34,52],null],armsF:[null,[19,17]]})}
${kid(208,104,.58,{rot:-8,eyes:"wow",mouth:"o",shirt:"#A8E6C2",arms:[[-38,6],[28,50]]})}
${bubble(150,14,82,22,200,74)}${txt(191,30,"告訴我嘛～",12,"#7C68C4")}`,"#FFE4EF","#FFF9E6");
},
"志同道合":()=>{
  const rocket=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(35)"><path d="M0 -14q8 8 8 20h-16q0-12 8-20z" fill="#fff" stroke="#FF8FB1" stroke-width="1.5"/><circle cy="-2" r="3" fill="#7FD3FF"/><path d="M-8 4l-5 6h5zM8 4l5 6h-5z" fill="#FF8FB1"/><path d="M-4 6q4 12 8 0z" fill="#FFB703"/></g>`;
  return svg(`<path d="M104 160Q172 74 240 98V160Z" fill="#B8EBA0"/>${ground("#DDF5D0",146)}
<path d="M132 150Q176 124 206 82" stroke="#fff" stroke-width="3.5" stroke-dasharray="1 8" stroke-linecap="round" fill="none"/>
<path d="M210 82V46" stroke="#C98B5E" stroke-width="3" stroke-linecap="round"/><path d="M210 46l22 8l-22 8z" fill="#FF6B8A"/>${star(196,34,5)}${star(232,74,4)}
${bubble(10,6,50,36,50,62)}${rocket(34,25,.95)}${bubble(112,6,50,36,118,62)}${rocket(136,25,.95)}
${txt(86,32,"＝",20,"#FF8FB1")}
${kid(56,88,.74,{legs:1,eyes:"happy",mouth:"grin",shirt:"#6ECBFF",arms:[[-30,52],[38,-32]]})}
${kid(114,88,.74,{legs:1,girl:1,eyes:"happy",mouth:"grin",shirt:"#FFB38A",arms:[[-38,-32],[44,14]]})}
${heart(85,50,.5)}
${txt(190,134,"一起出發！",13,"#3FA34D")}`,"#E2F7FF","#FFF4D6");
},
"交頭接耳":()=>svg(`<style>
@keyframes xaLean{0%,100%{transform:rotate(-5deg)}45%,70%{transform:rotate(3deg)}}
@keyframes xaNod{0%,40%,100%{transform:translateY(0)}55%{transform:translateY(-3px)}70%{transform:translateY(0)}}
@keyframes xaWave{0%,35%{opacity:0;transform:translateX(-4px)}55%{opacity:1;transform:translateX(0)}85%,100%{opacity:0;transform:translateX(4px)}}
@keyframes xaPop{0%,38%{opacity:0;transform:scale(.6)}50%{opacity:1;transform:scale(1.08)}58%,88%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.9)}}
.xaL{animation:xaLean 3s ease-in-out infinite;transform-origin:92px 150px}
.xaR{animation:xaNod 3s ease-in-out infinite}
.xaW{animation:xaWave 3s ease-in-out infinite}.xaW2{animation-delay:.12s}.xaW3{animation-delay:.24s}
.xaB{animation:xaPop 3s ease-in-out infinite;transform-origin:120px 84px}
@media (prefers-reduced-motion:reduce){.xaL,.xaR,.xaW,.xaB{animation:none}}
</style>
<rect x="64" y="8" width="112" height="40" rx="4" fill="#8CC7B0" stroke="#D9A066" stroke-width="4"/>${txt(120,34,"1 + 2 = 3",14,"#fff")}
<g class="xaL">${kid(92,94,.76,{rot:14,eyes:"smug",mouth:"o",shirt:"#6ECBFF",arms:[[-30,50],null],armsF:[null,[31,16]]})}</g>
<g class="xaR">${kid(148,96,.76,{rot:-10,girl:1,eyes:"wow",mouth:"o",shirt:"#FFB38A",arms:[[-30,50],[30,50]]})}</g>
<g fill="none" stroke="#FF8FB1" stroke-width="2" stroke-linecap="round"><path class="xaW" d="M112 101q3 4 0 8"/><path class="xaW xaW2" d="M117 98q5 7 0 14"/><path class="xaW xaW3" d="M122 95q7 10 0 20"/></g>
<rect x="22" y="126" width="92" height="40" rx="5" fill="#F7DDB8" stroke="#E3A26B" stroke-width="2"/><rect x="126" y="126" width="92" height="40" rx="5" fill="#F7DDB8" stroke="#E3A26B" stroke-width="2"/>
${book(52,138,.8,"#B9A6FF")}<rect x="176" y="134" width="26" height="5" rx="2" fill="#FFD23F"/><path d="M202 134l6 2.5l-6 2.5z" fill="#F7DDB8" stroke="#E3A26B" stroke-width="1"/>
<g class="xaB">${bubble(84,54,72,20,120,84)}${txt(120,69,"悄悄話…",12,"#FF5C8A")}</g>`,"#FFF4D6","#FFFDF0"),
"如影隨形":()=>{
  const sh=(X,Y,s,girl)=>`<g transform="translate(${X} ${Y}) matrix(${s} 0 ${(.7*s).toFixed(3)} ${(-.55*s).toFixed(3)} 0 0) translate(0 -84)" fill="#C2A27A" opacity=".6">${girl?`<circle cx="-29" cy="-4" r="9"/><circle cx="29" cy="-4" r="9"/>`:""}<circle r="28"/><path d="M-30 64Q-28 26 0 26Q28 26 30 64Z"/><path d="M-8 58L-26 82M8 58L22 84" stroke="#C2A27A" stroke-width="9" stroke-linecap="round" fill="none"/></g>`;
  return svg(`${ground("#FFE9C9",96)}
<g stroke="#FFC93C" stroke-width="3" stroke-linecap="round"><path d="M210 2v6M210 44v6M186 26h6M228 26h6M193 9l4 4M223 39l4 4M227 9l-4 4M197 39l-4 4"/></g><circle cx="210" cy="26" r="13" fill="#FFD93D"/>
${sh(156,108,.75,1)}${sh(88,122,.52)}
${kid(156,45,.75,{legs:"run",girl:1,eyes:"happy",mouth:"smile",shirt:"#FF9EC1",arms:[[-32,44],[34,40]]})}
${kid(88,78,.52,{legs:"run",eyes:"happy",mouth:"grin",shirt:"#6ECBFF",arms:[[-32,44],[38,28]]})}
${heart(118,52,.5)}
<path d="M166 146q-10 4-22-2" stroke="#B08A5A" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-dasharray="3 3"/>${txt(190,152,"影子",12,"#A47A45")}
${txt(72,26,"走到哪，跟到哪！",12.5,"#E8742C")}`,"#FFF4D6","#FFFDF0");
},
"投其所好":()=>svg(`${ground("#FFE6C7",140)}
${bubble(148,6,66,38,180,58)}${tulip(168,26,"#FF8FB1",12)}${tulip(181,22,"#FFC93C",16)}${tulip(194,26,"#B9A6FF",12)}${heart(204,14,.42)}
${kid(180,88,.86,{hairC:"#8B5E3C",under:topBun("#8B5E3C"),eyes:"heart",mouth:"grin",shirt:"#FFB3CB",arms:[[-10,44],[10,44]]})}
<path d="M90 116h20l-10 24z" fill="#FFF6D6" stroke="#F0C27B" stroke-width="1.5" stroke-linejoin="round"/>
${tulip(91,102,"#FF8FB1",14)}${tulip(100,94,"#FFC93C",22)}${tulip(109,102,"#B9A6FF",14)}
<path d="M95 124q5 3 10 0" stroke="#FF8FB1" stroke-width="2" fill="none"/>
${kid(60,94,.74,{eyes:"happy",mouth:"grin",shirt:"#6ECBFF",arms:[[-30,52],null],armsF:[null,[52,36]]})}
${star(128,84,5)}${star(138,104,4,"#FFB3CB")}${star(122,58,3.5)}
${txt(70,36,"送她最愛的花",13,"#FF5C8A")}`,"#FFE4EF","#FFF9E6"),
"夜以繼日":()=>{
  const band=`<path d="M-27 -11Q0 -21 27 -11" stroke="#FF5C5C" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M27 -11l9-5M27 -11l9 4" stroke="#FF5C5C" stroke-width="4" stroke-linecap="round"/>`;
  return svg(`<rect x="120" width="120" height="160" fill="#B9B4EC"/>
<g stroke="#FFC93C" stroke-width="3" stroke-linecap="round"><path d="M34 6v6M34 48v6M10 30h6M52 30h6M17 13l4 4M47 43l4 4M51 13l-4 4M21 43l-4 4"/></g><circle cx="34" cy="30" r="13" fill="#FFD93D"/>
<path d="M210 14a17 17 0 1 0 15 25a14 14 0 0 1-15-25z" fill="#FFF2B3"/>${star(172,22,4,"#FFF2B3")}${star(228,62,3.5,"#FFF2B3")}${star(150,52,3,"#FFF2B3")}${star(190,56,2.5,"#FFF2B3")}
<path d="M58 20Q120 -6 184 18" stroke="#FF8FB1" stroke-width="3" fill="none" stroke-dasharray="5 5" stroke-linecap="round"/><path d="M190 22l-11 1l5-9z" fill="#FF8FB1"/>
${txt(34,70,"白天",13,"#E8742C")}${txt(206,70,"晚上",13,"#fff")}
<rect y="138" width="240" height="22" fill="#fff" opacity=".35"/>
${kid(120,80,.86,{eyes:"dot",brows:"angry",mouth:"flat",shirt:"#FF9EC1",extra:band,arms:[[-30,48],[28,48]]})}
<path d="M176 118l-8-30l-16-8" stroke="#8A8FA3" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M158 76l-14 2l6 14z" fill="#FFD23F" stroke="#E0A800" stroke-width="1.2" stroke-linejoin="round"/><path d="M146 86L118 118h44z" fill="#FFF2B3" opacity=".55"/>
<rect x="50" y="118" width="140" height="9" rx="3" fill="#E3A26B"/><path d="M60 127v28M180 127v28" stroke="#D9925B" stroke-width="5" stroke-linecap="round"/>
<rect x="58" y="110" width="34" height="8" rx="2" fill="#6ECBFF"/><rect x="61" y="102" width="30" height="8" rx="2" fill="#FFC93C"/><rect x="59" y="94" width="32" height="8" rx="2" fill="#B8EBA0"/>
<path d="M106 118l6-9h30l-6 9z" fill="#fff" stroke="#D5DBE6" stroke-width="1"/><path d="M116 113h18" stroke="#B9C8D8" stroke-width="1.2"/>
<circle cx="140" cy="111" r="5" fill="${C.skin}" stroke="${C.line}" stroke-width="1.5"/><path d="M137 114l-7 -16" stroke="#FFB703" stroke-width="3" stroke-linecap="round"/>
<rect x="168" y="114" width="16" height="4" rx="2" fill="#8A8FA3"/>
${drop(150,58,.8)}`,"#DFF5FF","#FFF7DC");
},
"隔岸觀火":()=>{
  const flame=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -18q10 10 8 20q-1 8-8 8q-7 0-8-8q-1-6 4-10q0 5 3 5q3-6 1-15z" fill="#FF8A3D"/><path d="M0 -6q5 6 4 11q-1 5-4 5q-4 0-4-5q0-5 4-11z" fill="#FFD23F"/></g>`;
  return svg(`<path d="M0 86H102Q94 122 80 160H0Z" fill="#B8EBA0"/><path d="M102 86H146Q150 122 162 160H80Q94 122 102 86Z" fill="#9FD8F5"/><path d="M146 86H240V160H162Q150 122 146 86Z" fill="#E9DFC9"/>
<g stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"><path d="M108 104q6-4 12 0t12 0"/><path d="M100 126q7-4 14 0t14 0"/><path d="M96 146q7-4 14 0t14 0t14 0"/></g>
${puffs([[216,16,10],[230,8,8],[202,8,7],[190,18,6]],"#B7B0C4",".85")}
<rect x="172" y="64" width="54" height="44" fill="#FFDDB0"/><path d="M164 68L199 40L234 68Z" fill="#C98B6B"/><rect x="190" y="78" width="18" height="18" fill="#FF8A3D"/>
${flame(184,46,1)}${flame(208,40,1.25)}${flame(199,86,.6)}${flame(226,62,.8)}${flame(170,70,.6)}
${kid(166,118,.5,{legs:1,eyes:"wow",brows:"worry",mouth:"open",shirt:"#FFD23F",arms:[[-32,-6],[32,-6]]})}
${txt(211,138,"失火了！",13,"#FF5C5C")}
<rect x="6" y="134" width="14" height="12" rx="2" fill="#FF8FB1"/><path d="M13 134l4-9" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
<path d="M30 144q18 12 36 0" stroke="#7BA7FF" stroke-width="9" stroke-linecap="round" fill="none"/>
${kid(48,98,.74,{eyes:"smug",mouth:"smile",shirt:"#6ECBFF",arms:[[12,46],[-12,50]]})}
${bubble(4,22,92,24,50,66)}${txt(50,39,"不關我的事～",12,"#5B6AA8")}`,"#FFE9D6","#FFF6E6");
},
"江郎才盡":()=>{
  const ball=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#B9C8D8" stroke-width="1.5"/><path d="M${x-r*.5} ${y-r*.2}l${r*.5} ${r*.4}l${r*.4} ${-r*.5}M${x-r*.4} ${y+r*.5}l${r*.7} ${-r*.2}" stroke="#B9C8D8" stroke-width="1.2" fill="none"/>`;
  return svg(`${ground("#FFE6C7",140)}
<rect x="8" y="50" width="56" height="5" rx="2" fill="#E3A26B"/>
<path d="M26 22h20v8q0 10-10 10q-10 0-10-10z" fill="#FFD23F"/><path d="M26 25q-7 0-6 5q1 5 7 5M46 25q7 0 6 5q-1 5-7 5" stroke="#FFD23F" stroke-width="2.5" fill="none"/><rect x="33" y="40" width="6" height="5" fill="#F0B400"/><rect x="28" y="45" width="16" height="5" rx="1.5" fill="#F0B400"/>${star(54,24,4)}${star(16,34,3.5)}
${txt(36,70,"以前得過獎",11,"#C0703A")}
${bubble(146,6,84,42,140,60)}<circle cx="170" cy="23" r="10" fill="#D5DBE6"/><rect x="165" y="32" width="10" height="6" rx="2" fill="#AEB9CC"/><path d="M160 12l20 22M180 12l-20 22" stroke="#FF6B6B" stroke-width="2.5" stroke-linecap="round"/>${txt(206,32,"沒靈感",12,"#7D8499")}
${kid(120,84,.88,{eyes:"tired",brows:"worry",mouth:"wavy",shirt:"#B9A6FF",arms:[null,[28,48]],armsF:[[-30,-12]]})}
${drop(92,58,.8)}
<rect x="56" y="120" width="128" height="9" rx="3" fill="#E3A26B"/><path d="M66 129v26M174 129v26" stroke="#D9925B" stroke-width="5" stroke-linecap="round"/>
<path d="M98 120l7-11h36l-7 11z" fill="#fff" stroke="#D5DBE6" stroke-width="1"/>
<g transform="rotate(-14 150 114)"><rect x="148" y="112" width="24" height="4.5" rx="2" fill="#FFB703"/><path d="M148 112l-6 2.2l6 2.3z" fill="#F7DDB8"/></g>
<path d="M10 122h28l-4 26h-20z" fill="#BDEBFF" stroke="#7FC8F0" stroke-width="2" stroke-linejoin="round"/>${ball(18,118,6)}${ball(30,114,6.5)}
${ball(50,150,6)}${ball(206,150,7)}${ball(224,144,5.5)}${ball(192,144,5)}
${txt(76,100,"唉…",13,"#7D8499")}`,"#EFE8FF","#FFFDF0");
},
"不同凡響":()=>{
  const violin=`<g transform="translate(-14 31) rotate(-58)"><rect x="-2" y="-36" width="4" height="24" fill="#8B5E3C"/><circle cx="0" cy="-37" r="3.2" fill="#8B5E3C"/><ellipse cx="0" cy="-6" rx="8" ry="9" fill="#E08A3C"/><ellipse cx="0" cy="8" rx="10.5" ry="11" fill="#E08A3C"/><path d="M-1.2 -30v40M1.2 -30v40" stroke="#FFF2B3" stroke-width=".9"/></g><path d="M26 42L-40 12" stroke="#6B4A38" stroke-width="2.2" stroke-linecap="round"/>`;
  let val="";for(let i=0;i<8;i++)val+=`<path d="M${i*30} 0h30v10q-15 14-30 0z" fill="#FF7A9C"/>`;
  return svg(`<path d="M120 0L58 136h124z" fill="#FFF7C2" opacity=".75"/>
${ground("#E8B98A",130)}<ellipse cx="120" cy="138" rx="62" ry="10" fill="#FFF2B3" opacity=".8"/>
<path d="M0 0h32q-9 62 5 132h-37z" fill="#FF8FAB"/><path d="M12 8q-5 60 4 120M24 8q-6 60 6 122" stroke="#E8748F" stroke-width="2" fill="none"/>
<path d="M240 0h-32q9 62-5 132h37z" fill="#FF8FAB"/><path d="M228 8q5 60-4 120M216 8q6 60-6 122" stroke="#E8748F" stroke-width="2" fill="none"/>${val}
${kid(120,64,.8,{legs:1,girl:1,eyes:"closed",mouth:"smile",shirt:"#FF9EC1",extra:violin,arms:[[-46,6],null],armsF:[null,[22,40]]})}
${note(54,64,"#FFB703")}${note(170,52,"#FF8FB1","♫")}${note(184,100,"#B9A6FF")}${note(44,106,"#5BC0EB","♫")}
${star(88,28,6)}${star(150,22,5)}${star(198,74,4)}${star(70,86,4,"#FFB3CB")}
${kid(34,152,.5,{eyes:"star",mouth:"o",shirt:"#6ECBFF"})}${kid(206,152,.5,{eyes:"star",mouth:"o",shirt:"#A8E6C2",hairC:"#6B4A38"})}
${txt(120,152,"好厲害！",14,"#E8742C")}`,"#EFE8FF","#FFF9E6");
},
"有福同享":()=>{
  const slice=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="7" rx="13" ry="3.5" fill="#fff" stroke="#D5DBE6" stroke-width="1"/><path d="M-9 5L9 5L7 -7Z" fill="#FFF2DC" stroke="#F0C27B" stroke-width="1" stroke-linejoin="round"/><path d="M-9 5L7 -7l1 3.5z" fill="#FF9EC1"/><circle cx="5" cy="-9" r="2.8" fill="#FF5C5C"/></g>`;
  return svg(`${ground("#FFE6C7",142)}
${kid(120,56,.72,{girl:1,eyes:"happy",mouth:"grin",shirt:"#FF9EC1",arms:[[-52,46],[52,46]]})}
${kid(42,94,.68,{eyes:"happy",mouth:"grin",shirt:"#6ECBFF",arms:[[-28,52],[36,10]]})}
${kid(198,94,.68,{hairC:"#6B4A38",eyes:"happy",mouth:"grin",shirt:"#A8E6C2",arms:[[-36,10],[28,52]]})}
<rect x="30" y="122" width="180" height="10" rx="4" fill="#E3A26B"/><path d="M44 132v22M196 132v22" stroke="#D9925B" stroke-width="5" stroke-linecap="round"/>
<rect x="94" y="98" width="52" height="24" rx="5" fill="#FFF2DC" stroke="#F0C27B" stroke-width="1.5"/><path d="M94 108q6.5 7 13 0t13 0t13 0t13 0v-6q0-6-6-6h-40q-6 0-6 6z" fill="#FF9EC1"/>
<circle cx="106" cy="95" r="3.5" fill="#FF5C5C"/><circle cx="120" cy="94" r="3.5" fill="#FF5C5C"/><circle cx="134" cy="95" r="3.5" fill="#FF5C5C"/>
<path d="M120 90v-9" stroke="#7FD3FF" stroke-width="3" stroke-linecap="round"/><path d="M120 80q-3-4 0-8q3 4 0 8z" fill="#FFB703"/>
${slice(78,94)}${slice(162,94)}
${heart(74,56,.6)}${heart(166,56,.6)}${star(28,40,4)}${star(214,42,4,"#FFB3CB")}
${txt(120,22,"好東西，一起分享！",13,"#FF5C8A")}`,"#FFF4D6","#FFFDF0");
},
"價值連城":()=>{
  const castle=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M-10 0v-16h4v4h4v-4h4v4h4v-4h4v16z" fill="${c}" stroke="#fff" stroke-width="1"/><path d="M-3 0v-6q3-4 6 0v6z" fill="#8B5E3C"/></g>`;
  return svg(`${ground("#F3E3CF",144)}
<path d="M98 144h44l-7-9h-30z" fill="#C9A27E"/><rect x="117" y="40" width="6" height="98" rx="3" fill="#C9A27E"/>
<path d="M54 58L186 22" stroke="#C9A27E" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="40" r="6.5" fill="#FFD23F" stroke="#E0A800" stroke-width="1.5"/>
<path d="M54 58L34 108M54 58L76 108" stroke="#B9A68F" stroke-width="1.5"/>
<path d="M28 108h54q-4 13-27 13t-27-13z" fill="#FFE08A" stroke="#E0A800" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M36 88l9-11h20l9 11l-19 20z" fill="#7FE0C4" stroke="#33A889" stroke-width="1.5" stroke-linejoin="round"/><path d="M36 88h38M45 77l10 11l10-11M55 88v20" stroke="#33A889" stroke-width="1" fill="none"/><path d="M42 86l5-6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
${star(28,70,5)}${star(82,74,4)}${star(56,62,3.5)}${star(20,96,3)}
<path d="M186 22L162 72M186 22L210 72" stroke="#B9A68F" stroke-width="1.5"/>
<path d="M156 72h60q-4 13-30 13t-30-13z" fill="#FFE08A" stroke="#E0A800" stroke-width="1.5" stroke-linejoin="round"/>
${castle(168,72,"#FFB3CB")}${castle(186,72,"#9FD8F5")}${castle(204,72,"#C3B2FF")}
${txt(55,136,"一件寶物",12,"#22967A")}${txt(186,102,"好幾座城",12,"#7C68C4")}
${kid(196,134,.56,{eyes:"star",mouth:"o",shirt:"#FFA06E",arms:[[-30,26],[30,26]]})}
${txt(64,24,"比好幾座城還值錢！",12.5,"#E8742C")}`,"#EFE8FF","#FFF9E6");
},
"相敬如賓":()=>{
  const cup=(x,y)=>`<path d="M${x-6} ${y}h12l-2 9h-8z" fill="#fff" stroke="#7FC8F0" stroke-width="1.5" stroke-linejoin="round"/>`;
  const steam=(x,y)=>`<path d="M${x} ${y}q-3-4 0-8t0-8" stroke="#C9D2E0" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const mus=`<path d="M-9 9q4.5 5 9 0q4.5 5 9 0" stroke="#C9CDD8" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  return svg(`${ground("#FFE6C7",142)}
${bubble(14,12,66,24,58,56)}${txt(47,29,"請用茶",13,"#4E86B8")}${bubble(160,12,66,24,182,56)}${txt(193,29,"謝謝你",13,"#D8588A")}
${heart(120,58,1)}${star(100,40,4)}${star(142,42,3.5,"#FFB3CB")}
<rect x="96" y="126" width="48" height="7" rx="3" fill="#C98B5E"/><path d="M102 133v14M138 133v14" stroke="#B5703F" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="120" cy="116" rx="13" ry="10" fill="#fff" stroke="#7FC8F0" stroke-width="1.5"/><path d="M107 114q-9-2-8 6" stroke="#7FC8F0" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M133 112q8 0 6 8q-2 4-6 2" stroke="#7FC8F0" stroke-width="2" fill="none"/><rect x="115" y="103" width="10" height="4" rx="2" fill="#7FC8F0"/>
${kid(56,88,.8,{rot:8,hairC:"#C9CDD8",eyes:"happy",mouth:"none",shirt:"#8FB8E8",extra:glasses+mus,arms:[[40,30],[42,40]]})}
${cup(94,108)}${steam(94,104)}
${kid(186,88,.8,{rot:-8,hairC:"#DADDE6",under:topBun("#DADDE6"),eyes:"happy",mouth:"smile",shirt:"#F5A8C4",arms:[[-40,40],[-38,30]]})}`,"#FFE4EF","#FFF9E6");
},
"笑裡藏刀":()=>svg(`${ground("#FFE6C7",142)}
<g transform="translate(92 86)">
<path d="M-18 56q-40 10-46-24q18 16 34 6z" fill="#F08A3C"/><path d="M-64 32q3 14 16 16q-10-4-16-16z" fill="#fff"/>
<path d="M-16 36L-42 48" stroke="#F08A3C" stroke-width="9" stroke-linecap="round"/>
<g transform="translate(-45 50) rotate(-58)"><path d="M-3 -4l-20 1.5q-4 2.5 0 5l20 1.5z" fill="#E3E9F1" stroke="#8D9AAE" stroke-width="1.2" stroke-linejoin="round"/><rect x="-4" y="-4.5" width="12" height="9" rx="2.5" fill="#8B5E3C"/></g>
<circle cx="-42" cy="48" r="6" fill="#F08A3C" stroke="#C0621E" stroke-width="1.5"/>
<path d="M-25 64Q-23 22 0 22Q23 22 25 64Z" fill="#F08A3C"/><path d="M-11 64Q-10 36 0 36Q10 36 11 64Z" fill="#FFF2DC"/>
<path d="M18 36L42 18" stroke="#F08A3C" stroke-width="9" stroke-linecap="round"/><circle cx="43" cy="17" r="6" fill="#F08A3C" stroke="#C0621E" stroke-width="1.5"/>
<path d="M-26 -12L-22 -42L-4 -24Z" fill="#F08A3C" stroke="#C0621E" stroke-width="2" stroke-linejoin="round"/><path d="M26 -12L22 -42L4 -24Z" fill="#F08A3C" stroke="#C0621E" stroke-width="2" stroke-linejoin="round"/><path d="M-21 -18L-20 -33L-11 -24Z" fill="#FFC9A8"/><path d="M21 -18L20 -33L11 -24Z" fill="#FFC9A8"/>
<path d="M0 -28Q29 -28 29 -4Q27 14 0 27Q-27 14 -29 -4Q-29 -28 0 -28Z" fill="#F08A3C" stroke="#C0621E" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M-27 2Q-13 -2 0 12Q13 -2 27 2Q23 15 0 25Q-23 15 -27 2Z" fill="#fff"/>
<path d="M-17 -5q5-7 10 0M7 -5q5-7 10 0" stroke="#3A2A1E" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="9" rx="3.6" ry="2.6" fill="#3A2A1E"/><path d="M-10 13q10 11 20 0z" fill="#FF7A8A" stroke="#3A2A1E" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="-19" cy="6" rx="4.5" ry="2.8" fill="#FFA3BC"/><ellipse cx="19" cy="6" rx="4.5" ry="2.8" fill="#FFA3BC"/>
</g>
${star(34,118,4,"#C9D2E0")}
<g transform="translate(190 102)">
<ellipse cx="-9" cy="-34" rx="6.5" ry="17" fill="#fff" stroke="#D9C8BC" stroke-width="1.8"/><ellipse cx="9" cy="-34" rx="6.5" ry="17" fill="#fff" stroke="#D9C8BC" stroke-width="1.8"/><ellipse cx="-9" cy="-33" rx="2.6" ry="10" fill="#FFC2D4"/><ellipse cx="9" cy="-33" rx="2.6" ry="10" fill="#FFC2D4"/>
<path d="M-18 46Q-16 18 0 18Q16 18 18 46Z" fill="#fff" stroke="#D9C8BC" stroke-width="1.8"/>
<path d="M-14 26L-30 12" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-14 26L-30 12" stroke="#D9C8BC" stroke-width="1" stroke-linecap="round" fill="none" opacity="0"/><circle cx="-31" cy="11" r="5" fill="#fff" stroke="#D9C8BC" stroke-width="1.5"/>
<circle r="22" fill="#fff" stroke="#D9C8BC" stroke-width="2"/>
<path d="M-12 0q4-6 8 0M4 0q4-6 8 0" stroke="#6B4A38" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-14" cy="8" rx="4" ry="2.6" fill="#FFA3BC"/><ellipse cx="14" cy="8" rx="4" ry="2.6" fill="#FFA3BC"/><path d="M-4 9q4 4 8 0" stroke="#C98B6B" stroke-width="2" fill="none" stroke-linecap="round"/>
</g>
${bubble(84,6,104,24,104,50)}${txt(136,23,"我們當好朋友吧！",12,"#E8742C")}
${txt(30,62,"嘿嘿…",13,"#7C68C4")}`,"#FFF4D6","#FFFDF0"),
"斬草除根":()=>{
  const weed=(x,y,k,rc)=>{
    const b=[[-11,-18],[-5,-27],[2,-30],[8,-24],[13,-15]].map(([dx,dy])=>`M${x} ${y}Q${x+dx*k*.2} ${y+dy*k*.7} ${x+dx*k} ${y+dy*k}`).join("");
    const r=[[-10,14],[-4,24],[1,30],[7,22],[12,13]].map(([dx,dy])=>`M${x} ${y}Q${x+dx*k*.1} ${y+dy*k*.7} ${x+dx*k} ${y+dy*k}`).join("");
    return `<path d="${r}" stroke="${rc}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="${b}" stroke="#4FB84A" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  };
  return svg(`<circle cx="214" cy="24" r="13" fill="#FFD93D"/>
<rect y="108" width="240" height="52" fill="#DDB083"/><rect y="103" width="240" height="9" fill="#A8E08F"/>
${P(18,148,4,"#C9976B")}${P(150,142,3,"#C9976B")}${P(196,150,5,"#C9976B")}${P(96,150,3.5,"#C9976B")}
${weed(32,106,.95,"#FFF6E3")}${weed(68,106,.8,"#FFF6E3")}
<ellipse cx="112" cy="108" rx="11" ry="3.5" fill="#B98552"/>
${weed(112,72,1.05,"#B5703F")}
${P(105,100,2,"#B5703F")}${P(119,96,1.8,"#B5703F")}${P(113,104,2.2,"#B5703F")}
<g stroke="#FFC93C" stroke-width="2.5" stroke-linecap="round"><path d="M92 52l-7-6M112 42v-9M132 52l7-6"/></g>
${kid(162,43,.75,{legs:1,rot:8,eyes:"squint",brows:"angry",mouth:"grin",shirt:"#FFA06E",arms:[[-58,48],[-55,57]]})}
${drop(196,22,.8)}
<path d="M196 112h38l-5 24h-28z" fill="#E3A26B" stroke="#C98B5E" stroke-width="2" stroke-linejoin="round"/>
<path d="M204 112q-4-10-9-12M212 112q-1-12 2-17M224 112q3-9 8-10" stroke="#4FB84A" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M208 112q3-7-1-11M219 112q1-6 5-8" stroke="#B5703F" stroke-width="1.6" fill="none" stroke-linecap="round"/>
${txt(70,36,"連根拔起！",14,"#3FA34D")}`,"#E2F7FF","#F2FFF6");
},
"烏煙瘴氣":()=>{
  const swirl=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q9-11 18 0q4 9-5 11q-8 0-6-7q2-3 5-1" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`;
  const fist=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${C.skin}" stroke="${C.line}" stroke-width="1.5"/>`;
  return svg(`${ground("#D9CEC0",138)}
<path d="M-10 58Q40 40 96 54T200 46T260 60" stroke="#C3BCD1" stroke-width="9" fill="none" opacity=".5" stroke-linecap="round"/>
<path d="M-10 126Q50 112 110 124T250 116" stroke="#C3BCD1" stroke-width="8" fill="none" opacity=".45" stroke-linecap="round"/>
${puffs([[14,18,17],[62,20,15],[178,14,14],[224,18,16]],"#8E879F")}${puffs([[38,10,19],[86,8,12],[200,6,18],[152,4,11]],"#A59EB5")}
${swirl(30,14,1,"#6F6880")}${swirl(190,8,1.1,"#6F6880")}
<g transform="translate(30 136) rotate(-80) scale(.85)"><path d="M-15 0v17M15 0v17M-9 0v12M9 0v12" stroke="#C98B5E" stroke-width="3.5" stroke-linecap="round"/><rect x="-13" y="-31" width="26" height="24" rx="4" fill="#F7C892" stroke="#C98B5E" stroke-width="2"/><path d="M-5 -26v14M5 -26v14" stroke="#C98B5E" stroke-width="2.5" stroke-linecap="round"/><path d="M-15 -8h30l4 8h-38z" fill="#FFDDA8" stroke="#C98B5E" stroke-width="2" stroke-linejoin="round"/></g>
<path d="M82 82L56 56" stroke="#6ECBFF" stroke-width="9" stroke-linecap="round"/>${fist(54,54)}
<path d="M130 80L158 58" stroke="#FFA06E" stroke-width="9" stroke-linecap="round"/>${fist(160,56)}
<path d="M126 118L150 139" stroke="#7BA7FF" stroke-width="9" stroke-linecap="round"/><ellipse cx="155" cy="142" rx="9" ry="5.5" fill="#B5703F"/>
<path d="M84 120L60 139" stroke="#FFB3CB" stroke-width="9" stroke-linecap="round"/><ellipse cx="55" cy="142" rx="9" ry="5.5" fill="#B5703F"/>
${puffs([[104,98,31],[76,104,22],[134,102,23],[104,122,19],[64,90,13],[148,86,14]],"#BFB8CE")}
${kid(84,66,.5,{eyes:"squint",brows:"angry",mouth:"open",shirt:"#6ECBFF"})}
${kid(128,64,.5,{girl:1,eyes:"squint",brows:"angry",mouth:"open",shirt:"#FFA06E"})}
${puffs([[84,100,18],[106,94,17],[128,98,18],[106,114,17],[70,104,12],[142,104,12]],"#D8D3E3")}
${swirl(88,98,1,"#958EA6")}${swirl(114,106,.9,"#958EA6")}
${burst(60,104,9,"#FFD23F")}${burst(152,110,8,"#FF9EC1")}${burst(106,44,7,"#FFD23F")}
<path d="M108 34l-6 10h6l-4 9l11-12h-6l4-7z" fill="#FF6B6B"/>
<path d="M20 70l26-10l-10 20l-4-8z" fill="#fff" stroke="#AEB9CC" stroke-width="1.5" stroke-linejoin="round"/><path d="M46 60l-14 12" stroke="#AEB9CC" stroke-width="1.5"/>
<circle cx="172" cy="42" r="7" fill="#fff" stroke="#AEB9CC" stroke-width="1.5"/><path d="M168 40l4 3l3-4M169 45l5-1" stroke="#AEB9CC" stroke-width="1.2" fill="none"/>
<path d="M178 36q8-6 14-2" stroke="#AEB9CC" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-dasharray="3 3"/>
<g transform="translate(170 78) rotate(25)"><rect x="-9" y="-6" width="18" height="12" rx="2" fill="#FFB3CB" stroke="#fff" stroke-width="1.5"/><path d="M0 -6v12" stroke="#fff" stroke-width="1.5"/></g>
${txt(40,44,"吵！",14,"#FF5C5C")}${txt(138,40,"鬧！",14,"#FF5C5C")}
${kid(208,112,.58,{eyes:"squint",brows:"worry",mouth:"o",shirt:"#A8E6C2",arms:[null,[30,54]],armsF:[[-2,22]]})}
${puffs([[186,104,5],[179,97,3.5],[190,94,3]],"#BFB8CE")}
${txt(210,76,"咳咳！",12,"#6F6880")}`,"#D9D3E4","#EFE9E2");
},
"息息相關":()=>svg(`${ground("#C9EFB5",138)}
<path d="M62 140V100" stroke="#C98B5E" stroke-width="12" stroke-linecap="round"/>
<circle cx="62" cy="68" r="36" fill="#7FD88A"/><circle cx="34" cy="88" r="22" fill="#6CCB7A"/><circle cx="90" cy="88" r="22" fill="#6CCB7A"/>
<circle cx="52" cy="70" r="3.2" fill="#2F6B3A"/><circle cx="72" cy="70" r="3.2" fill="#2F6B3A"/><path d="M54 80q8 7 16 0" stroke="#2F6B3A" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="45" cy="78" rx="4" ry="2.5" fill="#FFB3CB"/><ellipse cx="79" cy="78" rx="4" ry="2.5" fill="#FFB3CB"/>
${kid(184,70,.8,{legs:1,eyes:"happy",mouth:"open",shirt:"#FFB38A",arms:[[-36,22],[36,22]]})}
<path d="M98 46Q128 14 156 40" stroke="#5BC0EB" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M162 47l-12-2l8-9z" fill="#5BC0EB"/>
<g fill="#E3F6FF" stroke="#5BC0EB" stroke-width="1.5"><circle cx="110" cy="42" r="4.5"/><circle cx="127" cy="33" r="5.5"/><circle cx="144" cy="40" r="4.5"/></g>
${txt(127,17,"氧氣",13,"#2E9AD0")}
<path d="M158 112Q128 138 100 116" stroke="#B9A6FF" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M94 109l12 2l-8 9z" fill="#B9A6FF"/>
${txt(128,152,"二氧化碳",12,"#7C68C4")}
<circle cx="120" cy="80" r="9" fill="none" stroke="#FF8FB1" stroke-width="4"/><circle cx="134" cy="80" r="9" fill="none" stroke="#FFC93C" stroke-width="4"/>
${heart(127,62,.5)}`,"#E2F7FF","#F6FFF0"),
"不修邊幅":()=>{
  const sp=[[-165,38],[-140,44],[-118,36],[-96,46],[-74,38],[-50,45],[-26,37],[-8,42]].map(([a,l])=>{const r=a*Math.PI/180,f=n=>n.toFixed(1);return `<path d="M${f(Math.cos(r-.2)*25)} ${f(Math.sin(r-.2)*25)}L${f(Math.cos(r+.08)*l)} ${f(Math.sin(r+.08)*l)}L${f(Math.cos(r+.2)*25)} ${f(Math.sin(r+.2)*25)}Z" fill="${C.hair}"/>`;}).join("");
  const shirtBits=`<path d="M8 62l16 12l6-12z" fill="#9FD8F5"/><path d="M-1 30l4 8l-6 8l5 8l-4 8" stroke="#fff" stroke-width="1.6" fill="none"/><circle cx="3" cy="38" r="2" fill="#fff"/><circle cx="-3" cy="47" r="2" fill="#fff"/><circle cx="3" cy="56" r="2" fill="#fff"/><ellipse cx="-15" cy="50" rx="6" ry="4.5" fill="#C98B5E" opacity=".75"/><ellipse cx="15" cy="42" rx="4" ry="3" fill="#A7C957" opacity=".8"/><path d="M-12 28l-9-7l11 1z" fill="#fff"/>`;
  const feet=`<path d="M-9 70v12" stroke="#FFD23F" stroke-width="9"/><path d="M-13.5 74h9M-13.5 79h9" stroke="#FF8FB1" stroke-width="1.8"/><ellipse cx="-13" cy="87" rx="10" ry="5.5" fill="#FF6B6B"/><ellipse cx="13" cy="87" rx="10" ry="5.5" fill="#6ECBFF"/><path d="M15 84q7 0 6 5q6-3 9 1" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="15" cy="-5" rx="5" ry="3" fill="#B9A68F" opacity=".65"/>`;
  const fly=(x,y)=>`<path d="M${x-2} ${y-2}l-4-4M${x+2} ${y-2}l4-4" stroke="#AEB9CC" stroke-width="2.2" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2.6" fill="#6B4A38"/>`;
  return svg(`${ground("#FFE6C7",136)}
<rect x="170" y="112" width="58" height="7" rx="3" fill="#E3A26B"/><path d="M178 119v24M220 119v24" stroke="#D9925B" stroke-width="4" stroke-linecap="round"/>
<path d="M199 112V96" stroke="#FFB3CB" stroke-width="5"/><ellipse cx="199" cy="66" rx="20" ry="27" fill="#D7F1FF" stroke="#FFB3CB" stroke-width="4"/><path d="M190 54l10-8M192 64l14-12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<path d="M181 44l16 12M181 44l6 18M181 44l18 2M187 50q5 0 5 8M192 47q8 2 6 10" stroke="#B9C8D8" stroke-width="1.2" fill="none"/>
<g transform="translate(204 108) rotate(-8)"><rect x="-13" y="-3" width="26" height="5" rx="2" fill="#FF8FB1"/><path d="M-11 2v6M-7 2v6M-3 2v6M1 2v6M5 2v6M9 2v6" stroke="#FF8FB1" stroke-width="2"/></g>
${kid(92,58,.95,{legs:1,pants:"#9BB5E8",eyes:"happy",mouth:"grin",shirt:"#9FD8F5",under:sp,onShirt:shirtBits,extra:feet,arms:[null,[32,56]],armsF:[[-31,-12]]})}
<path d="M58 30q-5-6 1-10M52 38q-8-3-6-10" stroke="${C.hair}" stroke-width="2" fill="none" stroke-linecap="round"/>
${fly(140,46)}${fly(36,84)}
<path d="M140 46q10 8 2 16q-8 6-14-2" stroke="#AEB9CC" stroke-width="1.4" fill="none" stroke-dasharray="3 3"/>
<g stroke="#B7C98A" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M132 112q-5-6 0-12t0-12"/><path d="M144 118q-5-6 0-12t0-12"/></g>
${txt(150,140,"亂糟糟",13,"#C98B5E")}`,"#FFF4D6","#FFFDF0");
},
"幸災樂禍":()=>svg(`${ground("#FFE6C7",128)}
<path d="M22 150q8-10 16-4q-2-10 8-12q-2 10 6 14q-14 8-30 2z" fill="#FFD93D" stroke="#F0B400" stroke-width="1.2"/>
<path d="M58 140L32 149M84 140L112 149" stroke="#7BA7FF" stroke-width="8" stroke-linecap="round"/>
${kid(70,98,.72,{eyes:"squint",brows:"worry",mouth:"sad",shirt:"#A8E6C2",arms:[[-38,58],[38,58]]})}
${drop(55,102,.8)}${drop(86,102,.8)}
${star(46,62,6)}${star(96,60,5,"#FFB3CB")}<path d="M52 56q18-12 38-2" stroke="#FFD23F" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
<ellipse cx="134" cy="150" rx="14" ry="4.5" fill="#FFB3CB"/><g transform="translate(126 146) rotate(112)"><path d="M-6 0L0 18L6 0Z" fill="#F0C27B" stroke="#D9A066" stroke-width="1.2" stroke-linejoin="round"/><circle cx="0" cy="-4" r="8" fill="#FF9EC1"/></g>
${kid(186,66,.84,{legs:1,eyes:"squint",mouth:"grin",shirt:"#FFA06E",arms:[[-50,26],[12,52]]})}
<path d="M144 88l-10 3" stroke="${C.line}" stroke-width="3" stroke-linecap="round"/>
<g stroke="#FF9EC1" stroke-width="2.5" stroke-linecap="round"><path d="M222 44l8-5M226 56l9-1M150 40l-8-5"/></g>
${txt(196,24,"哈哈哈！",15,"#FF5C8A")}`,"#E2F7FF","#FFF9E6"),
"七零八落":()=>{
  const shirt=(x,y,r,c)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-8 -12l-12 6l5 8l5-3v15h20v-15l5 3l5-8l-12-6q-4 5-8 0z" fill="${c}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`;
  const pants=(x,y,r,c)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-10 -13h20l3 27h-10l-3-16l-3 16h-10z" fill="${c}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`;
  const sock=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-4 -12h9v13l8 5q3 6-4 6h-13z" fill="${c}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M-4 -7h9" stroke="#fff" stroke-width="2"/></g>`;
  return svg(`<path d="M0 114Q120 102 240 114V160H0Z" fill="#B8EBA0"/>
<g stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M52 24q20-10 40 0t36-2"/><path d="M100 48q16-8 32 0t30-2"/><path d="M36 92q12-6 24 0"/></g>
<path d="M22 126V38" stroke="#C98B5E" stroke-width="5" stroke-linecap="round"/>
<path d="M112 136L172 124" stroke="#C98B5E" stroke-width="5" stroke-linecap="round"/>
<path d="M22 42Q54 66 76 96T112 134" stroke="#E0A458" stroke-width="2" fill="none"/>
${sock(40,66,6,"#FFD23F")}<rect x="38" y="50" width="4" height="8" rx="1.5" fill="#FF8FB1"/>
${pants(66,112,14,"#FFB38A")}${shirt(96,62,-24,"#A8E6C2")}${sock(140,84,42,"#B9A6FF")}${shirt(134,142,22,"#FF9EC1")}${pants(178,146,-72,"#7BA7FF")}${sock(86,148,96,"#FF8FB1")}${sock(168,104,-30,"#FFD23F")}
${kid(210,82,.62,{legs:1,eyes:"wow",brows:"worry",mouth:"open",shirt:"#6ECBFF",arms:[[-32,-4],[32,-4]]})}
${txt(204,44,"哎呀！",14,"#FF5C8A")}`,"#E2F7FF","#F6FFF0");
},
"一團和氣":()=>{
  const xs=[42,94,146,198],sh=["#6ECBFF","#FF9EC1","#B8EBA0","#FFC08A"],hc=[C.hair,C.hair,"#6B4A38",C.hair];
  const ks=xs.map((x,i)=>kid(x,84,.66,{legs:1,girl:i%2===1,hairC:hc[i],eyes:"happy",mouth:"grin",shirt:sh[i],arms:[i===0?[-36,-12]:[-40,32],i===3?[36,-12]:[40,32]]})).join("");
  return svg(`<circle cx="120" cy="78" r="74" fill="#FFF2B3" opacity=".7"/>${ground("#FFE6C7",136)}
${ks}
${heart(68,34,.7)}${heart(120,24,1)}${heart(172,34,.7)}${star(22,40,4)}${star(220,42,4)}
${txt(120,155,"大家和和氣氣",13,"#E8742C")}`,"#FFF4D6","#FFE9EF");
},
"潛移默化":()=>svg(`${ground("#FFE6C7",144)}
<rect x="22" y="58" width="172" height="66" rx="16" fill="#FFC2D4"/><rect x="12" y="104" width="192" height="38" rx="12" fill="#FFB3CB"/>
<path d="M104 44Q128 20 150 54" stroke="#FFC93C" stroke-width="2.5" stroke-dasharray="4 4" fill="none" stroke-linecap="round"/><path d="M153 60l-9-4l8-6z" fill="#FFC93C"/>
${star(112,32,4)}${star(128,26,5)}${star(142,36,4)}
${kid(76,72,.9,{hairC:"#6B4A38",eyes:"happy",mouth:"smile",shirt:"#8FB8E8",extra:glasses,arms:[[-18,48],[18,48]]})}${book(76,117,1.3,"#FF8A5C")}
${kid(152,92,.62,{girl:1,eyes:"happy",mouth:"smile",shirt:"#FFD98A",arms:[[-18,48],[18,48]]})}${book(152,123,.9,"#FF8A5C")}
<path d="M206 126h22l-3 18h-16z" fill="#E3A26B" stroke="#C98B5E" stroke-width="1.5" stroke-linejoin="round"/><path d="M217 126v-16" stroke="#4FB84A" stroke-width="3" stroke-linecap="round"/>${leaf(217,112,-150,"#6CCB7A")}${leaf(217,112,-30,"#7FD88A")}${star(230,98,3.5)}
${txt(176,22,"不知不覺也愛看書",12,"#C0703A")}`,"#E6FAEC","#FFFDF0"),
"人去樓空":()=>{
  const win=(x,y)=>`<rect x="${x}" y="${y}" width="24" height="26" rx="2" fill="#AEB9D0" stroke="#fff" stroke-width="3"/><path d="M${x+3} ${y+23}l18-20" stroke="#fff" stroke-width="1.5" opacity=".6"/>`;
  return svg(`${ground("#E9DFC9",138)}
${puffs([[40,20,10],[54,16,12],[68,22,9]],"#D5DBE8")}
<rect x="112" y="42" width="110" height="98" fill="#EFE3D0"/><path d="M100 46L167 10L234 46Z" fill="#C9B6A6"/>
${win(124,54)}${win(186,54)}${win(124,98)}
<rect x="176" y="98" width="28" height="42" fill="#7F8BA8"/><path d="M176 98l-13 6v40l13-4z" fill="#C9A27E" stroke="#A9825E" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M112 42l22 0M112 42l18 12M112 42l8 20M112 42l0 24M122 42q0 8-10 10M130 44q-2 14-18 14" stroke="#B9C3D6" stroke-width="1" fill="none"/>
<g transform="rotate(-6 158 82)"><rect x="140" y="88" width="34" height="0" fill="none"/></g>
<g transform="rotate(5 196 86)"><rect x="180" y="84" width="34" height="13" rx="2" fill="#fff" stroke="#C9D2E0" stroke-width="1"/>${txt(197,94.5,"已搬走",9.5,"#7D8499")}</g>
<path d="M96 140V118" stroke="#A9825E" stroke-width="4" stroke-linecap="round"/><g transform="rotate(-14 96 114)"><rect x="84" y="106" width="24" height="14" rx="3" fill="#FF8FAB"/><rect x="90" y="101" width="13" height="8" fill="#fff" stroke="#C9D2E0" stroke-width="1"/></g>
${leaf(64,146,20,"#E8A34B")}${leaf(110,150,-30,"#D98B4B")}${leaf(214,148,60,"#E8A34B")}${leaf(150,24,-40,"#E8A34B")}${leaf(228,112,10,"#D98B4B")}
<path d="M134 22q12-6 24 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
${kid(50,92,.74,{legs:1,eyes:"dot",brows:"worry",mouth:"sad",shirt:"#9FD8F5",arms:[[-30,52],[32,46]]})}
<rect x="66" y="122" width="16" height="13" rx="2" fill="#FF9EC1"/><path d="M74 122v13M66 128h16" stroke="#fff" stroke-width="2"/><path d="M74 122q-5-7-8-2q3 3 8 2zM74 122q5-7 8-2q-3 3-8 2z" fill="#FFD23F"/>
${bubble(6,10,92,24,50,60)}${txt(52,27,"朋友搬走了…",12,"#5B6AA8")}`,"#E4EAF6","#FFF4E6");
},
"一視同仁":()=>svg(`${ground("#FFE6C7",144)}
${bubble(84,8,124,26,66,44)}${txt(146,26,"每個人都一樣多！",12.5,"#7C68C4")}
${kid(46,76,.92,{legs:1,pants:"#8E99C8",hairC:"#8B5E3C",under:topBun("#8B5E3C"),eyes:"happy",mouth:"grin",shirt:"#B9A6FF",extra:glasses,arms:[[-30,54],[44,30]]})}
${kid(122,100,.58,{legs:1,eyes:"happy",mouth:"grin",shirt:"#6ECBFF",arms:[[-16,46],[16,46]]})}${apple(122,128,.9)}
${kid(168,100,.58,{legs:1,girl:1,hairC:"#6B4A38",eyes:"happy",mouth:"grin",shirt:"#FF9EC1",arms:[[-16,46],[16,46]]})}${apple(168,128,.9)}
${kid(214,100,.58,{legs:1,skin:"#F0CBA8",hairC:"#3A2A1E",eyes:"happy",mouth:"grin",shirt:"#B8EBA0",arms:[[-16,46],[16,46]]})}${apple(214,128,.9)}
${txt(145,132,"＝",13,"#FF8FB1")}${txt(191,132,"＝",13,"#FF8FB1")}
${heart(122,66,.55)}${heart(168,66,.55)}${heart(214,66,.55)}`,"#E2F7FF","#FFFDF0"),
"破鏡重圓":()=>{
  const zig="l-4-10l7-10l-7-10l7-10l-5-10l2-10";
  return svg(`${ground("#FFE6C7",142)}
${heart(120,26,1.15)}${heart(96,40,.5,"#FFB3CB")}${heart(146,40,.5,"#FFB3CB")}
<path d="M117 46A30 30 0 0 0 117 106${zig}Z" fill="#DDF3FF" stroke="#FFC93C" stroke-width="4" stroke-linejoin="round"/>
<path d="M123 46A30 30 0 0 1 123 106${zig}Z" fill="#DDF3FF" stroke="#FFC93C" stroke-width="4" stroke-linejoin="round"/>
<path d="M98 66l8-8M100 78l14-14M128 92l12-12M134 98l8-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
${star(120,112,4)}${star(104,112,3,"#FFB3CB")}${star(136,112,3,"#FFB3CB")}
<g fill="none" stroke="#FF8FB1" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M88 124h18M100 118l6 6l-6 6"/><path d="M152 124h-18M140 118l-6 6l6 6"/></g>
${kid(42,92,.76,{legs:1,hairC:"#6B4A38",eyes:"happy",mouth:"grin",shirt:"#8FB8E8",arms:[[-30,52],[58,-20]]})}
${kid(198,92,.76,{legs:1,hairC:"#8B5E3C",under:topBun("#8B5E3C"),eyes:"happy",mouth:"grin",shirt:"#F5A8C4",arms:[[-58,-20],[30,52]]})}
${drop(26,96,.6)}${drop(214,96,.6)}
${txt(120,152,"又和好了！",13,"#FF5C8A")}`,"#FFE4EF","#FFF9E6");
},
};
/* ---- 交給成語小達人 ---- */
try { ROOT.setAttribute("data-xdr-scenes", Object.keys(NEW).length + (document.currentScript && document.currentScript.src ? " src" : " inline")); } catch (e) {}
/* 成語小達人自己的插圖表（SC）拿得到就直接登記，之後每張卡片都會自己畫出來 */
try { if (typeof SC === "object" && SC) Object.keys(NEW).forEach(function(k){ SC[k] = NEW[k]; }); } catch (e) {}
/* 已經用表情符號畫出來的卡片，當場換成插圖 */
function swap(){
  const list = document.querySelectorAll(".pic.emo");
  for (let i = 0; i < list.length; i++) {
    const p = list[i], card = p.closest(".card"); if (!card) continue;
    const w = Array.prototype.map.call(card.querySelectorAll(".word .box span"), function(e){ return e.textContent; }).join("");
    if (NEW[w]) { p.classList.remove("emo"); p.style.background = ""; p.innerHTML = NEW[w](); }
  }
}
swap();
try { new MutationObserver(swap).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
