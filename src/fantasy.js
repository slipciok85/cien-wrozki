// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Old Ashvale: skeletons that fear the light, will-o'-wisps that give you away, gargoyles that see only movement, and the riddles of the saints' shrines
const BONE='#e8e0c8',BONED='#a89c80';
const skelSpr=(f,flip)=>fxSpr('sk'+f+(flip?'f':''),12,20,P0=>{const P=(c,x,y,w=1,h=1)=>P0(c,flip?12-x-w:x,y,w,h);
 if(f===2){P('#000000',1,13,10,7);P(BONE,2,16,8,3);P(BONED,2,18,8,1);P(BONE,3,14,5,3);P('#000000',4,15,1,1);P('#000000',6,15,1,1);P(BONE,8,15,3,1);P(BONED,1,17,2,1);return}
 P('#000000',3,0,7,7);P(BONE,4,1,5,5);P(BONED,4,5,5,1);P('#000000',5,3,1,1);P('#000000',7,3,1,1);P('#58f898',5,3,1,1);P('#58f898',7,3,1,1);P('#000000',6,5,1,1);
 P('#000000',3,7,7,7);P(BONE,6,7,1,6);P(BONE,4,8,5,1);P(BONE,4,10,5,1);P(BONE,5,12,3,1);P(BONE,2,8+(f?1:0),1,5);P(BONE,10,8+(f?0:1),1,5);
 P('#000000',4,13,2,7);P('#000000',7,13,2,7);P(BONE,4+(f?1:0),14,1,5);P(BONE,7+(f?0:1),14,1,5);P(BONE,3+(f?1:0),19,2,1);P(BONE,7+(f?0:1),19,2,1)});
const gargOld=fxSpr.bind(null,'garg',16,24,P=>{const S=T4('#7c7c8a');P('#000000',2,17,12,7);P(S[1],3,18,10,5);P(S[3],3,18,10,1);P(S[0],3,22,10,1);
 P('#000000',3,5,10,13);P(S[1],4,6,8,11);P(S[2],4,6,3,11);P(S[0],10,7,2,10);P('#000000',4,1,8,6);P(S[2],5,2,6,4);P(S[3],5,2,2,1);P('#000000',4,0,2,2);P('#000000',10,0,2,2);P(S[2],4,0,1,2);P(S[2],11,0,1,2);
 P('#000000',0,6,4,8);P(S[1],1,7,2,6);P('#000000',12,6,4,8);P(S[1],13,7,2,6);P(S[0],1,12,2,1);P(S[0],13,12,2,1);P(S[0],6,13,4,1);P(S[3],5,15,2,2);P(S[3],9,15,2,2)});
const SYMC=['#f8d878','#a4c8f8','#58f8d8','#f878c8'];
const symSpr=i=>fxSpr('sym'+i,9,9,P=>{const c=SYMC[i];if(i===0){P(c,3,3,3,3);P(c,4,0,1,2);P(c,4,7,1,2);P(c,0,4,2,1);P(c,7,4,2,1);P(c,1,1,1,1);P(c,7,1,1,1);P(c,1,7,1,1);P(c,7,7,1,1)}
 else if(i===1){P(c,3,1,3,1);P(c,2,2,2,1);P(c,1,3,2,3);P(c,2,6,2,1);P(c,3,7,3,1);P(c,6,6,1,1);P(c,6,2,1,1)}
 else if(i===2){P(c,4,0,1,9);P(c,0,4,9,1);P(c,3,3,3,3);P(c,2,2,1,1);P(c,6,2,1,1);P(c,2,6,1,1);P(c,6,6,1,1)}
 else{P(c,2,2,5,1);P(c,1,3,7,3);P(c,2,6,5,1);P('#000000',3,3,3,3);P(c,4,4,1,1)}});
