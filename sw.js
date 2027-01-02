// 권유진 대시보드 오프라인 보관(서비스 워커)
// 화면(HTML)과 자료(JSON)는 늘 새로 받아 보고, 끊겼거나 3.5초 넘게 늦으면 보관본을 쓴다.
// 그림은 보관본을 먼저 보여 주고 뒤에서 새로 받아 둔다.
// 이름에 판 번호가 있거나 내용이 바뀌지 않는 큰 부품(차트 · 글꼴 · 목소리 계산 · 녹음 · 유토피아 · 천상세계)은 LIB 에 따로 두어 앱이 새 판이 돼도 다시 받지 않는다. 그 파일을 바꾸면 LIB 번호를 올린다. 유토피아 자료는 주소의 ?v= 숫자만 올리면 옛것이 지워진다.
// 처음 · 새 판에 담는 것(SHELL)은 서버에 바뀌었는지만 묻고(no-cache), 방금 화면이 받은 것은 다시 받지 않는다. 캐릭터 그림과 버전별 배경은 쓰는 버전 것만 화면이 따로 담는다(index.html 끝 controllerchange).
const V = "map-v36", LIB = "map-lib-1", SHELL = ["./", "vendor/tabler.purged.css", "vendor/space.js", "assets/app/icon-192.png", "manifest.webmanifest"];
const isLib = p => /\/vendor\/(ort|fonts)\/|\/vendor\/echarts-map-|\/assets\/(voice|utopia|heaven)\//.test(p);
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: "no-cache"})))).then(() => self.skipWaiting())); });
// 보관함은 같은 주소(kwonyujin119.github.io)의 다른 앱과 함께 쓴다 — 이름이 map- 으로 시작하는 것만 지운다
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("map-") && k !== V && k !== LIB && !k.startsWith("map-voice")).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if(r.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith(".apk")) return;           // 바깥 주소(GitHub 등)와 안드로이드 앱 파일은 그대로
  const lib = isLib(u.pathname), get = () => fetch(r).then(res => { if(res.status === 200){ const c = res.clone(); e.waitUntil(caches.open(lib ? LIB : V).then(x => x.put(r, c).then(() => lib && u.search ? x.keys().then(ks => Promise.all(ks.filter(k => { const o = new URL(k.url); return o.pathname === u.pathname && o.search !== u.search; }).map(k => x.delete(k)))) : 0)).catch(() => {})); } return res; });
  if(r.mode === "navigate" || /\.(html|json)$/.test(u.pathname) || u.pathname.endsWith("/")){
    const kept = () => caches.match(r, {ignoreSearch: true}).then(m => m || (r.mode === "navigate" ? caches.match("./") : undefined)), net = get();
    e.waitUntil(net.catch(() => {}));
    e.respondWith(Promise.race([net, new Promise(ok => setTimeout(ok, 3500)).then(() => caches.match(r, {ignoreSearch: true})).then(m => m || net)]).catch(() => kept().then(m => m || Response.error())));
    return;
  }
  e.respondWith(caches.match(r).then(m => { if(m && lib) return m; const net = get(); if(!m) return net; e.waitUntil(net.catch(() => {})); return m; }));
});
