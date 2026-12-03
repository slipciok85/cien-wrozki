// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= The Hollow Hand: guild rank, thief mastery, lifetime contracts, hideout wings and challenge heists
const RANKS=[['Cutpurse','Kieszonkowiec'],['Footpad','Rzezimieszek'],['Burglar','Włamywacz'],['Roof-walker','Dachowiec'],['Shadow','Cień'],['Master thief','Mistrz złodziejski'],['Guild lieutenant','Porucznik gildii'],['Nightlord','Władca nocy'],['Legend of the Sumpways','Legenda kanałów'],['The Hand with No Face','Dłoń bez twarzy']];
const RANKMAX=40,rankNeed=r=>150+r*60;
function rankOf(xp){xp=xp|0;let r=0;while(r<RANKMAX&&xp>=rankNeed(r)){xp-=rankNeed(r);r++}return{r,xp,need:rankNeed(r)}}
const rankName=r=>LL(RANKS[Math.min(9,r>>2)])+' '+['I','II','III','IV'][r&3];
const gRank=()=>rankOf(META.gxp).r;
const mastNeed=l=>120+l*90;
function mastOf(ci){let xp=((META.mast||{})[ci])|0,l=0;while(l<10&&xp>=mastNeed(l)){xp-=mastNeed(l);l++}return{l,xp,need:mastNeed(l)}}
// ---------- more rooms for the hideout; some need rank before the Fence will sell them
Object.assign(HIDE.bunks,{max:5});Object.assign(HIDE.stash,{max:5});Object.assign(HIDE.fence,{max:5});
Object.assign(HIDE,{
 soles:{n:['Soft soles','Miękkie podeszwy'],d:['+3 silence per level.','+3 ciszy na poziom.'],max:5,st:['silence',3]},
 vat:{n:["Dyer's vat","Kadź farbiarza"],d:['+2 stealth per level.','+2 skradania na poziom.'],max:5,st:['stealth',2]},
 ropes:{n:['Rope course','Tor linowy'],d:['+2 speed per level.','+2 szybkości na poziom.'],max:5,st:['speed',2],rk:2},
 picks:{n:['Fine picks','Dobre wytrychy'],d:['+4 finesse per level.','+4 finezji na poziom.'],max:5,st:['finesse',4],rk:3},
 ledger:{n:['Crooked ledger','Lewa księga'],d:['+3 greed per level.','+3 chciwości na poziom.'],max:5,st:['greed',3],rk:5},
 shrine:{n:['Lucky-coin shrine','Kapliczka szczęśliwej monety'],d:['+4 luck per level.','+4 szczęścia na poziom.'],max:5,st:['luck',4],rk:7},
 jerkin:{n:['Padded jerkin','Przeszywanica'],d:['+1 armour per level.','+1 pancerza na poziom.'],max:3,st:['armor',1],rk:10},
 trophy:{n:['Trophy wall','Ściana trofeów'],d:['+6% guild experience per level.','+6% doświadczenia gildii na poziom.'],max:5,rk:4},
 counting:{n:['Counting table','Stół rachmistrza'],d:['+10% marks from every run per level.','+10% znaków z każdego runu na poziom.'],max:5,rk:6},
 cellar:{n:['Smuggler cellar','Piwnica przemytnika'],d:['+2 dodge per level.','+2 uniku na poziom.'],max:5,st:['dodge',2],rk:13},
 clock:{n:['Stolen tower clock','Skradziony zegar z wieży'],d:['Every night lasts 4 seconds longer per level.','Każda noc trwa o 4 sekundy dłużej na poziom.'],max:5,rk:16}});
{const _ah=applyHideout;applyHideout=function(){_ah();for(const k in HIDE){const h=HIDE[k];if(h.st)G.stats[h.st[0]]=(G.stats[h.st[0]]||0)+h.st[1]*hideLv(k)}}}
// ---------- part of the Fence's stock only appears once the guild trusts you
{let n=0;ITEMS.forEach((it,i)=>{if(it.r>=1&&i%3===1)it.rk=Math.min(30,2+Math.round(n++*1.6))})}
const itemOK=i=>!i.rk||(G&&G.daily)||(G&&(G.rk|0)>=i.rk);
// ---------- challenge heists: the whole campaign under a vow
const CHAL={
 clean:{t:1,n:['Clean hands','Czyste ręce'],d:['Knock out nobody. One knockout ends the run.','Nikogo nie ogłuszaj. Jedno ogłuszenie kończy run.'],m:{noKO:1}},
 moon:{t:1,n:['Twelve full moons','Dwanaście pełni'],d:['Every night is a full moon and guards notice you 15% faster.','Każda noc to pełnia, a strażnicy zauważają cię 15% szybciej.'],m:{curse:'full',sus:1.15}},
 watch:{t:1,n:['Double watch','Podwójna warta'],d:['Two more guards and one more hound every night.','Co noc dwóch strażników i jeden pies więcej.'],m:{guards:2,dogs:1}},
 vow:{t:1,n:['Vow of thrift','Ślub oszczędności'],d:['Everything at the Fence costs two and a half times as much.','Wszystko u Pasera kosztuje dwa i pół raza więcej.'],m:{price:2.5}},
 rush:{t:1,n:['Short candles','Krótkie świece'],d:['Every night is 40% shorter.','Każda noc jest o 40% krótsza.'],m:{time:0.6}},
 glass:{t:1,n:['Glass thief','Szklany złodziej'],d:['Your health never exceeds 3.','Twoje zdrowie nigdy nie przekracza 3.'],m:{hp:3}},
 ghost:{t:2,n:['Ghost of Ashvale','Duch Ashvale'],d:['Never be spotted. The first alarm ends the run.','Nie daj się zauważyć. Pierwszy alarm kończy run.'],m:{ghost:1}},
 kennel:{t:2,n:['The kennels are open','Psiarnia otwarta'],d:['Three more hounds and one more guard every night, and half the watch are dogs.','Co noc trzy psy i jeden strażnik więcej, a połowa warty to psy.'],m:{dogs:3,guards:1,curse:'dogs'}},
 breath:{t:2,n:['One breath','Jeden oddech'],d:['One point of health, and nights are 15% shorter.','Jeden punkt zdrowia, a noce krótsze o 15%.'],m:{hp:1,time:0.85}},
 iron:{t:2,n:['Every stake at once','Wszystkie stawki naraz'],d:['The Black stake with all eight penalties, plus one more guard.','Czarna stawka ze wszystkimi ośmioma karami i jeszcze jeden strażnik.'],m:{stake:8,guards:1}},
 pauper:{t:2,n:['Empty pockets','Puste kieszenie'],d:['You cannot afford anything at the Fence: prices are fifty times higher. Only what you find is yours.','Na nic u Pasera cię nie stać: ceny są pięćdziesiąt razy wyższe. Masz tylko to, co znajdziesz.'],m:{price:50}},
 dawn:{t:3,n:['Dawnbreaker','Łamacz Świtu'],d:['The Black stake, two more guards, two more hounds, health capped at 3, nights 20% shorter and guards 20% sharper.','Czarna stawka, dwóch strażników i dwa psy więcej, zdrowie najwyżej 3, noce krótsze o 20% i strażnicy czujniejsi o 20%.'],m:{stake:8,guards:2,dogs:2,hp:3,time:0.8,sus:1.2}}};
