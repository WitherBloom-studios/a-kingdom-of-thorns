/* Painted people. Everyone in the cast is an image in art/cast; the heroine is layered and recoloured here to match the player's choices. */
const Photo=(()=>{
const W=640,H=1176,CX=320,NY=374,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const im={},load=n=>im[n]||(im[n]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='data:image/webp;base64,'+HART[n];}));
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const px=(i,w,h)=>{const c=cv(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);return [c,x,x.getImageData(0,0,w,h)];};
const HX={neutral:0,smile:1,joy:1,smirk:1,tender:1,blush:1,seductive:1,closed:1,angry:2,furious:2,determined:2,suspicious:2,cry:3,pain:3,sad:4,afraid:4,shock:4};
const STY={waves:'waves',straight:'waves',halfup:'waves',braid:'braid',braids:'braid',updo:'updo',bob:'updo',curls:'curls'};
/* 256-step ramps */
function hairRamp(h,lo,hi){const a=rgb(h[0]),b=rgb(h[1]),warm=a[0]-a[2]>40&&a[0]>150?1:0,st=[[0,mix(a.map(v=>v*.2),[52,28,18],warm*.8)],[.36,mix(a.map(v=>v*.72),[150,100,58],warm*.6)],[.62,mix(a,b,.22)],[1,mix(a,b,.82)]],T=new Uint8ClampedArray(768);for(let i=0;i<256;i++){const t=Math.max(0,Math.min(1,(i-lo)/(hi-lo)));let k=0;while(k<2&&t>st[k+1][0])k++;const c=mix(st[k][1],st[k+1][1],(t-st[k][0])/(st[k+1][0]-st[k][0]));for(let j=0;j<3;j++)T[i*3+j]=c[j];}return T;}
const REF=[228,190,172];
function skinRamp(hex){const s=rgb(hex),l=(s[0]*.3+s[1]*.59+s[2]*.11)/255,T=new Uint8ClampedArray(768);for(let j=0;j<3;j++){const k=s[j]/REF[j];for(let i=0;i<256;i++){const v=i*k,hl=l<.6?Math.max(0,i-214)*(.6-l)*1.5:0;T[i*3+j]=v+hl;}}return T;}
function recolor(d,m,S,Hr,eye){const p=d.data,q=m.data,e=eye&&rgb(eye);for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const s=q[i+1],h=q[i],ir=q[i+2];if(!(s|h|ir))continue;let r=p[i],g=p[i+1],b=p[i+2];const L=(r*77+g*150+b*29)>>8;
  if(h>6){const t=Math.min(1,h/150),u=1-t;const sr=S[r*3],sg=S[g*3+1],sb=S[b*3+2];r=Hr[L*3]*t+sr*u;g=Hr[L*3+1]*t+sg*u;b=Hr[L*3+2]*t+sb*u;}
  else if(s>6){const t=s/255;r+=(S[r*3]-r)*t;g+=(S[g*3+1]-g)*t;b+=(S[b*3+2]-b)*t;}
  if(ir>10&&e){const t=ir/255,k=L/122;r+=(Math.min(255,e[0]*k)-r)*t;g+=(Math.min(255,e[1]*k)-g)*t;b+=(Math.min(255,e[2]*k)-b)*t;}
  p[i]=r;p[i+1]=g;p[i+2]=b;}return d;}
