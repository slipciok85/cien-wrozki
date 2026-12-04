// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Units in the 90s RTS spirit:
// chunky proportions, big domed pauldrons, high 3/4 view, 4 tones per material lit from the top-left,
// bold faction colours with gold trim. Canvas 17x25 (+outline), drawn at 2x.
const T4=c=>[shadeHex(c,-0.55),shadeHex(c,-0.22),c,shadeHex(c,0.45)];
function paintUnitS(S,dir,fr){
 const c=mkC(17,25),x=c.getContext('2d'),P=(col,X,Y,W,H)=>col&&px(x,col,X,Y+3,W||1,H||1);
 const tm=T4(S.team),mt=T4(S.metal||'#a8a8b0'),cl=T4(S.cloth||'#5a4030'),gd=T4(S.trim||'#e0b030'),sk=S.race==='orc'?['#24481a','#3c6c24','#5a9a34','#8cc850']:['#9c5838','#c87850','#f0a888','#fcd0b8'],lt=T4(S.leather||'#6a4020');
 const lA=fr===1?-1:0,lB=fr===3?-1:0,sw=fr===1?1:fr===3?-1:0;
 const dome=(X,Y,W,H,T,rim)=>{P(T[0],X,Y,W,H);P(T[1],X,Y,W-1,H-1);P(T[2],X,Y,W-2,H-2);P(T[3],X+1,Y,1,1);if(W>3)P(T[3],X+2,Y,W-4>0?1:0,1);if(rim)P(rim,X,Y+H-1,W,1);if(S.spikes){P('#d8d8e0',X+1,Y-2,1,2);P('#d8d8e0',X+W-2,Y-2,1,2);P('#fcfcfc',X+1,Y-2,1,1)}};
 const legs=(o)=>{const L=(X,Y)=>{P(cl[1],X,Y,3,3);P(cl[2],X,Y,1,2);P(lt[0],X,Y+3,3,2);P(lt[2],X,Y+3,2,1);P(lt[3],X,Y+3,1,1)};if(dir===2){L(5-o,15);L(8+o,15)}else{L(4,15+lA);L(9,15+lB)}};
 const weaponFront=(hx,hy)=>{const w=S.weapon;
  if(w==='sword'){P(mt[1],hx,hy-8,1,8);P(mt[3],hx,hy-8,1,5);P(gd[2],hx-1,hy,3,1);P(gd[3],hx-1,hy,1,1);P(lt[1],hx,hy+1,1,2)}
  else if(w==='cleaver'){P(lt[1],hx,hy-2,1,4);P(mt[1],hx-1,hy-9,4,7);P(mt[3],hx-1,hy-9,1,6);P(mt[2],hx,hy-9,2,1);P('#a81000',hx+2,hy-4,1,1)}
  else if(w==='axe'){P(lt[1],hx,hy-6,1,9);P(lt[2],hx,hy-6,1,4);P(mt[1],hx+1,hy-7,2,4);P(mt[3],hx+1,hy-7,1,3);P(mt[0],hx+2,hy-4,1,1)}
  else if(w==='mace'){P(lt[1],hx,hy-5,1,7);P(gd[1],hx-1,hy-8,3,3);P(gd[3],hx-1,hy-8,1,1);P(gd[0],hx+1,hy-6,1,1)}
  else if(w==='spear'||w==='halberd'){P(lt[0],hx,hy-14,1,22);P(lt[2],hx,hy-14,1,10);P(mt[2],hx,hy-17,1,3);P(mt[3],hx,hy-17,1,1);P(gd[2],hx-1,hy-14,3,1);if(w==='halberd'){P(mt[1],hx+1,hy-14,2,4);P(mt[3],hx+1,hy-14,1,2);P(mt[0],hx-1,hy-13,1,2)}}
  else if(w==='staff'){P(lt[1],hx,hy-14,1,23);P(lt[3],hx,hy-14,1,8);P(gd[1],hx-1,hy-17,3,3);P('#f8f0a0',hx,hy-16,1,1);P(gd[3],hx-1,hy-17,1,1)}
  else if(w==='lantern'){P(lt[0],hx,hy,1,2);P('#202020',hx-1,hy+2,3,1);P(gd[2],hx-1,hy+3,3,3);P('#fcf8d0',hx,hy+4,1,1);P('#202020',hx-1,hy+6,3,1)}
  else if(w==='pole'){P(lt[0],hx,hy-12,1,20);P(lt[2],hx,hy-12,1,8);P(lt[0],hx,hy-12,3,1);P('#202020',hx+2,hy-11,1,1);P(gd[2],hx+1,hy-10,3,3);P('#fcf8d0',hx+2,hy-9,1,1)}
  else if(w==='dagger'){P(mt[2],hx,hy-3,1,3);P(mt[3],hx,hy-3,1,1);P(gd[1],hx-1,hy,3,1)}
  else if(w==='wrench'){P(mt[1],hx,hy-5,1,6);P(mt[2],hx-1,hy-7,3,2);P(mt[0],hx,hy-7,1,1)}
  else if(w==='sling'){P(lt[2],hx,hy-2,1,4);P(lt[3],hx+1,hy-3,1,1)}};
 const crossbow=(y)=>{P(lt[1],4,y,9,1);P(lt[3],4,y,4,1);P(mt[1],3,y-1,1,1);P(mt[1],13,y-1,1,1);P(mt[2],4,y-2,9,1);P('#e8e0c8',4,y-1,9,1)};
 const shieldF=(X,Y)=>{if(S.shield==='round'){P('#100c08',X,Y,6,7);P(tm[1],X,Y+1,6,5);P(tm[2],X+1,Y,4,7);P(tm[3],X+1,Y+1,1,2);P(gd[2],X,Y+3,1,1);P(gd[1],X+2,Y+3,2,1);P(gd[3],X+2,Y+3,1,1)}
  else if(S.shield==='kite'){P(gd[1],X,Y,5,6);P(tm[2],X+1,Y,3,6);P(tm[1],X+3,Y+1,1,5);P(tm[3],X+1,Y,1,3);P(gd[1],X+1,Y+6,3,1);P(gd[2],X+2,Y+7,1,1);P(S.emblem||gd[3],X+2,Y+2,1,2)}};
 const helm=(fx)=>{const H=S.helm;
  if(H==='great'||H==='plumed'){P(mt[0],3,-1,11,7);P(mt[1],3,-1,10,6);P(mt[2],4,-1,8,4);P(mt[3],5,-1,3,1);P(mt[3],5,0,1,1);if(dir===0){P('#101018',5,3,7,1);P(mt[1],8,3,1,3);P(mt[2],5,4,2,1)}if(S.crest)P(gd[2],8,-2,1,5);if(H==='plumed'){P(tm[0],5,-5,7,4);P(tm[2],5,-5,6,3);P(tm[3],6,-5,3,1);P(tm[1],3,-3,3,3);P(tm[1],12,-3,2,2)}}
  else if(H==='kettle'){P(mt[0],2,2,13,2);P(mt[2],2,2,12,1);P(mt[1],4,-1,9,3);P(mt[2],5,-1,6,2);P(mt[3],6,-1,2,1);if(dir===0){faceF(3)}}
  else if(H==='coif'){P(mt[0],3,0,11,8);for(let yy=0;yy<8;yy++)for(let xx=0;xx<11;xx++)if((xx+yy)&1)P(mt[2],3+xx,yy,1,1);P(mt[3],5,0,2,1);if(dir===0){P(sk[2],5,2,7,4);P(sk[1],11,2,1,4);P('#000',6,3,1,1);P('#000',10,3,1,1);P(sk[1],8,4,1,1);if(S.beard){P(S.beard,5,5,7,2);P(shadeHex(S.beard,0.3),6,5,2,1)}}}
  else if(H==='hood'){const h=T4(S.hoodC||S.team);P(h[0],3,-1,11,9);P(h[1],3,-1,10,8);P(h[2],4,-1,7,4);P(h[3],5,-1,3,1);P(h[1],6,-2,4,1);if(dir===0){P('#100810',5,2,7,5);P(S.eyes||'#fcfcfc',6,4,1,1);P(S.eyes||'#fcfcfc',10,4,1,1);if(S.mask)P(S.mask,5,5,7,2);if(S.goggles){P(gd[2],5,3,3,2);P(gd[2],9,3,3,2);P('#a4e4fc',6,3,1,1);P('#a4e4fc',10,3,1,1)}}}
  else if(H==='cap'){P(cl[0],3,0,11,3);P(cl[2],4,0,8,2);P(cl[3],5,0,2,1);if(S.feather){P(S.feather,12,-3,1,4);P(shadeHex(S.feather,0.4),13,-4,1,2)}if(dir===0)faceF(3)}
  else if(H==='horned'){P(mt[0],3,-1,11,4);P(mt[2],4,-1,8,3);P(mt[3],5,-1,2,1);P('#f8f0d8',1,-3,2,3);P('#d8d0b8',0,-4,1,2);P('#f8f0d8',14,-3,2,3);P('#d8d0b8',16,-4,1,2);if(dir===0)faceF(3)}
  else if(H==='none'&&S.race==='orc'){if(dir===0)faceF(0);else{P(sk[1],4,0,9,6);P(sk[2],5,0,5,2);P('#1c1c1c',7,-1,3,3)}}
  else if(H==='mitre'){if(dir===0)faceF(2);P(gd[1],5,-5,7,6);P('#f8f4ec',6,-5,5,6);P('#d8d0c0',9,-5,2,6);P(gd[2],8,-5,1,6);P(gd[2],5,0,7,1);P(S.emblem||'#c81e1e',7,-3,3,2)}
  else{if(dir===0)faceF(0);else{P(S.hair||'#503018',4,0,9,6);P(shadeHex(S.hair||'#503018',0.3),5,0,4,1)}}};
 const faceF=(y0)=>{P(sk[0],4,y0,9,7-y0);P(sk[2],4,y0,8,6-y0);P(sk[3],5,y0,2,1);if(S.race==='orc'){P(sk[0],4,y0+1,9,1);P('#f83800',6,y0+2,1,1);P('#f83800',10,y0+2,1,1);P(sk[0],5,y0+4,7,2);P('#f8f0d8',5,y0+3,1,2);P('#f8f0d8',11,y0+3,1,2);P('#000',7,y0+5,3,1);return}P('#000',6,y0+1,1,1);P('#000',10,y0+1,1,1);P(sk[1],8,y0+2,1,1);if(S.beard){P(shadeHex(S.beard,-0.3),4,4,9,3);P(S.beard,5,4,7,3);P(shadeHex(S.beard,0.35),6,4,2,1)}else P(sk[1],7,y0+3,3,1)};
 // ---------- FRONT
 if(dir===0){
  if(S.cape){P(tm[0],1,8,15,11);P(tm[1],2,8,13,10)}
  if(S.wings){P('rgba(200,255,240,.8)',0,6,3,6);P('rgba(200,255,240,.8)',14,6,3,6);P('#fcfcfc',0,6,1,2);P('#fcfcfc',16,6,1,2)}
  if(S.bag){P(lt[1],11,6,5,7);P(lt[2],11,6,4,2);P(gd[2],13,8,1,1)}
  if(S.robe){P(tm[0],3,13,11,8);P(tm[1],3,13,10,8);P(tm[2],4,13,6,8);P(gd[2],3,20,11,1);P(S.emblem||gd[2],7,14,3,6);P(lt[0],5,21,3,1);P(lt[0],10,21,3,1)}
  else legs(0);
  // torso: armour or cloth, tabard in faction colour
  const bd=S.armor?mt:cl;P(bd[0],3,7,11,8);P(bd[1],3,7,10,7);P(bd[2],4,7,6,6);P(bd[3],4,7,2,1);
  if(S.tabard){P(tm[0],5,8,7,9);P(tm[2],5,8,6,8);P(tm[3],5,8,2,1);P(gd[2],5,16,7,1);if(S.emblem){P(S.emblem,7,10,3,3);P(shadeHex(S.emblem,0.4),7,10,1,1)}}
  if(S.belt!==0){P(lt[0],3,13,11,1);P(gd[2],8,13,1,1);if(S.pouch){P(lt[2],3,13,3,2);P(lt[3],3,13,1,1)}}
  // arms
  const ay=9+sw,by=9-sw;P(bd[0],1,ay,3,5);P(bd[2],1,ay,2,4);P(S.glove||sk[2],1,ay+5,3,1);P(bd[0],13,by,3,5);P(bd[1],13,by,2,4);P(S.glove||sk[2],13,by+5,3,1);
  if(S.pauldrons){dome(0,5,6,5,S.pauldMetal?mt:tm,gd[1]);dome(11,5,6,5,S.pauldMetal?mt:tm,gd[1]);P(S.pauldMetal?mt[3]:tm[3],1,5,2,1);P(S.pauldMetal?mt[3]:tm[3],12,5,2,1)}
  helm();
  if(S.weapon==='crossbow')crossbow(11);else if(S.weapon==='twin'){P(mt[3],2,ay+3,1,3);P(mt[3],14,by+3,1,3)}else weaponFront(14,by+5);
  if(S.shield)shieldF(0,ay+1);
 }
 // ---------- BACK
 else if(dir===1){
  if(S.robe){P(tm[0],3,13,11,8);P(tm[1],3,13,10,8);P(tm[2],4,13,5,8);P(gd[2],3,20,11,1)}else legs(0);
  const bd=S.armor?mt:cl;P(bd[0],3,7,11,8);P(bd[1],3,7,10,7);P(bd[2],4,7,5,6);
  if(S.belt!==0)P(lt[0],3,13,11,1);
  P(bd[0],1,9+sw,3,5);P(bd[2],1,9+sw,2,4);P(bd[0],13,9-sw,3,5);P(bd[1],13,9-sw,2,4);
  if(S.weapon==='spear'||S.weapon==='halberd'||S.weapon==='staff'||S.weapon==='pole')weaponFront(15,14-sw);
  if(S.cape){P(tm[0],3,7,11,13);P(tm[1],3,7,10,12);P(tm[2],4,7,4,11);P(tm[0],7,9,1,10);P(tm[0],10,9,1,10);P(gd[1],3,19,11,1)}
  if(S.bag){P(lt[0],4,6,9,9);P(lt[1],4,6,8,8);P(lt[2],5,6,4,3);P(lt[3],5,6,1,1);P(gd[2],8,8,1,1)}
  if(S.shield==='round'){P('#100c08',5,8,7,7);P(tm[1],5,8,6,6);P(tm[2],6,8,4,5);P(gd[2],8,11,1,1)}
  if(S.weapon==='crossbow'){P(lt[1],4,8,9,1);P(mt[2],3,7,11,1)}
  if(S.pauldrons){dome(0,5,6,5,S.pauldMetal?mt:tm,gd[1]);dome(11,5,6,5,S.pauldMetal?mt:tm,gd[1]);P(S.pauldMetal?mt[3]:tm[3],1,5,2,1);P(S.pauldMetal?mt[3]:tm[3],12,5,2,1)}
  helm();
 }
 // ---------- SIDE (facing right)
 else{
  const o=fr===1?2:fr===3?-2:0;
  if(S.cape){P(tm[0],2,8,4,12);P(tm[1],3,8,3,11);P(tm[0],2+(fr&1),19,3,1)}
  if(S.wings){P('rgba(200,255,240,.8)',2,6,3,6);P('#fcfcfc',2,6,1,2)}
  if(S.bag){P(lt[0],2,6,5,8);P(lt[2],3,6,3,3)}
  if(S.shield==='round'){P('#100c08',2,9,4,7);P(tm[1],2,9,3,6);P(tm[2],3,9,2,5)}else if(S.shield==='kite'){P(gd[1],2,9,4,7);P(tm[2],3,9,2,6)}
  if(S.robe){P(tm[0],5,13,8,8);P(tm[1],5,13,7,8);P(tm[2],6,13,3,8);P(gd[2],5,20,8,1);P(lt[0],7+(fr===1?1:0),21,4,1)}else legs(o);
  const bd=S.armor?mt:cl;P(bd[0],4,7,9,8);P(bd[1],4,7,8,7);P(bd[2],5,7,4,6);P(bd[3],5,7,1,1);
  if(S.tabard){P(tm[1],5,8,7,9);P(tm[2],5,8,4,8);P(gd[2],5,16,7,1)}
  if(S.belt!==0)P(lt[0],5,13,7,1);
  const ax=fr===1?10:fr===3?6:8;P(bd[0],ax,9,3,5);P(bd[2],ax,9,2,4);P(S.glove||sk[2],ax,14,3,1);
  if(S.pauldrons){dome(5,5,7,5,S.pauldMetal?mt:tm,gd[1]);P(S.pauldMetal?mt[3]:tm[3],6,5,3,1)}
  // head in profile
  const H=S.helm;
  if(H==='hood'){const h=T4(S.hoodC||S.team);P(h[0],5,-1,8,9);P(h[1],5,-1,7,8);P(h[2],6,-1,5,4);P(h[3],7,-1,2,1);P('#100810',10,2,3,4);P(S.eyes||'#fcfcfc',11,3,1,1);if(S.goggles)P(gd[2],10,3,3,1)}
  else if(H==='mitre'){P(sk[2],6,1,7,6);P('#000',11,2,1,1);P(sk[1],13,3,1,1);P('#f8f4ec',6,-5,6,6);P(gd[2],8,-5,1,6);P(gd[2],6,0,6,1);if(S.beard)P(S.beard,9,5,4,2)}
  else{P(sk[2],6,1,7,6);P(sk[0],6,6,7,1);if(S.race!=='orc')P('#000',11,2,1,1);P(sk[2],13,3,1,1);if(S.beard){P(S.beard,8,4,5,3);P(shadeHex(S.beard,0.3),9,4,2,1)}
   if(H==='great'||H==='plumed'){P(mt[0],5,-1,9,6);P(mt[1],5,-1,8,5);P(mt[2],6,-1,5,3);P(mt[3],7,-1,2,1);P('#101018',10,2,4,1);if(H==='plumed'){P(tm[0],4,-5,7,4);P(tm[2],5,-5,5,3);P(tm[3],6,-5,3,1);P(tm[1],1,-3,4,3)}}
   else if(H==='kettle'){P(mt[0],4,1,11,2);P(mt[2],4,1,10,1);P(mt[1],6,-1,7,2);P(mt[3],7,-1,2,1)}
   else if(H==='coif'){P(mt[0],5,-1,7,8);for(let yy=0;yy<8;yy++)for(let xx=0;xx<7;xx++)if((xx+yy)&1)P(mt[2],5+xx,yy-1,1,1);P(sk[2],10,1,3,4);P('#000',11,2,1,1)}
   else if(H==='cap'){P(cl[0],5,0,9,2);P(cl[2],6,0,7,1);P(cl[1],13,1,2,1);if(S.feather)P(S.feather,5,-3,1,4)}
   else if(S.race==='orc'){P(sk[1],5,0,7,4);P(sk[2],6,0,4,2);P('#1c1c1c',5,-1,3,3);P('#f83800',11,2,1,1);P('#f8f0d8',12,4,1,2);P(sk[0],11,5,2,1)}
   else{P(S.hair||'#503018',5,0,6,4)}}
  // weapon held forward
  const hx=ax+3,hy=14;
  if(S.weapon==='crossbow'){P(lt[1],ax,11,7,1);P(mt[2],ax+6,8,1,7);P('#e8e0c8',ax+5,9,1,5)}
  else if(S.weapon==='twin'){P(mt[3],hx,hy-3,1,3)}
  else if(S.weapon)weaponFront(Math.min(16,hx),hy);
 }
 return outline(c);
}
// ---------- factions per land, and unit variants
const FACTION=[
 {n:"Regent's Household",team:'#2e8b3a',trim:'#e8c050',metal:'#b8b8c0',cloth:'#5a4030',emblem:'#f8d878'},
 {n:"Usurers' Guild",team:'#7a3aa8',trim:'#d0d0e0',metal:'#9898a8',cloth:'#3c2c34',emblem:'#d0d0e0'},
 {n:'Order of Dawn',team:'#ece6d4',trim:'#f0b020',metal:'#d0c8b0',cloth:'#5a1414',emblem:'#d02020'}
];
const UNITV={
 guard:[
  {k:'footman',plume:1,helm:'great',armor:1,tabard:1,pauldrons:1,pauldMetal:0,weapon:'sword',shield:'round'},
  {k:'spearman',plume:1,helm:'kettle',armor:1,tabard:1,pauldrons:1,pauldMetal:1,weapon:'spear',shield:'kite'},
  {k:'crossbow',quiver:1,helm:'kettle',armor:0,tabard:1,pauldrons:1,pauldMetal:0,weapon:'crossbow'},
  {k:'axeman',strap:1,helm:'coif',armor:1,tabard:1,pauldrons:1,pauldMetal:1,weapon:'axe',shield:'round',beard:'#6a3a18'},
  {k:'halberd',helm:'great',crest:1,armor:1,tabard:1,pauldrons:1,pauldMetal:0,weapon:'halberd'},
  {k:'mace',plume:1,helm:'great',armor:1,tabard:1,pauldrons:1,pauldMetal:1,weapon:'mace',shield:'kite'}],
 lamp:[
  {k:'lamp',strap:1,helm:'cap',feather:'#f8d878',armor:0,weapon:'lantern',beard:'#a06030',pouch:1,cloth:'#8a5a28'},
  {k:'lamp2',helm:'hood',eyes:'#f8d878',armor:0,weapon:'pole',pouch:1,cloth:'#6a4a28'}],
 captain:[{k:'captain',helm:'plumed',armor:1,tabard:1,pauldrons:1,pauldMetal:0,weapon:'sword',shield:'kite',cape:1,glove:'#e8c050'}],
 boss:[{k:'boss',tall:2,cope:1,helm:'mitre',robe:1,cape:1,pauldrons:1,pauldMetal:0,weapon:'staff',belt:0,beard:'#e8e8e8',team:'#f4efe2',emblem:'#d02020'}]
};
function unitSpec(type,ti,vi){const f=FACTION[ti],v=UNITV[type][vi%UNITV[type].length];
 const S=Object.assign({team:f.team,trim:f.trim,metal:f.metal,cloth:f.cloth,emblem:f.emblem},v);
 if(type==='captain'){S.team=ti===2?'#c81e1e':shadeHex(f.team,-0.1);S.trim='#f0c040'}
 if(type==='lamp'&&ti===2)S.cloth='#7a6a50';
 return S}
