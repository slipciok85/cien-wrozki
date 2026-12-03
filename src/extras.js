// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Extras: seasons, puddle reflections, story cutscenes, the codex, settings (key remapping, accessibility,
// low graphics), tension music, positional sound and footstep surfaces
// ---------- preferences
PREF.keys=PREF.keys||{};
const KB0={up:'KeyW',down:'KeyS',left:'KeyA',right:'KeyD',sneak:'ShiftLeft',sneakT:'KeyC',dash:'Space',hit:'KeyE',arrow:'KeyQ',cycle:'KeyR',ace:'KeyG',pause:'KeyP'};
const KBN={up:['Move up','Ruch w górę'],down:['Move down','Ruch w dół'],left:['Move left','Ruch w lewo'],right:['Move right','Ruch w prawo'],sneak:['Sneak (hold)','Skradanie (przytrzymaj)'],sneakT:['Sneak (toggle)','Skradanie (przełącz)'],dash:['Dodge','Unik'],hit:['Hit / interact','Cios / akcja'],arrow:['Fire arrow','Strzał z łuku'],cycle:['Switch arrow','Zmiana strzały'],ace:["Use the night's ace",'Użyj asa w rękawie'],pause:['Pause','Pauza']};
const keyOf=a=>(PREF.keys&&PREF.keys[a])||KB0[a];
const kd=a=>!!keys[keyOf(a)];
function keyName(a){const c=keyOf(a)||'';return c.replace(/^Key|^Digit/,'').replace(/Left$|Right$/,'').replace('Arrow','↑').replace('Space',L2('Space','Spacja'))}
let REMAP=null;
addEventListener('keydown',e=>{if(!REMAP)return;e.preventDefault();e.stopImmediatePropagation();if(e.code!=='Escape'){PREF.keys[REMAP]=e.code;LS.set('hf-pref',PREF)}REMAP=null;showSettings(SETBACK)},true);
// ---------- accessibility
const CB={alert:'213,94,0',sus:'240,228,66',calm:'255,255,255'};
function coneCol(al,su){if(PREF.cb)return al?CB.alert:su?CB.sus:CB.calm;return al?'248,56,0':su?'248,184,0':'252,224,168'}
function cbHex(c){if(!PREF.cb)return c;return c==='#f83800'?'#d55e00':c==='#f8b800'?'#f0e442':c==='#0078f8'?'#56b4e9':c}
// ---------- seasons
const SEASONS=[{n:['Late autumn','Późna jesień']},{n:['Deep winter','Głęboka zima']},{n:['The first thaw','Pierwsza odwilż']}];
const seasonOf=w=>w<=4?0:w<=8?1:2;
function seasonWeather(w){if(w<=1||G.tut)return null;if(typeof pmod==='function'){if(pmod('day'))return 'clear';if(pmod('weather')&&R()<0.75)return pick(['fog','rain'])}
 const s2=seasonOf(w);if(s2===0)return pick(['clear','rain','fog','wind','wind']);if(s2===1)return R()<0.55?'snow':pick(['clear','fog','wind']);return pick(['clear','rain','rain','fog','clear'])}
