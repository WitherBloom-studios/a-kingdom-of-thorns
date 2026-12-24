/* Story engine: compiles the script files and runs them. */
const Engine=(()=>{
const LIS=['auren','idris','torrin','soren'];
const EXTRA={anon:['???','#d8a0a8'],voice:['A voice','#e8b8c8'],ysmay:['Ysmay','#b8e0a0']};
let prog=[],labels={},chapters=[];
function compile(){
  prog=[];labels={};chapters=[];
  const src=STORY.join('\n').split('\n');const stack=[];
  src.forEach((raw,ln)=>{const s=raw.trim();if(!s)return;const add=o=>{o.ln=ln+1;prog.push(o);return prog.length-1;};let m;
    if(m=s.match(/^@chapter (.+)$/)){const [n,title,art,arc,intro]=m[1].split('|');chapters.push({n:+n,title,art,arc,intro,pc:prog.length});add({op:'chapter',n:+n});}
    else if(m=s.match(/^@if (.+)$/)){stack.push({i:add({op:'if',c:m[1]}),ends:[]});}
    else if(s==='@else'){const t=stack[stack.length-1];t.ends.push(add({op:'jmp'}));prog[t.i].to=prog.length;t.i=-1;}
    else if(s==='@end'){const t=stack.pop();if(!t)throw Error('stray @end line '+(ln+1));if(t.i>=0)prog[t.i].to=prog.length;t.ends.forEach(e=>prog[e].to=prog.length);}
    else if(m=s.match(/^== (\w+)$/)){if(labels[m[1]]!=null)throw Error('dup label '+m[1]);labels[m[1]]=prog.length;}
    else if(m=s.match(/^-> ([\w{}]+)$/))add({op:'goto',l:m[1]});
    else if(m=s.match(/^\? (.*)$/))add({op:'choice',q:m[1],o:[]});
    else if(m=s.match(/^\* (.+)$/)){const p=prog[prog.length-1];if(p.op!=='choice')throw Error('option without prompt '+(ln+1));let t=m[1],o={};const g=t.match(/ -> ([\w{}]+)$/);if(g){o.to=g[1];t=t.slice(0,g.index);}const e=t.match(/ \{([^{}]*)\}$/);if(e){o.fx=e[1];t=t.slice(0,e.index);}const c=t.match(/ \[([^\]]+)\]$/);if(c){o.c=c[1];t=t.slice(0,c.index);}o.t=t.trim();p.o.push(o);}
    else if(m=s.match(/^@(\w+) ?(.*)$/))add({op:m[1],a:m[2]});
    else if(m=s.match(/^> (.*)$/))add({op:'say',k:'think',t:m[1]});
    else if((m=s.match(/^([a-z]+)(?:\((\w+)\))?: (.*)$/))&&(m[1]==='you'||m[1]==='top'||m[1]==='love'||CAST[m[1]]||EXTRA[m[1]]))add({op:'say',k:m[1],ex:m[2],t:m[3]});
    else add({op:'say',k:'narr',t:s});});
  if(stack.length)throw Error('unclosed @if');
}
const fresh=hero=>({v:1,pc:0,ch:1,hero:{name:'Wren',skin:1,hair:1,eye:2,style:'waves',face:'oval',acc:'none',crown:'none',...hero},outfit:'village',owned:['village'],love:'none',
  rel:Object.fromEntries(Object.keys(CAST).map(k=>[k,{a:10,t:10,x:LIS.includes(k)?5:0,l:10,r:10,j:0}])),c:{Blossoms:0,Dusk:0,Embers:0,Frost:0,Tides:0,Veils:0},p:{fire:0,heart:0,guile:0},f:{lore:0},inv:[],met:[],
  st:{bg:'village',cam:'',music:'',amb:'',fx:'none',cg:'',who:[],you:null},log:[],hist:[]});
let S=null;
const top=()=>LIS.reduce((b,k)=>S.rel[k].a+S.rel[k].x>S.rel[b].a+S.rel[b].x?k:b,'auren');
const who=k=>k==='top'?top():k==='love'?(S.love==='none'?top():S.love):k;
const allies=()=>['Embers','Tides','Frost','Dusk','Veils','Blossoms'].filter(k=>S.f['ally_'+k]).length;
function test(e){if(!e)return true;const R=S.rel;return !!(new Function('f','p','c','outfit','top','love_','allies',...Object.keys(CAST),'return ('+e.replace(/\blove\.(\w)/g,'love_.$1').replace(/\blove\b(?!_|\.)/g,'"'+S.love+'"')+')')(S.f,S.p,S.c,S.outfit,top(),R[who('love')],allies(),...Object.keys(CAST).map(k=>R[k])));}
/* effects, e.g. auren.a+5; p.fire+1; f.flag; f.item='ring'; love='auren' */
function effect(s){const out=[];(s||'').split(';').map(x=>x.trim()).filter(Boolean).forEach(e=>{let m;
  if(m=e.match(/^(\w+)\.(\w+)([+-]\d+)$/)){const n=+m[3];if(m[1]==='p')S.p[m[2]]+=n;else if(m[1]==='c')S.c[m[2]]+=n;else if(m[1]==='f')S.f[m[2]]=(S.f[m[2]]||0)+n;else{const k=who(m[1]);if(!S.rel[k])throw Error('effect '+e);S.rel[k][m[2]]=Math.max(0,Math.min(100,(S.rel[k][m[2]]||0)+n));out.push([k,m[2],n]);}if(m[1]==='c')out.push(['court:'+m[2],'c',n]);}
  else if(m=e.match(/^f\.(\w+)=(.+)$/))S.f[m[1]]=new Function('return '+m[2])();
  else if(m=e.match(/^f\.(\w+)$/))S.f[m[1]]=true;
  else if(m=e.match(/^love='(\w+)'$/))S.love=m[1];
  else throw Error('bad effect '+e);});return out;}
const curl=t=>t.replace(/(^|[\s(\[—])"/g,'$1\u201c').replace(/"/g,'\u201d').replace(/(^|[\s(\u201c])'/g,'$1\u2018').replace(/'/g,'\u2019');
const sub=t=>curl(t).replace(/\{name\}/g,S.hero.name).replace(/\{top\}/g,()=>CAST[top()].short).replace(/\{love\}/g,()=>CAST[who('love')].short);
const slot=t=>t.replace('{top}',top()).replace('{love}',S.love).replace('{lovegown}',{auren:'rose',idris:'midnight',torrin:'flame',soren:'frost'}[S.love]||'blossom');
const label=l=>{const k=slot(l);if(labels[k]==null)throw Error('no label '+k);return labels[k];};
return {compile,fresh,LIS,EXTRA,test,effect,sub,slot,label,who,top,allies,get S(){return S;},set S(v){S=v;},get prog(){return prog;},get chapters(){return chapters;},get labels(){return labels;}};
})();
