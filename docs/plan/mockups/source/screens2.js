const DD=require('./data');const only=process.argv.slice(2);
const K=require('./lib');const{S,C,R,O,El,P,L,G,Fl,T,mix,dk,lt,lin,rad,clip,pat,man,kid,cat,dog,plant,cone}=K;const X=require('./tower2');const{SL,H}=X;const{U:UN,W:UW,boxes,leak}=require('./units');const U=require('./ui');const{coin,face,star,I,plate,hud,bar,home,btn,sheet,pin,shadow,close}=U;
const doc=(n,...a)=>(!only.length||only.includes(n))&&U.doc(n,...a);
const FIX={s:2,h:'cap',hc:C.gold,t:'#2F77A8',b:'#2F77A8'},CLEAN={s:3,h:'scarf',hc:C.per,t:C.teal,b:C.ink};
const {A,B,C:Cc,D}=DD.P;
const prep=(fl)=>fl.map(f=>f.map(([k,v,q])=>{q={...(q||{})};if(k==='sh'){if(q.car===1)q.car=man(9.5,56,Cc)+man(18.5,56,A);if(q.car===2)q.car=man(14,56,B)}if(q.fix)q.add=leak(24)+man(43,58,{...FIX,pose:'hold',fl:1,ex:L('M8 -16L12 -21','#9AA9B5',2)+O(12.5,-21.6,2,'#9AA9B5')});if(q.reg)q.add=O(9,12,6.6,C.gold)+P(`M9 16l-4-4.200a2.300 2.300 0 0 1 4-2.200a2.300 2.300 0 0 1 4 2.200z`,C.bad);if(q.rent)q.add=(q.add||'')+G(28,30,R(-20,0,40,15,'#FFF8EC',2)+R(-18.600,1.400,37.200,12.200,'none',1.4,{stroke:C.per,'stroke-width':1})+T(0,10.800,'For rent',9.600,C.bad,{a:'middle',d:1})+L('M-13 0V-27M13 0V-27',C.ink,.8));if(q.pack)q.add=boxes(UW[k]*28-9,q.pack);return[k,v,q]}));
const PURP='#1E1040';
// roof life across a given width
function garden(slots,x1,x2){let s=G(x1,-6,R(-14,-9,30,9,'#FFF8EC',1.5)+R(-14,-4,30,4,'#D8C3B4')+X.tree(1,-7,.68)+O(-9,-11,4,'#24765A')+O(11,-11,4.5,'#2F8F6B')+O(12,-13,1.5,'#F48FA5'));
 const m=(x1+x2)/2;s+=G(m-6,-6,L('M-11 0L6 -9M-8 -9L8 0M-10 -5L-16 -17',C.ink,1.6)+L('M-15 -16L-8 -6L7 -6',C.teal,3)+man(-3,-2,{s:0,h:'hat',hc:C.gold,t:C.per,b:'#FFF8EC',pose:'sit',z:.9}))+man(m+16,-6,{s:3,h:'bun',hc:'#2D1B3F',t:C.gold,b:C.teal,pose:'hold'});
 s+=L(`M${x1-6} -36Q${m} -18 ${x2} -40`,C.ink,.9)+[.15,.3,.45,.6,.75,.9].map((t,i)=>{const x=(x1-6)+(x2-x1+6)*t,y=(1-t)**2*-36+2*t*(1-t)*-18+t*t*-40;return(S.N?O(x,y+3,9,rad('#FFD36B',.7)):'')+O(x,y+2.6,2.4,i%2?C.gold:'#FFFDF0')}).join('');return s}
const crane=(x,y,jib,h)=>{let s='';const n=Math.round(h/18);for(let i=0;i<n;i++)s+=L(`M-5 ${-i*18}L5 ${-i*18-18}M5 ${-i*18}L-5 ${-i*18-18}`,C.goldD,1.6);const t=-n*18;s+=L(`M-5 0V${t}M5 0V${t}`,C.gold,2.6)+L(`M-24 ${t}H${jib+8}`,C.gold,3)+L(`M-5 ${t-12}H6L${jib} ${t-2}M0 ${t-12}L-22 ${t-1}`,C.gold,1.8);for(let a=12;a<jib-14;a+=20)s+=L(`M${a} ${t}L${a+10} ${t-10+a/jib*7}L${a+20} ${t}`,C.goldD,1.2);return G(x,y,s+R(-28,t,12,13,C.ink,1.5)+R(-8,t,16,14,C.per,2)+R(0,t+3,7,7,'#BDEBEE',1))};
const hang=(cx,yTop,cy,a,b,w=132)=>L(`M${cx} ${yTop}V${cy-12}M${cx} ${cy-12}L${cx-34} ${cy-1}M${cx} ${cy-12}L${cx+34} ${cy-1}`,C.ink,1.5)+shadow(cx-w/2,cy-2,w,44,10,3)+R(cx-w/2,cy-2,w,44,C.gold,10)+R(cx-w/2+3,cy+1,w-6,38,'none',8,{stroke:C.ink,'stroke-width':1.3,opacity:.55})+T(cx,cy+17,a,17,C.ink,{a:'middle',d:1})+T(cx,cy+34,b,14,C.ink,{a:'middle',w:700});
const bubble=(x,y,s,w)=>R(x-w/2,y+2,w,22,C.ink,11,{opacity:.25})+R(x-w/2,y,w,22,C.paper,11)+coin(x-w/2+12,y+11,7)+T(x-w/2+22,y+15.8,s,14,C.good,{w:700});
const lockSign=(cx,g,w,n)=>R(cx-w*.3,g-30,3,30,'#7A4430')+R(cx+w*.3-3,g-30,3,30,'#7A4430')+shadow(cx-w/2,g-68,w,44,9,3)+R(cx-w/2,g-68,w,44,C.paper,9)+R(cx-w/2+3,g-65,w-6,38,'none',7,{stroke:C.teal,'stroke-width':1.4})+T(cx,g-48.500,'Widen',17,C.ink,{a:'middle',d:1})+T(cx-4,g-32,n,14,C.ink,{a:'end',w:700})+star(cx+5,g-36.500,5.500,C.goldD);
const mapper=(tx,g,z)=>({x:s=>tx+s*SL*z,y:f=>g-f*H*z,z}); // y(f)=top slab line of floor f (1-based), room top
const house=(x,g,w,h,c,rf)=>{let s=R(x,g-h,w,h,c)+R(x+w*.72,g-h,w*.28,h,dk(c,.12));s+=rf?P(`M${x-4} ${g-h}L${x+w/2} ${g-h-rf}L${x+w+4} ${g-h}Z`,'#8E5A7A')+P(`M${x+w/2} ${g-h-rf}L${x+w+4} ${g-h}H${x+w*.72}Z`,'#77486A'):R(x-3,g-h-5,w+6,6,'#8E5A7A');for(let yy=g-h+12;yy<g-40;yy+=28)for(let xx=x+9;xx<x+w-14;xx+=20)s+=R(xx-1.5,yy-1.5,13,17,'#FFF8EC',1)+R(xx,yy,10,14,'#8ED9E6')+R(xx,yy+8,10,6,'#BDEBEE');return s+R(x+w*.3,g-28,15,28,C.teal,2)+O(x+w*.3+12,g-14,1.2,C.gold)};
const dimHole=(h,holes)=>P(`M0 0H390V${h}H0Z`+holes.map(([x,y,w,hh])=>`M${x} ${y}V${y+hh}H${x+w}V${y}Z`).join(''),PURP,{opacity:.55,'fill-rule':'evenodd'});
const frame=(x,y,w,h)=>R(x-2,y-2,w+4,h+4,'none',5,{stroke:C.gold,'stroke-width':4});
const M=DD.mid;
const midTower=(z,tx,g,o={})=>{const n=M.floors.length;const sc=M.floors[0].reduce((a,[k],i,f)=>{if(k==='sh')a.push(f.slice(0,i).reduce((q,[kk])=>q+UW[kk],0));return a},[]);
 return G(tx,g,(o.nostair?'':X.stairs(0))+X.roof(0,-n*H,{slots:M.slots,shafts:o.nogarden?[]:sc,tank:o.nogarden?null:M.slots-1})+(o.nogarden?'':G(0,-n*H,garden(M.slots,SL*(sc[0]+1)+26,SL*(M.slots-1)-22)))+X.tower(0,0,prep(o.floors||M.floors),{slots:M.slots,pl:Math.max(1,1/z)}),z)};
