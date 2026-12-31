// 권유진 대시보드 오프라인 보관(서비스 워커)
// 화면(HTML)과 자료(JSON)는 늘 새로 받아 보고, 끊겼을 때만 보관본을 쓴다.
// 그림 · 글꼴 · 라이브러리는 보관본을 먼저 보여 주고 뒤에서 새로 받아 둔다.
const V = "map-v17", SHELL = ["./", "index.html", "vendor/tabler.purged.css", "assets/kyj.webp", "assets/app/icon-192.png", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && !k.startsWith("map-voice")).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if(r.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith(".apk")) return;           // 바깥 주소(GitHub 등)와 안드로이드 앱 파일은 그대로
  const fresh = r.mode === "navigate" || /\.(html|json)$/.test(u.pathname) || u.pathname.endsWith("/");
  if(fresh){
    e.respondWith(fetch(r).then(res => { if(res.ok){ const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; })
      .catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(r).then(m => { const net = fetch(r).then(res => { if(res.ok){ const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; }).catch(() => m); return m || net; }));
});
