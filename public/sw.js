// PRAFESTA Service Worker — atualizações imediatas, offline e resiliência
//
// Estratégia de cache:
//   - index.html / navegação: NETWORK-FIRST com cache: 'no-store' (nova publicação
//     aparece no próximo carregamento; cache só serve como fallback offline).
//   - JS/CSS sem hash no nome: NETWORK-FIRST (mesmo motivo).
//   - Assets imutáveis com hash (/assets/arquivo-<hash>.js|css): CACHE-FIRST
//     (o nome muda a cada build, então nunca ficam obsoletos).
//   - Demais assets estáticos (ícones, fontes, imagens): STALE-WHILE-REVALIDATE.
//
// Atualização: skipWaiting + clients.claim na ativação + limpeza de caches de
// versões antigas, garantindo que a nova versão assuma sem reinstalar o PWA.

const CACHE_VERSION = 'v2'
const CACHE_NAME = `prafesta-cache-${CACHE_VERSION}`

const PRECACHE_ASSETS = [
  '/manifest.webmanifest',
  '/favicon.svg',
  '/favicon.ico',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/icon-maskable-192x192.png',
  '/icons/icon-maskable-512x512.png',
  '/icons/apple-touch-icon.png',
  '/offline.html',
]

// Instalação: precache do shell e ativação imediata (skipWaiting)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
        await cache.addAll(PRECACHE_ASSETS)
      } catch (err) {
        console.warn('[PWA SW] Falha parcial no precache inicial:', err)
      }
      return self.skipWaiting()
    }),
  )
})

// Ativação: remove TODA versão antiga do cache e assume o controle das abas abertas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => {
        clients.forEach((client) =>
          client.postMessage({ type: 'SW_ACTIVATED', version: CACHE_VERSION }),
        )
      }),
  )
})

// Mensagens da página (botão "Atualizar agora")
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})

// Arquivo Vite imutável: /assets/index-Cj4x9f.js, /assets/vendor-Ab12cd34.css ...
function isHashedAsset(url) {
  return /^\/assets\/.+[-.][A-Za-z0-9_-]{6,}\.(js|mjs|css|woff2?)$/.test(url.pathname)
}

function isNavigationRequest(request) {
  return request.mode === 'navigate'
}

function isDocumentLike(url) {
  return url.pathname === '/' || url.pathname === '/index.html' || url.pathname.endsWith('.html')
}

async function networkFirstNavigation(request) {
  try {
    // cache: 'no-store' ignora o cache HTTP do navegador para index.html,
    // garantindo que uma nova publicação chegue no próximo carregamento.
    const response = await fetch(request, { cache: 'no-store' })
    if (response && response.status === 200 && response.type === 'basic') {
      const cache = await caches.open(CACHE_NAME)
      cache.put(request, response.clone())
    }
    return response
  } catch (err) {
    const cached = (await caches.match(request)) || (await caches.match('/index.html'))
    if (cached) return cached
    const offline = await caches.match('/offline.html')
    if (offline) return offline
    return new Response(
      '<h1>PRAFESTA — Sem Conexão</h1><p>Conecte-se à internet para acessar o portal de assinaturas corporativas.</p>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' }, status: 503 },
    )
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request, { cache: 'no-store' })
    if (response && response.status === 200) {
      const cache = await caches.open(CACHE_NAME)
      cache.put(request, response.clone())
    }
    return response
  } catch (err) {
    const cached = await caches.match(request)
    if (cached) return cached
    return Response.error()
  }
}

async function cacheFirstImmutable(request) {
  const cached = await caches.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response && response.status === 200) {
    const cache = await caches.open(CACHE_NAME)
    cache.put(request, response.clone())
  }
  return response
}

async function staleWhileRevalidate(request) {
  const cached = await caches.match(request)
  const network = fetch(request)
    .then((response) => {
      if (response && response.status === 200) {
        caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()))
      }
      return response
    })
    .catch(() => undefined)
  return cached || (await network) || Response.error()
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)

  // Apenas GET, mesma origem (cross-origin nunca é interceptado)
  if (request.method !== 'GET' || url.origin !== self.location.origin) {
    return
  }

  // Ignorar API do PocketBase e skip.js (respostas de auth/assinatura nunca em cache)
  if (url.pathname.startsWith('/api/') || url.pathname.includes('/skip.js')) {
    return
  }

  // Navegação / documentos HTML: NETWORK-FIRST (obrigatório para receber a versão nova)
  if (isNavigationRequest(request) || isDocumentLike(url)) {
    event.respondWith(networkFirstNavigation(request))
    return
  }

  // Assets imutáveis com hash: CACHE-FIRST
  if (isHashedAsset(url)) {
    event.respondWith(cacheFirstImmutable(request))
    return
  }

  // Demais assets estáticos (ícones, fontes, imagens): STALE-WHILE-REVALIDATE
  event.respondWith(staleWhileRevalidate(request))
})
