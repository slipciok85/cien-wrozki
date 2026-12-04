// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= The world: weather, water, buildings, passages, traps, props, prisoners
const WEATHER={clear:{n:'Clear night'},rain:{n:'Rain',d:'Rain douses torches now and then and washes away your scent. It also muffles noise a little.'},fog:{n:'Fog',d:'Guards see a third less far.'},wind:{n:'Gale',d:'The wind carries your scent: hounds pick up your trail from further away.'},snow:{n:'Snow',d:'You leave footprints. Guards who find fresh ones come looking.'}};
function pickWeather(w){{const sw=seasonWeather(w);if(sw)return sw}if(w<=1||G.tut)return 'clear';if(w>=10)return R()<0.5?'snow':pick(['clear','fog','wind']);return pick(['clear','clear','rain','fog','wind'])}
// ---------- obstacles that must exist before the grid: buildings and a fountain
function worldObstacles(ti){
 N.buildings=[];const nb=ti===1?2:1;
 for(let b=0;b<nb;b++){for(let k=0;k<80;k++){const cw=ri(4,6),chh=ri(3,4),x=ri(3,GW-cw-3)*CELL,y=ri(3,GH-chh-3)*CELL,w=cw*CELL,h=chh*CELL;const r={x:x-40,y:y-40,w:w+80,h:h+80};
   if(rectOv(r,N.hide,60)||N.obs.some(o=>rectOv(r,o,20))||N.buildings.some(B=>rectOv(r,B,60)))continue;
   const side=pick(['s','n','e','w']),T=16;const B={x,y,w,h,side,roofA:1,ti,id:b};
   const dpos=side==='s'||side==='n'?x+Math.floor(cw/2-1)*CELL:y+Math.floor(chh/2-1)*CELL;B.door=dpos;
   const add=o=>{o.bwall=1;o.noRock=1;N.obs.push(o)};
   const hseg=(yy,gap)=>{if(gap){add({x,y:yy,w:dpos-x,h:T,k:'w'});add({x:dpos+2*CELL,y:yy,w:x+w-(dpos+2*CELL),h:T,k:'w'})}else add({x,y:yy,w,h:T,k:'w'})};
   const vseg=(xx,gap)=>{if(gap){add({x:xx,y,w:T,h:dpos-y,k:'w'});add({x:xx,y:dpos+2*CELL,w:T,h:y+h-(dpos+2*CELL),k:'w'})}else add({x:xx,y,w:T,h,k:'w'})};
   hseg(y,side==='n');hseg(y+h-T,side==='s');vseg(x,side==='w');vseg(x+w-T,side==='e');
   N.buildings.push(B);break}}
 N.fountain=null;if(ti!==1)for(let k=0;k<60;k++){const s=80,x=ri(6,GW-8)*CELL,y=ri(5,GH-7)*CELL,o={x,y,w:s,h:s,k:'c',fountain:1,noRock:1};if(rectOv(o,N.hide,120)||N.obs.some(q=>rectOv(o,q,60)))continue;N.obs.push(o);N.fountain=o;break}
}
// ---------- everything placed on free ground after the level is built
function worldGen(){const ti=N.ti,w=G.wave;
 N.weather=G.forceWeather||pickWeather(w);N.prints=[];N.rainT=rnd(6,12);N.flash=0;
 if(N.weather==='wind')N.gustT=1;
 // interiors: wooden floor painted into the floor canvas, a chest and props inside
 const f=N.floorCv.getContext('2d');
 for(const B of N.buildings){const pal=ti===0?['#6a4a2a','#7c5a34','#5a3c20']:ti===1?['#5a3c28','#6c4830','#4a3020']:['#5c5468','#6a6278','#4c4458'];
  for(let yy=B.y/2;yy<(B.y+B.h)/2;yy+=4)for(let xx=B.x/2;xx<(B.x+B.w)/2;xx+=12){const o=((yy/4)|0)%2*6;f.fillStyle=pal[(xx*7+yy*3)%3];f.fillRect(xx+o,yy,12,4);f.fillStyle='rgba(0,0,0,.35)';f.fillRect(xx+o,yy+3,12,1);f.fillRect(xx+o+11,yy,1,4)}
  // rug
  f.fillStyle=ti===2?'#4428bc':'#a81000';f.fillRect(B.x/2+16,B.y/2+16,B.w/2-32,B.h/2-32);f.fillStyle='#f8d878';f.fillRect(B.x/2+18,B.y/2+18,B.w/2-36,1);f.fillRect(B.x/2+18,B.y/2+B.h/2-19,B.w/2-36,1);
  B.roof=paintRoof(B,ti);
  const cx=B.x+B.w/2,cy=B.y+B.h/2+10;if(N.chests.length){N.chests[0].x=cx;N.chests[0].y=cy}else N.chests.push({x:cx,y:cy,prog:0,open:false,nT:0,openT:0});
 }
 // puddles (more in the rain)
 N.puddles=[];const np=N.weather==='rain'?ri(10,14):ri(3,6);for(let i=0;i<np;i++){const p=randomFreePoint(null);if(p&&!inBuilding(p.x,p.y))N.puddles.push({x:p.x,y:p.y,rx:rnd(14,28)|0,ry:rnd(6,11)|0,ph:R()*6})}
 // passages: sewer grates and rooftop ladders
 N.passages=[];const far=(a)=>{for(let k=0;k<60;k++){const p=randomFreePoint(null);if(p&&D(p.x,p.y,a.x,a.y)>520&&!inBuilding(p.x,p.y)&&D(p.x,p.y,N.hide.x+55,N.hide.y+55)>160)return p}return null};
 for(const kind of ti===0?['roof']:ti===1?['sewer','roof']:['sewer']){const a=randomFreePoint(null);if(!a||inBuilding(a.x,a.y))continue;const b=far(a);if(!b)continue;N.passages.push({kind,a:{x:a.x,y:a.y},b:{x:b.x,y:b.y},locked:kind==='sewer',prog:0})}
 // traps
 N.traps=[];const tr=(k,o)=>N.traps.push(Object.assign({k,cd:0},o));
 for(let i=0;i<(w<3?1:2)+(ti>0?1:0);i++){for(let k=0;k<40;k++){const p=randomFreePoint(null);if(!p||inBuilding(p.x,p.y))continue;const hor=R()<0.5,L=rnd(70,110);const x2=p.x+(hor?L:0),y2=p.y+(hor?0:L);if(ptBlocked(x2,y2,8)||D(p.x,p.y,N.hide.x+55,N.hide.y+55)<180)continue;tr('bell',{x1:p.x,y1:p.y,x2,y2});break}}
 for(let i=0;i<ri(2,3);i++){const p=randomFreePoint(null);if(p)tr('board',{x:p.x-24,y:p.y-14,w:48,h:28})}
 if(w>=2)for(let i=0;i<(ti===1?2:1);i++){const p=randomFreePoint(null);if(p)tr('cage',{x:p.x,y:p.y,ph:R()*6})}
 // breakable props
 N.props=[];const pk=ti===0?['vase','crate','barrel']:ti===1?['crate','barrel','barrel','crate']:['vase','vase','crate'];
 for(let i=0;i<ri(9,13);i++){const p=randomFreePoint(null);if(!p)continue;N.props.push({k:pick(pk),x:p.x,y:p.y,ph:R()*6,hp:1})}
 for(const B of N.buildings)for(let i=0;i<2;i++)N.props.push({k:pick(pk),x:B.x+30+i*(B.w-60),y:B.y+34,ph:R()*6,hp:1});
 // a prisoner of the Lantern Law, some nights
 N.prisoner=null;if(w>=2&&w<12&&(R()<0.4||w===4||w===8||heistWantPrisoner())){for(let k=0;k<40;k++){const p=randomFreePoint(null);if(p&&D(p.x,p.y,N.hide.x+55,N.hide.y+55)>400&&!inBuilding(p.x,p.y)){N.prisoner={x:p.x,y:p.y,prog:0,freed:false,run:0,who:pick(PRISONERS),sayT:rnd(3,8)};break}}}
}
const PRISONERS=['a baker','a lamplighter\'s widow','an old fiddler','a fae-touched girl','a candle-maker','a deserter of the Order'];
function inBuilding(x,y){for(const B of N.buildings||[])if(x>B.x&&x<B.x+B.w&&y>B.y&&y<B.y+B.h)return B;return null}
// ---------- per frame
function worldUpdate(dt){const W2=N.weather;
 if(!N.wShown&&N.time>1.6&&W2&&W2!=='clear'&&!G.tut){N.wShown=1;banner(WEATHER[W2].n,'#a4e4fc',2.4);if(!(G.wSeen=G.wSeen||{})[W2]){G.wSeen[W2]=1;N.tip={s:WEATHER[W2].d,t:7}}}
 // rain douses a torch now and then (not those indoors)
 if(W2==='rain'){N.rainT-=dt;if(N.rainT<=0){N.rainT=rnd(7,13);const lit=N.torches.filter(t=>t.out===0&&!inBuilding(t.x,t.y));if(lit.length){const t=pick(lit);t.out=10;parts(t.x,t.y-14,8,'#bcbcbc',30,0.8,{up:-20});if(D(t.x,t.y,P.x,P.y)<400&&SFX.hiss)SFX.hiss()}}if(R()<dt*0.06){N.flash=1;N.thunder=0.6}}
 if(N.flash>0)N.flash=Math.max(0,N.flash-dt*3);if(N.thunder>0){N.thunder-=dt;if(N.thunder<=0&&SFX.thud)SFX.thud()}
 // snow: footprints, and guards follow fresh ones
 if(W2==='snow'&&P&&P.moving&&!P.inHide&&mode==='play'){N.printT=(N.printT||0)-dt;if(N.printT<=0){N.printT=0.28;N.prints.push({x:P.x+Math.round(Math.sin(N.time*20))*3,y:P.y+4,t:N.time,a:P.face});if(N.prints.length>80)N.prints.shift()}}
 if(N.prints.length){while(N.prints.length&&N.time-N.prints[0].t>16)N.prints.shift();
  if((N.fr|0)%20===0)for(const g of N.guards){if(g.state!=='patrol'||g.ko>0||g.sleep>0||g.type==='eye'||g.type==='dog')continue;let best=null;for(const p of N.prints)if(D(p.x,p.y,g.x,g.y)<50&&(!best||p.t>best.t))best=p;if(best&&N.time-best.t<12){g.state='sus';g.sus=Math.max(g.sus,0.4);g.inv={x:best.x,y:best.y};g.susT=0.4;g.path=null;setIcon(g,'?');say(g,pick(['Footprints…','Fresh tracks!','Who walked here?']),1.8)}}}
 // roofs fade when you are inside
 for(const B of N.buildings){const inside=P&&P.x>B.x&&P.x<B.x+B.w&&P.y>B.y-10&&P.y<B.y+B.h;B.roofA+=((inside?0.12:1)-B.roofA)*Math.min(1,dt*6)}
 if(mode!=='play'||!P)return;
 // passages
 let near=null;for(const ps of N.passages)for(const end of ['a','b']){const e=ps[end];if(D(P.x,P.y,e.x,e.y)<20)near={ps,end}}
 if(near){const ps=near.ps;ps.prog+=dt*(ps.locked?finMul()/1.6:1/0.8)*(G.f.roofer?2:1);if(!G.tipPass){G.tipPass=1;N.tip={s:ps.kind==='sewer'?'A sewer grate: stand on it to pick the lock and slip through the sewers.':'A ladder to the rooftops: stand by it to climb across. The roofs creak.',t:6}}
  if(ps.prog>=1){if(ps.locked){ps.locked=false;ps.prog=0;SFX.lock&&SFX.lock();txt(P.x,P.y-30,'Unlocked','#7ff5d2')}else{const o=ps[near.end==='a'?'b':'a'];if(ps.kind==='roof'&&roofChaseStart(ps,o)){ps.prog=-1.2;return}cityPassed(ps);parts(P.x,P.y-10,12,'#5a5a62',60,0.6);P.x=o.x;P.y=o.y+14;P.sk=null;ps.prog=-1.2;cam.fx=P.x;cam.fy=P.y;SFX.dash&&SFX.dash();
   if(ps.kind==='roof'&&!(G.f&&G.f.roofer)){makeNoise(near.ps.a.x,near.ps.a.y,150,'step');makeNoise(o.x,o.y,150,'step');txt(P.x,P.y-36,'*creak*','#bcbcbc')}parts(P.x,P.y-10,12,'#5a5a62',60,0.6);G.tot.pass=(G.tot.pass||0)+1;typeof achv==='function'&&achv('passage')}}}
 else for(const ps of N.passages)if(ps.prog>0)ps.prog=Math.max(0,ps.prog-dt*2);else if(ps.prog<0)ps.prog=Math.min(0,ps.prog+dt);
 // traps
 for(const t of N.traps){t.cd-=dt;if(t.cd>0)continue;
  if(t.k==='bell'){const d=segDist(P.x,P.y,t.x1,t.y1,t.x2,t.y2);if(d<6&&P.moving&&!P.sneak){t.cd=6;t.ring=1.2;const mx=(t.x1+t.x2)/2,my=(t.y1+t.y2)/2;makeNoise(mx,my,280,'step');addAlarm&&addAlarm(5);txt(mx,my-20,'*ding ding ding*','#f8d878');SFX.bell&&SFX.bell();tip('bell','A bell on a string! Sneak (Shift) to step over tripwires quietly.')}}
  else if(t.k==='board'){if(P.x>t.x&&P.x<t.x+t.w&&P.y>t.y&&P.y<t.y+t.h&&P.moving){t.cd=1.3;makeNoise(P.x,P.y,P.sneak?110:190,'step');txt(P.x,P.y-30,'*creeak*','#bcbcbc');SFX.step&&SFX.step()}}
  else if(t.k==='cage'){if(D(P.x,P.y,t.x,t.y)<80&&P.vis>0.3){t.cd=8;t.squawk=1.2;makeNoise(t.x,t.y,240,'step');say(t,pick(['SQUAWK! THIEF!','THIEF! THIEF!','AWK! INTRUDER!']),1.8);t.type=1}}}
 // prisoner
 const pr=N.prisoner;if(pr&&!pr.freed){pr.sayT-=dt;if(pr.sayT<=0){pr.sayT=rnd(8,14);if(D(P.x,P.y,pr.x,pr.y)<260)say(pr,pick(['Psst… over here!','Get me out, please!','They hang me at dawn…','Help!']),2)}
  if(D(P.x,P.y,pr.x,pr.y)<30){pr.prog+=dt*finMul()/3;if(R()<dt*3)makeNoise(pr.x,pr.y,60,'step');if(!G.tipPris){G.tipPris=1;N.tip={s:'A prisoner of the Lantern Law. Stay by the cage to pick the lock.',t:6}}if(pr.prog>=1)freePrisoner(pr)}else pr.prog=Math.max(0,pr.prog-dt*0.5)}
 if(pr&&pr.freed&&pr.run>0){pr.run-=dt;const hx=N.hide.x+55,hy=N.hide.y+55,d=D(pr.x,pr.y,hx,hy);if(d>8){pr.x+=(hx-pr.x)/d*Math.min(d,110*dt);pr.y+=(hy-pr.y)/d*Math.min(d,110*dt)}if(pr.run<=0||d<10)pr.gone=1}
 // the lookout accomplice whistles when a guard comes close unseen
 if(G.ally==='kid'){N.whT=(N.whT||0)-dt;if(N.whT<=0){const g=N.guards.find(g=>g.type!=='eye'&&g.ko<=0&&g.sleep<=0&&g.state==='patrol'&&D(g.x,g.y,P.x,P.y)<150&&g.sus<0.1);if(g){N.whT=6;txt(P.x,P.y-56,'*whistle!*','#7ff5d2');N.whistle={x:g.x,y:g.y,t:1.5};SFX.blip&&SFX.blip(2)}}if(N.whistle){N.whistle.t-=dt;if(N.whistle.t<=0)N.whistle=null}}
}
function freePrisoner(pr){pr.freed=true;pr.run=6;give(30+G.wave*8,pr.x,pr.y,'#7ff5d2');addMult(0.4,pr.x,pr.y);say(pr,pick(['Bless you, thief!','I owe you my life!','The Hollow Hand remembers its own!']),2.2);banner('Prisoner freed!','#7ff5d2',2.4);SFX.lvl();
 G.tot.freed=(G.tot.freed||0)+1;G.wanted=Math.max(0,(G.wanted||0)-1);if(G.journal)G.journal.push({w:G.wave,p:'prisoner',t:`You freed ${pr.who} from an Order cage. Word travels fast in the Sumpways: the poor of Varrowgate cover for the Hollow Hand a little more.`});typeof achv==='function'&&achv('freed')}
