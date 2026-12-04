// ================= GAME FLOW AND SCREENS
const IMGC={};
function icoURL(key,col,sc){const k=key+'|'+(col||'')+'|'+sc;if(IMGC[k])return IMGC[k];const i=icon(key,col),c=mkC(12*sc,12*sc),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(i,0,0,c.width,c.height);return IMGC[k]=c.toDataURL()}
function sprURL(cnv,sc){const c=mkC(cnv.width*sc,cnv.height*sc),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(cnv,0,0,c.width,c.height);return c.toDataURL()}
const IMG=(u,w,h,cls)=>`<img class="pix ${cls||''}" src="${u}" width="${w}" height="${h}" alt="">`;
const gIco=(id,t)=>`<span class="ico t${t}">${IMG(icoURL(id,null,3),36,36)}</span>`;
const iIco=it=>`<span class="ico r${it.r}">${IMG(icoURL(it.ic[0],it.ic[1],3),36,36)}</span>`;
const fmtMod=(k,v)=>`<span class="${v>0?'pos':'neg'}">${v>0?'+':'-'}${Math.abs(v)}${PCT[k]?'%':''} ${SN[k]}</span>`;
const modsHtml=m=>`<div class="mods">${Object.keys(m).map(k=>fmtMod(k,m[k])).join('')}</div>`;
let last=performance.now(),lastDraw=0;
function frame(t){let dt=(t-last)/1000;if(!(dt>0))dt=0;dt=Math.min(0.05,dt);last=Math.max(last,t);try{pollPad();if(mode==='play')update(dt);else if(mode==='menu')updateMenu(dt);else if(mode==='trans'&&N){N.time+=0;updFx(dt)}if(TR){TR.t+=dt;if(TR.t>=TR.T){const cb=TR.cb;TR=null;cb&&cb()}}const calm=(mode==='between'||mode==='over'||mode==='pause')&&!TR;if(!calm||t-lastDraw>66){lastDraw=t;render()}document.body.classList.toggle('playing',mode==='play')}catch(e){console.error(e)}requestAnimationFrame(frame)}
function hideOv(){show.k=null;ov.className='hid';ov.innerHTML=''}
function show(html,cls){ov.className=cls||'';ov.innerHTML=html;{const h=ov.querySelector('h2'),k=h?h.textContent:'',pn=ov.querySelector('.pn');if(pn&&k!==show.k)pn.classList.add('fresh');show.k=k}trDom(ov);fitPanel();ov.scrollTop=0;const b=ov.querySelector('.btn.pri,.btn.gold');if(b)try{b.focus({preventScroll:true})}catch(e){}}
function setupDemo(){G=makeG(0);G.wave=3;G.curses={};{const d=pick(['gilded','market','univ']);G.plan={w:3,d,ds:[d],cons:[],con:null,scout:{},ev:null}}genNight();for(let i=0;i<6;i++)spawnGem();mode='menu'}
function loadBest(){try{return JSON.parse(localStorage.getItem('hf-best')||'{}')}catch(e){return{}}}
function saveBest(win){try{const b=loadBest();b.wave=Math.max(b.wave||0,G.wave);b.gold=Math.max(b.gold||0,Math.round(G.tot.gold));b.cash=Math.max(b.cash||0,G.tot.best||0);if(win)b.wins=(b.wins||0)+1;localStorage.setItem('hf-best',JSON.stringify(b))}catch(e){}}
function startRun(ci,o){auInit();tipsSeen={};dropSave();G=makeG(ci);G.diff=PREF.diff;G.noDogs=PREF.noDogs;if(o)Object.assign(G,o);heistStart();recalcSet();G.hp=maxHp();beginNight()}
// Chapter cards before nights 1, 5, 9 and 12
const SCENE={};
let SKIPLORE=false;
function beginNight(){if(cutFor(G.wave))return;const ch=LORE.chapters[G.wave];if(SKIPLORE||G.tut||!ch||(G.seenCh||{})[G.wave]){startNight();return}(G.seenCh=G.seenCh||{})[G.wave]=1;mode='between';
 const img=SCENE[ch.ti]||(SCENE[ch.ti]=plxScene(ch.ti));
 show(`<div class="pn nar lore"><p class="kick">${ch.k}</p><h2>${ch.t}</h2><div class="scene">${IMG(img,384,104)}</div>${ch.p.map(x=>`<p>${x}</p>`).join('')}<div class="row" style="margin-top:14px"><button class="btn pri" data-a="night">Into the night</button></div></div>`)}
