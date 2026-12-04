// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Hand-made places inside generated maps, grounded floors, weather as mood, drawn impact effects.
// Generated districts get authored set pieces as landmarks (a gallows on the square, stocks, a wrecked cart, a notice board,
// a wayside shrine, drying nets, a fire barrel); woods and graveyards get small scenes laid into the ground.
const SCN={gallows:[64,36,34],pillory:[44,20,20],cart:[56,34,13],board:[40,12,24],shrine:[28,24,27],nets:[60,14,19],barrel:[20,20,13]};
const SCND={slums:['pillory','barrel','cart','barrel'],market:['gallows','cart','board'],gilded:['board','shrine','shrine'],docks:['nets','cart','barrel','nets'],univ:['board','shrine','board'],garrison:['gallows','pillory','board']};
function paintScene(o){SEED=Math.floor(o.x*7+o.y*13)+3;const k=o.scene,ow=o.w>>1,oh=o.h>>1,Hh=SCN[k][2],c=mkC(ow,oh+Hh),x=c.getContext('2d'),P=(col,X,Y,W=1,H=1)=>px(x,col,X|0,Y|0,W,H),g=Hh,
  Wd=['#2c1808','#4a2c10','#6c4420','#8c6034','#ac7c4c'],St=['#34343f','#55556c','#7c7c8c','#a0a0b4','#cfcfe0'],Fe=['#1c1c28','#34343f','#55556c'];
 const post=(X,y0,y1,w)=>{P(Wd[0],X,y0,w,y1-y0);P(Wd[2],X,y0,w-1,y1-y0);P(Wd[3],X,y0,1,y1-y0-1)};
 if(k==='gallows'){const ty=g-9;P(Wd[1],0,ty,ow,oh);for(let i=0;i<ow;i+=5){P(Wd[2],i,ty,4,oh);P(Wd[3],i,ty,4,1);P(Wd[0],i+4,ty,1,oh)}P(Wd[4],0,ty,ow,1);
  P(Wd[0],0,ty+oh,ow,9);P(Wd[1],0,ty+oh,ow,2);for(let i=2;i<ow;i+=9){post(i,ty+oh,g+oh,3)}P('#0c0c14',5,ty+oh+3,ow-10,5);P(Wd[0],0,g+oh-1,ow,1);
  post(4,2,ty+4,3);P(Wd[0],4,2,20,3);P(Wd[2],4,2,19,2);P(Wd[3],4,2,19,1);for(let i=0;i<7;i++)P(Wd[1],7+i,10-i,2,2);
  P('#c8a070',20,5,1,11);P('#8c6034',19,15,3,1);P('#c8a070',19,16,1,4);P('#c8a070',21,16,1,4);P('#c8a070',19,20,3,1);
  P('#0c0c14',11,0,3,2);P('#1c1c28',13,1,2,1);P('#e0a830',14,1,1,1);for(let i=0;i<3;i++){P(Wd[1],ow-7+i*2,ty+oh-2+i*3,7-i*2,3);P(Wd[3],ow-7+i*2,ty+oh-2+i*3,7-i*2,1)}}
 else if(k==='pillory'){P(St[1],1,g+oh-3,ow-2,3);P(St[2],1,g+oh-3,ow-2,1);post(3,g-12,g+oh-2,3);post(ow-6,g-12,g+oh-2,3);P(Wd[0],1,g-10,ow-2,8);P(Wd[2],1,g-10,ow-3,7);P(Wd[3],1,g-10,ow-3,1);P(Wd[0],1,g-6,ow-2,1);
  P('#0c0c14',ow/2-2,g-9,4,4);P('#0c0c14',4,g-8,2,2);P('#0c0c14',ow-6,g-8,2,2);P(Fe[1],ow/2-4,g-10,1,8);P(Fe[2],ow-3,g-7,2,3);P('#b83024',6,g-4,2,2);P('#e05038',6,g-4,1,1);P('#8a1c1c',ow-9,g-9,2,1);P('#4c9a3c',9,g+oh-4,2,1)}
 else if(k==='cart'){P(Wd[0],2,g-6,ow-9,oh+2);P(Wd[2],2,g-6,ow-10,oh);for(let i=3;i<ow-9;i+=4)P(Wd[1],i,g-6,1,oh);P(Wd[4],2,g-6,ow-10,1);P(Wd[0],2,g+oh-5,ow-9,5);P(Wd[1],2,g+oh-5,ow-9,2);
  for(let i=0;i<5;i++)P(Wd[1],ow-8+i,g-4+i*2,2,3);P(Fe[0],4,g+oh-4,7,4);P(Fe[1],5,g+oh-3,5,2);P(Wd[3],7,g+oh-3,1,2);
  const wx=ow-9,wy=g+oh-7;for(let a=0;a<12;a++){const q=a/12*TAU;P(Fe[1],wx+4+Math.cos(q)*4,wy+3+Math.sin(q)*2.4,2,1)}P(Wd[3],wx+3,wy+3,3,1);P(Wd[3],wx+4,wy+1,1,4);
  const br=(X,Y)=>{P(Wd[0],X,Y,6,6);P(Wd[2],X,Y,5,5);P(Wd[4],X+1,Y,3,1);P(Fe[2],X,Y+1,6,1);P(Fe[2],X,Y+4,6,1);P('#0c0c14',X+2,Y+2,2,1)};br(4,g-11);br(11,g-9);
  for(let i=0;i<7;i++){const X=ow-12+(srnd()*10|0),Y=g+oh-4+(srnd()*3|0);P('#8a1c1c',X,Y,2,2);P('#e05038',X,Y,1,1)}}
 else if(k==='board'){post(2,4,g+oh,2);post(ow-4,4,g+oh,2);P(Wd[0],0,5,ow,13);P(Wd[2],0,5,ow-1,12);P(Wd[1],1,6,ow-3,10);P(Wd[0],0,2,ow,3);P(Wd[3],0,2,ow,1);P(Wd[1],1,1,ow-2,1);
  const pp=(X,Y,w,h,sl)=>{P('#c8a070',X,Y,w,h);P('#e8d0a0',X,Y,w-1,h-1);for(let i=1;i<h-1;i+=2)P('#6c4420',X+1,Y+i,w-3-(i%4?1:0),1);if(sl){P('#8a1c1c',X+w-2,Y+h-2,2,2);P('#e05038',X+w-2,Y+h-2,1,1)}P(Fe[1],X+(w>>1),Y,1,1)};pp(2,7,6,8,1);pp(9,6,5,6,0);pp(ow-6,8,5,8,1);
  P(Fe[0],ow/2-1,0,2,2);P('#e0a830',ow/2-1,g-2,2,3);P('#fcec98',ow/2-1,g-2,1,1)}
 else if(k==='shrine'){P(St[1],0,g+oh-4,ow,4);P(St[3],0,g+oh-4,ow,1);P(St[0],0,g+oh-1,ow,1);P(St[1],1,5,ow-2,g+oh-9);P(St[2],1,5,ow-3,g+oh-10);P(St[3],1,5,2,g+oh-11);
  P(St[2],2,2,ow-4,3);P(St[3],3,1,ow-6,1);P(St[4],4,0,ow-8,1);P('#0c0c14',3,8,ow-6,g+oh-16);P('#1c1030',4,7,ow-8,1);
  const cx=ow>>1;P(St[3],cx-2,13,4,9);P(St[4],cx-2,13,1,8);P(St[3],cx-1,10,3,3);P(St[4],cx-1,10,1,1);for(let a=0;a<8;a++){const q=a/8*TAU;P('#e0a830',cx+Math.cos(q)*3,11+Math.sin(q)*3)}
  P('#e8d0a0',3,g+oh-8,1,4);P('#f8d048',3,g+oh-10,1,2);P('#e8d0a0',ow-4,g+oh-7,1,3);P('#f8d048',ow-4,g+oh-9,1,2);P('#d858a8',5,g+oh-5,2,1);P('#fcfcfc',8,g+oh-5,1,1);P('#4c9a3c',6,g+oh-4,3,1);P('#4c9a3c',1,g+oh-5,2,1)}
 else if(k==='nets'){post(1,2,g+oh,2);post(ow-3,2,g+oh,2);post(ow>>1,3,g+oh,2);P(Wd[0],0,2,ow,2);P(Wd[3],0,2,ow,1);
  for(let X=3;X<ow-3;X++){const sag=Math.round(Math.sin((X-3)/(ow-6)*Math.PI*2)*2),top=4,len=13+sag;for(let y=top;y<top+len;y++)if((X+y)%3===0||(X-y+60)%3===0)P((X+y)%2?'#8c6034':'#c8a070',X,y)}
  const fish=(X,Y)=>{P('#7c7c8c',X,Y,2,5);P('#cfcfe0',X,Y,1,4);P('#55556c',X,Y+5,2,1);P('#0c0c14',X,Y+1,1,1)};fish(6,6);fish(12,8);fish(ow-9,7);P('#e05038',4,4,2,2);P('#fcfcfc',ow-6,4,2,2);P(Wd[2],4,g+oh-4,6,4);P(Wd[4],4,g+oh-4,6,1)}
 else{P(Fe[0],1,g-6,ow-2,oh+6);P(Fe[1],1,g-6,ow-3,oh+5);P(Fe[2],2,g-6,2,oh+4);P('#8c5010',1,g-3,ow-2,1);P('#8c5010',1,g+oh-4,ow-2,1);P('#0c0c14',2,g-7,ow-4,3);P('#c07818',3,g-7,ow-6,2);P('#f8d048',4,g-8,ow-8,2);P('#fcec98',5,g-10,2,3);P('#e05038',3,g-9,1,2);P('#f8d048',ow-4,g-10,1,3);P(Fe[0],1,g+oh-1,ow-2,1)}
 return{c:outline(c),dx:o.x-2,dy:o.y-Hh*2-2}}
