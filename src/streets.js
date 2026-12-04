// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= City streets: districts inside the walls are built from blocks of houses, lanes, alleys and a square
const CITYD={slums:1,gilded:1,docks:1,market:1,univ:1,garrison:1};
const SPECB={market:['tavern','church','smithy'],gilded:['hall','church','tavern'],slums:['tavern','smithy'],docks:['warehouse','warehouse','tavern'],univ:['hall','church','tower','hall','tavern'],garrison:['barracks','barracks','tower','tower','smithy']};
const KIND={church:{roof:['#4a5a78','slate'],wall:'stone',tall:1,win:'arch',tower:1,door2:1,stain:1,lit:0.8},tavern:{wall:'timber',tall:1,lit:0.9,door2:1,tav:1},barracks:{wall:'stone',flat:1,win:'slit',ban:1,door2:1,lit:0.3},hall:{roof:['#3c7a68','slate'],wall:'stone',tall:1,cols:1,win:'arch',lit:0.75,door2:1,ban:1},warehouse:{roof:['#6a4c2c','wood'],wall:'wood',door2:1,win:'none'},smithy:{roof:['#5a5a66','slate'],wall:'brick',forge:1}};
function nightLook(w){let ti=w<=4?0:w<=8?1:w<=12?2:endlessTheme(w),city=null;const d=planD();
 let under=null,mis=null;if(d&&d.startsWith('m_')){ti=1;under='in';mis=d.slice(2)}else if(d==='caves'){ti=0;under='cave'}else if(d==='sewer'){ti=1;under='sewer'}else if(d&&CITYD[d]){ti=1;city=d}else if(d==='wood'||d==='graves')ti=0;else if(d==='hill')ti=2;return{ti,city,under,mis}}
const HST={
 slums:{roof:[['#b0923e','thatch'],['#7a5a30','wood'],['#a08436','thatch'],['#6c4a2a','wood']],wall:['timber','wood','plaster'],lit:0.22},
 gilded:{roof:[['#a8402a','tile'],['#4a5a78','slate'],['#3c7a68','slate'],['#b85030','tile']],wall:['stone','brick','timber'],lit:0.6},
 docks:{roof:[['#7a5a30','wood'],['#a8482a','tile'],['#4a5a70','slate'],['#6a4c2c','wood']],wall:['wood','brick','wood','timber'],lit:0.35},
 market:{roof:[['#b84a2a','tile'],['#c8742a','tile'],['#8c3a24','tile'],['#5a6478','slate']],wall:['plaster','timber','brick'],lit:0.45},
 univ:{roof:[['#3c7a68','slate'],['#4a5a78','slate'],['#a8402a','tile'],['#5a6a88','slate']],wall:['stone','brick','plaster','timber'],lit:0.6},
 garrison:{roof:[['#5a5a66','slate'],['#6c4a2a','wood'],['#8c3a24','tile'],['#4c5464','slate']],wall:['stone','stone','wood','brick'],lit:0.3}};
// ---------- the plan: a ring road, two cross streets and a main street cut the district into blocks
function streetPlan(){
 const S=N.sp={houses:[],lamps:[],lines:[],grates:[],birds:[],zone:new Uint8Array(GW*GH),plaza:null,vst:[],hst:[],st:N.city};N.buildings=[];N.fountain=null;
 const blocks=[],alleys=[];S.segs=[];S.water=[];S.kind=N.city==='slums'?pick(['warren','warren','canal']):N.city==='docks'?pick(['canal','canal','bsp']):pick(['bsp','bsp','canal','boul','warren']);
 const cut=(r,d,sw0)=>{const mustV=r.w>10,mustH=r.h>8;if(!mustV&&!mustH){blocks.push(r);return}
  const vert=mustV&&mustH?r.w/10>r.h/8:mustV,sw=sw0||(d===0?3:S.kind==='warren'?(R()<0.7?2:3):(R()<0.35?2:3));
  if(vert){let a,k=0;do{a=ri(5,r.w-sw-5)}while((a===11||r.w-sw-a===11)&&k++<30);S.segs.push({v:1,p:(r.x+a+sw/2)*CELL,a:r.y*CELL,b:(r.y+r.h)*CELL,sw});if(sw<3)alleys.push([r.x+a,r.y,sw,r.h]);cut({x:r.x,y:r.y,w:a,h:r.h},d+1);cut({x:r.x+a+sw,y:r.y,w:r.w-a-sw,h:r.h},d+1)}
  else{let a,k=0;do{a=ri(4,r.h-sw-4)}while((a===9||r.h-sw-a===9)&&k++<30);S.segs.push({v:0,p:(r.y+a+sw/2)*CELL,a:r.x*CELL,b:(r.x+r.w)*CELL,sw});if(sw<3)alleys.push([r.x,r.y+a,r.w,sw]);cut({x:r.x,y:r.y,w:r.w,h:a},d+1);cut({x:r.x,y:r.y+a+sw,w:r.w,h:r.h-a-sw},d+1)}};
 if(S.kind==='canal'){const cy=ri(10,12);S.canal=cy;cut({x:4,y:4,w:32,h:cy-6},1);cut({x:4,y:cy+4,w:32,h:17-cy},1);
  const br=[ri(5,8),ri(17,20),ri(29,32)];S.bridges=br.map(b=>({x:b*CELL,y:cy*CELL,w:2*CELL,h:2*CELL}));let x0=BW;for(const b of br.concat([99])){const x1=b===99?W-BW:b*CELL;if(x1-x0>8){const o={x:x0,y:cy*CELL+4,w:x1-x0,h:2*CELL-8,k:'w',water:1,nolos:1,noRock:1};N.obs.push(o);S.water.push(o)}x0=(b+2)*CELL}}
 else if(S.kind==='boul'){const a=ri(6,7);S.boul=(4+a+2)*CELL;S.segs.push({v:0,p:S.boul,a:4*CELL,b:36*CELL,sw:4});cut({x:4,y:4,w:32,h:a},1);cut({x:4,y:8+a,w:32,h:13-a},1)}
 else cut({x:4,y:4,w:32,h:17},0);
 S.vst=[];S.hst=[];
 const pb=blocks.filter(b=>b.w>=6&&b.h>=5).sort((p,q)=>Math.hypot(p.x+p.w/2-20,p.y+p.h/2-12.5)-Math.hypot(q.x+q.w/2-20,q.y+q.h/2-12.5))[0]||blocks.slice().sort((p,q)=>q.w*q.h-p.w*p.h)[0];pb.plaza=1;S.plaza={x:pb.x*CELL,y:pb.y*CELL,w:pb.w*CELL,h:pb.h*CELL};
 const zf=(x,y,w,h,v)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)S.zone[j*GW+i]=v};
 const lots=[];
 for(const B of blocks){zf(B.x,B.y,B.w,B.h,B.plaza?2:1);if(B.plaza)continue;
  let xs=[[B.x,B.w]];const hsp=B.h>=7&&R()<0.5;if(!hsp&&B.w>=8){const l1=ri(3,B.w-5);xs=[[B.x,l1],[B.x+l1+2,B.w-2-l1]];
   for(let k=0,n=ri(1,2);k<n;k++)S.lines.push({x1:(B.x+l1)*CELL-2,x2:(B.x+l1+2)*CELL+2,y:(B.y+rnd(0.8,B.h-0.6))*CELL,ph:R()*6,n:ri(3,4),seed:ri(0,99)})}
  for(const[lx,lw]of xs){let ys=[[B.y,B.h]];if(hsp)ys=R()<0.5?[[B.y,3],[B.y+5,B.h-5]]:[[B.y,B.h-5],[B.y+B.h-3,3]];else if(B.h>=8&&R()<0.6)ys=[[B.y,3],[B.y+5,B.h-5]];
   for(const[ly,lh]of ys)lots.push({x:lx,y:ly,w:lw,h:lh,B,top:ly===B.y})}}
 for(const a of alleys)zf(a[0],a[1],a[2],a[3],1);if(S.canal){zf(1,S.canal,38,2,5);for(const b of S.bridges)zf(b.x/CELL,S.canal,2,2,4)}
 const house=(x,y,w,h,top,kind,hs)=>{if(w<2||h<2)return null;const o={x:x*CELL,y:y*CELL,w:w*CELL,h:h*CELL,k:'h',house:1,noRock:1,tall:top&&R()<0.6,hs:hs==null?ri(0,9999):hs,kind:kind||null};if(kind==='tower'){o.x+=6;o.y+=6;o.w-=12;o.h-=12}N.obs.push(o);S.houses.push(o);zf(x,y,w,h,3);return o};
 // two or three houses can be entered; the rest of their lot becomes a neighbour or a yard
 const want=N.city==='gilded'||N.city==='univ'?3:2,used=new Set();let id=0;
 for(const L of lots.slice().sort(()=>R()-.5)){if(id>=want)break;if(L.w<4||L.h<3||used.has(L.B))continue;used.add(L.B);L.used=1;
  const cw=Math.min(L.w,ri(4,6)),chh=Math.min(L.h,ri(3,4)),right=R()<0.5,bx=right?L.x+L.w-cw:L.x,by=L.y+L.h-chh;
  const side=R()<0.6?'s':right?'e':'w';streetBuilding(bx*CELL,by*CELL,cw,chh,side,id++);zf(bx,by,cw,chh,3);
  if(L.w-cw>=2)house(right?L.x:L.x+cw,L.y,L.w-cw,L.h,L.top);if(L.h-chh>=2)house(bx,L.y,cw,L.h-chh,L.top)}
 // churches, taverns, halls, barracks, warehouses and towers take the biggest free lots; the rest are town houses, some L-shaped
 const need={church:[3,3],hall:[4,2],barracks:[4,2],tavern:[3,2],warehouse:[3,2],smithy:[3,2],tower:[4,2]},freeL=lots.filter(L=>!L.used).sort((a,b)=>b.w*b.h-a.w*a.h+R()-0.5);
 for(const kd of SPECB[N.city]||[]){const L=freeL.find(L=>!L.used&&L.w>=need[kd][0]&&L.h>=need[kd][1]);if(!L)continue;L.used=1;
  if(kd==='tower'){const right=R()<0.5;house(right?L.x+L.w-2:L.x,L.y+L.h-2,2,2,0,'tower');house(right?L.x:L.x+2,L.y,L.w-2,L.h,L.top);if(L.h-2>=2)house(right?L.x+L.w-2:L.x,L.y,2,L.h-2,L.top)}
  else{const mw=kd==='smithy'?4:kd==='tavern'||kd==='church'?6:9,w=Math.min(L.w,mw),right=R()<0.5;house(right?L.x+L.w-w:L.x,L.y,w,L.h,L.top,kd);if(L.w-w>=2)house(right?L.x:L.x+w,L.y,L.w-w,L.h,L.top)}}
 for(const L of lots){if(L.used)continue;
  if(L.w>=5&&L.h>=4&&R()<0.4){const ht=ri(2,L.h-2),wt=ri(2,L.w-2),hs=ri(0,9999),right=R()<0.5;house(L.x,L.y+ht,L.w,L.h-ht,0,null,hs);house(right?L.x+L.w-wt:L.x,L.y,wt,ht,L.top,null,hs)}
  else{let X=L.x,rem=L.w;while(rem>=6&&R()<0.8){const w1=ri(3,Math.min(5,rem-3));house(X,L.y,w1,L.h,L.top);X+=w1;rem-=w1}house(X,L.y,rem,L.h,L.top)}}
 // the square: a fountain or a well, and market stalls around it
 const P0=S.plaza,pcx=(P0.x+P0.w/2)&~1,pcy=(P0.y+P0.h/2)&~1;
 if(N.city==='garrison'){for(const[ox,oy]of[[-1,-0.5],[0,0.6],[1,-0.4],[0.1,-1]].slice(0,ri(3,4)))N.obs.push({x:(pcx+ox*Math.min(100,P0.w/2-60)-14)&~1,y:(pcy+oy*Math.min(80,P0.h/2-56)-14)&~1,w:28,h:28,k:'c',dummy:1,noRock:1})}
 else if(N.city==='slums'||N.city==='docks')N.obs.push({x:pcx-22,y:pcy-22,w:44,h:44,k:'c',well:1,noRock:1});
 else{const o={x:pcx-40,y:pcy-40,w:80,h:80,k:'c',fountain:1,noRock:1};N.obs.push(o);N.fountain=o}
 if(N.city==='univ'){for(const ox of[-1,1])N.obs.push({x:(pcx+ox*Math.min(104,P0.w/2-56)-18)&~1,y:(pcy-18)&~1,w:36,h:36,k:'c',statue:1,noRock:1})}
 else if(N.city!=='garrison'){let si=0;for(const[ox,oy]of[[-1,-1],[1,-1],[-1,1],[1,1]].sort(()=>R()-.5).slice(0,ri(2,3))){const o={x:(pcx+ox*Math.min(112,P0.w/2-70)-32)&~1,y:(pcy+oy*Math.min(86,P0.h/2-56)-18)&~1,w:64,h:36,k:'c',stall:1+si++,noRock:1};N.obs.push(o)}}
 // street furniture hugs the house fronts so the middle of the street stays clear
 const zoneAt=(x,y)=>S.zone[Math.floor(y/CELL)*GW+Math.floor(x/CELL)];
 const fits=(o,self)=>!(o.x<BW+8||o.y<BW+30||o.x+o.w>W-BW-8||o.y+o.h>H-BW-8)&&zoneAt(o.x+o.w/2,o.y+o.h/2)===0&&!rectOv(o,N.hide,80)&&!N.obs.some(q=>q!==self&&rectOv(o,q,self&&q.house?4:44))&&!N.buildings.some(B=>rectOv(o,B,56));
 let tries=0,n=0;const wantC=ri(8,11);
 while(n<wantC&&tries++<500){const h=pick(S.houses),cart=n<2,w=cart?56:(ri(34,42)&~1)*(R()<0.3?2:1),hh=cart?34:ri(34,42)&~1,sd=ri(0,1);
  const o=sd===0?{x:h.x-w-4,y:h.y+rnd(0,Math.max(1,h.h-hh))}:sd===1?{x:h.x+h.w+4,y:h.y+rnd(0,Math.max(1,h.h-hh))}:{x:h.x+rnd(0,Math.max(1,h.w-w)),y:h.y+h.h+6};
  o.x&=~1;o.y&=~1;o.w=w;o.h=hh;o.k='c';o.noRock=1;if(cart)o.cart=1;if(!fits(o,h))continue;N.obs.push(o);n++}
 cityTrees(S);
 // lamp posts: at house corners, around the square and where streets meet
 for(const h of S.houses){S.lamps.push({x:h.x+10,y:h.y+h.h+12},{x:h.x+h.w-10,y:h.y+h.h+12},{x:h.x-12,y:h.y+h.h*0.5},{x:h.x+h.w+12,y:h.y+h.h*0.5})}
 for(const[ox,oy]of[[0,0],[1,0],[0,1],[1,1]])S.lamps.push({x:P0.x+14+ox*(P0.w-28),y:P0.y+18+oy*(P0.h-30)});
 if(S.boul)for(let x=260;x<W-200;x+=230)S.lamps.push({x,y:S.boul});for(const b of S.bridges||[]){S.lamps.push({x:b.x-12,y:b.y-10},{x:b.x+b.w+12,y:b.y+b.h+22})}
 for(let i=0;i<8;i++){const h=pick(S.houses);if(h.kind!=='tower')S.birds.push({h,x:h.x+rnd(10,h.w-10),dy:rnd(4,h.h*0.4),ph:R()*9,fly:0})}
 for(const p of S.lamps){p.x=Math.round(p.x);p.y=Math.round(p.y);p.lamp=1}
 S.lamps=S.lamps.filter(p=>!ptBlocked(p.x,p.y,7)&&!N.buildings.some(B=>rectOv({x:p.x,y:p.y,w:1,h:1},B,30)));
}
function streetBuilding(x,y,cw,chh,side,id){const w=cw*CELL,h=chh*CELL,T=16,B={x,y,w,h,side,roofA:1,ti:1,id};
 const dpos=side==='s'||side==='n'?x+Math.max(0,Math.floor(cw/2-1))*CELL:y+Math.max(0,Math.floor(chh/2-1))*CELL;B.door=dpos;
 const add=o=>{o.bwall=1;o.noRock=1;N.obs.push(o)};
 const hseg=(yy,gap)=>{if(gap){add({x,y:yy,w:dpos-x,h:T,k:'w'});add({x:dpos+2*CELL,y:yy,w:x+w-(dpos+2*CELL),h:T,k:'w'})}else add({x,y:yy,w,h:T,k:'w'})};
 const vseg=(xx,gap)=>{if(gap){add({x:xx,y,w:T,h:dpos-y,k:'w'});add({x:xx,y:dpos+2*CELL,w:T,h:y+h-(dpos+2*CELL),k:'w'})}else add({x:xx,y,w:T,h,k:'w'})};
 hseg(y,side==='n');hseg(y+h-T,side==='s');vseg(x,side==='w');vseg(x+w-T,side==='e');N.buildings.push(B)}
