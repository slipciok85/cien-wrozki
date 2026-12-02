// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Heist planning: Ashvale map & districts, faction contracts, scouting, the fence's back room,
// night bosses, stakes, the hideout (meta base), the quiver (manual arrows) and the daylight market heist
const L2=(en,pl)=>LANG==='pl'?pl:en, LL=a=>LANG==='pl'?a[1]:a[0];
// ---------- districts
const DISTRICTS={
 slums:{n:['Rotwater Slums','Zgniłowodzie'],d:['Cramped lanes, thin purses, tired guards. One guard fewer, loot ×0.85, and the beggars hide you: notoriety −1 after the night.','Ciasne zaułki, chude sakiewki, zmęczona straż. O jednego strażnika mniej, łup ×0,85, a żebracy cię kryją: po nocy niesława −1.'],x:24,y:60,c:'#8c6034',mod:{guards:-1,loot:0.85,heat:-1}},
 gilded:{n:['Gilded Row','Złocony Trakt'],d:['Merchant houses and fat strongboxes. Loot ×1.3 and an extra chest, but one more guard.','Kupieckie kamienice i grube szkatuły. Łup ×1,3 i dodatkowa skrzynia, ale o jednego strażnika więcej.'],x:60,y:44,c:'#f8b800',mod:{guards:1,loot:1.3,chests:1}},
 docks:{n:['Saltmarsh Docks','Słone Doki'],d:['Fog rolls off the water. Fog or rain is likely, cargo crates are everywhere and a sewer grate always opens.','Mgła ciągnie od wody. Prawie zawsze mgła albo deszcz, wszędzie skrzynie z ładunkiem i zawsze otwarty kanał.'],x:20,y:84,c:'#3cbcfc',mod:{weather:1,props:6,sewer:1}},
 graves:{n:['Ashen Close','Popielny Zaułek'],d:['The old graveyard ward. More hounds prowl, but gems lie buried everywhere: +5 gems.','Stara dzielnica cmentarna. Więcej psów, ale wszędzie zakopane klejnoty: +5 klejnotów.'],x:80,y:70,c:'#a4e4fc',mod:{dogs:1,gems:5}},
 market:{n:['Lantern Market (by day)','Targ Latarników (za dnia)'],d:['A daylight heist. There is no darkness, so hide in the crowd: pick pockets, blend in and never run near a witness. Short and lucrative.','Skok za dnia. Nie ma ciemności, więc kryj się w tłumie: okradaj sakiewki, wtapiaj się w ludzi i nie biegaj przy świadkach. Krótko i opłacalnie.'],x:46,y:62,c:'#f878f8',mod:{day:1}},
 hill:{n:['Cathedral Hill','Wzgórze Katedralne'],d:['The seat of the Order of Dawn. The last night.','Siedziba Zakonu Świtu. Ostatnia noc.'],x:78,y:20,c:'#fcfcfc',mod:{}}
};
// ---------- factions and their contracts
const FACTIONS={
 hand:{n:['The Hollow Hand','Pusta Dłoń'],p:'fence',perk:['Rank 3: the Fence and the Fletcher charge 10% less.','Ranga 3: Paser i Łucznik biorą 10% mniej.']},
 knives:{n:['The Velvet Knives','Aksamitne Noże'],p:'mask',perk:['Rank 3: +10% to all loot.','Ranga 3: +10% do całego łupu.']},
 sump:{n:['Court of the Sumpways','Dwór Kanałów'],p:'beggar',perk:['Rank 3: sewer grates are never locked.','Ranga 3: kraty kanałów nigdy nie są zamknięte.']},
 wardens:{n:['The Grey Wardens','Szarzy Strażnicy'],p:'warden',perk:['Rank 3: notoriety −1 after every night.','Ranga 3: niesława −1 po każdej nocy.']}
};
const CONTRACTS=[
 {id:'quiet',f:'hand',t:()=>['Leave no trace: nobody may spot you','Bez śladu: nikt nie może cię zauważyć'],ok:()=>N.st.spotted===0,g:w=>40+w*12},
 {id:'goods',f:'hand',t:()=>['Bring back a piece of hot goods','Przynieś jeden gorący towar'],ok:()=>(N.st.goods||0)>=1,g:w=>25+w*8},
 {id:'noko',f:'wardens',t:()=>['Spare the watch: knock out nobody','Oszczędź straż: nikogo nie ogłuszaj'],ok:()=>N.st.kos===0,g:w=>30+w*10},
 {id:'torch',f:'wardens',t:()=>['Douse no torches tonight','Nie gaś dziś żadnej pochodni'],ok:()=>N.st.torches===0,g:w=>25+w*9},
 {id:'chests',f:'knives',t:n=>[`Crack ${n} chests`,`Otwórz ${n} skrzynie`],n:w=>2+(w>6?1:0),ok:n=>N.st.chests>=n,g:w=>30+w*10},
 {id:'haul',f:'knives',t:n=>[`Steal ${n} gold in one night`,`Ukradnij ${n} złota w jedną noc`],n:w=>80+w*30,ok:n=>N.st.gold>=n,g:w=>35+w*11},
 {id:'picks',f:'sump',t:n=>[`Pick ${n} pockets`,`Okradnij ${n} kieszenie`],n:w=>3+(w>>2),ok:n=>N.st.picks>=n,g:w=>25+w*9},
 {id:'free',f:'sump',t:()=>['Free the prisoner of the Lantern Law','Uwolnij więźnia Prawa Latarni'],ok:()=>!!(N.prisoner&&N.prisoner.freed),g:w=>35+w*10,day:0}
];
const ctText=c=>{const C=CONTRACTS.find(x=>x.id===c.id);return LL(C.t(c.n))};
const repRank=f=>Math.floor(((G&&G.rep)||{})[f]||0);
const hasPerk=f=>repRank(f)>=3;
// ---------- hot goods for the fence
const GOODS={
 candle:{n:['Silver candlestick','Srebrny świecznik'],v:30,heat:1,c:'#bcbcbc'},chalice:{n:['Gilded chalice','Złocony kielich'],v:45,heat:1,c:'#f8b800'},
 painting:{n:['Small oil painting','Mały obraz olejny'],v:60,heat:1,c:'#e45c10'},ring:{n:['Signet ring','Sygnet'],v:40,heat:1,c:'#f8d878'},
 ledger:{n:["Usurer's ledger",'Księga lichwiarza'],v:55,heat:2,c:'#6a4a28'},relic:{n:["Saint's relic",'Relikwia świętego'],v:85,heat:2,c:'#fcfcfc'}
};
function goodPrice(g){const m=(G.mkt&&G.mkt[g.id])||1;return Math.round(g.v*m*(1+0.1*hideLv('fence')))}
function dropGood(x,y,id){id=id||pick(Object.keys(GOODS));const w=G.wave;G.goods=G.goods||[];G.goods.push({id,v:Math.round(GOODS[id].v*(1+w*0.12)),heat:GOODS[id].heat});N.st.goods=(N.st.goods||0)+1;txt(x,y-44,L2('Hot goods: ','Gorący towar: ')+LL(GOODS[id].n),GOODS[id].c);seeCodex('goods')}
function rollMarket(){const m={};for(const k in GOODS)m[k]=+(withSeed('m'+G.wave+k,()=>rnd(0.6,1.6))).toFixed(2);G.mkt=m}
const goodsHeat=()=>(G.goods||[]).reduce((a,g)=>a+g.heat,0);
// ---------- stakes (stacking difficulty after a win)
const STAKES=[
 {n:['No stake','Bez stawki'],d:['The ordinary game.','Zwykła gra.']},
 {n:['Copper','Miedź'],d:['Guards notice you 10% faster.','Strażnicy zauważają cię 10% szybciej.']},
 {n:['Iron','Żelazo'],d:['Shop prices +15%.','Ceny w sklepie +15%.']},
 {n:['Bronze','Brąz'],d:['Nights are 10% shorter.','Noce są o 10% krótsze.']},
 {n:['Silver','Srebro'],d:['One extra guard every night.','Jeden strażnik więcej co noc.']},
 {n:['Gold','Złoto'],d:['A hound always prowls, even with hounds off.','Zawsze krąży pies, nawet przy wyłączonych psach.']},
 {n:['Ruby','Rubin'],d:['Dawn outside the hideout costs 60% of the sack.','Świt poza kryjówką zabiera 60% worka.']},
 {n:['Onyx','Onyks'],d:['Guards carry 25% less gold.','Strażnicy mają 25% mniej złota.']},
 {n:['Black','Czarna'],d:['Two extra cursed nights.','Dwie dodatkowe przeklęte noce.']}
];
const stk=n=>(G&&G.stake||0)>=n;
// ---------- the hideout (persists between runs)
const HIDE={
 bunks:{n:['Bunks','Prycze'],d:['+1 max health per level.','+1 maks. zdrowia na poziom.'],max:3},
 stash:{n:['Hidden stash','Ukryta skrytka'],d:['Start every run with +40 gold per level.','Każdy run zaczynasz z +40 złota na poziom.'],max:3},
 bench:{n:['Workbench','Warsztat'],d:['Start with one of every material per level.','Zaczynasz z jednym materiałem każdego rodzaju na poziom.'],max:2},
 table:{n:['Map table','Stół z mapą'],d:['Scouting is 25% cheaper per level.','Zwiad tańszy o 25% na poziom.'],max:2},
 fence:{n:["Fence's favour","Przychylność pasera"],d:['Hot goods sell for 10% more per level.','Gorący towar sprzedaje się o 10% drożej na poziom.'],max:3},
 quiver:{n:['Fletching rack','Stojak strzał'],d:['Start with two arrows of each kind per level.','Zaczynasz z dwiema strzałami każdego rodzaju na poziom.'],max:2}
};
const hideCost=(k,l)=>[6,14,26][l]||999;
function hideLv(k){return ((META.hide||{})[k])|0}
function earnMarks(win){if(!G||G.tut)return 0;const m=Math.floor(G.wave*1.5+(G.bank||0)/200+(win?12:0)+(G.stake||0)*3);META.marks=(META.marks||0)+m;LS.set('hf-meta',META);return m}
// ---------- the quiver
const ARROWS={water:{n:['Quiver: water','Kołczan: woda'],c:'#3cbcfc',p:8},moss:{n:['Quiver: moss','Kołczan: mech'],c:'#58d854',p:8},noise:{n:['Quiver: noisemaker','Kołczan: hałaśnica'],c:'#f8b800',p:6},rope:{n:['Quiver: rope','Kołczan: lina'],c:'#c8a060',p:14}};
const arrowPrice=k=>Math.round((ARROWS[k].p+G.wave*1.2)*(hasPerk('hand')?0.9:1));
function arrSel(){G.arrows=G.arrows||{};if(!G.arrSel||!(G.arrows[G.arrSel]>0)){const k=Object.keys(ARROWS).find(k=>G.arrows[k]>0);if(k)G.arrSel=k}return G.arrSel||'water'}
function cycleArrow(){G.arrows=G.arrows||{};const ks=Object.keys(ARROWS),i=ks.indexOf(arrSel());for(let j=1;j<=4;j++){const k=ks[(i+j)%4];if(G.arrows[k]>0){G.arrSel=k;SFX.click();return}}}
function fireArrow(){if(mode!=='play'||!P||P.inHide)return;const k=arrSel();if(!(G.arrows[k]>0)){if(N)txt(P.x,P.y-30,L2('Quiver empty','Kołczan pusty'),'#bcbcbc');SFX.deny();return}
 G.arrows[k]--;N.arrows=N.arrows||[];N.arrows.push({k,x:P.x,y:P.y-12,a:P.face,d:0,t:0});SFX.dash();makeNoise(P.x,P.y,30,'step')}
