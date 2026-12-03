// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Voices in the manner of old console RPGs: nobody speaks words, every letter of a line is a short
// chip tone. Each kind of character has a pitch, a waveform and a pace; vowels sing, consonants tick, commas pause,
// a question rises at the end and SHOUTING is louder and sharper.
const VOX={hero:{f:330,w:'p25',sp:19},guard:{f:150,w:'p25',sp:15},captain:{f:118,w:'p25',sp:13},lamp:{f:185,w:'tri',sp:14},boss:{f:92,w:'tri',sp:10},hunter:{f:108,w:'p12',sp:13},seer:{f:310,w:'p12',sp:12},
 orc:{f:82,w:'p50',sp:11},gob:{f:440,w:'p12',sp:22},pirate:{f:138,w:'p50',sp:14},bandit:{f:128,w:'p50',sp:15},thug:{f:120,w:'p50',sp:14},cultist:{f:205,w:'tri',sp:11},necro:{f:88,w:'tri',sp:9},assassin:{f:262,w:'p12',sp:17},
 beggar:{f:236,w:'tri',sp:13},courier:{f:290,w:'p25',sp:20},rival:{f:285,w:'p25',sp:18},kid:{f:470,w:'p25',sp:20},cit:{f:240,w:'p25',sp:16},mask:{f:196,w:'p12',sp:15},fence:{f:172,w:'p25',sp:16},narr:{f:220,w:'tri',sp:17}};
const VOWEL={a:0,ą:-1,e:4,ę:3,i:7,o:-3,ó:-4,u:-5,y:2};
function voxOf(e){if(!e)return null;if(e===P)return Object.assign({},VOX.hero,{f:VOX.hero.f*[1,0.84,1.12,0.92,0.78,1.26,0.88,1.05][(G&&G.ci)||0]});
 if(N&&e===N.rival)return VOX.rival;if(e.type==='dog'||e.type==='eye')return null;if(e.orc)return VOX.orc;if(e.gob)return VOX.gob;
 if(e.k&&VOX[e.k])return VOX[e.k];if(e.type&&VOX[e.type])return Object.assign({},VOX[e.type],{f:VOX[e.type].f*(0.92+((e.ph||0)%1)*0.18)});
 if(e.sk!==undefined)return Object.assign({},VOX.cit,{f:VOX.cit.f*(0.8+((e.sk*37)%10)/20)});if(e.k)return null;return VOX.cit}
function voxPlan(v,str,vol){const out=[],s2=String(str),up=s2.replace(/[^A-ZĄĆĘŁŃÓŚŹŻ]/g,'').length,lo=s2.replace(/[^a-ząćęłńóśźż]/g,'').length,shout=up>3&&up>lo,ask=/\?\s*$/.test(s2),ex=/!\s*$/.test(s2);let t=0,n=0;const step=1/v.sp,L=s2.toLowerCase();
 let last=-1;for(let i=L.length-1;i>=0;i--)if(VOWEL[L[i]]!==undefined){last=i;break}
 for(let i=0;i<L.length&&n<34;i++){const ch=L[i];if(ch===' '){t+=step*0.6;continue}if(ch===','||ch==='…'||ch==='.'||ch===';'||ch==='—'){t+=step*2.2;continue}if(!/[a-ząćęłńóśźż0-9]/.test(ch))continue;
  const vw=VOWEL[ch],semi=vw!==undefined?vw:((ch.charCodeAt(0)*7)%5)-6;let f=v.f*Math.pow(2,semi/12)*(shout?1.1:1),g=(vw!==undefined?1:0.45)*vol*(shout||ex?1.3:1),sl=0;
  if(ask&&i>=last&&last>=0){f*=1.2;sl=1.35}out.push({t,f,d:vw!==undefined?step*0.95:step*0.5,g,sl,w:v.w});t+=step;n++}
 return out}
