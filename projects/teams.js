/* Two small demos for every project: how a blue team uses its idea, and how a red team attacks it.
   Everything is made up and runs in this page. Nothing is sent anywhere. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const n = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = v => (v < 0 ? '-$' : '$') + n(Math.abs(v), 2);
  const COLORS = ['#7fd0ff', '#c79bff', '#6ff0a4', '#ffffff'], RED = '#ff8b98', GREEN = '#6ff0a4', QUIET = '#9db8aa';
  // what every demo gets: its own box, a finder, a drawing helper and a switch for the fix
  const kit = box => {
    const k = name => box.querySelector(`[data-k="${name}"]`), all = s => [...box.querySelectorAll(s)];
    const draw = (svg, tag, at, text) => { const e = document.createElementNS(NS, tag); for (const a in at) e.setAttribute(a, at[a]); if (text != null) e.textContent = text; svg.append(e); return e; };
    const say = (name, text, cls = '') => { const e = k(name); e.textContent = text; e.className = (e.dataset.base ??= e.className.replace(/\b(good|bad)\b/g, '').trim()) + (cls ? ' ' + cls : ''); };
    const flip = (name, then) => { const b = k(name); b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); then(); }); return () => b.getAttribute('aria-pressed') === 'true'; };
    const pick = (attr, then) => { const L = all(`[data-${attr}]`); let now = L[0].dataset[attr]; const set = v => { now = v; L.forEach(b => b.setAttribute('aria-pressed', b.dataset[attr] === v)); }; set(now); L.forEach(b => b.addEventListener('click', () => { set(b.dataset[attr]); then(now); })); return () => now; };
    const log = name => { const e = k(name); return (t, cls) => { e.append(el('div', t, cls)); while (e.children.length > 60) e.firstChild.remove(); e.scrollTop = e.scrollHeight; }; };
    return { box, k, all, draw, say, flip, pick, log };
  };
  const rows = (table, list) => { const b = table.querySelector('tbody'); b.textContent = ''; for (const r of list) { const tr = el('tr'); for (const c of r) { const [t, cls] = Array.isArray(c) ? c : [c]; tr.append(el('td', t, cls)); } b.append(tr); } };
  const chip = (list, word, label, color) => { const e = el('span', word); e.style.setProperty('--c', color); e.append(el('small', label)); list.append(e); };

  /* ---------- the nine instructions of the MIPS project, and bne, which is one bit away from beq ---------- */
  const REG = ['zero', 'at', 'v0', 'v1', 'a0', 'a1', 'a2', 'a3', 't0', 't1', 't2', 't3', 't4', 't5', 't6', 't7', 's0', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 't8', 't9', 'k0', 'k1', 'gp', 'sp', 'fp', 'ra'];
  const mips = word => {
    const op = word >>> 26, rs = word >>> 21 & 31, rt = word >>> 16 & 31, rd = word >>> 11 & 31, imm = word << 16 >> 16, r = i => '$' + REG[i];
    if (!op) { const f = { 32: 'add', 34: 'sub', 36: 'and', 37: 'or', 42: 'slt' }[word & 63]; return { name: f, text: f ? `${f} ${r(rd)}, ${r(rs)}, ${r(rt)}` : null, rs, rt, imm }; }
    const name = { 8: 'addi', 35: 'lw', 43: 'sw', 4: 'beq', 5: 'bne' }[op];
    return { name, rs, rt, imm, text: !name ? null : name === 'addi' ? `addi ${r(rt)}, ${r(rs)}, ${imm}` : name[0] === 'b' ? `${name} ${r(rs)}, ${r(rt)}, ${imm}` : `${name} ${r(rt)}, ${imm}(${r(rs)})` };
  };
  const hex = w => (w >>> 0).toString(16).toUpperCase().padStart(8, '0');

  const TEAMS = {
    /* ===== Index Replication ===== */
    kmeans({ k, draw, say }) {
      const svg = k('plot'), P = [], add = (name, x, y) => P.push({ name, x, y });
      [[5, 40], [7, 62], [4, 55], [8, 38], [6, 75], [9, 58], [5, 68], [7, 48], [3, 44]].forEach(([x, y], i) => add('office ' + (i + 1), x, y));
      [[19, 150], [22, 175], [17, 168], [24, 142], [21, 128], [18, 188], [25, 166], [20, 160]].forEach(([x, y], i) => add('developer ' + (i + 1), x, y));
      [[41, 58], [45, 72], [39, 46], [43, 40], [47, 55], [40, 70], [44, 62]].forEach(([x, y], i) => add('service ' + (i + 1), x, y));
      add('j.rivera', 11, 262);
      const X = v => 56 + v * 11.4, Y = v => 268 - v * .86, far = (p, c) => Math.hypot(X(p.x) - X(c.x), Y(p.y) - Y(c.y));
      let C, round = 0, timer = 0;
      const paint = done => {
        svg.textContent = ''; draw(svg, 'path', { d: 'M56 16V268H620', fill: 'none', stroke: '#2f6f9a', 'stroke-width': 2 });
        draw(svg, 'text', { x: 620, y: 294, 'text-anchor': 'end', fill: QUIET, 'font-size': 17 }, 'logins per day'); draw(svg, 'text', { x: 66, y: 28, fill: QUIET, 'font-size': 17 }, 'MB sent out per day');
        for (const p of P) { if (p.g != null) draw(svg, 'path', { d: `M${X(p.x)} ${Y(p.y)}L${X(C[p.g].x)} ${Y(C[p.g].y)}`, stroke: COLORS[p.g], opacity: .3 }); }
        for (const p of P) { draw(svg, 'circle', { cx: X(p.x), cy: Y(p.y), r: 7, fill: p.g == null ? QUIET : COLORS[p.g] }); if (done && p.odd) { draw(svg, 'circle', { cx: X(p.x), cy: Y(p.y), r: 15, fill: 'none', stroke: RED, 'stroke-width': 3 }); draw(svg, 'text', { x: X(p.x) + 24, y: Y(p.y) + 6, fill: '#fff', 'font-size': 18 }, p.name); } }
        if (C) C.forEach((c, i) => draw(svg, 'path', { d: `M${X(c.x) - 9} ${Y(c.y)}h18M${X(c.x)} ${Y(c.y) - 9}v18`, stroke: COLORS[i], 'stroke-width': 4 }));
      };
      const step = () => {
        let moved = false; for (const p of P) { const g = C.map(c => far(p, c)).reduce((a, d, i, L) => d < L[a] ? i : a, 0); if (g !== p.g) moved = true; p.g = g; }
        C = C.map((c, i) => { const m = P.filter(p => p.g === i); return m.length ? { x: m.reduce((s, p) => s + p.x, 0) / m.length, y: m.reduce((s, p) => s + p.y, 0) / m.length } : c; }); round++; return moved;
      };
      const judge = () => { C.forEach((c, i) => { const m = P.filter(p => p.g === i), d = m.map(p => far(p, c)).sort((a, b) => a - b), mid = d[d.length >> 1]; m.forEach(p => p.odd = far(p, c) > mid * 3.5); }); const odd = P.filter(p => p.odd); say('out', `${P.length} accounts, ${C.length} groups after ${round} rounds. ${odd.length} account stands far from its group: ${odd.map(p => p.name + ', ' + p.y + ' MB a day').join('; ')}.`, 'bad'); paint(true); };
      const run = () => { clearTimeout(timer); P.forEach(p => { p.g = null; p.odd = false; }); C = [P[1], P[4], P[18]].map(p => ({ x: p.x, y: p.y })); round = 0; const go = () => { const more = step(); if (more && round < 20) { say('out', `Round ${round}: every account joins its nearest center, then the centers move.`); paint(); still ? go() : timer = setTimeout(go, 520); } else judge(); }; go(); };
      paint(); k('run').addEventListener('click', run);
    },
    drift({ k, draw, say, flip }) {
      const svg = k('plot'), GOAL = 1000, DAYS = 90, X = d => 62 + d * 6.2, Y = v => 268 - Math.min(v, GOAL * 1.05) * .235, range = k('speed');
      const show = () => {
        const r = +range.value / 100, val = [], lim = []; let end = 'slow', at = DAYS; k('rate').textContent = range.value + '% more each day';
        for (let d = 0; d <= DAYS; d++) {
          const past = val.slice(-7), v = 100 * (1 + r) ** d, l = fixed() ? 150 : 1.5 * (past.length ? past.reduce((a, b) => a + b, 0) / past.length : 100);
          val.push(v); lim.push(l); if (v > l) { end = 'caught'; at = d; break; } if (v >= GOAL) { end = 'goal'; at = d; break; }
        }
        svg.textContent = ''; draw(svg, 'path', { d: 'M62 16V268H630', fill: 'none', stroke: '#8a3a45', 'stroke-width': 2 }); draw(svg, 'text', { x: 630, y: 294, 'text-anchor': 'end', fill: QUIET, 'font-size': 17 }, '90 days'); draw(svg, 'text', { x: 72, y: 26, fill: QUIET, 'font-size': 17 }, 'MB sent out per day');
        [0, 500, 1000].forEach(v => draw(svg, 'text', { x: 54, y: Y(v) + 6, 'text-anchor': 'end', fill: QUIET, 'font-size': 16 }, v));
        const line = (L, c, dash) => draw(svg, 'path', { d: 'M' + L.map((v, d) => X(d) + ' ' + Y(v)).join('L'), fill: 'none', stroke: c, 'stroke-width': 3.5, ...(dash ? { 'stroke-dasharray': '9 7' } : {}) });
        line(lim, '#7fd0ff', true); line(val, RED); draw(svg, 'circle', { cx: X(at), cy: Y(val[at]), r: 8, fill: end === 'caught' ? '#7fd0ff' : RED });
        say('out', end === 'caught' ? `Caught on day ${at}, at ${n(val[at])} MB. The upload crossed the alert line.` : end === 'goal' ? `Day ${at}: ${n(val[at])} MB a day, ten times the start, and never one alert. The model learned the attack as normal.` : `After 90 days: ${n(val[DAYS])} MB a day, and no alert.`, end === 'caught' ? 'good' : 'bad');
      };
      const fixed = flip('fix', () => show()); range.addEventListener('input', show); show();
    },

    /* ===== Algorithm Race ===== */
    search({ k }) {
      const TEXT = `GET /index.html HTTP/1.1 200\nGET /shop/list?page=2 HTTP/1.1 200\nPOST /login user=mia HTTP/1.1 302\nGET /files?name=../../../etc/passwd HTTP/1.1 403\nGET /shop/item?id=7 UNION SELECT card FROM orders HTTP/1.1 500\nGET /images/logo.png HTTP/1.1 200\nPOST /upload name=report.php.jpg HTTP/1.1 200\nGET /files?name=../../../windows/win.ini HTTP/1.1 403\nGET /contact HTTP/1.1 200`;
      const ALG = {
        'Brute force'(p, t) { let c = 0; const at = []; for (let i = 0; i <= t.length - p.length; i++) { let j = 0; while (j < p.length) { c++; if (t[i + j] !== p[j]) break; j++; } if (j === p.length) at.push(i); } return [at, c]; },
        'Knuth-Morris-Pratt'(p, t) { let c = 0; const at = [], L = [0]; for (let i = 1, l = 0; i < p.length;) { if (p[i] === p[l]) L[i++] = ++l; else if (l) l = L[l - 1]; else L[i++] = 0; } for (let i = 0, j = 0; i < t.length;) { c++; if (p[j] === t[i]) { i++; j++; if (j === p.length) { at.push(i - j); j = L[j - 1]; } } else if (j) j = L[j - 1]; else i++; } return [at, c]; },
        'Boyer-Moore'(p, t) { let c = 0; const at = [], last = {}, m = p.length; [...p].forEach((x, i) => last[x] = i); for (let s = 0; s <= t.length - m;) { let j = m - 1; while (j >= 0 && (c++, p[j] === t[s + j])) j--; if (j < 0) { at.push(s); s += s + m < t.length ? m - (last[t[s + m]] ?? -1) : 1; } else s += Math.max(1, j - (last[t[s + j]] ?? -1)); } return [at, c]; }
      };
      const show = () => {
        const p = k('sig').value, R = Object.entries(ALG).map(([name, f]) => [name, ...f(p, TEXT)]), hits = R[0][1], out = k('text'); out.textContent = ''; let i = 0;
        for (const h of hits) { if (h < i) continue; out.append(TEXT.slice(i, h), el('mark', p)); i = h + p.length; } out.append(TEXT.slice(i));
        rows(k('table'), R.map(([name, at, c]) => [name, [at.length + (at.length === 1 ? ' hit' : ' hits'), 'num'], [n(c), 'num'], [Math.round(c / TEXT.length * 100) + '%', 'num']]));
        k('out').textContent = `All three find the same ${hits.length === 1 ? 'hit' : 'hits'} in ${n(TEXT.length)} characters. Boyer-Moore starts at the end of the signature, so it can jump ahead. On a busy network, that decides whether a sensor keeps up.`;
      };
      k('sig').addEventListener('change', show); show();
    },
    path({ k, draw, say }) {
      const N = { laptop: ['HR laptop', 70, 160], help: ['Helpdesk', 230, 50], print: ['Print server', 170, 270], sql: ['SQL service', 400, 270], file: ['File server', 480, 165], it: ['IT admin', 450, 50], da: ['Domain admin', 640, 160] };
      const E = [['laptop', 'help', 2, 'Same local password on every PC'], ['help', 'it', 3, 'Helpdesk may reset an admin password'], ['it', 'da', 1, 'IT admin is a domain admin every day'], ['laptop', 'print', 1, 'Open share on the print server'], ['print', 'sql', 2, 'Password inside a script'], ['sql', 'file', 1, 'Service account is local admin'], ['file', 'it', 2, 'Admin stays logged in'], ['sql', 'da', 6, 'Service password that can be cracked']].map(e => ({ a: e[0], b: e[1], w: e[2], why: e[3], on: true }));
      const svg = k('plot'), dijkstra = () => { const D = { laptop: 0 }, prev = {}, done = new Set(); for (;;) { const u = Object.keys(D).filter(v => !done.has(v)).sort((a, b) => D[a] - D[b])[0]; if (!u) break; done.add(u); for (const e of E) if (e.on && e.a === u && D[u] + e.w < (D[e.b] ?? 1 / 0)) { D[e.b] = D[u] + e.w; prev[e.b] = e; } } if (D.da == null) return null; const way = []; for (let v = 'da'; v !== 'laptop'; v = prev[v].a) way.unshift(prev[v]); return { cost: D.da, way }; };
      const show = () => {
        const r = dijkstra(); svg.textContent = '';
        for (const e of E) { const [, x1, y1] = N[e.a], [, x2, y2] = N[e.b], hot = r?.way.includes(e), l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, c = hot ? RED : e.on ? '#7d8f86' : '#33463c', gap = Math.min((N[e.b][0].length * 4.7 + 13) / Math.abs(ux || .001), 22 / Math.abs(uy || .001)), ex = x2 - ux * gap, ey = y2 - uy * gap;
          draw(svg, 'path', { d: `M${x1} ${y1}L${ex} ${ey}`, stroke: c, 'stroke-width': hot ? 5 : 2.5, ...(e.on ? {} : { 'stroke-dasharray': '4 9' }) }); if (e.on) draw(svg, 'path', { d: `M${ex} ${ey}l${-ux * 13 - uy * 7} ${-uy * 13 + ux * 7}l${uy * 14} ${-ux * 14}Z`, fill: c });
          if (e.on) { const mx = (x1 + ex) / 2, my = (y1 + ey) / 2; draw(svg, 'circle', { cx: mx, cy: my, r: 13, fill: '#0b0507', stroke: c, 'stroke-width': 2 }); draw(svg, 'text', { x: mx, y: my + 6, 'text-anchor': 'middle', 'font-size': 17, fill: '#fff' }, e.w); } }
        for (const id in N) { const [t, x, y] = N[id], hot = id === 'laptop' || r?.way.some(e => e.b === id), w = t.length * 9.4 + 18; draw(svg, 'rect', { x: x - w / 2, y: y - 18, width: w, height: 36, rx: 5, fill: '#0b0507', stroke: hot ? RED : '#7d8f86', 'stroke-width': 2.5 }); draw(svg, 'text', { x, y: y + 6, 'text-anchor': 'middle', 'font-size': 16, fill: hot ? '#fff' : QUIET }, t); }
        r ? say('out', `Easiest way in, effort ${r.cost}: ${['HR laptop', ...r.way.map(e => N[e.b][0])].join(' > ')}.`, 'bad') : say('out', 'No way to domain admin is left.', 'good');
      };
      E.forEach(e => { const b = el('button', e.why); b.type = 'button'; b.setAttribute('aria-pressed', false); b.addEventListener('click', () => { e.on = !e.on; b.setAttribute('aria-pressed', !e.on); show(); }); k('cuts').append(b); }); show();
    },

    /* ===== Pascal Analyzer ===== */
    unhide({ k, say }) {
      const show = () => {
        const raw = k('cmd').value, RULE = /powershell.*\s-enc/, clean = raw.replace(/\^/g, '').replace(/"\s*\+\s*"/g, '').replace(/"/g, '').toLowerCase(), list = k('tokens'); list.textContent = ''; let secret = '';
        const keep = raw.replace(/\^/g, '').replace(/"\s*\+\s*"/g, '').replace(/"/g, '').split(/\s+/);
        clean.split(/\s+/).forEach((w, i) => { const data = /^[a-z0-9+/]{16,}=*$/.test(w); if (data) secret = keep[i]; chip(list, data ? keep[i].slice(0, 12) + '...' : w, i ? w[0] === '-' ? 'option' : data ? 'encoded data' : 'value' : 'program', i ? w[0] === '-' ? '#c79bff' : data ? '#ffffff' : QUIET : GREEN); });
        say('raw', RULE.test(raw) ? 'Match' : 'No match', RULE.test(raw) ? 'good' : 'bad'); say('clean', RULE.test(clean) ? 'Match' : 'No match', RULE.test(clean) ? 'good' : 'bad');
        let plain = ''; try { plain = atob(secret).replace(/\0/g, ''); } catch { } k('plain').textContent = plain ? `Decoded, the hidden command is: ${plain}` : '';
      };
      k('cmd').addEventListener('change', show); show();
    },
    waf({ k, all, flip, say }) {
      const read = s => { const out = []; s = s.replace(/\/\*!\d*([\s\S]*?)\*\//g, ' $1 ').replace(/\/\*[\s\S]*?\*\//g, ' '); const re = /'[^']*'?|\w+|[^\s\w]/g; let m; while (m = re.exec(s)) out.push(m[0]); return out; };
      const show = () => {
        const s = k('in').value, T = read(s), bad = T.some((t, i) => /^union$/i.test(t) && /^select$/i.test(T[i + 1] || '')), text = /union\s+select/i.test(s), stop = fixed() ? bad : text, list = k('tokens'); list.textContent = '';
        T.forEach((t, i) => { const hot = bad && (/^union$/i.test(t) && /^select$/i.test(T[i + 1] || '') || /^select$/i.test(t) && /^union$/i.test(T[i - 1] || '')); chip(list, t, hot ? 'keyword' : /^\d+$/.test(t) ? 'number' : /^\w/.test(t) ? 'word' : 'symbol', hot ? RED : QUIET); });
        say('filter', stop ? 'Blocked' : 'Let through', stop ? 'good' : bad ? 'bad' : ''); say('out', bad && !stop ? 'The filter saw nothing, and the database still reads UNION SELECT. The attack works.' : bad ? 'Stopped. The filter and the database agree on what the text says.' : stop ? 'A harmless request was blocked.' : 'Harmless, and rightly let through.', bad && !stop ? 'bad' : '');
      };
      const fixed = flip('fix', () => show()); k('in').addEventListener('input', show); all('[data-put]').forEach(b => b.addEventListener('click', () => { k('in').value = b.dataset.put; show(); })); show();
    },

    /* ===== Database Systems ===== */
    hunt({ k, pick }) {
      const L = [], add = (t, who, from, ok) => L.push({ t, who, from, ok }), names = ['firefly', 'sunshine', 'autumnleaf', 'dragonfly', 'bluebird'], time = s => new Date(Date.UTC(2026, 0, 5, 8, 0, s)).toISOString().slice(11, 19);
      names.forEach((w, i) => { add(20 + i * 47, w, '198.51.100.' + (20 + i), true); if (i % 2) add(12 + i * 47, w, '198.51.100.' + (20 + i), false); }); for (let i = 0; i < 9; i++) add(300 + i * 4, 'bluebird', '203.0.113.66', false); add(338, 'bluebird', '203.0.113.66', true); names.concat('admin', 'test', 'backup').forEach((w, i) => add(420 + i * 9, w, '203.0.113.90', false)); L.sort((a, b) => a.t - b.t);
      const count = (list, key) => list.reduce((m, r) => ({ ...m, [r[key]]: [...(m[r[key]] || []), r] }), {}), fails = L.filter(r => !r.ok);
      const Q = {
        account: { sql: "SELECT account, COUNT(*) AS fails\nFROM logins WHERE result = 'fail'\nGROUP BY account HAVING COUNT(*) >= 5;", head: ['account', 'fails'], run: () => Object.entries(count(fails, 'who')).filter(([, r]) => r.length >= 5).map(([w, r]) => [w, [String(r.length), 'num']]), so: 'Someone keeps guessing the password of one account: brute force.' },
        source: { sql: "SELECT source, COUNT(DISTINCT account) AS accounts\nFROM logins WHERE result = 'fail'\nGROUP BY source HAVING COUNT(DISTINCT account) >= 5;", head: ['source', 'accounts'], run: () => Object.entries(count(fails, 'from')).map(([f, r]) => [f, new Set(r.map(x => x.who)).size]).filter(r => r[1] >= 5).map(([f, c]) => [f, [String(c), 'num']]), so: 'One address tries many accounts, one time each: password spraying. The first query cannot see it.' },
        won: { sql: "SELECT g.account, g.source, g.time\nFROM logins g JOIN logins f\n  ON f.account = g.account AND f.source = g.source\n  AND f.result = 'fail' AND f.time < g.time\nWHERE g.result = 'ok'\nGROUP BY g.account, g.source, g.time\nHAVING COUNT(*) >= 5;", head: ['account', 'source', 'time'], run: () => L.filter(g => g.ok && fails.filter(f => f.who === g.who && f.from === g.from && f.t < g.t).length >= 5).map(g => [g.who, g.from, time(g.t)]), so: 'Many failures, then a success from the same address. This account is taken over: reset it and end its sessions now.' }
      };
      const log = k('log'); L.forEach(r => log.append(el('div', `${time(r.t)}  ${r.who.padEnd(11)} ${r.from.padEnd(14)} ${r.ok ? 'ok' : 'fail'}`))); k('many').textContent = L.length;
      const show = q => { const { sql, head, run, so } = Q[q], t = k('table'), h = t.querySelector('thead'); k('sql').textContent = sql; h.textContent = ''; const tr = el('tr'); head.forEach((x, i) => tr.append(el('th', x, i && head.length === 2 ? 'num' : ''))); h.append(tr); rows(t, run()); k('out').textContent = so; };
      show(pick('q', show)());
    },
    inject({ k, all, flip, say }) {
      const ACC = [['firefly@example.com', 'sunshine', 'John Doe'], ['bluebird@example.com', 'bluebird', 'Tom Brown'], ['dragonfly@example.com', 'autumnleaf', 'Sally Williams']];
      // a very small SQL reader: strings, numbers, names, =, AND, OR, brackets and comments, with the real order of AND before OR
      const where = s => {
        const T = []; let i = 0; while (i < s.length) { if (/\s/.test(s[i])) { i++; continue; } if (s.startsWith('-- ', i) || s.slice(i) === '--' || s[i] === '#') break; if (s[i] === "'") { let v = '', j = i + 1; for (; ; j++) { if (j >= s.length) throw 0; if (s[j] === "'") { if (s[j + 1] === "'") { v += "'"; j++; } else break; } else v += s[j]; } T.push({ v }); i = j + 1; continue; } const m = /^(\d+|\w+|[=()])/.exec(s.slice(i)); if (!m) throw 0; T.push(/^\d/.test(m[0]) ? { v: +m[0] } : { w: m[0].toUpperCase() }); i += m[0].length; }
        let p = 0; const is = w => T[p]?.w === w && ++p;
        const value = r => { const t = T[p++]; if (!t) throw 0; if ('v' in t) return t.v; if (t.w === 'EMAIL') return r[0]; if (t.w === 'PASSWORD') return r[1]; if (t.w === 'TRUE') return 1; if (t.w === 'FALSE') return 0; throw 0; };
        const test = r => { if (is('(')) { const v = or(r); if (!is(')')) throw 0; return v; } const a = value(r); if (is('=')) return String(a).toLowerCase() === String(value(r)).toLowerCase(); return !!parseFloat(a); }, and = r => { let v = test(r); while (is('AND')) { const b = test(r); v = v && b; } return v; }, or = r => { let v = and(r); while (is('OR')) { const b = and(r); v = v || b; } return v; };
        return r => { p = 0; const v = or(r); if (p < T.length) throw 0; return v; };
      };
      const show = () => {
        const e = k('mail').value, w = k('pass').value, q = k('sql'); q.textContent = ''; const put = v => q.append(el('mark', v)); q.append('SELECT * FROM Account WHERE ');
        if (safe()) { q.append('Email = ? AND Password = ?\n\nvalue 1: '); put(e); q.append('\nvalue 2: '); put(w); } else { q.append("Email = '"); put(e); q.append("' AND Password = '"); put(w); q.append("'"); }
        let hit; try { hit = safe() ? ACC.filter(r => r[0] === e.toLowerCase() && r[1] === w) : ACC.filter(where(`Email = '${e}' AND Password = '${w}'`)); } catch { return say('out', 'ERROR 1064: You have an error in your SQL syntax. For an attacker, this message is good news: the quote reached the database.', 'bad'); }
        const right = ACC.some(r => r[0] === e.toLowerCase() && r[1] === w); say('out', !hit.length ? 'Login refused.' : right ? `Welcome, ${hit[0][2]}. The right password was used.` : `Welcome, ${hit[0][2]}. ${hit.length} of ${ACC.length} accounts matched, and no password was needed.`, !hit.length ? safe() ? 'good' : '' : right ? 'good' : 'bad');
      };
      const safe = flip('fix', () => show()); ['mail', 'pass'].forEach(x => k(x).addEventListener('input', show)); all('[data-mail]').forEach(b => b.addEventListener('click', () => { k('mail').value = b.dataset.mail; k('pass').value = b.dataset.pass; show(); })); show();
    },

    /* ===== Operating Systems ===== */
    buffer({ k, pick, say }) {
      const CAP = 10, TOTAL = 200, ALERT = 137, slots = k('slots'); for (let i = 0; i < CAP; i++) slots.append(el('i')); let going = 0;
      const show = () => { k('nin').textContent = k('in').value + ' a tick'; k('nout').textContent = k('work').value + ' a tick'; }; ['in', 'work'].forEach(x => k(x).addEventListener('input', show)); show(); const mode = pick('full', () => { });
      k('run').addEventListener('click', () => {
        const mine = ++going, rate = +k('in').value, work = +k('work').value, wait = mode() === 'wait', Q = []; let next = 0, held = [], done = 0, lost = 0, tick = 0, alert = 'not seen yet', most = 0;
        const step = () => {
          tick++; for (let i = 0; i < rate && next < TOTAL; i++) held.push(next++); while (held.length && Q.length < CAP) Q.push(held.shift()); if (!wait) { for (const x of held) { lost++; if (x === ALERT) alert = 'lost'; } held = []; } most = Math.max(most, held.length);
          const full = Q.slice(); for (let i = 0; i < work && Q.length; i++) { const x = Q.shift(); done++; if (x === ALERT) alert = 'found'; } return full;
        };
        const go = () => {
          if (mine !== going) return; let full = step(); while (still && done + lost < TOTAL) full = step();
          [...slots.children].forEach((s, i) => s.className = full[i] === ALERT ? 'hot' : full[i] != null ? 'on' : ''); k('done').textContent = n(done); k('lost').textContent = n(lost); k('held').textContent = n(held.length); const over = done + lost >= TOTAL;
          say('out', !over ? 'Events are coming in...' : alert === 'found' ? `The one real alert was read. ${wait && most ? `Up to ${most} events had to wait, so it came later, but nothing is gone.` : lost ? `But ${lost} other events are gone.` : 'Nothing was lost.'}` : `The one real alert is gone, with ${lost - 1} other events. An attacker can cause this on purpose, by making noise.`, !over ? '' : alert === 'found' ? 'good' : 'bad');
          if (over) [...slots.children].forEach(s => s.className = ''); else setTimeout(go, 70);
        }; go();
      });
    },
    gift({ k, flip, say }) {
      let going = 0; const range = k('many'), show = () => k('count').textContent = range.value + (range.value === '1' ? ' request' : ' requests at the same time'); range.addEventListener('input', show); show(); const locked = flip('fix', () => k('go').click());
      k('go').addEventListener('click', () => {
        const mine = ++going, N = +range.value, L = [], box = k('log'); let card = 100, got = 0; box.textContent = '';
        const check = i => { const saw = card; L.push([`Request ${i}: check, the card has ${money(saw)}`, () => { }]); return saw; };
        if (locked()) for (let i = 1; i <= N; i++) { const saw = check(i); if (saw >= 100) { card -= 100; got++; const c = card; L.push([`Request ${i}: paid, the card has ${money(c)}`, 'good']); } else L.push([`Request ${i}: refused, not enough money`]); }
        else { const saw = []; for (let i = 1; i <= N; i++) saw[i] = check(i); for (let i = 1; i <= N; i++) { card = saw[i] - 100; got++; L.push([`Request ${i}: paid, the card has ${money(card)}`, i > 1 ? 'bad' : 'good']); } }
        k('got').textContent = '...'; k('card').textContent = money(100); say('out', 'Sending...');
        const go = () => { if (mine !== going) return; do { const [t, c] = L.shift(); box.append(el('div', t, typeof c === 'string' ? c : '')); } while (still && L.length); box.scrollTop = box.scrollHeight; if (L.length) return void setTimeout(go, 130); k('got').textContent = money(got * 100); k('got').className = 'big ' + (got > 1 ? 'bad' : 'good'); k('card').textContent = money(card); say('out', got > 1 ? `One $100 card paid for ${money(got * 100)}. Every request looked before any of them wrote.` : N > 1 ? 'Only the first request was paid. The others had to wait for the lock, and then saw an empty card.' : 'One request, one payment. Now send more of them at the same time.', got > 1 ? 'bad' : 'good'); }; go();
      });
    },

    /* ===== B.A.N.K.A Rewards Store ===== */
    observers({ k, all, log }) {
      const out = log('log'); let id = 0, times = []; const on = x => k(x).checked, CARD = '4111111111111111';
      const EV = {
        buy() { out(`Event ${++id}: purchase, $40.00, card ${on('mask') ? CARD.slice(-4).padStart(16, '*') : CARD}`); if (!on('mask')) out('The full card number is now in the log. Everybody who may read logs can read it.', 'bad'); },
        minus() { out(`Event ${++id}: purchase, $20.00 minus a $50.00 discount = -$30.00`); if (on('price')) out('Price rule: a total below zero. Order held for review.', 'good'); else out('No rule listens for this. The store owes the customer $30.00.', 'bad'); },
        fast() { const now = Date.now(); times = times.filter(t => now - t < 10000).concat(now); out(`Event ${++id}: points redeemed`); if (times.length >= 3) on('speed') ? out(`Speed rule: ${times.length} redemptions within 10 seconds. Account locked.`, 'good') : out(`${times.length} redemptions within 10 seconds, and nobody was told.`, 'bad'); }
      };
      all('[data-ev]').forEach(b => b.addEventListener('click', () => EV[b.dataset.ev]())); all('input').forEach(c => c.addEventListener('change', () => out(`${c.parentNode.textContent.trim()}: ${c.checked ? 'registered' : 'removed'}`)));
    },
    redeem({ k, flip, say, log }) {
      const out = log('log'); let pts, cash, times; const reset = () => { pts = 12000; cash = 0; times = 0; k('log').textContent = ''; show(); }, show = () => { k('pts').textContent = n(pts); k('cash').textContent = money(cash); k('cash').className = 'big' + (cash > 120 ? ' bad' : cash ? ' good' : ''); k('go').disabled = pts < 1000; say('out', !times ? '12,000 points are worth $120.00.' : cash > 120 ? `$${n(cash, 2)} out of points worth $120.00, after ${times} ${times === 1 ? 'click' : 'clicks'}.` + (pts < 1000 ? ' Unit tests that check one call at a time never see this.' : ' Keep going.') : fixed() ? 'Paid once, and the points are gone.' : 'Paid $120.00, but 11,000 points are left. Click again.', cash > 120 ? 'bad' : ''); };
      const fixed = flip('fix', () => reset()); k('go').addEventListener('click', () => { const pay = pts / 100, take = fixed() ? pts : 1000; cash += pay; pts -= take; times++; out(`redeemPoints(): paid ${money(pay)}, took ${n(take)} points`, fixed() ? 'good' : 'bad'); show(); }); k('again').addEventListener('click', reset); reset();
    },

    /* ===== Data Structures ===== */
    process({ k, say }) {
      const T = { name: 'explorer.exe', what: 'the desktop', kids: [{ name: 'chrome.exe', what: 'web browser', kids: [] }, { name: 'outlook.exe', what: 'reads mail', kids: [{ name: 'winword.exe', what: 'opens invoice.docm', root: true, kids: [{ name: 'cmd.exe', what: 'started by a macro', kids: [{ name: 'powershell.exe', what: 'encoded command', kids: [{ name: 'rundll32.exe', what: 'talks to 203.0.113.50', alert: true, kids: [] }, { name: 'schtasks.exe', what: 'adds a scheduled task', kids: [] }] }] }] }] }, { name: 'teams.exe', what: 'chat', kids: [] }] };
      const all = [], list = k('tree'), walk = (q, d, up) => { q.up = up; q.d = d; all.push(q); q.kids.forEach(c => walk(c, d + 1, q)); }; walk(T, 0);
      const under = q => [q, ...q.kids.flatMap(under)], show = q => {
        const way = []; for (let p = q; p; p = p.up) way.push(p); const below = under(q).slice(1); all.forEach(p => p.b.className = 'node' + (p === q ? ' me' : way.includes(p) ? ' up' : below.includes(p) ? ' down' : ''));
        k('way').textContent = way.map(p => p.name).join(' > '); k('below').textContent = below.length ? below.map(p => p.name).join(', ') : 'none';
        say('out', q.root ? `Root cause: Word opened a document from a mail. Stop this process and the ${below.length} below it, then search every mailbox for the same file.` : way.some(p => p.root) ? 'Keep walking up. Which parent should never start a command line?' : below.some(p => p.root) ? 'Too far up. This is normal, and stopping it would also stop the work of the user.' : 'Nothing unusual on this branch.', q.root ? 'good' : '');
      };
      for (const q of all) { const li = el('li'), b = el('button'); b.type = 'button'; b.append(el('b', q.name), el('span', q.what)); if (q.alert) b.append(el('em', 'alert')); b.style.marginLeft = `calc(${q.d} * var(--in))`; b.addEventListener('click', () => show(q)); q.b = b; li.append(b); list.append(li); }
      k('up').addEventListener('click', () => { const me = all.find(q => q.b.classList.contains('me')); show(me.root || !me.up ? all.find(q => q.alert) : me.up); }); show(all.find(q => q.alert));
    },
    sorted({ k, draw, say }) {
      const build = L => { let root = null, deep = 0, most = 0; const nodes = []; for (const v of L) { const q = { v }; let at = root, d = 1; if (!root) root = q; else for (;;) { d++; const s = v < at.v ? 'l' : 'r'; if (!at[s]) { at[s] = q; q.up = at; break; } at = at[s]; } q.d = d; deep = Math.max(deep, d); nodes.push(q); } return { deep, nodes }; };
      const shuffle = N => { const L = Array.from({ length: N }, (_, i) => i); let s = 7; for (let i = N - 1; i > 0; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1);[L[i], L[j]] = [L[j], L[i]]; } return L; };
      const paint = (svg, L) => { svg.textContent = ''; const { nodes, deep } = build(L), X = q => 14 + q.v * (272 / (L.length - 1)), Y = q => 14 + (q.d - 1) * Math.min(26, 172 / (deep - 1)); nodes.forEach(q => q.up && draw(svg, 'path', { d: `M${X(q.up)} ${Y(q.up)}L${X(q)} ${Y(q)}`, stroke: '#a8515d', 'stroke-width': 2 })); nodes.forEach(q => draw(svg, 'circle', { cx: X(q), cy: Y(q), r: 6, fill: RED })); };
      paint(k('a'), shuffle(15)); paint(k('b'), Array.from({ length: 15 }, (_, i) => i));
      const show = () => { const N = +k('many').value, a = build(shuffle(N)).deep, b = N; k('count').textContent = n(N) + ' customers'; k('na').textContent = n(a); k('nb').textContent = n(b); say('out', `The same ${n(N)} customers. In mixed order the slowest search needs ${a} comparisons, in sorted order ${n(b)}: ${n(b / a)} times the work, chosen by the person who sends the names.`, 'bad'); }; k('many').addEventListener('input', show); show();
    },

    /* ===== Stranger Things Retro Game ===== */
    state({ k, all, log }) {
      const out = log('log'), steps = all('[data-step]'); let clock = 0, fails = []; const time = () => new Date(Date.UTC(2026, 0, 5, 9, 0, clock)).toISOString().slice(11, 19);
      const show = hot => { fails = fails.filter(t => clock - t < 60); const s = hot ? 4 : Math.min(3, fails.length); steps.forEach((e, i) => { e.className = i === s ? i === 4 ? 'now alarm' : 'now' : ''; i === s ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current'); }); };
      const DO = { fail() { clock += 5; show(); fails.push(clock); out(`${time()} login failed`); show(); }, ok() { clock += 5; show(); const hit = fails.length >= 3; out(`${time()} login ok`); if (hit) out(`${time()} ALERT: ${fails.length} failures, then a success within a minute`, 'bad'); else out('One good login on its own means nothing. No alert.', 'quiet'); fails = []; show(hit); }, wait() { clock += 60; out(`${time()} a minute goes by, old events are forgotten`, 'quiet'); show(); } };
      all('[data-do]').forEach(b => b.addEventListener('click', () => DO[b.dataset.do]())); show();
    },
    score({ k, flip, say }) {
      const REAL = { hearts: 8, small: 1, tall: 0 }, truth = REAL.hearts * 5 - REAL.small * 15 - REAL.tall * 60; let top = [['Eleven', 120], ['Dustin', 85], ['Lucas', 40]];
      const show = me => rows(k('table'), top.concat(me != null ? [['You', me]] : []).sort((a, b) => b[1] - a[1]).map(([w, v], i) => [String(i + 1), [w, w === 'You' ? 'bad' : ''], [n(v), 'num']]));
      const send = () => { const v = Math.trunc(+k('val').value) || 0; if (checked()) { show(truth); say('out', v === truth ? 'Accepted. The moves add up to the same health.' : `Refused. 8 hearts and 1 small monster give ${truth}, not ${n(v)}. The server used its own number.`, 'good'); } else { show(v); say('out', v === truth ? 'Accepted. Now change the number and send it again.' : `Accepted. The server believes ${n(v)}, because your computer said so.`, v === truth ? '' : 'bad'); } };
      const checked = flip('fix', send); k('go').addEventListener('click', send); show();
    },

    /* ===== MIPS Decoder ===== */
    firmware({ k, pick, say }) {
      const GOOD = [0x8C820000, 0x10400001, 0x20100001, 0xAC900004], NOTE = ['load the result of the password check', 'if it is zero, skip the next line', 'access = 1', 'store access'], DEV = { A: GOOD, B: [0x8C820000, 0x10400000, 0x20100001, 0xAC900004], C: [0x20020001, 0x10400001, 0x20100001, 0xAC900004] };
      const SO = { A: 'Every word is the same. This device runs the original program.', B: 'Changed word: the branch now jumps 0 lines ahead, so nothing is skipped. Every password opens this device.', C: 'Changed word: the result is no longer loaded, it is set to 1. The check always says yes. This is a backdoor.' };
      const show = d => { rows(k('table'), GOOD.map((w, i) => { const x = DEV[d][i], bad = x !== w; return [[hex(w), 'mono'], [hex(x), 'mono' + (bad ? ' bad' : '')], [mips(x).text, 'mono' + (bad ? ' bad' : '')], bad ? 'was: ' + mips(w).text : NOTE[i]]; })); say('out', SO[d], d === 'A' ? 'good' : 'bad'); };
      show(pick('dev', show)());
    },
    bits({ k, say }) {
      const START = 0x10400001; let word = START; const box = k('bits'), B = Array.from({ length: 32 }, (_, i) => { const b = el('button', ''); b.type = 'button'; b.className = i < 6 ? 'op' : i < 11 ? 'rs' : i < 16 ? 'rt' : 'im'; b.addEventListener('click', () => { word = (word ^ (1 << 31 - i)) >>> 0; show(); }); box.append(b); return b; });
      const show = () => {
        const flips = [...hex2(word ^ START)].filter(x => x === '1').length, d = mips(word); B.forEach((b, i) => { const v = word >>> 31 - i & 1; b.textContent = v; b.setAttribute('aria-label', `Bit ${i + 1} is ${v}`); b.classList.toggle('hot', !!((word ^ START) >>> 31 - i & 1)); });
        k('hex').textContent = hex(word); k('asm').textContent = d.text || 'not one of the known instructions'; const V = i => i >= 28 ? 1 : 0; let r;   // every register is 0 here, also $v0, because the password was wrong
        if (!d.name) r = ['The program stops here, or does something unplanned.', '']; else if (d.name === 'beq' || d.name === 'bne') { const jump = (V(d.rs) === V(d.rt)) === (d.name === 'beq'); r = !jump || d.imm === 0 ? ['Access granted, with the wrong password.', 'bad'] : d.imm === 1 ? ['Access denied.', 'good'] : d.imm < 0 ? ['The program jumps back and runs in a circle.', ''] : ['The program jumps out of its own code and crashes.', '']; } else r = d.name === 'lw' || d.name === 'sw' ? ['The program touches memory it does not own, and crashes.', ''] : ['Access granted, with the wrong password.', 'bad'];
        say('state', r[0], r[1]); say('out', !flips ? 'The password was wrong, so $v0 is 0 and the branch skips the line that opens the door. Flip one bit that changes this.' : r[1] === 'bad' && flips === 1 ? d.name === 'bne' ? 'One bit. beq became bne, which asks the opposite question.' : 'One bit. The jump is now 0 lines long, so nothing is skipped.' : `${flips} ${flips === 1 ? 'bit' : 'bits'} changed.`);
      }, hex2 = w => (w >>> 0).toString(2); k('again').addEventListener('click', () => { word = START; show(); }); show();
    },

    /* ===== GroceryGO ===== */
    orders({ k, all, say }) {
      const SHOP = { Apples: 1.99, Bananas: .99, Oranges: 1.49 }, O = [['Apples', 1.99, 3], ['Oranges', .01, 10, 1], ['Bananas', .99, 6], ['Apples', 1.99, -5, 1], ['<img src=x onerror=...>', 1.99, 1, 1], ['Oranges', 1.49, 2]];
      const T = { price: ([a, p]) => SHOP[a] != null && SHOP[a] !== p, many: ([, , q]) => !(Number.isInteger(q) && q >= 1 && q <= 99), name: ([a]) => SHOP[a] == null }, WHY = { price: 'wrong price', many: 'impossible amount', name: 'unknown item' };
      const show = () => { let miss = 0, loss = 0; rows(k('table'), O.map(o => { const why = Object.keys(T).find(x => k(x).checked && T[x](o)); if (!why && o[3]) { miss++; loss += (SHOP[o[0]] ?? 0) * Math.abs(o[2]) - o[1] * o[2]; } return [o[0], [money(o[1]), 'num'], [String(o[2]), 'num'], why ? ['blocked: ' + WHY[why], 'good'] : ['accepted', o[3] ? 'bad' : '']]; })); say('out', miss ? `${miss} bad ${miss === 1 ? 'order' : 'orders'} got through.` : 'All three bad orders are blocked, and all three honest ones pass.', miss ? 'bad' : 'good'); };
      all('input').forEach(c => c.addEventListener('change', show)); show();
    },
    tamper({ k, all, flip, say }) {
      const show = () => { const p = +k('price').value || 0, q = Math.trunc(+k('many').value) || 0; k('json').textContent = `POST /order\n{ "item": "Oranges", "price": ${p}, "quantity": ${q} }`; return [p, q]; };
      const send = () => { const [p, q] = show(); if (fixed()) return q < 1 || q > 99 ? say('out', 'Refused: the amount must be between 1 and 99.', 'good') : say('out', `Order accepted: ${q} x $1.49 = ${money(q * 1.49)}. The server ignored the price in the request and used its own.`, 'good'); const t = p * q; say('out', t < 0 ? `Order accepted. The store pays you ${money(-t)}.` : p !== 1.49 ? `Order accepted: ${q} x ${money(p)} = ${money(t)}. The real price is ${money(q * 1.49)}.` : `Order accepted: ${money(t)}. Honest, for now.`, t < 0 || p !== 1.49 ? 'bad' : ''); };
      const fixed = flip('fix', send);['price', 'many'].forEach(x => k(x).addEventListener('input', show)); k('go').addEventListener('click', send); all('[data-price]').forEach(b => b.addEventListener('click', () => { k('price').value = b.dataset.price; k('many').value = b.dataset.many; send(); })); show();
    },

    /* ===== Password Guesser ===== */
    group({ k, pick, say }) {
      const names = 'mia noah lena omar ivy theo zara finn ruth milo'.split(' '), LOG = { brute: Array.from({ length: 200 }, () => ['mia', '203.0.113.66']), spray: Array.from({ length: 200 }, (_, i) => [names[i % 10] + (i < 10 ? '' : Math.floor(i / 10)), '203.0.113.90']) };
      const show = () => {
        const L = LOG[kind()], by = how() === 'account' ? 0 : 1, m = new Map(); L.forEach(r => { const e = m.get(r[by]) || new Set(); e.add(by ? r[0] : e.size); m.set(r[by], e); }); const G = [...m].sort((a, b) => b[1].size - a[1].size), top = G[0][1].size, limit = by ? 10 : 5, hit = top >= limit, list = k('bars'); list.textContent = '';
        G.slice(0, 6).forEach(([w, s]) => { const d = el('div'), bar = el('i'); bar.style.width = Math.max(1, s.size / 2) + '%'; bar.className = s.size >= limit ? 'hot' : ''; d.append(el('span', w), bar, el('b', n(s.size))); list.append(d); }); if (G.length > 6) list.append(el('p', `and ${n(G.length - 6)} more accounts, each with ${G[6][1].size}`));
        k('rule').textContent = by ? 'Rule: failed logins on 10 or more accounts from one address' : 'Rule: 5 or more failed logins on one account'; say('out', hit ? 'Alert.' + (by ? ' One address, 200 accounts.' : ' One account, 200 guesses.') : by ? 'No alert. One address fails on one account only, so this rule stays quiet.' : 'No alert. Every account failed once, so nothing looks wrong here.', hit ? 'good' : 'bad');
      }; const kind = pick('kind', () => show()), how = pick('by', () => show()); show();
    },
    words({ k, all, say }) {
      const W = 'password summer winter spring autumn sunshine dragon monkey football welcome princess shadow master letmein flower'.split(' '), YEARS = ['2020', '2021', '2022', '2023', '2024', '2025', '2026'], TAIL = ['', '1', '12', '123', '!', ...YEARS, ...YEARS.map(y => y + '!')], leet = w => w.replace(/a/g, '@').replace(/o/g, '0').replace(/s$/, '$');
      const LIST = function* () { for (const t of TAIL) for (const w of W) { const C = w[0].toUpperCase() + w.slice(1); yield w + t; yield C + t; yield leet(w) + t; yield leet(C) + t; } }; let going = 0;
      const long = s => s < 1 ? 'less than a second' : s < 3600 ? n(s / 60) + ' minutes' : s < 86400 * 60 ? n(s / 86400) + ' days' : s < 3.15e9 ? n(s / 31557600) + ' years' : (y => y < 1e6 ? n(y) + ' years' : y < 1e9 ? n(y / 1e6) + ' million years' : y < 1e12 ? n(y / 1e9) + ' billion years' : 'longer than the universe exists, many times over')(s / 31557600);
      all('[data-pw]').forEach(b => b.addEventListener('click', () => {
        const mine = ++going, goal = b.dataset.pw, g = LIST(); let c = 0, last = ''; all('[data-pw]').forEach(x => x.setAttribute('aria-pressed', x === b)); say('out', 'Guessing...');
        const go = () => { if (mine !== going) return; let hit = false, end = false; for (let i = 0; i < (still ? 1e6 : 9); i++) { const r = g.next(); if (r.done) { end = true; break; } c++; last = r.value; if (last === goal) { hit = true; break; } } k('guess').textContent = last; k('guess').className = 'big' + (hit ? ' bad' : ''); k('tries').textContent = n(c); k('blind').textContent = long(100 ** goal.length / 2e9); if (!hit && !end) return void requestAnimationFrame(go); say('out', hit ? `Found after ${n(c)} guesses. Real lists hold billions of words, and use the same tricks: capital letter, @ for a, a year, an exclamation mark.` : `Not on the list after ${n(c)} guesses. No word, no pattern: only blind guessing is left. A password manager makes passwords like this one.`, hit ? 'bad' : 'good'); }; go();
      }));
    }
  };
  document.querySelectorAll('[data-team]').forEach(box => TEAMS[box.dataset.team](kit(box)));
})();
