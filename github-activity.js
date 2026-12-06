(async function () {
  const USERNAME = 'KartiK1510m';
  const box = document.getElementById('gh-graph');
  const summary = document.getElementById('gh-summary');
  if (!box) return;

  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`);
    if (!res.ok) throw new Error('bad response');
    const data = await res.json();
    const days = data.contributions;

    const firstWeekday = new Date(days[0].date + 'T00:00:00Z').getUTCDay();
    for (let i = 0; i < firstWeekday; i++) {
      const pad = document.createElement('span');
      pad.className = 'lc-cell lc-pad';
      box.appendChild(pad);
    }

    let total = 0;
    days.forEach((day) => {
      total += day.count;
      const cell = document.createElement('span');
      cell.className = 'lc-cell lc-l' + day.level;
      cell.title = `${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`;
      box.appendChild(cell);
    });

    summary.textContent = total === 0
      ? 'Just getting started. Check back soon!'
      : `${total} contributions in the last year`;
  } catch (e) {
    summary.textContent = 'GitHub activity is unavailable right now.';
  }
})();