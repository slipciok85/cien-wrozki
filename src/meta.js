// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Meta: suspend save, achievements & unlocks, difficulty, daily heist, tutorial, portraits
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
// ---------- suspend save (between nights only; consumed when loaded)
function saveRun(){if(!G||G.tut||G.daily)return;const o=Object.assign({},G,{ch:null,crates:[]});LS.set('hf-save',{v:1,G:o,flags:G.flags||{}})}
function hasSave(){return !!LS.get('hf-save',null)}
function markNight(){const s=LS.get('hf-save',null);if(!s||!G||G.tut||G.daily)return;s.G.inNight=G.wave;LS.set('hf-save',s)}
function loadRun(){const s=LS.get('hf-save',null);if(!s)return false;LS.del('hf-save');G=s.G;G.ch=CHARS[G.ci];if(G.inNight){G.wave=G.inNight;G.inNight=0;G.carried=0;(G.journal=G.journal||[]).push({w:G.wave,p:'fence',t:'You left in the middle of the night and came back with nothing. The Fence just shrugged.'});G.shopOpen=false;if(G.wave>=12){G.wave=11}}recalcSet();mode='between';G.shopOpen=true;musPlay('shop');showShop();return true}
function dropSave(){LS.del('hf-save')}
// ---------- achievements and unlocks
const ACH=[
 {id:'night1',n:'First Night Out',d:'Survive your first night.'},{id:'ghost',n:'Like Smoke',d:'Finish a night without anyone spotting you.'},{id:'heart',n:'Sunrise',d:'Steal the Heart of Dawn and escape.'},
 {id:'kos10',n:'Lights Out',d:'Knock out 10 guards in one run.'},{id:'freed',n:'No One Hangs Tonight',d:'Free a prisoner of the Lantern Law.'},{id:'disguise',n:'Borrowed Uniform',d:'Disguise yourself as a guard.'},
 {id:'craft',n:'Tinker\'s Bench',d:'Craft something at the workbench.'},{id:'passage',n:'Over the Rooftops',d:'Use a sewer or rooftop passage.'},{id:'bone',n:'Good Boy',d:'Distract a hound with a bone.'},
 {id:'rival',n:'Knife to a Knife Fight',d:'Knock out a Velvet Knife.',unlock:'Vesper'},{id:'roof5',n:'Roof Rat',d:'Use passages 5 times in total.',unlock:'Rook'},{id:'wanted',n:'Most Wanted',d:'Reach five stars of notoriety.'},
 {id:'daily',n:'Daily Bread',d:'Finish a daily heist.'},{id:'tutorial',n:'Back to School',d:'Finish the tutorial.'}];
