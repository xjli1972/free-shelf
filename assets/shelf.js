/* Cover illustrations. Each one draws the idea the book teaches, in flat shapes and three inks.
   art(name, seed, foil) returns the inside of an SVG with viewBox 0 0 240 240.
   Inks: 1 = strongest, 2 = middle, 3 = faint. For gilt covers the same drawing is used as a mask, so inks become opacity. */
const ART = (() => {
  let foil = false, rnd = Math.random;
  const seeded = s => () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x6d2b79f5 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  const ink = i => foil ? `#000" fill-opacity="${[0, 1, .62, .34][i]}` : `var(--i${i})`;
  const pen = (i, w) => `fill="none" stroke="${foil ? '#000' : `var(--i${i})`}" stroke-width="${w}"${foil ? ` stroke-opacity="${[0, 1, .62, .34][i]}"` : ''}`;
  const f = n => +n.toFixed(1);
  const box = (x, y, w, h, i, r = 0) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${r ? ` rx="${r}"` : ''} fill="${ink(i)}"/>`;
  const dot = (x, y, r, i) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${ink(i)}"/>`;
  const ring = (x, y, r, i, w = 2) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${pen(i, w)}/>`;
  const line = (d, i, w = 2, extra = '') => `<path d="${d}" ${pen(i, w)} ${extra}/>`;
  const shape = (d, i) => `<path d="${d}" fill="${ink(i)}"/>`;
  const span = n => [...Array(n).keys()];
  const polar = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];

  const draw = {
    // text cut into pieces of uneven length
    tokens() {
      let s = '', y = 14;
      for (let r = 0; r < 8; r++) { let x = 14; while (x < 226) { let w = 12 + Math.floor(rnd() * 5) * 11; w = Math.min(w, 226 - x); if (226 - x - w < 14) w = 226 - x; s += box(x, y, w, 20, 1 + Math.floor(rnd() * 3)); x += w + 5 } y += 27.4 }
      return s;
    },
    // causal attention: each row can only look back
    attention() {
      let s = ''; const n = 11, c = 212 / n;
      for (let y = 0; y < n; y++) for (let x = 0; x <= y; x++) { const v = x === y ? .95 : Math.pow(rnd(), 1.7) * .8 + .12, q = c * .86 * Math.sqrt(v); s += box(14 + x * c + (c - q) / 2, 14 + y * c + (c - q) / 2, q, q, v > .6 ? 1 : v > .33 ? 2 : 3) }
      return s;
    },
    // contour lines and a path down to the minimum
    descent() {
      let s = ''; const a = -24 - rnd() * 20;
      for (let i = 9; i > 0; i--) s += `<ellipse cx="${132 - i * 2.4}" cy="${126 - i * 1.4}" rx="${i * 15.5}" ry="${i * 9.2}" transform="rotate(${f(a)} 132 126)" ${pen(i % 3 === 0 ? 2 : 3, i % 3 === 0 ? 2.4 : 1.6)}/>`;
      const p = [[26, 40], [66, 98], [84, 76], [106, 118], [116, 104], [128, 126]];
      return s + line('M' + p.map(q => q.join(' ')).join('L'), 1, 3, 'stroke-linejoin="round"') + p.map((q, i) => dot(q[0], q[1], i === 5 ? 9 : 5, 1)).join('');
    },
    // sheets of a network, stacked
    layers() {
      let s = '';
      for (let i = 0; i < 6; i++) { const y = 188 - i * 30; s += shape(`M120 ${y - 38}L222 ${y}L120 ${y + 38}L18 ${y}Z`, [3, 2, 3, 1, 3, 2][i]); if (!foil) s += line(`M18 ${y}L120 ${y + 38}L222 ${y}`, 0, 0) }
      return s;
    },
    // position encodings: slow waves to fast ones
    waves() {
      let s = '';
      for (let r = 0; r < 7; r++) { const y = 34 + r * 31, k = .013 * Math.pow(1.62, r), ph = rnd() * 6; let d = `M0 ${y + 13}`; for (let x = 0; x <= 240; x += 3) d += `L${x} ${f(y - 11 * Math.sin(x * k * 2.2 + ph))}`; s += shape(d + `L240 ${y + 13}Z`, 1 + r % 3) }
      return s;
    },
    // a search tree with one branch taken
    tree() {
      let lines = '', nodes = ''; const pick = [0, 1, 2, 5, 11];
      for (let d = 0; d < 5; d++) for (let i = 0; i < 2 ** d; i++) {
        const n = 2 ** d, x = 240 * (i + .5) / n, y = 22 + d * 48, on = pick[d] === i || (d === 0);
        if (d < 4) for (const j of [0, 1]) { const x2 = 240 * (i * 2 + j + .5) / (n * 2), hot = on && pick[d + 1] === i * 2 + j; lines += line(`M${f(x)} ${y}L${f(x2)} ${y + 48}`, hot ? 1 : 3, hot ? 3.4 : 1.8) }
        nodes += dot(x, y, on ? 9 : 10 - d * 1.4, on ? 1 : 2);
      }
      return lines + nodes;
    },
    // act, observe, repeat
    loop() {
      const arc = (r, a, b, i, w) => { const [x, y] = polar(120, 120, r, a), [u, v] = polar(120, 120, r, b); return line(`M${f(x)} ${f(y)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${f(u)} ${f(v)}`, i, w) };
      let s = ''; const o = rnd() * 6;
      [[98, 1, 15, 4.9], [74, 2, 15, 4.2], [50, 3, 15, 5.2]].forEach(([r, i, w, len], k) => { const a = o + k * 1.9; s += arc(r, a, a + len, i, w); const [x, y] = polar(120, 120, r, a + len + .3); s += dot(x, y, 8.5, i) });
      return s + dot(120, 120, 17, 1);
    },
    // machines that must agree
    nodes() {
      const n = 7, P = span(n).map(i => polar(120, 120, 92, i / n * 2 * Math.PI - 1.57)); let s = '';
      P.forEach((a, i) => P.forEach((b, j) => { if (j > i) s += line(`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`, (i + j) % 4 === 0 ? 1 : 3, (i + j) % 4 === 0 ? 2.6 : 1.4) }));
      return s + P.map((p, i) => dot(p[0], p[1], 17, i % 3 === 0 ? 1 : 2)).join('');
    },
    // stages of a pipeline, each starting when the last hands over
    lanes() {
      let s = '';
      for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) { const w = 26, x = 14 + r * 15 + c * 31; if (x < 226) s += box(x, 16 + r * 30.5, Math.min(w, 226 - x), 22, 1 + (c + r * 0) % 3) }
      return s + line('M14 233H226', 3, 2);
    },
    // a test sheet: passed and failed
    scores() {
      let s = ''; const n = 8, c = 212 / n;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const ok = rnd() < .28 + y * .095, X = 14 + (x + .5) * c, Y = 14 + (y + .5) * c; s += ok ? dot(X, Y, 10, rnd() < .55 ? 1 : 2) : ring(X, Y, 8.8, 3, 2.4) }
      return s;
    },
    // indented lines of code
    code() {
      let s = '', d = 0;
      for (let r = 0; r < 11; r++) { const x = 16 + d * 22, a = 24 + rnd() * 48, b = 20 + rnd() * 56; s += box(x, 14 + r * 19.8, a, 9.5, r % 4 === 0 ? 1 : 2); if (x + a + b < 220) s += box(x + a + 8, 14 + r * 19.8, b, 9.5, 3); d = r % 5 === 4 ? 0 : Math.max(0, Math.min(3, d + (rnd() < .62 ? 1 : -1))) }
      return s;
    },
    // a grid under a linear map, with its two basis vectors
    vectors() {
      const T = (x, y) => [f(120 + x * 25 + y * 9.5), f(120 - y * 25 + x * 7)]; let s = '';
      for (let i = -6; i <= 6; i++) s += line(`M${T(i, -7)}L${T(i, 7)}`, i ? 3 : 2, i ? 1.5 : 2.4) + line(`M${T(-7, i)}L${T(7, i)}`, i ? 3 : 2, i ? 1.5 : 2.4);
      const arrow = (x, y, i) => { const [a, b] = T(x, y), t = Math.atan2(b - 120, a - 120), q = r => polar(a, b, 15, t + r); return line(`M120 120L${a} ${b}`, i, 6) + shape(`M${polar(a, b, 9, t).map(f)}L${q(2.6).map(f)}L${q(-2.6).map(f)}Z`, i) };
      return s + arrow(3, 1, 1) + arrow(.6, 3, 1);
    },
    // beads settling into a bell curve
    bell() {
      let s = ''; const n = 13, H = span(n).map(i => Math.max(1, Math.round(11.4 * Math.exp(-((i - 6) ** 2) / 9.5) + rnd() * .8)));
      H.forEach((h, i) => { for (let j = 0; j < h; j++) s += dot(24 + i * 16, 218 - j * 17.4, 7.2, i === 6 ? 1 : Math.abs(i - 6) < 4 ? 2 : 3) });
      return s + line('M12 230H228', 2, 2.4);
    },
    // a filter sliding over pixels
    kernel() {
      let s = ''; const c = 26.5;
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const v = Math.hypot(x - 4.4, y - 3.8) + rnd() * 1.6; s += box(14 + x * c, 14 + y * c, c - 3, c - 3, v < 2.2 ? 1 : v < 3.9 ? 2 : 3) }
      return s + `<rect x="${14 + 3 * c - 4}" y="${14 + 2 * c - 4}" width="${3 * c + 5}" height="${3 * c + 5}" ${pen(0, 0)}/>` + (foil ? '' : `<rect x="${14 + 3 * c - 5}" y="${14 + 2 * c - 5}" width="${3 * c + 7}" height="${3 * c + 7}" fill="none" stroke="var(--ink)" stroke-width="5"/>`);
    },
    // steps up
    stairs() {
      let s = ''; const n = 7, w = 212 / n;
      for (let i = 0; i < n; i++) { const h = 26 + i * 27; s += box(14 + i * w, 226 - h, w - 4, h, i === n - 1 ? 1 : 2 + (i % 2)) }
      return s + dot(14 + 3.5 * w - 2, 226 - 26 - 81 - 15, 13, 1);
    },
    // boxes, arrows and a queue
    boxes() {
      const B = [[14, 22, 58, 42, 1], [91, 22, 58, 42, 2], [168, 22, 58, 42, 2], [91, 99, 58, 42, 1], [168, 99, 58, 42, 3], [14, 176, 58, 42, 3], [91, 176, 58, 42, 2], [168, 176, 58, 42, 1]];
      const L = ['M72 43H91', 'M149 43H168', 'M120 64V99', 'M149 120H168', 'M120 141V176', 'M91 197H72', 'M149 197H168', 'M197 64V99', 'M197 141V176', 'M43 64V176'];
      return L.map(d => line(d, 2, 3)).join('') + B.map(b => box(...b)).join('');
    },
    // noise on one side, order on the other
    noise() {
      let s = ''; const n = 11, c = 212 / n;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = Math.max(0, 1 - x / 7.5), jx = (rnd() - .5) * 34 * k, jy = (rnd() - .5) * 34 * k, d = Math.hypot(x - 7, y - 5); s += dot(Math.min(228, Math.max(10, 14 + (x + .5) * c + jx)), Math.min(228, Math.max(10, 14 + (y + .5) * c + jy)), 3.2 + (1 - k) * 4.6 - (d > 3.4 ? 1.6 * (1 - k) : 0) + rnd() * 1.6 * k, d < 3.4 && k < .5 ? 1 : k > .5 ? 1 + Math.floor(rnd() * 3) : 3) }
      return s;
    },
    // a grid world with a reward in the corner
    maze() {
      let s = ''; const c = 42.4, wall = [[1, 0], [1, 1], [3, 1], [3, 2], [1, 3], [2, 3], [4, 3]];
      for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) s += box(14 + x * c, 14 + y * c, c - 4, c - 4, wall.some(w => w[0] === x && w[1] === y) ? 2 : 3);
      const p = [[0, 4], [0, 2], [2, 2], [2, 0], [4, 0]].map(([x, y]) => [14 + (x + .5) * c - 2, 14 + (y + .5) * c - 2]);
      return s + line('M' + p.map(q => q.map(f).join(' ')).join('L'), 1, 7, 'stroke-linejoin="round"') + dot(...p[0], 10, 1) + dot(...p[4], 14, 1);
    },
    // fewer bits: a smooth ramp becomes steps
    steps() {
      let s = '';
      [24, 12, 6, 3].forEach((n, r) => { const w = 212 / n; for (let i = 0; i < n; i++) { const h = (i + 1) / n * 46; s += box(14 + i * w, 14 + r * 55 + 46 - h, w - (n > 12 ? 1.6 : 2.6), h, 1 + (r + 0) % 3) } });
      return s;
    },
    // looking inside
    lens() {
      let s = '';
      for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) { const X = 24 + x * 24, Y = 24 + y * 24, d = Math.hypot(X - 134, Y - 106); if (d > 66) s += dot(X, Y, 4.6, 3) }
      for (const [x, y, r, i] of [[104, 82, 17, 2], [150, 72, 12, 1], [136, 112, 22, 1], [172, 116, 11, 2], [98, 128, 11, 1], [144, 148, 13, 2]]) s += dot(x, y, r, i);
      return s + ring(134, 106, 64, 1, 7) + line('M88 152L38 204', 1, 13, 'stroke-linecap="round"');
    },
    // the model as a stack of blocks
    cubes() {
      const cube = (x, y, q, a, b, c) => { const h = q * .5, w = q * .866; return shape(`M${x} ${y}l${f(w)} ${-h}l${f(w)} ${h}l${f(-w)} ${h}z`, a) + shape(`M${x} ${y}v${q}l${f(w)} ${h}v${-q}z`, b) + shape(`M${f(x + 2 * w)} ${y}v${q}l${f(-w)} ${h}v${-q}z`, c) };
      let s = ''; const q = 37, w = q * .866;
      [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 0], [0, 2, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [0, 0, 2]].sort((a, b) => a[0] + a[1] - b[0] - b[1] || a[2] - b[2]).forEach(([i, j, k]) => { s += cube(f(88 + (i - j) * w), f(128 + (i + j) * q * .5 - k * q), q, 3, 2, 1) });
      return s;
    },
    // a question and its answer
    chat() {
      return shape('M14 20H166V96H62L38 122V96H14Z', 2) + shape('M226 112H78V196H176L202 222V196H226Z', 1) + [40, 58, 76].map((y, i) => box(32, y - 6, [112, 92, 60][i], 7, 3)).join('') + (foil ? '' : [134, 152, 170].map((y, i) => `<rect x="96" y="${y - 3}" width="${[112, 78, 98][i]}" height="7" fill="var(--c)"/>`).join(''));
    },
    // loss falling as models grow
    scaling() {
      let s = ''; for (let i = 0; i < 8; i++) s += line(`M${14 + i * 30.3} 14V226M14 ${14 + i * 30.3}H226`, 3, 1.3);
      [[1, 34, 52, 78, 98, 126, 140], [2, 66, 80, 110, 124, 152, 170], [2, 104, 122, 140, 166, 180, 200]].forEach(([i, ...v]) => { const p = v.map((y, k) => [28 + k * 37, y + rnd() * 5]); s += line('M' + p.map(q => q.map(f).join(' ')).join('L'), i, 3.4) + p.map(q => dot(q[0], q[1], 7, i)).join('') });
      return s;
    },
    // a pile of things worth reading
    pile() {
      let s = '', y = 222;
      for (let i = 0; i < 9; i++) { const h = 14 + Math.floor(rnd() * 3) * 6, w = 120 + rnd() * 82, x = 120 - w / 2 + (rnd() - .5) * 22; y -= h + 2.5; if (y < 12) break; s += box(x, y, w, h, 1 + (i * 2) % 3) + (foil ? '' : `<rect x="${f(x + w * .16)}" y="${y}" width="5" height="${h}" fill="var(--c)"/>`) }
      return s;
    },
    // tools plugged into a model
    plugs() {
      let s = ''; const n = 8;
      for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI + .39, [x, y] = polar(120, 120, 50, a), [u, v] = polar(120, 120, 88, a); s += line(`M${f(x)} ${f(y)}L${f(u)} ${f(v)}`, 2, 9); const q = 17; s += i % 2 ? dot(u, v, q, i % 4 === 1 ? 1 : 3) : `<rect x="${f(u - q * .9)}" y="${f(v - q * .9)}" width="${f(q * 1.8)}" height="${f(q * 1.8)}" transform="rotate(${f(a * 57.3)} ${f(u)} ${f(v)})" fill="${ink(i % 4 ? 2 : 1)}"/>` }
      return s + dot(120, 120, 46, 1) + (foil ? '' : `<circle cx="120" cy="120" r="17" fill="var(--c)"/>`);
    },
    // sun over a horizon: the plain jacket
    arcs() {
      return `<g>${[[118, 3], [82, 2], [46, 1]].map(([r, i]) => `<circle cx="120" cy="240" r="${r}" fill="${ink(i)}"/>`).join('')}</g>`;
    },
  };
  return {
    names: Object.keys(draw),
    svg(name, seed = 1, gilt = false) { foil = gilt; rnd = seeded(seed * 7919 + 13); return draw[name](); },
  };
})();

/* Drawing a book: its spine, its cover and the page inside.
   Everything is laid out at shelf size (1:1 with the spine) and zoomed for the copy in your hand, so the two always match. */

const BIND = {
  // face, weight, line height, letter spacing, largest size, height range on the shelf, texture, hard or soft cover
  cloth:   { font: 'Libre Caslon Text', wt: 700, lh: 1.14, ls: 0,     max: 25, hi: [264, 290], tex: 'cloth',   hard: true },
  leather: { font: 'Libre Caslon Text', wt: 700, lh: 1.2,  ls: 0,     max: 17, hi: [286, 299], tex: 'leather', hard: true },
  jacket:  { font: 'DM Serif Display',  wt: 400, lh: 1.05, ls: 0,     max: 31, hi: [262, 288], tex: 'paper',   hard: true },
  label:   { font: 'Libre Caslon Text', wt: 700, lh: 1.14, ls: 0,     max: 20, hi: [250, 272], tex: 'cloth',   hard: true },
  block:   { font: 'Archivo Condensed', wt: 760, lh: 1.03, ls: -.004, max: 33, hi: [244, 274], tex: 'paper' },
  stripe:  { font: 'Zilla Slab',        wt: 700, lh: 1.02, ls: 0,     max: 28, hi: [246, 268], tex: 'paper' },
  code:    { font: 'IBM Plex Mono',     wt: 600, lh: 1.12, ls: -.03,  max: 20, hi: [240, 262], tex: 'paper' },
  slim:    { font: 'Josefin Sans',      wt: 700, lh: 1.06, ls: 0,     max: 20, hi: [224, 250], tex: 'paper' },
};

const Type = (() => {
  const ctx = document.createElement('canvas').getContext('2d'), memo = new Map();
  /* width of a string at 1px, so it can be scaled to any size */
  const width = (text, font, wt, ls = 0) => {
    const key = font + wt + text; let w = memo.get(key);
    if (w === undefined) { ctx.font = `${wt} 100px "${font}"`; w = ctx.measureText(text).width / 100; memo.set(key, w) }
    return w + ls * text.length;
  };
  /* split words into n lines so that the longest line is as short as possible */
  const split = (words, n, measure) => {
    const W = words.length, cost = Array.from({ length: n + 1 }, () => Array(W + 1).fill(Infinity)), cut = cost.map(r => r.slice());
    cost[0][0] = 0;
    for (let l = 1; l <= n; l++) for (let j = l; j <= W; j++) for (let i = l - 1; i < j; i++) {
      const last = words[j - 1], weak = j < W && /^(a|an|the|of|for|and|to|in|with|from|on|by|&)$/i.test(last) ? 1.07 : 1; // do not end a line on a small word
      const c = Math.max(cost[l - 1][i], measure(words.slice(i, j).join(' ')) * weak);
      if (c < cost[l][j] - 1e-6) { cost[l][j] = c; cut[l][j] = i }
    }
    const out = []; for (let l = n, j = W; l > 0; l--) { const i = cut[l][j]; out.unshift(words.slice(i, j).join(' ')); j = i }
    return out;
  };
  /* the largest setting of text in a box: along = room in the reading direction, across = room for stacked lines */
  const fit = (text, F, along, across, { max = F.max, lines = 4, prefer = [1.2, 1, .86, .76, .7] } = {}) => {
    const words = text.split(' '), m = t => width(t, F.font, F.wt, F.ls); let best = null;
    const tries = text.includes('|') ? [text.split('|').map(s => s.trim())] : [...Array(Math.min(lines, words.length)).keys()].map(i => split(words, i + 1, m));
    for (const L of tries) {
      const size = Math.min(max, along / Math.max(...L.map(m)), across / (L.length === 1 ? .98 : (L.length - 1) * F.lh + .94)), score = size * (prefer[L.length - 1] ?? .7);
      if (!best || score > best.score) best = { size, lines: L, score };
    }
    best.size = Math.floor(best.size * 4) / 4; return best;
  };
  return { width, fit, forget: () => memo.clear() };
})();

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const setLines = r => r.lines.map(esc).join('<br>');
const seedOf = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const foilOf = b => (b.b === 'cloth' || b.b === 'leather') ? (b.silver ? 'foil sv' : 'foil') : '';
/* a small mark at the foot of paperbacks: the same maker always gets the same one */
const MARKS = ['<circle cx="9" cy="9" r="8.5"/><circle cx="9" cy="9" r="3" fill="var(--c)"/>', '<path d="M9 .5 17.5 9 9 17.5.5 9Z"/><circle cx="9" cy="9" r="2.6" fill="var(--c)"/>', '<path d="M.5.5h17v17H.5z"/><path d="M4 4h10v2.4H4zM4 11.6h10V14H4z" fill="var(--c)"/>', '<path d="M9 .5 17.5 17h-17z"/><circle cx="9" cy="11.6" r="2.4" fill="var(--c)"/>', '<path d="M.5 17.5V9a8.5 8.5 0 0 1 17 0v8.5z"/><path d="M6 17.5V10a3 3 0 0 1 6 0v7.5z" fill="var(--c)"/>', '<circle cx="9" cy="9" r="8.5"/><path d="M9 .5a8.5 8.5 0 0 1 0 17z" fill="var(--c)"/><circle cx="9" cy="9" r="8" fill="none" stroke="var(--ink)"/>',
  '<path d="M1 6.500 9 1.500l8 5v3.200L9 4.700 1 9.700zM1 13.300l8-5 8 5v3.200l-8-5-8 5z"/>', '<circle cx="4.700" cy="4.700" r="4"/><circle cx="13.300" cy="4.700" r="4"/><circle cx="4.700" cy="13.300" r="4"/><circle cx="13.300" cy="13.300" r="4"/>', '<path fill-rule="evenodd" d="M9 .5a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM3.800 7.700h10.400v2.600H3.800z"/>',
  '<path d="M.5 3.200c3-1 6-.6 8 .9v11.700c-2-1.500-5-1.900-8-.9zM17.500 3.200c-3-1-6-.6-8 .9v11.700c2-1.500 5-1.900 8-.9z"/>', '<path d="M7.800.8h2.400v6.100l5.300-3 1.200 2-5.300 3.100 5.300 3-1.200 2.100-5.300-3v6.100H7.800v-6.100l-5.300 3L1.300 12l5.300-3-5.300-3.100 1.200-2 5.300 3z"/>', '<path d="M1 1.500h16L9 9zM1 16.500h16L9 9z"/>'];
const mark = b => `<svg class="mark" viewBox="0 0 18 18" aria-hidden="true">${MARKS[(b.p ?? seedOf(b.org || b.by)) % MARKS.length]}</svg>`;

function spine(b) {
  const F = BIND[b.b], { w, h } = b, foil = foilOf(b), t = b.sp || b.t, who = b.sb ?? b.by, two = w < 36 ? { prefer: [1.06, 1, .8] } : {};
  const rule = `<i class="rule${b.silver ? ' sv' : ''}"></i>`;
  const author = (font, wt, size, along) => { const need = Type.width(who, font, wt), s = Math.min(size, along / need); return { s: Math.floor(s * 4) / 4, len: need * s } };
  const title = (r, extra = '') => `<span class="t ${foil}"${extra} style="font-size:${r.size}px">${setLines(r)}</span>`;
  switch (b.b) {
    case 'cloth': {
      const code = (b.code || '').split(' '), cs = Math.min(12.5, (w - 17) / Math.max(1, ...code.map(c => Type.width(c, F.font, 700))));
      const foot = who.split(' '), one = Type.width(who, F.font, 400), fs = Math.min(11, (w - 20) / (one * 11 < w - 20 ? one : Math.max(...foot.map(x => Type.width(x, F.font, 400)))));
      const down = fs < 9.25, ds = Math.min(11.5, h * .2 / one), fl = one * fs <= w - 19.5 ? 1 : foot.length, top = b.code ? 25 + 16 + code.length * cs * 1.08 : 21, bottom = 5 + 22 + (down ? one * ds : fl * fs * 1.1);
      const r = Type.fit(t, F, h - top - bottom - 26, w - 21);
      return `${rule}${b.code ? `<span class="no ${foil}" style="font-size:${cs}px">${code.map(esc).join('<br>')}</span>${rule}` : ''}${title(r)}${rule}<span class="m ${down ? 'down ' : ''}${foil}" style="font-size:${down ? ds : fs}px">${down || fl === 1 ? esc(who) : foot.map(esc).join('<br>')}</span>`;
    }
    case 'leather': {
      const across = Type.fit(t, F, w - 26, (h - 36) / 6.1 * 2.5 - 20, { max: 16.5, lines: 6, prefer: [1, 1, 1, 1, .97, .94] }), along = Type.fit(t, { ...F, lh: 1.14 }, (h - 27) / 6.1 * 3.5 - 26, w - 27, { max: 16.5, lines: 3 });
      const down = across.size < 10.5 && along.size > across.size, r = down ? along : across, u = (h - (down ? 27 : 36)) / 6.1, set = n => Type.fit(n.join('|'), { ...F, wt: 400, lh: 1.14 }, w - 18, u - 8, { max: 11.5 });
      const names = who.split(', '), all = set(names), a = all.size < 8 && names.length > 1 && !/et al/.test(who) ? [all, set([names[0], 'et al.'])].sort((x, y) => y.size - x.size)[0] : all;
      return `<span class="panel"><i class="orn"></i></span><i class="band"></i><span class="panel lab${down ? ' down' : ''}"><span class="foil" style="font-size:${r.size}px">${setLines(r)}</span></span><i class="band"></i><span class="panel by"><span class="foil" style="font-size:${a.size}px">${setLines(a)}</span></span><i class="band"></i>${down ? '' : '<span class="panel"><i class="orn"></i></span><i class="band"></i>'}<span class="panel foot"></span>`;
    }
    case 'label': {
      const short = Type.fit(t, F, h * .56 - 30, w - 20, { max: 19 }), lh = Math.round(h * (short.size < 12 ? .64 : .56)), r = short.size < 12 ? Type.fit(t, F, lh - 30, w - 20, { max: 19 }) : short, a = author('Libre Caslon Text', 400, 11.5, h - lh - (short.size < 12 ? 42 : 60));
      return `<span class="tag" style="height:${lh}px">${title(r)}</span><span class="a" style="font-size:${a.s}px">${esc(who)}</span>${short.size < 12 ? '' : '<i class="orn"></i>'}`;
    }
    case 'jacket': {
      const art = h * .22, a = author('Josefin Sans', 700, 13.5, h * .3), r = Type.fit(t, F, h - 15 - art - a.len - 26, w - 15);
      return `${title(r)}<span class="a" style="font-size:${a.s}px">${esc(who)}</span>${artBand(b, w, art)}`;
    }
    case 'block': {
      const thin = w < 38, a = author('Archivo Condensed', 600, 14, h * .24), r = Type.fit(t, F, h * (1 - b.top) - a.len - (thin ? 36 : 64), w - 11, two);
      return `<i class="top" style="height:${b.top * 100}%"></i>${title(r)}<span class="a" style="font-size:${a.s}px">${esc(who)}</span>${thin ? '' : mark(b)}`;
    }
    case 'stripe': {
      const thin = w < 38, a = author('Zilla Slab', 500, 14, h * .23), r = Type.fit(t, F, h * (1 - b.top) - a.len - (thin ? 49 : 75), w - 11, two);
      return `${title(r)}<span class="a" style="font-size:${a.s}px">${esc(who)}</span><i class="art" style="height:${b.top * 100}%"></i>${thin ? '' : mark(b)}`;
    }
    case 'code': {
      const thin = w < 38, a = author('IBM Plex Mono', 600, 11.5, h * .3), r = Type.fit(t, F, h * .86 - a.len - (thin ? 38 : 66), w - 11, two);
      return `${title(r)}<span class="a" style="font-size:${a.s}px">${esc(who)}</span>${thin ? '' : mark(b)}<i class="bar"></i>`;
    }
    default: {
      const a = author('Josefin Sans', 400, 13, h * .36), r = Type.fit(t, F, h - a.len - 38, w - 8, two);
      return `${title(r)}<span class="a" style="font-size:${a.s}px">${esc(who)}</span>`;
    }
  }
}

/* the strip of cover art that wraps round onto the spine */
function artBand(b, w, height) {
  if (b.m === 'arcs' || !b.m) return `<svg class="art" style="height:${height}px" viewBox="0 0 ${w} ${height}" preserveAspectRatio="none" aria-hidden="true">${[[.92, 3], [.64, 2], [.36, 1]].map(([r, i]) => `<circle cx="${w / 2}" cy="${height}" r="${Math.min(height, w * 1.02) * r}" fill="var(--i${i})"/>`).join('')}</svg>`;
  return `<span class="art tint" style="height:${height}px"><svg viewBox="0 ${240 - 240 * height / Math.max(w, 40) * .8} ${240 * .8} ${240 * height / Math.max(w, 40) * .8}" preserveAspectRatio="xMinYMax slice" aria-hidden="true">${ART.svg(b.m, b.seed)}</svg></span>`;
}

const cls = b => `bk ${b.silver ? 'silver ' : ''}${b.b} ${BIND[b.b].hard ? 'hard' : 'soft'} ${BIND[b.b].tex}${b.used ? ' used' : ''}`;
const vars = b => `--w:${b.w}px;--h:${b.h}px;--c:${b.c[0]};--ink:${b.c[1]};--i1:${b.c[2]};--i2:${b.c[3]};--i3:${b.c[4]}`;
const picture = (b, attr = '') => `<svg class="pic" viewBox="0 0 240 240" ${attr} aria-hidden="true">${ART.svg(b.m || 'arcs', b.seed)}</svg>`;
/* the same drawing, stamped in gilt */
const gilt = b => { const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'>${ART.svg(b.m || 'arcs', b.seed, true)}</svg>`; return `<i class="gilt ${foilOf(b) || 'foil'}" style="--mask:url(&quot;data:image/svg+xml,${encodeURIComponent(svg)}&quot;)"></i>` };

function cover(b) {
  const F = BIND[b.b], W = b.W, H = b.h, foil = foilOf(b), who = b.by;
  const words = (al, ac, max) => { const r = Type.fit(b.t, F, al, ac, { max, lines: 5, prefer: [1, 1, .98, .92, .86] }); return `<b class="ct ${foil}" style="font-size:${r.size}px;line-height:${F.lh}">${setLines(r)}</b>` };
  const art = at => `<span class="spot">${picture(b, `preserveAspectRatio="${at}"`)}</span>`;
  const by = `<span class="ca">${esc(who)}</span>`, top = `<i class="top" style="height:${b.top * 100}%"></i>`;
  switch (b.b) {
    case 'cloth': return `<i class="frame"></i>${b.code ? `<span class="cn ${foil}">${esc(b.code)}</span>` : ''}${words(W - 54, H * .3, 27)}${gilt(b)}<span class="cf ${foil}">${esc(b.org || who)}</span>`;
    case 'leather': return `<i class="frame two"></i><i class="crn"></i>${words(W - 60, H * .3, 26)}${gilt(b)}<span class="cf ${foil}">${esc(who)}</span>`;
    case 'label': return `<span class="plate2">${words(W - 74, H * .24, 21)}<em>${esc(who)}</em></span>${art('xMidYMid meet')}`;
    case 'jacket': return `${words(W - 34, H * .33, 36)}${by}<span class="spot scene${b.m === 'arcs' ? ' arcs' : ''}">${picture(b, `preserveAspectRatio="xMidYMax ${b.m === 'arcs' ? 'slice' : 'meet'}"`)}</span>`;
    case 'block': return `${top}<i class="gap" style="height:${H * b.top + 13}px"></i>${words(W - 32, H * .3, 41)}${by}${art('xMaxYMax meet')}${mark(b)}`;
    case 'stripe': return `${words(W - 32, H * .3, 35)}${by}<i class="art" style="height:${b.top * 100}%"></i><span class="inset">${picture(b)}</span>${mark(b)}`;
    case 'code': return `${words(W - 32, H * .28, 24)}${by}${art('xMaxYMax meet')}${mark(b)}<i class="bar"></i>`;
    default: return `<i class="edge"></i>${words(W - 46, H * (b.t.length > 48 ? .36 : .28), 25)}${art('xMidYMid meet')}${by}`;
  }
}

/* the first page: what is actually in it */
const inside = b => `<div class="leaf"><h3>${esc(b.sp || b.t)}</h3><h4>From the contents</h4><ol>${b.inside.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p>${esc(b.size)}</p></div>`;

/* the whole object, for the copy in your hand */
const volume = (b, n) => `<div class="vol ${b.b} ${BIND[b.b].hard ? 'hard' : 'soft'}" style="${vars(b)};--W:${b.W}px">
<div class="backb"></div><div class="fore"></div><i class="rb"></i>${inside(b)}
<div class="side"><div class="${cls(b)}"><span class="sp">${spine(b)}</span></div></div>
<div class="lid"><div class="front ${b.silver ? 'silver ' : ''}${b.b} ${BIND[b.b].tex}">${cover(b)}</div><div class="paste"><span>The free shelf<br><i>No. ${n}</i></span></div></div></div>`;

/* Finding a book. No page code in here, so it can be tested on its own.
   Find(books, stages, kinds, terms).search(text) -> { list: [{ b, n, where }], fixed, close }
   list   best match first; `where` says what matched when the card itself does not show it
   fixed  [typed, used] when a word was only found after correcting its spelling
   close  how many books have every word, when the list goes on with the ones that come nearest; otherwise null */
const Find = (() => {
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '');
  const split = s => plain(s).split(/[^a-z0-9+#.\u4e00-\u9fff]+/).map(t => t.replace(/^\.+|\.+$/g, '')).filter(Boolean);
  const JOINED = /[a-z0-9]+(?:[-.][a-z0-9]+)+/g; // fine-tuning, GPT-2, fast.ai
  /* a text as words with a space on both sides, then the joined spelling of everything written with a hyphen or a dot */
  const hay = s => ' ' + split(s).join(' ') + ' | ' + (plain(s).match(JOINED) || []).map(t => t.replace(/[-.]/g, '')).join(' ') + ' ';
  const british = s => s.replace(/isation/g, 'ization').replace(/ising\b/g, 'izing').replace(/iser\b/g, 'izer').replace(/ise\b/g, 'ize').replace(/behaviour/g, 'behavior');
  const LITTLE = new Set('a an the and or of for to in on at is are be it its this that all you your my me i we how what why with from by about do does can best free good learn ai'.split(' '));

  /* other names for the same thing, spelled as plain words */
  const SAME = Object.fromEntries(Object.entries({
    rag: 'retrieval augmented, retrieval', rl: 'reinforcement learning', 'reinforcement learning': 'rl', nlp: 'natural language', cv: 'computer vision', llm: 'large language model, language model', eval: 'evals, evaluation, evaluating, evaluator', evaluation: 'evals',
    coding: 'code', mcp: 'model context protocol', moe: 'mixture of experts', cot: 'chain of thought', cmu: 'carnegie mellon', ucb: 'berkeley', bpe: 'byte pair, tokenizer', tokenization: 'tokenizer', leetcode: 'coding interview', gan: 'generative adversarial', vae: 'variational autoencoder',
    finetuning: 'fine tuning, fine tune', finetune: 'fine tuning, fine tune', 'fine tuning': 'finetuning, fine tune', mechinterp: 'interpretability', homework: 'assignment', youtube: 'video', fde: 'forward deployed', swe: 'software engineering', kv: 'key value', vlm: 'vision language models', prompting: 'prompt',
    hf: 'hugging face', huggingface: 'hugging face', '3b1b': '3blue1brown', beginner: 'beginners, general audience, almost nothing', backprop: 'backpropagation', math: 'mathematics', mathematics: 'math', maths: 'math, mathematics', notebook: 'jupyter', dsa: 'algorithms', gpt: 'chatgpt', serving: 'inference', deployment: 'serving',
    tutorial: 'guide, walkthrough', 'hands on': 'exercises, assignments, notebooks', 'flash attention': 'flashattention', flashattention: 'flash attention', 'deep learning': 'neural networks', 'machine learning': 'ml', ml: 'machine learning', 'attention is all you need': 'transformer paper', 'vibe coding': 'coding agent', 'image generation': 'generative models, diffusion',
    'llm as judge': 'llm as a judge', 'llm judge': 'llm as a judge', 'software engineer': 'software engineering', 'pair programming': 'coding agent', memory: 'agent memory', chatbot: 'chatgpt', transformer: 'transformers', 'graph rag': 'graphrag', whisper: 'speech recognition', robot: 'robotics',
  }).map(([k, v]) => [k, v.split(', ')]));

  /* edits between two words, a swap of neighbors counting as one; gives up when they differ too much */
  function apart(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return 99;
    let two = [], one = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(one[j] + 1, row[j - 1] + 1, one[j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], two[j - 2] + 1);
      }
      two = one; one = row;
    }
    return one[b.length];
  }

  /* 1 for the whole word or its plural, less for the start of a longer one */
  const has = (text, s) => text.includes(' ' + s + ' ') || text.includes(' ' + s + 's ') ? 1 : text.includes(' ' + s) ? .6 : 0;
  const TITLE = 0, WHO = 1, INSIDE = 3, NOTE = 4, PAGE = 5, WEIGHT = [9, 6, 4, 3, 2];

  return (books, stages, kinds, terms = []) => {
    const deep = terms.map(hay), names = deep.map(t => t.split(' | ')[0].trim());
    const all = books.map(b => ({ b, text: [
      `${b.t} ${b.sp || ''}`, `${b.line} ${b.org || ''} ${b.code || ''} ${(b.code || '').replace(/ /g, '')}`, `${stages[b.s].name} ${kinds[b.k]}`, b.inside.join(' | '),
      `${b.n} ${b.size} ${b.lang || ''} ${/^(almost )?nothing/i.test(b.needs || '') ? b.needs : ''}`].map(hay) }));
    const lexicon = new Map(), note = (t, n) => { for (const w of t.split(' ')) if (w.length > 3 && /^[a-z]/.test(w)) lexicon.set(w, Math.max(lexicon.get(w) || 0, n)) };
    for (const a of all) a.text.forEach((t, i) => note(t, WEIGHT[i])); for (const t of deep) note(t, 1);
    const PHRASES = [...Object.keys(SAME), ...names].filter(p => p.includes(' '));

    /* one idea per thing asked for: a known phrase or a hyphenated word stays together, the rest goes word by word */
    function ask(q) {
      q = british(plain(q)); let left = ' ' + split(q).join(' ') + ' '; const ideas = [];
      for (const p of [...PHRASES, ...(q.match(JOINED) || []).filter(t => t.includes('-')).map(t => t.replace(/[-.]/g, ' '))].sort((a, b) => b.length - a.length)) {
        const at = [' ' + p + ' ', ' ' + p + 's '].map(s => left.indexOf(s)), i = Math.max(...at); if (i < 0) continue;
        const n = p.length + (at[0] < 0 ? 3 : 2); ideas.push([i, idea(p)]); left = left.slice(0, i) + ' '.repeat(n) + left.slice(i + n);
      }
      const words = [...left.matchAll(/\S+/g)].map(m => [m.index, m[0]]), big = words.filter(([, w]) => !LITTLE.has(w));
      ideas.push(...(big.length || ideas.length ? big : words).map(([i, w]) => [i, idea(w)]));
      return ideas.sort((a, b) => a[0] - b[0]).map(x => x[1]);
    }
    function idea(word) {
      const alts = new Map([[word, 1]]), add = (s, n) => alts.has(s) || alts.set(s, n), one = word.length > 3 && /[^s]s$/.test(word) ? word.slice(0, -1) : word;
      add(one, 1); add(one.replace(/^([a-z]+)(\d+)$/, '$1 $2'), 1); if (word.includes(' ')) add(word.replace(/ /g, ''), 1);
      for (const s of [...(SAME[word] || []), ...(SAME[one] || [])]) add(s, .8);
      // a short word such as RAG or MIT has to match whole wherever some book has it whole; until then its first letters will do
      return { word, alts: [...alts], strict: word.length < 4 && all.some(a => a.text.some(t => has(t, word) === 1)) };
    }
    function rate(ideas, wide) {
      return all.map(a => {
        let n = a.b.core ? .5 : 0, got = 0; const where = [];
        for (const { word, alts, strict } of ideas) {
          let best = 0, at, by; const shown = new Set();
          for (const [s, w] of alts) a.text.forEach((t, i) => { let v = has(t, s); if (v && !(v < 1 && s.length < 4 && (strict || s !== word))) { shown.add(i); v *= WEIGHT[i] * w; if (v > best) [best, at, by] = [v, i, s] } });
          if (wide && !best) (a.b.x || []).forEach((t, i) => { for (const [s, w] of alts) { const v = has(deep[t], s) === 1 ? w * (i < 3 ? 1.8 : i < 8 ? 1.4 : 1) : 0; if (v > best) [best, at, by] = [v, PAGE, terms[t]] } });
          if (!best) continue;
          got++; n += best; if (at === PAGE) where.push(['page', by]); else if (![TITLE, WHO, NOTE].some(i => shown.has(i)) && shown.has(INSIDE)) where.push(['inside', a.b.inside.find(l => has(hay(l), by)) || by]);
        }
        return { b: a.b, text: a.text, n, got, where };
      });
    }
    function search(q) {
      let ideas = ask(q), fixed = null; const phrase = ' ' + split(q).join(' ');
      const nothing = { list: [], fixed: null, close: null }; if (!ideas.length) return nothing;
      const finish = (l, close) => ({ fixed, close, list: l.map(({ b, text, n, got, where }) => ({ b, got, where, n: n + (phrase.lastIndexOf(' ') > 0 ? text[TITLE].includes(phrase) ? 6 : text.some(t => t.includes(phrase)) ? 3 : 0 : 0) })).sort((a, z) => z.got - a.got || z.n - a.n) });
      const every = wide => rate(ideas, wide).filter(r => r.got === ideas.length);
      const pass = () => { const r = every(); return r.length > 7 ? r : every(true) }; // the terms from the pages themselves only help when the cards give few answers
      // a long question that few books answer in full goes on with those that miss one word
      const answer = r => { const few = ideas.length > 2 && r.length < 4, more = few ? rate(ideas, true).filter(x => x.got === ideas.length - 1) : []; return finish([...r, ...more], more.length ? r.length : null) };
      let r = pass(); if (r.length) return answer(r);
      // a word that no book has: a slip of the finger?
      ideas = ideas.map(i => {
        if (i.word.length < 4 || i.word.includes(' ') || rate([i], true).some(r => r.got)) return i;
        const max = i.word.length < 8 ? 1 : 2; let best = [max + 1, 0, ''];
        for (const [w, n] of lexicon) if (w[0] === i.word[0]) { const d = apart(i.word, w, max); if (d < best[0] || (d === best[0] && n > best[1])) best = [d, n, w] }
        if (best[0] > max) return i; fixed = [i.word, best[2]]; return idea(best[2]);
      });
      if (fixed && (r = pass()).length) return answer(r);
      const near = rate(ideas, true).filter(r => r.got), most = Math.max(0, ...near.map(r => r.got));
      return ideas.length > 1 && most ? finish(near.filter(r => r.got === most), 0) : nothing;
    }
    return { search };
  };
})();
if (typeof module !== 'undefined') module.exports = Find;

/* Counting, with GoatCounter (goatcounter.com): one small request for each visit or press. It sets no cookies and stores no IP addresses; it keeps totals.
   It stays off when the page was built without a GoatCounter code, on your own machine, in scripted browsers,
   and for anyone whose browser asks not to be tracked. To leave out your own visits, open the page once with #toggle-goatcounter at the end. */
const Count = (() => {
  const to = document.documentElement.dataset.count, n = navigator;
  let mine = false; // GoatCounter's own switch, kept under its own name, so that the link in its settings works here too
  if (to) try {
    mine = localStorage.getItem('skipgc') === 't';
    if (location.hash === '#toggle-goatcounter') { mine = !mine; mine ? localStorage.setItem('skipgc', 't') : localStorage.removeItem('skipgc'); addEventListener('load', () => setTimeout(() => alert(mine ? 'Visits from this browser are no longer counted. Open this link again to count them.' : 'Visits from this browser are counted again.'), 600)) }
  } catch { /* no storage in this window */ }
  const off = !to || mine || n.webdriver || n.globalPrivacyControl || n.doNotTrack === '1' || /^(localhost$|127\.|\[::1])/.test(location.hostname);
  const seen = f => document.visibilityState === 'visible' ? f() : document.addEventListener('visibilitychange', () => seen(f), { once: true }); // a tab that nobody has looked at yet is not a visit
  const send = v => { if (!off) seen(() => { try { const url = to + '?' + new URLSearchParams(v); if (!n.sendBeacon?.(url)) new Image().src = url } catch { /* counting never gets in the way */ } }) };
  const from = () => { try { const o = new URL(document.referrer).origin; return o === location.origin ? '' : o } catch { return '' } }; // the site a visitor came from, never the page
  return {
    visit: (page, title) => send({ p: page, t: title, r: from() }),
    press: (what, title = '') => send({ p: what, t: title, e: 'true' }),
  };
})();

/* The free shelf: packs the books onto shelves, and lets you take one down, look inside it, find one, and keep track of what you have read. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { books: B, stages: STAGES, kinds: KINDS, tags: TAGS, terms: TERMS } = JSON.parse($('#data').textContent);
const root = document.documentElement, bay = $('#bay'), hand = $('#hand'), stage = $('#stage'), info = $('#info'), path = $('#path'), map = $('#map'), field = $('#q'), list = $('#list');
const still = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 860px)');
const byId = new Map(B.map((b, i) => [b.id, Object.assign(b, { i })])), steps = B.filter(b => b.core).map((b, i) => Object.assign(b, { step: i + 1 }));
const books = n => n === 1 ? '1 book' : n + ' books';

/* ── what this browser remembers ── */
const keep = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('shelf.' + k)) ?? d } catch { return d } },
  set(k, v) { try { localStorage.setItem('shelf.' + k, JSON.stringify(v)) } catch { /* a private window: everything works, it just forgets */ } },
};
const read = new Map(Object.entries(keep.get('read', {})));
const todo = () => steps.find(b => !read.has(b.id)) || B.find(b => !read.has(b.id));

