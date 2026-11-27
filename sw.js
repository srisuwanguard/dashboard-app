const CACHE_NAME = 'gas-pwa-wrapper-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // ปล่อยให้ดึงข้อมูลออนไลน์ตามปกติ (ไม่แคชหน้า GAS เพื่อป้องกันข้อมูลไม่อัปเดต)
  event.respondWith(fetch(event.request));
});