// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Polish: high-detail portraits, title and ending illustrations, shop icons, the blood-moon look of endless
// nights, companion sprites, bigger night bosses, event props, and stealth read-outs (hero rim, awareness meters, light edges)
// ---------- portraits at double detail
const PSPEC=k=>({thief:{bg:'#14202c',cloth:G&&G.ch?G.ch.c:'#7ff5d2',hood:1,eyes:'#fcfcfc'},envoy:{bg:'#1c2814',cloth:'#2e8b3a',hat:'#1c1c1c',skin:'#f0a888',beard:'#5a3818'},usurer:{bg:'#24142c',cloth:'#7a3aa8',hat:'#3c1c4c',skin:'#e8b890',chain:1},
 priest:{bg:'#20202c',cloth:'#ece6d4',hood:1,hoodC:'#d8d0c0',skin:'#e8b890'},mask:{bg:'#2c1014',cloth:'#8a1830',mask:'#000',skin:'#f0c0a0',hair:'#1c1010'},fence:{bg:'#2c2014',cloth:'#6a4a28',hat:'#4a3018',skin:'#d89870',beard:'#8c8c8c'},
 fae:{bg:'#0c2c2c',cloth:'#7ff5d2',skin:'#c8f8e8',hair:'#a4e4fc',wings:1},inquisitor:{bg:'#2c1c0c',cloth:'#f4efe2',mitre:1,skin:'#e8b890',beard:'#e8e8e8'},prisoner:{bg:'#1c1c1c',cloth:'#6a5a4a',skin:'#d89870',hair:'#503018',beard:'#6a4a2a'}}[k]||PORTX[k]||{bg:'#202020',cloth:'#7c7c7c',skin:'#e8b890'});
function portrait(kind){if(PORT[kind])return PORT[kind];const c=mkC(80,80),x=c.getContext('2d'),F=mkF(x),sp=PSPEC(kind),B=T4(sp.bg),C=T4(sp.cloth),S=T4(sp.skin||'#e8b890');
 const sh=(cx,cy,rx,ry,T,lx=-0.5,ly=-0.6)=>{for(let Y=Math.floor(cy-ry);Y<=cy+ry;Y++)for(let X=Math.floor(cx-rx);X<=cx+rx;X++){const nx=(X-cx)/rx,ny=(Y-cy)/ry,d=nx*nx+ny*ny;if(d>1)continue;const v=0.5*Math.sqrt(1-d)+0.5*(nx*lx+ny*ly)+0.36+(((X+Y)&1)?0.04:-0.04);x.fillStyle=T[v>0.74?3:v>0.5?2:v>0.28?1:0];x.fillRect(X,Y,1,1)}};
 for(let y=0;y<80;y++)for(let X=0;X<80;X++){const d=Math.hypot(X-40,y-34)/52,v=1-d+(((X>>1)+(y>>1))&1?0.05:-0.05)+(((X+y)%12===0||(X-y+80)%12===0)?0.07:0);x.fillStyle=B[v>0.8?3:v>0.55?2:v>0.3?1:0];x.fillRect(X,y,1,1)}
 if(sp.wings){for(const sx of[-1,1]){x.fillStyle='rgba(200,255,240,.5)';x.beginPath();x.ellipse(40+sx*26,36,10,24,sx*0.4,0,TAU);x.fill();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1;x.stroke();for(let i=0;i<4;i++)F('rgba(255,255,255,.6)',40+sx*(20+i*3),22+i*8,1,6)}}
 // shoulders with folds and a collar
 sh(40,86,38,30,C);for(const X of[16,26,54,64])for(let y=62;y<80;y++)F(C[0],X+((y-62)>>3),y,1,1);F(C[3],20,60,14,1);for(let i=0;i<9;i++){F(C[0],31+i,58+i,2,1);F(C[0],48-i,58+i,2,1)}
 if(sp.chain)for(let i=0;i<13;i++){const X=22+i*3,Y=66+Math.round(Math.sin(i/12*Math.PI)*8);F('#000',X-1,Y-1,4,4);F('#f8d878',X,Y,2,2);F('#fcfcfc',X,Y,1,1)}
 // neck and head
 F(S[0],33,50,14,10);F(S[1],34,50,8,9);sh(40,36,16,19,S);F(S[1],23,34,3,7);F(S[0],23,39,3,2);F(S[1],54,34,3,7);F(S[0],55,34,2,7);
 // face
 const eye=(ex)=>{F('#000',ex-1,34,8,5);F('#fcfcfc',ex,35,6,3);F('#3c2818',ex+2,35,3,3);F('#000',ex+3,36,1,2);F('#fcfcfc',ex+2,35,1,1);F(S[0],ex-1,31,8,2);F(S[1],ex,39,6,1)};eye(29);eye(45);
 F(S[1],39,38,2,7);F(S[0],41,39,1,6);F(S[0],38,45,5,1);F(S[3],39,42,1,2);F('#8a4a3a',35,50,10,1);F(S[0],36,51,8,1);F(S[3],37,49,4,1);F('rgba(230,120,110,.25)',27,43,5,3);F('rgba(230,120,110,.25)',48,43,5,3);
 if(sp.beard){const Bd=T4(sp.beard);sh(40,50,16,13,Bd);for(let i=0;i<9;i++)F(Bd[0],26+i*3+(i%2),48+(i%3)*3,1,6);F(S[1],34,46,12,3);F('#8a4a3a',35,48,10,1);F(Bd[1],33,44,14,2);F(Bd[2],34,44,6,1)}
 if(sp.hair){const Hh=T4(sp.hair);sh(40,22,19,12,Hh);F(Hh[1],22,24,4,22);F(Hh[0],22,40,3,8);F(Hh[1],54,24,4,22);F(Hh[0],55,24,3,22);for(let i=0;i<7;i++)F(Hh[3],28+i*4,16+(i%2)*2,2,5);F(Hh[1],26,26,10,3);F(Hh[1],42,26,12,2)}
 if(sp.hat){const Hh=T4(sp.hat);sh(40,14,17,13,Hh);F(Hh[0],14,22,52,6);F(Hh[1],15,22,50,4);F(Hh[2],16,22,30,1);F('#000',14,28,52,1);F(sp.chain?'#f8d878':Hh[3],24,18,32,3);F('#000',24,21,32,1);F(Hh[3],30,6,6,2)}
 if(sp.mask){F('#000',22,30,36,13);F('#1c1c24',23,31,34,11);F('#3c3c48',24,31,20,1);F('#f8d878',30,35,6,2);F('#f8d878',46,35,6,2);F('#fcfcfc',31,35,2,1);F('#fcfcfc',47,35,2,1);F('#5a1020',21,28,38,2);F('#000',38,38,4,5)}
 if(sp.hood){const Hh=T4(sp.hoodC||sp.cloth);sh(40,36,26,31,Hh);for(let i=0;i<10;i++)F(Hh[0],18+i,50+i,2,1),F(Hh[0],61-i,50+i,2,1);for(let Y=18;Y<60;Y++)for(let X=22;X<58;X++){const d=((X-40)/15)**2+((Y-40)/20)**2;if(d<1){x.fillStyle=d>0.8?'#1c1420':'#100810';x.fillRect(X,Y,1,1)}}
  const ec=sp.eyes||'#fcfcfc';for(const ex of[29,45]){x.fillStyle=ec;x.globalAlpha=0.25;x.fillRect(ex-2,35,10,7);x.globalAlpha=1;F(ec,ex,37,6,3);F('#fcfcfc',ex+1,37,2,1);F('#100810',ex+3,38,2,2)}F(Hh[3],26,10,12,1);F(Hh[2],22,14,4,10);F(Hh[0],38,60,4,8)}
 if(sp.mitre){x.fillStyle='#000';x.beginPath();x.moveTo(22,22);x.lineTo(40,-4);x.lineTo(58,22);x.fill();x.fillStyle='#f8f4ec';x.beginPath();x.moveTo(24,21);x.lineTo(40,-1);x.lineTo(56,21);x.fill();x.fillStyle='#d8d0c0';x.beginPath();x.moveTo(40,-1);x.lineTo(56,21);x.lineTo(44,21);x.fill();F('#f0b020',38,2,4,19);F('#f0b020',24,18,32,3);F('#d02020',36,10,8,5);F('#fcfcfc',37,10,2,2);F('#000',22,21,36,1)}
 F('#000',0,0,80,2);F('#000',0,78,80,2);F('#000',0,0,2,80);F('#000',78,0,2,80);F('#ac7c00',2,2,76,1);F('#ac7c00',2,2,1,76);F('#5a3c00',2,77,76,1);F('#5a3c00',77,2,1,76);for(const[X,Y]of[[2,2],[74,2],[2,74],[74,74]]){F('#000',X,Y,4,4);F('#f8d878',X+1,Y+1,2,2)}
 PORT[kind]=c.toDataURL();return PORT[kind]}
