'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const center = require('../data/ranking-center.js');
const { estimateApi, projectScenario } = require('../data/ranking-economics.js');
const manifest = require('./practical-benchmarks/decision-tasks.js');
const { resultStatus } = require('../data/task-comparisons.js');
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
assert.ok(center.rank(general,provisional,{ preliminary:true }).rows.every(row => resultStatus(row) === 'Provisório'));
assert.equal(resultStatus({ score:0 }), 'Publicado');
assert.equal(resultStatus({ score:null }), 'Sem pontuação');
assert.equal(resultStatus({ campaign:{ available:2,planned:3 } }), 'Campanha incompleta');
const cursor = center.allCohorts.get('cursorbench');
const platformCategory = center.categories.get('plataforma');
const codexGo = center.rank(platformCategory,cursor,{ platform:'codex',plan:'openai-chatgpt-go',effort:'medium' });
assert.ok(codexGo.rows.some(row => row.modelId === 'gpt-5-6-terra' && row.offer.source === '#plan/openai-chatgpt-go'));
assert.ok(!codexGo.rows.some(row => row.modelId === 'gpt-5-6-luna'));
assert.ok(codexGo.rows.every(row => row.offer.surface === 'codex'));
const codexPlus = center.rank(platformCategory,cursor,{ platform:'codex',plan:'openai-chatgpt-plus',effort:'high' });
assert.ok(!codexPlus.rows.some(row => row.modelId === 'gpt-5-6-terra'));
assert.equal(center.rank(center.categories.get('go-inteligencia'),aa,
  { models:new Set(['gpt-6-2-sol']), platform:'go' }).rows.length,0);
assert.ok(center.rank(general,aa,{ since:'2026-12-01' }).rows.some(row => row.modelId === 'muse-ember-1-1'));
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
for (const id of ['equilibrio','frontend','jogos']) {
  const profile = center.profiles.find(item => item.id === id);
  assert.ok(center.composite(profile.weights,profile.effort,{ profile:id }).configs.filter(row => row.score != null).length >= 2,id);
}
const frontProfile = center.profiles.find(item => item.id === 'frontend');
assert.equal(frontProfile.effort,'max');
assert.equal(center.composite(frontProfile.weights,'medium',{ profile:frontProfile.id }).configs.some(row => row.score != null),false);
assert.equal(center.axesForProfile('frontend').find(axis => axis.id === 'vision').cohort,'arena-image-web');
assert.equal(center.axesForProfile('jogos').find(axis => axis.id === 'implementation').cohort,'campaign-pbr');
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

