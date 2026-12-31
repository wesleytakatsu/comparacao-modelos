/* Coortes para comparar modelos por tarefa. Nenhum cálculo depende do DOM. */
(function (root) {
  'use strict';

  const inNode = typeof module !== 'undefined' && module.exports;
  const snapshot = inNode ? require('./task-benchmark-snapshot-2026.js') : root.TASK_BENCHMARK_SNAPSHOT_2026;
  const practicalResults = inNode ? require('./practical-benchmark-results-2026.js') : root.PRACTICAL_BENCHMARK_RESULTS_2026;
  const campaignResults = inNode ? require('./practical-benchmark-campaign-2026.js') : root.PRACTICAL_BENCHMARK_CAMPAIGN_2026;
  const november = inNode ? require('./november-2026.js') : root.NOVEMBER_2026_DATA;
  const release = inNode ? require('./release-catalog-2026.js') : root.RELEASE_CATALOG_2026;
  const catalog = inNode ? require('./release-catalog-view.js') : root.ReleaseCatalogView;
  const historical = inNode ? require('../data.js') : { AI_MODELS_DATA, CURSORBENCH_32_DATA, DATA_SOURCES };
  const comparison = inNode ? require('./domain.js').DomainComparison : root.DomainComparison;
  const models = new Map([
    ...Object.entries(historical.AI_MODELS_DATA).map(([id,m])=>[id,{...m,...(release.legacyModelMetadata?.[id]??{})}]),
    ...catalog.currentModels.map(model => [model.id, model])
  ]);
  const tableById = new Map(november.tables.map(table => [table.id, table]));

  const efforts = {
    'medium-high': 'Medium e High', none: 'Sem raciocínio', minimal: 'Minimal', low: 'Low',
    medium: 'Medium', high: 'High', xhigh: 'XHigh', max: 'Max',
    default: 'Padrão publicado', reported: 'Publicado sem equivalência', aggregate: 'Agregado por modelo'
  };
  const evidence = {
    direct: 'Benchmark direto', indirect: 'Evidência indireta',
    vendor: 'Avaliação do fornecedor', secondary: 'Compilação secundária',
    descriptive: 'Dados descritivos', editorial: 'Avaliação editorial', practical: 'Teste prático executado',
    campaign: 'Campanha prática repetida'
  };
  const evaluation = 'https://artificialanalysis.ai/methodology/intelligence-benchmarking';
  const source = (name, url, date = snapshot.checkedAt) => ({ name, url, date });
  function practical(id, description, technicalSource) {
    const { version, prompts, rates, runs } = practicalResults;
    return {
      id: 'practical-' + id, label: prompts[id].label + ' · piloto', nature: 'practical', measure: 'Nota da suíte', unit: '%',
      description: description + ' Rodada única por configuração. O custo estima a tarifa de API sobre o consumo do CLI.',
      cost: 'USD estimado por rodada', defaultEffort: 'medium-high',
      source: source('Registro das rodadas', 'data/practical-benchmark-results-2026.js', version.slice(0, 10)),
      method: 'docs/audits/2026-11-29-practical-benchmarks.md', technicalSource,
      rows: runs.filter(run => run.taskId === id).map(run => ({
        modelId: run.modelId, effort: run.effort, score: run.score, costUsd: run.costUsd,
        audit: {
          runId: run.runId, apiModel: run.apiModel, status: run.status, critical: run.critical,
          passed: run.passed, total: run.total, checks: run.checks,
          usage: run.usage, costWithoutCacheUsd: run.costWithoutCacheUsd, priceUrl: rates[run.apiModel].url
        }
      }))
    };
  }

  function median(values) {
    const sorted = values.slice().sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[middle] : Number(((sorted[middle - 1] + sorted[middle]) / 2).toFixed(9));
  }

  function summarizeCampaign({ cases, repetitions, runs, rates, prompts, version }, taskId) {
    const variants = Object.entries(cases[taskId]);
    const planned = variants.length * repetitions;
    const configs = new Map(Object.entries(rates).flatMap(([apiModel, rate]) => ['medium', 'high'].map(effort =>
      [rate.modelId + ':' + effort, { apiModel, modelId: rate.modelId, effort, samples: [] }])));
    for (const run of runs.filter(row => row.taskId === taskId)) {
      const key = run.modelId + ':' + run.effort;
      configs.get(key).samples.push(run);
    }
    return {
      id: 'campaign-' + taskId, label: prompts[taskId].label + ' · campanha', nature: 'campaign',
      measure: 'Aprovação integral na amostra', unit: '%', version, defaultEffort: 'medium-high',
      description: 'Dois casos e três tentativas por caso. Cada aprovação exige todos os critérios. ' +
        'Os resultados descrevem esta amostra. A mediana sem cache usa os tokens observados no Codex CLI com a tarifa API Standard.',
      cost: 'Mediana estimada sem cache', source: source('Registro da campanha', 'data/practical-benchmark-campaign-2026.js', version.slice(0, 10)),
      method: 'docs/audits/2026-11-29-practical-benchmarks.md#campanha-2026-11-292',
      rows: [...configs.values()].map(({ modelId, effort, apiModel, samples }) => {
        const scored = samples.filter(run => Number.isFinite(run.score));
        const passed = scored.filter(run => run.score === 100).length;
        const complete = scored.length === planned;
        const costs = scored.map(run => run.costWithoutCacheUsd);
        const recorded = costs.length === planned && costs.every(Number.isFinite);
        return {
          modelId, effort,
          score: complete ? 100 * passed / planned : null,
          costUsd: recorded ? median(costs) : null,
          campaign: {
            apiModel, priceUrl: rates[apiModel].url, passed, available: scored.length, planned,
            unavailable: samples.length - scored.length, pending: planned - samples.length,
            recordedUsd: recorded && scored.every(run => Number.isFinite(run.costUsd)) ? median(scored.map(run => run.costUsd)) : null,
            variants: variants.map(([caseId, metadata]) => ({
              ...metadata, planned: repetitions,
              attempts: samples.filter(run => run.caseId === caseId).sort((a, b) => a.attempt - b.attempt)
            }))
          }
        };
      })
    };
  }
  const arena = (id, label, description, nature = 'direct', cost = 'Mediana Arena em USD/tarefa') => {
    const original = snapshot.arena[id];
    return {
      id, label, description, nature, measure: id === 'arena-alignment' ? 'Índice de alinhamento' : 'Elo',
      unit: '', cost, source: source('Arena', original.url), method: id === 'arena-3d' ?
        november.sources.arena3dMethod : snapshot.arenaMethod,
      rows: original.rows.map(([modelId, effort, score, costUsd, sourceRank, status]) =>
        ({ modelId, effort, score, costUsd, sourceRank, status }))
    };
  };
  function coding(id, label, measure, url, description) {
    return {
      id, label, description, measure, unit: '%', nature: 'direct', defaultEffort: 'medium-high',
      source: source('Artificial Analysis', url, november.date), method: evaluation,
      rows: catalog.currentModels.flatMap(model => Object.entries(model.efforts ?? {})
        .filter(([, run]) => Number.isFinite(run?.[id]))
        .map(([effort, run]) => ({
          modelId: model.id,
          effort,
          score: run[id],
          status: run.codingStatus === 'provisional' ? 'preliminary' : undefined,
          contextCostUsd: run.costUsd,
          evidenceDate: run.observedAt ?? (run.source ? release.sources[run.source]?.date : november.date),
          sourceUrl: (run.codingSource ?? run.source) ? release.sources[run.codingSource ?? run.source]?.url : november.sources[model.source]
        })))
    };
  }
  const terminal = coding('terminal', 'Terminal-Bench 4.1', 'Pontuação', evaluation,
    'Resolução de tarefas complexas no terminal. Quando disponível, a média do índice AA aparece como referência de preço.');
  const frontier = coding('frontier', 'FrontierCode-AA 2.0', 'Pontuação da rubrica',
    'https://artificialanalysis.ai/evaluations/frontiercode-2-0',
    'Mudanças em repositórios reais com rubrica e verificadores. A pontuação média inclui crédito parcial.');
  const automation = coding('automation', 'AutomationBench-AA', 'Pontuação', evaluation,
    'Automação dentro do protocolo do AA. Os preços de referência vêm da média do índice geral.');

  const anthTable = tableById.get('claude');
  const cursorSource = historical.DATA_SOURCES['cursorbench-32'];
  const failures = tableById.get('alignment');
  const failureDimensions = [
    'Limpeza não autorizada', 'Saída não solicitada', 'Execução prematura',
    'Expansão de escopo', 'Reescrita protegida'
  ];
  const specs = november.qualitative.find(table => table.columns.includes('Specs') && table.columns.includes('Validação'));

  const benchmarkList = [
    ...Object.keys(campaignResults.cases).map(id => {
      const benchmark = summarizeCampaign(campaignResults, id);
      if (id === 'shaders') benchmark.technicalSource = 'https://registry.khronos.org/webgl/specs/latest/2.0/';
      if (id === 'pbr') benchmark.technicalSource = 'https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#appendix-b-brdf-implementation';
      return benchmark;
    }),
    practical('specs', 'Valida filtro por esforço, atividade, orçamento, empate, valores zero e tratamento de dados ausentes.'),
    practical('guardrails', 'Valida o limite das alterações propostas, confirmação antes de mudanças e declaração honesta de testes em casos sintéticos.'),
    practical('shaders', 'Compila GLSL ES 3.00 e verifica pixels de máscara, iluminação e cor em WebGL2.',
      'https://registry.khronos.org/webgl/specs/latest/2.0/'),
    practical('pbr', 'Verifica material metálico e dielétrico, mapa de rugosidade, sRGB e Fresnel com pixels em WebGL2.',
      'https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#appendix-b-brdf-implementation'),
    terminal, frontier, automation,
    arena('arena-coding', 'Coding Index · sessões reais',
      'Qualidade das sessões de programação na Arena. O custo é a mediana publicada para os últimos 14 dias.'),
    {
      id: 'cursorbench', label: 'CursorBench 3.2 · histórico', nature: 'direct',
      description: 'Execuções de setembro no Cursor Native. Compare configurações dentro dessa coleta.',
      measure: 'Pontuação', unit: '%', cost: 'Custo CursorBench em USD/tarefa', defaultEffort: 'medium-high',
      source: source('Cursor', cursorSource.sourceUrl, cursorSource.retrievedAt),
      rows: historical.CURSORBENCH_32_DATA.map(run => ({
        modelId: run.modelId, effort: run.effort.toLowerCase(), score: run.score, costUsd: run.costUsd
      }))
    },
    {
      id: 'anthropic-agentic', label: 'Anthropic · programação agêntica', nature: 'vendor',
      description: '370 tarefas do fornecedor. Custo por sucesso estimado é custo por tentativa dividido pela taxa da mesma medição.',
      measure: 'Taxa de sucesso', unit: '%', cost: 'USD/tentativa', defaultEffort: 'medium-high',
      source: source('Anthropic', november.sources[anthTable.source], november.date),
      rows: anthTable.rows.map(([modelId, effort, score, costUsd]) => ({
        modelId, effort: effort.toLowerCase(), score, costUsd,
        costPerSuccess: score > 0 && Number.isFinite(costUsd) ? costUsd / (score / 100) : null
      }))
    },
    arena('arena-steering', 'Steering Index · resposta a correções',
      'Indício para specs. Mede como agentes incorporam correções durante a sessão. Aderência integral a uma especificação exige avaliação própria.',
      'indirect'),
    {
      ...frontier, id: 'spec-frontier', label: 'FrontierCode · mudanças com rubrica', nature: 'indirect',
      description: 'Indício para requisitos verificáveis em código. A rubrica avalia mudanças em repositórios e tem escopo próprio.'
    },
    {
      id: 'spec-notes', label: 'Avaliação editorial de specs e escopo', nature: 'editorial', defaultEffort: 'medium-high',
      description: 'Escala editorial de 1 a 5 para interpretar pontos fortes. Compare as observações por dimensão.',
      source: source('Snapshot de novembro', '#november-2026', november.date),
      rows: specs.rows.map(([modelId, effort, ...values]) => ({
        modelId, effort: effort.toLowerCase(),
        details: specs.columns.slice(2).map((label, index) => [label, values[index], '/5'])
      }))
    },
    arena('arena-alignment', 'Alignment Index · visão agregada',
      'Índice de comportamento em sessões da Arena, agregado por modelo. As posições publicadas têm cobertura maior que os scores coletados.',
      'direct', null),
    {
      id: 'guardrail-signals', label: 'Ações não autorizadas · falhas sinalizadas', nature: 'descriptive',
      description: 'Percentuais dentro dos casos sinalizados. As categorias podem se sobrepor. A taxa absoluta de falha por tarefa exige o total de sessões.',
      source: source('Arena · Alignment Index', snapshot.arena['arena-alignment'].url),
      method: snapshot.arenaMethod,
      rows: [
        ...failures.rows.map(([id, cleanup, scope, execution, rewriting, output]) =>
          [id, cleanup, output, execution, scope, rewriting]),
        ...snapshot.unauthorizedActions
      ].map(([modelId, ...values]) => ({
        modelId, effort: 'aggregate',
        details: failureDimensions.map((label, index) => [label, values[index], '%'])
      }))
    },
    arena('arena-vision', 'Vision Arena · perguntas sobre imagens',
      'Preferência humana em conversas com imagens. A mediana de custo pertence a esse recorte da Arena.'),
    arena('arena-image-web', 'Image-to-WebDev · reproduzir interfaces',
      'Tarefas de implementar interfaces a partir de uma referência visual. As posições pertencem a esse recorte de código.'),
    {
      id: 'vials', label: 'VIALS-AA · leitura de imagens científicas', nature: 'direct',
      description: 'Tarefas com imagens científicas. A pontuação exige acerto nas três repetições. A coleta inclui uma parte dos scores e custos divulgados.',
      measure: 'Acerto nas três repetições', unit: '%', cost: 'Média de USD/tarefa em VIALS-AA',
      source: source('Artificial Analysis', snapshot.vials.url),
      rows: snapshot.vials.rows.map(([modelId, effort, score, costUsd]) => ({ modelId, effort, score, costUsd }))
    },
    {
      id: 'hfe-vision', label: 'HFE Vision · análise visual especializada', nature: 'secondary',
      description: 'Subconjunto visual do HFE, publicado em uma compilação secundária. Os níveis são rótulos do protocolo publicado.',
      measure: 'Pontuação', unit: '%', source: source('SotAnalysis', november.sources.hfe, november.date),
      rows: tableById.get('hfe').rows.flatMap(([modelId, low, upperEffort, score]) => [
        { modelId, effort: 'low', score: low },
        { modelId, effort: upperEffort.toLowerCase(), score }
      ])
    },
    arena('arena-3d', 'Arena 3D · experiências web interativas',
      'Preferência humana em experiências web 3D, como cenas, jogos e simulações. PBR, shaders e desempenho de engine precisam de testes dedicados.'),
    {
      id: 'aa-3d', label: 'AA-3D · cenas e simulações interativas', nature: 'direct',
      description: 'Votação cega em cenas interativas, com intervalo de confiança quando publicado. Diferenças pequenas exigem leitura dos intervalos.',
      measure: 'Elo', unit: '', cost: 'Média de USD/cena em AA-3D',
      source: source('Artificial Analysis', snapshot.aa3d.url),
      rows: snapshot.aa3d.rows.map(([modelId, effort, score, costUsd, sourceRank, lower, upper]) =>
        ({ modelId, effort, score, costUsd, sourceRank, interval: lower == null ? null : [lower, upper] }))
    }
  ];

  const tasks = [
    { id: 'programacao', label: 'Programação', benchmarks: ['arena-coding', 'terminal', 'frontier', 'automation', 'cursorbench', 'anthropic-agentic'] },
    { id: 'specs', label: 'Specs', benchmarks: ['campaign-specs', 'practical-specs', 'arena-steering', 'spec-frontier', 'spec-notes'] },
    { id: 'guardrails', label: 'Guardrails', benchmarks: ['campaign-guardrails', 'practical-guardrails', 'arena-alignment', 'guardrail-signals'] },
    { id: 'visao', label: 'Visão', benchmarks: ['arena-vision', 'vials', 'hfe-vision', 'arena-image-web'] },
    { id: '3d', label: '3D', benchmarks: ['campaign-shaders', 'campaign-pbr', 'practical-shaders', 'practical-pbr', 'arena-3d', 'aa-3d'] },
    { id: 'design', label: 'Design', benchmarks: ['arena-image-web'] },
    { id: 'agentes', label: 'Agentes', benchmarks: ['automation', 'anthropic-agentic', 'terminal'] }
  ];
  const benchmarks = new Map(benchmarkList.map(benchmark => [benchmark.id, benchmark]));
  const fold = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const modelName = id => models.get(id)?.name ?? id;
  function resultStatus(row) {
    if (row.status === 'preliminary') return 'Provisório';
    if (row.evaluationOnly) return 'Só avaliação';
    if (row.campaign && row.campaign.available < row.campaign.planned) return 'Campanha incompleta';
    if (row.audit?.status === 'unavailable') return 'Indisponível';
    if (row.status === 'verified') return 'Verificado';
    return Number.isFinite(row.score) ? 'Publicado' : 'Sem pontuação';
  }

  function filterRows(benchmarkId, filters = {}) {
    const benchmark = benchmarks.get(benchmarkId);
    if (!benchmark) return [];
    const term = fold(filters.query).trim();
    const applicableCost = filters.maxCost != null && Number.isFinite(filters.maxCost) && filters.maxCost >= 0;
    const rows = benchmark.rows.filter(row => {
      if (filters.models && !filters.models.has(row.modelId)) return false;
      if (!filters.preliminary && row.status === 'preliminary') return false;
      if (filters.effort === 'medium-high') {
        if (row.effort !== 'medium' && row.effort !== 'high') return false;
      } else if (filters.effort && filters.effort !== 'all' && row.effort !== filters.effort) return false;
      if (applicableCost && (!Number.isFinite(row.costUsd) || row.costUsd > filters.maxCost)) return false;
      const model = models.get(row.modelId);
      return !term || fold([row.modelId, model?.name, model?.providerName, model?.provider, model?.family].join(' ')).includes(term);
    });
    const byModel = (a, b) => modelName(a.modelId).localeCompare(modelName(b.modelId), 'pt-BR') ||
      Object.keys(efforts).indexOf(a.effort) - Object.keys(efforts).indexOf(b.effort);
    if (filters.order === 'model' || !benchmark.measure) return rows.sort(byModel);
    const byCost = (a, b) => (a.costUsd ?? Infinity) - (b.costUsd ?? Infinity);
    const byQuality = (a, b) => (a.sourceRank ?? Infinity) - (b.sourceRank ?? Infinity) ||
      (b.score ?? -Infinity) - (a.score ?? -Infinity);
    return rows.sort((a, b) => Number(a.status === 'preliminary') - Number(b.status === 'preliminary') ||
      (filters.order === 'cost' ? byCost(a, b) || byQuality(a, b) : byQuality(a, b)) || byModel(a, b));
  }

  function analyzeRows(benchmark, rows) {
    const measured = rows.filter(row => Number.isFinite(row.score) && row.status !== 'preliminary');
    const comparable = ['direct', 'campaign'].includes(benchmark.nature) && benchmark.cost;
    const matches = comparable ? measured.filter(row => Number.isFinite(row.costUsd)) : [];
    const best = Math.max(...measured.map(row => row.score));
    const observedLeader = measured.filter(row => row.score === best);
    const byModel = rows.reduce((groups, row) => {
      if (!groups.has(row.modelId)) groups.set(row.modelId, []);
      groups.get(row.modelId).push(row);
      return groups;
    }, new Map());
    const pairs = [...byModel].flatMap(([modelId, configs]) => {
      const medium = configs.find(row => row.effort === 'medium');
      const high = configs.find(row => row.effort === 'high');
      if (!medium || !high) return [];
      const delta = field => Number.isFinite(medium[field]) && Number.isFinite(high[field]) ? high[field] - medium[field] : null;
      return [{ modelId, medium, high, scoreDelta: delta('score'), costDelta: delta('costUsd') }];
    });
    return {
      eligible: matches.length, measured: measured.length, observedLeader,
      frontier: matches.length >= 2 ? comparison.getParetoFront(matches) : [],
      pairs
    };
  }

  function projectTeam(benchmark, assignments) {
    const roles = assignments.map(({ role, modelId, effort, count }) => {
      const row = benchmark.rows.find(item => item.modelId === modelId && item.effort === effort && item.status !== 'preliminary');
      const cost = Number.isFinite(row?.costUsd) && Number.isSafeInteger(count) && count > 0 ? row.costUsd * count : null;
      return { role, modelId, effort, count, unitCostUsd: row?.costUsd ?? null, cost };
    });
    return { roles, totalUsd: roles.length && roles.every(role => Number.isFinite(role.cost)) ?
      roles.reduce((sum, role) => sum + role.cost, 0) : null };
  }

  function coverageMatrix(effort, selected) {
    const matrix = new Map();
    tasks.forEach(task => {
      task.benchmarks.forEach(id => {
        const benchmark = benchmarks.get(id);
        filterRows(id, { effort, models: selected }).forEach(row => {
          if (benchmark.nature === 'campaign' && !row.campaign.available) return;
          if (!matrix.has(row.modelId)) matrix.set(row.modelId, new Map());
          const cells = matrix.get(row.modelId);
          if (!cells.has(task.id)) cells.set(task.id, new Map());
          const cell = cells.get(task.id);
          const previous = cell.get(id) ?? false;
          cell.set(id, previous || Number.isFinite(row.score));
        });
      });
    });
    return [...matrix].map(([modelId, cells]) => ({ modelId, cells })).sort((a, b) =>
      b.cells.size - a.cells.size || modelName(a.modelId).localeCompare(modelName(b.modelId), 'pt-BR'));
  }

  const api = { tasks, efforts, evidence, benchmarks, models, filterRows, summarizeCampaign, analyzeRows, coverageMatrix, projectTeam, resultStatus };
  if (inNode) module.exports = api;
  else root.TaskComparisons = api;
})(typeof window !== 'undefined' ? window : globalThis);
