// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= NES-SIZED SPRITES (1 pixel = 2 world units)
// Colors close to the NES 2C02 palette
const NC={blk:'#000000',dk:'#242424',g1:'#7c7c7c',g2:'#bcbcbc',g3:'#f8f8f8',wh:'#fcfcfc',skin:'#fcb8a0',skinD:'#c87850',brn:'#881400',brn2:'#ac7c00',brn3:'#503000',tan:'#f8b800',gold:'#f8d878',blu:'#0058f8',bluD:'#0000bc',bluL:'#6888fc',red:'#a81000',redL:'#f83800',grn:'#00a800',grnD:'#005800',grnL:'#58d854',teal:'#008888',pur:'#6844fc',purD:'#4428bc',pink:'#f878f8',cyan:'#3cbcfc',mint:'#58f898',org:'#e45c10',yel:'#f8b800',crm:'#fce0a8'};
// Postać w stylu RTS z lat 90.: 17x25 (+obrys), 3-4 tony na materiał
function paintHumanS(S,dir,fr){
 const c=mkC(17,25),x=c.getContext('2d');const P=(col,X,Y,W,H)=>col&&px(x,col,X,Y+3,W||1,H||1);
 const lA=fr===1?-1:0,lB=fr===3?-1:0,a=fr===1?1:fr===3?-1:0;
 const bd=S.body,bD=S.bodyD||shadeHex(bd,-0.45),bL=S.bodyL||shadeHex(bd,0.4),sk=S.skin||NC.skin,skD=NC.skinD;
 const mt=S.helm||'#bcbcbc',mtL=shadeHex(mt,0.5),mtD=shadeHex(mt,-0.45),tr=S.trim||NC.gold,lg=S.legs,lgD=shadeHex(lg,-0.4),bo=S.boots,boL=shadeHex(bo,0.35);
 const hood=S.hood,hoodD=hood?shadeHex(hood,-0.45):null,hoodL=hood?shadeHex(hood,0.3):null;
 if(dir===2){
  // nogi (krok)
  const f=fr===1?2:fr===3?-2:0;
  if(S.robe){P(bD,4,14,8,7);P(bd,5,14,6,7);P(bL,5,14,1,7);P(tr,4,20,8,1);P(bo,6+(fr===1?1:0),21,3,1)}
  else{P(lgD,6-f,15,3,4);P(bo,6-f,19,4,2);P(lg,7+f,15,3,4);P(shadeHex(lg,0.25),7+f,15,1,3);P(bo,7+f,19,4,2);P(boL,7+f,19,3,1)}
  if(S.cape){P(S.cape,3,7,3,12);P(shadeHex(S.cape,-0.3),3,15,3,4)}
  if(S.shield){P(mtD,4,9,3,6);P(S.shield,4,9,2,5)}
  // tułów + tabard
  P(bd,6,8,6,7);P(bL,6,8,2,7);P(bD,11,8,1,7);if(!S.robe){P(bd,6,14,6,2);P(tr,6,15,6,1)}
  if(S.belt){P(S.belt,6,13,6,1);P(NC.gold,9,13,1,1);if(S.pouch)P(NC.brn2,10,13,2,2)}
  // naramiennik
  if(S.pauldron){P(mtD,6,7,5,3);P(mt,6,7,4,2);P(mtL,7,7,2,1)}
  // ręka
  const ax=fr===1?10:fr===3?6:8;P(bD,ax,9,2,4);P(bd,ax,9,1,3);P(S.glove||sk,ax,13,2,1);
  // głowa
  P(sk,6,1,6,6);P(skD,6,1,1,6);P(skD,6,6,6,1);
  if(hood){P(hood,5,0,6,7);P(hoodL,6,0,4,1);P(hoodD,5,2,1,5);P(hood,6,-1,3,1);P('#100810',9,2,3,4);P(S.eyes,10,3,1,1);P(hoodD,5,7,6,1)}
  else{P(NC.blk,10,3,1,1);P(skD,12,4,1,1);P(sk,11,4,1,1);if(S.beard){P(S.beard,8,5,4,2)}}
  if(S.helm&&!hood){P(mtD,5,0,7,4);P(mt,5,0,7,3);P(mtL,6,0,3,1);P(mtD,11,3,2,1);P(mtD,5,3,1,3);if(S.visor)P(NC.blk,9,2,3,1);if(S.plume){P(S.plume,6,-2,3,2);P(shadeHex(S.plume,0.4),6,-2,2,1);P(S.plume,4,-1,2,2)}}
  if(S.mitre){P(S.mitre,6,-3,5,4);P(shadeHex(S.mitre,-0.3),9,-3,2,4);P(tr,8,-3,1,4);P(tr,6,0,5,1)}
  if(S.weapon==='spear'){P(NC.brn,13,-2,1,21);P(NC.brn2,13,-2,1,10);P(mtD,12,-3,3,1);P('#bcbcbc',13,-5,1,3);P('#fcfcfc',13,-5,1,1)}
  if(S.weapon==='lantern'){P(NC.dk,12,10,1,2);P(NC.dk,11,12,4,1);P(NC.gold,11,13,4,3);P('#fcfcfc',12,14,2,1);P(NC.dk,11,16,4,1)}
  if(S.weapon==='staff'){P(NC.brn,13,-3,1,23);P(NC.gold,12,-5,3,3);P('#fcfcfc',13,-4,1,1)}
  if(S.weapon==='dagger'){P('#bcbcbc',ax+2,11,1,3);P('#fcfcfc',ax+2,11,1,1);P(NC.brn,ax+1,13,2,1)}
 }else{
  // nogi
  if(S.robe){P(bD,3,14,10,7);P(bd,4,14,8,7);P(bL,4,14,2,7);P(tr,3,20,10,1);if(dir===0)P(tr,7,14,2,6);P(bo,4,21,3,1);P(bo,9,21,3,1)}
  else{P(lg,4,15+lA,3,4);P(shadeHex(lg,0.25),4,15+lA,1,3);P(bo,4,19+lA,3,2);P(boL,4,19+lA,2,1);P(lg,9,15+lB,3,4);P(lgD,11,15+lB,1,4);P(bo,9,19+lB,3,2);P(boL,9,19+lB,2,1)}
  if(S.cape&&dir===0){P(S.cape,2,8,1,10);P(S.cape,13,8,1,10)}
  // tułów
  P(bd,3,8,10,7);P(bL,3,8,2,7);P(bD,11,8,2,7);
  if(dir===0){if(S.chest){P(S.chest,5,9,6,4);P(shadeHex(S.chest,0.35),5,9,6,1)}if(S.emblem){P(S.emblem,7,10,2,2)}if(!S.robe){P(bd,4,14,8,2);P(bD,10,14,2,2);P(tr,4,15,8,1)}}
  else if(!S.robe){P(bd,4,14,8,2);P(tr,4,15,8,1)}
  if(S.belt){P(S.belt,3,13,10,1);if(dir===0)P(NC.gold,7,13,2,1);if(S.pouch){P(NC.brn2,3,13,2,2);P(NC.brn2,11,13,2,2);P(NC.tan,3,13,1,1)}}
  // ramiona i dłonie
  P(bD,1,9+a,2,5);P(bd,1,9+a,1,4);P(S.glove||sk,1,14+a,2,1);P(bD,13,9-a,2,5);P(bd,13,9-a,1,4);P(S.glove||sk,13,14-a,2,1);
  if(S.pauldron){P(mtD,0,7,4,3);P(mt,0,7,4,2);P(mtL,1,7,2,1);P(mtD,12,7,4,3);P(mt,12,7,4,2);P(mtL,13,7,2,1)}
  if(S.cape&&dir===1){P(S.cape,3,8,10,11);P(shadeHex(S.cape,0.25),3,8,2,10);P(shadeHex(S.cape,-0.3),7,10,1,8);P(shadeHex(S.cape,-0.3),10,10,1,8);P(shadeHex(S.cape,-0.35),3,18,10,1)}
  // szyja i głowa
  P(skD,6,7,4,1);P(sk,4,1,8,6);P(skD,11,1,1,6);P(skD,4,6,8,1);
  if(hood){P(hood,3,0,10,8);P(hoodL,4,0,6,1);P(hoodD,11,1,2,7);P(hood,6,-1,4,1);if(dir===0){P('#100810',5,2,6,5);P(S.eyes,6,4,1,1);P(S.eyes,9,4,1,1);P(hoodD,3,7,10,1)}else{P(hoodD,5,3,6,4)}}
  else if(dir===0){P(NC.blk,6,4,1,1);P(NC.blk,9,4,1,1);P(skD,7,5,2,1);if(S.beard)P(S.beard,5,6,6,2)}
  else P(S.hair||skD,4,1,8,6);
  if(S.helm&&!hood){P(mtD,3,0,10,4);P(mt,3,0,10,3);P(mtL,4,0,4,1);P(mtL,4,1,1,1);P(mtD,3,3,10,1);if(dir===0){P(mt,7,3,2,2);if(S.visor){P(NC.blk,5,2,2,1);P(NC.blk,9,2,2,1)}P(mtD,3,4,1,2);P(mtD,12,4,1,2)}else P(mt,4,3,8,3);if(S.plume){P(S.plume,6,-2,4,2);P(shadeHex(S.plume,0.4),7,-2,2,1)}}
  if(S.mitre){P(S.mitre,5,-4,6,5);P(shadeHex(S.mitre,-0.3),9,-4,2,5);P(tr,7,-4,2,5);P(tr,5,0,6,1)}
  // broń i tarcza
  if(S.weapon==='spear'){P(NC.brn,15,-2,1,21);P(NC.brn2,15,-2,1,10);P(mtD,14,-3,3,1);P('#bcbcbc',15,-5,1,3);P('#fcfcfc',15,-5,1,1)}
  if(S.weapon==='lantern'&&dir===0){P(NC.dk,14,13,1,1);P(NC.dk,13,14,4,1);P(NC.gold,13,15,4,3);P('#fcfcfc',14,16,2,1);P(NC.dk,13,18,4,1)}
  if(S.weapon==='staff'){P(NC.brn,15,-3,1,23);P(NC.gold,14,-6,3,3);P('#fcfcfc',15,-5,1,1)}
  if(S.weapon==='dagger'&&dir===0){P('#bcbcbc',14,11-a,1,3);P('#fcfcfc',14,11-a,1,1)}
  if(S.shield&&dir===0){P(mtD,0,9+a,4,6);P(S.shield,0,9+a,3,5);P(shadeHex(S.shield,0.35),0,9+a,1,4);P(S.emblem||NC.gold,1,11+a,1,2)}
  if(S.shield&&dir===1){P(mtD,12,9,4,6);P(S.shield,12,9,3,5)}
 }
 return outline(c);
}
function paintDogS(S,dir,fr){
 const c=mkC(14,11),x=c.getContext('2d'),P=(col,X,Y,W,H)=>px(x,col,X,Y,W,H),b=S.body,bD=shadeHex(b,-0.4),bL=shadeHex(b,0.35);
 if(dir===2){const l=fr===1?1:fr===3?-1:0;P(bD,2+l,7,1,3);P(bD,8-l,7,1,3);P(b,3-l,7,1,3);P(b,9+l,7,1,3);P(b,2,4,9,3);P(bL,3,4,7,1);P(b,9,1,4,4);P(bD,9,0,1,2);P(NC.blk,11,2,1,1);P(NC.blk,13,3,1,1);P(b,0,3+(fr%2),2,1);if(S.collar)P(S.collar,9,5,2,1)}
 else{const l=fr===1?1:fr===3?-1:0;P(bD,4,8+l,1,2);P(bD,8,8-l,1,2);P(b,4,4,5,5);P(bL,4,4,1,5);if(dir===0){P(b,4,0,5,4);P(bD,3,0,1,2);P(bD,9,0,1,2);P(NC.blk,5,2,1,1);P(NC.blk,7,2,1,1);P(NC.dk,6,3,1,1);if(S.collar)P(S.collar,4,4,5,1)}else{P(b,5,1,3,3);P(bD,4,0,1,2);P(bD,8,0,1,2);P(b,6,9,1,2)}}
 return outline(c);
}
function paintEyeS(){const c=mkC(11,15),x=c.getContext('2d'),P=(col,X,Y,W,H)=>px(x,col,X,Y,W,H);P(NC.g1,2,6,7,8);P(NC.g2,2,6,2,8);P(NC.dk,7,6,2,8);P(NC.g2,1,5,9,2);P(NC.dk,1,13,9,2);disc(x,5,3,3,NC.dk);disc(x,5,3,2,NC.wh);return outline(c)}
const SPEC={
 guard:{body:NC.blu,legs:'#7c7c7c',boots:NC.brn3,helm:'#bcbcbc',visor:1,pauldron:1,chest:'#0000bc',emblem:NC.gold,belt:NC.brn,weapon:'spear',shield:NC.blu,cape:NC.bluD,trim:NC.gold,glove:'#7c7c7c'},
 lamp:{body:NC.brn2,legs:NC.brn3,boots:NC.blk,helm:'#7c7c7c',belt:NC.brn3,weapon:'lantern',trim:NC.tan,beard:NC.brn,pouch:1,glove:NC.brn},
 captain:{body:NC.red,legs:'#7c7c7c',boots:NC.blk,helm:NC.tan,visor:1,plume:NC.redL,pauldron:1,chest:NC.brn,emblem:NC.gold,belt:NC.blk,weapon:'spear',shield:NC.red,cape:NC.brn,trim:NC.gold,glove:NC.tan},
 boss:{body:NC.wh,bodyD:'#bcbcbc',legs:NC.wh,boots:NC.brn3,mitre:NC.wh,trim:NC.yel,robe:1,weapon:'staff',cape:NC.red,chest:NC.gold,emblem:NC.redL,pauldron:1,helm:NC.gold},
 dog:{body:NC.brn2,collar:NC.redL},
};
function heroSpec(col){return{body:shadeHex(col,-0.3),legs:'#503000',boots:NC.blk,hood:shadeHex(col,-0.1),eyes:NC.wh,belt:NC.brn,cape:shadeHex(col,-0.55),pouch:1,weapon:'dagger',glove:NC.brn,trim:shadeHex(col,0.2)}}
const SPR={};
function scaleC(c,k){const o=mkC(Math.round(c.width*k),Math.round(c.height*k)),x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,o.width,o.height);return o}
function buildCharSprites(key,spec,dog,k,unit,painter){
 const set={d:[],u:[],r:[],l:[],ko:null,sil:null,wh:{}};const fn=painter===paintGoblinS?((S,d,f)=>paintRig({...S,race:'gob'},d,f)):painter||(dog?paintDogS:unit?paintRig:paintHumanS),q=unit?(c=>c):quantC,full=!dog&&(fn===paintRig||painter===paintGoblinS);
 if(full){for(let f=0;f<RIGN;f++){let d=fn(spec,0,f),u=fn(spec,1,f),r=fn(spec,2,f);if(k){d=scaleC(d,k);u=scaleC(u,k);r=scaleC(r,k)}set.d.push(d);set.u.push(u);set.r.push(r);set.l.push(flipC(r))}}
 else{for(let f=0;f<4;f++){let d=q(fn(spec,0,f)),u=q(fn(spec,1,f)),r=q(fn(spec,2,f));if(k){d=scaleC(d,k);u=scaleC(u,k);r=scaleC(r,k)}set.d.push(d);set.u.push(u);set.r.push(r);set.l.push(flipC(r))}
 }
 if(!full)// extra poses: squashed "down" steps for a six-frame walk, a breathing frame and a blink
 {const sq=c=>{const o=mkC(c.width,c.height),x=o.getContext('2d'),cut=Math.round(c.height*0.74);x.drawImage(c,0,cut,c.width,c.height-cut,0,cut,c.width,c.height-cut);x.drawImage(c,0,0,c.width,cut-1,0,1,c.width,cut-1);return o};
  const bs=dog?null:{...spec,eyes:spec.race==='orc'?'#24481a':'#40241c'};
  [[0,'d'],[1,'u'],[2,'r']].forEach(([di,kk])=>{const A=set[kk];if(dog){A[4]=A[1];A[5]=A[3];A[6]=A[0];A[7]=A[0];return}A[4]=sq(A[1]);A[5]=sq(A[3]);A[6]=sq(A[0]);let b=A[0];try{b=q(fn(bs,di,0));if(k)b=scaleC(b,k)}catch(e){b=A[0]}A[7]=b});
  for(let i=4;i<8;i++)set.l[i]=flipC(set.r[i])}
 // more poses made from the painted ones: a crouch for sneaking, a lunge, a startled stretch, a recoil, a forward-leaning run and a lifted step that gives the walk its bounce
 if(!dog&&!full){const mk=(c,f)=>{const o=mkC(c.width,c.height),x=o.getContext('2d');f(x,c,c.width,c.height);return o};
  const crouch=c=>mk(c,(x,c,w,h)=>{const cut=Math.round(h*0.64);x.drawImage(c,0,cut,w,h-cut,0,cut,w,h-cut);x.drawImage(c,0,0,w,cut,0,3,w,cut)});
  const shear=(c,dx)=>mk(c,(x,c,w,h)=>{for(let y=0;y<h;y++){const o2=Math.round(dx*(1-y/(h*0.8)));x.drawImage(c,0,y,w,1,Math.max(-2,Math.min(2,y>h*0.8?0:o2)),y,w,1)}});
  const stretch=c=>mk(c,(x,c,w,h)=>{const cut=Math.round(h*0.45);x.drawImage(c,0,cut,w,h-cut,0,cut,w,h-cut);x.drawImage(c,0,0,w,cut,0,-2,w,cut);x.drawImage(c,0,cut-2,w,2,0,cut-2,w,2)});
  const raise=c=>mk(c,(x,c,w,h)=>{const cut=Math.round(h*0.7);x.drawImage(c,0,cut-1,w,h-cut+1,0,cut-1,w,h-cut+1);x.drawImage(c,0,0,w,cut,0,-1,w,cut)});
  const dip=c=>mk(c,(x,c,w,h)=>{const cut=Math.round(h*0.5);x.drawImage(c,0,cut,w,h-cut,0,cut,w,h-cut);x.drawImage(c,0,0,w,cut,0,1,w,cut)});
  for(const kk of['d','u','r']){const A=set[kk],lean=kk==='r'?2:0;A[8]=crouch(A[1]);A[9]=crouch(A[3]);A[10]=crouch(A[0]);A[11]=kk==='r'?shear(A[1],3):kk==='d'?dip(A[1]):raise(A[1]);A[12]=stretch(A[0]);A[13]=kk==='r'?shear(A[0],-2):dip(A[0]);
   [1,4,0,3,5,0].forEach((f,i)=>{A[14+i]=lean?shear(A[f],lean):(i%3===2?raise(A[f]):A[f])});A[20]=raise(A[0])}
  for(let i=8;i<=20;i++)set.l[i]=flipC(set.r[i])}
 set.ko=rotC(set.r[0]);set.sil=silC(set.d[0],'#58f898');set.shd={};for(const k of ['d','u','r','l'])set.shd[k]=set[k].map(c=>silC(c,'#000000'));{const c=silC(set.d[0],'#58f898'),x=c.getContext('2d'),id=x.getImageData(0,0,c.width,c.height);for(let y=0;y<c.height;y++)for(let i=0;i<c.width;i++)if((i+y)&1)id.data[(y*c.width+i)*4+3]=0;x.putImageData(id,0,0);set.silS=c}set.white=silC(set.d[0],'#fcfcfc');
 if(unit&&(spec.armor||spec.helm==='great'||spec.helm==='plumed'||spec.helm==='kettle'||spec.helm==='horned'||spec.pauldMetal||spec.shield)){ // glint masks: only the highlight tones of metal and gold
  const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]},mt=T4(spec.metal||'#a8a8b0').map(rgb),gd=T4(spec.trim||'#e0b030').map(rgb);
  const tones=[[mt[3],1],[gd[3],0.9],[mt[2],0.22]];
  const gm=c=>{const o=mkC(c.width,c.height),ox=o.getContext('2d'),id=c.getContext('2d').getImageData(0,0,c.width,c.height),od=ox.createImageData(c.width,c.height),d=id.data,q=od.data;
   for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;for(const [t,k] of tones){if(Math.abs(d[i]-t[0])<8&&Math.abs(d[i+1]-t[1])<8&&Math.abs(d[i+2]-t[2])<8){q[i]=255;q[i+1]=t===gd[3]||t===gd[2]?232:250;q[i+2]=t===gd[3]||t===gd[2]?170:255;q[i+3]=Math.round(255*k);break}}}
   ox.putImageData(od,0,0);return o};
  set.gl={};for(const k of ['d','u','r','l'])set.gl[k]=set[k].map(gm)}
 SPR[key]=set;return set;
}
// ---------- fire, loot, chests
const FIRE=[],COIN=[],GEM={},SPARK=[];let CHEST=null,PURSE=null,HEART=null,HEARTE=null;
function buildFire(){for(let f=0;f<4;f++){SEED=7+f*13;const c=mkC(5,8),x=c.getContext('2d');const sh=[[2,0],[1,1],[1,2],[0,3],[0,4],[0,5],[0,6],[1,7]];
 for(let y=0;y<8;y++){const w=[1,1,3,3,5,5,5,3][y],o=Math.round((srnd()-0.5)*(y<4?1.6:0.6));const X=Math.max(0,Math.min(5-w,((5-w)>>1)+o));for(let i=0;i<w;i++){const e=Math.abs(i-(w-1)/2)/Math.max(1,(w-1)/2);px(x,y<2?NC.redL:e>0.7?NC.redL:e>0.3||y<4?NC.org:NC.gold,X+i,y)}}if(srnd()<0.5)px(x,NC.wh,2,5);FIRE.push(c)}}
