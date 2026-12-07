// Heist Fever: Last Light (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= DRAW: the night, the horde, the HUD
const WALK=[1,4,20,3,5,21],RUN=[14,15,16,17,18,19];
let FSPR={},GROUND=null,GLOW=null,vigC=null,HOUND=null;
function initSprites(){initGfx();
 const B=(k,s,sc)=>{FSPR[k]=buildCharSprites('sv_'+k,s,false,sc||0,true)};
 B('skel',{race:'skel',helm:'none',weapon:'sword',metal:'#8c7458',trim:'#6a5a40',belt:0});
 B('gob',{race:'gob',team:'#4a6a2a',trim:'#d0d0e0',cloth:'#4a3a2a',weapon:'dagger',goggles:1});
 B('cult',{team:'#3a1030',cloth:'#2a0c24',robe:1,helm:'hood',hoodC:'#4a1438',eyes:'#f83800',weapon:'staff',belt:0});
 B('guard',unitSpec('guard',0,0));B('orc',orcSpec(0,0));B('orc2',orcSpec(1,1));B('capt',unitSpec('captain',2,0));
 B('taker',unitSpec('captain',1,0),2);B('seer',{team:'#20103a',cloth:'#180c2c',robe:1,helm:'hood',hoodC:'#2c1450',eyes:'#7ff5d2',weapon:'staff',belt:0,trim:'#7ff5d2'},2);
 B('inq',unitSpec('boss',0,0),2);B('reaper',{team:'#101010',cloth:'#181818',robe:1,helm:'hood',hoodC:'#0c0c0c',eyes:'#f8d878',weapon:'staff',belt:0,trim:'#f8d878',cloak:1},2);
 HOUND=houndSet('wolf');buildGround()}
const heroSet=()=>heroSprites(HEROES[G?G.hi:0].ci,CHARS[HEROES[G?G.hi:0].ci].c);
const white=c=>c._w||(c._w=silC(c,'#fcfcfc')),goldS=c=>c._g||(c._g=silC(c,'#f8d878')),mintS=c=>c._m||(c._m=silC(c,'#7ff5d2'));

function buildGround(){const S=256;GROUND=mkC(S,S);const x=GROUND.getContext('2d');let seed=7;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;
 // soft blotches of moss and trodden earth, wrapped so the tile repeats seamlessly
 const val=new Float32Array(S*S),bl=[];for(let i=0;i<26;i++)bl.push([r()*S,r()*S,18+r()*40,r()<0.55?1:-1]);
 for(let y=0;y<S;y++)for(let i=0;i<S;i++){let v=0;for(const[bx0,by0,rr,sg]of bl){let dx=Math.abs(i-bx0),dy=Math.abs(y-by0);dx=Math.min(dx,S-dx);dy=Math.min(dy,S-dy);const d=Math.hypot(dx,dy)/rr;if(d<1)v+=sg*(1-d*d)}val[y*S+i]=v}
 const id=x.createImageData(S,S);const PAL=[[24,22,20],[30,27,24],[22,32,24],[26,40,28],[32,50,32]];
 for(let y=0;y<S;y++)for(let i=0;i<S;i++){const bay=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(y&3)*4+(i&3)]/16;let k=Math.floor(2+val[y*S+i]*1.6+bay-0.5+(r()-0.5)*0.6);k=Math.max(0,Math.min(4,k));const c=PAL[k],o=(y*S+i)*4;id.data[o]=c[0];id.data[o+1]=c[1];id.data[o+2]=c[2];id.data[o+3]=255}
 x.putImageData(id,0,0);
 for(let i=0;i<260;i++){const px=r()*S|0,py=r()*S|0;if(val[py*S+px]<-0.2)continue;x.fillStyle=r()<0.5?'#2c4a2c':'#3a5c34';x.fillRect(px,py,1,2);x.fillRect(px+2,py+1,1,1)}
 for(let i=0;i<18;i++){const px=r()*S|0,py=r()*S|0,w=4+r()*5|0,h=3+r()*2|0;x.fillStyle='#2a2830';x.fillRect(px,py,w,h);x.fillStyle='#3a3842';x.fillRect(px,py,w,1);x.fillStyle='#121014';x.fillRect(px,py+h,w,1)}
 GLOW=mkC(64,64);const g=GLOW.getContext('2d'),gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(248,152,56,0.55)');gr.addColorStop(0.4,'rgba(248,120,40,0.18)');gr.addColorStop(1,'rgba(248,120,40,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)}
