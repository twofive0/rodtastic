// Car model shared by the player and every rival: parts and tune go in, forces come out.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),R_W=.34,G9=9.81;
let UID=Date.now()%1e7; const uid=()=>++UID;
function newEngine(id,wear=0){const e=ENGINES[id],six=e.cyl===6;return{id,wear,q:1,intake:{id:six?'in6':'in2',wear},carb:{id:'c2',wear},cam:{id:'cam0',wear},heads:{id:'hd0',wear}}}
function makeCar(m,o={}){
 const M=MODELS[m],w=o.wear??.2,c={uid:uid(),m,eng:newEngine(o.e||M.e,w),paint:o.c??0,roof:-1,trim:0,wheels:0,bumpers:1,chop:0,low:0,scoop:0,body:o.body??w,fuel:12,prem:0,tune:{tm:8,jet:60,psi:28}};
 const st={exhaust:'ex0',ign:'ig0',trans:M.y<1950?'tr3':M.p>800?'tr4':'tr3',rear:M.p>800?'r35':'r31',tires:'t0',shocks:'s0',brakes:M.p>1400?'bk1':'bk0'};
 for(const k in st)c[k]={id:st[k],wear:w};
 for(const p of o.up||[])setPart(c,{id:p,wear:w});
 if(o.tuned){const i=ideal(c);c.tune={tm:Math.round(i.tm),jet:Math.round(i.jet),psi:o.psi||28}}
 return c}
const holder=(c,s)=>ENGINE_SLOTS.includes(s)?c.eng:c;
const getPart=(c,s)=>holder(c,s)[s];
function setPart(c,p){const s=PARTS[p.id].s,h=holder(c,s),old=h[s];h[s]=p;return old}
function fits(c,p){ // returns '' when it bolts on, else the reason
 if(p.eng){const e=ENGINES[p.id],M=MODELS[c.m];return e.mk!==M.mk?`Mounts only fit a ${e.mk}`:e.size>M.bay?'Too big for this engine bay':''}
 const P=PARTS[p.id];return P.s==='intake'&&(!c.eng||P.cyl!==ENGINES[c.eng.id].cyl)?`Needs ${P.cyl===6?'a six':'a V8'}`:!c.eng&&ENGINE_SLOTS.includes(P.s)?'No engine in the car':''}
function ideal(c){const g=s=>PARTS[getPart(c,s).id];return{tm:8+(g('cam').tm||0)+(g('heads').tm||0)+(g('ign').tm||0)+(c.prem?2:0),jet:60+(g('carb').jet||0)+(g('exhaust').jet||0)}}
function issues(c){const r=[];if(!c.eng)return['There is no engine in it.'];
 const i=PARTS[c.eng.intake.id],k=PARTS[c.eng.carb.id];
 if(i.t!==k.t)r.push(`The manifold takes ${T[i.t]}, but the carburetor is ${T[k.t]}.`);
 if(c.eng.wear>=.97)r.push('The engine is blown. Rebuild or replace it.');
 if(c.tires.wear>=.97)r.push('The tires are bald down to the cord.');
 if(c.body>=.97)r.push('The body is too wrecked to drive.');
 if(c.fuel<1)r.push('The tank is dry.');return r}