function buildLoot(){
 for(const w of [2,1,0,1]){const c=mkC(5,5),x=c.getContext('2d');for(let y=0;y<5;y++){const ww=[1,2,2,2,1][y];const half=Math.max(0,Math.round(ww*w/2));px(x,NC.brn2,2-half,y,half*2+1,1);if(half>0)px(x,NC.gold,2-half+(y<2?0:1),y,Math.max(1,half*2-1),1)}if(w)px(x,NC.wh,1,1,1,1);COIN.push(outline(c))}
 for(const h of [NC.mint,NC.pink,NC.cyan,NC.gold]){const c=mkC(5,6),x=c.getContext('2d');px(x,h,2,0,1,1);px(x,h,1,1,3,1);px(x,h,0,2,5,2);px(x,h,1,4,3,1);px(x,h,2,5,1,1);px(x,shadeHex(h,-0.4),3,2,2,2);px(x,NC.wh,1,2,1,1);GEM[h]=outline(c)}
 for(let f=0;f<4;f++){const c=mkC(5,5),x=c.getContext('2d'),r=[0,1,2,1][f];px(x,NC.wh,2,2-r,1,r*2+1);px(x,NC.wh,2-r,2,r*2+1,1);SPARK.push(c)}
}
function paintChestS(open){const c=mkC(12,10),x=c.getContext('2d'),P=(col,X,Y,W,H)=>px(x,col,X,Y,W,H);
 P(NC.brn,0,4,12,6);P(NC.brn2,0,4,12,1);P(NC.g3,0,4,1,6);P(NC.g3,11,4,1,6);P(NC.brn3,0,9,12,1);
 if(open){P(NC.blk,1,2,10,2);P(NC.gold,2,2,8,2);P(NC.wh,3,2,1,1);P(NC.brn3,0,0,12,2);P(NC.brn,1,0,10,1)}else{P(NC.brn2,0,1,12,3);P(NC.tan,0,1,12,1);P(NC.g3,0,1,1,3);P(NC.g3,11,1,1,3);P(NC.gold,5,3,2,3)}
 return outline(c)}
