const test = require("node:test");
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {spawnSync} = require("node:child_process");
const read = p => readFileSync(path.join(__dirname,"../docs",p),"utf8");
const scripts = ["course","academy","learning","cloud","fieldwork-data","fieldwork-code","fieldwork"];
function load(EN) {
  return vm.runInNewContext(scripts.map(s=>read("scripts/"+s+".js")).join("\n")+";({Fieldwork,FieldworkData,FieldworkCode,Academy,Learn,course})", {
    AtlasMetrics:require("../docs/scripts/metrics.js"),EN,tr:(f,g)=>EN?g:f,I:()=>"",e:s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),
  });
}
const fr=load(false), en=load(true);
const routes=[...en.Academy.lessons.keys(),...en.course.map((_,i)=>"module/"+i),...en.Learn.projects.map((_,i)=>"project/"+i),"cloud/aws","cloud/azure","cloud/gcp"];
const plain = x => JSON.parse(JSON.stringify(x));

test("All 32 existing lessons have original bilingual applied-workshop scenarios",()=>{
  assert.equal(routes.length,32);
  for(const x of [fr,en]){
    assert.deepEqual([...x.Fieldwork.routes].sort(),routes.sort());
    const titles=new Set();
    for(const route of routes){
      const d=x.FieldworkData.items[route];
      assert.ok(d.title && d.context && d.inputs && d.gate);
      titles.add(d.title);
      assert.equal(d.options.length,3);
      assert.equal(d.reasoning.length,3);
      assert.equal(d.steps.length,3);
      assert.ok(d.steps.every(([h,p])=>h.length>4&&p.length>65));
      assert.match(d.source[1],/^https:\/\//);
      assert.equal(x.Fieldwork.routeOf(x.Fieldwork.href(route).split("/")[1]),route);
      assert.match(x.Fieldwork.teaser(route),/#ateliers\//);
      const h=x.Fieldwork.compare(d);
      assert.match(h,/<table>/);
      for(const [n] of d.options)assert.ok(h.includes(n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")));
      assert.doesNotMatch(JSON.stringify(d),/[\u2013\u2014]|<script/i);
    }
    assert.equal(titles.size,32);
    assert.equal(x.Fieldwork.teaser("__proto__"),"");
    assert.equal(x.Fieldwork.routeOf("constructor"),undefined);
    assert.equal(x.Fieldwork.search().length,32);
  }
  for(const route of routes){
    assert.notEqual(fr.FieldworkData.items[route].context,en.FieldworkData.items[route].context);
    assert.deepEqual(plain(fr.FieldworkData.items[route].options.map(x=>x[1])),plain(en.FieldworkData.items[route].options.map(x=>x[1])));
  }
});
test("All 96 variants calculate finite, aligned evidence in both languages; charts use comparable units",()=>{
  for(const r of routes){
    const f=fr.FieldworkData.items[r],g=en.FieldworkData.items[r];
    for(let i=0;i<3;i++){
      const a=fr.Fieldwork.results(f,i),b=en.Fieldwork.results(g,i);
      assert.equal(a.length,b.length,r);
      assert.ok(a.length>=3&&a.length<=4,r);
      for(let j=0;j<a.length;j++){
        assert.ok(a[j][0]&&a[j][1]&&b[j][0]&&b[j][1]);
        assert.deepEqual(plain(a[j][2]),plain(b[j][2]),r);
        assert.doesNotMatch(a[j][1]+b[j][1],/NaN|Infinity|undefined/);
      }
    }
    const chart=en.Fieldwork.chartData(g);
    if(chart){
      assert.ok(chart.max>0 && chart.rows.every(x=>x.raw>=0&&x.raw<=chart.max));
      for(let i=0;i<3;i++){
        const html=en.Fieldwork.chart(g,i);
        assert.equal((html.match(/data-active="true"/g)||[]).length,1);
        assert.doesNotMatch(html,/NaN|Infinity|undefined/);
      }
    }
  }
});
test("Independent expected outputs for all 96 scenario variants",()=>{
  // Expected values authored from the fixtures, rather than copied from computations.
  const expected={
    "debutant/0":[["1/3","2","0"],["3/3","0","1"],["3/3","0","2"]],
    "debutant/1":[["2/4","0","2"],["3/4","1","2"],["4/4","2","2"]],
    "debutant/2":[["2","2","4"],["0","2","4"],["0","1","4"]],
    "debutant/3":[["90%","Undefined / 0%","1,000 €"],["93%","71.4% / 50%","510 €"],["87%","42.9% / 90%","160 €"]],
    "debutant/4":[["3,592 tokens","4,600 tokens","0 tokens"],["8,192 tokens","0 tokens","0 tokens"],["8,592 tokens","-400 tokens","400 tokens"]],
    "debutant/5":[["Yes","Yes","Yes"],["Yes","No","No"],["Yes","Yes","No"]],
    "debutant/6":[["1","Missing","Undetermined"],["2","P2","5 €"],["1","Missing","Undetermined"]],
    "debutant/7":[["4","1","0"],["3, 4","0","0"],["1, 2, 4","1","2"]],
    "debutant/8":[["0.5 ms","2.1 ms","0.238 ×"],["2.5 ms","2.5 ms","1 ×"],["10 ms","4 ms","2.5 ×"]],
    "module/0":[["A, B","0%","1"],["A, B, C, D","100%","1"],["C, D","100%","0"]],
    "module/1":[["100%","33.3%","0"],["75%","100%","1"],["100%","100%","0"]],
    "module/2":[["2","80 €","40 €"],["1","40 €","0 €"],["1","40 €","0 €"]],
    "module/3":[["6, 12, 18 min","9 min²","-3 min"],["9, 15, 21 min","0 min²","0 min"],["8, 16, 24 min","3.667 min²","1 min"]],
    "module/4":[["1.4","2.8","8 → 5.12"],["3","6","8 → 0"],["7","14","8 → 32"]],
    "module/5":[["65,536","0.4%","0.125 MiB"],["262,144","1.6%","0.5 MiB"],["1,048,576","6.3%","2 MiB"]],
    "module/6":[["650 ms","2,072 ms","55.556 tok/s"],["520 ms","1,468 ms","83.333 tok/s"],["200 ms","2,175 ms","40 tok/s"]],
    "module/7":[["Yes","Present","ALLOW"],["No","Present","DENY"],["Yes","Missing","DENY"]],
    "module/8":[["99%","95%","4"],["99%","70%","29"],["85%","83%","2"]],
    "expert/0":[["240","120%","No drain"],["120","100%","No drain"],["0","80%","40 s"]],
    "expert/1":[["4 GiB","22 GiB","2 GiB"],["6 GiB","24 GiB","0 GiB"],["6.5 GiB","24.5 GiB","-0.5 GiB"]],
    "expert/2":[["20 TFLOP/s","20 TFLOP/s","Bandwidth"],["120 TFLOP/s","120 TFLOP/s","Balance"],["200 TFLOP/s","120 TFLOP/s","Compute"]],
    "expert/3":[["1 + 1 + 1 + 1","0 ms","52 ms"],["3 + 1","20 ms","32 ms"],["4","30 ms","22 ms"]],
    "expert/4":[["750 ms","Search","0 ms"],["750 ms","Search","0 ms"],["470 ms","Catalogue","280 ms"]],
    "expert/5":[["0 / 0 / 0","0%","Yes"],["1 / 0 / 0","16.7%","No"],["0 / 1 / 0","16.7%","Yes"]],
    "expert/6":[["75%","73.5%","73.5%"],["84%","84.6%","73.5%"],["66%","62.4%","73.5%"]],
    "expert/7":[["99.6%","40%","60"],["99%","100%","0"],["98.4%","160%","-60"]],
    "cloud/aws":[["B1, A1","1","1"],["B1","0","1"],["A1, A2","2","0"]],
    "cloud/azure":[["CR-42 › D2 › D3","1","0.016393"],["D2 › D3 › CR-42","3","0.015873"],["D2 › CR-42 › D3","2","0.032266"]],
    "cloud/gcp":[["30","300 ms","0"],["8","100 ms","22"],["0","-100 ms","30"]],
    "project/0":[["95%","2","0"],["70%","0","1"],["75%","0","2"]],
    "project/1":[["0%","0%","0 €"],["100%","0%","0 €"],["100%","100%","0 €"]],
    "project/2":[["410 ms","0.4% / 91%","0","STOP"],["450 ms","0.5% / 96.5%","1","STOP"],["490 ms","0.7% / 96%","0","PASS"]],
  };
  assert.deepEqual(Object.keys(expected).sort(),routes.sort());
  for(const [r,values] of Object.entries(expected)){
    const d=en.FieldworkData.items[r];
    assert.deepEqual(plain(d.options.map(o=>d.run(o[1]).map(m=>m[1]))),values,r);
  }
});
test("Nine additional Python snippets reproduce original and changed results in CPython and isolated local engine",async()=>{
  const engine=await WebAssembly.compile(require("node:zlib").gunzipSync(Buffer.from(read("assets/micropython.txt").split("BEGIN ATLAS WASM GZIP\n")[1],"base64")));
  assert.equal(WebAssembly.Module.imports(engine).length,0);
  const execute=vm.runInNewContext(read("scripts/python-worker.js")+";execute",{self:{},TextEncoder,TextDecoder,WebAssembly});
  assert.equal(Object.keys(en.FieldworkCode).length,9);
  for(const [r,x] of Object.entries(en.FieldworkCode)){
    assert.ok(routes.includes(r));
    assert.equal(x.code,fr.FieldworkCode[r].code);
    assert.ok(x.code.includes(x.before));
    for(const [code,expected] of [[x.code,x.expected],[x.code.replace(x.before,x.after),x.changed]]){
      const python=spawnSync("python3",["-I","-B","-c",code],{encoding:"utf8",timeout:3000});
      assert.equal(python.status,0,r+" "+python.stderr);
      assert.equal(python.stdout.trim(),expected,r);
      const result=execute(engine,code);
      assert.equal(result.status,"done",r+result.text);
      assert.equal(result.text.trim(),expected,r);
    }
  }
});
