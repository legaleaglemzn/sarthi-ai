const CACHE_NAME = 'sarthi-ai-pro-v3';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== 'sarthi-share-temp').map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  // Handle Multi-file WhatsApp Share -> Sarthi AI directly
  if (e.request.method === 'POST' && url.searchParams.get('shared') === '1') {
    e.respondWith((async () => {
      try {
        const formData = await e.request.formData();
        const sharedText = [formData.get('title'), formData.get('text'), formData.get('url')].filter(Boolean).join('\n');
        const files = formData.getAll('media').filter((f) => f && typeof f.arrayBuffer === 'function');
        const cache = await caches.open('sarthi-share-temp');
        const oldKeys = await cache.keys();
        await Promise.all(oldKeys.map((k) => cache.delete(k)));

        await cache.put('/_shared_text', new Response(sharedText || ''));
        const meta = [];
        for (let i = 0; i < files.length; i++) {
          const f = files[i];
          const key = `/_shared_file_${i}`;
          meta.push({ key, name: f.name || `shared_${i + 1}`, type: f.type || 'application/octet-stream' });
          await cache.put(key, new Response(f, { headers: { 'Content-Type': f.type || 'application/octet-stream' } }));
        }
        await cache.put('/_shared_meta', new Response(JSON.stringify(meta), { headers: { 'Content-Type': 'application/json' } }));
      } catch (err) {}
      return Response.redirect('./index.html?fromShare=1', 303);
    })());
    return;
  }

  // Only cache same-origin GET requests; Network-First so GitHub updates show instantly!
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
