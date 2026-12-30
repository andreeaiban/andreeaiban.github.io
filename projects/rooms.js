/* The pictures on the front page: small pixel drawings, 240 by 104, made by this file.
   One thing per picture, on the same dark stage, in the light of its project.
   still: everything that never moves, drawn once. live: the few things that do, drawn about nine times a second.
   ROOM.still(name) gives the finished stage, ROOM.live(name, brush, seconds) draws the moving parts on top.
   Phones and narrow columns cut the sides: keep what matters between x 46 and x 194. */
window.ROOM = (() => {
const C = { k: '#0d2136', d: '#10293f', n: '#193b5e', m: '#244b72', w: '#315c87', l: '#4377a6', L: '#6d9cc4', g: '#647c88', G: '#47606f', W: '#5aa0e6', a: '#7eeefc', green: '#7fe8a4', dim: '#2c6b66', coral: '#ef8d70', red: '#d9577c', pink: '#f08fd6', lilac: '#a98bff', ice: '#dfeaff' };
let c;                                                                                       // the brush in use
const R = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const box = (x, y, w, h, f, o = C.k) => { R(x, y, w, h, o); R(x + 1, y + 1, w - 2, h - 2, f); };
const line = (x0, y0, x1, y1, f, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) R(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, w, 1, f); };
const disc = (cx, cy, r, f) => { for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt((r + .35) * (r + .35) - y * y)); R(cx - w, cy + y, 2 * w + 1, 1, f); } };
/* letters, 5 high and mostly 3 wide. One figure per row; two more lists hold the wide ones. */
const GLYPH = {}, WIDE = { M: [17, 27, 21, 17, 17], W: [17, 17, 21, 27, 17], '&': [12, 18, 12, 19, 13], '@': [14, 21, 23, 16, 14] }, FOUR = { N: [9, 13, 11, 9, 9] };
'A25755 B65656 C34443 D65556 E74647 F74644 G34553 H55755 I72227 J11152 K55655 L44447 O25552 P65644 Q25563 R65655 S34216 T72222 U55557 V55552 X55255 Y55222 Z71247 025552 126227 261247 361216 455711 574616 634652 771222 825252 925316 :02020 ;02024 =07070 +02720 -00700 .00002 ,00024 /11244 ?61202 >42124 _00007 (24442 )21112 %51245 $36736 #57575 *52725 !22202 <12421 [64446 ]31113 \'22000'.split(' ').forEach(g => GLYPH[g[0]] = [...g.slice(1)].map(Number));
const span = ch => WIDE[ch] ? 5 : FOUR[ch] ? 4 : 3, width = str => [...String(str).toUpperCase()].reduce((n, ch) => n + span(ch) + 1, -1);
const text = (str, x, y, f, z = 1) => { c.fillStyle = f; for (const ch of String(str).toUpperCase()) { const n = span(ch), g = WIDE[ch] || FOUR[ch] || GLYPH[ch]; if (g) g.forEach((row, j) => { for (let i = 0; i < n; i++) if (row >> (n - 1 - i) & 1) c.fillRect(Math.round(x) + i * z, Math.round(y) + j * z, z, z); }); x += (n + 1) * z; } };
const middle = (str, x, y, f, z = 1) => text(str, x - width(str) * z / 2, y, f, z);
/* number lamps, 5 by 9 */
const SEG = [119, 36, 93, 109, 46, 107, 123, 37, 127, 111], lamp = (n, x, y, f, off) => { [[1, 0, 3, 1], [0, 1, 1, 3], [4, 1, 1, 3], [1, 4, 3, 1], [0, 5, 1, 3], [4, 5, 1, 3], [1, 8, 3, 1]].forEach(([a, b, w, h], i) => R(x + a, y + b, w, h, n !== ' ' && (n === '-' ? i === 3 : SEG[n] >> i & 1) ? f : off)); };
const lamps = (s, x, y, f, off) => { for (const ch of String(s)) { lamp(ch, x, y, f, off); x += 7; } };
const lit = (t, seed) => Math.sin(t * (1.3 + seed % 5 * .7) + seed * 2.4) > -.2;
/* the stage: a dark wall, the light of the project on it, and a floor that reflects it. Hard pixels, like the race above */
const GRID = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const stage = (light, mid = 48, floor = 91) => {
  const l = [1, 3, 5].map(i => parseInt(light.slice(i, i + 2), 16)), d = c.createImageData(240, 104);
  for (let y = 0; y < 104; y++) for (let x = 0; x < 240; x++) {
    const a = (x - 119.5) / 96, b = (y - mid) / 50, e = (x - 119.5) / 74, v = y < floor ? .27 * Math.exp(-(a * a + b * b) * 1.7) : .05 + .21 * Math.exp(-e * e * 1.6) * (1 - (y - floor) / (104 - floor) * .8), q = Math.floor(v * 24 + (GRID[(y & 3) * 4 + (x & 3)] + .5) / 16) / 24;
    [9, 13, 32].forEach((s, n) => d.data[(y * 240 + x) * 4 + n] = s + (l[n] - s) * q); d.data[(y * 240 + x) * 4 + 3] = 255;
  }
  c.putImageData(d, 0, 0);
};

