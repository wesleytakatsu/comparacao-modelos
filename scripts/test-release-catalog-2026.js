'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const d=require('../data/release-catalog-2026.js');
const v=require('../data/release-catalog-view.js');
const nov=require('../data/november-2026-view.js');
const historical=require('../data.js').AI_MODELS_DATA;
assert.equal(d.records.length,136);
assert.equal(v.currentModels.length,145);
assert.equal(new Set(v.currentModels.map(m=>m.id)).size,v.currentModels.length);
for(const m of d.records){
  for(const s of m.sourceIds)assert.ok(d.sources[s],m.id+': '+s);
  for(const [k,e] of Object.entries(m.efforts)){assert.ok(d.efforts.includes(k));assert.ok([d.benchmarkVersion,'5.1.1'].includes(e.benchmarkVersion));assert.ok(d.sources[e.source]);}
  if(m.pricing)assert.ok(d.sources[m.pricing.source]);
  if(m.predecessor)assert.ok(v.hasModel(m.predecessor)||historical[m.predecessor],m.predecessor);
}
assert.equal(d.go.offers.length,36);
assert.equal(d.go.utility.length,6);
assert.equal(d.go.offers.filter(o=>o.access==='temporary-free').length,2);
for(const o of d.go.offers){assert.ok(v.hasModel(o.modelId)||historical[o.modelId],o.modelId);assert.ok(d.sources[o.source]);assert.ok(d.sources[o.price.source]);}
for(const o of d.go.utility){assert.ok(d.sources[o.source]);assert.ok(d.sources[o.price.source]);}
assert.equal(v.getModel('kimi-k3-1-pro').efforts.reported.intelligence,47);
assert.equal(v.getModel('kimi-k3-1-pro').efforts.high,undefined);
assert.equal(v.getModel('gpt-6-2-astra').efforts.high.intelligence,60);
assert.equal(nov.compare('intelligence','high',['gpt-6-2-astra','kimi-k3-1-pro'])[0].value,60);
assert.equal(nov.compare('intelligence','high',['kimi-k3-1-pro'])[0].value,null);
assert.equal(nov.compare('intelligence','reported',['kimi-k3-1-pro'])[0].value,47);
assert.deepEqual(nov.compare('intelligence','medium',['gpt-6-cyber']),[
  {id:'gpt-6-cyber',value:null,provisional:false}
]);
assert.equal(nov.cost({input:null,cacheRead:0,output:1},100,0,100),null);
assert.ok(v.filterModels('Kimi').some(m=>m.id==='kimi-k3-1-pro'));
assert.equal(v.filterOffers('','temporary-free').length,2);
const mixed=v.allowanceUsage('go','monthly',[{id:'go:kimi-k3',spend:7.5},{id:'go:kimi-k3-1-pro',spend:30}]);
assert.equal(mixed.percent,100);assert.equal(mixed.overLimit,false);
assert.equal(v.allowanceUsage('go','fiveHours',[{id:'go:kimi-k3',spend:3}]).percent,100);
assert.equal(v.allowanceUsage('go','weekly',[{id:'go:kimi-k3',spend:8}]).overLimit,true);
assert.equal(v.allowanceUsage('go','monthly',[{id:'go:kimi-k3',spend:-1}]).valid,false);
assert.equal(v.allowanceUsage('go','monthly',[{id:d.go.offers.find(o=>o.access==='temporary-free').id,spend:1}]).valid,false);
assert.equal(v.allowanceUsage('go','monthly',[{id:'jev-1-14',spend:5}]).percent,50);
assert.ok(v.detailHtml('kimi-k3-1-pro').includes('Publicado (sem equivalência)'));
assert.ok(v.detailHtml('gpt-6-2-sol').includes('GPT-6.2 Sol'));
assert.ok(v.detailHtml('gpt-6-2-sol').includes('#november-2026?models=gpt-6-2-sol'));
assert.ok(v.detailHtml('gpt-6-2-sol').includes('Humanity&#39;s First Exam — Vision'));
assert.equal(v.getModel('gpt-6-2-sol').api.maxInputTokens,922000);
assert.equal(v.getModel('claude-opus-5-5').contextTokens,1000000);
assert.equal(v.getModel('gemini-4-hydrogen').maxOutputTokens,65536);
assert.equal(v.getModel('gemini-4-hydrogen').api.longDecodeTokens,1048576);
assert.ok(v.detailHtml('gemini-4-hydrogen').includes('https://aistudio.google.com/docs/models/gemini-4-hydrogen'));
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
for(const id of ['view-releases','view-go-current','view-release-detail','releaseCatalogContainer','goCurrentContainer','releaseDetailContainer'])assert.ok(html.includes('id="'+id+'"'),id);
assert.equal(d.date,'2026-12-31');
assert.equal(d.previousDate,'2026-11-29');
assert.equal(v.getModel('gemini-4-argon').lifecycle.effectiveDate,'2026-12-15');
assert.equal(v.getModel('gemini-4-argon').lifecycle.replacement,'gemini-4-carbon');
assert.equal(v.getModel('muse-ember-1-1').efforts.max.intelligence,40.8);
assert.equal(v.getModel('qwen4-35b-a3b').parameters.ngramEmbeddingBillions,20);
assert.equal(v.getModel('minimax-m4').openWeights,null);
assert.equal(d.go.offers.find(o=>o.modelId==='glm-5-4').requests5h.go,198);
assert.equal(d.go.offers.find(o=>o.modelId==='kimi-k3-1-pro').allowance.go,60);
assert.equal(d.go.offers.find(o=>o.modelId==='hy4-1-flash').access,'subscription');
assert.equal(d.go.offers.some(o=>o.modelId==='hy3-tencent'),false);
assert.equal(d.go.offers.find(o=>o.id==='go:muse-ember-1-1').access,'subscription');
assert.equal(d.console.offers.find(o=>o.modelId==='amazon-ergo-1-0').price.input,1.1);
assert.equal(v.getModel('amazon-ergo-1-0').pricing.input,1);
assert.ok(v.detailHtml('qwen4-35b-a3b').includes('Apache-2.0'));
assert.ok(v.detailHtml('gemini-4-argon').includes('2026-12-15'));
assert.ok(v.detailHtml('amazon-ergo-1-0').includes('OpenCode Console'));
assert.equal(d.go.plans.find(p=>p.id==='teams').minMembers,1);
assert.equal(d.go.plans.find(p=>p.id==='plus').billingTerms.find(t=>t.months===12).totalUsd,432);
for(const o of d.go.offers.filter(o=>o.access!=='temporary-free'))assert.equal(o.allowance.teams,o.allowance.go+5,o.id);
assert.equal(v.allowanceUsage('teams','monthly',[{id:'go:kimi-k3-1-pro',spend:65}]).percent,100);
assert.equal(d.go.offers.find(o=>o.id==='go:step-5').modelId,'step-5');
assert.ok(!d.go.offers.some(o=>o.modelId==='step-5-preview'));
assert.equal(v.getModel('step-5').efforts.reported.intelligence,40);
assert.equal(v.getModel('step-5-preview').efforts.reported.intelligence,29);
assert.equal(v.getModel('minimax-m4').efforts.max.intelligence,47);
assert.equal(v.getModel('glm-5-4').efforts.max.terminal,46.5);
assert.equal(v.getModel('hy4-flash').efforts.reported.costUsd,.0562);
assert.equal(v.getModel('qwen4-35b-a3b').efforts.xhigh.intelligence,25);
assert.equal(v.getModel('gemini-4-carbon').released,'2026-11-10');
assert.equal(v.getModel('gemini-4-carbon').maxOutputTokens,65536);
assert.equal(v.getModel('claude-fable-5-2').maxOutputTokens,128000);
assert.equal(new Set(d.console.offers.map(o=>o.apiId)).size,d.console.offers.length);
assert.equal(d.console.offers.length,89);
for(const o of d.console.offers){assert.ok(d.sources[o.price.source]);assert.ok(o.endpoint.startsWith('https://opencode.ai/inference/'));if(o.price.longContext)assert.ok(o.price.longContext.threshold>0);}
assert.equal(d.console.offers.find(o=>o.apiId==='gpt-6.2-sol').price.longContext.output,15);
assert.ok(v.detailHtml('gemini-4-carbon').includes('Long decode'));
assert.equal(v.weightEstimate('qwen4-35b-a3b').rows[0].totalGB,28.5);
assert.equal(v.weightEstimate('qwen4-35b-a3b').rows[0].mainGB,17.5);
assert.equal(v.weightEstimate('minimax-m4'),null);
assert.ok(v.detailHtml('qwen4-35b-a3b').includes('não é VRAM mínima'));
assert.equal(d.revision,'2026-12-31.6');
assert.equal(v.getModel('gemma-4-e4b').parameters.totalBillions,8);
assert.equal(v.getModel('gemma-4-e4b').parameters.activeBillions,null);
assert.equal(v.getModel('gemma-4-e4b').license,'Apache-2.0');
assert.equal(v.weightEstimate('gemma-4-e2b').rows[0].mainGB,2.55);
assert.equal(v.getModel('mimo-v2-6-pro-mopd').parameters.totalBillions,1020);
assert.equal(v.getModel('longcat-2-5').parameters.activeBillions,48);
assert.equal(v.getModel('longcat-2-5').extraBenchmarks.find(b=>b.benchmark==='DeepSWE v1.1').nature,'vendor');
assert.equal(v.getModel('longcat-2-5').efforts.reported,undefined);
assert.equal(v.getModel('nemotron-3-5-bolt-e4b-q4-k-m').contextTokens,65536);
assert.equal(v.getModel('nemotron-3-5-bolt-e4b').canonicalId,'nemotron-3-5-bolt-e4b-q4-k-m');
assert.equal(v.getModel('nemotron-3-5-bolt-74b-a9b-24gb').hardwareProfiles[1].gpuMemoryGb,48);
assert.equal(v.getModel('deepseek-v4-1-flash-1017').maxOutputTokens,384000);
assert.equal(v.getModel('nanbeige-4-3-3b').parameters.totalBillions,4.17);
assert.equal(v.getModel('kimi-k3-1-pro').pricing.cacheRead,.2);
assert.equal(d.researchCohorts.find(c=>c.id==='aa-decision-v2-1-dec').rows[0][3],77);
assert.ok(v.researchTable().includes('USD/1M tarefas'));
assert.ok(v.detailHtml('muse-ember-1-1').includes('AA-CalendarBench'));
assert.ok(v.detailHtml('nemotron-3-5-bolt-74b-a9b-24gb').includes('Receitas de hardware'));
console.log('Catálogo de dezembro: referências, comparador, dossiês, ciclo de vida e franquias OK.');

