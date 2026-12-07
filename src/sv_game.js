// Heist Fever: Last Light (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= GAME: the run, the blind, the horde, the weapons
let mode='menu',G=null,P=null,E=[],B=[],EB=[],GEMS=[],FX=[],TXT=[],CHESTS=[],SHAKE=0,TIME=0,BANNER=null;
const cam={x:0,y:0};

function newRun(hi){const H=HEROES[hi];
 G={hi,ante:1,blind:0,gold:4+(H.gold||0),jokers:[],deck:newDeck(),hl:HANDS.map(()=>1),played:HANDS.map(()=>0),w:{[H.w]:1},xp:0,lvl:1,kills:0,best:-1,time:0,
  rule:null,anteRule:null,tags:[],freeJoker:false,shopOffers:null,rerolls:0,chips:0,mult:1,bk:0,T:0,Tmax:1,target:1,watch:false,draw:[],hand:[],disc:0,pending:0,cleared:false,endless:false};
 P={x:0,y:0,hp:10,inv:0,face:{x:1,y:0},dir:1,anim:0,moving:false,wt:{knife:0.3,coin:0.5,thorn:0.8,aura:0},rav:0,st:null,dashC:2,dashT:0,dash:0,dvx:0,dvy:0,smoke:1,streak:0,streakT:0,bestStreak:0,pick:null,field:0};
 if(H.joker)G.jokers.push({id:pickR(JOKERS.filter(j=>j.rar<2)).id});
 newAnte();recalc();P.hp=P.st.hp;SAVE.runs++;save()}
function newAnte(){const pool=RULES.slice();G.anteRule=G.ante===8?FINAL_RULE:pickR(pool)}
function recalc(){const s={dashes:2,smoke:0,spd:0,magnet:0,hp:10,regen:0,cd:0,knife:0,coin:0,thornA:0,dmg:0,hand:8,disc:2,killChips:0,armor:0,xp:0,interest:5,goldDrop:0};
 const add=m=>{if(m)for(const k in m)s[k]=(s[k]||0)+m[k]};add(HEROES[G.hi].m);for(const j of G.jokers)add(JI[j.id].m);
 s.spd=1+s.spd;s.magnet=1+s.magnet;s.cd=Math.max(0.4,1+s.cd);s.dmg=1+s.dmg;s.xp=1+s.xp;
 if(G.rule&&G.rule.id==='witch')s.hand=Math.max(3,s.hand-2);
 P.st=s;P.hp=Math.min(P.hp,s.hp)}
const jx=()=>G.jokers.reduce((a,j)=>a*(JI[j.id].x||1),1);
const score=()=>Math.floor(G.chips*G.mult*jx());
const xpNeed=()=>Math.round(4+G.lvl*2.6+G.lvl*G.lvl*0.1);
const anteK=()=>G.ante+G.blind*0.3+(1-G.T/G.Tmax)*0.3;
const hpMul=()=>{const a=anteK()-1;return 1+0.55*a+0.16*a*a};

// ---------- blinds
function startBlind(){const B0=BLINDS[G.blind];
 G.rule=G.blind===2?G.anteRule:null;recalc();
 G.chips=0;G.mult=1;G.bk=0;G.Tmax=G.T=B0.t;G.target=Math.round(anteBase(G.ante)*B0.k);G.watch=false;G.cleared=false;G.reached=false;G.bossSpawned=false;G.eliteT=G.blind===0?(G.ante>=3?28:999):G.blind===1?26:12;G.swarmT=14;G.spT=0;
 E=[];B=[];EB=[];GEMS=[];FX=[];TXT=[];CHESTS=[];P.smoke=Math.max(P.smoke,1+(P.st.smoke||0));P.streak=0;P.dashC=P.st.dashes;G.chestT=16;placeChest(1,rnd(90,130));P.x=0;P.y=0;P.inv=1;cam.x=0;cam.y=0;
 G.draw=shuffle(G.deck.map(c=>c.id));G.hand=[];G.disc=G.rule&&G.rule.id==='gallows'?0:P.st.disc;drawUp();
 G.pending++;G.opening=true;mode='play';hideOv();musPlay(G.blind===2?'boss':(G.ante%2?'night':'night2'));
 banner(L(B0.n)+(G.rule?' · '+L(G.rule.n):''),G.rule?L(G.rule.d):T('target')+' '+fmtN(G.target),3);openHand()}
