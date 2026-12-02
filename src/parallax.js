// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Parallax: the land of Ashvale beyond the walls
// Drawn in buffer pixels behind the world. Layers tile horizontally and move slower than the camera.
const PLX_W=384;let PLX=null;
function plxRng(seed){let s=seed>>>0;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296)}
function ridge(c,x,base,amp,seedA,col,rim){ // seamless ridge from integer-period sines
 const g=c.getContext('2d');
 for(let i=0;i<PLX_W;i++){const t=i/PLX_W*Math.PI*2;let h=0;for(const [k,a,p] of seedA)h+=Math.sin(t*k+p)*a;const y=Math.round(base-amp*(0.5+h*0.5));g.fillStyle=col;g.fillRect(i,y,1,c.height-y);if(rim){g.fillStyle=rim;g.fillRect(i,y,1,1)}}
}
function plxBuild(ti){
 const r=plxRng(9001+ti*77),L={ti,stars:[],birds:[],clouds:[]};
 const pal=[
  {sky:['#02021a','#06062a','#0c0c3a','#16124c','#221a5c','#34226a'],far:'#2a2452',farRim:'#4c4488',mid:'#141030',near:'#07060e',win:'#f8b800',moon:'#e8e4c8',fog:'52,40,110'},
  {sky:['#08030e','#12061a','#1e0a24','#2c1030','#3e1838','#582440'],far:'#301a34',farRim:'#5a3454',mid:'#180c1a',near:'#08050a',win:'#f8a040',moon:'#f0d8b0',fog:'110,50,60'},
  {sky:['#000812','#02101e','#06182c','#0c2038','#182a44','#3a2a48'],far:'#1a2c40',farRim:'#3a5a78',mid:'#0c1422',near:'#04070c',win:'#f8d878',moon:'#d8f0f8',fog:'40,80,110'},
 ][ti];L.pal=pal;
 for(let i=0;i<150;i++)L.stars.push({x:r()*PLX_W*2,y:r(),s:r()<0.12?2:1,ph:r()*6,c:r()<0.2?'#bcbcff':r()<0.3?'#f8e8c0':'#fcfcfc'});
 for(let i=0;i<5;i++)L.clouds.push({x:r()*PLX_W*2,y:0.15+r()*0.55,w:30+r()*50|0,sp:3+r()*5});
 // far mountains
 const far=mkC(PLX_W,70);ridge(far,0,68,30,[[1,0.5,r()*6],[3,0.3,r()*6],[7,0.15,r()*6],[13,0.07,r()*6]],pal.far,pal.farRim);
 {const g=far.getContext('2d');g.fillStyle=pal.farRim;for(let i=0;i<PLX_W;i+=2){/* snow caps */}
  for(let i=0;i<PLX_W;i++){const t=i/PLX_W*Math.PI*2;}}
 // mid: theme silhouette
 const mid=mkC(PLX_W,64),gm=mid.getContext('2d');ridge(mid,0,62,14,[[2,0.5,r()*6],[5,0.25,r()*6]],pal.mid);
 const lit=[];const win=(x,y,w=1,h=2)=>{lit.push({x,y,w,h,ph:r()*6})};
 const box=(x,y,w,h)=>{gm.fillStyle=pal.mid;gm.fillRect(x,y,w,h)};
 const cone=(cx,top,w,h)=>{gm.fillStyle=pal.mid;for(let k=0;k<h;k++){const ww=Math.max(1,Math.round(w*k/h));gm.fillRect(cx-(ww>>1),top+k,ww,1)}};
 const crenel=(x,y,w)=>{for(let i=0;i<w;i+=3)box(x+i,y-2,2,2)};
 if(ti===0){ // the Regent's keep on a hill, windmill, forest edge
  box(60,30,46,34);crenel(60,30,46);box(52,18,12,46);cone(58,6,14,12);box(100,14,12,50);cone(106,0,14,14);box(76,22,14,10);cone(83,12,16,10);
  for(const [x,y] of [[66,38],[72,44],[94,36],[104,24],[56,26],[82,40]])win(x,y);
  box(250,40,8,24);cone(254,30,12,10);win(253,48);L.mill={x:254,y:36};
  for(let i=0;i<14;i++){const x=150+i*7+(r()*4|0),h=12+(r()*10|0);cone(x,64-h,8,h)}
 }else if(ti===1){ // Varrowgate rooftops: gables, chimneys, a bell tower
  let x=0;while(x<PLX_W-14){const w=14+(r()*16|0),h=14+(r()*22|0),top=62-h;box(x,top,w,h+2);cone(x+(w>>1),top-(w>>1)+1,w+2,w>>1);if(r()<0.6){const cx2=x+2+(r()*(w-6)|0),cy2=top-(w>>1)-4;box(cx2,cy2,3,6);(L.chim=L.chim||[]).push({x:cx2+1,y:cy2,ph:r()*6})}
   for(let k=0;k<3;k++)if(r()<0.55)win(x+2+(r()*(w-4)|0),top+3+(r()*(h-6)|0),2,2);x+=w+(r()*4|0)}
  box(180,4,14,60);cone(187,-6,16,12);win(185,14,4,4);
 }else{ // the Cathedral of Dawn on the far hill, the Heart burning in its rose window
  box(140,24,90,40);for(const sx of [140,222])box(sx,2,10,62);cone(145,-12,10,16);cone(227,-12,10,16);box(178,8,14,20);cone(185,-10,10,20);
  for(let i=0;i<5;i++)box(150+i*15,20,3,6);cone(185,16,40,10);
  for(let i=0;i<6;i++){const x=40+i*14;box(x,52-(i%2)*4,2,12);box(x-2,55-(i%2)*4,6,2)} // graveyard crosses
  for(const [x,y] of [[144,30],[226,30],[150,44],[220,44],[164,40],[206,40]])win(x,y,2,3);
  L.rose={x:185,y:34};L.spires=[{x:145,y:-12},{x:227,y:-12},{x:185,y:-10}];
 }
 L.lit=lit;
 // near layer
 const near=mkC(PLX_W,40),gn=near.getContext('2d');ridge(near,0,38,8,[[3,0.5,r()*6],[8,0.3,r()*6]],pal.near);
 gn.fillStyle=pal.near;
 if(ti===0){for(let i=0;i<PLX_W;i+=6+(r()*6|0)){const h=14+(r()*18|0);for(let k=0;k<h;k++){const w=Math.max(1,Math.round(9*k/h));gn.fillRect(i-(w>>1),38-h+k,w,1)}}}
 else if(ti===1){for(let i=0;i<PLX_W;i+=4)gn.fillRect(i,24,3,4);gn.fillRect(0,28,PLX_W,12);for(let i=20;i<PLX_W;i+=64){gn.fillRect(i,12,8,16);gn.fillRect(i-1,10,10,3)}}
 else{for(let i=0;i<PLX_W;i+=30+(r()*30|0)){gn.fillRect(i,16,3,24);for(let b=0;b<4;b++){const by=18+b*4,dir=b%2?1:-1;for(let k=0;k<6;k++)gn.fillRect(i+1+dir*k,by-(k>>1),1,1)}}}
 if(ti===0){L.owls=[];for(let i=0;i<3;i++)L.owls.push({x:(r()*PLX_W)|0,y:16+(r()*10|0),ph:r()*20})}
 L.far=quantC(far);L.mid=quantC(mid);L.near=quantC(near);
 for(let i=0;i<4;i++)L.birds.push({x:r()*800,y:0.2+r()*0.4,v:12+r()*14,ph:r()*6});
 return L;
}
function plxTile(img,ox,y){const w=img.width;let x=((ox%w)+w)%w-w;for(;x<VWW;x+=w)s.drawImage(img,x,y)}
function drawParallax(){
 if(!N)return;if(!PLX||PLX.ti!==N.ti)PLX=plxBuild(N.ti);const L=PLX,p=L.pal,t=N.time;
 const topY=BY(0),botY=BY(H),camX=cam.x/2;
 const dawn=Math.max(N.dawn||0,clamp((N.time/(N.dur||60)-0.55)/0.45,0,1)*0.45);
 // sky in flat bands (dithered seams)
 const hz=topY-2,bandH=Math.max(8,Math.round((hz+40)/6));
 const sky=p.sky.map((c,i)=>dawn>0?mixHex(c,['#2a1c4a','#4a2a5a','#7a3a5a','#b0504c','#e07840','#f8b060'][i],dawn):c);
 s.fillStyle=sky[0];s.fillRect(0,0,VWW,VHH);
 for(let i=1;i<6;i++){const y=hz-(6-i)*bandH;s.fillStyle=sky[i];s.fillRect(0,y,VWW,VHH-y);for(let x=(i&1);x<VWW;x+=2)s.fillRect(x,y-1,1,1)}
 // stars
 const sOx=-camX*0.04;for(const st of L.stars){const y=Math.round(st.y*(hz-10));if(y>hz-6)continue;const x=Math.round(((st.x+sOx)%(PLX_W*2)+PLX_W*2)%(PLX_W*2));if(x>=VWW)continue;const tw2=Math.sin(t*2+st.ph);if(tw2<-0.7)continue;s.globalAlpha=(1-dawn)*(tw2>0.6?1:0.6);s.fillStyle=st.c;s.fillRect(x,y,st.s,st.s);if(st.s>1&&tw2>0.9){s.fillRect(x-1,y,4,1);s.fillRect(x,y-1,1,4)}}
 s.globalAlpha=1;
 // moon
 const mx=Math.round(VWW*0.78-camX*0.05),my=Math.round(hz-bandH*4.2);
 s.fillStyle=`rgba(${p.fog},0.25)`;s.beginPath();s.arc(mx,my,16,0,TAU);s.fill();
 s.fillStyle=p.moon;s.beginPath();s.arc(mx,my,9,0,TAU);s.fill();s.fillStyle=sky[Math.min(5,Math.max(0,2))];s.beginPath();s.arc(mx+4,my-2,8,0,TAU);s.fill();
 // clouds drifting with the wind
 for(const c of L.clouds){c.x+=(c.sp+(typeof wind==='function'?wind(0)*20:0))*(1/60);const x=Math.round(((c.x-camX*0.1)%(VWW+200)+VWW+200)%(VWW+200)-100),y=Math.round(c.y*(hz-30));s.fillStyle=`rgba(${p.fog},0.35)`;s.fillRect(x,y,c.w,3);s.fillRect(x+6,y-2,c.w-14,2);s.fillRect(x+12,y-4,c.w-28>0?c.w-28:4,2);s.fillStyle=`rgba(${p.fog},0.18)`;s.fillRect(x-4,y+3,c.w+8,1)}
 // birds / bats
 for(const b of L.birds){b.x+=b.v/60;const x=Math.round(((b.x-camX*0.2)%(VWW+60)+VWW+60)%(VWW+60)-30),y=Math.round(b.y*(hz-20)+Math.sin(t*1.5+b.ph)*3),f=Math.sin(t*9+b.ph)>0;s.fillStyle=p.near;s.fillRect(x,y,1,1);s.fillRect(x-2,y-(f?1:-1),2,1);s.fillRect(x+1,y-(f?1:-1),2,1)}
 // ---- sky events: shooting stars, a witch across the moon, a far-off dragon
 L.ev=L.ev||{star:null,starT:3,witchT:20,witch:null,dragT:40,drag:null};const E=L.ev,dt2=1/60;
 E.starT-=dt2;if(E.starT<=0&&!E.star){E.starT=rnd(5,12);E.star={x:rnd(20,VWW-40),y:rnd(4,Math.max(10,hz-50)),t:0}}
 if(E.star){const st=E.star;st.t+=dt2;const k=st.t/0.7;if(k>=1)E.star=null;else{for(let i=0;i<8;i++){s.globalAlpha=(1-k)*(1-i/8)*(1-dawn);s.fillStyle='#fcfcfc';s.fillRect(Math.round(st.x+k*60-i*3),Math.round(st.y+k*24-i*1.2),i<2?2:1,1)}s.globalAlpha=1}}
 E.witchT-=dt2;if(E.witchT<=0&&!E.witch){E.witchT=rnd(35,60);E.witch={t:0}}
 if(E.witch){const w=E.witch;w.t+=dt2;const k=w.t/9;if(k>=1)E.witch=null;else{const wx=Math.round(VWW+20-k*(VWW+60)),wy=Math.round(my-10+Math.sin(k*9)*6),f=Math.floor(t*4)%2;s.fillStyle='#0a0814';s.fillRect(wx-6,wy+3,14,1);s.fillRect(wx+7,wy+1,3,4);s.fillRect(wx+8,wy+0,1,1);s.fillRect(wx-1,wy-2,3,5);s.fillRect(wx-2,wy+2,2,2+f);s.fillRect(wx-1,wy-4,3,2);s.fillRect(wx-2,wy-3,5,1);s.fillRect(wx,wy-6,1,2);s.fillRect(wx+1,wy-1,2,1);for(let i=1;i<6;i++){s.fillStyle=`rgba(248,216,120,${0.5-i*0.08})`;s.fillRect(wx+10+i*3,wy+3+Math.round(Math.sin(t*8+i)),1,1)}}}
 E.dragT-=dt2;if(E.dragT<=0&&!E.drag){E.dragT=rnd(60,100);E.drag={t:0,dir:R()<0.5?1:-1}}
 if(E.drag){const d=E.drag;d.t+=dt2;const k=d.t/16;if(k>=1)E.drag=null;else{const dx=d.dir>0?Math.round(-30+k*(VWW+60)):Math.round(VWW+30-k*(VWW+60)),dy=Math.round(hz-50+Math.sin(k*7)*5),f=Math.floor(t*3)%2,sd=d.dir;s.fillStyle=p.far;s.fillRect(dx-5,dy,10,2);s.fillRect(dx+5*sd,dy-1,3,2);s.fillRect(dx-8*sd,dy+1,4,1);s.fillRect(dx-2,dy-(f?4:-2),5,f?4:2);s.fillRect(dx-1,dy-(f?5:-3),2,1)}}
 // mountains, silhouettes, near layer
 // each layer stands on the horizon (the north wall); nearer layers sit lower
 const farY=topY-L.far.height-4,midY=topY-L.mid.height+2,mOx=-camX*0.35;
 plxTile(L.far,-camX*0.15,farY);
 {const g=s.createLinearGradient(0,topY-34,0,topY);g.addColorStop(0,`rgba(${p.fog},0)`);g.addColorStop(1,`rgba(${p.fog},0.35)`);s.fillStyle=g;s.fillRect(0,topY-34,VWW,34)}
 plxTile(L.mid,mOx,midY);
 for(const w of L.lit){const on=Math.sin(t*0.7+w.ph)>-0.85;if(!on)continue;for(let x0=((mOx%PLX_W)+PLX_W)%PLX_W-PLX_W;x0<VWW;x0+=PLX_W){s.fillStyle=p.win;s.globalAlpha=0.8+0.2*Math.sin(t*6+w.ph);s.fillRect(Math.round(x0+w.x),midY+w.y,w.w,w.h);s.globalAlpha=0.18;s.fillRect(Math.round(x0+w.x)-1,midY+w.y-1,w.w+2,w.h+2)}}
 s.globalAlpha=1;
 if(L.rose){for(let x0=((mOx%PLX_W)+PLX_W)%PLX_W-PLX_W;x0<VWW;x0+=PLX_W){const rx=Math.round(x0+L.rose.x),ry=midY+L.rose.y,k=0.6+0.4*Math.sin(t*1.7);s.fillStyle=`rgba(248,120,60,${0.25*k})`;s.beginPath();s.arc(rx,ry,10,0,TAU);s.fill();s.fillStyle='#f8b800';s.fillRect(rx-2,ry-2,4,4);s.fillStyle='#fce0a8';s.fillRect(rx-1,ry-1,2,2)}}
 // ---- living skyline: windmill, chimney smoke, bats round the spires, a lantern procession
 const tileX=(ox)=>{const a=[];for(let x0=((ox%PLX_W)+PLX_W)%PLX_W-PLX_W;x0<VWW;x0+=PLX_W)a.push(x0);return a};
 if(L.mill)for(const x0 of tileX(mOx)){const hx=Math.round(x0+L.mill.x),hy=midY+L.mill.y,rot=t*(0.6+wind(0)*1.5);s.fillStyle=p.mid;for(let b=0;b<4;b++){const an=rot+b*Math.PI/2;for(let k=2;k<14;k++)s.fillRect(hx+Math.round(Math.cos(an)*k),hy+Math.round(Math.sin(an)*k),2,2);s.fillRect(hx+Math.round(Math.cos(an)*13+Math.cos(an+1.57)*2),hy+Math.round(Math.sin(an)*13+Math.sin(an+1.57)*2),2,2)}s.fillRect(hx-1,hy-1,3,3)}
 if(L.chim)for(const x0 of tileX(mOx))for(const c of L.chim){for(let i=0;i<4;i++){const k=((t*0.35+c.ph+i*0.25)%1),px2=Math.round(x0+c.x+k*10*(0.5+wind(0))+Math.sin(k*6+c.ph)*2),py=midY+c.y-2-Math.round(k*18);s.fillStyle=`rgba(${p.fog},${0.45*(1-k)})`;s.fillRect(px2,py,2+Math.round(k*3),2+Math.round(k*2))}}
 if(L.spires)for(const x0 of tileX(mOx))for(const sp of L.spires){for(let i=0;i<2;i++){const an=t*(1.2+i*0.3)+i*3+sp.x,bx=Math.round(x0+sp.x+Math.cos(an)*(9+i*3)),by=midY+sp.y+4+Math.round(Math.sin(an)*4),f=Math.sin(t*14+i)>0;s.fillStyle=p.near;s.fillRect(bx-1,by-(f?1:0),1,1);s.fillRect(bx+1,by-(f?1:0),1,1);s.fillRect(bx,by,1,1)}}
 if(L.rose){for(let i=0;i<5;i++){const k=((t*0.02+i*0.2)%1),x1=Math.round(((40+k*300-camX*0.35)%PLX_W+PLX_W)%PLX_W),y1=midY+L.mid.height-6-Math.round(Math.sin(k*9)*1);if(x1<VWW){s.fillStyle='#f8d878';s.globalAlpha=0.6+0.4*Math.sin(t*5+i);s.fillRect(x1,y1,1,1);s.globalAlpha=0.2;s.fillRect(x1-1,y1-1,3,3);s.globalAlpha=1}}}
 const nY=topY-L.near.height+6;plxTile(L.near,-camX*0.6,nY);
 if(L.owls)for(const x0 of tileX(-camX*0.6))for(const o of L.owls){const blink=((t+o.ph)%5)<0.15;if(blink)continue;s.fillStyle='#f8d800';s.fillRect(Math.round(x0+o.x),nY+o.y,1,1);s.fillRect(Math.round(x0+o.x)+2,nY+o.y,1,1)}
 if(N.ti===1){const k=((t*0.012)%1.4);if(k<1){const cx3=Math.round(k*(VWW+40))-20,cy3=nY+22,f=Math.floor(t*6)%2;s.fillStyle=p.near;s.fillRect(cx3,cy3-3,5,2);s.fillRect(cx3+4,cy3-5,2,2);s.fillRect(cx3+4,cy3-6,1,1);s.fillRect(cx3+6,cy3-6,0,0);s.fillRect(cx3-2,cy3-4-f,2,1);s.fillRect(cx3+f,cy3-1,1,1);s.fillRect(cx3+3-f,cy3-1,1,1)}}
 s.fillStyle=p.near;s.fillRect(0,nY+L.near.height,VWW,VHH);
 // mist over the horizon

 // the moat below the south wall
 if(botY<VHH){s.fillStyle='#04060e';s.fillRect(0,botY,VWW,VHH-botY);
  for(let y=botY+3;y<VHH;y+=3){const k=(y-botY)/40;for(let x=((Math.round(t*6+y*7)%23)-23);x<VWW;x+=23){s.fillStyle=`rgba(${p.fog},${Math.max(0.05,0.35-k*0.25)})`;s.fillRect(x,y,6+((y*13)%5),1)}}
  const rx=Math.round(VWW*0.78-camX*0.05);for(let y=botY+2;y<VHH;y+=2){const w=Math.max(2,6-Math.round((y-botY)/8));s.fillStyle=p.moon;s.globalAlpha=0.35*Math.max(0,1-(y-botY)/60);s.fillRect(rx-w+Math.round(Math.sin(t*3+y)*2),y,w*2,1)}s.globalAlpha=1}
}
function mixHex(a,b,k){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const m=(s2)=>Math.round(((pa>>s2)&255)*(1-k)+((pb>>s2)&255)*k);return `rgb(${m(16)},${m(8)},${m(0)})`}
// A still of a land's skyline, for chapter cards
function plxScene(ti){const L=plxBuild(ti),p=L.pal,c=mkC(PLX_W,104),g=c.getContext('2d');
 const bh=14;g.fillStyle=p.sky[0];g.fillRect(0,0,PLX_W,104);for(let i=1;i<6;i++){g.fillStyle=p.sky[i];const y=100-(6-i)*bh;g.fillRect(0,y,PLX_W,104-y);for(let x=i&1;x<PLX_W;x+=2)g.fillRect(x,y-1,1,1)}
 for(const st of L.stars){const x=Math.round(st.x)%PLX_W,y=Math.round(st.y*70);g.fillStyle=st.c;g.fillRect(x,y,st.s,st.s)}
 g.fillStyle=p.moon;g.beginPath();g.arc(318,22,9,0,Math.PI*2);g.fill();g.fillStyle=p.sky[1];g.beginPath();g.arc(322,20,8,0,Math.PI*2);g.fill();
 g.drawImage(L.far,0,104-L.far.height-14);g.drawImage(L.mid,0,104-L.mid.height-4);
 for(const w of L.lit){g.fillStyle=p.win;g.fillRect(w.x,104-L.mid.height-4+w.y,w.w,w.h)}
 if(L.rose){g.fillStyle='#f8b800';g.fillRect(L.rose.x-2,104-L.mid.height-4+L.rose.y-2,4,4)}
 g.drawImage(L.near,0,104-L.near.height+2);return c.toDataURL()}
