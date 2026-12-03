// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Foliage drawn the way hand-made pixel trees are built: a crown is a handful of leaf bundles of one size,
// each lit from the top-left with a shadowed underside, covered in small overlapping leaves; trunks twist and flare at the root;
// a weeping willow hangs in tiered curtains with dark gaps between them. Five-tone ramps shift from teal shadow to yellow light.
const FRAMP={gen:['#0c2a22','#165030','#24782e','#4ca038','#90cc50'],teal:['#0e3a2e','#14583c','#1e7c48','#38a858','#78d070'],plane:['#12301c','#1e5226','#34782c','#5c9c38','#9cc454'],
 birch:['#2c4a10','#4c7418','#7ca024','#b0c838','#e4e870'],pine:['#081e1c','#0e3a2c','#14583c','#1e7c48','#4ca868'],autumn:['#4a1c08','#8a3c10','#c06c18','#e09a28','#f8d048'],dark:['#0a2218','#123c24','#1c5c2a','#34803a','#6cac4c']};
// one bundle of leaves. gx/gy are canvas coordinates so the leaf pattern runs unbroken across neighbouring bundles
function leafLobe(P,X,Y,rx,ry,L,sh){X|=0;Y|=0;for(let yy=-ry;yy<=ry;yy++){const hw=Math.round(Math.sqrt(Math.max(0,1-(yy*yy)/(ry*ry)))*rx);for(let xx=-hw;xx<=hw;xx++){const gx=X+xx,gy=Y+yy,e=(xx*xx)/(rx*rx)+(yy*yy)/(ry*ry),l=-xx/rx*0.65-yy/ry,row=Math.floor(gy/3),u=(((gx+(row&1?2:0))%4)+4)%4,v=((gy%3)+3)%3;
   if(e>0.8&&yy>0&&u===3&&v!==0)continue;if(e>0.9&&yy<=0&&u===0&&v===2)continue;
   let t=e>0.84&&yy>ry*0.25?0:l>0.62?4:l>0.2?3:l>-0.3?2:1;if(v===0&&(u===1||u===2))t++;else if(v===2&&u===0)t--;else if(v===2&&u===3)t--;
   t=Math.max(0,Math.min(4,t-(sh||0)));P(L[t],gx,gy)}}}
// a crown: bundles of the same size, lower ones first so the upper ones overlap them and throw their shadow
function leafCrown(P,cx,cy,rx,ry,L,o){o=o||{};const br=o.br||Math.max(4,Math.round(Math.min(rx,ry)*0.46)),lobes=[],n=o.n||Math.max(6,Math.round(rx*ry/(br*br)*1.5));
 for(let i=0;i<n;i++){const a=i/n*TAU+srnd()*0.5,d=0.5+srnd()*0.34;lobes.push([cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,br+(srnd()*2|0)-1])}
 lobes.push([cx-rx*0.12,cy-ry*0.18,br+2],[cx+rx*0.22,cy+ry*0.05,br+1],[cx-rx*0.25,cy+ry*0.22,br]);
 leafLobe(P,cx,cy+1,Math.round(rx*0.72),Math.round(ry*0.7),L,1);lobes.sort((p,q)=>q[1]-p[1]);for(const b of lobes)leafLobe(P,b[0],b[1],b[2]+1,b[2],L,b[1]>cy+ry*0.3?1:0)}
// a hanging curtain of willow leaves: tiers with a serrated edge and a shadow under every tier, ending in a point
function leafCurtain(P,X,y0,len,w,L,sh,ph){for(let q=0;q<len;q++){const u=q/len,hw=Math.max(0,Math.round(w*(u<0.12?0.6+u*3.3:1-Math.pow((u-0.12)/0.88,1.7)*0.95))),xo=Math.round(Math.sin(q*0.11+ph)*(0.6+u*1.8));for(let xx=-hw;xx<=hw;xx++){const v=(((q-Math.abs(xx)*2)%5)+5)%5;if(Math.abs(xx)===hw&&hw>0&&(q%5===4||q%5===3))continue;
   const l=-xx/(hw+0.6);let t=l>0.4?3:l>-0.3?2:1;if(v===4)t-=1;else if(v===0)t+=1;if(q<2)t=Math.max(t,3);if(hw===0)t=q%2?2:3;P(L[Math.max(0,Math.min(4,t-(sh||0)))],X+xo+xx,y0+q)}}}
