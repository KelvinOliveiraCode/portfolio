/* scripts/verificar-site.mjs · checagens locais do site estático.
   Roda sem dependências e não modifica arquivos. */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const erros = [];
const avisos = [];

function arquivos(extensoes) {
  const lista = [];
  function percorrer(pasta) {
    for (const entrada of readdirSync(pasta, { withFileTypes: true })) {
      if (entrada.name === '.git' || entrada.name === 'app-src' || entrada.name === 'node_modules') continue;
      const caminho = join(pasta, entrada.name);
      if (entrada.isDirectory()) percorrer(caminho);
      else if (extensoes.some((e) => entrada.name.endsWith(e))) lista.push(caminho);
    }
  }
  percorrer(RAIZ);
  return lista;
}

const html = arquivos(['.html']);
const texto = arquivos(['.html', '.css', '.js', '.json', '.md', '.mjs', '.xml']);

function rel(caminho) {
  return relative(RAIZ, caminho).replaceAll('\\', '/');
}

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-z-]+)="([^"]*)"/g)) out[m[1]] = m[2];
  return out;
}

function existe(local, de) {
  let semBusca = local.split(/[?#]/)[0];
  if (semBusca.startsWith('/portfolio/')) semBusca = semBusca.slice('/portfolio'.length);
  if (semBusca.startsWith('/')) {
    const alvo = join(RAIZ, semBusca);
    return existsSync(alvo) && (statSync(alvo).isFile() || existsSync(join(alvo, 'index.html')));
  }
  if (!semBusca) return true;
  const alvo = resolve(dirname(de), decodeURIComponent(semBusca));
  if (!existsSync(alvo)) return false;
  return statSync(alvo).isFile() || existsSync(join(alvo, 'index.html'));
}

for (const arquivo of html) {
  const s = readFileSync(arquivo, 'utf8');
  const ids = new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

  for (const m of s.matchAll(/<(?:a|link|img|script|source)[^>]*>/g)) {
    const a = attrs(m[0]);
    const alvo = a.href || a.src;
    if (!alvo) continue;
    if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(alvo)) continue;
    if (alvo.startsWith('#')) continue; // âncoras da home são renderizadas pelo app
    if (!existe(alvo, arquivo)) erros.push(`${rel(arquivo)}: arquivo local ausente ${alvo}`);
  }

  if (rel(arquivo) !== '404.html') {
    for (const hreflang of ['pt-BR', 'en', 'x-default']) {
      if (!s.includes(`hreflang="${hreflang}"`)) {
        erros.push(`${rel(arquivo)}: falta hreflang ${hreflang}`);
      }
    }
  }
}

const repos = JSON.parse(readFileSync(join(RAIZ, 'data', 'repos.json'), 'utf8'));
if (repos.total !== repos.repos.length) {
  erros.push(`data/repos.json: total ${repos.total} diverge do array com ${repos.repos.length} repositórios`);
}

const index = readFileSync(join(RAIZ, 'index.html'), 'utf8');
const projetos = readFileSync(join(RAIZ, 'projetos', 'index.html'), 'utf8');
if (!projetos.includes('118')) {
  avisos.push('index.html: fallback de repositórios não corresponde a data/repos.json');
}
if (!readFileSync(join(RAIZ,'sitemap.xml'),'utf8').includes('projetos/opin-bot')) {
  avisos.push('index.html: contagem da árvore não corresponde a data/repos.json');
}
for (const linha of projetos.split('\n')) {
  if (/repositórios públicos/.test(linha) && !linha.includes(String(repos.total))) {
    avisos.push('projetos/index.html: descrição com contagem antiga');
    break;
  }
}

for (const arquivo of texto) {
  const s = readFileSync(arquivo, 'utf8');
  const travessao = String.fromCharCode(8212);
  const setas = new RegExp('[' + String.fromCharCode(8599, 8594, 8595, 8593) + ']');
  if (s.includes(travessao)) erros.push(`${rel(arquivo)}: travessão encontrado`);
  if (setas.test(s)) avisos.push(`${rel(arquivo)}: seta decorativa encontrada`);
}

if (avisos.length) {
  console.log(`Avisos: ${avisos.length}`);
  for (const a of avisos.slice(0, 20)) console.log('  ' + a);
}
if (erros.length) {
  console.error(`Falhas: ${erros.length}`);
  for (const e of erros.slice(0, 40)) console.error('  ' + e);
  process.exit(1);
}
console.log(`Verificação concluída: ${html.length} páginas, ${repos.total} repositórios, links e metadados consistentes.`);
