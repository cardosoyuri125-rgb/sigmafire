/* v150 - envie UMA vez: apaga as copias antigas e desliga o sw.js. Depois, so o HTML. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const nomes = await caches.keys();
  await Promise.all(nomes.map(n => caches.delete(n)));
  await self.clients.claim();
  const abertas = await self.clients.matchAll({ type: 'window' });
  await self.registration.unregister();
  /* so recarrega se havia copia guardada (evita ficar recarregando) */
  if (nomes.length) abertas.forEach(p => p.navigate(p.url).catch(() => {}));
})()));