const CHT=[null,{n:['Hard','Trudne'],c:'#f8b800',mk:25,xp:300},{n:['Very hard','Bardzo trudne'],c:'#f85838',mk:60,xp:700},{n:['Nightmare','Koszmar'],c:'#d858f8',mk:150,xp:1500}];
let PENDCHAL=null;
const chm=k=>(G&&G.chal&&CHAL[G.chal]&&CHAL[G.chal].m[k])||0;
const chCap=v=>chm('hp')?Math.min(v,chm('hp')):v;
const chalDone=t=>Object.keys(META.chal||{}).filter(k=>CHAL[k]&&CHAL[k].t===t).length;
const chalOpen=t=>t===1?((META.stats||{}).wins|0)>=1||gRank()>=3:t===2?chalDone(1)>=3:chalDone(2)>=3;
{const _sr=startRun;startRun=function(ci,o){if(PENDCHAL&&!(o&&(o.tut||o.daily))){o=Object.assign({},o,{chal:PENDCHAL,diff:'normal',noDogs:false});PENDCHAL=null}_sr(ci,o)};
 const _hs=heistStart;heistStart=function(){_hs();G.rk=gRank();G.ghostRun=0;if(!G.tut){const m=mastOf(G.ci).l;G.stats.greed+=m;G.stats.luck+=m;if(m>=5)G.stats.maxHp+=1;if(m>=10)G.stats.maxHp+=1}
  if(G.chal){const c=CHAL[G.chal].m;G.stake=c.stake|0;if(c.curse)for(let w=1;w<=12;w++)G.curses[w]=c.curse;if(c.stake>=8){G.curses[5]=G.curses[5]||'watch';G.curses[10]=G.curses[10]||'short'}}};
 const _mt=metaTick;metaTick=function(){_mt();if(!G||!N||mode!=='play')return;
  if(G.chal){if(N.time<3&&!N.chalB){N.chalB=1;banner(L2('Challenge','Wyzwanie')+': '+LL(CHAL[G.chal].n),CHT[CHAL[G.chal].t].c,3)}
   if(chm('noKO')&&N.st.kos>0)gameOver(false,L2('You broke the vow: somebody got hurt.','Złamałeś ślub: komuś stała się krzywda.'));else if(chm('ghost')&&N.st.spotted>0)gameOver(false,L2('You were seen. A ghost is never seen.','Zobaczyli cię. Ducha nikt nie widzi.'))}}}