const fitX=(slots,z)=>(390-(slots*SL)*z)/2;
const slotOf=(fl,key,nth=0)=>{let x=0,c=0;for(const[k]of M.floors[fl-1]){if(k===key&&c++===nth)return x;x+=UW[k]}throw Error('no '+key+' on '+fl)};

doc('tower-day',390,844,`Floorplay main screen: a ${M.floors.length}-floor tower, ${M.slots} slots wide, by day`,()=>{const g=698,n=M.floors.length;const z=Math.min(1.12,(g-234)/(n*H));const tx=30;const m=mapper(tx,g,z);const top=m.y(n);
 let s=X.sky(390,844,g)+X.street(390,g,146)+crane(tx+34*z,top-6,150,Math.max(72,top-130))+midTower(z,tx,g);
 const cy=top-Math.max(72,top-130)+4;s+=hang(tx+34*z+148,cy-6,cy+16,M.add[0],M.add[1]);
 {const rx=m.x(M.slots)+7*z+16;const wd=390-rx;s+=P(`M${rx} ${g}q14-9 34-4t${wd-34} 0V${g+3}H${rx}Z`,'#8FBF7A')+[.25,.5,.86].map((t,i)=>L(`M${rx+wd*t} ${g}l-3-8M${rx+wd*t} ${g}l1-11M${rx+wd*t} ${g}l4-7`,'#5E9A5A',1.5)+O(rx+wd*t+1,g-12,2.2,i%2?C.gold:'#F48FA5')).join('');const w=Math.min(76,wd-8),cx=rx+wd/2;s+=lockSign(cx,g,w,M.widenStar);}
 s+=X.bike(48,g+19)+man(118,g+19,{...B,s:5,pose:'walk'})+kid(133,g+19,{s:5,h:'bob',hc:'#A8452A',t:C.per,b:C.teal,pose:'walk'})+man(236,g+19,{s:0,h:'hat',hc:C.ink,t:'#2F77A8',b:C.ink,pose:'walk',fl:1})+man(352,g+19,{...D,pose:'walk',fl:1})+dog(334,g+19);
 M.floors.forEach((f,i)=>{let x=0;f.forEach(([k,,q])=>{if(q&&q.fix)s+=pin(m.x(x)+16,m.y(i+1)+4,I.wrench(0,-21,C.paper,.9),C.bad);if(q&&q.coin)s+=bubble(m.x(x+UW[k]/2),m.y(i+1)-12,q.coin,q.coin.length*8+34);if(q&&q.pack)s+=G(m.x(x+UW[k])-34,m.y(i+1)+10,R(0,0,40,18,C.paper,4)+T(20,13.500,q.days||'4 days',11,C.ink,{a:'middle',w:700}));x+=UW[k]})});
 return s+hud(M.hud)+bar('',{staff:1})});

