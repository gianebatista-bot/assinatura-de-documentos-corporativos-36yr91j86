import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import type { DadosFRH028, LinhaTrajeto } from '@/lib/formulariosAdmissao'

interface Props {
  dados: DadosFRH028
  setCampo: (c: keyof DadosFRH028, v: string) => void
  setLinha: (
    q: 'trajeto_ida' | 'trajeto_volta',
    i: number,
    c: keyof LinhaTrajeto,
    v: string,
  ) => void
  total: string
  desabilitado: boolean
}

// Campos do FRH-028 — Solicitação de Vale Transporte (REV.01)
export function FormularioFRH028({ dados, setCampo, setLinha, total, desabilitado }: Props) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <Label htmlFor="f28-nome">Colaborador(a) *</Label>
          <Input
            id="f28-nome"
            value={dados.colaborador}
            onChange={(e) => setCampo('colaborador', e.target.value)}
            autoComplete="name"
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f28-adm">Data de Admissão</Label>
          <Input
            id="f28-adm"
            type="date"
            value={dados.data_admissao}
            onChange={(e) => setCampo('data_admissao', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div className="sm:col-span-3">
          <Label htmlFor="f28-end">Endereço</Label>
          <Input
            id="f28-end"
            value={dados.endereco}
            onChange={(e) => setCampo('endereco', e.target.value)}
            autoComplete="street-address"
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f28-cep">CEP</Label>
          <Input
            id="f28-cep"
            value={dados.cep}
            onChange={(e) => setCampo('cep', e.target.value)}
            inputMode="numeric"
            autoComplete="postal-code"
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f28-bairro">Bairro</Label>
          <Input
            id="f28-bairro"
            value={dados.bairro}
            onChange={(e) => setCampo('bairro', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f28-mun">Município / UF</Label>
          <Input
            id="f28-mun"
            value={dados.municipio_uf}
            onChange={(e) => setCampo('municipio_uf', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f28-cra">Crachá/Matrícula</Label>
          <Input
            id="f28-cra"
            value={dados.cracha_matricula}
            onChange={(e) => setCampo('cracha_matricula', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="f28-setor">Setor</Label>
          <Input
            id="f28-setor"
            value={dados.setor}
            onChange={(e) => setCampo('setor', e.target.value)}
            disabled={desabilitado}
          />
        </div>
      </div>

      <div>
        <Label className="text-sm font-semibold">Opção pelo Vale Transporte *</Label>
        <RadioGroup
          value={dados.optante}
          onValueChange={(v) => setCampo('optante', v)}
          className="flex flex-col sm:flex-row gap-3 mt-2"
          disabled={desabilitado}
        >
          <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 flex-1">
            <RadioGroupItem value="sim" id="vt-sim" />
            <Label htmlFor="vt-sim" className="font-normal text-sm cursor-pointer">
              Opto pela utilização de Vale Transporte
            </Label>
          </div>
          <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 flex-1">
            <RadioGroupItem value="nao" id="vt-nao" />
            <Label htmlFor="vt-nao" className="font-normal text-sm cursor-pointer">
              Não Opto pela utilização do Vale Transporte
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="border border-slate-200 rounded-lg p-3 text-xs text-slate-700 leading-relaxed whitespace-pre-wrap bg-slate-50">
        {`Nos Termos do artigo 7º do Ced. Nº 95.247 de 17 de Novembro de 1987, solicito receber o vale transporte e comprometo-me:

A-) A utilizar exclusivamente para meu efetivo deslocamento residência-trabalho e vice-versa;
B-) A renovar anualmente ou sempre que ocorrer alteração no meu endereço residencial ou dos serviços e meios de transportes mais adequados ao meu deslocamento residência-trabalho e vice-versa, bem como informar se deseja continuar utilizando o benefício;
C-) Autorizo a descontar até 6% (seis por cento) do meu salário-básico mensal para ocorrer o custeio do Vale-Transporte (conforme o Artigo 9º do Decreto Nº 95.247/87);
D-) Declaro estar ciente de que declaração falsa ou o uso indevido do vale-transporte constituem falta grave e caracteriza a rescisão do contrato individual de trabalho por justa causa por ato de improbidade, conforme Artigo 482 da CLT.`}
      </div>

      <TabelaTrajeto
        titulo="TRAJETO DA RESIDÊNCIA AO TRABALHO"
        linhas={dados.trajeto_ida}
        setLinha={(i, c, v) => setLinha('trajeto_ida', i, c, v)}
        desabilitado={desabilitado}
      />
      <TabelaTrajeto
        titulo="TRAJETO DO TRABALHO À RESIDÊNCIA"
        linhas={dados.trajeto_volta}
        setLinha={(i, c, v) => setLinha('trajeto_volta', i, c, v)}
        desabilitado={desabilitado}
      />

      <div className="border border-slate-300 rounded-lg px-4 py-2 font-semibold text-sm">
        Total: {total ? `R$ ${total}` : 'R$ 0,00'}
        <span className="block text-xs font-normal text-slate-500">
          Soma automática dos valores das duas tabelas.
        </span>
      </div>
    </div>
  )
}

function TabelaTrajeto({
  titulo,
  linhas,
  setLinha,
  desabilitado,
}: {
  titulo: string
  linhas: LinhaTrajeto[]
  setLinha: (i: number, c: keyof LinhaTrajeto, v: string) => void
  desabilitado: boolean
}) {
  return (
    <div>
      <div className="text-center text-sm font-bold bg-slate-100 border border-slate-200 rounded-t-lg py-2">
        {titulo}
      </div>
      <div className="border border-t-0 border-slate-200 rounded-b-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-600 border-b border-slate-200">
              <th className="p-2 text-left font-semibold w-28">Nº da Linha</th>
              <th className="p-2 text-left font-semibold">Nome da Linha do ônibus</th>
              <th className="p-2 text-left font-semibold w-36">Valor da tarifa R$</th>
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2].map((i) => (
              <tr key={i} className="border-b border-slate-100 last:border-0">
                <td className="p-1.5">
                  <Input
                    aria-label={`${titulo} — linha ${i + 1}: número da linha`}
                    value={linhas?.[i]?.numero_linha || ''}
                    onChange={(e) => setLinha(i, 'numero_linha', e.target.value)}
                    disabled={desabilitado}
                    className="h-8"
                  />
                </td>
                <td className="p-1.5">
                  <Input
                    aria-label={`${titulo} — linha ${i + 1}: nome da linha`}
                    value={linhas?.[i]?.nome_linha || ''}
                    onChange={(e) => setLinha(i, 'nome_linha', e.target.value)}
                    disabled={desabilitado}
                    className="h-8"
                  />
                </td>
                <td className="p-1.5">
                  <Input
                    aria-label={`${titulo} — linha ${i + 1}: valor da tarifa`}
                    value={linhas?.[i]?.valor_tarifa || ''}
                    onChange={(e) => setLinha(i, 'valor_tarifa', e.target.value)}
                    inputMode="decimal"
                    placeholder="0,00"
                    disabled={desabilitado}
                    className="h-8"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
