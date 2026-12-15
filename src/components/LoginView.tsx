import React, { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { authService } from '@/services/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Lock,
  Mail,
  ShieldAlert,
  CheckCircle2,
  UserPlus,
  LogIn,
  User,
  Building2,
  CreditCard,
  KeyRound,
} from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { TermoConsentimentoDialog } from '@/components/TermoConsentimento'
import { toast } from 'sonner'
import prafestaLogo from '@/assets/logo.582f8581-2-88ba8.webp'
import { InstallAppButton } from '@/components/InstallAppButton'
import { ClientResponseError } from 'pocketbase'

const DOMINIO_CORPORATIVO = '@prafesta.com.br'

// Classifica o erro de login: falha de credencial (o backend respondeu) vs.
// falha de conexão (a requisição não chegou ao servidor). Evita mostrar
// "não foi possível conectar ao servidor" para erros que não são de rede.
function mensagemErroLogin(err: unknown, msgCredencial: string): string {
  if (err instanceof ClientResponseError && err.status >= 400) {
    // O backend respondeu — não é problema de conexão.
    const detalhe = typeof err.response?.message === 'string' ? err.response.message : ''
    return detalhe || msgCredencial
  }
  const msg = err instanceof Error ? err.message : ''
  if (msg) return msg
  return 'Não foi possível conectar ao servidor. Tente novamente.'
}

interface LoginModalProps {
  onSuccess?: () => void
}

