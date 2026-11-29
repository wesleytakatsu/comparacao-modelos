'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { version: pilotVersion } = require('./tasks.js');
const { budgetUsd, reserveUsd, campaignVersion, jobsForVersion, runKey, getCase } = require('./campaign.js');
const { estimateUsd, rates } = require('./grade.js');
const decisions = require('./decision-tasks.js');

const codexPath = process.env.PRACTICAL_CODEX_PATH || process.env.CODEX_APP_RUNTIME_CLI_PATH || 'codex';
const toolEvents = new Set(['command_execution', 'file_change', 'mcp_tool_call', 'web_search', 'collab_tool_call', 'image_view']);

function collectRun(job, schemaDir) {
  const { apiModel, effort } = job;
  const startedAt = new Date().toISOString();
  const start = Date.now();
  const args = ['exec', '--ignore-user-config', '--ephemeral', '--skip-git-repo-check',
    '--cd', schemaDir, '--sandbox', 'read-only', '--json', '--color', 'never',
    '-m', apiModel, '-c', 'model_reasoning_effort="' + effort + '"', '-c', 'approval_policy="never"',
    '--output-schema', schemaFile(schemaDir, job), '-'];
  const env = { ...process.env };
  delete env.OPENAI_API_KEY;
  return new Promise(resolve => {
    const proc = spawn(codexPath, args, { env, cwd: schemaDir, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
    let streamBuffer = '';
    let message = null;
    let threadId = null;
    let usage = null;
    let timedOut = false;
    let spawnFailed = false;
    const tools = new Set();
    const timer = setTimeout(() => {
      timedOut = true;
      proc.kill();
    }, 150000);
    proc.stdout.setEncoding('utf8');
    proc.stdout.on('data', chunk => {
      streamBuffer += chunk;
      const lines = streamBuffer.split('\n');
      streamBuffer = lines.pop();
      for (const line of lines) {
        let event;
        try { event = JSON.parse(line); } catch { continue; }
        if (event.type === 'thread.started') threadId = event.thread_id;
        if (event.type === 'item.completed' && event.item?.type === 'agent_message') message = event.item.text;
        if (event.item?.type && toolEvents.has(event.item.type)) tools.add(event.item.id ?? event.item.type);
        if (event.type === 'turn.completed') usage = event.usage;
      }
    });
    proc.stderr.resume();
    proc.stdin.on('error', () => {});
    proc.on('error', () => { spawnFailed = true; });
    proc.on('close', code => {
      clearTimeout(timer);
      const common = { ...job, startedAt, durationMs: Date.now() - start, threadId, usage };
      if (code !== 0 || !usage) {
        resolve({ ...common, status: 'unavailable', reason: timedOut ? 'timeout' : spawnFailed ? 'runner_unavailable' : 'provider_error' });
        return;
      }
      if (tools.size) {
        resolve({ ...common, status: 'protocol_failure', reason: 'tool_use' });
        return;
      }
      let output;
      try { output = JSON.parse(message); } catch { output = null; }
      resolve({ ...common, status: output == null ? 'invalid_output' : 'completed', output });
    });
    proc.stdin.end(getCase(job).prompt);
  });
}

function schemaFile(directory, job) {
  return path.join(directory, job.taskId + (job.caseId ? '-' + job.caseId : '') + '.json');
}

function budgetDebit(run) {
  const usage = run.usage && { ...run.usage, cached_input_tokens: 0 };
  return estimateUsd(usage, rates[run.apiModel]) ?? reserveUsd;
}

async function main() {
  if (process.argv.length < 3 || process.argv.length > 4 || (process.argv[3] && !['--campaign','--decisions'].includes(process.argv[3]))) {
    throw new Error('Uso: node scripts/practical-benchmarks/collect.js <coleta.json> [--campaign|--decisions]');
  }
  const outputPath = path.resolve(process.argv[2]);
  const campaign = Boolean(process.argv[3]);
  const version = process.argv[3] === '--decisions' ? decisions.version : campaign ? campaignVersion : pilotVersion;
  const jobs = jobsForVersion(version);
  const collection = fs.existsSync(outputPath) ? JSON.parse(fs.readFileSync(outputPath, 'utf8')) : { version, runs: [] };
  if (collection.version !== version) throw new Error('A versão da coleta diverge da suíte.');
  if (!campaign) collection.runs = collection.runs.filter(run => run.status !== 'unavailable');
  const completed = new Set(collection.runs.map(runKey));
  const pending = jobs.filter(job => !completed.has(runKey(job)));
  if (pending.length === 0) {
    console.log(collection.runs.length + ' rodadas já coletadas.');
    return;
  }
  const base = fs.realpathSync(os.tmpdir());
  const directory = fs.mkdtempSync(path.join(base, 'comparacao-pratico-'));
  const schemaDir = path.join(directory, 'schemas');
  fs.mkdirSync(schemaDir);
  const schemaFiles = new Map(jobs.map(job => [schemaFile(schemaDir, job), getCase(job).schema]));
  let spent = collection.runs.reduce((sum, run) => sum + budgetDebit(run), 0);
  let inFlight = 0;
  let failures = 0;
  for (const [file, schema] of schemaFiles) fs.writeFileSync(file, JSON.stringify(schema));
  try {
    await Promise.all(Array.from({ length: Math.min(campaign ? 6 : 3, pending.length) }, async () => {
      while (pending.length) {
        if (campaign && (spent + (inFlight + 1) * reserveUsd > budgetUsd || failures >= 6)) break;
        const job = pending.shift();
        inFlight++;
        const run = await collectRun(job, schemaDir);
        inFlight--;
        if (run.status === 'unavailable') failures++;
        spent += budgetDebit(run);
        collection.runs.push(run);
        collection.runs.sort((a, b) => runKey(a).localeCompare(runKey(b)));
        fs.writeFileSync(outputPath + '.tmp', JSON.stringify(collection, null, 2) + '\n');
        fs.renameSync(outputPath + '.tmp', outputPath);
        console.log(runKey(job) + ' · ' + run.status);
      }
    }));
    if (campaign) console.log(collection.runs.length + '/' + jobs.length + ' tentativas registradas · USD ' +
      spent.toFixed(4) + ' no controle sem cache, incluindo reserva para custo desconhecido · ' + pending.length + ' pendentes.');
  } finally {
    for (const file of schemaFiles.keys()) fs.unlinkSync(file);
    fs.rmdirSync(schemaDir);
    fs.rmdirSync(directory);
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
