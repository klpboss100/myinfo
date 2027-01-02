// 인터넷이 끊겨도 이룸 리스트가 열리게 합니다. 인터넷이 되면 늘 새것을 먼저 받고, 안 되거나 3초 넘게 걸리면 저장해 둔 것을 씁니다.
const C="iroom-list-1",FIRST=["./","app.webmanifest","icon-192.png","../lib/iroom.svg","../lib/font/font.css"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FIRST)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("iroom-list-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(C),old=await c.match(q,{ignoreSearch:true});
    if(old&&u.pathname.endsWith(".woff2"))return old;
    const net=fetch(q).then(r=>{if(r.ok)c.put(u.origin+u.pathname,r.clone());return r});
    if(!old)return net;
    e.waitUntil(net.catch(()=>{}));
    return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(r,3000,old))]);
  })());
});
