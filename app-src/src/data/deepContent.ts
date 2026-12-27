import { LINKS, type Locale } from './content';

export interface CaseDecision {
  title: string;
  detail: string;
}

export interface CaseStudyDeep {
  context: string;
  architecture: string;
  decisions: CaseDecision[];
  relatedCertId?: string;
  relatedCertLabel?: string;
  siteUrl?: string;
}

export interface LiveSiteEntry {
  id: string;
  name: string;
  repo: string;
  repoUrl: string;
  liveUrl?: string;
  status: 'active' | 'archived' | 'preview';
  context: Record<Locale, string>;
}

export interface CertificateDeep {
  id: string;
  code: string;
  year: string;
  whatWasDone: string;
  learned: string[];
  relatedCaseSlug?: string;
  relatedCaseTitle?: string;
  /** Optional real image scan path under public/certificados/. Empty when unavailable. */
  image?: string;
}

export interface EventDeep {
  id: 'connepi' | 'siepex';
  hours: string;
  year: string;
  location: string;
  role: string;
  scope: string;
  highlights: string[];
}

export const STATIC_ROUTE_MAP = [
  { simulated: '#/', finalPath: '/', staticFile: 'index.html' },
  { simulated: '#/projetos/', finalPath: '/projetos/', staticFile: 'projetos/index.html' },
  {
    simulated: '#/projetos/<slug>/',
    finalPath: '/projetos/<slug>/',
    staticFile: 'projetos/<slug>/index.html',
  },
  {
    simulated: '#/certificados/',
    finalPath: '/certificados/',
    staticFile: 'certificados/index.html',
  },
  { simulated: '#/sobre/', finalPath: '/sobre/', staticFile: 'sobre/index.html' },
];

/**
 * 15 real public web projects matching the "15 páginas no ar" count.
 * Live URLs are included strictly where confirmed by public indexing or repo config;
 * remaining entries link directly to their verified public GitHub repository so zero dead links are invented.
 */
