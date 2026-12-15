// Definições oficiais dos Formulários de Admissão da PRAFESTA.
// Os textos legais são reproduzidos fielmente dos documentos oficiais
// (FRH-024 rev.01 e FRH-028 rev.01). Não alterar sem autorização do RH.

export const ENDERECO_OFICIAL =
  'Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP'
export const CNPJ_PRAFESTA = '56.173.131/0001-25'
export const RAZAO_SOCIAL = 'PRAFESTA Indústria e Comércio de Embalagens Ltda.'

// ------------------------------------------------------------------
// FRH-024 — DECLARAÇÃO DE INCLUSÃO DA ASSISTÊNCIA MÉDICA (REV.01)
// ------------------------------------------------------------------
export const FRH024_TEXTO = [
  'DECLARÇÃO DE INCLUSÃO DA ASSISTÊNCIA MÉDICA',
  '',
  'Eu, ________________________________________________, portador(a) do CPF nº ______________________________, filiação: pai ________________________________________________ e mãe ________________________________________________, declaro, para todos os fins de direito, que desejo INCLUIR no plano de assistência médica da PRAFESTA Indústria e Comércio de Embalagens Ltda. (CNPJ 56.173.131/0001-25), com sede na Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP, os seguintes dados:',
  '',
  'DATA DE NASCIMENTO: _____/_____/__________',
  'ESTADO CIVIL: ________________________________________________',
  'RG Nº: ______________________________  ÓRGÃO EMISSOR: ______________  UF: ______',
  'ENDEREÇO RESIDENCIAL: ________________________________________________',
  'Nº: ________  COMPLEMENTO: ____________________  BAIRRO: ____________________',
  'MUNICÍPIO: ____________________  UF: ______  CEP: ____________________',
  'TELEFONE: ____________________  CELULAR: ____________________',
  'E-MAIL: ________________________________________________',
  '',
  'DEPENDENTES A SEREM INCLUÍDOS NO PLANO DE ASSISTÊNCIA MÉDICA:',
  '(colaborador(a), cônjuge, filhos(as), enteados(as) e demais dependentes legais, com nome completo, grau de parentesco, data de nascimento e CPF)',
  '',
  'Declaro, sob as penas da lei, que as informações prestadas acima são verdadeiras e que sou inteiramente responsável pela veracidade dos dados informados, ciente de que a omissão ou a prestação de informação falsa poderá acarretar o cancelamento da inclusão, bem como as sanções previstas na legislação e nas normas internas da empresa.',
  '',
  'Declaro, ainda, estar ciente de que a inclusão de dependentes no plano de assistência médica está sujeita à análise e à aprovação da operadora do plano e às regras do contrato coletivo vigente, e que os prazos de inclusão seguem a política de RH da PRAFESTA.',
  '',
  'Estou ciente de que o descumprimento das normas internas ou a prestação de declaração falsa constituem falta grave, podendo caracterizar a rescisão do contrato individual de trabalho por justa causa por ato de improbidade, conforme Artigo 482 da CLT.',
  '',
  'Atibaia/SP, ______ de ______________________ de ________.',
  '',
  '________________________________________',
  'Assinatura do(a) colaborador(a)',
].join('\n')

// ------------------------------------------------------------------
// FRH-028 — FORMULÁRIO DE RECURSOS HUMANOS / SOLICITAÇÃO DE VALE TRANSPORTE (REV.01)
// ------------------------------------------------------------------
export const FRH028_COMPROMISSOS = [
  'Nos Termos do artigo 7º do Ced. Nº 95.247 de 17 de Novembro de 1987, solicito receber o vale transporte e comprometo-me:',
  'A-) A utilizar exclusivamente para meu efetivo deslocamento residência-trabalho e vice-versa;',
  'B-) A renovar anualmente ou sempre que ocorrer alteração no meu endereço residencial ou dos serviços e meios de transportes mais adequados ao meu deslocamento residência-trabalho e vice-versa, bem como informar se deseja continuar utilizando o benefício;',
  'C-) Autorizo a descontar até 6% (seis por cento) do meu salário-básico mensal para ocorrer o custeio do Vale-Transporte (conforme o Artigo 9º do Decreto Nº 95.247/87);',
  'D-) Declaro estar ciente de que declaração falsa ou o uso indevido do vale-transporte constituem falta grave e caracteriza a rescisão do contrato individual de trabalho por justa causa por ato de improbidade, conforme Artigo 482 da CLT.',
].join('\n')

