// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= STATE
let mode='menu',G=null,N=null,P=null,tipsSeen={},TR=null;
const cam={x:0,y:0,fx:0,fy:0};
const st=k=>(G.stats[k]||0)+((G.setB&&G.setB[k])||0);
const ic=id=>(G&&G.items[id])||0;
const hasT=id=>!!(G&&G.tal.includes(id));
const visMul=()=>clamp(1-st('stealth')/100,0.22,1.6);
const noiseMul=()=>clamp(1-st('silence')/100,0.15,2)*(curse('creak')?1.5:1);
const spdMul=()=>clamp(1+st('speed')/100,0.5,2)*(curse('lead')?1-Math.min(0.3,G.carried/500):1);
const finMul=()=>Math.max(0.3,1+st('finesse')/100);
const greedMul=()=>Math.max(0.2,1+st('greed')/100);
const cdMul=()=>1/Math.max(0.3,1+st('gadget')/100);
const rngMul=()=>Math.max(0.4,1+st('range')/100);
const maxHp=()=>chCap(Math.max(1,Math.round(st('maxHp')+(G&&G.diff?DIFF[G.diff].hp:0)+hideLv('bunks'))));
const torchMul=()=>Math.max(0.4,1-0.18*ic('crystal'));
const susMul=()=>(chm('sus')||1)*(stk(1)?1.1:1)*(ic('mirror')?0.85:1)*(curse('watch')?1.3:1)*(G&&G.diff?DIFF[G.diff].sus:1);
const alvNow=()=>N.alarm>=100?3:N.alarm>=67?2:N.alarm>=34?1:0;
const riskMul=()=>1+0.15*alvNow();
const xpNeed=()=>Math.round((G.lvl+4)**2*1.2);
const awake=()=>N.guards.filter(g=>g.ko<=0&&g.sleep<=0);
const curse=id=>N&&N.curse===id;
const lvC=id=>G.cl[id]||0;
function baseMult(){return 1+(hasT('mask')?0.5:0)+(hasT('empty')?0.3*Math.max(0,6-G.gadgets.length):0)}

function makeG(ci){
 const ch=CHARS[ci];
 const g={ci,ch,wave:1,stats:{maxHp:10,speed:0,stealth:0,silence:0,finesse:0,greed:0,gadget:0,range:0,armor:0,dodge:0,luck:0,fence:0,regen:0},setB:{},setC:{},f:Object.assign({},ch.f),gadgets:[],items:{},tal:[],cl:{},bank:0,carried:0,mult:1,xp:0,lvl:0,pendingLv:0,crates:[],tot:{gold:0,picks:0,kos:0,spotted:0,ghosts:0,best:0},offers:null,cards:null,lock:[0,0,0,0],reroll:1,cloakCd:0,hp:10,curses:{},journal:[],flags:{}};
 for(const k in ch.m)g.stats[k]+=ch.m[k];
 for(const id of ch.start)g.gadgets.push({id,t:0,cd:1.5});
 const pool=CURSES.map(c=>c.id).sort(()=>R()-.5);g.curses={3:pool[0],6:pool[1],9:pool[2]};
 return g;
}
function recalcSet(){G.setB={};const c={};for(const g of G.gadgets){const k=GD[g.id].cls;c[k]=(c[k]||0)+1}for(const k in c){const lv=c[k]>=4?1:c[k]>=2?0:-1;if(lv>=0)for(const s in SETB[k][lv])G.setB[s]=(G.setB[s]||0)+SETB[k][lv][s]}G.setC=c}

// ================= geometry
function segRect(x1,y1,x2,y2,o){
 if(Math.max(x1,x2)<o.x||Math.min(x1,x2)>o.x+o.w||Math.max(y1,y2)<o.y||Math.min(y1,y2)>o.y+o.h)return -1;
 const dx=x2-x1,dy=y2-y1;let t0=0,t1=1,p,q,t;
 for(let i=0;i<4;i++){if(i===0){p=-dx;q=x1-o.x}else if(i===1){p=dx;q=o.x+o.w-x1}else if(i===2){p=-dy;q=y1-o.y}else{p=dy;q=o.y+o.h-y1}
  if(p===0){if(q<0)return -1}else{t=q/p;if(p<0){if(t>t1)return -1;if(t>t0)t0=t}else{if(t<t0)return -1;if(t<t1)t1=t}}}
 return t0;
}
function segCircle(x1,y1,x2,y2,cx,cy,r){const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy;let t=l2?((cx-x1)*dx+(cy-y1)*dy)/l2:0;t=clamp(t,0,1);return D(x1+dx*t,y1+dy*t,cx,cy)<r}
function los(x1,y1,x2,y2,smoke){for(const o of N.obs)if(!o.nolos&&segRect(x1,y1,x2,y2,o)>=0)return false;if(smoke)for(const s of N.smokes)if(segCircle(x1,y1,x2,y2,s.x,s.y,s.r*Math.min(1,s.t/0.6+0.3)))return false;return true}
function clearWalk(x1,y1,x2,y2){for(const o of N.obsI)if(segRect(x1,y1,x2,y2,o)>=0)return false;return true}
function ptBlocked(x,y,m){if(x<BW+m||y<BW+m||x>W-BW-m||y>H-BW-m)return true;for(const o of N.obs)if(x>o.x-m&&x<o.x+o.w+m&&y>o.y-m&&y<o.y+o.h+m)return true;return false}
function rectOv(a,b,m){return a.x<b.x+b.w+m&&a.x+a.w+m>b.x&&a.y<b.y+b.h+m&&a.y+a.h+m>b.y}
function collide(e){const r=e.r;for(const o of N.obs){const cx=clamp(e.x,o.x,o.x+o.w),cy=clamp(e.y,o.y,o.y+o.h);const dx=e.x-cx,dy=e.y-cy,d2=dx*dx+dy*dy;if(d2<r*r){if(d2>1e-4){const d=Math.sqrt(d2);e.x=cx+dx/d*r;e.y=cy+dy/d*r}else{const l=e.x-o.x,rr=o.x+o.w-e.x,t=e.y-o.y,b=o.y+o.h-e.y,m=Math.min(l,rr,t,b);if(m===l)e.x=o.x-r;else if(m===rr)e.x=o.x+o.w+r;else if(m===t)e.y=o.y-r;else e.y=o.y+o.h+r}}}e.x=clamp(e.x,BW+r,W-BW-r);e.y=clamp(e.y,BW+r,H-BW-r)}

// ================= pathfinding
const NB=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const cellAt=(x,y)=>clamp(Math.floor(y/CELL),0,GH-1)*GW+clamp(Math.floor(x/CELL),0,GW-1);
function nearFree(c){if(!N.grid[c])return c;const cx=c%GW,cy=(c/GW)|0;for(let r=1;r<6;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const i=ny*GW+nx;if(!N.grid[i])return i}return -1}
function astar(s,t){
 const n=GW*GH,gs=new Float32Array(n).fill(1e9),came=new Int32Array(n).fill(-1),cl=new Uint8Array(n);
 const hx=t%GW,hy=(t/GW)|0,h=i=>{const dx=Math.abs(i%GW-hx),dy=Math.abs(((i/GW)|0)-hy);return dx+dy-0.586*Math.min(dx,dy)};
 const hp=[];const push=(f,i)=>{hp.push([f,i]);let k=hp.length-1;while(k>0){const p=(k-1)>>1;if(hp[p][0]<=hp[k][0])break;const tmp=hp[p];hp[p]=hp[k];hp[k]=tmp;k=p}};
 const pop=()=>{const top=hp[0],last=hp.pop();if(hp.length){hp[0]=last;let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<hp.length&&hp[l][0]<hp[m][0])m=l;if(r<hp.length&&hp[r][0]<hp[m][0])m=r;if(m===k)break;const tmp=hp[m];hp[m]=hp[k];hp[k]=tmp;k=m}}return top};
 gs[s]=0;push(h(s),s);
 while(hp.length){const c=pop()[1];if(c===t)break;if(cl[c])continue;cl[c]=1;const cx=c%GW,cy=(c/GW)|0;
  for(let k=0;k<8;k++){const dx=NB[k][0],dy=NB[k][1],nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const ni=ny*GW+nx;if(N.grid[ni]||cl[ni])continue;if(dx&&dy&&(N.grid[cy*GW+nx]||N.grid[ny*GW+cx]))continue;const ng=gs[c]+(dx&&dy?1.414:1);if(ng<gs[ni]){gs[ni]=ng;came[ni]=c;push(ng+h(ni),ni)}}}
 if(s!==t&&came[t]<0)return null;const out=[];let c=t;while(c!==s&&c>=0){out.push(c);c=came[c]}out.reverse();return out;
}
function findPath(sx,sy,tx,ty){
 const s=nearFree(cellAt(sx,sy)),t=nearFree(cellAt(tx,ty));if(s<0||t<0)return[];
 const cells=astar(s,t);if(!cells)return[];
 const pts=cells.map(c=>({x:(c%GW)*CELL+CELL/2,y:((c/GW)|0)*CELL+CELL/2}));if(!ptBlocked(tx,ty,12))pts.push({x:tx,y:ty});
 const out=[];let cx=sx,cy=sy,i=0;while(i<pts.length){let j=Math.min(pts.length-1,i+10);while(j>i&&!clearWalk(cx,cy,pts[j].x,pts[j].y))j--;out.push(pts[j]);cx=pts[j].x;cy=pts[j].y;i=j+1}
 return out;
}
function randomFreePoint(near,maxD){for(let i=0;i<40;i++){const c=pick(N.free);const x=(c%GW)*CELL+CELL/2+rnd(-8,8),y=((c/GW)|0)*CELL+CELL/2+rnd(-8,8);if(!near||D(x,y,near.x,near.y)<maxD)return{x,y}}return near?{x:near.x,y:near.y}:{x:W/2,y:H/2}}