/* ---------- jewellery ---------- */
const ball=(x,X,Y,R,a,b,c)=>{const g=x.createRadialGradient(X-R*.35,Y-R*.4,R*.05,X,Y,R);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(1,c);x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,7);x.fill();};
function chain(x,y0,y1,w,c){x.save();x.shadowColor='rgba(40,10,10,.5)';x.shadowBlur=4;x.shadowOffsetY=3;[[c[0],3.4],[c[1],1.6]].forEach(q=>{x.strokeStyle=q[0];x.lineWidth=q[1];x.setLineDash([4,1.6]);x.beginPath();x.moveTo(CX-w,y0);x.quadraticCurveTo(CX-w*.62,y1-14,CX,y1);x.quadraticCurveTo(CX+w*.62,y1-14,CX+w,y0);x.stroke();});x.restore();}
function necklace(x,n){if(n==='pearls'){x.save();x.shadowColor='rgba(40,10,10,.55)';x.shadowBlur=4;x.shadowOffsetY=3;for(let i=0;i<=22;i++){const t=i/22*2-1,X=CX+t*70,Y=NY+50+Math.sqrt(1-t*t*.98)*52;ball(x,X,Y,5.4-Math.abs(t)*1.4,'#ffffff','#f3e6dc','#a08a8c');}x.restore();}
 else if(n==='choker'){const g=x.createLinearGradient(CX-56,0,CX+56,0);g.addColorStop(0,'#0c060c');g.addColorStop(.35,'#3a2030');g.addColorStop(.6,'#2a1522');g.addColorStop(1,'#080408');x.strokeStyle=g;x.lineWidth=15;x.beginPath();x.moveTo(CX-68,NY+42);x.quadraticCurveTo(CX,NY+64,CX+68,NY+42);x.stroke();x.strokeStyle='rgba(200,150,100,.7)';x.lineWidth=1.2;[-7,7].forEach(o=>{x.beginPath();x.moveTo(CX-68,NY+42+o);x.quadraticCurveTo(CX,NY+64+o,CX+68,NY+42+o);x.stroke();});ball(x,CX,NY+58,9,'#fff0d0','#c89a4a','#5a3a14');ball(x,CX,NY+58,6.4,'#ffb0b8','#c01838','#40040e');}
 else if(n==='pendant'){chain(x,NY+44,NY+128,58,['#5a6068','#e8eef4']);x.save();x.shadowColor='rgba(30,10,20,.6)';x.shadowBlur=6;x.shadowOffsetY=4;const Y=NY+146,g=x.createRadialGradient(CX-4,Y-6,1,CX,Y,18);g.addColorStop(0,'#f0fffc');g.addColorStop(.4,'#5fc8c4');g.addColorStop(1,'#0f4a5c');x.fillStyle=g;x.beginPath();x.moveTo(CX,Y-20);x.bezierCurveTo(CX+17,Y-2,CX+13,Y+16,CX,Y+16);x.bezierCurveTo(CX-13,Y+16,CX-17,Y-2,CX,Y-20);x.fill();x.strokeStyle='#dfe8ee';x.lineWidth=1.8;x.stroke();x.restore();}
 else if(n==='ring'){chain(x,NY+44,NY+124,56,['#7a5420','#ffe2a0']);x.save();x.shadowColor='rgba(30,10,20,.6)';x.shadowBlur=5;x.shadowOffsetY=3;x.strokeStyle='#8a5e22';x.lineWidth=5;x.beginPath();x.arc(CX,NY+134,10,0,7);x.stroke();x.strokeStyle='#ffe09a';x.lineWidth=2;x.beginPath();x.arc(CX-.6,NY+133.4,10,0,7);x.stroke();ball(x,CX,NY+146,5.5,'#ffc0c8','#c8203c','#4a0612');x.restore();}}
