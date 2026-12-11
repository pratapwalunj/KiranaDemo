// Customer screens: login, address, home, list/search, product, cart, checkout, tracking, my orders.
const est = (o) => o.est ?? (o.est = totals(o).total);
function navBar(items, on) {
  return `<nav class="k-nav">${items.map(([n, k, en, mr, badge]) => `<button data-tab="${n}" class="${n === on ? 'on' : ''}">${ic(k)}${L(en, mr)}${badge ? `<span class="k-badge">${badge}</span>` : ''}</button>`).join('')}</nav>`;
}
const cNav = (on) => navBar([['home', 'home', 'Home', 'होम'], ['cats', 'grid', 'Categories', 'विभाग'], ['cart', 'bag', 'Cart', 'पिशवी', cartCount() || ''], ['myorders', 'list', 'Orders', 'ऑर्डर']], on);
const topBar = (title, right = '') => `<div class="top"><button class="back" data-back aria-label="Back">‹</button><h1>${title}</h1>${right}</div>`;
const pname = (p) => (S.lang === 'mr' ? p.mr + ' <span class="mut sm">' + esc(p.n) + '</span>' : esc(p.n));
const save = (s) => (s.m > s.p ? Math.round(((s.m - s.p) / s.m) * 100) : 0);
const myAddr = () => { const u = S.user; return u.soc === 'pin' ? L('Pinned: Lane 4, near temple', 'पिन: गल्ली ४, मंदिराजवळ') : soc(u.soc).n + ', ' + u.wing + '-' + u.flat; };
const pausedBanner = () => (S.shop.paused ? `<div class="k-card" style="background:var(--wnS);border-color:transparent"><b style="color:var(--wn)">${L('Shop is not taking online orders right now', 'दुकान सध्या ऑनलाइन ऑर्डर घेत नाही')}</b><span class="sm">${L('You can still look around. Please try again in a while.', 'माल पाहू शकता. थोड्या वेळाने पुन्हा प्रयत्न करा.')}</span></div>` : '');

function stepper(sid) {
  const q = S.cart[sid] || 0;
  return q ? `<div class="qty"><button data-a="dec" data-s="${sid}" aria-label="Less">−</button><b class="num">${q}</b><button data-a="inc" data-s="${sid}" aria-label="More">+</button></div>`
    : `<button class="add" data-a="inc" data-s="${sid}">${L('ADD', 'घ्या')}</button>`;
}
function pcard(p) {
  const k = S.sel[p.id] ?? Math.max(0, p.sz.findIndex((s) => s.st)), s = p.sz[k];
  return `<div class="prod ${s.st ? '' : 'off'}">
    <div data-go="pdp" data-p='{"id":"${p.id}"}'>${tile(p)}</div>
    <div class="nm">${pname(p)}</div>
    ${p.sz.length > 1 ? `<div class="sz">${p.sz.map((x, i) => `<button class="${i === k ? 'on' : ''}" data-a="selSz" data-p="${p.id}" data-k="${i}">${esc(x.l)}</button>`).join('')}</div>` : `<span class="mut sm">${esc(s.l)}</span>`}
    <div class="price"><b>${money(s.p)}</b>${s.m > s.p ? `<s>${money(s.m)}</s><span class="tag t-ok">${save(s)}%</span>` : ''}</div>
    ${s.st ? stepper(s.id) : `<span class="tag t-dg" style="text-align:center">${L('Out of stock', 'संपले')}</span>`}
  </div>`;
}
const shopProducts = () => D.products.filter((p) => p.inShop);
function matches(p, q) { q = q.trim().toLowerCase(); return !q || [p.n, p.b, p.fam, p.al, p.hi, p.mr].join(' ').toLowerCase().includes(q); }

SCR.login = () => `<div class="scr">
  <div class="hero"><div class="logo">${esc(S.shop.name[0])}</div><h1>${esc(S.shop.name)}</h1><span class="mut">${L('Your neighbourhood shop, now at your door', 'आपले जवळचे दुकान, आता घरपोच')}</span></div>
  <label class="f">${L('Mobile number', 'मोबाईल नंबर')}<input class="in num" inputmode="numeric" value="${S.user.ph}"></label>
  <button class="k-btn" data-go="otp">${L('Get OTP', 'OTP मिळवा')}</button>
  <p class="mut sm" style="text-align:center">${L('Demo: no SMS is sent. The code is already filled in.', 'डेमो: SMS जात नाही. कोड आधीच भरलेला आहे.')}</p></div>`;
