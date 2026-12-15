/**
 * Registrar o Service Worker PWA para suporte offline e instalabilidade.
 *
 * Estratégia pensada para que atualizações cheguem aos usuários SEM
 * desinstalar/reinstalar o PWA:
 *  - updateViaCache: 'none' → o navegador sempre busca o /sw.js direto da rede
 *    (nunca do cache HTTP), então o byte-compare de atualização é confiável.
 *  - O SW em si faz skipWaiting + clients.claim e limpa caches antigos.
 *  - Quando uma nova versão assume, a página é avisada (callback + evento)
 *    para mostrar o banner "Atualizar agora".
 */

export type PwaUpdateNotifier = (motivo: 'nova-versao' | 'sw-substituido') => void

/** Última registration conhecida, para o botão "Atualizar agora". */
let registroAtual: ServiceWorkerRegistration | null = null
/** Se havia um SW controlando a página quando ela carregou. */
let haviaControllerAoCarregar = false

/** Recarrega a página assim que o novo SW assumir o controle. */
export function aplicarAtualizacaoPwa() {
  const registration = registroAtual

  if (registration?.waiting) {
    // Novo SW ainda aguardando: pede para ativar agora.
    registration.waiting.postMessage({ type: 'SKIP_WAITING' })
    // Redundância: se o controllerchange não disparar, recarrega direto.
    setTimeout(() => window.location.reload(), 3000)
    return
  }

  // SW novo já assumiu (skipWaiting automático): basta recarregar —
  // a navegação é network-first, então o index.html novo vem da rede.
  window.location.reload()
}

export function registerPwaServiceWorker(notificar?: PwaUpdateNotifier) {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return

  haviaControllerAoCarregar = !!navigator.serviceWorker.controller

  // Quando o novo SW assumir o controle de uma página que já tinha SW,
  // recarrega para rodar o bundle novo (só se o usuário já viu o aviso clicando —
  // mas como o SW novo faz skipWaiting, o reload aqui mantém todos atualizados).
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (haviaControllerAoCarregar) {
      notificar?.('sw-substituido')
    }
  })

  navigator.serviceWorker
    .register('/sw.js', { scope: '/', updateViaCache: 'none' })
    .then((registration) => {
      registroAtual = registration
      console.log('[PWA] Service Worker registrado com sucesso:', registration.scope)

      registration.addEventListener('updatefound', () => {
        const installingWorker = registration.installing
        if (!installingWorker) return
        installingWorker.addEventListener('statechange', () => {
          if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
            // Nova versão instalada (o SW novo fará skipWaiting sozinho).
            notificar?.('nova-versao')
          }
        })
      })

      // Mensagem enviada pelo SW na ativação (clients.claim).
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data?.type === 'SW_ACTIVATED' && haviaControllerAoCarregar) {
          notificar?.('sw-substituido')
        }
      })
    })
    .catch((error) => {
      console.error('[PWA] Erro ao registrar Service Worker:', error)
    })
}