// ================= night generation
function mkGuard(type,x,y){const g0=mkGuard0(type,x,y);if(type==='dog'){const ti=N?N.ti:0;g0.breed=pick(ti===0?['hound','shepherd']:ti===1?['mastiff','shepherd']:['wolf','shepherd']);if(g0.breed==='mastiff'){g0.maxHp+=1;g0.hp+=1}g0.smell*=1.3;g0.idleA=null}if(g0.skin.includes('_orc')){g0.maxHp+=2;g0.hp+=2;g0.sp*=0.9;g0.orc=1}if(g0.skin.includes('_gob')){g0.maxHp=Math.max(1,g0.maxHp-1);g0.hp=g0.maxHp;g0.sp*=1.12;g0.gob=1}return g0}
function mkGuard0(type,x,y){const t=GT[type];return{skin:guardSkin(type),type,x,y,r:t.r,fov:t.fov,range:t.range,sp:t.sp||0,sc:t.sc||0,smell:t.smell||0,lantern:t.lantern||0,shout:t.shout||220,purse:t.purse?Math.round(t.purse*(6+G.wave*1.6)):0,dir:R()*TAU,wantDir:0,state:'patrol',sus:0,path:null,wait:rnd(0,1.5),ko:0,sleep:0,hitCd:0,seenT:9,lastSeen:{x,y},pick:0,pickCd:0,repT:0,iconT:0,icon:'',stun:0,baseDir:R()*TAU,lookBase:0,ph:R()*10,boss:type==='boss',stuck:0,searchT:0,susT:0,inv:{x,y},lure:null,found:false,coolT:0,anim:0,mv:false,px:x,py:y,maxHp:{guard:3,dog:2,lamp:3,eye:0,captain:5,boss:10}[type]??(t.hp||3),hp:{guard:3,dog:2,lamp:3,eye:0,captain:5,boss:10}[type]??(t.hp||3),doze:0,trip:0,spin:0,flash:0,sayT:rnd(4,14),down:false,chat:null}}
function waveGuards(w){const L=[];const n=Math.max(2,Math.min(13,3+Math.floor(w*0.85))+(G.f.extraGuard||0)+(G.diff?DIFF[G.diff].guards:0));const dogP=curse('dogs')?0.5:0.2;for(let i=0;i<n;i++){let t='guard';const r=R();if((w>=2||curse('dogs'))&&r<dogP)t='dog';else if(w>=3&&r<dogP+0.25)t='lamp';L.push(t)}if(G.noDogs)for(let i=0;i<L.length;i++)if(L[i]==='dog')L[i]='guard';if(w>=5)L.push('eye');if(w>=8)L.push('eye');if(w>=6)L.push('captain');if(w>=10)L.push('captain');if(w===12)L.push('boss');return cityGuards(heistGuards(L))}
function genNight(){
 const w=G.wave,lk=nightLook(w),ti=lk.ti,th=THEMES[ti];
 N={th,ti,city:lk.city,under:lk.under,mis:lk.mis,obs:[],obsI:[],bushes:[],patches:[],torches:[],guards:[],loot:[],chests:[],smokes:[],decoys:[],moss:[],proj:[],parts:[],amb:[],noises:[],texts:[],candles:[],ghosts:[],time:0,alarm:0,alv:0,alvMax:0,dawn:0,st:{gold:0,picks:0,kos:0,spotted:0,gems:0,chests:0,banked:0,torches:0,bestMult:0,cursed:0},coinT:0,gemT:2,ratT:9,msg:null,tip:null,heart:0,hasHeart:false,bell:false,swUsed:false,prayerUsed:false,shake:0,objDone:false,danger:0,cash:null,earT:0,coinN:0,crit:[],bubbles:[],swings:[],markT:6,flyT:4,gusts:[],gustT:2,leaves:[],tufts:[]};
 N.curse=G.curses[w]||null;
 N.dur=(G.diff?DIFF[G.diff].time:0)+(w===12?180:0)+4*hideLv('clock')+(w===12?0:1)*Math.round((Math.min(86+w*4,120)+5*ic('hourglass'))*(curse('short')?0.75:1));
 const HC=[[44,44],[W-154,44],[44,H-154],[W-154,H-154]];const hc=pick(HC);N.hide={x:hc[0],y:hc[1],w:110,h:110};
 const hcx=N.hide.x+55,hcy=N.hide.y+55;
 if(N.under)underPlan();else if(N.city)streetPlan();else{worldObstacles(ti);if(planD()==='graves')graveProps()}
 let tries=0;const want=N.city||N.under?0:ri(22,28);
 while(N.obs.filter(q=>!q.tomb).length<want&&tries++<900){
  let o;const t=R();
  if(t<0.38){const s=ri(44,66);o={x:rnd(90,W-90-s)|0,y:rnd(110,H-90-s)|0,w:s,h:s,k:'p'}}
  else if(t<0.68){const hor=R()<.5,l=ri(140,300);o=hor?{x:rnd(90,W-90-l)|0,y:rnd(110,H-116)|0,w:l,h:26,k:'w'}:{x:rnd(90,W-116)|0,y:rnd(110,H-90-l)|0,w:26,h:l,k:'w'}}
  else{const s=ri(34,42);o={x:rnd(90,W-90-s*2)|0,y:rnd(110,H-90-s*2)|0,w:s*(R()<.5?2:1),h:s*(R()<.5?2:1),k:'c'}}
  o.x&=~1;o.y&=~1;o.w&=~1;o.h&=~1;if(rectOv(o,N.hide,80))continue;if(N.obs.some(q=>rectOv(o,q,q.tomb&&q.tomb!==9?26:66)))continue;N.obs.push(o);
 }
 if(ti===0)for(const o of N.obs)if(o.k==='p'){const s=Math.round(o.w*0.45)&~1;o.x+=((o.w-s)>>1)&~1;o.y+=((o.h-s)>>1)&~1;o.w=s;o.h=s;o.tree=1;o.apple=R()<0.45;o.autumn=!o.apple&&R()<0.2}
 for(const o of N.obs)if(!o.noRock&&!o.tree&&o.k==='c'&&(ti===0?R()<0.55:ti===2?R()<0.25:false))o.rock=1;
 N.obsI=N.obs.map(o=>({x:o.x-14,y:o.y-14,w:o.w+28,h:o.h+28}));
 for(const o of N.obs){o.spr=paintObstacle(o,ti);if(!o.rock&&!o.tree&&!o.house&&!o.stall&&!o.water&&!o.mass&&!o.fur&&!o.tomb&&!(N.city&&(o.k==='c'||o.k==='h')))quantC(o.spr.c)}
 const tor=[];
 if(N.under)for(const p of N.up.lamps)tor.push(p);else if(N.city)for(const p of N.sp.lamps)tor.push(p);else for(const o of N.obs){if(o.tree||R()>(ti===1?0.42:0.55))continue;const s=ri(0,3);let p;if(s===0)p={x:o.x+o.w/2,y:o.y-10};else if(s===1)p={x:o.x+o.w/2,y:o.y+o.h+12};else if(s===2)p={x:o.x-10,y:o.y+o.h/2};else p={x:o.x+o.w+10,y:o.y+o.h/2};if(!ptBlocked(p.x,p.y,4))tor.push(p)}
 for(let x=rnd(160,260);x<W-120;x+=rnd(240,360)){tor.push({x,y:BW+6,wall:1});tor.push({x:x+rnd(-60,60),y:H-BW-8})}
 for(let y=rnd(200,300);y<H-140;y+=rnd(260,380)){tor.push({x:BW+8,y});tor.push({x:W-BW-8,y:y+rnd(-40,40)})}
 for(const p of tor.sort(()=>R()-.5)){if(N.torches.length>=(N.city?15:13))break;if(D(p.x,p.y,hcx,hcy)<230)continue;if(N.torches.some(q=>D(p.x,p.y,q.x,q.y)<170))continue;N.torches.push({x:Math.round(p.x),y:Math.round(p.y),rad:rnd(175,235),out:0,ph:R()*10,wall:!!p.wall,lamp:p.lamp,brazier:p.brazier})}
 const nb=(N.city?10:[13,6,7][ti])+ri(0,3)+(pmod('bush')||0);tries=0;
 while(N.bushes.length<nb&&tries++<600){const b=N.city?cityBush():{x:rnd(80,W-80)|0,y:rnd(80,H-80)|0,r:rnd(28,40)|0};if(ptBlocked(b.x,b.y,0))continue;if(N.obs.some(o=>D(b.x,b.y,clamp(b.x,o.x,o.x+o.w),clamp(b.y,o.y,o.y+o.h))<b.r+10))continue;if(D(b.x,b.y,hcx,hcy)<130)continue;if(N.bushes.some(q=>D(b.x,b.y,q.x,q.y)<(b.r+q.r)*0.9))continue;b.spr=N.under?paintHide(b):ti===0||N.city?bushVar(b):quantC(paintBush(b,ti));b.sway=R()*6;N.bushes.push(b)}
 for(let i=0,n=ri(3,6);i<n;i++)N.patches.push({k:'gravel',x:rnd(120,W-120)|0,y:rnd(120,H-120)|0,r:rnd(55,95)|0});
 for(let i=0,n=ri(2,3);i<n;i++){const w2=rnd(120,240)*(N.city?0.55:1)|0,h2=rnd(70,130)*(N.city?0.6:1)|0;N.patches.push({k:'carpet',x:rnd(100,W-100-w2)|0,y:rnd(100,H-100-h2)|0,w:w2,h:h2})}
 N.grid=new Uint8Array(GW*GH);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=i*CELL+CELL/2,y=j*CELL+CELL/2;if(x<BW+14||y<BW+14||x>W-BW-14||y>H-BW-14||N.obs.some(o=>x>o.x-15&&x<o.x+o.w+15&&y>o.y-15&&y<o.y+o.h+15))N.grid[j*GW+i]=1}
 const reach=new Uint8Array(GW*GH),q=[nearFree(cellAt(hcx,hcy))];reach[q[0]]=1;
 while(q.length){const c=q.pop(),cx=c%GW,cy=(c/GW)|0;for(let k=0;k<4;k++){const nx=cx+NB[k][0],ny=cy+NB[k][1];if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const ni=ny*GW+nx;if(N.grid[ni]||reach[ni])continue;reach[ni]=1;q.push(ni)}}
 N.free=[];for(let i=0;i<GW*GH;i++){if(!reach[i])continue;const x=(i%GW)*CELL+CELL/2,y=((i/GW)|0)*CELL+CELL/2;if(x>N.hide.x-30&&x<N.hide.x+N.hide.w+30&&y>N.hide.y-30&&y<N.hide.y+N.hide.h+30)continue;N.free.push(i)}
 for(const t of waveGuards(w)){
  let p=null;for(let k=0;k<60;k++){const c=pick(N.free);const x=(c%GW)*CELL+CELL/2,y=((c/GW)|0)*CELL+CELL/2;if(D(x,y,hcx,hcy)>(t==='boss'?700:430)&&!N.guards.some(g=>D(g.x,g.y,x,y)<80)){p={x,y};break}}
  if(!p)p=randomFreePoint(null);const g=mkGuard(t,p.x,p.y);if(t==='eye'){g.baseDir=Math.atan2(H/2-p.y,W/2-p.x)+rnd(-.6,.6);g.dir=g.baseDir}N.guards.push(g);
 }
 const nc=2+(w>=4?1:0)+(w>=8?1:0)+ic('key')+heistChests();
 for(let i=0;i<nc;i++){for(let k=0;k<60;k++){const c=pick(N.free);const x=(c%GW)*CELL+CELL/2,y=((c/GW)|0)*CELL+CELL/2;if(D(x,y,hcx,hcy)>300&&!N.chests.some(o=>D(o.x,o.y,x,y)<200)){N.chests.push({x,y,prog:0,open:false,nT:0,openT:0});break}}}
 for(let i=0;i<18;i++)spawnCoin();
 for(let i=0;i<ri(3,5);i++){const p=randomFreePoint(null);N.crit.push({k:'rat',x:p.x,y:p.y,tx:p.x,ty:p.y,wait:rnd(0,3),vx:0,anim:0,r:3,sayT:rnd(5,20)})}
 for(let i=0;i<ri(4,6);i++){const p=randomFreePoint(null);N.crit.push({k:'mouse',x:p.x,y:p.y,tx:p.x,ty:p.y,wait:rnd(0,3),vx:0,anim:0,r:2,sayT:rnd(5,20)})}
 N.grain=[];N.shrooms=[];N.flockT=0;

 if(ti===0)for(let i=0;i<ri(3,5);i++){const p=randomFreePoint(null);N.crit.push({k:'wisp',x:p.x,y:p.y,hx:p.x,hy:p.y,ph:R()*6,r:2,sayT:rnd(8,20),fol:0,trail:[]})}
 for(let f=0;f<(ti===0?1:2);f++)spawnFlock(ti===0?'sparrow':'pigeon');
 for(let i=0;i<34;i++){const o=R()<0.7&&N.obs.length?pick(N.obs):null;let x,y;if(o){x=o.x+rnd(-4,o.w+4);y=o.y+o.h+rnd(2,8)}else{x=rnd(BW+14,W-BW-14);y=R()<0.5?BW+rnd(14,22):rnd(BW+30,H-BW-20)}if(ptBlocked(x,y,6))continue;const n=ri(1,3),kind=ti===1?'brown':ti===2?'fae':(R()<0.55?'red':'fae');for(let j=0;j<n;j++)N.shrooms.push({x:Math.round(x+rnd(-8,8)),y:Math.round(y+rnd(-3,3)),k:kind,ph:R()*6,sp:0})}
 for(let c2=0;c2<(ti===2?1:2);c2++)if(c2===0||ti<2){const p=randomFreePoint(null);N.crit.push({k:'cat',x:p.x,y:p.y,tx:p.x,ty:p.y,wait:2,vx:0,anim:0,r:5,sit:0,follow:0,sayT:rnd(6,15)})}
 if(false){const p=randomFreePoint(null);N.crit.push({k:'cat',x:p.x,y:p.y,tx:p.x,ty:p.y,wait:2,vx:0,anim:0,r:5,sit:0,follow:0,sayT:rnd(6,15)})}
 for(let i=0;i<(N.city||N.under?70:460);i++){const x=rnd(BW+10,W-BW-10)|0,y=rnd(BW+30,H-BW-10)|0;if(!ptBlocked(x,y,10))N.tufts.push({x,y,h:ri(2,4),ph:R()*6})}
 const pet=ti===0?'sheep':ti===1?'pig':null;if(pet)for(let i=0;i<ri(2,3);i++){const p=randomFreePoint(null);N.crit.push({k:pet,x:p.x,y:p.y,tx:p.x,ty:p.y,wait:rnd(0,3),vx:0,anim:0,r:7,eat:0,sayT:rnd(6,20),shorn:0,run:0})}
 for(let i=0;i<(ti===2?4:ti===0?2:0);i++){const p=randomFreePoint(null);N.crit.push({k:'crow',x:p.x,y:p.y,r:3,peck:0,sayT:rnd(8,20)})}
 if(ti===0)for(let i=0;i<3;i++){const p=randomFreePoint(null);N.crit.push({k:'frog',x:p.x,y:p.y,wait:rnd(1,4),hop:0,hx:0,hy:0,r:3,sayT:rnd(8,25)})}
 if(ic('eclipse'))for(const t of N.torches)t.out=12;
 const pool=OBJ.filter(o=>!o.need||G.gadgets.some(g=>g.id===o.need));
 N.obj=w<12?(()=>{const o=pick(pool);return{o,n:o.f(w)}})():null;
 P={x:hcx,y:hcy,r:11,face:Math.PI/2,sneak:false,dashT:0,dashCd:0,ddx:0,ddy:0,inv:0,invis:0,stepT:0,light:0,vis:0,inBush:false,inHide:true,moving:false,kx:0,ky:0,regAcc:0,pickT:null,anim:0,wasHide:true,hitCd:0,sayT:rnd(15,30)};
 G.mult=baseMult();
 cam.x=cam.fx=P.x;cam.y=cam.fy=P.y;
 if(N.under==='in')N.patches=[];buildFloor();worldGen();heistNight();cityNight();
}
function spawnCoin(){const c=pick(N.free);if(c===undefined)return;const silver=hasT('moon')&&(++N.coinN%8===0);N.loot.push({k:silver?'silver':'coin',v:(1+Math.floor(G.wave/4)+lvC('coin'))*(silver?5:1),x:(c%GW)*CELL+CELL/2+rnd(-14,14),y:((c/GW)|0)*CELL+CELL/2+rnd(-14,14),t:0,vx:0,vy:0,r:4,ph:R()*4})}
function spawnGem(){const lit=N.torches.filter(t=>t.out===0);if(!lit.length||N.loot.filter(l=>l.k==='gem').length>=10)return;for(let k=0;k<12;k++){const t=pick(lit),a=R()*TAU,d=rnd(26,90);const x=t.x+Math.cos(a)*d,y=t.y+Math.sin(a)*d;if(!ptBlocked(x,y,8)){N.loot.push({k:'gem',v:4+G.wave+3*lvC('gem'),x,y,t:0,vx:0,vy:0,r:4,hue:pick([NC.mint,NC.pink,NC.cyan,NC.gold]),ph:R()*4});return}}}
function mkNoise(seed){const T=new Float32Array(4096);let sd=seed||1;for(let i=0;i<4096;i++){sd=(sd*16807)%2147483647;T[i]=sd/2147483647}const h=(a,b)=>T[((a*73856093)^(b*19349663))&4095];return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return lerp(lerp(h(xi,yi),h(xi+1,yi),u),lerp(h(xi,yi+1),h(xi+1,yi+1),u),v)}}
function buildFloor(){
 const FW=W/2,FH=H/2,c=mkC(FW,FH),f=c.getContext('2d'),ti=N.ti;SEED=G.wave*977+13;
 const nz=mkNoise(G.wave*131+7),nz2=mkNoise(G.wave*71+3),id=f.createImageData(FW,FH),d=id.data;
 const fbm=(x,y)=>nz(x/38,y/38)*0.55+nz(x/13,y/13)*0.3+nz2(x/4.5,y/4.5)*0.15;
 const put=(i,c)=>{d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255};
 if(N.under)underFloor(d,FW,FH,fbm,nz,nz2);else if(N.city)streetFloor(d,FW,FH,fbm,nz,nz2);else if(ti===0){
  // ścieżki: łamane między bramami + plamy ziemi, z poszarpanym brzegiem
  const paths=[];const way=(x0,y0,x1,y1)=>{let x=x0,y=y0;const pts=[[x,y]];for(let i=0;i<14;i++){x=lerp(x0,x1,(i+1)/14)+(srnd()-0.5)*60;y=lerp(y0,y1,(i+1)/14)+(srnd()-0.5)*60;pts.push([x,y])}paths.push(pts)};
  way(0,FH/2,FW,FH/2);way(FW/2,0,FW/2,FH);
  const segD=(px2,py2,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy;let t=((px2-a[0])*dx+(py2-a[1])*dy)/l2;t=clamp(t,0,1);return Math.hypot(px2-a[0]-dx*t,py2-a[1]-dy*t)};
  const mask=new Uint8Array(FW*FH);
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){let dm=1e9;for(const p of paths)for(let k=0;k<p.length-1;k++){const dd=segD(x,y,p[k],p[k+1]);if(dd<dm)dm=dd;if(dm<4)break}const blob=nz(x/60+9,y/60+9)*0.7+nz2(x/18,y/18)*0.3;const edge=nz2(x/3,y/3)*5;if(dm<9+edge||blob>0.66)mask[y*FW+x]=1}
  const GD0=[[24,82,18],[36,108,26],[50,128,34]],GB=[90,168,56],GDk=[18,66,14],DB=[[104,66,30],[132,88,42],[156,108,54]];
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=(y*FW+x)*4,t=fbm(x,y),r=srnd();
   if(mask[y*FW+x]){let nb=0;for(const [ox,oy] of [[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]]){const xx=x+ox,yy=y+oy;if(xx>=0&&yy>=0&&xx<FW&&yy<FH&&!mask[yy*FW+xx])nb++}
    if(nb>0&&r<0.55)put(i,r<0.25?GB:GD0[1]);else if(nb>0)put(i,[70,42,18]);else put(i,r<0.015?[190,170,140]:r<0.03?[60,36,16]:DB[t<0.45?0:t<0.6?1:2])}
   else put(i,r<0.035?GB:r<0.06?GDk:GD0[t<0.44?0:t<0.6?1:2])}
 }else if(ti===1){
  // bruk z pęknięciami (Voronoi)
  const CS=9,cg=[];for(let j=0;j<=FH/CS+1;j++)for(let i=0;i<=FW/CS+1;i++)cg.push([i*CS+srnd()*CS,j*CS+srnd()*CS,[[110,78,50],[96,68,44],[122,88,56],[88,62,40]][srnd()*4|0]]);const CW=Math.floor(FW/CS)+2;
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=(y*FW+x)*4,ci=Math.floor(x/CS),cj=Math.floor(y/CS);let d1=1e9,d2=1e9,best=null;for(let oj=-1;oj<=1;oj++)for(let oi=-1;oi<=1;oi++){const k=(cj+oj)*CW+(ci+oi);const p=cg[k];if(!p)continue;const dd=Math.hypot(x-p[0],y-p[1]);if(dd<d1){d2=d1;d1=dd;best=p}else if(dd<d2)d2=dd}
   const mud=nz(x/30,y/30)>0.66,t=fbm(x,y);if(d2-d1<1.1)put(i,[46,30,18]);else{const b=best[2],k=1+(t-0.5)*0.25-(d1>CS*0.55?0.08:0);let col=[b[0]*k,b[1]*k,b[2]*k];if(mud)col=[col[0]*0.7,col[1]*0.7,col[2]*0.65];if(d2-d1<2.2&&y%2)col=[col[0]*0.85,col[1]*0.85,col[2]*0.85];put(i,col.map(Math.round))}}
 }else{
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=(y*FW+x)*4,sx=Math.floor(x/16),sy=Math.floor(y/12),ox=(sy%2)*8,mx=(x+ox)%16,my=y%12,t=fbm(x,y);
   const seam=mx===0||my===0;const tint=((sx*7+sy*13)%5)/5;
   if(seam)put(i,nz(x/9,y/9)>0.62?[48,86,40]:[34,34,44]);else{const base=[96+tint*16,100+tint*14,116+tint*10],k=0.86+t*0.3-(mx===15||my===11?0.12:0)+(mx===1||my===1?0.08:0);put(i,base.map(v=>Math.round(v*k)))}}
 }
 f.putImageData(id,0,0);if(N.city)streetDecals(f);if(N.under)interiorDecals(f);
 for(const p of N.patches){
  const X=p.x>>1,Y=p.y>>1;
  if(p.k==='carpet'){const w=p.w>>1,h=p.h>>1;
   if(N.under){if(N.under==='cave')strawPatch(f,X,Y,w,h)}else if(N.city)strawPatch(f,X,Y,w,h);else if(ti===0){for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=Math.min(x,y,w-x,h-y);if(e<3&&srnd()>e/3)continue;px(f,srnd()<0.3?'#005800':srnd()<0.5?'#006800':'#007800',X+x,Y+y)}}
   else{const base=ti===1?'#a81000':'#4428bc',bord=ti===1?'#f8b800':'#f8d878';px(f,'#000000',X-1,Y-1,w+2,h+2);px(f,base,X,Y,w,h);px(f,bord,X+2,Y+2,w-4,1);px(f,bord,X+2,Y+h-3,w-4,1);px(f,bord,X+2,Y+2,1,h-4);px(f,bord,X+w-3,Y+2,1,h-4);for(let x=X+5;x<X+w-5;x+=5)for(let y=Y+5;y<Y+h-5;y+=5){px(f,shadeHex(base,0.3),x,y+1,1,1);px(f,shadeHex(base,0.3),x+1,y,1,1);px(f,shadeHex(base,0.3),x+2,y+1,1,1);px(f,shadeHex(base,0.3),x+1,y+2,1,1)}for(let x=X;x<X+w;x+=2){px(f,'#fce0a8',x,Y-2,1,1);px(f,'#fce0a8',x,Y+h+1,1,1)}}
  }else{const r=p.r>>1;const bed=ti===0?['#6a5434','#7c6440','#8c7450']:ti===1?['#5a4c40','#6a5a4c','#7a6a58']:['#4c4c5c','#5c5c6c','#6c6c7c'];
   for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const e=(x*x+y*y)/(r*r);if(e>1||(e>0.72&&srnd()<(e-0.72)*3.2))continue;px(f,bed[srnd()*3|0],X+x,Y+y,1,1)}
   const st=ti===2?['#3c3c4c','#7c7c8c','#a8a8b8','#d8d8e0']:['#3c3428','#7c7468','#a8a094','#d8d0c4'];
   for(let k=0;k<r*3.2;k++){const a=srnd()*TAU,d=Math.sqrt(srnd())*r*0.92;const x=X+Math.cos(a)*d|0,y=Y+Math.sin(a)*d|0,big=srnd()<0.3;
    if(big){px(f,st[0],x,y,3,2);px(f,st[1],x,y,2,2);px(f,st[2],x,y,2,1);px(f,st[3],x,y,1,1)}else{px(f,st[0],x+1,y+1,1,1);px(f,st[srnd()<0.5?1:2],x,y,1,1)}}}
 }
 for(let i=0;i<110;i++){const x=rnd(BW+6,W-BW-10)|0,y=rnd(BW+30,H-BW-10)|0;if(ptBlocked(x,y,6)||(x>N.hide.x-10&&x<N.hide.x+N.hide.w+10&&y>N.hide.y-10&&y<N.hide.y+N.hide.h+10))continue;decor(f,x,y,ti)}
 if(ti===2)for(let i=0;i<14;i++){const x=rnd(BW+20,W-BW-20)|0,y=rnd(BW+40,H-BW-20)|0;if(!ptBlocked(x,y,10)&&D(x,y,N.hide.x+55,N.hide.y+55)>150){N.candles.push({x:x&~1,y:y&~1,n:ri(1,3),ph:R()*6})}}
 const wallB=ti===0?'#7c7c7c':ti===1?'#ac7c00':'#6888fc',wallM=ti===1?'#503000':ti===2?'#4428bc':'#242424',b2=BW>>1;
 brickFace(f,0,0,W/2,b2,wallB,wallM);for(let x=0;x<W/2;x+=8){px(f,shadeHex(wallB,0.3),x,0,4,2);px(f,'#000000',x+4,0,4,2)}
 for(const sx of [[0,b2,b2,H/2-b2],[W/2-b2,b2,b2,H/2-b2],[0,H/2-b2,W/2,b2]])stoneTop(f,sx[0],sx[1],sx[2],sx[3],ti===1?'#7c7c7c':'#545454');
 px(f,'#000000',b2-1,b2,1,H/2-2*b2);px(f,'#000000',W/2-b2,b2,1,H/2-2*b2);px(f,'#000000',b2,H/2-b2,W/2-2*b2,1);
 for(let x=60;x<W/2-50;x+=105){if(Math.abs(x-W/4)<40)continue;const col=['#a81000','#0058f8','#00a800','#940084'][(x/105|0)%4];px(f,'#000000',x-1,0,7,11);px(f,col,x,0,5,9);px(f,shadeHex(col,0.4),x,0,1,9);px(f,col,x,9,2,1);px(f,col,x+3,9,2,1);px(f,'#f8d878',x+1,3,3,2);px(f,'#f8d878',x-1,0,7,1)}
 for(const d of [[W/4-10,0,20,b2],[W/4-10,H/2-b2,20,b2],[0,H/4-10,b2,20],[W/2-b2,H/4-10,b2,20]]){px(f,'#000000',d[0],d[1],d[2],d[3]);for(let i=d[0]+2;i<d[0]+d[2];i+=3)px(f,'#545454',i,d[1],1,d[3]);for(let j=d[1]+2;j<d[1]+d[3];j+=3)px(f,'#545454',d[0],j,d[2],1)}
 const h=N.hide,gx=(h.x>>1)+15,gy=(h.y>>1)+15;px(f,'#000000',gx-1,gy-1,26,26);px(f,'#000000',gx,gy,24,24);for(let i=0;i<24;i+=4){px(f,'#7c7c7c',gx+i,gy,2,24);px(f,'#bcbcbc',gx+i,gy,1,24)}px(f,'#7c7c7c',gx,gy,24,2);px(f,'#7c7c7c',gx,gy+22,24,2);
 for(const o of N.obs)if(o.rock){const fx=o.x/2,fy=o.y/2,fw=o.w/2,fh=o.h/2;for(let i=0;i<40;i++){const a2=srnd()*6.28,dd=Math.max(fw,fh)*0.5+4+srnd()*12;const x=fx+fw/2+Math.cos(a2)*dd|0,y=fy+fh/2+Math.sin(a2)*dd*0.8|0;f.fillStyle=srnd()<0.5?'#585858':'#8c8c8c';f.fillRect(x,y,srnd()<0.3?2:1,1);if(srnd()<0.4){f.fillStyle='#000';f.fillRect(x,y+1,1,1)}}
  if(ti===0){f.fillStyle='rgba(120,80,30,0.55)';f.beginPath();f.ellipse(fx+fw/2,fy+fh/2+2,fw/2+7,fh/2+6,0,0,6.29);f.fill()}}
 // moss creeping from the walls and grass pushing between the stones
 {const id2=f.getImageData(0,0,FW,FH),d2=id2.data,nz=mkNoise(SEED+404,18),nz2=mkNoise(SEED+77,6);
  const mossC=ti===0?[[52,96,40],[66,120,48]]:ti===1?[[56,84,40],[74,104,46]]:[[48,90,64],[64,116,78]];
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const edge=Math.min(x,y,FW-1-x,FH-1-y),wall=Math.max(0,1-(edge-12)/26);const m=nz(x,y)*0.75+wall*(N.city?0.28:0.55)-0.62+nz2(x,y)*0.15-(N.city||N.under?0.22:0);
   if(m>0&&((x+y)&1||m>0.12)){const i=(y*FW+x)*4,cc=mossC[m>0.14?1:0],a=Math.min(1,m*5);d2[i]=d2[i]*(1-a)+cc[0]*a;d2[i+1]=d2[i+1]*(1-a)+cc[1]*a;d2[i+2]=d2[i+2]*(1-a)+cc[2]*a}}
  f.putImageData(id2,0,0);
  const gc=ti===0?['#3c8c2c','#5aa838']:['#3c7c2c','#58a838','#2c5c20'];
  for(let k=0;k<(N.city||N.under?90:ti===0?260:520);k++){const x=srnd()*FW|0,y=srnd()*FH|0;for(let b=0;b<3;b++){const h=1+(srnd()*3|0);f.fillStyle=gc[srnd()*gc.length|0];f.fillRect(x+b-1,y-h,1,h)}}}
 N.floorCv=c;
}

