// Heist Fever: Last Light (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= CARDS: deck, poker hands, scoring, card faces
let CID=1;
const mkCard=(r,s,e)=>({id:CID++,r,s,e:e||null});
function newDeck(){const d=[];for(let s=0;s<4;s++)for(let r=2;r<=14;r++)d.push(mkCard(r,s));return d}
const hasSuit=(c,s)=>c.e==='wild'||c.s===s;
function debuffed(c){if(!G||!G.rule)return false;if(G.rule.id==='dawn')return c.r>=11&&c.r<=13;return G.rule.suit!==undefined&&(c.e==='wild'||c.s===G.rule.suit)}

// best poker hand among up to 5 cards
function evalHand(cards){const n=cards.length,cnt={};for(const c of cards)cnt[c.r]=(cnt[c.r]||0)+1;
 const groups=Object.entries(cnt).map(([r,k])=>({r:+r,k})).sort((a,b)=>b.k-a.k||b.r-a.r);
 let flush=false;if(n===5)for(let s=0;s<4;s++)if(cards.every(c=>hasSuit(c,s)))flush=true;
 let straight=false;if(n===5&&groups.length===5){const rs=cards.map(c=>c.r).sort((a,b)=>a-b);straight=rs[4]-rs[0]===4||rs.join()==='2,3,4,5,14'}
 const top=groups[0]?groups[0].k:0,sec=groups[1]?groups[1].k:0;
 const has={pair:top>=2,two:top>=2&&sec>=2,three:top>=3,straight,flush,four:top>=4};
 const by=(...rs)=>cards.filter(c=>rs.includes(c.r));
 let h,sc;
 if(top===5){h='five';sc=cards}
 else if(straight&&flush){h='sflush';sc=cards}
 else if(top===4){h='four';sc=by(groups[0].r)}
 else if(top===3&&sec>=2){h='full';sc=cards}
 else if(flush){h='flush';sc=cards}
 else if(straight){h='straight';sc=cards}
 else if(top===3){h='three';sc=by(groups[0].r)}
 else if(top===2&&sec===2){h='two';sc=by(groups[0].r,groups[1].r)}
 else if(top===2){h='pair';sc=by(groups[0].r)}
 else{h='high';sc=n?[cards.slice().sort((a,b)=>b.r-a.r)[0]]:[]}
 return{h:HI[h],scoring:sc,has}}

const handBase=i=>{const H=HANDS[i],l=G.hl[i];return{chips:H.c+(l-1)*H.up[0],mult:H.m+(l-1)*H.up[1]}};
// full scoring of a played hand, with a step list for the animation
function scoreHand(cards){const ev=evalHand(cards),b=handBase(ev.h);
 const x={h:ev.h,has:ev.has,scoring:ev.scoring,chips:b.chips,mult:b.mult,xm:1,gold:0,heal:0,steps:[],broke:[]};
 const once=(c,first)=>{if(debuffed(c)){x.steps.push({id:c.id,t:'✕',col:'#a8a090'});return}
  const c0=x.chips,m0=x.mult;x.chips+=rankChips(c.r);
  if(c.e==='bonus')x.chips+=30;if(c.e==='mult')x.mult+=4;if(c.e==='gild')x.gold+=2;
  for(const j of G.jokers){const J=JI[j.id];if(J.card)J.card(c,x)}
  let xs='';if(c.e==='steel'){x.xm*=1.5;xs=' ×1.5'}if(c.e==='glass'){x.xm*=2;xs=' ×2';if(Math.random()<0.25)x.broke.push(c.id)}
  const dc=x.chips-c0,dm=x.mult-m0;x.steps.push({id:c.id,t:'+'+dc+(dm?' +'+dm+'m':'')+xs,col:dm||xs?'#ff7a5e':'#7aa8ff'})};
 ev.scoring.forEach((c,i)=>{once(c);if(i===0&&hasJ('mirror'))once(c)});
 for(const j of G.jokers){const J=JI[j.id];if(J.hand)J.hand(x)}
 x.mult=Math.round(x.mult*x.xm*10)/10;
 // weapon levels: one per scoring card suit, cycling, up to the hand's level count
 const suits=[];for(const c of ev.scoring){if(debuffed(c))continue;if(c.e==='wild'){let bs=0;for(let s=1;s<4;s++)if((G.w[SUITS[s].w]||0)<(G.w[SUITS[bs].w]||0))bs=s;suits.push(bs)}else suits.push(c.s)}
 x.lv={};if(suits.length)for(let i=0;i<HANDS[ev.h].lv;i++){const w=SUITS[suits[i%suits.length]].w;x.lv[w]=(x.lv[w]||0)+1}
 return x}
const hasJ=id=>G&&G.jokers.some(j=>j.id===id);

// ---------- HTML faces
function cardHtml(c,cls){const S=SUITS[c.s],dbf=G&&debuffed(c),e=c.e?ENH[c.e]:null;
 return `<div class="card ${cls||''} ${c.e?'e-'+c.e:''} ${dbf?'dbf':''}" data-id="${c.id}" style="--sc:${S.c}">
 <b class="rk">${RANKS[c.r]}</b><i class="st">${c.e==='wild'?'✶':S.s}</i><b class="rk2">${RANKS[c.r]}</b>${e?`<em>${L(e.n)}</em>`:''}</div>`}
const ICON_URL={};
function iconUrl(k){if(!ICON_URL[k]){try{const c=icon(k);ICON_URL[k]=c.toDataURL()}catch(e){ICON_URL[k]=''}}return ICON_URL[k]}
const JRC=['#5c94fc','#58d854','#f83800'],JRN=[['Common','Zwykły'],['Uncommon','Niezwykły'],['Rare','Rzadki']];
function jokerHtml(id,extra){const J=JI[id];return `<div class="joker r${J.rar}"><img class="pix" src="${iconUrl(J.ico)}"><b>${esc(L(J.n))}</b><small>${esc(L(J.d))}</small>${extra||''}</div>`}
