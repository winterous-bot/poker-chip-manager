const key='party-lobby-40',base=self.registration.scope
self.oninstall=e=>e.waitUntil((async()=>{let c=await caches.open(key);await c.addAll(['./','./index.html','./apple-touch-icon-16.png','./party-192-16.png','./party-512-16.png','./manifest.webmanifest'].map(p=>new Request(new URL(p,base),{cache:'reload'})));await self.skipWaiting()})())
self.onactivate=e=>e.waitUntil((async()=>{await clients.claim();await caches.delete('spy-party-v12');await caches.delete('party-lobby-39')})())
self.onfetch=e=>{
let r=e.request
if(r.method!=='GET'||!r.url.startsWith(base))return
e.respondWith((async()=>{
let c=await caches.open(key),u=new URL(r.url),isPage=[base,base+'index.html'].includes(u.origin+u.pathname)
try{
let res=await fetch(r,isPage?{cache:'no-cache'}:{})
if(res.ok&&isPage&&r.mode==='navigate')try{await c.put('./',res.clone())}catch{}
return res
}catch{
if(u.searchParams.has('update'))return new Response('offline',{status:503})
return await c.match(isPage?'./':r)||Response.error()
}
})())
}