function cityScenes(S){S.scenes=[];const kinds=(SCND[N.city]||['board']).slice().sort(()=>R()-.5),P0=S.plaza;
 const put=(k,x,y)=>{const d=SCN[k],o={x:(x-d[0]/2)&~1,y:(y-d[1]/2)&~1,w:d[0],h:d[1],k:'c',scene:k,art:1,noRock:1};if(o.x<BW+24||o.y<BW+46||o.x+o.w>W-BW-24||o.y+o.h>H-BW-24||rectOv(o,N.hide,100)||N.obs.some(q=>rectOv(o,q,q.house?12:q.water?10:26))||N.buildings.some(B=>rectOv(o,B,44)))return false;N.obs.push(o);S.scenes.push(o);return true};
 let n=0;for(const k of kinds){if(n>=3)break;let ok=false;for(let t=0;t<14&&!ok;t++){if((k==='gallows'||k==='pillory'||k==='board')&&t<7)ok=put(k,P0.x+P0.w*pick([0.25,0.75,0.5]),P0.y+P0.h*pick([0.28,0.72]));else{const h=pick(S.houses);ok=R()<0.5?put(k,h.x+rnd(30,Math.max(31,h.w-30)),h.y+h.h+30+SCN[k][1]/2):put(k,h.x+(R()<0.5?-SCN[k][0]/2-26:h.w+SCN[k][0]/2+26),h.y+rnd(20,Math.max(21,h.h-20)))}}if(ok)n++}}