SFX.voice=S((t,v,str,vol)=>{for(const q of voxPlan(v,str,vol))tone(AU.sfx,q.w,q.f,t+q.t,Math.max(0.025,q.d),0.085*q.g,q.sl?{slide:q.sl}:null)});
const voxVol=()=>PREF.voice===0?0:PREF.voice===1?0.5:1;
{const _sy=say;say=function(e,str,T){const v=voxVol()&&mode==='play'?voxOf(e):null;if(!v)return _sy(e,str,T);const n0=N.bubbles.length,l0=N.bubbles[n0-1],b=SFX.blip;SFX.blip=()=>{};try{_sy(e,str,T)}finally{SFX.blip=b}
  const nb=N.bubbles[N.bubbles.length-1];if(!nb||nb===l0||nb.e!==e)return;const d=P?D(e.x,e.y,P.x,P.y):0;if(d>520)return;if((N.voxT||0)>N.time&&e!==P&&d>160)return;N.voxT=N.time+0.5;SFX.voice(v,tr(nb.s),Math.pow(1-d/560,1.5)*voxVol())};
 // the speaker's portrait is drawn twice as large and lives: it blinks, and its mouth moves while the line is typed
 let PL=null;const portLive=()=>{if(PL){clearInterval(PL);PL=null}const img=ov.querySelector('.speaker img.portrait');if(!img)return;const cv=document.createElement('canvas');cv.width=80;cv.height=80;cv.className=img.className;cv.style.cssText='width:160px;height:160px;image-rendering:pixelated;flex:0 0 160px';const x=cv.getContext('2d'),base=new Image();let mouthOk=false,n=0;
  base.onload=()=>{x.drawImage(base,0,0);const d=x.getImageData(40,50,1,1).data;mouthOk=d[0]>100&&d[0]<180&&d[1]<110;img.replaceWith(cv)};base.src=img.src;
  PL=setInterval(()=>{if(!cv.isConnected&&n>5){clearInterval(PL);PL=null;return}n++;if(!base.complete)return;x.drawImage(base,0,0);const ph=n%52;if(ph<2){x.drawImage(base,27,31,28,2,27,33,28,7)}
   if(TW&&mouthOk&&(n%4<2)){x.fillStyle='#2c0c10';x.fillRect(36,49,8,4);x.fillStyle='#f6f6fc';x.fillRect(37,49,6,1);x.fillStyle='#b83024';x.fillRect(38,51,4,1)}
   else if(TW&&!mouthOk&&(n%4<2)){x.drawImage(base,20,20,40,40,20,21,40,40)}},70)};
 // dialogs and letters are typed out letter by letter in the speaker's voice; any key or click shows the rest
 let TW=null;const twStop=()=>{if(TW){clearInterval(TW.iv);TW.p.textContent=TW.full;removeEventListener('keydown',TW.k,true);removeEventListener('pointerdown',TW.k,true);TW=null}};
 const _dl=dlg;dlg=function(port,k,t,x,opts,id){twStop();_dl(port,k,t,x,opts,id);portLive();const p=ov.querySelector('.speaker p');if(!p||!voxVol()||typeof SKIPLORE!=='undefined'&&SKIPLORE)return;const full=p.textContent,v=VOX[port]||Object.assign({},VOX.cit,{f:150+(hashStr(String(port))%140)});let i=0;p.style.minHeight=p.offsetHeight+'px';p.textContent='';
  const kf=ev=>{if(TW&&ev&&ev.type==='keydown'){ev.preventDefault();ev.stopImmediatePropagation()}twStop()};TW={p,full,k:kf,iv:setInterval(()=>{if(!TW||!p.isConnected){twStop();return}const n=Math.min(full.length,i+2),seg=full.slice(i,n);i=n;p.textContent=full.slice(0,i);if(AU.ctx&&AU.sfxOn&&/[a-ząćęłńóśźż]/i.test(seg)){const q=voxPlan(Object.assign({},v,{sp:40}),seg[0],voxVol())[0];if(q)tone(AU.sfx,q.w,q.f,AU.ctx.currentTime,0.04,0.06*q.g)}if(i>=full.length)twStop()},34)};setTimeout(()=>{if(TW){addEventListener('keydown',kf,true);addEventListener('pointerdown',kf,true)}},120)};
 const _ea=extrasAct;extrasAct=function(a,b){if(a==='pvoice'){PREF.voice=((PREF.voice==null?2:PREF.voice)+2)%3;LS.set('hf-pref',PREF);showSettings();if(voxVol()&&AU.ctx)SFX.voice(VOX.hero,L2('Like this?','O tak?'),voxVol());return true}return _ea(a,b)}}