// ================= input (keyboard, touch, gamepad)
const keys={};let sneakToggle=false,touchMode=false,padPrev={};
const touch={id:null,ox:0,oy:0,x:0,y:0};
addEventListener('keydown',e=>{
 if(mode==='play'&&['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 keys[e.code]=true;if(e.repeat)return;ensureMusic();
 if(e.code===keyOf('dash')&&mode==='play')tryDash();
 if(e.code==='Escape'||e.code===keyOf('pause'))togglePause();
 if(e.code==='KeyM'){auToggleMusic();auToggleSfx()}
 if(e.code==='KeyF'||e.code==='F11'){e.preventDefault();toggleFull()}
 if(e.code===keyOf('sneakT')&&mode==='play')sneakToggle=!sneakToggle;if(e.code===keyOf('arrow')&&mode==='play')fireArrow();if(e.code===keyOf('cycle')&&mode==='play')cycleArrow();
 if((e.code===keyOf('hit')||e.code==='KeyJ')&&mode==='play')tryHit();
 if(e.code==='KeyN'){NESF=!NESF;try{localStorage.setItem('hf-classic',NESF?'1':'0')}catch(err){}}
});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(mode==='play')togglePause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')togglePause()});
function toggleFull(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}}
const btnArrow=()=>({x:VW-176,y:VH-164,r:28}),btnDash=()=>({x:VW-74,y:VH-92,r:40}),btnSneak=()=>({x:VW-170,y:VH-62,r:32}),btnHit=()=>({x:VW-90,y:VH-190,r:34});
cv.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse')return;return;auInit();if(mode!=='play')return;
 const bd=btnDash(),bs=btnSneak();
 if(D(e.clientX,e.clientY,bd.x,bd.y)<bd.r+10){tryDash();return}
 if(D(e.clientX,e.clientY,bs.x,bs.y)<bs.r+10){sneakToggle=!sneakToggle;return}
 {const bh=btnHit();if(D(e.clientX,e.clientY,bh.x,bh.y)<bh.r+10){tryHit();return}}{const ba=btnArrow();if(G&&Object.values(G.arrows||{}).some(v=>v>0)&&D(e.clientX,e.clientY,ba.x,ba.y)<ba.r+8){fireArrow();return}}
 if(touch.id===null){touch.id=e.pointerId;touch.ox=touch.x=e.clientX;touch.oy=touch.y=e.clientY}
});
cv.addEventListener('pointermove',e=>{if(e.pointerId===touch.id){touch.x=e.clientX;touch.y=e.clientY}});
const tEnd=e=>{if(e.pointerId===touch.id)touch.id=null};
cv.addEventListener('pointerup',tEnd);cv.addEventListener('pointercancel',tEnd);
let pad={x:0,y:0,sneak:false};
function pollPad(){
 let gp=null;try{const l=navigator.getGamepads?navigator.getGamepads():[];for(const g of l)if(g&&g.connected){gp=g;break}}catch(e){}
 if(!gp){pad={x:0,y:0,sneak:false};return}
 let x=gp.axes[0]||0,y=gp.axes[1]||0;if(Math.hypot(x,y)<0.25){x=0;y=0}
 const b=i=>gp.buttons[i]&&gp.buttons[i].pressed;
 if(b(14))x=-1;if(b(15))x=1;if(b(12))y=-1;if(b(13))y=1;
 pad={x,y,sneak:b(1)||b(6)||b(7)};if(touchMode){touchMode=false}
 const edge=i=>b(i)&&!padPrev[i];
 if(mode==='play'){if(edge(0))tryDash();if(edge(2)||edge(3))tryHit();if(edge(5))fireArrow();if(edge(4))cycleArrow();if(edge(9))togglePause()}
 else if(ov.className!=='hid'){
  const f=[...ov.querySelectorAll('button:not([disabled]),[data-a][tabindex]')];
  if(f.length){const i=f.indexOf(document.activeElement);if(edge(15)||edge(13)){(f[(i+1)%f.length]).focus();SFX.click()}if(edge(14)||edge(12)){(f[(i-1+f.length)%f.length]).focus();SFX.click()}if(edge(0)&&document.activeElement&&document.activeElement.click)document.activeElement.click();if(edge(9)&&mode==='pause')togglePause();if(edge(1)){const bk=ov.querySelector('[data-a=resume],[data-a=pauseback],[data-a=shopback],[data-a=plan],[data-a=menu]');if(bk)bk.click()}}
 }
 padPrev={};gp.buttons.forEach((bt,i)=>padPrev[i]=bt.pressed);
}
function inputVec(){let x=0,y=0;if(kd('left')||keys.ArrowLeft)x--;if(kd('right')||keys.ArrowRight)x++;if(kd('up')||keys.ArrowUp)y--;if(kd('down')||keys.ArrowDown)y++;
 if(pad.x||pad.y){x=pad.x;y=pad.y}
 if(touch.id!==null){const dx=touch.x-touch.ox,dy=touch.y-touch.oy,l=Math.hypot(dx,dy);if(l>8){x=dx/Math.max(l,50);y=dy/Math.max(l,50)}}
 const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}return{x,y}}

// ================= effects
function txt(x,y,s,c,big){for(const o of N.texts)if(o.t<0.6&&Math.abs(o.x-x)<80&&Math.abs(o.y-y)<12)y-=14;N.texts.push({x,y,s,c:c||'#ece6d8',t:0,big:!!big})}
function banner(s,c,t){N.msg={s,c:c||'#f0e6c8',t:t||2.2,T:t||2.2}}
function tip(id,s){if(G.tut||G.wave>2||tipsSeen[id]||mode!=='play')return;tipsSeen[id]=1;N.tip={s,t:6}}
function setIcon(g,s){if(g.icon!==s)g.iconT=1.4;g.icon=s}
function parts(x,y,n,c,sp,life,o){o=o||{};for(let i=0;i<n;i++){const a=R()*TAU,s=rnd(sp*0.3,sp);N.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s+(o.up||0),t:0,T:rnd(life*0.6,life),c,s:o.s||ri(1,2),g:o.g||0})}}
function proj(k,x0,y0,x1,y1,T,cb){N.proj.push({k,x0,y0,x1,y1,t:0,T,cb})}
function makeNoise(x,y,r,kind){if(N.weather==='rain')r*=0.82;N.noises.push({x,y,r,t:0,kind});for(const g of N.guards){if(g.ko>0||g.sleep>0||g.type==='eye')continue;if(D(x,y,g.x,g.y)<r*(g.type==='dog'?1.6:1))hear(g,x,y,kind)}}
function hear(g,x,y,kind){
 if(g.eat||(g.chase&&kind!=='distract'))return;
 if(g.type==='dog'&&g.ko<=0&&g.sleep<=0&&(g.barkCd||0)<=N.time&&kind!=='bark'){g.barkCd=N.time+4;g.idleA={k:'bark',t:1};say(g,pick(['WOOF! WOOF!','GRRR… WOOF!','ARF ARF!']),1.4);if(D(g.x,g.y,P.x,P.y)<500)SFX.bark();for(const o of N.guards)if(o!==g&&o.type!=='eye'&&o.type!=='dog'&&o.ko<=0&&o.sleep<=0&&o.state!=='alert'&&D(o.x,o.y,g.x,g.y)<240)hear(o,x,y,'bark')}
 if(g.doze>0){g.doze=0;g.wait=0.3;say(g,pick(['Huh?! I was not asleep!','What?! Who?!','I was just… blinking.']),2)}
 if(g.state==='alert')return;
 if(kind==='distract')g.sus=Math.max(0,g.sus-0.25);
 g.sus=Math.max(g.sus,kind==='distract'?0.35:0.42);
 if(g.state!=='sus')SFX.sus();
 g.state='sus';g.inv={x,y};g.susT=0.5;g.path=null;g.body=null;setIcon(g,'?');
}
function addAlarm(v){if(mode!=='play')return;N.alarm=Math.min(100,N.alarm+v*(G.f.alarmMul||1));checkAlarm()}
function checkAlarm(){N.alv=alvNow();if(N.alv>N.alvMax){for(let l=N.alvMax+1;l<=N.alv;l++)reinforce(l===3?2:1);N.alvMax=N.alv}}
function reinforce(n){const doors=[{x:W/2,y:BW+22},{x:W/2,y:H-BW-22},{x:BW+22,y:H/2},{x:W-BW-22,y:H/2}].sort((a,b)=>D(b.x,b.y,P.x,P.y)-D(a.x,a.y,P.x,P.y));for(let i=0;i<n;i++){let p=doors[i%2];if(ptBlocked(p.x,p.y,14))p=randomFreePoint(p,220);const g=mkGuard(G.wave>=3&&R()<.4?'dog':'guard',p.x,p.y);g.purse=0;g.state='search';g.searchT=8;g.lastSeen={x:P.x,y:P.y};g.path=findPath(g.x,g.y,P.x,P.y);g.sus=0.7;g.wait=0;N.guards.push(g);parts(p.x,p.y,12,'#8a8a8a',60,0.6)}banner('Alarm! Reinforcements coming','#ff5a4e',2.5);SFX.bell()}
// --- loot chain multiplier
function addMult(v,x,y){if(mode!=='play'||v<=0)return;v=v/(1+0.6*Math.max(0,G.mult-1));G.mult+=v;N.st.bestMult=Math.max(N.st.bestMult,G.mult);txt(x,y-24,'+'+fmt2(v)+' ×','#ff6b5b');SFX.mult(Math.round((G.mult-1)*4))}
function breakChain(why){if(G.mult<=baseMult()+0.01)return;if(hasT('prayer')&&!N.prayerUsed){N.prayerUsed=true;txt(P.x,P.y-40,'Silent Prayer saves your chain','#e8e0f0');return}G.mult=baseMult();txt(P.x,P.y-36,why||'Chain broken!','#ff6b5b');SFX.deny()}
function cashIn(){
 if(G.carried<0.5)return;const chips=G.carried;let m=G.mult;if(hasT('heart'))m+=Math.floor(chips/100);
 const total=chips*m;G.carried=0;G.bank+=total;N.st.banked+=total;N.st.bestMult=Math.max(N.st.bestMult,m);G.tot.best=Math.max(G.tot.best,Math.round(total));
 N.cash={chips,m,total,t:0};if(m>=2)say(P,pick(['Into the vault!','Lovely haul!','That is how it is done.']),1.4);G.mult=baseMult();SFX.cash(Math.round(m*2));parts(P.x,P.y-8,20,'#ffd84a',90,0.8,{up:-40});
}