assert.equal(center.apiTariffs('muse-ember-1-1','2026-12-11').find(item=>item.id==='standard').rates.input,0);
assert.equal(center.apiTariffs('muse-ember-1-1','2026-12-16').find(item=>item.id==='standard').rates.input,.07);
assert.equal(center.apiTariffs('minimax-m4').find(item=>item.id==='standard').rates.input,.8);
assert.equal(center.apiTariffs('qwen4-35b-a3b').find(item=>item.id==='standard').rates.input,.06);
assert.ok(center.categories.get('cad-parametrico').cohorts.includes('kimi-card-cad-with'));
assert.equal(center.apiTariffs('glm-5-4').find(item=>item.id==='standard').rates.input,1.4);
assert.equal(center.apiTariffs('kimi-k3-1-pro').find(item=>item.id==='highspeed').rates.output,20);
assert.equal(center.apiTariffs('qwen4-max').find(item=>item.id==='global').rates.output,4.24);
assert.equal(center.apiTariffs('deepseek-v4-1-flash-1017').find(item=>item.id==='off-peak').rates.output,.6);
assert.equal(center.apiTariffs('deepseek-v4-pro-0813').find(item=>item.id==='standard').rates.output,3.96);
assert.equal(center.apiTariffs('deepseek-v4-pro-0813').find(item=>item.id==='off-peak').rates.output,1.98);
assert.equal(center.allCohorts.get('aa-calendar-v0-1-dec').rows.find(r=>r.modelId==='gpt-6-2-sol'&&r.effort==='medium').score,69.2);
assert.ok(center.allCohorts.get('aa-office-browser-dec').rows.some(r=>r.modelId==='gpt-6-1-terra'&&r.score===98));
assert.equal(center.allCohorts.has('aa-decision-v2-1-dec'),false);
assert.equal(center.apiTariffs('glm-5-4').find(item=>item.id==='standard').rates.cacheRead,.26);
assert.equal(center.apiTariffs('glm-5-3').find(item=>item.id==='standard').rates.output,4.4);
assert.ok(center.plans.some(p=>p.id==='opencode-go-teams'&&p.modelAccess.some(m=>m.modelId==='minimax-m4')));
assert.ok(aa.rows.some(row=>row.modelId==='minimax-m4'&&row.score===47&&row.evidenceDate==='2026-12-11'));
assert.ok(aa.rows.some(row=>row.modelId==='step-5'&&row.score===40));
assert.ok(!center.access.get('hy3-tencent')?.has('go'));
assert.ok(!center.access.get('deepseek-v4-flash-0731')?.has('zen'));
assert.ok(center.access.get('gpt-6-2-sol')?.has('zen'));
assert.ok(center.access.get('step-5')?.has('go'));
assert.ok(!center.access.get('step-5-preview')?.has('go'));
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
assert.equal(center.apiTariffs('gemini-4-carbon','2026-11-30').find(item => item.id === 'standard').rates.input,2);
assert.equal(center.apiTariffs('gemini-4-carbon','2026-12-01').find(item => item.id === 'standard').validThrough,null);
assert.deepEqual(center.apiTariffs('gpt-6-2-astra','2025-01-01'),[]);
assert.deepEqual(center.apiTariffs('gpt-6-2-astra','2026-11-28'),[]);
assert.deepEqual(center.apiTariffs('gpt-6-2-astra','2026-11-31'),[]);
assert.deepEqual(center.apiTariffs('gpt-6-2-astra',''),[]);
const costAt = (modelId,input,tariffId = 'standard',cacheRead = 0,cacheWrite = 0) =>
  estimateApi(center.apiTariffs(modelId).find(item => item.id === tariffId),{
    ...scenario,input,output:1000,peakInput:input + cacheRead + cacheWrite,cacheRead,cacheWrite
  }).value;
assert.equal(costAt('claude-haiku-5-5',100000),.0105);
assert.equal(costAt('claude-haiku-5-5',100001),.0525005);
assert.equal(costAt('claude-haiku-5-5',200000),.1025);
assert.equal(costAt('claude-haiku-5-5',100000,'write-5m',10000,10000),.05925);
assert.equal(costAt('claude-haiku-5-5',100000,'batch'),.00525);
assert.equal(costAt('claude-haiku-5-5',100001,'batch'),.02625025);
assert.equal(costAt('claude-haiku-5-5',100000,'batch-write-5m',10000,10000),.029625);
assert.equal(costAt('claude-haiku-5-5',100000,'batch-write-1h',10000,10000),.0315);
assert.equal(costAt('gpt-6-luna',272000),.0277);
assert.equal(costAt('gpt-6-luna',300000),.06075);
assert.equal(costAt('gpt-6-luna',300000,'write-default',10000,10000),.06345);
assert.equal(costAt('gpt-6-luna',272000,'batch'),.01385);
assert.equal(costAt('gpt-6-luna',300000,'flex'),.030375);
assert.equal(costAt('gpt-6-luna',300000,'fast'),.1215);
assert.equal(costAt('gpt-6-luna',300000,'regional'),.066825);
assert.equal(costAt('gpt-6-luna',300000,'background-2h'),.042525);
assert.equal(costAt('gpt-6-luna',300000,'background-8h'),.03645);
assert.ok(!center.apiTariffs('gpt-6-luna').some(item => item.id === 'ultrafast'));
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

assert.equal(costAt('gpt-6-3-astra',272000),2.216);
assert.equal(costAt('gpt-6-3-astra',300000),4.86);
assert.equal(costAt('gpt-6-3-astra',300000,'fast'),9.72);
assert.equal(costAt('gpt-6-3-astra',300000,'batch'),2.43);
assert.ok(!center.apiTariffs('gpt-6-3-astra').some(item=>item.id==='ultrafast'));
assert.deepEqual(center.apiTariffs('gpt-6-3-astra','2026-12-10'),[]);
assert.ok(center.apiTariffs('gpt-6-3-astra','2026-12-11').some(item=>item.id==='standard'));
console.log('Tarifas Astra 6.3: Standard, Fast, Batch, contexto longo e data.');

