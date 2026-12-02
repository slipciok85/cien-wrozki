// ================= PRZEPŁYW GRY I EKRANY
const IMGC={};
function icoURL(key,col,sc){const k=key+'|'+(col||'')+'|'+sc;if(IMGC[k])return IMGC[k];const i=icon(key,col),c=mkC(12*sc,12*sc),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(i,0,0,c.width,c.height);return IMGC[k]=c.toDataURL()}
function sprURL(cnv,sc){const c=mkC(cnv.width*sc,cnv.height*sc),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(cnv,0,0,c.width,c.height);return c.toDataURL()}
const IMG=(u,w,h,cls)=>`<img class="pix ${cls||''}" src="${u}" width="${w}" height="${h}" alt="">`;
const gIco=(id,t)=>`<span class="ico t${t}">${IMG(icoURL(id,null,3),36,36)}</span>`;
const iIco=it=>`<span class="ico r${it.r}">${IMG(icoURL(it.ic[0],it.ic[1],3),36,36)}</span>`;
const fmtMod=(k,v)=>`<span class="${v>0?'pos':'neg'}">${v>0?'+':'−'}${Math.abs(v)}${PCT[k]?'%':''} ${SN[k]}</span>`;
const modsHtml=m=>`<div class="mods">${Object.keys(m).map(k=>fmtMod(k,m[k])).join('')}</div>`;
let last=performance.now();
function frame(t){const dt=Math.min(0.05,(t-last)/1000);last=t;try{pollPad();if(mode==='play')update(dt);else if(mode==='menu')updateMenu(dt);else if(mode==='trans'&&N){N.time+=0;updFx(dt)}if(TR){TR.t+=dt;if(TR.t>=TR.T){const cb=TR.cb;TR=null;cb&&cb()}}render();document.body.classList.toggle('playing',mode==='play')}catch(e){console.error(e)}requestAnimationFrame(frame)}
function hideOv(){ov.className='hid';ov.innerHTML=''}
function show(html,cls){ov.className=cls||'';ov.innerHTML=html;ov.scrollTop=0;const b=ov.querySelector('.btn.pri,.btn.gold');if(b&&!touchMode)try{b.focus({preventScroll:true})}catch(e){}}
function setupDemo(){G=makeG(0);G.wave=3;G.curses={};genNight();for(let i=0;i<6;i++)spawnGem();mode='menu'}
function loadBest(){try{return JSON.parse(localStorage.getItem('cw2-best')||'{}')}catch(e){return{}}}
function saveBest(win){try{const b=loadBest();b.wave=Math.max(b.wave||0,G.wave);b.gold=Math.max(b.gold||0,Math.round(G.tot.gold));b.cash=Math.max(b.cash||0,G.tot.best||0);if(win)b.wins=(b.wins||0)+1;localStorage.setItem('cw2-best',JSON.stringify(b))}catch(e){}}
function startRun(ci){auInit();tipsSeen={};G=makeG(ci);recalcSet();G.hp=maxHp();startNight()}
function startNight(){genNight();G.hp=maxHp();for(const g of G.gadgets)g.cd=1+R();sneakToggle=false;hideOv();N.calmT=0;
 mode='trans';musPlay('start');
 TR={k:'in',t:0,T:1.6,x:P.x,y:P.y,title:G.wave===12?'Noc 12 · Inkwizytor Świtu':`Noc ${G.wave} · ${N.th.n}`,sub:N.curse?`Klątwa: ${CU[N.curse].n} — ${CU[N.curse].d}`:N.obj?`Kontrakt: ${N.obj.o.t(N.obj.n)}`:'',subc:N.curse?'#c38bff':'#7ff5d2',cb:()=>{mode='play';last=performance.now()}};
 if(G.wave===12)N.tip={s:'Ukradnij Inkwizytorowi Serce Świtu (3 razy od tyłu) i uciekaj do kryjówki.',t:8};
}
function endNightTrans(){if(mode!=='play')return;mode='trans';TR={k:'out',t:0,T:1.1,x:P.x,y:P.y,cb:endNight}}
function togglePause(){if(mode==='play'){mode='pause';showPause()}else if(mode==='pause'){mode='play';hideOv();last=performance.now()}}
function showPause(){show(`<div class="pn nar"><h2>Pauza</h2><p class="sub">Noc ${G.wave} · sejf ${Math.floor(G.bank)} zł · worek ${Math.floor(G.carried)} zł × ${fmt2(G.mult)}</p>${howHtml(true)}<div class="row" style="margin-top:16px"><button class="btn pri" data-a="resume">Wróć do gry</button><button class="btn" data-a="music">${AU.musicOn?'Muzyka: wł.':'Muzyka: wył.'}</button><button class="btn" data-a="sfx">${AU.sfxOn?'Dźwięki: wł.':'Dźwięki: wył.'}</button><button class="btn" data-a="full">Pełny ekran</button><button class="btn" data-a="nes">${NESF?'Filtr NES: wł.':'Filtr NES: wył.'}</button><button class="btn" data-a="quit">Porzuć wyprawę</button></div></div>`)}
function endNight(){
 const w=G.wave;
 if(w===12){gameOver(false,'Świt nastał, zanim uciekłeś z Sercem.');return}
 const inH=P.inHide,chips=G.carried;let cashed=0,lost=0;
 if(inH){let m=G.mult;if(hasT('heart'))m+=Math.floor(chips/100);cashed=chips*m;G.bank+=cashed;N.st.banked+=cashed}else{lost=chips*0.4;G.bank+=chips-lost}
 G.carried=0;
 const ghost=N.st.spotted===0?Math.round((8+w*4)*(G.f.ghostMul||1)):0;if(ghost)G.tot.ghosts++;
 const fence=Math.round(Math.max(0,st('fence'))*(1+w*0.06));
 const piggy=ic('piggy')?Math.min(30*ic('piggy'),Math.round(G.bank*0.08*ic('piggy'))):0;
 const o=N.obj;let done=false;if(o){done=o.o.end?N.st.spotted===0:o.o.v()>=o.n}
 const objGold=done?12+w*5:0;if(done)G.crates.push(rollItem(1));
 const curseGold=N.curse?15+w*6:0;if(N.curse)G.crates.push(rollItem(2));
 G.bank+=ghost+fence+piggy+objGold+curseGold;
 G.sum={w,inH,chips,mult:G.mult,cashed,lost,ghost,fence,piggy,objGold,done,objT:o?o.o.t(o.n):'',curse:N.curse,curseGold,...N.st};
 mode='between';saveBest(false);musPlay('shop');showSummary();
}
function gameOver(win,why){
 if(mode==='over')return;mode='over';TR=null;saveBest(win);const b=loadBest();
 if(win){G.bank+=G.carried*G.mult;G.carried=0}
 musPlay(win?'win':'over');
 const rank=win?(G.tot.spotted<=3?'Legenda Cienia':G.tot.spotted<=12?'Mistrz Złodziei':'Głośny, ale skuteczny'):'';
 show(`<div class="pn nar"><p class="kick">${win?'Zwycięstwo':'Koniec wyprawy'}</p><h2>${win?'Serce Świtu jest twoje':'Złapany'}</h2><div class="hd" style="margin:6px 0 12px">${IMG(sprURL(heroSprites(G.ci,G.ch.c)[win?'d':'u'][0],3),72,102)}<p class="sub" style="margin:0">${win?`Ranga: <b class="gold">${rank}</b>. Arena Wróżki straciła swój największy skarb, a nikt nie wie, kto go zabrał.`:why+` Dotarłeś do nocy ${G.wave}.`}</p></div>
 <table><tr><td>Postać</td><td>${G.ch.n} · ${G.ch.t}</td></tr><tr><td>Złoto ukradzione łącznie</td><td>${Math.round(G.tot.gold)} zł</td></tr><tr><td>Najlepsze wniesienie łupu</td><td>${G.tot.best||0} zł</td></tr><tr><td>Kradzieże z kieszeni</td><td>${G.tot.picks}</td></tr><tr><td>Ogłuszeni strażnicy</td><td>${G.tot.kos}</td></tr><tr><td>Razy wykryty</td><td>${G.tot.spotted}</td></tr><tr><td>Noce jak duch</td><td>${G.tot.ghosts}</td></tr><tr><td>Rekord: najdalsza noc</td><td>${b.wave||G.wave}</td></tr></table>
 <div class="row"><button class="btn pri" data-a="again">Zagraj ponownie</button><button class="btn" data-a="menu">Menu główne</button></div></div>`);
}
function nextStep(){if(G.pendingLv>0)showLevel();else if(G.crates.length)showCrate();else showShop()}
function howHtml(short){return `<div class="how"><div><h3>Sterowanie</h3><ul><li><kbd>WASD</kbd> / strzałki — ruch</li><li><kbd>Shift</kbd> (trzymaj) lub <kbd>C</kbd> — skradanie</li><li><kbd>Spacja</kbd> — skok</li><li><kbd>E</kbd> — cios (od tyłu: 2 obrażenia i ogłuszenie, z przodu: 1 i alarm)</li><li><kbd>P</kbd>/<kbd>Esc</kbd> pauza · <kbd>F</kbd> pełny ekran · <kbd>M</kbd> cisza · <kbd>N</kbd> filtr NES</li><li>Pad: lewa gałka, <kbd>A</kbd> skok, <kbd>X</kbd> cios, <kbd>B</kbd>/spust skradanie, <kbd>Start</kbd> pauza</li></ul>${short?'':`<h3>Łańcuch łupów</h3><ul><li>Łupy w worku to żetony. Każda kradzież z kieszeni, klejnot, skrzynia i ogłuszenie podbija <b class="red">mnożnik</b>.</li><li>W kryjówce worek zamienia się w złoto: żetony × mnożnik. Wykrycie zrywa łańcuch.</li><li>Wnosić od razu, czy zaryzykować większy mnożnik? To twoja decyzja.</li></ul>`}</div><div><h3>Zasady złodzieja</h3><ul><li>Nie masz broni. Gadżety działają same: odwracają uwagę, gaszą światło, usypiają.</li><li>Klejnot na dole pokazuje, jak dobrze cię widać. Światło zdradza, mrok i krzaki chronią.</li><li>Bieg hałasuje (kręgi). Żwir jest głośny, mech i dywany tłumią kroki.</li><li>Zajdź strażnika ze złotą sakiewką od tyłu. Postój przy skrzyni, by otworzyć zamek.</li><li>Złapany gubisz 30% worka. Świt poza kryjówką zabiera 40%.</li><li>Strażnicy mają życie (serduszka nad głową). Pokonany śpi do rana i gubi sakiewkę — ale znalezione ciało podnosi alarm.</li><li>Co trzecia noc ciąży klątwa — za przetrwanie dostaniesz nagrodę.</li></ul></div></div>`}
function showTitle(){
 const b=loadBest();
 show(`<div class="pn ttl"><p class="kick">Skradankowy roguelite · 12 nocy · jeden świt</p><h1>Cień<br>Wróżki</h1><p class="lead">Na Arenie Wróżki nikt tym razem nie walczy. Ty kradniesz. Przemykaj w mroku, okradaj strażników, gaś pochodnie, buduj łańcuch łupów i wracaj do kryjówki przed świtem.</p>
 <div class="row" style="margin-top:20px"><button class="btn pri" data-a="chars">Nowa wyprawa</button><button class="btn" data-a="how">Jak grać</button><button class="btn" data-a="music">${AU.musicOn?'Muzyka: wł.':'Muzyka: wył.'}</button><button class="btn" data-a="full">Pełny ekran</button></div>
 ${b.wave?`<p class="best">Rekord: noc ${b.wave} · ${b.gold||0} zł · najlepsze wniesienie ${b.cash||0} zł · zwycięstwa: ${b.wins||0}</p>`:''}</div>`,'clear');
}
function showHow(){show(`<div class="pn"><h2>Jak grać</h2><p class="sub">Odwrócona arena: strażnicy polują, ty unikasz walki i kradniesz. Między nocami rozwijasz złodzieja jak w roguelite'ach z falami.</p>${howHtml(false)}<div class="row" style="margin-top:16px"><button class="btn pri" data-a="chars">Wybierz złodzieja</button><button class="btn" data-a="menu">Wróć</button></div></div>`)}
function showChars(){
 show(`<div class="pn"><h2>Wybierz złodzieja</h2><p class="sub">Każdy łamie inną zasadę gry.</p><div class="grid">${CHARS.map((c,i)=>`<div class="card pickable" data-a="pick" data-v="${i}" tabindex="0" role="button"><div class="hd">${IMG(sprURL(heroSprites(i,c.c).d[0],3),72,102,'av')}<div><div class="ti" style="color:${c.c}">${c.n}</div><div class="tg">${c.t}</div></div></div><p class="grow">${c.d}</p>${modsHtml(c.m)}<div class="tg">Start: ${c.start.length?c.start.map(s2=>GD[s2].n).join(', '):'bez gadżetów'}</div></div>`).join('')}</div><div class="row" style="margin-top:16px"><button class="btn" data-a="menu">Wróć</button></div></div>`);
}
function showSummary(){
 const s2=G.sum,line=s2.spotted===0?'Jak duch. Nikt nawet nie wie, że tu byłeś.':s2.spotted<=2?'Kilka podniesionych głosów, ale łup jest twój.':'Hałaśliwa noc. Straż długo będzie o tobie gadać.';
 const rows=[['Łupy zebrane tej nocy',Math.round(s2.gold)+' zł'],['Wniesione do sejfu (z mnożnikiem)',Math.round(s2.banked)+' zł'],[s2.inH?`Świt w kryjówce: worek ${Math.round(s2.chips)} × ${fmt2(s2.mult)}`:'Świt zastał cię poza kryjówką',s2.inH?'+'+Math.round(s2.cashed)+' zł':'−'+Math.round(s2.lost)+' zł'],['Najwyższy mnożnik nocy','×'+fmt2(s2.bestMult||1)],['Premia Ducha (noc bez alarmu)',s2.ghost?'+'+s2.ghost+' zł':'—']];
 if(s2.fence)rows.push(['Paser',`+${s2.fence} zł`]);if(s2.piggy)rows.push(['Świnka skarbonka',`+${s2.piggy} zł`]);
 if(s2.curse)rows.push([`Przetrwana klątwa: ${CU[s2.curse].n}`,`+${s2.curseGold} zł i skrzynia`]);
 if(s2.objT)rows.push(['Kontrakt: '+s2.objT,s2.done?`+${s2.objGold} zł i skrzynia`:'niewykonany']);
 rows.push(['Kradzieże · ogłuszenia · wykrycia',`${s2.picks} · ${s2.kos} · ${s2.spotted}`]);
 show(`<div class="pn nar"><p class="kick">Noc ${s2.w} z 12 za tobą</p><h2>Raport o świcie</h2><p class="sub">${line}</p><table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><div class="topbar"><div><div class="tg">Sejf</div><div class="bank">${Math.floor(G.bank)} zł</div></div><button class="btn pri" data-a="next">Dalej</button></div></div>`);
}
function genLv(){const L=[...LVS].sort(()=>R()-.5).slice(0,4);return L.map(([k,vals])=>{const r=R(),lv=G.lvl;const t=r<0.02+lv*0.004?3:r<0.08+lv*0.012?2:r<0.28+lv*0.02?1:0;return{k,v:vals[t],t}})}
function showLevel(){
 if(!G.lvOpts)G.lvOpts=genLv();const cost=Math.ceil(G.wave/2)+1;
 show(`<div class="pn"><div class="topbar"><div><p class="kick">Awans — zostało ${G.pendingLv}</p><h2>Wybierz ulepszenie</h2></div><div class="bank">${Math.floor(G.bank)} zł</div></div><div class="grid" style="margin-top:12px">${G.lvOpts.map((o,i)=>`<div class="card pickable r${o.t}" data-a="lv" data-v="${i}" tabindex="0" role="button"><div class="tg" style="color:${RARC[o.t]}">${RARN[o.t]}</div><div class="ti">${SN[o.k]}</div>${modsHtml({[o.k]:o.v})}<p>${SD[o.k]}</p><div class="tg">Teraz: ${o.k==='maxHp'?maxHp():fmt(st(o.k))+(PCT[o.k]?'%':'')}</div></div>`).join('')}</div><div class="row" style="margin-top:14px"><button class="btn" data-a="lvroll" ${G.bank>=cost?'':'disabled'}>Losuj ponownie (${cost} zł)</button></div></div>`);
}
function rollRarity(bonus){const w=G.wave+(bonus||0)*2,l=st('luck');const pL=clamp((w-5)*0.022+l*0.001,0,0.14),pR=clamp((w-2)*0.045+l*0.002,0,0.35),pU=clamp(0.22+w*0.035+l*0.003,0,0.6);const r=R();return r<pL?3:r<pL+pR?2:r<pL+pR+pU?1:0}
function rollItem(bonus){let r=rollRarity(bonus);let pool=[];while(!pool.length&&r>=0){pool=ITEMS.filter(i=>i.r===r&&!(i.max&&ic(i.id)>=i.max));r--}return pick(pool.length?pool:ITEMS.filter(i=>i.r===0))}
const priceMul=()=>(1+(G.wave-1)*0.13)*1.35;
const itemPrice=it=>Math.round(it.p*priceMul());
const gadPrice=(id,t)=>Math.round(GD[id].price*[1,1.9,3.6,6.8][t]*priceMul());
const talPrice=t=>Math.round(t.p*priceMul());
const conPrice=id=>Math.round((7+2*lvC(id))*priceMul()*(hasT('sharp')?0.7:1));
function rollTier(){const w=G.wave;if(w>=8&&R()<(w-7)*0.05)return 3;if(w>=5&&R()<(w-4)*0.07)return 2;if(w>=2&&R()<(w-1)*0.1)return 1;return 0}
function rollOffer(){if(!G.f.noGadgets&&R()<0.38){const id=pick(Object.keys(GD)),t=rollTier();return{k:'g',id,t,price:gadPrice(id,t)}}const it=rollItem(0);return{k:'i',id:it.id,price:itemPrice(it)}}
function rollCards(){const pool=TAL.filter(t=>!G.tal.includes(t.id));const wr=pool.filter(t=>t.r<=(G.wave>=6?2:1)||R()<0.2);const tl=pick(wr.length?wr:pool);const c=pick(CONST);G.cards=[tl?{k:'t',id:tl.id,price:talPrice(tl)}:null,{k:'c',id:c.id,price:conPrice(c.id)}]}
function rollShop(){const o=[];for(let i=0;i<4;i++){if(G.lock[i]&&G.offers&&G.offers[i]&&!G.offers[i].sold)o.push(G.offers[i]);else{G.lock[i]=0;o.push(rollOffer())}}G.offers=o;rollCards()}
function gadFit(id,t){if(G.f.noGadgets)return false;if(G.gadgets.length<6)return 'add';if(t<3&&G.gadgets.some(g=>g.id===id&&g.t===t))return 'merge';return false}
function addItem(it){G.items[it.id]=(G.items[it.id]||0)+1;for(const k in it.m){G.stats[k]+=it.m[k];if(k==='maxHp')G.hp=Math.max(1,G.hp+it.m[k])}}
function showCrate(){const it=G.crates[0],sell=Math.round(itemPrice(it)*0.5);
 show(`<div class="pn nar"><p class="kick">Skrzynia ${G.crates.length>1?`(zostało ${G.crates.length})`:''}</p><h2>Łup ze skrzyni</h2><div class="card r${it.r} glowc" style="margin:12px 0 16px"><div class="hd">${iIco(it)}<div><div class="ti">${it.n}</div><div class="tg" style="color:${RARC[it.r]}">${RARN[it.r]} przedmiot</div></div></div>${Object.keys(it.m).length?modsHtml(it.m):''}${it.sp?`<p class="sp">${it.sp}</p>`:''}</div><div class="row"><button class="btn pri" data-a="ctake">Zabierz</button><button class="btn gold" data-a="csell">Sprzedaj paserowi (+${sell} zł)</button></div></div>`)}
