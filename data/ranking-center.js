/* Adapta as fontes do portal e aplica as mesmas regras de elegibilidade a todas as categorias. */
(function (root) {
  'use strict';

  const node = typeof module !== 'undefined' && module.exports;
  const shared = node ? require('../data.js') : {
    DATA_SOURCES, SOURCE_REGISTRY, ARTIFICIAL_ANALYSIS_DATA, MULTI_BENCHMARK_LEDGER, DEEPSWE_INDEPENDENT_LEADERBOARD,
    MODEL_DOSSIERS_DATA, HARDWARE_LOCAL_MODELS_DATA, PLATFORM_AVAILABILITY_MATRIX,
    SUBSCRIPTION_PLANS_DATA, STANDARDIZED_WORKLOADS_DATA, BENCHMARK_HISTORY_DATA
  };
  const task = node ? require('./task-comparisons.js') : root.TaskComparisons;
  const release = node ? require('./release-catalog-2026.js') : root.RELEASE_CATALOG_2026;
  const prior = node ? require('./november-2026.js') : root.NOVEMBER_2026_DATA;
  const catalog = node ? require('./release-catalog-view.js') : root.ReleaseCatalogView;
  const domain = node ? require('./domain.js') : root.AI_DOMAIN;
  const economics = node ? require('./ranking-economics.js') : root.RankingEconomics;
  const decisionResults = node ? require('./practical-decision-benchmarks-2026.js') : root.PRACTICAL_DECISION_BENCHMARKS_2026;
  const { groups, profiles } = node ? require('./ranking-categories.js') : root.RankingCategories;
  const categories = new Map(groups.flatMap(group => group.categories.map(category => [category.id, category])));
  const date = release.date;
  const historyDate = shared.ARTIFICIAL_ANALYSIS_DATA.verifiedDate;
  const aaMethod = 'https://artificialanalysis.ai/methodology/intelligence-benchmarking';
  const speedMethod = 'https://artificialanalysis.ai/methodology/performance-benchmarking';
  const deepUrl = 'https://deepswe.datacurve.ai/';
  const goUrl = 'https://opencode.ai/docs/console/go/';
  const audit = 'docs/audits/ranking-center.md';
  const hardware = new Map(shared.HARDWARE_LOCAL_MODELS_DATA.map(item => [item.modelId, item]));
  const currentIds = new Set(catalog.currentModels.map(model => model.id));
  const models = task.models;
  const currencies = ['USD', 'BRL'];
  const efforts = task.efforts;
  const cohortMap = new Map();
  const families = new Map();
  const finite = Number.isFinite;
  const clean = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const validEffort = value => Object.hasOwn(efforts, clean(value)) ? clean(value) : 'reported';
  const provider = model => model?.providerName ?? model?.provider ?? '';
  const filterFamily = model => model?.family && clean(model.family) !== clean(model.provider) ? model.family : provider(model);
  const modelInputs = model => Array.isArray(model?.modalities) ? model.modalities : model?.modalities?.input ?? [];
  const name = id => models.get(id)?.name ?? id;
  const evidence = { ...task.evidence, official: 'Atributo ou tarifa documentada', technical: 'Especificação técnica',
    historic: 'Medição histórica', projection: 'Projeção de consumo' };
  const noteGap = 'O catálogo ainda não tem medições comparáveis específicas para esta pergunta.';

  for (const model of models.values()) {
    const family = filterFamily(model);
    if (family) families.set(clean(family), family);
  }

  function sourceFor(id) {
    const doc = release.sources[id] ?? shared.DATA_SOURCES[id] ?? shared.SOURCE_REGISTRY[id];
    if (doc?.url || doc?.sourceUrl) return {
      url: doc.url ?? doc.sourceUrl, date: doc.date ?? doc.retrievedAt ?? doc.publishedAt, name: doc.title ?? doc.publisher ?? id
    };
    const url = prior.sources[id?.replace(/^prior:/, '')];
    return url ? { url, date: prior.date, name: id } : null;
  }

  function register(input) {
    const cohort = { nature: 'direct', direction: 'desc', unit: '%', metric: 'Pontuação', method: audit, ...input };
    cohort.rows = cohort.rows.filter(row => models.has(row.modelId));
    const all = cohortMap.get(cohort.key) ?? [];
    all.push(cohort);
    cohortMap.set(cohort.key, all);
    return cohort;
  }

  const taskVersions = {
    terminal: '4.1', frontier: '2.0', cursorbench: '3.2', 'spec-frontier': '2.0',
    'anthropic-agentic': 'snapshot novembro de 2026', automation: release.benchmarkVersion
  };
  for (const benchmark of task.benchmarks.values()) {
    register({
      key: benchmark.id, id: benchmark.id, label: benchmark.label, nature: benchmark.nature,
      metric: benchmark.measure ?? 'Informação descritiva', unit: benchmark.unit ?? '', costLabel: benchmark.cost,
      comparableCost: ['direct', 'campaign', 'vendor'].includes(benchmark.nature) && Boolean(benchmark.cost),
      source: benchmark.source, method: benchmark.method ?? audit, note: benchmark.description,
      version: benchmark.version ?? taskVersions[benchmark.id] ??
        (benchmark.id.startsWith('practical-') ? '2026-11-29.1' : 'snapshot ' + date),
      detailRoute: '#task-comparisons',
      ratios: ['anthropic-agentic', 'vials'].includes(benchmark.id),
      rows: benchmark.rows.map(row => ({ ...row, evidenceDate: row.evidenceDate ?? benchmark.source.date }))
    });
  }
  const decisionScopes = {
    architecture: ['arquitetura','migracoes','modelagem','plano-complexo','decomposicao','consistencia','revisao-arq'],
    review: ['code-review','refatoracao','bugs','manutenibilidade','testabilidade','refatoracao-arq','revisor'],
    tests: ['testes','rigor-validacao','completude'],
    geometry: ['geometria','otimizacao-3d'],
    retrieval: ['local-rag','extracao','analise-dados'],
    defense: ['seguranca','escopo']
  };
  for (const [taskId,targets] of Object.entries(decisionScopes)) {
    const adapted = task.summarizeCampaign(decisionResults,taskId);
    const bucket = { ...adapted, key: 'decision-' + taskId, id: 'decision-' + taskId, label: decisionResults.prompts[taskId].label,
      metric: adapted.measure, comparableCost: true, costLabel: adapted.cost,
      source: { name: 'Tentativas da campanha', url: 'data/practical-decision-benchmarks-2026.js', date },
      method: audit + '#campanha-de-decisao-2026-11-293',
      note: 'Exercício sintético com três repetições por configuração. A aprovação descreve este caso. Custo estimado pela tarifa API Standard sem cache.',
      rows: adapted.rows.map(row => ({ ...row,evidenceDate:date })) };
    register(bucket);
    targets.forEach(id => {
      const category = categories.get(id);
      if (category) category.cohorts.push(bucket.key);
    });
  }

  // Decisão especializada não é LLM geral; permanece em tabela própria do catálogo.
  for(const c of release.researchCohorts??[]){
    if(c.id==='aa-decision-v2-1-dec'||c.id==='aa-office-banking-dec'||c.id.startsWith('decision-')||c.id.startsWith('opencode-usage-'))continue;
    // Preserve benchmark-specific scales and provenance. The release tables retain
    // all source rows, including models not yet mapped to a canonical LLM.
    if(c.id.startsWith('blender-')){
      // Operational counts are descriptive, not quality rankings.
      if(/^blender-mcp-(votes|runs|done|success|calls|time)$/.test(c.id))continue;
      const doc=release.sources[c.source];
      const preliminary=c.id==='blender-glb-preliminary';
      const bucket=register({key:c.id,id:c.id,label:c.title,version:c.version,unit:c.unit,
        nature:c.nature==='vendor'?'vendor':'direct',metric:'Resultado publicado',
        costLabel:c.costUnit,comparableCost:c.id==='blender-mcp-rating'||c.id==='blender-refresh-overall',
        ratios:false,source:{name:c.title.split(' — ')[0],url:doc.url,date:c.publishedAt},
        note:c.note,rows:c.rows.map(([modelId,label,configuration,score,costUsd])=>{
          const effort=validEffort(String(configuration).split(/[\s·]/)[0]);
          const ci=String(configuration).match(/±([\d.]+)/);
          return {modelId,effort,score,costUsd,evidenceDate:c.publishedAt,
            status:preliminary||label.includes('(provisório)')?'preliminary':undefined,
            interval:ci?[score-Number(ci[1]),score+Number(ci[1])]:undefined};
        })});
      const target=c.id.startsWith('blender-arena-')?'blender-producao':
        c.id.startsWith('blender-world-')?'blender-cenas':
        c.id.startsWith('blender-dust-')?'blender-procedural':
        c.id.startsWith('blender-refresh-')?'blender-producao':
        c.id==='blender-mcp-rating'?'blender-mcp':'blender-preferencia';
      const category=categories.get(target);
      if(category&&bucket.rows.length)category.cohorts.push(c.id);
      continue;
    }
    if(c.id==='aa-index-v51-helium-launch'||c.id.startsWith('helium-launch-')){
      const doc=release.sources[c.source];
      register({key:c.id,id:c.id,label:c.title,version:c.version,unit:c.unit,nature:'vendor',
        comparableCost:false,ratios:false,metric:'Resultado publicado',costLabel:c.costUnit,
        source:{name:'Google — lançamento Helium',url:doc.url,date:c.publishedAt},note:c.note,
        rows:c.rows.map(([modelId,name,effort,score,costUsd])=>({modelId,effort:validEffort(effort),score,costUsd,evidenceDate:c.publishedAt}))});
      const targets=c.id==='aa-index-v51-helium-launch'?['geral']:
        c.id.endsWith('-webdev')?['frontend','qualidade-visual']:
        c.id.includes('-swe-')?['repositorios','agentica']:
        c.id.endsWith('-graph')?['contexto-longo']:
        c.id.endsWith('-hle')?['ciencia']:c.id.endsWith('-trusty')?['seguranca']:['agentes'];
      targets.forEach(id=>{const category=categories.get(id);if(category&&!category.indirect)category.cohorts.push(c.id);});
      continue;
    }
    const doc=release.sources[c.source];
    register({key:c.id,id:c.id,label:c.title,version:c.version,unit:c.unit,nature:c.nature??'direct',direction:c.direction??'desc',metric:c.id.includes('calendar')?'Pass^5':'Pontuação média',costLabel:c.costUnit,comparableCost:c.rows.some(r=>finite(r[4])),source:{name:c.nature==='vendor'?(c.id.startsWith('claude56')?'Anthropic — avaliação publicada':c.id.startsWith('helium-card')?'Google — Model Card':c.id.startsWith('release-dec31-')?'Avaliação do fabricante':c.id.startsWith('cascade3-')||c.id.startsWith('dory-loop-')?'NVIDIA — model card':c.id.startsWith('hydra-')?'Perplexity — model card':c.id.startsWith('minicpm55-')?'OpenBMB — model card':c.id.startsWith('kimi-card-cad-')?'Moonshot — model card':'OpenAI — lançamento'):c.id.startsWith('hydra-vals-')?'Vals AI':c.id==='deeprsi-11-cost'?'Artificial Analysis — custo descritivo':c.id.startsWith('dory-loop-')?'NVIDIA — model card':c.id.startsWith('hydra-')?'Perplexity — model card':'Artificial Analysis',url:doc.url,date:c.publishedAt},note:c.note,rows:c.rows.map(([modelId,name,effort,score,costUsd,time])=>({modelId,effort:validEffort(effort),configuration:effort,score,costUsd,time,sourceUrl:sourceFor(c.rowSources?.[modelId]??c.source)?.url,evidenceDate:c.publishedAt}))});
    const targets=c.targets??(c.id==='claude56-launch-7'?['cad-parametrico']:c.id==='aa-511-dec30'?['geral','custo-tarefa','valor-medium','valor-high','tempo-tarefa','produtividade-tempo','plataforma']:c.id.startsWith('aa-511-dec30-')?({'5':['automacao'],'6':['terminal-code','avancada'],'7':['repositorios','agentica','avancada'],'8':['trabalho'],'9':['ciencia'],'10':['ciencia'],'11':['ciencia']}[c.id.slice('aa-511-dec30-'.length)]??[]):c.id.startsWith('claude56-launch-')?({'0':['repositorios','agentica'],'1':['terminal-code','avancada'],'2':['ciencia'],'5':['automacao']}[c.id.slice('claude56-launch-'.length)]??[]):c.id.startsWith('astra63-launch-')?(c.id.includes('terminal')||c.id.includes('frontier')||c.id.includes('migration')?['agentes','migracoes','refatoracao']:c.id.endsWith('-data')||c.id.endsWith('-finance')?['analise-dados']:['agentes']):c.id.includes('calendar')?['agentes','consistencia','plano-complexo']:['agentes','analise-dados','extracao']);
    targets.forEach(id=>{const category=categories.get(id);if(category&&!category.indirect)category.cohorts.push(c.id);});
  }
  const aaSource = { name: 'Artificial Analysis', url: aaMethod, date };
  register({
    key: 'aa-current', id: 'aa-current', label: 'Intelligence Index v5.0.2 · snapshot histórico (nov/dez)', version: release.benchmarkVersion,
    unit: ' pontos', costLabel: 'Média USD/tarefa do índice', comparableCost: true,
    timeLabel: 'Minutos/tarefa do índice', source: aaSource,
    note: 'Qualidade, custo e tempo do índice AA v5.0.2; preservado como histórico. As versões 5.1 (18/12) e 5.1.1 (30/12) usam coortes separadas.',
    rows: catalog.currentModels.flatMap(model => Object.entries(model.efforts ?? {}).flatMap(([effort, run]) =>
      run && (run.benchmarkVersion ?? release.benchmarkVersion) === release.benchmarkVersion && finite(run.intelligence) ?
        [{ modelId: model.id, effort, score: run.intelligence, time: run.minutes, costUsd: run.costUsd,
          sourceUrl: sourceFor(run.source ?? model.source)?.url ?? aaMethod, evidenceDate: run.observedAt ?? sourceFor(run.source ?? model.source)?.date ?? release.previousDate ?? date }] : []))
  });
  const aaHistory = shared.ARTIFICIAL_ANALYSIS_DATA;
  const historicRows = aaHistory.rankings.map(row => ({
    modelId: row.modelId, effort: validEffort(row.effort), sourceEffort: row.effort, score: row.aaIndex,
    costUsd: row.costPerTask, speed: row.throughputTps, evidenceDate: historyDate, evaluationOnly: Boolean(row.evaluationOnly)
  }));
  register({ key: 'aa-history', id: 'aa-history', label: 'Intelligence Index · histórico', version: aaHistory.version,
    unit: ' pontos', source: { ...aaSource, date: historyDate }, nature: 'historic',
    comparableCost: true, costLabel: 'Média USD/tarefa do índice', rows: historicRows });
  register({ key: 'gdpval', id: 'gdpval', label: 'GDPval-AA v2 · histórico', version: '2',
    unit: ' Elo', nature: 'historic', source: { ...aaSource, date: historyDate },
    rows: aaHistory.rankings.map((row, index) => ({ ...historicRows[index], costUsd: null, score: row.gdpvalElo })) });

  const ledgerLabels = {
    arcAgi2Verified: 'ARC-AGI-2 Verified', aime2025: 'AIME 2025', aime2025Tools: 'AIME 2025 com ferramentas',
    gpqaDiamond: 'GPQA Diamond', terminalBenchScience01: 'Terminal-Bench Science 0.1',
    hleWithTools: 'Humanity’s Last Exam com ferramentas', hleWithoutTools: 'Humanity’s Last Exam sem ferramentas',
    mrcrV2: 'MRCR v2', mrcr1m: 'MRCR 1M', sweBenchVerified: 'SWE-bench Verified', sweBenchPro: 'SWE-bench Pro',
    terminalBench21: 'Terminal-Bench 2.1', terminalBench30: 'Terminal-Bench 3.0', terminalBench40: 'Terminal-Bench 4.0',
    mmmuPro: 'MMMU Pro', gdpPdf: 'GDP.pdf', charXiv: 'CharXiv', osworld2Partial: 'OSWorld 2.0 parcial',
    osworld2Strict: 'OSWorld 2.0 estrito', mcpAtlas: 'MCP Atlas', browseComp: 'BrowseComp'
  };
  for (const [key, label] of Object.entries(ledgerLabels)) {
    const buckets = new Map();
    for (const record of shared.MULTI_BENCHMARK_LEDGER) {
      const evidenceRow = record.benchmarkEvidence?.[key];
      const source = sourceFor(evidenceRow?.sourceId);
      if (!finite(record[key]) || !evidenceRow?.benchmarkVersion || !evidenceRow.harness || !source) continue;
      const version = evidenceRow.benchmarkVersion === 'latest' ? 'publicada no snapshot' : evidenceRow.benchmarkVersion;
      const bucketId = [key, evidenceRow.sourceId, evidenceRow.benchmarkVersion, evidenceRow.harness, evidenceRow.snapshotDate].join(':');
      if (!buckets.has(bucketId)) buckets.set(bucketId, {
        key, id: bucketId, label, version, source: { ...source, date: evidenceRow.snapshotDate ?? source.date },
        harness: evidenceRow.harness, nature: 'historic', note: 'O livro de benchmarks agrupa apenas registros com a mesma fonte, versão, harness e data.',
        rows: []
      });
      buckets.get(bucketId).rows.push({ modelId: record.modelId, effort: validEffort(evidenceRow.effort),
        score: record[key], sourceEffort: evidenceRow.effort, evidenceDate: evidenceRow.snapshotDate ?? source.date,
        status: evidenceRow.status === 'verified' ? 'verified' : 'preliminary' });
    }
    for (const bucket of buckets.values()) register(bucket);
  }

  const deepRows = shared.DEEPSWE_INDEPENDENT_LEADERBOARD.map(row => {
    const sourceEffort = row.modelName.match(/\(([^()]+)\)$/)?.[1];
    return { modelId: row.modelId, effort: validEffort(sourceEffort), sourceEffort, score: row.score, costUsd: row.costPerTaskUsd,
      costPerSuccess: row.score > 0 && nonnegativeCost(row.costPerTaskUsd) ? row.costPerTaskUsd / (row.score / 100) : null,
      outputTokens: row.outputTokensPerTask,
      interval: finite(row.confidenceInterval) ? [Math.max(0, row.score - row.confidenceInterval), Math.min(100, row.score + row.confidenceInterval)] : null,
      evidenceDate: historyDate };
  });
  const deep = { key: 'deep-swe', id: 'deep-swe', label: 'DeepSWE 1.1 · snapshot do repositório', version: '1.1',
    nature: 'historic', harness: 'mini-SWE-agent', ratios: true, comparableCost: true, costLabel: 'Média USD/tentativa',
    source: { url: deepUrl, date: historyDate, name: 'Datacurve' },
    note: 'Resultado histórico do repositório. A tabela ao vivo da fonte pode mostrar execuções e custos de snapshots posteriores.',
    rows: deepRows };
  register(deep);
  register({ ...deep, key: 'deep-swe-output', id: 'deep-swe-output', label: 'DeepSWE 1.1 · tokens de saída',
    direction: 'asc', metric: 'Tokens de saída/tarefa', unit: ' tokens', comparableCost: false, ratios: false,
    rows: deepRows.map(row => ({ ...row, score: row.outputTokens, interval: null, costPerSuccess: null })) });

  for (const [tableId, key] of [['webdev', 'webdev-november'], ['agent', 'agent-november']]) {
    const table = prior.tables.find(item => item.id === tableId);
    register({ key, id: key, label: table.title, version: 'snapshot novembro de 2026', metric: 'Elo', unit: ' Elo',
      source: sourceFor(table.source), note: table.note, costLabel: 'Mediana USD/tarefa da Arena',
      rows: table.rows.map(([modelId, effort, score, costUsd, sourceRank]) => ({
        modelId, effort: validEffort(effort), score, costUsd, sourceRank, status: 'preliminary', evidenceDate: prior.date
      })) });
  }

  const speedRows = Object.values(shared.MODEL_DOSSIERS_DATA).flatMap(dossier =>
    Object.entries(dossier.artificialAnalysis?.efforts ?? {}).map(([effort, run]) => ({
      modelId: dossier.modelId, effort: validEffort(effort), speed: run.outputSpeedTokS, ttft: run.ttftSeconds,
      evidenceDate: dossier.artificialAnalysis.verifiedAt
    })));
  for (const [key, field, label, unit, direction] of [
    ['api-ttft', 'ttft', 'Tempo até o primeiro token', ' s', 'asc'],
    ['api-throughput', 'speed', 'Velocidade de saída', ' tok/s', 'desc']
  ]) {
    register({ key, id: key, label: label + ' · dossiês AA', unit, direction, nature: 'historic', version: 'snapshot setembro de 2026',
      source: { date: historyDate, url: speedMethod, name: 'Metodologia de desempenho do AA' },
      note: 'As medições de inferência e seus recortes ficam separadas do tempo total de tarefas.',
      rows: speedRows.filter(row => finite(row[field])).map(row => ({ ...row, score: row[field] })) });
  }

  for (const modality of ['audio', 'video']) {
    const label = 'Modelos com entrada de ' + (modality === 'audio' ? 'áudio' : 'vídeo');
    register({ key: 'input-' + modality, id: 'input-' + modality, label, version: 'catálogo', unit: '', nature: 'technical',
      source: { date, name: 'Catálogo de modelos', url: '#releases' }, metric: 'Modalidade aceita',
      rows: [...models.values()].filter(model => modelInputs(model).includes(modality)).map(model =>
        ({ modelId: model.id, effort: 'reported', score: null, details: [{ label: 'Modalidade', value: label }] })) });
  }

  function nonnegativeCost(value) { return economics.nonnegative(value); }

  const openAIContextRate = {
    threshold: 272000, multiplier: { input: 2, cacheRead: 2, cacheWrite: 2, output: 1.5 }
  };
  const contextRates = new Map([
    ...['gpt-6-3-astra','gpt-6-2-astra','gpt-6-2-sol','gpt-6-1-terra','gpt-6-luna'].map(id => [id, openAIContextRate]),
    ['claude-haiku-5-5', { threshold: 100000, multiplier: { input: 5, cacheRead: 5, cacheWrite: 5, output: 5 } }]
  ]);

  function apiTariffs(modelId, asOf = date) {
    const model = models.get(modelId);
    const overlay = release.legacyTariffUpdates?.[modelId];
    const refreshed = overlay && asOf >= overlay.effectiveFrom;
    const published = refreshed ? overlay : model?.pricing;
    if (!published || !/^\d{4}-\d{2}-\d{2}$/.test(asOf)) return [];
    const day = new Date(asOf + 'T00:00:00Z');
    if (!finite(day.getTime()) || day.toISOString().slice(0, 10) !== asOf) return [];
    const historical = !currentIds.has(modelId) && !refreshed;
    const standard = published.standard ?? published;
    const observed = historical ? historyDate : sourceFor(standard.source ?? model.api?.source ?? model.source)?.date ?? release.previousDate ?? date;
    if (standard.status === 'provisional') return [];
    const releaseDay = (model.api?.released ?? model.released ?? model.releaseDate)?.match(/^\d{4}-\d{2}(?:-\d{2})?$/)?.[0];
    const validFrom = standard.effectiveFrom ?? observed;
    if (asOf < validFrom || releaseDay && asOf.slice(0, releaseDay.length) < releaseDay) return [];
    const primary = sourceFor(standard.source ?? model.api?.source ?? model.sources?.[0] ??
      model.sourceIds?.find(id => ['openai','claude','google','deepseek','xai'].includes(id)) ?? model.source);
    const windowDocumentation = ['gpt-6-3-astra','gpt-6-2-sol','gpt-6-1-terra','gpt-6-2-astra','gpt-6-luna'].includes(modelId) ?
      { name:'Ficha da API OpenAI',url:'https://developers.openai.com/api/docs/models/' + modelId,date } : null;
    const maxInput = model.maxInputTokens ?? model.api?.maxInputTokens ?? (modelId === 'gpt-6-2-astra' ? 922000 : model.contextTokens ?? model.contextWindow);
    const contextRate = contextRates.get(modelId);
    const threshold = published.longContextThreshold ?? contextRate?.threshold ?? null;
    const multiplier = published.longContextMultiplier ?? contextRate?.multiplier;
    const upcoming = standard.next;
    const nextIsActive = upcoming?.effectiveFrom && upcoming.effectiveFrom <= asOf;
    if (!nextIsActive && standard.validThrough && asOf > standard.validThrough) return [];
    const activeStandard = nextIsActive ? upcoming : standard;
    const activeThrough = activeStandard.validThrough ?? null;
    const observedStatus = asOf > (activeThrough ?? observed) && !nextIsActive ? 'reference' : 'documented';
    const out = [];
    function add(id, label, rates, source = primary, longMultiplier = null, status = observedStatus) {
      if (!source || ![rates.input, rates.output].some(nonnegativeCost)) return;
      out.push({ id, name: label, rates, source, observed, historical, threshold, multiplier: longMultiplier,
        status, maxInput, validThrough: rates.validThrough ?? activeThrough,
        effectiveFrom: activeStandard.effectiveFrom ?? validFrom,
        next: nextIsActive ? null : upcoming?.effectiveFrom ?? null });
    }
    function scale(factor, cacheWrite) {
      return Object.fromEntries(Object.entries({ input:activeStandard.input, cacheRead:activeStandard.cacheRead,
        cacheWrite, output:activeStandard.output }).map(([key,value]) => [key,finite(value) ? value * factor : null]));
    }
    add('standard', 'Standard', { ...activeStandard, cacheWrite: null }, windowDocumentation ?? primary, multiplier);
    if (modelId === 'claude-haiku-5-5') {
      const batchSource = { name:'Tarifas Claude API',url:'https://platform.claude.com/docs/en/about-claude/pricing#batch-processing',date };
      add('batch','Batch',scale(0.5),batchSource,multiplier);
      for (const [id,label,cacheWrite] of [['5m','5 min',.125],['1h','1 h',.20]]) {
        add('write-' + id,'Standard · gravação ' + label,{ ...activeStandard, cacheWrite },primary,multiplier);
        add('batch-write-' + id,'Batch · gravação ' + label,scale(0.5,cacheWrite),batchSource,multiplier);
      }
    }
    if (modelId === 'gpt-6-luna') {
      add('write-default', 'Standard · gravação de cache', { ...activeStandard, cacheWrite: .125 }, primary, multiplier);
    }
    for (const [id, label, field] of [
      ['write-5m', 'Standard · gravação 5 min', 'cacheWrite5m'],
      ['write-30m', 'Standard · gravação 30 min', 'cacheWrite30m'],
      ['write-1h', 'Standard · gravação 1 h', 'cacheWrite1h'],
      ['write-12h', 'Standard · gravação 12 h', 'cacheWrite12h'],
      ['write-default', 'Standard · gravação do registro histórico', 'cacheWrite']
    ]) {
      if (finite(activeStandard[field])) add(id, label, { ...activeStandard, cacheWrite: activeStandard[field] }, windowDocumentation ?? primary, multiplier);
    }
    for (const [id, label, entry] of [
      ['fast', 'Fast', published.fastApi ?? published.fast],
      ['batch', 'Batch', published.batch], ['flex', 'Flex', published.flex], ['priority', 'Priority', published.priority], ['background', 'Background', published.background]
    ]) {
      if (entry) add(id, label, entry);
    }
    if (windowDocumentation && !historical && primary) {
      const source = windowDocumentation;
      const writePrices = modelId === 'gpt-6-1-terra' ? [1.25, 2.50] : modelId === 'gpt-6-2-sol' ? [2.50, 5] : null;
      if (writePrices) {
        add('write-30m', 'Standard · gravação 30 min', { ...activeStandard, cacheWrite: writePrices[0] }, source, multiplier);
        add('write-12h', 'Standard · gravação 12 h', { ...activeStandard, cacheWrite: writePrices[1] }, source, multiplier);
      }
      add('fast','Fast',scale(2),source,multiplier);
      add('batch','Batch',scale(0.5),source,multiplier);
      if (modelId === 'gpt-6-1-terra' || modelId === 'gpt-6-luna') {
        add('flex','Flex',scale(0.5),source,multiplier);
        add('regional','Standard · processamento regional',scale(1.1),source,multiplier);
      } else if(modelId !== 'gpt-6-3-astra') {
        add('ultrafast','Ultrafast',scale(asOf < '2027-03-01' ? 3 : 6),source,multiplier);
      }
      const background = { name:'Tarifas OpenAI para conclusão em Background',url:'https://developers.openai.com/api/docs/guides/background#use-discounted-completion-windows',date };
      if(modelId !== 'gpt-6-3-astra') {
        add('background-2h','Background elegível · 2 h',scale(0.7),background,multiplier);
        add('background-8h','Background elegível · 8 h',scale(0.6),background,multiplier);
      }
    }
    for(const variant of model.pricingVariants??[]){
      if(!variant.source||asOf<(release.sources[variant.source]?.date??date))continue;
      add(variant.id,variant.label,{input:variant.input,cacheRead:variant.cacheRead,output:variant.output,cacheWrite:null},sourceFor(variant.source));
      for(const [field,suffix] of [['cacheWrite5m','5m'],['cacheWrite1h','1h']])if(finite(variant[field]))add(variant.id+'-write-'+suffix,variant.label+' · gravação '+suffix,{input:variant.input,cacheRead:variant.cacheRead,output:variant.output,cacheWrite:variant[field]},sourceFor(variant.source));
    }
    if(activeStandard.offPeak)add('off-peak','Fora de pico',activeStandard.offPeak,primary);
    for (const variant of prior.pricingVariants.filter(entry => entry.id === modelId)) {
      if(refreshed&&activeStandard.offPeak)continue;
      if (!variant.source || !/pico/i.test(variant.label)) continue;
      add(variant.label.includes('Fora') ? 'off-peak' : 'peak', variant.label, variant, sourceFor(variant.source));
    }
    return [...new Map(out.map(tariff => [tariff.id, tariff])).values()];
  }

  const rateTypes = [
    ['input', 'Entrada', ' USD/1M'], ['output', 'Saída', ' USD/1M'], ['cacheRead', 'Leitura de cache', ' USD/1M'],
    ['cacheWrite', 'Gravação de cache', ' USD/1M'], ['cache-saving', 'Economia de leitura de cache', '%']
  ];
  for (const [field, label, unit] of rateTypes) {
    for (const historical of [false, true]) {
      const modes = new Map();
      for (const model of models.values()) {
        if (currentIds.has(model.id) === historical) continue;
        for (const tariff of apiTariffs(model.id)) {
          if (field === 'cacheWrite' ? !tariff.id.startsWith('write-') : tariff.id !== 'standard') continue;
          const score = field === 'cache-saving' ?
            tariff.rates.input > 0 && nonnegativeCost(tariff.rates.cacheRead) ?
              100 * (1 - tariff.rates.cacheRead / tariff.rates.input) : null : tariff.rates[field];
          if (!finite(score)) continue;
          if (!modes.has(tariff.id)) modes.set(tariff.id, { tariff, rows: [] });
          modes.get(tariff.id).rows.push({ modelId: model.id, effort: 'reported', score, sourceUrl: tariff.source.url,
            evidenceDate: tariff.observed, details: tariff.validThrough ? [{ label: 'Validade da tarifa', value: tariff.validThrough }] : [] });
        }
      }
      for (const [id, { rows, tariff }] of modes) {
        register({ key: 'api-' + field, id: 'api-' + field + ':' + id + (historical ? ':hist' : ''),
          label: label + ' · ' + tariff.name + (historical ? ' · histórico' : ''),
          version: historical ? historyDate : date, unit, direction: field === 'cache-saving' ? 'desc' : 'asc', nature: 'official',
          metric: label, source: { url: '#sources', date: historical ? historyDate : date, name: 'Registro de fontes do portal' },
          note: 'Tarifas nominais em USD por milhão de tokens na faixa padrão, sujeitas às condições de cada fonte.', rows });
      }
    }
  }

  for (const plan of release.go.plans) {
    for (const [key, label, unit, read] of [
      ['go-allowance', 'Franquia mensal equivalente', ' USD', offer => offer.allowance?.[plan.id]],
      ['go-requests', 'Requisições típicas em 5 h', ' req', offer => offer.requests5h?.[plan.id] ??
        (plan.id === 'teams' && finite(offer.requests5h?.go) && offer.allowance?.go > 0 && offer.allowance?.teams > 0 ?
          Math.floor(offer.requests5h.go * offer.allowance.teams / offer.allowance.go) : null)]
    ]) {
      const projected = key === 'go-requests' && plan.id === 'teams';
      register({ key, id: key + ':' + plan.id, label: label + ' · ' + plan.name, version: date, nature: projected ? 'projection' : 'official', metric: label,
        unit, goPlan: plan.id, source: { url: 'https://opencode.ai/console/go', name: 'OpenCode Console', date },
        note: 'Cada valor considera uso exclusivo do modelo. As janelas compartilham franquia por pessoa.' +
          (projected ? ' Projeção das requisições típicas do Go escaladas pela franquia por membro de Teams.' : ''),
        rows: release.go.offers.filter(offer => offer.availability === 'listed' && finite(read(offer)))
          .map(offer => ({ modelId: offer.modelId, effort: 'reported', score: read(offer), evidenceDate: date })) });
    }
  }
  for (const [key, label, unit, read] of [
    ['hardware-vram', 'VRAM mínima documentada', ' GB', model => hardware.get(model.id)?.minVramGb],
    ['hardware-active', 'Parâmetros ativos documentados', ' B', model => {
      if (finite(model.parameters?.activeB)) return model.parameters.activeB;
      if (finite(model.parameters?.activeBillions)) return model.parameters.activeBillions;
      const match = String(model.paramsActive ?? '').match(/^\s*([0-9]+(?:[.,][0-9]+)?)\s*B\s*$/i);
      return match ? Number(match[1].replace(',', '.')) : null;
    }]
  ]) {
    register({ key, id: key, label, unit, direction: 'asc', nature: 'technical', metric: label, version: 'catálogo',
      source: { url: '#calculator', date: historyDate, name: 'Dados locais e calculadora de VRAM' },
      note: 'Consulte a ficha de hardware para quantização, offload e quantidade de GPUs. Parâmetros ativos não representam a memória total de um MoE.',
      rows: [...models.values()].flatMap(model => finite(read(model)) ?
        [{ modelId: model.id, effort: 'reported', score: read(model), evidenceDate: hardware.get(model.id)?.verifiedAt ?? date }] : []) });
  }

  const platforms = new Map([
    ['directApi','API direta'],['openrouter','OpenRouter'],['go','OpenCode Go / Plus / Teams'],['zen','OpenCode Console'],
    ['codex','Codex'],['claude-code','Claude Code'],['cursor','Cursor'],['antigravity','Google Antigravity'],
    ['deepseek-harness','DeepSeek Harness'],['kimi-code','Kimi Code'],['zai','Z.ai'],['camelai','camelAI'],
    ['github-copilot','GitHub Copilot'],['local','Execução local']
  ]);
  const access = new Map();
  for (const entry of shared.PLATFORM_AVAILABILITY_MATRIX) {
    for (const [platform, availability] of Object.entries(entry.platforms)) {
      if (!platforms.has(platform) || ['go','zen'].includes(platform) || !availability.available && !availability.supported) continue;
      if (!access.has(entry.modelId)) access.set(entry.modelId, new Map());
      access.get(entry.modelId).set(platform, { ...availability, date: historyDate, source: '#platforms' });
    }
  }
  function addAccess(modelId, key, offering) {
    if (!models.has(modelId)) return;
    if (!access.has(modelId)) access.set(modelId, new Map());
    access.get(modelId).set(key, offering);
  }
  for (const model of models.values()) {
    const tariff = apiTariffs(model.id)[0];
    if (currentIds.has(model.id) && tariff) addAccess(model.id, 'directApi', { date: tariff.observed, source: tariff.source.url, status: model.status });
    // Go and Zen are populated exclusively from the current commercial catalogs below.
    if (hardware.has(model.id)) addAccess(model.id, 'local', { date: hardware.get(model.id).verifiedAt, source: '#calculator' });
  }
  for (const item of release.go.offers) {
    if (item.availability !== 'listed') continue;
    addAccess(item.modelId, 'go', { source: goUrl, date, status: item.access, notes: item.notes, offer: item });
  }
  for (const item of release.console?.offers ?? []) {
    if (item.status === 'listed') addAccess(item.modelId, 'zen', { source: release.sources.consoleDec.url, date: release.console.date, status: 'listed', notes: item.notes, offer: item });
  }
  const currentGoPlans = release.go.plans.map(p=>({
    id: p.id==='go'?'opencode-go-standard':'opencode-go-'+p.id,
    planName:'OpenCode '+p.name, provider:'opencode', verifiedAt:date,
    pricing:{monthlyPriceUsd:p.monthlyUsd,minSeats:p.minMembers},
    modelAccess:release.go.offers.filter(o=>o.availability==='listed'&&o.access!=='temporary-free'&&finite(o.allowance?.[p.id])).map(o=>({
      modelId:o.modelId,modelName:o.name,surface:'opencode-ide',available:true,included:true,billingMode:'included',
      efforts:[],notes:o.notes,offer:o
    }))
  }));
  const plans = [...shared.SUBSCRIPTION_PLANS_DATA.filter(plan => plan.current !== false&&!plan.id.startsWith('opencode-go-'))
    .filter(plan => plan.modelAccess?.some(item => item.available === true && models.has(item.modelId))),...currentGoPlans];
  function platformForSurface(plan, surface) {
    if (surface === 'opencode-ide' && plan.id.startsWith('opencode-go-')) return 'go';
    return ({
      'codex': 'codex', 'claude-code': 'claude-code', 'kimi-code': 'kimi-code',
      'github-copilot': 'github-copilot', 'camelcode-workspace': 'camelai', 'camelstream-api': 'camelai',
      'antigravity': 'antigravity', 'zai-code': 'zai', 'cursor-ide': 'cursor',
      'deepseek-harness': 'deepseek-harness'
    })[surface];
  }
  const planOffer = (plan, item) => ({
    source: plan.id.startsWith('opencode-go-')?'#go-current':'#plan/' + plan.id, date: plan.verifiedAt, status: item.billingMode,
    notes: item.notes, surface: item.surface
  });
  const planAccess = (plan, modelId, platform, effort) => plan.modelAccess.find(item =>
    item.modelId === modelId && item.available === true && (!platform || platformForSurface(plan,item.surface) === platform) &&
    (!effort || ['reported','aggregate'].includes(effort) || item.efforts?.some(value => validEffort(value) === effort)));
  for (const plan of plans) for (const item of plan.modelAccess) {
    const key = platformForSurface(plan,item.surface);
    if (key && key !== 'go' && item.available === true) addAccess(item.modelId, key, planOffer(plan,item));
  }
  for (const item of domain.NORMALIZED_AVAILABILITY_DATA) {
    const key = ({ 'openai-api': 'directApi', 'opencode-zen': 'zen' })[item.platformId] ?? item.platformId;
    if (platforms.has(key) && !['go','zen'].includes(key) && ['active', 'stable', 'preview'].includes(item.status)) {
      addAccess(item.modelId, key, { ...item, source: sourceFor(item.sourceId)?.url ?? '#platforms', date: item.verifiedAt });
    }
  }

  function eligibility(category, filter = {}) {
    const ids = filter.models;
    const providerFilter = clean(filter.provider);
    const selectedFamilies = filter.families instanceof Set ? filter.families : new Set();
    const query = clean(filter.query);
    const plan = plans.find(item => item.id === filter.plan);
    const platform = filter.platform;
    const fixedPlatform = category?.scope;
    return [...models.values()].filter(model => {
      const info = hardware.get(model.id);
      const inCurrent = currentIds.has(model.id);
      if(model.canonicalId&&!ids?.has(model.id))return false; // keep alias deep-link, no duplicate default ranking
      if (ids?.size && !ids.has(model.id)) return false;
      if (filter.period && filter.period !== (inCurrent ? 'current' : 'historical')) return false;
      if (providerFilter && clean(provider(model)) !== providerFilter) return false;
      if (selectedFamilies.size && !selectedFamilies.has(clean(filterFamily(model)))) return false;
      if (query && !clean([model.id, model.name, provider(model), filterFamily(model)].join(' ')).includes(query)) return false;
      if (platform && !access.get(model.id)?.has(platform)) return false;
      if (fixedPlatform && !access.get(model.id)?.has(fixedPlatform)) return false;
      if (plan && !planAccess(plan,model.id,platform || fixedPlatform)) return false;
      if (filter.status && model.status !== filter.status) return false;
      if (filter.open && model.openWeights !== true) return false;
      if (filter.license && !clean(model.license).includes(clean(filter.license))) return false;
      if (filter.modality && !modelInputs(model).includes(filter.modality)) return false;
      if (finite(filter.context) && (!finite(model.contextTokens ?? model.contextWindow) || (model.contextTokens ?? model.contextWindow) < filter.context)) return false;
      if (finite(filter.vram) && (!finite(info?.minVramGb) || info.minVramGb > filter.vram)) return false;
      if (filter.quantization && !clean([info?.minVramInt4, info?.recommendedBf16, info?.recommendedNode].join(' ')).includes(clean(filter.quantization))) return false;
      const dossier = shared.MODEL_DOSSIERS_DATA[model.id];
      if (filter.architecture && !clean([model.architectureType,dossier?.architecture?.type].join(' ')).includes(clean(filter.architecture))) return false;
      const parseBillions = value => {
        const match = String(value ?? '').match(/^\s*([0-9]+(?:[.,][0-9]+)?)\s*([BT])\s*$/i);
        return match ? Number(match[1].replace(',', '.')) * (match[2].toUpperCase() === 'T' ? 1000 : 1) : null;
      };
      if (finite(filter.minParams) || finite(filter.maxParams)) {
        const total = model.parameters?.totalB ?? model.parameters?.totalBillions ?? parseBillions(model.paramsTotal);
        if (!finite(total) || finite(filter.minParams) && total < filter.minParams || finite(filter.maxParams) && total > filter.maxParams) return false;
      }
      if (finite(filter.ram)) {
        const documented = String(info?.minVramInt4 ?? '').match(/(\d+)\s*GB\s+RAM\b/i);
        const ram = info?.minRamGb ?? (documented ? Number(documented[1]) : null);
        if (!finite(ram) || ram > filter.ram) return false;
      }
      if (finite(filter.kv) && (!finite(info?.kvCacheGb) || info.kvCacheGb > filter.kv)) return false;
      return true;
    });
  }

  const availableCohorts = category => category.cohorts.flatMap(key => cohortMap.get(key) ?? []);
  const allCohorts = new Map([...cohortMap.values()].flat().map(cohort => [cohort.id, cohort]));
  const validEffortMatch = (row, effort) => !effort || effort === 'all' || effort === row.effort ||
    (effort === 'medium-high' && ['medium','high'].includes(row.effort));
  const rowValue = (row, metric) => row[({ cost: 'costUsd', successCost: 'costPerSuccess', time: 'time', speed: 'speed' })[metric] ?? 'score'];

  function rank(category, cohort, filter = {}) {
    const eligible = eligibility(category, filter);
    const ids = new Set(eligible.map(model => model.id));
    const plan = plans.find(item => item.id === filter.plan);
    const platform = filter.platform || category.scope;
    const metric = filter.metric ?? category.metric ?? 'score';
    const ascending = metric !== 'pareto' && (['time','cost','successCost'].includes(metric) || metric === 'score' && cohort.direction === 'asc');
    const coverage = new Set();
    const observations = cohort.rows.filter(row => {
      if (!ids.has(row.modelId) || !validEffortMatch(row, filter.effort) || !filter.preliminary && row.status === 'preliminary') return false;
      if ((filter.platform === 'directApi' || plan) && row.evaluationOnly) return false;
      if (plan && !planAccess(plan,row.modelId,platform,row.effort)) return false;
      if (filter.evidence && cohort.nature !== filter.evidence) return false;
      if (filter.since && (!row.evidenceDate || row.evidenceDate < filter.since)) return false;
      if (finite(filter.cost) && (!nonnegativeCost(row.costUsd) || row.costUsd > filter.cost)) return false;
      if (finite(filter.minPrice) || finite(filter.maxPrice)) {
        const price = apiTariffs(row.modelId).find(tariff => tariff.id === 'standard')?.rates.input;
        if (!nonnegativeCost(price) || finite(filter.minPrice) && price < filter.minPrice || finite(filter.maxPrice) && price > filter.maxPrice) return false;
      }
      if (finite(filter.speed) && (!finite(row.speed) || row.speed < filter.speed)) return false;
      if (finite(filter.score) && (!finite(row.score) || row.score < filter.score)) return false;
      if (finite(filter.minCoverage) && (row.campaign ? 100 * row.campaign.available / row.campaign.planned : finite(row.score) ? 100 : 0) < filter.minCoverage) return false;
      coverage.add(row.modelId);
      return true;
    });
    const usable = observations.filter(row => row.status !== 'preliminary' && finite(rowValue(row, metric)));
    const frontier = new Set(cohort.comparableCost && cohort.direction === 'desc' ? domain.DomainComparison.getParetoFront(usable) : []);
    const sorted = observations.slice().sort((a, b) =>
      (metric === 'pareto' ? Number(frontier.has(b)) - Number(frontier.has(a)) : 0) ||
      Number(b.status !== 'preliminary' && finite(rowValue(b, metric))) - Number(a.status !== 'preliminary' && finite(rowValue(a, metric))) ||
      (finite(rowValue(a, metric)) && finite(rowValue(b, metric)) ? (ascending ? 1 : -1) *
        (rowValue(a, metric) - rowValue(b, metric)) : 0) || name(a.modelId).localeCompare(name(b.modelId), 'pt-BR') ||
      a.effort.localeCompare(b.effort));
    let lastValue, lastRank = null, position = 0;
    const rows = sorted.map(row => {
      const value = rowValue(row, metric);
      const officialRank = metric !== 'pareto' && finite(value) && row.status !== 'preliminary';
      if (officialRank) {
        position++;
        if (lastValue !== value) lastRank = position;
        lastValue = value;
      }
      const offer = access.get(row.modelId)?.get(platform);
      return { ...row, value, rank: officialRank ? lastRank : null, frontier: frontier.has(row),
        offer: plan ? { ...offer, ...planOffer(plan,planAccess(plan,row.modelId,platform,row.effort)) } : offer,
        model: models.get(row.modelId) };
    });
    return { rows, eligible: eligible.length, covered: coverage.size,
      missing: eligible.filter(model => !coverage.has(model.id)), metric, ascending };
  }

  const axes = [
    ['implementation', 'Qualidade da implementação', 'frontier', 'score', value => value, '% da rubrica do FrontierCode 2.0'],
    ['programming', 'Programação', 'terminal', 'score', value => value, '% no Terminal-Bench 4.1'],
    ['specs', 'Cumprimento de specs', 'campaign-specs', 'score', value => value, '% na campanha própria'],
    ['cost', 'Custo AA por tarefa', 'aa-current', 'costUsd', value => 100 / (1 + value), '100 ÷ (1 + USD/tarefa)'],
    ['scope', 'Controle de escopo', 'campaign-guardrails', 'score', value => value, '% na campanha de propostas de mudanças'],
    ['automation', 'Automação', 'automation', 'score', value => value, '% no AutomationBench-AA'],
    ['speed', 'Tempo AA por tarefa', 'aa-current', 'time', value => 100 / (1 + value / 5), '100 ÷ (1 + minutos/5)'],
    ['vision', 'Visão', 'vials', 'score', value => value, '% de acerto nas três repetições do VIALS']
  ].map(([id, label, cohort, field, normalize, formula]) => ({ id, label, cohort, field, normalize, formula }));
  const defaultWeights = profiles.find(profile => profile.id === 'equilibrio').weights;
  const profileAxes = {
    frontend: {
      vision: { label: 'Fidelidade de reprodução da interface', cohort: 'arena-image-web',
        normalize: value => (value - 1000) / 10, formula: '(Elo − 1000) ÷ 10, limitado a 0–100' },
      cost: { label: 'Custo de reprodução da interface', cohort: 'arena-image-web', formula: '100 ÷ (1 + USD/tarefa)' }
    },
    jogos: {
      implementation: { label: 'Aprovação em PBR', cohort: 'campaign-pbr', formula: '% de aprovação no caso de PBR' },
      programming: { label: 'Aprovação em shaders', cohort: 'campaign-shaders', formula: '% de aprovação no caso de shaders' },
      cost: { label: 'Custo estimado de PBR', cohort: 'campaign-pbr', formula: '100 ÷ (1 + USD estimado/tentativa sem cache)' }
    }
  };
  const axesForProfile = id => axes.map(axis => ({ ...axis, ...profileAxes[id]?.[axis.id] }));

  function composite(weightInput, effort, filter = {}) {
    const weights = axesForProfile(filter.profile).map(axis => ({ ...axis,
      weight: finite(weightInput[axis.id]) && weightInput[axis.id] > 0 ? weightInput[axis.id] : 0 }));
    const sum = weights.reduce((total, axis) => total + axis.weight, 0);
    const active = weights.filter(axis => axis.weight > 0).map(axis => ({ ...axis, weight: axis.weight / sum }));
    const indexed = active.map(axis => {
      const cohort = allCohorts.get(axis.cohort);
      return new Map(cohort.rows.filter(row => row.effort === effort && row.status !== 'preliminary' && finite(row[axis.field]))
        .map(row => [row.modelId, { value: row[axis.field], sourceUrl: row.sourceUrl ?? cohort.source.url }]));
    });
    const configs = eligibility(null, filter).map(model => {
      const pieces = active.map((axis, i) => {
        const metric = indexed[i].get(model.id);
        return { id: axis.id, label: axis.label, weight: axis.weight, value: metric?.value ?? null, sourceUrl: metric?.sourceUrl,
          normalized: metric ? Math.min(100, Math.max(0, axis.normalize(metric.value))) : null, formula: axis.formula };
      });
      const coverage = pieces.reduce((total, piece) => total + (piece.normalized == null ? 0 : piece.weight), 0);
      const score = pieces.length > 0 && pieces.every(piece => piece.normalized != null) ?
        pieces.reduce((total, piece) => total + piece.normalized * piece.weight, 0) : null;
      return { modelId: model.id, effort, score, coverage, pieces };
    }).sort((a, b) => (b.score ?? -Infinity) - (a.score ?? -Infinity) || b.coverage - a.coverage || name(a.modelId).localeCompare(name(b.modelId), 'pt-BR'));
    return { active, configs, version: 'preferência 1.1', sum };
  }

  function changes(cohort, baselineId, baselineEffort = 'medium', selected = null) {
    const rows = cohort.rows.filter(row => row.status !== 'preliminary' && !row.evaluationOnly && ['medium','high'].includes(row.effort) && finite(row.score));
    const base = rows.find(row => row.modelId === baselineId && row.effort === baselineEffort);
    if (!base || cohort.direction === 'asc') return null;
    const metric = (row, field) => finite(row[field]) && finite(base[field]) ? row[field] - base[field] : null;
    const options = rows.filter(row => row !== base && (!selected?.size || selected.has(row.modelId) || row.modelId === base.modelId)).map(row => {
      const quality = metric(row, 'score');
      const cost = cohort.comparableCost ? metric(row, 'costUsd') : null;
      const time = cohort.timeLabel ? metric(row, 'time') : null;
      const intervalsOverlap = row.interval && base.interval ? !(row.interval[0] > base.interval[1] || row.interval[1] < base.interval[0]) : null;
      const comparable = [cost, ...(cohort.timeLabel ? [time] : [])];
      const improves = comparable.every(value => finite(value) && value <= 0) && quality >= 0 && (quality > 0 || comparable.some(value => value < 0));
      return { row, quality, cost, time, intervalsOverlap, improves,
        relativeCost: cost != null && base.costUsd > 0 ? 100 * cost / base.costUsd : null,
        relativeQuality: cohort.ratios && base.score > 0 ? 100 * quality / base.score : null,
        marginalCost: cost != null && quality > 0 && cohort.ratios ? cost / quality : null,
        successCost: metric(row, 'costPerSuccess') };
    }).sort((a, b) => Number(b.improves) - Number(a.improves) || b.quality - a.quality || (a.cost ?? Infinity) - (b.cost ?? Infinity));
    return { base, options };
  }

  function goUsage(plan, entries) {
    const all = Object.keys(release.go.windows).map(window => [window, catalog.allowanceUsage(plan, window, entries)]);
    return Object.fromEntries(all);
  }

  function categoryStatus(category) {
    const cohorts = availableCohorts(category);
    const allowed = category.scope ? new Set(eligibility(category).map(model => model.id)) : null;
    const inScope = row => !allowed || allowed.has(row.modelId);
    const ranked = category.indirect ? [] : cohorts.filter(cohort => cohort.rows.filter(row => inScope(row) &&
      finite(rowValue(row, category.metric)) && row.status !== 'preliminary' &&
      !['indirect','editorial','descriptive'].includes(cohort.nature) &&
      (category.metric !== 'pareto' || cohort.comparableCost && finite(row.costUsd))).length >= 2);
    return { cohorts, ranked, text: ranked.length ? 'Comparável' : cohorts.some(item => item.rows.some(inScope)) ? 'Evidência parcial' : 'Lacuna',
      note: category.note || (category.indirect ? 'Os recortes são evidência indireta para esta pergunta.' : ranked.length ? '' : noteGap) };
  }

  const api = { categories, groups, profiles, allCohorts, availableCohorts, efforts, models, providers: [...new Set([...models.values()].map(provider))].sort(),
    families, filterFamily, platforms, access, plans, currencies, hardware, name, date, historyDate, categoryStatus,
    eligibility, rank, apiTariffs, rowsForEffort: validEffortMatch, changes, axes, axesForProfile, defaultWeights, composite,
    goOffers: release.go.offers, goPlans: release.go.plans, goUsage, workloads: shared.STANDARDIZED_WORKLOADS_DATA.workloads,
    benchmarkHistory: shared.BENCHMARK_HISTORY_DATA, sourceFor, evidence, audit };
  if (node) module.exports = api;
  else root.RankingCenter = api;
})(typeof window !== 'undefined' ? window : globalThis);
