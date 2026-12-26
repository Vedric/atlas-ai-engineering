const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const read=p=>fs.readFileSync(path.join(__dirname,'../docs',p),'utf8');
const plain=x=>JSON.parse(JSON.stringify(x));
function load(EN){
  return vm.runInNewContext(read('scripts/forge-data.js')+'\n'+read('scripts/forge.js')+';Forge',{Blob,TextEncoder,EN,tr:(f,g)=>EN?g:f});
}
const fr=load(false),en=load(true);
const {loadPython,execute}=vm.runInNewContext(read('scripts/python-worker.js')+';({loadPython,execute})',{
  self:{},TextDecoder,TextEncoder,WebAssembly,Blob,Response,crypto,atob,DecompressionStream,
  fetch:async(url,opts)=>{assert.equal(url,'../assets/micropython.txt');assert.equal(opts.credentials,'omit');return new Response(read('assets/micropython.txt'));},
});
const engine=loadPython();
test('Six repair projects have identical fixtures across both languages with independent canary suites',()=>{
  assert.deepEqual(plain(en.items.map(m=>m.id)),['aegis','hermes','themis','prometheus','apollo','argos']);
  assert.equal(en.search().length,6);assert.equal(en.byId('__proto__'),undefined);
  let tests=0;
  for(const m of en.items){
    const f=fr.byId(m.id);
    assert.notEqual(m.title,f.title);assert.notEqual(m.contract,f.contract);assert.notEqual(m.caveat,f.caveat);assert.equal(m.starter,f.starter);assert.equal(m.solution,f.solution);
    assert.equal(m.groups.length,5);assert.equal(m.hints.length,2);assert.ok(m.hints.every((hint,i)=>hint!==f.hints[i]));
    assert.equal(m.groups[4].cases.length,2);
    const unique=new Set();
    for(let i=0;i<5;i++){
      const g=m.groups[i],fg=f.groups[i];assert.ok(g.cases.length>=2);
      for(let j=0;j<g.cases.length;j++){
        const c=g.cases[j],fc=fg.cases[j];
        assert.deepEqual(plain(c.args),plain(fc.args));assert.deepEqual(plain(c.expected),plain(fc.expected));
        const key=JSON.stringify(c.args);assert.ok(!unique.has(key),m.id+': duplicate input '+c.name);unique.add(key);
        tests++;
      }
    }
    for(const data of [m,f])assert.doesNotMatch(JSON.stringify(data),/[\u2013\u2014]|<script/i);
  }
  assert.equal(tests,63);
});
test('All reference patches run through the actual isolated WebAssembly Python runtime, and the initial code reproduces each incident',async()=>{
  const mod=await engine;
  assert.deepEqual(WebAssembly.Module.imports(mod),[]);
  for(const F of [fr,en])for(const m of F.items){
    const baseline=F.evaluate(m,[0],[execute(mod,F.program(m,m.starter,0))]);
    assert.equal(baseline[0].pass,false,m.id+' baseline must fail');
    const groups=[0,1,2,3,4];
    for(const idx of groups){
      const p=F.program(m,m.solution,idx);
      assert.ok(new TextEncoder().encode(p).length<16384);
      const actual=execute(mod,p);
      assert.equal(actual.status,'done',m.id+' '+idx+': '+actual.text);
      const rows=F.evaluate(m,[idx],[actual]);
      assert.equal(rows[0].pass,true,JSON.stringify({id:m.id,idx,rows}));
    }
  }
});
test('Downloaded project is standalone CPython with passing assertions and nonzero exit for the buggy version',()=>{
  for(const m of en.items){
    const result=spawnSync('python3',['-B','-'],{input:en.exportProgram(m,m.solution),encoding:'utf8',timeout:5000});
    assert.equal(result.status,0,m.id+' '+result.stderr+' '+result.stdout);
    assert.equal(result.stdout.split('\n').filter(x=>x.includes(' PASS ')).length,en.count(m,[0,1,2,3,4]));
    const baseline=spawnSync('python3',['-B','-'],{input:en.exportProgram(m,m.starter),encoding:'utf8',timeout:5000});
    assert.notEqual(baseline.status,0,m.id+' buggy project must fail');
  }
});
test('Validation fails closed if suites fail, have missing outputs, unexpected output, or incorrect order',()=>{
  const m=en.byId('aegis');
  const correct=m.groups[0].cases.map(c=>en.literal(c.expected)).join('\n')+'\n';
  const get=(status,text)=>en.evaluate(m,[0],[{status,text}]);
  assert.ok(en.passed(get('done',correct),[0]));
  for(const bad of [get('error',correct),get('done',correct+'extra'),get('done',''),get('done','[]\n[]\n'),get('size','')])assert.equal(en.passed(bad,[0]),false);
  assert.equal(en.passed(get('done',correct),[0,1,2,3]),false);
  assert.equal(en.passed(get('done',correct),[1]),false);
  assert.equal(en.passed(null,[0]),false);
  assert.throws(()=>en.evaluate(m,[0],[]),/Invalid worker/);
  assert.throws(()=>en.program(m,'',7),/Invalid suite/);
});
test('Ariadne runs 12 cases and detects each individual regression',async()=>{
  const mod=await engine;
  for(const F of [fr,en]){
    const run=files=>F.labPrograms(files).flatMap(p=>{
      const r=execute(mod,p);assert.equal(r.status,"done",r.text);return r.text.trim().split("\n");
    });
    const expected=F.labCases.map(c=>F.literal(c.expected));
    assert.equal(expected.length,12);assert.deepEqual(run(F.fixed),expected);
    for(let i=0;i<3;i++){
      const files=[...F.fixed];files[i]=F.initial[i];assert.notDeepEqual(run(files),expected);
    }
    const bytes=Buffer.from(await F.tar(F.labBundle(F.fixed,"notes","12/12")).arrayBuffer());
    const check=spawnSync("python3",["-c",`import io,tarfile,sys
with tarfile.open(fileobj=io.BytesIO(sys.stdin.buffer.read())) as f:
    assert len(f.getmembers())==9
    for entry in f:
        assert entry.isfile() and "/" not in entry.name
        if entry.name.endswith(".py"): compile(f.extractfile(entry).read(),entry.name,"exec")
`],{input:bytes});
    assert.equal(check.status,0,check.stderr.toString());
  }
});
