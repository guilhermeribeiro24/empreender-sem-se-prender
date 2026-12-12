/*
 * CONFIGURAÇÃO DO SITE
 * 1. Altere introTitle e introText para personalizar a landing page.
 * 2. Para adicionar um vídeo, preencha o campo videoUrl da aula com o link do YouTube.
 *    Exemplo: videoUrl: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
 * 3. Não altere os identificadores (id) das aulas: eles são usados para salvar o progresso.
 */
window.SITE_CONFIG = {
  introTitle: "Do primeiro passo à empresa estruturada",
  introText: "Empreender envolve decisões importantes. Nesta trilha, você vai percorrer os principais cuidados para transformar uma ideia em um negócio organizado, formalizado e preparado para crescer. Avance no seu ritmo, assista às aulas e acompanhe seu progresso em cada etapa.",
  introButton: "Começar a trilha",
  courseName: "Empreender sem se prender"
};

window.TRILHA_DATA = [
  {
    id: "modulo-1",
    number: 1,
    title: "Do Rascunho ao Negócio Real (Validação e Viabilidade)",
    sections: [
      { id: "1.1", title: "Diagnóstico da Ideia e Proposta de Valor", lessons: [
        { id: "1.1.1", title: "Identificar o problema real do cliente e definir o público-alvo", videoUrl: "https://youtube.com/shorts/E12gZ145STc?feature=share" },
        { id: "1.1.2", title: "Estruturar a oferta mínima viável (MVP) antes de gastar com estrutura física ou burocracia", videoUrl: "https://youtube.com/shorts/ww-YgwnQz18?feature=share" }
      ]},
      { id: "1.2", title: "Viabilidade Financeira Básica", lessons: [
        { id: "1.2.1", title: "Listar custos iniciais (investimento) e custos fixos mensais (manutenção)", videoUrl: "https://youtube.com/shorts/CQfn3SaPC6I?feature=share" },
        { id: "1.2.2", title: "Calcular o preço de venda, margem de contribuição e ponto de equilíbrio", videoUrl: "https://youtube.com/shorts/BmdJLo3LY2Y?feature=share" }
      ]},
      { id: "1.3", title: "Momento Certo para Formalizar", lessons: [
        { id: "1.3.1", title: "Avaliar testes iniciais como pessoa física/autônomo dentro da legalidade", videoUrl: "https://youtube.com/shorts/HEINmEnLceE?feature=share" },
        { id: "1.3.2", title: "Definir os gatilhos de faturamento ou risco que exigem a abertura imediata do CNPJ", videoUrl: "" }
      ]}
    ]
  },
  {
    id: "modulo-2",
    number: 2,
    title: "Natureza Jurídica — Qual Formato Cabe no Seu Negócio?",
    sections: [
      { id: "2.1", title: "Conceito de Personalidade Jurídica e Proteção Patrimonial", lessons: [
        { id: "2.1.1", title: "Entender a separação entre bens da pessoa física (CPF) e bens da empresa (CNPJ)", videoUrl: "https://youtube.com/shorts/PLveYF7BPl4?feature=share" },
        { id: "2.1.2", title: "Conhecer as exceções legais (desconsideração da personalidade jurídica por fraude ou confusão patrimonial)", videoUrl: "" }
      ]},
      { id: "2.2", title: "Opções para Quem Empreende Sozinho", lessons: [
        { id: "2.2.1", title: "Analisar o MEI: teto de faturamento, atividades permitidas, custo fixo mensal e vedações", videoUrl: "" },
        { id: "2.2.2", title: "Analisar a SLU (Sociedade Limitada Unipessoal): funcionamento sem sócios e sem limite de faturamento", videoUrl: "https://youtube.com/shorts/QFHje1JhYk0?feature=share" }
      ]},
      { id: "2.3", title: "Opções para Quem Empreende com Sócios", lessons: [
        { id: "2.3.1", title: "Estruturar uma Sociedade Limitada (LTDA): divisão de cotas e responsabilidade limitada ao capital social", videoUrl: "https://youtube.com/shorts/pFZ4mP8t8ro?feature=share" },
        { id: "2.3.2", title: "Comparar critérios de escolha (faturamento esperado, número de sócios, entrada de investidores e atividade exercida)", videoUrl: "" }
      ]}
    ]
  },
  {
    id: "modulo-3",
    number: 3,
    title: "CNAE, Viabilidade e o Passo a Passo da Abertura",
    sections: [
      { id: "3.1", title: "Enquadramento da Atividade (CNAE)", lessons: [
        { id: "3.1.1", title: "Pesquisar e selecionar o CNAE principal e os CNAEs secundários", videoUrl: "" },
        { id: "3.1.2", title: "Verificar impactos do CNAE na tributação, permissão para o MEI e exigência de licenças", videoUrl: "https://youtube.com/shorts/R1tvXuzOfVM?feature=share" }
      ]},
      { id: "3.2", title: "Consulta Prévia e Documentação Base", lessons: [
        { id: "3.2.1", title: "Realizar a consulta de viabilidade de nome empresarial e endereço na prefeitura/Junta Comercial", videoUrl: "" },
        { id: "3.2.2", title: "Redigir o Contrato Social (ou Requerimento/CCMEI) definindo administração, capital e objeto social", videoUrl: "" }
      ]},
      { id: "3.3", title: "Registro Oficial e Licenciamento", lessons: [
        { id: "3.3.1", title: "Protocolar o registro na Junta Comercial e obter o CNPJ (incluindo o formato alfanumérico vigente)", videoUrl: "https://youtube.com/shorts/kww0eyfpdaQ?si=n57mvHYDVOpm7RIh" },
        { id: "3.3.2", title: "Emitir inscrições estadual/municipal, alvará de funcionamento e licenças específicas (Vigilância Sanitária, Bombeiros, etc.)", videoUrl: "https://youtube.com/shorts/kww0eyfpdaQ" }
      ]}
    ]
  },
  {
    id: "modulo-4",
    number: 4,
    title: "Tributação e a Transição da Reforma Tributária",
    sections: [
      { id: "4.1", title: "Regimes Tributários Vigentes", lessons: [
        { id: "4.1.1", title: "Compreender o Simples Nacional (guia única DAS, anexos e Fator R)", videoUrl: "" },
        { id: "4.1.2", title: "Compreender o Lucro Presumido e o Lucro Real (quando fazem sentido para margens baixas ou faturamento alto)", videoUrl: "" }
      ]},
      { id: "4.2", title: "A Reforma Tributária do Consumo na Prática", lessons: [
        { id: "4.2.1", title: "Entender a substituição gradual dos tributos atuais pela CBS (federal) e pelo IBS (estadual/municipal)", videoUrl: "" },
        { id: "4.2.2", title: "Mapear o cronograma de transição (início da cobrança efetiva em 2027 e adaptação até 2033) e seus efeitos na precificação", videoUrl: "" }
      ]},
      { id: "4.3", title: "Planejamento Tributário Preventivo", lessons: [
        { id: "4.3.1", title: "Simular cenários de impostos com um contador antes de escolher o regime anual", videoUrl: "" },
        { id: "4.3.2", title: "Evitar erros comuns de classificação fiscal de produtos (NCM) e serviços", videoUrl: "" }
      ]}
    ]
  },
  {
    id: "modulo-5",
    number: 5,
    title: "Contabilidade, Finanças e Emissão de Notas Fiscais",
    sections: [
      { id: "5.1", title: "Organização Financeira e Separação de Contas", lessons: [
        { id: "5.1.1", title: "Abrir conta bancária PJ e proibir o pagamento de despesas pessoais pelo caixa da empresa", videoUrl: "" },
        { id: "5.1.2", title: "Definir o pró-labore (remuneração pelo trabalho do sócio) e a distribuição de lucros", videoUrl: "" }
      ]},
      { id: "5.2", title: "Emissão de Documentos Fiscais", lessons: [
        { id: "5.2.1", title: "Diferenciar os tipos de nota fiscal (NF-e para produtos, NFS-e para serviços e NFC-e para consumidor final)", videoUrl: "" },
        { id: "5.2.2", title: "Configurar certificado digital e emissor de notas para cumprir a obrigatoriedade de emissão", videoUrl: "" }
      ]},
      { id: "5.3", title: "Rotina Contábil Mensal", lessons: [
        { id: "5.3.1", title: "Organizar o envio mensal de extratos bancários, notas emitidas/recebidas e comprovantes ao contador", videoUrl: "" },
        { id: "5.3.2", title: "Acompanhar guias de impostos e certidões negativas para manter a regularidade fiscal", videoUrl: "" }
      ]}
    ]
  },
  {
    id: "modulo-6",
    number: 6,
    title: "Contratos e Prevenção de Processos Cíveis e Comerciais",
    sections: [
      { id: "6.1", title: "Fundamentos da Blindagem Contratual", lessons: [
        { id: "6.1.1", title: "Substituir acordos verbais e mensagens soltas por contratos escritos objetivos", videoUrl: "" },
        { id: "6.1.2", title: "Redigir cláusulas essenciais: objeto/escopo detalhado, prazos, valores, reajuste, rescisão, multa e foro", videoUrl: "" }
      ]},
      { id: "6.2", title: "Contratos com Clientes, Fornecedores e Parceiros", lessons: [
        { id: "6.2.1", title: "Criar modelos padrão de proposta comercial e contrato de prestação de serviço/fornecimento", videoUrl: "" },
        { id: "6.2.2", title: "Documentar aprovações, entregas e alterações de escopo para evitar cobranças indevidas ou disputas judiciais", videoUrl: "" }
      ]},
      { id: "6.3", title: "Acordo de Sócios e Prevenção de Conflitos Internos", lessons: [
        { id: "6.3.1", title: "Estabelecer regras para tomada de decisão, divisão de tarefas e distribuição de resultados", videoUrl: "" },
        { id: "6.3.2", title: "Definir mecanismos de saída de sócio, avaliação de cotas e resolução de impasses sem paralisar a empresa", videoUrl: "" }
      ]}
    ]
  },
  {
    id: "modulo-7",
    number: 7,
    title: "Código de Defesa do Consumidor (CDC), LGPD e Regras Digitais",
    sections: [
      { id: "7.1", title: "Obrigações nas Relações de Consumo (CDC)", lessons: [
        { id: "7.1.1", title: "Aplicar regras de transparência na oferta, precificação clara e prevenção contra publicidade enganosa", videoUrl: "" },
        { id: "7.1.2", title: "Gerenciar prazos de garantia legal, trocas por defeito e o direito de arrependimento (7 dias para compras fora do estabelecimento)", videoUrl: "" }
      ]},
      { id: "7.2", title: "Adequação Básica à LGPD (Proteção de Dados)", lessons: [
        { id: "7.2.1", title: "Mapear quais dados pessoais a empresa coleta (cadastros, formulários, WhatsApp, cookies) e definir a base legal", videoUrl: "" },
        { id: "7.2.2", title: "Implementar políticas de privacidade, armazenamento seguro e canal para atendimento de solicitações dos titulares", videoUrl: "" }
      ]},
      { id: "7.3", title: "Regras para Vendas e Presença Digital", lessons: [
        { id: "7.3.1", title: "Inserir dados obrigatórios da empresa (CNPJ, razão social, endereço e canais de atendimento) no site e redes sociais", videoUrl: "" },
        { id: "7.3.2", title: "Redigir Termos de Uso e Políticas de Troca/Devolução alinhados ao comércio eletrônico", videoUrl: "" }
      ]}
    ]
  },
  {
    id: "modulo-8",
    number: 8,
    title: "Equipe, Contratação e Riscos Trabalhistas",
    sections: [
      { id: "8.1", title: "Modalidades de Contratação Legal", lessons: [
        { id: "8.1.1", title: "Conhecer os custos, encargos e obrigações da contratação via CLT", videoUrl: "" },
        { id: "8.1.2", title: "Entender alternativas específicas: estágio (Lei do Estágio), jovem aprendiz e contratação temporária", videoUrl: "" }
      ]},
      { id: "8.2", title: "Terceirização e Contratação de Prestadores PJ", lessons: [
        { id: "8.2.1", title: "Identificar os requisitos do vínculo empregatício (pessoalidade, habitualidade, subordinação e onerosidade)", videoUrl: "" },
        { id: "8.2.2", title: "Evitar a pejotização irregular para não gerar passivos trabalhistas e multas fiscais", videoUrl: "" }
      ]},
      { id: "8.3", title: "Boas Práticas na Gestão de Pessoas", lessons: [
        { id: "8.3.1", title: "Formalizar admissões (exames, registro, contratos) e manter controle adequado de jornada", videoUrl: "" },
        { id: "8.3.2", title: "Conduzir feedbacks documentados e procedimentos corretos de desligamento", videoUrl: "" }
      ]}
    ]
  },
  {
    id: "modulo-9",
    number: 9,
    title: "Propriedade Intelectual, Marca e Ativos Digitais",
    sections: [
      { id: "9.1", title: "Proteção do Nome e da Marca", lessons: [
        { id: "9.1.1", title: "Diferenciar o registro na Junta Comercial (razão social) do registro de marca no INPI", videoUrl: "" },
        { id: "9.1.2", title: "Realizar busca de anterioridade no INPI e protocolar o pedido de registro nas classes corretas", videoUrl: "" }
      ]},
      { id: "9.2", title: "Direitos Autorais e Criações da Empresa", lessons: [
        { id: "9.2.1", title: "Proteger identidade visual, textos, fotografias, vídeos, softwares e materiais didáticos", videoUrl: "" },
        { id: "9.2.2", title: "Incluir cláusulas de cessão total de direitos patrimoniais em contratos com freelancers, designers e agências", videoUrl: "" }
      ]},
      { id: "9.3", title: "Preservação de Ativos Digitais", lessons: [
        { id: "9.3.1", title: "Registrar domínios (.com.br / .com) e perfis oficiais em nome da empresa (CNPJ), nunca em contas pessoais de terceiros", videoUrl: "" },
        { id: "9.3.2", title: "Monitorar uso indevido da marca por concorrentes e aplicar notificações extrajudiciais quando necessário", videoUrl: "" }
      ]}
    ]
  },
  {
    id: "modulo-10",
    number: 10,
    title: "Rotina de Conformidade e Plano de Ação de 90 Dias",
    sections: [
      { id: "10.1", title: "Calendário de Conformidade (Compliance)", lessons: [
        { id: "10.1.1", title: "Estruturar a rotina mensal (fechamento financeiro, notas, impostos e folha/pró-labore)", videoUrl: "" },
        { id: "10.1.2", title: "Estruturar a rotina anual (declarações anuais, renovação de alvarás/licenças e revisão contratual)", videoUrl: "" }
      ]},
      { id: "10.2", title: "Gestão de Riscos e Quando Buscar Ajuda Especializada", lessons: [
        { id: "10.2.1", title: "Reconhecer sinais de alerta (notificações judiciais, autuações fiscais, conflitos societários ou expansão acelerada)", videoUrl: "" },
        { id: "10.2.2", title: "Definir o papel preventivo do advogado e do contador na tomada de decisões estratégicas", videoUrl: "" }
      ]},
      { id: "10.3", title: "Plano Prático de Lançamento (30, 60 e 90 Dias)", lessons: [
        { id: "10.3.1", title: "Dias 1 a 30: validação final, escolha do formato jurídico, CNAE e abertura do CNPJ", videoUrl: "" },
        { id: "10.3.2", title: "Dias 31 a 60: abertura de conta PJ, emissão de notas, registro de marca e contratos padrão", videoUrl: "" },
        { id: "10.3.3", title: "Dias 61 a 90: operação assistida, adequação CDC/LGPD e primeira revisão financeira e tributária", videoUrl: "" }
      ]}
    ]
  }
];