function arrowHit(a){const k=a.k;
 if(k==='water'){let best=null,bd=60;for(const t of N.torches){if(t.out!==0)continue;const d=D(a.x,a.y,t.x,t.y);if(d<bd){bd=d;best=t}}if(best){best.out=14;N.st.torches++;SFX.hiss();parts(best.x,best.y-14,14,'#bcbcbc',50,0.9,{up:-30});txt(best.x,best.y-30,L2('Doused','Zgaszona'),'#3cbcfc')}else parts(a.x,a.y,10,'#3cbcfc',60,0.5)}
 else if(k==='moss'){N.moss.push({x:a.x,y:a.y,r:46,t:18,T:18,seed:R()});parts(a.x,a.y,12,'#58d854',50,0.6)}
 else if(k==='noise'){N.noisy=N.noisy||[];N.noisy.push({x:a.x,y:a.y,t:4});makeNoise(a.x,a.y,300,'decoy')}
 else if(k==='rope'){const dx=Math.cos(a.a),dy=Math.sin(a.a);let b=null;for(let s2=30;s2<420;s2+=10){const x=a.x+dx*s2,y=a.y+12+dy*s2;if(x<60||y<60||x>W-60||y>H-60)break;if(!ptBlocked(x,y,14)&&!ptBlocked(x,y+14,12)&&N.free.length){b={x,y};break}}
  if(b&&D(b.x,b.y,P.x,P.y)>40){N.passages.push({kind:'roof',a:{x:P.x,y:P.y},b,locked:false,prog:0,rope:1,life:25});txt(a.x,a.y-20,L2('Rope set — stand by it to climb over','Lina zaczepiona — stań przy niej, by przejść górą'),'#c8a060');SFX.click()}
  else{G.arrows.rope++;txt(a.x,a.y-20,L2('Nothing to climb over','Nie ma tu czego przejść'),'#bcbcbc')}}}
