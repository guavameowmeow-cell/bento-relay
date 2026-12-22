// 接收背景推播並顯示通知。這裡不快取任何頁面，更新網站後會直接生效。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.title || '叮！換你了', {
    body: d.body || '請打開網頁查看最新進度。',
    tag: d.tag || 'bento', icon: 'icon-192.png', vibrate: [200, 100, 200], requireInteraction: true
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(list => list[0] ? list[0].focus() : self.clients.openWindow('./')));
});