doc('start',390,844,'Floorplay day one: one floor, seven slots wide, with the crane ready',()=>{const Q=DD.start,g=690,z=1.42,tx=22;const m=mapper(tx,g,z);let s=X.sky(390,844,g);
 s+=house(-26,g,52,150,'#E8B48E',26)+house(318,g,84,186,'#D9A0B4',0);
 // blueprint of what could be
 const ww=7*SL*z;for(let i=1;i<5;i++){const y=m.y(1+i);const o=[0,.95,.7,.45,.22][i];s+=R(tx-8,y+4,ww+16,H*z-6,'#FFFFFF',4,{opacity:o*.26})+R(tx-8,y+4,ww+16,H*z-6,'none',4,{stroke:'#FFFDF4','stroke-width':2,'stroke-dasharray':'9 7',opacity:o})+(i<4?[[1,2],[4,3]].map(([a,b],j)=>R(m.x(a+(i%2?0:.5)),y+34,b*SL*z*.5,30,'none',3,{stroke:'#FFFDF4','stroke-width':1.6,'stroke-dasharray':'5 5',opacity:o*.8})).join(''):'')}
 s+=X.street(390,g,154);
 // vacant lot to the right
 s+=P(`M${m.x(7)+12} ${g}q12-8 28-4t30-2 34 1V${g+3}H${m.x(7)+12}Z`,'#8FBF7A')+[318,336,372].map((x,i)=>L(`M${x} ${g}l-3-9M${x} ${g}l1-12M${x} ${g}l4-8`,'#5E9A5A',1.6)+(i%2?O(x+1,g-13,2.4,C.gold):O(x+4,g-10,2.2,'#F48FA5'))).join('')+lockSign(361,g,54,Q.widenStar);
 s+=G(tx,g,X.roof(0,-H,{slots:7})+G(0,-H,G(26,-6,R(-14,-9,30,9,'#FFF8EC',1.5)+R(-14,-4,30,4,'#D8C3B4')+O(-7,-11,5,'#2F8F6B')+O(3,-13,6,'#24765A')+O(11,-11,4,'#2F8F6B')+O(2,-17,1.800,C.gold)+O(-8,-14,1.700,'#F48FA5'))+G(168,-6,R(-10,-9,20,9,'#E9C08C',1)+R(-7,-16,14,7,'#D9A066',1)+cat(0,-16)))+X.tower(0,0,prep(Q.floors),{slots:7}),z);
 // glowing first slot
 const y=m.y(1);s+=R(m.x(0)+1,y+1,3*SL*z-3,62*z-2,C.gold,3,{opacity:.25})+R(m.x(0)+1,y+1,3*SL*z-3,62*z-2,'none',3,{stroke:C.gold,'stroke-width':3,'stroke-dasharray':'8 6'})+O(m.x(1.5),y+24,14,C.gold)+L(`M${m.x(1.5)-7} ${y+24}h14M${m.x(1.5)} ${y+17}v14`,C.ink,3.4)+T(m.x(1.5),y+55,Q.slot[0],14,C.ink,{a:'middle',w:700})+T(m.x(1.5),y+72,Q.slot[1],14,C.ink,{a:'middle',w:700});
 const roofY=m.y(1);s+=crane(tx+24,roofY-8,196,378);
 s+=hang(tx+218,roofY-8-378+2,roofY-96,Q.add[0],Q.add[1]);
 // neighbors on the pavement
 s+=man(300,g+19,{...D,pose:'wave',z:1.25,fl:1})+dog(272,g+19)+man(214,g+19,{...A,pose:'walk',z:1.25})+X.bike(150,g+20);
 // note from the first tenant
 s+=G(0,0,shadow(12,112,366,78,16,4)+R(12,112,366,78,C.paper,16)+clip(R(22,121,60,60,'#fff',12),R(22,121,60,60,'#C79BD6')+R(22,121,60,60,pat('pin','#D9BCE4'))+G(51,190,man(0,0,{s:1,h:'afro',hc:'#2D1B3F',t:C.gold,b:'#2F77A8',z:2.1})))+T(94,134,Q.who,13,'#5B4A6B',{w:700})+T(94,155,Q.hint[0],17,C.ink)+T(94,175,Q.hint[1],13.5,C.ink,{w:700}));
 return s+hud(Q.hud)+bar('',{})});

doc('build',390,844,'Floorplay: placing a unit in an empty space',()=>{const Q=DD.build;const z=Q.z||1.08,tx=fitX(M.slots,z);const g=384+Q.floor*H*z;const m=mapper(tx,g,z);const [fk,fv]=Q.cards[0];const w=UW[fk]*SL*z,h=62*z;
 let s=X.sky(390,844,700)+midTower(z,tx,g);const gx=m.x(Q.at),gy=m.y(Q.floor);const holes=[[gx,gy,w,h]];let o='';if(Q.other){const[f,a,ws]=Q.other;const r=[m.x(a),m.y(f),ws*SL*z,h];holes.push(r);o=R(...r,C.gold,3,{opacity:.3})+R(...r,'none',3,{stroke:C.gold,'stroke-width':3,'stroke-dasharray':'7 5'})+O(r[0]+r[2]/2,r[1]+h/2,13,C.gold)+L(`M${r[0]+r[2]/2-6} ${r[1]+h/2}h12M${r[0]+r[2]/2} ${r[1]+h/2-6}v12`,C.ink,3)}
 s+=dimHole(844,holes)+o+G(gx,gy,clip(R(0,0,UW[fk]*SL,62,'#fff'),UN[fk](fv)),z)+frame(gx,gy,w,h);
 const tw=Q.tagW||216,tcx=Math.min(378-tw/2,Math.max(12+tw/2,gx+w/2)),ty=gy-54;s+=shadow(tcx-tw/2,ty,tw,42,12,3)+R(tcx-tw/2,ty,tw,42,C.paper,12)+P(`M${gx+w/2-7} ${ty+41}h14l-7 8z`,C.paper)+face(tcx-tw/2+19,ty+21,10,Q.mood||'good')+T(tcx-tw/2+36,ty+17,Q.verdict[0],14,C.ink,{w:700})+T(tcx-tw/2+36,ty+34,Q.verdict[1],14,C.ink,{w:700});
 s+=hud({...M.hud,paused:1})+sheet(506);[['Homes',52],['Offices',122],['Shops',190],['Comfort',259],['Elevators',339]].forEach(([t,x])=>{const on=t===(Q.tab||'Shops');if(on)s+=R(x-32,524,64,34,C.ink,17);s+=T(x,546,t,14.5,on?C.paper:'#5B4A6B',{a:'middle',w:700})});
 Q.cards.forEach(([k,v,n,p,b,lk],i)=>{const x=14+i*134,y=566,cw=126;s+=shadow(x,y,cw,134,14,3)+R(x,y,cw,134,C.card,14)+clip(R(x+5,y+5,cw-10,70,'#fff',10),G(x+5+(UW[k]===2?24:0),y+5,(UW[k]===2?R(-30,0,120,62,'#EFE3EA'):'')+UN[k](v),UW[k]===3?1.38:1.21))+T(x+10,y+95,n,15,C.ink,{w:700})+T(x+10,y+121,p,20,C.ink,{d:1})+T(x+cw-9,y+120,b,13,'#5B4A6B',{a:'end'})+(lk?R(x+5,y+5,cw-10,70,PURP,10,{opacity:.6})+R(x+27,y+28,72,26,C.paper,13)+T(x+58,y+46,`${lk} stars`,14,C.ink,{a:'middle',w:700}):'')+(i?'':R(x,y,cw,134,'none',14,{stroke:C.gold,'stroke-width':4})+O(x+cw-6,y+6,12,C.ink)+I.check(x+cw-6.5,y+6,C.gold,.9))});
 s+=T(16,719,Q.lines[0],14,C.ink,{w:700})+T(16,737,Q.lines[1],14,C.ink);const ar=(x,d)=>R(x,749,54,54,'#D9CBDD',18)+R(x,746,54,54,'#F3E8F0',18)+P(d<0?`M${x+33} 762L${x+20} 773L${x+33} 784Z`:`M${x+21} 762L${x+34} 773L${x+21} 784Z`,C.ink,{stroke:C.ink,'stroke-width':2,'stroke-linejoin':'round'});
 return s+`<g opacity=".45">${ar(14,-1)+ar(74,1)}</g>`+btn(140,746,236,54,Q.cta,{z:23})+T(71,820,Q.spots,13,'#5B4A6B',{a:'middle'})+home(C.ink)});

