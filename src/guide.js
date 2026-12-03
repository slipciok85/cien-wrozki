// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Guide: the illustrated introduction, the step-by-step tutorial night, panels that always fit the
// screen, and gems that are easy to spot
// ---------- panels fit one screen: shrink and widen until nothing has to scroll
function fitPanel(){const pn=ov.querySelector('.pn');if(!pn||ov.classList.contains('hid'))return;pn.style.zoom='';pn.style.width='';pn.style.maxHeight='';
 const cs=getComputedStyle(ov),aw=ov.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ah=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-22;
 pn.style.maxHeight='none';const narrow=innerWidth<620,fixed=pn.classList.contains('ttl'),minK=innerHeight<500?0.5:narrow?0.7:0.6;let k=1;
 for(const z of[1,0.94,0.88,0.82,0.76,0.7,0.64,0.6,0.55,0.5]){if(z<minK)break;k=z;pn.style.zoom=z;const cap=fixed?620:pn.classList.contains('nar')?Math.max(660,Math.min(aw/z,980)):aw/z;pn.style.width=z===1&&!narrow?'':Math.min(cap,aw/z)+'px';if(pn.scrollHeight*z<=ah)break}
 pn.style.maxHeight=(ah/k)+'px';pn.dataset.k=k}
addEventListener('resize',()=>{clearTimeout(fitPanel.t);fitPanel.t=setTimeout(fitPanel,120)});
// ---------- gems: bigger, outlined, with a pillar of light
const GEMW={};
function gemDraw(l,b,z){const im=GEM[l.hue];if(!im)return;const t=N.time+l.ph,k=(t*0.9)%1,rgb=hexRGB(l.hue).join(',');
 s.strokeStyle=`rgba(${rgb},${0.7*(1-k)})`;s.lineWidth=2;s.beginPath();s.ellipse(E2(l.x),E2(l.y+3),6+k*16,3+k*7,0,0,TAU);s.stroke();
 if(!NESF&&!PREF.low){s.globalCompositeOperation='lighter';s.globalAlpha=0.3+0.1*Math.sin(t*5);s.drawImage(glowSpr(24,rgb),l.x-12,l.y-64,24,70);s.globalAlpha=1;s.globalCompositeOperation='source-over'}
 const w=im.width*3,h=im.height*3,X=E2(l.x-w/2),Y=E2(l.y-22+b-z);s.drawImage(im,X,Y,w,h);
 const q=(t*1.3)%1;if(q<0.3){const r=Math.round(q/0.3*8)+2,cx=l.x+3,cy=l.y-20+b;FR('#fcfcfc',cx-r,cy,r*2,2);FR('#fcfcfc',cx,cy-r,2,r*2)}}
