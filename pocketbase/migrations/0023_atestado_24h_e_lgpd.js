migrate(
  (app) => {
    // ========================================================================
    // 0023 — PRAFESTA: regra de 24h para envio da FOTO do atestado + LGPD
    //
    // 1) Regimento Interno 2026 (RI-2026-v1, id bdr22hmpkyr9rdg):
    //    a) Nova regra na seção 7: o colaborador tem até 24 horas para enviar
    //       a FOTO do atestado ao Ambulatório (Medicina do Trabalho) e ao
    //       líder. É um prazo/ato DISTINTO da regra de 48h (comunicar e
    //       justificar a falta) — a 48h permanece intacta.
    //    b) Coerência: o parágrafo antigo "O empregado deverá entregar o
    //       atestado médico: a) Ao Encarregado imediato… b) Ao canal oficial
    //       da Medicina do Trabalho/Ambulatório…" é substituído pelos novos
    //       bullets, que já cobrem ciência ao líder e envio ao Ambulatório.
    //    c) Critério g) da seção 8 passa a mencionar o envio da foto em 24h
    //       (requisito formal do atestado).
    //    d) Pergunta ri_q1 do treinamento passa a cobrir os DOIS prazos, para
    //       não ficar incompleta/contraditória (as demais perguntas não falam
    //       de prazo e permanecem corretas).
    //    e) Ementa/resumo (ementa e conteudo) citam o novo prazo.
    //
    // 2) Coleção users: campos de registro do consentimento LGPD
    //    (Lei 13.709/2018), gravados no ato do cadastro pelo frontend:
    //    - lgpd_aceito (bool)   — aceite do termo de consentimento
    //    - lgpd_aceito_em (text) — data/hora ISO do aceite
    //    Backfill idempotente: usuários já existentes recebem lgpd_aceito=true
    //    com a data do próprio registro (nada é apagado; quem não existir
    //    fica como está).
    //
    // Assinaturas e treinamentos não são tocados. Idempotente: reexecutar
    // não duplica bullets nem reprocessa usuários já backfillados.
    // ========================================================================

    // ------------------------------------------------------------------
    // PARTE 1 — Regimento Interno (documento RI-2026-v1)
    // ------------------------------------------------------------------
    let rec
    try {
      rec = app.findFirstRecordByData('documentos', 'codigo', 'RI-2026-v1')
    } catch (_) {
      try {
        rec = app.findRecordById('documentos', 'bdr22hmpkyr9rdg')
      } catch (err) {
        console.log('0023: Regimento Interno 2026 não encontrado — Parte 1 ignorada.', err)
        rec = null
      }
    }

    if (rec) {
      const secoesBrutas = rec.getString('secoes')
      let secoes = []
      try {
        secoes = JSON.parse(secoesBrutas) ?? []
      } catch (err) {
        console.log(
          '0023: campo secoes do RI não pôde ser lido como JSON — conteúdo não alterado.',
          err,
        )
        secoes = []
      }

      // (a)+(b) Seção 7: inserir a regra de 24h e substituir o parágrafo
      // antigo de entrega pelos novos bullets coerentes.
      const paragrafoEntrega =
        'O empregado deverá entregar o atestado médico:\n' +
        'a) Ao Encarregado imediato, para ciência e organização do setor.\n' +
        'b) Ao canal oficial da Medicina do Trabalho/Ambulatório — pode ser cópia digital para triagem e registro, com apresentação do original no retorno ao trabalho.'

      const bulletsNovosEntrega =
        '• O colaborador deve enviar a FOTO (ou cópia digital legível) do atestado ao Ambulatório (Medicina do Trabalho) e ao seu líder imediato em até 24 (vinte e quatro) horas, contadas da emissão do documento. Este envio da foto é a comunicação inicial da ausência e não substitui as demais etapas.\n\n' +
        '• O atestado (original ou a cópia digital que serviu de base à foto) deverá ainda ser entregue:\n' +
        'a) Ao Encarregado imediato, para ciência e organização do setor.\n' +
        'b) Ao canal oficial da Medicina do Trabalho/Ambulatório — pode ser cópia digital para triagem e registro, com apresentação do original no retorno ao trabalho.'

      const bulletOrigem = '• A empresa não recusa atestado em razão da origem do atendimento.\n\n'

      if (Array.isArray(secoes)) {
        let alterouSecao = false
        const secoesNovas = secoes.map((secao) => {
          if (String(secao.numero) !== '7') return secao
          let conteudo = typeof secao.conteudo === 'string' ? secao.conteudo : ''

          // (b) Substitui o parágrafo antigo de entrega, se presente.
          if (conteudo.includes(paragrafoEntrega)) {
            conteudo = conteudo.split(paragrafoEntrega).join(bulletsNovosEntrega)
            alterouSecao = true
          }

          // (a) Insere a regra de 24h logo após o bullet "não recusa atestado…".
          if (
            conteudo.includes(bulletOrigem) &&
            !conteudo.includes('em até 24 (vinte e quatro) horas')
          ) {
            conteudo = conteudo
              .split(bulletOrigem)
              .join(bulletOrigem + bulletsNovosEntrega + '\n\n')
            alterouSecao = true
          }

          return alterouSecao ? { ...secao, conteudo } : secao
        })

        // (c) Seção 8, critério g): incluir o envio da foto em 24h.
        const criterioGAntigo =
          'g) Ter o original apresentado no retorno ao trabalho, caso a entrega inicial tenha sido digital.'
        const criterioGNovo =
          'g) Ter a foto (ou cópia digital) do atestado enviada ao Ambulatório (Medicina do Trabalho) e ao líder em até 24 horas, e o original apresentado no retorno ao trabalho, caso a entrega inicial tenha sido digital.'
        const secoesFinal = secoesNovas.map((secao) => {
          const conteudo = typeof secao.conteudo === 'string' ? secao.conteudo : ''
          if (conteudo.includes(criterioGAntigo)) {
            alterouSecao = true
            return { ...secao, conteudo: conteudo.split(criterioGAntigo).join(criterioGNovo) }
          }
          return secao
        })

        if (alterouSecao) {
          rec.set('secoes', JSON.stringify(secoesFinal))
        } else {
          console.log(
            '0023: seções 7/8 do RI já atualizadas ou não encontradas — nada alterado nelas.',
          )
        }
      }

      // (d) Treinamento: ri_q1 passa a cobrir os dois prazos (48h e 24h).
      // As perguntas ri_q2..ri_q10 não tratam de prazo de entrega e permanecem.
      const quizBrutos = rec.getString('perguntas_quiz')
      try {
        const perguntas = JSON.parse(quizBrutos)
        if (Array.isArray(perguntas)) {
          const perguntasNovas = perguntas.map((p) => {
            if (p && p.id === 'ri_q1') {
              return {
                ...p,
                pergunta:
                  'Sobre os prazos relacionados ao atestado médico, qual é a regra da Prafesta?',
                opcoes: [
                  'Não há prazo definido: o atestado pode ser entregado a qualquer momento',
                  'Comunicar e justificar a falta em até 48 horas, a contar do primeiro dia de ausência, e enviar a FOTO do atestado ao Ambulatório (Medicina do Trabalho) e ao líder em até 24 horas, com apresentação do atestado original no retorno ao trabalho',
                  'Apenas enviar a foto do atestado ao líder, sem prazo definido',
                  'Apenas apresentar o atestado original, sem comunicação prévia',
                ],
                respostaCorreta: 1,
                explicacao:
                  'São dois prazos distintos: em até 24 (vinte e quatro) horas da emissão, o colaborador envia a FOTO do atestado ao Ambulatório (Medicina do Trabalho) e ao seu líder; e em até 48 (quarenta e oito) horas, a contar do primeiro dia de ausência, comunica e justifica a falta à empresa. A comunicação inicial pode ser por meios digitais, com apresentação do atestado original no retorno ao trabalho.',
              }
            }
            return p
          })
          rec.set('perguntas_quiz', JSON.stringify(perguntasNovas))
        }
      } catch (err) {
        console.log('0023: perguntas_quiz do RI não pôde ser lido — quiz não alterado.', err)
      }

      // (e) Ementa/resumo: citar o novo prazo de 24h.
      const trechoAntigo = 'faltas e atestados médicos (prazo de 48h, '
      const trechoNovo =
        'faltas e atestados médicos (envio da foto do atestado ao ambulatório e ao líder em até 24 horas, prazo de 48h para justificar a falta, '
      const ementa = rec.getString('ementa')
      if (ementa && ementa.includes(trechoAntigo)) {
        rec.set('ementa', ementa.split(trechoAntigo).join(trechoNovo))
      }
      const conteudoResumo = rec.getString('conteudo')
      if (conteudoResumo && conteudoResumo.includes(trechoAntigo)) {
        rec.set('conteudo', conteudoResumo.split(trechoAntigo).join(trechoNovo))
      }

      app.save(rec)
      console.log('0023: Parte 1 aplicada — regra de 24h (foto do atestado) no RI-2026-v1.')
    }

    // ------------------------------------------------------------------
    // PARTE 2 — Coleção users: campos LGPD + backfill idempotente
    // ------------------------------------------------------------------
    const users = app.findCollectionByNameOrId('users')

    const criarCampoBool = () => {
      if (!users.fields.getByName('lgpd_aceito')) {
        // NUNCA marcar bool como required (false seria rejeitado como vazio).
        users.fields.add(new BoolField({ name: 'lgpd_aceito' }))
      }
    }
    const criarCampoData = () => {
      if (!users.fields.getByName('lgpd_aceito_em')) {
        users.fields.add(new TextField({ name: 'lgpd_aceito_em' }))
      }
    }

    let camposAdicionados = false
    if (!users.fields.getByName('lgpd_aceito')) {
      criarCampoBool()
      camposAdicionados = true
    }
    if (!users.fields.getByName('lgpd_aceito_em')) {
      criarCampoData()
      camposAdicionados = true
    }
    if (camposAdicionados) {
      app.save(users)
      console.log('0023: campos lgpd_aceito / lgpd_aceito_em adicionados à coleção users.')
    }

    // Backfill idempotente: quem já existe recebe lgpd_aceito=true com a data
    // do próprio registro (dados existentes preservados; nada é apagado).
    const existentes = app.findRecordsByFilter('users', '', '-created', 0, 0)
    existentes.forEach((u) => {
      if (u.getBool('lgpd_aceito')) return // já registrado — nada a fazer
      const criadoEm = u.getString('created')
      u.set('lgpd_aceito', true)
      if (criadoEm) u.set('lgpd_aceito_em', criadoEm)
      app.save(u)
    })
    console.log('0023: backfill LGPD concluído (' + existentes.length + ' usuários verificados).')
  },
  (app) => {
    // Down: remove os campos LGPD de users; o conteúdo do Regimento não é
    // revertido (padrão das migrations 0006/0021/0022 de conteúdo).
    try {
      const users = app.findCollectionByNameOrId('users')
      let removeu = false
      ;['lgpd_aceito', 'lgpd_aceito_em'].forEach((nome) => {
        const f = users.fields.getByName(nome)
        if (f) {
          users.fields.removeByName(nome)
          removeu = true
        }
      })
      if (removeu) app.save(users)
    } catch (err) {
      console.log('0023 down: campos LGPD já ausentes em users.', err)
    }
  },
)
