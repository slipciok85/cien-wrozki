// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// ================= Intrigue: you only want to steal and survive. Ashvale has other plans.
const STORY={
 // dawn reports: "Whispers in the Sumpways"
 beats:{
  1:'The Fence paid half of what the gold was worth, as always. Rent is paid, and the winter is long. Someone in the Sumpways is asking about a thief with no face.',
  2:'Three were hanged in Gallows Square at sunrise. One of them was a pickpocket you used to drink with. Keep your head down, keep your hands quick.',
  3:'The Lord-Regent doubled his garden watch. Odd, for a man who claims he has nothing worth stealing. The Order\'s priests now inspect his gates every night.',
  4:'The Regent\'s gardens are bled dry. The Fence says the Usurers\' Guild is paying for news of you. Not for your head, yet. For your name.',
  5:'A woman in a velvet mask watched you leave the Counting-House and did not raise the alarm. Nobody in Varrowgate does anything for free.',
  6:'The Velvet Knives, the usurers\' own thieves, are working your streets now. They leave a velvet ribbon wherever they rob. Professional courtesy is dead.',
  7:'Rumour: the Regent and the Guild-Mistress dined together behind locked doors. The Inquisitor was not invited. Bread doubled in price by morning.',
  8:'Gold is easy. Getting out of Varrowgate before the Feast is not: the Order has closed the gates. Whatever happens at the cathedral, you are inside it now.',
  9:'The curfew bells rang an hour early. The Inquisitor preaches that the sun is angry. The bakers say the flour is simply gone.',
  10:'In a reliquary you found fae writing scratched into the gold: the Heart is not a stolen sun. It is alive. And it is dying.',
  11:'Tomorrow is the Feast of Last Light. The Regent wants the Heart. The Guild wants it. The Order would kill for it. You just want to get paid. As usual, nobody asked you.'
 },
 // meetings you can eavesdrop on, per chapter: [guard line, envoy line] pairs and what you learn
 envoy:{
  1:{who:'a Regent\'s envoy',lines:[['The Lord-Regent sends his regards.','And his gold?'],['The Feast must not happen.','Then the Heart must change hands.'],['And this faceless thief?','Useful. For now.']],intel:'The Regent is paying the Usurers\' Guild to stop the Feast. They called you "useful". You did not like the sound of that.'},
  2:{who:'a masked usurer',lines:[['The Mistress wants the cathedral plans.','The Knives will fetch them.'],['And if the Order learns of it?','Then the Regent hangs, not us.'],['The faceless one keeps robbing us.','Let the Knives deal with it.']],intel:'The Guild plays the Regent and the Order against each other, and the Velvet Knives have orders to get rid of you.'},
  3:{who:'a hooded priest',lines:[['The Inquisitor is unwell.','The Heart burns him from within.'],['After the Feast it won\'t matter.','After the Feast nothing will.'],['Pray the thief stays away.','Pray the thief comes.']],intel:'The Heart is eating the Inquisitor alive, and someone inside the Order wants it stolen.'}
 },
 letters:{
  1:['A sealed letter: "To the Guild-Mistress. The Feast must be stopped, whatever the price. — A."','The Regent\'s seal. You would rather not have read it.'],
  2:['A ledger page: forty thousand crowns lent to the Order of Dawn, interest payable "in daylight".','Someone is buying the sun on credit.'],
  3:['A confession, never sent: "The Heart whispers in the old fae tongue. It asks to go home."','The ink is smudged with what looks like tears.']
 },
 rivals:['Nell Sixfingers','Corvin Velvet','Black Ysolde','Quill the Quiet'],
 taunts:['This is Knives territory now.','Too slow, Hollow Hand!','Over here, guards!','Thanks for the warm-up.','The Guild sends its regards.'],
 choices:{
  fae:{k:'Between nights',t:'The Lantern-Fae',p:'Among tonight\'s loot is one of the Regent\'s garden lanterns. Something inside knocks on the glass: a pixie no bigger than your thumb, mouthing words you cannot hear. The Fence would pay very well for a live one.',
   a:['Let her out','She will owe you. Fae always pay their debts.'],b:['Sell her to the Fence','+120g. A thief has to eat.']},
  knives:{k:'Between nights',t:'The Velvet Mask',p:'A woman in a velvet mask is waiting in your hideout. "The Guild wants the Heart. So, it seems, do you. Bring us the cathedral plans and the Knives stay off your streets, and on the Feast night we will make some noise for you. Or refuse, and we take your streets anyway."',
   a:['Make a deal','No more rivals. The Knives will help on the last night.'],b:['Sell her out to the Order','+150g from a grateful Inquisitor. The Knives will come for you.']}
 }
};
function chapterOf(w){return w<=4?1:w<=8?2:3}
function journal(t,p){G.journal=G.journal||[];G.journal.push({w:G.wave,t,p});(N.ev=N.ev||{}).intel=(N.ev.intel||[]).concat(t)}
const DOORS=()=>[{x:W/2,y:BW+22},{x:W/2,y:H-BW-22},{x:BW+22,y:H/2},{x:W-BW-22,y:H/2}];
// ---------- set up tonight's events
function storyNight(){
 G.flags=G.flags||{};N.ev={intel:[]};N.rival=null;N.envoy=null;N.letter=null;const w=G.wave,f=G.flags;
 if(w===12){if(f.knives==='ally'){let n=0;N.guards=N.guards.filter(g=>{if(n<3&&!g.boss&&(g.type==='guard'||g.type==='lamp')){n++;return false}return true});N.ev.knivesHelp=1}
  if(f.fae==='free')N.ev.faeHelp=1;return}
 if(f.fae==='free')N.ev.faeHelp=1;
 if(w<2)return;
 const ev=new Set();
 const rivalP=(f.knives==='ally'||G.f.noRival)?0:(f.knives==='enemy'&&w>=9)?1:0.35;
 if(R()<rivalP||(w===6&&!G.metRival&&f.knives!=='ally'))ev.add('rival');
 if(R()<0.3||w===3||w===7||w===10)ev.add('envoy');
 if(R()<0.35||w===2)ev.add('letter');
 const list=[...ev].slice(0,2);N.ev.list=list;
 if(list.includes('rival'))N.ev.rT=rnd(9,20);
 if(list.includes('envoy'))setupEnvoy();
 if(list.includes('letter')){for(let k=0;k<40;k++){const p=randomFreePoint(null);if(p&&D(p.x,p.y,N.hide.x+55,N.hide.y+55)>400){N.letter={x:p.x,y:p.y,ph:R()*6};break}}}
}
function setupEnvoy(){const gs=N.guards.filter(g=>!g.boss&&(g.type==='guard'||g.type==='captain'||g.type==='lamp'));if(!gs.length)return;const g=pick(gs);
 let pos=null;for(const a of [0,Math.PI,Math.PI/2,-Math.PI/2]){const x=g.x+Math.cos(a)*22,y=g.y+Math.sin(a)*22;if(!ptBlocked(x,y,8)){pos={x,y};break}}if(!pos)return;
 g.hold=true;g.path=null;g.wait=1;const ch=STORY.envoy[chapterOf(G.wave)];
 N.envoy={x:pos.x,y:pos.y,r:6,face:Math.atan2(g.y-pos.y,g.x-pos.x),anim:0,moving:false,g,ch,i:0,t:4,prog:0,done:false,gone:false,leaveT:0}}