const shape=(x,p)=>Math.max(.1,x<p?1-1.15*(p-x)**2:1-2*(x-p)**2);
function specOf(c){
 const M=MODELS[c.m],E=ENGINES[c.eng.id],P=s=>PARTS[getPart(c,s).id],W=s=>getPart(c,s).wear;
 let g=1;for(const s of['intake','carb','cam','heads','exhaust','ign'])g+=(P(s).hp||0)*(1-.5*W(s));
 const id=ideal(c),dt=c.tune.tm-id.tm,dj=c.tune.jet-id.jet;
 const tune=clamp(1-(dt/13)**2*.5,.5,1)*clamp(1-(dj/15)**2*.5,.5,1);
 const hp=E.hp*g*tune*(1-.35*c.eng.wear)*(c.eng.q||1)*.86;
 const red=E.red+(P('ign').red||0)+(P('cam').pk>0?P('cam').pk*4000:0),pk=.6+(P('cam').pk||0);
 let mx=0;for(let x=.3;x<=1;x+=.01)mx=Math.max(mx,shape(x,pk)*x);
 const Tq=hp*745.7/(red*Math.PI/30*mx),tr=P('trans'),kg=M.kg+E.kg-210-(c.bumpers?0:45)-(c.chop?18:0)+80;
 const t=P('tires'),sk=P('shocks'),tw=1-.22*W('tires'),psi=c.tune.psi;
 return{hp,red,pk,Tq,kg,gears:tr.g,shift:tr.sh*(1+.4*W('trans')),auto:!!tr.auto,eff:.88*(tr.loss||1),final:P('rear').r,
  mu:(t.mu+(P('rear').mu||0)+sk.ln)*tw*(1+(28-psi)*.007),lat:(t.lat+sk.lat*(1-.5*W('shocks'))+(c.low?.03:0))*tw*(1-((psi-30)/22)**2*.5),
  brk:P('brakes').b*(1-.3*W('brakes')),cda:M.cd*(c.chop?.94:1)*(c.low?.97:1),roll:.012+(32-psi)*.0004,knock:Math.max(0,dt-3),lean:Math.max(0,-dj-4),snd:P('exhaust').snd,cyl:E.cyl}}
const mkRun=s=>({s,v:0,z:0,x:0,vx:0,rpm:900,g:0,cl:0,th:0,shT:0,spin:0,over:0,heat:0,blown:0,steer:0});
const torque=(s,rpm)=>s.Tq*shape(rpm/s.red,s.pk);
const wheelRpm=(r,g=r.g)=>r.v/R_W*30/Math.PI*r.s.gears[g-1]*r.s.final;
function gear(r,d){const n=r.g+d;if(r.shT>0||n<1||n>r.s.gears.length)return 0;if(r.g===0){r.cl=r.rpm}r.g=n;r.shT=d&&n>1||d<0?r.s.shift:0;return 1}
// k: road curvature (1/m, right positive). Returns nothing, mutates the run.
function step(r,dt,th,br,steer,k,surf=1){
 const s=r.s;r.th+=clamp(th-r.th,-dt*8,dt*6);r.steer+=clamp(steer-r.steer,-dt*6,dt*6);r.shT=Math.max(0,r.shT-dt);
 let F=0;r.spin=0;
 if(r.blown)r.rpm=Math.max(0,r.rpm-3000*dt);
 else if(!r.g){const tg=900+r.th*(s.red-600);r.rpm+=clamp(tg-r.rpm,-5000*dt,6500*dt)}
 else{const w=wheelRpm(r);r.cl=Math.max(1300,r.cl-dt*2200);const slip=Math.max(w,r.cl);
  if(r.shT>0)r.rpm+=clamp(w-r.rpm,-9000*dt,9000*dt);
  else{let f=slip<s.red*1.03?torque(s,slip)*r.th*s.gears[r.g-1]*s.final*s.eff/R_W:0;if(r.th<.05)f=-250*s.gears[r.g-1];
   const mx=s.mu*surf*s.kg*G9*.6;let show=slip;
   if(f>mx){r.spin=clamp(f/mx-1,0,1);f=mx*(f>mx*1.3?.89:.96);show=Math.min(s.red*1.02,slip*(1+r.spin*.5))}
   F=f;r.rpm+=clamp(show-r.rpm,-9000*dt,12000*dt)}
  if(w>s.red*1.04){r.over+=dt*(w/s.red-1)*14}else if(r.rpm>s.red*.985&&r.th>.5)r.over+=dt*.22;}
 if(r.over>1.6)r.blown=1;
 const fd=.5*1.2*s.cda*r.v*r.v*.62+(r.v>.2?s.roll*s.kg*G9:0);
 let a=(F-fd)/s.kg-(r.v>.1?br*s.brk*surf:0);if(surf<.8&&r.v>14)a-=5;
 r.v=Math.max(0,r.v+a*dt);r.z+=r.v*dt;
 const cap=s.lat*surf*G9*(1-.25*br),need=k*r.v*r.v,help=clamp(need*.5,-cap,cap),go=Math.min(1,r.v/9),lat=clamp(help+r.steer*cap*.85*go,-cap,cap);
 r.slide=Math.abs(need)>cap*.93||Math.abs(lat)>=cap*.98&&Math.abs(need)>4;
 r.vx+=(lat-need)*dt;r.vx-=r.vx*2.2*dt;r.x+=r.vx*dt}