// ---------- lifetime contracts of the guild
const GCON=[
 {id:'gold',n:['Gold stolen','Skradzione złoto'],v:S=>S.gold|0,t:[2000,10000,40000,120000,400000]},
 {id:'nights',n:['Nights survived','Przeżyte noce'],v:S=>S.nights|0,t:[12,60,200,500,1200]},
 {id:'wins',n:['Hearts of Dawn stolen','Skradzione Serca Świtu'],v:S=>S.wins|0,t:[1,5,15,40,100]},
 {id:'ghosts',n:['Nights unseen','Noce bez wykrycia'],v:S=>S.ghosts|0,t:[5,25,80,200,500]},
 {id:'picks',n:['Pockets picked','Okradzione kieszenie'],v:S=>S.picks|0,t:[20,100,300,800,2000]},
 {id:'kos',n:['Guards put to sleep','Uśpieni strażnicy'],v:S=>S.kos|0,t:[20,100,300,800,2000]},
 {id:'thieves',n:['Thieves who have won','Złodzieje ze zwycięstwem'],v:S=>Object.keys(S.winChars||{}).length,t:[1,2,3,4,6]},
 {id:'endings',n:['Endings seen','Poznane zakończenia'],v:S=>Object.keys(S.endings||{}).length,t:[1,2,3,4,5]},
 {id:'stake',n:['Highest stake won','Najwyższa wygrana stawka'],v:S=>S.stakeBest|0,t:[1,2,4,6,8]},
 {id:'dist',n:['Districts robbed','Okradzione dzielnice'],v:S=>Object.keys(S.dist||{}).length,t:[2,4,6,8,9]},
 {id:'chal',n:['Challenges beaten','Pokonane wyzwania'],v:()=>Object.keys(META.chal||{}).length,t:[1,3,6,9,12]},
 {id:'endless',n:['Deepest endless night','Najdalsza noc bez końca'],v:S=>S.endlessBest|0,t:[14,17,20,25,30]},
 {id:'daily',n:['Daily heists finished','Ukończone skoki dnia'],v:S=>S.dailies|0,t:[1,5,15,40,100]},
 {id:'puz',n:['Riddles solved','Rozwiązane zagadki'],v:S=>S.puz|0,t:[3,15,50,120,300]},
 {id:'bones',n:['Monsters outwitted','Przechytrzone potwory'],v:S=>S.bones|0,t:[5,30,100,250,600]},
 {id:'mast',n:['Mastery levels','Poziomy mistrzostwa'],v:()=>CHARS.reduce((a,c,i)=>a+mastOf(i).l,0),t:[5,15,30,45,60]}];
