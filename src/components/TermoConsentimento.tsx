import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'

interface TermoConsentimentoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Termo de consentimento LGPD exibido no cadastro do colaborador. O texto
// completo vive aqui e é aberto em modal a partir do checkbox de aceite.
export const TermoConsentimentoDialog: React.FC<TermoConsentimentoDialogProps> = ({
  open,
  onOpenChange,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-slate-900 border-slate-700 text-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-white text-base">
            Termo de Consentimento LGPD — uso e armazenamento de dados pessoais
          </DialogTitle>
          <DialogDescription className="text-slate-400 text-xs">
            Lei nº 13.709/2018 (Lei Geral de Proteção de Dados)
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[55vh] pr-3">
          <div className="space-y-3 text-sm text-slate-200">
            <p>
              A <strong>PRAFESTA Indústria e Comércio de Embalagens Ltda.</strong> (CNPJ
              56.173.131/0001-25), com endereço na Rua Antônio da Cunha Leite, 615, acesso Rod. Arão
              Sahm, 80, Portão, Atibaia/SP, é a responsável pelo tratamento dos seus dados pessoais
              neste portal, conforme a Lei nº 13.709/2018 (LGPD).
            </p>

            <div>
              <h4 className="font-semibold text-white">Quais dados são coletados</h4>
              <p>Nome completo, e-mail corporativo, CPF e o setor em que você atua.</p>
            </div>

            <div>
              <h4 className="font-semibold text-white">Para que são usados</h4>
              <p>
                Para identificar você como colaborador e manter o controle de assinatura de
                documentos corporativos (termos, políticas e regimentos) e de conclusão de
                treinamentos — inclusive para gerar certificados e comprovantes de ciência.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white">Como são armazenados</h4>
              <p>
                Os dados ficam armazenados de forma segura, com acesso restrito à coordenação
                responsável e a você mesmo. O CPF é usado como dado de acesso e aparece mascarado
                (***.***.XXX-XX) nas telas do aplicativo.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white">Por quanto tempo</h4>
              <p>
                Enquanto durar a sua relação com a PRAFESTA e pelo prazo necessário para manter os
                registros de assinatura e de treinamento.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white">Seus direitos</h4>
              <p>
                A qualquer momento você pode solicitar o <strong>acesso</strong> aos seus dados, a{' '}
                <strong>correção</strong> de dados incompletos ou desatualizados e a{' '}
                <strong>eliminação</strong> dos dados que não sejam necessários ao cumprimento de
                obrigação legal ou à comprovação da ciência dos documentos — basta falar com a
                coordenação de RH.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white">Consentimento</h4>
              <p>
                Ao marcar a caixa de aceite, você declara ter lido este termo e concorda com o uso e
                o armazenamento dos seus dados pessoais para as finalidades descritas acima.
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
