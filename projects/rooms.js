/* The pictures on the front page: small pixel rooms, 240 by 104, drawn by this file.
   Each room has two parts. still: everything that never moves, drawn once. live: the few things that do, drawn about eight times a second.
   ROOM.still(name) gives the finished background, ROOM.live(name, brush, seconds) draws the moving parts on top. */
window.ROOM = (() => {
const C = { k: '#0d2136', d: '#10293f', n: '#193b5e', m: '#244b72', w: '#315c87', l: '#4377a6', L: '#6d9cc4', v: '#2c4075', V: '#22325f', u: '#1a2650', g: '#647c88', G: '#47606f', t: '#467b9b', W: '#5aa0e6', a: '#7eeefc', green: '#7fe8a4', dim: '#2c6b66', coral: '#ef8d70', red: '#d9577c', pink: '#f08fd6', lilac: '#a98bff', ice: '#dfeaff' };
let c;                                                                                       // the brush in use
const R = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const box = (x, y, w, h, f, o = C.k) => { R(x, y, w, h, o); R(x + 1, y + 1, w - 2, h - 2, f); };
const unit = (x, y, w, h, f = C.w, hi = C.l) => { box(x, y, w, h, f); R(x + 1, y + 1, w - 2, 1, hi); };                        // a piece of equipment: dark outline, light along the top
const line = (x0, y0, x1, y1, f) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) R(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 1, 1, f); };
const cable = (x0, y0, x1, y1, sag, f, thick = 1) => { let p, q; const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) + sag * 2); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)); if (x !== p || y !== q) R(x, y, thick, thick, f); p = x; q = y; } };
const along = (x0, y0, x1, y1, sag, t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)];
const slits = (x, y, w, n, f = C.k, gap = 2) => { for (let i = 0; i < n; i++) R(x, y + i * gap, w, 1, f); };
const vents = (x, y, n, h, f = C.k, gap = 2) => { for (let i = 0; i < n; i++) R(x + i * gap, y, 1, h, f); };
const disc = (cx, cy, r, f) => { for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt((r + .35) * (r + .35) - y * y)); R(cx - w, cy + y, 2 * w + 1, 1, f); } };
const knob = (x, y, f = C.k) => { R(x + 1, y, 2, 4, f); R(x, y + 1, 4, 2, f); };
const shelf = (y, x0 = 0, x1 = 240) => { const w = x1 - x0; R(x0, y, w, 7, C.k); R(x0, y + 1, w, 1, C.l); R(x0, y + 5, w, 1, C.w); for (let x = x0; x < x1; x += 6) { R(x, y + 3, 2, 1, C.w); R(x + 2, y + 2, 1, 1, C.w); R(x + 3, y + 3, 2, 1, C.w); R(x + 5, y + 4, 1, 1, C.w); } };
const post = (x, y0, y1) => { R(x, y0, 6, y1 - y0, C.k); R(x + 1, y0, 4, y1 - y0, C.w); for (let y = y0 + 1; y < y1; y += 4) R(x + 2, y, 2, 2, C.k); };
const pipe = (x, y0, y1, f = C.w) => { R(x, y0, 5, y1 - y0, C.k); R(x + 1, y0, 3, y1 - y0, f); R(x + 1, y0, 1, y1 - y0, C.l); };
const clamp = (x, y) => { R(x - 1, y, 7, 5, C.k); R(x, y + 1, 5, 1, C.m); };
const rack = (x, y, w, n, seed) => { const r = rnd(seed); for (let i = 0; i < n; i++) { const Y = y + i * 9; unit(x, Y, w, 10); if (r() < .45) { slits(x + 3, Y + 3, Math.round(w * .45), 3); R(x + w - 6, Y + 4, 2, 2, C.dim); } else if (r() < .5) { R(x + 3, Y + 3, w - 14, 4, C.d); for (let k = x + 5; k < x + w - 13; k += 4) R(k, Y + 4, 2, 2, C.m); } else { R(x + 3, Y + 3, 5, 4, C.d); R(x + 10, Y + 3, 5, 4, C.d); vents(x + 18, Y + 3, Math.max(0, Math.floor((w - 26) / 2)), 4); } } };
const screen = (x, y, w, h, f = C.d) => { box(x, y, w, h, C.m); R(x + 1, y + 1, w - 2, 1, C.l); box(x + 3, y + 3, w - 6, h - 6, f); };       // a flat screen with a frame of three
const crt = (x, y, w, h) => { box(x, y, w, h, C.w); R(x + 1, y + 1, w - 2, 1, C.L); R(x + 1, y + 2, 1, h - 3, C.l); box(x + 5, y + 4, w - 10, h - 13, C.d); R(x + 5, y + 4, w - 10, 1, C.k); vents(x + 7, y + h - 6, 5, 3); R(x + w - 10, y + h - 5, 3, 1, C.green); box(x + 3, y + h - 1, w - 6, 4, C.m); return [x + 6, y + 5, w - 12, h - 15]; };
/* letters, 5 high and mostly 3 wide. One figure per row; a second list holds the wide ones. */
const GLYPH = {}, WIDE = { M: [17, 27, 21, 17, 17], W: [17, 17, 21, 27, 17], '&': [12, 18, 12, 19, 13], '@': [14, 21, 23, 16, 14] }, FOUR = { N: [9, 13, 11, 9, 9] };
'A25755 B65656 C34443 D65556 E74647 F74644 G34553 H55755 I72227 J11152 K55655 L44447 O25552 P65644 Q25563 R65655 S34216 T72222 U55557 V55552 X55255 Y55222 Z71247 025552 126227 261247 361216 455711 574616 634652 771222 825252 925316 :02020 ;02024 =07070 +02720 -00700 .00002 ,00024 /11244 ?61202 >42124 _00007 (24442 )21112 %51245 $36736 #57575 *52725 !22202 <12421 [64446 ]31113 \'22000'.split(' ').forEach(g => GLYPH[g[0]] = [...g.slice(1)].map(Number));
const span = ch => WIDE[ch] ? 5 : FOUR[ch] ? 4 : 3, width = str => [...String(str).toUpperCase()].reduce((n, ch) => n + span(ch) + 1, -1);
const text = (str, x, y, f, z = 1) => { c.fillStyle = f; for (const ch of String(str).toUpperCase()) { const n = span(ch), g = WIDE[ch] || FOUR[ch] || GLYPH[ch]; if (g) g.forEach((row, j) => { for (let i = 0; i < n; i++) if (row >> (n - 1 - i) & 1) c.fillRect(Math.round(x) + i * z, Math.round(y) + j * z, z, z); }); x += (n + 1) * z; } };
/* a small drawing made of letters, one per pixel, with a dark outline around it */
const sprite = (rows, x, y, map, edge = C.k) => { if (edge) for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== '.') R(x + i + a, y + j + b, 1, 1, edge); }); rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== '.') R(x + i, y + j, 1, 1, map[row[i]]); }); };
/* red number lamps, 5 by 9 */
const SEG = [119, 36, 93, 109, 46, 107, 123, 37, 127, 111], lamp = (n, x, y, f = C.red, off = '#3a1b36') => { [[1, 0, 3, 1], [0, 1, 1, 3], [4, 1, 1, 3], [1, 4, 3, 1], [0, 5, 1, 3], [4, 5, 1, 3], [1, 8, 3, 1]].forEach(([a, b, w, h], i) => R(x + a, y + b, w, h, n !== ' ' && (n === '-' ? i === 3 : SEG[n] >> i & 1) ? f : off)); };
const lamps = (s, x, y, f, off) => { for (const ch of String(s)) { if (ch === '.') { R(x - 1, y + 8, 1, 1, f || C.red); continue; } lamp(ch, x, y, f, off); x += 7; } };
const wave = (x, y, w, h, t, f, shape = 1) => { let p; for (let i = 0; i < w; i++) { const u = (i + t) / w * 6.283 * 2, v = shape === 1 ? Math.sin(u) : Math.sign(Math.sin(u)), q = Math.round(y - v * h); if (p !== undefined) R(x + i, Math.min(p, q), 1, Math.abs(p - q) + 1, f); else R(x + i, q, 1, 1, f); p = q; } };
const blink = (x, y, t, seed, f = C.green, w = 2, h = 1) => { if (Math.sin(t * (1.3 + seed % 5 * .7) + seed * 2.4) > -.2) R(x, y, w, h, f); };
const wall = (y, top = C.w, low = C.v) => { R(0, 0, 240, y, top); R(0, y, 240, 104 - y, low); };
const floor = (y = 97) => { R(0, y, 240, 104 - y, C.d); R(0, y, 240, 1, C.k); R(0, y + 1, 240, 1, C.n); };
const jar = (x, y, w, h) => { box(x + 3, y, w - 6, 4, C.w); box(x, y + 3, w, h - 3, C.t); R(x + 2, y + 7, w - 4, 1, C.L); R(x + 2, y + 9, 1, h - 14, C.L); };
const book = (x, y, h, f, w = 4) => { box(x, y - h, w, h, f); R(x + 1, y - h + 2, w - 2, 1, C.ice); };
const pot = (x, y) => { R(x + 3, y - 9, 1, 5, C.dim); for (const [a, b] of [[0, -9], [1, -11], [5, -10], [6, -8], [3, -12], [2, -7]]) R(x + a, y + b, 2, 2, C.dim); box(x, y - 5, 8, 5, C.G); };

