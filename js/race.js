// Race engine: road geometry in metres, projected from a chase camera.
const Race={on:false,keys:{},btn:{}};
const ROUTE=[[180,0,0],[120,.004,-3],[90,0,-2],[110,-.011,-4],[80,0,3],[130,.009,5],[60,0,0],[90,.017,-5],[70,0,-3],[110,-.016,-6],[50,0,0],[90,.013,-3],[210,0,4],[120,-.007,6],[80,-.02,-3],[60,0,-4],[85,.022,-5],[90,0,-2],[130,-.012,-7],[100,.012,-6],[60,0,0],[160,.005,2],[85,-.024,-3],[120,0,-3],[95,.015,-2],[300,0,0]];
const ROADLEN=ROUTE.reduce((a,r)=>a+r[0],0)-60;
function buildTrack(mode,h){
 const S=[];if(mode==='drag'){for(let i=0;i<190;i++)S.push({k:0,y:0,o:[]})}
 else{let y=0;for(const[l,k,d]of ROUTE){const n=l/5;for(let i=0;i<n;i++){const t=(i+.5)/n,e=Math.min(1,t*4,(1-t)*4);S.push({k:k*e,y:y+d*(t*t*(3-2*t)),o:[]})}y+=d}for(let i=0;i<90;i++)S.push({k:0,y,o:[]})}
 const A=sprites(h),put=(i,k,x)=>S[i]&&S[i].o.push([A[k],x]);
 if(mode==='drag'){for(let i=0;i<190;i++){if(i%6===3){put(i,'pole',-13);}if(i%3===0){put(i,'pine',-26-(i*37)%30);put(i,'pine',24+(i*53)%34)}if(i>1&&i<26&&i%2){put(i,'crowd',10.4);put(i,'crowd',-10.4)}if(i%9===5)put(i,'cone',8),put(i,'cone',-8)}put(9,'boardA',17);put(31,'boardB',-19);put(82,'gantry',0)}
 else for(let i=0;i<S.length;i++){const s=S[i];if(i%9===2)put(i,'pole',-7.4);if(i%2)put(i,'pine',-(11+(i*37)%23));if(i%3)put(i,'pine',11+(i*53)%25);if(i%17===4)put(i,'rock',8.2+(i%3));if(i%23===9)put(i,'rock',-9);if(Math.abs(s.k)>.0085&&i%3===0)put(i,s.k>0?'arrR':'arrL',s.k>0?-6.3:6.3)
  if(i===60)put(i,'boardA',11);if(i===190)put(i,'boardB',-12);if(i===330)put(i,'boardC',12);if(i===262)put(i,'tower',-24);if(i===Math.round(ROADLEN/5))put(i,'gantry',0);if(i===2)put(i,'crowd',7),put(i,'crowd',-7)}
 return S}
