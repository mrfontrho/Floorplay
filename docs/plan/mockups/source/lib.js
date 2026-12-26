// Floorplay mock-up kit: palette, primitives, people, furniture, rooms
const fs=require('fs');
const S={N:false,p:'x',k:0,defs:[]};
const C={ink:'#2D1B3F',plum:'#43295C',paper:'#FFF8EC',card:'#FFFFFF',per:'#E9543A',perD:'#B93A2C',perL:'#FF7B5C',gold:'#FFC23C',goldD:'#D98E12',aqua:'#7FD1DC',teal:'#1F8A8C',good:'#17794D',bad:'#C8322B',mute:'#6B5A7A',line:'#E7DAE0'};
const f1=n=>typeof n==='number'?+n.toFixed(1):n;
const at=o=>o?Object.entries(o).map(([k,v])=>` ${k}="${f1(v)}"`).join(''):'';
const R=(x,y,w,h,f,r=0,o)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${r?` rx="${r}"`:''} fill="${f}"${at(o)}/>`;
const O=(x,y,r,f,o)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}"${at(o)}/>`;
const El=(x,y,rx,ry,f,o)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${f}"${at(o)}/>`;
const P=(d,f='none',o)=>`<path d="${d}" fill="${f}"${at(o)}/>`;
const L=(d,s,w=1,o)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${at(o)}/>`;
const G=(x,y,c,s=1,o)=>`<g transform="translate(${f1(x)} ${f1(y)})${s!==1?` scale(${s})`:''}"${at(o)}>${c}</g>`;
const Fl=(w,c)=>`<g transform="translate(${w} 0) scale(-1 1)">${c}</g>`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const T=(x,y,s,z,f=C.ink,o={})=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${z}" fill="${f}" text-anchor="${o.a||'start'}" font-weight="${o.w||(o.d?900:500)}" font-family="${o.d?"'FP Display','Arial Narrow',Impact,sans-serif":"'FP Text',Rubik,system-ui,Arial,sans-serif"}"${o.ls?` letter-spacing="${o.ls}"`:''}>${esc(s)}</text>`;
const mix=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.18)=>mix(c,'#2D1B3F',t),lt=(c,t=.25)=>mix(c,'#FFF8EC',t);
const id=n=>`${S.p}-${n}${++S.k}`;
const lin=(a,b,v=true,oa=1,ob=1)=>{const i=id('g');S.defs.push(`<linearGradient id="${i}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}" stop-opacity="${oa}"/><stop offset="1" stop-color="${b}" stop-opacity="${ob}"/></linearGradient>`);return`url(#${i})`};
const rad=(a,oa=1,b=a,ob=0)=>{const i=id('r');S.defs.push(`<radialGradient id="${i}"><stop offset="0" stop-color="${a}" stop-opacity="${oa}"/><stop offset="1" stop-color="${b}" stop-opacity="${ob}"/></radialGradient>`);return`url(#${i})`};
const clip=(shape,c)=>{const i=id('c');S.defs.push(`<clipPath id="${i}">${shape}</clipPath>`);return`<g clip-path="url(#${i})">${c}</g>`};
const patC={};
const pat=(kind,c)=>{const key=S.p+kind+c;if(patC[key])return patC[key];const i=id('p');const m={
 dots:[8,8,O(2,2,1.1,c)+O(6,6,1.1,c)],stripe:[8,8,R(0,0,3.4,8,c)],pin:[6,6,R(2.5,0,1,6,c)],check:[8,8,R(0,0,4,4,c)+R(4,4,4,4,c)],
 tile:[8,8,R(0,0,8,.9,c)+R(0,0,.9,8,c)],leaf:[12,12,P('M3 7Q3 2 7 1Q8 6 3 7Z',c)+P('M9 12Q8 9 11 7Q13 10 9 12Z',c)],arch:[10,8,L('M0 8A5 6 0 0 1 10 8',c,1.1)+L('M2.5 8A2.5 3 0 0 1 7.5 8',c,1)],
 dia:[10,10,P('M5 1L8 5L5 9L2 5Z',c)],brick:[14,8,R(0,0,14,.8,c)+R(3,0,.8,4,c)+R(0,4,14,.8,c)+R(10,4,.8,4,c)],hz:[12,12,P('M0 12L12 0H6L0 6ZM12 12V6L6 12Z',c)],star:[14,12,O(3,3,.9,c)+P('M10 6l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z',c)]}[kind];
 S.defs.push(`<pattern id="${i}" width="${m[0]}" height="${m[1]}" patternUnits="userSpaceOnUse">${m[2]}</pattern>`);return patC[key]=`url(#${i})`};