function spawnRival(){const d=DOORS().sort((a,b)=>D(b.x,b.y,P.x,P.y)-D(a.x,a.y,P.x,P.y))[0];const tough=G.flags.knives==='enemy';
 N.rival={x:d.x,y:d.y,r:6,face:0,anim:0,moving:false,hp:tough?3:2,maxHp:tough?3:2,sack:0,state:'hunt',tgt:null,path:null,repath:0,work:0,tauntT:rnd(4,8),spotT:0,fleeT:0,koT:0,name:G.rivalName||(G.rivalName=pick(STORY.rivals))};
 G.metRival=true;banner(`A rival thief is on the prowl: ${N.rival.name}!`,'#f87858',3.2);say(N.rival,pick(['This is Knives territory now.','Evening, Hollow Hand.']),2.4);
 if(!(G.tipRival)){G.tipRival=1;N.tip={s:'A Velvet Knife is stealing YOUR loot. Knock them out from behind [E] to grab their whole sack, or let the guards catch them.',t:8}}}
// ---------- per frame
function storyUpdate(dt){
 if(!N.ev)return;const w=G.wave;
 if(N.ev.knivesHelp&&!N.ev.khDone&&N.time>3){N.ev.khDone=1;banner('The Velvet Knives set a fire in the north nave!','#f8b800',3.5)}
 if(N.ev.faeHelp&&!N.ev.fhDone&&N.time>2.5){N.ev.fhDone=1;banner('The lantern-fae shows you where the chests are.','#7ff5d2',3)}
 if(N.ev.rT>0){N.ev.rT-=dt;if(N.ev.rT<=0)spawnRival()}
 if(N.rival)updRival(dt);
 if(N.envoy)updEnvoy(dt);
 if(N.letter&&P&&D(P.x,P.y,N.letter.x,N.letter.y)<20){const L=STORY.letters[chapterOf(w)];journal(L[0]+' '+L[1]);give(15+w*4,N.letter.x,N.letter.y,'#c38bff');addMult(0.25,N.letter.x,N.letter.y);banner('A sealed letter! (see the Journal)','#c38bff',2.6);SFX.gem();parts(N.letter.x,N.letter.y,12,'#c38bff',60,0.6);N.letter=null}
}
function npcMove(r,spd,dt){r.moving=false;if(!r.path||!r.path.length)return true;const p=r.path[0],dx=p.x-r.x,dy=p.y-r.y,d=Math.hypot(dx,dy);if(d<5){r.path.shift();return !r.path.length}const s=Math.min(d,spd*dt);r.x+=dx/d*s;r.y+=dy/d*s;r.face=Math.atan2(dy,dx);r.anim+=s;r.moving=true;collide(r);return false}
function rivalPick(r){let best=null,bd=1e9;
 for(const l of N.loot){const d=D(l.x,l.y,r.x,r.y)*(l.k==='gem'||l.k==='purse'?0.5:1);if(d<bd){bd=d;best={k:'loot',o:l}}}
 for(const c of N.chests)if(!c.open){const d=D(c.x,c.y,r.x,r.y)*0.6;if(d<bd){bd=d;best={k:'chest',o:c}}}
 for(const g of N.guards)if(g.purse>0&&!g.boss&&g.state==='patrol'&&g.ko<=0&&g.sleep<=0&&!g.hold){const d=D(g.x,g.y,r.x,r.y)*0.7;if(d<bd){bd=d;best={k:'guard',o:g}}}
 return best}