// ---------- illustrations for the title and the ending
const ASC={};
function artScene(kind){if(ASC[kind])return ASC[kind];const w=384,h=120,c=mkC(w,h),x=c.getContext('2d'),F=mkF(x),r=lcg(kind.length*77+3);
 const sky=kind==='win'?['#141c44','#3c2c68','#a8486c','#f08848','#f8d078']:kind==='lose'?['#16161e','#24242e','#34343e','#4a4a52','#5e5a5e']:['#060618','#0c1030','#182048','#283468','#3c4a84'];
 for(let y=0;y<h;y++){const t=y/h*(sky.length-1),i=Math.floor(t),f=t-i;for(let X=0;X<w;X++){x.fillStyle=sky[Math.min(sky.length-1,i+((f+(((X+y)&1)?0.12:-0.12)+(((X>>1)+(y>>1))&1?0.2:-0.2)*0.5)>0.5?1:0))];x.fillRect(X,y,1,1)}}
 if(kind!=='lose')for(let i=0;i<120;i++){const Y=r()*h*(kind==='win'?0.35:0.7);F(r()<0.25?'#fcfcfc':'#a4a4d8',r()*w,Y,1,1)}
 if(kind==='title'){x.fillStyle='rgba(236,230,212,.10)';for(const rr of[58,46])x.beginPath(),x.arc(286,46,rr,0,TAU),x.fill();x.fillStyle='#ece6d4';x.beginPath();x.arc(286,46,34,0,TAU);x.fill();x.fillStyle='#fcfcf4';x.beginPath();x.arc(280,40,26,0,TAU);x.fill();for(const[X,Y,R2]of[[296,36,6],[276,58,5],[300,60,4],[270,34,3],[290,50,2]]){x.fillStyle='#d0c8b0';x.beginPath();x.arc(X,Y,R2,0,TAU);x.fill()}
  for(let i=0;i<5;i++){x.fillStyle='rgba(40,52,104,.7)';const X=((i*97)%w),Y=18+(i*23)%40;x.fillRect(X,Y,60+i*10,3);x.fillRect(X+10,Y-2,34,2)}}
 if(kind==='win'){x.fillStyle='rgba(255,236,160,.16)';for(let i=0;i<11;i++){const a=Math.PI+i/10*Math.PI;x.beginPath();x.moveTo(192,96);x.lineTo(192+Math.cos(a-0.04)*400,96+Math.sin(a-0.04)*400);x.lineTo(192+Math.cos(a+0.04)*400,96+Math.sin(a+0.04)*400);x.fill()}
  for(const[rr,col]of[[46,'rgba(255,220,140,.35)'],[34,'#f8d078'],[26,'#fcf0b0'],[18,'#fffce8']]){x.fillStyle=col;x.beginPath();x.arc(192,96,rr,Math.PI,TAU);x.fill()}}
 const skyline=(base,col,rim,seed,hmin,hmax)=>{const q=lcg(seed);let X=0;while(X<w){const bw=10+q()*22|0,bh=hmin+q()*(hmax-hmin)|0,Y=base-bh;F(col,X,Y,bw,h);const t=q();if(t<0.4)for(let k=0;k<bw/2;k++)F(col,X+k,Y-k-1,bw-k*2,1);else if(t<0.55){F(col,X+(bw>>1)-1,Y-14,3,14);F(col,X+(bw>>1),Y-18,1,4)}if(rim){F(rim,X,Y,bw,1);F(rim,X,Y,1,Math.min(8,bh))}for(let wy=Y+4;wy<base;wy+=7)for(let wx=X+2;wx<X+bw-2;wx+=5)if(q()<(kind==='lose'?0.04:0.14))F(kind==='win'?'#fff0b0':'#f8d878',wx,wy,2,2);X+=bw+1}};
 const far=kind==='win'?'#5a3458':kind==='lose'?'#2a2a32':'#101838',near=kind==='win'?'#2c1c38':kind==='lose'?'#1a1a20':'#080c20';
 skyline(92,far,kind==='win'?'#f8a860':null,5,14,44);
 // cathedral
 const cc=far;F(cc,150,40,40,60);F(cc,160,22,8,20);F(cc,172,26,8,16);for(let k=0;k<10;k++){F(cc,160+((k/3)|0),22-k,Math.max(1,8-((k*2/3)|0)),1);F(cc,172+((k/3)|0),26-k,Math.max(1,8-((k*2/3)|0)),1)}F(kind==='lose'?'#5e5a5e':'#f8d878',166,52,8,12);F(cc,169,52,2,12);F(cc,166,57,8,1);if(kind==='win'){F('#f8a860',150,40,40,1);F('#f8a860',150,40,1,30)}
 skyline(110,near,kind==='win'?'#c86848':null,9,8,30);
 // foreground roof
 x.fillStyle='#000';x.beginPath();x.moveTo(0,120);x.lineTo(0,104);x.lineTo(70,92);x.lineTo(180,104);x.lineTo(180,120);x.fill();for(let i=0;i<12;i++)F('#141420',6+i*14,100-Math.abs(i-4.6)*2.4+10,10,1);F('#000',132,82,12,18);F('#141420',133,83,3,16);F('#000',130,80,16,3);
 // the thief
 const TH=(X,Y,crouch)=>{const K='#000';if(crouch){F(K,X-9,Y-14,18,14);F(K,X-12,Y-6,24,6);F(K,X-7,Y-24,14,12);F(K,X-5,Y-27,9,4);F(K,X-2,Y-30,4,4);F(K,X+9,Y-12,10,9);F(K,X-20,Y-3,10,3)}else{F(K,X-6,Y-26,12,18);F(K,X-5,Y-8,4,8);F(K,X+1,Y-8,4,8);F(K,X-7,Y-38,14,13);F(K,X-4,Y-41,8,4);F(K,X-1,Y-44,3,4);for(let i=0;i<14;i++)F(K,X-8-i,Y-24+i,4+((i/3)|0),2);F(K,X+5,Y-34,3,3);F(K,X+7,Y-44,3,12)}
  F(kind==='win'?'#f8d078':'#7ff5d2',X-4,Y-(crouch?20:33),2,2);F(kind==='win'?'#f8d078':'#7ff5d2',X+2,Y-(crouch?20:33),2,2)};
 if(kind==='title'){TH(72,92,true);for(let i=0;i<4;i++){const X=210+i*22,Y=20+i*5;F('#000',X,Y,3,1);F('#000',X+1,Y+1,1,1);F('#000',X-2,Y-1,2,1);F('#000',X+3,Y-1,2,1)}}
 if(kind==='win'){TH(72,92,false);x.fillStyle='rgba(255,110,90,.35)';x.beginPath();x.arc(80,46,12,0,TAU);x.fill();x.fillStyle='rgba(255,220,160,.5)';x.beginPath();x.arc(80,46,6,0,TAU);x.fill();F('#ff6b5b',78,43,5,5);F('#fff0d0',79,44,2,2);for(let i=0;i<6;i++){const X=240+i*18+(i%2)*6,Y=24+((i*13)%20);F('#1c1020',X,Y,3,1);F('#1c1020',X-2,Y-1,2,1);F('#1c1020',X+3,Y-1,2,1)}}
 if(kind==='lose'){F('#101014',250,44,4,62);F('#101014',250,44,34,4);F('#101014',278,48,1,14);F('#101014',276,62,5,6);F('#101014',240,104,54,4);for(const X of[214,304]){F('#101014',X-3,90,7,16);F('#101014',X-2,84,5,6);F('#f8b850',X+5,92,3,4);x.fillStyle='rgba(248,184,80,.18)';x.beginPath();x.arc(X+6,94,12,0,TAU);x.fill()}
  x.fillStyle='rgba(200,210,230,.12)';for(let i=0;i<120;i++)x.fillRect(r()*w,r()*h,1,6);for(let X=10;X<w;X+=34){F('#000',X-1,0,9,h);F('#2a2a32',X,0,7,h);F('#4a4a56',X,0,2,h);F('#16161c',X+5,0,2,h)}F('#000',0,16,w,8);F('#2a2a32',0,17,w,6);F('#4a4a56',0,17,w,1)}
 F('#000',0,0,w,2);F('#000',0,h-2,w,2);ASC[kind]=c.toDataURL();return ASC[kind]}