function offerHtml(o,i){
 if(o.sold)return `<div class="card sold"><div class="tg">Kupione</div></div>`;
 const lk=G.lock[i]?'<span class="lockd">Zablokowane</span>':'';
 const btns=(can)=>`<div class="row"><button class="btn pri price" data-a="buy" data-v="${i}" ${G.bank>=o.price&&can?'':'disabled'}>Kup · ${o.price} zł</button><button class="btn sm ${G.lock[i]?'on':''}" data-a="lock" data-v="${i}">${G.lock[i]?'Odblokuj':'Zablokuj'}</button></div>`;
 if(o.k==='g'){const d=GD[o.id],fit=gadFit(o.id,o.t);return `<div class="card r${o.t}">${lk}<div class="hd">${gIco(o.id,o.t)}<div><div class="ti">${d.n} <span style="color:${TIERC[o.t]}">${TIERN[o.t]}</span></div><div class="tg">Gadżet · ${CLS[d.cls]}</div></div></div><p class="grow">${d.d(o.t)}</p><div class="tg">${d.passive?'Działa stale':`Odnowienie ${fmt(d.cd[o.t]*cdMul())} s`}${fit==='merge'?' · połączy się z twoim':''}</div>${!fit?'<div class="warn">Brak wolnego miejsca na gadżet</div>':''}${btns(fit)}</div>`}
 const it=IT[o.id];return `<div class="card r${it.r}">${lk}<div class="hd">${iIco(it)}<div><div class="ti">${it.n}</div><div class="tg" style="color:${RARC[it.r]}">${RARN[it.r]}${ic(it.id)?` · masz ×${ic(it.id)}`:''}</div></div></div><div class="grow">${Object.keys(it.m).length?modsHtml(it.m):''}${it.sp?`<p class="sp">${it.sp}</p>`:''}</div>${btns(true)}</div>`;
}
function cardHtml(c,i){
 if(!c)return '';if(c.sold)return `<div class="tcard sold"><div class="tg">Kupione</div></div>`;
 if(c.k==='t'){const t=TL[c.id],full=G.tal.length>=5;return `<div class="tcard r${t.r}"><div class="tc-top">Talizman</div>${IMG(icoURL(t.ic[0],t.ic[1],4),48,48)}<div class="ti">${t.n}</div><p>${t.d}</p>${full?'<div class="warn">Masz już 5 talizmanów</div>':''}<button class="btn pri sm price" data-a="tbuy" data-v="${i}" ${G.bank>=c.price&&!full?'':'disabled'}>Kup · ${c.price} zł</button></div>`}
 const k=CN[c.id],l=lvC(c.id);return `<div class="tcard cons"><div class="tc-top">Konstelacja</div>${IMG(icoURL(k.ic[0],k.ic[1],4),48,48)}<div class="ti">${k.n}</div><p>${k.what}: poziom ${l} → ${l+1}.<br>${k.d(l+1)}</p><button class="btn pri sm price" data-a="tbuy" data-v="${i}" ${G.bank>=c.price?'':'disabled'}>Kup · ${c.price} zł</button></div>`;
}
function showShop(){
 if(!G.shopOpen){G.shopOpen=true;rollShop();G.reroll=Math.ceil(G.wave*0.9)+1;G.freeRoll=hasT('sharp')}
 const nw=G.wave+1,nc=G.curses[nw],nth=THEMES[nw<=4?0:nw<=8?1:2].n;
 const slots=[];for(let i=0;i<6;i++){const g=G.gadgets[i];if(!g){slots.push(`<div class="slot empty">${G.f.noGadgets?'zablokowane':'pusto'}</div>`);continue}const d=GD[g.id],canM=g.t<3&&G.gadgets.some((o,j)=>j!==i&&o.id===g.id&&o.t===g.t);slots.push(`<div class="slot">${gIco(g.id,g.t)}<b style="color:${TIERC[g.t]}">${d.n} ${TIERN[g.t]}</b>${canM?`<button class="btn sm pri" data-a="merge" data-v="${i}">Połącz</button>`:''}<button class="btn sm" data-a="gsell" data-v="${i}">Sprzedaj ${Math.round(gadPrice(g.id,g.t)*0.35)}</button></div>`)}
 const sets=Object.keys(CLS).map(k=>{const n=G.setC[k]||0;return `<span class="chip">${CLS[k]} ${n}/2/4${n>=2?' · '+Object.entries(SETB[k][n>=4?1:0]).map(([s2,v])=>`+${v}${PCT[s2]?'%':''} ${SN[s2]}`).join(', '):''}</span>`}).join('');
 const items=Object.keys(G.items).map(id=>`<span class="chip" title="${IT[id].sp||''}">${IMG(icoURL(IT[id].ic[0],IT[id].ic[1],2),24,24)}${IT[id].n}${G.items[id]>1?' ×'+G.items[id]:''}</span>`).join('')||'<span class="tg">Jeszcze nic</span>';
 const tals=[0,1,2,3,4].map(i=>{const id=G.tal[i];if(!id)return `<div class="mini empty"></div>`;const t=TL[id];return `<div class="mini r${t.r}" title="${t.n}: ${t.d}">${IMG(icoURL(t.ic[0],t.ic[1],3),36,36)}<button class="btn sm" data-a="tsell" data-v="${i}">${Math.round(talPrice(t)*0.5)} zł</button></div>`}).join('');
 const cons=CONST.map(c=>`<div class="sr"><span>${c.what}</span><b>${lvC(c.id)?'poz. '+lvC(c.id):'—'}</b></div>`).join('');
 const rc=G.freeRoll?0:G.reroll;
 show(`<div class="pn wide"><div class="topbar"><div><p class="kick">Przed nocą ${nw} z 12 · ${nth}${nw===12?' · finał z Inkwizytorem':''}</p><h2>Paser z zaułka</h2>${nc?`<p class="curse">Zapowiedź: klątwa „${CU[nc].n}” — ${CU[nc].d} Przetrwasz ją — dostaniesz skrzynię.</p>`:''}</div><div style="text-align:right"><div class="tg">Sejf</div><div class="bank">${Math.floor(G.bank)} zł</div></div></div>
 <div class="shop"><div><div class="offers">${G.offers.map(offerHtml).join('')}</div>
 <div class="row" style="margin-top:12px"><button class="btn" data-a="reroll" ${G.bank>=rc?'':'disabled'}>Nowy towar (${rc?rc+' zł':'za darmo'})</button><button class="btn pri" data-a="go">Rozpocznij noc ${nw}</button></div>
 <div class="box" style="margin-top:12px"><h4>Stolik wróżbity</h4><div class="cards">${G.cards.map(cardHtml).join('')}</div></div>
 <div class="box" style="margin-top:12px"><h4>Gadżety (${G.gadgets.length}/6) — dwa takie same łączą się w wyższy poziom</h4><div class="slots">${slots.join('')}</div><div class="chips" style="margin-top:10px">${sets}</div></div></div>
 <div class="side"><div class="box"><h4>Talizmany (${G.tal.length}/5)</h4><div class="minis">${tals}</div></div>
 <div class="box"><h4>${G.ch.n} · poziom ${G.lvl}</h4>${Object.keys(SN).map(k=>{const v=k==='maxHp'?maxHp():st(k);return `<div class="sr" title="${SD[k]}"><span>${SN[k]}</span><b class="${k==='maxHp'?'':v>0?'pos':v<0?'neg':''}">${k==='maxHp'?v:fmt(v)+(PCT[k]?'%':'')}</b></div>`}).join('')}</div>
 <div class="box"><h4>Księga gwiazd</h4>${cons}</div><div class="box"><h4>Przedmioty</h4><div class="chips">${items}</div></div></div></div></div>`);
}
function ensureMusic(){auInit();if(!AU.songName){if(mode==='menu')musPlay('title');else if(mode==='between')musPlay('shop')}}
ov.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.card[data-a]')){e.preventDefault();e.target.click()}});
ov.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');ensureMusic();if(!b||b.disabled){if(b)SFX.deny();return}const a=b.dataset.a,v=+b.dataset.v;SFX.menu();
 if(a==='chars')showChars();
 else if(a==='how')showHow();
 else if(a==='menu'){setupDemo();musPlay('title');showTitle()}
 else if(a==='music'){auToggleMusic();if(AU.musicOn&&!AU.songName)musPlay(mode==='menu'?'title':'shop');mode==='pause'?showPause():showTitle()}
 else if(a==='sfx'){auToggleSfx();showPause()}
 else if(a==='full')toggleFull();
 else if(a==='nes'){NESF=!NESF;try{localStorage.setItem('cw2-nes',NESF?'1':'0')}catch(e){}showPause()}
 else if(a==='pick')startRun(v);
 else if(a==='resume')togglePause();
 else if(a==='quit'){gameOver(false,'Porzuciłeś wyprawę.')}
 else if(a==='again')showChars();
 else if(a==='next')nextStep();
 else if(a==='lv'){const o=G.lvOpts[v];G.stats[o.k]+=o.v;if(o.k==='maxHp')G.hp+=o.v;G.pendingLv--;G.lvOpts=null;SFX.buy();nextStep()}
 else if(a==='lvroll'){const c=Math.ceil(G.wave/2)+1;if(G.bank>=c){G.bank-=c;G.lvOpts=genLv();SFX.card();showLevel()}}
 else if(a==='ctake'){addItem(G.crates.shift());SFX.buy();nextStep()}
 else if(a==='csell'){const it=G.crates.shift();G.bank+=Math.round(itemPrice(it)*0.5);SFX.cash(3);nextStep()}
 else if(a==='buy'){const o=G.offers[v];if(!o||o.sold||G.bank<o.price)return;
  if(o.k==='g'){const fit=gadFit(o.id,o.t);if(!fit)return;if(fit==='merge'){const j=G.gadgets.findIndex(g=>g.id===o.id&&g.t===o.t);G.gadgets[j].t++;SFX.lvl()}else G.gadgets.push({id:o.id,t:o.t,cd:1})}
  else addItem(IT[o.id]);
  G.bank-=o.price;o.sold=true;G.lock[v]=0;recalcSet();SFX.buy();showShop()}
 else if(a==='tbuy'){const c=G.cards[v];if(!c||c.sold||G.bank<c.price)return;if(c.k==='t'){if(G.tal.length>=5)return;G.tal.push(c.id)}else G.cl[c.id]=lvC(c.id)+1;G.bank-=c.price;c.sold=true;SFX.card();SFX.buy();showShop()}
 else if(a==='tsell'){const id=G.tal[v];G.bank+=Math.round(talPrice(TL[id])*0.5);G.tal.splice(v,1);SFX.card();showShop()}
 else if(a==='lock'){G.lock[v]=G.lock[v]?0:1;showShop()}
 else if(a==='reroll'){const rc=G.freeRoll?0:G.reroll;if(G.bank>=rc){if(G.freeRoll)G.freeRoll=false;else{G.bank-=rc;G.reroll+=Math.ceil(G.wave/2)+1}rollShop();SFX.card();showShop()}}
 else if(a==='merge'){const g=G.gadgets[v],j=G.gadgets.findIndex((o,k)=>k!==v&&o.id===g.id&&o.t===g.t);if(j>=0){g.t++;G.gadgets.splice(j,1);recalcSet();SFX.lvl();showShop()}}
 else if(a==='gsell'){const g=G.gadgets[v];G.bank+=Math.round(gadPrice(g.id,g.t)*0.35);G.gadgets.splice(v,1);recalcSet();showShop()}
 else if(a==='go'){G.shopOpen=false;G.wave++;startNight()}
});
addEventListener('pointerdown',()=>{ensureMusic()},{once:false});
window.__cw={AU,SFX,musPlay,hit:()=>tryHit(),icon:()=>{const set=heroSprites(0,CHARS[0].c),sp=set.d[0],c=mkC(256,256),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#202048';x.fillRect(0,0,256,256);x.fillStyle='#000';x.fillRect(0,0,256,10);x.fillRect(0,246,256,10);x.fillRect(0,0,10,256);x.fillRect(246,0,10,256);x.fillStyle='#f8d878';x.fillRect(10,10,236,4);x.fillRect(10,10,4,236);x.fillStyle='#00a800';x.fillRect(14,190,232,56);x.fillStyle='#007800';for(let i=14;i<246;i+=12)x.fillRect(i,190,6,6);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(80,214,96,16);const k=12;x.drawImage(sp,128-sp.width*k/2,226-sp.height*k,sp.width*k,sp.height*k);return c.toDataURL()},get G(){return G},get N(){return N},get P(){return P},get mode(){return mode},startRun,endNight,update,showShop,gameOver,setMode:m=>{mode=m},get TR(){return TR},skipTR:()=>{if(TR){const cb=TR.cb;TR=null;cb&&cb()}}};
// start
resize();initGfx();
(document.fonts&&document.fonts.load?document.fonts.load('8px Pyl'):Promise.resolve()).catch(()=>{}).then(()=>{setupDemo();showTitle();requestAnimationFrame(frame)});
