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
assert.equal(v.completeness()['3d'].counts.models.count,51);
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

const fs=require('node:fs'), path=require('node:path');
const tutorials=d.colabTutorials.entries;
assert.ok(tutorials.length>=70);
assert.equal(new Set(tutorials.map(t=>t.id)).size,tutorials.length);
const gpuIds=new Set(d.gpus.map(g=>g.id));
for(const t of tutorials){
  const m=d.models.find(m=>m.id===t.modelId);
  assert.equal(m?.openWeights,true,t.id);
  assert.ok(d.colabTutorials.tasks[t.task]&&t.checkpoint&&t.setup&&t.run&&t.notes,t.id);
  assert.ok(t.sourceIds.length&&t.sourceIds.every(s=>d.sources[s]),t.id);
  assert.ok(t.configs.length,t.id);
  for(const c of t.configs){
    assert.ok(c.gpus.length&&c.gpus.every(g=>gpuIds.has(g)),t.id);
    assert.ok(c.precision&&c.quality&&c.notes,t.id);
    assert.ok(['vendor','estimate'].includes(c.evidence));
  }
  if(t.notebook){
    assert.equal(t.status,'notebook-unverified');
    assert.match(t.notebook,/^[a-z0-9-]+\.ipynb$/);
    const nb=JSON.parse(fs.readFileSync(path.join(__dirname,'../notebooks',t.notebook),'utf8'));
    assert.equal(nb.nbformat,4);
    assert.ok(nb.cells.some(c=>c.cell_type==='code'));
    assert.ok(nb.cells.filter(c=>c.cell_type==='code').every(c=>c.execution_count===null&&c.outputs.length===0));
    assert.match(v.notebookUrl(t),/^https:\/\/colab\.research\.google\.com\/github\//);
  } else assert.equal(t.status,'official-guide-unverified');
}
assert.ok(v.filterTutorials({task:'musicEdit',gpu:'t4',notebook:true}).some(t=>t.modelId==='ace-step-1-5-turbo'));
assert.ok(v.filterTutorials({task:'musicEdit',gpu:'t4',notebook:true}).some(t=>t.modelId==='htdemucs'));
assert.ok(v.filterTutorials({task:'tts',gpu:'t4',notebook:true}).some(t=>t.modelId==='kokoro-82m'));
assert.ok(v.filterTutorials({task:'mesh',gpu:'t4',notebook:true}).some(t=>t.modelId==='triposr'));
assert.equal(v.filterTutorials({gpu:'t4',modelId:'trellis-2-4b'}).length,0);
assert.equal(v.filterTutorials({gpu:'t4',modelId:'flux-1-schnell'}).length,0);
assert.equal(v.filterTutorials({gpu:'a100-40',modelId:'wan-2-2-t2v-a14b'}).length,0);
assert.ok(v.filterTutorials({task:'video',gpu:'t4',notebook:true}).some(t=>t.modelId==='wan-2-1-t2v-1-3b'));
assert.ok(v.filterTutorials({modelId:'gpt-image-2-6-sunburst'}).length===0);
assert.ok(v.tutorialDetail(tutorials.find(t=>t.modelId==='kokoro-82m'),'t4').includes('Abrir notebook Colab'));
assert.ok(v.modelDetail(d.models.find(m=>m.id==='kokoro-82m')).includes('#colab?model=kokoro-82m'));
assert.ok(fs.readFileSync(path.join(__dirname,'../app.js'),'utf8').includes('renderColab(new URLSearchParams(queryPart))'));
console.log('Tutoriais Colab: '+tutorials.length+' receitas, '+new Set(tutorials.map(t=>t.modelId)).size+' modelos, '+new Set(tutorials.filter(t=>t.notebook).map(t=>t.notebook)).size+' notebooks, filtros e referências OK');

const threeD=d.cohorts.filter(c=>c.category==='3d');
assert.equal(threeD.length,40);
assert.equal(threeD.reduce((n,c)=>n+c.rows.length,0),279);
assert.equal(new Set(d.cohorts.map(c=>c.id)).size,d.cohorts.length);
for(const c of threeD){
  assert.ok(c.scope&&['independent','vendor','official'].includes(d.sources[c.source].kind),c.id);
  assert.equal(new Set(c.rows.map(r=>r.modelId)).size,c.rows.length,c.id);
  assert.ok(['asc','desc'].includes(c.direction));
  for(const row of c.rows)assert.ok(row.config&&row.priceUsd===null,c.id);
}
assert.equal(v.rank('3d-spar-gso-cd')[0].modelId,'spar3d');
assert.equal(v.rank('3d-spar-gso-time')[0].modelId,'triposr');
assert.equal(v.rank('3d-spar-omni-fs01')[0].modelId,'spar3d');
assert.equal(v.rank('3d-rapidata-live-overall',{open:'yes'})[0].modelId,'trellis-2-4b');
assert.equal(v.rank('3d-rapidata-snapshot-geometry',{open:'yes'})[0].score,1056);
assert.ok(v.modelBenchmarks('hunyuan3d-2-1').some(x=>x.kind==='independent'));
assert.ok(v.modelBenchmarks('hunyuan3d-2-1').some(x=>x.kind==='vendor'||x.kind==='official'));
assert.equal(v.modelBenchmarks('pixal3d-multiview').length,0);
assert.ok(v.modelDetail(d.models.find(m=>m.id==='trellis-2-4b')).includes('Rapidata'));
assert.ok(v.modelDetail(d.models.find(m=>m.id==='trellis-2-4b')).includes('Avaliar a malha'));
assert.equal(v.filterTutorials({modelId:'sam-3d-objects',gpu:'t4'}).length,0);
assert.ok(v.filterTutorials({modelId:'pixal3d',gpu:'a100-40'}).length);
assert.equal(v.filterTutorials({modelId:'pixal3d',gpu:'t4'}).length,0);
const meshNb=JSON.parse(fs.readFileSync(path.join(__dirname,'../notebooks',d.meshQuality.notebook),'utf8'));
assert.equal(meshNb.nbformat,4);
assert.ok(meshNb.cells.filter(c=>c.cell_type==='code').every(c=>c.execution_count===null&&c.outputs.length===0));
console.log('3D: '+threeD.length+' coortes, '+threeD.reduce((n,c)=>n+c.rows.length,0)+' resultados e avaliador de malhas OK');

assert.equal(d.models.length,239);
console.log('Atualização multimodal 31/12: catálogo expandido.');

const newModels=new Map(d.models.map(m=>[m.id,m]));
assert.equal(newModels.get('qwen-image-3-5').prices.find(p=>p.variant==='saída 1K Singapore').amount,.012);
assert.equal(newModels.get('qwen-audio-4-asr').prices[0].amount,.00003);
assert.equal(newModels.get('gpt-live-1-2').prices[1].amount,.07);
assert.equal(newModels.get('zonos3-mini').languages.length,43);
assert.ok(v.filterTutorials({gpu:'t4',modelId:'zonos3-mini'}).length);
assert.equal(v.colabRows({gpu:'t4',query:'MAGI-2',fit:true}).length,0);
assert.equal(v.rank('3d-hyworld3-5')[0].modelId,'hy-world-3');
assert.equal(v.rank('3d-hyworld3-5')[0].score,3.07);
console.log('Complemento de mídia: tarifas Qwen/Live, ZONOS3 e mundos 3D OK');

for(const m of d.models){
  const h=v.modelDetail(m);
  assert.ok(h.includes('Cobertura do dossiê'),m.id);
  assert.ok(v.dossierCoverage(m).length>0,m.id);
  assert.ok(h.includes('#colab?model='),m.id);
}
console.log('Dossiês multimodais: '+d.models.length+' renderizados e auditados.');

const h35=d.models.find(m=>m.id==='tripo-h3-5');
assert.equal(h35.status,'released');
assert.equal(h35.prices.find(p=>p.variant==='Detailed — Extreme 8K').amount,.75);
assert.equal(h35.technicalFacts.find(f=>f.key==='detailedFaceMax').value,5000000);
assert.equal(d.models.find(m=>m.id==='hunyuan3d-3-6').prices[0].amount,.6);
assert.ok(v.modelDetail(d.models.find(m=>m.id==='rodin-2-5-high')).includes('200.000'));
assert.ok(d.models.find(m=>m.id==='meshy-7-5').formats.includes('3MF'));