// ---------- soft map edges: foliage and rubble spilling over the borders, swaying in the wind
function edgeStrip(ti,len,seed){ // canvas len x 22 (buffer px); the map border runs along y=15
 const c=mkC(len,22),x=c.getContext('2d'),r=plxRng(seed);
 const P=ti===0?{d:['#0c3a10','#1e6a1c','#3c9a2c','#8cd050'],r:['#2c2c2c','#585858','#8c8c8c','#bcbcbc'],fl:['#f83800','#f8d878','#f878f8','#fcfcfc']}
  :ti===1?{d:['#1c2a10','#3c5a1c','#5a8030','#8cb050'],r:['#2c241c','#5a4c40','#8a7a68','#bcae98'],fl:['#f8b800']}
  :{d:['#142a1c','#2e5a3a','#4a8058','#80b088'],r:['#26263a','#4c4c66','#7c7c98','#b0b0c8'],fl:['#d8b8f8']};
 const blob=(cx,cy,rr,T)=>{for(let yy=-rr;yy<=rr;yy++){const hw=Math.round(Math.sqrt(Math.max(0,rr*rr-yy*yy)));for(let xx=-hw;xx<=hw;xx++){const l=(-xx-yy*1.2)/rr,e=(xx*xx+yy*yy)/(rr*rr);x.fillStyle=T[e>0.8?0:l>0.7?3:l>0?2:1];x.fillRect(cx+xx,cy+yy,1,1)}}};
 let p=0;while(p<len){const k=r();
  if(k<(ti===0?0.55:0.3)){const rr=3+(r()*4|0);blob(p+rr,15-(r()*3|0),rr,P.d);if(r()<0.4){const rr2=rr-1;blob(p+rr+rr2,14,rr2,P.d)}if(r()<0.3){x.fillStyle=P.fl[r()*P.fl.length|0];x.fillRect(p+rr-1+(r()*3|0),12-(r()*3|0),1,1)}p+=rr*2-1}
  else if(k<(ti===0?0.75:0.65)){const rr=2+(r()*3|0);blob(p+rr,16,rr,P.r);p+=rr*2}
  else p+=2+(r()*5|0)}
 // a ragged line of dark grass over the seam
 for(let i=0;i<len;i++){x.fillStyle=P.d[r()<0.5?0:1];x.fillRect(i,16+(r()*3|0),1,3)}
 return outline(c)}
