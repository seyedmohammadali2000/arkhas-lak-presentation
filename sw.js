const prefix='arkhas-slides-';
const cacheName=prefix+'c234f006e4d01b5b';
const files=["./", "./deck.js", "./index.html", "./style.css", "./assets/Tajawal-Bold.ttf", "./assets/Tajawal-Regular.ttf", "./assets/OFL.txt", "./assets/brand-logo.png", "./assets/bid.webp", "./assets/branches.webp", "./assets/cashier.webp", "./assets/communication.webp", "./assets/customers.webp", "./assets/dashboard.webp", "./assets/details.webp", "./assets/hero-groceries.webp", "./assets/hero-pickup.webp", "./assets/history.webp", "./assets/home.webp", "./assets/inventory.webp", "./assets/ios.webp", "./assets/product-coffee.webp", "./assets/profile.webp", "./assets/reports.webp", "./assets/rewards.webp", "./assets/support.webp", "./assets/winner.webp"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const previous=(await caches.keys()).filter(name=>name.startsWith(prefix)&&name!==cacheName);
  const tabs=previous.length?await self.clients.matchAll({type:'window',includeUncontrolled:true}):[];
  await self.clients.claim();
  await Promise.all(previous.map(name=>caches.delete(name)));
  // Older releases have a cache-first shell without an update listener.
  for(const tab of tabs){
    if(tab.url.startsWith(self.registration.scope))tab.navigate(tab.url).catch(()=>{});
  }
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const cached=await cache.match(req,{ignoreSearch:true});
    if(cached)return cached;
    return fetch(req);
  })());
});
