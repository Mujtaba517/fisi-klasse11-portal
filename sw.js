/* Lernova service worker.
   CACHE is the version. Activate removes outdated Lernova caches.
   Install precaches the app shell and calls skipWaiting(); activate calls clients.claim()
   so an update takes control without waiting for every tab to close.
   HTML navigations are network-first and fall back to the cache, then offline.html.
   Other same-origin GETs are stale-while-revalidate.
   Video files are not intercepted, so range playback stays with the browser,
   and nothing over RUNTIME_BYTE_CAP is written into the runtime cache. */
var CACHE = 'lernova-v48-inline-20261221';
var RUNTIME_BYTE_CAP = 512 * 1024;
var PRECACHE = [
  './lernraum-languages.js?v=menu26',
  './ap-training.js?v=lang19',
  './ap-training.css',
  './ap-training.html',
  './ap-private-loader.js?v=tri22',
  './ap-question-trainer.js?v=tri22',
  './ap-question-trainer.css?v=tri22',
  './learning-archive.js',
  './learning-library.js?v=trash34',
  './fu10-diagrams.js?v=fu18',
  './learning-fuit10.js?v=trash34',
  './assets/fu10/accesspoint.webp',
  './assets/fu10/dom-print.jpg',
  './assets/fu10/lanrack.webp',
  './assets/fu10/light-pattern.jpg',
  './assets/fu10/phone-a.jpg',
  './assets/fu10/phone-b.jpg',
  './assets/fu10/rj45-detail.webp',
  './assets/fu10/shield.png',
  './assets/fu10/speaker-a.jpg',
  './assets/fu10/speaker-b.jpg',
  './assets/fu10/translator-a.jpg',
  './assets/fu10/translator-b.jpg',
  './assets/fu10/baum.png',
  './assets/fu10/bridge.png',
  './assets/fu10/buero.png',
  './assets/fu10/bus.png',
  './assets/fu10/dom-a.png',
  './assets/fu10/dom-b.png',
  './assets/fu10/dom-c.png',
  './assets/fu10/dom.png',
  './assets/fu10/dose-innen.jpg',
  './assets/fu10/dose.jpg',
  './assets/fu10/duplex.png',
  './assets/fu10/e2000.jpg',
  './assets/fu10/fasern.jpg',
  './assets/fu10/hub.png',
  './assets/fu10/kapsel.jpg',
  './assets/fu10/kern.jpg',
  './assets/fu10/keystone.jpg',
  './assets/fu10/lanwan.png',
  './assets/fu10/lc-duplex.jpg',
  './assets/fu10/lc.jpg',
  './assets/fu10/leitung.jpg',
  './assets/fu10/lsa.jpg',
  './assets/fu10/mail.jpg',
  './assets/fu10/masche.png',
  './assets/fu10/module.jpg',
  './assets/fu10/netz.png',
  './assets/fu10/nic-copper.webp',
  './assets/fu10/nic-fiber.webp',
  './assets/fu10/nic.png',
  './assets/fu10/nic2.png',
  './assets/fu10/optik.jpg',
  './assets/fu10/p2p.png',
  './assets/fu10/paare.jpg',
  './assets/fu10/panel.jpg',
  './assets/fu10/patch.jpg',
  './assets/fu10/pins.jpg',
  './assets/fu10/ports.jpg',
  './assets/fu10/pt.png',
  './assets/fu10/repeater.png',
  './assets/fu10/ring.png',
  './assets/fu10/rj45.jpg',
  './assets/fu10/router.png',
  './assets/fu10/sc.jpg',
  './assets/fu10/sfp.jpg',
  './assets/fu10/st.jpg',
  './assets/fu10/stern.png',
  './assets/fu10/stp.png',
  './assets/fu10/strecke.png',
  './assets/fu10/switch.png',
  './assets/fu10/web.jpg',
  './lesson-practice-data.js?v=practice20',
  './lesson-practice-i18n.js?v=tri21',
  './lesson-practice.js?v=tri21',
  './learning-klasse11.js?v=unterricht24',
  './klasse11-workbook.js?v=workbook25',
  './lumo-adventure.js?v=45',
  './lumo-adventure.css?v=35',
  './lumo-network.js?v=37',
  './lumo-network.css?v=37',
  './klasse10-review.js?v=schule42',
  './lernraum.js?v=schule42',
  './supabase-lite.js?v=accounts47',
  './lesson-trash.js?v=34',
  './subject-editor.js?v=34',
  './catalog-editor.js?v=48',
  './subject-editor.css?v=48',
  './lernraum-icons.js',
  './lernraum.css?v=pause38',
  './assets/lumo.webp',
  './assets/mark.svg',
  './learning-osi.js?v=1',
  './learning-osi.css',
  './learning-ihk.js?v=20261217',
  './learning-labs.js?v=20261217',
  './learning-updates.css',
  './learning-catalog.js?v=20261218-catalog',
  './learning-revised.js?v=20261116-mobile-quality',
  './learning-expanded.js?v=20261218-catalog',
  './learning-media.js?v=20261116-mobile-quality',
  './lumo-template-v2.js',
  './lumo-motion-v2.js',
  './mascot.js?v=20261116-cat',
  './assets/mascot/cat.webp',

  './',
  './index.html',
  './offline.html',
  './manifest.json',
  './appearance.css',
  './login-lumo.css',
  './lumo-site.css',
  './lumo.css',
  './styles.css',
  './admin-panel.js',
  './appearance.js',
  './auth.js?v=net37',
  './explainers-data.js',
  './grades.js',
  './guide.js',
  './lesson.js',
  './lessons/aeup.js',
  './lessons/bgwp.js',
  './lessons/fachpraxis.js',
  './lessons/fachpraxis-ios.js',
  './learning-fachpraxis-ios.js',
  './lessons/grade-10/aeup.js',
  './lessons/grade-10/bgwp.js',
  './lessons/grade-10/fuit.js',
  './lessons/grade-10/ittechnik.js',
  './lessons/grade-10/projekt.js',
  './lessons/grade-10/pug.js',
  './lessons/it-systeme.js',
  './lessons/it-technik.js',
  './lessons/pug.js',
  './login-lumo.js',
  './lumo.js',
  './profile-link.js',
  './quiz-app.js',
  './quiz-index.js',
  './quiz/aeup.js',
  './quiz/bgwp.js',
  './quiz/fachpraxis.js',
  './quiz/it-systeme.js',
  './quiz/it-technik.js',
  './quiz/k10-aeup.js',
  './quiz/k10-bgwp.js',
  './quiz/k10-fuit.js',
  './quiz/k10-ittechnik.js',
  './quiz/k10-projekt.js',
  './quiz/k10-pug.js',
  './quiz/legacy.js',
  './quiz/pug.js',
  './script.js',
  './settings.js',
  './shell.js',
  './supabase-config.js',
  './supabase-lite.js',
  './supabase-lite.js?v=accounts27',
  './supabase-lite.js?v=accounts30',
  './theme-init.js',
  './theme-init.js?v=settings39',
  './users.js',
  './assets/icons/apple-touch-icon.png?v=book12',
  './assets/icons/icon-192.png?v=book12',
  './assets/icons/icon-512.png?v=book12',
  './assets/icons/icon-maskable-512.png?v=book12',
  './assets/icons/icon-maskable-source.svg',
  './assets/icons/icon-source.svg',
  './admin.html',
  './aeup.html',
  './assets/favicon.svg',
  './assets/fonts/inter-latin.woff2',
  './assets/fonts/vazirmatn-arabic.woff2',
  './assets/lernova-mark.svg',
  './bgwp.html',
  './explainers.html',
  './fachpraxis.html',
  './flashcards.html',
  './it-systeme.html',
  './it-technik.html',
  './k10-aeup.html',
  './k10-bgwp.html',
  './k10-fuit.html',
  './k10-ittechnik.html',
  './k10-projekt.html',
  './k10-pug.html',
  './klasse-10.html',
  './lf6.html',
  './lf7.html',
  './lf8.html',
  './lf9.html',
  './login-lumo.css?v=20261116cat',
  './login-lumo.js?v=en46',
  './mascot.js?v=20261116cat',
  './login.html',
  './preview-lumo.html',
  './profile.html',
  './progress.html',
  './pug.html',
  './quiz.html',
  './settings.html',
  './settings.js?v=20261110c',
  './styles.css?v=20261110c'
];

