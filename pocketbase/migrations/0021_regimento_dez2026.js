migrate(
  (app) => {
    // ========================================================================
    // 0021 — Regimento Interno 2026: NOVA VERSÃO DEZEMBRO/2026
    // Fonte: "Regimento Interno Prafesta — dez2026" (PDF de 24 páginas).
    // Substitui o conteúdo (secoes), o termo final (declaracao_verbatim) e as
    // perguntas do treinamento (perguntas_quiz) do documento RI-2026-v1.
    // Preserva: id, código, título, ordem, assinaturas e treinamentos já
    // registrados (coleções assinaturas/treinamentos não são tocadas).
    // Idempotente: localiza o registro pelo código; se ausente, apenas registra
    // log e encerra (o down é no-op, como no padrão da 0006).
    // ========================================================================
    let rec
    try {
      rec = app.findFirstRecordByData('documentos', 'codigo', 'RI-2026-v1')
    } catch (_) {
      try {
        rec = app.findRecordById('documentos', 'bdr22hmpkyr9rdg')
      } catch (err) {
        console.log('Regimento Interno 2026 não encontrado para atualização:', err)
        return
      }
    }

    const secoesRegimentoDez2026 = [
      {
        numero: '1',
        titulo: 'Introdução — O que é este documento e por que ele existe',
        conteudo:
          'O que é este documento?\n' +
          'Este é o nosso Regimento Interno, um guia essencial que explica as regras, nossos métodos de trabalho e o que esperamos de você, nosso colaborador.\n\n' +
          'Por que ele existe?\n' +
          '• Para garantir que todos conheçam seus direitos e deveres de forma clara.\n' +
          '• Para manter um ambiente de trabalho justo, seguro, organizado e produtivo.\n' +
          '• Para assegurar o cumprimento das leis trabalhistas (CLT, NRs), convenções coletivas e normas internas da Empresa.\n' +
          '• Para auxiliar na compreensão do funcionamento da Prafesta, complementando o Manual de Integração.\n\n' +
          'Em resumo: este documento é o guia oficial para trabalharmos juntos de forma correta na Prafesta, seguindo todas as regras aplicáveis.',
      },
      {
        numero: '2',
        titulo: 'Nossa Empresa: Missão, Visão e Valores',
        conteudo:
          'PRAFESTA INDÚSTRIA E COMÉRCIO DE EMBALAGENS LTDA. — CNPJ 56.173.131/0001-25 — Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP.\n\n' +
          'Fundada em 22 de julho de 1986, a Prafesta tem como MISSÃO facilitar o dia a dia das pessoas com embalagens de alta qualidade.\n\n' +
          'Nossa VISÃO é ser referência de mercado, reconhecida pela excelência de seus produtos e serviços, com desenvolvimento sustentável.\n\n' +
          'Nossos VALORES fundamentais incluem: foco no cliente, comprometimento, senso de urgência, trabalho em equipe, valorização das pessoas e integridade.',
      },
      {
        numero: '3',
        titulo: 'Objetivos Gerais do Regimento Interno',
        conteudo:
          '• Estabelecer um ambiente de trabalho organizado, justo, seguro e respeitoso.\n' +
          '• Definir claramente os direitos, deveres e responsabilidades de todos os colaboradores e da Empresa.\n' +
          '• Promover a segurança, saúde e higiene no ambiente de trabalho.\n' +
          '• Assegurar o cumprimento da legislação trabalhista, prevenindo riscos e passivos.\n' +
          '• Incentivar a melhoria contínua, a comunicação aberta e a participação ativa de todos.\n' +
          '• Apoiar a integração e o desenvolvimento profissional de nossos colaboradores.',
      },
      {
        numero: '4',
        titulo: 'Princípios Fundamentais',
        conteudo:
          '• Excelência e Inovação: Buscamos continuamente a qualidade em nossos processos e produtos, e incentivamos a inovação.\n\n' +
          '• Segurança e Privacidade de Dados (LGPD): Protegemos rigorosamente as informações pessoais e confidenciais, em conformidade com a Lei Geral de Proteção de Dados.\n\n' +
          '• Respeito à Dignidade Humana: Tratamos todos com justiça, equidade e cortesia.\n\n' +
          '• Igualdade e Não Discriminação: Promovemos a inclusão e combatemos qualquer forma de preconceito, assédio ou discriminação.\n\n' +
          '• Valorização Profissional: Incentivamos o desenvolvimento de competências e reconhecemos o mérito e a dedicação.\n\n' +
          '• Transparência e Ética: Agimos com comunicação aberta, honestidade, integridade e conduta moralmente ilibada em todas as nossas relações.',
      },
      {
        numero: '5',
        titulo: 'Administração de Pessoal e Jornada de Trabalho',
        conteudo:
          '• O horário de trabalho contratual deve ser cumprido com rigor.\n\n' +
          '• A marcação de ponto é obrigatória, pessoal e realizada no sistema eletrônico (REP — Registrador Eletrônico de Ponto) no início e término de todas as jornadas de trabalho e intervalos.\n\n' +
          '• É estritamente proibido que terceiros realizem a marcação de ponto em nome do colaborador, bem como a permanência nas dependências da empresa fora do horário de trabalho e intervalos autorizados.\n\n' +
          '• Sistema de Reconhecimento Facial na Portaria: A Empresa implementou um sistema de reconhecimento facial na portaria de entrada da fábrica para garantir a segurança e o controle de acesso.\n\n' +
          '• Importante: Este sistema de reconhecimento facial na portaria NÃO substitui a obrigatoriedade da marcação de ponto no sistema eletrônico no local de trabalho.\n\n' +
          '• Cada colaborador é pessoalmente responsável por garantir o reconhecimento facial na portaria E a correta marcação de ponto no REP, ao iniciar e ao término de sua jornada e intervalos. O não cumprimento de qualquer uma destas etapas sujeitará o colaborador às sanções disciplinares previstas neste Regimento e no procedimento de medidas disciplinares.',
      },
      {
        numero: '6',
        titulo: 'Alocação e Transferência de Colaboradores; Atrasos e Saídas Antecipadas',
        conteudo:
          'ALOCAÇÃO E TRANSFERÊNCIA DE COLABORADORES\n' +
          '• Colaboradores em cargos de natureza comum, como Auxiliar de Produção, podem ser realocados entre setores conforme a necessidade operacional, não pertencendo exclusivamente a uma única área.\n' +
          '• A realocação ocorrerá somente para atividades compatíveis com o cargo, com EPIs compatíveis e observância das regras de Segurança do Trabalho (incluindo orientação/treinamento quando necessário).\n' +
          '• Conforme previsto no contrato de trabalho, a empresa poderá realizar alteração de horário/turno conforme a necessidade operacional, com comunicação prévia ao colaborador.\n' +
          '• A recusa injustificada em cumprir realocação e/ou alteração de horário regularmente determinada e compatível com o contrato será tratada como descumprimento de norma interna, sujeita às medidas disciplinares cabíveis.\n\n' +
          'ATRASOS E SAÍDAS ANTECIPADAS\n' +
          '• Atrasos serão descontados do salário, conforme a legislação.\n' +
          '• Atrasos recorrentes, faltas e saídas antecipadas injustificadas serão considerados faltas disciplinares e estarão sujeitos às sanções previstas neste Regimento e no procedimento de medidas disciplinares.',
      },
      {
        numero: '7',
        titulo: 'Faltas e Atestados Médicos',
        conteudo:
          '• As faltas ao serviço deverão ser justificadas e comunicadas à empresa no prazo máximo de 48 (quarenta e oito) horas, a contar do primeiro dia de ausência. A comunicação inicial pode ser realizada por meios digitais, com apresentação do atestado original no retorno ao trabalho.\n\n' +
          '• O atestado médico é o documento hábil para justificar a ausência do empregado ao trabalho por motivo de doença ou acidente.\n\n' +
          '• A empresa não recusa atestado em razão da origem do atendimento.\n\n' +
          '• Todo atestado recebido é protocolado e submetido à apreciação da Medicina do Trabalho, que decide sobre o afastamento e o abono, com fundamentação registrada e direito de recurso ao RH e ao Sindicato.\n\n' +
          '• Todos os atestados passam pela Medicina do Trabalho (triagem, registro e validação).\n\n' +
          '• Ao ultrapassar 3 atestados no ano, o colaborador entra em avaliação e acompanhamento para cuidado de saúde — medida de vigilância à saúde, que não constitui sanção.\n\n' +
          'O empregado deverá entregar o atestado médico:\n' +
          'a) Ao Encarregado imediato, para ciência e organização do setor.\n' +
          'b) Ao canal oficial da Medicina do Trabalho/Ambulatório — pode ser cópia digital para triagem e registro, com apresentação do original no retorno ao trabalho.\n\n' +
          '• O descumprimento do prazo de entrega não retira, por si só, a validade do atestado: o caso será submetido à apuração da justificativa apresentada pelo colaborador e à apreciação da Medicina do Trabalho.',
      },
      {
        numero: '8',
        titulo: 'Regras de Abono — 3º Turno (22h30–06h00) e Documentos que Não Valem como Atestado',
        conteudo:
          'REGRAS DE ABONO — 3º TURNO (22h30–06h00)\n' +
          'Para ser aceito, o atestado médico deve atender aos seguintes critérios:\n' +
          'a) Ser emitido em nome do colaborador.\n' +
          'b) Conter carimbo legível e assinatura do profissional de saúde.\n' +
          'c) Indicar o número do CRM (Conselho Regional de Medicina) ou CRO (Conselho Regional de Odontologia) do profissional.\n' +
          'd) Apresentar a data do atendimento.\n' +
          'e) Estar sem rasuras.\n' +
          'f) Indicar claramente o período de afastamento ou as horas de dispensa, quando aplicável.\n' +
          'g) Ter o original apresentado no retorno ao trabalho, caso a entrega inicial tenha sido digital.\n\n' +
          '• O atestado médico deve abonar sempre o turno completo, sem fracionamento.\n\n' +
          '• Se o horário do atendimento ou a data de início do afastamento indicada no atestado for pela manhã (ex.: a partir das 06h01), abonará o turno da noite imediatamente anterior (22h30–06h00).\n\n' +
          '• Se o horário do atendimento ou a data de início do afastamento indicada no atestado for à noite (ex.: a partir das 18h00), abonará o turno que se iniciará às 22h30 e terminará às 06h00.\n\n' +
          '• Não haverá abono parcial de horas ou "picotamento" de turno dentro do intervalo de 00h00 a 23h59; a regra é sempre por turno completo conforme os gatilhos acima.\n\n' +
          'PARA FINS DE ABONO DE FALTAS OU HORAS, NÃO SÃO ACEITOS COMO ATESTADO:\n' +
          '• Declarações de comparecimento e comprovantes de atendimento que indiquem apenas presença em unidade de saúde, sem declarar expressamente incapacidade laboral ou necessidade de afastamento.\n\n' +
          '• Consultas e exames de rotina realizados no horário de trabalho, pois deverão ser agendados fora do turno. Somente em caso de comprovada impossibilidade de agendamento fora da jornada será admitida a realização durante o expediente e, ainda assim, poderão ser abonadas apenas as horas estritamente necessárias (incluindo deslocamento razoável), desde que o documento traga horário do atendimento/procedimento e tempo necessário indicado pelo profissional, com validação da Medicina do Trabalho.\n\n' +
          '• Documentos emitidos por profissionais de saúde que não sejam médico (CRM) ou cirurgião-dentista (CRO) quando apresentados como "atestado" para afastamento. Nesses casos, serão tratados como comprovantes de atendimento, podendo justificar somente as horas do atendimento, salvo se houver validação expressa da Medicina do Trabalho indicando necessidade de afastamento.',
      },
      {
        numero: '9',
        titulo:
          'Atestado on-line (Teleconsulta), Urgência e Emergência e Vedação à Exigência de CID',
        conteudo:
          'ATESTADO ON-LINE (TELECONSULTA)\n' +
          '• A Prafesta cumpre a Cláusula 65ª da Convenção Coletiva de Trabalho e aceita atestados presenciais do SUS e de profissionais habilitados (CRM/CRO), desde que atendidos os requisitos formais e a validação pela Medicina do Trabalho.\n\n' +
          '• O atendimento presencial é o padrão recomendado, considerando a saúde e a segurança no ambiente industrial e a necessidade de avaliação clínica e exame físico quando indicado. A origem do atendimento, porém, não é motivo de recusa.\n\n' +
          'Origem do atendimento:\n' +
          '• Presencial (UPA, hospital, SUS, consultório, odontológico): documento emitido em nome do colaborador, com CRM ou CRO, após avaliação clínica presencial.\n' +
          '• Teleconsulta do SUS ou do convênio médico custeado pela empresa: reconhecida nas mesmas hipóteses e condições do atendimento presencial, observadas a Lei nº 14.510/2022 e as Resoluções CFM nº 2.314/2022 e nº 2.381/2024.\n' +
          '• Plataforma privada de telemedicina contratada pelo próprio colaborador: documento recebido, registrado e submetido à apreciação da Medicina do Trabalho, que avaliará o afastamento e poderá convocar o colaborador para exame presencial. Aplica-se o mesmo critério do atestado emitido por consultório particular presencial.\n' +
          '• O atendimento presencial do médico do trabalho ocorre às terças-feiras; entre o recebimento do atestado e a consulta de validação não há desconto no ponto, sendo essa ausência de desconto provisória e não significando reconhecimento do afastamento.\n' +
          '• Atestado do Sindicato ou de órgão público de saúde: em situação de emergência, é reconhecido nos termos do § 2º da Cláusula 65ª da CCT.\n\n' +
          'URGÊNCIA E EMERGÊNCIA\n' +
          '• Define-se por urgência a ocorrência imprevista de agravo à saúde, com ou sem risco potencial de vida, cujo portador necessita de assistência médica imediata. Define-se por emergência a constatação médica de condições de agravo à saúde que impliquem risco iminente de vida ou sofrimento intenso, exigindo tratamento médico imediato (Resolução CFM nº 1.451/1995).\n\n' +
          '• Nessas situações, o colaborador deve buscar atendimento presencial, pois o quadro exige exame físico, aferição e, quando indicado, medicação imediata. O atestado do pronto atendimento é o documento válido e será abonado.\n\n' +
          'VEDAÇÃO À EXIGÊNCIA DE CID\n' +
          '• É vedada a exigência de indicação do diagnóstico ou do código CID, salvo autorização expressa do colaborador ou nas demais hipóteses permitidas pela legislação (§ 6º da Cláusula 65ª da CCT).',
      },
      {
        numero: '10',
        titulo: 'Intervalo para Café na Produção, Uso do Estacionamento e Férias',
        conteudo:
          'INTERVALO PARA CAFÉ NOS SETORES DE PRODUÇÃO\n' +
          '• Aos colaboradores alocados nos setores de produção, é concedido um intervalo de 10 (dez) minutos para café. Este intervalo deve ser usufruído em horários definidos e comunicados pelos gestores de cada área, de forma a não comprometer a continuidade das atividades operacionais. O objetivo é proporcionar um breve descanso e revigoramento.\n\n' +
          'USO DO ESTACIONAMENTO\n' +
          '• A Prafesta não se responsabiliza por furtos, roubos, danos ou quaisquer outros incidentes relacionados a veículos ou objetos deixados no estacionamento.\n' +
          '• O estacionamento deve ser utilizado exclusivamente durante o horário de trabalho e respeitando as vagas designadas e as normas de circulação interna.\n\n' +
          'FÉRIAS\n' +
          '• Direito e Aquisição: Após cada período de 12 meses de trabalho (período aquisitivo), o colaborador adquire direito a 30 dias de férias remuneradas. Para períodos inferiores a 1 ano, as férias são proporcionais. Este direito é regulado pela CLT e pela CCT.\n' +
          '• Concessão e Agendamento: As férias devem ser concedidas até 12 meses após o término do período aquisitivo (período concessivo). O agendamento é realizado mediante comunicação escrita ao colaborador com antecedência mínima de 30 dias, buscando conciliar as necessidades da empresa e as preferências do empregado. É possível o fracionamento das férias em até 3 períodos, observando-se as regras legais e convencionais.\n' +
          '• Pagamento: O pagamento das férias, incluindo o adicional de 1/3, deve ser efetuado em até 2 dias antes do início do gozo.\n' +
          '• Abono de Férias (Venda de Férias): O colaborador pode solicitar a venda de até 1/3 de suas férias, formalizando o pedido até 15 dias antes do término do período aquisitivo.\n' +
          '• Observações Importantes: O início das férias não pode coincidir com sábados, domingos, feriados ou dias já compensados. Em caso de rescisão contratual, o pagamento das férias proporcionais ou vencidas será realizado junto com as demais verbas rescisórias.',
      },
      {
        numero: '11',
        titulo: 'Remuneração e Benefícios',
        conteudo:
          'VALE-TRANSPORTE (VT) — MODALIDADE DE PAGAMENTO E CÁLCULO\n' +
          '• O Vale-Transporte (VT) é concedido para auxiliar no deslocamento residência-trabalho e trabalho-residência, conforme estabelecido pela Lei nº 7.418/85 e Decreto nº 95.247/87.\n\n' +
          '• Considerando a precariedade do transporte público em algumas regiões e a necessidade de proporcionar flexibilidade para os colaboradores se organizarem e cumprirem seus horários de trabalho, a Prafesta, em acordo coletivo, adota a modalidade de pagamento do VT em espécie (dinheiro). Esta modalidade visa facilitar o acesso do colaborador ao meio de transporte mais adequado às suas necessidades.\n\n' +
          '• O cálculo do valor do VT pago em espécie considerará a rota de menor custo e economicamente viável que atenda à necessidade de deslocamento do colaborador entre sua residência e o local de trabalho, com base nas opções de transporte público.\n\n' +
          'FLEXIBILIDADE DO COLABORADOR E CUSTEIO BASEADO NO MENOR VALOR\n' +
          '• Com o pagamento em dinheiro, o colaborador tem a flexibilidade de escolher o meio de transporte e a rota que melhor se adequem às suas necessidades e horários, mesmo diante da precariedade do transporte público. Contudo, o valor do benefício pago pela Empresa será o correspondente à rota de menor custo e economicamente viável que atenda ao deslocamento necessário, independentemente da rota efetivamente utilizada pelo colaborador.\n\n' +
          'COMPROVAÇÃO DE NECESSIDADE E ROTA/MEIO DE TRANSPORTE UTILIZADO\n' +
          '• A Empresa poderá solicitar, a qualquer momento, a comprovação da necessidade do deslocamento e da rota/meio de transporte utilizado.\n' +
          '• Em caso de utilização de rota pública de maior custo por necessidade de adequação a horários ou linhas, o colaborador deverá apresentar comprovação da necessidade real que o levou a optar por essa rota em detrimento da de menor custo e efetivamente utilizar a linha do transporte público, não podendo neste caso utilizar meios alternativos.\n' +
          '• A utilização de meios de transporte alternativos ao transporte público (como vans não credenciadas como transporte público, carros particulares, ou qualquer outro meio não contemplado pela legislação do VT), ou a não apresentação de justificativa e comprovação para o uso de rotas públicas de maior custo, será considerada uso indevido do benefício e caracterizará fraude ao Vale-Transporte.\n\n' +
          'SALÁRIO E PAGAMENTO\n' +
          '• O salário é definido de acordo com o cargo, função e as políticas internas da Empresa, sendo pago até o 5º dia útil do mês subsequente ao trabalhado, em conformidade com a legislação e as CCTs.\n\n' +
          'BENEFÍCIOS\n' +
          '• A Empresa oferece os seguintes benefícios, conforme políticas internas e legislação vigente:\n' +
          'a) Vale-Transporte (com desconto legal de até 6% do salário base, mediante adesão);\n' +
          'b) Vale-Refeição/Alimentação;\n' +
          'c) Prêmio-Cartão Destaque (conforme critérios de mérito e desempenho);\n' +
          'd) Assistência Médica e Odontológica (com coparticipação);\n' +
          'e) Convênio Farmácia;\n' +
          'f) Seguro de Vida Empresarial.',
      },
      {
        numero: '12',
        titulo: 'Apresentação Pessoal, Higiene e Uniformização',
        conteudo:
          'A apresentação pessoal, a higiene e a manutenção de um ambiente de trabalho organizado e agradável são fatores cruciais para a imagem da Prafesta e para o bem-estar de todos.\n\n' +
          'HIGIENE E BOAS PRÁTICAS NOS ESPAÇOS DE TRABALHO\n' +
          '• Todos os colaboradores devem seguir rigorosamente as normas de higiene pessoal e ambiental, mantendo a limpeza e a organização de seus locais de trabalho e pertences.\n\n' +
          'ARMÁRIOS\n' +
          '• Devem estar sempre limpos e organizados. É terminantemente proibido armazenar nos armários: produtos ilícitos, drogas, armas, substâncias perigosas/inflamáveis, alimentos perecíveis sem embalagem adequada, ou quaisquer outros itens que possam comprometer a segurança, a higiene, a segurança alimentar ou o ambiente de trabalho.\n\n' +
          'CABELOS\n' +
          '• Devem estar sempre protegidos/cobertos, conforme as normas de segurança aplicáveis às áreas de trabalho.\n\n' +
          'UNHAS\n' +
          '• Devem estar curtas e limpas. O uso de esmalte é permitido apenas na cor base incolor.\n\n' +
          'UNIFORME\n' +
          '• Deve ser mantido limpo, conservado e utilizado corretamente durante a jornada de trabalho, de acordo com as normas específicas de cada área.\n\n' +
          'ADORNOS E COSMÉTICOS\n' +
          '• É proibido o uso de adornos que apresentem risco à segurança (como anéis ou pulseiras em áreas de maquinário) ou que sejam excessivos. Maquiagem forte, unhas postiças, perfumes com fragrâncias fortes e desodorantes com odor marcante são desaconselhados, especialmente nas áreas de produção e em contato direto com produtos, devido às normas de segurança, higiene e para não interferir nas atividades ou no bem-estar de outros colaboradores.\n\n' +
          'PROIBIÇÃO DE ALIMENTAR ANIMAIS NAS DEPENDÊNCIAS DA EMPRESA\n' +
          '• É estritamente proibido alimentar qualquer animal nas dependências da Empresa, incluindo áreas externas adjacentes. Esta proibição visa evitar a atração e a permanência de animais em nossas instalações, o que pode comprometer a higiene, a segurança, a integridade de documentos e equipamentos, e gerar riscos à saúde e ao bem-estar de todos. Adicionalmente, a presença e alimentação de animais podem impactar diretamente a qualidade e segurança dos nossos produtos, que são fabricados para contato com alimentos, representando um risco inaceitável para os nossos clientes e para a reputação da Prafesta.\n\n' +
          'RESPONSABILIDADE PELA MANUTENÇÃO DAS PLANTAS E ÁREAS VERDES\n' +
          '• As plantas e áreas verdes existentes nas dependências da Empresa visam embelezar o ambiente de trabalho e devem ser preservadas. A responsabilidade por seu cuidado e irrigação é da Empresa. Colaboradores não devem molhar as plantas ou realizar qualquer tipo de intervenção que possa danificar ou prejudicar seu desenvolvimento. Caso identifiquem necessidade de cuidado, devem comunicar ao setor responsável pela manutenção.',
      },
      {
        numero: '13',
        titulo: 'Utilização das Mesas de Trabalho e Áreas de Escritório',
        conteudo:
          '• As mesas de trabalho e as áreas de escritório são destinadas primariamente para a execução das atividades laborais e para o manuseio de documentos e materiais de trabalho.\n\n' +
          'VEDAÇÕES\n' +
          '• É proibido realizar refeições completas (como almoços, jantares ou refeições que envolvam preparação ou que possam gerar odores fortes ou resíduos abundantes) diretamente nas mesas de trabalho ou em outras áreas de escritório que não sejam designadas especificamente para o consumo de alimentos. O objetivo é preservar a organização, a higiene, evitar a atração de pragas e garantir um ambiente de trabalho limpo e saudável para todos.\n\n' +
          'PERMISSÃO PARA BREVES PAUSAS PARA PEQUENOS LANCHES NOS SETORES ADMINISTRATIVOS\n' +
          '• Em reconhecimento à necessidade de pequenas pausas durante o expediente para ingestão de lanches rápidos e com moderação, é permitido o consumo de frutas inteiras ou fracionadas, bolachas, biscoitos, ou outros alimentos similares de fácil consumo e que não gerem odores fortes, resíduos significativos ou sujeira. Este consumo deve ser realizado de forma discreta e responsável, sem que se configure como uma interrupção prolongada das atividades laborais.\n\n' +
          'RESPONSABILIDADE DO COLABORADOR\n' +
          '• O colaborador é diretamente responsável por assegurar que, após o consumo de qualquer alimento ou bebida, a sua área de trabalho permaneça limpa e organizada, descartando todo e qualquer resíduo nas lixeiras apropriadas. O uso de recipientes adequados para o transporte e consumo de alimentos e bebidas é incentivado.\n\n' +
          'RECOMENDAÇÃO\n' +
          '• Na dúvida sobre a adequação de um alimento para consumo na mesa de trabalho, recomenda-se que a alimentação seja realizada nas áreas de descanso ou refeitórios designados pela Empresa.',
      },
      {
        numero: '14',
        titulo: 'Normas de Conduta e Comportamento',
        conteudo:
          'DEVERES E OBRIGAÇÕES\n' +
          '• Cumprir com zelo e responsabilidade as funções, ordens e instruções recebidas dos superiores hierárquicos.\n' +
          '• Zelar pela conservação e uso adequado de equipamentos, máquinas, ferramentas e EPIs.\n' +
          '• Manter sigilo sobre informações confidenciais da Empresa e dados de clientes/fornecedores.\n' +
          '• Colaborar ativamente para a manutenção da ordem, higiene, segurança e bom ambiente de trabalho.\n' +
          '• Descartar resíduos apenas nas lixeiras designadas e de acordo com a classificação.\n' +
          '• Não danificar o patrimônio da empresa (pichações, adesivos, danos a equipamentos causados por mau uso ou negligência, etc.). Danos causados serão ressarcidos pelo colaborador responsável.\n\n' +
          'COMPORTAMENTOS INACEITÁVEIS E PROIBIÇÕES\n' +
          '• Improbidade: Apresentação de atestado médico falso, declaração de endereço falso para fins de Vale-Transporte, furto, roubo, falsificação de registro de ponto, ou qualquer ato que atente contra a honestidade e a confiança.\n' +
          '• Incontinência de Conduta ou Mau Procedimento: Assédio (moral ou sexual), bullying, linguagem ofensiva, agressões verbais ou físicas, exibição ou compartilhamento de pornografia em equipamentos da empresa, condutas antiéticas, difamatórias ou injuriosas.\n' +
          '• Desídia: Faltas e atrasos recorrentes sem justificativa válida, negligência no desempenho das funções, baixo rendimento, descumprimento repetitivo de normas (incluindo não validação de atestados médicos).\n' +
          '• Embriaguez ou Uso de Substâncias: Apresentar-se ao trabalho sob efeito de álcool ou substâncias tóxicas, ou consumi-las nas dependências da empresa.\n' +
          '• Indisciplina ou Insubordinação: Recusar-se a cumprir ordens, normas ou instruções legítimas da Empresa sem motivo justo. Inclui o descumprimento de regras específicas como não comparecer à validação de atestados médicos, não guardar o celular nas áreas proibidas, ou utilizar indevidamente equipamentos da empresa.\n' +
          '• Abandono de Emprego: Ausência contínua e injustificada ao trabalho por período superior a 30 dias consecutivos.\n' +
          '• Outros: Violação de segredo da empresa, prática de jogos de azar sem permissão, e atos de preconceito ou discriminação.\n\n' +
          '• Espera-se de todos os colaboradores uma conduta profissional, ética e respeitosa, alinhada aos valores da Prafesta. O descumprimento destas normas pode acarretar em medidas disciplinares progressivas, conforme o Procedimento de Aplicação de Medidas Disciplinares.\n\n' +
          'USO DE CELULARES E EQUIPAMENTOS PESSOAIS NA FÁBRICA\n' +
          '• É expressamente proibido o uso e porte de celulares, smartphones, fones de ouvido e outros equipamentos eletrônicos similares nas dependências internas da fábrica e áreas de produção.\n' +
          '• Tais itens devem ser obrigatoriamente guardados nos armários individuais antes do início da jornada de trabalho.\n' +
          '• Autorização Excepcional: O porte e uso de celulares em área de fábrica são restritos a colaboradores com autorização expressa e formalizada da liderança imediata ou do setor de Segurança do Trabalho, e apenas para fins estritamente profissionais e relacionados às atividades laborais.\n\n' +
          'RESPEITO ÀS INSTALAÇÕES E SINALIZAÇÕES\n' +
          '• Todos os colaboradores devem seguir rigorosamente as sinalizações de segurança e os avisos internos, e respeitar as áreas designadas:\n' +
          '— Não transitar em áreas de produção sem necessidade, equipamento de proteção individual (EPI) adequado ou autorização prévia.\n' +
          '— Não pisar na grama, danificar jardins, áreas verdes ou qualquer elemento do paisagismo.\n' +
          '— Não sentar no chão nas dependências da fábrica; utilizar os bancos e áreas de descanso designados.\n' +
          '— Não adentrar em áreas de mata ou ribeirão sem autorização e acompanhamento de responsável.\n\n' +
          'USO DO ELEVADOR\n' +
          '• O uso do elevador é restrito a colaboradores com incapacidade física temporária comprovada e validada pelo RH/Médico do Trabalho, ou a colaboradores com 60 anos de idade ou mais.',
      },
      {
        numero: '15',
        titulo: 'Segurança e Medicina do Trabalho',
        conteudo:
          'COMUNICAÇÃO DE RISCOS E CONDUTAS INSEGURAS\n' +
          '• Todos os colaboradores têm o dever de zelar pela segurança de todos e devem comunicar imediatamente ao seu gestor imediato, ao setor de Segurança do Trabalho ou à CIPA (Comissão Interna de Prevenção de Acidentes) qualquer condição de trabalho insegura, risco iminente, acidente de trabalho (mesmo que sem lesão aparente) ou qualquer prática que possa colocar em risco a saúde ou a integridade física de si mesmo ou de terceiros.\n\n' +
          'RESPONSABILIDADE COMPARTILHADA E INDIVIDUAL\n' +
          '• Embora a Empresa se esforce continuamente para fornecer um ambiente de trabalho seguro, a responsabilidade pela segurança é compartilhada. Cada colaborador tem a responsabilidade individual de seguir as normas, utilizar os equipamentos corretamente e zelar pela sua própria segurança e pela de seus colegas.\n\n' +
          'SEGURANÇA E MEDICINA DO TRABALHO\n' +
          '• A Prafesta tem como prioridade máxima a segurança, saúde e bem-estar de todos os seus colaboradores. O cumprimento das normas legais e regulamentadoras de segurança e medicina do trabalho é obrigatório e inegociável para todos os membros da equipe.\n' +
          '• Obrigatoriedade de Cumprimento: Todos os colaboradores devem aderir estritamente às políticas, procedimentos e normas internas da Prafesta, bem como às Leis Trabalhistas, Normas Regulamentadoras (NRs) do Ministério do Trabalho e Emprego, e demais regulamentos aplicáveis à saúde e segurança no trabalho.\n\n' +
          'USO CORRETO E CONSERVAÇÃO DE EPIs E EPCs\n' +
          '• Os Equipamentos de Proteção Individual (EPIs) e Equipamentos de Proteção Coletiva (EPCs) são essenciais para a prevenção de acidentes e doenças ocupacionais.\n' +
          '• O colaborador é direta e unicamente responsável pela guarda, conservação, higienização e pelo correto uso dos EPIs que lhe forem fornecidos pela Empresa.\n' +
          '• Qualquer dano, perda ou mau uso dos EPIs e EPCs deve ser imediatamente comunicado ao gestor imediato ou ao setor de Segurança do Trabalho.\n' +
          '• A não utilização ou o uso incorreto dos EPIs/EPCs, bem como a sua inadequada conservação, configuram falta grave sujeita às sanções disciplinares previstas neste Regimento.\n\n' +
          'COMPARECIMENTO A EXAMES E VALIDAÇÕES MÉDICAS\n' +
          '• O comparecimento pontual a todos os exames admissionais, periódicos, de retorno ao trabalho, de mudança de função e demissionais, bem como às validações de atestados médicos, é obrigatório. Estas avaliações são fundamentais para garantir a aptidão do colaborador para o desempenho de suas funções e para a proteção de sua saúde e segurança.\n' +
          '• A recusa injustificada em comparecer a qualquer um desses procedimentos, ou o não cumprimento dos prazos de entrega de atestados médicos, conforme estabelecido neste Regimento, será considerado um ato faltoso, sujeito às sanções disciplinares cabíveis.',
      },
      {
        numero: '16',
        titulo: 'Uso da Rede de Informática, Confidencialidade e Proteção de Dados Pessoais (LGPD)',
        conteudo:
          'As diretrizes para o uso da rede corporativa e equipamentos da Prafesta incluem:\n' +
          '• Uso Exclusivo: Recursos como e-mails e equipamentos são para fins profissionais.\n' +
          '• Objetivo e Diretrizes: Uso alinhado com as atividades da empresa e conformidade com a legislação, incluindo a LGPD.\n' +
          '• Proibições: É proibido acessar conteúdos não autorizados, ilegais ou de natureza ofensiva, além de uso pessoal, comercial ou político.\n' +
          '• Monitoramento: A empresa pode monitorar o uso da rede para garantir conformidade e segurança, respeitando a privacidade.\n' +
          '• Segurança da Informação: Colaboradores devem proteger suas senhas e seguir políticas de segurança.\n' +
          '• Acesso e Confidencialidade: Líderes têm acesso a dados pessoais necessários para gestão, com dever de confidencialidade e proibição de uso indevido.\n' +
          '• LGPD: O tratamento de dados deve obedecer à Lei Geral de Proteção de Dados, respeitando os direitos dos colaboradores.',
      },
      {
        numero: '17',
        titulo: 'Desenvolvimento Profissional e Gestão por Competências',
        conteudo:
          'A Prafesta considera o desenvolvimento contínuo dos colaboradores fundamental para o sucesso, investindo em um ambiente de aprendizado e Gestão por Competências.\n\n' +
          '• Gestão por Competências: Modelo que valoriza competências técnicas e comportamentais para garantir excelência nas funções e alinhamento com os objetivos da empresa.\n\n' +
          'PILARES DO DESENVOLVIMENTO PROFISSIONAL\n' +
          '• Avaliação de Desempenho: Processo contínuo para medir desempenho, identificar áreas de desenvolvimento e alinhar expectativas.\n' +
          '• Plano de Desenvolvimento Individual (PDI): Documento elaborado entre gestor e colaborador, definindo metas de desenvolvimento e ações de aprendizado.\n' +
          '• Treinamentos e Capacitações: Programa contínuo de treinamentos internos e externos para aprimorar competências relevantes.\n' +
          '• Compromisso do Colaborador: Engajamento e proatividade são essenciais para o desenvolvimento; espera-se participação ativa nas avaliações e construção do PDI.\n' +
          '• Responsabilidade da Empresa: A Prafesta se compromete a fornecer recursos e suporte para o desenvolvimento profissional, criando um ambiente favorável ao aprendizado e à inovação.',
      },
      {
        numero: '18',
        titulo: 'Canal de Denúncia',
        conteudo:
          'A Prafesta tem um compromisso inabalável em promover e manter um ambiente de trabalho livre de qualquer forma de assédio (moral ou sexual), discriminação, retaliação ou comportamento antiético. Acreditamos que todos os colaboradores merecem ser tratados com dignidade e respeito. Para garantir que todos se sintam seguros em reportar quaisquer preocupações, disponibilizamos canais de denúncia confidenciais e seguros.\n\n' +
          'OBJETIVO DOS CANAIS DE DENÚNCIA\n' +
          '• Oferecer um meio seguro e confidencial para que colaboradores possam reportar violações ao Código de Ética e Conduta, ao Regimento Interno, às políticas da empresa e à legislação vigente, especialmente em casos de assédio, discriminação, comportamento antiético ou ilegal.\n' +
          '• Assegurar que todas as denúncias sejam recebidas de forma imparcial, investigadas de maneira célere e confidencial, e que as medidas cabíveis sejam tomadas, garantindo a proteção do denunciante contra retaliações.\n\n' +
          'CANAIS DISPONÍVEIS\n' +
          '• E-mail Dedicado: denuncia@prafesta.com.br — Este canal garante o registro formal da denúncia e a confidencialidade das informações.\n' +
          '• Caixas Físicas Seguras: Caixas de coleta de denúncias em papel, localizadas em pontos estratégicos e de fácil acesso nas dependências da empresa, que garantem o sigilo e são acessíveis apenas a pessoal autorizado para coleta.\n\n' +
          'PRINCÍPIOS DE CONFIDENCIALIDADE E NÃO RETALIAÇÃO\n' +
          '• Sigilo: Todas as denúncias e informações relacionadas serão tratadas com o mais alto grau de confidencialidade. A identidade do denunciante será protegida, exceto quando a lei exigir o contrário ou quando a investigação necessitar de informações que possam levar à identificação (e mesmo assim, será feito com o máximo cuidado e, quando possível, com o consentimento do denunciante).\n' +
          '• Não Retaliação: A Prafesta proíbe estritamente qualquer forma de retaliação, assédio ou discriminação contra colaboradores que, de boa-fé, reportarem uma preocupação ou participarem de uma investigação. Denúncias falsas feitas de má-fé, com o intuito de prejudicar outrem, estarão sujeitas às sanções disciplinares cabíveis.\n\n' +
          'PROCEDIMENTO PÓS-DENÚNCIA\n' +
          'Ao receber uma denúncia, a Empresa irá:\n' +
          '1. Registrar formalmente a ocorrência.\n' +
          '2. Avaliar a natureza e a gravidade da denúncia para determinar o curso da investigação.\n' +
          '3. Iniciar uma investigação justa e imparcial, que poderá envolver entrevistas com o denunciante, o(s) acusado(s) e testemunhas relevantes, bem como a análise de documentos e evidências.\n' +
          '4. Tomar as medidas corretivas e disciplinares apropriadas, se a investigação confirmar as alegações.\n' +
          '5. Comunicar ao denunciante sobre o andamento e a conclusão da investigação, nos limites permitidos pela confidencialidade e pela legislação.\n\n' +
          'INCENTIVO À BOA-FÉ\n' +
          '• Encorajamos todos os colaboradores a utilizarem os canais de denúncia sempre que tiverem conhecimento ou suspeita de qualquer violação às normas da Prafesta ou à lei, agindo de boa-fé para contribuir com a manutenção de um ambiente de trabalho ético e seguro.',
      },
      {
        numero: '19',
        titulo: 'Sanções Disciplinares',
        conteudo:
          'O descumprimento de qualquer norma estabelecida neste Regimento Interno, ou nas demais políticas e procedimentos da Empresa, estará sujeito à aplicação de medidas disciplinares progressivas, conforme o Procedimento de Aplicação de Medidas Disciplinares. A progressão das sanções considera a constatação do desvio de conduta, sua gravidade e a reiteração, podendo resultar em:\n\n' +
          '1. Registro Interno de Constatação: Para desvios de menor impacto, servindo como comunicação formal e registro de gestão.\n\n' +
          '2. Advertência Escrita: Para infrações de gravidade moderada, reincidência de condutas já constatadas, ou desvios de conduta que configurem um padrão inicial de desídia.\n\n' +
          '3. Suspensão Disciplinar (de 1 a 30 dias): Para infrações de média ou alta gravidade, reincidência de advertências, ou condutas que demonstrem desídia grave ou mau procedimento.\n\n' +
          '4. Demissão por Justa Causa: Para infrações de alta gravidade ou desídia reiterada, que tornem insustentável a continuidade da relação de emprego, conforme previsto no Art. 482 da CLT.\n\n' +
          '• A progressão das sanções pode ser alterada em casos de gravidade excepcional, que justifiquem a aplicação de uma penalidade mais severa, sem a necessidade de seguir todas as etapas anteriores.',
      },
    ]

    const declaracaoVerbatimRI =
      'TERMO DE CIÊNCIA E COMPROMISSO DO REGIMENTO INTERNO\n\n' +
      'Eu, ______________________________________________________________, portador do CPF nº ____________________________, declaro para todos os fins de direito que:\n\n' +
      '• Recebi nesta data uma cópia completa deste Regimento Interno da PRAFESTA INDÚSTRIA E COMÉRCIO DE EMBALAGENS LTDA.\n\n' +
      '• Li, compreendi integralmente o seu conteúdo e me comprometo a cumprir rigorosamente todas as normas, políticas, deveres e obrigações nele estabelecidas, bem como as demais diretrizes da Empresa comunicadas por meus superiores hierárquicos.\n\n' +
      '• Estou ciente de que o descumprimento de qualquer item deste Regimento Interno, ou das políticas e procedimentos da Empresa, sujeitar-me-á às sanções disciplinares previstas, incluindo a possibilidade de rescisão do meu contrato de trabalho por justa causa, conforme a gravidade e a reiteração da falta.\n\n' +
      '• Comprometo-me a procurar meu superior direto ou o Departamento de Recursos Humanos para esclarecer quaisquer dúvidas que possam surgir em relação a este documento.\n\n' +
      'Atibaia, ____ de ___________________ de _________.\n' +
      'Assinatura do Colaborador'

    const perguntasQuizRI = [
      {
        id: 'ri_q1',
        pergunta:
          'Em quanto tempo o colaborador deve comunicar e justificar a falta ao serviço, contando do primeiro dia de ausência?',
        opcoes: [
          'Em até 10 dias corridos',
          'No prazo máximo de 48 (quarenta e oito) horas, com apresentação do atestado original no retorno ao trabalho',
          'Apenas no final do mês',
          'Não há prazo fixo',
        ],
        respostaCorreta: 1,
        explicacao:
          'As faltas ao serviço devem ser justificadas e comunicadas à empresa no prazo máximo de 48 (quarenta e oito) horas, a contar do primeiro dia de ausência. A comunicação inicial pode ser por meios digitais, com apresentação do atestado original no retorno ao trabalho.',
      },
      {
        id: 'ri_q2',
        pergunta:
          'A empresa recusa atestado em razão da origem do atendimento (presencial ou teleconsulta)?',
        opcoes: [
          'Sim, atestados de teleconsulta nunca são aceitos em nenhuma hipótese',
          'Não. A empresa não recusa atestado em razão da origem do atendimento: todo atestado é protocolado e submetido à apreciação da Medicina do Trabalho, que decide sobre o afastamento e o abono',
          'Sim, apenas atestados emitidos dentro da própria fábrica são válidos',
          'Não, qualquer documento é aceito automaticamente, mesmo sem CRM/CRO',
        ],
        respostaCorreta: 1,
        explicacao:
          'A empresa não recusa atestado em razão da origem do atendimento. Teleconsulta do SUS ou do convênio custeado pela empresa é reconhecida nas mesmas condições do presencial (Lei nº 14.510/2022 e Resoluções CFM nº 2.314/2022 e nº 2.381/2024); atestado de plataforma privada contratada pelo colaborador é recebido, registrado e submetido à apreciação da Medicina do Trabalho, que pode convocar para exame presencial (mesmo critério do consultório particular).',
      },
      {
        id: 'ri_q3',
        pergunta:
          'Para o colaborador do 3º turno (22h30–06h00), como o atestado médico abona a ausência?',
        opcoes: [
          'Abona apenas as horas exatas indicadas no documento (picotamento do turno)',
          'Abona sempre o turno completo, sem fracionamento, conforme os gatilhos de horário (atendimento pela manhã abona o turno da noite anterior; atendimento à noite abona o turno que inicia às 22h30)',
          'Abona somente metade do turno',
          'Não há abono de falta para o 3º turno',
        ],
        respostaCorreta: 1,
        explicacao:
          'O atestado médico deve abonar sempre o turno completo, sem fracionamento. Não há abono parcial de horas ou "picotamento" de turno dentro do intervalo de 00h00 a 23h59: atendimento/afastamento pela manhã (ex.: a partir das 06h01) abona o turno da noite imediatamente anterior (22h30–06h00); à noite (ex.: a partir das 18h00) abona o turno que se inicia às 22h30.',
      },
      {
        id: 'ri_q4',
        pergunta:
          'Qual dos documentos abaixo NÃO vale como atestado para fins de abono de faltas ou horas?',
        opcoes: [
          'Atendimento de urgência em pronto atendimento, com CRM e período de afastamento',
          'Declaração de comparecimento que indica apenas presença em unidade de saúde, sem declarar incapacidade laboral ou necessidade de afastamento',
          'Atestado odontológico emitido por cirurgião-dentista com CRO',
          'Teleconsulta do SUS ou do convênio da empresa, com os requisitos formais',
        ],
        respostaCorreta: 1,
        explicacao:
          'Declarações de comparecimento e comprovantes que indicam apenas presença em unidade de saúde, sem declarar expressamente incapacidade laboral, não são aceitos como atestado. Também não valem como "atestado" documentos sem CRM/CRO, que são tratados como comprovantes de atendimento (salvo validação expressa da Medicina do Trabalho).',
      },
      {
        id: 'ri_q5',
        pergunta: 'O que acontece quando o colaborador ultrapassa 3 atestados no ano?',
        opcoes: [
          'É automaticamente suspenso por 30 dias',
          'Perde o direito ao abono das faltas seguintes',
          'Entra em avaliação e acompanhamento para cuidado de saúde — medida de vigilância à saúde, que não constitui sanção',
          'É dispensado por justa causa imediata',
        ],
        respostaCorreta: 2,
        explicacao:
          'Ao ultrapassar 3 atestados no ano, o colaborador entra em avaliação e acompanhamento para cuidado de saúde. É uma medida de vigilância à saúde, não constitui sanção, e todos os atestados passam pela Medicina do Trabalho (triagem, registro e validação), com direito de recurso ao RH e ao Sindicato.',
      },
      {
        id: 'ri_q6',
        pergunta:
          'Sobre a exigência do código CID (diagnóstico) no atestado médico, qual é a regra da Prafesta?',
        opcoes: [
          'O atestado só é aceito se contiver o CID obrigatoriamente',
          'É vedada a exigência de indicação do diagnóstico ou do código CID, salvo autorização expressa do colaborador ou nas demais hipóteses permitidas pela legislação (§ 6º da Cláusula 65ª da CCT)',
          'O CID é exigido apenas no 3º turno',
          'O CID é exigido somente quando o RH solicitar por e-mail',
        ],
        respostaCorreta: 1,
        explicacao:
          'É vedada a exigência de indicação do diagnóstico ou do código CID, salvo autorização expressa do colaborador ou nas demais hipóteses permitidas pela legislação (§ 6º da Cláusula 65ª da CCT).',
      },
      {
        id: 'ri_q7',
        pergunta: 'Qual é o e-mail oficial do Canal de Denúncia da Prafesta?',
        opcoes: [
          'rh@prafesta.com.br',
          'denuncia@prafesta.com.br',
          'juridico@prafesta.com.br',
          'ouvidoria@prafesta.com.br',
        ],
        respostaCorreta: 1,
        explicacao:
          'O Canal de Denúncia recebe relatos pelo e-mail dedicado denuncia@prafesta.com.br e por caixas físicas seguras nas dependências da empresa, com garantia de sigilo, investigação imparcial e proteção contra retaliação a quem denuncia de boa-fé.',
      },
      {
        id: 'ri_q8',
        pergunta:
          'Qual é a regra sobre o uso e porte de celulares e equipamentos pessoais na fábrica?',
        opcoes: [
          'Uso livre em qualquer área, desde que com fone de ouvido',
          'Permitido apenas durante os intervalos, em qualquer local da fábrica',
          'É expressamente proibido o uso e porte nas dependências internas da fábrica e áreas de produção; os itens devem ser guardados nos armários individuais antes da jornada, admitida apenas exceção com autorização expressa e formalizada (fins estritamente profissionais)',
          'Proibido somente para cargos operacionais, liberado para a liderança sem formalidade',
        ],
        respostaCorreta: 2,
        explicacao:
          'É expressamente proibido o uso e porte de celulares, smartphones, fones de ouvido e equipamentos similares nas dependências internas da fábrica e áreas de produção; devem ser guardados nos armários individuais antes do início da jornada. A exceção é restrita a colaboradores com autorização expressa e formalizada da liderança imediata ou da Segurança do Trabalho, para fins estritamente profissionais.',
      },
      {
        id: 'ri_q9',
        pergunta:
          'O reconhecimento facial na portaria de entrada substitui a marcação de ponto no REP?',
        opcoes: [
          'Sim, passar na portaria já registra o ponto da jornada',
          'Não. O reconhecimento facial é controle de acesso e segurança e NÃO substitui a obrigatoriedade da marcação de ponto no REP; é proibido terceiro marcar o ponto em nome do colaborador',
          'Substitui apenas no 3º turno',
          'Substitui quando o colaborador esquecer o crachá',
        ],
        respostaCorreta: 1,
        explicacao:
          'O sistema de reconhecimento facial na portaria NÃO substitui a obrigatoriedade da marcação de ponto no sistema eletrônico (REP). Cada colaborador é pessoalmente responsável pelo reconhecimento facial na portaria E pela correta marcação de ponto no REP, sendo estritamente proibido que terceiros marquem ponto em seu nome.',
      },
      {
        id: 'ri_q10',
        pergunta: 'Qual é a sequência da progressão padrão das sanções disciplinares na Prafesta?',
        opcoes: [
          '1. Demissão direta sem registro prévio',
          '1. Registro Interno de Constatação; 2. Advertência Escrita; 3. Suspensão Disciplinar (1 a 30 dias); 4. Demissão por Justa Causa (Art. 482 da CLT)',
          '1. Multa salarial; 2. Trabalho comunitário',
          '1. Advertência verbal, sem registro formal',
        ],
        respostaCorreta: 1,
        explicacao:
          'A progressão das sanções considera a constatação do desvio, sua gravidade e a reiteração: 1. Registro Interno de Constatação; 2. Advertência Escrita; 3. Suspensão Disciplinar (1 a 30 dias); 4. Demissão por Justa Causa (Art. 482 da CLT). Em casos de gravidade excepcional, a penalidade mais severa pode ser aplicada sem seguir todas as etapas.',
      },
    ]

    const ementaNova =
      'Regimento Interno da PRAFESTA — edição Dezembro/2026: introdução e objetivos, princípios fundamentais, administração de pessoal e jornada (ponto no REP e reconhecimento facial), alocação e atrasos, faltas e atestados médicos (prazo de 48h, validação pela Medicina do Trabalho, regras de abono do 3º turno, teleconsulta, urgência e emergência, vedação de CID), férias, remuneração e benefícios, apresentação pessoal, normas de conduta, segurança e medicina do trabalho, uso da rede de informática e LGPD, desenvolvimento profissional, canal de denúncia, sanções disciplinares e termo de ciência e compromisso.'

    rec.set('secoes', JSON.stringify(secoesRegimentoDez2026))
    rec.set('declaracao_verbatim', declaracaoVerbatimRI)
    rec.set('perguntas_quiz', JSON.stringify(perguntasQuizRI))
    rec.set('ementa', ementaNova)
    rec.set('conteudo', ementaNova)
    rec.set('revisao', 'Edição Dezembro 2026')
    rec.set('data_publicacao', 'Dezembro de 2026')
    rec.set('local_padrao', 'Atibaia/SP')
    rec.set('ativo', true)
    rec.set('ordem', 2)
    app.save(rec)
    console.log('Regimento Interno 2026 atualizado para a versão Dezembro/2026 (0021).')
  },
  (app) => {
    // Down: no-op defensivo (padrão da 0006). A versão anterior permanece no
    // histórico (0006/0011) e a reversão pontual de conteúdo não é suportada aqui.
  },
)
