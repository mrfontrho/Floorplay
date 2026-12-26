// ==== The one place for numbers, words and layouts. Source: game designer's final snapshot, round 2 ====
const A={s:1,h:'short',t:'#1F8A8C',b:'#43295C'},B={s:0,h:'bun',hc:'#A8452A',t:'#FFC23C',b:'#2F77A8'},C={s:3,h:'afro',hc:'#2D1B3F',t:'#F48FA5',b:'#43295C'},D={s:4,h:'grey',hc:'#FFF8EC',t:'#7A4FA0',b:'#2D1B3F'};
const e=q=>['sh',0,q||{}];const X=exports;X.P={A,B,C,D};const bare={sign:false,bits:false};
X.start={hud:{cash:'$4,000',rate:'+$41/day',day:'Day 1',stars:1,happy:'61',ppl:'2 people',m:'ok'},floors:[[['empty3',bare],['door2'],['studio',1]]],add:['Add floor 2','$600'],widenStar:2,who:'Lena Ortiz, Studio Condo',hint:["“I'd love a shop nearby.”",'Build a Corner Shop in the empty space.'],slot:['Corner Shop','$800']};
X.mid={slots:9,hud:{cash:'$6,840',rate:'+$1,238/day',day:'Day 54',stars:2,happy:'75',ppl:'50 people'},add:['Add floor 8','$1,960'],widenStar:3,
 floors:[[['cafe'],e({wait:[B]}),['door1'],['shop',1],['laundry']],
 [['office',0],e(),['shop',0],['empty3',bare]],
 [['office',1],e({wait:[A,D],left:1}),['studio',0,{fix:1}],['family',3]],
 [['family',0],e({car:1}),['laundry'],['family',1]],
 [['family',4,{reg:1}],e(),['studio',4],['lounge']],
 [['family',2,{reg:1}],e({wait:[C]}),['studio',2],['family',3,{reg:1}]],
 [['family',1],e(),['studio',5],['studio',1,{gone:1,rent:1}],['closet']]]};
X.rent={who:'The Okafor family',what:'Family Condo, floor 4',since:'Moved in 12 days ago',floor:4,happy:72,parts:[['Access','Elevator is full',70],['Quiet','Elevator next door, office below',60],['Care','One repair waiting',86],['Nearby','Laundry and lounge',100]],worst:1,market:'Market rent $128',now:['$141','72',['On the way','to Regular']],next:['$154','62',["Stays, but won't",'become a Regular']],pct:120};
X.build={floor:2,at:6,cards:[['cafe',0,'Café','$2,000','3 slots'],['shop',0,'Corner Shop','$800','2 slots'],['rest',0,'Restaurant','$4,500','4 slots',3]],verdict:['Good spot. 57 customers,','your shops need 52'],lines:['About $157 a day. Pays back in 16 days.','Noisy for the family above.'],cta:'Build for $2,000',spots:'Spot 1 of 1'};
X.staff={sum:'2 workers cost $240 a day',warn:['You are covering 6 units by hand.','One more cleaner would help.'],hot:0,rows:[['Cleaner','14 of 20 units','$100 a day',1,1,'Flat out'],['Technician','20 of 24 jobs','$140 a day',1,1,'Flat out'],['Front Desk',['Fills empty units','50% faster'],'$120 a day',null,0],['Manager',['More money while','you are away'],'$250 a day',null,0]]};
X.away={time:'4 hours away',days:'8 days at half profit',amt:'+$4,952',cta:'Collect $4,952',goal:'3 stars: 2 floors to go',rows:[['People','50 of 50',1],['Happiness','75, needs 65',1],['Laundry','Built',1],['Floors','7 of 9',7/9]]};
const p=e({skip:1});
X.big={slots:14,total:28,z:.8,topY:182,hud:{cash:'$26,200',rate:'+$14,876/day',day:'Day 215',stars:5,happy:'78',ppl:'278 people'},
 floors:[ // 17 up to 28
 [['corner',0],['closet'],e(),e({wait:[]}),p,['office',0,{off:1}],['family',1]],
 [['studio',0],['studio',4],['studio',2,{off:1}],e(),p,['cafe'],['lounge']],
 [['laundry',0,{off:1}],['studio',1],['studio',3],e({car:1}),p,['family',2],['family',0,{off:1}]],
 [['corner',1],['laundry'],e(),p,['family',1,{off:1}],['family',2]],
 [['corner',0,{off:1}],['studio',5],e(),p,['family',0],['family',1]],
 [['corner',1],['empty2',bare],e(),p,['family',2],['family',0,{off:1}]],
 [['empty2',bare],['studio',0,{off:1}],['studio',4],e({wait:[A,D],left:1}),e({wait:[B,C]}),['office',2],['office',1,{off:1}]],
 [['rest'],['empty3',bare],e({wait:[A]}),['office',0,{off:1}],['cafe']],
 [['laundry'],['studio',3,{off:1}],['empty3',bare],e({car:2}),['lounge'],['family',2]],
 [['corner',0],['empty3',bare],e(),['bigoffice',0]],
 [['corner',1,{off:1}],['lounge'],e({wait:[D]}),['studio',2],['studio',1],['studio',0,{off:1}]],
 [['studio',5],['studio',3,{off:1}],['family',0],e(),['pent']]],
 el:[{n:'1',slot:5,lo:2,hi:10,pct:78},{n:'2',slot:6,lo:10,hi:17,pct:89},{n:'3',slot:7,lo:17,hi:23,pct:119},{n:'4',slot:8,lo:23,hi:28,pct:117}],sel:2,lvl:'Level 3 Express',note:'Too full: people wait at rush hour',advice:['This is the top level. Serve fewer floors:','slide the top handle down to 22.'],cta:'Serve floors 17 to 22'};
X.growth={mid:['Day 54','7 floors, 9 wide'],big:['The full tower','30 floors, 14 wide','4 elevators']};