// hedges and ivy grow against the houses, never in the middle of the road
function cityBush(){const h=pick(N.sp.houses),r=rnd(26,34)|0,sd=ri(0,3),g=r+13;
 if(sd===0)return{x:(h.x-g)|0,y:(h.y+rnd(r,Math.max(r+1,h.h-r)))|0,r};if(sd===1)return{x:(h.x+h.w+g)|0,y:(h.y+rnd(r,Math.max(r+1,h.h-r)))|0,r};
 if(sd===2)return{x:(h.x+rnd(r,Math.max(r+1,h.w-r)))|0,y:(h.y+h.h+g)|0,r};const P0=N.sp.plaza;return{x:(P0.x+rnd(40,P0.w-40))|0,y:(P0.y+rnd(40,P0.h-40))|0,r}}
// ---------- a town house: tiled, slated or thatched roof seen from above, and a front with windows, a door and sometimes a shop
function paintHouse(o){
 if(o.kind==='tower')return paintTower(o);
 SEED=o.hs*31+7;const S=HST[N.city]||HST.market,K=KIND[o.kind]||{},r0=pick2(S.roof),w0=pick2(S.wall),rf=K.roof||r0,wk=K.wall||w0,tall=K.tall?1:o.kind?0:o.tall,litP=K.lit==null?S.lit:K.lit;
 const ow=o.w>>1,oh=o.h>>1,Hh=tall?36:26,ex=K.tower?40:0,c=mkC(ow,oh+Hh+ex),x=c.getContext('2d'),fy=oh,day=!!pmod('day');x.translate(0,ex);
 const R4=T4(rf[0]),kind=rf[1],hor=ow>=oh*0.85,mid=hor?Math.round(oh*0.46):Math.round(ow/2);o.lit=[];o.ban=[];
 const wx=sx=>o.x+sx*2,wy=sy=>o.y-Hh*2+sy*2,WC={brick:'#9a4a34',stone:'#8c8c98',wood:'#6c4a28'}[wk]||(N.city==='slums'?'#b8ac90':'#dcd0b0');
 if(K.flat){ // a flat roof behind a crenellated parapet
  for(let y=0;y<oh;y++)for(let xx=0;xx<ow;xx++){const e=Math.min(xx,y,ow-1-xx,oh-1-y);let col;if(e<3){const al=(y<3||y>=oh-3)?xx:y;col=e===2?'#3c3c48':(al%6<3?'#a4a4b0':'#5c5c68')}else col=(xx%7===0||y%6===0)?'#54545e':((xx*5+y*3)%11===0?'#7a7a86':'#6c6c78');px(x,col,xx,y)}
  const tx=Math.round(ow*0.3),ty=Math.round(oh*0.4);px(x,'#000000',tx-1,ty-1,9,8);px(x,'#6c4a28',tx,ty,7,6);px(x,'#8c6a3c',tx,ty,7,1);px(x,'#3c3c48',tx+3,ty+2,1,2);o.flag={x:wx(Math.round(ow*0.7)),y:wy(Math.round(oh*0.35))}}
 else{
 for(let y=0;y<oh;y++)for(let xx=0;xx<ow;xx++){let t;
  if(hor){const top=y<mid;t=top?(y<2?3:2):((y-mid)/(oh-mid)<0.5?2:1);if(top&&y>mid-3)t=3}else{const lf=xx<mid;t=lf?(xx<2?3:2):1;if(lf&&xx>mid-3)t=3}
  if(kind==='tile'){const row=Math.floor(y/3),yr=y%3,col=(xx+(row%2)*2)%4;if(yr===2)t--;else if(col===0)t--;else if(yr===0&&col===2)t++}
  else if(kind==='slate'){const row=Math.floor(y/4),yr=y%4,col=(xx+(row%2)*3)%6;if(yr===3||col===0)t--;else if(yr===0&&col===1&&(row*7+xx)%3===0)t++}
  else if(kind==='wood'){const row=Math.floor(y/5),yr=y%5,col=(xx+(row%2))%3;if(yr===4)t--;else if(col===0)t--;if((xx*13+row*7)%11===0)t--}
  else{if((xx*7+y*13)%5===0)t--;if((xx*3+y*11)%7===0)t++;if(y%6===5&&(xx+y)%3)t--}
  if(xx<1||xx>=ow-1||y>=oh-1)t--;px(x,R4[Math.max(0,Math.min(3,t))],xx,y)}
 if(hor){px(x,R4[0],0,mid+1,ow,1);px(x,R4[3],0,mid-1,ow,1);px(x,shadeHex(rf[0],0.2),0,mid,ow,1);for(let i=3;i<ow;i+=6)px(x,R4[1],i,mid,1,1)}
 else{px(x,R4[0],mid+1,0,1,oh);px(x,R4[3],mid-1,0,1,oh);px(x,shadeHex(rf[0],0.2),mid,0,1,oh);for(let i=3;i<oh;i+=6)px(x,R4[1],mid,i,1,1)}
 if(N.city==='slums')for(let i=0,n=Math.round(ow*oh/500);i<n;i++){const X=2+srnd()*(ow-7)|0,Y=2+srnd()*(oh-6)|0;px(x,'#2c1c10',X,Y,3+(srnd()*2|0),2);px(x,'#4a3420',X,Y,2,1)}
 if(N.city!=='gilded'&&N.city!=='univ')for(let i=0,n=Math.round(ow/5);i<n;i++){const X=srnd()*ow|0;px(x,'#4a7a34',X,oh-2-(srnd()*3|0),1+(srnd()*2|0),1);if(srnd()<0.4)px(x,'#6ca048',X,oh-3,1,1)}
 if(hor&&kind!=='thatch'&&ow>=44&&oh-mid>=14&&!K.tower)for(let i=0,n=ow>=80?2:1;i<n;i++){const dx=Math.round(ow*(n===1?0.3:i?0.7:0.22)),dy=mid+Math.round((oh-mid)*0.3),lit=!day&&srnd()<litP;
  px(x,'#000000',dx-1,dy,10,9);for(let k=0;k<4;k++)px(x,R4[k<2?3:2],dx+3-k,dy+k,2+k*2,1);px(x,R4[1],dx,dy+4,8,4);px(x,'#2c1c10',dx+1,dy+4,6,4);px(x,lit?'#f8d878':'#1c2c4a',dx+2,dy+5,4,3);px(x,'#2c1c10',dx+4,dy+5,1,3);if(lit){px(x,'#fcf0b8',dx+2,dy+5,1,1);o.lit.push({x:wx(dx+4),y:wy(dy+6),ph:srnd()*9})}}
 // a gable end faces the street when the ridge runs away from us
 if(!hor&&ow>=24){const ah=Math.min(12,Math.max(6,ow>>2));for(let k=0;k<ah;k++){const hw=Math.round((k+1)/ah*(ow/2-1));px(x,WC,mid-hw,oh-ah+k,hw*2+1,1);px(x,'#4a2c14',mid-hw,oh-ah+k,1,1);px(x,'#4a2c14',mid+hw,oh-ah+k,1,1);px(x,R4[3],mid-hw-1,oh-ah+k,1,1);px(x,R4[0],mid+hw+1,oh-ah+k,1,1)}
  const lit=!day&&srnd()<litP;px(x,'#2c1c10',mid-2,oh-6,5,5);px(x,lit?'#f8d878':'#1c2c4a',mid-1,oh-5,3,3);px(x,'#2c1c10',mid,oh-5,1,3);if(lit)o.lit.push({x:wx(mid+0.5),y:wy(oh-4),ph:srnd()*9})}
 for(let q=0,nq=o.kind==='tavern'||o.kind==='smithy'?2:1;q<nq;q++)if(ow>=34){const cx=Math.round(ow*(q?0.4:srnd()<0.5?0.68:0.16)),cy=hor?mid-9:Math.round(oh*(q?0.55:0.25));px(x,'rgba(0,0,0,.35)',cx+2,cy+3,8,8);px(x,'#000000',cx-1,cy-1,9,10);px(x,'#7a4434',cx,cy,7,8);px(x,'#9a5a44',cx,cy,2,8);for(let k=2;k<8;k+=3)px(x,'#4a2418',cx,cy+k,7,1);px(x,'#9c9ca8',cx-1,cy-1,9,2);px(x,'#c8c8d0',cx-1,cy-1,9,1);px(x,'#1c1c1c',cx+1,cy,5,1);if(!q)o.chim={x:wx(cx+3),y:wy(cy)};else o.chim2={x:wx(cx+3),y:wy(cy)}}
 if((N.city==='gilded'||N.city==='univ')&&ow>=50&&srnd()<0.6&&!o.kind){const vx=Math.round(ow*0.45),vy=hor?mid-1:Math.round(oh*0.6);o.vane={x:wx(vx),y:wy(vy)}}}
 // ----- the front
 if(wk==='brick')brickFace(x,0,fy,ow,Hh,'#9a4a34','#5a2418');
 else if(wk==='stone'){brickFace(x,0,fy,ow,Hh,'#8c8c98','#4c4c5c');for(let i=0;i<ow*Hh/16;i++)px(x,srnd()<0.5?'#a4a4b0':'#74747e',srnd()*ow|0,fy+(srnd()*Hh|0),2,1);if(N.city==='gilded'||o.kind){for(let k=0;k<Hh;k+=4){px(x,'#b4b4c0',0,fy+k,3+((k>>2)&1),3);px(x,'#b4b4c0',ow-3-((k>>2)&1),fy+k,3+((k>>2)&1),3)}}}
 else if(wk==='wood'){px(x,'#6c4a28',0,fy,ow,Hh);for(let i=0;i<ow;i+=3){px(x,'#4a3018',i,fy,1,Hh);if(srnd()<0.5)px(x,'#84603a',i+1,fy+(srnd()*Hh|0),1,3)}}
 else{px(x,WC,0,fy,ow,Hh);for(let i=0;i<ow*Hh/9;i++)px(x,shadeHex(WC,srnd()<0.5?-0.1:0.12),srnd()*ow|0,fy+(srnd()*Hh|0),1+(srnd()*2|0),1);
  if(wk==='timber'){const tb='#4a2c14';px(x,tb,0,fy,ow,2);if(tall)px(x,tb,0,fy+16,ow,2);const bw=Math.max(9,Math.round(ow/Math.max(1,Math.round(ow/11))));for(let i=0;i<ow;i+=bw){px(x,tb,i,fy,1,Hh);if(srnd()<0.45&&i+bw<=ow)for(let k=0;k<Math.min(bw,tall?13:Hh-4);k++)px(x,tb,i+k,fy+2+k*0.9|0,1,1)}px(x,tb,ow-1,fy,1,Hh)}}
 px(x,'rgba(0,0,0,.4)',0,fy,ow,1);px(x,'rgba(0,0,0,.18)',0,fy+1,ow,1);
 px(x,wk==='wood'?'#3c2814':'#4c4c58',0,fy+Hh-2,ow,2);px(x,wk==='wood'?'#5a3c20':'#74747e',0,fy+Hh-2,ow,1);
 const win=(X,Y,lit,box)=>{X-=1;px(x,'#2c1c10',X-1,Y-1,9,11);px(x,lit?'#f8d878':'#1c2c4a',X,Y,7,9);if(lit){px(x,'#fcf0b8',X,Y,3,3);px(x,'#e0a040',X+4,Y+6,3,3);px(x,'#2c1c10',X+1,Y+5,2,4)}else{px(x,'#3c5078',X,Y,3,1);px(x,'#3c5078',X,Y+1,2,1);px(x,'#3c5078',X,Y+2,1,1)}px(x,'#2c1c10',X+3,Y,1,9);px(x,'#2c1c10',X,Y+4,7,1);px(x,'#b0a890',X-1,Y+9,9,1);px(x,'#d0c8b0',X-1,Y+9,4,1);
  if(srnd()<0.55){const sc=pick2(['#2c6a4a','#7a2c1c','#2c4a7a','#6a5a2c']);px(x,'#000000',X-3,Y-1,2,11);px(x,sc,X-3,Y,2,9);px(x,'#000000',X+8,Y-1,2,11);px(x,sc,X+8,Y,2,9);px(x,shadeHex(sc,0.3),X-3,Y,1,9);px(x,shadeHex(sc,-0.3),X-3,Y+4,2,1);px(x,shadeHex(sc,-0.3),X+8,Y+4,2,1)}
  if(box){px(x,'#5a3818',X-1,Y+9,9,2);for(let k=0;k<5;k++)px(x,pick2(['#f878f8','#f83800','#f8d878','#58d854']),X-1+k*2,Y+8,1,1);px(x,'#2c8a2c',X,Y+9,7,1)}
  if(lit)o.lit.push({x:wx(X+3.5),y:wy(Y+4),ph:srnd()*9})};
 const arch=(X,Y,h,lit)=>{X-=1;h=Math.round(h*1.5);px(x,'#2c2c38',X-1,Y-1,9,h+2);px(x,wk==='stone'?'#b4b4c0':'#2c1c10',X-1,Y+h,9,1);const SC=['#c83020','#2c6ab0','#f8d878','#3c9a5a','#a040b0'];
  for(let yy=0;yy<h;yy++)for(let xx=0;xx<7;xx++){if(yy===0&&(xx===0||xx===6))continue;if(yy===1&&(xx===0||xx===6))continue;let col=lit?(K.stain?SC[((xx>>1)+(yy/3|0)*2+o.hs)%5]:(yy<2?'#fcf0b8':'#f8d878')):(K.stain?['#2c2c58','#1c3c5c','#3c2c4c'][((xx>>1)+(yy/3|0))%3]:'#1c2c4a');px(x,col,X+xx,Y+yy)}
  px(x,'#2c2c38',X+3,Y+1,1,h-1);px(x,'#2c2c38',X,Y+(h>>1),7,1);if(lit)o.lit.push({x:wx(X+3.5),y:wy(Y+h/2),ph:srnd()*9,c:K.stain?['255,120,90','110,160,255','255,210,110'][o.lit.length%3]:null,r:K.stain?30:22})};
 const slit=(X,Y)=>{px(x,'#3c3c48',X+1,Y-1,3,12);px(x,'#0c0c14',X+2,Y,1,10);px(x,'#b4b4c0',X+1,Y+11,3,1)};
 const nb=Math.max(1,Math.floor((ow-4)/12)),bw=(ow-4)/nb,door=nb<3?(srnd()*nb|0):1+(srnd()*(nb-2)|0),side=door+1<nb?door+1:door-1;
 const shop=!o.kind&&nb>=3&&srnd()<(N.city==='market'?0.7:N.city==='slums'?0.2:N.city==='garrison'?0.15:0.45)?side:-1,forge=K.forge&&nb>=2?side:-1;
 if(K.cols)for(let i=0;i<=nb;i++){const X=Math.min(ow-3,Math.round(1+i*bw));px(x,'#c8c8d4',X,fy+1,2,Hh-3);px(x,'#e8e8f0',X,fy+1,1,Hh-3);px(x,'#e8e8f0',X-1,fy+1,4,1);px(x,'#a4a4b0',X-1,fy+Hh-3,4,1)}
 for(let i=0;i<nb;i++){const bx=Math.round(2+i*bw+(bw-5)/2),wt=K.win||'norm',gy=tall?fy+21:fy+7,isDoor=i===door;
  if(K.stain){if(!isDoor)arch(bx,fy+4,16,!day&&srnd()<litP);else{px(x,'#2c2c38',bx,fy+2,5,5);px(x,!day?'#f8d878':'#1c2c4a',bx+1,fy+3,3,3);px(x,'#2c2c38',bx+2,fy+3,1,3);px(x,'#2c2c38',bx+1,fy+4,3,1)}}
  else if(tall&&srnd()<0.9){if(wt==='arch')arch(bx,fy+2,7,!day&&srnd()<litP);else win(bx,fy+3,!day&&srnd()<litP,N.city==='gilded'&&srnd()<0.5)}
  if(isDoor){const dw=K.door2?13:9,d0=bx-(K.door2?4:2),dy=fy+Hh-22;px(x,'#000000',d0-2,dy-1,dw+4,22);px(x,'#000000',d0-1,dy-2,dw+2,1);px(x,wk==='stone'?'#b4b4c0':'#2c1c10',d0-1,dy,dw+2,20);px(x,'#6c4020',d0,dy+1,dw,19);px(x,'#8c5a30',d0,dy+1,1,19);px(x,'#4a2c14',d0+dw-1,dy+1,1,19);for(let k=3;k<dw-1;k+=3)px(x,'#5a3418',d0+k,dy+1,1,19);px(x,'#34343f',d0,dy+4,dw,1);px(x,'#34343f',d0,dy+15,dw,1);px(x,'#7c7c8c',d0,dy+4,2,1);px(x,'#7c7c8c',d0,dy+15,2,1);px(x,'#2c1c10',d0,dy+1,1,1);px(x,'#2c1c10',d0+dw-1,dy+1,1,1);if(K.door2){px(x,'#2c1c10',d0+(dw>>1),dy+1,1,19);px(x,'#f8d878',d0+(dw>>1)-1,dy+10,1,2);px(x,'#f8d878',d0+(dw>>1)+1,dy+10,1,2)}else{px(x,'#f8d878',d0+dw-3,dy+10,1,2);px(x,'#a87c20',d0+dw-3,dy+12,1,1)}px(x,'#8c8c98',d0-2,fy+Hh-2,dw+4,2);px(x,'#b0b0bc',d0-2,fy+Hh-2,dw+4,1);
   if((K.tav||srnd()<0.5)&&!day&&!K.door2){px(x,'#f8d878',d0+1,dy+2,3,2);o.lit.push({x:wx(d0+2.5),y:wy(dy+3),ph:srnd()*9})}
   if(K.tav){o.sign={x:wx(d0+dw+3),y:wy(fy+3),k:0,ph:srnd()*6};o.tav={x:wx(d0+dw/2),y:wy(dy)};if(!day)o.lit.push({x:wx(d0+dw/2),y:wy(dy+6),ph:srnd()*9,r:34})}
   if(K.ban){o.ban.push({x:wx(d0-5),y:wy(fy+1),ph:srnd()*6},{x:wx(d0+dw+2),y:wy(fy+1),ph:srnd()*6})}
   if(K.stain){px(x,'#f8d878',d0+(dw>>1),dy-4,1,3);px(x,'#f8d878',d0+(dw>>1)-1,dy-3,3,1)}}
  else if(K.stain||wt==='none'){if(wt==='none'&&i%2===0){px(x,'#3c2814',bx,gy+2,5,1);px(x,'#3c2814',bx+2,gy,1,5)}}
  else if(i===forge){px(x,'#000000',bx-3,gy-1,11,Hh-(gy-fy)-1);px(x,'#1c0c08',bx-2,gy,9,Hh-(gy-fy)-2);px(x,'#c84010',bx-1,fy+Hh-7,7,5);px(x,'#f86820',bx,fy+Hh-6,5,4);px(x,'#f8d878',bx+1,fy+Hh-5,3,2);px(x,'#34343e',bx+5,fy+Hh-5,3,2);px(x,'#5c5c68',bx+4,fy+Hh-6,5,1);o.forge={x:wx(bx+2),y:wy(fy+Hh-6)};o.sign={x:wx(bx+9),y:wy(fy+1),k:2,ph:srnd()*6}}
  else if(i===shop){const lit=!day&&srnd()<0.7,ac=pick2([['#c83020','#f0e8d8'],['#2c6a9a','#f0e8d8'],['#2c8a4a','#f0e8d8'],['#c89020','#7a2c1c']]);px(x,'#2c1c10',bx-3,gy,11,11);px(x,lit?'#f8d878':'#1c2c4a',bx-2,gy+1,9,9);if(lit)px(x,'#fcf0b8',bx-2,gy+1,3,3);px(x,'#2c1c10',bx+2,gy+1,1,9);px(x,'#5a3818',bx-2,gy+7,9,1);for(let k=0;k<3;k++){px(x,pick2(['#a81000','#c8a060','#58a838','#e8e0d0']),bx-1+k*3,gy+5,2,2);px(x,pick2(['#a81000','#c8a060','#58a838','#e8e0d0']),bx-1+k*3,gy+8,2,2)}
   px(x,'#000000',bx-5,gy-4,15,5);for(let k=0;k<13;k++){px(x,ac[(k>>1)&1],bx-4+k,gy-3,1,3);px(x,shadeHex(ac[(k>>1)&1],-0.3),bx-4+k,gy-1,1,1)}px(x,'rgba(0,0,0,.35)',bx-3,gy,11,1);
   if(lit)o.lit.push({x:wx(bx+2.5),y:wy(gy+3),ph:srnd()*9});o.sign={x:wx(bx+10),y:wy(tall?fy+4:fy+1),k:1+(srnd()*4|0),ph:srnd()*6}}
  else if(wt==='slit')slit(bx,gy);else if(wt==='arch')arch(bx,gy,7,!day&&srnd()<litP);else if(srnd()<0.9)win(bx,gy,!day&&srnd()<litP,N.city==='gilded'&&srnd()<0.4)}
 // a balcony on the richer fronts
 if(tall&&!o.kind&&(N.city==='gilded'||N.city==='univ')&&nb>=2&&srnd()<0.5){const b0=Math.round(2+(door===0?1:0)*bw),bwid=Math.round(bw*Math.min(2,nb-1));px(x,'#2c2c38',b0,fy+16,bwid,2);px(x,'#8c8c98',b0,fy+16,bwid,1);for(let k=b0;k<b0+bwid;k+=2)px(x,'#2c2c38',k,fy+11,1,5);px(x,'#5c5c68',b0,fy+11,bwid,1)}
 if(N.city!=='slums'&&N.city!=='garrison'&&srnd()<0.4){const sx=srnd()<0.5?0:ow-5;for(let i=0;i<Hh*2;i++)px(x,srnd()<0.6?'#2c6a24':'#4a9a34',sx+(srnd()*5|0),fy+Hh-2-(srnd()*srnd()*Hh|0),1+(srnd()*2|0),1)}
 // the bell tower of a chapel of Dawn
 if(K.tower){const tw=Math.max(14,Math.min(18,ow/3|0)),tx=srnd()<0.5?1:ow-tw-1,top=fy-26,cx=tx+(tw>>1);px(x,'#000000',tx-1,top-1,tw+2,fy+Hh-top);brickFace(x,tx,top,tw,fy+Hh-top-2,'#9494a0','#50505e');px(x,'#b4b4c0',tx,top,2,fy+Hh-top-2);px(x,'#6c6c78',tx+tw-3,top,3,fy+Hh-top-2);px(x,'#4c4c58',tx,fy+Hh-2,tw,2);
  px(x,'#c8c8d4',tx-1,top-1,tw+2,2);px(x,'#000000',cx-4,top+4,8,10);px(x,'#14141c',cx-3,top+5,6,9);px(x,'#000000',cx-3,top+5,1,1);px(x,'#000000',cx+2,top+5,1,1);px(x,'#c8a030',cx-1,top+8,3,3);px(x,'#f8d878',cx-1,top+8,1,2);px(x,'#c8a030',cx,top+11,1,1);
  px(x,'#000000',cx-3,top+18,6,7);px(x,'#1c2c4a',cx-2,top+19,4,5);px(x,'#2c2c38',cx,top+19,1,5);
  for(let k=0;k<14;k++){const hw=Math.round((14-k)/14*(tw/2+1));px(x,'#000000',cx-hw-1,top-2-k,hw*2+2,1);px(x,R4[2],cx-hw,top-2-k,hw*2,1);px(x,R4[3],cx-hw,top-2-k,Math.max(1,hw>>1),1);px(x,R4[0],cx+hw-Math.max(1,hw>>1),top-2-k,Math.max(1,hw>>1),1)}
  px(x,'#000000',cx-1,top-21,3,6);px(x,'#f8d878',cx,top-20,1,5);px(x,'#000000',cx-3,top-24,7,5);px(x,'#f8d878',cx-2,top-23,5,3);px(x,'#fcf8d0',cx-1,top-23,2,1);o.bell={x:wx(cx),y:wy(top+9)}}
 const oc=outline(c);return{c:oc,dx:o.x-2,dy:o.y-Hh*2-2-ex*2}}
