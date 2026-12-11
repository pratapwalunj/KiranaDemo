// Core: state, helpers, navigation, events. Screens live in customer.js / owner.js / delivery.js.
window.SCR = {}; window.ACT = {};
const $ = (q) => document.querySelector(q);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const now = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
const L = (en, mr) => (S.lang === 'mr' && mr ? mr : en);
const cat = (id) => D.cats.find((c) => c.id === id);
const prod = (id) => D.products.find((p) => p.id === id);
const findSize = (sid) => { for (const p of D.products) { const s = p.sz.find((x) => x.id === sid); if (s) return { p, s }; } return null; };
const parseKg = (l) => { const m = /([\d.]+)\s*(kg|g)\b/i.exec(l); return m ? (m[2].toLowerCase() === 'kg' ? +m[1] : +m[1] / 1000) : null; };
const fmtKg = (kg) => (kg >= 1 ? +kg.toFixed(2) + ' kg' : Math.round(kg * 1000) + ' g');
const tile = (p, extra = '') => `<div class="tile pic" style="--h:${p.h};${extra}">${art(p)}</div>`;
const ICON = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 016 0"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  bike: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9l-1-3H7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'
};
const ic = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

/* ---------- state ---------- */
function seed() {
  const it = (pid, k, q, extra = {}) => {
    const p = prod(pid), s = p.sz[k], kg = p.loose ? parseKg(s.l) : null;
    return { sid: s.id, n: p.n, l: s.l, p: s.p, q, loose: p.loose && kg != null, kg0: kg ? kg * q : null, kg: kg ? kg * q : null, st: 'ok', ...extra };
  };
  const o = (id, cust, ph, soc, wing, flat, items, status, t, boy = null, pay = 'cash') => ({ id, cust, ph, soc, wing, flat, items, status, t, boy, pay, callSwap: true, edited: false });
  return {
    role: 'customer', lang: 'en', sheet: null, ringing: false,
    view: { customer: [{ n: 'login' }], owner: [{ n: 'orders' }], delivery: [{ n: 'dlist' }] },
    cart: {}, sel: {}, q: '', listSort: 'pop', listF: { stock: false, offer: false, brand: '' },
    user: { name: 'Priya Sharma', ph: '98765 43210', soc: 's1', wing: 'B', flat: '302', saved: false },
    shop: { name: 'Sharma Kirana', paused: false, radius: 3, min: 100, fee: 20, free: 499, open: '7:00 am', close: '10:00 pm', upi: 'sharmakirana@upi' },
    otab: 'PLACED', ptab: 'all', pq: '', add: null, starter: 0, deliveredToday: 11, salesToday: 8420,
    orders: [
      o(1043, 'Rahul Verma', '98220 11345', 's2', 'A', '12', [it('onion', 1, 1), it('salt', 0, 1), it('poha', 0, 1)], 'PLACED', { PLACED: '10:18 am' }, null, 'upi'),
      o(1041, 'Amit Joshi', '97300 88412', 's3', 'Tower 1', '504', [it('ghee', 1, 1), it('indr', 1, 1)], 'ACCEPTED', { PLACED: '10:05 am', ACCEPTED: '10:07 am' }),
      o(1040, 'Neha Deshmukh', '96570 33091', 's1', 'C', '201', [it('curd', 1, 2), it('pav', 0, 1), it('haldi', 0, 1)], 'PACKED', { PLACED: '9:52 am', ACCEPTED: '9:54 am', PACKED: '10:06 am' }),
      o(1039, 'Meena Joshi', '98900 44120', 's1', 'D', '104', [it('tata', 0, 1), it('parleg', 2, 1)], 'OUT', { PLACED: '9:31 am', ACCEPTED: '9:33 am', PACKED: '9:44 am', OUT: '9:58 am' }, 'Ramesh Pawar'),
      o(1038, 'Sanjay Patil', '94220 61208', 's2', 'B', '3', [it('kolam', 1, 1), it('sunf', 0, 2)], 'OUT', { PLACED: '9:20 am', ACCEPTED: '9:21 am', PACKED: '9:35 am', OUT: '9:50 am' }, 'Ramesh Pawar', 'upi'),
      o(1031, 'Priya Sharma', '98765 43210', 's1', 'B', '302', [it('aash', 1, 1), it('tur', 1, 1), it('sunf', 0, 1), it('sugar', 1, 2), it('tata', 0, 1)], 'DELIVERED', { PLACED: '14 Nov' }),
      o(1019, 'Priya Sharma', '98765 43210', 's1', 'B', '302', [it('amulm', 1, 1), it('pav', 0, 1)], 'CANCELLED', { PLACED: '9 Nov' })
    ],
    myOrder: null, nextId: 1044, ddSel: null, dpay: 'cash'
  };
}
let S = seed();

