// Builds each project's layout SVG from its current name and size, so it is never stale.
// Units are inches. Red = cut through, blue = pocket or groove, black = engrave or drill.
const CUT='#ff0000',POCKET='#0000ff',MARK='#000000';
const n3=v=>Math.round(v*1000)/1000;
const rect=(x,y,w,h,c=CUT,r=0)=>`<rect x="${n3(x)}" y="${n3(y)}" width="${n3(w)}" height="${n3(h)}" rx="${n3(r)}" stroke="${c}"/>`;
const hole=(x,y,d,c=MARK)=>`<circle cx="${n3(x)}" cy="${n3(y)}" r="${n3(d/2)}" stroke="${c}"/>`;
const word=(t,x,y,size)=>`<text x="${n3(x)}" y="${n3(y)}" font-family="Georgia,serif" font-size="${n3(size)}" text-anchor="middle" fill="${MARK}" stroke="none">${String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}</text>`;
const paw=(x,y,k)=>`<ellipse cx="${n3(x)}" cy="${n3(y+.35*k)}" rx="${n3(.5*k)}" ry="${n3(.4*k)}" stroke="${POCKET}"/>`+[[-.6,-.2],[-.23,-.52],[.23,-.52],[.6,-.2]].map(([a,b])=>hole(x+a*k,y+b*k,.36*k,POCKET)).join('');

function readSize(text){const m=String(text).match(/(\d+(?:\.\d+)?)\s*(?:in\b)?\s*(?:wide)?\s*[×x]\s*(\d+(?:\.\d+)?)\s*(?:in\b)?\s*(?:high)?(?:\s*[×x]\s*(\d+(?:\.\d+)?))?/i);
if(!m)return null;const [w,h,d]=[+m[1],+m[2],+m[3]||0];return w>=2&&h>=2&&w<=96&&h<=96?{w,h,d}:null}

