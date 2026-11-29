/* Comparativo versionado, separado dos índices históricos. */
(function(root) {
  'use strict';
  const base = typeof module !== 'undefined' && module.exports ? require('./november-2026.js') : root.NOVEMBER_2026_DATA;
  const releases = typeof module !== 'undefined' && module.exports ? require('./release-catalog-2026.js') : root.RELEASE_CATALOG_2026;
  const measured = releases.records.filter(m=>Object.values(m.efforts).some(e=>e?.intelligence!=null)).map(m=>({...m,vision:m.modalities?.includes('image'),pricing:m.pricing??{input:null,cacheRead:null,output:null},summary:m.notes,efforts:m.efforts}));
  const data = {...base,efforts:releases.efforts,models:[...base.models,...measured],sources:{...base.sources,...Object.fromEntries(Object.entries(releases.sources).map(([k,s])=>['release:'+k,s.url]))},notes:[...base.notes,...releases.methodology]};
  const names = Object.fromEntries(data.models.map(m => [m.id, m.name]));
  const esc = v => String(v ?? 'N/D').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = n => n == null ? 'N/D' : typeof n === 'number' ? n.toLocaleString('pt-BR', {maximumFractionDigits:4}) : n;
  const usd = n => n == null ? 'N/D' : 'US$ ' + fmt(n);
  const source = id => id && data.sources[id] ? '<a href="' + esc(data.sources[id]) + '" target="_blank" rel="noopener noreferrer">Fonte ↗</a>' : 'Fonte pontual pendente';
  const name = id => names[id] || id;
  function cost(pricing, input, cache, output) {
    if (![input,cache,output].every(n=>Number.isFinite(n)&&n>=0)) return null;
    if (!pricing || [[input,pricing.input],[cache,pricing.cacheRead],[output,pricing.output]].some(([n,p])=>n>0&&(p==null||!Number.isFinite(p)||p<0))) return null;
    return (input*(pricing.input ?? 0) + cache*(pricing.cacheRead ?? 0) + output*(pricing.output ?? 0))/1e6;
  }
  function compare(metric, effort, selected) {
    const lower = ['costUsd','minutes'].includes(metric);
    return data.models.filter(m => selected.includes(m.id)).map(m => {
      const e = m.efforts[effort];
      return {id:m.id,value:e?.[metric] ?? null,provisional:['terminal','frontier','automation'].includes(metric) && e?.codingStatus==='provisional'};
    }).sort((a,b)=> (a.value==null)-(b.value==null) || (a.provisional?1:0)-(b.provisional?1:0) || (lower?a.value-b.value:b.value-a.value));
  }
  function table(columns, rows, focus=[]) {
    return '<div class="table-responsive"><table class="data-table nov-table"><thead><tr>'+columns.map((v,i)=>'<th scope="col"'+(focus.includes(i)?' class="nov-focus"':'')+'>'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((v,i)=>'<'+(i?'td':'th scope="row"')+(focus.includes(i)?' class="nov-focus"':'')+'>'+esc(fmt(v))+'</'+(i?'td':'th')+'>').join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  const section = (title,body) => '<section class="content-box nov-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
  const details = (title,body) => '<details class="content-box nov-section"><summary>'+esc(title)+'</summary>'+body+'</details>';
  const effortLabels={none:'Sem raciocínio',low:'Low',medium:'Medium',high:'High',xhigh:'XHigh',max:'Max',reported:'Publicado (sem equivalência)'};
  const metricLabels={intelligence:'Intelligence Index (pontos)',costUsd:'Custo por tarefa (USD)',minutes:'Tempo por tarefa (min)',terminal:'Terminal-Bench 4.1 (%)',frontier:'FrontierCode-AA 2.0 (%)',automation:'AutomationBench-AA (%)'};
  function render() {
    const el=document.getElementById('november2026Container');
    if(!el) return;
    el.innerHTML='<div class="nov-intro"><p>Snapshot de 29/11/2026 · '+data.models.length+' modelos com medições · AA v5.0.2. Medium e High em primeiro plano. Não combina os scores com o catálogo de setembro.</p><p>Dados verificados, transcrições provisórias e avaliações qualitativas são separados. N/D = sem medição disponível. Nenhum score é inventado para preencher níveis ausentes.</p></div>'+
      section('Comparação por esforço','<div class="nov-controls"><label>Métrica <select id="novMetric">'+Object.entries(metricLabels).map(([k,v])=>'<option value="'+k+'">'+esc(v)+'</option>').join('')+'</select></label><label>Ordenar pelo esforço <select id="novEffort"><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option><option value="xhigh">XHigh</option><option value="max">Max</option><option value="none">Sem raciocínio</option><option value="reported">Publicado (sem equivalência)</option></select></label><label>Tarefas para projeção <input id="novTaskCount" type="number" min="1" max="1000000" value="100"></label><label><input id="novAllEfforts" type="checkbox"> Mostrar esforços secundários</label></div><fieldset class="nov-filters"><legend>Modelos</legend>'+data.models.map(m=>'<label><input class="nov-model" type="checkbox" value="'+esc(m.id)+'" checked> '+esc(m.name)+'</label>').join('')+'</fieldset><div id="novComparison" aria-live="polite"></div>')+
      section('Tarifas por milhão de tokens', '<p>USD. Tarifas-base da API, não franquias de assinaturas.</p>'+table(['Modelo','Entrada','Cache lido','Saída'],data.models.map(m=>[m.name,usd(m.pricing.input),usd(m.pricing.cacheRead),usd(m.pricing.output)]))+table(['Modelo / variante','Entrada','Cache lido','Saída'],data.pricingVariants.map(p=>[name(p.id)+' — '+p.label,usd(p.input),usd(p.cacheRead),usd(p.output)])))+
      section('Simulador de custo mensal','<p>Projeção de consumo igual entre modelos; não inclui gravação de cache, ferramentas ou sobretaxas não selecionadas. Tokens agregados por tarefa não equivalem ao tamanho de um único prompt.</p><div class="nov-controls">'+[['novInput','Entrada sem cache',200000],['novCache','Entrada em cache',800000],['novOutput','Saída + raciocínio',30000],['novDaily','Tarefas/dia',20],['novDays','Dias/mês',22]].map(([id,label,value])=>'<label>'+label+' <input id="'+id+'" type="number" min="0" max="1000000000" value="'+value+'"></label>').join('')+'</div><div id="novSimulation" aria-live="polite"></div>')+
      section('Programação, automação e raciocínio — Medium / High',table(['Modelo','Terminal M','Terminal H','FrontierCode M','FrontierCode H','Automation M','Automation H'],data.models.map(m=>[m.name,...['terminal','frontier','automation'].flatMap(k=>['medium','high'].map(e=>m.efforts[e]?.[k]==null?null:fmt(m.efforts[e][k])+'%'+(m.efforts[e].codingStatus==='provisional'?' *':'')))]),[2,4,6])+'<p>* Medição provisória; confirmar fonte específica. As três suites têm metodologias distintas.</p>')+
      section('Perfis dos modelos',table(['Modelo','Provedor','Entrada de imagens','Esforço recomendado','Harness recomendado','Perfil de engenharia'],data.models.map(m=>[m.name,m.provider,m.vision?'Sim':'N/D',m.recommended,m.harness,m.summary]))+'<p>Visão não significa geração de imagem ou de malha 3D nativa; essas atividades dependem de ferramentas. Gemini também admite áudio/vídeo conforme a API.</p>')+
      section('Benchmarks especializados — visão, design, 3D, agentes e alinhamento',data.tables.map(t=>details(t.title+' · '+(t.status==='verified'?'Verificado':'Provisório'),'<p>'+esc(t.note)+' '+source(t.source)+'</p>'+table(t.columns,t.rows.map(r=>[name(r[0]),...r.slice(1)])))).join(''))+
      section('Avaliação prática (heurística, não benchmark)', '<p>Escala 1–5: 5 excelente, 4 muito bom, 3 bom, 2 regular, 1 fraco. Não são taxas de sucesso e não alimentam o ranking medido.</p>'+data.qualitative.map(t=>details(t.title,table(t.columns,t.rows.map(r=>[name(r[0]),...r.slice(1)])))).join(''))+
      section('Recomendações por atividade',table(['Atividade','Primeira escolha','Alternativa','Terceira escolha'],data.recommendations))+
      section('Orquestração, subagentes e harnesses','<p>Execução paralela e background dependem do harness, suas ferramentas, permissões e plano; não são recursos garantidos pelo modelo sozinho.</p>'+table(['Etapa','Modelo / mecanismo'],data.workflow)+table(['Harness','Principal','Tarefas difíceis','Subagente'],data.harnesses)+table(['Modelo / grupo','Distribuição sugerida (%)'],data.distribution.models)+table(['Esforço','Distribuição sugerida (%)'],data.distribution.efforts))+
      section('Guardrails e completude de implementação', '<p>Não depender apenas do prompt para restringir operações. Políticas de segurança do provedor não são equivalentes a guardrails de engenharia.</p>'+table(['Restrição','Mecanismo verificável'],data.guardrails))+
      section('Metodologia, fontes e limites','<ul>'+data.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul><p>Dados provisórios são preservados para revisão; não constituem confirmação independente. Rankings históricos e metrologia do catálogo de setembro permanecem intactos.</p><ul>'+Object.entries(data.sources).map(([k,url])=>'<li>'+esc(k)+': <a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(url)+'</a></li>').join('')+'</ul>');
    const byId=id=>el.querySelector('#'+id);
    function updateComparison() {
      const metric=byId('novMetric').value, effort=byId('novEffort').value;
      const selected=Array.from(el.querySelectorAll('.nov-model:checked'), x=>x.value);
      const levels=byId('novAllEfforts').checked?data.efforts:data.efforts.filter(e=>['medium','high',effort].includes(e));
      const volume=Number(byId('novTaskCount').value);
      const validVolume=byId('novTaskCount').value!==''&&Number.isInteger(volume)&&volume>=1&&volume<=1000000;
      const results=compare(metric,effort,selected);
      const rows=results.map(r=>{
        const m=data.models.find(x=>x.id===r.id);
        return [m.name,...levels.map(e=>{
          const val=m.efforts[e]?.[metric];
          if(val==null)return null;
          return (metric==='costUsd'?usd(val):fmt(val)) + (['terminal','frontier','automation'].includes(metric)&&m.efforts[e].codingStatus==='provisional'?' *':'');
        }),validVolume?usd(m.efforts[effort]?.costUsd==null?null:m.efforts[effort].costUsd*volume):null];
      });
      const numeric=results.filter(r=>r.value!=null&&!r.provisional);
      const best=numeric[0];
      const highest=metric==='costUsd'||metric==='minutes'?Math.max(0,...numeric.map(r=>r.value)):metric==='intelligence'?65:100;
      const bars=numeric.map(r=>'<div class="nov-bar-row"><span>'+esc(name(r.id))+'</span><div class="nov-track"><div style="width:'+Math.min(100,r.value/(highest||1)*100)+'%"></div></div><strong>'+esc(metric==='costUsd'?usd(r.value):fmt(r.value))+'</strong></div>').join('');
      byId('novComparison').innerHTML='<p>'+esc(metricLabels[metric])+' · ordenação '+esc(effortLabels[effort])+(best?' · primeiro com dado verificado: '+esc(name(best.id)):' · nenhum dado verificado para esta seleção')+'</p>'+bars+(rows.length?table(['Modelo',...levels.map(e=>effortLabels[e]),'Projeção USD ('+effortLabels[effort]+')'],rows,levels.map((e,i)=>['medium','high'].includes(e)?i+1:-1)):'<p>Selecione pelo menos um modelo.</p>')+'<p>* Provisório, fora da ordenação dos verificados. '+(validVolume?'Projeção usa custo médio AA por tarefa, não preço por token.':'Informe quantidade inteira de tarefas de 1 a 1.000.000.')+'</p>';
    }
    function updateSimulation() {
      const fields=['novInput','novCache','novOutput','novDaily','novDays'];
      const values=fields.map(id=>Number(byId(id).value));
      if(fields.some(id=>byId(id).value===''||!byId(id).checkValidity())||!values.every(n=>Number.isFinite(n)&&n>=0)) {byId('novSimulation').textContent='Informe valores válidos, maiores ou iguais a zero.';return;}
      const [i,c,o,q,d]=values;
      const variants=data.pricingVariants.filter(p=>p.source&&p.label!=='Pico');
      const list=[...data.models.map(m=>({name:m.name,pricing:m.pricing})),...variants.map(p=>({name:name(p.id)+' — '+p.label,pricing:p}))];
      const rows=list.map(m=>({name:m.name,value:cost(m.pricing,i,c,o)})).sort((a,b)=>(a.value==null)-(b.value==null)||a.value-b.value);
      byId('novSimulation').innerHTML=table(['Modelo / tarifa','USD/tarefa','USD/mês'],rows.map(m=>[m.name,usd(m.value),usd(m.value==null?null:m.value*q*d)]));
    }
    el.querySelectorAll('#novMetric,#novEffort,#novAllEfforts,.nov-model').forEach(n=>n.addEventListener('change',updateComparison));
    byId('novTaskCount').addEventListener('input',updateComparison);
    ['novInput','novCache','novOutput','novDaily','novDays'].forEach(id=>byId(id).addEventListener('input',updateSimulation));
    updateComparison();updateSimulation();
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
