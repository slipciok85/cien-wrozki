// Heist Fever: Last Light (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= CORE: screen, language, input, saves
function tensionStep(){}function sfxPanNode(){return null} // hooks the chiptune engine expects
const $=s=>document.querySelector(s);
const cv=$('#cv'),ov=$('#ov'),cx=cv.getContext('2d');
let VW=640,VH=360,SC=2;
const buf=mkC(640,360);let bx=buf.getContext('2d');
function resize(){SC=Math.max(1,Math.round(innerHeight/330));VW=Math.ceil(innerWidth/SC);VH=Math.ceil(innerHeight/SC);
 buf.width=VW;buf.height=VH;bx=buf.getContext('2d');bx.imageSmoothingEnabled=false;
 cv.width=VW*SC;cv.height=VH*SC;cv.style.width=VW*SC+'px';cv.style.height=VH*SC+'px';cx.imageSmoothingEnabled=false;
 document.documentElement.style.setProperty('--u',Math.max(1.5,Math.min(3.5,innerHeight/330))+'px');vigC=null}
addEventListener('resize',resize);
const rint=(a,b)=>Math.floor(rnd(a,b+1)),pickR=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmtN=n=>{n=Math.floor(n);return n>=1e7?(n/1e6).toFixed(1)+'M':n.toLocaleString('en-US')};