const ROOMS = {
/* ---------- Index Replication: the index in green, the small portfolio that follows it in pink ---------- */
index: {
  still() {
    wall(62); for (const x of [18, 71, 190]) R(x, 0, 1, 62, C.m); pipe(204, 0, 62); clamp(204, 9); clamp(204, 44);
    rack(26, 7, 40, 6, 7); box(28, 2, 36, 6, C.n);
    R(110, 0, 3, 6, C.k); R(146, 0, 3, 6, C.k); screen(76, 4, 108, 54); R(80, 8, 100, 46, C.d); for (let y = 17; y < 52; y += 9) for (let x = 81; x < 179; x += 3) R(x, y, 1, 1, C.n); for (let x = 98; x < 178; x += 18) for (let y = 9; y < 53; y += 3) R(x, y, 1, 1, C.n);
    text('S&P 500', 83, 10, C.green); text('MY PICKS', 146, 10, C.pink);
    unit(212, 12, 20, 30); R(215, 16, 14, 8, C.d); knob(216, 30); knob(224, 30); 
    shelf(61); R(0, 68, 240, 3, C.V); for (const x of [20, 214]) post(x, 68, 104);
    cable(30, 68, 62, 70, 15, C.w); cable(36, 68, 78, 74, 20, C.k); cable(180, 68, 212, 68, 13, C.w); cable(186, 68, 206, 70, 22, C.k);
    floor(98); const s = crt(80, 70, 70, 29); text('>', s[0] + 2, s[1] + 2, C.green);
    unit(155, 76, 46, 23); R(158, 79, 40, 14, C.d); R(159, 95, 10, 1, C.k); R(193, 95, 3, 1, C.coral);
    unit(34, 80, 40, 19); R(37, 84, 14, 8, C.d); vents(56, 84, 7, 8); R(37, 95, 6, 1, C.green); box(0, 82, 18, 17, C.d); R(3, 86, 8, 1, C.w); box(222, 78, 18, 21, C.d); R(226, 83, 9, 1, C.w);
  },
  live(t) {
    const at = i => 32 + 7 * Math.sin(i * .061) + 4.5 * Math.sin(i * .137 + 1) + 2.2 * Math.sin(i * .41 + 2) - 4, s = Math.floor(t * 5), pick = i => at(i) + 1.6 * Math.sin(i * .23) + 1.5 + 1.1 * Math.sin(i * .61 + 1);
    for (const [f, fn] of [[C.pink, pick], [C.green, at]]) { let p; for (let i = 0; i < 95; i++) { const y = Math.round(fn(i + s)); R(82 + i, p === undefined ? y : Math.min(p, y), 1, p === undefined ? 1 : Math.max(1, Math.abs(p - y)), f); p = y; } }
    R(177, Math.round(at(94 + s)) - 1, 2, 2, C.ice);
    const ASK = [['AT LEAST 10', 'TECH STOCKS'], ['NO MORE THAN', 'SIX BANKS'], ['MORE THAN 8', 'HEALTH ONES']], k = Math.floor(t / 7) % 3, n = Math.floor(t % 7 * 9), [a, b] = ASK[k]; const A = a.slice(0, n), B = b.slice(0, Math.max(0, n - a.length)); text(A, 93, 77, C.green); text(B, 93, 84, C.green);
    if (t % 1 < .5) { const row = n > a.length ? 1 : 0; R(94 + width(row ? B : A) + (n ? 1 : 0), 77 + row * 7, 3, 5, C.green); }
    const r = rnd(k * 97 + 13), done = Math.min(1, Math.max(0, (t % 7 - 2.8) * 2)); for (let i = 0; i < 9; i++) { const h = 2 + r() * 10; R(160 + i * 4, 92 - h * done, 3, h * done, i % 3 ? C.coral : C.pink); }
    blink(41, 86, t, 1, C.green, 4); blink(41, 89, t, 2, C.green, 6); for (let i = 0; i < 6; i++) blink(60, 11 + i * 9, t, i + 3); wave(216, 20, 12, 2, t * 8, C.green);
  }
},
/* ---------- Algorithm Race: four sorts on one track, against the clock ---------- */
race: {
  still() {
    wall(66); for (const x of [30, 208]) R(x, 0, 1, 66, C.m); box(38, 3, 164, 60, C.m); R(39, 4, 162, 1, C.l); box(41, 6, 158, 54, C.k);
    ['INSERTION', 'SHELL', 'QUICK', 'BUBBLE'].forEach((s, i) => { const y = 7 + i * 13; R(42, y, 156, 12, i % 2 ? '#0b1b2e' : '#0d2034'); text(s, 46, y + 4, [C.ice, C.green, C.lilac, C.pink][i]); for (let x = 88; x < 172; x += 8) R(x, y + 11, 4, 1, C.n); });
    for (let y = 7; y < 59; y++) for (let x = 0; x < 4; x++) if ((x >> 1) + (y >> 1) & 1) R(174 + x, y, 1, 1, C.ice);
    pipe(12, 0, 66); clamp(12, 20); unit(214, 8, 22, 34); slits(218, 13, 12, 5); R(218, 32, 4, 4, C.red); shelf(65);
    for (const x of [24, 212]) post(x, 72, 104); floor(98);
    unit(92, 76, 56, 23); R(95, 79, 50, 14, C.k); R(96, 95, 8, 1, C.k); R(140, 95, 3, 1, C.green); 
    box(38, 74, 48, 25, C.w); R(39, 75, 46, 1, C.l); R(41, 77, 42, 19, C.d); box(154, 74, 48, 25, C.w); R(155, 75, 46, 1, C.l); R(157, 77, 42, 19, C.d);
    cable(86, 80, 92, 84, 4, C.k); cable(148, 84, 154, 80, 4, C.k); cable(196, 72, 214, 72, 12, C.w); cable(30, 72, 38, 73, 10, C.w);
    for (const [a, b] of EDGES) line(...NODES[a], ...NODES[b], C.m);
  },
  live(t) {
    const T = t % 11, V = [30, 60, 74, 20.5], X = V.map(v => Math.min(1, Math.max(0, T - .6) * v / 100 * .62));
    X.forEach((p, i) => { const y = 7 + i * 13, x = Math.round(87 + p * 80), f = [C.ice, C.green, C.lilac, C.pink][i]; if (p < 1 && p > 0) for (let j = 1; j < 26; j++) { c.globalAlpha = .55 * (1 - j / 26); R(x - j, y + 5, 1, 3, f); }
      for (let j = 0; j < 12; j++) { c.globalAlpha = .34 * (1 - j / 12); R(x + 10 + j, y + 5 - (j >> 2), 1, 3 + 2 * (j >> 2), C.ice); } c.globalAlpha = .2; R(x - 1, y + 3, 11, 7, f); R(x + 1, y + 2, 7, 9, f); c.globalAlpha = 1;
      R(x, y + 4, 9, 5, f); R(x + 2, y + 5, 4, 3, C.k); R(x + 9, y + 4, 1, 1, C.ice); R(x + 9, y + 8, 1, 1, C.ice); R(x - 1, y + 4, 1, 1, C.red); R(x - 1, y + 8, 1, 1, C.red); if (p >= 1) text([3, 2, 1, 4][i], 187, y + 4, f); });
    const s = Math.min(9.99, Math.max(0, T - .6)); lamps(s.toFixed(2).replace(/^(\d)\./, '0$1.'), 100, 81);
    // bubble sort on the small screen, one swap at a time
    const A = [9, 3, 12, 6, 15, 1, 11, 5, 14, 8, 2, 13, 7, 4]; let n = Math.floor(T * 9), hot = -1; out: for (let i = A.length - 1; i > 0; i--) for (let j = 0; j < i; j++) { if (n-- <= 0) { hot = j; break out; } if (A[j] > A[j + 1]) [A[j], A[j + 1]] = [A[j + 1], A[j]]; } A.forEach((h, i) => R(42 + i * 3, 96 - h, 2, h, i === hot || i === hot + 1 ? C.ice : C.pink));
    // breadth first through the graph
    const wave_ = Math.floor(T * 1.1); for (const [a, b] of EDGES) if (DEPTH[b] <= wave_) line(...NODES[a], ...NODES[b], C.dim); NODES.forEach(([x, y], i) => R(x - 1, y - 1, 3, 3, DEPTH[i] <= wave_ ? C.green : C.L));
    blink(218, 32, t, 4, C.coral, 4, 4);
  }
},
/* ---------- Pascal Analyzer: a line of code goes in, tokens come out ---------- */
pascal: {
  still() {
    wall(70); for (const x of [30, 136, 208]) R(x, 0, 1, 70, C.m); pipe(104, 0, 44); clamp(104, 12); 
    crt(39, 6, 58, 44); box(35, 52, 66, 4, C.n); text('PROGRAM A;', 47, 13, C.green); text('BEGIN', 47, 20, C.green); text('X := 5;', 51, 27, C.ice); text('END.', 47, 34, C.green);
    screen(143, 4, 59, 50); unit(214, 10, 20, 40); slits(218, 15, 12, 7); R(218, 33, 3, 3, C.coral); R(225, 33, 3, 3, C.green);
    R(0, 70, 240, 2, C.V); for (const x of [40, 82, 158, 200]) { R(x, 84, 6, 20, C.k); R(x + 1, 84, 4, 20, C.m); }
    box(24, 75, 192, 9, C.n); R(25, 76, 190, 1, C.l); for (let x = 29; x < 214; x += 9) { disc(x, 80, 2, C.k); R(x, 80, 1, 1, C.L); }
    cable(121, 34, 143, 26, 6, C.k); cable(97, 40, 110, 44, 5, C.k); floor(99);
    unit(103, 44, 34, 38); R(107, 48, 26, 9, C.d); R(103, 62, 34, 13, C.k); R(105, 63, 30, 12, C.u); R(107, 78, 8, 1, C.k); R(129, 78, 4, 1, C.green); box(113, 38, 14, 7, C.m); R(119, 32, 2, 6, C.k);
    unit(4, 60, 16, 39); unit(222, 64, 18, 35); slits(226, 70, 10, 4); box(52, 88, 24, 11, C.w); R(53, 89, 22, 1, C.l); R(62, 92, 4, 1, C.k); box(166, 90, 28, 9, C.w); R(167, 91, 26, 1, C.l); jar(206, 86, 13, 13);
  },
  live(t) {
    const T = t % 8, TOK = [['X', C.pink, 9], [':=', C.a, 13], ['5', C.green, 9], [';', C.coral, 7]]; 
    // the line rides into the scanner
    const x = 30 + T * 24; c.save(); c.beginPath(); c.rect(25, 60, 79, 16); c.clip(); R(x, 63, 38, 12, C.k); R(x + 1, 64, 36, 10, C.ice); text('X:= 5;', x + 6, 67, C.d); c.restore();
    c.save(); c.beginPath(); c.rect(137, 58, 80, 18); c.clip(); let X = 106 + (T - 2.6) * 21; for (let i = 3; i >= 0; i--) { const [s, f, w] = TOK[i], y = 62; R(X, y, w + 2, 13, C.k); R(X + 1, y + 1, w, 11, f); text(s, X + 1 + (w - s.length * 4 + 1) / 2, y + 4, C.k); X += w + 6; } c.restore();
    const busy = T > 1.8 && T < 4.6; for (let i = 0; i < 6; i++) R(109 + i * 4, 51, 2, 3, busy && Math.floor(T * 10 + i) % 3 === 0 ? C.green : C.dim); if (busy) { c.globalAlpha = .55; R(105, 63 + Math.floor(T * 14) % 12, 30, 1, C.a); c.globalAlpha = 1; } R(119, 31, 2, 2, busy ? C.red : C.G);
    // the grammar tree lights up from the bottom
    const N = [[173, 13, 'S'], [156, 27, 'X'], [173, 27, ':='], [190, 27, 'E'], [190, 41, '5']], on = i => T > [6.0, 3.4, 4.0, 5.3, 4.6][i]; for (const [a, b] of [[0, 1], [0, 2], [0, 3], [3, 4]]) line(N[a][0], N[a][1] + 4, N[b][0], N[b][1] - 5, on(b) ? C.green : C.m);
    N.forEach(([X, Y, s], i) => { const w = s.length * 4 + 5; box(X - (w >> 1), Y - 5, w, 10, on(i) ? C.d : C.d, on(i) ? C.green : C.m); text(s, X - (w >> 1) + 3, Y - 2, on(i) ? C.green : C.w); });
    if (t % 1 < .5) R(80, 27, 3, 5, C.ice); blink(218, 33, t, 3, C.red, 3, 3);
  }
},
/* ---------- B.A.N.K.A Rewards Store: buy something, collect points ---------- */
store: {
  still() {
    wall(76); R(0, 76, 240, 1, C.k); for (let x = 0; x < 240; x += 24) R(x, 0, 1, 76, C.m); for (let y = 82; y < 104; y += 7) R(0, y, 240, 1, C.V); for (let i = -4; i < 14; i++) line(i * 24 + 60, 77, (i * 24 - 60) * 1.35 + 60, 104, C.V);
    box(114, 4, 86, 20, C.d); R(115, 5, 84, 1, C.n); R(130, 0, 2, 4, C.k); R(182, 0, 2, 4, C.k);
    R(27, 21, 82, 3, C.k); R(28, 22, 80, 1, C.L); for (const x of [29, 104]) { R(x, 22, 3, 72, C.k); R(x + 1, 23, 1, 71, C.l); R(x - 5, 92, 13, 3, C.k); R(x - 4, 95, 3, 2, C.k); R(x + 4, 95, 3, 2, C.k); }
    const TEE = ['...##...##...', '..#########..', '.###########.', '######s######', '###.##s##.###', '.#..##s##..#.', '....##s##....', '....#####....', '....#####....', '....#####....', '....#####....', '....#####....'], DRESS = ['..#...#..', '..#...#..', '..#####..', '..#####..', '..##s##..', '...#s#...', '...ooo...', '..##s##..', '..##s##..', '.###s###.', '.###s###.', '.##s#s##.', '###s#s###', '###s#s###', '##s###s##', '##s###s##', '.#######.'],
      COAT = ['....##.##....', '..####.####..', '.#####.#####.', '######s######', '######s######', '##.###s###.##', '##.###s###.##', '##.###s###.##', '##.###s###.##', '##.###s###.##', '##.###s###.##', '.#.###s###.#.', '...###s###...', '...###s###...', '...###s###...', '...###.###...'], JEANS = ['.ooooooo.', '.#######.', '.###s###.', '.###s###.', '.###.###.', '.###.###.', '.###.###.', '.###.###.', '.###.###.', '.###.###.', '.###.###.', '.###.###.', '.###.###.'];
    const hang = (rows, x, f, dark) => { const w = rows[0].length, m = x + (w >> 1); R(m, 20, 1, 4, C.L); R(m - 1, 19, 2, 1, C.L); line(m, 24, m - 4, 27, C.L); line(m, 24, m + 4, 27, C.L); sprite(rows, x, 28, { '#': f, s: dark, o: C.k }); };
    hang(TEE, 34, C.l, C.w); hang(DRESS, 48, C.pink, '#c26aae'); hang(COAT, 59, C.G, C.d); hang(TEE, 74, C.lilac, '#7d62d6'); hang(JEANS, 90, C.W, C.w);
    box(36, 80, 18, 14, C.n); R(37, 81, 16, 3, C.w); R(43, 87, 5, 1, C.L); box(58, 84, 16, 10, C.w); R(59, 85, 14, 2, C.pink); box(79, 78, 15, 16, C.pink); R(80, 79, 13, 1, C.ice); R(83, 74, 1, 4, C.k); R(89, 74, 1, 4, C.k); R(84, 73, 5, 1, C.k); R(85, 85, 3, 3, C.ice); 
    unit(118, 66, 82, 34); for (let x = 124; x < 196; x += 10) { R(x, 72, 1, 24, C.m); R(x + 1, 72, 1, 24, C.l); } R(116, 63, 86, 4, C.k); R(117, 64, 84, 1, C.L);
    unit(122, 49, 32, 15); R(125, 53, 14, 1, C.k); for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) R(125 + x * 3, 55 + y * 3, 2, 2, C.d); box(124, 38, 26, 12, C.w); R(126, 40, 22, 8, C.d); R(142, 52, 9, 3, C.k);
    screen(160, 34, 38, 27); R(176, 61, 6, 3, C.k); 
    sprite(['...###...', '..#####..', '..#####..', '...###...', '....#....', '..#####..', '.#######.', '#########', '#########', '#########', '.#######.', '.#######.', '..#####..', '..#####..', '...###...', '....#....', '....#....'], 214, 44, { '#': C.d }); R(218, 61, 1, 34, C.d); R(213, 95, 11, 2, C.k); 
    for (const x of [4, 14]) { box(x, 30, 9, 64, C.m); } box(2, 26, 23, 5, C.w); for (let i = 0; i < 4; i++) box(4 + i % 2 * 10, 16 - (i >> 1) * 8 + 2, 9, 8, [C.w, C.G, C.n, C.w][i]);
  },
  live(t) {
    const T = t % 9, on = !(t % 13 > 12.5 && t * 9 % 2 < 1); c.globalAlpha = on ? .22 : .06; R(117, 7, 80, 14, C.pink); c.globalAlpha = 1; text('B.A.N.K.A', 121, 9, on ? C.pink : '#7b4a78', 2);
    const paid = T > 2, points = 120 + Math.floor(t / 9) % 5 * 50, now = points + Math.round(Math.min(1, Math.max(0, (T - 3) / 2)) * 50);
    text(paid ? '$50' : '$' + Math.floor(Math.min(1, T / 1.4) * 50), 130, 42, C.green); if (paid) { const h = Math.min(18, (T - 2) * 14); R(143, 52 - h, 7, h, C.ice); for (let y = 2; y < h - 1; y += 2) R(144, 52 - h + y, 3 + y % 5, 1, C.L); }
    text('POINTS', 167, 40, C.L); text(now, 167, 47, C.a); R(165, 54, 28, 2, C.n); R(165, 54, 28 * (now % 250) / 250, 2, C.pink); if (T > 3 && T < 5.4) text('+50', 181, 47, C.green);
  }
},
/* ---------- Bank Race Condition: many threads, one account ---------- */
bank: {
  still() {
    R(0, 0, 240, 104, C.w); for (let x = 8; x < 240; x += 32) R(x, 0, 1, 96, C.m); for (const y of [30, 66]) R(0, y, 240, 1, C.m); for (let x = 8; x < 240; x += 32) for (const y of [27, 33, 63, 69]) { R(x - 3, y, 1, 1, C.L); R(x + 3, y, 1, 1, C.L); }
    floor(96); box(76, 14, 88, 84, C.m); R(77, 15, 86, 1, C.l); R(80, 18, 80, 78, C.n); disc(120, 57, 37, C.k); disc(120, 57, 36, C.G); disc(120, 57, 33, C.k); disc(120, 57, 32, C.g); disc(120, 57, 24, C.G); disc(120, 57, 23, C.g);
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; R(120 + Math.cos(a) * 28 - 1, 57 + Math.sin(a) * 28 - 1, 3, 3, C.k); R(120 + Math.cos(a) * 28 - 1, 57 + Math.sin(a) * 28 - 1, 1, 1, C.ice); } c.globalAlpha = .35; for (let i = 0; i < 14; i++) R(100 + i, 40 + i * .3, 1, 9 - i * .5, C.ice); c.globalAlpha = 1;
    R(154, 38, 8, 8, C.k); R(155, 39, 6, 6, C.g); R(154, 68, 8, 8, C.k); R(155, 69, 6, 6, C.g);
    box(88, 1, 64, 15, C.m); R(90, 3, 60, 11, C.k); unit(4, 74, 26, 23); slits(8, 79, 12, 4); unit(210, 74, 26, 23); slits(214, 79, 12, 4); 
    WIRES.forEach(w => { cable(...w, C.k, 3); }); WIRES.forEach(w => cable(w[0], w[1] + 1, w[2], w[3] + 1, w[4], C.l));
    box(70, 36, 10, 46, C.k); box(160, 47, 10, 20, C.k); 
  },
  live(t) {
    const T = t % 12, lock = T > 6, U = T % 6, turn = lock ? Math.min(1, U * 1.6) * 2.5 : 0;
    // hand wheel: it only turns while the door is locked
    for (let q = 0; q < 2; q++) for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283; R(120 + Math.cos(a) * 13 - 1, 57 + Math.sin(a) * 13 - 1 + (q ? 0 : 1), 3, 3, q ? C.L : C.k); } for (let i = 0; i < 5; i++) { const a = turn + i * 1.2566, x = 120 + Math.cos(a) * 17, y = 57 + Math.sin(a) * 17; line(120, 58, x, y + 1, C.k); line(121, 57, x + 1, y, C.L); line(120, 57, x, y, C.ice); R(x - 1, y - 1, 3, 3, C.k); R(x - 1, y - 1, 2, 2, C.ice); } disc(120, 57, 5, C.k); disc(120, 57, 4, C.G); R(118, 55, 2, 1, C.ice);
    const f = lock ? C.green : C.red;
    // the threads: all at once without a lock, one at a time with it
    WIRES.forEach((w, i) => { if (lock) { if (Math.floor(U * 2.4) % WIRES.length === i) { const u = U * 2.4 % 1; for (let k = 0; k < 6; k++) { const [x, y] = along(...w, Math.min(1, u * 1.15) - k * .025); R(x, y, 3, 3, k ? C.dim : C.green); } } } else for (let q = 0; q < 2; q++) { const u = (U * (.6 + i % 3 * .13) + q * .5 + i * .17) % 1, [x, y] = along(...w, u); R(x, y, 3, 3, i % 2 ? C.pink : C.coral); } });
    const r = rnd(7 + Math.floor(U * 3)), lost = Math.floor(U * 3), sum = lock ? 0 : [0, 300, 100, -200, 500, 200, -400, -100, 600, 900, 400, 700, 1100, 800, 1300, 1000, 1200, 1500][Math.min(17, lost)];
    const s = String(sum).padStart(5, ' '); text('$', 93, 6, f); lamps(s, 100, 4, f, lock ? '#12382f' : '#3a1b36'); R(139, 8, 7, 5, f); R(140, lock ? 5 : 3, 1, lock ? 3 : 5, f); R(144, lock ? 5 : 3, 1, lock ? 3 : 2, f); R(141, lock ? 4 : 2, 3, 1, f); R(142, 10, 1, 1, C.k); for (let i = 0; i < 4; i++) { blink(23, 79 + i * 3, t, i + 2, f); blink(229, 79 + i * 3, t, i + 6, f); }
  }
},
/* ---------- the arcade machine in the basement ---------- */
arcade: {
  still() {
    R(0, 0, 240, 104, '#1b2450'); for (let y = 6; y < 84; y += 8) for (let x = (y / 8 | 0) % 2 * 8; x < 240; x += 16) { R(x, y, 15, 1, '#232e60'); R(x, y, 1, 7, '#232e60'); } R(0, 86, 240, 18, '#0c1530'); R(0, 86, 240, 1, C.k); R(0, 85, 240, 1, '#2a3872');
    for (let i = 0; i < 40; i++) { c.globalAlpha = .5 * (1 - i / 40); R(94 - i, 88 + i * .35, 52 + i * 2, 1, '#7a2350'); } c.globalAlpha = 1;
    box(8, 40, 56, 5, C.w); box(12, 45, 4, 42, C.m); box(56, 45, 4, 42, C.m); const s = crt(16, 8, 42, 32); box(10, 62, 52, 4, C.w); [[14, 14, C.w], [19, 12, C.red], [24, 15, C.G], [29, 13, C.w], [33, 15, C.lilac], [38, 11, C.w]].forEach(([x, h, f]) => book(x, 62, h, f, 5)); box(46, 53, 14, 9, C.G); R(48, 55, 10, 3, C.d); box(18, 74, 34, 13, C.n); R(19, 75, 32, 1, C.w);
    // window with the forest outside
    box(176, 14, 48, 40, C.w); R(179, 17, 42, 34, '#101a3a'); disc(208, 25, 4, C.ice); disc(206, 24, 3, '#101a3a'); for (const [x, h] of [[181, 17], [188, 24], [195, 15], [201, 21], [209, 14], [215, 22]]) for (let i = 0; i < h; i++) { const w = 1 + (i % 5) + (i / 6 | 0); R(x - (w >> 1), 51 - h + i, w, 1, '#0a122a'); } R(199, 17, 2, 34, C.w); R(179, 33, 42, 2, C.w); box(172, 54, 56, 4, C.m);
    box(176, 64, 22, 23, C.n); R(177, 65, 20, 1, C.w); R(181, 72, 12, 8, C.d); box(202, 70, 26, 17, C.m); R(203, 71, 24, 1, C.l); R(212, 76, 6, 1, C.k); jar(206, 59, 11, 12);
    // the machine
    const S = (x, y, w, h, f) => R(x, y, w, h, f); R(93, 3, 54, 97, C.k); S(94, 4, 52, 95, '#3a2a78'); S(94, 4, 2, 95, '#5a46a6'); S(144, 4, 2, 95, '#2a1d5c'); box(97, 6, 46, 12, C.d); box(97, 21, 46, 37, C.k); S(99, 23, 42, 33, '#0b0f24'); R(92, 60, 56, 9, C.k); S(93, 61, 54, 5, '#4a3790'); S(93, 61, 54, 1, '#7a64c8'); S(104, 57, 2, 5, C.k); disc(105, 56, 2, C.red); for (const [x, f] of [[122, C.pink], [128, C.a], [134, C.green]]) { R(x, 62, 3, 2, f); R(x, 64, 3, 1, C.k); }
    box(110, 74, 20, 17, C.d); for (const x of [114, 122]) { box(x, 77, 5, 7, C.k); S(x + 2, 78, 1, 4, C.coral); } S(96, 72, 10, 22, '#2f2168'); S(134, 72, 10, 22, '#2f2168'); R(94, 97, 52, 2, C.k); box(70, 74, 16, 5, C.red); R(77, 79, 2, 14, C.k); R(72, 93, 12, 2, C.k); cable(0, 3, 90, 3, 5, C.k); cable(150, 3, 240, 3, 5, C.k);
  },
  live(t) {
    const on = Math.floor(t * 1.4) % 2; text('PLAY', 113, 10, on ? C.pink : '#a0588f'); R(100, 9, 2, 7, on ? C.a : C.dim); R(138, 9, 2, 7, on ? C.dim : C.a);
    // on its screen: run through the forest, collect hearts
    c.save(); c.beginPath(); c.rect(99, 23, 42, 33); c.clip(); R(99, 23, 42, 33, '#160d2c'); for (let k = 0; k < 2; k++) { const v = [5, 11][k], f = ['#2b1846', '#43205a'][k]; for (let i = -1; i < 7; i++) { const x = 99 + ((i * 9 - t * v) % 54 + 54) % 54 - 6, h = 14 + (i * 7 + k * 5 + 21) % 9; for (let y = 0; y < h; y++) { const w = 1 + y % 4 + (y / 5 | 0); R(x - (w >> 1) + 3, 50 - h + y, w, 1, f); } } }
    R(99, 50, 42, 6, '#7a2350'); R(99, 50, 42, 1, C.red); const jump = Math.max(0, Math.sin(t * 3)) * 7, px = 109, py = 45 - jump; R(px, py, 3, 2, C.ice); R(px, py + 2, 3, 2, C.W); R(px + (t * 8 % 2 < 1 ? 0 : 2), py + 4, 1, 1, C.ice); R(px + 1, py + 4, 1, 1, C.ice);
    for (let i = 0; i < 2; i++) { const x = 141 - (t * 11 + i * 26) % 52, y = 40 + i * 4; if (x > 110) { R(x, y, 2, 2, C.red); R(x + 3, y, 2, 2, C.red); R(x, y + 1, 5, 2, C.red); R(x + 1, y + 3, 3, 1, C.red); R(x + 2, y + 4, 1, 1, C.red); } } for (let i = 0; i < 4; i++) R(101 + i * 4, 25, 3, 2, i < 3 ? C.red : '#43205a'); c.restore();
    c.globalAlpha = .07 + .02 * Math.sin(t * 7); R(84, 18, 72, 48, C.red); c.globalAlpha = .06; R(74, 26, 92, 60, C.red); c.globalAlpha = 1;
    // old television, string lights
    const r = rnd(Math.floor(t * 9) + 3); for (let i = 0; i < 60; i++) R(22 + r() * 30, 13 + r() * 16, 2, 1, r() < .5 ? C.w : C.n); for (let i = 0; i < 14; i++) { const l = i < 7, u = (i % 7 + .6) / 7, x = (l ? 0 : 150) + 90 * u, y = 3 + 20 * u * (1 - u); const lit = Math.sin(t * 1.7 + i * 2.3) > -.3; R(x, y + 1, 1, 1, C.k); R(x - 1, y + 2, 3, 3, lit ? [C.red, C.a, C.green, C.pink][i % 4] : '#2a3872'); }
  }
},
/* ---------- MIPS Decoder: 32 bits in, one instruction out ---------- */
chip: {
  still() {
    R(0, 0, 240, 104, C.w); R(0, 34, 240, 70, C.v); R(0, 34, 240, 2, C.k); R(0, 36, 240, 1, C.V); for (const x of [30, 210]) R(x, 0, 1, 34, C.m);
    box(46, 3, 148, 28, C.m); R(47, 4, 146, 1, C.l); R(49, 6, 142, 22, C.k);
    // the board and its lines
    box(38, 40, 164, 58, '#14343f'); R(39, 41, 162, 1, C.dim); for (const [x, y] of [[42, 44], [195, 44], [42, 91], [195, 91]]) { disc(x + 1, y + 1, 2, C.k); R(x + 1, y + 1, 1, 1, C.L); }
    TRACES.forEach(p => p.slice(1).forEach((q, i) => line(...p[i], ...q, C.dim))); 
    box(92, 48, 56, 42, C.k); R(94, 50, 52, 38, '#18233f'); R(94, 50, 52, 1, C.m); R(97, 53, 3, 3, C.k); text('MIPS', 111, 62, C.L); text('32 BIT', 109, 71, C.w); for (let i = 0; i < 11; i++) { const x = 95 + i * 5 - 1; R(x, 45, 2, 3, C.L); R(x, 90, 2, 3, C.L); } for (let i = 0; i < 8; i++) { R(89, 51 + i * 5, 3, 2, C.L); R(148, 51 + i * 5, 3, 2, C.L); }
    for (const [x, y, w, h] of [[50, 52, 14, 8], [50, 76, 10, 10], [176, 50, 16, 10], [180, 78, 12, 8]]) { box(x, y, w, h, C.d); R(x + 2, y + 2, w - 4, 1, C.m); } for (const [x, y] of [[70, 84], [76, 84], [164, 84], [170, 84]]) { box(x, y, 5, 9, C.G); R(x + 1, y + 1, 3, 1, C.ice); }
    unit(4, 14, 22, 17); R(7, 18, 9, 7, C.d); knob(19, 19); box(0, 78, 26, 22, C.d); R(4, 83, 12, 1, C.w); unit(208, 60, 30, 40); slits(213, 66, 18, 5); R(213, 80, 20, 8, C.d); cable(26, 24, 46, 14, 5, C.k); cable(194, 20, 222, 60, 8, C.k); cable(26, 28, 40, 60, 8, C.w); R(0, 100, 240, 4, C.d); R(0, 100, 240, 1, C.k);
  },
  live(t) {
    const LIST = [['000000 10001 10010 01000 00000 100000', 'ADD $T0,$S1,$S2'], ['100011 10010 10001 0000000001100100', 'LW $S1,100($S2)'], ['101011 10001 10011 0000000001100100', 'SW $S3,100($S1)']], [bits, say] = LIST[Math.floor(t / 6) % 3], T = t % 6, n = Math.floor(T * 16), hue = [C.pink, C.a, C.a, C.green, C.lilac, C.coral]; let x = 55 + (bits.length < 36 ? 4 : 0), g = 0, k = 0;
    for (const b of bits) { if (b === ' ') { x += 5; g++; continue; } const lit = k < n; R(x, 9, 2, 6, C.d); if (lit) { if (b === '1') R(x, 9, 2, 6, hue[g]); else { R(x, 9, 2, 6, C.n); R(x, 14, 2, 1, hue[g]); } } x += 3.4; k++; }
    if (T > 2.3) text(say.slice(0, Math.floor((T - 2.3) * 14)), 120 - (width(say) >> 1), 19, C.green); 
    TRACES.forEach((p, i) => { const u = (t * (.5 + i % 3 * .16) + i * .29) % 1.5; if (u > 1) return; const L = p.slice(1).map((q, j) => Math.max(Math.abs(q[0] - p[j][0]), Math.abs(q[1] - p[j][1]))), all = L.reduce((a, b) => a + b); for (let q = 0; q < 5; q++) { let d = u * all - q; if (d < 0) continue; let j = 0; while (j < L.length - 1 && d > L[j]) d -= L[j++]; const v = Math.min(1, d / L[j]); R(p[j][0] + (p[j + 1][0] - p[j][0]) * v, p[j][1] + (p[j + 1][1] - p[j][1]) * v, 1, 1, q ? C.green : C.ice); } });
    wave(8, 21, 7, 2, t * 5, C.green); blink(231, 82, t, 2, C.coral); text(String(Math.floor(t * 7) % 100).padStart(2, 0), 216, 82, C.green);
  }
},
/* ---------- GroceryGO: the cooler at night ---------- */
grocery: {
  still() {
    R(0, 0, 240, 104, C.w); R(0, 0, 240, 14, C.m); R(0, 13, 240, 1, C.k); box(82, 1, 76, 13, C.d); text('GROCERY', 102, 5, C.ice); text('GO', 130, 5, C.green); R(0, 90, 240, 14, C.V); R(0, 90, 240, 1, C.k); for (let x = 0; x < 240; x += 20) line(x, 91, x - 14, 104, C.v);
    for (let d = 0; d < 4; d++) { const x = 20 + d * 50; box(x, 17, 50, 74, C.n); R(x + 1, 18, 48, 1, C.l); box(x + 3, 21, 44, 62, C.k); R(x + 4, 22, 42, 60, '#2b6fa8'); R(x + 4, 22, 42, 3, '#bfeaff'); R(x + 4, 25, 42, 6, '#4c98cf'); R(x + 5, 86, 40, 2, C.k); for (let k = 0; k < 3; k++) { const y = 41 + k * 20; R(x + 4, y, 42, 2, C.k); R(x + 4, y + 2, 42, 1, C.ice); } }
    const bottle = (x, y, f, h = 13) => { R(x + 1, y - h, 2, 3, C.ice); R(x, y - h + 3, 4, h - 3, f); R(x, y - h + 5, 1, h - 6, C.ice); R(x + 1, y - 5, 3, 2, C.ice); }, carton = (x, y, f) => { R(x, y - 11, 6, 11, C.ice); R(x + 1, y - 13, 4, 2, C.ice); R(x, y - 7, 6, 4, f); }, can = (x, y, f) => { R(x, y - 7, 4, 7, f); R(x, y - 7, 4, 1, C.ice); R(x, y - 4, 4, 1, C.ice); }, ball = (x, y, f, hi) => { R(x + 1, y - 5, 3, 5, f); R(x, y - 4, 5, 3, f); R(x + 1, y - 4, 1, 1, hi); };
    const r = rnd(11); for (let d = 0; d < 4; d++) for (let k = 0; k < 3; k++) { const x0 = 26 + d * 50, y = 41 + k * 20, kind = (d * 2 + k) % 4; for (let i = 0; i < 7; i++) { if (r() < .1) continue; const x = x0 + i * 6; if (kind === 0) bottle(x, y, [C.green, C.coral, C.a, C.lilac][(i / 2 + d) % 4 | 0]); else if (kind === 1 && i % 2 === 0) carton(x, y, [C.pink, C.W, C.green][(i / 2 + k) % 3 | 0]); else if (kind === 2) { can(x, y, [C.red, C.lilac, C.dim][i % 3]); if (i % 3) can(x, y - 7, [C.lilac, C.dim, C.red][i % 3]); } else if (kind === 3) ball(x, y, [C.coral, C.red, C.green][(i / 3 + d) % 3 | 0], C.ice); } }
    for (let d = 0; d < 4; d++) { const x = 20 + d * 50; c.globalAlpha = .16; for (let i = 0; i < 40; i++) R(x + 30 - i * .5, 30 + i, 7, 1, C.ice); c.globalAlpha = 1; R(x + 43, 44, 2, 16, C.k); } for (const x of [2, 222]) { box(x, 17, 16, 74, C.n); slits(x + 3, 24, 10, 6); }
  },
  live(t) {
    // a cart in front of it; one thing after another drops in and the total follows
    const T = t % 10, x = 96, y = 62, n = Math.min(3, Math.floor(T / 2)), ITEMS = [[C.red, 1.99], [C.lilac, .99], [C.coral, 1.49]];
    for (let i = 0; i < 3; i++) { const u = Math.min(1, Math.max(0, (T - i * 2 - 1) * 1.8)); if (u <= 0) continue; const X = x + 8 + i * 11, Y = 30 + (y - 7 - 30) * u * u; R(X - 1, Y - 1, 9, 9, C.k); R(X, Y, 7, 7, ITEMS[i][0]); R(X + 1, Y + 1, 2, 1, C.ice); }
    R(x - 12, y - 10, 11, 3, C.k); for (let i = 0; i < 9; i++) R(x - 3 + i * .8, y - 9 + i, 4, 2, C.k); for (let i = 0; i < 19; i++) { const a = x + 1 + i * .2, w = 45 - i * .5; R(a - 1, y - 1 + i, w + 2, 1, C.k); R(a, y - 1 + i, w, 1, i === 0 || i === 18 ? C.ice : C.m); if (i % 5 === 4 && i < 17) R(a, y - 1 + i, w, 1, C.L); } for (let i = 0; i < 8; i++) line(x + 6 + i * 5, y, x + 8 + i * 4.4, y + 16, C.L);
    for (let i = 0; i < 9; i++) for (const q of [4, 34]) { R(x + q - 1 - i * .3, y + 18 + i, 4, 1, C.k); R(x + q - i * .3, y + 18 + i, 2, 1, C.L); } R(x, y + 27, 42, 3, C.k); R(x + 1, y + 28, 40, 1, C.L); for (const w of [6, 35]) { disc(x + w, y + 32, 3, C.k); R(x + w, y + 32, 1, 1, C.ice); }
    const sum = ITEMS.slice(0, Math.floor((T + 1) / 2)).reduce((a, b) => a + b[1], 0); box(152, 48, 34, 14, C.k); R(153, 49, 32, 12, C.d); text('$' + sum.toFixed(2), 158, 53, C.green); R(167, 62, 4, 30, C.k); R(168, 62, 2, 30, C.L); R(162, 91, 14, 3, C.k); R(163, 92, 12, 1, C.L);
  }
},
/* ---------- Password Guesser: every combination, very fast ---------- */
guess: {
  still() {
    wall(70); for (const x of [39, 206]) R(x, 0, 1, 70, C.m); rack(2, 6, 32, 7, 5); box(44, 4, 102, 50, C.m); R(45, 5, 100, 1, C.l); R(47, 7, 96, 44, C.k); for (let i = 0; i < 4; i++) { box(50 + i * 23, 12, 20, 24, C.w); R(51 + i * 23, 13, 18, 22, C.d); } 
    shelf(69); floor(98); for (const x of [20, 214]) post(x, 76, 104);
    unit(80, 78, 80, 21); R(84, 82, 72, 13, C.k); unit(166, 80, 34, 19); slits(170, 84, 14, 4); knob(190, 86); unit(40, 82, 34, 17); R(43, 85, 28, 8, C.d);
    // how long it takes: 4, 8 and 12 characters
    box(154, 4, 46, 58, C.w); R(155, 5, 44, 1, C.l); R(157, 7, 40, 52, C.d); text('4', 162, 52, C.L); text('8', 174, 52, C.L); text('12', 185, 52, C.L); R(159, 49, 36, 1, C.m); R(161, 48, 5, 1, C.green); R(173, 38, 5, 11, C.coral); unit(212, 10, 22, 44); slits(216, 15, 14, 6); knob(217, 36); knob(225, 36);
    cable(34, 30, 44, 24, 6, C.k); cable(34, 58, 44, 46, 5, C.k); cable(160, 88, 166, 88, 3, C.k); cable(74, 90, 80, 90, 3, C.k);
  },
  live(t) {
    const T = t % 7, hit = T > 5.4, ch = 'BDGHJLNPQRTVXZ23456789$%#?!', r = rnd(Math.floor(t * 12) * 31 + 7), won = 'K7$X'; for (let i = 0; i < 4; i++) { const s = hit ? won[i] : ch[Math.floor(r() * ch.length)]; text(s, 54 + i * 23 + (s === 'N' ? 0 : 0), 14, hit ? C.green : C.a, 4 - (s === 'N' ? 1 : 0)); }
    const m = hit ? 'MATCH' : 'NO MATCH'; text(m, 95 - (width(m) >> 1), 42, hit ? C.green : C.red); lamps(String(Math.floor(Math.min(T, 5.4) * 1234567)).padStart(8, '0').slice(-8), 93, 84);
    for (let y = 47; y > 9; y -= 2) R(185, y, 7, 1, (47 - y) / 38 < (t * .6 % 1.4) ? C.red : '#4b2440'); if (t % 1.2 < .7) { R(188, 8, 1, 1, C.red); R(187, 9, 3, 1, C.red); } for (let i = 0; i < 7; i++) blink(26, 10 + i * 9, t * 3, i + 2, C.green); wave(45, 89, 24, 3, t * 9, C.green, 2);
  }
},
/* ---------- for projects without a picture of their own ---------- */
rack: {
  still() { wall(98); floor(98); for (let i = 0; i < 6; i++) rack(4 + i * 40, 8, 34, 10, i * 7 + 3); R(0, 2, 240, 4, C.k); R(0, 3, 240, 1, C.l); },
  live(t) { for (let i = 0; i < 6; i++) for (let k = 0; k < 10; k++) blink(30 + i * 40, 12 + k * 9, t, i * 5 + k, (i + k) % 7 ? C.green : C.coral); }
}
};
const WIRES = [[-4, 12, 72, 40, 10], [-4, 26, 72, 47, 9], [-4, 42, 72, 54, 8], [-4, 54, 72, 61, 6], [-4, 66, 72, 68, 5], [-4, 76, 72, 75, 3], [244, 14, 166, 51, 10], [244, 34, 166, 55, 8], [244, 52, 166, 59, 6], [244, 68, 166, 63, 4]];
const TRACES = [[[40, 66], [70, 66], [78, 58], [89, 58]], [[40, 72], [74, 72], [81, 66], [89, 66]], [[64, 56], [72, 56], [80, 52], [89, 52]], [[60, 81], [74, 81], [82, 76], [89, 76]], [[100, 45], [100, 43], [84, 43]], [[151, 58], [162, 58], [168, 54], [176, 54]], [[151, 66], [170, 66], [176, 70], [200, 70]], [[151, 72], [166, 72], [172, 76], [200, 76]], [[151, 82], [170, 82], [180, 82]], [[140, 45], [140, 43], [160, 43], [166, 47], [172, 47]], [[110, 93], [110, 95], [66, 95]], [[130, 93], [130, 95], [184, 95]]];
const NODES = [[161, 86], [169, 80], [170, 92], [178, 85], [181, 93], [187, 80], [194, 88]], EDGES = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [3, 6], [4, 6]], DEPTH = [1, 2, 2, 3, 3, 4, 4];
const oval = (cx, cy, rx, ry, f) => { for (let y = -Math.ceil(ry); y <= ry; y++) { const w = rx * Math.sqrt(Math.max(0, 1 - y * y / (ry * ry))); if (w > .4) R(Math.round(cx - w), Math.round(cy + y), Math.round(2 * w), 1, f); } };
const FISH = [['....ffff......', '..fffsffsf...f', '.fefffsffsf.ff', 'ffffffsffsffff', '.ffffsffsff.ff', '..ffffffff...f', '....fff.......'], ['...fff....', '.fffsff..f', 'fefffsffff', '.fffsff..f', '...ff.....']], flip = rows => rows.map(q => [...q].reverse().join(''));
const LAB = {
  /* x counts from the middle, so a narrow screen shows the middle and a wide one shows more on both sides */
  still(w) {
    const m = Math.floor(w / 2), at = fn => { c.save(); c.translate(m, 0); fn(); c.restore(); };
    R(0, 0, w, 60, C.w); R(0, 60, w, 60, C.v); at(() => {
      for (let x = -m - m % 40; x < m; x += 40) R(x + 6, 0, 1, 60, C.m); R(-m, 0, w, 3, C.k); R(-m, 3, w, 1, C.m);
      for (const x of [-96, 92, 214, -250]) { pipe(x, 3, 60); clamp(x, 20); clamp(x, 46); }
      // left: shelf with instruments, fish tank below
      rack(-214, 6, 40, 6, 21); rack(-168, 15, 36, 5, 4); box(-164, 9, 28, 7, C.n); unit(-126, 30, 26, 29); R(-123, 34, 20, 10, C.d); knob(-122, 48); knob(-115, 48); knob(-108, 48); jar(-88, 36, 18, 23); [[-66, 18, C.w], [-61, 22, C.G], [-55, 16, C.lilac], [-50, 20, C.m]].forEach(([x, h, f]) => book(x, 59, h, f, 6)); pot(-41, 59);
      shelf(59, -m, -30); for (const x of [-222, -128, -36]) post(x, 66, 112); 
      box(-120, 70, 82, 36, C.k); R(-119, 71, 80, 34, C.W); R(-119, 71, 80, 1, C.ice); R(-119, 72, 80, 4, '#74b4f0'); R(-119, 100, 80, 5, C.m); for (let i = 0; i < 20; i++) R(-118 + i * 4, 99 + i * 7 % 3, 3, 2, i % 3 ? C.n : C.m); for (const [x, h] of [[-112, 17], [-109, 11], [-50, 20], [-46, 13], [-54, 9]]) for (let i = 0; i < h; i++) R(x + Math.round(Math.sin(i * .7 + x)), 99 - i, 2, 1, C.dim); box(-124, 105, 90, 7, C.n);
      unit(-206, 80, 30, 32); slits(-201, 85, 18, 6); R(-201, 101, 20, 5, C.d); unit(-170, 88, 38, 24); vents(-165, 93, 12, 8); box(-260, 74, 26, 38, C.d); R(-255, 80, 14, 1, C.w);
      // middle: the old monitor the cat sleeps on
      box(-34, 96, 90, 6, C.w); R(-33, 97, 88, 1, C.L); for (const x of [-28, 46]) { R(x, 102, 6, 10, C.k); R(x + 1, 102, 4, 10, C.m); } box(-18, 104, 26, 8, C.d); R(-14, 107, 10, 1, C.w); box(14, 103, 24, 9, C.G);
      crt(-20, 46, 62, 48); box(-27, 88, 6, 8, C.ice); R(-29, 90, 2, 4, C.k); R(-26, 89, 4, 1, C.G);
      // right: patch panel, number display, racks
      unit(64, 12, 26, 30); for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) R(67 + x * 4, 16 + y * 5, 2, 3, C.d); shelf(59, 60, m); post(66, 66, 112); post(156, 66, 112); post(246, 66, 112);
      unit(102, 34, 60, 25); R(106, 38, 52, 14, C.k); R(106, 55, 10, 1, C.k); rack(168, 6, 40, 6, 9); unit(224, 24, 34, 35); disc(241, 41, 10, C.k); disc(241, 41, 8, C.m); disc(241, 41, 3, C.k);
      rack(74, 76, 38, 4, 31); rack(116, 76, 38, 4, 8); unit(164, 82, 26, 30); disc(177, 97, 9, C.k); disc(177, 97, 7, C.m); disc(177, 97, 2, C.L); unit(194, 74, 44, 38); R(198, 78, 36, 18, C.d); vents(199, 101, 9, 6); box(262, 70, 30, 42, C.d);
      // far out, only on very wide screens
      for (const q of [-1, 1]) for (let i = 0; i < 4; i++) { const x = q > 0 ? 272 + i * 46 : -312 - i * 46; if (Math.abs(x) - 50 > m) break; if (i % 2) { box(x + 6, 40, 26, 19, C.n); R(x + 7, 41, 24, 1, C.w); unit(x, 78, 40, 34); slits(x + 5, 84, 20, 5); disc(x + 31, 90, 4, C.k); } else { rack(x, 6, 40, 6, 40 + i * q); rack(x, 76, 38, 4, 50 + i * q); } }
      cable(-2, 3, 66, 16, 12, C.k, 2); cable(-6, 3, -113, 30, 14, C.k, 2); cable(2, 3, 30, 46, -4, C.k); cable(78, 42, 84, 76, 6, C.k); cable(86, 42, 128, 76, 14, C.m); cable(66, 40, 42, 70, 12, C.k); cable(-100, 50, -88, 59, 6, C.k); cable(-150, 66, -120, 74, 10, C.k); cable(160, 66, 176, 82, 7, C.k); cable(190, 66, 214, 74, 9, C.w);
    }); R(0, 112, w, 8, C.d); R(0, 112, w, 1, C.k); R(0, 113, w, 1, C.n);
  },
  live(w, t, clock) {
    const m = Math.floor(w / 2); c.save(); c.translate(m, 0);
    // fish
    for (let i = 0; i < 3; i++) { const u = (t * (.035 + i * .012) + i * .37) % 2, right = u < 1, k = right ? u : 2 - u, x = Math.round(-116 + k * 66), y = Math.round(80 + i * 6 + Math.sin(t * .8 + i * 2) * 1.5), rows = FISH[i ? 1 : 0]; sprite(right ? flip(rows) : rows, x - (i ? 0 : 4), y, { f: i === 1 ? '#c9f6ff' : C.a, s: '#4fc3e4', e: C.k }, 0); } for (let i = 0; i < 4; i++) { const u = (t * .22 + i * .27) % 1; R(-60 + Math.round(Math.sin(u * 9 + i)) + i * 2, 98 - u * 24, 1, 1, C.ice); }
    // the hare runs on the green screen
    const W = window, X = -13, Y = 52; for (let i = 0; i < 48; i += 4) R(X + 1 + ((i - t * 14) % 48 + 48) % 48, Y + 27, 2, 1, C.dim); if (W.hare) c.drawImage(W.hare.pixels(W.hare(t * 1.9 % 1), 44, 28, .34, C.green, 1, 1), X + 5, Y + 6);
    // the cat, asleep on the warm monitor: it only breathes
    const b = Math.sin(t * 1.5) > .2 ? 1 : 0, K = '#070b17'; cable(33, 42, 44, 68, -5, K, 4); R(42, 64, 4, 8, K); oval(16, 40 - b, 22, 8 + b, K); R(-4, 40, 40, 6, K); oval(27, 39, 11, 8, K); oval(-9, 40, 9, 6.5, K); for (let i = 0; i < 6; i++) { R(-17 + i * .3, 36 - i, 5 - i * .8, 1, K); R(-6 + i * .1, 35 - i, 5 - i * .8, 1, K); } R(-20, 43, 14, 3, K); cable(-8, 44, -11, 52, -1, K, 4); R(-14, 41, 4, 1, C.L); R(-15, 40, 1, 1, C.L); R(-6, 41, 4, 1, C.L); R(-2, 40, 1, 1, C.L); c.globalAlpha = .5; for (let i = 0; i < 20; i++) R(4 + i, 32 - b - Math.sqrt(Math.max(0, 100 - (i - 10) ** 2)) * .14, 1, 1, C.w); c.globalAlpha = 1;
    // the red numbers are a clock with the visitor's own time
    lamps(clock.slice(0, 2), 110, 41); lamps(clock.slice(2, 4), 126, 41); lamps(clock.slice(4), 142, 41); if (t % 1 < .5) { R(124, 44, 1, 1, C.red); R(124, 47, 1, 1, C.red); R(140, 44, 1, 1, C.red); R(140, 47, 1, 1, C.red); }
    wave(-122, 39, 18, 3, t * 7, C.green); wave(200, 87, 32, 5, t * 10, C.green); for (let i = 0; i < 6; i++) { blink(-182, 10 + i * 9, t, i + 2); blink(200, 10 + i * 9, t, i + 4, i % 3 ? C.green : C.coral); if (i < 4) { blink(104, 80 + i * 9, t, i + 1, i % 2 ? C.coral : C.green); blink(146, 80 + i * 9, t, i + 7); } } for (let i = 0; i < 25; i++) if (Math.sin(t * 2 + i * 1.7) > .75) R(67 + i % 5 * 4, 16 + (i / 5 | 0) * 5, 2, 1, C.green); for (let i = 0; i < 6; i++) blink(-200 + i * 3, 103, t * 2, i, C.coral, 2, 2);
    c.restore();
  }
};
const made = {};
return {
  W: 240, H: 104, names: Object.keys(ROOMS),
  still(name) { if (!made[name]) { const e = document.createElement('canvas'); e.width = 240; e.height = 104; c = e.getContext('2d'); (ROOMS[name] || ROOMS.rack).still(); made[name] = e; } return made[name]; },
  live(name, brush, t) { c = brush; (ROOMS[name] || ROOMS.rack).live(t); },
  lab(brush, w) { c = brush; LAB.still(w); }, labLive(brush, w, t, clock) { c = brush; LAB.live(w, t, clock); }
};
})();