function isHeavyMedia(url) {
  return /\.(?:mp4|webm|m4v|mov|ogv|mkv)(?:$|\?)/i.test(url.pathname);
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

function purgeOldCaches() {
  return caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) {
      return key.startsWith('lernova-') && key !== CACHE;
    }).map(function (key) {
      return caches.delete(key);
    }));
  });
}

self.addEventListener('activate', function (event) {
  event.waitUntil(
    purgeOldCaches().then(function () {
      return self.clients.claim();
    }).then(function () {
      return self.clients.matchAll({ type: 'window' });
    }).then(function (clients) {
      clients.forEach(function (client) {
        client.postMessage({ type: 'lernova-sw-active', cache: CACHE });
      });
    })
  );
});

function storeIfSmall(cache, request, response) {
  if (!response || !response.ok || response.type !== 'basic' || response.status === 206) return;
  var type = (response.headers.get('content-type') || '').toLowerCase();
  if (type.indexOf('video/') === 0) return;
  var lenHeader = response.headers.get('content-length');
  var len = lenHeader ? Number(lenHeader) : 0;
  if (len > RUNTIME_BYTE_CAP) return;
  var copy = response.clone();
  if (!len) {
    copy.blob().then(function (blob) {
      if (blob.size > RUNTIME_BYTE_CAP) return;
      cache.put(request, new Response(blob, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers
      })).catch(function () {});
    }).catch(function () {});
    return;
  }
  cache.put(request, copy).catch(function () {});
}

