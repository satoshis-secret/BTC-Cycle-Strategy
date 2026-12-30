/* Guarda só os arquivos da plataforma. Preços e APIs sempre vêm da internet.
   Rede primeiro: uma versão nova publicada aparece na próxima abertura com conexão. */
const CACHE="btc-cycle-v1-stable-chart-fixed-header-2";
const FILES=["./", "./index.html", "./assets/css/app.css", "./assets/js/core.js", "./assets/js/quotes.js", "./assets/js/records.js", "./assets/js/security.js", "./assets/js/storage.js", "./assets/js/market-api.js", "./assets/js/charts.js", "./assets/js/integrations.js", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("btc-cycle-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
