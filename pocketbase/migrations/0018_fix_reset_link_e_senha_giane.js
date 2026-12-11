// 1) Correção do template de e-mail de redefinição: na migration 0016 o corpo
//    do e-mail usava {TOKEN} diretamente no href do botão — mas no PocketBase
//    {TOKEN} é substituído pelo TOKEN puro (não por uma URL). Resultado: o link
//    do e-mail apontava para https://<app>/<token> (path inexistente) e caía na
//    página 404, nunca na tela /redefinir-senha. Aqui o href passa a ser a rota
//    do app com o token na query (?token={TOKEN}), que a tela lê.
// 2) Redefinição da senha da conta giane.batista@prafesta.com.br para
//    Giane@Prafesta2026, preservando papel (coordenadora) e demais campos.
//    Idempotente: no-op se o usuário não existir (banco vazio em cópias).
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users')

    const appUrl = 'https://assinatura-de-documentos-corporativos-c28a2.goskip.app'
    const resetUrl = appUrl + '/redefinir-senha?token={TOKEN}'

    users.resetPasswordTemplate = {
      subject: 'Redefinição de senha — Portal de Assinatura Corporativa PRAFESTA',
      body: `<div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #1e293b;">
  <div style="text-align: center; padding-bottom: 16px; border-bottom: 1px solid #e2e8f0;">
    <h1 style="font-size: 18px; margin: 0;">PRAFESTA — Portal de Assinatura Corporativa</h1>
    <p style="font-size: 12px; color: #64748b; margin: 4px 0 0;">CNPJ 56.173.131/0001-25</p>
  </div>
  <p style="font-size: 14px;">Olá,</p>
  <p style="font-size: 14px;">Recebemos uma solicitação para redefinir a senha da sua conta. Clique no botão abaixo para definir uma nova senha:</p>
  <p style="text-align: center; margin: 28px 0;">
    <a href="${resetUrl}" style="background-color: #dc2626; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: bold;">Redefinir minha senha</a>
  </p>
  <p style="font-size: 12px; color: #64748b;">Se o botão não funcionar, copie e cole este endereço no navegador:<br />${resetUrl}</p>
  <p style="font-size: 12px; color: #64748b;">Se você não solicitou esta alteração, ignore este e-mail — sua senha permanece a mesma.</p>
  <p style="font-size: 12px; color: #94a3b8; margin-top: 24px;">PRAFESTA Indústria e Comércio de Embalagens Ltda.<br />Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP</p>
</div>`,
    }

    app.save(users)
    console.log(
      '[0018] Template de reset corrigido: href aponta para /redefinir-senha?token={TOKEN}',
    )

    // Redefinição da senha da Giane — no-op se o usuário não existir.
    try {
      const rec = app.findAuthRecordByEmail('_pb_users_auth_', 'giane.batista@prafesta.com.br')
      rec.setPassword('Giane@Prafesta2026')
      rec.setVerified(true)
      // Papel e demais campos permanecem como estão: nada mais é alterado.
      app.save(rec)
      console.log(
        '[0018] Senha de giane.batista@prafesta.com.br redefinida (role preservada: ' +
          rec.getString('role') +
          ')',
      )
    } catch (_) {
      console.log('[0018] Usuário giane.batista@prafesta.com.br não encontrado — no-op')
    }
  },
  (app) => {
    // down: restaura o template da 0016; a senha anterior não é recuperável
    // (o hash antigo foi descartado), então fica como está.
    const users = app.findCollectionByNameOrId('users')
    users.resetPasswordTemplate = {
      subject: 'Redefinição de senha — Portal de Assinatura Corporativa PRAFESTA',
      body: `<div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #1e293b;">
  <p style="font-size: 14px;">Olá,</p>
  <p style="text-align: center; margin: 28px 0;">
    <a href="{TOKEN}" style="background-color: #dc2626; color: #ffffff; padding: 12px 24px; border-radius: 8px; font-weight: bold;">Redefinir minha senha</a>
  </p>
</div>`,
    }
    app.save(users)
  },
)