doc('rent',390,844,'Floorplay: setting the rent on a Family Condo',()=>{const Q=DD.rent,z=1.08,tx=fitX(M.slots,z);const g=140+Q.floor*H*z;const m=mapper(tx,g,z);const a=slotOf(Q.floor,'family',Q.nth||0),gx=m.x(a),gy=m.y(Q.floor),w=84*z,h=62*z;const v=M.floors[Q.floor-1].filter(q=>q[0]==='family')[Q.nth||0][1];
 let s=X.sky(390,844,700)+midTower(z,tx,g,{nostair:1})+dimHole(844,[[gx,gy,w,h]])+frame(gx,gy,w,h)+hud({...M.hud,paused:1})+sheet(258);
 s+='<g transform="translate(0 -14)">'+clip(R(16,292,84,62,'#fff',12),G(16,292,UN.family(v)))+T(112,312,Q.who,21,C.ink,{d:1})+T(112,331,Q.what,14,'#5B4A6B')+T(112,350,Q.since,14,'#5B4A6B')+close(360,308);
 s+=face(34,384,14,Q.mood||'good')+T(56,379,'Happiness',15,C.ink,{w:700})+T(374,379,`${Q.happy} of 100`,15,C.ink,{a:'end',w:700})+R(56,386,318,10,'#EADDE6',5)+R(56,386,318*Q.happy/100,10,'#2FA56D',5)+R(56+318*.6-1,383,2,16,C.ink)+R(56+318*.7-1,383,2,16,C.ink)+T(56+318*.6-4,413,'Stays at 60',13,'#5B4A6B',{a:'end'})+T(56+318*.7,413,'Regular at 70',13,'#5B4A6B');
 Q.parts.forEach(([n,why,val],i)=>{const y=424+i*41,bad=i===Q.worst;s+=R(12,y,366,38,bad?'#FFDCD3':'#FFFFFF',11)+T(24,y+24,n,15,C.ink,{w:700})+T(84,y+16,why,13,'#5B4A6B')+R(84,y+23,216,7,'#E4D5E0',3.5)+R(84,y+23,216*val/100,7,val>=80?'#2FA56D':val>=65?'#E0A21B':C.bad,3.5)+T(336,y+24,val,16,C.ink,{a:'end',d:1})+L(`M355 ${y+13}l6 6-6 6`,'#5B4A6B',2.4)});
 const y=594;s+=T(16,y+14,'Rent',16,C.ink,{w:700})+T(374,y+14,Q.market,14,'#5B4A6B',{a:'end'});
 // this / all toggle
 s+=R(60,y-3,168,26,'#EFE3EA',13)+R(62,y-1,70,22,C.ink,11)+T(97,y+14.500,'This unit',13,C.paper,{a:'middle',w:700})+T(180,y+14.500,Q.all||'All Family',13,'#5B4A6B',{a:'middle',w:700});
 const pm=(x,mi)=>R(x,y+35,50,46,'#D9CBDD',16)+R(x,y+32,50,46,'#F3E8F0',16)+L(`M${x+17} ${y+55}h16`+(mi?'':`M${x+25} ${y+47}v16`),C.ink,4);
 s+=pm(16,1)+pm(324,0)+T(188,y+70,Q.next[0],40,C.ink,{a:'end',d:1})+T(196,y+53,`${Q.pct}%`,17,C.ink,{w:700})+T(196,y+70,'of market',13,'#5B4A6B');
 const n=9,bx=16,bw=358/n;for(let i=0;i<n;i++){const p=70+i*10;s+=R(bx+i*bw+1.500,y+88,bw-3,11,p<100?'#7ED8A4':p<=120?'#FFD766':'#FF9C8A',4)}const px=bx+((Q.pct-70)/10+.5)*bw;s+=R(bx+3.500*bw-1,y+85,2,17,C.ink)+O(px,y+93.500,11,C.ink)+O(px,y+93.500,7.500,C.gold)+T(bx,y+118,'Bargain 70%',13,'#5B4A6B')+T(bx+3.500*bw,y+118,'Fair',13,'#5B4A6B',{a:'middle'})+T(374,y+118,'Steep 150%',13,'#5B4A6B',{a:'end'});
 // now / new
 s+='</g>';const cy=y+112,c=(x,t,v,hot)=>R(x,cy,175,66,hot?C.ink:'#F3E8F0',12)+T(x+12,cy+20,t,13,hot?C.gold:'#5B4A6B',{w:700})+T(x+163,cy+20,`${v[0]}  ·  ${v[1]} happy`,14,hot?C.paper:C.ink,{a:'end',w:700})+T(x+12,cy+39,v[2][0],14,hot?C.paper:C.ink)+T(x+12,cy+56,v[2][1],14,hot?C.paper:C.ink);
 return s+c(16,'Now',Q.now,0)+c(199,'New',Q.next,1)+btn(110,781,264,42,`Set rent to ${Q.next[0]}`,{z:20})+T(56,808,'More',15,C.ink,{a:'middle',w:700})+R(16,781,80,43,'none',16,{stroke:'#CDBBD0','stroke-width':2})+home(C.ink)});