// ---------- the introduction: what this game is about, one idea per page
const INTRO=[
 {h:['You are a thief','Jesteś złodziejem'],t:['Every night you sneak through one district of Ashvale, steal what you can and get back to your hideout before dawn.','Co noc zakradasz się do jednej dzielnicy Ashvale, kradniesz, ile zdołasz, i wracasz do kryjówki przed świtem.']},
 {h:['Darkness hides you','Ciemność cię ukrywa'],t:['In the dark you are almost invisible. In torchlight you can be seen from far away. The rim around your thief tells you how visible you are: green is hidden, yellow is half-light, red is seen.','W ciemności jesteś prawie niewidzialny. W świetle pochodni widać cię z daleka. Obwódka wokół złodzieja mówi, jak bardzo cię widać: zielona to ukryty, żółta to półmrok, czerwona to widoczny.']},
 {h:['Guards see in a cone','Strażnicy widzą w stożku'],t:['A guard only sees what is inside the cone in front of him. The bar above his head fills up as he gets suspicious. When it is full, the alarm goes up and he chases you.','Strażnik widzi tylko to, co jest w stożku przed nim. Pasek nad jego głową wypełnia się, gdy nabiera podejrzeń. Gdy się zapełni, wybucha alarm i zaczyna cię gonić.']},
 {h:['How to steal','Jak kraść'],t:['Coins and gems: just walk over them. A purse: stand right behind a guard for a moment. A chest: stand next to it until the lock opens.','Monety i klejnoty: po prostu po nich przejdź. Sakiewka: stań na chwilę tuż za plecami strażnika. Skrzynia: stań obok niej, aż zamek się otworzy.']},
 {h:['Sack times multiplier','Worek razy mnożnik'],t:['What you steal goes into your sack. Every clean theft raises the multiplier; being spotted lowers it. In the hideout, sack × multiplier turns into gold in your vault.','To, co ukradniesz, trafia do worka. Każda czysta kradzież podnosi mnożnik, a wpadka go obniża. W kryjówce worek × mnożnik zamienia się w złoto w skarbcu.']},
 {h:['Dawn ends the night','Świt kończy noc'],t:['The clock at the top counts down to dawn. Be inside the hideout when it reaches zero, or you lose part of your sack. Health gone means the run is over.','Zegar na górze odlicza czas do świtu. Bądź w kryjówce, gdy dojdzie do zera, bo inaczej stracisz część worka. Utrata całego zdrowia kończy run.']},
 {h:['Which button does what','Który przycisk do czego'],keys:1,t:['Everything else is automatic: it happens when you stand in the right place.','Cała reszta dzieje się automatycznie, gdy staniesz we właściwym miejscu.']},
 {h:['Twelve nights','Dwanaście nocy'],t:['Between nights you spend gold on gadgets and charms and choose where to strike next. Survive twelve nights and steal the Heart of Dawn.','Między nocami wydajesz złoto na gadżety i amulety i wybierasz, gdzie uderzysz. Przetrwaj dwanaście nocy i ukradnij Serce Świtu.']}];
