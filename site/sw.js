const V='tb-efc67cc1a5',R='tb-seen',SHELL=["./","data/airports.json","data/sos.json","data/travel.json","fonts/instrument-sans-ext.woff2","fonts/instrument-sans.woff2","icon.svg","index.html","manifest.webmanifest","vendor/maplibre-gl.css","vendor/maplibre-gl.js"];
const KEEP=/^https:\/\/(tiles\.openfreemap\.org|(upload|thumb)\.wikimedia\.org|tiles\.maps\.eox\.at)\//;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tb-')&&n!==V&&n!==R).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const trim=async c=>{const k=await c.keys();if(k.length>1500)await Promise.all(k.slice(0,300).map(x=>c.delete(x)))};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;const own=u.origin===location.origin;if(!own&&!KEEP.test(q.url))return;
 e.respondWith((async()=>{const hit=await caches.match(q,{ignoreSearch:own});if(hit)return hit;try{const r=await fetch(q);if(r.ok||r.type==='opaque'){const c=await caches.open(own?V:R);c.put(q,r.clone()).then(()=>own||Math.random()<.02&&trim(c)).catch(()=>{})}return r}catch(x){if(q.mode==='navigate')return(await caches.match('./'))||Response.error();throw x}})())});