function seasonLeaf(){const s2=N?seasonOf(G.wave):0;if(s2===1)return pick(['#e8f0fc','#c8d4e8']);if(s2===2)return pick(['#f8a4c0','#fcfcfc','#f8b8f8','#8cd050']);return null}
function snowCap(c){if(!c||!c.width)return;const x=c.getContext('2d'),w=c.width,h=c.height,id=x.getImageData(0,0,w,h),d=id.data;for(let X=0;X<w;X++){for(let Y=0;Y<h-2;Y++){if(d[(Y*w+X)*4+3]>200){const t=1+((X*7)%3===0?1:0);for(let k=0;k<t+1;k++){const i=((Y+k)*w+X)*4;if(d[i+3]<200)break;const c2=k<t?[240,244,252]:[200,212,232];d[i]=c2[0];d[i+1]=c2[1];d[i+2]=c2[2]}break}}}x.putImageData(id,0,0)}
function seasonNight(){const s2=seasonOf(G.wave);N.season=s2;if(PREF.low&&N.tufts)N.tufts.length=Math.min(N.tufts.length,140);
 const f=N.floorCv&&N.floorCv.getContext('2d');if(!f)return;const FW=N.floorCv.width,FH=N.floorCv.height,F=(c,x,y,w,h)=>{f.fillStyle=c;f.fillRect(x|0,y|0,w,h)};
 if(s2===0){const pal=['#d87818','#a0480c','#f8c050','#8c3c10','#c86020'];for(let i=0;i<900;i++){const x=R()*FW,y=R()*FH;F(pick(pal),x,y,R()<0.5?2:1,R()<0.5?1:2)}
  for(const o of N.obs)if(o.tree){for(let i=0;i<40;i++){const a=R()*TAU,r=R()*40;F(pick(pal),o.x/2+o.w/4+Math.cos(a)*r,o.y/2+o.h/4+Math.sin(a)*r*0.7,2,1)}if(!o.autumn&&!o.apple&&R()<0.5){o.autumn=true;o.spr=paintObstacle(o,N.ti)}}}
 else if(s2===1){for(let i=0;i<34;i++){const cx=R()*FW,cy=R()*FH,r=8+R()*26;for(let k=0;k<r*5;k++){const a=R()*TAU,d=Math.sqrt(R())*r;F(R()<0.6?'rgba(236,242,252,.55)':'rgba(200,212,232,.5)',cx+Math.cos(a)*d,cy+Math.sin(a)*d*0.6,2,1)}}
  for(let i=0;i<1400;i++)F('rgba(240,246,255,.6)',R()*FW,R()*FH,1,1);
  for(const o of N.obs)if(o.spr&&o.spr.c)snowCap(o.spr.c);for(const B of N.buildings||[])if(B.roof)snowCap(B.roof.c||B.roof);
  if(N.weather!=='rain')for(const p of N.puddles||[])p.ice=1}
 else{const pal=['#f8a4c0','#f8d878','#fcfcfc','#b8b8f8','#f878f8'];for(let i=0;i<520;i++){const x=R()*FW,y=R()*FH;F('#3c9a2c',x,y+1,1,1);F(pick(pal),x,y,1,1);if(R()<0.3)F(pick(pal),x+1,y,1,1)}}}
// ---------- puddle reflections (and ice)
function reflectPuddles(){if(PREF.low||NESF||!N.puddles)return;const x0=cam.x-80,x1=cam.x+VWW*2+80,y0=cam.y-80,y1=cam.y+VHH*2+120;
 const ents=[];if(P&&!P.inHide)ents.push({img:heroImg(P.face,P.anim,P.moving,P.sneak),x:P.x,y:P.y,foot:60});
 for(const g of N.guards){if(g.type==='eye'||g.type==='dog'||g.ko>0||g.sleep>0||g.trip>0)continue;const set=SPR[g.skin]||SPR[g.type];if(!set||!set.d)continue;const big=g.boss,k=dirKey(g.dir),fr=charFrame(g,g.mv,big?12:9);ents.push({img:set[k][fr],x:g.x,y:g.y,foot:set[k][fr].height*2-6})}
 for(const c of N.crowd||[]){const set=citSet(c.sk);ents.push({img:set[dirKey(c.face)][c.moving?[1,0,3,0][Math.floor(c.anim/9)%4]:0],x:c.x,y:c.y,foot:60})}
 for(const p of N.puddles){if(p.x<x0||p.x>x1||p.y<y0||p.y>y1)continue;const X=E2(p.x),Y=E2(p.y);
  if(p.ice){s.fillStyle='rgba(214,228,248,.55)';s.beginPath();s.ellipse(X,Y,p.rx,p.ry,0,0,TAU);s.fill();s.strokeStyle='rgba(255,255,255,.7)';s.lineWidth=1;s.beginPath();s.moveTo(X-p.rx*0.5,Y-2);s.lineTo(X,Y+1);s.lineTo(X+p.rx*0.4,Y-3);s.moveTo(X,Y+1);s.lineTo(X+2,Y+p.ry*0.6);s.stroke();continue}
  s.save();s.beginPath();s.ellipse(X,Y,p.rx,p.ry,0,0,TAU);s.clip();s.fillStyle='rgba(6,12,30,.42)';s.fillRect(X-p.rx,Y-p.ry,p.rx*2,p.ry*2);
  s.globalCompositeOperation='lighter';for(const t of N.torches){if(t.out!==0||t.y>p.y||p.y-t.y>280||Math.abs(t.x-p.x)>p.rx+60)continue;const im=glowSpr(16,'255,170,80'),k=1-(p.y-t.y)/280;s.globalAlpha=0.55*k;const rx=E2(t.x)+(t.x-p.x)*0.2;s.globalAlpha=Math.min(1,1.1*k);s.drawImage(im,rx-14,Y-p.ry-2,28,p.ry*2+8);s.globalAlpha=Math.min(1,0.9*k);s.drawImage(im,rx-5,Y-p.ry,10,p.ry*2+4)}
  s.globalCompositeOperation='source-over';
  for(const e of ents){if(Math.abs(e.x-p.x)>p.rx+18||e.y>p.y+8||p.y-e.y>90||!e.img)continue;s.save();s.globalAlpha=0.78;const fy=Math.max(E2(e.y)+4,Y-p.ry);s.translate(0,fy);s.scale(1,-0.55);s.drawImage(e.img,E2(e.x-e.img.width),-e.img.height*2,e.img.width*2,e.img.height*2);s.restore()}
  s.globalAlpha=1;s.fillStyle='rgba(20,44,90,.2)';s.fillRect(X-p.rx,Y-p.ry,p.rx*2,p.ry*2);
  const ph=N.time*2+p.ph;s.fillStyle='rgba(200,220,255,.22)';for(let i=0;i<3;i++){const yy=Y-p.ry+((i*p.ry*0.7+ph*3)%(p.ry*2));s.fillRect(X-p.rx*0.6+Math.sin(ph+i)*4,yy|0,p.rx*1.2,1)}
  if(N.weather==='rain'){s.strokeStyle='rgba(200,220,255,.5)';s.lineWidth=1;for(let i=0;i<2;i++){const q=(N.time*1.3+i*0.5+p.ph)%1,cx=X+Math.sin(p.ph*7+Math.floor(N.time*1.3+i*0.5)*3.1)*p.rx*0.6;s.beginPath();s.ellipse(cx,Y,2+q*10,1+q*4,0,0,TAU);s.stroke()}}
  s.restore()}}
