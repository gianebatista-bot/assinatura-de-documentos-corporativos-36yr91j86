// Hook de login sem senha para COLABORADORES.
//
// Regra de negócio (pedido do usuário): o colaborador entra informando apenas
// e-mail e CPF — qualquer e-mail válido é aceito, sem restrição de domínio.
// O par e-mail+CPF é validado no backend contra o cadastro — nenhuma senha é
// exposta ou consultada aqui.
//
// Segurança:
// - A coleção "users" é do tipo auth (autentica por e-mail+senha); este hook
//   NÃO valida senha — emite um auth token nativo do PocketBase
//   (record.newAuthToken()) para o registro encontrado, exatamente como a rota
//   system de auth-with-password faz para credenciais válidas. O token é válido
//   e renewável normalmente pelo SDK no frontend.
// - O e-mail pode ser de qualquer domínio (deve ser um e-mail válido).
// - CPF é comparado apenas pelos dígitos (sem máscara), tanto no que chega
//   quanto no que está cadastrado.
// - Contas com papel "coordenadora" são RECUSADAS neste caminho: elas entram
//   apenas por e-mail+senha (aba "Coordenadora"), e o aviso orienta a pessoa.
// - Erro genérico para pares inexistentes (não revela se o e-mail existe).
// - Rate limit padrão do PocketBase se aplica à rota (pbRateLimit).

routerAdd(
  'POST',
  '/backend/v1/login-colaborador',
  (e) => {
    const info = e.requestInfo()
    const email = String(info.body.email ?? '')
      .trim()
      .toLowerCase()
    const cpf = String(info.body.cpf ?? '')

    if (!email || !cpf) {
      throw new BadRequestError('Informe o e-mail e o CPF.')
    }

    // Qualquer e-mail válido é aceito (pedido do usuário) — sem restrição de
    // domínio. A identificação do colaborador é o par e-mail+CPF.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new BadRequestError('Informe um e-mail válido.')
    }

    const cpfDigitos = cpf.replace(/\D/g, '')
    if (cpfDigitos.length !== 11) {
      throw new BadRequestError('Informe os 11 dígitos do CPF.')
    }

    let record
    try {
      record = e.app.findFirstRecordByFilter('users', 'email = {:email}', {
        email: email,
      })
    } catch (_) {
      // Não revela se o e-mail existe (proteção contra enumeração).
      throw new BadRequestError('E-mail e CPF não correspondem a nenhum colaborador cadastrado.')
    }

    const cpfCadastrado = record.getString('cpf').replace(/\D/g, '')
    if (!cpfCadastrado || cpfCadastrado !== cpfDigitos) {
      throw new BadRequestError('E-mail e CPF não correspondem a nenhum colaborador cadastrado.')
    }

    if (record.getString('role') === 'coordenadora') {
      throw new ForbiddenError(
        'Esta conta é de coordenação e entra com e-mail e senha. Use a aba "Coordenadora".',
      )
    }

    const token = record.newAuthToken()

    console.log(
      '[login-colaborador] login sem senha OK: ' +
        email +
        ' (role=' +
        record.getString('role') +
        ')',
    )

    return $apis.recordAuthResponse(e, record, 'email')
  },
  $apis.skipSuccessActivityLog(),
)