// ------------------------------------------------------------------
// Metadados dos dois formulários de admissão
// ------------------------------------------------------------------
export interface FormularioAdmissaoDef {
  codigo: string
  titulo: string
  assunto: string
  revisao: string
  paginas: string
  descricao: string
  icone: 'stethoscope' | 'bus'
}

export const FORMULARIOS_ADMISSAO: FormularioAdmissaoDef[] = [
  {
    codigo: 'FRH-024',
    titulo: 'Declaração de Inclusão da Assistência Médica',
    assunto: 'DECLARAÇÃO DE INCLUSÃO DA ASSISTÊNCIA MÉDICA',
    revisao: 'Rev. 01',
    paginas: 'Página: 1/1',
    descricao:
      'Declaração para inclusão de titular e dependentes no plano de assistência médica da PRAFESTA.',
    icone: 'stethoscope',
  },
  {
    codigo: 'FRH-028',
    titulo: 'Solicitação de Vale Transporte',
    assunto: 'SOLICITAÇÃO DE VALE TRANSPORTE',
    revisao: 'Rev. 01',
    paginas: 'Página: 1/1',
    descricao:
      'Formulário de opção (ou não) pelo Vale Transporte, com os compromissos legais e o trajeto residência-trabalho.',
    icone: 'bus',
  },
]

export const LABELS_FRH024: Record<string, string> = {
  nome_titular: 'Nome completo do titular',
  cpf_titular: 'CPF do titular',
  data_nascimento: 'Data de nascimento',
  estado_civil: 'Estado civil',
  rg: 'RG',
  orgao_emissor: 'Órgão emissor',
  uf_rg: 'UF do RG',
  nome_mae: 'Nome completo da mãe',
  nome_pai: 'Nome completo do pai',
  endereco: 'Endereço residencial',
  numero: 'Número',
  complemento: 'Complemento',
  bairro: 'Bairro',
  municipio: 'Município',
  uf: 'UF',
  cep: 'CEP',
  telefone: 'Telefone',
  celular: 'Celular',
  email: 'E-mail',
  dependentes: 'Dependentes a incluir',
}

export const LABELS_FRH028: Record<string, string> = {
  colaborador: 'Colaborador(a)',
  data_admissao: 'Data de admissão',
  endereco: 'Endereço',
  cep: 'CEP',
  bairro: 'Bairro',
  municipio_uf: 'Município / UF',
  cracha_matricula: 'Crachá / Matrícula',
  setor: 'Setor',
  optante: 'Opção pelo Vale Transporte',
  trajeto_ida: 'Trajeto da residência ao trabalho',
  trajeto_volta: 'Trajeto do trabalho à residência',
}

export function labelDeCampo(codigo: string, campo: string): string {
  if (codigo === 'FRH-024') return LABELS_FRH024[campo] || campo
  if (codigo === 'FRH-028') return LABELS_FRH028[campo] || campo
  return campo
}

// ------------------------------------------------------------------
// Tipos dos dados preenchidos
// ------------------------------------------------------------------
export interface DependenteFRH024 {
  nome: string
  parentesco: string
  data_nascimento: string
  cpf: string
}

export interface DadosFRH024 {
  nome_titular: string
  cpf_titular: string
  data_nascimento: string
  estado_civil: string
  rg: string
  orgao_emissor: string
  uf_rg: string
  nome_mae: string
  nome_pai: string
  endereco: string
  numero: string
  complemento: string
  bairro: string
  municipio: string
  uf: string
  cep: string
  telefone: string
  celular: string
  email: string
  dependentes: DependenteFRH024[]
}

export interface LinhaTrajeto {
  numero_linha: string
  nome_linha: string
  valor_tarifa: string
}

export interface DadosFRH028 {
  colaborador: string
  data_admissao: string
  endereco: string
  cep: string
  bairro: string
  municipio_uf: string
  cracha_matricula: string
  setor: string
  optante: 'sim' | 'nao' | ''
  trajeto_ida: LinhaTrajeto[]
  trajeto_volta: LinhaTrajeto[]
}

export interface FormularioAssinadoParams {
  nomeColaborador: string
  cpfColaborador: string
  setorColaborador: string
  data_hora_assinatura: string
  dataAssinaturaPorExtenso: string
  totalVt: string
  registroId: string
}
