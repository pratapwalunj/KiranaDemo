// Owner screens: orders board, packing/bill edit, products, add product, starter shelf, zones, report, staff, settings.
const D0 = JSON.stringify(D);
ACT.reset = () => { Object.assign(D, JSON.parse(D0)); S = seed(); toast('Demo reset'); render(true); };
const oNav = (on) => navBar([['orders', 'list', 'Orders', 'ऑर्डर', S.orders.filter((o) => o.status === 'PLACED').length || ''], ['products', 'box', 'Products', 'माल'], ['report', 'chart', 'Report', 'हिशोब'], ['more', 'more', 'More', 'अधिक']], on);
const ord = (id) => S.orders.find((o) => o.id === +id);
const addrOf = (o) => `${soc(o.soc).n}, ${o.wing}-${o.flat}`;
const setSt = (o, st) => { o.status = st; o.t[st] = now(); };
const stillRinging = () => S.orders.some((o) => o.status === 'PLACED' && !o.ack);

SCR.orders = () => {
  const tabs = [['PLACED', 'New', 'नवीन'], ['ACCEPTED', 'Packing', 'पॅकिंग'], ['PACKED', 'Ready', 'तयार'], ['OUT', 'Out', 'रस्त्यावर'], ['DELIVERED', 'Done', 'पोहोचल्या']];
  const list = S.orders.filter((o) => o.status === S.otab), n = (st) => S.orders.filter((o) => o.status === st).length;
  const sales = S.salesToday + S.orders.filter((o) => o.status === 'DELIVERED' && o.dAt).reduce((a, o) => a + totals(o).total, 0);
  return `<div class="scr">
  <div class="k-row"><div class="k-col" style="gap:0"><h1 style="font-size:22px">${esc(S.shop.name)}</h1><span class="mut sm">${L('Today', 'आज')} · ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span></div><button class="chip" data-a="demoOrder">+ ${L('Test order', 'चाचणी ऑर्डर')}</button></div>
  <label class="k-card ${S.shop.paused ? '' : 'hl'}" style="flex-direction:row;align-items:center;cursor:pointer"><div class="k-col" style="flex:1;gap:0"><b>${S.shop.paused ? L('Online orders OFF', 'ऑनलाइन ऑर्डर बंद') : L('Online orders ON', 'ऑनलाइन ऑर्डर चालू')}</b><span class="mut sm">${S.shop.paused ? L('Paused: ', 'थांबवले: ') + S.shop.paused : L('Customers can order now', 'ग्राहक आता ऑर्डर करू शकतात')}</span></div><input type="checkbox" class="sw" data-c="pause" ${S.shop.paused ? '' : 'checked'} aria-label="Online orders"></label>
  ${S.ringing ? `<button class="k-card ring" data-a="ack" style="background:var(--acS);border-color:var(--ac);flex-direction:row;align-items:center"><span style="font-size:26px">🔔</span><b style="flex:1;text-align:left">${L('New order! Tap to stop the sound', 'नवीन ऑर्डर! आवाज बंद करा')}</b></button>` : ''}
  <div class="grid4" style="text-align:center">${[[n('PLACED'), 'New', 'नवीन'], [n('ACCEPTED') + n('PACKED') + n('OUT'), 'Active', 'चालू'], [S.deliveredToday + S.orders.filter((o) => o.dAt).length, 'Delivered', 'पोहोचल्या'], [money(sales), 'Sales', 'विक्री']].map(([v, en, mr]) => `<div class="k-card soft" style="padding:8px 4px;gap:0"><b class="num">${v}</b><span class="mut sm">${L(en, mr)}</span></div>`).join('')}</div>
  <div class="chips">${tabs.map(([k, en, mr]) => `<button class="chip ${S.otab === k ? 'on' : ''}" data-a="otab" data-k="${k}">${L(en, mr)} ${n(k)}</button>`).join('')}</div>
  ${list.length ? lgrid(list.map(ocard)) : `<div class="k-card soft" style="text-align:center"><span class="mut">${L('No orders here', 'इथे ऑर्डर नाहीत')}</span>${S.otab === 'PLACED' ? `<button class="k-btn s" data-a="demoOrder">${L('Make a test order', 'चाचणी ऑर्डर करा')}</button>` : ''}</div>`}
  </div>${oNav('orders')}`;
};
function ocard(o) {
  const t = totals(o), nw = o.status === 'PLACED';
  return `<div class="k-card ${nw ? 'hl' : 'tap'} ${nw && !o.ack && S.ringing ? 'ring' : ''}" ${nw ? '' : `data-go="order" data-p='{"id":${o.id}}'`}>
    <div class="k-row"><b>#${o.id} · ${esc(o.cust)}</b><span class="mut sm">${o.t[o.status] || o.t.PLACED}</span></div>
    <span class="sm">${esc(addrOf(o))}</span>
    <span class="mut sm">${o.items.length} ${L('items', 'वस्तू')}: ${o.items.map((i) => esc(i.n)).join(', ')}</span>
    <div class="k-row"><b class="num">${money(t.total)}</b><span class="tag ${o.pay === 'upi' ? 't-br' : 't-ac'}">${o.pay === 'upi' ? 'UPI QR' : L('Cash', 'रोख')}</span>${o.boy ? `<span class="tag t-wn">${esc(o.boy)}</span>` : ''}</div>
    ${nw ? `<div class="k-row"><button class="k-btn dg s" style="flex:1" data-a="reject" data-id="${o.id}">✗ ${L('Reject', 'नाकारा')}</button><button class="k-btn s" style="flex:2" data-a="accept" data-id="${o.id}">✓ ${L('Accept', 'स्वीकारा')}</button></div>` : ''}</div>`;
}
ACT.otab = (el) => { S.otab = el.dataset.k; render(true); };
ACT.ack = () => { S.orders.forEach((o) => { if (o.status === 'PLACED') o.ack = true; }); S.ringing = false; render(); };
ACT.pause = (el) => {
  if (el.checked) { S.shop.paused = false; toast(L('Online orders are ON', 'ऑनलाइन ऑर्डर चालू')); return render(); }
  el.checked = true;
  sheet(`<h2>${L('Stop online orders for…', 'ऑनलाइन ऑर्डर किती वेळ बंद?')}</h2>${[['30 min', '३० मिनिटे'], ['1 hour', '१ तास'], ['Until I turn on', 'मी चालू करेपर्यंत']].map(([en, mr]) => `<div class="opt" data-a="pauseFor" data-v="${L(en, mr)}">${L(en, mr)}</div>`).join('')}<span class="mut sm">${L('Customers will see “not taking orders right now”.', 'ग्राहकांना “सध्या ऑर्डर बंद” दिसेल.')}</span>`);
};
ACT.pauseFor = (el) => { S.shop.paused = el.dataset.v; S.sheet = null; toast(L('Online orders paused', 'ऑनलाइन ऑर्डर बंद')); render(); };
ACT.accept = (el) => { const o = ord(el.dataset.id); est(o); setSt(o, 'ACCEPTED'); o.ack = true; S.ringing = stillRinging() && S.ringing; S.otab = 'ACCEPTED'; go('order', { id: o.id }); toast(L('Accepted. Customer is informed.', 'स्वीकारली. ग्राहकाला कळवले.')); };
ACT.reject = (el) => sheet(`<h2>${L('Why reject?', 'का नाकारता?')}</h2>${[['Items not available', 'माल उपलब्ध नाही'], ['Too far / outside area', 'खूप लांब'], ['Shop closing now', 'दुकान बंद होत आहे']].map(([en, mr]) => `<div class="opt" data-a="rejectDo" data-id="${el.dataset.id}">${L(en, mr)}</div>`).join('')}`);
ACT.rejectDo = (el) => { const o = ord(el.dataset.id); setSt(o, 'REJECTED'); o.ack = true; S.ringing = stillRinging() && S.ringing; S.sheet = null; toast(L('Order rejected', 'ऑर्डर नाकारली')); render(); };