// ---------- story cutscenes
const CUTS={
 prologue:{w:1,pan:[{sc:2,p:'thief',t:['Thirty winters ago the sun went grey over Ashvale. Since then the Order of Dawn has kept the last ember locked in its cathedral, and the Lantern Law hangs anyone caught in the dark.','Trzydzieści zim temu słońce nad Ashvale poszarzało. Od tamtej pory Zakon Świtu trzyma ostatni żar zamknięty w katedrze, a Prawo Latarni wiesza każdego, kogo złapie w ciemności.']},
  {sc:0,p:'fence',t:['"The Hollow Hand has one rule, little cutpurse: steal, survive, keep your head down. The Order, the Knives, the wardens… none of that is our business."','„Pusta Dłoń ma jedną zasadę, mały złodziejaszku: kradnij, przeżyj, nie wychylaj się. Zakon, Noże, strażnicy… nic z tego nas nie obchodzi.”']},
  {sc:0,p:'thief',t:['You only want to steal and survive the winter. Ashvale has other plans.','Chcesz tylko kraść i przetrwać zimę. Ashvale ma inne plany.']}]},
 hunter:{w:4,pan:[{sc:0,p:'hunter',t:['The Order has hired a Thief-taker: Morrow Vane, who once brought in forty cutpurses in a single winter. He hunts by the smell of stolen coin.','Zakon wynajął Łowcę złodziei: Morrowa Vane’a, który jednej zimy złapał czterdziestu kieszonkowców. Poluje na zapach kradzionych monet.']},
  {sc:0,p:'fence',t:['"He is after you now. Keep your sack light, or knock him flat from behind. His bounty would pay for a lot of bread."','„Teraz szuka ciebie. Trzymaj worek lekki albo powal go od tyłu. Za jego nagrodę kupiłbyś dużo chleba.”']}]},
 seer:{w:8,pan:[{sc:1,p:'seer',t:['In the vaults of the usurers walks a Witch-seer of the Order. Once every few breaths she sends out a wave of sight that pierces any light.','W skarbcach lichwiarzy krąży Wiedźma-widząca Zakonu. Co kilka oddechów wysyła falę wzroku, która przenika każde światło.']},
  {sc:1,p:'mask',t:['"Only bushes and deep shadow hide you from her," the masked Knife whispers. "Silence her, and the cathedral will be blind."','„Przed nią ukryją cię tylko krzaki i głęboki cień” — szepcze zamaskowany Nóż. „Ucisz ją, a katedra oślepnie.”']}]},
 finale:{w:12,pan:[{sc:2,p:'inquisitor',t:['The Feast of Dawn. The Inquisitor himself carries the Heart through the cathedral, and every faction in Ashvale wants it.','Święto Świtu. Sam Inkwizytor nosi Serce przez katedrę, a każda frakcja w Ashvale chce je mieć.']},
  {sc:2,p:'thief',t:['You only came to steal. But tonight, whatever you take decides who rules the city when the sun comes back.','Przyszedłeś tylko kraść. Ale dziś to, co zabierzesz, zdecyduje, kto będzie rządził miastem, gdy wróci słońce.']}]}
};
let CUT=null;
function cutFor(w){if(SKIPLORE||G.tut||G.daily)return false;G.cutSeen=G.cutSeen||{};const id=Object.keys(CUTS).find(k=>CUTS[k].w===w&&!G.cutSeen[k]);if(!id)return false;G.cutSeen[id]=1;mode='between';CUT={id,i:0};showCutPanel();return true}
function showCutPanel(){const C=CUTS[CUT.id],pn=C.pan[CUT.i],txt2=LL(pn.t);const img=SCENE[pn.sc]||(SCENE[pn.sc]=plxScene(pn.sc));
 show(`<div class="pn nar lore cut"><div class="scene">${IMG(img,384,104)}</div><div class="speaker">${portraitImg(pn.p,80)}<p class="typer" data-full=""></p></div><div class="row" style="margin-top:12px"><button class="btn" data-a="cutskip">${L2('Skip','Pomiń')}</button><button class="btn pri" data-a="cutnext">${CUT.i<C.pan.length-1?L2('Next','Dalej'):L2('Continue','Kontynuuj')}</button></div><p class="tg" style="text-align:center">${CUT.i+1} / ${C.pan.length}</p></div>`);
 const el=ov.querySelector('.typer');el.dataset.full=txt2;let n=0;CUT.done=false;const iv=setInterval(()=>{if(!el.isConnected||CUT.done){clearInterval(iv);return}n+=2;el.textContent=txt2.slice(0,n);if(n%6===0)SFX.click&&AU.sfxOn&&tone(AU.sfx,'p12',1200+R()*300,sfxT(),0.015,0.03);if(n>=txt2.length){CUT.done=true;clearInterval(iv)}},24)}