const sceneHtml=k=>`<div class="scn">${IMG(artScene(k),384,120)}</div>`;
// ---------- shop icons
const ICOP={
 a_water:P=>{ICA(P,'#3cbcfc');P('#3cbcfc',10,2,3,4);P('#a4e4fc',10,2,1,2);P('#3cbcfc',11,1)},a_moss:P=>{ICA(P,'#58d854');P('#58d854',9,2,5,4);P('#2c8a2c',10,4,3,2);P('#a8f8a0',10,2)},
 a_noise:P=>{ICA(P,'#f8b800');P('#f8b800',10,1,4,5);P('#fcfcfc',11,2);P('#000',11,6,2,1);P('#f8d878',14,2,1,1);P('#f8d878',15,4,1,1)},a_rope:P=>{ICA(P,'#c8a060');for(let i=0;i<5;i++)P(i%2?'#c8a060':'#8c6034',1+i,13-i*2+1,2,2);P('#bcbcbc',10,2,4,1);P('#bcbcbc',13,2,1,4);P('#bcbcbc',10,5,2,1)},
 g_candle:P=>{P('#000',5,13,7,2);P('#bcbcbc',6,13,5,1);P('#000',7,6,3,8);P('#bcbcbc',8,7,1,6);P('#fcfcfc',8,8);P('#000',5,5,7,2);P('#bcbcbc',6,5,5,1);P('#ece6d4',7,2,3,3);P('#f8b800',8,0,1,2);P('#fcfcfc',8,1)},
 g_chalice:P=>{P('#000',3,2,10,7);P('#f8b800',4,3,8,5);P('#f8d878',4,3,3,4);P('#ac7c00',10,3,2,5);P('#7a1c2c',5,3,6,1);P('#000',7,8,3,5);P('#f8b800',8,9,1,4);P('#000',4,12,9,3);P('#f8b800',5,13,7,1);P('#d02020',7,5,2,2)},
 g_painting:P=>{P('#000',1,2,14,12);P('#ac7c00',2,3,12,10);P('#f8d878',2,3,12,1);P('#3c6c8c',4,5,8,6);P('#a4c4fc',4,5,8,2);P('#3c9a2c',4,9,8,2);P('#2c5a2c',6,8,3,2);P('#f8d878',10,6,1,1)},
 g_ring:P=>{P('#000',3,5,10,10);P('#f8b800',4,6,8,8);P('#000',6,8,4,4);P('#1c1c24',6,8,4,4);P('#f8d878',4,6,3,3);P('#000',5,1,6,6);P('#d02020',6,2,4,4);P('#fcfcfc',6,2,1,1);P('#f83800',7,3,2,2)},
 g_ledger:P=>{P('#000',2,2,12,13);P('#6a4a28',3,3,10,11);P('#8c6034',3,3,2,11);P('#ece6d4',12,4,1,9);P('#f8d878',6,5,5,1);P('#f8d878',6,7,5,1);P('#000',7,10,3,3);P('#f8b800',8,11,1,1);P('#a81000',10,12,3,3)},
 g_relic:P=>{P('#000',3,5,10,10);P('#ece6d4',4,6,8,8);P('#fcfcfc',4,6,3,3);P('#f8b800',7,7,2,6);P('#f8b800',5,9,6,2);P('#000',6,0,4,6);P('#f8b800',7,1,2,4);P('#fcfcfc',7,1);P('#d02020',7,9,2,2)},
 m_meat:P=>{P('#000',2,4,10,9);P('#a83c3c',3,5,8,7);P('#d86060',3,5,4,3);P('#f8a4a4',4,6,2,1);P('#7a1c2c',8,9,3,3);P('#000',10,2,5,5);P('#ece6d4',11,3,3,3);P('#fcfcfc',11,3);P('#ece6d4',10,6,2,2)},
 m_powder:P=>{P('#000',3,5,10,10);P('#5a3c9a',4,6,8,8);P('#7a5cc8',4,6,3,4);P('#3c2468',9,9,3,5);P('#000',5,2,6,4);P('#c8a060',6,3,4,2);P('#8c6034',6,2,4,1);P('#c38bff',6,9,2,2);P('#fcfcfc',5,7)},
 m_cloth:P=>{P('#000',1,4,14,10);P('#c8c0b0',2,5,12,8);P('#ece6d4',2,5,12,2);P('#a8a090',2,9,12,1);P('#a8a090',2,12,12,1);P('#8c8478',11,5,3,8);P('#000',6,3,4,12);P('#8c6034',7,4,2,10)},
 m_oil:P=>{P('#000',4,6,8,9);P('#c8a030',5,7,6,7);P('#f8d878',5,7,2,5);P('#8c6410',9,9,2,5);P('#000',6,2,4,5);P('#7c5c20',7,3,2,3);P('#000',5,1,6,2);P('#bcbcbc',6,1,4,1);P('#fcfcfc',6,8)}};