/* order detail + packing */
SCR.order = ({ id }) => {
  const o = ord(id), t = totals(o), e = est(o), pack = o.status === 'ACCEPTED';
  const boys = D.staff.filter((s) => s.on);
  return `<div class="scr">${topBar('#' + o.id, `<span class="tag ${STAG[o.status]}">${SLBL(o.status)}</span>`)}
  <div class="k-card soft"><b>${esc(o.cust)}</b><span class="sm">${esc(addrOf(o))}</span><div class="k-row"><span class="mut sm">📞 ${o.ph}</span>${o.callSwap ? `<span class="tag t-ac">${L('Call before replacing', 'बदलण्यापूर्वी फोन')}</span>` : ''}</div></div>
  ${pack ? `<b>${L('Packing list', 'पॅकिंग यादी')}</b><span class="mut sm">${L('Tick each item as you pack. Enter the real weight for loose items.', 'पॅक करताना टिक करा. सुट्या मालाचे खरे वजन टाका.')}</span>` : `<b>${L('Items', 'माल')}</b>`}
  ${o.items.map((i, k) => pack ? packRow(o, i, k) : `<div class="k-row sm" ${i.st === 'removed' ? 'style="opacity:.5;text-decoration:line-through"' : ''}><span>${esc(i.n)} · ${i.loose ? fmtKg(i.kg) : esc(i.l) + ' × ' + i.q}</span><b class="num">${money(lineTotal(i))}</b></div>`).join('')}
  <div class="k-card ${o.edited ? 'hl' : ''}"><div class="k-row"><span>${L('Estimate', 'अंदाज')}</span><span class="num">${money(e)}</span></div><div class="k-row"><span>${L('Delivery', 'डिलिव्हरी')}</span><span>${t.fee ? money(t.fee) : L('FREE', 'मोफत')}</span></div>
    <div class="k-row"><b>${L('Final bill', 'अंतिम बिल')}</b><b class="big num" style="font-size:26px">${money(t.total)}</b></div>${o.edited ? `<span class="mut sm">${L('Customer sees the updated bill live.', 'ग्राहकाला नवे बिल लगेच दिसते.')}</span>` : ''}</div>
  ${o.status === 'PACKED' ? `<b>${L('Send with', 'कोणाबरोबर पाठवायचे?')}</b>${boys.map((b) => `<div class="opt" data-a="assign" data-id="${o.id}" data-b="${esc(b.n)}"><span style="font-size:22px">🛵</span><div class="k-col" style="gap:0;flex:1"><b>${esc(b.n)}</b><span class="mut sm">${S.orders.filter((x) => x.boy === b.n && x.status === 'OUT').length} ${L('orders on hand', 'ऑर्डर हातात')}</span></div>›</div>`).join('')}` : ''}
  ${o.status === 'OUT' ? `<div class="k-card soft"><span>🛵 ${L('With', 'कडे')} <b>${esc(o.boy)}</b> · ${L('collect', 'घ्यायचे')} <b>${money(t.total)}</b> (${o.pay === 'upi' ? 'UPI' : L('cash', 'रोख')})</span></div>` : ''}
  ${o.status === 'DELIVERED' ? `<div class="k-card soft"><span>✓ ${L('Delivered', 'पोहोचली')} ${o.t.DELIVERED || ''} ${o.paid ? '· ' + (o.paid === 'upi' ? 'UPI' : L('cash', 'रोख')) + ' ' + L('received', 'मिळाले') : ''}</span></div>` : ''}
  </div>${pack ? `<div class="foot"><button class="k-btn" data-a="packed" data-id="${o.id}">✓ ${L('Packed · bill is final', 'पॅक झाली · बिल अंतिम')}</button></div>` : ''}`;
};
function packRow(o, i, k) {
  const off = i.st === 'removed';
  return `<div class="k-card" style="gap:8px;${off ? 'opacity:.55' : ''}"><div class="k-row"><label class="k-row" style="justify-content:flex-start;flex:1;cursor:pointer"><input type="checkbox" ${i.done ? 'checked' : ''} data-c="tick" data-o="${o.id}" data-k="${k}" style="width:24px;height:24px;accent-color:var(--br)" ${off ? 'disabled' : ''}>
    <span><b>${esc(i.n)}</b>${i.st === 'swapped' ? ` <span class="tag t-ac">${L('replaced', 'बदलले')}</span>` : ''}<br><span class="mut sm">${L('Ordered', 'मागवले')}: ${esc(i.l)} × ${i.q}</span></span></label><b class="num">${money(lineTotal(i))}</b></div>
    ${off ? `<button class="k-btn gh s" data-a="oundo" data-o="${o.id}" data-k="${k}">${L('Undo remove', 'परत घ्या')}</button>` : `<div class="k-row" style="justify-content:flex-start;flex-wrap:wrap">
      ${i.loose ? `<label class="k-row sm" style="gap:6px">${L('Weight', 'वजन')} <input class="in num" style="width:90px;min-height:40px" inputmode="decimal" value="${+i.kg.toFixed(3)}" data-c="wt" data-o="${o.id}" data-k="${k}"> kg</label>`
        : `<div class="qty" style="width:110px"><button data-a="oq" data-o="${o.id}" data-k="${k}" data-d="-1">−</button><b>${i.q}</b><button data-a="oq" data-o="${o.id}" data-k="${k}" data-d="1">+</button></div>`}
      <button class="chip" data-a="oswap" data-o="${o.id}" data-k="${k}">⇄ ${L('Replace', 'बदला')}</button><button class="chip" data-a="orm" data-o="${o.id}" data-k="${k}">✗ ${L('Remove', 'काढा')}</button></div>`}</div>`;
}
const oi = (el) => ord(el.dataset.o).items[+el.dataset.k];
const edited = (el) => { ord(el.dataset.o).edited = true; render(); };
ACT.tick = (el) => { oi(el).done = el.checked; };
ACT.wt = (el) => { const v = parseFloat(el.value); if (!(v > 0)) return toast(L('Enter weight in kg, e.g. 1.05', 'वजन kg मध्ये टाका, उदा. 1.05')); oi(el).kg = v; edited(el); toast(L('Bill updated', 'बिल बदलले')); };
ACT.oq = (el) => { const i = oi(el); i.q = Math.max(1, i.q + +el.dataset.d); edited(el); };
ACT.orm = (el) => { oi(el).st = 'removed'; edited(el); };
ACT.oundo = (el) => { oi(el).st = 'ok'; edited(el); };
ACT.oswap = (el) => {
  const i = oi(el), p = findSize(i.sid).p, alt = D.products.filter((x) => x.inShop && x.fam === p.fam && x.id !== p.id);
  const opts = (alt.length ? alt : D.products.filter((x) => x.inShop && x.c === p.c && x.id !== p.id).slice(0, 4)).flatMap((x) => x.sz.filter((s) => s.st).slice(0, 2).map((s) => ({ x, s })));
  sheet(`<h2>${L('Replace', 'बदला')} ${esc(i.n)} ${L('with', 'ऐवजी')}</h2>${i.callSwap !== false && ord(el.dataset.o).callSwap ? `<span class="tag t-ac">📞 ${L('Customer asked for a call first', 'ग्राहकाला आधी फोन करा')}</span>` : ''}
    ${opts.map(({ x, s }) => `<div class="opt" data-a="swapDo" data-o="${el.dataset.o}" data-k="${el.dataset.k}" data-s="${s.id}">${tile(x, 'width:44px;height:44px;font-size:11px;flex:none')}<span style="flex:1">${esc(x.n)} · ${esc(s.l)}</span><b>${money(s.p)}</b></div>`).join('')}`);
};
ACT.swapDo = (el) => { const i = oi(el), { p, s } = findSize(el.dataset.s), kg = p.loose ? parseKg(s.l) : null; Object.assign(i, { sid: s.id, n: p.n, l: s.l, p: s.p, loose: !!kg, kg0: kg ? kg * i.q : null, kg: kg ? kg * i.q : null, st: 'swapped' }); S.sheet = null; edited(el); };
ACT.packed = (el) => { const o = ord(el.dataset.id); if (o.items.some((i) => i.st !== 'removed' && !i.done)) toast(L('Packed (some items were not ticked)', 'पॅक (काही टिक राहिले)')); setSt(o, 'PACKED'); S.otab = 'PACKED'; render(true); };
ACT.assign = (el) => { const o = ord(el.dataset.id); o.boy = el.dataset.b; setSt(o, 'OUT'); S.otab = 'OUT'; toast(L('Sent with ' + o.boy, o.boy + ' बरोबर पाठवली')); back(); };

