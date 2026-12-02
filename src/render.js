// ================= RENDER: rozdzielczość konsolowa, paleta NES, 1 piksel = 2 jednostki świata
const cv=document.getElementById('cv'),ctx=cv.getContext('2d'),ov=document.getElementById('ov');
const scr=mkC(10,10),s=scr.getContext('2d',{willReadFrequently:true});
const lc=mkC(10,10),lx=lc.getContext('2d');
const tc=mkC(64,64),tx=tc.getContext('2d');
let VW=0,VH=0,DPR=1,Z=3,VWW=400,VHH=240,NESF=true;
try{NESF=localStorage.getItem('cw2-nes')!=='0'}catch(e){}
function resize(){DPR=window.devicePixelRatio||1;VW=innerWidth;VH=innerHeight;const cw=Math.round(VW*DPR),ch=Math.round(VH*DPR);cv.width=cw;cv.height=ch;Z=Math.max(1,Math.min(Math.round(ch/250),Math.floor(cw/360)));VWW=Math.ceil(cw/Z);VHH=Math.ceil(ch/Z);scr.width=VWW;scr.height=VHH;lc.width=VWW;lc.height=VHH;s.imageSmoothingEnabled=false}
addEventListener('resize',resize);
// --- paleta NES 2C02 (siatka 4x16) + LUT 15-bit; noc = przyciemnianie o rzędy palety
const NESG=['#7c7c7c','#0000fc','#0000bc','#4428bc','#940084','#a80020','#a81000','#881400','#503000','#007800','#006800','#005800','#004058','#000000','#000000','#000000',
 '#bcbcbc','#0078f8','#0058f8','#6844fc','#d800cc','#e40058','#f83800','#e45c10','#ac7c00','#00b800','#00a800','#00a844','#008888','#000000','#000000','#000000',
 '#f8f8f8','#3cbcfc','#6888fc','#9878f8','#f878f8','#f85898','#f87858','#fca044','#f8b800','#b8f818','#58d854','#58f898','#00e8d8','#787878','#000000','#000000',
 '#fcfcfc','#a4e4fc','#b8b8f8','#d8b8f8','#f8b8f8','#f8a4c0','#f0d0b0','#fce0a8','#f8d878','#d8f878','#b8f8b8','#b8f8d8','#00fcfc','#f8d8f8','#000000','#000000'];
const NESP=NESG.map(hexRGB),LUT=new Uint8Array(32768);
for(let i=0;i<32768;i++){const r=((i>>10)<<3)+4,g=(((i>>5)&31)<<3)+4,b=((i&31)<<3)+4;let best=13,bd=1e9;for(let k=0;k<64;k++){if((k&15)>=13&&k!==13&&k!==45)continue;const p=NESP[k],dr=r-p[0],dg=g-p[1],db=b-p[2],d=2*dr*dr+4*dg*dg+3*db*db;if(d<bd){bd=d;best=k}}LUT[i]=best}
const BAYR=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],BAY=BAYR.map(v=>0),BAYT=BAYR.map(v=>v/16-0.5);
function nesFilter(dimMax){const id=s.getImageData(0,0,VWW,VHH),d=id.data,ld=dimMax>0?lx.getImageData(0,0,VWW,VHH).data:null;let i=0;
 for(let y=0;y<VHH;y++){const by=(y&3)<<2;for(let x=0;x<VWW;x++,i+=4){const bi=by|(x&3),o=BAY[bi];let r=d[i]+o,g=d[i+1]+o,b=d[i+2]+o;r=r<0?0:r>255?255:r;g=g<0?0:g>255?255:g;b=b<0?0:b>255?255:b;let k=LUT[((r>>3)<<10)|((g>>3)<<5)|(b>>3)];
  if(ld){const dm=Math.floor(ld[i+3]/255*dimMax+0.5+BAYT[bi]*0.25);if(dm>0){const col=k&15;if(col>=13&&k!==45)k=13;else{const nr=(k>>4)-dm;if(nr>=0)k=(nr<<4)|(k===45?0:col);else if(nr===-1&&((x+y)&1))k=k===45?0:col;else k=13}}}
  const p=NESP[k];d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2]}}s.putImageData(id,0,0)}
const FONT='8px Pyl',FONT2='16px Pyl';
function T(str,x,y,col,o){o=o||{};s.font=o.big?FONT2:FONT;s.textAlign=o.al||'left';s.textBaseline='alphabetic';x=Math.round(x);y=Math.round(y);
 s.fillStyle=o.olc||'#000000';const k=o.big?2:1;s.fillText(str,x-k,y);s.fillText(str,x+k,y);s.fillText(str,x,y-k);s.fillText(str,x,y+k);
 s.fillStyle=col||'#fce0a8';s.fillText(str,x,y)}
