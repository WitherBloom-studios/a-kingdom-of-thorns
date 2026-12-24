/* Small colour helpers. */
const Art=(()=>{const n=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return {mix:(a,b,t)=>{const p=n(a),q=n(b);return '#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('');}};})();