SCR.otp = () => `<div class="scr">${topBar(L('Enter OTP', 'OTP टाका'))}
  <span class="mut">${L('Sent to', 'पाठवला')} +91 ${S.user.ph}</span>
  <div class="otp">${'471902'.split('').map((d) => `<input class="num" value="${d}" inputmode="numeric" maxlength="1" aria-label="digit">`).join('')}</div>
  <button class="k-btn" data-a="verify">${L('Verify & continue', 'पुढे चला')}</button><span class="mut sm">${L('Resend in 0:24', 'पुन्हा पाठवा 0:24')}</span></div>`;
ACT.verify = () => (S.user.saved ? tab('home') : tab('address'));

SCR.address = () => {
  const u = S.user, pin = u.soc === 'pin';
  return `<div class="scr"><h1>${L('Where should we deliver?', 'कुठे डिलिव्हरी करायची?')}</h1>
  <span class="mut">${L('Pick your society', 'तुमची सोसायटी निवडा')}</span>
  ${D.societies.map((s) => `<div class="opt ${u.soc === s.id ? 'on' : ''}" data-a="pickSoc" data-id="${s.id}" ${s.on ? '' : 'style="opacity:.55"'}>
    <div class="k-col" style="flex:1;gap:0"><b>${esc(s.n)}</b><span class="mut sm">${esc(s.area)} · ${s.km} km</span></div>${s.on ? '' : `<span class="tag t-dg">${L('Not yet', 'अजून नाही')}</span>`}</div>`).join('')}
  ${!pin && soc(u.soc) ? `<span class="mut">${L('Wing', 'विंग')}</span><div class="chips">${soc(u.soc).wings.map((w) => `<button class="chip ${u.wing === w ? 'on' : ''}" data-a="pickWing" data-w="${w}">${esc(w)}</button>`).join('')}</div>
    <label class="f">${L('Flat number', 'फ्लॅट नंबर')}<input class="in" value="${esc(u.flat)}" data-i="flat" inputmode="numeric"></label>` : ''}
  <div class="opt ${pin ? 'on' : ''}" data-a="pickSoc" data-id="pin"><b>📍 ${L('Not in the list? Drop a pin', 'यादीत नाही? नकाशावर खूण करा')}</b></div>
  ${pin ? `<div class="map"><div class="r"></div><span class="p" style="left:31%;top:44%;background:var(--br);color:var(--brI)">${L('Shop', 'दुकान')}</span><span class="p" style="left:52%;top:28%;background:var(--ac);color:var(--acI)">📍 ${L('You', 'तुम्ही')}</span></div>
    <span class="tag t-ok">✓ ${L('Inside delivery area (1.2 km)', 'डिलिव्हरी क्षेत्रात (1.2 km)')}</span><input class="in" value="Lane 4, near Maruti temple" aria-label="Address">` : ''}
  </div><div class="foot"><button class="k-btn" data-a="saveAddr">${L('Save address', 'पत्ता जतन करा')}</button></div>`;
};
ACT.pickSoc = (el) => { const s = soc(el.dataset.id); if (s && !s.on) return toast(L('Shop does not deliver to ' + s.n + ' yet', s.n + ' मध्ये अजून डिलिव्हरी नाही')); S.user.soc = el.dataset.id; if (s && !s.wings.includes(S.user.wing)) S.user.wing = s.wings[0]; render(); };
ACT.pickWing = (el) => { S.user.wing = el.dataset.w; render(); };
ACT.flat = (el) => { S.user.flat = el.value; };
ACT.saveAddr = () => { S.user.saved = true; tab('home'); toast(L('Address saved', 'पत्ता जतन झाला')); };