function ICA(P,c){for(let i=0;i<10;i++){P('#000',1+i,13-i,3,3)}for(let i=0;i<10;i++)P(i<2?'#fcfcfc':'#8c6034',2+i,14-i,1,1);P('#fcfcfc',1,12,2,1);P('#fcfcfc',3,14,1,1);P('#000',9,0,6,7)}
const UIC={launder:['seal'],medic:['heart'],tutor:['hood','#58a878'],bribe:['helmet'],lookout:['eye'],alms:['bread'],bunks:['bed'],stash:['pouch'],bench:['jar'],table:['map'],fence:['scales'],quiver:['dart'],soles:['boot'],vat:['flask','#7a58c8'],ropes:['rope'],picks:['key'],ledger:['quill'],shrine:['star'],jerkin:['vest'],trophy:['cup'],counting:['abacus'],cellar:['barrel'],clock:['clock'],guild:['hand','#e0b848'],lorepages:['scroll'],introplay:['moon'],codex:['book'],ach:['crown'],records:['hourglass'],plans:['map'],patrol:['spy'],page:['scroll'],con:['star'],ch1:['skull','#f8b800'],ch2:['skull','#f85838'],ch3:['skull','#d858f8']};
const UICP={
 bed:P=>{P('#5a3818',0,7,12,2);P('#5a3818',0,4,1,7);P('#5a3818',11,6,1,5);P('#c8c0b0',1,5,3,2);P('#a83c30',4,5,7,2);P('#d85848',4,5,7,1)},
 scales:P=>{P('#e0b848',5,1,2,10);P('#e0b848',1,2,10,1);P('#fce8a0',5,1,1,1);P('#a87c20',3,10,6,1);P('#a87c20',1,3,1,3);P('#a87c20',10,3,1,3);P('#e0b848',0,6,3,1);P('#e0b848',9,6,3,1)},
 scroll:P=>{P('#e8dcb8',2,2,8,8);P('#c8b890',2,1,8,1);P('#c8b890',2,10,8,1);P('#a89868',1,1,1,2);P('#a89868',10,9,1,2);P('#5a4a30',4,4,4,1);P('#5a4a30',4,6,5,1);P('#5a4a30',4,8,3,1)},
 map:P=>{P('#d8c890',1,2,10,8);P('#b8a870',4,2,1,8);P('#b8a870',8,2,1,8);P('#4c9a3c',2,3,2,2);P('#3c78c8',5,6,3,3);P('#c81e1e',9,4,1,1);P('#c81e1e',8,5,1,1);P('#c81e1e',10,5,1,1);P('#5a4a30',2,8,2,1)},
 abacus:P=>{P('#6a4020',1,1,10,10);P('#201810',2,2,8,8);for(let r=0;r<3;r++){P('#8c8c98',2,3+r*3,8,1);for(let i=0;i<3;i++)P(['#f8d878','#f85838','#58a8f8'][r],2+((i*3+r*2)%7),2+r*3,2,3)}},
 quill:P=>{P('#fcfcfc',7,1,3,2);P('#e0e0e8',6,2,3,3);P('#c8c8d0',5,4,2,3);P('#8c8c98',4,6,1,3);P('#201810',3,9,1,2);P('#201810',1,10,5,1);P('#3c3c78',8,8,3,3);P('#5858a8',8,8,2,1)},
 seal:P=>{P('#e8dcb8',1,1,10,7);P('#c8b890',1,7,10,1);P('#5a4a30',3,3,6,1);P('#a81c10',4,6,5,5);P('#e03828',5,7,3,3);P('#f87868',5,7,1,1);P('#a81c10',6,8,1,1)},
 helmet:P=>{P('#62627a',2,2,8,8);P('#9c9cb2',2,2,6,6);P('#cfcfe0',3,2,3,1);P('#101018',3,6,6,1);P('#62627a',5,6,1,4);P('#c81e1e',5,0,2,3);P('#f85838',5,0,1,1)},
 barrel:P=>{P('#6a4020',2,1,8,10);P('#8c6034',3,1,5,10);P('#c89860',3,2,1,8);P('#8c8c98',2,3,8,1);P('#8c8c98',2,8,8,1);P('#201810',5,5,2,2)},
 rope:P=>{P('#c8a060',5,0,2,5);P('#a88040',6,1,1,1);P('#a88040',5,3,1,1);P('#8c8c98',4,5,4,2);P('#8c8c98',3,7,1,3);P('#8c8c98',8,7,1,3);P('#8c8c98',4,10,1,1);P('#8c8c98',7,10,1,1);P('#d0d0dc',4,5,2,1)},
 clock:P=>{P('#6a4a10',2,1,8,10);P('#f4ecd0',3,2,6,6);P('#201810',5,3,1,3);P('#201810',5,5,3,1);P('#e0b848',2,1,8,1);P('#e0b848',5,9,2,2);P('#a87c20',4,8,4,1)}};
