// Gerador de HTML (imprimível/PDF pelo navegador) dos Formulários de
// Admissão preenchidos e assinados — mesma abordagem dos documentos
// corporativos assinados (documentGenerators.ts), sem dependências novas.
import { mascararCPF } from '@/lib/utils'
import {
  CNPJ_PRAFESTA,
  ENDERECO_OFICIAL,
  FRH028_COMPROMISSOS,
  type FormularioAssinadoParams,
  type DadosFRH024,
  type DadosFRH028,
} from '@/lib/formulariosAdmissao'

function esc(v: string | undefined | null): string {
  if (v === undefined || v === null || String(v).trim() === '') return ''
  return String(v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Soma os valores de tarifa dos dois trajetos do FRH-028 e devolve o total
 * formatado em pt-BR (ex.: "12,50"). Aceita vírgula decimal e ignora valores
 * vazios ou inválidos.
 */
export function calcularTotalVT(dados: Record<string, unknown>): string {
  const d = (dados || {}) as unknown as DadosFRH028
  const valores = [...(d.trajeto_ida || []), ...(d.trajeto_volta || [])]
    .map((l) =>
      String(l?.valor_tarifa ?? '')
        .trim()
        .replace(',', '.'),
    )
    .map((v) => v.replace(/[^\d.]/g, ''))
    .filter((v) => v !== '')
    .map(Number)
    .filter((n) => Number.isFinite(n))
  const total = valores.reduce((acc, n) => acc + n, 0)
  return total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function v(dados: Record<string, unknown>, campo: string): string {
  const val = dados[campo]
  if (val === undefined || val === null) return ''
  return String(val)
}

function formatarDataHoraBR(dataIso: string): string {
  try {
    return new Date(dataIso).toLocaleString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return dataIso
  }
}

const CSS_BASE = `
  @page { size: A4; margin: 12mm; }
  * { box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 16px; background: #f1f5f9; color: #0f172a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .folha { background: #fff; border: 1px solid #cbd5e1; padding: 24px 28px; max-width: 860px; margin: 0 auto; }
  .btn-print { display: block; margin: 0 auto 16px; background: #e11d48; color: #fff; border: none; padding: 10px 24px; font-size: 14px; font-weight: 700; border-radius: 6px; cursor: pointer; }
  @media print { .btn-print { display: none !important; } body { background: #fff; padding: 0; } .folha { border: none; padding: 0; } }
  .cabecalho { width: 100%; border-collapse: collapse; }
  .cabecalho td { border: 1px solid #0f172a; padding: 8px 10px; vertical-align: middle; }
  .logo-cel { width: 22%; text-align: center; }
  .logo { font-size: 26px; font-weight: 900; color: #e11d48; letter-spacing: -1px; }
  .logo-sub { font-size: 8px; color: #64748b; }
  .titulo-cel { width: 44%; text-align: center; font-size: 15px; font-weight: 800; text-transform: uppercase; }
  .cod-cel { width: 34%; font-size: 12px; }
  .assunto { border: 1px solid #0f172a; border-top: none; padding: 6px 10px; font-size: 12px; font-weight: 800; }
  .corpo { margin-top: 18px; font-size: 12.5px; line-height: 1.55; }
  .campo { border: 1px solid #334155; padding: 6px 8px; font-size: 12.5px; margin-bottom: 8px; }
  .campo b { font-weight: 700; }
  .grade { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
  .grade td { border: 1px solid #334155; padding: 6px 8px; font-size: 12.5px; }
  .rotulo { font-weight: 700; white-space: nowrap; }
  .caixa-texto { border-bottom: 1px solid #94a3b8; display: inline-block; min-width: 60px; padding: 0 4px; font-weight: 600; }
  .bloco-legal { border: 1px solid #334155; padding: 10px 12px; margin: 12px 0; font-size: 12px; line-height: 1.5; white-space: pre-wrap; }
  .tabela-trajeto { width: 100%; border-collapse: collapse; margin: 6px 0 14px; }
  .tabela-trajeto th { background: #e2e8f0; border: 1px solid #334155; padding: 6px 8px; font-size: 12px; }
  .tabela-trajeto td { border: 1px solid #334155; padding: 6px 8px; font-size: 12.5px; height: 26px; }
  .total-linha { border: 1px solid #0f172a; padding: 6px 10px; font-size: 13px; font-weight: 700; }
  .texto-declaracao { white-space: pre-wrap; text-align: justify; }
  .assinatura-box { margin-top: 40px; page-break-inside: avoid; }
  .linha-assinatura { border-top: 1px solid #0f172a; width: 60%; margin: 0 auto; padding-top: 6px; text-align: center; font-size: 12px; }
  .protocolo { margin-top: 24px; border: 1px solid #86efac; background: #f0fdf4; padding: 10px 12px; font-size: 11px; page-break-inside: avoid; }
  .rodape { margin-top: 20px; border-top: 1px solid #cbd5e1; padding-top: 8px; font-size: 10px; color: #64748b; text-align: center; }
`

function cabecalhoOficial(assunto: string, codigo: string, revisao: string): string {
  return `
  <table class="cabecalho">
    <tr>
      <td class="logo-cel" rowspan="1">
        <div class="logo">Prafesta<span style="font-size:10px;vertical-align:super;">®</span></div>
        <div class="logo-sub">Ind. e Com. de Embalagens Ltda.</div>
      </td>
      <td class="titulo-cel">FORMULÁRIO DE RECURSOS HUMANOS</td>
      <td class="cod-cel">
        ${esc(codigo)}<br>
        Revisão: ${esc(revisao)}<br>
        Página: 1/1
      </td>
    </tr>
  </table>
  <div class="assunto">ASSUNTO: ${esc(assunto)}</div>`
}

function rodapeOficial(): string {
  return `<div class="rodape">
    PRAFESTA Indústria e Comércio de Embalagens Ltda. • CNPJ ${CNPJ_PRAFESTA}<br>
    ${ENDERECO_OFICIAL}
  </div>`
}

function blocoProtocolo(p: FormularioAssinadoParams): string {
  return `<div class="protocolo">
    <b>FORMULÁRIO PREENCHIDO E ASSINADO ELETRONICAMENTE</b> — Registro de data e hora no app corporativo de assinatura de documentos da PRAFESTA.<br>
    Assinado em: <b>${esc(formatarDataHoraBR(p.data_hora_assinatura))}</b> • Protocolo: <span style="font-family:monospace;">${esc(p.registroId)}</span><br>
    Validade jurídica nos termos da MP 2.200-2/2001, Código Civil arts. 107/219 e Marco Civil da Internet (Lei 12.965/2014).
  </div>`
}

function blocoAssinatura(p: FormularioAssinadoParams): string {
  return `<div class="assinatura-box">
    <div class="linha-assinatura">
      <b>${esc(p.nomeColaborador)}</b><br>
      ${esc(p.setorColaborador)} • CPF: ${mascararCPF(p.cpfColaborador)}<br>
      Assinado eletronicamente em ${esc(formatarDataHoraBR(p.data_hora_assinatura))}
    </div>
  </div>`
}

// ---------------------------------------------------------------- FRH-024
function htmlFRH024(d: DadosFRH024, p: FormularioAssinadoParams): string {
  const dependentes = (d.dependentes || []).filter((dep) => (dep.nome || '').trim() !== '')
  const linhasDep =
    dependentes.length > 0
      ? dependentes
          .map(
            (dep) => `<tr>
              <td>${esc(dep.nome)}</td>
              <td>${esc(dep.parentesco)}</td>
              <td>${esc(dep.data_nascimento)}</td>
              <td>${dep.cpf ? mascararCPF(dep.cpf) : ''}</td>
            </tr>`,
          )
          .join('')
      : `<tr><td colspan="4" style="text-align:center;color:#64748b;">Não há dependentes a incluir.</td></tr>`

  return `
  ${cabecalhoOficial('DECLARAÇÃO DE INCLUSÃO DA ASSISTÊNCIA MÉDICA', 'FRH-024', '01')}
  <div class="corpo">
    <table class="grade">
      <tr><td class="rotulo" style="width:60%;">Colaborador(a) / Titular:</td><td class="rotulo">CPF do titular:</td></tr>
      <tr><td><b>${esc(d.nome_titular)}</b></td><td>${mascararCPF(d.cpf_titular)}</td></tr>
    </table>
    <table class="grade">
      <tr>
        <td style="width:33%;"><span class="rotulo">Data de nascimento:</span> ${esc(d.data_nascimento)}</td>
        <td style="width:33%;"><span class="rotulo">Estado civil:</span> ${esc(d.estado_civil)}</td>
        <td><span class="rotulo">E-mail:</span> ${esc(d.email)}</td>
      </tr>
      <tr>
        <td><span class="rotulo">RG:</span> ${esc(d.rg)}</td>
        <td><span class="rotulo">Órgão emissor:</span> ${esc(d.orgao_emissor)}</td>
        <td><span class="rotulo">UF:</span> ${esc(d.uf_rg)}</td>
      </tr>
      <tr>
        <td><span class="rotulo">Filiação — Mãe:</span> ${esc(d.nome_mae)}</td>
        <td colspan="2"><span class="rotulo">Filiação — Pai:</span> ${esc(d.nome_pai)}</td>
      </tr>
    </table>
    <table class="grade">
      <tr>
        <td><span class="rotulo">Endereço residencial:</span> ${esc(d.endereco)}, nº ${esc(d.numero)}${d.complemento ? ` — compl.: ${esc(d.complemento)}` : ''}</td>
        <td style="width:22%;"><span class="rotulo">Bairro:</span> ${esc(d.bairro)}</td>
      </tr>
      <tr>
        <td><span class="rotulo">Município:</span> ${esc(d.municipio)} — UF: ${esc(d.uf)}</td>
        <td><span class="rotulo">CEP:</span> ${esc(d.cep)}</td>
      </tr>
      <tr>
        <td><span class="rotulo">Telefone:</span> ${esc(d.telefone)}</td>
        <td><span class="rotulo">Celular:</span> ${esc(d.celular)}</td>
      </tr>
    </table>

    <div style="font-weight:800; font-size:13px; margin:14px 0 4px;">DEPENDENTES A SEREM INCLUÍDOS NO PLANO DE ASSISTÊNCIA MÉDICA</div>
    <table class="tabela-trajeto">
      <tr><th style="width:40%;">Nome completo</th><th style="width:18%;">Parentesco</th><th style="width:22%;">Data de nascimento</th><th>CPF</th></tr>
      ${linhasDep}
    </table>

    <div class="texto-declaracao">
      <p>Declaro, sob as penas da lei, que as informações prestadas acima são verdadeiras e que sou inteiramente responsável pela veracidade dos dados informados, ciente de que a omissão ou a prestação de informação falsa poderá acarretar o cancelamento da inclusão, bem como as sanções previstas na legislação e nas normas internas da empresa.</p>
      <p>Declaro, ainda, estar ciente de que a inclusão de dependentes no plano de assistência médica está sujeita à análise e à aprovação da operadora do plano e às regras do contrato coletivo vigente, e que os prazos de inclusão seguem a política de RH da PRAFESTA.</p>
      <p>Estou ciente de que o descumprimento das normas internas ou a prestação de declaração falsa constituem falta grave, podendo caracterizar a rescisão do contrato individual de trabalho por justa causa por ato de improbidade, conforme Artigo 482 da CLT.</p>
      <p>Declaro ainda, ter ciência de que, caso não haja interesse em incluir dependentes, esta declaração registra a opção pelo plano somente em favor do(a) titular acima identificado(a).</p>
      <p>Atibaia/SP, ${esc(p.dataAssinaturaPorExtenso)}.</p>
    </div>

    ${blocoAssinatura(p)}
    ${blocoProtocolo(p)}
  </div>
  ${rodapeOficial()}`
}

// ---------------------------------------------------------------- FRH-028
function linhasTrajeto(lista: DadosFRH028['trajeto_ida']): string {
  return lista
    .map(
      (t) => `<tr>
        <td>${esc(t.numero_linha)}</td>
        <td>${esc(t.nome_linha)}</td>
        <td>${t.valor_tarifa !== '' && t.valor_tarifa !== undefined ? `R$ ${esc(t.valor_tarifa)}` : ''}</td>
      </tr>`,
    )
    .join('')
}

function htmlFRH028(d: DadosFRH028, p: FormularioAssinadoParams): string {
  return `
  ${cabecalhoOficial('SOLICITAÇÃO DE VALE TRANSPORTE', 'FRH-028', '01')}
  <div class="corpo">
    <table class="grade">
      <tr><td style="width:60%;"><span class="rotulo">Colaborador(a):</span> <b>${esc(d.colaborador)}</b></td><td><span class="rotulo">Data de Admissão:</span> ${esc(d.data_admissao)}</td></tr>
      <tr><td colspan="2"><span class="rotulo">Endereço:</span> ${esc(d.endereco)}</td></tr>
      <tr><td style="width:34%;"><span class="rotulo">CEP:</span> ${esc(d.cep)}</td><td style="width:33%;"><span class="rotulo">Bairro:</span> ${esc(d.bairro)}</td><td><span class="rotulo">Município / UF:</span> ${esc(d.municipio_uf)}</td></tr>
      <tr><td><span class="rotulo">Crachá/Matrícula:</span> ${esc(d.cracha_matricula)}</td><td colspan="2"><span class="rotulo">Setor:</span> ${esc(d.setor)}</td></tr>
    </table>

    <div class="campo">
      <b>${d.optante === 'sim' ? '( X )' : '(   )'} Opto pela utilização de Vale Transporte</b>
      &nbsp;&nbsp;&nbsp;&nbsp;
      <b>${d.optante === 'nao' ? '( X )' : '(   )'} Não Opto pela utilização do Vale Transporte</b>
    </div>

    <div class="bloco-legal">${esc(FRH028_COMPROMISSOS)}</div>

    <div style="text-align:center; font-weight:800; font-size:12.5px; background:#e2e8f0; border:1px solid #334155; padding:5px;">TRAJETO DA RESIDÊNCIA AO TRABALHO</div>
    <table class="tabela-trajeto">
      <tr><th style="width:22%;">Nº da Linha do ônibus</th><th style="width:56%;">Nome da Linha do ônibus</th><th>Valor da tarifa R$</th></tr>
      ${linhasTrajeto(d.trajeto_ida)}
    </table>

    <div style="text-align:center; font-weight:800; font-size:12.5px; background:#e2e8f0; border:1px solid #334155; padding:5px;">TRAJETO DO TRABALHO À RESIDÊNCIA</div>
    <table class="tabela-trajeto">
      <tr><th style="width:22%;">Nº da Linha do ônibus</th><th style="width:56%;">Nome da Linha do ônibus</th><th>Valor da tarifa R$</th></tr>
      ${linhasTrajeto(d.trajeto_volta)}
    </table>

    <div class="total-linha">Total: ${p.totalVt ? `R$ ${esc(p.totalVt)}` : 'R$ 0,00'}</div>

    ${blocoAssinatura(p)}
    ${blocoProtocolo(p)}
  </div>
  ${rodapeOficial()}`
}

export function gerarHTMLFormularioAdmissao(
  codigo: string,
  dados: Record<string, unknown>,
  p: FormularioAssinadoParams,
): string {
  const corpo =
    codigo === 'FRH-024'
      ? htmlFRH024(dados as unknown as DadosFRH024, p)
      : htmlFRH028(dados as unknown as DadosFRH028, p)
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${codigo} - PRAFESTA</title>
  <style>${CSS_BASE}</style>
</head>
<body>
  <button class="btn-print" onclick="window.print()">Imprimir / Salvar em PDF</button>
  <div class="folha">${corpo}</div>
</body>
</html>`
}