/* products */
SCR.products = () => `<div class="scr"><div class="k-row"><h1 style="font-size:22px">${L('Products', 'माल')}</h1><button class="k-btn ac s" data-go="addprod">+ ${L('Add product', 'माल जोडा')}</button></div>
  <button class="k-card soft tap" data-go="starter" style="flex-direction:row;align-items:center"><span style="font-size:26px">🧺</span><div class="k-col" style="flex:1;gap:0"><b>${L('Starter shelf', 'तयार यादी')}</b><span class="mut sm">${L('Tap “I have it” for common items. No typing.', 'नेहमीचा माल: फक्त “आहे” दाबा.')}</span></div>›</button>
  <label class="search">${ic('search')}<input data-i="pq" value="${esc(S.pq)}" placeholder="${L('Find product', 'माल शोधा')}"></label>
  <div class="chips"><button class="chip ${S.ptab === 'all' ? 'on' : ''}" data-a="ptab" data-k="all">${L('All', 'सर्व')}</button><button class="chip ${S.ptab === 'out' ? 'on' : ''}" data-a="ptab" data-k="out">${L('Out of stock', 'संपलेला')}</button>${D.cats.map((c) => `<button class="chip ${S.ptab === c.id ? 'on' : ''}" data-a="ptab" data-k="${c.id}">${L(c.en, c.mr)}</button>`).join('')}</div>
  <div id="plist">${plist()}</div></div>${oNav('products')}`;
