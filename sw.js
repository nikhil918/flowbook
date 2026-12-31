const C='mb-app',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const download=async()=>{const all=await Promise.all(F.map(async f=>{const r=await fetch(f,{cache:'reload'});if(!r.ok)throw 0;return [f,r]}));const c=await caches.open(C);await Promise.all(all.map(([f,r])=>c.put(f,r)))};
self.addEventListener('install',e=>e.waitUntil(download()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mb-')&&x!==C).map(x=>caches.delete(x))))));
self.addEventListener('message',e=>{if(e.data==='update')e.waitUntil(download().then(()=>e.ports[0].postMessage(true),()=>e.ports[0].postMessage(false)))});
self.addEventListener('fetch',e=>{if(e.request.url.includes('version.txt'))return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