const hash=(i,j)=>{let h=(i*374761393+j*668265263)^0x5bf03635;h=(h^(h>>>13))*1274126177;return((h^(h>>>16))>>>0)/4294967296};
function drawDecor(s,ox,oy){const C=80,i0=Math.floor(ox/C)-1,i1=Math.floor((ox+VW)/C)+1,j0=Math.floor(oy/C)-1,j1=Math.floor((oy+VH)/C)+1,L2=[];
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const h=hash(i,j);if(h>0.42)continue;const x=Math.round(i*C+hash(j,i)*60-ox),y=Math.round(j*C+hash(i+7,j)*60-oy),k=Math.floor(h*100)%7;
  if(k===0){s.fillStyle='#3a3a48';s.fillRect(x-4,y-10,8,10);s.fillRect(x-3,y-12,6,2);s.fillStyle='#50505e';s.fillRect(x-4,y-10,8,1);s.fillStyle='#24242e';s.fillRect(x-1,y-8,2,5);s.fillRect(x-3,y-6,6,1);s.fillStyle='#0a0c0a';s.fillRect(x-5,y,10,2)}
  else if(k===1){const f=FIRE[((Math.floor(TIME*8)+i)%4+4)%4];s.fillStyle='#3a2a1c';s.fillRect(x-1,y-14,2,14);s.fillStyle='#5a4a30';s.fillRect(x-3,y-15,6,2);s.drawImage(f,x-f.width/2,y-15-f.height);L2.push([x,y-18])}
  else if(k===2){s.fillStyle='#1e3a1e';s.fillRect(x-6,y-6,12,6);s.fillRect(x-4,y-8,8,2);s.fillStyle='#2c522a';s.fillRect(x-5,y-7,4,2);s.fillRect(x+1,y-5,3,2)}
  else if(k===3){s.fillStyle='#d8d0b8';s.fillRect(x-3,y-1,6,1);s.fillRect(x-1,y-3,1,5);s.fillStyle='#a8a090';s.fillRect(x+2,y,3,2)}
  else if(k===4){s.fillStyle='#4a3420';s.fillRect(x-5,y-8,10,8);s.fillStyle='#6a4a2c';s.fillRect(x-5,y-8,10,1);s.fillRect(x-5,y-4,10,1);s.fillStyle='#2a1c10';s.fillRect(x-5,y,10,1)}
  else if(k===5){s.fillStyle='#10161a';s.fillRect(x-7,y-2,14,4);s.fillStyle='#1c3a4a';s.fillRect(x-6,y-1,12,2)}}
 return L2}

// eight facings: the rig paints front, back and side; diagonals put the front or back torso on the striding side legs
const DIRS=['r','dr','d','dl','l','ul','u','ur'];
function dir8(vx,vy){if(Math.abs(vx)+Math.abs(vy)<0.01)return null;const a=Math.atan2(vy,vx);return DIRS[((Math.round(a/(Math.PI/4))%8)+8)%8]}
function dirArr(set,k){if(set[k])return set[k];const top=k[0]==='d'?set.d:set.u,leg=k[1]==='r'?set.r:set.l,dx=k[1]==='r'?1:-1;
 set[k]=top.map((c,i)=>{const L0=leg[i]||leg[0],h=c.height,sc=Math.max(1,Math.round(h/36)),cut=h-9*sc,o=mkC(c.width,h),x=o.getContext('2d');
  x.drawImage(L0,0,cut,L0.width,h-cut,0,cut,L0.width,h-cut);x.drawImage(c,0,0,c.width,cut,dx*sc,0,c.width,cut);return o});return set[k]}
function spr(set,key,ph,moving,fast){const arr=dirArr(set,key||'d'),f=moving?(fast?RUN:WALK)[Math.floor(ph)%6]:0;return arr[f]||arr[0]}
function houndImg(key,ph){const v=key[0]==='u'||key[0]==='d'?(key.length===1?key:null):null;
 if(v){const a=HOUND[v];return a[Math.floor(ph/2)%a.length]}const side=key.includes('l')?HOUND.l.run:HOUND.r.run;return side[Math.floor(ph)%side.length]}