/* ── which books, in what order ── */
const now = { show: 'all', sort: 'path', held: null, lead: '' };
let hits = [], where = new Map(), shown = [], rows = []; // hits: the books found, best first; where: what matched, when the card would not show it
const SHOW = { all: () => true, path: b => b.core, todo: b => !read.has(b.id), read: b => read.has(b.id), found: b => hits.includes(b) };
const SORT = {
  path: { of: b => b.s, name: k => STAGES[k].name, line: k => STAGES[k].line, no: k => k + 1, by: () => 0 },
  time: { of: b => [60, 300, 1200, 3600, 1e9].findIndex(m => b.min < m), name: k => ['Under an hour', '1 to 5 hours', '5 to 20 hours', '20 to 60 hours', 'Over 60 hours'][k], by: (a, b) => a.min - b.min },
  date: { of: b => Math.max(b.y, 2023), name: k => k > 2023 ? String(k) : 'Before 2024', by: (a, b) => b.y - a.y },
  best: { of: () => 0, name: () => 'Found', line: () => 'Best match first', by: (a, b) => hits.indexOf(a) - hits.indexOf(b) },
  kind: { of: b => Object.keys(KINDS).indexOf(b.k), name: k => Object.values(KINDS)[k], tag: k => Object.values(TAGS)[k], by: (a, b) => SORT.kind.of(a) - SORT.kind.of(b) },
};
function groups() {
  const S = SORT[now.sort], out = new Map();
  for (const b of B.filter(SHOW[now.show]).sort((a, c) => S.by(a, c) || a.i - c.i)) {
    const k = S.of(b); if (!out.has(k)) out.set(k, { name: S.name(k), tag: S.tag?.(k) ?? S.name(k), line: S.line?.(k), no: S.no?.(k), books: [] });
    out.get(k).books.push(b);
  }
  return [...out.values()];
}

