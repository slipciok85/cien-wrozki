// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= City: rhythm lockpicking, keys & vaults, wet footprints, the manhunt and the rooftop chase,
// cellars and upper floors, city events, animal companions, endless nights, faction endings, wanted posters with
// your face, a cloak that flutters, breakable windows and lamps, the living hideout and the records book
// ---------- rhythm lockpicking (optional: holding still opens every lock as before)
const sndOk=()=>AU.ctx&&AU.sfxOn;
function beatInfo(){const c=AU.ctx,sg=AU.song;if(c&&sg&&sg.bpm&&AU.musicOn!==false&&AU.nextT){const sd=60/sg.bpm/4,cur=AU.step-(AU.nextT-c.currentTime-0.02)/sd,ph=((cur/4)%1+1)%1;return{ph,per:sd*4}}const per=0.6,ph=((N.time/per)%1+1)%1;return{ph,per}}
const lockPins=c=>c.vault?4:c.pins||(G.wave>=9?3:G.wave>=5?2:1);
function nearLock(){if(PREF.noRhythm||!N)return null;const L=P.layer?P.layer.lv.chests:N.chests;for(const c of L)if(!c.open&&D(P.x,P.y,c.x,c.y)<30&&!(c.vault&&!N.hasKey))return c;return null}
function lockTap(){const c=nearLock();if(!c)return false;const b=beatInfo(),off=Math.min(b.ph,1-b.ph)*b.per,win=0.1+(G.ci===0?0.03:0)+(ic('oil')?0.02:0);c.pinsN=lockPins(c);c.pd=c.pd||0;
 if(off<win){c.pd++;c.prog=Math.min(0.999,c.prog+0.55/c.pinsN+0.1);c.flash=0.25;sndOk()&&tone(AU.sfx,'p25',[880,988,1175,1319][Math.min(3,c.pd-1)],sfxT(),0.06,0.16);parts(c.x,c.y-14,5,'#f8d878',40,0.3);if(c.pd>=c.pinsN)c.prog=1;REC.add('locks')}
 else{c.miss=1;c.flash=-0.25;makeNoise(c.x,c.y,170*(P.layer?0.35:1),'pick');sndOk()&&noiseHit(AU.sfx,sfxT(),0.09,0.3,{fq:1800,metal:1});txt(c.x,c.y-34,L2('Clank!','Brzdęk!'),'#f83800')}
 return true}
function lockOpened(c){if(c.pd>=lockPins(c)&&!c.miss){const m=0.08*lockPins(c);addMult(m,c.x,c.y-10);txt(c.x,c.y-46,L2('Perfect pick!','Idealne otwarcie!'),'#f8d878');REC.add('perfect')}}
function drawLock(c){if(PREF.noRhythm||c.open||D(P.x,P.y,c.x,c.y)>=30||(c.vault&&!N.hasKey))return;const b=beatInfo(),n=lockPins(c),x=E2(c.x),y=E2(c.y)-70;
 s.strokeStyle='rgba(0,0,0,.8)';s.lineWidth=4;s.beginPath();s.arc(x,y,12,0,TAU);s.stroke();const r=12+(1-b.ph)*26;s.strokeStyle=`rgba(248,216,120,${0.35+b.ph*0.6})`;s.lineWidth=2;s.beginPath();s.arc(x,y,r,0,TAU);s.stroke();
 s.strokeStyle=(c.flash||0)>0?'#58f898':(c.flash||0)<0?'#f83800':'#fcfcfc';s.lineWidth=3;s.beginPath();s.arc(x,y,12,0,TAU);s.stroke();
 for(let i=0;i<n;i++){FR('#000000',c.x-n*7+i*14-1,c.y-118,12,12);FR(i<(c.pd||0)?'#f8d878':'#3c3c48',c.x-n*7+i*14+1,c.y-116,8,8)}}
// ---------- keys and vaults
function vaultLocked(c){if(N.vaultTipT>0)return;N.vaultTipT=3;txt(c.x,c.y-40,L2('Iron-bound vault: the key is on a guard','Okuty skarbiec: klucz ma jeden ze strażników'),'#f8d878');SFX.deny()}
function vaultLoot(c){const w=G.wave;give(70+w*22,c.x,c.y,'#f8d878');spawnGemAt(c.x+10,c.y);dropGood(c.x,c.y);banner(L2('The vault is open!','Skarbiec otwarty!'),'#f8d878',2.5);REC.add('vaults');achv('vault')}
function spawnGemAt(x,y){N.loot.push({k:'gem',v:6+G.wave*2,x,y,t:0,vx:0,vy:0,r:4,hue:pick([NC.mint,NC.pink,NC.cyan,NC.gold]),ph:R()*4})}
function takeKey(g){if(!g.key)return;g.key=0;N.hasKey=1;SFX.lvl();banner(L2('You have the vault key!','Masz klucz do skarbca!'),'#f8d878',2.5)}
// ---------- cellars and upper floors
function layerSetup(){N.layers=[];if(G.wave<2||N.day||G.tut)return;const Bs=(N.buildings||[]).filter(B=>B.w>=150&&B.h>=110).sort(()=>R()-.5).slice(0,2);
 for(const B of Bs){const kind=R()<0.5?'cellar':'upper',st={x:B.x+28,y:B.y+B.h-30};if(ptBlocked(st.x,st.y,10))st.x=B.x+B.w-28;const lv={B,kind,stairs:st,chests:[],coins:[],rats:[],sleeper:null,made:false};N.layers.push(lv)}}
function layerMake(lv){lv.made=true;const B=lv.B,rp=()=>({x:rnd(B.x+30,B.x+B.w-30),y:rnd(B.y+34,B.y+B.h-30)});const n=lv.kind==='cellar'?2:1;
 for(let i=0;i<n;i++){const p=rp();lv.chests.push({x:p.x,y:p.y,prog:0,open:false,nT:0,openT:0,pins:lockPins({})+1})}
 for(let i=0;i<5;i++){const p=rp();lv.coins.push({x:p.x,y:p.y,v:2+G.wave})}
 if(lv.kind==='cellar')for(let i=0;i<3;i++){const p=rp();lv.rats.push({x:p.x,y:p.y,vx:rnd(-30,30),vy:rnd(-20,20),t:0})}
 else{const p=rp();lv.sleeper={x:p.x,y:p.y,purse:20+G.wave*6,picked:false}}}