function drawEdges(){
 if(!N.edges){const ti=N.ti;N.edges={top:edgeStrip(ti,W/2,ti*11+1),bot:edgeStrip(ti,W/2,ti*11+5),side:edgeStrip(ti,H/2,ti*11+9),side2:edgeStrip(ti,H/2,ti*11+13)};
  const ts=[];for(let xw=0;xw<W;xw+=6)ts.push({x:xw+(Math.random()*4|0),h:3+(Math.random()*4|0),ph:Math.random()*6});N.edges.blades=ts}
 const E=N.edges,vx0=cam.x-40,vx1=cam.x+VWW*2+40,vy0=cam.y-40,vy1=cam.y+VHH*2+40;
 const gc=N.ti===0?['#3c9a2c','#1e6a1c']:N.ti===1?['#5a8030','#3c5a1c']:['#4a8058','#2e5a3a'];
 // top and bottom strips (bottom is flipped so foliage hangs over the moat)
 if(vy0<30){DI(E.top,0,-30);for(const b of E.blades){if(b.x<vx0||b.x>vx1)continue;const w=wind(b.x)+Math.sin(N.time*2.2+b.ph)*0.1,lean=Math.round(w*2.4);for(let k=0;k<b.h;k++)FR(k===b.h-1?gc[0]:gc[1],b.x+Math.round(lean*k/b.h)*2,-2-k*2,2,2)}}
 if(vy1>H-30){s.save();s.scale(1,-1);s.translate(0,-H);DI(E.bot,0,-30);s.restore();for(const b of E.blades){if(b.x<vx0||b.x>vx1)continue;const w=wind(b.x)+Math.sin(N.time*2.2+b.ph)*0.1,lean=Math.round(w*2.4);for(let k=0;k<b.h-1;k++)FR(k===b.h-2?gc[0]:gc[1],b.x+Math.round(lean*k/b.h)*2,H+2+k*2,2,2)}}
 if(vx0<30){s.save();s.transform(0,1,1,0,0,0);DI(E.side,0,-30);s.restore()}
 if(vx1>W-30){s.save();s.transform(0,1,-1,0,W,0);DI(E.side2,0,-30);s.restore()}
}
