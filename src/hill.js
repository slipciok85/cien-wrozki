// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Cathedral Hill, redrawn to match the city: fluted columns and broken ones, saints on plinths,
// ashlar walls with piers and ivy, tomb chests with effigies, velvet drapes on gilt rails, woven carpets.
const HM=['#34343f','#62627a','#9c9cb2','#cfcfe0','#f6f6fc'],HG=['#6a4a10','#a87c20','#e0b848','#fce8a0'],HIV=['#163c1c','#2a6a2a','#4c9a3c'];
function paintHillOb(o){SEED=Math.floor(o.x*7+o.y*13)+5;const ow=o.w>>1,oh=o.h>>1,M=HM;let c,x,Hh,ex=0;const P=(col,X,Y,W,H)=>px(x,col,X,Y,W||1,H||1);
 const moss=(X,Y,W,n)=>{for(let i=0;i<n;i++)P(HIV[srnd()*3|0],X+(srnd()*W|0),Y-(srnd()*2|0),1+(srnd()*2|0),1)};
 if(o.k==='p'){Hh=30;c=mkC(ow,oh+Hh);x=c.getContext('2d');srnd();srnd();const pl=5,ty=Hh-pl,v=((o.x*0.37+o.y*0.61)%1+srnd())%1;
  P(M[2],0,ty,ow,oh);P(M[3],0,ty,ow,1);P(M[3],0,ty,1,oh);P(M[1],ow-1,ty,1,oh);P(M[1],2,ty+2,ow-4,1);P(M[1],2,ty+oh-3,ow-4,1);
  P(M[1],0,ty+oh,ow,pl);P(M[2],0,ty+oh,ow,1);P(M[0],0,Hh+oh-1,ow,1);for(let i=6;i<ow;i+=9)P(M[0],i,ty+oh+1,1,pl-2);moss(1,Hh+oh-2,ow-2,5);
  const by=ty+(oh>>1)+2;
  if(v>0.72){ // a saint in stone, hands folded, a gilt halo
   const cx=ow>>1;P(M[1],cx-5,by-3,10,3);P(M[3],cx-5,by-3,10,1);for(let r=0;r<17;r++){const w=4+Math.round(r*0.28);P(M[1],cx-w,by-20+r,w*2,1);P(M[2],cx-w,by-20+r,w+1,1);P(M[3],cx-w,by-20+r,2,1)}
   P(M[0],cx,by-16,1,12);P(M[0],cx-2,by-9,1,6);P(M[2],cx-3,by-26,6,6);P(M[3],cx-3,by-26,3,3);P(M[1],cx+1,by-23,2,3);P(M[0],cx-2,by-23,4,1);P(M[3],cx-2,by-14,4,2);P(M[1],cx-2,by-12,4,1);
   for(let a=0;a<12;a++){const q=a/12*TAU;P(HG[a%3===0?3:2],cx+Math.round(Math.cos(q)*5),by-24+Math.round(Math.sin(q)*5),1,1)}}
  else{const cw=Math.max(8,Math.round(ow*0.55))&~1,x0=(ow-cw)>>1,broken=v<0.2,top=broken?by-12-(srnd()*7|0):4;
   P(M[1],x0-1,by-2,cw+2,3);P(M[3],x0-1,by-2,cw+2,1);P(M[0],x0-1,by,cw+2,1);
   for(let xx=0;xx<cw;xx++){const k=xx/(cw-1);let t=k<0.14?3:k<0.5?2:k<0.82?1:0;if(xx%3===2)t=Math.max(0,t-1);const j=broken?(srnd()*5|0):0;P(M[t],x0+xx,top+j,1,by-2-top-j);if(t===3)P(M[4],x0+xx,top+j+1,1,3)}
   for(let i=0;i<3;i++)P(M[0],x0+2+(srnd()*(cw-4)|0),top+6+(srnd()*(by-top-12)|0),1,2+(srnd()*3|0));
   if(broken){for(let i=0;i<4;i++){const rx=1+(srnd()*(ow-5)|0),ry=ty+2+(srnd()*(oh-4)|0);P(M[1],rx,ry,3,2);P(M[3],rx,ry,2,1)}moss(x0,top+3,cw,4)}
   else{P(M[1],x0-2,top-4,cw+4,4);P(M[2],x0-2,top-4,cw+3,3);P(M[4],x0-2,top-4,cw+4,1);P(M[0],x0-1,top,cw+2,1);P(M[3],x0-1,top-2,2,1);P(HG[2],x0-2,top-1,cw+4,1);P(HG[3],x0-2,top-1,2,1)}}
  return{c:outline(c),dx:o.x-2,dy:o.y-Hh*2-2}}
 if(o.k==='w'){Hh=22;ex=6;c=mkC(ow,oh+Hh+ex);x=c.getContext('2d');const y0=ex,fy=y0+oh,hor=o.w>o.h;
  P(M[3],0,y0,ow,oh);P(M[4],0,y0,ow,1);P(M[2],0,y0+oh-1,ow,1);P(M[2],ow-1,y0,1,oh);
  if(hor)for(let i=9;i<ow;i+=9)P(M[1],i,y0+1,1,oh-2);else for(let i=9;i<oh;i+=9)P(M[1],1,y0+i,ow-2,1);
  P(M[2],0,fy,ow,Hh);for(let r=0;r*5<Hh;r++){P(M[0],0,fy+r*5+4,ow,1);for(let i=(r%2)*5;i<ow;i+=10){P(M[0],i,fy+r*5,1,4);const t=srnd();if(t<0.25)P(M[1],i+1,fy+r*5,Math.min(9,ow-i-1),4);else if(t>0.8)P(M[3],i+1,fy+r*5,Math.min(9,ow-i-1),1)}}
  P(M[4],0,fy,ow,1);for(let i=0;i<ow;i+=2)if(srnd()<0.5)P(M[1],i,fy+Hh-3,2,2);P(M[0],0,fy+Hh-1,ow,1);moss(0,fy+Hh-2,ow,Math.round(ow/4));moss(0,y0+1,ow,Math.round(ow/9));
  const pier=(X,Y)=>{P(M[1],X,Y-ex+2,7,Hh+ex-2+(Y-fy));P(M[3],X,Y-ex+2,5,Hh+ex-3+(Y-fy));P(M[4],X,Y-ex+2,1,Hh+ex-4+(Y-fy));P(M[0],X,Y+Hh-1,7,1);P(M[2],X-1,Y-ex+1,9,2);P(M[4],X-1,Y-ex+1,9,1);P(M[3],X+1,Y-ex-1,5,2);P(M[4],X+2,Y-ex-2,3,1);P(HG[2],X+3,Y-ex-3,1,1)};
  if(hor){for(let X=0;X<ow-6;X+=Math.max(30,Math.round((ow-7)/Math.max(1,Math.round(ow/34)))))pier(Math.min(X,ow-8)+(X?0:1),fy);pier(ow-8,fy);
   const n=1+(srnd()*3|0);for(let i=0;i<n;i++){const ix=10+(srnd()*(ow-26)|0),iw=5+(srnd()*5|0),il=6+(srnd()*7|0);for(let k=0;k<iw*il*0.7;k++){const dx=srnd()*iw|0,dy=srnd()*il|0;if(dy>il-3&&(dx<1||dx>iw-2))continue;P(HIV[srnd()*3|0],ix+dx,y0+oh-2+dy,1+(srnd()*2|0),1)}}}
  else{pier((ow-7)>>1,fy)}
  return{c:outline(c),dx:o.x-2,dy:o.y-(Hh+ex)*2-2}}
 // tomb chest: carved slab, a sleeping figure, arcaded sides
 Hh=12;c=mkC(ow,oh+Hh);x=c.getContext('2d');const fy=oh,long=ow>=oh;
 P(M[2],0,0,ow,oh);P(M[3],1,1,ow-2,oh-2);P(M[4],0,0,ow,1);P(M[4],0,0,1,oh);P(M[1],ow-1,0,1,oh);P(M[1],0,oh-1,ow,1);
 P(HG[1],2,2,ow-4,1);P(HG[1],2,oh-3,ow-4,1);P(HG[1],2,2,1,oh-4);P(HG[1],ow-3,2,1,oh-4);P(HG[3],2,2,2,1);
 {const cx=ow>>1,cy=oh>>1;if(Math.max(ow,oh)>26){if(long){const L=Math.min(ow-10,26),x0=cx-(L>>1);P(M[2],x0+5,cy-3,L-5,6);P(M[4],x0+5,cy-3,L-6,2);P(M[1],x0+5,cy+2,L-5,1);P(M[4],x0,cy-2,5,4);P(M[2],x0,cy+1,5,1);P(M[1],x0+9,cy-1,L-12,1);P(HG[2],x0+8,cy-2,1,3);P(M[1],x0+L-3,cy-3,3,6)}
   else{const L=Math.min(oh-10,26),yy=cy-(L>>1);P(M[2],cx-3,yy+5,6,L-5);P(M[4],cx-3,yy+5,2,L-6);P(M[1],cx+2,yy+5,1,L-5);P(M[4],cx-2,yy,4,5);P(M[1],cx-1,yy+9,1,L-12);P(HG[2],cx-2,yy+8,3,1);P(M[1],cx-3,yy+L-3,6,3)}}
  else{P(HG[2],cx,cy-4,1,9);P(HG[2],cx-3,cy-2,7,1);P(HG[3],cx,cy-4,1,2)}}
 P(M[2],0,fy,ow,Hh);P(M[4],0,fy,ow,1);P(M[3],0,fy+1,ow,1);P(M[1],0,fy+Hh-3,ow,2);P(M[0],0,fy+Hh-1,ow,1);
 for(let i=3;i<ow-5;i+=7){P(M[0],i,fy+4,4,4);P(M[0],i+1,fy+3,2,1);P(M[1],i+1,fy+5,2,3)}P(M[3],0,fy+2,1,Hh-4);P(M[1],ow-1,fy+2,1,Hh-4);moss(0,fy+Hh-2,ow,Math.round(ow/5));
 return{c:outline(c),dx:o.x-2,dy:o.y-Hh*2-2}}
