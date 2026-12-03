// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= RENDER: console resolution, NES palette, 1 pixel = 2 world units
const cv=document.getElementById('cv'),ctx=cv.getContext('2d'),ov=document.getElementById('ov');
const scr=mkC(10,10),s=scr.getContext('2d');
const lc=mkC(10,10),lx=lc.getContext('2d');
const tc=mkC(64,64),tx=tc.getContext('2d');
let VW=0,VH=0,DPR=1,Z=3,VWW=400,VHH=240,NESF=false;
try{NESF=localStorage.getItem('hf-classic')==='1'}catch(e){}
const lc2=mkC(10,10),l2=lc2.getContext('2d');
function resize(){DPR=window.devicePixelRatio||1;VW=innerWidth;VH=innerHeight;const cw=Math.round(VW*DPR),ch=Math.round(VH*DPR);Z=Math.max(1,Math.min(Math.round(ch/250),Math.floor(cw/360)));VWW=Math.ceil(cw/Z);VHH=Math.ceil(ch/Z);cv.width=VWW;cv.height=VHH;cv.style.width=(VWW*Z/DPR)+'px';cv.style.height=(VHH*Z/DPR)+'px';scr.width=VWW;scr.height=VHH;lc.width=VWW;lc.height=VHH;lc2.width=VWW;lc2.height=VHH;s.imageSmoothingEnabled=false}
addEventListener('resize',resize);
// --- NES 2C02 palette (4x16 grid) + 15-bit LUT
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
function quantC(c){if(!c||!c.width)return c;const x=c.getContext('2d'),id=x.getImageData(0,0,c.width,c.height),d=id.data;for(let i=0;i<d.length;i+=4){if(d[i+3]<8)continue;const p=NESP[LUT[((d[i]>>3)<<10)|((d[i+1]>>3)<<5)|(d[i+2]>>3)]];d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2]}x.putImageData(id,0,0);return c}
const FONT='8px Pyl',FONT2='16px Pyl';
function T(str,x,y,col,o){str=tr(str);o=o||{};s.font=o.big?FONT2:FONT;s.textBaseline='alphabetic';const w=s.measureText(str).width;if(o.al==='center')x-=w/2;else if(o.al==='right')x-=w;s.textAlign='left';x=Math.round(x);y=Math.round(y);
 s.fillStyle=o.olc||'#000000';const k=o.big?2:1;s.fillText(str,x-k,y);s.fillText(str,x+k,y);s.fillText(str,x,y-k);s.fillText(str,x,y+k);
 s.fillStyle=col||'#fce0a8';s.fillText(str,x,y)}
function wrapT(str,max){str=tr(str);const words=str.split(' '),out=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(tw(t)>max&&cur){out.push(cur);cur=w}else cur=t}if(cur)out.push(cur);return out}
function tw(str,big){s.font=big?FONT2:FONT;return Math.ceil(s.measureText(tr(str)).width)}
const BX=x=>Math.round((x-cam.x)/2),BY=y=>Math.round((y-cam.y)/2);
function scrSpace(f){s.save();s.setTransform(1,0,0,1,0,0);f();s.restore()}
const dirKey=a=>{const c=Math.cos(a),sn=Math.sin(a);return Math.abs(c)>Math.abs(sn)*1.1?(c>0?'r':'l'):(sn>0?'d':'u')};
const PATS={};
function pat(key,col,dens,world){const k=key+(world?'w':'');if(PATS[k])return PATS[k];const c=mkC(4,4),x=c.getContext('2d');x.fillStyle=col;const pts=dens===-1?[[0,0]]:dens===2?[[0,0],[2,0],[1,1],[3,1],[0,2],[2,2],[1,3],[3,3]]:dens===1?[[0,0],[2,2],[1,3],[3,1]]:[[0,0],[2,2]];for(const [a,b] of pts)x.fillRect(a,b,1,1);const p=s.createPattern(c,'repeat');if(world&&p.setTransform)p.setTransform(new DOMMatrix([2,0,0,2,0,0]));return PATS[k]=p}
function panel(x,y,w,h,gold){x|=0;y|=0;s.fillStyle='#000000';s.fillRect(x-1,y-1,w+2,h+2);s.fillStyle=gold?'#ac7c00':'#7c7c7c';s.fillRect(x,y,w,h);s.fillStyle='#000000';s.fillRect(x+1,y+1,w-2,h-2);s.fillStyle='#202048';s.fillRect(x+2,y+2,w-4,h-4);s.fillStyle=gold?'#f8d878':'#bcbcbc';s.fillRect(x,y,w,1);s.fillRect(x,y,1,h)}
function bar(x,y,w,h,k,col,bg){x|=0;y|=0;s.fillStyle='#000000';s.fillRect(x-1,y-1,w+2,h+2);s.fillStyle=bg||'#381830';s.fillRect(x,y,w,h);s.fillStyle=col;s.fillRect(x,y,Math.round(w*clamp(k,0,1)),h);s.fillStyle='rgba(255,255,255,.5)';s.fillRect(x,y,Math.round(w*clamp(k,0,1)),1)}
let SILVER=null,BUBR=[];
// --- drawing in world space (0.5 transform)
const E2=v=>Math.round(v/2)*2;
function DI(img,x,y){if(!img)return;s.drawImage(img,E2(x),E2(y),img.width*2,img.height*2)}
function FR(col,x,y,w,h){s.fillStyle=col;s.fillRect(E2(x),E2(y),Math.max(2,E2(w)),Math.max(2,E2(h)))}
function shadowAt(x,y,w){
 if(NESF){const W2=E2(w);s.fillStyle='rgba(0,0,0,.4)';s.fillRect(E2(x-W2/2)+2,E2(y)-2,W2-4,Math.max(4,E2(w*0.3))+4);s.fillRect(E2(x-W2/2),E2(y),W2,Math.max(4,E2(w*0.3)));return}
 s.fillStyle='rgba(0,0,0,.38)';s.beginPath();s.ellipse(x,y+2,w*0.55,w*0.2,0,0,TAU);s.fill();
 let best=null,bd=1e9;for(const t of N.torches){if(t.out!==0)continue;const d=D(x,y,t.x,t.y);if(d<t.rad*0.85&&d<bd){bd=d;best=t}}
 if(best&&bd>4){const a=Math.atan2(y-best.y,x-best.x),k=1-bd/(best.rad*0.85);s.fillStyle=`rgba(0,0,0,${(0.34*k).toFixed(3)})`;s.save();s.translate(x,y+2);s.rotate(a);s.beginPath();s.ellipse(w*(0.6+k*0.5),0,w*(0.8+k*0.6),w*0.26,0,0,TAU);s.fill();s.restore()}
}
function castShadow(img,x,y,foot){
 if(NESF||!img)return;let best=null,bd=1e9;for(const t of N.torches){if(t.out!==0)continue;const d=D(x,y,t.x,t.y);if(d<t.rad*0.9&&d<bd){bd=d;best=t}}
 const lights=[];if(best)lights.push([best.x,best.y,1-bd/(best.rad*0.9)]);for(const g of N.guards)if(g.lantern&&g.ko<=0&&g.sleep<=0){const d=D(x,y,g.x,g.y);if(d>8&&d<g.lantern*0.8)lights.push([g.x,g.y,0.8*(1-d/(g.lantern*0.8))])}
 if(!lights.length)lights.push([x-60,y-90,0.35]);
 for(const [lx2,ly2,k] of lights){if(k<=0.02)continue;const a=Math.atan2(y-ly2,x-lx2),L=0.45+(1-k)*0.6,dx=Math.cos(a)*L,dy=Math.sin(a)*L*0.75;
  s.save();s.globalAlpha=Math.min(0.45,0.5*k+0.12);s.translate(E2(x),E2(y+4));s.transform(1,0,-dx,-dy,0,0);s.drawImage(img,-img.width,-foot,img.width*2,img.height*2);s.restore()}
}
function leanDI(img,x,y,vx){const l=Math.abs(vx)>60?Math.sign(vx)*2:0;if(!l||NESF){DI(img,x,y);return}const cut=Math.round(img.height*0.5);s.drawImage(img,0,cut,img.width,img.height-cut,E2(x),E2(y)+cut*2,img.width*2,(img.height-cut)*2);s.drawImage(img,0,0,img.width,cut,E2(x)+l,E2(y),img.width*2,cut*2)}
function npcSet(k,col){if(!SPR[k])buildCharSprites(k,k==='kid'?{team:'#6a8a3a',hoodC:'#5a7a2a',cloth:'#4a3a2a',helm:'hood',eyes:'#fcfcfc',belt:0}:k==='prisoner'?{team:'#8c7c6c',cloth:'#6a5a4a',hair:'#503018',beard:'#6a4a2a',armor:0,belt:0,glove:null,leather:'#4a3020'}:k==='rival'?{team:'#b0203c',hoodC:'#8a1830',cloth:'#3a1018',helm:'hood',mask:'#000',eyes:'#f8d878',weapon:'twin',pouch:1,trim:'#e0e0e0'}:{team:'#3c3458',hoodC:'#2c2840',cloth:'#1c1828',helm:'hood',eyes:'#c38bff',robe:1,belt:0,trim:'#c0a060'},false,0,true);return SPR[k]}
function drawNpc(e,set,hp){const k=dirKey(e.face),fr=charFrame(e,e.moving,9),img=set[k][fr]||set[k][0];
 if(e.state==='ko'){s.globalAlpha=0.7;shadowAt(e.x,e.y+4,20);s.save();s.translate(E2(e.x),E2(e.y));s.rotate(Math.PI/2);DI(img,-img.width,-36);s.restore();s.globalAlpha=1;if(Math.floor(N.time*2)%2)FR('#fcfcfc',e.x+10,e.y-26,4,2);return}
 castShadow(set.shd[k][fr],e.x,e.y,48);shadowAt(e.x,e.y+4,18);leanDI(img,e.x-img.width,e.y+8-img.height*2,0);
 if(e.flash>0){e.flash-=1/60;s.globalAlpha=0.6;DI(set.white?set.white[k][fr]:img,e.x-img.width,e.y+6-48);s.globalAlpha=1}
 if(hp){for(let i=0;i<e.maxHp;i++)FR(i<e.hp?'#f83800':'#381830',e.x-e.maxHp*3+i*6,e.y-56,4,2)}}
