// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Art: painted interiors for cellars and upper floors, the rooftop chase scenery, the hideout, the map of
// Ashvale, a varied crowd, festival lanterns, the cloak, window and stair layering, guard attack and fall poses
const mkF=x=>(col,X,Y,W2=1,H2=1)=>{x.fillStyle=col;x.fillRect(X|0,Y|0,W2,H2)};
const lcg=sd=>()=>((sd=(sd*1664525+1013904223)>>>0)/4294967296);
// ---------- interiors
function layerBg(lv){if(lv.bg)return lv.bg;const B=lv.B,w=B.w>>1,h=B.h>>1,c=mkC(w,h),x=c.getContext('2d'),F=mkF(x),r=lcg((B.x*31+B.y*17)|0),cel=lv.kind==='cellar';
 if(cel){F('#1c1c22',0,0,w,h);
  for(let y=12;y<h;y+=7){const off=((y/7)|0)%2*5;for(let X=-off;X<w;X+=10){const t=r();F(t<0.3?'#3a3a44':t<0.6?'#44444e':t<0.85?'#34343c':'#4c4c56',X+1,y+1,9,6);F('#56565f',X+1,y+1,9,1);F('#2a2a32',X+1,y+6,9,1);if(r()<0.12)F('#24242a',X+3+r()*4,y+2,1,3);if(r()<0.08)F('#2c4a2c',X+2+r()*5,y+3,2,1)}}
  F('#16161c',0,0,w,12);for(let X=0;X<w+8;X+=8)for(let y=0;y<12;y+=4){const o=(y/4%2)*4;F(r()<0.5?'#2e2e38':'#262630',X+o-4,y,7,3);F('#3a3a46',X+o-4,y,7,1)}F('#0c0c10',0,11,w,1);
  for(let X=4;X<w-22;X+=26){if(r()<0.25)continue;F('#000',X,1,20,11);F('#3c2410',X+1,2,18,9);F('#5a3818',X+1,2,18,1);for(let i=0;i<4;i++)for(let j=0;j<2;j++){F('#140808',X+2+i*4,3+j*4,3,3);F(r()<0.7?'#7a1c2c':'#2c5a2c',X+3+i*4,4+j*4,1,1);F('#c8a060',X+2+i*4,4+j*4,1,1)}}
  for(const bx of [w-13,w-24]){if(bx<34)continue;F('#000',bx,h-15,10,13);F('#6a4020',bx+1,h-14,8,11);F('#8c5a28',bx+2,h-14,3,11);F('#a87038',bx+2,h-14,1,11);F('#34343e',bx+1,h-12,8,1);F('#34343e',bx+1,h-6,8,1);F('#5c5c68',bx+1,h-12,3,1)}
  for(let i=0;i<6;i++){F('rgba(200,200,220,.3)',i,12+i,1,1);F('rgba(200,200,220,.3)',i,12,1,1);F('rgba(200,200,220,.3)',0,12+i,1,1);F('rgba(200,200,220,.3)',w-1-i,12+i,1,1)}
  const px=w*0.4+r()*w*0.3,py=h*0.62;x.fillStyle='rgba(60,90,130,.4)';x.beginPath();x.ellipse(px,py,9,3,0,0,TAU);x.fill();F('rgba(200,220,255,.45)',px-4,py-1,5,1);lv.drip={x:B.x+px*2,y:B.y+py*2}}
 else{for(let y=12;y<h;y+=5){const off=((y/5)|0)*7%19;for(let X=-off;X<w;X+=19){const t=r();F(t<0.33?'#8c6034':t<0.66?'#7e5630':'#946a3a',X,y,19,5);F('#a47844',X,y,19,1);F('#5a3c1c',X,y+4,19,1);F('#5a3c1c',X+18,y,1,5);if(r()<0.3)F('#6a4824',X+4+r()*10,y+2,3,1);F('#3c2810',X+1,y+2,1,1)}}
  F('#4a2430',0,0,w,12);for(let X=0;X<w;X+=6){F('#5c2e3c',X,0,3,7);F('#6a3848',X+1,2,1,1);F('#6a3848',X+4,5,1,1)}F('#3c2410',0,7,w,5);F('#5a3818',0,7,w,1);for(let X=0;X<w;X+=8)F('#2c1c0c',X,8,1,4);F('#1c1008',0,11,w,1);
  for(let X=12;X<w-30;X+=34){F('#000',X,0,12,9);F('#1c2c4a',X+1,1,10,7);F('#5a7aa8',X+2,1,3,3);F('#a4c4fc',X+2,1,1,1);F('#3c2410',X+6,1,1,7);F('#7a1c2c',X+1,1,2,7);F('#7a1c2c',X+9,1,2,7);F('#a83c3c',X+1,1,1,7);x.fillStyle='rgba(120,150,220,.13)';x.beginPath();x.moveTo(X+1,12);x.lineTo(X+11,12);x.lineTo(X+22,38);x.lineTo(X-4,38);x.fill()}
  const rw=Math.min(46,w-30),rh=Math.min(24,h-34),rx=(w-rw)>>1,ry=((h-rh)>>1)+6;F('#000',rx-1,ry-1,rw+2,rh+2);F('#7a1c2c',rx,ry,rw,rh);F('#c8a030',rx+1,ry+1,rw-2,1);F('#c8a030',rx+1,ry+rh-2,rw-2,1);F('#c8a030',rx+1,ry+1,1,rh-2);F('#c8a030',rx+rw-2,ry+1,1,rh-2);F('#a83c3c',rx+3,ry+3,rw-6,rh-6);for(let i=0;i<rw-10;i+=6){F('#c8a030',rx+5+i,ry+(rh>>1),2,2);F('#3c1018',rx+7+i,ry+(rh>>1)-3,1,1);F('#3c1018',rx+7+i,ry+(rh>>1)+4,1,1)}for(let i=0;i<rw;i+=2){F('#e8d8b0',rx+i,ry-2,1,1);F('#e8d8b0',rx+i,ry+rh+1,1,1)}
  F('#000',w-16,0,14,17);F('#5a3818',w-15,1,12,15);F('#7a5028',w-15,1,12,1);F('#3c2410',w-9,2,1,13);F('#c8a060',w-11,8,1,2);F('#c8a060',w-8,8,1,2);F('#2c1c0c',w-15,15,12,1);
  F('#000',w-18,h-15,14,10);F('#6a4a28',w-17,h-14,12,4);F('#8c6034',w-17,h-14,12,1);F('#3c2410',w-16,h-10,1,4);F('#3c2410',w-7,h-10,1,4);F('#ece6d4',w-12,h-18,2,4);lv.candle={x:B.x+(w-11)*2,y:B.y+(h-20)*2}}
 x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,12,w,2);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,12,2,h);x.fillRect(w-2,12,2,h);x.fillRect(0,h-2,w,2);return lv.bg=c}
