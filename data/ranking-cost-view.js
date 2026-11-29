/* Simulação editável de custos de API e franquia por membro. */
(function (root) {
  'use strict';

  const center = root.RankingCenter;
  const economics = root.RankingEconomics;
  const { field, dropdown, optional, options, modelChoices, costText, esc, num, money, model, external,
    share, paramsFor, decimals } = root.RankingCenterView;
  const roles = ['Arquiteto','Analista de requisitos','Planejamento','Backend','Frontend','Design','Computação gráfica',
    'Executor','Pesquisa','Documentação','Testes','Revisão','Auditoria'];
  const paid = center.goOffers.filter(offer => offer.availability === 'listed' && offer.allowance?.go > 0);
  const goOptions = paid.map(offer => [offer.id,offer.name]);
  const paidModelChoices = modelChoices.filter(([id]) => center.apiTariffs(id).length);
  const windows = [['fiveHours','5 horas'],['weekly','Semana'],['monthly','Mês']];
  const inputNumber = (name,label,value,max = 10000000) => field(name,label,value,'number','min="0" max="' + max + '" step="1" required');
  const decimal = (name,label,value) => field(name,label,value,'text','inputmode="decimal"');
  const integer = input => input.validity.valid ? input.valueAsNumber : NaN;
  const renderCurrency = code => value => code === 'BRL' ? Number.isFinite(value) ?
    '≈ ' + new Intl.NumberFormat('pt-BR',{ style:'currency',currency:'BRL',maximumFractionDigits:4 }).format(FX_HELPERS.convertUsdToBrl(value)) : 'N/D' : money(value);

  function render(container,state) {
    const system = ['api','go'].includes(state.get('system')) ? state.get('system') : 'api';
    const selectedWorkload = center.workloads.find(workload => workload.id === state.get('workload')) ?? center.workloads[0];
    const getDefault = (key,value) => state.get(key) ?? value;
    const initialPeak = selectedWorkload.typicalTurns === 1 ? selectedWorkload.inputNewTokens + selectedWorkload.inputCachedTokens : '';
    const goId = getDefault('plan','go');
    const views = { api:'API direta',go:'OpenCode Go' };
    container.innerHTML = '<form id="rankingCostForm" aria-label="Projetar custos"><section class="workbench-panel">' +
      '<div class="workbench-controls">' + dropdown('system','Forma de cobrança',Object.entries(views),system) +
      dropdown('currency','Moeda de exibição',[['USD','USD'],['BRL','BRL indicativo']],getDefault('currency','USD')) +
      inputNumber('days','Dias de trabalho no cenário',getDefault('days',20),31) +
      inputNumber('repeats','Repetições por tarefa',getDefault('repeats',1),1000) +
      decimal('budget','Orçamento total em USD',getDefault('budget',20)) + '</div>' +
      '<p class="workbench-meta">O volume soma tarefas por dia × dias × repetições. Cada papel pode usar um modelo e um esforço.</p></section>' +
      '<section class="workbench-panel" id="costApi"><h3>Cenário de tokens por tarefa</h3><div class="workbench-controls">' +
      dropdown('workload','Perfil de tarefa',center.workloads.map(workload => [workload.id,workload.name]),selectedWorkload.id,'workbench-wide') +
      inputNumber('input','Entrada nova',getDefault('input',selectedWorkload.inputNewTokens)) +
      inputNumber('cacheRead','Leitura de cache',getDefault('cacheRead',selectedWorkload.inputCachedTokens)) +
      inputNumber('cacheWrite','Gravação de cache',getDefault('cacheWrite',0)) +
      inputNumber('output','Saída faturável',getDefault('output',selectedWorkload.outputTokens)) +
      inputNumber('reasoning','Tokens de raciocínio',getDefault('reasoning',0)) +
      inputNumber('peakInput','Pico de entrada por chamada',getDefault('peakInput',initialPeak)) +
      decimal('tools','Ferramentas e taxas por tarefa em USD',getDefault('tools',0)) +
      field('asOf','Data de tarifa do cenário',getDefault('asOf',center.date),'date','required') +
      '<label class="workbench-check"><input type="checkbox" name="reasoningIncluded"' +
      (getDefault('reasoningIncluded','1') === '1' ? ' checked' : '') + '> Raciocínio já incluído na saída</label></div>' +
      '<p class="workbench-meta">Use uma faixa de contexto por cenário. Acima do limiar publicado, a projeção aplica a tarifa longa aos tokens do cenário. Para perfis com várias chamadas, informe um pico por chamada.</p></section>' +
      '<section class="workbench-panel" id="costGo" hidden><h3>Plano e janelas de franquia</h3><div class="workbench-controls">' +
      dropdown('plan','Plano',center.goPlans.map(item => [item.id,item.name]),goId) +
      inputNumber('seats','Membros pagos em Teams',getDefault('seats',2),100) +
      inputNumber('rollingDays','Volume equivalente em 5 horas (dias de tarefa)',getDefault('rollingDays',1),31) +
      inputNumber('weeklyDays','Dias de tarefa na semana de pico',getDefault('weeklyDays',5),7) + '</div>' +
      '<p class="workbench-meta">Informe o custo equivalente Go por tarefa de cada papel, a partir do Console ou do consumo observado. O Go e o Plus têm um titular. No Teams, cada membro usa sua própria franquia.</p>' +
      '<p class="workbench-meta">' + external('https://opencode.ai/docs/console/go/#usage-limits','Regras oficiais das janelas') + ' · ' +
      external('#go-current','Ofertas e simulador proporcional') + '</p></section>' +
      '<section class="workbench-panel"><div class="workbench-toolbar"><h3>Papéis e volume</h3>' +
      '<button class="workbench-button" id="costAddRole" type="button">Adicionar papel</button></div>' +
      '<div class="workbench-grid ranking-cost-roles" id="costRoles"></div></section>' +
      '<div class="workbench-actions"><button class="workbench-button" id="costShare" type="button">Copiar cenário</button></div></form>' +
      '<p class="workbench-meta" id="rankingCostNotice" role="status"></p><section id="rankingCostResults" aria-live="polite"></section>';
    const get = id => container.querySelector('#' + id);
    const form = get('rankingCostForm');
    const roleBox = get('costRoles');
    const resultBox = get('rankingCostResults');
    form.addEventListener('submit',event => event.preventDefault());
    let rows;
    try { rows = JSON.parse(state.get('roles') ?? 'null'); } catch { rows = null; }
    if (!Array.isArray(rows) || !rows.length) rows = [
      { role:'Planejamento',modelId:paidModelChoices.find(([id]) => id === 'gpt-6-2-sol')?.[0],effort:'medium',tasks:2 },
      { role:'Executor',modelId:paidModelChoices.find(([id]) => id === 'gpt-6-1-terra')?.[0],effort:'high',tasks:3 },
      { role:'Revisão',modelId:paidModelChoices.find(([id]) => id === 'gpt-6-2-sol')?.[0],effort:'medium',tasks:2 }
    ];
    rows = rows.filter(row => row && typeof row === 'object').slice(0,13);
    if (!rows.length) rows.push({ role:'Executor',tasks:1 });
    const isGo = () => form.elements.system.value === 'go';
    const seatCount = () => {
      const n = integer(form.elements.seats);
      return isGo() && form.elements.plan.value === 'teams' ? Math.max(2, Number.isInteger(n) ? n : 2) : 1;
    };
    const tariffOptions = (modelId, tariff) => {
      const terms = center.apiTariffs(modelId,form.elements.asOf.value);
      return options(terms.length ? terms.map(term => [term.id,term.name]) : [['','Tarifa indisponível nesta data']],tariff);
    };
    function showRoles() {
      roleBox.innerHTML = rows.map((row,i) => '<article class="workbench-card ranking-card" data-cost-index="' + i + '">' +
        dropdown('role','Papel',roles.map(item => [item,item]),row.role) +
        '<div class="workbench-controls">' + (isGo() ?
          dropdown('offer','Oferta Go',optional('Selecione a oferta',goOptions),row.offer,'workbench-wide') +
          decimal('goCost','USD equivalente por tarefa',row.goCost) +
          (form.elements.plan.value === 'teams' ? dropdown('member','Membro',
            Array.from({ length:seatCount() },(_,j) => [String(j+1),'Membro ' + (j+1)]),String(row.member ?? 1)) : '')
          : dropdown('modelId','Modelo',optional('Selecione o modelo',paidModelChoices),row.modelId,'workbench-wide') +
          '<label>Tarifa<select name="tariff">' + tariffOptions(row.modelId,row.tariff) + '</select></label>') +
        dropdown('effort','Esforço planejado',['medium','high','low','xhigh','max','reported'].map(id => [id,center.efforts[id]]),row.effort ?? 'medium') +
        inputNumber('tasks','Tarefas por dia',row.tasks ?? 1,100000) + '</div><button class="workbench-button" type="button" data-remove-role="' +
        i + '"' + (rows.length === 1 ? ' disabled' : '') + '>Remover papel</button></article>').join('');
      get('costAddRole').disabled = rows.length >= roles.length;
    }
    function readRoles() {
      rows = [...roleBox.children].map((item,i) => {
        const fieldValues = Object.fromEntries([...item.querySelectorAll('[name]')].map(input => [input.name,input.value]));
        if (!fieldValues.tariff) delete fieldValues.tariff;
        return { ...rows[i],...fieldValues };
      });
    }
    function stateUrl() {
      const args = {};
      new FormData(form).forEach((value,key) => {
        if (!['role','modelId','tariff','effort','tasks','offer','member','goCost'].includes(key)) args[key] = value;
      });
      args.reasoningIncluded = form.elements.reasoningIncluded.checked ? '1' : '0';
      args.roles = JSON.stringify(rows);
      return paramsFor('cost',args);
    }
    function refresh() {
      get('costApi').hidden = isGo();
      get('costGo').hidden = !isGo();
      const selectedPlan = center.goPlans.find(plan => plan.id === form.elements.plan.value);
      const days = integer(form.elements.days);
      const repeats = integer(form.elements.repeats);
      const budget = decimals(form.elements.budget.value);
      const weeks = integer(form.elements.weeklyDays);
      const roll = integer(form.elements.rollingDays);
      const format = renderCurrency(form.elements.currency.value);
      const seats = seatCount();
      const monthlyPrice = isGo() ? selectedPlan.monthlyUsd * seats : null;
      const usage = Object.fromEntries(['input','cacheRead','cacheWrite','output','reasoning','peakInput'].map(key => [key,integer(form.elements[key])]));
      const estimate = rows.map(row => {
        const offer = isGo() ? paid.find(item => item.id === row.offer) : null;
        const terms = isGo() ? [] : center.apiTariffs(row.modelId,form.elements.asOf.value);
        const tariff = terms.find(item => item.id === (row.tariff || 'standard'));
        const result = isGo() ? { value:offer ? decimals(row.goCost) : null, reason:'Informe uma oferta paga e o custo unitário Go.' } :
          row.modelId && !terms.length ? { value:null, reason:'Sem tarifa documentada para o modelo na data selecionada.' } :
            economics.estimateApi(tariff,{ ...usage,tools:decimals(form.elements.tools.value),reasoningIncluded:form.elements.reasoningIncluded.checked });
        return { ...row,tasks:decimals(row.tasks),unitCost:result.value,offer,tariff,result };
      });
      const result = economics.projectScenario(estimate,{ days,repeats,budget,monthlyPrice });
      const allWindowReady = result?.total != null && Number.isFinite(weeks) && Number.isFinite(roll);
      const activeMembers = [...new Set(estimate.map(item => seats === 1 ? 1 : Math.min(seats, Math.max(1,Number(item.member) || 1))))];
      const usageRows = isGo() && allWindowReady ? activeMembers.map(member => {
        const assignments = estimate.filter(item => seats === 1 || Math.min(seats,Math.max(1,Number(item.member) || 1)) === member);
        const projection = windows.map(([key,label]) => {
          const period = ({ fiveHours:roll,weekly:weeks,monthly:days })[key];
          const values = center.goUsage(selectedPlan.id,assignments.map(item => ({
            id:item.offer.id,spend:item.unitCost * item.tasks * repeats * period
          })));
          return [label,values[key]];
        });
        return '<article class="workbench-card"><h4>' + (seats > 1 ? 'Membro ' + member : 'Franquia do titular') +
          '</h4><dl class="workbench-values">' + projection.map(([label,value]) =>
          costText(label,value.valid ? num(value.percent,'%') + (value.overLimit ? ' · excede a janela' : '') : value.reason)).join('') +
          '</dl></article>';
      }).join('') : '';
      const budgetBasis = isGo() ? monthlyPrice : result?.total;
      resultBox.innerHTML = '<div class="workbench-panel ranking-meta"><h3>Projeção</h3>' +
        (result ? '<dl class="workbench-values">' + costText('Volume',num(result.volume,result.volume === 1 ? ' tarefa' : ' tarefas')) +
          costText(isGo() ? 'Equivalente de uso no Go' : 'Total previsto por API',format(result.total)) +
          (isGo() ? costText('Mensalidade da configuração',format(monthlyPrice)) +
            costText('Mensalidade por tarefa do cenário',format(result.effectiveSubscription)) : '') +
          costText('Saldo do orçamento',Number.isFinite(budgetBasis) ? format(budget - budgetBasis) : 'N/D') + '</dl>' :
          '<p class="workbench-empty">Informe dias, repetições e orçamento válidos.</p>') +
        (form.elements.currency.value === 'BRL' ? '<p class="workbench-meta">Conversão indicativa de ' +
          esc(FX_RATES_DATA.USD_BRL.asOf) + '. Informe o orçamento e as tarifas em USD.</p>' : '') +
        (isGo() ? '<p class="workbench-meta">O orçamento acima usa a mensalidade. As janelas mostram o risco de exceder a franquia, antes de eventual cobrança adicional.</p>' :
          '<p class="workbench-meta">O esforço registra a configuração pretendida. O total usa o consumo de tokens informado.</p>') +
        '</div><div class="workbench-grid ranking-card-grid">' + (result?.rows ?? estimate).map(item => {
          const id = item.offer?.modelId ?? item.modelId;
          return '<article class="workbench-card ranking-card"><h4>' + esc(item.role) + '</h4><p>' +
            (id ? model(id) : 'Selecione um modelo') + ' · ' + esc(center.efforts[item.effort] ?? '') + '</p><dl class="workbench-values">' +
            costText(isGo() ? 'Uso equivalente por tarefa' : 'Estimativa por tarefa',format(item.unitCost)) +
            costText(isGo() ? 'Uso equivalente no cenário' : 'Estimativa no cenário',format(item.cost)) +
            (item.result.band ? costText('Tarifa',item.result.band) : '') + '</dl>' +
            (!Number.isFinite(item.unitCost) ? '<p class="workbench-meta">' + esc(item.result.reason) + '</p>' : '') +
            (item.tariff ? '<p class="workbench-meta">Tarifa consultada em ' + esc(item.tariff.observed) +
              (item.tariff.historical ? ' · registro histórico' : item.tariff.status === 'reference' ? ' · referência do snapshot' : '') +
              '. ' + external(item.tariff.source.url,'Fonte da tarifa') + '</p>' : '') +
            (item.offer ? '<p class="workbench-meta">' + esc(item.offer.notes) + ' ' +
              external('https://opencode.ai/console/go','Fonte da oferta') + '</p>' : '') +
            (item.result.breakdown ? '<details class="workbench-disclosure"><summary>Detalhar cálculo</summary><dl class="workbench-values">' +
              item.result.breakdown.map(part => costText(part.label,num(part.tokens) + ' tokens · ' + format(part.value))).join('') +
              costText('Ferramentas',format(item.result.tools)) + '</dl></details>' : '') + '</article>';
        }).join('') + usageRows + '</div>';
      root.history.replaceState(root.history.state,'',stateUrl());
    }
    form.addEventListener('change',event => {
      const input = event.target;
      readRoles();
      if (input.name === 'workload') {
        const selected = center.workloads.find(item => item.id === input.value);
        form.elements.input.value = selected.inputNewTokens;
        form.elements.cacheRead.value = selected.inputCachedTokens;
        form.elements.cacheWrite.value = 0;
        form.elements.output.value = selected.outputTokens;
        form.elements.peakInput.value = selected.typicalTurns === 1 ? selected.inputNewTokens + selected.inputCachedTokens : '';
      } else if (input.name === 'modelId') {
        const card = input.closest('[data-cost-index]');
        card.querySelector('[name="tariff"]').innerHTML = tariffOptions(input.value,'standard');
        readRoles();
      } else if (['system','plan','seats','asOf'].includes(input.name)) {
        showRoles();
        readRoles();
      }
      refresh();
    });
    get('costAddRole').onclick = () => {
      readRoles();
      rows.push({ role:roles.find(role => !rows.some(item => item.role === role)) ?? roles[0],tasks:1,effort:'medium' });
      showRoles();
      refresh();
      roleBox.lastElementChild.querySelector('[name="role"]').focus();
    };
    roleBox.onclick = event => {
      const remove = event.target.closest('[data-remove-role]');
      if (!remove || rows.length === 1) return;
      readRoles();
      const index = Number(remove.dataset.removeRole);
      rows.splice(index,1);
      showRoles();
      refresh();
      roleBox.children[Math.min(index,rows.length-1)].querySelector('[name="role"]').focus();
    };
    get('costShare').onclick = () => share(stateUrl(),get('rankingCostNotice'));
    showRoles();
    readRoles();
    refresh();
  }

  root.RankingCostView = { render };
})(window);
