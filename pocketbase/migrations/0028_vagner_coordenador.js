// Promove Vagner dos Santos (vagner.santos@prafesta.com.br) a coordenador e
// define a senha de acesso à aba "Coordenadora" (e-mail + senha).
//
// Também normaliza o CPF do registro: ele havia sido salvo corrompido (dezoito
// caracteres "1" em vez de 11 dígitos). O CPF correto (304.036.608-40) já está
// no banco; caso esteja vazio ou inválido em alguma cópia, é gravado um
// placeholder de 11 dígitos (00000000000) para o app aceitar o formato.
//
// Nenhuma outra conta é tocada: Giane, Talitha e os colaboradores ficam como
// estão (a busca é sempre pelo e-mail exato do Vagner).
//
// Idempotente e no-op em banco vazio (cópias novas do projeto).
migrate(
  (app) => {
    const email = 'vagner.santos@prafesta.com.br'
    const senha = 'Vagner@Prafesta2026'
    const cpfCorreto = '30403660840'
    const cpfPlaceholder = '00000000000'

    let rec
    try {
      rec = app.findAuthRecordByEmail('_pb_users_auth_', email)
    } catch (_) {
      console.log('[0028] Usuário ' + email + ' não encontrado — no-op (banco vazio em cópia)')
      return
    }

    rec.set('role', 'coordenadora')
    rec.setVerified(true)
    rec.setPassword(senha)

    const cpfAtual = rec.getString('cpf').replace(/\D/g, '')
    if (cpfAtual.length !== 11) {
      rec.set('cpf', cpfCorreto.length === 11 ? cpfCorreto : cpfPlaceholder)
      console.log('[0028] CPF corrigido (valor anterior inválido: ' + cpfAtual.length + ' dígitos)')
    } else if (cpfAtual !== cpfCorreto) {
      rec.set('cpf', cpfCorreto)
      console.log('[0028] CPF atualizado para o valor correto')
    }

    app.save(rec)
    console.log('[0028] Papel de ' + email + ' definido como coordenadora')

    // Validação: o mesmo teste que o auth-with-password do PocketBase faz.
    const recSalvo = app.findAuthRecordByEmail('_pb_users_auth_', email)
    if (!recSalvo.validatePassword(senha)) {
      throw new Error('[0028] Senha de ' + email + ' NÃO valida após a gravação')
    }
    console.log('[0028] Credencial de ' + email + ' validada com a nova senha (aba Coordenadora)')
  },
  (app) => {
    // down: volta ao estado anterior do Vagner (colaborador, sem senha conhecida
    // — uma senha aleatória é gravada apenas para invalidar a nova).
    try {
      const rec = app.findAuthRecordByEmail('_pb_users_auth_', 'vagner.santos@prafesta.com.br')
      rec.set('role', 'colaborador')
      rec.setPassword($security.randomString(32))
      app.save(rec)
    } catch (_) {}
  },
)