const bedSpr=()=>fxSpr('bed',28,14,P=>{P('#000',0,0,28,14);P('#5a3818',1,1,26,12);P('#7a5028',1,1,26,1);P('#3c2410',1,1,3,12);P('#ece6d4',4,2,22,10);P('#d4ccb8',4,10,22,2);P('#3c6c8c',11,2,15,10);P('#5a8aa8',11,2,15,2);P('#2c5270',11,10,15,2);P('#2c5270',15,4,1,6);P('#2c5270',21,4,1,6);P('#fcfcfc',5,3,5,7);P('#e8b48c',6,4,4,5);P('#503018',6,3,4,2);P('#3c2010',7,6);P('#3c2010',9,6);P('#c87850',8,8,2,1)});
const coinSpr=f=>fxSpr('coin'+f,4,4,P=>{if(f){P('#000',1,0,2,4);P('#f8d878',1,0,1,4);P('#ac7c00',2,0,1,4)}else{P('#000',0,1,4,2);P('#000',1,0,2,4);P('#f8b800',1,1,2,2);P('#fcfcfc',1,1);P('#ac7c00',2,2)}});
function drawLayer(){const L=P.layer;if(!L)return;const lv=L.lv,B=lv.B,cel=lv.kind==='cellar',t=N.time;
 s.fillStyle='rgba(4,4,10,.95)';s.fillRect(cam.x-40,cam.y-40,VWW*2+80,VHH*2+80);FR('#000000',B.x-8,B.y-8,B.w+16,B.h+16);FR(cel?'#2a2a32':'#3c2410',B.x-6,B.y-6,B.w+12,B.h+12);FR(cel?'#3a3a46':'#5a3818',B.x-6,B.y-6,B.w+12,2);DI(layerBg(lv),B.x,B.y);
 DI(stairSpr(lv.kind),lv.stairs.x-16,lv.stairs.y-14);
 const E=[];
 for(const k of lv.coins)if(!k.got)E.push({y:k.y,f:()=>{FR('rgba(0,0,0,.35)',k.x-4,k.y+2,8,3);DI(coinSpr(Math.floor(t*5+k.x)%2),k.x-4,k.y-6+Math.round(Math.sin(t*4+k.x))*2)}});
 for(const c of lv.chests)E.push({y:c.y,f:()=>{FR('rgba(0,0,0,.4)',c.x-14,c.y+2,28,5);DI(CHEST[c.open?1:0],c.x-14,c.y-18);if(!c.open&&((t+c.x)%2)<0.12)DI(SPARK[2],c.x+4,c.y-20)}});
 for(const r of lv.rats)if(!r.dead)E.push({y:r.y,f:()=>{const im=CRIT.rat&&CRIT.rat[Math.floor(r.t*8)%CRIT.rat.length];if(!im)return;FR('rgba(0,0,0,.3)',r.x-6,r.y,12,3);if(r.vx<0){s.save();s.translate(E2(r.x),0);s.scale(-1,1);DI(im,-im.width,r.y-im.height*2);s.restore()}else DI(im,r.x-im.width,r.y-im.height*2)}});
 if(lv.sleeper){const z=lv.sleeper;E.push({y:z.y,f:()=>{FR('rgba(0,0,0,.4)',z.x-28,z.y+6,56,5);DI(bedSpr(),z.x-28,z.y-20);const br=Math.floor(t*0.8)%2;FR('#5a8aa8',z.x-6,z.y-16+br*2,30,2);if(!z.picked)for(let i=0;i<2;i++){const ph=(t*0.5+i*0.5)%1,X=z.x-14+ph*10,Y=z.y-26-ph*20;s.globalAlpha=1-ph;FR('#bcd4fc',X,Y,6,2);FR('#bcd4fc',X+2,Y+2,2,2);FR('#bcd4fc',X,Y+4,6,2);s.globalAlpha=1}}})}
 E.push({y:P.y,f:()=>{FR('rgba(0,0,0,.4)',P.x-10,P.y+2,20,6);const img=heroImg(P.face,P.anim,P.moving,P.sneak);DI(img,P.x-img.width,P.y+6-48+(P.sneak?2:0))}});
 E.sort((a,b)=>a.y-b.y);for(const e of E)e.f();
 if(lv.drip){const ph=(t*0.7)%1,d=lv.drip;if(ph<0.6)FR('#a4c4fc',d.x,B.y+24+(d.y-B.y-24)*(ph/0.6)**2,2,4);else{s.strokeStyle=`rgba(200,220,255,${1-(ph-0.6)/0.4})`;s.lineWidth=1;s.beginPath();s.ellipse(E2(d.x),E2(d.y),(ph-0.6)*30,(ph-0.6)*10,0,0,TAU);s.stroke()}}
 else for(let i=0;i<12;i++){const mx=B.x+((i*71+t*(4+i%3))%B.w),my=B.y+26+((i*53+Math.sin(t*0.7+i)*10+B.h)%(B.h-30));s.globalAlpha=0.25+0.2*Math.sin(t*2+i);FR('#fce0a8',mx,my,2,2)}
 s.globalAlpha=1;s.fillStyle='rgba(4,4,16,.42)';s.fillRect(B.x,B.y,B.w,B.h);
 s.globalCompositeOperation='lighter';const g=glowSpr(48,'255,190,110'),fl=0.05*Math.sin(t*11)+0.03*Math.sin(t*23);s.globalAlpha=0.42+fl;s.drawImage(g,E2(P.x)-130,E2(P.y)-150,260,260);
 if(lv.candle){const c=lv.candle;s.globalAlpha=0.5+fl*2;s.drawImage(g,c.x-70,c.y-70,140,140);s.globalAlpha=1;s.globalCompositeOperation='source-over';FR(Math.floor(t*10)%2?'#f8b800':'#f8d878',c.x-2,c.y-4-(Math.floor(t*7)%2)*2,4,6);FR('#fcfcfc',c.x-1,c.y,2,2)}
 s.globalAlpha=1;s.globalCompositeOperation='source-over';
 drawStairs();for(const c of lv.chests)drawLock(c)}
