// The only scoring inputs are explicit choices. An answer can have zero or one tag.
// Stable ids keep answers language-independent. -1 means no tagged choice.
export const stages = [
  { image: 'product-3.jpg', tags: [0, 1, 2, 3, null] },
  { image: 'product-5.jpg', tags: [0, 2, null, null] },
  { image: 'product-10.jpg', tags: [1, 0, 2, null] },
  { image: 'product-11.jpg', tags: [null, null, null] },
  { image: 'product-4.jpg', tags: [2, 1, null, null] },
  { image: 'product-8.jpg', tags: [3, null, null, null] }
];
export function evidence(answers, limit = stages.length) {
  const rows = [[], [], [], []];
  stages.slice(0, limit).forEach(({tags}, i) => {
    const tag = tags[answers[i]];
    if (Number.isInteger(tag)) rows[tag].push(i);
  });
  return rows;
}
export function leaders(rows) {
  const high = Math.max(...rows.map(row => row.length));
  return rows.flatMap((row, i) => high && row.length === high ? [i] : []);
}
export function select(answers, index, value) {
  const next = answers.slice();
  if (index < 3 && next[index] !== value) next[3] = -1; // profile changed
  next[index] = value;
  return next;
}

// Keep the existing 20-message UTC limit, 50-token cost and 7-minute refill.
// Only counters persist. No message content, contact information or new visitor id.
const key = 'w8.chat.budget.v2';
export function budgetAt(old, now = Date.now()) {
  const day = new Date(now).toISOString().slice(0,10);
  const count = old?.day === day ? old.count : 0;
  const until = old?.until > now ? old.until : 0;
  const tokens = until ? 0 : old?.until ? 1000 : old?.tokens ?? 1000;
  return {day, count, until, tokens};
}
export function loadBudget() {
  try {
    const old = JSON.parse(localStorage.getItem(key));
    if (old) return budgetAt(old);
    const day = budgetAt().day;
    const uid = localStorage.getItem('lbb_uid');
    const count = uid ? Number(localStorage.getItem('lbb_msg_count_' + uid + '_' + day)) : 0;
    const last = Number(localStorage.getItem('lbb_last_exhausted_timestamp'));
    const tokens = Number(localStorage.getItem('lbb_tokens_left') ?? 1000);
    return budgetAt({day, count, tokens, until: last ? last + 420000 : 0});
  } catch { return budgetAt(); }
}
export function spend(old, now = Date.now()) {
  const current = budgetAt(old, now);
  if (current.count >= 20 || current.until) return null;
  current.count++;
  current.tokens = Math.max(0, current.tokens - 50);
  if (!current.tokens) current.until = now + 420000;
  try { localStorage.setItem(key, JSON.stringify(current)); } catch { /* in-memory only */ }
  return current;
}