/* two sorts, the same numbers, the same number of steps per second */
const RACE = (() => {
  const run = sort => { const a = [7, 3, 11, 5, 12, 1, 9, 4, 10, 2, 8, 6], log = []; sort(a, (i, j) => { log.push([[...a], i, j]); return a[i] > a[j]; }, (i, j) => { [a[i], a[j]] = [a[j], a[i]]; }); log.push([[...a], -1, -1]); return log; };
  const quick = run((a, over, swap) => { const go = (lo, hi) => { if (lo >= hi) return; let p = lo; for (let i = lo; i < hi; i++) if (over(hi, i)) swap(i, p++); swap(p, hi); go(lo, p - 1); go(p + 1, hi); }; go(0, a.length - 1); });
  const bubble = run((a, over, swap) => { for (let n = a.length - 1; n; n--) for (let i = 0; i < n; i++) if (over(i, i + 1)) swap(i, i + 1); });
  return [['QUICK', C.lilac, '#5a45a8', quick, 54], ['BUBBLE', C.pink, '#8a4a83', bubble, 127]];
})();
const TREE = [['X', 73, 74, 14, C.pink], [':=', 97, 74, 22, C.a], ['5', 129, 74, 14, C.green], [';', 153, 74, 14, C.coral], ['E', 129, 41, 14, C.lilac], ['S', 101, 8, 14, C.ice]], TWIGS = [[2, 4], [0, 5], [1, 5], [4, 5]];
const TRACES = [[[96, 34], [84, 34], [76, 26], [54, 26]], [[96, 42], [66, 42]], [[96, 50], [86, 50], [80, 56], [50, 56]], [[96, 58], [90, 58], [82, 66], [64, 66]], [[144, 34], [152, 34], [160, 26], [178, 26]], [[144, 42], [188, 42]], [[144, 50], [156, 50], [162, 56], [176, 56]], [[144, 58], [150, 58], [158, 66], [186, 66]]];

