const {test}=require('node:test'); const assert=require('node:assert/strict'); const fs=require('node:fs'); const path=require('node:path');
const root=path.join(__dirname,'..','content');
test('each track has five well-formed, multilingual original exercises',()=>{
  for(const file of ['fundamentals.json','oop.json','challenges.json']) {
    const items=JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
    assert.equal(items.length,5,file); const ids=new Set();
    for(const e of items){ assert.ok(e.id&&e.title&&e.description); assert.ok(!ids.has(e.id)); ids.add(e.id); for(const lang of ['python','java','csharp']) assert.equal(typeof e.starter[lang],'string'); assert.ok(Array.isArray(e.visibleTests)); assert.ok(Array.isArray(e.hiddenTestIds)); assert.ok(Array.isArray(e.hints)); }
  }
});
