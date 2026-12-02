// ================= DANE
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(R()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,D=(a,b,c,d)=>Math.hypot(c-a,d-b);
const TAU=Math.PI*2;
const angD=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const fmt=v=>String(Math.round(v*10)/10).replace('.',',');
const fmt2=v=>(Math.round(v*100)/100).toFixed(2).replace('.',',').replace(/0$/,'');
const W=1600,H=1000,BW=24,CELL=40,GW=40,GH=25;

const SN={maxHp:'Życie',speed:'Szybkość',stealth:'Cień',silence:'Cisza',finesse:'Zręczność',greed:'Chciwość',gadget:'Pomysłowość',range:'Zasięg',armor:'Pancerz',dodge:'Unik',luck:'Szczęście',fence:'Paser',regen:'Regeneracja'};
const SD={maxHp:'Ile razy możesz dać się złapać.',speed:'Prędkość ruchu.',stealth:'Jak trudno cię dostrzec w świetle.',silence:'Jak cicho stąpasz.',finesse:'Szybkość kradzieży i otwierania zamków.',greed:'Wartość każdego łupu.',gadget:'Krótsze odnowienie gadżetów.',range:'Zasięg gadżetów i magnesu.',armor:'Mniejsze obrażenia, gdy cię złapią.',dodge:'Szansa, że wyrwiesz się z uścisku.',luck:'Lepsze przedmioty w sklepie i w skrzyniach.',fence:'Złoto od pasera po każdej nocy.',regen:'Odzyskiwanie życia w trakcie nocy.'};
const PCT={speed:1,stealth:1,silence:1,finesse:1,greed:1,gadget:1,range:1,dodge:1};
const TIERN=['I','II','III','IV'],TIERC=['#c8ccd4','#5fb4ff','#c38bff','#ff6b5b'];
const RARN=['Zwykły','Niezwykły','Rzadki','Legendarny'],RARC=['#c8ccd4','#5fb4ff','#c38bff','#ff6b5b'];
const GD={
 sling:{n:'Proca',cls:'zab',cd:[6,5,4,3],price:18,d:t=>'Gdy ktoś zaczyna cię podejrzewać, rzuca kamyk za jego plecy — strażnik idzie sprawdzić hałas.'+(t>=2?' Działa nawet na pościg.':'')},
 water:{n:'Strzała wodna',cls:'str',cd:[10,8.5,7,5.5],dur:[9,13,17,24],price:22,d:t=>`Gdy stoisz w świetle, gasi pochodnię, która oświetla cię najmocniej (${GD.water.dur[t]} s).`},
 moss:{n:'Strzała z mchem',cls:'str',cd:[8,6.5,5,4],rad:[55,70,85,105],price:16,d:t=>`Gdy biegniesz w pobliżu straży, rozkłada mech (promień ${GD.moss.rad[t]}). Na mchu kroki są niemal bezgłośne.`},
 jack:{n:'Pałka',cls:'rek',cd:[8,6.5,5,3.5],ko:[7,9,12,16],price:24,d:t=>`Ogłusza nieświadomego strażnika, gdy stoisz mu za plecami (${GD.jack.ko[t]} s). Upuszcza sakiewkę.`+(t<1?' Kapitan odporny.':'')},
 smoke:{n:'Bomba dymna',cls:'zab',cd:[15,12,10,8],rad:[80,100,120,145],dur:[4,4.5,5,6],price:26,d:t=>`Gdy pościg jest tuż-tuż, wybucha chmurą dymu (${GD.smoke.rad[t]}). Strażnicy tracą cię z oczu.`},
 dart:{n:'Strzałka usypiająca',cls:'str',cd:[12,10,8,6],sl:[3,4,5.5,7.5],price:28,d:t=>`Strzela w ścigającego cię strażnika — zasypia na ${fmt(GD.dart.sl[t])} s.`},
 decoy:{n:'Wabik-iluzja',cls:'zab',cd:[18,15,12,9],dur:[3,4,5,6.5],price:30,d:t=>`Gdy cię gonią, zostawia iluzję, za którą biegnie pościg (${fmt(GD.decoy.dur[t])} s). Na chwilę znikasz.`},
 magnet:{n:'Złodziejski magnes',cls:'rek',passive:1,rad:[90,120,150,190],price:16,d:t=>`Przyciąga łupy z promienia ${GD.magnet.rad[t]}.`},
};
const CLS={zab:'Zabawki',str:'Strzały',rek:'Ręce'};
const SETB={zab:[{gadget:8},{gadget:18}],str:[{range:12},{range:25,stealth:5}],rek:[{finesse:15},{finesse:30,greed:8}]};
const ITEMS=[
 {id:'slippers',n:'Miękkie kapcie',r:0,p:16,m:{silence:12,speed:-3},ic:['boot','#a07a5a']},
 {id:'hood',n:'Ciemny kaptur',r:0,p:18,m:{stealth:7},ic:['hood','#3a4a5a']},
 {id:'bandage',n:'Bandaże',r:0,p:14,m:{maxHp:2},ic:['cross','#e8e0d0']},
 {id:'fingers',n:'Zwinne palce',r:0,p:15,m:{finesse:15},ic:['hand','#e0b080']},
 {id:'pouch',n:'Pusta sakiewka',r:0,p:17,m:{greed:8},ic:['pouch','#a87a3a']},
 {id:'coffee',n:'Kawa z cykorii',r:0,p:15,m:{speed:8,silence:-5},ic:['cup','#c8c8d0']},
 {id:'coin2',n:'Moneta z dwiema reszkami',r:0,p:14,m:{luck:10},ic:['coin']},
 {id:'vest',n:'Skórzana kamizelka',r:0,p:18,m:{armor:1,speed:-2},ic:['vest','#8a5a2a']},
 {id:'grease',n:'Smar do zawiasów',r:0,p:16,m:{gadget:8},ic:['flask','#6a8a3a']},
 {id:'spy',n:'Lunetka',r:0,p:14,m:{range:15},ic:['spy']},
 {id:'bread',n:'Suchary',r:0,p:14,m:{regen:2},ic:['bread','#d0a060']},
 {id:'whisk',n:'Kocie wąsy',r:0,p:17,m:{dodge:6},ic:['cat','#8a8a90']},
 {id:'cloak',n:'Peleryna nocy',r:1,p:34,m:{stealth:13,maxHp:-1},ic:['hood','#3a2a6a']},
 {id:'felt',n:'Filcowe buty',r:1,p:32,m:{silence:22,speed:-5},ic:['boot','#5a6a8a']},
 {id:'belt',n:'Pas z narzędziami',r:1,p:38,m:{gadget:14,range:10},ic:['pouch','#6a4a2a']},
 {id:'ledger',n:'Notes pasera',r:1,p:34,m:{fence:8},ic:['book','#7a2a2a']},
 {id:'rat',n:'Oswojony szczur',r:1,p:38,m:{},sp:'Co 9 s szczur przebiega za plecami losowego strażnika i hałasuje.',ic:['rat','#8a7a6a']},
 {id:'hourglass',n:'Klepsydra nocy',r:1,p:40,m:{},sp:'Każda noc trwa o 5 s dłużej.',ic:['hourglass']},
 {id:'teeth',n:'Złote zęby',r:1,p:32,m:{finesse:5},sp:'Każda kradzież z kieszeni daje +4 zł.',ic:['tooth']},
 {id:'mirror',n:'Lusterko na kiju',r:1,p:36,m:{},sp:'Podejrzliwość strażników rośnie o 15% wolniej.',ic:['mirror']},
 {id:'piggy',n:'Świnka skarbonka',r:1,p:42,m:{},sp:'Na koniec nocy +8% złota z sejfu (maks. 30).',ic:['pig','#f0a0b0']},
 {id:'gloves',n:'Grube rękawice',r:1,p:30,m:{armor:2,finesse:-8},ic:['hand','#6a4a2a']},
 {id:'dust',n:'Pyłek wróżki',r:2,p:58,m:{speed:4},sp:'Przewrót odnawia się 35% szybciej i jest bezgłośny.',max:1,ic:['sparkle']},
 {id:'crystal',n:'Mroczny kryształ',r:2,p:62,m:{},sp:'Wszystkie pochodnie świecą o 18% słabiej.',max:3,ic:['crystal','#5a3a9a']},
 {id:'amulet',n:'Amulet Wróżki',r:2,p:56,m:{maxHp:1},sp:'Każda kradzież z kieszeni leczy 1 życia.',ic:['amulet']},
 {id:'bell',n:'Dzwoneczek chciwości',r:2,p:50,m:{greed:30,silence:-15},ic:['bell','#f0c040']},
 {id:'second',n:'Drugi oddech',r:2,p:66,m:{},sp:'Raz na noc przeżywasz złapanie z 1 życiem.',max:1,ic:['heart','#e04050']},
 {id:'deep',n:'Kieszenie bez dna',r:2,p:52,m:{},sp:'Gdy cię złapią, nie gubisz łupów z worka.',max:1,ic:['pouch','#3a2a4a']},
 {id:'invis',n:'Peleryna-niewidka',r:3,p:105,m:{},sp:'Gdy ktoś podniesie alarm, znikasz na 2,5 s (co 20 s).',max:1,ic:['hood','#b8c8e0']},
 {id:'key',n:'Klucz do wszystkich zamków',r:3,p:95,m:{},sp:'Skrzynie otwierają się od razu, a każdej nocy jest jedna więcej.',max:1,ic:['key']},
 {id:'crown',n:'Korona Złodzieja',r:3,p:115,m:{greed:25,stealth:10,finesse:20,maxHp:-3},ic:['crown']},
 {id:'eclipse',n:'Zaćmienie w słoiku',r:3,p:90,m:{},sp:'Przez pierwsze 12 s każdej nocy wszystkie pochodnie są zgaszone.',max:1,ic:['jar']},
];
const IT={};for(const i of ITEMS)IT[i.id]=i;
// --- talizmany (jak jokery: pasywne, warunkowe, 5 miejsc)
const TAL=[
 {id:'mask',n:'Maska Błazna',r:0,p:10,d:'Mnożnik worka startuje od ×1,5 zamiast ×1.',ic:['decoy']},
 {id:'raven',n:'Kruk Złodziej',r:1,p:14,d:'Co trzecia kradzież z kieszeni tej nocy jest warta podwójnie i daje +0,5 mnożnika.',ic:['pouch','#2a2a3a']},
 {id:'blind',n:'Ślepa Latarnia',r:0,p:9,d:'Każda zgaszona przez ciebie pochodnia daje dodatkowo +0,2 mnożnika.',ic:['water']},
 {id:'ear',n:'Kocie Ucho',r:1,p:12,d:'Siedząc w kryjówce cienia blisko czujnego strażnika, zyskujesz +0,1 mnożnika na sekundę (maks. +1,5 na noc).',ic:['cat','#c08a5a']},
 {id:'moon',n:'Księżycowa Moneta',r:1,p:13,d:'Co ósma moneta jest srebrna i warta pięć razy więcej.',ic:['coin']},
 {id:'prayer',n:'Cicha Modlitwa',r:1,p:12,d:'Pierwsze wykrycie każdej nocy nie zrywa łańcucha mnożnika.',ic:['heart','#e8e0f0']},
 {id:'fish',n:'Gruba Ryba',r:2,p:16,d:'Sakiewki kapitanów są warte trzy razy więcej. Ogłuszenie kapitana: +1 mnożnika.',ic:['crown']},
 {id:'lastbell',n:'Ostatni Dzwon',r:1,p:11,d:'O świcie (ostatnie 10 s nocy) każdy łup jest wart podwójnie.',ic:['bell','#c0c8d8']},
 {id:'empty',n:'Pusty Kufer',r:1,p:12,d:'+0,3 startowego mnożnika za każde wolne miejsce na gadżet.',ic:['key','#a0a0b0']},
 {id:'sharp',n:'Talia Szulera',r:0,p:8,d:'Pierwsze losowanie towaru w każdym sklepie jest darmowe, a konstelacje tańsze o 30%.',ic:['star']},
 {id:'magpie',n:'Oko Sroki',r:1,p:13,d:'Klejnotów pojawia się o 40% więcej, a każdy daje +0,15 mnożnika.',ic:['crystal','#7ff5d2']},
 {id:'heart',n:'Chciwe Serce',r:2,p:18,d:'Przy wnoszeniu łupu: +1 mnożnika za każde pełne 100 zł w worku.',ic:['heart','#d02030']},
];
const TL={};for(const t of TAL)TL[t.id]=t;
// --- konstelacje (jak planety: podnoszą poziom rodzaju łupu)
const CONST=[
 {id:'coin',n:'Konstelacja Sowy',what:'Monety',d:l=>`Monety warte +${l} zł`,ic:['coin']},
 {id:'gem',n:'Konstelacja Sroki',what:'Klejnoty',d:l=>`Klejnoty +${3*l} zł i +${fmt2(0.1+0.05*l)} mnożnika`,ic:['crystal','#ff7ab6']},
 {id:'purse',n:'Konstelacja Lisa',what:'Sakiewki',d:l=>`Sakiewki +${30*l}% i +${fmt2(0.25+0.1*l)} mnożnika`,ic:['pouch','#c86a2a']},
 {id:'chest',n:'Konstelacja Kreta',what:'Skrzynie',d:l=>`Skrzynie +${50*l}% złota i +${fmt2(0.3+0.15*l)} mnożnika`,ic:['key']},
 {id:'ko',n:'Konstelacja Nietoperza',what:'Ogłuszenia',d:l=>`Ogłuszenie daje +${fmt2(0.15+0.1*l)} mnożnika`,ic:['jack']},
];
const CN={};for(const c of CONST)CN[c.id]=c;
// --- klątwy nocy (co trzecia noc)
const CURSES=[
 {id:'full',n:'Pełnia',d:'Księżyc świeci jasno — w mroku widać cię wyraźniej.'},
 {id:'dogs',n:'Psia Wachta',d:'Połowa strażników to psy.'},
 {id:'creak',n:'Skrzypiące Podłogi',d:'Każdy krok jest o połowę głośniejszy.'},
 {id:'locks',n:'Zardzewiałe Zamki',d:'Skrzynie otwierają się dwa razy dłużej.'},
 {id:'watch',n:'Czujne Oczy',d:'Strażnicy nabierają podejrzeń o 30% szybciej.'},
 {id:'short',n:'Krótka Noc',d:'Noc jest o ćwierć krótsza.'},
 {id:'lead',n:'Ołowiany Worek',d:'Im pełniejszy worek, tym wolniej się poruszasz (do −30%).'},
];
const CU={};for(const c of CURSES)CU[c.id]=c;
const LVS=[['maxHp',[1,2,3,4]],['speed',[3,5,8,12]],['stealth',[3,5,7,10]],['silence',[4,6,9,13]],['finesse',[6,10,15,22]],['greed',[4,7,10,14]],['gadget',[4,7,10,15]],['range',[6,10,15,22]],['armor',[1,1,2,3]],['dodge',[2,4,6,9]],['luck',[5,8,12,18]],['fence',[3,5,8,12]],['regen',[1,2,3,4]]];
const CHARS=[
 {n:'Pyłka',t:'Wróżka-złodziejka',c:'#7ff5d2',d:'Lekko świeci, ale jej przewrót to Błysk: krótki, bezgłośny skok, w którym znika z oczu.',m:{maxHp:-2,stealth:-6,range:15},start:['magnet'],f:{blink:1}},
 {n:'Szczurek',t:'Kieszonkowiec',c:'#e0b080',d:'Kradnie z kieszeni o połowę szybciej, a każda sakiewka jest warta o połowę więcej.',m:{finesse:10},start:['jack'],f:{pickSpd:1.5,pickBonus:.5}},
 {n:'Mgła',t:'Cień',c:'#8fa3ff',d:'Prawie niewidoczna i cicha jak kot, ale wytrzyma niewiele.',m:{stealth:25,silence:15,maxHp:-4},start:['water'],f:{}},
 {n:'Zębatka',t:'Majsterkowicz',c:'#ffb35c',d:'Dwa gadżety na start i szybsze odnowienia. Za to cięższe kroki.',m:{gadget:25,speed:-8,silence:-10},start:['sling','smoke'],f:{}},
 {n:'Sroka',t:'Chciwiec',c:'#ffd36b',d:'Łupy warte o 40% więcej. Alarm rośnie szybciej, a co noc pilnuje cię jeden strażnik więcej.',m:{greed:40,luck:10},start:['sling'],f:{alarmMul:1.4,extraGuard:1}},
 {n:'Szept',t:'Duch',c:'#e8eef5',d:'Nie nosi gadżetów. Za każdą noc bez alarmu dostaje potrójną premię Ducha.',m:{stealth:18,silence:20},start:[],f:{noGadgets:1,ghostMul:3}},
];
const THEMES=[
 {n:'Ogród Wróżek',ambient:'#0c1a1e',carpet:'moss',dark:[6,14,22]},
 {n:'Skarbiec Kupców',ambient:'#140e10',carpet:'rug',dark:[12,8,14]},
 {n:'Katedra Świtu',ambient:'#0e0c1c',carpet:'runner',dark:[8,8,20]},
];
const GT={
 guard:{n:'Strażnik',r:13,fov:1.25,range:230,sp:52,sc:138,purse:1},
 dog:{n:'Pies',r:11,fov:1.7,range:150,sp:70,sc:190,smell:85},
 lamp:{n:'Latarnik',r:13,fov:1.2,range:250,sp:48,sc:132,lantern:150,purse:1.4},
 eye:{n:'Oko Strażnicze',r:15,fov:.62,range:340},
 captain:{n:'Kapitan',r:16,fov:1.5,range:270,sp:58,sc:160,purse:3,shout:420},
 boss:{n:'Inkwizytor Świtu',r:22,fov:1.7,range:320,sp:40,sc:128,lantern:230,shout:700},
};
const OBJ=[
 {id:'picks',f:w=>2+Math.floor(w/3),t:n=>`Okradnij ${n} strażników`,v:()=>N.st.picks},
 {id:'gems',f:w=>3+Math.floor(w/2),t:n=>`Zbierz ${n} klejnotów`,v:()=>N.st.gems},
 {id:'chests',f:()=>N.chests.length,t:n=>`Otwórz wszystkie skrzynie (${n})`,v:()=>N.st.chests},
 {id:'bank',f:w=>60+w*20,t:n=>`Wnieś ${n} zł do kryjówki`,v:()=>N.st.banked},
 {id:'mult',f:w=>w<4?2:w<8?3:4,t:n=>`Wnieś łup z mnożnikiem ×${n}`,v:()=>N.st.bestMult},
 {id:'ghost',f:()=>1,t:()=>'Przetrwaj noc bez alarmu',v:()=>0,end:1},
 {id:'torch',f:()=>3,t:n=>`Zgaś ${n} pochodnie`,v:()=>N.st.torches,need:'water'},
 {id:'kos',f:w=>2+Math.floor(w/4),t:n=>`Ogłusz ${n} strażników`,v:()=>N.st.kos,need:'jack'},
];