const astra63=v.getModel('gpt-6-3-astra');
assert.equal(astra63.released,'2026-12-11');
assert.equal(astra63.api.maxInputTokens,922000);
assert.equal(astra63.contextTokens,1050000);
assert.equal(astra63.knowledgeCutoff,'2026-05-18');
assert.equal(astra63.openWeights,false);
assert.deepEqual(astra63.supportedEfforts,['low','medium','high','xhigh','max']);
assert.equal(astra63.efforts.persistent,undefined);
assert.equal(astra63.persistentMode,true);
assert.equal(astra63.efforts.medium.costUsd,1.01);
assert.equal(astra63.efforts.max.intelligence,64);
assert.equal(astra63.efforts.max.terminal,66.2);
assert.equal(astra63.extraBenchmarks.find(b=>b.effort==='persistent'&&b.benchmark==='AA Intelligence Index v5.0.2').value,63);
assert.equal(d.researchCohorts.find(c=>c.id==='astra63-launch-terminal').rows[0][3],67.3);
assert.equal(astra63.capabilities.ultrafast,false);
assert.equal(astra63.pricing.longContext.output,60);
assert.equal(d.console.offers.find(o=>o.modelId===astra63.id).price.longContext.threshold,272000);
assert.ok(!d.go.offers.some(o=>o.modelId===astra63.id));
assert.equal(nov.compare('intelligence','max',[astra63.id])[0].value,64);
assert.ok(v.detailHtml(astra63.id).includes('Persistent (modo separado)'));
assert.ok(v.detailHtml(astra63.id).includes('https://developers.openai.com/api/docs/models/gpt-6.3-astra'));
console.log('GPT-6.3 Astra: preços, modos, origem das métricas e disponibilidade verificados.');

