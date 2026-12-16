const CACHE_NAME = 'jr-trainer-shell-v142';
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; }
  catch (_) { data = { body: event.data ? event.data.text() : 'Tens uma nova atualização.' }; }
  const appUrl = new URL('./', self.registration.scope).href;
  const requested = data.url ? new URL(data.url, appUrl) : new URL(appUrl);
  const scopeUrl = new URL(self.registration.scope);
  const targetUrl = requested.origin === self.location.origin && requested.pathname.startsWith(scopeUrl.pathname)
    ? requested.href
    : appUrl;
  event.waitUntil(self.registration.showNotification(data.title || 'j.r Trainer', {
    body: data.body || 'Tens uma nova mensagem.',
    icon: './home-icon.svg',
    badge: './home-icon.svg',
    data: { url: targetUrl }
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const appUrl = new URL('./', self.registration.scope).href;
  const requested = new URL(event.notification.data?.url || appUrl, appUrl);
  const scopeUrl = new URL(self.registration.scope);
  const target = requested.origin === self.location.origin && requested.pathname.startsWith(scopeUrl.pathname)
    ? requested.href
    : appUrl;
  event.waitUntil((async () => {
    const windows = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    const appClient = windows.find(client => {
      try {
        const url = new URL(client.url);
        return url.origin === scopeUrl.origin && url.pathname.startsWith(scopeUrl.pathname);
      } catch (_) { return false; }
    });
    if (appClient) {
      try {
        await appClient.navigate(target);
        await appClient.focus();
        return;
      } catch (_) {
        try { await appClient.focus(); return; } catch (_) {}
      }
    }
    await clients.openWindow(appUrl);
  })());
});
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './home-icon.svg', './app-icon-2026.png', './apple-touch-icon-v2.png', './platform-language.js?v=1', './exercise-language.js?v=2', './repdb-library.js?v=4'];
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