function cutNext(skip){const C=CUTS[CUT.id];if(!skip&&!CUT.done){CUT.done=true;const el=ov.querySelector('.typer');if(el)el.textContent=el.dataset.full;return}if(!skip&&CUT.i<C.pan.length-1){CUT.i++;showCutPanel();return}const cb=CUT.cb;CUT=null;(cb||beginNight)()}
// ---------- portraits for the new characters
const PORTX={beggar:{bg:'#1c2014',cloth:'#5a5a3a',hood:1,hoodC:'#4a4a2a',eyes:'#f8d878'},warden:{bg:'#202428',cloth:'#7c7c88',hat:'#4a4a52',skin:'#d89870',beard:'#8c8c8c'},
 hunter:{bg:'#1c140c',cloth:'#3c3024',hat:'#2c2418',skin:'#c88860',beard:'#5a3818'},seer:{bg:'#180c24',cloth:'#2c1840',hood:1,hoodC:'#3c1c5c',eyes:'#c38bff'}};
// ---------- the codex
const CODEX={
 g_guard:{c:0,n:['Watchman','Strażnik'],d:['The backbone of the Lantern Law. Sees in a cone, gets suspicious before he gets angry.','Trzon Prawa Latarni. Widzi w stożku, najpierw nabiera podejrzeń, potem się złości.'],img:()=>unitImg('guard')},
 g_lamp:{c:0,n:['Lamplighter','Latarnik'],d:['Carries his own light. Douse him and you douse the street.','Nosi własne światło. Zgaś go, a zgaśnie cała ulica.'],img:()=>unitImg('lamp')},
 g_eye:{c:0,n:['Watcher Eye','Oko Strażnicze'],d:['A brass eye on a post. It never sleeps, never moves, never forgets.','Mosiężne oko na słupie. Nigdy nie śpi, nie rusza się i niczego nie zapomina.'],img:()=>SPR.eyeBase},
 g_captain:{c:0,n:['Captain','Kapitan'],d:['Shouts loud enough to wake three streets. Fat purse, short temper.','Krzyczy tak, że budzi trzy ulice. Gruba sakiewka, krótki lont.'],img:()=>unitImg('captain')},
 g_hunter:{c:0,n:['Thief-taker','Łowca złodziei'],d:['Morrow Vane, bounty hunter of the Order. Tracks the scent of stolen coin. Boss of night 4.','Morrow Vane, łowca nagród Zakonu. Tropi zapach kradzionych monet. Boss nocy 4.'],img:()=>unitImg('hunter')},
 g_seer:{c:0,n:['Witch-seer','Wiedźma-widząca'],d:['Her pulse of sight finds anyone outside bushes and deep shadow. Boss of night 8.','Jej fala wzroku znajduje każdego poza krzakami i głębokim cieniem. Bossowa nocy 8.'],img:()=>unitImg('seer')},
 g_boss:{c:0,n:['Inquisitor of Dawn','Inkwizytor Świtu'],d:['Keeper of the Heart of Dawn. The last obstacle between you and the sun.','Strażnik Serca Świtu. Ostatnia przeszkoda między tobą a słońcem.'],img:()=>unitImg('boss')},
 h_hound:{c:1,n:['Hound','Ogar'],d:['Smells your trail and hears twice as well as a man. Loves bones.','Czuje twój ślad i słyszy dwa razy lepiej niż człowiek. Kocha kości.'],img:()=>houndImg('hound')},
 h_shepherd:{c:1,n:['Shepherd dog','Owczarek'],d:['Clever and loyal. Barks for the guards the moment it smells you.','Mądry i wierny. Szczeka na straż, gdy tylko cię wyczuje.'],img:()=>houndImg('shepherd')},
 h_mastiff:{c:1,n:['Mastiff','Mastif'],d:['Slow, heavy and very hard to knock down.','Powolny, ciężki i bardzo trudny do powalenia.'],img:()=>houndImg('mastiff')},
 h_wolf:{c:1,n:['Cathedral wolf','Wilk katedralny'],d:['Bred by the Order. Fast and silent until it howls.','Hodowany przez Zakon. Szybki i cichy, dopóki nie zawyje.'],img:()=>houndImg('wolf')},
 n_rival:{c:2,n:['Velvet Knife','Aksamitny Nóż'],d:['A rival thief. Competes for your loot and drops it when knocked out.','Konkurencyjny złodziej. Walczy z tobą o łup i gubi go po ogłuszeniu.'],img:()=>npcImg('rival')},
 n_prisoner:{c:2,n:['Prisoner of the Lantern Law','Więzień Prawa Latarni'],d:['Caught in the dark and waiting for the rope. Free them for gold and gratitude.','Złapany w ciemności, czeka na stryczek. Uwolnij go za złoto i wdzięczność.'],img:()=>npcImg('prisoner')},
 n_kid:{c:2,n:['Street kid','Uliczny dzieciak'],d:['For a few coins, a lookout who whistles when guards come.','Za kilka monet czujka, która gwiżdże, gdy idzie straż.'],img:()=>npcImg('kid')},
 n_cit:{c:2,n:['Townsfolk','Mieszczanie'],d:['On market day they are your cover, and your witnesses.','W dzień targowy są twoją osłoną i twoimi świadkami.'],img:()=>citSet(1).d[0]},
 f_hand:{c:3,n:['The Hollow Hand','Pusta Dłoń'],d:['Your own guild. Wants clean, quiet work.','Twoja gildia. Chce czystej, cichej roboty.'],p:'fence'},
 f_knives:{c:3,n:['The Velvet Knives','Aksamitne Noże'],d:['Rival thieves with grand ambitions. They pay for big hauls.','Konkurencyjni złodzieje z wielkimi ambicjami. Płacą za duże łupy.'],p:'mask'},
 f_sump:{c:3,n:['Court of the Sumpways','Dwór Kanałów'],d:['The beggars under the city. Their king knows every grate.','Żebracy spod miasta. Ich król zna każdą kratę.'],p:'beggar'},
 f_wardens:{c:3,n:['The Grey Wardens','Szarzy Strażnicy'],d:['Old watchmen who hate the Order. They pay you to spare their men.','Starzy strażnicy, którzy nienawidzą Zakonu. Płacą, żebyś oszczędzał ich ludzi.'],p:'warden'},
 d_slums:{c:4,dist:'slums'},d_gilded:{c:4,dist:'gilded'},d_docks:{c:4,dist:'docks'},d_graves:{c:4,dist:'graves'},d_market:{c:4,dist:'market'},d_wood:{c:4,dist:'wood'},d_sewer:{c:4,dist:'sewer'},d_caves:{c:4,dist:'caves'},d_univ:{c:4,dist:'univ'},d_garrison:{c:4,dist:'garrison'},d_hill:{c:4,dist:'hill'},
 goods:{c:4,n:['Hot goods','Gorący towar'],d:['Candlesticks, rings and relics. Worth a lot at the Fence, but the longer you keep them the more the city wants your head.','Świeczniki, pierścienie i relikwie. Paser dużo za nie da, ale im dłużej je trzymasz, tym bardziej miasto chce twojej głowy.']}
};
const CODC=[['Guards','Straż'],['Hounds','Psy'],['Folk','Ludzie'],['Factions','Frakcje'],['Ashvale','Ashvale']];
function unitImg(t){const key=`u_${t}_0_0`;if(!SPR[key])buildCharSprites(key,unitSpec(t,0,0),false,0,true);return SPR[key].d[0]}
function houndImg(b){const s2=houndSet(b);return s2.r.idle[0]}
function npcImg(k){return npcSet(k).d[0]}
function seeCodex(k){META.codex=META.codex||{};if(META.codex[k]||!CODEX[k])return;META.codex[k]=1;LS.set('hf-meta',META);if(N&&mode==='play'&&P)(N.cdxQ=N.cdxQ||[]).push(k)}
const codexName=k=>{const e=CODEX[k];return e.dist?LL(DISTRICTS[e.dist].n):LL(e.n)};
let CODTAB=0;
function showCodex(back){const seen=META.codex||{},keys2=Object.keys(CODEX).filter(k=>CODEX[k].c===CODTAB),tot=Object.keys(CODEX).length,got=Object.keys(seen).filter(k=>CODEX[k]).length;
 const tabs=CODC.map((c,i)=>`<button class="btn sm ${i===CODTAB?'pri':''}" data-a="codtab" data-v="${i}" data-v2="${back}">${LL(c)}</button>`).join('');
 const cards=keys2.map(k=>{const e=CODEX[k],ok=seen[k];if(!ok)return `<div class="card locked cdx"><div class="ti">???</div><p class="tg">${L2('Not met yet','Jeszcze nie spotkano')}</p></div>`;
  let im='';try{if(e.p)im=portraitImg(e.p,48);else if(e.dist)im=`<i class="dpin" style="--pc:${DISTRICTS[e.dist].c}"></i>`;else if(e.img){const c=e.img();if(c)im=IMG(sprURL(c,2),c.width*2,c.height*2)}}catch(err){}
  const d=e.dist?LL(DISTRICTS[e.dist].d):LL(e.d);return `<div class="card cdx"><div class="hd">${im}<div class="ti">${codexName(k)}</div></div><p>${d}</p></div>`}).join('');
 show(`<div class="pn wide"><h2>${L2('Codex','Kodeks')}</h2><p class="sub">${L2('Everything you have met in Ashvale','Wszystko, co spotkałeś w Ashvale')}: ${got} / ${tot}</p><div class="row">${tabs}</div><div class="grid" style="margin-top:12px">${cards}</div><div class="row" style="margin-top:12px"><button class="btn pri" data-a="${back}">${L2('Back','Wróć')}</button></div></div>`)}
