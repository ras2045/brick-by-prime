// Brick by Prime: keeps the game playable offline.
// The game page itself is always fetched fresh when there's a connection,
// and the saved copy is used only when offline. Pictures use the saved copy first.
const CACHE='bbp-v2';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const page=r.mode==='navigate'||/\/$|\.html$|\.webmanifest$/.test(new URL(r.url).pathname);
  e.respondWith(caches.open(CACHE).then(async c=>{
    if(page){try{const res=await fetch(r,{cache:'no-cache'});if(res&&res.ok)c.put(r,res.clone());return res}catch(err){return (await c.match(r,{ignoreSearch:true}))||c.match('index.html')}}
    const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;
    const res=await fetch(r);if(res&&res.ok)c.put(r,res.clone());return res}))});