const INTP={};
function introPic(i){if(INTP[i])return INTP[i];const w=320,h=112,c=mkC(w,h),x=c.getContext('2d'),F=mkF(x),r=lcg(17+i);
 for(let y=0;y<h;y+=2)for(let X=0;X<w;X+=2){F(['#1c3a1c','#22461f','#285224','#1a3418'][(r()*4)|0],X,y,2,2)}
 const hs=heroSprites(1,CHARS[1].c),hero=hs.d[0],heroR=hs.r[1],gset=SPR[(()=>{unitImg('guard');return 'u_guard_0_0'})()],gd=gset.d[0],gl=gset.l[0];
 const dark=a=>{x.fillStyle=`rgba(4,8,24,${a})`;x.fillRect(0,0,w,h)};
 const lightAt=(X,Y,R2)=>{x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,R2);g.addColorStop(0,'rgba(255,190,90,.55)');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(X-R2,Y-R2,R2*2,R2*2);x.restore()};
 const put=(im,X,Y,k=2)=>{x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(X+im.width*k/2,Y+im.height*k-2,im.width*k*0.4,3,0,0,TAU);x.fill();x.drawImage(im,X,Y,im.width*k,im.height*k)};
 const rim=(im,X,Y,col,k=2)=>{const o=silC(im,col);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])x.drawImage(o,X+dx*k/2,Y+dy*k/2,im.width*k,im.height*k)};
 const torch=(X,Y)=>{F('#242424',X-1,Y-14,3,16);F('#7c7c7c',X-3,Y-16,7,2);x.drawImage(FIRE[0],X-3,Y-27,FIRE[0].width,FIRE[0].height)};
 const arrow=(X0,Y0,X1,Y1,col)=>{x.strokeStyle='#000';x.lineWidth=4;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.stroke();x.strokeStyle=col;x.lineWidth=2;x.stroke();const a=Math.atan2(Y1-Y0,X1-X0);x.fillStyle=col;x.beginPath();x.moveTo(X1,Y1);x.lineTo(X1-Math.cos(a-0.5)*8,Y1-Math.sin(a-0.5)*8);x.lineTo(X1-Math.cos(a+0.5)*8,Y1-Math.sin(a+0.5)*8);x.fill()};
 const cone=(X,Y,a,col,al)=>{x.fillStyle=`rgba(${col},${al})`;x.beginPath();x.moveTo(X,Y);x.arc(X,Y,84,a-0.5,a+0.5);x.fill();x.strokeStyle=`rgba(${col},.8)`;x.lineWidth=1;x.stroke()};
 const hide=(X,Y)=>{F('#000',X-15,Y-13,30,26);F('#1c2c24',X-13,Y-11,26,22);for(let k=0;k<5;k++)F('#6c7c74',X-11+k*5,Y-11,2,22);x.strokeStyle='#58f898';x.setLineDash([3,3]);x.strokeRect(X-20.5,Y-18.5,40,36);x.setLineDash([])};
 const coin=(X,Y)=>{F('#000',X-1,Y-1,7,7);F('#f8b800',X,Y,5,5);F('#fcfcfc',X,Y,2,2)};
 const gem=(X,Y)=>{const im=GEM[NC.cyan];x.drawImage(silC(im,'#000'),X-1,Y,im.width*3,im.height*3);x.drawImage(silC(im,'#000'),X+1,Y,im.width*3,im.height*3);x.drawImage(im,X,Y,im.width*3,im.height*3)};
 const label=(t,X,Y,col)=>{x.font='8px Pyl';x.textAlign='center';x.fillStyle='#000';x.fillText(t,X+1,Y+1);x.fillStyle=col;x.fillText(t,X,Y)};
 if(i===0){dark(0.45);hide(40,60);for(const[X,Y]of[[120,40],[150,70],[190,50]])coin(X,Y);gem(230,36);x.drawImage(CHEST[0],250,60,28,28);put(hero,166,52);arrow(150,90,66,70,'#58f898');F('#ece6d4',296,10,10,10);F('#1c3a1c',292,8,8,8)}
 if(i===1){dark(0.62);torch(160,58);lightAt(160,56,70);put(hero,30,50);rim(hero,30,50,'#58f898');put(hero,30,50);put(hero,96,50);rim(hero,96,50,'#f8d878');put(hero,96,50);put(hero,146,56);rim(hero,146,56,'#f83800');put(hero,146,56);label(L2('hidden','ukryty'),46,106,'#58f898');label(L2('half-light','półmrok'),112,106,'#f8d878');label(L2('seen','widoczny'),164,106,'#f83800')}
 if(i===2){dark(0.5);cone(200,50,Math.PI,'252,224,168',0.3);put(gl,190,28);F('#000',188,18,22,6);F('#2c2c38',190,20,18,2);F('#f8b800',190,20,10,2);put(hero,40,70);rim(hero,40,70,'#58f898');put(hero,40,70);label(L2('safe here','tu bezpiecznie'),56,62,'#58f898');put(hero,128,28);rim(hero,128,28,'#f83800');put(hero,128,28);label(L2('he sees you','widzi cię'),144,20,'#f83800')}
 if(i===3){dark(0.45);coin(24,50);gem(40,40);arrow(30,84,30,66,'#f8d878');label(L2('walk over','przejdź'),34,100,'#fce0a8');cone(160,54,0,'252,224,168',0.25);put(gset.r[0],140,30);put(heroR,112,32);arrow(126,92,130,76,'#58f898');label(L2('stand behind','stań za plecami'),132,106,'#fce0a8');x.drawImage(CHEST[0],256,44,28,28);put(hero,226,40);label(L2('stand next to it','stań obok'),262,100,'#fce0a8')}
 if(i===4){dark(0.6);F('#000',70,30,180,44);F('#1c1c44',72,32,176,40);F('#0058f8',86,42,46,20);F('#f83800',174,42,46,20);x.font='16px Pyl';x.textAlign='center';x.fillStyle='#fcfcfc';x.fillText('64',109,58);x.fillText('x',153,58);x.fillText('2.5',197,58);x.fillText('=',232,58);label(L2('sack','worek'),109,26,'#a4c4fc');label(L2('multiplier','mnożnik'),197,26,'#f8a890');x.font='16px Pyl';x.fillStyle='#f8d878';x.fillText('160 '+L2('gold','złota'),160,98)}
 if(i===5){for(let y=0;y<h;y++){const t=y/h;x.fillStyle=`rgb(${40+t*200|0},${30+t*120|0},${90-t*30|0})`;x.fillRect(0,y,w,1)}x.fillStyle='#fcf0b0';x.beginPath();x.arc(160,h,30,Math.PI,TAU);x.fill();F('#000',124,10,72,34);F('#1c1c44',126,12,68,30);x.font='16px Pyl';x.textAlign='center';x.fillStyle='#fce0a8';x.fillText('0:07',160,34);hide(52,76);put(heroR,96,56);arrow(92,84,74,80,'#58f898')}
 if(i===7){dark(0.55);for(let k=0;k<6;k++){F('#000',22+k*48,34,36,36);F('#14121a',24+k*48,36,32,32);F(['#f8d878','#3cbcfc','#58d854','#f878f8','#f83800','#bcbcbc'][k],32+k*48,44,16,16);F('#fcfcfc',32+k*48,44,4,4)}label(L2('night','noc')+' 1 → 12',160,96,'#f8d878');F('#ff6b5b',152,10,16,14);F('#fff0d0',156,13,4,4)}
 x.fillStyle='#000';x.fillRect(0,0,w,2);x.fillRect(0,h-2,w,2);INTP[i]=c.toDataURL();return INTP[i]}
