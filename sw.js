/* ============================================================================
   Barangay Poblacion, City of Bacoor — Offline Service Worker (sw.js)
   Upload alongside index.html, manifest.json, and icon files to Cloudflare.

   CACHE VERSIONING & AUTO-UPDATE:
   - Navigations & index.html always use Network-First with cache: "no-cache"
     so uploading a new index.html to Cloudflare serves the latest version
     immediately to online visitors and refreshes the offline copy.
   - Bump CACHE_VERSION (e.g. "v3" -> "v4") whenever you also replace icons,
     manifest.json, or sw.js so older caches are automatically deleted.
   ============================================================================ */
const CACHE_VERSION = "v10";
const APP_CACHE = `brgy-poblacion-app-${CACHE_VERSION}`;
const DATA_CACHE = `brgy-poblacion-data-${CACHE_VERSION}`;

const APP_SHELL_FILES = [
  "./",
  "./index.html",
  "./assets/styles.css",
  "./assets/config.js",
  "./assets/i18n.js",
  "./assets/sheets.js",
  "./assets/app.js",
  "./assets/seal.png",
  "./manifest.json",
  "./favicon-32x32.png",
  "./pwa-192x192.png",
  "./pwa-512x512.png",
  "./pwa-maskable-512x512.png",
  "./apple-touch-icon.png",
  "./og-image.png"
];

/* Precache fresh core app shell on install (bypassing stale HTTP cache) */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) =>
      Promise.allSettled(
        APP_SHELL_FILES.map((url) =>
          fetch(new Request(url, { cache: "reload" }))
            .then((res) => {
              if (res && res.ok) return cache.put(url, res);
              return null;
            })
            .catch(() => null)
        )
      )
    )
  );
  self.skipWaiting();
});

/* Delete every previous cache version on activate and take control immediately */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== APP_CACHE && key !== DATA_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

/* Allow the page to activate a waiting worker immediately */
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

/* Fetch handler: always fresh HTML/CSS/JS online, seamless offline fallback */
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isHtmlDocument =
    req.mode === "navigate" ||
    (isSameOrigin && (url.pathname === "/" || url.pathname.endsWith("/index.html")));
  const isCoreAsset =
    isSameOrigin &&
    url.pathname.includes("/assets/") &&
    (url.pathname.endsWith(".css") || url.pathname.endsWith(".js"));

  /* 1. HTML / Page navigations: Network-First (no-cache) so newly uploaded
        index.html files appear right away, with cached fallback when offline */
  if (isHtmlDocument) {
    event.respondWith(
      fetch(new Request(req.url, { cache: "no-cache" }))
        .then((res) => {
          if (res && res.ok) {
            const copyForIndex = res.clone();
            const copyForRoot = res.clone();
            caches.open(APP_CACHE).then((cache) => {
              cache.put("./index.html", copyForIndex);
              cache.put("./", copyForRoot);
            });
          }
          return res;
        })
        .catch(() =>
          caches.match("./index.html").then((cached) => cached || caches.match("./"))
        )
    );
    return;
  }

  /* 1b. Modular CSS/JS assets: Network-First (no-cache) so HTML and assets stay
         in sync immediately after a deploy, with offline cache fallback */
  if (isCoreAsset) {
    event.respondWith(
      fetch(new Request(req.url, { cache: "no-cache" }))
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(APP_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  /* 2. Published Google Sheets CSV: network-first with offline cache fallback */
  if (url.hostname === "docs.google.com" && url.pathname.includes("/spreadsheets/")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(DATA_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  /* 3. Same-origin static icons/manifest/og-image: stale-while-revalidate */
  if (isSameOrigin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(APP_CACHE).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});
