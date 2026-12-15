migrate(
  (app) => {
    // ========================================================================
    // 0022 — Regimento Interno 2026 (RI-2026-v1): remoção de bullet.
    // Remove, da seção 7 ("Faltas e Atestados Médicos"), o trecho:
    //   "O descumprimento do prazo de entrega não retira, por si só, a
    //   validade do atestado: o caso será submetido à apuração da
    //   justificativa apresentada pelo colaborador e à apreciação da
    //   Medicina do Trabalho."
    // Pedido do usuário: retirada exata desse bullet; nada mais é alterado
    // (item 4.4/teleconsulta, prazo de 48h, Termo de Ciência e perguntas do
    // quiz permanecem). Assinaturas e treinamentos não são tocados.
    // Idempotente: só edita se a frase ainda existir no campo secoes.
    // ========================================================================
    const frase =
      'O descumprimento do prazo de entrega não retira, por si só, a validade do atestado: o caso será submetido à apuração da justificativa apresentada pelo colaborador e à apreciação da Medicina do Trabalho.'

    let rec
    try {
      rec = app.findFirstRecordByData('documentos', 'codigo', 'RI-2026-v1')
    } catch (_) {
      try {
        rec = app.findRecordById('documentos', 'bdr22hmpkyr9rdg')
      } catch (err) {
        console.log('Regimento Interno 2026 não encontrado para remoção do bullet (0022):', err)
        return
      }
    }

    const secoesBrutas = rec.getString('secoes')
    let secoes
    try {
      secoes = JSON.parse(secoesBrutas) ?? []
    } catch (err) {
      console.log('0022: campo secoes do RI não pôde ser lido como JSON — nada alterado.', err)
      return
    }
    if (!Array.isArray(secoes)) {
      console.log('0022: campo secoes do RI não é um array — nada alterado.')
      return
    }

    let alterou = false
    const secoesNovas = secoes.map((secao) => {
      const conteudo = typeof secao.conteudo === 'string' ? secao.conteudo : ''
      if (!conteudo.includes(frase)) return secao

      let novoConteudo = conteudo
        // Remove o bullet inteiro: com marcador inicial e separador final (\n\n).
        .replace('• ' + frase + '\n\n', '')
        // Fallback: bullet ao final da seção, sem \n\n de fechamento.
        .replace('\n\n• ' + frase, '')
        // Fallback: bullet como único conteúdo restante.
        .replace('• ' + frase, '')
      if (novoConteudo.includes(frase)) {
        console.log(
          '0022: não foi possível remover o trecho da seção ' +
            (secao.numero || '?') +
            ' — nada alterado nela.',
        )
        return secao
      }
      alterou = true
      return { ...secao, conteudo: novoConteudo }
    })

    if (!alterou) {
      console.log('0022: frase não encontrada no campo secoes — nada a fazer (idempotente).')
      return
    }

    // Verificação defensiva: a frase não pode existir em outros campos
    // agregados (ementa/conteudo/declaracao_verbatim). Se existir, remove.
    const camposTexto = ['ementa', 'conteudo', 'declaracao_verbatim']
    camposTexto.forEach((campo) => {
      const valor = rec.getString(campo)
      if (valor && valor.includes(frase)) {
        rec.set(campo, valor.split(frase).join('').trim())
        alterou = true
        console.log('0022: frase também removida do campo ' + campo + '.')
      }
    })

    rec.set('secoes', JSON.stringify(secoesNovas))
    app.save(rec)
    console.log('0022: bullet sobre descumprimento do prazo de entrega removido do RI-2026-v1.')
  },
  (app) => {
    // Down: no-op. O bullet foi removido a pedido do usuário; restaurá-lo
    // exigiria recriar o conteúdo, o que não cabe aqui (padrão da 0006/0021).
  },
)
