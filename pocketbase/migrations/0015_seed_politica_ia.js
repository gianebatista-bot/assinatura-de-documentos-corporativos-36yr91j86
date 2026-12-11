migrate(
  (app) => {
    const docsCol = app.findCollectionByNameOrId('documentos')

    // Documento 5: Política de Uso de Inteligência Artificial (POL-TI-IA-001)
    // Texto integral do documento oficial assinado via D4Sign (sem rodapés/marcas
    // do D4Sign e sem as páginas de certificado de assinaturas).
    const doc5Data = {
      titulo: 'Política de Uso de Inteligência Artificial',
      subtitulo: 'Princípios e responsabilidades para o uso de inteligência artificial na Prafesta',
      codigo: 'POL-TI-IA-001',
      revisao: 'Versão 1.0',
      data_publicacao: '02 de dezembro de 2026',
      ementa:
        'Define os princípios e as responsabilidades para o uso de inteligência artificial (IA) na PRAFESTA: uso profissional, ferramentas autorizadas, proteção de dados (LGPD), humano no controle, transparência, decisões sobre pessoas, processo/qualidade/segurança, soluções sob controle da TI, propriedade e sigilo, e comunicação de incidentes. Detalha a cláusula 3.9 do Termo Unificado de Compromissos (rev. 03).',
      local_padrao: 'Atibaia/SP',
      ordem: 5,
      ativo: true,
      secoes: [
        {
          numero: '0',
          titulo: 'Controle do documento',
          conteudo:
            'Esta política define os princípios e as responsabilidades para o uso de inteligência artificial (IA) na Prafesta. Ela detalha a cláusula 3.9 do Termo Unificado de Compromissos (rev. 03), que o colaborador aceita na admissão.\n\nAs regras de operação (ferramentas homologadas, classificação da informação, criação de soluções, incidentes e formulários) ficam no procedimento PRO-TI-IA-001, que é atualizado sem revisão desta política.\n\nCódigo: POL-TI-IA-001\nVersão: 1.0\nData: 02/12/2026\nNível documental: 1 — Política (princípios e responsabilidades)\nÁrea responsável: Tecnologia da Informação\nRevisão técnica: Encarregado (DPO) / Jurídico\nAprovação: Gerência Geral\nClassificação: Interna\nVigência: A partir da publicação no Sistema de Gestão da Qualidade\nRevisão: A cada 2 anos, ou antes quando houver mudança legal ou de estratégia da empresa\n\nDocumentos vinculados:\n• PRO-TI-IA-001 — Procedimento de Uso de IA e de Soluções com IA\n• Termo Unificado de Compromissos (cláusulas 3.8 a 3.12)\n• Política de Privacidade e Proteção de Dados\n• Código de Ética e Conduta Empresarial',
        },
        {
          numero: '1',
          titulo: 'Objetivo',
          conteudo:
            'Incentivar o uso de IA para ganhar tempo e qualidade no trabalho, com segurança, evitando que informações da empresa sejam expostas e que surjam ferramentas e soluções fora do controle da empresa (Shadow AI).',
        },
        {
          numero: '2',
          titulo: 'Abrangência',
          conteudo:
            'Esta política se aplica a:\n\n• Pessoas: colaboradores, estagiários, aprendizes, terceiros e prestadores de serviço com acesso a informações da Prafesta.\n\n• Ferramentas: IA generativa, assistentes e chatbots, recursos de IA embutidos em outros softwares, extensões de navegador, agentes, automações e ferramentas de gravação ou transcrição de reuniões.\n\n• Dispositivos: equipamentos corporativos e pessoais, sempre que usados em atividades da empresa.\n\n• Soluções: sistemas, aplicações, automações, agentes de IA e chatbots criados com auxílio de IA para uso na Prafesta, inclusive automações (RPA) que usem IA, além das integrações entre sistemas, que são desenvolvidas somente pela área de TI.',
        },
        {
          numero: '3',
          titulo: 'Princípios',
          conteudo:
            '1. Uso profissional: IA só para atividades ligadas ao cargo.\n\n2. Ferramentas autorizadas: atividades da empresa usam ferramentas de IA e contas autorizadas conforme o PRO-TI-IA-001.\n\n3. Dado certo: o tipo de informação define em qual ferramenta ela pode entrar, conforme a classificação do PRO-TI-IA-001. Dados pessoais seguem a LGPD (Lei nº 13.709/2018). Senhas e credenciais nunca entram em ferramenta de IA.\n\n4. Humano no controle: todo resultado de IA é revisado por uma pessoa antes de ser enviado, publicado ou usado em decisão. Soluções automáticas são validadas antes de entrar em uso e acompanhadas por amostragem.\n\n5. Transparência: clientes e terceiros sabem quando falam com uma IA e podem pedir atendimento humano.\n\n6. Decisões sobre pessoas: decisões sobre pessoas (contratação, avaliação, desligamento) não se baseiam só em IA; o titular pode pedir revisão (LGPD, art. 20).\n\n7. Processo, qualidade e segurança: documentos oficiais, parâmetros de processo, liberação de qualidade e qualquer uso ligado à segurança de máquinas (NR-12) ou a embalagens para contato com alimentos só são emitidos ou aplicados após validação do responsável pela emissão do documento.\n\n8. Soluções sob controle: qualquer área pode criar soluções com IA, desde que registradas no inventário corporativo e sob controle técnico da TI, que é a responsável técnica corporativa por elas. Integrações entre sistemas e acesso a banco de dados são desenvolvidos somente pela área de TI.\n\n9. Propriedade e sigilo: tudo o que for produzido com IA nas atividades da empresa pertence à Prafesta (cláusula 3.9.5 do Termo Unificado). O dever de sigilo continua após o fim do vínculo (cláusula 3.8).\n\n10. Comunicação de incidentes: incidentes com IA são comunicados à TI e ao Encarregado (DPO) imediatamente. Quem comunica espontaneamente tem isso considerado como atenuante.',
        },
        {
          numero: '4',
          titulo: 'Papéis e responsabilidades',
          conteudo:
            'Gerência Geral: aprova esta política; constitui o Comitê de IA e nomeia seus membros; aprova investimentos em IA (licenças, assinaturas, consultoria ou desenvolvimento contratado).\n\nComitê de IA: vinculado à Gerência Geral. Aprova e revisa o PRO-TI-IA-001; define a ferramenta preferencial para criação de soluções; acompanha o inventário de soluções e os incidentes; propõe revisões desta política.\n\nTI: homologa ferramentas e administra as contas corporativas; é a responsável técnica corporativa pelas soluções com IA (validação, hospedagem, acessos e backup); desenvolve as integrações entre sistemas e o acesso a banco de dados; mantém o inventário corporativo; monitora o uso e responde a incidentes; mantém o PRO-TI-IA-001 e seus formulários.\n\nEncarregado (DPO): avalia usos com dados pessoais, orienta sobre a LGPD e conduz as comunicações de incidentes à ANPD e aos titulares.\n\nQualidade: publica, distribui e controla as versões desta política e dos documentos vinculados no Sistema de Gestão da Qualidade.\n\nRH: coleta a ciência dos colaboradores, inclui a política na integração e conduz as medidas disciplinares.\n\nGestores: respondem pelas soluções da sua área no uso: necessidade, regras de negócio e validação dos resultados. Autorizam o uso de ferramentas pela equipe e acompanham o cumprimento desta política.\n\nColaboradores: cumprem a política, revisam o que a IA produz e comunicam incidentes.',
        },
        {
          numero: '5',
          titulo: 'Monitoramento e descumprimento',
          conteudo:
            'A TI pode monitorar o acesso a ferramentas de IA na rede e nos equipamentos corporativos e consultar os registros de uso das contas corporativas (cláusulas 3.3 e 3.7 do Termo Unificado).\n\nO descumprimento desta política ou do PRO-TI-IA-001 segue a cláusula 3.9.9 do Termo Unificado: orientação, advertência, suspensão ou dispensa, conforme a gravidade e a reincidência, além da suspensão imediata do acesso à ferramenta ou solução envolvida.',
        },
        {
          numero: '6',
          titulo: 'Estrutura documental e atualização',
          conteudo:
            'Esta política é o nível 1 da estrutura de documentos sobre IA. Mudanças de ferramentas, regras de operação e formulários são feitas nos níveis 2 e 3, sem revisão desta política.\n\nNível 1 — Política: POL-TI-IA-001. Conteúdo: princípios e responsabilidades. Aprovação: Gerência Geral. Atualização: a cada 2 anos ou por mudança legal.\n\nNível 2 — Procedimento: PRO-TI-IA-001. Conteúdo: regras de operação — ferramentas, classificação da informação, criação de soluções, incidentes, regularização e Comitê de IA. Aprovação: Comitê de IA. Atualização: quando necessário; revisão mínima anual.\n\nNível 3 — Formulários e registros: FOR-TI-IA-001 a 003. Conteúdo: lista de ferramentas homologadas, solicitação de ferramenta ou solução, inventário de soluções. Aprovação: TI. Atualização: sempre que houver mudança, sem revisão do procedimento.',
        },
        {
          numero: '7',
          titulo: 'Vigência e revisão',
          conteudo:
            'Esta política entra em vigor na data de sua publicação no Sistema de Gestão da Qualidade e é revisada a cada 2 anos, ou antes quando houver mudança legal ou de estratégia da empresa.\n\nAprovação:\n• Elaborado por: Tecnologia da Informação\n• Revisado por: Encarregado (DPO) / Jurídico\n• Aprovado por: Gerência Geral\n\nHistórico de revisões:\nVersão 1.0 — 04.12.2026 — Emissão inicial. Separação entre política (nível 1) e procedimento PRO-TI-IA-001 (nível 2). Aprovação: Gerência Geral.',
        },
      ],
      declaracao_verbatim:
        'DECLARAÇÃO DE CIÊNCIA E ADESÃO — POLÍTICA DE USO DE INTELIGÊNCIA ARTIFICIAL (POL-TI-IA-001)\n\nEu, ________________________________________________, portador(a) do CPF nº ______________________________, declaro, para todos os fins de direito, que recebi da PRAFESTA INDÚSTRIA E COMÉRCIO DE EMBALAGENS LTDA. (CNPJ 56.173.131/0001-25), com sede na Rua Antônio da Cunha Leite, 615, acesso Rod. Arão Sahm, 80, Portão, Atibaia/SP, acesso integral ao conteúdo desta Política de Uso de Inteligência Artificial (POL-TI-IA-001, Versão 1.0), que li e compreendi integralmente.\n\nDeclaro conhecer e assumir os princípios e as responsabilidades estabelecidos nesta política — em especial o uso profissional da IA apenas em ferramentas autorizadas conforme o PRO-TI-IA-001, a proteção de dados pessoais e a proibição de inserir senhas e credenciais em ferramentas de IA (LGPD — Lei nº 13.709/2018), a revisão humana obrigatória de todo resultado produzido com IA antes de enviá-lo, publicá-lo ou usá-lo em decisão, a transparência com clientes e terceiros, a propriedade da PRAFESTA sobre tudo o que for produzido com IA nas atividades da empresa e o dever de sigilo que continua após o fim do vínculo — comprometendo-me a cumpri-los fielmente.\n\nEstou ciente de que todo incidente envolvendo IA deve ser comunicado imediatamente à Tecnologia da Informação e ao Encarregado (DPO), e de que o descumprimento desta política ou do PRO-TI-IA-001 sujeita-me às medidas previstas na cláusula 3.9.9 do Termo Unificado de Compromissos — orientação, advertência, suspensão ou dispensa, conforme a gravidade e a reincidência —, além da suspensão imediata do acesso à ferramenta ou solução envolvida.\n\nAtibaia/SP, ______ de ______________________ de ________.\n\nAssinatura eletrônica do colaborador',
      perguntas_quiz: [
        {
          id: 'ia_q1',
          pergunta:
            'O que a Política de Uso de IA busca evitar ao proibir ferramentas e soluções "fora do controle da empresa"?',
          opcoes: [
            'O uso de IA em horário de expediente',
            'O surgimento de ferramentas e soluções fora do controle da empresa (Shadow AI), que podem expor informações da Prafesta',
            'O uso de computadores corporativos por estagiários',
            'A contratação de consultoria externa em tecnologia',
          ],
          respostaCorreta: 1,
          explicacao:
            'Conforme a Seção 1 (Objetivo), a política incentiva o uso de IA para ganhar tempo e qualidade, com segurança, evitando que informações da empresa sejam expostas e que surjam ferramentas e soluções fora do controle da empresa — o chamado Shadow AI.',
        },
        {
          id: 'ia_q2',
          pergunta:
            'Quais ferramentas de IA podem ser usadas nas atividades da empresa, segundo o princípio 2 da política?',
          opcoes: [
            'Qualquer ferramenta gratuita encontrada na internet',
            'Somente as ferramentas de IA e contas autorizadas conforme o PRO-TI-IA-001 (procedimento de nível 2)',
            'Apenas as ferramentas instaladas no computador corporativo',
            'Somente as ferramentas indicadas por colegas da mesma área',
          ],
          respostaCorreta: 1,
          explicacao:
            'Conforme o princípio 2 (Ferramentas autorizadas), atividades da empresa usam ferramentas de IA e contas autorizadas conforme o PRO-TI-IA-001, que lista as ferramentas homologadas (FOR-TI-IA-001).',
        },
        {
          id: 'ia_q3',
          pergunta:
            'Sobre senhas, credenciais e dados pessoais em ferramentas de IA, o que estabelece o princípio 3 (Dado certo)?',
          opcoes: [
            'Senhas podem ser inseridas se a conversa for apagada em seguida',
            'Dados pessoais podem ser inseridos em qualquer ferramenta corporativa',
            'Senhas e credenciais nunca entram em ferramenta de IA, e dados pessoais seguem a LGPD (Lei nº 13.709/2018)',
            'Credenciais podem ser usadas apenas para agilizar logins em sites da empresa',
          ],
          respostaCorreta: 2,
          explicacao:
            'Conforme o princípio 3 (Dado certo), o tipo de informação define em qual ferramenta ela pode entrar, conforme a classificação do PRO-TI-IA-001; dados pessoais seguem a LGPD (Lei nº 13.709/2018) e senhas e credenciais NUNCA entram em ferramenta de IA.',
        },
        {
          id: 'ia_q4',
          pergunta:
            'O que determina o princípio 4 (Humano no controle) sobre o resultado produzido por uma IA?',
          opcoes: [
            'Pode ser enviado ao cliente diretamente pela IA, que revisa o próprio conteúdo',
            'Deve ser revisado por uma pessoa antes de ser enviado, publicado ou usado em decisão',
            'Dispensa revisão quando o texto gerado parece bem escrito',
            'Só precisa de revisão quando usado em documentos oficiais de qualidade',
          ],
          respostaCorreta: 1,
          explicacao:
            'Conforme o princípio 4 (Humano no controle), todo resultado de IA é revisado por uma pessoa antes de ser enviado, publicado ou usado em decisão; soluções automáticas são validadas antes de entrar em uso e acompanhadas por amostragem.',
        },
        {
          id: 'ia_q5',
          pergunta:
            'Quando um cliente ou terceiro interage com uma IA da Prafesta, o que garante o princípio 5 (Transparência)?',
          opcoes: [
            'Que ele não precisa ser informado de que fala com uma IA',
            'Que a IA pode se passar por um atendente humano para agilizar o atendimento',
            'Que clientes e terceiros sabem quando falam com uma IA e podem pedir atendimento humano',
            'Que apenas o gerente pode autorizar o atendimento por IA',
          ],
          respostaCorreta: 2,
          explicacao:
            'Conforme o princípio 5 (Transparência), clientes e terceiros sabem quando falam com uma IA e podem pedir atendimento humano.',
        },
        {
          id: 'ia_q6',
          pergunta:
            'A quem pertence o material (textos, códigos, imagens) produzido com auxílio de IA nas atividades da empresa?',
          opcoes: [
            'Ao colaborador que operou a ferramenta de IA',
            'Ao fornecedor da ferramenta de IA',
            'À PRAFESTA (cláusula 3.9.5 do Termo Unificado), e o dever de sigilo continua após o fim do vínculo (cláusula 3.8)',
            'Ao Comitê de IA, que distribui o uso entre as áreas',
          ],
          respostaCorreta: 2,
          explicacao:
            'Conforme o princípio 9 (Propriedade e sigilo), tudo o que for produzido com IA nas atividades da empresa pertence à Prafesta (cláusula 3.9.5 do Termo Unificado), e o dever de sigilo continua após o fim do vínculo (cláusula 3.8).',
        },
        {
          id: 'ia_q7',
          pergunta:
            'Ao identificar um incidente envolvendo IA (ex.: dado sigiloso inserido por engano em uma ferramenta), o que o colaborador deve fazer, segundo o princípio 10?',
          opcoes: [
            'Aguardar para ver se o problema se resolve sozinho antes de contar a alguém',
            'Apagar o histórico da ferramenta e registrar apenas no grupo da equipe',
            'Comunicar imediatamente à TI e ao Encarregado (DPO) — e quem comunica espontaneamente tem isso considerado como atenuante',
            'Apenas registrar o ocorrido na próxima reunião de resultados',
          ],
          respostaCorreta: 2,
          explicacao:
            'Conforme o princípio 10 (Comunicação de incidentes), incidentes com IA são comunicados à TI e ao Encarregado (DPO) imediatamente, e quem comunica espontaneamente tem isso considerado como atenuante.',
        },
        {
          id: 'ia_q8',
          pergunta:
            'Quais as consequências do descumprimento da política ou do PRO-TI-IA-001, conforme a Seção 5 (cláusula 3.9.9 do Termo Unificado)?',
          opcoes: [
            'Apenas uma conversa informal, sem registro, independentemente da gravidade',
            'Somente multa descontada em folha de pagamento',
            'Nenhuma, pois o uso de IA é facultativo',
            'Orientação, advertência, suspensão ou dispensa, conforme a gravidade e a reincidência, além da suspensão imediata do acesso à ferramenta ou solução envolvida',
          ],
          respostaCorreta: 3,
          explicacao:
            'Conforme a Seção 5 (Monitoramento e descumprimento), o descumprimento segue a cláusula 3.9.9 do Termo Unificado: orientação, advertência, suspensão ou dispensa, conforme a gravidade e a reincidência, além da suspensão imediata do acesso à ferramenta ou solução envolvida.',
        },
      ],
    }

    let rec
    try {
      rec = app.findFirstRecordByData('documentos', 'codigo', doc5Data.codigo)
    } catch (_) {
      rec = new Record(docsCol)
    }
    rec.set('titulo', doc5Data.titulo)
    rec.set('subtitulo', doc5Data.subtitulo)
    rec.set('codigo', doc5Data.codigo)
    rec.set('revisao', doc5Data.revisao)
    rec.set('data_publicacao', doc5Data.data_publicacao)
    rec.set('ementa', doc5Data.ementa)
    rec.set('conteudo', doc5Data.ementa)
    rec.set('secoes', JSON.stringify(doc5Data.secoes))
    rec.set('declaracao_verbatim', doc5Data.declaracao_verbatim)
    rec.set('local_padrao', doc5Data.local_padrao)
    rec.set('perguntas_quiz', JSON.stringify(doc5Data.perguntas_quiz))
    rec.set('ativo', doc5Data.ativo)
    rec.set('ordem', doc5Data.ordem)
    app.save(rec)
  },
  (app) => {
    // down: remove o documento da Política de Uso de IA, se existir
    try {
      const rec = app.findFirstRecordByData('documentos', 'codigo', 'POL-TI-IA-001')
      app.delete(rec)
    } catch (_) {}
  },
)
