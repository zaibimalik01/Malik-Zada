const C='malik-zada-v2';
const CORE=['./','./index.html','./manifest.json'];
const ICONS=['./icon-192.png','./icon-512.png','./icon-maskable-512.png','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{for(const f of CORE){try{await c.add(f)}catch(_){}} for(const f of ICONS){try{await c.add(f)}catch(_){}}}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{const f=fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy))}return res}).catch(()=>r||caches.match('./index.html'));return r||f}))});