// ================= player
function tryDash(){if(N&&N.rc){rcJump();return}
 if(mode!=='play'||P.dashCd>0)return;
 const v=inputVec();let dx=v.x,dy=v.y;if(!dx&&!dy){dx=Math.cos(P.face);dy=Math.sin(P.face)}const l=Math.hypot(dx,dy)||1;
 P.ddx=dx/l;P.ddy=dy/l;P.dashT=0.15;const blink=G.f.blink,silent=blink||ic('dust');
 P.dashCd=(blink?1.7:2.6)*(ic('dust')?0.65:1);P.dashMax=P.dashCd;
 if(!silent)makeNoise(P.x,P.y,150*noiseMul(),'dash');
 if(blink){P.invis=Math.max(P.invis,0.35);parts(P.x,P.y-10,18,'#7ff5d2',90,0.6);SFX.blink()}else{parts(P.x,P.y+6,10,'#8a8070',50,0.4);SFX.dash()}
}
function surfaceAt(x,y){if(P&&P.layer)return 0.35;{const pd=puddleAt(x,y);if(pd)return pd.ice?1.6:1.4}for(const m of N.moss)if(D(x,y,m.x,m.y)<m.r)return 0.2;for(const p of N.patches)if(p.k==='carpet'&&x>p.x&&x<p.x+p.w&&y>p.y&&y<p.y+p.h)return 0.35;for(const p of N.patches)if(p.k==='gravel'&&D(x,y,p.x,p.y)<p.r)return 2.1;return 1}
function lightAt(x,y,withLos){
 let L=0.1+N.dawn*0.5+(N.day?0.7:0)+(curse('full')?0.14:0);const tm=torchMul();
 for(const t of N.torches){if(t.out!==0)continue;const rad=t.rad*tm,d=D(x,y,t.x,t.y);if(d<rad&&(!withLos||los(t.x,t.y,x,y,false)))L+=Math.pow(1-d/rad,1.4)*1.15}
 for(const g of N.guards){if(!g.lantern||g.ko>0||g.sleep>0)continue;const d=D(x,y,g.x,g.y);if(d<g.lantern&&(!withLos||los(g.x,g.y,x,y,false)))L+=Math.pow(1-d/g.lantern,1.3)*1.1}
 for(const c of N.candles){const d=D(x,y,c.x,c.y);if(d<40)L+=(1-d/40)*0.35}
 if(N.mons)for(const m of N.mons)if(m.k==='wisp'&&m.st!=='gone'){const d=D(x,y,m.x,m.y);if(d<120)L+=Math.pow(1-d/120,1.3)*0.95}
 return Math.min(1.3,L);
}
function updatePlayer(dt){
 const v=inputVec();
 P.sneak=!!(kd('sneak')||keys.ShiftRight||sneakToggle||pad.sneak);
 const sp=150*spdMul()*(P.sneak?0.48:1);const ox=P.x,oy=P.y;
 if(P.dashT>0){P.dashT-=dt;P.x+=P.ddx*720*dt;P.y+=P.ddy*720*dt;collide(P);if(!G.f.blink)N.ghosts.push({x:P.x,y:P.y,f:P.face,t:0})}
 else{P.x+=v.x*sp*dt;P.y+=v.y*sp*dt;collide(P)}
 if(P.kx||P.ky){P.x+=P.kx*dt;P.y+=P.ky*dt;collide(P);const f=Math.max(0,1-dt*9);P.kx*=f;P.ky*=f;if(Math.abs(P.kx)+Math.abs(P.ky)<5){P.kx=P.ky=0}}
 const mv=Math.hypot(v.x,v.y);P.moving=mv>0.1||P.dashT>0;if(mv>0.1)P.face=Math.atan2(v.y,v.x);
 P.anim+=D(ox,oy,P.x,P.y);
 P.dashCd-=dt;P.hitCd-=dt;P.inv-=dt;P.invis-=dt;G.cloakCd-=dt;
 if(mv>0.1&&P.dashT<=0){P.stepT-=dt;if(P.stepT<=0){P.stepT=P.sneak?0.5:0.32;const surf=surfaceAt(P.x,P.y);const rad=(P.sneak?26:112)*noiseMul()*surf*mv;if(rad>10)makeNoise(P.x,P.y,rad,'step');if(!P.sneak){stepSound(P.x,P.y,surf);N.parts.push({x:P.x+rnd(-3,3),y:P.y+8,vx:rnd(-8,8),vy:-6,t:0,T:0.4,c:N.ti===0?'#6a8a4a':'#8a8070',s:1})}}}
 P.inBush=N.bushes.some(b=>D(P.x,P.y,b.x,b.y)<b.r-3);
 const h=N.hide;P.inHide=P.x>h.x&&P.x<h.x+h.w&&P.y>h.y&&P.y<h.y+h.h;
 if(P.inHide&&G.carried>0.5&&!N.cash)cashIn();
 if(!P.inHide&&P.wasHide)G.mult=Math.max(G.mult,baseMult());P.wasHide=P.inHide;
 if(st('regen')>0&&G.hp<maxHp()){P.regAcc+=dt*st('regen')/14;if(P.regAcc>=1){P.regAcc-=1;G.hp=Math.min(maxHp(),G.hp+1);txt(P.x,P.y-22,'+1 health','#8ff0a8')}}
 // Kocie Ucho
 if(hasT('ear')&&P.inBush&&N.earT<1.5&&awake().some(g=>g.type!=='eye'&&g.state!=='alert'&&D(g.x,g.y,P.x,P.y)<140)){const a=Math.min(0.1*dt,1.5-N.earT);N.earT+=a;G.mult+=a;if(Math.floor(N.earT*10)!==Math.floor((N.earT-a)*10))SFX.mult(Math.round((G.mult-1)*4))}
 // pickpocketing
 let tg=null;
 for(const g of N.guards){
  if(g.type==='eye'||g.type==='dog'||g.state==='alert')continue;
  if(g.boss){if(N.heart>=3||g.pickCd>0)continue}else if(g.purse<=0)continue;
  const d=D(P.x,P.y,g.x,g.y);if(d>g.r+P.r+20)continue;
  const asleep=g.ko>0||g.sleep>0;if(!asleep){const a=Math.atan2(P.y-g.y,P.x-g.x);if(Math.abs(angD(g.dir,a))<1.75)continue}
  tg=g;break;
 }
 for(const g of N.guards)if(g!==tg&&g.pick>0)g.pick=Math.max(0,g.pick-dt*0.8);
 if(tg){const asleep=tg.ko>0||tg.sleep>0;const base=asleep?0.45:tg.boss?1.9:1.25;tg.pick+=dt*finMul()*(G.f.pickSpd||1)/base;if(tg.pick>=1){tg.pick=0;steal(tg)}}
 P.pickT=tg;
 // skrzynie
 for(const c of N.chests){if(c.open){c.openT+=dt;continue}if(!P.layer&&D(P.x,P.y,c.x,c.y)<30){if(c.vault&&!N.hasKey){vaultLocked(c);continue}if(ic('key'))c.prog=1;else{c.prog+=dt*finMul()*(G.buff&&G.buff.locksN?2:1)/(2.4*(curse('locks')?2:1));c.nT-=dt;if(c.nT<=0){c.nT=0.55;makeNoise(c.x,c.y,65*noiseMul(),'pick');SFX.lock()}}if(c.prog>=1)openChest(c)}}
 P.light=lightAt(P.x,P.y,true)+(G.ci===0?0.07:0);
 P.vis=clamp(P.light,0.06,1)*visMul()*(P.inBush?0.3:1)*(P.sneak?0.8:1);
 if(P.invis>0||P.inHide)P.vis=0;
 if(P.light>0.55&&!P.inHide)tip('light','You are in the light — the gem below is shining. Get into the dark or a bush.');
 if(G.carried>25)tip('bank','Sack is full. Stash it in the hideout — your x'+fmt2(G.mult)+' mult will multiply it.');
 for(const g of N.guards)if(g.purse>0&&D(P.x,P.y,g.x,g.y)<170){tip('purse','A guard with a gold purse! Sneak up behind and stay a moment.');break}
 if(N.chests.some(c=>!c.open&&D(P.x,P.y,c.x,c.y)<120))tip('chest','Stand by a chest to pick the lock. The lockpick clicks quietly.');
}
function steal(g){takeKey(g);
 if(P.disg)P.disg.t-=8;SFX.pick();N.st.picks++;G.tot.picks++;
 if(ic('amulet')&&G.hp<maxHp()){G.hp=Math.min(maxHp(),G.hp+ic('amulet'));txt(P.x,P.y-34,'+1 health','#8ff0a8')}
 if(g.boss){
  N.heart++;g.pickCd=5;give(30+G.wave*5,g.x,g.y,'#ff6b5b');addMult(1,g.x,g.y-8);g.sus=Math.min(0.95,g.sus+0.45);g.state='sus';g.inv={x:P.x,y:P.y};g.susT=0.25;g.path=null;setIcon(g,'?');
  if(N.heart>=3){N.hasHeart=true;banner('The Heart of Dawn is yours! Run!','#ff6b5b',4);N.alarm=100;checkAlarm();for(const o of awake()){if(o.type==='eye')continue;o.state='alert';o.sus=1;o.lastSeen={x:P.x,y:P.y};o.seenT=0;o.path=null;o.repT=0;setIcon(o,'!')}N.dur=Math.max(N.dur,N.time+40);SFX.alert();musPlay('chase')}
  else banner(`Heart shard ${N.heart}/3`,'#ff6b5b',2);
  return;
 }
 if(R()<0.35)say(P,pick(['Thanks!','Mine!','Hehe.','Light pockets, light heart.']),1.4);
 const third=hasT('raven')&&N.st.picks%3===0;
 let v=(g.purse*(1+(G.f.pickBonus||0))*(1+0.3*lvC('purse'))+4*ic('teeth'))*(g.type==='captain'&&hasT('fish')?3:1)*(third?2:1);g.purse=0;
 give(v,g.x,g.y,'#ffd36b');addMult(0.25+0.1*lvC('purse')+(third?0.5:0),g.x,g.y);parts(g.x,g.y-10,10,'#ffd36b',80,0.6);
 if(third)txt(g.x,g.y-44,'Raven! ×2','#c38bff');
 if(g.ko<=0&&g.sleep<=0)g.sus=Math.min(0.9,g.sus+0.12);
}
function openChest(c){if(c.vault)vaultLoot(c);lockOpened(c);if(R()<0.7)dropMat(c.x,c.y);c.open=true;N.st.chests++;give((10+G.wave*4)*(1+0.5*lvC('chest')),c.x,c.y,'#ffd36b');addMult(0.3+0.15*lvC('chest'),c.x,c.y);G.crates.push(rollItem(0));if(R()<0.45)dropGood(c.x,c.y);txt(c.x,c.y-36,'Item after the night!','#f878f8');say(P,'Ooh, shinies!',1.4);SFX.chest();parts(c.x,c.y-6,20,'#ffd36b',120,0.8,{up:-30})}
function give(v,x,y,c){const a=v*greedMul()*riskMul()*lootMul()*(hasT('lastbell')&&N.dawn>0?2:1);G.carried+=a;N.st.gold+=a;G.tot.gold+=a;gainXp(a);txt(x,y-14,'+'+Math.max(1,Math.round(a)),c||'#ffd36b');fxGive(x,y,a);return a}
function gainXp(a){G.xp+=a;let need=xpNeed();while(G.xp>=need){G.xp-=need;G.lvl++;G.pendingLv++;if(G.lvl%2===0){G.stats.maxHp+=1;G.hp+=1}SFX.lvl();banner(`Level ${G.lvl}!`,'#7ff5d2',1.6);parts(P.x,P.y-10,24,'#7ff5d2',100,0.9,{up:-30});need=xpNeed()}}
function hurt(g){if(G.tut){tutCaught();return}if(g)g.atkT=0.3;
 g.hitCd=1.3;g.stun=0.45;
 if(R()<Math.min(0.6,st('dodge')/100)){txt(P.x,P.y-24,'Slipped free!','#7ff5d2');P.inv=0.7;return}
 const base=1+Math.floor(G.wave/4)+(g.type==='captain'?1:0)+(g.boss?2:0);
 const a=Math.max(0,st('armor'));const dmg=Math.max(0.5,base*(1-a/(a+6)));
 G.hp-=dmg;P.inv=1.1;N.shake=8;SFX.hurt();txt(P.x,P.y-24,'−'+fmt(dmg),'#ff5a4e',true);
 const ang=Math.atan2(P.y-g.y,P.x-g.x);P.kx=Math.cos(ang)*420;P.ky=Math.sin(ang)*420;
 if(!ic('deep')&&G.carried>1){const amt=G.carried*0.3;G.carried-=amt;const n=Math.min(10,Math.max(1,Math.ceil(amt/3)));for(let i=0;i<n;i++){const b=R()*TAU,s=rnd(120,260);N.loot.push({k:'coin',raw:1,v:amt/n,x:P.x,y:P.y,vx:Math.cos(b)*s,vy:Math.sin(b)*s,t:0,r:4,ph:R()*4})}txt(P.x,P.y-40,'Loot spilled from the sack!','#ffd36b')}
 breakChain();
 if(G.hp<=0){if(ic('second')&&!N.swUsed){N.swUsed=true;G.hp=1;P.inv=2.5;txt(P.x,P.y-50,'Second wind!','#7ff5d2')}else{gameOver(false,`Caught by a ${GT[g.type].n.toLowerCase()}.`)}}
}

