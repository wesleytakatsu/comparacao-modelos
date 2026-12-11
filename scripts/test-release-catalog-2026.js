'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const d=require('../data/release-catalog-2026.js');
const v=require('../data/release-catalog-view.js');
const nov=require('../data/november-2026-view.js');
const historical=require('../data.js').AI_MODELS_DATA;
assert.equal(d.records.length,76);
assert.equal(v.currentModels.length,85);
assert.equal(new Set(v.currentModels.map(m=>m.id)).size,v.currentModels.length);
for(const m of d.records){
  for(const s of m.sourceIds)assert.ok(d.sources[s],m.id+': '+s);
  for(const [k,e] of Object.entries(m.efforts)){assert.ok(d.efforts.includes(k));assert.equal(e.benchmarkVersion,d.benchmarkVersion);assert.ok(d.sources[e.source]);}
  if(m.pricing)assert.ok(d.sources[m.pricing.source]);
  if(m.predecessor)assert.ok(v.hasModel(m.predecessor)||historical[m.predecessor],m.predecessor);
}
assert.equal(d.go.offers.length,31);
assert.equal(d.go.utility.length,6);
assert.equal(d.go.offers.filter(o=>o.access==='temporary-free').length,4);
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
assert.equal(v.filterOffers('','temporary-free').length,4);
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
assert.equal(d.date,'2026-12-11');
assert.equal(d.previousDate,'2026-11-29');
assert.equal(v.getModel('gemini-4-argon').lifecycle.effectiveDate,'2026-12-15');
assert.equal(v.getModel('gemini-4-argon').lifecycle.replacement,'gemini-4-carbon');
assert.equal(v.getModel('muse-ember-1-1').efforts.max.intelligence,40.8);
assert.equal(v.getModel('qwen4-35b-a3b').parameters.ngramEmbeddingBillions,20);
assert.equal(v.getModel('minimax-m4').openWeights,null);
assert.equal(d.go.offers.find(o=>o.modelId==='glm-5-4').requests5h.go,198);
assert.equal(d.go.offers.find(o=>o.modelId==='kimi-k3-1-pro').allowance.go,60);
assert.equal(d.go.offers.find(o=>o.modelId==='hy4-flash').access,'subscription');
assert.equal(d.go.offers.some(o=>o.modelId==='hy3-tencent'),false);
assert.equal(d.go.offers.find(o=>o.id==='go:muse-ember-1-1-free').availability,'conflicting');
assert.equal(d.console.offers.find(o=>o.modelId==='amazon-ergo-1-0').price.input,1.1);
assert.equal(v.getModel('amazon-ergo-1-0').pricing.input,1);
assert.ok(v.detailHtml('qwen4-35b-a3b').includes('Apache-2.0'));
assert.ok(v.detailHtml('gemini-4-argon').includes('2026-12-15'));
assert.ok(v.detailHtml('amazon-ergo-1-0').includes('OpenCode Console'));
console.log('Catálogo de dezembro: referências, comparador, dossiês, ciclo de vida e franquias OK.');
