import { mascararCPF } from '@/lib/utils'
import { gerarHTMLFormularioAdmissao } from '@/lib/formulariosAdmissaoDoc'
import { baixarArquivoHTML } from '@/lib/documentGenerators'
import { calcularTotalVT } from '@/lib/formulariosAdmissaoDoc'
import type { DadosFRH024, DadosFRH028 } from '@/lib/formulariosAdmissao'
import type { FormularioAdmissaoRegistro } from '@/types'

function dataPorExtenso(dataIso: string): string {
  try {
    return new Date(dataIso).toLocaleDateString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
  } catch {
    return dataIso
  }
}

type ToastFn = (opts: { title: string; description?: string }) => void

// Download do formulário preenchido e assinado (HTML imprimível/PDF).
export function baixarFormularioAssinado(registro: FormularioAdmissaoRegistro, toast: ToastFn) {
  const html = gerarHTMLFormularioAdmissao(
    registro.codigo_formulario,
    registro.dados_preenchidos || {},
    {
      nomeColaborador: registro.nome_colaborador || '',
      cpfColaborador: registro.cpf_colaborador || '',
      setorColaborador: registro.setor_colaborador || '',
      data_hora_assinatura: registro.data_hora_assinatura,
      dataAssinaturaPorExtenso: dataPorExtenso(registro.data_hora_assinatura),
      totalVt: calcularTotalVT(registro.dados_preenchidos || {}),
      registroId: registro.id,
    },
  )
  const nome = `${registro.codigo_formulario}_${(registro.nome_colaborador || 'colaborador').replace(/\s+/g, '_')}`
  baixarArquivoHTML(`prafesta-${nome}.html`, html)
  toast({
    title: 'Download iniciado',
    description: `${registro.codigo_formulario} preenchido e assinado.`,
  })
}

// Resumo (diálogo "Visualizar preenchido") de um formulário já assinado.
export function ResumoRegistro({ registro }: { registro: FormularioAdmissaoRegistro }) {
  const d = registro.dados_preenchidos || {}
  const linhas: [string, string][] = []
  if (registro.codigo_formulario === 'FRH-024') {
    const f = d as unknown as DadosFRH024
    linhas.push(
      ['Nome do titular', f.nome_titular || ''],
      ['Data de nascimento', f.data_nascimento || ''],
      ['Nome da mãe', f.nome_mae || ''],
      [
        'Dependentes informados',
        String((f.dependentes || []).filter((x) => x.nome?.trim()).length),
      ],
    )
  } else {
    const f = d as unknown as DadosFRH028
    linhas.push(
      ['Colaborador(a)', f.colaborador || ''],
      [
        'Opção',
        f.optante === 'sim'
          ? 'Optante pelo Vale Transporte'
          : f.optante === 'nao'
            ? 'Não optante'
            : '—',
      ],
      [
        'Linhas de trajeto',
        String(
          [...(f.trajeto_ida || []), ...(f.trajeto_volta || [])].filter(
            (x) => x.numero_linha?.trim() || x.nome_linha?.trim(),
          ).length,
        ),
      ],
    )
  }
  return (
    <div className="space-y-2 text-sm">
      {linhas.map(([rotulo, valor]) => (
        <div key={rotulo} className="flex justify-between gap-4 border-b border-slate-100 pb-2">
          <span className="text-slate-500">{rotulo}</span>
          <span className="font-medium text-slate-900 text-right">{valor || '—'}</span>
        </div>
      ))}
      <div className="flex justify-between gap-4 pb-2">
        <span className="text-slate-500">Assinado em</span>
        <span className="font-medium text-slate-900 text-right">
          {new Date(registro.data_hora_assinatura).toLocaleString('pt-BR', {
            timeZone: 'America/Sao_Paulo',
          })}
        </span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-slate-500">CPF</span>
        <span className="font-medium text-slate-900 text-right">
          {registro.cpf_colaborador ? mascararCPF(registro.cpf_colaborador) : '—'}
        </span>
      </div>
    </div>
  )
}