function layerUpdate(dt){if(!N.layers)return;const L=P.layer;
 if(L){const B=L.lv.B;P.x=clamp(P.x,B.x+16,B.x+B.w-16);P.y=clamp(P.y,B.y+24,B.y+B.h-14);
  for(const c of L.lv.chests){if(c.open)continue;if(D(P.x,P.y,c.x,c.y)<30){c.prog+=dt*finMul()/2.4;c.nT-=dt;if(c.nT<=0){c.nT=0.55;SFX.lock()}if(c.prog>=1){c.open=true;lockOpened(c);give(30+G.wave*9,c.x,c.y,'#f8d878');if(R()<0.5)dropGood(c.x,c.y);N.st.chests++;SFX.chest&&SFX.chest()}}}
  for(const k of L.lv.coins)if(!k.got&&D(P.x,P.y,k.x,k.y)<22){k.got=1;give(k.v,k.x,k.y,'#ffd36b');SFX.coin&&SFX.coin()}
  for(const r of L.lv.rats){r.t+=dt;r.x+=r.vx*dt;r.y+=r.vy*dt;if(r.x<B.x+20||r.x>B.x+B.w-20)r.vx*=-1;if(r.y<B.y+30||r.y>B.y+B.h-16)r.vy*=-1;if(R()<dt*0.5){r.vx=rnd(-40,40);r.vy=rnd(-25,25)}}
  const st=L.lv.stairs;if(D(P.x,P.y,st.x,st.y)>26)L.armed=true;else if(L.armed){L.t=(L.t||0)+dt;if(L.t>0.45){P.layer=null;banner(L2('Back on the street','Z powrotem na ulicy'),'#ece6d8',1.4);SFX.dash()}}else L.t=0;return}
 for(const lv of N.layers){const st=lv.stairs;if(D(P.x,P.y,st.x,st.y)<16&&!P.inHide){lv.t=(lv.t||0)+dt;if(lv.t>0.5){lv.t=0;if(!lv.made)layerMake(lv);P.layer={lv,armed:false};banner(lv.kind==='cellar'?L2('The cellar','Piwnica'):L2('The upper floor','Piętro'),'#f8d878',1.6);SFX.dash();seeCodex('x_'+lv.kind)}}else lv.t=0}}
function layerHit(){const L=P.layer.lv;if(L.sleeper&&!L.sleeper.picked&&D(P.x,P.y,L.sleeper.x,L.sleeper.y)<34){L.sleeper.picked=true;give(L.sleeper.purse,L.sleeper.x,L.sleeper.y,'#ffd36b');N.st.picks++;G.tot.picks++;SFX.pick();if(R()<0.25){say(L.sleeper,L2('Mmh… who\'s there?','Mmm… kto tam?'),1.6);makeNoise(L.stairs.x,L.stairs.y,240,'shout')}return true}
 for(const r of L.rats)if(!r.dead&&D(P.x,P.y,r.x,r.y)<28){r.dead=1;parts(r.x,r.y,6,'#7c6c5c',40,0.4);return true}return lockTap()}
function drawStairs(){for(const lv of N.layers||[]){const st=lv.stairs;if(P.layer&&P.layer.lv!==lv)continue;const B=lv.B;if(!P.layer&&B.roofA>0.5)continue;
  for(let i=0;i<4;i++){FR('#1c140c',st.x-14,st.y-10+i*5,28,5);FR(lv.kind==='cellar'?'#5a5a62':'#8c6034',st.x-13+i*(lv.kind==='cellar'?2:0),st.y-10+i*5,26-i*(lv.kind==='cellar'?4:0),3)}
  if(D(P.x,P.y,st.x,st.y)<60){T2(lv.kind==='cellar'?(P.layer?L2('up','w górę'):L2('cellar','piwnica')):(P.layer?L2('down','w dół'):L2('upstairs','piętro')),st.x,st.y-20,'#f8d878')}}}
function T2(t,x,y,c){s.save();s.setTransform(1,0,0,1,0,0);T(t,(x-cam.x)/2|0,(y-cam.y)/2|0,c,{al:'center'});s.restore()}
function drawLayer(){const L=P.layer;if(!L)return;const B=L.lv.B,lv=L.lv,cel=lv.kind==='cellar';
 s.fillStyle='rgba(4,4,10,.94)';s.fillRect(cam.x-40,cam.y-40,VWW*2+80,VHH*2+80);
 FR('#000000',B.x-8,B.y-8,B.w+16,B.h+16);
 for(let y=B.y;y<B.y+B.h;y+=12)for(let x=B.x;x<B.x+B.w;x+=cel?16:30){const k=((x*7+y*13)>>4)%3;FR(cel?['#34343c','#2c2c34','#3a3a40'][k]:['#6a4a28','#5e4022','#704e2a'][k],x+((y/12)%2?(cel?8:15):0),y,cel?15:29,11)}
 if(cel){FR('#24242a',B.x,B.y,B.w,22);for(let x=B.x+6;x<B.x+B.w-30;x+=46){FR('#3c2410',x,B.y+2,36,18);for(let i=0;i<3;i++)for(let j=0;j<2;j++){FR('#1c0c08',x+3+i*11,B.y+4+j*8,8,6);FR('#7a1c2c',x+5+i*11,B.y+5+j*8,4,4)}}for(let i=0;i<14;i++){const x=B.x+((i*53)%(B.w-10)),y=B.y+24+((i*37)%(B.h-30));FR('#2c4a2c',x,y,4,2)}}
 else{FR('#3c2c1c',B.x,B.y,B.w,22);for(let x=B.x+20;x<B.x+B.w-30;x+=70){FR('#1c2c4a',x,B.y+4,22,14);FR('#a4c4fc',x+2,B.y+6,8,5);FR('#5a7aa8',x+12,B.y+6,8,5);FR('#5a7aa8',x+2,B.y+12,8,4)}FR('#7a1c2c',B.x+B.w/2-40,B.y+B.h/2-20,80,44);FR('#a83c3c',B.x+B.w/2-36,B.y+B.h/2-16,72,36)}
 drawStairs();
 for(const k of lv.coins)if(!k.got){FR('#000000',k.x-3,k.y-3,8,8);FR('#f8b800',k.x-2,k.y-2,6,6);FR('#fcfcfc',k.x-1,k.y-2,2,2)}
 for(const c of lv.chests){FR('#000000',c.x-14,c.y-18,28,20);FR(c.open?'#3c2410':'#8c5a28',c.x-12,c.y-16,24,16);FR('#c8a060',c.x-12,c.y-10,24,2);FR('#f8d878',c.x-2,c.y-12,4,5)}
 for(const r of lv.rats)if(!r.dead){const im=CRIT.rat&&CRIT.rat[Math.floor(r.t*8)%CRIT.rat.length];if(im)DI(im,r.x-im.width,r.y-im.height)}
 if(lv.sleeper){const z=lv.sleeper;FR('#000000',z.x-26,z.y-14,52,22);FR('#ece6d4',z.x-24,z.y-12,48,18);FR('#3c6c8c',z.x-12,z.y-12,36,18);FR('#e8b48c',z.x-22,z.y-10,10,8);if(!z.picked&&Math.floor(N.time*1.5)%2)T2('z',z.x-14,z.y-24,'#bcbcbc')}
 const img=heroImg(P.face,P.anim,P.moving,P.sneak);DI(img,P.x-img.width,P.y+6-48);
 s.globalCompositeOperation='lighter';s.globalAlpha=0.35;const g=glowSpr(48,'255,190,110');s.drawImage(g,E2(P.x)-150,E2(P.y)-160,300,300);s.globalAlpha=1;s.globalCompositeOperation='source-over';
 for(const c of lv.chests)drawLock(c)}
