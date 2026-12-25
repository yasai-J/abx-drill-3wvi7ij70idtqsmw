const V='drill-73e18a94';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('drill-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(caches.open(V).then(c=>c.match('./')).then(r=>r||fetch(e.request)))});