SCR.home = () => {
  const last = S.orders.find((o) => o.ph === S.user.ph && o.status === 'DELIVERED');
  const pop = shopProducts().slice().sort((a, b) => b.pop - a.pop).slice(0, 6);
  return `<div class="scr">
  <button class="k-card soft tap" data-go="address" style="flex-direction:row;align-items:center"><div class="k-col" style="flex:1;gap:0"><span class="mut sm">${L('Deliver to', 'डिलिव्हरी')}</span><b>${esc(myAddr())} ▾</b></div><span class="tag ${S.shop.paused ? 't-wn' : 't-ok'}">${S.shop.paused ? L('Paused', 'बंद') : L('Open · 30 min', 'चालू · ३० मि')}</span></button>
  ${pausedBanner()}
  <button class="search" data-go="list" data-p='{"q":1}' style="text-align:left">${ic('search')}<span class="mut">${L('Search “kanda”, “tur dal”, “sabun”…', '“कांदा”, “तूर डाळ” शोधा…')}</span></button>
  ${last ? `<div class="k-card hl"><div class="k-row"><b>${L('Order again', 'पुन्हा मागवा')}</b><span class="mut sm">${last.t.PLACED}</span></div><span class="mut sm">${last.items.map((i) => esc(i.n)).join(', ')}</span><button class="k-btn s" data-a="repeat" data-id="${last.id}">${L('Repeat last order', 'मागची ऑर्डर पुन्हा')}</button></div>` : ''}
  <div class="k-row"><h2 style="font-size:19px">${L('Shop by category', 'विभाग')}</h2><button class="chip" data-tab="cats">${L('All', 'सर्व')}</button></div>
  ${cgrid(D.cats.map(catBtn), 8)}
  <h2 style="font-size:19px">${L('Popular in your society', 'तुमच्या सोसायटीत लोकप्रिय')}</h2>
  ${pgrid(pop.map(pcard))}</div>${cartBar()}${cNav('home')}`;
};
const CAT_REP = { dal: 'tur', atta: 'aash', rice: 'indr', oil: 'sunf', masala: 'haldi', sugar: 'sugar', dairy: 'milk', tea: 'tata', snack: 'parleg', dry: 'kaju', veg: 'onion', clean: 'surf', care: 'colg', pooja: 'agar' };
const catBtn = (c) => `<button class="cat" data-go="list" data-p='{"c":"${c.id}"}'>${prod(CAT_REP[c.id]) ? tile({ ...prod(CAT_REP[c.id]), h: c.h }) : `<div class="tile" style="--h:${c.h}">${esc(c.mr)}</div>`}${L(c.en, c.mr)}</button>`;
const cartBar = () => (cartCount() ? `<div class="foot" style="padding-top:8px;padding-bottom:8px"><button class="k-btn" data-tab="cart" style="display:flex;justify-content:space-between;align-items:center"><span>${cartCount()} ${L('items', 'वस्तू')} · ${money(cartSub())}</span><span>${L('View cart', 'पिशवी पहा')} ›</span></button></div>` : '');
SCR.cats = () => `<div class="scr"><h1>${L('Categories', 'विभाग')}</h1>${cgrid(D.cats.map(catBtn))}</div>${cartBar()}${cNav('cats')}`;

ACT.repeat = (el) => {
  const o = S.orders.find((x) => x.id === +el.dataset.id); let miss = 0;
  o.items.forEach((i) => { const f = findSize(i.sid); if (f && f.s.st) S.cart[i.sid] = (S.cart[i.sid] || 0) + i.q; else miss++; });
  toast(miss ? L(miss + ' item out of stock, rest added', miss + ' वस्तू संपली, बाकी घेतल्या') : L('Added to cart', 'पिशवीत घेतले')); tab('cart');
};
ACT.selSz = (el) => { S.sel[el.dataset.p] = +el.dataset.k; render(); };
ACT.inc = (el) => { const s = el.dataset.s; S.cart[s] = (S.cart[s] || 0) + 1; render(); };
ACT.dec = (el) => { const s = el.dataset.s; S.cart[s]--; if (S.cart[s] <= 0) delete S.cart[s]; render(); };