// small scenes laid into the ground of woods and graveyards, and a soft contact shadow under everything that stands
function groundScenes(){const f=N.floorCv&&N.floorCv.getContext('2d');if(!f)return;const P=(col,X,Y,W=1,H=1)=>px(f,col,X|0,Y|0,W,H);
 for(const o of N.obs){if(o.water||o.mass||o.fur&&o.flat)continue;const X=o.x>>1,Y=(o.y+o.h)>>1,w=o.w>>1;f.fillStyle='rgba(0,0,0,.22)';f.fillRect(X-1,Y,w+2,2);f.fillStyle='rgba(0,0,0,.12)';f.fillRect(X-2,Y+2,w+4,2);f.fillRect(X+w,(o.y>>1)+2,2,(o.h>>1)-1)}
 if(N.city||N.under||G.tut)return;const gr=planD()==='graves',pool=gr?['bones','ring','stones','flowers']:['ring','stones','camp','flowers','flowers','road'];
 for(let i=0;i<7;i++){const p=randomFreePoint(null);if(!p||D(p.x,p.y,N.hide.x+55,N.hide.y+55)<110||ptBlocked(p.x,p.y,34))continue;const X=p.x>>1,Y=p.y>>1,k=pick(pool);
  if(k==='ring'){for(let a=0;a<9;a++){const q=a/9*TAU+0.2,mx=X+Math.cos(q)*11,my=Y+Math.sin(q)*7;P('#e8d0a0',mx,my+1,1,2);P('#8a1c1c',mx-1,my,3,1);P('#e05038',mx-1,my-1,3,1);P('#fcfcfc',mx,my-1,1,1)}for(let j=0;j<14;j++)P('#1e5a1c',X+rnd(-8,8),Y+rnd(-5,5),2,1)}
  else if(k==='stones'){for(let a=0;a<7;a++){const q=a/7*TAU,mx=X+Math.cos(q)*14,my=Y+Math.sin(q)*9;P('#000000',mx-2,my-1,5,4);P('#55556c',mx-1,my,3,3);P('#a0a0b4',mx-1,my-1,3,1);P('#7c7c8c',mx-1,my,2,1);P('#2e7a2c',mx,my+2,2,1)}P('#34343f',X-2,Y-1,5,3);P('#7c7c8c',X-2,Y-1,4,1);P('#58c8a8',X,Y,1,1)}
  else if(k==='camp'){for(let a=0;a<8;a++){const q=a/8*TAU;P('#55556c',X+Math.cos(q)*6,Y+Math.sin(q)*4,2,2);P('#a0a0b4',X+Math.cos(q)*6,Y+Math.sin(q)*4,1,1)}P('#1c1410',X-4,Y-2,9,5);P('#34343f',X-3,Y-1,6,3);P('#7c7c8c',X-1,Y,2,1);P('#2c1808',X-3,Y,7,1);P('#4a2c10',X-1,Y-2,1,5);P('#c07818',X+1,Y,1,1);
   P('#2c1808',X-17,Y+5,11,3);P('#6c4420',X-17,Y+5,10,2);P('#ac7c4c',X-17,Y+5,2,2);P('#2c1808',X+9,Y-7,3,9);P('#6c4420',X+9,Y-7,2,8)}
  else if(k==='bones'){for(let j=0;j<6;j++){const bx=X+rnd(-12,12),by=Y+rnd(-7,7);P('#000000',bx-1,by-1,7,3);P('#d8d0b8',bx,by,5,1);P('#f6f6fc',bx,by-1,1,3);P('#f6f6fc',bx+4,by-1,1,3)}P('#000000',X-3,Y-3,7,6);P('#d8d0b8',X-2,Y-2,5,4);P('#0c0c14',X-1,Y-1,1,1);P('#0c0c14',X+1,Y-1,1,1)}
  else if(k==='road'){for(let j=0;j<16;j++){const bx=X+((j%6)*5-14)+rnd(-1,1),by=Y+(((j/6)|0)*4-5);P('#34343f',bx,by,5,4);P(j%3?'#7c7c8c':'#55556c',bx,by,4,3);P('#a0a0b4',bx,by,2,1)}}
  else{const cs=['#f8a0d0','#fcec98','#f6f6fc','#d858a8','#88b4e8'];for(let j=0;j<26;j++){const a=R()*TAU,q=Math.sqrt(R())*15,fx=X+Math.cos(a)*q,fy=Y+Math.sin(a)*q*0.6;P('#1e5a1c',fx,fy+1,1,2);P(pick(cs),fx,fy,1,1);if(j%4===0)P('#fcec98',fx+1,fy,1,1)}}}}