// ---------- windows and stairs: wall windows and stair hatches sort with the characters, dormers sit on the roof
function drawWindows(){const t=N.time;for(const w of N.windows||[]){if(!inV(w.x,w.y))continue;const ra=w.B?w.B.roofA:1;if(ra>0.05){s.globalAlpha=ra;DI(dormSpr(),w.x-13,w.y-40);winDraw(w,t);s.globalAlpha=1}}
 for(const o of N.torches)if(o.fallen){FR('#000000',o.x-12,o.y-4,24,8);FR('#242424',o.x-10,o.y-2,18,4);FR('#7c7c7c',o.x-10,o.y-2,18,1);FR('#242424',o.x+8,o.y-4,4,8);FR('#503000',o.x+12,o.y,3,2)}}
function winDraw(w,t){const k=w.broken?'broken':w.lit?'lit':'dark';DI(winSpr(k),w.x-9,w.y-30);if(k==='lit'){const ph=(t*0.07+w.x*0.013)%1;if(ph<0.1){const sx=w.x-5+ph/0.1*7;FR('#5a3010',sx,w.y-22,3,8);FR('#5a3010',sx,w.y-25,3,3)}
  if(!PREF.low&&!NESF){const a=s.globalAlpha;s.globalCompositeOperation='lighter';s.globalAlpha=a*(0.16+0.04*Math.sin(t*9+w.x));s.drawImage(glowSpr(24,'255,180,90'),w.x-26,w.y-46,52,52);s.globalAlpha=a;s.globalCompositeOperation='source-over'}}}
function artSorted(L){const t=N.time;polishSorted(L);for(const w of N.windows||[])if(inV(w.x,w.y)&&w.B&&w.B.roofA<0.95)L.push({y:w.y+3,f:()=>winDraw(w,t)});
 if(!P.layer)for(const lv of N.layers||[])if(inV(lv.stairs.x,lv.stairs.y))L.push({y:lv.stairs.y-13,f:()=>DI(stairSpr(lv.kind),lv.stairs.x-16,lv.stairs.y-14)})}
function drawStairs(){for(const lv of N.layers||[]){const st=lv.stairs;if(P.layer&&P.layer.lv!==lv)continue;if(!P.layer&&lv.B.roofA>0.5)continue;
  const cel=lv.kind==='cellar',up=cel===!!P.layer,b=Math.round(Math.sin(N.time*5))*2,ax=st.x,ay=st.y-24+b;FR('#000000',ax-5,ay-2,10,8);if(up){FR('#f8d878',ax-1,ay,2,2);FR('#f8d878',ax-3,ay+2,6,2)}else{FR('#f8d878',ax-3,ay,6,2);FR('#f8d878',ax-1,ay+2,2,2)}
  if(D(P.x,P.y,st.x,st.y)<60)T2(cel?(P.layer?L2('up','w górę'):L2('cellar','piwnica')):(P.layer?L2('down','w dół'):L2('upstairs','piętro')),st.x,st.y-34,'#f8d878')}}
// ---------- the cloak
function drawCape(L){if(!P||!P.cape||P.inHide||P.disg||P.layer||PREF.low)return;const front=Math.sin(P.face)<-0.3;L.push({y:P.y+(front?0.2:-0.2),f:()=>{const C=P.cape.p,n=C.length,col=shadeHex(G.ch.c,-0.3),dk=shadeHex(G.ch.c,-0.55),hi=shadeHex(G.ch.c,-0.12),pts=[];
  for(let i=0;i<n-1;i++)for(let j=0;j<3;j++){const f=j/3,k=(i+f)/(n-1);pts.push([lerp(C[i].x,C[i+1].x,f),lerp(C[i].y,C[i+1].y,f),6+k*7])}
  for(const[x,y,w]of pts)FR('#000000',x-w/2-2,y-2,w+4,6);for(const[x,y,w]of pts){FR(dk,x-w/2,y,w,4);FR(col,x-w/2,y,w-2,4);FR(hi,x-w/2,y,2,4)}
  const e=pts[pts.length-1];FR(dk,e[0]-e[2]/2,e[1]+2,e[2],2)}})}
// ---------- festival lanterns
function drawLantern(t){const x=t.x,y=t.y,c=['#f83800','#f8b800','#f878f8','#58d854'][Math.floor(t.ph)%4],sw=Math.round(Math.sin(N.time*2+t.ph))*2;FR('rgba(0,0,0,.4)',x-6,y+2,12,4);FR('#242424',x-2,y-36,4,40);FR('#5a3818',x-1,y-36,2,40);FR('#242424',x-2,y-38,14,3);
 const lx=x+7+sw,ly=y-35;FR('#c8a060',lx,ly,2,3);FR('#000000',lx-5,ly+3,12,14);FR(t.out===0?c:'#4a3a3a',lx-4,ly+4,10,12);if(t.out===0){FR('#fce0a8',lx-2,ly+6,6,8);FR('#fcfcfc',lx-1,ly+8,2,3)}FR('#3c2410',lx-4,ly+4,10,1);FR('#3c2410',lx-4,ly+15,10,1);FR('#c8a030',lx,ly+17,2,4)}
function festDraw(){if(N.event!=='festival')return;if(!N.fstr){N.fstr=[];const ls=N.torches.filter(t=>t.lantern);for(let i=0;i<ls.length;i++)for(let j=i+1;j<ls.length;j++){const d=D(ls[i].x,ls[i].y,ls[j].x,ls[j].y);if(d>60&&d<300&&N.fstr.length<10)N.fstr.push([ls[i],ls[j]])}
   const f=N.floorCv&&N.floorCv.getContext('2d');if(f){const pal=['#f83800','#f8b800','#3cbcfc','#f878f8','#58f898','#fcfcfc'];for(const h of N.hubs||[])for(let i=0;i<220;i++){const a=R()*TAU,d=Math.sqrt(R())*150;f.fillStyle=pick(pal);f.fillRect(((h.x+Math.cos(a)*d)/2)|0,((h.y+Math.sin(a)*d*0.8)/2)|0,1,1)}}}
 const t=N.time,pal=['#f83800','#f8b800','#3cbcfc','#f878f8','#58f898'];for(const[a,b]of N.fstr){if(!inV(a.x,a.y)&&!inV(b.x,b.y))continue;const n=14;for(let i=0;i<=n;i++){const f=i/n,x=lerp(a.x,b.x,f),y=lerp(a.y,b.y,f)-38+Math.sin(f*Math.PI)*16+Math.sin(t*1.5+f*5+a.ph)*2*Math.sin(f*Math.PI);FR('#1c140c',x,y,2,2);if(i%2===1&&i<n){const c=pal[(i>>1)%5];FR('#000000',x-3,y+2,8,9);FR(c,x-2,y+3,6,7);FR('#fce0a8',x-1,y+5,3,3)}}}}