export const LIVE_SITES: LiveSiteEntry[] = [
  {
    "id": "chopp-gourmet",
    "name": "chopp-gourmet",
    "repo": "chopp-gourmet",
    "repoUrl": "https://github.com/KelvinOliveiraCode/chopp-gourmet",
    "liveUrl": "https://kelvinoliveiracode.github.io/chopp-gourmet/",
    "status": "active",
    "context": {
      "pt": "Cardápio e pedidos online da Chopp Gourmet.",
      "en": "Online menu and ordering for Chopp Gourmet."
    }
  },
  {
    "id": "cloud4all",
    "name": "Cloud4All Brasil",
    "repo": "cloud4all",
    "repoUrl": "https://github.com/KelvinOliveiraCode/cloud4all",
    "liveUrl": "https://kelvinoliveiracode.github.io/cloud4all/",
    "status": "active",
    "context": {
      "pt": "Atlas aberto da nuvem com 145 serviços de 16 provedores, glossário, módulos e recomendador.",
      "en": "Open cloud atlas with 145 services from 16 providers, glossary, modules and recommender."
    }
  },
  {
    "id": "dashboard-vendas-porsche-dio",
    "name": "dashboard-vendas-porsche-dio",
    "repo": "dashboard-vendas-porsche-dio",
    "repoUrl": "https://github.com/KelvinOliveiraCode/dashboard-vendas-porsche-dio",
    "liveUrl": "https://kelvinoliveiracode.github.io/dashboard-vendas-porsche-dio/",
    "status": "active",
    "context": {
      "pt": "Dashboard de vendas construído em desafio DIO.",
      "en": "Sales dashboard built in a DIO challenge."
    }
  },
  {
    "id": "esquematicoedu",
    "name": "esquematicoedu",
    "repo": "esquematicoedu",
    "repoUrl": "https://github.com/KelvinOliveiraCode/esquematicoedu",
    "liveUrl": "https://kelvinoliveiracode.github.io/esquematicoedu/",
    "status": "active",
    "context": {
      "pt": "Interface educacional para organização visual de conceitos e esquemas de estudo.",
      "en": "Educational interface for visual organization of concepts and study diagrams."
    }
  },
  {
    "id": "evolith-site",
    "name": "Evolith",
    "repo": "evolith-site",
    "repoUrl": "https://github.com/KelvinOliveiraCode/evolith-site",
    "liveUrl": "https://evolith-roan.vercel.app/",
    "status": "active",
    "context": {
      "pt": "Preview previsto para janeiro/fevereiro de 2027: habitat nativo dos agentes de fronteira.",
      "en": "Preview planned for January/February 2027: the native habitat for frontier agents."
    }
  },
  {
    "id": "garimpo",
    "name": "garimpo",
    "repo": "garimpo",
    "repoUrl": "https://github.com/KelvinOliveiraCode/garimpo",
    "liveUrl": "https://kelvinoliveiracode.github.io/garimpo/",
    "status": "archived",
    "context": {
      "pt": "Operação encerrada em dezembro de 2026, catálogo estático de curadoria no navegador.",
      "en": "Operation closed in December 2026, static curation catalog in the browser."
    }
  },
  {
    "id": "gerador-de-curriculos-ats",
    "name": "gerador-de-curriculos-ats",
    "repo": "gerador-de-curriculos-ats",
    "repoUrl": "https://github.com/KelvinOliveiraCode/gerador-de-curriculos-ats",
    "liveUrl": "https://kelvinoliveiracode.github.io/gerador-de-curriculos-ats/",
    "status": "active",
    "context": {
      "pt": "Gerador de currículos voltado a leitura por sistemas ATS.",
      "en": "Resume builder designed for ATS parsing."
    }
  },
  {
    "id": "kodaros-ferramentas",
    "name": "kodaros-ferramentas",
    "repo": "kodaros-ferramentas",
    "repoUrl": "https://github.com/KelvinOliveiraCode/kodaros-ferramentas",
    "liveUrl": "https://kelvinoliveiracode.github.io/kodaros-ferramentas/",
    "status": "active",
    "context": {
      "pt": "Catálogo com 53 ferramentas práticas da Kodaros.",
      "en": "Catalog with 53 practical Kodaros tools."
    }
  },
  {
    "id": "kodaros-mostruario",
    "name": "kodaros-mostruario",
    "repo": "kodaros-mostruario",
    "repoUrl": "https://github.com/KelvinOliveiraCode/kodaros-mostruario",
    "liveUrl": "https://kodarosmostruario.vercel.app/",
    "status": "active",
    "context": {
      "pt": "Vitrine com 50 demonstrações navegáveis da Kodaros.",
      "en": "Showcase with 50 browsable Kodaros demos."
    }
  },
  {
    "id": "kodaros-site",
    "name": "Kodaros",
    "repo": "kodaros-site",
    "repoUrl": "https://github.com/KelvinOliveiraCode/kodaros-site",
    "liveUrl": "https://kodaroslanding.vercel.app/",
    "status": "active",
    "context": {
      "pt": "Site da Kodaros: agentes de IA, bots, sites, sistemas e automações.",
      "en": "Kodaros site: AI agents, bots, websites, systems and automations."
    }
  },
  {
    "id": "modelos-de-sites",
    "name": "modelos-de-sites",
    "repo": "modelos-de-sites",
    "repoUrl": "https://github.com/KelvinOliveiraCode/modelos-de-sites",
    "liveUrl": "https://kelvinoliveiracode.github.io/modelos-de-sites/",
    "status": "active",
    "context": {
      "pt": "Acervo de modelos responsivos e demonstrações de layout.",
      "en": "Collection of responsive templates and layout demos."
    }
  },
  {
    "id": "portfolio",
    "name": "portfolio",
    "repo": "portfolio",
    "repoUrl": "https://github.com/KelvinOliveiraCode/portfolio",
    "liveUrl": "https://kelvinoliveiracode.github.io/portfolio/",
    "status": "active",
    "context": {
      "pt": "Este portfólio, publicado no GitHub Pages.",
      "en": "This portfolio, published on GitHub Pages."
    }
  },
  {
    "id": "SelfEvoPI",
    "name": "SelfEvoPI",
    "repo": "SelfEvoPI-site",
    "repoUrl": "https://github.com/KelvinOliveiraCode/SelfEvoPI-site",
    "liveUrl": "https://kelvinoliveiracode.github.io/SelfEvoPI-site/",
    "status": "active",
    "context": {
      "pt": "Página pública do harness SelfEvoPI, 1.303 testes.",
      "en": "Public page for the SelfEvoPI harness, 1,303 tests."
    }
  },
  {
    "id": "techcards",
    "name": "techcards",
    "repo": "techcards",
    "repoUrl": "https://github.com/KelvinOliveiraCode/techcards",
    "liveUrl": "https://kelvinoliveiracode.github.io/techcards/",
    "status": "active",
    "context": {
      "pt": "Cartões de estudo de tecnologia no navegador.",
      "en": "Technology study cards in the browser."
    }
  },
  {
    "id": "tessumax-landing",
    "name": "tessumax-landing",
    "repo": "tessumax-landing",
    "repoUrl": "https://github.com/KelvinOliveiraCode/tessumax-landing",
    "liveUrl": "https://kelvinoliveiracode.github.io/tessumax-landing/",
    "status": "active",
    "context": {
      "pt": "Landing page do projeto Tessumax.",
      "en": "Landing page for the Tessumax project."
    }
  }
];

