'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const center = require('../data/ranking-center.js');
const { estimateApi, projectScenario } = require('../data/ranking-economics.js');
const manifest = require('./practical-benchmarks/decision-tasks.js');
const { jobsForVersion, runKey, promptHash } = require('./practical-benchmarks/campaign.js');
const snapshot = require('../data/practical-decision-benchmarks-2026.js');

assert.ok(center.categories.size >= 159);
assert.equal(center.profiles.length,12);
assert.equal(center.allCohorts.get('aa-current').version,'5.0.2');
assert.equal(center.allCohorts.get('aa-history').version,'4.1.1');
for (const category of center.categories.values()) {
  const status = center.categoryStatus(category);
  assert.ok(status.note || status.ranked.length,category.id);
  if (category.indirect) assert.equal(status.ranked.length,0,category.id);
  for (const cohort of status.cohorts) {
    assert.ok(cohort.source.url && cohort.version,cohort.id);
    assert.ok(cohort.rows.every(row => center.models.has(row.modelId) && Object.hasOwn(center.efforts,row.effort)),cohort.id);
    if (/^(docs|data)\//.test(cohort.source.url)) {
      assert.ok(fs.existsSync(path.resolve(__dirname,'..',cohort.source.url.split('#')[0])),cohort.id);
    }
  }
}

assert.equal(snapshot.version,manifest.version);
assert.equal(snapshot.runs.length,72);
assert.deepEqual(new Set(snapshot.runs.map(run => run.runId)),new Set(jobsForVersion(snapshot.version).map(runKey)));
for (const execution of snapshot.runs) {
  const spec = manifest.tasks[execution.taskId];
  assert.equal(snapshot.cases[execution.taskId].challenge.sha256,promptHash(spec.prompt));
  assert.deepEqual(manifest.score(execution.taskId,execution.output),execution.checks);
}
for (const [id, test] of Object.entries(manifest.tasks)) {
  const valid = { answers:test.expected.map(([key, items]) => ({ id:key,items:[...items] })) };
  assert.ok(manifest.score(id,valid).every(item => item.passed));
  valid.answers[0].items.push('invalido');
  assert.ok(manifest.score(id,valid).some(item => !item.passed));
}

const general = center.categories.get('geral');
const aa = center.allCohorts.get('aa-current');
const modelIds = new Set(['gpt-6-2-sol','gpt-6-1-terra']);
const m = center.rank(general,aa,{ effort:'medium',models:modelIds,cost:0.41 });
assert.ok(m.rows.some(row => row.modelId === 'gpt-6-2-sol' && row.costUsd === 0.41));
assert.ok(m.rows.every(row => row.effort === 'medium' && row.costUsd <= 0.41));
assert.deepEqual(center.rank(general,aa,{ effort:'medium',cost:0 }).rows,[]);
assert.equal(center.rank(general,aa,{ evidence:'editorial' }).rows.length,0);
const provisional = center.allCohorts.get('webdev-november');
assert.equal(center.rank(general,provisional).rows.length,0);
assert.ok(center.rank(general,provisional,{ preliminary:true }).rows.every(row => row.rank == null));
assert.equal(center.rank(center.categories.get('go-inteligencia'),aa,
  { models:new Set(['gpt-6-2-sol']), platform:'go' }).rows.length,0);
assert.equal(center.rank(general,aa,{ since:'2026-12-01' }).rows.length,0);
assert.ok(center.rank(general,aa,{ context:500000, families:new Set(['gpt']) }).rows.every(row => row.model.contextTokens >= 500000));
assert.ok(center.rank(general,aa,{ metric:'pareto' }).rows.some(row => row.frontier && row.rank == null));
const deep = center.allCohorts.get('deep-swe');
assert.ok(deep.rows.filter(row => row.costUsd && row.score).every(row => row.costPerSuccess === row.costUsd / (row.score / 100)));
assert.equal(center.allCohorts.get('gdpval').rows.some(row => row.costUsd != null),false);

