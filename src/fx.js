// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= FX: detailed sprites for vaults, windows, stairs, gallows, keys and arrows; coins that fly to the purse,
// chest light beams, knockout and alert rings, torch smoke and moths, drifting cloud shadows, sleeping Zs
const FXS={};
function fxSpr(k,w,h,f){if(FXS[k])return FXS[k];const c=mkC(w,h),x=c.getContext('2d');f((col,X,Y,W2=1,H2=1)=>{x.fillStyle=col;x.fillRect(X,Y,W2,H2)});return FXS[k]=c}
const inV=(x,y)=>x>cam.x-60&&x<cam.x+VWW*2+60&&y>cam.y-60&&y<cam.y+VHH*2+90;
const vaultSpr=o=>fxSpr('vault'+o,16,14,P=>{
 if(!o){P('#000',0,2,16,12);P('#4a4a58',1,3,14,10);P('#6c6c7c',1,3,14,2);P('#8c8c9c',2,3,12,1);P('#34343e',1,11,14,2);
  P('#24242c',4,3,2,10);P('#24242c',10,3,2,10);P('#7c7c8c',4,3,1,10);P('#7c7c8c',10,3,1,10);
  for(const[x,y]of[[2,5],[13,5],[2,10],[13,10],[7,4],[8,4]])P('#bcbcc8',x,y);
  P('#c8a030',1,8,14,1);P('#000',6,6,4,5);P('#ac7c00',7,7,2,3);P('#f8d878',7,7,1,1);P('#000',7,9,1,1)}
 else{P('#000',0,0,16,14);P('#34343e',1,1,14,5);P('#4a4a58',2,2,12,3);P('#6c6c7c',2,2,12,1);P('#24242c',1,6,14,7);P('#4a4a58',1,9,14,4);P('#6c6c7c',1,9,14,1);
  P('#ac7c00',3,6,10,3);P('#f8b800',4,6,3,2);P('#f8d878',8,6,3,1);P('#fcfcfc',5,6);P('#fcfcfc',10,7);P('#24242c',4,9,2,4);P('#24242c',10,9,2,4);P('#7c7c8c',4,9,1,4);P('#7c7c8c',10,9,1,4)}});
const winSpr=k=>fxSpr('win'+k,9,10,P=>{P('#000',0,0,9,10);P('#8c7c6c',1,1,7,8);P('#a89888',1,1,7,1);P('#5a4a3a',1,8,7,1);P('#b8a898',0,8,9,1);P('#000',0,9,9,1);
 const g=k==='lit'?['#f8b850','#fcd890','#e89030']:k==='dark'?['#1c2c4a','#5a7aa8','#14203a']:['#0c0c14','#0c0c14','#0c0c14'];
 P(g[0],2,2,5,6);P(g[1],2,2,2,2);P(g[2],5,5,2,3);P('#3c2410',4,2,1,6);P('#3c2410',2,4,5,1);
 if(k==='broken'){P('#0c0c14',4,3,1,4);P('#a4e4fc',2,2,1,2);P('#a4e4fc',6,6,1,2);P('#5a7aa8',3,7,2,1);P('#a4e4fc',5,2,2,1)}});
const dormSpr=()=>fxSpr('dorm'+N.ti,13,6,P=>{const c=['#8c6430','#6c2410','#3c4458'][N.ti]||'#6c2410',h=['#c89848','#a83c20','#5c6478'][N.ti]||'#a83c20';for(let i=0;i<5;i++){P('#000',5-i,i,3+i*2,2);P(i%2?c:h,6-i,i+1,1+i*2,1)}P('#000',0,5,13,1)});
const stairSpr=k=>fxSpr('st'+k,16,13,P=>{P('#000',0,0,16,13);
 if(k==='cellar'){P('#6c6c74',1,1,14,11);P('#8c8c94',1,1,14,1);P('#4a4a52',1,11,14,1);for(let i=0;i<4;i++){P(['#5a5a62','#44444c','#2e2e36','#14141c'][i],2+i,2+i*2,12-i*2,2);P('#000',2+i,3+i*2,12-i*2,1)}P('#000',6,10,4,2);P('#5a3818',1,1,1,11);P('#8c6034',14,1,1,11)}
 else{P('#5a3818',1,1,14,11);for(let i=0;i<5;i++){P(['#d0a060','#b88848','#a07838','#886428','#70501c'][i],2,1+i*2,12,2);P('#3c2410',2,2+i*2,12,1)}P('#3c2410',1,0,1,13);P('#3c2410',14,0,1,13);P('#c8a060',1,0,1,3);P('#c8a060',14,0,1,3);P('#7a5028',1,3,1,9);P('#7a5028',14,3,1,9)}});
