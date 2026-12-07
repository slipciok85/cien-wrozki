// Heist Fever: Last Light (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= DATA: suits, hands, weapons, enemies, jokers, constellations, sigils, bosses, heroes
// Text is [english, polish]; L() picks the current language.

const SUITS=[
 {s:'♠',c:'#7aa8ff',n:['Spades','Piki'],w:'knife'},
 {s:'♥',c:'#ff5a4e',n:['Hearts','Kiery'],w:'aura'},
 {s:'♦',c:'#f8c040',n:['Diamonds','Kara'],w:'coin'},
 {s:'♣',c:'#68d860',n:['Clubs','Trefle'],w:'thorn'}];
const RANKS=['','','2','3','4','5','6','7','8','9','10','J','Q','K','A'];
const rankChips=r=>r===14?11:r>=11?10:r;

// hand: base chips, base mult, weapon levels granted, constellation step (chips, mult)
const HANDS=[
 {id:'high',n:['High Card','Wysoka karta'],c:5,m:1,lv:1,up:[10,1]},
 {id:'pair',n:['Pair','Para'],c:10,m:2,lv:2,up:[15,1]},
 {id:'two',n:['Two Pair','Dwie pary'],c:20,m:2,lv:2,up:[20,1]},
 {id:'three',n:['Three of a Kind','Trójka'],c:30,m:3,lv:3,up:[20,2]},
 {id:'straight',n:['Straight','Strit'],c:30,m:4,lv:3,up:[30,3]},
 {id:'flush',n:['Flush','Kolor'],c:35,m:4,lv:4,up:[15,2]},
 {id:'full',n:['Full House','Full'],c:40,m:4,lv:4,up:[25,2]},
 {id:'four',n:['Four of a Kind','Kareta'],c:60,m:7,lv:5,up:[30,3]},
 {id:'sflush',n:['Straight Flush','Poker'],c:100,m:8,lv:6,up:[40,4]},
 {id:'five',n:['Five of a Kind','Piątka'],c:120,m:12,lv:6,up:[35,3]}];
const HI={};HANDS.forEach((h,i)=>HI[h.id]=i);

const ENH={
 bonus:{n:['Bonus','Premia'],d:['+30 Chips when scored','+30 żetonów przy liczeniu'],c:'#5c94fc'},
 mult:{n:['Mult','Mnożnik'],d:['+4 Mult when scored','+4 mnożnika przy liczeniu'],c:'#f83800'},
 gild:{n:['Gilded','Złocona'],d:['+$2 when scored','+2$ przy liczeniu'],c:'#f8b800'},
 steel:{n:['Steel','Stalowa'],d:['×1.5 Mult when scored','×1,5 mnożnika przy liczeniu'],c:'#bcbcbc'},
 glass:{n:['Glass','Szklana'],d:['×2 Mult; 1 in 4 chance to shatter','×2 mnożnika; 1 na 4, że pęknie'],c:'#a8e4fc'},
 wild:{n:['Wild','Dzika'],d:['Counts as every suit','Liczy się jako każdy kolor'],c:'#d800cc'}};

// weapons: lv 1..8 shape the weapon; levels past 8 add +10% damage each
const WEAP={
 knife:{n:['Knives','Noże'],d:['Thrown where you move. More blades, more pierce.','Rzucane w kierunku ruchu. Więcej ostrzy, większe przebicie.'],suit:0,ico:'dart'},
 aura:{n:['Ember Ward','Żarząca osłona'],d:['A ring of embers burns everything close. Heals a little on level-up.','Krąg żaru pali wszystko w pobliżu. Leczy trochę przy awansie.'],suit:1,ico:'heart'},
 coin:{n:['Coin Shot','Rzut monetą'],d:['Flicks coins at the nearest foe; they ricochet. Kills may drop gold.','Ciska monety w najbliższego wroga; odbijają się. Zabici mogą upuścić złoto.'],suit:2,ico:'coin'},
 thorn:{n:['Bramble','Ciernie'],d:['Thorns burst from the ground under nearby foes.','Ciernie wyrastają z ziemi pod pobliskimi wrogami.'],suit:3,ico:'moss'},
 raven:{n:['Raven','Kruk'],d:['Circles you and pecks at foes.','Krąży wokół ciebie i dziobie wrogów.'],suit:-1,ico:'eye'}};