const ds1214=v.getModel('deepseek-v4-1-flash-1214');
assert.equal(ds1214.predecessor,'deepseek-v4-1-flash-1017');
assert.equal(ds1214.efforts.max.intelligence,41);
assert.equal(ds1214.efforts.max.terminal,53);
assert.equal(ds1214.license,'MIT');
assert.equal(ds1214.parameters.activeBillions,16);
assert.equal(ds1214.pricing.offPeak.output,.6);
assert.equal(ds1214.extraBenchmarks.find(b=>b.source==='deepseek1214Vals'&&b.benchmark==='Terminal-Bench 4.1').value,44.95);
assert.equal(ds1214.extraBenchmarks.find(b=>b.source==='deepseek1214Launch'&&b.benchmark==='Terminal-Bench 4.1').value,61.1);
assert.ok(v.hasModel('deepseek-v4-1-flash-1017'));
assert.equal(d.go.offers.find(o=>o.modelId===ds1214.id).requests5h.go,43300);
assert.equal(d.console.offers.find(o=>o.apiId==='deepseek-v4.1-flash').modelId,ds1214.id);
assert.equal(d.console.offers.find(o=>o.apiId==='deepseek-v4.1-flash').price.input,.12);
assert.equal(astra63.extraBenchmarks.find(b=>b.source==='astra63ValsDec15'&&b.benchmark==='Code Migration v1.1').value,91.83);
assert.equal(astra63.extraBenchmarks.find(b=>b.source==='astra63ValsDec15'&&b.benchmark==='Terminal-Bench 4.1').value,71.72);
assert.ok(v.getModel('muse-ember-1-1').modalities.includes('audio'));
assert.ok(v.getModel('muse-ember-1-1').modalities.includes('pdf'));
assert.ok(v.detailHtml(ds1214.id).includes('DeepSeek V4.1 Flash 1214'));
for(const m of [ds1214,astra63])for(const b of m.extraBenchmarks)assert.ok(d.sources[b.source],b.source);
console.log('Revisão 15/12: DeepSeek 1214, Vals, Muse e ofertas Go/Console.');