function segDist(px2,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1;let t=((px2-x1)*dx+(py-y1)*dy)/l;t=Math.max(0,Math.min(1,t));return Math.hypot(px2-(x1+dx*t),py-(y1+dy*t))}
function hitProp(){for(const p of N.props){if(p.broken||D(p.x,p.y,P.x,P.y)>28)continue;p.broken=true;p.bt=0;const col=p.k==='vase'?'#c87850':p.k==='barrel'?'#8c6034':'#a87848';parts(p.x,p.y-10,14,col,90,0.7,{g:300});makeNoise(p.x,p.y,p.k==='vase'?170:120,'step');SFX.stone&&SFX.stone();
  if(R()<0.65){const r=R();if(r<0.45){for(let i=0;i<3;i++){const b=R()*TAU,s=rnd(60,140);N.loot.push({k:'coin',raw:1,v:2+G.wave,x:p.x,y:p.y,vx:Math.cos(b)*s,vy:Math.sin(b)*s,t:0,r:4,ph:R()*4})}}else if(r<0.6&&typeof spawnGemAt==='function')spawnGemAt(p.x,p.y);else dropMat(p.x,p.y)}
  txt(p.x,p.y-26,p.k==='vase'?'*crash*':'*crack*','#fce0a8');G.tot.props=(G.tot.props||0)+1;return true}return false}