const cardById=id=>G.deck.find(c=>c.id===id);
function drawUp(){while(G.hand.length<P.st.hand){if(!G.draw.length){G.draw=shuffle(G.deck.map(c=>c.id).filter(id=>!G.hand.includes(id)))}if(!G.draw.length)break;G.hand.push(G.draw.pop())}}
function endBlind(){mode='cash';E=[];EB=[];B=[];let xv=0;for(const g of GEMS)if(g.t==='xp')xv+=g.v;GEMS=[];if(xv){G.xp+=xv*P.st.xp;while(G.xp>=xpNeed()){G.xp-=xpNeed();G.lvl++;G.pending++}}
 const pay=BLINDS[G.blind].pay,int=Math.min(Math.floor(G.gold/5),P.st.interest),pig=hasJ('pig')?3:0,over=score()>=G.target*2?2:0;
 G.cashLines=[[T('blindPay'),pay],[T('interest'),int]];if(pig)G.cashLines.push([T('piggy'),pig]);if(over)G.cashLines.push([T('overkill'),over]);
 G.cashTotal=pay+int+pig+over;sfx('fanfare');musPlay('shop');showCash()}
function afterBlind(){G.gold+=G.cashTotal;P.hp=Math.min(P.st.hp,P.hp+2);
 if(G.blind===2){if(G.ante===8&&!G.endless){victory();return}G.ante++;G.blind=0;newAnte()}else G.blind++;
 G.shopOffers=null;G.rerolls=0;showShop()}

// ---------- spawning
function spawnFoe(k,x,y,o){const F=FOES[k];if(x===undefined){const a=Math.random()*Math.PI*2,r=Math.hypot(VW,VH)/2+24;x=P.x+Math.cos(a)*r;y=P.y+Math.sin(a)*r}
 const hm=F.reaper?1:hpMul();const e={k,x,y,vx:0,vy:0,kx:0,ky:0,hp:F.hp*hm,mhp:F.hp*hm,spd:F.spd*rnd(0.9,1.1),dmg:F.dmg+Math.floor((G.ante-1)/3),ch:F.ch,xp:F.xp,r:F.r,spr:F.spr,fl:0,ph:Math.random()*9,cd:rnd(1,3),elite:F.elite,reaper:F.reaper,shoot:F.shoot};
 if(o)Object.assign(e,o);E.push(e);return e}
function spawnBoss(){const b=G.ante>=8?BOSSES[2]:G.ante>=4&&G.ante%2===0?BOSSES[1]:BOSSES[0];const a=Math.random()*Math.PI*2,r=Math.hypot(VW,VH)/2+30;
 const hm=hpMul()*(1+0.25*(G.ante-1));spawnFoe('elite',P.x+Math.cos(a)*r,P.y+Math.sin(a)*r,{boss:b.id,name:L(b.n),hp:b.hp*hm,mhp:b.hp*hm,spd:b.spd,dmg:b.dmg+(G.ante>=6?1:0),ch:b.ch*G.ante,xp:30,r:13,spr:b.spr,shoot:b.shoot,elite:0});
 banner(L(b.n),'',2.5);sfx('sting')}