function updArrows(dt){
 for(const a of N.arrows||[]){a.t+=dt;const sp=560*dt,dx=Math.cos(a.a)*sp,dy=Math.sin(a.a)*sp;a.x+=dx;a.y+=dy;a.d+=sp;
  const hitT=a.k==='water'&&N.torches.some(t=>t.out===0&&D(a.x,a.y+12,t.x,t.y)<22);
  if(hitT||a.d>380||ptBlocked(a.x,a.y+12,3)||a.x<20||a.y<20||a.x>W-20||a.y>H-20){if(a.k==='rope'&&!ptBlocked(a.x,a.y+12,3)&&a.d>380){a.done=1;G.arrows.rope++;continue}a.done=1;arrowHit(a)}}
 if(N.arrows)N.arrows=N.arrows.filter(a=>!a.done);
 for(const n of N.noisy||[]){n.t-=dt;if(n.t>0&&(N.fr|0)%40===0)makeNoise(n.x,n.y,240,'decoy')}if(N.noisy)N.noisy=N.noisy.filter(n=>n.t>0);
 for(const ps of N.passages)if(ps.rope){ps.life-=dt;if(ps.life<=0)ps.gone=1}N.passages=N.passages.filter(p=>!p.gone)}
function drawArrows(){for(const a of N.arrows||[]){const c=ARROWS[a.k].c,dx=Math.cos(a.a),dy=Math.sin(a.a);for(let i=0;i<6;i++)FR(i<2?c:'#8c6034',a.x-dx*i*3,a.y-dy*i*3,2,2);FR('#fcfcfc',a.x-dx*18,a.y-dy*18-2,2,2)}
 for(const n of N.noisy||[]){const r=(4-n.t)%1;s.strokeStyle=`rgba(248,184,0,${(1-r)*0.6})`;s.lineWidth=2;s.beginPath();s.arc(E2(n.x),E2(n.y),8+r*40,0,TAU);s.stroke();FR('#000000',n.x-3,n.y-3,6,6);FR('#f8b800',n.x-2,n.y-2,4,4)}
 for(const ps of N.passages)if(ps.rope){const A=ps.a;s.strokeStyle='#c8a060';s.lineWidth=2;s.beginPath();s.moveTo(E2(A.x),E2(A.y));s.lineTo(E2(A.x)+4,E2(A.y)-60);s.stroke();FR('#8c6034',A.x-3,A.y-4,6,6)}}
// ---------- the planning screen (between the shop and the night)
let MAPIMG=null;
function paintAshvale(){if(MAPIMG)return MAPIMG;const w=384,h=216,c=mkC(w,h),x=c.getContext('2d');let sd=9;const r=()=>((sd=(sd*1664525+1013904223)>>>0)/4294967296);
 const F=(col,X,Y,W2,H2)=>{x.fillStyle=col;x.fillRect(X|0,Y|0,W2|0,H2|0)};
 F('#c8b890',0,0,w,h);for(let i=0;i<900;i++)F(r()<0.5?'#bcac80':'#d4c8a0',r()*w,r()*h,2,2);
 // sea and river
 x.fillStyle='#3c6c8c';x.beginPath();x.moveTo(0,150);x.quadraticCurveTo(70,160,90,216);x.lineTo(0,216);x.fill();x.fillStyle='#5a8aa8';for(let i=0;i<40;i++)F('#5a8aa8',r()*70,170+r()*44,6,1);
 x.strokeStyle='#3c6c8c';x.lineWidth=7;x.beginPath();x.moveTo(384,60);x.bezierCurveTo(260,90,200,150,60,170);x.stroke();x.strokeStyle='#5a8aa8';x.lineWidth=2;x.stroke();
 // city wall
 x.strokeStyle='#5a4a3a';x.lineWidth=5;x.beginPath();x.ellipse(196,112,170,94,0,0,TAU);x.stroke();x.strokeStyle='#8c7c6c';x.lineWidth=2;x.stroke();
 for(let a=0;a<TAU;a+=TAU/14){const X=196+Math.cos(a)*170,Y=112+Math.sin(a)*94;F('#3c2c1c',X-4,Y-4,8,8);F('#8c7c6c',X-3,Y-3,6,5)}
 // houses
 for(let i=0;i<420;i++){const a=r()*TAU,d=Math.sqrt(r())*0.92,X=196+Math.cos(a)*165*d,Y=112+Math.sin(a)*90*d;if(Math.abs((Y-170)+(X-60)*0.4)<8&&X<300)continue;F('#3c2c1c',X,Y,5,4);F(r()<0.5?'#a84a2a':'#8c3c24',X,Y-1,5,2)}
 // cathedral on the hill
 F('#6a5a4a',282,24,40,26);F('#ece6d4',290,10,24,30);F('#ece6d4',298,0,8,12);F('#f8b800',301,16,2,4);F('#3c2c1c',296,34,12,6);
 // market square
 F('#d8c8a0',168,124,28,18);for(let i=0;i<6;i++)F(['#f83800','#f8b800','#3cbcfc'][i%3],170+i*4,128,3,3);
 // graveyard crosses
 for(let i=0;i<10;i++){const X=296+r()*40,Y=140+r()*24;F('#4a4a52',X,Y,1,4);F('#4a4a52',X-1,Y+1,3,1)}
 // ships
 for(let i=0;i<4;i++){const X=12+i*18,Y=186+(i%2)*10;F('#5a3818',X,Y,12,3);F('#ece6d4',X+5,Y-8,1,8);F('#ece6d4',X+2,Y-7,6,5)}
 x.fillStyle='rgba(60,40,20,.25)';for(let i=0;i<w;i+=4){x.fillRect(i,0,1,h)}x.strokeStyle='#5a3818';x.lineWidth=4;x.strokeRect(2,2,w-4,h-4);
 MAPIMG=c.toDataURL();return MAPIMG}
function distOffers(nw){if(nw===12)return['hill'];return withSeed('d'+nw,()=>{const pool=['slums','gilded','docks','graves'].sort(()=>R()-.5);const o=pool.slice(0,2);o.push(nw%3===0&&!G.tut?'market':pool[2]);return o})}
function conOffers(nw){return withSeed('c'+nw,()=>{const fs=Object.keys(FACTIONS).sort(()=>R()-.5).slice(0,2);return fs.map(f=>{const C=pick(CONTRACTS.filter(c=>c.f===f));return{id:C.id,f,n:C.n?C.n(nw):0,g:C.g(nw)}})})}
const SCOUT={plans:{n:['Buy the district plans','Kup plany dzielnicy'],d:['Chests and passages are marked for you all night, and sewer grates start unlocked.','Skrzynie i przejścia są oznaczone przez całą noc, a kraty kanałów otwarte.'],c:w=>14+w*3},
 patrol:{n:['Watch the patrols','Obserwuj patrole'],d:['For the first 40 seconds you see every guard and hound, even in the dark.','Przez pierwsze 40 sekund widzisz każdego strażnika i psa, nawet w ciemności.'],c:w=>12+w*3},
 bribe:{n:['Bribe a gate guard','Przekup strażnika bramy'],d:['One guard stays home and the night lasts 10 seconds longer.','Jeden strażnik zostaje w domu, a noc trwa 10 sekund dłużej.'],c:w=>24+w*5}};