// ---------- drawing
function paintRoof(B,ti){const w=B.w/2,h=B.h/2+10,c=mkC(w+4,h+6),x=c.getContext('2d');
 const cr=N.city&&{slums:['#8c6a3c','#5a4020'],docks:['#7a5a30','#4a3418'],market:['#b84a2a','#74281a'],garrison:['#5a5a66','#3c3c48'],univ:['#3c7a68','#285a4c'],gilded:['#4a5a78','#2c3850']}[N.city];const R4=cr?T4(cr[0]):ti===0?T4('#c89848'):ti===1?T4('#a83c20'):T4('#5c6478');const ridge=cr?T4(cr[1]):ti===0?T4('#8c6430'):ti===1?T4('#6c2410'):T4('#3c4458');
 // gable roof seen from above: two slopes meeting at a horizontal ridge, shingle rows, eaves shadow
 const mid=Math.round(h/2);
 for(let y=0;y<h;y++){const top=y<mid,k=top?y/mid:(y-mid)/(h-mid),tone=top?(k<0.15?3:2):(k<0.6?2:1);for(let xx=0;xx<w;xx++){let t=tone;const sh=ti===0?3:4,row=Math.floor(y/sh),yr=y%sh,col=(xx+(row%2)*(sh/2))%sh;
  if(ti===0){if(((xx*7+row*13)%5)===0)t=Math.max(0,t-1);if(yr===sh-1&&(xx+row)%2)t=Math.max(0,t-1)}else{if(yr===sh-1&&(col===0||col===sh-1))t=Math.max(0,t-1);if(yr===sh-1&&col>0&&col<sh-1)t=Math.max(0,t-1);if(yr===0&&col===1)t=Math.min(3,t+1)}
  if(xx<2||xx>=w-2)t=Math.max(0,t-1);x.fillStyle=R4[t];x.fillRect(xx+2,y+2,1,1)}}
 x.fillStyle='rgba(0,0,0,.5)';x.fillRect(2,h+1,w,1);
 x.fillStyle=ridge[1];x.fillRect(2,mid+1,w,3);x.fillStyle=ridge[3];x.fillRect(2,mid+1,w,1);for(let i=4;i<w;i+=6){x.fillStyle=ridge[0];x.fillRect(i,mid+1,1,3)}x.fillStyle=R4[3];x.fillRect(2,2,w,1);x.fillStyle=ridge[2];x.fillRect(1,mid,3,5);x.fillRect(w,mid,3,5);x.fillStyle=ridge[3];x.fillRect(1,mid,3,1);x.fillRect(w,mid,3,1);
 // chimney with a lit cap, and a dormer window
 const cx=Math.round(w*0.72);x.fillStyle='#3c3c3c';x.fillRect(cx,mid-10,8,12);x.fillStyle='#7c7c7c';x.fillRect(cx,mid-10,7,2);x.fillStyle='#1c1c1c';x.fillRect(cx+1,mid-8,5,1);
 const dx=Math.round(w*0.3);x.fillStyle=ridge[0];x.fillRect(dx,mid+6,12,9);x.fillStyle='#f8d878';x.fillRect(dx+3,mid+9,6,4);x.fillStyle=ridge[0];x.fillRect(dx+5,mid+9,1,4);
 x.fillStyle='rgba(0,0,0,.45)';x.fillRect(2,h+1,w,3);
 B.chim={x:B.x+(cx+4)*2,y:B.y+(mid-10)*2};return outline(c)}
