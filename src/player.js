// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Player systems: disguise, notoriety, accomplices, crafting
// ---------- disguise: take the uniform of a knocked-out guard
function tryDisguise(){if(P.disg)return false;for(const g of N.guards){if(g.boss||g.type==='dog'||g.type==='eye')continue;if(!(g.ko>0||g.sleep>0||g.down))continue;if(D(g.x,g.y,P.x,P.y)>30||g.stripped)continue;
  g.stripped=true;P.disg={t:24*(G.f.disgMul||1),skin:g.skin};banner('Disguised as a guard!','#7ff5d2',2.4);parts(P.x,P.y-20,12,'#bcbcbc',60,0.5);SFX.pick();say(P,pick(['Fits like a glove.','A bit tight…','Who, me? Just on patrol.']),1.8);
  if(!G.tipDisg){G.tipDisg=1;N.tip={s:'In a guard\'s uniform most guards ignore you. Hounds and captains are not fooled, and stealing or running into a fight blows your cover.',t:7}}typeof achv==='function'&&achv('disguise');return true}return false}
function disgMul(g){if(!P.disg)return 1;if(g.type==='dog'||g.type==='captain'||g.boss)return 1;return 0.15}
function updDisguise(dt){if(!P.disg)return;P.disg.t-=dt;if(P.disg.t<=0){P.disg=null;banner('Your disguise is off.','#bcbcbc',1.6);return}
 if(N.guards.some(g=>g.state==='alert'&&g.type!=='dog'&&g.ko<=0&&g.sleep<=0&&D(g.x,g.y,P.x,P.y)<220)){P.disg=null;banner('Your cover is blown!','#f87858',2);for(const g of N.guards)if(g.state==='alert'&&D(g.x,g.y,P.x,P.y)<220){say(g,pick(['Impostor!','That is not one of ours!']),1.8);break}}}
// ---------- notoriety: wanted posters, sharper guards, bribes
function wantedMul(){return 1+0.04*(G.wanted||0)}
function wantedAfterNight(){const sp=N.st.spotted;let d=sp===0?-1:Math.min(3,Math.ceil(sp/2));G.wanted=clamp((G.wanted||0)+d,0,10);return d}
function bribeCost(){return 20+12*(G.wanted||0)+G.wave*4}
function placePosters(){N.posters=[];const n=Math.min(6,G.wanted||0);for(let i=0;i<n;i++){const o=pick(N.obs.filter(o=>o.k==='w'||o.bwall));if(!o)break;N.posters.push({x:o.x+rnd(10,Math.max(12,o.w-10)),y:o.y+o.h+1,ph:R()*6})}}
// ---------- accomplices hired between nights (paid at the start of each night)
const ALLIES={kid:{n:'Lookout kid',d:'Sits on the rooftops and whistles when an unaware guard walks towards you.',fee:w=>8+w*2},
 pick:{n:'Pickpocket partner',d:'Every 25 s lifts a purse from a patrolling guard somewhere on the map (half value, straight into your sack).',fee:w=>14+w*3},
 runner:{n:'Fence\'s runner',d:'Waits outside with a cart: dawn outside the hideout costs you 15% of the sack instead of 40%.',fee:w=>12+w*2}};
function payAlly(){if(!G.ally)return;const f=ALLIES[G.ally].fee(G.wave);if(G.bank>=f){G.bank-=f;N.allyPaid=f}else{N.allyLeft=G.ally;G.ally=null}}
function updAlly(dt){if(G.ally==='pick'&&mode==='play'){N.pickT=(N.pickT==null?25:N.pickT)-dt;if(N.pickT<=0){N.pickT=25;const gs=N.guards.filter(g=>g.purse>0&&g.state==='patrol'&&!g.boss&&D(g.x,g.y,P.x,P.y)>200);if(gs.length){const g=pick(gs),v=g.purse*0.5;g.purse=0;G.carried+=v;N.st.gold+=v;G.tot.gold+=v;banner(`Your partner lifted a purse: +${Math.round(v)}`,'#ffd36b',2.2);parts(g.x,g.y-20,8,'#ffd36b',50,0.5)}}}
 if(G.ally==='kid'&&P){const k=N.kid||(N.kid={x:P.x,y:P.y,anim:0,face:0});const tx=P.x-Math.cos(P.face)*34,ty=P.y-Math.sin(P.face)*20,d=D(k.x,k.y,tx,ty);if(d>4){const s2=Math.min(d,(d>60?170:90)*dt);k.x+=(tx-k.x)/d*s2;k.y+=(ty-k.y)/d*s2;k.anim+=s2;k.face=Math.atan2(ty-k.y,tx-k.x);k.mv=true}else k.mv=false}}