function startNight(){G.buff=G.buff||{};G.buff.locksN=G.buff.locks;G.buff.locks=0;const disgNow=G.buff.disg;G.buff.disg=0;markNight();withSeed('n'+G.wave,()=>genNight());storyNight();payAlly();placePosters();if(G.tut)tutSetup();if(disgNow){P.disg={t:30,skin:N.guards.find(g=>g.type==='guard')?.skin||'u_guard_0_0'}}G.hp=maxHp();for(const g of G.gadgets)g.cd=1+R();sneakToggle=false;hideOv();N.calmT=0;
 mode='trans';musPlay('start');
 TR={k:'in',t:0,T:1.6,x:P.x,y:P.y,title:G.wave===12?'Night 12 · Inquisitor of Dawn':`Night ${G.wave} · ${N.th.n}`,sub:N.curse?`Curse: ${CU[N.curse].n} — ${CU[N.curse].d}`:N.obj?`Contract: ${N.obj.o.t(N.obj.n)}`:'',subc:N.curse?'#c38bff':'#7ff5d2',cb:()=>{mode='play';last=performance.now()}};
 if(G.wave===12)N.tip={s:'Steal the Heart of Dawn from the Inquisitor (3 times from behind) and run to the hideout.',t:8};
}
function endNightTrans(){if(mode!=='play')return;mode='trans';TR={k:'out',t:0,T:1.1,x:P.x,y:P.y,cb:endNight}}
function togglePause(){if(mode==='play'){mode='pause';showPause()}else if(mode==='pause'){mode='play';hideOv();last=performance.now()}}
function showPause(){show(`<div class="pn nar"><h2>Paused</h2><p class="sub">Night ${G.wave} · vault ${Math.floor(G.bank)}g · sack ${Math.floor(G.carried)}g × ${fmt2(G.mult)}</p><div class="row" style="margin-top:16px"><button class="btn pri" data-a="resume">Resume</button><button class="btn" data-a="music">${AU.musicOn?'Music: on':'Music: off'}</button><button class="btn" data-a="sfx">${AU.sfxOn?'Sounds: on':'Sounds: off'}</button><button class="btn" data-a="settings2">${L2('Settings','Ustawienia')}</button><button class="btn" data-a="codex3">${L2('Codex','Kodeks')}</button><button class="btn" data-a="full">Fullscreen</button><button class="btn" data-a="nes">${NESF?'Lighting: classic NES':'Lighting: modern'}</button><button class="btn" data-a="lang">Language: ${LANG==='pl'?'Polski':'English'}</button><button class="btn" data-a="journal">Journal</button><button class="btn" data-a="quit">Abandon run</button></div></div>`)}
function endNight(){
 const w=G.wave;
 if(w===12){gameOver(false,'Dawn broke before you escaped with the Heart.');return}
 const inH=P.inHide,chips=G.carried;let cashed=0,lost=0;
 if(inH){let m=G.mult;if(hasT('heart'))m+=Math.floor(chips/100);cashed=chips*m;G.bank+=cashed;N.st.banked+=cashed}else{lost=chips*dawnLoss();G.bank+=chips-lost}
 G.wantedD=wantedAfterNight();
 G.carried=0;
 const ghost=N.st.spotted===0?Math.round((8+w*4)*(G.f.ghostMul||1)):0;if(ghost)G.tot.ghosts++;
 const fence=Math.round(Math.max(0,st('fence'))*(1+w*0.06));
 const piggy=ic('piggy')?Math.min(30*ic('piggy'),Math.round(G.bank*0.08*ic('piggy'))):0;
 const o=N.obj;let done=false;if(o){done=o.o.end?N.st.spotted===0:o.o.v()>=o.n}
 const objGold=done?12+w*5:0;if(done)G.crates.push(rollItem(1));
 const curseGold=N.curse?15+w*6:0;if(N.curse)G.crates.push(rollItem(2));
 G.bank+=ghost+fence+piggy+objGold+curseGold;
 G.sum={w,inH,chips,mult:G.mult,cashed,lost,ghost,fence,piggy,objGold,done,objT:o?o.o.t(o.n):'',curse:N.curse,curseGold,...N.st};
 heistEnd();mode='between';saveBest(false);musPlay('shop');showSummary();
}
function gameOver(win,why){
 if(mode==='over')return;if(win&&!G.tut&&!SKIPLORE&&!G.ending&&!G.daily){TR=null;playEnding(()=>gameOver(true));return}mode='over';TR=null;if(G.tut){showTutDone();return}saveBest(win);const b=loadBest();dropSave();const HO=heistOver(win);G.gMarks=HO.marks;if(!G.ending&&win)G.ending=endingKey();recRun(win);if(G.ending&&win)achv('ending');if(win)achv('heart');let dailyHtml='';if(G.daily){achv('daily');const sc=Math.round(G.bank+(G.tot.gold||0)*0.5)+(win?500:0);const L=dailyRecord(sc,G.ci,G.wave);dailyHtml=`<div class="box" style="margin:10px 0"><h4>Daily heist · ${G.daily}</h4><p class="tg">Your score: ${sc}</p><table>${L.map((e,i)=>`<tr><td>${i+1}. ${CHARS[e.ci].n}</td><td>${e.score} · night ${e.wave}</td></tr>`).join('')}</table></div>`}
 if(win){G.bank+=G.carried*G.mult;G.carried=0}
 musPlay(win?'win':'over');
 const rank=win?(G.tot.spotted<=3?'Legend of Shadows':G.tot.spotted<=12?'Master Thief':'Loud but effective'):'';
 show(`<div class="pn"><p class="kick">${win?'Victory':'Run over'}</p><h2>${win?'The Heart of Dawn is yours':'Caught'}</h2><div class="twocol"><div>${sceneHtml(win?'win':'lose')}<div class="hd" style="margin:6px 0 12px">${IMG(sprURL(heroSprites(G.ci,G.ch.c)[win?'d':'u'][0],3),72,102)}<p class="sub" style="margin:0">${win?`Rank: <b class="gold">${rank}</b>. `+'<br><br><i>'+LORE.win+' '+epilogue()+'</i>':why+` You reached night ${G.wave}.<br><br><i>${LORE.lose}</i>`}</p></div></div><div>
 ${dailyHtml}${guildOver(win)}${win&&G.ending?`<p class="best">${L2('Ending','Zakończenie')}: ${LL(ENDINGS[G.ending].n)}</p>`:''}${G.endless?`<p class="best">${L2('Endless nights: you reached night','Noce bez końca: dotarłeś do nocy')} ${G.wave}</p>`:''}<p class="best">${L2('Hollow Hand marks earned','Zdobyte znaki Pustej Dłoni')}: +${HO.marks}${HO.stake?' · '+L2('New stake unlocked','Odblokowana nowa stawka')+': '+HO.stake:''}</p><table><tr><td>Thief</td><td>${G.ch.n} · ${G.ch.t}</td></tr><tr><td>Total gold stolen</td><td>${Math.round(G.tot.gold)}g</td></tr><tr><td>Best single stash</td><td>${G.tot.best||0}g</td></tr><tr><td>Pickpockets</td><td>${G.tot.picks}</td></tr><tr><td>Guards knocked out</td><td>${G.tot.kos}</td></tr><tr><td>Times spotted</td><td>${G.tot.spotted}</td></tr><tr><td>Ghost nights</td><td>${G.tot.ghosts}</td></tr><tr><td>Record: furthest night</td><td>${b.wave||G.wave}</td></tr></table></div></div>
 <div class="row">${win&&!G.daily&&!G.endless?`<button class="btn gold" data-a="endless">${L2('Endless nights','Noce bez końca')}</button>`:''}<button class="btn pri" data-a="again">Play again</button><button class="btn" data-a="hide">${L2('Spend marks in the hideout','Wydaj znaki w kryjówce')}</button><button class="btn" data-a="menu">Main menu</button></div></div>`);
}
function nextStep(){G.flags=G.flags||{};if(G.wave===4&&!G.flags.fae){showChoice('fae');return}if(G.wave===8&&!G.flags.knives){showChoice('knives');return}
if(G.pendingLv>0)showLevel();else if(G.crates.length)showCrate();else showShop()}
function howHtml(short){return `<div class="how"><div><h3>Controls</h3><ul><li><kbd>WASD</kbd> / arrows — move</li><li><kbd>Shift</kbd> (hold) or <kbd>C</kbd> — sneak</li><li><kbd>Space</kbd> — dodge</li><li><kbd>E</kbd> — hit (from behind: 2 damage and a knockout, from the front: 1 and an alarm)</li><li><kbd>P</kbd>/<kbd>Esc</kbd> pause · <kbd>F</kbd> fullscreen · <kbd>M</kbd> mute · <kbd>N</kbd> classic NES lighting</li><li>Gamepad: left stick, <kbd>A</kbd> dodge, <kbd>X</kbd> hit, <kbd>B</kbd>/trigger sneak, <kbd>Start</kbd> pause</li></ul>${short?'':`<h3>The loot chain</h3><ul><li>Loot in your sack counts as chips. Every pickpocket, gem, chest and knockout raises your <b class="red">mult</b>.</li><li>In the hideout your sack turns into gold: chips × mult. Getting spotted breaks the chain.</li><li>Stash it now, or risk a bigger mult? Your call.</li></ul>`}</div><div><h3>Rules of the trade</h3><ul><li>You carry no weapon. Gadgets fire on their own: they distract, douse lights and put guards to sleep.</li><li>The gem at the bottom shows how visible you are. Light gives you away; darkness and bushes protect you.</li><li>Running makes noise (rings). Gravel is loud, moss and rugs muffle your steps.</li><li>Sneak up behind a guard with a gold purse to steal it. Stand by a chest to pick the lock.</li><li>Guards have health (hearts above their heads). A beaten guard sleeps until morning and drops their purse — but a found body raises the alarm.</li><li>Get caught and you lose 30% of your sack. Dawn outside the hideout takes 40%.</li><li>Every third night is cursed — survive it for a reward.</li></ul></div></div>`}
function showTitle(){
 const b=loadBest();
 show(`<div class="pn ttl"><p class="kick">A dark-age stealth roguelite · twelve nights · one dawn</p>${sceneHtml('title')}<h1>Heist<br>Fever</h1><p class="lead">${L2('You are a thief. You only want to steal and survive the winter. Ashvale has other plans.','Jesteś złodziejem. Chcesz tylko kraść i przetrwać zimę. Ashvale ma inne plany.')}</p>
 <div class="row" style="margin-top:20px">${hasSave()?`<button class="btn pri" data-a="cont">${L2('Continue','Kontynuuj')}</button>`:''}<button class="btn ${hasSave()?'':'pri'}" data-a="chars">${hasSave()?L2('New heist','Nowy skok'):L2('Play','Graj')}</button><button class="btn" data-a="more">${L2('Chronicle','Kroniki')}</button><button class="btn" data-a="settings">${L2('Settings','Ustawienia')}</button></div>
 <p class="legal">© 2026 slipciok85 · All rights reserved · Copying, modifying or redistributing this game is prohibited</p>
 ${b.wave?`<p class="best">Record: night ${b.wave} · ${b.gold||0}g · best stash ${b.cash||0}g · wins: ${b.wins||0}</p>`:''}</div>`,'clear');
}
function showHow(){show(`<div class="pn"><h2>How to play</h2><p class="sub">Under the Lantern Law the guards hunt and you never fight fair: you slip past, pick pockets and steal. Between nights you build up your thief at the Back-Alley Fence.</p>${howHtml(false)}<div class="row" style="margin-top:16px"><button class="btn pri" data-a="chars">Choose a thief</button><button class="btn" data-a="menu">Back</button></div><p class="legal">Heist Fever © 2026 slipciok85. All rights reserved. This game is licensed for private, non-commercial play only. You may not copy, modify, redistribute, sell or reuse it or any part of it (code, art, music, story, characters) without written permission.</p></div>`)}
function showChars(){
 show(`<div class="pn"><h2>Choose your thief</h2><p class="sub">Each one breaks a different rule.</p><div class="row diffrow"><span class="tg">Difficulty</span>${Object.keys(DIFF).map(k=>`<button class="btn sm ${PREF.diff===k?'pri':''}" data-a="diff" data-v="${k}">${DIFF[k].n}</button>`).join('')}<button class="btn sm ${PREF.noDogs?'pri':''}" data-a="nodogs">${PREF.noDogs?'No hounds: on':'No hounds: off'}</button></div>${stakeRow()}${chalBar()}<div class="grid">${CHARS.map((c,i)=>charLocked(i)?`<div class="card locked"><div class="hd">${IMG(sprURL(silC(heroSprites(i,c.c).d[0],'#202028'),3),72,102,'av')}<div><div class="ti">???</div><div class="tg">Locked</div></div></div><p class="grow">${'Unlock: '+(ACH.find(a=>a.id===c.lock)||{}).d}</p></div>`:`<div class="card pickable" data-a="pick" data-v="${i}" tabindex="0" role="button"><div class="hd">${IMG(sprURL(heroSprites(i,c.c).d[0],3),72,102,'av')}<div><div class="ti" style="color:${c.c}">${c.n}</div><div class="tg">${c.t}</div></div></div><p class="grow">${c.d}</p>${modsHtml(c.m)}<div class="tg">Starts with: ${c.start.length?c.start.map(s2=>GD[s2].n).join(', '):'no gadgets'}</div></div>`).join('')}</div><div class="row" style="margin-top:16px"><button class="btn" data-a="daily">${L2('Daily heist','Skok dnia')}</button><button class="btn" data-a="chals">${L2('Challenges','Wyzwania')}</button><button class="btn" data-a="menu">Back</button></div></div>`);
}
function epilogue(){const f=G.flags||{};let t='';t+=f.fae==='free'?'A small light flew out of the cathedral ahead of you and did not come back. The pixies of the Wildwood sang that night. ':'Somewhere in the Fence\'s cellar a lantern went dark for good. ';t+=f.knives==='ally'?'The Velvet Knives took the credit, and the Guild took the city. You took your cut and a long nap.':f.knives==='enemy'?'The Knives still put a price on your head. It went up, which you choose to take as a compliment.':'Nobody knows who did it, and that is exactly how you like it.';return t}
function showChoice(id){const c=STORY.choices[id];show(`<div class="pn nar lore"><p class="kick">${c.k}</p><h2>${c.t}</h2><div class="speaker">${portraitImg(id==='fae'?'fae':'mask',80)}<p>${c.p}</p></div><div class="choice"><button class="btn pri" data-a="choose" data-v="${id}:a">${c.a[0]}<small>${c.a[1]}</small></button><button class="btn" data-a="choose" data-v="${id}:b">${c.b[0]}<small>${c.b[1]}</small></button></div></div>`)}
function choose(v){const [id,o]=v.split(':');G.flags=G.flags||{};
 if(id==='fae'){if(o==='a'){G.flags.fae='free';G.stats.stealth+=5;G.journal.push({w:G.wave,p:'fae',t:'You let the lantern-fae go. She circled your head three times and promised to light the way. +5 stealth, and chests glow for you in the dark.'})}else{G.flags.fae='sold';G.bank+=120;G.journal.push({w:G.wave,p:'fae',t:'You sold the lantern-fae to the Fence for 120 gold. She stopped knocking on the glass when the coins changed hands.'})}}
 if(id==='knives'){if(o==='a'){G.flags.knives='ally';G.journal.push({w:G.wave,p:'mask',t:'You struck a deal with the Velvet Knives: the cathedral plans for peace on your streets, and a fire on the Feast night.'})}else{G.flags.knives='enemy';G.bank+=150;G.journal.push({w:G.wave,p:'mask',t:'You sold the velvet mask to the Order for 150 gold. The Knives found out by morning. They will be waiting in the cathedral.'})}}
 nextStep()}
