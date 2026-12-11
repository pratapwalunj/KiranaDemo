// Demo product pictures: drawn SVG packs (no copied brand images, works offline).
// To use real shop photos instead, put files in demo/img/ and list them here, e.g. tur: 'img/tur.jpg'.
const PHOTOS = {};

const ART = {
  tur: ['pouch', '#e8b93b'], turp: ['pouch', '#dca22c'], turt: ['pouch', '#e8b93b', '#1f6b45'], moong: ['pouch', '#c9c24a'], chana: ['pouch', '#e0a83c'],
  masoor: ['pouch', '#d4683a'], matki: ['pouch', '#8b6b3e'], aash: ['pouch', '#f1e3c4', '#c0392b'], atta: ['pouch', '#ecdcb8'], besan: ['pouch', '#f0c75a'],
  rava: ['pouch', '#efd8a0'], jowar: ['pouch', '#e9e0c8'], indr: ['pouch', '#f4efe2'], kolam: ['pouch', '#f6f2e8'], basm: ['pouch', '#f7f3ea', '#1b4f8a'],
  poha: ['pouch', '#eee0bd'], sabu: ['pouch', '#f5f0e3'], sunf: ['oil', '#f3c623', '#1f7a3a'], soya: ['oil', '#f2d35b', '#c0392b'], ghee: ['jar', '#f2c94c', '#2b6cb0'],
  haldi: ['box', '#e8a317'], mirchi: ['box', '#c3311f'], goda: ['box', '#6b3a1f'], kanda: ['box', '#9b2c1c'], garam: ['box', '#8a1c1c'], jeera: ['pouch', '#7b5b32'],
  sugar: ['pouch', '#fbfbf7'], salt: ['pouch', '#ffffff', '#1d4ed8'], gul: ['pouch', '#a05a1c'], milk: ['milk', '#ffffff', '#1e6fd9'], amulm: ['milk', '#ffffff', '#1d4ed8'],
  curd: ['cup', '#ffffff', '#d62828'], paneer: ['box', '#fffaf0', '#2b6cb0'], butter: ['box', '#f5c518', '#c0392b'], pav: ['pav', '#d99a4a'], eggs: ['eggs', '#f1e2c8'],
  tata: ['box', '#7a1f1f'], society: ['box', '#c2410c'], bru: ['jar', '#5b3416', '#c8102e'], parleg: ['packet', '#f4d03f'], goodday: ['packet', '#e74c3c'],
  chivda: ['packet', '#f39c12'], bakar: ['packet', '#b03a2e'], wafers: ['packet', '#f1c40f'], maggi: ['packet', '#f7c600'], shengdana: ['pouch', '#c98a52'],
  kaju: ['pouch', '#ecd5a3'], khobra: ['veg', '#8a5a2b'], onion: ['veg', '#a8456b'], potato: ['veg', '#c89a5c'], garlic: ['veg', '#f2ece0'],
  surf: ['packet', '#1f5fbf'], vim: ['soap', '#2e9d3a'], harpic: ['bottle', '#1d4ed8'], goodk: ['box', '#3f7f3f'], lifeb: ['soap', '#d62828'],
  santoor: ['soap', '#f28c28'], colg: ['tube', '#d62828'], maxf: ['tube', '#c0392b'], parach: ['bottle', '#1d6fb8'], clinic: ['bottle', '#2a6fd6'],
  agar: ['box', '#7d3c98'], kapur: ['jar', '#ffffff', '#f39c12']
};
const POUCH_CATS = ['dal', 'atta', 'rice', 'sugar', 'dry', 'masala'];