function rIco(k){const u=UIC[k];if(u&&UICP[u[0]])return `<img class="pix rico" src="${sprURL(fxSpr('ui_'+u[0],12,12,UICP[u[0]]),2)}" width="24" height="24" alt="">`;if(!u||!ICONS[u[0]])return '';return `<img class="pix rico" src="${icoURL(u[0],u[1],2)}" width="24" height="24" alt="">`}
function icoImg(k,sz){const f=ICOP[k];if(!f)return '';const c=fxSpr('ic_'+k,16,16,f);return `<img class="pix ico" src="${sprURL(c,2)}" width="${sz||28}" height="${sz||28}" alt="" style="display:inline-block;vertical-align:middle;margin-right:6px">`}
// ---------- companions with their own sprites
const ravenSpr=f=>fxSpr('rav'+f,16,12,P=>{const up=f===0,mid=f===1;P('#000',5,4,8,6);P('#1c1c28',6,5,6,4);P('#3c3c58',6,5,4,1);P('#000',11,2,5,5);P('#1c1c28',12,3,3,3);P('#fcfcfc',13,3);P('#f8b800',15,5,1,1);P('#f8b800',14,5,1,1);P('#000',2,7,4,3);P('#1c1c28',2,8,4,1);
 if(up){P('#000',3,0,7,5);P('#1c1c28',4,1,5,4);P('#3c3c58',4,1,4,1)}else if(mid){P('#000',2,3,8,3);P('#1c1c28',3,4,6,1)}else{P('#000',3,7,8,5);P('#1c1c28',4,8,6,3);P('#3c3c58',4,10,5,1)}P(G&&G.ch?G.ch.c:'#7ff5d2',9,8,2,2);P('#f8b800',8,10,1,2);P('#f8b800',10,10,1,2)});
const catSpr=(k,f)=>fxSpr('cat'+k+f,18,12,P=>{const C=['#2c2c34','#44444e','#5c5c68'];if(k==='sit'){P('#000',5,3,9,9);P(C[1],6,4,7,7);P(C[2],6,4,3,5);P('#000',4,0,3,4);P('#000',9,0,3,4);P(C[1],5,1,1,3);P(C[1],10,1,1,3);P('#000',4,2,8,6);P(C[1],5,3,6,4);P('#f8d878',6,4,1,2);P('#f8d878',9,4,1,2);P('#f8a4a4',8,6);P('#000',13,7+f,4,2);P(C[1],13,8+f,3,1);P('#d02020',5,7,6,1);P('#f8b800',8,8)}
 else{const st=k==='run';P('#000',3,4,11,6);P(C[1],4,5,9,4);P(C[2],4,5,6,1);P('#000',12,2,6,6);P(C[1],13,3,4,4);P('#000',12,0,2,3);P('#000',16,0,2,3);P(C[1],13,1);P(C[1],16,1);P('#f8d878',14,4);P('#f8d878',16,4);P('#f8a4a4',17,6,1,1);P('#000',0,st?3:1+f,4,3);P(C[1],1,st?4:2+f,3,1);
  const a=f?1:-1;for(const[X,d]of[[4,a],[7,-a],[10,a],[12,-a]]){P('#000',X+(st?d*2:d),9,3,3);P(C[0],X+1+(st?d*2:d),9,1,2)}P('#d02020',12,5,1,4);P('#f8b800',12,8)}});
function drawPet(L){const p=N.pet;if(!p||!G.pet||P.layer)return;const rav=G.pet==='raven';L.push({y:rav?p.y+40:p.y,f:()=>{if(rav){const im=ravenSpr(Math.floor(p.t*9)%3),left=Math.cos(p.t*1.4)>0;FR('rgba(0,0,0,.3)',p.x-8,p.y+38,16,4);if(left){s.save();s.translate(E2(p.x),0);s.scale(-1,1);DI(im,-16,p.y-12);s.restore()}else DI(im,p.x-16,p.y-12)}
  else{const run=p.run>0,mv=run||D(p.x,p.y,P.x,P.y)>36,im=mv?catSpr(run?'run':'walk',Math.floor(p.t*(run?12:7))%2):catSpr('sit',Math.floor(p.t*1.5)%2),left=(run&&p.tgt?p.tgt.x:P.x)<p.x;FR('rgba(0,0,0,.35)',p.x-12,p.y,24,4);if(left){s.save();s.translate(E2(p.x),0);s.scale(-1,1);DI(im,-18,p.y-22);s.restore()}else DI(im,p.x-18,p.y-22)}}})}
// ---------- event props
const signSpr=()=>fxSpr('sign',14,24,P=>{P('#000',5,6,4,18);P('#5a3818',6,7,2,17);P('#7a5028',6,7,1,17);P('#000',0,0,14,13);P('#e8d8b0',1,1,12,11);P('#d4c098',1,10,12,2);P('#3c2c1c',3,3,8,1);P('#3c2c1c',3,5,6,1);P('#3c2c1c',3,7,7,1);P('#a81000',9,8,3,3);P('#d02020',9,8,1,1)});
function drawBrazier(t){const x=t.x,y=t.y,fy=y-34;FR('rgba(0,0,0,.4)',x-10,y+2,20,5);FR('#000000',x-9,y-14,18,18);FR('#34343e',x-7,y-12,14,14);FR('#5c5c68',x-7,y-12,3,14);FR('#000000',x-11,y-20,22,8);FR('#4a4a58',x-9,y-18,18,4);FR('#7c7c8c',x-9,y-18,18,1);for(let i=0;i<3;i++)FR('#f83800',x-6+i*5,y-6,2,6);FR('#000000',x-9,y+2,4,4);FR('#000000',x+5,y+2,4,4);
 if(t.out===0){DI(FIRE[(Math.floor(N.time*10+t.ph*3)&3)],x-9,fy);DI(FIRE[(Math.floor(N.time*11+t.ph*3+2)&3)],x-1,fy+2)}else FR('#503000',x-4,y-20,8,2)}
function polishNight(){N.signs=[];const e=N.event;anchorLadders();doorSteps();if(N.guards.some(g=>g.type==='hunter'||g.type==='seer'))setTimeout(()=>SFX.sting(),900);
 if(e==='curfew')for(let i=0;i<7;i++){const p=randomFreePoint(null);if(p&&D(p.x,p.y,N.hide.x+55,N.hide.y+55)>160)N.signs.push(p)}
 if(e==='plague'){for(const w of N.windows||[])if(R()<0.7)w.plank=1;N.miasma=[];for(let i=0;i<9;i++){const p=randomFreePoint(null);N.miasma.push({x:p.x,y:p.y,ph:R()*6,r:rnd(70,130)})}}
 if(e==='hanging'&&N.gallows)for(const sx of[-1,1])N.torches.push({x:Math.round(N.gallows.x+sx*46),y:Math.round(N.gallows.y+10),rad:170,out:0,ph:R()*10,wall:false});
 if(G.endless&&G.wave>12){N.blood=1;const f=N.floorCv&&N.floorCv.getContext('2d');if(f){const FW=N.floorCv.width,FH=N.floorCv.height;for(let i=0;i<2600;i++){f.fillStyle=R()<0.7?'rgba(70,64,70,.55)':R()<0.5?'rgba(150,30,30,.6)':'rgba(30,26,30,.6)';f.fillRect(R()*FW|0,R()*FH|0,R()<0.3?2:1,1)}}
  N.tip=N.tip||{s:L2('Blood moon. The city does not sleep any more: every night is harder than the last.','Krwawy księżyc. Miasto już nie śpi: każda noc jest trudniejsza od poprzedniej.'),t:6}}}
