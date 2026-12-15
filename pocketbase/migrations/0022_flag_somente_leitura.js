migrate(
  (app) => {
    // Flag para formulários de consulta (ex.: FOR-TI-IA-001 e FOR-TI-IA-003):
    // o documento aparece para leitura, sem botão de assinar e sem treinamento.
    // Idempotente: só adiciona o campo se ainda não existir.
    const col = app.findCollectionByNameOrId('documentos')
    if (!col.fields.getByName('somente_leitura')) {
      col.fields.add(new BoolField({ name: 'somente_leitura' }))
      app.save(col)
    }
  },
  (app) => {
    // down: remove a flag somente_leitura, se existir
    const col = app.findCollectionByNameOrId('documentos')
    if (col.fields.getByName('somente_leitura')) {
      col.fields.removeByName('somente_leitura')
      app.save(col)
    }
  },
)