// a round stone tower: battlements for the garrison, a copper cap for the observatory
function paintTower(o){SEED=o.hs*17+3;const ow=o.w>>1,r=ow/2,ry=Math.round(r*0.55),Hh=30,cone=N.city!=='garrison',ch=cone?26:6,c=mkC(ow+2,ch+ry*2+Hh+2),x=c.getContext('2d'),cx=(ow+2)/2,cy=ch+ry,St=T4('#8c8c98'),Cu=T4('#3c7a68');o.lit=[];o.ban=[];
 const wxp=sx=>o.x-2+sx*2,H2=c.height,wyp=sy=>o.y+o.h+4-(H2-sy)*2;
 for(let y=0;y<=Hh+ry;y++)for(let xx=-r;xx<=r;xx++){const yb=Math.sqrt(Math.max(0,1-(xx*xx)/(r*r)))*ry;if(y>Hh+yb)continue;if(y<-0&&0)continue;const l=xx/r,t=l<-0.55?3:l<0.1?2:l<0.6?1:0,row=(y/4)|0,jt=y%4===3||((xx+r+(row%2)*3)|0)%6===0;px(x,St[Math.max(0,t-(jt?1:0))],cx+xx,cy+y)}
 for(let y=-ry;y<=ry;y++)for(let xx=-r;xx<=r;xx++){const e=(xx*xx)/(r*r)+(y*y)/(ry*ry);if(e>1)continue;let col;if(cone)col=Cu[1];else col=e>0.72?(((Math.atan2(y,xx)+3.2)*5|0)%2?'#b4b4c0':'#5c5c68'):e>0.6?'#3c3c48':((xx+y)&3)===0?'#7a7a86':'#6c6c78';px(x,col,cx+xx,cy+y)}
 if(cone){for(let k=0;k<=ch+2;k++){const hw=Math.round((k/(ch+2))*r);for(let xx=-hw;xx<=hw;xx++){const l=xx/Math.max(1,hw);px(x,Cu[l<-0.4?3:l<0.2?2:l<0.7?1:0],cx+xx,cy-ch+k-2)}if(k%5===4)for(let xx=-hw;xx<=hw;xx+=1)if((xx+k)%3===0)px(x,Cu[0],cx+xx,cy-ch+k-2)}
  for(let xx=-r;xx<=r;xx++){const yb=Math.round(Math.sqrt(Math.max(0,1-(xx*xx)/(r*r)))*ry*0.5);px(x,Cu[0],cx+xx,cy+yb,1,2)}px(x,'#000000',cx-1,cy-ch-7,3,7);px(x,'#f8d878',cx,cy-ch-6,1,6);px(x,'#fcf8d0',cx-1,cy-ch-6,3,1)}
 else{px(x,'#000000',cx-1,cy-16,3,16);px(x,'#8c6a3c',cx,cy-15,1,15);o.flag={x:wxp(cx),y:wyp(cy-15)}}
 const lit=!pmod('day')&&srnd()<0.7;px(x,'#2c2c38',cx-3,cy+ry+6,5,9);px(x,lit?'#f8d878':'#0c0c14',cx-2,cy+ry+7,3,7);if(lit)o.lit.push({x:wxp(cx-0.5),y:wyp(cy+ry+10),ph:srnd()*9});px(x,'#2c2c38',cx+r*0.45|0,cy+ry+14,3,6);px(x,'#0c0c14',cx+(r*0.45|0)+1,cy+ry+15,1,4);
 px(x,'#000000',cx-5,cy+Hh+ry*0.45|0,9,ry);px(x,'#6c4020',cx-4,(cy+Hh+ry*0.45|0)+1,7,ry);px(x,'#4a2c14',cx-1,(cy+Hh+ry*0.45|0)+1,1,ry);
 const oc=outline(c);return{c:oc,dx:o.x-4,dy:o.y+o.h+2-oc.height*2}}