function sprites(h){const night=skyAt(h)[2],mk=(w,hh,W,H,f)=>{const c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d');f(g);if(night){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(16,20,56,.34)';g.fillRect(0,0,w,hh)}return{c,w:W,h:H}};
 const board=(t1,t2,bg,fg)=>mk(320,220,7.5,5.2,g=>{g.fillStyle='#4a372b';g.fillRect(60,130,12,90);g.fillRect(248,130,12,90);g.fillStyle='#f3ead2';g.fillRect(0,0,320,140);g.fillStyle=bg;g.fillRect(8,8,304,124);g.fillStyle=fg;g.textAlign='center';g.font='56px Yellowtail, cursive';g.fillText(t1,160,70);g.font='600 30px "Barlow Condensed", sans-serif';g.fillText(t2,160,112)});
 const arr=d=>mk(80,150,1.1,2.1,g=>{g.fillStyle='#6b6f70';g.fillRect(36,60,8,90);g.fillStyle='#f1b721';g.fillRect(4,4,72,72);g.strokeStyle='#1d1a16';g.lineWidth=12;g.beginPath();g.moveTo(d>0?26:54,16);g.lineTo(d>0?54:26,40);g.lineTo(d>0?26:54,64);g.stroke()});
 return{pine:mk(160,260,5,8.4,g=>pine(g,80,258,250,'#2f6350')),rock:mk(120,80,2.4,1.6,g=>{g.fillStyle='#8a7a6c';g.beginPath();g.moveTo(4,80);g.quadraticCurveTo(12,26,50,14);g.quadraticCurveTo(100,10,116,80);g.fill();g.fillStyle='#a99a88';g.beginPath();g.moveTo(22,50);g.quadraticCurveTo(30,24,56,20);g.lineTo(66,40);g.fill()}),
 pole:mk(80,320,2.2,8.8,g=>{g.fillStyle='#4a352b';g.fillRect(36,0,8,320);g.fillRect(4,24,72,7);g.fillStyle='#bcd6d2';for(const x of[8,24,54,70])g.fillRect(x-2,14,5,10)}),
 crowd:mk(260,130,4.4,2.2,g=>{const P=['#c3202c','#f3e6bd','#1ba3a0','#eeb01e','#6a2a62','#eef0ec'];for(let i=0;i<8;i++){const x=20+i*31,y=30+(i*17)%18;g.fillStyle=['#efc09a','#8a5a3a','#e3a67c'][i%3];g.beginPath();g.arc(x,y,10,0,7);g.fill();g.fillStyle=['#3b2a20','#b5652b','#1c1613','#e0b04a'][i%4];g.beginPath();g.arc(x,y-3,10,Math.PI,0);g.fill();g.fillStyle=P[i%6];rr(g,x-13,y+10,26,38,7);g.fill();if(i%3===0){g.strokeStyle=P[i%6];g.lineWidth=6;g.beginPath();g.moveTo(x+10,y+16);g.lineTo(x+18,y-14);g.stroke()}g.fillStyle='#2f4a72';g.fillRect(x-10,y+46,20,130-y-46)}}),
 cone:mk(40,50,.5,.65,g=>{g.fillStyle='#e5641f';g.beginPath();g.moveTo(16,0);g.lineTo(24,0);g.lineTo(38,50);g.lineTo(2,50);g.fill();g.fillStyle='#fff';g.fillRect(11,20,18,8)}),
 gantry:mk(900,340,17.5,6.6,g=>{g.fillStyle='#d9d4c4';g.fillRect(6,0,14,340);g.fillRect(880,0,14,340);g.fillStyle='#f4efe0';g.fillRect(0,0,900,84);for(let i=0;i<30;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#1d1a1c':'#f4efe0';g.fillRect(i*30,66+j*12,30,12)}g.fillStyle='#c3202c';g.font='700 48px "Barlow Condensed", sans-serif';g.textAlign='center';g.fillText('FINISH',450,52)}),
 tower:mk(220,420,9,17,g=>{g.strokeStyle='#6f7f80';g.lineWidth=9;g.beginPath();g.moveTo(50,150);g.lineTo(26,420);g.moveTo(170,150);g.lineTo(194,420);g.moveTo(40,280);g.lineTo(180,280);g.moveTo(50,150);g.lineTo(190,400);g.stroke();g.fillStyle='#8fc0bb';g.beginPath();g.moveTo(20,60);g.lineTo(110,6);g.lineTo(200,60);g.lineTo(200,140);g.quadraticCurveTo(110,186,20,140);g.fill();g.fillStyle='#c3202c';g.textAlign='center';g.font='40px Yellowtail, cursive';g.fillText('Juniper',110,92);g.fillText('Falls',110,126)}),
 boardA:board('Starlite Griddle','OPEN TILL ONE','#c3202c','#fff3d2'),boardB:board('Pronghorn Gas','KICKS LIKE IT SHOULD','#148a86','#fff3d2'),boardC:board('Slow down, hon','YOUR MOTHER WORRIES','#eeb01e','#23252b'),arrR:arr(1),arrL:arr(-1)}}

Race.start=function(o){ // {mode, car, rival:{car,sk,name}, hour, auto, onEnd}
 const mode=o.mode,R=this,h=o.hour,T=buildTrack(mode,h);
 const st=this.st={o,mode,T,len:mode==='drag'?402.3:ROADLEN,t:-3.4,half:mode==='drag'?7.2:4.3,me:mkRun(specOf(o.car)),him:o.rival?mkRun(specOf(o.rival.car)):null,traf:[],cop:null,msg:'',msgT:0,foul:0,dmg:0,squeal:0,done:0,spin:0,shake:0,busy:0,trap:0,parts:[]};
 st.me.x=mode==='drag'?3.2:1.9;if(st.him){st.him.x=mode==='drag'?-3.2:-1.9;st.him.rt=.12+(1-o.rival.sk)*.9+Math.random()*.16}
 if(mode==='road'){const cs=['#7d8f69','#b98b4e','#5e7f9a','#a7a295','#944a42'];for(let i=0;i<7;i++)st.traf.push({z:620+i*560+Math.random()*220,x:-2,v:-19,c:cs[i%5]});for(let i=0;i<3;i++)st.traf.push({z:560+i*620+Math.random()*200,x:2,v:16,c:cs[(i+2)%5]});if(st.him&&Math.random()<.3)st.cop={z:820+Math.random()*700,x:5.6,v:0,s:0,near:0}}
 this.keys={};this.btn={};this.on=true;this.paused=false;document.body.classList.add('racing');Snd.init();this.e1=Snd.engine(st.me.s.cyl);this.e2=st.him&&Snd.engine(st.him.s.cyl);
 this.say(st.me.s.auto?'Hold gas to rev. Shift up on green to drop it in Drive.':'Hold gas to rev. Shift up on green to launch.',3.2);this.last=performance.now();this.acc=0;this.resize();
 const loop=n=>{if(!R.on)return;R.raf=requestAnimationFrame(loop);let d=Math.min(.05,(n-R.last)/1000);R.last=n;if(!R.paused){R.acc+=d;while(R.acc>=1/120){R.sim(1/120);R.acc-=1/120;if(!R.on)return}}R.draw()};this.raf=requestAnimationFrame(loop)};
Race.resize=function(){const c=document.getElementById('rc'),p=Math.min(2,devicePixelRatio||1);this.W=innerWidth;this.H=innerHeight;c.width=this.W*p;c.height=this.H*p;this.g=c.getContext('2d');this.g.setTransform(p,0,0,p,0,0);this.top=document.getElementById('pb').getBoundingClientRect().top;this.touch=matchMedia('(pointer:coarse)').matches||this.sawTouch;document.getElementById('race').classList.toggle('touch',!!this.touch)};
Race.say=function(m,t=1.6){this.st.msg=m;this.st.msgT=t};
Race.shift=function(d){const s=this.st,r=s?.me;if(!r||this.paused||s.over)return;if(d>0&&r.g===0){if(s.t<0){if(s.mode==='drag'){s.foul=1;this.say('Red light! You left early.',2)}else return this.say('Wait for green.',1)}else{r.rt=s.t;this.say(s.t<.25?'Great light!':s.t<.6?'Good launch':'Late off the line',1.2)}gear(r,1);r.launched=s.t;Snd.clunk();return}if(d<0&&r.g>1&&wheelRpm(r,r.g-1)>r.s.red*1.12)return this.say('Too fast for that gear',1);if(gear(r,d))Snd.clunk()};
Race.sim=function(dt){
 const s=this.st,r=s.me,h=s.him,K=k=>this.keys[k]||this.btn[k],seg=z=>s.T[clamp(Math.floor(z/5),0,s.T.length-1)],look=z=>seg(z).k;s.t+=dt;s.msgT-=dt;s.shake=Math.max(0,s.shake-dt*2);
 const fin=r.fin||s.wreck,th=fin?0:K('gas')?1:0,br=fin?.6:K('brake')?1:0,sf=(q)=>Math.abs(q.x)>s.half+.4?.55:1;
 if(r.g&&(r.s.auto||s.o.auto)&&!r.shT){if(r.g<r.s.gears.length&&r.rpm>r.s.red*(r.s.auto?.94:.9)&&!(r.spin>.1))gear(r,1);else if(r.g>1&&wheelRpm(r,r.g-1)<r.s.red*(th?.6:.35))gear(r,-1)}
 step(r,dt,th,br,fin?clamp(-r.x*.2-r.vx*.4,-1,1):(K('right')?1:0)-(K('left')?1:0),look(r.z),sf(r));
 if(s.mode==='drag'){r.vx+=(Math.random()-.5)*r.spin*dt*14;const l=s.half+.8;if(Math.abs(r.x)>l){r.x=Math.sign(r.x)*l;r.vx=0;r.v*=1-dt}}
 if(r.blown&&!s.blew){s.blew=1;this.say('Engine blown!',3);Snd.crash()}
 s.spin+=r.spin*dt;if((r.spin>.15||r.slide&&r.v>12||br&&r.v>18)&&s.parts.length<40&&Math.random()<.35)s.parts.push({x:r.x+(Math.random()-.5)*1.6,z:r.z-1,l:1});for(const p of s.parts)p.l-=dt*1.3;s.parts=s.parts.filter(p=>p.l>0);
 if(!r.t60&&r.z>=18.3)r.t60=s.t-r.launched;
 // rival
 if(h&&!h.out){if(s.t<h.rt)step(h,dt,s.t>-1.2?.6:.15,0,0,0);else{if(!h.g){gear(h,1);h.launched=s.t}
   let lane=s.mode==='drag'?-3.2:1.8;if(s.mode==='road'){if(h.z<60)lane=-1.9;const ah=(x,d)=>s.traf.some(c=>!c.hit&&Math.abs(c.x-x)<2&&c.z>h.z-6&&c.z-h.z<d*(c.v<0?2.2:1));if(r.z>h.z-5&&r.z-h.z<26&&r.x>0)lane=-1.6;if(ah(lane,60))lane=ah(-lane,50)?lane*2:-lane}
   drive(h,s.o.rival.sk,dt,look,look(h.z),lane,sf(h))}
  if(Math.abs(h.x)>s.half+5&&h.v>12){h.v*=.3;h.x=Math.sign(h.x)*s.half;h.vx=0}
  if(!h.fin&&h.z>=s.len){h.fin=s.t;h.et=s.t-h.launched;h.mph=h.v*2.237}
  if(h.blown&&!h.said){h.said=1;this.say(`${s.o.rival.name} blew an engine!`,2.5)}
  const dz=h.z-r.z,dx=h.x-r.x;if(s.mode==='road'&&Math.abs(dz)<4.4&&Math.abs(dx)<1.75){if(Math.abs(dx)>1.1||Math.abs(dz)<2.6){const p=(1.75-Math.abs(dx))*Math.sign(dx||1);h.vx+=p*3;r.vx-=p*3;h.x+=p*.1;r.x-=p*.1}else{const f=dz>0?h:r,b=dz>0?r:h,v=(f.v+b.v)/2;f.v=v+.8;b.v=v-1.2}if(!s.busy){s.busy=.6;s.dmg+=.012;Snd.hiss(.15,.5,900);s.shake=.5}}}
 s.busy=Math.max(0,s.busy-dt);
 const crash=(q,m)=>{if(q===r){const d=clamp(r.v/45,.1,1)*.3;s.dmg+=d;s.shake=1.4;Snd.crash();if(s.o.car.body+s.dmg>=.97){s.wreck=1;this.say('Wrecked!',3)}else this.say(m,1.6)}q.v*=.12;q.vx=0;if(q.g)q.g=1,q.cl=2200};
 for(const c of s.traf){c.z+=c.v*dt;if(c.hit){c.x+=c.hit*3*dt;c.v*=1-2*dt;continue}for(const q of h&&!h.out?[r,h]:[r])if(Math.abs(c.z-q.z)<4.5&&Math.abs(c.x-q.x)<1.75){c.hit=Math.sign(c.x-q.x)||1;crash(q,'Crash! Get it back in gear.')}}
 if(s.mode==='road'&&Math.abs(r.x)>s.half+5){if(r.v>13)crash(r,'Into the brush!');r.x=Math.sign(r.x)*(s.half+1);r.vx=0}
 const c=s.cop;if(c){if(!c.s&&r.z>c.z&&(!h||h.z>c.z)){const T=h&&!h.fin&&h.z<r.z?h:r;if(T.v>30){c.s=1;c.T=T;c.n=T===r?'you':s.o.rival.name;this.say(T===r?'Deputy behind you! Make the county line.':`The deputy is after ${s.o.rival.name}!`,2.6)}else c.s=9}
  if(c.s===1){let vt=43;for(let d=0;d<80;d+=10){const k=Math.abs(look(c.z+d));if(k>.0005)vt=Math.min(vt,Math.sqrt(7.2/k+9*d))}c.v+=clamp(vt-c.v,-9*dt,5.4*dt);c.z+=c.v*dt;c.x+=clamp(c.T.x-c.x,-2*dt,2*dt);const gap=c.T.z-c.z;if(gap<6.5){c.v=Math.min(c.v,c.T.v);c.near+=dt}else c.near=Math.max(0,c.near-dt);c.w=(c.w||0)+dt;if(c.w>.75){c.w=0;Snd.tone(620,.7,'sawtooth',.05*clamp(1-gap/200,.15,1),0,980)}
   if(c.near>1.4){c.s=9;if(c.T===r){s.busted=1;r.fin=1e9;this.say('Pulled over!',3)}else{h.out=1;h.v=0;this.say(`${s.o.rival.name} got pulled over!`,2.5)}}if(c.T.fin&&c.T.fin<1e8)c.s=9}}
 if(!r.fin&&r.z>=s.len){r.fin=s.t;r.et=s.t-(r.launched??0);r.mph=r.v*2.237}
 if(!s.over&&(r.fin||s.wreck||(r.blown&&r.v<2)||(h&&h.fin&&s.t-h.fin>(s.mode==='drag'?6:14))))s.over=s.t+1.7;
 if(s.over&&s.t>s.over)this.end();
 this.e1?.set(r.rpm,r.th,r.s.snd,r.v>1&&(r.spin>.12||r.slide&&r.v>12)?1:0);if(h&&this.e2)this.e2.set(h.out?0:h.rpm*clamp(1-Math.abs(h.z-r.z)/90,0,1),h.th*.4,0,0)};
Race.stop=function(){this.on=false;cancelAnimationFrame(this.raf);this.e1?.stop();this.e2?.stop();document.body.classList.remove('racing')};
Race.end=function(quit){const s=this.st,r=s.me,h=s.him;this.stop();const ok=r.fin&&r.fin<1e8&&!s.wreck;let win=null,why='';
 if(h){if(quit){win=0;why='You pulled out of the race.'}else if(s.busted){win=0;why='You were pulled over, so the race is forfeit.'}else if(s.foul&&!h.blown){win=0;why='Red light. You left before green.'}else if(!ok){win=0;why=s.wreck?'You wrecked the car.':r.blown?'Your engine let go.':'You never made the line.'}
  else if(h.out){win=1;why=`${s.o.rival.name} was pulled over.`}else if(!h.fin||r.fin<h.fin){win=1;why=h.blown?`${s.o.rival.name} blew an engine.`:h.fin?`You won by ${(h.fin-r.fin).toFixed(2)} seconds.`:`You won by about ${Math.max(1,Math.round((r.z-h.z)/5))} car lengths.`}else{win=0;why=`You lost by ${(r.fin-h.fin).toFixed(2)} seconds.`}}
 s.o.onEnd({win,why,quit:!!quit,busted:s.busted,foul:s.foul,blown:r.blown,over:r.over,wreck:s.wreck,dmg:s.dmg,spin:s.spin,mode:s.mode,me:{rt:r.rt,t60:r.t60,et:ok?r.et:null,mph:r.mph},him:h&&{rt:h.rt,et:h.fin?h.et:null,mph:h.mph}})};
Race.draw=function(){
 const s=this.st,g=this.g,W=this.W,H0=this.H,port=this.touch&&H0>W,H=port?H0-Math.min(300,H0*.38):H0,r=s.me,h=s.o.hour,night=skyAt(h)[2],f=Math.min(H*.92,W*1.2),CD=7;
 g.save();if(s.shake)g.translate((Math.random()-.5)*s.shake*14,(Math.random()-.5)*s.shake*10);
 const cz=Math.max(0,r.z-CD+7),base=Math.floor(cz/5),fr=cz/5-base,at=i=>s.T[clamp(i,0,s.T.length-1)],yAt=z=>{const q=z/5,i=Math.floor(q);return at(i).y+(at(i+1).y-at(i).y)*(q-i)};
 // the camera rides CD metres behind the car; z measured from the car
 const cy=yAt(cz)+2.7,cx=r.x*.82,slope=(yAt(cz+30)-yAt(cz))/30,hz=H*.4+f*slope*.75;this.pan=(this.pan||0)+at(base).k*r.v*2.2;
 g.beginPath();g.rect(0,0,W,H);g.clip();const[,b]=sky(g,W,Math.max(40,hz),h);hills(g,W,hz+2,[mix(b,'#3a5a70',.4),mix(b,'#274a4c',.62),mix(b,'#16332f',.85)],H*.09,this.pan+cx*2);
 g.fillStyle=mix('#547249','#10152f',night?.46:0);g.fillRect(0,hz,W,H-hz);
 const N=78,P=[];let X=0,hd=0;for(let i=0;i<=N;i++){const d=Math.max(1.2,(i-fr)*5+CD-(i?0:4)),q=at(base+i),sc=f/d;if(i){hd+=at(base+i-1).k*5*(i===1?1-fr:1);X+=hd*5}P.push({d,X,sc,y:hz+sc*(cy-(i?q.y:yAt(cz))),q,i:base+i})}
 const pr=(z,x)=>{const d=z-r.z+CD;if(d<1.5||d>N*5)return null;const u=(z-cz)/5+fr,i=clamp(Math.floor(u),0,N-1),t=clamp(u-i,0,1),a=P[i],e=P[i+1];const Xc=a.X+(e.X-a.X)*t,sc=f/d;return{x:W/2+sc*(Xc+x-cx),y:hz+sc*(cy-yAt(z)),sc,i:Math.floor(z/5)}};
 const act=[];const add=(z,x,fn)=>{const p=pr(z,x);if(p)act.push({p,z,fn})};
 for(const c of s.traf)add(c.z,c.x,p=>c.v<0?drawFront(g,p.x,p.y,p.sc*1.85,c.c):drawRear(g,s.o.car,p.x,p.y,p.sc*1.85,{paint:c.c,night}));
 if(s.cop)add(s.cop.z,s.cop.x,p=>drawFront(g,p.x,p.y,p.sc*1.9,'#e9ecec',{cop:s.cop.s===1,t:s.t}));
 if(s.him)add(s.him.z,s.him.x,p=>drawRear(g,s.o.rival.car,p.x,p.y,p.sc*1.85,{night,tilt:s.him.vx*.01}));
 const w=s.half,quad=(a,e,x0,x1,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(W/2+a.sc*(a.X+x0-cx),a.y);g.lineTo(W/2+a.sc*(a.X+x1-cx),a.y);g.lineTo(W/2+e.sc*(e.X+x1-cx),e.y);g.lineTo(W/2+e.sc*(e.X+x0-cx),e.y);g.fill()};
  for(let i=N-1;i>=0;i--){const a=P[i],e=P[i+1],odd=Math.floor(a.i/2)%2,l=night?clamp(1-a.d/150,0,1):1,dk=night?.46-.26*l:0,C=c=>mix(c,'#10152f',dk);
  if(a.y>=e.y-.5){a.y+=.6;g.fillStyle=C(odd?'#5a7a50':'#547249');g.fillRect(0,e.y,W,a.y-e.y+1);quad(a,e,-w-1.4,w+1.4,C('#a08c6c'));quad(a,e,-w,w,C(odd?'#5c5b61':'#595860'));
   if(s.mode==='drag'){quad(a,e,-.12,.12,C('#f3ead2'));for(const q of[-w,w-.18])quad(a,e,q,q+.18,C('#f3ead2'));if(a.i<4){quad(a,e,-4.4,-2,'rgba(15,12,16,.4)');quad(a,e,2,4.4,'rgba(15,12,16,.4)')}}
   else{if(a.i%3)quad(a,e,-.09,.09,C('#eab93a'));for(const q of[-w+.1,w-.25])quad(a,e,q,q+.14,C('#e9e4d4'))}}
  for(const[im,x]of a.q.o){const px=W/2+a.sc*(a.X+x-cx),iw=im.w*a.sc,ih=im.h*a.sc;if(a.d>5&&px+iw/2>0&&px-iw/2<W)g.drawImage(im.c,px-iw/2,a.y-ih,iw,ih)}
  if(a.q.o.length||1)for(const q of act.filter(q=>clamp(q.p.i,base,1e9)===a.i&&q.z>r.z).sort((m,n)=>n.z-m.z))q.fn(q.p)}
 if(s.mode==='road'||night){const y=H*.98;g.fillStyle=`rgba(255,238,180,${night?.1:0})`;g.beginPath();g.moveTo(W/2-f*.1,y*.8);g.lineTo(W/2-f*.34,hz+f*.03);g.lineTo(W/2+f*.34,hz+f*.03);g.lineTo(W/2+f*.1,y*.8);g.fill()}
 const me=pr(r.z,r.x)||{x:W/2,y:H*.75,sc:f/CD};drawRear(g,s.o.car,me.x,me.y,me.sc*1.85,{night,brake:this.keys.brake||this.btn.brake,tilt:clamp(r.vx*.012,-.06,.06)});
 for(const p of s.parts){const q=pr(p.z,p.x);if(q){g.fillStyle=`rgba(225,222,220,${p.l*.26})`;g.beginPath();g.arc(q.x,q.y-q.sc*.35*(1.6-p.l),q.sc*(.5+(1-p.l)*.9),0,7);g.fill()}}
 for(const q of act.filter(q=>q.z<=r.z).sort((m,n)=>n.z-m.z))q.fn(q.p);
 g.restore();
 // light tree
 if(s.t<1.2){const x=W/2,y=H*.08,u=clamp(H/700,.6,1.1)*13;g.fillStyle='#1d1a1c';rr(g,x-u*7,y-u*1.6,u*14,u*3.2,u);g.fill();const on=[s.t>-1.5&&s.t<0,s.t>-1&&s.t<0,s.t>-.5&&s.t<0,s.t>=0,s.foul];['#ffb02e','#ffb02e','#ffb02e','#3fdc6c','#ff3b30'].forEach((c,i)=>{g.fillStyle=on[i]?c:mix(c,'#1d1a1c',.75);g.beginPath();g.arc(x+(i-2)*u*2.6,y,u,0,7);g.fill()})}
 // progress
 const bx=W*.5-Math.min(W*.32,230),bw=Math.min(W*.64,460),by=Math.max(H*.08+34,port?98:0);if(s.t>1.2){g.fillStyle='rgba(20,18,30,.6)';rr(g,bx-8,by-28,bw+16,12,6);g.fill();const dot=(z,c)=>{g.fillStyle=c;g.beginPath();g.arc(bx+bw*clamp(z/s.len,0,1),by-22,7,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()};if(s.him)dot(s.him.z,PAINTS[s.o.rival.car.paint][1]);dot(r.z,PAINTS[s.o.car.paint][1])}
 if(s.msgT>0){g.font=`600 ${clamp(W*.045,17,30)}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';const y=H*.08+40,tw=g.measureText(s.msg).width;g.fillStyle='rgba(20,18,30,.78)';rr(g,W/2-tw/2-16,y-20,tw+32,40,8);g.fill();g.fillStyle='#fff6df';g.fillText(s.msg,W/2,y+1)}
 // gauges
 if(port){g.fillStyle='#17474a';g.fillRect(0,H,W,H0-H);g.fillStyle='#dfe5e4';g.fillRect(0,H,W,4)}
 const R=port?46:clamp(H*.115,38,92),gy=port?H+58:H-R-10;this.gauge(W/2-R*1.08,gy,R,r.rpm/r.s.red,'r/min',r.g?r.s.auto?'D'+r.g:r.g:'N',1);this.gauge(W/2+R*1.08,gy,R,r.v*2.237/140,'mph',Math.round(r.v*2.237),0);
 const tx=s.mode==='drag'?Math.max(0,s.t-(r.launched||0)).toFixed(2):Math.max(0,r.fin&&r.fin<1e8?r.fin:s.t).toFixed(1);g.fillStyle='#fff6df';g.textAlign='left';g.font='600 22px "Barlow Condensed",sans-serif';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=5;g.fillText(tx+' s',16,(this.top||8)+24);g.shadowBlur=0};
Race.gauge=function(x,y,R,v,lab,big,tach){const g=this.g,a0=Math.PI*.8,sp=Math.PI*1.4;g.fillStyle=lin(g,0,y-R,0,y+R,'#fff','#7f8a8f');g.beginPath();g.arc(x,y,R,0,7);g.fill();g.fillStyle='#f6efdc';g.beginPath();g.arc(x,y,R*.92,0,7);g.fill();
 g.lineWidth=R*.1;if(tach){g.strokeStyle='#4faf74';g.beginPath();g.arc(x,y,R*.84,a0+sp*.8/1.12,a0+sp*.94/1.12);g.stroke();g.strokeStyle='#c3202c';g.beginPath();g.arc(x,y,R*.84,a0+sp*1/1.12,a0+sp);g.stroke()}
 g.strokeStyle='#23252b';g.lineWidth=R*.03;for(let i=0;i<=14;i++){const a=a0+sp*i/14,q=i%2?.8:.72;g.beginPath();g.moveTo(x+Math.cos(a)*R*q,y+Math.sin(a)*R*q);g.lineTo(x+Math.cos(a)*R*.88,y+Math.sin(a)*R*.88);g.stroke()}
 g.fillStyle='#23252b';g.textAlign='center';g.textBaseline='middle';g.font=`700 ${R*.42}px "Barlow Condensed",sans-serif`;g.fillText(big,x,y+R*.42);g.font=`600 ${Math.max(11,R*.18)}px "Barlow Condensed",sans-serif`;g.fillText(lab,x,y+R*.74);
 const a=a0+sp*clamp(tach?v/1.12:v,0,1);g.strokeStyle='#c3202c';g.lineWidth=R*.05;g.lineCap='round';g.beginPath();g.moveTo(x-Math.cos(a)*R*.15,y-Math.sin(a)*R*.15);g.lineTo(x+Math.cos(a)*R*.74,y+Math.sin(a)*R*.74);g.stroke();g.fillStyle='#23252b';g.beginPath();g.arc(x,y,R*.09,0,7);g.fill()};
{const M={ArrowUp:'gas',KeyW:'gas',ArrowDown:'brake',KeyS:'brake',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
 addEventListener('keydown',e=>{if(!Race.on)return;if(M[e.code]){Race.keys[M[e.code]]=1;e.preventDefault()}else if(/^(Space|KeyE|ShiftRight|ShiftLeft)$/.test(e.code)){e.preventDefault();e.repeat||Race.shift(1)}else if(/^(KeyQ|KeyZ|ControlLeft)$/.test(e.code)){e.preventDefault();e.repeat||Race.shift(-1)}else if(e.code==='KeyP'||e.code==='Escape')Race.pause(!Race.paused)});
 addEventListener('keyup',e=>{if(M[e.code])Race.keys[M[e.code]]=0});
 addEventListener('blur',()=>{Race.keys={};if(Race.on&&Race.st.t>0&&!Race.st.over)Race.pause(true)});
 addEventListener('resize',()=>{if(Race.on)Race.resize()});
 Race.pause=p=>{Race.paused=p;Race.btn={};document.getElementById('pause').hidden=!p;if(p){Race.e1?.set(0,0,0,0);Race.e2?.set(0,0,0,0)}};
 for(const b of document.querySelectorAll('#race [data-c]')){const c=b.dataset.c,dn=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}b.classList.add('on');c==='up'?Race.shift(1):c==='down'?Race.shift(-1):Race.btn[c]=1},up=()=>{b.classList.remove('on');Race.btn[c]=0};b.addEventListener('pointerdown',dn);for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,up);b.addEventListener('contextmenu',e=>e.preventDefault())}}
