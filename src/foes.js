// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Other people of the night: bandits, pirates, cultists of the Grey Sun, a necromancer, the Quiet Men; sudden events; livelier guards; things you can always see
const repA=(f,n)=>{G.rep=G.rep||{};G.rep[f]=Math.max(0,(G.rep[f]||0)+n)};
const gfx=k=>{const f=G&&G.fx&&G.fx[k];return f&&f.until>=G.wave?f.n:0};
const HUMP={bandit:{hat:'#6a4a2a',skin:'#e0b080',top:'#3c6a34',leg:'#4a3420',acc:'#a81c10'},pirate:{hat:'#a81c10',skin:'#d8a070',top:'#e8e0d0',leg:'#2c3c5c',acc:'#2c6ab0',stripe:1},cultist:{hat:'#7a1418',skin:'#1c1018',top:'#8c1c20',robe:1,eye:'#f8d878'},necro:{hat:'#3c1c58',skin:'#1c1018',top:'#4a2470',robe:1,eye:'#58f898',staff:1},assassin:{hat:'#14141c',skin:'#14141c',top:'#24243a',leg:'#101018',acc:'#a81c10',eye:'#fcfcfc'},thug:{hat:'#3c3c48',skin:'#d09870',top:'#6c4a28',leg:'#3c2814',acc:'#3c3c48'},courier:{hat:'#2c5a9a',skin:'#e0b080',top:'#c8b070',leg:'#4a3420',acc:'#7a5630',bag:1},beggar:{hat:'#5c5c50',skin:'#c8a080',top:'#6c6c5c',robe:1}};
const humSpr=(k,f,flip)=>fxSpr('hm'+k+f+(flip?'f':''),14,22,P0=>{const C=HUMP[k],P=(c,x,y,w=1,h=1)=>P0(c,flip?14-x-w:x,y,w,h);
 if(f===6){P('#000000',0,14,14,8);P(C.top,2,16,8,4);P(shadeHex(C.top,-0.25),2,19,8,1);P(C.hat,10,15,3,4);P(C.skin,10,17,2,2);P(C.leg||C.top,0,17,3,3);return}
 const st=f<4?f:0,b=(st&1)?1:0,cast=f===5,hood=k==='cultist'||k==='necro'||k==='assassin';
 if(C.robe){P('#000000',2,12-b,10,10+b);P(C.top,3,12-b,8,9+b);P(shadeHex(C.top,-0.25),8,12-b,3,9+b);P(shadeHex(C.top,0.2),3,12-b,1,9+b);for(let i=0;i<4;i++)P(shadeHex(C.top,-0.4),3+i*2+((st+i)&1),20,1,1)}
 else{const l=st===1?-1:st===3?1:0;P('#000000',3,14,8,8);P(C.leg,4+l,15,2,6-(st===1?1:0));P(C.leg,8-l,15,2,6-(st===3?1:0));P(shadeHex(C.leg,-0.3),4+l,20-(st===1?1:0),3,1);P(shadeHex(C.leg,-0.3),8-l,20-(st===3?1:0),3,1)}
 P('#000000',2,6-b,10,9);P(C.top,3,7-b,8,7);P(shadeHex(C.top,0.2),3,7-b,2,7);P(shadeHex(C.top,-0.25),9,7-b,2,7);if(C.stripe)for(let y=8;y<14;y+=2)P('#2c6ab0',3,y-b,8,1);if(C.acc&&!C.robe)P(C.acc,3,12-b,8,1);
 const sw=st===1?1:st===3?-1:0,hand=hood?C.top:C.skin;
 if(cast){P('#000000',0,2-b,3,8);P(C.top,1,3-b,2,6);P(hand,1,2-b,2,2);P('#000000',11,2-b,3,8);P(C.top,11,3-b,2,6);P(hand,11,2-b,2,2)}else{P(C.top,1,8-b+sw,2,5);P(hand,1,12-b+sw,2,1);P(shadeHex(C.top,-0.25),11,8-b-sw,2,5);P(hand,11,12-b-sw,2,1)}
 P('#000000',3,1-b,8,7);P(C.skin,4,3-b,6,4);P(C.hat,4,2-b,6,2);P(shadeHex(C.hat,0.25),4,2-b,2,1);
 if(hood){P(C.hat,3,3-b,1,5);P(C.hat,10,3-b,1,5);P(C.eye,5,5-b,1,1);P(C.eye,8,5-b,1,1);if(k==='assassin')P(C.acc,4,7-b,6,1)}
 else{P('#000000',5,5-b,1,1);P('#000000',8,5-b,1,1);if(k==='pirate'){P('#000000',8,4-b,2,2);P(C.hat,10,3-b,2,2)}if(k==='bandit'||k==='thug')P(C.acc,4,6-b,6,1)}
 if(C.staff){P('#000000',12,0,2,22);P('#6c4a28',13,2,1,19);P('#58f898',12,0,2,2)}
 if(C.bag){P('#000000',9,9-b,5,6);P(C.acc,10,10-b,3,4)}
 if(k==='pirate'&&!cast)P('#c8c8d0',0,8-b+sw,1,5);if(k==='bandit'||k==='thug')P('#8c6a3c',0,6-b+sw,1,7);if(k==='assassin')P('#c8c8d0',12,10-b-sw,1,4)});