// ---------- language
let LANG='en';
const SAVE={best:0,bestScore:0,runs:0,wins:0,lang:null,shake:1,music:1,sfx:1};
try{Object.assign(SAVE,JSON.parse(localStorage.getItem('hfll-save')||'{}'))}catch(e){}
LANG=SAVE.lang||((navigator.language||'en').toLowerCase().startsWith('pl')?'pl':'en');
function save(){try{localStorage.setItem('hfll-save',JSON.stringify(SAVE))}catch(e){}}
const L=x=>Array.isArray(x)?x[LANG==='pl'?1:0]:x;
const STR={
 sub:['LAST LIGHT','OSTATNIE ŚWIATŁO'],
 tag:['Survive the night. Play your cards. Beat the blind.','Przetrwaj noc. Zagraj karty. Pokonaj ciemnię.'],
 play:['Play','Graj'],howto:['How to play','Jak grać'],settings:['Settings','Ustawienia'],quit:['Quit','Wyjdź'],back:['Back','Wróć'],
 resume:['Resume','Wznów'],quitRun:['Abandon run','Porzuć wyprawę'],music:['Music','Muzyka'],sfx:['Sound','Dźwięki'],lang:['Language','Język'],
 shake:['Screen shake','Wstrząsy ekranu'],full:['Fullscreen','Pełny ekran'],on:['on','wł.'],off:['off','wył.'],paused:['Paused','Pauza'],
 chooseHero:['Choose your thief','Wybierz złodzieja'],start:['Start','Start'],weapon:['Weapon','Broń'],
 ante:['Ante','Stawka'],target:['Score at least','Zdobądź co najmniej'],reward:['Reward','Nagroda'],rule:['Boss rule','Zasada bossa'],
 skip:['Skip','Pomiń'],skipFor:['or skip for a tag','albo pomiń za znacznik'],upcoming:['Upcoming','Nadchodzi'],
 lvup:['Level up!','Awans!'],opening:['Opening hand','Ręka otwarcia'],playH:['Play hand','Zagraj rękę'],discard:['Discard','Odrzuć'],discards:['discards','odrzuceń'],
 select:['Select up to 5 cards','Wybierz do 5 kart'],sortR:['Sort: rank','Sortuj: figura'],sortS:['Sort: suit','Sortuj: kolor'],
 lv:['lvl','poz.'],gains:['Weapon levels','Poziomy broni'],
 shop:['Shop','Sklep'],reroll:['Reroll','Losuj'],next:['Next blind','Następna ciemnia'],sell:['Sell','Sprzedaj'],buy:['Buy','Kup'],
 pack:['Card Pack','Paczka kart'],packD:['Pick 1 of 3 cards for your deck','Wybierz 1 z 3 kart do talii'],pick:['Pick a card','Wybierz kartę'],
 potion:['Healing Draught','Mikstura lecząca'],potionD:['Restore 5 health','Przywraca 5 zdrowia'],jokers:['Jokers','Jokery'],
 full5:['Joker slots are full','Brak miejsca na Jokera'],poor:['Not enough gold','Za mało złota'],free:['FREE','GRATIS'],
 cleared:['Blind cleared!','Ciemnia pokonana!'],cash:['Cash out','Wypłać'],interest:['Interest','Odsetki'],blindPay:['Blind reward','Nagroda za ciemnię'],
 piggy:['Piggy Bank','Skarbonka'],overkill:['Overkill','Nadwyżka'],
 dead:['The night took you','Noc cię pochłonęła'],won:['The Heart of Dawn is yours','Serce Świtu jest twoje'],
 wonD:['You beat Ante 8. The sun will rise for everyone.','Pokonałeś stawkę 8. Słońce wzejdzie dla wszystkich.'],
 endless:['Keep going (endless)','Graj dalej (bez końca)'],menu:['Main menu','Menu główne'],again:['New run','Nowa wyprawa'],
 reached:['Ante reached','Osiągnięta stawka'],kills:['Kills','Zabójstwa'],bestHand:['Best hand','Najlepsza ręka'],time:['Time','Czas'],
 score:['Score','Wynik'],chips:['chips','żetony'],mult:['mult','mnożnik'],
 watch:['Time is up! The Dawn Watch hunts you until you reach the target.','Czas minął! Straż Świtu poluje na ciebie, aż osiągniesz cel.'],
 watchName:['The Dawn Watch','Straż Świtu'],reached2:['Target reached!','Cel osiągnięty!'],
 deck:['Deck','Talia'],handLv:['Hand levels','Poziomy rąk'],played:['played','zagrano'],
 boss:['Boss','Boss'],elite:['Elite','Elita'],chest:['Chest','Skrzynia'],
 best:['Best','Rekord'],
 streak:['Streak','Seria'],streakLost:['Streak lost','Seria przerwana'],perfect:['PERFECT','IDEALNIE'],miss:['MISS','PUDŁO'],
 chestOpen:['Chest cracked!','Skrzynia otwarta!'],cleanJob:['Clean job!','Czysta robota!'],lootSmoke:['+1 smoke bomb','+1 bomba dymna'],lootHeal:['+3 health','+3 zdrowia'],lootDisc:['+1 discard','+1 odrzucenie'],
 smoke:['Smoke','Dym'],dash:['Dash','Doskok'],pickHint:['Press E / X on the beat!','Wciskaj E / X w rytm!'],
 none:['—','—'],empty:['empty','pusto'],newRec:['New record!','Nowy rekord!'],tagGot:['Tag','Znacznik'],
 ctrl:['Move: WASD / left stick · Dash-steal: Space / A · Pick lock: E / X (on the beat) · Smoke: Q / Y · Pause: Esc','Ruch: WASD / lewa gałka · Doskok-kradzież: Spacja / A · Wytrych: E / X (w rytm) · Dym: Q / Y · Pauza: Esc'],
};
const T=(k,...a)=>{let s=STR[k]?L(STR[k]):k;a.forEach((v,i)=>s=s.replace('{'+i+'}',v));return s};
const HOWTO=[
 ['Survive','Przetrwaj','You attack on your own. Just move: dodge the horde and sweep up the gems they drop.','Atakujesz sam. Ty tylko się ruszasz: unikaj hordy i zbieraj kryształy, które gubi.'],
 ['Chips × Mult','Żetony × mnożnik','Every kill adds Chips. Your Score is Chips × Mult. Reach the blind\'s target before time runs out.','Każde zabójstwo dodaje żetony. Wynik to żetony × mnożnik. Osiągnij cel ciemni, zanim skończy się czas.'],
 ['Level up = play a hand','Awans = zagraj rękę','When you level up, play up to 5 cards as a poker hand. Better hands add more Chips and Mult and give more weapon levels.','Przy awansie zagraj do 5 kart jako układ pokerowy. Lepszy układ daje więcej żetonów, mnożnika i poziomów broni.'],
 ['Suits are weapons','Kolory to bronie','♠ Knives · ♥ Ember Ward · ♦ Coin Shot · ♣ Bramble. Each scoring card levels up the weapon of its suit.','♠ Noże · ♥ Żarząca osłona · ♦ Rzut monetą · ♣ Ciernie. Każda liczona karta podnosi poziom broni swojego koloru.'],
 ['Blinds and antes','Ciemnie i stawki','Each ante has a Small, Big and Boss Blind. Fail to reach the target in time and the Dawn Watch comes for you. Beat ante 8 to win.','Każda stawka to mała, duża i ciemnia bossa. Nie zdążysz z celem, a przyjdzie po ciebie Straż Świtu. Pokonaj stawkę 8, by wygrać.'],
 ['Thief\'s hands','Złodziejskie ręce','Dash (Space) through foes to pick their pockets for Chips and gold. Kills and thefts build a Streak that multiplies your take; getting hit breaks it. A smoke bomb (Q) stuns the horde: stunned foes can be robbed again, for double.','Doskocz (Spacja) przez wrogów, by okraść im kieszenie z żetonów i złota. Zabójstwa i kradzieże budują Serię, która mnoży łup; trafienie ją przerywa. Bomba dymna (Q) ogłusza hordę: ogłuszonych okradniesz jeszcze raz, podwójnie.'],
 ['Locked chests','Zamknięte skrzynie','Chests wait on the map. Stand next to one and it slowly opens; press E on the beat of the music to crack it fast. No misses = a clean job and double loot.','Na mapie czekają skrzynie. Stań obok, a powoli się otworzy; wciskaj E w rytm muzyki, by otworzyć ją szybko. Bez pudła = czysta robota i podwójny łup.'],
 ['Shop','Sklep','Spend gold between blinds: Jokers change the rules, Constellations level up hands, Sigils reshape your deck. Hold gold for interest.','Wydawaj złoto między ciemniami: Jokery zmieniają zasady, Gwiazdozbiory podnoszą poziom rąk, Pieczęcie zmieniają talię. Trzymane złoto daje odsetki.']];