// ---------- people: bell-shaped bodies, big heads. (0,0)=feet, ~29px tall
const SK=['#F6C9A4','#8A5236','#D99A6C','#5E3626','#FBDCC0','#B97A50'];
function hair(k,c){return{
 short:P('M-4.9 -24.2Q-5.6 -30.6 0 -30.6Q5.6 -30.6 4.9 -24.6Q3.6 -27 .5 -27Q-3 -27 -4.9 -24.2Z',c),
 bun:O(-1,-31.2,2.4,c)+P('M-5 -23.5Q-5.8 -30.4 0 -30.4Q5.8 -30.4 4.8 -24.8Q2 -27.6 -2 -26.8Q-4 -26.4 -5 -23.5Z',c),
 bob:P('M-5.9 -20.6Q-6.8 -31 0 -31Q6.6 -31 5.8 -20.6Q4.2 -20.4 4 -22L4 -26Q0 -26 -3 -27Q-3.6 -24 -3.8 -20.6Q-5 -20 -5.9 -20.6Z',c),
 afro:O(0,-27.4,6.2,c)+O(-4,-25,3,c)+O(4,-25.4,2.8,c),
 long:P('M-6 -15Q-7 -31 0 -31Q6 -31 5 -24.6Q2 -27.6 -2 -27Q-3 -22 -2.6 -15Q-4.4 -14 -6 -15Z',c),
 bald:'',grey:P('M-4.9 -23Q-6.4 -26 -4.6 -27.6L-3.6 -25ZM4.9 -23Q6.4 -26 4.6 -27.6L3.8 -25Z',c),
 cap:P('M-5 -25.6Q-5 -31 0 -31Q5 -31 5 -25.8L8.6 -25.2Q8.6 -24.2 5 -24.4L-5 -24.6Z',c),
 hat:P('M-5.2 -26Q-5.2 -31.4 0 -31.4Q5.2 -31.4 5.2 -26ZM-6.6 -26.2H7V-24.8H-6.6Z',c),
 scarf:P('M-5.6 -17Q-7 -31.4 0 -31.4Q7 -31.4 5.6 -17Q0 -14.6 -5.6 -17Z',c)}[k]||''}