function paintDrape(b){SEED=Math.floor(b.x*3+b.y*5);const r=b.r>>1,Wd=r*2+3,Hd=r*2+2,c=mkC(Wd,Hd),x=c.getContext('2d'),V=T4(srnd()<0.3?'#8a2038':'#5a30a8'),ph=srnd()*6;
 for(let xx=1;xx<Wd-1;xx++){const q=Math.sin(xx*0.85+ph)+Math.sin(xx*0.31+ph*2)*0.4,t=q>0.75?3:q>0.05?2:q>-0.7?1:0,hem=Hd-3+Math.round(Math.sin(xx*0.85+ph+1.2));px(x,V[t],xx,3,1,hem-3);if(t===3)px(x,shadeHex(V[3],0.3),xx,4,1,Math.max(1,(hem>>1)-2));px(x,V[0],xx,hem-1,1,1);px(x,HG[xx&1?2:1],xx,hem,1,1);if(xx%4===1)px(x,HG[2],xx,hem-5,1,1);if(xx%4===3)px(x,HG[1],xx,hem-7,1,1)}
 px(x,HG[1],0,1,Wd,2);px(x,HG[3],0,1,Wd,1);px(x,HG[0],0,3,Wd,1);px(x,HG[2],0,0,3,4);px(x,HG[3],0,0,2,1);px(x,HG[2],Wd-3,0,3,4);px(x,HG[3],Wd-3,0,2,1);
 for(let xx=3;xx<Wd-3;xx+=5)px(x,HG[0],xx,2,1,2);
 return outline(c)}
