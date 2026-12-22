// Aba "Formulários de Admissão" do painel da coordenadora: lista dos
// formulários preenchidos e assinados, com download do documento gerado.
import { useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useToast } from '@/hooks/use-toast'
import { mascararCPF } from '@/lib/utils'
import { baixarFormularioAssinado, ResumoRegistro } from '@/components/forms/FormularioResumo'
import { baixarZip, sanitizarNomeArquivo } from '@/lib/zipDownload'
import { gerarHTMLFormularioAdmissao, calcularTotalVT } from '@/lib/formulariosAdmissaoDoc'
import type { FormularioAdmissaoRegistro, User } from '@/types'
import { ClipboardList, Download, Search, FileText, User as UserIcon, Loader2 } from 'lucide-react'

interface Props {
  registros: FormularioAdmissaoRegistro[]
  usuarios: User[]
}

export function FormulariosAdmissaoCoordenadora({ registros, usuarios }: Props) {
  const { toast } = useToast()
  const [busca, setBusca] = useState('')
  const [baixandoTodos, setBaixandoTodos] = useState(false)

  const nomeDe = (id: string) => usuarios.find((u) => u.id === id)?.name

  // Download em lote: um ZIP com o documento assinado de todos os registros.
  const handleBaixarTodos = async () => {
    if (registros.length === 0) return
    setBaixandoTodos(true)
    try {
      const arquivos = registros.map((r) => ({
        nome: `${sanitizarNomeArquivo(r.codigo_formulario)}_${sanitizarNomeArquivo(r.nome_colaborador || 'colaborador')}_${sanitizarNomeArquivo(r.id)}.html`,
        html: gerarHTMLFormularioAdmissao(r.codigo_formulario, r.dados_preenchidos || {}, {
          nomeColaborador: r.nome_colaborador || '',
          cpfColaborador: r.cpf_colaborador || '',
          setorColaborador: r.setor_colaborador || '',
          data_hora_assinatura: r.data_hora_assinatura,
          dataAssinaturaPorExtenso: new Date(r.data_hora_assinatura).toLocaleDateString('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            day: '2-digit',
            month: 'long',
            year: 'numeric',
          }),
          totalVt: calcularTotalVT(r.dados_preenchidos || {}),
          registroId: r.id,
        }),
      }))
      const hoje = new Date().toISOString().slice(0, 10)
      await baixarZip(arquivos, `prafesta-formularios-admissao-${hoje}.zip`, toast)
    } finally {
      setBaixandoTodos(false)
    }
  }

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase()
    const lista = [...registros].sort(
      (a, b) =>
        new Date(b.data_hora_assinatura).getTime() - new Date(a.data_hora_assinatura).getTime(),
    )
    if (!q) return lista
    return lista.filter(
      (r) =>
        r.nome_colaborador?.toLowerCase().includes(q) ||
        r.codigo_formulario.toLowerCase().includes(q),
    )
  }, [registros, busca])

  return (
    <Card className="border-slate-200 shadow-sm bg-white">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <ClipboardList className="w-5 h-5 text-rose-600" /> Formulários de Admissão recebidos
            </CardTitle>
            <CardDescription className="text-sm text-slate-600 mt-1">
              Formulários de RH preenchidos e assinados pelos colaboradores, com data e hora da
              assinatura.
            </CardDescription>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Buscar por colaborador ou código..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="pl-9 bg-white border-slate-300 text-xs"
                aria-label="Buscar formulários de admissão"
              />
            </div>
            <Button
              size="sm"
              variant="outline"
              className="h-9 text-xs gap-1.5 border-emerald-300 text-emerald-800 hover:bg-emerald-50 font-semibold whitespace-nowrap"
              disabled={registros.length === 0 || baixandoTodos}
              title={
                registros.length === 0
                  ? 'Nenhum formulário assinado para baixar'
                  : `Baixar todos os ${registros.length} formulários assinados em um único ZIP`
              }
              onClick={handleBaixarTodos}
            >
              {baixandoTodos ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              {baixandoTodos ? 'Gerando ZIP...' : 'Baixar todos'}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="text-xs font-bold text-slate-700">Colaborador</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Formulário</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Assinado em</TableHead>
              <TableHead className="text-xs font-bold text-slate-700 text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtrados.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-10 text-xs text-slate-500">
                  <ClipboardList className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  {busca
                    ? 'Nenhum formulário encontrado para a busca.'
                    : 'Nenhum formulário de admissão assinado ainda.'}
                </TableCell>
              </TableRow>
            ) : (
              filtrados.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="py-3">
                    <div className="flex items-center gap-2">
                      <UserIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {nomeDe(r.colaborador) || r.nome_colaborador || r.colaborador}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono">
                          CPF: {r.cpf_colaborador ? mascararCPF(r.cpf_colaborador) : '—'}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs font-semibold text-slate-900">
                      {r.codigo_formulario}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate max-w-[220px]">
                      {r.titulo_formulario}
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-slate-600 whitespace-nowrap">
                    {new Date(r.data_hora_assinatura).toLocaleString('pt-BR', {
                      timeZone: 'America/Sao_Paulo',
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <DetalhesRegistro registro={r} />
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 text-[11px] gap-1 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        onClick={() => baixarFormularioAssinado(r, toast)}
                      >
                        <Download className="w-3 h-3" /> Baixar
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function DetalhesRegistro({ registro }: { registro: FormularioAdmissaoRegistro }) {
  const [aberto, setAberto] = useState(false)
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        className="h-8 text-[11px] gap-1 border-slate-300"
        onClick={() => setAberto(true)}
      >
        <FileText className="w-3 h-3" /> Detalhes
      </Button>
      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogContent className="max-w-lg max-h-[85dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {registro.codigo_formulario} — {registro.nome_colaborador}
            </DialogTitle>
            <DialogDescription>
              Resumo do formulário preenchido e assinado em{' '}
              {new Date(registro.data_hora_assinatura).toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
              })}
              . Baixe o documento para ver a íntegra.
            </DialogDescription>
          </DialogHeader>
          <ResumoRegistro registro={registro} />
          <Badge variant="outline" className="bg-emerald-50 text-emerald-800 border-emerald-300">
            Assinado eletronicamente
          </Badge>
        </DialogContent>
      </Dialog>
    </>
  )
}