function paintStatue(o){const c=mkC(18,34),x=c.getContext('2d'),St=T4('#a8a8b4');px(x,St[1],1,24,16,10);px(x,St[2],1,24,16,2);px(x,St[3],1,24,3,10);px(x,St[0],1,32,16,2);px(x,St[1],3,21,12,3);px(x,St[3],3,21,12,1);
 px(x,St[2],6,8,6,13);px(x,St[3],6,8,2,13);px(x,St[1],10,8,2,13);px(x,St[2],7,3,4,5);px(x,St[3],7,3,2,2);px(x,St[2],4,10,2,7);px(x,St[2],12,9,2,3);px(x,St[2],13,5,1,5);px(x,'#f8d878',12,2,3,3);px(x,St[0],6,20,6,1);px(x,'#4a7a34',2,30,3,1);px(x,'#4a7a34',12,27,2,1);
 const oc=outline(c);return{c:oc,dx:o.x-2,dy:o.y+o.h-oc.height*2+2}}
function paintDummy(o){const c=mkC(14,26),x=c.getContext('2d');px(x,'#4a3018',6,8,2,16);px(x,'#6c4a28',6,8,1,16);px(x,'#4a3018',2,23,10,2);px(x,'#4a3018',1,11,12,2);px(x,'#c8a848',4,9,6,9);px(x,'#e8cc68',4,9,2,9);px(x,'#a08430',8,9,2,9);px(x,'#c8a848',5,3,4,5);px(x,'#e8cc68',5,3,2,2);px(x,'#a81000',6,12,2,2);px(x,'#7a5630',4,13,6,1);px(x,'#34343e',5,2,4,1);
 const oc=outline(c);return{c:oc,dx:o.x,dy:o.y+o.h-oc.height*2+2}}
