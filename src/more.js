// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= The world's own sound, kerbs and worn stone in the streets, and a wager on the night itself.
// ---------- ambience: three beds of filtered noise (wind, water, a crowd behind a tavern door) that follow where you stand,
// and small sounds placed in the world: drips underground, a gallows rope creaking, owls, crickets, a far bell
const AMB={ok:0,t:0,drip:2,creak:3,owl:9,cri:2,bell:30};
function ambInit(){if(AMB.ok||!AU.ctx)return;const c=AU.ctx;AMB.ok=1;AMB.g=c.createGain();AMB.g.gain.value=1;AMB.g.connect(AU.sfx);const len=c.sampleRate*2,b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;l=(l+0.02*w)/1.02;d[i]=l*3.4}
 const mk=(type,f,q)=>{const s2=c.createBufferSource();s2.buffer=b;s2.loop=true;s2.playbackRate.value=0.8+Math.random()*0.4;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=c.createGain();g.gain.value=0;s2.connect(fl);fl.connect(g);g.connect(AMB.g);s2.start();return{g,fl}};
 AMB.wind=mk('bandpass',420,0.7);AMB.water=mk('lowpass',1100,0.2);AMB.crowd=mk('bandpass',640,1.6)}
function ambQuiet(){if(!AMB.ok)return;const t=AU.ctx.currentTime;for(const k of['wind','water','crowd'])AMB[k].g.gain.setTargetAtTime(0,t,0.3)}
SFX.amb=S((t,k,v)=>{if(k==='drip'){tone(AU.sfx,'tri',1500+Math.random()*700,t,0.05,0.05*v,{slide:0.55});tone(AU.sfx,'tri',900,t+0.07,0.04,0.02*v,{slide:0.7})}
 else if(k==='creak'){tone(AU.sfx,'p12',96,t,0.28,0.03*v,{slide:1.25});tone(AU.sfx,'p12',118,t+0.34,0.22,0.025*v,{slide:0.8})}
 else if(k==='owl'){tone(AU.sfx,'tri',392,t,0.2,0.04*v,{slide:0.93});tone(AU.sfx,'tri',370,t+0.32,0.36,0.045*v,{slide:0.9})}
 else if(k==='cri'){for(let i=0;i<4;i++)tone(AU.sfx,'p12',4300,t+i*0.055,0.022,0.012*v)}
 else if(k==='bell'){tone(AU.sfx,'tri',196,t,1.6,0.035*v);tone(AU.sfx,'tri',294,t,1.1,0.014*v)}});
function ambUpdate(dt){if(!AU.ctx||!AU.sfxOn||mode!=='play'||!N||!P){ambQuiet();return}AMB.t-=dt;if(AMB.t>0)return;AMB.t=0.2;ambInit();const t=AU.ctx.currentTime,set=(n,v)=>n.g.gain.setTargetAtTime(Math.max(0,v),t,0.5),step=0.2;
 const w=Math.abs(wind(P.x)),out=!N.under;set(AMB.wind,out?0.05+w*0.16+(N.weather==='wind'?0.08:0):0.012);AMB.wind.fl.frequency.setTargetAtTime(330+w*520,t,0.6);
 let wd=1e9;for(const o of N.obs)if(o.water){const d=D(P.x,P.y,clamp(P.x,o.x,o.x+o.w),clamp(P.y,o.y,o.y+o.h));if(d<wd)wd=d}set(AMB.water,Math.max(0,1-wd/280)*0.13+(N.weather==='rain'&&out?0.1:0));
 let td=1e9;if(N.sp&&N.sp.houses)for(const h of N.sp.houses)if(h.tav){const d=D(P.x,P.y,h.tav.x,h.tav.y);if(d<td)td=d}set(AMB.crowd,Math.max(0,1-td/260)*0.16*(0.65+0.35*Math.sin(N.time*5.3)*Math.sin(N.time*2.1)));
 const ev=(k,a,b,cond,vol)=>{AMB[k]-=step;if(AMB[k]<=0){AMB[k]=rnd(a,b);if(cond)SFX.amb(k,vol==null?1:vol)}};
 ev('drip',1.2,4,!!N.under&&N.under!=='in');let gd=1e9;if(N.sp&&N.sp.scenes)for(const o of N.sp.scenes)if(o.scene==='gallows'||o.scene==='nets'||o.scene==='board'){const d=D(P.x,P.y,o.x+o.w/2,o.y+o.h/2);if(d<gd)gd=d}ev('creak',3.5,8,gd<230,1-gd/260);
 ev('owl',11,26,out&&!N.city);ev('cri',1.6,4.5,out&&(!N.city||N.city==='gilded'||N.city==='univ')&&N.weather!=='rain',0.8);ev('bell',38,70,out&&!!N.city,0.7)}