const WALK6=[1,4,0,3,5,0];
function idleFr(e){const t=N.time+(e.ph||0)+(e.x||0)*0.013;return (t%3.9)<0.13?7:(t%1.6)<0.8?6:0}
const WALKB=[1,4,20,3,5,20];function charFrame(e,moving,step){const set=SPR[e.skin]||SPR[e.type];if(!set||!set.r||!set.r[20])return moving?WALK6[Math.floor(e.anim/((step||9)*0.67))%6]:idleFr(e);if(e.atkT>0.12)return 11;if(e.hopT>0.1)return 12;if(e.stun>0||e.flash>0)return 13;const i=Math.floor(e.anim/((step||9)*0.67))%6;return moving?(e.state==='alert'?14+i:WALKB[i]):idleFr(e)}
function heroFr(anim,moving,sneak){const ok=P&&mode==='play';if(ok&&P.hitCd>0.42)return 11;if(ok&&P.inv>0.85)return 13;if(sneak)return moving?[8,10,9,10][Math.floor(anim/6)%4]:10;return moving?(ok&&P.dashT>0?14+Math.floor(anim/4)%6:WALKB[Math.floor(anim/6)%6]):idleFr(P||{})}
function drawHound(g){const set=houndSet(g.breed),lying=g.ko>0||g.sleep>0||g.trip>0;let img,pose='idle',fr=0;const k=dirKey(g.dir),side=k==='r'||k==='l',t=N.time+g.ph;
 if(lying){pose='sleep'}else if(g.idleA){pose=g.idleA.k==='sniffg'||g.idleA.k==='chew'?'sniff':g.idleA.k;fr=Math.floor(t*(pose==='scratch'?10:pose==='curl'?8:pose==='bark'?8:4))}
 else if(g.mv){pose=g.state==='alert'?'run':g.track?'sniff':'walk';fr=Math.floor((g.anim||0)/(pose==='run'?3.4:3.5))}else fr=Math.floor(t*2.5);
 let sideKey=k==='l'?'l':'r';if(pose==='curl')sideKey=Math.floor(t*6)%2?'l':'r';
 if(side||(pose!=='walk'&&pose!=='run'&&pose!=='idle')||lying){const arr=set[sideKey][pose];img=arr[fr%arr.length]}else{img=(k==='d'?set.d:set.u)[(g.mv?Math.floor((g.anim||0)/7):Math.floor(t*2))%2]}
 const hop=pose==='curl'?Math.round(Math.abs(Math.sin(t*12)))*2:0;
 if(g.eat){const e=g.eat;FR('#000000',e.x-7,e.y-3,14,6);FR('#f8f0d8',e.x-6,e.y-2,12,4);FR('#fcfcfc',e.x-7,e.y-4,4,4);FR('#fcfcfc',e.x+3,e.y,4,4)}
 castShadow(set.shadow(img),g.x,g.y,img.height*2-4);shadowAt(g.x,g.y+3,g.r*1.6);
 DI(g.flash>0?set.shadow(img):img,g.x-img.width,g.y+4-img.height*2-hop);
 if(g.ko>0&&!g.down)for(let i=0;i<3;i++){const a=N.time*4+i*2.1;FR('#f8d878',g.x+Math.cos(a)*10,g.y-14+Math.sin(a)*4,2,2)}
 if(lying&&g.sleep>0&&Math.floor(N.time*1.5)%2)FR('#fcfcfc',g.x+14,g.y-24,4,2)}
