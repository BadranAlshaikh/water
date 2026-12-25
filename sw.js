// Keeps a copy of the app on the iPhone, so that it opens without internet
const NAME = "water-62848866", FILES = ["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
addEventListener("install",e => { skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f,{cache:"reload"}))))); });
addEventListener("activate",e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("water-") && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener("fetch",e => { if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin) e.respondWith(caches.open(NAME).then(c => c.match(e.request,{ignoreSearch:true})).then(hit => hit || fetch(e.request))); });