function paintFountain(o,ti){const s=o.w/2,c=mkC(s+4,s+12),x=c.getContext('2d'),cx=(s+4)/2,cy=s/2+8,r=s/2;const St=ti===2?T4('#a8a0b8'):T4('#a8a090');
 for(let y=-r;y<=r;y++)for(let xx=-r;xx<=r;xx++){const e=(xx*xx)/(r*r)+(y*y)/(r*r*0.8);if(e>1)continue;const inner=e<0.62;const l=(-xx-y)/r;x.fillStyle=inner?'#1c3c6c':St[e>0.9?0:l>0.4?3:l>-0.2?2:1];x.fillRect(cx+xx,cy+y,1,1)}
 for(let y=0;y<5;y++){x.fillStyle=St[y<2?1:0];x.fillRect(cx-r+2,cy+Math.round(r*0.9)+y-4,2*r-4,1)}
 x.fillStyle=St[1];x.fillRect(cx-2,cy-14,5,14);x.fillStyle=St[3];x.fillRect(cx-2,cy-14,1,13);x.fillStyle=St[2];x.fillRect(cx-6,cy-17,13,4);x.fillStyle=St[3];x.fillRect(cx-6,cy-17,12,1);x.fillStyle='#3c6cbc';x.fillRect(cx-5,cy-16,11,2);
 o.wc={x:o.x+o.w/2,y:o.y+o.h/2-6};return outline(c)}