const weights = center.composite({ implementation:200, programming:100 },'medium',{ models:modelIds });
assert.ok(Math.abs(weights.active.reduce((sum,axis) => sum + axis.weight,0) - 1) < 1e-9);
assert.ok(weights.configs.every(row => row.score != null && row.coverage > .99999));
const incomplete = center.composite({ implementation:1,vision:1 },'medium',{ models:new Set(['gpt-6-astra']) });
assert.equal(incomplete.configs[0].score,null);
assert.ok(center.composite({},'high').configs.every(row => row.score == null));
const switcher = center.changes(aa,'gpt-6-2-sol','medium',new Set(['gpt-6-1-terra']));
assert.equal(switcher.base.score,52);
assert.ok(switcher.options.some(item => item.row.modelId === 'gpt-6-2-sol' && item.row.effort === 'high' && item.quality === 3));
assert.ok(switcher.options.every(item => modelIds.has(item.row.modelId) && item.marginalCost == null));
const controlled = { direction:'desc', comparableCost:true, timeLabel:'minutes', ratios:true, rows:[
  { modelId:'a',effort:'medium',score:60,costUsd:3,time:5,interval:[55,65] },
  { modelId:'b',effort:'medium',score:62,costUsd:3,time:4,interval:[57,67] },
  { modelId:'c',effort:'medium',score:62,costUsd:1,time:null },
  { modelId:'a',effort:'high',score:59,costUsd:4,time:9 }
] };
const comparisons = center.changes(controlled,'a');
assert.equal(comparisons.options.find(item => item.row.modelId === 'b').improves,true);
assert.equal(comparisons.options.find(item => item.row.modelId === 'b').intervalsOverlap,true);
assert.equal(comparisons.options.find(item => item.row.modelId === 'c').improves,false);
assert.equal(comparisons.options.find(item => item.row.effort === 'high').quality,-1);

const solRates = center.apiTariffs('gpt-6-2-sol');
const standard = solRates.find(item => item.id === 'standard');
const scenario = { input:5000,cacheRead:20000,cacheWrite:0,output:1000,reasoning:500,reasoningIncluded:true,tools:0,peakInput:25000 };
assert.equal(estimateApi(standard,scenario).value,.022);
assert.equal(estimateApi(standard,{ ...scenario,reasoningIncluded:false }).value,.027);
assert.equal(estimateApi(standard,{ ...scenario,cacheWrite:10 }).value,null);
assert.equal(estimateApi(solRates.find(item => item.id === 'write-30m'),{ ...scenario,cacheWrite:10000 }).value,.047);
assert.equal(estimateApi(standard,{ ...scenario,input:400000,peakInput:350000 }).value,1.619);
assert.equal(estimateApi(standard,{ ...scenario,peakInput:1000000 }).value,null);
assert.equal(estimateApi(standard,{ ...scenario,input:0,cacheRead:0,peakInput:0 }).value,.01);
assert.equal(estimateApi(standard,{ ...scenario,reasoning:2000 }).value,null);
assert.equal(center.apiTariffs('gemini-4-carbon','2026-12-01').find(item => item.id === 'standard').rates.input,4);
assert.ok(center.apiTariffs('gpt-6-2-astra').some(item => item.id === 'background-2h'));
const quota = center.goUsage('go',[{ id:'go:kimi-k3',spend:1.5 },{ id:'go:qwen3-8-max',spend:1.5 }]);
assert.equal(quota.monthly.percent,20);
assert.equal(quota.weekly.percent,40);
assert.equal(quota.fiveHours.percent,100);
assert.equal(center.goUsage('go',[{ id:'go:beam-free',spend:1 }]).monthly.valid,false);
const budget = projectScenario([{ tasks:5,unitCost:0 },{ tasks:10,unitCost:.11 }],{ days:10,repeats:2,budget:20,monthlyPrice:40 });
assert.equal(budget.total,22);
assert.equal(budget.volume,300);
assert.equal(budget.budgetRemaining,-2);
assert.equal(projectScenario([{ tasks:1,unitCost:null }],{ days:10,repeats:1,budget:20 }).total,null);
console.log('Centro de rankings: catálogo, esforço, coortes, pesos, preços, dominância, franquias e campanha verificados.');