function wstat(id,lv){const l=Math.min(8,lv),over=Math.max(0,lv-8),k=1+0.1*over;
 switch(id){
  case'knife':return{cd:0.9-l*0.05,n:1+Math.floor(l/2),dmg:(9+l*2)*k,pierce:1+Math.floor(l/3),spd:260};
  case'aura':return{r:26+l*4,dmg:(3+l*1.1)*k,tick:0.45};
  case'coin':return{cd:1.3-l*0.08,dmg:(11+l*2.5)*k,bounce:1+Math.floor((l+1)/2),spd:220,n:1+(l>=6?1:0)};
  case'thorn':return{cd:2.3-l*0.15,n:2+Math.floor(l/2),r:16+l*1.6,dmg:(13+l*3)*k};
  case'raven':return{r:44,dmg:10*k,spd:3.2};}}

// enemies: hp, speed, contact damage, chips on kill, xp, radius, sprite
const FOES={
 skel:{hp:8,spd:34,dmg:1,ch:3,xp:1,r:6,spr:'skel'},
 gob:{hp:5,spd:50,dmg:1,ch:2,xp:1,r:5,spr:'gob'},
 hound:{hp:8,spd:68,dmg:1,ch:3,xp:1,r:6,spr:'hound'},
 cult:{hp:16,spd:26,dmg:1,ch:6,xp:2,r:6,spr:'cult',shoot:1},
 guard:{hp:24,spd:36,dmg:2,ch:6,xp:2,r:6,spr:'guard'},
 orc:{hp:55,spd:30,dmg:2,ch:10,xp:3,r:8,spr:'orc'},
 orc2:{hp:90,spd:26,dmg:3,ch:15,xp:4,r:9,spr:'orc2'},
 elite:{hp:260,spd:40,dmg:2,ch:40,xp:12,r:8,spr:'capt',elite:1},
 reaper:{hp:1e9,spd:0,dmg:4,ch:0,xp:0,r:12,spr:'reaper',reaper:1}};
// what can appear, from which ante, and how often
const SPAWN=[['skel',1,10],['gob',1,6],['hound',2,5],['cult',3,3],['guard',3,4],['orc',4,3],['orc2',5,2]];
const BOSSES=[
 {id:'taker',n:['The Thief-taker','Łowca złodziei'],spr:'taker',hp:900,spd:44,dmg:2,ch:400},
 {id:'seer',n:['The Witch-seer','Wiedźma-widząca'],spr:'seer',hp:800,spd:34,dmg:1,ch:400,shoot:1},
 {id:'inq',n:['The Inquisitor','Inkwizytor'],spr:'inq',hp:1400,spd:40,dmg:2,ch:900,shoot:1}];

// boss blinds: one rule each
const RULES=[
 {id:'hound',n:['The Hound','Ogar'],d:['Packs of hounds hunt you. ♥ cards are debuffed.','Watahy ogarów polują na ciebie. Karty ♥ nie działają.'],suit:1},
 {id:'tithe',n:['The Tithe','Dziesięcina'],d:['♦ cards are debuffed. No gold drops.','Karty ♦ nie działają. Wrogowie nie gubią złota.'],suit:2},
 {id:'fog',n:['The Fog','Mgła'],d:['Darkness closes in. ♠ cards are debuffed.','Zapada ciemność. Karty ♠ nie działają.'],suit:0},
 {id:'bramble',n:['The Bramble','Gąszcz'],d:['♣ cards are debuffed. Foes move 20% faster.','Karty ♣ nie działają. Wrogowie są o 20% szybsi.'],suit:3},
 {id:'gallows',n:['The Gallows','Szubienica'],d:['No discards this blind.','Bez odrzucania w tej ciemni.']},
 {id:'witch',n:['The Witch','Wiedźma'],d:['Hand size −2.','Ręka mniejsza o 2 karty.']},
 {id:'lantern',n:['The Lantern','Latarnia'],d:['Pickup range halved. Gems fade after 12 s.','Zasięg zbierania o połowę mniejszy. Kryształy znikają po 12 s.']}];
const FINAL_RULE={id:'dawn',n:['Last Light','Ostatnie Światło'],d:['Face cards are debuffed. The Inquisitor comes for you.','Figury nie działają. Przybywa sam Inkwizytor.']};

