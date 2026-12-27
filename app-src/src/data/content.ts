export type Locale = 'pt' | 'en';
export type Theme = 'dark' | 'light';
export type CaseStudyArea = 'all' | 'agentes' | 'backend' | 'dados' | 'cyber' | 'infra' | 'web';

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface DiagramNodeInfo {
  id: string;
  label: string;
  shortRole: string;
  description: string;
  details: string[];
}

export interface CycleStage {
  id: string;
  label: string;
  summary: string;
  guardrail: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  areas: Exclude<CaseStudyArea, 'all'>[];
  primaryArea: Exclude<CaseStudyArea, 'all'>;
  headline: string;
  metric?: string;
  stack: string;
  problem: string;
  approach: string;
  deliverables: string[];
  metricsSummary: string;
  diagramType:
    | 'pipeline'
    | 'rag'
    | 'builder'
    | 'voice'
    | 'patterns'
    | 'guard'
    | 'scanner'
    | 'siem'
    | 'protocol'
    | 'network'
    | 'signal'
    | 'search';
}

export interface MethodologyPillar {
  id: 'spec' | 'limits' | 'verify';
  title: string;
  statement: string;
  points: string[];
}

export interface PresentationItem {
  id: string;
  event: string;
  year: string;
  kind: string;
  title: string;
  description: string;
  location: string;
}

export interface BootcampItem {
  id: string;
  partner: string;
  program: string;
  hours: string;
  capstone: string;
  href: string;
  linkLabel: string;
}

export interface RepoAreaGroup {
  id: string;
  label: string;
  count: number;
  summary: string;
  highlights: string[];
}

export interface PortfolioContent {
  meta: {
    pageTitle: string;
    pageDescription: string;
    ogTitle: string;
    ogDescription: string;
    jobTitle: string;
    ogLocale: string;
    ogLocaleAlt: string;
  };
  nav: {
    opinBot: string;
    projects: string;
    studies: string;
    path: string;
    certificates: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    switchToLight: string;
    switchToDark: string;
    switchLanguage: string;
    skipToContent: string;
  };
  hero: {
    kicker: string;
    name: string;
    role: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    globeAlt: string;
    globeCaption: string;
  };
  proof: ProofMetric[];
  opinBot: {
    kicker: string;
    title: string;
    lead: string;
    codeCta: string;
    codeUrl: string;
    metrics: { value: string; label: string }[];
    diagramTitle: string;
    diagramHint: string;
    nodes: Record<string, DiagramNodeInfo>;
    nodeLabels: {
      user: string;
      userSub: string;
      daemon: string;
      daemonSub: string;
      agent: string;
      agentSub: string;
      tools: string;
      toolsSub: string;
      approvals: string;
      approvalsSub: string;
      memory: string;
      memorySub: string;
      goals: string;
      goalsSub: string;
    };
    selectedNodeHeading: string;
    columns: { title: string; body: string }[];
  };
  mainProjects: {
    kicker: string;
    title: string;
    subtitle: string;
    selfEvoPi: {
      title: string;
      meta: string;
      description: string;
      cycleHint: string;
      stages: CycleStage[];
      guardrailLabel: string;
      metrics: { value: string; label: string }[];
    };
    kodaros: {
      title: string;
      meta: string;
      description: string;
      imageAlt: string;
      metrics: { value: string; label: string }[];
    };
    cloud4All: {
      title: string;
      meta: string;
      description: string;
      imageAlt: string;
      metrics: { value: string; label: string }[];
    };
    garimpo: {
      title: string;
      meta: string;
      description: string;
      archiveNote: string;
      metrics: { value: string; label: string }[];
    };
  };
  evolith: {
    name: string;
    copy: string;
    cta: string;
    url: string;
  };
  caseStudies: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: { id: CaseStudyArea; label: string }[];
    areaLabels: Record<Exclude<CaseStudyArea, 'all'>, string>;
    openLabel: string;
    countLabel: (count: number) => string;
    modal: {
      close: string;
      problem: string;
      built: string;
      deliverables: string;
      metrics: string;
      stack: string;
      repoCta: string;
    };
    items: CaseStudy[];
  };
  repoExplorer: {
    title: string;
    subtitle: string;
    totalCount: number;
    totalLabel: string;
    note: string;
    profileCta: string;
    allLabel: string;
    filterAriaLabel: string;
    searchPlaceholder: string;
    clearSearch: string;
    emptyMessage: string;
    reposWord: string;
    showingLabel: (count: number) => string;
    areas: RepoAreaGroup[];
  };
  methodology: {
    kicker: string;
    title: string;
    subtitle: string;
    pillars: MethodologyPillar[];
  };
  presentations: {
    kicker: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    items: PresentationItem[];
  };
  credentials: {
    kicker: string;
    title: string;
    subtitle: string;
    summaryNote: string;
    tableHeaders: {
      program: string;
      hours: string;
      capstone: string;
      verify: string;
    };
    bootcamps: BootcampItem[];
    educationTitle: string;
    educationSubtitle: string;
    education: { institution: string; degree: string; detail: string }[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    availability: string;
    copyEmail: string;
    copiedEmail: string;
    cvPtLabel: string;
    cvEnLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    xLabel: string;
  };
  footer: {
    line: string;
    backToTop: string;
  };
}

export const LINKS = {
  opinBotRepo: 'https://github.com/KelvinOliveiraCode/opin-bot',
  github: 'https://github.com/KelvinOliveiraCode',
  linkedin: 'https://www.linkedin.com/in/kelvin-oliveira-code',
  x: 'https://x.com/KelvinOlidev',
  email: 'kelvinrebelosw@gmail.com',
  whatsapp: 'https://wa.me/5591986134599',
  whatsappDisplay: '+55 91 98613-4599',
  evolith: 'https://evolith-roan.vercel.app',
  cvPt: 'Kelvin_Oliveira_CV_PT.pdf',
  cvEn: 'Kelvin_Oliveira_CV_EN.pdf',
  ogImage: 'https://kelvinoliveiracode.github.io/portfolio/assets/og/kodaros.jpg',
};

