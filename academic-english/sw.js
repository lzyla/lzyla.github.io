const CACHE='legal-english-v20';
const SCOPE=self.registration.scope;
const index=new URL('index.html',SCOPE).href;
const scripts=['data1','data2','data3','data4','app','debate','video-academy'].map(name=>name+'.js?v=20');
const assets=[index,...scripts,'manifest.webmanifest','icon-192.png','icon-512.png'].map(path=>new URL(path,SCOPE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(k=>/^legal-english-v\d+$/.test(k)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
async function documentResponse(request){
 const fallback=await caches.match(index,{cacheName:CACHE});
 try{
  const fresh=await fetch(request,{cache:'no-store',signal:AbortSignal.timeout(6000)});
  if(fresh.ok){
   const html=await fresh.clone().text();
   const v=html.match(/debate[.]js[?]v=(\d+)/);
   if(v&&Number(v[1])>=20)return fresh;
  }
  return fallback||fresh
 }catch(e){if(fallback)return fallback;throw e}
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(SCOPE))return;
 const path=req.url.split('?')[0];
 if(req.mode==='navigate'&&(path===SCOPE||path===index)){
  event.respondWith(documentResponse(req));return
 }
 if(assets.includes(req.url)&&path!==index){
  event.respondWith(caches.match(req,{cacheName:CACHE}).then(hit=>hit||fetch(req)))
 }
});
