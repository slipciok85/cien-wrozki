// Heist Fever: Last Light (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= UI: menus, the hand, cash out, the shop
const hideOv=()=>{ov.className='hid';ov.innerHTML=''};
function showOv(html,cls){ov.className=cls||'';ov.innerHTML=html;const f=ov.querySelector('.fx[data-def]')||focusables()[0];if(f&&usingPad)setFoc(f)}
const btn=(t,act,o)=>`<button class="btn fx ${o&&o.cls||''}" data-act="${act}" ${o&&o.pad?`data-pad="${o.pad}"`:''} ${o&&o.dis?'disabled':''} ${o&&o.def?'data-def':''}>${t}</button>`;
let ACTS={};ov.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;auInit();const f=ACTS[b.dataset.act];if(f){sfx('menu');f(b.dataset.arg,b)}});
const suitTag=s=>`<b style="color:${SUITS[s].c}">${SUITS[s].s}</b>`;
const heroImg=i=>{const set=heroSprites(HEROES[i].ci,CHARS[HEROES[i].ci].c);return set.d[0].toDataURL()};

// ---------- title
function showMenu(){mode='menu';G=null;P=null;musPlay('title');
 ACTS={play:showHeroes,howto:showHowto,settings:()=>showSettings(showMenu),quit:()=>window.close()};
 showOv(`<div class="title"><h1>HEIST FEVER</h1><h2>${T('sub')}</h2><p>${T('tag')}</p>
 <div class="col">${btn(T('play'),'play',{def:1})}${btn(T('howto'),'howto')}${btn(T('settings'),'settings')}${navigator.userAgent.includes('Electron')?btn(T('quit'),'quit'):''}</div>
 ${SAVE.best?`<p class="mut">${T('best')}: ${T('ante')} ${SAVE.best} · ${fmtN(SAVE.bestScore)}</p>`:''}<p class="mut small">${T('ctrl')}</p></div>`,'clear')}
function showHowto(){ACTS={back:()=>G?showPause():showMenu()};
 showOv(`<div class="pn"><h3>${T('howto')}</h3><div class="howto">${HOWTO.map(h=>`<div><b>${esc(L([h[0],h[1]]))}</b><p>${esc(L([h[2],h[3]]))}</p></div>`).join('')}</div><p class="mut small">${T('ctrl')}</p>${btn(T('back'),'back',{def:1,pad:'b'})}</div>`)}
function showSettings(back){const o=v=>v?T('on'):T('off');
 ACTS={mus:()=>{auToggleMusic();SAVE.music=AU.musicOn?1:0;save();showSettings(back)},sfx:()=>{auToggleSfx();SAVE.sfx=AU.sfxOn?1:0;save();showSettings(back)},
  lang:()=>{LANG=LANG==='pl'?'en':'pl';SAVE.lang=LANG;save();showSettings(back)},shake:()=>{SAVE.shake=SAVE.shake?0:1;save();showSettings(back)},full:()=>{toggleFull();setTimeout(()=>showSettings(back),200)},back};
 showOv(`<div class="pn narrow"><h3>${T('settings')}</h3><div class="col">
 ${btn(T('music')+': '+o(AU.musicOn),'mus',{def:1})}${btn(T('sfx')+': '+o(AU.sfxOn),'sfx')}${btn(T('lang')+': '+(LANG==='pl'?'Polski':'English'),'lang')}
 ${btn(T('shake')+': '+o(SAVE.shake),'shake')}${btn(T('full')+': '+o(!!document.fullscreenElement),'full')}${btn(T('back'),'back')}</div></div>`)}
function toggleFull(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(e){}}

// ---------- hero select
function showHeroes(){mode='hero';ACTS={pick:i=>{newRun(+i);showBlindSelect()},back:showMenu};
 showOv(`<div class="pn wide"><h3>${T('chooseHero')}</h3><div class="heroes">${HEROES.map((h,i)=>`<button class="hero fx" data-act="pick" data-arg="${i}" ${i===0?'data-def':''}>
 <img class="pix" src="${heroImg(i)}"><b>${esc(L(h.n))}</b><small class="mut">${esc(L(h.t))}</small>
 <span>${suitTag(WEAP[h.w].suit)} ${esc(L(WEAP[h.w].n))}</span><small>${esc(L(h.p))}</small></button>`).join('')}</div>${btn(T('back'),'back',{pad:'b'})}</div>`)}

