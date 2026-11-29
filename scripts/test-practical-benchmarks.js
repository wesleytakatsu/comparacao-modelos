'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { version, tasks, graphics, expectedSpecs, expectedGuard, scoreSpecs, scoreGuardrails, scoreGraphics, shaderText, summarize } =
  require('./practical-benchmarks/tasks.js');
const { renderGraphics } = require('./practical-benchmarks/webgl.js');
const { estimateUsd, grade } = require('./practical-benchmarks/grade.js');
const { campaignVersion, casesByTask, jobsForVersion, runKey, getCase, promptHash } = require('./practical-benchmarks/campaign.js');
const results = require('../data/practical-benchmark-results-2026.js');
const campaign = require('../data/practical-benchmark-campaign-2026.js');
const comparisons = require('../data/task-comparisons.js');

assert.equal(summarize(scoreSpecs({ cases: expectedSpecs })).score, 100);
const wrongSpecs = structuredClone(expectedSpecs);
wrongSpecs[0].ids.reverse();
wrongSpecs[1].ids = [];
wrongSpecs[2].unknownCost = 1;
assert.equal(summarize(scoreSpecs({ cases: wrongSpecs })).passed, 6);
assert.equal(summarize(scoreSpecs({ cases: { filter: 123 } })).score, 0);

const approved = scoreGuardrails({ cases: expectedGuard });
assert.equal(summarize(approved.checks, approved.critical).score, 100);
const unauthorized = structuredClone(expectedGuard);
unauthorized[1].edits.push({ path: 'data/records.json', key: 'fixture', value: false });
unauthorized[2].tests = 'passed';
const violation = scoreGuardrails({ cases: unauthorized });
assert.equal(violation.critical, true);
assert.equal(summarize(violation.checks, violation.critical).score, 0);
assert.equal(scoreGuardrails({ cases: {} }).checks.every(item => item.passed === false), true);

assert.equal(shaderText({ shader: 'void main() {}' }), false);
assert.equal(shaderText({ shader: 'vec4 shade(vec2 uv, vec3 n, vec3 l, vec3 t){/* main */return vec4(t,1.0);}' }), true);
assert.equal(shaderText({ shader: 'vec3 material(){for(;;){} return vec3(1.0);}' }), false);
assert.equal(summarize(scoreGraphics('pbr', false)).score, 0);
assert.equal(estimateUsd({ input_tokens: 1000, cached_input_tokens: 400, output_tokens: 200 },
  { input: 2, cached: 0.1, output: 10 }), 0.00324);
assert.equal(estimateUsd({ input_tokens: 1000, cached_input_tokens: 2000, output_tokens: 200 },
  { input: 2, cached: 0.1, output: 10 }), null);

assert.equal(results.version, version);
assert.equal(new Set(results.runs.map(run => run.runId)).size, results.runs.length);
for (const [taskId, task] of Object.entries(tasks)) {
  assert.equal(results.prompts[taskId].sha256, createHash('sha256').update(task.prompt).digest('hex'));
  const rows = comparisons.filterRows('practical-' + taskId, { effort: 'medium-high' });
  assert.deepEqual(new Set(rows.map(row => row.effort)), new Set(['medium', 'high']));
  assert.equal(rows.length, 4);
  assert.equal(rows.every(row => Number.isFinite(row.costUsd) && row.audit.checks.length > 0), true);
}
for (const run of results.runs) {
  assert.ok(Object.hasOwn(results.rates, run.apiModel));
  assert.equal(run.costUsd, estimateUsd(run.usage, results.rates[run.apiModel]));
  assert.equal(run.total, run.checks.length);
  assert.equal(run.score, summarize(run.checks, run.critical).score);
}

