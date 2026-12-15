migrate(
  (app) => {
    const docsCol = app.findCollectionByNameOrId('documentos')

    // =====================================================================
    // 1) PRO-TI-IA-001 — Procedimento de Uso de Inteligência Artificial
    //    Documento de fluxo completo (leitura + treinamento + assinatura).
    // =====================================================================
    const proData = {
      titulo: 'Procedimento de Uso de Inteligência Artificial',
      subtitulo:
        'Regras de operação para ferramentas, informação e soluções com inteligência artificial — vinculado à POL-TI-IA-001',
      codigo: 'PRO-TI-IA-001',
      revisao: 'Versão 1.0',
      data_publicacao: '02 de dezembro de 2026',
      ementa:
        'Estabelece as regras de operação para cumprir a Política de Uso de Inteligência Artificial (POL-TI-IA-001): quais ferramentas de IA usar, com quais informações, como criar e controlar soluções com IA e como tratar incidentes.',
      local_padrao: 'Atibaia/SP',
      ordem: 6,
      ativo: true,
      somente_leitura: false,
      secoes: [
        {
          numero: '0',
          titulo: 'Controle do documento',
          conteudo:
            'Este procedimento detalha as regras de operação da Política de Uso de Inteligência Artificial (POL-TI-IA-001). É aprovado pelo Comitê de IA e pode ser revisado sem alterar a política. Os formulários e listas (nível 3) são documentos separados, com código próprio, atualizados pelo responsável indicado na seção 14, sem revisão deste procedimento.\n\nCódigo: PRO-TI-IA-001\nVersão: 1.0\nData: 02/12/2026\nNível documental: 2 — Procedimento\nPolítica vinculada: POL-TI-IA-001\nÁrea responsável: Tecnologia da Informação\nRevisão técnica: Encarregado (DPO) / Jurídico\nAprovação: Comitê de IA\nVigência: A partir da publicação no Sistema de Gestão da Qualidade\nRevisão: Sempre que necessário, com revisão mínima anual\n\nFormulários vinculados:\n• FOR-TI-IA-001 — Lista de ferramentas homologadas\n• FOR-TI-IA-002 — Solicitação de nova ferramenta ou solução de IA\n• FOR-TI-IA-003 — Inventário corporativo de soluções com IA\n\nReferências:\n• Termo Unificado de Compromissos (cláusulas 3.3, 3.7 a 3.12)\n• Política de Privacidade e Proteção de Dados\n• Lei nº 13.709/2018 (LGPD) e Resolução CD/ANPD nº 15/2024',
        },
        {
          numero: '1',
          titulo: 'Objetivo',
          conteudo:
            'Estabelecer as regras de operação para cumprir a POL-TI-IA-001: quais ferramentas de IA usar, com quais informações, como criar e controlar soluções com IA e como tratar incidentes.',
        },
        {
          numero: '2',
          titulo: 'Aplicação',
          conteudo:
            'Aplica-se às pessoas, ferramentas, dispositivos e soluções definidos na abrangência da POL-TI-IA-001.',
        },
        {
          numero: '3',
          titulo: 'Definições',
          conteudo:
            'IA generativa: ferramenta que produz texto, imagem, áudio, vídeo, código ou análise a partir de instruções (prompts).\n\nFerramenta homologada: ferramenta aprovada pela TI e listada no FOR-TI-IA-001.\n\nConta corporativa: conta criada ou autorizada pela Prafesta, com e-mail @prafesta.com.br e contrato que impede o uso dos dados para treinar o modelo.\n\nConta pessoal: qualquer conta criada pelo colaborador por conta própria, gratuita ou paga.\n\nSolução com IA: sistema, aplicação, automação, agente de IA, chatbot, macro, script ou integração criado com auxílio de IA para uso na Prafesta, inclusive automação (RPA) que use IA.\n\nResponsável pela solução: gestor da área que usa a solução. Responde pela necessidade, pelas regras de negócio e pela validação dos resultados.\n\nResponsável técnico corporativo: TI. Responde pela validação técnica, hospedagem, acessos, backup, integrações e inventário de todas as soluções com IA, e desenvolve as integrações entre sistemas e o acesso a banco de dados.\n\nInventário corporativo: registro único das soluções com IA da empresa (FOR-TI-IA-003), mantido pela TI.\n\nDado pessoal: informação que identifica ou pode identificar uma pessoa (LGPD, art. 5º, I).\n\nDado pessoal sensível: origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização religiosa, filosófica ou política, dado de saúde ou de vida sexual, dado genético ou biométrico (LGPD, art. 5º, II).\n\nEncarregado (DPO): pessoa indicada pela Prafesta como canal com os titulares e a ANPD (LGPD, art. 41).\n\nShadow AI: uso de IA fora das regras deste procedimento ou solução com IA sem registro no inventário corporativo.',
        },
        {
          numero: '4',
          titulo: 'Ferramentas e contas',
          conteudo:
            '4.1 Ferramentas homologadas\n\nAtividades da Prafesta usam ferramentas de IA homologadas pela TI e listadas no FOR-TI-IA-001, sempre com conta corporativa. Ferramenta nova é pedida pelo FOR-TI-IA-002. Para homologar, a TI verifica no mínimo:\n\n• contrato que impeça o uso dos dados da Prafesta para treinar o modelo;\n• local de armazenamento dos dados e prazo de retenção;\n• login com conta corporativa e possibilidade de bloquear o acesso no desligamento;\n• registros de uso disponíveis no plano contratado;\n• compatibilidade com os sistemas corporativos listados no item 7.2, sem duplicar funções existentes;\n• adequação à LGPD, com avaliação do Encarregado (DPO) quando houver dados pessoais.\n\n4.2 Ferramenta preferencial para criação de soluções\n\nO Comitê de IA define a ferramenta preferencial para criar soluções com IA. A decisão fica registrada em ata e indicada no FOR-TI-IA-001.\n\n4.3 Contas pessoais\n\nConta pessoal, gratuita ou paga, pode ser usada em atividades da empresa somente com informação Pública ou Interna sem identificação: sem nomes de pessoas, clientes ou fornecedores, sem valores e sem dados pessoais. Exemplos: montar uma fórmula de Excel, revisar um texto genérico, pesquisar uma norma técnica.\n\nInformação Confidencial ou Restrita, dados pessoais e credenciais nunca entram em conta pessoal. Esse uso não depende de aprovação nem de acompanhamento caso a caso: o controle é feito por treinamento e orientação do gestor. A TI pode bloquear ferramentas na rede corporativa quando identificar risco.\n\n4.4 Proibições\n\n• instalar extensões de navegador, plugins, agentes ou aplicativos de IA em equipamentos, e-mail ou sistemas corporativos sem homologação da TI;\n• usar ferramentas de gravação, transcrição ou resumo automático de reuniões sem autorização do gestor e sem avisar todos os participantes;\n• compartilhar login, senha ou assinatura de ferramenta de IA.',
        },
        {
          numero: '5',
          titulo: 'Classificação da informação',
          conteudo:
            'O tipo de informação decide em qual ferramenta ela pode ser usada.\n\nPública — exemplos: site, catálogo publicado, legislação, textos genéricos sem nome da empresa. Conta pessoal: permitido. Conta corporativa (ferramenta homologada): permitido.\n\nInterna — exemplos: procedimentos, manuais, e-mails de rotina, relatórios operacionais sem dados pessoais. Conta pessoal: permitido somente sem identificação (sem nomes, valores ou dados pessoais). Conta corporativa: permitido.\n\nConfidencial — exemplos: preços, custos, margens, DRE, dados de clientes e fornecedores, planos comerciais, código-fonte. Conta pessoal: proibido. Conta corporativa: permitido, limitado ao necessário para a tarefa.\n\nRestrita — exemplos: dados pessoais sensíveis (saúde, atestados, afastamentos, biometria), folha de pagamento, fórmulas e processos produtivos, decisões estratégicas da Gerência Administrativa Financeira, bases completas exportadas de sistemas. Conta pessoal: proibido. Conta corporativa: permitido com aprovação prévia do gestor da área dona do dado e do Encarregado (DPO).\n\nCredenciais — exemplos: senhas, chaves de API, tokens, certificados digitais. Conta pessoal: proibido. Conta corporativa: proibido em qualquer caso.\n\nNa dúvida sobre o nível, trate como o nível mais alto e consulte o gestor. Sempre que possível, retire nomes, CPF, CNPJ e valores antes de usar a IA.',
        },
        {
          numero: '6',
          titulo: 'Usos permitidos e proibidos',
          conteudo:
            'Os exemplos abaixo valem para ferramentas homologadas com conta corporativa, respeitando a seção 5.\n\nPermitido:\n• auxiliar a escrever e revisar manuais, procedimentos, instruções de trabalho, formulários e documentos em geral da empresa;\n• redigir e revisar e-mails e comunicados;\n• resumir manuais, normas e documentos internos;\n• montar fórmulas de Excel, consultas e análises de dados;\n• traduzir textos técnicos e comerciais;\n• criar rascunhos de apresentações e treinamentos;\n• apoiar a escrita de código de soluções registradas no inventário;\n• pesquisar legislação, normas técnicas e boas práticas.\n\nProibido:\n• usar IA para fins pessoais ou de terceiros;\n• colar senhas, tokens ou certificados;\n• enviar dados restritos sem a aprovação prevista na seção 5;\n• publicar conteúdo gerado por IA em nome da Prafesta sem aprovação do Marketing;\n• criar imagens com marca, logotipo ou embalagens da Prafesta fora do Marketing;\n• colocar em uso solução sem registro no inventário corporativo (seção 7);\n• gerar conteúdo falso, discriminatório, ofensivo ou que viole direitos autorais;\n• usar IA como única base para decidir sobre pessoas.\n\nDocumentos escritos com auxílio de IA seguem o fluxo normal de elaboração, revisão e aprovação do Sistema de Gestão da Qualidade; quem elabora responde pelo conteúdo (seção 8).',
        },
        {
          numero: '7',
          titulo: 'Criação de soluções com IA',
          conteudo:
            '7.1 Quem pode criar\n\nQualquer área pode criar soluções com IA, usando ferramenta homologada. Integrações entre sistemas e acesso a banco de dados são desenvolvidos somente pela área de TI. A TI é a responsável técnica corporativa por todas as soluções.\n\n7.2 Antes de começar\n\nO responsável pela solução verifica se a necessidade já pode ser atendida pelos sistemas corporativos: Sapiens, CRM Senior, CLIC, Suri, RD Station e Global TMS/WMS. Uma solução paralela só deve ser criada quando esses sistemas não atendem e não têm como evoluir para atender.\n\n7.3 Etapas\n\n1. Registro: ao iniciar o desenvolvimento, o responsável pela solução registra a solução no inventário corporativo (FOR-TI-IA-003).\n2. Desenvolvimento: a solução é desenvolvida em ambiente corporativo, com ferramenta homologada, seguindo os requisitos do item 7.5.\n3. Validação da TI: antes de entrar em uso, a TI valida a solução quando ela (a) atende cliente ou terceiro, (b) fica acessível pela internet, (c) trata dado pessoal ou (d) depende de integração com outros sistemas ou de acesso a banco de dados, desenvolvidos pela TI. Nos demais casos, a solução entra em uso após o registro.\n4. Entrada em uso: a TI atualiza o inventário e inclui a solução nas rotinas de backup e de controle de acessos.\n5. Acompanhamento: o responsável pela solução confere os resultados por amostragem e pede à TI alterações ou a desativação quando necessário.\n\n7.4 Responsabilidades pela solução\n\nResponsável pela solução (gestor da área usuária): necessidade e regras de negócio; validação dos resultados; uso correto pela equipe; pedido de alteração ou desativação.\n\nResponsável técnico corporativo (TI): validação técnica; hospedagem e acessos; contas de serviço e credenciais de sistemas; backup; desenvolvimento das integrações entre sistemas e do acesso a banco de dados; inventário; suspensão de solução que deixe de cumprir os requisitos.\n\nQuem desenvolveu: documentação da solução; entrega de acessos, código e documentação à TI antes do desligamento ou da transferência.\n\n7.5 Requisitos mínimos\n\nHospedagem: em ambiente corporativo da Prafesta, incluindo a conta corporativa da ferramenta homologada; nunca em conta pessoal.\n\nRepositório: código, prompts, configurações e documentação guardados em local corporativo indicado pela TI.\n\nAcesso: login individual.\n\nBackup: incluído na rotina de backup da TI.\n\nDados: sem cópia de dados reais extraídos dos sistemas corporativos sem autorização do gestor.\n\nCredenciais: acesso a sistemas somente por conta de serviço fornecida pela TI; nunca com usuário e senha pessoais.\n\nIntegração: desenvolvida somente pela área de TI (item 7.1).\n\nLGPD: avaliação do Encarregado (DPO) quando houver dado pessoal.\n\nRegistro: inventário corporativo (FOR-TI-IA-003), com responsável pela solução e responsável técnico.',
        },
        {
          numero: '8',
          titulo: 'Revisão humana e transparência',
          conteudo:
            'Quem usa a IA responde pelo resultado: todo conteúdo gerado é conferido antes de ser enviado, publicado ou usado em decisão. A IA erra, inventa fontes e números, e isso não serve de justificativa.\n\n• Soluções automáticas: validadas antes de entrar em uso e acompanhadas por amostragem pelo responsável pela solução.\n• Atendimento a clientes e terceiros: chatbots e respostas automáticas informam que se trata de IA e oferecem atendimento humano quando solicitado.\n• Documentos oficiais, processo, qualidade e segurança: contratos, laudos, notas técnicas, documentos fiscais, parâmetros de processo, liberação de qualidade e qualquer uso ligado à segurança de máquinas (NR-12) ou a embalagens para contato com alimentos são validados pelo responsável pela emissão do documento antes de sair da empresa ou de serem aplicados.\n• Decisões sobre pessoas: contratação, avaliação e desligamento não se baseiam só em IA; o titular pode pedir revisão (LGPD, art. 20).',
        },
        {
          numero: '9',
          titulo: 'Propriedade intelectual e ambientes externos',
          conteudo:
            'Tudo o que for produzido com IA nas atividades da empresa pertence à Prafesta (cláusula 3.9.5 do Termo Unificado), incluindo código, prompts, agentes, planilhas, textos e imagens. É proibido:\n\n• copiar, transferir ou fazer backup de dados, documentos, códigos, prompts ou configurações da empresa para contas pessoais, Google Drive ou OneDrive pessoal, pendrives ou dispositivos particulares;\n• usar ferramentas, agentes ou soluções de IA da Prafesta para fins pessoais, comerciais ou fora da empresa sem autorização formal;\n• usar resultados de IA que reproduzam marcas, textos ou imagens de terceiros sem verificar os direitos de uso.',
        },
        {
          numero: '10',
          titulo: 'Incidentes',
          conteudo:
            'Comunique à TI no mesmo dia, pelo canal de chamados ou pelo e-mail da TI:\n\n• dado pessoal exposto: dado de colaborador, cliente ou fornecedor inserido em ferramenta não autorizada ou acessado indevidamente. A TI aciona o Encarregado (DPO);\n• credencial exposta: senha, token ou certificado inserido em ferramenta de IA. A credencial deve ser trocada imediatamente;\n• conta de IA comprometida ou acesso indevido a conta corporativa;\n• erro de solução com IA que dê respostas erradas a clientes ou altere dados indevidamente.\n\nO Encarregado (DPO) avalia se o incidente com dado pessoal precisa ser comunicado. A Resolução CD/ANPD nº 15/2024 fixa 3 dias úteis para comunicar a ANPD e os titulares, contados da ciência de que o incidente envolveu dados pessoais; por isso a comunicação interna é no mesmo dia.\n\nUso de informação interna ou confidencial sem dados pessoais em conta pessoal não é incidente: é tratado pelo gestor como desvio deste procedimento, com orientação e, se houver reincidência, conforme a seção 5 da POL-TI-IA-001.\n\nQuem comunicar espontaneamente e de imediato terá isso considerado como atenuante na análise do caso.',
        },
        {
          numero: '11',
          titulo: 'Regularização de usos existentes',
          conteudo:
            'Em até 30 dias da publicação deste procedimento, cada gestor registra no inventário corporativo (FOR-TI-IA-003) somente:\n\n• soluções com IA em uso na área: sistemas, automações, agentes, chatbots, integrações, macros ou scripts gerados com IA que rodem em processos da empresa;\n• ferramentas de IA pagas para uso na empresa e contratadas fora da TI.\n\nNão precisa ser declarado o uso de ferramentas para consultas, textos e análises do dia a dia.\n\nCada item é registrado uma única vez, pelo gestor, diretamente no inventário, e não por e-mail ou mensagem. A TI consolida e classifica cada item: manter, migrar para conta corporativa ou desativar. Itens registrados no prazo não geram punição pelo período anterior. Solução não registrada após o prazo é tratada como descumprimento.',
        },
        {
          numero: '12',
          titulo: 'Comitê de IA',
          conteudo:
            'O Comitê de IA é vinculado à Gerência Geral e constituído por ata da Gerência Geral, que nomeia os membros. O Comitê precisa estar constituído antes da publicação deste procedimento.\n\nÁrea representada — papel no Comitê:\n\n• Tecnologia da Informação: coordenação e secretaria (pauta, atas e acompanhamento das decisões);\n• Encarregado (DPO) / Jurídico: proteção de dados e aspectos legais;\n• Recursos Humanos: treinamento, ciência dos colaboradores e medidas disciplinares;\n• Qualidade: controle dos documentos no Sistema de Gestão da Qualidade;\n• Área industrial (Produção, Engenharia ou Manutenção): uso de IA em processo, qualidade e segurança de máquinas;\n• Gerência Administrativa Financeira: custos, contratos e investimentos.\n\nFuncionamento: reuniões ordinárias trimestrais e extraordinárias quando necessário; decisões registradas em ata.\n\nAtribuições:\n• aprovar este procedimento e suas revisões;\n• definir a ferramenta preferencial para criação de soluções (item 4.2);\n• decidir os casos levados pela TI ou pelas áreas;\n• acompanhar o inventário, os incidentes e a regularização;\n• propor à Gerência Geral revisões da POL-TI-IA-001.',
        },
        {
          numero: '13',
          titulo: 'Treinamento e monitoramento',
          conteudo:
            '• Treinamento: a TI oferece treinamento sobre a política e este procedimento antes da liberação de conta corporativa de IA e na integração de novos colaboradores, com reciclagem anual.\n• Monitoramento: a TI monitora o acesso a ferramentas de IA na rede e nos equipamentos corporativos, pode bloquear ferramentas não homologadas e consulta os registros de uso disponíveis no plano contratado (cláusulas 3.3 e 3.7 do Termo Unificado).\n• Descumprimento: conforme a seção 5 da POL-TI-IA-001.',
        },
        {
          numero: '14',
          titulo: 'Formulários e registros',
          conteudo:
            'FOR-TI-IA-001 — Lista de ferramentas homologadas. Responsável: TI. Atualização: a cada mudança, sem revisão deste procedimento. Retenção: versões anteriores por 5 anos.\n\nFOR-TI-IA-002 — Solicitação de nova ferramenta ou solução de IA. Responsável: TI. Atualização: a cada solicitação. Retenção: 5 anos.\n\nFOR-TI-IA-003 — Inventário corporativo de soluções com IA. Responsável: TI. Atualização: contínua. Retenção: enquanto a solução existir + 5 anos.\n\nAtas do Comitê de IA. Responsável: coordenação do Comitê (TI). Atualização: a cada reunião. Retenção: 5 anos.\n\nRegistro de incidentes com IA. Responsável: TI / Encarregado (DPO). Atualização: a cada incidente. Retenção: mínimo de 5 anos.\n\nRegistro de treinamentos. Responsável: RH. Atualização: a cada treinamento. Retenção: conforme regra do RH.\n\nAprovação:\n• Elaborado por: Tecnologia da Informação\n• Revisado por: Encarregado (DPO) / Jurídico\n• Aprovado por: Comitê de IA (coordenação)\n\nHistórico de revisões:\nVersão 1.0 — Emissão inicial. Regras de operação transferidas da versão anterior da POL-TI-IA-001. Aprovação: Comitê de IA.',
        },
      ],
      declaracao_verbatim:
        'DECLARAÇÃO DE CIÊNCIA E ADESÃO — PROCEDIMENTO DE USO DE INTELIGÊNCIA ARTIFICIAL (PRO-TI-IA-001)\n\nEu, ________________________________________________, portador(a) do CPF nº ______________________________, declaro, para todos os fins de direito, que recebi da PRAFESTA INDÚSTRIA E COMÉRCIO DE EMBALAGENS LTDA. (CNPJ 56.173.131/0001-25), com sede na Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP, acesso integral ao conteúdo deste Procedimento de Uso de Inteligência Artificial (PRO-TI-IA-001, Versão 1.0), que li e compreendi integralmente.\n\nDeclaro conhecer e assumir as regras de operação estabelecidas neste procedimento — em especial o uso de ferramentas de IA homologadas pela TI com conta corporativa, a classificação da informação (seção 5), as regras para criação de soluções com IA e o registro no inventário corporativo (seção 7), a revisão humana obrigatória de todo conteúdo gerado por IA (seção 8) e a comunicação de incidentes à TI no mesmo dia (seção 10) — comprometendo-me a cumpri-los fielmente.\n\nEstou ciente de que o descumprimento deste procedimento ou da POL-TI-IA-001 sujeita-me às medidas previstas na cláusula 3.9.9 do Termo Unificado de Compromissos — orientação, advertência, suspensão ou dispensa, conforme a gravidade e a reincidência —, além da suspensão imediata do acesso à ferramenta ou solução envolvida.\n\nAtibaia/SP, ______ de ______________________ de ________.\n\nAssinatura eletrônica do colaborador',
      perguntas_quiz: [
        {
          id: 'pro_ia_q1',
          pergunta:
            'O que é "Shadow AI" e por que o procedimento exige o registro de soluções no inventário corporativo (FOR-TI-IA-003)?',
          opcoes: [
            'É uma ferramenta oficial da Prafesta, dispensada de registro',
            'É o uso de IA fora das regras do procedimento — ou solução sem registro no inventário, que fica fora do controle da empresa',
            'É um antivírus que bloqueia ferramentas de IA na rede',
            'É o cadastro de senhas das ferramentas de IA',
          ],
          respostaCorreta: 1,
          explicacao:
            'Conforme a Seção 3 (Definições), Shadow AI é o uso de IA fora das regras deste procedimento ou solução com IA sem registro no inventário corporativo. O registro (Seção 7, etapa 1) garante que a solução fique sob controle técnico da TI.',
        },
        {
          id: 'pro_ia_q2',
          pergunta:
            'Quando uma conta pessoal de IA pode ser usada em atividades da empresa, segundo o item 4.3?',
          opcoes: [
            'Com qualquer informação, desde que a conta seja paga',
            'Somente com informação Pública ou Interna sem identificação: sem nomes de pessoas, clientes ou fornecedores, sem valores e sem dados pessoais',
            'Sempre que o gestor autorizar por e-mail, mesmo com dados de clientes',
            'Nunca — contas pessoais são totalmente proibidas',
          ],
          respostaCorreta: 1,
          explicacao:
            'Conforme o item 4.3 (Contas pessoais), o uso é permitido somente com informação Pública ou Interna sem identificação. Informação Confidencial ou Restrita, dados pessoais e credenciais nunca entram em conta pessoal.',
        },
        {
          id: 'pro_ia_q3',
          pergunta:
            'O que NUNCA deve ser inserido em ferramenta de IA, de conta pessoal ou corporativa?',
          opcoes: [
            'Textos genéricos sem nome da empresa',
            'Perguntas sobre legislação e normas técnicas',
            'Credenciais: senhas, chaves de API, tokens e certificados digitais',
            'Fórmulas de Excel sem valores da empresa',
          ],
          respostaCorreta: 2,
          explicacao:
            'Conforme a Seção 5 (Classificação da informação), credenciais — senhas, chaves de API, tokens e certificados digitais — são proibidas em qualquer caso, em conta pessoal e em conta corporativa.',
        },
        {
          id: 'pro_ia_q4',
          pergunta:
            'Quem desenvolve integrações entre sistemas e acesso a banco de dados em soluções com IA, segundo o item 7.1?',
          opcoes: [
            'Somente a área de TI, que é a responsável técnica corporativa por todas as soluções',
            'Qualquer área, desde que registre no inventário',
            'O gestor da área usuária da solução',
            'O fornecedor da ferramenta de IA utilizada',
          ],
          respostaCorreta: 0,
          explicacao:
            'Conforme o item 7.1 (Quem pode criar), qualquer área pode criar soluções com IA usando ferramenta homologada; integrações entre sistemas e acesso a banco de dados são desenvolvidos somente pela área de TI, responsável técnica corporativa por todas as soluções.',
        },
        {
          id: 'pro_ia_q5',
          pergunta:
            'Quando a validação da TI é obrigatória antes de uma solução com IA entrar em uso, segundo o item 7.3?',
          opcoes: [
            'Em todos os casos, sem exceção',
            'Nunca — o registro no inventário já é suficiente',
            'Quando a solução (a) atende cliente ou terceiro, (b) fica acessível pela internet, (c) trata dado pessoal ou (d) depende de integração ou acesso a banco de dados',
            'Somente quando a solução tem custo de licença',
          ],
          respostaCorreta: 2,
          explicacao:
            'Conforme o item 7.3 (Etapas), antes de entrar em uso a TI valida a solução quando ela (a) atende cliente ou terceiro, (b) fica acessível pela internet, (c) trata dado pessoal ou (d) depende de integração com outros sistemas ou acesso a banco de dados. Nos demais casos, entra em uso após o registro.',
        },
        {
          id: 'pro_ia_q6',
          pergunta:
            'A folha de pagamento e dados pessoais sensíveis (como saúde e atestados) são informação de qual nível, e como podem ser usados em IA, segundo a seção 5?',
          opcoes: [
            'Interna — podem ir para conta pessoal sem identificação',
            'Restrita — proibidos em conta pessoal; na corporativa, só com aprovação prévia do gestor dono do dado e do Encarregado (DPO)',
            'Pública — uso liberado em qualquer ferramenta',
            'Confidencial — uso livre na conta corporativa',
          ],
          respostaCorreta: 1,
          explicacao:
            'Conforme a Seção 5 (Classificação da informação), dados pessoais sensíveis e folha de pagamento são nível Restrita: proibidos em conta pessoal e, na conta corporativa, permitidos apenas com aprovação prévia do gestor da área dona do dado e do Encarregado (DPO).',
        },
        {
          id: 'pro_ia_q7',
          pergunta:
            'Ao identificar um incidente com IA (ex.: dado pessoal exposto ou credencial inserida por engano), o que o procedimento determina na seção 10?',
          opcoes: [
            'Comunicar à TI no mesmo dia, pelo canal de chamados ou e-mail da TI — e quem comunica espontaneamente e de imediato tem isso considerado como atenuante',
            'Aguardar a próxima reunião do Comitê de IA para relatar',
            'Resolver por conta própria e apagar o histórico da ferramenta',
            'Comunicar somente se a ANPD notificar a empresa',
          ],
          respostaCorreta: 0,
          explicacao:
            'Conforme a Seção 10 (Incidentes), a comunicação à TI é no mesmo dia — a Resolução CD/ANPD nº 15/2024 fixa 3 dias úteis para comunicar a ANPD e os titulares. Quem comunica espontaneamente e de imediato tem isso considerado como atenuante.',
        },
        {
          id: 'pro_ia_q8',
          pergunta:
            'Qual é o prazo para regularização das soluções com IA já em uso, e o que acontece com quem registra no prazo, segundo a seção 11?',
          opcoes: [
            '90 dias; quem registra paga multa pelo período anterior',
            '30 dias da publicação; itens registrados no prazo não geram punição pelo período anterior',
            'Não há prazo; o registro é facultativo',
            '10 dias; quem registra é suspenso do acesso à ferramenta',
          ],
          respostaCorreta: 1,
          explicacao:
            'Conforme a Seção 11 (Regularização de usos existentes), o gestor tem até 30 dias da publicação para registrar no inventário somente as soluções com IA em uso e as ferramentas pagas contratadas fora da TI. Itens registrados no prazo não geram punição pelo período anterior; solução não registrada após o prazo é descumprimento.',
        },
      ],
    }

    let proRec
    try {
      proRec = app.findFirstRecordByData('documentos', 'codigo', proData.codigo)
    } catch (_) {
      proRec = new Record(docsCol)
    }
    proRec.set('titulo', proData.titulo)
    proRec.set('subtitulo', proData.subtitulo)
    proRec.set('codigo', proData.codigo)
    proRec.set('revisao', proData.revisao)
    proRec.set('data_publicacao', proData.data_publicacao)
    proRec.set('ementa', proData.ementa)
    proRec.set('conteudo', proData.ementa)
    proRec.set('secoes', JSON.stringify(proData.secoes))
    proRec.set('declaracao_verbatim', proData.declaracao_verbatim)
    proRec.set('local_padrao', proData.local_padrao)
    proRec.set('perguntas_quiz', JSON.stringify(proData.perguntas_quiz))
    proRec.set('ativo', proData.ativo)
    proRec.set('ordem', proData.ordem)
    proRec.set('somente_leitura', false)
    app.save(proRec)

    // =====================================================================
    // 2) FOR-TI-IA-001 — Lista de ferramentas homologadas (somente leitura)
    // =====================================================================
    const for1Data = {
      titulo: 'Lista de ferramentas homologadas',
      subtitulo: 'Formulário FOR-TI-IA-001 — vinculado ao PRO-TI-IA-001 (nível 3)',
      codigo: 'FOR-TI-IA-001',
      revisao: 'Versão 1.0',
      data_publicacao: '02 de dezembro de 2026',
      ementa:
        'Formulário de consulta: lista das ferramentas de IA homologadas pela TI, com plano/conta exigido, uso principal, situação e áreas com licença. Mantida pela TI e atualizada sem revisão do PRO-TI-IA-001.',
      local_padrao: 'Atibaia/SP',
      ordem: 7,
      ativo: true,
      somente_leitura: true,
      secoes: [
        {
          numero: '0',
          titulo: 'Controle do documento',
          conteudo:
            'FORMULÁRIO — FOR-TI-IA-001 — Lista de ferramentas homologadas\n\nCódigo: FOR-TI-IA-001\nVersão: 1.0\nProcedimento vinculado: PRO-TI-IA-001\nResponsável: TI\nData: 02/12/2026\nClassificação: Interna',
        },
        {
          numero: '1',
          titulo: 'Instruções de uso',
          conteudo:
            'Mantida pela TI e atualizada sem revisão do PRO-TI-IA-001. Uso sempre com conta corporativa. Informação até Confidencial: permitida; Restrita: com a aprovação prevista no PRO-TI-IA-001, seção 5; credenciais: nunca.',
        },
        {
          numero: '2',
          titulo: 'Ferramentas homologadas',
          conteudo:
            'Ferramenta: Claude (Anthropic). Plano/conta: Team ou Enterprise, conta corporativa. Uso principal: criação de soluções (sistemas, aplicações e automações); textos, análises, planilhas e código. Situação: Homologada — Preferencial para criação de soluções (a confirmar pelo Comitê). Áreas com licença: a definir.\n\nFerramenta: ChatGPT (OpenAI). Plano/conta: Business ou Enterprise, conta corporativa. Uso principal: textos, análises e planilhas. Situação: Homologada. Áreas com licença: a definir.\n\nFerramenta: Gemini (Google). Plano/conta: Google Workspace corporativo. Uso principal: textos, análises e planilhas. Situação: Homologada. Áreas com licença: Marketing.\n\nFerramenta: Microsoft Copilot. Plano/conta: Copilot Chat com login corporativo; Microsoft 365 Copilot quando licenciado. Uso principal: e-mails, documentos e planilhas do Microsoft 365. Situação: Homologada. Áreas com licença: a definir.\n\nFerramenta: Adapta. Plano/conta: Adapta ONE Business. Uso principal: textos, análises e planilhas. Situação: Homologada. Áreas com licença: Jurídico.\n\nFerramenta: Contas pessoais e versões gratuitas. Plano/conta: —. Uso principal: somente informação Pública ou Interna sem identificação (PRO-TI-IA-001, item 4.3). Situação: Uso restrito. Áreas com licença: Todas.',
        },
        {
          numero: '3',
          titulo: 'Histórico de alterações da lista',
          conteudo:
            'Versão 1.0 — 02/12/2026 — Emissão inicial — Responsável (TI): Tecnologia da Informação.',
        },
      ],
      declaracao_verbatim: '',
      perguntas_quiz: [],
    }
    let for1Rec
    try {
      for1Rec = app.findFirstRecordByData('documentos', 'codigo', for1Data.codigo)
    } catch (_) {
      for1Rec = new Record(docsCol)
    }
    ;[
      'titulo',
      'subtitulo',
      'codigo',
      'revisao',
      'data_publicacao',
      'ementa',
      'local_padrao',
    ].forEach((f) => for1Rec.set(f, for1Data[f]))
    for1Rec.set('conteudo', for1Data.ementa)
    for1Rec.set('secoes', JSON.stringify(for1Data.secoes))
    for1Rec.set('declaracao_verbatim', '')
    for1Rec.set('perguntas_quiz', '[]')
    for1Rec.set('ativo', true)
    for1Rec.set('ordem', for1Data.ordem)
    for1Rec.set('somente_leitura', true)
    app.save(for1Rec)

    // =====================================================================
    // 3) FOR-TI-IA-002 — Solicitação de nova ferramenta ou solução de IA
    // =====================================================================
    const for2Data = {
      titulo: 'Solicitação de nova ferramenta ou solução de IA',
      subtitulo: 'Formulário FOR-TI-IA-002 — vinculado ao PRO-TI-IA-001 (nível 3)',
      codigo: 'FOR-TI-IA-002',
      revisao: 'Versão 1.0',
      data_publicacao: '02 de dezembro de 2026',
      ementa:
        'Formulário de consulta: solicitação de nova ferramenta de IA ou solução que envolva custo (licenças, assinaturas, consultoria ou desenvolvimento contratado), com identificação, necessidade, dados e sistemas envolvidos e pareceres de aprovação.',
      local_padrao: 'Atibaia/SP',
      ordem: 8,
      ativo: true,
      somente_leitura: true,
      secoes: [
        {
          numero: '0',
          titulo: 'Controle do documento',
          conteudo:
            'FORMULÁRIO — FOR-TI-IA-002 — Solicitação de nova ferramenta ou solução de IA\n\nCódigo: FOR-TI-IA-002\nVersão: 1.0\nProcedimento vinculado: PRO-TI-IA-001\nResponsável: TI\nData: 02/12/2026\nClassificação: Interna',
        },
        {
          numero: '1',
          titulo: 'Instruções de uso',
          conteudo:
            'Usado para pedir uma nova ferramenta de IA ou uma solução que envolva custo (licenças, assinaturas, consultoria ou desenvolvimento contratado). O solicitante preenche as partes 1 a 4; a parte 5 é preenchida pelos responsáveis indicados. Regras: PRO-TI-IA-001, seções 4 e 7.',
        },
        {
          numero: '2',
          titulo: 'Parte 1 — Identificação',
          conteudo:
            'Nº da solicitação: ________________\nData: ____ / ____ / ________\nÁrea: ________________________________________\nSolicitante: ________________________________________\nE-mail / ramal: ________________________________________',
        },
        {
          numero: '3',
          titulo: 'Parte 2 — Necessidade',
          conteudo:
            'Descrição da necessidade: ________________________________________\n\nSolução proposta: ________________________________________\n\nFerramenta a adquirir: ________________________________________\n\nUsuários previstos (quantidade e áreas): ________________________________________',
        },
        {
          numero: '4',
          titulo: 'Parte 3 — Dados e sistemas',
          conteudo:
            'Dados envolvidos e nível (PRO-TI-IA-001, seção 5): ( ) Pública ( ) Interna ( ) Confidencial ( ) Restrita\n\nHá dados pessoais? Quais? ( ) Não ( ) Sim: ____________________\n\nSistemas impactados: ________________________________________\n\nIntegra-se a outros sistemas ou acessa banco de dados? ( ) Não ( ) Sim → validação da TI antes do uso (PRO-TI-IA-001, item 7.3); desenvolvimento somente pela área de TI (PRO-TI-IA-001, item 7.1)',
        },
        {
          numero: '5',
          titulo: 'Parte 4 — Ganhos e investimento',
          conteudo:
            'Ganho esperado (horas, valor ou risco reduzido): ________________________________________\n\nInvestimento necessário em R$ (licenças, assinaturas, consultoria, desenvolvimento): ( ) Sem custo ( ) R$ __________ → aprovação da Gerência Geral',
        },
        {
          numero: '6',
          titulo: 'Parte 5 — Pareceres e aprovação',
          conteudo:
            'Homologação técnica — obrigatória quando: sempre — responsável: TI — parecer: ( ) Favorável ( ) Desfavorável\n\nAvaliação LGPD — obrigatória quando: há dados pessoais — responsável: Encarregado (DPO) — parecer: ( ) Favorável ( ) Desfavorável\n\nAutorização do uso — obrigatória quando: sempre — responsável: Gestor da área — parecer: ( ) Autorizado ( ) Não autorizado\n\nAprovação do investimento — obrigatória quando: há custo — responsável: Gerência Geral — parecer: ( ) Aprovado ( ) Reprovado\n\nObservações ou motivo da reprovação: ________________________________________',
        },
      ],
      declaracao_verbatim: '',
      perguntas_quiz: [],
    }
    let for2Rec
    try {
      for2Rec = app.findFirstRecordByData('documentos', 'codigo', for2Data.codigo)
    } catch (_) {
      for2Rec = new Record(docsCol)
    }
    ;[
      'titulo',
      'subtitulo',
      'codigo',
      'revisao',
      'data_publicacao',
      'ementa',
      'local_padrao',
    ].forEach((f) => for2Rec.set(f, for2Data[f]))
    for2Rec.set('conteudo', for2Data.ementa)
    for2Rec.set('secoes', JSON.stringify(for2Data.secoes))
    for2Rec.set('declaracao_verbatim', '')
    for2Rec.set('perguntas_quiz', '[]')
    for2Rec.set('ativo', true)
    for2Rec.set('ordem', for2Data.ordem)
    for2Rec.set('somente_leitura', true)
    app.save(for2Rec)

    // =====================================================================
    // 4) FOR-TI-IA-003 — Inventário corporativo de soluções com IA
    // =====================================================================
    const for3Data = {
      titulo: 'Inventário corporativo de soluções com IA',
      subtitulo: 'Formulário FOR-TI-IA-003 — vinculado ao PRO-TI-IA-001 (nível 3)',
      codigo: 'FOR-TI-IA-003',
      revisao: 'Versão 1.0',
      data_publicacao: '02 de dezembro de 2026',
      ementa:
        'Formulário de consulta: inventário único das soluções com IA da empresa, mantido pela TI — campos de identificação, tipo, responsáveis, ferramenta, nível da informação, dados pessoais, integrações, hospedagem, validação e situação de cada solução.',
      local_padrao: 'Atibaia/SP',
      ordem: 9,
      ativo: true,
      somente_leitura: true,
      secoes: [
        {
          numero: '0',
          titulo: 'Controle do documento',
          conteudo:
            'FORMULÁRIO — FOR-TI-IA-003 — Inventário corporativo de soluções com IA\n\nCódigo: FOR-TI-IA-003\nVersão: 1.0\nProcedimento vinculado: PRO-TI-IA-001\nResponsável: TI\nData: 02/12/2026\nClassificação: Interna',
        },
        {
          numero: '1',
          titulo: 'Instruções de uso',
          conteudo:
            'Mantido pela TI como lista única (planilha ou sistema indicado pela TI). Cada solução ocupa uma linha com os campos abaixo. O registro é feito pelo responsável pela solução; a validação e a situação são preenchidas pela TI. Regras: PRO-TI-IA-001, seções 7 e 11.',
        },
        {
          numero: '2',
          titulo: 'Campos do inventário',
          conteudo:
            'ID — Número sequencial da solução — Preenchido por: TI\n\nNome da solução — Nome curto e descrição em uma linha — Preenchido por: Área\n\nTipo — Sistema, aplicação, automação, agente, chatbot, macro/script ou integração — Preenchido por: Área\n\nÁrea — Área usuária — Preenchido por: Área\n\nResponsável pela solução — Gestor da área usuária — Preenchido por: Área\n\nQuem desenvolveu — Nome do colaborador ou fornecedor — Preenchido por: Área\n\nFerramenta usada — Ferramenta homologada (FOR-TI-IA-001) — Preenchido por: Área\n\nNível da informação — Pública, Interna, Confidencial ou Restrita (PRO-TI-IA-001, seção 5) — Preenchido por: Área\n\nDados pessoais — Não / Sim (quais) — Preenchido por: Área\n\nIntegração ou banco de dados — Não / Sim (quais sistemas) — Preenchido por: Área\n\nAtende cliente ou terceiro / acesso pela internet — Não / Sim — Preenchido por: Área\n\nHospedagem e repositório — Onde a solução roda e onde ficam código e documentação — Preenchido por: TI\n\nValidação da TI — Obrigatória ou não (PRO-TI-IA-001, item 7.3); data e responsável — Preenchido por: TI\n\nSituação — Em desenvolvimento, em uso, suspensa ou desativada — Preenchido por: TI\n\nData de registro / última revisão — Datas — Preenchido por: TI',
        },
      ],
      declaracao_verbatim: '',
      perguntas_quiz: [],
    }
    let for3Rec
    try {
      for3Rec = app.findFirstRecordByData('documentos', 'codigo', for3Data.codigo)
    } catch (_) {
      for3Rec = new Record(docsCol)
    }
    ;[
      'titulo',
      'subtitulo',
      'codigo',
      'revisao',
      'data_publicacao',
      'ementa',
      'local_padrao',
    ].forEach((f) => for3Rec.set(f, for3Data[f]))
    for3Rec.set('conteudo', for3Data.ementa)
    for3Rec.set('secoes', JSON.stringify(for3Data.secoes))
    for3Rec.set('declaracao_verbatim', '')
    for3Rec.set('perguntas_quiz', '[]')
    for3Rec.set('ativo', true)
    for3Rec.set('ordem', for3Data.ordem)
    for3Rec.set('somente_leitura', true)
    app.save(for3Rec)
  },
  (app) => {
    // down: remove os 4 documentos criados por esta migration, se existirem
    ;['PRO-TI-IA-001', 'FOR-TI-IA-001', 'FOR-TI-IA-002', 'FOR-TI-IA-003'].forEach((codigo) => {
      try {
        const rec = app.findFirstRecordByData('documentos', 'codigo', codigo)
        app.delete(rec)
      } catch (_) {}
    })
  },
)