// ---------- settings
let SETBACK='menu';
function showSettings(back){SETBACK=back||SETBACK;const tg=(a,on,l)=>`<button class="btn sm ${on?'pri':''}" data-a="${a}">${l}: ${on?L2('on','wł.'):L2('off','wył.')}</button>`;
 const rows=Object.keys(KB0).map(a=>`<div class="sr"><span>${LL(KBN[a])}</span><b><button class="btn sm ${REMAP===a?'pri':''}" data-a="remap" data-v2="${a}">${REMAP===a?L2('press a key…','naciśnij klawisz…'):keyName(a)}</button></b></div>`).join('');
 show(`<div class="pn"><h2>${L2('Settings','Ustawienia')}</h2><div class="box" style="margin-bottom:10px"><h4>${L2('General','Ogólne')}</h4><div class="row"><button class="btn sm ${AU.musicOn?'pri':''}" data-a="smusic">${L2('Music','Muzyka')}: ${AU.musicOn?L2('on','wł.'):L2('off','wył.')}</button><button class="btn sm" data-a="slang">${L2('Language','Język')}: ${LANG==='pl'?'Polski':'English'}</button><button class="btn sm" data-a="full">${L2('Fullscreen','Pełny ekran')}</button>${mode==='menu'?`<button class="btn sm" data-a="tut">${L2('Replay the tutorial','Powtórz samouczek')}</button>`:''}</div></div><div class="box"><h4>${L2('Accessibility and graphics','Dostępność i grafika')}</h4><div class="row"><button class="btn sm ${PREF.voice===0?'':'on'}" data-a="pvoice">${L2('Character voices','Głosy postaci')}: ${PREF.voice===0?L2('off','wył.'):PREF.voice===1?L2('quiet','cicho'):L2('on','wł.')}</button>${tg('pcb',PREF.cb,L2('Colour-blind cones','Stożki dla daltonistów'))}${tg('pshake',!PREF.noShake,L2('Screen shake','Wstrząsy ekranu'))}${tg('plow',PREF.low,L2('Low graphics','Niska grafika'))}${tg('prhy',!PREF.noRhythm,L2('Rhythm lockpicking','Rytmiczne otwieranie zamków'))}<button class="btn sm" data-a="prim">${L2('Thief outline','Obwódka złodzieja')}: ${[L2('full','pełna'),L2('soft','delikatna'),L2('off','wył.')][PREF.rim|0]}</button></div><p class="tg">${L2('Low graphics turns off glows, reflections and some grass for weaker computers. Colour-blind cones use blue-safe colours for alert and suspicion.','Niska grafika wyłącza poświaty, odbicia i część trawy na słabszych komputerach. Stożki dla daltonistów używają kolorów bezpiecznych dla zaburzeń widzenia barw.')}</p></div>
 <div class="box" style="margin-top:10px"><h4>${L2('Keyboard','Klawiatura')}</h4>${rows}<p class="tg">${L2('Arrow keys always move, Esc always pauses.','Strzałki zawsze poruszają, Esc zawsze pauzuje.')}</p><div class="row"><button class="btn sm" data-a="kreset">${L2('Reset keys','Przywróć klawisze')}</button></div></div>
 <div class="box" style="margin-top:10px"><h4>${L2('Gamepad and Steam Deck','Pad i Steam Deck')}</h4><p>${L2('Left stick or d-pad: move · A: dodge · X/Y: hit · B or triggers: sneak · RB: fire arrow · LB: switch arrow · Start: pause. In menus: d-pad to choose, A to confirm, B to go back. On Steam Deck use the Gamepad layout in Steam Input.','Lewa gałka lub krzyżak: ruch · A: unik · X/Y: cios · B lub spusty: skradanie · RB: strzał · LB: zmiana strzały · Start: pauza. W menu: krzyżak wybiera, A zatwierdza, B cofa. Na Steam Decku wybierz układ „Gamepad” w Steam Input.')}</p></div>
 <div class="row" style="margin-top:12px"><button class="btn pri" data-a="${SETBACK}">${L2('Back','Wróć')}</button></div></div>`)}