function guardSkin(type){if(!UNITV[type])return type;const ti=N?N.ti:0,ex=(UNITX[ti]&&UNITX[ti][type])||[];
 if(ex.length&&R()<0.5){const v=pick(ex),key=`x_${type}_${ti}_${v.k}`;if(!SPR[key]){const sp=v.f(ti);buildCharSprites(key,sp,false,0,true,v.gob?paintGoblinS:null)}return key}
 const vi=Math.floor(R()*UNITV[type].length),key=`u_${type}_${ti}_${vi}`;
 if(!SPR[key])buildCharSprites(key,unitSpec(type,ti,vi),false,0,true);return key}
// heroes: each thief has a look of their own
function heroSpec2(ci,col){const base={team:col,hoodC:col,cloth:shadeHex(col,-0.6),leather:'#5a3818',armor:0,helm:'hood',weapon:'dagger',pouch:1,cloak:1,strap:1,eyes:'#fcfcfc',glove:'#6a4020'};
 const add=[{wings:1,eyes:'#7ff5d2'},{helm:'cap',feather:'#f8b800',cloth:'#6a4a30',weapon:'dagger',pouch:1},{mask:'#202030',weapon:'twin',eyes:'#a4c8ff'},{goggles:1,weapon:'wrench',bag:0,cloth:'#5a3a20'},{bag:1,weapon:'sling',cloth:'#2a2a30'},{weapon:null,eyes:'#e8f8ff',cloth:'#a0a8b8',hoodC:'#e8eef5'},{helm:'cap',feather:'#f8d878',cloth:'#5a4a38',weapon:'dagger',bag:0},{mask:'#100808',weapon:'twin',hoodC:'#8a1830',cloth:'#2a1018',eyes:'#f8d878'}][ci]||{};
 return Object.assign(base,add)}