function tw(str,big){s.font=big?FONT2:FONT;return s.measureText(str).width}
const BX=x=>Math.round((x-cam.x)/2),BY=y=>Math.round((y-cam.y)/2);
function scrSpace(f){s.save();s.setTransform(1,0,0,1,0,0);f();s.restore()}
const dirKey=a=>{const c=Math.cos(a),sn=Math.sin(a);return Math.abs(c)>Math.abs(sn)*1.1?(c>0?'r':'l'):(sn>0?'d':'u')};
const PATS={};
function pat(key,col,dens,world){const k=key+(world?'w':'');if(PATS[k])return PATS[k];const c=mkC(4,4),x=c.getContext('2d');x.fillStyle=col;const pts=dens===-1?[[0,0]]:dens===2?[[0,0],[2,0],[1,1],[3,1],[0,2],[2,2],[1,3],[3,3]]:dens===1?[[0,0],[2,2],[1,3],[3,1]]:[[0,0],[2,2]];for(const [a,b] of pts)x.fillRect(a,b,1,1);const p=s.createPattern(c,'repeat');if(world&&p.setTransform)p.setTransform(new DOMMatrix([2,0,0,2,0,0]));return PATS[k]=p}
function panel(x,y,w,h,gold){x|=0;y|=0;s.fillStyle='#000000';s.fillRect(x-1,y-1,w+2,h+2);s.fillStyle=gold?'#ac7c00':'#7c7c7c';s.fillRect(x,y,w,h);s.fillStyle='#000000';s.fillRect(x+1,y+1,w-2,h-2);s.fillStyle='#202048';s.fillRect(x+2,y+2,w-4,h-4);s.fillStyle=gold?'#f8d878':'#bcbcbc';s.fillRect(x,y,w,1);s.fillRect(x,y,1,h)}
function bar(x,y,w,h,k,col,bg){x|=0;y|=0;s.fillStyle='#000000';s.fillRect(x-1,y-1,w+2,h+2);s.fillStyle=bg||'#381830';s.fillRect(x,y,w,h);s.fillStyle=col;s.fillRect(x,y,Math.round(w*clamp(k,0,1)),h);s.fillStyle='rgba(255,255,255,.5)';s.fillRect(x,y,Math.round(w*clamp(k,0,1)),1)}
let SILVER=null;
// --- rysowanie w przestrzeni świata (transform 0.5)
const E2=v=>Math.round(v/2)*2;
function DI(img,x,y){s.drawImage(img,E2(x),E2(y),img.width*2,img.height*2)}
function FR(col,x,y,w,h){s.fillStyle=col;s.fillRect(E2(x),E2(y),Math.max(2,E2(w)),Math.max(2,E2(h)))}
function shadowAt(x,y,w){const W2=E2(w);s.fillStyle='rgba(0,0,0,.4)';s.fillRect(E2(x-W2/2)+2,E2(y)-2,W2-4,Math.max(4,E2(w*0.3))+4);s.fillRect(E2(x-W2/2),E2(y),W2,Math.max(4,E2(w*0.3)))}
function charFrame(e,moving,step){return moving?[1,0,3,0][Math.floor(e.anim/(step||9))%4]:0}
function drawGuard(g){
 if(g.type==='eye'){shadowAt(g.x,g.y+2,22);DI(SPR.eyeBase,g.x-13,g.y-26);const c=g.state==='alert'?'#f83800':g.sus>0.3?'#f8b800':'#0078f8';FR(c,g.x-2+Math.cos(g.dir)*2,g.y-20+Math.sin(g.dir)*2,4,4);return}
 const set=SPR[g.type],lying=g.ko>0||g.sleep>0||g.trip>0;
 if(lying){shadowAt(g.x,g.y+2,g.r*2.4);const img=set.ko;DI(img,g.x-img.width,g.y-img.height-2);
  if(g.ko>0&&!g.down)for(let i=0;i<3;i++){const a=N.time*4+i*2.1;FR('#f8d878',g.x+Math.cos(a)*10,g.y-14+Math.sin(a)*4,2,2)}
  return}
 const big=g.boss,fr=charFrame(g,g.mv,big?12:9),k=g.spin>0?['d','r','u','l'][Math.floor(N.time*12)%4]:dirKey(g.dir);let img=set[k][fr];
 if(g.flash>0)img=set.white||img;
 const foot=big?44:g.type==='dog'?22:30,bob=!g.mv&&((N.time+g.ph)%1.2<0.6)?2:0,dz=g.doze>0?2:0;
 shadowAt(g.x,g.y+4,g.r*(big?1.7:1.5));
 DI(img,g.x-img.width,g.y+6-foot+bob+dz);
 if(g.purse>0&&g.type!=='dog'){DI(PURSE,g.x+(k==='l'?-14:6),g.y-8);if(((N.time+g.ph)%1.4)<0.15)DI(SPARK[2],g.x+(k==='l'?-14:6),g.y-12)}
}
function heroImg(face,anim,moving,sneak){const set=heroSprites(G.ci,G.ch.c);return set[dirKey(face)][moving?[1,0,3,0][Math.floor(anim/(sneak?6:9))%4]:0]}
function drawHero(x,y,face,alpha,anim,moving,sneak){
 const img=heroImg(face,anim,moving,sneak);s.globalAlpha=alpha;shadowAt(x,y+4,18);
 DI(img,x-img.width,y+6-30+(sneak?2:0)+(!moving&&(N.time%1.2)<0.6?2:0));
 const sack=Math.min(4,Math.floor(Math.sqrt(G.carried)*0.35));if(sack>0){const sx=x+(dirKey(face)==='l'?4:-12),sy=y-12;FR('#000000',sx-2,sy-2,sack*2+6,sack*2+6);FR('#ac7c00',sx,sy,sack*2+2,sack*2+2);FR('#f8b800',sx,sy,2,sack*2)}
 s.globalAlpha=1;
}
function drawTorch(t){
 const x=t.x,y=t.y;
 if(t.wall){FR('#242424',x-2,y-8,4,8);FR('#7c7c7c',x-4,y-10,8,2)}
 else{FR('rgba(0,0,0,.4)',x-6,y+2,12,4);FR('#242424',x-2,y-14,4,18);FR('#7c7c7c',x-2,y-14,2,18);FR('#242424',x-6,y-16,12,4);FR('#7c7c7c',x-6,y-16,12,2);FR('#545454',x-4,y+2,8,2)}
 const fy=t.wall?y-24:y-30;
 if(t.out===0)DI(FIRE[Math.floor(N.time*10+t.ph*3)%4],x-5,fy);
 else{FR('#503000',x-2,fy+12,4,2);if((N.time*3+t.ph)%1<0.5)FR('#f83800',x,fy+12,2,2)}
}
function drawCritter(c){
 if(c.k==='rat'){const img=CRIT.rat[c.wait>0?0:Math.floor(c.anim/4)%2];s.save();if(c.vx<0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}DI(img,c.x-6,c.y-4);s.restore()}
 else if(c.k==='cat'){const img=c.sit>0?CRIT.catS:CRIT.catW[Math.floor(c.anim/6)%2];s.save();if(c.vx<0&&c.sit<=0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}shadowAt(c.x,c.y+2,12);DI(img,c.x-img.width,c.y-img.height*2+4);s.restore()}
 else if(c.k==='frog'){const img=CRIT.frog[c.hop>0?1:0];DI(img,c.x-5,c.y-6-(c.hop>0?Math.sin(c.hop/0.35*Math.PI)*8:0))}
}
function drawWorld(){
 const sx=cam.x/2,sy=cam.y/2,fw=W/2,fh=H/2;
 scrSpace(()=>{const x0=Math.max(0,sx),y0=Math.max(0,sy),w=Math.min(fw,sx+VWW)-x0,h=Math.min(fh,sy+VHH)-y0;if(w>0&&h>0)s.drawImage(N.floorCv,x0,y0,w,h,x0-sx,y0-sy,w,h)});
 for(const m of N.moss){s.globalAlpha=Math.min(1,m.t/1.5);s.fillStyle=pat('moss','#58d854',1,1);s.beginPath();s.arc(m.x,m.y,m.r,0,TAU);s.fill();s.globalAlpha=1}
 const h=N.hide,p=(Math.sin(N.time*2.4)+1)/2;
 for(let i=0;i<h.w;i+=12){const on=((i/12+Math.floor(N.time*6))%2)===0;const c=on?'#58f898':'#008888';FR(c,h.x+i,h.y,6,2);FR(c,h.x+h.w-i-6,h.y+h.h-2,6,2);FR(c,h.x,h.y+h.h-i-6,2,6);FR(c,h.x+h.w-2,h.y+i,2,6)}
 for(const c of N.candles){for(let i=0;i<c.n;i++){const X=c.x+i*6-c.n*3,Y=c.y-(i%2)*2;FR('#fcfcfc',X,Y-8,2,8);FR(((N.time*8+c.ph+i)%2)<1?'#f8d878':'#e45c10',X,Y-12,2,4)}}
 for(const n of N.noises){const k=n.t/0.7,r=n.r*(0.25+0.75*k),st=Math.max(10,Math.floor(r*0.25));s.globalAlpha=0.7*(1-k);const col=n.kind==='distract'?'#58f898':n.kind==='pick'?'#f8d878':'#fcfcfc';for(let i=0;i<st;i++){const a=i/st*TAU+n.t;FR(col,n.x+Math.cos(a)*r,n.y+Math.sin(a)*r,2,2)}s.globalAlpha=1}
 for(const l of N.loot){const b=Math.round(Math.sin(N.time*4+l.ph)*1.5)*2;
  if(l.k==='gem'){shadowAt(l.x,l.y+3,8);DI(GEM[l.hue],l.x-7,l.y-14+b);if(((N.time*0.8+l.ph)%1)<0.15)DI(SPARK[Math.floor(N.time*20)%4],l.x-4,l.y-18+b)}
  else if(l.k==='purse')DI(PURSE,l.x-7,l.y-10);
  else{if(!SILVER)SILVER=COIN.map(c=>silC(c,'#bcbcbc'));DI((l.k==='silver'?SILVER:COIN)[Math.floor(N.time*8+l.ph)%4],l.x-7,l.y-10+(b>>1))}}
 for(const c of N.crit)if(c.k==='rat'||c.k==='frog')drawCritter(c);
 const L=[];
 for(const o of N.obs)L.push({y:o.y+o.h,f:()=>DI(o.spr.c,o.spr.dx,o.spr.dy)});
 const inB=P&&mode!=='menu'&&P.inBush?N.bushes.find(b=>D(P.x,P.y,b.x,b.y)<b.r):null;
 for(const b of N.bushes)L.push({y:b===inB?P.y+1:b.y+4,f:()=>{s.globalAlpha=b===inB?0.55:1;const sw=Math.sin(N.time*1.6+b.sway)>0.85?2:0;DI(b.spr,b.x-b.spr.width+sw,b.y-b.spr.height-4);s.globalAlpha=1}});
 for(const c of N.chests)L.push({y:c.y+4,f:()=>{shadowAt(c.x,c.y+4,24);DI(CHEST[c.open&&c.openT>0.1?1:0],c.x-14,c.y-18);if(!c.open&&((N.time+c.x)%2)<0.12)DI(SPARK[2],c.x+4,c.y-20)}});
 for(const t of N.torches)L.push({y:t.y+(t.wall?-50:2),f:()=>drawTorch(t)});
 for(const g of N.guards)L.push({y:g.y+(g.ko>0||g.sleep>0?-4:0),f:()=>drawGuard(g)});
 for(const c of N.crit)if(c.k==='cat')L.push({y:c.y,f:()=>drawCritter(c)});
 for(const dc of N.decoys)L.push({y:dc.y,f:()=>{drawHero(dc.x,dc.y,Math.atan2(dc.vy,dc.vx),(Math.floor(N.time*20)%2?0.4:0.7),dc.anim,true,false)}});
 if(mode!=='menu'){
  for(const g of N.ghosts){const set=heroSprites(G.ci,G.ch.c);s.globalAlpha=0.5*(1-g.t/0.25);DI(set.sil,g.x-set.sil.width,g.y-24);s.globalAlpha=1}
  const a=P.inHide?0.6:P.invis>0?0.35:1,bl=P.inv>0&&Math.floor(N.time*14)%2;
  L.push({y:P.y,f:()=>drawHero(P.x,P.y,P.face,bl?a*0.3:a,P.anim,P.moving,P.sneak)});
 }
 L.sort((a,b)=>a.y-b.y);for(const e of L)e.f();
 for(const sm of N.smokes){const k=sm.t/sm.T;for(let i=0;i<9;i++){const a=i/9*TAU+N.time*0.4+sm.seed,rr=sm.r*(0.35+0.1*Math.sin(N.time*2+i));s.globalAlpha=Math.min(1,k*2);s.fillStyle=pat('smoke'+(i%2),i%2?'#bcbcbc':'#7c7c7c',2,1);s.beginPath();s.arc(E2(sm.x+Math.cos(a)*sm.r*0.45),E2(sm.y-6+Math.sin(a)*sm.r*0.35),rr,0,TAU);s.fill()}s.globalAlpha=1}
 for(const p of N.proj){const k=p.t/p.T,x=lerp(p.x0,p.x1,k),y=lerp(p.y0,p.y1,k);
  if(p.k==='stone'){const hh=Math.sin(k*Math.PI)*26;FR('#000000',x-4,y-hh-4,8,8);FR('#bcbcbc',x-2,y-hh-2,4,4)}
  else if(p.k==='rat'){DI(CRIT.rat[Math.floor(p.t*12)%2],x-6,y-4)}
  else{const a=Math.atan2(p.y1-p.y0,p.x1-p.x0);for(let i=0;i<6;i++)FR(i<1?(p.k==='dart'?'#f878f8':'#3cbcfc'):i>4?'#fcfcfc':'#ac7c00',x-Math.cos(a)*i*2,y-Math.sin(a)*i*2,2,2)}}
 for(const sw of N.swings){const k=sw.t/0.2;for(let i=0;i<5;i++){const a=sw.a-0.9+1.8*(i/4)*k;FR('#fcfcfc',sw.x+Math.cos(a)*18,sw.y-8+Math.sin(a)*14,2,2)}}
 for(const p of N.parts){s.globalAlpha=Math.min(1,(1-p.t/p.T)*1.5);FR(p.c,p.x,p.y,p.s*2,p.s*2)}s.globalAlpha=1;
}
function collectLights(){
 const ls=[],tm=torchMul();
 for(const t of N.torches){if(t.out!==0)continue;const f=0.94+Math.sin(N.time*9+t.ph)*0.03+Math.sin(N.time*23+t.ph*2)*0.02;ls.push({x:t.x,y:t.y-6,rad:t.rad*tm*f,i:0.97,sh:1})}
 for(const g of N.guards)if(g.lantern&&g.ko<=0&&g.sleep<=0)ls.push({x:g.x+Math.cos(g.dir)*9,y:g.y+Math.sin(g.dir)*9,rad:g.lantern,i:0.88,sh:1});
 if(mode!=='menu')ls.push({x:P.x,y:P.y-6,rad:110,i:0.62,sh:0});
 for(const l of N.loot)if(l.k==='gem')ls.push({x:l.x,y:l.y-4,rad:26,i:0.5,sh:0});
 for(const c of N.candles)ls.push({x:c.x,y:c.y-6,rad:48,i:0.55,sh:0});
 ls.push({x:N.hide.x+55,y:N.hide.y+55,rad:100,i:0.55,sh:0});
 if(mode==='menu')ls.push({x:cam.x+VWW,y:cam.y+VHH,rad:700,i:0.35,sh:0});
 return ls;
}
function renderLight(){
 const d=N.th.dark;
 lx.globalCompositeOperation='source-over';lx.clearRect(0,0,VWW,VHH);lx.fillStyle=NESF?'#000000':`rgba(${d[0]},${d[1]},${d[2]},0.8)`;lx.fillRect(0,0,VWW,VHH);
 for(const L of collectLights()){
  const sx=Math.round((L.x-cam.x)/2),sy=Math.round((L.y-cam.y)/2),sr=Math.round(L.rad/2);
  if(sx+sr<0||sy+sr<0||sx-sr>VWW||sy-sr>VHH)continue;
  const size=sr*2+2;if(tc.width<size||tc.height<size){tc.width=Math.max(tc.width,size);tc.height=Math.max(tc.height,size)}
  tx.globalCompositeOperation='source-over';tx.clearRect(0,0,size+2,size+2);
  const g=tx.createRadialGradient(sr,sr,0,sr,sr,sr),I=L.i;
  [[0,I],[0.45,I],[0.451,I*0.75],[0.7,I*0.75],[0.701,I*0.45],[0.88,I*0.45],[0.881,I*0.18],[1,0]].forEach(([o,a])=>g.addColorStop(o,`rgba(0,0,0,${a})`));
  tx.fillStyle=g;tx.fillRect(0,0,size,size);
  if(L.sh){tx.globalCompositeOperation='destination-out';tx.fillStyle='#000';
   for(const o of N.obs){if(o.x>L.x+L.rad||o.x+o.w<L.x-L.rad||o.y>L.y+L.rad||o.y+o.h<L.y-L.rad)continue;
    const cs=[[o.x,o.y],[o.x+o.w,o.y],[o.x+o.w,o.y+o.h],[o.x,o.y+o.h]].map(c=>[(c[0]-L.x)/2+sr,(c[1]-L.y)/2+sr]);
    for(let k=0;k<4;k++){const a=cs[k],b=cs[(k+1)%4];tx.beginPath();tx.moveTo(a[0],a[1]);tx.lineTo(b[0],b[1]);tx.lineTo(sr+(b[0]-sr)*40,sr+(b[1]-sr)*40);tx.lineTo(sr+(a[0]-sr)*40,sr+(a[1]-sr)*40);tx.closePath();tx.fill()}}
   tx.globalCompositeOperation='source-over';tx.fillStyle=g;for(const o of N.obs){if(L.y<o.y+o.h*0.5||o.x>L.x+L.rad||o.x+o.w<L.x-L.rad||o.y-60>L.y+L.rad||o.y+o.h<L.y-L.rad)continue;const r=o.spr;tx.fillRect((r.dx-L.x)/2+sr,(r.dy-L.y)/2+sr,r.c.width,r.c.height-(o.h>>2))}}
  lx.globalCompositeOperation='destination-out';lx.drawImage(tc,0,0,size,size,sx-sr,sy-sr,size,size);
 }
}
function occluded(x,y,hw,hh){for(const o of N.obs){if(o.y+o.h<=y)continue;const r=o.spr,w=r.c.width*2,h=r.c.height*2;if(x+hw>r.dx&&x-hw<r.dx+w&&y+6>r.dy&&y-hh<r.dy+h)return true}return false}
function bubble(e,txt2,a){const bx=BX(e.x),top=BY(e.y-(e.boss?52:e.k?18:e===P?34:e.type==='dog'?26:36));const w=Math.ceil(tw(txt2))+6,x0=Math.round(clamp(bx-w/2,2,VWW-w-2)),y0=top-12;
 s.globalAlpha=a;s.fillStyle='#000000';s.fillRect(x0-1,y0-1,w+2,13);s.fillStyle='#fcfcfc';s.fillRect(x0,y0,w,11);s.fillStyle='#000000';s.fillRect(bx-1,y0+11,3,2);s.fillStyle='#fcfcfc';s.fillRect(bx,y0+11,1,1);
 s.font=FONT;s.textAlign='left';s.fillStyle=e===P?'#008888':'#000000';s.fillText(txt2,x0+3,y0+9);s.globalAlpha=1}