function txt(s,t,x,y,c,al,big){s.font=(big?16:8)+'px Pyl';s.textAlign=al||'left';s.textBaseline='top';s.fillStyle='#000';for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1]])s.fillText(t,x+a,y+b);s.fillStyle=c||'#efe6cc';s.fillText(t,x,y)}
function bar(s,x,y,w,h,k,c,bg){s.fillStyle='#000';s.fillRect(x-1,y-1,w+2,h+2);s.fillStyle=bg||'#2a2630';s.fillRect(x,y,w,h);s.fillStyle=c;s.fillRect(x,y,Math.round(w*Math.max(0,Math.min(1,k))),h)}

function draw(){const s=bx;s.imageSmoothingEnabled=false;
 if(!G||!P||mode==='menu'||mode==='hero'){drawMenuBg(s);blit();return}
 const sh=SAVE.shake?SHAKE:0;cam.x+=(P.x-cam.x)*0.2;cam.y+=(P.y-8-cam.y)*0.2;
 const ox=Math.round(cam.x-VW/2+rnd(-sh,sh)*0.5),oy=Math.round(cam.y-VH/2+rnd(-sh,sh)*0.5);
 // ground
 const gs=GROUND.width;for(let x=-((ox%gs)+gs)%gs;x<VW;x+=gs)for(let y=-((oy%gs)+gs)%gs;y<VH;y+=gs)s.drawImage(GROUND,x,y);
 const lights=drawDecor(s,ox,oy);
 // the force field and the level-up shockwave
 if(P.field>0||mode==='hand'){const k=mode==='hand'?1:Math.min(1,P.field/0.5),r=FIELD_R*(mode==='hand'?1:Math.min(1,P.field/0.4+0.35)),cx0=P.x-ox,cy0=P.y-8-oy;
  s.globalAlpha=0.12*k;s.fillStyle='#3cbcfc';s.beginPath();s.arc(cx0,cy0,r,0,7);s.fill();s.globalAlpha=(0.55+0.25*Math.sin(TIME*12))*k;s.strokeStyle='#a8e4fc';s.beginPath();s.arc(cx0,cy0,r,0,7);s.stroke();
  for(let i=0;i<14;i++){const a=TIME*2.2+i/14*Math.PI*2;s.fillStyle=i%2?'#fcfcfc':'#3cbcfc';s.fillRect(Math.round(cx0+Math.cos(a)*r),Math.round(cy0+Math.sin(a)*r),2,2)}s.globalAlpha=1}
 for(const f of FX)if(f.k==='wave'){const q=1-f.life/f.t0,r=20+q*110;s.globalAlpha=1-q;s.strokeStyle='#a8e4fc';s.lineWidth=3;s.beginPath();s.arc(f.x-ox,f.y-oy,r,0,7);s.stroke();s.lineWidth=1;s.globalAlpha=1}
 // aura under everything
 if(G.w.aura){const q=wstat('aura',G.w.aura),cx0=P.x-ox,cy0=P.y-4-oy;s.globalAlpha=0.16;s.fillStyle='#f85020';s.beginPath();s.ellipse(cx0,cy0,q.r,q.r*0.8,0,0,7);s.fill();s.globalAlpha=1;
  for(let i=0;i<18;i++){const a=TIME*1.6+i/18*Math.PI*2;s.fillStyle=i%3?'#f87818':'#f8d878';s.fillRect(Math.round(cx0+Math.cos(a)*q.r),Math.round(cy0+Math.sin(a)*q.r*0.8),2,2)}}
 // thorn telegraphs and bursts, smoke
 for(const f of FX){const x=f.x-ox,y=f.y-oy;
  if(f.k==='thorn'){const k=1-f.life/f.t0;if(!f.hit){s.strokeStyle='#58d854';s.globalAlpha=0.6;s.setLineDash([2,2]);s.beginPath();s.ellipse(x,y,f.r,f.r*0.7,0,0,7);s.stroke();s.setLineDash([]);s.globalAlpha=1}
   else{const n=7;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+f.x,rr=f.r*0.6*(0.4+((i*37)%10)/10),px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*0.7,h=Math.round(14*Math.min(1,f.life*4));s.fillStyle='#1e6a1e';s.beginPath();s.moveTo(px-3,py);s.lineTo(px,py-h);s.lineTo(px+3,py);s.fill();s.fillStyle='#68d860';s.fillRect(Math.round(px),Math.round(py-h),1,3)}}}
  if(f.k==='smoke'){const k=1-f.life/f.t0;s.globalAlpha=Math.min(0.7,f.life);for(let i=0;i<22;i++){const a=i*2.4,rr=f.r*(0.2+0.8*((i*7)%10)/10)*Math.min(1,k*3);s.fillStyle=i%2?'#8c8c98':'#5c5c68';s.beginPath();s.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr*0.7-k*10,8+i%5,0,7);s.fill()}s.globalAlpha=1}}
 // pickups
 for(const g of GEMS){const x=Math.round(g.x-ox),y=Math.round(g.y-oy+Math.sin(TIME*4+g.x)*1);if(x<-10||y<-10||x>VW+10||y>VH+10)continue;
  if(g.t==='xp'){const im=GEM[g.big||g.v>=10?'#f878f8':g.v>=3?'#58f898':'#3cbcfc'];s.drawImage(im,x-im.width/2,y-im.height)}
  else if(g.t==='gold'){const im=COIN[Math.floor(TIME*8+g.x)%4];s.drawImage(im,x-im.width/2,y-im.height)}
  else if(g.t==='food'){s.fillStyle='#a83c2c';s.fillRect(x-4,y-5,7,5);s.fillStyle='#e8e0c8';s.fillRect(x+2,y-4,3,2)}
  else if(g.t==='vac'){const im=icon('magnet');s.drawImage(im,x-im.width/2,y-im.height)}}
 // chests with their locks
 for(const c of CHESTS){const x=Math.round(c.x-ox),y=Math.round(c.y-oy),im=CHEST[0];
  if(c.tier>1){s.globalAlpha=0.35+0.2*Math.sin(TIME*5);s.fillStyle=c.tier===3?'#f83800':'#f8d878';s.beginPath();s.ellipse(x,y-2,16,7,0,0,7);s.fill();s.globalAlpha=1}
  s.drawImage(im,x-im.width,y-im.height*2,im.width*2,im.height*2);if(c.flash>0){s.globalAlpha=0.7;s.drawImage(white(im),x-im.width,y-im.height*2,im.width*2,im.height*2);s.globalAlpha=1}
  if(P.pick===c){const b=beatInfo(),pulse=1-b.ph;s.strokeStyle='#000';s.lineWidth=4;s.beginPath();s.arc(x,y-im.height,18,0,7);s.stroke();
   s.strokeStyle='#7ff5d2';s.lineWidth=2;s.beginPath();s.arc(x,y-im.height,18,-Math.PI/2,-Math.PI/2+Math.PI*2*c.prog);s.stroke();
   s.globalAlpha=Math.max(0,pulse);s.strokeStyle='#f8d878';s.lineWidth=1;s.beginPath();s.arc(x,y-im.height,18+pulse*10,0,7);s.stroke();s.globalAlpha=1;s.lineWidth=1;
   txt(s,T('pickHint'),x,y+6,'#7ff5d2','center')}}
 // sorted actors
 const A=[];for(const e of E){const x=e.x-ox,y=e.y-oy;if(x>-40&&x<VW+40&&y>-60&&y<VH+40)A.push(e)}A.push(P);A.sort((a,b)=>a.y-b.y);
 for(const e of A){if(e===P){drawHero(s,ox,oy);continue}
  const x=Math.round(e.x-ox),y=Math.round(e.y-oy);s.fillStyle='rgba(0,0,0,0.35)';s.beginPath();s.ellipse(x,y,e.r+2,3,0,0,7);s.fill();
  const key=e.stun>0?(e.dk||'d'):(e.dk=dir8(e.vx||0,e.vy||0)||e.dk||'d');let im;if(e.spr==='hound')im=houndImg(key,TIME*12+e.ph);else{const fast=e.k==='gob';im=spr(FSPR[e.spr],key,TIME*(fast?11:8)+e.ph,!(e.stun>0),fast)}
  if(e.elite){s.globalAlpha=0.5+0.3*Math.sin(TIME*6);s.drawImage(goldS(im),x-im.width/2-1,y-im.height+3);s.drawImage(goldS(im),x-im.width/2+1,y-im.height+3);s.globalAlpha=1}
  if(e.reaper){s.globalAlpha=0.85}
  s.drawImage(im,x-im.width/2,y-im.height+3);if(e.fl>0){s.globalAlpha=e.boss||e.elite?0.45:0.85;s.drawImage(white(im),x-im.width/2,y-im.height+3)}s.globalAlpha=1;
  if(e.stun>0){for(let i=0;i<3;i++){const a=TIME*5+i*2.1;s.fillStyle='#f8d878';s.fillRect(Math.round(x+Math.cos(a)*6),Math.round(y-im.height+4+Math.sin(a)*2),2,2)}}
  if((e.elite||e.boss)&&e.hp<e.mhp)bar(s,x-12,y-im.height,24,2,e.hp/e.mhp,'#f83800')}
 // projectiles
 for(const b of B){const x=b.x-ox,y=b.y-oy;if(b.k==='knife'){const a=Math.atan2(b.vy,b.vx);s.strokeStyle='#000';s.lineWidth=3;s.beginPath();s.moveTo(x-Math.cos(a)*5,y-Math.sin(a)*5);s.lineTo(x+Math.cos(a)*4,y+Math.sin(a)*4);s.stroke();s.strokeStyle='#e0e8f0';s.lineWidth=1;s.stroke();s.fillStyle='#8c6a3c';s.fillRect(Math.round(x-Math.cos(a)*5),Math.round(y-Math.sin(a)*5),2,2)}
  else{const im=COIN[Math.floor(TIME*14)%4];s.drawImage(im,Math.round(x-im.width/2),Math.round(y-im.height/2))}}
 for(const b of EB){const x=Math.round(b.x-ox),y=Math.round(b.y-oy);s.fillStyle='rgba(216,0,204,0.35)';s.fillRect(x-3,y-3,7,7);s.fillStyle='#f878f8';s.fillRect(x-1,y-1,3,3);s.fillStyle='#fcfcfc';s.fillRect(x,y,1,1)}
 if(hasJ('raven')&&P.rx!==undefined){const x=Math.round(P.rx-ox),y=Math.round(P.ry-oy),w=Math.floor(TIME*10)%2;s.fillStyle='#000';s.fillRect(x-2,y-1,5,3);s.fillRect(x-5+w,y-2-w,3,2);s.fillRect(x+3-w,y-2-w,3,2);s.fillStyle='#f8b800';s.fillRect(x+3,y,2,1)}
 for(const f of FX)if(f.k==='bit'){s.fillStyle=f.c;s.fillRect(Math.round(f.x-ox),Math.round(f.y-oy),2,2)}
 // torch light and the night
 s.globalCompositeOperation='lighter';for(const[x,y]of lights){s.globalAlpha=0.8+0.2*Math.sin(TIME*9+x);s.drawImage(GLOW,x-32,y-28)}s.globalAlpha=1;s.globalCompositeOperation='source-over';
 for(const t of TXT){s.globalAlpha=Math.min(1,t.life*3);txt(s,t.t,Math.round(t.x-ox),Math.round(t.y-oy),t.c,'center');s.globalAlpha=1}
 if(G.rule&&G.rule.id==='fog')fogMask(s,P.x-ox,P.y-8-oy);
 vignette(s);
 // off-screen pointers to chests and the boss
 const pts=CHESTS.map(c=>[c.x,c.y,c.tier===1?'#f8d878':'#f83800']);for(const e of E)if(e.boss)pts.push([e.x,e.y,'#d800cc']);
 for(const[x0,y0,c]of pts){const x=x0-ox,y=y0-oy;if(x>8&&x<VW-8&&y>20&&y<VH-8)continue;const a=Math.atan2(y-VH/2,x-VW/2),px=Math.max(10,Math.min(VW-10,x)),py=Math.max(26,Math.min(VH-26,y));
  s.save();s.translate(px,py);s.rotate(a);s.fillStyle='#000';s.beginPath();s.moveTo(7,0);s.lineTo(-4,-5);s.lineTo(-4,5);s.fill();s.fillStyle=c;s.beginPath();s.moveTo(5,0);s.lineTo(-3,-3);s.lineTo(-3,3);s.fill();s.restore()}
 hud(s);blit()}
