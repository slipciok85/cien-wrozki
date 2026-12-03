// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Under Ashvale: the sewers of the Sumpways and the bandit caves beyond the walls
function underPlan(){const cave=N.under==='cave',U=N.up={lamps:[],rooms:[],pools:[],g:new Uint8Array(GW*GH).fill(1)};N.buildings=[];N.fountain=null;
 const R0=R;if(N.mis)R=seeded(hashStr('mission-'+N.mis));
 const g=U.g,carve=(x,y,w,h)=>{for(let j=Math.max(1,y);j<Math.min(GH-1,y+h);j++)for(let i=Math.max(1,x);i<Math.min(GW-1,x+w);i++)g[j*GW+i]=0};
 const leaves=[],split=(r,d)=>{const cv=r.w>=17,chh=r.h>=13;if(d>4||(!cv&&!chh)||(d>1&&R()<0.12)){leaves.push(r);return}
  if(cv&&(!chh||r.w/GW>r.h/GH)){const a=ri(8,r.w-8);split({x:r.x,y:r.y,w:a,h:r.h},d+1);split({x:r.x+a,y:r.y,w:r.w-a,h:r.h},d+1)}else{const a=ri(6,r.h-6);split({x:r.x,y:r.y,w:r.w,h:a},d+1);split({x:r.x,y:r.y+a,w:r.w,h:r.h-a},d+1)}};
 split({x:1,y:1,w:GW-2,h:GH-2},0);
 for(const l of leaves){const w=ri(Math.min(5,l.w-2),l.w-2),h=ri(Math.min(4,l.h-2),l.h-2),x=l.x+ri(1,Math.max(1,l.w-w-1)),y=l.y+ri(1,Math.max(1,l.h-h-1)),rm={x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)};U.rooms.push(rm);carve(x,y,w,h);
  if(cave)for(let k=0;k<3;k++)carve(x+ri(-1,w-2),y+ri(-1,h-2),ri(2,3),ri(2,3))}
 // every room joins its nearest neighbour, then the next one along, so there is always a second way round
 const link=(a,b)=>{const wd=cave?2:2;if(R()<0.5){carve(Math.min(a.cx,b.cx),a.cy,Math.abs(a.cx-b.cx)+wd,wd);carve(b.cx,Math.min(a.cy,b.cy),wd,Math.abs(a.cy-b.cy)+wd)}else{carve(a.cx,Math.min(a.cy,b.cy),wd,Math.abs(a.cy-b.cy)+wd);carve(Math.min(a.cx,b.cx),b.cy,Math.abs(a.cx-b.cx)+wd,wd)}};
 const rs=U.rooms.slice().sort((a,b)=>a.cx-b.cx);for(let i=1;i<rs.length;i++)link(rs[i-1],rs[i]);const ry=U.rooms.slice().sort((a,b)=>a.cy-b.cy);for(let i=2;i<ry.length;i+=2)link(ry[i-2],ry[i]);
 const hx=Math.floor(N.hide.x/CELL),hy=Math.floor(N.hide.y/CELL),hr={cx:hx+1,cy:hy+1};carve(hx-1,hy-1,5,5);link(hr,U.rooms.slice().sort((a,b)=>Math.hypot(a.cx-hr.cx,a.cy-hr.cy)-Math.hypot(b.cx-hr.cx,b.cy-hr.cy))[0]);
 // rock becomes as few rectangles as possible
 const used=new Uint8Array(GW*GH);for(let j=1;j<GH-1;j++)for(let i=1;i<GW-1;i++){if(!g[j*GW+i]||used[j*GW+i])continue;let w=0;while(i+w<GW-1&&g[j*GW+i+w]&&!used[j*GW+i+w]&&w<12)w++;let h=1;outer:while(j+h<GH-1&&h<8){for(let k=0;k<w;k++)if(!g[(j+h)*GW+i+k]||used[(j+h)*GW+i+k])break outer;h++}
  for(let b=0;b<h;b++)for(let a=0;a<w;a++)used[(j+b)*GW+i+a]=1;const x0=i===1?BW:i*CELL,y0=j===1?BW:j*CELL,x1=i+w>=GW-1?W-BW:(i+w)*CELL,y1=j+h>=GH-1?H-BW:(j+h)*CELL;N.obs.push({x:x0,y:y0,w:x1-x0,h:y1-y0,k:'w',mass:1,noRock:1,hs:ri(0,999)})}
 for(const r of U.rooms){const big=r.w>=6&&r.h>=5;
  if(!cave&&big&&R()<0.6){const o={x:(r.cx-1)*CELL+6,y:(r.cy-1)*CELL+6,w:2*CELL-12,h:2*CELL-12,k:'w',water:1,nolos:1,noRock:1};N.obs.push(o);U.pools.push(o);U.lamps.push({x:r.x*CELL+18,y:r.y*CELL+40})}
  else if(cave&&R()<0.75)U.lamps.push({x:r.cx*CELL+rnd(-10,10),y:r.cy*CELL+rnd(-6,10),brazier:1});else if(R()<0.6)U.lamps.push({x:r.x*CELL+18,y:r.y*CELL+40})}
 furnish(U);R=R0;N.weather='clear'}
