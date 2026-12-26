const K=require('./lib');const{S,C,R,O,El,P,L,G,T,mix,dk,lt,lin,rad,clip,pat,man,kid,cat,dog,plant,f1}=K;const{M,night}=require('./rooms');
const B=48,H=68;
// skyline & sky. ground = y of pavement top
function sky(w,h,ground){let s='';if(S.N){s+=R(0,0,w,h,lin('#17133F','#6A4B9C'));let r=7;const rn=()=>(r=(r*73+41)%997)/997;for(let i=0;i<60;i++){s+=O(rn()*w,rn()*ground*.7,.5+rn()*.9,'#FFF1C9',{opacity:.35+rn()*.6})}
 s+=O(w-58,150,54,rad('#FFF1C9',.35))+O(w-58,150,20,'#FFF1C9')+O(w-65,145,3.4,'#EAD7A6')+O(w-52,157,2.4,'#EAD7A6')+O(w-54,143,1.6,'#EAD7A6')}
 else{s+=R(0,0,w,h,lin('#5EC3D6','#D9F3E6'))+O(326,148,58,rad('#FFF3C4',.9))+O(326,148,24,'#FFD766');
  const cl=(x,y,z,o)=>G(x,y,P('M0 0a11 11 0 0 1 4-21a17 17 0 0 1 32-4a13 13 0 0 1 22 9a8.600 8.600 0 0 1 2 16z','#FFFDF4')+P('M0 0a11 11 0 0 1 -7-8q20 6 40 2t30-6a8.600 8.600 0 0 1-3 12z','#CBEAEC'),z,{opacity:o});s+=cl(14,186,.9,1)+cl(300,196,.8,1)+cl(-20,330,1,.7)+cl(352,372,1,.7)+cl(178,142,.5,.8)}
 const [a,b,c]=S.N?['#4C3C86','#352C70','#241F57']:['#A9DEE0','#86CBD1','#62B3BE'];
 const blk=(col,arr,lit)=>arr.map(([x,bw,bh,t],i)=>{let q=R(x,ground-bh,bw,bh,col);if(t==1)q+=P(`M${x} ${ground-bh}L${x+bw/2} ${ground-bh-16}L${x+bw} ${ground-bh}Z`,col);if(t==2)q+=R(x+bw/2-1,ground-bh-22,2,22,col);if(t==3)q+=P(`M${x} ${ground-bh+.5}A${bw/2} ${bw/2} 0 0 1 ${x+bw} ${ground-bh+.5}Z`,col);if(t==4)q+=R(x+4,ground-bh-8,bw-8,9,col);
  if(lit)for(let yy=ground-bh+9,j=0;yy<ground-14;yy+=11,j++)for(let xx=x+5,k=0;xx<x+bw-5;xx+=8,k++)if((i*3+j*5+k*7)%4<(S.N?2:9))q+=R(xx,yy,3,4.6,S.N?((j+k+i)%5?'#FFC23C':'#F48FA5'):lt(col,.28),0,{opacity:S.N?.75:.8});return q}).join('');
 s+=blk(a,[[-10,44,250,0],[30,30,330,2],[64,40,280,3],[150,40,360,1],[210,36,300,0],[262,46,345,4],[316,30,270,2],[350,50,310,3]],0)+blk(b,[[-6,36,190,4],[34,42,150,1],[96,60,210,0],[176,50,170,3],[240,44,220,0],[300,40,160,1],[344,52,215,4]],1)+blk(c,[[-14,38,110,0],[28,60,84,3],[100,70,100,4],[190,60,80,0],[262,60,96,1],[332,34,70,0],[364,40,128,3]],1);return s}
const tree=(x,y,z=1,c='#2F8F6B')=>G(x,y,R(-1.8,-18,3.6,18,'#7A4430')+O(0,-32,14,c)+O(-9,-24,9.500,c)+O(9,-25,10,c)+P('M-6 -19Q8 -16 13 -38Q22 -30 18 -20Q10 -12 -6 -19Z',dk(c,.22))+O(-5,-38,4,lt(c,.22)),z);
const lampP=(x,y)=>(S.N?O(x,y-44,26,rad('#FFD36B',.55)):'')+R(x-1.2,y-42,2.4,42,C.ink)+R(x-3,y-2,6,2,C.ink)+O(x,y-45,5,S.N?'#FFF1B8':'#FFF8EC')+R(x-4,y-41.4,8,1.8,C.ink);
function street(w,y,h){return R(0,y,w,h,S.N?'#4A3C78':'#E9C9A8')+R(0,y,w,2.4,S.N?'#5A4B8C':'#FFF1D6')+[...Array(12)].map((_,i)=>R(i*36+8,y+2.4,1,20,S.N?'#2A2255':'#D2AA88')).join('')+R(0,y+22,w,h-22,S.N?'#1E1846':'#54456B')+R(0,y+22,w,2,S.N?'#15103A':'#43295C')+[...Array(8)].map((_,i)=>R(i*56+10,y+36,26,2.4,C.gold,1)).join('')}
const bike=(x,y)=>G(x,y,O(-9,-6,5.4,'none',{stroke:C.ink,'stroke-width':1.5})+O(9,-6,5.4,'none',{stroke:C.ink,'stroke-width':1.5})+L('M-9 -6L-4 -14H5L9 -6M-4 -14L1 -6L5 -14M5 -14L4 -18H7',C.per,1.6)+R(-7.400,-16.400,6,2,C.ink,1)+R(-15,-20,10,8,C.gold,1));
// lift bay: shaft 30 + landing 18
function shaft(fl,num,wait,car){let s=L(`M4 2L26 ${H/2}M26 ${H/2}L4 ${H-2}`,'#44305F',1.400)+R(0,60,30,1.600,'#5C4676')+R(3,0,1.4,H,'#5C4676')+R(25.6,0,1.4,H,'#5C4676')+L(`M15 0V${H}`,'#6E5A88',.9)+R(30,0,18,62,S.N?'#C99A6A':'#FBE3BE')+R(30,34,18,18,S.N?'#A8596A':'#E98A6C')+R(30,33,18,1.4,'#FFF8EC')+R(30,52,18,10,'#9A5B3C')+R(30,0,18,3.4,C.ink,0,{opacity:.2})+R(30,0,1.6,62,C.goldD)+O(39.500,14,6.4,C.ink)+T(39.500,17.6,num,10,C.gold,{a:'middle',d:1})+R(33.4,36,3,6,'#FFF8EC',1)+O(34.9,37.6,.8,C.per)+O(34.9,40.200,.8,C.teal)+R(30,62,18,6,C.per)+R(30,66,18,2,C.perD);
 if(car)s+=liftcar(car);return s+(wait||'')}
