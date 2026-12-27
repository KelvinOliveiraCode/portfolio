#!/usr/bin/env python3
"""Gera as páginas estáticas por rota a partir do build do app (app-src/).
Uso: cd app-src && npm install --legacy-peer-deps && npm run build
     python3 scripts/gerar-paginas.py app-src/dist
Cada rota vira um index.html próprio com título, meta, OG, canonical e
hreflang próprios, nos endereços históricos do site."""
import html
import os
import re
import shutil
import sys

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
DIST = sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, "app-src", "dist")
BASE = "https://kelvinoliveiracode.github.io/portfolio/"

PAGINAS = [
    ("", "Kelvin Oliveira: Engenheiro de Sistemas de IA",
     "Portfólio de Kelvin Oliveira em Ananindeua, PA: agentes de IA, RAG, MCP, OPIN BOT, SelfEvoPI, backend e dados com Java/Spring Boot, JS/TS com Node, Python, Go e Rust."),
    ("projetos/", "Projetos, sites e repositórios: Kelvin Oliveira",
     "Os 12 casos de estudo aprofundados, 15 páginas e projetos web públicos e explorador nominal dos 118 repositórios no GitHub."),
    ("certificados/", "Certificados e eventos: Kelvin Oliveira",
     "7 bootcamps corporativos DIO em 2026 (310h verificáveis), XV CONNEPI 2026 (24h) e VIII SIEPEX 2026 (40h)."),
    ("sobre/", "Sobre: Kelvin Oliveira",
     "Formação, metodologia de engenharia e trajetória de Kelvin Oliveira em inteligência artificial e automação."),
    ("projetos/opin-bot/", "OPIN BOT (Projetos): Kelvin Oliveira",
     "Assistente pessoal local executado como daemon Node.js sem nenhuma dependência npm, com 138 testes rápidos e 142 na suíte completa."),
    ("projetos/selfevopi/", "SelfEvoPI (Projetos): Kelvin Oliveira",
     "Harness de agente de código autoevolutivo que transforma melhorias em um ciclo fechado, auditável e testado, com 1.303 testes."),
    ("projetos/deteccao-de-fraudes/", "Detecção de Fraude (Projetos): Kelvin Oliveira",
     "Classificação em base desbalanceada com 284 mil transações e ROC AUC 0,94."),
    ("projetos/agente-suporte-bancario-rag/", "Agente de Suporte Bancário RAG (Projetos): Kelvin Oliveira",
     "Recuperação fundamentada em base documental para respostas rastreáveis de atendimento."),
    ("projetos/javaforge/", "JavaForge (Projetos): Kelvin Oliveira",
     "Construtor visual de interfaces Swing desenvolvido em Rust."),
    ("projetos/kodabudget-api/", "KodaBudget (Projetos): Kelvin Oliveira",
     "Assistente financeiro por voz construído com Java 21 e Spring AI."),
    ("projetos/kodapay-api/", "KodaPay (Projetos): Kelvin Oliveira",
     "API de pagamentos estruturada com 6 padrões de projeto GoF."),
    ("projetos/dio-lab-bia-do-futuro/", "BIA (Projetos): Kelvin Oliveira",
     "Agente financeiro projetado com foco anti-alucinação."),
    ("projetos/pentest-lab-scanner/", "Scanner de Pentest por CWE (Projetos): Kelvin Oliveira",
     "Varredura estruturada mapeando achados diretamente à taxonomia CWE."),
    ("projetos/siem-logs-lab/", "SIEM com regras MITRE ATT&CK (Projetos): Kelvin Oliveira",
     "Correlação de eventos de segurança orientada a táticas e técnicas MITRE ATT&CK."),
    ("projetos/modbus-scanner/", "Modbus TCP do zero (Projetos): Kelvin Oliveira",
     "Implementação direta do protocolo industrial Modbus TCP sem abstrações prontas."),
    ("projetos/vpc-3-tier-segura/", "VPC em 3 camadas (Projetos): Kelvin Oliveira",
     "Arquitetura de rede segmentada isolando acesso público, aplicação e dados."),
    ("projetos/wifi-site-survey/", "Survey de Wi-Fi (Projetos): Kelvin Oliveira",
     "Levantamento de cobertura, canais e interferência em redes sem fio."),
    ("projetos/kb-search/", "Busca TF-IDF própria (Projetos): Kelvin Oliveira",
     "Motor de busca lexical implementado do zero com ponderação TF-IDF."),
]


