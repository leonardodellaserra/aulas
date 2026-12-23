/* deixa o app abrir sem internet */
const C='aulas-91966003',F=['./','firebase.js','firebase-config.txt','manifest.webmanifest','icone-192.png','icone-512.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting()))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('aulas-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const guarda=(k,r)=>{if(r.ok){const c=r.clone();return caches.open(C).then(x=>x.put(k,c)).then(()=>r)}return r};
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
 if(u.pathname.endsWith('firebase-config.txt')){e.respondWith(fetch(r).then(x=>guarda('firebase-config.txt',x)).catch(()=>caches.match('firebase-config.txt',{cacheName:C})));return}
 const k=r.mode==='navigate'?'./':r;
 e.respondWith(caches.open(C).then(c=>c.match(k,{ignoreSearch:true})).then(g=>{const n=fetch(r).then(x=>guarda(k,x));if(g){n.catch(()=>{});return g}return n}))});