function design(p){const name=p.name.toLowerCase(),size=readSize(p.size),dims=(w,h)=>size||{w,h,d:0};let W,H,body='',label;
if(/leash/.test(name)){({w:W,h:H}=dims(24,14));label='Leash station';const names=p.name.split(/leash/i)[0].split(/&|,|\band\b/i).map(x=>x.trim()).filter(Boolean);if(!names.length)names.push('Name');const c=W/names.length,r=Math.min(2,H/5);
body=`<path d="M0 ${n3(r)}Q0 0 ${n3(r)} 0H${n3(W-r)}Q${W} 0 ${W} ${n3(r)}V${H}H0Z" stroke="${CUT}"/>`;
names.forEach((t,i)=>{const x=c*(i+.5),pw=c*.75,ph=H*.18,fs=Math.min(ph*.65,pw/(t.length*.62));body+=rect(x-pw/2,H*.1,pw,ph,POCKET,ph/2)+word(t,x,H*.1+ph/2+fs*.33,fs)+paw(x,H*.47,Math.min(H*.14,c*.3))+hole(x-c*.2,H*.72,.15)+hole(x+c*.2,H*.72,.15)});
const gap=W>=20?16:W*.7;body+=hole((W-gap)/2,H*.06,.2)+hole((W+gap)/2,H*.06,.2)}
else if(/bit/.test(name)&&/organi|holder|tray/.test(name)){({w:W,h:H}=dims(30,8.5));label='Bit organizer';body=rect(0,0,W,H,CUT,.5);
[[H*.3,.26,1.75,'1/4 in shanks'],[H*.7,.51,2.5,'1/2 in shanks']].forEach(([y,d,step,t])=>{const k=Math.max(1,Math.floor((W-2)/step)+1),x0=(W-(k-1)*step)/2;for(let i=0;i<k;i++)body+=hole(x0+i*step,y,d,POCKET);body+=word(t,W/2,y+H*.17,Math.min(.5,H*.08))})}
else if(/chess.*box/.test(name)){W=10.4;H=10.7;label='Chess box trays';
[0,5.6].forEach(y=>{body+=rect(0,y,10.4,5.1,CUT,.25);for(let i=0;i<7;i++)body+=rect(.35+i*1.42,y+.35,1.18,4.4,POCKET,.3)})}
else if(/chess/.test(name)){const s=dims(18,18),side=Math.min(s.w,s.h),b=side*.08,q=(side-2*b)/8;W=H=n3(side);label='Chessboard';body=rect(0,0,W,H,CUT,.25)+rect(b,b,8*q,8*q,MARK);
for(let r=0;r<8;r++)for(let c=0;c<8;c++)if((r+c)%2)body+=rect(b+c*q,b+r*q,q,q,POCKET)}
else if(/shelf/.test(name)){const s=dims(50,26),d=s.d||12,v=Math.max(1,s.h-1.5);W=Math.max(s.w,v);H=5*d+4;label='Shelf parts';
body=rect(0,0,s.w,d)+rect(0,d+1,s.w,d);for(let i=0;i<3;i++)body+=rect(0,(i+2)*(d+1),v,d)}
else if(/laptop/.test(name)){const s=dims(15,10);W=s.w+1;H=s.h+4;label='Laptop tray and front lip';body=rect(0,0,W,s.h+1,CUT,1);
for(let i=0;i<4;i++)body+=rect(W*.2,2+i*(s.h-3)/3.5,W*.6,.5,CUT,.25);body+=rect(0,s.h+2,W,1.5,CUT,.25)}
else if(/cutting|charcuterie|serving|board/.test(name)&&!/corn/.test(name)){({w:W,h:H}=dims(18,12));label='Cutting board';body=rect(0,0,W,H,CUT,1)+rect(1.75,.75,W-3.5,H-1.5,POCKET,.75)+rect(.5,H/2-2,.75,4,POCKET,.375)+rect(W-1.25,H/2-2,.75,4,POCKET,.375)}
else if(/coaster/.test(name)){W=H=8.5;label='Four coasters';for(const x of [2,6.5])for(const y of [2,6.5])body+=hole(x,y,4,CUT)+hole(x,y,3.25,POCKET)}
else{({w:W,h:H}=dims(12,8));label='Blank outline';body=rect(0,0,W,H,CUT,.5)+word(p.name,W/2,H/2,Math.min(H*.2,W/(p.name.length*.62)))}
const note=label+', '+n3(W)+' × '+n3(H)+' in'+(size?'':' (assumed size: enter width × height in Edit project)');
return {note,big:Math.max(W,H)>31,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${n3(W)}in" height="${n3(H)}in" viewBox="-0.1 -0.1 ${n3(W+.2)} ${n3(H+.2)}"><title>${label}</title><g fill="none" stroke-width="0.04">${body}</g></svg>`}}

function svgPanel(p,i){const d=design(p);return '<h3>SVG layout</h3><p style="background:#fff;border:1px solid #ddd;padding:8px"><img style="width:100%;max-height:420px" alt="Layout preview" src="data:image/svg+xml,'+encodeURIComponent(d.svg)+'"></p><p>'+esc(d.note)+'</p><button onclick="downloadLayout('+i+')">Download SVG</button><p><small>Draft layout: check every size and hole before cutting. Convert text to paths in your CAM software.'+(d.big?' Larger than about 31 in, so check your CNC travel or cut with a saw.':'')+'</small></p>'}
function downloadLayout(i){const p=s.projects[i];download((p.name.replace(/[^\p{L}\p{N}]+/gu,' ').trim()||'layout')+'.svg',design(p).svg,'image/svg+xml')}

// ---- Per-project router settings: added to every project's build guide automatically ----
// Each rule: [name pattern, default wood, [[operation, first-choice bit, optional alternative], ...]]. First match wins.
const projOps=[
[/hold-?down|round material|three-jaw/i,'Plywood',[['Alignment holes, slots and nut pockets','#9-04'],['Outside profile (leave tabs)','#9-04']]],
[/sign|crest|barber|welcome/i,'Pine',[['Large lettering','#6 wide V-bit','#9-02'],['Pockets and card slots','#9-04','#4'],['Fine detail','#9-03','#6'],['Outside profile (leave tabs)','#9-04']]],
[/chess.*box/i,'Hardwood',[['Flatten glued-up panels','#9-01'],['Tray pockets','#9-04','#4'],['Outside profile (leave tabs)','#9-04']]],
[/chess/i,'Hardwood',[['Flatten the surface','#9-01'],['Square pockets for resin or inlay','#4','#1'],['Outside profile (leave tabs)','#9-04']]],
[/leash/i,'Pine',[['Name lettering','#6 wide V-bit','#9-02'],['Paw pockets','#4','#1'],['Fine detail','#9-03'],['Outside profile (leave tabs)','#9-04']]],
[/cutting|charcuterie|serving/i,'Hardwood',[['Flatten the board','#9-01'],['Juice groove and rounded grooves','#5','#2'],['Handle slots','#9-04'],['Outside profile (leave tabs)','#9-04']]],
[/bit organi/i,'Pine',[['Bit pockets','#9-04','#4'],['Engraved labels','#9-03','#6'],['Outside profile (leave tabs)','#9-04']]],
[/./,'Plywood',[['Pockets, dados and joints','#9-04','#4'],['Holes and slots','#9-04'],['Outside profile (leave tabs)','#9-04']]]
];
function opsBlock(p){const r=projOps.find(x=>x[0].test(p.name));window.__opsRule=r;
return '<h3>Router settings for this project</h3><label>Wood <select id="poWood" onchange="opsOut()">'+Object.keys(woods).map(w=>'<option'+(w===r[1]?' selected':'')+'>'+w+'</option>').join('')+'</select></label><div id="poOut"></div><small>Starting estimates, not manufacturer specs. Stepover for pockets: about 40% of cutter diameter (0.10 in for 1/4 in, 0.05 in for 1/8 in). Test on scrap, keep cuts light, leave tabs.</small>'}
function opsOut(){const o=document.getElementById('poOut'),w=document.getElementById('poWood'),r=window.__opsRule;if(!o||!w||!r)return;
o.innerHTML=r[2].map(op=>'<p><b>'+esc(op[0])+'</b></p>'+bitLine(op[1],w.value)+(op[2]?'<p><small>Alternative</small></p>'+bitLine(op[2],w.value):'')).join('')}
addEventListener('load',()=>{const o=window.openProject;if(typeof o!=='function')return;
window.openProject=function(i){o(i);try{const p=s.projects[i],h=[...document.querySelectorAll('#app h3')].find(x=>x.textContent==='Photos and renders');if(!p||!h)return;h.insertAdjacentHTML('beforebegin',opsBlock(p));opsOut()}catch(e){}}});
