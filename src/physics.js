// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Pretend physics: small things that fly, bounce, spin, roll and come to rest.
// Bones of a scattered skeleton (which crawl back together), helmets knocked off heads, coins bursting from chests,
// pebbles that skip, and street litter you kick as you run.
const DEBS={
 skull:[7,7,P=>{P('#000',0,0,7,7);P('#d8d0b8',1,1,5,5);P('#f8f4e4',1,1,3,1);P('#100c08',2,3,1,1);P('#100c08',4,3,1,1);P('#58f898',2,3,1,1);P('#a8a088',2,5,3,1)}],
 ribs:[8,6,P=>{P('#000',0,0,8,6);P('#181410',1,1,6,4);P('#d8d0b8',1,1,6,1);P('#d8d0b8',1,3,6,1);P('#a8a088',1,5,6,0);P('#f8f4e4',3,1,1,4)}],
 bone:[8,3,P=>{P('#000',0,0,8,3);P('#d8d0b8',1,1,6,1);P('#f8f4e4',0,0,2,3);P('#f8f4e4',6,0,2,3);P('#a8a088',1,2,1,1)}],
 bit:[4,3,P=>{P('#000',0,0,4,3);P('#d8d0b8',1,1,2,1)}],
 pelvis:[6,4,P=>{P('#000',0,0,6,4);P('#d8d0b8',1,1,4,2);P('#181410',2,2,2,1);P('#f8f4e4',1,1,1,1)}],
 blade:[10,3,P=>{P('#000',0,0,10,3);P('#8c7458',3,1,6,1);P('#c8b090',5,1,3,1);P('#6a5a40',2,0,1,3);P('#4a3020',1,1,1,1)}],
 helm:[7,6,P=>{P('#000',0,0,7,6);P('#8c8c98',1,1,5,4);P('#d0d0dc',1,1,3,1);P('#5c5c68',1,4,5,1);P('#101018',3,3,3,1)}],
 sword:[11,3,P=>{P('#000',0,0,11,3);P('#b8b8c4',3,1,7,1);P('#f4f4fc',5,1,4,1);P('#e0b030',2,0,1,3);P('#6a4020',1,1,1,1)}],
 coin:[4,4,P=>{P('#000',0,0,4,4);P('#f8d878',1,1,2,2);P('#fcfcfc',1,1,1,1);P('#ac7c00',2,2,1,1)}],
 pebble:[4,3,P=>{P('#000',0,0,4,3);P('#9aa3ad',1,1,2,1);P('#d0d8e0',1,1,1,1)}],
 bottle:[7,4,P=>{P('#000',0,0,7,4);P('#2e6e4c',1,1,4,2);P('#58a878',1,1,3,1);P('#2e6e4c',5,1,1,1);P('#c8a070',6,1,1,1);P('#a8e8c8',2,1,1,1)}],
 apple:[5,5,P=>{P('#000',0,0,5,5);P('#c02818',1,1,3,3);P('#f06048',1,1,1,1);P('#4c9a2c',2,0,1,1)}],
 mug:[5,5,P=>{P('#000',0,0,5,5);P('#8c6034',1,1,3,3);P('#c89860',1,1,1,3);P('#f0e8d0',1,1,3,1);P('#000',4,2,1,1)}],
 cabbage:[6,5,P=>{P('#000',0,0,6,5);P('#4c9a3c',1,1,4,3);P('#8cd050',1,1,2,1);P('#2a6a2a',3,3,2,1)}],
 can:[5,4,P=>{P('#000',0,0,5,4);P('#7c7c88',1,1,3,2);P('#c0c0cc',1,1,1,2)}],
 chip:[4,4,P=>{P('#000',0,0,4,4);P('#8c8c8c',1,1,2,2);P('#bcbcbc',1,1,1,1)}],
 leaf:[3,2,P=>{P('#24782e',0,0,3,2);P('#90cc50',0,0,2,1)}],leafT:[3,2,P=>{P('#1e7c48',0,0,3,2);P('#78d070',0,0,2,1)}],leafA:[3,2,P=>{P('#c06c18',0,0,3,2);P('#f8d048',0,0,2,1)}],
 plank:[9,3,P=>{P('#000',0,0,9,3);P('#8c6034',1,1,7,1);P('#c89860',1,1,3,1)}]};
