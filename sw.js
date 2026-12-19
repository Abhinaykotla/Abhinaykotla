// Service Worker for Abhinay Kotla Portfolio
// Basic service worker for offline functionality

const CACHE_NAME = 'abhinay-portfolio-v5';
const urlsToCache = [
    '/',
    '/index.html',
    '/blog.html',
    '/css/main.css',
    '/css/variables.css',
    '/css/base.css',
    '/css/components/cli.css',
    '/css/pages/home.css',
    '/js/main.js',
    '/js/data-loader.js',
    '/js/web-interface.js',
    '/js/demo.js',
    '/js/data/images/hero-poster.webp',
    '/js/data/Abhinay_s_CV.pdf'
];

// Install event - cache resources
self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function (cache) {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
            .catch(function (error) {
                console.log('Cache install failed:', error);
            })
    );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', function (event) {
    event.respondWith(
        caches.match(event.request)
            .then(function (response) {
                // Return cached version or fetch from network
                return response || fetch(event.request);
            }
            )
    );
});

// Activate event - cleanup old caches
self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (cacheNames) {
            return Promise.all(
                cacheNames.map(function (cacheName) {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
