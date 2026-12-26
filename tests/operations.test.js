const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=p=>readFileSync(path.join(__dirname,'../docs',p),'utf8');
const plain=x=>JSON.parse(JSON.stringify(x));
function load(EN){return vm.runInNewContext(['operations-data','operations'].map(n=>read('scripts/'+n+'.js')).join('\n')+';({OperationsData,Operations})',{EN,tr:(f,g)=>EN?g:f});}
const fr=load(false),en=load(true);
const ids=['aegis','hermes','themis','prometheus','apollo','argos'];
const approx=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);
test('Six bilingual drills preserve route IDs, decisions, critical gates, evidence, sources and links',()=>{
  assert.deepEqual(plain(fr.Operations.items.map(m=>m.id)),ids);
  assert.deepEqual(plain(en.Operations.items.map(m=>m.id)),ids);
  const workshops=vm.runInNewContext(read('scripts/fieldwork-data.js')+';Object.keys(FieldworkData.items)',{EN:false,tr:f=>f,AtlasMetrics:require('../docs/scripts/metrics.js')});
  for(const id of ids){
    const f=fr.Operations.byId(id),g=en.Operations.byId(id);
    assert.notEqual(f.brief,g.brief);assert.notEqual(f.goal,g.goal);assert.deepEqual(plain(f.sources),plain(g.sources));
    assert.ok(f.sources.every(([n,u])=>n.length>8&&u.startsWith('https://')));
    assert.ok(f.links.every(r=>workshops.includes(r)));assert.deepEqual(plain(f.links),plain(g.links));
    assert.equal(f.flow.length,5);assert.equal(g.flow.length,5);assert.equal(f.flowNotes.length,5);assert.equal(g.flowNotes.length,5);assert.ok(f.flowNotes.every((note,i)=>note.length>40&&note!==g.flowNotes[i]));
    assert.equal(f.stages.length,3);assert.equal(g.stages.length,3);assert.ok(f.stages.filter(s=>s.critical).length>=2);
    for(let i=0;i<3;i++){
      const a=f.stages[i],b=g.stages[i];
      assert.equal(a.critical,b.critical);assert.equal(a.evidence.length,b.evidence.length);assert.notEqual(a.question,b.question);
      assert.deepEqual(plain(a.choices.map(c=>c.grade)),plain(b.choices.map(c=>c.grade)));
      assert.equal(a.choices.length,3);assert.equal(a.choices.filter(c=>c.grade===2).length,1);
      for(let j=0;j<3;j++){assert.ok(a.choices[j].label&&b.choices[j].label);assert.notEqual(a.choices[j].feedback,b.choices[j].feedback);}
      assert.ok(a.evidence.length>=4);assert.ok(a.evidence.every(([k,v])=>k&&v&&!/NaN|Infinity|undefined/.test(v)));
    }
    assert.ok(existsSync(path.join(__dirname,'../docs/assets/illustrations',f.art+'.webp')));
    for(const m of [f,g])assert.doesNotMatch(JSON.stringify(m),/[\u2013\u2014]|<script/i);
  }
  assert.equal(en.Operations.search().length,6);assert.equal(en.Operations.byId('__proto__'),undefined);
  assert.deepEqual(plain(fr.OperationsData.fixtures),plain(en.OperationsData.fixtures));
  assert.deepEqual(plain(fr.OperationsData.metrics),plain(en.OperationsData.metrics));
});
test('Independent calculations agree with all evidence fixtures',()=>{
  const m=en.OperationsData.metrics;
  approx(m.disclosure.affectedRate,7/2000);approx(m.disclosure.cacheShare,5/7);approx(m.disclosure.negativeRate,59/60);
  assert.equal(m.agent.actual,80);assert.equal(m.agent.excess,40);
  approx(m.release.old,.95);approx(m.release.candidate,.952);approx(m.release.criticalOld,.95);approx(m.release.criticalNew,.7);approx(m.release.unsafeRate,.002);
  assert.equal(m.gpu.queueGrowth,15);assert.equal(m.gpu.afterWindow,1350);assert.equal(m.gpu.drain,30);approx(m.gpu.memory,23.8/24);
  approx(m.cost.oldUnit,18/920);approx(m.cost.newUnit,.025);assert.equal(m.cost.remaining,20);assert.equal(m.cost.projected,540);
  approx(m.reliability.burn,4.5);approx(m.reliability.budget,1000);approx(m.reliability.spent,.7);approx(m.reliability.controlError,.001);approx(m.reliability.canaryError,.04);
});
test('Exhaustively evaluate 162 decision paths, in both languages: critical gates cannot be offset',()=>{
  for(const id of ids){
    const f=fr.Operations.byId(id),g=en.Operations.byId(id);
    for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){
      const path=[a,b,c],scores=path.map((v,i)=>g.stages[i].choices[v].grade),critical=path.filter((v,i)=>g.stages[i].critical&&scores[i]!==2).length;
      const expected=scores.reduce((x,y)=>x+y,0),accepted=critical===0&&!scores.includes(0)&&expected>=5;
      for(const {Operations} of [fr,en]){
        const mission=Operations.byId(id),result=Operations.assess(mission,path);
        assert.equal(result.score,expected);assert.equal(result.maximum,6);assert.equal(result.complete,true);assert.equal(result.criticalMisses,critical);assert.equal(result.accepted,accepted);
        const report=Operations.report(mission,result);
        assert.ok(report.includes(`${expected}/6`));assert.ok(report.includes(mission.title));
        assert.ok(mission.sources.every(([,url])=>report.includes(url)));assert.ok(result.decisions.every(({choice})=>report.includes(choice.label)));
      }
    }
    const ideal=g.stages.map(s=>s.choices.findIndex(c=>c.grade===2));
    assert.equal(en.Operations.assess(g,ideal).accepted,true);
    assert.equal(en.Operations.assess(g,ideal.slice(0,2)).complete,false);
    assert.equal(en.Operations.assess(g,[]).accepted,false);
    for(const invalid of [[4],[NaN],['1'],[-1],[0,0,0,0],Array(1)])assert.throws(()=>en.Operations.assess(g,invalid),/Invalid drill answers/);
    assert.throws(()=>en.Operations.report(g,en.Operations.assess(g,[])),/Complete the drill/);
  }
});