const HSPEC={pirate:{team:'#e8e0d0',cloth:'#2c3c5c',helm:'cap',cap:'#a81c10',feather:'#f8d878',weapon:'sword',beard:'#3c2814',pouch:1,belt:1,trim:'#2c6ab0'},bandit:{team:'#3c6a34',cloth:'#4a3420',helm:'hood',hoodC:'#6a4a2a',mask:'#a81c10',weapon:'axe',pouch:1},cultist:{team:'#8c1c20',cloth:'#5a1014',helm:'hood',hoodC:'#7a1418',robe:1,eyes:'#f8d878',mask:'#1c1018',weapon:null,belt:0,trim:'#f8d878'},
 necro:{team:'#4a2470',cloth:'#2c1444',helm:'hood',hoodC:'#3c1c58',robe:1,cape:1,eyes:'#58f898',mask:'#14101c',weapon:'staff',beard:'#e8e8e8',belt:0},assassin:{team:'#24243a',cloth:'#101018',helm:'hood',hoodC:'#14141c',mask:'#14141c',eyes:'#fcfcfc',weapon:'twin',cape:1},thug:{team:'#6c4a28',cloth:'#3c2814',helm:'coif',weapon:'mace',beard:'#3c2814'},
 courier:{team:'#2c5a9a',cloth:'#c8b070',helm:'cap',feather:'#f8d878',weapon:null,bag:1},beggar:{team:'#6c6c5c',cloth:'#4c4c40',helm:'hood',hoodC:'#5c5c50',robe:1,weapon:null,beard:'#c8c8c8',belt:0}};
function humKey(k){const key='h_'+k;if(!SPR[key])buildCharSprites(key,Object.assign({trim:'#8c6a3c',metal:'#9c9ca8',emblem:'#f8d878',leather:'#5a3818',armor:0},HSPEC[k]),false,0,true);return key}
const relicSpr=k=>fxSpr('rel'+k,12,12,P=>{P('#000000',1,1,10,10);if(k==='manor'){P('#7a2c1c',2,2,8,8);P('#a83c2c',2,2,2,8);P('#f8d878',5,4,4,1);P('#f8d878',5,6,4,1)}else if(k==='cult'){P('#14101c',2,2,8,8);P('#f83800',5,3,2,6);P('#f83800',3,5,6,2);P('#f8d878',5,5,2,2)}else if(k==='ship'){P('#e8dcb8',2,3,8,6);P('#a89060',2,3,1,6);P('#a89060',9,3,1,6);P('#a81c10',4,5,1,1);P('#2c6ab0',6,6,2,1)}else if(k==='bank'){P('#e8e0d0',2,2,8,8);P('#8c8c98',3,4,6,1);P('#8c8c98',3,6,6,1);P('#a81c10',6,7,3,3)}else{P('#58d8f8',3,2,6,8);P('#fcfcfc',4,3,2,3);P('#2c8ab0',7,6,2,4);P('#c8a030',2,9,8,2)}});
// ---------- who turns up tonight
function humNight(){N.hum=[];N.bolts=[];N.sites=[];N.ev2=null;N.relic=null;N.page=null;N.occ=null;if(!P)return;P.hex=0;if(G.tut)return;const d=N.district,w=G.wave,U=N.up;
 const spot=(clr,minD)=>{for(let i=0;i<50;i++){const p=randomFreePoint(null);if(D(p.x,p.y,N.hide.x+55,N.hide.y+55)>(minD||300)&&!ptBlocked(p.x,p.y,clr||10)&&!N.sites.some(s=>D(s.x,s.y,p.x,p.y)<220))return p}return null};
 const hum=(k,x,y,o)=>{const m=Object.assign({k,type:k,x,y,hx:x,hy:y,dir:R()*TAU,st:'patrol',anim:R()*9,t:R()*9,ko:0,cd:0,alert:0,hp:2,r:10,hitCd:0,stun:0,ph:R()*9,wait:R()*2,skin:humKey(k),sus:0,state:'patrol'},o||{});N.hum.push(m);return m};
 const cult=p=>{if(!p)return;const s={k:'cult',x:p.x,y:p.y,m:[]};N.sites.push(s);for(let i=0,n=ri(3,4);i<n;i++)s.m.push(hum('cultist',p.x,p.y,{site:s,oa:i/n*TAU}))};
 const necro=p=>{if(!p)return;const s={k:'necro',x:p.x,y:p.y,m:[]};N.sites.push(s);s.m.push(hum('necro',p.x,p.y,{site:s,st:'chant',sum:4}))};
 if(N.under==='cave'){N.guards=N.guards.filter(g=>g.type!=='eye');for(const g of N.guards)if(g.type!=='dog'){g.bandit=1;g.skin=humKey('bandit')}}
 if(N.mis){N.dur+=30;const hx=N.hide.x+55,hy=N.hide.y+55,rs=U.rooms.slice().sort((a,b)=>D(b.cx*CELL,b.cy*CELL,hx,hy)-D(a.cx*CELL,a.cy*CELL,hx,hy)),r=rs[ri(0,Math.min(2,rs.length-1))];{const tx=r.cx*CELL+20,ty=r.cy*CELL+20;let bc=null,bd=1e9;for(const c of N.free){const x=(c%GW)*CELL+20,y=((c/GW)|0)*CELL+20,q=D(x,y,tx,ty);if(q<bd){bd=q;bc={x,y}}}N.relic={x:bc?bc.x:tx,y:bc?bc.y:ty,k:N.mis,taken:0}}
  if(N.mis==='ship'){for(const g of N.guards)if(g.type!=='dog'&&g.type!=='eye'&&!g.boss2){g.pir=1;g.skin=humKey('pirate')}for(let i=0;i<3;i++){const p=spot(10,260);if(p)hum('pirate',p.x,p.y)}}
  if(N.mis==='cult'){for(const g of N.guards)if(g.type!=='dog'&&g.type!=='eye'&&!g.boss2){g.cultg=1;g.skin=humKey('cultist')}cult(spot(46));cult(spot(46))}
  if(N.mis==='obs')for(let i=0;i<2;i++){const p=spot(10);if(p)N.mons.push({k:'garg',type:'garg',x:p.x,y:p.y,hx:p.x,hy:p.y,st:'roam',t:R()*9,T:0,dir:1,r:9,hitCd:0,stun:0,ph:R()*9})}}
 else{
  if(d==='docks'&&w>=2)for(let i=0;i<3;i++){const x=rnd(220,W-220),y=H-BW-rnd(34,70);if(!ptBlocked(x,y,10))hum('pirate',x,y)}
  if(gfx('pir')&&N.city&&d!=='docks')for(let i=0;i<2;i++){const p=spot(10);if(p)hum('pirate',p.x,p.y)}
  if(!(G.fx&&G.fx.noCult)&&(d==='sewer'||(d==='hill'&&w>=6)||(d==='graves'&&w>=5)||gfx('cult')||(N.city&&w>=7&&R()<0.3)))cult(spot(46));
  if((d==='graves'&&w>=4)||(d==='sewer'&&w>=8)||gfx('necro'))necro(spot(46))}
 if(gfx('lookout')){N.reveal=90;N.sagaMsg=L2('Your lookouts are whistling: guards show through walls','Twoje czujki gwiżdżą: strażników widać przez ściany')}
 if(gfx('assassin')||(w>=9&&w<12&&R()<0.35)){const p=spot(10,420);if(p)hum('assassin',p.x,p.y,{st:'stalk'})}
 for(let i=0;i<gfx('gems');i++)spawnGem();
 // one page of old Ashvale lies about on most nights
 if(!N.mis&&w<12&&R()<0.8&&LOREP.some((p,i)=>!(META.pages||{})[i])){const p=spot(8,240);if(p)N.page={x:p.x,y:p.y}}
 // something will happen out of the blue
 if(w>=2&&w<12&&!N.mis&&!N.day&&R()<0.75)N.evAt=N.dur*rnd(0.25,0.5)}