// ---------- blind select
function showBlindSelect(){mode='blind';const tag=G.blind<2;
 ACTS={start:startBlind,skip:skipBlind,menu:showPause};
 const col=(i)=>{const B0=BLINDS[i],cur=i===G.blind,done=i<G.blind,r=i===2?G.anteRule:null;
  return `<div class="blind ${cur?'cur':''} ${done?'done':''}" style="--bc:${B0.c}"><h4>${L(B0.n)}</h4>
  <p class="mut">${T('target')}</p><p class="big">${fmtN(Math.round(anteBase(G.ante)*B0.k))}</p><p>${T('reward')}: <b class="gold">$${B0.pay}</b></p>
  ${r?`<div class="rule"><b>${esc(L(r.n))}</b><small>${esc(L(r.d))}</small></div>`:''}
  ${cur?btn(T('start'),'start',{def:1,pad:'x'})+(tag?btn(T('skip'),'skip',{cls:'ghost',pad:'y'})+`<small class="mut">${T('skipFor')}</small>`:''):''}</div>`};
 showOv(`<div class="pn wide"><h3>${T('ante')} ${G.ante}${G.ante<=8?' / 8':''} · <span class="gold">$${G.gold}</span></h3><div class="blinds">${col(0)}${col(1)}${col(2)}</div>${runInfo()}</div>`)}
function skipBlind(){const t=pickR(TAGS);
 if(t.id==='cash')G.gold+=8;else if(t.id==='joker')G.freeJoker=true;else{let bi=0;G.played.forEach((n,i)=>{if(n>G.played[bi])bi=i});G.hl[bi]+=2}
 banner(T('tagGot')+': '+L(t.n),L(t.d),2.5);sfx('card');G.blind++;showOv(`<div class="pn narrow"><h3>${T('tagGot')}: ${esc(L(t.n))}</h3><p>${esc(L(t.d))}</p>${btn('OK','ok',{def:1,pad:'x'})}</div>`);ACTS={ok:showBlindSelect}}
function runInfo(){return `<details class="info"><summary class="fx">${T('handLv')} · ${T('deck')} (${G.deck.length})</summary><div class="hl">${HANDS.map((h,i)=>{const b=handBase(i);
 return `<div><span>${esc(L(h.n))}</span><i>${T('lv')} ${G.hl[i]}</i><b class="c">${b.chips}</b>×<b class="m">${b.mult}</b><small class="mut">${G.played[i]} ${T('played')}</small></div>`}).join('')}</div>
 <p>${[0,1,2,3].map(s=>suitTag(s)+' '+G.deck.filter(c=>c.s===s).length).join(' · ')}</p></details>`}

// ---------- the hand (level up)
let SEL=new Set(),SORT='r',ANIM=null;
function openHand(){if(mode!=='play'||G.pending<=0)return;mode='hand';shockwave();SEL=new Set();renderHand()}
function handCards(){const cs=G.hand.map(cardById).filter(Boolean);return cs.sort(SORT==='r'?(a,b)=>b.r-a.r||a.s-b.s:(a,b)=>a.s-b.s||b.r-a.r)}
function renderHand(){const cs=handCards(),sel=cs.filter(c=>SEL.has(c.id));let pv='';
 if(sel.length){const x=scoreHand(sel);pv=`<div class="pv"><b>${esc(L(HANDS[x.h].n))}</b> <i>${T('lv')} ${G.hl[x.h]}</i><div class="cm"><b class="c">${x.chips}</b>×<b class="m">${x.mult}</b></div>
  <div class="gain">${Object.entries(x.lv).map(([w,n])=>`<span><img class="pix" src="${iconUrl(WEAP[w].ico)}">${esc(L(WEAP[w].n))} <b>${G.w[w]?G.w[w]+' → '+(G.w[w]+n):'NEW → '+n}</b></span>`).join('')||`<span class="mut">—</span>`}</div></div>`}
 else pv=`<div class="pv"><span class="mut">${T('select')}</span></div>`;
 ACTS={card:id=>{id=+id;if(SEL.has(id))SEL.delete(id);else if(SEL.size<5)SEL.add(id);sfx('card');renderHand()},play:playHand,disc:discardSel,sort:()=>{SORT=SORT==='r'?'s':'r';renderHand()}};
 const foc=ov.querySelector('.fx.foc'),fid=foc&&foc.dataset.arg;
 showOv(`<div class="pn hand"><h3>${G.opening?T('opening'):T('lvup')} ${G.pending>1?'<span class="mut">×'+G.pending+'</span>':''} <span class="mut small">· ${T('lv')} ${G.lvl}</span></h3>${pv}
 <div class="cards">${cs.map((c,i)=>`<button class="cardb fx ${SEL.has(c.id)?'sel':''}" data-act="card" data-arg="${c.id}"><small class="key">${i+1}</small>${cardHtml(c)}</button>`).join('')}</div>
 <div class="row">${btn(T('playH'),'play',{dis:!SEL.size,pad:'x',cls:'go'})}${btn(T('discard')+' ('+G.disc+')','disc',{dis:!SEL.size||G.disc<=0,pad:'y',cls:'red'})}${btn(SORT==='r'?T('sortS'):T('sortR'),'sort',{pad:'lb',cls:'ghost'})}</div>
 <p class="mut small">${T('gains')}: ${[0,1,2,3].map(s=>suitTag(s)+' '+esc(L(WEAP[SUITS[s].w].n))+' '+(G.w[SUITS[s].w]||0)).join(' · ')}</p></div>`,'clear handov');
 if(fid){const e=ov.querySelector(`.fx[data-arg="${fid}"]`);if(e)setFoc(e)}else if(usingPad){const e=ov.querySelector('.cardb');if(e)setFoc(e)}}
