import { cards } from './knowledge.js';
import { copy } from './copy.js';

const topics = [
 [/可爱|治愈|开心|压力|情绪|怪萌|cute|comfort|stress|happy|mood|weird/i,0],
 [/穿搭|包挂|风格|搭配|审美|fashion|style|bag|outfit|aesthetic/i,1],
 [/朋友|大家|同学|话题|圈子|群体|社群|跟风|落下|everyone|friend|peer|group|community|trend|left out|conversation/i,2],
 [/隐藏|稀有|限量|缺货|抢不到|错过|rare|secret|limited|sold out|low stock|miss out|fomo/i,3]
];
const facts = [
 [/谁.*(创造|创作|设计|作者)|作者|创作|起源|来源|creator|created|origin|history|kasing/i,
 'Artist Kasing Lung introduced Labubu in his 2015 picture books about The Monsters. The character came before the collectible.',
 '艺术家 Kasing Lung（龙家升）在 2015 年的《The Monsters》系列绘本中推出了 Labubu。这个角色先出现在故事中，后来才成为收藏品。'],
 [/盲盒|blind box/i,'A blind box conceals the design until you open it. Would you still want another box if you knew exactly which figure was inside?','盲盒在开封前隐藏了具体款式。如果提前知道会抽到哪一款，你还会想再买一盒吗？'],
 [/贵|价格|预算|花费|price|expensive|budget|cost|money/i,'Price and appeal can pull in different directions. What else would you use that money for?','喜欢一件东西和觉得它值这个价，是两个问题。同样的钱你还想用来做什么？'],
 [/假货|仿品|fake|counterfeit/i,'A popular post cannot authenticate an item. What source could you check independently?','热门帖子无法证明商品的真伪。你还可以从哪里独立核实？'],
 [/转售|二手|resale/i,'An asking price may differ from the final sale price. Would you want the same figure if it could never be resold?','挂牌价和成交价可能不同。如果这款永远无法转售，你还会想要吗？'],
 [/明星|名人|lisa|celebrit/i,'A celebrity photo can associate the character with a lifestyle. Would a plain product picture have caught your eye?','明星照片可能把玩偶和某种生活方式联系起来。如果换成一张白底商品照，你还会注意到它吗？']
];
const ignored = new Set('a an and are as at be can did do does for from how i in is it labubu of on or that the to was what when where which who why with would you'.split(' '));
function terms(text) {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(t => t.length > 1 && !ignored.has(t));
}
function reference(text) {
  const keys = new Set(terms(text));
  let best = null, high = 0;
  for (const card of cards) {
    const matches = terms(card.question).filter(k => keys.has(k)).length;
    if (matches > high) { best = card; high = matches; }
  }
  return high >= 2 ? best : null;
}
// Retrieval stays separate from evidence. A question, including a negation,
// never becomes a self-reported motive.
export function reply(text, lang, previous = '') {
  const zh = lang === 'zh', t = copy[lang];
  const say = (a,b) => zh ? b : a;
  if (/不想买|不喜欢|没兴趣|不需要|don't want|do not want|not interested|don’t like|don't like/i.test(text))
    return say('You can leave it there. Was there something about the post you noticed even without wanting the toy?', '没有购买兴趣也完全可以。即使不想买，有没有什么画面让你多看了一眼？');
  const more = /^(why|how so|tell me more|what else|yes|为什么|然后呢|继续|还有呢|是的)[ ?.？!！。]*$/i.test(text);
  const input = more && previous ? previous : text;
  const fact = facts.find(([re]) => re.test(input));
  if (fact && !more) return fact[zh ? 2 : 1];
  const tag = topics.find(([re]) => re.test(input))?.[1];
  if (tag != null) {
    if (more) return [
      say('A cozy backdrop can change how a figure feels. Imagine moving it to a plain shelf.','背景会影响你对玩偶的感受。想象一下，把它换到空白的架子上呢？'),
      say('A styling post offers an image of who you could be. Which detail would you choose for yourself?', '穿搭帖展示了一种可能的自我形象。你会为自己保留哪个细节？'),
      say('Sharing a hobby and owning the same thing can feel similar. Could you join the conversation without owning it?', '共同爱好和拥有同款有时很像。没有同款，你能参与他们的讨论吗？'),
      say('Try removing the deadline from the post. Does the design look any different?', '试着把截止时间从帖子里删掉。它的设计看起来还一样吗？')
    ][tag];
    return [
      say('A design can be enjoyable just to look at.', '有时候光是看看，就能带来好心情。'),
      say('A bag charm can be a small way to express taste.', '小小的包挂也能表达品味。'),
      say('Friends can make a design more visible. Only you know whether fitting in matters here.', '朋友可能让你更常注意到它。想不想融入这个圈子，只有你自己知道。'),
      say('A deadline can make the timing feel important.', '截止时间可能会让人更在意什么时候买。')
    ][tag] + ' ' + t.prompts[tag];
  }
  if (more && fact) return say('Think back to where you heard about it. What part came from the source, and what did the caption add?', '回想一下你从哪里了解到这件事。哪些信息来自原始材料，哪些是配文加上去的？');
  const hit = reference(input);
  if (hit && !zh) return 'W8 reference card · ' + hit.answer;
  if (/社交媒体|小红书|抖音|social media|feed|tiktok|instagram|刷到/i.test(input))
    return say('Repeated posts can make a design feel familiar. How did your first impression compare with today’s?', '反复刷到可能让人觉得熟悉。第一次看到它时，你的感受和今天一样吗？');
  return say('I can’t infer a motive from that alone. Try asking about friends, design, blind boxes or scarcity.', '单凭这句话，我还不能判断你的动机。可以和我聊聊朋友、穿搭、盲盒或者限量款。');
}