const debSpr=k=>fxSpr('deb_'+k,DEBS[k][0],DEBS[k][1],DEBS[k][2]);
function debAdd(o){if(!N)return null;N.deb=N.deb||[];if(N.deb.length>260){const i=N.deb.findIndex(d=>!d.own&&!d.kick);if(i>=0)N.deb.splice(i,1);else return null}const d=Object.assign({z:0,vz:0,vx:0,vy:0,rot:0,vr:0,t:0,T:6,bn:0.45,fr:4},o);N.deb.push(d);return d}
function debBurst(x,y,kinds,o){o=o||{};const a0=o.a,sp=o.sp||110;for(const k of kinds){const a=a0==null?R()*TAU:a0+rnd(-1,1),v=rnd(sp*0.35,sp);debAdd(Object.assign({k,x:x+rnd(-4,4),y:y+rnd(-3,3),z:o.z==null?rnd(10,26):o.z,vx:Math.cos(a)*v,vy:Math.sin(a)*v*0.8,vz:rnd(90,(o.up||200)),vr:rnd(-14,14),rot:R()*6},o.set||{}))}}
function boneBurst(m){const a=Math.atan2(m.y-P.y,m.x-P.x);debBurst(m.x,m.y,['skull','ribs','pelvis','bone','bone','bone','bone','bit','bit','bit','blade'],{a,sp:150,up:240,set:{own:m,T:1e9,bn:0.5}});N.shake=Math.max(N.shake||0,2);N.hs=0.05}
function debUpdate(dt){if(!N||!N.deb)return;const Dd=N.deb;const pvx=P?(P.x-(N.dlx??P.x))/Math.max(dt,1e-3):0,pvy=P?(P.y-(N.dly??P.y))/Math.max(dt,1e-3):0;if(P){N.dlx=P.x;N.dly=P.y}
 for(let i=Dd.length-1;i>=0;i--){const d=Dd[i];d.t+=dt;
  if(d.own){const m=d.own;if(m.st!=='broken'){Dd.splice(i,1);continue}if(m.T<0.9){const k=Math.min(1,dt*7);d.x+=(m.x-d.x)*k;d.y+=(m.y-d.y)*k;d.z+=((d.k==='skull'?30:d.k==='ribs'?18:8)*(1-m.T/0.9)-d.z)*k;d.rot+=dt*10;d.vx=d.vy=d.vz=0;continue}
   if(m.T<1.7&&d.z<=0&&d.vz===0&&R()<dt*6){d.vz=rnd(40,80);d.vr=rnd(-8,8)}}
  else if(d.t>d.T){Dd.splice(i,1);continue}
  if(d.kick&&d.z<=0){const sp=Math.hypot(d.vx,d.vy);if(sp<60){const hit=(e,vx,vy,pw)=>{if(Math.abs(e.x-d.x)<10&&Math.abs(e.y-d.y)<8){const v=Math.hypot(vx,vy);if(v>20){const a=Math.atan2(d.y-e.y+vy*0.03,d.x-e.x+vx*0.03)*0.5+Math.atan2(vy,vx)*0.5,q=Math.min(260,v*pw);d.vx=Math.cos(a)*q+rnd(-12,12);d.vy=Math.sin(a)*q+rnd(-12,12);d.vz=q*0.45;d.vr=rnd(-16,16);return true}}return false};
    if(P&&!P.inHide&&!P.layer&&hit(P,pvx,pvy,P.sneak?0.5:1.1)){if(!P.sneak&&(N.kickS||0)<N.time){N.kickS=N.time+0.3;SFX.card&&SFX.card()}}
    else if(((N.fr|0)+i)%3===0)for(const g of N.guards){if(g.ko>0||!g.mv)continue;if(hit(g,Math.cos(g.dir)*70,Math.sin(g.dir)*70,1))break}}}
  if(d.z>0||d.vz!==0){d.vz-=(d.g||560)*dt;if(d.g){d.vx+=(wind(d.x)*26-d.vx)*dt*2+Math.sin(d.t*5+d.rot)*30*dt}d.z+=d.vz*dt;if(d.z<=0){d.z=0;if(d.vz<-45){d.vz=-d.vz*d.bn;d.vx*=0.72;d.vy*=0.72;d.vr*=0.7;if(d.k==='coin'&&inV(d.x,d.y)&&R()<0.3)SFX.coin&&SFX.coin();if(d.own&&inV(d.x,d.y)&&R()<0.25)SFX.card&&SFX.card()}else{d.vz=0;d.vr*=0.3}}}
  else{const f=Math.exp(-d.fr*dt);d.vx*=f;d.vy*=f;d.vr*=f;if(Math.abs(d.vx)+Math.abs(d.vy)<3){d.vx=d.vy=0;d.vr=0}}
  if(d.vx||d.vy){const nx=d.x+d.vx*dt,ny=d.y+d.vy*dt;if(nx<BW+4||nx>W-BW-4||ptBlocked(nx,d.y,2)){d.vx=-d.vx*0.5;d.vr=-d.vr}else d.x=nx;if(ny<BW+4||ny>H-BW-4||ptBlocked(d.x,ny,2)){d.vy=-d.vy*0.5;d.vr=-d.vr}else d.y=ny}
  d.rot+=d.vr*dt}}