const CONMK=[3,6,10,16,25],CONXP=[40,80,150,250,400];
function conClaim(){const S=META.stats=META.stats||{},C=META.con=META.con||{},out=[];for(const c of GCON){let t=C[c.id]|0;while(t<5&&c.v(S)>=c.t[t]){META.marks=(META.marks||0)+CONMK[t];META.gxp=(META.gxp|0)+CONXP[t];out.push(`${LL(c.n)} ${['I','II','III','IV','V'][t]}: +${CONMK[t]} ${L2('marks','znaków')}`);t++}C[c.id]=t}return out}
// ---------- a night nobody saw you is worth more each time in a row
function guildNight(){if(!G||G.tut||G.sum.gn)return;G.sum.gn=1;const S=META.stats=META.stats||{};S.nights=(S.nights|0)+1;if(N&&N.district){S.dist=S.dist||{};S.dist[N.district]=(S.dist[N.district]|0)+1}else{S.dist=S.dist||{};S.dist.gardens=(S.dist.gardens|0)+1}
 if(G.sum.spotted===0){G.ghostRun=(G.ghostRun|0)+1;S.ghosts=(S.ghosts|0)+1;const k=Math.min(6,G.ghostRun),gold=Math.round((10+G.wave*5)*k*0.5);G.bank+=gold;META.marks=(META.marks||0)+1+(k>=3?1:0);G.sum.gst={k:G.ghostRun,gold,mk:1+(k>=3?1:0)}}else G.ghostRun=0;LS.set('hf-meta',META)}
function guildNightRows(){const g=G.sum.gst;return g?[[L2(`Unseen ${g.k} night${g.k>1?'s':''} in a row`,`Bez wykrycia ${g.k}. noc z rzędu`),`+${g.gold}g · +${g.mk} ${L2('mark','znak')}${g.mk>1?L2('s','i'):''}`]]:[]}
// ---------- what a run is worth to the guild
function guildOver(win){if(!G||G.tut)return '';if(G.gDone)return G.gHtml||'';G.gDone=1;const S=META.stats=META.stats||{},r0=gRank(),m0=mastOf(G.ci).l,lines=[];
 let xp=G.wave*12+Math.round((G.tot.gold||0)/25)+(win?150:0)+(G.stake|0)*25*(win?2:1)+(G.tot.ghosts|0)*8;
 if(win){S.winChars=S.winChars||{};S.winChars[G.ci]=1;S.stakeBest=Math.max(S.stakeBest|0,G.stake|0)}if(G.daily)S.dailies=(S.dailies|0)+1;
 if(win&&G.chal){const c=CHAL[G.chal],T=CHT[c.t];META.chal=META.chal||{};if(!META.chal[G.chal]){META.chal[G.chal]=Date.now();META.marks=(META.marks||0)+T.mk;xp+=T.xp;lines.push(`<b style="color:${T.c}">${L2('Challenge beaten','Wyzwanie pokonane')}: ${LL(c.n)}</b> · +${T.mk} ${L2('marks','znaków')}`);achv('chal1');if(c.t>=2)achv('chal2');if(c.t>=3)achv('chal3')}else xp+=Math.round(T.xp*0.25)}
 xp=Math.round(xp*(1+0.06*hideLv('trophy')));const bonusMk=Math.round((G.gMarks|0)*0.1*hideLv('counting'));if(bonusMk){META.marks=(META.marks||0)+bonusMk;lines.push(`${LL(HIDE.counting.n)}: +${bonusMk} ${L2('marks','znaków')}`)}
 META.gxp=(META.gxp|0)+xp;META.mast=META.mast||{};META.mast[G.ci]=(META.mast[G.ci]|0)+xp;lines.push(...conClaim());
 const R1=rankOf(META.gxp),m1=mastOf(G.ci).l;
 if(R1.r>r0){const mk=(R1.r-r0)*3;META.marks=(META.marks||0)+mk;lines.unshift(`<b class="gold">${L2('Guild rank up','Awans w gildii')}: ${rankName(R1.r)}</b> · +${mk} ${L2('marks','znaków')}`);const un=ITEMS.filter(i=>i.rk>r0&&i.rk<=R1.r).map(i=>tr(i.n)).concat(Object.keys(HIDE).filter(k=>HIDE[k].rk>r0&&HIDE[k].rk<=R1.r).map(k=>LL(HIDE[k].n)));if(un.length)lines.push(L2('Unlocked','Odblokowano')+': '+un.join(', '));if(R1.r>=10)achv('rank10');if(R1.r>=20)achv('rank20');if(R1.r>=40)achv('rank40')}
 if(m1>m0){lines.push(`<b style="color:${G.ch.c}">${G.ch.n}: ${L2('mastery','mistrzostwo')} ${m1}</b>`);if(m1>=10)achv('master')}
 LS.set('hf-meta',META);
 return G.gHtml=`<div class="box" style="margin:8px 0"><h4>${L2('The Hollow Hand','Pusta Dłoń')} · ${rankName(R1.r)}</h4><p class="tg">+${xp} ${L2('experience','doświadczenia')} · ${R1.r>=RANKMAX?L2('highest rank','najwyższa ranga'):`${R1.xp}/${R1.need}`}</p>${gbar(R1.r>=RANKMAX?1:R1.xp/R1.need,'#f8d878')}${lines.map(l=>`<p class="tg">${l}</p>`).join('')}</div>`}