function paintStall(o){SEED=o.x*3+o.y*7;const ow=o.w>>1,oh=o.h>>1,Hh=9,c=mkC(ow,oh+Hh),x=c.getContext('2d'),ac=[['#c83020','#f0e8d8'],['#2c6a9a','#f0e8d8'],['#2c8a4a','#f4e4a0'],['#8c3a9a','#f0e8d8']][o.stall%4];
 for(let xx=0;xx<ow;xx++){const st=(xx>>2)&1,col=ac[st];for(let y=0;y<oh;y++)px(x,y<2?shadeHex(col,0.25):y>oh-4?shadeHex(col,-0.25):col,xx,y)}
 for(let xx=0;xx<ow;xx+=4)px(x,'rgba(0,0,0,.25)',xx,0,1,oh);for(let xx=0;xx<ow;xx++)if(((xx>>1)&1))px(x,'#000000',xx,oh-1,1,1);
 px(x,'rgba(0,0,0,.45)',0,oh,ow,3);px(x,'#3c2410',1,oh,2,Hh);px(x,'#3c2410',ow-3,oh,2,Hh);px(x,'#6c4a28',0,oh+3,ow,Hh-3);px(x,'#8c6034',0,oh+3,ow,1);for(let i=0;i<ow;i+=5)px(x,'#4a3018',i,oh+4,1,Hh-4);
 const goods=[['#c82010','#e85030'],['#c8a060','#e8c888'],['#58a838','#8cd050'],['#a4b4c8','#d8e0e8']][o.stall%4];for(let i=3;i<ow-4;i+=4){px(x,'#000000',i-1,oh+1,4,3);px(x,goods[0],i,oh+1,3,2);px(x,goods[1],i,oh+1,1,1)}
 const oc=outline(c);return{c:oc,dx:o.x-2,dy:o.y-Hh*2-2}}
function paintCart(o){SEED=o.x*5+o.y*3;const ow=o.w>>1,oh=o.h>>1,Hh=8,c=mkC(ow+8,oh+Hh+2),x=c.getContext('2d'),hay=srnd()<0.6;
 px(x,'#3c2410',0,oh+1,8,2);px(x,'#6c4a28',0,oh+1,8,1);
 px(x,'#4a3018',8,0,ow,oh);px(x,'#7a5630',9,1,ow-2,oh-2);for(let i=9;i<ow+7;i+=4)px(x,'#5a3c20',i,1,1,oh-2);
 if(hay){for(let y=1;y<oh-1;y++)for(let xx=10;xx<ow+6;xx++){const e=((xx-8-ow/2)/(ow/2))**2+((y-oh/2)/(oh/2))**2;if(e<0.85)px(x,srnd()<0.3?'#f0d070':srnd()<0.5?'#b8962e':'#d8b848',xx,y)}}
 else for(let i=0;i<3;i++){const X=11+i*7,Y=2+(i%2)*3;px(x,'#000000',X-1,Y-1,8,8);px(x,'#b8a888',X,Y,6,6);px(x,'#d8c8a8',X,Y,2,2);px(x,'#8c7c60',X+2,Y,2,1)}
 px(x,'#5a3c20',8,oh,ow,Hh-3);px(x,'#8c6034',8,oh,ow,1);for(let i=10;i<ow+8;i+=5)px(x,'#3c2410',i,oh+1,1,Hh-4);
 for(const wxp of[12,ow+1]){for(let yy=-4;yy<=4;yy++)for(let xx=-4;xx<=4;xx++){const d=xx*xx+yy*yy;if(d<=18)px(x,d>9?'#2c1c10':d<3?'#8c8c98':(Math.abs(xx)===Math.abs(yy)||!xx||!yy)?'#6c4a28':'#4a3018',wxp+xx,oh+Hh-3+yy)}}
 const oc=outline(c);return{c:oc,dx:o.x-18,dy:o.y-Hh*2-2}}
