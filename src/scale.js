// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= One scale for the world, measured against a person 27 pixels tall:
// doors 20 high and wide enough to walk through, ground floors 26, walls and rock faces 22 (shoulder height, so heads show
// behind them), hedges 20, tables waist-high, wardrobes and shelves above the head, lamp posts twice a person.
function frontStretch(spr,Hh,nH){if(!spr||!spr.c||nH<=Hh||spr.c.height<Hh+2)return spr;const c=spr.c,add=nH-Hh,top=c.height-Hh-1,n=mkC(c.width,c.height+add),x=n.getContext('2d');x.imageSmoothingEnabled=false;
 x.drawImage(c,0,0,c.width,top,0,0,c.width,top);x.drawImage(c,0,top,c.width,Hh,0,top,c.width,nH);x.drawImage(c,0,c.height-1,c.width,1,0,n.height-1,c.width,1);return Object.assign({},spr,{c:n,dy:spr.dy-add*2})}
function vScale(spr,k){if(!spr||!spr.c)return spr;const c=spr.c,nh=Math.round(c.height*k),n=mkC(c.width,nh),x=n.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,c.width,c.height,0,0,c.width,nh);return Object.assign({},spr,{c:n,dy:spr.dy-(nh-c.height)*2})}
function remapPts(o,H,nH){const oh=o.h>>1,y0=o.y-H*2,add=nH-H,fix=p=>{if(!p||typeof p!=='object')return;if(Array.isArray(p)){p.forEach(fix);return}if(typeof p.x==='number'&&typeof p.y==='number'&&!p._rs){const sy=(p.y-y0)/2;p.y=sy<=oh?p.y-add*2:o.y-nH*2+(oh+(sy-oh)*nH/H)*2;p._rs=1}};
 for(const k in o){if(k==='spr'||k==='x'||k==='y'||k==='w'||k==='h')continue;fix(o[k])}}
{const _po=paintObstacle;paintObstacle=function(o,ti){let spr=_po(o,ti);if(!spr||!spr.c||o.tree||o.water||o.fountain||o.well||o.statue||o.dummy)return spr;
  if(o.scene)return vScale(spr,1.3);if(o.house)return o.kind==='tower'?frontStretch(spr,30,42):spr;if(o.tomb)return o.tomb===9?frontStretch(spr,18,26):spr;
  if(o.mass)return frontStretch(spr,14,22);if(o.stall)return frontStretch(spr,9,13);if(o.cart)return frontStretch(spr,8,12);
  if(o.fur){if(o.fur==='crates')return frontStretch(spr,9,12);const H=FUR[o.fur].H,nH=Math.round(H*(H>=15?1.5:1.45));if(H<4)return spr;remapPts(o,H,nH);return frontStretch(spr,H,nH)}
  if(o.art||o.rock)return spr;if(N&&N.city&&o.k==='c'&&!o.bwall)return frontStretch(spr,9,12);
  const k=o.k,Hh=k==='p'?(ti===2?28:22):k==='w'?(ti===2&&o.w>o.h?6:ti===0?11:15):(ti===2?7:ti===0?6:9);
  if(o.bwall)return frontStretch(spr,Hh,22);return frontStretch(spr,Hh,k==='p'?(ti===2?32:30):k==='w'?(Hh===6?10:22):Math.round(Hh*1.4))}}