const ROOMS = {
/* ---------- Index Replication: the index in green, the small portfolio that follows it in pink ---------- */
index: {
  still() {
    stage(C.green); R(108, 82, 24, 8, C.k); R(109, 82, 22, 8, C.m); box(90, 88, 60, 5, C.w); R(91, 89, 58, 1, C.L);
    box(50, 8, 140, 76, C.m); R(51, 9, 138, 1, C.l); box(54, 12, 132, 68, C.d); for (let y = 33; y < 78; y += 11) for (let x = 60; x < 182; x += 4) R(x, y, 1, 1, C.n);
    text('S&P 500', 60, 18, C.green); text('MY PICKS', 180 - width('MY PICKS'), 18, C.pink);
  },
  live(t) {
    const s = Math.floor(t * 5), at = i => 55 + 9 * Math.sin(i * .053) + 5.5 * Math.sin(i * .121 + 1) + 2.4 * Math.sin(i * .37 + 2), pick = i => at(i) + 1.9 * Math.sin(i * .21) + 1.6 + 1.2 * Math.sin(i * .57 + 1);
    for (const [f, fn] of [[C.pink, pick], [C.green, at]]) { let p; for (let i = 0; i < 119; i++) { const y = Math.round(fn(i + s)); R(60 + i, p === undefined ? y : Math.min(p, y), 1, p === undefined ? 1 : Math.max(1, Math.abs(p - y)), f); p = y; } }
    R(178, Math.round(at(118 + s)) - 1, 3, 3, C.ice);
  }
},
/* ---------- Algorithm Race: two sorts against each other ---------- */
race: {
  still() { stage(C.lilac, 56); },
  live(t) {
    const T = Math.max(0, t % 9.5 - .7), n = Math.floor(T * 11);
    for (const [name, f, dark, log, x] of RACE) {
      const [a, i, j] = log[Math.min(n, log.length - 1)], done = n >= log.length - 1; text(name, x, 13, done ? C.ice : f); const s = Math.min(T, (log.length - 1) / 11).toFixed(1); text(s, x + 59 - width(s), 13, done ? C.ice : dark);
      a.forEach((v, k) => { const hot = k === i || k === j, h = v * 5; R(x + k * 5, 90 - h, 4, h, hot ? C.ice : done ? f : dark); if (!done && !hot) R(x + k * 5, 90 - h, 4, 1, f); });
    }
  }
},
/* ---------- Pascal Analyzer: the line falls into pieces, and the grammar grows on top of them ---------- */
pascal: {
  still() { stage(C.a, 52); },
  live(t) {
    const T = t % 7.5, on = i => T > [0, .3, .6, .9, 1.7, 2.5][i], pos = i => [TREE[i][1] + TREE[i][3] / 2, TREE[i][2]];
    for (const [a, b] of TWIGS) { const [x, y] = pos(a), [X, Y] = pos(b); line(x - 1, y - 1, X - 1, Y + 16, on(b) ? C.l : C.n, 2); if (on(b)) line(x - 1, y - 1, X - 1, Y + 16, C.a); }
    TREE.forEach(([s, x, y, w, f], i) => { box(x, y, w, 16, on(i) ? C.d : '#0c1a2e', on(i) ? f : C.m); middle(s, x + w / 2, y + 3, on(i) ? f : C.w, 2); });
  }
},
/* ---------- B.A.N.K.A Rewards Store: a rail with clothes, and points for each of them ---------- */
store: {
  still() {
    stage(C.pink, 40); R(76, 4, 88, 1, '#7b4a78'); R(76, 24, 88, 1, '#7b4a78'); R(75, 5, 1, 19, '#7b4a78'); R(164, 5, 1, 19, '#7b4a78');
    R(58, 35, 124, 2, C.L); R(58, 37, 124, 1, C.k); for (const x of [60, 178]) { R(x, 37, 2, 53, C.l); R(x + 2, 37, 1, 53, C.k); R(x - 5, 90, 12, 2, C.l); }
    const hook = (x, w) => { R(x, 33, 1, 7, C.ice); line(x, 39, x - w, 42, C.L); line(x, 39, x + w, 42, C.L); };
    hook(80, 6); R(74, 42, 13, 24, C.W); for (let i = 1; i < 6; i++) { R(74 - i, 42 + i, 1, 9, C.W); R(86 + i, 42 + i, 1, 9, C.W); } R(78, 42, 5, 2, C.n); R(83, 46, 4, 20, C.l); R(74, 65, 13, 1, C.l);
    hook(107, 4); R(103, 41, 2, 5, C.pink); R(110, 41, 2, 5, C.pink); R(102, 45, 11, 10, C.pink); R(103, 55, 9, 2, C.ice); for (let i = 0; i < 22; i++) R(103 - i * .24, 57 + i, 9 + i * .5, 1, C.pink); for (let i = 0; i < 22; i++) { R(106 - i * .1, 57 + i, 1, 1, '#c26aae'); R(110 + i * .16, 57 + i, 1, 1, '#c26aae'); }
    hook(135, 6); R(129, 42, 13, 29, C.g); R(124, 44, 4, 24, C.G); R(143, 44, 4, 24, C.G); R(128, 43, 1, 6, C.G); R(142, 43, 1, 6, C.G); R(135, 42, 1, 29, C.k); R(132, 42, 3, 5, C.G); R(136, 42, 3, 5, C.G); R(131, 59, 3, 1, C.k); R(137, 59, 3, 1, C.k);
    hook(162, 5); R(156, 42, 13, 3, '#7d62d6'); R(156, 45, 13, 8, C.lilac); R(156, 53, 6, 26, C.lilac); R(163, 53, 6, 26, C.lilac); R(160, 53, 2, 26, '#7d62d6'); R(167, 47, 2, 32, '#7d62d6'); R(162, 44, 1, 7, '#7d62d6');
  },
  live(t) {
    const on = !(t % 13 > 12.4 && t * 9 % 2 < 1); c.globalAlpha = on ? .2 : .05; R(77, 5, 86, 19, C.pink); c.globalAlpha = 1; middle('B.A.N.K.A', 120, 9.5, on ? C.pink : '#7b4a78', 2);
    const k = Math.floor(t / 2.6) % 4, u = t % 2.6 / 1.5; if (u < 1) { const x = [80, 107, 135, 162][k], y = Math.round(58 - u * 12); c.globalAlpha = Math.min(1, (1 - u) * 3); R(x - 9, y - 3, 19, 11, C.k); middle('+50', x, y, C.green); c.globalAlpha = 1; }
  }
},
/* ---------- Bank Race Condition: many threads, one account ---------- */
bank: {
  still() {
    stage(C.green, 54); box(76, 14, 88, 79, C.m); R(77, 15, 86, 1, C.l); R(80, 18, 80, 72, C.n);
    disc(120, 54, 35, C.k); disc(120, 54, 34, C.G); disc(120, 54, 31, C.k); disc(120, 54, 30, C.g); disc(120, 54, 22, C.G); disc(120, 54, 21, C.g); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + .26; R(120 + Math.cos(a) * 26 - 1, 54 + Math.sin(a) * 26 - 1, 3, 3, C.k); }
    for (const y of [36, 66]) { R(153, y, 9, 8, C.k); R(154, y + 1, 7, 6, C.g); } box(88, 2, 64, 15, C.m); R(90, 4, 60, 11, C.k);
  },
  live(t) {
    const T = t % 12, lock = T > 6, U = T % 6, turn = lock ? Math.min(1, U * 1.6) * 2.5 : 0, f = lock ? C.green : C.red;
    for (let i = 0; i < 5; i++) { const a = turn + i * 1.2566, x = 120 + Math.cos(a) * 15, y = 54 + Math.sin(a) * 15; line(120, 55, x, y + 1, C.k, 2); line(120, 54, x, y, C.ice, 2); R(x - 1, y - 1, 4, 4, C.k); R(x - 1, y - 1, 3, 3, C.ice); } disc(120, 54, 5, C.k); disc(120, 54, 4, C.G); R(118, 52, 2, 1, C.ice);
    // the threads: all at once without a lock, one at a time with it
    const dot = (side, y, u, f) => { const x = side < 0 ? 20 + u * 52 : 220 - u * 54; c.globalAlpha = Math.min(1, u * 4); R(x, y, 3, 3, f); c.globalAlpha *= .4; R(x - side * -4, y + 1, 4, 1, f); c.globalAlpha = 1; };
    for (let i = 0; i < 10; i++) { const side = i % 2 ? 1 : -1, y = 28 + (i >> 1) * 12; if (lock) { if (Math.floor(U * 2.4) % 10 === i) dot(side, y, U * 2.4 % 1, C.green); } else dot(side, y, (U * (.6 + i % 3 * .13) + i * .37) % 1, i % 3 ? C.pink : C.coral); }
    const sum = lock ? 0 : [0, 300, 100, -200, 500, 200, -400, -100, 600, 900, 400, 700, 1100, 800, 1300, 1000, 1200, 1500][Math.min(17, Math.floor(U * 3))];
    text('$', 93, 7, f); lamps(String(sum).padStart(5, ' '), 100, 5, f, lock ? '#12382f' : '#3a1b36'); R(139, 9, 7, 5, f); R(140, lock ? 6 : 4, 1, lock ? 3 : 5, f); R(144, lock ? 6 : 4, 1, lock ? 3 : 2, f); R(141, lock ? 5 : 3, 3, 1, f); R(142, 11, 1, 1, C.k);
  }
},
/* ---------- Stranger Things Retro Game: the arcade machine ---------- */
arcade: {
  still() {
    stage(C.pink, 44); R(92, 2, 56, 98, C.k); R(94, 3, 52, 95, '#3a2a78'); R(94, 3, 2, 95, '#5a46a6'); R(144, 3, 2, 95, '#2a1d5c'); box(97, 6, 46, 12, C.d); box(97, 21, 46, 37, C.k); R(99, 23, 42, 33, '#0b0f24');
    R(91, 60, 58, 9, C.k); R(92, 61, 56, 5, '#4a3790'); R(92, 61, 56, 1, '#7a64c8'); R(104, 57, 2, 5, C.k); disc(105, 56, 2, C.red); for (const [x, f] of [[122, C.pink], [128, C.a], [134, C.green]]) { R(x, 62, 3, 2, f); R(x, 64, 3, 1, C.k); }
    box(110, 74, 20, 17, C.d); for (const x of [114, 122]) { box(x, 77, 5, 7, C.k); R(x + 2, 78, 1, 4, C.coral); } R(96, 72, 10, 22, '#2f2168'); R(134, 72, 10, 22, '#2f2168');
  },
  live(t) {
    const on = Math.floor(t * 1.4) % 2; text('PLAY', 113, 10, on ? C.pink : '#a0588f'); R(100, 9, 2, 7, on ? C.a : C.dim); R(138, 9, 2, 7, on ? C.dim : C.a);
    // on its screen: run through the forest, collect hearts
    c.save(); c.beginPath(); c.rect(99, 23, 42, 33); c.clip(); R(99, 23, 42, 33, '#160d2c'); for (let k = 0; k < 2; k++) { const v = [5, 11][k], f = ['#2b1846', '#43205a'][k]; for (let i = -1; i < 7; i++) { const x = 99 + ((i * 9 - t * v) % 54 + 54) % 54 - 6, h = 14 + (i * 7 + k * 5 + 21) % 9; for (let y = 0; y < h; y++) { const w = 1 + y % 4 + (y / 5 | 0); R(x - (w >> 1) + 3, 50 - h + y, w, 1, f); } } }
    R(99, 50, 42, 6, '#7a2350'); R(99, 50, 42, 1, C.red); const jump = Math.max(0, Math.sin(t * 3)) * 7, px = 109, py = 45 - jump; R(px, py, 3, 2, C.ice); R(px, py + 2, 3, 2, C.W); R(px + (t * 8 % 2 < 1 ? 0 : 2), py + 4, 1, 1, C.ice); R(px + 1, py + 4, 1, 1, C.ice);
    for (let i = 0; i < 2; i++) { const x = 141 - (t * 11 + i * 26) % 52, y = 40 + i * 4; if (x > 110) { R(x, y, 2, 2, C.red); R(x + 3, y, 2, 2, C.red); R(x, y + 1, 5, 2, C.red); R(x + 1, y + 3, 3, 1, C.red); R(x + 2, y + 4, 1, 1, C.red); } } for (let i = 0; i < 4; i++) R(101 + i * 4, 25, 3, 2, i < 3 ? C.red : '#43205a'); c.restore();
  }
},
/* ---------- MIPS Decoder: 32 bits in, one instruction out ---------- */
chip: {
  still() {
    stage(C.a, 46); TRACES.forEach(p => { p.slice(1).forEach((q, i) => line(...p[i], ...q, C.w)); const [x, y] = p[p.length - 1]; box(x - 2, y - 2, 5, 5, C.k, C.l); });
    for (const y of [33, 41, 49, 57]) { R(93, y, 4, 3, C.L); R(143, y, 4, 3, C.L); } box(96, 26, 48, 42, C.k); R(98, 28, 44, 38, '#16233f'); R(98, 28, 44, 1, C.l); R(101, 31, 3, 3, C.m); middle('MIPS', 120, 42, C.ice, 2);
  },
  live(t) {
    const LIST = [['000000 10001 10010 01000 00000 100000', 'ADD $T0,$S1,$S2'], ['100011 10010 10001 0000000001100100', 'LW $S1,100($S2)'], ['101011 10001 10011 0000000001100100', 'SW $S3,100($S1)']], [bits, say] = LIST[Math.floor(t / 6) % 3], T = t % 6, n = Math.floor(T * 16), hue = [C.pink, C.a, C.a, C.green, C.lilac, C.coral]; let x = 120 - ([...bits].length * 3.3 + (bits.split(' ').length - 1) * 1.7) / 2, g = 0, k = 0;
    for (const b of bits) { if (b === ' ') { x += 5; g++; continue; } R(x, 10, 2, 7, C.d); if (k < n) { if (b === '1') R(x, 10, 2, 7, hue[g]); else { R(x, 10, 2, 7, C.n); R(x, 16, 2, 1, hue[g]); } } x += 3.3; k++; }
    if (T > 2.1) text(say.slice(0, Math.floor((T - 2.1) * 14)), 120 - width(say), 78, C.green, 2);
    TRACES.forEach((p, i) => { const out = i > 3, u = (t * (.5 + i % 3 * .16) + i * .29) % 1.5; if (u > 1) return; const way = out ? p : [...p].reverse(), L = way.slice(1).map((q, j) => Math.max(Math.abs(q[0] - way[j][0]), Math.abs(q[1] - way[j][1]))), all = L.reduce((a, b) => a + b); for (let q = 0; q < 5; q++) { let d = u * all - q; if (d < 0) continue; let j = 0; while (j < L.length - 1 && d > L[j]) d -= L[j++]; const v = Math.min(1, d / L[j]); R(way[j][0] + (way[j + 1][0] - way[j][0]) * v, way[j][1] + (way[j + 1][1] - way[j][1]) * v, 1, 1, q ? C.a : C.ice); } });
  }
},
/* ---------- GroceryGO: things drop into a cart, and the total follows ---------- */
grocery: {
  still() { stage(C.ice, 50); },
  live(t) {
    const T = t % 9, x = 70, ITEMS = [
      [2.49, 12, 24, (X, Y) => { R(X, Y + 5, 13, 19, C.ice); R(X + 2, Y + 2, 9, 3, C.ice); R(X + 4, Y, 5, 2, C.W); R(X, Y + 11, 13, 6, C.W); R(X + 11, Y + 5, 2, 19, '#b9c8e6'); }],
      [1.99, 29, 28, (X, Y) => { R(X + 3, Y, 4, 3, C.ice); R(X + 3, Y + 3, 4, 5, C.green); R(X, Y + 8, 10, 20, C.green); R(X, Y + 13, 10, 7, C.ice); R(X + 8, Y + 8, 2, 20, '#4fae7c'); }],
      [.99, 43, 15, (X, Y) => { R(X + 2, Y + 3, 11, 12, C.red); R(X, Y + 5, 15, 7, C.red); R(X + 3, Y + 5, 3, 3, C.pink); R(X + 7, Y, 1, 4, C.coral); R(X + 8, Y + 1, 4, 2, C.green); }]];
    let sum = 0; ITEMS.forEach(([p, dx, h, draw], i) => { const u = Math.min(1, Math.max(0, (T - i * 1.7 - .6) * 1.7)); if (u <= 0) return; if (u >= 1) sum += p; draw(x + dx, -30 + (92 - h - 22) * u * u + 0); });
    // the basket in front of them
    for (let i = 0; i < 30; i++) { const a = x + 4 + i * .3, w = 66 - i * .62; if (i % 7 === 0 || i === 29) R(a, 40 + i, w, i && i < 29 ? 1 : 2, i && i < 29 ? C.L : C.ice); } for (let i = 0; i < 9; i++) line(x + 5 + i * 8, 41, x + 13 + i * 5.8, 69, i % 8 ? C.L : C.ice);
    line(x + 4, 40, x - 5, 31, C.ice, 2); R(x - 14, 29, 12, 3, C.pink); line(x + 13, 70, x + 9, 79, C.L, 2); R(x + 9, 79, 52, 2, C.L); for (const w of [16, 53]) { disc(x + w, 86, 4, C.k); disc(x + w, 86, 3, C.l); R(x + w, 86, 1, 1, C.ice); }
    text('$' + sum.toFixed(2), 158, 50, C.green, 2);
  }
},
/* ---------- Password Guesser: every combination, very fast ---------- */
guess: {
  still() { stage(C.lilac, 42); for (let i = 0; i < 4; i++) { box(56 + i * 33, 14, 29, 40, C.d, C.w); R(57 + i * 33, 15, 27, 1, C.l); } },
  live(t) {
    const T = t % 7, hit = T > 5.4, ch = 'BDGHJKLPQRTUVXZ23456789$%#?!', r = rnd(Math.floor(t * 11) * 31 + 7), won = 'K7$X';
    for (let i = 0; i < 4; i++) { if (hit) { R(56 + i * 33, 14, 29, 1, C.green); R(56 + i * 33, 53, 29, 1, C.green); R(56 + i * 33, 14, 1, 40, C.green); R(84 + i * 33, 14, 1, 40, C.green); } text(hit ? won[i] : ch[Math.floor(r() * ch.length)], 64.5 + i * 33, 24, hit ? C.green : C.lilac, 4); }
    lamps(String(Math.floor(Math.min(T, 5.4) * 1318271)).padStart(8, '0').slice(-8), 93, 68, hit ? C.green : C.pink, '#221c46');
  }
},
/* ---------- Database Systems: two roles ask, the grants decide ---------- */
database: {
  still() {
    stage(C.a, 56); for (let i = 0; i < 3; i++) { const y = 34 + i * 18; R(98, y, 44, 16, C.k); R(99, y, 42, 15, C.w); R(99, y, 5, 15, C.l); R(134, y, 7, 15, C.m); }
    for (let i = 2; i >= 0; i--) { const y = 34 + i * 18; for (let k = -4; k <= 4; k++) { const w = Math.round(22 * Math.sqrt(1 - k * k / 25)); R(120 - w, y + 15 + k, 2 * w, 1, C.k); if (k < 4) R(120 - w + 1, y + 14 + k, 2 * w - 2, 1, C.w); } }
    for (let i = 0; i < 3; i++) for (let k = -4; k <= 4; k++) { const w = Math.round(22 * Math.sqrt(1 - k * k / 25)), y = 34 + i * 18; if (!i) { R(120 - w, y + k, 2 * w, 1, C.k); if (Math.abs(k) < 4) R(120 - w + 1, y + k, 2 * w - 2, 1, C.L); } else if (k > 0) R(120 - w, y + k, 2 * w, 1, C.k); }
    text('USER', 52, 34, C.ice); text('ADMIN', 170, 34, C.ice); for (const [x, w] of [[52, 15], [170, 19]]) R(x, 41, w, 1, C.w);
  },
  live(t) {
    const LIST = [[0, 'SELECT', 1], [1, 'SELECT', 1], [0, 'DELETE', 1], [1, 'DELETE', 0]], T = t % 10.4, [who, what, may] = LIST[Math.floor(T / 2.6)], u = T % 2.6, go = Math.min(1, u / .9), back = may ? 0 : Math.max(0, Math.min(1, (u - .95) / .5)), f = u < .9 ? C.a : may ? C.green : C.red;
    const near = who ? 145 : 70, far = who ? 166 : 48, x = far + (near - far) * (go - back * .6), y = 57; if (!(may && u > 1.5)) { R(x - 2, y - 3, 27, 11, C.k); text(what, x, y, f); }
    for (let i = 0; i < 3; i++) { const on = u > .9 && u < 2.3 && (may || i === 0); R(130, 45 + i * 18, 3, 3, on ? f : C.k); }
    if (u > .9 && u < 2.4) middle(may ? 'GRANTED' : 'DENIED', 120, 11, f, 2);
  }
},
/* ---------- Data Structures: down the search tree by name, straight to the place by number ---------- */
tree: {
  still() { stage(C.lilac, 46); },
  live(t) {
    const N = [['M', 120, 8], ['G', 88, 32], ['T', 152, 32], ['C', 71, 56], ['K', 105, 56], ['P', 135, 56], ['W', 169, 56]], GO = [[4, [0, 1, 4]], [5, [0, 2, 5]], [3, [0, 1, 3]], [6, [0, 2, 6]]], [goal, way] = GO[Math.floor(t / 3.4) % 4], n = Math.min(3, Math.floor(t % 3.4 / .6)), seen = way.slice(0, n), hit = n === 3;
    for (let i = 1; i < 7; i++) { const [, x, y] = N[i], [, X, Y] = N[(i - 1) >> 1], on = seen.includes(i); line(X, Y + 14, x, y - 1, on ? C.lilac : C.n, 2); }
    N.forEach(([s, x, y], i) => { const on = seen.includes(i), f = hit && i === goal ? C.green : on ? C.lilac : C.w; box(x - 8, y, 17, 15, on ? C.d : '#0c1a2e', f); middle(s, x + .5, y + 3, on ? (f === C.green ? f : C.ice) : C.l, 2); });
    for (let i = 0; i < 10; i++) { const on = hit && i === [0, 0, 0, 1, 4, 6, 8][goal]; box(60 + i * 12, 81, 13, 10, on ? C.d : '#0c1a2e', C.w); R(64 + i * 12, 85, 5, 2, on ? C.green : C.n); } if (hit) { const i = [0, 0, 0, 1, 4, 6, 8][goal]; R(60 + i * 12, 81, 13, 1, C.green); R(60 + i * 12, 90, 13, 1, C.green); R(60 + i * 12, 81, 1, 10, C.green); R(72 + i * 12, 81, 1, 10, C.green); }
  }
},
/* ---------- for projects without a picture of their own ---------- */
rack: {
  still() { stage(C.W); box(88, 6, 64, 88, C.n); for (let i = 0; i < 8; i++) { box(91, 9 + i * 10, 58, 10, C.m); R(92, 10 + i * 10, 56, 1, C.l); for (let k = 0; k < 3; k++) R(95, 12 + i * 10 + k * 2, 26, 1, C.k); } },
  live(t) { for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) R(132 + k * 5, 13 + i * 10, 3, 2, lit(t, i * 3 + k) ? [C.green, C.a, C.pink][(i + k) % 3] : C.k); }
}
};
/* the end of the page: one quiet row of servers from side to side, 46 high */
const LIGHTS = [C.green, C.a, C.green, C.lilac, C.green, C.pink], slot = (w, i) => Math.floor(w / 2) - 19 + i * 38;
const ROW = {
  still(w) { const n = Math.ceil(w / 76) + 1; for (let i = -n; i <= n; i++) { const x = slot(w, i), tall = 4 + ((i * 7 % 3) + 3) % 3, y = 46 - tall * 7; R(x, y, 34, tall * 7, '#070a18'); for (let k = 0; k < tall; k++) { R(x + 1, y + 1 + k * 7, 32, 6, '#0f1733'); R(x + 1, y + 1 + k * 7, 32, 1, '#1c2850'); R(x + 4, y + 4 + k * 7, 12, 1, '#070a18'); } } },
  live(w, t) { const n = Math.ceil(w / 76) + 1; for (let i = -n; i <= n; i++) { const x = slot(w, i), tall = 4 + ((i * 7 % 3) + 3) % 3; for (let k = 0; k < tall; k++) for (let q = 0; q < 2; q++) { const s = (i + 40) * 5 + k * 3 + q; if (s % 7 > 1 && lit(t, s)) R(x + 23 + q * 4, 46 - tall * 7 + 3 + k * 7, 2, 2, LIGHTS[s % 6]); } } }
};
const made = {};
return {
  W: 240, H: 104, names: Object.keys(ROOMS),
  still(name) { if (!made[name]) { const e = document.createElement('canvas'); e.width = 240; e.height = 104; c = e.getContext('2d'); (ROOMS[name] || ROOMS.rack).still(); made[name] = e; } return made[name]; },
  live(name, brush, t) { c = brush; (ROOMS[name] || ROOMS.rack).live(t); },
  row(brush, w) { c = brush; ROW.still(w); }, rowLive(brush, w, t) { c = brush; ROW.live(w, t); }
};
})();