function drawHero(s,ox,oy){const set=heroSet(),x=Math.round(P.x-ox),y=Math.round(P.y-oy);
 for(const f of FX)if(f.k==='ghost'){s.globalAlpha=f.life*2;const im=dirArr(set,f.dk||'r')[14];s.drawImage(mintS(im),Math.round(f.x-ox-im.width/2),Math.round(f.y-oy-im.height+3));s.globalAlpha=1}
 s.fillStyle='rgba(0,0,0,0.4)';s.beginPath();s.ellipse(x,y,7,3,0,0,7);s.fill();
 const arr=dirArr(set,P.dk||'d'),im=P.dash>0?arr[16]:P.moving?arr[RUN[Math.floor(P.anim)%6]]:arr[0];
 if(P.inv>0&&P.dash<=0&&Math.floor(TIME*20)%2)s.globalAlpha=0.4;s.drawImage(im,x-im.width/2,y-im.height+3);s.globalAlpha=1}
function fogMask(s,x,y){const g=s.createRadialGradient(x,y,30,x,y,120);g.addColorStop(0,'rgba(4,3,8,0)');g.addColorStop(1,'rgba(4,3,8,0.94)');s.fillStyle=g;s.fillRect(0,0,VW,VH)}
function vignette(s){if(!vigC||vigC.width!==VW||vigC.height!==VH){vigC=mkC(VW,VH);const x=vigC.getContext('2d'),g=x.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*0.35,VW/2,VH/2,Math.max(VW,VH)*0.72);g.addColorStop(0,'rgba(8,4,20,0)');g.addColorStop(1,'rgba(8,4,20,0.6)');x.fillStyle=g;x.fillRect(0,0,VW,VH)}s.drawImage(vigC,0,0)}
function blit(){cx.drawImage(buf,0,0,VW*SC,VH*SC)}

