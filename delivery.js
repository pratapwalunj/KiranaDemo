// Delivery screens: my deliveries grouped by society/wing, detail with UPI QR, delivered list.
const ME = 'Ramesh Pawar';
const dNav = (on) => navBar([['dlist', 'bike', 'To deliver', 'द्यायच्या', S.orders.filter((o) => o.status === 'OUT' && o.boy === ME).length || ''], ['ddone', 'list', 'Done', 'झाल्या']], on);
const mapsUrl = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q + ', Pune');

SCR.dlist = () => {
  const mine = S.orders.filter((o) => o.status === 'OUT' && o.boy === ME), collect = mine.reduce((a, o) => a + totals(o).total, 0);
  const groups = {}; mine.forEach((o) => { const k = o.soc + '|' + o.wing; (groups[k] = groups[k] || []).push(o); });
  return `<div class="scr"><div class="k-col" style="gap:0"><span class="mut sm">${L('Namaste', 'नमस्कार')}</span><h1 style="font-size:22px">${esc(ME)}</h1></div>
  <div class="grid2"><div class="k-card soft"><span class="mut sm">${L('To deliver', 'द्यायच्या')}</span><b class="big num">${mine.length}</b></div><div class="k-card soft"><span class="mut sm">${L('To collect', 'घ्यायचे')}</span><b class="big num" style="font-size:26px">${money(collect)}</b></div></div>
  ${mine.length ? `<a class="k-btn gh" style="display:grid;place-items:center;text-decoration:none" href="${mapsUrl(soc(mine[0].soc).n)}" target="_blank" rel="noopener">🗺️ ${L('Open route in Maps', 'नकाशात मार्ग पहा')}</a>` : `<div class="k-card soft" style="text-align:center"><b>${L('No deliveries right now', 'सध्या डिलिव्हरी नाही')}</b><span class="mut sm">${L('The owner sends orders to you after packing. Try it from the Owner view.', 'पॅकिंगनंतर मालक ऑर्डर पाठवतात.')}</span></div>`}
  ${Object.entries(groups).map(([k, os]) => { const [sid, w] = k.split('|'); return `<div class="k-col"><div class="k-row"><b>📍 ${esc(soc(sid).n)} · ${L('Wing', 'विंग')} ${esc(w)}</b><span class="tag t-br">${os.length}</span></div>
    ${lgrid(os.map((o) => `<div class="k-card tap" data-go="ddet" data-p='{"id":${o.id}}'><div class="k-row"><b style="font-size:20px">${L('Flat', 'फ्लॅट')} ${esc(o.flat)}</b><b class="num">${money(totals(o).total)}</b></div><div class="k-row"><span class="sm">${esc(o.cust)} · ${o.items.filter((i) => i.st !== 'removed').length} ${L('items', 'वस्तू')}</span><span class="tag ${o.pay === 'upi' ? 't-br' : 't-ac'}">${o.pay === 'upi' ? 'UPI' : L('Cash', 'रोख')}</span></div>${o.note ? `<span class="tag t-wn">${esc(o.note)}</span>` : ''}</div>`))}</div>`; }).join('')}
  </div>${dNav('dlist')}`;
};

function qrSvg(text) {
  const n = 25; let h = 0; for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => ((h = (h * 1103515245 + 12345) >>> 0) >>> 16) & 1;
  const fin = (x, y) => [[0, 0], [n - 7, 0], [0, n - 7]].some(([a, b]) => x >= a && x < a + 7 && y >= b && y < b + 7);
  const finOn = (x, y) => { for (const [a, b] of [[0, 0], [n - 7, 0], [0, n - 7]]) { const dx = x - a, dy = y - b; if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx > 1 && dx < 5 && dy > 1 && dy < 5); } return false; };
  let r = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (fin(x, y) ? finOn(x, y) : rnd()) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" width="200" height="200" role="img" aria-label="Sample UPI QR (demo only)" style="background:#fff;border-radius:12px" shape-rendering="crispEdges"><g fill="#111">${r}</g></svg>`;
}