function paintWell(o){const ow=o.w>>1,c=mkC(ow+2,ow+20),x=c.getContext('2d'),cx=(ow+2)/2,cy=ow/2+16,r=ow/2,St=T4('#9c9488');
 for(let y=-r;y<=r+5;y++)for(let xx=-r;xx<=r;xx++){const e=(xx*xx)/(r*r)+((y>0?Math.max(0,y-5):y)**2)/(r*r*0.7);if(e>1)continue;const e2=(xx*xx)/(r*r)+(y*y)/(r*r*0.7);const l=(-xx-y)/r;x.fillStyle=e2<0.5?'#0c1c34':e2<=1?St[l>0.4?3:l>-0.2?2:1]:St[(xx+y)%4===0?0:1];x.fillRect(cx+xx|0,cy+y|0,1,1)}
 px(x,'#18305a',cx-3,cy-2,4,1);px(x,'#2c1c10',cx-r,cy-18,2,19);px(x,'#2c1c10',cx+r-2,cy-18,2,19);px(x,'#6c4a28',cx-r,cy-18,1,19);
 for(let k=0;k<6;k++){px(x,'#000000',cx-r-3+k,cy-19-k,(r+3-k)*2,1);px(x,k<2?'#a8482a':'#8c3a24',cx-r-2+k,cy-19-k,(r+2-k)*2,1)}px(x,'#c85a3a',cx-r-2,cy-19,(r+2)*2,1);
 px(x,'#c8a060',cx,cy-13,1,9);px(x,'#000000',cx-2,cy-5,5,5);px(x,'#7a5630',cx-1,cy-4,3,3);px(x,'#9c9ca8',cx-1,cy-4,3,1);
 const oc=outline(c);return{c:oc,dx:o.x-2,dy:o.y-34}}
// ---------- the ground: cobbles or setts, pavements along the houses, gutters, cart ruts and a paved square
function streetFloor(d,FW,FH,fbm,nz,nz2){
 const S=N.sp,st=N.city,PA={
  slums:{a:[[92,74,54],[80,64,46],[104,84,60],[72,58,42]],mud:[74,54,34],joint:[40,28,18],walk:[112,90,62],mt:0.47},
  gilded:{a:[[108,110,124],[96,98,114],[120,122,134],[88,90,106]],mud:[70,66,62],joint:[44,44,58],walk:[146,142,140],mt:0.9},
  docks:{a:[[92,98,104],[80,88,96],[104,108,112],[72,80,90]],mud:[58,58,54],joint:[36,42,50],walk:[122,112,94],mt:0.72},
  market:{a:[[130,106,78],[116,94,68],[142,118,86],[106,86,62]],mud:[98,74,50],joint:[58,42,28],walk:[158,138,106],mt:0.7},
  univ:{a:[[124,116,104],[110,104,94],[136,128,114],[100,94,86]],mud:[80,72,58],joint:[52,46,40],walk:[160,150,130],mt:0.9,setts:1},
  garrison:{a:[[104,100,94],[92,88,84],[116,110,102],[82,80,76]],mud:[96,78,54],joint:[40,38,36],walk:[128,122,112],mt:0.6}}[st];if(st==='gilded')PA.setts=1;
 const rc=[];for(const h of S.houses)rc.push([h.x/2,h.y/2,(h.x+h.w)/2,(h.y+h.h)/2]);for(const B of N.buildings)rc.push([B.x/2,B.y/2,(B.x+B.w)/2,(B.y+B.h)/2]);
 const CS=7,cg=[],CW=Math.floor(FW/CS)+2;for(let j=0;j<=FH/CS+1;j++)for(let i=0;i<=FW/CS+1;i++)cg.push([i*CS+srnd()*CS,j*CS+srnd()*CS,srnd()*4|0]);
 const P0=S.plaza,pcx=(P0.x+P0.w/2)/2,pcy=(P0.y+P0.h/2)/2,plank=[[112,88,60],[98,76,50],[124,98,68],[90,70,46]];
 const sg=S.segs.filter(g=>g.sw>=3).map(g=>({v:g.v,p:g.p/2,a:g.a/2,b:g.b/2})),CL=CELL/2;
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=(y*FW+x)*4,t=fbm(x,y);
  let dm=99,ins=false,south=false;for(const r of rc){const dx=x<r[0]?r[0]-x:x>=r[2]?x-r[2]+1:0,dy=y<r[1]?r[1]-y:y>=r[3]?y-r[3]+1:0;if(!dx&&!dy){ins=true;break}const dd=dx>dy?dx:dy;if(dd<dm){dm=dd;south=dy>0&&y>=r[3]&&!dx}}
  if(ins){d[i]=34;d[i+1]=26;d[i+2]=22;d[i+3]=255;continue}
  const z=S.zone[Math.min(GH-1,(y/CL)|0)*GW+Math.min(GW-1,(x/CL)|0)];let col,k=0.9+t*0.24;
  if(st==='docks'&&y>FH-80&&z===0&&dm>5){const row=(y/5)|0,yr=y%5,sx=(x+(row%2)*13)%26;col=plank[(row*7+((x+(row%2)*13)/26|0)*3)%4];if(yr===4||sx===0)col=[44,32,22];else if(yr===0)k+=0.1;if(sx===2&&yr===2)col=[40,30,24]}
  else if(z===4){const sx=x%5;col=plank[((x/5|0)*3+((y+(x/5|0)*7)/20|0))%4];if(sx===0||(y+(x/5|0)*7)%20===0)col=[44,32,22];const bx=x%CL;if(bx<2||bx>CL-3){col=[70,70,80];k=1}}
  else if(z===5){col=[14,28,52];k=1}
  else if(z===2&&st==='garrison'){col=PA.mud;k=0.9+t*0.3;if(nz2(x/2.5,y/2.5)>0.7)k*=0.9;const ex=Math.min(x-P0.x/2,(P0.x+P0.w)/2-1-x,y-P0.y/2,(P0.y+P0.h)/2-1-y);if(ex<3&&ex>=0){col=ex===2?PA.joint:PA.walk;k=1}else{const r=Math.hypot(x-pcx,y-pcy);if(Math.abs(r-40)<1||Math.abs(r-22)<1){col=[200,190,160];k=0.8}}}
  else if(z===2){const dx=x-pcx,dy=y-pcy,r=Math.hypot(dx,dy),ring=(r/5)|0,u=(Math.atan2(dy,dx)+Math.PI)*Math.max(1,ring*5),seg=((u+ring*2.5)/6)|0;
   if(r<7){col=PA.walk;k+=0.05}else if(r%5<1||(u+ring*2.5)%6<1)col=PA.joint;else{col=PA.a[(ring*5+seg*3)%4];if(ring%4===0)k+=0.12}
   const ex=Math.min(x-P0.x/2,(P0.x+P0.w)/2-1-x,y-P0.y/2,(P0.y+P0.h)/2-1-y);if(ex<3&&ex>=0){col=ex===2?PA.joint:PA.walk;k=1}}
  else if(dm<=5&&z!==1){ // pavement along the house fronts
   if(dm===5)col=PA.joint;else{col=PA.walk;if(x%9===0||y%9===0)col=[col[0]*0.72,col[1]*0.72,col[2]*0.72];else if(x%9===1||y%9===1)k+=0.07}}
  else{const mud=nz(x/30,y/30)+(z===1?0.14:0)+nz2(x/5,y/5)*0.06>PA.mt;
   if(mud){col=PA.mud;k=0.82+t*0.36;if(nz2(x/2.5,y/2.5)>0.72)k*=0.86}
   else if(PA.setts){const row=(y/4)|0,off=(row%2)*3,sx=((x+off)/6)|0;if(y%4===0||(x+off)%6===0)col=PA.joint;else{col=PA.a[(sx*7+row*13)%4];if(y%4===1&&(x+off)%6===1)k+=0.14}}
   else{const ci=Math.floor(x/CS),cj=Math.floor(y/CS);let d1=1e9,d2=1e9,best=null;for(let oj=-1;oj<=1;oj++)for(let oi=-1;oi<=1;oi++){const p=cg[(cj+oj)*CW+(ci+oi)];if(!p)continue;const dd=Math.hypot(x-p[0],y-p[1]);if(dd<d1){d2=d1;d1=dd;best=p}else if(dd<d2)d2=dd}
    if(d2-d1<1.1)col=PA.joint;else{col=PA.a[best[2]];if(d1<1.6)k+=0.1;else if(d2-d1<2.2)k-=0.1}}
   if(z===1)k*=0.8;
   if(z===0){ // a gutter down the middle of each street, and the ruts of cart wheels
    for(const g of sg){const q=g.v?y:x;if(q<g.a||q>g.b)continue;const a=Math.abs((g.v?x:y)-g.p);if(a<1)k*=0.55;else if(a===1)k*=1.1;else if((a===9||a===10)&&nz2(x/(g.v?3:9),y/(g.v?9:3))>0.4)k*=0.84}}}
  if(dm<3)k*=0.74;else if(south&&dm<8)k*=0.86;
  d[i]=Math.min(255,col[0]*k);d[i+1]=Math.min(255,col[1]*k);d[i+2]=Math.min(255,col[2]*k);d[i+3]=255}}