function humMove(m,tx,ty,sp,dt){const d=D(m.x,m.y,tx,ty);if(d<4)return true;m.pt=(m.pt||0)-dt;if((!m.path||!m.path.length||m.pt<=0)&&d>40){m.path=findPath(m.x,m.y,tx,ty);m.pt=1.3}
 const p=m.path&&m.path.length?m.path[0]:{x:tx,y:ty},a=Math.atan2(p.y-m.y,p.x-m.x);m.dir=a;m.x+=Math.cos(a)*sp*dt;m.y+=Math.sin(a)*sp*dt;m.anim+=dt*sp;m.mv=1;if(m.path&&m.path.length&&D(m.x,m.y,p.x,p.y)<8)m.path.shift();return false}
function humSee(m,range,fov){if(P.inHide||P.layer)return false;const d=D(m.x,m.y,P.x,P.y);if(d>range)return false;if(d<30)return true;if(Math.abs(angD(m.dir,Math.atan2(P.y-m.y,P.x-m.x)))>fov/2)return false;return P.vis*(1.3-d/range)>0.2&&los(m.x,m.y,P.x,P.y,true)}
function humUpdate(dt){if(!N||!N.hum||mode!=='play')return;if(N.reveal>0)N.reveal-=dt;if(G.mult>6)G.mult=6;const hidden=P.inHide||P.layer;if(P.hex>0)P.hex-=dt;
 for(const m of N.hum){m.t+=dt;m.mv=0;if(m.gone)continue;if(m.ko>0){m.ko-=dt;continue}if(m.cd>0)m.cd-=dt;const d=D(m.x,m.y,P.x,P.y),k=m.k;
  if(k==='pirate'||k==='bandit'){const seen=humSee(m,170,1.5);if(seen){if(m.alert<=0){say(m,k==='pirate'?pick([L2('Yarr! Fresh purse!','Arr! Świeża sakiewka!'),L2('Come here, landlubber!','Chodź no tu, szczurze lądowy!')]):L2('Oi! That is OUR loot!','Ej! To NASZ łup!'));m.hop=0.3}m.alert=3}else m.alert-=dt;
   if(m.st==='flee'){if(humMove(m,m.hx,m.hy,96,dt)){m.st='patrol';m.wait=6;say(m,L2('Heh heh heh.','He, he, he.'))}}
   else if(m.alert>0&&!hidden){humMove(m,P.x,P.y,k==='pirate'?80:86,dt);if(k==='pirate')m.x+=Math.sin(m.t*7)*14*dt;
    if(d<m.r+P.r+3&&m.cd<=0){m.cd=1.6;if(k==='pirate'){const amt=G.carried*0.35;if(amt>1){G.carried-=amt;m.stolen=(m.stolen||0)+amt;txt(P.x,P.y-30,L2('Robbed!','Okradziony!')+' −'+Math.round(amt),'#f85838',true);SFX.sting&&SFX.sting();m.st='flee';m.alert=0;m.path=null}else{hurt(m)}}else hurt(m)}}
   else{m.wait-=dt;if(m.wait<=0){if(!m.wp||humMove(m,m.wp.x,m.wp.y,k==='pirate'?34:42,dt)){m.wp=randomFreePoint({x:m.hx,y:m.hy},k==='pirate'?200:240);m.wait=rnd(0.5,2.5)}if(k==='pirate')m.x+=Math.sin(m.t*5)*8*dt}
    if(k==='pirate'&&(m.sing=(m.sing||rnd(6,14))-dt)<=0){m.sing=rnd(9,18);say(m,pick([L2('♪ Fifteen men on a dead man\'s purse…','♪ Piętnastu chłopa na sakiewce trupa…'),L2('♪ …and a bottle of something!','♪ …i butelka czegokolwiek!'),'*hic*']));makeNoise(m.x,m.y,120,'distract')}}}
  else if(k==='cultist'){const s=m.site,a=m.oa+m.t*0.45,tx=s.x+Math.cos(a)*44,ty=s.y+Math.sin(a)*30;m.x+=(tx-m.x)*Math.min(1,dt*4);m.y+=(ty-m.y)*Math.min(1,dt*4);m.dir=Math.atan2(s.y-m.y,s.x-m.x);m.anim+=dt*24;m.mv=1;if(m.cast>0)m.cast-=dt;
   if(!gfx('cultFriend')&&!hidden&&d<170&&m.cd<=0&&P.vis>0.16&&los(m.x,m.y-10,P.x,P.y,true)){m.cd=rnd(3,4.2);m.cast=0.6;const b=Math.atan2(P.y-m.y,P.x-m.x);N.bolts.push({x:m.x,y:m.y-16,a:b,t:0});say(m,pick([L2('The Grey Sun sees you!','Szare Słońce cię widzi!'),L2('Unbeliever!','Niedowiarek!')]));tip('cult',L2('Cultists hurl hexes: a hexed thief glows in the dark for a few seconds. One blow knocks a cultist out. Break the whole circle for a reward.','Kultyści miotają klątwy: przeklęty złodziej przez kilka sekund świeci w ciemności. Jeden cios powala kultystę. Rozbij cały krąg, a dostaniesz nagrodę.'))}}
  else if(k==='necro'){m.anim+=dt*2;m.sT=(m.sT||4)-dt;const mine=N.mons.filter(q=>q.own===m&&!q.dead);if(m.sT<=0&&mine.length<m.sum){m.sT=9;m.cast=1;const a=R()*TAU,x=m.x+Math.cos(a)*rnd(50,90),y=m.y+Math.sin(a)*rnd(40,70);if(monFree(x,y))N.mons.push({k:'skel',type:'skel',x,y,hx:x,hy:y,st:'rise',T:0.8,t:0,dir:1,r:9,hitCd:0,stun:0,ph:R()*9,own:m})}
   if(m.cast>0)m.cast-=dt;if(!hidden&&d<160&&P.vis>0.15&&los(m.x,m.y-10,P.x,P.y,true)){for(const q of mine)if(q.st==='pile'){q.st='rise';q.T=0.8}if(m.cd<=0){m.cd=6;say(m,pick([L2('Rise, my dears. We have company.','Wstawajcie, kochani. Mamy gościa.'),L2('Fetch!','Aport!')]))}tip('necro',L2('The necromancer keeps raising the dead. Knock him down and all his skeletons fall apart for good.','Nekromanta wciąż wskrzesza zmarłych. Powal go, a wszystkie jego szkielety rozsypią się na dobre.'))}}
  else if(k==='assassin'){const facing=Math.abs(angD(P.face,Math.atan2(m.y-P.y,m.x-P.x)))<0.9,lit=lightAt(m.x,m.y,false)>0.5;m.vis=lit?1:facing&&d<220?0.8:0.16;
   if(m.st==='away'){m.wait-=dt;if(m.wait<=0){const p=randomFreePoint(P,520);m.x=p.x;m.y=p.y;m.st='stalk'}continue}
   if(hidden){m.mv=0}else if(facing&&d<220&&!lit){/* frozen while watched */}else humMove(m,P.x,P.y,lit?40:66,dt);
   if(d<240)tip('assn',L2('A Quiet Man is after you. He only moves when you are not looking, and light shows him plainly. Turn and strike before he does.','Idzie za tobą Cichy Człowiek. Rusza się tylko wtedy, gdy nie patrzysz, a światło go zdradza. Odwróć się i uderz pierwszy.'));
   if(d<m.r+P.r+2&&m.cd<=0&&!hidden){m.cd=2;m.boss=1;hurt(m);m.boss=0;m.st='away';m.wait=14;parts(m.x,m.y-14,10,'#24243a',80,0.5)}}
  else if(k==='courier'){if(humMove(m,m.gx,m.gy,78,dt)){m.gone=1;if(N.ev2&&N.ev2.m===m)evEnd(false)}else if(d<18&&!hidden){m.gone=1;parts(m.x,m.y-14,10,'#e8dcb8',90,0.5);if(N.ev2&&N.ev2.m===m)evEnd(true)}}
  else if(k==='thug'){m.anim+=dt*2;m.dir=Math.atan2(m.by-m.y,m.bx-m.x);if((m.sayT=(m.sayT||2)-dt)<=0){m.sayT=4;say(m,pick([L2('Your alms or your teeth, grandad.','Jałmużna albo zęby, dziadku.'),L2('Nobody is coming.','Nikt nie przyjdzie.')]))}}}
 for(let i=N.bolts.length-1;i>=0;i--){const b=N.bolts[i];b.t+=dt;const want=Math.atan2(P.y-12-b.y,P.x-b.x);b.a+=clamp(angD(b.a,want),-1.6*dt,1.6*dt);b.x+=Math.cos(b.a)*135*dt;b.y+=Math.sin(b.a)*135*dt;
  if(b.t>2.8||ptBlocked(b.x,b.y+10,2)){parts(b.x,b.y,5,'#d858f8',50,0.3);N.bolts.splice(i,1);continue}
  if(D(b.x,b.y,P.x,P.y-12)<13&&!hidden){N.bolts.splice(i,1);if(gfx('hexImmune')){txt(P.x,P.y-30,L2('The hex slides off','Klątwa się ześlizguje'),'#7ff5d2')}else{P.hex=8;txt(P.x,P.y-30,L2('Hexed!','Klątwa!'),'#d858f8',true);SFX.sting&&SFX.sting()}parts(P.x,P.y-14,12,'#d858f8',90,0.5)}}
 // special mission: take the thing, get out
 const rl=N.relic;if(rl){if(!rl.taken&&D(P.x,P.y,rl.x,rl.y)<22){rl.taken=1;N.hasRelic=1;SFX.fanfare&&SFX.fanfare();banner(L2('You have it. Now get out!','Masz to. Teraz uciekaj!'),'#f8d878',3);parts(rl.x,rl.y-10,22,'#f8d878',120,0.8);addMult(1,rl.x,rl.y)}
  else if(rl.taken&&P.inHide&&!rl.done){rl.done=1;misDone(true);endNightTrans()}}
 const pg=N.page;if(pg&&!pg.got&&D(P.x,P.y,pg.x,pg.y)<18){pg.got=1;pageFound()}
 evTick(dt)}
