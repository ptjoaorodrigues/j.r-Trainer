const CACHE_NAME = 'jr-trainer-shell-v52';
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; }
  catch (_) { data = { body: event.data ? event.data.text() : 'Tens uma nova atualização.' }; }
  event.waitUntil(self.registration.showNotification(data.title || 'j.r Trainer', {
    body: data.body || 'Tens uma nova mensagem.',
    icon: './home-icon.svg',
    badge: './home-icon.svg',
    data: { url: new URL(data.url || self.registration.scope, self.registration.scope).href }
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const scope = self.registration.scope;
  const rawTarget = event.notification.data?.url || scope;
  const candidate = new URL(rawTarget, scope);
  const target = candidate.origin === self.location.origin && candidate.pathname.startsWith(new URL(scope).pathname) ? candidate.href : scope;
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const client of list) {
      if (client.url.startsWith(scope) && 'focus' in client) {
        client.navigate(target);
        return client.focus();
      }
    }
    return clients.openWindow(target);
  }));
});
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './home-icon.svg', './app-icon-2026.png', './apple-touch-icon-v2.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request).then(cached => cached || caches.match('./index.html')))
  );
});