// ---------- drawn impact effects: a few frames each, in blocks on the game's pixel grid
function fxAnim(k,x,y,col){if(!N)return;(N.fxa=N.fxa||[]).push({k,x,y,t:0,col});if(N.fxa.length>40)N.fxa.shift()}
function fxaSorted(L){if(!N||!N.fxa||!N.fxa.length)return;N.fxa=N.fxa.filter(e=>e.t<(e.k==='ring'?0.5:e.k==='spark'?0.7:0.32));for(const e of N.fxa)L.push({y:e.y+60,f:()=>{e.t+=1/60;const d=e.k==='ring'?0.5:e.k==='spark'?0.7:0.32,u=e.t/d,B=(c2,X,Y,w=4)=>FR(c2,Math.round(X/2)*2,Math.round(Y/2)*2,w,w);
  if(e.k==='hit'){const r=6+u*20,c2=u<0.35?'#fcfcfc':u<0.7?(e.col||'#f8d048'):'#c07818';for(let a=0;a<8;a++){const q=a/8*TAU+0.2,l=a%2?r*0.62:r;for(let s2=Math.max(3,l-9);s2<=l;s2+=3)B(c2,e.x+Math.cos(q)*s2,e.y+Math.sin(q)*s2*0.8,a%2?2:4)}if(u<0.4)B('#fcfcfc',e.x-4,e.y-4,8)}
  else if(e.k==='puff'){const r=5+u*22;s.globalAlpha=1-u;for(let a=0;a<9;a++){const q=a/9*TAU;B(a%2?'#c8a070':'#e8d0a0',e.x+Math.cos(q)*r,e.y+Math.sin(q)*r*0.5-u*6,u<0.5?6:4)}s.globalAlpha=1}
  else if(e.k==='hex'){const r=4+u*26,c2=e.col||'#a884e0';for(let a=0;a<4;a++){const q=a/4*TAU+u*3;for(let s2=0;s2<=r;s2+=4)B(s2>r-5?'#fcfcfc':c2,e.x+Math.cos(q)*r+Math.cos(q+2.2)*s2*0.7,e.y+(Math.sin(q)*r+Math.sin(q+2.2)*s2*0.7)*0.7,2)}for(let a=0;a<6;a++){const q=a/6*TAU-u*2;B('#d8c0f8',e.x+Math.cos(q)*r*0.6,e.y+Math.sin(q)*r*0.4-u*10,2)}}
  else if(e.k==='spark'){for(let a=0;a<7;a++){const px2=e.x+Math.sin(a*2.4)*14,py2=e.y-u*34-((a*13)%17),on=((u*8+a)|0)%2;if(on){B('#fcec98',px2,py2,2);B('#f8d048',px2-2,py2,2);B('#f8d048',px2+2,py2,2);B('#f8d048',px2,py2-2,2);B('#f8d048',px2,py2+2,2)}}}
  else{const r=10+u*150;s.globalAlpha=(1-u)*0.8;for(let a=0;a<40;a++){const q=a/40*TAU;B(a%2?(e.col||'#f8d048'):'#fcfcfc',e.x+Math.cos(q)*r,e.y+Math.sin(q)*r*0.6,u<0.5?4:2)}s.globalAlpha=1}}})}
