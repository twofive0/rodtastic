// Offline cache for the self-hosted version. Bump V when files change.
const V='rodtastic-2',F=['./','index.html','style.css','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png',...['data','physics','art','audio','race','ui'].map(f=>`js/${f}.js`)];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(/fonts\.g/.test(e.request.url)){const c=n.clone();caches.open(V).then(q=>q.put(e.request,c))}return n})))});