const scoutPrice=k=>Math.round(SCOUT[k].c(G.wave+1)*(1-0.25*hideLv('table')));
function showPlan(){const nw=G.wave+1;if(!G.plan||G.plan.w!==nw){const ds=distOffers(nw);G.plan={w:nw,d:ds[0],ds,cons:conOffers(nw),con:null,scout:{},ev:rollCityEv(nw,ds[0])};if(G.endless&&nw%3===0&&!G.curses[nw]){const used=Object.values(G.curses);const pool=CURSES.map(c=>c.id).filter(c=>!used.includes(c));G.curses[nw]=pool.length?pick(pool):pick(CURSES).id}}const pl=G.plan;
 const pins=pl.ds.map(k=>{const d=DISTRICTS[k];return `<button class="pin${pl.d===k?' on':''}" style="left:${d.x}%;top:${d.y}%;--pc:${d.c}" data-a="pdist" data-v2="${k}" title="${LL(d.n)}"><i></i><span>${LL(d.n)}</span></button>`}).join('');
 const dd=DISTRICTS[pl.d];
 const cons=pl.cons.map((c,i)=>{const F2=FACTIONS[c.f],on=pl.con===i;return `<div class="ally${on?' on':''}">${portraitImg(F2.p,40)}<b>${LL(F2.n)}</b><p>${ctText(c)}</p><div class="row"><span class="tg">+${c.g}g · ${L2('standing','reputacja')} +1</span><button class="btn sm${on?'':' pri'}" data-a="pcon" data-v="${i}">${on?L2('Drop','Odrzuć'):L2('Accept','Przyjmij')}</button></div></div>`}).join('');
 const sc=Object.keys(SCOUT).map(k=>{const S=SCOUT[k],p=scoutPrice(k),own=pl.scout[k];return `<div class="recipe"><b>${LL(S.n)}</b><p>${LL(S.d)}</p><button class="btn sm${own?' on':' pri'}" data-a="pscout" data-v2="${k}" ${own||G.bank<p?'disabled':''}>${own?L2('Done','Zrobione'):p+'g'}</button></div>`}).join('');
 show(`<div class="pn wide"><div class="topbar"><div><p class="kick">${L2('Before night','Przed nocą')} ${nw} ${L2('of 12','z 12')} · ${LL(SEASONS[seasonOf(nw)].n)}</p><h2>${L2('Plan the heist','Zaplanuj skok')}</h2></div><div style="text-align:right"><div class="tg">${L2('Vault','Skarbiec')}</div><div class="bank">${Math.floor(G.bank)}g</div></div></div>
 <div class="shop"><div><div class="amap"><img class="pix" src="${paintAshvale()}" alt="">${pins}</div><div class="box" style="margin-top:10px"><h4>${LL(dd.n)}</h4><p>${LL(dd.d)}</p></div></div>
 <div class="side">${pl.ev?`<div class="box"><h4>${L2('City news','Wieści z miasta')}: ${LL(CITYEV[pl.ev].n)}</h4><p>${LL(CITYEV[pl.ev].d)}</p></div>`:''}<div class="box"><h4>${L2('Contracts','Zlecenia')}</h4>${nw===12?`<p class="tg">${L2('No one hires you for the last night.','Na ostatnią noc nikt cię nie wynajmuje.')}</p>`:cons}</div><div class="box"><h4>${L2('Scouting','Zwiad')}</h4>${sc}</div></div></div>
 <div class="row" style="margin-top:12px"><button class="btn" data-a="shopback">${L2('Back to the Fence','Wróć do Pasera')}</button><button class="btn" data-a="codex2">${L2('Codex','Kodeks')}</button><button class="btn pri" data-a="plango">${L2('Start night','Zacznij noc')} ${nw}</button></div></div>`)}
// ---------- what the plan does to the night
const planD=()=>G&&G.plan&&G.plan.w===G.wave?G.plan.d:null;
const pmod=k=>{const d=planD();return d&&DISTRICTS[d].mod[k]};
function heistGuards(L){let add=(pmod('guards')||0)+(stk(4)?1:0)-(G.plan&&G.plan.w===G.wave&&G.plan.scout.bribe?1:0);
 if(pmod('day')){L=L.filter(t=>t!=='dog'&&t!=='eye'&&t!=='boss');L.splice(0,Math.min(3,L.length-2))}
 while(add>0){L.push('guard');add--}while(add<0&&L.filter(t=>t==='guard').length>1){L.splice(L.indexOf('guard'),1);add++}
 if(pmod('dogs')&&!G.noDogs)L.push('dog');if(stk(5)&&!L.includes('dog'))L.push('dog');
 if(!pmod('day')&&!G.tut){if(G.wave===4)L.push('hunter');if(G.wave===8)L.push('seer')}return L}
const heistChests=()=>(pmod('chests')||0);
const lootMul=()=>(pmod('loot')||1)*(hasPerk('knives')?1.1:1);
const dawnLoss=()=>G.ally==='runner'?0.15:stk(6)?0.6:0.4;
const heistWantPrisoner=()=>!!(G.plan&&G.plan.w===G.wave&&G.plan.con!=null&&G.plan.cons[G.plan.con].id==='free');
function heistNight(){const pl=G.plan&&G.plan.w===G.wave?G.plan:null;N.arrows=[];N.noisy=[];N.pulses=[];N.st.goods=0;N.district=pl?pl.d:(G.wave>=12?'hill':null);
 if(N.district)seeCodex('d_'+N.district);
 if(stk(3))N.dur=Math.round(N.dur*0.9);if(pl&&pl.scout.bribe)N.dur+=10;
 if(stk(7))for(const g of N.guards)g.purse=Math.round(g.purse*0.75);
 if(pmod('gems'))for(let i=0;i<pmod('gems');i++)spawnGem();
 if(pmod('props')){const pk=['crate','barrel','crate'];for(let i=0;i<pmod('props');i++){const p=randomFreePoint(null);if(p&&D(p.x,p.y,N.hide.x+55,N.hide.y+55)>140)N.props.push({k:pick(pk),x:p.x,y:p.y,ph:R()*6,hp:1})}}
 if(pmod('sewer')&&!N.passages.some(p=>p.kind==='sewer')){const a=randomFreePoint(null),b=randomFreePoint(null);if(a&&b&&D(a.x,a.y,b.x,b.y)>400)N.passages.push({kind:'sewer',a,b,locked:false,prog:0})}
 if(hasPerk('sump')||(pl&&pl.scout.plans))for(const p of N.passages)p.locked=false;
 if(pmod('day'))setupMarket();
 for(const g of N.guards)if(g.type==='hunter'||g.type==='seer'){g.boss2=1;g.senseT=8;N.tip={s:g.type==='hunter'?L2('The Thief-taker is hunting you tonight. He follows the scent of stolen coin. Knock him out from behind to claim his bounty.','Łowca złodziei poluje dziś na ciebie. Idzie za zapachem kradzionych monet. Ogłusz go od tyłu, by zgarnąć nagrodę.'):L2('The Witch-seer walks tonight. Her pulse of sight finds anyone outside bushes and shadows. Silence her from behind.','Dziś krąży Wiedźma-widząca. Jej fala wzroku odnajduje każdego poza krzakami i cieniem. Ucisz ją od tyłu.'),t:9}}
 if(G.ghostPlay&&G.daily)N.ghost=G.ghostPlay[G.wave]||null;
 seasonNight()}