function humDown(m){m.ko=m.k==='necro'?9999:m.k==='cultist'?40:26;m.alert=0;m.st='patrol';parts(m.x,m.y-14,10,'#fcfcfc',80,0.4);monCount();const purse=v=>N.loot.push({k:'purse',v,x:m.x,y:m.y,vx:rnd(-80,80),vy:rnd(-80,80),t:0,r:5,ph:0});
 if(m.k==='pirate'){purse((m.stolen||0)+14+G.wave*4);m.stolen=0;say(m,L2('Me grog…','Mój grog…'))}else if(m.k==='bandit')purse(18+G.wave*5);
 else if(m.k==='cultist'){if(R()<0.5)purse(8+G.wave*3);const s=m.site;if(s.m.every(q=>q.ko>0)&&!s.done){s.done=1;banner(L2('The circle is broken','Krąg rozbity'),'#f8d878',2.5);purse(40+G.wave*10);spawnGemAt(s.x,s.y+10);G.crates.push(rollItem(1));addMult(0.6,s.x,s.y);SFX.fanfare&&SFX.fanfare()}}
 else if(m.k==='necro'){m.site.done=1;for(const q of N.mons)if(q.own===m){q.dead=1;q.st='pile';parts(q.x,q.y-10,10,BONE,90,0.5)}banner(L2('The dead lie down again','Zmarli znów się kładą'),'#58f898',2.5);purse(60+G.wave*12);spawnGemAt(m.x,m.y+12);spawnGemAt(m.x+14,m.y);addMult(0.8,m.x,m.y);SFX.fanfare&&SFX.fanfare()}
 else if(m.k==='assassin'){m.gone=1;purse(50+G.wave*10);META.marks=(META.marks||0)+2;txt(m.x,m.y-30,L2('+2 marks','+2 znaki'),'#f8d878');banner(L2('The Quiet Man is quiet now','Cichy Człowiek ucichł'),'#f8d878',2.5)}
 else if(m.k==='thug'){m.gone=0;if(N.ev2&&N.ev2.m===m)evEnd(true)}}