const gargSpr=()=>FXS.garg2||(FXS.garg2=outline(fxSpr('garg2r',24,34,P=>{const S=T4('#7c7c8a');
 P(S[1],1,6,5,14);P(S[2],1,6,2,12);P(S[0],2,8,1,10);P(S[0],4,9,1,9);P(S[3],1,4,1,3);P(S[1],2,5,2,2);P(S[0],1,19,5,1);
 P(S[0],18,6,5,14);P(S[1],18,6,3,12);P(S[0],20,8,1,10);P(S[2],22,4,1,3);P(S[1],20,5,2,2);
 P(S[1],4,26,16,8);P(S[2],4,26,16,2);P(S[3],4,27,2,6);P(S[0],4,32,16,2);P(S[0],18,27,2,6);P(S[2],3,24,18,2);P(S[3],3,24,18,1);P(S[0],8,29,8,1);
 P(S[1],6,16,12,8);P(S[2],6,16,8,6);P(S[3],7,16,3,1);P(S[2],5,19,4,5);P(S[1],15,19,4,5);P(S[3],5,19,2,1);P(S[0],15,23,4,1);P(S[3],5,23,1,1);P(S[3],7,23,1,1);P(S[2],16,23,1,1);P(S[2],18,23,1,1);
 P(S[1],10,17,4,7);P(S[0],11,18,1,5);P(S[0],13,18,1,5);P(S[2],8,11,8,6);P(S[3],8,11,3,1);P(S[1],13,12,3,5);
 P(S[1],8,4,8,8);P(S[2],8,4,6,6);P(S[3],9,4,2,1);P(S[0],8,7,8,1);P('#101018',9,8,2,1);P('#101018',13,8,2,1);P(S[2],10,9,4,3);P(S[3],10,9,2,1);P(S[0],10,11,4,1);P('#e8e8f0',10,11,1,1);P('#e8e8f0',13,11,1,1);
 P(S[3],7,1,1,3);P(S[2],8,2,1,2);P(S[3],16,1,1,3);P(S[2],15,2,1,2);P(S[1],6,5,2,3);P(S[0],16,5,2,3);P('#4a7a34',5,25,3,1);P('#4a7a34',14,24,2,1);P('#4a7a34',17,31,2,1)})));
const wispSpr=(hot,f)=>fxSpr('wisp'+(hot?1:0)+f,11,18,P=>{const C=hot?['#a87810','#f8d848','#fcf8a0','#fcfcfc']:['#187868','#40d8b8','#a0fce8','#fcfcfc'];
 for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=x*x+y*y;if(d>18)continue;if(d>12&&((x+y+f)&1))continue;P(C[d>12?0:d>6?1:d>2?2:3],5+x,5+y)}
 for(let i=0;i<8;i++){const w=i<3?3:i<6?2:1,o=Math.round(Math.sin((i+f*1.6)*1.1)*(1+i*0.25));if((i+f)%4===3&&i>3)continue;P(C[i<2?1:0],5-(w>>1)+o,10+i,w,1);if(i<4)P(C[2],5+o,10+i,1,1)}});
function fantasyNight(){N.mons=[];N.puz=null;if(G.tut)return;const d=N.district,w=G.wave,far=()=>{for(let i=0;i<30;i++){const p=randomFreePoint(null);if(D(p.x,p.y,N.hide.x+55,N.hide.y+55)>280&&!N.mons.some(m=>D(m.x,m.y,p.x,p.y)<110))return p}return null};
 const add=(k,n,o)=>{for(let i=0;i<n;i++){const p=far();if(p)N.mons.push(Object.assign({k,type:k,x:p.x,y:p.y,hx:p.x,hy:p.y,st:k==='skel'?'pile':'roam',t:R()*9,T:0,dir:1,r:9,hitCd:0,stun:0,ph:R()*9},o||{}))}};
 if(d==='graves'){add('skel',5+(w>6?2:0));add('wisp',2)}else if(d==='wood'){add('wisp',3+(w>6?1:0));if(w>=6)add('skel',2)}else if(d==='hill'){add('garg',3);add('skel',2)}else if(d==='univ')add('garg',2);else if(d==='gilded')add('garg',1);else if(w>=9&&d)add('garg',1);
 if(N.mons.length&&!(META.seenMon)){META.seenMon=1;LS.set('hf-meta',META)}
 // a shrine riddle on most nights
 if(w>=2&&w<12&&N.under!=='in'&&R()<0.75){let sh=null;for(let i=0;i<40&&!sh;i++){const p=randomFreePoint(null);if(D(p.x,p.y,N.hide.x+55,N.hide.y+55)>320&&!ptBlocked(p.x,p.y,26)&&!N.chests.some(c=>D(c.x,c.y,p.x,p.y)<90))sh=p}
  if(sh){if(R()<0.5){const pl=[];for(let i=0;i<4;i++)for(let k=0;k<50;k++){const p=randomFreePoint(sh,330);if(D(p.x,p.y,sh.x,sh.y)>90&&!pl.some(q=>D(q.x,q.y,p.x,p.y)<90)&&!ptBlocked(p.x,p.y,12)){pl.push({x:p.x,y:p.y,sym:i,on:0});break}}
    if(pl.length===4){const ord=[0,1,2,3].sort(()=>R()-.5).slice(0,w>=6?4:3);N.puz={k:'plates',x:sh.x,y:sh.y,pl,ord,step:0,on:null,solved:0,T:0}}}
   else{const n=5,tg=[];for(let i=0;i<n;i++)tg.push(R()<0.5?1:0);if(!tg.includes(1))tg[2]=1;const cur=tg.slice(),flip=i=>{for(const j of[i-1,i,i+1])if(j>=0&&j<n)cur[j]^=1};let k=0;do{for(let i=0,m=ri(2,4);i<m;i++)flip(ri(0,n-1))}while(cur.every((v,i)=>v===tg[i])&&k++<9);
    N.puz={k:'candles',x:sh.x,y:sh.y,tg,cur,solved:0,T:0,cx:i=>sh.x+(i-2)*26,cy:sh.y+34}}}}}
