// Validação de credencial: confirma que a senha definida na migration 0018
// (Giane@Prafesta2026) valida contra o hash armazenado da conta
// giane.batista@prafesta.com.br — o mesmo teste que o auth-with-password faz.
// Se a senha NÃO validar, a migration falha (nunca deve acontecer: 0018 acabou
// de definir o hash). No-op se o usuário não existir (banco vazio em cópias).
migrate(
  (app) => {
    const senhaEsperada = 'Giane@Prafesta2026'

    try {
      const rec = app.findAuthRecordByEmail('_pb_users_auth_', 'giane.batista@prafesta.com.br')

      if (!rec.validatePassword(senhaEsperada)) {
        throw new Error(
          '[0019] Credencial de giane.batista@prafesta.com.br NÃO valida com a senha definida na 0018',
        )
      }

      console.log('[0019] Credencial de giane.batista@prafesta.com.br validada com a nova senha')
    } catch (e) {
      // Usuário inexistente (banco vazio em cópia nova) é no-op legítimo.
      if (String(e).indexOf('0019') !== -1) throw e
      console.log('[0019] Usuário giane.batista@prafesta.com.br não encontrado — no-op')
    }
  },
  (app) => {
    // down: nada a reverter — validação apenas.
  },
)