// ---------- the manhunt and the rooftop chase
function huntCheck(){if(N.hunt||N.hasHeart||N.huntDone||N.alv<3||N.day)return;N.hunt={t:30,ping:0};N.huntDone=1;banner(L2('Full alarm! Escape through a sewer, the rooftops or your hideout — 30 s','Pełny alarm! Uciekaj kanałem, dachami albo do kryjówki — 30 s'),'#ff5a4e',3.5);musPlay&&musPlay('chase')}
function huntUpdate(dt){const h=N.hunt;if(!h)return;if(P.inHide||P.layer){huntEnd(true);return}h.t-=dt;h.ping-=dt;
 if(h.ping<=0){h.ping=h.t>0?3:1;const gs=N.guards.filter(g=>g.ko<=0&&g.sleep<=0&&g.type!=='eye').sort((a,b)=>D(a.x,a.y,P.x,P.y)-D(b.x,b.y,P.x,P.y)).slice(0,h.t>0?4:8);for(const g of gs)hear(g,P.x+rnd(-50,50),P.y+rnd(-50,50),'hunt')}
 if(h.t<=0&&!h.over){h.over=1;banner(L2('The gates are shut. The whole watch is on you!','Bramy zamknięte. Cała straż ma cię na oku!'),'#ff5a4e',2.5);reinforce(1)}}
function huntEnd(ok){if(!N.hunt)return;N.hunt=null;if(ok){N.alarm=Math.min(N.alarm,60);checkAlarm&&0;for(const g of N.guards)if(g.state==='alert'){g.state='search';g.searchT=6;g.lastSeen={x:g.x+rnd(-80,80),y:g.y+rnd(-80,80)}}banner(L2('You slipped away!','Udało się zgubić pościg!'),'#7ff5d2',2.2);REC.add('escapes');achv('escape')}}
function cityPassed(ps){if(N.hunt)huntEnd(true)}
function roofChaseStart(ps,o){if(ps.rope||N.rc||N.day)return false;const chased=N.hunt||N.guards.some(g=>g.state==='alert'&&g.ko<=0&&D(g.x,g.y,P.x,P.y)<380);if(!chased)return false;
 const segs=[];let x=0;for(let i=0;i<9;i++){const w=rnd(150,260),h=rnd(34,60);segs.push({x0:x,x1:x+w,h,ch:R()<0.6?rnd(20,w-30):-1,c:pick(['#7a2c1c','#5a3a2a','#4a4a5a','#6a3a1c'])});x+=w+(i<8?rnd(40,70):0)}
 N.rc={ps,o,t:0,x:20,y:0,vy:0,ground:true,segs,end:x,pur:-70,fails:0,done:0,dust:[]};P.inHide=false;banner(L2('Rooftop chase! Jump the gaps (Space / A / tap)','Pogoń po dachach! Skacz nad przerwami (Spacja / A / dotknij)'),'#f8d878',2.2);musPlay&&musPlay('chase');return true}
function rcJump(){const r=N.rc;if(!r||!r.ground||r.done)return;r.vy=-230;r.ground=false;SFX.dash()}
function rcUpdate(dt){const r=N.rc;if(!r)return;r.t+=dt;const sp=r.done?0:165;r.x+=sp*dt;r.pur+=(sp*(r.t<1.2?0.9:1.04))*dt;
 const seg=r.segs.find(q=>r.x>=q.x0-2&&r.x<=q.x1+2);const top=seg?-seg.h:999;
 if(!r.ground){r.vy+=620*dt;r.y+=r.vy*dt;if(seg&&r.y>=top&&r.vy>0&&r.y-top<14){r.y=top;r.ground=true;r.dust.push({x:r.x,t:0})}}
 else{if(!seg){r.ground=false}else r.y=top;if(seg&&seg.ch>0&&Math.abs(r.x-(seg.x0+seg.ch))<6&&r.y===top){r.vy=-150;r.ground=false}}
 for(const d of r.dust)d.t+=dt;r.dust=r.dust.filter(d=>d.t<0.4);
 if(r.y>60&&!r.done){r.done=1;r.fail=1;rcFinish(false);return}
 if(r.pur>r.x-8&&!r.done){r.done=1;r.fail=1;rcFinish(false);return}
 if(r.x>=r.end-10&&!r.done){r.done=1;rcFinish(true)}
 P.x=r.ps.a.x;P.y=r.ps.a.y}
function rcFinish(ok){const r=N.rc,o=r.o;N.rc=null;P.x=o.x;P.y=o.y+14;cam.fx=P.x;cam.fy=P.y;r.ps.prog=-1.2;
 if(ok){huntEnd(true);if(!N.hunt){N.alarm=Math.min(N.alarm,50)}REC.add('roofs');achv('roofs');banner(L2('You lost them across the rooftops!','Zgubiłeś ich na dachach!'),'#7ff5d2',2.2)}
 else{G.hp-=1;N.shake=6;SFX.hurt&&SFX.hurt();banner(L2('You fell into an alley!','Spadłeś w zaułek!'),'#ff5a4e',2);makeNoise(P.x,P.y,320,'shout');if(G.hp<=0)gameOver(false,L2('You fell from the rooftops.','Spadłeś z dachów.'))}
 musPlay&&musPlay('night')}