export const IMAGES = {
  cloudAtlas: '/portfolio/assets/cloud-atlas.svg',
  kodarosSystems: '/portfolio/assets/kodaros-systems.svg',
  connepiStage: '/portfolio/assets/connepi-stage.svg',
};

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioContent> = {
  pt: {
    meta: {
      pageTitle: 'Kelvin Oliveira: Engenheiro de Sistemas de IA',
      pageDescription:
        'Portfólio de Kelvin Oliveira em Ananindeua, PA: agentes de IA, RAG, MCP, OPIN BOT, SelfEvoPI, backend e dados com Java/Spring Boot, JS/TS com Node, Python, Go e Rust.',
      ogTitle: 'Kelvin Oliveira: Engenheiro de Sistemas de IA',
      ogDescription:
        'Agentes de IA, sistemas verificáveis, automação e backend. Conheça OPIN BOT, SelfEvoPI, Kodaros, Cloud4All Brasil e 12 casos de estudo.',
      jobTitle: 'Engenheiro de Sistemas de IA',
      ogLocale: 'pt_BR',
      ogLocaleAlt: 'en_US',
    },
    nav: {
      opinBot: 'OPIN BOT',
      projects: 'Projetos',
      studies: 'Estudos',
      path: 'Percurso',
      certificates: 'Certificados',
      contact: 'Contato',
      menuOpen: 'Abrir menu de navegação',
      menuClose: 'Fechar menu de navegação',
      switchToLight: 'Ativar tema claro',
      switchToDark: 'Ativar tema escuro',
      switchLanguage: 'Switch to English',
      skipToContent: 'Pular para o conteúdo principal',
    },
    hero: {
      kicker: '',
      name: 'Kelvin Oliveira',
      role: 'Engenheiro de Sistemas de IA',
      summary:
        'Desenvolvedor júnior de IA e automação. Projeto agentes com limites claros, RAG, MCP e automações com n8n, com base forte em backend e dados em Java com Spring Boot, JavaScript e TypeScript com Node, Python, Go e Rust.',
      primaryCta: 'Explorar OPIN BOT',
      secondaryCta: 'Entrar em contato',
      globeAlt:
        'Globo pontilhado em dither com arcos ligando Ananindeua, no Pará, a 12 capitais pelo mundo',
      globeCaption: 'Arraste para girar',
    },
    proof: [
      {
        value: '118',
        label: 'repositórios públicos',
        context: 'no GitHub em código aberto',
      },
      {
        value: '15',
        label: 'páginas no ar',
        context: 'publicadas e acessíveis',
      },
      {
        value: '310h',
        label: 'em 7 bootcamps DIO',
        context: 'certificados verificáveis em 2026',
      },
      {
        value: '145',
        label: 'serviços mapeados',
        context: 'de 16 provedores no Cloud4All',
      },
      {
        value: '0,94',
        label: 'ROC AUC em fraude',
        context: 'sobre 284 mil transações',
      },
    ],
    opinBot: {
      kicker: '',
      title: 'OPIN BOT',
      lead: 'Assistente pessoal local executado como daemon Node.js sem nenhuma dependência npm. Combina interface web própria, Pi Coding Agent como motor, memória persistida em Markdown, aprovações com regras explícitas, registro de auditoria e metas em background com limites.',
      codeCta: 'Ver código no GitHub',
      codeUrl: LINKS.opinBotRepo,
      metrics: [
        { value: '138', label: 'testes rápidos · 142 na suíte completa' },
        { value: '0', label: 'dependências npm' },
        { value: 'Markdown', label: 'memória legível e local' },
        { value: 'Node.js', label: 'daemon com web própria' },
      ],
      diagramTitle: 'Arquitetura do sistema',
      diagramHint: 'Clique em qualquer bloco para inspecionar responsabilidades e limites.',
      selectedNodeHeading: 'Bloco selecionado',
      nodeLabels: {
        user: 'Usuário / Web local',
        userSub: 'Interface própria',
        daemon: 'Daemon Node.js',
        daemonSub: 'Sem dependências npm',
        agent: 'Pi Coding Agent',
        agentSub: 'Motor de execução',
        tools: 'Ferramentas e Especialistas',
        toolsSub: 'Pesquisa · Rotinas · Notícias',
        approvals: 'Aprovações e Auditoria',
        approvalsSub: 'Regras e registro',
        memory: 'Memória em Markdown',
        memorySub: 'Contexto local persistente',
        goals: 'Metas em background',
        goalsSub: 'Limites e execução controlada',
      },
      nodes: {
        user: {
          id: 'user',
          label: 'Usuário / Interface web local',
          shortRole: 'Entrada e supervisão',
          description:
            'Interface web servida localmente para acompanhar conversas, disparar comandos, revisar metas ativas e aprovar ou bloquear ações sensíveis.',
          details: [
            'Execução local sem depender de painéis externos',
            'Fila clara de aprovações pendentes com contexto da ação',
            'Consulta direta de histórico, notícias diárias e rotinas',
          ],
        },
        daemon: {
          id: 'daemon',
          label: 'Daemon Node.js sem dependências',
          shortRole: 'Orquestração e isolamento',
          description:
            'Processo central escrito apenas com módulos nativos do Node.js, eliminando árvore transitiva de pacotes npm e mantendo a superfície de ataque mínima.',
          details: [
            'Zero pacotes externos em produção',
            'Gerenciamento de sessões, rotas locais e fila de tarefas',
            'Isolamento entre pedidos síncronos e execução em segundo plano',
          ],
        },
        agent: {
          id: 'agent',
          label: 'Pi Coding Agent',
          shortRole: 'Motor de raciocínio e plano',
          description:
            'Atua como motor central para planejar passos, selecionar especialistas adequados, ler memória relevante e propor chamadas de ferramentas dentro dos limites configurados.',
          details: [
            'Decomposição de tarefas em etapas auditáveis',
            'Integração direta com contexto salvo em Markdown',
            'Encaminhamento controlado para especialistas por domínio',
          ],
        },
        tools: {
          id: 'tools',
          label: 'Ferramentas e Especialistas',
          shortRole: 'Execução modular',
          description:
            'Camada de capacidades separadas por função: especialistas focados, pesquisa de fundo, rotinas agendadas e síntese diária de notícias.',
          details: [
            'Pesquisa em segundo plano desacoplada do chat principal',
            'Rotinas recorrentes e boletim diário de notícias',
            'Separação clara de escopo entre cada especialista',
          ],
        },
        approvals: {
          id: 'approvals',
          label: 'Aprovações e Auditoria',
          shortRole: 'Portão de segurança',
          description:
            'Toda ação sensível passa por avaliação de regras antes de executar. O resultado fica registrado em trilha de auditoria para inspeção posterior.',
          details: [
            'Regras explícitas definem o que exige confirmação humana',
            'Registro estruturado de decisões, entradas e resultados',
            'Cobertura validada junto à suíte de 138 testes rápidos, 142 na suíte completa',
          ],
        },
        memory: {
          id: 'memory',
          label: 'Memória em Markdown',
          shortRole: 'Persistência transparente',
          description:
            'Preferências, decisões e contexto acumulado são armazenados em arquivos Markdown locais: legíveis, versionáveis e fáceis de corrigir à mão.',
          details: [
            'Sem dependência de banco vetorial opaco para fatos diretos',
            'Edição e auditoria humana com qualquer editor de texto',
            'Leitura e atualização controladas pelo daemon e pelo motor',
          ],
        },
        goals: {
          id: 'goals',
          label: 'Metas em background com limites',
          shortRole: 'Autonomia contida',
          description:
            'Permite delegar objetivos de fundo, como acompanhamento e pesquisa, sempre sob tetos definidos de escopo, tempo e intervenção.',
          details: [
            'Execução periódica subordinada a regras de parada',
            'Integração com rotinas e pesquisa de fundo',
            'Escalonamento para aprovação quando ultrapassa o limite',
          ],
        },
      },
      columns: [
        {
          title: 'Motor enxuto e auditável',
          body: 'Construir o daemon sem dependências npm reduz risco de cadeia de suprimentos, simplifica depuração e garante controle total sobre o ciclo de vida do processo local.',
        },
        {
          title: 'Memória e rotinas reais',
          body: 'Arquivos Markdown mantêm o estado compreensível fora da execução. Em paralelo, rotinas, pesquisa de fundo e notícias diárias alimentam decisões com continuidade.',
        },
        {
          title: 'Verificação automatizada',
          body: 'As regras de aprovação, limites de metas e fluxos críticos são exercitados por 138 testes rápidos, 142 na suíte completa antes de considerar qualquer alteração estável.',
        },
      ],
    },
    mainProjects: {
      kicker: '',
      title: 'Sistemas construídos com foco em controle e utilidade',
      subtitle:
        'Da evolução controlada de agentes de código ao catálogo aberto de nuvem e operação real de entregas.',
      selfEvoPi: {
        title: 'SelfEvoPI',
        meta: 'Versão 2.0.0 · Zero dependências · 1.303 testes',
        description:
          'Harness de agente de código autoevolutivo que transforma melhorias em um ciclo fechado, auditável e testado antes de promover qualquer mudança.',
        cycleHint: 'Selecione uma etapa do ciclo para ver seu papel.',
        guardrailLabel: 'Critério de passagem',
        metrics: [
          { value: '2.0.0', label: 'versão atual' },
          { value: '0', label: 'dependências' },
          { value: '1.303', label: 'testes automatizados' },
        ],
        stages: [
          {
            id: 'detect',
            label: 'detect',
            summary:
              'Identifica falhas recorrentes, regressões ou gargalos a partir de evidências reais de execução.',
            guardrail: 'Sinal reproduzível antes de abrir alteração.',
          },
          {
            id: 'specify',
            label: 'specify',
            summary:
              'Traduz o problema em especificação explícita com escopo fechado e critério mensurável de aceitação.',
            guardrail: 'Nenhuma mudança segue sem contrato claro.',
          },
          {
            id: 'generate',
            label: 'generate',
            summary: 'Produz o patch mínimo necessário para atender à especificação definida.',
            guardrail: 'Alteração restrita aos módulos autorizados.',
          },
          {
            id: 'verify',
            label: 'verify',
            summary:
              'Executa a suíte de 1.303 testes e checagens de regressão sobre o estado modificado.',
            guardrail: 'Falha em qualquer teste interrompe o fluxo.',
          },
          {
            id: 'gate',
            label: 'gate',
            summary:
              'Aplica portões determinísticos de política e segurança antes de aceitar o candidato.',
            guardrail: 'Bloqueio automático para violações de regra.',
          },
          {
            id: 'promote',
            label: 'promote',
            summary:
              'Promove apenas a versão aprovada por todas as etapas, preservando histórico rastreável.',
            guardrail: 'Reversão simples em caso de comportamento inesperado.',
          },
        ],
      },
      kodaros: {
        title: 'Kodaros',
        meta: 'Agentes de IA, bots, sistemas e automações',
        description:
          'Entrega de agentes de IA, bots de WhatsApp, sites, sistemas sob medida e automações operacionais. O ecossistema reúne 53 ferramentas próprias e um mostruário com 50 demos navegáveis.',
        imageAlt:
          'Blocos modulares de alumínio anodizado preto dispostos em grade sobre ardósia escura',
        metrics: [
          { value: '53', label: 'ferramentas próprias' },
          { value: '50', label: 'demos no mostruário' },
        ],
      },
      cloud4All: {
        title: 'Cloud4All Brasil',
        meta: 'Atlas aberto da nuvem · Apresentado no XV CONNEPI 2026',
        description:
          'Atlas aberto para estudar e comparar computação em nuvem sem jargão desnecessário. Reúne 145 serviços de 16 provedores, glossário técnico, módulos organizados e recomendador prático.',
        imageAlt:
          'Malha geométrica em dither ordenado com nós modulares interconectados em carmesim, prata e preto quente',
        metrics: [
          { value: '145', label: 'serviços catalogados' },
          { value: '16', label: 'provedores comparados' },
        ],
      },
      garimpo: {
        title: 'Garimpo',
        meta: 'Curadoria de ofertas · Encerrado em dezembro de 2026',
        description:
          'Projeto de curadoria estruturada de ofertas com 131 itens catalogados. O ciclo ativo foi encerrado em dezembro de 2026, mantendo o catálogo no ar como registro público de arquitetura e execução.',
        archiveNote: 'Status: encerrado em dezembro de 2026 · catálogo mantido no ar como registro',
        metrics: [
          { value: '131', label: 'itens catalogados' },
          { value: 'Dez 2026', label: 'encerramento registrado' },
        ],
      },
    },
    evolith: {
      name: 'Evolith',
      copy: 'Evolith, o habitat nativo dos agentes de fronteira. Preview previsto para janeiro/fevereiro de 2027.',
      cta: 'Abrir página de preview',
      url: LINKS.evolith,
    },
    caseStudies: {
      kicker: '',
      title: '12 frentes técnicas além dos projetos centrais',
      subtitle:
        'Filtre por área e abra cada estudo para ver problema, construção, entregas e métricas reais.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'agentes', label: 'Agentes' },
        { id: 'backend', label: 'Backend' },
        { id: 'dados', label: 'Dados' },
        { id: 'cyber', label: 'Cyber' },
        { id: 'infra', label: 'Infra' },
        { id: 'web', label: 'Web' },
      ],
      areaLabels: {
        agentes: 'Agentes',
        backend: 'Backend',
        dados: 'Dados',
        cyber: 'Cyber',
        infra: 'Infra',
        web: 'Web',
      },
      openLabel: 'Ler estudo',
      countLabel: (count: number) => `${count} ${count === 1 ? 'estudo' : 'estudos'}`,
      modal: {
        close: 'Fechar estudo de caso',
        problem: 'Problema',
        built: 'O que foi construído',
        deliverables: 'Entregas',
        metrics: 'Métricas e validação',
        stack: 'Base técnica',
        repoCta: 'Ver repositórios no GitHub',
      },
      items: [
        {
          id: 'fraude',
          title: 'Detecção de Fraude',
          areas: ['dados'],
          primaryArea: 'dados',
          headline: 'Classificação em base desbalanceada com 284 mil transações e ROC AUC 0,94.',
          metric: 'ROC AUC 0,94 · 284 mil transações',
          stack: 'Python · pandas · scikit-learn · XGBoost',
          problem:
            'Operações fraudulentas representam uma fração mínima das transações, o que torna acurácia global enganosa e exige priorizar sensibilidade sem disparar falsos positivos.',
          approach:
            'Pipeline de análise exploratória, tratamento de desbalanceamento, engenharia de atributos temporais e avaliação comparativa de classificadores orientada a curva ROC e precisão-revocação.',
          deliverables: [
            'Notebook e scripts de preparação de dados sem vazamento entre treino e teste',
            'Comparação de classificadores com curvas ROC e precisão-revocação',
            'Análise documentada de limiar considerando custo de falso positivo',
          ],
          metricsSummary: 'ROC AUC 0,94 avaliado sobre 284 mil transações.',
          diagramType: 'pipeline',
        },
        {
          id: 'rag-bancario',
          title: 'Agente de Suporte Bancário RAG',
          areas: ['agentes'],
          primaryArea: 'agentes',
          headline:
            'Recuperação fundamentada em base documental para respostas rastreáveis de atendimento.',
          stack: 'RAG · Python · Embeddings · Prompting estruturado',
          problem:
            'Modelos de linguagem puros tendem a responder políticas bancárias com confiança excessiva mesmo quando não há fonte válida no contexto.',
          approach:
            'Arquitetura RAG separando indexação de trechos, recuperação por relevância e geração restrita ao conteúdo efetivamente recuperado, com citação de origem.',
          deliverables: [
            'Pipeline de ingestão, segmentação e indexação da base documental',
            'Fluxo de recuperação e geração com referência aos trechos usados',
            'Regra de recusa explícita para perguntas fora do acervo indexado',
          ],
          metricsSummary:
            'Avaliação qualitativa com consultas cobertas, ambíguas e fora de escopo (sem métrica numérica publicada).',
          diagramType: 'rag',
        },
        {
          id: 'javaforge',
          title: 'JavaForge',
          areas: ['backend', 'web'],
          primaryArea: 'web',
          headline: 'Construtor visual de interfaces Swing desenvolvido em Rust.',
          stack: 'Rust · Interface visual · Geração de código Swing',
          problem:
            'Montar layouts Swing manualmente em Java é repetitivo e propenso a erros de posicionamento e manutenção.',
          approach:
            'Ferramenta visual escrita em Rust que permite compor componentes em tela e exportar código Java Swing estruturado e legível.',
          deliverables: [
            'Canvas visual para composição e organização de componentes Swing',
            'Modelo de estado serializável da hierarquia da interface',
            'Exportador de código Java Swing limpo e sem runtime proprietário',
          ],
          metricsSummary:
            'Entrega verificada por paridade entre árvore visual e código Java exportado em layouts compostos (sem benchmark numérico publicado).',
          diagramType: 'builder',
        },
        {
          id: 'kodabudget',
          title: 'KodaBudget',
          areas: ['backend', 'agentes'],
          primaryArea: 'backend',
          headline: 'Assistente financeiro por voz construído com Java 21 e Spring AI.',
          stack: 'Java 21 · Spring Boot · Spring AI · Voz',
          problem:
            'Registrar gastos cotidianos exige fricção mínima; formulários longos reduzem a consistência de uso.',
          approach:
            'Backend em Java 21 usando Spring AI para interpretar comandos por voz, extrair intenção e valores estruturados e persistir lançamentos em categorias consistentes.',
          deliverables: [
            'Serviço backend em Java 21 com integração Spring AI para linguagem natural',
            'Extração estruturada de valor, categoria e intenção a partir da fala',
            'Validação determinística antes de persistir qualquer lançamento',
          ],
          metricsSummary:
            'Projeto prático da trilha CI&T Java AI Copilot (53h), validado em cenários de variação de fala e valores ambíguos.',
          diagramType: 'voice',
        },
        {
          id: 'kodapay',
          title: 'KodaPay',
          areas: ['backend'],
          primaryArea: 'backend',
          headline: 'API de pagamentos estruturada com 6 padrões de projeto GoF.',
          stack: 'Java 21 · Spring Boot · Padrões GoF · REST',
          problem:
            'Regras de pagamento costumam virar condicionais rígidas que dificultam adicionar novos métodos, notificações e políticas de validação.',
          approach:
            'Desenho modular aplicando 6 padrões GoF com papéis claros para desacoplar criação, execução, estratégias de cobrança e eventos do fluxo transacional.',
          deliverables: [
            'API REST em Java 21 e Spring Boot com contratos claros por operação',
            'Implementação coordenada de 6 padrões de projeto GoF',
            'Fluxo extensível de cobrança e notificação sem acoplamento no núcleo',
          ],
          metricsSummary:
            '6 padrões GoF implementados e verificados por contratos HTTP dentro da entrega do bootcamp CI&T Java AI Copilot (53h).',
          diagramType: 'patterns',
        },
        {
          id: 'bia',
          title: 'BIA',
          areas: ['agentes', 'dados'],
          primaryArea: 'agentes',
          headline: 'Agente financeiro projetado com foco anti-alucinação.',
          stack: 'GenAI · Dados financeiros · Validação de resposta',
          problem:
            'No contexto financeiro, números aproximados ou recomendações sem base nos dados do usuário destroem confiança imediatamente.',
          approach:
            'Agente ancorado nos registros fornecidos pelo usuário, separando dado calculado de explicação e recusando extrapolações sem lastro.',
          deliverables: [
            'Fluxo de resposta ancorado estritamente nos registros financeiros de entrada',
            'Bloqueio de estimativas inventadas quando faltam dados essenciais',
            'Mensagens transparentes indicando qual informação falta para concluir a análise',
          ],
          metricsSummary:
            'Projeto final do bootcamp Bradesco GenAI, Dados & Cyber (52h), testado com perguntas capciosas e bases incompletas.',
          diagramType: 'guard',
        },
        {
          id: 'scanner-cwe',
          title: 'Scanner de Pentest por CWE',
          areas: ['cyber'],
          primaryArea: 'cyber',
          headline: 'Varredura estruturada mapeando achados diretamente à taxonomia CWE.',
          stack: 'Cibersegurança · CWE · Python · Relatórios',
          problem:
            'Listas genéricas de alertas sem classificação dificultam priorizar correções de segurança em aplicações.',
          approach:
            'Scanner focado em identificar padrões de fragilidade e vincular cada ocorrência ao identificador CWE correspondente, facilitando triagem e remediação.',
          deliverables: [
            'Rotinas de inspeção orientadas a regras explícitas de detecção',
            'Classificação automática dos achados por identificador CWE',
            'Relatório estruturado para apoiar priorização de correção em laboratório',
          ],
          metricsSummary:
            'Validado em alvos controlados de laboratório comparando achados reportados com vulnerabilidades conhecidas (sem métrica externa publicada).',
          diagramType: 'scanner',
        },
        {
          id: 'siem-mitre',
          title: 'SIEM com regras MITRE ATT&CK',
          areas: ['cyber', 'dados'],
          primaryArea: 'cyber',
          headline:
            'Correlação de eventos de segurança orientada a táticas e técnicas MITRE ATT&CK.',
          stack: 'SIEM · MITRE ATT&CK · Regras de detecção · Logs',
          problem:
            'Volume alto de logs brutos esconde sequências suspeitas quando não há normalização nem mapeamento de comportamento.',
          approach:
            'Conjunto de regras de detecção estruturadas sobre eventos coletados, associando alertas às táticas e técnicas da matriz MITRE ATT&CK.',
          deliverables: [
            'Regras explicáveis de correlação sobre eventos de segurança',
            'Mapeamento direto de cada alerta para tática e técnica MITRE ATT&CK',
            'Separação de ruído rotineiro e eventos simulados de anomalia',
          ],
          metricsSummary:
            'Entrega validada com tráfego legítimo e eventos anômalos simulados em ambiente de estudo (sem número de produção publicado).',
          diagramType: 'siem',
        },
        {
          id: 'modbus-tcp',
          title: 'Modbus TCP do zero',
          areas: ['infra', 'cyber'],
          primaryArea: 'infra',
          headline:
            'Implementação direta do protocolo industrial Modbus TCP sem abstrações prontas.',
          stack: 'TCP/IP · Modbus TCP · Frames binários · Redes',
          problem:
            'Protocolos industriais costumam ser tratados como caixa-preta, dificultando entender tanto a operação quanto a exposição de segurança OT.',
          approach:
            'Construção manual do cabeçalho MBAP, montagem e leitura de quadros binários, códigos de função e comunicação cliente-servidor sobre sockets TCP.',
          deliverables: [
            'Parser e construtor manual de cabeçalho MBAP e quadros binários',
            'Suporte a comunicação cliente-servidor sobre sockets TCP puros',
            'Tratamento explícito de tamanho de quadro e códigos de exceção',
          ],
          metricsSummary:
            'Leitura e escrita validadas byte a byte contra registradores simulados em laboratório.',
          diagramType: 'protocol',
        },
        {
          id: 'vpc-3-camadas',
          title: 'VPC em 3 camadas',
          areas: ['infra'],
          primaryArea: 'infra',
          headline: 'Arquitetura de rede segmentada isolando acesso público, aplicação e dados.',
          stack: 'Cloud · VPC · Sub-redes · IaC · Segurança de rede',
          problem:
            'Expor aplicação e banco de dados na mesma superfície de rede amplia drasticamente o impacto de qualquer comprometimento.',
          approach:
            'Topologia em três camadas separadas (pública, aplicação privada e dados isolada) com tabelas de roteamento e regras de filtragem de menor privilégio.',
          deliverables: [
            'Segmentação em sub-redes pública, de aplicação privada e de dados isolada',
            'Tabelas de roteamento e regras explícitas de entrada e saída por camada',
            'Bloqueio de acesso direto da internet pública à camada de banco de dados',
          ],
          metricsSummary:
            '3 camadas de isolamento validadas por revisão de fluxos permitidos e bloqueados entre zonas.',
          diagramType: 'network',
        },
        {
          id: 'wifi-survey',
          title: 'Survey de Wi-Fi',
          areas: ['infra', 'cyber'],
          primaryArea: 'infra',
          headline: 'Levantamento de cobertura, canais e interferência em redes sem fio.',
          stack: 'Redes sem fio · RF · Análise de canal · Diagnóstico',
          problem:
            'Quedas intermitentes e baixa vazão frequentemente nascem de sobreposição de canais e zonas mortas invisíveis sem medição.',
          approach:
            'Coleta sistemática de intensidade de sinal, ocupação espectral e parâmetros de pontos de acesso para embasar ajustes de canal e posicionamento.',
          deliverables: [
            'Levantamento de intensidade de sinal e ocupação de canais por ambiente',
            'Separação diagnóstica entre interferência RF e falha de configuração',
            'Recomendações práticas de reorganização de canais e posicionamento',
          ],
          metricsSummary:
            'Entrega documentada com comparação antes e depois da reorganização de canais (sem métrica consolidada publicada).',
          diagramType: 'signal',
        },
        {
          id: 'tfidf',
          title: 'Busca TF-IDF própria',
          areas: ['dados', 'web'],
          primaryArea: 'dados',
          headline: 'Motor de busca lexical implementado do zero com ponderação TF-IDF.',
          stack: 'TF-IDF · Tokenização · Índice invertido · Interface web',
          problem:
            'Entender relevância lexical exige ir além de wrappers prontos e lidar diretamente com normalização, peso de termos e ranqueamento.',
          approach:
            'Implementação própria de tokenização, cálculo de frequência de termo e frequência inversa de documento com ordenação por similaridade sobre interface leve de consulta.',
          deliverables: [
            'Tokenização, normalização e construção de índice invertido do zero',
            'Cálculo transparente de peso TF-IDF e ranqueamento por similaridade',
            'Interface web leve para testar consultas em tempo real',
          ],
          metricsSummary:
            'Verificado com consultas de termos raros, termos comuns e cenários sem correspondência.',
          diagramType: 'search',
        },
      ],
    },
    repoExplorer: {
      title: 'Explorador de repositórios',
      subtitle: 'Classificação dos 118 repositórios públicos no GitHub por área técnica.',
      totalCount: 118,
      totalLabel: 'repositórios públicos no GitHub',
      note: 'Classificação real por área com destaque apenas para os projetos já citados nesta página. O índice completo em tempo real está no perfil do GitHub.',
      profileCta: 'Abrir todos no GitHub',
      allLabel: 'Todos',
      filterAriaLabel: 'Filtrar repositórios por área',
      searchPlaceholder: 'Buscar área ou projeto',
      clearSearch: 'Limpar busca',
      emptyMessage: 'Nenhuma área encontrada para essa busca.',
      reposWord: 'repos',
      showingLabel: (count: number) => `Exibindo ${count} de 118 repositórios`,
      areas: [
        {
          id: 'dados',
          label: 'Dados',
          count: 28,
          summary: 'Pipelines em Python, análise exploratória, classificação, RAG e busca lexical.',
          highlights: ['Detecção de Fraude', 'Busca TF-IDF própria', 'BIA', 'Agente de Suporte Bancário RAG'],
        },
        {
          id: 'web',
          label: 'Web',
          count: 26,
          summary: 'Catálogos abertos, interfaces interativas, automações web e páginas no ar.',
          highlights: ['Cloud4All Brasil', 'Garimpo', 'Kodaros', 'JavaForge'],
        },
        {
          id: 'infra',
          label: 'Infraestrutura',
          count: 24,
          summary: 'Redes TCP/IP, protocolos industriais, segmentação VPC e diagnóstico RF.',
          highlights: ['Modbus TCP do zero', 'VPC em 3 camadas', 'Survey de Wi-Fi'],
        },
        {
          id: 'cyber',
          label: 'Cibersegurança',
          count: 21,
          summary: 'Segurança ofensiva/defensiva em laboratório, CWE e correlação MITRE ATT&CK.',
          highlights: ['Scanner de Pentest por CWE', 'SIEM com regras MITRE ATT&CK'],
        },
        {
          id: 'ti',
          label: 'TI e suporte',
          count: 12,
          summary: 'Estudos de base, scripts utilitários e suporte técnico em Ciência da Computação e ADS.',
          highlights: [],
        },
        {
          id: 'backend',
          label: 'Backend',
          count: 11,
          summary: 'Daemons Node.js, harnesses de agente, APIs REST, Java 21, Spring Boot e padrões GoF.',
          highlights: ['OPIN BOT', 'SelfEvoPI', 'KodaPay', 'KodaBudget'],
        },
      ],
    },
    methodology: {
      kicker: '',
      title: 'Três princípios aplicados antes de colocar um sistema no ar',
      subtitle:
        'Sem abstração prematura nem automação opaca: clareza no contrato, contenção no risco e prova executável.',
      pillars: [
        {
          id: 'spec',
          title: 'Especificação',
          statement:
            'Antes de escrever código ou conectar um modelo, defino entrada, saída, invariantes e o que constitui falha.',
          points: [
            'Contratos curtos evitam escopo difuso em agentes e APIs',
            'Estado persistido em formatos legíveis como Markdown ou esquemas claros',
            'Critérios de aceitação escritos antes da implementação',
          ],
        },
        {
          id: 'limits',
          title: 'Limites',
          statement:
            'Autonomia sem teto vira risco operacional. Todo agente, rotina ou integração nasce com fronteira explícita.',
          points: [
            'Regras de aprovação humana para ações sensíveis',
            'Dependências mínimas para reduzir risco e manter controle',
            'Orçamento claro de execução em metas de fundo',
          ],
        },
        {
          id: 'verify',
          title: 'Verificação',
          statement:
            'Confiança vem de teste que executa e resultado mensurável, não de impressão visual ou demonstração única.',
          points: [
            'Suítes automatizadas antes de promover mudanças (138 testes rápidos / 142 na suíte completa no OPIN BOT, 1.303 no SelfEvoPI)',
            'Avaliação honesta de métricas como ROC AUC 0,94 em desbalanceamento',
            'Registro de auditoria para reproduzir qualquer decisão tomada',
          ],
        },
      ],
    },
    presentations: {
      kicker: '',
      title: 'Compartilhamento técnico e pesquisa aplicada em 2026',
      subtitle:
        'Atuação em congresso nacional e evento de extensão levando projetos construídos na prática.',
      imageAlt:
        'Auditório universitário moderno com arquitetura de concreto e madeira iluminado por feixe de luz natural',
      items: [
        {
          id: 'connepi',
          event: 'XV CONNEPI 2026',
          year: '2026',
          kind: 'Resumo expandido aprovado e apresentado',
          title: 'Cloud4All Brasil: atlas aberto da nuvem',
          description:
            'Apresentação do trabalho sobre catalogação acessível de 145 serviços em 16 provedores de nuvem, glossário estruturado, módulos e recomendador.',
          location: 'Congresso Norte Nordeste de Pesquisa e Inovação',
        },
        {
          id: 'siepex',
          event: 'VIII SIEPEX 2026',
          year: '2026',
          kind: 'Oficina ministrada',
          title: 'Prática técnica conduzida para estudantes e comunidade acadêmica',
          description:
            'Oficina prática ministrada no VIII Seminário de Ensino, Pesquisa e Extensão, traduzindo conceitos de tecnologia em exercício guiado.',
          location: 'Seminário de Ensino, Pesquisa e Extensão',
        },
      ],
    },
    credentials: {
      kicker: '',
      title: 'Bootcamps corporativos DIO em 2026',
      subtitle: 'Total de 310 horas concluídas em 7 bootcamps corporativos DIO em 2026.',
      summaryNote: 'Cada linha abre diretamente o certificado individual verificável na DIO.',
      tableHeaders: {
        program: 'Programa',
        hours: 'Carga',
        capstone: 'Foco / projeto final',
        verify: 'Certificado',
      },
      bootcamps: [
        {
          id: 'aws-cyber',
          partner: 'AWS',
          program: 'Cibersegurança',
          hours: '46h',
          capstone: 'Trilha de segurança em nuvem',
          href: 'https://www.dio.me/certificate/7HXBUUV0',
          linkLabel: 'Verificar certificado',
        },
        {
          id: 'santander-dados',
          partner: 'Santander',
          program: 'Dados com Python e IA',
          hours: '50h',
          capstone: 'Data Pilot',
          href: 'https://www.dio.me/certificate/BLMI3G3P',
          linkLabel: 'Verificar certificado',
        },
        {
          id: 'ciet',
          partner: 'CI&T',
          program: 'Java AI Copilot',
          hours: '53h',
          capstone: 'Assistente por voz e API de pagamentos',
          href: 'https://www.dio.me/certificate/MF1MLIW4',
          linkLabel: 'Verificar certificado',
        },
        {
          id: 'itau-java',
          partner: 'Itaú',
          program: 'Java com Inteligência Artificial',
          hours: '45h',
          capstone: 'Desenvolvimento Java com IA',
          href: 'https://www.dio.me/certificate/BSZ0F9C2',
          linkLabel: 'Verificar certificado',
        },
        {
          id: 'santander-excel',
          partner: 'Santander',
          program: 'Excel com IA e Claude',
          hours: '29h',
          capstone: 'Quatro desafios práticos',
          href: 'https://www.dio.me/certificate/GVYJJU4L',
          linkLabel: 'Verificar certificado',
        },
        {
          id: 'riachuelo',
          partner: 'Riachuelo',
          program: 'Criando Produtos com IA',
          hours: '35h',
          capstone: 'Gerador de currículos ATS',
          href: 'https://www.dio.me/certificate/LFLKAR7D',
          linkLabel: 'Verificar certificado',
        },
        {
          id: 'bradesco',
          partner: 'Bradesco',
          program: 'GenAI, Dados & Cyber',
          hours: '52h',
          capstone: 'BIA (agente financeiro)',
          href: 'https://www.dio.me/certificate/KMAJ7SSK',
          linkLabel: 'Verificar certificado',
        },
      ],
      educationTitle: 'Formação acadêmica',
      educationSubtitle:
        'Estudo no período noturno, disponível para atuação remota em horário comercial.',
      education: [
        {
          institution: 'IFPA',
          degree: 'Ciência da Computação',
          detail: 'Período noturno',
        },
        {
          institution: 'Uniasselvi',
          degree: 'Análise e Desenvolvimento de Sistemas (ADS)',
          detail: 'Período noturno',
        },
        {
          institution: 'Idioma',
          degree: 'Inglês nível B2',
          detail: 'Leitura técnica e comunicação escrita/oral intermediária-avançada',
        },
      ],
    },
    contact: {
      kicker: '',
      title: 'Busco vaga remota em empresa brasileira',
      subtitle:
        'Aberto a oportunidades júnior em IA aplicada, agentes e automação, com base forte em backend e dados. Java com Spring Boot, JavaScript e TypeScript com Node, Python, Go, Rust e o que a stack pedir.',
      availability: 'Ananindeua, PA · Disponibilidade remota',
      copyEmail: 'Copiar email',
      copiedEmail: 'Email copiado',
      cvPtLabel: 'Baixar CV (PT)',
      cvEnLabel: 'Baixar CV (EN)',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      xLabel: 'X',
    },
    footer: {
      line: 'Kelvin Oliveira · Engenheiro de Sistemas de IA · Ananindeua, PA',
      backToTop: 'Voltar ao topo',
    },
  },
  en: {
    meta: {
      pageTitle: 'Kelvin Oliveira: AI Systems Engineer',
      pageDescription:
        'Portfolio of Kelvin Oliveira in Ananindeua, Brazil: AI agents, RAG, MCP, OPIN BOT, SelfEvoPI, backend and data with Java/Spring Boot, JS/TS with Node, Python, Go, and Rust.',
      ogTitle: 'Kelvin Oliveira: AI Systems Engineer',
      ogDescription:
        'AI agents, verifiable systems, automation, and backend engineering. Explore OPIN BOT, SelfEvoPI, Kodaros, Cloud4All Brasil, and 12 case studies.',
      jobTitle: 'AI Systems Engineer',
      ogLocale: 'en_US',
      ogLocaleAlt: 'pt_BR',
    },
    nav: {
      opinBot: 'OPIN BOT',
      projects: 'Projects',
      studies: 'Studies',
      path: 'Path',
      certificates: 'Certificates',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
      switchLanguage: 'Mudar para Português',
      skipToContent: 'Skip to main content',
    },
    hero: {
      kicker: '',
      name: 'Kelvin Oliveira',
      role: 'AI Systems Engineer',
      summary:
        'Junior AI and automation developer. I design bounded AI agents, RAG pipelines, MCP integrations, and n8n automations, with a strong foundation in backend and data using Java with Spring Boot, JavaScript and TypeScript with Node, Python, Go, and Rust.',
      primaryCta: 'Explore OPIN BOT',
      secondaryCta: 'Get in touch',
      globeAlt:
        'Dithered dotted globe with arcs connecting Ananindeua, Pará, to 12 world capitals',
      globeCaption: 'Drag to spin',
    },
    proof: [
      {
        value: '118',
        label: 'public repositories',
        context: 'open-source code on GitHub',
      },
      {
        value: '15',
        label: 'live pages',
        context: 'published and reachable',
      },
      {
        value: '310h',
        label: 'across 7 DIO bootcamps',
        context: 'verifiable certificates in 2026',
      },
      {
        value: '145',
        label: 'mapped cloud services',
        context: 'from 16 providers in Cloud4All',
      },
      {
        value: '0.94',
        label: 'fraud ROC AUC',
        context: 'on 284k transactions',
      },
    ],
    opinBot: {
      kicker: '',
      title: 'OPIN BOT',
      lead: 'Local personal assistant running as a Node.js daemon with zero npm dependencies. Combines its own local web interface, Pi Coding Agent as engine, Markdown memory, rule-based approvals with audit logs, and bounded background goals.',
      codeCta: 'View source on GitHub',
      codeUrl: LINKS.opinBotRepo,
      metrics: [
        { value: '138', label: 'fast tests · 142 in the full suite' },
        { value: '0', label: 'npm dependencies' },
        { value: 'Markdown', label: 'readable local memory' },
        { value: 'Node.js', label: 'daemon with local web UI' },
      ],
      diagramTitle: 'System architecture',
      diagramHint: 'Select any block to inspect its responsibilities and guardrails.',
      selectedNodeHeading: 'Selected component',
      nodeLabels: {
        user: 'User / Local Web UI',
        userSub: 'Own interface',
        daemon: 'Node.js Daemon',
        daemonSub: 'Zero npm dependencies',
        agent: 'Pi Coding Agent',
        agentSub: 'Execution engine',
        tools: 'Tools & Specialists',
        toolsSub: 'Research · Routines · News',
        approvals: 'Approvals & Audit',
        approvalsSub: 'Rules and trail',
        memory: 'Markdown Memory',
        memorySub: 'Persistent local context',
        goals: 'Background Goals',
        goalsSub: 'Bounded execution',
      },
      nodes: {
        user: {
          id: 'user',
          label: 'User / Local Web Interface',
          shortRole: 'Control and oversight',
          description:
            'Locally served web UI to follow conversations, trigger commands, review active goals, and approve or reject sensitive actions.',
          details: [
            'Runs locally with no external control panel required',
            'Clear approval queue showing the exact action context',
            'Direct view over history, daily news, and scheduled routines',
          ],
        },
        daemon: {
          id: 'daemon',
          label: 'Zero-Dependency Node.js Daemon',
          shortRole: 'Orchestration and isolation',
          description:
            'Core process written exclusively with built-in Node.js modules, eliminating transitive npm trees and keeping the attack surface minimal.',
          details: [
            'Zero third-party packages at runtime',
            'Session management, local routes, and task queue',
            'Clean separation between interactive requests and background work',
          ],
        },
        agent: {
          id: 'agent',
          label: 'Pi Coding Agent',
          shortRole: 'Planning and reasoning engine',
          description:
            'Serves as the core engine to plan steps, pick specialized sub-agents, pull relevant Markdown context, and propose tool calls within limits.',
          details: [
            'Breaks tasks down into inspectable execution steps',
            'Reads and updates structured local Markdown memory',
            'Dispatches scoped work to domain specialists',
          ],
        },
        tools: {
          id: 'tools',
          label: 'Tools & Specialists',
          shortRole: 'Modular capabilities',
          description:
            'Dedicated capability layer covering domain specialists, background research, recurring routines, and daily news synthesis.',
          details: [
            'Background research decoupled from the live chat loop',
            'Recurring routines and daily news digest',
            'Explicit scope boundaries for every specialist',
          ],
        },
        approvals: {
          id: 'approvals',
          label: 'Approvals & Audit',
          shortRole: 'Policy gate',
          description:
            'Sensitive operations pass through explicit rules before executing. Outcomes are recorded in an audit log for retrospective inspection.',
          details: [
            'Rules determine which actions require human sign-off',
            'Structured record of decisions, inputs, and outcomes',
            'Verified alongside the 138 fast tests, 142 in the full suite',
          ],
        },
        memory: {
          id: 'memory',
          label: 'Markdown Memory',
          shortRole: 'Transparent persistence',
          description:
            'Preferences, decisions, and accumulated context live in plain local Markdown files: readable, diffable, and easy to edit by hand.',
          details: [
            'No opaque vector store needed for direct facts',
            'Human-editable with any text editor',
            'Controlled reads and writes through daemon and engine',
          ],
        },
        goals: {
          id: 'goals',
          label: 'Bounded Background Goals',
          shortRole: 'Contained autonomy',
          description:
            'Delegates long-running objectives such as monitoring and background research under explicit caps for scope, time, and intervention.',
          details: [
            'Periodic execution governed by stop rules',
            'Connected directly to routines and background research',
            'Escalates for approval whenever a boundary is reached',
          ],
        },
      },
      columns: [
        {
          title: 'Lean, auditable engine',
          body: 'Running the daemon without npm dependencies reduces supply-chain exposure, simplifies debugging, and keeps full control over the local runtime.',
        },
        {
          title: 'Readable memory and routines',
          body: 'Markdown files keep state understandable outside runtime. Alongside them, routines, background research, and daily news sustain continuity.',
        },
        {
          title: 'Automated verification',
          body: 'Approval rules, goal limits, and core workflows are checked by 138 fast tests, 142 in the full suite before changes are treated as stable.',
        },
      ],
    },
    mainProjects: {
      kicker: '',
      title: 'Systems built around control and practical utility',
      subtitle:
        'From self-evolving coding agent governance to an open cloud atlas and shipped automation tools.',
      selfEvoPi: {
        title: 'SelfEvoPI',
        meta: 'Version 2.0.0 · Zero dependencies · 1,303 tests',
        description:
          'Self-evolving coding agent harness that turns improvements into a closed, auditable, test-verified cycle before promoting any change.',
        cycleHint: 'Select a stage in the cycle to inspect its role.',
        guardrailLabel: 'Promotion guardrail',
        metrics: [
          { value: '2.0.0', label: 'current version' },
          { value: '0', label: 'dependencies' },
          { value: '1,303', label: 'automated tests' },
        ],
        stages: [
          {
            id: 'detect',
            label: 'detect',
            summary:
              'Surfaces recurring failures, regressions, or bottlenecks from real execution evidence.',
            guardrail: 'Reproducible signal required before opening a change.',
          },
          {
            id: 'specify',
            label: 'specify',
            summary:
              'Frames the issue as an explicit specification with bounded scope and measurable acceptance criteria.',
            guardrail: 'No patch starts without a clear contract.',
          },
          {
            id: 'generate',
            label: 'generate',
            summary: 'Produces the minimal patch needed to satisfy the written specification.',
            guardrail: 'Edits restricted to authorized modules only.',
          },
          {
            id: 'verify',
            label: 'verify',
            summary:
              'Runs the 1,303-test suite and regression checks against the candidate state.',
            guardrail: 'Any failing check halts progression immediately.',
          },
          {
            id: 'gate',
            label: 'gate',
            summary:
              'Applies deterministic policy and safety gates before approving the candidate.',
            guardrail: 'Automatic block on any rule violation.',
          },
          {
            id: 'promote',
            label: 'promote',
            summary:
              'Promotes only candidates cleared by every stage while preserving an auditable history.',
            guardrail: 'Clean rollback path on unexpected behavior.',
          },
        ],
      },
      kodaros: {
        title: 'Kodaros',
        meta: 'AI agents, bots, systems & automations',
        description:
          'Delivers AI agents, WhatsApp bots, websites, custom systems, and business automations. The suite spans 53 internal tools and a showcase with 50 interactive demos.',
        imageAlt: 'Black anodized aluminum modular hardware blocks arranged on dark slate',
        metrics: [
          { value: '53', label: 'tools built' },
          { value: '50', label: 'showcase demos' },
        ],
      },
      cloud4All: {
        title: 'Cloud4All Brasil',
        meta: 'Open cloud atlas · Presented at XV CONNEPI 2026',
        description:
          'Open cloud computing atlas created to compare services without unnecessary jargon. Indexes 145 services across 16 providers with glossary, study modules, and a practical recommender.',
        imageAlt:
          'Ordered dither geometric compute lattice rendered in crimson, silver, and warm black',
        metrics: [
          { value: '145', label: 'indexed services' },
          { value: '16', label: 'providers compared' },
        ],
      },
      garimpo: {
        title: 'Garimpo',
        meta: 'Deal curation · Concluded December 2026',
        description:
          'Structured deal curation catalog with 131 listed items. Active operation wrapped in December 2026, with the catalog kept online as an architectural and execution record.',
        archiveNote: 'Status: concluded December 2026 · live catalog preserved as archive',
        metrics: [
          { value: '131', label: 'curated items' },
          { value: 'Dec 2026', label: 'archive date' },
        ],
      },
    },
    evolith: {
      name: 'Evolith',
      copy: 'Evolith, the native habitat of frontier agents. Preview planned for January/February 2027.',
      cta: 'Open preview page',
      url: LINKS.evolith,
    },
    caseStudies: {
      kicker: '',
      title: '12 technical builds beyond the core lineup',
      subtitle:
        'Filter by area and open any study for problem, build details, deliverables, and verified metrics.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'agentes', label: 'Agents' },
        { id: 'backend', label: 'Backend' },
        { id: 'dados', label: 'Data' },
        { id: 'cyber', label: 'Cyber' },
        { id: 'infra', label: 'Infra' },
        { id: 'web', label: 'Web' },
      ],
      areaLabels: {
        agentes: 'Agents',
        backend: 'Backend',
        dados: 'Data',
        cyber: 'Cyber',
        infra: 'Infra',
        web: 'Web',
      },
      openLabel: 'Read study',
      countLabel: (count: number) => `${count} ${count === 1 ? 'study' : 'studies'}`,
      modal: {
        close: 'Close case study',
        problem: 'Problem',
        built: 'What was built',
        deliverables: 'Deliverables',
        metrics: 'Metrics & validation',
        stack: 'Technical base',
        repoCta: 'Browse GitHub repositories',
      },
      items: [
        {
          id: 'fraude',
          title: 'Fraud Detection',
          areas: ['dados'],
          primaryArea: 'dados',
          headline: 'Imbalanced classification across 284k transactions reaching ROC AUC 0.94.',
          metric: 'ROC AUC 0.94 · 284k transactions',
          stack: 'Python · pandas · scikit-learn · XGBoost',
          problem:
            'Fraudulent transactions make up a tiny fraction of volume, making raw accuracy misleading and requiring high recall without excessive false positives.',
          approach:
            'Pipeline combining exploratory analysis, class-imbalance handling, temporal feature preparation, and classifier evaluation anchored on ROC and precision-recall curves.',
          deliverables: [
            'Data preparation pipeline with strict train/test separation',
            'Comparative classifier evaluation using ROC and precision-recall curves',
            'Threshold analysis accounting for false-positive blocking cost',
          ],
          metricsSummary: 'ROC AUC 0.94 evaluated across 284k transactions.',
          diagramType: 'pipeline',
        },
        {
          id: 'rag-bancario',
          title: 'Banking Support RAG Agent',
          areas: ['agentes'],
          primaryArea: 'agentes',
          headline: 'Grounded document retrieval delivering traceable banking support responses.',
          stack: 'RAG · Python · Embeddings · Structured prompting',
          problem:
            'Standalone language models answer policy questions with unwarranted confidence even when no supporting passage exists.',
          approach:
            'RAG pipeline separating chunk indexing, relevance retrieval, and generation constrained strictly to retrieved passages with source references.',
          deliverables: [
            'Document ingestion, chunking, and indexing workflow',
            'Retrieval-grounded generation referencing source passages',
            'Explicit refusal behavior for out-of-scope policy queries',
          ],
          metricsSummary:
            'Qualitative testing across covered, ambiguous, and out-of-scope queries (no numerical benchmark published).',
          diagramType: 'rag',
        },
        {
          id: 'javaforge',
          title: 'JavaForge',
          areas: ['backend', 'web'],
          primaryArea: 'web',
          headline: 'Visual Swing interface builder implemented in Rust.',
          stack: 'Rust · Visual builder · Swing code generation',
          problem:
            'Writing Java Swing layouts manually is repetitive and prone to spacing and maintenance bugs.',
          approach:
            'Visual builder written in Rust allowing users to compose UI components and emit clean, readable Java Swing code.',
          deliverables: [
            'Visual canvas for assembling and nesting Swing components',
            'Serializable state model capturing UI hierarchy',
            'Clean Java Swing code exporter without proprietary runtime dependencies',
          ],
          metricsSummary:
            'Verified for parity between visual tree and generated Java output across nested layouts (no numeric benchmark published).',
          diagramType: 'builder',
        },
        {
          id: 'kodabudget',
          title: 'KodaBudget',
          areas: ['backend', 'agentes'],
          primaryArea: 'backend',
          headline: 'Voice-driven finance assistant built with Java 21 and Spring AI.',
          stack: 'Java 21 · Spring Boot · Spring AI · Voice',
          problem:
            'Logging daily expenses needs minimal friction; lengthy manual forms hurt consistency.',
          approach:
            'Java 21 backend powered by Spring AI to interpret spoken commands, extract structured intent and amounts, and persist categorized entries.',
          deliverables: [
            'Java 21 backend integrated with Spring AI for natural-language parsing',
            'Structured extraction of amount, category, and intent from voice input',
            'Deterministic validation before persisting any expense entry',
          ],
          metricsSummary:
            'Capstone piece from CI&T Java AI Copilot (53h), exercised across speech variations and ambiguous amounts.',
          diagramType: 'voice',
        },
        {
          id: 'kodapay',
          title: 'KodaPay',
          areas: ['backend'],
          primaryArea: 'backend',
          headline: 'Payment API structured with 6 GoF design patterns.',
          stack: 'Java 21 · Spring Boot · GoF patterns · REST',
          problem:
            'Payment logic tends to collapse into brittle conditionals when adding new methods, notifications, and validation rules.',
          approach:
            'Modular architecture applying 6 GoF patterns with explicit responsibilities to decouple creation, execution, billing strategies, and domain events.',
          deliverables: [
            'Java 21 & Spring Boot REST API with clear operation contracts',
            'Coordinated implementation of 6 GoF design patterns',
            'Extensible billing and notification flow decoupled from core logic',
          ],
          metricsSummary:
            '6 GoF patterns delivered and verified via HTTP contract scenarios inside CI&T Java AI Copilot (53h).',
          diagramType: 'patterns',
        },
        {
          id: 'bia',
          title: 'BIA',
          areas: ['agentes', 'dados'],
          primaryArea: 'agentes',
          headline: 'Anti-hallucination financial assistant built for grounded analysis.',
          stack: 'GenAI · Financial data · Grounded validation',
          problem:
            'In personal finance, approximate numbers or unsupported advice immediately break user trust.',
          approach:
            'Agent grounded strictly in user-provided records, separating computed figures from explanation and refusing unsupported extrapolation.',
          deliverables: [
            'Grounded response workflow anchored strictly on input financial data',
            'Safeguards preventing fabricated balances or rates',
            'Clear prompts indicating missing data when analysis cannot be completed',
          ],
          metricsSummary:
            'Capstone of Bradesco GenAI, Data & Cyber (52h), stress-tested with leading questions and incomplete records.',
          diagramType: 'guard',
        },
        {
          id: 'scanner-cwe',
          title: 'CWE Pentest Scanner',
          areas: ['cyber'],
          primaryArea: 'cyber',
          headline: 'Structured security scanner mapping findings straight to CWE taxonomy.',
          stack: 'Cybersecurity · CWE · Python · Reporting',
          problem:
            'Unclassified alert dumps slow down triage and remediation prioritization.',
          approach:
            'Scanner designed to detect weakness patterns and tag each finding with its exact CWE identifier for clear follow-up.',
          deliverables: [
            'Rule-driven inspection routines for authorized environments',
            'Direct mapping of detected findings to CWE identifiers',
            'Structured lab report supporting triage and remediation',
          ],
          metricsSummary:
            'Validated on controlled lab targets against known vulnerabilities (no external benchmark published).',
          diagramType: 'scanner',
        },
        {
          id: 'siem-mitre',
          title: 'SIEM with MITRE ATT&CK rules',
          areas: ['cyber', 'dados'],
          primaryArea: 'cyber',
          headline: 'Security event correlation mapped to MITRE ATT&CK tactics and techniques.',
          stack: 'SIEM · MITRE ATT&CK · Detection rules · Logs',
          problem:
            'High-volume raw logs bury suspicious sequences unless events are normalized and mapped to attacker behavior.',
          approach:
            'Detection rule set correlating collected events and tagging alerts with the corresponding MITRE ATT&CK tactic and technique.',
          deliverables: [
            'Explainable correlation rules over collected security events',
            'Direct mapping of alerts to MITRE ATT&CK tactics and techniques',
            'Separation between routine baseline traffic and simulated anomalies',
          ],
          metricsSummary:
            'Verified with simulated anomalous events alongside benign study traffic (no production figure published).',
          diagramType: 'siem',
        },
        {
          id: 'modbus-tcp',
          title: 'Modbus TCP from scratch',
          areas: ['infra', 'cyber'],
          primaryArea: 'infra',
          headline: 'Raw implementation of the industrial Modbus TCP protocol over sockets.',
          stack: 'TCP/IP · Modbus TCP · Binary frames · Networking',
          problem:
            'Industrial protocols are frequently treated as black boxes, obscuring both operational mechanics and OT security exposure.',
          approach:
            'Manual MBAP header construction, binary frame encoding/decoding, function codes, and client-server communication directly over TCP sockets.',
          deliverables: [
            'Manual MBAP header and binary frame encoder/decoder',
            'Client-server communication built directly over TCP sockets',
            'Explicit frame-length checks and protocol exception handling',
          ],
          metricsSummary:
            'Read/write frames validated byte-by-byte against simulated lab registers.',
          diagramType: 'protocol',
        },
        {
          id: 'vpc-3-camadas',
          title: '3-Tier VPC',
          areas: ['infra'],
          primaryArea: 'infra',
          headline: 'Segmented network topology isolating public edge, app tier, and data tier.',
          stack: 'Cloud · VPC · Subnets · IaC · Network security',
          problem:
            'Placing application servers and databases on the same network plane magnifies the blast radius of any breach.',
          approach:
            'Three-tier topology (public edge, private application, isolated data) using least-privilege routing tables and filtering rules.',
          deliverables: [
            'Three-tier subnet segmentation (public, private app, isolated data)',
            'Explicit route tables and least-privilege ingress/egress rules',
            'Zero direct public internet route to the database tier',
          ],
          metricsSummary:
            '3 isolation tiers verified by reviewing permitted and blocked cross-zone paths.',
          diagramType: 'network',
        },
        {
          id: 'wifi-survey',
          title: 'Wi-Fi Survey',
          areas: ['infra', 'cyber'],
          primaryArea: 'infra',
          headline: 'Coverage, channel overlap, and RF interference site survey.',
          stack: 'Wireless · RF · Channel planning · Diagnostics',
          problem:
            'Intermittent drops and throughput degradation often stem from overlapping channels and dead zones invisible without measurement.',
          approach:
            'Systematic measurement of signal strength, spectrum occupancy, and access point settings to guide channel and placement adjustments.',
          deliverables: [
            'Signal strength and channel occupancy survey across spaces',
            'Clear distinction between RF interference and configuration issues',
            'Channel re-planning and access point placement recommendations',
          ],
          metricsSummary:
            'Documented before-and-after channel planning review (no consolidated numeric figure published).',
          diagramType: 'signal',
        },
        {
          id: 'tfidf',
          title: 'Custom TF-IDF Search',
          areas: ['dados', 'web'],
          primaryArea: 'dados',
          headline: 'Lexical search engine implemented from scratch with TF-IDF ranking.',
          stack: 'TF-IDF · Tokenization · Inverted index · Web UI',
          problem:
            'Understanding lexical relevance means going beyond black-box libraries to control normalization, term weighting, and ranking.',
          approach:
            'From-scratch tokenization, term frequency, inverse document frequency, and similarity ranking paired with a lightweight query interface.',
          deliverables: [
            'Tokenization, normalization, and inverted index built from scratch',
            'Transparent TF-IDF term weighting and similarity ranking',
            'Lightweight web interface for interactive query testing',
          ],
          metricsSummary:
            'Evaluated across rare-term, common-term, and zero-match test queries.',
          diagramType: 'search',
        },
      ],
    },
    repoExplorer: {
      title: 'Repository explorer',
      subtitle: 'Classification of the 118 public GitHub repositories by technical area.',
      totalCount: 118,
      totalLabel: 'public GitHub repositories',
      note: 'Real area breakdown highlighting only projects already cited on this page. Visit GitHub for the complete live index.',
      profileCta: 'Browse all on GitHub',
      allLabel: 'All',
      filterAriaLabel: 'Filter repositories by area',
      searchPlaceholder: 'Search area or project',
      clearSearch: 'Clear search',
      emptyMessage: 'No area matches that query.',
      reposWord: 'repos',
      showingLabel: (count: number) => `Showing ${count} of 118 repositories`,
      areas: [
        {
          id: 'dados',
          label: 'Data',
          count: 28,
          summary: 'Python pipelines, exploratory analysis, classification, RAG, and lexical search.',
          highlights: ['Fraud Detection', 'Custom TF-IDF Search', 'BIA', 'Banking Support RAG Agent'],
        },
        {
          id: 'web',
          label: 'Web',
          count: 26,
          summary: 'Open catalogs, interactive interfaces, web automations, and deployed pages.',
          highlights: ['Cloud4All Brasil', 'Garimpo', 'Kodaros', 'JavaForge'],
        },
        {
          id: 'infra',
          label: 'Infrastructure',
          count: 24,
          summary: 'TCP/IP networking, industrial protocols, VPC segmentation, and RF diagnostics.',
          highlights: ['Modbus TCP from scratch', '3-Tier VPC', 'Wi-Fi Survey'],
        },
        {
          id: 'cyber',
          label: 'Cybersecurity',
          count: 21,
          summary: 'Lab security testing, CWE classification, and MITRE ATT&CK rules.',
          highlights: ['CWE Pentest Scanner', 'SIEM with MITRE ATT&CK rules'],
        },
        {
          id: 'ti',
          label: 'IT & support',
          count: 12,
          summary: 'Foundational labs, utility scripts, and IT support coursework in CS and ADS.',
          highlights: [],
        },
        {
          id: 'backend',
          label: 'Backend',
          count: 11,
          summary: 'Node.js daemons, agent harnesses, REST APIs, Java 21, Spring Boot, and GoF patterns.',
          highlights: ['OPIN BOT', 'SelfEvoPI', 'KodaPay', 'KodaBudget'],
        },
      ],
    },
    methodology: {
      kicker: '',
      title: 'Three principles applied before anything reaches production',
      subtitle:
        'No premature abstraction and no opaque automation: clear contracts, bounded risk, and executable proof.',
      pillars: [
        {
          id: 'spec',
          title: 'Specification',
          statement:
            'Before writing code or wiring a model, I define inputs, outputs, invariants, and what counts as failure.',
          points: [
            'Short contracts prevent fuzzy scope across agents and APIs',
            'State persisted in readable formats such as Markdown or explicit schemas',
            'Acceptance criteria written ahead of implementation',
          ],
        },
        {
          id: 'limits',
          title: 'Boundaries',
          statement:
            'Unbounded autonomy becomes operational risk. Every agent, routine, or integration ships with explicit limits.',
          points: [
            'Human approval rules for sensitive actions',
            'Minimal dependencies to limit exposure and keep control',
            'Clear execution budgets on background goals',
          ],
        },
        {
          id: 'verify',
          title: 'Verification',
          statement:
            'Confidence comes from tests that run and metrics that hold up, not visual impressions or one-off demos.',
          points: [
            'Automated suites before promoting changes (138 fast tests / 142 in the full suite in OPIN BOT, 1,303 in SelfEvoPI)',
            'Honest evaluation such as ROC AUC 0.94 on imbalanced fraud data',
            'Audit logs to reproduce every decision made',
          ],
        },
      ],
    },
    presentations: {
      kicker: '',
      title: 'Technical sharing and applied research in 2026',
      subtitle:
        'Academic symposium and university extension workshop bringing practical builds into public review.',
      imageAlt:
        'Modern university auditorium in monochrome with concrete geometry and angled daylight',
      items: [
        {
          id: 'connepi',
          event: 'XV CONNEPI 2026',
          year: '2026',
          kind: 'Expanded abstract approved and presented',
          title: 'Cloud4All Brasil: open cloud atlas',
          description:
            'Presented the open catalog covering 145 services across 16 cloud providers, structured glossary, learning modules, and recommender.',
          location: 'North-Northeast Congress of Research and Innovation',
        },
        {
          id: 'siepex',
          event: 'VIII SIEPEX 2026',
          year: '2026',
          kind: 'Workshop delivered',
          title: 'Hands-on technical workshop for students and academic peers',
          description:
            'Practical workshop delivered at the VIII Teaching, Research, and Extension Seminar turning technical concepts into guided execution.',
          location: 'Teaching, Research, and Extension Seminar',
        },
      ],
    },
    credentials: {
      kicker: '',
      title: 'Corporate DIO bootcamps in 2026',
      subtitle: '310 total hours completed across 7 corporate DIO bootcamps in 2026.',
      summaryNote: 'Each row opens its individual verifiable certificate directly on DIO.',
      tableHeaders: {
        program: 'Program',
        hours: 'Hours',
        capstone: 'Focus / capstone',
        verify: 'Certificate',
      },
      bootcamps: [
        {
          id: 'aws-cyber',
          partner: 'AWS',
          program: 'Cybersecurity',
          hours: '46h',
          capstone: 'Cloud security track',
          href: 'https://www.dio.me/certificate/7HXBUUV0',
          linkLabel: 'Verify certificate',
        },
        {
          id: 'santander-dados',
          partner: 'Santander',
          program: 'Data with Python & AI',
          hours: '50h',
          capstone: 'Data Pilot',
          href: 'https://www.dio.me/certificate/BLMI3G3P',
          linkLabel: 'Verify certificate',
        },
        {
          id: 'ciet',
          partner: 'CI&T',
          program: 'Java AI Copilot',
          hours: '53h',
          capstone: 'Voice assistant and payments API',
          href: 'https://www.dio.me/certificate/MF1MLIW4',
          linkLabel: 'Verify certificate',
        },
        {
          id: 'itau-java',
          partner: 'Itaú',
          program: 'Java with Artificial Intelligence',
          hours: '45h',
          capstone: 'Java development with AI',
          href: 'https://www.dio.me/certificate/BSZ0F9C2',
          linkLabel: 'Verify certificate',
        },
        {
          id: 'santander-excel',
          partner: 'Santander',
          program: 'Excel with AI & Claude',
          hours: '29h',
          capstone: 'Four practical challenges',
          href: 'https://www.dio.me/certificate/GVYJJU4L',
          linkLabel: 'Verify certificate',
        },
        {
          id: 'riachuelo',
          partner: 'Riachuelo',
          program: 'Building Products with AI',
          hours: '35h',
          capstone: 'ATS resume generator',
          href: 'https://www.dio.me/certificate/LFLKAR7D',
          linkLabel: 'Verify certificate',
        },
        {
          id: 'bradesco',
          partner: 'Bradesco',
          program: 'GenAI, Data & Cyber',
          hours: '52h',
          capstone: 'BIA (financial agent)',
          href: 'https://www.dio.me/certificate/KMAJ7SSK',
          linkLabel: 'Verify certificate',
        },
      ],
      educationTitle: 'Academic background',
      educationSubtitle:
        'Evening schedule, available for full-time remote work in Brazilian business hours.',
      education: [
        {
          institution: 'IFPA',
          degree: 'Computer Science (B.Sc.)',
          detail: 'Evening program',
        },
        {
          institution: 'Uniasselvi',
          degree: 'Systems Analysis and Development (ADS)',
          detail: 'Evening program',
        },
        {
          institution: 'Language',
          degree: 'English B2',
          detail: 'Technical reading and upper-intermediate written/spoken communication',
        },
      ],
    },
    contact: {
      kicker: '',
      title: 'Seeking a remote role at a Brazilian company',
      subtitle:
        'Open to junior opportunities in applied AI, agents and automation, with a strong foundation in backend and data. Java with Spring Boot, JavaScript and TypeScript with Node, Python, Go, Rust, and whatever the stack calls for.',
      availability: 'Ananindeua, Brazil · Remote ready',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      cvPtLabel: 'Download CV (PT)',
      cvEnLabel: 'Download CV (EN)',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      xLabel: 'X',
    },
    footer: {
      line: 'Kelvin Oliveira · AI Systems Engineer · Ananindeua, Brazil',
      backToTop: 'Back to top',
    },
  },
};