export const LoginView: React.FC<LoginModalProps> = () => {
  const { login, loginColaborador } = useAuth()
  const [activeTab, setActiveTab] = useState<'login' | 'cadastro' | 'coordenadora'>('login')

  // Estado do Login do Colaborador (e-mail + CPF, sem senha)
  const [email, setEmail] = useState('')
  const [cpf, setCpf] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Estado do Cadastro de Colaborador
  const [cadNome, setCadNome] = useState('')
  const [cadEmail, setCadEmail] = useState('')
  const [cadCpf, setCadCpf] = useState('')
  const [cadSetor, setCadSetor] = useState('')
  const [cadLoading, setCadLoading] = useState(false)
  const [cadError, setCadError] = useState('')
  // Aceite do termo de consentimento LGPD: obrigatório para concluir o cadastro.
  const [cadAceiteLgpd, setCadAceiteLgpd] = useState(false)
  const [cadErroLgpd, setCadErroLgpd] = useState(false)
  const [modalTermoLgpdOpen, setModalTermoLgpdOpen] = useState(false)

  // Estado do Login da Coordenadora (e-mail + senha)
  const [coordEmail, setCoordEmail] = useState('')
  const [coordPassword, setCoordPassword] = useState('')
  const [coordLoading, setCoordLoading] = useState(false)
  const [coordError, setCoordError] = useState('')

  // Modal de Recuperação de Senha (coordenadora)
  const [modalForgotOpen, setModalForgotOpen] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotLoading, setForgotLoading] = useState(false)
  const [forgotSuccess, setForgotSuccess] = useState(false)

  const limparCpf = (valor: string) => valor.replace(/\D/g, '')

  const mascararCpf = (valor: string) => {
    const d = limparCpf(valor).slice(0, 11)
    if (d.length <= 3) return d
    if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`
    if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`
  }

  // Acesso do COLABORADOR: apenas e-mail corporativo + CPF (sem senha).
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    if (!email.trim() || !cpf.trim()) {
      setErrorMessage('Informe o e-mail corporativo e o CPF.')
      return
    }

    if (!email.trim().toLowerCase().endsWith(DOMINIO_CORPORATIVO)) {
      setErrorMessage('Use seu e-mail corporativo @prafesta.com.br.')
      return
    }

    if (limparCpf(cpf).length !== 11) {
      setErrorMessage('Informe os 11 dígitos do CPF.')
      return
    }

    try {
      setLoading(true)
      await loginColaborador(email, cpf)
      toast.success('Login efetuado com sucesso!')
    } catch (err: unknown) {
      setErrorMessage(
        mensagemErroLogin(err, 'E-mail e CPF não correspondem a nenhum colaborador cadastrado.'),
      )
    } finally {
      setLoading(false)
    }
  }

  // Cadastro de colaborador: sem senha — o acesso é pelo e-mail + CPF.
  const handleCadastroSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setCadError('')

    if (!cadNome.trim() || !cadEmail.trim()) {
      setCadError('Preencha os campos obrigatórios (nome e e-mail).')
      setCadErroLgpd(false)
      return
    }

    if (!cadEmail.trim().toLowerCase().endsWith(DOMINIO_CORPORATIVO)) {
      setCadError('Use seu e-mail corporativo @prafesta.com.br.')
      setCadErroLgpd(false)
      return
    }

    if (limparCpf(cadCpf).length !== 11) {
      setCadError('Informe os 11 dígitos do CPF — ele será usado para acessar sua conta.')
      setCadErroLgpd(false)
      return
    }

    // LGPD: sem o aceite do termo, o cadastro não conclui — mensagem clara.
    if (!cadAceiteLgpd) {
      setCadErroLgpd(true)
      setCadError(
        'Para concluir o cadastro, é necessário aceitar o Termo de Consentimento LGPD (uso e armazenamento de dados pessoais). Marque a caixa de aceite.',
      )
      return
    }
    setCadErroLgpd(false)

    try {
      setCadLoading(true)
      // Cadastra estritamente como "colaborador"; senha gerada automaticamente.
      await authService.registerColaborador({
        name: cadNome.trim(),
        email: cadEmail.trim(),
        cpf: limparCpf(cadCpf),
        setor: cadSetor.trim(),
        lgpd_aceito: true,
        lgpd_aceito_em: new Date().toISOString(),
      })

      toast.success('Cadastro realizado! Acessando sua área...')
      // Faz login automático pelo novo caminho (e-mail + CPF).
      await loginColaborador(cadEmail, cadCpf)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Falha no cadastro'
      if (msg.includes('email') || msg.includes('unique') || msg.includes('400')) {
        setCadError('Este e-mail já está em uso ou é inválido. Tente outro.')
      } else {
        setCadError(msg)
      }
      setCadErroLgpd(false)
    } finally {
      setCadLoading(false)
    }
  }

  // Acesso da COORDENADORA: e-mail + senha, como antes.
  const handleCoordenadoraSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setCoordError('')
    if (!coordEmail || !coordPassword) {
      setCoordError('Por favor, preencha o e-mail e a senha.')
      return
    }

    try {
      setCoordLoading(true)
      await login(coordEmail, coordPassword)
      toast.success('Login efetuado com sucesso!')
    } catch (err: unknown) {
      setCoordError(
        mensagemErroLogin(err, 'E-mail ou senha incorretos. Verifique suas credenciais.'),
      )
    } finally {
      setCoordLoading(false)
    }
  }

  const handleRecuperarSenha = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!forgotEmail) return

    try {
      setForgotLoading(true)
      await authService.requestPasswordReset(forgotEmail)
      setForgotSuccess(true)
      toast.success('Solicitação enviada! Verifique sua caixa de entrada.')
    } catch {
      // Falhou de verdade (e-mail inexistente ou envio indisponível): não
      // mostrar sucesso falso — avisar para tentar novamente.
      toast.error('Não foi possível enviar o e-mail de redefinição. Tente novamente.')
    } finally {
      setForgotLoading(false)
    }
  }

  const limparErrosAoTrocarAba = () => {
    setErrorMessage('')
    setCadError('')
    setCoordError('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-rose-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo / Header PRAFESTA */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center p-4 bg-white rounded-2xl mb-4 border border-rose-100 shadow-xl">
            <img src={prafestaLogo} alt="PRAFESTA" className="h-10 w-auto object-contain" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Portal de Assinatura Corporativa
          </h1>
          <p className="text-xs text-rose-300/90 font-mono mt-0.5 font-semibold">
            CNPJ 56.173.131/0001-25
          </p>
          <p className="text-xs text-slate-300 mt-1 font-medium">
            Documentos Normativos, Treinamentos & Termos de Adesão
          </p>
        </div>

        <Card className="border-slate-700 bg-slate-900/90 text-white shadow-2xl backdrop-blur-sm">
          <CardHeader className="space-y-2 pb-3">
            <Tabs
              value={activeTab}
              onValueChange={(val) => {
                setActiveTab(val as 'login' | 'cadastro' | 'coordenadora')
                limparErrosAoTrocarAba()
              }}
              className="w-full"
            >
              <TabsList className="grid grid-cols-3 w-full bg-slate-800/80 p-1 rounded-lg">
                <TabsTrigger
                  value="login"
                  className="text-xs font-semibold py-1.5 data-[state=active]:bg-rose-600 data-[state=active]:text-white gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5" /> Colaborador
                </TabsTrigger>
                <TabsTrigger
                  value="cadastro"
                  className="text-xs font-semibold py-1.5 data-[state=active]:bg-rose-600 data-[state=active]:text-white gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Cadastre-se
                </TabsTrigger>
                <TabsTrigger
                  value="coordenadora"
                  className="text-xs font-semibold py-1.5 data-[state=active]:bg-rose-600 data-[state=active]:text-white gap-1.5"
                >
                  <KeyRound className="w-3.5 h-3.5" /> Coordenadora
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>

          <CardContent className="pt-2">
            {activeTab === 'login' && (
              <div>
                <div className="mb-4">
                  <CardTitle className="text-lg text-white font-bold">Acesse sua conta</CardTitle>
                  <CardDescription className="text-slate-400 text-xs mt-0.5">
                    Informe seu e-mail corporativo e CPF — não precisa de senha
                  </CardDescription>
                </div>

                {errorMessage && (
                  <Alert
                    variant="destructive"
                    className="mb-4 bg-rose-950/70 border-rose-800 text-rose-200 text-xs py-2"
                  >
                    <ShieldAlert className="h-4 w-4" />
                    <AlertDescription>{errorMessage}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-xs text-slate-300">
                      E-mail corporativo
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="username"
                        spellCheck={false}
                        autoCapitalize="none"
                        autoCorrect="off"
                        enterKeyHint="next"
                        placeholder="seu.nome@prafesta.com.br"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="cpf" className="text-xs text-slate-300">
                      CPF
                    </Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="cpf"
                        name="cpf"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="000.000.000-00"
                        value={cpf}
                        onChange={(e) => setCpf(mascararCpf(e.target.value))}
                        className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2 transition-colors mt-2"
                  >
                    {loading ? 'Entrando...' : 'Entrar no Portal'}
                  </Button>
                </form>
              </div>
            )}

            {activeTab === 'cadastro' && (
              <div>
                <div className="mb-4">
                  <CardTitle className="text-lg text-white font-bold">
                    Cadastro de Colaborador
                  </CardTitle>
                  <CardDescription className="text-slate-400 text-xs mt-0.5">
                    Preencha seus dados — depois entre com e-mail e CPF, sem senha
                  </CardDescription>
                </div>

                {cadError && (
                  <Alert
                    variant="destructive"
                    className="mb-4 bg-rose-950/70 border-rose-800 text-rose-200 text-xs py-2"
                  >
                    <ShieldAlert className="h-4 w-4" />
                    <AlertDescription>{cadError}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleCadastroSubmit} className="space-y-3">
                  <div className="space-y-1">
                    <Label htmlFor="cad-nome" className="text-xs text-slate-300">
                      Nome completo *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="cad-nome"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Ex: Roberto Silva"
                        value={cadNome}
                        onChange={(e) => setCadNome(e.target.value)}
                        className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="cad-email" className="text-xs text-slate-300">
                      E-mail *
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="cad-email"
                        name="email"
                        type="email"
                        autoComplete="username"
                        spellCheck={false}
                        autoCapitalize="none"
                        autoCorrect="off"
                        placeholder="roberto.silva@prafesta.com.br"
                        value={cadEmail}
                        onChange={(e) => setCadEmail(e.target.value)}
                        className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="cad-cpf" className="text-xs text-slate-300">
                      CPF * (usado para acessar sua conta)
                    </Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="cad-cpf"
                        name="cpf"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="000.000.000-00"
                        value={cadCpf}
                        onChange={(e) => setCadCpf(mascararCpf(e.target.value))}
                        className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="cad-setor" className="text-xs text-slate-300">
                      Setor
                    </Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="cad-setor"
                        name="organization"
                        type="text"
                        autoComplete="off"
                        placeholder="Produção, Logística, Administrativo..."
                        value={cadSetor}
                        onChange={(e) => setCadSetor(e.target.value)}
                        className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                      />
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Você não cria senha: para acessar depois, informe seu e-mail corporativo e o CPF
                    cadastrado.
                  </p>

                  {/* Termo de consentimento LGPD (obrigatório) */}
                  <div
                    className={`rounded-lg border p-3 bg-slate-800/60 ${
                      cadErroLgpd ? 'border-rose-500' : 'border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="cad-lgpd"
                        name="lgpd-aceite"
                        checked={cadAceiteLgpd}
                        onCheckedChange={(v) => {
                          setCadAceiteLgpd(v === true)
                          if (v === true) setCadErroLgpd(false)
                        }}
                        aria-describedby={cadErroLgpd ? 'cad-lgpd-erro' : undefined}
                        className={
                          cadErroLgpd
                            ? 'border-rose-500 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600 mt-0.5'
                            : 'border-slate-500 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600 mt-0.5'
                        }
                      />
                      <div className="space-y-1">
                        <Label
                          htmlFor="cad-lgpd"
                          className="text-xs text-slate-200 font-medium leading-snug cursor-pointer"
                        >
                          Li e aceito o{' '}
                          <button
                            type="button"
                            onClick={() => setModalTermoLgpdOpen(true)}
                            className="text-rose-400 hover:text-rose-300 hover:underline underline-offset-2 font-semibold"
                          >
                            Termo de Consentimento LGPD
                          </button>{' '}
                          — uso e armazenamento dos meus dados pessoais (nome, e-mail, CPF e setor)
                          para controle de assinatura de documentos corporativos e treinamentos,
                          tratados pela PRAFESTA (CNPJ 56.173.131/0001-25), conforme a Lei nº
                          13.709/2018.
                        </Label>
                        {cadErroLgpd && (
                          <p id="cad-lgpd-erro" className="text-[11px] text-rose-300 font-medium">
                            É obrigatório aceitar o termo para concluir o cadastro.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={cadLoading}
                    className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2 transition-colors mt-3"
                  >
                    {cadLoading ? 'Cadastrando...' : 'Criar Conta de Colaborador'}
                  </Button>
                </form>
                {/* Texto completo do termo LGPD, aberto a partir do aceite */}
                <TermoConsentimentoDialog
                  open={modalTermoLgpdOpen}
                  onOpenChange={setModalTermoLgpdOpen}
                />
              </div>
            )}

            {activeTab === 'coordenadora' && (
              <div>
                <div className="mb-4">
                  <CardTitle className="text-lg text-white font-bold">
                    Acesso da Coordenadora
                  </CardTitle>
                  <CardDescription className="text-slate-400 text-xs mt-0.5">
                    Entre com e-mail e senha — uso exclusivo da coordenação
                  </CardDescription>
                </div>

                {coordError && (
                  <Alert
                    variant="destructive"
                    className="mb-4 bg-rose-950/70 border-rose-800 text-rose-200 text-xs py-2"
                  >
                    <ShieldAlert className="h-4 w-4" />
                    <AlertDescription>{coordError}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleCoordenadoraSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="coord-email" className="text-xs text-slate-300">
                      E-mail
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="coord-email"
                        name="email"
                        type="email"
                        autoComplete="username"
                        spellCheck={false}
                        autoCapitalize="none"
                        autoCorrect="off"
                        enterKeyHint="next"
                        placeholder="coordenacao@prafesta.com.br"
                        value={coordEmail}
                        onChange={(e) => setCoordEmail(e.target.value)}
                        className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="coord-pass" className="text-xs text-slate-300">
                        Senha de acesso
                      </Label>
                      <button
                        type="button"
                        onClick={() => {
                          setForgotEmail(coordEmail)
                          setForgotSuccess(false)
                          setModalForgotOpen(true)
                        }}
                        className="text-xs text-rose-400 hover:text-rose-300 hover:underline"
                      >
                        Esqueceu a senha?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="coord-pass"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        enterKeyHint="done"
                        placeholder="••••••••"
                        value={coordPassword}
                        onChange={(e) => setCoordPassword(e.target.value)}
                        className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={coordLoading}
                    className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2 transition-colors mt-2"
                  >
                    {coordLoading ? 'Entrando...' : 'Entrar como Coordenadora'}
                  </Button>
                </form>
              </div>
            )}
          </CardContent>
          <CardFooter className="pt-0 pb-4 text-center block space-y-1">
            <InstallAppButton variant="login" />
            <p className="text-[11px] text-slate-400 pt-1">
              PRAFESTA Indústria e Comércio de Embalagens Ltda. • CNPJ 56.173.131/0001-25
            </p>
            <p className="text-[10px] text-slate-500">
              Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP
            </p>
          </CardFooter>
        </Card>
      </div>

      {/* Dialog de Recuperação de Senha (coordenadora) */}
      <Dialog open={modalForgotOpen} onOpenChange={setModalForgotOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white text-lg">Recuperação de Senha</DialogTitle>
            <DialogDescription className="text-slate-400 text-xs">
              Digite seu e-mail cadastrado. Um link de redefinição será gerado pelo serviço de
              segurança do sistema.
            </DialogDescription>
          </DialogHeader>

          {forgotSuccess ? (
            <div className="py-4 space-y-3 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <div className="text-sm font-semibold text-emerald-300">
                Instruções de redefinição processadas!
              </div>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Se o e-mail informado estiver ativo e cadastrado, verifique sua caixa de entrada e
                spam para redefinir a credencial.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRecuperarSenha} className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label htmlFor="forgot-email" className="text-xs text-slate-300">
                  E-mail
                </Label>
                <Input
                  id="forgot-email"
                  type="email"
                  placeholder="exemplo@prafesta.com.br"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 text-sm"
                  required
                />
              </div>
              <DialogFooter className="mt-4 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setModalForgotOpen(false)}
                  className="border-slate-700 text-slate-300 hover:bg-slate-800"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  disabled={forgotLoading}
                  className="bg-rose-600 hover:bg-rose-500 text-white font-medium"
                >
                  {forgotLoading ? 'Enviando...' : 'Enviar Solicitação'}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