function drawWorldGround(){const t=N.time;
 for(const p of N.puddles||[]){s.fillStyle='rgba(10,20,40,.55)';s.beginPath();s.ellipse(E2(p.x),E2(p.y),p.rx,p.ry,0,0,TAU);s.fill();s.fillStyle='rgba(120,160,220,.18)';s.beginPath();s.ellipse(E2(p.x)-p.rx*0.3,E2(p.y)-p.ry*0.3,p.rx*0.5,p.ry*0.4,0,0,TAU);s.fill();
  for(const to of N.torches){if(to.out!==0)continue;const d=D(to.x,to.y,p.x,p.y);if(d>220)continue;const k=1-d/220,ox=Math.round((to.x-p.x)*0.15/2)*2;s.globalAlpha=0.6*k;FR('#f8a040',p.x+ox-2,p.y-2+Math.round(Math.sin(t*6+p.ph))*2,4,2);FR('#f8d878',p.x+ox-1,p.y,2,2);s.globalAlpha=1}
  if(N.weather==='rain'){const k=(t*1.3+p.ph)%1;s.strokeStyle=`rgba(180,210,255,${0.5*(1-k)})`;s.beginPath();s.ellipse(E2(p.x+Math.sin(p.ph*7)*p.rx*0.4),E2(p.y),2+k*8,1+k*3,0,0,TAU);s.stroke()}}
 for(const p of N.prints||[]){const k=1-(N.time-p.t)/16;s.globalAlpha=0.5*k;FR('#7c8494',p.x-2,p.y,4,2);s.globalAlpha=1}
 for(const t2 of N.traps||[])if(t2.k==='board'){for(let i=0;i<4;i++){FR('#000000',t2.x,t2.y+i*7,t2.w,7);FR(i%2?'#8c6034':'#a07040',t2.x+1,t2.y+i*7+1,t2.w-2,5);FR('#c89860',t2.x+1,t2.y+i*7+1,t2.w-2,1);FR('#3c2410',t2.x+4,t2.y+i*7+3,2,2);FR('#3c2410',t2.x+t2.w-6,t2.y+i*7+3,2,2)}}
 for(const ps of N.passages||[])for(const e of [ps.a,ps.b]){if(ps.kind==='sewer'){FR('#000000',e.x-13,e.y-9,26,18);FR('#3c3c44',e.x-12,e.y-8,24,16);for(let i=0;i<5;i++)FR('#14141c',e.x-10+i*5,e.y-6,2,12);FR('#7c7c88',e.x-12,e.y-8,24,2);if(ps.locked)FR('#ac7c00',e.x+6,e.y-2,4,4)}
  else{FR('#000000',e.x-9,e.y-34,18,36);for(let i=0;i<2;i++)FR('#8c6034',e.x-8+i*14,e.y-33,3,34);FR('#c89860',e.x-8,e.y-33,1,34);for(let i=0;i<6;i++)FR('#a07040',e.x-6,e.y-30+i*6,12,2)}
  if(ps.prog>0&&D(P.x,P.y,e.x,e.y)<20){s.strokeStyle='#7ff5d2';s.lineWidth=2;s.beginPath();s.arc(E2(e.x),E2(e.y)-40,8,-Math.PI/2,-Math.PI/2+Math.min(1,ps.prog)*TAU);s.stroke();s.lineWidth=1}}
}
function worldSorted(L){artSorted(L);drawCrowd(L);drawPet(L);drawCape(L);
 for(const p of N.props||[])L.push({y:p.y,f:()=>drawProp(p)});
 for(const t2 of N.traps||[]){if(t2.k==='bell')L.push({y:Math.max(t2.y1,t2.y2),f:()=>{const r=(t2.ring||0)>0;for(const [x,y] of [[t2.x1,t2.y1],[t2.x2,t2.y2]]){FR('#000000',x-3,y-20,6,22);FR('#8c6034',x-2,y-19,4,20)}s.strokeStyle='rgba(230,220,190,.55)';s.lineWidth=1;s.beginPath();s.moveTo(E2(t2.x1),E2(t2.y1-14));s.lineTo(E2(t2.x2),E2(t2.y2-14));s.stroke();const bx=(t2.x1+t2.x2)/2+(r?Math.sin(N.time*40)*3:0),by=(t2.y1+t2.y2)/2-12;FR('#000000',bx-4,by,8,8);FR('#f8d878',bx-3,by+1,6,5);FR('#fcfcfc',bx-2,by+1,2,2);FR('#ac7c00',bx-1,by+6,2,2);if(t2.ring>0)t2.ring-=1/60}});
  else if(t2.k==='cage')L.push({y:t2.y,f:()=>{const sq=(t2.squawk||0)>0;if(sq)t2.squawk-=1/60;FR('#000000',t2.x-1,t2.y-40,2,10);shadowAt(t2.x,t2.y+2,12);FR('#000000',t2.x-10,t2.y-30,20,28);FR('#ac7c00',t2.x-9,t2.y-30,18,2);FR('#ac7c00',t2.x-9,t2.y-4,18,2);for(let i=0;i<5;i++)FR('#c8a040',t2.x-9+i*4,t2.y-28,1,24);const hop=sq?Math.round(Math.abs(Math.sin(N.time*20)))*2:Math.round(Math.abs(Math.sin(N.time*2+t2.ph)))*0;FR('#e02010',t2.x-4,t2.y-16-hop,7,6);FR('#f8d800',t2.x+3,t2.y-14-hop,2,2);FR('#3cbc3c',t2.x-6,t2.y-14-hop,3,3);FR('#000',t2.x,t2.y-15-hop,1,1);if(sq){FR('#e02010',t2.x-9,t2.y-18,4,2);FR('#e02010',t2.x+6,t2.y-18,4,2)}}})}
 const pr=N.prisoner;if(pr&&!pr.gone)L.push({y:pr.y,f:()=>{const set=npcSet('prisoner','#8c7c6c');const img=set[pr.freed?dirKey(Math.atan2(N.hide.y-pr.y,N.hide.x-pr.x)):'d'][pr.freed?Math.floor(N.time*8)%4:0];shadowAt(pr.x,pr.y+4,16);DI(img,pr.x-img.width,pr.y+12-img.height*2+(pr.freed?0:Math.round(Math.sin(N.time*2))*2));
  if(!pr.freed){cageDraw(pr);
   if(pr.prog>0){s.strokeStyle='#7ff5d2';s.lineWidth=2;s.beginPath();s.arc(E2(pr.x),E2(pr.y)-66,8,-Math.PI/2,-Math.PI/2+pr.prog*TAU);s.stroke();s.lineWidth=1}}}});
 if(N.fountain){const o=N.fountain;L.push({y:o.y+o.h+2,f:()=>{if(!o.wc)return;const t=N.time,c=o.wc;for(let i=0;i<3;i++){const k=((t*0.6+i/3)%1);s.strokeStyle=`rgba(170,210,255,${0.55*(1-k)})`;s.beginPath();s.ellipse(E2(c.x),E2(c.y+16),4+k*26,2+k*15,0,0,TAU);s.stroke()}
  for(let i=0;i<10;i++){const k=((t*1.4+i*0.1)%1),a=i/10*TAU,dx=Math.cos(a)*k*20,dy=-Math.sin(k*Math.PI)*24+k*20;FR(i%2?'#a4e4fc':'#fcfcfc',c.x+dx,c.y-22+dy,2,2)}
  FR('#fcfcfc',c.x-1,c.y-30-Math.round(Math.sin(t*12))*2,2,6)}})}
}
function drawProp(p){if(p.broken){p.bt+=1/60;if(p.bt>1.5)return;s.globalAlpha=Math.max(0,1-p.bt/1.5);for(let i=0;i<4;i++)FR(p.k==='vase'?'#c87850':'#8c6034',p.x-8+i*5,p.y-2+(i%2)*2,4,3);s.globalAlpha=1;return}
 shadowAt(p.x,p.y+2,14);
 if(p.k==='crate'){FR('#000000',p.x-11,p.y-20,22,22);FR('#8c6034',p.x-10,p.y-19,20,20);FR('#c89860',p.x-10,p.y-19,20,2);FR('#6c4420',p.x-10,p.y-11,20,2);FR('#a87848',p.x-9,p.y-17,2,16);FR('#a87848',p.x+7,p.y-17,2,16);for(let i=0;i<4;i++)FR('#c89860',p.x-7+i*4,p.y-15+i*3,3,2)}
 else if(p.k==='barrel'){FR('#000000',p.x-9,p.y-22,18,24);FR('#7c4c20',p.x-8,p.y-21,16,22);FR('#a06030',p.x-6,p.y-21,8,22);FR('#c8884c',p.x-5,p.y-21,2,22);for(const yy of [-18,-10,-3]){FR('#3c3c44',p.x-8,p.y+yy,16,2);FR('#8c8c98',p.x-7,p.y+yy,6,1)}FR('#5a3418',p.x-6,p.y-22,12,2)}
 else{FR('#000000',p.x-8,p.y-22,16,24);FR('#a85030',p.x-7,p.y-14,14,13);FR('#c87850',p.x-5,p.y-14,6,11);FR('#e8a878',p.x-4,p.y-13,2,6);FR('#a85030',p.x-4,p.y-20,8,6);FR('#7c3418',p.x-5,p.y-21,10,2);FR('#f8d878',p.x-7,p.y-8,14,1)}}