function drawGuard(g){
 if(g.type==='eye'){shadowAt(g.x,g.y+2,22);DI(SPR.eyeBase,g.x-13,g.y-26);const c=cbHex(g.state==='alert'?'#f83800':g.sus>0.3?'#f8b800':'#0078f8');FR(c,g.x-2+Math.cos(g.dir)*2,g.y-20+Math.sin(g.dir)*2,4,4);return}
 if(g.type==='dog'&&g.breed){drawHound(g);return}
 const set=SPR[g.skin]||SPR[g.type],lying=g.ko>0||g.sleep>0||g.trip>0;
 if(g.fallT>0&&g.ko>0&&set.r){drawFall(g,set);return}
 if(lying){shadowAt(g.x,g.y+2,g.r*2.4);const img=set.ko;DI(img,g.x-img.width,g.y-img.height-2);
  if(g.ko>0&&!g.down)for(let i=0;i<3;i++){const a=N.time*4+i*2.1;FR('#f8d878',g.x+Math.cos(a)*10,g.y-14+Math.sin(a)*4,2,2)}
  return}
 const big=g.boss,fr=charFrame(g,g.mv,big?12:9),k=g.spin>0?['d','r','u','l'][Math.floor(N.time*12)%4]:dirKey(g.dir);let img=set[k][fr];
 const foot=big?68:g.boss2?59:g.type==='dog'?22:48;castShadow(set.shd?set.shd[k][fr]:null,g.x,g.y,foot);
 if(g.flash>0)img=set.white||img;
 const bob=0,dz=g.doze>0?2:0,lgA=g.atkT>0.15?(g.atkT-0.15)/0.15*6:0;
 shadowAt(g.x,g.y+4,g.r*(big?1.7:1.5));
 leanDI(img,g.x-img.width+Math.cos(g.dir)*lgA,g.y+6-foot+bob+dz+Math.sin(g.dir)*lgA*0.7,g.vxs||0);
 if(set.gl&&!NESF&&!(g.flash>0)){const li=g.lit||0;if(li>0.12){const gl=set.gl[k][fr],pul=0.75+0.25*Math.sin(N.time*3+g.ph),sc=g.boss?1:1;s.save();s.globalCompositeOperation='lighter';s.globalAlpha=Math.min(0.85,li*0.9)*pul;
  // brighten the side that faces the light
  const ld=g.litDir||0,ox=Math.round(Math.cos(ld)*1)*2;DI(gl,g.x-img.width+ox*0,g.y+6-foot+bob+dz);s.restore();
  const tw2=(N.time*0.55+g.ph)%2.6;if(li>0.35&&tw2<0.22){const sx=g.x-6+Math.round(Math.cos(ld)*6)*2,sy=g.y-foot+4+bob+dz,a2=1-Math.abs(tw2-0.11)/0.11,L2=2+Math.round(a2*2)*2;s.globalAlpha=Math.max(0,a2);FR('#fcfcfc',sx-L2,sy,L2*2+2,2);FR('#fcfcfc',sx,sy-L2,2,L2*2+2);FR('#fff8d0',sx-2,sy-2,6,6);s.globalAlpha=1}}}
 if(g.purse>0&&g.type!=='dog'){DI(PURSE,g.x+(k==='l'?-16:8),g.y-14);if(((N.time+g.ph)%1.4)<0.15)DI(SPARK[2],g.x+(k==='l'?-14:6),g.y-12)}
}
function heroImg(face,anim,moving,sneak){const set=(P&&P.disg&&SPR[P.disg.skin])||heroSprites(G.ci,G.ch.c);return set[dirKey(face)][heroFr(anim,moving,sneak)]}
function drawHero(x,y,face,alpha,anim,moving,sneak){
 const img=heroImg(face,anim,moving,sneak);s.globalAlpha=alpha;shadowAt(x,y+4,18);
 if(alpha>0.5){const set=(P&&P.disg&&SPR[P.disg.skin])||heroSprites(G.ci,G.ch.c),k=dirKey(face),fr=heroFr(anim,moving,sneak);s.globalAlpha=1;castShadow(set.shd[k][fr],x,y,48);s.globalAlpha=alpha}
 if(P&&x===P.x&&mode==='play'&&alpha>0.5)heroRim(img,x-img.width,y+6-48+(sneak?2:0));{const lg=(P&&x===P.x&&P.hitCd>0.45)?(P.hitCd-0.45)/0.15*5:0;leanDI(img,x-img.width+Math.cos(face)*lg,y+6-48+(sneak?2:0)+Math.sin(face)*lg*0.7,x===P.x?(P.vxs||0):0)}
 const sack=Math.min(4,Math.floor(Math.sqrt(G.carried)*0.35));if(sack>0){const sp2=(x===P.x&&P.sk)?P.sk:null,sx=sp2?sp2.x-sack:x+(dirKey(face)==='l'?6:-14),sy=sp2?sp2.y-sack-6:y-18;FR('#000000',sx-2,sy-2,sack*2+6,sack*2+6);FR('#ac7c00',sx,sy,sack*2+2,sack*2+2);FR('#f8b800',sx,sy,2,sack*2)}
 s.globalAlpha=1;
}
function drawTorch(t){if(t.lamp){drawStreetLamp(t);return}if(t.brazier){drawBrazier(t);return}if(t.lantern){drawLantern(t);return}
 const x=t.x,y=t.y;
 if(t.wall){FR('#242424',x-2,y-8,4,8);FR('#7c7c7c',x-4,y-10,8,2)}
 else{FR('rgba(0,0,0,.4)',x-6,y+2,12,4);FR('#242424',x-2,y-14,4,18);FR('#7c7c7c',x-2,y-14,2,18);FR('#242424',x-6,y-16,12,4);FR('#7c7c7c',x-6,y-16,12,2);FR('#545454',x-4,y+2,8,2)}
 const fy=t.wall?y-24:y-30;
 if(t.out===0)DI(FIRE[(Math.floor(N.time*(10+wind(x)*8)+t.ph*3)&3)],x-5+E2(Math.round(wind(x)*1.5)*2),fy);
 else{FR('#503000',x-2,fy+12,4,2);if((N.time*3+t.ph)%1<0.5)FR('#f83800',x,fy+12,2,2)}
}
function drawCritter(c){if(c.hide)return;
 if(c.k==='rat'){const img=CRIT.rat[c.wait>0?0:Math.floor(c.anim/4)%2];s.save();if(c.vx<0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}shadowAt(c.x,c.y+1,7);DI(img,c.x-img.width,c.y-img.height*2+2);s.restore()}
 else if(c.k==='cat'){const img=c.sit>0?CRIT.catS:CRIT.catW[Math.floor(c.anim/5)%4];s.save();if(c.vx<0&&c.sit<=0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}shadowAt(c.x,c.y+2,12);DI(img,c.x-img.width,c.y-img.height*2+4);s.restore()}
 else if(c.k==='sheep'||c.k==='pig'){const fr=c.k==='sheep'?(c.shorn>0?CRIT.shorn[Math.floor(c.anim/5)%2]:c.eat>0?CRIT.sheepEat:CRIT.sheep[Math.floor(c.anim/5)%2]):CRIT.pig[Math.floor(c.anim/5)%2];const hop=c.run>0?Math.round(Math.abs(Math.sin(c.anim/4))*2)*2:0;s.save();if(c.vx<0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}shadowAt(c.x,c.y+2,16);DI(fr,c.x-fr.width,c.y-fr.height*2+4-hop);s.restore()}
 else if(c.k==='crow'){const fr=CRIT.crow[Math.floor(c.peck*3)%3===0?1:0];shadowAt(c.x,c.y+1,8);DI(fr,c.x-fr.width,c.y-fr.height*2+2)}
 else if(c.k==='mouse'){const img=CRIT.mouse[c.wait>0?0:Math.floor(c.anim/3)%2];s.save();if(c.vx<0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}DI(img,c.x-img.width,c.y-img.height*2+2);s.restore()}
 else if(c.k==='pigeon'||c.k==='sparrow'){const img=CRIT[c.k][Math.sin(c.peck)>0.6?1:0],hy=c.hop>0?Math.round(Math.sin((1-c.hop/0.25)*Math.PI)*2)*2:0;shadowAt(c.x,c.y+1,6);s.save();if(c.vx<0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}DI(img,c.x-img.width,c.y-img.height*2+2-hy);s.restore()}
 else if(c.k==='frog'){const img=CRIT.frog[c.hop>0?1:0];shadowAt(c.x,c.y+1,7);DI(img,c.x-img.width,c.y-img.height*2+2-(c.hop>0?Math.sin(c.hop/0.35*Math.PI)*8:0))}
}
function drawWorld(){
 const sx=cam.x/2,sy=cam.y/2,fw=W/2,fh=H/2;
 scrSpace(()=>{const x0=Math.max(0,sx),y0=Math.max(0,sy),w=Math.min(fw,sx+VWW)-x0,h=Math.min(fh,sy+VHH)-y0;if(w>0&&h>0)s.drawImage(N.floorCv,x0,y0,w,h,x0-sx,y0-sy,w,h)});
 drawEdges();drawWorldGround();reflectPuddles();drawPosters();
 for(const m of N.moss){s.globalAlpha=Math.min(1,m.t/1.5);s.fillStyle=pat('moss','#58d854',1,1);s.beginPath();s.arc(m.x,m.y,m.r,0,TAU);s.fill();s.globalAlpha=1}
 // kępki trawy kołysane wiatrem
 {const x0=cam.x-20,x1=cam.x+VWW*2+20,y0=cam.y-20,y1=cam.y+VHH*2+20;const tc2=N.ti===0?['#5aa838','#2f7a1e']:N.ti===1?['#6aa840','#3c6c24']:['#4a9a4a','#2e5a26'];
  for(const t of N.tufts){if(t.x<x0||t.x>x1||t.y<y0||t.y>y1)continue;const w=wind(t.x)+Math.sin(N.time*2+t.ph)*0.08,lean=Math.round(w*2.2);for(let b=0;b<3;b++){const bx=t.x+(b-1)*4;for(let k=0;k<t.h;k++){const off=Math.round(lean*k/t.h);FR(k===t.h-1?tc2[0]:tc2[1],bx+off*2,t.y-k*2,2,2)}}}}
 if(N.scent&&N.scent.length)for(const p of N.scent){const age=N.time-p.t,k=1-age/(11*p.s);if(k<=0)continue;s.globalAlpha=0.22*k;FR('#d8f878',p.x-1+Math.round(Math.sin(N.time*2+p.t)*2),p.y-2-Math.round(age*1.5)%6,2,2)}s.globalAlpha=1;
 for(const gr of N.grain||[])if(gr.a>0)FR('#f8d878',gr.x,gr.y,2,2);
 for(const sh of N.shrooms||[]){const img=CRIT.shroom[sh.k],sq=sh.sp>2.6?2:0;DI(img,sh.x-img.width,sh.y-img.height*2+sq+2)}
 for(const f2 of N.fruits||[]){const z=Math.round(f2.z);s.fillStyle='rgba(0,0,0,.35)';s.beginPath();s.ellipse(f2.x,f2.y+1,4,2,0,0,TAU);s.fill();FR('#000000',f2.x-3,f2.y-6-z,6,6);FR('#a81000',f2.x-2,f2.y-5-z,4,4);FR('#f83800',f2.x-2,f2.y-5-z,2,2);FR('#fcb8a0',f2.x-2,f2.y-5-z,2,0+2-2+2);FR('#503000',f2.x,f2.y-7-z,2,2)}
 for(const l of N.leaves)FR(l.c,l.x,l.y-l.z,Math.sin(l.t*9+l.ph)>0?4:2,Math.sin(l.t*9+l.ph)>0?2:4);
 const h=N.hide,p=(Math.sin(N.time*2.4)+1)/2;
 for(let i=0;i<h.w;i+=12){const on=((i/12+Math.floor(N.time*6))%2)===0;const c=on?'#58f898':'#008888';FR(c,h.x+i,h.y,6,2);FR(c,h.x+h.w-i-6,h.y+h.h-2,6,2);FR(c,h.x,h.y+h.h-i-6,2,6);FR(c,h.x+h.w-2,h.y+i,2,6)}
 for(const c of N.candles){for(let i=0;i<c.n;i++){const X=c.x+i*6-c.n*3,Y=c.y-(i%2)*2;FR('#fcfcfc',X,Y-8,2,8);FR(((N.time*8+c.ph+i)%2)<1?'#f8d878':'#e45c10',X,Y-12,2,4)}}
 for(const n of N.noises){const k=n.t/0.7,r=n.r*(0.25+0.75*k),st=Math.max(10,Math.floor(r*0.25));s.globalAlpha=0.7*(1-k);const col=n.kind==='distract'?'#58f898':n.kind==='pick'?'#f8d878':'#fcfcfc';for(let i=0;i<st;i++){const a=i/st*TAU+n.t;FR(col,n.x+Math.cos(a)*r,n.y+Math.sin(a)*r,2,2)}s.globalAlpha=1}
 for(const l of N.loot){const b=Math.round(Math.sin(N.time*4+l.ph)*1.5)*2;pickGlow(l);
  const z=Math.round(l.z||0);if(z>2){s.fillStyle='rgba(0,0,0,.3)';s.beginPath();s.ellipse(l.x,l.y+2,5,2,0,0,TAU);s.fill()}
  if(l.k==='gem'){shadowAt(l.x,l.y+3,8);gemDraw(l,b,z);if(((N.time*0.8+l.ph)%1)<0.15)DI(SPARK[Math.floor(N.time*20)%4],l.x-4,l.y-18+b)}
  else if(l.k==='purse')DI(PURSE,l.x-7,l.y-10-z);
  else if(l.k==='mat')drawMat(l,z);
  else{if(!SILVER)SILVER=COIN.map(c=>silC(c,'#bcbcbc'));const fi=Math.floor(N.time*(z?20:8)+(l.ph||0))&3,im=(l.k==='silver'?SILVER:COIN)[fi];if(!im)return;DI(im,l.x-7,l.y-10+(b>>1)-z)}}
 for(const c of N.crit)if(c.k==='rat'||c.k==='frog'||c.k==='mouse'||c.k==='pigeon'||c.k==='sparrow')drawCritter(c);
 if(!NESF)for(const o of N.obs){if(o.water||o.mass)continue;s.fillStyle='rgba(0,0,0,.28)';s.beginPath();s.ellipse(o.x+o.w/2,o.y+o.h-2,o.w*0.62+6,Math.min(18,o.h*0.4+6),0,0,TAU);s.fill()}
 const L=[];
 for(const o of N.obs)L.push({y:o.water?o.y-9999:o.y+o.h,f:()=>{if(o.house&&houseFade(o)){s.globalAlpha=0.3;DI(o.spr.c,o.spr.dx,o.spr.dy);s.globalAlpha=1;return}if(o.tree&&!NESF){const c=o.spr.c,cut=c.height-15,sw=E2(Math.round(wind(o.x)*1.4+Math.sin(N.time*1.3+o.x)*0.5)*2);s.drawImage(c,0,cut,c.width,c.height-cut,E2(o.spr.dx),E2(o.spr.dy)+cut*2,c.width*2,(c.height-cut)*2);s.drawImage(c,0,0,c.width,cut,E2(o.spr.dx)+sw,E2(o.spr.dy),c.width*2,cut*2)}else DI(o.spr.c,o.spr.dx,o.spr.dy)}});
 const inB=P&&mode!=='menu'&&P.inBush?N.bushes.find(b=>D(P.x,P.y,b.x,b.y)<b.r):null;
 for(const b of N.bushes)L.push({y:b===inB?P.y+1:b.y+4,f:()=>{s.globalAlpha=b===inB?0.55:1;const sw=E2(Math.round(wind(b.x)*1.2+Math.sin(N.time*1.6+b.sway)*0.4)*2+Math.sin(N.time*28)*(b.shake||0)*3);DI(b.spr,b.x-b.spr.width+sw,b.y-b.spr.height-4);s.globalAlpha=1}});
 for(const c of N.chests)L.push({y:c.y+4,f:()=>{shadowAt(c.x,c.y+4,24);if(c.vault)DI(vaultSpr(c.open&&c.openT>0.1?1:0),c.x-16,c.y-22);else DI(CHEST[c.open&&c.openT>0.1?1:0],c.x-14,c.y-18+(c.open&&c.openT<0.12?-2:0));if(!c.open&&((N.time+c.x)%2)<0.12)DI(SPARK[2],c.x+4,c.y-20)}});
 for(const t of N.torches)L.push({y:t.y+(t.wall&&!t.lamp?-50:2),f:()=>drawTorch(t)});
 for(const g of N.guards)L.push({y:g.y+(g.ko>0||g.sleep>0?-4:0),f:()=>drawGuard(g)});
 worldSorted(L);
 if(G&&G.ally==='kid'&&N.kid){const k=N.kid;L.push({y:k.y,f:()=>{const set=npcSet('kid','#6a8a3a');const img=set[dirKey(k.face)][k.mv?[1,0,3,0][Math.floor(k.anim/8)%4]:0];shadowAt(k.x,k.y+3,12);s.drawImage(img,E2(k.x-img.width*0.75),E2(k.y+4-img.height*1.5),img.width*1.5,img.height*1.5);if(N.whistle){FR('#7ff5d2',k.x-2,k.y-34,4,4)}}})}
 if(N.rival)L.push({y:N.rival.y,f:()=>drawNpc(N.rival,npcSet('rival','#c83c50'),true)});
 if(N.envoy)L.push({y:N.envoy.y,f:()=>{s.globalAlpha=N.envoy.gone?Math.min(1,N.envoy.leaveT):1;drawNpc(N.envoy,npcSet('envoy','#4c4470'),false);s.globalAlpha=1}});
 if(N.letter){const l=N.letter,b=Math.round(Math.sin(N.time*3+l.ph)*1.5)*2;L.push({y:l.y,f:()=>{shadowAt(l.x,l.y+2,10);FR('#000000',l.x-7,l.y-13+b,14,10);FR('#f8e8c0',l.x-6,l.y-12+b,12,8);FR('#d8c090',l.x-6,l.y-6+b,12,2);FR('#a81000',l.x-2,l.y-10+b,4,4);FR('#f83800',l.x-2,l.y-10+b,2,2)}})}
 for(const c of N.crit)if(c.k==='kobold')L.push({y:c.y,f:()=>{const img=CRIT.kobold[c.run>0||c.tgt?1+(Math.floor(c.anim/4)%2):(c.wait>0?0:1+(Math.floor(c.anim/5)%2))];shadowAt(c.x,c.y+2,10);s.save();if(c.vx<0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}DI(img,c.x-10,c.y-18);s.restore();const fl=Math.sin(N.time*20+c.x)>0;FR(fl?'#f8d878':'#f87858',c.x+(c.vx<0?-6:4),c.y-22-(fl?2:0),2,fl?4:2)}});
 for(const c of N.crit)if(c.k==='wisp')L.push({y:c.y+30,f:()=>{c.trail.forEach((t,i)=>{s.globalAlpha=i/c.trail.length*0.5;FR('#a4f4e4',t[0],t[1],2,2)});s.globalAlpha=1;const b=Math.round(Math.sin(N.time*4+c.ph))*2;FR('#fcfcfc',c.x-2,c.y-2+b,4,4);FR('#7ff5d2',c.x-4,c.y+b,8,2);FR('#7ff5d2',c.x,c.y-4+b,2,8)}});
 for(const c of N.crit)if(c.k==='cat'||c.k==='sheep'||c.k==='pig'||c.k==='crow')L.push({y:c.y,f:()=>drawCritter(c)});
 for(const dc of N.decoys)L.push({y:dc.y,f:()=>{drawHero(dc.x,dc.y,Math.atan2(dc.vy,dc.vx),(Math.floor(N.time*20)%2?0.4:0.7),dc.anim,true,false)}});
 if(mode!=='menu'){
  for(const g of N.ghosts){const set=heroSprites(G.ci,G.ch.c);s.globalAlpha=0.5*(1-g.t/0.25);DI(set.sil,g.x-set.sil.width,g.y-42);s.globalAlpha=1}
  const a=P.inHide?0.6:P.invis>0?0.35:1,bl=P.inv>0&&Math.floor(N.time*14)%2;
  L.push({y:P.y,f:()=>drawHero(P.x,P.y,P.face,bl?a*0.3:a,P.anim,P.moving,P.sneak)});
 }
 L.sort((a,b)=>a.y-b.y);for(const e of L)e.f();drawRoofs();
 for(const sm of N.smokes){const k=sm.t/sm.T;for(let i=0;i<9;i++){const a=i/9*TAU+N.time*0.4+sm.seed,rr=sm.r*(0.35+0.1*Math.sin(N.time*2+i));s.globalAlpha=Math.min(1,k*2);s.fillStyle=pat('smoke'+(i%2),i%2?'#bcbcbc':'#7c7c7c',2,1);s.beginPath();s.arc(E2(sm.x+Math.cos(a)*sm.r*0.45),E2(sm.y-6+Math.sin(a)*sm.r*0.35),rr,0,TAU);s.fill()}s.globalAlpha=1}
 for(const p of N.proj){const k=p.t/p.T,x=lerp(p.x0,p.x1,k),y=lerp(p.y0,p.y1,k);
  if(p.k==='bone'){const hh=Math.sin(k*Math.PI)*34,sp=Math.floor(k*8)%2;FR('#000000',x-6,y-hh-3,12,6);FR('#f8f0d8',x-5,y-hh-2,10,4);FR('#fcfcfc',x-(sp?5:3),y-hh-4,3,3);FR('#fcfcfc',x+(sp?2:0),y-hh+1,3,3)}
  if(p.k==='stone'){const hh=Math.sin(k*Math.PI)*26;FR('#000000',x-4,y-hh-4,8,8);FR('#bcbcbc',x-2,y-hh-2,4,4)}
  else if(p.k==='rat'){DI(CRIT.rat[Math.floor(p.t*12)%2],x-6,y-4)}
  else{const a=Math.atan2(p.y1-p.y0,p.x1-p.x0);for(let i=0;i<6;i++)FR(i<1?(p.k==='dart'?'#f878f8':'#3cbcfc'):i>4?'#fcfcfc':'#ac7c00',x-Math.cos(a)*i*2,y-Math.sin(a)*i*2,2,2)}}
 for(const sw of N.swings){const k=Math.min(1,sw.t/0.2),a1=sw.a-1+2*k;for(let j=0;j<3;j++){const e=a1-0.36*j,b=Math.max(sw.a-1,e-0.36);if(e<=b)continue;s.strokeStyle=['rgba(252,252,252,.95)','rgba(252,252,252,.55)','rgba(164,228,252,.3)'][j];s.lineWidth=[6,4,3][j];s.beginPath();s.ellipse(E2(sw.x),E2(sw.y-8),24,17,0,b,e);s.stroke()}}
 for(const p of N.parts){s.globalAlpha=Math.min(1,(1-p.t/p.T)*1.5);FR(p.c,p.x,p.y,p.s*2,p.s*2)}s.globalAlpha=1;
}
function collectLights(){
 const ls=[],tm=torchMul();
 for(const t of N.torches){if(t.out!==0)continue;const f=0.94+Math.sin(N.time*9+t.ph)*0.03+Math.sin(N.time*23+t.ph*2)*0.02;ls.push({x:t.x,y:t.y-6,rad:t.rad*tm*f,r0:t.rad*tm*0.97,key:t,i:0.97,sh:1,c:'255,178,100'})}
 if(!NESF)for(const c of N.crit){if(c.k==='kobold')ls.push({x:c.x,y:c.y-16,rad:44,i:0.55,sh:0,c:'255,200,120'});else if(c.k==='wisp')ls.push({x:c.x,y:c.y,rad:56,i:0.5,sh:0,c:'120,250,210'})}
 if(!NESF)for(const sh of N.shrooms||[])if(sh.k==='fae'&&Math.abs(sh.x-cam.x-VWW)<VWW+60&&Math.abs(sh.y-cam.y-VHH)<VHH+60)ls.push({x:sh.x,y:sh.y-4,rad:34,i:0.5,sh:0,c:'110,190,255'});
 for(const g of N.guards)if(g.lantern&&g.ko<=0&&g.sleep<=0)ls.push({x:g.x+Math.cos(g.dir)*9,y:g.y+Math.sin(g.dir)*9,rad:g.lantern,i:0.88,sh:1,c:'255,222,150'});
 if(mode!=='menu')ls.push({x:P.x,y:P.y-6,rad:110,i:NESF?0.62:0.5,sh:0,c:'150,175,225'});
 if(N.mons)for(const m of N.mons)if(m.k==='wisp'&&m.st!=='gone')ls.push({x:m.x,y:m.y-18,rad:120,i:0.9,sh:0,c:m.st==='chase'?'255,250,160':'120,250,220'});if(N.prisoner&&!N.prisoner.freed)ls.push({x:N.prisoner.x,y:N.prisoner.y-20,rad:120,i:0.95,sh:0,c:'255,150,110'});for(const l of N.loot)if(l.k==='gem')ls.push({x:l.x,y:l.y-4,rad:48,i:0.8,sh:0,c:hexRGB(l.hue).join(',')});
 for(const c of N.candles)ls.push({x:c.x,y:c.y-6,rad:52,i:0.6,sh:0,c:'255,190,110'});
 ls.push({x:N.hide.x+55,y:N.hide.y+55,rad:100,i:0.55,sh:0,c:'90,240,170'});
 if(mode==='menu')ls.push({x:cam.x+VWW,y:cam.y+VHH,rad:700,i:0.35,sh:0,c:'200,200,235'});
 return ls;
}
function renderLight(){
 const d=N.th.dark;
 lx.globalCompositeOperation='source-over';lx.clearRect(0,0,VWW,VHH);lx.fillStyle=NESF?'#000000':`rgba(${d[0]},${d[1]},${d[2]},0.66)`;lx.fillRect(0,0,VWW,VHH);{const x0=BX(0),y0=BY(0)-10,x1=BX(W),y1=BY(H);lx.clearRect(0,0,VWW,Math.max(0,y0));lx.clearRect(0,y1,VWW,VHH);lx.clearRect(0,0,Math.max(0,x0),VHH);lx.clearRect(x1,0,VWW,VHH)}
 for(const L of collectLights()){
  const sx=Math.round((L.x-cam.x)/2),sy=Math.round((L.y-cam.y)/2),sr=Math.round(L.rad/2);
  if(sx+sr<0||sy+sr<0||sx-sr>VWW||sy-sr>VHH)continue;
  const size=sr*2+2;if(tc.width<size||tc.height<size){tc.width=Math.max(tc.width,size);tc.height=Math.max(tc.height,size)}
  tx.globalCompositeOperation='source-over';tx.clearRect(0,0,size+2,size+2);
  const g=tx.createRadialGradient(sr,sr,0,sr,sr,sr),I=L.i;
  [[0,I],[0.45,I],[0.451,I*0.75],[0.7,I*0.75],[0.701,I*0.45],[0.88,I*0.45],[0.881,I*0.18],[1,0]].forEach(([o,a])=>g.addColorStop(o,`rgba(0,0,0,${a})`));
  tx.fillStyle=g;tx.fillRect(0,0,size,size);
  if(L.sh){tx.globalCompositeOperation='destination-out';tx.fillStyle='#000';
   for(const o of N.obs){if(o.nolos||o.x>L.x+L.rad||o.x+o.w<L.x-L.rad||o.y>L.y+L.rad||o.y+o.h<L.y-L.rad)continue;
    const cs=[[o.x,o.y],[o.x+o.w,o.y],[o.x+o.w,o.y+o.h],[o.x,o.y+o.h]].map(c=>[(c[0]-L.x)/2+sr,(c[1]-L.y)/2+sr]);
    for(let k=0;k<4;k++){const a=cs[k],b=cs[(k+1)%4];tx.beginPath();tx.moveTo(a[0],a[1]);tx.lineTo(b[0],b[1]);tx.lineTo(sr+(b[0]-sr)*40,sr+(b[1]-sr)*40);tx.lineTo(sr+(a[0]-sr)*40,sr+(a[1]-sr)*40);tx.closePath();tx.fill()}}
   tx.globalCompositeOperation='source-over';tx.fillStyle=g;for(const o of N.obs){if(o.nolos||L.y<o.y+o.h*0.5||o.x>L.x+L.rad||o.x+o.w<L.x-L.rad||o.y-60>L.y+L.rad||o.y+o.h<L.y-L.rad)continue;const r=o.spr;tx.fillRect((r.dx-L.x)/2+sr,(r.dy-L.y)/2+sr,r.c.width,r.c.height-(o.h>>2))}}
  lx.globalCompositeOperation='destination-out';lx.drawImage(tc,0,0,size,size,sx-sr,sy-sr,size,size);
 }
}
function lightTex(L,shared){
  const sr=Math.round(L.rad/2),size=sr*2+2;let cv,tx;if(shared){if(tc.width!==size||tc.height!==size){tc.width=size;tc.height=size}cv=tc;tx=tc.getContext('2d');tx.clearRect(0,0,size,size)}else{cv=mkC(size,size);tx=cv.getContext('2d')}
  tx.globalCompositeOperation='source-over';
  const g=tx.createRadialGradient(sr,sr,0,sr,sr,sr),I=L.i,c=L.c||'255,255,255';
  g.addColorStop(0,`rgba(${c},${I})`);g.addColorStop(0.3,`rgba(${c},${I*0.8})`);g.addColorStop(0.65,`rgba(${c},${I*0.35})`);g.addColorStop(1,`rgba(${c},0)`);
  tx.fillStyle=g;tx.fillRect(0,0,size,size);
  if(L.sh){tx.globalCompositeOperation='destination-out';tx.fillStyle='rgba(0,0,0,0.92)';
   for(const o of N.obs){if(o.nolos||o.x>L.x+L.rad||o.x+o.w<L.x-L.rad||o.y>L.y+L.rad||o.y+o.h<L.y-L.rad)continue;
    const cs=[[o.x,o.y],[o.x+o.w,o.y],[o.x+o.w,o.y+o.h],[o.x,o.y+o.h]].map(p=>[(p[0]-L.x)/2+sr,(p[1]-L.y)/2+sr]);
    tx.beginPath();for(let k=0;k<4;k++){const a=cs[k],b=cs[(k+1)%4];tx.moveTo(a[0],a[1]);tx.lineTo(b[0],b[1]);tx.lineTo(sr+(b[0]-sr)*40,sr+(b[1]-sr)*40);tx.lineTo(sr+(a[0]-sr)*40,sr+(a[1]-sr)*40);tx.closePath()}tx.fill('nonzero')}
   tx.globalCompositeOperation='source-over';tx.fillStyle=g;for(const o of N.obs){if(o.nolos||L.y<o.y+o.h*0.5||o.x>L.x+L.rad||o.x+o.w<L.x-L.rad||o.y-60>L.y+L.rad||o.y+o.h<L.y-L.rad)continue;const r=o.spr;tx.fillRect((r.dx-L.x)/2+sr,(r.dy-L.y)/2+sr,r.c.width,r.c.height-(o.h>>2))}}
  tx.globalCompositeOperation='source-over';return cv
}
let lcS=null;
function renderLightColor(){
 const base=curse('full')?[110,120,175]:N.ti===0?[66,88,142]:N.ti===1?[98,84,112]:[78,78,140];const nk=clamp((N.time/N.dur-0.55)/0.45,0,1),pre=base.map((v,i)=>lerp(v,[104,78,120][i],nk*0.55)),amb=N.day?[236,228,210]:N.blood?[168,70,78]:pre.map((v,i)=>Math.round(lerp(v,[235,205,190][i],N.dawn)));
 lx.globalCompositeOperation='source-over';lx.fillStyle=`rgb(${amb.join(',')})`;lx.fillRect(0,0,VWW,VHH);
 lx.globalCompositeOperation='lighter';
 for(const L of collectLights()){
  const sx=Math.round((L.x-cam.x)/2),sy=Math.round((L.y-cam.y)/2),srN=Math.round(L.rad/2);
  if(sx+srN<0||sy+srN<0||sx-srN>VWW||sy-srN>VHH)continue;
  // static lights (torches with their shadows, mushrooms) are painted once and reused
  let tex=null;N.lcache=N.lcache||new Map();
  if(L.key){tex=N.lcache.get(L.key);if(!tex||tex.r0!==L.r0){tex=lightTex(Object.assign({},L,{rad:L.r0}));tex.r0=L.r0;N.lcache.set(L.key,tex)}}
  else if(!L.sh){const k='g'+L.c+'|'+Math.round(L.rad)+'|'+L.i;tex=N.lcache.get(k);if(!tex){tex=lightTex(L);N.lcache.set(k,tex)}}
  else tex=lightTex(L,true);
  const sc=L.r0?L.rad/L.r0:1,w=tex.width*sc,h=tex.height*sc;lx.drawImage(tex,0,0,tex.width,tex.height,sx-w/2,sy-h/2,w,h);
 }
 lx.globalCompositeOperation='source-over';
 l2.globalCompositeOperation='source-over';if(!lcS||lcS.width!==(VWW>>1)||lcS.height!==(VHH>>1))lcS=mkC(VWW>>1,VHH>>1);const sx2=lcS.getContext('2d');sx2.imageSmoothingEnabled=true;sx2.drawImage(lc,0,0,lcS.width,lcS.height);l2.imageSmoothingEnabled=true;l2.drawImage(lcS,0,0,VWW,VHH);l2.imageSmoothingEnabled=false;
}
function occluded(x,y,hw,hh){for(const o of N.obs){if(o.y+o.h<=y)continue;const r=o.spr,w=r.c.width*2,h=r.c.height*2;if(x+hw>r.dx&&x-hw<r.dx+w&&y+6>r.dy&&y-hh<r.dy+h)return true}return false}
function bubble(e,txt2,a){txt2=tr(txt2);const bx=BX(e.x),top=BY(e.y-(e.boss?74:e.k?18:e===P?50:e.type==='dog'?26:52));const w=Math.ceil(tw(txt2))+6,x0=Math.round(clamp(bx-w/2,2,VWW-w-2));let y0=top-12;for(let k=0;k<6;k++){const hit=BUBR.find(r=>x0<r[0]+r[2]+2&&x0+w+2>r[0]&&y0<r[1]+13&&y0+13>r[1]);if(!hit)break;y0=hit[1]-14}BUBR.push([x0,y0,w]);
 s.globalAlpha=a;s.fillStyle='#000000';s.fillRect(x0-1,y0-1,w+2,13);s.fillStyle='#fcfcfc';s.fillRect(x0,y0,w,11);s.fillStyle='#000000';s.fillRect(bx-1,y0+11,3,2);s.fillStyle='#fcfcfc';s.fillRect(bx,y0+11,1,1);
 s.font=FONT;s.textAlign='left';s.textBaseline='alphabetic';s.fillStyle=e===P?'#008888':'#000000';s.fillText(txt2,x0+3,y0+9);s.globalAlpha=1}
