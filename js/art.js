// All artwork is drawn in code. Side views: rear at x=0, ground at y=0, up is negative.
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lin=(g,x0,y0,x1,y1,...s)=>{const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>q.addColorStop(Array.isArray(c)?c[0]:i/(s.length-1),Array.isArray(c)?c[1]:c));return q};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const SIDE={
 sixties:{L:494,w:[102,392],r:34,belt:-94,p:'M8 -32L4 -74Q5 -90 20 -92L150 -95L332 -95L470 -89Q487 -86 488 -72L484 -34Q482 -24 470 -24L20 -24Q9 -24 8 -32Z',t:'M106 -93L166 -134Q176 -139 192 -139L268 -139Q283 -139 293 -130L338 -93Z',pil:[212],ch:-58},
 pony:{L:480,w:[96,386],r:34,belt:-91,p:'M10 -34L5 -72Q8 -88 24 -90L120 -98Q150 -90 330 -93L462 -85Q478 -82 476 -66L471 -34Q467 -24 456 -24L24 -24Q12 -24 10 -34Z',t:'M66 -91L158 -128Q172 -134 188 -134L234 -134Q249 -134 260 -125L304 -91Z',pil:[186],ch:-50},
 sport:{L:460,w:[92,364],r:34,belt:-82,p:'M14 -34Q2 -62 26 -80Q72 -100 132 -86L290 -83Q380 -100 430 -74Q458 -58 456 -40Q452 -24 436 -24L30 -24Q16 -24 14 -34Z',t:'M46 -82Q116 -118 180 -121L212 -121Q230 -120 246 -108L284 -82Z',pil:[176],ch:-54},
 fin:{L:496,w:[104,396],r:35,belt:-93,p:'M8 -36L-4 -104L12 -112L66 -102L150 -94L332 -94L472 -96Q492 -92 494 -70L489 -34Q486 -23 470 -23L24 -23Q9 -24 8 -36Z',t:'M112 -92L148 -138Q157 -148 176 -148L282 -148Q299 -148 308 -137L340 -92Z',pil:[],ch:-68},
 fifties:{L:488,w:[100,388],r:35,belt:-97,p:'M10 -36L4 -84Q8 -98 26 -98L190 -98L332 -99L462 -99Q482 -97 484 -76L481 -34Q479 -23 462 -23L24 -23Q11 -24 10 -36Z',t:'M110 -96L144 -144Q153 -152 170 -152L284 -152Q299 -152 308 -141L338 -96Z',pil:[222],ch:-72},
 shoe:{L:480,w:[96,382],r:35,belt:-101,p:'M8 -36Q0 -70 18 -90Q50 -100 110 -102L330 -103L440 -102Q476 -97 480 -70L477 -36Q474 -23 458 -23L22 -23Q10 -24 8 -36Z',t:'M94 -100Q126 -150 176 -154L270 -154Q293 -152 305 -138L332 -100Z',pil:[204],ch:-64},
 fat:{L:466,w:[96,378],r:36,belt:-108,p:'M12 -40Q6 -88 60 -108L320 -113L436 -106Q464 -98 464 -62L461 -36Q456 -26 440 -26L30 -26Q14 -28 12 -40Z',t:'M78 -106Q116 -160 176 -165L266 -165Q288 -163 296 -150L314 -108Z',pil:[200],fen:1},
 rod:{L:460,w:[92,402],r:38,belt:-112,p:'M72 -46Q58 -100 92 -114L252 -114L390 -112Q398 -112 398 -100L396 -52L380 -40L92 -38Z',t:'M90 -112L103 -166Q108 -174 124 -174L226 -174Q241 -174 244 -164L254 -112Z',pil:[],open:1},
 pickup:{L:478,w:[100,386],r:36,belt:-104,p:'M8 -36L8 -96Q8 -99 12 -99L196 -99L198 -110L330 -110L440 -106Q472 -101 474 -76L472 -34Q469 -24 454 -24L18 -24Q9 -25 8 -36Z',t:'M202 -106L207 -158Q209 -167 224 -167L292 -167Q305 -167 311 -156L334 -106Z',pil:[],bed:1},
 wagon:{L:496,w:[104,396],r:35,belt:-94,p:'M8 -36L0 -92L14 -97L150 -95L332 -95L472 -96Q492 -92 494 -70L489 -34Q486 -23 470 -23L24 -23Q9 -24 8 -36Z',t:'M22 -93L42 -140Q47 -149 62 -149L286 -149Q301 -149 310 -138L342 -93Z',pil:[118,214],ch:-66}
};
function wheel(g,x,r,a,type,tire){
 g.save();g.translate(x,-r);g.fillStyle='#141316';g.beginPath();g.arc(0,0,r,0,7);g.fill();
 if(tire===0){g.strokeStyle='#efe9da';g.lineWidth=5;g.beginPath();g.arc(0,0,r*.75,0,7);g.stroke()}
 else if(tire===2){g.strokeStyle='#b5282c';g.lineWidth=2;g.beginPath();g.arc(0,0,r*.82,0,7);g.stroke()}
 const R=r*.64;g.fillStyle=lin(g,0,-R,0,R,'#f7f8f8','#9aa3a8',[.55,'#5c666c'],'#dfe4e6');g.beginPath();g.arc(0,0,R,0,7);g.fill();g.rotate(a);
 if(type===2){g.fillStyle='#26282c';for(let i=0;i<5;i++){g.rotate(Math.PI*.4);g.beginPath();g.moveTo(-R*.13,-R*.3);g.lineTo(R*.13,-R*.3);g.lineTo(R*.44,-R*.84);g.lineTo(-R*.44,-R*.84);g.fill()}}
 else if(type===1){g.fillStyle='#3b4146';for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.arc(0,-R*.72,R*.1,0,7);g.fill()}}
 else{g.fillStyle='#3b4146';for(let i=0;i<10;i++){g.rotate(Math.PI/5);g.fillRect(-1.5,-R*.95,3,R*.2)}}
 g.fillStyle=lin(g,0,-R*.3,0,R*.3,'#fff','#8a9399');g.beginPath();g.arc(0,0,R*.3,0,7);g.fill();g.restore()}