// score targets per ante; small ×1, big ×1.5, boss ×3
const ANTE_BASE=[3000,12000,25000,45000,80000,140000,240000,400000];
const anteBase=a=>a<=8?ANTE_BASE[a-1]:Math.round(ANTE_BASE[7]*Math.pow(1.9,a-8));
const BLINDS=[
 {n:['Small Blind','Mała ciemnia'],k:1,t:45,pay:3,c:'#3c78d8'},
 {n:['Big Blind','Duża ciemnia'],k:1.5,t:55,pay:4,c:'#e8a030'},
 {n:['Boss Blind','Ciemnia bossa'],k:3,t:65,pay:5,c:'#d02838'}];

// jokers. m = stat mods; hooks: card(c,ctx), hand(ctx), kill(), end()
const JOKERS=[
 {id:'grin',n:['Cutpurse Grin','Uśmiech kieszonkowca'],d:['+4 Mult on every hand','+4 mnożnika do każdej ręki'],cost:4,rar:0,ico:'jack',hand:x=>{x.mult+=4}},
 {id:'purse',n:['Gilded Purse','Złota sakiewka'],d:['Scored ♦ cards give $1','Liczone karty ♦ dają 1$'],cost:5,rar:0,ico:'pouch',card:(c,x)=>{if(hasSuit(c,2))x.gold+=1}},
 {id:'blood',n:['Bloodthirst','Żądza krwi'],d:['Scored ♥ cards: +3 Mult and heal 1','Liczone karty ♥: +3 mnożnika i 1 zdrowia'],cost:5,rar:0,ico:'heart',card:(c,x)=>{if(hasSuit(c,1)){x.mult+=3;x.heal+=1}}},
 {id:'edge',n:['Whetstone','Osełka'],d:['Scored ♠ cards: +20 Chips. Knives +1 blade','Liczone karty ♠: +20 żetonów. Noże +1 ostrze'],cost:5,rar:0,ico:'dart',m:{knife:1},card:(c,x)=>{if(hasSuit(c,0))x.chips+=20}},
 {id:'crown',n:['Bramble Crown','Cierniowa korona'],d:['Scored ♣ cards: +3 Mult. Bramble area +30%','Liczone karty ♣: +3 mnożnika. Ciernie +30% obszaru'],cost:5,rar:0,ico:'moss',m:{thornA:0.3},card:(c,x)=>{if(hasSuit(c,3))x.mult+=3}},
 {id:'lamp',n:['Lantern Thief','Złodziej latarni'],d:['Pickup range +70%','Zasięg zbierania +70%'],cost:4,rar:0,ico:'crystal',m:{magnet:0.7}},
 {id:'boots',n:['Soft Boots','Miękkie buty'],d:['Move speed +20%','Szybkość ruchu +20%'],cost:4,rar:0,ico:'boot',m:{spd:0.2}},
 {id:'digger',n:['Gravedigger','Grabarz'],d:['Every kill gives +1 Chip','Każde zabójstwo daje +1 żeton'],cost:6,rar:1,ico:'skull',m:{killChips:1}},
 {id:'rope',n:["Hangman's Rope",'Stryczek wisielca'],d:['×1.5 Mult','×1,5 mnożnika'],cost:7,rar:2,ico:'bell',x:1.5},
 {id:'raven',n:['Raven','Kruk'],d:['A raven circles you and pecks foes','Kruk krąży wokół ciebie i dziobie wrogów'],cost:6,rar:1,ico:'eye'},
 {id:'belly',n:['Iron Belly','Żelazny brzuch'],d:['+4 max health, slowly regenerate','+4 maks. zdrowia, powolna regeneracja'],cost:5,rar:0,ico:'bread',m:{hp:4,regen:0.25}},
 {id:'twins',n:['Twin Daggers','Bliźniacze sztylety'],d:['+8 Mult if the hand contains a Pair','+8 mnożnika, jeśli ręka zawiera parę'],cost:5,rar:0,ico:'tooth',hand:x=>{if(x.has.pair)x.mult+=8}},
 {id:'road',n:['Crooked Road','Kręta droga'],d:['+14 Mult if the hand contains a Straight','+14 mnożnika, jeśli ręka zawiera strita'],cost:6,rar:1,ico:'book',hand:x=>{if(x.has.straight)x.mult+=14}},
 {id:'river',n:['Black River','Czarna rzeka'],d:['+12 Mult if the hand contains a Flush','+12 mnożnika, jeśli ręka zawiera kolor'],cost:6,rar:1,ico:'water',hand:x=>{if(x.has.flush)x.mult+=12}},
 {id:'pockets',n:['Deep Pockets','Głębokie kieszenie'],d:['+1 hand size','+1 karta na ręce'],cost:6,rar:1,ico:'vest',m:{hand:1}},
 {id:'wind',n:['Second Wind','Drugi oddech'],d:['+1 discard every blind','+1 odrzucenie w każdej ciemni'],cost:5,rar:0,ico:'flask',m:{disc:1}},
 {id:'ledger',n:["Fence's Ledger",'Księga pasera'],d:['+$1 for every 30 kills','+1$ za każde 30 zabójstw'],cost:5,rar:0,ico:'book',kill:()=>{if(G.kills%30===0)gainGold(1,P.x,P.y-20)}},
 {id:'moon',n:['Blood Moon','Krwawy księżyc'],d:['×2 Mult, but foes are 20% faster','×2 mnożnika, ale wrogowie są o 20% szybsi'],cost:8,rar:2,ico:'moon',x:2},
 {id:'ace',n:['Ace up the Sleeve','As w rękawie'],d:['Scored Aces: +20 Chips, +4 Mult','Liczone asy: +20 żetonów, +4 mnożnika'],cost:5,rar:0,ico:'star',card:(c,x)=>{if(c.r===14){x.chips+=20;x.mult+=4}}},
 {id:'oil',n:['Midnight Oil','Nocna lampa'],d:['Weapon cooldowns −15%','Czas odnowienia broni −15%'],cost:6,rar:1,ico:'jar',m:{cd:-0.15}},
 {id:'scatter',n:['Scattershot','Śrut'],d:['Knives and Coin Shot +1 projectile','Noże i Rzut monetą +1 pocisk'],cost:7,rar:2,ico:'sling',m:{knife:1,coin:1}},
 {id:'chain',n:['Loot Chain','Łańcuch łupów'],d:['+1 Mult for every 40 kills this blind','+1 mnożnika za każde 40 zabójstw w tej ciemni'],cost:6,rar:1,ico:'key',kill:()=>{if(G.bk%40===0){G.mult+=1;floatTxt(P.x,P.y-30,'+1 '+T('mult'),'#ff5a4e')}}},
 {id:'mirror',n:['Lucky Mirror','Szczęśliwe lusterko'],d:['The first scored card counts twice','Pierwsza liczona karta liczy się dwa razy'],cost:7,rar:2,ico:'mirror'},
 {id:'cat',n:['Alley Cat','Dachowiec'],d:['Once: survive a deadly blow at half health. Then it leaves','Raz: przeżyj śmiertelny cios z połową zdrowia. Potem odchodzi'],cost:6,rar:1,ico:'cat'},
 {id:'amulet',n:['Ward Amulet','Amulet ochronny'],d:['Take 1 less damage from heavy hits','Ciężkie ciosy zadają 1 mniej obrażeń'],cost:6,rar:1,ico:'amulet',m:{armor:1}},
 {id:'pig',n:['Piggy Bank','Skarbonka'],d:['Earn $3 at the end of every blind','Zarabiasz 3$ na koniec każdej ciemni'],cost:4,rar:0,ico:'pig'},
 {id:'dust',n:['Pixie Dust','Pyłek wróżek'],d:['Gems give +50% experience','Kryształy dają +50% doświadczenia'],cost:5,rar:0,ico:'sparkle',m:{xp:0.5}},
 {id:'usurer',n:["Usurer's Crown",'Korona lichwiarza'],d:['+1 Mult for every $5 you hold','+1 mnożnika za każde 5$, które masz'],cost:7,rar:2,ico:'crown',hand:x=>{x.mult+=Math.floor(G.gold/5)}},
 {id:'whet',n:['Sharp Eye','Bystre oko'],d:['All weapons deal +20% damage','Wszystkie bronie zadają +20% obrażeń'],cost:7,rar:1,ico:'spy',m:{dmg:0.2}},
 {id:'fingers',n:['Quick Fingers','Zwinne palce'],d:['+1 dash charge','+1 ładunek doskoku'],cost:5,rar:0,ico:'hand',m:{dashes:1}},
 {id:'smug',n:['Smuggler','Przemytnik'],d:['+1 smoke bomb at the start of every blind','+1 bomba dymna na początku każdej ciemni'],cost:5,rar:0,ico:'smoke',m:{smoke:1}},
 {id:'hour',n:['Stolen Hour','Skradziona godzina'],d:['Every hand played: +25 Chips','Każda zagrana ręka: +25 żetonów'],cost:4,rar:0,ico:'hourglass',hand:x=>{x.chips+=25}}];