function plist() {
  const a = D.products.filter((p) => p.inShop && matches(p, S.pq) && (S.ptab === 'all' || (S.ptab === 'out' ? p.sz.some((s) => !s.st) : p.c === S.ptab)));
  return a.length ? lgrid(a.slice(0, 30).map((p) => `<div class="k-card" style="gap:8px"><div class="k-row" style="justify-content:flex-start">${tile(p, 'width:44px;height:44px;font-size:11px;flex:none')}<div class="k-col" style="gap:0"><b class="sm">${esc(p.n)}</b><span class="mut sm">${esc(p.mr)}${p.loose ? ' · ' + L('loose', 'सुटे') : ''}</span></div></div>
    ${p.sz.map((s) => `<div class="k-row"><span class="sm" style="width:84px">${esc(s.l)}</span><label class="k-row sm" style="gap:4px">₹<input class="in num" style="width:76px;min-height:38px" inputmode="numeric" value="${s.p}" data-c="price" data-s="${s.id}" aria-label="Price"></label><input type="checkbox" class="sw" ${s.st ? 'checked' : ''} data-c="stock" data-s="${s.id}" aria-label="In stock"></div>`).join('')}</div>`))
    : `<span class="mut">${L('No products', 'माल नाही')}</span>`;
}
ACT.pq = (el) => { S.pq = el.value; $('#plist').innerHTML = plist(); };
ACT.ptab = (el) => { S.ptab = el.dataset.k; render(); };
ACT.price = (el) => { const v = parseInt(el.value, 10); if (!(v > 0)) return toast(L('Enter a price', 'किंमत टाका')); findSize(el.dataset.s).s.p = v; toast(L('Price saved', 'किंमत जतन')); };
ACT.stock = (el) => { const f = findSize(el.dataset.s); f.s.st = el.checked; toast(el.checked ? L('In stock', 'उपलब्ध') : L('Marked out of stock', 'संपले म्हणून ठेवले')); };