function hud(s){const sc=score(),need=xpNeed();
 bar(s,0,0,VW,3,G.xp/need,'#3cbcfc','#101828');txt(s,T('lv')+' '+G.lvl,VW-4,4,'#3cbcfc','right');
 // health, dash, smoke, gold
 const mh=P.st.hp;bar(s,6,8,70,6,P.hp/mh,P.hp/mh<0.34?'#f83800':'#d82800');txt(s,Math.ceil(P.hp)+'/'+mh,80,7,'#ff7a5e');
 for(let i=0;i<P.st.dashes;i++){const on=i<P.dashC;s.fillStyle='#000';s.fillRect(6+i*9,18,8,6);s.fillStyle=on?'#7ff5d2':'#2a3a3a';s.fillRect(7+i*9,19,6,4);if(!on&&i===P.dashC){s.fillStyle='#3c8c80';s.fillRect(7+i*9,19,Math.round(6*P.dashT/2.2),4)}}
 txt(s,T('smoke')+' '+P.smoke,8+P.st.dashes*9,17,'#bcbcbc');txt(s,'$'+G.gold,6,27,'#f8d878');
 if(P.streak>=3){const k=streakK();txt(s,T('streak')+' '+P.streak+'  ×'+k.toFixed(2),6,37,P.streak>=25?'#f8d878':'#efe6cc');bar(s,6,47,50,2,P.streakT/2.6,'#f8d878')}
 // timer and blind
 const t=Math.max(0,Math.ceil(G.T)),tm=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
 txt(s,G.watch?T('watchName'):tm,VW/2,7,G.watch?'#ff5a4e':G.T<10?'#f8d878':'#efe6cc','center',1);
 txt(s,T('ante')+' '+G.ante+' · '+L(BLINDS[G.blind].n)+(G.rule?' · '+L(G.rule.n):''),VW/2,25,BLINDS[G.blind].c,'center');
 // score: chips × mult against the target
 const w=118,x0=VW-w-6,y0=14;s.fillStyle='rgba(10,8,16,0.85)';s.fillRect(x0-2,y0-2,w+4,36);
 txt(s,T('score'),x0+2,y0,'#a8a090');txt(s,fmtN(sc),x0+w-2,y0,G.reached?'#58d854':'#efe6cc','right');
 bar(s,x0+2,y0+10,w-4,3,sc/G.target,G.reached?'#58d854':'#f8b800');txt(s,'/ '+fmtN(G.target),x0+w-2,y0+14,'#a8a090','right');
 const xm=jx();s.fillStyle='#1c48a8';s.fillRect(x0+2,y0+24,48,9);s.fillStyle='#b02010';s.fillRect(x0+60,y0+24,56,9);
 txt(s,fmtN(G.chips),x0+26,y0+25,'#fcfcfc','center');txt(s,'×',x0+55,y0+25,'#efe6cc','center');txt(s,(Math.round(G.mult*10)/10)+(xm>1?'×'+xm:''),x0+88,y0+25,'#fcfcfc','center');
 // weapons and jokers
 let wx=6;for(const id in G.w){const im=icon(WEAP[id].ico);s.fillStyle='rgba(10,8,16,0.8)';s.fillRect(wx-1,VH-19,18,18);s.drawImage(im,wx+1,VH-17);txt(s,G.w[id]+'',wx+16,VH-10,SUITS[WEAP[id].suit]?SUITS[WEAP[id].suit].c:'#efe6cc','right');wx+=20}
 let jx0=VW-6-G.jokers.length*18;for(const j of G.jokers){const im=icon(JI[j.id].ico);s.fillStyle='rgba(10,8,16,0.8)';s.fillRect(jx0-1,VH-19,17,18);s.strokeStyle=JRC[JI[j.id].rar];s.strokeRect(jx0-0.5,VH-18.5,16,17);s.drawImage(im,jx0+2,VH-16);jx0+=18}
 const boss=E.find(e=>e.boss);if(boss){bar(s,VW/2-80,40,160,4,boss.hp/boss.mhp,'#d800cc');txt(s,boss.name,VW/2,46,'#f878f8','center')}
 if(G.watch&&Math.floor(TIME*3)%2){s.strokeStyle='#f83800';s.lineWidth=2;s.strokeRect(1,1,VW-2,VH-2);s.lineWidth=1}
 if(BANNER){const k=BANNER.t/BANNER.t0,a=Math.min(1,BANNER.t*2,(1-k)*8);s.globalAlpha=a;s.fillStyle='rgba(4,3,8,0.75)';s.fillRect(0,VH*0.3-6,VW,BANNER.b?36:24);txt(s,BANNER.a,VW/2,VH*0.3-2,'#f8d878','center',1);if(BANNER.b)txt(s,BANNER.b,VW/2,VH*0.3+17,'#efe6cc','center');s.globalAlpha=1}}