const JI={};JOKERS.forEach(j=>JI[j.id]=j);

const CONSTEL=HANDS.map((h,i)=>({id:'c_'+h.id,hand:i,cost:3,ico:'star',n:[['The Lamp','The Twins','The Scales','The Trident','The Road','The River','The House','The Tower','The Comet','The Heart of Dawn'][i],['Lampa','Bliźnięta','Waga','Trójząb','Droga','Rzeka','Dom','Wieża','Kometa','Serce Świtu'][i]]}));
const SIGILS=[
 {id:'shears',n:['The Shears','Nożyce'],d:['Remove the 3 lowest cards from your deck','Usuń z talii 3 najniższe karty'],cost:3,ico:'hand'},
 {id:'gild',n:['The Gilding','Pozłota'],d:['3 random cards become Gilded','3 losowe karty stają się Złocone'],cost:3,ico:'coin'},
 {id:'forge',n:['The Forge','Kuźnia'],d:['2 random cards become Steel','2 losowe karty stają się Stalowe'],cost:4,ico:'vest'},
 {id:'glass',n:['The Glassblower','Hutnik'],d:['2 random cards become Glass','2 losowe karty stają się Szklane'],cost:4,ico:'crystal'},
 {id:'s0',n:['Sigil of Blades','Pieczęć ostrzy'],d:['4 random cards become ♠','4 losowe karty stają się ♠'],cost:3,ico:'dart',suit:0},
 {id:'s1',n:['Sigil of Embers','Pieczęć żaru'],d:['4 random cards become ♥','4 losowe karty stają się ♥'],cost:3,ico:'heart',suit:1},
 {id:'s2',n:['Sigil of Coin','Pieczęć monety'],d:['4 random cards become ♦','4 losowe karty stają się ♦'],cost:3,ico:'coin',suit:2},
 {id:'s3',n:['Sigil of Thorns','Pieczęć cierni'],d:['4 random cards become ♣','4 losowe karty stają się ♣'],cost:3,ico:'moss',suit:3},
 {id:'aces',n:['The Ace','As'],d:['Add 2 Aces to your deck','Dodaj do talii 2 asy'],cost:4,ico:'star'}];

