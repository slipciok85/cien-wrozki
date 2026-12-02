// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= DATA
let R=Math.random;const rnd=(a,b)=>a+R()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(R()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,D=(a,b,c,d)=>Math.hypot(c-a,d-b);
const TAU=Math.PI*2;
const angD=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const fmt=v=>String(Math.round(v*10)/10);
const fmt2=v=>(Math.round(v*100)/100).toFixed(2).replace(/0$/,'');
const W=1600,H=1000,BW=24,CELL=40,GW=40,GH=25;

const SN={maxHp:'Health',speed:'Speed',stealth:'Shadow',silence:'Silence',finesse:'Finesse',greed:'Greed',gadget:'Ingenuity',range:'Range',armor:'Armor',dodge:'Dodge',luck:'Luck',fence:'Fence',regen:'Regen'};
const SD={maxHp:'How many times you can get caught.',speed:'Movement speed.',stealth:'How hard you are to spot in the light.',silence:'How quietly you step.',finesse:'Pickpocketing and lockpicking speed.',greed:'Value of every bit of loot.',gadget:'Shorter gadget cooldowns.',range:'Gadget and magnet range.',armor:'Less damage when caught.',dodge:'Chance to slip out of a grip.',luck:'Better items in the shop and in chests.',fence:'Gold from the fence after each night.',regen:'Health recovered during the night.'};
const PCT={speed:1,stealth:1,silence:1,finesse:1,greed:1,gadget:1,range:1,dodge:1};
const TIERN=['I','II','III','IV'],TIERC=['#c8ccd4','#5fb4ff','#c38bff','#ff6b5b'];
const RARN=['Common','Uncommon','Rare','Legendary'],RARC=['#c8ccd4','#5fb4ff','#c38bff','#ff6b5b'];
const GD={
 sling:{n:'Slingshot',cls:'zab',cd:[6,5,4,3],price:18,d:t=>'When someone grows suspicious, flicks a pebble behind them — the guard goes to check the noise.'+(t>=2?' Works even on a chase.':'')},
 water:{n:'Water Arrow',cls:'str',cd:[10,8.5,7,5.5],dur:[9,13,17,24],price:22,d:t=>`When you stand in the light, douses the torch that lights you the most (${GD.water.dur[t]} s).`},
 moss:{n:'Moss Arrow',cls:'str',cd:[8,6.5,5,4],rad:[55,70,85,105],price:16,d:t=>`When you run near guards, lays down moss (radius ${GD.moss.rad[t]}). Footsteps on moss are almost silent.`},
 jack:{n:'Blackjack',cls:'rek',cd:[8,6.5,5,3.5],ko:[7,9,12,16],price:24,d:t=>`Knocks out an unaware guard when you stand behind them (${GD.jack.ko[t]} s). They drop their purse.`+(t<1?' Captains resist it.':'')},
 smoke:{n:'Smoke Bomb',cls:'zab',cd:[15,12,10,8],rad:[80,100,120,145],dur:[4,4.5,5,6],price:26,d:t=>`When pursuers get close, bursts into a smoke cloud (${GD.smoke.rad[t]}). Guards lose sight of you.`},
 dart:{n:'Sleep Dart',cls:'str',cd:[12,10,8,6],sl:[3,4,5.5,7.5],price:28,d:t=>`Shoots a guard who is chasing you — they nap for ${fmt(GD.dart.sl[t])} s.`},
 decoy:{n:'Decoy Illusion',cls:'zab',cd:[18,15,12,9],dur:[3,4,5,6.5],price:30,d:t=>`When chased, leaves an illusion the pursuers follow (${fmt(GD.decoy.dur[t])} s). You vanish for a moment.`},
 bone:{n:'Juicy Bone',cls:'zab',cd:[14,11,9,7],dur:[5,7,9,12],price:20,d:t=>`When a hound picks up your trail or grows suspicious, tosses a bone away from you. The hound chews it for ${GD.bone.dur[t]} s and forgets all about you.`+(t>=2?' Works even on a chase.':'')},
 magnet:{n:'Thief Magnet',cls:'rek',passive:1,rad:[90,120,150,190],price:16,d:t=>`Pulls in loot within a radius of ${GD.magnet.rad[t]}.`},
};
const CLS={zab:'Tricks',str:'Arrows',rek:'Hands'};
const SETB={zab:[{gadget:8},{gadget:18}],str:[{range:12},{range:25,stealth:5}],rek:[{finesse:15},{finesse:30,greed:8}]};
const ITEMS=[
 {id:'slippers',n:'Soft Slippers',r:0,p:16,m:{silence:12,speed:-3},ic:['boot','#a07a5a']},
 {id:'hood',n:'Dark Hood',r:0,p:18,m:{stealth:7},ic:['hood','#3a4a5a']},
 {id:'bandage',n:'Bandages',r:0,p:14,m:{maxHp:2},ic:['cross','#e8e0d0']},
 {id:'fingers',n:'Nimble Fingers',r:0,p:15,m:{finesse:15},ic:['hand','#e0b080']},
 {id:'pouch',n:'Empty Pouch',r:0,p:17,m:{greed:8},ic:['pouch','#a87a3a']},
 {id:'coffee',n:'Chicory Coffee',r:0,p:15,m:{speed:8,silence:-5},ic:['cup','#c8c8d0']},
 {id:'coin2',n:'Two-Tailed Coin',r:0,p:14,m:{luck:10},ic:['coin']},
 {id:'vest',n:'Leather Vest',r:0,p:18,m:{armor:1,speed:-2},ic:['vest','#8a5a2a']},
 {id:'grease',n:'Hinge Grease',r:0,p:16,m:{gadget:8},ic:['flask','#6a8a3a']},
 {id:'spy',n:'Spyglass',r:0,p:14,m:{range:15},ic:['spy']},
 {id:'bread',n:'Hardtack',r:0,p:14,m:{regen:2},ic:['bread','#d0a060']},
 {id:'whisk',n:'Cat Whiskers',r:0,p:17,m:{dodge:6},ic:['cat','#8a8a90']},
 {id:'cloak',n:'Night Cloak',r:1,p:34,m:{stealth:13,maxHp:-1},ic:['hood','#3a2a6a']},
 {id:'felt',n:'Felt Boots',r:1,p:32,m:{silence:22,speed:-5},ic:['boot','#5a6a8a']},
 {id:'belt',n:'Tool Belt',r:1,p:38,m:{gadget:14,range:10},ic:['pouch','#6a4a2a']},
 {id:'ledger',n:"Fence's Ledger",r:1,p:34,m:{fence:8},ic:['book','#7a2a2a']},
 {id:'rat',n:'Pet Rat',r:1,p:38,m:{},sp:'Every 9 s a rat scurries behind a random guard and makes noise.',ic:['rat','#8a7a6a']},
 {id:'hourglass',n:'Night Hourglass',r:1,p:40,m:{},sp:'Every night lasts 5 s longer.',ic:['hourglass']},
 {id:'teeth',n:'Gold Teeth',r:1,p:32,m:{finesse:5},sp:'Every pickpocket gives +4 gold.',ic:['tooth']},
 {id:'mirror',n:'Mirror on a Stick',r:1,p:36,m:{},sp:'Guard suspicion grows 15% slower.',ic:['mirror']},
 {id:'piggy',n:'Piggy Bank',r:1,p:42,m:{},sp:'At the end of each night +8% of your vault (max 30).',ic:['pig','#f0a0b0']},
 {id:'gloves',n:'Thick Gloves',r:1,p:30,m:{armor:2,finesse:-8},ic:['hand','#6a4a2a']},
 {id:'dust',n:'Pixie Dust',r:2,p:58,m:{speed:4},sp:'Your dodge recharges 35% faster and is silent.',max:1,ic:['sparkle']},
 {id:'crystal',n:'Dark Crystal',r:2,p:62,m:{},sp:'All torches shine 18% weaker.',max:3,ic:['crystal','#5a3a9a']},
 {id:'amulet',n:'Pixie Amulet',r:2,p:56,m:{maxHp:1},sp:'Every pickpocket heals 1 health.',ic:['amulet']},
 {id:'bell',n:'Bell of Greed',r:2,p:50,m:{greed:30,silence:-15},ic:['bell','#f0c040']},
 {id:'second',n:'Second Wind',r:2,p:66,m:{},sp:'Once per night you survive being caught with 1 health.',max:1,ic:['heart','#e04050']},
 {id:'deep',n:'Bottomless Pockets',r:2,p:52,m:{},sp:'When caught, you drop nothing from your sack.',max:1,ic:['pouch','#3a2a4a']},
 {id:'invis',n:'Cloak of Invisibility',r:3,p:105,m:{},sp:'When someone raises the alarm, you vanish for 2.5 s (every 20 s).',max:1,ic:['hood','#b8c8e0']},
 {id:'key',n:'Skeleton Key',r:3,p:95,m:{},sp:'Chests open instantly, and there is one more each night.',max:1,ic:['key']},
 {id:'crown',n:"Thief's Crown",r:3,p:115,m:{greed:25,stealth:10,finesse:20,maxHp:-3},ic:['crown']},
 {id:'eclipse',n:'Eclipse in a Jar',r:3,p:90,m:{},sp:'For the first 12 s of every night all torches are out.',max:1,ic:['jar']},
];
const IT={};for(const i of ITEMS)IT[i.id]=i;
// --- charms (like jokers: passive, conditional, 5 slots)
const TAL=[
 {id:'mask',n:"Jester's Mask",r:0,p:10,d:'Your sack multiplier starts at x1.5 instead of x1.',ic:['decoy']},
 {id:'raven',n:'Thieving Raven',r:1,p:14,d:'Every third pickpocket of the night is worth double and gives +0.5 mult.',ic:['pouch','#2a2a3a']},
 {id:'blind',n:'Blind Lantern',r:0,p:9,d:'Every torch you douse gives an extra +0.2 mult.',ic:['water']},
 {id:'ear',n:"Cat's Ear",r:1,p:12,d:'Hiding in a bush near an awake guard grants +0.1 mult per second (max +1.5 per night).',ic:['cat','#c08a5a']},
 {id:'moon',n:'Moon Coin',r:1,p:13,d:'Every eighth coin is silver and worth five times more.',ic:['coin']},
 {id:'prayer',n:'Silent Prayer',r:1,p:12,d:'The first time you are spotted each night does not break your chain.',ic:['heart','#e8e0f0']},
 {id:'fish',n:'Big Fish',r:2,p:16,d:'Captain purses are worth three times more. Knocking out a captain: +1 mult.',ic:['crown']},
 {id:'lastbell',n:'Last Bell',r:1,p:11,d:'At dawn (the last 10 s of the night) all loot is worth double.',ic:['bell','#c0c8d8']},
 {id:'empty',n:'Empty Chest',r:1,p:12,d:'+0.3 starting mult for every free gadget slot.',ic:['key','#a0a0b0']},
 {id:'sharp',n:"Cardsharp's Deck",r:0,p:8,d:'The first reroll in every shop is free, and constellations cost 30% less.',ic:['star']},
 {id:'magpie',n:"Magpie's Eye",r:1,p:13,d:'40% more gems appear, and each one gives +0.15 mult.',ic:['crystal','#7ff5d2']},
 {id:'heart',n:'Greedy Heart',r:2,p:18,d:'When stashing loot: +1 mult for every full 100 gold in your sack.',ic:['heart','#d02030']},
];
const TL={};for(const t of TAL)TL[t.id]=t;
// --- constellations (like planets: level up a loot type)
const CONST=[
 {id:'coin',n:'The Owl',what:'Coins',d:l=>`Coins worth +${l} gold`,ic:['coin']},
 {id:'gem',n:'The Magpie',what:'Gems',d:l=>`Gems +${3*l} gold and +${fmt2(0.1+0.05*l)} mult`,ic:['crystal','#ff7ab6']},
 {id:'purse',n:'The Fox',what:'Purses',d:l=>`Purses +${30*l}% and +${fmt2(0.25+0.1*l)} mult`,ic:['pouch','#c86a2a']},
 {id:'chest',n:'The Mole',what:'Chests',d:l=>`Chests +${50*l}% gold and +${fmt2(0.3+0.15*l)} mult`,ic:['key']},
 {id:'ko',n:'The Bat',what:'Knockouts',d:l=>`A knockout gives +${fmt2(0.15+0.1*l)} mult`,ic:['jack']},
];
const CN={};for(const c of CONST)CN[c.id]=c;
// --- night curses (every third night)
const CURSES=[
 {id:'full',n:'Full Moon',d:'The moon shines bright — you are easier to see in the dark.'},
 {id:'dogs',n:'Dog Watch',d:'Half of the guards are dogs.'},
 {id:'creak',n:'Creaky Floors',d:'Every step is half again as loud.'},
 {id:'locks',n:'Rusty Locks',d:'Chests take twice as long to open.'},
 {id:'watch',n:'Watchful Eyes',d:'Guards grow suspicious 30% faster.'},
 {id:'short',n:'Short Night',d:'The night is a quarter shorter.'},
 {id:'lead',n:'Leaden Sack',d:'The fuller your sack, the slower you move (up to -30%).'},
];
const CU={};for(const c of CURSES)CU[c.id]=c;
const LVS=[['maxHp',[1,2,3,4]],['speed',[3,5,8,12]],['stealth',[3,5,7,10]],['silence',[4,6,9,13]],['finesse',[6,10,15,22]],['greed',[4,7,10,14]],['gadget',[4,7,10,15]],['range',[6,10,15,22]],['armor',[1,1,2,3]],['dodge',[2,4,6,9]],['luck',[5,8,12,18]],['fence',[3,5,8,12]],['regen',[1,2,3,4]]];
const CHARS=[
 {n:'Pip',t:'Pixie Burglar',c:'#7ff5d2',d:'Glows faintly, but her dodge is a Blink: a short, silent hop during which she vanishes from sight.',m:{maxHp:-2,stealth:-6,range:15},start:['magnet'],f:{blink:1}},
 {n:'Whiskers',t:'Pickpocket',c:'#e0b080',d:'Picks pockets half again as fast, and every purse is worth half again as much.',m:{finesse:10},start:['jack'],f:{pickSpd:1.5,pickBonus:.5}},
 {n:'Mist',t:'Shade',c:'#8fa3ff',d:'Nearly invisible and quiet as a cat, but she cannot take much.',m:{stealth:25,silence:15,maxHp:-4},start:['water'],f:{}},
 {n:'Cog',t:'Tinkerer',c:'#ffb35c',d:'Starts with two gadgets and faster cooldowns. Heavier footsteps, though.',m:{gadget:25,speed:-8,silence:-10},start:['sling','smoke'],f:{}},
 {n:'Magpie',t:'Hoarder',c:'#ffd36b',d:'Loot is worth 40% more. The alarm rises faster, and one extra guard shows up every night.',m:{greed:40,luck:10},start:['sling'],f:{alarmMul:1.4,extraGuard:1}},
 {n:'Whisper',t:'Ghost',c:'#e8eef5',d:'Carries no gadgets. Every night without an alarm earns a triple Ghost bonus.',m:{stealth:18,silence:20},start:[],f:{noGadgets:1,ghostMul:3}},
 {n:'Rook',t:'Roof-runner',c:'#d8a860',d:'Sewer and rooftop passages are silent and twice as fast for her. Quick on her feet, light on armour.',m:{speed:10,maxHp:-2,dodge:6},start:['moss'],f:{roofer:1},lock:'roof5'},
 {n:'Vesper',t:'Turncoat Knife',c:'#d04060',d:'A deserter of the Velvet Knives. Her disguises last twice as long, and no rival thief comes after her.',m:{finesse:12,stealth:6},start:['jack'],f:{disgMul:2,noRival:1},lock:'rival'},
];
const THEMES=[
 {n:'Fae Gardens',ambient:'#0c1a1e',carpet:'moss',dark:[6,14,22]},
 {n:"Usurers' Vault",ambient:'#140e10',carpet:'rug',dark:[12,8,14]},
 {n:'Cathedral of Dawn',ambient:'#0e0c1c',carpet:'runner',dark:[8,8,20]},
];
const GT={
 guard:{n:'Guard',r:13,fov:1.25,range:230,sp:52,sc:138,purse:1},
 dog:{n:'Hound',r:12,fov:1.7,range:150,sp:70,sc:190,smell:85},
 lamp:{n:'Lamplighter',r:13,fov:1.2,range:250,sp:48,sc:132,lantern:150,purse:1.4},
 eye:{n:'Watcher Eye',r:15,fov:.62,range:340},
 captain:{n:'Captain',r:16,fov:1.5,range:270,sp:58,sc:160,purse:3,shout:420},
 boss:{n:'Inquisitor of Dawn',r:22,fov:1.7,range:320,sp:40,sc:128,lantern:230,shout:700},
};
const OBJ=[
 {id:'picks',f:w=>2+Math.floor(w/3),t:n=>`Pickpocket ${n} guards`,v:()=>N.st.picks},
 {id:'gems',f:w=>3+Math.floor(w/2),t:n=>`Collect ${n} gems`,v:()=>N.st.gems},
 {id:'chests',f:()=>N.chests.length,t:n=>`Open every chest (${n})`,v:()=>N.st.chests},
 {id:'bank',f:w=>60+w*20,t:n=>`Stash ${n} gold`,v:()=>N.st.banked},
 {id:'mult',f:w=>w<4?2:w<8?3:4,t:n=>`Stash loot at x${n} mult`,v:()=>N.st.bestMult},
 {id:'ghost',f:()=>1,t:()=>'Get through the night without an alarm',v:()=>0,end:1},
 {id:'torch',f:()=>3,t:n=>`Douse ${n} torches`,v:()=>N.st.torches,need:'water'},
 {id:'kos',f:w=>2+Math.floor(w/4),t:n=>`Knock out ${n} guards`,v:()=>N.st.kos,need:'jack'},
];

// ================= Lore: Ashvale, the land of the grey sun
const LORE={
 realm:'Ashvale',
 chapters:{
  1:{k:'Prologue · Chapter I',t:'The Fae Gardens',ti:0,p:[
   'Thirty winters ago the sun went grey over <b>Ashvale</b>. The harvests failed, the rivers froze, and the <b>Order of Dawn</b> rode into <b>Varrowgate</b> promising light.',
   'They kept their word, after a fashion. From the old fae shrines of the Wildwood they tore the last ember of the sun, the <b>Heart of Dawn</b>, and locked it in their cathedral. Then they passed the <b>Lantern Law</b>: whoever walks the night without an Order lantern hangs at sunrise.',
   'In twelve nights comes the <b>Feast of Last Light</b>. The Inquisitor will bind the Heart to the cathedral spire, and the sun will rise for the Order alone.',
   'None of that is your problem. You are a thief of the <b>Hollow Hand</b>, the last guild in the Sumpways beneath the city, and all you want is to steal enough to survive the winter. The Lord-Regent\'s walled gardens are rich, badly guarded, and lit by caged pixies. Easy money.',
   'It is never easy money.']},
  5:{k:'Chapter II',t:"The Usurers' Vault",ti:1,p:[
   'The Regent\'s gardens are poorer now, and the whole of Varrowgate is whispering about a hand with no face. You would have preferred they didn\'t.',
   'Every tithe squeezed from a starving realm ends up in the <b>Gilded Counting-House</b> of the Usurers\' Guild. Somewhere among the coin are the keys, the bribes and the old builders\' plans you will need to get into the cathedral.',
   'The usurers trust no one. They keep hounds, captains, a great many locks, and their own thieves: the <b>Velvet Knives</b>. You just came for the coin. Everyone else, it seems, came for you.']},
  9:{k:'Chapter III',t:'The Cathedral of Dawn',ti:2,p:[
   'Its candles never go out. Its bells ring the curfew. Under its vaults the inquisitors pray to a sun they stole.',
   'You never meant to come here. But the gates are shut, the Guild wants you gone, the Order wants you hanged, and the only way out of Varrowgate runs through the <b>Cathedral of Dawn</b>. Its Watcher Eyes see in the dark. Its reliquaries are full of gold. Might as well.']},
  12:{k:'The Feast of Last Light',t:'The Heart of Dawn',ti:2,p:[
   'The bells are ringing. The <b>Inquisitor of Dawn</b> carries the Heart through the nave himself.',
   'You could still walk away. You could also lift it from him: three touches, from behind, unseen, and every power in Ashvale would owe you, or want you dead. For a thief who only wanted to survive the winter, it is a very bad idea. You were always going to do it.']},
 },
 win:'On the thirteenth morning, for the first time in thirty winters, the sun rose whole and red over Ashvale. In the Sumpways they say a hand with no face put it back in the sky.',
 lose:'Under the Lantern Law there is only one sentence. The Hollow Hand will remember you.'
};
