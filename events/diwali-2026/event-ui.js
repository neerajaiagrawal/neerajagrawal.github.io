/* Shared helper: fills each page from window.EVENT (event.js). Generic – same for every event. */
(function () {
  const EV = window.EVENT;
  if (!EV) { document.body.innerHTML = '<p style="padding:24px;font-family:sans-serif">event.js is missing from this folder.</p>'; throw new Error('EVENT missing'); }
  const get = (o, path) => path.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const full = EV.name + (EV.tagline ? ' – ' + EV.tagline : '');

  // theme colours
  const t = EV.theme || {};
  const block = o => Object.entries(o || {}).map(([k, v]) => `${k}:${v};`).join('');
  const css = `:root{${block(t.hero)}${block(t.light)}}` +
    `@media (prefers-color-scheme: dark){:root{${block(t.dark)}}}` +
    `@media print{:root{${block(t.light)}--bg:#fff;--card:#fff}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta && t.themeColor) meta.content = t.themeColor;
  if (EV.banner) document.documentElement.style.setProperty('--banner', `url('${EV.banner}')`);
  document.documentElement.classList.add('logo-' + (EV.logoShape || 'circle'));

  // Which guest fields this event uses (event.js → fields). Anything switched off is hidden everywhere.
  const FIELDS = ['phone', 'email', 'empId', 'number'];
  window.EVF = f => !(EV.fields && EV.fields[f] === false);
  window.EV_CLEAN = g => {
    const x = { ...g };
    if (!EVF('phone')) x.phone = '';
    if (!EVF('email')) x.email = '';
    if (!EVF('empId')) x.empId = '';
    if (!EVF('number')) x.seat = '';
    return x;
  };
  FIELDS.forEach(f => { if (!EVF(f)) document.documentElement.classList.add('no-' + f); });
  const hideCss = FIELDS.map(f => `.no-${f} .needs-${f}`).join(',') + '{display:none !important}' +
    '.logo-rect .logo-wrap img{animation:fadeUp .8s ease-out both !important}' +
    '@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}';

  // Volunteer-guide wording for looking guests up, derived from the fields unless event.js spells it out.
  if (!EV.lookup) {
    const id = EVF('empId'), ph = EVF('phone');
    EV.lookup = {
      ask: id ? 'Ask: <b>"May I have your employee ID?"</b> The name works too.'
         : ph ? 'Ask: <b>"May I have the last 4 digits of your phone?"</b> The name works too.'
         : 'Ask for their <b>name</b>.',
      sameName: id ? 'Ask for their <b>employee ID</b> and match it to the grey line under the name.'
              : ph ? 'Ask for the <b>last 4 digits of their phone</b> and match it to the grey line under the name.'
              : 'Ask the help desk to confirm which guest is which.',
      notFound: 'Try another spelling' + (id ? ' or their employee ID' : ph ? ' or their phone number' : '') + '.',
      greetTip: 'Greet first, then search' + (id ? ': "Welcome! May I have your employee ID?"' : ph ? ': "Welcome! Last 4 of your phone?"' : '.'),
      fastTip: id ? 'Search by employee ID. It\'s the fastest and avoids spelling issues.'
             : ph ? 'Search by phone digits. It\'s the fastest and avoids spelling issues.'
             : 'Type the first letters of first and last name, e.g. "ra iy" for Ravi Iyer.'
    };
  }
  const st2 = document.createElement('style'); st2.textContent = hideCss; document.head.appendChild(st2);

  // text
  document.querySelectorAll('[data-ev]').forEach(el => { const v = get(EV, el.dataset.ev); if (v != null) el.textContent = v; });
  document.querySelectorAll('[data-ev-html]').forEach(el => { const v = get(EV, el.dataset.evHtml); if (v != null) el.innerHTML = v; });
  document.querySelectorAll('[data-ev-full]').forEach(el => { el.textContent = full; });
  document.querySelectorAll('[data-ev-hide-empty]').forEach(el => { if (!get(EV, el.dataset.evHideEmpty)) el.classList.add('hidden'); });
  document.querySelectorAll('img[data-ev-logo]').forEach(el => { if (!el.alt) el.alt = (EV.host || '') + ' logo'; });
  const pageTitle = document.body.dataset.page || '';
  document.title = (pageTitle ? pageTitle + ' · ' : '') + full;

  // number helpers shared by pages
  const N = EV.number || {};
  window.EVN = {
    key: s => String(s ?? '').trim().replace(/^#\s*/, '').replace(/^0+(?=\d)/, ''),
    label(s) { const k = this.key(s); return (N.prefixHash && /^\d+$/.test(k)) ? '#' + k : String(s ?? '').trim(); },
    hint(n) { return (N.hint || '').replace(/\{n\}/g, n); }
  };
  window.EV_STORE = k => k + '_' + EV.id;   // per-event storage keys

  // Not connected to a Google Sheet yet → say so instead of failing on sign-in.
  if (!EV.scriptUrl) {
    const n = document.createElement('div');
    n.textContent = 'Setup in progress: this event is not connected to its guest list yet. Please check back shortly.';
    n.style.cssText = 'background:#FFF4CE;color:#8A5300;font:600 .9rem/1.4 system-ui,sans-serif;text-align:center;padding:10px 16px';
    document.body.prepend(n);
    document.querySelectorAll('#loginBtn').forEach(b => { b.disabled = true; b.title = 'Not connected yet'; });
  }
})();