function man(x,y,o={}){if(S.E)return'';const{s=0,h='short',hc='#3A2230',t='#E9543A',b='#43295C',pose='stand',fl,z=1,ex='',mood=''}=o;const sk=SK[s];const sit=pose==='sit';
 let g=''; const sh='#2B2036';
 if(sit){g+=P('M-1 -9H7Q8.6 -9 8.6 -7.4V0H5.4V-5.6H-2Z',b)+R(5,-1.4,5.4,1.8,sh,.9);}
 else if(pose==='walk'){g+=L('M-1 -9L-4.2 -1',b,3)+L('M1.4 -9L4.4 -1',dk(b,.25),3)+R(-6,-1.6,4.6,1.8,sh,.9)+R(3,-1.6,4.8,1.8,sh,.9);}
 else g+=R(-3.4,-9,2.9,8.4,b)+R(.5,-9,2.9,8.4,dk(b,.25))+R(-3.8,-1.5,4,1.8,sh,.8)+R(.5,-1.5,4.2,1.8,sh,.8);
 if(h==='scarf')0; g+=P('M-3.4 -20.2Q0 -21.8 3.4 -20.2Q5 -14 5.2 -7.6Q0 -6.4 -5.2 -7.6Q-5 -14 -3.4 -20.2Z',t)+P('M1.2 -20.9Q2.6 -20.8 3.4 -20.2Q5 -14 5.2 -7.6Q3.6 -7 1.6 -6.9Q2.6 -13 1.2 -20.9Z',dk(t,.22));
 g+=O(0,-24.8,4.7,h==='scarf'?C.ink:sk); if(h==='scarf')g+=hair(h,hc)+El(.8,-24.4,3.6,3.9,sk);else if(h==='afro')g=hair(h,hc)+g+P('M-4.6 -25.5Q-3 -30 1 -29.6Q4.6 -29 4.7 -25.8Q2 -28 -1 -27.4Q-3.4 -27 -4.6 -25.5Z',hc);else g+=hair(h,hc);
 g+=O(1.2,-24.2,.65,C.ink)+O(3.4,-24.2,.65,C.ink)+(mood==='sad'?L('M1.4 -21.6Q2.4 -22.4 3.4 -21.6',C.ink,.7):L('M1.4 -22.3Q2.4 -21.3 3.4 -22.3',C.ink,.7))+O(.2,-22.4,.8,'#E9543A',{opacity:.35});
 const arm=(d)=>L(d,dk(t,.1),2.5); const hand=(a,b)=>O(a,b,1.35,sk);
 if(pose==='wave')g+=arm('M3 -18L7 -23')+hand(7.6,-24.2)+arm('M-3 -18L-5 -11')+hand(-5.2,-10);
 else if(pose==='type'||pose==='sit')g+=arm('M1 -17.5L5 -13.4L8 -14')+hand(8.8,-14.3);
 else if(pose==='hold')g+=arm('M1 -17.5L4 -13.4L7.4 -15.4')+hand(8.2,-15.8);
 else if(pose==='walk')g+=arm('M0 -17.5L3.6 -11.6')+hand(4.2,-10.6);
 else g+=arm('M0 -17.6L.8 -11.4')+hand(.9,-10.2);
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${fl?-z:z} ${z})">${g}${ex}</g>`}
const kid=(x,y,o)=>man(x,y,{z:.72,...o});
const cat=(x,y,c='#3A2230')=>S.E?'':G(x,y,El(0,-3,4.4,3,c)+O(4,-6.4,2.5,c)+P('M2.2 -7.8L2.6 -10.4L4.2 -8.8ZM4.4 -8.8L6 -10.4L6.2 -7.6Z',c)+L('M-4 -2.4Q-8 -3 -7 -8',c,1.5)+O(4.9,-6.6,.5,C.gold));
const dog=(x,y,c='#E0A45C')=>S.E?'':G(x,y,R(-5,-7,10,5,c,2.4)+R(-4.6,-3.4,1.9,3.6,c)+R(2.6,-3.4,1.9,3.6,dk(c))+R(3.4,-11,6,5,c,2)+R(3.2,-10.6,2,4.6,dk(c,.35),1)+O(8.9,-9,.8,C.ink)+L('M-5 -6.4L-7.6 -9.6',c,1.6));

