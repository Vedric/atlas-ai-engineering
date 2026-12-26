const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=p=>readFileSync(path.join(__dirname,'../docs',p),'utf8');
const palette=vm.runInNewContext(read('scripts/palette.js')+';AtlasPalette');
const colors=['bronze','teal','amber','plum','blue','iris','copper','indigo','forest','rose'];
function luminance(hex){
  const [r,g,b]=hex.match(/[0-9a-f]{2}/gi).map(v=>{
    const s=parseInt(v,16)/255;return s<=.04045?s/12.92:((s+.055)/1.055)**2.4;
  });
  return .2126*r+.7152*g+.0722*b;
}
function contrast(a,b){const [x,y]=[luminance(a),luminance(b)].sort((a,b)=>b-a);return (x+.05)/(y+.05);}
test('Every lesson and its corresponding workshop share a valid semantic palette',()=>{
  const routes=vm.runInNewContext(read('scripts/fieldwork-data.js')+';Object.keys(FieldworkData.items)',{EN:false,tr:f=>f,AtlasMetrics:require('../docs/scripts/metrics.js')});
  assert.equal(routes.length,32);
  for(const route of routes){
    assert.ok(colors.includes(palette.map(route)),route);
    assert.equal(palette.map('ateliers/'+route.replace('/','-')),palette.map(route));
    assert.equal(palette.map('studio/python-'+route.replace('/','-')),palette.map(route));
  }
  assert.equal(palette.map('operations/aegis'),'forest');
  assert.equal(palette.map('cloud/aws'),'copper');
  for(const route of ['__proto__','cloud/__proto__','tools/toString','operations/constructor','module/1000','studio/',''])assert.ok(colors.includes(palette.map(route)));
});
test('All ten palettes in both themes meet WCAG AA contrast for normal text on their tint',()=>{
  const css=read('palette.css');
  const definitions=[...css.matchAll(/\[data-domain="(\w+)"\]\s*\{--domain-ink:(#[0-9a-f]{6});--domain-tint:(#[0-9a-f]{6});/g)];
  assert.equal(definitions.length,20);
  for(const color of colors)assert.equal(definitions.filter(m=>m[1]===color).length,2);
  for(const [,color,ink,tint] of definitions)assert.ok(contrast(ink,tint)>=4.5,color+': '+contrast(ink,tint));
});