function cachedPage(request) {
  return caches.open(CACHE).then(function (cache) {
    return cache.match(request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return cache.match('./offline.html');
    });
  });
}

function networkFirstNavigation(request) {
  return fetch(request).then(function (response) {
    if (response && response.ok && response.type === 'basic') {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) {
        cache.put(request, copy).catch(function () {});
      });
    }
    return response;
  }).catch(function () {
    return cachedPage(request).then(function (cached) {
      if (cached) return cached;
      return new Response('<!DOCTYPE html><meta charset="utf-8"><title>Offline | Lernova</title><p>Du bist offline</p>', {
        status: 503,
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      });
    });
  });
}

function staleWhileRevalidate(request) {
  return caches.open(CACHE).then(function (cache) {
    // Match versioned dashboard assets exactly, including the first request
    // for a future release. Other documents keep their offline fallback.
    var url = new URL(request.url);
    var pinned = url.searchParams.has('v') &&
      /\/(?:supabase-lite\.js|lumo-network\.(?:js|css)|lumo-adventure\.(?:js|css)|lesson-trash\.js|catalog-editor\.js|subject-editor\.(?:js|css)|lernraum\.(?:js|css)|lernraum-languages\.js|ap-training\.js|ap-private-loader\.js|ap-question-trainer\.(?:js|css)|fu10-diagrams\.js|klasse10-review\.js|klasse11-workbook\.js|learning-klasse11\.js|learning-fuit10\.js|learning-library\.js|lesson-practice(?:-data|-i18n)?\.js|auth\.js)$/.test(url.pathname);
    return cache.match(request, { ignoreSearch: !pinned }).then(function (cached) {
      var network = fetch(request).then(function (response) {
        storeIfSmall(cache, request, response);
        return response;
      }).catch(function () {
        return cached;
      });
      if (cached) return cached;
      return network.then(function (response) {
        return response || new Response('', { status: 504, statusText: 'Offline' });
      });
    });
  });
}

self.addEventListener('message', function (event) {
  if (!event.data || event.data.type !== 'lernova-purge-old-caches') return;
  event.waitUntil(purgeOldCaches());
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/sw.js')) return;
  if (isHeavyMedia(url)) return;
  if (request.headers.has('range')) return;

  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(networkFirstNavigation(request));
    return;
  }
  event.respondWith(staleWhileRevalidate(request));
});