/* ── packing shelves ── */
let k = 1, unit = 1; // how much the shelves are scaled, and what turns a measured box into screen pixels (older Safari reports boxes inside `zoom` unscaled)
const box = e => { const r = e.getBoundingClientRect(); return unit === 1 ? r : new DOMRect(r.x * unit, r.y * unit, r.width * unit, r.height * unit) };
const GAP = 22, PLATE = 162; // room between sets, and the narrowest set, so that a brass plate always fits under it
function pack(sets, W) {
  const width = s => Math.max(PLATE, s.books.reduce((n, b) => n + b.w, 0)), total = r => r.reduce((n, s) => n + width(s), GAP * (r.length - 1));
  const out = []; let row = [];
  for (const g of sets) g.books.forEach((b, j) => {
    const last = row.at(-1), same = last?.g === g;
    const next = same ? [...row.slice(0, -1), { ...last, books: [...last.books, b] }] : [...row, { g, books: [b], more: j > 0 }];
    // a new set starts here only if two of its books fit, so that its plate never hangs alone at the end of a shelf
    const alone = !same && row.length && g.books[j + 1] && total([...row, { g, books: [b, g.books[j + 1]] }]) > W;
    if (row.length && (alone || total(next) > W)) { out.push(row); row = [{ g, books: [b], more: j > 0 }] } else row = next;
  });
  if (row.length) out.push(row);
  // where a shelf has room to spare, the last paperback of a set leans on its neighbour
  for (const r of out) {
    let free = W - total(r);
    for (const s of r) { s.w = width(s); const b = s.books.at(-1), need = b.h * .075 + 8; if (s.books.length > 1 && !BIND[b.b].hard && need <= free) { s.lean = true; free -= need; s.w = Math.max(PLATE, s.w + b.h * .075) } }
    r.free = free;
  }
  return out;
}
const slot = (b, lean) => `<button class="${cls(b)}${lean ? ' lean' : ''}${read.has(b.id) ? ' got' : ''}${now.held === b.id || away.has(b.id) ? ' gone' : ''}" data-id="${b.id}" style="${vars(b)};--r:${(b.seed % 7 - 3) * .7}deg" tabindex="-1" aria-label="${esc(b.t)}. ${esc(b.line)}. ${b.tm}.${b.step ? ` Step ${b.step} of the short path.` : ''}"><span class="sp">${b.face ??= spine(b)}</span>${b.step ? `<i class="slip">${b.step}</i>` : ''}<i class="rib"></i></button>`;
function plate(s, room = 0) {
  if (s.more) return `<div class="plate cont" style="width:${s.w}px">${esc(s.g.name)}, continued</div>`;
  const brass = Type.width((s.g.no ? s.g.no + ' ' : '') + s.g.name, 'Besley', 650) * 14.5 + 48, words = s.g.line ? Type.width(s.g.line, 'Libre Franklin', 500) * 14 : 0;
  return `<div class="plate" style="width:${s.w + room}px"><b>${s.g.no ? `<span>${s.g.no}</span>` : ''}${esc(s.g.name)}</b>${words && brass + 15 + words <= s.w + room ? `<em>${esc(s.g.line)}</em>` : ''}</div>`;
}
let width = 0;
function build() {
  const side = small.matches ? 13 : 19; k = +getComputedStyle(root).getPropertyValue('--k') || 1;
  width = bay.clientWidth; shown = groups(); rows = pack(shown, (width - parseFloat(getComputedStyle(bay).paddingLeft) * 2) / k - side * 2);
  const spare = now.show === 'all' && rows.at(-1)?.free > 262 ? `<p class="spare"><b>Room for one more</b>Know a good free one that isn’t here? <a href="${post('@xjli1972 This one belongs on the free shelf: ')}" target="_blank" rel="noopener">Suggest it on X</a>.</p>` : '';
  bay.innerHTML = rows.map((r, n) => `<div class="row"><div class="books">${r.map(s => `<div class="set" role="group" aria-label="${esc(s.g.name)}" style="min-width:${PLATE}px">${s.books.map((b, i) => slot(b, s.lean && i === s.books.length - 1)).join('')}</div>`).join('')}${n === rows.length - 1 ? spare : ''}</div><div class="board">${r.map((s, i) => plate(s, i === r.length - 1 ? Math.max(0, r.free - 6) : 0)).join('')}</div></div>`).join('')
    || `<p class="nothing">${now.show === 'read' ? 'You haven’t marked anything as read yet.' : 'You’ve read everything here.'} <button data-all>Show all ${B.length} books</button></p>`;
  const one = $('.row', bay); unit = one && Math.abs(one.getBoundingClientRect().width * k - bay.clientWidth + parseFloat(getComputedStyle(bay).paddingLeft) * 2) < 2 && k !== 1 ? k : 1;
  rove(at(todo()?.id) || $('.bk', bay)); chart(); mark(); spy();
}
const at = id => id && $(`.bk[data-id="${CSS.escape(id)}"]`, bay);