// Draws a car with its rear at x, facing right. o: {spin, lights, flip, hood}
function drawSide(g,c,x,y,scale,o={}){
 const B=SIDE[MODELS[c.m].b],P=PAINTS[c.paint][1],body=new Path2D(B.p),top=new Path2D(),drop=c.low?9:0,tt=PARTS[c.tires.id].w;
 g.save();g.translate(x,y);if(o.flip)g.scale(-1,1);g.scale(scale,scale);
 g.fillStyle='rgba(8,8,20,.45)';g.beginPath();g.ellipse(B.L/2,3,B.L*.54,9,0,0,7);g.fill();
 g.save();g.translate(0,drop);const cs=c.chop?.74:1;top.addPath(new Path2D(B.t),new DOMMatrix().translate(0,B.belt).scale(1,cs).translate(0,-B.belt));
 if(c.exhaust.id!=='ex0'){g.fillStyle='#c9ced1';g.fillRect(B.w[0]+44,-25,B.w[1]-B.w[0]-96,6)}
 // roof and glass
 const roof=c.roof>=0?PAINTS[c.roof][1]:P;g.fillStyle=lin(g,0,B.belt-60,0,B.belt,mix(roof,'#ffffff',.45),roof,mix(roof,'#000000',.25));g.fill(top);
 g.save();g.clip(top);const tb=B.t.match(/-?\d+/g).map(Number),xs=tb.filter((_,i)=>i%2===0),x0=Math.min(...xs),x1=Math.max(...xs),cx=(x0+x1)/2;
 g.beginPath();const win=new Path2D();win.addPath(top,new DOMMatrix().translate(cx,B.belt+2).scale(.86,.8).translate(-cx,-B.belt));g.clip(win);
 g.fillStyle=lin(g,x0,B.belt-60,x1,B.belt,'#b9e0e2','#35606e','#17323f');g.fillRect(x0,-200,x1-x0,200);
 g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.moveTo(cx+20,B.belt);g.lineTo(cx+58,-200);g.lineTo(cx+86,-200);g.lineTo(cx+46,B.belt);g.fill();
 if(o.driver){g.fillStyle='#1a1418';g.beginPath();g.arc(cx+22,B.belt-20*cs,12,0,7);g.fill();g.fillRect(cx+4,B.belt-10,34,14)}
 g.fillStyle=roof;for(const p of B.pil)g.fillRect(p,-200,9,200);g.restore();
 // body
 g.fillStyle=lin(g,0,-114,0,-22,mix(P,'#ffffff',.55),[.16,mix(P,'#ffffff',.12)],[.5,P],[.56,mix(P,'#000000',.22)],mix(P,'#000000',.55));g.fill(body);
 g.save();g.clip(body);
 g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-10,B.belt+7,520,3);
 if(c.trim===1){g.fillStyle=c.paint===10?'#23252b':'#f4f1e6';g.fillRect(-10,-42,520,5);g.fillRect(-10,-34,520,3)}
 if(c.trim===2){const f=B.w[1]+90;for(const[k,l]of[['#f6c12a',1],['#e8571d',.72],['#fff0b0',.4]]){g.fillStyle=k;g.beginPath();g.moveTo(f,-120);g.lineTo(f,-20);for(let i=0;i<5;i++){const yy=-30-i*17;g.quadraticCurveTo(f-90*l,yy+6,f-(150+(i%2)*46)*l,yy);g.quadraticCurveTo(f-80*l,yy-3,f-74*l,yy-9)}g.fill()}}
 if(c.trim===3){g.strokeStyle='#fbe9b0';g.lineWidth=1.6;g.beginPath();g.moveTo(24,-76);g.bezierCurveTo(160,-86,300,-70,460,-80);g.moveTo(330,-77);g.bezierCurveTo(360,-60,390,-92,420,-78);g.stroke()}
 if(c.body>.35&&!o.clean){const n=Math.round(c.body*12);for(let i=0;i<n;i++){const a=(i*137+c.uid%50)%440+20,b=-30-(i*53)%44;g.fillStyle=i%3?'#7b4424':'#94999b';g.globalAlpha=.75;g.beginPath();g.ellipse(a,b,8+(i*7)%16,4+(i*5)%7,i,0,7);g.fill()}g.globalAlpha=1}
 g.restore();
 if(B.ch&&c.bumpers){g.fillStyle=lin(g,0,B.ch-3,0,B.ch+4,'#fff','#7f898e');g.beginPath();g.moveTo(16,B.ch);g.lineTo(B.L-26,B.ch-3);g.lineTo(B.L-26,B.ch);g.lineTo(16,B.ch+4);g.fill()}
 // doors, handle
 const dx=cx-(B.open?70:46);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.6;g.beginPath();g.moveTo(dx,B.belt+4);g.lineTo(dx+2,-32);g.lineTo(dx+104,-32);g.lineTo(dx+112,B.belt+4);if(!B.open){g.moveTo(B.w[1]-50,B.belt+4);g.lineTo(B.w[1]-46,-60)}g.stroke();
 g.fillStyle='#eef2f3';rr(g,dx+10,B.belt+17,18,4,2);g.fill();
 if(B.bed){g.strokeStyle='rgba(0,0,0,.4)';g.strokeRect(12,-92,180,1);g.beginPath();g.moveTo(197,-108);g.lineTo(197,-26);g.stroke()}
 // arches and wheels
 for(const w of B.w){if(B.open){}else if(B.fen){g.fillStyle=lin(g,0,-92,0,-28,mix(P,'#ffffff',.5),P,mix(P,'#000000',.4));g.beginPath();g.ellipse(w+(w>200?8:-4),-36,74,56,0,Math.PI,0);g.fill()}
  g.fillStyle='#0c0b10';if(!B.open){g.beginPath();g.arc(w,-B.r-drop*.3,B.r+6,Math.PI*.96,Math.PI*.04);g.fill();g.fillRect(w-B.r-5,-B.r,2*B.r+10,14)}}
 // hood scoop, engine for the rod
 if(B.open){g.fillStyle='#c9ced1';for(let i=0;i<4;i++)rr(g,292+i*20,-92,12,24,3),g.fill();g.fillStyle=lin(g,0,-112,0,-44,'#fff','#79848a','#e8ecee');rr(g,396,-114,13,68,5);g.fill()}
 if(c.scoop){g.fillStyle=mix(P,'#000000',.25);const sx=B.w[1]-44;g.beginPath();g.moveTo(sx-36,B.belt+3);g.quadraticCurveTo(sx-10,B.belt-17,sx+30,B.belt-15);g.lineTo(sx+30,B.belt+3);g.fill();g.fillStyle='#111';g.fillRect(sx+25,B.belt-13,6,11)}
 // lights and bumpers
 const f=B.open?414:B.L-14,ly=B.open?-92:-70;g.fillStyle=o.lights?'#fff6c4':'#f3f7f8';g.beginPath();g.ellipse(f,ly,B.open?11:5,10,0,0,7);g.fill();g.strokeStyle='#8c969b';g.lineWidth=2;g.stroke();
 g.fillStyle=o.lights?'#ff3b30':'#a81d22';rr(g,B.open?68:4,B.open?-74:-80,B.open?8:9,16,3);g.fill();
 if(c.bumpers&&!B.open){g.fillStyle=lin(g,0,-50,0,-32,'#fff','#6f7b81','#dfe5e7');rr(g,-8,-50,26,14,6);g.fill();rr(g,B.L-22,-50,28,14,6);g.fill()}
 g.restore();
 for(const w of B.w)wheel(g,w,B.r+(B.open&&w<200?5:0),o.spin||0,c.wheels,tt);
 if(o.lights){g.fillStyle=lin(g,B.L,0,B.L+330,0,'rgba(255,243,190,.42)','rgba(255,243,190,0)');g.beginPath();g.moveTo(f+4,ly+drop-5);g.lineTo(B.L+330,-120);g.lineTo(B.L+330,6);g.lineTo(f+4,ly+drop+7);g.fill()}
 g.restore()}
