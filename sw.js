// 旧缓存脚本已停用：立即注销所有 Service Worker 并清空缓存
self.addEventListener('install', function(e) {
  self.skipWaiting();
});
self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(names) {
      return Promise.all(names.map(function(n) { return caches.delete(n); }));
    }).then(function() { return self.registration.unregister(); })
  );
});
