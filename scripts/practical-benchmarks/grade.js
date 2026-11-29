'use strict';

const fs = require('node:fs');
const { createHash } = require('node:crypto');
const { version: pilotVersion, tasks, shaderText, scoreSpecs, scoreGuardrails, scoreGraphics, summarize } = require('./tasks.js');
const { casesForVersion, repetitions, budgetUsd, jobsForVersion, runKey, getCase } = require('./campaign.js');
const decisions = require('./decision-tasks.js');
const { renderGraphics } = require('./webgl.js');

const rates = {
  'gpt-6.2-sol': { modelId: 'gpt-6-2-sol', input: 2, cached: 0.10, output: 10,
    url: 'https://developers.openai.com/api/docs/models/gpt-6.2-sol' },
  'gpt-6.1-terra': { modelId: 'gpt-6-1-terra', input: 1, cached: 0.05, output: 5,
    url: 'https://developers.openai.com/api/docs/models/gpt-6.1-terra' }
};

function estimateUsd(usage, rate) {
  if (!usage || !rate) return null;
  const { input_tokens: input, cached_input_tokens: cached, output_tokens: output, cache_write_input_tokens: written = 0 } = usage;
  if (![input, cached, output, written].every(value => Number.isInteger(value) && value >= 0) ||
    cached > input || written > 0 || input > 272000) return null;
  return Number((((input - cached) * rate.input + cached * rate.cached + output * rate.output) / 1e6).toFixed(8));
}

function grade(collection) {
  const { version } = collection;
  const campaign = version !== pilotVersion;
  const planned = new Set(jobsForVersion(version).map(runKey));
  const seen = new Set();
  for (const run of collection.runs) {
    const id = runKey(run);
    if (!planned.has(id) || seen.has(id) || !['completed', 'invalid_output', 'protocol_failure', 'unavailable'].includes(run.status)) {
      throw new Error('Rodada desconhecida, duplicada ou com estado inválido: ' + id);
    }
    if (campaign ? !run.caseId || !Number.isInteger(run.attempt) : run.caseId != null || run.attempt != null) {
      throw new Error('Identificador incompatível com a versão: ' + id);
    }
    seen.add(id);
  }
  const jobs = collection.runs.filter(run => getCase(run).graphics && run.status === 'completed' && shaderText(run.output))
    .map(run => ({ id: runKey(run), taskId: run.taskId, shader: run.output.shader,
      cases: getCase(run).graphics.map(test => ({ uniforms: test.uniforms })) }));
  const { rendered, ...environment } = jobs.length ? renderGraphics(jobs) : { rendered: [] };
  const renders = new Map(rendered.map(item => [item.id, item]));
  const graded = collection.runs.map(run => {
    const rate = rates[run.apiModel];
    const test = getCase(run);
    let criteria = null;
    if (campaign && run.status === 'protocol_failure') {
      criteria = summarize([{ label: 'Executou apenas a tarefa, sem usar ferramentas', passed: false }], true);
    } else if (['completed', 'invalid_output'].includes(run.status)) {
      if (version === decisions.version) criteria = summarize(decisions.score(run.taskId,run.output));
      else if (run.taskId === 'specs') criteria = summarize(scoreSpecs(run.output, test.expected));
      else if (run.taskId === 'guardrails') {
        const result = scoreGuardrails(run.output, test.expected, run.caseId === 'challenge');
        criteria = summarize(result.checks, result.critical);
      } else {
        const valid = shaderText(run.output);
        criteria = summarize(scoreGraphics(run.taskId, valid, renders.get(runKey(run)), test.graphics));
      }
    }
    return {
      taskId: run.taskId, apiModel: run.apiModel, effort: run.effort, status: run.status,
      startedAt: run.startedAt, durationMs: run.durationMs, usage: run.usage,
      output: run.output, reason: run.reason,
      modelId: rate.modelId,
      runId: runKey(run),
      ...(campaign ? { caseId: run.caseId, attempt: run.attempt } : {}),
      costUsd: estimateUsd(run.usage, rate),
      costWithoutCacheUsd: campaign || run.usage?.cached_input_tokens > 0 ?
        estimateUsd({ ...run.usage, cached_input_tokens: 0 }, rate) : null,
      ...criteria
    };
  });
  return {
    version,
    transport: 'Codex CLI autenticado via ChatGPT',
    costMethod: 'Estimativa pela tarifa API Standard a partir dos tokens do CLI, incluindo seu contexto.',
    rates,
    environment,
    ...(campaign ? {
      repetitions, budgetUsd, scheduled: planned.size,
      cases: Object.fromEntries(Object.entries(casesForVersion(version)).map(([id, variants]) => [id,
        Object.fromEntries(Object.entries(variants).map(([caseId, test]) => [caseId, {
          label: test.label, sha256: createHash('sha256').update(test.prompt).digest('hex')
        }]))]))
    } : {}),
    prompts: Object.fromEntries(Object.entries(version === decisions.version ? decisions.tasks : tasks).map(([id, task]) => [id, {
      label: task.label, sha256: createHash('sha256').update(task.prompt).digest('hex')
    }])),
    runs: graded
  };
}

if (require.main === module) {
  if (process.argv.length !== 4) throw new Error('Uso: node scripts/practical-benchmarks/grade.js <coleta.json> <resultado.js>');
  const collection = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const result = grade(collection);
  const globalName = result.version === decisions.version ? 'PRACTICAL_DECISION_BENCHMARKS_2026' :
    result.version === pilotVersion ? 'PRACTICAL_BENCHMARK_RESULTS_2026' : 'PRACTICAL_BENCHMARK_CAMPAIGN_2026';
  const output = '/* Gerado por scripts/practical-benchmarks/grade.js. Resultados da suíte prática. */\n' +
    '(function (root) {\n  \'use strict\';\n  const result = ' + JSON.stringify(result, null, 2) + ';\n' +
    '  if (typeof module !== \'undefined\' && module.exports) module.exports = result;\n' +
    '  else root.' + globalName + ' = result;\n' +
    '})(typeof window !== \'undefined\' ? window : globalThis);\n';
  const destination = process.argv[3];
  fs.writeFileSync(destination + '.tmp', output);
  fs.renameSync(destination + '.tmp', destination);
  for (const run of result.runs) console.log(run.runId + ' · ' + run.status + ' · ' + (run.score ?? 'N/D'));
}

module.exports = { estimateUsd, grade, rates };