const gbar=(f,c)=>`<div style="height:6px;background:#1c1830;border:1px solid #3c3458;margin:3px 0"><div style="height:100%;width:${Math.round(Math.max(0,Math.min(1,f))*100)}%;background:${c}"></div></div>`;
ACH.push({id:'chal1',n:'Under a Vow',d:'Beat a challenge heist.'},{id:'chal2',n:'Harder Than It Looks',d:'Beat a very hard challenge.'},{id:'chal3',n:'Dawnbreaker',d:'Beat the nightmare challenge.'},{id:'rank10',n:'Trusted Hand',d:'Reach guild rank 10.'},{id:'rank20',n:'Voice in the Sumpways',d:'Reach guild rank 20.'},{id:'rank40',n:'No Face At All',d:'Reach the highest guild rank.'},{id:'master',n:'Master of One',d:'Reach mastery 10 with one thief.'},{id:'riddle',n:'Three Saints and a Sinner',d:'Solve a riddle of the old shrines.'},{id:'bones',n:'Rattled',d:'Knock a skeleton to pieces.'});
// ---------- screens
function showGuild(){const S=META.stats||{},C=META.con||{},R1=rankOf(META.gxp),nextIt=ITEMS.filter(i=>i.rk>R1.r).sort((a,b)=>a.rk-b.rk)[0],nextH=Object.keys(HIDE).filter(k=>HIDE[k].rk>R1.r).sort((a,b)=>HIDE[a].rk-HIDE[b].rk)[0];
 const cons=GCON.map(c=>{const t=C[c.id]|0,v=c.v(S),goal=c.t[Math.min(4,t)];return `<div class="recipe"><b>${rIco('con')}${LL(c.n)} ${'★'.repeat(t)}${'☆'.repeat(5-t)}</b><p>${t>=5?L2('Complete','Ukończone'):`${Math.min(v,goal)} / ${goal} · +${CONMK[t]} ${L2('marks','znaków')}`}</p>${gbar(t>=5?1:v/goal,'#7ff5d2')}</div>`}).join('');
 const mast=CHARS.map((c,i)=>{const m=mastOf(i);return `<div class="recipe"><b style="color:${c.c}">${charLocked(i)?'':IMG(sprURL(heroSprites(i,c.c).d[0],1),35,34,'rico')}${charLocked(i)?'???':c.n} · ${m.l}/10</b><p>${m.l>=10?L2('Master','Mistrz'):`${m.xp}/${m.need}`}</p>${gbar(m.l>=10?1:m.xp/m.need,c.c)}</div>`}).join('');
 show(`<div class="pn"><h2>${L2('The Hollow Hand','Pusta Dłoń')}</h2><p class="sub">${L2('Rank','Ranga')} ${R1.r}/${RANKMAX}: <b class="gold">${rankName(R1.r)}</b> · ${R1.r>=RANKMAX?'':`${R1.xp}/${R1.need} ${L2('to the next','do następnej')}`}${nextIt?` · ${L2('rank','ranga')} ${nextIt.rk}: ${tr(nextIt.n)}`:''}${nextH?` · ${L2('rank','ranga')} ${HIDE[nextH].rk}: ${LL(HIDE[nextH].n)}`:''}</p>${gbar(R1.r>=RANKMAX?1:R1.xp/R1.need,'#f8d878')}
 <p class="tg">${L2('Every mastery level gives that thief +1 greed and +1 luck; levels 5 and 10 add a point of health. Every rank pays 3 marks and widens the stock of the Fence.','Każdy poziom mistrzostwa daje temu złodziejowi +1 chciwości i +1 szczęścia; poziomy 5 i 10 dodają punkt zdrowia. Każda ranga to 3 znaki i szerszy towar u Pasera.')}</p>
 <h4>${L2('Mastery','Mistrzostwo')}</h4><div class="recipes">${mast}</div><h4>${L2('Guild contracts','Kontrakty gildii')}</h4><div class="recipes">${cons}</div>
 <div class="row" style="margin-top:12px"><button class="btn" data-a="chals">${L2('Challenges','Wyzwania')} ${Object.keys(META.chal||{}).length}/12</button><button class="btn pri" data-a="more">${L2('Back','Wróć')}</button></div></div>`)}
