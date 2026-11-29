/* Registro atual e ofertas Go: dados versionados, sem misturar benchmarks históricos. */
(function(root){
  'use strict';
  const node=typeof module!=='undefined'&&module.exports;
  const d=node?require('./release-catalog-2026.js'):root.RELEASE_CATALOG_2026;
  const prior=node?require('./november-2026.js'):root.NOVEMBER_2026_DATA;
  const families={'OpenAI':'GPT','Anthropic':'Claude','Google':'Gemini','DeepSeek':'DeepSeek','xAI':'Grok'};
  const original=prior.models.map(m=>({...m,family:families[m.provider]||m.provider,status:'released',released:null,contextTokens:null,maxOutputTokens:null,modalities:m.vision?['text','image']:null,openWeights:null,sourceIds:['prior:'+m.source],notes:m.summary,extraBenchmarks:[]}));
  const currentModels=[...original,...d.records];
  const byId=new Map(currentModels.map(m=>[m.id,m]));
  const offers=[...d.go.offers,...d.go.utility];
  const statusLabels={released:'Lançado',preview:'Preview',provisional:'Provisório',specialized:'Especializado',temporary:'Temporário'};
  const esc=v=>String(v??'N/D').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=v=>v==null?'N/D':typeof v==='number'?v.toLocaleString('pt-BR',{maximumFractionDigits:5}):String(v);
  const usd=v=>v==null?'N/D':'US$ '+fmt(v);
  const src=id=>{const s=id?.startsWith('prior:')?{url:prior.sources[id.slice(6)],kind:'Snapshot anterior'}:d.sources[id];return s?.url?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(id)+' ↗</a>':'Fonte pendente';};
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
  function catalogRows(models){return models.map(m=>[link(modelLink(m.id,m.name)),m.provider,statusLabels[m.status]??m.status,m.released,m.contextTokens,m.modalities?.join(', '),score(m,'medium'),score(m,'high'),score(m,'reported'),offerFor(m.id)?(offerFor(m.id).availability==='conflicting'?'Divergente':'Listado'):'—']);}
  function catalogTable(models){return table(['Modelo','Provedor','Status','Lançamento','Contexto aprox.','Entrada','AA M','AA H','AA sem equivalência','Go'],catalogRows(models));}
  const sourcesTable=()=>table(['Fonte','Tipo','Data da coleta'],Object.entries(d.sources).map(([id,s])=>[link(src(id)),s.kind,s.date]));
  function renderCatalog(){
    const el=document.getElementById('releaseCatalogContainer');if(!el)return;
    el.innerHTML='<p>Snapshot '+esc(d.date)+' · '+currentModels.length+' registros atuais (inclui os nove do comparativo anterior). N/D significa dado não confirmado. Consulte também o <a href="#models">catálogo histórico</a>.</p>'+
      section('Catálogo pesquisável','<div class="nov-controls"><label>Buscar <input data-query type="search" placeholder="Kimi, Gemini, GLM..."></label><label>Família <select data-family><option value="">Todas</option>'+Array.from(new Set(currentModels.map(m=>m.family))).sort().map(v=>'<option>'+esc(v)+'</option>').join('')+'</select></label><label>Status <select data-status><option value="">Todos</option>'+Object.entries(statusLabels).map(([k,v])=>'<option value="'+k+'">'+esc(v)+'</option>').join('')+'</select></label></div><p data-count aria-live="polite"></p><div data-results></div>')+
      section('Mídia e serviços especializados (fora do ranking de LLMs)',table(['Serviço','Provedor','Tipo','Detalhes','Fonte'],d.specials.map(s=>[s.name,s.provider,s.type,s.notes,link(src(s.source))])))+
      section('Famílias auditadas',table(['Provedor','Família','Resultado'],d.familyAudit))+
      section('Variantes e lançamentos sob observação',table(['Modelo','Situação','Fonte'],d.watch.map(([a,b,c])=>[a,b,link(src(c))])))+
      section('Tarifas e mudanças programadas',table(['Modelo','Condição','Fonte'],d.pricingNotes.map(([a,b,c])=>[a,b,link(src(c))])))+
      section('Metodologia e fontes','<ul>'+d.methodology.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>'+sourcesTable());
    const find=s=>el.querySelector(s);
    const update=()=>{const models=filterModels(find('[data-query]').value,find('[data-family]').value,find('[data-status]').value);find('[data-count]').textContent=models.length+' registros encontrados';find('[data-results]').innerHTML=catalogTable(models);};
    ['[data-query]','[data-family]','[data-status]'].forEach(s=>find(s).addEventListener('input',update));update();
  }
  function offersTable(list,plan,window){
    const factor=d.go.windows[window]??1;
    return table(['Modelo / serviço','Tipo / disponibilidade','API ID','Franquia USD','Req. estimadas 5h','Entrada / cache / saída (USD/M)','Observação','Fonte'],list.map(o=>[
      o.modelId?link(modelLink(o.modelId,o.name)):o.name,(o.access??o.type)+(o.availability==='conflicting'?' · divergente':''),o.apiId,
      o.access==='temporary-free'?'Free temporário':o.allowance?.[plan]==null?null:usd(o.allowance[plan]*factor),
      o.requests5h?.[plan]??null,[o.price?.input,o.price?.cacheRead,o.price?.output].map(fmt).join(' / ')+(o.price?.status==='provisional'?' *':''),
      o.notes,link(src(o.source))]));
  }
  function renderGo(){
    const el=document.getElementById('goCurrentContainer');if(!el)return;
    const paid=offers.filter(o=>o.access!=='temporary-free'&&o.availability!=='conflicting');
    el.innerHTML='<p>OpenCode Go · snapshot '+esc(d.date)+' · 32 ofertas do catálogo e seis utilitários. Disponibilidade por conta, região e capacidade pode variar. '+src('go')+' · '+src('goDocs')+'</p>'+
      section('Planos atuais',table(['Plano','Mensal por membro','Mínimo de membros'],d.go.plans.map(p=>[p.name,usd(p.monthlyUsd),p.minMembers]))+'<p>Go Teams: franquia por membro. Preços promocionais e ofertas Free não constituem garantia futura.</p>')+
      section('Ofertas e limites','<div class="nov-controls"><label>Plano <select data-plan>'+d.go.plans.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('')+'</select></label><label>Período <select data-window><option value="fiveHours">5 horas</option><option value="weekly">Semana</option><option value="monthly" selected>Mês</option></select></label><label>Buscar <input data-query type="search"></label><label>Tipo <select data-kind><option value="">Todos</option><option value="subscription">Assinatura</option><option value="contributor">Contributor</option><option value="temporary-free">Free temporário</option><option value="embedding">Embedding</option><option value="decision">Decision</option></select></label></div><p>Limite de cinco horas = 20% da franquia mensal; semanal = 50%. Todas as janelas se aplicam em conjunto. * Tarifas de tokens de fonte secundária (provisórias), não preços de API direta.</p><div data-offers></div>')+
      section('Simulador de uso proporcional','<p>Informe o valor em USD efetivamente consumido por cada modelo na janela escolhida, não o valor da mensalidade. A soma das frações é comparada a 100%; os limites não são independentes.</p><div class="nov-controls">'+[0,1,2].map((n)=>'<label>Modelo '+(n+1)+' <select data-mix-model>'+paid.map(o=>'<option value="'+esc(o.id)+'">'+esc(o.name)+'</option>').join('')+'</select></label><label>Consumo USD '+(n+1)+' <input data-mix-spend type="number" min="0" step="0.01" value="0"></label>').join('')+'</div><p data-mix-result aria-live="polite"></p>')+
      section('APIs, clientes e mudanças','<p>Catálogo: <a href="'+esc(d.go.api)+'">'+esc(d.go.api)+'</a> · Uso: <a href="'+esc(d.go.usage)+'">'+esc(d.go.usage)+'</a>. Consulta autenticada não realizada. Endpoint não confirmado permanece N/D.</p>'+table(['Serviço','API ID','Endpoint','Fonte'],offers.map(o=>[o.name,o.apiId,o.endpoint,link(src(o.source))]))+
      table(['Modelo removido ou não listado','Observação'],d.go.removedOrUnlisted)+table(['Cliente / ferramenta','Observação'],d.go.clients)+
      '<p>'+esc(d.go.note)+'</p>')+section('Fontes Go',d.go.sourceIds.map(src).join(' · '));
    const find=s=>el.querySelector(s);
    const update=()=>{const plan=find('[data-plan]').value,window=find('[data-window]').value;
      find('[data-offers]').innerHTML=offersTable(filterOffers(find('[data-query]').value,find('[data-kind]').value),plan,window);
      const ids=Array.from(el.querySelectorAll('[data-mix-model]'),x=>x.value);
      const inputs=Array.from(el.querySelectorAll('[data-mix-spend]'));
      const result=inputs.some(x=>x.value===''||!x.checkValidity())?{valid:false,reason:'Informe valores não negativos.'}:allowanceUsage(plan,window,ids.map((id,i)=>({id,spend:Number(inputs[i].value)})));
      find('[data-mix-result]').textContent=result.valid?'Uso projetado: '+fmt(result.percent)+'% · Restante: '+fmt(result.remaining*100)+'%'+(result.overLimit?' · Excede a franquia.':' · Dentro da franquia.') :result.reason;};
    el.querySelectorAll('input,select').forEach(x=>x.addEventListener('input',update));update();
  }
  function detailHtml(id){
    const m=byId.get(id);if(!m)return '<p>Modelo não encontrado.</p>';
    const p=m.pricing,o=offerFor(id);
    const extra=m.extraBenchmarks||[];
    const observations=[m.notes,m.summary].filter((v,i,a)=>v&&a.indexOf(v)===i);
    return '<p><a href="#releases">← Catálogo atual</a> · <a href="#november-2026">Comparativo AA</a></p>'+
      section(m.name,table(['Campo','Valor'],[['Provedor',m.provider],['Família',m.family],['Status',statusLabels[m.status]],['Lançamento',m.released],['Contexto aproximado',m.contextTokens],['Saída máxima',m.maxOutputTokens],['Arquitetura / parâmetros',m.parameters?JSON.stringify(m.parameters):m.architecture],['Modalidades de entrada',m.modalities?.join(', ')],['Pesos abertos',m.openWeights==null?null:m.openWeights?'Sim':'Não'],['Predecessor',m.predecessor?link(modelLink(m.predecessor)):null],['Perfil / esforço recomendado',m.recommended],['Harness sugerido',m.harness]])+'<p>'+esc(observations.join(' '))+'</p>')+
      section('Medições por esforço — AA v5.0.2',table(['Esforço','Índice','USD/tarefa','Min/tarefa','Terminal 4.1 %','Frontier 2.0 %','Automation %','Fonte'],d.efforts.map(e=>{const s=m.efforts?.[e];return [e==='reported'?'Publicado (sem equivalência)':e,s?.intelligence,s?.costUsd,s?.minutes,s?.terminal,s?.frontier,s?.automation,s?link(src(s.source??'prior:'+m.source)):null];})))+
      section('Benchmarks de outras versões',extra.length?table(['Benchmark','Resultado','Fonte'],extra.map(b=>[b.benchmark??b.name,(b.value??b.score)+' '+(b.unit==='percent'?'%':(b.unit??'')),link(src(b.source))])):'<p>Sem medição adicional confirmada nesta coleta. Consulte o comparativo anterior para as avaliações especializadas já disponíveis.</p>')+
      section('API direta',p?table(['Entrada USD/M','Cache lido','Saída USD/M','Fonte'],[[usd(p.input),usd(p.cacheRead),usd(p.output),link(src(p.source??'prior:'+m.source))]])+(Object.keys(p).filter(k=>k.startsWith('cacheWrite')).length?table(['Gravação de cache','USD/M'],Object.entries(p).filter(([k])=>k.startsWith('cacheWrite')).map(([k,v])=>[k,usd(v)])):''):'<p>Preço direto N/D. Não substituir por tarifa Go.</p>')+
      (p?.next?section('Mudança anunciada de tarifa',table(['Campo','Valor'],Object.entries(p.next))):'')+
      section('OpenCode Go',o?offersTable([o],'go','monthly'):'<p>Sem oferta confirmada pelo ID nesta coleta.</p>')+
      section('Fontes e lacunas','<p>'+m.sourceIds.map(src).join(' · ')+'</p><p>N/D não equivale a zero. Sem novas notas qualitativas inferidas para visão, design, 3D ou guardrails.</p>');
  }
  function renderDetail(id){const el=document.getElementById('releaseDetailContainer');if(el)el.innerHTML=detailHtml(id);}
  function renderPreview(route){
    const el=document.querySelector('[data-release-preview="'+route+'"]');if(!el||el.dataset.rendered==='true')return;
    let body='';
    if(route==='models'||route==='dashboard'){body='<p>'+currentModels.length+' registros atuais, incluindo previews e dados provisórios. <a href="#releases">Explorar catálogo pesquisável e dossiês ↗</a></p>'+catalogTable(route==='dashboard'?currentModels.filter(m=>score(m,'high')!=null).sort((a,b)=>score(b,'high')-score(a,'high')).slice(0,5):currentModels);}
    else if(['platforms','plans'].includes(route)){body='<p>Planos Go / Plus / Teams e ofertas em '+esc(d.date)+'. <a href="#go-current">Catálogo atual e simulador de franquias ↗</a>. Tabelas antigas abaixo são históricas.</p>'+table(['Plano','USD/mês por membro','Mín. membros'],d.go.plans.map(p=>[p.name,p.monthlyUsd,p.minMembers]))+offersTable(d.go.offers,'go','monthly');}
    else if(route==='history'){body=table(['Lançamento','Modelo','Predecessor','Status'],d.records.filter(m=>m.released).sort((a,b)=>b.released.localeCompare(a.released)).map(m=>[m.released,link(modelLink(m.id,m.name)),m.predecessor?link(modelLink(m.predecessor)):null,statusLabels[m.status]]));}
    else if(route==='sources')body=sourcesTable();
    else if(route==='data-health'){body=table(['Verificação','Quantidade'],[['Registros atuais',currentModels.length],['Sem tarifa direta',currentModels.filter(m=>!m.pricing).length],['Sem medição AA',currentModels.filter(m=>!Object.values(m.efforts||{}).some(e=>e?.intelligence!=null)).length],['Ofertas Go sem ID confirmado',d.go.offers.filter(o=>!o.apiId).length],['Registros provisórios',currentModels.filter(m=>m.status==='provisional').length],['Ofertas divergentes',d.go.offers.filter(o=>o.availability==='conflicting').length]])+'<p><a href="#releases">Fontes, watchlist e metodologia ↗</a></p>';}
    else body='<p><a href="#releases">Catálogo atualizado de lançamentos ↗</a> · <a href="#november-2026">Comparativo AA v5.0.2 ↗</a> · <a href="#go-current">Ofertas Go atuais ↗</a>. Avaliações antigas continuam versionadas.</p>';
    el.innerHTML=section('Atualização de 29/11/2026',body);el.dataset.rendered='true';
  }
  const api={currentModels,hasModel:id=>byId.has(id),getModel:id=>byId.get(id),filterModels,filterOffers,allowanceUsage,detailHtml,renderCatalog,renderGo,renderDetail,renderPreview};
  if(node)module.exports=api;else root.ReleaseCatalogView=api;
})(typeof window!=='undefined'?window:globalThis);
