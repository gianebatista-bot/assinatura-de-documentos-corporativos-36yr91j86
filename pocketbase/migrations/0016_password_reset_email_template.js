// Aponta o template de e-mail de redefinição de senha (e de verificação) da
// coleção "users" para a tela do app, em vez do handler padrão do PocketBase
// (_/pb/users/confirm-password-reset/...), que exige superusuário e não existe
// no app. O {TOKEN} é enviado como query ?token=, que a tela lê.
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users')

    // O app usa BrowserRouter e o host estático tem fallback de SPA: o link
    // pode ser por path puro. O {TOKEN} vira a query ?token=, que a tela lê.
    const resetUrl =
      'https://assinatura-de-documentos-corporativos-c28a2.goskip.app/redefinir-senha?token={TOKEN}'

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
    <a href="{TOKEN}" style="background-color: #dc2626; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: bold;">Redefinir minha senha</a>
  </p>
  <p style="font-size: 12px; color: #64748b;">Se o botão não funcionar, copie e cole este endereço no navegador:<br />{TOKEN}</p>
  <p style="font-size: 12px; color: #64748b;">Se você não solicitou esta alteração, ignore este e-mail — sua senha permanece a mesma.</p>
  <p style="font-size: 12px; color: #94a3b8; margin-top: 24px;">PRAFESTA Indústria e Comércio de Embalagens Ltda.<br />Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP</p>
</div>`,
    }

    // O e-mail de verificação de conta também deve cair na tela do app, que
    // lê o token da query e chama confirmVerification(token).
    users.verificationTemplate = {
      subject: 'Confirme seu e-mail — Portal de Assinatura Corporativa PRAFESTA',
      body: `<div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #1e293b;">
  <p style="font-size: 14px;">Olá,</p>
  <p style="font-size: 14px;">Use o link abaixo para confirmar o seu e-mail no Portal de Assinatura Corporativa da PRAFESTA:</p>
  <p style="text-align: center; margin: 28px 0;">
    <a href="{TOKEN}" style="background-color: #dc2626; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: bold;">Confirmar meu e-mail</a>
  </p>
  <p style="font-size: 12px; color: #64748b;">Se você não criou uma conta, ignore este e-mail.</p>
</div>`,
    }

    app.save(users)

    console.log('[0016] Templates de reset/verificação apontados para a tela do app')
  },
  (app) => {
    const users = app.findCollectionByNameOrId('users')

    users.resetPasswordTemplate = {
      subject: 'Redefina sua senha',
      body: `<p>Olá,</p>
<p>Click on the button below to reset your password.</p>
<p><a href="{TOKEN}" target="_blank" rel="noopener noreferrer">Reset password</a></p>
<p>Thanks,<br/>PRAFESTA</p>`,
    }

    users.verificationTemplate = {
      subject: 'Verify your email',
      body: `<p>Olá,</p>
<p>Click on the button below to verify your email.</p>
<p><a href="{TOKEN}" target="_blank" rel="noopener noreferrer">Verify</a></p>
<p>Thanks,<br/>PRAFESTA</p>`,
    }

    app.save(users)
  },
)
