// Synthesised sound only: engine, tires, clicks, siren, and an original twelve-bar radio loop.
const Snd={ctx:null,on:true,radio:true,
 init(){if(this.ctx)return this.ctx.resume?.();try{const A=this.ctx=new(window.AudioContext||webkitAudioContext)();this.out=A.createGain();this.out.gain.value=this.on?.7:0;this.out.connect(A.destination);
  const n=A.createBuffer(1,A.sampleRate,A.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.noise=n;this.nextBeat=A.currentTime+.2;this.beat=0}catch(e){this.ctx=null}},
 mute(m){this.on=!m;if(this.out)this.out.gain.value=m?0:.7},
 tone(f,d,type='square',v=.08,t=0,f2){if(!this.ctx)return;const A=this.ctx,o=A.createOscillator(),g=A.createGain(),s=A.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(this.out);o.start(s);o.stop(s+d)},
 hiss(d,v,f,t=0){if(!this.ctx)return;const A=this.ctx,b=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain(),s=A.currentTime+t;b.buffer=this.noise;q.type='bandpass';q.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);b.connect(q).connect(g).connect(this.out);b.start(s);b.stop(s+d)},
 click(){this.tone(420,.05,'square',.04)},ratchet(){for(let i=0;i<4;i++)this.hiss(.03,.25,3200,i*.045)},clunk(){this.tone(110,.12,'triangle',.3,0,55);this.hiss(.06,.2,1200)},
 cash(){this.tone(1180,.1,'triangle',.12);this.tone(1570,.35,'triangle',.12,.09)},bad(){this.tone(150,.3,'sawtooth',.08,0,80)},crash(){this.hiss(.6,.9,700);this.hiss(.3,.5,2600,.05);this.tone(80,.4,'triangle',.4,0,30)},
 engine(cyl){if(!this.ctx)return null;const A=this.ctx,g=A.createGain(),lp=A.createBiquadFilter(),sh=A.createWaveShaper(),os=[];const cv=new Float32Array(256);for(let i=0;i<256;i++)cv[i]=Math.tanh((i/128-1)*2.4);sh.curve=cv;lp.type='lowpass';lp.Q.value=2;
  for(const[t,m,v]of[['sawtooth',1,.4],['square',.5,.35],['triangle',.25,.5]]){const o=A.createOscillator(),q=A.createGain();o.type=t;q.gain.value=v;o.connect(q).connect(sh);o.start();os.push([o,m])}
  const nb=A.createBufferSource(),ng=A.createGain(),nf=A.createBiquadFilter();nb.buffer=this.noise;nb.loop=true;nf.type='bandpass';nf.frequency.value=1500;nf.Q.value=3;ng.gain.value=0;nb.connect(nf).connect(ng).connect(this.out);nb.start();
  sh.connect(lp).connect(g).connect(this.out);g.gain.value=0;const S=this;
  return{set(rpm,th,snd,sq){const t=A.currentTime,f=Math.max(12,rpm/60*cyl/2);os.forEach(([o,m])=>o.frequency.setTargetAtTime(f*m,t,.02));lp.frequency.setTargetAtTime(220+rpm*.12+th*700+snd*500,t,.03);g.gain.setTargetAtTime(rpm<100?0:.07+th*.09+snd*.05,t,.04);ng.gain.setTargetAtTime(sq*.3,t,.04)},
   stop(){g.gain.setTargetAtTime(0,A.currentTime,.05);ng.gain.value=0;setTimeout(()=>{os.forEach(o=>o[0].stop());nb.stop();g.disconnect()},400)}}},
 tick(play){ // walking bass, brushed backbeat and a tremolo guitar line written for this game
  if(!this.ctx||!this.radio||!play){if(this.ctx)this.nextBeat=Math.max(this.nextBeat||0,this.ctx.currentTime+.1);return}
  const A=this.ctx,L=.21,prog=[0,0,5,0,5,5,0,0,7,5,0,7],walk=[0,4,7,9,10,9,7,4],lead=[0,null,3,4,7,null,9,null,7,4,null,0,null,null,3,null];
  while(this.nextBeat<A.currentTime+.35){const t=this.nextBeat-A.currentTime,b=this.beat,bar=prog[(b>>3)%12],e=b%8;
   this.tone(55*2**((bar+walk[e])/12),.24,'triangle',.13,t);if(e%4===2)this.hiss(.09,.13,1800,t);this.hiss(.03,.05,7000,t);
   const l=lead[(b+(b>>4)*3)%16];if((b>>5)%3!==2&&l!==null)this.tone(330*2**((bar+l-12*(bar>4))/12),.3,'triangle',.05,t);
   this.beat=(b+1)%384;this.nextBeat+=e%2?L*.86:L*1.14}}
};