doc('staff',390,844,'Floorplay: hiring workers',()=>{const Q=DD.staff,z=1.08,tx=fitX(M.slots,z),n=M.floors.length;const g=116+n*H*z;let s=X.sky(390,844,700)+midTower(z,tx,g,{nogarden:1})+hud({...M.hud,paused:1});
 s=s.replace('</svg>','')+sheet(290)+T(16,332,'Your crew',27,C.ink,{d:1})+T(16,353,Q.sum,14,'#5B4A6B')+close(360,326)+R(16,362,358,46,'#FFDCD3',12)+I.broom(36,385,C.bad,.95)+T(56,381,Q.warn[0],14,C.ink)+T(56,399,Q.warn[1],14,C.ink,{w:700});
 const looks=[['#F7C9D4',{...CLEAN,pose:'hold',ex:L('M9 -28L9 -4','#8B4D3A',1.5)+P('M6 -6H12L13.5 0H4.5Z',C.gold)}],['#8ED9E6',{...FIX,pose:'hold',ex:L('M8.5 -16L11.5 -22','#6C7D8A',2.2)+O(12,-23,2.3,'#6C7D8A')}],['#C9B6E6',{s:1,h:'hat',hc:C.perD,t:'#7A4FA0',b:C.ink,pose:'wave'}],['#FFD98A',{s:0,h:'bun',hc:'#2D1B3F',t:C.per,b:C.ink,pose:'hold',ex:R(6,-20,6,8,'#FFF8EC',.6)}]];
 Q.rows.forEach(([nm,d,p,k,l,st],i)=>{const y=418+i*100,lock=k===null,[bg,o]=looks[i];s+=shadow(16,y,358,92,16,2)+R(16,y,358,92,C.card,16)+clip(R(24,y+9,66,74,'#fff',12),R(24,y+9,66,74,bg)+R(24,y+9,66,74,pat('dia',lt(bg,.25)))+G(54,y+84,man(0,0,{...o,z:2.35}))+(lock?R(24,y+9,66,74,PURP,0,{opacity:.35}):''))+T(102,y+26,nm,20,C.ink,{d:1});
  if(lock){const dd=Array.isArray(d)?d:[d];s+=dd.map((t,j)=>T(102,y+46+j*17,t,13,'#5B4A6B')).join('')+T(102,y+80,p,13,C.ink,{w:700})+R(248,y+24,114,42,'#EFE3EA',14)+T(305,y+42,'Opens at',13,'#5B4A6B',{a:'middle'})+T(298,y+58,'3',14,C.ink,{a:'middle',w:700})+star(310,y+53.500,5.500,C.goldD)}
  else{const b=(x,mi,hot)=>R(x,y+16,44,44,hot?C.goldD:'#D9CBDD',15)+R(x,y+13,44,44,hot?C.gold:'#F3E8F0',15)+L(`M${x+14} ${y+35}h16`+(mi?'':`M${x+22} ${y+27}v16`),C.ink,3.4);s+=T(102,y+45,d,14,C.ink)+R(102,y+55,108,9,'#EADDE6',4.5)+R(102,y+55,108*l,9,l>.93?C.bad:l>.6?'#E0A21B':'#2FA56D',4.5)+T(102,y+81,st,13,l>.93?C.bad:C.ink,{w:700})+b(228,1)+T(294,y+45,k,28,C.ink,{a:'middle',d:1})+b(316,0,i===Q.hot)+T(294,y+82,p,13,'#5B4A6B',{a:'middle'})}});
 return s+home(C.ink)});