const liftcar=(c,dy=0)=>G(2,dy,(S.N?O(13,32,34,rad('#FFD36B',.5)):'')+R(0,4,26,57,C.goldD,3)+R(0,4,26,55,C.gold,3)+R(2.4,8,21.200,49,'#FFF3D0',2)+R(2.4,8,21.200,3,'#fff',1)+R(2.4,40,21.200,1.4,C.goldD)+R(12.200,0,1.600,5,C.ink)+c+R(2.400,55.400,21.200,2.600,C.goldD));
// floors: [{l:[[fn,w]],r:[[..]]}]
function tower(x0,ground,floors,o={}){const W=B*7;let s='';const n=floors.length;const top=ground-n*H;
 s+=P(`M${x0+W+7} ${top+14}L${x0+W+20} ${top+26}V${ground}H${x0+W+7}Z`,C.ink,{opacity:.16});
 s+=R(x0-7,top,W+14,n*H,C.per)+R(x0+W,top,7,n*H,C.perD)+R(x0-7,top,2,n*H,C.perL);
 s+=R(x0+B*2,top,30,n*H,'#33224A');floors.forEach((f,i)=>{const y=ground-(i+1)*H;let x=x0;let c='';const put=(rm)=>{const[fn,w,opt={}]=rm;let g=fn;if(S.N&&opt.on!==undefined)g+=night(w,opt.on,opt.lx);c+=G(x,y+0,clip(R(0,0,w,62,'#fff'),g)+(opt.over||''));x+=w;};
  (f.l||[]).forEach(put);c+=G(x,y,shaft(i,i+(o.base||0)===0?'L':String(i+1+(o.base||0)),f.wait,f.car));x+=B;(f.r||[]).forEach(put);
  let wx=x0;const all=[...(f.l||[]).map(r=>r[1]),B,...(f.r||[]).map(r=>r[1])];c+=all.slice(0,-1).map(w=>{wx+=w;return R(wx-1.300,y,2.600,62,C.per)}).join('');
  s+=c+R(x0-7,y+62,W+14,6,C.per)+R(x0-7,y+62,W+14,1.400,C.perL)+R(x0-7,y+66.200,W+14,1.800,C.perD)+R(x0+B*2,y+61.500,30,7,'#33224A')+L(`M${x0+B*(o.lift??2)+15} ${y+60}v9`,'#6E5A88',.9)+R(x0+B*(o.lift??2)+3,y+61,1.400,8,'#5C4676')+R(x0+B*(o.lift??2)+25.600,y+61,1.400,8,'#5C4676');});
 return s}
// planter boxes on the facade
const box=(x,y,fl)=>G(x,y,(fl?'':'')+R(-13,0,13,6,'#FFF8EC',1.500)+R(-13,3.600,13,2.400,'#D8C3B4',1)+O(-10.500,-1.600,2.800,'#2F8F6B')+O(-6.500,-2.600,3.200,'#2F8F6B')+O(-2.600,-1.500,2.600,'#24765A')+O(-9.500,-3.400,1.400,C.gold)+O(-5,-4.200,1.400,'#F48FA5'),1,{});
function roof(x0,y,o={}){const W=B*7;let s=R(x0-12,y-6,W+24,8,C.per,1.500)+R(x0-12,y-6,W+24,1.600,C.perL,.8)+R(x0-12,y,W+24,2.400,C.perD,1);
 // stair hut + lift motor
 s+=G(x0+B*2,y-6,R(-4,-32,40,32,'#FBE3BE')+R(22,-32,14,32,'#E8BE93')+R(-7,-36,46,5,C.per,1)+R(3,-22,14,22,C.teal,1)+R(14,-12,1.400,3,C.gold)+R(24,-24,9,8,S.N?C.gold:'#8ED9E6',1));
 // water tank
 s+=G(x0+B*6+18,y-6,L('M-13 0L-10 -22M13 0L10 -22M-12 -8L11 -16M12 -8L-11 -16',C.ink,1.800)+R(-15,-46,30,25,'#C97B4A',2)+R(4,-46,11,25,'#A85B3E',2)+[-9,-3,3,9].map(a=>R(a,-46,.8,25,'#8B4D3A')).join('')+R(-15,-40,30,1.500,C.ink)+R(-15,-28,30,1.500,C.ink)+P('M-18 -46L0 -58L18 -46Z',C.teal)+P('M0 -58L18 -46H4Z',dk(C.teal,.25)));
 return s}
module.exports={B,H,sky,tree,lampP,street,bike,shaft,liftcar,tower,box,roof};
