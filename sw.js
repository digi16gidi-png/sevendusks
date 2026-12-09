// Seven Dusks service worker (web / PWA build only; the claude.ai artifact never registers it).
// The cache name carries the build version (sw.js?v=BUILD), so a new release starts a fresh cache and drops the old one.
const V = new URL(self.location.href).searchParams.get("v") || "0", CK = "sd-" + V;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith("sd-") && k !== CK) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== self.location.origin || u.pathname.endsWith("/sw.js")) return;
  e.respondWith((async () => {
    const c = await caches.open(CK);
    if (r.mode === "navigate") { // always try the network first for the page itself so a release shows up immediately
      try { const res = await Promise.race([fetch(r, { cache: "no-cache" }), new Promise((_, no) => setTimeout(no, 3500))]); if (res && res.ok) c.put(r, res.clone()); return res; } catch (err) { const hit = await c.match(r, { ignoreSearch: true }); if (hit) return hit; return fetch(r); }
    }
    const hit = await c.match(r, { ignoreVary: true }); if (hit) return hit;
    const res = await fetch(r); if (res && res.ok && res.status === 200) c.put(r, res.clone()); return res;
  })());
});