// ---------- sound: tension layer, positional sfx, footstep surfaces
function tensionStep(st,t,sd){const k=AU.tension||0;if(k<0.06||!['night','night2','chase','boss','blood'].includes(AU.songName))return;
 if(st%4===0)tone(AU.mus,'p12',[55,55,49,52][(st>>4)&3]*(k>0.6?2:1),t,sd*2.6,0.16*k);
 if(st%2===1)noiseHit(AU.mus,t,0.03,0.14*k,{fq:7000});
 if(k>0.45&&st%8===4)noiseHit(AU.mus,t,0.08,0.3*k,{ft:'lowpass',fq:900,rate:0.4})}
function sfxPanNode(){const c=AU.ctx,src=AU.src;if(!c||!src||!P||!c.createStereoPanner)return null;const dx=src.x-P.x,d=Math.hypot(dx,src.y-P.y);if(d<40)return null;
 const pn=c.createStereoPanner(),g=c.createGain();pn.pan.value=clamp(dx/520,-0.85,0.85);g.gain.value=clamp(1-d/1600,0.3,1);g.connect(pn);pn.connect(AU.sfx);setTimeout(()=>{try{g.disconnect();pn.disconnect()}catch(e){}},2500);return g}
function puddleAt(x,y){for(const p of N.puddles||[]){const dx=(x-p.x)/p.rx,dy=(y-p.y)/(p.ry+4);if(dx*dx+dy*dy<1)return p}return null}
function stepSound(x,y,surf){if(!AU.ctx||!AU.sfxOn)return;const t=sfxT(),pd=puddleAt(x,y);
 if(pd){if(pd.ice){noiseHit(AU.sfx,t,0.05,0.18,{fq:5000,metal:1});tone(AU.sfx,'p12',2400,t,0.03,0.05)}else{noiseHit(AU.sfx,t,0.09,0.16,{ft:'lowpass',fq:1600,rate:0.7});tone(AU.sfx,'tri',420,t+0.01,0.05,0.12,{slide:1.6})}return}
 if(surf<=0.25)return;
 if(surf<0.5){noiseHit(AU.sfx,t,0.04,0.05,{ft:'lowpass',fq:600});return}
 if(surf>1.5){noiseHit(AU.sfx,t,0.05,0.12,{fq:3000});noiseHit(AU.sfx,t+0.03,0.04,0.09,{fq:2200});return}
 if(typeof inBuilding==='function'&&inBuilding(x,y)){tone(AU.sfx,'tri',170+R()*30,t,0.04,0.2);noiseHit(AU.sfx,t,0.03,0.06,{ft:'lowpass',fq:900});return}
 if(N.ti===0||N.season===1){noiseHit(AU.sfx,t,0.05,N.season===1?0.1:0.06,{ft:'lowpass',fq:N.season===1?2400:3200});return}
 SFX.step(false)}