function monFree(x,y){return !ptBlocked(x,y,7)&&x>BW+8&&y>BW+8&&x<W-BW-8&&y<H-BW-8}
function fantasyUpdate(dt){if(!N||!N.mons||mode!=='play')return;const hidden=P.inHide||P.layer;
 for(const m of N.mons){m.t+=dt;const d=D(m.x,m.y,P.x,P.y);
  if(m.k==='skel'){
   if(m.st==='pile'){if(m.dead)continue;if(!hidden&&(d<58||(d<135&&P.moving&&!P.sneak))){m.st='rise';m.T=0.8;txt(m.x,m.y-20,L2('…clack','…klek'),BONE);tip('skel',L2('Skeletons hear running feet. They fear the light, so a lit street stops them; a blow scatters them for a while.','Szkielety słyszą bieg. Boją się światła, więc zatrzyma je oświetlona ulica; cios rozsypuje je na chwilę.'))}}
   else if(m.st==='rise'){m.T-=dt;if(m.T<=0)m.st='walk'}
   else if(m.st==='broken'){m.T-=dt;if(m.T<=0){m.st='rise';m.T=0.8}}
   else{const lost=hidden||d>340;m.lose=lost||P.inBush?(m.lose||0)+dt:0;if(m.lose>3){m.st='pile';m.lose=0;continue}
    const a=Math.atan2(P.y-m.y,P.x-m.x),sp=44+G.wave*1.5,nx=m.x+Math.cos(a)*sp*dt,ny=m.y+Math.sin(a)*sp*dt;m.dir=Math.cos(a)<0?-1:1;m.mv=0;
    if(lightAt(nx,ny,false)<0.62||lightAt(m.x,m.y,false)>=0.62){if(monFree(nx,m.y)){m.x=nx;m.mv=1}if(monFree(m.x,ny)){m.y=ny;m.mv=1}}
    m.nT=(m.nT||0)-dt;if(m.nT<=0&&m.mv){m.nT=1.7;makeNoise(m.x,m.y,95,'step')}
    if(d<m.r+P.r+3&&!(P.inv>0)&&!hidden){hurt(m);m.st='broken';m.T=5;parts(m.x,m.y-10,8,BONE,90,0.5)}}}
  else if(m.k==='wisp'){
   if(m.st==='gone'){m.T-=dt;if(m.T<=0){m.st='roam';m.x=m.hx;m.y=m.hy}continue}
   m.cd=(m.cd||0)-dt;if(m.st==='roam'){if(!m.tg||D(m.x,m.y,m.tg.x,m.tg.y)<12)m.tg=randomFreePoint({x:m.hx,y:m.hy},260);const a=Math.atan2(m.tg.y-m.y,m.tg.x-m.x);m.x+=Math.cos(a)*18*dt;m.y+=Math.sin(a)*18*dt;if(m.cd<=0&&d<190&&!hidden&&!P.inBush){m.st='chase';tip('wisp',L2('A will-o\'-wisp follows the living and lights them up for every guard. Lose it in a bush, or swat it.','Błędny ognik podąża za żywymi i oświetla ich każdemu strażnikowi. Zgub go w krzakach albo trzepnij.'))}}
   else{m.lose=(hidden||P.inBush)?(m.lose||0)+dt:0;if(m.lose>1.5||d>300){m.st='roam';m.cd=7;m.lose=0;m.tg=null}else if(d>26){const a=Math.atan2(P.y-m.y,P.x-m.x);m.x+=Math.cos(a)*40*dt;m.y+=Math.sin(a)*40*dt}}}
  else{ // gargoyle: asleep, stirring, awake
   const c=(m.t+m.ph)%9.5,st=c<5.5?0:c<6.7?1:2;if(st===1&&m.st0!==1&&d<260)txt(m.x,m.y-52,'…','#f8b800');m.st0=st;
   if(st===2&&m.cool!==Math.floor((m.t+m.ph)/9.5)&&d<150&&!hidden&&!P.inBush&&P.moving&&los(m.x,m.y-10,P.x,P.y,true)){m.cool=Math.floor((m.t+m.ph)/9.5);m.scr=1.2;makeNoise(m.x,m.y,430,'shout');txt(m.x,m.y-56,L2('SKREEE!','SKRZEEE!'),'#f83800',true);N.shake=6;SFX.sting&&SFX.sting();tip('garg',L2('Gargoyles see only what moves. When their eyes burn, stand still.','Gargulce widzą tylko to, co się rusza. Gdy płoną im oczy, stój w miejscu.'))}
   if(m.scr>0)m.scr-=dt;if(d<170&&st===1)tip('garg',L2('Gargoyles see only what moves. When their eyes burn, stand still.','Gargulce widzą tylko to, co się rusza. Gdy płoną im oczy, stój w miejscu.'))}}
 // riddles
 const z=N.puz;if(!z||z.solved)return;z.T+=dt;if(D(P.x,P.y,z.x,z.y)<150)tip('puz_'+z.k,z.k==='plates'?L2('A shrine riddle: step on the rune stones in the order carved on the tablet. A wrong stone rings the bell.','Zagadka kapliczki: stań na kamieniach runicznych w kolejności wyrytej na tablicy. Zły kamień uderza w dzwon.'):L2('A shrine riddle: strike a candle to flip it and its neighbours. Match the pattern on the tablet.','Zagadka kapliczki: uderz świecę, by przełączyć ją i sąsiednie. Ułóż wzór z tablicy.'));
 if(z.k==='plates'){let on=null;for(const p of z.pl)if(D(P.x,P.y,p.x,p.y)<17)on=p;if(on&&on!==z.on){if(on.sym===z.ord[z.step]){on.on=1;z.step++;SFX.mult&&SFX.mult(z.step*3);parts(on.x,on.y-4,8,SYMC[on.sym],70,0.5);txt(on.x,on.y-20,z.step+'/'+z.ord.length,SYMC[on.sym]);if(z.step>=z.ord.length)puzSolved()}
   else if(!on.on){z.step=0;for(const p of z.pl)p.on=0;makeNoise(z.x,z.y,250,'distract');txt(on.x,on.y-20,L2('Wrong stone!','Zły kamień!'),'#f83800');SFX.sting&&SFX.sting();N.shake=4}}z.on=on}}
