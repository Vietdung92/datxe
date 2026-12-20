/* Huy Long Taxi: hiện thông báo khi app chạy nền + giữ bản app để mở được lúc mất mạng.
   Luôn lấy bản mới từ mạng trước, chỉ dùng bản lưu khi không có mạng. Không đụng tới dữ liệu (Firebase). */
const C='hl-app-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin||u.pathname.endsWith('.json')||(r.headers.get('accept')||'').includes('event-stream')||u.pathname.endsWith('version.txt')||u.pathname.endsWith('sw.js'))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'./':r,cp))}return res})
    .catch(()=>caches.match(r.mode==='navigate'?'./':r).then(m=>m||caches.match('./'))))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});