// ---------- goblins: small, big ears and nose, long arms (Usurers' Guild lookouts)
function paintGoblinS(S,dir,fr){
 const c=mkC(17,25),x=c.getContext('2d'),P=(col,X,Y,W,H)=>col&&px(x,col,X,Y+3,W||1,H||1);
 const sk=T4('#7aa02c'),tm=T4(S.team),lt=T4('#6a4020'),cl=T4(S.cloth||'#4a3a2a'),mt=T4('#a0a0a8'),gd=T4(S.trim||'#d0d0e0');
 const a=fr===1?1:fr===3?-1:0,lA=fr===1?-1:0,lB=fr===3?-1:0;
 if(dir===2){const o=fr===1?2:fr===3?-2:0;
  P(sk[1],6-o,17,2,3);P(lt[0],5-o,20,4,1);P(sk[1],9+o,17,2,3);P(lt[0],9+o,20,4,1);
  P(cl[0],5,11,7,7);P(cl[2],6,11,4,6);P(tm[2],5,15,7,1);
  const ax=fr===1?10:fr===3?6:8;P(sk[0],ax,12,2,6);P(sk[2],ax,12,1,5);
  P(sk[0],6,4,7,7);P(sk[2],6,4,6,6);P(sk[3],7,4,2,1);P(sk[2],13,7,3,1);P(sk[1],15,8,1,1);P('#f8d800',11,6,1,1);P('#000',11,7,1,1);P(sk[1],3,5,3,2);P(sk[2],2,4,2,1);P('#000',10,9,3,1);
  if(S.cap){P(lt[1],5,3,8,2);P(lt[3],6,3,3,1)}if(S.goggles)P(gd[2],9,4,3,1);
  if(S.weapon==='crossbow'){P(lt[1],ax,13,6,1);P(mt[2],ax+5,11,1,5)}else if(S.weapon==='lantern'){P('#202020',ax+1,18,3,1);P('#f8d878',ax+1,19,3,2);P('#fcf8d0',ax+2,19,1,1)}
 }else{
  P(sk[1],5,17+lA,2,3);P(lt[1],4,20+lA,4,1);P(sk[1],10,17+lB,2,3);P(lt[1],10,20+lB,4,1);
  P(cl[0],4,11,9,7);P(cl[1],4,11,8,6);P(cl[2],5,11,4,5);if(dir===0){P(tm[2],5,12,7,2);P(tm[3],5,12,2,1);P(gd[2],8,13,1,1)}P(lt[0],4,16,9,1);
  P(sk[0],2,12+a,2,6);P(sk[2],2,12+a,1,5);P(sk[0],13,12-a,2,6);P(sk[1],13,12-a,1,5);
  // head, big ears
  P(sk[0],4,3,9,8);P(sk[2],4,3,8,7);P(sk[3],5,3,3,1);P(sk[1],0,4,4,2);P(sk[2],0,4,3,1);P(sk[1],13,4,4,2);P(sk[2],14,4,2,1);P(sk[0],1,6,3,1);P(sk[0],13,6,3,1);
  if(dir===0){P('#f8d800',5,6,2,1);P('#f8d800',10,6,2,1);P('#000',6,6,1,1);P('#000',10,6,1,1);P(sk[1],8,7,1,2);P(sk[3],8,7,1,1);P('#000',6,9,5,1);P('#fcfcfc',7,9,1,1);P('#fcfcfc',9,9,1,1)}
  if(S.cap){P(lt[0],4,2,9,2);P(lt[2],5,2,6,1)}if(S.goggles&&dir===0){P(gd[1],5,3,3,2);P(gd[1],9,3,3,2);P('#a4e4fc',6,3,1,1);P('#a4e4fc',10,3,1,1)}
  if(dir===0){if(S.weapon==='crossbow'){P(lt[1],3,14,11,1);P(lt[3],3,14,4,1);P(mt[2],3,13,11,1);P('#e8e0c8',4,15,9,1)}else if(S.weapon==='lantern'){P('#202020',13,17-a,3,1);P('#f8d878',13,18-a,3,3);P('#fcf8d0',14,19-a,1,1)}}
  else if(S.weapon==='crossbow'){P(lt[1],3,11,11,1);P(mt[2],2,10,13,1)}
 }
 return outline(c)}