let VIG=null;const GLOWS=new Map();function glowSpr(r,c){const rr=Math.max(4,Math.round(r/4)*4),k=rr+'|'+c;let im=GLOWS.get(k);if(!im){const n=Math.max(4,rr>>1)*2,cv2=mkC(n,n),g2=cv2.getContext('2d'),g=g2.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);g.addColorStop(0,`rgba(${c},1)`);g.addColorStop(0.5,`rgba(${c},0.5)`);g.addColorStop(1,`rgba(${c},0)`);g2.fillStyle=g;g2.fillRect(0,0,n,n);im=cv2;if(GLOWS.size>400)GLOWS.clear();GLOWS.set(k,im)}return im}
function drawGlows(){
 s.globalCompositeOperation='lighter';
 const glow=(x,y,r,c,a)=>{if(a<=0.004)return;const im=glowSpr(r,c);s.globalAlpha=Math.min(1,a);s.drawImage(im,x-r,y-r,r*2,r*2);s.globalAlpha=1};
 for(const t of N.torches)if(t.out===0){glow(t.x,t.y-14,t.rad*torchMul()*0.5,'255,140,50',NESF?0.18:0.14);if(!NESF)glow(t.x,t.y-(t.lamp?48:22),26,'255,220,150',0.5)}
 if(N.city)streetGlows(glow);fantasyGlows(glow);
 for(const g of N.guards)if(g.lantern&&g.ko<=0&&g.sleep<=0)glow(g.x,g.y-6,g.lantern*0.5,'255,210,120',0.14);
 for(const c of N.candles)glow(c.x,c.y-7,26,'255,180,80',0.22);
 for(const c of N.crit){if(c.k==='kobold')glow(c.x,c.y-20,16,'255,190,100',0.4);else if(c.k==='wisp')glow(c.x,c.y,22,'127,245,210',0.45+0.15*Math.sin(N.time*5+c.ph))}
 if(N.letter)glow(N.letter.x,N.letter.y-8,22,'195,139,255',0.35+0.15*Math.sin(N.time*3));
 if(N.ev&&N.ev.faeHelp)for(const c of N.chests)if(!c.open)glow(c.x,c.y-8,20,'127,245,210',0.25+0.1*Math.sin(N.time*2.5+c.x));
 for(const sh of N.shrooms||[])if(sh.k==='fae'&&Math.abs(sh.x-cam.x-VWW)<VWW+40&&Math.abs(sh.y-cam.y-VHH)<VHH+40)glow(sh.x-2,sh.y-6,14,'120,200,255',0.22+0.1*Math.sin(N.time*2+sh.ph));
 if(!NESF){for(const l of N.loot){const q=lootGl(l);glow(l.x,l.y-6,q[0],q[1],q[2]*(0.8+0.2*Math.sin(N.time*4+(l.ph||0))))}glow(N.hide.x+55,N.hide.y+55,60,'90,240,170',0.12+0.05*Math.sin(N.time*2.4));for(const g of N.guards)if(g.lantern&&g.ko<=0&&g.sleep<=0)glow(g.x+Math.cos(g.dir)*9,g.y-10,14,'255,240,180',0.5)}
 if(N.ti===2){if(!N.beams)N.beams=[0,1,2].map(i=>({x:250+i*480+rnd(-80,80),c:['255,80,80','80,140,255','255,210,90'][i]}));for(const b of N.beams){s.fillStyle=`rgba(${b.c},${0.06+0.02*Math.sin(N.time*0.7+b.x)})`;s.beginPath();s.moveTo(b.x,BW);s.lineTo(b.x+40,BW);s.lineTo(b.x+260,H*0.7);s.lineTo(b.x+180,H*0.7);s.closePath();s.fill()}}
 for(const a of N.amb){const k=Math.min(1,a.t,a.T-a.t);if(a.k==='ember'){s.fillStyle=`rgba(255,${120+((a.t*200)%80|0)},40,${k})`;s.fillRect(E2(a.x),E2(a.y),2,2)}else if(a.k==='moth'){const fl=Math.sin(N.time*30+a.ph)>0;s.fillStyle=fl?'#fce0a8':'#bcbcbc';s.fillRect(E2(a.x),E2(a.y),2,fl?2:1)}else if(a.k==='mote'){const k2=Math.min(1,a.t,a.T-a.t)*(0.6+0.4*Math.sin(N.time*3+a.ph));s.fillStyle=`rgba(${a.c},${k2})`;s.fillRect(E2(a.x),E2(a.y),2,2);s.fillStyle=`rgba(${a.c},${k2*0.25})`;s.fillRect(E2(a.x)-2,E2(a.y)-2,6,6)}else if(a.k==='fly'){if(Math.sin(N.time*3+a.ph)>0.2){s.fillStyle=`rgba(220,255,120,${k})`;s.fillRect(E2(a.x),E2(a.y),2,2)}}else{s.fillStyle=`rgba(220,210,190,${k*0.35})`;s.fillRect(E2(a.x),E2(a.y),2,2)}}
 // moths around torches
 for(const t of N.torches)if(t.out===0){for(let i=0;i<2;i++){const a=N.time*(2.2+i)+t.ph*3+i*3;s.fillStyle='rgba(252,224,168,0.9)';s.fillRect(E2(t.x+Math.cos(a)*(12+i*6)),E2(t.y-26+Math.sin(a*1.3)*8),2,2)}}
 s.globalCompositeOperation='source-over';
}
function drawHUD2(){drawHUD();heistHud()}
function drawOverlays(){heistDrawWorld();
 if(N.envoy&&!N.envoy.done&&N.envoy.prog>0&&P){const k=N.envoy.prog/6;s.strokeStyle='#c38bff';s.lineWidth=2;s.beginPath();s.arc(E2(P.x),E2(P.y)-30,8,-Math.PI/2,-Math.PI/2+k*TAU);s.stroke();s.lineWidth=1}
 // ptaki / nietoperze
 for(const c of N.crit)if(c.k==='bird'||c.k==='bat'){const img=CRIT[c.k==='bird'&&N.ti===2?'bat':c.k][Math.floor(N.time*(c.k==='bat'?14:8))%2];if(c.k==='bird'){s.globalAlpha=0.35;FR('#000000',c.x,c.y+60,6,2);s.globalAlpha=1}s.save();if(c.vx<0){s.translate(E2(c.x)*2,0);s.scale(-1,1)}DI(img,c.x-6,c.y-4);s.restore()}
 // vision cones
 for(const g of N.guards){if(g.ko>0||g.sleep>0||g.trip>0)continue;
  const rng=g.range*(1+0.08*N.alv)*(1+N.dawn*0.3)*(g.doze>0?0.35:1),fov=g.doze>0?g.fov*0.4:g.fov,n=18;s.beginPath();s.moveTo(g.x,g.y-4);
  for(let i=0;i<=n;i++){const a=g.dir-fov/2+fov*i/n,ex=g.x+Math.cos(a)*rng,ey=g.y+Math.sin(a)*rng;let tm=1;for(const o of N.obs){if(o.nolos)continue;const t=segRect(g.x,g.y,ex,ey,o);if(t>=0&&t<tm)tm=t}s.lineTo(g.x+(ex-g.x)*tm,g.y+(ey-g.y)*tm)}
  s.closePath();const al=g.state==='alert',su=g.sus>0.3||g.state==='sus'||g.state==='search';
  if(NESF){s.fillStyle=al?pat('cA','#f83800',1,1):su?pat('cS','#f8b800',0,1):pat('cP','#fce0a8',-1,1);s.fill()}else{const cc=coneCol(al,su),gr=s.createRadialGradient(g.x,g.y,0,g.x,g.y,rng);gr.addColorStop(0,`rgba(${cc},${al?0.4:su?0.34:0.26})`);gr.addColorStop(1,`rgba(${cc},0.08)`);s.fillStyle=gr;s.fill();s.strokeStyle=`rgba(${cc},${al?0.85:su?0.7:0.55})`;s.lineWidth=2;s.stroke()}
  if(g.smell&&mode==='play'){const r=g.smell*visMul(),st=Math.floor(r*0.2);for(let i=0;i<st;i++){const a=i/st*TAU+N.time*0.5;FR('rgba(248,184,0,.6)',g.x+Math.cos(a)*r,g.y+Math.sin(a)*r,2,2)}}
 }
 // characters visible in the dark
 if(mode!=='menu'&&!P.inHide){const set=heroSprites(G.ci,G.ch.c);if((occluded(P.x,P.y,13,40)||P.inBush)&&P.invis<=0)DI(set.silS,P.x-set.silS.width,P.y-42)}
 scrSpace(()=>{
  // znacznik gracza
  if(mode!=='menu'){const bx=BX(P.x),by=BY(P.y-52);const big=N.markT>0;const bob=Math.floor(N.time*4)%2;
   if(big){const k=(N.time*1.2)%1,r=Math.round(8+k*28);s.globalAlpha=1-k;s.fillStyle='#58f898';for(let i=0;i<24;i++){const a=i/24*TAU;s.fillRect(Math.round(bx+Math.cos(a)*r),Math.round(BY(P.y)+Math.sin(a)*r*0.7),2,2)}s.globalAlpha=1;T('YOU',bx,by-8-bob,'#58f898',{al:'center'})}
   const c=big?'#58f898':'#58f898';s.globalAlpha=big?1:0.75;s.fillStyle='#000000';s.fillRect(bx-3,by-1-bob,7,4);s.fillRect(bx-2,by+2-bob,5,2);s.fillRect(bx-1,by+3-bob,3,2);s.fillStyle=c;s.fillRect(bx-2,by-bob,5,1);s.fillRect(bx-1,by+1-bob,3,1);s.fillRect(bx,by+2-bob,1,1);s.globalAlpha=1}
  for(const g of N.guards){
   const bx=BX(g.x),top=BY(g.y-(g.boss?72:g.type==='eye'?30:g.type==='dog'?22:50));
   if(g.ko>0||g.sleep>0){if(g.sleep>0||g.down){const z=(N.time*1.2)%1;T('z',bx+4,top+4-z*6,'#f878f8');T('Z',bx+7,top-1-((z+0.5)%1)*6,'#f878f8')}continue}
   if(g.doze>0){const z=(N.time*1.2)%1;T('z',bx+5,top+2-z*6,'#b8b8f8')}
   const al2=g.state==='alert',shown=g.sus>0.02||al2;if(shown){const k2=al2?1:clamp(g.sus,0,1);s.fillStyle='#000000';s.fillRect(bx-8,top-5,16,4);s.fillStyle='#2c2c38';s.fillRect(bx-7,top-4,14,2);s.fillStyle=al2?(PREF.cb?'#d55e00':'#f83800'):k2>0.6?'#f8b800':'#f8d878';s.fillRect(bx-7,top-4,Math.max(1,Math.round(14*k2)),2)}
   const ic2=g.state==='alert'?'!':(g.state==='sus'||g.state==='search')?'?':'';
   if(ic2&&!g.say){const pop=g.iconT>1.1?Math.round((g.iconT-1.1)*12):0;T(ic2,bx,top-7-pop,ic2==='!'?'#f83800':'#f8b800',{al:'center',big:true})}
   if(g.maxHp&&g.type!=='eye'&&(g.hp<g.maxHp||g.boss||g.boss2)){const n=g.maxHp,w=n*3;for(let i=0;i<n;i++){s.fillStyle='#000000';s.fillRect(bx-(w>>1)+i*3-1,top+1,4,4);s.fillStyle=i<g.hp?'#f83800':'#545454';s.fillRect(bx-(w>>1)+i*3,top+2,2,2)}}
   if(g.pick>0)bar(bx-8,BY(g.y)+6,16,2,g.pick,'#58f898','#004058');
   if(g.boss)T(N.heart>=3?'Heart stolen':`Heart ${N.heart}/3`,bx,BY(g.y)+16,'#f87858',{al:'center'});
  }
  for(const c of N.chests)if(!c.open&&c.prog>0)bar(BX(c.x)-8,BY(c.y)+5,16,2,c.prog,'#58f898','#004058');
  BUBR=[];for(const b of N.bubbles){if(b.e&&(b.e.x!==undefined)&&b.t>0.05)bubble(b.e,b.s,1)}
  for(const t of N.texts){if(t.t>1.0&&Math.floor(t.t*12)%2)continue;T(t.s,BX(t.x),BY(t.y),t.c,{al:'center',big:t.big})}
 });
}
// ---------- HUD (buffer pixels)
function gem(x,y,v){const c=v<0.15?'#202048':v<0.45?'#008888':v<0.7?'#58f898':'#fcfcfc';const rows=[1,3,5,7,9,7,5,3,1];s.fillStyle='#000000';rows.forEach((w,i)=>s.fillRect(x-(w>>1)-1,y+i-5,w+2,1));s.fillStyle='#bcbcbc';s.fillRect(x-5,y-1,1,1);s.fillRect(x+5,y-1,1,1);s.fillStyle=c;rows.forEach((w,i)=>s.fillRect(x-(w>>1),y+i-4,w,1));s.fillStyle='#fcfcfc';s.fillRect(x-1,y-2,1,1)}
function chipBox(x,y,w,txt2,col,dk){x=Math.round(x);y=Math.round(y);w=Math.round(w);s.fillStyle='#000000';s.fillRect(x-1,y-1,w+2,13);s.fillStyle=dk;s.fillRect(x,y,w,11);s.fillStyle=col;s.fillRect(x,y,w,10);s.font=FONT;s.textAlign='left';s.textBaseline='alphabetic';const tx2=Math.round(x+w/2-s.measureText(txt2).width/2);s.fillStyle=dk;s.fillText(txt2,tx2+1,y+9);s.fillStyle='#fcfcfc';s.fillText(txt2,tx2,y+8)}
// Gracz na ekranie (w pikselach bufora) — HUD nie może go zasłaniać
let PB=null;
function hudA(x,y,w,h){if(!PB)return 1;const m=4;return (x-m<PB.x1&&x+w+m>PB.x0&&y-m<PB.y1&&y+h+m>PB.y0)?0.28:1}
function drawHUD(){
 const left=Math.max(0,N.dur-N.time),cx=VWW>>1;
 PB=null;if(P&&mode!=='menu'){const px=BX(P.x),py=BY(P.y);PB={x0:px-14,x1:px+14,y0:py-(N.time<8?62:32),y1:py+8,cy:py}}
 // połowa ekranu bez gracza: komunikaty idą tam, gdzie go nie ma
 const pTop=PB?PB.cy<VHH*0.55:false;
 // lewy panel: życie, doświadczenie, poziom
 const hpT=`${fmt(Math.max(0,G.hp))}`,lw=Math.max(100,72+tw(hpT)+16);s.globalAlpha=hudA(3,3,lw,36);panel(3,3,lw,36);
 const mh=maxHp(),hk=clamp(G.hp/mh,0,1),bw=lw-28-tw(hpT);bar(8,8,bw,5,hk,'#f83800','#381830');s.fillStyle='#000000';for(let i=1;i<mh&&mh<=30;i++)s.fillRect(8+Math.round(bw*i/mh),8,1,5);
 s.drawImage(HEART,bw+12,7);T(hpT,bw+21,15,'#fcfcfc');
 bar(8,19,lw-10,2,G.xp/xpNeed(),'#58f898','#004058');T(`Lv. ${G.lvl}${G.pendingLv?' +'+G.pendingLv:''}`,8,33,'#bcbcbc');
 // środek: noc i czas
 const nt=(G.endless&&G.wave>12)?L2('Endless night ','Noc bez końca ')+G.wave:`Night ${G.wave}/12`,pw=Math.max(64,tw(nt)+14,tw(String(Math.ceil(left)),true)+14);s.globalAlpha=hudA(cx-(pw>>1),3,pw,N.curse?52:36);panel(cx-(pw>>1),3,pw,36,true);
 T(nt,cx,14,'#bcbcbc',{al:'center'});T(String(Math.ceil(left)),cx,34,left<10?'#f8b800':'#fce0a8',{al:'center',big:true});
 if(N.curse)T(CU[N.curse].n,cx,51,'#f878f8',{al:'center'});
 // prawy panel: skarbiec, worek x mnożnik, alarm
 const vt=`Vault ${Math.floor(G.bank)}`,ct=String(Math.floor(G.carried)),mt=fmt2(G.mult),at=N.alv?`Alarm ${N.alv}: loot +${N.alv*15}%`:'Alarm';
 const cw2=Math.max(24,tw(ct)+10),mw=Math.max(24,tw(mt)+10),rw=Math.max(124,tw(vt)+24,cw2+mw+26,tw(at)+12),rx=VWW-rw-3;s.globalAlpha=hudA(rx,3,rw,52);panel(rx,3,rw,52);
 s.drawImage(COIN[0],rx+5,7);T(vt,rx+16,15,'#f8d878');
 chipBox(rx+5,20,cw2,ct,'#0058f8','#0000bc');T('×',rx+cw2+9,29,'#fcfcfc');chipBox(rx+cw2+18,20,mw,mt,'#f83800','#a81000');
 bar(rx+5,36,rw-10,3,N.alarm/100,N.alarm>66?'#f83800':N.alarm>33?'#e45c10':'#f8b800','#381830');s.fillStyle='#000000';for(const k of [0.34,0.67])s.fillRect(rx+5+Math.round((rw-10)*k),36,1,3);
 T(at,rx+5,50,'#bcbcbc');
 s.globalAlpha=1;
 if(G.tut){tutDraw()}
 else if(N.obj&&!N.tip){const o=N.obj,v=o.o.end?(N.st.spotted===0?'on track':'failed'):`${Math.min(o.n,Math.floor(o.o.v()*10)/10)}/${o.n}`;let t=`${o.o.t(o.n)}: ${N.objDone?'done':v}`;while(tw(t)>(VWW<300?VWW-10:VWW*0.5)&&t.length>8)t=t.slice(0,-2);s.globalAlpha=hudA(VWW-5-tw(t),58,tw(t),12);T(t,VWW-5,68,N.objDone?'#58f898':'#fce0a8',{al:'right'});s.globalAlpha=1}
 s.globalAlpha=hudA(VWW-4-G.tal.length*14,VHH-23,G.tal.length*14,18);G.tal.forEach((id,i)=>{const x=VWW-4-(G.tal.length-i)*14,y=VHH-22;s.fillStyle='#000000';s.fillRect(x-1,y-1,14,18);s.fillStyle=RARC[TL[id].r];s.fillRect(x,y,12,16);s.fillStyle='#000000';s.fillRect(x+1,y+1,10,14);s.drawImage(icon(TL[id].ic[0],TL[id].ic[1]),0,0,12,12,x+1,y+3,10,10)});
 const gy=VHH-(touchMode?62:26);s.globalAlpha=hudA(cx-40,gy-10,80,30);gem(cx,gy,P.vis);
 if(P.disg){T('disguised '+Math.ceil(P.disg.t)+' s',cx,gy-14,'#7ff5d2',{al:'center'})}
 T(P.inHide?'in the hideout':P.sneak?'sneaking':P.inBush?'in a bush':P.vis<0.15?'in the dark':P.vis<0.45?'in half-light':'you are seen!',cx,gy+16,P.vis>0.45?(PREF.cb?'#d55e00':'#f83800'):P.vis>0.15?'#f8d878':'#58f898',{al:'center'});
 let gx=4;const gyy=VHH-22-(touchMode?40:0);s.globalAlpha=hudA(0,gyy-1,gx+G.gadgets.length*20+120,20);
 for(const gd of G.gadgets){const d=GD[gd.id];s.fillStyle='#000000';s.fillRect(gx-1,gyy-1,20,20);s.fillStyle=gd.flash>0?'#fcfcfc':TIERC[gd.t];s.fillRect(gx,gyy,18,18);s.fillStyle='#000000';s.fillRect(gx+1,gyy+1,16,16);s.drawImage(icon(gd.id),gx+3,gyy+3);
  if(!d.passive&&gd.cd>0.15){const mx2=d.cd[gd.t]*cdMul(),k=clamp(gd.cd/mx2,0,1),hh=Math.round(16*k);s.fillStyle='rgba(0,0,0,.65)';s.fillRect(gx+1,gyy+17-hh,16,hh)}gx+=20}
 if(!touchMode){const k=clamp(P.dashCd/(P.dashMax||2.6),0,1),kh=clamp(P.hitCd/0.6,0,1),dl=G.f.blink?'Blink':'Dodge',dw=tw(dl)+12,hl='Hit [E]',hw=tw(hl)+12;
  panel(gx+2,gyy,dw,18);T(dl,gx+2+dw/2,gyy+11,k>0?'#7c7c7c':'#58f898',{al:'center'});bar(gx+5,gyy+14,dw-6,1,1-k,'#58f898','#004058');
  panel(gx+dw+6,gyy,hw,18);T(hl,gx+dw+6+hw/2,gyy+11,kh>0?'#7c7c7c':'#f87858',{al:'center'});bar(gx+dw+9,gyy+14,hw-6,1,1-kh,'#f87858','#381830')}
 s.globalAlpha=1;
 if(N.cash){const c=N.cash,t=c.t,y=pTop?VHH-(touchMode?110:76):(VHH>200?76:60);const ch=Math.floor(c.chips*Math.min(1,t/0.4)),mm=c.m*Math.min(1,Math.max(0,(t-0.35)/0.4)),tot=Math.floor(c.total*Math.min(1,Math.max(0,(t-0.8)/0.5)));
  if(t<1.8||Math.floor(t*10)%2){const w1=Math.max(30,tw(String(Math.floor(c.chips)))+10),w2=Math.max(26,tw(fmt2(c.m))+10),w3=Math.max(30,tw(String(Math.floor(c.total)),true)+6),W2=w1+w2+w3+40,x0=Math.round(cx-W2/2);panel(x0,y,W2,40,true);chipBox(x0+5,y+8,w1,String(ch),'#0058f8','#0000bc');T('×',x0+w1+9,y+17,'#fcfcfc');chipBox(x0+w1+18,y+8,w2,fmt2(mm),'#f83800','#a81000');T('=',x0+w1+w2+22,y+17,'#fcfcfc');T(String(tot),x0+w1+w2+32,y+22+(t>0.8&&t<1?1:0),'#f8d878',{big:true});T('to the vault',cx,y+35,'#bcbcbc',{al:'center'})}}
 const hx=BX(N.hide.x+55),hy=BY(N.hide.y+55);
 if(hx<0||hy<0||hx>VWW||hy>VHH){const a=Math.atan2(hy-VHH/2,hx-VWW/2),ex=Math.round(clamp(VWW/2+Math.cos(a)*VWW,10,VWW-10)),ey=Math.round(clamp(VHH/2+Math.sin(a)*VHH,60,VHH-30));const on=G.carried>20||N.hasHeart||N.dawn>0;const tri=(r,c)=>{s.fillStyle=c;s.beginPath();s.moveTo(ex+Math.cos(a)*r,ey+Math.sin(a)*r);s.lineTo(ex+Math.cos(a+2.4)*r,ey+Math.sin(a+2.4)*r);s.lineTo(ex+Math.cos(a-2.4)*r,ey+Math.sin(a-2.4)*r);s.closePath();s.fill()};tri(7,'#000000');tri(5,on&&Math.floor(N.time*3)%2?'#58f898':'#008888')}
 if(N.rival&&N.rival.state!=='ko'){const rv=N.rival,tx2=N.tip?'':`${rv.name}: ${Math.round(rv.sack)}g`;s.globalAlpha=hudA(VWW-5-tw(tx2),70,tw(tx2),12);T(tx2,VWW-5,80,'#f87858',{al:'right'});s.globalAlpha=1;const ax=BX(rv.x),ay=BY(rv.y);if(ax<0||ay<0||ax>VWW||ay>VHH){const a=Math.atan2(ay-VHH/2,ax-VWW/2),ex=Math.round(clamp(VWW/2+Math.cos(a)*VWW,10,VWW-10)),ey=Math.round(clamp(VHH/2+Math.sin(a)*VHH,64,VHH-30));const tri=(rad,c)=>{s.fillStyle=c;s.beginPath();s.moveTo(ex+Math.cos(a)*rad,ey+Math.sin(a)*rad);s.lineTo(ex+Math.cos(a+2.4)*rad,ey+Math.sin(a+2.4)*rad);s.lineTo(ex+Math.cos(a-2.4)*rad,ey+Math.sin(a-2.4)*rad);s.closePath();s.fill()};tri(7,'#000000');tri(5,'#f87858')}}
 if(N.msg){const a=Math.min(1,N.msg.t*2,(N.msg.T-N.msg.t)*4+0.2);if(a>0.3){const pop=(N.msg.T-N.msg.t)<0.12?2:0;T(N.msg.s,cx,Math.round(VHH*(pTop?0.74:0.3))-pop,N.msg.c,{al:'center',big:tw(N.msg.s,true)<VWW-16})}}
 if(N.tip){const lines=wrapT(N.tip.s,VWW-24),w=Math.min(VWW-10,Math.max(...lines.map(l=>tw(l)))+14),th=lines.length*12+6,ty=pTop?VHH-(touchMode?70:36)-th-6:(VHH>200?76:60);s.globalAlpha=hudA(cx-w/2|0,ty,w,th)<1?0.55:1;panel(cx-w/2|0,ty,w,th);lines.forEach((l,i)=>T(l,cx,ty+12+i*12,'#fce0a8',{al:'center'}));s.globalAlpha=1}
 if(touchMode){const toL=(x,y)=>[x*DPR/Z,y*DPR/Z];for(const [b,lab,on] of [[btnDash(),G.f.blink?'Blink':'Dodge',P.dashCd<=0],[btnSneak(),'Sneak',sneakToggle],[btnHit(),'Hit',P.hitCd<=0],...(Object.values(G.arrows||{}).some(v=>v>0)?[[btnArrow(),L2('Bow','Łuk'),true]]:[])]){const[x,y]=toL(b.x,b.y),r=b.r*DPR/Z;s.fillStyle='#000000';s.beginPath();s.arc(x,y,r+1,0,TAU);s.fill();s.fillStyle=on?'#008888':'#202048';s.beginPath();s.arc(x,y,r,0,TAU);s.fill();T(lab,x,y+3,'#fce0a8',{al:'center'})}
  if(touch.id!==null){const[ox2,oy2]=toL(touch.ox,touch.oy),[tx2,ty2]=toL(touch.x,touch.y),R2=50*DPR/Z;s.strokeStyle='#bcbcbc';s.beginPath();s.arc(ox2,oy2,R2,0,TAU);s.stroke();const dx=tx2-ox2,dy=ty2-oy2,l=Math.hypot(dx,dy),k=Math.min(1,R2/(l||1));s.fillStyle='#58f898';s.beginPath();s.arc(ox2+dx*k,oy2+dy*k,R2*0.4,0,TAU);s.fill()}}
}
const PROF={on:false,t:{},n:0};function PT(k,f){if(!PROF.on){f();return}const a=performance.now();f();PROF.t[k]=(PROF.t[k]||0)+performance.now()-a}
function render(){
 if(!N){ctx.fillStyle='#000';ctx.fillRect(0,0,cv.width,cv.height);return}
 let tx2,ty2;if(mode==='menu'){tx2=W/2+Math.cos(N.time*0.05)*420;ty2=H/2+Math.sin(N.time*0.07)*260}else{tx2=P.x+(P.moving?Math.cos(P.face)*22:0);ty2=P.y+(P.moving?Math.sin(P.face)*14:0)+Math.sin(N.time*0.8)*1.5}
 const k=mode==='menu'?1:0.075;cam.fx=lerp(cam.fx,tx2,k);cam.fy=lerp(cam.fy,ty2,k);
 const vw=VWW*2,vh=VHH*2;
 let cx=vw>=W?E2((W-vw)/2):clamp(E2(cam.fx-vw/2),0,W-vw),cy=vh>=H?E2((H-vh)/2):clamp(E2(cam.fy-vh/2),mode==='menu'?0:-116,H-vh+(mode==='menu'?0:(touchMode?130:56)));
 if(N.shake>0&&!PREF.noShake){cx+=E2(rnd(-N.shake,N.shake));cy+=E2(rnd(-N.shake,N.shake))}
 cam.x=cx;cam.y=cy;
 s.setTransform(1,0,0,1,0,0);s.fillStyle='#000000';s.fillRect(0,0,VWW,VHH);PT('parallax',drawParallax);
 s.setTransform(0.5,0,0,0.5,-cx/2,-cy/2);PT('world',drawWorld);
 if(NESF){drawGlows();s.setTransform(1,0,0,1,0,0);if(N.dawn>0){s.fillStyle=`rgba(255,160,110,${N.dawn*0.12})`;s.fillRect(0,0,VWW,VHH)}renderLight();nesFilter(lerp(curse('full')?1.7:2.3,0.8,N.dawn))}
 else{s.setTransform(1,0,0,1,0,0);PT('light',renderLightColor);s.save();s.beginPath();s.rect(BX(0),BY(0)-10,BX(W)-BX(0),BY(H)-BY(0)+10);s.clip();s.globalCompositeOperation='multiply';s.drawImage(lc2,0,0);s.restore();s.globalCompositeOperation='source-over';s.setTransform(0.5,0,0,0.5,-cx/2,-cy/2);if(!PREF.low)PT('glows',drawGlows);
  s.setTransform(1,0,0,1,0,0);if(!VIG||VIG.width!==VWW||VIG.height!==VHH){VIG=mkC(VWW,VHH);const vx=VIG.getContext('2d'),vg=vx.createRadialGradient(VWW/2,VHH/2,Math.min(VWW,VHH)*0.45,VWW/2,VHH/2,Math.hypot(VWW,VHH)*0.62);vg.addColorStop(0,'rgba(0,0,10,0)');vg.addColorStop(1,'rgba(0,0,10,0.5)');vx.fillStyle=vg;vx.fillRect(0,0,VWW,VHH)}s.drawImage(VIG,0,0);const vg=null;if(0){}}
 if(N.weather&&N.weather!=='clear')drawWeather();
 s.setTransform(0.5,0,0,0.5,-cx/2,-cy/2);PT('overlays',drawOverlays);if(N.rc==null&&P&&P.layer)drawLayer();
 s.setTransform(1,0,0,1,0,0);
 if(mode!=='menu'&&N.danger>0.02&&Math.floor(N.time*6)%2){s.fillStyle='#f83800';s.globalAlpha=N.danger;s.fillRect(0,0,VWW,2);s.fillRect(0,VHH-2,VWW,2);s.fillRect(0,0,2,VHH);s.fillRect(VWW-2,0,2,VHH);s.globalAlpha=1}
 if(mode==='play'||mode==='pause'||(mode==='trans'&&G))PT('hud',drawHUD2);
 if(TR)drawIris();
 ctx.drawImage(scr,0,0);
}
function drawIris(){
 const k=clamp(TR.t/TR.T,0,1),maxR=Math.hypot(VWW,VHH),r=TR.k==='in'?maxR*k*k:maxR*(1-k)*(1-k);
 const px2=clamp(BX(TR.x),0,VWW),py2=clamp(BY(TR.y),0,VHH);
 s.fillStyle='#000';s.beginPath();s.rect(0,0,VWW,VHH);s.arc(px2,py2,Math.max(0,Math.round(r)),0,TAU,true);s.fill('evenodd');
 if(TR.title&&k<0.85&&TR.k==='in'){if(k<0.6||Math.floor(k*20)%2){T(TR.title,VWW/2,VHH/2-6,'#fce0a8',{al:'center',big:tw(TR.title,true)<VWW-16});if(TR.sub)wrapT(TR.sub,VWW-24).forEach((l,i)=>T(l,VWW/2,VHH/2+12+i*10,TR.subc||'#f878f8',{al:'center'}))}}
}
