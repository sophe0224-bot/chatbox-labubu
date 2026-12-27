// Tuple order: stage title, concept, scene, prompt, choices, debrief.
export const copy = {
 en: {
  names: ['Emotional value','Identity fit','Belonging','FOMO'],
  profiles: ['Dream Collector','Style Collector','Community Collector','Rare Find Collector'],
  definitions: ['The feeling you get from an object.','How an object expresses your taste.','Connection with a group or shared interest.','Concern that an opportunity may disappear.'],
  prompts: [
    'Would looking at the photo give you the same feeling as owning it?',
    'If nobody saw it on your bag, what would you still like about it?',
    'If your friends moved on to something else, would you still want one?',
    'If you could get the same one any day next month, what would change?'],
  steps: [
    ['First impressions','Media exposure','A Labubu unboxing appears in your feed. You pause just before the reveal.','What might hold your attention?',
     ['The odd little grin cheers me up','It would suit my bag','My friends all have one and I want to join in','I worry this edition will disappear','Nothing yet. I might scroll past.'],
     'A feed can make a design familiar. Pausing to look still leaves open whether you would want to own it.'],
    ['After a long day','Emotional value','Imagine seeing the same character on a desk in a quiet, cozy room after a stressful day.','What would you enjoy about that moment?',
     ['The toy feels comforting','Sharing the clip with my friends','I just like the room','I would skip the clip'],
     'A scene can lend its mood to an object. Think about which part of the picture created that feeling.'],
    ['What appeals to you?','Identity & taste','Now picture the same figure clipped to your own bag, away from the screen.','What, if anything, would you like about having it?',
     ['It expresses my style','Seeing it would make me smile','It would start conversations with other fans','I have no particular reason to own one'],
     'Accessories can express taste or invite conversation. You can also appreciate a design without wanting to wear it.'],
    ['Collector profile','Self-description','A feed might give you a collector label based on just a few clicks. Try this one on.','Does that description feel right today?',
     ['Yes, for this moment','Only partly','No, leave the label out'],
     'A personal label can make a recommendation feel relevant. You decide whether the description fits.'],
    ['Trending community','Social proof','Imagine two friends post their collections and your feed labels this style “Most saved”. This is a simulated post.','What changes for you?',
     ['I want to take part in the group','I start imagining how I would style it','My interest stays the same','The attention puts me off'],
     'Popularity can act as a shortcut for judging appeal. Seeing a trend and wanting to join it are different reactions.'],
    ['FOMO ladder','Scarcity','Imagine the caption changes from “New release” to “Limited edition” and then “Almost gone”. No live stock data is used.','How do those words change your timing?',
     ['I feel rushed because I might miss out','I would check if the claim is true','I can still wait','I am not interested in buying'],
     'Scarcity can change the timing of a decision even when the object itself stays the same.'],
    ['Your reflection','Looking back']
  ],
  post:['How do you feel about the purchase now?','How did it compare with your expectations?','What shaped your satisfaction most?','How did social media shape your expectations, if at all?','Would you make the same choice again? Why?'],
  feedback:['Did W8 help you identify a reason behind your interest or lack of interest?','Did you notice anything new about how social media shapes desire?','Were the signal counts clear?','Did the report reflect your answers accurately?']
 },
 zh: {
  names:['情绪价值','身份表达','归属感','错失恐惧'],
  profiles:['梦境收藏家','风格收藏家','社群收藏家','稀有款收藏家'],
  definitions:['物品带来的感受。','用物品表达自己的品味。','和他人分享兴趣、融入群体的感受。','担心错过某个机会的感受。'],
  prompts:['只看照片和真正拥有它，带给你的感受一样吗？','如果没人看见你的包挂，你还会喜欢它的哪些地方？','如果朋友们下个月换了新爱好，你还会想要它吗？','如果下个月随时都能买到同一款，你的决定会变吗？'],
  steps:[
    ['第一印象','媒体接触','刷到一条 Labubu 开箱视频，马上就要揭晓抽到哪一款了。','什么可能让你停下来？',
     ['它咧嘴笑的样子让我开心','感觉它很搭我的包','朋友都有，我也想加入','怕这款很快就买不到了','没什么吸引我的，可能会划走'],
     '反复刷到一个形象，可能让人觉得熟悉。愿意多看两秒，和想拥有它之间还有一段距离。'],
    ['忙碌的一天之后','情绪价值','想象一下，忙了一天，你刷到一张温馨的房间照，书桌上摆着同一个 Labubu。','这一刻，什么会让你感到愉快？',
     ['看到它很解压','把视频分享给朋友','我只是喜欢这个房间','我会划走'],
     '画面营造的氛围可能影响我们对物品的感受。可以想想，究竟是哪个细节让你放松。'],
    ['喜欢的理由','身份与品味','现在离开屏幕，想象这个小玩偶挂在你自己的包上。','拥有它会带给你什么？',
     ['能表达我的穿搭风格','看到它会开心','能和同好聊起来','没什么特别想拥有它的理由'],
     '包挂既能表达品味，也能开启对话。你也可以单纯欣赏设计，无需把它挂在身上。'],
    ['收藏画像','自我描述','有些平台会根据几次点击给你贴上标签。看看这个称呼适不适合今天的你。','这个描述符合你现在的感受吗？',
     ['此刻挺符合的','只有一部分符合','不符合，报告里去掉这个标签'],
     '个性化的标签可能让推荐显得更贴切。这个描述是否合适，由你决定。'],
    ['热门社群','社会认同','假设两位朋友晒出收藏，平台还把这款标为“收藏榜热门”。这是一条模拟动态。','看到这些，你有什么变化？',
     ['更想加入他们了','开始想它怎么搭配我的衣服','兴趣没变化','反而有点劝退'],
     '人气可能成为判断物品吸引力的捷径。注意到潮流和想要加入潮流，是两种不同的反应。'],
    ['限量提示','稀缺感','想象文案从“新品发售”变成“限量款”，接着又变成“即将售罄”。这里没有使用真实库存。','这些词会改变你做决定的时间吗？',
     ['怕错过，有点急了','我想先确认消息是否属实','我还是可以等等','我没有购买兴趣'],
     '物品没有变化，稀缺提示却可能改变我们做决定的速度。'],
    ['你的反思报告','回看选择']
  ],
  post:['现在你对这次购买有什么感受？','实物和预期有什么差别？','什么最影响你的满意度？','社交媒体有没有影响你的预期？是怎样影响的？','再选一次，你会做相同的决定吗？为什么？'],
  feedback:['W8 有没有帮你发现自己感兴趣或不感兴趣的原因？','你对社交媒体如何影响购买欲有新的认识吗？','影响线索的计数方式清楚吗？','报告准确反映了你的回答吗？']
 }
};