// ================= guards
function turn(g,dt,rate){g.dir+=clamp(angD(g.dir,g.wantDir),-rate*dt,rate*dt)}
function followPath(g,spd,dt){
 if(!g.path||!g.path.length)return true;
 const p=g.path[0],dx=p.x-g.x,dy=p.y-g.y,dd=Math.hypot(dx,dy);
 if(dd<5){g.path.shift();return !g.path.length}
 const s=Math.min(spd*dt,dd),ox=g.x,oy=g.y;g.x+=dx/dd*s;g.y+=dy/dd*s;collide(g);g.wantDir=Math.atan2(dy,dx);
 const moved=D(ox,oy,g.x,g.y);g.anim+=moved;g.mv=true;
 if(moved<s*0.3){g.stuck+=dt;if(g.stuck>0.7){g.stuck=0;g.path=null;return true}}else g.stuck=0;
 return false;
}
function wake(g,byFriend){if(g.down)return;g.ko=0;g.sleep=0;g.state='search';g.searchT=4;g.sus=0.5;g.lastSeen={x:g.x,y:g.y};g.wait=1;g.lookBase=g.dir;g.path=null;setIcon(g,'?');say(g,byFriend?'Get up, lazybones!':pick(LN.wake),2);if(!byFriend)addAlarm(5)}
function onSpotted(){N.st.spotted++;G.tot.spotted++;breakChain();if(ic('invis')&&G.cloakCd<=0){P.invis=2.5;G.cloakCd=20;txt(P.x,P.y-26,'Cloak!','#7ff5d2');parts(P.x,P.y-10,20,'#7ff5d2',100,0.7)}}
function goAlert(g){
 g.state='alert';g.sus=1;g.repT=0;g.path=null;g.seenT=0;g.lure=null;setIcon(g,'!');SFX.alert();addAlarm(16);N.shake=Math.max(N.shake,3);onSpotted();
 for(const o of N.guards){if(o===g||o.ko>0||o.sleep>0||o.type==='eye'||o.state==='alert')continue;if(D(o.x,o.y,g.x,g.y)<g.shout){o.state='search';o.searchT=6;o.lastSeen={x:P.x,y:P.y};o.sus=Math.max(o.sus,0.7);o.path=findPath(o.x,o.y,P.x,P.y);o.wait=0;setIcon(o,'?')}}
 say(g,pick(LN.alert),1.8);
}
function updEye(g,dt,seen){
 if(g.state==='alert'){g.coolT-=dt;g.wantDir=Math.atan2(P.y-g.y,P.x-g.x);turn(g,dt,3);if(g.coolT<=0){g.state='patrol';g.sus=0}return}
 g.wantDir=g.baseDir+Math.sin(N.time*0.6+g.ph)*1.05;turn(g,dt,2);
 if(seen<=0.015)g.sus=Math.max(0,g.sus-0.3*dt);
 if(g.sus>=1){g.state='alert';g.coolT=3;SFX.alert();setIcon(g,'!');addAlarm(20);onSpotted();
  const near=N.guards.filter(o=>o.type!=='eye'&&o.ko<=0&&o.sleep<=0&&o.state!=='alert').sort((a,b)=>D(a.x,a.y,g.x,g.y)-D(b.x,b.y,g.x,g.y)).slice(0,3);
  for(const o of near){o.state='search';o.searchT=7;o.lastSeen={x:P.x,y:P.y};o.sus=0.75;o.path=findPath(o.x,o.y,P.x,P.y);o.wait=0;setIcon(o,'?')}
  say(g,'Intruder!',2)}
}
function updateGuards(dt){
 const boost=1+0.08*N.alv,dawnB=1+N.dawn*0.3,spdA=1+0.05*N.alv,play=mode==='play';
 for(const g of N.guards){AU.src=g;
  if(g.type==='dog'&&g.ko<=0&&g.sleep<=0){
   if(g.eat){const e=g.eat,dd=D(g.x,g.y,e.x,e.y);if(dd>12&&!e.chew){const sp=(g.sp||60)*1.5*dt,ox=g.x,oy=g.y;g.x+=(e.x-g.x)/dd*Math.min(sp,dd);g.y+=(e.y-g.y)/dd*Math.min(sp,dd);collide(g);g.dir=Math.atan2(e.y-oy,e.x-ox);g.anim+=D(ox,oy,g.x,g.y);g.mv=true;if(D(ox,oy,g.x,g.y)<0.2)e.chew=true}
    else{e.chew=true;g.mv=false;g.idleA={k:'chew',t:0.5};e.t-=dt;if(R()<dt*0.5)say(g,pick(['*nom nom*','*crunch*','*happy growl*']),1.2);if(e.t<=0){g.eat=null;g.idleA=null;g.wait=1;g.lookBase=g.dir;g.sus=0;setIcon(g,'')}}
    g.sus=0;continue}
   if(g.chase){const c=g.chase;c.t-=dt;if(c.t<=0||!N.crit.includes(c.c)||c.c.k==='bird'){g.chase=null;g.wait=1;g.lookBase=g.dir}else{const tg=c.c,dd=D(g.x,g.y,tg.x,tg.y),sp=(g.sp||60)*1.9*dt,ox=g.x,oy=g.y;if(dd>8){g.x+=(tg.x-g.x)/dd*Math.min(sp,dd);g.y+=(tg.y-g.y)/dd*Math.min(sp,dd);collide(g);g.dir=Math.atan2(tg.y-oy,tg.x-ox);g.anim+=D(ox,oy,g.x,g.y);g.mv=true;g.state='patrol'}
     tg.scared=1;tg.run=Math.max(tg.run||0,1);if(tg.k==='cat'||tg.k==='rat'||tg.k==='mouse'){tg.wait=0;const a=Math.atan2(tg.y-g.y,tg.x-g.x);tg.tx=tg.x+Math.cos(a)*120;tg.ty=tg.y+Math.sin(a)*120}
     if(R()<dt*1.2){say(g,pick(['WOOF!','ARF ARF!','*growls*']),0.9);makeNoise(g.x,g.y,120,'bark')}
     if(tg.k==='pigeon'||tg.k==='sparrow')scareFlock(tg);
     continue}}
   if(g.state==='patrol'&&!g.track&&!g.idleA&&R()<dt*0.35){const prey=N.crit.find(c=>(c.k==='cat'||c.k==='rat'||c.k==='mouse'||c.k==='sheep'||c.k==='pig'||c.k==='pigeon'||c.k==='sparrow')&&D(c.x,c.y,g.x,g.y)<140);if(prey){g.chase={c:prey,t:rnd(2.5,4.5)};say(g,pick(['!!!','WOOF!',prey.k==='cat'?'CAT!!':'*zoom*']),1.2);if(prey.k==='cat')say(prey,'HISSS!',1.2)}}
  }
  if(g.idleA){g.idleA.t-=dt;if(g.idleA.t<=0||(g.idleA.k!=='bark'&&(g.state!=='patrol'||g.mv)))g.idleA=null}
  if(((N.fr|0)+(g.ph*10|0))%6===0){let li=lightAt(g.x,g.y-10,false),best=null,bd=1e9;for(const t of N.torches){if(t.out!==0)continue;const d=D(g.x,g.y,t.x,t.y);if(d<bd&&d<t.rad){bd=d;best=t}}for(const o of N.guards)if(o!==g&&o.lantern&&o.ko<=0&&o.sleep<=0){const d=D(g.x,g.y,o.x,o.y);if(d<o.lantern*0.7){li+=0.5*(1-d/(o.lantern*0.7));if(d<bd){bd=d;best=o}}}if(g.lantern&&g.ko<=0)li=Math.max(li,0.45);g.lit=Math.min(1.2,li);g.litDir=best?Math.atan2(best.y-g.y,best.x-g.x):-2.3}
  g.hitCd-=dt;g.iconT-=dt;if(g.pickCd>0)g.pickCd-=dt;g.mv=false;g.flash-=dt;if(g.chat){g.chat.t-=dt;if(g.chat.t<=0){say(g,g.chat.s,2.4);g.chat=null}}
  if(g.trip>0){g.trip-=dt;continue}
  if(g.spin>0){g.spin-=dt;g.dir+=dt*12;continue}
  if(g.ko>0){g.ko-=dt;if(g.ko<=0)wake(g,false);continue}
  if(g.sleep>0){g.sleep-=dt;if(g.sleep<=0)wake(g,false);continue}
  if(g.stun>0){g.stun-=dt;continue}
  const d=D(g.x,g.y,P.x,P.y),rng=g.range*boost*dawnB*(N.weather==='fog'?0.65:1);let seen=0;
  if(play&&P.vis>0&&d<rng&&!(g.lure&&d>60)){const a=Math.atan2(P.y-g.y,P.x-g.x);if(Math.abs(angD(g.dir,a))<g.fov/2&&los(g.x,g.y,P.x,P.y,true)){seen=P.vis*(1.15-d/rng);if(d<48)seen+=0.55*(P.inBush?0.35:1)}}
  seen*=disgMul(g)*wantedMul()*heistSeenMul(g);
  if(play&&g.smell&&!P.inHide&&P.invis<=0&&d<g.smell*visMul()*(P.sneak?0.75:1))seen=Math.max(seen,0.45);
  if(g.doze>0){g.doze-=dt;seen*=0.15;if(g.doze<=0){g.wait=0.4;say(g,pick(['Yaaawn…','What… oh, right, the watch.']),1.6)}}
  if(seen>0.015){g.sus+=seen*2.4*dt*susMul();g.lastSeen={x:P.x,y:P.y};g.seenT=0}else g.seenT+=dt;
  if(g.type==='eye'){updEye(g,dt,seen);continue}
  if(g.state!=='alert'&&g.type!=='dog'){for(const b of N.guards){if(b===g||b.found||!(b.ko>0||b.sleep>0))continue;if(D(g.x,g.y,b.x,b.y)<rng*0.8){const a=Math.atan2(b.y-g.y,b.x-g.x);if(Math.abs(angD(g.dir,a))<g.fov/2&&los(g.x,g.y,b.x,b.y,true)){b.found=true;g.state='sus';g.inv={x:b.x,y:b.y};g.body=b;g.susT=0.4;g.path=null;g.sus=Math.max(g.sus,0.6);setIcon(g,'?');addAlarm(8);say(g,'Someone is down!',2);SFX.sus()}}}}
  if(g.state!=='alert'){
   if(g.sus>=1&&play)goAlert(g);
   else if(seen>0.015&&g.sus>0.3&&g.state!=='sus'){g.state='sus';g.inv={x:g.lastSeen.x,y:g.lastSeen.y};g.susT=0.6;g.path=null;g.body=null;setIcon(g,'?');SFX.sus();if(R()<0.6)say(g,pick(g.type==='dog'?LN.dog:LN.sus),1.6)}
   else if(seen<=0.015)g.sus=Math.max(0,g.sus-(g.state==='patrol'?0.22:0.1)*dt);
   if(g.state==='sus'&&seen>0.015&&!g.body)g.inv={x:g.lastSeen.x,y:g.lastSeen.y};
  }
  if(g.state==='patrol'){
   if(g.type==='dog'&&g.wait>0&&!g.idleA&&R()<dt*0.5){const k=pick(['scratch','scratch','curl','sit','sniffg','idle']);g.idleA={k,t:k==='curl'?2.4:k==='sit'?rnd(2,4):rnd(1.2,2.2)};if(k==='curl'&&R()<0.6)say(g,pick(['*chases tail*','Arf?','*spins*']),1.4);if(k==='scratch'&&R()<0.4)say(g,'*scritch scritch*',1.2);g.wait=Math.max(g.wait,g.idleA.t)}
   if(g.hold&&N.envoy&&!N.envoy.gone){g.lookBase=Math.atan2(N.envoy.y-g.y,N.envoy.x-g.x);g.dir=g.lookBase;g.path=null;if(g.wait<0.5)g.wait=0.5}
   if(g.wait>0){g.wait-=dt;if(g.doze<=0)g.wantDir=g.lookBase+Math.sin(N.time*1.4+g.ph)*0.9;if(g.wait<=0){const p=randomFreePoint(g,520);g.path=findPath(g.x,g.y,p.x,p.y)}}
   else if(!g.path||!g.path.length){const p=randomFreePoint(g,520);g.path=findPath(g.x,g.y,p.x,p.y);if(!g.path.length){g.wait=1;g.lookBase=g.dir}}
   else if(followPath(g,g.sp*spdA,dt)){g.wait=rnd(0.8,2.4);g.lookBase=g.dir;idleEvent(g)}
   if(g.mv&&play&&surfaceAt(g.x,g.y)>1.5&&R()<dt*0.25){g.trip=0.9;g.path=null;say(g,pick(['Oops!','Ow! Stupid gravel!','Who spilled these pebbles?!']),2);parts(g.x,g.y,6,'#bcbcbc',40,0.4)}
  }else if(g.state==='sus'){
   if(g.susT>0){g.susT-=dt;g.wantDir=Math.atan2(g.inv.y-g.y,g.inv.x-g.x);if(g.susT<=0){g.path=findPath(g.x,g.y,g.inv.x,g.inv.y);g.repT=0.5}}
   else{g.repT-=dt;if(seen>0.015&&g.repT<=0){g.path=findPath(g.x,g.y,g.inv.x,g.inv.y);g.repT=0.5}
    if(!g.path||!g.path.length||D(g.x,g.y,g.inv.x,g.inv.y)<22){if(g.body){if(g.body.down)say(g,pick(['Out cold…','Snoring. Let him sleep.']),2.2);else wake(g.body,true);g.body=null}g.state='search';g.searchT=3.5;g.lastSeen={x:g.inv.x,y:g.inv.y};g.wait=1.2;g.lookBase=g.dir;g.path=null}
    else followPath(g,g.sp*1.15*spdA,dt)}
  }else if(g.state==='search'){
   g.searchT-=dt;
   if(g.searchT<=0){g.state='patrol';g.path=null;g.wait=0.5;g.lookBase=g.dir;g.sus=Math.min(g.sus,0.2);if(R()<0.6)say(g,pick(g.type==='dog'?LN.dog:LN.calm),2)}
   else if(g.wait>0){g.wait-=dt;g.wantDir=g.lookBase+Math.sin(N.time*2.2+g.ph)*1.2}
   else if(!g.path||!g.path.length){const p=randomFreePoint(g.lastSeen,150);g.path=findPath(g.x,g.y,p.x,p.y);if(!g.path.length){g.wait=0.8;g.lookBase=g.dir}}
   else if(followPath(g,(g.sp+g.sc)*0.42*spdA,dt)){g.wait=rnd(0.6,1.4);g.lookBase=g.dir}
  }else if(g.state==='alert'){
   const lure=g.lure&&g.lure.t>0?g.lure:null;
   let tg;if(lure)tg=lure;else if(g.seenT<0.35&&!P.inHide&&P.invis<=0)tg=P;else tg=g.lastSeen;
   g.repT-=dt;
   if(tg===P&&clearWalk(g.x,g.y,P.x,P.y))g.path=[{x:P.x,y:P.y}];
   else if(g.repT<=0||!g.path||!g.path.length){g.path=findPath(g.x,g.y,tg.x,tg.y);g.repT=0.35}
   followPath(g,g.sc*spdA,dt);
   if(tg===P)g.wantDir=Math.atan2(P.y-g.y,P.x-g.x);
   if(!lure&&g.hitCd<=0&&d<g.r+P.r+3&&P.inv<=0&&!P.inHide&&P.invis<=0&&play)hurt(g);
   if(tg!==P&&!lure&&(D(g.x,g.y,tg.x,tg.y)<26||g.seenT>6)){g.state='search';g.searchT=5;g.sus=0.65;g.wait=0.8;g.lookBase=g.dir;g.path=null;setIcon(g,'?')}
  }
  turn(g,dt,g.state==='alert'?10:g.state==='sus'?7:4.5);
 }
 const gs=N.guards;
 for(let i=0;i<gs.length;i++)for(let j=i+1;j<gs.length;j++){const a=gs[i],b=gs[j];if(a.type==='eye'||b.type==='eye')continue;const dd=D(a.x,a.y,b.x,b.y),m=a.r+b.r;if(dd<m&&dd>0.01){const p=(m-dd)/2,ux=(b.x-a.x)/dd,uy=(b.y-a.y)/dd;a.x-=ux*p;a.y-=uy*p;b.x+=ux*p;b.y+=uy*p;collide(a);collide(b)}}
}