export const CASE_STUDY_DEEP: Record<Locale, Record<string, CaseStudyDeep>> = {
  pt: {
    fraude: {
      context:
        'Projeto prático de classificação tabular desbalanceada focado em cenários financeiros reais onde transações legítimas dominam a amostra.',
      architecture:
        'Ingestão CSV -> limpeza e verificação de nulos -> divisão estratificada sem vazamento temporal -> engenharia de atributos -> treino comparativo (scikit-learn e XGBoost) -> avaliação por ROC AUC e precisão-revocação.',
      decisions: [
        {
          title: 'Priorizar ROC AUC sobre acurácia',
          detail:
            'Em bases fortemente desbalanceadas, prever sempre a classe majoritária gera acurácia alta sem detectar fraudes; ROC AUC e curva PR refletem o poder real de discriminação.',
        },
        {
          title: 'Separação estrita antes de qualquer escala ou reamostragem',
          detail:
            'Transformações estatísticas e balanceamento foram aplicados somente no conjunto de treino para evitar vazamento de informação para a validação.',
        },
        {
          title: 'Limiar orientável ao custo operacional',
          detail:
            'Separar probabilidade predita de ponto de corte permite ajustar o equilíbrio entre fraude perdida e bloqueio indevido de clientes reais.',
        },
      ],
    },
    'rag-bancario': {
      context:
        'Estudo aplicado de atendimento bancário assistido por recuperação documental, priorizando respostas auditáveis sobre políticas e regras internas.',
      architecture:
        'Base documental -> segmentação em chunks com metadados de origem -> geração de embeddings e índice de busca -> recuperação por relevância -> prompt restrito ao contexto recuperado -> resposta com citação ou recusa explícita.',
      decisions: [
        {
          title: 'Recusa obrigatória fora do acervo',
          detail:
            'Quando nenhum trecho relevante atinge critério mínimo, o fluxo recusa responder em vez de completar com suposições do modelo.',
        },
        {
          title: 'Separação clara entre busca e síntese',
          detail:
            'Desacoplar indexação, recuperação e geração facilita depurar se um erro veio de trecho ausente no índice ou de interpretação incorreta pelo LLM.',
        },
        {
          title: 'Citação explícita por resposta',
          detail:
            'Toda resposta devolve a referência ao trecho fonte para que o operador humano possa conferir em segundos.',
        },
      ],
    },
    javaforge: {
      context:
        'Ferramenta desktop/visual escrita em Rust para acelerar a prototipagem de interfaces gráficas Java Swing sem depender de IDEs pesadas.',
      architecture:
        'Árvore de componentes em memória -> canvas interativo de posicionamento e propriedades -> serialização determinística do layout -> gerador de código-fonte Java Swing limpo.',
      decisions: [
        {
          title: 'Motor em Rust com saída Java pura',
          detail:
            'Separar o editor (Rust) do artefato gerado (Java Swing padrão) garante zero runtime proprietário no projeto final do usuário.',
        },
        {
          title: 'Modelo de estado serializável',
          detail:
            'Representar a tela como estrutura de dados explícita permite salvar, reabrir e regerar código com paridade previsível.',
        },
        {
          title: 'Legibilidade do código exportado',
          detail:
            'Priorizou-se código Swing organizado e fácil de manter manualmente após a exportação, em vez de blocos gerados ilegíveis.',
        },
      ],
    },
    kodabudget: {
      context:
        'Construído durante o bootcamp CI&T Java AI Copilot (53h) como assistente financeiro pessoal operado por comando de voz.',
      architecture:
        'Entrada de voz/texto -> camada Spring AI para interpretação semântica -> mapeamento estruturado (valor, categoria, intenção) -> validação determinística no backend Java 21 / Spring Boot -> persistência consistente.',
      decisions: [
        {
          title: 'LLM apenas para extração; regras para validação',
          detail:
            'A interpretação da fala usa Spring AI, mas validação de valor, sinal e categoria obrigatória permanece determinística em Java.',
        },
        {
          title: 'Tratamento explícito de frases ambíguas',
          detail:
            'Comandos sem valor claro ou com categoria incerta pedem confirmação em vez de gravar lançamento incorreto.',
        },
        {
          title: 'Baixa fricção de entrada',
          detail:
            'Reduzir o registro de um gasto para uma única frase curta aumenta a chance de uso contínuo no dia a dia.',
        },
      ],
      relatedCertId: 'ciet',
      relatedCertLabel: 'CI&T Java AI Copilot (53h)',
    },
    kodapay: {
      context:
        'Entrega prática de arquitetura limpa e padrões de projeto no bootcamp CI&T Java AI Copilot (53h), modelando fluxo transacional de pagamentos.',
      architecture:
        'Controllers REST em Java 21 / Spring Boot 3 -> camada de aplicação desacoplada -> 6 padrões de projeto GoF coordenando criação de pagamentos, seleção de estratégia, execução e notificações.',
      decisions: [
        {
          title: '6 padrões GoF com responsabilidade clara',
          detail:
            'Cada padrão resolve um eixo real de variação do domínio (meios de pagamento, validações e eventos), evitando abstração vazia.',
        },
        {
          title: 'Isolamento do núcleo de pagamento',
          detail:
            'Adicionar um novo provedor ou canal de notificação não exige alterar as condicionais centrais da transação.',
        },
        {
          title: 'Contratos HTTP explícitos',
          detail:
            'Cada endpoint valida entrada e retorna códigos de status previsíveis para facilitar testes e integração.',
        },
      ],
      relatedCertId: 'ciet',
      relatedCertLabel: 'CI&T Java AI Copilot (53h)',
    },
    bia: {
      context:
        'Projeto final do bootcamp Bradesco GenAI, Dados & Cyber (52h): um agente financeiro focado em conter respostas inventadas quando faltam dados.',
      architecture:
        'Registros financeiros de entrada -> camada de cálculo determinístico -> contexto estruturado -> geração explicativa ancorada -> filtro de checagem recusando estimativas sem fonte.',
      decisions: [
        {
          title: 'Cálculo fora do modelo de linguagem',
          detail:
            'Somas, médias e saldos vêm do código; o modelo apenas explica em linguagem natural o que os números já confirmaram.',
        },
        {
          title: 'Recusa transparente em bases incompletas',
          detail:
            'Quando falta histórico suficiente para responder a uma pergunta, a BIA diz exatamente qual dado está ausente.',
        },
        {
          title: 'Resistência a perguntas capciosas',
          detail:
            'Testes manuais incluíram solicitações de projeções não suportadas pelos dados de entrada para validar a contenção.',
        },
      ],
      relatedCertId: 'bradesco',
      relatedCertLabel: 'Bradesco GenAI, Dados & Cyber (52h)',
    },
    'scanner-cwe': {
      context:
        'Ferramenta de laboratório em cibersegurança para apoiar estudos de OWASP Top 10 e triagem estruturada de vulnerabilidades web.',
      architecture:
        'Alvo autorizado de laboratório -> módulos de inspeção por regra -> normalização de evidências -> vinculação ao identificador CWE -> exportação de relatório priorizado.',
      decisions: [
        {
          title: 'Taxonomia CWE como eixo central',
          detail:
            'Classificar cada achado com CWE padroniza a leitura técnica e conecta diretamente o alerta à causa raiz e à correção.',
        },
        {
          title: 'Regras explícitas e auditáveis',
          detail:
            'Evitar heurísticas opacas permite reproduzir o mesmo achado manualmente durante o estudo defensivo.',
        },
        {
          title: 'Uso estrito em ambientes controlados',
          detail:
            'Todos os testes foram executados exclusivamente contra alvos locais e laboratórios educacionais autorizados.',
        },
      ],
    },
    'siem-mitre': {
      context:
        'Projeto defensivo de observabilidade de segurança focado em transformar logs brutos dispersos em alertas compreensíveis e acionáveis.',
      architecture:
        'Coleta de logs heterogêneos -> normalização de campos -> motor de regras de correlação -> enriquecimento com tática e técnica MITRE ATT&CK -> saída de alerta com evidência.',
      decisions: [
        {
          title: 'Mapeamento direto à matriz MITRE ATT&CK',
          detail:
            'Ancorar regras em táticas e técnicas conhecidas reduz alertas soltos e ajuda a enxergar cadeias de comportamento.',
        },
        {
          title: 'Separação entre ruído e sequência anômala',
          detail:
            'Regras priorizam padrões correlacionados no tempo em vez de eventos isolados comuns do tráfego legítimo.',
        },
        {
          title: 'Explicabilidade no alerta',
          detail:
            'Cada alerta preserva os eventos de origem usados pela regra para acelerar investigação e ajuste de falsos positivos.',
        },
      ],
    },
    'modbus-tcp': {
      context:
        'Estudo prático de redes e segurança em automação industrial (OT) implementando o protocolo Modbus TCP diretamente sobre sockets.',
      architecture:
        'Cliente/servidor TCP puro -> montagem manual do cabeçalho MBAP (7 bytes) -> codificação/decodificação de PDU (códigos de função e endereços) -> validação de tamanho e exceções.',
      decisions: [
        {
          title: 'Sem bibliotecas prontas de protocolo',
          detail:
            'Escrever o parser byte a byte força compreensão real de endianness, limites de quadro e códigos de erro do Modbus.',
        },
        {
          title: 'Validação estrita de comprimento e framing',
          detail:
            'Checar cabeçalho MBAP e tamanho declarado evita travamentos e interpretações equivocadas diante de pacotes malformados.',
        },
        {
          title: 'Testes contra registradores simulados',
          detail:
            'Toda leitura e escrita foi conferida localmente em ambiente simulado sem interação com equipamentos industriais reais.',
        },
      ],
    },
    'vpc-3-camadas': {
      context:
        'Projeto de arquitetura de rede em nuvem com foco em defesa em profundidade, segmentação explícita e menor privilégio entre camadas.',
      architecture:
        'VPC isolada -> sub-rede pública (entrada controlada) -> sub-rede privada de aplicação -> sub-rede isolada de dados, governadas por tabelas de roteamento e regras de filtragem por zona.',
      decisions: [
        {
          title: 'Banco de dados sem rota pública direta',
          detail:
            'A camada de dados aceita conexões apenas da camada de aplicação, reduzindo drasticamente a superfície de exposição.',
        },
        {
          title: 'Roteamento e filtragem declarativos',
          detail:
            'Separar responsabilidades em sub-redes distintas facilita revisão de segurança e aplicação de infraestrutura como código.',
        },
        {
          title: 'Princípio de menor privilégio por porta e origem',
          detail:
            'Cada transição entre zonas libera apenas o fluxo estritamente necessário para a operação.',
        },
      ],
    },
    'wifi-survey': {
      context:
        'Levantamento técnico de cobertura sem fio voltado ao diagnóstico real de quedas intermitentes, baixa vazão e interferência entre canais.',
      architecture:
        'Definição de pontos de medição -> coleta de RSSI e ocupação espectral -> mapeamento de sobreposição de canais -> diagnóstico comparativo -> plano prático de ajuste de canal e posicionamento.',
      decisions: [
        {
          title: 'Medição antes de troca de hardware',
          detail:
            'Muitos problemas de Wi-Fi nascem de sobreposição de canal ou potência mal calibrada, não de falta de equipamento.',
        },
        {
          title: 'Separar interferência RF de configuração lógica',
          detail:
            'Registrar sinal junto com parâmetros dos pontos de acesso isola a causa antes de recomendar mudanças.',
        },
        {
          title: 'Documentação comparativa antes/depois',
          detail:
            'Manter registro das condições medidas permite validar objetivamente o impacto de cada ajuste.',
        },
      ],
    },
    tfidf: {
      context:
        'Motor de busca lexical construído do zero para compreender matematicamente tokenização, peso de termos e ordenação por relevância.',
      architecture:
        'Documentos de entrada -> tokenização e normalização -> construção de índice invertido -> cálculo de TF e IDF -> ranqueamento por similaridade -> interface web leve de consulta.',
      decisions: [
        {
          title: 'Implementação própria sem frameworks de busca',
          detail:
            'Construir o índice invertido e as fórmulas de peso manualmente torna cada etapa transparente e auditável.',
        },
        {
          title: 'Tratamento limpo para termos raros e ausência de match',
          detail:
            'Testar tanto palavras muito frequentes quanto consultas sem resultado garante comportamento estável de ranqueamento.',
        },
        {
          title: 'Interface leve direto no navegador',
          detail:
            'Permite inspecionar instantaneamente por que cada documento subiu ou desceu na ordem de relevância.',
        },
      ],
    },
  },
  en: {
    fraude: {
      context:
        'Hands-on imbalanced tabular classification study focused on realistic financial workloads where legitimate transactions dominate the sample.',
      architecture:
        'CSV ingestion -> cleaning and null checks -> stratified split without temporal leakage -> feature engineering -> comparative training (scikit-learn and XGBoost) -> ROC AUC and precision-recall evaluation.',
      decisions: [
        {
          title: 'Prioritize ROC AUC over raw accuracy',
          detail:
            'On heavily imbalanced datasets, predicting the majority class yields high accuracy while missing fraud; ROC AUC and PR curves measure real discrimination.',
        },
        {
          title: 'Strict split before scaling or resampling',
          detail:
            'Statistical transforms and balancing run solely on training data to prevent leakage into validation.',
        },
        {
          title: 'Cost-aware classification threshold',
          detail:
            'Decoupling predicted probability from the cutoff makes it possible to tune false positives against missed fraud.',
        },
      ],
    },
    'rag-bancario': {
      context:
        'Applied banking support study powered by document retrieval, prioritizing auditable answers grounded in internal policy text.',
      architecture:
        'Document base -> chunking with source metadata -> embeddings and retrieval index -> relevance lookup -> context-constrained prompt -> cited answer or explicit refusal.',
      decisions: [
        {
          title: 'Mandatory refusal outside the corpus',
          detail:
            'When no relevant passage clears the threshold, the pipeline refuses rather than guessing from base model priors.',
        },
        {
          title: 'Clear separation between retrieval and synthesis',
          detail:
            'Decoupling indexing, lookup, and generation makes it easy to tell whether an error came from missing context or LLM wording.',
        },
        {
          title: 'Explicit source citation per answer',
          detail:
            'Every response points back to the retrieved passages so a human operator can verify claims quickly.',
        },
      ],
    },
    javaforge: {
      context:
        'Visual desktop builder written in Rust to speed up Java Swing UI prototyping without relying on heavy IDEs.',
      architecture:
        'In-memory component tree -> interactive canvas for layout and properties -> deterministic layout serialization -> clean Java Swing source code exporter.',
      decisions: [
        {
          title: 'Rust authoring tool, pure Java output',
          detail:
            'Separating the editor (Rust) from the generated code (standard Java Swing) keeps zero proprietary runtime inside the user project.',
        },
        {
          title: 'Serializable layout state model',
          detail:
            'Representing the UI as explicit structured data supports saving, reopening, and predictable regeneration.',
        },
        {
          title: 'Maintainable exported code',
          detail:
            'Generated Swing code favors clarity so developers can continue editing manually without fighting opaque boilerplate.',
        },
      ],
    },
    kodabudget: {
      context:
        'Built during the CI&T Java AI Copilot bootcamp (53h) as a voice-driven personal finance assistant.',
      architecture:
        'Voice/text input -> Spring AI semantic parsing -> structured extraction (amount, category, intent) -> deterministic Java 21 / Spring Boot validation -> consistent persistence.',
      decisions: [
        {
          title: 'LLM for extraction; rules for validation',
          detail:
            'Spring AI parses natural phrasing while numeric bounds, signs, and required categories stay strictly enforced in Java.',
        },
        {
          title: 'Explicit handling of ambiguous speech',
          detail:
            'Commands with unclear amounts or categories ask for confirmation instead of silently recording bad entries.',
        },
        {
          title: 'Minimal logging friction',
          detail:
            'Turning expense capture into a single short utterance encourages consistent everyday use.',
        },
      ],
      relatedCertId: 'ciet',
      relatedCertLabel: 'CI&T Java AI Copilot (53h)',
    },
    kodapay: {
      context:
        'Clean architecture and design-pattern deliverable from the CI&T Java AI Copilot bootcamp (53h), modeling a transactional payments API.',
      architecture:
        'Java 21 / Spring Boot 3 REST controllers -> decoupled application layer -> 6 GoF patterns coordinating payment creation, billing strategies, execution, and notifications.',
      decisions: [
        {
          title: '6 GoF patterns with clear domain roles',
          detail:
            'Each pattern handles a real axis of variation (payment methods, validation policies, and event hooks) without hollow abstraction.',
        },
        {
          title: 'Isolated payment core',
          detail:
            'Adding a new payment method or notification channel does not require rewriting central transaction conditionals.',
        },
        {
          title: 'Explicit HTTP contracts',
          detail:
            'Every endpoint validates payloads and returns predictable status codes for testing and downstream integration.',
        },
      ],
      relatedCertId: 'ciet',
      relatedCertLabel: 'CI&T Java AI Copilot (53h)',
    },
    bia: {
      context:
        'Capstone project of the Bradesco GenAI, Dados & Cyber bootcamp (52h): a financial agent focused on preventing fabricated figures.',
      architecture:
        'Input financial records -> deterministic calculation layer -> structured prompt context -> grounded explanation -> guard check blocking unsupported estimates.',
      decisions: [
        {
          title: 'Arithmetic outside the language model',
          detail:
            'Totals, averages, and balances are computed in code; the model only narrates numbers already verified.',
        },
        {
          title: 'Transparent refusal on incomplete data',
          detail:
            'When history is insufficient to answer safely, BIA names the exact missing record.',
        },
        {
          title: 'Tested against tricky prompts',
          detail:
            'Manual checks included unsupported projection requests to confirm the anti-hallucination guardrail held.',
        },
      ],
      relatedCertId: 'bradesco',
      relatedCertLabel: 'Bradesco GenAI, Dados & Cyber (52h)',
    },
    'scanner-cwe': {
      context:
        'Cybersecurity lab utility supporting OWASP Top 10 study and structured triage of web application weaknesses.',
      architecture:
        'Authorized lab target -> rule-based inspection modules -> normalized evidence -> CWE identifier mapping -> prioritized report export.',
      decisions: [
        {
          title: 'CWE taxonomy as the core index',
          detail:
            'Attaching a CWE ID to every finding standardizes reporting and links alerts directly to root causes and remediation.',
        },
        {
          title: 'Explicit, auditable detection rules',
          detail:
            'Avoiding opaque heuristics ensures every finding can be reproduced manually during defensive study.',
        },
        {
          title: 'Strictly lab-scoped testing',
          detail:
            'All scans ran exclusively against local and authorized educational lab targets.',
        },
      ],
    },
    'siem-mitre': {
      context:
        'Defensive security monitoring project turning scattered raw logs into structured, explainable alerts.',
      architecture:
        'Heterogeneous log ingestion -> field normalization -> correlation rule engine -> MITRE ATT&CK tactic/technique tagging -> alert output with raw evidence.',
      decisions: [
        {
          title: 'Direct MITRE ATT&CK mapping',
          detail:
            'Anchoring detection rules to known tactics and techniques makes it easier to inspect suspicious behavior chains.',
        },
        {
          title: 'Separate noise from anomalous sequences',
          detail:
            'Rules favor correlated event patterns over noisy standalone entries common in normal traffic.',
        },
        {
          title: 'Explainability inside every alert',
          detail:
            'Preserving source log records speeds up triage and false-positive tuning.',
        },
      ],
    },
    'modbus-tcp': {
      context:
        'Hands-on networking and OT security study implementing the industrial Modbus TCP protocol directly over raw sockets.',
      architecture:
        'Raw TCP client/server -> manual 7-byte MBAP header framing -> PDU encoding/decoding (function codes and register addresses) -> length and exception validation.',
      decisions: [
        {
          title: 'Zero pre-built protocol wrappers',
          detail:
            'Writing the parser byte by byte builds real fluency with endianness, frame bounds, and Modbus exception codes.',
        },
        {
          title: 'Strict header and frame length checks',
          detail:
            'Validating MBAP headers and declared lengths prevents crashes and misreads on malformed frames.',
        },
        {
          title: 'Verified against simulated registers',
          detail:
            'Reads and writes ran purely against local lab simulators with no contact with live industrial hardware.',
        },
      ],
    },
    'vpc-3-camadas': {
      context:
        'Cloud network architecture study grounded in defense in depth, explicit segmentation, and least privilege across zones.',
      architecture:
        'Isolated VPC -> public subnet (controlled ingress) -> private application subnet -> isolated data subnet, enforced with route tables and zone filtering.',
      decisions: [
        {
          title: 'No direct public route to the database',
          detail:
            'The data tier accepts traffic strictly from the application layer, cutting exposure substantially.',
        },
        {
          title: 'Declarative routing and filtering',
          detail:
            'Separating tiers across distinct subnets simplifies security reviews and IaC maintenance.',
        },
        {
          title: 'Least privilege per port and source',
          detail:
            'Each inter-zone transition permits only the minimum traffic required by the workload.',
        },
      ],
    },
    'wifi-survey': {
      context:
        'Technical wireless survey designed to diagnose intermittent drops, weak throughput, and channel interference.',
      architecture:
        'Measurement grid -> RSSI and channel occupancy capture -> overlap mapping -> root-cause diagnosis -> channel and AP placement action plan.',
      decisions: [
        {
          title: 'Measure before replacing hardware',
          detail:
            'Many Wi-Fi complaints stem from overlapping channels or mis-tuned power rather than failing access points.',
        },
        {
          title: 'Separate RF interference from config issues',
          detail:
            'Logging signal strength alongside AP configuration isolates the true bottleneck first.',
        },
        {
          title: 'Before-and-after documentation',
          detail:
            'Capturing baseline and post-change readings validates every adjustment objectively.',
        },
      ],
    },
    tfidf: {
      context:
        'Lexical search engine written from scratch to build firsthand fluency in tokenization, term weighting, and relevance ranking.',
      architecture:
        'Input documents -> tokenization and normalization -> inverted index -> TF and IDF scoring -> similarity ranking -> lightweight browser search UI.',
      decisions: [
        {
          title: 'Built without search frameworks',
          detail:
            'Hand-coding the inverted index and weighting formulas keeps every scoring decision transparent and inspectable.',
        },
        {
          title: 'Clean edge-case handling',
          detail:
            'Tested with common terms, rare terms, and zero-match queries to guarantee stable ranking output.',
        },
        {
          title: 'Lightweight browser interface',
          detail:
            'Lets you test queries instantly and inspect why each document rises or falls.',
        },
      ],
    },
  },
};