// ---------- townsfolk
const CITV=[{s:{team:'#a84a2a',cloth:'#5a2c18',helm:'cap',hair:'#503018',beard:'#503018',belt:1,pouch:1}},{s:{team:'#3c6c8c',cloth:'#28485c',hair:'#a06030',robe:1,trim:'#e8e0d0'}},{s:{team:'#6a8a3a',hoodC:'#5a7a2a',cloth:'#3c4a20',helm:'hood',belt:1}},
 {s:{team:'#8c8c8c',cloth:'#5c5c5c',hair:'#e8e8e8',beard:'#e8e8e8',robe:1,weapon:'staff'},k:0.94},{s:{team:'#c8a030',cloth:'#7a5c18',hair:'#e8c860'},k:0.78},{s:{team:'#7a3aa8',cloth:'#4a2068',helm:'cap',cape:1,trim:'#f8d878',belt:1,pouch:1,beard:'#1c1010'}},
 {s:{team:'#a83c5a',hoodC:'#8c2c48',cloth:'#5c1c30',helm:'hood',robe:1}},{s:{team:'#8c6034',hoodC:'#6a4420',cloth:'#4a3018',helm:'hood',robe:1,belt:1}},{s:{team:'#506070',cloth:'#2c3844',helm:'cap',beard:'#1c1010',hair:'#1c1010',belt:1}},
 {s:{team:'#3a8a5a',cloth:'#205a38',hair:'#1c1010',robe:1,trim:'#f8d878'}},{s:{team:'#f878a8',hoodC:'#c85080',cloth:'#8c3058',helm:'hood'},k:0.8},{s:{team:'#e8e0d0',cloth:'#8c6034',hair:'#503018',beard:'#6a4a2a',belt:1},k:1.08}];
function citSet(i){const k='cit'+i;if(!SPR[k]){const v=CITV[i%CITV.length];buildCharSprites(k,{armor:0,face:1,leather:'#5a3818',glove:null,eyes:'#fcfcfc',weapon:'none',...v.s},false,v.k||0,true)}return SPR[k]}
// ---------- the rooftop chase
let RCSKY=null,RCST=[];
function rcStrip(i){if(RCST[i])return RCST[i];const w=480,h=130,c=mkC(w,h),x=c.getContext('2d'),F=mkF(x),r=lcg(77+i*991),col=i?'#1c1838':'#14102a';let X=0;
 while(X<w){const bw=16+r()*26|0,bh=(i?24:44)+r()*(i?44:60)|0,Y=h-bh;F(col,X,Y,bw,bh);const t=r();if(t<0.35){for(let k=0;k<bw/2;k++)F(col,X+k,Y-k-1,bw-k*2,1)}else if(t<0.5){F(col,X+(bw>>1)-2,Y-18,4,18);for(let k=0;k<5;k++)F(col,X+(bw>>1)-2+((k/2)|0),Y-18-k*2,4-k+1>0?Math.max(1,4-k):1,2)}else if(t<0.7)F(col,X+3,Y-6,3,6);
  for(let wy=Y+5;wy<h-4;wy+=8)for(let wx=X+3;wx<X+bw-3;wx+=6)if(r()<(i?0.16:0.1)){F(i?'#f8d878':'#c8a860',wx,wy,2,3);if(i)F('#fce8b0',wx,wy,1,1)}X+=bw+(r()<0.3?2:0)}
 if(!i){F(col,300,h-112,34,112);F(col,310,h-128,6,16);F(col,322,h-124,6,12);for(let k=0;k<8;k++)F(col,311+((k/3)|0),h-128-k,Math.max(1,4-((k/2)|0)),1);F('#f8d878',314,h-90,6,9);F('#f8b800',316,h-88,2,5)}
 return RCST[i]=c}
function rcSegSpr(q,h){if(q.spr&&q.sprH===h)return q.spr;const w=Math.max(8,Math.round(q.x1-q.x0)),c=mkC(w,h),x=c.getContext('2d'),F=mkF(x),r=lcg((q.x0*13+7)|0),T=T4(q.c);
 F('#000',0,0,w,h);for(let y=1;y<16;y++){const row=(y-1)>>2,yr=(y-1)&3;for(let X=1;X<w-1;X++){const col=(X+(row&1)*3)%6;let t=y<3?3:y<9?2:1;if(yr===3)t=Math.max(0,t-1);if(col===0)t=Math.max(0,t-1);if(yr===0&&col===2)t=Math.min(3,t+1);x.fillStyle=T[t];x.fillRect(X,y,1,1)}}
 F(T[3],1,1,w-2,1);F('#000',0,16,w,1);
 if(r()<0.6){F('#b8a888',1,17,w-2,h);for(let i=0;i<w*h/40;i++)F('#a89878',1+r()*(w-3),20+r()*(h-20),2,1);for(let X=1;X<w;X+=22)F('#3c2410',X,17,2,h);for(let y=42;y<h;y+=34)F('#3c2410',1,y,w-2,2);for(let X=24;X<w-20;X+=44){for(let k=0;k<20;k++)F('#3c2410',X+k,43+k,2,1)}
  for(let X=9;X<w-12;X+=22)for(let y=24;y<h;y+=34){const lit=r()<0.35;F('#000',X-1,y-1,10,13);F(lit?'#f8b850':'#1c2c4a',X,y,8,11);F(lit?'#fcd890':'#5a7aa8',X+1,y+1,2,3);F('#3c2410',X+4,y,1,11);F('#3c2410',X,y+5,8,1);F('#8c7c6c',X-1,y+11,10,1)}}
 else{for(let y=17;y<h;y+=4){const o=((y/4)|0)%2*4;for(let X=1-o;X<w-1;X+=8){F(r()<0.5?'#6a3a2a':'#5a3024',Math.max(1,X),y,Math.min(7,w-2-Math.max(1,X)),3)}}for(let X=10;X<w-12;X+=26)for(let y=26;y<h;y+=30){const lit=r()<0.3;F('#000',X-1,y-1,10,13);F(lit?'#f8b850':'#14203a',X,y,8,11);F(lit?'#fcd890':'#3c5a88',X+1,y+1,2,3);F('#8c8c8c',X-1,y+11,10,1);F('#3c2410',X+4,y,1,11)}}
 x.fillStyle='rgba(0,0,0,.45)';x.fillRect(1,17,w-2,3);F('#000',0,0,1,h);F('#000',w-1,0,1,h);q.spr=c;q.sprH=h;return c}