function buildMisc(){CHEST=[paintChestS(false),paintChestS(true)];
 {const c=mkC(5,6),x=c.getContext('2d');px(x,NC.brn2,0,2,5,4);px(x,NC.tan,0,2,2,3);px(x,NC.brn3,1,0,3,2);px(x,NC.gold,2,1,1,1);PURSE=outline(c)}
 const hp=(col)=>{const c=mkC(7,6),x=c.getContext('2d');px(x,col,0,1,3,2);px(x,col,4,1,3,2);px(x,col,1,0,2,1);px(x,col,4,0,2,1);px(x,col,1,3,5,1);px(x,col,2,4,3,1);px(x,col,3,5,1,1);px(x,col===NC.redL?NC.wh:col,1,1,1,1);return outline(c)};HEART=hp(NC.redL);HEARTE=hp(NC.dk);
}
// ---------- critters (background life)
const CRIT={};
function buildCritters(){
 const one=(w,h,f)=>{const c=mkC(w,h),x=c.getContext('2d');f((col,X,Y,W,H)=>px(x,col,X,Y,W,H));return outline(c)};
 CRIT.rat=[one(6,3,P=>{P(NC.g2,1,0,4,2);P(NC.g3,1,0,3,1);P(NC.pink,5,1,1,1);P(NC.g1,0,1,1,1);P(NC.pink,0,2,1,1)}),one(6,3,P=>{P(NC.g2,1,0,4,2);P(NC.g3,1,0,3,1);P(NC.pink,5,1,1,1);P(NC.pink,0,1,1,1);P(NC.g1,2,2,1,1);P(NC.g1,4,2,1,1)})];
 CRIT.catW=[0,1].map(f=>one(9,6,P=>{P(NC.org,1,2,6,2);P(NC.tan,2,2,4,1);P(NC.org,6,0,3,3);P(NC.org,6,0,1,1);P(NC.org,8,0,1,1);P(NC.blk,7,1,1,1);P(NC.org,0,f?0:1,1,2);P(NC.org,1+f,4,1,2);P(NC.org,5-f,4,1,2)}));
 CRIT.catS=one(7,7,P=>{P(NC.org,1,3,4,4);P(NC.tan,2,4,2,3);P(NC.org,1,0,4,3);P(NC.org,1,0,1,1);P(NC.org,4,0,1,1);P(NC.mint,2,1,1,1);P(NC.mint,4,1,1,1);P(NC.org,5,5,2,1)});
 CRIT.bird=[one(5,3,P=>{P(NC.dk,0,0,2,1);P(NC.dk,3,0,2,1);P(NC.dk,2,1,1,2)}),one(5,3,P=>{P(NC.dk,0,2,2,1);P(NC.dk,3,2,2,1);P(NC.dk,1,1,3,1)})];
 CRIT.bat=[one(7,3,P=>{P(NC.purD,0,0,3,1);P(NC.purD,4,0,3,1);P(NC.dk,3,0,1,2);P(NC.redL,3,1,1,1)}),one(7,3,P=>{P(NC.purD,0,2,3,1);P(NC.purD,4,2,3,1);P(NC.purD,1,1,5,1);P(NC.dk,3,0,1,2)})];
 CRIT.sheep=[0,1].map(f=>one(11,8,P=>{P('#fcfcfc',1,1,8,5);P('#bcbcbc',1,5,8,1);P('#f8f8f8',2,0,6,1);P('#bcbcbc',3,2,1,1);P('#bcbcbc',6,3,1,1);P('#242424',8,1,3,3);P('#fcfcfc',8,0,2,1);P('#000',9,2,1,1);P('#242424',2+f,6,1,2);P('#242424',7-f,6,1,2);P('#242424',4-f,6,1,2);P('#242424',5+f,6,1,2)}));
 CRIT.sheepEat=one(11,8,P=>{P('#fcfcfc',1,1,8,5);P('#bcbcbc',1,5,8,1);P('#242424',8,3,3,3);P('#242424',2,6,1,2);P('#242424',7,6,1,2)});
 CRIT.shorn=[0,1].map(f=>one(11,8,P=>{P('#f8b8f8',2,2,6,3);P('#f878f8',2,4,6,1);P('#242424',8,1,3,3);P('#000',9,2,1,1);P('#242424',2+f,5,1,3);P('#242424',7-f,5,1,3)}));
 CRIT.pig=[0,1].map(f=>one(10,7,P=>{P('#f8b8f8',1,1,7,4);P('#f878f8',1,4,7,1);P('#f8b8f8',7,1,3,3);P('#f878f8',9,2,1,1);P('#000',8,1,1,1);P('#f878f8',0,1,1,1);P('#f878f8',2+f,5,1,2);P('#f878f8',6-f,5,1,2)}));
 CRIT.crow=[one(6,5,P=>{P('#242424',1,1,4,3);P('#545454',2,1,2,1);P('#000',4,0,2,2);P('#f8b800',5,1,1,1);P('#000',2,4,1,1);P('#000',3,4,1,1)}),one(6,5,P=>{P('#242424',1,2,4,2);P('#000',3,3,2,1);P('#f8b800',5,3,1,1);P('#000',2,4,1,1);P('#000',3,4,1,1)})];
 CRIT.mouse=[0,1].map(f=>one(5,2,P=>{P('#887060',1,0,3,2);P('#a89078',1,0,2,1);P('#f8b8f8',4,0,1,1);P('#000',3,0,1,1);P('#f8b8f8',0,f,1,1)}));
 CRIT.pigeon=[one(7,5,P=>{P('#7c7c8c',1,1,4,3);P('#bcbcc8',2,2,2,1);P('#5c5c6c',4,0,2,2);P('#58a878',4,2,1,1);P('#000',5,0,1,1);P('#f8a040',6,1,1,1);P('#f87858',2,4,1,1);P('#f87858',4,4,1,1);P('#4c4c5c',0,2,1,1)}),
  one(7,5,P=>{P('#7c7c8c',1,1,4,3);P('#bcbcc8',2,2,2,1);P('#5c5c6c',4,2,2,2);P('#58a878',4,1,1,1);P('#000',5,2,1,1);P('#f8a040',6,3,1,1);P('#f87858',2,4,1,1);P('#f87858',4,4,1,1);P('#4c4c5c',0,1,1,1)})];
 CRIT.sparrow=[one(6,4,P=>{P('#ac7c00',1,1,3,2);P('#f8d878',2,2,1,1);P('#7c4c20',3,0,2,2);P('#000',4,0,1,1);P('#3c3c3c',5,1,1,1);P('#7c4c20',0,1,1,1);P('#3c3c3c',2,3,1,1)}),
  one(6,4,P=>{P('#ac7c00',1,1,3,2);P('#f8d878',2,2,1,1);P('#7c4c20',3,2,2,1);P('#000',4,2,1,1);P('#3c3c3c',5,3,1,1);P('#7c4c20',0,0,1,1);P('#3c3c3c',2,3,1,1)})];
 CRIT.shroom={
  red:one(7,6,P=>{P('#f83800',0,1,4,2);P('#f87858',1,0,2,1);P('#fcfcfc',1,1,1,1);P('#fcfcfc',3,2,1,1);P('#f8e8c0',1,3,2,3);P('#a81000',4,3,3,1);P('#f8e8c0',5,4,1,2)}),
  fae:one(7,6,P=>{P('#3cbcfc',0,1,4,2);P('#a4e4fc',1,0,2,1);P('#fcfcfc',2,1,1,1);P('#bce8f8',1,3,2,3);P('#9878f8',4,2,3,2);P('#d8b8f8',5,2,1,1);P('#bce8f8',5,4,1,2)}),
  brown:one(7,5,P=>{P('#7c4c20',0,1,4,1);P('#ac7c00',1,0,2,1);P('#f8d878',1,2,2,3);P('#7c4c20',4,2,3,1);P('#f8d878',5,3,1,2)})};
 { // kobold: small reptile scavenger with a candle stub on its head and a sack (side view, faces right)
  const K=['#5a1c0c','#8c3a1c','#c06030','#e89058'];
  const kb=(f)=>one(10,10,P=>{const l=f===1?1:f===2?-1:0;P(K[1],3,5,4,3);P(K[2],3,5,3,2);P(K[3],4,5,1,1);P(K[1],6,2,3,3);P(K[2],6,2,2,2);P(K[1],9,3,1,1);P('#f8d800',7,3,1,1);P('#000',8,3,1,1);P(K[0],8,4,2,1);
   P('#f0e8d0',7,0,1,2);P('#7c4c20',1,4,3,3);P('#a87040',1,4,2,1);P(K[1],2,6,2,1);P(K[1],0,7,2,1);P(K[0],4+l,8,1,2);P(K[0],6-l,8,1,2);P(K[2],7,6,2,1)});
  CRIT.kobold=[kb(0),kb(1),kb(2)]}
 CRIT.frog=[one(5,3,P=>{P(NC.grn,0,1,5,2);P(NC.grnL,1,1,3,1);P(NC.blk,1,0,1,1);P(NC.blk,3,0,1,1)}),one(5,4,P=>{P(NC.grn,0,0,5,2);P(NC.grnL,1,0,3,1);P(NC.grn,0,2,1,2);P(NC.grn,4,2,1,2)})];
}
// ---------- 16x16 tiles (1 tile = 32 world units)
function tileGrass(x,ox,oy,v){px(x,'#00a800',ox,oy,16,16);for(let k=0;k<3;k++){const X=ox+(srnd()*15|0),Y=oy+(srnd()*15|0);px(x,'#007800',X,Y,2,1)}if(false)for(let k=0;k<3;k++){const X=ox+(srnd()*14|0),Y=oy+(srnd()*14|0);px(x,'#58d854',X,Y,1,1);px(x,'#58d854',X+2,Y,1,1);px(x,'#006800',X+1,Y+1,1,1)}if(v<0.07){const X=ox+3+(srnd()*10|0),Y=oy+3+(srnd()*10|0),c=[NC.yel,NC.pink,NC.wh,NC.cyan][srnd()*4|0];px(x,c,X,Y,1,1);px(x,c,X-1,Y+1,3,1);px(x,c,X,Y+2,1,1)}}
function tileDirt(x,ox,oy){px(x,'#ac7c00',ox,oy,16,16);for(let k=0;k<4;k++)px(x,'#881400',ox+(srnd()*15|0),oy+(srnd()*15|0),2,1)}
function tileWood(x,ox,oy){for(let p=0;p<2;p++){const y0=oy+p*8;px(x,'#ac7c00',ox,y0,16,8);px(x,'#881400',ox,y0+7,16,1);const cut=ox+((p*9+(srnd()*6|0))%14)+1;px(x,'#881400',cut,y0,1,7);if(srnd()<0.4)px(x,'#881400',ox+(srnd()*10|0),y0+3,3,1)}}
function tileSlab(x,ox,oy,dark){const b='#7c7c7c';px(x,b,ox,oy,16,16);px(x,'#bcbcbc',ox,oy,16,1);px(x,'#bcbcbc',ox,oy,1,16);px(x,'#545454',ox,oy+15,16,1);px(x,'#545454',ox+15,oy,1,16);if(srnd()<0.1){let X=ox+3+(srnd()*8|0),Y=oy+3;for(let k=0;k<5;k++){px(x,'#000000',X,Y);X+=srnd()<0.5?1:0;Y++}}}
function tileStone(x,ox,oy){px(x,'#7c7c7c',ox,oy,16,16);for(let y=0;y<16;y+=4){px(x,'#000000',ox,oy+y+3,16,1);const off=(y/4)%2?4:0;for(let i=off;i<16;i+=8)px(x,'#000000',ox+i,oy+y,1,3);px(x,'#bcbcbc',ox,oy+y,16,1)}}
function brickFace(x,X,Y,W,Hh,base,mortar){px(x,base,X,Y,W,Hh);for(let yy=0;yy<Hh;yy+=3){px(x,mortar,X,Y+yy+2,W,1);const off=(yy/3)%2?2:0;for(let xx=off;xx<W;xx+=5)px(x,mortar,X+xx,Y+yy,1,2)}px(x,shadeHex(base,0.25),X,Y,W,1)}
function stoneTop(x,X,Y,W,H,base){px(x,base,X,Y,W,H);for(let k=0;k<W*H/30;k++)px(x,'#000000',X+(srnd()*W|0),Y+(srnd()*H|0),1,1);px(x,shadeHex(base,0.3),X,Y,W,1);px(x,shadeHex(base,0.15),X,Y,1,H)}
// ---------- obstacles (half resolution): returns {c,dx,dy} in world units
function paintObstacle(o,ti){
 if(o.fountain)return{c:paintFountain(o,ti),dx:o.x-4,dy:o.y-16};
 if(o.tomb)return paintTomb(o);if(o.fur)return paintFur(o);if(o.water)return paintWater(o);if(o.mass)return paintMass(o);if(o.house)return paintHouse(o);if(o.stall)return paintStall(o);if(o.cart)return paintCart(o);if(o.well)return paintWell(o);if(o.statue)return paintStatue(o);if(o.dummy)return paintDummy(o);if(N&&N.city&&o.k==='c'&&!o.bwall)return paintCrate(o);
 if(ti===2&&N&&!N.city&&!N.under&&!o.bwall&&!o.rock&&!o.tree&&(o.k==='p'||o.k==='w'||o.k==='c')){o.art=1;return paintHillOb(o)}
 if(ti===0&&N&&!N.city&&!N.under&&o.k==='w'&&!o.tree&&!o.rock&&!o.bwall){o.art=1;return paintHedge(o)}
 SEED=Math.floor(o.x*7+o.y*13)+5;
 const ow=o.w>>1,oh=o.h>>1,k=o.k;
 if(o.tree){if(o.tk===undefined)o.tk=treeKind(o);if(o.tk!=='oak'){o.apple=false;o.autumn=false;return paintTree2(o)}}
 if(o.tree){ // broad-leaf tree: overlapping leaf clumps, 4 tones, lit from the top-left; some bear apples
  const R=Math.round(Math.max(ow,oh)*1.25)+6,Wc=R*2+6,Hc=oh+R*2+10,c=mkC(Wc,Hc),x=c.getContext('2d'),cx=Wc>>1,base=Hc-1;
  const autumn=o.autumn,L=autumn?['#5a2a08','#a0480c','#d87818','#f8c050']:['#0c3a10','#1e6a1c','#3c9a2c','#8cd050'];
  // trunk with bark and roots
  const tk=['#2c1808','#4a2c10','#6c4420','#8c6034'];
  px(x,tk[0],cx-4,base-14,8,14);px(x,tk[1],cx-3,base-14,6,14);px(x,tk[2],cx-3,base-14,2,13);px(x,tk[3],cx-3,base-12,1,6);px(x,tk[0],cx,base-10,1,4);
  px(x,tk[1],cx-6,base-3,3,2);px(x,tk[1],cx+3,base-3,4,2);px(x,tk[2],cx-6,base-3,1,1);
  const cy=base-14-R+5,cl=[];
  for(let i=0;i<16;i++){const a=srnd()*6.283,d=Math.sqrt(srnd())*R*0.62;cl.push({x:cx+Math.cos(a)*d,y:cy+Math.sin(a)*d*0.85,r:R*0.34+srnd()*R*0.16})}
  cl.push({x:cx,y:cy+R*0.25,r:R*0.5});cl.sort((a,b)=>a.y-b.y);
  for(const k of cl){const r=k.r|0,kx=k.x|0,ky=k.y|0;
   for(let yy=-r;yy<=r;yy++){const hw=Math.round(Math.sqrt(Math.max(0,r*r-yy*yy)));for(let xx=-hw;xx<=hw;xx++){const l=(-xx-yy*1.2)/r,e=(xx*xx+yy*yy)/(r*r);const ti2=e>0.82?0:l>0.75?3:l>0.05?2:1;px(x,L[ti2],kx+xx,ky+yy,1,1)}}
   for(let n=0;n<r;n++){const a=srnd()*6.283,d=srnd()*r*0.7;px(x,srnd()<0.5?L[3]:L[1],kx+Math.cos(a)*d-r*0.2|0,ky+Math.sin(a)*d-r*0.2|0,1,1)}}
  // shadowed underside of the canopy
  for(let xx=-R;xx<=R;xx++)for(let yy=0;yy<3;yy++){const X=cx+xx,Y=cy+Math.round(Math.sqrt(Math.max(0,R*R-xx*xx))*0.78)-yy;const d=x.getImageData(X,Y,1,1).data;if(d[3])px(x,L[0],X,Y,1,1)}
  if(o.apple){o.apples=[];for(let i=0;i<7;i++){const a=srnd()*6.283,d=srnd()*R*0.6,ax=cx+Math.cos(a)*d|0,ay=cy+Math.sin(a)*d*0.8|0;px(x,'#7c0800',ax,ay,2,2);px(x,'#e02010',ax,ay,2,1);px(x,'#fcb8a0',ax,ay,1,1);o.apples.push(1)}}
  if(srnd()<0.4&&!o.apple)for(let i=0;i<5;i++)px(x,'#f8f0c0',cx+(srnd()-0.5)*R*1.2|0,cy+(srnd()-0.5)*R|0,1,1);
  o.canopyZ=(base-cy)*2;o.canopyR=R*2;
  const oc=outline(c);return{c:oc,dx:o.x+o.w/2-oc.width,dy:o.y+o.h-oc.height*2+2}}
 if(o.rock){ // boulder cluster: chunky grey rocks, lit from the top-left
  const pad=4,Wc=ow+pad*2,Hc=oh+pad*2+8,c=mkC(Wc,Hc),x=c.getContext('2d');const rocks=[];
  const n=Math.max(4,Math.round(ow*oh/70));for(let i=0;i<n;i++)rocks.push({x:pad+srnd()*ow,y:pad+8+srnd()*oh,r:3+srnd()*Math.min(7,ow*0.22)});
  rocks.sort((a,b)=>a.y-b.y);
  const C=ti===2?['#2c2c3c','#545468','#8888a0','#bcbcd0','#f0f0f8']:['#2c2c2c','#585858','#8c8c8c','#bcbcbc','#f0f0f0'];
  for(const r of rocks){const rr=r.r|0,cx=r.x|0,cy=r.y|0,top=cy-rr;
   for(let yy=-rr;yy<=rr;yy++){const half=Math.round(Math.sqrt(Math.max(0,rr*rr-yy*yy))*(yy<0?0.9:1.05));for(let xx=-half;xx<=half;xx++){const l=(-xx-yy*1.3)/rr;const ci=yy>rr*0.55?0:l>0.9?3:l>0.1?2:l>-0.6?1:0;px(x,C[ci],cx+xx,cy+yy-rr*0.25|0,1,1)}}
   // facets and a crack, like the hand-painted rocks
   px(x,C[4],cx-(rr>>1),top+1,Math.max(1,rr>>2),1);px(x,C[1],cx+(rr>>2),cy-(rr>>1),1,Math.max(1,rr>>1));px(x,C[3],cx-(rr>>1)-1,cy-1,1,1)}
  for(let i=0;i<8;i++)px(x,C[srnd()<0.5?1:2],pad+srnd()*ow|0,Hc-2-(srnd()*3|0),1,1);
  const oc=outline(c);return{c:oc,dx:o.x-pad*2-2,dy:o.y+o.h-Hc*2+4}}
 let Hh;if(k==='p')Hh=ti===2?28:22;else if(k==='w')Hh=ti===2&&o.w>o.h?6:ti===0?11:15;else Hh=ti===2?7:ti===0?6:9;
 const Wd=ow,Ht=oh+Hh,c=mkC(Wd,Ht),x=c.getContext('2d'),fy=oh,fh=Hh;
 if(ti===0){
  if(k==='w'){px(x,NC.grnD,0,0,Wd,Ht);for(let i=0;i<Wd*oh/5;i++)px(x,srnd()<0.5?NC.grn:'#1a7a1a',srnd()*Wd|0,srnd()*oh|0,2,1);for(let i=0;i<Wd*oh/12;i++)px(x,NC.grnL,srnd()*Wd|0,srnd()*oh|0,1,1);
   for(let y=0;y<fh;y++)for(let i=0;i<Wd;i++)if(srnd()<0.3)px(x,'#1a7a1a',i,fy+y);for(let i=0;i<Wd;i+=2)px(x,NC.grn,i,fy-1,2,1+(srnd()*2|0));px(x,NC.blk,0,Ht-1,Wd,1)}
  else{stoneTop(x,0,0,Wd,oh,NC.g2);px(x,'#881400',2,2,Wd-4,oh-4);for(let i=0;i<Wd*oh/14;i++){const X=2+(srnd()*(Wd-5)|0),Y=2+(srnd()*(oh-5)|0),c=[NC.pink,NC.yel,NC.wh][srnd()*3|0];px(x,'#00a800',X,Y+1,1,2);px(x,c,X-1,Y,3,1);px(x,c,X,Y-1,1,1)}brickFace(x,0,fy,Wd,fh,NC.g1,'#000000')}
 }else if(ti===1){
  if(k==='c'){if(o.w===o.h&&o.w<42){stoneTop(x,0,0,Wd,oh,NC.brn2);px(x,NC.brn,1,1,Wd-2,oh-2);px(x,NC.brn,0,fy,Wd,fh);for(let i=0;i<Wd;i+=3)px(x,NC.brn3,i,fy,1,fh);px(x,NC.g3,0,fy+1,Wd,1);px(x,NC.g3,0,fy+fh-2,Wd,1)}
   else{px(x,NC.brn2,0,0,Wd,oh);px(x,NC.tan,0,0,Wd,1);for(let i=0;i<Wd;i+=4)px(x,NC.brn,i,0,1,oh);px(x,NC.brn,0,fy,Wd,fh);px(x,NC.brn3,0,fy,Wd,1);px(x,NC.brn3,0,fy+fh-1,Wd,1);for(let t=0;t<fh;t++)px(x,NC.brn3,Math.round(t*(Wd-1)/fh),fy+t,1,1);px(x,NC.g3,0,fy,1,fh);px(x,NC.g3,Wd-1,fy,1,fh)}}
  else{stoneTop(x,0,0,Wd,oh,NC.g2);brickFace(x,0,fy,Wd,fh,NC.g1,NC.dk);if(k==='p'){px(x,NC.g2,0,fy,Wd,2);px(x,NC.g2,0,fy+fh-2,Wd,2)}}
 }else{
  if(k==='w'&&o.w>o.h){px(x,NC.brn,0,0,Wd,oh);px(x,NC.brn2,0,0,Wd,1);px(x,NC.brn3,0,fy,Wd,fh);px(x,NC.brn,0,fy,Wd,2);for(let i=2;i<Wd;i+=12)px(x,NC.blk,i,fy+2,2,fh-2)}
  else if(k==='c'){stoneTop(x,0,0,Wd,oh,NC.g3);px(x,NC.wh,2,1,Wd-4,1);px(x,NC.g2,Wd>>1,1,1,oh-2);brickFace(x,0,fy,Wd,fh,NC.g2,NC.g1);px(x,NC.yel,1,fy+(fh>>1),Wd-2,1)}
  else{stoneTop(x,0,0,Wd,oh,NC.g2);px(x,NC.g1,0,fy,Wd,fh);for(let i=0;i<Wd;i+=3){px(x,NC.g2,i,fy,1,fh)}px(x,NC.g3,0,fy,Wd,2);px(x,NC.g2,0,fy+fh-3,Wd,3);px(x,NC.dk,0,fy+fh-1,Wd,1)}
 }
 const oc=outline(c);return{c:oc,dx:o.x-2,dy:o.y-Hh*2-2};
}
const pick2=a=>a[srnd()*a.length|0];
function paintBush(b,ti){SEED=Math.floor(b.x*3+b.y*5);const r=b.r>>1,Wd=r*2+3,Hd=r*2+2,c=mkC(Wd,Hd),x=c.getContext('2d'),cx=Wd>>1,cy=Hd>>1;
 if(ti===0){const L=['#0c3a10','#1e6a1c','#3c9a2c','#8cd050'],cl=[];for(let i=0;i<7;i++){const a2=srnd()*6.283,d=Math.sqrt(srnd())*r*0.45;cl.push({x:cx+Math.cos(a2)*d,y:cy+Math.sin(a2)*d*0.7+1,r:r*0.42+srnd()*r*0.14})}cl.sort((p,q)=>p.y-q.y);
  for(const k of cl){const rr=Math.max(2,k.r|0),kx=k.x|0,ky=k.y|0;for(let yy=-rr;yy<=rr;yy++){const hw=Math.round(Math.sqrt(Math.max(0,rr*rr-yy*yy)));for(let xx=-hw;xx<=hw;xx++){const l=(-xx-yy*1.2)/rr,e=(xx*xx+yy*yy)/(rr*rr);px(x,L[e>0.8?0:l>0.75?3:l>0.05?2:1],kx+xx,ky+yy,1,1)}}}
  for(let i=0;i<r*1.5;i++){const a2=srnd()*6.28,d=srnd()*r*0.7;px(x,srnd()<0.5?L[3]:L[0],cx+Math.cos(a2)*d|0,cy+Math.sin(a2)*d*0.7|0,1,1)}
  if(srnd()<0.35){const bc=pick2(['#f83800','#f8d878','#f878f8','#fcfcfc']);for(let i=0;i<5;i++){const a2=srnd()*6.28,d=srnd()*r*0.6;px(x,bc,cx+Math.cos(a2)*d|0,cy+Math.sin(a2)*d*0.6|0,1,1)}}}
 else if(ti===1){for(let i=0;i<4;i++){const dx=(srnd()-0.5)*r,dy=(srnd()-0.5)*r*0.6,rr=Math.max(2,(r*0.5)|0);ditherDisc(x,cx+dx|0,cy+dy|0,rr,NC.brn2,NC.tan,-rr*0.3,-rr*0.4);px(x,NC.brn3,cx+dx|0,cy+dy-rr|0,2,1)}}
 else if(N&&!N.city&&!N.under)return paintDrape(b);
 else{for(let i=0;i<Wd-2;i+=2){const h=Hd-2-((srnd()*3)|0);px(x,(i/2)%2?NC.purD:'#3c1c7c',1+i,1,2,h);px(x,NC.pur,1+i,1,1,h)}px(x,NC.yel,1,1,Wd-2,1)}
 return outline(c);
}
function decor(x,X,Y,ti){X>>=1;Y>>=1;const r=srnd();
 if(ti===0){if(r<0.35){const c=[NC.yel,NC.pink,NC.wh,NC.cyan][srnd()*4|0];px(x,c,X,Y,1,1);px(x,NC.grnD,X,Y+1,1,1)}else if(r<0.55){px(x,NC.wh,X,Y+1,1,1);px(x,NC.redL,X-1,Y,3,1)}else if(r<0.75){px(x,NC.g2,X,Y,2,1);px(x,NC.g1,X,Y+1,2,1)}else px(x,NC.org,X,Y,1,1)}
 else if(ti===1){if(r<0.3){px(x,NC.crm,X,Y,2,2)}else if(r<0.6){px(x,NC.brn2,X,Y,3,1)}else if(r<0.8){px(x,NC.org,X,Y,2,1);px(x,NC.brn,X+1,Y+1,1,1)}else px(x,NC.tan,X,Y,3,1)}
 else{if(r<0.35){px(x,NC.wh,X,Y,2,2);px(x,NC.blk,X,Y,1,1)}else if(r<0.6){px(x,NC.g3,X,Y,3,1)}else px(x,NC.dk,X,Y,2,1)}
}
function initGfx(){buildFire();buildLoot();buildMisc();buildCritters();FIRE.forEach(quantC);COIN.forEach(quantC);for(const k in GEM)quantC(GEM[k]);CHEST.forEach(quantC);quantC(PURSE);buildCritters2();
 buildCharSprites('guard',unitSpec('guard',0,0),false,0,true);buildCharSprites('lamp',unitSpec('lamp',0,0),false,0,true);buildCharSprites('captain',unitSpec('captain',0,0),false,0,true);buildCharSprites('dog',SPEC.dog,true);buildCharSprites('boss',unitSpec('boss',0,0),false,0,true);
 SPR.eyeBase=paintEyeS();
}
function heroSprites(ci,col){const k='hero'+ci;if(!SPR[k])buildCharSprites(k,heroSpec2(ci,col),false,0,true);return SPR[k]}
