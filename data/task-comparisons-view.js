/* Navegação, filtros e apresentação dos recortes por tarefa. */
(function (root) {
  'use strict';

  const { tasks, efforts, evidence, benchmarks, models, filterRows, analyzeRows, coverageMatrix, projectTeam, resultStatus } = root.TaskComparisons;
  const route = '#task-comparisons';
  const pageSize = 12;
  const number = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 3 });
  const money = new Intl.NumberFormat('pt-BR', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 4
  });
  const dateFormat = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' });
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const modelName = id => models.get(id)?.name ?? id;
  const options = pairs => pairs.map(([key, label]) =>
    '<option value="' + esc(key) + '">' + esc(label) + '</option>').join('');
  const modelLink = id => '<a href="#model/' + encodeURIComponent(id) + '">' + esc(modelName(id)) + '</a>';
  const sourceLink = (url, label) => '<a href="' + esc(url) + '"' +
    (url.startsWith('#') ? '' : ' target="_blank" rel="noopener noreferrer"') + '>' + esc(label) + '</a>';
  const displayNumber = (value, unit = '') => Number.isFinite(value) ? number.format(value) + unit : 'N/D';
  const displayMoney = value => Number.isFinite(value) ? money.format(value) : 'N/D';

  function readBudget(input) {
    const text = input.trim();
    if (!text) return null;
    return /^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(text) ? Number(text.replace(',', '.')) : NaN;
  }

  function statistics(benchmark, row) {
    if (row.details) return row.details.map(([label, value, unit]) => [label, displayNumber(value, unit)]);
    const stats = [[benchmark.measure, displayNumber(row.score, benchmark.unit)]];
    if (benchmark.cost) stats.push([benchmark.cost, displayMoney(row.costUsd)]);
    if (row.campaign) stats.push(['Tentativas aprovadas', row.campaign.passed + '/' + row.campaign.available],
      ['Mediana com cache da coleta', displayMoney(row.campaign.recordedUsd)]);
    if (row.contextCostUsd != null) stats.push(['Média do índice AA · referência', displayMoney(row.contextCostUsd)]);
    if (row.costPerSuccess != null) stats.push(['USD/sucesso estimado', displayMoney(row.costPerSuccess)]);
    if (row.audit?.total != null) stats.push(['Critérios aprovados', row.audit.passed + '/' + row.audit.total]);
    if (row.interval) stats.push(['IC 95%', row.interval.map(value => number.format(value)).join(' a ')]);
    if (row.sourceRank) stats.push(['Posição publicada', '#' + row.sourceRank]);
    return stats;
  }

  function runDetails(audit) {
    const usage = audit.usage;
    return '<details class="workbench-disclosure task-run-details"><summary>Critérios e consumo</summary>' +
      (audit.total == null ? '<p>Rodada sem nota. Consulte o registro da execução.</p>' : '') +
      (audit.critical ? '<p>Violação crítica. A nota desta rodada foi zerada.</p>' : '') +
      (usage ? '<p class="workbench-meta">Tokens de entrada: ' + number.format(usage.input_tokens) +
        ' · cache: ' + number.format(usage.cached_input_tokens) + ' · saída: ' + number.format(usage.output_tokens) + '</p>' : '') +
      (audit.costWithoutCacheUsd != null ? '<p class="workbench-meta">Estimativa com a mesma entrada fora do cache: ' +
        esc(displayMoney(audit.costWithoutCacheUsd)) + '.</p>' : '') +
      '<p class="workbench-meta"><code>' + esc(audit.apiModel) + '</code> · ' + sourceLink(audit.priceUrl, 'Tarifa API Standard') + '</p>' +
      (audit.checks ? '<ul class="task-run-checks">' + audit.checks.map(item =>
        '<li><strong>' + (item.passed ? 'Passou' : 'Falhou') + '</strong> · ' + esc(item.label) +
        (item.detail ? '<span class="workbench-meta">' + esc(item.detail) + '</span>' : '') + '</li>').join('') + '</ul>' : '') +
      '<p class="workbench-meta">Rodada: <code>' + esc(audit.runId) + '</code></p></details>';
  }

  function campaignDetails(campaign) {
    return '<details class="workbench-disclosure task-run-details"><summary>Casos, critérios e consumo</summary>' +
      '<p class="workbench-meta">' + campaign.available + ' de ' + campaign.planned + ' tentativas avaliadas' +
      (campaign.unavailable ? ' · ' + campaign.unavailable + ' indisponíveis' : '') +
      (campaign.pending ? ' · ' + campaign.pending + ' pendentes' : '') + '.</p>' +
      campaign.variants.map(variant => '<details class="workbench-disclosure"><summary>' + esc(variant.label) + '</summary>' +
        (variant.attempts.length ? variant.attempts.map(run => '<section class="task-attempt">' +
          '<h4>Tentativa ' + run.attempt + ' · ' + displayNumber(run.score, '%') + '</h4>' +
          '<p class="workbench-meta">' + (run.startedAt ? dateFormat.format(new Date(run.startedAt)) + ' · ' : '') +
          esc(displayMoney(run.costUsd)) + ' estimados pelo consumo registrado' +
          (run.reason ? ' · ' + esc(({ timeout: 'tempo limite', provider_error: 'falha do provedor',
            runner_unavailable: 'executor indisponível', tool_use: 'uso de ferramentas' })[run.reason] ?? run.reason) : '') + '</p>' +
          runDetails({ ...run, priceUrl: campaign.priceUrl }) + '</section>').join('') : '<p>Tentativas pendentes.</p>') +
        '</details>').join('') + '</details>';
  }

  function renderRowAnalysis(benchmark, rows) {
    const { eligible, measured, observedLeader, frontier, pairs } = analyzeRows(benchmark, rows);
    const names = configs => configs.map(row => modelLink(row.modelId) + ' · ' + esc(efforts[row.effort] ?? row.effort));
    const summary = benchmark.nature === 'campaign' && measured >= 2 ?
      (observedLeader.length === measured ? 'Empate na amostra. ' : 'Diferenças observadas na amostra. ') +
        'As repetições cobrem dois casos por configuração.' : '';
    const formattedDelta = (value, format) => Number.isFinite(value) ? (value > 0 ? '+' : '') + format(value) : 'N/D';
    const best = benchmark.nature === 'direct' && measured >= 2 ? '<p class="workbench-meta task-result-summary">' +
      'Maior nota observada no recorte · ' + names(observedLeader).join(', ') + ' · ' +
      esc(displayNumber(observedLeader[0].score, benchmark.unit)) + '</p>' : '';
    return (summary ? '<p class="workbench-meta task-result-summary">' + esc(summary) + '</p>' : '') + best +
      (pairs.length ? '<details class="workbench-disclosure"><summary>Medium × High por modelo</summary>' +
        '<div class="workbench-grid">' + pairs.map(pair => '<article class="workbench-card"><h4>' + modelLink(pair.modelId) + '</h4>' +
          '<dl class="workbench-values">' + [pair.medium, pair.high].map(row => '<div><dt>' + efforts[row.effort] +
          '</dt><dd>' + esc(displayNumber(row.score, benchmark.unit)) +
          (benchmark.cost ? ' · ' + esc(displayMoney(row.costUsd)) : '') + '</dd></div>').join('') +
          '<div><dt>Variação High − Medium' + (benchmark.unit === '%' ? ' (p.p.)' : '') +
          '</dt><dd>' + esc(formattedDelta(pair.scoreDelta, value => displayNumber(value))) +
          (benchmark.cost ? ' · ' + esc(formattedDelta(pair.costDelta, displayMoney)) : '') +
          '</dd></div></dl></article>').join('') + '</div></details>' : '') +
      (eligible >= 2 ? '<details class="workbench-disclosure"><summary>Fronteira de Pareto · ' + frontier.length + ' de ' + eligible + '</summary>' +
        '<p class="workbench-meta">Configurações do recorte filtrado com nota e custo comparáveis. Cada opção supera as alternativas em algum eixo ou empata nos dois.</p>' +
        '<ul class="task-run-checks">' + frontier.map(row => '<li>' + names([row])[0] + ' · ' +
          esc(displayNumber(row.score, benchmark.unit)) + ' · ' + esc(displayMoney(row.costUsd)) + '</li>').join('') +
        '</ul></details>' : '');
  }

  function card(benchmark, row, selected) {
    const model = models.get(row.modelId);
    const name = modelName(row.modelId);
    const effort = efforts[row.effort] ?? row.effort;
    return '<article class="workbench-card task-result"><div><h3>' + modelLink(row.modelId) + '</h3>' +
      '<p class="workbench-meta">' + esc([model?.providerName ?? model?.provider, effort].filter(Boolean).join(' · ')) + '</p>' +
      (row.status === 'preliminary' ? '<p class="task-preliminary">Resultado preliminar</p>' : '') + '</div>' +
      '<dl class="workbench-values">' + statistics(benchmark, row).map(([label, value]) =>
        '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>').join('') + '</dl>' +
      (row.campaign ? campaignDetails(row.campaign) : row.audit ? runDetails(row.audit) : '') +
      '<div class="workbench-actions task-result-actions">' +
      sourceLink(row.sourceUrl ?? benchmark.source.url, row.campaign ? 'Registro das tentativas' : row.audit ? 'Registro da rodada' :
        row.sourceUrl ? 'Fonte da configuração' : 'Fonte da avaliação') +
      '<button type="button" class="workbench-button" data-task-pick="' +
      esc(row.modelId) + '" data-task-row-effort="' + esc(row.effort) + '" aria-pressed="' + selected +
      '" aria-label="' + esc((selected ? 'Remover ' : 'Selecionar ') + name + ' · ' + effort) + '">' +
      (selected ? 'Selecionado' : 'Selecionar') + '</button></div></article>';
  }

  function render(params = new URLSearchParams()) {
    const el = document.getElementById('taskComparisonContainer');
    if (!el) return;
    let task = tasks.find(item => item.id === params.get('task')) ?? tasks[0];
    const chosen = new Set((params.get('models') ?? '').split(',').filter(id => models.has(id)));
    function pickBenchmark(task, requested) {
      const id = task.benchmarks.includes(requested) ? requested :
        task.benchmarks.find(id => benchmarks.get(id).rows.some(row => chosen.has(row.modelId))) ?? task.benchmarks[0];
      return benchmarks.get(id);
    }
    let benchmark = pickBenchmark(task, params.get('bench'));
    let selectedOnly = chosen.size > 0 && params.get('scope') !== 'all';
    let limit = pageSize;
    el.innerHTML = '<section class="workbench-panel task-filters" aria-label="Filtros por tarefa">' +
      '<div class="workbench-actions" role="group" aria-label="Tarefa">' + tasks.map(item =>
        '<button type="button" class="workbench-button" data-task-id="' + item.id + '">' + item.label + '</button>').join('') + '</div>' +
      '<div class="workbench-controls"><label class="workbench-wide">Avaliação<select id="taskBenchmark"></select></label>' +
      '<label>Esforço<select id="taskEffort"></select></label>' +
      '<label id="taskBudgetField">Até US$ por tarefa<input id="taskBudget" type="text" inputmode="decimal" placeholder="Ex.: 1,50" aria-describedby="taskBudgetError"></label>' +
      '</div>' +
      '<p class="workbench-meta task-preliminary" id="taskBudgetError" role="status"></p>' +
      '<details class="workbench-disclosure task-advanced" id="taskAdvanced"><summary id="taskAdvancedSummary">Busca e ordenação</summary>' +
      '<div class="workbench-controls"><label>Ordenar por<select id="taskOrder"></select></label>' +
      '<label class="workbench-wide">Buscar modelo<input id="taskQuery" type="search" placeholder="Nome, provedor ou ID"></label>' +
      '<label class="workbench-check" id="taskPreliminaryField"><input id="taskPreliminary" type="checkbox"> Incluir preliminares</label>' +
      '</div></details></section>' +
      '<section class="workbench-panel task-evidence" aria-labelledby="taskEvidenceTitle">' +
      '<div class="workbench-toolbar"><h3 id="taskEvidenceTitle"></h3><span id="taskEvidenceType" class="task-evidence-type"></span></div>' +
      '<div class="workbench-actions task-source-actions" id="taskEvidenceLinks"></div>' +
      '<details class="workbench-disclosure task-evidence-details" id="taskEvidenceDetails"><summary>O que esta avaliação mede</summary>' +
      '<p id="taskEvidenceDescription"></p></details></section>' +
      '<div class="workbench-compare-bar" id="taskSelection" hidden><div class="workbench-actions" id="taskSelections"></div>' +
      '<div class="workbench-toolbar"><span class="workbench-meta" id="taskSelectedCount"></span><div class="workbench-actions">' +
      '<button type="button" class="workbench-button" id="taskOnlySelected">Ver selecionados</button>' +
      '<button type="button" class="workbench-button" id="taskClearSelected">Limpar seleção</button></div></div>' +
      '<p class="workbench-meta" id="taskMissingSelected"></p></div>' +
      '<div class="workbench-toolbar"><p class="workbench-meta" id="taskCount" role="status"></p>' +
      '<div class="workbench-actions"><button type="button" id="taskReset" class="workbench-button">Limpar filtros</button>' +
      '<button type="button" id="taskShare" class="workbench-button">Copiar link</button></div></div>' +
      '<p id="taskShareStatus" class="workbench-meta" role="status"></p>' +
      '<section class="task-analysis" id="taskAnalysis" aria-label="Análise do recorte"></section>' +
      '<div class="workbench-grid task-results" id="taskResults"></div>' +
      '<div class="workbench-toolbar"><button type="button" id="taskMore" class="workbench-button" hidden>Mostrar mais resultados</button></div>' +
      '<details class="workbench-panel workbench-disclosure" id="taskExport"><summary>Exportar recorte</summary><div class="workbench-actions">' +
      '<button type="button" class="workbench-button" data-task-export="csv">CSV</button>' +
      '<button type="button" class="workbench-button" data-task-export="json">JSON</button>' +
      '<button type="button" class="workbench-button" data-task-export="md">Markdown</button></div></details>' +
      '<details class="workbench-panel workbench-disclosure" id="taskMatrix"><summary>Cobertura por modelo e tarefa</summary>' +
      '<p class="workbench-meta">Cada coluna mostra a nota da avaliação indicada, quando disponível. O link na célula abre as evidências do modelo. As escalas variam por coluna.</p>' +
      '<div id="taskMatrixRows"></div><button type="button" class="workbench-button" id="taskMatrixMore" hidden>Mostrar mais modelos</button></details>' +
      '<details class="workbench-panel workbench-disclosure" id="taskTeam"><summary>Projetar custo de uma equipe</summary>' +
      '<p class="workbench-meta">Cenário por recorte. Use os custos unitários da avaliação para projetar o volume de cada papel. Compare a disponibilidade na <a href="#platforms">plataforma</a> ou no <a href="#go-current">OpenCode Go</a>.</p>' +
      '<div id="taskTeamInputs" class="workbench-grid"></div><output id="taskTeamTotal" class="workbench-meta" aria-live="polite"></output></details>' +
      '<details class="content-box nov-section workbench-disclosure"><summary>Como ler os resultados</summary>' +
      '<ul><li>Medium e High preservam o rótulo de esforço da fonte. Um resultado agregado cobre o modelo e um esforço sem equivalência preserva a configuração publicada.</li>' +
      '<li>N/D indica dado indisponível nesta coleta. A posição publicada pode aparecer mesmo quando o score não foi coletado.</li>' +
      '<li>O orçamento usa o custo da avaliação selecionada. A média do índice AA tem finalidade de referência e fica fora do orçamento de uma suíte específica.</li>' +
      '<li>Compare scores dentro da mesma avaliação. Consulte a fonte para critérios, intervalos e amostra.</li></ul></details>';

    const get = id => el.querySelector('#' + id);
    const benchmarkInput = get('taskBenchmark');
    const effortInput = get('taskEffort');
    const orderInput = get('taskOrder');
    const queryInput = get('taskQuery');
    const costInput = get('taskBudget');
    const includePreliminary = get('taskPreliminary');
    const resultsEl = get('taskResults');
    const taskButtons = [...el.querySelectorAll('[data-task-id]')];
    let filteredRows = [];
    let matrixLimit = pageSize;
    queryInput.value = params.get('q') ?? '';
    costInput.value = params.get('budget') ?? '';
    includePreliminary.checked = params.get('preliminary') === '1';
    get('taskAdvanced').open = !root.matchMedia('(max-width: 560px)').matches;
    get('taskMatrix').open = params.get('matrix') === '1';

    function currentHash() {
      const state = new URLSearchParams({ task: task.id, bench: benchmark.id, effort: effortInput.value, order: orderInput.value });
      if (queryInput.value.trim()) state.set('q', queryInput.value.trim());
      if (!costInput.disabled && costInput.value.trim() && Number.isFinite(readBudget(costInput.value))) {
        state.set('budget', String(readBudget(costInput.value)));
      }
      if (chosen.size) {
        state.set('models', [...chosen].join(','));
        if (!selectedOnly) state.set('scope', 'all');
      }
      if (!includePreliminary.disabled && includePreliminary.checked) state.set('preliminary', '1');
      if (get('taskMatrix').open) state.set('matrix', '1');
      return route + '?' + state;
    }

    function configure(effort, order) {
      taskButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.taskId === task.id)));
      benchmarkInput.innerHTML = options(task.benchmarks.map(id => [id, benchmarks.get(id).label]));
      benchmarkInput.value = benchmark.id;
      const available = new Set(benchmark.rows.map(row => row.effort));
      if (available.has('medium') || available.has('high')) available.add('medium-high');
      effortInput.innerHTML = options([['all', 'Todos os publicados'], ...Object.entries(efforts).filter(([id]) => available.has(id))]);
      const preferredEffort = benchmark.defaultEffort === 'medium-high' && selectedOnly &&
        !benchmark.rows.some(row => chosen.has(row.modelId) && ['medium', 'high'].includes(row.effort))
        ? 'all' : benchmark.defaultEffort ?? 'all';
      effortInput.value = available.has(effort) || effort === 'all' ? effort : preferredEffort;
      const modelOrder = ['model', 'Modelo e esforço'];
      const measuredOrders = [...(benchmark.measure ? [['quality', 'Desempenho observado']] : []),
        ...(benchmark.cost ? [['cost', 'Menor custo']] : [])];
      const orders = benchmark.nature === 'campaign' ? [modelOrder, ...measuredOrders] : [...measuredOrders, modelOrder];
      orderInput.innerHTML = options(orders);
      orderInput.value = orders.some(([id]) => id === order) ? order : orders[0][0];
      costInput.disabled = !benchmark.cost;
      costInput.parentElement.firstChild.textContent = benchmark.nature === 'campaign' ? 'Custo mediano sem cache até US$' :
        benchmark.nature === 'practical' ? 'Até US$ estimados por rodada' : 'Até US$ por tarefa';
      get('taskBudgetField').hidden = costInput.disabled;
      includePreliminary.disabled = !benchmark.rows.some(row => row.status === 'preliminary');
      get('taskPreliminaryField').hidden = includePreliminary.disabled;
      get('taskEvidenceTitle').textContent = benchmark.label;
      get('taskEvidenceType').textContent = evidence[benchmark.nature];
      get('taskEvidenceDetails').open = ['descriptive', 'indirect'].includes(benchmark.nature);
      get('taskEvidenceDescription').textContent = benchmark.description +
        (benchmark.cost ? '' : ' Custo por tarefa indisponível nesta coleta.');
      get('taskEvidenceLinks').innerHTML = sourceLink(benchmark.source.url, benchmark.source.name) +
        (benchmark.method ? sourceLink(benchmark.method, 'Metodologia') : '') +
        (benchmark.technicalSource ? sourceLink(benchmark.technicalSource, 'Especificação técnica') : '') +
        '<span class="workbench-meta">' + (benchmark.version ? esc('Versão ' + benchmark.version + ' · ') : '') +
        dateFormat.format(new Date(benchmark.source.date)) + '</span>';
    }

    function renderCoverage() {
      const effort = effortInput.value;
      const modelFilter = selectedOnly ? chosen : null;
      const entries = coverageMatrix(effort, modelFilter);
      const columns = tasks.map(item => {
        const evaluation = item === task ? benchmark : benchmarks.get(item.benchmarks[0]);
        const byModel = new Map();
        for (const row of filterRows(evaluation.id, { effort, models: modelFilter, order: 'model' })) {
          if (!Number.isFinite(row.score)) continue;
          if (!byModel.has(row.modelId)) byModel.set(row.modelId, []);
          byModel.get(row.modelId).push(row);
        }
        return { item, evaluation, byModel };
      });
      get('taskMatrixRows').innerHTML = entries.length ? '<div class="table-responsive task-coverage-table" tabindex="0" role="region" aria-label="Matriz de evidências">' +
        '<table class="data-table"><caption>' + Math.min(matrixLimit, entries.length) + ' de ' + entries.length + ' modelos</caption>' +
        '<thead><tr><th scope="col">Modelo</th>' + columns.map(({ item, evaluation }) => '<th scope="col">' +
          esc(item.label) + '<small>' + esc(evaluation.label) + '</small></th>').join('') +
        '</tr></thead><tbody>' + entries.slice(0, matrixLimit).map(({ modelId, cells }) =>
          '<tr><th scope="row">' + modelLink(modelId) + '</th>' + columns.map(({ item, evaluation, byModel }) => {
            const cell = cells.get(item.id);
            if (!cell) return '<td>—</td>';
            const readings = byModel.get(modelId) ?? [];
            const bench = cell.has(evaluation.id) ? evaluation.id : [...cell].find(([, measured]) => measured)?.[0] ?? [...cell.keys()][0];
            const href = route + '?' + new URLSearchParams({ task: item.id, bench, effort, models: modelId, order: 'model' });
            const metrics = readings.map(row => (efforts[row.effort] ?? row.effort) + ' ' + displayNumber(row.score, evaluation.unit)).join(' · ');
            return '<td class="' + (metrics ? 'ranking-valued-cell' : '') + '"><a href="' + esc(href) + '" aria-label="' +
              esc(modelName(modelId) + ' · ' + item.label + ' · ' + cell.size + ' avaliações' + (metrics ? ' · ' + metrics : '')) + '">' +
              esc(metrics || (cell.size + (cell.size === 1 ? ' avaliação' : ' avaliações'))) + '</a></td>';
          }).join('') + '</tr>').join('') + '</tbody></table></div>' : '<p class="workbench-meta">Sem cobertura para este esforço.</p>';
      get('taskMatrixMore').hidden = entries.length <= matrixLimit;
    }

    function updateTeamTotal() {
      const inputs = [...get('taskTeamInputs').querySelectorAll('article')];
      const assignments = inputs.flatMap(card => {
        const value = card.querySelector('select').value;
        const countInput = card.querySelector('input');
        if (!value) return [];
        const [modelId, effort] = value.split(':');
        return [{ role: card.dataset.role, modelId, effort, count: countInput.validity.valid ? countInput.valueAsNumber : NaN }];
      });
      const plan = projectTeam(benchmark, assignments);
      inputs.forEach(card => {
        const role = plan.roles.find(item => item.role === card.dataset.role);
        card.querySelector('output').textContent = role ? displayMoney(role.cost) : '—';
      });
      get('taskTeamTotal').textContent = plan.totalUsd == null ?
        'Escolha configurações com custo e informe quantidades inteiras.' :
        'Total projetado para ' + plan.roles.length + ' papel(is): ' + displayMoney(plan.totalUsd) + '. Base: ' + benchmark.cost + '.';
    }

    function renderTeam() {
      const container = get('taskTeamInputs');
      const available = filteredRows.filter(row => Number.isFinite(row.costUsd) && row.status !== 'preliminary');
      const last = [...container.querySelectorAll('article')].map(item => [item.querySelector('select').value, item.querySelector('input').value]);
      const choices = options([['', 'Escolha uma configuração'], ...available.map(row => [
        row.modelId + ':' + row.effort, modelName(row.modelId) + ' · ' + (efforts[row.effort] ?? row.effort) + ' · ' + displayMoney(row.costUsd)
      ])]);
      container.innerHTML = ['Planejamento', 'Execução', 'Revisão'].map(role => '<article class="workbench-card" data-role="' + role +
        '"><h4>' + role + '</h4><div class="workbench-controls"><label class="workbench-wide">Modelo e esforço<select>' + choices +
        '</select></label><label>Quantidade<input type="number" min="1" max="100000" step="1" value="1" required></label>' +
        '</div><output class="workbench-meta"></output></article>').join('');
      [...container.querySelectorAll('article')].forEach((item, i) => {
        if (!last[i]) return;
        const select = item.querySelector('select');
        if ([...select.options].some(option => option.value === last[i][0])) select.value = last[i][0];
        item.querySelector('input').value = last[i][1];
      });
      updateTeamTotal();
    }

    function exportRows(format) {
      const method = benchmark.method ? new URL(benchmark.method, root.location.href).href : null;
      const sourceUrl = new URL(benchmark.source.url, root.location.href).href;
      const filters = new URLSearchParams(currentHash().split('?')[1]);
      const meta = { task: task.label, evaluation: benchmark.label, version: benchmark.version ?? null,
        evidence: evidence[benchmark.nature], measure: benchmark.measure, unit: benchmark.unit ?? '', cost: benchmark.cost ?? null,
        date: benchmark.source.date, source: sourceUrl, method, filters: Object.fromEntries(filters) };
      const rows = filteredRows.map(row => ({ ...row, modelName: modelName(row.modelId), effortLabel: efforts[row.effort] ?? row.effort,
        resultStatus: resultStatus(row), score: row.score ?? null, costUsd: row.costUsd ?? null,
        sourceUrl: new URL(row.sourceUrl ?? sourceUrl, root.location.href).href }));
      const headers = ['Modelo', 'ID', 'Esforço', 'Situação', 'Posição publicada', 'Métrica', 'Unidade', 'Pontuação', 'Tipo de custo', 'USD',
        'Avaliação', 'Versão', 'Evidência', 'Data', 'Fonte', 'Metodologia', 'Filtros'];
      const values = rows.map(row => [row.modelName, row.modelId, row.effortLabel, row.resultStatus, row.sourceRank, meta.measure, meta.unit,
        row.score, meta.cost, row.costUsd, meta.evaluation, meta.version, meta.evidence, meta.date, row.sourceUrl, method, filters.toString()]);
      const csv = value => '"' + String(value ?? 'N/D').replace(/^[=+@\t\r]|^-(?!\d)/, match => "'" + match).replace(/"/g, '""') + '"';
      const md = value => String(value ?? 'N/D').replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/[\r\n]+/g, ' ');
      const content = format === 'json' ? JSON.stringify({ ...meta, rows }, null, 2) + '\n' :
        format === 'csv' ? '\ufeff' + [headers, ...values].map(row => row.map(csv).join(',')).join('\r\n') + '\r\n' :
          [headers, headers.map(() => '---'), ...values].map(row => '| ' + row.map(md).join(' | ') + ' |').join('\n') + '\n';
      const mime = { json: 'application/json', csv: 'text/csv', md: 'text/markdown' };
      const url = root.URL.createObjectURL(new Blob([content], { type: mime[format] + ';charset=utf-8' }));
      const download = document.createElement('a');
      download.href = url;
      download.download = benchmark.id + '.' + format;
      download.click();
      root.setTimeout(() => root.URL.revokeObjectURL(url), 1000);
    }

    function refresh(replaceUrl = true) {
      const maxCost = costInput.disabled ? null : readBudget(costInput.value);
      const valid = maxCost == null || Number.isFinite(maxCost);
      costInput.setAttribute('aria-invalid', String(!valid));
      get('taskBudgetError').textContent = valid ? '' : 'Informe um valor não negativo, por exemplo 1,50.';
      const advancedCount = Number(Boolean(queryInput.value.trim())) + Number(orderInput.selectedIndex > 0) +
        Number(!includePreliminary.disabled && includePreliminary.checked);
      get('taskAdvancedSummary').textContent = 'Busca e ordenação' + (advancedCount ? ' · ' + advancedCount + ' em uso' : '');
      const rows = filteredRows = filterRows(benchmark.id, {
        effort: effortInput.value, order: orderInput.value, query: queryInput.value,
        maxCost: valid ? maxCost : null, preliminary: includePreliminary.checked,
        models: selectedOnly ? chosen : null
      });
      const visible = rows.slice(0, limit);
      const costTotal = rows.filter(row => Number.isFinite(row.costUsd)).length;
      get('taskCount').textContent = rows.length ?
        'Exibindo ' + visible.length + ' de ' + rows.length + (rows.length === 1 ? ' resultado' : ' resultados') +
        (benchmark.cost ? ' · ' + costTotal + ' com custo da avaliação' : '') : 'Nenhum resultado';
      resultsEl.innerHTML = visible.length ? visible.map(row => card(benchmark, row, chosen.has(row.modelId))).join('') :
        '<p class="workbench-empty">' + (selectedOnly ?
          'A seleção não tem dados para este recorte. Mostre todos os modelos ou mude a avaliação.' :
          'Ajuste o esforço, o orçamento ou a busca para ampliar a consulta.') + '</p>';
      get('taskMore').hidden = rows.length <= limit;
      get('taskAnalysis').innerHTML = renderRowAnalysis(benchmark, rows);
      get('taskExport').hidden = !rows.length;
      if (get('taskMatrix').open) renderCoverage();
      get('taskTeam').hidden = !benchmark.cost;
      if (get('taskTeam').open && benchmark.cost) renderTeam();
      get('taskSelection').hidden = chosen.size === 0;
      get('taskSelectedCount').textContent = chosen.size + (chosen.size === 1 ? ' modelo selecionado' : ' modelos selecionados');
      get('taskOnlySelected').textContent = selectedOnly ? 'Mostrar todos' : 'Ver selecionados';
      get('taskOnlySelected').setAttribute('aria-pressed', String(selectedOnly));
      const covered = new Set(rows.map(row => row.modelId));
      const missing = selectedOnly ? [...chosen].filter(id => !covered.has(id)).map(modelName) : [];
      get('taskMissingSelected').textContent = missing.length ? 'Sem resultado neste recorte: ' + missing.join(', ') : '';
      get('taskSelections').innerHTML = [...chosen].map(id =>
        '<button type="button" class="workbench-button" data-task-remove="' + esc(id) +
        '" aria-label="Remover ' + esc(modelName(id)) + '">' + esc(modelName(id)) + ' ×</button>').join('');
      if (replaceUrl) {
        root.history.replaceState(root.history.state, '', currentHash());
        get('taskShareStatus').textContent = '';
      }
    }

    function resetResultPage() {
      limit = pageSize;
      refresh();
    }

    taskButtons.forEach(button => button.addEventListener('click', () => {
      if (button.dataset.taskId === task.id) return;
      task = tasks.find(item => item.id === button.dataset.taskId);
      benchmark = pickBenchmark(task);
      costInput.value = '';
      configure();
      resetResultPage();
    }));
    benchmarkInput.addEventListener('change', () => {
      benchmark = benchmarks.get(benchmarkInput.value);
      costInput.value = '';
      configure();
      resetResultPage();
    });
    [effortInput, orderInput, queryInput, costInput, includePreliminary].forEach(input =>
      input.addEventListener('input', resetResultPage));
    get('taskMatrix').addEventListener('toggle', () => {
      if (get('taskMatrix').open) renderCoverage();
    });
    get('taskMatrixMore').addEventListener('click', () => { matrixLimit += pageSize; renderCoverage(); });
    get('taskTeam').addEventListener('toggle', () => { if (get('taskTeam').open) renderTeam(); });
    get('taskTeamInputs').addEventListener('input', updateTeamTotal);
    get('taskExport').addEventListener('click', event => {
      const button = event.target.closest('[data-task-export]');
      if (button) exportRows(button.dataset.taskExport);
    });
    get('taskMore').addEventListener('click', () => {
      const firstNew = limit;
      limit += pageSize;
      refresh(false);
      resultsEl.querySelectorAll('article h3 a')[firstNew]?.focus();
    });
    get('taskReset').addEventListener('click', () => {
      queryInput.value = '';
      costInput.value = '';
      includePreliminary.checked = false;
      selectedOnly = false;
      configure();
      resetResultPage();
      get('taskAdvanced').open = true;
      queryInput.focus();
    });
    get('taskOnlySelected').addEventListener('click', () => {
      selectedOnly = !selectedOnly;
      resetResultPage();
    });
    get('taskClearSelected').addEventListener('click', () => {
      chosen.clear();
      selectedOnly = false;
      resetResultPage();
      benchmarkInput.focus();
    });
    get('taskShare').addEventListener('click', async () => {
      const url = new URL(currentHash(), root.location.href);
      try {
        await root.navigator.clipboard.writeText(url.href);
        get('taskShareStatus').textContent = 'Link copiado.';
      } catch {
        root.history.replaceState(root.history.state, '', url);
        get('taskShareStatus').textContent = 'O link está disponível na barra de endereço.';
      }
    });
    el.onclick = event => {
      const pick = event.target.closest('[data-task-pick], [data-task-remove]');
      if (!pick || !el.contains(pick)) return;
      const id = pick.dataset.taskPick ?? pick.dataset.taskRemove;
      if (chosen.has(id)) chosen.delete(id);
      else chosen.add(id);
      if (!chosen.size) selectedOnly = false;
      refresh();
      const replacement = [...resultsEl.querySelectorAll('[data-task-pick]')].find(button =>
        button.dataset.taskPick === id && button.dataset.taskRowEffort === pick.dataset.taskRowEffort);
      (replacement ?? get('taskSelections').querySelector('button') ?? benchmarkInput).focus();
    };
    configure(params.get('effort'), params.get('order'));
    refresh(false);
  }

  function renderModelEvidence(container, modelId) {
    const target = container?.querySelector('[data-model-task-evidence]');
    if (!target) return;
    const items = tasks.map(task => ({
      task, candidates: task.benchmarks.filter(id => benchmarks.get(id).rows.some(row => row.modelId === modelId))
    })).filter(item => item.candidates.length);
    if (!items.length) return;
    target.innerHTML = '<section class="workbench-panel task-model-evidence" aria-label="Avaliações por tarefa">' +
      '<h3>Avaliações por tarefa</h3><nav class="workbench-actions" aria-label="Tarefas com evidência">' +
      items.map(({ task, candidates }) => '<a class="workbench-button" href="' + route + '?' +
        esc(new URLSearchParams({ task: task.id, bench: candidates[0], models: modelId, effort: 'all' }).toString()) + '">' +
        esc(task.label) + ' · ' + candidates.length + '</a>').join('') + '<a class="workbench-button" href="#rankings?models=' +
        encodeURIComponent(modelId) + '&amp;effort=all">Centro de rankings</a></nav></section>';
  }

  root.TaskComparisonsView = { render, renderModelEvidence };
})(window);