const chimSpr=()=>fxSpr('chim',9,14,P=>{P('#000',0,0,9,14);P('#6a3a2a',1,2,7,12);for(let y=2;y<14;y+=3)for(let X=1+((y/3)|0)%2*2;X<8;X+=4)P('#8c4a34',X,y,3,2);P('#4a4a52',0,0,9,3);P('#6c6c74',1,0,7,1);P('#5a3024',1,2,2,12)});
function drawRoofChase(){const r=N.rc;if(!r)return;s.save();s.setTransform(1,0,0,1,0,0);const w=VWW,h=VHH;
 if(!RCSKY||RCSKY.width!==w||RCSKY.height!==h){RCSKY=mkC(w,h);const x=RCSKY.getContext('2d'),g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#08081c');g.addColorStop(0.6,'#241c44');g.addColorStop(1,'#3c2c58');x.fillStyle=g;x.fillRect(0,0,w,h);const rr=lcg(5);for(let i=0;i<110;i++){x.fillStyle=rr()<0.3?'#fcfcfc':'#a4a4c8';x.fillRect(rr()*w|0,rr()*h*0.6|0,1,1)}x.fillStyle='#ece6d4';x.beginPath();x.arc(w*0.8,h*0.2,10,0,TAU);x.fill();x.fillStyle='#d0c8b0';x.fillRect(w*0.8-4,h*0.2-3,3,2);x.fillRect(w*0.8+2,h*0.2+3,2,2)}
 s.drawImage(RCSKY,0,0);const cx=r.x-w*0.35,base=h*0.72;
 for(let i=0;i<8;i++)if(Math.sin(r.t*3+i*2.3)>0.6){s.fillStyle='#fcfcfc';s.fillRect((i*47+13)%w,(i*29+7)%(h*0.5|0),1,1)}
 s.globalCompositeOperation='lighter';s.globalAlpha=0.35;s.drawImage(glowSpr(48,'236,230,212'),w*0.8-40,h*0.2-40,80,80);s.globalAlpha=1;s.globalCompositeOperation='source-over';
 s.fillStyle='rgba(60,56,100,.55)';for(let i=0;i<6;i++){const X=((i*173-cx*0.08-r.t*6)%(w+160)+w+160)%(w+160)-80,Y=h*0.12+((i*41)%Math.round(h*0.3));s.fillRect(X|0,Y|0,46+i*8,3);s.fillRect((X+8)|0,(Y-2)|0,26+i*4,2);s.fillRect((X+14)|0,(Y+3)|0,30,2)}
 for(let i=0;i<2;i++){const st=rcStrip(i),off=((cx*(i?0.45:0.2))%480+480)%480,Y=(base-(i?70:96))|0;for(let X=-off;X<w;X+=480)s.drawImage(st,X|0,Y);s.fillStyle=i?'#1c1838':'#14102a';s.fillRect(0,Y+130,w,h)}
 for(const q of r.segs){const X0=(q.x0-cx)|0,X1=(q.x1-cx)|0;if(X1<-10||X0>w+10)continue;const Y=(base-q.h)|0;s.drawImage(rcSegSpr(q,h),X0,Y);
  if(q.ch>0){const cX=(q.x0+q.ch-cx)|0;s.drawImage(chimSpr(),cX-4,Y-13);for(let i=0;i<3;i++){const ph=(r.t*0.9+i/3)%1;s.fillStyle=`rgba(150,150,170,${0.5*(1-ph)})`;s.fillRect((cX-2+ph*10)|0,(Y-16-ph*26)|0,3+ph*4,3+ph*3)}}}
 const set=heroSprites(G.ci,G.ch.c),F2=set.r||set.d,img=F2[r.ground?WALK6[Math.floor(r.t*14)%6]:1]||F2[0],px=(r.x-cx-img.width/2)|0,py=(base+r.y-img.height+3)|0;
 s.fillStyle='rgba(252,252,252,.35)';for(let i=0;i<4;i++){const ly=py+4+((i*7+Math.floor(r.t*20)*3)%img.height);s.fillRect(px-14-((i*5)%9),ly,8+(i%2)*4,1)}
 s.fillStyle=shadeHex(G.ch.c,-0.4);for(let i=0;i<5;i++)s.fillRect(px-2-i*2,py+7+i+Math.round(Math.sin(r.t*18+i)*1),3,5-i>1?5-i:1);
 if(r.ground){s.fillStyle='rgba(0,0,0,.4)';s.fillRect(px+2,py+img.height-3,img.width-4,2);s.drawImage(img,px,py)}else{s.save();s.translate(px+img.width/2,py+img.height/2);s.rotate(Math.max(-0.5,Math.min(0.6,r.vy/400)));s.drawImage(img,-img.width/2,-img.height/2);s.restore()}
 for(const d of r.dust){s.fillStyle=`rgba(210,200,190,${0.6-d.t*1.4})`;const dx=(d.x-cx)|0,dy=(base+r.y)|0;s.fillRect(dx-6-d.t*20,dy-1-d.t*8,4,3);s.fillRect(dx+4+d.t*14,dy-2-d.t*6,3,3);s.fillRect(dx-1,dy-d.t*12,2,2)}
 if(!r.gsk)r.gsk=(N.guards.find(g=>g.type==='guard')||{}).skin;const gs=SPR[r.gsk]||null,gfr=gs&&(gs.r||gs.d);if(gfr){const gi=gfr[WALK6[Math.floor(r.t*13)%6]]||gfr[0],gx=(r.pur-cx-gi.width/2)|0,seg=r.segs.find(q=>r.pur>=q.x0&&r.pur<=q.x1),gy=(base-(seg?seg.h:40)-gi.height+3-(seg?0:Math.abs(Math.sin(r.t*6))*14))|0;s.drawImage(gi,gx,gy);if(Math.floor(r.t*2)%3===0){s.fillStyle='#f83800';s.fillRect(gx+gi.width/2-1,gy-9,2,5);s.fillRect(gx+gi.width/2-1,gy-3,2,2)}}
 const left=Math.max(0,(r.end-r.x)/165),bw=Math.min(120,w*0.4),k=clamp(r.x/r.end,0,1);s.fillStyle='#000';s.fillRect((w-bw)/2-1,8,bw+2,5);s.fillStyle='#3c3458';s.fillRect((w-bw)/2,9,bw,3);s.fillStyle='#f8d878';s.fillRect((w-bw)/2,9,bw*k,3);s.fillStyle='#f83800';s.fillRect((w-bw)/2+bw*clamp(r.pur/r.end,0,1)-1,8,2,5);
 T(L2('Jump','Skok')+` [${keyName('dash')}]`,w/2,26,'#f8d878',{al:'center'});s.restore()}
// ---------- the hideout
function paintHideout(){const w=256,h=120,c=mkC(w,h),x=c.getContext('2d'),F=mkF(x),r=lcg(41),H2=META.hide||{};
 F('#14100c',0,0,w,h);for(let y=0;y<70;y+=7){const o=((y/7)|0)%2*7;for(let X=-o;X<w;X+=14){const t=r();F(t<0.3?'#3a2c22':t<0.6?'#44342a':t<0.85?'#32261c':'#4c3c30',X,y,13,6);F('#56463a',X,y,13,1);F('#241a12',X,y+5,13,1);if(r()<0.1)F('#2c4a2c',X+2+r()*8,y+2,2,1);if(r()<0.08)F('#1c140c',X+3+r()*6,y+1,1,3)}}
 // arched alcove with a sewer grate and moonlight
 F('#000',112,26,34,44);F('#0c1420',114,28,30,42);for(let k=0;k<6;k++){F('#000',112+k,26-k,34-k*2,1);F('#0c1420',114+k,27-k,30-k*2,1)}for(let X=118;X<142;X+=6)F('#3a3a46',X,24,2,46);F('#3a3a46',114,44,30,2);F('#a4c4fc',126,30,3,3);x.fillStyle='rgba(120,150,220,.10)';x.beginPath();x.moveTo(116,70);x.lineTo(142,70);x.lineTo(170,120);x.lineTo(90,120);x.fill();
 // floor
 for(let y=70;y<h;y+=6){const o=((y/6)|0)*9%23;for(let X=-o;X<w;X+=23){const t=r();F(t<0.4?'#5a3c1c':t<0.75?'#4e3418':'#644424',X,y,23,6);F('#70502c',X,y,23,1);F('#2c1c0c',X,y+5,23,1);F('#2c1c0c',X+22,y,1,6)}}F('rgba(0,0,0,.45)',0,70,w,3);
 // beams
 for(const X of [0,84,170,250]){F('#000',X,0,7,72);F('#4a3018',X+1,0,5,71);F('#6a4828',X+1,0,1,71)}F('#000',0,6,w,7);F('#4a3018',0,7,w,5);F('#6a4828',0,7,w,1);for(const X of [6,90,176,244]){for(let k=0;k<8;k++)F('#3c2410',X+k,13+k,2,1)}
 // hanging lantern
 F('#c8a060',128,12,1,8);F('#000',124,20,9,10);F('#3c2410',125,21,7,8);F('#f8b800',126,22,5,6);F('#fcf8d0',127,23,3,3);x.fillStyle='rgba(248,184,0,.14)';x.beginPath();x.arc(128,26,44,0,TAU);x.fill();x.fillStyle='rgba(248,184,0,.10)';x.beginPath();x.arc(128,26,24,0,TAU);x.fill();
 // shelf with loot, map and wanted poster on the wall
 F('#000',24,34,50,3);F('#6a4828',25,34,48,2);F('#3c2410',28,36,2,4);F('#3c2410',68,36,2,4);for(let i=0;i<6;i++){const X=27+i*8,c2=['#7a1c2c','#2c5a2c','#3c6c8c','#c8a030','#7a3aa8','#bcbcbc'][i];F('#000',X,26,5,8);F(c2,X+1,27,3,7);F('#fcfcfc',X+1,28,1,2);F('#c8a060',X+1,25,3,2)}
 F('#000',182,24,30,22);F('#c8b890',183,25,28,20);F('#a89868',183,43,28,2);F('#3c6c8c',185,36,8,6);x.strokeStyle='#a84a2a';x.lineWidth=1;x.beginPath();x.moveTo(190,30);x.lineTo(198,34);x.lineTo(204,29);x.stroke();F('#a81000',203,28,2,2);F('#5a4a3a',196,37,10,1);F('#5a4a3a',198,40,8,1);
 F('#000',220,26,14,18);F('#e8d8b0',221,27,12,16);F('#3c2c1c',224,29,6,6);F('#a81000',223,37,8,1);F('#3c2c1c',223,40,8,1);
 // barrels, crate, loot pile
 for(const X of [150,160]){F('#000',X,54,11,17);F('#6a4020',X+1,55,9,15);F('#8c5a28',X+2,55,3,15);F('#a87038',X+2,55,1,15);F('#34343e',X+1,58,9,1);F('#34343e',X+1,66,9,1)}F('#000',154,44,12,11);F('#8c6034',155,45,10,9);F('#a47844',155,45,10,1);F('#5a3c1c',155,49,10,1);F('#5a3c1c',159,45,1,9);
 F('#000',92,62,18,9);F('#ac7c00',93,64,16,7);for(let i=0;i<10;i++)F(r()<0.5?'#f8b800':'#f8d878',94+r()*13,63+r()*6,2,2);F('#fcfcfc',98,64,1,1);F('#3cbcfc',104,65,2,2);
 // rug
 F('#000',96,86,64,20);F('#7a1c2c',97,87,62,18);F('#c8a030',98,88,60,1);F('#c8a030',98,103,60,1);F('#a83c3c',101,91,54,10);for(let X=104;X<152;X+=8)F('#c8a030',X,95,3,2);
 // upgrades
 for(let i=0;i<(H2.bunks|0)+1;i++){const X=8+i*24;F('#000',X,50,22,21);F('#5a3818',X+1,51,20,19);F('#3c2410',X+1,51,2,19);F('#3c2410',X+19,51,2,19);F('#ece6d4',X+3,53,16,4);F('#a84a2a',X+3,57,16,6);F('#c85a3a',X+3,57,16,1);F('#fcfcfc',X+4,53,5,3)}
 if(H2.bench){F('#000',176,54,52,17);F('#6a4a28',177,58,50,5);F('#8c6034',177,58,50,1);F('#3c2410',179,63,2,8);F('#3c2410',223,63,2,8);F('#bcbcbc',184,52,2,6);F('#5a3818',183,50,4,3);F('#58d854',194,54,5,4);F('#e45c10',204,55,4,3);F('#7c7c8c',212,53,8,2);F('#5a3818',215,55,2,3);F('#f8d878',190,56,2,2)}
 if(H2.table){F('#000',34,82,50,22);F('#5a3818',35,88,48,4);F('#3c2410',37,92,2,12);F('#3c2410',79,92,2,12);F('#c8b890',39,80,40,9);F('#a89868',39,88,40,1);F('#a84a2a',50,83,6,2);F('#3c6c8c',62,82,10,2);F('#a81000',70,85,2,2);F('#ece6d4',42,76,2,4);F('#f8b800',42,74,2,2)}
 if(H2.stash){F('#000',210,84,30,20);F('#3c2c1c',211,85,28,18);F('#5a4428',211,85,28,2);F('#ac7c00',211,92,28,2);F('#f8d878',223,90,4,6);F('#000',224,93,2,2);F('#f8d878',214,82,3,3);F('#f8b800',219,81,3,3);F('#3cbcfc',232,82,3,3)}
 if(H2.fence){F('#000',170,78,16,26);F('#7a3aa8',171,79,14,24);F('#9a5ac8',171,79,2,24);F('#fcfcfc',174,84,8,4);F('#f8b800',176,92,5,5);F('#000',177,94,2,1)}
 if(H2.quiver){F('#000',236,34,10,38);F('#5a3818',237,44,8,27);F('#7a5028',237,44,2,27);for(let i=0;i<4;i++){F('#8c6034',238+i*2,36,1,10);F(['#3cbcfc','#58d854','#f8b800','#c8a060'][i],237+i*2,34,2,3)}}
 x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,0,w,3);x.fillRect(0,h-3,w,3);HIDEIMG=c.toDataURL();return HIDEIMG}
