import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = f=>readFileSync(f,'utf8');
const page = process.argv[2] ? read(process.argv[2]) : read(new URL('../index.html',import.meta.url));
const scripts = [...page.matchAll(/<script(?: src="\.\/chat\/(.*?)")?>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,4);
assert.ok(!/checkbox|type="radio"|<select|<fieldset|\bstage\b|\bquiz\b/i.test(page.split('<script')[0]));
if(process.argv[2])assert.ok(!page.includes('src="./'));
class Node {
  constructor(tag){
    this.tag=tag;this.children=[];this.value='';this.textContent='';this.style={};
    this.classList={add(){},remove(){},toggle(){}};this.scrollHeight=55;this.dataset={};
  }
  append(...children){this.children.push(...children)}
  replaceChildren(){this.children=[]}
  setAttribute(name,value){this[name]=value}
  showModal(){this.open=true}
  close(){this.open=false}
  click(){this.onclick?.()}
  scrollIntoView(){this.scrolled=true}
  focus(){}
  remove(){}
  requestSubmit(){this.pending=this.onsubmit({preventDefault(){}})}
}
const byId=Object.fromEntries([...page.matchAll(/<(\w+)[^>]* id="([^"]+)"/g)].map(([,tag,name])=>[name,new Node(tag)]));
const strings=[...page.matchAll(/data-i="(\w+)"/g)].map(([,i])=>({dataset:{i}}));
const data=new Map();
const context=vm.createContext({
  console,AbortController,URL,Blob,setTimeout,clearTimeout,setInterval:()=>{},
  window:{scrollTo(){},addEventListener(key,fn){this[key]=fn}},location:{hash:''},
  navigator:{language:'zh-CN'},matchMedia:()=>({matches:true}),
  localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},
  document:{getElementById:key=>byId[key],createElement:tag=>new Node(tag),body:new Node('body'),
    querySelectorAll:()=>strings,querySelector:()=>({src:'w8-logo.png'}),documentElement:{}}
});
for(const [,file,src] of scripts) vm.runInContext(file?read(new URL(file,import.meta.url)):src,context);
assert.equal(vm.runInContext('notes.length',context),330);
assert.ok(strings.every(item=>item.textContent));
const {draft,composer,messages,lang,recap,details,reset,send}=byId;
async function enter(text){
  draft.value=text;draft.oninput();
  assert.equal(send.disabled,false);
  draft.onkeydown({key:'Enter',preventDefault(){}});
  await composer.pending;
  assert.equal(draft.value,'');
  assert.equal(send.disabled,true);
  const user=messages.children.at(-2),bot=messages.children.at(-1);
  assert.equal(user.children[0].textContent,text);
  const answer=bot.children[1].children[1].textContent;
  assert.ok(answer&&!/回复…|处理好|missed that|Replying/.test(answer));
  return answer;
}
assert.equal(byId.landing.hidden,false);
assert.equal(byId.chatPage.hidden,true);
assert.equal(byId.en['aria-pressed'],'true');
byId.zh.click();
assert.equal(byId.zh['aria-pressed'],'true');
assert.equal(context.document.documentElement.lang,'zh-CN');
function visit(hash){
  context.location.hash=hash;
  context.window.hashchange();
  assert.equal(byId.chatPage.hidden,hash!=='#chat');
  assert.equal(byId.landing.hidden,hash==='#chat');
}
visit('#research');assert.ok(byId.research.scrolled);
visit('#chat');
draft.value='你好';draft.oninput();draft.oncompositionstart();
draft.onkeydown({key:'Enter',preventDefault(){}});draft.oncompositionend();
draft.onkeydown({key:'Enter',shiftKey:true,preventDefault(){}});
assert.equal(messages.children.length,0);
assert.match(await enter('你好'),/嗨/);
assert.match(await enter('我想买一个Labubu'),/心动/);
assert.match(await enter('因为我朋友都有'),/朋友/);
assert.match(await enter('但我其实觉得它很丑'),/朋友们都有/);
assert.match(await enter('那我该怎么办'),/聊起它/);
assert.match(await enter('为什么会买完就后悔'),/失落/);
assert.match(await enter('太贵了'),/期待感/);
assert.match(await enter('你刚才说的 FOMO 是什么意思'),/Fear of Missing Out/);
assert.match(await enter('谁设计了 labubu'),/Kasing Lung/);
const count=messages.children.length;
draft.value='下一条草稿';draft.oninput();
visit('#home');assert.equal(byId.start.textContent,'继续对话 →');
byId.en.click();assert.equal(byId.start.textContent,'Resume chat →');
visit('#research');visit('#chat');
assert.equal(draft.value,'下一条草稿');
assert.equal(messages.children.length,count);
assert.equal(messages.hidden,false);
visit('#home');byId.zh.click();visit('#chat');

lang.click();assert.equal(count,messages.children.length);
assert.match(await enter('What is Labubu?'),/The Monsters/);
assert.match(await enter('It keeps showing up on my feed'),/exposure/);
assert.match(await enter('Why?'),/grinning/);
context.LanguageModel={availability:async()=>'available',create:async()=>({prompt:async()=>'Test local generation',destroy(){}})};
assert.equal(await enter('I love the look'), 'Test local generation');
context.LanguageModel.create=async()=>{throw Error('not installed')};
assert.match(await enter('What about blind boxes?'),/reveal/);
assert.match(await enter('我不喜欢它'),/不喜欢/);
assert.equal(messages.children.length,30);
recap.click();assert.ok(details.children.some(n=>n.textContent==='你好'));
byId.close.click();reset.click();details.children.at(-1).click();
assert.equal(messages.children.length,0);assert.equal(messages.hidden,true);
assert.ok(!JSON.stringify([...data]).includes('朋友'));
await enter('<img src=x onerror=alert(1)>');
assert.equal(messages.children[0].children[0].children.length,0);
for(let i=0;i<4;i++)await enter('Hi');
draft.value='more';draft.oninput();assert.equal(send.disabled,true);
assert.match(byId.notice.textContent,/Daily/);
console.log('PASS landing, research, chat, preserved messages and draft, 20 chat turns, IME, follow-ups, language switch, simulated local model + fallback, recap, reset, text safety and usage limit');