// ---------- orcs: green, tusked, broad, spiked iron (Ironjaw mercenaries)
function orcSpec(ti,v){const f=FACTION[ti];return Object.assign({team:f.team,trim:'#7c7c84',metal:'#6c6c74',cloth:'#3c2c20',emblem:'#d02020',race:'orc',armor:1,tabard:0,pauldrons:1,pauldMetal:1,spikes:1,helm:v===1?'horned':'none'},v===1?{weapon:'mace',shield:'round'}:{weapon:'cleaver'})}
const UNITX={ // extra unit kinds per land
 1:{guard:[{k:'orc',f:(ti)=>orcSpec(ti,0)},{k:'orc2',f:(ti)=>orcSpec(ti,1)},{k:'gob',gob:1,f:(ti)=>({team:FACTION[ti].team,trim:'#d0d0e0',cloth:'#4a3a2a',weapon:'crossbow',cap:1,goggles:1})}],
    lamp:[{k:'goblamp',gob:1,f:(ti)=>({team:FACTION[ti].team,trim:'#d0d0e0',cloth:'#5a4a30',weapon:'lantern',goggles:1})}]}
};
// ---------- hounds: side-view poses + front/back, 4 tones per coat, rich idle animations
const BREEDS={
 shepherd:{coat:'#c0782c',saddle:'#3c2c24',belly:'#e8b070',ears:'up',collar:'#c81e1e',tail:'bushy'},
 hound:{coat:'#f0e6d4',saddle:'#8c4c1c',belly:'#fcf8f0',ears:'flop',collar:'#2e8b3a',tail:'thin',spots:1},
 mastiff:{coat:'#7c4c2c',saddle:'#4a2c1a',belly:'#a87048',ears:'flop',collar:'#7a3aa8',tail:'thin',spiked:1,big:1},
 wolf:{coat:'#8c8c98',saddle:'#4c4c58',belly:'#d8d8e0',ears:'up',collar:'#f0b020',tail:'bushy'}};