function puzSolved(){const z=N.puz;z.solved=1;const S=META.stats=META.stats||{};S.puz=(S.puz|0)+1;LS.set('hf-meta',META);achv('riddle');SFX.fanfare&&SFX.fanfare();banner(L2('The shrine opens','Kapliczka się otwiera'),'#7ff5d2',2.5);
 N.loot.push({k:'purse',v:(36+G.wave*13)*(z.k==='plates'&&z.ord.length>3?1.3:1),x:z.x,y:z.y+16,vx:rnd(-60,60),vy:60,t:0,r:5,ph:0});spawnGemAt(z.x-18,z.y+22);spawnGemAt(z.x+18,z.y+22);G.crates.push(rollItem(1));addMult(0.5,z.x,z.y);parts(z.x,z.y-20,24,'#7ff5d2',120,0.9)}
function fantasyHit(){if(!N||!N.mons)return false;
 for(const m of N.mons){const d=D(m.x,m.y,P.x,P.y);if(m.k==='skel'&&(m.st==='walk'||m.st==='rise')&&d<34){m.st='broken';m.T=9;parts(m.x,m.y-10,8,BONE,120,0.5);boneBurst(m);txt(m.x,m.y-24,L2('Clatter!','Grzechot!'),BONE);makeNoise(m.x,m.y,120,'step');monCount();achv('bones');return true}
  if(m.k==='wisp'&&m.st!=='gone'&&d<34){m.st='gone';m.T=10;parts(m.x,m.y-16,14,'#58f8d8',90,0.6);monCount();return true}}
 const z=N.puz;if(z&&!z.solved&&z.k==='candles')for(let i=0;i<5;i++)if(D(P.x,P.y,z.cx(i),z.cy)<22){for(const j of[i-1,i,i+1])if(j>=0&&j<5)z.cur[j]^=1;SFX.card&&SFX.card();parts(z.cx(i),z.cy-12,5,'#f8d878',50,0.3);if(z.cur.every((v,k)=>v===z.tg[k]))puzSolved();return true}
 return false}
