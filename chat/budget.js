// Keep the existing 20-message UTC limit, 50-token cost and 7-minute refill.
// Only counters persist. No message content, contact information or new visitor id.
const key = 'w8.chat.budget.v2';
function budgetAt(old, now = Date.now()) {
  const day = new Date(now).toISOString().slice(0,10);
  const count = old?.day === day ? old.count : 0;
  const until = old?.until > now ? old.until : 0;
  const tokens = until ? 0 : old?.until ? 1000 : old?.tokens ?? 1000;
  return {day, count, until, tokens};
}
function loadBudget() {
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
function spend(old, now = Date.now()) {
  const current = budgetAt(old, now);
  if (current.count >= 20 || current.until) return null;
  current.count++;
  current.tokens = Math.max(0, current.tokens - 50);
  if (!current.tokens) current.until = now + 420000;
  try { localStorage.setItem(key, JSON.stringify(current)); } catch { /* in-memory only */ }
  return current;
}
