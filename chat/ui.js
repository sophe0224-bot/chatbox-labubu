(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const el=(name,txt,cls)=>{
    const node=document.createElement(name);
    if(txt!==undefined) node.textContent=txt;
    if(cls) node.className=cls;
    return node;
  };
  const labels={
    zh:{hi:'嗨，我是 ',intro:'今天想聊聊 Labubu 的什么事？',about:'研究背景',newChat:'新对话',privacy:'对话仅留在当前页面，刷新后清空。',recap:'回顾对话',save:'保存聊天',draft:'给 W8 发消息…',send:'发送',mode:'本地问答',close:'关闭',pending:'正在回复…',chat:'聊天记录'},
    en:{hi:'Hey, I’m ',intro:'Let’s talk Labubu. What’s on your mind?',about:'Research',newChat:'New chat',privacy:'Chat stays on this page and clears on refresh.',recap:'Look back',save:'Save chat',draft:'Message W8…',send:'Send',mode:'Local guide',close:'Close',pending:'Replying…',chat:'Conversation'}
  };
  let lang=/^zh/i.test(navigator.language)?'zh':'en';
  let history=[],budget=loadBudget(),busy=false,composing=false,activeRequest,epoch=0;
  const log=$('messages'),draft=$('draft'),panel=$('panel'),details=$('details');
  const say=(zh,en)=>lang==='zh'?zh:en;
  const focus=()=>draft.focus({preventScroll:true});
  const focusEnd=()=>{log.scrollTop=log.scrollHeight};
  function resize(){
    draft.style.height='auto';
    draft.style.height=Math.min(draft.scrollHeight,160)+'px';
  }
  function update(){
    const state=budgetAt(budget),available=Math.min(20-state.count,state.tokens/50);
    const secs=Math.max(0,Math.ceil((state.until-Date.now())/1000));
    const blocked=available<=0||secs>0;
    $('quota').textContent=Math.max(0,available)+say(' 条可用',' messages left');
    $('send').disabled=busy||blocked||!draft.value.trim();
    $('notice').hidden=!blocked;
    $('notice').textContent=state.count>=20?say('今天的 20 条消息已用完，北京时间早上 8 点恢复。','Daily chat limit reached. Resets at 00:00 UTC.'):secs?say('聊天额度恢复倒计时 ','Refill in ')+Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'):'';
    $('recap').disabled=$('save').disabled=!history.length||busy;
  }
  function localize(){
    const t=labels[lang];
    document.documentElement.lang=say('zh-CN','en');
    for(const node of document.querySelectorAll('[data-i]'))node.textContent=t[node.dataset.i];
    $('lang').textContent=say('EN','中文');
    $('mode').textContent=t.mode;
    draft.placeholder=t.draft;
    for(const [id,key] of [['send','send'],['draft','draft'],['reset','newChat'],['info','about'],['close','close'],['messages','chat']]){
      $(id).setAttribute('aria-label',t[key]);$(id).title=t[key];
    }
    update();
  }
  function bubble(text,user=false){
    const row=el('article',undefined,'message '+(user?'user':'assistant'));
    const p=el('p',text);
    if(user)row.append(p);
    else{
      const avatar=el('img');avatar.src=document.querySelector('.portrait img').src;avatar.alt='';
      const box=el('div');box.append(el('b','W8'),p);row.append(avatar,box);
    }
    log.append(row);focusEnd();
    return {row,p};
  }
  function toggleThread(open){
    document.body.classList.toggle('active',open);
    $('welcome').hidden=open;
    log.hidden=$('actions').hidden=!open;
    draft.rows=open?1:2;
    resize();
  }
  async function send(event){
    event.preventDefault();
    const text=draft.value.trim();
    if(!text||busy||composing)return;
    const next=spend(budget);
    if(!next){update();return}
    const id=epoch;
    budget=next;busy=true;draft.value='';
    toggleThread(true);bubble(text,true);update();focus();
    const out=bubble(labels[lang].pending);
    out.row.classList.add('pending');
    const req=new AbortController();activeRequest=req;
    let timer;
    try{
      const turn=respond(text,history,lang);
      const timeout=new Promise(resolve=>{timer=setTimeout(()=>{req.abort();resolve(null)},6500)});
      const generated=await Promise.race([onDevice(turn,history,req.signal).catch(()=>null),timeout]);
      if(id!==epoch)return;
      if(generated)turn.answer=generated;
      $('mode').textContent=generated?say('设备端 AI','On-device AI'):labels[lang].mode;
      out.p.textContent=turn.answer;
      history.push(turn);
    }catch(error){
      if(id!==epoch)return;
      out.p.textContent=say('刚才那句我没能处理好。换个说法试试？','I missed that one. Could you put it another way?');
      console.error(error);
    }finally{
      clearTimeout(timer);
      if(id===epoch){
        out.row.classList.remove('pending');
        busy=false;activeRequest=null;update();focusEnd();
      }
    }
  }
  function openPanel(title){
    $('heading').textContent=title;
    details.replaceChildren();
    panel.showModal();panel.scrollTop=0;
  }
  function section(title,body){
    details.append(el('h3',title),el('p',body));
  }
  function button(text,click){
    const b=el('button',text);b.onclick=click;details.append(b);
  }
  function download(){
    const text=history.map(t=>say('我','Me')+'  ·  '+t.text+'\n\nW8  ·  '+t.answer).join('\n\n────────\n\n');
    const link=el('a');link.download='W8-chat.txt';
    const url=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}));
    link.href=url;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  $('save').onclick=download;
  $('recap').onclick=()=>{
    openPanel(labels[lang].recap);
    const first=history[0];
    details.append(el('h3',say('你最开始说','Where you started')),el('blockquote',first.text));
    const mentioned=[...new Set(history.flatMap(h=>h.signals))].filter(t=>names[t]);
    if(mentioned.length)section(say('聊到的话题','Topics mentioned'),mentioned.map(t=>names[t][lang==='zh'?0:1]).join(' · '));
    if(history.length>1)details.append(el('h3',say('你最后说','Your latest message')),el('blockquote',history.at(-1).text));
    details.append(el('p',say('这些是聊天里出现的词和原话。只有你知道哪些真正影响了你。','These are themes and your own words. Only you know which mattered.')));
    button(labels[lang].save,download);
  };
  $('info').onclick=()=>{
    openPanel(say('W8 背后的研究','Research behind W8'));
    section(say('为什么是 Labubu？','Why Labubu?'),say('W8 是一项关于当代中国社交媒体与“新奢侈”消费的 IRP HL 项目。它从一个日常问题出发：一个经常刷到的玩偶，什么时候变成了想拥有的东西？','This IRP HL project looks at social media and new luxury in China. How does a character you scroll past turn into something you want to own?'));
    section(say('114 份问卷回答 · 2 次访谈','114 survey responses · 2 interviews'),say('原研究关注情绪价值、身份表达、群体归属和错失恐惧。这些主题给 W8 提供了聊天素材。你可以随时换话题，也可以不同意它的解读。','Emotional value, identity, belonging and fear of missing out informed the guide. You can change the subject or disagree with an interpretation at any time.'));
    section(say('回答从哪里来？','How replies work'),say('本地问答结合这次聊天和 330 条双语资料。若浏览器已有兼容的设备端模型，部分英文回复可在本机生成。回答可能有误，无法查询实时价格或库存。','The local guide draws on this conversation and 330 bilingual notes. When a compatible model is already installed, some English replies can be generated on the device. Replies may be inaccurate and do not include live prices or stock.'));
    section(say('隐私与额度','Privacy and limits'),say('W8 不上传聊天记录。刷新或新建对话会清空消息，点“保存聊天”可自行保留副本。浏览器只记录用量，每日 20 条，额度耗尽后还需等待 7 分钟。','W8 does not upload conversations. Refreshing or starting over clears the chat. Save chat downloads a personal copy. Only usage counters persist. The guide allows 20 messages per UTC day with a 7-minute refill after exhaustion.'));
  };
  $('reset').onclick=()=>{
    if(!history.length&&!draft.value&&!busy){focus();return}
    openPanel(say('开始新对话？','Start a new chat?'));
    details.append(el('p',say('这会清空当前消息和草稿，不会重置聊天额度。','This clears messages and your draft. Usage limits stay the same.')));
    button(say('清空并开始','Clear and start'),()=>{
      epoch++;activeRequest?.abort();busy=false;history=[];draft.value='';log.replaceChildren();
      toggleThread(false);localize();panel.close();focus();
    });
  };
  $('close').onclick=()=>panel.close();
  $('lang').onclick=()=>{lang=lang==='en'?'zh':'en';localize();focus()};
  draft.oninput=()=>{resize();update()};
  draft.oncompositionstart=()=>{composing=true};
  draft.oncompositionend=()=>{composing=false;update()};
  draft.onkeydown=e=>{
    if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&!composing&&e.keyCode!==229){
      e.preventDefault();$('composer').requestSubmit();
    }
  };
  $('composer').onsubmit=send;
  localize();
  setInterval(()=>{if(budget.until||budget.count>=20)update()},1000);
  if(matchMedia('(pointer:fine)').matches)focus();
})();