function drawRoofs(){for(const B of N.buildings||[]){if(!B.roof)continue;s.globalAlpha=B.roofA;DI(B.roof,B.x-4,B.y-38);s.globalAlpha=1;
  if(B.chim&&B.roofA>0.5)for(let i=0;i<4;i++){const k=((N.time*0.4+i*0.25+B.id*0.3)%1);s.globalAlpha=0.4*(1-k)*B.roofA;FR('#9c9ca8',B.chim.x+k*14*(0.5+wind(B.chim.x)),B.chim.y-8-k*40,4+Math.round(k*4)*2,4+Math.round(k*3)*2)}s.globalAlpha=1}streetOver();laddersOver()}
let FOGB=null;
function drawWeather(){const Wn=N.weather,t=N.time;s.setTransform(1,0,0,1,0,0);
 if(Wn==='rain'){s.fillStyle='rgba(30,40,70,.18)';s.fillRect(0,0,VWW,VHH);s.fillStyle='rgba(170,200,255,.45)';const n=Math.round(VWW*VHH/900);for(let i=0;i<n;i++){const sx=((i*97.3+t*60)%(VWW+40))-20,sy=((i*53.7+t*420)%(VHH+20))-10;s.fillRect(Math.round(sx-sy*0.15),Math.round(sy),1,5)}
  s.fillStyle='rgba(200,220,255,.5)';for(let i=0;i<20;i++){const k=((t*2+i*0.37)%1);if(k>0.3)continue;s.fillRect(((i*131.7)%VWW)|0,((i*71.3+Math.floor(t*2+i*0.37)*37)%VHH)|0,2,1)}
  if(N.flash>0){s.fillStyle=`rgba(220,230,255,${N.flash*0.35})`;s.fillRect(0,0,VWW,VHH)}}
 else if(Wn==='fog'){for(let i=0;i<7;i++){const x=((i*173+t*(6+i*2)-cam.x*0.25)%(VWW+240)+VWW+240)%(VWW+240)-120,y=((i*97)%VHH)+Math.sin(t*0.3+i)*10;if(!FOGB){FOGB=mkC(110,110);const fx=FOGB.getContext('2d'),g=fx.createRadialGradient(55,55,0,55,55,55);g.addColorStop(0,'rgba(190,200,215,.22)');g.addColorStop(1,'rgba(190,200,215,0)');fx.fillStyle=g;fx.fillRect(0,0,110,110)}s.drawImage(FOGB,x-110,y-110,220,220)}s.fillStyle='rgba(170,180,200,.1)';s.fillRect(0,0,VWW,VHH)}
 else if(Wn==='snow'){s.fillStyle='rgba(200,210,235,.08)';s.fillRect(0,0,VWW,VHH);const n=Math.round(VWW*VHH/1400),w2=wind(cam.x+VWW);for(let i=0;i<n;i++){const sp=0.5+(i%3)*0.35,sx=((i*89.1+t*(20+w2*60)*sp+Math.sin(t+i)*6)%(VWW+20)+VWW+20)%(VWW+20)-10,sy=((i*61.7+t*28*sp)%(VHH+10))-5;s.fillStyle=i%3===0?'#fcfcfc':'rgba(230,236,250,.7)';s.fillRect(Math.round(sx),Math.round(sy),i%5===0?2:1,i%5===0?2:1)}}
 else if(Wn==='wind'){s.fillStyle='rgba(220,220,230,.25)';for(let i=0;i<14;i++){const k=((t*0.8+i*0.13)%1),y=(i*47)%VHH;s.fillRect(Math.round(k*(VWW+60))-30,y,8+Math.round((i%3)*4),1)}}
}