// Rear view for racing. w is the body width in px.
const REAR={rod:['round',.62,.86],fat:['round',.66,.92],shoe:['round',.7,.94],fifties:['round',.72,.94],fin:['fin',.72,.98],wagon:['fin',.8,.98],pickup:['truck',.72,.95],sixties:['bar',.7,1],pony:['tri',.66,.97],sport:['round',.58,.95]};
function drawRear(g,c,x,y,w,o={}){
 const[tail,rw]=REAR[MODELS[c.m].b],P=o.paint||PAINTS[c.paint][1],u=w/100,rod=SIDE[MODELS[c.m].b].open,H=(tail==='truck'||rod?78:62)-(c.chop?6:0);
 g.save();g.translate(x,y);g.rotate(o.tilt||0);g.scale(u,u);
 g.fillStyle='rgba(5,5,14,.5)';g.beginPath();g.ellipse(0,0,58,6,0,0,7);g.fill();
 const tw=PARTS[c.tires.id].w*4+13;g.fillStyle='#121114';for(const s of[-1,1]){rr(g,s*(rod?50:40)-tw/2,-24,tw,25,4);g.fill()}
 const roof=c.roof>=0?PAINTS[c.roof][1]:P,r=rw*50;
 g.fillStyle=lin(g,0,-H,0,-36,mix(roof,'#ffffff',.5),roof);g.beginPath();g.moveTo(-r-6,-38);g.quadraticCurveTo(-r+1,-H,-r+10,-H);g.lineTo(r-10,-H);g.quadraticCurveTo(r-1,-H,r+6,-38);g.fill();
 g.fillStyle=lin(g,0,-H,0,-38,'#9fcfd6','#1d3c4a');g.beginPath();g.moveTo(-r+4,-39);g.lineTo(-r+11,-H+5);g.lineTo(r-11,-H+5);g.lineTo(r-4,-39);g.fill();
 g.fillStyle='rgba(20,14,20,.85)';g.beginPath();g.arc(-r*.4,-44,5,0,7);g.fill();g.fillRect(-r*.4-8,-42,16,4);
 const b=rod?36:48;g.fillStyle=lin(g,0,-40,0,-8,mix(P,'#ffffff',.5),[.2,P],[.6,mix(P,'#000000',.2)],mix(P,'#000000',.6));rr(g,-b,-39,2*b,30,tail==='round'?[13,13,5,5]:[5,5,4,4]);g.fill();
 if(tail==='fin'){g.fillStyle=P;for(const s of[-1,1]){g.beginPath();g.moveTo(s*48,-26);g.lineTo(s*52,-50);g.lineTo(s*36,-38);g.fill()}}
 if(c.trim===1){g.fillStyle=c.paint===10?'#23252b':'#f4f1e6';g.fillRect(-10,-39,7,30);g.fillRect(3,-39,7,30);g.fillRect(-9,-H,6,5);g.fillRect(3,-H,6,5)}
 g.fillStyle=o.brake?'#ff4a38':o.night?'#d3201f':'#a01c1e';
 for(const s of[-1,1]){if(tail==='bar')rr(g,s*27-15,-29,30,7,2);else if(tail==='tri'){for(let i=0;i<3;i++){g.fillRect(s*(24+i*7)-2.5,-32,5,11)}continue}else if(tail==='fin'){g.beginPath();g.ellipse(s*43,-33,4,8,0,0,7)}else{g.beginPath();g.arc(s*(b-9),-25,5,0,7)}g.fill()}
 if(o.brake){g.fillStyle='rgba(255,60,40,.22)';for(const s of[-1,1]){g.beginPath();g.arc(s*32,-26,16,0,7);g.fill()}}
 g.fillStyle='#e9dfb6';g.fillRect(-9,-21,18,8);g.fillStyle='#27486b';g.fillRect(-7,-19,14,4);
 if(c.bumpers&&!rod){g.fillStyle=lin(g,0,-15,0,-7,'#fff','#69757b','#d9dfe2');rr(g,-51,-15,102,8,4);g.fill()}
 g.fillStyle='#b9c0c3';for(const s of[-1,1])if(s>0||c.exhaust.id!=='ex0'){g.beginPath();g.arc(s*26,-6,3,0,7);g.fill()}
 g.restore()}
