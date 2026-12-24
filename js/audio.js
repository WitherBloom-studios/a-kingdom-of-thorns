/* Audio: original synthesised score. Web Audio when available, plain <audio> when opened straight from a folder. */
const Sound=(()=>{
let ctx=null,gM,gA,gS,unlocked=false,vol={music:.6,amb:.5,sfx:.8},mute=false;const buf={},cur={music:null,amb:null},want={music:null,amb:null};
const src=n=>(window.ASSETS&&ASSETS['audio/'+n+'.mp3'])||'audio/'+n+'.mp3';
const direct=location.protocol==='file:'&&!window.ASSETS&&!window.SYNTH;
const apply=()=>{if(gM){const t=ctx.currentTime;gM.gain.setTargetAtTime(mute?0:vol.music,t,.1);gA.gain.setTargetAtTime(mute?0:vol.amb*.8,t,.1);gS.gain.setTargetAtTime(mute?0:vol.sfx,t,.05);}for(const k of['music','amb'])if(cur[k]&&cur[k].el)cur[k].el.volume=mute?0:vol[k]*.9;};
function init(){if(unlocked)return;unlocked=true;if(!direct){try{ctx=new(window.AudioContext||window.webkitAudioContext)();gM=ctx.createGain();gA=ctx.createGain();gS=ctx.createGain();[gM,gA,gS].forEach(g=>{g.gain.value=0;g.connect(ctx.destination);});apply();ctx.resume();}catch(e){ctx=null;}}
 for(const k of['music','amb']){const w=want[k];want[k]=null;if(w)loop(k,w);}}
async function load(n){if(buf[n])return buf[n];if(window.SYNTH)return buf[n]=await SYNTH(ctx,n);const s=src(n);let ab;if(s.startsWith('data:')){const b=atob(s.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);ab=u.buffer;}else ab=await(await fetch(s)).arrayBuffer();
 const d=await new Promise((r,j)=>ctx.decodeAudioData(ab,r,j));if(!n.startsWith('sfx')){const ks=Object.keys(buf).filter(k=>!k.startsWith('sfx'));if(ks.length>4)delete buf[ks[0]];}buf[n]=d;return d;}
async function loop(k,n){if(want[k]===n)return;want[k]=n;if(!unlocked)return;const old=cur[k];cur[k]=null;
 if(old){if(old.g){old.g.gain.setTargetAtTime(0,ctx.currentTime,.7);setTimeout(()=>{try{old.s.stop();}catch(e){}},3600);}else{let v=old.el.volume;const t=setInterval(()=>{v-=.06;if(v<=0){old.el.pause();clearInterval(t);}else old.el.volume=v;},60);}}
 if(!n)return;const f=k==='amb'?'amb_'+n:n;
 if(ctx){try{const b=await load(f);if(want[k]!==n)return;const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;s.loop=true;if(!window.SYNTH){s.loopStart=.125;s.loopEnd=Math.max(1,b.duration-.1);}g.gain.value=0;g.gain.setTargetAtTime(1,ctx.currentTime,1.1);s.connect(g);g.connect(k==='music'?gM:gA);s.start(0,.125);cur[k]={s,g};}catch(e){}}
 else{const el=new Audio(src(f));el.loop=true;el.volume=mute?0:vol[k]*.9;el.play().catch(()=>{});cur[k]={el};}}
async function sfx(n){if(!unlocked||mute||!n)return;if(ctx){try{const b=await load('sfx_'+n);const s=ctx.createBufferSource();s.buffer=b;s.connect(gS);s.start();}catch(e){}}else{const el=new Audio(src('sfx_'+n));el.volume=vol.sfx;el.play().catch(()=>{});}}
document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():ctx.resume();else for(const k of['music','amb'])if(cur[k]&&cur[k].el)document.hidden?cur[k].el.pause():cur[k].el.play().catch(()=>{});});
return {init,music:n=>loop('music',n),amb:n=>loop('amb',n==='none'?null:n),sfx,set(v,m){Object.assign(vol,v);mute=m;apply();},get state(){return {ctx:ctx&&ctx.state,want,playing:!!cur.music};}};
})();
