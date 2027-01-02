const C='onething-1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((new URL(e.request.url).origin===location.origin?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
/* Silent pop-ups: the push is empty. The question is read from this phone */
const show=async()=>{const r=await caches.match('q.json',{cacheName:'onething-q'}).catch(()=>null),n=r?await r.json():[],d=new Date(Date.now()-216e5),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),L=((n.find(x=>x[0]===k)||[])[1]||[]).filter(x=>x.h<=d.getHours()&&!x.st),m=Math.max(...L.map(x=>x.h)),N=L.filter(x=>x.h===m),o={silent:true,icon:'icon-192.png',badge:'icon-192.png'};
 if(!N.length)return self.registration.showNotification('OneThing',{...o,tag:'q',body:n.length?'No new question waits now. Open Questions to practise.':'Your questions are waiting in OneThing.'});
 for(const x of N)await self.registration.showNotification(x.c+' question',{...o,tag:x.i,body:x.q.replace(/\*\*/g,'')})};
self.addEventListener('push',e=>e.waitUntil(show()));
self.addEventListener('message',e=>{if(e.data==='show')e.waitUntil(show())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(async a=>{const c=a.find(x=>'focus'in x);if(c){await c.focus();c.postMessage('quest')}else await clients.openWindow('./#questions')}))});