let RCSKY=null;
function drawRoofChase(){const r=N.rc;if(!r)return;s.save();s.setTransform(1,0,0,1,0,0);const w=VWW,h=VHH;
 if(!RCSKY||RCSKY.width!==w||RCSKY.height!==h){RCSKY=mkC(w,h);const x=RCSKY.getContext('2d'),g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0c0c28');g.addColorStop(1,'#2c2448');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<90;i++){x.fillStyle=R()<0.3?'#fcfcfc':'#a4a4c8';x.fillRect(R()*w|0,R()*h*0.6|0,1,1)}x.fillStyle='#ece6d4';x.beginPath();x.arc(w*0.8,h*0.2,10,0,TAU);x.fill()}
 s.drawImage(RCSKY,0,0);const cx=r.x-w*0.35,base=h*0.72;
 s.fillStyle='#14102a';for(let i=0;i<30;i++){const X=((i*97-cx*0.25)%(w+120)+w+120)%(w+120)-60,H=30+((i*37)%50);s.fillRect(X|0,(base-H)|0,40,H+80);if(i%3===0)s.fillRect((X+16)|0,(base-H-14)|0,6,14)}
 s.fillStyle='#1c1838';for(let i=0;i<22;i++){const X=((i*131-cx*0.5)%(w+160)+w+160)%(w+160)-80,H=20+((i*53)%40);s.fillRect(X|0,(base-H+10)|0,56,H+60);s.fillStyle='#f8d878';if(i%2)s.fillRect((X+10)|0,(base-H+20)|0,3,4);s.fillStyle='#1c1838'}
 for(const q of r.segs){const X0=(q.x0-cx)|0,X1=(q.x1-cx)|0;if(X1<-10||X0>w+10)continue;const Y=(base-q.h)|0;s.fillStyle='#000';s.fillRect(X0-1,Y-1,X1-X0+2,h-Y+1);s.fillStyle=q.c;s.fillRect(X0,Y,X1-X0,h-Y);s.fillStyle='rgba(0,0,0,.28)';for(let yy=Y+3;yy<h;yy+=4)for(let xx=X0+((yy>>2)%2)*3;xx<X1;xx+=6)s.fillRect(xx,yy,5,1);s.fillStyle='rgba(255,255,255,.15)';s.fillRect(X0,Y,X1-X0,1);
  if(q.ch>0){const cX=(q.x0+q.ch-cx)|0;s.fillStyle='#000';s.fillRect(cX-4,Y-12,9,12);s.fillStyle='#6a3a2a';s.fillRect(cX-3,Y-11,7,11);s.fillStyle='#8c8c8c';s.fillRect(cX-1,Y-15-((r.t*10)%4),2,2)}}
 const set=heroSprites(G.ci,G.ch.c),fr=r.ground?[1,0,3,0][Math.floor(r.t*10)%4]:1,img=(set.r||set.d)[fr]||(set.r||set.d)[0],px=(r.x-cx-img.width/2)|0,py=(base+r.y-img.height+3)|0;s.drawImage(img,px,py);
 for(const d of r.dust){s.fillStyle=`rgba(200,200,200,${0.5-d.t})`;s.fillRect((d.x-cx-6)|0,(base+r.y)|0,12*(d.t+0.3),2)}
 if(!r.gsk)r.gsk=(N.guards.find(g=>g.type==='guard')||{}).skin;const gs=SPR[r.gsk]||null;const gfr=gs&&(gs.r||gs.d);if(gfr){const gi=gfr[[1,0,3,0][Math.floor(r.t*11)%4]]||gfr[0],gx=(r.pur-cx-gi.width/2)|0,seg=r.segs.find(q=>r.pur>=q.x0&&r.pur<=q.x1);const gy=(base-(seg?seg.h:40)-gi.height+3)|0;s.drawImage(gi,gx,gy)}
 const left=Math.max(0,(r.end-r.x)/165);T(L2('Jump','Skok')+` [${keyName('dash')}]  ·  ${left.toFixed(1)}s`,w/2,16,'#f8d878',{al:'center'});s.restore()}
// ---------- wet footprints
function tracksUpdate(dt){if(!P||P.inHide||P.layer)return;const pd=typeof puddleAt==='function'&&puddleAt(P.x,P.y);if(pd&&!pd.ice)P.wet=5;if(N.season===0&&N.weather==='rain'&&N.ti===0)P.wet=Math.max(P.wet||0,1);
 if(P.wet>0){P.wet-=dt;if(P.moving&&N.weather!=='snow'){N.printT=(N.printT||0)-dt;if(N.printT<=0){N.printT=P.sneak?0.5:0.3;N.prints.push({x:P.x+Math.round(Math.sin(N.time*20))*3,y:P.y+4,t:N.time,a:P.face,wet:1});if(N.prints.length>80)N.prints.shift()}}}}
// ---------- city events
const CITYEV={curfew:{n:['Curfew','Godzina policyjna'],d:['Two extra patrols walk the streets tonight.','Dziś ulicami chodzą dwa dodatkowe patrole.']},
 festival:{n:['Festival of Lanterns','Święto Lampionów'],d:['A crowd fills the squares at night and lanterns hang everywhere: easy to blend in, hard to stay in the dark.','Tłum wypełnia nocą place, wszędzie wiszą lampiony: łatwo się wtopić, trudno o ciemność.']},
 plague:{n:['Plague night','Noc zarazy'],d:['Two guards fewer, but braziers burn on every corner and rats are everywhere.','O dwóch strażników mniej, ale na każdym rogu płoną kosze z ogniem, a wszędzie roi się od szczurów.']},
 hanging:{n:['Public hanging','Publiczna egzekucja'],d:['For the first 40 seconds half of the watch gathers at the gallows.','Przez pierwsze 40 sekund połowa straży zbiera się pod szubienicą.']}};
const cityEv=()=>G&&G.plan&&G.plan.w===G.wave?G.plan.ev:null;
function rollCityEv(nw,d){if(nw<2||nw>=12&&!G.endless||d==='market'||G.tut)return null;return withSeed('e'+nw,()=>R()<0.35?pick(Object.keys(CITYEV)):null)}
function cityGuards(L){const e=cityEv();if(e==='curfew')L.push('guard','guard');if(e==='plague'){for(let i=0;i<2;i++){const k=L.indexOf('guard');if(k>=0&&L.filter(t=>t==='guard').length>1)L.splice(k,1)}}
 if(G.endless&&G.wave>12){const n=Math.min(8,Math.floor((G.wave-12)/2)+1);for(let i=0;i<n;i++)L.push(i%3===2?'dog':'guard');if(G.wave%3===0)L.push('captain')}return L}
function cityEvNight(){const e=cityEv();if(!e)return;N.event=e;
 if(e==='festival'){N.hubs=[];for(let i=0;i<4;i++){const p=randomFreePoint(null);if(p&&D(p.x,p.y,N.hide.x+55,N.hide.y+55)>220)N.hubs.push(p)}N.crowd=[];for(let i=0;i<18&&N.hubs.length;i++){const hub=N.hubs[i%N.hubs.length],p=randomFreePoint(hub,90);N.crowd.push({hub,x:p.x,y:p.y,face:R()*TAU,anim:0,moving:false,path:null,wait:rnd(0,3),sk:i%8,purse:Math.round(5+G.wave*2),picked:false,shout:0,flash:0})}
  for(const h of N.hubs)for(let i=0;i<2;i++){const p=randomFreePoint(h,80);N.torches.push({x:Math.round(p.x),y:Math.round(p.y),rad:rnd(150,190),out:0,ph:R()*10,wall:false,lantern:1})}N.fireT=2}
 if(e==='plague'){for(let i=0;i<6;i++){const p=randomFreePoint(null);N.torches.push({x:Math.round(p.x),y:Math.round(p.y),rad:rnd(170,220),out:0,ph:R()*10,wall:false})}}
 if(e==='hanging'){const p=randomFreePoint(null);N.gallows=p;const gs=N.guards.filter(g=>g.type==='guard'||g.type==='lamp');for(let i=0;i<gs.length;i+=2){gs[i].toGallows=1}}}
function cityEvUpdate(dt){if(N.event==='festival'){if(N.crowd)updMarket(dt);N.fireT-=dt;if(N.fireT<=0){N.fireT=rnd(1.5,3.5);const h=pick(N.hubs||[{x:P.x,y:P.y}]),x=h.x+rnd(-120,120),y=h.y-rnd(140,220),c=pick(['#f83800','#f8b800','#3cbcfc','#f878f8','#58f898']);for(let i=0;i<22;i++){const a=i/22*TAU;N.parts.push({x,y,vx:Math.cos(a)*rnd(60,90),vy:Math.sin(a)*rnd(60,90),t:0,T:1.1,c,s:2,g:40})}sndOk()&&N.time>2&&D(x,y,P.x,P.y)<500&&noiseHit(AU.sfx,sfxT(),0.15,0.12,{ft:'lowpass',fq:600})}}
 if(N.event==='hanging'&&N.gallows){const gp=N.gallows;for(const g of N.guards){if(!g.toGallows||g.ko>0||g.sleep>0)continue;if(N.time>40||g.state!=='patrol'){g.toGallows=0;g.path=null;continue}if(D(g.x,g.y,gp.x,gp.y)>70){if(!g.path||!g.path.length)g.path=findPath(g.x,g.y,gp.x+rnd(-40,40),gp.y+rnd(20,50))}else{g.path=null;g.dir=Math.atan2(gp.y-g.y,gp.x-g.x)}}}}
function drawGallows(){const p=N.gallows;if(!p)return;FR('#000000',p.x-24,p.y-70,50,74);FR('#5a3818',p.x-22,p.y-68,6,70);FR('#5a3818',p.x-22,p.y-68,46,6);FR('#5a3818',p.x+16,p.y-68,4,6);FR('#c8a060',p.x+17,p.y-62,2,18);FR('#8c6034',p.x-30,p.y,62,8)}
// ---------- animal companions
const PETS={raven:{n:['Raven','Kruk'],d:['Circles above you and marks guards hidden behind walls every 10 seconds.','Krąży nad tobą i co 10 sekund oznacza strażników ukrytych za ścianami.'],c:w=>40+w*6},
 cat:{n:['Alley cat','Kot zaułkowy'],d:['Walks at your heel. When a hound comes for you, the cat bolts and the hound chases it instead.','Chodzi przy nodze. Gdy pies rusza na ciebie, kot ucieka, a pies goni jego.'],c:w=>36+w*6}};
function petUpdate(dt){const k=G.pet;if(!k||!P)return;let p=N.pet;if(!p){p=N.pet={x:P.x-20,y:P.y,t:0,cd:4,mark:0,run:0}}p.t+=dt;p.cd-=dt;
 if(k==='raven'){const a=p.t*1.4;p.x=lerp(p.x,P.x+Math.cos(a)*40,dt*3);p.y=lerp(p.y,P.y-30+Math.sin(a)*16,dt*3);if(p.cd<=0){p.cd=10;let n=0;for(const g of N.guards){if(g.ko>0||D(g.x,g.y,P.x,P.y)>420)continue;if(!los(P.x,P.y,g.x,g.y)){g.marked=4;n++}}if(n){SFX.blink();say(p,L2('Kraa!','Kraa!'),1)}}for(const g of N.guards)if(g.marked>0)g.marked-=dt}
 else{if(p.run>0){p.run-=dt;const d=p.dog;if(d&&p.tgt){const dd=D(p.x,p.y,p.tgt.x,p.tgt.y);if(dd>6){p.x+=(p.tgt.x-p.x)/dd*150*dt;p.y+=(p.tgt.y-p.y)/dd*150*dt}}if(p.run<=0){p.dog=null}}
  else{const dd=D(p.x,p.y,P.x,P.y);if(dd>34){p.x+=(P.x-p.x)/dd*Math.min(dd-28,P.moving?150:80)*dt*1.8;p.y+=(P.y-p.y)/dd*Math.min(dd-28,P.moving?150:80)*dt*1.8}
   if(p.cd<=0){const dog=N.guards.find(g=>g.type==='dog'&&g.ko<=0&&g.sleep<=0&&!g.chase&&D(g.x,g.y,P.x,P.y)<170&&g.state!=='patrol');if(dog){p.cd=25;p.run=6;p.dog=dog;const t=randomFreePoint(p,320);p.tgt=t;const fake={k:'cat',x:p.x,y:p.y,tx:p.x,ty:p.y,wait:9,vx:0,anim:0,r:5,sit:0,follow:0,sayT:99,hide:1};N.crit.push(fake);p.fake=fake;dog.chase={c:fake,t:6};dog.state='patrol';say(dog,L2('WOOF! A cat!','HAU! Kot!'),1.5);say(p,L2('Mrrrau!','Mrrrau!'),1);REC.add('catSaves')}}}
  if(p.fake){p.fake.x=p.x;p.fake.y=p.y;if(p.run<=0){N.crit=N.crit.filter(c=>c!==p.fake);p.fake=null}}}}
function drawPet(L){const p=N.pet;if(!p||!G.pet)return;L.push({y:G.pet==='raven'?p.y+40:p.y,f:()=>{const fr=G.pet==='raven'?CRIT.crow:CRIT.cat,im=fr&&fr[Math.floor(p.t*(G.pet==='raven'?8:(p.run>0?10:3)))%fr.length];if(G.pet==='raven'){FR('rgba(0,0,0,.25)',p.x-5,p.y+38,10,3)}if(im)DI(im,p.x-im.width,p.y-im.height*2)}})}
function drawMarks(){for(const g of N.guards){if(!(g.marked>0))continue;const a=Math.min(1,g.marked);s.globalAlpha=a*0.8;s.strokeStyle='#f83800';s.lineWidth=2;s.strokeRect(E2(g.x)-12,E2(g.y)-56,24,58);FR('#f83800',g.x-2,g.y-66,4,4);s.globalAlpha=1}}
// ---------- endless nights
function endlessTheme(w){return w<=12?null:((w-13)>>1)%3}
function startEndless(){G.endless=1;G.endlessFrom=G.wave;mode='between';G.hp=maxHp();N&&(N.hasHeart=false);musPlay('shop');showShop()}
// ---------- faction endings
const ENDINGS={
 hand:{n:['The Hollow Hand','Pusta Dłoń'],t:[['The Fence weighs the Heart of Dawn in his palm and laughs. By spring the Hollow Hand owns every lantern in Ashvale, and the sun rises over a city that pays its thieves on time.','Paser waży Serce Świtu w dłoni i się śmieje. Do wiosny Pusta Dłoń posiada każdą latarnię w Ashvale, a słońce wschodzi nad miastem, które płaci złodziejom w terminie.'],['You get a cut, a warm bed and a guild seal. You only wanted to survive. You did better than that, and you hate how much you like it.','Dostajesz działkę, ciepłe łóżko i pieczęć gildii. Chciałeś tylko przetrwać. Udało ci się więcej i nie znosisz tego, jak bardzo ci się to podoba.']],p:'fence'},
 knives:{n:['The Velvet Knives','Aksamitne Noże'],t:[['The masked Knife takes the Heart without a word. Three days later the Regent is gone, and the Velvet Knives sit in his chair.','Zamaskowany Nóż bierze Serce bez słowa. Trzy dni później Regenta już nie ma, a na jego krześle zasiadają Aksamitne Noże.'],['The sun is back, but the streets learn a new fear. Somewhere in the dark, someone remembers who opened the door.','Słońce wróciło, ale ulice uczą się nowego strachu. Gdzieś w ciemności ktoś pamięta, kto otworzył drzwi.']],p:'mask'},
 sump:{n:['Court of the Sumpways','Dwór Kanałów'],t:[['The Beggar King lifts the Heart above the sewers and the light pours down the drains. For one morning, the poorest of Ashvale see the sun first.','Król Żebraków unosi Serce nad kanałami, a światło spływa do ścieków. Przez jeden poranek najbiedniejsi z Ashvale pierwsi widzą słońce.'],['Nobody thanks you. But the bread is cheaper, and children in the Rotwater Slums draw a small thief with a lantern on the walls.','Nikt ci nie dziękuje. Ale chleb tanieje, a dzieci w Zgniłowodziu rysują na murach małego złodzieja z latarnią.']],p:'beggar'},
 wardens:{n:['The Grey Wardens','Szarzy Strażnicy'],t:[['The Grey Wardens march on the cathedral at dawn. The Order falls without a single death, because you spared their men every night.','Szarzy Strażnicy o świcie maszerują na katedrę. Zakon upada bez jednej ofiary, bo co noc oszczędzałeś ich ludzi.'],['The Lantern Law is burned in the square. The captain shakes your hand and asks you, very politely, to leave his city by noon.','Prawo Latarni płonie na placu. Kapitan ściska ci dłoń i bardzo uprzejmie prosi, byś do południa opuścił jego miasto.']],p:'warden'},
 lone:{n:['The Lone Thief','Samotny złodziej'],t:[['You trust no one with the Heart. You climb the cathedral spire and set it free yourself, and the sun rises over Ashvale for the first time in thirty winters.','Nikomu nie powierzasz Serca. Wspinasz się na iglicę katedry i sam je uwalniasz, a słońce wschodzi nad Ashvale pierwszy raz od trzydziestu zim.'],['Every faction wants your head now. You smile, pull up your hood and walk into the crowd. A thief who only wanted to survive.','Każda frakcja chce teraz twojej głowy. Uśmiechasz się, naciągasz kaptur i znikasz w tłumie. Złodziej, który chciał tylko przetrwać.']],p:'thief'}};
function endingKey(){const r=G.rep||{};let best='lone',bv=1;for(const f in r)if(r[f]>bv){bv=r[f];best=f}return best}
function playEnding(cb){const k=endingKey();G.ending=k;const E=ENDINGS[k];CUTS['end_'+k]={w:-1,pan:E.t.map((t,i)=>({sc:2,p:i?'thief':E.p,t}))};mode='between';CUT={id:'end_'+k,i:0,cb};showCutPanel()}
// ---------- wanted posters with your face
let POSTC={};
function posterImg(lvl){const key=G.ci+'|'+lvl;if(POSTC[key])return POSTC[key];const c=mkC(16,21),x=c.getContext('2d'),F=(col,X,Y,W2,H2)=>{x.fillStyle=col;x.fillRect(X,Y,W2,H2)};
 F('#000000',0,0,16,21);F('#e8d8b0',1,1,14,19);F('#d4c098',1,17,14,3);F('#3c2c1c',3,2,10,1);
 const hs=heroSprites(G.ci,G.ch.c).d[0],hw=Math.min(10,hs.width);x.drawImage(hs,Math.max(0,(hs.width-hw)>>1),2,hw,10,3,4,hw,10);
 const id=x.getImageData(3,4,10,10),d=id.data;for(let i=0;i<d.length;i+=4){if(d[i+3]<10){d[i]=232;d[i+1]=216;d[i+2]=176;d[i+3]=255;continue}const l=(d[i]*0.3+d[i+1]*0.59+d[i+2]*0.11);if(lvl<=2){const v=l>90?200:l>45?120:60;d[i]=v;d[i+1]=v*0.85;d[i+2]=v*0.65;if(((i/4)%3)===0&&lvl===1){d[i]=232;d[i+1]=216;d[i+2]=176}}else if(lvl<=4){d[i]=(d[i]+l)/2;d[i+1]=(d[i+1]+l)/2*0.9;d[i+2]=(d[i+2]+l)/2*0.75}}x.putImageData(id,3,4);
 F('#a81000',2,15,12,1);for(let i=0;i<Math.min(5,lvl);i++)F('#ac7c00',3+i*2,18,1,1);c.lvl=lvl;POSTC[key]=c;return c}
function drawPosters(){const lv=Math.max(1,Math.min(6,G.wanted||0));const im=posterImg(lv);for(const p of N.posters||[]){const sw=Math.sin(N.time*1.3+p.ph)*0.5;DI(im,p.x-im.width+sw,p.y-34)}}
// ---------- the fluttering cloak
function capeUpdate(dt){if(!P)return;const C=P.cape||(P.cape={p:[0,1,2,3,4].map(()=>({x:P.x,y:P.y-26,ox:P.x,oy:P.y-26}))});const ax=P.x-Math.cos(P.face)*3,ay=P.y-27;C.p[0].x=ax;C.p[0].y=ay;const wind=(N.windX||0)*0.3+(N.weather==='wind'?40:0);
 for(let i=1;i<C.p.length;i++){const q=C.p[i],vx=(q.x-q.ox)*0.86,vy=(q.y-q.oy)*0.86;q.ox=q.x;q.oy=q.y;q.x+=vx+(wind-Math.cos(P.face)*30)*dt*dt*60;q.y+=vy+260*dt*dt*3+Math.sin(N.time*8+i)*dt*4}
 for(let k=0;k<3;k++)for(let i=1;i<C.p.length;i++){const a=C.p[i-1],b=C.p[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,L=4.5,f=(d-L)/d;b.x-=dx*f;b.y-=dy*f}}
function drawCape(L){if(!P||!P.cape||P.inHide||P.disg||P.layer||PREF.low)return;const front=Math.sin(P.face)<-0.3;L.push({y:P.y+(front?0.2:-0.2),f:()=>{const C=P.cape.p,col=shadeHex(G.ch.c,-0.35),dk=shadeHex(G.ch.c,-0.6);for(let i=0;i<C.length-1;i++){const a=C[i],w=Math.max(2,7-i);FR(dk,a.x-w/2-1,a.y-1,w+2,6);FR(col,a.x-w/2,a.y,w,5)}}})}
// ---------- breakable windows and lamps
function windowsSetup(){N.windows=[];if(N.day)return;for(const B of N.buildings||[]){for(let x=B.x+30;x<B.x+B.w-30;x+=rnd(60,90))if(R()<0.6)N.windows.push({x,y:B.y+B.h-2,broken:false,lit:R()<0.4})}}
function smashNear(){for(const w of N.windows||[]){if(w.broken||D(P.x,P.y,w.x,w.y+6)>28)continue;w.broken=true;for(let i=0;i<14;i++)N.parts.push({x:w.x+rnd(-5,5),y:w.y-18,vx:rnd(-50,50),vy:rnd(-60,10),t:0,T:rnd(0.4,0.8),c:pick(['#a4e4fc','#fcfcfc','#5a7aa8']),s:1,g:220});makeNoise(w.x,w.y,280*(N.weather==='rain'?0.8:1),'decoy');sndOk()&&noiseHit(AU.sfx,sfxT(),0.25,0.35,{fq:6000,metal:1});REC.add('windows');return true}
 for(const t of N.torches){if(t.wall||t.out!==0||D(P.x,P.y,t.x,t.y+8)>26)continue;t.out=9999;t.fallen=1;N.st.torches++;for(let i=0;i<12;i++)N.parts.push({x:t.x,y:t.y-10,vx:rnd(-60,60),vy:rnd(-80,-10),t:0,T:0.6,c:pick(['#f8b800','#f83800','#fcfcfc']),s:1,g:240});makeNoise(t.x,t.y,180,'decoy');sndOk()&&noiseHit(AU.sfx,sfxT(),0.18,0.3,{fq:1200,metal:1});txt(t.x,t.y-30,L2('Knocked over','Przewrócona'),'#f8b800');return true}return false}
function drawWindows(){for(const w of N.windows||[]){const B=null;FR('#000000',w.x-7,w.y-26,14,14);if(w.broken){FR('#14141c',w.x-6,w.y-25,12,12);FR('#a4e4fc',w.x-6,w.y-25,3,4);FR('#a4e4fc',w.x+3,w.y-16,3,3)}else{FR(w.lit?'#f8b850':'#2c3c5c',w.x-6,w.y-25,12,12);FR(w.lit?'#fcd890':'#5a7aa8',w.x-5,w.y-24,4,4);FR('#3c2410',w.x-1,w.y-25,2,12);FR('#3c2410',w.x-6,w.y-20,12,2)}}
 for(const t of N.torches)if(t.fallen){FR('#000000',t.x-10,t.y-2,22,6);FR('#5a3818',t.x-9,t.y-1,20,4)}}
// ---------- the living hideout behind the shop
let HAV=null;
function hideAnimHtml(){setTimeout(hideAnimStart,0);return `<canvas id="hidecv" class="pix" width="256" height="64" style="width:100%;max-width:512px;height:auto;display:block;margin:0 auto 10px;border:2px solid #000"></canvas>`}
function hideAnimStart(){const cv=document.getElementById('hidecv');if(!cv)return;const x=cv.getContext('2d');x.imageSmoothingEnabled=false;const bg=new Image();bg.src=paintHideout();let t0=performance.now();
 const hs=heroSprites(G.ci,G.ch.c),kid=G.ally==='kid'?npcSet('kid'):null,cit=G.ally==='pick'?citSet(3):G.ally==='runner'?citSet(5):null;
 const loop=now=>{if(!cv.isConnected)return;requestAnimationFrame(loop);const t=(now-t0)/1000;if((now|0)%2&&0)return;x.fillStyle='#000';x.fillRect(0,0,256,64);if(bg.complete)x.drawImage(bg,0,-30);
  const fl=0.5+0.5*Math.sin(t*9)*Math.sin(t*3.1);x.fillStyle=`rgba(248,184,0,${0.06+fl*0.05})`;x.fillRect(0,0,256,64);
  const px=80+Math.sin(t*0.5)*60,dir=Math.cos(t*0.5)>0?'r':'l',fr=[1,0,3,0][Math.floor(t*6)%4];const set2=hs[dir]||hs.r,hi=set2&&set2[fr];if(hi){if(!hs[dir]&&dir==='l'){x.save();x.translate((px|0)+hi.width,0);x.scale(-1,1);x.drawImage(hi,0,64-hi.height-2);x.restore()}else x.drawImage(hi,px|0,64-hi.height-2)}
  if(kid&&kid.d&&kid.d[0]){const k=kid.d[0];x.drawImage(k,20,64-k.height-10-(Math.floor(t*2)%2))}
  if(cit&&cit.d){const c=cit.d[0];x.drawImage(c,200,64-c.height-2);if(Math.floor(t*3)%2){x.fillStyle='#f8b800';x.fillRect(206,40,2,2)}}
  if(G.pet==='cat'&&CRIT.cat){const c=CRIT.cat[Math.floor(t*2)%CRIT.cat.length];x.drawImage(c,150,56)}
  if(G.pet==='raven'&&CRIT.crow){const c=CRIT.crow[Math.floor(t*4)%CRIT.crow.length];x.drawImage(c,236,14+Math.sin(t*2)*2)}};requestAnimationFrame(loop)}
// ---------- the records book
const REC={add(k,n=1){META.stats=META.stats||{};const S=META.stats;S[k]=(S[k]||0)+n}};
function recRun(win){if(!G||G.tut)return;const S=META.stats=META.stats||{};if(G.recDone){if(G.endless){S.endlessBest=Math.max(S.endlessBest||0,G.wave);LS.set('hf-meta',META)}return}G.recDone=1;S.runs=(S.runs||0)+1;if(win)S.wins=(S.wins||0)+1;S.gold=(S.gold||0)+Math.round(G.tot.gold||0);S.kos=(S.kos||0)+(G.tot.kos||0);S.picks=(S.picks||0)+(G.tot.picks||0);S.spotted=(S.spotted||0)+(G.tot.spotted||0);
 S.chars=S.chars||{};S.chars[G.ci]=(S.chars[G.ci]||0)+1;S.bestMult=Math.max(S.bestMult||1,G.maxMult||1);S.bestNight=Math.max(S.bestNight||0,G.wave);if(win&&G.rt&&(!S.fastWin||G.rt<S.fastWin))S.fastWin=Math.round(G.rt);
 if(G.endless)S.endlessBest=Math.max(S.endlessBest||0,G.wave);if(G.ending){S.endings=S.endings||{};S.endings[G.ending]=1}LS.set('hf-meta',META)}
function showRecords(){const S=META.stats||{},fav=Object.entries(S.chars||{}).sort((a,b)=>b[1]-a[1])[0],fmt=t=>t?`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`:'—';
 const rows=[[L2('Runs','Runy'),S.runs||0],[L2('Victories','Zwycięstwa'),S.wins||0],[L2('Nights survived','Przetrwane noce'),S.nights||0],[L2('Gold stolen','Skradzione złoto'),(S.gold||0)+'g'],[L2('Pockets picked','Okradzione kieszenie'),S.picks||0],[L2('Guards knocked out','Ogłuszeni strażnicy'),S.kos||0],[L2('Times spotted','Razy zauważony'),S.spotted||0],
  [L2('Highest multiplier','Najwyższy mnożnik'),'x'+(+(S.bestMult||1)).toFixed(2)],[L2('Furthest night','Najdalsza noc'),S.bestNight||0],[L2('Fastest victory','Najszybsze zwycięstwo'),fmt(S.fastWin)],[L2('Endless: best night','Bez końca: najlepsza noc'),S.endlessBest||'—'],
  [L2('Vaults cracked','Otwarte skarbce'),S.vaults||0],[L2('Perfect locks','Idealne zamki'),S.perfect||0],[L2('Escapes from a full alarm','Ucieczki z pełnego alarmu'),S.escapes||0],[L2('Rooftop chases won','Wygrane pogonie po dachach'),S.roofs||0],[L2('Windows smashed','Wybite okna'),S.windows||0],
  [L2('Favourite thief','Ulubiony złodziej'),fav?`${CHARS[fav[0]].n} (${fav[1]})`:'—'],[L2('Endings seen','Poznane zakończenia'),`${Object.keys(S.endings||{}).length} / 5`]];
 const ends=Object.keys(ENDINGS).map(k=>`<span class="tg" style="margin-right:10px">${(S.endings||{})[k]?'◆ '+LL(ENDINGS[k].n):'◇ ???'}</span>`).join('');
 show(`<div class="pn"><h2>${L2('Records','Rekordy')}</h2><table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><p style="margin-top:10px">${ends}</p><div class="row" style="margin-top:12px"><button class="btn pri" data-a="menu">${L2('Back','Wróć')}</button></div></div>`)}
// ---------- the shop: companions
function cityShopHtml(){const w=G.wave;const pets=Object.keys(PETS).map(k=>{const p=PETS[k],c=PETS[k].c(w),own=G.pet===k;return `<div class="recipe"><b>${LL(p.n)}${own?' ✓':''}</b><p>${LL(p.d)}</p><button class="btn sm ${own?'on':'pri'}" data-a="petbuy" data-v2="${k}" ${own||G.bank<c?'disabled':''}>${own?L2('With you','Z tobą'):c+'g'}</button></div>`}).join('');
 return `<div class="box" style="margin-top:12px"><h4>${L2('Animal companions','Zwierzęcy towarzysze')}</h4><p class="tg">${L2('One companion at a time; a new one replaces the old.','Jeden towarzysz naraz; nowy zastępuje poprzedniego.')}</p><div class="recipes">${pets}</div></div>`}
// ---------- hooks
function cityNight(){N.hunt=null;N.huntDone=0;N.rc=null;N.hasKey=0;N.vaultTipT=0;N.pet=null;N.gallows=null;N.event=null;P.layer=null;P.wet=0;P.cape=null;
 if(G.wave>=2&&!N.day&&!G.tut&&N.buildings&&N.buildings.length){const B=pick(N.buildings);let v=null;for(let k=0;k<20;k++){const x=rnd(B.x+30,B.x+B.w-30),y=rnd(B.y+40,B.y+B.h-24);if(!ptBlocked(x,y,12)){v={x,y};break}}
  if(v){N.chests.push({x:v.x,y:v.y,prog:0,open:false,nT:0,openT:0,vault:1});const gs=N.guards.filter(g=>g.type==='captain');const kg=gs[0]||pick(N.guards.filter(g=>g.type==='guard'));if(kg)kg.key=1}}
 layerSetup();windowsSetup();cityEvNight();POSTC={}}
function cityUpdate(dt){if(!N||!P)return;if(N.vaultTipT>0)N.vaultTipT-=dt;G.rt=(G.rt||0)+dt;G.maxMult=Math.max(G.maxMult||1,G.mult||1);
 if(N.rc){rcUpdate(dt);P.vis=0;return}if(P.layer)P.vis=Math.min(P.vis,0.08);huntCheck();huntUpdate(dt);layerUpdate(dt);tracksUpdate(dt);cityEvUpdate(dt);petUpdate(dt);capeUpdate(dt);
 for(const g of N.guards)if(g.key&&g.ko>0&&D(g.x,g.y,P.x,P.y)<26)takeKey(g)}
function cityDrawWorld(){if(N.rc)return;drawWindows();drawGallows();drawMarks();for(const c of N.chests){if(c.vault&&!c.open){FR('#3c3c48',c.x-15,c.y-20,30,4);FR('#3c3c48',c.x-15,c.y-6,30,3);FR(N.hasKey?'#f8d878':'#8c8c98',c.x-4,c.y-14,8,8);FR('#000000',c.x-1,c.y-11,2,3)}drawLock(c)}
 for(const g of N.guards)if(g.key&&g.ko<=0&&D(g.x,g.y,P.x,P.y)<340){const y=g.y-(g.boss?84:66)+Math.sin(N.time*3)*2;FR('#000000',g.x+7,y-1,10,6);FR('#f8d878',g.x+8,y,4,4);FR('#f8d878',g.x+12,y+1,4,2)}
 drawStairs()}
function cityHud(){if(N.rc){drawRoofChase();return}if(N.hunt){const t=Math.max(0,N.hunt.t),txt2=N.hunt.t>0?L2('Escape','Ucieczka')+` ${t.toFixed(0)}s`:L2('Manhunt!','Obława!');T(txt2,VWW/2,58,Math.floor(N.time*4)%2?'#ff5a4e':'#f8d878',{al:'center'})}
 if(N.hasKey&&N.chests.some(c=>c.vault&&!c.open))T(L2('vault key','klucz do skarbca'),VWW-5,94,'#f8d878',{al:'right'});if(N.event&&N.time<12)T(LL(CITYEV[N.event].n),VWW/2,46,'#f8d878',{al:'center'})}
function cityAct(a,b){const v2=b.dataset.v2;
 if(a==='petbuy'){const c=PETS[v2].c(G.wave);if(G.bank>=c){G.bank-=c;G.pet=v2;SFX.buy();seeCodex('p_'+v2)}showShop();return true}
 if(a==='endless'){startEndless();return true}
 if(a==='records'){showRecords();return true}
 if(a==='prhy'){PREF.noRhythm=!PREF.noRhythm;LS.set('hf-pref',PREF);showSettings();return true}
 return false}
// codex entries and achievements for the new things
Object.assign(CODEX,{x_cellar:{c:4,n:['Cellars','Piwnice'],d:['Stairs inside some houses lead down to wine cellars with chests and rats. Nobody on the street can see you down there.','Schody w niektórych domach prowadzą do piwnic z winem, skrzyniami i szczurami. Nikt z ulicy cię tam nie zobaczy.']},
 x_upper:{c:4,n:['Upper floors','Piętra'],d:['Bedrooms of the rich: a strongbox and a sleeping owner with a fat purse.','Sypialnie bogaczy: szkatuła i śpiący właściciel z grubą sakiewką.']},
 p_raven:{c:1,n:['Raven companion','Kruk-towarzysz'],d:['Marks guards behind walls.','Oznacza strażników za ścianami.'],img:()=>CRIT.crow&&CRIT.crow[0]},p_cat:{c:1,n:['Alley cat','Kot zaułkowy'],d:['Lures hounds away from you.','Odciąga od ciebie psy.'],img:()=>CRIT.cat&&CRIT.cat[0]}});
ACH.push({id:'escape',n:'Slippery',d:'Escape a full alarm.'},{id:'roofs',n:'Over the Rooftops',d:'Win a rooftop chase.'},{id:'vault',n:'Strongroom',d:'Crack a vault with its key.'},{id:'ending',n:'One of Five',d:'See an ending.'},{id:'endless',n:'The Long Night',d:'Survive night 16 in endless mode.'});
Object.assign(PLS,{'Slippery':'Śliski','Escape a full alarm.':'Ucieknij z pełnego alarmu.','Over the Rooftops':'Po dachach','Win a rooftop chase.':'Wygraj pogoń po dachach.','Strongroom':'Skarbiec','Crack a vault with its key.':'Otwórz skarbiec kluczem.','One of Five':'Jedno z pięciu','See an ending.':'Zobacz jedno z zakończeń.','The Long Night':'Długa noc','Survive night 16 in endless mode.':'Przetrwaj noc 16 w trybie bez końca.'});