const gallowsSpr=()=>fxSpr('gal',28,38,P=>{P('#000',1,31,26,7);P('#6a4a28',2,32,24,5);P('#8c6034',2,32,24,1);for(let i=0;i<5;i++)P('#3c2410',4+i*5,33,1,4);
 P('#000',4,1,5,31);P('#5a3818',5,2,3,30);P('#7a5028',5,2,1,30);P('#000',4,1,21,5);P('#5a3818',5,2,19,3);P('#7a5028',5,2,19,1);
 for(let i=0;i<6;i++){P('#000',8+i,6+i,3,1);P('#5a3818',9+i,6+i)}
 P('#c8a060',21,5,1,9);P('#000',20,14,3,1);P('#c8a060',20,15,1,3);P('#c8a060',22,15,1,3);P('#c8a060',21,18,1,1);P('#a08040',21,5,1,2)});
const keySpr=()=>fxSpr('key',9,6,P=>{P('#000',0,0,5,5);P('#000',4,1,5,4);P('#f8d878',1,1,3,3);P('#000',2,2);P('#f8b800',4,2,4,1);P('#f8b800',6,3);P('#fcfcfc',1,1)});
function fxArrow(a){const c=ARROWS[a.k].c;s.save();s.translate(E2(a.x),E2(a.y));s.rotate(a.a);s.fillStyle='#000';s.fillRect(-21,-3,26,6);s.fillStyle='#8c6034';s.fillRect(-18,-1,18,2);s.fillStyle='#c8a060';s.fillRect(-18,-1,18,1);s.fillStyle=c;s.fillRect(0,-2,4,4);s.fillStyle='#fcfcfc';s.fillRect(-20,-2,4,1);s.fillRect(-20,1,4,1);s.restore();
 if(!PREF.low&&(N.fr|0)%2===0)N.parts.push({x:a.x-Math.cos(a.a)*14,y:a.y-Math.sin(a.a)*14,vx:rnd(-6,6),vy:rnd(-6,6),t:0,T:0.25,c,s:1,g:0})}
function drawWindows(){const t=N.time;for(const w of N.windows||[]){if(!inV(w.x,w.y))continue;const k=w.broken?'broken':w.lit?'lit':'dark',ra=w.B?w.B.roofA:1;
  if(ra>0.05){s.globalAlpha=ra;DI(dormSpr(),w.x-13,w.y-40);s.globalAlpha=1}
  DI(winSpr(k),w.x-9,w.y-30);
  if(k==='lit'){const ph=(t*0.07+w.x*0.013)%1;if(ph<0.1){const sx=w.x-5+ph/0.1*7;FR('#5a3010',sx,w.y-22,3,8);FR('#5a3010',sx,w.y-25,3,3)}
   if(!PREF.low&&!NESF){s.globalCompositeOperation='lighter';s.globalAlpha=0.16+0.04*Math.sin(t*9+w.x);s.drawImage(glowSpr(24,'255,180,90'),w.x-26,w.y-46,52,52);s.globalAlpha=1;s.globalCompositeOperation='source-over'}}}
 for(const o of N.torches)if(o.fallen){FR('#000000',o.x-12,o.y-4,24,8);FR('#242424',o.x-10,o.y-2,18,4);FR('#7c7c7c',o.x-10,o.y-2,18,1);FR('#242424',o.x+8,o.y-4,4,8);FR('#503000',o.x+12,o.y,3,2)}}