function paintHound(B,pose,fr,raw){
 const W2=28,H2=18,c=mkC(W2,H2),x=c.getContext('2d'),P=(col,X,Y,W,H)=>col&&px(x,col,Math.round(X)+2,Math.round(Y)+1,W||1,H||1);
 const C=T4(B.coat),S=T4(B.saddle),L=T4(B.belly),K='#141010',by=B.big?1:0,GY=14;
 const leg=(X,ph,front)=>{const top=10-by,len=5+by;if(ph===0){P(C[1],X,top,2,len);P(C[2],X,top,1,len-1);P(K,X,top+len-1,2,1)}
  else{const dx=ph;P(C[1],X,top,2,2);P(C[1],X+dx,top+2,2,len-3);P(C[2],X+dx,top+2,1,len-4);P(K,X+dx*2,top+len-1,2,1)}};
 const ln=(col,x0,y0,x1,y1,w)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0)))||1;for(let q=0;q<=n;q++)P(col,x0+(x1-x0)*q/n,y0+(y1-y0)*q/n,w,1)};
 // a leg with a joint: the hock of a hind leg points back, a lifted fore leg folds at the wrist
 const limb=(hx,hy,fx,fy,front,far)=>{const full=GY-hy,d=Math.hypot(fx-hx,fy-hy),bend=Math.min(3,Math.max(0,full-d))*0.9+0.5,up=fy<GY-0.5,mx=(hx+fx)/2+(front?(up?bend:-bend*0.4):-bend),my=(hy+fy)/2-(up?0.5:0),c1=far?C[0]:C[1];
  ln(c1,hx,hy,mx,my,2);ln(c1,mx,my,fx,fy,2);if(!far){ln(C[2],hx,hy,mx,my,1)}P(K,fx,fy,2,1)};
 const foot=(q,amp,lift,st)=>{q=((q%1)+1)%1;if(q<st){const k=q/st;return[amp*(1-2*k),0]}const k=(q-st)/(1-st);return[-amp+2*amp*k,-Math.sin(k*Math.PI)*lift]};
 const tail=(ang)=>{const pts=B.tail==='bushy'?4:4;for(let i=0;i<pts;i++){const tx=4-Math.round(Math.cos(ang)*i*1.2),ty=8-by-Math.round(Math.sin(ang)*i*1.2);P(i===pts-1&&B.tail==='bushy'?S[2]:C[1],tx-1,ty,B.tail==='bushy'?2:1,B.tail==='bushy'?2:1)}};
 const body=(dy,hb=0,hf=0,arch=0)=>{const X=4+hb,Wd=13-hb+hf;P(C[0],X,6+dy-by,Wd,6+by);P(C[1],X,6+dy-by,Wd-1,5+by);P(C[2],X+1,6+dy-by,Wd-4,3);P(C[3],X+2,6+dy-by,4,1);P(S[1],X+2,6+dy-by,Wd-5,2);P(S[2],X+3,6+dy-by,4,1);P(L[1],X+3,10+dy,Wd-5,1);P(L[2],X+4,10+dy,Wd-8,1);if(arch>0){P(C[1],X+3,5+dy-by,Wd-7,1);P(S[1],X+4,5+dy-by,Wd-9,1);P(S[2],X+5,5+dy-by,2,1)}if(arch<0){P(L[1],X+4,11+dy,Wd-9,1)}
  if(B.spots){P(S[1],12,8+dy,2,2);P(S[1],6,9+dy,2,1)}};
 const head=(hx,hy,open,down,closed)=>{// faces right
  P(C[0],hx,hy,6,5);P(C[1],hx,hy,5,4);P(C[2],hx+1,hy,3,2);P(C[3],hx+1,hy,1,1);
  P(C[1],hx+5,hy+2,3,2);P(L[2],hx+5,hy+3,3,1);P(K,hx+7,hy+2,1,1);
  if(open){P(K,hx+5,hy+4,3,1);P('#f87878',hx+5,hy+4,2,1);P(L[1],hx+5,hy+5,3,1)}
  P(closed?K:'#000',hx+3,hy+1,1,1);if(!closed)P('#fcfcfc',hx+3,hy+1,0,0);
  if(B.ears==='up'){P(S[1],hx+1,hy-2,2,2);P(S[2],hx+1,hy-2,1,1);P(S[0],hx+2,hy-3,1,1)}else{P(S[1],hx,hy+1,2,4);P(S[2],hx,hy+1,1,2)}
  P(B.collar,hx-1,hy+4,3,2);if(B.spiked){P('#d8d8e0',hx-1,hy+6,1,1);P('#d8d8e0',hx+1,hy+6,1,1)}};
 if(pose==='run'){// rotary gallop: hind feet land, fore feet land, and the dog floats twice (stretched out, then gathered)
  const p=(fr%6)/6,e=Math.cos((p-0.36)*TAU),ext=e>0.5,gat=e<-0.5,dy=(ext||gat)?-1:0,hb=ext?-1:gat?1:0,hf=ext?1:0,hy=10-by+dy,A=5,Lf=3,st=0.3;
  const f1=foot(p,A,Lf,st),f2=foot(p-0.1,A,Lf,st),f3=foot(p-0.42,A,Lf,st),f4=foot(p-0.52,A,Lf,st);
  limb(5+hb,hy,5+hb+f1[0]-1,GY+f1[1]+(f1[1]?dy:0),0,1);limb(13+hf,hy,13+hf+f3[0]+1,GY+f3[1]+(f3[1]?dy:0),1,1);
  tail(gat?0.7:ext?0.05:0.3);body(dy,hb,hf,gat?1:ext?-1:0);
  limb(7+hb,hy,7+hb+f2[0]-1,GY+f2[1]+(f2[1]?dy:0),0,0);limb(15+hf,hy,15+hf+f4[0]+1,GY+f4[1]+(f4[1]?dy:0),1,0);
  head(15+hf,(ext?3:gat?2:3)+dy-by,fr%6===0||fr%6===3,false)}
 else if(pose==='walk'||pose==='sniff'){// four-beat walk: hind left, fore left, hind right, fore right
  const p=(fr%8)/8,hy=10-by,A=2.4,Lf=2,st=0.62,nod=(fr%4===1)?1:0;
  const f1=foot(p,A,Lf,st),f2=foot(p-0.5,A,Lf,st),f3=foot(p-0.25,A,Lf,st),f4=foot(p-0.75,A,Lf,st);
  limb(5,hy,5+f1[0],GY+f1[1],0,1);limb(13,hy,13+f3[0],GY+f3[1],1,1);
  tail(0.6+Math.sin(p*TAU*2)*0.4);body(0);
  limb(7,hy,7+f2[0],GY+f2[1],0,0);limb(15,hy,15+f4[0],GY+f4[1],1,0);
  if(pose==='sniff')head(15,7+(fr%4<2?0:1),false,true);else head(15,2+nod-by,false,false)}
 else if(pose==='idle'||pose==='bark'){tail(0.9+(fr%2?0.5:-0.2));leg(5,0);leg(13,0);body(0);leg(7,0);leg(15,0);head(15,2-by,pose==='bark'&&fr%2===0,false)}
 else if(pose==='sit'||pose==='scratch'){
  // haunches down, front legs straight, head high
  P(C[0],4,9,8,6);P(C[1],4,9,7,5);P(C[2],5,9,4,3);P(S[1],5,8,6,2);P(C[1],11,5,5,8);P(C[2],11,5,3,6);P(L[2],13,8,3,5);
  P(C[1],13,12,2,4);P(K,13,15,2,1);P(C[1],15,12,2,4);P(K,15,15,2,1);P(C[0],3,14,7,2);P(K,3,15,3,1);
  P(C[1],1,14,3,1);P(S[2],0,14,1,1);
  if(pose==='scratch'){const up=fr%2;P(C[1],9-up,8-up*2,2,4);P(C[2],9-up,8-up*2,1,3);P(K,10-up,7-up*2,2,1);head(13,1+up,false,false,true)}else head(14,0,fr===1,false)}
 else if(pose==='curl'){// chasing its own tail: body bent into a C
  P(C[0],6,6,10,7);P(C[1],6,6,9,6);P(C[2],7,6,6,3);P(S[1],8,6,5,2);head(13,8,true,false);P(S[2],5,4,2,2);P(C[1],6,5,2,2);P(S[2],4,3,2,2);
  leg(7,fr%2?1:-1,0);leg(11,fr%2?-1:1,1)}
 else if(pose==='sleep'){P(C[0],3,10,15,5);P(C[1],3,10,14,4);P(C[2],4,10,10,2);P(S[1],5,10,9,2);P(C[1],16,11,5,4);P(C[2],16,11,3,2);P(K,20,12,1,1);P(K,18,12,1,1);P(C[1],1,13,3,1);P(L[1],14,14,4,1)}
 return raw?c:outline(c)}
