'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const d=require('../data/november-2026.js');
const v=require('../data/november-2026-view.js');
assert.equal(d.models.length,9);
assert.equal(new Set(d.models.map(m=>m.id)).size,9);
assert.equal(d.benchmarkVersion,'5.0.2');
const ids=d.models.map(m=>m.id);
for(const m of d.models){
  assert.ok(d.sources[m.source]);
  assert.deepEqual(Object.keys(m.efforts),d.efforts);
  for(const r of Object.values(m.efforts)){
    if(!r)continue;
    assert.ok(r.intelligence>=0&&r.intelligence<=100);
    assert.ok(r.costUsd>=0&&r.minutes>=0);
    for(const k of ['terminal','frontier','automation'])assert.ok(r[k]===null||(r[k]>=0&&r[k]<=100));
  }
}
assert.equal(v.compare('intelligence','medium',ids)[0].id,'gpt-6-2-sol');
assert.equal(v.compare('intelligence','high',ids)[0].value,55);
assert.equal(v.compare('costUsd','medium',ids)[0].id,'gpt-6-luna');
assert.equal(v.compare('intelligence','medium',ids).filter(x=>x.value===null).length,2);
assert.equal(v.compare('terminal','high',ids).find(x=>x.id==='deepseek-v4-1-flash-1017').provisional,false);
assert.equal(v.compare('intelligence','high',[]).length,0);
assert.equal(v.cost({input:2,cacheRead:.1,output:10},200000,800000,30000),.78);
assert.equal(v.cost({input:.5,cacheRead:null,output:2.5},1,1,1),null);
assert.equal(v.cost({input:2,cacheRead:.1,output:10},-1,0,0),null);
for(const t of [...d.tables,...d.qualitative]){
  assert.ok(t.rows.every(r=>r.length===t.columns.length),t.title);
  if(t.source)assert.ok(d.sources[t.source]);
}
assert.ok(d.tables.some(t=>t.id==='alignment'&&t.note.includes('casos sinalizados')));
assert.equal(d.tables.find(t=>t.id==='alignment').rows.length,9);
assert.equal(d.models.find(m=>m.id==='deepseek-v4-1-flash-1017').efforts.none.terminal,9.1);
assert.ok(d.tables.some(t=>t.id==='arena3d'));
assert.ok(d.tables.some(t=>t.id==='claude'));
assert.equal(d.distribution.models.reduce((s,r)=>s+r[1],0),100);
assert.equal(d.distribution.efforts.reduce((s,r)=>s+r[1],0),100);
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
assert.ok(html.includes('id="view-november-2026"'));
assert.ok(html.includes('data-route="november-2026"'));
assert.ok(html.indexOf('src="data/november-2026.js"')<html.indexOf('src="data/november-2026-view.js"'));
assert.ok(html.indexOf('src="data/november-2026-view.js"')<html.indexOf('src="app.js"'));
assert.ok(app.includes("case 'november-2026':"));
console.log('Snapshot novembro: dados, ordenação, custo e rota OK');
