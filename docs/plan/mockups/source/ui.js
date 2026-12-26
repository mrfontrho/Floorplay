const K=require('./lib');const{fs,S,C,R,O,El,P,L,G,T,mix,dk,lt,lin,rad,clip,pat,man}=K;
const font=()=>['l9:FP Display:900','r5:FP Text:500','r7:FP Text:700'].map(s=>{const[f,n,w]=s.split(':');return`@font-face{font-family:'${n}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(__dirname+'/fonts/'+f+'.woff2').toString('base64')}) format('woff2')}`}).join('');
const doc=(name,w,h,title,fn,night=false)=>{S.p='fp-'+name;S.k=0;S.defs=[];S.N=night;const b=fn();const out=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title><defs><style>${font()}</style>${S.defs.join('')}<clipPath id="fp-${name}-frame"><rect width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#fp-${name}-frame)">${b}</g></svg>`;
 const path=__dirname+'/../'+name+'.svg';fs.mkdirSync(__dirname+'/..',{recursive:true});fs.writeFileSync(path,out);console.log(name,(out.length/1024|0)+'KB')};
const coin=(x,y,r=9)=>O(x,y+r*.12,r,C.goldD)+O(x,y,r,C.gold)+O(x,y,r*.72,'none',{stroke:C.goldD,'stroke-width':r*.12})+T(x,y+r*.48,'$',r*1.4,'#7A4A05',{a:'middle',d:1});
const face=(x,y,r,m)=>{const c={good:'#7ED8A4',ok:'#FFD766',bad:'#FF9C8A'}[m];const s={good:O(x,y,r,c),ok:R(x-r*.92,y-r*.92,r*1.84,r*1.84,c,r*.45),bad:P(`M${x} ${y-r*1.15}L${x+r*1.2} ${y+r*.9}H${x-r*1.2}Z`,c,{stroke:c,'stroke-width':r*.35,'stroke-linejoin':'round'})}[m];const dy=m==='bad'?r*.22:0;return s+O(x-r*.34,y-r*.14+dy,r*.13,C.ink)+O(x+r*.34,y-r*.14+dy,r*.13,C.ink)+L({good:`M${x-r*.42} ${y+r*.24}Q${x} ${y+r*.72} ${x+r*.42} ${y+r*.24}`,ok:`M${x-r*.36} ${y+r*.38}H${x+r*.36}`,bad:`M${x-r*.36} ${y+r*.7}Q${x} ${y+r*.28} ${x+r*.36} ${y+r*.7}`}[m],C.ink,r*.16)};
const star=(x,y,r,f=C.gold)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f,{stroke:f,'stroke-width':r*.2,'stroke-linejoin':'round'})};
const I={
 build:(x,y,c=C.ink,z=1)=>G(x,y,L('M-9 11V-10M-9 -10H11M-9 -5L-4 -10M7 -10V-4',c,2.600)+R(2.500,-4,9,8,c,1.500)+L('M-13 11H-5',c,2.600)+R(-3,8,15,3.400,c,1)+R(0,-.0,0,0,c),z),
 rent:(x,y,c=C.ink,z=1)=>G(x,y,P('M-9 -11H6L10 -7V11H-9Z',c)+L('M-5 -5H3M-5 0H1M-5 5H1',C.paper,1.800)+O(7,6,6.500,C.gold)+T(7,9.700,'$',10,C.ink,{a:'middle',d:1}),z),
 staff:(x,y,c=C.ink,z=1)=>G(x,y,P('M-10 -2Q-10 -11 0 -11T10 -2Z',c)+R(-13,-3,26,3.400,c,1.500)+R(-2,-13,4,8,c,1)+P('M-7 2H7V5Q7 12 0 12T-7 5Z',c),z),
 view:(x,y,c=C.ink,z=1)=>G(x,y,P('M0 -11L12 -5L0 1L-12 -5Z',c)+L('M-11 0L0 5.500L11 0M-11 5L0 10.500L11 5',c,2.400),z),
 goal:(x,y,c=C.ink,z=1)=>star(x,y+.5,11*z,c),
 wrench:(x,y,c=C.ink,z=1)=>G(x,y,L('M-6 7L3 -2',c,4)+P('M1 -9A6.500 6.500 0 0 0 1 0A6.500 6.500 0 0 0 10 0L5.500 -1L3.800 -2.800L4 -6.500Z',c,{transform:'rotate(8 4 -4)'}),z),
 up:(x,y,c=C.ink,z=1)=>G(x,y,P('M0 -7L7 4H-7Z',c,{stroke:c,'stroke-width':2,'stroke-linejoin':'round'}),z),
 lift:(x,y,c=C.ink,z=1)=>G(x,y,R(-8,-10,16,20,c,2)+P('M-4 -1L0 -6L4 -1ZM-4 2L0 7L4 2Z',C.gold),z),
 broom:(x,y,c=C.ink,z=1)=>G(x,y,L('M7 -11L0 1',c,2.400)+P('M-3 -1L4 3L1 11H-10Q-5 6 -3 -1Z',c),z),
 check:(x,y,c=C.good,z=1)=>L(`M${x-5*z} ${y}L${x-1*z} ${y+4*z}L${x+6*z} ${y-5*z}`,c,2.600*z),
};
const shadow=(x,y,w,h,r,d=4)=>R(x,y+d,w,h,C.ink,r,{opacity:.28});
const plate=(x,y,w,h,r=14,f=C.paper)=>shadow(x,y,w,h,r,3)+R(x,y,w,h,f,r);
// top bar: enamel plates. d={cash,rate,day,time,mood,ppl,neg}
function hud(d){let s=plate(12,50,142,48);s+=coin(33,74,12)+T(51,73,d.cash,25,C.ink,{d:1})+T(51,90,d.rate,13,d.neg?C.bad:C.good,{w:700});
 s+=plate(160,50,100,48,14,C.ink)+R(160.5,50.5,99,47,'none',13.5,{stroke:'#7A6394','stroke-width':1})+T(168,71,d.day,d.day.length>6?13:15,C.paper,{w:700})+[0,1,2,3,4].map(i=>star(173.5+i*10,84.500,3.900,i<d.stars?C.gold:'#6A5484')).join('');
 const p=d.paused;s+=R(222,55,33,38,p?C.gold:C.plum,9)+(p?R(231,66,5.500,16,C.ink,1.5)+R(240.500,66,5.500,16,C.ink,1.5):P('M234 62L245 68L234 74Z',C.gold))+T(238.500,88,p?'':'1x',13,p?C.ink:C.paper,{a:'middle',w:700});
 s+=plate(266,50,112,48)+face(286,74,11,d.m||'good')+T(303,73,d.happy,25,C.ink,{d:1})+T(302,90,d.ppl,13,'#5B4A6B',{w:500});return s}
