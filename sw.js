const CACHE='atlas-v1-6-1-training';
const FILES=['./','./index.html','./style.css?v=1.6.1','./app.js?v=1.6.1','./manifest.json','./icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('atlas-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin||!event.request.url.startsWith(self.registration.scope))return;
 event.respondWith(fetch(event.request).catch(async()=>{
  const cache=await caches.open(CACHE);return (await cache.match(event.request))||(event.request.mode==='navigate'&&await cache.match('./'))||Response.error();
 }));
});