// ================= gadgets
function magnetR(){let r=0;for(const g of G.gadgets)if(g.id==='magnet')r=Math.max(r,GD.magnet.rad[g.t]);return r*rngMul()}
function fire(gd){
 const t=gd.t,rm=rngMul();
 if(gd.id==='bone'){let best=null,bd=1e9;for(const g of N.guards){if(g.type!=='dog'||g.ko>0||g.sleep>0||g.eat)continue;const ok=g.state==='alert'?t>=2:(g.track||g.sus>0.1||g.state==='sus'||g.state==='search');if(!ok)continue;const d=D(P.x,P.y,g.x,g.y);if(d<340*rm&&d<bd){bd=d;best=g}}
  if(!best)return false;let ux=best.x-P.x,uy=best.y-P.y;const l=Math.hypot(ux,uy)||1;ux/=l;uy/=l;let tx=best.x+ux*90,ty=best.y+uy*90;for(let k=0;k<8&&ptBlocked(tx,ty,10);k++){tx=(tx+best.x)/2;ty=(ty+best.y)/2}
  tx=clamp(tx,BW+12,W-BW-12);ty=clamp(ty,BW+12,H-BW-12);const b=best,dur=GD.bone.dur[t];
  proj('bone',P.x,P.y-8,tx,ty,0.5,()=>{SFX.thud&&SFX.thud();achv('bone');for(const o of N.guards)if(o.type==='dog'&&o.ko<=0&&o.sleep<=0&&!o.eat&&D(o.x,o.y,tx,ty)<(o===b?400:150)){o.eat={x:tx,y:ty,t:dur,chew:false};o.track=null;o.state='patrol';o.sus=0;o.path=null;o.idleA=null;setIcon(o,'♥');say(o,pick(['Bone?!','*wag wag*','Arf!!']),1.4)}});
  return true}
 if(gd.id==='sling'){
  let best=null,bd=1e9;for(const g of awake()){if(g.type==='eye')continue;const ok=g.state==='alert'?t>=2:(g.sus>0.08||g.state==='sus'||g.state==='search');if(!ok)continue;const d=D(P.x,P.y,g.x,g.y);if(d<330*rm&&d<bd){bd=d;best=g}}
  if(!best)return false;let ux=best.x-P.x,uy=best.y-P.y;const l=Math.hypot(ux,uy)||1;ux/=l;uy/=l;const s=rnd(-50,50);
  const tx=clamp(best.x+ux*130-uy*s,BW+10,W-BW-10),ty=clamp(best.y+uy*130+ux*s,BW+10,H-BW-10),b=best;
  proj('stone',P.x,P.y-8,tx,ty,0.45,()=>{SFX.stone();parts(tx,ty,6,'#9aa3ad',60,0.4);makeNoise(tx,ty,170,'distract');if(b.state==='alert'&&b.ko<=0&&b.sleep<=0){b.state='search';b.searchT=4;b.lastSeen={x:tx,y:ty};b.path=findPath(b.x,b.y,tx,ty);b.seenT=1;b.wait=0;setIcon(b,'?')}});
  return true;
 }
 if(gd.id==='water'){
  if(P.light<0.32||P.inHide)return false;let best=null,bc=0;
  for(const to of N.torches){if(to.out!==0)continue;const d=D(P.x,P.y,to.x,to.y),rad=to.rad*torchMul();if(d>rad||d>360*rm)continue;if(!los(to.x,to.y,P.x,P.y,false))continue;const c=1-d/rad;if(c>bc){bc=c;best=to}}
  if(!best)return false;const dur=GD.water.dur[t],b=best;b.out=-1;
  proj('arrow',P.x,P.y-8,b.x,b.y-10,0.22,()=>{b.out=dur;SFX.hiss();N.st.torches++;addMult(0.1+(hasT('blind')?0.2:0),b.x,b.y);parts(b.x,b.y-10,16,'#c8d0d8',40,1.2,{up:-30})});
  return true;
 }
 if(gd.id==='moss'){if(!P.moving||P.sneak||P.inHide||surfaceAt(P.x,P.y)<0.9)return false;if(!awake().some(g=>D(g.x,g.y,P.x,P.y)<420))return false;N.moss.push({x:P.x,y:P.y+4,r:GD.moss.rad[t]*rm,t:10,T:10,seed:R()*1000|0});parts(P.x,P.y,12,'#6fbf6a',70,0.5);return true}
 if(gd.id==='jack'){
  for(const g of awake()){if(g.type==='eye'||g.boss||g.state==='alert')continue;if(g.type==='captain'&&t<1)continue;const d=D(P.x,P.y,g.x,g.y);if(d>g.r+P.r+14+t*5)continue;const a=Math.atan2(P.y-g.y,P.x-g.x);if(Math.abs(angD(g.dir,a))<1.9)continue;
   dmgGuard(g,2);if(!g.down)g.ko=GD.jack.ko[t];g.found=false;g.path=null;g.state='patrol';g.sus=0;g.pick=0;g.lure=null;N.st.kos++;G.tot.kos++;SFX.thud();makeNoise(g.x,g.y,55*noiseMul(),'thud');txt(g.x,g.y-26,'Bonk!','#c38bff');parts(g.x,g.y-14,12,'#ffd84a',70,0.5);N.shake=Math.max(N.shake,2);
   addMult(0.15+0.1*lvC('ko')+(g.type==='captain'&&hasT('fish')?1:0),g.x,g.y);
   if(g.purse>0){N.loot.push({k:'purse',v:g.purse*(1+0.3*lvC('purse'))*(g.type==='captain'&&hasT('fish')?3:1),x:g.x,y:g.y,vx:rnd(-80,80),vy:rnd(-80,80),t:0,r:5,ph:0});g.purse=0}
   return true}
  return false;
 }
 if(gd.id==='smoke'){
  if(!awake().some(g=>g.state==='alert'&&!g.lure&&D(g.x,g.y,P.x,P.y)<150))return false;
  const r=GD.smoke.rad[t]*rm,du=GD.smoke.dur[t];N.smokes.push({x:P.x,y:P.y,r,t:du,T:du,seed:R()*99});SFX.puff();
  for(const g of awake()){if(g.state==='alert'&&D(g.x,g.y,P.x,P.y)<r+90){g.state='search';g.searchT=4.5;g.lastSeen={x:P.x+rnd(-70,70),y:P.y+rnd(-70,70)};g.sus=0.6;g.path=null;g.seenT=2;g.wait=0.8;g.lookBase=g.dir;setIcon(g,'?')}}
  return true;
 }
 if(gd.id==='dart'){
  let best=null,bd=1e9;for(const g of awake()){if(g.state!=='alert'||g.type==='eye')continue;const d=D(P.x,P.y,g.x,g.y);if(d<280*rm&&d<bd&&los(P.x,P.y,g.x,g.y,false)){bd=d;best=g}}
  if(!best)return false;const b=best;
  proj('dart',P.x,P.y-8,b.x,b.y-10,0.2,()=>{if(b.ko>0)return;dmgGuard(b,1);if(b.down)return;b.sleep=GD.dart.sl[t]*(b.boss?0.35:1);b.path=null;b.state='patrol';b.sus=0;b.found=false;b.lure=null;txt(b.x,b.y-26,'Zzz','#c38bff');SFX.zzz()});
  return true;
 }
 if(gd.id==='decoy'){
  const ch=awake().filter(g=>g.state==='alert'&&!g.lure&&D(g.x,g.y,P.x,P.y)<300);if(!ch.length)return false;
  const du=GD.decoy.dur[t],a=Math.atan2(P.y-ch[0].y,P.x-ch[0].x)+Math.PI/2*(R()<.5?1:-1);
  const dc={x:P.x,y:P.y,vx:Math.cos(a)*130,vy:Math.sin(a)*130,r:10,t:du,T:du,anim:0};N.decoys.push(dc);
  for(const g of ch){g.lure=dc;g.path=null;g.repT=0}
  P.invis=Math.max(P.invis,0.8);txt(P.x,P.y-26,'Decoy!','#7ff5d2');parts(P.x,P.y-10,14,'#7ff5d2',80,0.6);SFX.blink();
  return true;
 }
 return false;
}
function updGadgets(dt){if(G.f.noGadgets)return;for(const gd of G.gadgets){const d=GD[gd.id];if(d.passive)continue;gd.cd-=dt;gd.flash=Math.max(0,(gd.flash||0)-dt);if(gd.cd>0)continue;if(fire(gd)){gd.cd=d.cd[gd.t]*cdMul();gd.flash=0.35}else gd.cd=0.15}}

// ================= update loop
function update(dt){
 N.time+=dt;N.shake=Math.max(0,N.shake-dt*20);
 const left=N.dur-N.time;N.dawn=clamp((10-left)/10,0,1);
 if(left<10&&!N.bell){N.bell=true;SFX.bell();banner(G.wave===12&&!N.hasHeart?'Dawn! The Heart is still with the Inquisitor…':'Dawn! Back to the hideout','#ffcf5a',3);tip('dawn','At dawn you lose 40% of your sack unless you are in the hideout.')}
 if(N.time<0.1)tip('start',touchMode?'The Sneak button muffles footsteps. Running makes noise — watch the rings.':'Hold Shift to sneak. Running makes noise — watch the rings.');
 updatePlayer(dt);if(mode!=='play')return;
 updGadgets(dt);updateGuards(dt);AU.src=null;if(mode!=='play')return;
 N.coinT-=dt;if(N.coinT<=0){N.coinT=1.7/(1.1+G.wave*0.06);if(N.loot.filter(l=>l.k==='coin'||l.k==='silver').length<45)spawnCoin()}
 N.gemT-=dt;if(N.gemT<=0){N.gemT=rnd(2.5,4.5)/(1+st('luck')/100)/(hasT('magpie')?1.4:1);spawnGem()}
 const mr=magnetR();
 for(let i=N.loot.length-1;i>=0;i--){const l=N.loot[i];l.t+=dt;
  if(l.vx||l.vy){l.x+=l.vx*dt;l.y+=l.vy*dt;const f=Math.max(0,1-dt*5);l.vx*=f;l.vy*=f;if(Math.abs(l.vx)+Math.abs(l.vy)<4){l.vx=l.vy=0}collide(l)}
  const d=D(l.x,l.y,P.x,P.y);
  if(mr&&d<mr&&d>1&&l.t>0.3){const s=Math.min(d,(200+(mr-d)*2.5)*dt);l.x+=(P.x-l.x)/d*s;l.y+=(P.y-l.y)/d*s}
  if(d<P.r+9&&l.t>0.25){N.loot.splice(i,1);
   if(l.raw){G.carried+=l.v;txt(l.x,l.y-12,'+'+Math.round(l.v),'#ffd36b');SFX.coin()}
   else if(l.k==='gem'){give(l.v,l.x,l.y,l.hue);N.st.gems++;SFX.gem();parts(l.x,l.y,10,l.hue,70,0.5);addMult(0.1+0.05*lvC('gem')+(hasT('magpie')?0.15:0),l.x,l.y-6)}
   else if(l.k==='purse'){give(l.v,l.x,l.y);SFX.pick()}
   else if(l.k==='mat'){pickMat(l)}
   else{give(l.v,l.x,l.y,l.k==='silver'?'#e8eef8':null);SFX.coin();N.parts.push({x:l.x,y:l.y-4,vx:0,vy:-20,t:0,T:0.3,c:'#fff6c0',s:1})}}
 }
 if(ic('rat')){N.ratT-=dt;if(N.ratT<=0){N.ratT=9;const c=awake().filter(g=>g.type!=='eye'&&g.state!=='alert');if(c.length){const g=pick(c);const a=g.dir+Math.PI+rnd(-.5,.5);const tx=clamp(g.x+Math.cos(a)*110,BW+10,W-BW-10),ty=clamp(g.y+Math.sin(a)*110,BW+10,H-BW-10);proj('rat',P.x,P.y,tx,ty,0.9,()=>{makeNoise(tx,ty,140,'distract');txt(tx,ty-14,'squeak!','#d9b38c')})}}}
 for(const t of N.torches)if(t.out>0){t.out-=dt;if(R()<dt*3)N.parts.push({x:t.x+rnd(-1,1),y:t.y-10,vx:rnd(-4,4),vy:-14,t:0,T:1.4,c:'#5a5a62',s:1});if(t.out<=0){t.out=0;parts(t.x,t.y-10,10,'#ffb35c',60,0.5)}}
 for(let i=N.proj.length-1;i>=0;i--){const p=N.proj[i];p.t+=dt;if(p.t>=p.T){N.proj.splice(i,1);p.cb()}}
 for(let i=N.decoys.length-1;i>=0;i--){const dc=N.decoys[i];dc.t-=dt;const ox=dc.x,oy=dc.y;dc.x+=dc.vx*dt;dc.y+=dc.vy*dt;collide(dc);dc.anim+=D(ox,oy,dc.x,dc.y);if(dc.t<=0){N.decoys.splice(i,1);parts(dc.x,dc.y-10,16,'#7ff5d2',70,0.6);for(const g of N.guards)if(g.lure===dc){g.lure=null;if(g.state==='alert'){g.state='search';g.searchT=4;g.lastSeen={x:dc.x,y:dc.y};g.path=null;g.wait=1;g.lookBase=g.dir;g.sus=0.6;setIcon(g,'?')}}}}
 N.smokes=N.smokes.filter(s=>(s.t-=dt)>0);N.moss=N.moss.filter(m=>(m.t-=dt)>0);
 updFx(dt);
 const anyAlert=N.guards.some(g=>g.state==='alert'&&g.ko<=0&&g.sleep<=0&&g.type!=='eye');
 N.danger=lerp(N.danger,anyAlert?1:0,Math.min(1,dt*4));
 if(anyAlert){N.alarm=Math.min(100,N.alarm+2*dt*(G.f.alarmMul||1));N.calmT=0}else{N.alarm=Math.max(0,N.alarm-3.2*dt);N.calmT=(N.calmT||0)+dt}
 checkAlarm();
 if(!N.hasHeart){if(anyAlert)musPlay('chase');else if(N.calmT>3)musPlay(nightSong())}
 if(N.cash){N.cash.t+=dt;if(N.cash.t>2.2)N.cash=null}
 if(N.obj&&!N.obj.o.end&&!N.objDone&&N.obj.o.v()>=N.obj.n){N.objDone=true;banner('Contract complete!','#7ff5d2',2.2);SFX.lvl()}
 if(N.hasHeart&&P.inHide){gameOver(true);return}
 if(left<=0)endNightTrans();
}
function updFx(dt){
 N.noises=N.noises.filter(n=>(n.t+=dt)<0.7);
 {const pc=PREF.low?250:700;if(N.parts.length>pc)N.parts.splice(0,N.parts.length-pc)};if(N.texts.length>40)N.texts.splice(0,N.texts.length-40);for(const p of N.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=0.94;p.vy=p.vy*0.94+(p.g||0)*dt}N.parts=N.parts.filter(p=>p.t<p.T);
 for(const t of N.texts){t.t+=dt;t.y-=(t.t<0.2?40:14)*dt}N.texts=N.texts.filter(t=>t.t<1.3);
 for(const g of N.ghosts)g.t+=dt;N.ghosts=N.ghosts.filter(g=>g.t<0.25);
 for(const b of N.bubbles)b.t+=dt;N.bubbles=N.bubbles.filter(b=>b.t<b.T);
 for(const w of N.swings)w.t+=dt;N.swings=N.swings.filter(w=>w.t<0.2);
 N.fr=(N.fr|0)+1;updScent(dt);N.markT-=dt;updCritters(dt);storyUpdate(dt);updTrees(dt);worldUpdate(dt);updDisguise(dt);heistUpdate(dt);extrasUpdate(dt);cityUpdate(dt);updAlly(dt);tutUpdate();if((N.fr|0)%30===0)metaTick();
 if(P&&P.moving&&!P.sneak&&mode==='play'){P.stepT=(P.stepT||0)-dt;if(P.stepT<=0){P.stepT=0.22;const c3=N.ti===0?pick(['#58a838','#7c5c3c']):N.ti===1?'#9c8c7c':'#8888a0';for(let i=0;i<2;i++)N.parts.push({x:P.x+rnd(-4,4),y:P.y+3,vx:rnd(-18,18)-Math.cos(P.face)*14,vy:rnd(-20,-6),t:0,T:rnd(0.35,0.6),c:c3,s:1,g:40})}}updWind(dt);updPets(dt);
 if(N.ti!==1&&N.amb.filter(a=>a.k==='mote').length<18&&R()<dt*4){const x=rnd(cam.x,cam.x+VWW*2),y=rnd(cam.y,cam.y+VHH*2);N.amb.push({k:'mote',x,y,vx:0,vy:rnd(-8,-3),t:0,T:rnd(4,8),ph:R()*6,c:pick(['127,245,210','248,216,120','248,184,248'])})}
 for(const g of N.guards){if(g.ko>0||g.sleep>0||g.type==='eye'||g.state==='alert')continue;g.sayT-=dt;if(g.sayT<=0){g.sayT=rnd(9,22);if(D(g.x,g.y,cam.x+VWW,cam.y+VHH)<VWW*2.2)say(g,pick(g.boss?LN.boss:g.type==='dog'?LN.dog:LN.idle),2.6)}}
 if(N.msg){N.msg.t-=dt;if(N.msg.t<=0)N.msg=null}
 if(N.tip){N.tip.t-=dt;if(N.tip.t<=0)N.tip=null}
 // ambient particles
 for(const t of N.torches)if(t.out===0&&R()<dt*0.5&&N.amb.filter(m=>m.k==='moth'&&m.tt===t).length<3&&D(t.x,t.y,cam.x+VWW,cam.y+VHH)<VWW*1.5)N.amb.push({k:'moth',tt:t,x:t.x,y:t.y-20,t:0,T:rnd(6,12),r:rnd(8,18),w:rnd(3,6)*(R()<0.5?-1:1),ph:R()*6});
 for(const t of N.torches)if(t.out===0&&R()<dt*2.5)N.amb.push({k:'ember',x:t.x+rnd(-2,2),y:t.y-14,vx:rnd(-6,6),vy:rnd(-30,-18),t:0,T:rnd(0.8,1.6)});
 const want=N.ti===0?40:25;
 if(N.amb.filter(a=>a.k!=='ember').length<want&&R()<dt*10){const x=rnd(cam.x-40,cam.x+VWW+40),y=rnd(cam.y-40,cam.y+VHH+40);N.amb.push(N.ti===0?{k:'fly',x,y,vx:rnd(-8,8),vy:rnd(-8,8),t:0,T:rnd(4,9),ph:R()*6}:{k:'dust',x,y,vx:rnd(-3,3),vy:rnd(2,6),t:0,T:rnd(5,10),ph:R()*6})}
 for(const a of N.amb){a.t+=dt;if(a.k==='moth'){const an=a.t*a.w+a.ph;a.x=a.tt.x+Math.cos(an)*a.r+Math.sin(a.t*13)*2;a.y=a.tt.y-22+Math.sin(an*1.3)*a.r*0.6;if(a.tt.out>0)a.t=a.T;continue}if(a.k==='mote'){a.vx=wind(a.x)*40}if(a.k==='fly'){a.vx+=rnd(-20,20)*dt;a.vy+=rnd(-20,20)*dt;a.vx=clamp(a.vx,-15,15);a.vy=clamp(a.vy,-15,15)}a.x+=a.vx*dt;a.y+=a.vy*dt}
 N.amb=N.amb.filter(a=>a.t<a.T);
}
function updateMenu(dt){N.time+=dt;updateGuards(dt);AU.src=null;for(const t of N.torches)if(t.out>0)t.out-=dt;updFx(dt)}

