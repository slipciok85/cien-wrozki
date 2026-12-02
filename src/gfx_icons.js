// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ---------- 12x12 icons (gadgets, items)
const IPAL={k:OUT,w:'#f4f0e8',g:'#8a8f9a',G:'#4a4f5a',l:'#c8ccd4',b:'#9a6430',B:'#4a2e14',y:'#f0c040',Y:'#a07010',r:'#d04030',R:'#7a1a1a',c:'#60c8f0',C:'#2a5aa0',m:'#7ff5d2',M:'#2a8a70',e:'#5ab04a',E:'#2a6a2a',p:'#b080e0',P:'#503080',s:'#f0c098',o:'#f08a30',n:'#0a0a10'};
const ICONS={
 bone:['............','.kk......kk.','kwwk....kwwk','kwwwkkkkwwwk','.kwwwwwwwwk.','..kwwwwwwk..','..kwwwwwwk..','.kwwwwwwwwk.','kwwwkkkkwwwk','kwwk....kwwk','.kk......kk.','............'],
 sling:['............','.kk......kk.','.kbk....kbk.','.kbk....kbk.','..kbk..kbk..','...kbkkbk...','....kbbk....','....kbbk....','....kbbk....','....kBBk....','....kBBk....','.....kk.....'],
 water:['........kk..','.......kcck.','......kccCk.','......kcCCk.','.....kbkkk..','....kbk.....','...kbk......','..kbk.......','.kbk........','kwwk........','kwk.........','.k..........'],
 moss:['........kk..','.......keek.','......keeEk.','......keEEk.','.....kbkkk..','....kbk.....','...kbk......','..kbk.......','.kbk........','kwwk........','kwk.........','.k..........'],
 jack:['............','.......kkk..','......kGgGk.','.....kGggGk.','.....kGggk..','....kbkkk...','...kbk......','..kbk.......','.kBk........','kBk.........','kk..........','............'],
 smoke:['.......o.y..','......ko....','.....kbk....','...kkkkkk...','..kGGGGGGk..','.kGgGGGGGGk.','.kGgGGGGGGk.','.kGGGGGGGGk.','.kGGGGGGGGk.','..kGGGGGGk..','...kkkkkk...','............'],
 dart:['..........k.','.........klk','........klk.','.......klk..','......klk...','.....klk....','..kkkgk.....','.kpPkk......','kpPpk.......','kPpk........','.kk.........','............'],
 decoy:['............','...kkkkkk...','..kwwwwwwk..','.kwwwwwwwwk.','.kwkkwwkkwk.','.kwkmwwkmwk.','.kwwwwwwwwk.','.kwwwkkwwwk.','..kwwwwwwk..','...kwwwwk...','....kkkk....','............'],
 magnet:['............','..kkk..kkk..','..klk..klk..','..kRk..kRk..','..krk..krk..','..krk..krk..','..krkkkkrk..','..krrrrrrk..','...krrrrk...','....kkkk....','............','............'],
 boot:['............','...kkkk.....','...kaaak....','...kaAak....','...kaaak....','...kaaak....','...kaaakkk..','..kaaaaaaak.','.kaaaaaaaaak','.kAAAAAAAAAk','..kkkkkkkkk.','............'],
 hood:['.....kk.....','....kaak....','...kaaaak...','..kaaaaaak..','..kaknnkak..','.kaknhnhkak.','.kaknnnnkak.','.kaaknnkaak.','kaaaakkaaaak','kAaaaaaaaaAk','kAAaaaaaaAAk','.kkkkkkkkkk.'],
 cross:['............','....kkkk....','....kaak....','....kaak....','.kkkkaakkkk.','.kaaaaaaaak.','.kaaaaaaaak.','.kkkkaakkkk.','....kaak....','....kaak....','....kkkk....','............'],
 hand:['....k.k.....','...kakak.k..','...kakakkak.','.k.kakakkak.','kak.kakakak.','kaak.aaaaak.','.kaakaaaaak.','..kaaaaaaak.','...kaaaaak..','....kaaaak..','....kAAAAk..','.....kkkk...'],
 pouch:['....kkkk....','...kyYYyk...','....kaak....','...kaaaak...','..kaaaaaak..','.kaaaaaaaak.','.kahaaaaaAk.','.kahaaaaaAk.','.kaaaaaaaAk.','..kaaaaaAk..','...kkkkkk...','............'],
 cup:['............','...k.k.k....','....k.k.....','.kkkkkkkk...','.kaaaaaakkk.','.kahaaaakak.','.kahaaaakak.','.kaaaaaakkk.','.kaaaaaak...','..kAAAAk....','.kkkkkkkkk..','............'],
 coin:['............','...kkkkkk...','..kyyyyyyk..','.kyYyyyyyyk.','.kyYkyykyyk.','.kyYyyyyyyk.','.kyYyyyyyyk.','.kyYkyykyyk.','.kyYYyyyyyk.','..kyYYYYyk..','...kkkkkk...','............'],
 vest:['............','..kkk..kkk..','.kaaak.kaaak','.kaaaakaaaak','.kaaaaaaaaak','.kaAaaaaaaak','.kaAaayaaaak','.kaAaaaaaaak','.kaAaayaaaak','.kaaaaaaaaak','.kkkkkkkkkkk','............'],
 flask:['....kkkk....','....kggk....','.....kak....','.....kak....','....kaaak...','...kaaaaak..','..kahaaaaak.','..kahaaaaak.','..kaaaaaaak.','..kAaaaaaAk.','...kkkkkkk..','............'],
 spy:['............','..........kk','.........kgk','........kggk','.......kggk.','......kGGk..','.....kGGk...','....kbbk....','...kbbk.....','..kcbk......','..kkk.......','............'],
 bread:['............','............','...kkkkkk...','..kaaaaaak..','.kahahahaak.','.kaaaaaaaak.','.kaaaaaaaak.','.kAAAAAAAAk.','..kkkkkkkk..','............','............','............'],
 cat:['.k........k.','.kk......kk.','.kak....kak.','.kaakkkkaak.','.kaaaaaaaak.','kaamaaaamaak','.kaaaaaaaak.','kkaaakkaaakk','.kaaaakaaak.','..kaaaaaak..','...kkkkkk...','............'],
 book:['............','.kkkkkkkkk..','.kaaaaaaaak.','.kayyyyyaak.','.kaaaaaaaak.','.kayyyyaaak.','.kaaaaaaaak.','.kaaaaaaaak.','.kaaaaaaaak.','.kwwwwwwwwk.','.kkkkkkkkkk.','............'],
 rat:['............','............','.......kk...','......kaak..','..kkkkaanak.','.kaaaaaaaaak','kaaaaaaaaak.','kaAaaaaaak..','.kkAkkAkk...','k..k..k.....','.kk.........','............'],
 hourglass:['.kkkkkkkkkk.','.kbbbbbbbbk.','..kwwwwwwk..','..kwyyyywk..','...kwyywk...','....kyyk....','....kwwk....','...kwwywk...','..kwyyyywk..','..kyyyyyyk..','.kbbbbbbbbk.','.kkkkkkkkkk.'],
 tooth:['............','..kkk.kkk...','.kwwwkwwwk..','.kwhwwwwwk..','.kwhwwwwwk..','.kwwwwwwwk..','..kwwwwwk...','..kwwkwwk...','..kwk.kwk...','..kwk.kwk...','...k...k....','............'],
 mirror:['....kkkk....','...kccCCk...','..kcwccCCk..','..kcwcccCk..','..kcccccCk..','..kcccccCk..','...kccCCk...','....kkkk....','.....kbk....','.....kbk....','.....kbk....','.....kkk....'],
 pig:['............','..k.....k...','.kak...kak..','.kaakkkkaak.','kaaaaaaaaaak','kanaaaanaaak','kaaaaaakkkak','kaaaaaakhkak','.kaaaaakkkk.','..kAkkAk....','..kk..kk....','............'],
 sparkle:['.....k......','....kmk.....','....kmk..k..','.kkkkwkkkmk.','.kmmwwwmmk..','..kkkwkkk...','....kmk.....','..k.kmk.....','.kmk.k......','..k.........','.......k....','......kmk...'],
 crystal:['.....kk.....','....kaak....','...kahaak...','...kahaak...','..kahaaaak..','..kaaaaAak..','..kaaaaAak..','...kaaAak...','...kaaAak...','....kAAk....','.....kk.....','............'],
 amulet:['..kkkkkkkk..','.k........k.','.k........k.','..k......k..','...k....k...','....kkkk....','...kyyyyk...','..kyamaayk..','..kymmmayk..','..kyamaayk..','...kyyyyk...','....kkkk....'],
 bell:['.....kk.....','....kaak....','...kahaak...','...kahaak...','..kahaaaak..','..kahaaaak..','.kahaaaaaak.','.kaaaaaaaAk.','kkkkkkkkkkkk','....kaak....','.....kk.....','............'],
 heart:['............','.kkk...kkk..','kaaak.kaaak.','kahaakaaaak.','kahaaaaaaak.','kaaaaaaaaak.','.kaaaaaaak..','..kaaaaak...','...kaaak....','....kak.....','.....k......','............'],
 key:['............','.kkkk.......','kyyyyk......','kykkyk......','kyyyykkkkkkk','.kkkkyyyyyyk','.....kkkykyk','........kkk.','............','............','............','............'],
 crown:['............','.k...k...k..','kyk.kyk.kyk.','kyyk.y.kyyk.','kyyykyky yk.'.replace(' ','y'),'kyyyyyyyyk..','krymyrymyk..','kyyyyyyyyk..','kYYYYYYYYk..','.kkkkkkkkk..','............','............'],
 jar:['...kkkkkk...','...kggggk...','..kkkkkkkk..','..knnnnnnk..','.knnwnnnnnk.','.knwwnnnnnk.','.knnwnnnnnk.','.knnnnnnnnk.','.knnnnnnnnk.','.knnnnnnnnk.','..kkkkkkkk..','............'],
 star:['.....k......','....kyk.....','....kyk.....','kkkkyyykkkk.','.kyyyyyyyk..','..kyyyyyk...','..kyykyyk...','.kyyk.kyyk..','.kyk...kyk..','.kk.....kk..','............','............'],
 eye:['............','............','...kkkkkk...','..kwwwwwwk..','.kwwkkkkwwk.','kwwkmmmmkwwk','kwwkmnnmkwwk','.kwwkkkkwwk.','..kwwwwwwk..','...kkkkkk...','............','............'],
 moon:['....kkkk....','..kkyyyyk...','.kyyyykk....','.kyyyk......','kyyyk.......','kyyyk.......','kyyyk.......','kyyyyk......','.kyyyykk....','.kyyyyyykk..','..kkyyyyyyk.','....kkkkkk..'],
 skull:['............','...kkkkkk...','..kwwwwwwk..','.kwwwwwwwwk.','.kwnnwwnnwk.','.kwnnwwnnwk.','.kwwwkkwwwk.','..kwwwwwwk..','...kwkwkwk..','...kkkkkk...','............','............'],
};
const ICO={};
function buildIcon(key,pal){const rows=ICONS[key],c=mkC(12,12),x=c.getContext('2d');rows.forEach((r,y)=>{for(let i=0;i<12;i++){const ch=r[i];if(!ch||ch==='.')continue;const col=(pal&&pal[ch])||IPAL[ch]||(ch==='a'?'#a0a0a0':ch==='A'?'#505050':ch==='h'?'#ffffff':null);if(col)px(x,col,i,y)}});return c}
function icon(key,main){const k=key+'|'+(main||'');if(!ICO[k]){const pal=main?{a:main,A:shadeHex(main,-0.4),h:shadeHex(main,0.55)}:null;ICO[k]=buildIcon(key,pal)}return ICO[k]}