function discardSel(){if(!SEL.size||G.disc<=0)return;G.disc--;G.hand=G.hand.filter(id=>!SEL.has(id));SEL=new Set();drawUp();sfx('card');renderHand()}
function playHand(){if(!SEL.size||ANIM)return;const cs=G.hand.map(cardById).filter(c=>SEL.has(c.id)),x=scoreHand(cs);
 G.played[x.h]++;if(x.h>G.best)G.best=x.h;
 // the scoring show
 const tok={};ANIM=tok;ACTS={skip:()=>finish()};
 showOv(`<div class="pn hand" data-act="skip"><h3>${esc(L(HANDS[x.h].n))} <i class="mut">${T('lv')} ${G.hl[x.h]}</i></h3>
 <div class="cards played">${cs.map(c=>`<div class="cardb ${x.scoring.includes(c)?'scr':'dim'}" data-cid="${c.id}"><span class="pop"></span>${cardHtml(c)}</div>`).join('')}</div>
 <div class="cm big2"><b class="c" id="pc">${handBase(x.h).chips}</b>×<b class="m" id="pm">${handBase(x.h).mult}</b></div></div>`,'clear handov');
 let i=0;const step=()=>{if(ANIM!==tok)return;const s=x.steps[i++];if(!s){$('#pc').textContent=x.chips;$('#pm').textContent=x.mult;sfx('mult',8);setTimeout(()=>ANIM===tok&&finish(),650);return}
  const el=ov.querySelector(`[data-cid="${s.id}"] .pop`);if(el){el.textContent=s.t;el.style.color=s.col;el.parentElement.classList.add('hit')}sfx('mult',i);setTimeout(step,170)};setTimeout(step,250);
 function finish(){if(ANIM!==tok)return;ANIM=null;
  applyHand(x);G.opening=false;if(G.pending>0)renderHand();else{mode='play';hideOv();resumeField()}}}
function applyHand(x){G.opening=false;G.chips+=x.chips;G.mult+=x.mult;if(x.gold)G.gold+=x.gold;if(x.heal)P.hp=Math.min(P.st.hp,P.hp+x.heal);
 for(const w in x.lv){const was=G.w[w]||0;G.w[w]=was+x.lv[w];if(w==='aura')P.hp=Math.min(P.st.hp,P.hp+x.lv[w]*0.5)}
 if(x.broke.length){G.deck=G.deck.filter(c=>!x.broke.includes(c.id))}
 G.hand=G.hand.filter(id=>!SEL.has(id));SEL=new Set();drawUp();G.pending--;recalc();
 floatTxt(P.x,P.y-36,'+'+x.chips+' × +'+x.mult,'#f8d878');sfx('cash',5)}