// ================= speech bubbles, enemy health, melee hit, background life
const LN={
 idle:['Lantern Law, lads. No light, no mercy.','Thirty winters without a proper sunrise…','Praise the Dawn. Or else.','So boring…','Yaaawn…','Who ate my sandwich?','Three more hours of watch.','Nice night for a stroll.','Heard about the pixie thief?','The captain was yelling again.','I should oil this armor.','Was that a cat?','Dark as a pocket in here.','My stomach is growling.','How many torches are there?','Mom said: be a baker.','This helmet pinches.','Where did I leave my keys?','Left, right… left, right…'],
 dog:['Woof!','Grrr…','*sniff sniff*','*scratches*','Woof woof!','*yawns*'],
 sus:['Huh?','Who goes there?','Show yourself!','I heard something…','Hello?','Come out!'],
 calm:['Just the wind.','Must have imagined it.','Back to my post.','Rats again…','Nothing here.'],
 alert:['Halt!','Thief!','There!','Get them!','Gotcha!','Alarm! ALARM!'],
 wake:['My head…','What happened?!','Who hit me?!','Where is my purse?!'],
 boss:['The light sees all.','Dawn is near, thief.','The Heart of Dawn is mine.','I sense a shadow…'],
 chat:[['Seen anything?','Just rats.'],['Heard about the pixie?','Just a fairy tale.'],['Got any change?','Someone stole my purse!'],['Long night…','They all are.'],['That dog growls at me.','Because you stink.'],['Dice after the shift?','I always lose.'],['Is the captain asleep?','He snores with his eyes open.'],['Nice helmet.','Borrowed it.']]
};
function say(e,str,T){if(!N||!e)return;if(e.orc&&LN.idle.includes(str))str=pick(['Grr. Boss say guard gold.','Me hungry.','Guild pay double. Me like Guild.','Smell… thief?']);else if(e.gob&&LN.idle.includes(str))str=pick(['Counting… counting… who moved the decimal?!','Interest is compound, boys!','Eyes open, gold safe!','Ooh, shiny!']);N.bubbles=N.bubbles.filter(b=>b.e!==e);if(N.bubbles.length>=5)N.bubbles.shift();N.bubbles.push({e,s:str,t:0,T:T||2.4});if(e.type)e.say=1;if(mode==='play'&&P&&D(e.x,e.y,P.x,P.y)<520)SFX.blip(e===P?1:e.k?2:e.type==='dog'?3:0)}
function dmgGuard(g,n){if(g.type==='eye'||g.down||!g.maxHp)return;g.hp=Math.max(0,g.hp-n);g.flash=0.15;txt(g.x,g.y-24,'−'+n,'#f83800');parts(g.x,g.y-14,6,'#fcfcfc',60,0.3);
 if(g.hp<=0){if(g.boss){g.sleep=6;g.hp=Math.ceil(g.maxHp/2);banner('Inquisitor stunned!','#f87858',2);say(g,'The light… fades…',2)}
  else{g.down=true;g.ko=1e9;g.state='patrol';g.path=null;g.sus=0;g.pick=0;g.lure=null;g.found=false;say(g,pick(['Good night…','Mommy…','Oof…','Ugh…']),1.8);addMult(0.3,g.x,g.y);if(g.purse>0){N.loot.push({k:'purse',v:g.purse,x:g.x,y:g.y,vx:rnd(-60,60),vy:rnd(-60,60),t:0,r:5,ph:0});g.purse=0}}}}
function tryHit(){if(mode!=='play')return;N.tutHit=1;if(P.hitCd>0)return;P.hitCd=0.6;N.swings.push({x:P.x,y:P.y,a:P.face,t:0});SFX.swing();if(P.layer){layerHit();return}if(lockTap())return;if(tryCrowd())return;if(tryDisguise())return;if(hitRival())return;if(hitProp())return;if(smashNear())return;if(hitPet())return;if(fantasyHit())return;
 let best=null,bd=1e9;for(const g of N.guards){if(g.type==='eye'||g.down)continue;const d=D(g.x,g.y,P.x,P.y);if(d<g.r+P.r+16&&d<bd){bd=d;best=g}}
 if(!best){makeNoise(P.x,P.y,30*noiseMul(),'step');return}
 P.face=Math.atan2(best.y-P.y,best.x-P.x);
 const asleep=best.ko>0||best.sleep>0||best.doze>0||best.trip>0,a=Math.atan2(P.y-best.y,P.x-best.x),behind=asleep||(Math.abs(angD(best.dir,a))>1.9&&best.state!=='alert');
 SFX.thud();N.shake=Math.max(N.shake,3);
 if(behind){dmgGuard(best,2);if(!best.down&&!best.boss){best.ko=Math.max(best.ko,2.5);best.doze=0;best.trip=0;best.state='patrol';best.path=null;best.sus=0;best.found=false}makeNoise(best.x,best.y,50*noiseMul(),'thud');if(!best.down&&R()<0.5)say(best,pick(['Ugh!','Who…?!']),1.2)}
 else{dmgGuard(best,1);if(!best.down){best.stun=0.5;best.hitCd=Math.max(best.hitCd,0.6);say(best,pick(['Ouch!','You rascal!','Ow, my nose!']),1.4);if(best.state!=='alert'){best.sus=1;best.lastSeen={x:P.x,y:P.y};goAlert(best)}}}
}
function idleEvent(g){
 const r=R();
 if(g.type==='dog'){if(r<0.3){g.spin=1.4;say(g,'Woof! Woof!',1.4)}else if(r<0.5)say(g,'*sniff*',1.6);return}
 if(g.boss||g.type==='eye')return;
 const mate=N.guards.find(o=>o!==g&&o.type!=='dog'&&o.type!=='eye'&&!o.boss&&o.state==='patrol'&&o.ko<=0&&o.sleep<=0&&D(o.x,o.y,g.x,g.y)<110);
 if(mate&&r<0.6){const pr=pick(LN.chat);g.wait=Math.max(g.wait,4);mate.wait=Math.max(mate.wait,4);mate.path=null;g.lookBase=g.dir=Math.atan2(mate.y-g.y,mate.x-g.x);mate.lookBase=mate.dir=Math.atan2(g.y-mate.y,g.x-mate.x);say(g,pr[0],2.2);mate.chat={s:pr[1],t:1.5};return}
 if(r<0.14){g.doze=rnd(4,7);g.wait=g.doze+0.5;say(g,'Zzz…',1.5);return}
 if(r<0.32)say(g,pick(LN.idle),2.6);
}
function updCritters(dt){
 for(const c of N.crit){
  c.sayT=(c.sayT||10)-dt;
  if(c.k==='rat'||c.k==='mouse'){const dp=P&&mode!=='menu'?D(c.x,c.y,P.x,P.y):999;
   if(dp<50){const a=Math.atan2(c.y-P.y,c.x-P.x);c.tx=c.x+Math.cos(a)*120;c.ty=c.y+Math.sin(a)*120;c.wait=0}
   if(c.wait>0)c.wait-=dt;else{const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);if(d<4){c.wait=rnd(0.5,3);const p=randomFreePoint(c,240);c.tx=p.x;c.ty=p.y}else{const sp=(dp<60||c.scared>0?(c.k==='mouse'?190:160):(c.k==='mouse'?70:95))*dt,ox=c.x,oy=c.y;c.x+=dx/d*Math.min(sp,d);c.y+=dy/d*Math.min(sp,d);collide(c);c.vx=c.x-ox;c.anim+=D(ox,oy,c.x,c.y);if(D(ox,oy,c.x,c.y)<sp*0.2){c.wait=0.5;const p=randomFreePoint(c,240);c.tx=p.x;c.ty=p.y}}}
   if(c.scared>0)c.scared-=dt;
   if(c.sayT<=0){c.sayT=rnd(10,25);const g=N.guards.find(g=>g.type!=='eye'&&g.ko<=0&&g.sleep<=0&&g.state==='patrol'&&D(g.x,g.y,c.x,c.y)<90);if(g){if(g.type==='dog'){say(g,'WOOF!',1.2);g.spin=0.8}else say(g,c.k==='mouse'?pick(['Eek! A mouse!','Where\'s that cat when you need it?']):pick(['Ew, a rat!','Aaah! A rat!','Shoo, vermin!']),2)}else if(R()<0.5)say(c,'squeak!',1.1)}
  }else if(c.k==='cat'){
   if(c.sit>0)c.sit-=dt;let tgt=null;
   if(c.follow>0&&P&&mode!=='menu'){c.follow-=dt;if(D(c.x,c.y,P.x,P.y)>30)tgt=P}
   if(!tgt&&c.chase){if(N.crit.includes(c.chase)&&D(c.x,c.y,c.chase.x,c.chase.y)<280){tgt=c.chase;tgt.scared=1;tgt.wait=0;if(D(c.x,c.y,tgt.x,tgt.y)<12){parts(tgt.x,tgt.y,8,N.ti===0?'#58a838':'#9c8c7c',60,0.5,{g:120});if(R()<0.5){say(tgt,'squeak!!',1);say(c,'Mrrr?',1.2)}else say(c,'Mrrr! Got you!',1.6);const p=randomFreePoint(null);tgt.x=p.x;tgt.y=p.y;c.chase=null;c.sit=3;tgt=null}}else c.chase=null}
   if(!tgt&&!c.chase&&c.sit<=0&&R()<dt*0.3){const rs=N.crit.filter(o=>(o.k==='rat'||o.k==='mouse')&&D(o.x,o.y,c.x,c.y)<220);if(rs.length){c.chase=pick(rs);say(c,'!',0.8)}}
   if(P&&mode==='play'&&D(c.x,c.y,P.x,P.y)<40&&c.follow<=0&&R()<dt*0.6){c.follow=6;say(c,'Purr…',1.6)}
   if(!tgt&&c.sit<=0){if(c.wait>0)c.wait-=dt;else{const dx=c.tx-c.x,dy=c.ty-c.y;if(Math.hypot(dx,dy)<6){c.wait=rnd(1,4);c.sit=R()<0.5?rnd(2,5):0;const p=randomFreePoint(c,300);c.tx=p.x;c.ty=p.y}else tgt={x:c.tx,y:c.ty}}}
   if(tgt){const sp=(c.chase?130:c.follow>0?110:45)*dt,dx=tgt.x-c.x,dy=tgt.y-c.y,d=Math.hypot(dx,dy)||1,ox=c.x,oy=c.y;c.x+=dx/d*Math.min(sp,d);c.y+=dy/d*Math.min(sp,d);collide(c);c.vx=c.x-ox;c.anim+=D(ox,oy,c.x,c.y);c.sit=0;if(D(ox,oy,c.x,c.y)<sp*0.2){const p=randomFreePoint(c,300);c.tx=p.x;c.ty=p.y;c.chase=null}}
   if(c.sayT<=0){c.sayT=rnd(12,25);const g=N.guards.find(g=>g.type==='guard'&&g.ko<=0&&g.sleep<=0&&g.state==='patrol'&&D(g.x,g.y,c.x,c.y)<110);if(g)say(g,pick(['Here, kitty kitty…','Has anyone seen my cat?','Hey, kitty!']),2.2);else say(c,'Meow.',1.3)}
  }else if(c.k==='frog'){if(c.hop>0){c.hop-=dt;c.x+=c.hx*dt;c.y+=c.hy*dt;collide(c)}else{c.wait-=dt;if(c.wait<=0){c.wait=rnd(1.5,5);c.hop=0.35;const a=R()*TAU;c.hx=Math.cos(a)*60;c.hy=Math.sin(a)*60}}if(c.sayT<=0){c.sayT=rnd(12,30);say(c,'Ribbit!',1.1)}}
  else if(c.k==='bird'||c.k==='bat'){c.x+=c.vx*dt;c.y+=c.vy*dt+Math.sin(N.time*3+c.ph)*(c.k==='bat'?40:6)*dt;c.t-=dt}
 }
 N.crit=N.crit.filter(c=>!(c.t!==undefined&&c.t<=0));
 N.flyT-=dt;if(N.flyT<=0){N.flyT=rnd(6,13);const k=N.ti===0?'bird':'bat',fromL=R()<0.5,y=cam.y+rnd(20,VHH*2-40),x=fromL?cam.x-20:cam.x+VWW*2+20,n=k==='bird'?ri(1,3):ri(1,2);for(let i=0;i<n;i++)N.crit.push({k,x:x+(fromL?-i*24:i*24),y:y+i*12,vx:(fromL?1:-1)*rnd(90,130),vy:rnd(-15,15),t:VWW*2/80+4,ph:R()*6,r:3})}
}

