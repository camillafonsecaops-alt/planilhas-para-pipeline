'use strict';
// Registro fictício do processo antigo: pouca hora de trabalho, muita hora parada, e volta quando a entrada vem incompleta.
const ETAPAS = [['Entrada', 1, 0.5], ['Triagem', 6, 0.5], ['Preparação', 5, 1.5], ['Execução', 8, 3], ['Conferência', 14, 1], ['Fechamento', 3, 0.5]];

function gerar(semente = 8, casos = 60) {
  let s = semente;
  const r = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const eventos = [];
  for (let c = 1; c <= casos; c += 1) {
    let agora = new Date('2026-01-05T08:00:00Z').getTime() + c * 4 * 36e5;
    const passar = ([etapa, espera, trabalho]) => {
      const chegou = agora, comecou = chegou + espera * (0.5 + r()) * 36e5, terminou = comecou + trabalho * (0.7 + r() * 0.6) * 36e5;
      eventos.push({ caso: `C${String(c).padStart(2, '0')}`, etapa, chegou: new Date(chegou).toISOString(), comecou: new Date(comecou).toISOString(), terminou: new Date(terminou).toISOString() });
      agora = terminou;
    };
    for (const e of ETAPAS) { passar(e); if (e[0] === 'Conferência' && r() < 0.35) { passar(ETAPAS[3]); passar(e); } }
  }
  return eventos;
}

// Prazo médio por semana, em horas: 10 antes da mudança, 12 depois. A semana 8 parece ruim e não é.
const SEMANAS = [49, 52, 47, 51, 54, 48, 50, 56, 49, 51, 44, 41, 37, 35, 33, 34, 31, 32, 30, 33, 31, 30];

module.exports = { gerar, SEMANAS };
