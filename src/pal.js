const NESG=['#7c7c7c','#0000fc','#0000bc','#4428bc','#940084','#a80020','#a81000','#881400','#503000','#007800','#006800','#005800','#004058','#000000','#000000','#000000',
 '#bcbcbc','#0078f8','#0058f8','#6844fc','#d800cc','#e40058','#f83800','#e45c10','#ac7c00','#00b800','#00a800','#00a844','#008888','#000000','#000000','#000000',
 '#f8f8f8','#3cbcfc','#6888fc','#9878f8','#f878f8','#f85898','#f87858','#fca044','#f8b800','#b8f818','#58d854','#58f898','#00e8d8','#787878','#000000','#000000',
 '#fcfcfc','#a4e4fc','#b8b8f8','#d8b8f8','#f8b8f8','#f8a4c0','#f0d0b0','#fce0a8','#f8d878','#d8f878','#b8f8b8','#b8f8d8','#00fcfc','#f8d8f8','#000000','#000000'];
const NESP=NESG.map(hexRGB),LUT=new Uint8Array(32768);
for(let i=0;i<32768;i++){const r=((i>>10)<<3)+4,g=(((i>>5)&31)<<3)+4,b=((i&31)<<3)+4;let best=13,bd=1e9;for(let k=0;k<64;k++){if((k&15)>=13&&k!==13&&k!==45)continue;const p=NESP[k],dr=r-p[0],dg=g-p[1],db=b-p[2],d=2*dr*dr+4*dg*dg+3*db*db;if(d<bd){bd=d;best=k}}LUT[i]=best}
function quantC(c){if(!c||!c.width)return c;const x=c.getContext('2d'),id=x.getImageData(0,0,c.width,c.height),d=id.data;for(let i=0;i<d.length;i+=4){if(d[i+3]<8)continue;const p=NESP[LUT[((d[i]>>3)<<10)|((d[i+1]>>3)<<5)|(d[i+2]>>3)]];d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2]}x.putImageData(id,0,0);return c}