const FLOW = ['PLACED', 'ACCEPTED', 'PACKED', 'OUT', 'DELIVERED'];
const SLBL = (st) => ({ PLACED: L('New order', 'नवीन ऑर्डर'), ACCEPTED: L('Accepted', 'स्वीकारली'), PACKED: L('Packed', 'पॅक झाली'), OUT: L('Out for delivery', 'डिलिव्हरीसाठी निघाली'), DELIVERED: L('Delivered', 'पोहोचली'), REJECTED: L('Rejected', 'नाकारली'), CANCELLED: L('Cancelled', 'रद्द') }[st]);
const STAG = { PLACED: 't-ac', ACCEPTED: 't-br', PACKED: 't-br', OUT: 't-wn', DELIVERED: 't-ok', REJECTED: 't-dg', CANCELLED: 't-dg' };
const soc = (id) => D.societies.find((s) => s.id === id);
const lineTotal = (i) => (i.st === 'removed' ? 0 : i.loose && i.kg0 ? Math.round((i.p * i.q) * (i.kg / i.kg0)) : i.p * i.q);
const totals = (o) => { const sub = o.items.reduce((a, i) => a + lineTotal(i), 0); const fee = sub >= S.shop.free ? 0 : S.shop.fee; return { sub, fee, total: sub + fee }; };
const cartLines = () => Object.entries(S.cart).map(([sid, q]) => ({ ...findSize(sid), q })).filter((x) => x.p);
const cartSub = () => cartLines().reduce((a, x) => a + x.s.p * x.q, 0);
const cartCount = () => Object.values(S.cart).reduce((a, b) => a + b, 0);

/* ---------- navigation ---------- */
const stack = () => S.view[S.role];
const cur = () => stack()[stack().length - 1];
function go(n, p = {}) { stack().push({ n, p }); S.sheet = null; render(true); }
function tab(n, p = {}) { S.view[S.role] = [{ n, p }]; S.sheet = null; render(true); }
function back() { if (stack().length > 1) stack().pop(); S.sheet = null; render(true); }
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600); }
function sheet(html) { S.sheet = html; render(); }

// Screens that use the full page width on tablets and desktops; the rest stay a comfortable form width.
const WIDE = ['home', 'cats', 'list', 'pdp', 'myorders', 'orders', 'products', 'report', 'more', 'dlist', 'ddone'];
// Bootstrap responsive grids: 2 per row on phones, more on bigger screens.
const pgrid = (items) => `<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 pgrid">${items.map((h) => `<div class="col">${h}</div>`).join('')}</div>`;
const cgrid = (items, phoneMax = 99) => `<div class="row row-cols-4 row-cols-sm-5 row-cols-md-6 pgrid cgrid">${items.map((h, i) => `<div class="col${i >= phoneMax ? ' d-none d-md-block' : ''}">${h}</div>`).join('')}</div>`;
const lgrid = (items) => `<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 pgrid">${items.map((h) => `<div class="col">${h}</div>`).join('')}</div>`;
function render(top) {
  const v = cur(), fn = SCR[v.n];
  const old = $('#app .scr'), y = old && !top ? old.scrollTop : 0;
  $('#app').innerHTML = (fn ? fn(v.p || {}) : '<div class="scr">Missing screen</div>') + (S.sheet ? `<div class="sheet" data-a="closeSheet"><div data-stop="1">${S.sheet}</div></div>` : '');
  const ns = $('#app .scr'); if (ns) ns.scrollTop = y;
  $('#app').dataset.w = WIDE.includes(v.n) ? 'wide' : 'narrow';
  document.querySelectorAll('[data-role]').forEach((b) => b.classList.toggle('on', b.dataset.role === S.role));
  $('#lang').textContent = S.lang === 'en' ? 'मराठी' : 'English';
  alarm();
}