// ---------- weather as mood: lamps mirrored in wet cobbles, mist on the water, the east turning gold before dawn
function moodSorted(L){if(!N||NESF)return;const t=N.time;
 if(N.weather==='rain'&&N.torches)for(const tr of N.torches){if(tr.out||!inV(tr.x,tr.y))continue;L.push({y:tr.y-900,f:()=>{for(let i=0;i<6;i++){s.globalAlpha=0.26-i*0.035;FR(i%2?'#f8d048':'#fcec98',tr.x-3+Math.round(Math.sin(t*7+i*1.7+tr.x)*1.5)*2,tr.y+10+i*6,6-(i>3?2:0),4)}s.globalAlpha=1}})}
 if(!N.under)for(const o of N.obs){if(!o.water||!inV(o.x+o.w/2,o.y+o.h/2))continue;L.push({y:o.y+o.h+2,f:()=>{for(let i=0;i<4;i++){const w=70+i*26,x=o.x+((t*(7+i*3)+i*97+o.y)%(o.w+w))-w,y=o.y+((i*37+o.x)%Math.max(8,o.h-10));s.globalAlpha=0.07+0.02*Math.sin(t+i);FR('#cfcfe0',Math.max(o.x-20,x),y,Math.min(w,o.x+o.w+20-Math.max(o.x-20,x)),6);FR('#cfcfe0',Math.max(o.x-20,x+12),y-4,Math.max(0,Math.min(w-30,o.x+o.w-x-12)),4)}s.globalAlpha=1}})}}
