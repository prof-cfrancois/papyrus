/* Papyrus – service worker (fonctionnement hors connexion)
   À CHAQUE LIVRAISON : changer le numéro de version ci-dessous. */
const VERSION = 'papyrus45-v46-10';   // V46.10 (facture : ligne « Remises accordées » facultative ; lettre O tolérée dans le code client) – garder le préfixe papyrus45-
const CORE = ['./', 'index.html'];
const EXTRA = ['manifest.webmanifest', 'apple-touch-icon.png', 'favicon-32.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE);                                            // indispensable
    await Promise.all(EXTRA.map(u => c.add(u).catch(() => null)));   // icônes : ignorées si absentes
  })());
});

self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('papyrus45-') && k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;                  // correcteur en ligne, liens officiels : réseau seulement
  if (req.mode === 'navigate') {
    // page : réseau d'abord (pour recevoir les mises à jour), sinon la copie hors connexion
    e.respondWith((async () => {
      try {
        const r = await fetch(req);
        if (r && r.ok) { const c = await caches.open(VERSION); c.put('index.html', r.clone()); }
        return r;
      } catch (err) {
        const c = await caches.open(VERSION);
        return (await c.match('index.html')) || (await c.match('./')) || Response.error();
      }
    })());
    return;
  }
  // autres fichiers (icônes, manifeste) : copie hors connexion d'abord
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { const r = await fetch(req); if (r && r.ok) c.put(req, r.clone()); return r; }
    catch (err) { return Response.error(); }
  })());
});
