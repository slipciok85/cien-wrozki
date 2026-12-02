// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= AUDIO: NES-style chiptune (2x pulse, triangle, noise)
const AU={ctx:null,master:null,mus:null,sfx:null,waves:{},noise:null,noise2:null,song:null,songName:'',nextT:0,step:0,timer:null,active:[],musicOn:true,sfxOn:true};
try{const s=JSON.parse(localStorage.getItem('cw2-audio')||'{}');if(s.m===false)AU.musicOn=false;if(s.s===false)AU.sfxOn=false}catch(e){}
function auSave(){try{localStorage.setItem('cw2-audio',JSON.stringify({m:AU.musicOn,s:AU.sfxOn}))}catch(e){}}
function auInit(){
 if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume().catch(()=>{});return}
 try{AU.ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 const c=AU.ctx;
 AU.master=c.createGain();AU.master.gain.value=0.55;
 // light filtering, like a console output stage
 const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=40;
 const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=9000;
 AU.master.connect(hp);hp.connect(lp);lp.connect(c.destination);
 AU.mus=c.createGain();AU.mus.gain.value=AU.musicOn?0.34:0;AU.mus.connect(AU.master);
 AU.sfx=c.createGain();AU.sfx.gain.value=AU.sfxOn?0.5:0;AU.sfx.connect(AU.master);
 for(const d of [0.125,0.25,0.5]){const n=48,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++){re[k]=(2/(k*Math.PI))*Math.sin(k*Math.PI*d)}AU.waves['p'+Math.round(d*100)]=c.createPeriodicWave(re,im)}
 // NES triangle (stepped, 16 levels)
 {const n=32,re=new Float32Array(n),im=new Float32Array(n);const N=256,smp=[];for(let i=0;i<N;i++){const ph=i/N;let v=ph<0.5?ph*4-1:3-ph*4;v=Math.round(v*7.5)/7.5;smp.push(v)}for(let k=1;k<n;k++){let a=0,b=0;for(let i=0;i<N;i++){a+=smp[i]*Math.cos(2*Math.PI*k*i/N);b+=smp[i]*Math.sin(2*Math.PI*k*i/N)}re[k]=a*2/N;im[k]=b*2/N}AU.waves.tri=c.createPeriodicWave(re,im)}
 const mk=(hold)=>{const len=c.sampleRate;const b=c.createBuffer(1,len,c.sampleRate);const d=b.getChannelData(0);let v=0;for(let i=0;i<len;i++){if(i%hold===0)v=Math.random()*2-1;d[i]=v}return b};
 AU.noise=mk(1);AU.noise2=mk(14);
 AU.timer=setInterval(auTick,25);
}
function auToggleMusic(){AU.musicOn=!AU.musicOn;if(AU.mus)AU.mus.gain.value=AU.musicOn?0.34:0;auSave()}
function auToggleSfx(){AU.sfxOn=!AU.sfxOn;if(AU.sfx)AU.sfx.gain.value=AU.sfxOn?0.5:0;auSave()}
const NOTE={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11};
function nf(s){const m=/^([A-G][#b]?)(\d)$/.exec(s);if(!m)return 0;const n=NOTE[m[1]]+(+m[2]+1)*12;return 440*Math.pow(2,(n-69)/12)}
// --- single note playback (shared by music and sound effects)
function tone(dest,wave,f,t,d,v,o){
 const c=AU.ctx;if(!c)return;o=o||{};
 const osc=c.createOscillator(),g=c.createGain();
 if(wave==='tri')osc.setPeriodicWave(AU.waves.tri);else osc.setPeriodicWave(AU.waves[wave]||AU.waves.p50);
 osc.frequency.setValueAtTime(f,t);
 if(o.slide)osc.frequency.exponentialRampToValueAtTime(Math.max(20,f*o.slide),t+d);
 if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=5.5;lg.gain.value=f*0.012;l.connect(lg);lg.connect(osc.frequency);l.start(t+0.12);l.stop(t+d+0.05);l.onended=()=>{try{l.disconnect();lg.disconnect()}catch(e){}}}
 if(wave==='tri'){g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+d-0.008);g.gain.linearRampToValueAtTime(0,t+d)}
 else{g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(v*(o.sus??0.62),t+Math.min(d*0.6,0.14));g.gain.setValueAtTime(v*(o.sus??0.62),t+Math.max(0.01,d-0.025));g.gain.linearRampToValueAtTime(0,t+d)}
 osc.connect(g);g.connect(dest);osc.start(t);osc.stop(t+d+0.02);osc.onended=()=>{try{osc.disconnect();g.disconnect()}catch(e){}};osc.__end=t+d+0.05;
 if(dest===AU.mus)AU.active.push(osc);
}
function noiseHit(dest,t,d,v,o){
 const c=AU.ctx;if(!c)return;o=o||{};
 const s=c.createBufferSource();s.buffer=o.metal?AU.noise2:AU.noise;s.playbackRate.setValueAtTime(o.rate||1,t);if(o.rateTo)s.playbackRate.exponentialRampToValueAtTime(o.rateTo,t+d);
 const f=c.createBiquadFilter();f.type=o.ft||'highpass';f.frequency.value=o.fq||1000;
 const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);
 s.connect(f);f.connect(g);g.connect(dest);s.start(t,Math.random()*0.5);s.stop(t+d+0.02);s.onended=()=>{try{s.disconnect();f.disconnect();g.disconnect()}catch(e){}};s.__end=t+d+0.05;
 if(dest===AU.mus)AU.active.push(s);
}
// --- sequencer
function barTok(s){return s.trim().split(/\s+/)}
function arpBar(ch,steps){const o=[];for(let i=0;i<(steps||16);i++)o.push(ch[i%ch.length]);return o.join(' ')}
function parseTrack(bars){const tk=bars.flatMap(barTok);const ev=[];for(let i=0;i<tk.length;i++){const t=tk[i];if(t==='.'||t==='-')continue;let l=1;while(i+l<tk.length&&tk[i+l]==='-')l++;ev.push({s:i,l,n:t})}return{ev,len:tk.length}}
const CH={Am:['A3','C4','E4','C4'],F:['F3','A3','C4','A3'],C:['C4','E4','G4','E4'],E:['E3','G#3','B3','G#3'],Dm:['D4','F4','A4','F4'],Bb:['Bb3','D4','F4','D4'],Gm:['G3','Bb3','D4','Bb3'],A:['A3','C#4','E4','C#4'],G:['G3','B3','D4','B3']};
const bassBar=(r,o)=>{const a=r+(o||2),b=r+((o||2)+1);return `${a} . . ${a} . . ${b} . ${a} . . ${a} . . ${b} .`};
const SONGS={
 title:{bpm:112,loop:true,tr:{
  p1:{w:'p25',v:.16,vib:1,bars:['A4 - - - C5 - B4 - A4 - - - E4 - - -','F4 - - - A4 - G4 - F4 - E4 - D4 - - -','E4 - - - G4 - F4 - E4 - D4 - C4 - D4 -','E4 - - - - - - - . . . . E4 - G#4 -','A4 - - - C5 - B4 - A4 - - - E5 - - -','F5 - - - E5 - D5 - C5 - B4 - A4 - - -','B4 - - - D5 - C5 - B4 - A4 - G#4 - B4 -','A4 - - - - - - - . . . . . . . .']},
  p2:{w:'p12',v:.07,bars:['Am','F','C','E','Am','F','E','Am'].map(c=>arpBar(CH[c]))},
  tri:{w:'tri',v:.26,bars:['A','F','C','E','A','F','E','A'].map(r=>bassBar(r))},
  noi:{bars:Array(7).fill('k . h . s . h . k . h k s . h h').concat(['k . h . s . h . s s s s k . . .'])}}},
 night:{bpm:88,loop:true,tr:{
  p1:{w:'p25',v:.12,vib:1,bars:['. . . . . . . . D4 - - - E4 - F4 -','E4 - - - - - - - . . . . . . . .','. . . . . . . . D4 - - - F4 - G4 -','A4 - - - - - - - G4 - F4 - E4 - - -','. . . . Bb4 - - - A4 - - - G4 - - -','F4 - - - - - - - E4 - D4 - - - - -','. . . . E4 - - - C#4 - - - E4 - G4 -','A4 - - - - - - - - - - - . . . .']},
  p2:{w:'p12',v:.05,bars:['Dm','Dm','Bb','Bb','Gm','Gm','A','A'].map(c=>{const n=CH[c];return `${n[0]} . ${n[1]} . ${n[2]} . ${n[1]} . ${n[0]} . ${n[1]} . ${n[2]} . ${n[1]} .`})},
  tri:{w:'tri',v:.24,bars:['D','D','Bb','Bb','G','G','A','A'].map(r=>{const lo=r==='Bb'||r==='A'||r==='G'?1:2;return `${r}${lo} . . . ${r}${lo+1} . . . ${r}${lo} . . . ${r}${lo+1} . ${r}${lo} .`})},
  noi:{bars:Array(8).fill('h . . . . . h . h . . . . . h .')}}},
 chase:{bpm:158,loop:true,tr:{
  p1:{w:'p25',v:.14,bars:['D5 . D5 . F5 . D5 . G5 - F5 . E5 . C5 .','D5 . D5 . F5 . A5 . G#5 - - - A5 - - -','D5 . D5 . F5 . D5 . G5 - F5 . E5 . F5 .','D5 - - - C#5 - - - D5 - . . A4 . . .']},
  p2:{w:'p50',v:.06,bars:['F4 . . F4 . . F4 . E4 . . E4 . . E4 .','D4 . . D4 . . D4 . C#4 . . C#4 . . E4 .','F4 . . F4 . . F4 . E4 . . E4 . . E4 .','F4 . . F4 . . F4 . E4 . . E4 . . C#4 .']},
  tri:{w:'tri',v:.27,bars:['D2 D3 D2 D3 D2 D3 D2 D3 C2 C3 C2 C3 C2 C3 C2 C3','Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 A1 A2 A1 A2 A1 A2 A1 A2','D2 D3 D2 D3 D2 D3 D2 D3 C2 C3 C2 C3 C2 C3 C2 C3','Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 A1 A2 A1 A2 C#2 C#3 E2 A2']},
  noi:{bars:['k . h . s . h . k k h . s . h h','k . h . s . h . k k h . s . h h','k . h . s . h . k k h . s . h h','k . h . s . h . k k s s s s s s']}}},
 shop:{bpm:126,loop:true,tr:{
  p1:{w:'p50',v:.11,bars:['F4 . A4 . C5 - A4 . Bb4 . G4 . E4 - C4 .','F4 . A4 . C5 - F5 . E5 - D5 . C5 - - .','D5 . C5 . Bb4 - A4 . G4 . A4 . Bb4 - G4 .','F4 - - - A4 - - - F4 - . . . . . .']},
  p2:{w:'p25',v:.05,bars:[['F3','A3','C4','A3'],['F3','A3','C4','A3'],['Bb3','D4','F4','D4'],['C4','E4','G4','E4']].map(c=>arpBar(c))},
  tri:{w:'tri',v:.24,bars:['F2 . C3 . F2 . C3 . F2 . C3 . A2 . C3 .','F2 . C3 . F2 . C3 . A2 . G2 . F2 . E2 .','Bb1 . F2 . Bb1 . F2 . G2 . D3 . G2 . D3 .','C2 . G2 . C2 . G2 . C2 . E2 . G2 . C3 .']},
  noi:{bars:Array(4).fill('k . h . s . h . k . h . s . h .')}}},
 start:{bpm:150,loop:false,tr:{p1:{w:'p25',v:.15,bars:['D4 - A4 - D5 - - - . . . . . . . .']},p2:{w:'p12',v:.07,bars:['A3 - D4 - F4 - - - . . . . . . . .']},tri:{w:'tri',v:.26,bars:['D2 - - - D3 - - - . . . . . . . .']},noi:{bars:['k . . . s . . . . . . . . . . .']}}},
 win:{bpm:132,loop:false,tr:{p1:{w:'p25',v:.16,bars:['C5 E5 G5 C6 - - G5 C6 - - - - - - - -','D5 F5 A5 D6 - - A5 D6 - - E6 - - - - -']},p2:{w:'p12',v:.07,bars:['E4 G4 C5 E5 - - C5 E5 - - - - - - - -','F4 A4 D5 F5 - - D5 F5 - - G5 - - - - -']},tri:{w:'tri',v:.26,bars:['C3 - - - - - - - C2 - - - - - - -','D3 - - - - - - - E2 - - - - - - -']},noi:{bars:['k . . . s . . . k . . . s s s s','k . . . s . . . k . . . s . . .']}}},
 over:{bpm:96,loop:false,tr:{p1:{w:'p25',v:.14,bars:['A4 - G4 - F4 - E4 - D4 - - - C#4 - D4 -','D4 - - - - - - - . . . . . . . .']},tri:{w:'tri',v:.24,bars:['D3 - - - Bb2 - - - G2 - - - A2 - - -','D2 - - - - - - - . . . . . . . .']}}},
};
for(const k in SONGS){const s=SONGS[k];s.parsed={};let len=0;for(const t in s.tr){s.parsed[t]=parseTrack(s.tr[t].bars);len=Math.max(len,s.parsed[t].len)}s.len=len}
function musPlay(name){
 if(!AU.ctx||AU.songName===name)return;
 for(const o of AU.active){try{o.stop()}catch(e){}}AU.active=[];
 AU.songName=name;AU.song=SONGS[name]||null;AU.step=0;AU.nextT=AU.ctx.currentTime+0.06;
}
function auTick(){
 const c=AU.ctx;if(!c||!AU.song)return;
 const s=AU.song,sd=60/s.bpm/4;
 AU.active=AU.active.filter(o=>o.__end===undefined||o.__end>c.currentTime);
 while(AU.nextT<c.currentTime+0.15){
  const st=AU.step%s.len;
  if(!s.loop&&AU.step>=s.len){AU.song=null;AU.songName='';break}
  for(const tn in s.parsed){const tr=s.tr[tn],p=s.parsed[tn];for(const e of p.ev){if(e.s!==st)continue;
   if(tn==='noi'){const t=AU.nextT;if(e.n==='k'){noiseHit(AU.mus,t,0.09,0.5,{ft:'lowpass',fq:900,rate:0.4,rateTo:0.15});tone(AU.mus,'tri',150,t,0.08,0.3,{slide:0.35})}else if(e.n==='s')noiseHit(AU.mus,t,0.12,0.32,{fq:1500});else if(e.n==='h')noiseHit(AU.mus,t,0.035,0.16,{fq:7000,metal:1})}
   else tone(AU.mus,tr.w,nf(e.n),AU.nextT,e.l*sd*0.96,tr.v,{vib:tr.vib&&e.l>3})}}
  tensionStep(st,AU.nextT,sd);
  AU.nextT+=sd;AU.step++;
 }
}
// --- sound effects (NES style)
const SFX={};
function sfxT(){return AU.ctx?AU.ctx.currentTime:0}
const S=(f)=>(...a)=>{if(!AU.ctx||!AU.sfxOn)return;const sv=AU.sfx;try{const pn=sfxPanNode();if(pn)AU.sfx=pn;f(sfxT(),...a)}catch(e){}finally{AU.sfx=sv}};
let lastCoin=0,lastStep=0;
Object.assign(SFX,{
 bark:S(t=>{noiseHit(AU.sfx,t,0.07,0.35,{fq:600});tone(AU.sfx,'p25',260,t,0.08,0.2,{slide:0.6});noiseHit(AU.sfx,t+0.16,0.07,0.3,{fq:600});tone(AU.sfx,'p25',240,t+0.16,0.08,0.18,{slide:0.6})}),
 coin:S(t=>{const n=performance.now();if(n-lastCoin<55)return;lastCoin=n;tone(AU.sfx,'p50',988,t,0.05,0.18);tone(AU.sfx,'p50',1319,t+0.05,0.12,0.18,{sus:0.8})}),
 gem:S(t=>{[1047,1319,1568,2093].forEach((f,i)=>tone(AU.sfx,'p25',f,t+i*0.04,0.07,0.16))}),
 pick:S(t=>{[784,988,1175,1568].forEach((f,i)=>tone(AU.sfx,'p12',f,t+i*0.05,0.09,0.18))}),
 sus:S(t=>{tone(AU.sfx,'p25',440,t,0.12,0.16,{slide:1.5})}),
 alert:S(t=>{noiseHit(AU.sfx,t,0.12,0.45,{fq:800});tone(AU.sfx,'p50',880,t,0.09,0.22);tone(AU.sfx,'p50',932,t+0.09,0.24,0.22);tone(AU.sfx,'p25',466,t+0.09,0.24,0.14)}),
 hurt:S(t=>{noiseHit(AU.sfx,t,0.25,0.5,{fq:400,rate:0.6});tone(AU.sfx,'p50',300,t,0.22,0.22,{slide:0.3})}),
 dash:S(t=>{noiseHit(AU.sfx,t,0.16,0.3,{fq:2000,rate:1.4,rateTo:0.4})}),
 blink:S(t=>{[1568,2093,2637].forEach((f,i)=>tone(AU.sfx,'p12',f,t+i*0.03,0.05,0.12))}),
 thud:S(t=>{noiseHit(AU.sfx,t,0.14,0.5,{ft:'lowpass',fq:700,rate:0.3});tone(AU.sfx,'tri',110,t,0.12,0.5,{slide:0.4})}),
 hiss:S(t=>{noiseHit(AU.sfx,t,0.45,0.3,{fq:4000,rate:1,rateTo:0.5})}),
 puff:S(t=>{noiseHit(AU.sfx,t,0.5,0.4,{ft:'lowpass',fq:1200,rate:0.5,rateTo:0.2})}),
 lvl:S(t=>{[523,659,784,1047,1319].forEach((f,i)=>tone(AU.sfx,'p25',f,t+i*0.06,0.1,0.16))}),
 bell:S(t=>{tone(AU.sfx,'tri',659,t,1.2,0.45);tone(AU.sfx,'p12',1318,t,0.8,0.08);tone(AU.sfx,'tri',659,t+0.6,1.2,0.35)}),
 click:S(t=>{tone(AU.sfx,'p12',1760,t,0.025,0.12)}),
 menu:S(t=>{tone(AU.sfx,'p25',1175,t,0.04,0.12);tone(AU.sfx,'p25',1568,t+0.04,0.05,0.12)}),
 buy:S(t=>{tone(AU.sfx,'p50',784,t,0.06,0.16);tone(AU.sfx,'p50',1175,t+0.06,0.06,0.16);tone(AU.sfx,'p50',1568,t+0.12,0.1,0.16)}),
 deny:S(t=>{tone(AU.sfx,'p50',196,t,0.18,0.18)}),
 bank:S(t=>{tone(AU.sfx,'p25',1568+Math.random()*200,t,0.03,0.1)}),
 cash:S((t,n)=>{for(let i=0;i<Math.min(8,n||4);i++)tone(AU.sfx,'p50',1047*Math.pow(1.122,i),t+i*0.045,0.06,0.15)}),
 stone:S(t=>{noiseHit(AU.sfx,t,0.06,0.35,{fq:2500,metal:1})}),
 step:S((t,loud)=>{const n=performance.now();if(n-lastStep<90)return;lastStep=n;noiseHit(AU.sfx,t,0.03,loud?0.12:0.05,{fq:loud?2500:5000,metal:1})}),
 chest:S(t=>{[523,659,784,1047,1319,1568].forEach((f,i)=>tone(AU.sfx,'p25',f,t+i*0.05,0.08,0.15))}),
 lock:S(t=>{tone(AU.sfx,'p12',2637,t,0.02,0.08);noiseHit(AU.sfx,t,0.02,0.1,{fq:6000,metal:1})}),
 card:S(t=>{noiseHit(AU.sfx,t,0.06,0.2,{fq:3000});tone(AU.sfx,'p12',1319,t+0.03,0.05,0.1)}),
 mult:S((t,k)=>{tone(AU.sfx,'p25',523*Math.pow(1.06,Math.min(24,k||0)),t,0.08,0.16,{slide:1.25})}),
 curse:S(t=>{[392,370,349,330].forEach((f,i)=>tone(AU.sfx,'p50',f,t+i*0.12,0.14,0.16))}),
 zzz:S(t=>{tone(AU.sfx,'tri',220,t,0.3,0.3,{slide:0.6})}),
 swing:S(t=>{noiseHit(AU.sfx,t,0.08,0.25,{fq:3000,rate:1.5,rateTo:0.6})}),
 blip:S((t,k)=>{const base=[330,523,880,220][k||0];for(let i=0;i<3;i++)tone(AU.sfx,k===3?'p50':'p12',base*(1+Math.random()*0.3),t+i*0.06,0.04,0.07)}),
});
// ---------- more music: a second night theme, market day, the festival, night bosses and the blood moon
{const hat='h . . . . . h . h . . . . . h .',pad=c=>{const n=CH[c];return `${n[0]} . ${n[1]} . ${n[2]} . ${n[1]} . ${n[0]} . ${n[1]} . ${n[2]} . ${n[1]} .`},low=(r,o)=>`${r}${o} . . . ${r}${o+1} . . . ${r}${o} . . . ${r}${o+1} . ${r}${o} .`;
Object.assign(SONGS,{
 night2:{bpm:84,loop:true,tr:{
  p1:{w:'p25',v:.12,vib:1,bars:['A4 - - - . . . . C5 - - - B4 - - -','A4 - - - - - - - . . . . E4 - - -','F4 - - - . . . . A4 - - - G4 - - -','E4 - - - - - - - . . . . . . . .','D4 - - - . . . . F4 - - - E4 - - -','C4 - - - E4 - - - A4 - - - - - - -','B4 - - - . . . . G#4 - - - B4 - - -','A4 - - - - - - - - - - - . . . .']},
  p2:{w:'p12',v:.05,bars:['Am','Am','F','F','Dm','Am','E','Am'].map(pad)},
  tri:{w:'tri',v:.24,bars:[['A',1],['A',1],['F',1],['F',1],['D',2],['A',1],['E',1],['A',1]].map(([r,o])=>low(r,o))},
  noi:{bars:Array(8).fill(hat)}}},
 market:{bpm:120,loop:true,tr:{
  p1:{w:'p50',v:.11,bars:['E5 . G5 . E5 . C5 . D5 . F5 . D5 . B4 .','C5 . E5 . G5 - - . A5 . G5 . E5 - - .','F5 . A5 . F5 . D5 . E5 . G5 . E5 . C5 .','D5 . B4 . G4 . B4 . C5 - - - . . . .']},
  p2:{w:'p25',v:.05,bars:[['C4','E4','G4','E4'],['C4','E4','G4','E4'],['F3','A3','C4','A3'],['G3','B3','D4','B3']].map(c=>arpBar(c))},
  tri:{w:'tri',v:.24,bars:['C2 . G2 . C2 . G2 . G1 . D2 . G1 . D2 .','C2 . G2 . C2 . G2 . A1 . E2 . A1 . E2 .','F1 . C2 . F1 . C2 . C2 . G2 . C2 . G2 .','G1 . D2 . G1 . D2 . C2 . G2 . C2 . . .']},
  noi:{bars:Array(4).fill('k . h . s . h h k . h . s . h .')}}},
 festival:{bpm:138,loop:true,tr:{
  p1:{w:'p25',v:.12,bars:['D5 . F5 . A5 . F5 . G5 . E5 . C5 . E5 .','D5 . F5 . A5 - D6 . C6 . A5 . G5 . A5 .','Bb5 . A5 . G5 . F5 . E5 . F5 . G5 . E5 .','D5 - A4 - D5 - - - . . D5 . D5 . . .']},
  p2:{w:'p12',v:.05,bars:['Dm','Dm','Bb','A'].map(c=>arpBar(CH[c]))},
  tri:{w:'tri',v:.25,bars:['D2 . A2 . D2 . A2 . C2 . G2 . C2 . G2 .','D2 . A2 . D2 . A2 . F2 . C3 . F2 . C3 .','Bb1 . F2 . Bb1 . F2 . C2 . G2 . C2 . G2 .','D2 . A2 . D2 . A2 . D2 . . . D2 . . .']},
  noi:{bars:Array(4).fill('k . s . k k s . k . s . k k s s')}}},
 boss:{bpm:104,loop:true,tr:{
  p1:{w:'p25',v:.13,bars:['D4 . . D4 . . F4 . E4 . . E4 . . C#4 .','D4 . . D4 . . A4 . G#4 - - - A4 - - -','D4 . . D4 . . F4 . G4 . . G4 . . Bb4 .','A4 - - - G4 - - - F4 - E4 - C#4 - - -']},
  p2:{w:'p12',v:.05,bars:['Dm','Bb','Gm','A'].map(pad)},
  tri:{w:'tri',v:.27,bars:['D2 . D2 . D2 . D2 . C2 . C2 . C2 . C2 .','Bb1 . Bb1 . Bb1 . Bb1 . A1 . A1 . A1 . A1 .','D2 . D2 . D2 . D2 . G1 . G1 . G1 . G1 .','A1 . A1 . A1 . A1 . A1 . A1 . C#2 . E2 .']},
  noi:{bars:Array(4).fill('k . . h s . . h k . k h s . . h')}}},
 blood:{bpm:76,loop:true,tr:{
  p1:{w:'p50',v:.11,vib:1,bars:['. . . . . . . . D4 - - - Eb4 - - -','D4 - - - - - - - . . . . . . . .','. . . . . . . . F4 - - - Eb4 - D4 -','C#4 - - - - - - - - - - - . . . .']},
  p2:{w:'p12',v:.05,bars:Array(4).fill('D3 . . . Ab3 . . . D3 . . . Ab3 . . .')},
  tri:{w:'tri',v:.27,bars:['D1 - - - - - - - D1 - - - . . . .','D1 - - - - - - - Eb1 - - - . . . .','D1 - - - - - - - D1 - - - . . . .','C#1 - - - - - - - A1 - - - . . . .']},
  noi:{bars:Array(4).fill('k . . . . . . . k . . k . . . .')}}}})}