function heistSeenMul(g){if(P.layer||N.rc)return 0;let m=1;if(N.crowd&&!N.day&&crowdHide())m*=0.35;if(N.day){m*=0.55;if(crowdHide())m*=0.12;if(P.moving&&!P.sneak)m*=1.6}return m}
function heistUpdate(dt){if(!N)return;updArrows(dt);if(N.day)updMarket(dt);if(N.crowd&&crowdHide())P.vis=Math.min(P.vis,0.3);
 for(const g of N.guards){if(!g.boss2||g.ko>0||g.sleep>0||g.down){if(g.boss2&&(g.ko>0||g.down)&&!g.bossDone)bossDown(g);continue}
  g.senseT-=dt;if(g.senseT<=0){if(g.type==='hunter'){g.senseT=9;if(!P.inHide&&G.carried>5){hear(g,P.x+rnd(-90,90),P.y+rnd(-90,90),'scent');say(g,pick(L2('I can smell coin on you…|Your trail is still warm, rat.|Nobody outruns the Thief-taker.','Czuję na tobie monety…|Twój ślad jest jeszcze ciepły, szczurze.|Nikt nie ucieknie Łowcy.').split('|')),2)}}
   else{g.senseT=11;N.pulses.push({x:g.x,y:g.y,t:0,hit:false});SFX.blink();say(g,L2('Show yourself…','Pokaż się…'),1.6)}}}
 for(const p of N.pulses||[]){p.t+=dt;const r=p.t*260;if(!p.hit&&r>D(p.x,p.y,P.x,P.y)&&r<320){p.hit=true;if(!P.inBush&&!P.inHide&&P.vis>0.12){const g=N.guards.find(g=>g.type==='seer');if(g)hear(g,P.x,P.y,'seer');txt(P.x,P.y-34,L2('Seen by the witch!','Wiedźma cię widzi!'),'#c38bff');N.shake=Math.max(N.shake,2)}}}
 if(N.pulses)N.pulses=N.pulses.filter(p=>p.t<1.3);
 if(N.ghost)N.ghostT=(N.ghostT||0)+dt;
 if(P&&!P.inHide&&G.daily&&(N.fr|0)%15===0){G.ghostRec=G.ghostRec||{};const r=G.ghostRec[G.wave]=G.ghostRec[G.wave]||[];if(r.length<1200)r.push(Math.round(P.x),Math.round(P.y))}}
function bossDown(g){g.bossDone=1;const w=G.wave;G.crates.push(rollItem(2));give(60+w*10,g.x,g.y,'#f8d878');dropGood(g.x,g.y,g.type==='hunter'?'ring':'relic');banner(g.type==='hunter'?L2('The Thief-taker is down! Bounty claimed.','Łowca złodziei leży! Nagroda zgarnięta.'):L2('The Witch-seer is silenced!','Wiedźma-widząca uciszona!'),'#f8d878',3);achv(g.type==='hunter'?'hunter':'seer');SFX.lvl()}
function drawPulses(){for(const p of N.pulses||[]){const r=p.t*260;if(r>330)continue;s.strokeStyle=`rgba(195,139,255,${(1-p.t/1.3)*0.7})`;s.lineWidth=3;s.beginPath();s.ellipse(E2(p.x),E2(p.y),r,r*0.75,0,0,TAU);s.stroke()}}
// ---------- end of the night
function heistEnd(){const pl=G.plan&&G.plan.w===G.wave?G.plan:null,out={};G.rep=G.rep||{};
 if(pl&&pl.con!=null){const c=pl.cons[pl.con],C=CONTRACTS.find(x=>x.id===c.id),ok=C.ok(c.n);out.con={t:ctText(c),f:LL(FACTIONS[c.f].n),ok,g:c.g};if(ok){G.bank+=c.g;G.rep[c.f]=(G.rep[c.f]||0)+1;seeCodex('f_'+c.f);if(repRank(c.f)===3){out.perk=LL(FACTIONS[c.f].perk);achv('rep3')}}}if(N.day&&N.st.picks>=8)achv('market');
 const heat=goodsHeat();if(heat>0)G.wanted=clamp((G.wanted||0)+Math.ceil(heat/3),0,10);out.heat=heat;
 if(pmod('heat'))G.wanted=Math.max(0,(G.wanted||0)-1);if(hasPerk('wardens'))G.wanted=Math.max(0,(G.wanted||0)-1);
 G.heistSum=out;REC.add('nights');if(G.endless&&G.wave>=16)achv('endless');return out}
