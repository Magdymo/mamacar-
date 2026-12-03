
const CACHE = 'mamacare-shell-v1';
const SHELL = [
  './',
  './index.html',
  './cycle.html',
  './pregnancy.html',
  './weight.html',
  './tools.html',
  './articles.html',
  './privacy.html',
  './style.css',
  './app.js',
  './i18n.js',
  './cycle.js',
  './pregnancy.js',
  './weight.js',
  './tools.js',
  './storage.js',
  './calendar.js',
  './manifest.webmanifest'
];
self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', (e)=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', (e)=>{
  const url = new URL(e.request.url);
  // Never cache personal health records - we only cache static shell, and localStorage is never in cache.
  // Only handle same-origin GET for shell files.
  if(e.request.method!=='GET' || url.origin!==location.origin) return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch:true}).then(cached=>{
      if(cached) return cached;
      return fetch(e.request).then(resp=>{
        // Only cache shell assets, not dynamic
        if(resp.ok && SHELL.some(p=> url.pathname.endsWith(p.replace('./','')))){
          const clone=resp.clone(); caches.open(CACHE).then(c=>c.put(e.request, clone));
        }
        return resp;
      }).catch(()=> caches.match('./index.html'));
    })
  );
});