function debSorted(L){if(!N||!N.deb)return;for(const d of N.deb){if(!inV(d.x,d.y))continue;L.push({y:d.y+(d.z>0?2:-6),f:()=>{const im=debSpr(d.k),al=d.own||d.kick?1:Math.min(1,(d.T-d.t)*2);if(al<=0)return;s.globalAlpha=al*0.35;FR('#000000',d.x-im.width*0.7,d.y,im.width*1.4,2);s.globalAlpha=al;
  const q=((Math.round(d.rot/(Math.PI/2))%4)+4)%4;s.save();s.translate(E2(d.x),E2(d.y-d.z)-im.height);if(q){s.rotate(q*Math.PI/2)}s.drawImage(im,-im.width,-im.height,im.width*2,im.height*2);s.restore();s.globalAlpha=1}})}}
// litter in the streets and underfoot indoors: kick it and it skitters, hops and rolls to a stop
function litterNight(){N.deb=[];if(G.tut)return;const kinds=N.under==='cave'?['pebble','pebble','chip','bit','bone','mug']:N.under==='sewer'?['bottle','can','pebble','bit','chip']:N.under?['mug','apple','bottle','chip']:N.city==='market'?['apple','cabbage','apple','bottle','plank','mug']:N.city==='docks'?['bottle','can','plank','pebble','mug']:N.city==='gilded'||N.city==='univ'?['pebble','bottle','apple']:N.city?['bottle','pebble','can','plank','cabbage','chip']:planD()==='graves'?['bit','bone','pebble','chip']:['pebble','pebble','apple','chip'];
 const n=N.under==='in'?14:N.city?30:20;for(let i=0;i<n;i++){const p=randomFreePoint(null);if(!p||D(p.x,p.y,N.hide.x+55,N.hide.y+55)<70)continue;debAdd({k:pick(kinds),x:p.x+rnd(-12,12),y:p.y+rnd(-12,12),kick:1,T:1e9,rot:ri(0,3)*Math.PI/2,fr:2.6,bn:0.5})}}
{const _hn=heistNight;heistNight=function(){_hn();litterNight()};const _hu=heistUpdate;heistUpdate=function(dt){_hu(dt);if(mode==='play')debUpdate(dt)};const _ws=worldSorted;worldSorted=function(L){_ws(L);debSorted(L)}}
