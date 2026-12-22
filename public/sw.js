const CACHE_NAME = "opennivedan-offline-v4";

const PRECACHE_URLS = [
  "/",
  "/custom",
  "/tools",
  "/manifest.json",
  "/icon.svg",
  "/procedure/char-killa-pramanit",
  "/procedure/ghar-bato-pramanit",
  "/procedure/jagga-namsari",
  "/procedure/naata-pramanit",
  "/procedure/basai-sarai-sifaris",
  "/procedure/bibaha-darta",
  "/procedure/janma-darta",
  "/procedure/mrityu-darta",
  "/procedure/aaya-srot-pramanit",
  "/procedure/lost-citizenship-copy",
  "/procedure/police-clearance-report",
  "/procedure/national-id-epassport",
  "/procedure/personal-pan-registration",
  "/procedure/kar-chukta-pramanpatra",
  "/procedure/ghar-bahal-samjhauta",
  "/procedure/manjurinama",
  "/procedure/sawari-kharid-bikri",
  "/procedure/school-leave-application",
  "/procedure/character-transfer-certificate",
  "/procedure/jagir-aavedan",
  "/procedure/rajinama-patra",
];

// Fetch and store one URL, returning its text (or "" if it failed)
async function precache(cache, url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return "";
    await cache.put(url, res.clone());
    return await res.text();
  } catch {
    return ""; // Skip individual URLs that fail during install
  }
}

function findAll(texts, regex) {
  return [...new Set(texts.flatMap((text) => text.match(regex) ?? []))];
}

// Pages alone are useless offline: also store the hashed JS/CSS they reference,
// and the Latin & Devanagari fonts referenced by that CSS.
async function precacheAll(cache) {
  const pages = await Promise.all(PRECACHE_URLS.map((url) => precache(cache, url)));
  const assets = findAll(pages, /\/_next\/static\/[\w./~-]+\.(?:js|css)/g);
  await Promise.all(
    assets.map(async (url) => {
      const text = await precache(cache, url);
      if (!url.endsWith(".css")) return;
      const fonts = findAll([text], /[\w./~-]+-(?:latin|devanagari)-\d+-normal[\w.~-]*\.woff2/g);
      await Promise.all(
        fonts.map((font) => precache(cache, new URL(font, new URL(url, self.location.origin)).pathname))
      );
    })
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(precacheAll)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first for immutable Next.js static assets (JS, CSS, self-hosted fonts)
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname === "/icon.svg" ||
    url.pathname === "/og-image.png"
  ) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
      )
    );
    return;
  }

  // Network-first with offline cache fallback for pages & JSON
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const direct = await caches.match(request);
        if (direct) return direct;
        const cleanPath = await caches.match(url.pathname);
        if (cleanPath) return cleanPath;
        const htmlPath = await caches.match(`${url.pathname}.html`);
        if (htmlPath) return htmlPath;
        // Only a page load may fall back to the home page. Failing other requests
        // lets the Next.js router retry as a full page load, served from cache.
        if (request.mode === "navigate") return caches.match("/");
        return Response.error();
      })
  );
});