function showJournal(back){const j=(G.journal||[]).slice().reverse();show(`<div class="pn nar lore"><p class="kick">The Hollow Hand</p><h2>Journal</h2>${j.length?j.map(e=>`<p class="jentry">${e.p?portraitImg(e.p,40):''}<b>Night ${e.w}.</b> ${e.t}</p>`).join(''):'<p>Nothing yet. Keep your ears open: secret meetings, sealed letters and the whispers of the Sumpways all end up here.</p>'}<div class="row" style="margin-top:12px"><button class="btn pri" data-a="${back}">Back</button></div></div>`)}
function showSummary(){if(!G.sum.mk&&!G.tut){G.sum.mk=1;META.marks=(META.marks||0)+1;LS.set('hf-meta',META)}guildNight();
 const s2=G.sum,line=s2.spotted===0?'Like a ghost. Nobody even knows you were here.':s2.spotted<=2?'A few raised voices, but the loot is yours.':'A noisy night. The guards will be talking about you for a while.';
 const rows=[['Loot collected tonight',Math.round(s2.gold)+'g'],['Stashed in the vault (with mult)',Math.round(s2.banked)+'g'],[s2.inH?`Dawn in the hideout: sack ${Math.round(s2.chips)} × ${fmt2(s2.mult)}`:'Dawn caught you outside the hideout',s2.inH?'+'+Math.round(s2.cashed)+'g':'-'+Math.round(s2.lost)+'g'],['Best mult of the night','x'+fmt2(s2.bestMult||1)],['Ghost bonus (no alarm)',s2.ghost?'+'+s2.ghost+'g':'—']];
 if(s2.fence)rows.push(['Fence',`+${s2.fence}g`]);if(s2.piggy)rows.push(['Piggy bank',`+${s2.piggy}g`]);
 if(s2.curse)rows.push([`Curse survived: ${CU[s2.curse].n}`,`+${s2.curseGold}g and a chest`]);
 if(s2.objT)rows.push(['Contract: '+s2.objT,s2.done?`+${s2.objGold}g and a chest`:'failed']);
 rows.push(...guildNightRows());rows.push(...heistSummaryRows());rows.push(['Pickpockets · knockouts · spotted',`${s2.picks} · ${s2.kos} · ${s2.spotted}`]);
 const ev=N.ev||{};if(ev.rivalOut==='escaped')rows.push([`${G.rivalName} (Velvet Knife)`,`got away with ${ev.rivalGold}g`]);else if(ev.rivalOut==='ko')rows.push([`${G.rivalName} (Velvet Knife)`,'knocked out']);else if(ev.rivalOut==='arrested')rows.push([`${G.rivalName} (Velvet Knife)`,'arrested by the guards']);
 const beat=STORY.beats[s2.w];if(beat)G.journal.push({w:s2.w,t:beat,p:'fence'});achv('night1');if(N.st.spotted===0)achv('ghost');metaTick();
 const wh=(beat||(ev.intel||[]).length)?`<div class="whisper">${portraitImg('fence',48)}<div class="tg">Whispers in the Sumpways</div>${(ev.intel||[]).map(t=>`<p class="intel">${t}</p>`).join('')}${beat?`<p>${beat}</p>`:''}</div>`:'';
 show(`<div class="pn nar"><p class="kick">Night ${s2.w} of 12 behind you</p><h2>Dawn report</h2><p class="sub">${line}</p>${wh}<table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><div class="topbar"><div><div class="tg">Vault</div><div class="bank">${Math.floor(G.bank)}g</div></div><button class="btn pri" data-a="next">Continue</button></div></div>`);
}
function genLv(){const L=[...LVS].sort(()=>R()-.5).slice(0,4);return L.map(([k,vals])=>{const r=R(),lv=G.lvl;const t=r<0.02+lv*0.004?3:r<0.08+lv*0.012?2:r<0.28+lv*0.02?1:0;return{k,v:vals[t],t}})}
function showLevel(){
 if(!G.lvOpts)G.lvOpts=genLv();const cost=Math.ceil(G.wave/2)+1;
 show(`<div class="pn"><div class="topbar"><div><p class="kick">Level up — ${G.pendingLv} left</p><h2>Choose an upgrade</h2></div><div class="bank">${Math.floor(G.bank)}g</div></div><div class="grid" style="margin-top:12px">${G.lvOpts.map((o,i)=>`<div class="card pickable r${o.t}" data-a="lv" data-v="${i}" tabindex="0" role="button"><div class="tg" style="color:${RARC[o.t]}">${RARN[o.t]}</div><div class="ti">${SN[o.k]}</div>${modsHtml({[o.k]:o.v})}<p>${SD[o.k]}</p><div class="tg">Now: ${o.k==='maxHp'?maxHp():fmt(st(o.k))+(PCT[o.k]?'%':'')}</div></div>`).join('')}</div><div class="row" style="margin-top:14px"><button class="btn" data-a="lvroll" ${G.bank>=cost?'':'disabled'}>Reroll (${cost}g)</button></div></div>`);
}
function rollRarity(bonus){const w=G.wave+(bonus||0)*2,l=st('luck');const pL=clamp((w-5)*0.022+l*0.001,0,0.14),pR=clamp((w-2)*0.045+l*0.002,0,0.35),pU=clamp(0.22+w*0.035+l*0.003,0,0.6);const r=R();return r<pL?3:r<pL+pR?2:r<pL+pR+pU?1:0}
function rollItem(bonus){let r=rollRarity(bonus);let pool=[];while(!pool.length&&r>=0){pool=ITEMS.filter(i=>i.r===r&&!(i.max&&ic(i.id)>=i.max)&&itemOK(i));r--}return pick(pool.length?pool:ITEMS.filter(i=>i.r===0))}
const priceMul=()=>((G.fx&&G.fx.price)||1)*(chm('price')||1)*(1+(G.wave-1)*0.22)*1.6*(stk(2)?1.15:1)*(hasPerk('hand')?0.9:1);
const itemPrice=it=>Math.round(it.p*priceMul());
const gadPrice=(id,t)=>Math.round(GD[id].price*[1,1.9,3.6,6.8][t]*priceMul());
const talPrice=t=>Math.round(t.p*priceMul());
const conPrice=id=>Math.round((7+2*lvC(id))*priceMul()*(hasT('sharp')?0.7:1));
function rollTier(){const w=G.wave;if(w>=8&&R()<(w-7)*0.05)return 3;if(w>=5&&R()<(w-4)*0.07)return 2;if(w>=2&&R()<(w-1)*0.1)return 1;return 0}
function rollOffer(){if(!G.f.noGadgets&&R()<0.38){const id=pick(Object.keys(GD)),t=rollTier();return{k:'g',id,t,price:gadPrice(id,t)}}const it=rollItem(0);return{k:'i',id:it.id,price:itemPrice(it)}}
function rollCards(){const pool=TAL.filter(t=>!G.tal.includes(t.id));const wr=pool.filter(t=>t.r<=(G.wave>=6?2:1)||R()<0.2);const tl=pick(wr.length?wr:pool);const c=pick(CONST);G.cards=[tl?{k:'t',id:tl.id,price:talPrice(tl)}:null,{k:'c',id:c.id,price:conPrice(c.id)}]}
function rollShop(){return withSeed('s'+G.wave+'-'+(G.rolls=(G.rolls||0)+1),rollShop0)}
function rollShop0(){const o=[];for(let i=0;i<4;i++){if(G.lock[i]&&G.offers&&G.offers[i]&&!G.offers[i].sold)o.push(G.offers[i]);else{G.lock[i]=0;o.push(rollOffer())}}G.offers=o;rollCards()}
function gadFit(id,t){if(G.f.noGadgets)return false;if(G.gadgets.length<6)return 'add';if(t<3&&G.gadgets.some(g=>g.id===id&&g.t===t))return 'merge';return false}
function addItem(it){G.items[it.id]=(G.items[it.id]||0)+1;for(const k in it.m){G.stats[k]+=it.m[k];if(k==='maxHp')G.hp=Math.max(1,G.hp+it.m[k])}}
function showCrate(){const it=G.crates[0],sell=Math.round(itemPrice(it)*0.5);
 show(`<div class="pn nar"><p class="kick">Chest ${G.crates.length>1?`(${G.crates.length} left)`:''}</p><h2>Chest loot</h2><div class="card r${it.r} glowc" style="margin:12px 0 16px"><div class="hd">${iIco(it)}<div><div class="ti">${it.n}</div><div class="tg" style="color:${RARC[it.r]}">${RARN[it.r]} item</div></div></div>${Object.keys(it.m).length?modsHtml(it.m):''}${it.sp?`<p class="sp">${it.sp}</p>`:''}</div><div class="row"><button class="btn pri" data-a="ctake">Take it</button><button class="btn gold" data-a="csell">Sell to the fence (+${sell}g)</button></div></div>`)}
