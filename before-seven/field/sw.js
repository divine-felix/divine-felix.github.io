/* Keeps the app itself on the phone, so it opens in a basement with no signal. The jobs are kept separately, by the app. */
const NAME = 'b7-field-3935fe7f8d', FILES = ["/before-seven/field/","/before-seven/field/manifest.webmanifest","/before-seven/field/icon.svg","/before-seven/field/icon-192.png","/before-seven/assets/field-dmO4NCNW.js","/before-seven/assets/store-D7cXjFx3.js","/before-seven/assets/gate-Blby4_6m.js","/before-seven/assets/money-BYQtpgq1.js","/before-seven/assets/words-DvVlnH1C.js","/before-seven/assets/store-BJv4G1D_.css","/before-seven/assets/gate-BtHAZRq6.css","/before-seven/assets/field-D3tF9PVe.css","/before-seven/assets/local-DUVDSTTd.js","/before-seven/assets/mona-sans-extra-wdth-normal-DmzUyF1_.woff2","/before-seven/assets/mona-sans-latin-ext-wdth-normal-9j65wPm8.woff2","/before-seven/assets/mona-sans-latin-wdth-normal-DK-4eQ1f.woff2","/before-seven/assets/mona-sans-vietnamese-wdth-normal-Dw2yA0lz.woff2","/before-seven/assets/old-standard-tt-cyrillic-700-normal-Ayt2wowQ.woff2","/before-seven/assets/old-standard-tt-cyrillic-ext-700-normal-CyQd23_8.woff2","/before-seven/assets/old-standard-tt-extra-700-normal-D_whS_Xm.woff2","/before-seven/assets/old-standard-tt-latin-700-normal-Bk8aY8On.woff2","/before-seven/assets/old-standard-tt-latin-ext-700-normal-CXjJTe5U.woff2","/before-seven/assets/old-standard-tt-vietnamese-700-normal-C85Ma9GC.woff2","/before-seven/assets/sql-wasm-browser-Bu87Kycj.wasm","/before-seven/assets/template-ByZQ-mBJ.js"]
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('b7-field-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return
  // The page: newest when there is signal, the kept one when there isn't, or when signal is too weak to wait for.
  if (e.request.mode === 'navigate') {
    const kept = () => caches.match(FILES[0])
    e.respondWith(Promise.race([fetch(e.request).then(r => (r.ok ? r : kept())), new Promise(r => setTimeout(r, 3000)).then(kept)]).then(r => r || fetch(e.request)).catch(kept))
    return
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)))
})
