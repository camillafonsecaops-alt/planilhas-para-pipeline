'use strict';
// Lê o registro de etapas (caso, etapa, início do trabalho, fim, chegada) e mostra onde o tempo se perde.
const HORA = 36e5;
const h = (a, b) => (new Date(b) - new Date(a)) / HORA;
const media = (l) => (l.length ? l.reduce((s, x) => s + x, 0) / l.length : 0);
const agrupar = (l, k) => l.reduce((m, x) => m.set(x[k], [...(m.get(x[k]) || []), x]), new Map());

// Espera é o tempo entre chegar na etapa e alguém começar. Trabalho é o tempo com a mão na massa.
function porEtapa(eventos) {
  return [...agrupar(eventos, 'etapa')].map(([etapa, l]) => {
    const espera = media(l.map((e) => h(e.chegou, e.comecou)));
    const trabalho = media(l.map((e) => h(e.comecou, e.terminou)));
    return { etapa, passagens: l.length, espera: +espera.toFixed(1), trabalho: +trabalho.toFixed(1) };
  }).sort((a, b) => b.espera - a.espera);
}

function porCaso(eventos) {
  return [...agrupar(eventos, 'caso')].map(([caso, l]) => {
    const total = h(l[0].chegou, l[l.length - 1].terminou);
    const trabalho = l.reduce((s, e) => s + h(e.comecou, e.terminou), 0);
    const etapas = l.map((e) => e.etapa);
    return { caso, inicio: l[0].chegou, total, trabalho, voltou: new Set(etapas).size < etapas.length };
  });
}

// Eficiência do fluxo: de cada 100 horas de prazo, quantas foram de trabalho.
function resumo(eventos) {
  const casos = porCaso(eventos);
  return {
    casos: casos.length,
    prazoMedioHoras: +media(casos.map((c) => c.total)).toFixed(1),
    eficiencia: Math.round((casos.reduce((s, c) => s + c.trabalho, 0) / casos.reduce((s, c) => s + c.total, 0)) * 100),
    comRetrabalho: Math.round((casos.filter((c) => c.voltou).length / casos.length) * 100),
    prazoSemRetrabalho: +media(casos.filter((c) => !c.voltou).map((c) => c.total)).toFixed(1),
    prazoComRetrabalho: +media(casos.filter((c) => c.voltou).map((c) => c.total)).toFixed(1),
  };
}

// Gráfico de controle individual (XmR). Limites = média ± 2,66 × média das variações entre pontos seguidos.
// Diz se uma semana ruim é ruído normal ou sinal de que algo mudou.
function controle(valores, base = valores.length) {
  const referencia = valores.slice(0, base);
  const centro = media(referencia);
  const variacao = media(referencia.slice(1).map((v, i) => Math.abs(v - referencia[i])));
  const superior = centro + 2.66 * variacao;
  const inferior = Math.max(0, centro - 2.66 * variacao);
  let seguidos = 0;
  const sinais = valores.map((v, i) => {
    seguidos = v < centro ? Math.min(-1, seguidos - 1) : v > centro ? Math.max(1, seguidos + 1) : 0;
    if (v > superior || v < inferior) return { ponto: i + 1, valor: v, motivo: 'fora dos limites' };
    if (Math.abs(seguidos) >= 8) return { ponto: i + 1, valor: v, motivo: 'oito seguidos do mesmo lado' };
    return null;
  }).filter(Boolean);
  return { centro: +centro.toFixed(1), inferior: +inferior.toFixed(1), superior: +superior.toFixed(1), sinais };
}

module.exports = { porEtapa, porCaso, resumo, controle };
