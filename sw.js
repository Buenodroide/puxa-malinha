// Service worker do Puxa Malinha.
// Guarda a tela do app (página e ícones) para abrir rápido e permitir a instalação.
// Os dados ficam guardados pelo próprio app, no aparelho, e são enviados quando a conexão volta.
// Ao mudar qualquer arquivo da tela, aumente a versão abaixo (v2, v3...).
const VERSAO = 'puxa-v6';
const CASCA = ['./', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(CASCA.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Rede primeiro (até 4 s), para pegar sempre a versão mais nova da tela;
// sem internet, usa a cópia guardada. Chamadas ao Apps Script não passam por aqui.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // "no-cache": confere com o GitHub se há versão nova (o GitHub guarda a página em cache por 10 min)
  const daRede = fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(VERSAO).then(c => c.put(e.request, copia)); }
    return r;
  });
  const limite = new Promise((_, nao) => setTimeout(() => nao(new Error('lento')), 4000));
  e.respondWith(
    Promise.race([daRede, limite])
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(r => r || daRede.catch(() => caches.match('index.html'))))
  );
});
