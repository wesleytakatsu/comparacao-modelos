/* Comparativo versionado, separado dos índices históricos. */
(function(root) {
  'use strict';
  const base = typeof module !== 'undefined' && module.exports ? require('./november-2026.js') : root.NOVEMBER_2026_DATA;
  const releases = typeof module !== 'undefined' && module.exports ? require('./release-catalog-2026.js') : root.RELEASE_CATALOG_2026;
  const catalog = typeof module !== 'undefined' && module.exports ? require('./release-catalog-view.js') : root.ReleaseCatalogView;
  const measured = releases.records.filter(m=>Object.values(m.efforts).some(e=>e?.intelligence!=null)).map(m=>({...m,vision:m.modalities?.includes('image'),pricing:m.pricing??{input:null,cacheRead:null,output:null},summary:m.notes,efforts:m.efforts}));
  const data = {...base,efforts:releases.efforts,models:[...base.models,...measured],sources:{...base.sources,...Object.fromEntries(Object.entries(releases.sources).map(([k,s])=>['release:'+k,s.url]))},notes:[...base.notes,...releases.methodology]};
  const modelsById = new Map(catalog.currentModels.map(m => [m.id, m]));
  const esc = v => String(v ?? 'N/D').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = n => n == null ? 'N/D' : typeof n === 'number' ? n.toLocaleString('pt-BR', {maximumFractionDigits:4}) : n;
  const usd = n => n == null ? 'N/D' : 'US$ ' + fmt(n);
  const source = id => id && data.sources[id] ? '<a href="' + esc(data.sources[id]) + '" target="_blank" rel="noopener noreferrer">Fonte ↗</a>' : 'Fonte pontual pendente';
  const name = id => modelsById.get(id)?.name ?? id;
  const modelLink = id => modelsById.has(id) ?
    { html: '<a href="#model/' + encodeURIComponent(id) + '">' + esc(name(id)) + '</a>' } : name(id);
  const codingMetrics = new Set(['terminal', 'frontier', 'automation']);
  const isProvisional = (run, metric) => codingMetrics.has(metric) && run?.codingStatus === 'provisional';
  const effortSource = (m, run, metric) => source(run?.source ? 'release:' + (codingMetrics.has(metric)&&run.codingSource ? run.codingSource : run.source) : m.source);
  function cost(pricing, input, cache, output) {
    if (![input,cache,output].every(n=>Number.isFinite(n)&&n>=0)) return null;
    if (pricing?.longContext && input+cache>pricing.longContext.threshold) pricing=pricing.longContext;
    if (!pricing || [[input,pricing.input],[cache,pricing.cacheRead],[output,pricing.output]].some(([n,p])=>n>0&&(p==null||!Number.isFinite(p)||p<0))) return null;
    return (input*(pricing.input ?? 0) + cache*(pricing.cacheRead ?? 0) + output*(pricing.output ?? 0))/1e6;
  }
  const versionOf=run=>run?.benchmarkVersion??releases.benchmarkVersion;
  function compare(metric, effort, selected, version=releases.benchmarkVersion) {
    const lower = ['costUsd','minutes'].includes(metric);
    return catalog.currentModels.filter(m => selected.includes(m.id)).map(m => {
      const run=m.efforts[effort];
      const e = version && versionOf(run)!==version ? null : run;
      return {id:m.id,value:e?.[metric] ?? null,provisional:isProvisional(e, metric)};
    }).sort((a,b)=> (a.value==null)-(b.value==null) || Number(a.provisional)-Number(b.provisional) ||
      (lower?a.value-b.value:b.value-a.value) || name(a.id).localeCompare(name(b.id), 'pt-BR'));
  }
  function table(columns, rows, focus=[]) {
    return '<div class="table-responsive workbench-table" tabindex="0" role="region" aria-label="Tabela de ' + esc(columns[0].toLowerCase()) + '"><table class="data-table nov-table"><thead><tr>'+columns.map((v,i)=>'<th scope="col"'+(focus.includes(i)?' class="nov-focus"':'')+'>'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((v,i)=>'<'+(i?'td':'th scope="row"')+(focus.includes(i)?' class="nov-focus"':'')+'>'+(v&&typeof v==='object'&&'html'in v?v.html:esc(fmt(v)))+'</'+(i?'td':'th')+'>').join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  const details = (title,body) => '<details class="content-box nov-section workbench-disclosure"><summary>'+esc(title)+'</summary>'+body+'</details>';
  const effortLabels={none:'Sem raciocínio',minimal:'Minimal',low:'Low',medium:'Medium',high:'High',xhigh:'XHigh',max:'Max',reported:'Publicado (sem equivalência)'};
  const metricLabels={intelligence:'Inteligência · AA (pontos)',costUsd:'Custo por tarefa AA (USD)',minutes:'Tempo por tarefa AA (min)',terminal:'Terminal-Bench 4.1 (%)',frontier:'FrontierCode-AA 2.0 (%)',automation:'AutomationBench-AA (%)'};
  function render(params = new URLSearchParams()) {
    const el = document.getElementById('november2026Container');
    if (!el) return;
    const options = entries => entries.map(([value, label]) =>
      '<option value="' + esc(value) + '">' + esc(label) + '</option>').join('');
    const sortedModels = [...modelsById.values()].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    const defaultIds = [...modelsById.keys()];
    const selected = new Set([...new Set((params.get('models') ?? '').split(',').filter(id => modelsById.has(id)))].slice(0, 4));
    let mode = params.has('models') ? 'selection' : 'ranking';
    el.innerHTML = '<section class="workbench-panel" aria-label="Comparação por esforço">' +
      '<div class="workbench-toolbar"><div class="workbench-actions" role="group" aria-label="Modo de comparação">' +
      '<button type="button" class="workbench-button" id="novRanking">Ranking</button>' +
      '<button type="button" class="workbench-button" id="novSelected">Comparar selecionados</button></div>' +
      '<div class="workbench-actions"><a id="novTaskLink" href="#task-comparisons">Comparar por tarefa</a><a href="#compare">Comparador histórico</a></div></div>' +
      '<div class="workbench-controls"><label class="workbench-wide">Métrica<select id="novMetric">' +
      options(Object.entries(metricLabels)) + '</select></label>' +
      '<label>Ordenar por esforço<select id="novEffort">' +
      options(['high','medium','low','minimal','xhigh','max','none','reported'].map(e => [e, effortLabels[e]])) + '</select></label>' +
      '<label>Versão AA<select id="novVersion">'+options([['5.0.2','5.0.2 (histórico)'],['5.1.1','5.1.1 (novos modelos)']])+'</select></label>' +
      '<label id="novVolumeField" hidden>Tarefas para projeção<input id="novTaskCount" type="number" min="1" max="1000000" value="100"></label>' +
      '<label class="workbench-check"><input id="novAllEfforts" type="checkbox"> Mostrar outros esforços</label>' +
      '<label class="workbench-check" id="novMissingField"><input id="novShowMissing" type="checkbox"> Incluir modelos sem medição neste esforço</label></div>' +
      '<div id="novSelection" class="workbench-picker" hidden><div id="novChosen" class="workbench-actions" aria-label="Modelos selecionados"></div>' +
      '<details class="workbench-disclosure" id="novPicker"><summary>Adicionar modelos</summary><div class="workbench-controls">' +
      '<label>Filtrar candidatos<input id="novModelFilter" type="search" placeholder="Nome, ID ou provedor"></label>' +
      '<label>Modelo<select id="novModelChoice"></select></label></div>' +
      '<button type="button" id="novAddModel" class="workbench-button">Adicionar à comparação</button></details></div>' +
      '<div class="workbench-toolbar"><p id="novCoverage" class="workbench-meta" role="status"></p>' +
      '<button type="button" class="workbench-button" id="novShare">Copiar link</button></div>' +
      '<p id="novShareStatus" class="workbench-meta" role="status"></p>' +
      '<p class="workbench-meta workbench-scroll-hint">Deslize a tabela para ver as demais colunas.</p>' +
      '<div id="novComparison"></div><details class="workbench-disclosure" id="novChart"><summary>Gráfico da métrica</summary><div id="novBars"></div></details>' +
      '<details class="workbench-disclosure" id="novMatrix" hidden><summary>Todas as métricas dos selecionados</summary><div id="novMatrixRows"></div></details>' +
      '<p class="workbench-meta">N/D = sem medição disponível. A variação é High menos Medium. Resultados provisórios ficam fora das posições.</p></section>' +
      details('Tarifas por milhão de tokens', '<p>Tarifas-base da API em USD.</p>'+table(['Modelo','Entrada','Cache lido','Saída'],data.models.map(m=>{const p=m.pricing?.next?.effectiveFrom<=releases.date?{...m.pricing,...m.pricing.next}:m.pricing;return [modelLink(m.id),usd(p?.input),usd(p?.cacheRead),usd(p?.output)];}))+table(['Modelo / variante','Entrada','Cache lido','Saída'],data.pricingVariants.map(p=>[name(p.id)+' — '+p.label,usd(p.input),usd(p.cacheRead),usd(p.output)])))+
      details('Simulador de custo mensal','<p>Estimativa com as tarifas vigentes na data do catálogo. Informe o pico de entrada por chamada para aplicar a faixa de contexto da API. Para outra data, gravação de cache e ferramentas, abra <a href="#rankings?view=cost">Custos e equipes</a>.</p><div class="workbench-controls">'+[['novInput','Entrada sem cache',200000],['novCache','Entrada em cache',800000],['novOutput','Saída + raciocínio',30000],['novPeak','Pico de entrada por chamada',''],['novDaily','Tarefas/dia',20],['novDays','Dias/mês',22]].map(([id,label,value])=>'<label>'+label+' <input id="'+id+'" type="number" min="0" max="1000000000" value="'+value+'"></label>').join('')+'</div><div id="novSimulation" role="status"></div>')+
      details('Programação e automação — Medium / High',table(['Modelo','Versão AA','Terminal M','Terminal H','FrontierCode M','FrontierCode H','Automation M','Automation H'],data.models.map(m=>[modelLink(m.id),[...new Set(Object.values(m.efforts).map(versionOf))].join(', '),...[...codingMetrics].flatMap(k=>['medium','high'].map(e=>m.efforts[e]?.[k]==null?null:fmt(m.efforts[e][k])+'%'+(isProvisional(m.efforts[e],k)?' (provisório)':'')))]),[3,5,7])+'<p>As três suítes têm metodologias distintas.</p>')+
      details('Perfis dos modelos',table(['Modelo','Provedor','Entrada de imagens','Esforço recomendado','Harness recomendado','Perfil de engenharia'],data.models.map(m=>[modelLink(m.id),m.provider,m.vision?'Sim':'N/D',m.recommended,m.harness,m.summary]))+'<p>Entrada de imagens, geração e edição visual são capacidades distintas.</p>')+
      details('Benchmarks de visão, design, 3D, agentes e alinhamento',data.tables.map(t=>details(t.title+' · '+(t.status==='verified'?'Verificado':'Provisório'),'<p>'+esc(t.note)+' '+source(t.source)+'</p>'+table(t.columns,t.rows.map(r=>[modelLink(r[0]),...r.slice(1)])))).join(''))+
      details('Avaliações qualitativas', '<p>Escala qualitativa de 1 a 5, de fraco a excelente. Consulte as observações junto das notas.</p>'+data.qualitative.map(t=>details(t.title,table(t.columns,t.rows.map(r=>[name(r[0]),...r.slice(1)])))).join(''))+
      details('Recomendações por atividade',table(['Atividade','Primeira escolha','Alternativa','Terceira escolha'],data.recommendations))+
      details('Orquestração, subagentes e harnesses','<p>Execução paralela e em segundo plano depende do harness, das permissões e do plano.</p>'+table(['Etapa','Modelo / mecanismo'],data.workflow)+table(['Harness','Principal','Tarefas difíceis','Subagente'],data.harnesses)+table(['Modelo / grupo','Distribuição sugerida (%)'],data.distribution.models)+table(['Esforço','Distribuição sugerida (%)'],data.distribution.efforts))+
      details('Guardrails e completude de implementação', '<p>Mecanismos verificáveis para impor restrições de engenharia.</p>'+table(['Restrição','Mecanismo verificável'],data.guardrails))+
      details('Metodologia, fontes e limites','<ul>'+data.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul><ul>'+Object.entries(data.sources).map(([k,url])=>'<li>'+esc(k)+': <a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(url)+'</a></li>').join('')+'</ul>');

    const byId = id => el.querySelector('#' + id);
    const metricInput = byId('novMetric');
    const effortInput = byId('novEffort');
    const versionInput=byId('novVersion');
    versionInput.value=['5.0.2','5.1.1'].includes(params.get('version'))?params.get('version'):[...selected].some(id=>Object.values(modelsById.get(id)?.efforts??{}).some(run=>versionOf(run)==='5.1.1'))?'5.1.1':'5.0.2';
    const volumeInput = byId('novTaskCount');
    const showMissing = byId('novShowMissing');
    const showOtherEfforts = byId('novAllEfforts');
    const choice = byId('novModelChoice');
    if (Object.hasOwn(metricLabels, params.get('metric'))) metricInput.value = params.get('metric');
    if (Object.hasOwn(effortLabels, params.get('effort'))) effortInput.value = params.get('effort');
    showOtherEfforts.checked = params.get('allEfforts') === '1';
    showMissing.checked = params.get('missing') === '1';
    if (params.get('volume') != null) volumeInput.value = params.get('volume');
    byId('novPicker').open = mode === 'selection' && selected.size < 2;

    function comparisonHash() {
      const state = new URLSearchParams();
      state.set('metric', metricInput.value);
      state.set('effort', effortInput.value);
      state.set('version',versionInput.value);
      if (mode === 'selection') state.set('models', [...selected].join(','));
      if (showOtherEfforts.checked) state.set('allEfforts', '1');
      if (showMissing.checked) state.set('missing', '1');
      if (metricInput.value === 'costUsd' && volumeInput.value && volumeInput.checkValidity()) state.set('volume', volumeInput.value);
      return '#november-2026?' + state.toString();
    }

    function updatePicker() {
      const previous = choice.value;
      const query = byId('novModelFilter').value.trim().toLowerCase();
      const available = sortedModels.filter(m => !selected.has(m.id) &&
        [m.name, m.id, m.provider].join(' ').toLowerCase().includes(query));
      choice.innerHTML = options([['', available.length ? 'Selecione o modelo' : 'Nenhum modelo encontrado'],
        ...available.map(m => [m.id, m.name])]);
      if (available.some(m => m.id === previous)) choice.value = previous;
      choice.disabled = !available.length || selected.size >= 4;
      byId('novAddModel').disabled = !choice.value || choice.disabled;
    }

    function updateComparison(saveState = true) {
      const metric = metricInput.value;
      const effort = effortInput.value;
      const comparing = mode === 'selection';
      const isCost = metric === 'costUsd';
      const format = isCost ? usd : fmt;
      const levels = showOtherEfforts.checked ? data.efforts : ['medium', 'high', ...(['medium', 'high'].includes(effort) ? [] : [effort])];
      const validVolume = volumeInput.value !== '' && volumeInput.checkValidity();
      const results = compare(metric, effort, comparing ? [...selected] : defaultIds,versionInput.value);
      const rows = comparing || showMissing.checked ? results : results.filter(r => r.value != null);
      const numeric = results.filter(r => r.value != null && !r.provisional);
      const ranks = new Map();
      numeric.forEach((result, i) => ranks.set(result.id, i > 0 && numeric[i-1].value === result.value ? ranks.get(numeric[i-1].id) : i+1));
      const rankRows = rows.map(result => {
        const m = modelsById.get(result.id);
        const lowRun = m.efforts.medium;
        const highRun = m.efforts.high;
        const sameVersion = (lowRun?.benchmarkVersion ?? base.benchmarkVersion) === (highRun?.benchmarkVersion ?? base.benchmarkVersion);
        const sameSource = (lowRun?.source ?? m.source) === (highRun?.source ?? m.source);
        const paired = versionOf(lowRun)===versionInput.value && sameVersion && sameSource && Number.isFinite(lowRun?.[metric]) && Number.isFinite(highRun?.[metric]) &&
          !isProvisional(lowRun, metric) && !isProvisional(highRun, metric);
        const delta = paired ? highRun[metric] - lowRun[metric] : null;
        return [modelLink(m.id),
          ...levels.map(level => {
            const run = m.efforts[level];
            const value = versionOf(run)===versionInput.value ? run?.[metric]:null;
            return value == null ? null : format(value) + (isProvisional(run, metric) ? ' · provisório' : '');
          }),
          delta == null ? null : (delta > 0 ? '+' : '') + format(delta),
          ranks.get(m.id) ?? (result.provisional ? 'Provisório' : null),
          ...(isCost ? [validVolume && result.value != null ? usd(result.value * Number(volumeInput.value)) : null] : []),
          result.value == null ? null : { html: effortSource(m, m.efforts[effort], metric) }];
      });
      byId('novRanking').setAttribute('aria-pressed', String(!comparing));
      byId('novSelected').setAttribute('aria-pressed', String(comparing));
      byId('novTaskLink').href = '#task-comparisons' +
        (comparing && selected.size ? '?models=' + encodeURIComponent([...selected].join(',')) : '');
      byId('novSelection').hidden = !comparing;
      byId('novMissingField').hidden = comparing;
      byId('novVolumeField').hidden = !isCost;
      el.querySelector('.workbench-scroll-hint').hidden = rankRows.length === 0;
      byId('novCoverage').textContent = (comparing ? selected.size + '/4 selecionados · ' : '') +
        numeric.length + ' com medição válida na coorte AA '+versionInput.value+' em ' + effortLabels[effort] +
        (isCost ? validVolume ? ' · projeção para ' + fmt(Number(volumeInput.value)) + ' tarefas AA' : ' · informe um volume inteiro válido' : '');
      byId('novComparison').innerHTML = rankRows.length ?
        table(['Modelo', ...levels.map(e => effortLabels[e]), 'Variação H − M',
          comparing ? 'Posição na seleção' : 'Posição',
          ...(isCost ? ['Projeção (USD)'] : []), 'Fonte'], rankRows, levels.map((e,i) => e === effort ? i+1 : -1)) :
        '<p class="workbench-empty">' + (comparing ? 'Adicione um modelo para começar a comparação.' : 'Sem resultados para esta métrica e esforço.') + '</p>';
      byId('novChart').hidden = numeric.length === 0;
      const maximum = Math.max(1, ...numeric.map(r => r.value));
      byId('novBars').innerHTML = numeric.map(r => '<div class="nov-bar-row"><span>' + esc(name(r.id)) +
        '</span><div class="nov-track" aria-hidden="true"><div style="width:' + (r.value / maximum * 100) + '%"></div></div><strong>' +
        esc(format(r.value)) + '</strong></div>').join('');
      const matrix = byId('novMatrix');
      matrix.hidden = !comparing || selected.size === 0;
      if (!matrix.hidden) {
        const allRows = [...selected].flatMap(id => {
          const model = modelsById.get(id);
          const modelEfforts = ['medium', 'high', ...data.efforts.filter(level =>
            level !== 'medium' && level !== 'high' && (showOtherEfforts.checked || level === 'reported') && model.efforts[level])];
          return modelEfforts.map(level => {
            const run = model.efforts[level];
            return [modelLink(id), effortLabels[level],versionOf(run), run?.intelligence,
              run?.costUsd == null ? null : usd(run.costUsd), run?.minutes,
              ...[...codingMetrics].map(key => run?.[key] == null ? null :
                fmt(run[key]) + '%' + (isProvisional(run, key) ? ' · provisório' : '')),
              run ? { html: effortSource(model, run) } : null];
          });
        });
        byId('novMatrixRows').innerHTML = table(['Modelo', 'Esforço','Versão AA', 'Índice AA', 'Custo/tarefa AA', 'Min/tarefa AA',
          'Terminal-Bench 4.1', 'FrontierCode-AA 2.0', 'AutomationBench-AA', 'Fonte'], allRows);
      }
      if (saveState) root.history.replaceState(root.history.state, '', comparisonHash());
    }

    function renderSelection() {
      byId('novChosen').innerHTML = [...selected].map(id => '<button type="button" class="workbench-button" data-remove-model="' +
        esc(id) + '" aria-label="Remover ' + esc(name(id)) + '">' + esc(name(id)) + ' ×</button>').join('');
      updatePicker();
    }
    const simulationFields = ['novInput','novCache','novOutput','novPeak','novDaily','novDays'];
    function updateSimulation() {
      const [input, cacheRead, output, peakInput, tasks, days] = simulationFields.map(id => byId(id).valueAsNumber);
      if (simulationFields.some(id => byId(id).value === '' || !byId(id).checkValidity())) {
        byId('novSimulation').textContent = 'Informe valores inteiros e o pico de entrada por chamada.';
        return;
      }
      if (peakInput > input + cacheRead || (input + cacheRead > 0 && peakInput === 0)) {
        byId('novSimulation').textContent = 'O pico por chamada deve ser positivo quando houver entrada e caber no total de entrada.';
        return;
      }
      const scenario = { input, cacheRead, output, peakInput, cacheWrite:0, reasoning:0, reasoningIncluded:true, tools:0 };
      const rows = data.models.flatMap(model => {
        const tariffs = root.RankingCenter.apiTariffs(model.id,releases.date).filter(tariff => ['standard','off-peak','peak'].includes(tariff.id));
        if (!tariffs.length) return [{ name:model.name,value:null }];
        return tariffs.map(tariff => {
          const estimate = root.RankingEconomics.estimateApi(tariff,scenario);
          return { name:model.name + ' · ' + (estimate.band ?? tariff.name),value:estimate.value };
        });
      }).sort((a,b) => (a.value == null) - (b.value == null) || a.value - b.value);
      byId('novSimulation').innerHTML = table(['Modelo / tarifa','USD/tarefa','USD/mês'],rows.map(row =>
        [row.name,usd(row.value),usd(row.value == null ? null : row.value * tasks * days)]));
    }
    [metricInput, effortInput, versionInput, showMissing, showOtherEfforts, volumeInput].forEach(input =>
      input.addEventListener('input', () => updateComparison()));
    byId('novRanking').addEventListener('click', () => {
      mode = 'ranking';
      updateComparison();
    });
    byId('novSelected').addEventListener('click', () => {
      mode = 'selection';
      if (selected.size < 2) byId('novPicker').open = true;
      updateComparison();
    });
    byId('novModelFilter').addEventListener('input', updatePicker);
    choice.addEventListener('change', () => { byId('novAddModel').disabled = !choice.value; });
    byId('novAddModel').addEventListener('click', () => {
      if (!modelsById.has(choice.value) || selected.size >= 4) return;
      selected.add(choice.value);
      renderSelection();
      updateComparison();
      if (choice.disabled) byId('novPicker').querySelector('summary').focus();
      else choice.focus();
    });
    byId('novChosen').addEventListener('click', event => {
      const id = event.target.closest('[data-remove-model]')?.dataset.removeModel;
      if (!id) return;
      selected.delete(id);
      renderSelection();
      updateComparison();
      (byId('novChosen').querySelector('button') ?? byId('novPicker').querySelector('summary')).focus();
    });
    byId('novShare').addEventListener('click', async () => {
      const url = new URL(comparisonHash(), root.location.href);
      try {
        await root.navigator.clipboard.writeText(url.href);
        byId('novShareStatus').textContent = 'Link copiado.';
      } catch {
        root.history.replaceState(root.history.state, '', url);
        byId('novShareStatus').textContent = 'O link está disponível na barra de endereço.';
      }
    });
    simulationFields.forEach(id => byId(id).addEventListener('input',updateSimulation));
    renderSelection();
    updateComparison(false);
    updateSimulation();
  }

  // Compact cross-section summaries from the same dataset; do not duplicate canonical scores.
  function renderPreview(route) {
    const el=document.querySelector('[data-nov-preview="'+route+'"]');
    if(!el || el.dataset.rendered==='true')return;
    const pair=(m,k)=>['medium','high'].map(e=>m.efforts[e]?.[k] ?? null);
    let content='';
    const ranked=data.models.slice().sort((a,b)=>(b.efforts.high?.intelligence??-1)-(a.efforts.high?.intelligence??-1));
    if(['models','dashboard','comparator','benchmarks'].includes(route)) {
      const list=route==='dashboard'?ranked.slice(0,5):ranked;
      content=table(['Modelo','AA Medium','AA High','USD/tarefa M','USD/tarefa H'],list.map(m=>[m.name,...pair(m,'intelligence'),...pair(m,'costUsd').map(usd)]),[1,2]);
    } else if(route==='simulator') {
      content=table(['Modelo','Entrada USD/M','Cache USD/M','Saída USD/M'],data.models.map(m=>[m.name,...['input','cacheRead','output'].map(k=>m.pricing[k])]));
    } else if(route==='use-cases') {
      content=table(['Atividade','Primeira escolha','Alternativa'],data.recommendations.slice(0,18).map(r=>r.slice(0,3)));
    } else if(route==='harnesses') {
      content=table(['Harness','Principal','Difíceis','Subagente'],data.harnesses);
    } else if(route==='community') {
      const t=data.tables.find(t=>t.id==='alignment');
      content='<p>'+esc(t.note)+'</p>'+table(t.columns,t.rows.map(r=>[name(r[0]),...r.slice(1)]));
    } else if(route==='sources') {
      content='<ul>'+Object.keys(data.sources).map(k=>'<li>'+esc(k)+': '+source(k)+'</li>').join('')+'</ul>';
    } else if(route==='data-health') {
      content='<p>'+data.models.length+' modelos com medições · snapshot '+esc(data.date)+' · '+data.tables.filter(t=>t.status==='provisional').length+' tabelas especializadas provisórias. Não incluído nos KPIs do catálogo histórico.</p>';
    }
    if(content)el.innerHTML=details('Dados de novembro — snapshot complementar', '<p>AA v5.0.2 e avaliações de novembro. Não somar aos rankings históricos.</p>'+content+'<p><a href="#november-2026">Abrir comparativo completo ↗</a></p>');
    el.dataset.rendered='true';
  }
  const api={render,compare,cost,renderPreview};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.November2026View=api;
})(typeof window!=='undefined'?window:globalThis);
