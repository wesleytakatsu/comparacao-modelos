'use strict';

const assert = require('node:assert/strict');
const { DomainComparison, DomainRankings } = require('../data/domain.js');
const { USE_CASE_COMPARISON_DATA } = require('../data/use-cases.js');
const { MULTI_BENCHMARK_LEDGER } = require('../data.js');

const front = [
  { id: 'pontuação-superior-com-mesmo-custo', score: 80, costUsd: 1 },
  { id: 'mesma-pontuação-com-menor-custo', score: 60, costUsd: 0 },
  { id: 'empate', score: 80, costUsd: 1 }
];
assert.deepEqual(DomainComparison.getParetoFront([
  { score: 70, costUsd: 1 }, { score: 60, costUsd: 0.25 },
  { score: 99, costUsd: null }, { score: null, costUsd: 0 }, ...front
]), front);
assert.equal(DomainComparison.getParetoExplanation('modelo-sem-medições').eligible, false);
const cursor = DomainComparison.getCursorParetoRuns();
const frontier = DomainComparison.getParetoFront(cursor);
for (const modelId of new Set(cursor.map(run => run.modelId))) {
  assert.equal(DomainComparison.getParetoExplanation(modelId).isPareto, frontier.some(run => run.modelId === modelId));
}

let missing = 0;
for (const useCase of USE_CASE_COMPARISON_DATA.useCases) {
  assert.deepEqual(DomainRankings.calculateUseCaseRanking(useCase.id, { unsupported: 100 }), useCase.rankings);
  const rows = DomainRankings.calculateUseCaseRanking(useCase.id, { coding: 1, speed: -1 });
  for (const row of rows) {
    const measure = MULTI_BENCHMARK_LEDGER.find(item => item.modelId === row.modelId)?.sweBenchVerified;
    if (!Number.isFinite(measure)) {
      assert.deepEqual(row.missingAxes, ['coding']);
      assert.equal(row.fitScore, null);
      assert.equal(row.rank, null);
      missing++;
    } else {
      assert.ok(Number.isFinite(row.fitScore));
      assert.ok(Number.isInteger(row.rank));
    }
  }
  assert.equal(DomainRankings.getUseCaseHighlights(rows).count, rows.filter(row => Number.isFinite(row.fitScore)).length);
}
assert.ok(missing > 0);
console.log('Rankings de decisão: eixos ausentes e dominância de Pareto validados.');
