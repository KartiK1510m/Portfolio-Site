(async function () {
  const el = (id) => document.getElementById(id);
  if (!el('duo-streak')) return;

  try {
    const res = await fetch('duolingo.json');
    if (!res.ok) throw new Error('missing data');
    const d = await res.json();

    el('duo-course').textContent = `${d.course} course`;
    el('duo-streak').textContent = Number(d.streak).toLocaleString();
    el('duo-xp').textContent = Number(d.totalXp).toLocaleString();
    el('duo-level').textContent = d.level;
  } catch (e) {
    el('duo-course').textContent = 'Stats coming soon.';
  }
})();