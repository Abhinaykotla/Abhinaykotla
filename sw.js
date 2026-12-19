// This site no longer uses a service worker. The old one served saved copies of the pages first,
// so returning visitors kept seeing an old site. This file stays for the browsers that still have
// it installed: they pick this up on their next visit, and it removes the old worker and its saved
// copies, then reloads the open pages so they come from the server.
// Keep it for as long as an old visitor might come back. Nothing registers it any more.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
        await self.registration.unregister();
        const pages = await self.clients.matchAll({ type: 'window' });
        pages.forEach((page) => page.navigate(page.url));
    })());
});
