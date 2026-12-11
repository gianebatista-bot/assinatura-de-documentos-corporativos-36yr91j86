import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import pb from '@/lib/pocketbase/client'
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
import { Lock, Mail, ShieldAlert, CheckCircle2, ShieldQuestion, Eye, EyeOff } from 'lucide-react'
import prafestaLogo from '@/assets/logo.582f8581-2-88ba8.webp'

type Etapa = 'definir' | 'sucesso'

export const RedefinirSenha: React.FC = () => {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''

  const [etapa, setEtapa] = useState<Etapa>('definir')
  const [senha, setSenha] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [mostrar, setMostrar] = useState(false)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  // Sem token na URL: o link chegou incompleto ou a pessoa abriu a rota direto
  useEffect(() => {
    if (!token) setErro('Link de redefinição inválido ou incompleto.')
  }, [token])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErro('')

    if (senha.length < 8) {
      setErro('A nova senha deve ter no mínimo 8 caracteres.')
      return
    }
    if (senha !== confirmar) {
      setErro('A confirmação de senha não confere.')
      return
    }

    try {
      setLoading(true)
      await pb.collection('users').confirmPasswordReset(token, senha, senha)
      setEtapa('sucesso')
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : ''
      if (msg.includes('token') || msg.includes('invalid')) {
        setErro('Este link de redefinição expirou ou já foi usado. Solicite um novo.')
      } else {
        setErro('Não foi possível definir a nova senha. Solicite um novo link e tente novamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-rose-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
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
        </div>

        <Card className="border-slate-700 bg-slate-900/90 text-white shadow-2xl backdrop-blur-sm">
          <CardHeader className="space-y-2 pb-3">
            <CardTitle className="text-lg text-white font-bold">
              {etapa === 'sucesso' ? 'Senha redefinida!' : 'Definir nova senha'}
            </CardTitle>
            <CardDescription className="text-slate-400 text-xs mt-0.5">
              {etapa === 'sucesso'
                ? 'Sua senha foi alterada com sucesso.'
                : 'Escolha uma nova senha com no mínimo 8 caracteres.'}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-2">
            {etapa === 'sucesso' ? (
              <div className="py-4 space-y-3 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" aria-hidden="true" />
                <p className="text-sm font-semibold text-emerald-300">Sua nova senha foi salva.</p>
                <p className="text-xs text-slate-400">Use a nova senha para entrar no portal.</p>
                <Button
                  className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold"
                  asChild
                >
                  <Link to="/">Voltar para o login</Link>
                </Button>
              </div>
            ) : (
              <>
                {!token && (
                  <Alert
                    variant="destructive"
                    className="mb-4 bg-rose-950/70 border-rose-800 text-rose-200 text-xs py-2"
                  >
                    <ShieldAlert className="h-4 w-4" />
                    <AlertDescription>
                      Link de redefinição inválido ou incompleto. Abra o link completo recebido por
                      e-mail.
                    </AlertDescription>
                  </Alert>
                )}

                {erro && token && (
                  <Alert
                    variant="destructive"
                    className="mb-4 bg-rose-950/70 border-rose-800 text-rose-200 text-xs py-2"
                  >
                    <ShieldAlert className="h-4 w-4" />
                    <AlertDescription>{erro}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="nova-senha" className="text-xs text-slate-300">
                      Nova senha
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="nova-senha"
                        type={mostrar ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        autoComplete="new-password"
                        className="pl-9 pr-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                        required
                        minLength={8}
                      />
                      <button
                        type="button"
                        onClick={() => setMostrar((v) => !v)}
                        aria-label={mostrar ? 'Ocultar senha' : 'Mostrar senha'}
                        className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-200"
                      >
                        {mostrar ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="confirmar-senha" className="text-xs text-slate-300">
                      Confirmar nova senha
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        id="confirmar-senha"
                        type={mostrar ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={confirmar}
                        onChange={(e) => setConfirmar(e.target.value)}
                        autoComplete="new-password"
                        className="pl-9 bg-slate-800/80 border-slate-700 text-white placeholder:text-slate-500 text-sm focus-visible:ring-rose-500"
                        required
                        minLength={8}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={loading || !token}
                    className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2 mt-2"
                  >
                    {loading ? 'Salvando...' : 'Definir nova senha'}
                  </Button>
                </form>
              </>
            )}
          </CardContent>

          <CardFooter className="pt-0 pb-4 text-center block space-y-1">
            <p className="text-[11px] text-slate-400">
              PRAFESTA Indústria e Comércio de Embalagens Ltda. • CNPJ 56.173.131/0001-25
            </p>
            {token && (
              <p className="text-[10px] text-slate-500 flex items-center justify-center gap-1">
                <ShieldQuestion className="h-3 w-3" aria-hidden="true" />
                Link seguro — expira após o uso
              </p>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
