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
function portraitImg(kind,sz){return `<img class="pix portrait" src="${portrait(kind)}" width="${sz||64}" height="${sz||64}" alt="">`}