function polishSorted(L){for(const p of N.signs||[])if(inV(p.x,p.y))L.push({y:p.y,f:()=>{FR('rgba(0,0,0,.35)',p.x-8,p.y,16,4);DI(signSpr(),p.x-14,p.y-46)}})}
function plankDraw(w){FR('#000000',w.x-11,w.y-26,22,5);FR('#7a5028',w.x-10,w.y-25,20,3);FR('#000000',w.x-11,w.y-18,22,5);FR('#6a4020',w.x-10,w.y-17,20,3);FR('#bcbcbc',w.x-9,w.y-24,1,1);FR('#bcbcbc',w.x+7,w.y-16,1,1);FR('#a81000',w.x-3,w.y-22,6,2);FR('#a81000',w.x-1,w.y-24,2,6)}
// ---------- stealth read-outs
const RIM=new WeakMap();
function heroRim(img,x,y){if(PREF.rim===2)return;let m=RIM.get(img);if(!m)RIM.set(img,m={});const v=P.vis,k=P.inHide?'':v<0.15?'#58f898':v<0.45?'#f8d878':(PREF.cb?'#d55e00':'#f86848');if(!k)return;const o=m[k]||(m[k]=silC(img,k));s.globalAlpha=(PREF.rim===1?0.4:1)*(v<0.15?0.75:0.9);for(const[dx,dy]of[[2,0],[-2,0],[0,2],[0,-2]])DI(o,x+dx,y+dy);s.globalAlpha=1}
function polishUpdate(dt){if(N.blood&&!PREF.low&&R()<dt*14){N.parts.push({x:rnd(cam.x,cam.x+VWW*2),y:rnd(cam.y+40,cam.y+VHH*2+20),vx:rnd(-10,10)+wind(P.x)*20,vy:rnd(-40,-18),t:0,T:rnd(1.2,2.4),c:pick(['#f83800','#a81000','#f8b800']),s:1,g:-6})}}
function polishDraw(){const t=N.time;doorsDraw(t);passHints(t);for(const o of objTargets())objMark(o,t);
 // edge of torchlight: a dotted ring where the light stops counting
 if(!N.day&&!NESF){const near=N.torches.filter(o=>o.out===0&&D(o.x,o.y,P.x,P.y)<o.rad+150);for(const o of near){const r=o.rad*0.82,n=Math.max(12,Math.round(r/8)),fade=clamp(1.3-D(o.x,o.y,P.x,P.y)/(o.rad+150),0,1);for(let i=0;i<n;i+=2){const a=i/n*TAU+t*0.15+o.ph,x=o.x+Math.cos(a)*r,y=o.y+Math.sin(a)*r;let ins=false;for(const q of near)if(q!==o&&D(x,y,q.x,q.y)<q.rad*0.8){ins=true;break}if(ins)continue;s.globalAlpha=0.3*fade;FR('#fce0a8',x,y,2,2)}}s.globalAlpha=1}
 if(N.miasma&&!PREF.low){const im=glowSpr(48,'110,190,80');for(const m of N.miasma){const X=m.x+Math.sin(t*0.2+m.ph)*40,Y=m.y+Math.cos(t*0.15+m.ph)*26;if(!inV(X,Y))continue;s.globalAlpha=0.22+0.06*Math.sin(t+m.ph);s.drawImage(im,X-m.r,Y-m.r*0.6,m.r*2,m.r*1.2)}s.globalAlpha=1}
 for(const w of N.windows||[])if(w.plank&&inV(w.x,w.y)&&(!w.B||w.B.roofA>0.5))plankDraw(w);
 for(const g of N.guards){if(g.ko>0||g.sleep>0||!inV(g.x,g.y))continue;const top=g.y-(g.boss?108:g.boss2?94:g.type==='dog'?40:g.type==='eye'?44:82);
  const al=g.state==='alert';
  // an opening: you are behind an unaware guard
  if(!al&&g.type!=='eye'&&g.type!=='dog'&&!P.inHide){const d=D(g.x,g.y,P.x,P.y);if(d<64&&Math.cos(Math.atan2(P.y-g.y,P.x-g.x)-g.dir)<-0.25&&(g.purse>0||g.key)){const b=Math.round(Math.sin(t*6))*2;const hx=g.x-30,hy=g.y-40+b;FR('#000000',hx,hy,14,12);FR('#58f898',hx+2,hy+2,10,8);FR('#000000',hx+5,hy+4,4,2);FR('#000000',hx+6,hy+6,2,3)}}
  if(g.boss2&&!NESF){const c=g.type==='seer'?'195,139,255':'248,120,60';s.strokeStyle=`rgba(${c},${0.35+0.15*Math.sin(t*3)})`;s.lineWidth=2;s.setLineDash([6,6]);s.lineDashOffset=-t*10;s.beginPath();s.ellipse(E2(g.x),E2(g.y+2),30,14,0,0,TAU);s.stroke();s.setLineDash([])}}}
// ---------- shop tabs
function shopTabs(){const t=G.shopTab|0,gn=(G.goods||[]).length,Ls=[L2('Wares','Towary'),L2('Underworld','Półświatek'),L2('Fence and fletcher','Paser i łucznik')+(gn?` (${gn})`:''),L2('Companions','Towarzysze'),L2('Gear and stats','Ekwipunek i cechy'),L2('Hideout','Kryjówka')+((META.marks|0)?` (${META.marks|0})`:''),L2('Investments','Inwestycje')];return `<div class="row tabs">${Ls.map((n,i)=>`<button class="btn sm ${i===t?'on':''} " data-a="stab" data-v="${i}">${n}</button>`).join('')}</div>`}
const tabH=i=>(G.shopTab|0)===i?'':'hidden';
// ---------- the chronicle: everything to read, in one place
function showMore(){const B=(a,n,d)=>`<div class="recipe"><b>${rIco(a)}${n}</b><p>${d}</p><button class="btn sm pri" data-a="${a}">${L2('Open','Otwórz')}</button></div>`;
 show(`<div class="pn"><h2>${L2('Chronicle','Kroniki')}</h2><div class="recipes">${B('guild',L2('The Hollow Hand','Pusta Dłoń'),L2('Guild rank, thief mastery, lifetime contracts and challenge heists.','Ranga w gildii, mistrzostwo złodziei, kontrakty i wyzwania.'))}${B('lorepages',L2('Chronicles of Ashvale','Kroniki Ashvale'),L2('Pages of lore you have found in the districts.','Karty kronik znalezione w dzielnicach.'))}${B('introplay',L2('Intro','Intro'),L2('Watch the opening again.','Obejrzyj czołówkę jeszcze raz.'))}${B('codex',L2('Codex','Kodeks'),L2('Guards, hounds, factions and districts you have met.','Strażnicy, psy, frakcje i dzielnice, które poznałeś.'))}${B('ach',L2('Achievements','Osiągnięcia'),L2('Feats that unlock new thieves.','Wyczyny odblokowujące nowych złodziei.'))}${B('records',L2('Records','Rekordy'),L2('Lifetime statistics and the endings you have seen.','Statystyki ze wszystkich runów i poznane zakończenia.'))}</div><div class="row" style="margin-top:12px"><button class="btn" data-a="menu">${L2('Back','Wróć')}</button></div></div>`)}