// ---- big tower helpers
const POOL={1:[['closet']],2:[['studio',0],['studio',1],['studio',2],['studio',3],['studio',4],['studio',5],['laundry']],3:[['family',0],['family',1],['family',2],['lounge'],['office',0],['office',2]],4:[['corner',0],['corner',1],['gym']],6:[['pent'],['bigoffice',0]]};
const LOW={1:[['closet']],2:[['shop',0],['shop',1],['shop',2],['shop',3]],3:[['cafe'],['office',0],['office',1],['office',2]],4:[['rest']],6:[['cinema'],['bigoffice',1]]};
function gen(slots,shafts0,n,seed=3,serve=()=>true,cars={},his=[]){let r=seed;const rn=k=>(r=(r*137+59)%1009)%k;const out=[];for(let f=1;f<=n;f++){const row=[];let i=0;const wal=f===1;const shafts=shafts0.map((q,j)=>f<=his[j]?q:-1);const cut=shafts.filter(q=>q>=0).sort((a,b)=>a-b);while(i<slots){if(cut.includes(i)){const si=shafts.indexOf(i);row.push(['sh',0,{skip:!serve(si,f),car:cars[si]===f?1:0}]);i++;continue}if(wal&&(i===3||i===4)){const both=i===3&&!cut.includes(4);row.push([both?'door2':'door1']);i+=both?2:1;continue}let e=i;while(e<slots&&!cut.includes(e)&&!(wal&&(e===3||e===4)))e++;let gap=e-i;const pool=f<=Math.max(3,n*.2)?LOW:f<=n*.42?{...LOW,2:POOL[2],4:POOL[4]}:POOL;while(gap>0){let w=[6,4,3,2,1].filter(q=>q<=gap&&gap-q!==1&&(q>1||gap===1));w=w[rn(w.length)]||gap;const pl=pool[w];const u=pl[rn(pl.length)];row.push([u[0],u[1],{off:rn(10)<3&&!['rest','cinema','pent'].includes(u[0])}]);gap-=w;i+=w}}out.push(row)}return out}
exports.gen=gen;
const BG=DD.big;const serve=(si,f,el=BG.el)=>{const e=el[si];return f===1||f>=e.lo&&f<=e.hi};
const his=BG.el.map(e=>e.hi);const bigFloors=()=>[...gen(BG.slots,BG.el.map(e=>e.slot-1),BG.total-BG.floors.length,5,serve,{0:6,1:13},his),...BG.floors];const fullFloors=()=>{const a=bigFloors();const ex=BG.floors;return[...a.slice(0,16),...ex.slice(0,7),...ex.slice(7),[['corner',0],['family',1],['sh',0,{}],['bigoffice',1]],[['pent'],['closet'],['sh',0,{}],['corner',1],['studio',4]]]};
const strip=(n,a,b,x,y,h)=>{const yy=f=>y+h-(f-1)/(n-1)*h;return R(x-15,y-27,32,h+54,C.ink,16,{opacity:.9})+T(x+1,y-9,n,15,C.gold,{a:'middle',d:1})+T(x+1,y+h+21,'1',15,C.gold,{a:'middle',d:1})+Array.from({length:Math.floor(n/5)+1},(_,i)=>R(x-4,yy(Math.max(1,i*5))-1,10,2,'#A797BC',1)).join('')+R(x-11,yy(b),24,yy(a)-yy(b),C.gold,7,{opacity:.25})+R(x-11,yy(b),24,yy(a)-yy(b),'none',7,{stroke:C.gold,'stroke-width':1.8})};

doc('tower-night',390,844,`Floorplay: the top of a ${BG.total}-floor tower, ${BG.slots} slots wide, at night`,()=>{const z=BG.z||.74,top=BG.topY||186,n=BG.total;const tx=14;const g=top+n*H*z;const all=bigFloors(),from=n-13;const sh=BG.el.map(e=>e.slot-1);let s=X.sky(390,1100,1010);
 s+=G(tx,g,X.roof(0,-n*H,{slots:BG.slots,shafts:[sh[3]],tank:BG.slots-1})+G(0,-n*H,garden(BG.slots,sh[3]*SL+62,(BG.slots-2)*SL))+G(0,-from*H,X.tower(0,0,prep(all.slice(from)),{slots:BG.slots,base:from,pl:1.12})),z);
 const ry=top,cx=tx+BG.slots*SL*z*.5-70;s+=L(`M${cx-34} ${ry-26}V${ry-4}M${cx+34} ${ry-26}V${ry-4}`,C.ink,2);s+=O(cx,ry-46,56,rad('#FF7B5C',.32))+R(cx-53,ry-62,106,33,'#1E1240',7)+R(cx-51,ry-60,102,29,'none',6,{stroke:'#FF7B5C','stroke-width':1.8})+T(cx,ry-39,'Floorplay',23,'#FFE3B0',{a:'middle',d:1});
 return s+strip(n,n-11,n,368,240,360)+hud(BG.hud)+bar('',{})},true);

