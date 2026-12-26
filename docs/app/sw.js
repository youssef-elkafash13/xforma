/* offline cache: network first, cache as fallback */
const C='xforma-v6',F=['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'cloud.js', 'firebase-config.js', 'style.css', 'ver.js', 'ver.js','core.js', 'data.js', 'drawings.js', 'screens.js', 'actions.js', 'cloud-ui.js', 'boot.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