// ---------- furniture
const cone=(x,y,w,h,o=.24)=>P(`M${x-4} ${y}H${x+4}L${x+w/2} ${y+h}H${x-w/2}Z`,'#FFF1B8',{opacity:o});
const pend=(x,c=C.per,d=10)=>L(`M${x} 0V${d}`,C.ink,.9)+cone(x,d+4,40,52-d-4)+P(`M${x-6.5} ${d+5}Q${x-6} ${d-2} ${x} ${d-2}Q${x+6} ${d-2} ${x+6.5} ${d+5}Z`,c)+El(x,d+5,4.4,1.3,'#FFF3C4');
const flamp=(x,c=C.gold)=>cone(x,28,30,28,.3)+L(`M${x} 57V27`,C.ink,1.3)+R(x-4,56,8,1.8,C.ink,.9)+P(`M${x-4} 19H${x+4}L${x+6.5} 29H${x-6.5}Z`,c)+R(x-6.5,28,13,1.4,'#FFF3C4');
const plant=(x,y,z=1,c='#2F8F6B',pot='#FFF8EC')=>G(x,y,L('M0 -8Q-1 -14 0 -20',dk(c),1.1)+P('M0 -9Q-9 -10 -9 -18Q-1 -17 0 -9ZM0 -10Q8 -13 7 -21Q0 -19 0 -10ZM0 -15Q-5 -20 -1 -26Q4 -21 0 -15Z',c)+P('M0 -9Q-9 -10 -9 -18Q-4 -13 0 -9ZM0 -10Q8 -13 7 -21Q3 -15 0 -10Z',dk(c,.22))+P('M-4.6 -8.6H4.6L3.6 0H-3.6Z',pot)+P('M1 -8.6H4.6L3.6 0H1Z',dk(pot,.2)),z);
const pic=(x,y,w,h,k,fr=C.ink)=>R(x,y,w,h,fr,.8)+R(x+1.3,y+1.3,w-2.6,h-2.6,k==='sun'?'#FFD9A0':k==='sea'?'#BFE6E8':'#FFF8EC')+({sun:O(x+w*.6,y+h*.45,Math.min(w,h)*.2,C.per)+P(`M${x+1.3} ${y+h-1.3}V${y+h*.68}Q${x+w*.4} ${y+h*.45} ${x+w-1.3} ${y+h*.75}V${y+h-1.3}Z`,C.teal),sea:P(`M${x+1.3} ${y+h-1.3}V${y+h*.6}Q${x+w*.3} ${y+h*.5} ${x+w*.5} ${y+h*.6}T${x+w-1.3} ${y+h*.6}V${y+h-1.3}Z`,'#2F77A8')+P(`M${x+w*.5} ${y+h*.2}L${x+w*.72} ${y+h*.56}H${x+w*.5}Z`,C.per),abs:R(x+w*.2,y+h*.22,w*.3,h*.5,C.per)+O(x+w*.62,y+h*.55,Math.min(w,h)*.2,C.teal),cat:P(`M${x+w*.3} ${y+h-1.3}V${y+h*.35}L${x+w*.42} ${y+h*.5}H${x+w*.58}L${x+w*.7} ${y+h*.35}V${y+h-1.3}Z`,C.ink)}[k]||'');
const win=(x,y,w,h,o={})=>{const g=S.N?lin('#232A63','#5B4A94'):lin('#8ED9E6','#E6F6EC');let s=R(x-1.6,y-1.6,w+3.2,h+3.2,o.fr||'#FFF8EC',1)+R(x,y,w,h,g);
 s+=S.N?P(`M${x} ${y+h}V${y+h*.62}H${x+w*.3}V${y+h*.45}H${x+w*.55}V${y+h*.7}H${x+w}V${y+h}Z`,'#171A45')+R(x+w*.36,y+h*.6,1.4,1.4,C.gold)+R(x+w*.7,y+h*.82,1.4,1.4,C.gold):P(`M${x} ${y+h}V${y+h*.68}H${x+w*.3}V${y+h*.5}H${x+w*.55}V${y+h*.74}H${x+w}V${y+h}Z`,'#A7D8D8');
 if(o.blind){for(let i=0;i<o.blind;i++)s+=R(x,y+i*2.6,w,1.5,'#FFF8EC')}else s+=R(x+w/2-.7,y,1.4,h,o.fr||'#FFF8EC')+R(x,y+h*.45,w,1.2,o.fr||'#FFF8EC');
 if(o.cur){const c=o.cur;s+=P(`M${x-3} ${y-3}H${x+w*.3}Q${x+w*.22} ${y+h*.6} ${x+1} ${y+h+4}H${x-3}Z`,c)+P(`M${x+w+3} ${y-3}H${x+w*.7}Q${x+w*.78} ${y+h*.6} ${x+w-1} ${y+h+4}H${x+w+3}Z`,dk(c,.15))+R(x-5,y-4,w+10,1.8,C.ink,.9)}return s};