// ---------- crafting
const MATS={meat:{n:'Scrap of meat',c:'#e05050'},powder:{n:'Sleeping powder',c:'#9878f8'},cloth:{n:'Cloth',c:'#5878c8'},oil:{n:'Lamp oil',c:'#e8b830'}};
const RECIPES=[{id:'bone',n:'Juicy Bone',need:{meat:1,powder:1},give:{gadget:'bone'}},{id:'smoke',n:'Smoke Bomb',need:{powder:1,cloth:1},give:{gadget:'smoke'}},{id:'moss',n:'Moss Arrow',need:{cloth:1,oil:1},give:{gadget:'moss'}},
 {id:'oil',n:'Lock oil',need:{oil:2},give:{buff:'locks'},d:'Next night, chests open twice as fast.'},{id:'kit',n:'Disguise kit',need:{cloth:2,oil:1},give:{buff:'disg'},d:'Start the next night already disguised as a guard.'}];
function dropMat(x,y,m){m=m||pick(Object.keys(MATS));const b=R()*TAU,s=rnd(50,110);N.loot.push({k:'mat',m,v:0,x,y,vx:Math.cos(b)*s,vy:Math.sin(b)*s,t:0,r:4,ph:R()*4})}
function pickMat(l){G.mats=G.mats||{};G.mats[l.m]=(G.mats[l.m]||0)+1;txt(l.x,l.y-12,'+1 '+MATS[l.m].n,MATS[l.m].c);SFX.pick()}
function canCraft(r){G.mats=G.mats||{};for(const k in r.need)if((G.mats[k]||0)<r.need[k])return false;if(r.give.gadget&&(G.f.noGadgets||G.gadgets.length>=6))return false;return true}
function craft(id){const r=RECIPES.find(x=>x.id===id);if(!r||!canCraft(r))return;for(const k in r.need)G.mats[k]-=r.need[k];if(r.give.gadget){G.gadgets.push({id:r.give.gadget,t:0,cd:1.5});recalcSet&&recalcSet()}else{G.buff=G.buff||{};G.buff[r.give.buff]=1}SFX.buy&&SFX.buy();typeof achv==='function'&&achv('craft')}
function drawMat(l,z){const c=MATS[l.m].c;FR('#000000',l.x-5,l.y-9-z,10,9);FR(c,l.x-4,l.y-8-z,8,7);FR('#fcfcfc',l.x-3,l.y-7-z,2,2);if(l.m==='oil'){FR('#7c5c20',l.x-1,l.y-11-z,2,3)}if(l.m==='powder'){FR('#5a3c9a',l.x-4,l.y-3-z,8,2)}}
// ---------- shop section
function underworldHtml(){const wd=G.wanted||0,stars='★'.repeat(Math.min(5,Math.ceil(wd/2)))+'☆'.repeat(5-Math.min(5,Math.ceil(wd/2))),bc=bribeCost();G.mats=G.mats||{};
 const allies=Object.keys(ALLIES).map(k=>{const a=ALLIES[k],f=a.fee(G.wave+1),hired=G.ally===k;return `<div class="ally${hired?' on':''}"><b>${a.n}</b><p>${a.d}</p><div class="row"><span class="tg">${f}g / night</span>${hired?`<button class="btn sm" data-a="fire">Dismiss</button>`:`<button class="btn sm pri" data-a="hire" data-v="${k}">Hire</button>`}</div></div>`}).join('');
 const mats=Object.keys(MATS).map(k=>`<span class="chip"><i class="mat" style="background:${MATS[k].c}"></i>${MATS[k].n} ×${G.mats[k]||0}</span>`).join('');
 const rec=RECIPES.map(r=>{const need=Object.entries(r.need).map(([k,v])=>`${v}× ${MATS[k].n}`).join(' + ');return `<div class="recipe"><b>${r.give.gadget?GD[r.give.gadget].n:r.n}</b><span class="tg">${need}</span>${r.d?`<p>${r.d}</p>`:''}<button class="btn sm${canCraft(r)?' pri':''}" data-a="craft" data-v="${r.id}" ${canCraft(r)?'':'disabled'}>Craft</button></div>`}).join('');
 return `<div class="box" style="margin-top:12px"><h4>The Underworld</h4><div class="wanted"><span>Wanted</span><b class="stars">${stars}</b><button class="btn sm" data-a="bribe" ${wd>0&&G.bank>=bc?'':'disabled'}>Bribe the watch (−2) · ${bc}g</button></div><p class="tg">The more often you are seen, the more posters go up and the sharper the guards. A night with no one spotting you lowers it.</p><div class="allies">${allies}</div></div>
 <div class="box" style="margin-top:12px"><h4>Workbench</h4><div class="chips">${mats}</div><div class="recipes">${rec}</div></div>`}