// ---------- per-frame extras
let EXT=0;
function extrasUpdate(dt){if(!N||!P)return;const tgt=clamp(Math.max(N.danger||0,(N.alarm||0)/100*0.9,N.guards.reduce((m,g)=>g.ko>0?m:Math.max(m,g.state==='alert'?0.9:g.sus||0),0)),0,1);AU.tension=lerp(AU.tension||0,tgt,Math.min(1,dt*1.5));
 if(N.cdxQ&&N.cdxQ.length&&mode==='play'&&N.time>5&&!N.tip){N.cdxT=(N.cdxT||0)-dt;if(N.cdxT<=0){N.cdxT=1.3;const k=N.cdxQ.shift();txt(P.x,P.y-58,L2('Codex: ','Kodeks: ')+codexName(k),'#a4e4fc')}}
 if((EXT+=dt)<0.5)return;EXT=0;
 for(const g of N.guards)if(D(g.x,g.y,P.x,P.y)<330)seeCodex(g.type==='dog'?'h_'+(g.breed||'hound'):'g_'+g.type);
 if(N.rival&&D(N.rival.x,N.rival.y,P.x,P.y)<330)seeCodex('n_rival');if(N.prisoner&&D(N.prisoner.x,N.prisoner.y,P.x,P.y)<330)seeCodex('n_prisoner');if(N.kid)seeCodex('n_kid');if(N.crowd)seeCodex('n_cit');
 if(G.plan&&G.plan.w===G.wave&&G.plan.con!=null)seeCodex('f_'+G.plan.cons[G.plan.con].f)}
