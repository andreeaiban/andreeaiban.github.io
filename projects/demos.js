/* Small in-browser versions of the ideas in each project. The real code is on GitHub. */
(() => {
  const box = document.querySelector('[data-demo]'); if (!box) return;
  const $ = s => box.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const tag = (word, label, color) => { const e = el('span', word); e.style.setProperty('--c', color); e.append(el('small', label)); return e; };
  const n = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = v => (v < 0 ? '-$' : '$') + n(Math.abs(v), 2);

  const DEMOS = {
    index() {
      const NUMBERS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
      const RULES = [['at least', ['at least', 'minimum', 'no less than', 'no fewer than']], ['at most', ['at most', 'maximum', 'no more than', 'not above']], ['more than', ['more than', 'exceeds', 'over', 'above']], ['less than', ['under', 'below', 'fewer than', 'less than']]];
      const SECTORS = { 'Health Care': ['health'], 'Information Technology': ['technology', 'tech', 'game'], Financials: ['bank', 'finance', 'financials'], 'Real Estate': ['real estate'], Energy: ['green', 'energy'] };
      const read = () => {
        const text = $('#ask').value.toLowerCase(), words = text.match(/[a-z]+/g) || [], digits = text.match(/\d+/);
        const amount = digits ? +digits[0] : words.map(w => NUMBERS.indexOf(w)).find(v => v > 0);
        const rule = (RULES.find(([, list]) => list.some(p => text.includes(p))) || [])[0];
        const sectors = Object.keys(SECTORS).filter(k => SECTORS[k].some(w => w.includes(' ') ? text.includes(w) : words.includes(w)));
        const groups = Math.min(40, Math.max(1, (amount || 5) + (rule === 'at least' || rule === 'more than' ? 2 : rule ? -1 : 0)));
        $('#amount').textContent = amount || 'not given, so 5'; $('#rule').textContent = rule || 'none'; $('#sector').textContent = sectors.join(', ') || 'not given, so Information Technology';
        $('#groups').textContent = groups; const g = $('.groups'); g.textContent = ''; for (let i = 0; i < groups; i++) g.append(el('i'));
      };
      $('#ask').addEventListener('input', read); box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { $('#ask').value = b.textContent; read(); })); read();
    },

    mips() {
      const R = { '100000': 'add', '100010': 'sub', '100100': 'and', '100101': 'or', '101010': 'slt' }, I = { '001000': 'addi', '100011': 'lw', '101011': 'sw', '000100': 'beq' };
      const NAMES = ['zero', 'at', 'v0', 'v1', 'a0', 'a1', 'a2', 'a3', 't0', 't1', 't2', 't3', 't4', 't5', 't6', 't7', 's0', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 't8', 't9', 'k0', 'k1', 'gp', 'sp', 'fp', 'ra'];
      const reg = b => '$' + NAMES[parseInt(b, 2)], show = () => {
        const hex = $('#hex').value.trim().replace(/^0x/i, ''), bits = $('.bits'), out = $('#asm'), why = $('#why'); bits.textContent = '';
        if (!/^[0-9a-f]{8}$/i.test(hex)) { out.textContent = '...'; why.textContent = 'Type exactly 8 characters, using 0 to 9 and A to F.'; return; }
        const b = [...hex].map(c => parseInt(c, 16).toString(2).padStart(4, '0')).join(''), isR = b.startsWith('000000'), op = isR ? R[b.slice(26)] : I[b.slice(0, 6)];
        const parts = isR ? [['opcode', 0, 6], ['source 1', 6, 11], ['source 2', 11, 16], ['destination', 16, 21], ['shift', 21, 26], ['operation', 26, 32]] : [['operation', 0, 6], ['register 1', 6, 11], ['register 2', 11, 16], ['number', 16, 32]];
        parts.forEach(([label, a, z], i) => { const d = el('div', b.slice(a, z)); d.style.setProperty('--c', ['#ff9dd2', '#7fd0ff', '#c79bff', '#6ff0a4', '#9db8aa', '#ff9dd2'][i]); d.append(el('small', label)); bits.append(d); });
        const rs = reg(b.slice(6, 11)), rt = reg(b.slice(11, 16)), imm = parseInt(b.slice(16), 2) << 16 >> 16;
        out.textContent = !op ? 'unknown' : isR ? `${op} ${reg(b.slice(16, 21))}, ${rs}, ${rt}` : op === 'addi' ? `addi ${rt}, ${rs}, ${imm}` : op === 'beq' ? `beq ${rs}, ${rt}, ${imm}` : `${op} ${rt}, ${imm}(${rs})`;
        why.textContent = !op ? 'This is not one of the nine instructions the project covers.' : isR ? 'R-format: the first six bits are all zero, so the operation is in the last six.' : 'I-format: the first six bits name the operation, and the last sixteen are a number.';
      };
      $('#hex').addEventListener('input', show); $('#pick').addEventListener('change', e => { $('#hex').value = e.target.value; show(); }); show();
    },

    race() {
      let going = 0;
      const TOTAL = 20000;
      $('button').addEventListener('click', () => {
        const mine = ++going, open = { bal: 0, lost: 0 }, safe = { bal: 0 }, crowd = Array.from({ length: 200 }, (_, i) => ({ add: i % 2 ? -100 : 100, left: 100, saw: null, at: 0 }));
        let done = 0, writes = 0, k = 0; const live = crowd.slice();
        const step = () => {                                       // pick a random thread: it either reads the balance or writes it back
          const i = Math.random() < .93 && k < live.length ? k : Math.floor(Math.random() * live.length), t = live[i]; k = i;
          if (t.saw === null) { t.saw = open.bal; t.at = writes; return; }
          if (writes !== t.at) open.lost++;
          open.bal = t.saw + t.add; writes++; t.saw = null; safe.bal += t.add; done++; k = Math.floor(Math.random() * live.length);
          if (!--t.left) live.splice(i, 1);
        };
        const tick = () => {
          if (mine !== going) return;
          const stop = still ? TOTAL : Math.min(TOTAL, done + 160); while (done < stop) step();
          const over = done === TOTAL;
          $('#open').textContent = money(open.bal); $('#safe').textContent = money(Math.max(0, safe.bal)); $('#count').textContent = n(done) + ' of ' + n(TOTAL) + ' operations done';
          $('#lost').textContent = over ? `Wrong. ${n(open.lost)} updates were overwritten by another thread.` : 'Threads are overwriting each other...'; $('#kept').textContent = over ? 'Correct. Every update was kept.' : 'One thread at a time...';
          $('#open').className = 'big' + (over && open.bal ? ' bad' : ''); $('#safe').className = 'big' + (over ? ' good' : '');
          if (over && !open.bal) $('#lost').textContent = 'Lucky! It landed on zero this time. Run it again.';
          if (!over) requestAnimationFrame(tick);
        };
        tick();
      });
    },

    roles() {
      const MAY = { user1_mailbox: ['SELECT', 'INSERT', 'UPDATE', 'DELETE'], admin_mailbox: ['SELECT'] }; let role = 'user1_mailbox', last = '';
      const show = () => {
        const v = $('#verdict'), ok = MAY[role].includes(last); box.querySelectorAll('[data-role]').forEach(b => b.setAttribute('aria-pressed', b.dataset.role === role));
        v.className = 'big' + (last ? ok ? ' good' : ' bad' : ''); v.textContent = !last ? 'Pick a statement' : ok ? last + ' allowed' : last + ' denied';
        $('#reason').textContent = last && !ok ? `ERROR 1142: ${last} command denied for table 'Mailbox'` : 'Rights: ' + MAY[role].join(', ');
      };
      box.querySelectorAll('[data-role]').forEach(b => b.addEventListener('click', () => { role = b.dataset.role; show(); })); box.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => { last = b.dataset.do; show(); }));
      let saved = 'Brown', mine = null; const other = () => saved === 'Brown' ? 'NewLastName' : 'Brown', see = text => { $('#seesA').textContent = mine || saved; $('#seesB').textContent = saved; $('#seesA').className = 'big' + (mine ? ' bad' : ''); $('#tx').textContent = text; };
      const DO = {
        update() { mine = mine || other(); see('Only session A sees the change. For everybody else it does not exist yet.'); },
        commit() { if (!mine) return see('There is nothing to commit. Run the UPDATE first.'); saved = mine; mine = null; see('Committed. Now every session sees the new name.'); },
        quit() { if (!mine) return see('Session A had no open changes, so nothing was lost.'); mine = null; see('Session A is gone, and its change with it. The table still has the last committed name.'); }
      };
      box.querySelectorAll('[data-tx]').forEach(b => b.addEventListener('click', () => DO[b.dataset.tx]()));
    },

    tree() {
      const LIST = 'Bronte Emery 10002,Zeshan Tanner 10003,Bayley Barry 10004,Giuseppe Gay 10005,May Valencia 10006,Madina Holman 10007,Deniz Melkor 10008,Najma Dalton 10009,Jerry Emerson 10010,Robbie Reeves 10011,Elicia Martinez 10012'.split(',').map(s => { const [first, last, no] = s.split(' '); return { first, last, no }; });
      const NS = 'http://www.w3.org/2000/svg', svg = $('#tree'), pick = $('#who'); let root = null;
      for (const c of LIST) { let at = root, node = { c, depth: 0 }; if (!at) { root = node; continue; } for (;;) { const side = c.last < at.c.last ? 'left' : 'right'; node.depth++; if (!at[side]) { at[side] = node; node.up = at; break; } at = at[side]; } }
      const all = [], walk = q => { if (!q) return; walk(q.left); q.x = 50 + all.length * 80; q.y = 26 + q.depth * 64; all.push(q); walk(q.right); }; walk(root);
      const add = (name, at) => { const e = document.createElementNS(NS, name); for (const k in at) e.setAttribute(k, at[k]); svg.append(e); return e; };
      for (const q of all) if (q.up) q.line = add('path', { d: `M${q.up.x} ${q.up.y}L${q.x} ${q.y}`, 'stroke-width': 2.5 });
      for (const q of all) { q.box = add('rect', { x: q.x - 46, y: q.y - 17, width: 92, height: 34, rx: 5, 'stroke-width': 2 }); q.word = add('text', { x: q.x, y: q.y + 5.5, 'text-anchor': 'middle', 'font-size': 16, 'font-family': 'ui-monospace, Menlo, Consolas, monospace' }); q.word.textContent = q.c.last; const o = el('option', q.c.first + ' ' + q.c.last); o.value = q.c.no; pick.append(o); }
      const show = () => {
        const way = []; let q = all.find(o => o.c.no === pick.value); const goal = q; for (; q; q = q.up) way.unshift(q);
        for (const o of all) { const on = way.includes(o), f = o === goal ? '#6ff0a4' : on ? '#ff9dd2' : '#2c6b47'; o.box.setAttribute('fill', '#04120b'); o.box.setAttribute('stroke', f); o.word.setAttribute('fill', on ? '#fff' : '#9db8aa'); o.line?.setAttribute('stroke', on ? '#ff9dd2' : '#1d5c38'); }
        $('#path').textContent = way.map(o => o.c.last).join(' > ') + `. ${way.length} ${way.length === 1 ? 'comparison' : 'comparisons'}.`; $('#slot').textContent = `AccDB[${goal.c.no}] is ${goal.c.first} ${goal.c.last}.`;
        const view = svg.parentNode; view.scrollLeft = goal.x / 900 * svg.getBoundingClientRect().width - view.clientWidth / 2;      // on a phone the tree is wider than the screen
      };
      pick.value = '10012'; pick.addEventListener('change', show); show();
    },

    password() {
      let going = 0;
      const CHARS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~ '.split(''), pick = k => Array.from({ length: k }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('');
      box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        const mine = ++going, size = +b.dataset.size, secret = pick(size), pace = [1, 60, 9000][size - 1]; let tries = 0, guess = '';
        $('#secret').textContent = secret.replace(/ /g, '␣');
        const tick = () => {
          if (mine !== going) return;
          for (let i = 0; i < (still ? 4e6 : pace) && guess !== secret; i++) { guess = pick(size); tries++; }
          $('#guess').textContent = guess.replace(/ /g, '␣'); $('#tries').textContent = n(tries); $('#guess').className = 'big' + (guess === secret ? ' good' : '');
          $('#state').textContent = guess === secret ? 'Found it.' : 'Guessing...'; if (guess !== secret) requestAnimationFrame(tick);
        }; tick();
      }));
    },

    store() {
      let points = 0, id = 0; const log = $('.log'), say = (t, c) => { log.append(el('div', t, c)); log.scrollTop = log.scrollHeight; };
      const PAY = { Cash: [0, 'cash'], Credit: [.03, 'credit card'], Mobile: [.01, 'mobile tap-to-pay'] };
      const changed = () => { $('#points').textContent = n(points); $('#level').textContent = points > 10000 ? 'Premium customer' : 'Regular customer'; $('#redeem').disabled = points < 1000; };
      $('form').addEventListener('submit', e => {
        e.preventDefault(); const cost = Math.max(0, +$('#cost').value || 0), off = Math.min(cost, Math.max(0, +$('#off').value || 0)), [back, name] = PAY[$('#pay').value], total = cost - off, was = points;
        if (!total) return say('Enter an amount above zero.', 'bad');
        say(`Singleton: purchase number ${++id} created`); if (off) say(`Decorator: ${money(cost)} wrapped with ${money(off)} off = ${money(total)}`);
        say(`Strategy: paid by ${name}, cash back ${money(total * back)}`); points += Math.floor(total * 10); say(`Observer: told about ${n(points)} points`, 'good');
        if (was <= 10000 && points > 10000) say('Observer: you are now a premium customer!', 'good'); changed();
      });
      $('#redeem').addEventListener('click', () => { say(`Redeemed ${n(points)} points for ${money(points / 100)}`, 'good'); points = 0; changed(); }); changed();
    },

    sorting() {
      const SORTS = {
        Bubble: function* (a) { for (let i = 0; i < a.length; i++) for (let j = 0; j < a.length - i - 1; j++) { if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]]; yield j + 1; } },
        Insertion: function* (a) { for (let i = 1; i < a.length; i++) for (let j = i; j > 0; j--) { yield j; if (a[j - 1] <= a[j]) break; [a[j], a[j - 1]] = [a[j - 1], a[j]]; } },
        Shell: function* (a) { for (let gap = a.length >> 1; gap; gap >>= 1) for (let i = gap; i < a.length; i++) for (let j = i; j >= gap; j -= gap) { yield j; if (a[j - gap] <= a[j]) break; [a[j], a[j - gap]] = [a[j - gap], a[j]]; } },
        Quick: function* (a, lo = 0, hi = a.length - 1) { if (lo >= hi) return; const p = a[(lo + hi) >> 1]; let i = lo, j = hi; while (i <= j) { while (yield i, a[i] < p) i++; while (yield j, a[j] > p) j--; if (i <= j) { [a[i], a[j]] = [a[j], a[i]]; i++; j--; } } yield* SORTS.Quick(a, lo, j); yield* SORTS.Quick(a, i, hi); }
      };
      let going = 0; const lanes = Object.keys(SORTS).map(name => { const d = el('div'), c = el('canvas'), p = el('p', 'Ready'); d.append(el('h3', name + ' sort'), c, p); $('.duo').append(d); return { name, c, p }; });
      const paint = l => { const g = l.c.getContext('2d'), w = l.c.width = l.c.clientWidth * 2, h = l.c.height = 180; l.a.forEach((v, i) => { g.fillStyle = l.over ? '#6ff0a4' : i === l.at ? '#ffffff' : '#ff5fb4'; const s = w / l.a.length; g.fillRect(i * s + 1, h - v * h, s - 2, v * h); }); };
      const start = move => {
        const mine = ++going, data = Array.from({ length: 48 }, (_, i) => (i + 1) / 48).sort(() => Math.random() - .5); let place = 0;
        lanes.forEach(l => { l.a = data.slice(); l.run = SORTS[l.name](l.a); l.steps = 0; l.over = false; l.at = -1; l.p.textContent = 'Ready'; paint(l); });
        const tick = () => {
          if (mine !== going) return; const before = place;
          for (const l of lanes) for (let k = 0; k < (still ? 1e5 : 3) && !l.over; k++) { const r = l.run.next(); if (r.done) { l.over = true; l.place = before + 1; place++; } else { l.at = r.value; l.steps++; } }
          lanes.forEach(l => { l.p.textContent = n(l.steps) + ' steps' + (l.over ? ', done' : ''); paint(l); });
          if (lanes.some(l => !l.over)) requestAnimationFrame(tick);
        }; if (move) tick();
      };
      $('button').addEventListener('click', () => start(true)); start(false); window.addEventListener('resize', () => lanes.forEach(paint));
    },

    pascal() {
      const WORDS = 'and array begin case const div do downto else end file for function goto if in label mod nil not of or packed procedure program record repeat set then to type until var while with'.split(' ');
      const KINDS = [['comment', '#9db8aa', /^\(\*.*?\*\)|^\{.*?\}/], ['string', '#ff9dd2', /^"[^"]*"|^'[^']*'/], ['number', '#c79bff', /^\d+/], ['word', '#7fd0ff', /^[A-Za-z_]\w*/], ['symbol', '#ffffff', /^(:=|<=|>=|<>|\*\*|[-+*\/=<>.,;:()[\]])/]];
      const read = () => {
        let s = $('#code').value, count = 0; const out = $('.tokens'); out.textContent = '';
        while ((s = s.trimStart())) {
          let hit; for (const [kind, color, re] of KINDS) { const m = s.match(re); if (m) { hit = [m[0], kind, color]; break; } }
          if (!hit) hit = [s[0], 'unknown', '#ff8b98'];
          if (hit[1] === 'word') hit = WORDS.includes(hit[0].toLowerCase()) ? [hit[0], 'reserved word', '#6ff0a4'] : [hit[0], 'identifier', '#7fd0ff'];
          out.append(tag(...hit)); s = s.slice(hit[0].length); count++;
        }
        $('#count').textContent = count + (count === 1 ? ' token' : ' tokens');
      };
      $('#code').addEventListener('input', read); box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { $('#code').value = b.dataset.code; read(); })); read();
    },

    grocery() {
      const cart = new Map(), show = () => {
        const body = $('tbody'); body.textContent = ''; let total = 0;
        for (const [name, item] of cart) {
          const row = el('tr'), cell = el('td'), b = el('button', 'Remove'); b.type = 'button'; b.setAttribute('aria-label', 'Remove ' + name); b.addEventListener('click', () => { cart.delete(name); show(); }); cell.append(b);
          row.append(el('td', name), el('td', item.many + ' lb', 'num'), el('td', money(item.many * item.price), 'num'), cell); body.append(row); total += item.many * item.price;
        }
        $('#total').textContent = money(total); $('#empty').hidden = cart.size > 0; $('.scroll').hidden = !cart.size;
      };
      box.querySelectorAll('[data-price]').forEach(b => b.addEventListener('click', () => { const i = cart.get(b.dataset.name) || { price: +b.dataset.price, many: 0 }; i.many++; cart.set(b.dataset.name, i); show(); })); show();
    }
  };
  DEMOS[box.dataset.demo]();
})();
