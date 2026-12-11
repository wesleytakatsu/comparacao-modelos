/* Catálogo multimodal e triagem de execução Colab. Sem dependência de DOM no domínio. */
(function(root){
  'use strict';
  const node=typeof module!=='undefined'&&module.exports;
  const d=node?require('./multimodal-catalog-2026.js'):root.MULTIMODAL_CATALOG_2026;
  const release=node?require('./release-catalog-view.js'):root.ReleaseCatalogView;
  const releases=node?require('./release-catalog-2026.js'):root.RELEASE_CATALOG_2026;
  const legacy=node?require('../data.js'):{AI_MODELS_DATA,HARDWARE_LOCAL_MODELS_DATA};
  const map=new Map(d.models.map(m=>[m.id,m]));
  const policies=new Map(d.watermarks.map(p=>[p.id,p]));
  const finite=Number.isFinite;
  const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const esc=x=>String(x??'N/D').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=x=>x==null?'N/D':typeof x==='number'?x.toLocaleString('pt-BR',{maximumFractionDigits:6}):String(x);
  const link=(url,label)=>/^https?:\/\//.test(url||'')?'<a href="'+esc(url)+'" rel="noopener noreferrer" target="_blank">'+esc(label)+' ↗</a>':esc(label);
  const source=(id)=>d.sources[id]?link(d.sources[id].url,id):releases.sources[id]?link(releases.sources[id].url,id):esc(id??'N/D');
  const sources=ids=>(ids??[]).map(source).join(' · ');
  const table=(cols,rows)=>'<div style="overflow-x:auto"><table class="data-table"><thead><tr>'+cols.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+((x&&typeof x==='object'&&'html' in x)?x.html:esc(fmt(x)))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const html=x=>({html:x});
  const details=(title,body)=>'<details class="content-box nov-section"><summary><strong>'+esc(title)+'</strong></summary><div style="padding-top:12px">'+body+'</div></details>';
  const section=(title,body)=>'<section class="content-box nov-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
  const choice=(opts,value)=>opts.map(([id,name])=>'<option value="'+esc(id)+'"'+(id===value?' selected':'')+'>'+esc(name)+'</option>').join('');
  const cat=m=>d.categories[m.category]??'LLM';
  const langMatch=(m,lang)=>!lang||m.languages?.some(x=>x===lang||(!lang.includes('-')&&x.startsWith(lang+'-')));
  const pricePerUnit=p=>p.unit==='USD/1000 imagens'?{amount:p.amount/1000,unit:'USD/imagem'}:p.unit==='USD/min vídeo'?{amount:p.amount/60,unit:'USD/s vídeo'}:p;
  function filterModels(f={}){
    return d.models.filter(m=>{
      const wm=policies.get(m.watermarkPolicy);
      if(f.category&&m.category!==f.category||f.provider&&m.provider!==f.provider)return false;
      if(f.query&&!norm([m.name,m.provider,m.id,...m.capabilities,...m.resolutions,m.notes,m.license].join(' ')).includes(norm(f.query)))return false;
      if(f.open==='yes'&&m.openWeights!==true||f.open==='no'&&m.openWeights!==false||f.open==='unknown'&&m.openWeights!=null)return false;
      if(f.language&&!langMatch(m,f.language))return false;
      if(f.resolution&&!m.resolutions.includes(f.resolution))return false;
      if(f.watermark==='conditional'&&!['conditional','no'].includes(wm?.visible)||f.watermark==='visible'&&!['conditional','yes'].includes(wm?.visible)||f.watermark==='invisible'&&wm?.invisible!=='yes'||f.watermark==='unknown'&&wm?.visible&&wm.visible!=='unknown')return false;
      if(f.status&&m.status!==f.status)return false;
      if(f.license&&!norm(m.license).includes(norm(f.license)))return false;
      if(f.api&&!(m.prices??[]).some(p=>p.surface==='API'))return false;
      if(f.capability&&!m.capabilities.includes(f.capability))return false;
      if(f.gpu&&!m.profiles.some(p=>p.vramGb<=Number(f.gpu)))return false;
      return true;
    });
  }
  function rank(cohortId,filter={}){
    const c=d.cohorts.find(c=>c.id===cohortId);
    if(!c)return [];
    const ids=new Set(filterModels(filter).map(m=>m.id));
    return c.rows.filter(r=>ids.has(r.modelId)&&finite(r.score)).slice().sort((a,b)=>(c.direction==='asc'?1:-1)*(a.score-b.score));
  }
  function cost(price,quantity){
    return price&&finite(price.amount)&&price.amount>=0&&finite(quantity)&&quantity>=0?price.amount*quantity:null;
  }
  function estimateColab({unitsPerHour,minutes,pricePerUnit}){
    if(![unitsPerHour,minutes,pricePerUnit].every(x=>finite(x)&&x>=0))return null;
    const units=unitsPerHour*minutes/60;
    return {units,usd:units*pricePerUnit};
  }
  const allText=new Map(Object.entries(legacy.AI_MODELS_DATA??{}).map(([id,m])=>[id,{...m,id:m.id??id}]));
  for(const m of release.currentModels)allText.set(m.id,m);
  const legacyHardware=new Map((legacy.HARDWARE_LOCAL_MODELS_DATA??[]).map(x=>[x.modelId,x]));
  function totalB(m){
    const p=m.parameters?.totalBillions;
    if(finite(p))return p+(m.parameters?.ngramEmbeddingBillions??0)+(m.parameters?.mtpBillions??0);
    const x=String(m.paramsTotal??'').match(/^\s*(\d+(?:[.,]\d+)?)\s*([BT])\s*$/i);
    return x?Number(x[1].replace(',','.'))*(x[2].toUpperCase()==='T'?1000:1):null;
  }
  function llmRows(){
    return [...allText.values()].filter(m=>!m.canonicalId).map(m=>{
      const old=legacyHardware.get(m.id);
      const meta=releases.legacyModelMetadata?.[m.id]??{};
      const p=totalB({...m,...meta});
      const profiles=(m.hardwareProfiles??[]).map(x=>({vramGb:x.gpuMemoryGb,quality:(x.contextTokens==null?'Contexto N/D':fmt(x.contextTokens)+' tokens')+'; concorrência '+(x.concurrency??'N/D'),precision:m.quantization??null,runtime:m.localRuntimes?.join(', '),source:x.source,evidence:'vendor',notes:x.notes??'Receita declarada; não teste Colab.',speed:x.speed??null,gpuCount:x.gpuCount})).filter(x=>finite(x.vramGb));
      if(old&&finite(old.minVramGb))profiles.push({vramGb:old.minVramGb,quality:old.minVramInt4,precision:'Quantização / perfil legado',runtime:null,source:'historical-hardware',evidence:'historical',notes:old.notes,speed:old.estimatedDecodeTps?'Estimativa histórica fora do Colab: '+old.estimatedDecodeTps:null,gpuCount:old.gpuCount});
      if(m.openWeights===true&&finite(p)&&p>0&&!profiles.length){
        // Decimal GB lower bound; this is not an inference memory measurement.
        for(const bits of [4,8,16])profiles.push({vramGb:p*bits/8,quality:'Somente pesos teóricos; não VRAM de execução',precision:bits+' bits',runtime:m.localRuntimes?.join(', '),source:m.sourceIds?.find(x=>releases.sources[x])??'historical-hardware',evidence:'lower-bound',speed:null,notes:'Não confirma artefato quantizado, encoders, KV cache, suporte CUDA nem viabilidade.'});
      }
      return {id:m.id,name:m.name,provider:m.providerName??m.provider,category:'llm',status:m.status,openWeights:m.openWeights??null,license:m.license??null,parametersBillions:p,profiles,sourceIds:m.sourceIds??[],notes:m.notes??null};
    });
  }
  function compatibility(m,gpu,profile){
    if(m.openWeights===false)return 'API somente';
    if(m.openWeights!==true)return 'Pesos não confirmados';
    if(!profile)return 'Requisitos N/D';
    if(profile.gpuCount>1)return 'Multi-GPU / fora da triagem single GPU';
    if(profile.evidence==='lower-bound')return profile.vramGb>=gpu.vramGb?'Pesos atingem/excedem VRAM':'Somente piso de pesos';
    if(profile.vramGb>gpu.vramGb)return 'Acima da memória selecionada';
    if(profile.vramGb===gpu.vramGb)return 'No limite de memória';
    if(gpu.architecture==='Turing'||gpu.architecture==='Volta')return 'Verificar arquitetura/dtype';
    return profile.evidence==='vendor'?'Receita cabe na memória nominal':profile.evidence==='historical'?'Estimativa histórica':'Estimativa não medida';
  }
  function colabRows(f={}){
    const gpu=d.gpus.find(g=>g.id===f.gpu)??d.gpus[0];
    const all=[...d.models,...llmRows()];
    return all.filter(m=>(!f.category||m.category===f.category)&&(!f.query||norm([m.name,m.provider,m.id].join(' ')).includes(norm(f.query)))&&(!f.open||m.openWeights===true)).flatMap(m=>{
      const profiles=m.profiles?.length?m.profiles:[null];
      return profiles.map(p=>({model:m,profile:p,gpu,result:compatibility(m,gpu,p)})).filter(x=>!f.evidence||x.profile?.evidence===f.evidence).filter(x=>!f.fit||x.profile&&x.model.openWeights===true&&x.profile.vramGb<=gpu.vramGb&&!(x.profile.gpuCount>1)&&x.profile.evidence!=='lower-bound');
    });
  }
  function modelDetail(m){
    const wm=policies.get(m.watermarkPolicy);
    return details(m.name+' — '+m.provider,
      table(['Campo','Valor'],[
        ['Categoria',cat(m)],['Status',m.status],['Lançamento',m.released],['API ID',m.apiId],['Pesos',m.openWeights===true?'Abertos':m.openWeights===false?'Fechados':'N/D'],['Licença',m.license],['Parâmetros B',m.parametersBillions],['Capacidades',m.capabilities.join(' · ')||null],['Idiomas documentados',m.languages.join(', ')+(m.languagesPartial?' (lista parcial)':'')||null],['Quantidade declarada de idiomas',m.languageCount],['Resoluções',m.resolutions.join(' · ')||null],['Duração',m.duration],['Modos de qualidade',(m.qualityModes??[]).join(', ')||null],['Formatos',m.formats.join(', ')||null],['Latência do fornecedor (ms)',m.latencyMs],['Limite caracteres',m.maxCharacters],['Marca visível / política',wm?.notes],['Proveniência invisível',wm?.invisible==='yes'?'Presente':null],['Notas',m.notes]])+
      (m.prices.length?table(['Superfície','Variante','Preço','Unidade','Fonte'],m.prices.map(p=>[p.surface,p.variant,p.amount,p.unit,html(source(p.source))])):'<p>Preço não confirmado.</p>')+
      (m.profiles.length?table(['VRAM GB','Configuração / qualidade','Precisão','Velocidade (contexto da fonte)','Evidência','Runtime','Fonte'],m.profiles.map(p=>[p.vramGb,p.quality,p.precision,p.speed,p.evidence,p.runtime,html(source(p.source))])):'')+
      '<p>'+sources(m.sourceIds)+'</p>');
  }
  function renderMedia(params=new URLSearchParams()){
    const el=document.getElementById('multimodalContainer');if(!el)return;
    const category=params.get('category')??'';
    el.innerHTML='<p>Coleta '+esc(d.date)+' · '+d.models.length+' registros (inclui variantes e serviços). Elo, WDER e preços de unidades diferentes não são comparáveis. N/D não significa zero, grátis ou sem marca.</p>'+
      '<div class="nov-controls"><label>Categoria <select data-media="category">'+choice([['','Todas'],...Object.entries(d.categories)],category)+'</select></label>'+
      '<label>Buscar <input data-media="query" type="search" placeholder="Modelo, licença, recurso"></label>'+
      '<label>Provedor <select data-media="provider">'+choice([['','Todos'],...[...new Set(d.models.map(m=>m.provider))].sort().map(x=>[x,x])],'')+'</select></label>'+
      '<label>Pesos <select data-media="open">'+choice([['','Todos'],['yes','Abertos'],['no','Fechados'],['unknown','N/D']],'')+'</select></label>'+
      '<label>Idioma <select data-media="language">'+choice([['','Todos'],['pt','Português (qualquer variante)'],['pt-BR','Português do Brasil'],...[...new Set(d.models.flatMap(m=>m.languages))].sort().filter(x=>!['pt','pt-BR'].includes(x)).map(x=>[x,x])],'')+'</select></label>'+
      '<label>Resolução <select data-media="resolution">'+choice([['','Todas'],...[...new Set(d.models.flatMap(m=>m.resolutions))].sort().map(x=>[x,x])],'')+'</select></label>'+
      '<label>Capacidade <select data-media="capability">'+choice([['','Todas'],...[...new Set(d.models.flatMap(m=>m.capabilities))].sort().map(x=>[x,x])],'')+'</select></label>'+
      '<label>Marca d’água <select data-media="watermark">'+choice([['','Todas'],['conditional','Sem marca visível em condições documentadas'],['visible','Com marca visível em alguma condição'],['invisible','Proveniência invisível presente'],['unknown','Política visual N/D']],'')+'</select></label>'+
      '<label>Status <select data-media="status">'+choice([['','Todos'],['released','Lançado'],['preview','Preview'],['legacy','Legado'],['retired','Retirado']],'')+'</select></label>'+
      '<label>Licença <input data-media="license" placeholder="MIT, Apache..."></label><label><input type="checkbox" data-media-api> Com tarifa API documentada</label></div>'+
      '<div data-media-list></div>'+
      section('Comparador de qualidade — escolha uma suíte','<div class="nov-controls"><label>Avaliação <select data-cohort>'+choice(d.cohorts.map(c=>[c.id,c.name]),d.cohorts.find(c=>c.category===category)?.id??d.cohorts[0].id)+'</select></label></div><div data-media-rank></div>')+
      section('Simulador de custo por unidade','<p>Informe blocos da unidade selecionada: por exemplo, 0,001 de USD/1000 imagens equivale a uma imagem. Créditos web/API não são dólares; não converte automaticamente tokens, créditos ou minutos em imagens.</p><div class="nov-controls"><label>Tarifa <select data-price>'+choice(d.models.flatMap(m=>m.prices.map((p,i)=>[m.id+'|'+i,m.name+' — '+p.variant+' ('+p.unit+')'])), '')+'</select></label><label>Quantidade <input data-qty type="number" min="0" step="any" value="1"></label></div><div data-cost></div>')+
      details('Planos de assinatura e créditos',table(['Provedor','Plano','USD/mês','USD/mês no anual','Créditos','Período','Concorrência','Condições','Fonte'],d.plans.map(p=>[p.provider,p.name,p.monthlyUsd,p.annualMonthlyUsd,p.credits,p.period,p.concurrency,p.notes,html(source(p.source))])))+
      details('Marcas visíveis e proveniência invisível',table(['Superfície','Condições','Fonte'],d.watermarks.map(w=>[w.name,w.notes,html(sources(w.sources))])))+
      '<p><a href="#colab">Ver matriz de GPUs do Google Colab ↗</a></p>'+
      details('Fontes e metodologia',table(['Fonte','Tipo','Coleta'],Object.entries(d.sources).map(([id,s])=>[html(source(id)),s.kind,s.date])));
    const fields=[...el.querySelectorAll('[data-media]')];
    function get(){return {...Object.fromEntries(fields.map(x=>[x.dataset.media,x.value])),api:el.querySelector('[data-media-api]').checked}}
    function refresh(){
      const f=get();const rows=filterModels(f);
      el.querySelector('[data-media-list]').innerHTML='<p><strong>'+rows.length+'</strong> modelos encontrados. Abra um dossiê para preços e detalhes.</p>'+rows.map(modelDetail).join('');
      const c=d.cohorts.find(c=>c.id===el.querySelector('[data-cohort]').value);const rankFilter={...f,category:c.category};const results=rank(c.id,rankFilter);
      el.querySelector('[data-media-rank]').innerHTML='<p>'+esc(c.name)+' · '+esc(c.unit)+' · '+esc(c.date)+' · '+source(c.source)+'. A classificação usa somente a suíte escolhida. Intervalos sobrepostos não provam diferença significativa.</p>'+table(['Modelo','Configuração','Pontuação','IC95% ±',c.priceUnit?'Referência ('+c.priceUnit+')':'Preço N/D'],results.map(r=>[map.get(r.modelId).name,r.config,r.score,r.ci,r.priceUsd]))+(results.length?'':'<p>Sem resultados compatíveis com os filtros.</p>');
    }
    function calc(){const [id,i]=el.querySelector('[data-price]').value.split('|');const p=map.get(id)?.prices[Number(i)];const raw=el.querySelector('[data-qty]').value;const n=raw===''?NaN:Number(raw);const val=cost(p,n);const unit=p?.unit??'';el.querySelector('[data-cost]').textContent=val==null?'Quantidade ou tarifa indisponível.':fmt(val)+' '+(unit.startsWith('USD')?'USD':'créditos')+' · '+fmt(n)+' unidade(s) de '+unit+' (sem impostos ou custos adicionais).';}
    fields.forEach(x=>x.addEventListener(x.tagName==='INPUT'?'input':'change',()=>{if(x.dataset.media==='category'){const c=d.cohorts.find(c=>c.category===x.value);if(c)el.querySelector('[data-cohort]').value=c.id;}refresh();}));
    el.querySelector('[data-media-api]').addEventListener('change',refresh);el.querySelector('[data-cohort]').addEventListener('change',refresh);el.querySelector('[data-price]').addEventListener('change',calc);el.querySelector('[data-qty]').addEventListener('input',calc);refresh();calc();
  }
  function renderColab(){
    const el=document.getElementById('colabContainer');if(!el)return;
    el.innerHTML='<p>Planejamento de GPU única, não garantia de execução. A memória nominal não é a memória disponível do runtime. Perfis de fabricante, estimativas e piso teórico são distinguidos.</p>'+section('Regras do serviço e GPUs',d.colab.notes.map(x=>'<p>'+esc(x)+'</p>').join('')+'<p>'+sources(d.colab.sourceIds)+'</p>'+table(['GPU','VRAM nominal (GB)','Arquitetura','Observação'],d.gpus.map(g=>[g.name,g.vramGb,g.architecture,g.notes])))+
      '<div class="nov-controls"><label>GPU <select data-colab="gpu">'+choice(d.gpus.map(g=>[g.id,g.name]),'t4')+'</select></label><label>Categoria <select data-colab="category">'+choice([['','Todas'],['llm','LLM'],...Object.entries(d.categories)],'')+'</select></label><label>Buscar <input type="search" data-colab="query"></label><label>Evidência <select data-colab="evidence">'+choice([['','Todas'],['vendor','Receita publicada'],['estimate','Estimativa de planejamento'],['historical','Estimativa histórica'],['lower-bound','Apenas piso de pesos']],'')+'</select></label><label><input type="checkbox" data-open checked> Somente pesos abertos</label><label><input type="checkbox" data-fit> Só perfis dentro da memória nominal (não piso teórico)</label></div><div data-colab-list></div>'+
      section('Custo Colab — unidades de computação','<p>Use a taxa CU/h exibida na sua sessão e o custo efetivo de cada unidade. O preço da GPU não é fixo nem garantido; não confundir CU com tokens.</p><div class="nov-controls"><label>CU/h <input data-cu type="number" min="0" step="any" placeholder="Taxa observada"></label><label>Minutos <input data-min type="number" min="0" step="any" value="60"></label><label>USD/CU <input data-usd type="number" min="0" step="any" placeholder="Seu pacote"></label></div><p data-colab-cost></p>')+
      details('Como medir no notebook','<p>Registre GPU, VRAM livre, RAM, versão do CUDA, dtype/quantização, resolução/duração, seed, passos, batch e versão dos pesos. Cronometre carregamento, warm-up e geração separadamente; para LLM, TTFT e tok/s; para áudio, fator de tempo real; para vídeo, frames/s e segundos por clipe; para 3D, segundos por malha.</p><pre>!nvidia-smi\nimport torch, time\nprint(torch.cuda.get_device_name(0) if torch.cuda.is_available() else "CPU")\nprint(torch.cuda.mem_get_info() if torch.cuda.is_available() else None)</pre>');
    const fields=[...el.querySelectorAll('[data-colab]')];
    function refresh(){const f={...Object.fromEntries(fields.map(x=>[x.dataset.colab,x.value])),open:el.querySelector('[data-open]').checked,fit:el.querySelector('[data-fit]').checked};const rows=colabRows(f);
      el.querySelector('[data-colab-list]').innerHTML='<p>'+rows.length+' perfis / registros. Um modelo pode ter vários perfis. N/D permanece visível sem filtro de ajuste.</p>'+table(['Modelo','Categoria','VRAM / piso GB','Precisão','Qualidade / configuração','Velocidade contextualizada','Evidência','Triagem GPU','Runtime','Fonte'],rows.map(x=>[x.model.name,cat(x.model),x.profile?.vramGb,x.profile?.precision,x.profile?.quality,x.profile?.speed,x.profile?.evidence,x.result,x.profile?.runtime,html(x.profile?.source==='historical-hardware'?'<a href="#calculator">Base histórica ↗</a>':source(x.profile?.source))]));}
    function calc(){const vals=['cu','min','usd'].map(k=>{const x=el.querySelector('[data-'+k+']').value;return x===''?NaN:Number(x)});const r=estimateColab({unitsPerHour:vals[0],minutes:vals[1],pricePerUnit:vals[2]});el.querySelector('[data-colab-cost]').textContent=r?fmt(r.units)+' CU · US$ '+fmt(r.usd)+' (projeção de consumo)':'Preencha os três valores não negativos.';}
    fields.forEach(x=>x.addEventListener(x.tagName==='INPUT'?'input':'change',refresh));el.querySelector('[data-open]').addEventListener('change',refresh);el.querySelector('[data-fit]').addEventListener('change',refresh);['cu','min','usd'].forEach(k=>el.querySelector('[data-'+k+']').addEventListener('input',calc));refresh();calc();
  }
  const api={filterModels,rank,cost,pricePerUnit,estimateColab,llmRows,colabRows,compatibility,modelDetail,renderMedia,renderColab};
  if(node)module.exports=api;else root.MultimodalCatalogView=api;
})(typeof window!=='undefined'?window:globalThis);
