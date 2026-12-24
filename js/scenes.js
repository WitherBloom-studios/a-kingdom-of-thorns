/* Special scenes, crests and icons. Scenes are composed from the painted cast, and always show the player's own heroine. */
const Scenes=(()=>{
const bgU=n=>`url('${(window.ASSETS&&ASSETS['art/bg/'+n+'.webp'])||'art/bg/'+n+'.webp'}')`;
/* x: sideways, h: height, y: lift (all as a share of the scene unit), r: tilt */
const fig=(inner,o={})=>`<div class="fg" style="--x:${o.x||0};--h:${o.h||1};--y:${o.y||0};--r:${o.r||0}deg;${o.f?`filter:${o.f};`:''}${`z-index:${o.z||2};`}"><div${o.flip?' class="fl"':''}>${inner}</div></div>`;
const who=(k,ex,look,o={})=>fig(Photo.img(k,ex,look),{...o,h:(o.h||1)*Photo.scale(k,look)}),me=(h,o,e,p={})=>fig(Photo.you(h,o,e,'',850,p.nc?1:0),{...p,h:(p.h||1)*1.2});
const glow=(c,a=.6,y=42,s=60)=>`<div class="ly gl" style="background:radial-gradient(circle at 50% ${y}%,${c},transparent ${s}%);opacity:${a}"></div>`,dim=(c,a)=>`<div class="ly" style="background:${c};opacity:${a}"></div>`,wash=(c,a=.5)=>`<div class="ly" style="background:${c};opacity:${a};mix-blend-mode:soft-light;z-index:8"></div>`;
const briar=(n='dungeon')=>`<div class="ly br2" style="background-image:${bgU(n)}"></div>`,bars='<div class="ly bars"><i></i><i></i><i></i></div>',foot='<div class="ly ft"></div>';
const T={auren:'#ffd98a',idris:'#a898ff',torrin:'#ff9a4a',soren:'#bfe6ff'};
const pair=(h,li,look,lx,o,ex,p={})=>glow(T[li],.75)+who(li,lx,look,{x:-.2,h:.98,y:.03,r:p.r??2,z:2})+me(h,o,ex,{x:.19,h:.9,y:-.05,r:p.q??-3,z:3})+wash(T[li],p.w??.45)+foot;
const kiss=li=>(h=>[{auren:'garden',idris:'library',torrin:'springs',soren:'fhall'}[li],Photo.kissEl(li,h)+foot]);
const night=(li,bg)=>(h=>[bg,dim('#140616',.35)+pair(h,li,'loose','tender','silk','tender',{r:5,q:-6,w:.7})]);
const dance=li=>(h=>['ballroom',pair(h,li,'mask','smile',h.gown||{auren:'rose',idris:'midnight',torrin:'flame',soren:'rose'}[li],'blush',{r:-3,q:3})]);
const fall=li=>(h=>['battle',dim('#0c0a1a',.55)+glow(T[li],.4)+me(h,'armor','cry',{x:.14,h:.92,y:.06,r:-9,z:2})+who(li,'sad','',{x:-.17,h:.92,y:-.13,r:-13,z:3,f:'saturate(.62) brightness(.92)'})+wash('#8090d0',.5)+foot]);
const S={
 kiss_auren:kiss('auren'),kiss_idris:kiss('idris'),kiss_torrin:kiss('torrin'),kiss_soren:kiss('soren'),
 night_auren:night('auren','chamber'),night_idris:night('idris','dchamber'),night_torrin:night('torrin','tent'),night_soren:night('soren','fchamber'),
 dance_auren:dance('auren'),dance_idris:dance('idris'),dance_torrin:dance('torrin'),dance_soren:dance('soren'),
 sleep:h=>['edge',glow('#ff9ac0',.7)+who('linnet','closed','',{h:.95,r:-5})+wash('#c070c0',.5)+briar()+foot],
 hound:h=>['forest',dim('#080410',.66)+glow('#a01c34',.45)+who('hound','','',{h:1.12,y:-.02})+foot],
 thessaly:h=>['roots',glow('#ff3a5a',.7)+who('thessaly','smirk','',{h:1.02})+wash('#ff4060',.35)+foot],
 mother:h=>['veils',glow('#f0e0ff',.8)+who('oriel','cry','',{h:1.02})+foot],
 betrayal:h=>['dungeon',dim('#060410',.3)+who('auren','sad','',{x:-.24,h:.92,z:2,f:'brightness(.82)'})+me(h,h.now||'blossom','cry',{x:.25,h:.86,y:-.04,z:2,f:'brightness(.86)'})+bars+wash('#5070c0',.6)+foot],
 osric:h=>['council',dim('#0a0810',.35)+glow('#8fae7a',.5)+who('osric','cry','',{h:1})+briar()+foot],
 temple:h=>['temple',glow('#d8ffc0',.65)+me(h,h.now||'travel','determined',{h:.95})+wash('#a0e0a0',.4)+foot],
 awaken:h=>['heart',glow('#ff7a9a',.95,45,70)+me(h,'armor','determined',{h:1})+wash('#ff80a0',.6)+foot],
 battle:h=>['battle',glow('#ff9a50',.6)+who('torrin','furious','',{x:-.27,h:.6,y:.3,z:1})+who('ignatia','furious','',{x:.27,h:.56,y:.31,z:1})+me(h,'armor','angry',{h:.84,z:3})+wash('#ff8040',.4)+foot],
 crown:h=>['heart',glow('#ffd890',.8)+me(h,'crown','neutral',{h:1.02})+wash('#ffc070',.4)+foot],
 rootbound:h=>['roots',dim('#12030c',.3)+glow('#ff2a4a',.6)+me({...h,eye:9},'crown','neutral',{h:1.02,f:'saturate(.62) contrast(1.05)'})+briar()+wash('#ff2040',.45)+foot],
 ruin:h=>['battle',dim('#12101c',.6)+me(h,'armor','cry',{h:.94,f:'saturate(.7)'})+briar()+wash('#7080b0',.5)+foot],
 council:h=>['council',glow('#fff0c8',.5)+who('idris','smile','',{x:-.2,h:.5,y:.44,z:1})+who('ignatia','smirk','',{x:.21,h:.46,y:.46,z:1})+who('maris','smile','',{x:-.34,h:.48,y:.2,z:2})+who('soren','tender','',{x:.35,h:.52,y:.18,z:2})+me(h,h.now&&h.now!=='armor'?h.now:'blossom','smile',{h:.76,z:4})+foot],
 home:h=>['dawn',glow('#fff0c0',.8)+who('linnet','joy','',{x:-.19,h:.92,z:2})+me(h,'village','joy',{x:.2,h:.88,y:-.03,z:3})+wash('#ffe0a0',.5)+foot],
 gardener:h=>['dawn',glow('#fffae0',.95,42,75)+who('thessaly','tender','',{x:-.2,h:.96,z:2,f:'sepia(.4) saturate(1.25) brightness(1.14)'})+me(h,'blossom','tender',{x:.2,h:.88,y:-.03,z:3})+wash('#fff0b0',.6)+foot],
 love_auren:h=>['dawn',pair(h,'auren','','smile','rose','smile')],love_idris:h=>['dusk',pair(h,'idris','','tender','midnight','smile')],love_torrin:h=>['ember',pair(h,'torrin','','smile','flame','smile')],love_soren:h=>['frost',pair(h,'soren','','smile','frost','smile')],
 fall_auren:fall('auren'),fall_idris:fall('idris'),fall_torrin:fall('torrin'),fall_soren:fall('soren'),
};
function render(name,h){const r=S[name](h||{});return {bg:r[0],svg:`<div class="cgx"><div class="ly cb" style="background-image:${bgU(r[0])}"></div>${r[1]}</div>`};}

/* ---------- crests & icons (48 grid) ---------- */
const ic=(b,c='#e8c877')=>`<svg viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const CR={
 Blossoms:['#f0a0b8',[0,72,144,216,288].map(a=>`<path transform="rotate(${a} 24 24)" d="M24 24C16 18 17 7 24 5C31 7 32 18 24 24Z" fill="#f0a0b8" fill-opacity=".35"/>`).join('')+'<circle cx="24" cy="24" r="3.4" fill="#ffe0a0"/>'],
 Dusk:['#a89af0','<path d="M31 7A18 18 0 1 0 41 31A14 14 0 0 1 31 7Z" fill="#a89af0" fill-opacity=".35"/><path d="M35 14l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#fff"/>'],
 Embers:['#ff8a4a','<path d="M24 4C28 14 38 18 36 31C35 39 29 44 24 44S12 39 12 30C12 24 17 22 18 14C22 17 23 20 22 25C27 20 27 12 24 4Z" fill="#ff8a4a" fill-opacity=".35"/><path d="M24 44c-5-3-5-9 0-14c5 5 5 11 0 14z" fill="#ffd070" fill-opacity=".6"/>'],
 Frost:['#a8dcf4',[0,60,120].map(a=>`<path transform="rotate(${a} 24 24)" d="M24 4V44M24 11l-5-4M24 11l5-4M24 37l-5 4M24 37l5 4"/>`).join('')+'<circle cx="24" cy="24" r="4" fill="#a8dcf4" fill-opacity=".5"/>'],
 Tides:['#5fd0c8','<path d="M5 30C11 30 12 14 24 12C32 11 36 18 31 22C28 24 25 22 26 19M5 38q5-5 10 0t10 0t10 0t9-2M24 12C16 14 18 30 32 30H43" />'],
 Veils:['#c5a8f4','<path d="M5 17C12 11 19 13 24 18C29 13 36 11 43 17C44 29 38 35 31 33C27 32 25 28 24 27C23 28 21 32 17 33C10 35 4 29 5 17Z" fill="#c5a8f4" fill-opacity=".35"/><path d="M12 22q5-4 8 1q-5 4-8-1zM36 22q-5-4-8 1q5 4 8-1z" fill="#1a1030"/>'],
};
const IC={
 heart:['#ff7a94','<path d="M24 41C8 30 5 20 9 13C13 7 21 8 24 15C27 8 35 7 39 13C43 20 40 30 24 41Z" fill="#ff7a94" fill-opacity=".5"/>'],
 trust:['#8fd0e8','<path d="M24 5L40 11V23C40 33 33 40 24 44C15 40 8 33 8 23V11Z" fill="#8fd0e8" fill-opacity=".3"/><path d="M17 24l5 5l9-10"/>'],
 spark:['#ffb35a','<path d="M24 4C28 14 38 18 36 31C35 39 29 44 24 44S12 39 12 30C12 24 17 22 18 14C22 17 23 20 22 25C27 20 27 12 24 4Z" fill="#ffb35a" fill-opacity=".5"/>'],
 ring:['#e8c877','<circle cx="24" cy="29" r="13"/><path d="M18 11h12l4 5l-10 9l-10-9z" fill="#c82a4a"/>'],
 knife:['#d0d8e0','<path d="M39 6C28 10 18 20 14 29l5 5C28 30 37 20 39 6Z" fill="#d0d8e0" fill-opacity=".35"/><path d="M12 27l9 9M15 33L6 42" stroke="#b5764a" stroke-width="4"/>'],
 honey:['#f0b040','<path d="M14 14h20v4c4 3 5 7 5 12c0 8-5 12-15 12S9 38 9 30c0-5 1-9 5-12z" fill="#f0b040" fill-opacity=".4"/><path d="M13 9h22v5H13z"/><path d="M12 28q12 6 24 0"/>'],
 map:['#e0c890','<path d="M5 11l12-4l14 5l12-4v30l-12 4l-14-5l-12 4z" fill="#e0c890" fill-opacity=".25"/><path d="M17 7v30M31 12v30M21 20l3 4l4-6"/>'],
 book:['#c0a8f0','<path d="M24 12C19 8 12 7 5 8v30c7-1 14 0 19 4c5-4 12-5 19-4V8c-7-1-14 0-19 4z" fill="#c0a8f0" fill-opacity=".25"/><path d="M24 12v30"/>'],
 rose:['#f06a8a','<path d="M24 27C14 27 11 18 14 11c4 1 6 0 10-5c4 5 6 6 10 5c3 7 0 16-10 16z" fill="#f06a8a" fill-opacity=".5"/><path d="M24 27v17M24 36c-5 0-8-2-9-6c5 0 8 2 9 6zM19 16q5 5 10 0"/>'],
 key:['#d8b060','<circle cx="15" cy="16" r="9"/><path d="M21 23L40 42M33 35l5-5M28 30l4-4"/>'],
 glass:['#7fd8d0','<path d="M24 5C33 16 38 23 38 30A14 14 0 0 1 10 30C10 23 15 16 24 5Z" fill="#7fd8d0" fill-opacity=".35"/><path d="M17 31a8 8 0 0 0 7 7"/>'],
 shard:['#e8dcff','<path d="M22 4L36 18L28 44L13 30Z" fill="#e8dcff" fill-opacity=".35"/><path d="M22 4l-1 24l7 16M21 28l15-10M21 28l-8 2"/>'],
 crown:['#e8c877','<path d="M7 38h34M8 33L5 14l10 8l9-14l9 14l10-8l-3 19z" fill="#e8c877" fill-opacity=".35"/>'],
 dress:['#f0a0b8','<path d="M17 5l3 6q4 4 8 0l3-6l5 6l-6 9l9 23H9l9-23l-6-9z" fill="#f0a0b8" fill-opacity=".35"/><path d="M18 20h12"/>'],
 bag:['#d8a870','<path d="M10 19h28l3 23H7z" fill="#d8a870" fill-opacity=".3"/><path d="M16 19c0-16 16-16 16 0M20 28h8"/>'],
 gear:['#d8c8e0','<circle cx="24" cy="24" r="7"/><path d="M24 5v7M24 36v7M5 24h7M36 24h7M10.500 10.500l5 5M32.500 32.500l5 5M10.500 37.500l5-5M32.500 15.500l5-5"/>'],
 log:['#d8c8e0','<path d="M9 11h30M9 20h30M9 29h22M9 38h14"/>'],auto:['#d8c8e0','<path d="M12 9l14 15l-14 15zM28 9l14 15l-14 15z"/>'],
 save:['#d8c8e0','<path d="M9 7h25l6 6v28H9z"/><path d="M16 7v11h15V7M15 41V27h18v14"/>'],full:['#d8c8e0','<path d="M7 17V7h10M31 7h10v10M41 31v10H31M17 41H7V31"/>'],sound:['#d8c8e0','<path d="M7 18v12h8l11 9V9L15 18z"/><path d="M32 17q5 7 0 14M37 12q9 12 0 24"/>'],
 mute:['#d8c8e0','<path d="M7 18v12h8l11 9V9L15 18zM33 19l10 10M43 19L33 29"/>'],home:['#d8c8e0','<path d="M6 23L24 7l18 16M11 20v21h26V20M20 41V29h8v12"/>'],film:['#d8c8e0','<path d="M6 9h36v30H6zM6 17h36M6 31h36M15 9v8M24 9v8M33 9v8M15 31v8M24 31v8M33 31v8"/>'],menu:['#f0dcc0','<path d="M8 14h32M8 24h32M8 34h32"/>'],close:['#f0dcc0','<path d="M11 11l26 26M37 11L11 37"/>'],
 fire:['#ff9a6a','<path d="M24 4C28 14 38 18 36 31C35 39 29 44 24 44S12 39 12 30C12 24 17 22 18 14C22 17 23 20 22 25C27 20 27 12 24 4Z"/>'],mask:['#c5a8f4',CR.Veils[1]],
};
const icon=n=>IC[n]?ic(IC[n][1],IC[n][0]):'',crest=n=>ic(CR[n][1],CR[n][0]);
return {render,names:Object.keys(S),icon,crest,CR,IC};
})();