function rivalDrop(r,mul){const amt=r.sack*mul+8+G.wave*2,n=Math.min(12,Math.max(3,Math.ceil(amt/6)));for(let i=0;i<n;i++){const b=R()*TAU,s=rnd(90,220);N.loot.push({k:'coin',raw:1,v:amt/n,x:r.x,y:r.y,vx:Math.cos(b)*s,vy:Math.sin(b)*s,t:0,r:4,ph:R()*4})}r.sack=0}
function updRival(dt){const r=N.rival,w=G.wave;
 if(r.state==='ko'){r.koT-=dt;if(r.koT<=0){parts(r.x,r.y-12,16,'#5a5a62',60,0.8);N.rival=null}return}
 if(r.state==='gone')return;
 r.tauntT-=dt;r.repath-=dt;if(r.fleeT>0)r.fleeT-=dt;
 // guards spot the rival
 for(const g of N.guards){if(g.ko>0||g.sleep>0||g.down||g.hold)continue;const d=D(g.x,g.y,r.x,r.y);
  if(d<g.range*0.7){const a=Math.atan2(r.y-g.y,r.x-g.x);if(Math.abs(angD(g.dir,a))<g.fov/2&&los(g.x,g.y,r.x,r.y,true)){r.spotT+=dt;
   if(r.spotT>0.35&&r.state!=='flee'){if(g.type!=='eye'){say(g,pick(['Stop, thief!','Velvet scum!','Halt in the name of the Dawn!']),2);g.state='sus';g.inv={x:r.x,y:r.y};g.susT=0.25;g.sus=Math.max(g.sus,0.6);g.path=null;setIcon(g,'?')}
    N.alarm=Math.min(100,N.alarm+6);checkAlarm();r.state='flee';r.fleeT=5;const p=randomFreePoint(r,500);r.path=p?findPath(r.x,r.y,p.x,p.y):null;say(r,pick(['Blast!','Not today!','Catch me if you can!']),1.4)}}}
  if(d<16&&g.type!=='eye'&&r.spotT>0.35){say(g,'Got one!',2);say(r,'Unhand me, you oaf!',2);rivalDrop(r,1);banner('The guards arrested the rival! The loot is on the floor.','#7ff5d2',3);txt(r.x,r.y-40,'Arrested','#7ff5d2');N.ev.rivalOut='arrested';N.rival=null;return}}
 if(r.state!=='flee')r.spotT=Math.max(0,r.spotT-dt*0.5);
 // heckle the player
 if(P&&mode==='play'&&r.tauntT<=0&&D(r.x,r.y,P.x,P.y)<170&&los(r.x,r.y,P.x,P.y,false)){r.tauntT=rnd(11,17);const t=pick(STORY.taunts);say(r,t,2);if(t==='Over here, guards!'||R()<0.35){makeNoise(P.x,P.y,170,'step');parts(P.x,P.y,6,'#bcbcbc',50,0.4)}}
 const tooLate=N.dur-N.time<15,full=r.sack>45+w*18;
 if((tooLate||full)&&r.state!=='escape'){r.state='escape';const d=DOORS().sort((a,b)=>D(a.x,a.y,r.x,r.y)-D(b.x,b.y,r.x,r.y))[0];r.path=findPath(r.x,r.y,d.x,d.y);r.door=d;say(r,pick(['That will do. Toodle-oo!','The Guild thanks you for your patience.']),2)}
 if(r.state==='escape'){npcMove(r,105,dt);if(D(r.x,r.y,r.door.x,r.door.y)<20){banner(`${r.name} escaped with ${Math.round(r.sack)}g.`,'#f87858',3);N.ev.rivalOut='escaped';N.ev.rivalGold=Math.round(r.sack);parts(r.x,r.y-12,14,'#5a5a62',60,0.8);N.rival=null}return}
 if(r.state==='flee'){npcMove(r,120,dt);if(r.fleeT<=0){r.state='hunt';r.tgt=null}return}
 // hunt
 if(r.tgt&&((r.tgt.k==='loot'&&!N.loot.includes(r.tgt.o))||(r.tgt.k==='chest'&&r.tgt.o.open)||(r.tgt.k==='guard'&&(r.tgt.o.purse<=0||r.tgt.o.state!=='patrol'))))r.tgt=null;
 if(!r.tgt||r.repath<=0){r.repath=1.6;const t=rivalPick(r);if(t){r.tgt=t;const o=t.o,tx=t.k==='guard'?o.x-Math.cos(o.dir)*18:o.x,ty=t.k==='guard'?o.y-Math.sin(o.dir)*18:o.y+(t.k==='chest'?14:0);r.path=findPath(r.x,r.y,tx,ty)}else if(!r.path||!r.path.length){const p=randomFreePoint(r,400);if(p)r.path=findPath(r.x,r.y,p.x,p.y)}}
 const t=r.tgt;if(!t){npcMove(r,80,dt);return}
 const o=t.o,d=D(r.x,r.y,o.x,o.y);
 if(t.k==='loot'){npcMove(r,85,dt);if(d<14){N.loot.splice(N.loot.indexOf(o),1);r.sack+=o.v||3;txt(o.x,o.y-12,'snatched!','#f87858');r.tgt=null;if(R()<0.25)say(r,pick(['Mine!','Finders keepers.']),1.2)}}
 else if(t.k==='chest'){if(d>26){npcMove(r,85,dt);r.work=0}else{r.moving=false;r.face=Math.atan2(o.y-r.y,o.x-r.x);r.work+=dt;if(R()<dt*2)parts(o.x,o.y-6,1,'#fcfcfc',30,0.3);if(r.work>3.5){o.open=true;o.openT=0;r.sack+=10+w*4;parts(o.x,o.y-8,12,'#ffd36b',70,0.6);txt(o.x,o.y-30,'Cleaned out by the rival!','#f87858');r.tgt=null;r.work=0;say(r,'Ooh, shiny.',1.4)}}}
 else if(t.k==='guard'){if(d>22){npcMove(r,85,dt);r.work=0}else{r.moving=false;r.work+=dt;if(r.work>1.2){r.sack+=o.purse;o.purse=0;o.sus=Math.min(0.9,o.sus+0.3);txt(o.x,o.y-40,'pickpocketed by the rival!','#f87858');say(r,'Light pockets!',1.4);r.tgt=null;r.work=0}}}
}
function hitRival(){const r=N.rival;if(!r||r.state==='ko'||r.state==='gone'||D(r.x,r.y,P.x,P.y)>32)return false;
 const behind=Math.abs(angD(r.face,Math.atan2(P.y-r.y,P.x-r.x)))>1.8,dmg=behind?2:1;r.hp-=dmg;r.flash=0.15;txt(r.x,r.y-24,'−'+dmg,'#f83800');parts(r.x,r.y-14,6,'#fcfcfc',60,0.3);
 if(r.hp<=0){r.state='ko';r.koT=4;rivalDrop(r,1.4);addMult(0.6,r.x,r.y);banner(`${r.name} knocked out! Grab their loot!`,'#7ff5d2',3);say(r,'The Knives… will remember this…',2.4);N.ev.rivalOut='ko';G.tot.rivals=(G.tot.rivals||0)+1}
 else{say(r,pick(['Ow! Cheap shot!','Hey! Rude!']),1.4);r.state='flee';r.fleeT=4;const p=randomFreePoint(r,500);r.path=p?findPath(r.x,r.y,p.x,p.y):null;if(R()<0.5){N.smokes.push({x:r.x,y:r.y,r:60,t:0,T:3,seed:R()*6});say(r,'*poof*',1)}}
 return true}