/* list: category or search */
function listItems(p) {
  let a = shopProducts().filter((x) => (p.c ? x.c === p.c : true) && matches(x, S.q));
  const f = S.listF, first = (x) => x.sz.find((s) => s.st) || x.sz[0];
  if (f.stock) a = a.filter((x) => x.sz.some((s) => s.st));
  if (f.offer) a = a.filter((x) => x.sz.some((s) => s.m > s.p));
  if (f.brand) a = a.filter((x) => (x.b || 'Loose') === f.brand);
  const by = { pop: (x, y) => y.pop - x.pop, lo: (x, y) => first(x).p - first(y).p, hi: (x, y) => first(y).p - first(x).p, off: (x, y) => save(first(y)) - save(first(x)) }[S.listSort];
  return a.sort(by);
}
const resHTML = (p) => { const a = listItems(p); return a.length ? pgrid(a.map(pcard)) : `<div class="k-card soft" style="text-align:center"><b>${L('Nothing found', 'काही सापडले नाही')}</b><span class="mut sm">${L('Try the Marathi or Hindi name, e.g. “kanda”', 'मराठी/हिंदी नाव वापरा, उदा. “कांदा”')}</span></div>`; };
SCR.list = (p) => {
  const c = p.c && cat(p.c), brands = [...new Set(shopProducts().filter((x) => !p.c || x.c === p.c).map((x) => x.b || 'Loose'))];
  return `<div class="scr">${topBar(c ? L(c.en, c.mr) : L('Search', 'शोधा'))}
  ${p.q ? `<label class="search">${ic('search')}<input data-i="qType" value="${esc(S.q)}" placeholder="${L('kanda, tur, sabun…', 'कांदा, तूर, साबण…')}" autofocus></label>
    <div class="chips">${['kanda', 'tur', 'atta', 'sabun', 'doodh'].map((w) => `<button class="chip" data-a="qSet" data-w="${w}">${w}</button>`).join('')}</div>` : ''}
  <div class="chips"><button class="chip" data-a="sortSheet">⇅ ${L('Sort', 'क्रम')}</button>
    <button class="chip ${S.listF.stock ? 'on' : ''}" data-a="fl" data-k="stock">${L('In stock', 'उपलब्ध')}</button>
    <button class="chip ${S.listF.offer ? 'on' : ''}" data-a="fl" data-k="offer">${L('On offer', 'सवलत')}</button>
    ${brands.length > 1 ? brands.map((b) => `<button class="chip ${S.listF.brand === b ? 'on' : ''}" data-a="brand" data-b="${esc(b)}">${esc(b)}</button>`).join('') : ''}</div>
  <div id="res">${resHTML(p)}</div></div>${cartBar()}`;
};
ACT.qType = (el) => { S.q = el.value; $('#res').innerHTML = resHTML(cur().p); };
ACT.qSet = (el) => { S.q = el.dataset.w; render(); };
ACT.fl = (el) => { S.listF[el.dataset.k] = !S.listF[el.dataset.k]; render(); };
ACT.brand = (el) => { S.listF.brand = S.listF.brand === el.dataset.b ? '' : el.dataset.b; render(); };
ACT.sortSheet = () => sheet(`<h2>${L('Sort by', 'क्रम')}</h2>${[['pop', 'Popular', 'लोकप्रिय'], ['lo', 'Price: low to high', 'किंमत: कमी ते जास्त'], ['hi', 'Price: high to low', 'किंमत: जास्त ते कमी'], ['off', 'Biggest discount', 'जास्त सवलत']]
  .map(([k, en, mr]) => `<div class="opt ${S.listSort === k ? 'on' : ''}" data-a="sortBy" data-k="${k}">${L(en, mr)}</div>`).join('')}`);
ACT.sortBy = (el) => { S.listSort = el.dataset.k; S.sheet = null; render(); };