const sofa=(x,w,c,y=58)=>R(x+1.4,y-19,w-2.8,14,c,4)+R(x+w/2,y-19,w/2-1.4,14,dk(c,.1),4)+R(x+3,y-10,w-6,6,lt(c,.25),2)+R(x,y-13,5,11,dk(c,.15),2.4)+R(x+w-5,y-13,5,11,dk(c,.25),2.4)+R(x+2,y-2.4,2,2.6,C.ink)+R(x+w-4,y-2.4,2,2.6,C.ink);
const table=(x,w,c='#9A5B3C',h=12,y=58)=>R(x+2,y-h,1.8,h,dk(c,.35))+R(x+w-3.8,y-h,1.8,h,dk(c,.35))+R(x,y-h-1.4,w,2.6,c,1);
const chair=(x,c=C.teal,y=58)=>R(x,y-19,2.2,12,c,1)+R(x,y-9,9,2.4,c,1)+R(x+.6,y-7,1.5,7,dk(c,.4))+R(x+7,y-7,1.5,7,dk(c,.4));
const ochair=(x,c=C.per,y=58)=>R(x-1,y-20,3,11,c,1.4)+R(x,y-9.4,9,2.8,dk(c),1.3)+R(x+4,y-7,1.6,5,C.ink)+R(x,y-2.4,9.6,1.4,C.ink,.7)+O(x+1,y-.6,1.1,C.ink)+O(x+8.6,y-.6,1.1,C.ink);
const desk=(x,w,c='#E9C08C',sc='#A8F0EC')=>R(x,42,w,2.6,c,.8)+R(x+w-3,44,2.4,14,dk(c,.3))+R(x+w-14,44.6,11,8,dk(c,.12),.8)+R(x+w-10,48,4,1,C.ink)+R(x+w-16,29.5,14,10,C.ink,1.2)+R(x+w-15,30.5,12,7.6,sc)+R(x+w-13.4,32.2,6,1,'#1F8A8C')+R(x+w-13.4,34.4,8,1,'#1F8A8C')+R(x+w-10.4,39.4,2.8,2.4,C.ink)+R(x+w-12,41.2,6,1,C.ink);
const bed=(x,w,c,o={})=>R(x,34,3,24,'#8B4D3A',1)+R(x+w-2.4,44,2.4,14,'#8B4D3A',1)+R(x+2,46,w-4,8,'#FFF8EC',1.6)+(o.sleep!=null?O(x+10,42.6,4.4,SK[o.sleep])+P(`M${x+5.6} 43Q${x+5} 38 ${x+10} 38Q${x+12} 38.4 ${x+11} 41Q${x+8} 41 ${x+5.6} 43Z`,'#3A2230')+L(`M${x+11} 43.4h1.8`,C.ink,.7):R(x+4,42,11,5,'#FFF8EC',2.2)+R(x+4,45,11,2.4,'#E7DAE0',1.2))+P(`M${x+14} ${o.sleep!=null?42:45}Q${x+w*.6} ${o.sleep!=null?39:44} ${x+w-3} 45V54H${x+14}Z`,c)+P(`M${x+14} 50H${x+w-3}V54H${x+14}Z`,dk(c,.18));
const shelf=(x,y,w,n=1,seed=1)=>{let s='';const cs=[C.per,C.gold,C.teal,'#F7B7C4','#FFF8EC','#5E7FB8'];for(let j=0;j<n;j++){const yy=y+j*11;s+=R(x,yy+9,w,1.6,'#7A4430');let xx=x+1.5,i=seed+j;while(xx<x+w-4){const bw=2+(i*7%3)*.7,bh=5+(i*5%4);s+=R(xx,yy+9-bh,bw,bh,cs[(i*5+j)%6]);xx+=bw+(i%4==0?3:.4);i++}}return s};
const fridge=(x,c='#BFE6E8')=>R(x,26,13,32,c,1.8)+R(x+7,26,6,32,dk(c,.12),1.8)+R(x,37,13,1,dk(c,.35))+R(x+2,31,1.2,4,C.ink)+R(x+2,40,1.2,5,C.ink)+R(x+6,29,3,3,C.per,.4);
const kitchen=(x,w,c)=>R(x,40,w,18,c,1)+R(x,38.4,w,2.4,'#FFF8EC')+R(x+w/2,41.4,.8,15,dk(c,.3))+R(x+w/2-4,46,2,1.2,C.gold)+R(x+w/2+3,46,2,1.2,C.gold)+R(x,56,w,2,dk(c,.4))+L(`M${x} 18H${x+w}`,C.ink,1)+[0.2,.5,.8].map((t,i)=>R(x+w*t-.4,18,.9,4,C.ink)+[O(x+w*t,24.6,3.4,C.per),R(x+w*t-3,22,6,4.6,C.ink,1.2),El(x+w*t,24.4,2,3.2,C.gold)][i]).join('')+R(x+3,33,8,5.4,C.ink,1)+L(`M${x+11} 34h3`,C.ink,1.4)+L(`M${x+5} 30q1.4 -2 0 -4M${x+8.4} 30q1.4 -2 0 -4`,'#FFF8EC',.9);
const rug=(x,w,c)=>El(x+w/2,58.6,w/2,2.2,c)+El(x+w/2,58.6,w/2-4,1.2,lt(c,.35));
const tv=(x,y,w=18)=>R(x,y,w,11,C.ink,1)+R(x+1,y+1,w-2,8.6,'#5BC7D6')+P(`M${x+1} ${y+9.6}L${x+w*.4} ${y+4}L${x+w*.7} ${y+9.6}Z`,'#FFF8EC')+O(x+w*.75,y+4,1.4,C.gold);
const awn=(w,a,b='#FFF8EC')=>{let s='';const n=Math.round(w/12),q=w/n;for(let i=0;i<n;i++)s+=P(`M${f1(i*q)} 0H${f1((i+1)*q)}V9A${f1(q/2)} 4 0 0 1 ${f1(i*q)} 9Z`,i%2?b:a);return R(0,3,w,13,C.ink,0,{opacity:.16})+s+R(0,0,w,2.4,dk(a,.3))};
const sign=(x,y,w,s,bg=C.ink,fg=C.gold)=>R(x,y,w,12,bg,2.4)+R(x+1.2,y+1.2,w-2.4,9.6,'none',1.6,{stroke:fg,'stroke-width':.7})+T(x+w/2,y+9.3,s,9.4,fg,{a:'middle',d:1,ls:.4});

function shell(w,wall,floor,o={}){return R(0,0,w,62,wall)+(o.pat?R(0,0,w,52,pat(o.pat,o.pc||lt(wall,.3))):'')+(o.half?R(0,34,w,18,o.half)+R(0,33,w,1.6,lt(o.half,.5))+(o.hp?R(0,35,w,17,pat(o.hp,lt(o.half,.35))):''):'')+(o.cut?'':P(`M0 0H10L5 52H0Z`,C.ink,{opacity:.08}))+R(0,0,w,3.4,C.ink,0,{opacity:.2})+R(0,52,w,10,floor)+(o.fp?R(0,52,w,10,pat(o.fp,dk(floor,.22))):R(0,55.4,w,.7,dk(floor,.2))+R(0,59,w,.7,dk(floor,.2)))+R(0,50.6,w,1.6,lt(wall,.55))}
module.exports={fs,S,C,R,O,El,P,L,G,Fl,T,mix,dk,lt,id,lin,rad,clip,pat,man,kid,cat,dog,cone,pend,flamp,plant,pic,win,sofa,table,chair,ochair,desk,bed,shelf,fridge,kitchen,rug,tv,awn,sign,shell,SK,f1};
