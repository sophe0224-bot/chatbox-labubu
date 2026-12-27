// Node-only React element and event tests, without a browser or layout engine.
import assert from 'node:assert/strict';
import {i as react, t as dom} from '../assets/framework-DjPHiq1u.js';
import {readFileSync} from 'node:fs';
let hooks=new Map(), slot=0, owner='', root, tree, nodes, download;
const store=new Map();
globalThis.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
globalThis.document={getElementById:()=>null, createElement:()=>({click(){}})};
globalThis.requestAnimationFrame=()=>{};
globalThis.window={confirm:()=>true};
URL.createObjectURL=blob=>{download=blob;return 'blob:unit-test'};
URL.revokeObjectURL=()=>{};
function setup(React,DOM){
  React.useState=initial=>{
    const key=owner+':'+slot++;
    if(!hooks.has(key)) hooks.set(key,typeof initial==='function'?initial():initial);
    return [hooks.get(key),v=>hooks.set(key,typeof v==='function'?v(hooks.get(key)):v)];
  };
  React.useEffect=()=>{};
  React.useRef=()=>({current:null});
  DOM.hydrateRoot=(_,mount)=>{owner='Mount';slot=0;hooks.set('Mount:0',true);root=mount.type().type};
}
if(process.argv[2]){
  const html=readFileSync(process.argv[2],'utf8');
  const code=html.split('<script type="module">')[1].split('</script>')[0];
  const testCode=code.replace('const {\n  useState,','setup(react(),dom());\nconst {\n  useState,');
  Function('setup',testCode)(setup);
}else{
  setup(react(),dom());
  await import('./app.js');
}
function render(child){
  if(Array.isArray(child))return child.map(render).join(' ');
  if(child==null||typeof child==='boolean')return '';
  if(typeof child!=='object')return String(child);
  const {type,props}=child;
  assert.ok(type, "Invalid JSX element type");
  if(typeof type==='function'){owner=type.name;slot=0;return render(type(props))}
  nodes.push({type,...props});
  if(type==='img') assert.ok(props.src.startsWith(process.argv[2]?'data:image/':'./'));
  return render(props.children);
}
function draw(){nodes=[];owner='App';slot=0;tree=render(root())}
const by=c=>nodes.filter(n=>n.className===c);
function click(c,i=0){const el=by(c)[i];assert.ok(el && !el.disabled,c);el.onClick();draw()}
function input(el,v){el.onChange({target:{value:v}});draw()}
draw();
assert.match(tree,/First impressions/);
click('active');
nodes.filter(n=>n.type==='button'&&n['aria-current']===undefined&&n.children?.[0]?.type==='span').find(n=>n.children[1]?.props?.children==='Your reflection').onClick();
draw();assert.match(tree,/No responses yet/);
click('reset-button');
for(let run=0;run<2;run++){
  if(run===1) click('switch');
  for(const [i,value] of [2,0,2,2,0,0].entries()){
    click('choice',value);
    if(i===0){
      input(nodes.find(n=>n.type==='textarea'),'PRIVATE NOTE');
      click('switch');assert.equal(nodes.find(n=>n.type==='textarea').value,'PRIVATE NOTE');click('switch');
      input(nodes.find(n=>n.type==='input'),'朋友都有');
      nodes.find(n=>n.type==='form').onSubmit({preventDefault(){}});draw();
      assert.match(tree,/Friends can|朋友可能/);
    }
    if(i===3)assert.match(tree,/Community Collector|社群收藏家/);
    click('dark');
  }
  assert.match(tree,/PRIVATE NOTE/);
  assert.doesNotMatch(tree,/Community Collector|社群收藏家/);
  assert.match(tree,run===0?/Your reflection/:/你的反思报告/);
  input(nodes.filter(n=>n.type==='textarea')[1],'POST ONLY');
  input(nodes.find(n=>n.type==='select'),'0');
  input(nodes.filter(n=>n.type==='textarea').at(-1),'Helpful');
  click('dark');
  const out=await download.text();
  assert.match(out,/Helpful/);assert.doesNotMatch(out,/PRIVATE NOTE|POST ONLY|朋友都有/);
  assert.ok(!JSON.stringify([...store]).includes('朋友都有'));
  click('review',0);click('choice',0);click('reset-button');assert.doesNotMatch(tree,/PRIVATE NOTE/);
}
console.log('PASS bilingual component flows, skip to report, notes, profile rejection, chat, feedback isolation, edits, reset');