function heistSummaryRows(){const o=G.heistSum||{},rows=[];if(o.con)rows.push([`${o.f}: ${o.con.t}`,o.con.ok?`+${o.con.g}g · ${L2('standing','reputacja')} +1`:L2('failed','nie wyszło')]);if(o.perk)rows.push([L2('New faction perk','Nowa korzyść frakcji'),o.perk]);if(o.heat)rows.push([L2('Hot goods in your sack raise notoriety','Gorący towar w worku podnosi niesławę'),'+'+Math.ceil(o.heat/3)]);return rows}
// ---------- the shop's back rooms: fence for hot goods, fletcher, faction standing
function heistShopHtml(){G.goods=G.goods||[];if(!G.mkt||G.mktW!==G.wave){rollMarket();G.mktW=G.wave}G.arrows=G.arrows||{};
 const goods=G.goods.length?G.goods.map((g,i)=>{const p=goodPrice(g),m=G.mkt[g.id];return `<div class="recipe"><b style="color:${GOODS[g.id].c}">${LL(GOODS[g.id].n)}</b><span class="tg">${L2('heat','ciepło')} ${'♨'.repeat(g.heat)} · ${L2('market','rynek')} ×${m.toFixed(2)}${m>=1.2?' ▲':m<=0.8?' ▼':''}</span><button class="btn sm pri" data-a="gsell2" data-v="${i}">${L2('Sell','Sprzedaj')} ${p}g</button></div>`}).join('')+`<div class="row"><button class="btn sm gold" data-a="gsellall">${L2('Sell everything','Sprzedaj wszystko')} (${G.goods.reduce((a,g)=>a+goodPrice(g),0)}g)</button></div>`:`<p class="tg">${L2('Nothing to fence. Chests and night bosses sometimes hold hot goods.','Nie masz nic do upłynnienia. Gorący towar bywa w skrzyniach i u bossów nocy.')}</p>`;
 const arr=Object.keys(ARROWS).map(k=>`<div class="recipe"><b style="color:${ARROWS[k].c}">${LL(ARROWS[k].n)} ×${G.arrows[k]||0}</b><button class="btn sm pri" data-a="abuy" data-v2="${k}" ${G.bank>=arrowPrice(k)?'':'disabled'}>${L2('Buy','Kup')} · ${arrowPrice(k)}g</button></div>`).join('');
 const rep=Object.keys(FACTIONS).map(f=>`<div class="sr" title="${LL(FACTIONS[f].perk)}"><span>${LL(FACTIONS[f].n)}</span><b>${'◆'.repeat(Math.min(3,repRank(f)))}${'◇'.repeat(Math.max(0,3-repRank(f)))}</b></div>`).join('');
 return `<div class="box" style="margin-top:12px"><h4>${L2("The Fence's back room — hot goods",'Zaplecze Pasera — gorący towar')}</h4><p class="tg">${L2('Prices change every night. Each piece you keep adds heat: notoriety grows until you sell it.','Ceny zmieniają się co noc. Każdy zatrzymany towar grzeje: niesława rośnie, dopóki go nie sprzedasz.')}</p>${goods}</div>
 <div class="box" style="margin-top:12px"><h4>${L2('The Fletcher — arrows','Łucznik — strzały')}</h4><p class="tg">${L2('Fire with Q, switch with R (gamepad: RB fires, LB switches). Water douses a torch, moss muffles steps, the noisemaker lures guards, the rope climbs over a wall or building.','Strzelasz Q, zmieniasz R (pad: RB strzela, LB zmienia). Woda gasi pochodnię, mech wycisza kroki, hałaśnica wabi strażników, lina przenosi nad murem lub budynkiem.')}</p>${arr}</div>
 <div class="box" style="margin-top:12px"><h4>${L2('Standing with the factions','Reputacja we frakcjach')}</h4>${rep}</div>`}
// ---------- the daylight market heist
const CITC=['#a84a2a','#3c6c8c','#6a8a3a','#8c6034','#7a3aa8','#b89060','#506070','#a83c5a'];
function citSet(i){const k='cit'+i;if(!SPR[k]){const c=CITC[i%CITC.length];buildCharSprites(k,{team:c,cloth:shadeHex(c,-0.35),hoodC:c,helm:i%3===0?'hood':i%3===1?'cap':null,hair:['#503018','#1c1010','#a06030','#e8e8e8'][i%4],beard:i%2?['#503018','#6a4a2a'][i%2]:null,robe:i%4===2?1:0,armor:0,belt:i%2,leather:'#5a3818',pouch:1,glove:null,eyes:'#fcfcfc',weapon:'none'},false,0,true)}return SPR[k]}
function setupMarket(){N.day=1;N.dur=Math.min(N.dur,75);for(const t of N.torches)t.out=9999;N.crowd=[];N.hubs=[];for(let i=0;i<5;i++){const p=randomFreePoint(null);if(p&&D(p.x,p.y,N.hide.x+55,N.hide.y+55)>220)N.hubs.push(p)}if(!N.hubs.length)N.hubs.push({x:W/2,y:H/2});const n=24;
 for(let i=0;i<n;i++){const hub=N.hubs[i%N.hubs.length],p=randomFreePoint(hub,90);N.crowd.push({hub,x:p.x,y:p.y,face:R()*TAU,anim:0,moving:false,path:null,wait:rnd(0,3),sk:i%CITC.length,purse:Math.round(6+G.wave*2.2),picked:false,shout:0,flash:0})}
 // market stalls (props that drop coins when smashed)
 for(const h of N.hubs){const p=randomFreePoint(h,50);if(p)N.props.push({k:pick(['crate','barrel','vase']),x:p.x,y:p.y,ph:R()*6,hp:1,stall:1})}
 N.tip={s:L2('Market day: stay close to the crowd to blend in, walk instead of running and pick pockets from behind with E. Witnesses will shout.','Dzień targowy: trzymaj się tłumu, żeby się wtopić, chodź zamiast biegać i okradaj od tyłu klawiszem E. Świadkowie będą krzyczeć.'),t:9}}
function crowdHide(){if(!N.crowd)return false;let n=0;for(const c of N.crowd)if(D(c.x,c.y,P.x,P.y)<52)n++;return n>=2}
function updMarket(dt){for(const c of N.crowd){if(c.shout>0)c.shout-=dt;if(c.flash>0)c.flash-=dt;
  if(!c.path||!c.path.length){c.moving=false;c.wait-=dt;if(c.wait<=0){const p=randomFreePoint(c.hub||c,170);c.path=findPath(c.x,c.y,p.x,p.y).slice(0,14);c.wait=rnd(1,5)}}else npcMove(c,c.picked&&c.shout>0?70:34,dt)}}
function tryCrowd(){if(!N||!N.day||!N.crowd)return false;for(const c of N.crowd){if(c.picked||D(c.x,c.y,P.x,P.y)>30)continue;
  const behind=Math.cos(Math.atan2(P.y-c.y,P.x-c.x)-c.face)<0.2;c.picked=true;c.flash=0.3;give(c.purse*(behind?1:0.5),c.x,c.y,'#ffd36b');N.st.picks++;G.tot.picks++;SFX.pick();addMult(0.15,c.x,c.y);
  let wit=0;for(const o of N.crowd){if(o===c||D(o.x,o.y,P.x,P.y)>120)continue;const look=Math.cos(Math.atan2(P.y-o.y,P.x-o.x)-o.face);if(look>0.4&&R()<0.55){wit++;o.shout=2.5;say(o,pick(L2('Thief! Stop, thief!|Guards! My purse!|Pickpocket!','Złodziej! Łapać złodzieja!|Straż! Moja sakiewka!|Kieszonkowiec!').split('|')),2)}}
  if(!behind){c.shout=2.5;wit++;say(c,L2('Hey! My purse!','Hej! Moja sakiewka!'),2)}
  if(wit)makeNoise(P.x,P.y,420,'shout');else say(P,L2('Thank you kindly.','Uprzejmie dziękuję.'),1.2);return true}return false}
