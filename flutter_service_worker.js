// 예전 Flutter 웹판(2026-12-25 까지 이 주소)이 남긴 서비스 워커를 끄는 파일.
// 예전에 들어온 브라우저가 업데이트를 확인하면 이 파일을 받아 캐시를 지우고 스스로 등록을 푼 뒤 새 Godot 판으로 다시 연다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
