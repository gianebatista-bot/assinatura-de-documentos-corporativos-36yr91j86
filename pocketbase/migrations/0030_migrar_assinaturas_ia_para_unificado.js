// Migration 0030 — Reaponta assinaturas e treinamentos que apontam para os
// 5 documentos de IA antigos, hoje INATIVOS (POL-TI-IA-001, PRO-TI-IA-001,
// FOR-TI-IA-001/002/003), para o documento unificado MAN-TI-IA-001
// "Uso de Inteligência Artificial" — o mesmo espírito da migration 0026.
//
// Por quê: a migration 0026 desativou os 5 documentos antigos preservando as
// assinaturas/treinamentos registrados neles, mas a matriz de assinaturas do
// painel da coordenação percorre apenas documentos ativos — assim, registros
// antigos (ex.: a assinatura da Giane Batista de 11/12/2026 na antiga política)
// deixaram de aparecer em qualquer documento atual.
//
// Regras:
// - Preserva data/hora, nome, CPF, e-mail, cargo, metadados, instagram,
//   termo_assinado_texto, respostas/nota do treinamento — só muda o campo
//   `documento` para o ID do MAN-TI-IA-001.
// - NÃO duplica: se o mesmo colaborador já tem assinatura (ou treinamento)
//   no MAN-TI-IA-001, o registro antigo fica intacto (sem migrar).
// - Idempotente: sem registros apontando para os documentos inativos, no-op;
//   reexecutar não duplica nem altera nada além do esperado.
migrate(
  (app) => {
    const CODIGOS_ANTIGOS = [
      'POL-TI-IA-001',
      'PRO-TI-IA-001',
      'FOR-TI-IA-001',
      'FOR-TI-IA-002',
      'FOR-TI-IA-003',
    ]
    const CODIGO_UNIFICADO = 'MAN-TI-IA-001'

    // Filtro PocketBase: registros cujo documento tem um dos códigos antigos.
    const filtroDocsAntigos = CODIGOS_ANTIGOS.map((c) => `documento.codigo = "${c}"`).join(' || ')

    let manId = null
    try {
      manId = app.findFirstRecordByData('documentos', 'codigo', CODIGO_UNIFICADO).id
    } catch (_) {
      console.log('[0030] MAN-TI-IA-001 não encontrado — nada a migrar.')
      return
    }

    // Já existe registro do colaborador no unificado?
    const jaTem = (colecao, colaboradorId) => {
      try {
        const achados = app.findRecordsByFilter(
          colecao,
          `colaborador = "${colaboradorId}" && documento = "${manId}"`,
          '',
          1,
          0,
        )
        return achados.length > 0
      } catch (_) {
        return false
      }
    }

    // ---------------------------------------------------------------
    // 1) Assinaturas → MAN-TI-IA-001
    // ---------------------------------------------------------------
    let migradasAss = 0
    let ignoradasAss = 0
    let assinaturasAntigas = []
    try {
      assinaturasAntigas = app.findRecordsByFilter('assinaturas', filtroDocsAntigos, '', 0, 0)
    } catch (e) {
      console.log(`[0030] Falha ao buscar assinaturas antigas: ${e}`)
    }
    assinaturasAntigas.forEach((rec) => {
      if (jaTem('assinaturas', rec.getString('colaborador'))) {
        ignoradasAss++
        console.log(
          `[0030] Assinatura ${rec.id} ignorada: colaborador ${rec.getString('colaborador')} já assinou ${CODIGO_UNIFICADO}.`,
        )
        return
      }
      rec.set('documento', manId)
      app.save(rec)
      migradasAss++
      console.log(
        `[0030] Assinatura ${rec.id} (${rec.getString('nome_colaborador')}) → ${CODIGO_UNIFICADO}.`,
      )
    })

    // ---------------------------------------------------------------
    // 2) Treinamentos → MAN-TI-IA-001 (mesma regra, sem duplicar)
    // ---------------------------------------------------------------
    let migradasTr = 0
    let ignoradasTr = 0
    let treinamentosAntigos = []
    try {
      treinamentosAntigos = app.findRecordsByFilter('treinamentos', filtroDocsAntigos, '', 0, 0)
    } catch (e) {
      console.log(`[0030] Falha ao buscar treinamentos antigos: ${e}`)
    }
    treinamentosAntigos.forEach((rec) => {
      if (jaTem('treinamentos', rec.getString('colaborador'))) {
        ignoradasTr++
        console.log(
          `[0030] Treinamento ${rec.id} ignorado: colaborador ${rec.getString('colaborador')} já tem treinamento em ${CODIGO_UNIFICADO}.`,
        )
        return
      }
      rec.set('documento', manId)
      app.save(rec)
      migradasTr++
      console.log(
        `[0030] Treinamento ${rec.id} (${rec.getString('nome_colaborador')}) → ${CODIGO_UNIFICADO}.`,
      )
    })

    console.log(
      `[0030] Fim — assinaturas migradas: ${migradasAss}, ignoradas (já existiam no unificado): ${ignoradasAss}; treinamentos migrados: ${migradasTr}, ignorados: ${ignoradasTr}.`,
    )
  },
  (app) => {
    // down: devolve cada registro ao documento antigo de origem, identificado
    // pelo código citado no termo armazenado no registro. Quando não é
    // possível identificar, o registro permanece no unificado (perda nula).
    const CODIGOS_ANTIGOS = [
      'POL-TI-IA-001',
      'PRO-TI-IA-001',
      'FOR-TI-IA-001',
      'FOR-TI-IA-002',
      'FOR-TI-IA-003',
    ]

    let manId = null
    try {
      manId = app.findFirstRecordByData('documentos', 'codigo', 'MAN-TI-IA-001').id
    } catch (_) {
      return
    }

    CODIGOS_ANTIGOS.forEach((codigo) => {
      let docId = null
      try {
        docId = app.findFirstRecordByData('documentos', 'codigo', codigo).id
      } catch (_) {
        return
      }
      try {
        const registros = app.findRecordsByFilter(
          'assinaturas',
          `documento = "${manId}" && termo_assinado_texto ~ "${codigo}"`,
          '',
          0,
          0,
        )
        registros.forEach((rec) => {
          rec.set('documento', docId)
          app.save(rec)
        })
      } catch (_) {}
    })
  },
)
