// node test/run.js: loads the real game scripts and checks content, rules and balance.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),d=__dirname+'/../js/';
const x=vm.createContext({console,Math,Date});
vm.runInContext(fs.readFileSync(d+'data.js','utf8')+fs.readFileSync(d+'physics.js','utf8')+';globalThis.A={ENGINES,PARTS,MODELS,RIVALS,makeCar,rivalCar,quarter,specOf,issues,fits,carValue,ideal,setPart,newEngine}',x);
const A=x.A;
for(const m in A.MODELS){const c=A.makeCar(m);assert.equal(A.issues(c).length,0,m);const q=A.quarter(c);console.log('stock',m.padEnd(10),Math.round(A.specOf(c).hp)+'hp',q.t.toFixed(2),q.mph.toFixed(0)+'mph','0-60',q.t60.toFixed(1),'$'+A.carValue(c))}
const ets=[];
for(const R of A.RIVALS){const c=A.rivalCar(R);assert.equal(A.issues(c).length,0,R.id+' '+A.issues(c));assert.equal(A.fits(c,{eng:1,id:R.e}),'',R.id);const q=A.quarter(c,R.sk);ets.push(q.t);console.log('rival',R.id.padEnd(9),Math.round(A.specOf(c).hp)+'hp',q.t.toFixed(2),q.mph.toFixed(0)+'mph','$'+A.carValue(c))}
assert(ets.at(-1)<ets[0]-2,'ladder should get faster');
const t=A.makeCar('tudor',{wear:.1,tuned:1}),a=A.quarter(t).t;t.tune.tm+=10;assert(A.quarter(t).t>a,'bad timing must be slower');
const s=A.makeCar('tudor',{wear:.1});A.setPart(s,{id:'c4',wear:0});assert(A.issues(s).length===1,'mismatched carb must be caught');
assert(A.fits(s,{eng:1,id:'w444'}),'wrong make must not fit');
console.log('ok');
