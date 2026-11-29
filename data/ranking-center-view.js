/* Centro de rankings. As análises derivam do domínio e do recorte selecionado. */
(function (root) {
  'use strict';

  const center = root.RankingCenter;
  const route = '#rankings';
  const pageSize = 12;
  const screens = [['ranking','Rankings'],['profiles','Perfis e pesos'],['cost','Custos e equipes'],
    ['switch','Aumentar esforço ou trocar'],['coverage','Cobertura']];
  const number = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 4 });
  const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'USD', maximumFractionDigits: 4 });
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const num = (value, unit = '') => Number.isFinite(value) ? number.format(value) + unit : 'N/D';
  const money = value => Number.isFinite(value) ? currency.format(value) : 'N/D';
  const costText = (heading, value) => value == null ? '' : '<div><dt>' + esc(heading) + '</dt><dd>' + esc(value) + '</dd></div>';
  const badge = (value, label) => '<span class="ranking-status ranking-status-' + esc(value) + '">' + esc(label) + '</span>';
  const model = id => '<a href="#model/' + encodeURIComponent(id) + '">' + esc(center.name(id)) + '</a>';
  const external = (url, label) => '<a href="' + esc(url) + '"' +
    (url.startsWith('#') ? '' : ' target="_blank" rel="noopener noreferrer"') + '>' + esc(label) + '</a>';
  const href = params => route + '?' + new URLSearchParams(params);
  const option = (id, label, chosen) => '<option value="' + esc(id) + '"' + (id === chosen ? ' selected' : '') + '>' + esc(label) + '</option>';
  const options = (pairs, chosen) => pairs.map(([id,label]) => option(id,label,chosen)).join('');
  const dropdown = (name, label, pairs, chosen, extra = '') => '<label class="' + extra +
    '">' + esc(label) + '<select name="' + name + '">' + options(pairs, chosen) + '</select></label>';
  const field = (name, label, value = '', type = 'text', attributes = '') => '<label>' + esc(label) +
    '<input name="' + name + '" type="' + type + '" value="' + esc(value) + '" ' + attributes + '></label>';
  const optional = (label, pairs) => [['',label], ...pairs];
  const effortOptions = [['all','Todos os publicados'], ...Object.entries(center.efforts)];
  const categoryLabel = category => category.label;
  const modelChoices = [...center.models.values()].sort((a,b) => a.name.localeCompare(b.name,'pt-BR')).map(item => [item.id,item.name]);
  const modeName = { score: 'Pontuação', cost: 'Custo da avaliação', successCost: 'Custo estimado por sucesso',
    time: 'Tempo por tarefa', speed: 'Velocidade de saída', pareto: 'Fronteira de Pareto' };
  const optionTypes = { numeric: ['cost','minPrice','maxPrice','speed','score','context','vram','ram','minCoverage','minParams','maxParams','kv'],
    text: ['provider','platform','plan','period','status','modality','license','quantization','evidence','since','architecture'] };
  const presets = new Map(center.profiles.map(profile => [profile.id, profile]));
  const defaultCategory = 'geral';
  const reportName = 'centro-rankings';
  const charts = [['bars','Barras'],['scatter','Custo × qualidade'],['speed','Custo × velocidade'],
    ['effort','Medium × High'],['curve','Curva por esforço']];
  const local = url => new URL(url, root.location.href).href;
  const textNumber = key => ({
    cost:'USD máx./tarefa',minPrice:'Tarifa mín. de entrada (USD/1M)',maxPrice:'Tarifa máx. de entrada (USD/1M)',
    speed:'Velocidade mín. (tok/s)',score:'Nota mínima',context:'Contexto mín. (tokens)',vram:'VRAM máx. (GB)',
    ram:'RAM máx. documentada (GB)',minCoverage:'Cobertura mín. (%)',minParams:'Parâmetros totais mín. (B)',
    maxParams:'Parâmetros totais máx. (B)',kv:'KV cache máx. documentado (GB)'
  })[key];

  function decimals(value) {
    const text = String(value ?? '').trim();
    if (!text) return null;
    return /^(?:\d+(?:[,.]\d+)?|[,.]\d+)$/.test(text) ? Number(text.replace(',', '.')) : NaN;
  }

  function paramsFor(screen, source = {}) {
    return href({ view: screen, ...source });
  }

  function header(active) {
    return '<nav class="workbench-actions ranking-nav" aria-label="Áreas do centro de rankings">' +
      screens.map(([id,label]) => '<a class="workbench-button" href="' + paramsFor(id) + '"' +
        (id === active ? ' aria-current="page"' : '') + '>' + esc(label) + '</a>').join('') + '</nav>';
  }

  function readOptions(form) {
    const filter = { effort: form.elements.effort.value, query: form.elements.q.value, metric: form.elements.metric.value,
      open: form.elements.open.checked, preliminary: form.elements.preliminary.checked };
    optionTypes.text.forEach(key => { filter[key] = form.elements[key].value; });
    optionTypes.numeric.forEach(key => { filter[key] = decimals(form.elements[key].value); });
    filter.families = new Set(form.elements.families.value.split(',').filter(Boolean));
    return filter;
  }

  function rankFilters(state, category) {
    const providers = center.providers.map(label => [label,label]);
    const statuses = [...new Set([...center.models.values()].map(item => item.status).filter(Boolean))].sort()
      .map(id => [id, ({ released:'Lançado', active:'Ativo', stable:'Estável', preview:'Preview', provisional:'Provisório',
        legacy:'Legado', superseded:'Substituído', temporary:'Temporário', specialized:'Especializado' })[id] ?? id]);
    return '<div class="workbench-controls ranking-primary">' +
      dropdown('group','Área',center.groups.map(group => [group.id,group.label]),category.group) +
      dropdown('category','Pergunta',[], category.id) +
      dropdown('cohort','Avaliação e versão',[],'','workbench-wide') +
      dropdown('effort','Esforço',effortOptions,state.get('effort') ?? category.effort) +
      dropdown('metric','Ordenar por',[],'') +
      field('q','Buscar por modelo',state.get('q'),'search','placeholder="Nome, ID ou família"') + '</div>' +
      '<details class="workbench-disclosure ranking-details" id="rankAdvanced"><summary>Filtros avançados</summary><div class="workbench-controls">' +
      dropdown('provider','Provedor',optional('Todos',providers),state.get('provider')) +
      dropdown('platform','Plataforma',optional('Todas',[...center.platforms]),state.get('platform') ?? category.scope) +
      dropdown('plan','Plano',optional('Todos',center.plans.map(plan => [plan.id,plan.planName])),state.get('plan')) +
      dropdown('period','Catálogo',optional('Todos',[['current','Novembro'],['historical','Histórico']]),state.get('period')) +
      dropdown('status','Status comercial',optional('Todos',statuses),state.get('status')) +
      dropdown('modality','Modalidade de entrada',optional('Todas',[['image','Visão'],['audio','Áudio'],['video','Vídeo'],['pdf','PDF']]),state.get('modality')) +
      dropdown('evidence','Tipo de evidência',optional('Todos',Object.entries(center.evidence)),state.get('evidence')) +
      field('since','Evidência a partir de',state.get('since'),'date') +
      field('license','Licença',state.get('license'),'search','placeholder="Ex.: Apache"') +
      field('quantization','Quantização documentada',state.get('quantization'),'search','placeholder="Ex.: INT4"') +
      field('architecture','Arquitetura',state.get('architecture'),'search','placeholder="Ex.: MoE"') +
      '<label>Famílias selecionadas<input name="families" type="hidden" value="' + esc(state.get('families')) + '">' +
      '<select id="rankFamilyPick" aria-label="Incluir família">' + options(optional('Incluir família',[...center.families].sort((a,b)=>a[1].localeCompare(b[1],'pt-BR')))) +
      '</select><span class="ranking-family-list" id="rankFamilies"></span></label>' +
      optionTypes.numeric.map(key => field(key,textNumber(key),state.get(key),'text','inputmode="decimal"')).join('') +
      '<label class="workbench-check"><input type="checkbox" name="open"' + (state.has('open') ? ' checked' : '') + '> Pesos abertos</label>' +
      '<label class="workbench-check"><input type="checkbox" name="preliminary"' +
      (state.has('preliminary') ? ' checked' : '') + '> Incluir provisórios</label></div></details>';
  }

  function groupOptions(form, category) {
    const group = center.groups.find(item => item.id === form.elements.group.value);
    form.elements.category.innerHTML = options(group.categories.map(item => [item.id,categoryLabel(item)]), category.id);
    form.elements.category.value = category.id;
  }

  function selectCohorts(form, category, cohortId, effort, metric) {
    const cohorts = center.availableCohorts(category);
    const cohort = cohorts.find(item => item.id === cohortId) ?? cohorts.find(item => item.rows.length) ?? cohorts[0];
    const values = cohorts.map(item => [item.id,item.label + ' · ' + item.version +
      (item.harness ? ' · ' + item.harness : '') + ' (' + item.rows.length + ')']);
    form.elements.cohort.innerHTML = options(values.length ? values : [['','Aguardando evidência']], cohort?.id);
    form.elements.cohort.disabled = !cohort;
    if (!cohort) {
      form.elements.metric.innerHTML = option('score','Pontuação','score');
      form.elements.metric.disabled = true;
      return null;
    }
    const choices = ['score', ...(cohort.costLabel ? ['cost'] : []),
      ...(cohort.rows.some(row => Number.isFinite(row.costPerSuccess)) ? ['successCost'] : []),
      ...(cohort.timeLabel ? ['time'] : []), ...(cohort.rows.some(row => Number.isFinite(row.speed)) ? ['speed'] : []),
      ...(cohort.comparableCost && cohort.direction === 'desc' ? ['pareto'] : [])];
    const order = choices.includes(metric) ? metric : choices.includes(category.metric) ? category.metric : 'score';
    form.elements.metric.innerHTML = options(choices.map(id => [id,modeName[id]]), order);
    form.elements.metric.disabled = choices.length < 2;
    const effortDefault = cohort.rows.some(row => center.rowsForEffort(row, category.effort)) ? category.effort : 'all';
    form.elements.effort.value = effort ?? effortDefault;
    return cohort;
  }

  function coverageStatus(category, cohort, report) {
    const availability = category.scope || report.rows.some(row => row.offer);
    return '<section class="workbench-panel ranking-meta"><h3>' + esc(cohort.label) + '</h3><div class="workbench-actions">' +
      badge(cohort.nature,center.evidence[cohort.nature]) + '<span class="workbench-meta">' + esc(cohort.version) +
      (cohort.harness ? ' · ' + esc(cohort.harness) : '') + '</span></div><p class="workbench-meta">' + esc(cohort.note || '') +
      (category.note ? ' ' + esc(category.note) : '') +
      (category.indirect ? ' A ordenação vale dentro da avaliação. Para esta pergunta, a relação é indireta.' : '') +
      (availability ? ' Disponibilidade vem do catálogo da plataforma. A pontuação e o custo continuam vinculados ao protocolo da avaliação.' : '') +
      '</p><div class="workbench-actions">' + external(cohort.source.url, 'Fonte da avaliação') + external(cohort.method, 'Metodologia') +
      (cohort.detailRoute ? external(cohort.detailRoute + '?bench=' + encodeURIComponent(cohort.id) +
        '&task=' + encodeURIComponent(root.TaskComparisons.tasks.find(item => item.benchmarks.includes(cohort.id))?.id ?? 'programacao'), 'Abrir dados da avaliação') : '') +
      '</div></section>';
  }

  function formatMetric(metric, value, cohort) {
    if (['cost','successCost'].includes(metric)) return money(value);
    return num(value, ({ time:' min', speed:' tok/s' })[metric] ?? cohort.unit);
  }

  function rankCard(row, cohort, selected) {
    const detail = Array.isArray(row.details) ? row.details.map(item => Array.isArray(item) ?
      [item[0],num(item[1],item[2])] : [item.label,item.value]) : [];
    const support = row.offer ? [row.offer.status, row.offer.region, row.offer.notes].filter(Boolean).join(' · ') : '';
    return '<article class="workbench-card ranking-card"><div><h4>' + model(row.modelId) + '</h4><p class="workbench-meta">' +
      esc([center.efforts[row.effort] ?? row.effort, row.evidenceDate].filter(Boolean).join(' · ')) + '</p></div>' +
      '<div class="workbench-actions">' +
      (row.rank ? badge('place','#' + row.rank) : '') +
      (row.frontier ? badge('frontier','Fronteira') : '') +
      (row.status === 'preliminary' ? badge('preliminary','Provisório') : '') +
      (row.evaluationOnly ? badge('historic','Só avaliação') : '') + '</div>' +
      '<dl class="workbench-values">' + costText(cohort.metric, num(row.score,cohort.unit)) +
      (cohort.costLabel ? costText(cohort.costLabel,money(row.costUsd)) : '') +
      (Number.isFinite(row.costPerSuccess) ? costText('USD/sucesso estimado',money(row.costPerSuccess)) : '') +
      (cohort.timeLabel ? costText(cohort.timeLabel,num(row.time,' min')) : '') +
      (Number.isFinite(row.speed) ? costText('Velocidade de saída',num(row.speed,' tok/s')) : '') +
      (row.interval ? costText('Intervalo publicado',row.interval.map(value => num(value,cohort.unit)).join(' a ')) : '') +
      (row.campaign ? costText('Tentativas aprovadas',row.campaign.passed + '/' + row.campaign.available) : '') +
      (row.offer?.offer?.allowance ? center.goPlans.map(plan => Number.isFinite(row.offer.offer.allowance[plan.id]) ?
        costText('Franquia equivalente · ' + plan.name,money(row.offer.offer.allowance[plan.id]) + '/mês por pessoa') : '').join('') : '') +
      detail.map(([label,value]) => costText(label,value)).join('') + '</dl>' +
      (row.campaign ? '<details class="workbench-disclosure"><summary>Critérios e tentativas</summary>' +
        row.campaign.variants.map(variant => '<details class="workbench-disclosure"><summary>' + esc(variant.label) + '</summary>' +
          (variant.attempts.length ? variant.attempts.map(run => '<p class="workbench-meta">Tentativa ' + run.attempt + ' · ' +
            esc(num(run.score,'%') + ' · ' + money(run.costWithoutCacheUsd) + ' sem cache') + '</p>' +
            (run.checks ? '<ul class="ranking-contributions">' + run.checks.map(check => '<li>' +
              esc((check.passed ? 'Passou · ' : 'Falhou · ') + check.label + (check.detail ? ' · ' + check.detail : '')) + '</li>').join('') +
              '</ul>' : '')).join('') : '<p class="workbench-meta">Aguardando tentativa.</p>') + '</details>').join('') + '</details>' : '') +
      (support ? '<p class="workbench-meta">' + esc(support) + '</p>' : '') +
      '<div class="workbench-actions">' + external(row.sourceUrl ?? cohort.source.url,'Fonte da linha') +
      (row.offer?.source ? external(row.offer.source,'Acesso na plataforma') : '') +
      '<button type="button" class="workbench-button" data-rank-pick="' + esc(row.modelId) + '" aria-pressed="' + selected +
      '">' + (selected ? 'Selecionado' : 'Selecionar') + '</button></div></article>';
  }

  function evidenceSummary(rows, cohort, metric) {
    const direct = ['direct','historic','vendor'].includes(cohort.nature);
    const measured = rows.filter(row => Number.isFinite(row.value) && row.status !== 'preliminary');
    if (measured.length < 2 || !direct && cohort.nature !== 'campaign') return '';
    if (cohort.nature === 'campaign') {
      return '<p class="workbench-meta">' + (measured.every(row => row.score === measured[0].score) ?
        'Empate de qualidade na amostra.' : 'Variação observada na amostra.') + ' Consulte os casos e critérios de cada configuração.</p>';
    }
    const annotated = new Set();
    const highlights = [];
    for (const [label, field, ascending] of [
      ['Maior nota observada', 'score', false], ['Menor custo observado', 'costUsd', true],
      ['Menor tempo por tarefa', 'time', true], ['Maior velocidade de saída', 'speed', false]
    ]) {
      if (field === 'score' && cohort.direction === 'asc') continue;
      if (field === 'costUsd' && !cohort.comparableCost) continue;
      const candidates = measured.filter(row => Number.isFinite(row[field])).sort((a,b)=>(ascending ? 1 : -1) * (a[field] - b[field]));
      if (candidates.length < 2) continue;
      const top = candidates[0];
      if (annotated.has(label)) continue;
      annotated.add(label);
      const tied = candidates.filter(row => row[field] === top[field]);
      const uncertainty = field === 'score' && top.interval && candidates.some(row => row !== top && row.interval &&
        row.interval[1] >= top.interval[0] && row.interval[0] <= top.interval[1]);
      const done = field === 'score' ? top.value === top.score ? formatMetric(metric,top.score,cohort) : num(top.score,cohort.unit) :
        field === 'costUsd' ? money(top.costUsd) : field === 'time' ? num(top.time,' min') : num(top.speed,' tok/s');
      highlights.push('<div><dt>' + esc(label) + '</dt><dd>' + tied.slice(0,3).map(row => model(row.modelId) +
        ' · ' + esc(center.efforts[row.effort] ?? row.effort)).join(', ') + (tied.length > 3 ? ' e mais ' + (tied.length - 3) : '') +
        ' · ' + esc(done) + (uncertainty ? '<small>Intervalos publicados se sobrepõem.</small>' : '') + '</dd></div>');
    }
    return highlights.length ? '<dl class="workbench-values ranking-highlights">' + highlights.join('') + '</dl>' : '';
  }

  function figure(rows, cohort, metric, chart) {
    const visible = rows.filter(row => Number.isFinite(row.value) && row.status !== 'preliminary').slice(0, 10);
    if (!visible.length) return '';
    if (chart === 'scatter' || chart === 'speed') {
      const value = chart === 'speed' ? 'speed' : 'score';
      const valueLabel = chart === 'speed' ? 'velocidade da configuração do AA (tok/s)' : 'qualidade da avaliação';
      const unit = chart === 'speed' ? ' tok/s' : cohort.unit;
      const data = rows.filter(row => cohort.comparableCost && Number.isFinite(row[value]) && Number.isFinite(row.costUsd) && row.status !== 'preliminary');
      if (data.length < 2) return '<p class="workbench-meta">São necessários dois pares de custo e ' + valueLabel + ' no mesmo recorte.</p>';
      const maxCost = Math.max(...data.map(row => row.costUsd), 0.0001);
      const low = Math.min(...data.map(row => row[value]));
      const high = Math.max(...data.map(row => row[value]));
      return '<div class="ranking-scatter" role="group" aria-label="Dispersão de custo e ' + valueLabel + '">' +
        data.map(row => '<a href="#model/' + encodeURIComponent(row.modelId) + '" class="' + (chart === 'scatter' && row.frontier ? 'ranking-front-point' : '') +
          '" style="--x:' + (8 + 84 * row.costUsd / maxCost) + '%;--y:' + (8 + 84 * (high === low ? .5 : (row[value]-low)/(high-low))) +
          '%" title="' + esc(center.name(row.modelId) + ' · ' + money(row.costUsd) + ' · ' + num(row[value],unit)) +
          '" aria-label="' + esc(center.name(row.modelId) + ' · ' + money(row.costUsd) + ' · ' + num(row[value],unit)) +
          (chart === 'scatter' && row.frontier ? ' · fronteira' : '') + '"></a>').join('') + '</div><p class="workbench-meta">Eixo horizontal: custo da avaliação. Eixo vertical: ' +
          valueLabel + '.' + (chart === 'scatter' ? ' Pontos destacados: fronteira.' : ' Custo médio da suíte e velocidade de API são métricas distintas.') + '</p>';
    }
    if (chart === 'effort' || chart === 'curve') {
      const byId = new Map();
      for (const row of rows) {
        if (!['none','low','medium','high','xhigh','max'].includes(row.effort) || !Number.isFinite(row.value) || row.status === 'preliminary') continue;
        if (!byId.has(row.modelId)) byId.set(row.modelId,{});
        byId.get(row.modelId)[row.effort] = row;
      }
      if (chart === 'curve') {
        const levels = ['none','low','medium','high','xhigh','max'];
        const ordered = [...byId].filter(([, pair]) => Object.keys(pair).length >= 2).slice(0,12);
        return ordered.length ? '<div class="table-responsive" role="region" tabindex="0" aria-label="Curva por esforço"><table class="data-table">' +
          '<thead><tr><th scope="col">Modelo</th>' + levels.map(id => '<th scope="col">' + esc(center.efforts[id]) +
            '</th>').join('') + '<th scope="col">Trajetória</th></tr></thead><tbody>' + ordered.map(([id, pair]) => '<tr><th scope="row">' + model(id) + '</th>' +
            levels.map(level => '<td class="' + (pair[level] ? 'ranking-valued-cell' : '') + '">' +
              esc(formatMetric(metric,pair[level]?.value,cohort)) + '</td>').join('') + '<td><canvas width="132" height="32" aria-hidden="true" data-ranking-curve="' +
              esc(JSON.stringify(levels.map(level => pair[level]?.value ?? null))) + '"></canvas></td></tr>').join('') + '</tbody></table></div>' :
          '<p class="workbench-meta">Selecione todos os esforços para ver a evolução disponível por modelo.</p>';
      }
      const paired = [...byId].filter(([, pair]) => pair.medium && pair.high).slice(0,12);
      return paired.length ? '<div class="workbench-grid ranking-pairs">' + paired.map(([id,pair]) => {
        const delta = pair.high.value - pair.medium.value;
        return '<article class="workbench-card"><h4>' + model(id) + '</h4><dl class="workbench-values">' +
          costText('Medium',formatMetric(metric,pair.medium.value,cohort)) + costText('High',formatMetric(metric,pair.high.value,cohort)) +
          costText('High − Medium',(delta > 0 ? '+' : '') + formatMetric(metric,delta,cohort)) + '</dl></article>';
      }).join('') + '</div>' : '<p class="workbench-meta">Selecione Medium e High e uma avaliação com pares.</p>';
    }
    const min = Math.min(0, ...visible.map(row => row.value));
    const max = Math.max(...visible.map(row => row.value));
    return '<div class="ranking-bars">' + visible.map(row => '<div class="nov-bar-row"><span>' + model(row.modelId) +
      ' <small>' + esc(center.efforts[row.effort] ?? row.effort) +
      '</small></span><div class="nov-track" aria-hidden="true"><div style="width:' + (max === min ? 0 : 100 * (row.value-min)/(max-min)) +
      '%"></div></div><strong>' + esc(formatMetric(metric,row.value,cohort)) + '</strong></div>').join('') + '</div>';
  }

  function drawCharts(container) {
    for (const canvas of container.querySelectorAll('[data-ranking-curve], [data-ranking-radar]')) {
      const context = canvas.getContext('2d');
      if (!context) continue;
      const color = root.getComputedStyle(container).getPropertyValue('--accent-cyan').trim() || '#0891b2';
      const { width,height } = canvas;
      context.clearRect(0,0,width,height);
      if (canvas.dataset.rankingCurve) {
        const values = JSON.parse(canvas.dataset.rankingCurve);
        const measured = values.filter(Number.isFinite);
        const min = Math.min(...measured), max = Math.max(...measured);
        let previous = false;
        context.beginPath();
        values.forEach((value,i) => {
          if (!Number.isFinite(value)) { previous = false; return; }
          const x = 8 + i * (width - 16) / (values.length - 1);
          const y = height - 5 - (max === min ? .5 : (value-min)/(max-min)) * (height - 10);
          if (previous) context.lineTo(x,y);
          else context.moveTo(x,y);
          context.fillStyle = color;
          context.fillRect(x - 2,y - 2,4,4);
          previous = true;
        });
        context.strokeStyle = color;
        context.lineWidth = 2;
        context.stroke();
      } else {
        const values = JSON.parse(canvas.dataset.rankingRadar);
        for (const reference of [.25,.5,.75,1,0]) {
          context.beginPath();
          values.forEach((value,i) => {
            const angle = i * Math.PI * 2 / values.length - Math.PI / 2;
            const size = (reference || value / 100) * (height - 18) / 2;
            const x = width / 2 + Math.cos(angle) * size;
            const y = height / 2 + Math.sin(angle) * size;
            if (i === 0) context.moveTo(x,y);
            else context.lineTo(x,y);
          });
          context.closePath();
          context.strokeStyle = color;
          context.globalAlpha = reference ? .35 : 1;
          context.stroke();
          if (!reference) { context.fillStyle = color; context.globalAlpha = .25; context.fill(); }
        }
        context.globalAlpha = 1;
      }
    }
  }

  function download(format, base, metadata, values, fields) {
    const headers = fields.map(field => field[1]);
    const delim = format === 'csv' ? ',' : '|';
    const normalize = value => String(value ?? 'N/D').replace(/[\r\n]+/g,' ').replace(/^[=+@\t]|^-(?!\d)/, match => "'" + match);
    const rowText = format === 'csv' ? row => row.map(value => '"' + normalize(value).replace(/"/g,'""') + '"').join(delim) :
      row => '| ' + row.map(value => normalize(value).replace(/\\/g,'\\\\').replace(/\|/g,'\\|')).join(' | ') + ' |';
    const fileRows = values.map(row => fields.map(([key]) => row[key]));
    const content = format === 'json' ? JSON.stringify({ ...metadata, rows: values },null,2) + '\n' :
      (format === 'csv' ? '\ufeff' : '') + [headers, ...(format === 'md' ? [headers.map(() => '---')] : []), ...fileRows].map(rowText).join('\n') + '\n';
    const blob = new Blob([content], { type: ({ csv:'text/csv',json:'application/json',md:'text/markdown' })[format] + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const button = document.createElement('a');
    button.href = url;
    button.download = base + '.' + format;
    button.click();
    root.setTimeout(() => URL.revokeObjectURL(url),1000);
  }

  async function share(params, output) {
    const url = local(params);
    try {
      await root.navigator.clipboard.writeText(url);
      output.textContent = 'Link copiado.';
    } catch {
      root.history.replaceState(root.history.state,'',url);
      output.textContent = 'Link disponível na barra de endereço.';
    }
  }

  function rankings(container, state) {
    let category = center.categories.get(state.get('category')) ?? center.categories.get(defaultCategory);
    const chosen = new Set((state.get('models') ?? '').split(',').filter(id => center.models.has(id)));
    let selectedOnly = chosen.size > 0 && state.get('scope') !== 'all';
    let quota = pageSize;
    let chart = charts.some(([id]) => id === state.get('chart')) ? state.get('chart') : 'bars';
    let cohort, report;
    container.innerHTML = '<form class="workbench-panel" id="rankForm" aria-label="Filtros de ranking">' + rankFilters(state,category) +
      '<div class="workbench-actions ranking-actions"><button class="workbench-button" type="button" id="rankReset">Restaurar filtros</button>' +
      '<button class="workbench-button" type="button" id="rankShare">Copiar link</button></div></form>' +
      '<p class="workbench-meta" role="status" id="rankFormStatus"></p><div id="rankMethod"></div>' +
      '<section class="workbench-panel" id="rankSelected" hidden aria-label="Modelos selecionados"></section>' +
      '<p class="workbench-meta" role="status" id="rankCount"></p><div id="rankHighlights"></div>' +
      '<div class="workbench-grid ranking-card-grid" id="rankRows"></div>' +
      '<button class="workbench-button" id="rankMore" type="button" hidden>Mostrar mais configurações</button>' +
      '<details class="workbench-panel workbench-disclosure" id="rankCharts"><summary>Visualizações do recorte</summary>' +
      '<div class="workbench-actions" role="group" aria-label="Tipo de gráfico">' +
      charts.map(([id,label]) =>
        '<button class="workbench-button" type="button" data-rank-chart="' + id + '">' + label + '</button>').join('') +
      '</div><div id="rankFigure"></div></details>' +
      '<details class="workbench-panel workbench-disclosure" id="rankMissing"><summary id="rankMissingTitle">Modelos sem evidência</summary><div id="rankMissingRows"></div></details>' +
      '<details class="workbench-panel workbench-disclosure" id="rankExport"><summary>Exportar recorte</summary><div class="workbench-actions">' +
      [['csv','CSV'],['json','JSON'],['md','Markdown']].map(([id,label]) => '<button class="workbench-button" type="button" data-rank-export="' + id + '">' + label + '</button>').join('') +
      '</div></details>';
    const get = id => container.querySelector('#' + id);
    const form = get('rankForm');
    form.addEventListener('submit',event => event.preventDefault());
    groupOptions(form,category);
    cohort = selectCohorts(form,category,state.get('cohort'),state.get('effort'),state.get('metric'));
    get('rankAdvanced').open = optionTypes.text.some(key => state.has(key)) || optionTypes.numeric.some(key => state.has(key)) ||
      state.has('families') || state.has('open') || state.has('preliminary');

    function current() {
      const q = { category:category.id };
      new FormData(form).forEach((value,key) => {
        if (value && !['group','category'].includes(key)) q[key] = value;
      });
      if (cohort) q.cohort = cohort.id;
      if (chosen.size) q.models = [...chosen].join(',');
      if (chosen.size && !selectedOnly) q.scope = 'all';
      if (chart !== 'bars') q.chart = chart;
      return paramsFor('ranking',q);
    }

    function showFigure() {
      get('rankFigure').innerHTML = cohort && report ? figure(report.rows,cohort,report.metric,chart) : '';
      drawCharts(get('rankFigure'));
      container.querySelectorAll('[data-rank-chart]').forEach(button =>
        button.setAttribute('aria-pressed',String(button.dataset.rankChart === chart)));
    }

    function refresh(save = true) {
      const filter = readOptions(form);
      const invalid = optionTypes.numeric.filter(key => Number.isNaN(filter[key]));
      optionTypes.numeric.forEach(key => form.elements[key].setAttribute('aria-invalid',String(invalid.includes(key))));
      get('rankFormStatus').textContent = invalid.length ? 'Informe valores a partir de zero. Campos inválidos não filtram o recorte.' : '';
      filter.models = selectedOnly ? chosen : null;
      report = cohort ? center.rank(category,cohort,filter) : null;
      if (save) root.history.replaceState(root.history.state,'',current());
      get('rankFamilies').innerHTML = [...filter.families].filter(id => center.families.has(id)).map(id =>
        '<button class="workbench-button" type="button" data-rank-family="' + esc(id) + '">Remover ' + esc(center.families.get(id)) + '</button>').join('');
      get('rankSelected').hidden = !chosen.size;
      get('rankSelected').innerHTML = chosen.size ? '<div class="workbench-actions">' +
        [...chosen].map(id => '<button class="workbench-button" type="button" data-rank-pick="' + esc(id) + '">' + esc(center.name(id)) +
        ' ×</button>').join('') + '<button class="workbench-button" type="button" id="rankToggleSelection">' +
        (selectedOnly ? 'Mostrar todos' : 'Ver só selecionados') + '</button></div>' : '';
      get('rankMethod').innerHTML = cohort ? coverageStatus(category,cohort,report) : '<p class="workbench-empty">' +
        esc(center.categoryStatus(category).note) + '</p>';
      get('rankCount').textContent = report ? report.covered + ' de ' + report.eligible + ' modelos elegíveis com evidência no recorte. ' +
        'Mostrando ' + Math.min(quota,report.rows.length) + ' de ' + report.rows.length + ' configurações.' : '';
      get('rankHighlights').innerHTML = report ? evidenceSummary(report.rows,cohort,report.metric) : '';
      get('rankRows').innerHTML = report?.rows.length ? report.rows.slice(0,quota).map(row => rankCard(row,cohort,chosen.has(row.modelId))).join('') :
        cohort ? '<p class="workbench-empty">Sem resultados com estes filtros. Tente todos os esforços ou consulte os modelos sem evidência.</p>' : '';
      get('rankMore').hidden = !report || quota >= report.rows.length;
      get('rankCharts').hidden = !report?.rows.some(row => Number.isFinite(row.value));
      get('rankExport').hidden = !report?.rows.length;
      get('rankMissing').hidden = !report?.missing.length;
      if (report?.missing.length) {
        get('rankMissingTitle').textContent = 'Modelos sem evidência neste recorte · ' + report.missing.length;
        get('rankMissingRows').innerHTML = '<ul class="ranking-link-list">' +
          report.missing.map(item => '<li>' + model(item.id) + '</li>').join('') + '</ul>';
      }
      if (get('rankCharts').open) showFigure();
    }

    form.addEventListener('change', event => {
      const { name, value } = event.target;
      if (name === 'group' || name === 'category') {
        const formerScope = category.scope;
        category = name === 'group' ? center.groups.find(group => group.id === value).categories[0] : center.categories.get(value);
        groupOptions(form,category);
        if (category.scope || (formerScope && form.elements.platform.value === formerScope)) form.elements.platform.value = category.scope;
        cohort = selectCohorts(form,category);
      } else if (name === 'cohort') {
        cohort = selectCohorts(form,category,value,null,form.elements.metric.value);
      }
      if (event.target.id === 'rankFamilyPick' && value) {
        const families = new Set(form.elements.families.value.split(',').filter(Boolean));
        families.add(value);
        form.elements.families.value = [...families].join(',');
        event.target.value = '';
      }
      quota = pageSize;
      refresh();
    });
    form.elements.q.addEventListener('input',() => { quota = pageSize; refresh(); });
    get('rankCharts').addEventListener('toggle',() => { if (get('rankCharts').open) showFigure(); });
    get('rankShare').addEventListener('click',() => share(current(),get('rankFormStatus')));
    get('rankReset').addEventListener('click',() => {
      const next = paramsFor('ranking',{ category:category.id });
      root.history.replaceState(root.history.state,'',next);
      rankings(container,new URLSearchParams(next.split('?')[1]));
      container.querySelector('[name="q"]').focus();
    });
    get('rankMore').addEventListener('click',() => {
      const first = quota;
      quota += pageSize;
      refresh(false);
      get('rankRows').querySelectorAll('h4 a')[first]?.focus();
    });
    container.onclick = event => {
      const pick = event.target.closest('[data-rank-pick]');
      const family = event.target.closest('[data-rank-family]');
      const toggle = event.target.closest('#rankToggleSelection');
      const style = event.target.closest('[data-rank-chart]');
      const format = event.target.closest('[data-rank-export]');
      if (pick) {
        const id = pick.dataset.rankPick;
        if (chosen.has(id)) chosen.delete(id);
        else chosen.add(id);
        if (!chosen.size) selectedOnly = false;
        refresh();
        const target = [...container.querySelectorAll('[data-rank-pick]')].find(item => item.dataset.rankPick === id);
        (target ?? form.elements.q).focus();
      } else if (family) {
        form.elements.families.value = form.elements.families.value.split(',').filter(id => id !== family.dataset.rankFamily).join(',');
        refresh();
        get('rankFamilyPick').focus();
      } else if (toggle) {
        selectedOnly = !selectedOnly;
        refresh();
        get('rankToggleSelection').focus();
      } else if (style) {
        chart = style.dataset.rankChart;
        showFigure();
        root.history.replaceState(root.history.state,'',current());
      } else if (format && report) {
        const metadata = { category:category.label, evaluation:cohort.label, version:cohort.version,
          unit:cohort.unit, evidence:center.evidence[cohort.nature], costType:cohort.costLabel ?? null,
          source:local(cohort.source.url), method:local(cohort.method), filters:current() };
        download(format.dataset.rankExport,reportName + '-' + category.id,metadata,report.rows.map(row => ({
          ...row, model:row.model.name, modelData:row.model.id, source:local(row.sourceUrl ?? cohort.source.url),
          resultStatus:root.TaskComparisons.resultStatus(row), evidence:metadata.evidence, costType:metadata.costType,
          version:metadata.version, evaluation:metadata.evaluation, unit:metadata.unit, method:metadata.method, filters:metadata.filters
        })),[['model','Modelo'],['modelData','ID'],['effort','Esforço'],['resultStatus','Situação'],['rank','Posição'],
          ['score','Pontuação'],['unit','Unidade'],['costUsd','USD/tarefa'],['costType','Tipo de custo'],['time','Min/tarefa'],
          ['costPerSuccess','USD/sucesso'],['evidenceDate','Data'],['evaluation','Avaliação'],['version','Versão'],
          ['evidence','Evidência'],['source','Fonte'],['method','Metodologia'],['filters','Filtros']]);
      }
    };
    refresh(false);
  }

  function profiles(container,state) {
    const profile = presets.get(state.get('profile')) ?? presets.get('equilibrio');
    const settings = ['medium','high','xhigh','max','low','none'].map(id => [id,center.efforts[id]]);
    const selectedEffort = settings.some(([id]) => id === state.get('effort')) ? state.get('effort') : profile.effort;
    const requestedModel = state.get('model');
    const chosen = center.models.has(requestedModel) ? requestedModel : '';
    const shownWeights = center.axesForProfile(profile.id).map(axis => {
      const accepted = decimals(state.get(axis.id));
      return [axis,accepted == null || !Number.isFinite(accepted) ? profile.weights[axis.id] ?? 0 : Math.min(100,accepted)];
    });
    container.innerHTML = '<form class="workbench-panel" id="rankingProfileForm"><div class="workbench-controls">' +
      dropdown('preset','Perfil profissional',[...presets.values()].map(item => [item.id,item.label]),profile.id,'workbench-wide') +
      dropdown('effort','Configuração',settings,selectedEffort) +
      dropdown('model','Dossiê de pesos',optional('Primeiros modelos',modelChoices),chosen) + '</div>' +
      '<p class="workbench-meta">Edite os pesos de preferência. Cada modelo precisa de evidências em todos os eixos ativos para entrar no ranking.</p>' +
      '<p class="workbench-meta" id="rankingProfileMethod" hidden></p>' +
      '<div class="workbench-grid ranking-weight-grid">' + shownWeights.map(([axis,value]) =>
        field(axis.id,axis.label,value,'number','min="0" max="100" step="1"')).join('') +
      '</div><div class="workbench-actions ranking-actions"><button class="workbench-button" id="rankingProfileShare" type="button">Copiar perfil</button>' +
      '<a class="workbench-button" id="rankingProfileGo" href="#rankings">Abrir ranking do perfil</a></div></form>' +
      '<p class="workbench-meta" role="status" id="rankingProfileStatus"></p><div id="rankingProfileRows" class="workbench-grid ranking-card-grid"></div>' +
      '<button class="workbench-button" type="button" id="rankingProfileUseDefault" hidden></button> ' +
      '<button class="workbench-button" type="button" id="rankingProfilesMore" hidden>Mostrar mais modelos</button>';
    const form = container.querySelector('form');
    const output = container.querySelector('#rankingProfileStatus');
    let maximum = 8;
    function stateUrl() {
      const args = { profile:form.elements.preset.value, effort:form.elements.effort.value, model:form.elements.model.value };
      center.axes.forEach(axis => { args[axis.id] = form.elements[axis.id].value; });
      return paramsFor('profiles',args);
    }
    function refresh(scroll = false) {
      const preset = presets.get(form.elements.preset.value);
      const effort = form.elements.effort.value;
      const modelId = form.elements.model.value;
      const profileAxes = center.axesForProfile(preset.id);
      profileAxes.forEach(axis => { form.elements[axis.id].parentElement.firstChild.textContent = axis.label; });
      const method = container.querySelector('#rankingProfileMethod');
      method.textContent = preset.note;
      method.hidden = !preset.note;
      const weights = Object.fromEntries(profileAxes.map(axis => [axis.id,form.elements[axis.id].validity.valid ?
        form.elements[axis.id].valueAsNumber : 0]));
      const report = center.composite(weights,effort,{ profile:preset.id, platform:preset.id === 'go' ? 'go' : '' });
      const complete = report.configs.filter(row => row.score != null).length;
      const visible = modelId ? report.configs.filter(row => row.modelId === modelId) : report.configs.slice(0,maximum);
      output.textContent = report.sum > 0 ? complete + ' de ' + report.configs.length +
        ' modelos com evidência completa em ' + center.efforts[effort] + '. Pesos efetivos normalizados para 100%. Fórmula ' + report.version + '.' :
        'Informe pelo menos um peso positivo.';
      const useDefault = container.querySelector('#rankingProfileUseDefault');
      useDefault.hidden = report.sum <= 0 || complete > 0 || effort === preset.effort;
      useDefault.textContent = 'Usar esforço do perfil: ' + center.efforts[preset.effort];
      container.querySelector('#rankingProfileGo').href = paramsFor('ranking',{
        category:preset.category,cohort:preset.cohort,effort, ...(preset.id === 'go' ? { platform:'go' } : {})
      });
      container.querySelector('#rankingProfileRows').innerHTML = report.active.length ? visible.map(row =>
        '<article class="workbench-card ranking-card"><h4>' + model(row.modelId) + '</h4><p class="workbench-meta">' +
        esc((row.score == null ? 'Cobertura insuficiente para nota composta' : 'Nota de preferência ' + num(row.score,'/100')) +
          ' · cobertura ' + num(100 * row.coverage,'%')) + '</p>' +
        (row.score != null && row.pieces.length >= 3 ?
          '<canvas class="ranking-radar" width="168" height="112" aria-hidden="true" data-ranking-radar="' +
          esc(JSON.stringify(row.pieces.map(item => item.normalized))) + '"></canvas>' : '') +
        '<details class="workbench-disclosure"><summary>Pesos, contribuições e fontes</summary><ul class="ranking-contributions">' +
        row.pieces.map(item => '<li><strong>' + esc(item.label) + '</strong> · peso ' + esc(num(100*item.weight,'%')) +
          '<progress max="100" value="' + (item.normalized ?? 0) + '" aria-label="' + esc(item.label) + '"></progress><p class="workbench-meta">' +
          (item.normalized == null ? 'Evidência ausente neste esforço.' : esc(num(item.value) + ' → ' + num(item.normalized,'/100') +
          ' · contribuição ' + num(item.weight*item.normalized,' pontos') + ' · ' + item.formula) + ' ' + external(item.sourceUrl,'Fonte')) +
          '</p></li>').join('') + '</ul></details></article>').join('') : '';
      container.querySelector('#rankingProfilesMore').hidden = Boolean(modelId) || maximum >= report.configs.length;
      drawCharts(container.querySelector('#rankingProfileRows'));
      if (!scroll) root.history.replaceState(root.history.state,'',stateUrl());
    }
    form.addEventListener('submit',event => event.preventDefault());
    form.addEventListener('change',event => {
      if (event.target.name === 'preset') {
        const next = presets.get(event.target.value);
        center.axes.forEach(axis => { form.elements[axis.id].value = next.weights[axis.id] ?? 0; });
        form.elements.effort.value = next.effort;
      }
      maximum = 8;
      refresh();
    });
    container.querySelector('#rankingProfileShare').onclick = () => share(stateUrl(),output);
    container.querySelector('#rankingProfileUseDefault').onclick = () => {
      form.elements.effort.value = presets.get(form.elements.preset.value).effort;
      form.elements.effort.focus();
      refresh();
    };
    container.querySelector('#rankingProfilesMore').onclick = () => { maximum += 12; refresh(true); };
    refresh();
  }

  function compareSwitches(container,state) {
    const candidates = [...center.allCohorts.values()].filter(cohort => cohort.direction === 'desc' &&
      cohort.rows.some(row => row.effort === 'medium' && Number.isFinite(row.score)) &&
      cohort.rows.some(row => row.effort === 'high' && Number.isFinite(row.score)));
    const preferred = candidates.find(item => item.id === state.get('cohort')) ?? center.allCohorts.get('aa-current');
    container.innerHTML = '<form class="workbench-panel" id="rankingSwitchForm"><div class="workbench-controls">' +
      dropdown('cohort','Avaliação',candidates.map(item => [item.id,item.label]),preferred.id,'workbench-wide') +
      dropdown('baseline','Modelo atual',[],'') +
      dropdown('effort','Esforço atual',[['medium','Medium'],['high','High']],state.get('effort') ?? 'medium') +
      dropdown('alternative','Alternativa',optional('Todas as opções comparáveis',modelChoices),state.get('alternative')) +
      dropdown('platform','Plataforma de interesse',optional('Qualquer plataforma',[...center.platforms]),state.get('platform')) +
      '</div></form><section id="rankingSwitchBase"></section><div id="rankingSwitchRows" class="workbench-grid ranking-card-grid"></div>' +
      '<button class="workbench-button" type="button" id="rankingSwitchMore" hidden>Mostrar mais alternativas</button>' +
      '<details class="workbench-panel workbench-disclosure" id="rankingHistory"><summary>Histórico de medições registradas</summary><div id="rankingHistoryRows"></div></details>';
    const form = container.querySelector('form');
    const output = container.querySelector('#rankingSwitchRows');
    let count = 8;
    function refresh(preferredModel = form.elements.baseline.value) {
      const cohort = center.allCohorts.get(form.elements.cohort.value);
      const effort = form.elements.effort.value;
      const platform = form.elements.platform.value;
      const alternative = form.elements.alternative.value;
      const filtered = platform ? cohort.rows.filter(row => center.access.get(row.modelId)?.has(platform)) : cohort.rows;
      const rows = filtered.filter(row => row.effort === effort && Number.isFinite(row.score) && row.status !== 'preliminary' && !row.evaluationOnly);
      const ids = [...new Set(rows.map(row => row.modelId))];
      form.elements.baseline.innerHTML = options(ids.map(id => [id,center.name(id)]),preferredModel);
      const report = center.changes({ ...cohort,rows:filtered },form.elements.baseline.value,effort,alternative ? new Set([alternative]) : null);
      const q = { cohort:cohort.id,baseline:form.elements.baseline.value,effort,alternative,platform };
      root.history.replaceState(root.history.state,'',paramsFor('switch',q));
      const history = center.benchmarkHistory.filter(row => row.modelId === form.elements.baseline.value)
        .sort((a,b) => b.date.localeCompare(a.date)).slice(0,12);
      container.querySelector('#rankingHistoryRows').innerHTML = history.length ? '<ul class="ranking-link-list">' + history.map(row => {
        const source = center.sourceFor(row.sourceId);
        return '<li>' + esc([row.date,row.benchmark,row.benchmarkVersion,row.effort,num(row.score)].join(' · ')) +
          (source ? ' · ' + external(source.url,'Fonte') : '') + '</li>';
      }).join('') + '</ul>' : '<p class="workbench-meta">Sem série registrada para este modelo.</p>';
      container.querySelector('#rankingSwitchBase').innerHTML = report ? '<div class="workbench-panel ranking-meta"><h3>' + model(report.base.modelId) +
        ' · ' + esc(center.efforts[effort]) + '</h3><p class="workbench-meta">' +
        esc([cohort.label,num(report.base.score,cohort.unit),cohort.costLabel ? money(report.base.costUsd) : '',
          cohort.timeLabel ? num(report.base.time,' min') : ''].filter(Boolean).join(' · ')) +
        '</p>' + external(cohort.source.url,'Fonte do recorte') + '</div>' :
        '<p class="workbench-empty">Sem configuração comparável para este esforço e plataforma.</p>';
      output.innerHTML = report?.options.length ? report.options.slice(0,count).map(item =>
        '<article class="workbench-card ranking-card"><h4>' + model(item.row.modelId) + '</h4><p class="workbench-meta">' + esc(center.efforts[item.row.effort]) +
        (item.row.modelId === report.base.modelId ? ' · ajuste no mesmo modelo' : ' · troca de modelo') +
        '</p>' + (item.improves ? badge('frontier',item.intervalsOverlap ? 'Valores favoráveis, intervalos sobrepostos' : 'Vantagem nos valores observados') : '') +
        '<dl class="workbench-values">' + costText('Variação de qualidade',num(item.quality,cohort.unit === '%' ? ' p.p.' : cohort.unit)) +
        costText('Variação de custo',money(item.cost)) + costText('Variação de tempo',num(item.time,' min')) +
        (item.relativeCost != null ? costText('Variação relativa de custo',num(item.relativeCost,'%')) : '') +
        (item.relativeQuality != null ? costText('Variação relativa de qualidade',num(item.relativeQuality,'%')) : '') +
        (item.marginalCost != null ? costText('USD por ponto adicional',money(item.marginalCost)) : '') +
        (item.successCost != null ? costText('Variação USD/sucesso',money(item.successCost)) : '') + '</dl>' +
        external(item.row.sourceUrl ?? cohort.source.url,'Fonte da configuração') + '</article>').join('') :
        '<p class="workbench-meta">Sem alternativa no recorte selecionado.</p>';
      container.querySelector('#rankingSwitchMore').hidden = !report || report.options.length <= count;
    }
    form.addEventListener('submit',event => event.preventDefault());
    form.addEventListener('change',() => { count = 8; refresh(); });
    container.querySelector('#rankingSwitchMore').onclick = () => { count += 8; refresh(); };
    refresh(state.get('baseline'));
  }

  function coverage(container) {
    const summary = [...center.categories.values()].map(category => ({ category,...center.categoryStatus(category) }));
    container.innerHTML = '<div class="workbench-panel"><div class="workbench-controls">' +
      '<label>Filtrar categorias<input id="rankingCoverageSearch" type="search" placeholder="Categoria ou área"></label>' +
      '<label>Situação<select id="rankingCoverageStatus">' + options(optional('Todas',[
        ['Comparável','Comparável'],['Evidência parcial','Evidência parcial'],['Lacuna','Lacuna']
      ])) + '</select></label></div><p class="workbench-meta">Uma categoria pode ter várias avaliações independentes. Uma lacuna identifica a evidência necessária para ampliar a cobertura.</p></div>' +
      '<p class="workbench-meta" role="status" id="rankingCoverageCount"></p><div id="rankingCoverageGroups"></div>';
    const search = container.querySelector('#rankingCoverageSearch');
    const status = container.querySelector('#rankingCoverageStatus');
    function update() {
      const query = search.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
      const plain = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      const ranked = summary.filter(item => (!status.value || status.value === item.text) &&
        (!query || plain(item.category.label + ' ' + center.groups.find(group => group.id === item.category.group).label).includes(query)));
      container.querySelector('#rankingCoverageCount').textContent = ranked.length + ' de ' + summary.length + ' categorias do plano.';
      container.querySelector('#rankingCoverageGroups').innerHTML = center.groups.map(group => {
        const items = ranked.filter(item => item.category.group === group.id);
        return items.length ? '<details class="workbench-panel workbench-disclosure"' + (query || status.value ? ' open' : '') + '><summary>' +
          esc(group.label) + ' · ' + items.length + '</summary><ul class="ranking-coverage-list">' + items.map(item =>
          '<li><a href="' + esc(paramsFor('ranking',{ category:item.category.id })) + '">' + esc(item.category.label) + '</a> ' +
          badge(item.ranked.length ? 'frontier' : 'historic',item.text) + '<p class="workbench-meta">' +
          esc(item.cohorts.length ? item.cohorts.length + ' recorte(s). ' + item.note : item.note) + '</p></li>').join('') + '</ul></details>' : '';
      }).join('');
    }
    search.addEventListener('input',update);
    status.addEventListener('change',update);
    update();
  }

  function render(state = new URLSearchParams()) {
    const container = document.getElementById('rankingCenter');
    if (!container) return;
    const screen = screens.some(([id]) => id === state.get('view')) ? state.get('view') : 'ranking';
    container.innerHTML = header(screen) + '<div id="rankingBody"></div>';
    const body = container.querySelector('#rankingBody');
    ({ ranking:rankings,profiles,cost:root.RankingCostView.render,switch:compareSwitches,coverage })[screen](body,state);
  }

  root.RankingCenterView = { render, field, dropdown, optional, options, modelChoices, costText, esc, num, money, model,
    external, share, paramsFor, decimals, download };
})(window);