// bottom bar: lift control panel
function bar(active,badge={}){let s=shadow(10,752,370,68,24,4)+R(10,752,370,68,C.ink,24)+R(10.600,752.600,368.800,66.800,'none',23.500,{stroke:'#7A6394','stroke-width':1.200});const it=[['rent','Rents',50],['staff','Staff',122],['view','Views',268],['goal','Goals',340]];
 it.forEach(([k,n,x])=>{const on=active===k;s+=O(x,777,18,'#1C0F2A')+O(x,776,17,on?C.gold:'#5C4676')+I[k](x,776,on?C.ink:C.paper,.8)+T(x,811,n,13,C.paper,{a:'middle',w:700});if(badge[k])s+=O(x+15,763,9.500,C.ink)+O(x+15,763,8,'#FF7B5C')+T(x+15,767.600,badge[k],13,C.ink,{a:'middle',w:700})});
 s+=O(195,773,35,C.ink)+O(195,772,30,C.goldD)+O(195,769,30,C.gold)+P('M170 760A27 27 0 0 1 220 760A30 30 0 0 0 170 760Z','#FFE08A')+I.build(195,770,C.ink,1.150)+T(195,814,'Build',14,C.paper,{a:'middle',w:700});
 return s+home(C.ink)}
const home=(c)=>R(128,832,134,4.500,S.N?'#FFF8EC':c,2.200);
const btn=(x,y,w,h,s,o={})=>R(x,y+3,w,h,o.sh||C.goldD,h/2.600)+R(x,y,w,h,o.f||C.gold,h/2.600)+T(x+w/2,y+h/2+(o.z||20)*.34,s,o.z||20,o.c||C.ink,{a:'middle',d:o.d!==0,w:o.d===0?700:undefined});
const sheet=(y)=>R(0,y-4,390,60,C.ink,26,{opacity:.25})+P(`M0 ${y+26}Q0 ${y} 26 ${y}H364Q390 ${y} 390 ${y+26}V844H0Z`,C.paper)+R(171,y+8,48,4.500,'#CDBBD0',2.200);
const pin=(x,y,ic,f=C.gold)=>G(x,y,P('M-15 -20a15 15 0 1 1 30 0q0 8-10 13l-5 7-5-7q-10-5-10-13z',C.ink,{opacity:.25,transform:'translate(1 2)'})+P('M-15 -20a15 15 0 1 1 30 0q0 8-10 13l-5 7-5-7q-10-5-10-13z',f)+ic);
const close=(x,y)=>O(x,y,17,'#EFE3EA')+L(`M${x-5} ${y-5}L${x+5} ${y+5}M${x+5} ${y-5}L${x-5} ${y+5}`,C.ink,2.600);
module.exports={doc,coin,face,star,I,plate,hud,bar,home,btn,sheet,pin,shadow,close};