// ---------- cash out
function showCash(){ACTS={cash:afterBlind};
 showOv(`<div class="pn narrow"><h3 class="ok">${T('cleared')}</h3><p class="mut">${T('score')}: <b>${fmtN(score())}</b> / ${fmtN(G.target)}</p>
 <div class="lines">${G.cashLines.map(([a,b])=>`<div><span>${a}</span><b class="gold">+$${b}</b></div>`).join('')}</div>
 ${btn(T('cash')+' $'+G.cashTotal,'cash',{def:1,pad:'x',cls:'go'})}</div>`)}

// ---------- shop
function genOffer(){const q=Math.random();
 if(q<0.6){const own=new Set(G.jokers.map(j=>j.id)),r=Math.random(),rar=r<0.68?0:r<0.94?1:2;let pool=JOKERS.filter(j=>j.rar===rar&&!own.has(j.id));if(!pool.length)pool=JOKERS.filter(j=>!own.has(j.id));if(pool.length)return{t:'joker',id:pickR(pool).id}}
 if(q<0.85){const c=pickR(CONSTEL);return{t:'const',id:c.id,hand:c.hand}}
 return{t:'sigil',id:pickR(SIGILS).id}}
function offerCost(o){return o.free?0:o.t==='joker'?JI[o.id].cost:o.t==='const'?3:SIGILS.find(s=>s.id===o.id).cost}
const rerollCost=()=>5+G.rerolls;
function showShop(){mode='shop';
 if(!G.shopOffers){G.shopOffers=[genOffer(),genOffer()];if(G.freeJoker){const own=new Set(G.jokers.map(j=>j.id)),pool=JOKERS.filter(j=>!own.has(j.id));if(pool.length)G.shopOffers[0]={t:'joker',id:pickR(pool).id,free:1};G.freeJoker=false}G.packBought=false;G.potBought=false}
 const off=G.shopOffers.map((o,i)=>{if(o.sold)return `<div class="offer sold"></div>`;const c=offerCost(o);let body;
  if(o.t==='joker')body=jokerHtml(o.id);
  else if(o.t==='const'){const C=CONSTEL[o.hand],H=HANDS[o.hand];body=`<div class="joker cst"><img class="pix" src="${iconUrl('star')}"><b>${esc(L(C.n))}</b><small>${esc(L(H.n))}: ${T('lv')} ${G.hl[o.hand]} → ${G.hl[o.hand]+1}<br><b class="c">+${H.up[0]}</b> <b class="m">+${H.up[1]}</b></small></div>`}
  else{const S=SIGILS.find(s=>s.id===o.id);body=`<div class="joker sig"><img class="pix" src="${iconUrl(S.ico)}"><b>${esc(L(S.n))}</b><small>${esc(L(S.d))}</small></div>`}
  return `<div class="offer">${body}${btn(c?T('buy')+' $'+c:T('free'),'buy',{dis:G.gold<c,cls:'go'}).replace('data-act="buy"','data-act="buy" data-arg="'+i+'"')}</div>`}).join('');
 ACTS={buy:i=>buyOffer(+i),reroll:()=>{if(G.gold<rerollCost())return sfx('deny');G.gold-=rerollCost();G.rerolls++;G.shopOffers=[genOffer(),genOffer()];sfx('card');showShop()},
  pack:openPack,pot:()=>{if(G.gold<3)return;G.gold-=3;G.potBought=true;P.hp=Math.min(P.st.hp,P.hp+5);sfx('pick');showShop()},
  sell:i=>{const j=G.jokers[+i];G.gold+=Math.floor(JI[j.id].cost/2);G.jokers.splice(+i,1);recalc();sfx('cash',3);showShop()},next:showBlindSelect};
 showOv(`<div class="pn wide shop"><h3>${T('shop')} · <span class="gold">$${G.gold}</span> <span class="mut small">♥ ${Math.ceil(P.hp)}/${P.st.hp}</span></h3>
 <div class="offers">${off}
  <div class="offer"><div class="joker pack"><img class="pix" src="${iconUrl('book')}"><b>${T('pack')}</b><small>${T('packD')}</small></div>${btn(G.packBought?'—':T('buy')+' $4','pack',{dis:G.packBought||G.gold<4,cls:'go'})}</div>
  <div class="offer"><div class="joker pot"><img class="pix" src="${iconUrl('flask')}"><b>${T('potion')}</b><small>${T('potionD')}</small></div>${btn(G.potBought?'—':T('buy')+' $3','pot',{dis:G.potBought||G.gold<3||P.hp>=P.st.hp,cls:'go'})}</div></div>
 <div class="row">${btn(T('reroll')+' $'+rerollCost(),'reroll',{dis:G.gold<rerollCost(),pad:'y'})}${btn(T('next')+' →','next',{def:1,pad:'x',cls:'go'})}</div>
 <h4>${T('jokers')} ${G.jokers.length}/5</h4><div class="offers own">${G.jokers.map((j,i)=>`<div class="offer">${jokerHtml(j.id)}${btn(T('sell')+' $'+Math.floor(JI[j.id].cost/2),'sell',{cls:'ghost'}).replace('data-act="sell"','data-act="sell" data-arg="'+i+'"')}</div>`).join('')||`<p class="mut">${T('empty')}</p>`}</div>
 ${runInfo()}</div>`)}