// ================= wind, physics, pets
function wind(x){let w=0.22+0.12*Math.sin(N.time*0.6);for(const g of N.gusts){const d=(x-g.x)/150;w+=g.s*Math.exp(-d*d)}return w}
function updWind(dt){
 N.gustT-=dt;if(N.gustT<=0){N.gustT=N.weather==='wind'?rnd(1.2,3):rnd(4,9);N.gusts.push({x:-250,v:rnd(200,280),s:rnd(0.8,1.4)})}
 for(const g of N.gusts)g.x+=g.v*dt;N.gusts=N.gusts.filter(g=>g.x<W+300);
 // liście / płatki niesione podmuchem
 for(const g of N.gusts){if(R()<dt*g.s*14){const vx0=cam.x,vy0=cam.y;const x=clamp(g.x+rnd(-60,60),vx0-20,vx0+VWW*2+20),y=rnd(vy0,vy0+VHH*2);const pal=N.ti===0?['#f8d878','#58d854','#f878f8','#e45c10','#fcfcfc']:N.ti===1?['#f8b800','#ac7c00','#bcbcbc']:['#bcbcbc','#f8a4c0','#787878'];N.leaves.push({x,y,z:rnd(6,26),vx:rnd(40,90),vy:rnd(-12,12),t:0,T:rnd(2,4),c:pick(pal),ph:R()*6})}}
 for(const l of N.leaves){const w=wind(l.x)*(l.fall&&l.z<=0?0.12:1);l.t+=dt;l.x+=(l.vx*0.4+w*120)*dt;l.y+=(l.vy+Math.sin(l.t*5+l.ph)*14)*dt;l.z=Math.max(0,l.z+Math.sin(l.t*3+l.ph)*8*dt-(l.fall?16:4)*dt);if(l.fall&&l.z<=0){l.vx*=0.9;l.vy=0}}
 N.leaves=N.leaves.filter(l=>l.t<l.T&&l.x<W+40);
 // krzaki szeleszczą, gdy ktoś przez nie przechodzi
 for(const b of N.bushes){b.shake=Math.max(0,(b.shake||0)-dt*2.5);const who=[P,...N.guards];for(const e of who){if(!e||(e===P&&mode==='menu'))continue;if(D(e.x,e.y,b.x,b.y)<b.r&&(e===P?P.moving:e.mv)){if((b.shake||0)<0.5){b.shake=1;for(let i=0;i<3;i++)N.parts.push({x:b.x+rnd(-b.r*0.6,b.r*0.6),y:b.y-rnd(4,20),vx:rnd(-40,40),vy:rnd(-60,-20),t:0,T:0.8,c:N.ti===0?'#58d854':N.ti===1?'#f8b800':'#9878f8',s:1,g:220})}}}}
 // worek na sprężynie
 if(P){if(!P.sk)P.sk={x:P.x,y:P.y,vx:0,vy:0};const ax=P.x-Math.cos(P.face)*7,ay=P.y-8;const k=140,dmp=9;P.sk.vx+=((ax-P.sk.x)*k-P.sk.vx*dmp)*dt;P.sk.vy+=((ay-P.sk.y)*k-P.sk.vy*dmp+120)*dt;P.sk.x+=P.sk.vx*dt;P.sk.y+=P.sk.vy*dt;if(D(P.sk.x,P.sk.y,ax,ay)>24){P.sk.x=ax;P.sk.y=ay}}
 for(const g of N.guards){g.vxs=lerp(g.vxs||0,(g.x-(g.lx??g.x))/Math.max(dt,1e-3),Math.min(1,dt*10));g.lx=g.x}
 if(P){P.vxs=lerp(P.vxs||0,(P.x-(P.lx??P.x))/Math.max(dt,1e-3),Math.min(1,dt*10));P.lx=P.x}
 // łupy z wysokością i odbiciem
 for(const l of N.loot){if(l.vz===undefined){l.z=0;l.vz=(l.vx||l.vy)?rnd(140,230):0}if(l.z>0||l.vz>0){l.vz-=900*dt;l.z+=l.vz*dt;if(l.z<=0){l.z=0;if(Math.abs(l.vz)>70){l.vz=-l.vz*0.42;if(l.k!=='gem')SFX.coin&&mode==='play'&&D(l.x,l.y,P.x,P.y)<300&&R()<0.3&&SFX.coin()}else l.vz=0}}}
}
function updPets(dt){
 for(const c of N.crit){
  if(c.k==='kobold'){c.sayT-=dt;if(c.run>0)c.run-=dt;const dp=P&&mode!=='menu'?D(c.x,c.y,P.x,P.y):999;
   if(dp<80&&c.run<=0&&(!P.sneak||dp<40)){c.run=1.5;const a=Math.atan2(c.y-P.y,c.x-P.x);const p=randomFreePoint(c,260);c.tx=p?p.x:c.x+Math.cos(a)*120;c.ty=p?p.y:c.y+Math.sin(a)*120;c.tgt=null;if(R()<0.5)say(c,pick(['You no take candle!','Eep!','Mine! All mine!']),1.4)}
   if(!c.tgt&&c.run<=0&&R()<dt*0.8){let best=null,bd=220;for(const l of N.loot)if(l.k==='coin'||l.k==='silver'){const d=D(l.x,l.y,c.x,c.y);if(d<bd){bd=d;best=l}}if(best){c.tgt=best;c.tx=best.x;c.ty=best.y}}
   if(c.tgt&&!N.loot.includes(c.tgt))c.tgt=null;
   if(c.wait>0&&!c.tgt&&c.run<=0)c.wait-=dt;else{const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);
    if(d<5){if(c.tgt){N.loot.splice(N.loot.indexOf(c.tgt),1);c.sack+=c.tgt.v||1;c.tgt=null;if(R()<0.4)say(c,pick(['Shiny!','Mine!','Hee hee!']),1.1)}c.wait=rnd(0.5,2.5);const p=randomFreePoint(c,200);if(p){c.tx=p.x;c.ty=p.y}}
    else{const sp=(c.run>0?150:c.tgt?95:60)*dt,ox=c.x,oy=c.y;c.x+=dx/d*Math.min(sp,d);c.y+=dy/d*Math.min(sp,d);collide(c);c.vx=c.x-ox;c.anim+=D(ox,oy,c.x,c.y);if(D(ox,oy,c.x,c.y)<sp*0.2){const p=randomFreePoint(c,200);if(p){c.tx=p.x;c.ty=p.y}c.tgt=null}}}
   if(c.sayT<=0){c.sayT=rnd(12,25);const g=N.guards.find(g=>g.type!=='eye'&&g.type!=='dog'&&g.ko<=0&&g.sleep<=0&&g.state==='patrol'&&D(g.x,g.y,c.x,c.y)<110);
    if(g)say(g,g.orc?pick(['Grr. Kobold. Tasty.','Me squash it later.']):g.gob?pick(['Oi! Thieving lizard!','That\'s MY candle!']):pick(['Blasted kobolds!','Who let the candle-rats in?']),2);else say(c,pick(['Candle! Candle!','*sniff sniff*','Gold smell.']),1.2)}}
  else if(c.k==='wisp'){c.ph+=dt;const dp=P&&mode!=='menu'?D(c.x,c.y,P.x,P.y):999;if(dp<90&&R()<dt*0.3&&c.fol<=0){c.fol=rnd(4,8)}
   let tx=c.hx+Math.cos(c.ph*0.5)*40,ty=c.hy+Math.sin(c.ph*0.7)*26;if(c.fol>0&&P){c.fol-=dt;tx=P.x+Math.cos(c.ph*2)*22;ty=P.y-20+Math.sin(c.ph*2)*10}
   c.x+=(tx-c.x)*Math.min(1,dt*1.5);c.y+=(ty-c.y)*Math.min(1,dt*1.5);c.trail.push([c.x,c.y]);if(c.trail.length>8)c.trail.shift();
   c.sayT-=dt;if(c.sayT<=0&&dp<140){c.sayT=rnd(14,26);say(c,pick(['*tinkle*','Free… us…','This way…']),1.4)}}
 }
 if(N.flockT>0){N.flockT-=dt;if(N.flockT<=0&&N.crit.filter(o=>o.k==='pigeon'||o.k==='sparrow').length<14)spawnFlock(N.flockK||'pigeon')}
 for(const sh of N.shrooms){if(sh.sp>0)sh.sp-=dt;if(sh.k==='fae'&&R()<dt*0.25&&D(sh.x,sh.y,cam.x+VWW,cam.y+VHH)<VWW*1.4)N.parts.push({x:sh.x,y:sh.y-6,vx:rnd(-4,4),vy:rnd(-16,-8),t:0,T:rnd(1.5,2.5),c:pick(['#a4e4fc','#d8b8f8','#7ff5d2']),s:1,g:-2});
  if(P&&mode==='play'&&sh.sp<=0&&D(sh.x,sh.y,P.x,P.y)<10){sh.sp=3;for(let i=0;i<10;i++)N.parts.push({x:sh.x,y:sh.y-4,vx:rnd(-30,30),vy:rnd(-50,-15),t:0,T:rnd(0.8,1.6),c:sh.k==='red'?'#f8d878':sh.k==='fae'?'#a4e4fc':'#d8c8a0',s:1,g:-8})}}
 for(const c of N.crit){
  if(c.k==='pigeon'||c.k==='sparrow'){c.sayT-=dt;c.peck+=dt*(c.k==='sparrow'?4:2.5);
   const dp=P&&mode!=='menu'?D(c.x,c.y,P.x,P.y):999,cat=N.crit.find(o=>o.k==='cat'&&D(o.x,o.y,c.x,c.y)<50&&o.sit<=0);
   if((dp<(P&&P.sneak?34:75))||cat||N.noises.some(n=>D(n.x,n.y,c.x,c.y)<n.r*0.7)||N.guards.some(g=>g.state==='alert'&&D(g.x,g.y,c.x,c.y)<60)){scareFlock(c);continue}
   if(c.wait>0)c.wait-=dt;else{c.wait=rnd(0.6,2.2);const nx=c.hx+rnd(-28,28),ny=c.hy+rnd(-14,14);if(!ptBlocked(nx,ny,4)){c.vx=nx<c.x?-1:1;c.hop=0.25;c.ox=c.x;c.oy=c.y;c.nx=nx;c.ny=ny}}
   if(c.hop>0){c.hop-=dt;const k=1-Math.max(0,c.hop)/0.25;c.x=lerp(c.ox,c.nx,k);c.y=lerp(c.oy,c.ny,k)}
   for(const gr of N.grain)if(gr.a>0&&D(gr.x,gr.y,c.x,c.y)<3&&R()<dt*0.5)gr.a=0;
   if(c.sayT<=0){c.sayT=rnd(10,24);say(c,c.k==='pigeon'?pick(['Coo.','Croo-croo…','*peck*']):pick(['Tweet!','Chirp!']),1)}
   continue}
  if(c.k==='sheep'||c.k==='pig'){
   c.sayT-=dt;if(c.run>0)c.run-=dt;
   const dp=P&&mode!=='menu'?D(c.x,c.y,P.x,P.y):999;
   if(dp<70&&P.moving&&!P.sneak&&c.run<=0){c.run=1.2;const a=Math.atan2(c.y-P.y,c.x-P.x);c.tx=c.x+Math.cos(a)*140;c.ty=c.y+Math.sin(a)*140;c.wait=0;c.eat=0;if(R()<0.5)say(c,c.k==='sheep'?'Baa!':'Oink!',1)}
   if(c.eat>0){c.eat-=dt;if(c.eat<=0)c.wait=0}
   else if(c.wait>0){c.wait-=dt;if(c.wait<=0&&R()<0.5)c.eat=rnd(1.5,4)}
   else{const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);if(d<5){c.wait=rnd(1,4);const p=randomFreePoint(c,220);c.tx=p.x;c.ty=p.y}else{const sp=(c.run>0||c.shorn>0?150:26)*dt,ox=c.x,oy=c.y;c.x+=dx/d*Math.min(sp,d);c.y+=dy/d*Math.min(sp,d);collide(c);c.vx=c.x-ox;c.anim+=D(ox,oy,c.x,c.y);if(D(ox,oy,c.x,c.y)<sp*0.2){const p=randomFreePoint(c,220);c.tx=p.x;c.ty=p.y}}}
   if(c.shorn>0)c.shorn-=dt;
   if(c.sayT<=0){c.sayT=rnd(10,24);const g=N.guards.find(g=>g.type!=='eye'&&g.ko<=0&&g.sleep<=0&&g.state==='patrol'&&D(g.x,g.y,c.x,c.y)<110);
    if(g)say(g,c.k==='sheep'?(c.shorn>0?'Who shaved the sheep?!':pick(['Nice sheep.','Shoo, woolly!','Is that my lunch?'])):pick(['Who let the pig in?','Back to the pen, porky!']),2.2);
    else say(c,c.k==='sheep'?pick(['Baa.','Baaa…','*munch*']):pick(['Oink.','*snort*','Oink oink!']),1.3)}
  }else if(c.k==='crow'){
   c.peck=(c.peck||0)+dt;c.sayT-=dt;
   const dp=P&&mode!=='menu'?D(c.x,c.y,P.x,P.y):999;
   if(dp<70||N.noises.some(n=>D(n.x,n.y,c.x,c.y)<n.r*0.8)){c.k='bird';c.vx=(c.x<(P?P.x:0)?-1:1)*rnd(110,150);c.vy=-rnd(40,80);c.t=4;c.ph=R()*6;say(c,'Caw!',0.9);const ox=c.x;{const n0=N;setTimeout(()=>{if(N===n0&&N.crit){const p=randomFreePoint(null);if(p)N.crit.push({k:'crow',x:p.x,y:p.y,r:3,peck:0,sayT:rnd(8,20)})}},8000)}}
   else if(c.sayT<=0){c.sayT=rnd(10,25);say(c,pick(['Caw.','*peck peck*','Caaaw!']),1.1)}
  }
 }
}
function spawnFlock(kind){const p=randomFreePoint(null);if(!p)return;const n=ri(4,7);for(let i=0;i<14;i++)N.grain.push({x:p.x+rnd(-26,26)|0,y:p.y+rnd(-14,14)|0,a:1});
 for(let i=0;i<n;i++)N.crit.push({k:kind,x:p.x+rnd(-24,24),y:p.y+rnd(-12,12),hx:p.x,hy:p.y,peck:R()*3,hop:0,vx:R()<0.5?-1:1,r:2,sayT:rnd(6,20),wait:rnd(0,2)})}
function scareFlock(c){const hx=c.hx,hy=c.hy;for(const o of N.crit)if((o.k==='pigeon'||o.k==='sparrow')&&o.hx===hx&&o.hy===hy){o.k='bird';o.vx=(R()<0.5?-1:1)*rnd(100,160);o.vy=-rnd(50,90);o.t=4;o.ph=R()*6;for(let i=0;i<2;i++)N.parts.push({x:o.x,y:o.y-4,vx:rnd(-50,50),vy:rnd(-60,-20),t:0,T:rnd(0.8,1.5),c:c.k==='pigeon'?'#bcbcc8':'#ac7c00',s:1,g:40})}
 say(c,c.k==='pigeon'?'*flap flap*':'Tweet!',0.9);N.flockT=rnd(10,18);N.flockK=c.k==='sparrow'?'sparrow':'pigeon'}
function updTrees(dt){if(!N.fruits)N.fruits=[];const x0=cam.x-60,x1=cam.x+VWW*2+60,y0=cam.y-60,y1=cam.y+VHH*2+120;
 for(const o of N.obs){if(!o.tree)continue;const tx=o.x+o.w/2,ty=o.y+o.h;if(tx<x0||tx>x1||ty<y0||ty>y1)continue;const w=wind(tx);
  if(R()<dt*(0.25+w*1.6)){const lc=seasonLeaf()||(o.autumn?pick(['#d87818','#f8c050','#a0480c']):pick(['#3c9a2c','#8cd050','#1e6a1c','#c8b030']));N.leaves.push({x:tx+rnd(-o.canopyR*0.4,o.canopyR*0.4),y:ty+rnd(0,10),z:o.canopyZ*rnd(0.6,1),vx:rnd(5,25),vy:rnd(-6,6),t:0,T:rnd(6,9),c:lc,ph:R()*6,fall:1})}
  if(o.apple&&o.apples&&o.apples.length&&N.fruits.length<10&&R()<dt*0.035){o.apples.pop();N.fruits.push({x:tx+rnd(-o.canopyR*0.35,o.canopyR*0.35),y:ty+rnd(2,14),z:o.canopyZ*0.8,vz:0,vx:rnd(-10,10),t:0,rest:0})}}
 for(let i=N.fruits.length-1;i>=0;i--){const f2=N.fruits[i];f2.t+=dt;if(f2.z>0||f2.vz>0){f2.vz-=700*dt;f2.z+=f2.vz*dt;if(f2.z<=0){f2.z=0;if(Math.abs(f2.vz)>60){f2.vz=-f2.vz*0.38;f2.vx*=0.7;if(D(f2.x,f2.y,P.x,P.y)<260&&SFX.blip)SFX.blip()}else{f2.vz=0}}f2.x+=f2.vx*dt}else{f2.x+=f2.vx*dt;f2.vx*=Math.max(0,1-dt*3);f2.rest+=dt}
  if(P&&mode==='play'&&f2.z<4&&D(f2.x,f2.y,P.x,P.y)<14){N.fruits.splice(i,1);if(G.hp<maxHp()){G.hp=Math.min(maxHp(),G.hp+1);txt(P.x,P.y-34,'+1 health','#8ff0a8')}else txt(P.x,P.y-34,'Crunch!','#f87858');parts(P.x,P.y-10,6,'#f8f0c0',40,0.4);SFX.coin();continue}
  const cat=N.guards.find(g=>g.state==='patrol'&&g.ko<=0&&g.sleep<=0&&g.type!=='eye'&&g.type!=='dog'&&D(g.x,g.y,f2.x,f2.y)<20);if(cat&&f2.rest>1&&R()<dt*2){N.fruits.splice(i,1);say(cat,pick(['Ooh, an apple.','*crunch*','Free lunch!']),1.8);continue}
  if(f2.rest>40)N.fruits.splice(i,1)}}
function updScent(dt){if(!N.scent)N.scent=[];if(!N.guards.some(g=>g.type==='dog'))return;
 if(P&&mode==='play'&&P.moving&&!P.inHide&&!P.inBush&&!(P.invis>0)){N.scentT=(N.scentT||0)-dt;if(N.scentT<=0){N.scentT=0.3;N.scent.push({x:P.x,y:P.y,t:N.time,s:P.sneak?0.5:1})}}
 const sl=N.weather==='rain'?4:13;while(N.scent.length&&(N.time-N.scent[0].t>sl*N.scent[0].s||N.scent.length>140))N.scent.shift();
 if(N.scent.length>6)tip('scent','Hounds follow your scent trail. Sneaking leaves a fainter trail; bushes and the hideout break it.');
 for(const g of N.guards){if(g.type!=='dog'||g.ko>0||g.sleep>0||g.state==='alert'||g.eat||g.chase)continue;g.sniffT=(g.sniffT||0)-dt;if(g.sniffT>0)continue;g.sniffT=0.4;
  let best=null;for(const p of N.scent){const age=N.time-p.t;if(age>11*p.s)continue;const d=D(p.x,p.y,g.x,g.y);if(d<(g.track?110:60)*(N.weather==='wind'?1.6:1)&&(!best||p.t>best.t))best=p}
  if(best){if(!g.track){say(g,'*sniff sniff*',1.4);setIcon(g,'?')}g.track=best;g.sus=Math.max(g.sus,0.36);if(g.state!=='sus'){g.state='sus';g.susT=0.4}g.inv={x:best.x,y:best.y};g.path=null}else g.track=null}}
function hitPet(){for(const c of N.crit){if(c.k==='kobold'&&D(c.x,c.y,P.x,P.y)<28){const amt=c.sack+2+G.wave;c.sack=0;const n=Math.max(2,Math.min(8,Math.ceil(amt/3)));for(let i=0;i<n;i++){const b=R()*TAU,s2=rnd(80,180);N.loot.push({k:'coin',raw:1,v:amt/n,x:c.x,y:c.y,vx:Math.cos(b)*s2,vy:Math.sin(b)*s2,t:0,r:4,ph:R()*4})}say(c,'You no take… CANDLE!',1.6);c.run=3;const p=randomFreePoint(c,300);if(p){c.tx=p.x;c.ty=p.y}makeNoise(c.x,c.y,90,'step');return true}}
 for(const c of N.crit){if((c.k!=='sheep'&&c.k!=='pig')||D(c.x,c.y,P.x,P.y)>30)continue;
 if(c.k==='sheep'){if(c.shorn<=0){c.shorn=30;for(let i=0;i<22;i++)N.parts.push({x:c.x+rnd(-8,8),y:c.y-rnd(4,14),vx:rnd(-120,120),vy:rnd(-160,-40),t:0,T:rnd(0.8,1.4),c:'#fcfcfc',s:2,g:300});say(c,'BAA?!',1.6);SFX.puff()}else say(c,'Baa…',1.2)}
 else{say(c,'SQUEEE!',1.4);SFX.sus()}
 c.run=2.5;const a=Math.atan2(c.y-P.y,c.x-P.x);c.tx=c.x+Math.cos(a)*200;c.ty=c.y+Math.sin(a)*200;c.wait=0;c.eat=0;makeNoise(c.x,c.y,90,'step');return true}return false}