const blender=d.researchCohorts.filter(c=>c.id.startsWith('blender-'));
assert.equal(blender.length,66);
assert.equal(blender.reduce((n,c)=>n+c.rows.length,0),616);
assert.equal(new Set(d.researchCohorts.map(c=>c.id)).size,d.researchCohorts.length);
for(const c of d.researchCohorts){assert.ok(d.sources[c.source],c.id);for(const r of c.rows){assert.equal(r.length,['aa-511-dec30','aa-511-dec31-new'].includes(c.id)?6:5,c.id);assert.ok(Number.isFinite(r[3]),c.id);}}
assert.equal(blender.find(c=>c.id==='blender-arena-d1').rows[0][3],84.9);
assert.ok(!blender.find(c=>c.id==='blender-arena-micro').rows.some(r=>r[0]==='gpt-6-3-astra'||r[0]==='deepseek-v4-1-flash-1214'));
assert.equal(blender.find(c=>c.id==='blender-glb-preliminary').rows[0][3],1594);
assert.equal(blender.find(c=>c.id==='blender-dust-3dcode-exec').rows.find(r=>r[0]==='dust-research-v1-4b')[3],99.5);
assert.ok(v.researchTable(null,'blender').includes('BlenderArena'));
assert.ok(!v.researchTable(null,'other').includes('BlenderArena'));
assert.ok(v.detailHtml('dust-research-v1-9b').includes('Sand3D'));
assert.equal(v.weightEstimate('deepseek-v4-1-flash-1214').rows[0].totalGB,374);
assert.equal(v.weightEstimate('flint-1-1').rows[0].totalGB,19.9);
assert.equal(v.getModel('subq-savant-1-4').contextTokens,4000000);
assert.equal(v.getModel('nex-n3-flash-preview').openWeights,false);
assert.ok(v.getModel('muse-ember-1-1').pricing.validThroughInstant);
assert.equal(d.researchCohorts.find(c=>c.id==='decision-aa-dec14').rows.find(r=>r[0]==='drex-max-v2')[3],77);
console.log('Blender: coortes, protocolos, Dust, Engram e novas informações de dezembro verificados.');