def pagina(tpl, path, title, desc):
    url = BASE + path
    page = tpl
    page = re.sub(r"<title>.*?</title>", f"<title>{html.escape(title)}</title>", page)
    for padrao in [r'(<meta\s+name="description"\s+content=")[^"]*(")',
                   r'(<meta\s+property="og:description"\s+content=")[^"]*(")',
                   r'(<meta\s+name="twitter:description"\s+content=")[^"]*(")']:
        page = re.sub(padrao, lambda m: m.group(1) + html.escape(desc, quote=True) + m.group(2),
                      page, flags=re.S)
    for padrao in [r'(<meta property="og:title" content=")[^"]*(")',
                   r'(<meta name="twitter:title" content=")[^"]*(")']:
        page = re.sub(padrao, lambda m: m.group(1) + html.escape(title, quote=True) + m.group(2), page)
    page = page.replace(f'content="{BASE}"', f'content="{url}"')
    page = page.replace(f'href="{BASE}"', f'href="{url}"')
    links = (f'<link rel="alternate" hreflang="pt-BR" href="{url}" />'
             f'<link rel="alternate" hreflang="en" href="{url}?lang=en" />'
             f'<link rel="alternate" hreflang="x-default" href="{url}" />')
    page = page.replace("</head>", links + "</head>")
    noscript = (f"<noscript><main><h1>{html.escape(title)}</h1><p>{html.escape(desc)}</p>"
                '<p><a href="/portfolio/">Kelvin Oliveira</a> · '
                '<a href="/portfolio/projetos/">Projetos</a> · '
                '<a href="/portfolio/certificados/">Certificados</a> · '
                '<a href="/portfolio/sobre/">Sobre</a></p></main></noscript>')
    return page.replace('<div id="root"></div>', '<div id="root"></div>' + noscript)


def main():
    tpl = open(os.path.join(DIST, "index.html")).read()
    for path, title, desc in PAGINAS:
        dst = os.path.join(RAIZ, path, "index.html")
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        open(dst, "w").write(pagina(tpl, path, title, desc))
        print(path or "/")
    page404 = tpl.replace("<title>Kelvin Oliveira: Engenheiro de Sistemas de IA</title>",
                          "<title>Página não encontrada: Kelvin Oliveira</title>")
    page404 = page404.replace(
        '<div id="root"></div>',
        '<div id="root"></div><noscript><main><h1>Página não encontrada</h1>'
        '<p><a href="/portfolio/">Voltar ao início</a></p></main></noscript>')
    open(os.path.join(RAIZ, "404.html"), "w").write(page404)
    for f in os.listdir(os.path.join(DIST, "assets")):
        shutil.copy(os.path.join(DIST, "assets", f), os.path.join(RAIZ, "assets", f))
        print("asset", f)
    shutil.copy(os.path.join(DIST, "favicon.svg"), os.path.join(RAIZ, "favicon.svg"))
    sm = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
          'xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for path, _title, _desc in PAGINAS:
        loc = BASE + path
        pr = "1.0" if path == "" else "0.9" if path == "projetos/" else \
            "0.8" if path in ("sobre/", "certificados/") else "0.6"
        sm.append(f'  <url><loc>{loc}</loc><lastmod>2026-12-27</lastmod>'
                  f'<changefreq>weekly</changefreq><priority>{pr}</priority>'
                  f'<xhtml:link rel="alternate" hreflang="pt-BR" href="{loc}"/>'
                  f'<xhtml:link rel="alternate" hreflang="en" href="{loc}?lang=en"/>'
                  f'<xhtml:link rel="alternate" hreflang="x-default" href="{loc}"/></url>')
    sm.append("</urlset>")
    open(os.path.join(RAIZ, "sitemap.xml"), "w").write("\n".join(sm) + "\n")
    print("sitemap", len(PAGINAS), "urls")


if __name__ == "__main__":
    main()