// a trunk that leans and twists, flares into roots, and forks under the crown
function barkTrunk(P,cx,base,th,w0,K,tw){const xs=[];for(let q=0;q<th;q++){const u=q/th,x=cx+Math.round(Math.sin(u*Math.PI*1.4)*tw),w=Math.max(3,Math.round(w0*(1-u*0.4))+(q<2?3:q<4?1:0));xs.push([x,w]);const y=base-q,x0=x-(w>>1);P(K[0],x0,y,w,1);P(K[1],x0,y,w-1,1);P(K[2],x0+1,y,Math.max(1,(w>>1)-1),1);if((q+x)%5===1)P(K[3],x0+1,y,1,1);if((q*3+x)%7===0&&w>4)P(K[0],x0+(w>>1),y,1,1)}
 P(K[1],cx-(w0>>1)-3,base-1,3,2);P(K[0],cx-(w0>>1)-4,base,3,1);P(K[1],cx+(w0>>1)+1,base-1,3,2);P(K[0],cx+(w0>>1)+2,base,3,1);
 const top=xs[xs.length-1];for(let i=0;i<7;i++){P(K[1],top[0]-1-i,base-th-i,2,2);P(K[2],top[0]-1-i,base-th-i,1,1);P(K[0],top[0]+1+i,base-th-i,2,2);P(K[1],top[0]+1+i,base-th-i,1,1)}return top[0]}
{const _old=paintTree2;paintTree2=function(o){if(o.tk==='dead')return _old(o);SEED=(o.x*5+o.y*11)|0;const k=o.tk||'oak',ow=o.w>>1,big=Math.round(Math.max(ow,o.h>>1)*1.25)+6;
  const Wc=(k==='poplar'?big*1.5:k==='plane'||k==='willow'?big*2.7:big*2.2)+10|0,Hc=(k==='poplar'?big*3.4:big*2.5)+28|0,c=mkC(Wc,Hc),x=c.getContext('2d'),cx=Wc>>1,base=Hc-2,P=(col,X,Y,W=1,H=1)=>px(x,col,X|0,Y|0,W,H);
  const K=k==='birch'?['#7c7c78','#b8b8b0','#e0e0d8','#fcfcf8']:k==='willow'?['#1c1410','#3a2818','#5c4024','#7c5c34']:['#2c1808','#4a2c10','#6c4420','#8c6034'];
  const L=o.autumn&&k!=='pine'&&k!=='poplar'&&k!=='lime'?FRAMP.autumn:FRAMP[k==='oak'?'gen':k==='lime'||k==='willow'?'teal':k==='plane'?'plane':k==='birch'?'birch':k==='pine'?'pine':'dark'];
  let cy,R2;
  if(k==='oak'){const th=14;barkTrunk(P,cx,base,th,8,K,1);R2=big;cy=base-th-Math.round(big*0.72);leafCrown(P,cx,cy,big,Math.round(big*0.8),L);
   if(o.apple)for(let i=0;i<6;i++){const a=srnd()*TAU,d=Math.sqrt(srnd())*0.7,X=cx+Math.cos(a)*big*d,Y=cy+Math.sin(a)*big*0.6*d+2;P('#5c1018',X,Y,2,2);P('#e05038',X,Y,1,1)}}
  else if(k==='lime'){const th=20;barkTrunk(P,cx,base,th,6,K,0);R2=Math.round(big*0.82);cy=base-th-R2+4;leafCrown(P,cx,cy,R2,R2,L,{br:Math.max(4,R2*0.4|0)});for(let i=0;i<4;i++)P('#1c1c28',cx-6+i*4,base-9,1,9);P('#1c1c28',cx-7,base-9,14,1);P('#1c1c28',cx-7,base-5,14,1)}
  else if(k==='plane'){const th=16;barkTrunk(P,cx,base,th,8,K,1);for(let i=0;i<5;i++)P('#c8a070',cx-3+(srnd()*5|0),base-th+2+i*3,2,2);R2=Math.round(big*1.2);cy=base-th-Math.round(big*0.5);leafCrown(P,cx,cy,R2,Math.round(big*0.62),L,{br:Math.max(4,big*0.36|0)})}
  else if(k==='poplar'){const th=18,hh=Math.round(big*2.5);barkTrunk(P,cx,base,th,6,K,0);R2=Math.round(big*0.55);cy=base-th-(hh>>1)+4;for(let i=0;i<8;i++){const u=i/7,w=Math.sin(u*Math.PI)*0.7+0.35;leafLobe(P,cx+Math.round((srnd()-0.5)*3),base-th+3-u*hh,Math.max(3,Math.round(R2*w)),Math.round(hh/8)+2,L,i<2?1:0)}P(L[4],cx,base-th-hh-1,1,3)}
  else if(k==='birch'){const th=22;barkTrunk(P,cx,base,th,5,K,1);for(let i=0;i<6;i++)P('#1c1c28',cx-2+(srnd()*3|0),base-th+2+i*3,2+(srnd()*2|0),1);R2=Math.round(big*0.82);cy=base-th-R2+6;const br=Math.max(3,R2*0.3|0);for(let i=0;i<9;i++){const a=i/9*TAU+srnd(),d=0.35+srnd()*0.5;leafLobe(P,cx+Math.cos(a)*R2*d,cy+Math.sin(a)*R2*d*0.9,br+1,br,L,Math.sin(a)>0.4?1:0)}leafLobe(P,cx-2,cy-3,br+2,br+1,L,0);for(let i=0;i<5;i++)P(K[2],cx-1+(srnd()*3|0),cy+(srnd()*R2*0.8|0),1,3)}
  else if(k==='pine'){const th=8,hh=Math.round(big*2.2);barkTrunk(P,cx,base,th,5,K,0);R2=Math.round(big*0.85);cy=base-th-(hh>>1);for(let t=0;t<5;t++){const tierH=Math.round(hh/5)+5,y0=base-th+3-Math.round(t*hh/5)-tierH,w=R2*(1-t/6.2);for(let yy=0;yy<tierH;yy++){const hw=Math.round(w*Math.pow(yy/tierH,0.8));for(let xx=-hw;xx<=hw;xx++){const edge=yy>=tierH-2;if(edge&&((cx+xx)%3===0))continue;const l=-xx/(hw||1)-(yy/tierH-0.5)*0.6;let tn=edge?0:l>0.65?4:l>0.2?3:l>-0.4?2:1;if(!edge&&(xx+yy*2)%5===0)tn--;P(L[Math.max(0,tn)],cx+xx,y0+yy)}}}P(L[4],cx,base-th-hh-2,1,3);P(L[3],cx-1,base-th-hh+1,3,1)}
  else{ // weeping willow
   const th=Math.round(big*0.9)+10,tx=barkTrunk(P,cx,base,th,8,K,3);R2=Math.round(big*1.12);cy=base-th-Math.round(big*0.25);const cw=Math.max(2,Math.round(big*0.15)),n=9,ph=srnd()*6,span=R2-cw-1;
   const cur=(i,front)=>{const u=(i/(n-1))*2-1,X=cx+Math.round(u*span),top=cy-Math.round(Math.sqrt(Math.max(0,1-u*u*0.8))*big*0.2)+2,len=Math.min(base-4-top,Math.round(big*(front?1.3:1.05)*(1-Math.abs(u)*0.2)+srnd()*7));leafCurtain(P,X,top,len,cw+(front?1:0),L,front?0:1,ph+i)};
   for(let yy=cy;yy<cy+big*0.55;yy++){const hw=Math.round(span*Math.sqrt(Math.max(0,1-Math.pow((yy-cy)/(big*0.9),2))));for(let xx=-hw;xx<=hw;xx++)if(Math.abs(cx+xx-tx)>3)P('#0a1c18',cx+xx,yy)}
   for(let i=1;i<n;i+=2)cur(i,0);
   leafCrown(P,cx,cy-Math.round(big*0.18),Math.round(R2*0.9),Math.round(big*0.42),L,{br:Math.max(4,big*0.3|0)});
   for(let i=0;i<n;i+=2)cur(i,1);cur(2.5,1);cur(5.4,1)}
  o.canopyZ=(base-cy)*2;o.canopyR=R2*2;const oc=outline(c);return{c:oc,dx:o.x+o.w/2-oc.width,dy:o.y+o.h-oc.height*2+2}};
 // bushes: a low dome of the same leaf bundles, with a twig showing and its own shadowed skirt
 const _pb=paintBush;paintBush=function(b,ti){if(ti!==0)return _pb(b,ti);SEED=Math.floor(b.x*3+b.y*5);const r=b.r>>1,Wd=r*2+3,Hd=r*2+2,c=mkC(Wd,Hd),x=c.getContext('2d'),cx=Wd>>1,P=(col,X,Y,W=1,H=1)=>px(x,col,X|0,Y|0,W,H);
  srnd();const q=((b.x*0.37+b.y*0.61)%1+srnd())%1,L=q<0.12?FRAMP.autumn:q<0.5?FRAMP.teal:FRAMP.gen,br=Math.max(3,Math.round(r*0.42));
  const lobes=[];for(let i=0;i<5;i++){const a=i/5*TAU+srnd()*0.7,d=0.75+srnd()*0.25;lobes.push([cx+Math.cos(a)*(r-br-1)*d,Hd*0.56+Math.sin(a)*(r-br-2)*d*0.75,br+(i%2)])}lobes.push([cx-1,Hd*0.4,br+1]);
  leafLobe(P,cx,Hd*0.6,r-2,Math.round(r*0.66),L,1);lobes.sort((p,z)=>z[1]-p[1]);for(const l2 of lobes)leafLobe(P,Math.max(l2[2]+2,Math.min(Wd-l2[2]-3,l2[0])),Math.max(l2[2]+1,Math.min(Hd-l2[2]-3,l2[1])),l2[2]+1,l2[2],L,l2[1]>Hd*0.6?1:0);
  return outline(c)};
 const _bv=bushVar;bushVar=function(b){const c=_bv(b);if(b.kind!=='box'&&b.kind!=='topiary'&&b.kind!=='fern')return c;floraSeed(b.x|0,b.y|0,2);SEED=Math.floor(b.x*3+b.y*5)+7;const r=b.r>>1,Wd=r*2+3,Hd=r*2+2,c2=mkC(Wd,Hd),x=c2.getContext('2d'),cx=Wd>>1,L=FRAMP.dark,P=(col,X,Y,W=1,H=1)=>px(x,col,X|0,Y|0,W,H);
  if(b.kind==='fern'){const F=FRAMP.gen,n=9,bx=cx,by=Hd-4;const order=[0,8,1,7,2,6,3,5,4];for(const i of order){const a=Math.PI*(1.08+0.84*i/(n-1)),up=Math.abs(Math.cos(a))<0.6,len=Math.round((r-1)*(up?0.95:1.05)*(0.85+srnd()*0.15)),dx=Math.cos(a),dy=Math.sin(a)*0.9,droop=up?1:5,back=i%2===1;
    for(let q=1;q<=len;q++){const t=q/len,X=Math.round(bx+dx*q),Y=Math.round(by+dy*q+t*t*droop),hw=Math.max(0,Math.round(2.4*Math.sin(Math.pow(t,0.8)*Math.PI))-(q%3===0?1:0));for(let k=-hw;k<=hw;k++){const tone=k===0?1:(up?k<0:k<0)?(back?2:t>0.5?4:3):(back?1:2);if(up)P(F[tone],X+k,Y);else P(F[tone],X,Y+k)}}}
   P(F[0],bx-2,by,5,2);P(F[1],bx-1,by-1,3,1);return outline(c2)}
  if(b.kind==='box'){const top=Hd*0.2|0,fh=Math.round((Hd-top)*0.42);for(let y=top;y<Hd-1;y++)for(let X=1;X<Wd-1;X++){if((y===top||y===Hd-2)&&(X<3||X>Wd-4))continue;const face=y>=Hd-1-fh,row=Math.floor(y/3),u=(((X+(row&1?2:0))%4)+4)%4,v=y%3;let t=face?(X<4?2:X>Wd-5?0:1):(X<4?4:X>Wd-5?2:3);if(v===0&&(u===1||u===2))t++;else if(v===2&&(u===0||u===3))t--;if(y===Hd-1-fh)t=4;if(y>Hd-4)t=0;P(L[Math.max(0,Math.min(4,t))],X,y)}}
  else{P('#2c1808',cx-1,Hd*0.3,3,Hd*0.66);P('#6c4420',cx-1,Hd*0.3,1,Hd*0.64);const r1=Math.max(4,r*0.56|0),r2=Math.max(3,r*0.42|0),r3=Math.max(3,r*0.28|0);leafLobe(P,cx,Hd-r1-2,r1+1,r1,L,0);leafLobe(P,cx,Hd*0.42,r2+1,r2,L,0);leafLobe(P,cx,r3+1,r3+1,r3,L,0);P('#55556c',cx-r*0.5,Hd-3,r,2);P('#7c7c8c',cx-r*0.5,Hd-3,r,1)}
  return outline(c2)}}

