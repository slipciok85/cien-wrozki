// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Character rig. Every pose is drawn from joints (hip, knee, ankle, shoulder, hand),
// so walking, running, sneaking, striking and flinching are real drawings and not bent copies of one frame.
// Canvas 35x32 (+outline), drawn at 2x: longer legs with knees, a taller torso, weapons that can be thrust.
const RIGW=35,RIGH=34,RIGN=25;
const RPOSE=(()=>{const m=p=>({...p,fl:p.fl&&[p.fl[1],p.fl[0]],sl:p.sl&&[p.sl[1],p.sl[0]],a:-(p.a||0)});
 const cA={b:1,fl:[0,2],sl:[[4,0,2],[-4,0,-1]],a:1},dA={b:1,fl:[0,1],sl:[[2,0,2],[-3,1,0]],a:1},pA={fl:[0,3],sl:[[0,0,0],[1,3,3]],a:0};
 const kA={cr:3,ln:1,fl:[0,2],sl:[[3,0,3],[-3,0,1]],a:1};
 const rA={b:1,ln:2,fl:[0,3],sl:[[5,0,3],[-5,2,-1]],a:2},rF={b:-1,ln:2,fl:[1,3],sl:[[3,2,4],[-4,3,0]],a:1},rP={ln:2,fl:[0,4],sl:[[0,0,1],[1,4,4]],a:0};
 return[{},cA,{},m(cA),dA,m(dA),{b:1},{bl:1},kA,m(kA),{cr:3,ln:1,sl:[[1,0,3],[-2,0,2]]},
  {b:1,ln:2,wp:2,fl:[0,1],sl:[[5,0,3],[-4,0,-1]]},{b:-1,au:1},{b:1,ln:-2,hd:[-1,0],a:-2,fl:[1,0],sl:[[-2,0,0],[2,0,1]]},
  rA,rF,rP,m(rA),m(rF),m(rP),pA,m(pA),{hd:[1,0]},{hd:[-1,0]},{b:1,ln:-1,wp:3,hd:[-1,0],fl:[1,0],sl:[[-3,0,-1],[3,0,2]]}]})();
