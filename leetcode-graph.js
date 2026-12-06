(async function () {
  const box = document.getElementById('lc-graph');
  const summary = document.getElementById('lc-summary');
  if (!box) return;

  try {
    const res = await fetch('leetcode.json');
    if (!res.ok) throw new Error('missing data');
    const data = await res.json();
    const cal = data.calendar || {};

    const now = new Date();
    const end = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    const start = new Date(end);
    start.setUTCDate(start.getUTCDate() - 52 * 7 - end.getUTCDay());

    let total = 0;
    for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
      const count = cal[Math.floor(d.getTime() / 1000)] || 0;
      total += count;
      const level = count === 0 ? 0 : count < 2 ? 1 : count < 4 ? 2 : count < 7 ? 3 : 4;

      const cell = document.createElement('span');
      cell.className = 'lc-cell lc-l' + level;
      cell.title = `${count} submission${count === 1 ? '' : 's'} on ${d.toISOString().slice(0, 10)}`;
      box.appendChild(cell);
    }

    summary.textContent =
      `${total} submissions in the last year · ${data.totalActiveDays ?? 0} active days · ${data.streak ?? 0} day streak`;
  } catch (e) {
    summary.textContent = 'LeetCode stats coming soon.';
  }
})();