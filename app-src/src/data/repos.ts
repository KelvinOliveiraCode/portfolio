export type RepoAreaId = 'dados' | 'web' | 'infra' | 'cyber' | 'ti' | 'backend';

export interface RepoAreaData {
  id: RepoAreaId;
  count: number;
  unlistedCount?: number;
  repos: string[];
}

/**
 * Real confirmed repository names grouped across the 6 real areas.
 * Area counts sum to 122 because some repositories belong to more than one area.
 * Unique public GitHub repositories total: 118.
 * Only confirmed names are listed; the 2 unlisted Web repositories are shown as a count linking to GitHub.
 */
export const REPO_AREAS: RepoAreaData[] = [
  { id: 'dados', count: 28, repos: ["SelfEvoPI", "agente-suporte-bancario-rag", "analise-churn-cohort", "bot-fii-sentimento", "classificador-documentos-fiscais", "dashboard-vendas-porsche-dio", "dashboard-vendas-streamlit", "dashboard-xbox", "data-pilot", "deteccao-de-fraudes", "detector-deepfake-audio", "dio-lab-bia-do-futuro", "energy-dashboard-predial", "etl-vendas-datawarehouse", "evolith-site", "excel-para-investimentos", "kb-search", "meus-desafios-criativos", "miniguia-estudos-notebooklm", "mlops-registro-drift", "opin-bot", "organizador-imposto-de-renda", "podcast-ia-na-pratica", "previsao-demanda-estoque", "previsor-inadimplencia-xgboost", "prompt-analise-feedbacks-bancarios-dio", "prospectos-n8n-telegram", "recomendador-produtos-ml"] },
  { id: 'web', count: 26, repos: ["KelvinOliveiraCode", "PBuilder", "SelfEvoPI-site", "calculadora-financeira-pwa", "chopp-gourmet", "cloud4all", "dashboard-metricas-site", "editor-json-visual", "esquematicoedu", "finvibe-ai", "garimpo", "gerador-curriculos-ats-v2", "gerador-de-curriculos-ats", "kodaros-ferramentas", "kodaros-mostruario", "kodaros-site", "loja-ebooks-kodaros", "modelos-de-sites", "olaria", "opencode-browser-chat", "pagina-status-sistema", "portfolio", "slide-temporario", "slidestage", "techcards", "tessumax-landing"] },
  { id: 'infra', count: 24, repos: ["calculadora-enlace-cobre", "camera-onboarding", "certificador-cobre-simulado", "cftv-simulador-nvr", "config-backup-switches", "demand-limiting", "energy-dashboard-predial", "finops-alerta-orcamento", "finops-dashboard", "iac-terraform-github-actions", "infra-as-code-lab", "mapeador-rede-lan-arp", "modbus-scanner", "monitor-qos-enlace", "network-ci-pipeline", "pipeline-iot-energia", "rack-planner", "rede-lab-topologia", "simulador-ospf-simples", "status-page-multi-regiao", "validador-qos-voip", "vms-integration-labs", "vpc-3-tier-segura", "wifi-site-survey"] },
  { id: 'cyber', count: 21, repos: ["analisador-logs-ssh-mitre", "analisador-pcap-anomalias", "auditor-headers-seguranca", "cofre-senhas-aes256", "container-scanner-imagens", "detector-deepfake-audio", "dio-brute-force-medusa", "dio-desafio-guardduty", "dio-malware-python", "forense-memoria-simples", "guardai-dio-agent", "honeypot-portas-evidencia", "pentest-lab-scanner", "portal-cliente-oauth2-rbac", "relatorio-compliance-lgpd", "scanner-owasp-top10-web", "scanner-portas-banner", "serverless-log-guard", "siem-logs-lab", "siem-luz-brute-force", "threat-intel-dashboard"] },
  { id: 'ti', count: 12, repos: ["MegaAGT", "backup-gfs-verificacao-hash", "backup-remoto-s3-criptografado", "dashboard-sla-helpdesk", "desligamento-agendado-frota", "helpdesk-tickets", "inventario-ativos-ti", "lab-backup-recuperacao", "portal-autoatendimento-helpdesk", "prospectos-n8n-telegram", "reset-senha-ad-automacao", "workstation-onboarding"] },
  { id: 'backend', count: 11, repos: ["api-gestao-frota-veiculos", "app-bancario-digital", "javaforge", "kodabudget-api", "kodapay-api", "kodapay-api-v2", "loja-virtual-completa", "marketplace-servicos-freelance", "poo-java-estudo", "portal-cliente-oauth2-rbac", "sistema-agendamento-consultas"] },
];

export const CASE_STUDY_REPO_MAP: Record<string, string> = {
  "fraude": "deteccao-de-fraudes",
  "rag-bancario": "agente-suporte-bancario-rag",
  "javaforge": "javaforge",
  "kodabudget": "kodabudget-api",
  "kodapay": "kodapay-api",
  "bia": "dio-lab-bia-do-futuro",
  "scanner-cwe": "pentest-lab-scanner",
  "siem-mitre": "siem-logs-lab",
  "modbus-tcp": "modbus-scanner",
  "vpc-3-camadas": "vpc-3-tier-segura",
  "wifi-survey": "wifi-site-survey",
  "tfidf": "kb-search"
};

export const CASE_STUDY_SLUGS: Record<string, string> = {
  "fraude": "deteccao-de-fraudes",
  "rag-bancario": "agente-suporte-bancario-rag",
  "javaforge": "javaforge",
  "kodabudget": "kodabudget-api",
  "kodapay": "kodapay-api",
  "bia": "dio-lab-bia-do-futuro",
  "scanner-cwe": "pentest-lab-scanner",
  "siem-mitre": "siem-logs-lab",
  "modbus-tcp": "modbus-scanner",
  "vpc-3-camadas": "vpc-3-tier-segura",
  "wifi-survey": "wifi-site-survey",
  "tfidf": "kb-search"
};