/* change the order or the selection: every book slides to its new place */
function arrange() {
  const old = still.matches || listed() ? null : new Map($$('.bk', bay).map(e => [e.dataset.id, box(e)]).filter(([, r]) => r.bottom > -300 && r.top < innerHeight + 300));
  build(); relist();
  if (!old) return;
  bay.classList.add('moving');
  let n = 0;
  for (const e of $$('.bk', bay)) {
    const a = old.get(e.dataset.id), z = box(e), seen = z.bottom > -100 && z.top < innerHeight + 100;
    if (!a && !seen) continue;
    const far = innerHeight * .9, dx = a ? a.left - z.left : 0, dy = a ? Math.max(-far, Math.min(far, a.top - z.top)) : 34;
    if (a && Math.hypot(dx, dy) < 1) continue;
    e.animate([{ translate: `${dx / k}px ${dy / k}px`, opacity: a ? 1 : 0 }, { opacity: 1, offset: .5 }, { translate: '0 0' }], { duration: 640, delay: Math.min(n++ * 7, 200), easing: 'cubic-bezier(.4, 0, .15, 1)', fill: 'backwards' });
  }
  setTimeout(() => bay.classList.remove('moving'), 900);
}
function describe() {
  const n = B.filter(b => read.has(b.id)).length, f = $('#show'), s = $('#sort');
  $('[value=read]', f).textContent = n ? `the ${n} I’ve read` : 'what I’ve read'; $('[value=todo]', f).textContent = n ? `the ${B.length - n} I haven’t read` : 'what I haven’t read';
  $('[value=found]', f).hidden = $('[value=found]', f).disabled = now.show !== 'found'; $('[value=found]', f).textContent = hits.length === 1 ? 'the book found' : `the ${hits.length} found`; $('[value=best]', s).hidden = $('[value=best]', s).disabled = now.show !== 'found';
  f.value = now.show; s.value = now.sort;
  for (const e of [f, s]) e.previousElementSibling.textContent = e.selectedOptions[0].textContent;
}

