/* Cálculo de cenários. Um valor ausente torna indisponível apenas o cenário que precisa dele. */
(function (root) {
  'use strict';

  const nonnegative = value => Number.isFinite(value) && value >= 0;
  const tokens = value => Number.isSafeInteger(value) && value >= 0;
  const usd = value => Number(value.toFixed(10));
  const components = [
    ['input', 'Entrada sem cache'], ['cacheRead', 'Leitura de cache'],
    ['cacheWrite', 'Gravação de cache'], ['output', 'Saída faturável']
  ];

  function estimateApi(tariff, scenario) {
    if (!tariff) return { value: null, reason: 'Falta tarifa para esta modalidade de cobrança.' };
    const { input, cacheRead, cacheWrite, output, reasoning, tools, peakInput } = scenario;
    if (![input, cacheRead, cacheWrite, output, reasoning, peakInput].every(tokens) || !nonnegative(tools)) {
      return { value: null, reason: 'Use tokens inteiros e valores de ferramentas a partir de zero.' };
    }
    if (scenario.reasoningIncluded && reasoning > output) {
      return { value: null, reason: 'Raciocínio incluído deve caber na saída faturável.' };
    }
    if (nonnegative(tariff.maxInput) && peakInput > tariff.maxInput) {
      return { value: null, reason: 'O pico por chamada excede o limite de entrada documentado.' };
    }
    if (input + cacheRead + cacheWrite > 0 && peakInput === 0) {
      return { value: null, reason: 'Informe o pico de entrada por chamada.' };
    }
    if (peakInput > input + cacheRead + cacheWrite) {
      return { value: null, reason: 'O pico por chamada deve caber na entrada total do cenário.' };
    }
    let rates = tariff.rates;
    let band = tariff.name;
    if (tariff.threshold != null && peakInput > tariff.threshold) {
      if (tariff.longRates) rates = tariff.longRates;
      else if (tariff.multiplier) rates = Object.fromEntries(components.map(([key]) => [key,
        nonnegative(rates[key]) && nonnegative(tariff.multiplier[key]) ? rates[key] * tariff.multiplier[key] : null]));
      else return { value: null, reason: 'Tarifa de contexto longo desconhecida para este modo de cobrança.' };
      band += ' · contexto longo';
    }
    const usage = { input, cacheRead, cacheWrite, output: output + (scenario.reasoningIncluded ? 0 : reasoning) };
    const breakdown = components.map(([id, label]) => ({ id, label, tokens: usage[id], rate: rates[id],
      value: usage[id] === 0 ? 0 : nonnegative(rates[id]) ? usage[id] * rates[id] / 1e6 : null }));
    if (breakdown.some(row => row.value == null)) {
      return { value: null, reason: 'Falta tarifa para ' + breakdown.filter(row => row.value == null).map(row => row.label.toLowerCase()).join(', ') + '.', breakdown };
    }
    return { value: usd(breakdown.reduce((total, row) => total + row.value, tools)), breakdown, tools, band };
  }

  function projectScenario(rows, { days, repeats, budget, monthlyPrice }) {
    if (!tokens(days) || !tokens(repeats) || days === 0 || repeats === 0 || !nonnegative(budget)) return null;
    const priced = rows.map(row => ({ ...row, volume: tokens(row.tasks) && row.tasks > 0 ? row.tasks * days * repeats : null }));
    const complete = priced.length > 0 && priced.every(row => Number.isSafeInteger(row.volume) && nonnegative(row.unitCost));
    const volume = complete ? priced.reduce((sum, row) => sum + row.volume, 0) : null;
    const metered = complete ? usd(priced.reduce((sum, row) => sum + row.volume * row.unitCost, 0)) : null;
    return {
      rows: priced.map(row => ({ ...row, cost: row.volume != null && nonnegative(row.unitCost) ? usd(row.volume * row.unitCost) : null })),
      total: metered,
      budgetRemaining: metered == null ? null : usd(budget - metered),
      effectiveSubscription: volume > 0 && nonnegative(monthlyPrice) ? usd(monthlyPrice / volume) : null,
      volume
    };
  }

  const api = { estimateApi, projectScenario, nonnegative };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.RankingEconomics = api;
})(typeof window !== 'undefined' ? window : globalThis);