doc('elevator',390,844,'Floorplay: choosing which floors an elevator serves',()=>{const n=BG.total,rh=15.4,y0=136,x0=44;const all=bigFloors();const isS=i=>BG.el.some(e=>e.slot-1===i),rw=(290-46*BG.el.length)/(BG.slots-BG.el.length);const xs=[0];for(let i=0;i<BG.slots;i++)xs.push(xs[i]+(isS(i)?46:rw));const col={studio:'#9A78B8',family:'#B8706A',corner:'#B8706A',pent:'#4C82A2',office:'#578BA6',bigoffice:'#5779A8',shop:'#C0984E',cafe:'#C0984E',rest:'#B85048',cinema:'#6A4794',laundry:'#76AAB2',lounge:'#86AE8A',gym:'#76B0A0',closet:'#6A5870',door1:'#D9B878',door2:'#D9B878'};
 let s=R(0,0,390,844,lin('#1D1240','#3A2566'))+R(x0-6,y0-6,302,n*rh+10,'#7E3440',4);const yy=f=>y0+(n-f)*rh;
 all.forEach((f,i)=>{let x=0;f.forEach(([k])=>{const a=xs[x],b=xs[x+UW[k]];s+=R(x0+a+.7,yy(i+1),b-a-1.4,rh-2,k==='sh'?'#2A1A48':(col[k]||'#8F7C80'),1);x+=UW[k]})});
 for(let f=1;f<=n;f++)if(f%5===0||f===1||f===n)s+=T(x0-12,yy(f)+rh-3,f,13,'#E9DDF2',{a:'end',w:700});
 const cxOf=e=>x0+xs[e.slot-1]+23;
 BG.el.map((e,j)=>[e,j]).sort((a,b)=>(a[1]===BG.sel)-(b[1]===BG.sel)).forEach(([e,j])=>{const cx=cxOf(e),on=j===BG.sel,w=26;for(let f=1;f<=e.hi;f++){const sv=serve(j,f);s+=R(cx-w/2,yy(f)-1,w,rh,sv?(on?C.gold:'#EADDF2'):'#7E3440')+(sv?R(cx-w/2+4,yy(f)+rh-4,w-8,1.6,on?C.goldD:'#A797BC'):R(cx-w/2,yy(f)+rh/2-1,w,1,'#5C2432')+R(cx-1,yy(f)-1,1,rh/2,'#5C2432')+R(cx-w/4,yy(f)+rh/2,1,rh/2,'#5C2432'))}
  const ty=yy(e.hi);s+=R(cx-w/2,ty-1,w,e.hi*rh,'none',2,{stroke:on?C.paper:'#1D1240','stroke-width':on?1.6:1});if(!on)s+=O(cx,ty+rh/2-2,11,'#EADDF2')+O(cx,ty+rh/2-2,11,'none',{stroke:'#1D1240','stroke-width':1.5})+T(cx,ty+rh/2+3,e.n,15,C.ink,{a:'middle',d:1})+(e.pct>100?O(cx+12,ty-6,7.5,C.bad)+T(cx+12,ty-1.5,'!',13,C.paper,{a:'middle',w:700}):'');
  if(on){[[e.hi,1],[e.lo,0]].forEach(([f])=>{const y=yy(f)+rh/2-1;const lx=f===e.hi?cx-94:cx+28;s+=O(cx,y+2,20,C.ink,{opacity:.35})+O(cx,y,19,C.gold)+O(cx,y,19,'none',{stroke:C.paper,'stroke-width':2.5})+P(`M${cx} ${y-10}l5 6h-10zM${cx} ${y+10}l5-6h-10z`,C.ink)+R(lx,y-13,66,26,C.paper,9)+T(lx+33,y+5,`Floor ${f}`,14,C.ink,{a:'middle',w:700})});const my=yy(20)+rh-3;s+=R(cx-9,my-15,18,16,C.per,3)+O(cx-3.500,my-8,2.800,'#F6C9A4')+O(cx+3.500,my-8,2.800,'#8A5236')}});
 const E=BG.el[BG.sel];s+=hud({...BG.hud,paused:1});const sy=584;s+=sheet(sy)+T(16,sy+40,`Elevator ${E.n}`,25,C.ink,{d:1})+R(152,sy+21,130,26,C.ink,13)+T(217,sy+39,BG.lvl,14,C.gold,{a:'middle',w:700})+close(360,sy+32);
 const bx=16,bw=358,sc=bw/130;s+=T(16,sy+67,BG.note,14,C.ink)+T(374,sy+67,`${E.pct}% full`,15,C.bad,{a:'end',w:700})+R(bx,sy+75,bw,10,'#EADDE6',5)+R(bx,sy+75,Math.min(130,E.pct)*sc,10,C.bad,5)+R(bx+100*sc-1,sy+72,2,16,C.ink);
 const st=(x,t,f)=>T(x,sy+106,t,14,'#5B4A6B')+[0,1].map(i=>R(x+i*124,sy+116,46,44,'#D9CBDD',15)+R(x+i*124,sy+113,46,44,'#F3E8F0',15)+L(`M${x+i*124+15} ${sy+135}h16`+(i?`M${x+i*124+23} ${sy+127}v16`:''),C.ink,3.4)).join('')+T(x+85,sy+145,f,28,C.ink,{a:'middle',d:1});
 s+=st(16,'Lowest floor',E.lo)+st(204,'Highest floor',E.hi)+T(16,sy+180,BG.advice[0],14,C.ink)+T(16,sy+197,BG.advice[1],14,C.ink);
 return s+btn(16,sy+203,358,40,BG.cta,{z:20})+home(C.ink)});

doc('away',390,844,'Floorplay: what happened while you were out',()=>{const Q=DD.away,z=1.08,tx=fitX(M.slots,z),g=698;let s=X.sky(390,844,g)+X.street(390,g,146)+midTower(z,tx,g+60)+R(0,0,390,844,PURP,0,{opacity:.62});
 const y=96;s+=shadow(22,y,346,676,28,6)+R(22,y,346,676,C.paper,28);
 // front desk scene
 let q=R(0,0,346,220,'#F6D7A0')+R(0,0,346,170,pat('arch','#FAE6C2'))+R(0,176,346,44,'#FFF8EC')+R(0,176,346,44,pat('check','#D8C3B4'))+R(0,172,346,5,'#FFF8EC')+cone(173,24,300,150,.35)+R(172,0,2.500,10,C.ink)+P('M150 30Q151 9 173 9T196 30Z',C.per)+El(173,30,15,3.500,'#FFF3C4');
 q+=R(14,26,86,96,'#7A4430',4);for(let j=0;j<4;j++)for(let i=0;i<4;i++)q+=R(20+i*19.500,33+j*21.500,16.500,17.500,C.gold,2)+((i+j)%3?R(23+i*19.500,40+j*21.500,11,8,'#FFF8EC',1):'');
 q+=G(262,20,`<g transform="scale(1.7)">${K.win(8,4,34,34,{cur:C.teal})}</g>`)+G(172,196,man(0,0,{s:1,h:'cap',hc:C.per,t:C.per,b:C.ink,pose:'wave',z:4.300}));
 q+=R(56,138,234,68,'#7A4430',6)+R(48,128,250,14,'#FFF8EC',5)+R(68,152,210,42,'none',5,{stroke:C.gold,'stroke-width':2.500});
 const pile=(x,n)=>Array.from({length:n},(_,i)=>El(x,124-i*7,16,5.500,C.goldD)+El(x,121.500-i*7,16,5.500,C.gold)+El(x,121.500-i*7,10,3,'#FFE08A')).join('');q+=pile(232,6)+pile(268,4)+pile(250,2)+G(90,128,R(-24,-10,46,10,'#FFF1D6',1)+R(-20,-18,44,9,'#F7B7C4',1)+R(-24,-26,42,9,'#BDEBEE',1)+L('M-22 -10L-1 -4L20 -10',C.goldD,1.200))+P('M124 128a9 9 0 0 1 18 0z',C.gold)+O(133,117.500,2,C.goldD)+G(316,206,plant(0,0,2.600));
 s+=clip(P(`M22 ${y+220}V${y+28}a28 28 0 0 1 28-28H340a28 28 0 0 1 28 28V${y+220}Z`,'#fff'),G(22,y,q));
 s+=T(195,y+254,'While you were out',28,C.ink,{a:'middle',d:1})+T(195,y+278,Q.time,15,'#5B4A6B',{a:'middle'});
 s+=T(195,y+336,Q.amt,54,C.ink,{a:'middle',d:1})+T(195,y+362,Q.days,15,C.ink,{a:'middle',w:700})+T(195,y+384,'Nobody moved out. Nothing broke.',14,'#5B4A6B',{a:'middle'});
 s+=R(42,y+402,306,174,'#FFFFFF',18)+star(66,y+426,9)+T(82,y+432,Q.goal,17,C.ink,{d:1});Q.rows.forEach(([a,b,f],i)=>{const yy=y+462+i*30;s+=T(58,yy,a,14,C.ink,{w:700})+T(332,yy,b,14,C.ink,{a:'end'})+R(58,yy+6,274,7,'#EADDE6',4)+R(58,yy+6,274*Math.min(1,f),7,f>=1?'#2FA56D':C.gold,4)+(f>=1?I.check(322-b.length*7.400,yy-5,C.good,.8):'')});
 s+=btn(42,y+597,306,54,Q.cta,{z:24});return s+home(C.paper)});