export const CERTIFICATE_DEEP: Record<Locale, CertificateDeep[]> = {
  pt: [
    {
      id: 'aws-cyber',
      code: '7HXBUUV0',
      year: '2026',
      whatWasDone:
        'Trilha focada em segurança na nuvem AWS, cobrindo identidade e acesso, superfície de exposição, boas práticas de proteção de dados e leitura de risco em ambientes em nuvem.',
      learned: [
        'Princípio de menor privilégio e controle de acesso em nuvem',
        'Fundamentos de segurança compartilhada e segmentação de rede',
        'Identificação de configurações expostas e prioridades de remediação',
      ],
      image: '/portfolio/certificados/aws-ciberseguranca.svg',
    },
    {
      id: 'santander-dados',
      code: 'BLMI3G3P',
      year: '2026',
      whatWasDone:
        'Programa intensivo de engenharia e análise de dados em Python combinado com IA aplicada, concluído com o projeto final Data Pilot.',
      learned: [
        'Manipulação, limpeza e análise exploratória de dados com Python e pandas',
        'Construção de fluxos ETL e visualização objetiva de indicadores',
        'Integração de agentes e prompts estruturados sobre bases de dados (Data Pilot)',
      ],
      image: '/portfolio/certificados/santander-dados-python-ia.svg',
    },
    {
      id: 'ciet',
      code: 'MF1MLIW4',
      year: '2026',
      whatWasDone:
        'Formação prática em Java 21, Spring Boot e aceleração de desenvolvimento com IA (Copilot), encerrada com dois projetos aplicados: KodaBudget e KodaPay.',
      learned: [
        'Serviços REST em Java 21 e Spring Boot com contratos claros',
        'Integração de linguagem natural e voz com Spring AI (KodaBudget)',
        'Aplicação coordenada de 6 padrões de projeto GoF em API de pagamentos (KodaPay)',
      ],
      relatedCaseSlug: 'kodapay-api',
      relatedCaseTitle: 'KodaPay',
      image: '/portfolio/certificados/ciet-java-ai-copilot.svg',
    },
    {
      id: 'itau-java',
      code: 'BSZ0F9C2',
      year: '2026',
      whatWasDone:
        'Bootcamp voltado a desenvolvimento Java moderno aliado a ferramentas de inteligência artificial para produtividade, testes e desenho de APIs.',
      learned: [
        'Estruturação de código Java com foco em clareza e manutenibilidade',
        'Uso criterioso de assistentes de IA no ciclo de desenvolvimento e revisão',
        'Fundamentos de arquitetura orientada a contratos e validação automatizada',
      ],
      image: '/portfolio/certificados/itau-java-ia.svg',
    },
    {
      id: 'santander-excel',
      code: 'GVYJJU4L',
      year: '2026',
      whatWasDone:
        'Trilha prática unindo planilhas, automação analítica e fluxos assistidos por IA com Claude, concluída por meio de quatro desafios práticos.',
      learned: [
        'Organização e consolidação de bases tabulares para análise rápida',
        'Apoio de IA para estruturar fórmulas, análises e explicações executivas',
        'Quatro desafios práticos entregues com foco em aplicação real',
      ],
      image: '/portfolio/certificados/santander-excel-ia-claude.svg',
    },
    {
      id: 'riachuelo',
      code: 'LFLKAR7D',
      year: '2026',
      whatWasDone:
        'Programa de criação de produtos digitais com IA, finalizado com o Gerador de Currículos ATS em React, TypeScript e Tailwind com pré-visualização ao vivo e exportação em PDF.',
      learned: [
        'Prototipagem rápida de produtos web centrados em problema concreto do usuário',
        'Interface em React, TypeScript e Tailwind rodando diretamente no navegador',
        'Fluxo de geração e exportação limpa de currículo compatível com ATS',
      ],
      image: '/portfolio/certificados/riachuelo-produtos-ia.svg',
    },
    {
      id: 'bradesco',
      code: 'KMAJ7SSK',
      year: '2026',
      whatWasDone:
        'Formação combinando IA generativa, dados e cibersegurança, culminando na BIA, agente financeiro desenhado com foco anti-alucinação.',
      learned: [
        'Separação entre cálculo determinístico e síntese em linguagem natural',
        'Contenção de respostas inventadas em bases financeiras incompletas',
        'Noções integradas de segurança, privacidade e confiança em produtos com GenAI',
      ],
      relatedCaseSlug: 'dio-lab-bia-do-futuro',
      relatedCaseTitle: 'BIA',
      image: '/portfolio/certificados/bradesco-genai-dados-cyber.svg',
    },
  ],
  en: [
    {
      id: 'aws-cyber',
      code: '7HXBUUV0',
      year: '2026',
      whatWasDone:
        'Track centered on AWS cloud security covering identity and access, exposure surface, data protection basics, and practical risk reading.',
      learned: [
        'Least-privilege principles and cloud access control',
        'Shared responsibility model and network segmentation fundamentals',
        'Spotting exposed configurations and prioritizing fixes',
      ],
      image: '/portfolio/certificados/aws-ciberseguranca.svg',
    },
    {
      id: 'santander-dados',
      code: 'BLMI3G3P',
      year: '2026',
      whatWasDone:
        'Hands-on Python data analysis and engineering track paired with applied AI, capped by the Data Pilot final project.',
      learned: [
        'Data wrangling, cleaning, and exploratory analysis with Python and pandas',
        'ETL pipeline building and clear metric reporting',
        'Connecting structured prompts and agents to real datasets (Data Pilot)',
      ],
      image: '/portfolio/certificados/santander-dados-python-ia.svg',
    },
    {
      id: 'ciet',
      code: 'MF1MLIW4',
      year: '2026',
      whatWasDone:
        'Practical track in Java 21, Spring Boot, and AI-assisted development (Copilot), finished with two concrete builds: KodaBudget and KodaPay.',
      learned: [
        'Java 21 and Spring Boot REST services with explicit contracts',
        'Natural language and voice integration via Spring AI (KodaBudget)',
        'Coordinated use of 6 GoF design patterns in a payments API (KodaPay)',
      ],
      relatedCaseSlug: 'kodapay-api',
      relatedCaseTitle: 'KodaPay',
      image: '/portfolio/certificados/ciet-java-ai-copilot.svg',
    },
    {
      id: 'itau-java',
      code: 'BSZ0F9C2',
      year: '2026',
      whatWasDone:
        'Bootcamp pairing modern Java engineering with AI tools for productivity, testing, and API design.',
      learned: [
        'Structuring Java codebases for clarity and maintainability',
        'Pragmatic use of AI assistants during coding and review',
        'Contract-oriented architecture and automated validation habits',
      ],
      image: '/portfolio/certificados/itau-java-ia.svg',
    },
    {
      id: 'santander-excel',
      code: 'GVYJJU4L',
      year: '2026',
      whatWasDone:
        'Applied track combining spreadsheets, analytical automation, and Claude-assisted workflows, completed across four hands-on challenges.',
      learned: [
        'Structuring and consolidating tabular datasets for fast reading',
        'Using AI to draft formulas, checks, and concise summaries',
        'Four practical challenges completed with real workflow focus',
      ],
      image: '/portfolio/certificados/santander-excel-ia-claude.svg',
    },
    {
      id: 'riachuelo',
      code: 'LFLKAR7D',
      year: '2026',
      whatWasDone:
        'AI product-building track capped by the ATS Résumé Generator built with React, TypeScript, and Tailwind featuring live preview and PDF export.',
      learned: [
        'Rapid prototyping of browser tools grounded in real user pain points',
        'React, TypeScript, and Tailwind UI running client-side',
        'Clean ATS-friendly résumé generation and PDF export workflow',
      ],
      image: '/portfolio/certificados/riachuelo-produtos-ia.svg',
    },
    {
      id: 'bradesco',
      code: 'KMAJ7SSK',
      year: '2026',
      whatWasDone:
        'Combined track across generative AI, data, and cybersecurity, culminating in BIA, a financial agent engineered with anti-hallucination guardrails.',
      learned: [
        'Separating deterministic math from natural-language explanation',
        'Containing fabricated answers when input records are incomplete',
        'Integrated view of security, privacy, and trust in GenAI products',
      ],
      relatedCaseSlug: 'dio-lab-bia-do-futuro',
      relatedCaseTitle: 'BIA',
      image: '/portfolio/certificados/bradesco-genai-dados-cyber.svg',
    },
  ],
};