SCR.pdp = ({ id }) => {
  const p = prod(id), fam = shopProducts().filter((x) => x.fam === p.fam && x.id !== p.id);
  return `<div class="scr">${topBar('')}
  ${tile(p, 'height:190px;font-size:48px')}
  <div class="k-col" style="gap:2px"><h1 style="font-size:24px">${esc(p.n)}</h1><span class="mut">${esc(p.mr)} · ${esc(p.hi)}${p.b ? ' · ' + esc(p.b) : ''}</span>
  ${p.loose ? `<span class="tag t-ac" style="align-self:flex-start">${L('Loose · weighed when packed', 'सुटे · पॅक करताना वजन')}</span>` : ''}</div>
  <b>${L('Choose size', 'आकार निवडा')}</b>
  ${p.sz.map((s) => `<div class="opt" style="justify-content:space-between;${s.st ? '' : 'opacity:.55'}"><div class="k-col" style="gap:0"><b>${esc(s.l)}</b><span class="price"><b>${money(s.p)}</b>${s.m > s.p ? `<s>${money(s.m)}</s><span class="tag t-ok">${L('Save', 'बचत')} ${money(s.m - s.p)}</span>` : ''}</span></div>
    <div style="width:110px">${s.st ? stepper(s.id) : `<span class="tag t-dg">${L('Out of stock', 'संपले')}</span>`}</div></div>`).join('')}
  ${fam.length ? `<h2 style="font-size:18px">${L('More ' + p.fam, 'आणखी ' + p.mr)}</h2>${pgrid(fam.map(pcard))}` : ''}
  </div>${cartBar()}`;
};

SCR.cart = () => {
  const lines = cartLines(), sub = cartSub(), fee = sub >= S.shop.free ? 0 : S.shop.fee, need = S.shop.free - sub;
  if (!lines.length) return `<div class="scr"><h1>${L('Your cart', 'तुमची पिशवी')}</h1><div class="hero"><div class="logo" style="background:var(--soft);color:var(--mut)">0</div><b>${L('Cart is empty', 'पिशवी रिकामी आहे')}</b><button class="k-btn s" data-tab="home">${L('Start shopping', 'खरेदी सुरू करा')}</button></div></div>${cNav('cart')}`;
  return `<div class="scr"><h1>${L('Your cart', 'तुमची पिशवी')}</h1>
  <div class="k-card soft">${need > 0 ? `<span class="sm">${L('Add ' + money(need) + ' more for <b>free delivery</b>', 'आणखी ' + money(need) + ' ची खरेदी करा, <b>मोफत डिलिव्हरी</b>')}</span>` : `<b style="color:var(--ok)">✓ ${L('Free delivery unlocked', 'मोफत डिलिव्हरी')}</b>`}
    <div style="height:8px;border-radius:4px;background:var(--line)"><div style="height:100%;border-radius:4px;background:var(--br);width:${Math.min(100, (sub / S.shop.free) * 100)}%"></div></div></div>
  ${lines.map(({ p, s, q }) => `<div class="k-row" style="align-items:flex-start">${tile(p, 'width:56px;height:56px;font-size:13px;flex:none')}
    <div class="k-col" style="flex:1;gap:0"><b class="sm">${esc(p.n)}</b><span class="mut sm">${esc(s.l)}${p.loose ? ' · ' + L('loose', 'सुटे') : ''}</span><b class="num">${money(s.p * q)}</b></div><div style="width:104px">${stepper(s.id)}</div></div>`).join('')}
  <div class="k-card"><div class="k-row"><span>${L('Items', 'माल')}</span><span class="num">${money(sub)}</span></div><div class="k-row"><span>${L('Delivery', 'डिलिव्हरी')}</span><span class="num">${fee ? money(fee) : L('FREE', 'मोफत')}</span></div>
    <div class="k-row"><b>${L('Estimated total', 'अंदाजे एकूण')}</b><b class="num">${money(sub + fee)}</b></div>
    ${lines.some((x) => x.p.loose) ? `<span class="mut sm">${L('Loose items are weighed when packed, so the final bill may change a little.', 'सुटा माल पॅक करताना वजन होते, बिल थोडे बदलू शकते.')}</span>` : ''}</div></div>
  <div class="foot">${sub < S.shop.min ? `<span class="tag t-wn">${L('Minimum order ' + money(S.shop.min), 'किमान ऑर्डर ' + money(S.shop.min))}</span>` : ''}
  <button class="k-btn" data-go="checkout" ${sub < S.shop.min ? 'disabled' : ''}>${L('Checkout', 'पुढे')} · ${money(sub + fee)}</button></div>${cNav('cart')}`;
};