/* ── the small map of the whole shelf ── */
let bars = [];
function chart() {
  map.innerHTML = `<i class="here"></i>` + shown.map((g, i) => { const w = g.books.reduce((n, b) => n + b.w, 0); return `<a href="#${g.books[0].id}" data-g="${i}" style="flex:${w} 1 0;min-width:max-content" aria-label="${esc(g.name)}, ${books(g.books.length)}"><span aria-hidden="true">${esc(g.tag)}</span><i class="slots">${g.books.map(b => `<i data-id="${b.id}" style="--w:${b.w};--h:${Math.round(9 + (b.h - 224) / 75 * 7)}px;--c:${b.c[0]}"></i>`).join('')}</i></a>` }).join('') + `<i class="name"></i>`;
  map.classList.remove('tight'); map.classList.toggle('tight', !small.matches && map.scrollWidth > map.clientWidth + 1); // too narrow for every name: show the books without them
  bars = $$('.slots i', map); mark();
}
/* read, taken and found books look the same on the map, the shelf and the list */
function mark() {
  for (const e of [...bars, ...$$('.bk', bay)]) {
    const id = e.dataset.id, held = now.held === id;
    e.classList.toggle('got', read.has(id)); if (e.matches('.bk')) e.classList.toggle('gone', held || away.has(id)); else e.classList.toggle('held', held); e.classList.toggle('hit', hits.length > 0 && hits.some(b => b.id === id));
  }
  for (const e of $$('.tick', list)) { const d = read.get(e.closest('li').dataset.id); e.setAttribute('aria-pressed', !!d); e.textContent = d ? 'Read ' + day(d) : 'Mark as read' }
  describe();
}
/* which part of the map is on the screen now */
function spy() {
  const top = $('.tools').getBoundingClientRect(); root.classList.toggle('stuck', top.top <= 0 && scrollY > 4);
  const here = $('.here', map); if (!here || !bars.length) return;
  let first, last; const share = new Map(), add = (g, n) => share.set(g, (share.get(g) || 0) + n); // how much of the screen each section fills
  if (listed()) { const on = $$('li[data-id]', list).filter(e => { const r = e.getBoundingClientRect(); return r.height && r.bottom > top.bottom + 20 && r.top < innerHeight - 20 }); const spots = on.map(e => bars.findIndex(b => b.dataset.id === e.dataset.id)); first = bars[Math.min(...spots)]?.dataset.id; last = bars[Math.max(...spots)]?.dataset.id; for (const e of on) add(shown.find(g => g.books.some(b => b.id === e.dataset.id)), 1) }
  else if (rows.length) {
    const r = bay.getBoundingClientRect(), h = box($('.row', bay)).height, n = y => Math.max(0, Math.min(rows.length - 1, Math.floor((y - r.top) / h)));
    const i = n(top.bottom + h * .4), j = n(innerHeight - h * .45); first = rows[i][0].books[0].id; last = rows[j].at(-1).books.at(-1).id; for (const s of rows.slice(i, j + 1).flat()) add(s.g, s.w);
  }
  if (!first) return;
  const m = map.getBoundingClientRect(), a = bars.find(e => e.dataset.id === first).getBoundingClientRect(), z = bars.find(e => e.dataset.id === last).getBoundingClientRect();
  here.style.left = a.left - m.left - 3 + 'px'; here.style.width = z.right - a.left + 6 + 'px';
  const k = shown.indexOf([...share].reduce((a, b) => b[1] > a[1] ? b : a, [null, 0])[0]);
  $$('a', map).forEach((e, i) => { e.classList.toggle('at', i === k); i === k ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current') });
}
let tick; const soon = () => { tick ||= requestAnimationFrame(() => { tick = 0; spy() }) };
addEventListener('scroll', soon, { passive: true });

const smooth = () => still.matches || !root.classList.contains('ready') ? 'instant' : 'smooth'; // someone who comes by a link starts at the book
function goTo(id, shine) {
  if (listed()) return $(`li[data-id="${CSS.escape(id)}"]`, list)?.scrollIntoView({ block: 'center', behavior: smooth() });
  const e = at(id), row = e?.closest('.row'); if (!row) return;
  const r = box(row), t = $('.tools').getBoundingClientRect().bottom;
  if (r.top < t - 6 || r.bottom > innerHeight || shine) row.scrollIntoView({ behavior: smooth(), block: 'start' });
  if (shine) { const p = $$('.plate', row)[$$('.set', row).indexOf(e.parentElement)]; p.classList.remove('shine'); void p.offsetWidth; p.classList.add('shine') }
}
{
  let down = null, moved = false;
  const name = e => { const n = $('.name', map), b = e && byId.get(e.dataset.id); n.classList.toggle('on', !!b); if (!b) return;
    n.textContent = b.t; const m = map.getBoundingClientRect(), r = e.getBoundingClientRect(); n.style.left = Math.max(0, Math.min(m.width - n.offsetWidth, r.left + r.width / 2 - m.left - n.offsetWidth / 2)) + 'px' };
  const under = x => bars.reduce((a, e) => { const r = e.getBoundingClientRect(), d = Math.max(r.left - x, x - r.right, 0); return d < a[0] ? [d, e] : a }, [1e9])[1];
  map.addEventListener('pointerdown', e => { if (e.button) return; down = e.clientX; moved = false });
  map.addEventListener('pointermove', e => {
    if (down !== null && (moved || Math.abs(e.clientX - down) > 5)) { if (!moved) { moved = true; map.setPointerCapture(e.pointerId) } const b = under(e.clientX); name(b); const r = at(b.dataset.id)?.closest('.row'); if (r && !listed()) scrollTo(0, scrollY + box(r).top - $('.tools').offsetHeight - 40); return }
    if (e.pointerType === 'mouse') name(e.target.closest('.slots i'));
  });
  const up = () => { if (moved) setTimeout(() => name(null), 500); down = null };
  map.addEventListener('pointerup', up); map.addEventListener('pointercancel', up); map.addEventListener('pointerleave', () => down === null && name(null));
  map.addEventListener('dragstart', e => e.preventDefault());
  map.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return; e.preventDefault(); if (moved) { moved = false; return }
    const b = e.target.closest('.slots i') || (small.matches && e.clientX ? under(e.clientX) : null);
    if (b && !small.matches && !listed()) { goTo(b.dataset.id); take(b.dataset.id) } else goTo(b ? b.dataset.id : shown[a.dataset.g].books[0].id, !b);
  });
}

