// ================= SPRITE'Y W ROZMIARZE NES (1 piksel = 2 jednostki świata)
// Kolory zbliżone do palety NES 2C02
const NC={blk:'#000000',dk:'#242424',g1:'#7c7c7c',g2:'#bcbcbc',g3:'#f8f8f8',wh:'#fcfcfc',skin:'#fcb8a0',skinD:'#c87850',brn:'#881400',brn2:'#ac7c00',brn3:'#503000',tan:'#f8b800',gold:'#f8d878',blu:'#0058f8',bluD:'#0000bc',bluL:'#6888fc',red:'#a81000',redL:'#f83800',grn:'#00a800',grnD:'#005800',grnL:'#58d854',teal:'#008888',pur:'#6844fc',purD:'#4428bc',pink:'#f878f8',cyan:'#3cbcfc',mint:'#58f898',org:'#e45c10',yel:'#f8b800',crm:'#fce0a8'};
function paintHumanS(S,dir,fr){
 const c=mkC(13,17),x=c.getContext('2d');const P=(col,X,Y,W,H)=>px(x,col,X,Y+1,W,H);
 const lA=fr===1?-1:0,lB=fr===3?-1:0,a=fr===1?1:fr===3?-1:0;
 const bd=S.body,bD=S.bodyD||shadeHex(bd,-0.4),bL=S.bodyL||shadeHex(bd,0.35),sk=S.skin||NC.skin,skD=NC.skinD;
 const hood=S.hood,hoodD=hood?shadeHex(hood,-0.4):null;
 if(dir===2){
  if(S.robe){P(bD,3,11,6,4);P(bd,4,11,4,4);P(S.boots,4+(fr===1?1:0),14,3,1)}
  else{const f=fr===1?2:fr===3?-2:0;P(shadeHex(S.legs,-0.3),5-f,11,2,3);P(S.boots,5-f,13,3,1);P(S.legs,5+f,11,2,3);P(S.boots,5+f,13,3,1)}
  if(S.cape)P(S.cape,2,6,2,6);
  P(bd,4,6,4,5);P(bL,4,6,1,5);P(bD,7,6,1,5);if(S.belt)P(S.belt,4,9,4,1);
  const ax=fr===1?7:fr===3?3:5;P(bD,ax,7,2,3);P(sk,ax,10,2,1);
  P(sk,4,1,5,5);P(skD,4,1,1,5);
  if(hood){P(hood,3,0,4,5);P(hood,3,0,6,1);P(hoodD,3,1,1,4);P('#100810',7,2,2,3);P(S.eyes,8,3,1,1)}
  else{P(NC.blk,7,3,1,1);P(skD,9,4,1,1);if(S.hair)P(S.hair,4,1,4,2)}
  if(S.helm){P(S.helm,3,0,6,3);P(shadeHex(S.helm,0.4),4,0,3,1);P(shadeHex(S.helm,-0.4),3,2,6,1);if(S.plume)P(S.plume,4,-1,3,1)}
  if(S.mitre){P(S.mitre,4,-1,4,3);P(S.trim,5,-1,1,3)}
  if(S.weapon==='spear'){P(NC.brn2,10,0,1,14);P(NC.wh,10,-1,1,1);P(NC.g3,9,0,3,1)}
  if(S.weapon==='lantern'){P(NC.gold,9,9,3,3);P(NC.wh,10,10,1,1)}
  if(S.weapon==='staff'){P(NC.brn,10,-1,1,16);P(NC.gold,9,-1,3,2)}
 }else{
  if(S.robe){P(bD,2,11,8,4);P(bd,3,11,6,4);P(bL,3,11,1,4);P(S.boots,3,14,2,1);P(S.boots,7,14,2,1)}
  else{P(S.legs,3,11+lA,2,3);P(S.boots,3,13+lA,2,1);P(S.legs,7,11+lB,2,3);P(S.boots,7,13+lB,2,1)}
  if(S.cape&&dir===0){P(S.cape,1,6,1,6);P(S.cape,10,6,1,6)}
  P(bd,2,6,8,5);P(bL,2,6,1,5);P(bD,9,6,1,5);
  if(S.belt){P(S.belt,2,9,8,1);P(NC.gold,5,9,2,1)}
  if(S.trim&&dir===0)P(S.trim,5,6,2,4);
  P(bD,1,6+a,1,4);P(sk,1,10+a,1,1);P(bD,10,6-a,1,4);P(sk,10,10-a,1,1);
  if(S.cape&&dir===1){P(S.cape,2,6,8,6);P(shadeHex(S.cape,0.3),2,6,1,5)}
  P(sk,3,1,6,5);P(skD,8,1,1,5);
  if(hood){P(hood,2,0,8,5);P(hoodD,8,1,2,4);P(hood,5,-1,2,1);if(dir===0){P('#100810',4,2,4,3);P(S.eyes,4,3,1,1);P(S.eyes,7,3,1,1)}}
  else{if(dir===0){P(NC.blk,4,3,1,1);P(NC.blk,7,3,1,1)}else P(S.hair||skD,3,1,6,4)}
  if(S.helm){P(S.helm,2,0,8,3);P(shadeHex(S.helm,0.4),3,0,3,1);P(shadeHex(S.helm,-0.4),2,2,8,1);if(dir===0)P(S.helm,5,3,2,1);else P(S.helm,3,3,6,2);if(S.plume)P(S.plume,5,-1,2,1)}
  if(S.mitre){P(S.mitre,3,-1,6,3);P(S.trim,5,-1,2,3)}
  if(S.weapon==='spear'){P(NC.brn2,11,0,1,14);P(NC.wh,11,-1,1,1);P(NC.g3,10,0,3,1)}
  if(S.weapon==='lantern'&&dir===0){P(NC.gold,10,10,3,3);P(NC.wh,11,11,1,1)}
  if(S.weapon==='staff'){P(NC.brn,11,-1,1,16);P(NC.gold,10,-1,3,2)}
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
 guard:{body:NC.blu,legs:NC.g1,boots:NC.brn3,helm:NC.g3,belt:NC.brn,weapon:'spear',cape:NC.bluD},
 lamp:{body:NC.brn2,legs:NC.g1,boots:NC.brn3,helm:NC.g2,belt:NC.brn3,weapon:'lantern'},
 captain:{body:NC.red,legs:NC.dk,boots:NC.blk,helm:NC.tan,plume:NC.redL,belt:NC.blk,weapon:'spear',cape:NC.brn,trim:NC.gold},
 boss:{body:NC.wh,bodyD:NC.g3,legs:NC.wh,boots:NC.brn3,mitre:NC.wh,trim:NC.yel,robe:1,weapon:'staff',cape:NC.red},
 dog:{body:NC.brn2,collar:NC.redL},
};
function heroSpec(col){return{body:shadeHex(col,-0.45),legs:NC.g1,boots:NC.brn3,hood:shadeHex(col,-0.15),eyes:NC.wh,belt:NC.brn,cape:shadeHex(col,-0.55)}}
const SPR={};
function scaleC(c,k){const o=mkC(Math.round(c.width*k),Math.round(c.height*k)),x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,o.width,o.height);return o}
function buildCharSprites(key,spec,dog,k){
 const set={d:[],u:[],r:[],l:[],ko:null,sil:null,wh:{}};const fn=dog?paintDogS:paintHumanS;
 for(let f=0;f<4;f++){let d=fn(spec,0,f),u=fn(spec,1,f),r=fn(spec,2,f);if(k){d=scaleC(d,k);u=scaleC(u,k);r=scaleC(r,k)}set.d.push(d);set.u.push(u);set.r.push(r);set.l.push(flipC(r))}
 set.ko=rotC(set.r[0]);set.sil=silC(set.d[0],'#58f898');{const c=silC(set.d[0],'#58f898'),x=c.getContext('2d'),id=x.getImageData(0,0,c.width,c.height);for(let y=0;y<c.height;y++)for(let i=0;i<c.width;i++)if((i+y)&1)id.data[(y*c.width+i)*4+3]=0;x.putImageData(id,0,0);set.silS=c}set.white=silC(set.d[0],'#fcfcfc');
 SPR[key]=set;return set;
}
// ---------- ogień, łupy, skrzynie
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
// ---------- zwierzęta (tło)
const CRIT={};
function buildCritters(){
 const one=(w,h,f)=>{const c=mkC(w,h),x=c.getContext('2d');f((col,X,Y,W,H)=>px(x,col,X,Y,W,H));return outline(c)};
 CRIT.rat=[one(6,3,P=>{P(NC.g2,1,0,4,2);P(NC.g3,1,0,3,1);P(NC.pink,5,1,1,1);P(NC.g1,0,1,1,1);P(NC.pink,0,2,1,1)}),one(6,3,P=>{P(NC.g2,1,0,4,2);P(NC.g3,1,0,3,1);P(NC.pink,5,1,1,1);P(NC.pink,0,1,1,1);P(NC.g1,2,2,1,1);P(NC.g1,4,2,1,1)})];
 CRIT.catW=[0,1].map(f=>one(9,6,P=>{P(NC.org,1,2,6,2);P(NC.tan,2,2,4,1);P(NC.org,6,0,3,3);P(NC.org,6,0,1,1);P(NC.org,8,0,1,1);P(NC.blk,7,1,1,1);P(NC.org,0,f?0:1,1,2);P(NC.org,1+f,4,1,2);P(NC.org,5-f,4,1,2)}));
 CRIT.catS=one(7,7,P=>{P(NC.org,1,3,4,4);P(NC.tan,2,4,2,3);P(NC.org,1,0,4,3);P(NC.org,1,0,1,1);P(NC.org,4,0,1,1);P(NC.mint,2,1,1,1);P(NC.mint,4,1,1,1);P(NC.org,5,5,2,1)});
 CRIT.bird=[one(5,3,P=>{P(NC.dk,0,0,2,1);P(NC.dk,3,0,2,1);P(NC.dk,2,1,1,2)}),one(5,3,P=>{P(NC.dk,0,2,2,1);P(NC.dk,3,2,2,1);P(NC.dk,1,1,3,1)})];
 CRIT.bat=[one(7,3,P=>{P(NC.purD,0,0,3,1);P(NC.purD,4,0,3,1);P(NC.dk,3,0,1,2);P(NC.redL,3,1,1,1)}),one(7,3,P=>{P(NC.purD,0,2,3,1);P(NC.purD,4,2,3,1);P(NC.purD,1,1,5,1);P(NC.dk,3,0,1,2)})];
 CRIT.frog=[one(5,3,P=>{P(NC.grn,0,1,5,2);P(NC.grnL,1,1,3,1);P(NC.blk,1,0,1,1);P(NC.blk,3,0,1,1)}),one(5,4,P=>{P(NC.grn,0,0,5,2);P(NC.grnL,1,0,3,1);P(NC.grn,0,2,1,2);P(NC.grn,4,2,1,2)})];
}
// ---------- kafle 16x16 (1 kafel = 32 jednostki świata)
function tileGrass(x,ox,oy,v){for(let y=0;y<16;y++)for(let i=0;i<16;i++){const r=srnd();px(x,r<0.07?'#007800':r<0.985?'#00a800':'#58d854',ox+i,oy+y)}for(let k=0;k<3;k++){const X=ox+(srnd()*14|0),Y=oy+(srnd()*14|0);px(x,'#58d854',X,Y,1,1);px(x,'#58d854',X+2,Y,1,1);px(x,'#006800',X+1,Y+1,1,1)}if(v<0.07){const X=ox+3+(srnd()*10|0),Y=oy+3+(srnd()*10|0),c=[NC.yel,NC.pink,NC.wh,NC.cyan][srnd()*4|0];px(x,c,X,Y,1,1);px(x,c,X-1,Y+1,3,1);px(x,c,X,Y+2,1,1)}}
function tileDirt(x,ox,oy){for(let y=0;y<16;y++)for(let i=0;i<16;i++){const r=srnd();px(x,r<0.15?'#881400':r<0.9?'#ac7c00':'#e45c10',ox+i,oy+y)}for(let k=0;k<2;k++)px(x,NC.g2,ox+(srnd()*15|0),oy+(srnd()*15|0),1,1)}
function tileWood(x,ox,oy){for(let p=0;p<4;p++){const y0=oy+p*4;px(x,'#ac7c00',ox,y0,16,4);px(x,'#503000',ox,y0+3,16,1);const cut=ox+((p*7+(srnd()*6|0))%14)+1;px(x,'#503000',cut,y0,1,3);if(srnd()<0.5)px(x,'#881400',ox+(srnd()*12|0),y0+1,2,1)}}
function tileSlab(x,ox,oy,dark){const b='#7c7c7c';px(x,b,ox,oy,16,16);px(x,dark?'#6844fc':'#bcbcbc',ox,oy,16,1);px(x,dark?'#6844fc':'#bcbcbc',ox,oy,1,16);px(x,'#000000',ox,oy+15,16,1);px(x,'#000000',ox+15,oy,1,16);if(srnd()<0.2){let X=ox+3+(srnd()*8|0),Y=oy+3;for(let k=0;k<5;k++){px(x,'#000000',X,Y);X+=srnd()<0.5?1:0;Y++}}}
function tileStone(x,ox,oy){px(x,'#7c7c7c',ox,oy,16,16);for(let y=0;y<16;y+=4){px(x,'#000000',ox,oy+y+3,16,1);const off=(y/4)%2?4:0;for(let i=off;i<16;i+=8)px(x,'#000000',ox+i,oy+y,1,3);px(x,'#bcbcbc',ox,oy+y,16,1)}}
function brickFace(x,X,Y,W,Hh,base,mortar){px(x,base,X,Y,W,Hh);for(let yy=0;yy<Hh;yy+=3){px(x,mortar,X,Y+yy+2,W,1);const off=(yy/3)%2?2:0;for(let xx=off;xx<W;xx+=5)px(x,mortar,X+xx,Y+yy,1,2)}px(x,shadeHex(base,0.25),X,Y,W,1)}
function stoneTop(x,X,Y,W,H,base){px(x,base,X,Y,W,H);for(let k=0;k<W*H/30;k++)px(x,'#000000',X+(srnd()*W|0),Y+(srnd()*H|0),1,1);px(x,shadeHex(base,0.3),X,Y,W,1);px(x,shadeHex(base,0.15),X,Y,1,H)}
// ---------- przeszkody (pół-rozdzielczość): zwraca {c,dx,dy} w jednostkach świata
function paintObstacle(o,ti){
 SEED=Math.floor(o.x*7+o.y*13)+5;
 const ow=o.w>>1,oh=o.h>>1,k=o.k;
 if(o.tree){const R=Math.round(Math.max(ow,oh)*1.2)+5,Wc=R*2+4,Hc=oh+R*2+8,c=mkC(Wc,Hc),x=c.getContext('2d'),cx=Wc>>1,base=Hc-1;
  px(x,NC.brn3,cx-3,base-12,6,12);px(x,NC.brn,cx-2,base-12,2,12);px(x,NC.brn3,cx-4,base-2,8,2);
  const cy=base-12-R+4;
  for(const [dx,dy,r] of [[-R*0.45,R*0.25,R*0.6],[R*0.45,R*0.25,R*0.6],[0,0,R*0.8],[0,-R*0.3,R*0.6]])ditherDisc(x,cx+dx|0,cy+dy|0,r|0,NC.grnD,NC.grn,-r*0.3,-r*0.4);
  for(let i=0;i<R*2;i++){const a=srnd()*6.28,d=srnd()*R*0.75;px(x,srnd()<0.5?NC.grnL:NC.grnD,cx+Math.cos(a)*d|0,cy+Math.sin(a)*d*0.85|0,1,1)}
  if(srnd()<0.5)for(let i=0;i<4;i++)px(x,NC.redL,cx+(srnd()-0.5)*R*1.2|0,cy+(srnd()-0.5)*R|0,1,1);
  const oc=outline(c);return{c:oc,dx:o.x+o.w/2-oc.width,dy:o.y+o.h-oc.height*2+2}}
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
function paintBush(b,ti){SEED=Math.floor(b.x*3+b.y*5);const r=b.r>>1,Wd=r*2+3,Hd=r*2+2,c=mkC(Wd,Hd),x=c.getContext('2d'),cx=Wd>>1,cy=Hd>>1;
 if(ti===0){for(const [dx,dy,rr] of [[-r*0.4,r*0.15,r*0.6],[r*0.4,r*0.15,r*0.6],[0,-r*0.2,r*0.7],[0,r*0.3,r*0.55]])ditherDisc(x,cx+dx|0,cy+dy|0,Math.max(2,rr|0),NC.grnD,NC.grn,-rr*0.3,-rr*0.4);for(let i=0;i<r*2;i++){const a=srnd()*6.28,d=srnd()*r*0.8;px(x,srnd()<0.6?NC.grnL:NC.grnD,cx+Math.cos(a)*d|0,cy+Math.sin(a)*d*0.8|0,1,1)}}
 else if(ti===1){for(let i=0;i<4;i++){const dx=(srnd()-0.5)*r,dy=(srnd()-0.5)*r*0.6,rr=Math.max(2,(r*0.5)|0);ditherDisc(x,cx+dx|0,cy+dy|0,rr,NC.brn2,NC.tan,-rr*0.3,-rr*0.4);px(x,NC.brn3,cx+dx|0,cy+dy-rr|0,2,1)}}
 else{for(let i=0;i<Wd-2;i+=2){const h=Hd-2-((srnd()*3)|0);px(x,(i/2)%2?NC.purD:'#3c1c7c',1+i,1,2,h);px(x,NC.pur,1+i,1,1,h)}px(x,NC.yel,1,1,Wd-2,1)}
 return outline(c);
}
function decor(x,X,Y,ti){X>>=1;Y>>=1;const r=srnd();
 if(ti===0){if(r<0.35){const c=[NC.yel,NC.pink,NC.wh,NC.cyan][srnd()*4|0];px(x,c,X,Y,1,1);px(x,NC.grnD,X,Y+1,1,1)}else if(r<0.55){px(x,NC.wh,X,Y+1,1,1);px(x,NC.redL,X-1,Y,3,1)}else if(r<0.75){px(x,NC.g2,X,Y,2,1);px(x,NC.g1,X,Y+1,2,1)}else px(x,NC.org,X,Y,1,1)}
 else if(ti===1){if(r<0.3){px(x,NC.crm,X,Y,2,2)}else if(r<0.6){px(x,NC.brn2,X,Y,3,1)}else if(r<0.8){px(x,NC.org,X,Y,2,1);px(x,NC.brn,X+1,Y+1,1,1)}else px(x,NC.tan,X,Y,3,1)}
 else{if(r<0.35){px(x,NC.wh,X,Y,2,2);px(x,NC.blk,X,Y,1,1)}else if(r<0.6){px(x,NC.g3,X,Y,3,1)}else px(x,NC.dk,X,Y,2,1)}
}
function initGfx(){buildFire();buildLoot();buildMisc();buildCritters();
 buildCharSprites('guard',SPEC.guard);buildCharSprites('lamp',SPEC.lamp);buildCharSprites('captain',SPEC.captain);buildCharSprites('dog',SPEC.dog,true);buildCharSprites('boss',SPEC.boss,false,1.5);
 SPR.eyeBase=paintEyeS();
}
function heroSprites(ci,col){const k='hero'+ci;if(!SPR[k])buildCharSprites(k,heroSpec(col));return SPR[k]}