async function jewels(x,n,crown){if(n==='pins'||n==='wreath'){const pts=n==='pins'?[[236,92,25,0],[214,122,20,1],[256,66,18,1],[204,150,13,0]]:[];if(n==='wreath')for(let i=0;i<11;i++){const a=Math.PI*(1.06+i*.088);pts.push([CX+Math.cos(a)*122,152+Math.sin(a)*112,i%3===1?21:17,[2,3,4,5,0][i%5]]);}
   x.save();if(n==='wreath'){x.strokeStyle='#3a4a22';x.lineWidth=6;x.beginPath();x.ellipse(CX,152,122,112,0,Math.PI*1.04,Math.PI*1.96);x.stroke();for(let i=0;i<34;i++){const a=Math.PI*(1.04+i*.0275),r=i%2?14:-10,X=CX+Math.cos(a)*(122+r),Y=152+Math.sin(a)*(112+r);x.save();x.translate(X,Y);x.rotate(a+(i%2?.7:2.4));x.fillStyle=['#4d6a2c','#6f8a3c','#38521f'][i%3];x.beginPath();x.ellipse(0,0,9,3.6,0,0,7);x.fill();x.restore();}}
   x.shadowColor='rgba(20,4,14,.6)';x.shadowBlur=6;x.shadowOffsetY=3;for(const[i,q]of pts.entries()){const f=await load('f_'+q[3]);if(!f)continue;x.save();x.translate(q[0],q[1]);x.rotate(i*1.3);x.drawImage(f,-q[2],-q[2],q[2]*2,q[2]*2);x.restore();}x.restore();}
 if(n==='circlet'||n==='thorn'){const gold=n==='thorn',Y=gold?84:112,g=x.createLinearGradient(200,0,440,0);(gold?['#6a4412','#ffe6a4','#b07a2a','#fff0c0','#6a4412']:['#6a7480','#ffffff','#9aa6b4','#ffffff','#6a7480']).forEach((c,i)=>g.addColorStop(i/4,c));x.save();x.shadowColor='rgba(20,4,10,.7)';x.shadowBlur=7;x.shadowOffsetY=4;x.strokeStyle=g;x.lineCap='round';
   if(gold){const at=t=>[CX+t*108,Y+16-Math.sqrt(1-t*t*.8)*30];for(let i=0;i<13;i++){const t=i/6-1,[X,Q]=at(t),h=(i%2?26:48)*(1-Math.abs(t)*.25)+(i===6?16:0),l=t*16+(i%3-1)*5;x.fillStyle=g;x.beginPath();x.moveTo(X-5,Q+3);x.quadraticCurveTo(X-2+l*.2,Q-h*.5,X+l,Q-h);x.quadraticCurveTo(X+4+l*.2,Q-h*.4,X+5,Q+3);x.fill();}
    [0,1].forEach(k=>{x.lineWidth=5;x.beginPath();for(let i=0;i<=40;i++){const t=i/20-1,[X,Q]=at(t),o=Math.sin(i*.8+k*3.14)*5;i?x.lineTo(X,Q+o):x.moveTo(X,Q+o);}x.stroke();});for(const t of[-.62,0,.62]){const[X,Q]=at(t);ball(x,X,Q+1,t?5.5:8,'#ffc0c8','#c01838','#40040e');}}
   else{x.lineWidth=3.4;x.beginPath();x.moveTo(228,Y-8);x.quadraticCurveTo(CX-30,Y+2,CX,Y+18);x.quadraticCurveTo(CX+30,Y+2,412,Y-8);x.stroke();x.lineWidth=1.8;x.beginPath();x.moveTo(240,Y-14);x.quadraticCurveTo(CX,Y-6,400,Y-14);x.stroke();ball(x,CX,Y+22,7,'#ffffff','#a8d4f4','#2a4a7a');[-44,44].forEach(o=>ball(x,CX+o,Y+1,3.6,'#ffffff','#c8e0f4','#4a6a8a'));}
   x.restore();}}
function freckle(x){let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;x.save();x.globalCompositeOperation='multiply';for(let i=0;i<74;i++){const k=i%2?1:-1,X=CX+k*(8+R()*62),Y=212+R()*38-Math.abs(X-CX)*.06;x.fillStyle=`rgba(150,84,56,${.22+R()*.34})`;x.beginPath();x.ellipse(X,Y,.9+R()*1.2,.8+R()*.8,R()*3,0,7);x.fill();}x.restore();}
/* ---------- the heroine ---------- */
const cache=new Map();
function hero(a,outfit,ex,noc){a=a||{};const st=STY[a.style]||'waves',e=HX[ex]??0,crown=noc?'':outfit==='crown'?'thorn':(a.crown&&a.crown!=='none'?a.crown:''),key=[st,e,outfit,a.skin??1,a.hair??1,a.eye??2,a.freckles?1:0,a.acc||'',crown].join('|');
 if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v;}
 const p=(async()=>{const[b,bm,h,hm]=await Promise.all([load('b_'+outfit),load('b_'+outfit+'_m'),load(st+'_'+e),load(st+'_'+e+'_m')]);const S=skinRamp(HERO.skins[a.skin??1]),R=hairRamp(HERO.hairs[a.hair??1],22,178);
  const o=cv(W,H),x=o.getContext('2d');const[c1,x1,d1]=px(b,W,H),m1=px(bm,W,H)[2];x1.putImageData(recolor(d1,m1,S,R),0,0);
  if(a.acc&&a.acc!=='none'&&!['travel','armor'].includes(outfit)){const n=cv(W,H),y=n.getContext('2d');necklace(y,a.acc);const k=cv(W,H),z=k.getContext('2d'),md=z.createImageData(W,H);for(let i=0;i<md.data.length;i+=4)md.data[i+3]=m1.data[i+1];z.putImageData(md,0,0);y.globalCompositeOperation='destination-in';y.drawImage(k,0,0);x.drawImage(c1,0,0);x.drawImage(n,0,0);}else x.drawImage(c1,0,0);
  const[c2,x2,d2]=px(h,W,H),m2=px(hm,W,H)[2];x2.putImageData(recolor(d2,m2,S,R,HERO.eyes[a.eye??2]),0,0);if(a.freckles){x2.save();x2.translate(0,36);freckle(x2);x2.restore();}
  /* a soft shadow where hair falls over the shoulders */x.save();x.globalCompositeOperation='source-atop';x.shadowColor='rgba(30,6,16,.5)';x.shadowBlur=14;x.shadowOffsetY=8;x.drawImage(c2,0,0);x.restore();x.drawImage(c2,0,0);x.save();x.translate(0,36);await jewels(x,crown);x.restore();return o;})();
 cache.set(key,p);if(cache.size>16)cache.delete(cache.keys().next().value);return p;}
