// A phone-sized view of the visitor numbers kept by GoatCounter. Names of websites come from strangers, so they are only ever set as text.
const API = 'https://fuzzketeers.goatcounter.com/api/v0/stats/',
  HOME = '/fuzzketeers',
  $ = id => document.getElementById(id),
  wait = ms => new Promise(r => setTimeout(r, ms)),
  days = [],
  steps = [
    ['Opened the front page', HOME],
    ['Tapped Play with a fuzzy', 'play-button'],
    ['Opened Make a fuzzy', HOME + '/play.html'],
    ['Saw their fuzzy appear', 'toy-shown', 'toy-shown-plain'],
    ['Changed their fuzzy', 'toy-changed'],
    ['Used Surprise me', 'toy-surprise'],
    ['Read the privacy policy', HOME + '/privacy.html'],
  ];
let hits = [], span = 7, turn = 0, bars = [], on = -1, loadedAt = 0;

const plural = (n, one, many = one + 's') => `${n.toLocaleString('en-GB')} ${n === 1 ? one : many}`,
  iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'),
  // GoatCounter drops the slash at the end of an address.
  pathOf = hit => hit.path.replace(/(.)\/$/, '$1').replace(/\/index\.html$/, ''),
  isPage = hit => !hit.event;

function setDays() {
  days.length = 0;
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    days.push(d);
  }
}
function sum(which, length = span) {
  const wanted = new Set(days.slice(-length).map(iso));
  let n = 0;
  for (const hit of hits) if (which(hit)) for (const s of hit.stats || []) if (wanted.has(s.day.slice(0, 10))) n += s.daily;
  return n;
}

async function ask(page, options = {}) {
  const end = new Date(days.at(-1));
  end.setHours(23);
  const query = new URLSearchParams({ start: options.from.toISOString(), end: end.toISOString(), limit: options.limit });
  if (options.paths) query.set('include_paths', options.paths);
  for (let tries = 0; ; tries++) {
    const r = await fetch(API + page + '?' + query, { headers: { Authorization: 'Bearer ' + localStorage.getItem('stats-key') } });
    if (r.status === 429 && tries < 4) {
      await wait(1200);
      continue;
    }
    if (!r.ok) throw Object.assign(new Error('GoatCounter answered ' + r.status), { status: r.status });
    return r.json();
  }
}

function list(id, rows, empty) {
  const most = Math.max(1, ...rows.map(r => r[1]));
  $(id).replaceChildren(
    ...rows.map(([name, count]) => {
      const li = document.createElement('li'), label = document.createElement('span'), n = document.createElement('b');
      label.textContent = name;
      n.textContent = count.toLocaleString('en-GB');
      li.append(label, n);
      if (count) {
        const bar = document.createElement('i');
        bar.style.setProperty('--long', (count / most) * 100 + '%');
        li.append(bar);
      }
      return li;
    }),
  );
  if (!rows.length) $(id).textContent = empty;
}