/* add product: photo / barcode → match → confirm sizes → save */
SCR.addprod = () => {
  const a = S.add || (S.add = { step: 'start' });
  const head = topBar(L('Add product', 'माल जोडा'));
  if (a.step === 'start') return `<div class="scr">${head}
    <label class="k-card tap hl" style="align-items:center;padding:22px;text-align:center"><span style="font-size:40px">📷</span><b style="font-size:19px">${L('Take photo of the pack', 'पाकिटाचा फोटो काढा')}</b><span class="mut sm">${L('We will find the name, sizes and MRP', 'नाव, आकार, MRP आपोआप येईल')}</span><input type="file" accept="image/*" capture="environment" data-c="photo" hidden></label>
    <button class="k-card tap" data-a="scan" style="align-items:center;text-align:center"><span style="font-size:30px">▥</span><b>${L('Scan barcode', 'बारकोड स्कॅन')}</b><span class="mut sm">${L('Demo picks a sample product', 'डेमो: नमुना माल')}</span></button>
    <button class="k-btn gh" data-a="addNew">✎ ${L('Type it myself', 'स्वतः लिहा')}</button></div>`;
  if (a.step === 'reading') return `<div class="scr">${head}${a.img ? `<img class="photo" src="${a.img}" alt="">` : ''}<div class="hero"><div class="spin"></div><b>${L('Reading the pack…', 'पाकीट वाचत आहे…')}</b></div></div>`;
  if (a.step === 'match') return `<div class="scr">${head}${a.img ? `<img class="photo" src="${a.img}" alt="" style="aspect-ratio:16/9">` : ''}<h2>${L('Is this it?', 'हाच आहे का?')}</h2>
    ${a.cands.map((id) => { const p = prod(id); return `<div class="opt" data-a="pick" data-id="${id}">${tile(p, 'width:56px;height:56px;font-size:12px;flex:none')}<div class="k-col" style="gap:0;flex:1"><b>${esc(p.n)}</b><span class="mut sm">${esc(p.mr)} · ${L(cat(p.c).en, cat(p.c).mr)}</span></div><b style="color:var(--br)">${L('Yes', 'हो')}</b></div>`; }).join('')}
    <button class="k-btn gh" data-a="addNew">${L('None of these, create new', 'यातील नाही, नवीन बनवा')}</button></div>`;
  if (a.step === 'confirm') { const p = prod(a.id); return `<div class="scr">${head}
    <div class="k-row" style="justify-content:flex-start">${a.img ? `<img src="${a.img}" alt="" style="width:72px;height:72px;object-fit:cover;border-radius:12px">` : tile(p, 'width:72px;height:72px;font-size:14px;flex:none')}<div class="k-col" style="gap:0"><b style="font-size:18px">${esc(p.n)}</b><span class="mut sm">${esc(p.mr)} · ${esc(p.hi)}</span><span class="tag t-br" style="align-self:flex-start">${L(cat(p.c).en, cat(p.c).mr)}</span></div></div>
    <b>${L('Which sizes do you sell?', 'कोणते आकार विकता?')}</b><span class="mut sm">${L('Price is filled from MRP. Change it if you sell lower.', 'MRP भरली आहे. कमी विकत असाल तर बदला.')}</span>
    ${p.sz.map((s, k) => `<div class="opt ${a.on[k] ? 'on' : ''}"><input type="checkbox" ${a.on[k] ? 'checked' : ''} data-c="szOn" data-k="${k}" style="width:24px;height:24px;accent-color:var(--br)" aria-label="${esc(s.l)}"><b style="flex:1">${esc(s.l)}</b><span class="mut sm">MRP ${money(s.m)}</span><input class="in num" style="width:80px;min-height:40px" inputmode="numeric" value="${a.pr[k]}" data-c="szPr" data-k="${k}" aria-label="Price"></div>`).join('')}
    <span class="mut sm">${L('Search words added', 'शोध शब्द')}: ${esc(p.al)}</span></div><div class="foot"><button class="k-btn" data-a="saveP">✓ ${L('Save', 'जतन करा')}</button></div>`; }
  return newForm(a, head);
};
function newForm(a, head) {
  return `<div class="scr">${head}
  <label class="f">${L('Product name', 'मालाचे नाव')}<input class="in" data-i="nfName" value="${esc(a.name || '')}" placeholder="${L('e.g. Kulith (horse gram)', 'उदा. कुळीथ')}"></label>
  <b class="sm">${L('Category', 'विभाग')}</b><div class="grid4">${D.cats.slice(0, 12).map((c) => `<button class="cat" data-a="nfCat" data-c="${c.id}" style="${a.c === c.id ? 'outline:3px solid var(--br);border-radius:12px' : ''}"><div class="tile" style="--h:${c.h};font-size:13px">${esc(c.mr.split(/[ -]/)[0])}</div>${L(c.en, c.mr)}</button>`).join('')}</div>
  <div class="pill"><button class="${a.loose ? 'on' : ''}" data-a="nfLoose" data-v="1">⚖️ ${L('Loose (by weight)', 'सुटे (वजनावर)')}</button><button class="${a.loose ? '' : 'on'}" data-a="nfLoose" data-v="">📦 ${L('Packet', 'पाकीट')}</button></div>
  <b class="sm">${L('Sizes and price', 'आकार आणि किंमत')}</b>
  ${[0, 1, 2].map((k) => `<div class="k-row"><input class="in" style="flex:1" data-i="nfSz" data-k="${k}" value="${esc(a.sz[k].l)}" placeholder="${['250 g', '500 g', '1 kg'][k]}"><label class="k-row sm" style="gap:4px">₹<input class="in num" style="width:84px" inputmode="numeric" data-i="nfPr" data-k="${k}" value="${a.sz[k].p}"></label></div>`).join('')}
  <label class="f">${L('Local names (helps search)', 'स्थानिक नावे (शोधासाठी)')}<input class="in" data-i="nfAl" value="${esc(a.al || '')}" placeholder="kulith hulga"></label></div>
  <div class="foot"><button class="k-btn" data-a="saveNew">✓ ${L('Save', 'जतन करा')}</button></div>`;
}
const startRead = (img) => {
  const pool = D.products.filter((p) => !p.inShop); const i = (S.nextId + (img ? 1 : 0)) % Math.max(1, pool.length - 2);
  S.add = { step: 'reading', img, cands: pool.slice(i, i + 3).map((p) => p.id) }; render(true);
  setTimeout(() => { if (S.add && S.add.step === 'reading') { S.add.step = S.add.cands.length ? 'match' : 'new'; if (!S.add.cands.length) Object.assign(S.add, { sz: [{ l: '', p: '' }, { l: '', p: '' }, { l: '', p: '' }] }); render(true); } }, 1400);
};
ACT.photo = (el) => { const f = el.files && el.files[0]; if (f) startRead(URL.createObjectURL(f)); };
ACT.scan = () => startRead(null);
ACT.pick = (el) => { const p = prod(el.dataset.id); Object.assign(S.add, { step: 'confirm', id: p.id, on: p.sz.map(() => true), pr: p.sz.map((s) => s.m) }); render(true); };
ACT.szOn = (el) => { S.add.on[+el.dataset.k] = el.checked; render(); };
ACT.szPr = (el) => { S.add.pr[+el.dataset.k] = parseInt(el.value, 10) || 0; };
ACT.saveP = () => {
  const a = S.add, p = prod(a.id); if (!a.on.some(Boolean)) return toast(L('Pick at least one size', 'किमान एक आकार निवडा'));
  p.sz = p.sz.map((s, k) => ({ ...s, p: a.pr[k] || s.m, st: true })).filter((s, k) => a.on[k]); p.inShop = true; if (a.img) p.img = a.img; S.add = null; S.pq = ''; S.ptab = 'all';
  tab('products'); toast(L(p.n + ' added to your shop', p.mr + ' दुकानात जोडला'));
};
ACT.addNew = () => { S.add = { step: 'new', c: 'dal', loose: true, sz: [{ l: '500 g', p: '' }, { l: '1 kg', p: '' }, { l: '', p: '' }], img: S.add && S.add.img }; render(true); };
ACT.nfName = (el) => { S.add.name = el.value; }; ACT.nfAl = (el) => { S.add.al = el.value; };
ACT.nfSz = (el) => { S.add.sz[+el.dataset.k].l = el.value; }; ACT.nfPr = (el) => { S.add.sz[+el.dataset.k].p = el.value; };
ACT.nfCat = (el) => { S.add.c = el.dataset.c; render(); };
ACT.nfLoose = (el) => { S.add.loose = !!el.dataset.v; render(); };
ACT.saveNew = () => {
  const a = S.add, sz = a.sz.filter((s) => s.l.trim() && +s.p > 0);
  if (!(a.name || '').trim()) return toast(L('Type the product name', 'मालाचे नाव लिहा'));
  if (!sz.length) return toast(L('Add at least one size with price', 'किमान एक आकार व किंमत टाका'));
  const id = 'new' + Date.now(), c = cat(a.c);
  D.products.unshift({ id, fam: a.name, n: a.name, b: '', c: a.c, loose: a.loose, hi: a.name, mr: a.name, al: a.al || '', h: c.h, tl: a.name.slice(0, 8), inShop: true, pop: 99, bc: '', img: a.img, sz: sz.map((s, k) => ({ l: s.l, p: +s.p, m: +s.p, st: true, id: id + '-' + k })) });
  S.add = null; S.pq = ''; S.ptab = 'all'; tab('products'); toast(L('Saved. Customers can see it now.', 'जतन झाले. ग्राहकांना दिसेल.'));
};