function drawFront(g,x,y,w,col,o={}){const u=w/100;g.save();g.translate(x,y);g.scale(u,u);
 g.fillStyle='rgba(5,5,14,.5)';g.beginPath();g.ellipse(0,0,58,6,0,0,7);g.fill();g.fillStyle='#121114';g.fillRect(-46,-20,15,20);g.fillRect(31,-20,15,20);
 g.fillStyle=mix(col,'#000000',.2);g.beginPath();g.moveTo(-42,-40);g.lineTo(-30,-70);g.lineTo(30,-70);g.lineTo(42,-40);g.fill();g.fillStyle='#1d3c4a';g.beginPath();g.moveTo(-36,-41);g.lineTo(-27,-65);g.lineTo(27,-65);g.lineTo(36,-41);g.fill();
 g.fillStyle=lin(g,0,-42,0,-8,mix(col,'#ffffff',.4),col,mix(col,'#000000',.5));rr(g,-49,-42,98,33,8);g.fill();g.fillStyle='#c5ccd0';rr(g,-24,-31,48,12,3);g.fill();rr(g,-50,-16,100,8,4);g.fill();
 g.fillStyle='rgba(255,240,180,.25)';for(const s of[-1,1]){g.beginPath();g.arc(s*37,-26,17,0,7);g.fill()}g.fillStyle='#fffbe2';for(const s of[-1,1]){g.beginPath();g.arc(s*37,-26,7,0,7);g.fill()}
 if(o.cop){g.fillStyle=o.t%.4<.2?'#ff3a30':'#7c1512';g.beginPath();g.arc(0,-72,7,Math.PI,0);g.fill()}g.restore()}
