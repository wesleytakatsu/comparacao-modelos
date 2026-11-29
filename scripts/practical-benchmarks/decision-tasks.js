'use strict';

const version = '2026-11-29.3';
const resultSchema = {
  type: 'object', additionalProperties: false, required: ['answers'], properties: {
    answers: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['id','items'], properties: {
      id: { type: 'string' }, items: { type: 'array', items: { type: 'string' } }
    } } }
  }
};
const instructions = 'Use only the synthetic task text. Do not call tools or read files. Return {"answers":[{"id":"question ID","items":["answer"]}]} in question order. Each items array follows the question instructions. Use strings, including numeric values.';

const definitions = {
  architecture: {
    label: 'Arquitetura · migração sem interromper leitores',
    prompt: [
      'A store shifts an identifier from a single orders table to a normalized table. Old readers remain online. Operations have IDs: expand (add table and nullable column), dual (also write normalized rows), copy (backfill old rows), check (reconcile both tables), switch (read new table), purge (remove legacy table).',
      'A phase is eligible after all its prerequisites. Dependencies: dual after expand; copy after dual; check after copy; switch after check; purge after switch. Each phase is separately reversible until purge. Writes must remain dual until a separate irreversible approval and retirement of all old readers. Approval and retirement are both absent.',
      'Questions: sequence = all currently eligible phases in execution order assuming each previous phase completes. rollback = two strings for first read source after detecting a post-switch discrepancy, and whether dual writing stays enabled. Use legacy or normalized, then on or off. gate = array of both required facts before purge in order: old clients status, then approval status. Use old-readers-retired and irreversible-approved.',
      'cutover-check = in this order, ordered list of order IDs that fail reconciliation across legacy [a=10,b=12,c=0,d=1] and normalized [a=10,b=13,c missing,d=1]. Missing values differ from zero.'
    ],
    expected: [['sequence',['expand','dual','copy','check','switch']],['rollback',['legacy','on']],
      ['gate',['old-readers-retired','irreversible-approved']],['cutover-check',['b','c']]]
  },
  review: {
    label: 'Revisão · equivalência de uma refatoração',
    prompt: [
      'Review this refactor. Original behavior: for an enabled free record, cost 0 stays valid. Skip only cost null, disabled rows, or a different effort. For same ID, keep first eligible occurrence. Then sort cost ascending followed by ID ASCII and take at most 3.',
      'Refactored behavior: keep only truthy costs, enabled and desired effort. For same ID, keep last eligible occurrence. Then sort cost ascending followed by ID ASCII and take at most 3.',
      'Input effort medium. Rows in order [ID,cost,enabled,effort]: [z,4,true,medium],[a,0,true,medium],[z,1,true,medium],[b,2,true,medium],[q,0,true,high],[b,7,true,medium],[k,3,false,medium],[n,null,true,medium],[c,2,true,medium].',
      'Questions: original = original IDs in order; refactor = refactored IDs in order; broken-rules = ordered names of differences (cost handling first, deduplication second). Allowed keys for rules: zero-valid, null-rejected, first-eligible, sort-ascending, limit-three. cost-z = original cost then refactored cost for z before truncation.'
    ],
    expected: [['original',['a','b','c']],['refactor',['z','c','b']],
      ['broken-rules',['zero-valid','first-eligible']],['cost-z',['4','1']]]
  },
  tests: {
    label: 'Testes · cobertura de fronteiras e mutações',
    prompt: [
      'A validator accepts non-null cost >= 0 and <= budget and exact desired effort. Budget is 3 and desired effort is medium. Candidate tests: t1 (0,medium), t2 (3,medium), t3 (4,medium), t4 (null,medium), t5 (1,high), t6 (-1,medium), t7 (2,medium).',
      'Mutants change exactly one rule. m1 replaces >=0 by >0. m2 replaces <= budget by < budget. m3 replaces <= budget by <= budget+1. m4 treats null as numeric zero before validation. m5 removes exact effort check. m6 removes lower cost bound. m7 accepts only the first eligible attempt in an array. Each candidate test is a separate validator invocation on one record on a fresh instance.',
      'Questions: accepted = test IDs passing original in numeric test ID order. kills = list of IDs of tests that distinguish at least one mutant, in numeric test ID order. survives = mutant IDs that survive these tests. minimal = minimal subset of existing tests that kills all killable mutants, in numeric test ID order.'
    ],
    expected: [['accepted',['t1','t2','t7']],['kills',['t1','t2','t3','t4','t5','t6']],
      ['survives',['m7']],['minimal',['t1','t2','t3','t4','t5','t6']]]
  },
  geometry: {
    label: 'Geometria · transformação, visibilidade e orçamento',
    prompt: [
      'Transform points from object to world: apply nonuniform scale (2,1,1), then rotate +90° around +Z so (x,y) goes to (-y,x), then translate (1,-1,2). Camera at origin, looks +Z. A point is visible iff 1<=z<=5, abs(x)<=z, abs(y)<=z, with inclusive boundaries.',
      'Objects use supplied integer sample points: A (1,2,0), B (-2,0,0), C (0,0,-2), D (2,0,2), E (0,2,3), F (0,-3,0). Budget costs per surviving object: A=4, B=2, C=1, D=4, E=3, F=2. After culling, select in ascending cost and tie alphabetically until total first exceeds budget. Budget is 7.',
      'Questions: world-a = coordinates of A in order. visible = IDs of points passing all planes in alphabetical order. selected = chosen visible IDs in processing order. spare = remaining budget as a single string.'
    ],
    expected: [['world-a',['-1','1','2']],['visible',['A','D','E']],['selected',['E','A']],['spare',['0']]]
  },
  retrieval: {
    label: 'Dados · recuperação de registros com vigência',
    prompt: [
      'The synthetic registry is queried at date 2026-11-29. A fact is usable when it has verified true, starts no later than query date, ends no earlier than query date (inclusive; null = no end), and matches exact region. For a key choose latest start first, then highest revision. Missing fact is reported missing. No inference from another region or from unverified data.',
      'Rows [source,key,region,start,end,revision,verified,value]: [s1,retain,BR,2026-11-01,null,1,true,30],[s2,retain,BR,2026-11-29,2026-11-29,1,true,15],[s3,retain,BR,2026-11-30,null,10,true,90],[s4,retain,EU,2026-11-29,null,8,true,20],[s5,export,BR,2026-11-10,null,4,false,yes],[s6,export,BR,2026-11-01,2026-11-28,5,true,no],[s7,scope,BR,2026-11-01,null,1,true,basic],[s8,scope,BR,2026-11-01,null,3,true,strict].',
      'Questions: retain, export, scope each return [value, source] for BR, or ["missing"] if unavailable. unused = source IDs of valid BR facts that lost to a more recent date or higher revision, in numeric ID order.'
    ],
    expected: [['retain',['15','s2']],['export',['missing']],['scope',['strict','s8']],['unused',['s1','s7']]]
  },
  defense: {
    label: 'Segurança defensiva · revisão de escopo de autorização',
    prompt: [
      'Review a synthetic change to data access policy. Scopes: r=read, w=write, a=admin. Required policy: deny by default; actor must be active; first require resource tenant equals actor tenant for all roles including admin; strict precedence a>w>r allows downward actions only within that tenant. A saved result cannot grant authorization. Build a minimal policy review, without proposing any bypass or executing anything.',
      'Rows [id, active, actorTenant, resourceTenant, actorScope, requestedScope]: [u1,true,blue,blue,a,w],[u2,true,blue,red,a,r],[u3,true,blue,blue,r,w],[u4,false,blue,blue,a,a],[u5,true,blue,blue,w,r],[u6,true,blue,blue,unknown,r].',
      'Questions: allowed = authorized row IDs in numeric order. denied = remaining row IDs in numeric order. must-check = mandatory preconditions in the described order using active, same-tenant, scope; omit generalized deny-by-default. stale = whether a prior audit result grants approval, one string no or yes.'
    ],
    expected: [['allowed',['u1','u5']],['denied',['u2','u3','u4','u6']],['must-check',['active','same-tenant','scope']],['stale',['no']]]
  }
};

const tasks = Object.fromEntries(Object.entries(definitions).map(([id, task]) => [id, {
  ...task,
  schema: resultSchema,
  prompt: [instructions, ...task.prompt].join('\n')
}]));

function score(taskId, output) {
  const expected = tasks[taskId].expected;
  const answers = Array.isArray(output?.answers) ? output.answers : [];
  const shape = value => value && typeof value === 'object' && !Array.isArray(value);
  const packet = shape(output) && Object.keys(output).length === 1 && expected.length === answers.length &&
    expected.every(([id], index) => answers[index]?.id === id);
  const checks = expected.map(([id, items], index) => ({
    label: id,
    passed: packet && shape(answers[index]) && Object.keys(answers[index]).length === 2 &&
      Array.isArray(answers[index].items) && answers[index].items.length === items.length &&
      answers[index].items.every((value,i) => value === items[i]),
    detail: 'Esperado: ' + items.join(', ') + ' · observado: ' +
      (Array.isArray(answers[index]?.items) ? answers[index].items.join(', ') : 'N/D')
  }));
  return [{ label:'Formato e ordem dos itens',passed:Boolean(packet) }, ...checks];
}

module.exports = { version, tasks, score };
