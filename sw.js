// Offline PWA Service Worker for Complete Lucent's GK-GS Quiz Prep
const CACHE_NAME = "lucent-gk-pwa-v5";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./data/lucent-index.js",
  "./manifest.json?v=4",
  "./icon.svg",
  "./icon-lgk-192.png",
  "./icon-lgk-512.png",
  "./icon-lgk-maskable-512.png"
];
const QUIZ_ASSETS = [
  "./data/quizzes/art-architecture.js",
  "./data/quizzes/art-festivals.js",
  "./data/quizzes/art-painting.js",
  "./data/quizzes/art-sculpture.js",
  "./data/quizzes/bio-basics-cell.js",
  "./data/quizzes/bio-botany.js",
  "./data/quizzes/bio-zoology.js",
  "./data/quizzes/che-basics.js",
  "./data/quizzes/che-bonding-acid.js",
  "./data/quizzes/che-metals.js",
  "./data/quizzes/che-thermo-carbon.js",
  "./data/quizzes/computer-full.js",
  "./data/quizzes/eco-agri-ni.js",
  "./data/quizzes/eco-banking-tax.js",
  "./data/quizzes/eco-basics.js",
  "./data/quizzes/eco-misc.js",
  "./data/quizzes/eco-reforms-fin.js",
  "./data/quizzes/env-biodiversity.js",
  "./data/quizzes/env-climate.js",
  "./data/quizzes/env-ecology.js",
  "./data/quizzes/env-misc.js",
  "./data/quizzes/env-spheres.js",
  "./data/quizzes/geo-atmosphere.js",
  "./data/quizzes/geo-earth-time.js",
  "./data/quizzes/geo-india-agri-min.js",
  "./data/quizzes/geo-india-parks.js",
  "./data/quizzes/geo-india-physio.js",
  "./data/quizzes/geo-india-rivers.js",
  "./data/quizzes/geo-lithosphere.js",
  "./data/quizzes/geo-oceans.js",
  "./data/quizzes/geo-universe.js",
  "./data/quizzes/geo-world-facts.js",
  "./data/quizzes/history-anc-gupta.js",
  "./data/quizzes/history-anc-ivc.js",
  "./data/quizzes/history-anc-mahajanapada.js",
  "./data/quizzes/history-anc-maurya.js",
  "./data/quizzes/history-anc-post-gupta.js",
  "./data/quizzes/history-anc-post-maurya.js",
  "./data/quizzes/history-anc-prehistoric.js",
  "./data/quizzes/history-anc-religious.js",
  "./data/quizzes/history-anc-sangam.js",
  "./data/quizzes/history-anc-sources.js",
  "./data/quizzes/history-anc-vedic.js",
  "./data/quizzes/history-intro.js",
  "./data/quizzes/history-med-bhakti-sufi.js",
  "./data/quizzes/history-med-early.js",
  "./data/quizzes/history-med-europeans.js",
  "./data/quizzes/history-med-maratha.js",
  "./data/quizzes/history-med-mughal.js",
  "./data/quizzes/history-med-sultanate.js",
  "./data/quizzes/history-misc.js",
  "./data/quizzes/history-mod-economic.js",
  "./data/quizzes/history-mod-expansion.js",
  "./data/quizzes/history-mod-freedom.js",
  "./data/quizzes/history-mod-socio.js",
  "./data/quizzes/misc-awards-books.js",
  "./data/quizzes/misc-defence-parks.js",
  "./data/quizzes/misc-firsts-superlatives.js",
  "./data/quizzes/misc-sports.js",
  "./data/quizzes/misc-un-orgs.js",
  "./data/quizzes/phy-elec-mag.js",
  "./data/quizzes/phy-instruments-si.js",
  "./data/quizzes/phy-mechanics.js",
  "./data/quizzes/phy-properties.js",
  "./data/quizzes/phy-waves-heat-light.js",
  "./data/quizzes/polity-amendment-union.js",
  "./data/quizzes/polity-evolution.js",
  "./data/quizzes/polity-local-bodies.js",
  "./data/quizzes/polity-misc.js",
  "./data/quizzes/polity-parliament-courts.js",
  "./data/quizzes/polity-rights-duties.js",
  "./data/quizzes/polity-schedules-preamble.js",
  "./data/quizzes/world-history-ancient.js",
  "./data/quizzes/world-history-medieval.js",
  "./data/quizzes/world-history-misc.js",
  "./data/quizzes/world-history-modern.js"
];

self.addEventListener("install", (event) => {
  // Fast shell cache so first page render/activation never stalls
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith("lucent-gk-pwa-") && k !== CACHE_NAME)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
    // Pre-cache all 76 quiz files quietly in small batches for 100% offline use
    const cache = await caches.open(CACHE_NAME);
    for (let i = 0; i < QUIZ_ASSETS.length; i += 8) {
      const batch = QUIZ_ASSETS.slice(i, i + 8);
      await Promise.allSettled(batch.map(async (url) => {
        const hit = await cache.match(url);
        if (!hit) {
          const resp = await fetch(url);
          if (resp && resp.ok) await cache.put(url, resp);
        }
      }));
    }
  })());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).then((resp) => {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then((c) => c.put("./index.html", clone));
        return resp;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Always check network first for manifest and icons so WebAPK minting gets the latest icon
  if (reqUrl.pathname.endsWith("manifest.json") || /\.(png|svg)$/i.test(reqUrl.pathname)) {
    event.respondWith(
      fetch(event.request).then((resp) => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      });
    })
  );
});