function dawnHud(){if(!N||!(N.dawn>0)||NESF||N.under)return;const g=s.createLinearGradient(VWW,0,VWW*0.25,VHH*0.4);g.addColorStop(0,`rgba(248,168,88,${0.2*N.dawn})`);g.addColorStop(0.5,`rgba(224,120,104,${0.09*N.dawn})`);g.addColorStop(1,'rgba(224,120,104,0)');s.fillStyle=g;s.fillRect(0,0,VWW,VHH)}
{const _ct=cityTrees;cityTrees=function(S){cityScenes(S);_ct(S)};
 const _hn=heistNight;heistNight=function(){_hn();try{groundScenes()}catch(e){}};
 const _ws=worldSorted;worldSorted=function(L){_ws(L);fxaSorted(L);moodSorted(L)};const _oh=objHud;objHud=function(){dawnHud();_oh()};
 const _hu=hurt;hurt=function(g){const h0=G.hp;_hu(g);if(G.hp<h0)fxAnim('hit',P.x,P.y-26,'#f85838')};const _bb=boneBurst;boneBurst=function(m){_bb(m);fxAnim('puff',m.x,m.y-10)};
 const _au=aceUse;aceUse=function(){const A=N&&N.ace,u0=A&&A.used;_au();if(A&&!u0&&A.used)fxAnim('ring',P.x,P.y-10,A.k==='dust'?'#fcec98':A.k==='shade'?'#58c8a8':'#f8d048')}}