function paintRig(S,dir,fr){
 const Z=RPOSE[fr]||RPOSE[0],TL=S.tall|0,HH=RIGH+TL*3+(TL?2:0),c=mkC(RIGW,HH),x=c.getContext('2d'),P=(col,X,Y,W,H)=>col&&px(x,col,X,Y,W||1,H||1);
 const gob=S.race==='gob',orc=S.race==='orc',skel=S.race==='skel',LEG=gob?5:8+TL,TOR=gob?7:9+TL*2,ox=9,gY=HH-1;
 const BN=['#6c6450','#a8a088','#d8d0b8','#f8f4e4'],tm=T4(S.team||'#888888'),mt=T4(S.metal||'#a8a8b0'),cl=skel?BN:T4(S.cloth||'#5a4030'),gd=T4(S.trim||'#e0b030'),lt=skel?BN:T4(S.leather||'#6a4020');
 const sk=skel?BN:orc?['#24481a','#3c6c24','#5a9a34','#8cd050']:gob?T4('#7aa02c'):['#9c5838','#c87850','#f0a888','#fcd0b8'];
 const B=HH-LEG-TOR-7+(Z.b||0)+(Z.cr||0),tY=B+7,hipY=tY+TOR,ln=dir===2?(Z.ln||0):0,l2=ln>>1,a=Z.a||0,sw=Math.max(-1,Math.min(1,a));
 const hd=Z.hd||[0,0],hdx=dir===2?ln+(Z.cr?1:0)+hd[0]:dir===1?-hd[0]:hd[0],hdy=hd[1]+(Z.cr?1:0)+(dir===0&&(Z.ln||0)>0?1:0);
 const bd=S.armor?mt:cl,arT=gob?sk:bd,GLO=skel?'#58f898':null,glove=S.glove||sk[2],eyeC=Z.bl?'#40241c':(S.eyes||'#fcfcfc');
 const PB=(col,X,Y,W,H)=>P(col,X+ox,Y+B,W,H);let PH=(col,X,Y,W,H)=>P(col,X+ox+hdx,Y+B+hdy,W,H);
 const seg=(c0,c1,x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++){const X=Math.round(x0+(x1-x0)*i/n),Y=Math.round(y0+(y1-y0)*i/n);P(c0,X-1,Y,3,2);P(c1,X-1,Y,1,1)}};
 const dome=(X,Y,W,H,T,rim,dx)=>{const Q=(c2,x2,y2,w2,h2)=>PB(c2,x2+(dx||0),y2,w2,h2);Q(T[0],X,Y,W,H);Q(T[1],X,Y,W-1,H-1);Q(T[2],X,Y,W-2,H-2);Q(T[3],X+1,Y,1,1);if(W>3)Q(T[3],X+2,Y,1,1);if(rim)Q(rim,X,Y+H-1,W,1);if(S.spikes){Q('#d8d8e0',X+1,Y-2,1,2);Q('#d8d8e0',X+W-2,Y-2,1,2);Q('#fcfcfc',X+1,Y-2,1,1)}};
 // ---------- weapons: rectangles along the weapon's own axis, so the same blade can be carried upright, stabbed down or thrust forward
 const weapon=(hx,hy,o)=>{const w=S.weapon,R=[];
  if(w==='lantern'){P(lt[0],hx,hy,1,2);P('#202020',hx-1,hy+2,3,1);P(gd[2],hx-1,hy+3,3,3);P('#fcf8d0',hx,hy+4,1,1);P('#202020',hx-1,hy+6,3,1);return}
  if(w==='pole'){P(lt[0],hx,hy-13,1,22);P(lt[2],hx,hy-13,1,8);P(lt[0],hx,hy-13,3,1);P('#202020',hx+2,hy-12,1,1);P(gd[2],hx+1,hy-11,3,3);P('#fcf8d0',hx+2,hy-10,1,1);return}
  if(w==='sword')R.push([-2,2,0,1,lt[1]],[1,9,0,2,mt[1]],[1,9,0,1,mt[3]],[10,1,0,1,mt[2]],[0,1,-1,4,gd[2]],[0,1,-1,1,gd[3]]);
  else if(w==='cleaver')R.push([-2,4,0,1,lt[1]],[2,7,-1,4,mt[1]],[3,6,-1,1,mt[3]],[9,1,0,2,mt[2]],[4,1,2,1,'#a81000']);
  else if(w==='axe')R.push([-3,11,0,1,lt[1]],[2,4,0,1,lt[2]],[4,4,1,2,mt[1]],[5,3,1,1,mt[3]],[4,1,2,1,mt[0]],[3,6,3,1,mt[2]]);
  else if(w==='mace')R.push([-2,7,0,1,lt[1]],[5,3,-1,3,gd[1]],[7,1,-1,1,gd[3]],[5,1,1,1,gd[0]],[8,1,0,1,gd[2]]);
  else if(w==='spear'||w==='halberd'){R.push([-8,22,0,1,lt[0]],[3,10,0,1,lt[2]],[14,3,0,1,mt[2]],[16,1,0,1,mt[3]],[13,1,-1,3,gd[2]]);if(w==='halberd')R.push([9,4,1,2,mt[1]],[10,3,1,1,mt[3]],[10,2,-1,1,mt[0]])}
  else if(w==='staff')R.push([-9,23,0,1,lt[1]],[5,8,0,1,lt[3]],[14,3,-1,3,gd[1]],[15,1,0,1,'#f8f0a0'],[16,1,-1,1,gd[3]]);
  else if(w==='dagger'||w==='twin')R.push([1,4,0,1,mt[2]],[3,2,0,1,mt[3]],[0,1,-1,3,gd[1]]);
  else if(w==='wrench')R.push([0,6,0,1,mt[1]],[6,2,-1,3,mt[2]],[7,1,0,1,mt[0]]);
  else if(w==='sling')R.push([-1,4,0,1,lt[2]],[3,1,1,1,lt[3]]);
  if(o==='fwd'&&(w==='spear'||w==='halberd'||w==='staff'))hx-=5;
  for(const [a0,len,p0,wd,col] of R){if(o==='up')P(col,hx+p0,hy-a0-len+1,wd,len);else if(o==='down')P(col,hx+p0,hy+a0,wd,len);else P(col,hx+a0,hy-p0-wd+1,len,wd)}};
 const crossbow=y=>{P(lt[1],ox+4,y,9,1);P(lt[3],ox+4,y,4,1);P(mt[1],ox+3,y-1,1,1);P(mt[1],ox+13,y-1,1,1);P(mt[2],ox+4,y-2,9,1);P('#e8e0c8',ox+4,y-1,9,1);P(lt[0],ox+8,y,1,3)};
 const shieldF=(X,Y)=>{if(S.shield==='round'){P('#100c08',X,Y,7,8);P(tm[1],X,Y+1,7,6);P(tm[2],X+1,Y,5,8);P(tm[3],X+1,Y+1,1,3);P(tm[0],X+5,Y+2,1,5);P(gd[2],X,Y+3,1,2);P(gd[1],X+2,Y+3,3,2);P(gd[3],X+2,Y+3,1,1)}
  else if(S.shield==='kite'){P(gd[1],X,Y,6,7);P(tm[2],X+1,Y,4,7);P(tm[1],X+4,Y+1,1,6);P(tm[3],X+1,Y,1,4);P(gd[1],X+1,Y+7,4,1);P(gd[2],X+2,Y+8,2,1);P(S.emblem||gd[3],X+2,Y+2,2,3)}};
 // ---------- heads (kept from the old sprites: the helms are what tells units apart)
 const skull=()=>{if(dir===2){PH(BN[0],6,-2,8,9);PH(BN[2],6,-2,7,8);PH(BN[3],7,-2,3,1);PH(BN[1],6,3,2,3);PH('#100c08',11,1,2,3);PH(Z.bl?'#100c08':GLO,12,2,1,1);PH('#100c08',13,4,1,1);PH(BN[1],9,5,5,2);PH(BN[2],9,5,5,1);PH('#100c08',10,6,1,1);PH('#100c08',12,6,1,1);PH('#100c08',6,5,3,2);return}
  PH(BN[0],4,-2,9,9);PH(BN[0],3,-1,11,6);PH(BN[2],4,-2,8,8);PH(BN[2],3,-1,10,5);PH(BN[3],5,-2,3,1);PH(BN[1],12,0,1,4);
  if(dir===0){PH('#100c08',5,1,2,3);PH('#100c08',10,1,2,3);if(!Z.bl){PH(GLO,6,2,1,1);PH(GLO,10,2,1,1)}PH('#100c08',8,4,1,2);PH(BN[1],5,5,7,2);PH(BN[2],5,5,7,1);PH('#100c08',6,6,1,1);PH('#100c08',8,6,1,1);PH('#100c08',10,6,1,1);PH('#100c08',3,5,2,2);PH('#100c08',12,5,2,2)}else{PH(BN[1],6,1,1,4);PH(BN[1],9,3,2,1);PH('#100c08',4,6,9,1)}};
 // bigger heads (11x9) with a readable face: two-pixel eyes with whites, brows, nose, mouth, hair under every hat
 const hairC=S.hair||(S.beard&&S.beard!=='#e8e8e8'?S.beard:'#503018'),HR=[shadeHex(hairC,-0.4),hairC,shadeHex(hairC,0.35)],EW='#fcfcfc',EP='#201820';
 const skinF=()=>{PH(sk[0],4,-2,9,9);PH(sk[0],3,-1,11,7);PH(sk[2],4,-2,8,8);PH(sk[2],3,-1,10,6);PH(sk[3],4,-1,3,1);PH(sk[1],12,0,1,5);PH(sk[1],5,6,7,1)};
 const face=()=>{if(orc){PH(sk[0],4,1,9,1);PH('#f83800',5,2,2,1);PH('#f83800',10,2,2,1);PH(sk[1],7,3,3,1);PH(sk[0],4,5,9,2);PH('#f8f0d8',5,3,1,3);PH('#f8f0d8',11,3,1,3);PH('#000',7,5,3,1);return}
  if(Z.bl){PH(sk[1],5,3,2,1);PH(sk[1],10,3,2,1)}else if(Z.au){PH(EW,5,1,2,3);PH(EP,6,2,1,1);PH(EW,10,1,2,3);PH(EP,10,2,1,1)}else{PH(EW,5,2,2,2);PH(EP,6,2,1,2);PH(EW,10,2,2,2);PH(EP,10,2,1,2)}
  PH(HR[0],5,Z.au?0:1,2,1);PH(HR[0],10,Z.au?0:1,2,1);PH(sk[1],8,3,1,2);PH(sk[3],7,3,1,1);
  if(S.beard){const Bd=[shadeHex(S.beard,-0.35),S.beard,shadeHex(S.beard,0.35)];PH(Bd[0],3,4,11,3);PH(Bd[1],3,4,10,3);PH(Bd[2],4,4,3,1);PH(Bd[1],5,7,7,1);PH(Bd[0],6,8,5,1);PH(sk[2],7,4,3,1);PH(Bd[1],6,5,5,1);PH(Z.au?'#3a1418':Bd[0],8,6,1,1)}
  else if(Z.au){PH('#3a1418',7,5,3,2);PH(EW,7,5,3,1)}else{PH('#a85848',7,5,3,1);PH(sk[3],7,6,2,0)}};
 const hairF=()=>{PH(HR[0],4,-3,9,1);PH(HR[0],3,-2,11,2);PH(HR[1],4,-3,8,1);PH(HR[1],3,-2,10,2);PH(HR[2],5,-3,4,1);PH(HR[1],3,0,1,3);PH(HR[0],13,0,1,3);PH(HR[1],4,0,2,1);PH(HR[1],9,0,4,1);PH(HR[0],8,0,1,1)};
 const hairB=()=>{PH(HR[0],4,-3,9,10);PH(HR[0],3,-2,11,8);PH(HR[1],4,-3,8,9);PH(HR[1],3,-2,10,7);PH(HR[2],5,-3,4,1);PH(HR[2],4,-2,2,2);PH(HR[0],6,0,1,5);PH(HR[0],10,1,1,4);PH(sk[1],6,7,5,1)};
 const gobHead=()=>{const Q=(c2,X,Y,W,H)=>PH(c2,X,Y-5,W,H),ey=Z.bl?sk[1]:'#f8d800';
  if(dir===2){Q(sk[0],5,3,9,9);Q(sk[2],5,3,8,8);Q(sk[3],6,3,3,1);Q(sk[2],14,7,3,2);Q(sk[1],16,9,1,1);Q(ey,11,6,2,2);Q('#000',12,7,1,1);Q(sk[1],2,5,4,3);Q(sk[2],1,4,3,2);Q(sk[3],1,4,1,1);Q('#000',10,10,4,1);Q('#fcfcfc',12,10,1,1);if(S.cap){Q(lt[0],4,2,10,3);Q(lt[1],4,2,9,2);Q(lt[3],5,2,3,1)}if(S.goggles){Q(gd[1],10,4,4,3);Q('#a4e4fc',11,5,2,1)}return}
  Q(sk[0],3,2,11,10);Q(sk[2],3,2,10,9);Q(sk[3],4,2,4,1);Q(sk[1],-2,4,5,3);Q(sk[2],-2,4,4,2);Q(sk[3],-2,4,1,1);Q(sk[1],14,4,5,3);Q(sk[2],15,4,3,2);Q(sk[0],0,7,3,1);Q(sk[0],14,7,3,1);
  if(dir===0){Q(ey,4,6,3,2);Q(ey,10,6,3,2);Q('#000',5,6,1,2);Q('#000',11,6,1,2);Q(sk[1],8,7,1,3);Q(sk[3],7,8,1,1);Q('#000',5,10,7,1);Q('#fcfcfc',6,10,1,1);Q('#fcfcfc',10,10,1,1);if(Z.au){Q('#000',6,10,5,2)}}
  if(S.cap){Q(lt[0],3,0,11,3);Q(lt[2],4,0,8,2);Q(lt[3],5,0,3,1)}if(S.goggles&&dir===0){Q(gd[1],4,3,4,3);Q(gd[1],9,3,4,3);Q('#a4e4fc',5,4,2,1);Q('#a4e4fc',10,4,2,1)}};
 const helm=()=>{const H=S.helm,P=PH,F=dir===0;if(gob)return gobHead();if(skel)return skull();
  const plume=(big)=>{if(big){P(tm[0],5,-9,7,6);P(tm[2],5,-9,6,5);P(tm[3],6,-9,3,1);P(tm[1],3,-7,3,5);P(tm[1],12,-7,2,4);P(tm[3],4,-7,1,2)}else{P(tm[0],7,-7,3,4);P(tm[2],7,-7,2,3);P(tm[3],7,-7,1,1)}};
  if(H==='great'||H==='plumed'){P(mt[0],3,-3,11,10);P(mt[0],2,-2,13,8);P(mt[1],3,-3,10,9);P(mt[1],2,-2,12,7);P(mt[2],3,-3,8,5);P(mt[3],4,-3,4,1);P(mt[3],3,-2,1,3);
   if(F){P('#101018',4,2,9,1);P(mt[1],8,2,1,4);P(mt[3],7,-2,1,4);P(mt[0],5,4,1,1);P(mt[0],6,5,1,1);P(mt[0],10,4,1,1);P(mt[0],11,5,1,1);if(Z.au){P(EW,5,2,2,1);P(EW,10,2,2,1)}}else{P(mt[0],3,5,11,1);P(mt[3],6,-1,1,4);P(mt[0],9,0,1,5);P(mt[2],4,3,1,1);P(mt[2],12,3,1,1)}
   P(mt[0],3,6,11,1);if(S.crest)P(gd[2],8,-5,1,3);if(H==='plumed')plume(1);else if(S.plume)plume(0)}
  else if(H==='kettle'){if(F){skinF();face()}else hairB();P(mt[0],3,-5,11,5);P(mt[1],3,-5,10,4);P(mt[2],4,-5,7,3);P(mt[3],5,-5,3,1);P(mt[0],1,-1,15,2);P(mt[2],1,-1,14,1);P(mt[3],2,-1,4,1);if(F){P(lt[1],3,1,1,5);P(lt[1],13,1,1,5)}if(S.plume){P(tm[2],7,-8,3,3);P(tm[3],7,-8,1,1);P(tm[0],9,-7,1,2)}}
  else if(H==='coif'){P(mt[0],3,-3,11,11);P(mt[0],2,-2,13,9);for(let yy=-3;yy<8;yy++)for(let xx=2;xx<15;xx++)if(((xx+yy)&1)&&!(yy===-3&&(xx<3||xx>13)))P(mt[2],xx,yy,1,1);P(mt[3],5,-3,3,1);if(F){P(sk[0],5,0,7,6);P(sk[2],5,0,6,6);P(sk[1],5,0,7,1);face()}}
  else if(H==='hood'){const h=T4(S.hoodC||S.team);P(h[0],3,-4,11,12);P(h[0],2,-2,13,9);P(h[1],3,-4,10,11);P(h[1],2,-2,12,8);P(h[2],3,-3,8,4);P(h[3],4,-4,4,1);P(h[1],6,-5,4,1);
   if(F){if(S.eyes&&!S.face){P('#100810',4,0,9,7);const hh=Z.au?3:2;if(!Z.bl){P(eyeC,5,Z.au?1:2,2,hh);P(eyeC,10,Z.au?1:2,2,hh);P('#fcfcfc',5,Z.au?1:2,1,1);P('#fcfcfc',10,Z.au?1:2,1,1)}else{P(eyeC,5,3,2,1);P(eyeC,10,3,2,1)}if(S.mask){P(S.mask,4,4,9,3);P(shadeHex(S.mask,0.3),5,4,3,1)}}
    else{P(sk[0],4,0,9,7);P(sk[2],4,0,8,6);P(sk[1],4,0,9,1);P(HR[1],5,0,3,1);face();if(S.mask){P(S.mask,4,4,9,3);P(shadeHex(S.mask,0.3),5,4,3,1)}}
    if(S.goggles){P(gd[2],4,1,4,3);P(gd[2],9,1,4,3);P('#a4e4fc',5,2,2,1);P('#a4e4fc',10,2,2,1)}}
   else{P(h[0],8,-1,1,7);P(h[2],5,0,1,5);P(h[0],4,7,9,1);P(h[1],7,7,3,1)}}
  else if(H==='cap'){const CP=typeof S.cap==='string'?T4(S.cap):cl;if(F){skinF();face();P(HR[1],3,1,1,3);P(HR[0],13,1,1,3)}else hairB();P(CP[0],2,-4,13,4);P(CP[2],3,-4,10,3);P(CP[3],4,-4,3,1);P(CP[1],2,0,13,1);P(CP[0],11,-3,2,3);if(S.feather){P(S.feather,12,-7,1,5);P(shadeHex(S.feather,0.4),13,-8,1,3)}}
  else if(H==='horned'){if(F){skinF();face()}else{P(sk[0],3,-2,11,9);P(sk[1],4,-2,9,8)}P(mt[0],3,-4,11,4);P(mt[2],4,-4,8,3);P(mt[3],5,-4,2,1);P('#f8f0d8',1,-6,2,4);P('#d8d0b8',0,-8,1,3);P('#f8f0d8',14,-6,2,4);P('#d8d0b8',16,-8,1,3)}
  else if(H==='none'&&orc){if(F){skinF();face()}else{P(sk[0],3,-2,11,9);P(sk[1],4,-2,9,8);P(sk[2],5,-2,5,2)}P('#1c1c1c',7,-5,3,4);P('#3c3c3c',7,-5,1,3)}
  else if(H==='mitre'){if(F){skinF();face()}else{P('#e8e8e8',3,-2,11,9);P('#c8c8c8',10,-2,4,9)}P(gd[1],4,-9,9,8);P('#f8f4ec',5,-9,7,8);P('#d8d0c0',10,-9,2,8);P(gd[2],8,-9,1,8);P(gd[2],4,-2,9,1);P('#f8f4ec',6,-10,5,1);P('#f8f4ec',7,-11,3,1);if(F)P(S.emblem||'#c81e1e',7,-6,3,3)}
  else{if(F){skinF();face();hairF()}else hairB()}};
 const mantle=(X,W)=>{if(S.helm!=='hood'||gob)return;const h=T4(S.hoodC||S.team);P(h[0],X,tY,W,2);P(h[1],X,tY,W-1,1);P(h[2],X+1,tY,W>>1,1)};
 // ---------- legs and arms as seen from the front and the back
 const legF=(X,lift)=>{const len=gY+1-hipY-lift,by=hipY+len-3;if(skel){P(BN[1],X+1,hipY,2,len-1);P(BN[3],X+1,hipY,1,len-1);P(BN[2],X,hipY+(len>>1),3,1);P(BN[2],X,hipY+len-1,4,1);return}if(len>3){P(cl[1],X,hipY,4,len-3);P(cl[2],X,hipY,1,len-3);P(cl[0],X+3,hipY,1,len-3);if(lift>1)P(cl[3],X+1,hipY+1,2,1);if(S.armor&&len>5){P(mt[1],X,by-2,4,2);P(mt[3],X,by-2,1,1);P(mt[0],X+3,by-2,1,2)}}
  P(lt[0],X,by,4,3);P(lt[2],X,by,3,2);P(lt[3],X,by,1,1);if(lift>0)P('rgba(0,0,0,.35)',X,by+2,4,1)};
 const armF=(X,s2,hi,mode)=>{if(mode==='up'){P(arT[0],X,tY-4,3,6);P(hi,X,tY-4,2,5);if(S.armor)P(mt[1],X,tY-3,3,2);P(glove,X,tY-5,3,1);return[X+1,tY-5]}
  const len=(mode==='ext'?7:5-(Math.abs(s2)>1?1:0))+TL,y=tY+2+s2;P(arT[0],X,y,3,len);P(hi,X,y,2,len-1);if(S.armor){P(mt[1],X,y+len-2,3,2);P(mt[3],X,y+len-2,1,1)}P(glove,X,y+len,3,1);return[X+1,y+len]};
 const robeF=()=>{const y0=tY+TOR-3,h=gY-y0,f=Z.fl||[0,0];P(tm[0],ox+3,y0,11,h);P(tm[1],ox+3,y0,10,h);P(tm[2],ox+4,y0,5,h);P(tm[1],ox+2,gY-4,1,4);P(tm[0],ox+14,gY-4,1,4);P(tm[0],ox+7+sw,y0+3,1,h-4);P(gd[2],ox+2,gY-1,13,1);if(dir===0)P(S.emblem||gd[2],ox+7,y0+1,3,h-3);if(f[0]<2)P(lt[0],ox+5,gY,3,1);if(f[1]<2)P(lt[0],ox+10,gY,3,1)};
 const torso=()=>{if(skel){P('#181410',ox+4,tY+1,9,TOR-3);P(BN[2],ox+8,tY,1,TOR);for(let r=1;r<TOR-2;r+=2){P(BN[2],ox+4,tY+r,9,1);P(BN[3],ox+4,tY+r,3,1);P(BN[1],ox+11,tY+r,2,1)}P(BN[1],ox+5,tY+TOR-2,7,2);P(BN[2],ox+5,tY+TOR-2,5,1);return}P(bd[0],ox+3,tY,11,TOR);P(bd[1],ox+3,tY,10,TOR-1);P(bd[2],ox+4,tY,6,TOR-2);P(bd[3],ox+4,tY,2,1);
  if(S.armor){P(bd[0],ox+4,tY+TOR-3,9,1);P(bd[3],ox+5,tY+2,1,2);if(dir===0){P(bd[1],ox+8,tY+1,1,TOR-4);P(bd[3],ox+7,tY+1,1,1)}}else if(dir===0&&!gob){P(cl[0],ox+7,tY,3,1);P(sk[1],ox+8,tY,1,2);P(cl[3],ox+6,tY+2,1,1);P(cl[0],ox+8,tY+2,1,3)}else if(dir===1){P(bd[0],ox+8,tY+1,1,TOR-3)}};
 const belt=()=>{if(S.belt===0||skel)return;const yb=tY+TOR-2;P(lt[0],ox+3,yb,11,1);P(lt[2],ox+4,yb,4,1);if(dir===0){P(gd[2],ox+8,yb,1,1);P(gd[3],ox+8,yb,1,1);if(S.pouch){P(lt[0],ox+3,yb,4,3);P(lt[2],ox+3,yb,3,2);P(lt[3],ox+3,yb,1,1);P(gd[2],ox+4,yb+1,1,1)}}else if(S.pouch){P(lt[1],ox+10,yb,3,3);P(lt[2],ox+10,yb,2,1)}};
 const pauld=()=>{if(!S.pauldrons)return;const T=S.pauldMetal?mt:tm;dome(0,5,6,5,T,gd[1]);dome(11,5,6,5,T,gd[1]);PB(T[3],1,5,2,1);PB(T[3],12,5,2,1)};
 const hat=()=>{const P=(c2,X2,Y2,W2,H2)=>PH(c2,X2,Y2-2,W2,H2);if(S.hat==='brim'){const h=T4(S.hatC||'#3a2c1c');if(dir===2){P(h[0],3,1,13,2);P(h[1],3,1,12,1);P(h[0],5,-4,9,5);P(h[1],5,-4,8,4);P(h[2],6,-4,4,2);P(gd[1],5,0,9,1);P(S.feather||'#c81e1e',5,-6,1,4);P(shadeHex(S.feather||'#c81e1e',0.4),4,-7,1,2)}else{P(h[0],0,1,17,2);P(h[1],0,1,16,1);P(h[2],1,1,6,1);P(h[0],3,-4,11,5);P(h[1],3,-4,10,4);P(h[2],4,-4,5,2);P(h[3],5,-4,2,1);P(gd[1],3,0,11,1);P(S.feather||'#c81e1e',13,-7,1,5);P(shadeHex(S.feather||'#c81e1e',0.4),14,-8,1,3)}}
  else if(S.hat==='witch'){const h=T4(S.hoodC||S.team);if(dir===2){P(h[0],6,-5,6,5);P(h[1],6,-5,5,4);P(h[0],5,-8,4,4);P(h[1],5,-8,3,3);P(h[2],4,-10,2,3);P(h[3],3,-10,1,1)}else{P(h[0],5,-5,7,5);P(h[1],5,-5,6,4);P(h[2],6,-5,3,2);P(h[0],6,-8,5,4);P(h[1],6,-8,4,3);P(h[0],8,-11,3,4);P(h[2],8,-11,2,3);P(h[3],10,-12,2,1);P(gd[2],5,-1,7,1)}}};
 const coatF=()=>{if(S.coat){const c2=T4(S.coatC||S.cloth||'#3c3024');P(c2[0],ox+2,hipY-2,4,LEG);P(c2[1],ox+2,hipY-2,3,LEG-1);P(c2[2],ox+2,hipY-2,1,LEG-2);P(c2[0],ox+11,hipY-2,4,LEG);P(c2[1],ox+11,hipY-2,3,LEG-1);if(dir===1){P(c2[0],ox+3,hipY-2,11,LEG);P(c2[1],ox+3,hipY-2,10,LEG-1);P(c2[2],ox+4,hipY-2,4,LEG-2);P(c2[0],ox+8,hipY+1,1,LEG-3)}}
  if(S.cope&&dir===0){const L=gY-2-tY;P(tm[0],ox-1,tY+1,4,L);P(tm[2],ox-1,tY+1,3,L-1);P(tm[3],ox-1,tY+1,1,L-2);P(gd[2],ox+2,tY+1,1,L);P(tm[0],ox+14,tY+1,4,L);P(tm[1],ox+15,tY+1,3,L-1);P(gd[2],ox+14,tY+1,1,L);P(gd[1],ox-1,tY+L,4,1);P(gd[1],ox+14,tY+L,4,1);P(gd[3],ox+7,tY,3,2);P(S.emblem||'#c81e1e',ox+8,tY,1,1)}};
 const fl=Z.fl||[0,0],am=Z.au?'up':null;
 // ---------- FRONT
 if(dir===0){
  if(S.cape){const L=gY-2-tY;P(tm[0],ox+1,tY+1,15,L-1);P(tm[1],ox+2,tY+1,13,L-2);P(tm[0],ox+1+sw,tY+L-2,15,2)}
  if(S.wings){const wy=a?1:0;PB('rgba(200,255,240,.8)',-1,5+wy,4,7);PB('rgba(200,255,240,.8)',14,5+wy,4,7);PB('#fcfcfc',-1,5+wy,1,3);PB('#fcfcfc',17,5+wy,1,3);PB('rgba(160,240,220,.7)',0,11+wy,2,3);PB('rgba(160,240,220,.7)',15,11+wy,2,3)}
  if(S.bag){PB(lt[1],11,6,5,7);PB(lt[2],11,6,4,2);PB(gd[2],13,8,1,1)}
  if(S.robe)robeF();else{legF(ox+4,fl[0]);legF(ox+9,fl[1])}
  torso();
  if(S.tabard){P(tm[0],ox+4,tY+1,9,TOR+1);P(tm[2],ox+4,tY+1,8,TOR);P(tm[3],ox+4,tY+1,3,1);P(tm[1],ox+11,tY+2,1,TOR-1);P(gd[2],ox+4,tY+TOR+1,9,1);P(gd[3],ox+4,tY+TOR+1,2,1);if(S.emblem){P(S.emblem,ox+7,tY+3,3,3);P(shadeHex(S.emblem,0.4),ox+7,tY+3,1,1)}}
  else if(gob){P(tm[2],ox+5,tY+1,7,2);P(tm[3],ox+5,tY+1,2,1);P(gd[2],ox+8,tY+2,1,1)}
  belt();if(S.strap||S.quiver)for(let i2=0;i2<TOR-2;i2++){P(lt[0],ox+11-i2,tY+1+i2,2,1);P(lt[2],ox+11-i2,tY+1+i2,1,1)}if(S.strap)P(gd[2],ox+8,tY+4,1,1);if(S.quiver){P(lt[1],ox+12,tY-2,3,3);P('#f6f6fc',ox+12,tY-4,1,2);P('#e05038',ox+13,tY-5,1,3);P('#f6f6fc',ox+14,tY-3,1,1)}mantle(ox+3,11);if(S.cloak)P(gd[2],ox+8,tY+1,1,1);
  const lunge=Z.wp===2,wind=Z.wp===3;coatF();const hL=armF(ox+1,a,arT[2],am),hR=armF(ox+13,-a,arT[1],am||(wind?'up':lunge?'ext':null));
  pauld();helm();hat();
  if(S.weapon==='crossbow')crossbow(tY+4+(lunge?1:0));else if(S.weapon==='twin'){weapon(hL[0],hL[1],lunge?'down':'up');weapon(hR[0],hR[1],lunge?'down':'up')}else if(S.weapon)weapon(hR[0],hR[1],lunge?'down':'up');
  if(S.shield)shieldF(ox-1,hL[1]-6);
 }
 // ---------- BACK
 else if(dir===1){
  if(S.robe)robeF();else{legF(ox+4,fl[1]);legF(ox+9,fl[0])}
  torso();belt();
  const lunge=Z.wp===2||Z.wp===3;coatF();const hL=armF(ox+1,-a,arT[2],am),hR=armF(ox+13,a,arT[1],am||(lunge?'up':null));
  if(S.weapon==='twin'){weapon(hL[0],hL[1],'up');weapon(hR[0],hR[1],'up')}else if(S.weapon&&S.weapon!=='crossbow'&&S.weapon!=='lantern')weapon(hR[0]+1,hR[1],'up');
  if(S.cape){const L=gY-2-tY;P(tm[0],ox+3,tY,11,L-3);P(tm[1],ox+3,tY,10,L-3);P(tm[2],ox+4,tY,4,L-3);P(tm[0],ox+7,tY+2,1,L-5);P(tm[0],ox+10,tY+2,1,L-5);P(tm[0],ox+3+sw,tY+L-3,11,3);P(tm[1],ox+3+sw,tY+L-3,10,2);P(tm[2],ox+4+sw,tY+L-3,4,2);P(gd[1],ox+3+sw,tY+L-1,11,1)}
  if(S.wings){const wy=a?1:0;PB('rgba(200,255,240,.85)',0,5+wy,7,8);PB('rgba(200,255,240,.85)',10,5+wy,7,8);PB('#fcfcfc',0,5+wy,2,3);PB('#fcfcfc',15,5+wy,2,3);PB('rgba(160,240,220,.7)',2,12+wy,4,3);PB('rgba(160,240,220,.7)',11,12+wy,4,3)}
  if(S.bag){PB(lt[0],4,6,9,9);PB(lt[1],4,6,8,8);PB(lt[2],5,6,4,3);PB(lt[3],5,6,1,1);PB(gd[2],8,8,1,1);PB(lt[0],4,10,9,1)}
  if(S.shield==='round'){PB('#100c08',5,8,7,7);PB(tm[1],5,8,6,6);PB(tm[2],6,8,4,5);PB(gd[2],8,11,1,1)}else if(S.shield==='kite'){PB(gd[1],5,8,7,7);PB(tm[2],6,8,5,7);PB(tm[1],9,9,2,6);PB(gd[1],7,15,3,1)}
  if(S.weapon==='crossbow'){PB(lt[1],4,9,9,1);PB(mt[2],3,8,11,1);PB(lt[0],8,9,1,4)}
  if(S.cloak&&!S.cape){const h=T4(S.hoodC||S.team),L2=TOR+3;P(h[0],ox+3,tY,11,L2-2);P(h[1],ox+3,tY,10,L2-2);P(h[2],ox+4,tY,4,L2-3);P(h[0],ox+8,tY+2,1,L2-4);P(h[0],ox+3+sw,tY+L2-2,11,2);P(h[1],ox+3+sw,tY+L2-2,10,1);for(let i2=0;i2<11;i2+=3)P(h[1],ox+3+sw+i2,tY+L2,2,1)}
  if(S.strap&&!S.cloak&&!S.cape)for(let i2=0;i2<TOR-2;i2++){P(lt[0],ox+4+i2,tY+1+i2,2,1);P(lt[2],ox+4+i2,tY+1+i2,1,1)}
  if(S.quiver){for(let i2=0;i2<8;i2++){P(lt[0],ox+4+i2,tY+8-i2,4,2);P(lt[2],ox+4+i2,tY+8-i2,2,1)}P('#f6f6fc',ox+12,tY-2,1,3);P('#e05038',ox+13,tY-3,1,3);P('#f6f6fc',ox+14,tY-1,1,2);P(gd[1],ox+11,tY+1,3,1)}
  mantle(ox+3,11);pauld();helm();hat();
 }
 // ---------- SIDE (facing right)
 else{
  const sl=Z.sl||[[0,0,0],[0,0,0]],lunge=Z.wp===2;
  const sleg=(q,hx,far)=>{const ax=hx+q[0],ay=gY-1-q[1],kx=hx+q[2],ky=Math.round((hipY+ay)/2),A=far?[cl[0],cl[1]]:[cl[1],cl[2]];seg(A[0],A[1],hx,hipY,kx,ky);seg(A[0],A[1],kx,ky,ax,ay-1);
   if(S.armor)P(mt[far?0:1],ax-1,ay-2,3,2);P(lt[0],ax-1,ay,4,2);P(lt[far?1:2],ax-1,ay,3,1);if(!far)P(lt[3],ax-1,ay,1,1)};
  const sarm=(dx,dy,far)=>{const sx=ox+8+ln+(far?1:0),sy=tY+1,hx=sx+dx,hy=sy+dy,ex=Math.round((sx+hx)/2)-(dy>2?1:0),ey=Math.round((sy+hy)/2),A=far?[arT[0],arT[1]]:[arT[0],arT[2]];seg(A[0],A[1],sx,sy,ex,ey);seg(A[0],A[1],ex,ey,hx,hy-1);if(S.armor&&!far)P(mt[1],hx-1,hy-2,3,2);P(far?sk[1]:glove,hx-1,hy,3,2);return[hx,hy]};
  if(S.cape){const L=gY-2-tY,st=Math.abs(a)+(ln>1?2:0);for(let i=0;i<L-1;i++){const dx=l2-Math.round(i*st/L*1.6);P(tm[0],ox+2+dx,tY+1+i,4,1);P(tm[1],ox+3+dx,tY+1+i,3,1)}}
  if(S.cloak&&!S.cape){const h=T4(S.hoodC||S.team),L2=TOR+3,st=Math.abs(a)+(ln>1?2:0);for(let i2=0;i2<L2;i2++){const dx=l2-Math.round(i2*st/L2*1.4);P(h[0],ox+2+dx,tY+1+i2,4,1);P(h[1],ox+3+dx,tY+1+i2,3,1)}}
  if(S.quiver){P(lt[0],ox+2+ln,tY+1,4,8);P(lt[2],ox+2+ln,tY+1,2,7);P(gd[1],ox+2+ln,tY+2,4,1);P('#f6f6fc',ox+2+ln,tY-2,1,3);P('#e05038',ox+4+ln,tY-3,1,4);P('#f6f6fc',ox+5+ln,tY-1,1,2)}
  if(S.wings){const wy=a?1:0;PB('rgba(200,255,240,.85)',0+ln,5+wy,5,7);PB('#fcfcfc',0+ln,5+wy,1,3);PB('rgba(160,240,220,.7)',1+ln,11+wy,3,3)}
  if(S.bag){PB(lt[0],2+ln,6,5,8);PB(lt[2],3+ln,6,3,3);PB(lt[3],3+ln,6,1,1)}
  if(S.shield==='round'){PB('#100c08',2+l2,9,4,7);PB(tm[1],2+l2,9,3,6);PB(tm[2],3+l2,9,2,5)}else if(S.shield==='kite'){PB(gd[1],2+l2,9,4,8);PB(tm[2],3+l2,9,2,7)}
  if(S.coat){const c2=T4(S.coatC||S.cloth||'#3c3024');for(let i=0;i<LEG+1;i++){const dx=-Math.round(i*(Math.abs(a)+(ln>1?2:0))/LEG);P(c2[0],ox+3+dx,hipY-2+i,5,1);P(c2[1],ox+4+dx,hipY-2+i,3,1)}}
  const two=S.weapon==='crossbow',free=Z.au?[2,-5]:[-a*2,6+TL-Math.abs(a)];
  if(!S.shield&&!two)sarm(free[0],free[1],1);
  if(S.robe){const y0=tY+TOR-3,h=gY-y0;P(tm[0],ox+5+l2,y0,8,h);P(tm[1],ox+5+l2,y0,7,h);P(tm[2],ox+6+l2,y0,3,h);P(tm[1],ox+4-sw,gY-4,1,4);P(tm[0],ox+13,gY-4,1,4);P(gd[2],ox+4,gY-1,10,1);P(lt[0],ox+7+(a>0?2:a<0?-1:0),gY,4,1)}
  else{sleg(sl[1],ox+10,1);sleg(sl[0],ox+7,0)}
  const tb=(dx,y,h)=>{P(bd[0],ox+4+dx,y,9,h);P(bd[1],ox+4+dx,y,8,h);P(bd[2],ox+5+dx,y,4,h)};if(skel){P('#181410',ox+6+ln,tY+1,5,TOR-3);P(BN[2],ox+7+ln,tY,1,TOR);for(let r=1;r<TOR-2;r+=2){P(BN[2],ox+6+ln,tY+r,6,1);P(BN[3],ox+6+ln,tY+r,2,1)}P(BN[1],ox+6+l2,tY+TOR-2,5,2)}else{tb(ln,tY,4);tb(l2,tY+4,TOR-4);P(bd[3],ox+5+ln,tY,1,1);P(bd[0],ox+4+l2,tY+TOR-1,9,1)}
  if(S.strap||S.quiver){for(let i2=0;i2<TOR-2;i2++)P(lt[1],ox+11+l2-i2,tY+1+i2,2,1)}
  if(S.tabard){P(tm[1],ox+5+l2,tY+1,7,TOR+1);P(tm[2],ox+5+l2,tY+1,4,TOR);P(tm[3],ox+5+l2,tY+1,1,2);P(gd[2],ox+5+l2,tY+TOR+1,7,1)}else if(gob)P(tm[2],ox+5,tY+1,7,2);
  if(S.belt!==0&&!skel){const yb=tY+TOR-2;P(lt[0],ox+4+l2,yb,9,1);if(S.pouch){P(lt[0],ox+6+l2,yb,4,3);P(lt[2],ox+6+l2,yb,3,2);P(lt[3],ox+6+l2,yb,1,1)}}
  if(S.helm==='hood'&&!gob){const h=T4(S.hoodC||S.team);P(h[0],ox+4+ln,tY,9,2);P(h[1],ox+4+ln,tY,8,1);P(h[2],ox+5+ln,tY,4,1)}
  const carry=S.weapon&&S.weapon!=='dagger'&&S.weapon!=='twin'&&S.weapon!=='none';
  const hp=Z.wp===3?[-3,-4]:lunge?[7,1]:Z.au?[3,-5]:two?[4,3]:carry?[5+sw,4]:[a*2,6-Math.abs(a)],H=sarm(hp[0],hp[1],0);
  if(S.pauldrons){const T=S.pauldMetal?mt:tm;dome(5,5,7,5,T,gd[1],ln);PB(T[3],6+ln,5,3,1)}
  // head in profile
  {const P=PH,H2=S.helm;
   const skinS=()=>{P(sk[0],6,-2,8,9);P(sk[0],5,-1,9,7);P(sk[2],6,-2,7,8);P(sk[2],5,-1,8,6);P(sk[3],6,-1,2,1);P(sk[2],14,2,1,2);P(sk[1],13,4,1,1);P(sk[1],6,6,7,1);P(sk[1],8,2,1,2);
    if(orc){P(sk[0],9,1,5,1);P('#f83800',11,2,2,1);P('#f8f0d8',12,3,1,3);P(sk[0],10,5,4,2);return}
    if(Z.bl)P(sk[1],11,3,2,1);else{P(EW,11,Z.au?1:2,2,Z.au?3:2);P(EP,12,2,1,2)}P(HR[0],11,Z.au?0:1,2,1);
    if(S.beard){const Bd=[shadeHex(S.beard,-0.35),S.beard,shadeHex(S.beard,0.35)];P(Bd[0],8,4,6,4);P(Bd[1],8,4,5,3);P(Bd[2],9,4,2,1);P(Bd[1],10,7,3,1)}else P(Z.au?'#3a1418':'#a85848',12,5,2,Z.au?2:1)};
   const hairS=()=>{P(HR[0],5,-3,8,3);P(HR[1],5,-3,7,2);P(HR[2],7,-3,3,1);P(HR[1],5,0,3,4);P(HR[0],5,3,2,3);P(HR[1],8,0,4,1)};
   if(gob)gobHead();
   else if(skel)skull();
   else if(H2==='hood'){const h=T4(S.hoodC||S.team);P(h[0],5,-4,9,12);P(h[0],4,-2,3,8);P(h[1],5,-4,8,11);P(h[2],6,-3,5,4);P(h[3],7,-4,3,1);P(h[0],4,6,3,2);
    if(S.eyes&&!S.face){P('#100810',10,0,4,6);if(!Z.bl){P(eyeC,11,Z.au?1:2,2,Z.au?3:2);P('#fcfcfc',11,Z.au?1:2,1,1)}if(S.mask)P(S.mask,10,4,4,2)}else{P(sk[2],10,0,4,6);P(sk[1],10,0,4,1);P(sk[2],14,2,1,2);if(Z.bl)P(sk[1],11,3,2,1);else{P(EW,11,2,2,2);P(EP,12,2,1,2)}P(HR[0],11,1,2,1);P('#a85848',12,5,2,1);if(S.mask)P(S.mask,10,4,5,2)}
    if(S.goggles){P(gd[2],10,1,4,3);P('#a4e4fc',11,2,2,1)}}
   else if(H2==='great'||H2==='plumed'){P(mt[0],5,-3,9,10);P(mt[1],5,-3,8,9);P(mt[2],6,-3,5,4);P(mt[3],7,-3,2,1);P(mt[3],6,-2,1,3);P('#101018',9,2,5,1);P(mt[2],13,1,1,4);P(mt[0],10,4,1,1);P(mt[0],12,5,1,1);P(mt[0],5,6,9,1);if(S.crest)P(gd[2],6,-4,6,1);
    if(H2==='plumed'){P(tm[0],3,-9,8,6);P(tm[2],4,-9,6,5);P(tm[3],5,-9,3,1);P(tm[1],0,-6,4,5);P(tm[0],0,-2,2,2)}else if(S.plume){P(tm[0],6,-7,4,4);P(tm[2],6,-7,3,3);P(tm[1],4,-5,2,3)}}
   else if(H2==='coif'){P(mt[0],5,-3,8,11);for(let yy=-3;yy<8;yy++)for(let xx=5;xx<13;xx++)if((xx+yy)&1)P(mt[2],xx,yy,1,1);P(sk[2],10,0,4,6);P(sk[2],14,2,1,2);if(Z.bl)P(sk[1],11,3,2,1);else{P(EW,11,2,2,2);P(EP,12,2,1,2)}if(S.beard)P(S.beard,10,4,4,3);else P('#a85848',12,5,2,1)}
   else if(H2==='mitre'){skinS();P('#e8e8e8',5,0,3,5);P('#f8f4ec',6,-9,7,8);P('#d8d0c0',11,-9,2,8);P(gd[2],8,-9,1,8);P(gd[2],6,-2,7,1);P('#f8f4ec',8,-10,3,1)}
   else{skinS();
    if(H2==='kettle'){P(HR[1],5,0,2,3);P(mt[0],5,-5,9,5);P(mt[1],5,-5,8,4);P(mt[2],6,-5,5,3);P(mt[3],7,-5,2,1);P(mt[0],3,-1,13,2);P(mt[2],3,-1,12,1);P(lt[1],9,1,1,5);if(S.plume){P(tm[2],8,-8,3,3);P(tm[3],8,-8,1,1)}}
    else if(H2==='cap'){const CP=typeof S.cap==='string'?T4(S.cap):cl;P(HR[1],5,0,3,4);P(HR[0],5,3,2,2);P(CP[0],4,-4,10,4);P(CP[2],5,-4,8,3);P(CP[3],6,-4,3,1);P(CP[1],4,0,12,1);if(S.feather){P(S.feather,5,-7,1,5);P(shadeHex(S.feather,0.4),4,-8,1,3)}}
    else if(H2==='horned'){P(mt[0],5,-4,9,4);P(mt[2],6,-4,6,3);P('#f8f0d8',8,-7,2,4);P('#d8d0b8',9,-9,1,3)}
    else if(orc){P('#1c1c1c',6,-5,4,4);P('#3c3c3c',6,-5,2,2)}
    else hairS()}}
  hat();const hx=H[0]+1,hy=H[1];
  if(two){P(lt[1],hx-4,hy-1,9,1);P(lt[3],hx-4,hy-1,3,1);P(mt[2],hx+4,hy-5,1,8);P(mt[3],hx+4,hy-5,1,2);P('#e8e0c8',hx+3,hy-4,1,6)}
  else if(S.weapon)weapon(hx,hy,lunge?'fwd':'up');
 }
 return outline(c)}
paintRig.full=1;