// ---------- living trees: the crown leans with the wind more at the top than at the bottom, willow curtains swing from their tips,
// leaves catch the light and drift down, and a tree shivers and sheds when somebody runs past the trunk
function treeDraw(o){const c=o.spr.c,cut=c.height-15,X=E2(o.spr.dx),Y=E2(o.spr.dy),wil=o.tk==='willow',w0=wind(o.x)*1.4,t=N.time,sh=(o.shake||0);
 s.drawImage(c,0,cut,c.width,c.height-cut,X,Y+cut*2,c.width*2,(c.height-cut)*2);
 const B=5;for(let y0=0;y0<cut;y0+=B){const h=Math.min(B,cut-y0),u=1-(y0+h/2)/cut,amp=wil?(u>0.62?0.45:1.5-u*1.3):0.25+u*1.05,off=Math.round(w0*amp+Math.sin(t*1.3+o.x-u*1.6)*0.55*amp+Math.sin(t*31+y0)*sh*1.2)*2;s.drawImage(c,0,y0,c.width,h,X+off,Y+y0*2,c.width*2,h*2)}
 if(o.tk!=='dead'&&o.tk!=='pine'){const cxw=o.x+o.w/2,cyw=o.y+o.h-(o.canopyZ||60),R3=(o.canopyR||40)*0.42,col=o.autumn?'#fcec98':'#d8f0a0';for(let i=0;i<4;i++){const ph=(t*0.45+i*0.61+o.x*0.013)%1;if(ph>0.16)continue;const k=Math.floor(t*0.45+i*0.61+o.x*0.013),a=(k*2.4+i*1.7)%6.283,d=((k*0.37+i*0.21)%1)*R3;s.globalAlpha=Math.sin(ph/0.16*Math.PI)*0.8;FR(col,E2(cxw+Math.cos(a)*d-R3*0.25),E2(cyw+Math.sin(a)*d*0.6-R3*0.3),2,2);s.globalAlpha=1}}}