function spawnTick(dt){const prog=1-G.T/G.Tmax,alive=E.length,cap=240+G.ante*30;
 let rate=(2+1.1*(G.ante-1)+G.blind*0.6)*(1+1.4*prog)*(G.watch?1.8:1);
 G.spT+=rate*dt;
 while(G.spT>=1){G.spT--;if(alive>=cap)break;
  let k;if(G.rule&&G.rule.id==='hound'&&Math.random()<0.4)k='hound';
  else{const pool=SPAWN.filter(s=>s[1]<=G.ante);let tw=pool.reduce((a,s)=>a+s[2],0),q=Math.random()*tw;for(const s of pool){q-=s[2];if(q<=0){k=s[0];break}}k=k||'skel'}
  spawnFoe(k)}
 G.swarmT-=dt;if(G.swarmT<=0){G.swarmT=rnd(16,22);const n=14+G.ante*3,k=G.ante>=4&&Math.random()<0.4?'gob':G.ante>=2&&Math.random()<0.4?'hound':'skel',r=Math.hypot(VW,VH)/2+10;
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;spawnFoe(k,P.x+Math.cos(a)*r,P.y+Math.sin(a)*r)}}
 G.eliteT-=dt;if(G.eliteT<=0){G.eliteT=G.blind===2?30:999;spawnFoe('elite');banner(T('elite'),'',1.5)}
 if(G.blind===2&&!G.bossSpawned&&prog>=0.3){G.bossSpawned=true;spawnBoss()}}

// ---------- spatial grid for hits
const GC=32;let GRID=new Map();
function buildGrid(){GRID=new Map();for(const e of E){const k=((e.x/GC)|0)+','+((e.y/GC)|0);let a=GRID.get(k);if(!a)GRID.set(k,a=[]);a.push(e)}}
function near(x,y,r,f){const x0=Math.floor((x-r)/GC),x1=Math.floor((x+r)/GC),y0=Math.floor((y-r)/GC),y1=Math.floor((y+r)/GC);
 for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++){const a=GRID.get(i+','+j);if(a)for(const e of a)if(e.hp>0)f(e)}}
function nearest(x,y,maxD,skip){let b=null,bd=maxD*maxD;for(const e of E){if(e.hp<=0||e.reaper||(skip&&skip.has(e)))continue;const d=(e.x-x)**2+(e.y-y)**2;if(d<bd){bd=d;b=e}}return b}

// ---------- damage and kills
function dmgFoe(e,d,kx,ky,src){if(e.hp<=0||e.reaper)return;d*=P.st.dmg;e.hp-=d;e.fl=0.08;const kb=e.boss?0.15:e.k==='orc2'||e.elite?0.4:1;e.kx+=(kx||0)*kb;e.ky+=(ky||0)*kb;
 if(TXT.length<70)TXT.push({x:e.x+rnd(-4,4),y:e.y-14,t:Math.round(d)+'',c:d>=40?'#f8d878':'#fcfcfc',v:-26,life:0.55});
 if(e.hp<=0)kill(e,src)}
let lastKillSfx=0;
function kill(e,src){G.kills++;G.bk++;bumpStreak();G.chips+=Math.round((e.ch+P.st.killChips)*streakK());
 for(let i=0;i<5;i++)FX.push({k:'bit',x:e.x,y:e.y-6,vx:rnd(-50,50),vy:rnd(-70,-10),life:rnd(0.25,0.5),c:e.k==='skel'?'#e8e0c8':e.k==='hound'?'#8c6a4a':'#a81000'});
 dropGem(e.x,e.y,e.xp);
 const tithe=G.rule&&G.rule.id==='tithe',gc=tithe?0:(0.007+(P.st.goldDrop?0.007:0)+(src==='coin'?0.03:0));if(Math.random()<gc)GEMS.push({t:'gold',x:e.x+rnd(-4,4),y:e.y+rnd(-4,4),v:1,age:0});
 if(Math.random()<0.004)GEMS.push({t:'food',x:e.x,y:e.y,v:3,age:0});if(Math.random()<0.0015)GEMS.push({t:'vac',x:e.x,y:e.y,v:0,age:0});
 if(e.elite||e.boss){placeChest(e.boss?3:2,0,e.x,e.y);SHAKE=Math.max(SHAKE,6);sfx('thud')}
 for(const j of G.jokers){const J=JI[j.id];if(J.kill)J.kill()}
 const n=performance.now();if(n-lastKillSfx>70){lastKillSfx=n;sfx('stone')}}