/* ── taking a book down ── */
const ease = t => t <= 0 ? 0 : t >= 1 ? 1 : t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
/* where a book stands on its shelf when upright, with its lean and its tilt given apart */
function place(e) {
  const tip = e.matches(':hover, :focus-visible') ? -6.5 : 0, lean = e.matches('.lean'); e.classList.add('flat'); const r = box(e); e.classList.remove('flat');
  return { x: r.left + r.width / 2, bottom: Math.max(-60, Math.min(innerHeight + r.height + 60, r.bottom)), height: r.height, tip, lean: lean ? -4.4 : 0, rise: lean ? r.width * .038 : 0 };
}
/* spine first off the shelf, towards you, then across to the hand as it turns to show its cover. Run backwards to put it back. */
function flight(fly, slot, back) {
  const w = fly.offsetWidth, h = fly.offsetHeight, r = fly.getBoundingClientRect(), drop = parseFloat(getComputedStyle(fly).translate.split(' ')[1]) || 0;
  const s = slot.height / (h * 1500 / (1500 - w / 2)), dx = slot.x - r.left - r.width / 2, dy = slot.bottom - .03 * slot.height - (r.top + .97 * r.height - drop), far = Math.hypot(dx, dy), arc = Math.min(54, far * .07), move = [], turn = [];
  for (let n = 0; n <= 30; n++) {
    const t = n / 30, pull = ease(t / .3), go = ease((t - .1) / .9), spin = ease((t - .22) / .78), rest = 1 - ease(t / .4);
    move.push({ transform: `translate(${dx * (1 - go)}px, ${dy * (1 - go) - (8 * pull + arc * Math.sin(Math.PI * go)) * (1 - go ** 4) - slot.rise * rest}px) rotate(${slot.lean * rest}deg) scale(${s * (1 + .1 * pull) * (1 - go) + go})` });
    turn.push({ transform: `rotateX(${slot.tip * rest}deg) rotateY(${90 - 59 * spin}deg)` });
  }
  if (back) { move.reverse(); turn.reverse() }
  const o = { duration: (back ? 560 : 780) + Math.min(220, far * .2), easing: 'linear', fill: 'both' };
  return [fly.animate(move, o), fly.firstElementChild.animate(turn, o)];
}
const inAir = f => f?.anims?.[0].playState === 'running';
function volumeOf(b) {
  const room = stage.clientHeight - 41, z = Math.min(1.24 * Math.max(1, k), (room - 10) / (b.h * 1.05), (stage.clientWidth - 24) / (b.W * .86 + b.w * .52));
  const fly = document.createElement('div'); fly.className = 'fly'; fly.setAttribute('aria-hidden', 'true'); fly.innerHTML = volume(b, b.i + 1);
  fly.style.cssText = `width:${b.W * z}px;height:${b.h * z}px;margin-left:${-b.W * z / 2}px`; fly.firstElementChild.style.zoom = z; fly.dataset.z = z;
  return fly;
}
let fly = null, refocus = null; // the book in the hand, and the book whose place gets the focus once it is back
const away = new Set();         // books on their way back to the shelf
function take(id, { lead, quiet, focus = true } = {}) {
  const b = byId.get(id); if (!b) return; if (now.held === id) return small.matches && hand.classList.add('up');
  const from = at(id), slot = from && !listed() ? place(from) : null; caption(null);
  closeCover(); tell(b, lead); lay(fly, now.held); now.held = id; refocus = null; // on a phone the sheet is as tall as its text, so fill it before measuring anything
  hand.classList.add('full'); path.hidden = true; stage.hidden = info.hidden = $('.keys', hand).hidden = false; stage.classList.remove('leaving');
  if (small.matches) { hand.classList.add('up'); $('#veil').classList.add('on') }
  const f = fly = volumeOf(b), calm = still.matches || quiet || !slot; stage.append(f); stage.classList.toggle('got', read.has(id));
  if (!calm) { f.classList.add('air'); f.anims = flight(f, slot); f.anims[0].finished.then(() => { f.classList.remove('air'); f.anims.forEach(a => a.cancel()) }, () => {}); info.animate([{ opacity: 0, transform: 'translateY(9px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 240, easing: 'ease-out', fill: 'backwards' }) }
  else if (!quiet) f.animate([{ opacity: 0 }, { opacity: 1 }], 200);
  mark(); neighbours(); if (from) rove(from);
  if (!quiet) { address(id); if (focus) $('h2', info).focus({ preventScroll: true }) }
}
/* send a book back to its place on the shelf */
function lay(f, id) {
  if (!f) return; const to = at(id); f.classList.add('back'); away.add(id);
  const land = () => {
    f.remove(); away.delete(id); mark(); if (!now.held && !$('.fly', stage)) { stage.classList.remove('leaving'); if (!path.hidden) stage.hidden = true }
    if (refocus === id) { refocus = null; if (document.activeElement === document.body) (at(id) || field).focus({ preventScroll: true }) }
  };
  if (still.matches || !to || listed()) return f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }).finished.then(land, land);
  const turned = inAir(f); // still on its way out: send it back the way it came
  if (turned) f.anims.forEach(a => a.reverse()); else f.anims = flight(f, place(to), true);
  f.anims[0].finished.then(land, land);
  // the page may scroll while the book is in the air, so it keeps heading for its own place
  const gap = () => box(at(id) || to).bottom - stage.getBoundingClientRect().bottom, start = gap(), all = f.anims[0].effect.getTiming().duration;
  (function follow() { if (!f.isConnected) return; const t = f.anims[0].currentTime / all; f.style.marginBottom = (start - gap()) * (turned ? 1 - t : t) + 'px'; requestAnimationFrame(follow) })();
}
function putBack({ focus = true, silent } = {}) {
  const id = now.held; if (!id) return; closeCover(); now.held = null; if (focus) refocus = id; lay(fly, id); fly = null; mark();
  hand.classList.remove('full', 'up'); stage.classList.remove('got'); $('#veil').classList.remove('on'); address(null, silent);
  if (!small.matches && !listed()) { route(); if (!still.matches) path.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 160, fill: 'backwards' }) }
  if (focus) document.activeElement?.blur();
}
const order = () => shown.flatMap(g => g.books);
function step(d) { const all = order(), i = all.findIndex(b => b.id === now.held), b = all[i + d]; if (b) { take(b.id, { focus: false }); if (!small.matches) goTo(b.id) } }
function neighbours() { const all = order(), i = all.findIndex(b => b.id === now.held); $$('.turn', hand).forEach((e, n) => { const b = all[i + (n ? 1 : -1)]; e.disabled = i < 0 || !b; e.setAttribute('aria-label', b ? `${n ? 'Next' : 'Previous'}: ${b.t}` : n ? 'Next book' : 'Previous book') }) }

/* ── what we say about it ── */
const day = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const here = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10) };
const local = /^(localhost|127\.|\[::1])/.test(location.hostname) || location.protocol === 'file:';
const link = id => location.origin + location.pathname + (id ? '#' + id : '');
const post = (text, id) => 'https://x.com/intent/post?' + new URLSearchParams(local ? { text } : { text, url: link(id) });
const onPath = b => `Step ${b.step} of ${steps.length} on <button data-do="path">the short path</button>`;
const stamp = b => { const d = read.get(b.id); return `<button class="mark-read${d ? ' stamped' : ''}" data-do="read" aria-pressed="${!!d}"${d ? ` title="Take the stamp off" aria-label="Read on ${day(d)}. Take the stamp off."` : ''}>${d ? `<span><small>Read</small>${day(d).toUpperCase()}</span>` : 'Mark as read'}</button>` };
function lead(b) {
  if (read.has(b.id) && b.step) { const n = steps.find(x => !read.has(x.id)); return n ? `Next on the short path: <button data-take="${n.id}">${esc(n.t)}</button>` : 'You’ve finished the short path.' }
  return (now.lead ? esc(now.lead) + '. ' : esc(STAGES[b.s].name) + (b.step ? '. ' : '')) + (b.step ? onPath(b) : '');
}
/* a search can match the contents, or a term that only the book's own pages use: then say so */
function found(b, row) {
  const w = where.get(b.id) || [], and = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l.at(-1), of = k => [...new Set(w.filter(x => x[0] === k).map(x => x[1]))], inside = of('inside'), page = of('page');
  const text = [inside.length && `its contents: ${esc(and(inside))}`, page.length && `its own pages: ${esc(and(page))}`].filter(Boolean).join('; ');
  return !text ? '' : row ? `<br>Found in ${text}` : `<dt>Found in</dt><dd>${text}</dd>`;
}
let guest = false; // came through a link to one book, and has never seen the welcome card
function tell(b, first) {
  now.lead = first || '';
  info.innerHTML = `<p class="lead">${lead(b)}</p><h2 tabindex="-1">${esc(b.t)}</h2><p class="who">${esc(b.line)}</p><p class="why">${esc(b.n)}</p>
<div class="acts"><a class="do" data-tally="open-${b.id}" href="${esc(b.u)}" target="_blank" rel="noopener">${esc(b.go)}</a>${stamp(b)}</div>
<dl class="facts"><dt>Contains</dt><dd>${esc(b.size)}</dd><dt>Time</dt><dd>${esc(b.tm)}${b.how ? ' ' + esc(b.how) : ''}</dd><dt>Before it</dt><dd>${esc(b.needs)}</dd>${b.free === 'All of it' ? '' : `<dt>Free</dt><dd>${esc(b.free)}</dd>`}${b.lang ? `<dt>Language</dt><dd>${esc(b.lang)}</dd>` : ''}${found(b)}</dl>
<p class="more">${b.v ? `<a data-tally="open-${b.id}" href="${esc(b.v)}" target="_blank" rel="noopener">Lectures</a>` : ''}<button data-do="copy">Copy link</button><a data-tally="share-${b.id}" href="${esc(post(`“${b.t}” is free. It’s on the free shelf for AI engineers.`, b.id))}" target="_blank" rel="noopener">Share on X</a><button class="put" data-do="put">Put it back</button></p>${guest ? `<p class="keeper">Xiaojun Li keeps this shelf. <a data-tally="follow-book" href="https://x.com/intent/follow?screen_name=xjli1972" target="_blank" rel="noopener">Follow on X</a></p>` : ''}`;
  info.scrollTop = 0; requestAnimationFrame(edge);
}
/* fade the last line when there is more to scroll to */
const edge = () => { for (const e of [info, path]) e.classList.toggle('more-below', e.scrollHeight - e.clientHeight - e.scrollTop > 6) };
for (const e of [info, path]) e.addEventListener('scroll', edge, { passive: true });
function setRead(id, on) {
  on ? read.set(id, here()) : read.delete(id); keep.set('read', Object.fromEntries(read)); mark();
  if (now.held === id) {
    const b = byId.get(id), old = $('.mark-read', info), had = old.contains(document.activeElement); old.outerHTML = stamp(b); if (on) $('.mark-read', info).classList.add('fresh'); if (had) $('.mark-read', info).focus();
    $('.lead', info).innerHTML = lead(b); stage.classList.toggle('got', on);
  }
  say(on ? 'Marked as read' : 'Mark removed');
}
/* the short path: shown whenever the hand is empty */
function route() {
  const n = steps.filter(b => read.has(b.id)).length, left = steps.filter(b => !read.has(b.id)).reduce((m, b) => m + b.min, 0);
  path.innerHTML = `<h2 tabindex="-1">The short path</h2><p>${n === steps.length ? `You’ve read all ${n}. The rest of the shelf is for going further.` : n ? `${n} of ${steps.length} read, about ${Math.round(left / 60)} hours to go.` : `${steps.length} of the ${B.length}, about ${Math.round(left / 60)} hours in all. Take them in this order, and use the rest of the shelf when you need more on something.`}</p>
<ol>${steps.map(b => `<li class="${read.has(b.id) ? 'got' : ''}"><button data-take="${b.id}"><b>${b.step}</b><span>${esc(b.t)}</span><small>${b.short}</small></button></li>`).join('')}</ol>`;
  const flying = !!$('.fly', stage); path.hidden = false; info.hidden = $('.keys', hand).hidden = true; stage.hidden = !flying; stage.classList.toggle('leaving', flying); requestAnimationFrame(edge);
}
const say = t => { $('#say').textContent = ''; setTimeout(() => $('#say').textContent = t, 30) };
hand.addEventListener('click', async e => {
  const t = e.target.closest('[data-take]'), d = e.target.closest('[data-do]')?.dataset.do;
  if (t) { goTo(t.dataset.take); return take(t.dataset.take) }
  if (d === 'read') setRead(now.held, !read.has(now.held));
  if (d === 'put') putBack();
  if (d === 'path') { putBack({ focus: false }); if (small.matches) { now.show = 'path'; arrange(); goTo(steps[0].id) } else $('h2', path).focus({ preventScroll: true }) }
  if (d === 'copy') { const c = e.target.closest('button'); try { await navigator.clipboard.writeText(link(now.held)); c.textContent = 'Copied'; say('Link copied') } catch { c.textContent = 'Copy failed' } setTimeout(() => c.textContent = 'Copy link', 1600) }
  if (d === 'look') cover();
  if (d === 'prev' || d === 'next') step(d === 'next' ? 1 : -1);
  if (e.target.closest('.fly') && !e.target.closest('.back')) cover();
});

