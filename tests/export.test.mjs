import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dir = new URL('../out/', import.meta.url);
const html = (p) => readFileSync(new URL(p, dir), 'utf8');

test('Portuguese and English are independently exported, with accessible locale metadata', () => {
  const pt = html('index.html');
  const en = html('en/index.html');
  assert.match(pt, /<html lang="pt-BR"/);
  assert.match(en, /<html lang="en"/);
  assert.match(pt, /Plataforma de peças automotivas/);
  assert.match(en, /Automotive parts platform/i);
  assert.match(pt, /https:\/\/ariddna\.itch\.io\/zifra/);
  assert.match(en, /https:\/\/ariddna\.itch\.io\/zifra/);
});

test('PDFs and project screenshots are exported byte-for-byte', () => {
  const paths = [
    'cv/Mauricio-Soares-CV-PT.pdf', 'cv/Mauricio-Soares-CV-EN.pdf',
    'projects/zifra/menu.jpg', 'projects/zifra/classico.jpg',
    'projects/parts/atividades.png', 'projects/parts/cadastro.png',
    'projects/parts/detalhes.png', 'projects/parts/historico.png',
    'projects/jobmatch/analise-curriculo.png', 'projects/jobmatch/busca-vagas.png',
    'projects/jobmatch/criar-curriculo.png', 'projects/jobmatch/curriculo-pdf.png',
    'projects/jobmatch/preferencias.png', 'projects/jobmatch/ranking.png',
    'favicon.svg'
  ];
  for (const p of paths) assert.deepEqual(readFileSync(new URL(p, dir)), readFileSync(new URL('../public/'+p, import.meta.url)), p);
});

test('every referenced local stylesheet, script, image and file exists on the static host', () => {
  for (const p of ['index.html', 'en/index.html']) {
    const content = html(p);
    for (const [, path] of content.matchAll(/(?:src|href)="(\/(?:_next|projects|cv)\/[^"?#]+)"/g)) {
      assert.ok(existsSync(new URL('.'+path, dir)), path + ' from ' + p);
    }
  }
});