function dropGem(x,y,v){if(GEMS.length>360){let g=null;for(const q of GEMS)if(q.t==='xp'){g=q;break}if(g){g.v+=v;g.big=1;return}}GEMS.push({t:'xp',x:x+rnd(-3,3),y:y+rnd(-3,3),v,age:0})}
function gainGold(n,x,y){G.gold+=n;floatTxt(x,y,'+$'+n,'#f8d878');sfx('coin')}
function floatTxt(x,y,t,c){TXT.push({x,y,t,c,v:-20,life:1.1,big:1})}
function hurt(d){if(P.inv>0)return;if(d>1)d=Math.max(1,d-P.st.armor);P.hp-=d;P.inv=0.7;if(P.streak>=5)floatTxt(P.x,P.y-34,T('streakLost'),'#a8a090');P.streak=0;SHAKE=Math.max(SHAKE,5);sfx('hurt');
 if(P.hp<=0){const c=G.jokers.findIndex(j=>j.id==='cat');if(c>=0){G.jokers.splice(c,1);recalc();P.hp=Math.ceil(P.st.hp/2);P.inv=2;banner(L(JI.cat.n),'',2);sfx('meow');for(const e of E)if(!e.boss&&!e.reaper&&Math.hypot(e.x-P.x,e.y-P.y)<120)dmgFoe(e,9999)}else gameOver()}}
function gainXp(v){G.xp+=v*P.st.xp;let up=0;while(G.xp>=xpNeed()){G.xp-=xpNeed();G.lvl++;G.pending++;up++}if(up){sfx('lvl');openHand()}}

// ---------- weapons
function weapons(dt){const s=P.st,cd=s.cd,W=G.w;
 if(W.knife){P.wt.knife-=dt;if(P.wt.knife<=0){const q=wstat('knife',W.knife);P.wt.knife=q.cd*cd;const n=q.n+s.knife,af=Math.atan2(P.face.y,P.face.x);let a0=af,bd=1e9;for(const e of E){if(e.hp<=0||e.reaper)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>210)continue;let da=Math.abs(((Math.atan2(dy,dx)-af+Math.PI*3)%(Math.PI*2))-Math.PI);const sc=d+da*90;if(da<1.3&&sc<bd){bd=sc;a0=Math.atan2(dy-6,dx)}}
  for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*0.14;B.push({k:'knife',x:P.x,y:P.y-8,vx:Math.cos(a)*q.spd,vy:Math.sin(a)*q.spd,dmg:q.dmg,pierce:q.pierce,life:1.1,hit:new Set(),a})}sfx('swing')}}
 if(W.coin){P.wt.coin-=dt;if(P.wt.coin<=0){const q=wstat('coin',W.coin);P.wt.coin=q.cd*cd;const n=q.n+s.coin,skip=new Set();
  for(let i=0;i<n;i++){const t=nearest(P.x,P.y,240,skip);if(!t)break;skip.add(t);const a=Math.atan2(t.y-6-P.y+8,t.x-P.x);B.push({k:'coin',x:P.x,y:P.y-8,vx:Math.cos(a)*q.spd,vy:Math.sin(a)*q.spd,dmg:q.dmg,bounce:q.bounce,life:1.4,hit:new Set()})}
  if(skip.size)sfx('coin')}}
 if(W.thorn){P.wt.thorn-=dt;if(P.wt.thorn<=0){const q=wstat('thorn',W.thorn);P.wt.thorn=q.cd*cd;const pool=E.filter(e=>e.hp>0&&!e.reaper&&Math.hypot(e.x-P.x,e.y-P.y)<180);shuffle(pool);
  for(let i=0;i<q.n;i++){const t=pool[i];const x=t?t.x:P.x+rnd(-120,120),y=t?t.y:P.y+rnd(-90,90);FX.push({k:'thorn',x,y,r:q.r*(1+s.thornA),dmg:q.dmg,life:0.55,t0:0.55,hit:false})}}}
 if(W.aura){P.wt.aura-=dt;const q=wstat('aura',W.aura);if(P.wt.aura<=0){P.wt.aura=q.tick;near(P.x,P.y-4,q.r,e=>{const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;if(d<q.r+e.r)dmgFoe(e,q.dmg,dx/d*30,dy/d*30,'aura')})}}
 if(hasJ('raven')){const q=wstat('raven',1+Math.floor(G.lvl/8));P.rav+=dt*q.spd;const rx=P.x+Math.cos(P.rav)*q.r,ry=P.y-8+Math.sin(P.rav)*q.r*0.7;P.rx=rx;P.ry=ry;
  near(rx,ry,14,e=>{if((e.rv||0)>TIME)return;if(Math.hypot(e.x-rx,e.y-6-ry)<10+e.r){e.rv=TIME+0.4;dmgFoe(e,q.dmg,0,0,'raven')}})}}