function humHit(){if(!N||!N.hum)return false;let best=null,bd=36;for(const m of N.hum){if(m.gone||m.ko>0||m.k==='courier'||m.npc)continue;if(m.k==='assassin'&&(m.st==='away'||m.vis<0.5))continue;const d=D(m.x,m.y,P.x,P.y);if(d<bd){bd=d;best=m}}
 if(!best)return false;const m=best,behind=Math.abs(angD(m.dir,Math.atan2(m.y-P.y,m.x-P.x)))<1.2,tough=(m.k==='pirate'||m.k==='bandit'||m.k==='thug')&&m.alert>0&&!behind;P.face=Math.atan2(m.y-P.y,m.x-P.x);
 if(tough&&--m.hp>0){m.cd=0.6;m.flash=0.15;txt(m.x,m.y-30,'−1','#f83800');parts(m.x,m.y-14,6,'#fcfcfc',60,0.3);makeNoise(m.x,m.y,120,'step');return true}humDown(m);return true}
// ---------- sudden events
const EVS=[
 {k:'spill',n:['A tax cart has lost a wheel!','Wóz poborcy zgubił koło!'],l:['spilled taxes','rozsypane podatki'],T:28},
 {k:'keys',n:['A drunk captain dropped his key ring!','Pijany kapitan zgubił pęk kluczy!'],l:['key ring','pęk kluczy'],T:30},
 {k:'fae',n:['A fae light is dancing nearby','Niedaleko tańczy światełko wróżki'],l:['fae gift','dar wróżki'],T:30},
 {k:'help',n:['Someone is being robbed, and not by you!','Ktoś kogoś okrada, i to nie ty!'],l:['help the beggar','pomóż żebrakowi'],T:42},
 {k:'courier',n:['A courier of the Order is running through!','Przez dzielnicę biegnie kurier Zakonu!'],l:['catch the courier','złap kuriera'],T:40},
 {k:'dark',n:['The lamplighters are on strike: every lamp goes out!','Latarnicy strajkują: gasną wszystkie latarnie!'],l:null,T:22}];
function evTick(dt){if(N.evAt&&N.time>=N.evAt&&!N.ev2){N.evAt=0;evStart()}const e=N.ev2;if(!e||e.over)return;e.T-=dt;
 if(e.k==='dark'){if(e.T<=0){for(const t of N.torches)if(t.out===-7)t.out=0;e.over=1}return}
 if(e.T<=0){evEnd(false);return}if(e.k!=='help'&&e.k!=='courier'&&D(P.x,P.y,e.x,e.y)<24)evEnd(true);if(e.m){e.x=e.m.x;e.y=e.m.y}}
function evStart(k){const far=()=>{for(let i=0;i<40;i++){const p=randomFreePoint(null);const d=D(p.x,p.y,P.x,P.y);if(d>260&&d<700&&!ptBlocked(p.x,p.y,14))return p}return null},p=far();if(!p)return;
 const E=k?EVS.find(e=>e.k===k):pick(EVS),e=N.ev2={k:E.k,E,x:p.x,y:p.y,T:E.T,T0:E.T};banner(LL(E.n),'#f8d878',3.2);SFX.sting&&SFX.sting();
 if(E.k==='spill')for(let i=0;i<10;i++){const a=R()*TAU,r=rnd(8,46);N.loot.push({k:'coin',v:2+Math.floor(G.wave/2),x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,t:0,vx:0,vy:0,r:4,ph:R()*4})}
 else if(E.k==='help'){const m={skin:humKey('thug'),state:'patrol',sus:0,k:'thug',type:'thug',x:p.x,y:p.y,hx:p.x,hy:p.y,bx:p.x+26,by:p.y+4,dir:0,st:'menace',anim:0,t:0,ko:0,cd:0,alert:0,hp:1,r:10,hitCd:0,stun:0,ph:0};N.hum.push(m);N.hum.push({skin:humKey('beggar'),state:'patrol',sus:0,k:'beggar',type:'beggar',x:p.x+26,y:p.y+4,dir:Math.PI,st:'cower',anim:0,t:0,ko:0,cd:0,alert:0,hp:1,r:8,gone:0,npc:1,ph:0});e.m=m}
 else if(E.k==='courier'){const q=far()||{x:W/2,y:H/2},m={skin:humKey('courier'),state:'patrol',sus:0,k:'courier',type:'courier',x:p.x,y:p.y,gx:q.x,gy:q.y,dir:0,st:'run',anim:0,t:0,ko:0,cd:0,alert:0,hp:1,r:9,ph:0};N.hum.push(m);e.m=m}
 else if(E.k==='dark'){for(const t of N.torches)if(t.out===0&&t.lamp){t.out=-7}e.x=e.y=null}}