function face(g,R,x,y,s){const[sk,hc,st,tp,ex]=R.look,sh=mix(sk,'#5a2a20',.28);
 g.save();g.translate(x,y);g.scale(s,s); // 100x110 box, centred at 50
 const back={bee:()=>{g.beginPath();g.ellipse(50,34,31,34,0,0,7);g.fill()},flip:()=>{g.beginPath();g.moveTo(22,40);g.quadraticCurveTo(20,8,50,8);g.quadraticCurveTo(80,8,78,40);g.quadraticCurveTo(78,66,92,72);g.quadraticCurveTo(76,82,68,70);g.lineTo(32,70);g.quadraticCurveTo(24,82,8,72);g.quadraticCurveTo(22,66,22,40);g.fill()},pony:()=>{g.beginPath();g.ellipse(80,42,12,26,-.4,0,7);g.fill()}};
 g.fillStyle=mix(hc,'#000000',.18);back[st]&&back[st]();
 g.fillStyle=tp;g.beginPath();g.moveTo(4,112);g.quadraticCurveTo(8,86,38,82);g.lineTo(62,82);g.quadraticCurveTo(92,86,96,112);g.fill();
 g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.moveTo(62,82);g.quadraticCurveTo(92,86,96,112);g.lineTo(72,112);g.fill();
 g.fillStyle=sh;g.fillRect(41,66,18,16);g.beginPath();g.moveTo(41,81);g.lineTo(50,94);g.lineTo(59,81);g.fill();
 g.fillStyle='#f4efe2';g.beginPath();g.moveTo(38,81);g.lineTo(50,94);g.lineTo(34,95);g.moveTo(62,81);g.lineTo(50,94);g.lineTo(66,95);g.fill();
 if(ex==='scarf'){g.fillStyle='#c3202c';g.beginPath();g.moveTo(35,80);g.quadraticCurveTo(50,92,65,80);g.lineTo(66,88);g.quadraticCurveTo(50,100,34,88);g.fill();g.beginPath();g.moveTo(62,88);g.lineTo(80,104);g.lineTo(68,108);g.fill()}
 g.fillStyle=sk;g.beginPath();g.moveTo(27,38);g.quadraticCurveTo(26,16,50,16);g.quadraticCurveTo(74,16,73,38);g.quadraticCurveTo(73,62,60,71);g.quadraticCurveTo(50,77,40,71);g.quadraticCurveTo(27,62,27,38);g.fill();
 g.fillStyle=sh;g.globalAlpha=.55;g.beginPath();g.moveTo(66,24);g.quadraticCurveTo(75,30,73,42);g.quadraticCurveTo(72,62,56,73);g.quadraticCurveTo(68,56,66,24);g.fill();g.globalAlpha=1;
 g.fillStyle=sk;for(const e of[25,75]){g.beginPath();g.ellipse(e,45,4,7,0,0,7);g.fill()}
 const eye='#1e1a1c';
 if(ex==='beard'){g.fillStyle=hc;g.beginPath();g.moveTo(27,46);g.quadraticCurveTo(30,80,50,82);g.quadraticCurveTo(70,80,73,46);g.quadraticCurveTo(66,56,58,56);g.lineTo(42,56);g.quadraticCurveTo(34,56,27,46);g.fill()}
 g.strokeStyle=mix(hc,'#000000',.35);g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(34,35);g.quadraticCurveTo(39,32,45,35);g.moveTo(55,35);g.quadraticCurveTo(61,32,66,35);g.stroke();
 if(ex==='shades'){g.fillStyle=eye;rr(g,30,38,17,11,4);g.fill();rr(g,53,38,17,11,4);g.fill();g.fillRect(46,40,8,3);g.fillStyle='rgba(160,220,230,.5)';g.fillRect(33,40,5,3);g.fillRect(56,40,5,3)}
 else{for(const e of[39,61]){g.fillStyle='#fff';g.beginPath();g.ellipse(e,43,5,3.6,0,0,7);g.fill();g.fillStyle=eye;g.beginPath();g.arc(e+.8,43,2.6,0,7);g.fill()}
  if(ex==='glasses'){g.strokeStyle='#7a2f52';g.lineWidth=2.4;g.beginPath();g.moveTo(29,37);g.quadraticCurveTo(38,38,47,40);g.quadraticCurveTo(46,51,38,50);g.quadraticCurveTo(30,49,29,37);g.moveTo(71,37);g.quadraticCurveTo(62,38,53,40);g.quadraticCurveTo(54,51,62,50);g.quadraticCurveTo(70,49,71,37);g.moveTo(47,41);g.lineTo(53,41);g.stroke()}}
 if(ex==='freckle'){g.fillStyle='#b8683c';for(const[a,b]of[[34,52],[38,54],[36,56],[62,54],[66,52],[64,57]]){g.beginPath();g.arc(a,b,1,0,7);g.fill()}}
 g.strokeStyle=sh;g.lineWidth=2;g.beginPath();g.moveTo(51,44);g.quadraticCurveTo(55,53,49,54);g.stroke();
 g.strokeStyle=/bee|flip|pony/.test(st)?'#b8323a':'#7a3a30';g.lineWidth=2.8;g.beginPath();g.moveTo(42,62);g.quadraticCurveTo(51,67,59,61);g.stroke();
 g.fillStyle=hc;g.beginPath();
 if(st==='crew'){g.moveTo(26,34);g.lineTo(27,13);g.lineTo(73,13);g.lineTo(74,34);g.quadraticCurveTo(68,22,50,23);g.quadraticCurveTo(32,22,26,34)}
 else if(st==='pomp'){g.moveTo(25,44);g.quadraticCurveTo(20,14,40,8);g.quadraticCurveTo(70,-6,80,14);g.quadraticCurveTo(78,28,74,44);g.quadraticCurveTo(72,26,60,24);g.quadraticCurveTo(38,30,30,26);g.quadraticCurveTo(28,34,25,44)}
 else if(st==='flat'){g.moveTo(25,40);g.quadraticCurveTo(22,10,50,9);g.quadraticCurveTo(78,10,75,40);g.quadraticCurveTo(72,25,50,24);g.quadraticCurveTo(28,25,25,40)}
 else if(st==='cap'){g.moveTo(25,42);g.lineTo(28,28);g.lineTo(72,28);g.lineTo(75,42);g.lineTo(70,32);g.lineTo(30,32);g.fill();g.fillStyle=tp;g.beginPath();g.moveTo(25,29);g.quadraticCurveTo(26,6,50,6);g.quadraticCurveTo(74,6,75,29);g.fill();g.fillStyle=mix(tp,'#000000',.3);g.beginPath();g.moveTo(22,29);g.quadraticCurveTo(50,20,86,31);g.quadraticCurveTo(50,33,22,29)}
 else{g.moveTo(25,42);g.quadraticCurveTo(20,10,50,10);g.quadraticCurveTo(80,10,75,42);g.quadraticCurveTo(70,24,44,22);g.quadraticCurveTo(34,30,25,42)}
 g.fill();g.restore()}
