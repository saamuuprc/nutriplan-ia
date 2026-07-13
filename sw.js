// NutriPlan IA — Service worker: la app funciona sin conexión
const CACHE = "nutriplan-v3";
const ASSETS = [
  "./index.html",
  "./css/styles.css",
  "./js/data.js",
  "./js/storage.js",
  "./js/calc.js",
  "./js/ai.js",
  "./js/scanner.js",
  "./js/views-onboarding.js",
  "./js/views-home.js",
  "./js/views-diary.js",
  "./js/views-plan.js",
  "./js/views-recipes.js",
  "./js/views-profile.js",
  "./js/app.js",
  "./manifest.json",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Las APIs externas (Open Food Facts, Gemini) siempre van a la red
  if (url.origin !== location.origin) return;
  // Red primero (para recibir actualizaciones), caché como respaldo sin conexión
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