// ---------- ui actions
function extrasAct(a,b){const v=+b.dataset.v,v2=b.dataset.v2;
 if(a==='codex'){CODTAB=0;showCodex('menu');return true}
 if(a==='codex2'){CODTAB=0;showCodex('plan');return true}
 if(a==='codex3'){CODTAB=0;showCodex('pauseback');return true}
 if(a==='codtab'){CODTAB=v;showCodex(v2);return true}
 if(a==='settings'){REMAP=null;showSettings('menu');return true}
 if(a==='settings2'){REMAP=null;showSettings('pauseback');return true}
 if(a==='pcb'){PREF.cb=!PREF.cb;LS.set('hf-pref',PREF);showSettings();return true}
 if(a==='pshake'){PREF.noShake=!PREF.noShake;LS.set('hf-pref',PREF);showSettings();return true}
 if(a==='plow'){PREF.low=!PREF.low;LS.set('hf-pref',PREF);showSettings();return true}
 if(a==='remap'){REMAP=v2;showSettings();return true}
 if(a==='kreset'){PREF.keys={};LS.set('hf-pref',PREF);showSettings();return true}
 if(a==='cutnext'){cutNext(false);return true}
 if(a==='cutskip'){cutNext(true);return true}
 return false}
// ---------- Polish names for things that live in shared tables
Object.assign(DATA_PL.GT||(DATA_PL.GT={}),{hunter:'Łowca złodziei',seer:'Wiedźma-widząca'});
Object.assign(PLS,{'Hunt the Hunter':'Upolować łowcę','Knock out the Thief-taker.':'Ogłusz Łowcę złodziei.','Blind the Seer':'Oślepić wiedźmę','Silence the Witch-seer.':'Ucisz Wiedźmę-widzącą.','Raising the Stakes':'Podbijanie stawki','Win on any stake.':'Wygraj na dowolnej stawce.','Busy Hands':'Zręczne ręce','Pick 8 pockets on a market day.':'Okradnij 8 kieszeni w dzień targowy.','Friends in Low Places':'Przyjaciele w półświatku','Reach rank 3 with a faction.':'Zdobądź rangę 3 we frakcji.','Home Sweet Hideout':'Kryjówko, domku mój','Upgrade the hideout.':'Ulepsz kryjówkę.','Thief-taker':'Łowca złodziei','Witch-seer':'Wiedźma-widząca'});