function streetDecals(f){const S=N.sp;
 const grate=(X,Y)=>{px(f,'#000000',X-4,Y-3,9,7);px(f,'#3c3c48',X-3,Y-2,7,5);for(let i=-3;i<4;i+=2)px(f,'#0c0c14',X+i,Y-2,1,5);px(f,'#5c5c68',X-3,Y-2,7,1)};
 for(const g of S.segs){if(g.sw<3)continue;const q=rnd(g.a+40,g.b-40)&~1,X=g.v?g.p:q,Y=g.v?q:g.p;grate(X>>1,Y>>1);S.grates.push({x:X,y:Y})}
 for(const o of S.trees||[]){const X=(o.x+16)>>1,Y=(o.y+30)>>1;for(let y=-7;y<=7;y++)for(let x=-9;x<=9;x++){const e=Math.max(Math.abs(x)/9,Math.abs(y)/7);if(e>1)continue;px(f,e>0.84?'#2c2c38':((x+y)&1)?'#3c2c1c':'#4a3824',X+x,Y+y);if(e<=0.84&&(x%3===0)&&Math.abs(y)<6)px(f,'#1c1c24',X+x,Y+y)}}
 // earth beds under the hedges, straw and litter by the walls
 for(const b of N.bushes){const X=b.x>>1,Y=(b.y>>1)+2,r=(b.r>>1)+2;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const e=(x*x)/(r*r)+(y*y)/(r*r*0.6);if(e>1)continue;px(f,e>0.78?((x+y)&1?'#6c6c78':'#8c8c98'):srnd()<0.3?'#4a3420':'#3c2814',X+x,Y+y)}}
 for(const h of S.houses)for(let i=0,n=h.w/26|0;i<n;i++){const X=(h.x+srnd()*h.w)>>1,Y=((h.y+h.h)>>1)+1+(srnd()*4|0);if(N.city==='slums'||srnd()<0.4){px(f,'#c8a848',X,Y,3,1);px(f,'#a08430',X+1,Y+1,2,1)}else px(f,srnd()<0.5?'#3c3428':'#8c7c60',X,Y,1,1)}
 if(N.city==='docks')for(let x=60;x<W/2-60;x+=70){const Y=H/2-BW/2-10;px(f,'#000000',x-3,Y-6,7,9);px(f,'#5a3c20',x-2,Y-5,5,7);px(f,'#8c6034',x-2,Y-5,2,7);px(f,'#c8a060',x-3,Y-3,7,1)}}
function strawPatch(f,X,Y,w,h){for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=Math.min(x,y,w-x,h-y);if(e<4&&srnd()>e/4)continue;const r=srnd();px(f,r<0.08?'#d8bc68':r<0.4?'#b0903e':r<0.8?'#927628':'#6c5620',X+x,Y+y)}for(let i=0;i<w*h/14;i++){const x=srnd()*(w-4)|0,y=srnd()*h|0;px(f,'#c8ac58',X+x,Y+y,3+(srnd()*2|0),1)}}
// ---------- lamp posts
function drawStreetLamp(t){const x=t.x,y=t.y;FR('rgba(0,0,0,.4)',x-7,y+2,14,4);
 if(t.fallen){FR('#000000',x-4,y-6,8,10);FR('#34343e',x-2,y-4,4,8);FR('#000000',x+2,y-2,22,6);FR('#34343e',x+4,y,18,2);return}
 FR('#000000',x-5,y-2,10,6);FR('#4a4a58',x-3,y,6,4);FR('#000000',x-3,y-58,6,58);FR('#34343e',x-1,y-56,2,56);FR('#5c5c68',x-1,y-56,1,56);FR('#000000',x-5,y-36,10,4);FR('#4a4a58',x-3,y-34,6,1);
 const on=t.out===0,fl=on?Math.floor(N.time*9+t.ph*3)&3:0;FR('#000000',x-8,y-76,16,20);FR('#000000',x-6,y-80,12,4);FR('#4a4a58',x-4,y-78,8,2);FR('#34343e',x-6,y-74,12,2);
 FR(on?'#f8b848':'#2c2c38',x-6,y-72,12,12);if(on){FR('#fce8a8',x-3+(fl&1)*2-1,y-70+(fl>>1)*2,6,8);FR('#fcfcfc',x-1,y-66,2,4)}else{FR('#503000',x-1,y-64,2,3);if((N.time*3+t.ph)%1<0.5)FR('#f83800',x-1,y-64,2,2)}
 FR('#000000',x-1,y-54,2,12);FR('#34343e',x-6,y-42,12,2)}
// ---------- life above the street: chimney smoke, washing lines, swinging shop signs, a turning weather vane
const SIGNS=[P=>{P('#c8a060',2,2,5,5);P('#fcfcfc',2,2,5,1);P('#c8a060',7,3,2,3)},P=>{P('#8c6034',2,2,3,6);P('#8c6034',2,6,7,2)},P=>{P('#f8d878',2,2,3,3);P('#f8d878',4,4,5,1);P('#f8d878',7,5,1,2)},P=>{P('#d8a858',1,3,8,4);P('#f0c878',2,3,6,1)},P=>{P('#a4c4d8',1,4,6,3);P('#a4c4d8',7,3,2,5);P('#000000',2,5,1,1)}];
const signBoard=k=>fxSpr('sgb'+k,11,10,P=>{P('#000000',0,0,11,10);P('#5a3818',1,1,9,8);P('#7a5028',1,1,9,1);SIGNS[k](P)});
const banDraw=(x,y,ph,col,w,h)=>{const t=N.time,wv=wind(x);FR('#000000',x-2,y-2,w+4,4);FR('#c8a030',x,y,w,2);for(let k=0;k<h;k+=4){const sw=Math.round(Math.sin(t*2.2+ph+k*0.25)*(k/h)*(1.2+wv*3))*2;FR('#000000',x-2+sw,y+2+k,w+4,6);FR(k>h-6?shadeHex(col,-0.3):col,x+sw,y+2+k,w,4);if(k===8)FR('#f8d878',x+sw+w/2-2,y+2+k,4,4);FR(shadeHex(col,0.3),x+sw,y+2+k,2,4)}};
function streetOver(){const S=N.sp;if(!S)return;waterGlints();const t=N.time,night=!N.day,low=PREF.low;
 for(const h of S.houses){if(!inV(h.x+h.w/2,h.y+h.h/2)&&!inV(h.x,h.y)&&!inV(h.x+h.w,h.y+h.h)&&!inV(h.x,h.y+h.h)&&!inV(h.x+h.w,h.y))continue;
  if(h.sign){const g=h.sign,sw=Math.round(Math.sin(t*1.6+g.ph)*(1+wind(g.x)*2));FR('#000000',g.x-4,g.y-2,14,4);FR('#34343e',g.x-2,g.y,12,2);FR('#34343e',g.x+2+sw*0.5,g.y+2,2,4);FR('#34343e',g.x+8+sw*0.5,g.y+2,2,4);DI(signBoard(g.k),g.x-4+sw*2,g.y+6)}
  if(h.vane){const v=h.vane,a=t*0.7+wind(v.x)*3+h.hs,dx=Math.round(Math.cos(a)*6)*2,up=Math.sin(a)>0;FR('#000000',v.x-2,v.y-22,4,22);FR('#c8a030',v.x,v.y-20,2,20);FR('#000000',v.x-Math.abs(dx)-2,v.y-26,Math.abs(dx)*2+4,6);FR('#f8d878',v.x-Math.abs(dx),v.y-24,Math.abs(dx)*2+2,2);FR('#fcfcfc',v.x+(up?dx:-dx),v.y-24,2,2)}
  for(const b of h.ban||[])banDraw(b.x,b.y,b.ph,h.kind==='hall'?'#2c5a9a':'#a81c10',8,22);
  if(h.flag){const f=h.flag,wv=wind(f.x);for(let k=0;k<16;k+=2){const up=Math.round(Math.sin(t*5-k*0.5)*(1+wv*2)*(k/16))*2;FR('#000000',f.x+2+k,f.y-2+up,4,14);FR(k<12?'#a81c10':'#7a1408',f.x+2+k,f.y+up,2,10);if(k>4&&k<10)FR('#f8d878',f.x+2+k,f.y+4+up,2,2)}}
  if(low)continue;
  for(const cm of[h.chim,h.chim2])if(cm&&night)for(let i=0;i<5;i++){const k=(t*0.3+i*0.2+h.hs*0.37+(cm===h.chim2?0.5:0))%1,wv=wind(cm.x);s.globalAlpha=0.42*(1-k)*Math.min(1,k*6);const sz=(2+Math.round(k*5))*2;FR(i&1?'#8c8c9c':'#a8a8b8',Math.round((cm.x+k*26*(0.3+wv)+Math.sin(k*7+i)*4-sz/2)/2)*2,Math.round((cm.y-6-k*46)/2)*2,sz,sz)}s.globalAlpha=1;
  // a tavern leaks music, a smithy throws sparks
  if(h.tav&&night)for(let i=0;i<2;i++){const k=(t*0.35+i*0.5+h.hs*0.1)%1,X=Math.round((h.tav.x+Math.sin(k*5+i*2)*10+(i?8:-8))/2)*2,Y=Math.round((h.tav.y-10-k*34)/2)*2;s.globalAlpha=Math.min(1,k*5)*(1-k);FR('#000000',X-2,Y-8,8,12);FR('#fce0a8',X,Y,4,2);FR('#fce0a8',X+2,Y-6,2,6);FR('#fce0a8',X+2,Y-6,4,2)}s.globalAlpha=1;
  if(h.forge)for(let i=0;i<5;i++){const k=(t*(0.9+i*0.13)+i*0.37)%1,X=h.forge.x+Math.sin(i*2.4+Math.floor(t*(0.9+i*0.13)+i*0.37)*1.7)*14*k,Y=h.forge.y+6-k*30+k*k*14;s.globalAlpha=1-k;FR(k<0.4?'#fcf0b8':'#f86820',Math.round(X/2)*2,Math.round(Y/2)*2,2,2)}s.globalAlpha=1}
 // pigeons roost on the ridges and scatter when a thief passes underneath
 for(const b of S.birds){const h=b.h,bx=b.x,by=h.y-(h.tall?44:32)+b.dy;if(b.fly>0){b.fly+=1/60;if(b.fly>18){b.fly=0;continue}if(b.fly>1.4)continue;const k=b.fly,X=Math.round((bx-k*90)/2)*2,Y=Math.round((by-k*120-Math.sin(k*3)*10)/2)*2,fl=Math.floor(t*14)&1;FR('#000000',X-4,Y-2,10,6);FR('#9c9cb0',X-2,Y,6,2);FR('#c8c8d8',X-4,Y+(fl?-4:2),4,2);FR('#c8c8d8',X+4,Y+(fl?-4:2),4,2);continue}
  if(!inV(bx,by))continue;if(P&&!P.inHide&&D(P.x,P.y,bx,by+60)<95&&P.moving&&!P.sneak){b.fly=0.01;continue}const pk=Math.sin(t*2+b.ph)>0.8?2:0;FR('#000000',bx-4,by-6,10,8);FR('#7c7c90',bx-2,by-4,6,4);FR('#9c9cb0',bx-2,by-4,4,2);FR('#9c9cb0',bx+2,by-6+pk,2,2);FR('#f8b800',bx+4,by-4+pk,2,2)}
 // washing lines sag between the houses and stir in the wind
 for(const l of S.lines){if(!inV(l.x1,l.y)&&!inV(l.x2,l.y))continue;const y0=l.y-40,L=l.x2-l.x1,wv=wind(l.x1);let r=lcg(l.seed+3);
  for(let k=0;k<=L;k+=2){const u=k/L,sag=Math.sin(u*Math.PI)*7;FR('#d8d0b8',l.x1+k,Math.round((y0+sag)/2)*2,2,2)}
  for(let i=0;i<l.n;i++){const u=(i+0.7)/(l.n+0.4),X=l.x1+u*L,sag=Math.sin(u*Math.PI)*7,cw=(4+(r()*3|0))*2,ch=(5+(r()*4|0))*2,col=['#e8e0d0','#c85040','#5a7ab0','#d8c070','#7aa870','#e8e0d0'][r()*6|0],sw=Math.round(Math.sin(t*1.8+l.ph+i*1.3)*(1+wv*3));
   const X0=Math.round((X-cw/2)/2)*2,Y0=Math.round((y0+sag+2)/2)*2;FR('#000000',X0-2,Y0-2,cw+4,4);FR(col,X0,Y0,cw,ch/2);FR('#000000',X0-2+sw,Y0+ch/2-2,cw+4,ch/2+4);FR(col,X0+sw,Y0+ch/2,cw,ch/2);FR(shadeHex(col,-0.25),X0+sw,Y0+ch-2,cw,2);FR(shadeHex(col,0.3),X0,Y0,2,ch/2)}}
 if(low)return;
 // steam from the sewer grates, moths round the lamps
 if(night){for(const g of S.grates){if(!inV(g.x,g.y))continue;for(let i=0;i<3;i++){const k=(t*0.25+i/3+g.x*0.01)%1;s.globalAlpha=0.2*(1-k)*Math.min(1,k*5);const sz=(3+Math.round(k*4))*2;FR('#b8c0c8',Math.round((g.x+Math.sin(k*5+i)*5+wind(g.x)*k*16-sz/2)/2)*2,Math.round((g.y-4-k*30)/2)*2,sz,sz)}}s.globalAlpha=1;
  for(const l of N.torches){if(!l.lamp||l.out!==0||!inV(l.x,l.y))continue;for(let i=0;i<2;i++){const a=t*(2.6+i*0.9)+l.ph+i*3;FR(i?'#fce8a8':'#d8c8a0',Math.round((l.x+Math.cos(a)*(9+i*4))/2)*2,Math.round((l.y-66+Math.sin(a*1.3)*7)/2)*2,2,2)}}}
 // the harbour: dark water beyond the quay, and boats that ride the swell
 if(N.city==='docks'&&cam.y+VHH*2>H-30){const y0=H-BW+6;FR('#0c1c34',0,y0,W,90);FR('#3c2814',0,y0-4,W,4);FR('#6c4a28',0,y0-4,W,2);
  for(let i=0;i<70;i++){const X=((i*131+t*(10+(i%4)*5))%(W+40))-20,Y=y0+6+((i*37)%64),a=0.25+0.25*Math.sin(t*2+i);s.globalAlpha=a;FR(i%3?'#2c4c7c':'#5a8ab0',Math.round(X/2)*2,Y&~1,(6+(i%3)*4),2)}s.globalAlpha=1;
  for(const[bx,k]of[[340,0],[1010,1],[1380,2]]){const bob=Math.round(Math.sin(t*1.3+k*2)*1.5)*2,Y=y0+22+bob;FR('#000000',bx-2,Y-2,84,20);FR('#5a3c20',bx,Y,80,16);FR('#7a5630',bx,Y,80,4);FR('#3c2814',bx+6,Y+10,68,6);FR('#000000',bx+36,Y-58,6,58);FR('#6c4a28',bx+38,Y-56,2,56);FR('#000000',bx+18,Y-48,42,10);FR('#d8d0b8',bx+20,Y-46,38,6);FR('#b0a890',bx+20,Y-42,38,2);FR(k===1?'#a81c10':'#2c5a9a',bx+42,Y-58+Math.round(Math.sin(t*4+k))*2,8,4)}}}