const UST={manor:{top:'#5a2c30',face:['#7a5630','#3c2814'],fl:'parquet'},cult:{top:'#2c2434',face:['#4a3c58','#1c1626'],fl:'slab',tint:[58,40,62]},ship:{top:'#4a3018',face:['#6c4a28','#2c1c10'],fl:'plank'},bank:{top:'#8c8c98',face:['#b4b4c0','#5c5c68'],fl:'checker'},obs:{top:'#3c4a68',face:['#5a6a8c','#28324a'],fl:'slab',tint:[52,62,92]}};
function paintMass(o){SEED=o.hs*13+o.x;const cave=N.under==='cave',ow=o.w>>1,oh=o.h>>1,Hh=14,c=mkC(ow,oh+Hh),x=c.getContext('2d'),ST=UST[N.mis],A=cave?T4('#5a4a3c'):ST?T4(ST.top):T4('#4a4658');
 for(let y=0;y<oh;y++)for(let xx=0;xx<ow;xx++){let t;if(cave){const n=((xx*7+y*13+o.hs)%11)+((xx>>2)*5+(y>>2)*3+o.hs)%7;t=n<4?0:n<11?1:n<15?2:1;const e=Math.min(xx,y,ow-1-xx);if(e<2)t=Math.min(3,t+1)}else{const row=(y/5)|0,off=(row%2)*4;t=(y%5===4||(xx+off)%8===0)?0:((xx*3+row*5)%7===0?2:1)}px(x,A[t],xx,y)}
 px(x,A[3],0,0,ow,1);
 if(cave){for(let xx=0;xx<ow;xx++){const hgt=Hh-((xx*5+o.hs)%4);for(let y=0;y<hgt;y++){const t=y<2?2:(xx*3+y*7+o.hs)%9<2?2:y>hgt-3?0:1;px(x,shadeHex(A[t],-0.18),xx,oh+y)}}for(let i=0;i<ow/14;i++){const X=srnd()*(ow-3)|0;px(x,'#6ca048',X,oh-1,2+(srnd()*3|0),1)}}
 else if(ST){brickFace(x,0,oh,ow,Hh,ST.face[0],ST.face[1]);if(N.mis==='manor'){px(x,'#6a2c34',0,oh,ow,6);for(let i=2;i<ow;i+=6)px(x,'#8c3c44',i,oh+2,2,2);px(x,'#c8a030',0,oh+6,ow,1);for(let i=10;i<ow-8;i+=34){px(x,'#000000',i-1,oh+1,9,9);px(x,'#c8a030',i,oh+2,7,7);px(x,['#2c5a7a','#5a7a2c','#7a2c5a'][(i+o.hs)%3],i+1,oh+3,5,5)}}else if(N.mis==='bank'){px(x,'#f8d878',0,oh,ow,1);px(x,'#c8a030',0,oh+Hh-3,ow,1)}else if(N.mis==='cult'){for(let i=6;i<ow-4;i+=22){px(x,'#a81c10',i,oh+3,1,8);px(x,'#a81c10',i-2,oh+5,5,1);px(x,'#f83800',i,oh+5,1,1)}}else if(N.mis==='ship'){for(let i=8;i<ow-6;i+=30){px(x,'#000000',i-1,oh+3,8,8);px(x,'#8c8c98',i,oh+4,6,6);px(x,'#16305a',i+1,oh+5,4,4)}}}
 else{brickFace(x,0,oh,ow,Hh,'#5c5870','#2c2a3c');for(let i=0;i<ow/12;i++){const X=srnd()*(ow-2)|0,L=3+(srnd()*8|0);px(x,'#2a4a3a',X,oh+Hh-L,1,L);px(x,'#3c6a4a',X,oh+Hh-L,1,2)}px(x,'#1c1a28',0,oh+Hh-2,ow,2)}
 if(cave){for(let X=0;X<ow;X+=2){const d=(X*7+o.hs)%5;if(d<3)x.clearRect(X,oh+Hh-d,2,d)}for(let y=2;y<oh+Hh;y+=3){if((y*5+o.hs)%4===0)x.clearRect(0,y,1,2);if((y*3+o.hs)%4===0)x.clearRect(ow-1,y,1,2)}
  const U=N.up;U.cry=U.cry||[];if(ow>30&&srnd()<0.45){const X=4+(srnd()*(ow-12)|0),cc=pick2(['#58d8f8','#c878e8','#78f8b8']);for(let i=0;i<4;i++){const h=3+(srnd()*6|0);px(x,'#000000',X+i*2-1,oh+Hh-2-h-1,3,h+1);px(x,cc,X+i*2,oh+Hh-2-h,1,h);px(x,'#fcfcfc',X+i*2,oh+Hh-2-h,1,1)}U.cry.push({x:o.x+(X+3)*2,y:o.y+o.h-10,ph:srnd()*6})}
  for(let i=0;i<ow*oh/260;i++){const X=2+(srnd()*(ow-4)|0),Y=2+(srnd()*(oh-4)|0);U.cry.push({x:o.x+X*2,y:o.y-Hh*2+Y*2,ph:srnd()*6,w:1,c:srnd()<0.7?'#78f8b8':'#58d8f8'})}}
 return{c,dx:o.x,dy:o.y-Hh*2}}