doc('growth',900,640,`Floorplay: the same building on day one, mid-game and at full size, 30 floors and 14 slots wide`,()=>{const g=590,z=.262;let s=R(0,0,900,640,lin('#5EC3D6','#D9F3E6'));
 s+=O(300,120,74,rad('#FFF3C4',.9))+O(300,120,30,'#FFD766');const cl=(x,y,k)=>G(x,y,P('M0 0a11 11 0 0 1 4-21a17 17 0 0 1 32-4a13 13 0 0 1 22 9a8.6 8.6 0 0 1 2 16z','#FFFDF4')+P('M0 0a11 11 0 0 1 -7-8q20 6 40 2t30-6a8.6 8.6 0 0 1-3 12z','#CBEAEC'),k);
 s+=cl(70,170,1.3)+cl(500,235,.9)+cl(330,220,.8)+cl(812,250,1.1)+cl(560,300,.9);
 const blk=(c,a,wn)=>a.map(([x,w,h,t],i)=>R(x,g-h,w,h,c)+(t===1?P(`M${x} ${g-h+.5}L${x+w/2} ${g-h-18}L${x+w} ${g-h+.5}Z`,c):t===2?R(x+w/2-1,g-h-20,2,20,c):t===3?P(`M${x} ${g-h+.5}A${w/2} ${w/2} 0 0 1 ${x+w} ${g-h+.5}Z`,c):'')+(wn?Array.from({length:Math.floor((h-16)/14)},(_,j)=>R(x+6,g-h+10+j*14,w-12,4,lt(c,.22))).join(''):'')).join('');
 s+=blk('#A9DEE0',[[0,60,210,2],[70,44,260,3],[130,56,180],[240,50,290,1],[300,62,220],[372,40,330,2],[470,60,240,3],[540,50,300],[600,44,210,1],[800,50,300,3],[850,56,230]])+blk('#86CBD1',[[-10,54,120],[52,60,160,1],[200,64,140],[276,44,190,3],[440,54,170],[500,70,130,2],[580,54,190],[790,46,170,1],[842,64,140]],1)+blk('#62B3BE',[[0,70,64],[96,40,90,3],[180,80,56],[280,60,84,1],[440,90,60],[560,60,92],[806,100,70]],1);
 s+=R(0,g,900,50,'#54456B')+R(0,g,900,11,'#E9C9A8')+R(0,g,900,2,'#FFF1D6')+R(0,g+11,900,2,'#43295C');
 const place=(x,fl,slots,shafts,ex='')=>G(x,g,(fl.length>3?X.stairs(0):'')+X.roof(0,-fl.length*H,{slots,shafts,tank:fl.length>3?slots-1:null})+(fl.length>3?G(0,-fl.length*H,garden(slots,(shafts[0]+1)*SL+30,(slots-1)*SL-24)):'')+X.tower(0,0,prep(fl),{slots,nonum:1})+ex,z);
 const strip=f=>f.map(r=>r.map(([k,v,q])=>[k,v,q&&(q.skip||q.car)?{skip:q.skip,car:q.car}:{}]));
 const x1=128,x2=352,x3=640,n=M.floors.length;
 // promise lines
 const guide=(x,fl,w,t1,t2,d)=>{const y=g-fl*H*z-(d||0);return T(x+w/2,y-26,t1,24,C.ink,{a:'middle',d:1})+T(x+w/2,y-8,t2,14,C.ink,{a:'middle',w:700})};
 s+=place(x1,strip(DD.start.floors).map(r=>r.map((q,i)=>i?q:['empty3',{sign:false}])),7,[]);
 s+=place(x2,strip(M.floors),M.slots,M.floors[0].reduce((a,[k],i,f)=>{if(k==='sh')a.push(f.slice(0,i).reduce((q,[kk])=>q+UW[kk],0));return a},[]));
 const sh=BG.el.map(e=>e.slot-1);const full=fullFloors();s+=place(x3,strip(full),14,[sh[3]]);
 s+=guide(x1,1,7*SL*z,'Day one','1 floor, 7 wide',4)+guide(x2,n,M.slots*SL*z,DD.growth.mid[0],DD.growth.mid[1],14);
 s+=T(x3-22,96,DD.growth.big[0],34,C.ink,{a:'end',d:1})+DD.growth.big.slice(1).map((t,i)=>T(x3-22,120+i*20,t,15,C.ink,{a:'end',w:700})).join('');
 const p=(x,o,fl)=>man(x,g+9,{...o,z:.3,pose:'walk',fl});s+=[100,205,310,460,500,610,770,800].map((x,i)=>p(x,[A,B,Cc,D][i%4],i%2)).join('')+X.tree(90,g+2,.42)+X.tree(212,g+2,.36)+X.tree(330,g+2,.4)+X.tree(452,g+2,.44)+X.tree(612,g+2,.42)+X.tree(776,g+2,.46);
 // dashed growth path
 s+=L(`M${x1+80} ${g-26}Q290 ${g-24} ${x2-18} ${g-64}`,C.paper,2.500,{'stroke-dasharray':'2 8'})+L(`M${x2+M.slots*SL*z+16} ${g-90}Q540 ${g-190} ${x3-18} ${g-330}`,C.paper,2.500,{'stroke-dasharray':'2 8'});
 return s});