function updEnvoy(dt){const e=N.envoy,g=e.g,w=G.wave;
 if(e.gone){e.leaveT-=dt;if(e.leaveT<=0){parts(e.x,e.y-12,10,'#5a5a62',50,0.6);N.envoy=null;g.hold=false}return}
 if(g.state!=='patrol'||g.ko>0||g.sleep>0||g.down){e.gone=true;e.leaveT=1.2;say(e,'I was never here.',1.6);g.hold=false;return}
 e.t-=dt;if(e.t<=0&&!e.done){e.t=3.4;const pr=e.ch.lines[(e.i>>1)%e.ch.lines.length];say(e.i%2?e:g,pr[e.i%2],3);e.i++}
 if(P&&mode==='play'&&!e.done){const d=D(P.x,P.y,e.x,e.y);if(d<95&&P.vis<0.5){e.prog+=dt;if(!G.tipEnv){G.tipEnv=1;N.tip={s:'A secret meeting! Stay close and hidden to eavesdrop.',t:6}}}else e.prog=Math.max(0,e.prog-dt*0.5);
  if(e.prog>=6){e.done=true;journal(e.ch.intel,['envoy','usurer','priest'][chapterOf(w)-1]);give(25+w*6,P.x,P.y,'#c38bff');addMult(0.5,P.x,P.y);banner('You overheard a secret! (see the Journal)','#c38bff',3);SFX.lvl();e.gone=true;e.leaveT=4;g.hold=false}}
}