function offerHtml(o,i){
 if(o.sold)return `<div class="card sold"><div class="tg">Sold</div></div>`;
 const lk=G.lock[i]?'<span class="lockd">Locked</span>':'';
 const btns=(can)=>`<div class="row"><button class="btn pri price" data-a="buy" data-v="${i}" ${G.bank>=o.price&&can?'':'disabled'}>Buy · ${o.price}g</button><button class="btn sm ${G.lock[i]?'on':''}" data-a="lock" data-v="${i}">${G.lock[i]?'Unlock':'Lock'}</button></div>`;
 if(o.k==='g'){const d=GD[o.id],fit=gadFit(o.id,o.t);return `<div class="card r${o.t}">${lk}<div class="hd">${gIco(o.id,o.t)}<div><div class="ti">${d.n} <span style="color:${TIERC[o.t]}">${TIERN[o.t]}</span></div><div class="tg">Gadget · ${CLS[d.cls]}</div></div></div><p class="grow">${d.d(o.t)}</p><div class="tg">${d.passive?'Always active':`Cooldown ${fmt(d.cd[o.t]*cdMul())} s`}${fit==='merge'?' · merges with yours':''}</div>${!fit?'<div class="warn">No free gadget slot</div>':''}${btns(fit)}</div>`}
 const it=IT[o.id];return `<div class="card r${it.r}">${lk}<div class="hd">${iIco(it)}<div><div class="ti">${it.n}</div><div class="tg" style="color:${RARC[it.r]}">${RARN[it.r]}${ic(it.id)?` · owned ×${ic(it.id)}`:''}</div></div></div><div class="grow">${Object.keys(it.m).length?modsHtml(it.m):''}${it.sp?`<p class="sp">${it.sp}</p>`:''}</div>${btns(true)}</div>`;
}
function cardHtml(c,i){
 if(!c)return '';if(c.sold)return `<div class="tcard sold"><div class="tg">Sold</div></div>`;
 if(c.k==='t'){const t=TL[c.id],full=G.tal.length>=5;return `<div class="tcard r${t.r}"><div class="tc-top">Charm</div>${IMG(icoURL(t.ic[0],t.ic[1],4),48,48)}<div class="ti">${t.n}</div><p>${t.d}</p>${full?'<div class="warn">You already have 5 charms</div>':''}<button class="btn pri sm price" data-a="tbuy" data-v="${i}" ${G.bank>=c.price&&!full?'':'disabled'}>Buy · ${c.price}g</button></div>`}
 const k=CN[c.id],l=lvC(c.id);return `<div class="tcard cons"><div class="tc-top">Constellation</div>${IMG(icoURL(k.ic[0],k.ic[1],4),48,48)}<div class="ti">${k.n}</div><p>${k.what}: level ${l} → ${l+1}.<br>${k.d(l+1)}</p><button class="btn pri sm price" data-a="tbuy" data-v="${i}" ${G.bank>=c.price?'':'disabled'}>Buy · ${c.price}g</button></div>`;
}
function showShop(){
 setTimeout(saveRun,0);
 if(!G.shopOpen){G.shopOpen=true;rollShop();G.reroll=Math.ceil(G.wave*0.9)+1;G.freeRoll=hasT('sharp')}
 const nw=G.wave+1,nc=G.curses[nw],nth=THEMES[nw<=4?0:nw<=8?1:2].n;
 const slots=[];for(let i=0;i<6;i++){const g=G.gadgets[i];if(!g){slots.push(`<div class="slot empty">${G.f.noGadgets?'locked':'empty'}</div>`);continue}const d=GD[g.id],canM=g.t<3&&G.gadgets.some((o,j)=>j!==i&&o.id===g.id&&o.t===g.t);slots.push(`<div class="slot">${gIco(g.id,g.t)}<b style="color:${TIERC[g.t]}">${d.n} ${TIERN[g.t]}</b>${canM?`<button class="btn sm pri" data-a="merge" data-v="${i}">Merge</button>`:''}<button class="btn sm" data-a="gsell" data-v="${i}">Sell ${Math.round(gadPrice(g.id,g.t)*0.35)}</button></div>`)}
 const sets=Object.keys(CLS).map(k=>{const n=G.setC[k]||0;return `<span class="chip">${CLS[k]} ${n}/2/4${n>=2?' · '+Object.entries(SETB[k][n>=4?1:0]).map(([s2,v])=>`+${v}${PCT[s2]?'%':''} ${SN[s2]}`).join(', '):''}</span>`}).join('');
 const items=Object.keys(G.items).map(id=>`<span class="chip" title="${IT[id].sp||''}">${IMG(icoURL(IT[id].ic[0],IT[id].ic[1],2),24,24)}${IT[id].n}${G.items[id]>1?' ×'+G.items[id]:''}</span>`).join('')||'<span class="tg">Nothing yet</span>';
 const tals=[0,1,2,3,4].map(i=>{const id=G.tal[i];if(!id)return `<div class="mini empty"></div>`;const t=TL[id];return `<div class="mini r${t.r}" title="${t.n}: ${t.d}">${IMG(icoURL(t.ic[0],t.ic[1],3),36,36)}<button class="btn sm" data-a="tsell" data-v="${i}">${Math.round(talPrice(t)*0.5)}g</button></div>`}).join('');
 const cons=CONST.map(c=>`<div class="sr"><span>${c.what}</span><b>${lvC(c.id)?'lv. '+lvC(c.id):'—'}</b></div>`).join('');
 const rc=G.freeRoll?0:G.reroll;
 show(`<div class="pn wide"><div class="topbar"><div><p class="kick">Before night ${nw} of 12 · ${nth}${nw===12?' · the Inquisitor finale':''}</p><h2>The Back-Alley Fence</h2>${nc?`<p class="curse">Forecast: the "${CU[nc].n}" curse — ${CU[nc].d} Survive it and you get a chest.</p>`:''}</div><div style="text-align:right"><div class="tg">Vault</div><div class="bank">${Math.floor(G.bank)}g</div></div></div>${hideAnimHtml()}
 <div class="shop1"><div>${shopTabs()}<div ${tabH(0)}><div class="offers">${G.offers.map(offerHtml).join('')}</div>
 <div class="box" style="margin-top:12px"><h4>The Fortune Teller's Table</h4><div class="cards">${G.cards.map(cardHtml).join('')}</div></div>
</div><div class="hidetab" style="grid-column:1/-1" ${tabH(6)}>${(G.shopTab|0)===6?invHtml():''}</div><div class="hidetab" style="grid-column:1/-1" ${tabH(5)}>${(G.shopTab|0)===5?hideoutHtml():''}</div><div class="gear" ${tabH(4)}><div class="box full"><h4>Gadgets (${G.gadgets.length}/6) — two of the same tier merge into a higher one</h4><div class="slots">${slots.join('')}</div><div class="chips" style="margin-top:10px">${sets}</div></div><div class="box"><h4>Charms (${G.tal.length}/5)</h4><div class="minis">${tals}</div></div> <div class="box"><h4>${G.ch.n} · level ${G.lvl}</h4>${Object.keys(SN).map(k=>{const v=k==='maxHp'?maxHp():st(k);return `<div class="sr" title="${SD[k]}"><span>${SN[k]}</span><b class="${k==='maxHp'?'':v>0?'pos':v<0?'neg':''}">${k==='maxHp'?v:fmt(v)+(PCT[k]?'%':'')}</b></div>`}).join('')}</div> <div class="box"><h4>Star Book</h4>${cons}</div><div class="box"><h4>Items</h4><div class="chips">${items}</div></div></div><div ${tabH(1)}>${underworldHtml()}</div><div ${tabH(2)}>${heistShopHtml()}</div><div ${tabH(3)}>${cityShopHtml()}</div><div class="row" style="margin-top:12px" id="shopnav"><button class="btn" data-a="reroll" ${G.bank>=rc?'':'disabled'}>New stock (${rc?rc+'g':'free'})</button><button class="btn" data-a="journal2">Journal</button>${G.tut||G.daily?'':'<button class="btn" data-a="savequit">Save &amp; quit</button>'}<button class="btn pri" data-a="go">${L2('Plan night','Zaplanuj noc')} ${nw}</button></div></div></div></div>`);
}
function ensureMusic(){auInit();if(!AU.songName){if(mode==='menu')musPlay('title');else if(mode==='between')musPlay('shop')}}
ov.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.card[data-a]')){e.preventDefault();e.target.click()}});
ov.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');ensureMusic();if(!b||b.disabled){if(b)SFX.deny();return}const a=b.dataset.a,v=+b.dataset.v;SFX.menu();if(sagaAct(a,b)||guideAct(a,b)||guildAct(a,b)||heistAct(a,b)||extrasAct(a,b)||cityAct(a,b))return;
 if(a==='chars')showChars();
 else if(a==='how')showHow();
 else if(a==='menu'){if(mode!=='menu'||!N)setupDemo();musPlay('title');showTitle()}
 else if(a==='music'){auToggleMusic();if(AU.musicOn&&!AU.songName)musPlay(mode==='menu'?'title':'shop');mode==='pause'?showPause():showTitle()}
 else if(a==='sfx'){auToggleSfx();showPause()}
 else if(a==='full')toggleFull();
 else if(a==='nes'){NESF=!NESF;try{localStorage.setItem('hf-classic',NESF?'1':'0')}catch(e){}showPause()}
 else if(a==='pick'){if(!charLocked(v))startRun(v)}
 else if(a==='resume')togglePause();
 else if(a==='quit'){gameOver(false,'You abandoned the run.')}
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
 else if(a==='go'){if(G.tut){G.shopOpen=false;G.wave++;beginNight()}else showPlan()}
 else if(a==='night')startNight();
 else if(a==='cont')loadRun();
 else if(a==='savequit'){saveRun();mode='menu';G=null;setupDemo&&setupDemo();showTitle()}
 else if(a==='daily'){startRun(dailyChar(),{daily:dayKey(),diff:'normal',noDogs:false})}
 else if(a==='tut'){startRun(0,{tut:1,diff:'easy'})}
 else if(a==='ach')showAch();
 else if(a==='diff'){PREF.diff=b.dataset.v;LS.set('hf-pref',PREF);showChars()}
 else if(a==='nodogs'){PREF.noDogs=!PREF.noDogs;LS.set('hf-pref',PREF);showChars()}
 else if(a==='bribe'){const c=bribeCost();if(G.bank>=c&&(G.wanted||0)>0){G.bank-=c;G.wanted=Math.max(0,G.wanted-2);SFX.buy&&SFX.buy()}showShop()}
 else if(a==='hire'){G.ally=b.dataset.v;showShop()}
 else if(a==='fire'){G.ally=null;showShop()}
 else if(a==='craft'){craft(b.dataset.v);showShop()}
 else if(a==='lang'){setLang(LANG==='pl'?'en':'pl');if(mode==='pause')showPause();else showTitle()}
 else if(a==='choose')choose(b.dataset.v);
 else if(a==='journal')showJournal('pauseback');
 else if(a==='journal2')showJournal('shopback');
 else if(a==='pauseback')showPause();
 else if(a==='shopback')showShop();
});
addEventListener('pointerdown',()=>{ensureMusic()},{once:false});
window.__cw={x:{scene:k=>paintScene({x:300,y:300,w:SCN[k][0],h:SCN[k][1],scene:k}).c,vox:()=>({VOX,voxPlan,say:(e,t,T)=>say(e,t,T),AU,auInit}),tree:(k,i,au)=>paintTree2({x:400+i*37,y:400+i*13,w:30,h:30,tree:1,tk:k,autumn:au,apple:i%2}).c,bush:(i,kind)=>{const b={x:300+i*41,y:200+i*17,r:34};if(!kind)return paintBush(b,0);let c;for(let j=0;j<60;j++){b.x=300+i*41+j*7;c=bushVar(b);if(b.kind===kind)break}return c},garg:()=>[gargSpr(0),gargSpr(1),SPR.guard.d[0]],sheet:()=>{const r=[heroSprites(0,'#3a8a5a'),heroSprites(2,'#5a5ab0')];for(const [t,i] of [['guard',0],['hunter',0],['seer',0],['guard',3],['guard',4],['captain',0],['lamp',0],['boss',0]]){const k='sh_'+t+i;if(!SPR[k])buildCharSprites(k,unitSpec(t,0,i),false,0,true);r.push(SPR[k])}for(const k of ['pirate','cultist','necro','bandit','assassin','beggar'])r.push(SPR[humKey(k)]);{const k='sh_gob';if(!SPR[k])buildCharSprites(k,{team:'#7a3aa8',cloth:'#4a3a2a',weapon:'crossbow',cap:1,goggles:1},false,0,true,paintGoblinS);r.push(SPR[k]);const o='sh_orc';if(!SPR[o])buildCharSprites(o,orcSpec(1,0),false,0,true);r.push(SPR[o]);if(!SPR.skelR)buildCharSprites('skelR',{race:'skel',helm:'none',weapon:'sword',metal:'#8c7458',belt:0},false,0,true);r.push(SPR.skelR);r.push(citSet(0),citSet(1),citSet(2))}return r},bot:{dash:()=>tryDash(),path:(a,b,c,d)=>findPath(a,b,c,d),light:(x,y)=>lightAt(x,y,false),pad:(x,y,sn)=>{pad={x,y,sneak:!!sn}},blocked:(x,y)=>ptBlocked(x,y,8)},saga:()=>({loreOn:()=>{SKIPLORE=false},loreOff:()=>{SKIPLORE=true},hum:N.hum,sites:N.sites,ev:N.ev2,relic:N.relic,page:N.page,evStart,vigPlay,VINTRO,VOUT,VSTART,VIG:()=>VIGN,vigNext,sagaStep,MIS,ENC,up:N.up}),fan:()=>({mons:N.mons,puz:N.puz}),guild:()=>({rank:rankOf(META.gxp),chm,CHAL,GCON}),dist:(d,w)=>{G.wave=w||G.wave;G.plan={w:G.wave,d,ds:[d],cons:[],con:null,ace:window.__ace||null,risk:window.__risk||null,scout:{},ev:null};genNight();mode='play'},lore:l=>{if(l)setLang(l);return [LORE.chapters[1].p[0].slice(0,70),STORY.beats[3].slice(-45),STORY.taunts[2],LN.idle.length,tr(LN.idle[LN.idle.length-1])]},bn:()=>({mkC,FIRE,COIN,GEM,CHEST,SPR,NC,CHARS,heroSprites,houndSet,unitImg,npcSet,citSet,glowSpr,WALK6,ravenSpr,catSpr,T4,lcg}),gem:(x,y)=>spawnGemAt(x,y),act:(a)=>{const b=document.createElement('button');b.dataset.a=a;ov.appendChild(b);b.click()},pause:()=>togglePause(),mus:n=>{auInit();musPlay(n);return AU.songName},sfx:n=>SFX[n](),au:()=>[AU.ctx&&AU.ctx.state,AU.step,AU.songName],scr:(x,y)=>[(x-cam.x)/2*Z/DPR,(y-cam.y)/2*Z/DPR],spr:k=>SPR[k],hero:()=>heroSprites(G.ci,G.ch.c),over:(w,y)=>gameOver(w,y),endN:()=>endNight(),blk:(x,y)=>ptBlocked(x,y,10)||!!inBuilding(x,y),fireArrow:()=>fireArrow(),cycleArrow:()=>cycleArrow(),codex:()=>showCodex('menu'),settings:()=>showSettings('menu'),hide:()=>showHideout(),plan:()=>showPlan(),META:()=>META,PREF:()=>PREF,stepSound:(s)=>stepSound(P.x,P.y,s)},trOn:()=>{TRON=true},trRec:()=>[...TRREC],render:()=>render(),PROF,nextStep:()=>nextStep(),story:{spawnRival:()=>spawnRival(),setupEnvoy:()=>setupEnvoy()},skipLore:()=>{SKIPLORE=true},art:()=>({houndSet,xunit:(t,ti,k)=>{const v=UNITX[ti][t].find(o=>o.k===k),key='x_'+t+'_'+ti+'_'+k;if(!SPR[key])buildCharSprites(key,v.f(ti),false,0,true,v.gob?paintGoblinS:null);return key},unit:(t,ti,v)=>{const key=`u_${t}_${ti}_${v}`;if(!SPR[key])buildCharSprites(key,unitSpec(t,ti,v),false,t==='boss'?1.4:0,true);return key},SPR,heroSprites,CHARS,FIRE,COIN,GEM,CHEST,CRIT,PURSE,NC,mkC,quantC}),AU,SFX,musPlay,hit:()=>tryHit(),icon:()=>{const set=heroSprites(0,CHARS[0].c),sp=set.d[0],c=mkC(256,256),x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const sky=['#06062a','#0c0c3a','#16124c','#221a5c','#34226a'];sky.forEach((col,i)=>{x.fillStyle=col;x.fillRect(0,i*36,256,256-i*36)});
  let sd=7;const rn=()=>((sd=(sd*1664525+1013904223)>>>0)/4294967296);for(let i=0;i<40;i++){x.fillStyle=rn()<0.3?'#f8e8c0':'#fcfcfc';const s2=rn()<0.2?4:2;x.fillRect(rn()*256|0,rn()*150|0,s2,s2)}
  x.fillStyle='#e8e4c8';x.beginPath();x.arc(200,52,26,0,7);x.fill();x.fillStyle='#0c0c3a';x.beginPath();x.arc(212,44,23,0,7);x.fill();
  x.fillStyle='#1a1636';x.beginPath();x.moveTo(0,190);for(let X=0;X<=256;X+=16)x.lineTo(X,170-Math.abs(Math.sin(X*0.05))*30);x.lineTo(256,256);x.lineTo(0,256);x.fill();
  x.fillStyle='#2e6a22';x.fillRect(0,206,256,50);x.fillStyle='#3c8a2c';for(let i=0;i<256;i+=8)x.fillRect(i+(i%16?0:4),206,4,4);
  x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(128,226,58,12,0,0,7);x.fill();
  const k=7,w=sp.width*k,h=sp.height*k;x.drawImage(sp,128-w/2|0,230-h,w,h);
  const C=COIN[0];x.drawImage(C,44,206,C.width*6,C.height*6);x.drawImage(C,182,214,C.width*5,C.height*5);
  x.fillStyle='#000';x.fillRect(0,0,256,8);x.fillRect(0,248,256,8);x.fillRect(0,0,8,256);x.fillRect(248,0,8,256);x.fillStyle='#f8d878';x.fillRect(8,8,240,3);x.fillRect(8,8,3,240);x.fillStyle='#8a6a2a';x.fillRect(8,245,240,3);x.fillRect(245,8,3,240);
  return c.toDataURL()},get G(){return G},get N(){return N},get P(){return P},get mode(){return mode},startRun,endNight,update,showShop,gameOver,setMode:m=>{mode=m},get TR(){return TR},skipTR:()=>{if(TR){const cb=TR.cb;TR=null;cb&&cb()}}};