const blenderCategories = ['blender-producao','blender-cenas','blender-mcp','blender-preferencia','blender-procedural'];
for (const id of blenderCategories) {
  const category = center.categories.get(id);
  assert.ok(category,id);
  assert.ok(center.categoryStatus(category).cohorts.length,id);
  assert.ok(center.categoryStatus(category).cohorts.every(c => c.id.startsWith('blender-')),id);
}
const glb = center.allCohorts.get('blender-glb-preliminary');
assert.ok(glb.rows.length);
assert.ok(glb.rows.every(row => row.status === 'preliminary'));
assert.equal(center.rank(center.categories.get('blender-preferencia'),glb,{effort:'all'}).rows.length,0);
assert.ok(center.allCohorts.has('blender-mcp-rating'));
assert.ok(!center.allCohorts.has('blender-mcp-votes'));
assert.ok(!center.categoryStatus(general).cohorts.some(c=>c.id.startsWith('blender-')));
console.log('Blender: categorias isoladas, preferência preliminar e métricas auxiliares verificadas.');

const heliumRates=center.apiTariffs('gemini-helium','2026-12-18');
assert.equal(heliumRates.find(x=>x.id==='standard').rates.input,1.5);
assert.equal(heliumRates.find(x=>x.id==='batch').rates.output,3.75);
assert.equal(heliumRates.find(x=>x.id==='flex').rates.cacheRead,.0375);
assert.equal(heliumRates.find(x=>x.id==='priority').rates.output,13.5);
assert.deepEqual(center.apiTariffs('gemini-helium','2026-12-17'),[]);
assert.ok(!center.allCohorts.get('aa-current').rows.some(r=>r.modelId==='gemini-helium'));
const heliumV51=center.allCohorts.get('aa-index-v51-helium-launch');
assert.equal(heliumV51.version,'5.1');
assert.equal(heliumV51.rows.find(r=>r.modelId==='gemini-helium').score,55);
assert.ok(center.categoryStatus(center.categories.get('geral')).cohorts.some(c=>c.id===heliumV51.id));
assert.ok(!center.categoryStatus(center.categories.get('blender-producao')).cohorts.some(c=>c.id.startsWith('helium-')));
console.log('Helium: tarifas por modalidade e preservação do índice 5.0.2 verificadas.');

assert.equal(center.allCohorts.get('aa-511-dec30').version,'5.1.1');
assert.equal(center.allCohorts.get('aa-511-dec30').rows.length,15);
assert.equal(center.allCohorts.get('aa-511-dec30').rows.find(r=>r.modelId==='gemini-helium'&&r.effort==='minimal').time,.9);
assert.ok(center.categories.get('geral').cohorts.includes('aa-511-dec30'));
assert.ok(center.categories.get('cad-parametrico').cohorts.includes('claude56-launch-7'));
assert.ok(!center.categories.get('modelagem').cohorts.includes('claude56-launch-7'));

assert.ok(center.categories.get('cad-parametrico').cohorts.includes('claude56-system-0'));
assert.ok(center.categories.get('contexto-longo').cohorts.includes('helium-card-8'));
assert.equal(center.allCohorts.get('claude56-system-0').rows.find(r=>r.modelId==='claude-opus-5-6').score,89.5);

assert.equal(center.allCohorts.get('aa-511-dec31-new').rows.length,10);
assert.equal(center.allCohorts.get('aa-511-dec31-new').version,'5.1.1');
assert.ok(center.categories.get('geral').cohorts.includes('aa-511-dec31-new'));

assert.equal(center.allCohorts.get('deeprsi-11-elo').rows.find(r=>r.modelId==='claude-opus-5-6').score,1987);
assert.ok(center.categories.get('ciencia').cohorts.includes('deeprsi-11-elo'));
assert.ok(!center.categories.get('geral').cohorts.includes('dory-loop-0'));
assert.ok(!center.categories.get('blender-producao').cohorts.some(id=>id.startsWith('cascade3-')));

assert.equal(center.apiTariffs('mimo-v2-6-pro').find(x=>x.id==='batch').rates.output,.435);
assert.equal(center.apiTariffs('mimo-v2-6-pro').find(x=>x.id==='ultraspeed').rates.output,8.7);
assert.equal(center.apiTariffs('mimo-v2-6-flash').find(x=>x.id==='batch').rates.input,.07);
