const key='spy-party-v12'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./icon.svg','./manifest.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(clients.claim())
self.onfetch=e=>{if(e.request.method==='GET'&&new URL(e.request.url).href.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(async()=>await caches.match(e.request)||await caches.match('./')))}
