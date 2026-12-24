// Rebuilds the one-file offline version:  node build-single-file.js
const fs=require('fs'),b=f=>fs.readFileSync(f).toString('base64');let h=fs.readFileSync('index.html','utf8');
const A={};for(const f of fs.readdirSync('art/bg'))A['art/bg/'+f]='data:image/webp;base64,'+b('art/bg/'+f);for(const f of fs.readdirSync('art/cast'))A['art/cast/'+f]='data:image/webp;base64,'+b('art/cast/'+f);for(const f of fs.readdirSync('audio'))A['audio/'+f]='data:audio/mpeg;base64,'+b('audio/'+f);
const css=fs.readFileSync('style.css','utf8').replace(/url\((fonts\/[\w-]+\.woff)\)/g,(m,f)=>`url(data:font/woff;base64,${b(f)})`);
h=h.replace('<link rel="stylesheet" href="style.css">',()=>`<style>${css}</style>`).replace(/<link rel="manifest"[^>]*>\n/,'').replace(/icons\/icon-192\.png/g,'data:image/png;base64,'+b('icons/icon-192.png'));
h=h.replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>`<script>${fs.readFileSync(f,'utf8').replace(/<\/script/g,'<\\/script')}</script>`).replace('<div id="game">',()=>`<script>window.ASSETS=${JSON.stringify(A)}</script><div id="game">`);
fs.writeFileSync('A-Kingdom-of-Thorns.html',h);console.log('Built A-Kingdom-of-Thorns.html',(h.length/1e6).toFixed(1)+' MB');