// ---------- the title: a living night over Ashvale, drawn in the engine. Moon, drifting cloud, three ranks of roofs with
// windows that wake and sleep, chimney smoke, a watchman's lantern in the street, snow, and the thief waiting on the ridge.
let TSC=0;
function titleScene(){const host=ov.querySelector('.pn.ttl .scn');if(!host)return;host.className='scn tsc';host.innerHTML='<canvas width="320" height="116"></canvas>';const cv=host.firstChild,x=cv.getContext('2d'),id=++TSC,W0=320,H0=116,P=(c,X,Y,w=1,h=1)=>{x.fillStyle=c;x.fillRect(X|0,Y|0,w,h)};
 let sd=7;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;const stars=[...Array(60)].map(()=>[rr()*W0,rr()*60,rr()*6]);
 const rank=(n,y0,hMin,hMax,sp)=>{const a=[];let X=-6;while(X<W0+10){const w=14+rr()*22|0,h=hMin+rr()*(hMax-hMin)|0;a.push({x:X,w,h,spire:rr()<sp,ch:rr()<0.5,win:[...Array(1+(rr()*3|0))].map(()=>[2+rr()*(w-6)|0,4+rr()*Math.max(1,h-10)|0,rr()*20])});X+=w+(rr()*3|0)}return{a,y0}};
 const far=rank(0,74,10,30,0.25),mid=rank(0,92,12,26,0.12),flakes=[...Array(46)].map(()=>[rr()*W0,rr()*H0,6+rr()*10,rr()*6]);
 const set=heroSprites(0,CHARS[0].c),t0=performance.now();x.imageSmoothingEnabled=false;
 const draw=()=>{if(id!==TSC||!cv.isConnected)return;const t=(performance.now()-t0)/1000;
  const bands=['#0c0c14','#101c30','#1c1030','#34205c','#50308c','#8c2060','#b83024'];for(let i=0;i<bands.length;i++)P(bands[i],0,i*12,W0,i===6?H0:12);for(let y=0;y<84;y+=12)for(let X=(y/12)%2;X<W0;X+=2)P(bands[Math.min(6,y/12+1)],X,y+10,1,2);
  for(const s2 of stars)if(Math.sin(t*1.3+s2[2])>-0.4)P(s2[2]>4?'#fcfcfc':'#a0a0b4',s2[0],s2[1]);
  const mx=246,my=26;for(let yy=-13;yy<=13;yy++){const hw=Math.round(Math.sqrt(169-yy*yy));P('#fcf0d0',mx-hw,my+yy,hw*2,1)}P('#e8d0a0',mx-6,my-5,5,4);P('#e8d0a0',mx+3,my+2,6,5);P('#e8d0a0',mx-2,my+7,3,2);P('#fcfcfc',mx-9,my-9,5,2);
  for(let i=0;i<4;i++){const cx=((t*(3+i)+i*97)%(W0+120))-60,cy=14+i*11;P('rgba(28,16,48,.75)',cx,cy,56-i*6,4);P('rgba(28,16,48,.75)',cx+8,cy-3,30,3);P('rgba(52,32,92,.6)',cx+4,cy+4,40,2)}
  const roofs=(R2,col,lit,sm)=>{for(const b of R2.a){const top=R2.y0-b.h;P(col,b.x,top,b.w,H0-top);for(let i=0;i<6;i++)P(col,b.x+i,top-6+i,b.w-i*2>0?b.w-i*2:1,1);if(b.spire){P(col,b.x+(b.w>>1)-1,top-18,3,14);P(col,b.x+(b.w>>1),top-23,1,5)}
    if(b.ch){P(col,b.x+3,top-9,4,6);if(sm)for(let k=0;k<5;k++){const u=((t*0.35+k*0.2+b.x*0.01)%1);x.globalAlpha=(1-u)*0.5;P('#a0a0b4',b.x+3+Math.sin(u*5+b.x)*3+u*6,top-11-u*22,3+u*3,3);x.globalAlpha=1}}
    for(const w of b.win){const on=Math.sin(t*0.22+w[2])>-0.2;P(on?lit:'#0c0c14',b.x+w[0],top+w[1],2,3);if(on&&lit==='#f8d048')P('#fcec98',b.x+w[0],top+w[1],1,1)}}};
  roofs(far,'#1c1030','#e0a830',0);P('rgba(140,32,96,.18)',0,70,W0,10);roofs(mid,'#101018','#f8d048',1);
  const lx=((t*9)%(W0+40))-20;P('#f8d048',lx,104,2,2);x.globalAlpha=0.25;P('#f8d048',lx-4,100,10,10);x.globalAlpha=1;P('#0c0c14',lx-2,102,2,6);
  for(let X=0;X<W0;X++){const y=98+Math.round(Math.abs(((X+40)%160)-80)*0.16);P('#4a2c10',X,y,1,H0-y);P('#b08050',X,y,1,1);P('#8c6034',X,y+1,1,1);if(X%4===0)P('#6c4420',X,y+3,3,1);if((X+2)%4===0)P('#6c4420',X,y+6,3,1);if(X%4===0)P('#2c1808',X,y+9,3,1);if((X+y)%7===0)P('#b08050',X,y+4,1,1)}
  {const px2=132,py=98+Math.round(Math.abs(((px2+40)%160)-80)*0.16);P('#0c0c14',px2,py-30,2,30);P('#0c0c14',px2-3,py-34,8,2);P('#2c1808',px2-2,py-32,6,6);P(Math.sin(t*9)>-0.8?'#f8d048':'#e0a830',px2-1,py-31,4,4);P('#fcec98',px2,py-30,2,2);for(let r=26;r>4;r-=6){x.globalAlpha=0.06;x.fillStyle='#f8d048';x.beginPath();x.ellipse(px2+1,py-28,r,r,0,0,Math.PI*2);x.fill()}x.globalAlpha=0.16;x.fillStyle='#f8d048';x.beginPath();x.ellipse(px2+1,py+3,26,5,0,0,Math.PI*2);x.fill();x.globalAlpha=1}
  P('#0c0c14',196,80,10,20);P('#2c1808',195,78,12,3);for(let k=0;k<5;k++){const u=((t*0.3+k*0.2)%1);x.globalAlpha=(1-u)*0.55;P('#cfcfe0',198+Math.sin(u*6)*4+u*8,76-u*30,4+u*4,4);x.globalAlpha=1}
  const fr=set.r[(t%7)>6?22:(t%5)>4.8?7:10],hx=96,hy=98+Math.round(Math.abs(((hx+40)%160)-80)*0.16)+1;x.drawImage(fr,hx-fr.width,hy-fr.height*2+2,fr.width*2,fr.height*2);
  const cat=((t*14)%(W0+80))-40,cy2=98+Math.round(Math.abs(((cat+40)%160)-80)*0.16);P('#0c0c14',cat,cy2-4,6,3);P('#0c0c14',cat+5,cy2-6,3,3);P('#0c0c14',cat-2,cy2-6+(Math.floor(t*4)%2),1,3);P('#f8d048',cat+6,cy2-5,1,1);
  for(const f of flakes){const fy=(f[1]+t*f[2])%H0,fx=(f[0]+Math.sin(t*0.8+f[3])*6+W0)%W0;P(f[2]>12?'#fcfcfc':'#a0a0b4',fx,fy)}
  requestAnimationFrame(draw)};draw()}
{const _st=showTitle;showTitle=function(){_st();try{titleScene()}catch(e){}}}