function buyOffer(i){const o=G.shopOffers[i],c=offerCost(o);if(!o||o.sold)return;if(G.gold<c){sfx('deny');return}
 if(o.t==='joker'){if(G.jokers.length>=5){sfx('deny');banner(T('full5'),'',1.5);return}G.jokers.push({id:o.id});recalc()}
 else if(o.t==='const')G.hl[o.hand]++;
 else applySigil(o.id);
 G.gold-=c;o.sold=1;sfx('buy');showShop()}
function applySigil(id){const S=SIGILS.find(s=>s.id===id),D=G.deck,rc=n=>shuffle(D.slice()).slice(0,n);
 if(id==='shears'){D.sort((a,b)=>a.r-b.r);D.splice(0,Math.min(3,Math.max(0,D.length-20)))}
 else if(id==='gild')rc(3).forEach(c=>c.e='gild');else if(id==='forge')rc(2).forEach(c=>c.e='steel');else if(id==='glass')rc(2).forEach(c=>c.e='glass');
 else if(id==='aces'){D.push(mkCard(14,rint(0,3)),mkCard(14,rint(0,3)))}
 else if(S.suit!==undefined)shuffle(D.filter(c=>c.s!==S.suit)).slice(0,4).forEach(c=>c.s=S.suit)}
function openPack(){if(G.gold<4||G.packBought)return;G.gold-=4;G.packBought=true;sfx('buy');
 const cs=[0,1,2].map(()=>mkCard(rint(2,14),rint(0,3),Math.random()<0.65?pickR(Object.keys(ENH)):null));
 ACTS={take:id=>{G.deck.push(cs.find(c=>c.id===+id));sfx('card');showShop()},skip:showShop};
 showOv(`<div class="pn narrow"><h3>${T('pick')}</h3><div class="cards">${cs.map(c=>`<button class="cardb fx" data-act="take" data-arg="${c.id}">${cardHtml(c)}${c.e?`<small>${esc(L(ENH[c.e].d))}</small>`:''}</button>`).join('')}</div>${btn(T('skip'),'skip',{pad:'y',cls:'ghost'})}</div>`)}

// ---------- pause, game over, victory
function pauseGame(){if(mode!=='play')return;mode='pause';showPause()}
function showPause(){mode='pause';ACTS={res:()=>{mode='play';hideOv()},set:()=>showSettings(showPause),how:showHowto,quit:()=>{gameOver(true)}};
 showOv(`<div class="pn"><h3>${T('paused')}</h3><div class="row">${btn(T('resume'),'res',{def:1,pad:'x',cls:'go'})}${btn(T('settings'),'set')}${btn(T('howto'),'how')}${btn(T('quitRun'),'quit',{cls:'red'})}</div>
 <h4>${T('jokers')}</h4><div class="offers own">${G.jokers.map(j=>`<div class="offer">${jokerHtml(j.id)}</div>`).join('')||`<p class="mut">${T('empty')}</p>`}</div>${runInfo()}</div>`)}
function endStats(){const t=Math.floor(G.time);return `<div class="lines"><div><span>${T('reached')}</span><b>${G.ante}</b></div><div><span>${T('kills')}</span><b>${fmtN(G.kills)}</b></div>
 <div><span>${T('bestHand')}</span><b>${G.best>=0?esc(L(HANDS[G.best].n)):'—'}</b></div><div><span>${T('streak')}</span><b>${P.bestStreak}</b></div><div><span>${T('time')}</span><b>${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}</b></div></div>`}