function treeUpdate(dt){if(!N||!N.obs||mode!=='play')return;N.trT=(N.trT||0)-dt;const tick=N.trT<=0;if(tick)N.trT=0.25;const run=P&&P.moving&&!P.sneak&&!P.inHide;
 for(const o of N.obs){if(!o.tree||o.tk==='dead')continue;if(o.shake>0)o.shake=Math.max(0,o.shake-dt*1.6);const cx=o.x+o.w/2,cy=o.y+o.h/2;if(!inV(cx,cy))continue;
  const leaf=(n,sp)=>{const k=o.autumn?'leafA':o.tk==='willow'||o.tk==='lime'?'leafT':'leaf',R3=(o.canopyR||40)*0.45;for(let i=0;i<n;i++)debAdd({k,x:cx+rnd(-R3,R3),y:cy+rnd(-4,10),z:(o.canopyZ||60)*rnd(0.45,0.8),vx:rnd(-sp,sp),vy:rnd(-6,6),vz:rnd(-10,6),g:42,vr:rnd(-6,6),T:rnd(5,8),bn:0,fr:6})};
  if(run&&!(o.shake>0.2)&&Math.abs(P.x-cx)<o.w/2+20&&Math.abs(P.y-cy)<o.h/2+18){o.shake=1;leaf(o.tk==='pine'?1:4,22)}
  if(tick&&o.tk!=='pine'&&R()<(o.autumn?0.05:0.018)*(1+Math.abs(wind(o.x))*1.5))leaf(1,8)}}
{const _hu=heistUpdate;heistUpdate=function(dt){_hu(dt);treeUpdate(dt)}}
