// Seção "Formulários de Admissão" do painel do colaborador: preenchimento e
// assinatura dos formulários FRH-024 (Assistência Médica) e FRH-028 (Vale
// Transporte). Fluxo próprio — sem leitura/treinamento/certificado.
import { useMemo, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { mascararCPF } from '@/lib/utils'
import { formularioAdmissaoService } from '@/services/formulariosAdmissao'
import { baixarFormularioAssinado, ResumoRegistro } from '@/components/forms/FormularioResumo'
import { FormularioFRH024 } from '@/components/forms/FormularioFRH024'
import { FormularioFRH028 } from '@/components/forms/FormularioFRH028'
import { calcularTotalVT } from '@/lib/formulariosAdmissaoDoc'
import {
  FORMULARIOS_ADMISSAO,
  type DadosFRH024,
  type DadosFRH028,
  type FormularioAdmissaoDef,
  type LinhaTrajeto,
} from '@/lib/formulariosAdmissao'
import type { FormularioAdmissaoRegistro, User } from '@/types'
import {
  FileText,
  Stethoscope,
  Bus,
  PenLine,
  Download,
  CheckCircle2,
  ClipboardList,
} from 'lucide-react'

interface Props {
  usuario: User
  registros: FormularioAdmissaoRegistro[]
  onAtualizar: () => void
}

const CAMPOS_VAZIOS_FRH024: DadosFRH024 = {
  nome_titular: '',
  cpf_titular: '',
  data_nascimento: '',
  estado_civil: '',
  rg: '',
  orgao_emissor: '',
  uf_rg: '',
  nome_mae: '',
  nome_pai: '',
  endereco: '',
  numero: '',
  complemento: '',
  bairro: '',
  municipio: '',
  uf: 'SP',
  cep: '',
  telefone: '',
  celular: '',
  email: '',
  dependentes: [],
}

const CAMPOS_VAZIOS_FRH028: DadosFRH028 = {
  colaborador: '',
  data_admissao: '',
  endereco: '',
  cep: '',
  bairro: '',
  municipio_uf: '',
  cracha_matricula: '',
  setor: '',
  optante: '',
  trajeto_ida: [],
  trajeto_volta: [],
}

function linhaVazia(): LinhaTrajeto {
  return { numero_linha: '', nome_linha: '', valor_tarifa: '' }
}

function tresLinhas(lista?: LinhaTrajeto[]): LinhaTrajeto[] {
  const base = [linhaVazia(), linhaVazia(), linhaVazia()]
  ;(lista || []).forEach((l, i) => {
    if (i < 3) base[i] = { ...linhaVazia(), ...l }
  })
  return base
}

const ICONES = { stethoscope: Stethoscope, bus: Bus } as const

export function FormulariosAdmissaoSection({ usuario, registros, onAtualizar }: Props) {
  const { toast } = useToast()
  const [formAberto, setFormAberto] = useState<FormularioAdmissaoDef | null>(null)
  const [visualizando, setVisualizando] = useState<FormularioAdmissaoRegistro | null>(null)

  const registroDe = (codigo: string) =>
    registros.find((r) => r.codigo_formulario === codigo) || null

  return (
    <Card className="border-rose-200 bg-white shadow-sm">
      <CardHeader className="bg-rose-50/60 border-b border-rose-100">
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <ClipboardList className="w-5 h-5 text-rose-600" />
              Formulários de Admissão
            </CardTitle>
            <CardDescription className="text-sm text-slate-600 mt-1">
              Formulários de RH para colaboradores recém-admitidos. Preencha os dados, confira e
              assine eletronicamente — cada formulário é assinado uma única vez.
            </CardDescription>
          </div>
          <Badge variant="outline" className="bg-white border-rose-300 text-rose-700 shrink-0">
            {registros.length}/{FORMULARIOS_ADMISSAO.length} assinados
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-5 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {FORMULARIOS_ADMISSAO.map((form) => {
          const registro = registroDe(form.codigo)
          const Icone = ICONES[form.icone as keyof typeof ICONES]
          return (
            <div
              key={form.codigo}
              className="border border-slate-200 rounded-xl p-4 flex flex-col gap-3 bg-slate-50/60"
            >
              <div className="flex items-start gap-3">
                <div className="bg-white border border-rose-200 rounded-lg p-2 shrink-0">
                  <Icone className="w-5 h-5 text-rose-600" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-500">{form.codigo}</span>
                    <span className="text-xs text-slate-400">{form.revisao}</span>
                    {registro ? (
                      <Badge className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Assinado
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="bg-white border-amber-300 text-amber-700 text-xs"
                      >
                        Pendente
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm mt-1">{form.titulo}</h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{form.descricao}</p>
                </div>
              </div>
              {registro && (
                <p className="text-xs text-slate-500">
                  Assinado em{' '}
                  <strong>
                    {new Date(registro.data_hora_assinatura).toLocaleString('pt-BR', {
                      timeZone: 'America/Sao_Paulo',
                    })}
                  </strong>
                </p>
              )}
              <div className="mt-auto flex gap-2">
                {registro ? (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs gap-1.5 border-slate-300"
                      onClick={() => setVisualizando(registro)}
                    >
                      <FileText className="w-3.5 h-3.5" /> Visualizar preenchido
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs gap-1.5 border-slate-300"
                      onClick={() => baixarFormularioAssinado(registro, toast)}
                    >
                      <Download className="w-3.5 h-3.5" /> Baixar
                    </Button>
                  </>
                ) : (
                  <Button
                    size="sm"
                    className="flex-1 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold gap-1.5"
                    onClick={() => setFormAberto(form)}
                  >
                    <PenLine className="w-3.5 h-3.5" /> Preencher e assinar
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </CardContent>

      {formAberto && (
        <FormularioDialog
          form={formAberto}
          usuario={usuario}
          onClose={() => setFormAberto(null)}
          onAssinado={() => {
            setFormAberto(null)
            onAtualizar()
          }}
        />
      )}

      <Dialog open={!!visualizando} onOpenChange={(aberto) => !aberto && setVisualizando(null)}>
        <DialogContent className="max-w-lg max-h-[85dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {visualizando?.codigo_formulario} — {visualizando?.titulo_formulario}
            </DialogTitle>
            <DialogDescription>
              Versão preenchida e assinada por você. Baixe o documento para ver todos os dados.
            </DialogDescription>
          </DialogHeader>
          {visualizando && <ResumoRegistro registro={visualizando} />}
        </DialogContent>
      </Dialog>
    </Card>
  )
}

// ------------------------------------------------------------------
// Diálogo de preenchimento + assinatura
// ------------------------------------------------------------------
function FormularioDialog({
  form,
  usuario,
  onClose,
  onAssinado,
}: {
  form: FormularioAdmissaoDef
  usuario: User
  onClose: () => void
  onAssinado: () => void
}) {
  const { toast } = useToast()
  const [salvando, setSalvando] = useState(false)
  const [ciencia, setCiencia] = useState(false)
  const [confirmacao, setConfirmacao] = useState(false)
  const [erros, setErros] = useState<string[]>([])

  const [dados024, setDados024] = useState<DadosFRH024>(() => ({
    ...CAMPOS_VAZIOS_FRH024,
    nome_titular: usuario.name || '',
    cpf_titular: usuario.cpf || '',
    email: usuario.email || '',
  }))
  const [dados028, setDados028] = useState<DadosFRH028>(() => ({
    ...CAMPOS_VAZIOS_FRH028,
    colaborador: usuario.name || '',
    setor: usuario.setor || '',
    trajeto_ida: tresLinhas([]),
    trajeto_volta: tresLinhas([]),
  }))

  const totalCalculado = useMemo(
    () => calcularTotalVT(dados028 as unknown as Record<string, unknown>),
    [dados028],
  )

  const set024 = (campo: keyof DadosFRH024, valor: string) =>
    setDados024((a) => ({ ...a, [campo]: valor }))
  const set028 = (campo: keyof DadosFRH028, valor: string) =>
    setDados028((a) => ({ ...a, [campo]: valor }))

  const setDependente = (
    i: number,
    campo: keyof DadosFRH024['dependentes'][number],
    valor: string,
  ) =>
    setDados024((a) => {
      const deps = [...(a.dependentes || [])]
      while (deps.length <= i) deps.push({ nome: '', parentesco: '', data_nascimento: '', cpf: '' })
      deps[i] = { ...deps[i], [campo]: valor }
      return { ...a, dependentes: deps }
    })

  const setLinha = (
    qual: 'trajeto_ida' | 'trajeto_volta',
    i: number,
    campo: keyof LinhaTrajeto,
    valor: string,
  ) =>
    setDados028((a) => {
      const lista = [...(a[qual] || [])]
      while (lista.length <= i) lista.push(linhaVazia())
      lista[i] = { ...lista[i], [campo]: valor }
      return { ...a, [qual]: lista }
    })

  function validar(): string[] {
    const erros: string[] = []
    if (form.codigo === 'FRH-024') {
      if (!dados024.nome_titular.trim()) erros.push('Informe o nome completo do titular.')
      if (!dados024.data_nascimento.trim()) erros.push('Informe a data de nascimento.')
      if (!dados024.nome_mae.trim()) erros.push('Informe o nome completo da mãe.')
      for (const [i, dep] of (dados024.dependentes || []).entries()) {
        if (dep.nome?.trim() && !dep.parentesco?.trim())
          erros.push(`Dependente ${i + 1}: informe o grau de parentesco.`)
        if (dep.nome?.trim() && !dep.data_nascimento?.trim())
          erros.push(`Dependente ${i + 1}: informe a data de nascimento.`)
      }
    } else {
      if (!dados028.colaborador.trim()) erros.push('Informe o nome do(a) colaborador(a).')
      if (!dados028.endereco.trim()) erros.push('Informe o endereço.')
      if (!dados028.optante)
        erros.push('Marque a opção pelo Vale Transporte (optante ou não optante).')
      if (
        dados028.optante === 'sim' &&
        ![...dados028.trajeto_ida, ...dados028.trajeto_volta].some(
          (l) => l.numero_linha?.trim() || l.nome_linha?.trim(),
        )
      )
        erros.push('Optante: informe ao menos uma linha de ônibus nos trajetos.')
    }
    return erros
  }

  async function assinar() {
    const dadosDoForm: DadosFRH024 | DadosFRH028 = form.codigo === 'FRH-024' ? dados024 : dados028
    const errosAtuais = validar()
    setErros(errosAtuais)
    if (errosAtuais.length > 0) {
      toast({
        title: 'Verifique o preenchimento',
        description: errosAtuais[0],
        variant: 'destructive',
      })
      setConfirmacao(false)
      return
    }
    setSalvando(true)
    try {
      const { jaAssinado } = await formularioAdmissaoService.assinar({
        codigo_formulario: form.codigo,
        titulo_formulario: form.titulo,
        dados_preenchidos: dadosDoForm as unknown as Record<string, unknown>,
        nome_colaborador: usuario.name || '',
        cpf_colaborador: usuario.cpf || '',
        email_colaborador: usuario.email || '',
        setor_colaborador: usuario.setor || '',
      })
      if (jaAssinado) {
        toast({
          title: 'Formulário já assinado',
          description: `Você já havia assinado o ${form.codigo}. Exibindo a versão registrada.`,
        })
      } else {
        toast({
          title: 'Assinatura registrada!',
          description: `${form.codigo} — ${form.titulo} assinado com data e hora.`,
        })
      }
      onAssinado()
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Erro ao salvar o formulário.'
      toast({ title: 'Não foi possível assinar', description: msg, variant: 'destructive' })
    } finally {
      setSalvando(false)
    }
  }

  return (
    <Dialog open onOpenChange={(aberto) => !aberto && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {form.codigo} — {form.titulo}
          </DialogTitle>
          <DialogDescription>
            {form.assunto} • {form.revisao}. Preencha os campos abaixo; ao final, assine
            eletronicamente com registro de data e hora.
          </DialogDescription>
        </DialogHeader>

        {erros.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-800 space-y-1">
            <strong className="block font-bold">Corrija antes de assinar:</strong>
            <ul className="list-disc pl-4">
              {erros.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
        )}

        {form.codigo === 'FRH-024' ? (
          <FormularioFRH024
            dados={dados024}
            setCampo={set024}
            setDependente={setDependente}
            desabilitado={salvando}
          />
        ) : (
          <FormularioFRH028
            dados={dados028}
            setCampo={set028}
            setLinha={setLinha}
            total={totalCalculado}
            desabilitado={salvando}
          />
        )}

        <Separator />

        <div className="flex items-start gap-2">
          <Checkbox
            id="ciencia-form"
            checked={ciencia}
            onCheckedChange={(v) => setCiencia(v === true)}
            disabled={salvando}
          />
          <Label
            htmlFor="ciencia-form"
            className="text-xs font-normal text-slate-700 leading-relaxed"
          >
            Declaro, para todos os fins de direito, que as informações prestadas são verdadeiras e
            completas e que li e compreendi o conteúdo deste formulário. Estou ciente de que a
            prestação de informação falsa constitui falta grave, nos termos do Artigo 482 da CLT.
          </Label>
        </div>

        {confirmacao ? (
          <div className="bg-amber-50 border border-amber-300 rounded-lg p-4 space-y-3">
            <p className="text-sm font-semibold text-amber-900">
              Confirmar a assinatura eletrônica do {form.codigo}?
            </p>
            <p className="text-xs text-amber-800">
              Será registrado o aceite com data e hora atuais, vinculado ao seu CPF (
              {mascararCPF(usuario.cpf || '')}). Esta operação é única por formulário.
            </p>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setConfirmacao(false)}
                disabled={salvando}
              >
                Voltar
              </Button>
              <Button
                size="sm"
                className="bg-rose-600 hover:bg-rose-500 text-white font-semibold"
                onClick={assinar}
                disabled={salvando || !ciencia}
              >
                {salvando ? 'Registrando…' : 'Confirmar assinatura'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-2 justify-end">
            <Button variant="outline" onClick={onClose} disabled={salvando}>
              Cancelar
            </Button>
            <Button
              className="bg-rose-600 hover:bg-rose-500 text-white font-semibold gap-2"
              onClick={() => setConfirmacao(true)}
              disabled={salvando || !ciencia}
            >
              <PenLine className="w-4 h-4" /> Assinar
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