// ---------- streets: a kerb of dressed stone along every house, lamp-warmed cobbles, wheel-worn tracks down the wide roads
{const _sd=streetDecals;streetDecals=function(f){_sd(f);const S=N.sp;if(!S)return;const P=(c,X,Y,w=1,h=1)=>px(f,c,X|0,Y|0,w,h),K=N.city==='slums'?['#4a2c10','#6c4420','#8c6034']:['#55556c','#7c7c8c','#a0a0b4'];
  for(const h of S.houses){const x0=(h.x>>1)-2,x1=((h.x+h.w)>>1)+1,y1=(h.y+h.h)>>1;for(let X=x0;X<=x1;X++){P(K[1],X,y1+1);P(K[(X%6)?2:0],X,y1);P(K[0],X,y1+2)}for(let Y=(h.y>>1)+2;Y<y1;Y++){P(K[(Y%6)?1:0],x0,Y);P(K[(Y%6)?1:0],x1,Y)}}
  for(const sg of S.segs||[]){if(sg.sw<3)continue;const a=sg.a>>1,b=sg.b>>1,p=sg.p>>1;f.fillStyle='rgba(0,0,0,.10)';if(sg.v){f.fillRect(p-9,a,2,b-a);f.fillRect(p+7,a,2,b-a)}else{f.fillRect(a,p-7,b-a,2);f.fillRect(a,p+6,b-a,2)}}
  for(const l of S.lamps||[]){const X=l.x>>1,Y=(l.y>>1)+3;for(let r=16;r>3;r-=4){f.fillStyle='rgba(248,208,72,.045)';f.beginPath();f.ellipse(X,Y,r,r*0.6,0,0,TAU);f.fill()}}}}
// ---------- raise the stakes: before a night you may take one hardship for richer loot
const RISKS={patrol:{i:'helmet',k:1.35,n:['Double patrols','Podwójne patrole'],d:['Two more guards walk the district tonight.','Tej nocy po dzielnicy chodzi dwóch strażników więcej.']},
 moon:{i:'moon',k:1.25,n:['A bright moon','Jasny księżyc'],d:['Every guard sees 15% farther.','Każdy strażnik widzi o 15% dalej.']},
 short:{i:'hourglass',k:1.25,n:['An early dawn','Wczesny świt'],d:['The night is 20 seconds shorter.','Noc jest o 20 sekund krótsza.']},
 hush:{i:'bell',k:1.3,n:['A nervous watch','Nerwowa straż'],d:['The alarm starts one notch up and guards wake sooner.','Alarm zaczyna o stopień wyżej, a ogłuszeni budzą się szybciej.']}};
function riskHtml(){const pl=G.plan;if(!pl||G.tut)return '';if(!pl.risks)pl.risks=Object.keys(RISKS).sort(()=>R()-.5).slice(0,2);
 return `<div class="box" style="margin-top:10px"><h4>${L2('Raise the stakes','Podbij stawkę')} <span class="tg">${L2('optional: one hardship tonight, richer loot','nieobowiązkowe: jedno utrudnienie tej nocy, bogatszy łup')}</span></h4><div class="recipes">${pl.risks.map(k=>{const a=RISKS[k],on=pl.risk===k;return `<div class="recipe${on?' maxed':''}"><b><img class="pix rico" src="${UICP[a.i]?sprURL(fxSpr('ui_'+a.i,12,12,UICP[a.i]),2):icoURL(a.i,null,2)}" width="24" height="24" alt="">${LL(a.n)}</b><p>${LL(a.d)}</p><span class="tg">${L2('loot','łup')} +${Math.round((a.k-1)*100)}%</span><button class="btn sm ${on?'on':''}" data-a="riskpick" data-v2="${k}">${on?L2('Taken (undo)','Wzięte (cofnij)'):L2('Dare','Podejmuję')}</button></div>`}).join('')}</div></div>`}
function riskNight(){N.riskK=1;const pl=G.plan;if(G.tut||!pl||pl.w!==G.wave||!pl.risk)return;const k=pl.risk,a=RISKS[k];N.riskK=a.k;N.risk=k;if(k==='moon')for(const g of N.guards)g.range*=1.15;if(k==='short')N.dur=Math.max(50,N.dur-20);if(k==='hush'){N.alv=Math.max(N.alv||0,1);N.riskWake=1}
 banner(L2(`Stakes raised: ${a.n[0]} · loot +${Math.round((a.k-1)*100)}%`,`Stawka podbita: ${a.n[1]} · łup +${Math.round((a.k-1)*100)}%`),'#f8d048',3.4)}
{const _hn=heistNight;heistNight=function(){_hn();riskNight()};const _hu=heistUpdate;heistUpdate=function(dt){_hu(dt);ambUpdate(dt);if(N&&N.riskWake&&mode==='play')for(const g of N.guards)if(g.ko>0)g.ko-=dt*0.4};
 const _ha=heistAct;heistAct=function(a,b){if(a==='riskpick'){const k=b.dataset.v2;G.plan.risk=G.plan.risk===k?null:k;showPlan();return true}return _ha(a,b)};
 const _hg=heistGuards;heistGuards=function(L){const r=_hg(L),o=Array.isArray(r)?r:L;if(G.plan&&G.plan.w===G.wave&&G.plan.risk==='patrol'&&!G.tut){o.push('guard');o.push('guard')}return r};
 const _u=update;update=function(dt){if(mode!=='play'&&AMB.ok)ambQuiet();_u(dt)}}
