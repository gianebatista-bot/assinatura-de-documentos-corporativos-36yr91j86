// 0020 — Garante que o 5º documento (POL-TI-IA-001) exiba o nome completo
// "Política de Uso de Inteligência Artificial" no título do registro.
//
// O título armazenado é a única fonte do nome exibido na lista de documentos,
// no banner do treinamento interativo (QuizViewer) e no certificado de
// treinamento baixado (gerarHTMLCertificado). Esta migration é idempotente:
// só altera o registro se o titulo estiver diferente do nome oficial, e não
// toca nos demais 4 documentos nem em assinaturas/treinamentos existentes.
migrate(
  (app) => {
    const tituloOficial = 'Política de Uso de Inteligência Artificial'

    const docs = app.findRecordsByFilter('documentos', "codigo = 'POL-TI-IA-001'", 'created', 1, 0)
    if (docs.length === 0) {
      console.log('0020: documento POL-TI-IA-001 não encontrado — nada a fazer.')
      return
    }

    const rec = docs[0]
    const atual = rec.getString('titulo')
    if (atual === tituloOficial) {
      console.log('0020: título de POL-TI-IA-001 já está correto — nada a fazer.')
      return
    }

    rec.set('titulo', tituloOficial)
    app.save(rec)
    console.log(`0020: título de POL-TI-IA-001 corrigido de "${atual}" para "${tituloOficial}".`)
  },
  (app) => {
    // down: no-op — o título oficial é o nome correto do documento; não há
    // valor anterior a restaurar.
  },
)