// ---------- input
const KEYS={};let padPrev={},PAD=null,touch=null,lastPadT=0,usingPad=false;
addEventListener('keydown',e=>{if(e.repeat&&!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){KEYS[e.code]=1;return}KEYS[e.code]=1;auInit();onKey(e)});
addEventListener('keyup',e=>{KEYS[e.code]=0});
addEventListener('blur',()=>{for(const k in KEYS)KEYS[k]=0;if(mode==='play')pauseGame()});
addEventListener('pointerdown',()=>{auInit();usingPad=false});
cv.addEventListener('touchstart',e=>{const t=e.changedTouches[0];touch={x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,id:t.identifier};e.preventDefault()},{passive:false});
cv.addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(touch&&t.identifier===touch.id){touch.x=t.clientX;touch.y=t.clientY}e.preventDefault()},{passive:false});
cv.addEventListener('touchend',e=>{for(const t of e.changedTouches)if(touch&&t.identifier===touch.id)touch=null});
function inputVec(){if(window.HFBOT)return window.HFBOT();let x=0,y=0;
 if(KEYS.KeyA||KEYS.ArrowLeft)x--;if(KEYS.KeyD||KEYS.ArrowRight)x++;if(KEYS.KeyW||KEYS.ArrowUp)y--;if(KEYS.KeyS||KEYS.ArrowDown)y++;
 if(PAD){const ax=PAD.axes[0]||0,ay=PAD.axes[1]||0;if(Math.hypot(ax,ay)>0.2){x+=ax;y+=ay}const b=PAD.buttons;if(b[14]&&b[14].pressed)x--;if(b[15]&&b[15].pressed)x++;if(b[12]&&b[12].pressed)y--;if(b[13]&&b[13].pressed)y++}
 if(touch){const dx=touch.x-touch.x0,dy=touch.y-touch.y0,d=Math.hypot(dx,dy);if(d>8){x+=dx/Math.max(d,40);y+=dy/Math.max(d,40)}}
 const l=Math.hypot(x,y);return l>1?{x:x/l,y:y/l}:{x,y}}
function pollPad(){PAD=null;const ps=navigator.getGamepads?navigator.getGamepads():[];for(const p of ps)if(p&&p.connected){PAD=p;break}
 if(!PAD)return;const now=performance.now(),b=PAD.buttons.map(x=>x&&x.pressed),pr=(i)=>b[i]&&!padPrev[i];
 if(b.some(Boolean))usingPad=true;
 if(pr(9))onKey({code:'Escape',key:'Escape',pad:1});
 if(!ov.classList.contains('hid')){
  const ax=PAD.axes[0]||0,ay=PAD.axes[1]||0;let dir=null;
  if(pr(12)||(ay<-0.6&&now-lastPadT>220))dir='ArrowUp';else if(pr(13)||(ay>0.6&&now-lastPadT>220))dir='ArrowDown';else if(pr(14)||(ax<-0.6&&now-lastPadT>220))dir='ArrowLeft';else if(pr(15)||(ax>0.6&&now-lastPadT>220))dir='ArrowRight';
  if(dir){lastPadT=now;navFocus(dir)}
  if(pr(0))padClick();if(pr(1))onKey({code:'Backspace',key:'Backspace',pad:1});
  if(pr(2))padAct('x');if(pr(3))padAct('y');if(pr(4))padAct('lb');if(pr(5))padAct('rb')}
 padPrev=b}
// menu focus: every .fx element in the overlay can be focused with arrows or the d-pad
function focusables(){return [...ov.querySelectorAll('.fx:not([disabled])')].filter(e=>e.offsetParent!==null)}
function navFocus(dir){const els=focusables();if(!els.length)return;let cur=ov.querySelector('.fx.foc');if(!cur||!els.includes(cur)){setFoc(els[0]);return}
 const r=cur.getBoundingClientRect(),cx0=r.left+r.width/2,cy0=r.top+r.height/2;let best=null,bd=1e9;
 for(const e of els){if(e===cur)continue;const q=e.getBoundingClientRect(),dx=q.left+q.width/2-cx0,dy=q.top+q.height/2-cy0;
  const ok=dir==='ArrowUp'?dy<-4:dir==='ArrowDown'?dy>4:dir==='ArrowLeft'?dx<-4:dx>4;if(!ok)continue;
  const d=(dir==='ArrowUp'||dir==='ArrowDown')?Math.abs(dy)+Math.abs(dx)*2.5:Math.abs(dx)+Math.abs(dy)*2.5;if(d<bd){bd=d;best=e}}
 if(best)setFoc(best);SFX.click&&SFX.click()}
function setFoc(e){ov.querySelectorAll('.fx.foc').forEach(x=>x.classList.remove('foc'));e.classList.add('foc');e.scrollIntoView&&e.scrollIntoView({block:'nearest'})}
function padClick(){const e=ov.querySelector('.fx.foc');if(e)e.click();else{const f=focusables()[0];if(f)setFoc(f)}}
function padAct(k){const e=ov.querySelector('[data-pad="'+k+'"]');if(e&&!e.disabled)e.click()}