function showChals(){const D0=META.chal||{};
 const sec=t=>{const T=CHT[t],open=chalOpen(t);return `<h4 style="color:${T.c}">${LL(T.n)} · +${T.mk} ${L2('marks','znaków')}, +${T.xp} ${L2('experience','doświadczenia')}${open?'':' · '+(t===1?L2('win a run or reach rank 3','wygraj run albo zdobądź rangę 3'):t===2?L2('beat three hard challenges','pokonaj trzy trudne wyzwania'):L2('beat three very hard challenges','pokonaj trzy bardzo trudne wyzwania'))}</h4><div class="recipes">${Object.keys(CHAL).filter(k=>CHAL[k].t===t).map(k=>`<div class="recipe"><b>${rIco('ch'+t)}${D0[k]?'✔ ':''}${LL(CHAL[k].n)}</b><p>${LL(CHAL[k].d)}</p><button class="btn sm ${D0[k]?'':'pri'}" data-a="chalpick" data-v2="${k}" ${open?'':'disabled'}>${open?L2('Take the vow','Złóż ślub'):L2('Locked','Zablokowane')}</button></div>`).join('')}</div>`};
 show(`<div class="pn"><h2>${L2('Challenge heists','Wyzwania')}</h2><p class="sub">${L2('The whole campaign under one vow, on normal difficulty. The reward is paid the first time you win.','Cała kampania pod jednym ślubem, na normalnym poziomie. Nagroda wypłacana jest przy pierwszym zwycięstwie.')}</p>${sec(1)}${sec(2)}${sec(3)}<div class="row" style="margin-top:12px"><button class="btn pri" data-a="chars">${L2('Back','Wróć')}</button></div></div>`)}
function chalBar(){const R1=rankOf(META.gxp);return `<p class="tg" style="text-align:center">${L2('Guild rank','Ranga gildii')} ${R1.r}: <b class="gold">${rankName(R1.r)}</b>${PENDCHAL?` · <b style="color:${CHT[CHAL[PENDCHAL].t].c}">${L2('Challenge','Wyzwanie')}: ${LL(CHAL[PENDCHAL].n)}</b> <button class="btn sm" data-a="chaloff">${L2('Drop it','Zrezygnuj')}</button>`:''}</p>`}
function guildAct(a,b){if(a==='guild'){showGuild();return true}if(a==='chals'){showChals();return true}if(a==='chalpick'){PENDCHAL=b.dataset.v2;showChars();return true}if(a==='chaloff'){PENDCHAL=null;showChars();return true}return false}
Object.assign(PLS,{'Under a Vow':'Pod ślubem','Beat a challenge heist.':'Pokonaj wyzwanie.','Harder Than It Looks':'Trudniejsze, niż wygląda','Beat a very hard challenge.':'Pokonaj bardzo trudne wyzwanie.','Dawnbreaker':'Łamacz Świtu','Beat the nightmare challenge.':'Pokonaj koszmarne wyzwanie.','Trusted Hand':'Zaufana dłoń','Reach guild rank 10.':'Zdobądź 10. rangę w gildii.','Voice in the Sumpways':'Głos w kanałach','Reach guild rank 20.':'Zdobądź 20. rangę w gildii.','No Face At All':'Zupełnie bez twarzy','Reach the highest guild rank.':'Zdobądź najwyższą rangę w gildii.','Master of One':'Mistrz jednego fachu','Reach mastery 10 with one thief.':'Zdobądź 10. poziom mistrzostwa jednym złodziejem.','Three Saints and a Sinner':'Trzech świętych i grzesznik','Solve a riddle of the old shrines.':'Rozwiąż zagadkę starej kapliczki.','Rattled':'Rozgrzechotany','Knock a skeleton to pieces.':'Rozbij szkielet na kawałki.'});