// ---- skies and places ----
const SKY=[[5,'#2b3f66','#d98a78'],[8,'#5fb4c4','#f3e8c4'],[13,'#3fa3bf','#d6eee6'],[17,'#4b9db0','#f7dfa4'],[19.5,'#2f5f86','#f59a62'],[20.8,'#27365f','#d8586a'],[22,'#121d3d','#4a3a68'],[26,'#0c1430','#273056']];
function skyAt(h){if(h<5)h+=24;let i=0;while(i<SKY.length-2&&h>SKY[i+1][0])i++;const a=SKY[i],b=SKY[i+1],t=clamp((h-a[0])/(b[0]-a[0]),0,1);return[mix(a[1],b[1],t),mix(a[2],b[2],t),h>19.6||h<6]}
function sky(g,W,hz,h){const[a,b,n]=skyAt(h);g.fillStyle=lin(g,0,0,0,hz,a,b);g.fillRect(0,0,W,hz+2);
 if(h>=21||h<5){g.fillStyle='#fdf6dc';for(let i=0;i<60;i++){g.globalAlpha=.25+(i%4)*.18;g.fillRect((i*197.3)%W,(i*83.7)%(hz*.75),1.6,1.6)}g.globalAlpha=1;g.beginPath();g.arc(W*.8,hz*.25,Math.min(W,600)*.035,0,7);g.fill()}
 else if(h>18){g.fillStyle='#ffe3a3';g.beginPath();g.arc(W*.7,hz*(.62+(h-18)*.13),Math.min(W,700)*.06,0,7);g.fill()}
 return[a,b,n]}
