// ================= Languages: English and Polish (switchable at any time)
let LANG=(()=>{try{const v=localStorage.getItem('hf-lang');if(v)return v}catch(e){}return /^pl/i.test(navigator.language||'')?'pl':'en'})();
const TRREC=new Set();let TRON=false;
const PLS={};const PLR=[];
function tr(s){if(s==null)return s;s=String(s);if(LANG!=='pl'){if(TRON)TRREC.add(s);return s}const t=PLS[s];if(t!==undefined)return t;for(const [r,f] of PLR){if(r.test(s))return s.replace(r,f)}if(TRON&&/[A-Za-z]{3}/.test(s))TRREC.add(s);return s}
function trDom(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const list=[];while((n=w.nextNode()))list.push(n);
 for(const n of list){const v=n.nodeValue,t=v.trim();if(!t)continue;const r=tr(t);if(r!==t)n.nodeValue=v.replace(t,r)}
 root.querySelectorAll('[title]').forEach(e=>{e.title=tr(e.title)})}
// data that has its own Polish version (names, descriptions with numbers, story)
const DATA_EN={};let DATA_PL=null;
function snapData(){if(DATA_EN.done)return;DATA_EN.done=1;
 DATA_EN.GD={};for(const k in GD)DATA_EN.GD[k]={n:GD[k].n,d:GD[k].d};
 DATA_EN.IT={};for(const i of ITEMS)DATA_EN.IT[i.id]={n:i.n,sp:i.sp};
 DATA_EN.TL={};for(const t of TAL)DATA_EN.TL[t.id]={n:t.n,d:t.d};
 DATA_EN.CN={};for(const c of CONST)DATA_EN.CN[c.id]={n:c.n,what:c.what,d:c.d};
 DATA_EN.CU={};for(const c of CURSES)DATA_EN.CU[c.id]={n:c.n,d:c.d};
 DATA_EN.CH=CHARS.map(c=>({t:c.t,d:c.d}));DATA_EN.TH=THEMES.map(t=>t.n);DATA_EN.GT={};for(const k in GT)DATA_EN.GT[k]=GT[k].n;
 DATA_EN.SN=Object.assign({},SN);DATA_EN.SD=Object.assign({},SD);DATA_EN.CLS=Object.assign({},CLS);DATA_EN.RARN=RARN.slice();
 DATA_EN.OBJ=OBJ.map(o=>o.t);DATA_EN.LORE=JSON.parse(JSON.stringify(LORE));DATA_EN.STORY=JSON.parse(JSON.stringify(STORY))}
function applyData(D){
 for(const k in D.GD)Object.assign(GD[k],D.GD[k]);for(const i of ITEMS)if(D.IT[i.id])Object.assign(i,D.IT[i.id]);for(const t of TAL)if(D.TL[t.id])Object.assign(t,D.TL[t.id]);
 for(const c of CONST)if(D.CN[c.id])Object.assign(c,D.CN[c.id]);for(const c of CURSES)if(D.CU[c.id])Object.assign(c,D.CU[c.id]);
 CHARS.forEach((c,i)=>D.CH[i]&&Object.assign(c,D.CH[i]));THEMES.forEach((t,i)=>{if(D.TH[i])t.n=D.TH[i]});for(const k in D.GT)GT[k].n=D.GT[k];
 Object.assign(SN,D.SN);Object.assign(SD,D.SD);Object.assign(CLS,D.CLS);D.RARN.forEach((v,i)=>RARN[i]=v);OBJ.forEach((o,i)=>{if(D.OBJ[i])o.t=D.OBJ[i]});
 const deep=(dst,src)=>{for(const k in src){if(src[k]&&typeof src[k]==='object'&&!Array.isArray(src[k])){dst[k]=dst[k]||{};deep(dst[k],src[k])}else dst[k]=JSON.parse(JSON.stringify(src[k]))}};
 deep(LORE,D.LORE);deep(STORY,D.STORY)}
function setLang(l){snapData();LANG=l;try{localStorage.setItem('hf-lang',l)}catch(e){}applyData(l==='pl'&&DATA_PL?DATA_PL:DATA_EN);document.documentElement.lang=l}
