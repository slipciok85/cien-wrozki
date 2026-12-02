// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= GFX: procedural pixel art (3/4 view, inspired by 90s RTS games)
const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
const hexRGB=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255]};
const shadeHex=(h,f)=>{const[r,g,b]=hexRGB(h);const k=v=>Math.max(0,Math.min(255,Math.round(f>0?v+(255-v)*f:v*(1+f))));return '#'+[k(r),k(g),k(b)].map(v=>v.toString(16).padStart(2,'0')).join('')};
const OUT='#140e16';
let SEED=1;const srnd=()=>{SEED=(SEED*16807)%2147483647;return(SEED-1)/2147483646};
function px(x,c,X,Y,W,H){if(!c)return;x.fillStyle=c;x.fillRect(X|0,Y|0,(W||1)|0,(H||1)|0)}
function outline(c,col){
 const w=c.width,h=c.height,o=mkC(w+2,h+2),ox=o.getContext('2d');
 const s=c.getContext('2d').getImageData(0,0,w,h).data,id=ox.createImageData(w+2,h+2),d=id.data,[r,g,b]=hexRGB(col||OUT);
 const A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[(y*w+x)*4+3]>40;
 for(let y=0;y<h+2;y++)for(let x=0;x<w+2;x++){const sx=x-1,sy=y-1;if(A(sx,sy))continue;if(A(sx-1,sy)||A(sx+1,sy)||A(sx,sy-1)||A(sx,sy+1)){const i=(y*(w+2)+x)*4;d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=255}}
 ox.putImageData(id,0,0);ox.drawImage(c,1,1);return o;
}
function flipC(c){const o=mkC(c.width,c.height),x=o.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return o}
function rotC(c){const o=mkC(c.height,c.width),x=o.getContext('2d');x.translate(c.height,0);x.rotate(Math.PI/2);x.drawImage(c,0,0);return o}
function tintC(c,col,a){const o=mkC(c.width,c.height),x=o.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,o.width,o.height);return o}
function silC(c,col){const o=mkC(c.width,c.height),x=o.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,o.width,o.height);return o}
function disc(x,cx,cy,r,col){for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y+r*0.6));px(x,col,cx-w,cy+y,w*2+1,1)}}
function ditherDisc(x,cx,cy,r,col,lightCol,lx,ly){for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y+r*0.6));for(let xx=-w;xx<=w;xx++){const d=Math.hypot(xx-lx,y-ly)/r;let c=col;if(d<0.55)c=lightCol;else if(d<0.8&&((xx+y)&1))c=lightCol;px(x,c,cx+xx,cy+y)}}}

