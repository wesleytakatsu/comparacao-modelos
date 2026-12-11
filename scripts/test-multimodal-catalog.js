const assert=require('node:assert/strict');
const d=require('../data/multimodal-catalog-2026.js');
const v=require('../data/multimodal-catalog-view.js');
assert.ok(d.models.length>=150);
const ids=new Set(d.models.map(m=>m.id));
assert.equal(ids.size,d.models.length);
for(const m of d.models){
  assert.ok(d.categories[m.category],m.id);
  assert.ok(m.sourceIds.length,m.id);
  for(const id of m.sourceIds)assert.ok(d.sources[id],id);
  for(const p of m.prices){
    assert.ok(Number.isFinite(p.amount)&&p.amount>=0,m.id);
    assert.ok(p.unit&&p.surface&&d.sources[p.source],m.id);
  }
  for(const p of m.profiles){
    assert.ok(p.vramGb>0&&d.sources[p.source],m.id);
    assert.ok(['vendor','estimate'].includes(p.evidence),m.id);
  }
}
for(const c of d.cohorts){
  assert.ok(d.sources[c.source]);
  for(const r of c.rows){assert.ok(ids.has(r.modelId),r.modelId);assert.equal(d.models.find(m=>m.id===r.modelId).category,c.category);assert.ok(Number.isFinite(r.score));}
  const results=v.rank(c.id);
  assert.ok(results.every((r,i)=>i===0||(c.direction==='asc'?results[i-1].score<=r.score:results[i-1].score>=r.score)));
}
for(const p of d.plans)assert.ok(d.sources[p.source]);
assert.ok(v.filterModels({category:'speech',language:'pt-BR'}).some(m=>m.id==='kokoro-82m'));
assert.ok(!v.filterModels({category:'speech',language:'pt-BR'}).some(m=>m.id==='qwen3-tts-0-6b-base'));
assert.ok(v.filterModels({category:'speech',language:'pt'}).some(m=>m.id==='qwen3-tts-0-6b-base'));
assert.ok(v.filterModels({category:'3d',api:true}).some(m=>m.id==='meshy-7-5'));
assert.equal(v.cost({amount:20},3),60);
assert.equal(v.cost({amount:20},-1),null);
assert.deepEqual(v.estimateColab({unitsPerHour:2,minutes:30,pricePerUnit:.1}),{units:1,usd:.1});
assert.equal(v.estimateColab({unitsPerHour:2,minutes:-1,pricePerUnit:.1}),null);
assert.equal(v.rank('invalid').length,0);
assert.ok(v.llmRows().length>=100);
assert.ok(v.colabRows({gpu:'t4',open:true,fit:true}).length>0);
for(const x of v.colabRows({gpu:'t4',open:true,fit:true})){
  assert.equal(x.model.openWeights,true);
  assert.ok(x.profile.vramGb<=16&&x.profile.evidence!=='lower-bound'&&!(x.profile.gpuCount>1));
}
assert.ok(v.modelDetail(d.models.find(m=>m.id==='gpt-image-2-6-sunburst')).includes('Modos de qualidade'));
console.log('Multimodal/Colab: '+d.models.length+' modelos, '+d.cohorts.length+' coortes, filtros e custos OK');

assert.ok(d.models.length>=191);
assert.ok(d.categories.sound);
for(const m of d.models)for(const f of m.technicalFacts??[]){
  assert.ok(f.key&&f.value!=null&&f.scope&&f.evidence==='vendor',m.id);
  assert.ok(d.sources[f.source]&&m.sourceIds.includes(f.source),f.source);
}
for(const w of d.watermarks)for(const s of w.sources)assert.ok(d.sources[s],s);
assert.ok(d.models.filter(m=>m.watermarkPolicy).every(m=>d.watermarks.some(w=>w.id===m.watermarkPolicy)));
assert.equal(d.models.find(m=>m.id==='whisper-small').languages.length,99);
assert.equal(d.models.find(m=>m.id==='whisper-large-v3').languages.length,100);
assert.ok(v.filterModels({category:'transcription',language:'ja'}).some(m=>m.id==='whisper-small'));
assert.ok(!v.filterModels({category:'transcription',language:'pt-BR'}).some(m=>m.id==='whisper-small'));
assert.equal(v.colabRows({gpu:'t4',query:'TRELLIS.2',fit:true}).length,0);
assert.ok(v.colabRows({gpu:'l4',query:'TRELLIS.2'}).some(x=>x.result==='No limite de memória'));
assert.ok(v.modelDetail(d.models.find(m=>m.id==='trellis-2-4b')).includes('geometrySeconds'));
assert.equal(v.completeness()['3d'].counts.models.before,16);
assert.equal(v.completeness()['3d'].counts.models.count,22);
assert.equal(v.creditScenario({monthlyUsd:20,credits:1000,creditsPerOutput:30,outputs:10}).totalUsd,20);
assert.equal(v.creditScenario({monthlyUsd:20,credits:1000,creditsPerOutput:30,outputs:100}).totalUsd,null);
assert.equal(v.creditScenario({monthlyUsd:20,credits:1000,creditsPerOutput:30,outputs:100,extraCreditUsd:.01}).totalUsd,40);
assert.equal(v.creditScenario({monthlyUsd:20,credits:1000,creditsPerOutput:0,outputs:10}),null);
assert.equal(v.creditScenario({monthlyUsd:20,credits:1000,creditsPerOutput:30,outputs:0}),null);
const comp=v.compareExecution({outputs:10,batch:2,minutesPerBatch:6,loadMinutes:30,unitsPerHour:2,usdPerCU:.5,apiUsdPerOutput:.2,attempts:1,brlPerUsd:5});
assert.equal(comp.jobs,5);
assert.equal(comp.localUsd,1);
assert.equal(comp.apiUsd,2);
assert.equal(comp.localBrl,5);
assert.equal(comp.breakEvenApprox,4);
assert.equal(v.compareExecution({outputs:10,batch:0,minutesPerBatch:6,loadMinutes:30,unitsPerHour:2,usdPerCU:.5,apiUsdPerOutput:.2}),null);
console.log('Dossiês estruturados, idiomas, triagem, custos e auditoria: OK');
