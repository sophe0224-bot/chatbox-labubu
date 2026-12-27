import {strict as assert} from 'node:assert';
import {stages, evidence, leaders, select, budgetAt, spend} from './model.js';
import {copy} from './copy.js';
import {reply} from './chat.js';
import {cards} from './knowledge.js';

assert.equal(cards.length,100);
for(const t of Object.values(copy)){
  assert.equal(t.steps.length,7);
  stages.forEach(({tags},i)=>assert.equal(t.steps[i][4].length,tags.length));
}
let paths=0;
function check(values){
  if(values.length===6){
    paths++;
    const rows=evidence(values);
    const expected=values.map((v,i)=>stages[i].tags[v]);
    rows.forEach((ids,k)=>assert.deepEqual(ids,expected.flatMap((v,i)=>v===k?[i]:[])));
    const main=leaders(rows);
    if(rows.flat().length===0) assert.deepEqual(main,[]);
    else assert.ok(main.length && main.every(k=>rows[k].length===Math.max(...rows.map(r=>r.length))));
    return;
  }
  for(let k=-1;k<stages[values.length].tags.length;k++) check([...values,k]);
}
check([]);
assert.equal(paths,15000);
const trial=[2,0,0,1,0,0];
assert.deepEqual(evidence(trial),[[1],[2],[0,4],[5]]);
assert.deepEqual(leaders(evidence(trial,3)),[0,1,2]);
const edit=select(trial,0,0);
assert.deepEqual(edit,[0,0,0,-1,0,0]);
assert.deepEqual(evidence(edit),[[0,1],[2],[4],[5]]);
assert.deepEqual(select(trial,4,2),[2,0,0,1,2,0]);
assert.match(reply('我的朋友都有','zh'),/朋友/);
assert.match(reply('I do not want it','en'),/leave it/);
assert.match(reply('why?','en','My friends have one'),/conversation/);
assert.match(reply('谁创造了Labubu','zh'),/Kasing Lung/);
const start=Date.parse('2026-01-01T10:00:00Z');
let b=budgetAt(null,start);
for(let i=0;i<20;i++) b=spend(b,start);
assert.equal(b.tokens,0);
assert.equal(spend(b,start+1),null);
assert.equal(budgetAt(b,start+420000).tokens,1000);
assert.equal(spend(b,start+420000),null);
assert.equal(spend(b,start+86400000).count,1);
console.log('PASS',paths,'combinations including skips, locale mapping, edits, ties, guide and message limits');
