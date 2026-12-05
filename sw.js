/* Service worker của SFY: cho phép cài như ứng dụng và mở được khi mất mạng.
   Cách làm: luôn lấy bản mới từ mạng trước (để cập nhật hiện ngay), lưu lại một bản;
   mất mạng thì dùng bản đã lưu. Chỉ lưu file của chính web (không lưu Google Dịch, nhạc…). */
const CACHE = "sfy-v1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png"])).catch(() => {})); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if(r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if(res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r, {ignoreSearch: r.mode === "navigate"}).then(m => m || (r.mode === "navigate" ? caches.match("./index.html") : undefined))));
});