/* starter shelf */
SCR.starter = () => {
  const pool = D.products.filter((p) => !p.inShop && !p.skip), done = D.products.filter((p) => p.fromStarter).length;
  if (!pool.length) return `<div class="scr">${topBar(L('Starter shelf', 'तयार यादी'))}<div class="hero"><span style="font-size:44px">🎉</span><h2>${L('All done', 'झाले')}</h2><span class="mut">${done} ${L('items added to your shop', 'वस्तू दुकानात जोडल्या')}</span><button class="k-btn s" data-tab="products">${L('See products', 'माल पहा')}</button></div></div>`;
  const p = pool[0];
  return `<div class="scr">${topBar(L('Starter shelf', 'तयार यादी'), `<span class="mut sm">${done} ✓ · ${pool.length} ${L('left', 'बाकी')}</span>`)}
  <span class="mut sm" style="text-align:center">${L('Do you keep this in your shop?', 'हा माल तुमच्या दुकानात आहे का?')}</span>
  <div class="swipe">${tile(p)}<h2>${esc(p.mr)}</h2><b>${esc(p.n)}</b><span class="mut sm">${p.sz.map((s) => esc(s.l) + ' ' + money(s.p)).join(' · ')}</span></div>
  <div class="k-row"><button class="k-btn dg" style="flex:1;min-height:64px;font-size:20px" data-a="stNo" data-id="${p.id}">✗ ${L('No', 'नाही')}</button><button class="k-btn" style="flex:1;min-height:64px;font-size:20px" data-a="stYes" data-id="${p.id}">✓ ${L('I have it', 'आहे')}</button></div>
  <span class="mut sm" style="text-align:center">${L('Prices are the usual MRP. Change later in Products.', 'किंमत नेहमीची MRP. नंतर बदलू शकता.')}</span></div>`;
};
ACT.stYes = (el) => { const p = prod(el.dataset.id); p.inShop = true; p.fromStarter = true; render(); };
ACT.stNo = (el) => { prod(el.dataset.id).skip = true; render(); };