export const EVENTS_DEEP: Record<Locale, EventDeep[]> = {
  pt: [
    {
      id: 'connepi',
      hours: '24h',
      year: '2026',
      location: 'Fortaleza, CE · Congresso Norte Nordeste de Pesquisa e Inovação',
      role: 'Resumo expandido aprovado e apresentado',
      scope:
        'Apresentação do Cloud4All Brasil: atlas aberto e acessível da nuvem reunindo 145 serviços de 16 provedores, glossário estruturado, módulos temáticos e recomendador prático.',
      highlights: [
        'Resumo expandido submetido, aprovado por banca e apresentado no congresso',
        'Catalogação comparativa voltada a estudantes e desenvolvedores iniciantes em nuvem',
        'Projeto aberto mantido em repositório público no GitHub',
      ],
    },
    {
      id: 'siepex',
      hours: '40h',
      year: '2026',
      location: 'Seminário de Ensino, Pesquisa e Extensão (VIII SIEPEX)',
      role: 'Oficina ministrada',
      scope:
        'Condução de oficina prática para estudantes e comunidade acadêmica, transformando conceitos de tecnologia em exercício guiado e executável.',
      highlights: [
        'Carga horária total certificada de 40h',
        'Didática prática orientada a construção e verificação passo a passo',
        'Compartilhamento direto de repertório construído em projetos reais',
      ],
    },
  ],
  en: [
    {
      id: 'connepi',
      hours: '24h',
      year: '2026',
      location: 'Fortaleza, Brazil · North-Northeast Congress of Research and Innovation',
      role: 'Expanded abstract approved and presented',
      scope:
        'Presentation of Cloud4All Brasil: an open, accessible cloud atlas compiling 145 services from 16 providers, a structured glossary, thematic modules, and a practical recommender.',
      highlights: [
        'Expanded abstract peer-reviewed, approved, and presented at the congress',
        'Comparative cataloging geared toward students and developers learning cloud',
        'Open project maintained publicly on GitHub',
      ],
    },
    {
      id: 'siepex',
      hours: '40h',
      year: '2026',
      location: 'Seminar on Teaching, Research, and Extension (VIII SIEPEX)',
      role: 'Workshop delivered',
      scope:
        'Hands-on workshop delivered to students and the academic community, turning technical concepts into guided, runnable exercises.',
      highlights: [
        '40 certified hours',
        'Practical instruction focused on building and verifying step by step',
        'Direct sharing of workflows tested across real software builds',
      ],
    },
  ],
};