function drawStairs(){for(const lv of N.layers||[]){const st=lv.stairs;if(P.layer&&P.layer.lv!==lv)continue;const B=lv.B;if(!P.layer&&B.roofA>0.5)continue;DI(stairSpr(lv.kind),st.x-16,st.y-14);
  const cel=lv.kind==='cellar',up=cel===!!P.layer,b=Math.round(Math.sin(N.time*5))*2,ax=st.x,ay=st.y-24+b;FR('#000000',ax-5,ay-2,10,8);if(up){FR('#f8d878',ax-1,ay,2,2);FR('#f8d878',ax-3,ay+2,6,2)}else{FR('#f8d878',ax-3,ay,6,2);FR('#f8d878',ax-1,ay+2,2,2)}
  if(D(P.x,P.y,st.x,st.y)<60)T2(cel?(P.layer?L2('up','w górę'):L2('cellar','piwnica')):(P.layer?L2('down','w dół'):L2('upstairs','piętro')),st.x,st.y-34,'#f8d878')}}
function drawGallows(){const p=N.gallows;if(!p||!inV(p.x,p.y))return;shadowAt(p.x,p.y+4,40);DI(gallowsSpr(),p.x-28,p.y-70)}
// ---------- moving effects
function fxS(){return N.fx||(N.fx={fly:[],rings:[],beams:[],t:0,pulse:0,sm:0})}
function fxGive(x,y,a){if(!N||mode!=='play'||PREF.low)return;const F=fxS(),n=Math.min(6,1+Math.floor(a/12));for(let i=0;i<n&&F.fly.length<40;i++)F.fly.push({x:BX(x)+rnd(-4,4),y:BY(y)-8+rnd(-4,4),t:-i*0.05,T:rnd(0.45,0.7),sx:rnd(-24,24)})}
function fxUpdate(dt){if(!N||!P)return;const F=fxS();F.t+=dt;F.pulse=Math.max(0,F.pulse-dt);
 if(F.fly.length){for(const f of F.fly){f.t+=dt;if(f.t>=f.T){f.done=1;F.pulse=0.15}}F.fly=F.fly.filter(f=>!f.done)}
 if(F.rings.length){for(const r of F.rings)r.t+=dt;F.rings=F.rings.filter(r=>r.t<r.T)}
 if(F.beams.length){for(const b of F.beams)b.t+=dt;F.beams=F.beams.filter(b=>b.t<0.9)}
 for(const g of N.guards){const ko=g.ko>0;if(ko&&g.fxKo===false){F.rings.push({x:g.x,y:g.y-20,t:0,T:0.35,c:'252,252,252',r:44});parts(g.x,g.y-24,8,'#f8d878',90,0.4);N.shake=Math.max(N.shake,2)}g.fxKo=ko;
  const al=g.state==='alert';if(al&&g.fxAl===false&&!ko)F.rings.push({x:g.x,y:g.y-30,t:0,T:0.3,c:PREF.cb?'213,94,0':'248,56,0',r:36});g.fxAl=al}
 for(const c of N.chests)if(c.open&&!c.fxO){c.fxO=1;if(c.openT<0.5){F.beams.push({x:c.x,y:c.y,t:0});if(!PREF.low)for(let i=0;i<10;i++)N.parts.push({x:c.x+rnd(-6,6),y:c.y-14,vx:rnd(-45,45),vy:rnd(-150,-70),t:0,T:rnd(0.5,0.8),c:pick(['#f8b800','#f8d878','#fcfcfc']),s:pick([1,2]),g:340})}}
 if(PREF.low||N.day)return;F.sm-=dt;if(F.sm<=0){F.sm=0.14;for(const t of N.torches){if(t.out!==0||!inV(t.x,t.y)||R()<0.5)continue;const fy=t.wall?t.y-26:t.y-32,wx=wind(t.x)*14;
   N.parts.push(R()<0.25?{x:t.x+rnd(-2,2),y:fy,vx:rnd(-14,14)+wx,vy:rnd(-50,-25),t:0,T:rnd(0.4,0.8),c:pick(['#f8b800','#f83800']),s:1,g:-10}:{x:t.x+rnd(-2,2),y:fy-4,vx:rnd(-5,5)+wx*1.5,vy:rnd(-22,-12),t:0,T:rnd(0.9,1.5),c:pick(['#4a4a52','#5c5c64','#3a3a42']),s:2,g:-4})}}}