function evEnd(ok){const e=N.ev2;if(!e||e.over)return;e.over=1;if(!ok){banner(L2('Too late.','Za późno.'),'#8c8c98',2);for(const m of N.hum)if(m.k==='beggar'||m.k==='thug')m.gone=1;return}
 SFX.fanfare&&SFX.fanfare();const x=e.x,y=e.y;parts(x,y-10,20,'#f8d878',110,0.8);META.marks=(META.marks||0)+1;const S=META.stats=META.stats||{};S.events=(S.events|0)+1;
 if(e.k==='spill'){addMult(0.5,x,y);txt(x,y-30,L2('+1 mark','+1 znak'),'#f8d878')}
 else if(e.k==='keys'){G.crates.push(rollItem(1));spawnGemAt(x,y+8);N.hasKey=1;txt(x,y-30,L2('Keys! An item waits at dawn','Klucze! O świcie czeka przedmiot'),'#f8d878')}
 else if(e.k==='fae'){spawnGemAt(x-12,y);spawnGemAt(x+12,y);spawnGemAt(x,y+12);G.hp=Math.min(maxHp(),G.hp+2);txt(x,y-30,L2('+2 health','+2 zdrowia'),'#58f898')}
 else if(e.k==='help'){for(const m of N.hum)if(m.k==='beggar'){m.saved=1;say(m,L2('The Sumpways will hear of this!','Kanały o tym usłyszą!'))}repA('sump',1);META.marks+=1;N.loot.push({k:'purse',v:20+G.wave*5,x,y,vx:rnd(-60,60),vy:rnd(-60,60),t:0,r:5,ph:0});addMult(0.5,x,y);txt(x,y-44,L2('+2 marks · the Sumpways like you','+2 znaki · Kanały cię lubią'),'#f8d878')}
 else if(e.k==='courier'){give(30+G.wave*8,x,y,'#ffd36b');addMult(0.6,x,y);if(N.guards.length){N.reveal=25}txt(x,y-44,L2('Sealed orders: you know where every guard is','Zalakowane rozkazy: wiesz, gdzie jest każdy strażnik'),'#7ff5d2')}}
// ---------- drawing
function humSorted(L){if(!N||!N.hum)return;const t=N.time;
 for(const s of N.sites)if(inV(s.x,s.y))L.push({y:-8000,f:()=>{const c=s.k==='cult'?'#f83800':'#58f898',live=!s.done;s2a(live?0.7:0.25);for(let i=0;i<20;i++){const a=i/20*TAU+(live?t*0.4:0);FR(c,Math.round((s.x+Math.cos(a)*58)/2)*2,Math.round((s.y+Math.sin(a)*40)/2)*2,i%5?2:4,i%5?2:4)}
   if(live)for(let i=0;i<5;i++){const a=i/5*TAU-t*0.25,b=((i+2)%5)/5*TAU-t*0.25;for(let q=0;q<10;q++){const u=q/10;FR(c,Math.round((s.x+(Math.cos(a)*(1-u)+Math.cos(b)*u)*50)/2)*2,Math.round((s.y+(Math.sin(a)*(1-u)+Math.sin(b)*u)*34)/2)*2,2,2)}}s2a(1);
   if(s.k==='cult'){FR('#000000',s.x-10,s.y-18,20,22);FR('#3c3c48',s.x-8,s.y-16,16,18);FR('#5c5c68',s.x-8,s.y-16,16,2);FR(live?'#f83800':'#503000',s.x-2,s.y-12,4,10);FR(live?'#f83800':'#503000',s.x-6,s.y-8,12,2)}}});
 for(const m of N.hum){if(m.gone||!inV(m.x,m.y))continue;if(m.k==='assassin'&&m.st==='away')continue;
  if((m.k==='pirate'||m.k==='bandit')&&m.ko<=0)L.push({y:-7000,f:()=>{s.fillStyle=m.alert>0?'rgba(248,56,0,.16)':'rgba(248,184,0,.11)';s.beginPath();s.moveTo(m.x,m.y);s.arc(m.x,m.y,170,m.dir-0.75,m.dir+0.75);s.closePath();s.fill()}});
  L.push({y:m.y+2,f:()=>{const ko=m.ko>0,oy=0,ox=(m.k==='beggar'&&!m.saved)?(Math.floor(t*14)&1)*2:0,flip=Math.cos(m.dir)<0;m.state=m.alert>0?'alert':'patrol';
    if(m.k==='assassin'){s2a(m.vis||0.2);const im=SPR[m.skin][dirKey(m.dir)][0];if(m.mv&&m.vis<0.5)for(let i=1;i<3;i++){s2a(0.07);DI(im,m.x-im.width-Math.cos(m.dir)*i*10,m.y-42-Math.sin(m.dir)*i*6)}s2a(m.vis||0.2);const fr=SPR[m.skin][dirKey(m.dir)][charFrame(m,m.mv,9)];shadowAt(m.x,m.y+4,16);DI(fr,m.x-fr.width,m.y+6-48);s2a(1)}
    else if(ox){s.save();s.translate(ox,0);drawGuard(m);s.restore()}else drawGuard(m);
    if(ko){if(m.k!=='necro')for(let i=0;i<3;i++){const a=t*4+i*2.1;FR('#f8d878',m.x+Math.cos(a)*10,m.y-14+Math.sin(a)*4,2,2)}return}
    if(m.k==='cultist'){const up=Math.sin(t*3+m.oa)>0;FR('#f8d878',m.x-10,m.y-(up?36:30)+oy,2,2);FR('#f8d878',m.x+8,m.y-(up?30:36)+oy,2,2);if(m.cast>0)for(let i=0;i<4;i++)FR('#d858f8',m.x+Math.cos(t*9+i*1.6)*12,m.y-30+Math.sin(t*9+i*1.6)*8,2,2)}
    else if(m.k==='necro'){const pul=Math.floor(t*6)&1;FR(pul?'#b8fcc8':'#58f898',m.x+(flip?-14:10),m.y-44+oy,4,4);for(let i=0;i<5;i++){const a=t*1.6+i*1.26,r=18+Math.sin(t*2+i)*6;s2a(0.7);FR('#58f898',Math.round((m.x+Math.cos(a)*r)/2)*2,Math.round((m.y-16+Math.sin(a)*r*0.45-((t*20+i*9)%24))/2)*2,2,2)}s2a(1)}
    else if(m.k==='pirate'&&m.stolen>0){FR('#000000',m.x-4,m.y-52+oy,10,10);FR('#f8b800',m.x-2,m.y-50+oy,6,6)}
    if(m.alert>0&&(m.k==='pirate'||m.k==='bandit')){FR('#000000',m.x-3,m.y-60+oy,6,14);FR('#f83800',m.x-1,m.y-58+oy,2,6);FR('#f83800',m.x-1,m.y-50+oy,2,2)}}})}
 for(const b of N.bolts)L.push({y:b.y+20,f:()=>{for(let i=0;i<4;i++){s2a(1-i*0.22);FR(i?'#a040d8':'#f8c8fc',Math.round((b.x-Math.cos(b.a)*i*6)/2)*2-2,Math.round((b.y-Math.sin(b.a)*i*6)/2)*2-2,i?4:6,i?4:6)}s2a(1)}});
 const rl=N.relic;if(rl&&!rl.taken&&inV(rl.x,rl.y))L.push({y:rl.y+4,f:()=>{shadowAt(rl.x,rl.y+4,26);FR('#000000',rl.x-12,rl.y-16,24,22);FR('#8c8c98',rl.x-10,rl.y-14,20,18);FR('#b4b4c0',rl.x-10,rl.y-14,20,2);FR('#5c5c68',rl.x-10,rl.y+2,20,2);DI(relicSpr(rl.k),rl.x-12,rl.y-40+Math.round(Math.sin(t*2.5))*2)}});
 const pg=N.page;if(pg&&!pg.got&&inV(pg.x,pg.y))L.push({y:pg.y,f:()=>{const b=Math.round(Math.sin(t*3)*1.5)*2;FR('#000000',pg.x-8,pg.y-16+b,16,14);FR('#e8dcb8',pg.x-6,pg.y-14+b,12,10);FR('#a89060',pg.x-6,pg.y-14+b,12,2);FR('#a89060',pg.x-6,pg.y-6+b,12,2);FR('#7a2c1c',pg.x-2,pg.y-10+b,4,2)}})}