let ACHV=LS.get('hf-ach',{});const META=LS.get('hf-meta',{pass:0});
function achv(id){if(ACHV[id])return;ACHV[id]=Date.now();LS.set('hf-ach',ACHV);const a=ACH.find(x=>x.id===id);if(!a)return;if(N&&mode==='play')banner(tr('Achievement')+': '+tr(a.n),'#f8d878',3);if(a.unlock)setTimeout(()=>{if(N&&mode==='play')banner(tr('New thief unlocked')+': '+a.unlock,'#7ff5d2',3)},3200);SFX.lvl&&SFX.lvl()}
function charLocked(i){const c=CHARS[i];if(!c.lock)return false;return !ACHV[c.lock]}
function metaTick(){if(!G||!N)return;if((G.tot.kos||0)>=10)achv('kos10');if((G.wanted||0)>=9)achv('wanted');if(G.tot.pass&&G.tot.pass!==META.lastPass){META.pass=(META.pass||0)+(G.tot.pass-(META.lastPass||0));META.lastPass=G.tot.pass;LS.set('hf-meta',META);if(META.pass>=5)achv('roof5')}if(G.tot.rivals)achv('rival')}
// ---------- difficulty
const DIFF={easy:{n:'Easy',sus:0.72,hp:3,time:12,guards:-1},normal:{n:'Normal',sus:1,hp:0,time:0,guards:0},hard:{n:'Hard',sus:1.3,hp:-2,time:-6,guards:2}};
let PREF=LS.get('hf-pref',{diff:'normal',noDogs:false});
function diff(){return DIFF[(G&&G.diff)||'normal']}
// ---------- daily heist: same maps and shops for everybody that day
function dayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function seeded(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function withSeed(tag,f){if(!G||!G.daily)return f();const save=R;R=seeded(hashStr(G.daily+tag));try{return f()}finally{R=save}}
function dailyChar(){return hashStr(dayKey())%6}
function dailyBoard(){return LS.get('hf-daily',{})[dayKey()]||[]}
function dailyRecord(score,ci,wave){const all=LS.get('hf-daily',{});const k=dayKey();const L=all[k]||[];L.push({score:Math.round(score),ci,wave,at:Date.now()});L.sort((a,b)=>b.score-a.score);all[k]=L.slice(0,10);for(const d in all)if(d<k&&Object.keys(all).length>14)delete all[d];LS.set('hf-daily',all);return all[k]}
// ---------- tutorial: night zero
const TUT=[
 {t:'Move with WASD or the arrow keys. Walk to the glowing marker.',ok:()=>D(P.x,P.y,N.tutMark.x,N.tutMark.y)<30,target:()=>N.tutMark},
 {t:'Hold Shift to sneak. Sneaking is slow but quiet. Sneak for a moment.',ok:()=>(N.tutSneak=(N.tutSneak||0)+(P.sneak&&P.moving?1/60:0))>1.2},
 {t:'Hide in a bush: guards can barely see you there.',ok:()=>P.inBush,target:()=>{let b=null,bd=1e9;for(const x of N.bushes){const d=D(x.x,x.y,P.x,P.y);if(d<bd){bd=d;b=x}}return b}},
 {t:'Sneak up behind the guard and stay close to pick their pocket.',ok:()=>N.st.picks>0,target:()=>N.guards.find(g=>g.type==='guard')},
 {t:'Stand by the chest to pick its lock.',ok:()=>N.st.chests>0,target:()=>N.chests.find(c=>!c.open)},
 {t:'Bring your loot to the hideout: in there your sack turns into gold.',ok:()=>N.st.banked>0,target:()=>({x:N.hide.x+55,y:N.hide.y+55})}];
function tutSetup(){N.dur=999;N.curse=null;N.obj=null;N.weather='clear';const g=N.guards.find(g=>g.type==='guard');N.guards=g?[g]:[];if(g){g.purse=Math.max(g.purse,20);g.sp*=0.8}N.rival=null;N.envoy=null;N.prisoner=null;
 const p=randomFreePoint({x:N.hide.x+55,y:N.hide.y+55},260)||{x:N.hide.x+200,y:N.hide.y+80};N.tutMark=p;G.tutStep=0;N.tip=null}
function tutUpdate(){if(!G.tut||mode!=='play')return;const st=TUT[G.tutStep];if(!st)return;if(st.ok()){G.tutStep++;SFX.lvl();if(G.tutStep>=TUT.length){achv('tutorial');banner('Tutorial complete!','#7ff5d2',3);setTimeout(()=>{if(G&&G.tut){mode='between';showTutDone()}},2200)}}}
function tutDraw(){if(!G||!G.tut)return;const st=TUT[G.tutStep];if(!st)return;const lines=wrapT(st.t,VWW-30),h=lines.length*12+20,y=VHH-(touchMode?70:40)-h;panel(10,y,VWW-20,h,true);T(`${G.tutStep+1}/${TUT.length}`,16,y+12,'#7ff5d2');lines.forEach((l,i)=>T(l,VWW/2,y+14+i*12,'#fce0a8',{al:'center'}));
 const tg=st.target&&st.target();if(tg){const ax=BX(tg.x),ay=BY(tg.y)-24-Math.round(Math.abs(Math.sin(N.time*4))*4);s.fillStyle='#000';s.beginPath();s.moveTo(ax-6,ay-8);s.lineTo(ax+6,ay-8);s.lineTo(ax,ay);s.fill();s.fillStyle='#7ff5d2';s.beginPath();s.moveTo(ax-4,ay-7);s.lineTo(ax+4,ay-7);s.lineTo(ax,ay-2);s.fill()}}
// ---------- portraits: busts in the same 4-tone style, for dialogs and the journal
const PORT={};
function portrait(kind){if(PORT[kind])return PORT[kind];const c=mkC(40,40),x=c.getContext('2d'),P2=(col,X,Y,W,H)=>col&&px(x,col,X,Y,W||1,H||1);
 const spec={thief:{bg:'#14202c',cloth:G&&G.ch?G.ch.c:'#7ff5d2',hood:1,eyes:'#fcfcfc'},envoy:{bg:'#1c2814',cloth:'#2e8b3a',hat:'#1c1c1c',skin:'#f0a888',beard:'#5a3818'},usurer:{bg:'#24142c',cloth:'#7a3aa8',hat:'#3c1c4c',skin:'#e8b890',chain:1},
  priest:{bg:'#20202c',cloth:'#ece6d4',hood:1,hoodC:'#d8d0c0',skin:'#e8b890'},mask:{bg:'#2c1014',cloth:'#8a1830',mask:'#000',skin:'#f0c0a0',hair:'#1c1010'},fence:{bg:'#2c2014',cloth:'#6a4a28',hat:'#4a3018',skin:'#d89870',beard:'#8c8c8c'},
  fae:{bg:'#0c2c2c',cloth:'#7ff5d2',skin:'#c8f8e8',hair:'#a4e4fc',wings:1},inquisitor:{bg:'#2c1c0c',cloth:'#f4efe2',mitre:1,skin:'#e8b890',beard:'#e8e8e8'},prisoner:{bg:'#1c1c1c',cloth:'#6a5a4a',skin:'#d89870',hair:'#503018',beard:'#6a4a2a'}}[kind]||PORTX[kind]||{bg:'#202020',cloth:'#7c7c7c',skin:'#e8b890'};
 const B=T4(spec.bg),C=T4(spec.cloth),S=T4(spec.skin||'#e8b890');
 for(let y=0;y<40;y++){x.fillStyle=y<20?B[1]:B[0];x.fillRect(0,y,40,1)}if(spec.wings){P2('rgba(200,255,240,.6)',2,10,10,18);P2('rgba(200,255,240,.6)',28,10,10,18)}
 // shoulders
 P2(C[0],4,30,32,10);P2(C[1],5,29,30,11);P2(C[2],7,29,18,4);P2(C[3],9,29,8,1);if(spec.chain){for(let i=0;i<8;i++)P2('#f8d878',12+i*2,32+(i%2),1,1)}
 // head
 P2(S[0],12,10,16,19);P2(S[1],12,10,15,18);P2(S[2],13,10,11,15);P2(S[3],14,11,4,2);P2(S[0],11,17,2,5);P2(S[0],27,17,2,5);
 P2('#fcfcfc',15,18,3,2);P2('#fcfcfc',22,18,3,2);P2('#000',16,18,2,2);P2('#000',23,18,2,2);P2(S[0],15,16,4,1);P2(S[0],22,16,4,1);P2(S[0],19,20,2,4);P2(S[0],17,26,6,1);
 if(spec.beard){const Bd=T4(spec.beard);P2(Bd[1],13,24,14,7);P2(Bd[2],14,24,10,4);P2(S[0],17,26,6,1)}
 if(spec.hair){const H=T4(spec.hair);P2(H[1],11,7,18,6);P2(H[2],13,7,10,3);P2(H[1],11,12,2,10);P2(H[1],27,12,2,10)}
 if(spec.hat){const H=T4(spec.hat);P2(H[0],8,8,24,3);P2(H[1],12,2,16,7);P2(H[2],13,2,10,3);P2(H[3],14,2,3,1)}
 if(spec.mask){P2(spec.mask,12,16,16,5);P2('#f8d878',15,18,3,1);P2('#f8d878',22,18,3,1);P2('#5a1020',11,15,18,1)}
 if(spec.hood){const H=T4(spec.hoodC||spec.cloth);P2(H[0],8,6,24,26);P2(H[1],9,6,22,24);P2(H[2],11,6,14,8);P2(H[3],13,6,5,1);P2('#100810',12,13,16,15);P2(spec.eyes||'#fcfcfc',15,19,2,1);P2(spec.eyes||'#fcfcfc',23,19,2,1)}
 if(spec.mitre){P2('#f0b020',12,0,16,10);P2('#f8f4ec',13,0,14,10);P2('#f0b020',19,0,2,10);P2('#d02020',17,3,6,3)}
 x.fillStyle='#000';x.fillRect(0,0,40,1);x.fillRect(0,39,40,1);x.fillRect(0,0,1,40);x.fillRect(39,0,1,40);x.fillStyle='#ac7c00';x.fillRect(1,1,38,1);x.fillRect(1,1,1,38);
 PORT[kind]=c.toDataURL();return PORT[kind]}
function portraitImg(kind,sz){return `<img class="pix portrait" src="${portrait(kind)}" width="${sz||64}" height="${sz||64}" alt="">`}