function record(){const rec=G.ante>SAVE.best||(G.ante===SAVE.best&&score()>SAVE.bestScore);if(rec){SAVE.best=G.ante;SAVE.bestScore=score()}save();return rec}
function gameOver(quit){mode='over';const rec=record();musPlay('over');if(!quit)sfx('sting');ACTS={again:showHeroes,menu:showMenu};
 showOv(`<div class="pn narrow"><h3 class="bad">${T('dead')}</h3>${rec?`<p class="gold">${T('newRec')}</p>`:''}${endStats()}<div class="row">${btn(T('again'),'again',{def:1,pad:'x',cls:'go'})}${btn(T('menu'),'menu')}</div></div>`)}
function victory(){mode='over';SAVE.wins++;record();musPlay('win');sfx('fanfare');
 ACTS={endless:()=>{G.endless=true;G.ante++;G.blind=0;newAnte();G.shopOffers=null;showShop()},menu:showMenu};
 showOv(`<div class="pn narrow"><h3 class="ok">${T('won')}</h3><p>${T('wonD')}</p>${endStats()}<div class="row">${btn(T('endless'),'endless',{def:1,pad:'x',cls:'go'})}${btn(T('menu'),'menu')}</div></div>`)}

// ---------- keys
function onKey(e){const k=e.code;
 if(k==='KeyF'&&mode!=='hand'){toggleFull();return}if(k==='KeyM'){auToggleMusic();SAVE.music=AU.musicOn?1:0;save();return}
 if(mode==='play'){if(k==='Escape'||k==='KeyP')pauseGame();else if(k==='Space'){e.preventDefault&&e.preventDefault();tryDash()}else if(k==='KeyE')pickPress();else if(k==='KeyQ')useSmoke();return}
 if(k==='Escape'||k==='Backspace'){if(mode==='pause'){mode='play';hideOv()}else{const b=ov.querySelector('[data-act="back"]');if(b)b.click()}return}
 if(mode==='hand'&&!ANIM){if(/^Digit[1-9]$/.test(k)){const cs=handCards(),c=cs[+k.slice(5)-1];if(c)ACTS.card(c.id);return}
  if(k==='KeyD'){discardSel();return}if(k==='KeyS'){ACTS.sort();return}if(k==='Enter'&&!ov.querySelector('.fx.foc')){playHand();return}}
 if(mode==='hand'&&ANIM&&(k==='Enter'||k==='Space')){ACTS.skip&&ACTS.skip();return}
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)&&!ov.classList.contains('hid')){e.preventDefault&&e.preventDefault();usingPad=true;navFocus(k);return}
 if((k==='Enter'||k==='Space')&&!ov.classList.contains('hid')){const f=ov.querySelector('.fx.foc');if(f){e.preventDefault&&e.preventDefault();f.click()}}}
function pollPlayPad(){if(!PAD||mode!=='play')return;const b=PAD.buttons.map(x=>x&&x.pressed);
 if(b[0]&&!padPrev[0])tryDash();if(b[2]&&!padPrev[2])pickPress();if(b[3]&&!padPrev[3])useSmoke()}

// ---------- loop
let last=performance.now();
function frame(now){const dt=Math.min(1/30,(now-last)/1000);last=now;
 const prev=padPrev;pollPad();if(PAD){const keep=padPrev;padPrev=prev;pollPlayPad();padPrev=keep}
 if(mode==='play')update(dt);else TIME+=dt*0.25;
 try{draw()}catch(err){console.error(err)}requestAnimationFrame(frame)}
function boot(){resize();initSprites();if(!SAVE.music)AU.musicOn=false;if(!SAVE.sfx)AU.sfxOn=false;showMenu();requestAnimationFrame(frame)}
document.fonts&&document.fonts.load?document.fonts.load('8px Pyl').then(boot,boot):boot();
if(/[?&]dev\b/.test(location.search))window.HF={update,draw,applyHand,scoreHand,evalHand,handCards,afterBlind,buyOffer,set SEL(v){SEL=v},get SEL(){return SEL},set mode(v){mode=v},get mode(){return mode},get CHESTS(){return CHESTS},get BLINDS(){return BLINDS},get G(){return G},get P(){return P},get E(){return E},gainXp,startBlind,endBlind,spawnFoe,placeChest,score,showShop,useSmoke,tryDash,pickPress,beatInfo,set T(v){G.T=v}};