function drawCrowd(L){for(const c of N.crowd||[])L.push({y:c.y,f:()=>{const set=citSet(c.sk);drawNpc(c,set,false);if(c.shout>0&&Math.floor(N.time*6)%2)FR('#f83800',c.x-1,c.y-62,2,8);if(!c.picked&&D(c.x,c.y,P.x,P.y)<120&&((N.time+c.x)%1.6)<0.2)DI(SPARK[2],c.x+6,c.y-16)}})}
// ---------- bosses' looks
UNITV.hunter=[{k:'hunter',helm:'hood',hoodC:'#2c2418',armor:0,cape:1,weapon:'crossbow',belt:1,pouch:1,leather:'#4a3018',cloth:'#3c3024',eyes:'#f8d878',beard:'#5a3818'}];
UNITV.seer=[{k:'seer',helm:'hood',hoodC:'#3c1c5c',robe:1,armor:0,weapon:'staff',eyes:'#c38bff',cloth:'#2c1840',trim:'#c0a060',belt:0}];
GT.hunter={n:'Thief-taker',r:16,fov:1.35,range:310,sp:66,sc:165,purse:4,shout:520,hp:6};
GT.seer={n:'Witch-seer',r:16,fov:1.2,range:260,sp:44,sc:120,purse:4,shout:460,hp:6};
ACH.push({id:'hunter',n:'Hunt the Hunter',d:'Knock out the Thief-taker.'},{id:'seer',n:'Blind the Seer',d:'Silence the Witch-seer.'},{id:'stake1',n:'Raising the Stakes',d:'Win on any stake.'},{id:'market',n:'Busy Hands',d:'Pick 8 pockets on a market day.'},{id:'rep3',n:'Friends in Low Places',d:'Reach rank 3 with a faction.'},{id:'hide',n:'Home Sweet Hideout',d:'Upgrade the hideout.'});
// ---------- the hideout screen
let HIDEIMG=null;
function paintHideout(){const w=256,h=120,c=mkC(w,h),x=c.getContext('2d'),F=(col,X,Y,W2,H2)=>{x.fillStyle=col;x.fillRect(X,Y,W2,H2)};const H2=META.hide||{};
 F('#1c1410',0,0,w,h);for(let y=0;y<70;y+=8)for(let X=(y/8%2)*8;X<w;X+=16){F('#2c2018',X,y,15,7);F('#3c2c20',X,y,15,1)}F('#3c2c1c',0,70,w,50);for(let X=0;X<w;X+=24)F('#2c2014',X,70,1,50);
 F('#f8b800',120,20,3,5);F('#fcfcfc',121,18,1,2);x.fillStyle='rgba(248,184,0,.12)';x.beginPath();x.arc(121,24,40,0,TAU);x.fill();
 for(let i=0;i<(H2.bunks|0)+1;i++){F('#5a3818',8+i*30,52,26,18);F('#a84a2a',10+i*30,50,22,6);F('#ece6d4',10+i*30,48,6,4)}
 if(H2.bench){F('#6a4a28',150,56,50,14);F('#8c6034',150,54,50,3);F('#bcbcbc',160,48,4,6);F('#58d854',176,50,6,4);F('#e45c10',188,50,4,4)}
 if(H2.table){F('#5a3818',96,78,52,20);F('#c8b890',100,74,44,10);F('#a84a2a',112,77,6,3);F('#3c6c8c',126,76,10,2)}
 if(H2.stash){F('#3c2c1c',214,84,26,18);F('#ac7c00',214,84,26,3);F('#f8d878',220,80,4,4);F('#f8d878',226,79,4,4)}
 if(H2.fence){F('#7a3aa8',30,82,14,20);F('#fcfcfc',33,86,8,4);F('#f8b800',48,90,8,8)}
 if(H2.quiver){F('#5a3818',236,40,8,30);for(let i=0;i<4;i++){F('#8c6034',236+i*2,30,1,12);F(['#3cbcfc','#58d854','#f8b800','#c8a060'][i],236+i*2,28,2,3)}}
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,w,4);HIDEIMG=c.toDataURL();return HIDEIMG}
function showHideout(){HIDEIMG=null;const H2=META.hide||{},m=META.marks||0;
 const rows=Object.keys(HIDE).map(k=>{const h=HIDE[k],l=H2[k]|0,c=hideCost(k,l);return `<div class="recipe"><b>${LL(h.n)} ${'▮'.repeat(l)}${'▯'.repeat(h.max-l)}</b><p>${LL(h.d)}</p><button class="btn sm pri" data-a="hbuy" data-v2="${k}" ${l>=h.max||m<c?'disabled':''}>${l>=h.max?L2('Max','Maks.'):c+' '+L2('marks','znaków')}</button></div>`}).join('');
 show(`<div class="pn"><h2>${L2('The Hideout','Kryjówka')}</h2><p class="sub">${L2('Every run, win or lose, earns Hollow Hand marks. Spend them here: upgrades last forever.','Każdy run, wygrany czy przegrany, daje znaki Pustej Dłoni. Wydawaj je tutaj: ulepszenia zostają na zawsze.')}</p><div class="scene">${IMG(paintHideout(),512,240)}</div><p class="best">${L2('Marks','Znaki')}: ${m}</p><div class="recipes">${rows}</div><div class="row" style="margin-top:12px"><button class="btn pri" data-a="menu">${L2('Back','Wróć')}</button></div></div>`)}
function applyHideout(){const H2=META.hide||{};G.bank+=40*(H2.stash|0);G.mats=G.mats||{};for(const k in MATS)G.mats[k]=(G.mats[k]||0)+(H2.bench|0);G.arrows={};for(const k in ARROWS)G.arrows[k]=2*(H2.quiver|0)}
// ---------- stake picker (character select)
function stakeRow(){const mx=Math.min(8,META.stakeMax|0);if(!mx)return '';const cur=Math.min(PREF.stake|0,mx);let b='';for(let i=0;i<=mx;i++)b+=`<button class="btn sm ${cur===i?'pri':''}" data-a="stake" data-v="${i}" title="${LL(STAKES[i].d)}">${LL(STAKES[i].n)}</button>`;return `<div class="row diffrow"><span class="tg">${L2('Stake','Stawka')}</span>${b}</div><p class="tg" style="text-align:center">${cur?STAKES.slice(1,cur+1).map(s=>LL(s.d)).join(' · '):L2('Win a run to raise the stakes.','Wygraj run, by podnieść stawkę.')}</p>`}
function heistStart(){if(G.tut||G.daily){G.stake=0}else G.stake=Math.min(PREF.stake|0,META.stakeMax|0);G.rep={};G.goods=[];applyHideout();if(stk(8)){const used=Object.values(G.curses);const pool=CURSES.map(c=>c.id).filter(c=>!used.includes(c));if(pool[0])G.curses[5]=pool[0];if(pool[1])G.curses[10]=pool[1]}
 if(G.daily){const gh=LS.get('hf-ghost',null);G.ghostPlay=gh&&gh.day===G.daily?gh.rec:null}}