// heroes reuse the thieves of the Hollow Hand
const HEROES=[
 {ci:0,w:'thorn',n:['Pip','Pip'],t:['Pixie Burglar','Wróżka-włamywaczka'],p:['+1 hand size','+1 karta na ręce'],m:{hand:1}},
 {ci:1,w:'coin',n:['Whiskers','Wąsik'],t:['Pickpocket','Kieszonkowiec'],p:['Starts with $8; gold drops twice as often','Zaczyna z 8$; złoto wypada dwa razy częściej'],m:{goldDrop:1},gold:4},
 {ci:2,w:'knife',n:['Mist','Mgiełka'],t:['Shade','Cień'],p:['Move speed +15%','Szybkość ruchu +15%'],m:{spd:0.15}},
 {ci:3,w:'thorn',n:['Cog','Trybik'],t:['Tinkerer','Majsterkowicz'],p:['Weapon cooldowns −10%','Czas odnowienia broni −10%'],m:{cd:-0.1}},
 {ci:4,w:'coin',n:['Magpie','Sroka'],t:['Hoarder','Zbieracz'],p:['Interest cap $10 instead of $5','Limit odsetek 10$ zamiast 5$'],m:{interest:5}},
 {ci:5,w:'aura',n:['Whisper','Szept'],t:['Ghost','Duch'],p:['+1 discard every blind','+1 odrzucenie w każdej ciemni'],m:{disc:1}},
 {ci:6,w:'knife',n:['Rook','Gawron'],t:['Roof-runner','Biegaczka po dachach'],p:['Pickup range +50%','Zasięg zbierania +50%'],m:{magnet:0.5}},
 {ci:7,w:'aura',n:['Vesper','Vesper'],t:['Turncoat Knife','Zdrajczyni Noży'],p:['Starts with a random Joker','Zaczyna z losowym Jokerem'],joker:1}];

const TAGS=[
 {id:'cash',n:['Purse Tag','Znacznik sakiewki'],d:['Gain $8 now','Zyskaj 8$ teraz']},
 {id:'joker',n:['Fence Tag','Znacznik pasera'],d:['The next shop has a free Joker','Następny sklep ma darmowego Jokera']},
 {id:'star',n:['Star Tag','Znacznik gwiazdy'],d:['Level up your most played hand twice','Podnieś dwa razy poziom najczęściej granej ręki']}];
