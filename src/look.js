// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= One palette for the whole game, calmer ground with drawn edges, leafy hedges, and a little weight in every blow.
const PAL64=('0c0c14 1c1c28 34343f 55556c 7c7c8c a0a0b4 cfcfe0 f6f6fc '+
 '1c1410 2c1808 4a2c10 6c4420 8c6034 ac7c4c c8a070 e8d0a0 fcf0d0 '+
 '0c2a10 163c1c 1e5a1c 2e7a2c 4c9a3c 78b848 a8d868 d8f0a0 '+
 '101c30 1c2c4c 2c4470 3c64a0 5888c8 88b4e8 c0dcf8 '+
 '0c3430 186058 2c8c7c 58c8a8 a0f0d8 0e3a2e 14583c 1e7c48 38a858 78d070 '+
 '1c1030 34205c 50308c 7a50c0 a884e0 d8c0f8 '+
 '300810 5c1018 8a1c1c b83024 e05038 f88868 fcc0a8 '+
 '5a3008 8c5010 c07818 e0a830 f8d048 fcec98 '+
 '9c5838 c87850 f0a888 fcd0b8 8c2060 d858a8 f8a0d0 000000 fcfcfc').split(' ').map(h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]);
const PLUT=new Int16Array(32768).fill(-1);
function palIdx(r,g,b){const k=((r>>3)<<10)|((g>>3)<<5)|(b>>3);let v=PLUT[k];if(v>=0)return v;let bd=1e9;for(let i=0;i<PAL64.length;i++){const p=PAL64[i],dr=r-p[0],dg=g-p[1],db=b-p[2],d=dr*dr*0.3+dg*dg*0.5+db*db*0.2+Math.abs((r-g)-(p[0]-p[1]))*6+Math.abs((g-b)-(p[1]-p[2]))*6;if(d<bd){bd=d;v=i}}PLUT[k]=v;return v}
function palC(c){if(!c||!c.width||c._pal||PREF.rawCol)return c;const x=c.getContext('2d'),id=x.getImageData(0,0,c.width,c.height),d=id.data;for(let i=0;i<d.length;i+=4){if(d[i+3]<8)continue;const p=PAL64[palIdx(d[i],d[i+1],d[i+2])];d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2]}x.putImageData(id,0,0);c._pal=1;return c}
function palNight(){if(!N)return;palC(N.floorCv);for(const o of N.obs)if(o.spr&&o.spr.c)palC(o.spr.c);for(const b of N.bushes||[])if(b.spr)palC(b.spr)}
// hedges as living things: leaf clumps on top, a scalloped shadowed face
function paintHedge(o){SEED=Math.floor(o.x*7+o.y*13)+5;const ow=o.w>>1,oh=o.h>>1,Hh=11,c=mkC(ow,oh+Hh),x=c.getContext('2d'),L=['#0c2a10','#1e5a1c','#2e7a2c','#4c9a3c','#78b848'],P=(col,X,Y,W=1,H=1)=>px(x,col,X,Y,W,H);
 P(L[1],0,0,ow,oh+Hh);P(L[2],0,0,ow,oh);
 const n=Math.round(ow*oh/26);for(let i=0;i<n;i++){const cx=srnd()*ow|0,cy=srnd()*(oh-1)|0,r=2+(srnd()*2|0);for(let yy=-r;yy<=r;yy++){const hw=Math.round(Math.sqrt(Math.max(0,r*r-yy*yy)));for(let xx=-hw;xx<=hw;xx++){const X=cx+xx,Y=cy+yy;if(X<0||Y<0||X>=ow||Y>=oh)continue;const l=(-xx-yy*1.2)/r,e=(xx*xx+yy*yy)/(r*r);P(L[e>0.8?1:l>0.6?4:l>0?3:2],X,Y)}}}
 P(L[4],0,0,ow,1);P(L[3],0,1,1,oh-1);for(let X=0;X<ow;X+=3)P(L[3],X,0,2,1);
 for(let X=0;X<ow;X++){const sc=(X%5<3?1:0)+(srnd()<0.3?1:0);P(L[2],X,oh,1,1+sc);if(X%5===1)P(L[3],X,oh,1,1)}
 for(let i=0;i<ow*Hh/9;i++){const X=srnd()*ow|0,Y=oh+3+(srnd()*(Hh-4)|0);P(L[srnd()<0.4?2:0],X,Y,2,1)}
 for(let X=1;X<ow;X+=6+(srnd()*4|0))P('#2c1808',X,oh+Hh-3,1,3);P(L[0],0,oh+Hh-1,ow,1);
 if(srnd()<0.4){const fc=pick2(['#f8a0d0','#fcec98','#f6f6fc']);for(let i=0;i<ow/5;i++)P(fc,srnd()*ow|0,srnd()*oh|0,1,1)}
 return{c:outline(c),dx:o.x-2,dy:o.y-Hh*2-2}}
{const _b=buildCharSprites;buildCharSprites=function(key,spec,dog,k,unit,painter){const set=_b(key,spec,dog,k,unit,painter);for(const d of['d','u','r','l'])for(const c of set[d])palC(c);if(set.ko)palC(set.ko);return set};
 const _fx=fxSpr;fxSpr=function(k,w,h,f){const had=FXS[k],c=_fx(k,w,h,f);if(!had&&!/^ic_|^ui_/.test(k))palC(c);return c};
 const _hn=heistNight;heistNight=function(){_hn();palNight()};
 const _hs=houndSet;houndSet=function(b){const had=SPR['hound_'+b],set=_hs(b);if(!had){for(const k in set.r){set.r[k].forEach(palC);set.l[k].forEach(palC)}set.d.forEach(palC);set.u.forEach(palC)}return set};
 const _ig=initGfx;initGfx=function(){_ig();for(const k in CRIT){const v=CRIT[k];if(Array.isArray(v))v.forEach(palC);else if(v&&v.width)palC(v);else if(v)for(const q in v)palC(v[q])}};
 // weight: the world holds its breath for a few frames when a blow lands, and a dodge ends in a crouch
 const _u=update;update=function(dt){if(mode==='play'&&N&&N.hs>0){N.hs-=dt;return}if(P&&mode==='play'){if(P.dashT>0)P._dsh=1;else if(P._dsh){P._dsh=0;P.landT=0.11}if(P.landT>0)P.landT-=dt}_u(dt)};
 const _hu=hurt;hurt=function(g){const h0=G.hp;_hu(g);if(N&&G.hp<h0)N.hs=0.09}}
