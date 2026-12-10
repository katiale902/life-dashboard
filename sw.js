// Cache only the public application shell, never user data or remote API responses.
const PREFIX='life-dashboard-shell-';
const CACHE=PREFIX+'v3';
const SHELL=['./index.html','./manifest.webmanifest','./assets/life-icon.svg','./assets/life-logo.svg','./assets/dashboard-data.js','./assets/agenda.mjs','./assets/autoplan.mjs','./assets/personal-insights.mjs','./assets/recurrence.mjs','./assets/install.mjs','./assets/weather.mjs'];
const urlFor=p=>new URL(p,self.registration.scope).href;
const allowed=new Set(SHELL.map(urlFor));
const cacheKey=request=>request.mode==='navigate'?urlFor('./index.html'):request.url;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(p=>new Request(urlFor(p),{cache:'reload',credentials:'omit'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||request.headers.has('authorization')||request.headers.has('range'))return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin||url.search)return;
  const navigation=request.mode==='navigate'&&(url.href===self.registration.scope||url.href===urlFor('./index.html'));
  if(!navigation&&(!allowed.has(url.href)||request.mode==='navigate'))return;
  // Serve a coherent version of the shell until a new worker activates.
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(cacheKey(request))||fetch(request);})());
});
