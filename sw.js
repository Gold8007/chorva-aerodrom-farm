// Интернетсиз ҳам очилиши учун: саҳифа — аввал тармоқдан, файллар — кешдан
const C = 'agent-v1', BASE = new URL(self.registration.scope).pathname
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(BASE)) return
  const save = (r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(C).then((x) => x.put(e.request, c))) } return r }
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).then(save).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match(BASE))))
  else e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(save)))
})