function paintHoundFB(B,dir,fr,raw){// front (dir 0) and back (dir 1) views, 14x16
 const c=mkC(14,17),x=c.getContext('2d'),P=(col,X,Y,W,H)=>col&&px(x,col,X,Y,W||1,H||1);const C=T4(B.coat),S=T4(B.saddle),L=T4(B.belly),K='#141010',a=fr%2;
 if(dir===0){P(C[0],3,6,8,7);P(C[1],3,6,7,6);P(L[2],5,7,4,5);P(C[1],4,12+a,2,4-a);P(K,4,15,2,1);P(C[1],8,12+(1-a),2,4-(1-a));P(K,8,15,2,1);
  P(C[0],3,0,8,7);P(C[1],3,0,7,6);P(C[2],4,0,4,3);P(C[3],4,0,1,1);P('#000',4,2,1,1);P('#000',8,2,1,1);P(L[2],5,4,4,3);P(K,6,4,2,1);
  if(B.ears==='up'){P(S[1],2,-1+1,2,3);P(S[1],10,0,2,3);P(S[2],2,0,1,1)}else{P(S[1],1,1,2,5);P(S[1],11,1,2,5)}P(B.collar,4,6,6,1)}
 else{P(C[0],3,3,8,9);P(C[1],3,3,7,8);P(S[1],4,3,6,5);P(S[2],5,3,3,2);P(C[1],4,12+a,2,4-a);P(K,4,15,2,1);P(C[1],8,12+(1-a),2,4-(1-a));P(K,8,15,2,1);
  P(C[1],4,0,6,4);P(C[2],5,0,3,2);if(B.ears==='up'){P(S[1],3,-1+1,2,2);P(S[1],9,0,2,2)}const t=a?1:-1;P(S[2],6+t,10,2,4);P(S[1],6+t*2,13,2,2)}
 return raw?c:outline(c)}