// ---------- ladders lean on houses and lead from roof to roof; they are never dropped in the open
function ladderSpot(B,used){for(let k=0;k<40;k++){const sd=k<20?'s':R()<0.5?'e':'w';let x,y;if(sd==='s'){x=B.x+24+R()*(B.w-48);y=B.y+B.h+18;if(B.side==='s'&&x>B.door-24&&x<B.door+2*CELL+24)continue}else{x=sd==='e'?B.x+B.w+16:B.x-16;y=B.y+B.h-10-R()*(B.h*0.4);if(B.side===sd&&y>B.door-30&&y<B.door+2*CELL+40)continue}
  if(x<40||y<40||x>W-40||y>H-40||ptBlocked(x,y,11)||ptBlocked(x,y+12,9))continue;if(used&&D(x,y,used.x,used.y)<160)continue;return{x:Math.round(x),y:Math.round(y)}}return null}
function anchorLadders(){const Bs=(N.buildings||[]).slice().sort(()=>R()-.5);N.passages=N.passages.filter(ps=>{if(ps.kind!=='roof'||ps.rope)return true;
  for(let i=0;i<Bs.length;i++)for(let j=0;j<Bs.length;j++){if(i===j)continue;const a=ladderSpot(Bs[i]),b=a&&ladderSpot(Bs[j],a);if(a&&b){ps.a=a;ps.b=b;ps.anch=1;return true}}return false})}
function ladderDraw(e){FR('#000000',e.x-10,e.y-62,20,66);FR('#8c6034',e.x-8,e.y-60,3,62);FR('#8c6034',e.x+5,e.y-60,3,62);FR('#c89860',e.x-8,e.y-60,1,62);FR('#c89860',e.x+5,e.y-60,1,62);for(let i=0;i<8;i++){FR('#5a3818',e.x-5,e.y-56+i*8,10,3);FR('#a07040',e.x-5,e.y-56+i*8,10,2)}FR('#000000',e.x-11,e.y-64,6,4);FR('#000000',e.x+5,e.y-64,6,4);FR('#bcbcbc',e.x-10,e.y-63,4,2);FR('#bcbcbc',e.x+6,e.y-63,4,2)}
function laddersOver(){for(const ps of N.passages||[])if(ps.anch)for(const e of[ps.a,ps.b])if(inV(e.x,e.y))ladderDraw(e)}
// when you stand near a ladder or a grate, a dotted arc shows where it comes out
function passHints(t){if(P.layer||N.rc)return;for(const ps of N.passages||[])for(const[e,o]of[[ps.a,ps.b],[ps.b,ps.a]]){if(D(P.x,P.y,e.x,e.y)>110)continue;const d=D(e.x,e.y,o.x,o.y),n=Math.round(d/14),col=ps.kind==='sewer'?'#a4c4fc':'#f8d878';
   for(let i=1;i<n;i++){const f=(i+(t*2)%1)/n,x=lerp(e.x,o.x,f),y=lerp(e.y,o.y,f)-Math.sin(f*Math.PI)*Math.min(90,d*0.18)-30;s.globalAlpha=0.75*Math.sin(f*Math.PI)+0.15;FR(col,x,y,3,3)}s.globalAlpha=1;
   const k=(t*1.2)%1;s.strokeStyle=col;s.lineWidth=2;s.globalAlpha=1-k;s.beginPath();s.ellipse(E2(o.x),E2(o.y),10+k*18,5+k*9,0,0,TAU);s.stroke();s.globalAlpha=1;
   T2(ps.kind==='sewer'?L2(ps.locked?'sewer (locked): stand here':'sewer: stand here','kanał'+(ps.locked?' (zamknięty)':'')+': stań tutaj'):L2('ladder to the roofs: stand here','drabina na dachy: stań tutaj'),e.x,e.y-78,col)}}
// ---------- doors: a stone step, two lanterns and arrows that lead inside
function doorOf(B){const c=CELL;return B.side==='s'?{x:B.door+c,y:B.y+B.h-8,dx:0,dy:-1}:B.side==='n'?{x:B.door+c,y:B.y+8,dx:0,dy:1}:B.side==='e'?{x:B.x+B.w-8,y:B.door+c,dx:-1,dy:0}:{x:B.x+8,y:B.door+c,dx:1,dy:0}}
function doorSteps(){const f=N.floorCv&&N.floorCv.getContext('2d');if(!f)return;for(const B of N.buildings||[]){const d=doorOf(B),ox=d.x-d.dx*24,oy=d.y-d.dy*24,hw=d.dx?12:CELL-6,hh=d.dx?CELL-6:12,X=((ox-hw)/2)|0,Y=((oy-hh)/2)|0,w2=hw|0,h2=hh|0;
  f.fillStyle='#1c140c';f.fillRect(X-1,Y-1,w2+2,h2+2);f.fillStyle='#a89878';f.fillRect(X,Y,w2,h2);f.fillStyle='#c8b898';f.fillRect(X,Y,w2,1);f.fillStyle='#7c6c58';f.fillRect(X,Y+h2-1,w2,1);for(let i=3;i<(d.dx?h2:w2);i+=6){if(d.dx)f.fillRect(X,Y+i,w2,1);else f.fillRect(X+i,Y,1,h2)}
  f.fillStyle='#7a1c2c';if(d.dx)f.fillRect(X+2,Y+6,w2-4,h2-12);else f.fillRect(X+6,Y+2,w2-12,h2-4);f.fillStyle='#c8a030';if(d.dx)f.fillRect(X+3,Y+7,w2-6,1);else f.fillRect(X+7,Y+3,w2-14,1)}}
