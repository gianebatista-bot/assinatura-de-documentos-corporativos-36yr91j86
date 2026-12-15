import { useState } from 'react'
import { RefreshCw, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePwaUpdate, type StatusAtualizacaoPwa } from '@/hooks/use-pwa-update'

interface AvisoAtualizacaoProps {
  status: StatusAtualizacaoPwa
  onAtualizar: () => void
  onDispensar: () => void
}

function AvisoAtualizacao({ status, onAtualizar, onDispensar }: AvisoAtualizacaoProps) {
  if (status !== 'disponivel') return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-50 flex flex-col items-center gap-3 border-t bg-background/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:justify-between sm:px-6"
    >
      <div className="flex items-center gap-3 text-center sm:text-left">
        <RefreshCw className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-sm font-medium text-foreground">Nova versão do aplicativo disponível.</p>
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={onAtualizar}>
          Atualizar agora
        </Button>
        <Button size="sm" variant="ghost" onClick={onDispensar}>
          <X className="mr-1 h-4 w-4" aria-hidden="true" />
          Depois
        </Button>
      </div>
    </div>
  )
}

export function PwaUpdateBanner() {
  const { status } = usePwaUpdate()
  const [dispensado, setDispensado] = useState(false)

  const exibir = status === 'disponivel' && !dispensado

  return (
    <AvisoAtualizacao
      status={exibir ? 'disponivel' : 'idle'}
      onAtualizar={() => aplicarAtualizacao()}
      onDispensar={() => setDispensado(true)}
    />
  )
}

function aplicarAtualizacao() {
  import('../pwaRegister').then(({ aplicarAtualizacaoPwa }) => aplicarAtualizacaoPwa())
}