// lit windows glow softly; they are scenery and do not light the street
function streetGlows(glow){const S=N.sp;if(!S||N.day)return;const t=N.time;for(const h of S.houses){if(!inV(h.x+h.w/2,h.y+h.h/2)&&!inV(h.x,h.y+h.h)&&!inV(h.x+h.w,h.y+h.h)&&!inV(h.x,h.y))continue;
 for(const w of h.lit||[]){let fl=0.8+0.2*Math.sin(t*(5+w.ph%3)+w.ph)+(Math.sin(t*23+w.ph*7)>0.93?-0.25:0);if(((t*0.08+w.ph*0.37)%1)<0.06)fl*=0.3;glow(w.x,w.y,w.r||22,w.c||'255,200,110',0.34*fl)}
 if(h.forge)glow(h.forge.x,h.forge.y,46,'255,120,40',0.4+0.15*Math.sin(t*9+h.hs));}}
// crates and barrels stacked by the house fronts
function paintCrate(o){SEED=o.x*11+o.y*5;const ow=o.w>>1,oh=o.h>>1,Hh=9,c=mkC(ow,oh+Hh),x=c.getContext('2d');
 if(o.w===o.h&&srnd()<0.5){ // three barrels
  const r=Math.max(5,Math.floor(ow/4)),ry=Math.max(3,Math.round(r*0.6)),bs=[[r+1,ry+1],[ow-r-2,ry+2],[ow>>1,oh-ry+3]];
  for(const[cx,cy]of bs){for(let yy=0;yy<Hh+ry;yy++)for(let xx=-r;xx<=r;xx++){const yb=Math.sqrt(Math.max(0,1-(xx*xx)/(r*r)))*ry;if(yy>Hh-1+yb)continue;const bulge=yy>2&&yy<Hh?1:0,l=xx/r,hoop=yy===2||yy===Hh-2;if(Math.abs(xx)>r-1+bulge)continue;px(x,hoop?(l<-0.3?'#8c8c98':'#4c4c58'):l<-0.5?'#b08850':l<0.2?'#9a7444':l<0.7?'#7a5630':'#5a3c20',cx+xx,cy+yy);if(!hoop&&(xx+r)%3===0)px(x,'#5a3c20',cx+xx,cy+yy)}
   for(let yy=-ry;yy<=ry;yy++)for(let xx=-r;xx<=r;xx++){const e=(xx*xx)/(r*r)+(yy*yy)/(ry*ry);if(e>1)continue;px(x,e>0.72?'#4a3018':e>0.55?'#6c4a28':(xx-yy)<-1?'#c09a5c':'#a8824c',cx+xx,cy+yy)}px(x,'#4a3018',cx-r+2,cy,r*2-3,1);px(x,'#2c1c10',cx+1,cy-1,2,2)}}
 else{px(x,'#6c4a28',0,0,ow,oh);px(x,'#9a7444',1,1,ow-2,oh-2);for(let i=1;i<ow-1;i+=4)px(x,'#7a5630',i,1,1,oh-2);px(x,'#b89058',1,1,ow-2,1);px(x,'#6c4a28',0,0,ow,2);px(x,'#6c4a28',0,oh-2,ow,2);px(x,'#6c4a28',0,0,2,oh);px(x,'#6c4a28',ow-2,0,2,oh);
  for(let k=2;k<Math.min(ow,oh)-2;k++){px(x,'#6c4a28',Math.round(k*(ow-1)/oh),k,2,1)}px(x,'#8c6a3c',0,0,ow,1);
  px(x,'#7a5630',0,oh,ow,Hh);for(let i=0;i<ow;i+=4)px(x,'#5a3c20',i,oh,1,Hh);px(x,'#4a3018',0,oh,ow,2);px(x,'#4a3018',0,oh+Hh-2,ow,2);px(x,'#4a3018',0,oh,2,Hh);px(x,'#4a3018',ow-2,oh,2,Hh);px(x,'#9a7444',2,oh+2,ow-4,1);
  if(ow>30){px(x,'#4a3018',(ow>>1)-1,0,2,oh+Hh)}if(srnd()<0.5){px(x,'#2c1c10',(ow>>2),oh+3,4,3);px(x,'#c8a060',(ow>>2)+1,oh+4,2,1)}}
 const oc=outline(c);return{c:oc,dx:o.x-2,dy:o.y-Hh*2-2}}

function paintWater(o){const w=o.w>>1,h=o.h>>1,c=mkC(w,h),x=c.getContext('2d');SEED=o.x+o.y*3;px(x,'#0e2040',0,0,w,h);for(let i=0;i<w*h/26;i++){const X=srnd()*w|0,Y=6+(srnd()*(h-8)|0);px(x,srnd()<0.5?'#16305a':'#0a1830',X,Y,3+(srnd()*5|0),1)}
 for(let X=0;X<w;X++){const j=(X%6===0);px(x,'#4c4c58',X,0,1,5);px(x,j?'#2c2c38':'#74747e',X,0,1,1);px(x,j?'#2c2c38':'#5c5c68',X,2,1,1);px(x,'#1c1c28',X,5,1,1);px(x,'#2a4a3a',X,4,1,(X*7%5===0)?2:0)}px(x,'#4c4c58',0,h-2,w,2);px(x,'#74747e',0,h-2,w,1);return{c,dx:o.x,dy:o.y}}
function waterGlints(){const S=N.sp;if(!S||!S.water||!S.water.length)return;const t=N.time;for(const o of S.water){for(let i=0;i<o.w/40;i++){const X=o.x+((i*97+t*(14+(i%3)*6))%(o.w-12)),Y=o.y+16+((i*53)%(o.h-24));if(!inV(X,Y))continue;s.globalAlpha=0.3+0.3*Math.sin(t*2+i);FR(i%3?'#2c5a8c':'#7ab0d8',Math.round(X/2)*2,Y&~1,6+(i%3)*4,2)}}s.globalAlpha=1}
// a roof fades when you stand behind it, so you never lose sight of the thief
function houseFade(o){if(!P||mode!=='play'||!o.spr)return false;return P.x>o.x-6&&P.x<o.x+o.w+6&&P.y<o.y+4&&P.y>o.spr.dy-4}
