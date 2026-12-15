import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { DadosFRH024 } from '@/lib/formulariosAdmissao'

interface Props {
  dados: DadosFRH024
  setCampo: (c: keyof DadosFRH024, v: string) => void
  setDependente: (i: number, c: keyof DadosFRH024['dependentes'][number], v: string) => void
  desabilitado: boolean
}

// Campos do FRH-024 — Declaração de Inclusão da Assistência Médica (REV.01)
export function FormularioFRH024({ dados, setCampo, setDependente, desabilitado }: Props) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2">
          <Label htmlFor="f24-nome">Nome completo do titular *</Label>
          <Input
            id="f24-nome"
            value={dados.nome_titular}
            onChange={(e) => setCampo('nome_titular', e.target.value)}
            autoComplete="name"
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-cpf">CPF do titular *</Label>
          <Input
            id="f24-cpf"
            value={mascararCpfSeguro(dados.cpf_titular)}
            readOnly
            inputMode="numeric"
            autoComplete="off"
            className="bg-slate-50"
          />
        </div>
        <div>
          <Label htmlFor="f24-nasc">Data de nascimento *</Label>
          <Input
            id="f24-nasc"
            type="date"
            value={dados.data_nascimento}
            onChange={(e) => setCampo('data_nascimento', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-mae">Nome completo da mãe *</Label>
          <Input
            id="f24-mae"
            value={dados.nome_mae}
            onChange={(e) => setCampo('nome_mae', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-pai">Nome completo do pai</Label>
          <Input
            id="f24-pai"
            value={dados.nome_pai}
            onChange={(e) => setCampo('nome_pai', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-ec">Estado civil</Label>
          <Input
            id="f24-ec"
            value={dados.estado_civil}
            onChange={(e) => setCampo('estado_civil', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <Label htmlFor="f24-rg">RG</Label>
            <Input
              id="f24-rg"
              value={dados.rg}
              onChange={(e) => setCampo('rg', e.target.value)}
              disabled={desabilitado}
            />
          </div>
          <div>
            <Label htmlFor="f24-org">Órgão emissor</Label>
            <Input
              id="f24-org"
              value={dados.orgao_emissor}
              onChange={(e) => setCampo('orgao_emissor', e.target.value)}
              disabled={desabilitado}
            />
          </div>
          <div>
            <Label htmlFor="f24-uf-rg">UF</Label>
            <Input
              id="f24-uf-rg"
              value={dados.uf_rg}
              onChange={(e) => setCampo('uf_rg', e.target.value.toUpperCase().slice(0, 2))}
              disabled={desabilitado}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-6 gap-3">
        <div className="sm:col-span-4">
          <Label htmlFor="f24-end">Endereço residencial</Label>
          <Input
            id="f24-end"
            value={dados.endereco}
            onChange={(e) => setCampo('endereco', e.target.value)}
            autoComplete="street-address"
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-num">Número</Label>
          <Input
            id="f24-num"
            value={dados.numero}
            onChange={(e) => setCampo('numero', e.target.value)}
            inputMode="numeric"
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-compl">Complemento</Label>
          <Input
            id="f24-compl"
            value={dados.complemento}
            onChange={(e) => setCampo('complemento', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-bairro">Bairro</Label>
          <Input
            id="f24-bairro"
            value={dados.bairro}
            onChange={(e) => setCampo('bairro', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="f24-mun">Município</Label>
          <Input
            id="f24-mun"
            value={dados.municipio}
            onChange={(e) => setCampo('municipio', e.target.value)}
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-uf">UF</Label>
          <Input
            id="f24-uf"
            value={dados.uf}
            onChange={(e) => setCampo('uf', e.target.value.toUpperCase().slice(0, 2))}
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-cep">CEP</Label>
          <Input
            id="f24-cep"
            value={dados.cep}
            onChange={(e) => setCampo('cep', e.target.value)}
            inputMode="numeric"
            autoComplete="postal-code"
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-tel">Telefone</Label>
          <Input
            id="f24-tel"
            type="tel"
            value={dados.telefone}
            onChange={(e) => setCampo('telefone', e.target.value)}
            autoComplete="tel"
            disabled={desabilitado}
          />
        </div>
        <div>
          <Label htmlFor="f24-cel">Celular</Label>
          <Input
            id="f24-cel"
            type="tel"
            value={dados.celular}
            onChange={(e) => setCampo('celular', e.target.value)}
            autoComplete="tel"
            disabled={desabilitado}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="f24-email">E-mail</Label>
          <Input
            id="f24-email"
            type="email"
            value={dados.email}
            onChange={(e) => setCampo('email', e.target.value)}
            autoComplete="email"
            disabled={desabilitado}
          />
        </div>
      </div>

      <div>
        <Label className="text-sm font-semibold">Dependentes a incluir no plano</Label>
        <p className="text-xs text-slate-500 mt-0.5">
          Preencha apenas se houver dependentes (cônjuge, filhos, enteados e demais dependentes
          legais).
        </p>
        <div className="space-y-2 mt-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <Input
                placeholder={`Dependente ${i + 1} — nome completo`}
                aria-label={`Dependente ${i + 1} — nome completo`}
                value={dados.dependentes?.[i]?.nome || ''}
                onChange={(e) => setDependente(i, 'nome', e.target.value)}
                disabled={desabilitado}
              />
              <Input
                placeholder="Parentesco"
                aria-label={`Dependente ${i + 1} — parentesco`}
                value={dados.dependentes?.[i]?.parentesco || ''}
                onChange={(e) => setDependente(i, 'parentesco', e.target.value)}
                disabled={desabilitado}
              />
              <Input
                type="date"
                aria-label={`Dependente ${i + 1} — data de nascimento`}
                value={dados.dependentes?.[i]?.data_nascimento || ''}
                onChange={(e) => setDependente(i, 'data_nascimento', e.target.value)}
                disabled={desabilitado}
              />
              <Input
                placeholder="CPF (opcional)"
                aria-label={`Dependente ${i + 1} — CPF`}
                value={dados.dependentes?.[i]?.cpf || ''}
                onChange={(e) => setDependente(i, 'cpf', e.target.value)}
                inputMode="numeric"
                disabled={desabilitado}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

import { mascararCPF } from '@/lib/utils'
function mascararCpfSeguro(v: string): string {
  try {
    return mascararCPF(v)
  } catch {
    return v
  }
}
