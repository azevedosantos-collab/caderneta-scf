const C='caderneta-scf-v4';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest'])))});
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET')return; e.respondWith(fetch(e.request).then(r=>{const cl=r.clone(); caches.open(C).then(c=>c.put(e.request,cl)); return r;}).catch(()=>caches.match(e.request))); });