/* ── looking inside ── */
const look = $('.look', hand);
function cover() { fly?.firstElementChild.classList.contains('open') ? closeCover() : openCover() }
function openCover() {
  if (!fly) return; const b = byId.get(now.held), f = fly, v = f.firstElementChild, z = +f.dataset.z, ol = $('ol', v), leaf = ol.parentElement;
  // set the page as large as its contents allow, and never cut a line in half
  let fs = 11; const over = () => leaf.scrollHeight > leaf.clientHeight + 1; ol.style.fontSize = fs + 'px'; while (over() && fs > 7.5) ol.style.fontSize = (fs -= .25) + 'px';
  while (over() && ol.children.length > 3) { ol.classList.add('cut'); ol.replaceChildren(...[...ol.children].slice(0, -1)) }
  const rest = [...info.children].filter(e => !e.matches('.lead, h2, .who')), top = Math.min(...rest.map(e => e.offsetTop)) - info.offsetTop, acts = $('.acts', info), beside = info.offsetLeft > stage.offsetWidth / 2; // on a phone turned sideways the text is beside the book, not under it
  const view = innerHeight - (small.matches ? 90 : $('.tools').offsetHeight) - 60, base = b.h * z, room = small.matches ? Math.max(350, stage.clientHeight + info.clientHeight - (acts.offsetTop + acts.offsetHeight - info.offsetTop - top) - 84) : view; // on a phone the buttons stay in view under it
  const k = Math.max(1, Math.min(view, room, Math.max(stage.clientHeight - 20, 408), base * (stage.clientWidth - 10) / (b.W * z), beside ? stage.clientHeight - 6 : 1e4) / base), low = base * k - stage.clientHeight + 20, drop = low > 12 && !beside ? low : 0;
  stage.style.setProperty('--drop', drop + 'px'); f.style.scale = k; f.dataset.k = k; hand.classList.add('reading'); v.classList.add('open');
  // the page repeats the title, so the open book may cover it; the note and the buttons move to just below the board
  info.style.setProperty('--down', (drop && drop + 20 - top) + 'px'); info.classList.toggle('under', drop > 0); info.scrollTop = 0; setTimeout(edge, 540);
  look.textContent = 'Close it'; look.setAttribute('aria-expanded', 'true'); say(`Inside: ${b.inside.join('. ')}`);
  // once it has come to rest, lay it out at the larger size so that the type is sharp
  setTimeout(() => { if (f === fly && v.classList.contains('open')) sizeTo(f, b, z * k, 1) }, still.matches ? 20 : 900);
}
function sizeTo(f, b, z, k) {
  f.style.transition = 'none'; f.style.width = b.W * z + 'px'; f.style.height = b.h * z + 'px'; f.style.marginLeft = -b.W * z / 2 + 'px'; f.firstElementChild.style.zoom = z; f.style.scale = k;
  void f.offsetWidth; f.style.transition = '';
}
function closeCover() {
  const v = fly?.firstElementChild; if (!v?.classList.contains('open')) return false;
  sizeTo(fly, byId.get(now.held), +fly.dataset.z, fly.dataset.k); fly.style.scale = ''; stage.style.removeProperty('--drop'); v.classList.remove('open'); info.classList.remove('under'); info.style.removeProperty('--down'); setTimeout(edge, 540);
  setTimeout(() => fly?.firstElementChild.classList.contains('open') || hand.classList.remove('reading'), 500); look.textContent = 'Look inside'; look.setAttribute('aria-expanded', 'false'); return true;
}
/* the book turns a little to follow the pointer */
stage.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !fly || inAir(fly) || still.matches) return; const r = stage.getBoundingClientRect(); fly.firstElementChild.style.setProperty('--turn', ((e.clientX - r.left) / r.width - .5) * -20 + 'deg') });
stage.addEventListener('pointerleave', () => fly?.firstElementChild.style.removeProperty('--turn'));
/* on a phone, pull the sheet down to put the book back */
{
  let y0 = null, dy = 0;
  stage.addEventListener('pointerdown', e => { if (small.matches && e.isPrimary) { y0 = e.clientY; dy = 0 } });
  addEventListener('pointermove', e => { if (y0 === null || !e.isPrimary) return; dy = Math.max(0, e.clientY - y0); if (dy > 6) hand.style.translate = `0 ${dy}px` });
  const end = () => { if (y0 === null) return; y0 = null; if (dy > 6) { hand.animate([{ translate: `0 ${dy}px` }, { translate: '0 0' }], { duration: 260, easing: 'ease-out' }); hand.style.translate = ''; if (dy > 84) putBack() } };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
}
$('#veil').addEventListener('click', () => putBack());
$('.shut-hand', hand).addEventListener('click', () => putBack());

/* ── the address bar: every book has its own link, and on a phone the back button puts it back ── */
let pushed = false;
const TITLE = document.title;
function address(id, silent) {
  document.title = id ? byId.get(id).t + ' | The free shelf' : TITLE;
  if (silent) return;
  if (small.matches && id && !pushed) { history.pushState({ book: 1 }, '', '#' + id); pushed = true; return }
  if (!id && pushed) { pushed = false; history.back(); return }
  history.replaceState(history.state, '', id ? '#' + id : location.pathname + location.search);
}
addEventListener('popstate', () => { if (pushed && now.held) { pushed = false; putBack({ silent: true }) } });
addEventListener('hashchange', () => { const id = decodeURIComponent(location.hash.slice(1)); if (byId.has(id) && id !== now.held) { goTo(id); take(id) } });

/* ── the shelf under the pointer and the keyboard ── */
const cap = Object.assign(document.createElement('p'), { className: 'cap' }); cap.setAttribute('aria-hidden', 'true');
function caption(e) {
  if (!e) return cap.remove(); const b = byId.get(e.dataset.id), row = e.closest('.books');
  cap.innerHTML = `<b>${esc(b.t)}</b>${esc(b.maker)}, ${b.tm.toLowerCase()}`; row.append(cap);
  cap.style.left = Math.max(14, Math.min(row.offsetWidth - cap.offsetWidth - 14, (box(e).left - box(row).left) / k)) + 'px';
}
let tab; function rove(e) { if (!e) return; if (tab) tab.tabIndex = -1; tab = e; tab.tabIndex = 0 }
bay.addEventListener('click', e => { const b = e.target.closest('.bk'); if (b) take(b.dataset.id); if (e.target.closest('[data-all]')) { all(); arrange() } });
bay.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') caption(e.target.closest('.bk')) });
bay.addEventListener('pointerleave', () => caption(null));
bay.addEventListener('focusin', e => { const b = e.target.closest('.bk'); if (b) { rove(b); if (b.matches(':focus-visible')) caption(b) } });
bay.addEventListener('focusout', () => caption(null));
bay.addEventListener('keydown', e => {
  const el = e.target.closest('.bk'); if (!el || e.metaKey || e.ctrlKey || e.altKey) return;
  const all = $$('.bk:not(.gone)', bay), i = all.indexOf(el), row = el.closest('.row'); let to;
  if (e.key === 'ArrowRight') to = all[i + 1]; else if (e.key === 'ArrowLeft') to = all[i - 1];
  else if (e.key === 'Home') to = $('.bk:not(.gone)', row); else if (e.key === 'End') to = $$('.bk:not(.gone)', row).at(-1);
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { const r = e.key === 'ArrowDown' ? row.nextElementSibling : row.previousElementSibling, x = el.getBoundingClientRect().left; if (r) to = $$('.bk:not(.gone)', r).reduce((a, b) => Math.abs(b.getBoundingClientRect().left - x) < Math.abs(a.getBoundingClientRect().left - x) ? b : a); else e.preventDefault() }
  else return;
  if (to) { e.preventDefault(); to.focus({ preventScroll: true }); goTo(to.dataset.id) }
});
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || root.classList.contains('shut')) return;
  if (e.key === '/' && !e.target.matches('input, select')) { e.preventDefault(); field.focus(); field.select() }
  if (e.key === 'Escape' && now.held && !e.target.matches('input, select')) { if (!closeCover()) putBack() }
  if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && now.held && hand.contains(e.target)) { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); $('h2', info).focus({ preventScroll: true }) }
});