function art(p) {
  const src = p.img || PHOTOS[p.id];
  if (src) return `<img src="${src}" alt="${esc(p.n)}" loading="lazy">`;
  const [t, c, a] = ART[p.id] || [POUCH_CATS.includes(p.c) ? 'pouch' : 'box', `hsl(${p.h} 60% 62%)`];
  const ink = `hsl(${p.h} 50% 22%)`, lab = esc(p.tl), acc = a || ink;
  let seed = 0; for (const ch of p.id) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) % 1000) / 1000;
  const label = (y, w = 44, fill = '#fff', col = ink) => `<rect x="${60 - w / 2}" y="${y}" width="${w}" height="20" rx="4" fill="${fill}" opacity=".93"/><text x="60" y="${y + 14}" text-anchor="middle" font-size="${lab.length > 6 ? 8 : 10}" font-weight="700" fill="${col}" font-family="Mukta,sans-serif">${lab}</text>`;
  const shade = '<ellipse cx="60" cy="83" rx="34" ry="4" fill="#000" opacity=".14"/>';
  const gloss = (x, y1, y2) => `<rect x="${x}" y="${y1}" width="4" height="${y2 - y1}" rx="2" fill="#fff" opacity=".35"/>`;
  let g = '';
  if (t === 'pouch' || t === 'milk') {
    let dots = '';
    if (t === 'pouch') for (let i = 0; i < 46; i++) dots += `<circle cx="${(37 + rnd() * 46).toFixed(1)}" cy="${(20 + rnd() * 54).toFixed(1)}" r="${(1.2 + rnd() * 1.4).toFixed(1)}" fill="#000" opacity=".16"/>`;
    g = `<path d="M34 15 Q60 11 86 15 L90 75 Q60 82 30 75 Z" fill="${c}" stroke="#000" stroke-opacity=".12"/>${dots}
      <rect x="33" y="10" width="54" height="8" rx="2" fill="${acc}"/>${t === 'milk' ? `<rect x="31" y="58" width="58" height="10" fill="${acc}" opacity=".85"/>` : ''}${gloss(38, 22, 70)}${label(36, 44, '#fff', t === 'milk' ? acc : ink)}`;
  } else if (t === 'box') {
    g = `<path d="M80 24 L92 15 L92 72 L80 81 Z" fill="${c}"/><path d="M80 24 L92 15 L92 72 L80 81 Z" fill="#000" opacity=".22"/>
      <path d="M36 24 L48 15 L92 15 L80 24 Z" fill="${c}"/><path d="M36 24 L48 15 L92 15 L80 24 Z" fill="#fff" opacity=".3"/>
      <rect x="36" y="24" width="44" height="57" fill="${c}" stroke="#000" stroke-opacity=".1"/>${a ? `<rect x="36" y="68" width="44" height="7" fill="${a}"/>` : ''}${label(40, 40)}`;
  } else if (t === 'oil' || t === 'bottle') {
    const body = t === 'oil' ? `<path d="M44 30 Q44 24 52 22 L68 22 Q76 24 76 30 L78 78 Q60 82 42 78 Z" fill="${c}" opacity=".9"/>` : `<rect x="42" y="30" width="36" height="50" rx="9" fill="${c}"/>`;
    g = `<rect x="53" y="8" width="14" height="9" rx="2" fill="${acc}"/><rect x="55" y="16" width="10" height="9" fill="${c}"/>${body}${gloss(46, 34, 74)}${label(44, 38, '#fff', t === 'oil' ? acc : ink)}`;
  } else if (t === 'jar' || t === 'cup') {
    g = t === 'jar' ? `<rect x="37" y="28" width="46" height="52" rx="10" fill="${c}" stroke="#000" stroke-opacity=".12"/><rect x="39" y="17" width="42" height="13" rx="3" fill="${acc}"/>${gloss(42, 34, 74)}${label(44, 42)}`
      : `<path d="M36 26 L84 26 L78 80 L42 80 Z" fill="${c}" stroke="#000" stroke-opacity=".12"/><rect x="33" y="20" width="54" height="8" rx="2" fill="${acc}"/>${label(44, 40, '#fff', acc)}`;
  } else if (t === 'packet') {
    g = `<path d="M20 28 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 L100 72 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 L20 28 Z" fill="${c}" stroke="#000" stroke-opacity=".12"/>
      <ellipse cx="34" cy="50" rx="8" ry="12" fill="#fff" opacity=".18"/>${label(40, 50)}`;
  } else if (t === 'soap') {
    g = `<rect x="28" y="34" width="64" height="40" rx="12" fill="${c}"/><rect x="28" y="34" width="64" height="12" rx="6" fill="#fff" opacity=".25"/>${label(46, 44)}`;
  } else if (t === 'tube') {
    g = `<path d="M22 40 L86 34 L86 72 L22 66 Z" fill="${c}"/><rect x="86" y="44" width="12" height="18" rx="2" fill="#f4f4f4" stroke="#000" stroke-opacity=".15"/><rect x="22" y="40" width="5" height="26" fill="#000" opacity=".15"/>${label(43, 42)}`;
  } else if (t === 'pav') {
    for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) g += `<rect x="${30 + k * 21}" y="${30 + r * 22}" width="22" height="22" rx="9" fill="${c}" stroke="#7a4a1a" stroke-opacity=".35"/><ellipse cx="${38 + k * 21}" cy="${37 + r * 22}" rx="5" ry="3" fill="#fff" opacity=".3"/>`;
  } else if (t === 'eggs') {
    g = '<rect x="24" y="56" width="72" height="22" rx="5" fill="#c9b79a"/>';
    for (let k = 0; k < 3; k++) for (let r = 0; r < 2; r++) g += `<ellipse cx="${38 + k * 22}" cy="${44 + r * 12}" rx="9" ry="12" fill="${c}" stroke="#000" stroke-opacity=".1"/>`;
  } else {
    [[44, 54, 15], [74, 56, 14], [59, 40, 15], [60, 64, 13]].forEach(([x, y, r]) => {
      g += p.id === 'onion' ? `<path d="M${x} ${y - r - 6} Q${x + 3} ${y - r} ${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} Q${x - 3} ${y - r} ${x} ${y - r - 6} Z" fill="${c}" stroke="#5a1f3a" stroke-opacity=".3"/>`
        : `<ellipse cx="${x}" cy="${y}" rx="${r + 2}" ry="${r}" fill="${c}" stroke="#000" stroke-opacity=".15"/><ellipse cx="${x - 4}" cy="${y - 5}" rx="4" ry="3" fill="#fff" opacity=".35"/>`;
    });
  }
  return `<svg viewBox="0 0 120 90" role="img" aria-label="${esc(p.n)}">${shade}${g}</svg>`;
}