function updBullets(dt){for(const b of B){b.life-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.life<=0)continue;
 near(b.x,b.y+6,16,e=>{if(b.life<=0||b.hit.has(e))return;if(Math.hypot(e.x-b.x,e.y-6-b.y)>e.r+5)return;b.hit.add(e);const sp=Math.hypot(b.vx,b.vy)||1;
  dmgFoe(e,b.dmg,b.vx/sp*40,b.vy/sp*40,b.k);
  if(b.k==='knife'){b.pierce--;if(b.pierce<=0)b.life=0}
  else{b.bounce--;if(b.bounce<0){b.life=0;return}const t=nearest(b.x,b.y,130,b.hit);if(t){const a=Math.atan2(t.y-6-b.y,t.x-b.x);b.vx=Math.cos(a)*sp;b.vy=Math.sin(a)*sp;b.life=Math.max(b.life,0.8)}else b.life=0}})}
 B=B.filter(b=>b.life>0)}

// ---------- update
function update(dt){TIME+=dt;G.time+=dt;
 const v=inputVec(),sp=62*P.st.spd;P.moving=Math.hypot(v.x,v.y)>0.1;thiefTick(dt);if(P.dash>0){P.x+=P.dvx*dt;P.y+=P.dvy*dt}else if(P.moving){P.x+=v.x*sp*dt;P.y+=v.y*sp*dt;P.face={x:v.x,y:v.y};P.dk=dir8(v.x,v.y)||P.dk;if(Math.abs(v.x)>0.1)P.dir=v.x>0?1:-1;P.anim+=dt*10}
 P.inv-=dt;if(P.field>0)P.field-=dt;if(P.st.regen)P.hp=Math.min(P.st.hp,P.hp+P.st.regen*dt);
 G.T-=dt;
 if(!G.reached&&score()>=G.target){G.reached=true;banner(T('reached2'),'',1.6);sfx('cash',6);if(G.watch){for(const e of E)if(e.reaper)e.hp=0;G.T=Math.min(G.T,0)}}
 if(G.T<=0){if(G.reached){endBlind();return}if(!G.watch){G.watch=true;spawnFoe('reaper',undefined,undefined,{spd:52*P.st.spd*0.9});banner(T('watchName'),T('watch'),3.5);musPlay('chase');sfx('bell')}}
 spawnTick(dt);buildGrid();weapons(dt);updBullets(dt);
 const fast=(G.rule&&G.rule.id==='bramble'?1.2:1)*(hasJ('moon')?1.2:1);
 for(const e of E){if(e.hp<=0)continue;const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;
  let mx=dx/d*e.spd*fast,my=dy/d*e.spd*fast;
  if(e.stun>0){e.stun-=dt;mx=Math.cos(e.ph+TIME*2)*8;my=Math.sin(e.ph+TIME*2)*8}
  if(e.shoot&&d<190){mx*=0.35;my*=0.35;e.cd-=dt;if(e.cd<=0){e.cd=e.boss?4:3.6;const a=Math.atan2(dy+2,dx);
   if(e.boss){const n=e.boss==='inq'?12:8;for(let i=0;i<n;i++){const b=a+(i+0.5)/n*Math.PI*2;EB.push({x:e.x,y:e.y-14,vx:Math.cos(b)*55,vy:Math.sin(b)*55,life:5,dmg:G.ante>=6?2:1})}}
   else EB.push({x:e.x,y:e.y-10,vx:Math.cos(a)*70,vy:Math.sin(a)*70,life:4,dmg:1});sfx('hiss')}}
  e.x+=(mx+e.kx)*dt;e.y+=(my+e.ky)*dt;e.kx*=Math.pow(0.002,dt);e.ky*=Math.pow(0.002,dt);e.vx=mx;e.vy=my;e.fl-=dt;
  if(P.field>0&&!e.reaper){const fr=FIELD_R*Math.min(1,P.field/0.4+0.35);if(d<fr+e.r){const k=(fr+e.r-d);e.x-=dx/d*k*Math.min(1,dt*14);e.y-=dy/d*k*Math.min(1,dt*14);e.kx-=dx/d*60*dt;e.ky-=dy/d*60*dt}}
  if(d<e.r+6&&P.inv<=0&&!(e.stun>0)&&!(P.field>0))hurt(e.dmg);
  if(d>Math.hypot(VW,VH)*0.9&&!e.boss&&!e.reaper){const a=Math.atan2(dy,dx)+rnd(-0.6,0.6),r=Math.hypot(VW,VH)/2+20;e.x=P.x+Math.cos(a)*r;e.y=P.y+Math.sin(a)*r}}
 // keep the horde from stacking into one pixel
 for(const[k,a]of GRID){if(a.length<2)continue;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length&&j<i+8;j++){const p=a[i],q=a[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy),m=p.r+q.r;if(d<m&&d>0.01){const f=(m-d)/d*0.5;p.x-=dx*f;p.y-=dy*f;q.x+=dx*f;q.y+=dy*f}}}
 E=E.filter(e=>e.hp>0);
 for(const b of EB){b.life-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(P.field>0&&Math.hypot(b.x-P.x,b.y-P.y+8)<FIELD_R){b.life=0;continue}if(Math.hypot(b.x-P.x,b.y-P.y+8)<7&&P.inv<=0){hurt(b.dmg);b.life=0}}EB=EB.filter(b=>b.life>0);
 // pickups
 const lant=G.rule&&G.rule.id==='lantern',mag=34*P.st.magnet*(lant?0.5:1);
 for(const g of GEMS){g.age+=dt;const dx=P.x-g.x,dy=P.y-6-g.y,d=Math.hypot(dx,dy);
  if(g.pull||d<mag||(g.t!=='xp'&&d<16)){g.pull=1;const s=Math.min(360,80+g.age*0);g.vs=(g.vs||40)+dt*400;g.x+=dx/d*g.vs*dt;g.y+=dy/d*g.vs*dt}
  if(d<8){g.got=1;
   if(g.t==='xp'){gainXp(g.v);sfx('gem')}else if(g.t==='gold')gainGold(g.v,g.x,g.y-8);
   else if(g.t==='food'){P.hp=Math.min(P.st.hp,P.hp+g.v);floatTxt(P.x,P.y-24,'+'+g.v+' ♥','#ff5a4e');sfx('pick')}
   else if(g.t==='vac'){for(const q of GEMS)if(q.t==='xp')q.pull=1;sfx('blink')}
}
  if(lant&&g.t==='xp'&&g.age>12&&!g.pull)g.got=1}
 GEMS=GEMS.filter(g=>!g.got);
 for(const f of FX){f.life-=dt;if(f.k==='bit'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=200*dt}
  if(f.k==='thorn'&&!f.hit&&f.life<f.t0-0.22){f.hit=true;near(f.x,f.y,f.r,e=>{if(Math.hypot(e.x-f.x,e.y-f.y)<f.r+e.r)dmgFoe(e,f.dmg,0,-20,'thorn')});sfx('twang')}}
 FX=FX.filter(f=>f.life>0);for(const t of TXT){t.life-=dt;t.y+=t.v*dt}TXT=TXT.filter(t=>t.life>0);
 if(BANNER){BANNER.t-=dt;if(BANNER.t<=0)BANNER=null}SHAKE=Math.max(0,SHAKE-dt*20)}