const kc=new Map();
function kiss(li,a){a=a||{};const key=[li,a.skin??1,a.hair??1].join('|');if(kc.has(key))return kc.get(key);const p=(async()=>{const[i,m]=await Promise.all([load('k_'+li),load('k_'+li+'_m')]),w=i.width,h=i.height,[c,x,d]=px(i,w,h),q=px(m,w,h)[2];x.putImageData(recolor(d,q,skinRamp(HERO.skins[a.skin??1]),hairRamp(HERO.hairs[a.hair??1],10,150)),0,0);return c;})();kc.set(key,p);if(kc.size>4)kc.delete(kc.keys().next().value);return p;}
/* canvases marked data-ph paint themselves when they appear */
function fill(c){let o;try{o=JSON.parse(c.dataset.ph);}catch(e){return;}c.removeAttribute('data-ph');(o.k?kiss(o.k,o.h):hero(o.h,o.o,o.e,o.n)).then(s=>{const ch=o.k?s.height:(o.c||H);c.width=s.width;c.height=ch;c.getContext('2d').drawImage(s,0,0);c.classList.add('rdy');});}
new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.matches('canvas[data-ph]'))fill(n);n.querySelectorAll&&n.querySelectorAll('canvas[data-ph]').forEach(fill);}))).observe(document.documentElement,{childList:true,subtree:true});
const att=o=>JSON.stringify(o).replace(/&/g,'&amp;').replace(/'/g,'&#39;');
const you=(h,o,e,cls='',crop=0,n=0)=>`<canvas class="${cls}" width="${W}" height="${crop||H}" data-ph='${att({h,o,e,c:crop,n})}'></canvas>`;
const kissEl=(li,h)=>`<canvas class="kiss" width="1280" height="960" data-ph='${att({k:li,h})}'></canvas>`;
/* ---------- everyone else ---------- */
const u=n=>(window.ASSETS&&ASSETS[`art/cast/${n}.webp`])||`art/cast/${n}.webp`;
const six={neutral:0,suspicious:0,determined:0,smile:1,joy:1,smirk:1,tender:2,blush:2,seductive:2,closed:2,angry:3,furious:3,sad:4,cry:4,pain:4,shock:5,afraid:5},
 four={neutral:0,suspicious:0,determined:0,shock:0,afraid:3,smile:1,joy:1,smirk:1,tender:1,blush:1,seductive:1,closed:1,angry:2,furious:2,sad:3,cry:3,pain:3},
 low=new Set(['angry','furious','sad','cry','pain','shock','afraid','determined','suspicious']);
function cast(k,ex,look){const li={auren:six,idris:six,torrin:four,soren:four}[k];
 if(li){const own=li===four,i=li[ex]??0;if(look==='mask')return u(own?`${k}_mask${i===1?1:0}`:k+'_mask');if(look==='loose')return u(own?`${k}_loose${i}`:k+'_loose');return u(k+'_'+i);}
 if(k==='oriel')return u(look==='veil'?'oriel_veil':['smile','joy','tender','cry','sad'].includes(ex)?'oriel_0':'oriel_1');
 if(k==='guard'||k==='hound')return u(k+'_0');if(k==='linnet')return u(['smile','joy','smirk','tender','neutral'].includes(ex)?'linnet_0':'linnet_1');
 if(['ilvane','ignatia','celandine'].includes(k))return u(k+'_'+(low.has(ex)&&ex!=='suspicious'?1:0));
 return u(k+'_'+(low.has(ex)&&!(k==='osric'&&ex==='determined')?1:0));}
/* how much of each picture is head, so everyone stands at the same scale */
const SC={auren:1,idris:1.02,torrin:1,soren:1.02,ilvane:1.2,ignatia:1.2,maris:1.18,thessaly:1.2,celandine:1.24,juniper:1.18,hettie:1.2,osric:1.16,tobias:1.16,linnet:1.12,oriel:1.12,guard:1};
const scale=(k,look)=>look==='loose'||look==='mask'?1.12:SC[k]||1.1;
const img=(k,ex,look,cls='')=>`<img class="${cls}" alt="" src="${cast(k,ex,look)}">`;
return {hero,you,kissEl,cast,img,scale,W,H};
})();