function pick(i) {
  on = i;
  $('chart').classList.toggle('picked', i >= 0);
  [...$('chart').children].forEach((b, n) => b.classList.toggle('on', n === i));
  $('reading').textContent = i >= 0 ? `${bars[i][0]}: ${plural(bars[i][1], 'visit')}` : plural(bars.reduce((a, b) => a + b[1], 0), 'visit') + (span === 1 ? ' today' : ` in ${span} days`);
}
function chart() {
  if (span === 1) {
    const today = iso(days.at(-1)), hours = Array(24).fill(0);
    for (const hit of hits.filter(isPage)) for (const s of hit.stats || []) if (s.day.slice(0, 10) === today) s.hourly.forEach((n, h) => (hours[h] += n));
    bars = hours.map((n, h) => [`${String(h).padStart(2, '0')}:00 to ${String(h + 1).padStart(2, '0')}:00`, n]);
  } else
    bars = days.slice(-span).map(d => {
      const day = iso(d);
      let n = 0;
      for (const hit of hits.filter(isPage)) for (const s of hit.stats || []) if (s.day.slice(0, 10) === day) n += s.daily;
      return [d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' }), n];
    });
  const most = Math.max(1, ...bars.map(b => b[1]));
  $('chart').replaceChildren(
    ...bars.map(([, n]) => {
      const i = document.createElement('i');
      i.style.setProperty('--tall', n ? Math.max(3, (n / most) * 100) + '%' : '0');
      return i;
    }),
  );
  const [first, last] = $('ends').children;
  first.textContent = span === 1 ? '00:00' : days.at(-span).toLocaleDateString('en-GB');
  last.textContent = span === 1 ? '24:00' : 'Today';
  $('table').replaceChildren(
    ...bars.map(b => {
      const tr = document.createElement('tr');
      for (const text of b) tr.insertCell().textContent = text.toLocaleString('en-GB');
      return tr;
    }),
  );
  pick(-1);
}

function toyHealth() {
  const count = name => sum(h => h.path === name),
    plain = count('toy-shown-plain'),
    shown = count('toy-shown') + plain,
    failed = count('toy-failed');
  $('toy').classList.toggle('bad', failed > 0);
  $('toy').textContent = failed
    ? `Problem: the fuzzy could not be shown for ${plural(failed, 'visitor')}. It appeared for ${shown.toLocaleString('en-GB')}.`
    : shown
      ? `The toy is working. The fuzzy appeared for ${plural(shown, 'visitor')}${plain ? `, ${plain.toLocaleString('en-GB')} with simpler drawing` : ''}.`
      : 'Nobody has opened the toy in this time.';
}

async function show() {
  const mine = ++turn;
  for (const b of $('spans').children) {
    b.setAttribute('aria-pressed', +b.value === span);
    const n = sum(isPage, +b.value);
    b.lastElementChild.textContent = n.toLocaleString('en-GB', n < 10000 ? {} : { notation: 'compact' });
  }
  chart();
  toyHealth();
  list('did', steps.map(([name, ...paths]) => [name, sum(h => paths.includes(pathOf(h)))]));
  const paths = hits.filter(isPage).map(h => h.path_id).join(','),
    none = 'No visits in this time.';
  const lists = ['toprefs', 'locations', 'systems'];
  for (const id of lists) $(id).textContent = paths ? 'Loading…' : none;
  if (!paths) return;
  for (const id of lists) {
    // GoatCounter takes four requests a second, and the browser sends two for each of these.
    await wait(550);
    if (mine !== turn) return;
    const { stats } = await ask(id, { from: days.at(-span), limit: id === 'toprefs' ? 20 : 8, paths });
    if (mine !== turn) return;
    // Moving between the site's own pages is not somewhere people came from.
    const rows = (stats || []).filter(s => s.count && !(id === 'toprefs' && (s.name || '').includes('schemafault.github.io' + HOME)));
    list(id, rows.slice(0, 8).map(s => [s.name || (id === 'toprefs' ? 'Typed the address, or unknown' : 'Unknown'), s.count]), none);
  }
}

function trouble(e) {
  const badKey = e.status === 401 || e.status === 403;
  $('problem').textContent = badKey
    ? 'GoatCounter did not accept that key. Check it is copied in full and that Read statistics is ticked.'
    : 'The numbers could not be loaded. Check your connection, then open this page again.';
  $('problem').hidden = false;
  if (!badKey) return;
  localStorage.removeItem('stats-key');
  start();
}
async function start() {
  const key = localStorage.getItem('stats-key');
  $('ask').hidden = !!key;
  if (!key) {
    turn++;
    $('stats').hidden = true;
    $('updated').textContent = '';
    return;
  }
  loadedAt = Date.now();
  $('updated').textContent = 'Loading…';
  try {
    setDays();
    hits = (await ask('hits', { from: days[0], limit: 100 })).hits || [];
    $('problem').hidden = true;
    $('stats').hidden = false;
    $('updated').textContent = 'Updated ' + new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    await show();
  } catch (e) {
    $('updated').textContent = '';
    trouble(e);
  }
}

$('ask').onsubmit = e => {
  e.preventDefault();
  localStorage.setItem('stats-key', $('key').value.trim());
  $('key').value = '';
  start();
};
$('forget').onclick = () => {
  localStorage.removeItem('stats-key');
  start();
};
$('spans').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  span = +b.value;
  show().catch(trouble);
};
const at = e => {
  const box = $('chart').getBoundingClientRect();
  pick(Math.min(bars.length - 1, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * bars.length))));
};
$('chart').onpointerdown = at;
$('chart').onpointermove = at;
$('chart').onpointerleave = e => e.pointerType === 'mouse' && pick(-1);
$('chart').onkeydown = e => {
  const way = (e.key === 'ArrowRight') - (e.key === 'ArrowLeft');
  if (!way) return;
  e.preventDefault();
  pick(on < 0 ? (way > 0 ? 0 : bars.length - 1) : Math.min(bars.length - 1, Math.max(0, on + way)));
};
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && Date.now() - loadedAt > 300000) start();
});
start();