function monCount(){const S=META.stats=META.stats||{};S.bones=(S.bones|0)+1}
function fantasySorted(L){if(!N||!N.mons)return;const t=N.time;
 for(const m of N.mons){if(!inV(m.x,m.y))continue;
  if(m.k==='skel')L.push({y:m.y+2,f:()=>{const pile=m.st==='pile'||m.st==='broken',rise=m.st==='rise';if(!pile)shadowAt(m.x,m.y+2,18);if(!SPR.skelR)buildCharSprites('skelR',{race:'skel',helm:'none',weapon:'sword',metal:'#8c7458',trim:'#6a5a40',belt:0},false,0,true);const im=pile?skelSpr(2,m.dir<0):SPR.skelR[m.dir<0?'l':'r'][m.st==='walk'?(m.chase?14+Math.floor(t*9+m.ph)%6:WALKB[Math.floor(t*6+m.ph)%6]):idle2(m,SPR.skelR)];
    if(rise){const k=1-m.T/0.8,h=Math.round(im.height*k);s.drawImage(im,0,0,im.width,h,BX(m.x-im.width),BY(m.y+12-h*2+Math.round(Math.sin(t*40)*1)),im.width,h)}else if(m.st==='broken'){}else if(pile)DI(im,m.x-12,m.y-38);else DI(im,m.x-im.width,m.y+12-im.height*2)}});
  else if(m.k==='wisp'){if(m.st!=='gone')L.push({y:m.y+40,f:()=>{const b=Math.round(Math.sin(t*3+m.ph)*4),c=m.st==='chase'?'#f8f878':'#58f8d8';FR('rgba(0,0,0,.3)',m.x-6,m.y+2,12,4);DI(wispSpr(m.st==='chase',Math.floor(t*8+m.ph)%4),m.x-11,m.y-36+b);s.globalAlpha=1}})}
  else L.push({y:m.y+4,f:()=>{const c=(m.t+m.ph)%9.5,st=c<5.5?0:c<6.7?1:2;shadowAt(m.x,m.y+2,30);DI(gargSpr(),m.x-26+(m.scr>0?Math.round(Math.sin(t*60))*2:0),m.y-66);if(st){const col=st===2?'#f83800':(Math.floor(t*10)&1?'#f8b800':'#503000');FR(col,m.x-6,m.y-48,4,2);FR(col,m.x+2,m.y-48,4,2)}}})}
 const z=N.puz;if(z&&inV(z.x,z.y)){L.push({y:z.y+6,f:()=>{shadowAt(z.x,z.y+4,34);const St=T4('#8c8c98');FR('#000000',z.x-16,z.y-34,32,40);FR(St[1],z.x-14,z.y-32,28,36);FR(St[3],z.x-14,z.y-32,28,2);FR(St[2],z.x-14,z.y-32,4,36);FR(St[0],z.x+10,z.y-30,4,34);FR('#000000',z.x-18,z.y,36,8);FR(St[2],z.x-16,z.y+2,32,4);FR(z.solved?'#58f898':'#f8d878',z.x-4,z.y-26,8,8);FR('#fcfcfc',z.x-2,z.y-24,2,2);FR(z.solved?'#58f898':'#f8d878',z.x-2,z.y-16,4,12)}});
  if(z.k==='plates'){for(const p of z.pl)if(inV(p.x,p.y))L.push({y:p.y-30,f:()=>{const c=SYMC[p.sym];FR('#000000',p.x-16,p.y-10,32,20);FR(p.on?'#3c4c44':'#3c3c48',p.x-14,p.y-8,28,16);FR(p.on?c:'#5c5c68',p.x-14,p.y-8,28,2);s.globalAlpha=p.on?1:0.75+0.25*Math.sin(t*3+p.sym);DI(symSpr(p.sym),p.x-9,p.y-9);s.globalAlpha=1}})}
  else for(let i=0;i<5;i++)L.push({y:z.cy+2,f:()=>{const X=z.cx(i),on=z.cur[i];FR('#000000',X-6,z.cy-18,12,22);FR('#e8e0c8',X-4,z.cy-14,8,16);FR('#a89c80',X+2,z.cy-14,2,16);FR('#5c5c68',X-6,z.cy,12,4);if(on){const f=Math.floor(t*9+i)&1;FR('#f8b800',X-2,z.cy-22-f*2,4,8+f*2);FR('#fcf0b8',X-2,z.cy-18,2,4)}else FR('#2c2c38',X,z.cy-16,2,2)}})}}