function fxDrawWorld(){const F=fxS(),t=N.time;
 if(!PREF.low&&!NESF){const im=glowSpr(64,'0,0,12');s.globalAlpha=N.day?0.22:0.16;for(let i=0;i<5;i++){const rw=440+i*60,rh=240+i*30,cx=((i*613+t*(9+i*2))%(W+700))-350,cy=((i*397)%H)+Math.sin(t*0.05+i)*40;if(cx+rw/2<cam.x||cx-rw/2>cam.x+VWW*2||cy+rh/2<cam.y||cy-rh/2>cam.y+VHH*2)continue;s.drawImage(im,cx-rw/2,cy-rh/2,rw,rh)}s.globalAlpha=1}
 if(!PREF.low&&N.weather!=='rain'&&N.weather!=='snow'&&!N.day)for(const o of N.torches){if(o.out!==0||!inV(o.x,o.y))continue;const fy=o.wall?o.y-22:o.y-28;for(let i=0;i<2;i++){const a=t*(2.6+i)+o.ph*5+i*2.4;FR(i?'#fce0a8':'#d8c8a0',o.x+Math.cos(a)*(9+i*4)+Math.sin(t*7+i)*2,fy+Math.sin(a*1.3)*7-4,2,2)}}
 for(const g of N.guards){if(!(g.sleep>0)||g.ko>0||!inV(g.x,g.y))continue;for(let i=0;i<2;i++){const ph=(t*0.55+i*0.5+g.x*0.01)%1,x=g.x+8+ph*12+Math.sin(ph*6)*2,y=g.y-30-ph*24;s.globalAlpha=1-ph;FR('#bcd4fc',x,y,6,2);FR('#bcd4fc',x+2,y+2,2,2);FR('#bcd4fc',x,y+4,6,2)}s.globalAlpha=1}
 if(F.beams.length){s.globalCompositeOperation='lighter';const im=glowSpr(24,'255,216,120');for(const b of F.beams){const k=b.t/0.9;s.globalAlpha=(1-k)*0.7;s.drawImage(im,b.x-18-k*8,b.y-100-k*24,36+k*16,112+k*24)}s.globalAlpha=1;s.globalCompositeOperation='source-over'}
 for(const r of F.rings){const k=r.t/r.T;s.strokeStyle=`rgba(${r.c},${1-k})`;s.lineWidth=3;s.beginPath();s.ellipse(E2(r.x),E2(r.y),4+r.r*k,3+r.r*k*0.6,0,0,TAU);s.stroke()}}
function fxHud(){const F=N.fx;if(!F)return;const tx=VWW-82,ty=19;
 for(const f of F.fly){if(f.t<0)continue;const k=f.t/f.T,e=k*k,a=Math.sin(k*Math.PI),x=(lerp(f.x,tx,e)+f.sx*a*0.5)|0,y=(lerp(f.y,ty,e)-18*a)|0;s.fillStyle='#000';s.fillRect(x-2,y-2,5,5);s.fillStyle=(Math.floor(f.t*16)%2)?'#f8d878':'#f8b800';s.fillRect(x-1,y-1,3,3);s.fillStyle='#fcfcfc';s.fillRect(x-1,y-1,1,1)}
 if(F.pulse>0){s.globalAlpha=F.pulse/0.15;s.strokeStyle='#fcfcfc';s.lineWidth=1;s.strokeRect(tx-15.5,ty-7.5,31,14);s.globalAlpha=1}}