function nightSong(){return !N?'night':N.day?'market':N.event==='festival'?'festival':N.blood?'blood':N.guards.some(g=>g.boss2&&g.ko<=0)?'boss':(G.wave%2===0?'night2':'night')}
// ---------- sounds of their own for the newer things
SFX.vault=S(t=>{noiseHit(AU.sfx,t,0.12,0.4,{ft:'lowpass',fq:500,rate:0.5});tone(AU.sfx,'tri',90,t,0.25,0.4,{slide:0.6});[659,784,988,1319].forEach((f,i)=>tone(AU.sfx,'p25',f,t+0.18+i*0.07,0.12,0.16))});
SFX.stairs=S(t=>{for(let i=0;i<4;i++){tone(AU.sfx,'tri',200-i*22,t+i*0.09,0.05,0.22);noiseHit(AU.sfx,t+i*0.09,0.03,0.08,{ft:'lowpass',fq:900})}});
SFX.caw=S(t=>{for(let i=0;i<2;i++){tone(AU.sfx,'p12',620,t+i*0.16,0.11,0.16,{slide:0.7});noiseHit(AU.sfx,t+i*0.16,0.09,0.1,{fq:2400})}});
SFX.meow=S(t=>{tone(AU.sfx,'p25',520,t,0.12,0.14,{slide:1.5});tone(AU.sfx,'p25',780,t+0.12,0.2,0.14,{slide:0.6})});
SFX.sting=S(t=>{[147,139,110].forEach((f,i)=>{tone(AU.sfx,'p50',f,t+i*0.22,0.3,0.2);tone(AU.sfx,'tri',f/2,t+i*0.22,0.3,0.3)});noiseHit(AU.sfx,t+0.66,0.4,0.2,{ft:'lowpass',fq:700,rate:0.4})});
SFX.twang=S(t=>{tone(AU.sfx,'tri',300,t,0.09,0.3,{slide:0.5});noiseHit(AU.sfx,t,0.05,0.14,{fq:5000});tone(AU.sfx,'p12',1400,t+0.02,0.04,0.06,{slide:0.7})});
SFX.fanfare=S(t=>{[392,523,659,784].forEach((f,i)=>tone(AU.sfx,'p25',f,t+i*0.09,0.14,0.16))});