function hills(g,W,hz,cols,sc,off=0){cols.forEach((c,j)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,hz+2);for(let x=0;x<=W+8;x+=8){const X=x+off*(j+1);g.lineTo(x,hz-sc*((cols.length-j)*.5+.45*Math.sin(X*.006*(1+j*.35)+j*2)+.18*Math.sin(X*.017+j)))}g.lineTo(W+8,hz+2);g.fill()})}
function pine(g,x,y,h,c){g.fillStyle='#2a1c1a';g.fillRect(x-h*.03,y-h*.16,h*.06,h*.16);for(let i=0;i<4;i++){g.fillStyle=i%2?c:mix(c,'#000000',.12);const b=y-h*.12-i*h*.2,w=h*(.27-i*.05);g.beginPath();g.moveTo(x,b-h*.34);g.quadraticCurveTo(x+w*.4,b-h*.08,x+w,b);g.quadraticCurveTo(x,b+h*.05,x-w,b);g.quadraticCurveTo(x-w*.4,b-h*.08,x,b-h*.34);g.fill()}}
function neon(g,s,x,y,size,col,on=1,font='Yellowtail'){g.font=`${size}px ${font}, cursive`;g.textAlign='center';g.textBaseline='middle';if(on){g.strokeStyle=col;g.globalAlpha=.22;g.lineWidth=size*.26;g.lineJoin='round';g.strokeText(s,x,y);g.globalAlpha=1;g.fillStyle=mix(col,'#ffffff',.55)}else g.fillStyle=col;g.fillText(s,x,y)}
// place: garage | street | shop | station | drivein. cars: [{c,flip}]
function scene(g,W,H,place,h,cars,o={}){
 const gy=H*.8,u=Math.min(W/760,H/400),mid=W/2;g.clearRect(0,0,W,H);
 const car=(c,x,y,s,f)=>{const L=SIDE[MODELS[c.m].b].L*s;drawSide(g,c,f?x+L/2:x-L/2,y,s,{flip:f,lights:o.lights,spin:o.spin||0})};
 if(place==='garage'){
  g.fillStyle=lin(g,0,0,0,gy,'#4d3a31','#8a6547');g.fillRect(0,0,W,gy);g.strokeStyle='rgba(30,16,12,.35)';g.lineWidth=2;for(let x=mid%(38*u);x<W;x+=38*u){g.beginPath();g.moveTo(x,0);g.lineTo(x,gy);g.stroke()}
  const dw=Math.min(W*.5,350*u),dx=mid-dw*.3,dt=gy-250*u;g.save();g.beginPath();g.rect(dx,dt,dw,gy-dt);g.clip();g.translate(0,dt);const[,b]=sky(g,W,gy-dt-60*u,h);hills(g,W,gy-dt-50*u,[mix(b,'#2d4a5c',.45),mix(b,'#1f4038',.75)],34*u);g.restore();
  g.save();g.beginPath();g.rect(dx,dt,dw,gy-dt);g.clip();g.fillStyle='#46614a';g.fillRect(dx,gy-54*u,dw,60*u);pine(g,dx+dw*.86,gy-40*u,150*u,'#27483d');pine(g,dx+dw*.7,gy-44*u,100*u,'#33584a');
  g.fillStyle='#e9e2cf';g.fillRect(dx+dw*.08,gy-112*u,110*u,66*u);g.fillStyle='#a33a35';g.beginPath();g.moveTo(dx+dw*.08-10*u,gy-110*u);g.lineTo(dx+dw*.08+55*u,gy-150*u);g.lineTo(dx+dw*.08+120*u,gy-110*u);g.fill();g.fillStyle=skyAt(h)[2]?'#ffd98a':'#6f99a5';g.fillRect(dx+dw*.08+16*u,gy-94*u,22*u,24*u);g.fillRect(dx+dw*.08+70*u,gy-94*u,22*u,24*u);g.restore();
  g.strokeStyle='#2c1d19';g.lineWidth=9*u;g.strokeRect(dx,dt,dw,gy-dt+20);
  // pegboard, bench, pennant
  const px=Math.max(10*u,dx-250*u);g.fillStyle='#c99b62';g.fillRect(px,gy-230*u,210*u,92*u);g.strokeStyle='#3a3f45';g.lineCap='round';for(let i=0;i<7;i++){g.lineWidth=(4+i%3*2)*u;const q=px+(20+i*28)*u,l=(34+i*13%30)*u;g.beginPath();g.moveTo(q,gy-216*u);g.lineTo(q,gy-216*u+l);g.stroke();g.beginPath();g.arc(q,gy-216*u+l,5*u,0,7);g.stroke()}
  g.fillStyle='#3b2820';g.fillRect(px-10*u,gy-112*u,236*u,12*u);g.fillRect(px,gy-100*u,10*u,100*u);g.fillRect(px+206*u,gy-100*u,10*u,100*u);g.fillStyle='#b3262e';rr(g,px+24*u,gy-150*u,70*u,38*u,3*u);g.fill();g.fillStyle='#7e171f';g.fillRect(px+24*u,gy-134*u,70*u,3*u);g.fillStyle='#1c7f80';g.fillRect(px+124*u,gy-140*u,26*u,28*u);g.fillStyle='#e8d9a8';g.fillRect(px+158*u,gy-134*u,22*u,22*u);
  g.fillStyle=lin(g,0,gy,0,H,'#8d8a84','#57534f');g.fillRect(0,gy,W,H-gy);g.fillStyle='rgba(20,15,15,.25)';g.beginPath();g.ellipse(mid-60*u,gy+34*u,70*u,8*u,0,0,7);g.fill();
  g.fillStyle='rgba(255,226,150,.16)';g.beginPath();g.moveTo(mid-20*u,34*u);g.lineTo(mid-270*u,gy+30*u);g.lineTo(mid+230*u,gy+30*u);g.fill();g.fillStyle='#1b5e52';g.beginPath();g.moveTo(mid-52*u,44*u);g.quadraticCurveTo(mid-20*u,2*u,mid+12*u,44*u);g.fill();g.fillStyle='#fff3c0';g.beginPath();g.arc(mid-20*u,45*u,9*u,0,Math.PI);g.fill();g.fillStyle='#222';g.fillRect(mid-21*u,0,2*u,20*u);
  if(cars[1])car(cars[1].c,mid+330*u,gy+4*u,.62*u);if(cars[0])car(cars[0].c,mid-10*u,gy+30*u,1.14*u);
  else{g.fillStyle='#fff3d2';g.font=`600 ${22*u}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.fillText('An empty bay. The Courier has cars for sale.',mid-10*u,gy+20*u)}
  return}
 const hz=gy-46*u,[,b,night]=sky(g,W,hz,h);hills(g,W,hz,[mix(b,'#3a5a70',.35),mix(b,'#274a4c',.6),mix(b,'#16332f',.82)],46*u);
 for(let i=0;i<W/(70*u);i++)pine(g,(i*70+(i*37)%40)*u,hz+8*u,(70+(i*53)%50)*u,mix('#2c5a4b',b,night?.08:.25));
 const dark=night?.45:0,C=c=>mix(c,'#141a33',dark);
 g.fillStyle=lin(g,0,hz,0,H,C('#8d8674'),C('#4b4a50'));g.fillRect(0,hz,W,H-hz);g.fillStyle=C('#cfc6ae');g.fillRect(0,hz,W,9*u);
 const lit=night?'#ffe2a0':C('#7fb3bb');
 if(place==='street'){for(let i=-2;i<3;i++){const x=mid+i*190*u,ww=170*u,hh=(120+((i+2)*37)%50)*u,col=C(['#b2554b','#d9c493','#4f8f8f','#c9804d','#e5dcc4'][i+2]);g.fillStyle=col;g.fillRect(x-ww/2,hz-hh,ww,hh);g.fillStyle=mix(col,'#000000',.25);g.fillRect(x-ww/2-4*u,hz-hh-9*u,ww+8*u,11*u);g.fillStyle=lit;g.fillRect(x-66*u,hz-56*u,56*u,42*u);g.fillRect(x+28*u,hz-56*u,38*u,42*u);g.fillStyle=mix(col,'#000000',.45);g.fillRect(x-4*u,hz-60*u,26*u,60*u);for(let k=0;k<3;k++){g.fillStyle=lit;g.fillRect(x+(-58+k*46)*u,hz-hh+16*u,22*u,26*u)}for(let k=0;k<8;k++){g.fillStyle=C(k%2?'#f2ead6':'#c3202c');g.fillRect(x-68*u+k*17*u,hz-72*u,17*u,14*u)}}}
 if(place==='shop'){const w=Math.min(W*.86,560*u),x=mid-w/2;g.fillStyle=C('#d6503c');g.fillRect(x,hz-190*u,w,190*u);g.fillStyle=C('#f3ead2');g.fillRect(x,hz-196*u,w,64*u);neon(g,'Ruckert Speed Shop',mid,hz-164*u,40*u,'#c3202c',night);for(let k=0;k<3;k++){const q=x+w*(.05+k*.32),ww=w*.26;g.fillStyle=lit;g.fillRect(q,hz-118*u,ww,96*u);g.fillStyle='rgba(30,30,40,.75)';if(k===1){g.fillRect(q+ww*.25,hz-60*u,ww*.5,38*u);g.fillRect(q+ww*.18,hz-74*u,ww*.24,14*u);g.fillRect(q+ww*.58,hz-74*u,ww*.24,14*u)}else for(let j=0;j<3;j++){g.beginPath();g.arc(q+ww*(.22+j*.28),hz-40*u,17*u,0,7);g.fill()}g.strokeStyle=C('#f3ead2');g.lineWidth=5*u;g.strokeRect(q,hz-118*u,ww,96*u)}}
 if(place==='station'){const w=Math.min(W*.5,300*u),x=mid-w*.1;g.fillStyle=C('#f1ede0');g.fillRect(x,hz-130*u,w,130*u);g.fillStyle=C('#148a86');g.fillRect(x,hz-130*u,w,22*u);g.fillRect(x,hz-26*u,w,6*u);g.fillStyle=lit;g.fillRect(x+14*u,hz-92*u,w*.35,58*u);g.fillStyle=C('#8d9a9d');g.fillRect(x+w*.5,hz-94*u,w*.42,94*u);
  g.fillStyle=C('#f1ede0');g.beginPath();g.moveTo(mid-300*u,hz-176*u);g.lineTo(x+40*u,hz-160*u);g.lineTo(x+40*u,hz-146*u);g.lineTo(mid-300*u,hz-158*u);g.fill();g.fillStyle=C('#c3202c');g.beginPath();g.moveTo(mid-300*u,hz-160*u);g.lineTo(x+40*u,hz-148*u);g.lineTo(x+40*u,hz-142*u);g.lineTo(mid-300*u,hz-153*u);g.fill();g.fillStyle=C('#c9cdc8');g.fillRect(mid-240*u,hz-156*u,9*u,170*u);
  for(const k of[-190,-130]){g.fillStyle=C('#c3202c');rr(g,mid+k*u,hz-70*u,36*u,82*u,5*u);g.fill();g.fillStyle='#f6f2df';g.fillRect(mid+(k+6)*u,hz-60*u,24*u,18*u);g.beginPath();g.arc(mid+(k+18)*u,hz-86*u,14*u,0,7);g.fill()}
  g.fillStyle=C('#c9cdc8');g.fillRect(mid+290*u,hz-230*u,8*u,240*u);g.fillStyle=C('#148a86');g.beginPath();g.arc(mid+294*u,hz-232*u,50*u,0,7);g.fill();neon(g,'Pronghorn',mid+294*u,hz-232*u,23*u,'#fff6df',night)}
 if(place==='drivein'){const w=Math.min(W*.8,520*u),x=mid-w/2;g.fillStyle=C('#e9f0ea');g.fillRect(x+w*.24,hz-104*u,w*.52,104*u);g.fillStyle=night?'#ffe7b0':C('#8cc4c8');g.fillRect(x+w*.27,hz-88*u,w*.46,54*u);g.fillStyle='#3a2a35';for(let i=0;i<4;i++){const q=x+w*(.33+i*.1);g.beginPath();g.arc(q,hz-62*u,8*u,0,7);g.fill();g.fillRect(q-10*u,hz-54*u,20*u,20*u)}
  for(let i=0;i<9;i++){g.fillStyle=C(i%2?'#f6efdc':'#1ba3a0');g.beginPath();g.moveTo(x+w*i/9,hz-118*u);g.lineTo(x+w*(i+1)/9,hz-118*u);g.lineTo(x+w*(i+1)/9,hz-100*u);g.arc(x+w*(i+.5)/9,hz-100*u,w/18,0,Math.PI);g.fill()}
  g.fillStyle=C('#c9cdc8');for(const k of[.03,.97])g.fillRect(x+w*k-3*u,hz-116*u,6*u,126*u);if(!o.nosign){g.fillStyle=C('#c3202c');g.beginPath();g.moveTo(mid-170*u,hz-212*u);g.lineTo(mid+190*u,hz-226*u);g.lineTo(mid+160*u,hz-146*u);g.lineTo(mid-150*u,hz-136*u);g.fill();neon(g,'Starlite Griddle',mid+4*u,hz-180*u,50*u,'#ffdf8a',1);
  g.fillStyle=night?'#fff0b8':'#f3e6bd';for(let i=0;i<14;i++){g.beginPath();g.arc(mid+(-156+i*25)*u,hz-(217+i*1)*u,3.4*u,0,7);g.fill()}}
  if(night){g.fillStyle='rgba(255,170,120,.1)';g.fillRect(0,hz,W,H-hz)}}
 const s=.82*u;if(cars[1]){car(cars[1].c,mid+W*.23,gy+4*u,s*Math.min(1,W/(820*u)),1);if(cars[0])car(cars[0].c,mid-W*.2,gy+44*u,s*Math.min(1,W/(800*u)))}else if(cars[0])car(cars[0].c,mid,gy+38*u,s*1.1)}