function showIntro(i){const S=INTRO[i],last=i===INTRO.length-1,dots=INTRO.map((_,k)=>`<i class="dot${k===i?' on':''}"></i>`).join('');
 show(`<div class="pn nar intro"><p class="kick">${L2('How the game works','Jak działa ta gra')} · ${i+1} / ${INTRO.length}</p><h2>${LL(S.h)}</h2>${S.keys?controlsHtml():`<div class="scn">${IMG(introPic(i),640,224)}</div>`}<p class="lead" style="min-height:4.5em">${LL(S.t)}</p><div class="dots">${dots}</div>
 <div class="row" style="margin-top:10px">${i?`<button class="btn" data-a="intro" data-v="${i-1}">${L2('Back','Wstecz')}</button>`:''}${last?`<button class="btn pri" data-a="introtut">${L2('Play the practice night','Zagraj noc próbną')}</button><button class="btn" data-a="introgo">${L2('Go straight to the heist','Od razu do skoku')}</button>`:`<button class="btn pri" data-a="intro" data-v="${i+1}">${L2('Next','Dalej')}</button><button class="btn" data-a="introgo">${L2('Skip','Pomiń')}</button>`}</div></div>`)}
// ---------- the practice night: one small task at a time
const KC=a=>keyName(a);
const TUT=[
 {info:1,h:INTRO[0].h,k:()=>[[KC('hit'),L2('continue','dalej')]],t:()=>LL(INTRO[0].t),ok:()=>N.tutT>0.7&&N.tutHit},
 {h:['Move','Ruch'],k:()=>[[`${KC('up')} ${KC('left')} ${KC('down')} ${KC('right')}`,L2('walk','ruch')]],t:()=>L2('Go to the glowing ring.','Dojdź do świecącego kręgu.'),ok:()=>D(P.x,P.y,N.tutMark.x,N.tutMark.y)<34,target:()=>N.tutMark},
 {info:1,h:INTRO[1].h,k:()=>[[KC('hit'),L2('continue','dalej')]],t:()=>LL(INTRO[1].t),ok:()=>N.tutT>0.7&&N.tutHit},
 {h:['Light','Światło'],t:()=>L2('Step into the torchlight. The rim turns red: you can be seen.','Wejdź w światło pochodni. Obwódka robi się czerwona: widać cię.'),ok:()=>P.vis>0.45,target:()=>N.tutTorch},
 {h:['Dark','Ciemność'],t:()=>L2('Go back into the dark until the rim is green.','Wróć w cień, aż obwódka będzie zielona.'),ok:()=>(N.tutDark=(P.vis<0.15?(N.tutDark||0)+1/60:0))>0.5},
 {info:1,h:INTRO[2].h,k:()=>[[KC('hit'),L2('continue','dalej')]],t:()=>LL(INTRO[2].t),ok:()=>N.tutT>0.7&&N.tutHit},
 {h:['Sneak','Skradanie'],k:()=>[[KC('sneak'),L2('hold to sneak','przytrzymaj: skradanie')]],t:()=>L2('Hold it and walk a few steps. Slow but silent.','Przytrzymaj i przejdź kilka kroków. Wolno, ale cicho.'),ok:()=>(N.tutSneak=(N.tutSneak||0)+(P.sneak&&P.moving?1/60:0))>1.2},
 {h:['Dodge','Unik'],k:()=>[[KC('dash'),L2('dodge','unik')]],t:()=>L2('Press it while moving to leap out of danger.','Naciśnij w ruchu, żeby odskoczyć przed niebezpieczeństwem.'),ok:()=>N.tutDash},
 {info:1,h:INTRO[4].h,k:()=>[[KC('hit'),L2('continue','dalej')]],t:()=>LL(INTRO[4].t),ok:()=>N.tutT>0.7&&N.tutHit},
 {h:['Gem','Klejnot'],k:()=>[[L2('automatic','automatycznie'),'']],t:()=>L2('Walk onto the shining gem to take it.','Wejdź na błyszczący klejnot, żeby go zabrać.'),ok:()=>!N.loot.includes(N.tutGem),target:()=>N.tutGem},
 {h:['Pick a pocket','Kradzież sakiewki'],k:()=>[[L2('automatic','automatycznie'),'']],t:()=>L2('Stand right behind the guard, outside his cone, and wait a moment.','Stań tuż za plecami strażnika, poza jego stożkiem, i chwilę poczekaj.'),ok:()=>N.st.picks>0,target:()=>N.guards.find(g=>g.type==='guard')},
 {h:['Knock out','Ogłuszenie'],k:()=>[[KC('hit'),L2('hit','cios')]],t:()=>L2('Stand behind the guard and press it. He sleeps for a moment.','Stań za plecami strażnika i naciśnij. Zaśnie na chwilę.'),ok:()=>N.st.kos>0||N.guards.some(g=>g.ko>0),target:()=>N.guards.find(g=>g.type==='guard')},
 {h:['Chest','Skrzynia'],k:()=>[[L2('automatic','automatycznie'),'']],t:()=>L2('Stand next to the chest and wait. The lock opens by itself.','Stań obok skrzyni i poczekaj. Zamek otworzy się sam.'),ok:()=>N.st.chests>0,target:()=>N.chests.find(c=>!c.open)},
 {info:1,h:INTRO[5].h,k:()=>[[KC('hit'),L2('continue','dalej')]],t:()=>LL(INTRO[5].t),ok:()=>N.tutT>0.7&&N.tutHit},
 {h:['Hideout','Kryjówka'],k:()=>[[L2('automatic','automatycznie'),'']],t:()=>L2('Carry your sack to the hideout. There it turns into gold.','Zanieś worek do kryjówki. Tam zamieni się w złoto.'),ok:()=>N.st.banked>0,target:()=>({x:N.hide.x+55,y:N.hide.y+55})},
 {info:1,h:INTRO[7].h,k:()=>[[KC('hit'),L2('continue','dalej')]],t:()=>LL(INTRO[7].t),ok:()=>N.tutT>0.7&&N.tutHit}];
