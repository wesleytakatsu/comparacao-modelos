/* Registro atual e ofertas Go: dados versionados, sem misturar benchmarks históricos. */
(function(root){
  'use strict';
  const node=typeof module!=='undefined'&&module.exports;
  const d=node?require('./release-catalog-2026.js'):root.RELEASE_CATALOG_2026;
  const prior=node?require('./november-2026.js'):root.NOVEMBER_2026_DATA;
  const historical = Object.values(node ? require('../data.js').AI_MODELS_DATA : AI_MODELS_DATA);
  const families={'OpenAI':'GPT','Anthropic':'Claude','Google':'Gemini','DeepSeek':'DeepSeek','xAI':'Grok'};
  const original = prior.models.map(model => {
    const api = prior.apiSpecifications?.[model.id];
    return {
      ...model, api, family: families[model.provider] ?? model.provider, status: 'released',
      released: api?.released ?? null, contextTokens: api?.contextTokens ?? null,
      maxOutputTokens: api?.maxOutputTokens ?? null, modalities: api?.input ?? (model.vision ? ['text', 'image'] : null),
      openWeights: null, sourceIds: [model.source, api?.source].filter(Boolean).map(id => 'prior:' + id),
      notes: model.summary, extraBenchmarks: []
    };
  });
  const currentModels=[...original,...d.records].map(m=>{const meta=d.modelMetadata?.[m.id];return meta?{...m,...meta,sourceIds:[...new Set([...m.sourceIds,...meta.sourceIds])]}:m;});
  const byId=new Map(currentModels.map(m=>[m.id,m]));
  const offers=[...d.go.offers,...d.go.utility];
  const consoleOffers=d.console?.offers??[];
  const lifecycle=d.lifecycle??[];
  const statusLabels={released:'Lançado',preview:'Preview',provisional:'Provisório',specialized:'Especializado',temporary:'Temporário',deprecated:'Descontinuação anunciada'};
  const historicalStatus = { active: 'Ativo', stable: 'Estável', legacy: 'Legado', superseded: 'Substituído' };
  const modalityLabels = { text: 'Texto', image: 'Imagem', audio: 'Áudio', video: 'Vídeo', pdf: 'PDF', document:'Documento' };
  const esc=v=>String(v??'N/D').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=v=>v==null?'N/D':typeof v==='number'?v.toLocaleString('pt-BR',{maximumFractionDigits:5}):String(v);
  const usd=v=>v==null?'N/D':'US$ '+fmt(v);
  const src=(id,label=id)=>{const s=id?.startsWith('prior:')?{url:prior.sources[id.slice(6)],kind:'Snapshot anterior'}:d.sources[id];return s?.url?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>':'Fonte pendente';};
  const modelLink=(id,label)=>'<a href="#model/'+encodeURIComponent(id)+'">'+esc(label??byId.get(id)?.name??id)+'</a>';
  const section=(title,body)=>'<section class="content-box nov-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
  const table=(cols,rows)=>'<div class="table-responsive"><table class="data-table nov-table"><thead><tr>'+cols.map(v=>'<th scope="col">'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((v,i)=>'<'+(i?'td':'th scope="row"')+'>'+(v&&typeof v==='object'&&'html'in v?v.html:esc(fmt(v)))+'</'+(i?'td':'th')+'>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const link=(html)=>({html});
  const offerFor=id=>d.go.offers.find(o=>o.modelId===id);
  const searchText=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const searchMatch=(q,values)=>searchText(values.join(' ')).includes(searchText(q).trim());
  function filterModels(query='',family='',status=''){return currentModels.filter(m=>(!family||m.family===family)&&(!status||m.status===status)&&searchMatch(query,[m.name,m.provider,m.id,m.notes]));}
  function filterOffers(query='',kind=''){return offers.filter(o=>(!kind||(o.access??o.type)===kind)&&searchMatch(query,[o.name,o.apiId,o.notes,o.modelId]));}
  function allowanceUsage(plan,window,entries){
    const factor=d.go.windows[window];
    if(!d.go.plans.some(p=>p.id===plan)||!Number.isFinite(factor)||factor<=0||!Array.isArray(entries))return {valid:false,reason:'Plano, período ou consumo inválido.'};
    let fraction=0;
    for(const e of entries){
      const o=offers.find(o=>o.id===e.id);
      if(!o||typeof e.spend!=='number'||!Number.isFinite(e.spend)||e.spend<0)return {valid:false,reason:'Informe um consumo válido.'};
      if(e.spend===0)continue;
      if(o.access==='temporary-free'||o.availability==='conflicting'||!(o.allowance?.[plan]>0))return {valid:false,reason:'Oferta gratuita, incerta ou sem franquia confirmada não pode ser projetada.'};
      fraction+=e.spend/(o.allowance[plan]*factor);
    }
    return {valid:true,fraction,percent:fraction*100,remaining:Math.max(0,1-fraction),overLimit:fraction>1+1e-10};
  }
  const score=(m,e)=>m.efforts?.[e]?.intelligence??null;
  const hasMeasurement = m => Object.values(m.efforts ?? {}).some(run => Number.isFinite(run?.intelligence));
  const providerName = m => m.providerName ?? m.provider;
  const modelStatus = m => statusLabels[m.status] ?? historicalStatus[m.status] ?? m.status;
  const modelPath = id => '#model/' + encodeURIComponent(id);
  const comparisonPath = (route, ids) => route + '?models=' + encodeURIComponent(ids.join(','));
  const linkTo = (href, label, css = 'workbench-button') =>
    '<a class="' + css + '" href="' + esc(href) + '">' + esc(label) + '</a>';
  const valueGrid = entries => '<dl class="workbench-values">' + entries.map(([label, value]) =>
    '<div><dt>' + esc(label) + '</dt><dd>' + esc(fmt(value)) + '</dd></div>').join('') + '</dl>';
  const disclosure = (title, body) => '<details class="content-box nov-section workbench-disclosure"><summary>' +
    esc(title) + '</summary>' + body + '</details>';
  const options = entries => entries.map(([value, label]) =>
    '<option value="' + esc(value) + '">' + esc(label) + '</option>').join('');
  const modelInputs = m => Array.isArray(m.modalities) ? m.modalities : m.modalities?.input ?? [];
  const formatModalities = values => values?.length ? values.map(value => modalityLabels[value] ?? value).join(', ') : null;
  function catalogRows(models){return models.map(m=>[link(modelLink(m.id,m.name)),m.provider,statusLabels[m.status]??m.status,m.released,m.contextTokens,m.modalities?.join(', '),score(m,'medium'),score(m,'high'),score(m,'reported'),Object.values(m.efforts??{}).map(e=>e.benchmarkVersion??d.benchmarkVersion).filter((v,i,a)=>a.indexOf(v)===i).join(', '),offerFor(m.id)?(offerFor(m.id).availability==='conflicting'?'Divergente':'Listado'):'—']);}
  function catalogTable(models){return table(['Modelo','Provedor','Status','Lançamento','Contexto aprox.','Entrada','AA M','AA H','AA sem equivalência','Versão AA','Go'],catalogRows(models));}
  const lifecycleTable=()=>table(['Plataforma','Modelo','Data','Evento','Substituto','Fonte'],lifecycle.map(([platform,model,date,event,successor,source])=>[platform,model,date,event,successor,link(src(source))]));
  const consoleTable=(list=consoleOffers)=>table(['Modelo','API ID','Endpoint','Entrada / cache / saída / gravação (USD/M)','Contexto longo (USD/M)','Condição','Fonte'],list.map(o=>[byId.has(o.modelId)||historical.some(m=>m.id===o.modelId)?link(modelLink(o.modelId,o.name)):o.name,o.apiId,o.endpoint,[o.price?.input,o.price?.cacheRead,o.price?.output,o.price?.cacheWrite].map(fmt).join(' / '),o.price?.longContext?'Acima de '+fmt(o.price.longContext.threshold)+' tokens: '+[o.price.longContext.input,o.price.longContext.cacheRead,o.price.longContext.output,o.price.longContext.cacheWrite].map(fmt).join(' / '):null,o.notes,link(src(o.price?.source))]));
  const billingTable=()=>table(['Plano','Meses','Total USD','USD/mês'],d.go.plans.flatMap(p=>(p.billingTerms??[]).map(t=>[p.name,t.months,usd(t.totalUsd),usd(t.monthlyUsd)])))+'<p>'+esc(d.go.billingNote)+' '+src(d.go.billingSource)+'</p>';
  const subscriptionTable=()=>table(['Provedor','Plano','Superfície','Regra atual','Fonte'],(d.subscriptionUpdates??[]).map(([provider,plan,surface,rule,source])=>[provider,plan,surface,rule,link(src(source))]));
  const researchTable=(id=null,group=null)=>(d.researchCohorts??[]).filter(c=>(!group||(group==='blender'?c.id.startsWith('blender-'):!c.id.startsWith('blender-')))&&(!id||c.rows.some(r=>r[0]===id))).map(c=>{const rows=c.rows.filter(r=>!id||r[0]===id);return disclosure(c.title,'<p>'+esc(c.note)+' '+src(c.source)+'</p>'+table(['Modelo','Configuração','Resultado ('+c.unit+')',c.costUnit,'Fonte'],rows.map(([key,name,effort,score,cost])=>[byId.has(key)||historical.some(m=>m.id===key)?link(modelLink(key,name)):name,effort,score,cost==null?null:usd(cost),link(src(c.rowSources?.[key]??c.source))])));}).join('');
  const sourcesTable=()=>table(['Fonte','Tipo','Data da coleta'],Object.entries(d.sources).map(([id,s])=>[link(src(id)),s.kind,s.date]));
  function catalogCard(m) {
    const isCurrent = byId.has(m.id);
    const price = isCurrent ? (m.pricing?.status==='provisional'?null:m.pricing?.next?.effectiveFrom<=d.date?m.pricing.next.input:m.pricing?.input) : m.pricing?.standard?.input;
    const scores = ['medium', 'high'].map(effort => score(m, effort));
    const otherEffort = ['reported','max','xhigh','low','none'].find(e=>Number.isFinite(score(m,e)));
    const measurements = scores.some(Number.isFinite)
      ? [['AA Medium', scores[0]], ['AA High', scores[1]]]
      : otherEffort
        ? [['AA '+(otherEffort==='reported'?'sem equivalência':otherEffort), score(m, otherEffort)], ['Contexto', m.contextTokens]]
        : [['Contexto', m.contextTokens ?? m.contextWindow], ['Entrada', formatModalities(modelInputs(m))]];
    const meta = [providerName(m), modelStatus(m), isCurrent ? null : 'Histórico'].filter(Boolean).join(' · ');
    return '<article class="workbench-card"><div><h3>' + modelLink(m.id, m.name) +
      '</h3><span class="workbench-meta">' + esc(meta + (hasMeasurement(m)?' · AA '+[...new Set(Object.values(m.efforts??{}).map(e=>e.benchmarkVersion??d.benchmarkVersion))].join(', '):'')) + '</span></div>' +
      valueGrid([...measurements, ['Entrada / 1M tokens', price == null ? null : usd(price)]]) +
      '<button type="button" class="workbench-button" data-pick="' + esc(m.id) +
      '" aria-pressed="false" aria-label="Incluir ' + esc(m.name) + ' na comparação">Comparar</button></article>';
  }

  function renderCatalog() {
    const el = document.getElementById('releaseCatalogContainer');
    if (!el || el.dataset.rendered === 'true') return;
    el.dataset.rendered = 'true';
    const all = [...currentModels, ...historical.filter(m => !byId.has(m.id))];
    const groups = new Map([['all', all], ['current', currentModels], ['historical', historical]]);
    const providers = [...new Set(all.map(providerName))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    const statuses = [...new Map(all.map(m => [m.status, modelStatus(m)]))].sort((a, b) => a[1].localeCompare(b[1], 'pt-BR'));
    const groupLabels = { all: 'Todos', current: 'Atuais', historical: 'Históricos' };
    const pageSize = 12;

    el.innerHTML = '<section class="workbench-panel" aria-label="Busca e filtros"><div class="workbench-actions" role="group" aria-label="Catálogo">' +
      [...groups].map(([key, models]) => '<button type="button" class="workbench-button" data-group="' + key +
        '" aria-pressed="' + (key === 'all') + '">' + groupLabels[key] + ' · ' + models.length + '</button>').join('') +
      '</div><div class="workbench-controls"><label class="workbench-wide">Buscar modelo<input type="search" data-query placeholder="Nome, ID ou família"></label>' +
      '<label>Provedor<select data-provider>' + options([['', 'Todos'], ...providers.map(p => [p, p])]) + '</select></label>' +
      '<label>Status<select data-model-status>' + options([['', 'Todos'], ...statuses]) + '</select></label>' +
      '<label>Modalidade de entrada<select data-modality>' + options([['', 'Todas'], ...Object.entries(modalityLabels)]) + '</select></label>' +
      '<label>Ordenar por<select data-sort>' + options([['default', 'Catálogo'], ['name', 'Nome'], ['medium', 'AA Medium (por versão)'], ['high', 'AA High (por versão)']]) + '</select></label>' +
      '<label class="workbench-check"><input type="checkbox" data-measured> Com medição AA (versão indicada)</label></div></section>' +
      '<div class="workbench-compare-bar" data-shortlist hidden><div class="workbench-actions" data-selected-models></div>' +
      '<div class="workbench-toolbar"><span class="workbench-meta" data-pick-hint role="status"></span><div class="workbench-actions" data-compare-links></div></div></div>' +
      '<div class="workbench-toolbar"><p class="workbench-meta" role="status" data-count></p><button type="button" class="workbench-button" data-reset hidden>Limpar filtros</button></div>' +
      '<div class="workbench-grid" data-results></div><div class="workbench-toolbar"><button type="button" class="workbench-button" data-more hidden>Mostrar mais modelos</button></div>' +
      disclosure('Modelagem 3D no Blender — benchmarks por tarefa, qualidade, custo e tempo','<p>Compare modelos por tipo de trabalho. BlenderArena avalia produção e geometria; BlenderWorld avalia projetos editáveis; MCP avalia agentes em Blender real; preferência GLB compara aparência. Não combine escalas ou protocolos. <a href="#multimodal">Geradores de malhas e texturas</a> · <a href="#colab">Colab</a>.</p>'+researchTable(null,'blender')) +
      disclosure('Avaliações novas: coortes versionadas',researchTable(null,'other')) +
      disclosure('Mudanças na metodologia e API AA',table(['Avaliação / API','Data','Impacto','Fonte'],(d.researchWatch??[]).map(([name,date,note,source])=>[name,date,note,link(src(source))]))) +
      disclosure('Mídia e serviços especializados',table(['Serviço','Provedor','Tipo','Detalhes','Fonte'],d.specials.map(s=>[s.name,s.provider,s.type,s.notes,link(src(s.source))]))) +
      disclosure('Famílias auditadas e variantes em observação',table(['Provedor','Família','Resultado'],d.familyAudit) +
        table(['Modelo','Situação','Fonte'],d.watch.map(([a,b,c])=>[a,b,link(src(c))]))) +
      disclosure('Ciclo de vida e descontinuações',lifecycleTable()) +
      disclosure('Assinaturas e disponibilidade — regras atuais',subscriptionTable()) +
      disclosure('OpenCode Console / Zen — ofertas PAYG verificadas',consoleTable()+table(['Oferta gratuita temporária','Observação','Fonte'],(d.console?.free??[]).map(o=>[o.name,o.notes,link(src(o.source))]))) +
      disclosure('Tarifas e mudanças programadas',table(['Modelo','Condição','Fonte'],d.pricingNotes.map(([a,b,c])=>[a,b,link(src(c))]))) +
      disclosure('Metodologia e fontes','<ul>'+d.methodology.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>'+sourcesTable());

    const find = selector => el.querySelector(selector);
    const fields = [...el.querySelectorAll('input, select')];
    const buttons = [...el.querySelectorAll('[data-group]')];
    const selected = new Map();
    let group = 'all';
    let limit = pageSize;

    function updateSelection() {
      const ids = [...selected.keys()];
      const currentIds = ids.filter(id => byId.has(id));
      const historicalIds = ids.filter(id => !byId.has(id));
      find('[data-shortlist]').hidden = ids.length === 0;
      find('[data-selected-models]').innerHTML = ids.map(id => '<button type="button" class="workbench-button" data-remove="' +
        esc(id) + '" aria-label="Remover ' + esc(selected.get(id)) + '">' + esc(selected.get(id)) + ' ×</button>').join('');
      const counts = ids.length + '/4 selecionados';
      const compareLinks = [
        [currentIds, '#november-2026', 'Comparar atuais'],
        [historicalIds, '#compare', 'Comparar históricos']
      ].filter(([list]) => list.length >= 2);
      find('[data-pick-hint]').textContent = compareLinks.length
        ? counts : counts + ' · escolha dois do mesmo catálogo para comparar.';
      find('[data-compare-links]').innerHTML = compareLinks.map(([ids, route, label]) =>
        linkTo(comparisonPath(route, ids), label, 'workbench-button workbench-button-primary')).join('');
      for (const button of el.querySelectorAll('[data-pick]')) {
        const id = button.dataset.pick;
        const isSelected = selected.has(id);
        button.textContent = isSelected ? 'Incluído' : 'Comparar';
        button.setAttribute('aria-pressed', String(isSelected));
        button.disabled = !isSelected && ids.length === 4;
      }
    }

    function updateResults() {
      const query = find('[data-query]').value;
      const provider = find('[data-provider]').value;
      const status = find('[data-model-status]').value;
      const modality = find('[data-modality]').value;
      const sort = find('[data-sort]').value;
      const measured = find('[data-measured]').checked;
      const models = groups.get(group).filter(m =>
        (!provider || providerName(m) === provider) && (!status || m.status === status) &&
        (!modality || modelInputs(m).includes(modality)) && (!measured || hasMeasurement(m)) &&
        searchMatch(query, [m.name, providerName(m), m.id, m.family]));
      if (sort === 'name') models.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
      if (sort === 'medium' || sort === 'high') {
        const version=m=>Number.isFinite(score(m,sort))?(m.efforts?.[sort]?.benchmarkVersion??d.benchmarkVersion):'';
        models.sort((a, b) => version(b).localeCompare(version(a),undefined,{numeric:true}) || (score(b, sort) ?? -Infinity) - (score(a, sort) ?? -Infinity) || a.name.localeCompare(b.name, 'pt-BR'));
      }
      const shown = Math.min(limit, models.length);
      find('[data-count]').textContent = models.length ? shown + ' de ' + models.length + ' modelos' + (sort==='medium'||sort==='high'?' · agrupados por versão AA':'') : 'Nenhum modelo encontrado';
      find('[data-reset]').hidden = !(query || provider || status || modality || measured || sort !== 'default' || group !== 'all');
      find('[data-more]').hidden = shown === models.length;
      find('[data-results]').innerHTML = shown ? models.slice(0, shown).map(catalogCard).join('') :
        '<p class="workbench-empty">Tente outro termo ou limpe os filtros.</p>';
      updateSelection();
    }

    fields.forEach(field => field.addEventListener('input', () => {
      limit = pageSize;
      updateResults();
    }));
    function setGroup(next) {
      group = next;
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.group === group)));
      limit = pageSize;
      updateResults();
    }

    el.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.group) setGroup(button.dataset.group);
      if (button.hasAttribute('data-reset')) {
        fields.forEach(field => {
          if (field.type === 'checkbox') field.checked = false;
          else if (field.tagName === 'SELECT') field.selectedIndex = 0;
          else field.value = '';
        });
        setGroup('all');
        find('[data-query]').focus();
      }
      if (button.hasAttribute('data-more')) {
        const previous = limit;
        limit += pageSize;
        updateResults();
        el.querySelectorAll('[data-results] article h3 a')[previous]?.focus();
      }
      const id = button.dataset.remove ?? button.dataset.pick;
      if (id) {
        if (selected.has(id)) selected.delete(id);
        else if (selected.size < 4) selected.set(id, all.find(m => m.id === id).name);
        updateSelection();
        if (button.dataset.remove) {
          const replacement = [...el.querySelectorAll('[data-pick]')].find(x => x.dataset.pick === id);
          (replacement ?? find('[data-query]')).focus();
        }
      }
    });
    updateResults();
  }
  function offersTable(list,plan,window){
    const factor=d.go.windows[window]??1;
    return table(['Modelo / serviço','Tipo / disponibilidade','API ID','Franquia USD','Req. estimadas 5h','Entrada / cache / saída (USD/M)','Retenção / treinamento','Observação','Fonte'],list.map(o=>[
      o.modelId?link(modelLink(o.modelId,o.name)):o.name,(o.access??o.type)+(o.availability==='conflicting'?' · divergente':''),o.apiId,
      o.access==='temporary-free'?'Free temporário':o.allowance?.[plan]==null?null:usd(o.allowance[plan]*factor),
      o.requests5h?.[plan]??null,[o.price?.input,o.price?.cacheRead,o.price?.output].map(fmt).join(' / ')+(o.price?.status==='provisional'?' *':''),
      o.privacy ? [o.privacy.retentionDays==null?'Dias N/D':o.privacy.retentionDays+' dias',o.privacy.zdr?'ZDR':'sem ZDR',o.privacy.training===true?'treinamento permitido':o.privacy.training===false?'sem treinamento':'treinamento N/D',o.privacy.validThrough?'até '+o.privacy.validThrough:null].filter(Boolean).join(' · '):null,
      o.notes,link(src(o.source))]));
  }
  function renderGo(){
    const el=document.getElementById('goCurrentContainer');if(!el)return;
    const paid=offers.filter(o=>o.access!=='temporary-free'&&o.availability!=='conflicting');
    el.innerHTML='<p>OpenCode Go · snapshot '+esc(d.date)+' · '+d.go.offers.length+' ofertas do catálogo e '+d.go.utility.length+' utilitários. Disponibilidade por conta, região e capacidade pode variar. '+src('goDec')+' · '+src('goDocsDec')+'</p>'+
      section('Planos atuais',table(['Plano','Mensal por membro','Mínimo de membros'],d.go.plans.map(p=>[p.name,usd(p.monthlyUsd),p.minMembers]))+billingTable()+'<p>Go Teams: franquia por membro. Preços promocionais e ofertas Free não constituem garantia futura.</p>')+
      section('Ofertas e limites','<div class="nov-controls"><label>Plano <select data-plan>'+d.go.plans.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('')+'</select></label><label>Período <select data-window><option value="fiveHours">5 horas</option><option value="weekly">Semana</option><option value="monthly" selected>Mês</option></select></label><label>Buscar <input data-query type="search"></label><label>Tipo <select data-kind><option value="">Todos</option><option value="subscription">Assinatura</option><option value="contributor">Contributor</option><option value="temporary-free">Free temporário</option><option value="embedding">Embedding</option><option value="decision">Decision</option></select></label></div><p>Limite de cinco horas = 20% da franquia mensal; semanal = 50%. Todas as janelas se aplicam em conjunto. * Tarifas de tokens de fonte secundária (provisórias), não preços de API direta.</p><div data-offers></div>')+
      section('Simulador de uso proporcional','<p>Informe o valor em USD efetivamente consumido por cada modelo na janela escolhida, não o valor da mensalidade. A soma das frações é comparada a 100%; os limites não são independentes.</p><div class="nov-controls">'+[0,1,2].map((n)=>'<label>Modelo '+(n+1)+' <select data-mix-model>'+paid.map(o=>'<option value="'+esc(o.id)+'">'+esc(o.name)+'</option>').join('')+'</select></label><label>Consumo USD '+(n+1)+' <input data-mix-spend type="number" min="0" step="0.01" value="0"></label>').join('')+'</div><p data-mix-result aria-live="polite"></p>')+
      section('OpenCode Console / Zen (PAYG, não incluído em Go)',consoleTable())+
      section('Ciclo de vida por plataforma',lifecycleTable())+
      section('APIs, clientes e mudanças','<p>Catálogo: <a href="'+esc(d.go.api)+'">'+esc(d.go.api)+'</a> · Uso: <a href="'+esc(d.go.usage)+'">'+esc(d.go.usage)+'</a>. Consulta autenticada não realizada. Endpoint não confirmado permanece N/D.</p>'+table(['Serviço','API ID','Endpoint','Fonte'],offers.map(o=>[o.name,o.apiId,o.endpoint,link(src(o.source))]))+
      table(['Modelo removido ou não listado','Observação'],d.go.removedOrUnlisted)+table(['Cliente / ferramenta','Observação'],d.go.clients)+
      '<p>'+esc(d.go.note)+'</p>')+section('Fontes Go',d.go.sourceIds.map(id => src(id)).join(' · '));
    const find=s=>el.querySelector(s);
    const update=()=>{const plan=find('[data-plan]').value,window=find('[data-window]').value;
      find('[data-offers]').innerHTML=offersTable(filterOffers(find('[data-query]').value,find('[data-kind]').value),plan,window);
      const ids=Array.from(el.querySelectorAll('[data-mix-model]'),x=>x.value);
      const inputs=Array.from(el.querySelectorAll('[data-mix-spend]'));
      const result=inputs.some(x=>x.value===''||!x.checkValidity())?{valid:false,reason:'Informe valores não negativos.'}:allowanceUsage(plan,window,ids.map((id,i)=>({id,spend:Number(inputs[i].value)})));
      find('[data-mix-result]').textContent=result.valid?'Uso projetado: '+fmt(result.percent)+'% · Restante: '+fmt(result.remaining*100)+'%'+(result.overLimit?' · Excede a franquia.':' · Dentro da franquia.') :result.reason;};
    el.querySelectorAll('input,select').forEach(x=>x.addEventListener('input',update));update();
  }
  function weightEstimate(id){
    const m=byId.get(id),p=m?.parameters;
    if(m?.openWeights!==true||!Number.isFinite(p?.totalBillions)||p.totalBillions<=0)return null;
    const main=p.totalBillions, extra=(p.ngramEmbeddingBillions??0)+(p.mtpBillions??0)+(p.engramBillions??0);
    return {main,extra,rows:[4,8,16].map(bits=>({bits,mainGB:main*bits/8,totalGB:(main+extra)*bits/8}))};
  }
  function detailHtml(id){
    const m = byId.get(id);
    if (!m) return '<p>Modelo não encontrado.</p>';
    const weights=weightEstimate(id);
    const p = m.pricing;
    const activePrice = p?.next?.effectiveFrom<=d.date ? {...p,...p.next} : p;
    const matchingOffers = d.go.offers.filter(offer => offer.modelId === id);
    const effortNames = {
      none: 'Sem raciocínio', minimal: 'Minimal', low: 'Low', medium: 'Medium', high: 'High',
      xhigh: 'XHigh', max: 'Max', persistent: 'Persistent (modo separado)', reported: 'Publicado (sem equivalência)'
    };
    const effortRows = d.efforts.filter(e => m.efforts?.[e]).map(e => {
      const run = m.efforts[e];
      return [effortNames[e]+' · AA '+(run.benchmarkVersion??d.benchmarkVersion), run.intelligence, run.costUsd, run.minutes, run.terminal, run.frontier, run.automation,
        link(src(run.source ?? 'prior:' + m.source)+(run.codingSource?' · '+src(run.codingSource,'Testes de código'):'')), run.observedAt??(d.sources[run.source]?.date??prior.date), run.codingStatus === 'provisional' ? 'Código provisório' : null];
    });
    const detailTables = prior.tables.map(t => ({ ...t, rows: t.rows.filter(row => row[0] === id) }))
      .filter(t => t.rows.length);
    const extra = m.extraBenchmarks ?? [];
    const variants = prior.pricingVariants.filter(variant => variant.id === id);
    const observations = [...new Set([m.notes, m.summary].filter(Boolean))];
    const measuredSummary = [
      ['AA Medium ('+(m.efforts?.medium?.benchmarkVersion??d.benchmarkVersion)+')', score(m, 'medium')], ['AA High ('+(m.efforts?.high?.benchmarkVersion??d.benchmarkVersion)+')', score(m, 'high')],
      ['USD/tarefa Medium', m.efforts?.medium?.costUsd == null ? null : usd(m.efforts.medium.costUsd)],
      ['USD/tarefa High', m.efforts?.high?.costUsd == null ? null : usd(m.efforts.high.costUsd)]
    ];
    const summary = measuredSummary.some(([, value]) => value != null) ? measuredSummary : [
      ['AA '+(['reported','max','xhigh','low','none'].find(e=>Number.isFinite(score(m,e)))??'sem equivalência'), ['reported','max','xhigh','low','none'].map(e=>score(m,e)).find(Number.isFinite)], ['Contexto', m.contextTokens],
      ['Entrada / 1M tokens', activePrice?.input == null || p?.status==='provisional' ? null : usd(activePrice.input)],
      ['Modalidades de entrada', formatModalities(modelInputs(m))]
    ];
    const priceLabels = {
      input: 'Entrada', cacheRead: 'Leitura de cache', output: 'Saída',
      cacheWrite5m: 'Gravação de cache (5 min)', cacheWrite30m: 'Gravação de cache (30 min)',
      cacheWrite1h: 'Gravação de cache (1 h)', cacheWrite12h: 'Gravação de cache (12 h)'
    };
    const priceBody = p ? table(['Tarifa da API', 'USD por milhão de tokens'],
      Object.entries(priceLabels).map(([key, label]) => [label, p[key] == null ? null : usd(p[key])])
        .filter(([label, value], i) => i < 3 || value != null)) +
      (p.longContext ? '<p>Acima de '+fmt(p.longContext.threshold)+' tokens de entrada: tarifa aplicada a toda a requisição.</p>'+table(['Tarifa de contexto longo','USD/M'],Object.entries(priceLabels).filter(([k])=>p.longContext[k]!=null).map(([k,label])=>[label,usd(p.longContext[k])])) : '')+
      (p.batchMultiplier&&!p.fastMultiplier?'<p>Batch: '+fmt(p.batchMultiplier)+'× entrada/saída Standard; cache conforme fonte.</p>':'')+
      (p.fastMultiplier?'<p>Fast: '+fmt(p.fastMultiplier)+'× Standard. Batch: '+fmt(p.batchMultiplier)+'× Standard, mesma faixa de contexto.</p>':'')+
      (['batch','flex','priority','fastApi','fast'].some(k=>p[k])?table(['Modalidade API','Entrada USD/M','Cache lido USD/M','Saída USD/M'],['batch','flex','priority','fastApi','fast'].filter(k=>p[k]).map(k=>[k,usd(p[k].input),usd(p[k].cacheRead),usd(p[k].output)])):'')+
      (p.freeTier?'<p>Free Tier: '+esc(p.freeTierNote??'Sujeito a limites da plataforma.')+'</p>':'')+
      (p.status==='provisional'?'<p>Tarifa provisória, fora da projeção econômica.</p>':'')+(p.next?.effectiveFrom<=d.date?'<p>Tarifa inicial histórica; a tarifa seguinte já está vigente na data do catálogo.</p>':'')+(p.surface ? '<p>Acesso: ' + esc(p.surface) + '.</p>' : '') +
      (p.validThrough ? '<p>Tarifa válida até ' + esc(p.validThrough) + '.</p>' : '') +
      '<p>' + src(p.source ?? 'prior:' + m.source) + '</p>' :
      '<p>Tarifa de API direta indisponível nesta coleta.</p>';
    return '<nav class="workbench-actions workbench-detail-links" aria-label="Ações do dossiê">' +
      linkTo('#releases', 'Voltar para modelos') +
      linkTo(comparisonPath('#november-2026', [id]), 'Comparar este modelo', 'workbench-button workbench-button-primary') +
      linkTo(comparisonPath('#task-comparisons', [id]), 'Resultados por tarefa') +
      '</nav><div class="workbench-heading"><h2>' + esc(m.name) + '</h2><p>' +
      esc([providerName(m), m.family, modelStatus(m)].filter(Boolean).join(' · ')) + '</p></div>' +
      '<section class="workbench-panel" aria-label="Resumo do modelo">' + valueGrid(summary) +
      observations.map(note => '<p class="workbench-meta">' + esc(note) + '</p>').join('') +
      '<p class="workbench-meta">Dados de ' + esc(d.date) + ' · N/D = dado indisponível.</p></section>' +
      '<div data-model-task-evidence></div>' +
      disclosure('Desempenho por esforço', effortRows.length
        ? '<p>Índice, custo e tempo do AA na versão indicada em cada linha. Não comparar versões distintas como ranking único.</p>' +
          table(['Esforço','Índice AA','USD/tarefa AA','Min/tarefa AA','Terminal 4.1 %','Frontier 2.0 %','Automation %','Fonte','Coleta','Observação'], effortRows)
        : '<p>Sem execução comparável registrada para este modelo.</p>') +
      disclosure('Especificações e capacidades', table(['Campo','Valor'], [
        ['ID no catálogo', m.id], ['Lançamento',m.released], ['Contexto aproximado (tokens)',m.contextTokens],
        ['Saída máxima no modo padrão (tokens)',m.maxOutputTokens], ['Modalidades de entrada',formatModalities(modelInputs(m))],
        ...(m.api ? [
          ['ID na API do provedor', m.api.id], ['Modalidades de saída', formatModalities(m.api.output)],
          ...(m.api.maxInputTokens ? [['Entrada máxima (tokens)', m.api.maxInputTokens]] : []),
          ...(m.api.longDecodeTokens ? [['Saída no modo long decode (tokens, dentro do contexto total)', m.api.longDecodeTokens]] : []),
          ...(m.api.defaultEffort ? [['Esforço padrão da API', m.api.defaultEffort]] : []),
          ['Proveniência', link(src(d.sources[m.api.source]?m.api.source:'prior:' + m.api.source, 'Documentação do provedor'))]
        ] : []),
        ['Pesos abertos',m.openWeights == null ? null : m.openWeights ? 'Sim' : 'Não'],
        ['Disponibilidade dos pesos',m.weightAvailability], ['Licença',m.license], ['ID de API / repositório',m.apiId], ['Runtimes locais',m.localRuntimes?.join(', ')], ['Corte de conhecimento',m.knowledgeCutoff], ['Níveis de esforço suportados pela API',m.supportedEfforts?.join(', ')], ['Entrada máxima (tokens)',m.maxInputTokens], ['API disponível desde',m.apiReleased], ['Esforço recomendado',m.recommendedEffort], ['Esforço padrão',m.defaultEffort], ['Retirada não antes de',m.earliestRetirement], ['Contexto unificado',m.contextUnified?'Sim':null], ['Long decode (dentro do contexto total)',m.longDecodeTokens], ['Modalidades de saída',formatModalities(m.outputModalities)],
        ['Ciclo de vida',m.lifecycle ? m.lifecycle.action+' em '+m.lifecycle.effectiveDate+' → '+m.lifecycle.replacement : null],
        ['Artefato dos pesos',m.modelCard?link('<a href="'+esc(m.modelCard)+'" target="_blank" rel="noopener noreferrer">Model card ↗</a>'):null], ['Quantização',m.quantization], ['Alias de',m.canonicalId?link(modelLink(m.canonicalId)):null], ['Arquitetura',m.architecture??m.architectureType], ['Parâmetros',m.parameters ? JSON.stringify(m.parameters) : null],
        ['Predecessor',m.predecessor ? link(modelLink(m.predecessor)) : null],
        ['Esforço recomendado no snapshot',m.recommended], ['Harness sugerido no snapshot',m.harness]
      ])) +
      (m.technicalSections??[]).map(s=>disclosure(s.title,table(['Campo','Detalhes','Fonte'],s.rows.map(([k,value,source])=>[k,value,link(src(source))])))).join('')+
      (m.capabilities?.tools?disclosure('Ferramentas e limites da API',table(['Recurso','Disponibilidade'],[['Streaming',m.capabilities.streaming?'Sim':'Não'],['Function calling',m.capabilities.functionCalling?'Sim':'Não'],['Structured outputs',m.capabilities.structuredOutputs?'Sim':'Não'],['Fine-tuning',m.capabilities.fineTuning?'Sim':'Não'],['Fast',m.capabilities.fast?'Sim':'Não'],['Ultrafast',m.capabilities.ultrafast?'Sim':'Não'],['Persistent',m.persistentMode?'Sim — modo separado do esforço fixo':'Não'],['Ferramentas',m.capabilities.tools.join(', ')]])+table(['Tier','RPM','TPM'],m.capabilities.rateLimits??[])):'')+
      (m.hardwareProfiles?.length?disclosure('Receitas de hardware documentadas pelo fabricante', '<p>Configurações específicas da variante; não representam requisitos universais.</p>'+table(['Contexto','Sequências concorrentes','GPU (GB)','Receita (GB)','KV cache','Draft tokens','Fonte'],m.hardwareProfiles.map(p=>[p.contextTokens,p.concurrency,p.gpuMemoryGb,p.recipeGb,p.kvCache,p.draftTokens,link(src(p.source))]))):'')+
      (weights ? disclosure('Estimativa de armazenamento dos pesos', '<p>Estimativa teórica em GB decimais; não é VRAM mínima. Usa parâmetros totais, não apenas ativos. Exclui KV cache, metadados de quantização, buffers e overhead. Componentes adicionais podem usar precisão diferente ou ser opcionais.</p>'+table(['Bits por peso','Pesos principais (GB)','Incluindo componentes adicionais declarados (GB)'],weights.rows.map(r=>[r.bits,r.mainGB,r.totalGB]))) : '') +
      disclosure('Tarifas de API e variantes', priceBody +
        ((m.pricingVariants??[]).length?table(['Variante','API ID','Entrada','Cache','Saída','Gravação 5m','Gravação 1h','Fonte'],m.pricingVariants.map(x=>[x.label,x.apiId,usd(x.input),usd(x.cacheRead),usd(x.output),usd(x.cacheWrite5m),usd(x.cacheWrite1h),link(src(x.source))])):'')+
        (variants.length ? table(['Variante','Entrada (USD/M)','Cache lido (USD/M)','Saída (USD/M)','Fonte'],
          variants.map(v => [v.label,usd(v.input),usd(v.cacheRead),usd(v.output),link(src('prior:' + v.source))])) : '') +
        (p?.next ? table(['Mudança de tarifa','Valor'],Object.entries(p.next).map(([key,value]) =>
          [priceLabels[key] ?? key, priceLabels[key] && typeof value === 'number' ? usd(value) : value])) : '')) +
      disclosure('Visão, 3D, agentes e outros benchmarks',
        (extra.length ? table(['Benchmark','Resultado','Esforço','Natureza / configuração','Fonte'], extra.map(b =>
          [b.benchmark ?? b.name, (b.value ?? b.score) + ' ' + (b.unit === 'percent' ? '%' : (b.unit ?? '')),
            effortNames[b.effort] ?? b.effort, [b.nature==='vendor'?'Fabricante':b.nature==='independent'?'Independente':b.nature==='secondary'?'Compilação secundária':null,b.configuration].filter(Boolean).join(' · ')||null, link(src(b.source))])) : '') +
        detailTables.map(t => section(t.title, '<p>' + esc(t.status === 'verified' ? 'Verificado. ' : 'Provisório. ') +
          esc(t.note) + ' ' + src(t.source ? 'prior:' + t.source : null) + '</p>' +
          table(t.columns.slice(1),t.rows.map(row => row.slice(1))))).join('') +
        (!extra.length && !detailTables.length ? '<p>Sem avaliação especializada registrada para este modelo.</p>' : '')) +
      researchTable(id)+
      disclosure('Acesso pelo OpenCode Go', (matchingOffers.length ? offersTable(matchingOffers,'go','monthly') :
        '<p>Sem oferta confirmada pelo ID nesta coleta.</p>') + '<p><a href="#go-current">Consultar ofertas e simulador Go</a></p>') +
      disclosure('OpenCode Console / Zen', consoleOffers.some(o=>o.modelId===id)?consoleTable(consoleOffers.filter(o=>o.modelId===id)):'<p>Sem oferta PAYG verificada nesta atualização.</p>') +
      disclosure('Fontes e lacunas', '<p>' + m.sourceIds.map(id => src(id)).join(' · ') + '</p><p>N/D indica que a coleta não fornece o valor. Os dados especializados preservam o status e as limitações da fonte.</p>');
  }
  function renderDetail(id) {
    const el = document.getElementById('releaseDetailContainer');
    if (!el) return;
    el.innerHTML = detailHtml(id);
    root.TaskComparisonsView?.renderModelEvidence(el, id);
  }
  function renderPreview(route){
    const el=document.querySelector('[data-release-preview="'+route+'"]');if(!el||el.dataset.rendered==='true')return;
    let body='';
    if(route==='models'||route==='dashboard'){body='<p>'+currentModels.length+' registros atuais, incluindo previews e dados provisórios. <a href="#releases">Explorar catálogo pesquisável e dossiês ↗</a></p>'+catalogTable(route==='dashboard'?['5.1.1',d.benchmarkVersion].flatMap(version=>currentModels.filter(m=>score(m,'high')!=null&&(m.efforts?.high?.benchmarkVersion??d.benchmarkVersion)===version).sort((a,b)=>score(b,'high')-score(a,'high')).slice(0,5)):currentModels);}
    else if(['platforms','plans'].includes(route)){body='<p>Planos Go / Plus / Teams e ofertas em '+esc(d.date)+'. <a href="#go-current">Catálogo atual e simulador de franquias ↗</a>. Tabelas antigas abaixo são históricas.</p>'+table(['Plano','USD/mês por membro','Mín. membros'],d.go.plans.map(p=>[p.name,p.monthlyUsd,p.minMembers]))+billingTable()+subscriptionTable()+offersTable(d.go.offers,'go','monthly')+consoleTable()+lifecycleTable();}
    else if(route==='history'){body=lifecycleTable()+table(['Lançamento','Modelo','Predecessor','Status'],d.records.filter(m=>m.released).sort((a,b)=>b.released.localeCompare(a.released)).map(m=>[m.released,link(modelLink(m.id,m.name)),m.predecessor?link(modelLink(m.predecessor)):null,statusLabels[m.status]]));}
    else if(route==='use-cases')body='<p>Recomendações calibradas de setembro abaixo são históricas. Para evidência e disponibilidade atualizadas, consulte <a href="#rankings">rankings atuais</a> e <a href="#task-comparisons">comparação por tarefa</a>.</p>';
    else if(route==='sources')body=sourcesTable();
    else if(route==='data-health'){body=table(['Verificação','Quantidade'],[['Registros atuais',currentModels.length],['Sem tarifa direta confirmada',currentModels.filter(m=>!m.pricing||m.pricing.status==='provisional').length],['Sem limite de saída',currentModels.filter(m=>!m.maxOutputTokens).length],['Sem parâmetros',currentModels.filter(m=>!m.parameters).length],['Sem licença',currentModels.filter(m=>!m.license).length],['Sem medição AA',currentModels.filter(m=>!Object.values(m.efforts||{}).some(e=>e?.intelligence!=null)).length],['Ofertas Go sem ID confirmado',d.go.offers.filter(o=>!o.apiId).length],['Registros provisórios',currentModels.filter(m=>m.status==='provisional').length],['Ofertas divergentes',d.go.offers.filter(o=>o.availability==='conflicting').length]])+'<p><a href="#releases">Fontes, watchlist e metodologia ↗</a></p>';}
    else body='<p><a href="#releases">Catálogo atualizado de lançamentos ↗</a> · <a href="#november-2026">Comparativo AA por versão ↗</a> · <a href="#go-current">Ofertas Go atuais ↗</a>. Avaliações antigas continuam versionadas.</p>';
    el.innerHTML=section('Atualização de '+d.date,body);el.dataset.rendered='true';
  }
  const api={currentModels,hasModel:id=>byId.has(id),getModel:id=>byId.get(id),filterModels,filterOffers,allowanceUsage,weightEstimate,researchTable,detailHtml,renderCatalog,renderGo,renderDetail,renderPreview};
  if(node)module.exports=api;else root.ReleaseCatalogView=api;
})(typeof window!=='undefined'?window:globalThis);
