const version='dogu-locked-v5'
const files=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(path=>new URL(path,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.includes(e.request.url))return
 e.respondWith(fetch(e.request).then(async r=>{if(r.ok)await (await caches.open(version)).put(e.request,r.clone());return r}).catch(()=>caches.match(e.request)))
})