const s2a=a=>{s.globalAlpha=a};
function humGlows(glow){if(!N||!N.hum)return;const t=N.time;for(const s of N.sites)if(!s.done)glow(s.x,s.y-6,54,s.k==='cult'?'255,70,40':'90,250,150',0.3+0.1*Math.sin(t*3));for(const b of N.bolts)glow(b.x,b.y,18,'220,90,250',0.7);
 if(P&&P.hex>0)glow(P.x,P.y-20,34,'220,90,250',0.5+0.2*Math.sin(t*10));const rl=N.relic;if(rl&&!rl.taken)glow(rl.x,rl.y-26,40,'255,216,120',0.55+0.15*Math.sin(t*4));const pg=N.page;if(pg&&!pg.got)glow(pg.x,pg.y-8,26,'255,236,180',0.5+0.15*Math.sin(t*4))}
// anyone standing behind a roof or a wall of rock shows through as a plain coloured figure
function xrayDraw(){if(!N||mode!=='play')return;if(!N.occ)N.occ=N.obs.filter(o=>(o.house||o.mass)&&o.spr);
 const mark=(x,y,col,tall)=>{for(const o of N.occ){if(x>o.x-2&&x<o.x+o.w+2&&y<o.y+2&&y>o.spr.dy+4){const h=tall?30:18;s2a(0.85);FR('#000000',x-8,y-h-12,16,h+14);FR(col,x-6,y-h,12,h);FR(col,x-4,y-h-10,8,8);s2a(1);return}}};
 if(N.reveal>0)for(const g of N.guards){if(g.ko>0||g.sleep>0||g.type==='eye')continue;const c=cbHex(g.state==='alert'?'#f83800':'#f8d878');if(inV(g.x,g.y)){s2a(0.5+0.3*Math.sin(N.time*6));for(let i=0;i<12;i++){const a2=i/12*TAU;FR(c,Math.round((g.x+Math.cos(a2)*24)/2)*2,Math.round((g.y-24+Math.sin(a2)*30)/2)*2,2,2)}s2a(1)}else{const a2=Math.atan2(g.y-P.y,g.x-P.x),ex=P.x+Math.cos(a2)*Math.min(VWW*0.9,330),ey=P.y+Math.sin(a2)*Math.min(VHH*0.85,190);FR('#000000',ex-4,ey-4,10,10);FR(c,ex-2,ey-2,6,6)}}
 for(const g of N.guards){if(g.ko>0||g.sleep>0||g.type==='eye'||!inV(g.x,g.y))continue;mark(g.x,g.y,cbHex(g.state==='alert'?'#f83800':g.state==='sus'||g.state==='search'?'#f8b800':'#a4b4d8'),g.type!=='dog')}
 for(const m of N.hum||[])if(!m.gone&&m.ko<=0&&m.k!=='assassin'&&inV(m.x,m.y))mark(m.x,m.y,m.npc?'#7ff5d2':'#d858f8',true);
 for(const m of N.mons||[])if(m.k==='skel'&&m.st==='walk'&&inV(m.x,m.y))mark(m.x,m.y,BONE,true)}