/* ── finding a book ── */
const finder = Find(B, STAGES, KINDS, TERMS);
let spot = -1, wait, remark = '';
const ENTER = matchMedia('(hover: none)').matches ? 'Search' : 'Enter'; // what the key says on a phone
const tip = $('.tip'), EXAMPLES = ['evals', 'KV cache', 'Karpathy', 'CS336'].map(x => `<button data-try>${x}</button>`);
function seek(jump) {
  const q = field.value.trim(), f = $('.find'), r = q ? finder.search(q) : { list: [] }; hits = r.list.map(x => x.b); where = new Map(r.list.map(x => [x.b.id, x.where])); spot = -1;
  remark = r.fixed ? `Showing “${r.fixed[1]}”. Nothing here has “${r.fixed[0]}”.` : r.close == null ? '' : r.close ? `${books(r.close)} ${r.close > 1 ? 'have' : 'has'} all of those words. The rest come close.` : 'No book has all of those words. These come closest.';
  root.classList.toggle('seeking', hits.length > 0 && now.show !== 'found'); f.classList.toggle('on', !!q); $('.wipe', f).hidden = !q; $('.found', f).textContent = q ? `${hits.length} found` : '';
  if (now.show === 'found') { if (!hits.length) all(); arrange() } else { mark(); if (listed()) relist() }
  const inView = order().filter(b => hits.includes(b)).length ? hits.filter(b => order().includes(b)) : [];
  tip.innerHTML = !q ? `Try ${EXAMPLES.slice(0, -1).join(', ')} or ${EXAMPLES.at(-1)}` : !hits.length ? `Nothing here matches “${esc(q)}”. <button data-wipe>Clear the search</button>`
    : (remark ? `<p>${esc(remark)}</p>` : '') + (hits.length === 1 ? `Press ${ENTER} to take it down.` : `<button data-line>Put the ${hits.length} on one shelf</button>or press ${ENTER} to go through them, best first`);
  tip.hidden = q ? now.show === 'found' || (listed() && hits.length > 0) : document.activeElement !== field;
  clearTimeout(wait);
  if (jump && inView.length) wait = setTimeout(() => goTo(inView[0].id), 160);
}
function nextHit(d = 1) {
  const here = order(), found = hits.filter(b => here.includes(b)); if (!found.length) return;
  spot = spot < 0 ? 0 : (spot + d + found.length) % found.length; tip.hidden = true;
  const b = found[spot]; goTo(b.id); if (!listed()) take(b.id, { focus: false }); $('.found').textContent = `${spot + 1} of ${found.length}`; if (small.matches) field.blur(); else field.focus();
}
/* back to the whole shelf, in the order it was in before the search */
let before = 'path'; const all = () => { now.show = 'all'; if (now.sort === 'best') now.sort = before };
const wipe = () => { field.value = ''; const f = now.show === 'found'; if (f) all(); hits = []; seek(); if (f) arrange(); field.focus() };
field.addEventListener('input', () => seek(true));
field.addEventListener('keydown', e => { if (e.key === 'Enter' || (hits.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp'))) { e.preventDefault(); nextHit(e.key === 'ArrowUp' || e.shiftKey ? -1 : 1) } if (e.key === 'Escape') { e.preventDefault(); field.value ? wipe() : field.blur() } });
$('.find').addEventListener('click', e => { if (e.target.closest('[data-try]')) { field.value = e.target.textContent; seek(true); return } if (e.target.closest('.wipe, [data-wipe]')) wipe(); if (e.target.closest('[data-line]')) { now.show = 'found'; before = now.sort; now.sort = 'best'; root.classList.remove('seeking'); tip.hidden = true; arrange(); scrollTo({ top: 0, behavior: smooth() }) } });
tip.addEventListener('mousedown', e => e.preventDefault()); // the field keeps the focus while you press something in the message
$('.find').addEventListener('focusout', e => { if (!$('.find').contains(e.relatedTarget)) tip.hidden = true });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.find')) tip.hidden = true });
for (const e of ['focus', 'click']) field.addEventListener(e, () => { if (!field.value.trim()) seek(); else if (now.show !== 'found' && !(listed() && hits.length)) tip.hidden = false });

/* ── list or shelf, day or evening ── */
const listed = () => root.classList.contains('as-list');
const items = new Map($$('li[data-id]', list).map(e => [e.dataset.id, e]));
function relist() {
  const asked = field.value.trim() && now.show !== 'found', best = asked ? hits.filter(SHOW[now.show]) : [];
  list.replaceChildren(...(asked ? [{ name: 'Found', line: remark || 'Best match first', books: best }] : groups()).map(g => {
    const all = g.books; if (!all.length) return '';
    const s = document.createElement('section'), ul = document.createElement('ul'); s.innerHTML = `<h2>${g.no ? `<span>${g.no}</span>` : ''}${esc(g.name)}</h2><p>${esc(g.line ? g.line : books(all.length))}</p>`; ul.append(...all.map(b => { const li = items.get(b.id), spot = $('.spot', li) || $('.size', li).appendChild(document.createElement('span')); spot.className = 'spot'; spot.innerHTML = asked ? found(b, true) : ''; return li })); s.append(ul); return s;
  }).filter(Boolean));
}
function view(v) {
  const l = v === 'list'; if (l && now.held) putBack({ focus: false }); root.classList.toggle('as-list', l); keep.set('view', v);
  $$('.view button').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v)); if (l) relist(); else if (bay.clientWidth !== width) build(); else if (!now.held && !small.matches) route();
  if (field.value) seek(); $('.jump').textContent = l ? 'Skip to the list' : 'Skip to the shelf'; spy();
}
$('.view').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { view(b.dataset.view); scrollTo(0, Math.min(scrollY, $('.tools').offsetTop)) } });
list.addEventListener('click', e => { if (e.target.closest('.tick')) { const id = e.target.closest('li').dataset.id; setRead(id, !read.has(id)) } });
$('#show').addEventListener('change', e => { if (e.target.value !== 'found') all(); now.show = e.target.value; if (field.value) { field.value = ''; hits = []; seek() } arrange() });
$('#sort').addEventListener('change', e => { now.sort = e.target.value; arrange() });
function light(dim) { dim ? root.dataset.room = 'dim' : delete root.dataset.room; const l = $('.lamp'); l.setAttribute('aria-checked', !dim); l.title = dim ? 'Turn the light on' : 'Dim the room'; $('meta[name=theme-color]').content = dim ? '#222b2a' : '#c5d0cd' }
$('.lamp').addEventListener('click', () => { const dim = root.dataset.room !== 'dim'; light(dim); keep.set('room', dim ? 'dim' : 'day') });

/* ── the doors ── */
const behind = v => { for (const e of [bay, $('.tools'), hand, $('.floor')]) e.inert = v };
function welcome(quick) {
  const n = todo(); if (!n || small.matches || listed()) return; const first = !read.size;
  take(n.id, { lead: first ? 'Start here' : 'Next for you', quiet: quick, focus: false });
}
/* the title and the note beside it are set again for the library: this is how one of them was set until now, to fade out over the new setting */
function ghost(e) {
  const r = e.getBoundingClientRect(), s = getComputedStyle(e), g = e.cloneNode(true), br = $('br', e); g.setAttribute('aria-hidden', 'true'); if (br) $('br', g).style.display = getComputedStyle(br).display;
  Object.assign(g.style, { position: 'fixed', margin: 0, left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', fontSize: s.fontSize, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, textWrap: s.textWrap, pointerEvents: 'none' }); return g;
}
let greeted = false; // the welcome card came up on this visit, and has not been answered yet
function open() {
  if (greeted) { greeted = false; Count.press($('.card .did') ? 'card-entered' : 'card-skipped') }
  keep.set('seen', 1); const h = bay.offsetHeight, go = !still.matches, move = go ? [$('.unit'), $('h1'), $('.intro > p')].map(e => ({ e, a: e.getBoundingClientRect(), fs: parseFloat(getComputedStyle(e).fontSize), old: e.matches('.unit') ? null : ghost(e) })) : [];
  root.classList.add('opening'); root.classList.remove('shut'); measure(); behind(false); if (bay.clientWidth !== width) build();
  if (go) {
    const swing = { duration: 900, easing: 'cubic-bezier(.45, .05, .15, 1)' }, appear = (e, o) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: 380, fill: 'backwards', ...o });
    const fade = (g, o) => g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'both', ...o }).finished.then(() => g.remove());
    let anew = false; // the title breaks in other places now, and may run across the note's old place
    for (const { e, a, fs, old } of move) {
      const z = e.getBoundingClientRect(), r = fs / parseFloat(getComputedStyle(e).fontSize), x = a.left - z.left, y = a.top - z.top, title = e.matches('h1'), same = Math.abs(a.height - z.height * r) < 6 && (title || Math.abs(a.width - z.width * r) < 2);
      if (!a.width || (!title && old && (anew || !same))) { appear(e); if (a.width) { e.after(old); fade(old) } continue }
      e.animate([{ transformOrigin: '0 0', transform: `translate(${x}px, ${y}px) scale(${r})` }, { transformOrigin: '0 0', transform: 'none' }], swing);
      if (title && !same) { anew = true; appear(e, { duration: 150, delay: 90 }); e.after(old); old.animate([{ translate: '0 0' }, { translate: `${-x}px ${-y}px` }], swing); fade(old, { duration: 150, delay: 110 }) }
    }
    bay.style.overflow = 'clip'; bay.animate([{ height: h + 'px' }, { height: Math.max(h, innerHeight) + 'px' }], swing).finished.then(() => { bay.style.overflow = ''; spy() }); for (const e of [$('.tools'), $('.show'), $('.ledge'), $('.keys')]) appear(e);
  }
  setTimeout(() => root.classList.remove('opening'), go ? 1250 : 0); setTimeout(() => { if (!now.held) welcome() }, go ? 620 : 0); if (!small.matches && !now.held) { hand.classList.add('full'); path.hidden = true }
  $('main').focus({ preventScroll: true }); spy();
}
function close() {
  if (listed()) view('shelf'); if (now.held) putBack({ focus: false }); if (now.show !== 'all' || now.sort !== 'path') { now.show = 'all'; now.sort = 'path'; build() }
  scrollTo(0, 0); path.hidden = true; root.classList.add('shut'); measure(); behind(true); $('.enter').textContent = 'Skip to the library'; $$('.card li').forEach(e => e.classList.remove('did'));
  if (!still.matches) $$('.door').forEach((e, i) => e.animate([{ transform: `rotateY(${i ? 116 : -116}deg)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.4, 0, .2, 1)' }));
  $('.card h2').focus({ preventScroll: true });
}
$('.enter').addEventListener('click', open); $('#again').addEventListener('click', close);
$$('.card li a').forEach(a => a.addEventListener('click', () => { a.closest('li').classList.add('did'); $('.enter').textContent = 'Open the library' }));
$$('[data-post]').forEach(a => a.href = post(a.dataset.post));

addEventListener('storage', e => { if (e.key !== 'shelf.read') return; read.clear(); for (const [k, v] of Object.entries(keep.get('read', {}))) read.set(k, v); mark(); if (now.held) { tell(byId.get(now.held), now.lead); stage.classList.toggle('got', read.has(now.held)) } else if (!path.hidden) route() });

/* ── counting ── */
for (const kind of ['click', 'auxclick']) document.addEventListener(kind, e => {
  const a = e.button < 2 && e.target.closest('a[href^="http"]'); if (!a) return;
  const what = a.dataset.tally || (a.closest('.list h3') && 'open-' + a.closest('li').dataset.id); if (what) Count.press(what, byId.get(what.replace(/^\w+-/, ''))?.t);
});

/* ── start ── */
{
  const id = decodeURIComponent(location.hash.slice(1)), how = performance.getEntriesByType('navigation')[0]?.type;
  guest = byId.has(id) && !keep.get('seen'); greeted = root.classList.contains('shut');
  if (!how || how === 'navigate') { Count.visit('/' + (byId.has(id) ? id : ''), byId.get(id)?.t ?? 'The shelf'); if (greeted) Count.press('card-shown') }
}
const redraw = () => { const n = volumeOf(byId.get(now.held)); closeCover(); fly.replaceWith(n); fly = n };
const measure = () => root.style.setProperty('--vw', root.getBoundingClientRect().width + 'px'); // the page itself, so a scrollbar or the space kept for one is left out
let size; addEventListener('resize', () => { cancelAnimationFrame(size); size = requestAnimationFrame(() => {
  measure();
  if (bay.clientWidth !== width && bay.clientWidth) build();
  if (now.held && fly) { redraw(); hand.classList.toggle('up', small.matches); $('#veil').classList.toggle('on', small.matches) }
  if (!small.matches && !now.held && !root.classList.contains('shut') && !listed()) route(); spy(); edge() }) });
const FACES = ['700 20px "Libre Caslon Text"', '400 20px "Libre Caslon Text"', 'italic 400 20px "Libre Caslon Text"', '20px "DM Serif Display"', '760 20px "Archivo Condensed"', '700 20px "Zilla Slab"', '500 20px "Zilla Slab"', '600 20px "IBM Plex Mono"', '700 20px "Josefin Sans"', '400 20px "Josefin Sans"', '650 20px Besley', '500 20px "Libre Franklin"'];
/* wait for the lettering, but not for long: a font that is slow or missing must not keep the shelf away */
const faces = Promise.allSettled(FACES.map(f => document.fonts.load(f))); let late = true;
Promise.race([faces.then(() => late = false), new Promise(r => setTimeout(r, 3000))]).then(() => {
  light(root.dataset.room === 'dim'); const id = decodeURIComponent(location.hash.slice(1)), linked = byId.has(id), l = listed();
  build(); $$('.view button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.view === 'list') === l)); if (l) relist();
  if (root.classList.contains('shut')) behind(true);
  else if (linked && !l) { goTo(id); take(id, { quiet: true }); if (small.matches) pushed = false }
  else if (linked) goTo(id);
  else welcome(true);
  root.classList.add('ready'); spy(); if (!still.matches && !root.classList.contains('shut')) $$('.row', bay).slice(0, 4).forEach(r => r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 340, easing: 'ease-out' }));
  if (late) faces.then(() => { Type.forget(); for (const b of B) b.face = null; build(); if (now.held && fly) redraw() }); // it came after all: set every spine again
});
})();