/* more: zones, staff, settings, report */
SCR.more = () => `<div class="scr"><h1>${L('More', 'अधिक')}</h1>${[['zones', '📍', 'Delivery area', 'डिलिव्हरी क्षेत्र', 'Societies, wings, radius, minimum order', 'सोसायटी, विंग, अंतर'], ['staff', '🛵', 'Delivery staff', 'डिलिव्हरी मुले', 'Who is on duty today', 'आज कोण कामावर'], ['starter', '🧺', 'Starter shelf', 'तयार यादी', 'Add common items fast', 'नेहमीचा माल पटकन'], ['settings', '⚙️', 'Shop settings', 'दुकान सेटिंग', 'Name, hours, UPI ID', 'नाव, वेळ, UPI']]
  .map(([n, e, en, mr, d, dm]) => `<button class="k-card tap" data-go="${n}" style="flex-direction:row;align-items:center"><span style="font-size:26px">${e}</span><div class="k-col" style="flex:1;gap:0"><b>${L(en, mr)}</b><span class="mut sm">${L(d, dm)}</span></div>›</button>`).join('')}</div>${oNav('more')}`;
SCR.zones = () => `<div class="scr">${topBar(L('Delivery area', 'डिलिव्हरी क्षेत्र'))}
  <div class="map"><div class="r"></div><span class="p" style="left:31%;top:44%;background:var(--br);color:var(--brI)">${L('Shop', 'दुकान')}</span>${D.societies.map((s, i) => `<span class="p" style="left:${[42, 18, 56, 70][i]}%;top:${[18, 68, 62, 30][i]}%;background:${s.on ? 'var(--acS)' : 'var(--line)'}">${esc(s.n.split(' ')[0])}</span>`).join('')}</div>
  <b>${L('Societies', 'सोसायट्या')}</b>
  ${D.societies.map((s) => `<div class="k-card"><div class="k-row"><div class="k-col" style="gap:0"><b>${esc(s.n)}</b><span class="mut sm">${s.km} km · ${s.cust} ${L('customers', 'ग्राहक')}</span></div><input type="checkbox" class="sw" ${s.on ? 'checked' : ''} data-c="socOn" data-id="${s.id}" aria-label="Deliver here"></div><div class="chips">${s.wings.map((w) => `<span class="chip">${esc(w)}</span>`).join('')}<button class="chip" data-a="addWing" data-id="${s.id}">+ ${L('Wing', 'विंग')}</button></div></div>`).join('')}
  <div class="grid2">${[['radius', 'Pin radius (km)', 'अंतर (km)'], ['min', 'Minimum order ₹', 'किमान ऑर्डर ₹'], ['fee', 'Delivery fee ₹', 'डिलिव्हरी ₹'], ['free', 'Free above ₹', 'मोफत ₹ वर']].map(([k, en, mr]) => `<label class="f">${L(en, mr)}<input class="in num" inputmode="numeric" value="${S.shop[k]}" data-c="shopNum" data-k="${k}"></label>`).join('')}</div></div>`;
ACT.socOn = (el) => { soc(el.dataset.id).on = el.checked; toast(el.checked ? L('Delivering here now', 'इथे डिलिव्हरी चालू') : L('Stopped delivering here', 'इथे डिलिव्हरी बंद')); render(); };
ACT.addWing = (el) => { const s = soc(el.dataset.id); s.wings.push(String.fromCharCode(65 + s.wings.length)); render(); };
ACT.shopNum = (el) => { const v = parseFloat(el.value); if (v >= 0) { S.shop[el.dataset.k] = v; toast(L('Saved', 'जतन')); } };
SCR.staff = () => `<div class="scr">${topBar(L('Delivery staff', 'डिलिव्हरी मुले'))}
  ${D.staff.map((b, i) => `<div class="k-card" style="flex-direction:row;align-items:center"><span style="font-size:26px">🛵</span><div class="k-col" style="flex:1;gap:0"><b>${esc(b.n)}</b><span class="mut sm">${b.ph} · ${b.on ? L('On duty', 'कामावर') : L('Off today', 'आज सुट्टी')}</span></div><input type="checkbox" class="sw" ${b.on ? 'checked' : ''} data-c="duty" data-k="${i}" aria-label="On duty"></div>`).join('')}
  <label class="f">${L('Add delivery person', 'नवीन व्यक्ती')}<input class="in" id="nb" placeholder="${L('Name', 'नाव')}"></label><button class="k-btn gh" data-a="addBoy">+ ${L('Add', 'जोडा')}</button>
  <span class="mut sm">${L('They log in with their own phone number and see only their deliveries.', 'ते स्वतःच्या नंबरने लॉगिन करतात, फक्त त्यांच्या डिलिव्हरी दिसतात.')}</span></div>`;
