'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "e29491ec3420cebdc1683891293d83d4",
"assets/AssetManifest.bin.json": "a8c648e39fb0952c3da8dd39bc7099d3",
"assets/AssetManifest.json": "716f7883afa65431981339efaf2920a7",
"assets/assets/fonts/Tajawal-Regular.ttf": "e3fe295c55a0cb720f766bccc5eecf63",
"assets/assets/images/add-signs-svgrepo-com.png": "e53fdeb0af43bcdd1dff583993d22151",
"assets/assets/images/add_product.png": "4ae12ad96bf273e2673a99d23dfe92a7",
"assets/assets/images/box-svgrepo-com.png": "a071287fdf4678889dbd3b81eb50b21b",
"assets/assets/images/buy-svgrepo-com.png": "2d6c5d4dd92b21ec8a4a1b40ed232c6b",
"assets/assets/images/cancel-error-svgrepo-com.png": "616a2640ca27df625844459605a2be27",
"assets/assets/images/clipboard-svgrepo-com.png": "f1999ac2a4ba08d17372d64ceba072e8",
"assets/assets/images/contract-document-svgrepo-com.png": "049c6086d535a4aa73ac1d6c8142a0d3",
"assets/assets/images/delivery-man-box-svgrepo-com.png": "2533b4cf6366fe9c50f54b4d24cab4da",
"assets/assets/images/error-svgrepo-com.png": "2130cf850defd80087621453292a7a82",
"assets/assets/images/file-add-svgrepo-com.png": "f259fd678bfbbb8cfd794025f0581cc0",
"assets/assets/images/folder-svgrepo-com.png": "c626a23689111c5cb0f6fe4bbe024d09",
"assets/assets/images/folder-ui-svgrepo-com.png": "97ae557da6b36851b90c606d3a0a0ba5",
"assets/assets/images/inspection-svgrepo-com.png": "cefa345adbdbf8484d396d837783762c",
"assets/assets/images/invoice-bill-svgrepo-com%2520(1).png": "97f3956f9bf176fd9119b21b29df3ffa",
"assets/assets/images/invoice-bill-svgrepo-com.png": "fde1fdad59659f06000f0c8ef797a069",
"assets/assets/images/invoice-svgrepo-com.png": "52497ff58189358cab26c88ac7c2cb88",
"assets/assets/images/invoice-ticket-svgrepo-com.png": "051e519832e68d3d8311af799437c9b8",
"assets/assets/images/left-arrow-back-svgrepo-com.png": "d7cba2ba6bd6f6121a13e89d33e9f977",
"assets/assets/images/logo_v.jpg": "ad4b58b155eff27d26b08d9e5f3dcf26",
"assets/assets/images/money-svgrepo-com.png": "684c41e01e966bb8ce387165e9f98a1a",
"assets/assets/images/notepad-svgrepo-com.png": "101b6fc140c179f1da0df996f1c87c6b",
"assets/assets/images/notification-bell-svgrepo-com.png": "dbe6dddf4fc3532062b21fc4804d3d67",
"assets/assets/images/out.png": "358e0a007cd89454e407988019ebe7c7",
"assets/assets/images/package-box-svgrepo-com.png": "0139ed8ab65f4b67284bf2666109462e",
"assets/assets/images/process.png": "ff6253827da8c05f10febc15a3948982",
"assets/assets/images/sale-report-report-svgrepo-com.png": "5dbd83f033dd39077a39e190d44cc602",
"assets/assets/images/salesman-svgrepo-com.png": "0dd4b35e1c04edbd823240ef668901a4",
"assets/assets/images/search.png": "a580cd0a5e9eb7c2ed412ee09be9fa14",
"assets/assets/images/statistics.png": "3ed33267572182be70033de8339cf34b",
"assets/assets/images/stock.png": "1f80321e569c72c036205d9b16eea4ab",
"assets/assets/images/success-svgrepo-com.png": "b46b0c77e1350b095d47995db8713ec7",
"assets/assets/images/swiseLogo.jpg": "096b70b335540cc40d0c169c3551356a",
"assets/assets/images/test_card.png": "7aa0f605fe590d8d5ff6f92fe2f4a2ee",
"assets/assets/images/transaction-money-svgrepo-com.png": "3add6ecc3debf6d7918a4112992441cc",
"assets/assets/images/transfer-svgrepo-com.png": "6bfb78427877ee2b783b1673e1b0f7cb",
"assets/assets/images/truck-svgrepo-com.png": "fc6a0dff5794532b842aa63d8c11d4cf",
"assets/assets/images/user-male-svgrepo-com.png": "9440e1f8c14d17feb8840c52dc051c53",
"assets/assets/images/warehouse-svgrepo-com%2520(1).png": "ae99745ff0cad83fb251b61d6ba11952",
"assets/assets/svg/store-shop-market-ecommerce-svgrepo-com%2520(1).svg": "45f9bfbd4e2c9ba2d67b39ba9dcab0a1",
"assets/assets/svg/warehouse-svgrepo-com.svg": "c78a87ebf6ae0ec9cbd476f47463fe56",
"assets/FontManifest.json": "2436ddce9876456f14931d1cb2fc30de",
"assets/fonts/MaterialIcons-Regular.otf": "1cf918862a84710520ce2c851f77818b",
"assets/NOTICES": "8dca1eeb90e345014f2c52762c2f3112",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "7aa46423d76ba0cfbb35877fad38e1a0",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "9114bc70a94afe0bb0d71c618b136ce6",
"/": "9114bc70a94afe0bb0d71c618b136ce6",
"main.dart.js": "7ac18fa41ea14eb4f16a08f46ba87708",
"manifest.json": "9e35a4a907e9bffb41812bc38c58954e",
"version.json": "b22a91a9be551e7a857c3573b835f8a2"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
