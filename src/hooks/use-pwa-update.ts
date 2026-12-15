import { useEffect, useState } from 'react'

export type StatusAtualizacaoPwa = 'idle' | 'disponivel'

export function usePwaUpdate() {
  const [status, setStatus] = useState<StatusAtualizacaoPwa>('idle')

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return

    const notificar = () => setStatus('disponivel')
    import('../pwaRegister').then(({ registerPwaServiceWorker }) => {
      registerPwaServiceWorker(notificar)
    })
  }, [])

  return { status }
}
