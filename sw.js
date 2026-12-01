/* VOICE AGENT 20 — offline app shell.
   정적 자산은 캐시 우선, 화면(index.html)은 네트워크 우선으로 받아
   업데이트와 오프라인 실행을 동시에 만족시킵니다. */
var VERSION = "2.8.0";
var CACHE = "voice-agent-28-v" + VERSION;
var PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./README.md",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.png",
  "./assets/avatars/minjun-256.webp",
  "./assets/avatars/taeo-256.webp",
  "./assets/avatars/hajun-256.webp",
  "./assets/avatars/dohyun-256.webp",
  "./assets/avatars/seongho-256.webp",
  "./assets/avatars/junseo-256.webp",
  "./assets/avatars/jaehyun-256.webp",
  "./assets/avatars/woojin-256.webp",
  "./assets/avatars/minhyuk-256.webp",
  "./assets/avatars/eunho-256.webp",
  "./assets/avatars/seoyeon-256.webp",
  "./assets/avatars/jiwoo-256.webp",
  "./assets/avatars/haeun-256.webp",
  "./assets/avatars/yujin-256.webp",
  "./assets/avatars/sera-256.webp",
  "./assets/avatars/dain-256.webp",
  "./assets/avatars/narae-256.webp",
  "./assets/avatars/soyul-256.webp",
  "./assets/avatars/yuna-256.webp",
  "./assets/avatars/byeolha-256.webp",
  "./assets/voices/minjun.mp3",
  "./assets/voices/taeo.mp3",
  "./assets/voices/hajun.mp3",
  "./assets/voices/dohyun.mp3",
  "./assets/voices/seongho.mp3",
  "./assets/voices/junseo.mp3",
  "./assets/voices/jaehyun.mp3",
  "./assets/voices/woojin.mp3",
  "./assets/voices/minhyuk.mp3",
  "./assets/voices/eunho.mp3",
  "./assets/voices/seoyeon.mp3",
  "./assets/voices/jiwoo.mp3",
  "./assets/voices/haeun.mp3",
  "./assets/voices/yujin.mp3",
  "./assets/voices/sera.mp3",
  "./assets/voices/dain.mp3",
  "./assets/voices/narae.mp3",
  "./assets/voices/soyul.mp3",
  "./assets/voices/yuna.mp3",
  "./assets/voices/byeolha.mp3",
  "./assets/voices/pack/byeolha_again.mp3",
  "./assets/voices/pack/byeolha_cheer.mp3",
  "./assets/voices/pack/byeolha_done.mp3",
  "./assets/voices/pack/byeolha_hmm.mp3",
  "./assets/voices/pack/byeolha_ok.mp3",
  "./assets/voices/pack/byeolha_sorry.mp3",
  "./assets/voices/pack/byeolha_thanks.mp3",
  "./assets/voices/pack/byeolha_wait.mp3",
  "./assets/voices/pack/dain_again.mp3",
  "./assets/voices/pack/dain_cheer.mp3",
  "./assets/voices/pack/dain_done.mp3",
  "./assets/voices/pack/dain_hmm.mp3",
  "./assets/voices/pack/dain_ok.mp3",
  "./assets/voices/pack/dain_sorry.mp3",
  "./assets/voices/pack/dain_thanks.mp3",
  "./assets/voices/pack/dain_wait.mp3",
  "./assets/voices/pack/dohyun_again.mp3",
  "./assets/voices/pack/dohyun_cheer.mp3",
  "./assets/voices/pack/dohyun_done.mp3",
  "./assets/voices/pack/dohyun_hmm.mp3",
  "./assets/voices/pack/dohyun_ok.mp3",
  "./assets/voices/pack/dohyun_sorry.mp3",
  "./assets/voices/pack/dohyun_thanks.mp3",
  "./assets/voices/pack/dohyun_wait.mp3",
  "./assets/voices/pack/eunho_again.mp3",
  "./assets/voices/pack/eunho_cheer.mp3",
  "./assets/voices/pack/eunho_done.mp3",
  "./assets/voices/pack/eunho_hmm.mp3",
  "./assets/voices/pack/eunho_ok.mp3",
  "./assets/voices/pack/eunho_sorry.mp3",
  "./assets/voices/pack/eunho_thanks.mp3",
  "./assets/voices/pack/eunho_wait.mp3",
  "./assets/voices/pack/haeun_again.mp3",
  "./assets/voices/pack/haeun_cheer.mp3",
  "./assets/voices/pack/haeun_done.mp3",
  "./assets/voices/pack/haeun_hmm.mp3",
  "./assets/voices/pack/haeun_ok.mp3",
  "./assets/voices/pack/haeun_sorry.mp3",
  "./assets/voices/pack/haeun_thanks.mp3",
  "./assets/voices/pack/haeun_wait.mp3",
  "./assets/voices/pack/hajun_again.mp3",
  "./assets/voices/pack/hajun_cheer.mp3",
  "./assets/voices/pack/hajun_done.mp3",
  "./assets/voices/pack/hajun_hmm.mp3",
  "./assets/voices/pack/hajun_ok.mp3",
  "./assets/voices/pack/hajun_sorry.mp3",
  "./assets/voices/pack/hajun_thanks.mp3",
  "./assets/voices/pack/hajun_wait.mp3",
  "./assets/voices/pack/jaehyun_again.mp3",
  "./assets/voices/pack/jaehyun_cheer.mp3",
  "./assets/voices/pack/jaehyun_done.mp3",
  "./assets/voices/pack/jaehyun_hmm.mp3",
  "./assets/voices/pack/jaehyun_ok.mp3",
  "./assets/voices/pack/jaehyun_sorry.mp3",
  "./assets/voices/pack/jaehyun_thanks.mp3",
  "./assets/voices/pack/jaehyun_wait.mp3",
  "./assets/voices/pack/jiwoo_again.mp3",
  "./assets/voices/pack/jiwoo_cheer.mp3",
  "./assets/voices/pack/jiwoo_done.mp3",
  "./assets/voices/pack/jiwoo_hmm.mp3",
  "./assets/voices/pack/jiwoo_ok.mp3",
  "./assets/voices/pack/jiwoo_sorry.mp3",
  "./assets/voices/pack/jiwoo_thanks.mp3",
  "./assets/voices/pack/jiwoo_wait.mp3",
  "./assets/voices/pack/junseo_again.mp3",
  "./assets/voices/pack/junseo_cheer.mp3",
  "./assets/voices/pack/junseo_done.mp3",
  "./assets/voices/pack/junseo_hmm.mp3",
  "./assets/voices/pack/junseo_ok.mp3",
  "./assets/voices/pack/junseo_sorry.mp3",
  "./assets/voices/pack/junseo_thanks.mp3",
  "./assets/voices/pack/junseo_wait.mp3",
  "./assets/voices/pack/minhyuk_again.mp3",
  "./assets/voices/pack/minhyuk_cheer.mp3",
  "./assets/voices/pack/minhyuk_done.mp3",
  "./assets/voices/pack/minhyuk_hmm.mp3",
  "./assets/voices/pack/minhyuk_ok.mp3",
  "./assets/voices/pack/minhyuk_sorry.mp3",
  "./assets/voices/pack/minhyuk_thanks.mp3",
  "./assets/voices/pack/minhyuk_wait.mp3",
  "./assets/voices/pack/minjun_again.mp3",
  "./assets/voices/pack/minjun_cheer.mp3",
  "./assets/voices/pack/minjun_done.mp3",
  "./assets/voices/pack/minjun_hmm.mp3",
  "./assets/voices/pack/minjun_ok.mp3",
  "./assets/voices/pack/minjun_sorry.mp3",
  "./assets/voices/pack/minjun_thanks.mp3",
  "./assets/voices/pack/minjun_wait.mp3",
  "./assets/voices/pack/narae_again.mp3",
  "./assets/voices/pack/narae_cheer.mp3",
  "./assets/voices/pack/narae_done.mp3",
  "./assets/voices/pack/narae_hmm.mp3",
  "./assets/voices/pack/narae_ok.mp3",
  "./assets/voices/pack/narae_sorry.mp3",
  "./assets/voices/pack/narae_thanks.mp3",
  "./assets/voices/pack/narae_wait.mp3",
  "./assets/voices/pack/seongho_again.mp3",
  "./assets/voices/pack/seongho_cheer.mp3",
  "./assets/voices/pack/seongho_done.mp3",
  "./assets/voices/pack/seongho_hmm.mp3",
  "./assets/voices/pack/seongho_ok.mp3",
  "./assets/voices/pack/seongho_sorry.mp3",
  "./assets/voices/pack/seongho_thanks.mp3",
  "./assets/voices/pack/seongho_wait.mp3",
  "./assets/voices/pack/seoyeon_again.mp3",
  "./assets/voices/pack/seoyeon_cheer.mp3",
  "./assets/voices/pack/seoyeon_done.mp3",
  "./assets/voices/pack/seoyeon_hmm.mp3",
  "./assets/voices/pack/seoyeon_ok.mp3",
  "./assets/voices/pack/seoyeon_sorry.mp3",
  "./assets/voices/pack/seoyeon_thanks.mp3",
  "./assets/voices/pack/seoyeon_wait.mp3",
  "./assets/voices/pack/sera_again.mp3",
  "./assets/voices/pack/sera_cheer.mp3",
  "./assets/voices/pack/sera_done.mp3",
  "./assets/voices/pack/sera_hmm.mp3",
  "./assets/voices/pack/sera_ok.mp3",
  "./assets/voices/pack/sera_sorry.mp3",
  "./assets/voices/pack/sera_thanks.mp3",
  "./assets/voices/pack/sera_wait.mp3",
  "./assets/voices/pack/soyul_again.mp3",
  "./assets/voices/pack/soyul_cheer.mp3",
  "./assets/voices/pack/soyul_done.mp3",
  "./assets/voices/pack/soyul_hmm.mp3",
  "./assets/voices/pack/soyul_ok.mp3",
  "./assets/voices/pack/soyul_sorry.mp3",
  "./assets/voices/pack/soyul_thanks.mp3",
  "./assets/voices/pack/soyul_wait.mp3",
  "./assets/voices/pack/taeo_again.mp3",
  "./assets/voices/pack/taeo_cheer.mp3",
  "./assets/voices/pack/taeo_done.mp3",
  "./assets/voices/pack/taeo_hmm.mp3",
  "./assets/voices/pack/taeo_ok.mp3",
  "./assets/voices/pack/taeo_sorry.mp3",
  "./assets/voices/pack/taeo_thanks.mp3",
  "./assets/voices/pack/taeo_wait.mp3",
  "./assets/voices/pack/woojin_again.mp3",
  "./assets/voices/pack/woojin_cheer.mp3",
  "./assets/voices/pack/woojin_done.mp3",
  "./assets/voices/pack/woojin_hmm.mp3",
  "./assets/voices/pack/woojin_ok.mp3",
  "./assets/voices/pack/woojin_sorry.mp3",
  "./assets/voices/pack/woojin_thanks.mp3",
  "./assets/voices/pack/woojin_wait.mp3",
  "./assets/voices/pack/yujin_again.mp3",
  "./assets/voices/pack/yujin_cheer.mp3",
  "./assets/voices/pack/yujin_done.mp3",
  "./assets/voices/pack/yujin_hmm.mp3",
  "./assets/voices/pack/yujin_ok.mp3",
  "./assets/voices/pack/yujin_sorry.mp3",
  "./assets/voices/pack/yujin_thanks.mp3",
  "./assets/voices/pack/yujin_wait.mp3",
  "./assets/voices/pack/yuna_again.mp3",
  "./assets/voices/pack/yuna_cheer.mp3",
  "./assets/voices/pack/yuna_done.mp3",
  "./assets/voices/pack/yuna_hmm.mp3",
  "./assets/voices/pack/yuna_ok.mp3",
  "./assets/voices/pack/yuna_sorry.mp3",
  "./assets/voices/pack/yuna_thanks.mp3",
  "./assets/voices/pack/yuna_wait.mp3"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) { return caches.delete(k); }
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") { return; }
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) { return; }

  /* 앱 화면(내비게이션): 네트워크 우선, 실패하면 캐시된 첫 화면 */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put("./index.html", copy); });
        return res;
      }).catch(function () {
        return caches.match("./index.html").then(function (hit) {
          return hit || caches.match("./");
        });
      })
    );
    return;
  }

  /* 그 밖의 자산: 캐시 우선 */
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) { return hit; }
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