function banner(a,b,t){BANNER={a,b,t,t0:t}}
const sfx=(k,a)=>{try{SFX[k]&&SFX[k](a)}catch(e){}};

// ================= THIEF KIT: dash-pickpocket, streak, smoke bomb, lockpicking in rhythm
const streakK=()=>1+Math.min(P.streak,100)/25;
function bumpStreak(){P.streak++;P.streakT=2.6;if(P.streak>P.bestStreak)P.bestStreak=P.streak;if(P.streak%10===0){floatTxt(P.x,P.y-38,T('streak')+' ×'+streakK().toFixed(1),'#f8d878');sfx('mult',P.streak/5)}}
function tryDash(){if(mode!=='play'||P.dash>0||P.dashC<1)return;const v=inputVec();let x=v.x,y=v.y;if(Math.hypot(x,y)<0.1){x=P.face.x;y=P.face.y}const l=Math.hypot(x,y)||1;
 P.dashC--;P.dash=0.17;P.dvx=x/l*310;P.dvy=y/l*310;P.dk=dir8(x,y)||P.dk;P.inv=Math.max(P.inv,0.3);P.robbed=new Set();sfx('dash')}
function pickpocket(e){P.robbed.add(e);if(e.robbedOnce&&!(e.stun>0))return;e.robbedOnce=1;bumpStreak();
 const k=(e.stun>0?2:1)*(e.boss?4:e.elite?3:1),c=Math.round(e.ch*2*k*streakK());G.chips+=c;floatTxt(e.x,e.y-22,'+'+c,'#7aa8ff');
 const tithe=G.rule&&G.rule.id==='tithe';if(!tithe&&Math.random()<0.06*k+(hasJ('purse')?0.06:0))gainGold(1,e.x,e.y-30);
 e.stun=Math.max(e.stun||0,0.5);dmgFoe(e,4,P.dvx*0.1,P.dvy*0.1,'dash');sfx('pick');for(let i=0;i<3;i++)FX.push({k:'bit',x:e.x,y:e.y-10,vx:rnd(-40,40),vy:rnd(-80,-30),life:0.5,c:'#f8d878'})}