// tablets, rings and labels above everything
function fantasyOver(){if(!N||!N.mons)return;const t=N.time;
 for(const m of N.mons){if(m.k!=='garg'||!inV(m.x,m.y))continue;const c=(m.t+m.ph)%9.5,st=c<5.5?0:c<6.7?1:2;if(!st)continue;const col=cbHex(st===2?'#f83800':'#f8b800');s.globalAlpha=st===2?0.8:0.45;for(let a=0;a<48;a++){const an=a/48*TAU+t*0.3;FR(col,Math.round((m.x+Math.cos(an)*150)/2)*2,Math.round((m.y+Math.sin(an)*150)/2)*2,a%2?4:2,2)}s.globalAlpha=1}
 const z=N.puz;if(!z||!inV(z.x,z.y))return;const near=D(P.x,P.y,z.x,z.y)<420;if(!near&&!z.solved)return;
 const n=z.k==='plates'?z.ord.length:5,w=n*22+8,x0=Math.round((z.x-w/2)/2)*2,y0=z.y-70+Math.round(Math.sin(t*2)*1)*2;FR('#000000',x0-2,y0-2,w+4,28);FR('#1c1830',x0,y0,w,24);FR(z.solved?'#58f898':'#f8d878',x0,y0,w,2);
 for(let i=0;i<n;i++){const X=x0+6+i*22;if(z.k==='plates'){s.globalAlpha=i<z.step||z.solved?0.35:1;DI(symSpr(z.ord[i]),X,y0+4);s.globalAlpha=1;if(i===z.step&&!z.solved)FR('#fcfcfc',X+2,y0+22,14,2)}else{const on=z.tg[i];FR(on?'#f8b800':'#3c3c48',X+4,y0+6,10,12);if(on)FR('#fcf0b8',X+6,y0+8,4,4);if(z.cur[i]===on)FR('#58f898',X+4,y0+20,10,2)}}
 if(!z.solved)T2(L2('riddle','zagadka'),z.x,y0-12,'#7ff5d2')}
function fantasyGlows(glow){if(!N||!N.mons)return;const t=N.time;for(const m of N.mons){if(m.k==='wisp'&&m.st!=='gone')glow(m.x,m.y-20,40,m.st==='chase'?'255,250,140':'90,250,220',0.55+0.15*Math.sin(t*6+m.ph));else if(m.k==='skel'&&m.st==='walk')glow(m.x,m.y-34,10,'90,250,160',0.5)}
 const z=N.puz;if(z&&z.k==='candles'&&!z.solved)for(let i=0;i<5;i++)if(z.cur[i])glow(z.cx(i),z.cy-18,18,'255,200,110',0.5)}
{const _hn=heistNight;heistNight=function(){_hn();fantasyNight()};const _hu=heistUpdate;heistUpdate=function(dt){_hu(dt);fantasyUpdate(dt)};const _ws=worldSorted;worldSorted=function(L){_ws(L);fantasySorted(L)};const _so=streetOver;streetOver=function(){_so();fantasyOver()}}