function doorsDraw(t){const inB=typeof inBuilding==='function'?inBuilding(P.x,P.y):null,gl=glowSpr(24,'255,190,100');for(const B of N.buildings||[]){const d=doorOf(B);if(!inV(d.x,d.y))continue;const px2=d.dx?0:1,py2=d.dx?1:0;
  for(const sg of[-1,1]){const lx=d.x+px2*sg*(CELL+4)-d.dx*10,ly=d.y+py2*sg*(CELL+4)-d.dy*10;FR('#000000',lx-3,ly-30,6,32);FR('#3c2c1c',lx-1,ly-28,2,30);FR('#000000',lx-5,ly-42,10,14);FR('#f8b850',lx-3,ly-40,6,10);FR('#fcf0c0',lx-1,ly-38,2,5);FR('#3c2c1c',lx-5,ly-42,10,2);
   s.globalCompositeOperation='lighter';s.globalAlpha=0.5+0.08*Math.sin(t*9+lx);s.drawImage(gl,lx-22,ly-58,44,44);s.globalAlpha=1;s.globalCompositeOperation='source-over'}
  if(inB===B||D(P.x,P.y,d.x,d.y)>340)continue;
  for(let i=0;i<3;i++){const q=((t*1.2+i/3)%1),x=d.x-d.dx*(44-q*34),y=d.y-d.dy*(44-q*34);s.globalAlpha=Math.sin(q*Math.PI);if(d.dx){FR('#000000',x-3,y-9,8,18);FR('#f8d878',x-d.dx*2,y-7,2,14);FR('#f8d878',x,y-5,2,10);FR('#f8d878',x+d.dx*2,y-2,2,4)}else{FR('#000000',x-9,y-3,18,8);FR('#f8d878',x-7,y-d.dy*2,14,2);FR('#f8d878',x-5,y,10,2);FR('#f8d878',x-2,y+d.dy*2,4,2)}}s.globalAlpha=1;
  if(D(P.x,P.y,d.x,d.y)<150)T2(L2('door','wejście'),d.x-d.dx*30,d.y-d.dy*30-(d.dx?26:d.dy<0?-34:30),'#f8d878')}}
// ---------- bonus goals stand out: a tall marker in the world and a pointer at the edge of the screen
function objTargets(){const o=[],pr=N.prisoner;if(pr&&!pr.freed&&!pr.gone)o.push({x:pr.x,y:pr.y-84,c:'#f83800',rgb:'248,56,0',gy:pr.y,n:L2('free the prisoner','uwolnij więźnia')});
 const v=(N.chests||[]).find(c=>c.vault&&!c.open);if(v){if(N.hasKey)o.push({x:v.x,y:v.y-46,c:'#f8d878',rgb:'248,216,120',gy:v.y,n:L2('open the vault','otwórz skarbiec')});else{const g=N.guards.find(g=>g.key);if(g&&g.ko<=0)o.push({x:g.x,y:g.y-(g.boss?126:108),c:'#f8d878',rgb:'248,216,120',gy:g.y,n:L2('vault key','klucz do skarbca'),soft:1})}}
 if(N.letter)o.push({x:N.letter.x,y:N.letter.y-34,c:'#a4e4fc',rgb:'164,228,252',gy:N.letter.y,n:L2('letter','list')});return o}
function objMark(o,t){if(P.layer||N.rc||!inV(o.x,o.gy))return;const k=(t*1.1)%1,b=Math.round(Math.abs(Math.sin(t*4))*6)*2,X=E2(o.x),Y=E2(o.y-b);
 if(!o.soft){s.strokeStyle=`rgba(${o.rgb},${1-k})`;s.lineWidth=3;s.beginPath();s.ellipse(X,E2(o.gy+2),18+k*34,9+k*17,0,0,TAU);s.stroke();s.globalCompositeOperation='lighter';s.globalAlpha=0.35+0.15*Math.sin(t*5);s.drawImage(glowSpr(48,o.rgb),X-50,E2(o.gy)-70,100,100);s.globalAlpha=1;s.globalCompositeOperation='source-over'}
 const z=o.soft?0.7:1;s.fillStyle='#000';s.beginPath();s.moveTo(X-9*z,Y-32*z);s.lineTo(X+9*z,Y-32*z);s.lineTo(X+9*z,Y-18*z);s.lineTo(X+18*z,Y-18*z);s.lineTo(X,Y+2);s.lineTo(X-18*z,Y-18*z);s.lineTo(X-9*z,Y-18*z);s.fill();
 s.fillStyle=o.c;s.beginPath();s.moveTo(X-6*z,Y-29*z);s.lineTo(X+6*z,Y-29*z);s.lineTo(X+6*z,Y-15*z);s.lineTo(X+12*z,Y-15*z);s.lineTo(X,Y-3*z);s.lineTo(X-12*z,Y-15*z);s.lineTo(X-6*z,Y-15*z);s.fill();s.fillStyle='rgba(255,255,255,.55)';s.fillRect(X-6*z,Y-29*z,3*z,12*z);
 if(!o.soft&&D(P.x,P.y,o.x,o.gy)<260)T2(o.n,o.x,o.y-b-44,o.c)}
function objHud(){if(P.layer||N.rc)return;for(const o of objTargets()){if(o.soft)continue;const sx=BX(o.x),sy=BY(o.gy);if(sx>6&&sx<VWW-6&&sy>34&&sy<VHH-34)continue;const cx=clamp(sx,12,VWW-12),cy=clamp(sy,56,VHH-44),a=Math.atan2(sy-cy,sx-cx),p=Math.round(Math.sin(N.time*6))*1;
  s.save();s.translate(cx+Math.cos(a)*p,cy+Math.sin(a)*p);s.rotate(a);s.fillStyle='#000';s.beginPath();s.moveTo(9,0);s.lineTo(-6,-8);s.lineTo(-6,8);s.fill();s.fillStyle=o.c;s.beginPath();s.moveTo(6,0);s.lineTo(-4,-5);s.lineTo(-4,5);s.fill();s.restore()}}
function cageDraw(pr){const x=pr.x,y=pr.y,t=N.time,wv=Math.round(Math.sin(t*3))*2;
 FR('#000000',x-26,y+0,52,12);FR('#5c5c68',x-24,y+2,48,8);FR('#8c8c98',x-24,y+2,48,2);FR('#3c3c44',x-24,y+8,48,2);
 for(let i=0;i<7;i++){FR('#000000',x-21+i*7-1,y-52,4,56);FR('#5c5c68',x-21+i*7,y-52,2,56);FR('#b0b0c0',x-21+i*7,y-52,1,56)}
 FR('#000000',x-24,y-62,48,12);FR('#7a1c1c',x-22,y-60,44,8);FR('#c83030',x-22,y-60,44,2);FR('#4a0c0c',x-22,y-54,44,2);FR('#000000',x-4,y-70,8,10);FR('#9898a8',x-2,y-68,4,6);
 FR('#000000',x-24,y-28,48,6);FR('#5c5c68',x-22,y-26,44,2);
 FR('#000000',x-6,y-30,12,12);FR(Math.floor(t*3)%2?'#f8d878':'#ac7c00',x-4,y-28,8,8);FR('#000000',x-1,y-25,2,3);
 FR('#000000',x-40,y-78,6,84);FR('#5a3818',x-38,y-76,2,80);FR('#000000',x-34,y-78+wv,20,16);FR('#a81000',x-32,y-76+wv,16,12);FR('#f83800',x-32,y-76+wv,16,3);FR('#fcfcfc',x-27,y-71+wv,6,2);FR('#fcfcfc',x-25,y-73+wv,2,6)}