function tutSetup(){N.dur=999;N.curse=null;N.obj=null;N.weather='clear';N.event=null;N.passages=[];N.layers=[];const g=N.guards.find(g=>g.type==='guard');N.guards=g?[g]:[];if(g){g.purse=Math.max(g.purse,20);g.sp*=0.7;g.range*=0.8;g.key=0}N.rival=null;N.envoy=null;N.prisoner=null;N.chests=N.chests.filter(c=>!c.vault);
 const hc={x:N.hide.x+55,y:N.hide.y+55},p=randomFreePoint(hc,240)||{x:hc.x+200,y:hc.y+80};N.tutMark=p;let bt=null,bd=1e9;for(const t of N.torches){const d=D(t.x,t.y,hc.x,hc.y);if(t.out===0&&d<bd){bd=d;bt=t}}N.tutTorch=bt||p;
 const gp=randomFreePoint(p,150)||p;spawnGemAt(gp.x,gp.y);N.tutGem=N.loot[N.loot.length-1];G.tutStep=0;N.tip=null;N.tutOk=0}
function tutUpdate(){if(!G.tut||mode!=='play')return;if(N.tutOk>0)N.tutOk-=1/60;if(P.dashT>0)N.tutDash=1;if(N.tutCalm>0){N.tutCalm-=1/60;for(const g of N.guards){g.sus=0;if(g.state==='alert'||g.state==='search'||g.state==='sus')g.state='patrol'}N.alarm=0}const st=TUT[G.tutStep];if(!st)return;N.tutT=(N.tutT||0)+1/60;
 if(st.ok()){G.tutStep++;N.tutT=0;N.tutHit=0;N.tutOk=st.info?0:1.4;SFX.lvl();if(P)parts(P.x,P.y-20,14,'#58f898',80,0.6);if(G.tutStep>=TUT.length){achv('tutorial');banner(L2('Practice night complete!','Noc próbna ukończona!'),'#7ff5d2',3);setTimeout(()=>{if(G&&G.tut){mode='between';showTutDone()}},2200)}}}