function carpetArt(f,X,Y,w,h,base,bord){const B=T4(base),G=T4(bord);px(f,'#000000',X-1,Y-1,w+2,h+2);px(f,B[2],X,Y,w,h);px(f,B[1],X,Y,w,2);px(f,B[1],X,Y+h-2,w,2);px(f,B[1],X,Y,2,h);px(f,B[1],X+w-2,Y,2,h);
 const fr=(i,c2)=>{px(f,c2,X+i,Y+i,w-i*2,1);px(f,c2,X+i,Y+h-1-i,w-i*2,1);px(f,c2,X+i,Y+i,1,h-i*2);px(f,c2,X+w-1-i,Y+i,1,h-i*2)};fr(2,G[2]);fr(4,G[1]);fr(5,B[0]);
 for(const [cx2,cy2] of [[X+3,Y+3],[X+w-4,Y+3],[X+3,Y+h-4],[X+w-4,Y+h-4]])px(f,G[3],cx2,cy2,1,1);
 for(let x=X+8;x<X+w-9;x+=6)for(let y=Y+8;y<Y+h-9;y+=6){const o2=((x-X+y-Y)/6)&1;px(f,o2?B[3]:G[1],x+1,y,1,1);px(f,o2?B[3]:G[1],x,y+1,3,1);px(f,o2?B[3]:G[1],x+1,y+2,1,1);px(f,B[0],x+1,y+1,1,1)}
 const cx=X+(w>>1),cy=Y+(h>>1),R2=Math.min(w,h)/2-8;if(R2>6){for(let d=0;d<=R2;d++){const ww=Math.round((R2-d)*(w>h?1.6:1));px(f,B[1],cx-ww,cy-d,ww*2+1,1);px(f,B[1],cx-ww,cy+d,ww*2+1,1)}for(let d=0;d<=R2-2;d++){const ww=Math.round((R2-2-d)*(w>h?1.6:1));px(f,d===0?G[2]:B[0],cx-ww,cy-d,1,1);px(f,d===0?G[2]:B[0],cx+ww,cy-d,1,1);px(f,B[0],cx-ww,cy+d,1,1);px(f,B[0],cx+ww,cy+d,1,1)}px(f,G[2],cx-2,cy,5,1);px(f,G[2],cx,cy-2,1,5);px(f,G[3],cx,cy,1,1)}
 for(let x=X;x<X+w;x+=2){px(f,'#fce0a8',x,Y-2,1,2);px(f,'#fce0a8',x,Y+h+1,1,2)}}