SCR.ddet = ({ id }) => {
  const o = S.orders.find((x) => x.id === id), t = totals(o);
  if (o.status !== 'OUT') return `<div class="scr">${topBar('#' + o.id)}<div class="hero"><span style="font-size:44px">✓</span><h2>${SLBL(o.status)}</h2><button class="k-btn s" data-tab="dlist">${L('Back to list', 'यादीकडे')}</button></div></div>`;
  const upi = S.dpay === 'upi', uri = `upi://pay?pa=${S.shop.upi}&pn=${encodeURIComponent(S.shop.name)}&am=${t.total}&tn=Order%20${o.id}`;
  return `<div class="scr">${topBar(L('Flat', 'फ्लॅट') + ' ' + esc(o.flat))}
  <div class="k-card hl"><b style="font-size:18px">${esc(soc(o.soc).n)}, ${L('Wing', 'विंग')} ${esc(o.wing)}, ${L('Flat', 'फ्लॅट')} ${esc(o.flat)}</b><span>${esc(o.cust)}</span>
    <div class="k-row"><span class="k-btn gh s" style="display:grid;place-items:center">📞 ${o.ph}</span><a class="k-btn gh s" style="display:grid;place-items:center;text-decoration:none" href="${mapsUrl(soc(o.soc).n)}" target="_blank" rel="noopener">🗺️ ${L('Map', 'नकाशा')}</a></div></div>
  <div class="k-card"><b>${L('Hand over', 'द्यायचा माल')}</b>${o.items.filter((i) => i.st !== 'removed').map((i) => `<div class="k-row sm"><span>${esc(i.n)}</span><span>${i.loose ? fmtKg(i.kg) : esc(i.l) + ' × ' + i.q}</span></div>`).join('')}</div>
  <div class="k-card soft" style="align-items:center;text-align:center"><span class="mut">${L('Collect', 'घ्यायचे')}</span><span class="big num">${money(t.total)}</span></div>
  <div class="pill"><button class="${upi ? '' : 'on'}" data-a="dpay" data-k="cash">💵 ${L('Cash', 'रोख')}</button><button class="${upi ? 'on' : ''}" data-a="dpay" data-k="upi">📱 ${L('Show UPI QR', 'UPI QR दाखवा')}</button></div>
  ${upi ? `<div class="k-col" style="align-items:center;text-align:center">${qrSvg(uri)}<span class="tag t-wn">${L('Demo QR · not payable', 'डेमो QR · पैसे जात नाहीत')}</span><span class="mut sm">${esc(S.shop.upi)} · ${money(t.total)}</span></div>` : ''}
  <label class="opt ${o.got ? 'on' : ''}"><input type="checkbox" class="sw" ${o.got ? 'checked' : ''} data-c="got" data-id="${o.id}"><b>${upi ? L('UPI payment received', 'UPI पैसे मिळाले') : L('Cash collected', 'रोख मिळाले')} · ${money(t.total)}</b></label></div>
  <div class="foot"><div class="k-row"><button class="k-btn dg" style="flex:1" data-a="nothome" data-id="${o.id}">${L('Not home', 'घरी नाही')}</button><button class="k-btn" style="flex:2" data-a="delivered" data-id="${o.id}" ${o.got ? '' : 'disabled'}>✓ ${L('Mark delivered', 'पोहोचली')}</button></div></div>`;
};
ACT.dpay = (el) => { S.dpay = el.dataset.k; render(); };
ACT.got = (el) => { S.orders.find((x) => x.id === +el.dataset.id).got = el.checked; render(); };
ACT.delivered = (el) => {
  const o = S.orders.find((x) => x.id === +el.dataset.id); o.status = 'DELIVERED'; o.t.DELIVERED = now(); o.dAt = now(); o.paid = S.dpay; S.dpay = 'cash';
  toast(L('Delivered. Owner and customer are updated.', 'पोहोचली. मालक व ग्राहकाला कळवले.')); tab('dlist');
};
ACT.nothome = (el) => sheet(`<h2>${L('What happened?', 'काय झाले?')}</h2>${[['Door locked, will come back', 'दार बंद, परत येईन'], ['Customer not answering call', 'फोन उचलत नाही'], ['Customer asked to come later', 'नंतर या म्हणाले']].map(([en, mr]) => `<div class="opt" data-a="noteDo" data-id="${el.dataset.id}" data-v="${L(en, mr)}">${L(en, mr)}</div>`).join('')}`);
ACT.noteDo = (el) => { S.orders.find((x) => x.id === +el.dataset.id).note = el.dataset.v; S.sheet = null; toast(L('Owner informed', 'मालकाला कळवले')); tab('dlist'); };

SCR.ddone = () => {
  const d = S.orders.filter((o) => o.dAt && o.boy === ME), cash = d.filter((o) => o.paid !== 'upi').reduce((a, o) => a + totals(o).total, 0);
  return `<div class="scr"><h1>${L('Delivered today', 'आज दिलेल्या')}</h1>
  <div class="grid2"><div class="k-card soft"><span class="mut sm">${L('Orders', 'ऑर्डर')}</span><b class="big num">${6 + d.length}</b></div><div class="k-card soft"><span class="mut sm">${L('Cash with me', 'माझ्याकडील रोख')}</span><b class="big num" style="font-size:26px">${money(792 + cash)}</b></div></div>
  ${lgrid(d.map((o) => `<div class="k-card"><div class="k-row"><b>#${o.id} · ${esc(soc(o.soc).n.split(' ')[0])} ${esc(o.wing)}-${esc(o.flat)}</b><span class="mut sm">${o.dAt}</span></div><div class="k-row"><span class="tag ${o.paid === 'upi' ? 't-br' : 't-ac'}">${o.paid === 'upi' ? 'UPI' : L('Cash', 'रोख')}</span><b class="num">${money(totals(o).total)}</b></div></div>`))}
  <span class="mut sm">${L('Hand over the cash to the owner at the end of the day.', 'दिवसाअखेर रोख मालकाकडे द्या.')}</span></div>${dNav('ddone')}`;
};