// boot
function fontUnit(){const d=window.devicePixelRatio||1,dev=Math.max(1,Math.round(2*d)),uu=dev/d;document.documentElement.style.setProperty('--u',uu+'px');document.documentElement.style.setProperty('--h1k',innerWidth<620?24:innerWidth<1000?32:40)}
addEventListener('resize',fontUnit);fontUnit();
resize();initGfx();
(document.fonts&&document.fonts.load?document.fonts.load('8px Pyl'):Promise.resolve()).catch(()=>{}).then(()=>{setupDemo();showTitle();requestAnimationFrame(frame)});

function showAch(){show(`<div class="pn"><h2>Achievements</h2><p class="sub">${Object.keys(ACHV).length}/${ACH.length}</p><div class="achs">${ACH.map(a=>`<div class="achv ${ACHV[a.id]?'on':''}"><b>${a.n}</b><span>${a.d}</span>${a.unlock?`<i>${ACHV[a.id]?'Unlocked':'Unlocks'}: ${a.unlock}</i>`:''}</div>`).join('')}</div><div class="row" style="margin-top:12px"><button class="btn pri" data-a="menu">Back</button></div></div>`)}
function showTutDone(){const first=!META.tutDone,t=G.tutTime||0,best=META.tutBest?Math.min(META.tutBest,t||META.tutBest):t;G.tut=0;META.tutDone=1;META.intro=1;if(t)META.tutBest=best;if(first)META.marks=(META.marks||0)+2;LS.set('hf-meta',META);const mm=v=>Math.floor(v/60)+':'+String(v%60).padStart(2,'0');
 show(`<div class="pn nar lore"><p class="kick">${L2('Night zero','Noc zerowa')}</p><h2>${L2('Practice night complete','Noc próbna ukończona')}</h2><div class="speaker">${portraitImg('fence',80)}<p>${L2('"Not bad. You can walk, hide, lift a purse and crack a lock. Now do it twelve nights in a row, with hounds."','„Nieźle. Umiesz chodzić, chować się, zwinąć sakiewkę i otworzyć zamek. Teraz zrób to dwanaście nocy z rzędu, z psami.”')}</p></div><p class="best">${t?L2('Your time','Twój czas')+': '+mm(t)+(best&&best<t?' · '+L2('best','rekord')+' '+mm(best):t<=75?' · '+L2('quick hands!','szybkie ręce!'):''):''}${first?' · '+L2('+2 Hollow Hand marks for the hideout','+2 znaki Pustej Dłoni do kryjówki'):''}</p>${controlsHtml()}<div class="row" style="margin-top:14px"><button class="btn pri" data-a="chars">${L2('New heist','Nowy skok')}</button><button class="btn" data-a="menu">${L2('Main menu','Menu główne')}</button></div></div>`)}
