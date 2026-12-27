# portfolio-kelvin-v2

[English](README.en.md) · **Português (Brasil)**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#) [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](#) [![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#) [![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-222?style=flat-square&logo=githubpages)](#) [![PT/EN](https://img.shields.io/badge/i18n-PT%2FEN-4AA8E0?style=flat-square)](#)

Portfólio multipágina de **Kelvin Oliveira** em português e inglês. A versão atual é um app React em `app-src/`, buildado com Vite e publicado como páginas estáticas por rota nos endereços históricos do site.

## O que é

Site de portfólio que apresenta os projetos, números e competências de Kelvin Oliveira. É um site estático multilíngue (PT/EN) que consome dados em JSON, navega por rotas e publica no GitHub Pages via GitHub Actions.

## Status

Em produção (versão v3, refatoração com dither, globo com arcos do Pará às capitais, escuro principal e claro completo). Publicado em <https://kelvinoliveiracode.github.io/portfolio/> (HTTP 200 verificado). Deploy automático via GitHub Actions.

## Funcionalidades

- 6 páginas: Home, Projetos (arquivo completo), casos de estudo (`/projetos/<slug>/`), Sobre, Certificados e 404.
- **OPIN BOT**: projeto principal, primeiro card dos projetos principais, seção própria na home e caso de estudo em `/projetos/opin-bot/` (assistente pessoal local, 138 testes rápidos, 142 na suíte completa, zero dependências npm).
- **SelfEvoPI**: seção própria na home, com a wordmark do projeto, os números medidos e o link para o repositório.
- **Explorador em árvore do GitHub** na home, com números rastreados a uma fonte.
- **Filtro por área e busca** na página de projetos.
- **12 casos de estudo** gerados por `scripts/gen-case-pages.mjs`.
- **7 bootcamps DIO** (310h) com certificados e link de verificação.
- **i18n PT/EN** (`data/i18n.json`).
- Direção visual: preto e branco sem acento cromático, planeta de Terra em pontos (canvas 2D) no hero, movimento opcional que respeita `prefers-reduced-motion`, contraste mínimo 4,5:1.

## Arquitetura

Código em `app-src/` (React + Vite + Tailwind). Build: `cd app-src && npm install --legacy-peer-deps && npm run build`, depois `python3 scripts/gerar-paginas.py app-src/dist` gera um `index.html` por rota com meta própria e o `sitemap.xml`. Os dados reais de repositórios e áreas ficam em `data/*.json` e alimentam o explorador dos 118 repositórios; `scripts/verificar-site.mjs` confere páginas, links e metadados.

```mermaid
flowchart LR
    H[index.html + rotas] --> D[data/*.json]
    D --> R[repos.json - snapshot GitHub]
    D --> C[destaques.json - casos]
    D --> L[live-pages.json · areas.json · i18n.json]
    GH[GitHub Actions deploy.yml] --> SYNC[scripts/sync-repos.mjs]
    SYNC --> R
    GH --> GEN[scripts/gen-case-pages.mjs]
    GEN --> C
    P[css + js - tema, i18n, efeitos] --> H
```

## Stack

- HTML5, CSS3 (design tokens em `css/tokens.css`)
- JavaScript vanilla (rotas, i18n, efeitos, explorador)
- JSON (dados)
- Node (scripts de geração/sincronização)
- Deploy: GitHub Actions → GitHub Pages

## Estrutura do repositório

```text
portfolio/
├── index.html · 404.html
├── css/                 # tokens, site, páginas, index
├── js/                  # home, efeitos, i18n, tree, strip, arquivo, planeta
├── data/
│   ├── repos.json       # snapshot público (118 repos)
│   ├── destaques.json   # textos dos casos de estudo
│   ├── live-pages.json  # páginas publicadas verificadas
│   ├── areas.json · i18n.json
├── certificados/        # página de certificados
├── scripts/             # servidor_local, sync-repos, gen-case-pages
└── .github/workflows/deploy.yml
```

## Pré-requisitos e instalação

Nenhum para servir. Para desenvolvimento, Python 3 ou Node.

## Como executar

Requer Node.js 18 ou superior. Não há build.

```bash
python scripts/servidor_local.py
# http://localhost:8791 (Cache-Control: no-store, sem cache velho de CSS/JS)

# ou, sem o script
python -m http.server 8080
# abra http://localhost:8080/index.html
```

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) publica em GitHub Pages sob `/portfolio/`; o pipeline sincroniza `repos.json`, regenera as páginas de caso e publica.

## Testes e qualidade

Não há suíte de testes automatizada (ausência de `package.json`/framework de teste confirmada). A qualidade é mantida por: dados com fonte rastreada (dado sem origem não entra), checagem dos números contra `repos.json`/certificados, e contraste mínimo 4,5:1 em todo texto.

## Revisão de 29/11/2026

Esta cópio inclui a rodada de correções documentada em `docs/revisao-2026-11-29.md`. Os números saem de `data/repos.json`, a versão inglesa tem URLs com `?lang=en`, e o script `scripts/verificar-site.mjs` checa links, âncoras, contagens e metadados antes do deploy.

Para rodar a verificação:

```bash
node scripts/verificar-site.mjs
```

Para servir esta cópia em outra porta:

```bash
$env:PORT = "8792"
python scripts/servidor_local.py
```

## Decisões técnicas e trade-offs

- Zero build/framework: site leve, direto no GitHub Pages; o custo é gerenciar rotas e i18n à mão.
- Dados em JSON com fonte rastreada: cada número do site tem origem verificável; sincronização automática do snapshot de repositórios no deploy.
- Design monocromático discreto com um único motivo (planeta): identidade forte sem ruído; movimento opcional por acessibilidade.

## Limitações conhecidas e roadmap

- Sem CMS: conteúdo novo exige editar os JSONs e rodar o gerador de casos.
- O snapshot `repos.json` é atualizado no deploy (se a chamada à GitHub API falhar, mantém o commitado).

## Processo de desenvolvimento

Projeto individual de Kelvin Oliveira, construído com agentes de IA orquestrados e revisado pelo autor. A arquitetura do site, o design system e a revisão são do autor.

## Licença e autor

Este repositório **não possui arquivo de licença** (sem `LICENSE`). Copyright (c) Kelvin Rebelo de Oliveira.

**Autor**: [Kelvin Oliveira](https://github.com/KelvinOliveiraCode)