// ---------- investments: what a rich thief does with gold he cannot spend on gear
const INV=[
 {k:'launder',n:['Pay into the guild coffers','Wpłać do skarbca gildii'],d:['+2 Hollow Hand marks. Marks outlive this run.','+2 znaki Pustej Dłoni. Znaki zostają po tym runie.'],c:n=>160+n*90,f:()=>{META.marks=(META.marks||0)+2}},
 {k:'medic',n:['The barber-surgeon','Cyrulik'],d:['+1 maximum health for this run.','+1 maksymalnego zdrowia w tym runie.'],c:n=>Math.round(140*1.5**n),f:()=>{G.stats.maxHp+=1;G.hp+=1}},
 {k:'tutor',n:['Lessons from an old burglar','Lekcje u starego włamywacza'],d:['+3 stealth and +3 silence.','+3 skradania i +3 ciszy.'],c:n=>Math.round(120*1.45**n),f:()=>{G.stats.stealth+=3;G.stats.silence+=3}},
 {k:'bribe',n:['Bribe the duty sergeant','Przekup sierżanta dyżurnego'],d:['One guard fewer tomorrow night.','Jutro w nocy o jednego strażnika mniej.'],c:n=>110+G.wave*25+n*40,night:1,f:()=>{G.fx=G.fx||{};G.fx.bribe={n:-1,until:G.wave+1}}},
 {k:'lookout',n:['Urchins on the corners','Ulicznicy na rogach'],d:['For the first 90 seconds of tomorrow night every guard shows through walls.','Przez pierwsze 90 sekund jutrzejszej nocy każdego strażnika widać przez ściany.'],c:n=>80+G.wave*18,night:1,f:()=>{G.fx=G.fx||{};G.fx.lookout={n:1,until:G.wave+1}}},
 {k:'alms',n:['Alms for Rotwater','Jałmużna dla Zgniłowodzia'],d:['The Sumpways remember: +1 standing and +1 mark.','Kanały pamiętają: +1 reputacji i +1 znak.'],c:n=>100+n*70,f:()=>{G.rep=G.rep||{};G.rep.sump=(G.rep.sump||0)+1;META.marks=(META.marks||0)+1}}];
function invHtml(){G.inv=G.inv||{};G.invW=G.invW||{};return `<p class="sub">${L2('Gold that buys things no shelf can hold. Prices climb each time.','Złoto, za które kupisz to, czego nie ma na półkach. Ceny rosną z każdym razem.')}</p><div class="recipes">${INV.map(v=>{const n=G.inv[v.k]|0,c=v.c(n),done=v.night&&G.invW[v.k]===G.wave;return `<div class="recipe"><b>${rIco(v.k)}${LL(v.n)}${n?' ×'+n:''}</b><p>${LL(v.d)}</p><button class="btn sm pri" data-a="inv" data-v2="${v.k}" ${done||G.bank<c?'disabled':''}>${done?L2('Arranged','Załatwione'):c+'g'}</button></div>`}).join('')}</div>`}
{const _ga=guildAct;guildAct=function(a,b){if(a==='inv'){const v=INV.find(q=>q.k===b.dataset.v2);G.inv=G.inv||{};G.invW=G.invW||{};const n=G.inv[v.k]|0,c=v.c(n);if(G.bank>=c&&!(v.night&&G.invW[v.k]===G.wave)){G.bank-=c;G.inv[v.k]=n+1;G.invW[v.k]=G.wave;v.f();LS.set('hf-meta',META);SFX.buy&&SFX.buy()}showShop();return true}return _ga(a,b)}}
