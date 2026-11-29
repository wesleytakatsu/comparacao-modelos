'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const domain = require('../data/task-comparisons.js');
const root = path.resolve(__dirname, '..');

assert.deepEqual(domain.tasks.map(task => task.id), ['programacao', 'specs', 'guardrails', 'visao', '3d', 'design', 'agentes']);
assert.equal(new Set(domain.tasks.flatMap(task => task.benchmarks)).size, domain.benchmarks.size);
for (const task of domain.tasks) {
  for (const id of task.benchmarks) assert.ok(domain.benchmarks.has(id), id);
}

for (const [id, benchmark] of domain.benchmarks) {
  assert.ok(benchmark.rows.length, id);
  const url = benchmark.source.url;
  if (!url.startsWith('https://') && !url.startsWith('#')) {
    const sourcePath = path.resolve(root, url);
    assert.ok(sourcePath.startsWith(root + path.sep) && fs.statSync(sourcePath).isFile(), id + ' fonte local');
  }
  const unique = new Set();
  for (const row of benchmark.rows) {
    const key = row.modelId + ':' + row.effort;
    assert.ok(domain.models.has(row.modelId), key);
    assert.ok(Object.hasOwn(domain.efforts, row.effort), key);
    assert.ok(!unique.has(key), id + ' ' + key);
    unique.add(key);
    assert.ok(row.score == null || Number.isFinite(row.score), key);
    assert.ok(row.costUsd == null || Number.isFinite(row.costUsd) && row.costUsd >= 0, key);
    assert.ok(row.costUsd == null || Boolean(benchmark.cost), key);
    assert.ok(row.contextCostUsd == null || row.costUsd == null, key);
    if (row.interval) assert.ok(row.interval[0] <= row.score && row.score <= row.interval[1], key);
  }
}

const code = domain.filterRows('arena-coding', { effort: 'medium-high', maxCost: 1, order: 'cost' });
assert.deepEqual(code.map(row => [row.modelId, row.effort, row.costUsd]), [
  ['gpt-6-1-terra', 'medium', 0.22], ['gpt-6-1-sol', 'medium', 0.85]
]);
const terminal = domain.filterRows('terminal', { effort: 'medium-high' });
assert.ok(terminal.some(row => Number.isFinite(row.contextCostUsd)));
assert.ok(terminal.every(row => row.costUsd == null));
assert.deepEqual(domain.filterRows('terminal', { maxCost: 100 }), []);
assert.equal(domain.filterRows('terminal', { effort: 'medium' }).some(row => row.modelId === 'deepseek-v4-1-flash-1017'), false);

const preliminary = domain.filterRows('arena-steering', { preliminary: true });
assert.equal(preliminary.filter(row => row.status === 'preliminary').length, 2);
assert.equal(domain.filterRows('arena-steering').some(row => row.status === 'preliminary'), false);
assert.equal(preliminary.at(-1).status, 'preliminary');

const guard = domain.filterRows('guardrail-signals', { models: new Set(['gpt-6-2-astra']) });
assert.equal(guard[0].score, undefined);
assert.deepEqual(guard[0].details[0], ['Limpeza não autorizada', 0, '%']);
assert.deepEqual(domain.filterRows('guardrail-signals', { effort: 'medium' }), []);
assert.equal(domain.filterRows('arena-alignment', { query: 'kimi-k3-1-pro' })[0].sourceRank, 8);

const aa3d = domain.filterRows('aa-3d', { order: 'cost', maxCost: 0.5 });
assert.deepEqual(aa3d.map(row => row.costUsd), [0.20, 0.44, 0.49]);
assert.equal(aa3d[0].score, 1000);
assert.equal(domain.filterRows('arena-3d', { query: 'sol' })[0].score, 1869);
assert.equal(domain.filterRows('anthropic-agentic', { query: 'opus', effort: 'medium' })[0].costPerSuccess.toFixed(2), '0.97');
assert.equal(domain.benchmarks.get('spec-frontier').rows, domain.benchmarks.get('frontier').rows);
const campaign = domain.benchmarks.get('campaign-pbr');
const campaignRows = domain.filterRows('campaign-pbr', { effort: 'medium-high' });
assert.equal(campaignRows.length, 4);
assert.ok(campaignRows.every(row => row.campaign.variants.length === 2 && row.campaign.available === 6));
assert.ok(campaignRows.every(row => row.campaign.recordedUsd <= row.costUsd));
assert.equal(domain.analyzeRows(campaign, campaignRows).pairs.length, 2);
assert.equal(domain.analyzeRows(domain.benchmarks.get('terminal'), terminal).frontier.length, 0);
const coverage = domain.coverageMatrix('medium', new Set(['gpt-6-2-sol']));
assert.equal(coverage.length, 1);
assert.equal(coverage[0].cells.get('specs').get('campaign-specs'), true);
const projected = domain.projectTeam(campaign, campaignRows.slice(0, 2).map((row, i) => ({ ...row, role: 'Papel ' + i, count: 2 })));
assert.equal(projected.totalUsd, campaignRows[0].costUsd * 2 + campaignRows[1].costUsd * 2);
assert.equal(domain.projectTeam(campaign, [{ ...campaignRows[0], count: 1.5 }]).totalUsd, null);
assert.equal(domain.projectTeam(campaign, [{ modelId: 'sem-dado', effort: 'high', count: 1 }]).totalUsd, null);
console.log('Tarefas: fontes, coortes, filtros, custos, esforços e lacunas OK.');