// title screen background: the horde parading under the moon
let MENU_T=0;
function drawMenuBg(s){MENU_T+=1/60;const gs=GROUND.width,o=Math.floor(MENU_T*12);for(let x=-(o%gs);x<VW;x+=gs)for(let y=0;y<VH;y+=gs)s.drawImage(GROUND,x,y);
 const savedT=TIME;TIME=MENU_T;drawDecor(s,o,0);
 s.fillStyle='#e8e0c8';s.beginPath();s.arc(VW*0.78,VH*0.22,22,0,7);s.fill();s.fillStyle='#c8c0a8';s.fillRect(Math.round(VW*0.78)-8,Math.round(VH*0.22)-6,5,4);
 const keys=['skel','gob','skel','cult','orc','skel','guard','gob','orc2','skel'];
 keys.forEach((k,i)=>{const set=FSPR[k],x=((i*58-MENU_T*30)%(VW+120)+VW+120)%(VW+120)-60,y=VH*0.72+(i%3)*12;const im=spr(set,'l',MENU_T*(k==='gob'?11:8)+i,true,k==='gob');s.drawImage(im,Math.round(x),Math.round(y-im.height))});
 const h=heroSet(),im=h.r[RUN[Math.floor(MENU_T*11)%6]];s.drawImage(im,Math.round(VW*0.22),Math.round(VH*0.72-im.height+6));
 TIME=savedT;vignette(s);s.fillStyle='rgba(4,3,8,0.35)';s.fillRect(0,0,VW,VH)}
