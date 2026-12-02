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
  box(250,40,8,24);cone(254,30,12,10);gm.fillStyle=pal.mid;for(let a=0;a<4;a++){const an=a*Math.PI/2+0.4;for(let k=0;k<14;k++)gm.fillRect(254+Math.round(Math.cos(an)*k),36+Math.round(Math.sin(an)*k),2,2)}win(253,48);
  for(let i=0;i<14;i++){const x=150+i*7+(r()*4|0),h=12+(r()*10|0);cone(x,64-h,8,h)}
 }else if(ti===1){ // Varrowgate rooftops: gables, chimneys, a bell tower
  let x=0;while(x<PLX_W-14){const w=14+(r()*16|0),h=14+(r()*22|0),top=62-h;box(x,top,w,h+2);cone(x+(w>>1),top-(w>>1)+1,w+2,w>>1);if(r()<0.6){box(x+2+(r()*(w-6)|0),top-(w>>1)-4,3,6)}
   for(let k=0;k<3;k++)if(r()<0.55)win(x+2+(r()*(w-4)|0),top+3+(r()*(h-6)|0),2,2);x+=w+(r()*4|0)}
  box(180,4,14,60);cone(187,-6,16,12);win(185,14,4,4);
 }else{ // the Cathedral of Dawn on the far hill, the Heart burning in its rose window
  box(140,24,90,40);for(const sx of [140,222])box(sx,2,10,62);cone(145,-12,10,16);cone(227,-12,10,16);box(178,8,14,20);cone(185,-10,10,20);
  for(let i=0;i<5;i++)box(150+i*15,20,3,6);cone(185,16,40,10);
  for(let i=0;i<6;i++){const x=40+i*14;box(x,52-(i%2)*4,2,12);box(x-2,55-(i%2)*4,6,2)} // graveyard crosses
  for(const [x,y] of [[144,30],[226,30],[150,44],[220,44],[164,40],[206,40]])win(x,y,2,3);
  L.rose={x:185,y:34};
 }
 L.lit=lit;
 // near layer
 const near=mkC(PLX_W,40),gn=near.getContext('2d');ridge(near,0,38,8,[[3,0.5,r()*6],[8,0.3,r()*6]],pal.near);
 gn.fillStyle=pal.near;
 if(ti===0){for(let i=0;i<PLX_W;i+=6+(r()*6|0)){const h=14+(r()*18|0);for(let k=0;k<h;k++){const w=Math.max(1,Math.round(9*k/h));gn.fillRect(i-(w>>1),38-h+k,w,1)}}}
 else if(ti===1){for(let i=0;i<PLX_W;i+=4)gn.fillRect(i,24,3,4);gn.fillRect(0,28,PLX_W,12);for(let i=20;i<PLX_W;i+=64){gn.fillRect(i,12,8,16);gn.fillRect(i-1,10,10,3)}}
 else{for(let i=0;i<PLX_W;i+=30+(r()*30|0)){gn.fillRect(i,16,3,24);for(let b=0;b<4;b++){const by=18+b*4,dir=b%2?1:-1;for(let k=0;k<6;k++)gn.fillRect(i+1+dir*k,by-(k>>1),1,1)}}}
 L.far=quantC(far);L.mid=quantC(mid);L.near=quantC(near);
 for(let i=0;i<4;i++)L.birds.push({x:r()*800,y:0.2+r()*0.4,v:12+r()*14,ph:r()*6});
 return L;
}
function plxTile(img,ox,y){const w=img.width;let x=((ox%w)+w)%w-w;for(;x<VWW;x+=w)s.drawImage(img,x,y)}
function drawParallax(){
 if(!N)return;if(!PLX||PLX.ti!==N.ti)PLX=plxBuild(N.ti);const L=PLX,p=L.pal,t=N.time;
 const topY=BY(0),botY=BY(H),camX=cam.x/2;
 const dawn=N.dawn||0;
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
 // mountains, silhouettes, near layer
 // each layer stands on the horizon (the north wall); nearer layers sit lower
 const farY=topY-L.far.height-4,midY=topY-L.mid.height+2,mOx=-camX*0.35;
 plxTile(L.far,-camX*0.15,farY);
 {const g=s.createLinearGradient(0,topY-34,0,topY);g.addColorStop(0,`rgba(${p.fog},0)`);g.addColorStop(1,`rgba(${p.fog},0.35)`);s.fillStyle=g;s.fillRect(0,topY-34,VWW,34)}
 plxTile(L.mid,mOx,midY);
 for(const w of L.lit){const on=Math.sin(t*0.7+w.ph)>-0.85;if(!on)continue;for(let x0=((mOx%PLX_W)+PLX_W)%PLX_W-PLX_W;x0<VWW;x0+=PLX_W){s.fillStyle=p.win;s.globalAlpha=0.8+0.2*Math.sin(t*6+w.ph);s.fillRect(Math.round(x0+w.x),midY+w.y,w.w,w.h);s.globalAlpha=0.18;s.fillRect(Math.round(x0+w.x)-1,midY+w.y-1,w.w+2,w.h+2)}}
 s.globalAlpha=1;
 if(L.rose){for(let x0=((mOx%PLX_W)+PLX_W)%PLX_W-PLX_W;x0<VWW;x0+=PLX_W){const rx=Math.round(x0+L.rose.x),ry=midY+L.rose.y,k=0.6+0.4*Math.sin(t*1.7);s.fillStyle=`rgba(248,120,60,${0.25*k})`;s.beginPath();s.arc(rx,ry,10,0,TAU);s.fill();s.fillStyle='#f8b800';s.fillRect(rx-2,ry-2,4,4);s.fillStyle='#fce0a8';s.fillRect(rx-1,ry-1,2,2)}}
 const nY=topY-L.near.height+6;plxTile(L.near,-camX*0.6,nY);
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
