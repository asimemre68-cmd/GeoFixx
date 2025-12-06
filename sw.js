const CACHE_NAME = 'geofix-v5'; // v4'ten v5'e çektik
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon.png'
];

// Yükleme (Install)
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[GeoFix SW] Dosyalar önbelleğe alınıyor...');
            return cache.addAll(ASSETS);
        })
    );
});

// Etkinleştirme ve Temizlik (Activate)
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keyList) => {
            return Promise.all(keyList.map((key) => {
                // Eğer key, şu anki CACHE_NAME değilse (eski versiyonsa) sil.
                if (key !== CACHE_NAME) {
                    console.log('[GeoFix SW] Eski versiyon temizleniyor:', key);
                    return caches.delete(key);
                }
            }));
        })
    );
    return self.clients.claim();
});

// Çevrimdışı Çalışma (Fetch)
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            // Varsa cache'den ver, yoksa internetten çek
            return response || fetch(e.request);
        })
    );
});