function tutCaught(){N.tutCalm=2.5;banner(L2('He spotted you! Nothing lost: back into the dark and try again.','Zauważył cię! Nic straconego: wróć w ciemność i spróbuj jeszcze raz.'),'#f8d878',3);P.inv=1.5}
function tutDraw(){if(!G||!G.tut)return;const st=TUT[G.tutStep];if(!st)return;const tg=st.target&&st.target();
 if(tg&&P){const ax=BX(tg.x),ay=BY(tg.y),px2=BX(P.x),py2=BY(P.y),d=Math.hypot(ax-px2,ay-py2),k=(N.time*1.2)%1;
  // a dotted path from you to the goal, a pulsing ring on it, an arrow at the edge when it is off screen
  s.fillStyle='#7ff5d2';for(let q=14+((N.time*24)%8);q<d-10;q+=8){const X=px2+(ax-px2)*q/d,Y=py2+(ay-py2)*q/d;s.globalAlpha=0.75;s.fillRect(X|0,Y|0,2,2)}s.globalAlpha=1;
  s.strokeStyle=`rgba(127,245,210,${1-k})`;s.lineWidth=2;s.beginPath();s.ellipse(ax,ay,6+k*14,3+k*7,0,0,TAU);s.stroke();s.strokeStyle='#7ff5d2';s.beginPath();s.ellipse(ax,ay,8,4,0,0,TAU);s.stroke();
  const by=ay-26-Math.round(Math.abs(Math.sin(N.time*4))*4),cx=clamp(ax,8,VWW-8),cy=clamp(by,30,VHH-60);s.fillStyle='#000';s.beginPath();s.moveTo(cx-7,cy-9);s.lineTo(cx+7,cy-9);s.lineTo(cx,cy+1);s.fill();s.fillStyle='#7ff5d2';s.beginPath();s.moveTo(cx-5,cy-8);s.lineTo(cx+5,cy-8);s.lineTo(cx,cy-2);s.fill()}
 // a compact card under the top bar; it fades when you walk behind it
 const pw=Math.min(VWW-12,st.info?300:250),px0=((VWW-pw)>>1),lines=wrapT(st.t(),pw-14),ks=st.k?st.k():null,h=18+(ks?13:0)+lines.length*10,y=st.info?58:50;
 const fa=st.info?1:Math.max(0.5,hudA(px0,y,pw,h));s.globalAlpha=fa;s.fillStyle=st.info?'rgba(8,6,20,.94)':'rgba(8,6,20,.86)';s.fillRect(px0,y,pw,h);s.fillStyle='#f8d878';s.fillRect(px0,y,pw,1);s.fillRect(px0,y+h-1,pw,1);s.fillRect(px0,y,1,h);s.fillRect(px0+pw-1,y,1,h);
 T(`${G.tutStep+1}/${TUT.length}  ${LL(st.h)}`,px0+6,y+11,'#f8d878');
 for(let i=0;i<TUT.length;i++){s.fillStyle=i<G.tutStep?'#58f898':i===G.tutStep?'#f8d878':'#3c3c48';s.fillRect(px0+pw-6-(TUT.length-i)*5,y+5,3,4)}
 let yy=y+14;if(ks){let kx=px0+6;for(const[kc,lab]of ks){const w2=tw(kc)+8;s.fillStyle=lab===''?'#6c6c78':'#f8d878';s.fillRect(kx,yy,w2,11);s.fillStyle=lab===''?'#24242c':'#3a3448';s.fillRect(kx+1,yy+1,w2-2,9);T(kc,kx+4,yy+9,lab===''?'#bcbcbc':'#fcfcfc');kx+=w2+4;if(lab){T(lab,kx,yy+8,'#7ff5d2');kx+=tw(lab)+8}}yy+=13}
 lines.forEach((l,i)=>T(l,px0+6,yy+8+i*10,'#fce0a8'));
 if(N.tutOk>0){s.globalAlpha=Math.min(1,N.tutOk*2);T(L2('Well done!','Dobrze!'),VWW/2,y+h+12,'#58f898',{al:'center'})}s.globalAlpha=1}