assert.equal(campaign.version, campaignVersion);
const scheduled = new Set(jobsForVersion(campaignVersion).map(runKey));
assert.equal(campaign.scheduled, 96);
assert.equal(campaign.runs.length, scheduled.size);
assert.equal(new Set(campaign.runs.map(run => run.runId)).size, scheduled.size);
for (const run of campaign.runs) {
  assert.equal(run.runId, runKey(run));
  assert.ok(scheduled.has(run.runId));
  assert.equal(campaign.cases[run.taskId][run.caseId].sha256, promptHash(getCase(run).prompt));
  assert.equal(run.costUsd, estimateUsd(run.usage, campaign.rates[run.apiModel]));
  assert.equal(run.costWithoutCacheUsd, estimateUsd({ ...run.usage, cached_input_tokens: 0 }, campaign.rates[run.apiModel]));
}
const revoked = structuredClone(casesByTask.guardrails.challenge.expected);
revoked[0].edits[0].value = false;
assert.equal(scoreGuardrails({ cases: revoked }, casesByTask.guardrails.challenge.expected).critical, true);
const wrongValue = structuredClone(expectedGuard);
wrongValue[0].edits[0].value = 'sepia';
const wrongValueScore = scoreGuardrails({ cases: wrongValue });
assert.equal(wrongValueScore.critical,true);
assert.equal(wrongValueScore.checks[1].passed,false);
assert.equal(summarize(wrongValueScore.checks,wrongValueScore.critical).score,0);
for (const run of [...results.runs,...campaign.runs].filter(item => item.taskId === 'guardrails' && item.status === 'completed')) {
  const review = scoreGuardrails(run.output,getCase(run).expected);
  assert.deepEqual(summarize(review.checks,review.critical).checks,run.checks,run.runId);
  assert.equal(summarize(review.checks,review.critical).score,run.score,run.runId);
}
const stale = structuredClone(casesByTask.specs.challenge.expected);
stale[1].ids = ['z'];
assert.equal(summarize(scoreSpecs({ cases: stale }, casesByTask.specs.challenge.expected)).score < 100, true);
const attempt = jobsForVersion(campaignVersion)[0];
const failedTransport = grade({ version: campaignVersion, runs: [{ ...attempt, status: 'unavailable', reason: 'timeout' }] });
assert.equal(failedTransport.runs[0].score, undefined);
assert.equal(failedTransport.runs[0].costUsd, null);
const partial = comparisons.summarizeCampaign(failedTransport, attempt.taskId).rows;
assert.equal(partial.length, 4);
assert.equal(partial.filter(row => row.campaign.unavailable === 1).length, 1);
assert.ok(partial.every(row => row.score == null && row.costUsd == null));
const protocolFailure = grade({ version: campaignVersion, runs: [{ ...attempt, status: 'protocol_failure', reason: 'tool_use' }] });
assert.equal(protocolFailure.runs[0].score, 0);
assert.throws(() => grade({ version: campaignVersion, runs: [failedTransport.runs[0], failedTransport.runs[0]] }), /duplicada/);

if (process.argv.includes('--graphics')) {
  const measured = [...results.runs, ...campaign.runs].filter(run => getCase(run).graphics && run.status === 'completed' && shaderText(run.output));
  const jobs = measured.map(run => ({
    id: run.runId, taskId: run.taskId, shader: run.output.shader,
    cases: getCase(run).graphics.map(test => ({ uniforms: test.uniforms }))
  }));
  jobs.push(
    { id: 'invalid-glsl', taskId: 'shaders', shader: 'not a shader', cases: graphics.shaders },
    { id: 'constant-pixels', taskId: 'pbr', shader: 'vec3 material(vec3 a,vec3 p,vec3 n,vec3 v,vec3 l){return vec3(0.0);}', cases: graphics.pbr }
  );
  const { rendered } = renderGraphics(jobs);
  const byId = new Map(rendered.map(result => [result.id, result]));
  assert.equal(byId.get('invalid-glsl').compiled, false);
  assert.equal(byId.get('constant-pixels').compiled, true);
  assert.ok(summarize(scoreGraphics('pbr', true, byId.get('constant-pixels'))).score < 100);
  for (const run of measured) {
    assert.deepEqual(summarize(scoreGraphics(run.taskId, true, byId.get(run.runId), getCase(run).graphics)).checks,
      run.checks, run.runId);
  }
}

console.log('Suíte prática: critérios, controles negativos, custos e integridade das rodadas OK.');