function useSmoke(){if(mode!=='play'||P.smoke<1)return;P.smoke--;FX.push({k:'smoke',x:P.x,y:P.y-6,life:1.4,t0:1.4,r:80});
 for(const e of E)if(!e.reaper&&Math.hypot(e.x-P.x,e.y-P.y)<85)e.stun=e.boss?1.2:2.8;P.inv=Math.max(P.inv,0.6);SHAKE=Math.max(SHAKE,3);sfx('puff')}
// where the music's beat is right now: 0 = on the beat
function beatInfo(){const s=AU.song;if(AU.ctx&&s&&s.bpm){const sd=60/s.bpm/4,t=AU.ctx.currentTime,cur=AU.step-(AU.nextT-t)/sd,ph=((cur/4)%1+1)%1;return{ph,per:sd*4}}
 const per=0.5,ph=(TIME/per)%1;return{ph,per}}
function pickPress(){const c=P.pick;if(!c||mode!=='play')return false;const b=beatInfo(),off=Math.min(b.ph,1-b.ph)*b.per;
 if(off<0.11){c.prog+=0.24;c.perf++;floatTxt(c.x,c.y-28,T('perfect'),'#7ff5d2');sfx('lock');c.flash=0.15}
 else{c.prog=Math.max(0,c.prog-0.06);c.miss++;floatTxt(c.x,c.y-28,T('miss'),'#a8a090');sfx('deny')}
 if(c.prog>=1)openChest(c);return true}