SCR.checkout = () => {
  const sub = cartSub(), fee = sub >= S.shop.free ? 0 : S.shop.fee;
  return `<div class="scr">${topBar(L('Checkout', 'ऑर्डर द्या'))}${pausedBanner()}
  <div class="k-card"><div class="k-row"><b>${L('Deliver to', 'पत्ता')}</b><button class="chip" data-go="address">${L('Change', 'बदला')}</button></div><span>${esc(S.user.name)} · ${esc(myAddr())}</span><span class="mut sm">+91 ${S.user.ph}</span></div>
  <b>${L('Pay at the door', 'दारात पैसे द्या')}</b>
  <div class="pill"><button class="${S.pay !== 'upi' ? 'on' : ''}" data-a="payM" data-k="cash">💵 ${L('Cash', 'रोख')}</button><button class="${S.pay === 'upi' ? 'on' : ''}" data-a="payM" data-k="upi">📱 ${L('UPI QR', 'UPI QR')}</button></div>
  <span class="mut sm">${L('You pay after the final bill is ready. No advance payment.', 'अंतिम बिल झाल्यावरच पैसे. आगाऊ नाही.')}</span>
  <label class="opt"><input type="checkbox" class="sw" ${S.callSwap !== false ? 'checked' : ''} data-c="callSwap"><span>${L('Call me before replacing an item', 'वस्तू बदलण्यापूर्वी फोन करा')}</span></label>
  <div class="k-card soft"><div class="k-row"><span>${cartCount()} ${L('items', 'वस्तू')}</span><span class="num">${money(sub)}</span></div><div class="k-row"><span>${L('Delivery', 'डिलिव्हरी')}</span><span>${fee ? money(fee) : L('FREE', 'मोफत')}</span></div><div class="k-row"><b>${L('Estimated total', 'अंदाजे एकूण')}</b><b class="num">${money(sub + fee)}</b></div></div></div>
  <div class="foot"><button class="k-btn ac" data-a="place" ${S.shop.paused ? 'disabled' : ''}>${L('Place order', 'ऑर्डर द्या')} · ${money(sub + fee)}</button></div>`;
};
ACT.payM = (el) => { S.pay = el.dataset.k; render(); };
ACT.callSwap = (el) => { S.callSwap = el.checked; };
ACT.place = () => {
  if (S.shop.paused) return toast(L('Shop is paused', 'दुकान बंद आहे'));
  const u = S.user, items = cartLines().map(({ p, s, q }) => { const kg = p.loose ? parseKg(s.l) : null; return { sid: s.id, n: p.n, l: s.l, p: s.p, q, loose: !!kg, kg0: kg ? kg * q : null, kg: kg ? kg * q : null, st: 'ok' }; });
  const o = { id: S.nextId++, cust: u.name, ph: u.ph, soc: u.soc === 'pin' ? 's1' : u.soc, wing: u.wing, flat: u.flat, items, status: 'PLACED', t: { PLACED: now() }, boy: null, pay: S.pay || 'cash', callSwap: S.callSwap !== false, edited: false };
  o.est = totals(o).total; S.orders.unshift(o); S.myOrder = o.id; S.cart = {}; S.ringing = true; S.otab = 'PLACED';
  S.view.customer = [{ n: 'home' }, { n: 'track', p: { id: o.id } }]; render(true);
  toast(L('Order placed! Switch to “Owner” to see it ring.', 'ऑर्डर झाली! “Owner” वर जाऊन पहा.'));
};

