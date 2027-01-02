const CACHE_NAME = "machigai-land-v24";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css?v=24",
  "./stages.js?v=24",
  "./js/speech.js?v=24",
  "./js/extras.js?v=24",
  "./js/games/puzzle.js?v=24",
  "./js/games/findcrop.js?v=24",
  "./js/games/memory.js?v=24",
  "./js/games/count.js?v=24",
  "./app.js?v=24",
  "./assets/title_bg.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