const helium=v.getModel('gemini-helium');
assert.equal(helium.apiId,'gemini-helium');
assert.equal(helium.contextTokens,1048576);
assert.equal(helium.maxOutputTokens,65536);
assert.deepEqual(helium.supportedEfforts,['minimal','low','medium','high','xhigh']);
assert.equal(helium.defaultEffort,'high');
assert.equal(helium.pricing.input,1.5);
assert.equal(helium.pricing.priority.cacheRead,.135);
assert.equal(helium.pricing.freeTier,true);
assert.equal(helium.extraBenchmarks.length,110);
assert.equal(nov.compare('intelligence','high',[helium.id],'5.0.2')[0].value,null);
assert.equal(d.researchCohorts.find(c=>c.id==='aa-index-v51-helium-launch').version,'5.1');
assert.equal(d.researchCohorts.find(c=>c.id==='aa-index-v51-helium-launch').rows[0][3],55);
assert.ok(!d.go.offers.some(o=>o.modelId===helium.id));
assert.ok(d.console.offers.some(o=>o.modelId===helium.id));
assert.ok(v.detailHtml(helium.id).includes('minimal'));
console.log('Gemini Helium: limites, preços, esforços, proveniência e coorte AA v5.1 verificados.');

for(const id of ['claude-opus-5-6','claude-sonnet-5-6','gemini-helium']){const m=v.getModel(id);assert.equal(m.openWeights,false);assert.equal(Object.keys(m.efforts).length,5);assert.ok(Object.values(m.efforts).every(e=>e.benchmarkVersion==='5.1.1'));assert.ok(d.console.offers.some(o=>o.modelId===id));assert.ok(v.detailHtml(id).includes('5.1.1'));}
assert.equal(v.getModel('gemini-helium').efforts.minimal.intelligence,21);
assert.equal(v.getModel('claude-opus-5-6').extraBenchmarks.find(b=>b.benchmark==='BenchCAD 2.1 (with tools)').value,91.4);
assert.equal(d.researchCohorts.find(c=>c.id==='aa-511-dec30').rows.length,15);

for(const id of ['claude-opus-5-6','claude-sonnet-5-6','gemini-helium']){const m=v.getModel(id);assert.ok(m.technicalSections.length>=4);for(const s of m.technicalSections)for(const row of s.rows)assert.ok(d.sources[row[2]],row[2]);assert.ok(v.detailHtml(id).includes(m.technicalSections[0].title));}
assert.equal(v.getModel('claude-opus-5-6').extraBenchmarks.find(b=>b.benchmark==='BenchCAD 2.1 (without tools)').value,89.5);
assert.equal(nov.compare('intelligence','high',['claude-opus-5-6'],'5.0.2')[0].value,null);
assert.equal(nov.compare('intelligence','high',['claude-opus-5-6'],'5.1.1')[0].value,61);
assert.equal(d.researchCohorts.find(c=>c.id==='claude56-launch-7').rows.length,6);

assert.equal(nov.compare('intelligence','high',['claude-opus-5-6'])[0].value,null);
assert.ok(v.detailHtml('gemini-helium').includes('Multimodalidade e limites de arquivos'));
assert.ok(v.detailHtml('claude-opus-5-6').includes('Golden Gate Bridge'));