// ---------- the map of Ashvale
function paintAshvale(){if(MAPIMG)return MAPIMG;const w=384,h=216,c=mkC(w,h),x=c.getContext('2d'),F=mkF(x),r=lcg(9);
 F('#c8b890',0,0,w,h);for(let i=0;i<1400;i++)F(r()<0.5?'#bcac80':'#d4c8a0',r()*w,r()*h,2,1);for(let i=0;i<7;i++){x.fillStyle='rgba(150,120,70,.10)';x.beginPath();x.ellipse(r()*w,r()*h,20+r()*30,12+r()*18,r()*3,0,TAU);x.fill()}
 // fields outside the walls
 for(let i=0;i<26;i++){const X=r()*w,Y=r()*h,inC=((X-196)/176)**2+((Y-112)/100)**2<1;if(inC||(X<100&&Y>140))continue;const fw=14+r()*16,fh=8+r()*10,col=pick(['#b8b070','#a8a860','#c4b478','#98a058']);F(col,X,Y,fw,fh);for(let y=1;y<fh;y+=2)F('rgba(90,80,40,.25)',X,Y+y,fw,1);x.strokeStyle='rgba(90,70,40,.5)';x.lineWidth=1;x.strokeRect((X|0)+.5,(Y|0)+.5,fw|0,fh|0)}
 // forest
 for(let i=0;i<70;i++){const X=330+r()*50,Y=150+r()*62;F('#3c5a2c',X,Y,4,4);F('#4a6c34',X,Y,3,2);F('#2c4420',X+1,Y+4,1,2)}for(let i=0;i<40;i++){const X=r()*60,Y=r()*40;F('#3c5a2c',X,Y,4,4);F('#4a6c34',X,Y,3,2);F('#2c4420',X+1,Y+4,1,2)}
 // sea
 x.fillStyle='#3c6c8c';x.beginPath();x.moveTo(0,146);x.quadraticCurveTo(74,156,96,216);x.lineTo(0,216);x.fill();x.strokeStyle='#e8dcb4';x.lineWidth=2;x.beginPath();x.moveTo(0,146);x.quadraticCurveTo(74,156,96,216);x.stroke();for(let i=0;i<46;i++){const X=r()*80,Y=160+r()*54;if(Y<150+X*0.35)continue;F('#5a8aa8',X,Y,5,1);F('#7aa8c4',X+1,Y,2,1)}
 // river
 const bz=t=>{const u=1-t;return[u*u*u*384+3*u*u*t*260+3*u*t*t*200+t*t*t*60,u*u*u*60+3*u*u*t*90+3*u*t*t*150+t*t*t*170]};
 x.strokeStyle='#e8dcb4';x.lineWidth=10;x.beginPath();x.moveTo(384,60);x.bezierCurveTo(260,90,200,150,60,170);x.stroke();x.strokeStyle='#3c6c8c';x.lineWidth=7;x.stroke();x.strokeStyle='#5a8aa8';x.lineWidth=2;x.stroke();
 const nearRiver=(X,Y)=>{for(let t=0;t<=1;t+=0.04){const p=bz(t);if(Math.abs(p[0]-X)<8&&Math.abs(p[1]-Y)<8)return true}return false};
 // roads
 x.strokeStyle='#a89060';x.lineWidth=2;for(const[a,b]of[[[196,112],[20,100]],[[196,112],[370,120]],[[196,112],[196,14]],[[196,112],[180,212]],[[196,112],[300,44]],[[196,112],[92,130]],[[196,112],[306,150]]]){x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
 // houses, coloured by quarter
 const Q=[[92,130,['#8c6034','#7a5028'],4],[230,95,['#a84a2a','#c85a3a'],6],[307,151,['#5c6478','#4a5264'],5],[300,43,['#ece6d4','#c8c0a8'],5],[177,134,['#b06a3a','#98582c'],5],[150,70,['#986a3a','#8c5a34'],5]];
 for(let i=0;i<520;i++){const a=r()*TAU,d=Math.sqrt(r())*0.93,X=196+Math.cos(a)*165*d,Y=112+Math.sin(a)*90*d;if(nearRiver(X,Y)||(Math.abs(X-182)<18&&Math.abs(Y-133)<12)||(Math.abs(X-300)<26&&Math.abs(Y-36)<22))continue;let q=Q[0],bd=1e9;for(const z of Q){const dd=(z[0]-X)**2+(z[1]-Y)**2;if(dd<bd){bd=dd;q=z}}if(q===Q[2]&&r()<0.5)continue;const hw=q[3]+(r()*2|0),hh=3+(r()*2|0);F('#3c2c1c',X-1,Y-1,hw+2,hh+3);F(q[2][0],X,Y,hw,hh);F(q[2][1],X,Y,hw,1);F('#e8dcb4',X,Y+hh,hw,1)}
 // city wall with towers and gates
 x.strokeStyle='#3c2c1c';x.lineWidth=6;x.beginPath();x.ellipse(196,112,170,94,0,0,TAU);x.stroke();x.strokeStyle='#8c7c6c';x.lineWidth=3;x.stroke();x.strokeStyle='#b0a090';x.lineWidth=1;x.beginPath();x.ellipse(196,111,170,94,0,0,TAU);x.stroke();
 for(let a=0;a<TAU;a+=TAU/16){const X=196+Math.cos(a)*170,Y=112+Math.sin(a)*94;F('#3c2c1c',X-4,Y-5,9,10);F('#8c7c6c',X-3,Y-4,7,7);F('#b0a090',X-3,Y-4,7,1);F('#3c2c1c',X-3,Y-6,2,2);F('#3c2c1c',X+2,Y-6,2,2);F('#a84a2a',X-1,Y-8,3,2)}
 for(const[X,Y]of[[26,104],[366,118],[196,18],[184,206]]){F('#3c2c1c',X-5,Y-5,11,11);F('#8c7c6c',X-4,Y-4,9,9);F('#1c140c',X-1,Y,3,5)}
 // bridges
 for(const t of[0.35,0.68]){const p=bz(t);F('#3c2c1c',p[0]-3,p[1]-7,7,14);F('#a08050',p[0]-2,p[1]-6,5,12);F('#c8a870',p[0]-2,p[1]-6,1,12)}
 // cathedral hill
 x.strokeStyle='rgba(90,70,40,.45)';x.lineWidth=1;for(let k=0;k<3;k++){x.beginPath();x.ellipse(300,40,34-k*8,24-k*6,0,0,TAU);x.stroke()}
 F('#3c2c1c',281,25,42,27);F('#8c7c6c',282,26,40,25);F('#3c2c1c',289,9,26,32);F('#ece6d4',290,10,24,30);F('#fcfcf0',290,10,2,30);F('#3c2c1c',297,-1,10,13);F('#ece6d4',298,0,8,12);F('#5c6478',290,10,24,3);F('#f8b800',301,16,2,5);F('#f8b800',300,18,4,1);F('#3c2c1c',296,34,12,7);F('#1c2c4a',293,22,3,6);F('#1c2c4a',308,22,3,6);F('#a84a2a',284,28,4,3);F('#a84a2a',316,28,4,3);
 // market square
 F('#3c2c1c',165,122,34,22);F('#d8c8a0',166,123,32,20);for(let i=0;i<8;i++){const X=168+(i%4)*8,Y=126+((i/4)|0)*9;F('#3c2c1c',X-1,Y-1,6,5);F(['#f83800','#f8b800','#3cbcfc','#58d854'][i%4],X,Y,4,2);F('#fcfcfc',X,Y,1,2);F('#8c6034',X,Y+2,4,1)}F('#5a8aa8',180,131,3,3);
 // graveyard
 x.strokeStyle='#4a4a52';x.strokeRect(292.5,138.5,46,28);for(let i=0;i<14;i++){const X=296+r()*38,Y=142+r()*20;F('#4a4a52',X,Y,1,4);F('#4a4a52',X-1,Y+1,3,1)}F('#3c2c1c',324,140,9,9);F('#8c8c98',325,141,7,7);F('#5c6478',325,141,7,2);
 // docks and ships
 for(let i=0;i<4;i++){F('#3c2c1c',52+i*10,168+i*8,3,16);F('#8c6034',53+i*10,168+i*8,1,16)}for(let i=0;i<4;i++){const X=10+i*17,Y=186+(i%2)*12;F('#3c2c1c',X-1,Y-1,14,5);F('#6a4020',X,Y,12,3);F('#3c2c1c',X+5,Y-10,1,10);F('#ece6d4',X+1,Y-9,4,7);F('#d4ccb8',X+6,Y-8,4,6)}
 // compass rose
 const cxp=352,cyp=30;F('#3c2c1c',cxp,cyp-11,1,23);F('#3c2c1c',cxp-11,cyp,23,1);for(let k=0;k<7;k++){F('#a81000',cxp-((7-k)>>2),cyp-10+k,1+((7-k)>>1),1)}x.strokeStyle='#3c2c1c';x.beginPath();x.arc(cxp+.5,cyp+.5,7,0,TAU);x.stroke();F('#a81000',cxp-1,cyp-13,3,2);
 // frame
 x.fillStyle='rgba(60,40,20,.10)';for(let i=0;i<w;i+=3)x.fillRect(i,0,1,h);x.strokeStyle='#3c2410';x.lineWidth=5;x.strokeRect(2.5,2.5,w-5,h-5);x.strokeStyle='#c8a030';x.lineWidth=1;x.strokeRect(5.5,5.5,w-11,h-11);for(const[X,Y]of[[3,3],[w-9,3],[3,h-9],[w-9,h-9]]){F('#3c2410',X,Y,6,6);F('#c8a030',X+1,Y+1,4,4);F('#3c2410',X+2,Y+2,2,2)}
 MAPIMG=c.toDataURL();return MAPIMG}
// ---------- poses: guards lunge when they strike and topple when knocked out
function artUpdate(dt){for(const g of N.guards){if(g.atkT>0)g.atkT-=dt;if(g.fallT>0)g.fallT-=dt}}
function artDraw(){festDraw();for(const g of N.guards){if(!(g.atkT>0)||g.ko>0)continue;const k=1-g.atkT/0.3,a0=g.dir-1.1,a1=a0+2.2*Math.min(1,k*1.6);for(let j=0;j<3;j++){const e=a1-0.4*j,b=Math.max(a0,e-0.4);if(e<=b)continue;s.strokeStyle=[`rgba(252,252,252,${0.95*(1-k)})`,`rgba(252,200,160,${0.6*(1-k)})`,`rgba(248,56,0,${0.35*(1-k)})`][j];s.lineWidth=[6,4,3][j];s.beginPath();s.ellipse(E2(g.x),E2(g.y-10),28,20,0,b,e);s.stroke()}}}
function drawFall(g,set){const k=1-g.fallT/0.24,im=(set.r||set.d)[0],dirS=Math.cos(g.dir)<0?-1:1;shadowAt(g.x,g.y+2,g.r*(1.5+k));s.save();s.translate(E2(g.x),E2(g.y+4-k*k*4));s.rotate(dirS*k*k*Math.PI/2);if(dirS<0)s.scale(-1,1);s.drawImage(set.white&&k<0.3?set.r[0]:im,-im.width,-im.height*2+6,im.width*2,im.height*2);s.restore()}