// ---------- which button does what
function controlsHtml(){const R=(k,d)=>`<li><kbd>${k}</kbd> ${d}</li>`;return `<div class="how"><div><h3>${L2('Buttons','Przyciski')}</h3><ul>${R(`${KC('up')} ${KC('left')} ${KC('down')} ${KC('right')}`,L2('or arrows: walk','lub strzałki: ruch'))}${R(KC('sneak'),L2('hold: sneak (slow, silent)','przytrzymaj: skradanie (wolno, cicho)'))}${R(KC('sneakT'),L2('switch sneaking on and off','włącz lub wyłącz skradanie'))}${R(KC('dash'),L2('dodge','unik'))}${R(KC('hit'),L2('hit: knocks a guard out from behind, smashes crates and windows','cios: ogłusza strażnika od tyłu, rozbija skrzynki i okna'))}${R(KC('arrow'),L2('fire an arrow','strzał z łuku'))}${R(KC('cycle'),L2('switch arrow','zmiana strzały'))}${R(KC('pause')+' / Esc',L2('pause','pauza'))}</ul></div>
 <div><h3>${L2('Automatic','Automatycznie')}</h3><ul><li>${L2('Coins and gems: walk onto them.','Monety i klejnoty: wejdź na nie.')}</li><li>${L2('A purse: stand right behind a guard for a moment.','Sakiewka: stań na chwilę tuż za plecami strażnika.')}</li><li>${L2('A chest: stand next to it until the lock opens.','Skrzynia: stań obok, aż zamek się otworzy.')}</li><li>${L2('Sewers, ladders and stairs: stand on them.','Kanały, drabiny i schody: stań na nich.')}</li><li>${L2('Banking your loot: walk into the hideout.','Zamiana worka na złoto: wejdź do kryjówki.')}</li></ul><p class="tg">${L2('Gamepad: stick walks, A dodges, X hits, B or a trigger sneaks, RB fires, LB switches arrows.','Pad: gałka to ruch, A unik, X cios, B lub spust skradanie, RB strzał, LB zmiana strzały.')}</p></div></div>`}
function guideAct(a,b){const v=+b.dataset.v;
 if(a==='chars'&&!SKIPLORE&&!(META.tutDone||loadBest().wave>0)){startRun(0,{tut:1,diff:'easy'});return true}
 if(a==='intro'){showIntro(v);return true}
 if(a==='introgo'||a==='introtut'){META.intro=1;LS.set('hf-meta',META);if(a==='introtut'){startRun(0,{tut:1,diff:'easy'})}else showChars();return true}
 if(a==='introsee'){showIntro(0);return true}
 return false}
// ---------- things you can pick up glow instead of wearing an outline
function lootGl(l){return l.k==='gem'?[30,hexRGB(l.hue).join(','),0.7]:l.k==='mat'?[20,hexRGB(MATS[l.m].c).join(','),0.55]:l.k==='silver'?[16,'200,214,236',0.45]:[18,'255,206,96',0.5]}
function pickGlow(l){const q=lootGl(l),r=q[0],t=N.time+(l.ph||0);s.globalCompositeOperation='lighter';s.globalAlpha=q[2]*(0.55+0.2*Math.sin(t*4));s.drawImage(glowSpr(24,q[1]),E2(l.x)-r,E2(l.y-8)-r,r*2,r*2);s.globalAlpha=1;s.globalCompositeOperation='source-over'}
