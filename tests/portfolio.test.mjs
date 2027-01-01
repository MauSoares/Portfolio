import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const portfolio = readFileSync(new URL('../app/Portfolio.tsx', import.meta.url), 'utf8');
const translations = readFileSync(new URL('../app/translations.ts', import.meta.url), 'utf8');

test('professional evidence comes before the personal introduction and the timeline lives in Background', () => {
  assert.ok(portfolio.indexOf('id="projetos"') < portfolio.indexOf('id="sobre"'));
  assert.ok(portfolio.indexOf('id="trajetoria"') < portfolio.indexOf('id="path-title"'));
  assert.match(portfolio, /Ver projeto profissional/);
  assert.match(portfolio, /Trabalhei em consultas e filtros encadeados/);
});

test('investment is grouped into a smaller technical studies section', () => {
  assert.match(portfolio, /id="estudos"/);
  assert.match(portfolio, /const studies = visible\.filter/);
  assert.match(translations, /"Estudos técnicos": "Technical studies"/);
});

test('details provide stable project fragments and explicitly restore focus when closing', () => {
  assert.match(portfolio, /#projeto-/);
  assert.match(portfolio, /onCloseAutoFocus=/);
  assert.match(portfolio, /onCloseAutoFocus=\{restoreProjectFocus\}/);
  assert.match(portfolio, /addEventListener\("hashchange"/);
});

test('contact prioritizes remote junior C# development in both languages', () => {
  const intro = 'Busco oportunidades remotas como desenvolvedor júnior C#/.NET.';
  assert.ok(portfolio.includes(intro));
  assert.ok(translations.includes(intro));
});

test('Zifra is featured after professional work before AI experiment, with a live playtest link', () => {
  assert.ok(portfolio.indexOf('id: "pecas"') < portfolio.indexOf('id: "zifra"'));
  assert.ok(portfolio.indexOf('id: "zifra"') < portfolio.indexOf('id: "jobmatch"'));
  assert.match(portfolio, /https:\/\/ariddna\.itch\.io\/zifra/);
  assert.match(translations, /"Jogar Zifra": "Play Zifra"/);
});

test('portfolio links to the verified public GitHub and local bilingual resumes', () => {
  assert.match(portfolio, /https:\/\/github\.com\/MauSoares/);
  assert.match(portfolio, /Mauricio-Soares-CV-PT\.pdf/);
  assert.match(portfolio, /Mauricio-Soares-CV-EN\.pdf/);
});

test('current skills are distinguished from professional skills and completed education', () => {
  assert.match(portfolio, /Projetos pessoais e estudos/);
  assert.match(translations, /"Projetos pessoais e estudos": "Personal projects and studies"/);
  assert.match(portfolio, /className="education-status">\{tr\("CONCLUÍDO"\)\}/);
});
