// Serviço dos Formulários de Admissão (FRH-024 e FRH-028) na collection
// "formularios_admissao" (migration 0027). Cada colaborador assina cada
// formulário uma única vez (índice único colaborador+codigo_formulario).
import pb from '@/lib/pocketbase/client'
import type { FormularioAdmissaoRegistro } from '@/types'

function mapRegistro(r: any): FormularioAdmissaoRegistro {
  return {
    id: r.id,
    colaborador: r.colaborador,
    codigo_formulario: r.codigo_formulario,
    titulo_formulario: r.titulo_formulario || '',
    dados_preenchidos: r.dados_preenchidos || {},
    data_hora_assinatura: r.data_hora_assinatura,
    nome_colaborador: r.nome_colaborador || '',
    cpf_colaborador: r.cpf_colaborador || '',
    email_colaborador: r.email_colaborador || '',
    setor_colaborador: r.setor_colaborador || '',
    created: r.created,
    updated: r.updated,
  }
}

export const formularioAdmissaoService = {
  /**
   * Lista os formulários do colaborador logado. Aceita o id do usuário
   * (padrão dos demais serviços do app); quando omitido, usa a sessão atual.
   */
  async listarMeus(usuarioId?: string): Promise<FormularioAdmissaoRegistro[]> {
    const alvo = usuarioId || pb.authStore.record?.id
    if (!alvo) throw new Error('Sessão expirada. Faça login novamente.')
    const records = await pb.collection('formularios_admissao').getFullList({
      filter: `colaborador = "${alvo}"`,
      sort: 'created',
    })
    return records.map(mapRegistro)
  },

  /** Lista todos os formulários de admissão (uso da coordenadora). */
  async listarTodos(): Promise<FormularioAdmissaoRegistro[]> {
    const records = await pb.collection('formularios_admissao').getFullList({
      sort: '-created',
      expand: 'colaborador',
    })
    return records.map(mapRegistro)
  },

  /**
   * Cria o registro preenchido e assinado. Se o colaborador já tiver assinado
   * este formulário, devolve o registro existente sem alterá-lo (uma vez só).
   */
  async assinar(params: {
    codigo_formulario: string
    titulo_formulario: string
    dados_preenchidos: Record<string, unknown>
    nome_colaborador: string
    cpf_colaborador: string
    email_colaborador: string
    setor_colaborador: string
  }): Promise<{ registro: FormularioAdmissaoRegistro; jaAssinado: boolean }> {
    const colaboradorId = pb.authStore.record?.id
    if (!colaboradorId) throw new Error('Sessão expirada. Faça login novamente.')

    const existentes = await pb.collection('formularios_admissao').getList(1, 1, {
      filter: `colaborador = "${colaboradorId}" && codigo_formulario = "${params.codigo_formulario}"`,
    })
    if (existentes.items.length > 0) {
      return { registro: mapRegistro(existentes.items[0]), jaAssinado: true }
    }

    const rec = await pb.collection('formularios_admissao').create({
      colaborador: colaboradorId,
      codigo_formulario: params.codigo_formulario,
      titulo_formulario: params.titulo_formulario,
      dados_preenchidos: params.dados_preenchidos,
      data_hora_assinatura: new Date().toISOString(),
      nome_colaborador: params.nome_colaborador,
      cpf_colaborador: params.cpf_colaborador,
      email_colaborador: params.email_colaborador,
      setor_colaborador: params.setor_colaborador,
    })
    return { registro: mapRegistro(rec), jaAssinado: false }
  },
}