function houndSet(breed){const key='hound_'+breed;if(SPR[key])return SPR[key];const B=BREEDS[breed],set={};
 const up=c=>outline(scaleC(c,1.12));
 const side=(pose,n)=>{const r=[];for(let f=0;f<n;f++)r.push(up(paintHound(B,pose,f,1)));return r};
 set.r={walk:side('walk',8),run:side('run',6),sniff:side('sniff',8),idle:side('idle',2),bark:side('bark',2),sit:side('sit',2),scratch:side('scratch',2),curl:side('curl',2),sleep:side('sleep',1)};
 set.l={};for(const k in set.r)set.l[k]=set.r[k].map(flipC);
 set.d=[up(paintHoundFB(B,0,0,1)),up(paintHoundFB(B,0,1,1))];set.u=[up(paintHoundFB(B,1,0,1)),up(paintHoundFB(B,1,1,1))];
 set.shd=new Map();set.shadow=img=>{let s2=set.shd.get(img);if(!s2){s2=silC(img,'#000000');set.shd.set(img,s2)}return s2};
 SPR[key]=set;return set}
// ---------- background animals, redrawn with 4-tone shading (side views face right)
function buildCritters2(){
 const one=(w,h,f)=>{const c=mkC(w,h),x=c.getContext('2d');f((col,X,Y,W,H)=>col&&px(x,col,X,Y,W||1,H||1));return outline(c)};
 const G=T4('#8c8c94'),Gm=T4('#a89078'),O=T4('#d87818'),Wt=T4('#ece8e0'),Pk=T4('#f0a0a8'),Bk=T4('#3a3a44'),Gr=T4('#4c9a2c'),Br=T4('#8c6a40');
 // rat 9x5: plump grey body, pink ears and tail, 2 frames
 CRIT.rat=[0,1].map(f=>one(9,5,P=>{P(G[1],2,1,5,3);P(G[2],2,1,4,2);P(G[3],3,1,2,1);P(G[0],2,3,5,1);P(G[1],6,1,2,2);P(G[2],6,1,1,1);P('#f0a0a8',8,2,1,1);P('#000',7,1,1,1);P('#f0a0a8',5,0,1,1);P(Pk[1],0,2+f,2,1);P(Pk[0],1,3-f,1,1);P(G[0],3+f,4,1,1);P(G[0],6-f,4,1,1)}));
 CRIT.mouse=[0,1].map(f=>one(7,4,P=>{P(Gm[1],1,1,4,2);P(Gm[2],1,1,3,1);P(Gm[3],2,1,1,1);P(Gm[1],4,0,2,2);P('#000',5,1,1,1);P('#f0a0a8',6,1,1,1);P('#f0a0a8',4,0,1,1);P(Pk[1],0,1+f,1,1);P(Gm[0],2+f,3,1,1);P(Gm[0],4-f,3,1,1)}));
 // cat 12x8 ginger tabby with stripes; sitting 9x10
 CRIT.catW=[0,1,2,3].map(f=>one(12,8,P=>{const a=[0,1,0,-1][f];P(O[0],2,3,7,3);P(O[1],2,3,7,2);P(O[2],3,3,5,1);P(O[3],4,3,2,1);P(O[0],4,3,1,2);P(O[0],6,3,1,2);P(Wt[2],4,5,4,1);
  P(O[1],8,1,3,3);P(O[2],8,1,2,2);P(O[3],8,1,1,1);P(O[1],8,0,1,1);P(O[1],10,0,1,1);P('#58d854',9,2,1,1);P('#f0a0a8',11,3,1,1);
  P(O[1],0,1+(f%2),2,1);P(O[1],1,2,1,2);P(O[0],3+a,6,1,2);P(O[0],7-a,6,1,2);P(O[1],4-a,6,1,2);P(O[1],8+a,6,1,2)}));
 CRIT.catS=one(9,10,P=>{P(O[0],1,5,6,5);P(O[1],1,5,5,4);P(O[2],2,5,3,2);P(O[0],2,6,1,1);P(O[0],4,7,1,1);P(Wt[2],3,7,2,3);P(O[0],2,9,1,1);P(O[0],5,9,1,1);
  P(O[1],1,1,5,4);P(O[2],2,1,3,2);P(O[3],2,1,1,1);P(O[1],1,0,1,1);P(O[1],5,0,1,1);P('#f0a0a8',1,1,1,0);P('#58d854',2,2,1,1);P('#58d854',4,2,1,1);P('#f0a0a8',3,3,1,1);P(O[1],6,8,2,1);P(O[2],7,6,1,2);P(O[1],8,5,1,1)});
 // sheep 14x10: lumpy wool, black face and legs
 const wool=(P,dy)=>{P(Wt[0],1,2+dy,10,6);P(Wt[1],1,2+dy,10,5);P(Wt[2],2,2+dy,7,4);for(const [x,y] of [[2,1],[5,1],[8,1],[1,4],[10,4]])P(Wt[2],x,y+dy,2,1);P(Wt[3],3,2+dy,1,1);P(Wt[3],6,2+dy,1,1);P(Wt[3],4,4+dy,1,1);P(Wt[1],2,7+dy,8,1)};
 CRIT.sheep=[0,1].map(f=>one(14,10,P=>{wool(P,0);P(Bk[1],10,2,3,3);P(Bk[2],10,2,2,1);P('#fcfcfc',11,3,1,1);P(Bk[1],9,2,1,1);P(Bk[0],3+f,8,1,2);P(Bk[0],5-f,8,1,2);P(Bk[0],7+f,8,1,2);P(Bk[0],9-f,8,1,2)}));
 CRIT.sheepEat=one(14,10,P=>{wool(P,0);P(Bk[1],10,5,3,3);P(Bk[2],10,5,2,1);P(Gr[2],12,8,2,1);P(Bk[0],3,8,1,2);P(Bk[0],5,8,1,2);P(Bk[0],7,8,1,2);P(Bk[0],9,8,1,2)});
 CRIT.shorn=[0,1].map(f=>one(14,10,P=>{P(Pk[0],2,3,8,4);P(Pk[1],2,3,8,3);P(Pk[2],3,3,5,1);P(Wt[2],2,3,1,1);P(Wt[2],6,4,1,1);P(Bk[1],10,2,3,3);P('#fcfcfc',11,3,1,1);P(Bk[0],3+f,7,1,3);P(Bk[0],5-f,7,1,3);P(Bk[0],7+f,7,1,3);P(Bk[0],9-f,7,1,3)}));
 // pig 13x9
 CRIT.pig=[0,1].map(f=>one(13,9,P=>{P(Pk[0],1,2,9,5);P(Pk[1],1,2,9,4);P(Pk[2],2,2,6,2);P(Pk[3],3,2,2,1);P(Pk[1],9,2,3,4);P(Pk[2],9,2,2,2);P(Pk[0],11,4,2,2);P('#a85060',12,4,1,1);P('#000',10,3,1,1);P(Pk[0],9,1,2,1);P(Pk[1],0,2+f,1,2);P(Pk[0],2+f,7,1,2);P(Pk[0],4-f,7,1,2);P(Pk[0],6+f,7,1,2);P(Pk[0],8-f,7,1,2)}));
 // crow 9x7 glossy black; pigeon 8x7; sparrow 7x5
 CRIT.crow=[0,1].map(f=>one(9,7,P=>{P(Bk[0],1,2,6,3);P(Bk[1],1,2,5,2);P('#5a5a8a',3,2,2,1);P(Bk[0],5,f?3:0,3,3);P(Bk[1],5,f?3:0,2,2);P('#f8d800',6,f?4:1,1,1);P('#e8b800',8,f?5:2,1,1);P(Bk[0],0,3,1,2);P('#202020',3,5,1,2);P('#202020',5,5,1,2)}));
 const Pg=T4('#8c8ca4');
 CRIT.pigeon=[0,1].map(f=>one(8,7,P=>{P(Pg[0],1,2,5,3);P(Pg[1],1,2,4,2);P(Pg[2],2,2,2,1);P(Wt[1],2,4,3,1);P(Pg[1],5,f?2:0,2,3);P('#58c898',5,f?4:2,1,1);P('#a878c8',6,f?4:2,1,1);P('#000',6,f?2:0,1,1);P('#f0a040',7,f?3:1,1,1);P(Pg[0],0,3,1,1);P('#f87858',2,5,1,2);P('#f87858',4,5,1,2)}));
 CRIT.sparrow=[0,1].map(f=>one(7,5,P=>{P(Br[0],1,1,4,3);P(Br[1],1,1,3,2);P(Br[3],2,1,1,1);P('#f0e0c0',2,3,2,1);P(Br[1],4,f?1:0,2,2);P('#000',5,f?1:0,1,1);P('#3c3c3c',6,f?2:1,1,1);P(Br[0],0,1,1,2);P('#3c3c3c',2,4,1,1);P('#3c3c3c',3,4,1,1)}));
 CRIT.frog=[one(7,4,P=>{P(Gr[0],0,1,7,3);P(Gr[1],0,1,6,2);P(Gr[2],1,1,4,1);P(Gr[3],2,1,1,1);P('#f8f070',1,0,1,1);P('#f8f070',4,0,1,1);P('#000',1,0,0,0);P('#e8e070',2,3,3,1)}),one(7,6,P=>{P(Gr[0],1,0,5,3);P(Gr[1],1,0,4,2);P(Gr[2],2,0,2,1);P('#f8f070',1,0,1,1);P('#f8f070',4,0,1,1);P(Gr[0],0,3,1,3);P(Gr[0],6,3,1,3);P(Gr[1],2,3,1,2);P(Gr[1],4,3,1,2)})];
 CRIT.bird=[one(7,4,P=>{P(Bk[0],0,0,3,1);P(Bk[0],4,0,3,1);P(Bk[1],2,1,3,2);P(Bk[2],3,1,1,1)}),one(7,4,P=>{P(Bk[0],0,2,3,1);P(Bk[0],4,2,3,1);P(Bk[1],2,1,3,2);P(Bk[2],3,1,1,1)})];
 const Bt=T4('#4a2c6a');CRIT.bat=[one(9,4,P=>{P(Bt[1],0,0,3,2);P(Bt[1],6,0,3,2);P(Bt[0],3,1,3,2);P(Bt[2],1,0,1,1);P('#f83800',4,1,1,1)}),one(9,4,P=>{P(Bt[1],0,2,3,1);P(Bt[1],6,2,3,1);P(Bt[0],3,1,3,2);P(Bt[1],2,1,5,1);P('#f83800',4,1,1,1)})];
}
