'use strict';
const { mkdirSync, writeFileSync } = require('node:fs');
const { barras } = require('./grafico');
const { porEtapa, resumo, controle } = require('./processo');
const { gerar, SEMANAS } = require('./exemplo');
const eventos = gerar();
const etapas = porEtapa(eventos);
const r = resumo(eventos);
const c = controle(SEMANAS, 10);
console.table(etapas); console.log(r); console.log(c);
const n = (v) => String(v).replace('.', ',');
mkdirSync('imagens', { recursive: true });
writeFileSync('imagens/espera.svg', barras({
  titulo: `${etapas[0].etapa} é onde o pedido mais fica parado`, apoio: 'Horas de espera até alguém começar, média por passagem. Dados fictícios.',
  legenda: [['vermelho', 'Primeiro ponto a tratar'], ['cinza', 'Demais etapas']],
  itens: etapas.map((e, i) => ({ nome: e.etapa, valor: e.espera, rotulo: `${n(e.espera)} h (trabalho: ${n(e.trabalho)} h)`, cor: i ? 'cinza' : 'vermelho' })),
}));

// Gráfico de controle
const L = 800, x = (i) => 60 + i * (640 / (SEMANAS.length - 1)), y = (v) => 330 - (v - 20) * 5;
const T = '#1B2236', A = '#667085';
const t = (px, py, s, txt, e = '') => `<text x="${px.toFixed(1)}" y="${py.toFixed(1)}" font-size="${s}" ${e}>${txt}</text>`;
const linha = (v, nome, cor, traco) => `<line x1="60" x2="700" y1="${y(v)}" y2="${y(v)}" stroke="${cor}" stroke-width="1.5" ${traco}/>` + t(708, y(v) + 4, 12, `${nome} ${n(v)}`, `fill="${A}"`);
const fora = new Set(c.sinais.map((s) => s.ponto - 1));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} 385" font-family="Arial, sans-serif" role="img" aria-label="Prazo por semana com limites de controle"><rect width="${L}" height="385" fill="#fff"/>`
  + t(24, 34, 20, 'A melhora é real: saiu do limite e não voltou', `font-weight="700" fill="${T}"`)
  + t(24, 58, 13, 'Prazo médio em horas, por semana. Limites calculados com as 10 semanas antes da mudança. Dados fictícios.', `fill="${A}"`)
  + `<circle cx="30" cy="84" r="5" fill="#B4BCCB"/>` + t(42, 89, 13, 'Variação normal', `fill="${T}"`) + `<circle cx="170" cy="84" r="5" fill="#3548D4"/>` + t(182, 89, 13, 'Sinal de mudança', `fill="${T}"`)
  + linha(c.superior, 'Limite', '#D9472B', 'stroke-dasharray="5 4"') + linha(c.centro, 'Média', '#667085', '') + linha(c.inferior, 'Limite', '#D9472B', 'stroke-dasharray="5 4"')
  + `<line x1="${(x(9) + x(10)) / 2}" x2="${(x(9) + x(10)) / 2}" y1="94" y2="335" stroke="#B4BCCB" stroke-dasharray="3 3"/>` + t((x(9) + x(10)) / 2 + 6, 104, 12, 'Novo processo', `fill="${A}"`)
  + `<polyline fill="none" stroke="#B4BCCB" stroke-width="2" points="${SEMANAS.map((v, i) => `${x(i).toFixed(1)},${y(v)}`).join(' ')}"/>`
  + SEMANAS.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v)}" r="5" fill="${fora.has(i) ? '#3548D4' : '#B4BCCB'}"/>` + t(x(i), y(v) - 11, 11, v, `text-anchor="middle" font-weight="700" fill="${T}"`) + t(x(i), 355, 11, i + 1, `text-anchor="middle" fill="${A}"`)).join('')
  + t(60, 375, 12, 'Semana', `fill="${A}"`) + '</svg>\n';
writeFileSync('imagens/controle.svg', svg);