// ---------- guards with more life in them: a breath, a bounce, a start, a cape, and a ring that tells you what they think
{const _dg=drawGuard;drawGuard=function(g){const lying=g.ko>0||g.sleep>0||g.trip>0||g.down,t=N.time;
 if(g._ps!==g.state){if(g.state==='alert')g.hopT=0.34;else if(g.state==='sus'&&g._ps==='patrol')g.hopT=0.18;g._ps=g.state}if(g.hopT>0)g.hopT-=1/60;
 if(g.type==='eye'){_dg(g);const al=g.state==='alert',c=cbHex(al?'#f83800':g.sus>0.3?'#f8b800':'#58a8f8');for(let i=0;i<6;i++){const a=t*(al?3:0.8)+i/6*TAU;FR(c,Math.round((g.x+Math.cos(a)*18)/2)*2,Math.round((g.y-20+Math.sin(a)*8)/2)*2,2,2)}if(((t*0.4+g.ph)%1)<0.05)FR('#1c1c28',g.x-6,g.y-24,12,8);return}
 if(!lying){const col=g.state==='alert'?'#f83800':(g.state==='sus'||g.state==='search'||g.sus>0.3)?'#f8b800':null;if(col){const c=cbHex(col),r=g.r+10+Math.sin(t*8)*2;s2a(0.75);for(let i=0;i<14;i++){const a=i/14*TAU+t*2;FR(c,Math.round((g.x+Math.cos(a)*r)/2)*2,Math.round((g.y+4+Math.sin(a)*r*0.5)/2)*2,2,2)}s2a(1)}
  if(g.type==='captain'||g.boss){const back=g.dir+Math.PI;for(let i=1;i<=3;i++){const sw=Math.sin(t*6-i*0.9+g.ph)*(g.mv?3:1.5);FR('#000000',Math.round((g.x+Math.cos(back)*i*5-4+sw)/2)*2,Math.round((g.y-34+i*6+Math.sin(back)*i*2)/2)*2,10,8);FR(g.boss?'#f8d878':'#a81c10',Math.round((g.x+Math.cos(back)*i*5-2+sw)/2)*2,Math.round((g.y-32+i*6+Math.sin(back)*i*2)/2)*2,6,6)}}}
 let oy=0,ox=0;if(!lying){if(g.hopT>0)oy=-Math.round(Math.sin(Math.min(1,g.hopT/0.34)*Math.PI)*7)*2;else if(g.mv)oy=(Math.floor((g.anim||0)/5)&1)?-2:0;else oy=Math.sin(t*2.2+(g.ph||0))>0.55?-2:0;
  if(g.state==='search'||g.state==='sus')ox=Math.round(Math.sin(t*4+(g.ph||0)))*2;if(g.stun>0)ox=(Math.floor(t*30)&1)*4-2}
 if(ox||oy){s.save();s.translate(ox,oy);_dg(g);s.restore()}else _dg(g);
 if(lying){if(g.sleep>0||g.doze>0)for(let i=0;i<3;i++){const k=(t*0.5+i/3)%1;s2a(1-k);const X=g.x+8+k*12+Math.sin(k*6)*3,Y=g.y-24-k*26,z=2+i*2;FR('#c8d8f8',X,Y,z*2,2);FR('#c8d8f8',X+z,Y+2,2,2);FR('#c8d8f8',X,Y+4,z*2,2)}s2a(1);return}
 if(g.type==='dog')return;const hy=g.y-(g.boss?64:44)+oy;
 if(g.type==='captain'){const pb=Math.round(Math.sin(t*5+g.ph))*2;FR('#000000',g.x-2+pb,hy-14,6,10);FR('#f83800',g.x+pb,hy-12,2,6)}
 if(g.mv&&g.state==='alert'&&(N.fr|0)%6===0)parts(g.x-Math.cos(g.dir)*8,g.y+2,1,'#9c9484',26,0.35)}}
// ---------- hooks
{const _fn=fantasyNight;fantasyNight=function(){_fn();humNight();sagaNight()};const _fu=fantasyUpdate;fantasyUpdate=function(dt){_fu(dt);humUpdate(dt)};const _fs=fantasySorted;fantasySorted=function(L){_fs(L);humSorted(L)};
 const _fh=fantasyHit;fantasyHit=function(){return _fh()||humHit()};const _fg=fantasyGlows;fantasyGlows=function(glow){_fg(glow);humGlows(glow)};const _fo=fantasyOver;fantasyOver=function(){_fo();xrayDraw()};
 const _ot=objTargets;objTargets=function(){const o=_ot(),e=N.ev2,rl=N.relic;if(e&&!e.over&&e.x!=null)o.push({x:e.x,y:e.y-70,c:'#f8d878',rgb:'248,216,120',gy:e.y,n:LL(e.E.l)+' '+Math.ceil(e.T)+'s'});
  if(rl&&!rl.taken)o.push({x:rl.x,y:rl.y-64,c:'#f8d878',rgb:'248,216,120',gy:rl.y,n:LL(MIS[rl.k].item)});else if(rl&&!rl.done)o.push({x:N.hide.x+55,y:N.hide.y-10,c:'#58f898',rgb:'88,248,152',gy:N.hide.y+55,n:L2('escape','uciekaj')});return o};
 const _sy=say;say=function(e,str,T){if(e&&N&&e!==P&&!(e.state==='alert'||e.state==='sus'||e.state==='search'||e.alert>0||e.npc||e.k==='thug')&&e.sayOk!==1){if((N.sayG||0)>N.time)return;N.sayG=N.time+(e.type&&!e.k?4:9)}if(e&&(e.bandit||e.pir||e.cultg)&&LN.idle.includes(str))str=e.bandit?pick([L2('We only rob the poor. The rich have guards.','Okradamy tylko biednych. Bogaci mają straż.'),L2('Honest work is for people with no imagination.','Uczciwa praca jest dla ludzi bez wyobraźni.'),L2('Who put the alms box on the top shelf?','Kto postawił skarbonkę z jałmużną na górnej półce?')]):e.pir?pick([L2('Mind the deck, I just swabbed it.','Uważaj na pokład, dopiero go szorowałem.'),L2('Marta says no singing. Marta is asleep.','Marta mówi: zero śpiewania. Marta śpi.')]):pick([L2('Grey is the sun, grey is the porridge.','Szare jest słońce, szara jest owsianka.'),L2('The robes itch. Nobody mentions the itching.','Szaty gryzą. Nikt nie wspomina o gryzieniu.')]);_sy(e,str,T)}}
