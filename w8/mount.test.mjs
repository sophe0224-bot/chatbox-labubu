// Exercise the shipped React renderer and startup code without mocking React.
// A minimal, in-memory DOM implements only the nodes needed for first paint.
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
class Element {
  constructor(tag, ownerDocument, type = 1) {
    this.nodeType = type;
    this.nodeName = this.tagName = tag.toUpperCase();
    this.namespaceURI = 'http://www.w3.org/1999/xhtml';
    this.ownerDocument = ownerDocument;
    this.parentNode = null;
    this.childNodes = [];
    this.style = {};
    this.attrs = {};
    this.listeners = {};
    this.options = [];
  }
  get firstChild(){return this.childNodes[0] ?? null}
  get lastChild(){return this.childNodes.at(-1) ?? null}
  get nextSibling(){return this.parentNode?.childNodes[this.parentNode.childNodes.indexOf(this)+1] ?? null}
  get textContent(){return this.nodeType===3?this.nodeValue:this.childNodes.map(n=>n.textContent).join('')}
  set textContent(value){
    this.childNodes=[];
    if(this.nodeType===3) this.nodeValue=value;
    else if(value) this.appendChild(this.ownerDocument.createTextNode(value));
  }
  appendChild(n){n.parentNode=this;this.childNodes.push(n);return n}
  insertBefore(n,b){n.parentNode=this;this.childNodes.splice(this.childNodes.indexOf(b),0,n);return n}
  removeChild(n){this.childNodes=this.childNodes.filter(child=>child!==n);n.parentNode=null;return n}
  remove(){this.parentNode?.removeChild(this)}
  setAttribute(k,v){this.attrs[k]=String(v)}
  removeAttribute(k){delete this.attrs[k]}
  getAttribute(k){return this.attrs[k]??null}
  addEventListener(k,f,capture){if(!capture)this.listeners[k]=f}
  removeEventListener(){}
  focus(){}
  scrollIntoView(){}
  all(){return [this,...this.childNodes.flatMap(n=>n.all())]}
}
class Doc extends Element {
  constructor(){
    super('#document',null,9);
    this.defaultView=globalThis;
    this.documentElement=this.appendChild(this.createElement('html'));
    this.head=this.documentElement.appendChild(this.createElement('head'));
    this.body=this.documentElement.appendChild(this.createElement('body'));
    this.activeElement=this.body;
  }
  createElement(tag){return new Element(tag,this)}
  createElementNS(ns,tag){return this.createElement(tag)}
  createTextNode(value){const n=new Element('#text',this,3);n.nodeValue=value;return n}
  getElementById(id){return this.all().find(n=>n.getAttribute('id')===id)??null}
  querySelector(q){return q==='.fallback'?this.all().find(n=>n.getAttribute('class')==='fallback'):null}
  querySelectorAll(){return []}
}
globalThis.document=new Doc();
globalThis.window=globalThis;
globalThis.reportError=e=>{console.error(e.message,e.stack?.slice(0,200))};
globalThis.HTMLIFrameElement=class extends Element {};
globalThis.HTMLElement=Element;
globalThis.Node=Element;
globalThis.location={hash:'',protocol:'file:'};
globalThis.addEventListener=()=>{};
globalThis.removeEventListener=()=>{};
globalThis.requestAnimationFrame=f=>setTimeout(f,0);
const root=document.body.appendChild(document.createElement('div'));
root.setAttribute('id','root');
const fallback=document.body.appendChild(document.createElement('div'));
fallback.setAttribute('class','fallback');
if(process.argv[2]){
  const html=readFileSync(process.argv[2],'utf8');
  const code=html.split('<script type="module">')[1].split('</script>')[0];
  await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
}else await import('./app.js');
const waitFor=async check=>{
  for(let i=0;i<100;i++){
    if(check())return;
    await new Promise(resolve=>setTimeout(resolve,10));
  }
  throw Error('Mount or transition failed: '+root.textContent.slice(0,200));
};
await waitFor(()=>root.textContent.includes('First impressions'));
await waitFor(()=>fallback.hidden===true);
assert.ok(root.textContent.includes('Why do we suddenly want a Labubu?'));
function click(button){
  assert.ok(button);
  root.listeners.click({target:button, type:'click',button:0,preventDefault(){},stopPropagation(){}});
}
const find=(name)=>root.all().filter(n=>n.getAttribute('class')===name);
for(let i=0;i<6;i++){
  const before=document.getElementById('stage').textContent;
  click(find('choice')[0]);
  await waitFor(()=>find('choice')[0]?.getAttribute('aria-pressed')==='true');
  click(find('nav')[0].lastChild);
  await waitFor(()=>document.getElementById('stage').textContent!==before);
}
assert.ok(root.textContent.includes('Your first response'));
assert.ok(root.textContent.includes('The odd little grin cheers me up'));
click(find('switch')[0]);
await waitFor(()=>root.textContent.includes('你的反思报告'));
console.log('PASS React mount and delegated clicks through all seven stages, first response and language switch');