/* ---------- new-order alarm (plays only after a tap, as browsers require) ---------- */
let actx = null, beepT = null;
function beep() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.25].forEach((d) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(0.15, actx.currentTime + d); g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + d + 0.2); o.start(actx.currentTime + d); o.stop(actx.currentTime + d + 0.22); });
  } catch (e) { /* sound not available */ }
}
function alarm() {
  const on = S.ringing && S.role === 'owner';
  if (on && !beepT) { beep(); beepT = setInterval(beep, 1500); }
  if (!on && beepT) { clearInterval(beepT); beepT = null; }
}

/* ---------- events ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a],[data-go],[data-tab],[data-back],[data-role]');
  if (!el) return;
  if (el.dataset.a === 'closeSheet' && e.target.closest('[data-stop]')) return;
  if (el.dataset.role) { S.role = el.dataset.role; S.sheet = null; render(true); return; }
  if (el.dataset.back !== undefined) return back();
  if (el.dataset.go) return go(el.dataset.go, el.dataset.p ? JSON.parse(el.dataset.p) : {});
  if (el.dataset.tab) return tab(el.dataset.tab);
  const f = ACT[el.dataset.a]; if (f) f(el, e);
});
document.addEventListener('change', (e) => { const f = ACT[e.target.dataset.c]; if (f) f(e.target, e); });
document.addEventListener('input', (e) => { const f = ACT[e.target.dataset.i]; if (f) f(e.target, e); });

ACT.closeSheet = () => { S.sheet = null; render(); };
ACT.lang = () => { S.lang = S.lang === 'en' ? 'mr' : 'en'; render(); };
ACT.reset = () => { S = seed(); toast('Demo reset'); render(true); };
ACT.demoOrder = () => {
  const people = [['Kavita Kulkarni', 's3', 'Tower 2', '1102'], ['Rohan Deshpande', 's1', 'A', '6'], ['Sunita Pawar', 's2', 'B', '9']];
  const [cust, sc, wing, flat] = people[S.nextId % 3];
  const picks = [['tur', 1, 1], ['sugar', 1, 1], ['goodday', 0, 2], ['milk', 1, 2]];
  const items = picks.map(([pid, k, q]) => { const p = prod(pid), s = p.sz[k], kg = p.loose ? parseKg(s.l) : null; return { sid: s.id, n: p.n, l: s.l, p: s.p, q, loose: !!kg && p.loose, kg0: kg ? kg * q : null, kg: kg ? kg * q : null, st: 'ok' }; });
  const o = { id: S.nextId++, cust, ph: '98' + (10000000 + S.nextId * 77).toString().slice(0, 8), soc: sc, wing, flat, items, status: 'PLACED', t: { PLACED: now() }, boy: null, pay: 'cash', callSwap: true, edited: false };
  o.est = totals(o).total; S.orders.unshift(o); S.ringing = true; S.otab = 'PLACED';
  if (S.role !== 'owner') S.role = 'owner';
  S.view.owner = [{ n: 'orders' }]; render(true); toast(L('New order #' + o.id + ' arrived', 'नवीन ऑर्डर #' + o.id + ' आली'));
};
