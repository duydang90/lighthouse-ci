// Simple service worker for caching
const CACHE_NAME = 'lighthouse-ci-demo-v1';
const urlsToCache = [
    '/',
    '/styles.css',
    '/script.js',
    '/about',
    '/contact'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Return cached version or fetch from network
                return response || fetch(event.request);
            }
        )
    );
});