function placeChest(tier,dist,x,y){if(x===undefined){const a=Math.random()*Math.PI*2;x=P.x+Math.cos(a)*dist;y=P.y+Math.sin(a)*dist*0.75}
 CHESTS.push({x,y,tier,prog:0,perf:0,miss:0,flash:0,age:0})}
function openChest(c){c.open=1;const dbl=c.miss===0&&c.perf>=2?2:1,t=c.tier;
 const gold=rint(1,3)*t*dbl,chips=25*G.ante*t*dbl;gainGold(gold,c.x,c.y-20);G.chips+=chips;floatTxt(c.x,c.y-34,'+'+fmtN(chips)+' '+T('chips'),'#7aa8ff');
 const opts=['smoke','card','heal','disc'];if(t>=2||Math.random()<0.1)opts.push('joker','joker');
 const lines=[];for(let i=0;i<(t===3?2:1);i++){const o=pickR(opts);
  if(o==='smoke'){P.smoke++;lines.push(T('lootSmoke'))}
  else if(o==='heal'){P.hp=Math.min(P.st.hp,P.hp+3);lines.push(T('lootHeal'))}
  else if(o==='disc'){G.disc++;lines.push(T('lootDisc'))}
  else if(o==='joker'&&G.jokers.length<5){const own=new Set(G.jokers.map(j=>j.id)),pool=JOKERS.filter(j=>!own.has(j.id));if(pool.length){const j=pickR(pool);G.jokers.push({id:j.id});recalc();lines.push(L(j.n))}}
  else{const c2=mkCard(rint(2,14),rint(0,3),pickR(Object.keys(ENH)));G.deck.push(c2);G.draw.push(c2.id);lines.push(RANKS[c2.r]+SUITS[c2.s].s+' '+L(ENH[c2.e].n))}}
 banner((dbl>1?T('cleanJob')+' ':'')+T('chestOpen'),lines.join(' · '),2.2);sfx('chest');SHAKE=Math.max(SHAKE,2)}
function thiefTick(dt){
 if(P.dash>0){P.dash-=dt;near(P.x,P.y,20,e=>{if(!e.reaper&&!P.robbed.has(e)&&Math.hypot(e.x-P.x,e.y-P.y)<e.r+10)pickpocket(e)});if(Math.random()<0.6)FX.push({k:'ghost',x:P.x,y:P.y,life:0.22,dk:P.dk})}
 if(P.dashC<P.st.dashes){P.dashT+=dt;if(P.dashT>=2.2){P.dashT=0;P.dashC++}}else P.dashT=0;
 if(P.streak>0){P.streakT-=dt;if(P.streakT<=0)P.streak=Math.max(0,Math.floor(P.streak*0.5)-1),P.streakT=1.2}
 G.chestT-=dt;if(G.chestT<=0){G.chestT=rnd(18,26);if(CHESTS.filter(c=>c.tier===1).length<3)placeChest(1,rnd(150,230))}
 P.pick=null;let bd=24;for(const c of CHESTS){c.age+=dt;c.flash-=dt;const d=Math.hypot(c.x-P.x,c.y-P.y);if(d<bd){bd=d;P.pick=c}}
 if(P.pick){P.pick.prog+=dt/5;if(P.pick.prog>=1)openChest(P.pick)}
 CHESTS=CHESTS.filter(c=>!c.open)}

// ================= FORCE FIELD: a shockwave when you level up, and a short shield when play resumes
const FIELD_R=64;
function shockwave(){if(!P)return;for(const e of E){if(e.reaper)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1,R0=e.boss?80:120;
  if(d<R0){const k=R0-d;e.x+=dx/d*k;e.y+=dy/d*k;e.kx+=dx/d*90;e.ky+=dy/d*90;if(!e.boss)e.stun=Math.max(e.stun||0,0.6)}}
 EB=EB.filter(b=>Math.hypot(b.x-P.x,b.y-P.y)>140);FX.push({k:'wave',x:P.x,y:P.y-6,life:0.45,t0:0.45});sfx('blink')}
function resumeField(){P.field=2;P.inv=Math.max(P.inv,0.5);shockwave()}