assert.equal(d.researchCohorts.length,229);
assert.equal(d.records.filter(m=>m.id==='gemini-helium').length,1);
assert.ok(helium.extraBenchmarks.some(b=>b.benchmark==='Parking Bench 3D — redução de tempo'));
assert.equal(helium.pricing.batch.output,3.75);
assert.equal(helium.pricing.flex.cacheRead,.0375);
assert.ok(helium.sourceIds.includes('heliumGuide')&&helium.sourceIds.includes('heliumCloudGuideDec30'));
assert.ok(v.detailHtml(helium.id).includes('Priority'));
assert.ok(v.researchTable(null,'blender').includes('BlenderArena')&&!v.researchTable(null,'other').includes('BlenderArena'));

assert.equal(v.getModel('glm-5-4').openWeights,true);
assert.equal(d.researchCohorts.find(c=>c.id==='aa-511-dec31-new').rows.length,10);
assert.equal(v.getModel('kimi-k3-2-flash').efforts.max.intelligence,44);
assert.equal(nov.compare('intelligence','max',['kimi-k3-2-flash'],'5.0.2')[0].value,null);
assert.equal(nov.compare('intelligence','max',['kimi-k3-2-flash'],'5.1.1')[0].value,44);
console.log('Atualização de mercado 31/12: pesos GLM, Kimi e coorte AA verificados.');

const dory=v.getModel('nemotron-labs-dory-2-0-4b');
assert.equal(dory.parameters.totalBillions,4);
assert.equal(dory.extraBenchmarks.find(b=>b.benchmark==='SWE-bench Verified'&&b.effort==='K=4').value,65.5);
assert.equal(dory.extraBenchmarks.filter(b=>b.benchmark==='SWE-bench Verified').length,4);
assert.equal(Object.keys(dory.efforts).length,0);
assert.ok(v.detailHtml(dory.id).includes('K=4'));
assert.equal(v.getModel('nemotron-labs-cascade-3-30b-a3b').extraBenchmarks.find(b=>b.benchmark==='Terminal-Bench 4.1').value,18.5);
assert.equal(v.getModel('hydra-1-flash').license,'MIT');
assert.equal(v.getModel('minicpm-o-5-5').outputModalities.includes('audio'),true);
assert.equal(d.researchCohorts.filter(c=>c.id.startsWith('dory-loop-')).length,13);
assert.equal(d.researchCohorts.find(c=>c.id==='deeprsi-11-elo').rows[0][3],1987);
console.log('Complemento 31/12: Dory, Cascade, Hydra, MiniCPM-o, DeepRSI OK');

assert.equal(v.tariffSnapshot(v.getModel('muse-ember-1-1')).active.input,.07);
assert.equal(v.tariffSnapshot(v.getModel('muse-ember-1-1'),'2026-12-11').active.input,0);
assert.equal(v.getModel('minimax-m4').pricing.input,.8);
assert.equal(v.getModel('qwen4-35b-a3b').pricing.input,.06);
assert.equal(v.getModel('minicpm5-2b').contextTokens,131072);
for(const m of v.currentModels){
  const html=v.detailHtml(m.id);
  assert.ok(html.includes('Cobertura do dossiê'),m.id);
  assert.ok(v.dossierCoverage(m.id).length>=18,m.id);
  assert.ok(v.dossierSources(m).length,m.id);
  assert.ok(!html.includes('undefined %'),m.id);
}
for(const m of d.records)for(const s of m.technicalSections??[])for(const row of s.rows??[])assert.ok(d.sources[row[2]],m.id+': '+row[2]);
console.log('Dossiês de lançamentos: '+v.currentModels.length+' renderizados e auditados.');

assert.equal(v.getModel('mimo-v2-6-flash').maxOutputTokens,128000);
assert.ok(v.getModel('mimo-v2-6-flash').modalities.includes('audio'));
assert.equal(v.getModel('mimo-v2-6-pro').pricing.batch.output,.435);
assert.ok(v.detailHtml('deepseek-v4-1-flash-1214').includes('381,5 GB'));