function underFloor(d,FW,FH,fbm,nz,nz2){const cave=N.under==='cave',U=N.up,CL=CELL/2,ST=UST[N.mis];
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=(y*FW+x)*4,t=fbm(x,y);let col,k=0.88+t*0.26;
  if(cave){const n=nz(x/22,y/22);col=n>0.6?[78,62,46]:n>0.42?[92,74,54]:[104,86,62];if(nz2(x/2,y/2)>0.78){col=[124,112,96];k=1}else if(nz2(x/3+7,y/3)>0.8)k*=0.8}
  else if(ST&&ST.fl==='plank'){const row=(y/6)|0,sx=(x+(row%2)*17)%34;col=[[150,118,78],[136,106,70],[162,128,86]][(row*5+((x+(row%2)*17)/34|0)*3)%3];if(y%6===5||sx===0)col=[70,50,30];else if(y%6===0)k+=0.08}
  else if(ST&&ST.fl==='parquet'){const bx=(x/8)|0,by=(y/8)|0,hz=(bx+by)%2,q=hz?y%8:x%8;col=[[146,104,62],[132,92,54],[158,114,70]][(bx*3+by*5)%3];if(q%4===3)col=[92,62,36];if(x%8===0||y%8===0)col=[78,52,30];
   for(const r of U.rooms){if(r.w<5||r.h<4)continue;const rx=(r.x+1)*CL,ry=(r.y+1)*CL,rw=(r.w-2)*CL,rh=(r.h-2)*CL;if(x>=rx&&x<rx+rw&&y>=ry&&y<ry+rh){const e=Math.min(x-rx,y-ry,rx+rw-1-x,ry+rh-1-y);col=e<1?[200,160,48]:e<3?[110,28,36]:e===3?[200,160,48]:((x+y)%6===0||(x-y+600)%6===0)?[150,44,52]:[128,34,42];k=0.95+t*0.1}}}
  else if(ST&&ST.fl==='checker'){const q=((x/10|0)+(y/10|0))%2;col=q?[196,196,204]:[52,52,64];if(x%10===0||y%10===0)col=[30,30,40];else if(q&&(x*7+y*3)%13===0)col=[170,170,182]}
  else{const row=(y/8)|0,off=(row%2)*6,jt=y%8===0||(x+off)%12===0;col=jt?[26,28,36]:[[70,74,84],[62,66,78],[78,80,90]][(((x+off)/12|0)*5+row*3)%3];if(!jt&&y%8===1)k+=0.08;if(ST&&ST.tint){if(!jt)col=[ST.tint[0]+(((x+off)/12|0)*5+row*3)%3*8,ST.tint[1]+(((x+off)/12|0)*3+row)%3*6,ST.tint[2]+((x+off)/12|0)%2*8];if(N.mis==='cult'&&(x*13+y*7)%211===0){col=[200,40,24];k=1}if(N.mis==='obs'&&(x*11+y*17)%173===0){col=[248,216,120];k=1}}else if(nz(x/26,y/26)>0.62){col=[40,58,60];k=0.85+t*0.3}}
  d[i]=col[0]*k;d[i+1]=col[1]*k;d[i+2]=col[2]*k;d[i+3]=255}}
