// Reset da senha da coordenadora Giane Batista (giane.batista@prafesta.com.br).
// O pedido substitui a senha atual pela nova definida em conversa.
//
// Segue o padrão da migration 0028: localiza a conta SOMENTE pelo e-mail exato,
// mantém role=coordenadora e verified=true como já estão, grava a nova senha
// com setPassword e valida a credencial com validatePassword após gravar,
// falhando se não validar.
//
// Nenhuma outra conta é tocada: Talitha, Vagner e os colaboradores ficam como
// estão.
//
// Idempotente e no-op em banco vazio (cópias novas do projeto).
migrate(
  (app) => {
    const email = 'giane.batista@prafesta.com.br'
    const senha = 'Giane@2026Prafesta'

    let rec
    try {
      rec = app.findAuthRecordByEmail('_pb_users_auth_', email)
    } catch (_) {
      console.log('[0029] Usuário ' + email + ' não encontrado — no-op (banco vazio em cópia)')
      return
    }

    if (rec.getString('role') !== 'coordenadora') {
      rec.set('role', 'coordenadora')
      console.log('[0029] Papel reafirmado como coordenadora')
    }
    if (!rec.getBool('verified')) {
      rec.setVerified(true)
      console.log('[0029] E-mail reafirmado como verificado')
    }
    rec.setPassword(senha)

    app.save(rec)

    // Validação: o mesmo teste que o auth-with-password do PocketBase faz.
    const recSalvo = app.findAuthRecordByEmail('_pb_users_auth_', email)
    if (!recSalvo.validatePassword(senha)) {
      throw new Error('[0029] Senha de ' + email + ' NÃO valida após a gravação')
    }
    console.log('[0029] Credencial de ' + email + ' validada com a nova senha (aba Coordenadora)')
  },
  (app) => {
    // down: não há senha anterior conhecida para restaurar — uma senha aleatória
    // é gravada apenas para invalidar a nova.
    try {
      const rec = app.findAuthRecordByEmail('_pb_users_auth_', 'giane.batista@prafesta.com.br')
      rec.setPassword($security.randomString(32))
      app.save(rec)
    } catch (_) {}
  },
)