// Rival driver: same pedals, same physics
function drive(r,sk,dt,look,k,laneX,surf=1){
 let vt=99;for(let d=0;d<=110;d+=10){const kk=Math.abs(look(r.z+d));if(kk>.0005){const vc=Math.sqrt(r.s.lat*G9*(.52+.4*sk)/kk);vt=Math.min(vt,Math.sqrt(vc*vc+2*r.s.brk*.6*d))}}
 if(r.g&&r.g<r.s.gears.length&&r.rpm>r.s.red*(.9+.07*sk)&&!r.spin)gear(r,1);
 if(r.g>1&&!r.shT&&wheelRpm(r,r.g-1)<r.s.red*.72)gear(r,-1);
 let th=r.v<vt?1:0,br=r.v>vt+1.5?1:0;if(r.spin>.12)th=.45+.35*sk;
 const cap=r.s.lat*G9,want=(laneX-r.x)*1.3-r.vx*1.6+k*r.v*r.v*.5;
 step(r,dt,th,br,clamp(want/(cap*.85),-1,1),k,surf)}
function quarter(c,sk=.95){const r=mkRun(specOf(c)),dt=1/120;for(let i=0;i<120;i++)step(r,dt,.55,0,0,0);gear(r,1);let t=0,t60=0;while(r.z<402.3&&t<60){drive(r,sk,dt,()=>0,0,0);t+=dt;if(!t60&&r.v>26.8)t60=t}return{t,mph:r.v*2.237,t60}}
function carValue(c){const M=MODELS[c.m];let v=M.p*(1-.65*c.body);if(c.eng){const stock=ENGINES[M.e].p;v+=(ENGINES[c.eng.id].p*(1-.7*c.eng.wear)-stock*.5)*.8;for(const s of ENGINE_SLOTS)v+=partValue(c.eng[s])*.6}else v-=ENGINES[M.e].p*.5;
 for(const s in SLOTS)if(!ENGINE_SLOTS.includes(s))v+=partValue(c[s])*.55;
 v+=(c.paint?25:0)+(c.trim?20:0)+WHEELS[c.wheels][1]*.5;return Math.max(35,Math.round(v))}
const partValue=p=>p.eng?Math.round(ENGINES[p.id].p*(1-.7*p.wear)):Math.round(PARTS[p.id].p*(1-.75*p.wear));
const carName=c=>`'${String(MODELS[c.m].y).slice(2)} ${MODELS[c.m].mk} ${MODELS[c.m].n}`;
const partName=p=>p.eng?ENGINES[p.id].n:PARTS[p.id].n;
const rivalCar=R=>{const c=makeCar(R.m,{e:R.e,up:R.up,c:R.c,wear:.06,tuned:1,psi:R.road?30:26});c.wheels=R.rep>30?2:R.rep>10?1:0;c.trim=R.id==='buzz'?2:R.id==='brock'||R.id==='cleve'?1:R.id==='ray'?3:0;c.scoop=R.rep>60&&R.id!=='duchess'?1:0;return c};
