// Migration 0026 — Unifica os 5 documentos de IA (POL-TI-IA-001, PRO-TI-IA-001,
// FOR-TI-IA-001/002/003) em UM único documento assinável: MAN-TI-IA-001
// "Uso de Inteligência Artificial", com o conteúdo integral dos cinco,
// organizado em Partes, e UM quiz unificado.
//
// Os 5 documentos antigos são apenas DESATIVADOS (ativo = false), nunca
// apagados: assinaturas e treinamentos já registrados neles permanecem no
// banco, intactos e consultáveis. Idempotente: em execução repetida, apenas
// garante o estado descrito (conteúdo restaurado dos registros-fonte se
// ainda existirem; se um fonte foi excluído, o estado atual é preservado).
migrate(
  (app) => {
    const docsCol = app.findCollectionByNameOrId('documentos')

    const CODIGOS_ANTIGOS = [
      'POL-TI-IA-001',
      'PRO-TI-IA-001',
      'FOR-TI-IA-001',
      'FOR-TI-IA-002',
      'FOR-TI-IA-003',
    ]
    const CODIGO_UNIFICADO = 'MAN-TI-IA-001'

    // ------------------------------------------------------------------
    // Helpers
    // ------------------------------------------------------------------
    const buscarPorCodigo = (codigo) => {
      try {
        return app.findFirstRecordByData('documentos', 'codigo', codigo)
      } catch (_) {
        return null
      }
    }

    const secoesDe = (rec) => {
      if (!rec) return []
      try {
        const arr = JSON.parse(rec.get('secoes') || '[]')
        return Array.isArray(arr) ? arr : []
      } catch (_) {
        return []
      }
    }

    const quizDe = (rec, n) => {
      if (!rec) return []
      try {
        const arr = JSON.parse(rec.get('perguntas_quiz') || '[]')
        return Array.isArray(arr) ? arr.slice(0, n) : []
      } catch (_) {
        return []
      }
    }

    // Concatena as seções de um documento na íntegra (sem resumir),
    // mantendo o número e o título originais de cada seção.
    const textoIntegral = (rec) => {
      const secoes = secoesDe(rec)
      return secoes
        .map((s) => {
          const cab = s.numero && s.numero !== '0' ? `SEÇÃO ${s.numero} — ` : ''
          return `${cab}${s.titulo || ''}\n\n${s.conteudo || ''}`
        })
        .join('\n\n────────────────────────────────────────────────────────────\n\n')
    }

    // ------------------------------------------------------------------
    // 1) Coleta o conteúdo integral dos 5 documentos de IA atuais
    // ------------------------------------------------------------------
    const pol = buscarPorCodigo('POL-TI-IA-001')
    const pro = buscarPorCodigo('PRO-TI-IA-001')
    const for1 = buscarPorCodigo('FOR-TI-IA-001')
    const for2 = buscarPorCodigo('FOR-TI-IA-002')
    const for3 = buscarPorCodigo('FOR-TI-IA-003')

    if (!pol && !pro) {
      // Nada a unificar (banco sem os documentos de IA): no-op idempotente.
      return
    }

    // ------------------------------------------------------------------
    // 2) Documento unificado MAN-TI-IA-001 — "Uso de Inteligência Artificial"
    //    Parte 1 – Política | Parte 2 – Procedimento | Parte 3 – Formulários
    // ------------------------------------------------------------------
    const parte1 = pol ? textoIntegral(pol) : ''
    const parte2 = pro ? textoIntegral(pro) : ''
    const parte3 = [
      for1
        ? `FORMULÁRIO FOR-TI-IA-001 — ${for1.get('titulo') || ''} (documento de consulta — mantido pela TI, sem assinatura)\n\n${textoIntegral(for1)}`
        : '',
      for2
        ? `FORMULÁRIO FOR-TI-IA-002 — ${for2.get('titulo') || ''} (documento de consulta — mantido pela TI, sem assinatura)\n\n${textoIntegral(for2)}`
        : '',
      for3
        ? `FORMULÁRIO FOR-TI-IA-003 — ${for3.get('titulo') || ''} (documento de consulta — mantido pela TI, sem assinatura)\n\n${textoIntegral(for3)}`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n────────────────────────────────────────────────────────────\n\n')

    const controleDocumento = [
      'Este documento unifica, em um único instrumento assinável, o conjunto normativo de Uso de Inteligência Artificial da PRAFESTA: a Política (Parte 1), o Procedimento (Parte 2) e os três Formulários (Parte 3, em modo consulta), todos na íntegra.',
      '',
      'Código: MAN-TI-IA-001',
      'Versão: 1.0',
      'Data: 02/12/2026',
      'Nível documental: 1 — Manual unificado (Política + Procedimento + Formulários)',
      'Documento substituído por este: POL-TI-IA-001, PRO-TI-IA-001, FOR-TI-IA-001, FOR-TI-IA-002 e FOR-TI-IA-003 (mantidos inativos no histórico, com suas assinaturas e treinamentos registrados preservados)',
      'Área responsável: Tecnologia da Informação',
      'Revisão técnica: Encarregado (DPO) / Jurídico',
      'Aprovação: Comitê de IA',
      'Vigência: A partir da publicação no Sistema de Gestão da Qualidade',
      'Revisão: Sempre que necessário, com revisão mínima anual',
      '',
      'Estrutura do documento:',
      '• PARTE 1 — Política de Uso de Inteligência Artificial (conteúdo integral da POL-TI-IA-001)',
      '• PARTE 2 — Procedimento de Uso de Inteligência Artificial (conteúdo integral do PRO-TI-IA-001)',
      '• PARTE 3 — Formulários de consulta (conteúdo integral de FOR-TI-IA-001, FOR-TI-IA-002 e FOR-TI-IA-003)',
      '',
      'Referências:',
      '• Termo Unificado de Compromissos (cláusulas 3.3, 3.7 a 3.12)',
      '• Política de Privacidade e Proteção de Dados',
      '• Lei nº 13.709/2018 (LGPD) e Resolução CD/ANPD nº 15/2024',
      '',
      'PRAFESTA INDÚSTRIA E COMÉRCIO DE EMBALAGENS LTDA. — CNPJ 56.173.131/0001-25',
      'Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP',
    ].join('\n')

    const introPartes = (titulo) =>
      `PARTE ${titulo}\n\nConteúdo reproduzido na íntegra, sem alterações, do documento original de origem, para consulta.`

    const ementa =
      'Reúne, em um único documento assinável, o conteúdo integral da Política de Uso de Inteligência Artificial (POL-TI-IA-001), do Procedimento de Uso de Inteligência Artificial (PRO-TI-IA-001) e dos Formulários FOR-TI-IA-001, FOR-TI-IA-002 e FOR-TI-IA-003 — Parte 1 – Política, Parte 2 – Procedimento e Parte 3 – Formulários (em modo consulta).'

    const declaracaoVerbatim = [
      'DECLARAÇÃO DE CIÊNCIA E ADESÃO — USO DE INTELIGÊNCIA ARTIFICIAL (MAN-TI-IA-001)',
      '',
      'Eu, ________________________________________________, portador(a) do CPF nº ______________________________, declaro, para todos os fins de direito, que recebi da PRAFESTA INDÚSTRIA E COMÉRCIO DE EMBALAGENS LTDA. (CNPJ 56.173.131/0001-25), com sede na Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP, acesso integral ao conteúdo deste documento unificado de Uso de Inteligência Artificial (MAN-TI-IA-001, Versão 1.0), que reúne na íntegra a Política de Uso de Inteligência Artificial (POL-TI-IA-001), o Procedimento de Uso de Inteligência Artificial (PRO-TI-IA-001) e os Formulários FOR-TI-IA-001, FOR-TI-IA-002 e FOR-TI-IA-003 (Parte 3, em modo consulta), e que li e compreendi integralmente todas as suas partes.',
      '',
      'Declaro conhecer e assumir as regras estabelecidas na Parte 1 (Política) e na Parte 2 (Procedimento) — em especial o uso de ferramentas de IA homologadas pela TI com conta corporativa, a classificação da informação (seção 5 do Procedimento), as regras para criação de soluções com IA e o registro no inventário corporativo (seção 7 do Procedimento), a revisão humana obrigatória de todo conteúdo gerado por IA (seção 8 do Procedimento) e a comunicação de incidentes à TI no mesmo dia (seção 10 do Procedimento) — comprometendo-me a cumpri-las fielmente. Estou ciente de que os formulários da Parte 3 são documentos de consulta mantidos pela TI, atualizados sem revisão deste manual.',
      '',
      'Estou ciente de que o descumprimento deste documento sujeita-me às medidas previstas na cláusula 3.9.9 do Termo Unificado de Compromissos — orientação, advertência, suspensão ou dispensa, conforme a gravidade e a reincidência —, além da suspensão imediata do acesso à ferramenta ou solução envolvida.',
      '',
      'Atibaia/SP, ______ de ______________________ de ________.',
      '',
      'Assinatura eletrônica do colaborador',
    ].join('\n')

    // Quiz unificado: 10 perguntas — 5 da Política (ia_q*) + 5 do Procedimento (pro_ia_q*),
    // reaproveitando as perguntas existentes dos dois quizzes.
    const perguntasQuiz = [...quizDe(pol, 5), ...quizDe(pro, 5)]

    const manData = {
      titulo: 'Uso de Inteligência Artificial',
      subtitulo:
        'Documento unificado: Política (Parte 1) + Procedimento (Parte 2) + Formulários em consulta (Parte 3) — POL-TI-IA-001, PRO-TI-IA-001 e FOR-TI-IA-001/002/003 na íntegra',
      codigo: CODIGO_UNIFICADO,
      revisao: 'Versão 1.0',
      data_publicacao: '02 de dezembro de 2026',
      local_padrao: 'Atibaia/SP',
      ordem: 5,
    }

    let manRec = buscarPorCodigo(CODIGO_UNIFICADO)
    if (!manRec) {
      manRec = new Record(docsCol)
    }
    manRec.set('titulo', manData.titulo)
    manRec.set('subtitulo', manData.subtitulo)
    manRec.set('codigo', manData.codigo)
    manRec.set('revisao', manData.revisao)
    manRec.set('data_publicacao', manData.data_publicacao)
    manRec.set('ementa', ementa)
    manRec.set('conteudo', ementa)
    manRec.set(
      'secoes',
      JSON.stringify([
        { numero: '0', titulo: 'Controle do documento', conteudo: controleDocumento },
        {
          numero: '1',
          titulo: 'PARTE 1 — POLÍTICA DE USO DE INTELIGÊNCIA ARTIFICIAL (POL-TI-IA-001)',
          conteudo: introPartes('1 — POLÍTICA') + '\n\n' + parte1,
        },
        {
          numero: '2',
          titulo: 'PARTE 2 — PROCEDIMENTO DE USO DE INTELIGÊNCIA ARTIFICIAL (PRO-TI-IA-001)',
          conteudo: introPartes('2 — PROCEDIMENTO') + '\n\n' + parte2,
        },
        {
          numero: '3',
          titulo: 'PARTE 3 — FORMULÁRIOS (DOCUMENTOS DE CONSULTA)',
          conteudo: introPartes('3 — FORMULÁRIOS') + '\n\n' + parte3,
        },
      ]),
    )
    manRec.set('declaracao_verbatim', declaracaoVerbatim)
    manRec.set('local_padrao', manData.local_padrao)
    manRec.set('perguntas_quiz', JSON.stringify(perguntasQuiz))
    manRec.set('ativo', true)
    manRec.set('ordem', manData.ordem)
    manRec.set('somente_leitura', false)
    app.save(manRec)

    // ------------------------------------------------------------------
    // 3) Desativa (sem apagar) os 5 documentos de IA antigos —
    //    assinaturas e treinamentos já registrados permanecem intactos.
    // ------------------------------------------------------------------
    CODIGOS_ANTIGOS.forEach((codigo) => {
      const rec = buscarPorCodigo(codigo)
      if (rec && rec.get('ativo')) {
        rec.set('ativo', false)
        app.save(rec)
      }
    })
  },
  (app) => {
    // down: reativa os 5 documentos de IA antigos e desativa o unificado
    ;['POL-TI-IA-001', 'PRO-TI-IA-001', 'FOR-TI-IA-001', 'FOR-TI-IA-002', 'FOR-TI-IA-003'].forEach(
      (codigo) => {
        try {
          const rec = app.findFirstRecordByData('documentos', 'codigo', codigo)
          if (rec && !rec.get('ativo')) {
            rec.set('ativo', true)
            app.save(rec)
          }
        } catch (_) {}
      },
    )
    try {
      const man = app.findFirstRecordByData('documentos', 'codigo', 'MAN-TI-IA-001')
      if (man && man.get('ativo')) {
        man.set('ativo', false)
        app.save(man)
      }
    } catch (_) {}
  },
)