ACT.duty = (el) => { D.staff[+el.dataset.k].on = el.checked; render(); };
ACT.addBoy = () => { const v = $('#nb').value.trim(); if (!v) return toast(L('Type a name', 'नाव लिहा')); D.staff.push({ n: v, ph: '90000 00000', on: true }); render(); };
SCR.settings = () => `<div class="scr">${topBar(L('Shop settings', 'दुकान सेटिंग'))}
  <label class="f">${L('Shop name', 'दुकानाचे नाव')}<input class="in" value="${esc(S.shop.name)}" data-c="shopTxt" data-k="name"></label>
  <div class="grid2"><label class="f">${L('Opens', 'उघडते')}<input class="in" value="${S.shop.open}" data-c="shopTxt" data-k="open"></label><label class="f">${L('Closes', 'बंद')}<input class="in" value="${S.shop.close}" data-c="shopTxt" data-k="close"></label></div>
  <label class="f">${L('UPI ID (for the QR at the door)', 'UPI ID (दारातील QR साठी)')}<input class="in" value="${esc(S.shop.upi)}" data-c="shopTxt" data-k="upi"></label>
  <span class="mut sm">${L('The shop name shows on every customer screen.', 'दुकानाचे नाव ग्राहकांना सगळीकडे दिसते.')}</span></div>`;
ACT.shopTxt = (el) => { if (el.value.trim()) { S.shop[el.dataset.k] = el.value.trim(); toast(L('Saved', 'जतन')); } };

SCR.report = () => {
  const dl = S.orders.filter((o) => o.status === 'DELIVERED' && o.dAt), sum = (a) => a.reduce((x, o) => x + totals(o).total, 0);
  const cash = 5260 + sum(dl.filter((o) => o.paid !== 'upi')), upi = 3160 + sum(dl.filter((o) => o.paid === 'upi')), out = S.orders.filter((o) => o.status === 'OUT');
  const bySoc = D.societies.map((s) => [s.n, { s1: 6, s2: 3, s3: 2, s4: 0 }[s.id] + S.orders.filter((o) => o.soc === s.id && o.dAt).length]), mx = Math.max(...bySoc.map((x) => x[1]), 1);
  const low = D.products.filter((p) => p.inShop).flatMap((p) => p.sz.filter((s) => !s.st).map((s) => p.n + ' ' + s.l));
  const staffCash = D.staff.filter((b) => b.on).map((b) => [b.n, ({ 'Ramesh Pawar': 792, 'Suresh Gaikwad': 448 }[b.n] || 0) + sum(dl.filter((o) => o.boy === b.n && o.paid !== 'upi'))]);
  return `<div class="scr"><h1>${L('Today’s hisab', 'आजचा हिशोब')}</h1>
  <div class="k-card hl"><span class="mut">${L('Sales today', 'आजची विक्री')}</span><span class="big num">${money(cash + upi)}</span><span class="mut sm">${S.deliveredToday + dl.length} ${L('orders delivered', 'ऑर्डर पोहोचल्या')}</span></div>
  <div class="grid2"><div class="k-card soft"><span class="mut sm">💵 ${L('Cash', 'रोख')}</span><b class="num">${money(cash)}</b></div><div class="k-card soft"><span class="mut sm">📱 UPI</span><b class="num">${money(upi)}</b></div></div>
  <div class="k-card"><b>${L('To collect (on the road)', 'येणे बाकी (रस्त्यावर)')}</b>${out.length ? out.map((o) => `<div class="k-row sm"><span>#${o.id} · ${esc(o.boy)}</span><b class="num">${money(totals(o).total)}</b></div>`).join('') : `<span class="mut sm">${L('Nothing pending', 'काही बाकी नाही')}</span>`}</div>
  <div class="k-card"><b>${L('Cash with delivery staff', 'मुलांकडील रोख')}</b>${staffCash.map(([n, v]) => `<div class="k-row sm"><span>${esc(n)}</span><b class="num">${money(v)}</b></div>`).join('')}</div>
  <div class="k-card"><b>${L('Orders by society', 'सोसायटीनुसार ऑर्डर')}</b><div class="bars">${bySoc.map(([n, v]) => `<div class="barrow"><span class="sm">${esc(n.split(' ').slice(0, 2).join(' '))}</span><i style="width:${(v / mx) * 100}%"></i><b class="num">${v}</b></div>`).join('')}</div></div>
  <div class="k-card"><b>${L('Out of stock', 'संपलेला माल')}</b>${low.length ? low.map((x) => `<span class="sm">• ${esc(x)}</span>`).join('') : `<span class="mut sm">${L('All in stock', 'सर्व उपलब्ध')}</span>`}<button class="k-btn gh s" data-tab="products">${L('Update stock', 'स्टॉक बदला')}</button></div></div>${oNav('report')}`;
};