function drawGlows(){
 s.globalCompositeOperation='lighter';
 const glow=(x,y,r,c,a)=>{const g=s.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(0.5,`rgba(${c},${a*0.5})`);g.addColorStop(1,`rgba(${c},0)`);s.fillStyle=g;s.fillRect(x-r,y-r,r*2,r*2)};
 for(const t of N.torches)if(t.out===0)glow(t.x,t.y-14,t.rad*torchMul()*0.5,'255,140,50',0.18);
 for(const g of N.guards)if(g.lantern&&g.ko<=0&&g.sleep<=0)glow(g.x,g.y-6,g.lantern*0.5,'255,210,120',0.14);
 for(const c of N.candles)glow(c.x,c.y-7,26,'255,180,80',0.22);
 if(N.ti===2){if(!N.beams)N.beams=[0,1,2].map(i=>({x:250+i*480+rnd(-80,80),c:['255,80,80','80,140,255','255,210,90'][i]}));for(const b of N.beams){s.fillStyle=`rgba(${b.c},${0.06+0.02*Math.sin(N.time*0.7+b.x)})`;s.beginPath();s.moveTo(b.x,BW);s.lineTo(b.x+40,BW);s.lineTo(b.x+260,H*0.7);s.lineTo(b.x+180,H*0.7);s.closePath();s.fill()}}
 for(const a of N.amb){const k=Math.min(1,a.t,a.T-a.t);if(a.k==='ember'){s.fillStyle=`rgba(255,${120+((a.t*200)%80|0)},40,${k})`;s.fillRect(E2(a.x),E2(a.y),2,2)}else if(a.k==='fly'){if(Math.sin(N.time*3+a.ph)>0.2){s.fillStyle=`rgba(220,255,120,${k})`;s.fillRect(E2(a.x),E2(a.y),2,2)}}else{s.fillStyle=`rgba(220,210,190,${k*0.35})`;s.fillRect(E2(a.x),E2(a.y),2,2)}}
 // ćmy przy pochodniach
 for(const t of N.torches)if(t.out===0){for(let i=0;i<2;i++){const a=N.time*(2.2+i)+t.ph*3+i*3;s.fillStyle='rgba(252,224,168,0.9)';s.fillRect(E2(t.x+Math.cos(a)*(12+i*6)),E2(t.y-26+Math.sin(a*1.3)*8),2,2)}}
 s.globalCompositeOperation='source-over';
}
function drawOverlays(){
 // ptaki / nietoperze
 for(const c of N.crit)if(c.k==='bird'||c.k==='bat'){const img=CRIT[c.k][Math.floor(N.time*(c.k==='bat'?14:8))%2];if(c.k==='bird'){s.globalAlpha=0.35;FR('#000000',c.x,c.y+60,6,2);s.globalAlpha=1}s.save();if(c.vx<0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}DI(img,c.x-6,c.y-4);s.restore()}
 // stożki wzroku
 for(const g of N.guards){if(g.ko>0||g.sleep>0||g.trip>0)continue;
  const rng=g.range*(1+0.08*N.alv)*(1+N.dawn*0.3)*(g.doze>0?0.35:1),fov=g.doze>0?g.fov*0.4:g.fov,n=18;s.beginPath();s.moveTo(g.x,g.y-4);
  for(let i=0;i<=n;i++){const a=g.dir-fov/2+fov*i/n,ex=g.x+Math.cos(a)*rng,ey=g.y+Math.sin(a)*rng;let tm=1;for(const o of N.obs){const t=segRect(g.x,g.y,ex,ey,o);if(t>=0&&t<tm)tm=t}s.lineTo(g.x+(ex-g.x)*tm,g.y+(ey-g.y)*tm)}
  s.closePath();const al=g.state==='alert',su=g.sus>0.3||g.state==='sus'||g.state==='search';
  s.fillStyle=al?pat('cA','#f83800',1,1):su?pat('cS','#f8b800',0,1):pat('cP','#fce0a8',-1,1);s.fill();
  if(g.smell&&mode==='play'){const r=g.smell*visMul(),st=Math.floor(r*0.2);for(let i=0;i<st;i++){const a=i/st*TAU+N.time*0.5;FR('rgba(248,184,0,.6)',g.x+Math.cos(a)*r,g.y+Math.sin(a)*r,2,2)}}
 }
 // postacie widoczne w mroku (słabiej)
 if(mode!=='menu'&&!P.inHide){const set=heroSprites(G.ci,G.ch.c);if((occluded(P.x,P.y,11,24)||P.inBush)&&P.invis<=0)DI(set.silS,P.x-set.silS.width,P.y-24)}
 scrSpace(()=>{
  // znacznik gracza
  if(mode!=='menu'){const bx=BX(P.x),by=BY(P.y-34);const big=N.markT>0;const bob=Math.floor(N.time*4)%2;
   if(big){const k=(N.time*1.2)%1,r=Math.round(8+k*28);s.globalAlpha=1-k;s.fillStyle='#58f898';for(let i=0;i<24;i++){const a=i/24*TAU;s.fillRect(Math.round(bx+Math.cos(a)*r),Math.round(BY(P.y)+Math.sin(a)*r*0.7),2,2)}s.globalAlpha=1;T('TY',bx,by-8-bob,'#58f898',{al:'center',big:true})}
   const c=big?'#58f898':'#58f898';s.globalAlpha=big?1:0.75;s.fillStyle='#000000';s.fillRect(bx-3,by-1-bob,7,4);s.fillRect(bx-2,by+2-bob,5,2);s.fillRect(bx-1,by+3-bob,3,2);s.fillStyle=c;s.fillRect(bx-2,by-bob,5,1);s.fillRect(bx-1,by+1-bob,3,1);s.fillRect(bx,by+2-bob,1,1);s.globalAlpha=1}
  for(const g of N.guards){
   const bx=BX(g.x),top=BY(g.y-(g.boss?48:g.type==='eye'?30:g.type==='dog'?22:32));
   if(g.ko>0||g.sleep>0){if(g.sleep>0||g.down){const z=(N.time*1.2)%1;T('z',bx+4,top+4-z*6,'#f878f8');T('Z',bx+7,top-1-((z+0.5)%1)*6,'#f878f8')}continue}
   if(g.doze>0){const z=(N.time*1.2)%1;T('z',bx+5,top+2-z*6,'#b8b8f8')}
   if(g.sus>0.02&&g.state!=='alert')bar(bx-6,top-3,12,1,g.sus,'#f8b800','#503000');
   const ic2=g.state==='alert'?'!':(g.state==='sus'||g.state==='search')?'?':'';
   if(ic2&&!g.say){const pop=g.iconT>1.1?Math.round((g.iconT-1.1)*12):0;T(ic2,bx,top-5-pop,ic2==='!'?'#f83800':'#f8b800',{al:'center',big:true})}
   if(g.maxHp&&g.type!=='eye'&&(g.hp<g.maxHp||D(g.x,g.y,P.x,P.y)<150)){const n=g.maxHp,w=n*3;for(let i=0;i<n;i++){s.fillStyle='#000000';s.fillRect(bx-(w>>1)+i*3-1,top+1,4,4);s.fillStyle=i<g.hp?'#f83800':'#545454';s.fillRect(bx-(w>>1)+i*3,top+2,2,2)}}
   if(g.pick>0)bar(bx-8,BY(g.y)+6,16,2,g.pick,'#58f898','#004058');
   if(g.boss)T(N.heart>=3?'Serce skradzione':`Serce ${N.heart}/3`,bx,BY(g.y)+16,'#f87858',{al:'center'});
  }
  for(const c of N.chests)if(!c.open&&c.prog>0)bar(BX(c.x)-8,BY(c.y)+5,16,2,c.prog,'#58f898','#004058');
  for(const b of N.bubbles){if(b.e&&(b.e.x!==undefined)&&b.t>0.05)bubble(b.e,b.s,1)}
  for(const t of N.texts){if(t.t>1.0&&Math.floor(t.t*12)%2)continue;T(t.s,BX(t.x),BY(t.y),t.c,{al:'center',big:t.big})}
 });
}
// ---------- HUD (piksele bufora)
function gem(x,y,v){const c=v<0.15?'#202048':v<0.45?'#008888':v<0.7?'#58f898':'#fcfcfc';const rows=[1,3,5,7,9,7,5,3,1];s.fillStyle='#000000';rows.forEach((w,i)=>s.fillRect(x-(w>>1)-1,y+i-5,w+2,1));s.fillStyle='#bcbcbc';s.fillRect(x-5,y-1,1,1);s.fillRect(x+5,y-1,1,1);s.fillStyle=c;rows.forEach((w,i)=>s.fillRect(x-(w>>1),y+i-4,w,1));s.fillStyle='#fcfcfc';s.fillRect(x-1,y-2,1,1)}
function chipBox(x,y,w,txt2,col,dk){s.fillStyle='#000000';s.fillRect(x-1,y-1,w+2,11);s.fillStyle=dk;s.fillRect(x,y,w,9);s.fillStyle=col;s.fillRect(x,y,w,8);T(txt2,x+w/2,y+8,'#fcfcfc',{al:'center'})}
function drawHUD(){
 const left=Math.max(0,N.dur-N.time),cx=VWW>>1;
 panel(3,3,92,28);
 const mh=maxHp(),hk=clamp(G.hp/mh,0,1);bar(7,7,62,5,hk,'#f83800','#381830');s.fillStyle='#000000';for(let i=1;i<mh&&mh<=30;i++)s.fillRect(7+Math.round(62*i/mh),7,1,5);
 s.drawImage(HEART,73,5);T(`${fmt(Math.max(0,G.hp))}`,82,13,'#fcfcfc');
 bar(7,16,84,2,G.xp/xpNeed(),'#58f898','#004058');T(`Poz. ${G.lvl}${G.pendingLv?' +'+G.pendingLv:''}`,7,28,'#bcbcbc');
 panel(cx-30,3,60,26,true);
 T(`Noc ${G.wave}/12`,cx,12,'#bcbcbc',{al:'center'});T(String(Math.ceil(left)),cx,27,left<10?'#f8b800':'#fce0a8',{al:'center',big:true});
 if(N.curse)T(CU[N.curse].n,cx,39,'#f878f8',{al:'center'});
 const rw=122,rx=VWW-rw-3;panel(rx,3,rw,40);
 s.drawImage(COIN[0],rx+4,6);T(`Sejf ${Math.floor(G.bank)}`,rx+14,12,'#f8d878');
 const ct=String(Math.floor(G.carried)),cw2=Math.max(22,Math.ceil(tw(ct))+6);chipBox(rx+4,17,cw2,ct,'#0058f8','#0000bc');T('×',rx+8+cw2,25,'#fcfcfc');const mt=fmt2(G.mult),mw=Math.max(22,Math.ceil(tw(mt))+6);chipBox(rx+15+cw2,17,mw,mt,'#f83800','#a81000');
 bar(rx+4,31,rw-8,3,N.alarm/100,N.alarm>66?'#f83800':N.alarm>33?'#e45c10':'#f8b800','#381830');s.fillStyle='#000000';for(const k of [0.34,0.67])s.fillRect(rx+4+Math.round((rw-8)*k),31,1,3);
 T(N.alv?`Alarm ${N.alv}: łupy +${N.alv*15}%`:'Alarm',rx+4,42,'#bcbcbc');
 if(N.obj&&!N.tip){const o=N.obj,v=o.o.end?(N.st.spotted===0?'trwa':'przepadł'):`${Math.min(o.n,Math.floor(o.o.v()*10)/10)}/${o.n}`;const t=`${o.o.t(o.n)}: ${N.objDone?'gotowe':v}`;T(t,VWW-4,54,N.objDone?'#58f898':'#fce0a8',{al:'right'})}
 G.tal.forEach((id,i)=>{const x=VWW-4-(G.tal.length-i)*14,y=VHH-20;s.fillStyle='#000000';s.fillRect(x-1,y-1,14,18);s.fillStyle=RARC[TL[id].r];s.fillRect(x,y,12,16);s.fillStyle='#000000';s.fillRect(x+1,y+1,10,14);s.drawImage(icon(TL[id].ic[0],TL[id].ic[1]),0,0,12,12,x+1,y+3,10,10)});
 const gy=VHH-(touchMode?56:18);gem(cx,gy,P.vis);
 T(P.inHide?'w kryjówce':P.sneak?'skradasz się':P.inBush?'w krzakach':P.vis<0.15?'w mroku':P.vis<0.45?'w półcieniu':'widać cię!',cx,gy+14,P.vis>0.45?'#f8b800':'#bcbcbc',{al:'center'});
 let gx=4;const gyy=VHH-20-(touchMode?40:0);
 for(const gd of G.gadgets){const d=GD[gd.id];s.fillStyle='#000000';s.fillRect(gx-1,gyy-1,18,18);s.fillStyle=gd.flash>0?'#fcfcfc':TIERC[gd.t];s.fillRect(gx,gyy,16,16);s.fillStyle='#000000';s.fillRect(gx+1,gyy+1,14,14);s.drawImage(icon(gd.id),gx+2,gyy+2);
  if(!d.passive&&gd.cd>0.15){const mx2=d.cd[gd.t]*cdMul(),k=clamp(gd.cd/mx2,0,1),hh=Math.round(14*k);s.fillStyle='rgba(0,0,0,.65)';s.fillRect(gx+1,gyy+15-hh,14,hh)}gx+=18}
 if(!touchMode){const k=clamp(P.dashCd/(P.dashMax||2.6),0,1),kh=clamp(P.hitCd/0.6,0,1);panel(gx+2,gyy,34,16);T(G.f.blink?'Błysk':'Skok',gx+19,gyy+8,k>0?'#545454':'#58f898',{al:'center'});bar(gx+5,gyy+11,28,1,1-k,'#58f898','#004058');panel(gx+40,gyy,30,16);T('Cios',gx+55,gyy+8,kh>0?'#545454':'#f87858',{al:'center'});T('E',gx+55,gyy+15,'#7c7c7c',{al:'center'})}
 if(N.cash){const c=N.cash,t=c.t,y=48;const ch=Math.floor(c.chips*Math.min(1,t/0.4)),mm=c.m*Math.min(1,Math.max(0,(t-0.35)/0.4)),tot=Math.floor(c.total*Math.min(1,Math.max(0,(t-0.8)/0.5)));
  if(t<1.8||Math.floor(t*10)%2){panel(cx-62,y,124,26,true);chipBox(cx-58,y+4,34,String(ch),'#0058f8','#0000bc');T('×',cx-20,y+12,'#fcfcfc');chipBox(cx-14,y+4,28,fmt2(mm),'#f83800','#a81000');T('=',cx+18,y+12,'#fcfcfc');T(String(tot),cx+40,y+14+(t>0.8&&t<1?1:0),'#f8d878',{al:'center',big:true});T('do sejfu',cx,y+23,'#bcbcbc',{al:'center'})}}
 const hx=BX(N.hide.x+55),hy=BY(N.hide.y+55);
 if(hx<0||hy<0||hx>VWW||hy>VHH){const a=Math.atan2(hy-VHH/2,hx-VWW/2),ex=Math.round(clamp(VWW/2+Math.cos(a)*VWW,10,VWW-10)),ey=Math.round(clamp(VHH/2+Math.sin(a)*VHH,60,VHH-30));const on=G.carried>20||N.hasHeart||N.dawn>0;const tri=(r,c)=>{s.fillStyle=c;s.beginPath();s.moveTo(ex+Math.cos(a)*r,ey+Math.sin(a)*r);s.lineTo(ex+Math.cos(a+2.4)*r,ey+Math.sin(a+2.4)*r);s.lineTo(ex+Math.cos(a-2.4)*r,ey+Math.sin(a-2.4)*r);s.closePath();s.fill()};tri(7,'#000000');tri(5,on&&Math.floor(N.time*3)%2?'#58f898':'#008888')}
 if(N.msg){const a=Math.min(1,N.msg.t*2,(N.msg.T-N.msg.t)*4+0.2);if(a>0.3){const pop=(N.msg.T-N.msg.t)<0.12?2:0;T(N.msg.s,cx,Math.round(VHH*0.32)-pop,N.msg.c,{al:'center',big:true})}}
 if(N.tip){const w=Math.min(VWW-10,Math.ceil(tw(N.tip.s))+10),ty=N.obj?60:50;panel(cx-w/2,ty,w,14);T(N.tip.s,cx,ty+10,'#fce0a8',{al:'center'})}
 if(touchMode){const toL=(x,y)=>[x*DPR/Z,y*DPR/Z];for(const [b,lab,on] of [[btnDash(),G.f.blink?'Błysk':'Skok',P.dashCd<=0],[btnSneak(),'Skrad.',sneakToggle],[btnHit(),'Cios',P.hitCd<=0]]){const[x,y]=toL(b.x,b.y),r=b.r*DPR/Z;s.fillStyle='#000000';s.beginPath();s.arc(x,y,r+1,0,TAU);s.fill();s.fillStyle=on?'#008888':'#202048';s.beginPath();s.arc(x,y,r,0,TAU);s.fill();T(lab,x,y+3,'#fce0a8',{al:'center'})}
  if(touch.id!==null){const[ox2,oy2]=toL(touch.ox,touch.oy),[tx2,ty2]=toL(touch.x,touch.y),R2=50*DPR/Z;s.strokeStyle='#bcbcbc';s.beginPath();s.arc(ox2,oy2,R2,0,TAU);s.stroke();const dx=tx2-ox2,dy=ty2-oy2,l=Math.hypot(dx,dy),k=Math.min(1,R2/(l||1));s.fillStyle='#58f898';s.beginPath();s.arc(ox2+dx*k,oy2+dy*k,R2*0.4,0,TAU);s.fill()}}
}
function render(){
 if(!N){ctx.fillStyle='#000';ctx.fillRect(0,0,cv.width,cv.height);return}
 let tx2,ty2;if(mode==='menu'){tx2=W/2+Math.cos(N.time*0.05)*420;ty2=H/2+Math.sin(N.time*0.07)*260}else{tx2=P.x+(P.moving?Math.cos(P.face)*30:0);ty2=P.y+(P.moving?Math.sin(P.face)*20:0)}
 const k=mode==='menu'?1:0.12;cam.fx=lerp(cam.fx,tx2,k);cam.fy=lerp(cam.fy,ty2,k);
 const vw=VWW*2,vh=VHH*2;
 let cx=vw>=W?E2((W-vw)/2):clamp(E2(cam.fx-vw/2),0,W-vw),cy=vh>=H?E2((H-vh)/2):clamp(E2(cam.fy-vh/2),0,H-vh);
 if(N.shake>0){cx+=E2(rnd(-N.shake,N.shake));cy+=E2(rnd(-N.shake,N.shake))}
 cam.x=cx;cam.y=cy;
 s.setTransform(1,0,0,1,0,0);s.fillStyle='#000000';s.fillRect(0,0,VWW,VHH);
 s.setTransform(0.5,0,0,0.5,-cx/2,-cy/2);drawWorld();drawGlows();
 s.setTransform(1,0,0,1,0,0);if(N.dawn>0){s.fillStyle=`rgba(255,160,110,${N.dawn*0.12})`;s.fillRect(0,0,VWW,VHH)}
 renderLight();
 if(NESF)nesFilter(lerp(curse('full')?1.7:2.3,0.8,N.dawn));else s.drawImage(lc,0,0);
 s.setTransform(0.5,0,0,0.5,-cx/2,-cy/2);drawOverlays();
 s.setTransform(1,0,0,1,0,0);
 if(mode!=='menu'&&N.danger>0.02&&Math.floor(N.time*6)%2){s.fillStyle='#f83800';s.globalAlpha=N.danger;s.fillRect(0,0,VWW,2);s.fillRect(0,VHH-2,VWW,2);s.fillRect(0,0,2,VHH);s.fillRect(VWW-2,0,2,VHH);s.globalAlpha=1}
 if(mode==='play'||mode==='pause'||(mode==='trans'&&G))drawHUD();
 if(TR)drawIris();
 ctx.imageSmoothingEnabled=false;ctx.drawImage(scr,0,0,VWW*Z,VHH*Z);
}
function drawIris(){
 const k=clamp(TR.t/TR.T,0,1),maxR=Math.hypot(VWW,VHH),r=TR.k==='in'?maxR*k*k:maxR*(1-k)*(1-k);
 const px2=clamp(BX(TR.x),0,VWW),py2=clamp(BY(TR.y),0,VHH);
 s.fillStyle='#000';s.beginPath();s.rect(0,0,VWW,VHH);s.arc(px2,py2,Math.max(0,Math.round(r)),0,TAU,true);s.fill('evenodd');
 if(TR.title&&k<0.85&&TR.k==='in'){if(k<0.6||Math.floor(k*20)%2){T(TR.title,VWW/2,VHH/2-6,'#fce0a8',{al:'center',big:true});if(TR.sub)T(TR.sub,VWW/2,VHH/2+12,TR.subc||'#f878f8',{al:'center'})}}
}