function heistOver(win){const out={};if(win&&!G.tut&&!G.daily){const s0=G.stake|0;if(s0>=(META.stakeMax|0)&&s0<8){META.stakeMax=s0+1;out.stake=LL(STAKES[s0+1].n)}if(s0>0)achv('stake1')}
 out.marks=earnMarks(win);
 if(G.daily&&G.ghostRec){const sc=Math.round(G.bank+(G.tot.gold||0)*0.5)+(win?500:0),gh=LS.get('hf-ghost',null);if(!gh||gh.day!==G.daily||sc>gh.score)LS.set('hf-ghost',{day:G.daily,score:sc,rec:G.ghostRec})}
 LS.set('hf-meta',META);return out}
// ---------- ui actions
function heistAct(a,b){const v=+b.dataset.v,v2=b.dataset.v2;
 if(a==='plango'){G.shopOpen=false;G.wave++;beginNight();return true}
 if(a==='pdist'){G.plan.d=v2;G.plan.ev=rollCityEv(G.plan.w,v2);showPlan();return true}
 if(a==='pcon'){G.plan.con=G.plan.con===v?null:v;showPlan();return true}
 if(a==='pscout'){const p=scoutPrice(v2);if(G.bank>=p&&!G.plan.scout[v2]){G.bank-=p;G.plan.scout[v2]=1;SFX.buy()}showPlan();return true}
 if(a==='plan'){showPlan();return true}
 if(a==='gsell2'){const g=G.goods[v];if(g){G.bank+=goodPrice(g);G.goods.splice(v,1);SFX.cash(4)}showShop();return true}
 if(a==='gsellall'){for(const g of G.goods)G.bank+=goodPrice(g);G.goods=[];SFX.cash(8);showShop();return true}
 if(a==='abuy'){const p=arrowPrice(v2);if(G.bank>=p){G.bank-=p;G.arrows[v2]=(G.arrows[v2]||0)+1;G.arrSel=G.arrSel||v2;SFX.buy()}showShop();return true}
 if(a==='hide'){showHideout();return true}
 if(a==='hbuy'){META.hide=META.hide||{};const l=META.hide[v2]|0,c=hideCost(v2,l);if((META.marks|0)>=c&&l<HIDE[v2].max){META.marks-=c;META.hide[v2]=l+1;LS.set('hf-meta',META);achv('hide');SFX.buy()}showHideout();return true}
 if(a==='stake'){PREF.stake=v;LS.set('hf-pref',PREF);showChars();return true}
 return false}
// ---------- drawing hooks inside the world pass
function heistDrawWorld(){drawArrows();drawPulses();const pl=G.plan&&G.plan.w===G.wave?G.plan:null;
 if(pl&&pl.scout.plans){const k=(Math.sin(N.time*3)+1)/2;for(const c of N.chests)if(!c.open){s.globalAlpha=0.4+k*0.4;FR('#f8d878',c.x-2,c.y-48,4,10);FR('#f8d878',c.x-2,c.y-34,4,4);s.globalAlpha=1}for(const p of N.passages){s.globalAlpha=0.5;FR('#7ff5d2',p.a.x-2,p.a.y-40,4,8);FR('#7ff5d2',p.b.x-2,p.b.y-40,4,8);s.globalAlpha=1}}
 if(pl&&pl.scout.patrol&&N.time<40){const a=Math.min(1,(40-N.time)/5)*0.8;for(const g of N.guards){if(g.ko>0)continue;s.globalAlpha=a;FR('#000000',g.x-5,g.y-60,10,10);FR(g.type==='dog'?'#f8b800':'#f83800',g.x-4,g.y-59,8,8);if(g.path&&g.path.length){s.strokeStyle='rgba(248,56,0,.5)';s.lineWidth=2;s.setLineDash([4,4]);s.beginPath();s.moveTo(E2(g.x),E2(g.y));for(const p of g.path)s.lineTo(E2(p.x),E2(p.y));s.stroke();s.setLineDash([])}s.globalAlpha=1}}
 if(N.ghost){const i=Math.floor((N.ghostT||0)*4)*2,r=N.ghost;if(i+3<r.length){const f=((N.ghostT||0)*4)%1,x=lerp(r[i],r[i+2],f),y=lerp(r[i+1],r[i+3],f),set=heroSprites(G.ci,G.ch.c),fa=Math.atan2(r[i+3]-r[i+1],r[i+2]-r[i]),mv=Math.hypot(r[i+3]-r[i+1],r[i+2]-r[i])>2,img=set[dirKey(fa)][mv?[1,0,3,0][Math.floor(N.time*6)%4]:0];s.globalAlpha=0.33+0.08*Math.sin(N.time*4);DI(img,x-img.width,y+6-48);s.globalAlpha=0.7;FR('#a4e4fc',x-1,y-58,2,6);FR('#a4e4fc',x-3,y-56,6,2);s.globalAlpha=1}};cityDrawWorld()}

function heistHud(){cityHud();const k=arrSel(),n=(G.arrows||{})[k]|0,tot=Object.values(G.arrows||{}).reduce((a,b)=>a+b,0);
 if(tot>0){const y=VHH-(touchMode?62:26)-16,t=`${LL(ARROWS[k].n)} ×${n} [${keyName('arrow')}/${keyName('cycle')}]`;s.globalAlpha=hudA(4,y-10,tw(t)+16,14);s.fillStyle='#000000';s.fillRect(4,y-8,8,8);s.fillStyle=ARROWS[k].c;s.fillRect(5,y-7,6,6);T(t,16,y,'#ece6d8');s.globalAlpha=1}
 const pl=G.plan&&G.plan.w===G.wave?G.plan:null;if(pl&&pl.con!=null&&!N.tip&&!G.tut){const c=pl.cons[pl.con],C=CONTRACTS.find(x=>x.id===c.id),ok=C.ok(c.n);let t=`${LL(FACTIONS[c.f].n)}: ${ctText(c)}`;while(tw(t)>VWW*0.5&&t.length>8)t=t.slice(0,-2);s.globalAlpha=hudA(VWW-5-tw(t),72,tw(t),12);T(t,VWW-5,82,ok?'#58f898':'#c8b0f8',{al:'right'});s.globalAlpha=1}
 if(N.day&&!N.tip){const h=crowdHide();const t=h?L2('hidden in the crowd','ukryty w tłumie'):L2('out in the open','na widoku');T(t,VWW/2,88,h?'#7ff5d2':'#f8b800',{al:'center'})}}
