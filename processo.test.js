'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { porEtapa, porCaso, resumo, controle } = require('./processo');
const { gerar, SEMANAS } = require('./exemplo');
const ev = (caso, etapa, chegou, comecou, terminou) => ({ caso, etapa, ...Object.fromEntries(Object.entries({ chegou, comecou, terminou }).map(([k, v]) => [k, `2026-01-05T${String(v).padStart(2, '0')}:00:00Z`])) });

test('separa espera de trabalho', () => {
  assert.deepStrictEqual(porEtapa([ev('A', 'Triagem', 8, 12, 13)]), [{ etapa: 'Triagem', passagens: 1, espera: 4, trabalho: 1 }]);
});

test('passar duas vezes pela mesma etapa é retrabalho', () => {
  const l = [ev('A', 'X', 8, 8, 9), ev('A', 'Y', 9, 9, 10), ev('A', 'X', 10, 10, 11), ev('B', 'X', 8, 8, 9)];
  assert.deepStrictEqual(porCaso(l).map((c) => c.voltou), [true, false]);
  assert.strictEqual(resumo(l).comRetrabalho, 50);
});

test('limites do gráfico de controle pela conta manual', () => {
  const c = controle([10, 12, 10, 12]);
  assert.deepStrictEqual([c.centro, c.inferior, c.superior, c.sinais.length], [11, 5.7, 16.3, 0]);
});

test('semana ruim isolada não dispara alarme; a mudança dispara', () => {
  const c = controle(SEMANAS, 10);
  assert.ok(!c.sinais.some((s) => s.ponto <= 10));
  assert.ok(c.sinais.length >= 8);
});

test('no exemplo, a maior parte do prazo é espera', () => {
  const r = resumo(gerar());
  assert.ok(r.eficiencia < 25);
  assert.ok(r.prazoComRetrabalho > r.prazoSemRetrabalho);
});
