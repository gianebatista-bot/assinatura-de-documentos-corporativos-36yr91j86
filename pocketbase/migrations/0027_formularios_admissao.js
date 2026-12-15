// Migration 0027 — Cria a collection "formularios_admissao" para a nova seção
// "Formulários de Admissão" (FRH-024 Declaração de Inclusão da Assistência
// Médica e FRH-028 Solicitação de Vale Transporte), preenchidos e assinados
// pelos colaboradores diretamente no app.
//
// Não altera os documentos, assinaturas ou treinamentos existentes.
// Idempotente: se a collection já existir, apenas garante as regras/índices.
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')

    const REGRAS = {
      listRule:
        "@request.auth.id != '' && (@request.auth.role = 'coordenadora' || colaborador = @request.auth.id)",
      viewRule:
        "@request.auth.id != '' && (@request.auth.role = 'coordenadora' || colaborador = @request.auth.id)",
      createRule: "@request.auth.id != '' && colaborador = @request.auth.id",
      updateRule: null,
      deleteRule: null,
      indexes: [
        'CREATE UNIQUE INDEX idx_form_adm_colab_cod ON formularios_admissao (colaborador, codigo_formulario)',
      ],
    }

    let col = null
    try {
      col = app.findCollectionByNameOrId('formularios_admissao')
    } catch (_) {
      col = null
    }

    if (!col) {
      col = new Collection({
        name: 'formularios_admissao',
        type: 'base',
        ...REGRAS,
        fields: [
          {
            name: 'colaborador',
            type: 'relation',
            required: true,
            collectionId: users.id,
            cascadeDelete: true,
            maxSelect: 1,
          },
          { name: 'codigo_formulario', type: 'text', required: true },
          { name: 'titulo_formulario', type: 'text' },
          { name: 'dados_preenchidos', type: 'json' },
          { name: 'data_hora_assinatura', type: 'text', required: true },
          { name: 'nome_colaborador', type: 'text' },
          { name: 'cpf_colaborador', type: 'text' },
          { name: 'email_colaborador', type: 'text' },
          { name: 'setor_colaborador', type: 'text' },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
      })
      app.save(col)
    } else {
      // Idempotência: garante as regras e o índice único mesmo se a collection
      // já existir (ex.: execução repetida ou restauração parcial).
      col.listRule = REGRAS.listRule
      col.viewRule = REGRAS.viewRule
      col.createRule = REGRAS.createRule
      col.updateRule = REGRAS.updateRule
      col.deleteRule = REGRAS.deleteRule
      col.indexes = REGRAS.indexes
      app.save(col)
    }
  },
  (app) => {
    try {
      const col = app.findCollectionByNameOrId('formularios_admissao')
      app.delete(col)
    } catch (_) {}
  },
)