SCR.track = ({ id }) => {
  const o = S.orders.find((x) => x.id === id), t = totals(o), i0 = FLOW.indexOf(o.status), bad = ['REJECTED', 'CANCELLED'].includes(o.status);
  const steps = [['PLACED', 'Order placed', 'ऑर्डर दिली'], ['ACCEPTED', 'Shop accepted', 'दुकानाने स्वीकारली'], ['PACKED', 'Packed · final bill ready', 'पॅक · अंतिम बिल तयार'], ['OUT', 'Out for delivery', 'डिलिव्हरीसाठी निघाली'], ['DELIVERED', 'Delivered', 'पोहोचली']];
  return `<div class="scr">${topBar(L('Order', 'ऑर्डर') + ' #' + o.id, `<span class="tag ${STAG[o.status]}">${SLBL(o.status)}</span>`)}
  ${bad ? `<div class="k-card" style="background:var(--dgS);border-color:transparent"><b style="color:var(--dg)">${o.status === 'REJECTED' ? L('Sorry, the shop could not take this order', 'माफ करा, दुकान ही ऑर्डर घेऊ शकले नाही') : L('You cancelled this order', 'तुम्ही ऑर्डर रद्द केली')}</b></div>`
    : `<div class="tl">${steps.map(([k, en, mr], i) => `<div class="st ${i < i0 || o.status === 'DELIVERED' ? 'd' : i === i0 ? 'n' : ''}"><span class="dot"></span><span><b>${L(en, mr)}</b>${k === 'OUT' && o.boy && i <= i0 ? `<br><span class="mut sm">${esc(o.boy)} · ${L('on the way', 'येत आहे')}</span>` : ''}</span><span class="mut sm">${o.t[k] || ''}</span></div>`).join('')}</div>`}
  ${o.edited ? `<div class="k-card hl"><b>${L('Bill updated after weighing', 'वजनानंतर बिल बदलले')}</b><div class="k-row"><span class="mut">${L('Estimate', 'अंदाज')} <s>${money(est(o))}</s></span><b class="num">${L('Final', 'अंतिम')} ${money(t.total)}</b></div></div>` : ''}
  <div class="k-card"><b>${L('Items', 'माल')}</b>${o.items.map((i) => `<div class="k-row sm" ${i.st === 'removed' ? 'style="opacity:.5;text-decoration:line-through"' : ''}><span>${esc(i.n)} · ${i.loose ? fmtKg(i.kg) : esc(i.l) + ' × ' + i.q}${i.st === 'swapped' ? ` <span class="tag t-ac">${L('replaced', 'बदलले')}</span>` : ''}</span><span class="num">${money(lineTotal(i))}</span></div>`).join('')}
    <div class="k-row"><span class="mut">${L('Delivery', 'डिलिव्हरी')}</span><span>${t.fee ? money(t.fee) : L('FREE', 'मोफत')}</span></div><div class="k-row"><b>${['PLACED', 'ACCEPTED'].includes(o.status) ? L('Estimated total', 'अंदाजे एकूण') : L('To pay', 'भरायचे')}</b><b class="num">${money(t.total)}</b></div>
    <span class="mut sm">${o.pay === 'upi' ? L('Pay by UPI QR at the door', 'दारात UPI QR ने') : L('Pay cash at the door', 'दारात रोख')}</span></div>
  ${o.status === 'PLACED' ? `<button class="k-btn dg" data-a="cancel" data-id="${o.id}">${L('Cancel order', 'ऑर्डर रद्द करा')}</button>` : ''}
  ${o.status === 'DELIVERED' ? `<button class="k-btn gh" data-a="repeat" data-id="${o.id}">${L('Order these again', 'हे पुन्हा मागवा')}</button>` : ''}
  <span class="mut sm" style="text-align:center">${L('Demo tip: switch to Owner and Delivery to move this order along. This screen updates.', 'टीप: Owner आणि Delivery वर जाऊन ऑर्डर पुढे न्या.')}</span></div>`;
};
ACT.cancel = (el) => { const o = S.orders.find((x) => x.id === +el.dataset.id); o.status = 'CANCELLED'; o.t.CANCELLED = now(); S.ringing = S.ringing && S.orders.some((x) => x.status === 'PLACED' && !x.ack); toast(L('Order cancelled', 'ऑर्डर रद्द')); render(); };

SCR.myorders = () => {
  const mine = S.orders.filter((o) => o.ph === S.user.ph);
  return `<div class="scr"><h1>${L('My orders', 'माझ्या ऑर्डर')}</h1>
  ${lgrid(mine.map((o) => `<div class="k-card tap" data-go="track" data-p='{"id":${o.id}}'><div class="k-row"><b>#${o.id}</b><span class="tag ${STAG[o.status]}">${SLBL(o.status)}</span></div>
    <span class="mut sm">${o.items.map((i) => esc(i.n)).join(', ')}</span><div class="k-row"><b class="num">${money(totals(o).total)}</b><span class="mut sm">${o.t.PLACED}</span></div>
    ${o.status === 'DELIVERED' ? `<button class="k-btn s gh" data-a="repeat" data-id="${o.id}">↻ ${L('Repeat', 'पुन्हा')}</button>` : ''}</div>`))}</div>${cNav('myorders')}`;
};
