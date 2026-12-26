/* Stranger Things Retro Game, by Andreea Iban (2017).
   The Grid and Game classes below are Game.java and Grid.java translated method by method,
   with the same names, numbers and rules. The arcade machine around them is new. */
(() => {
  const $ = id => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DIR = 'arcade/', pics = {}, files = { title: 'title.jpg', forest: 'forest.jpg', intro: 'intro.jpg', end: 'end.jpg', gameover: 'gameover.jpg', user: 'user.png', dustin: 'dustin.png', lucas: 'lucas.png', eleven: 'eleven.png', get: 'get.png', get2: 'get2.png', avoid: 'avoid.png', avoid2: 'avoid2.png' };
  for (const k in files) { pics[k] = new Image(); pics[k].src = DIR + files[k]; }

  /* ---------- Sound ---------- */
  const sounds = {}, music = new Audio(); music.src = DIR + 'music.m4a'; music.loop = true; music.volume = .45; music.preload = 'none';
  for (const k of ['heart', 'hurt', 'hit', 'found']) { sounds[k] = new Audio(DIR + k + '.wav'); sounds[k].volume = .6; }
  let soundOn = true;
  const beep = k => { if (!soundOn) return; const s = sounds[k].cloneNode(); s.volume = .6; s.play().catch(() => {}); };
  const tune = () => { if (soundOn && state === 'play' && !paused) music.play().catch(() => {}); else music.pause(); };

  /* ---------- Grid.java ---------- */
  class Grid {
    constructor(numRows, numCols) { this.cells = Array.from({ length: numRows }, () => Array(numCols).fill(null)); this.lastKeyPressed = -1; }
    getNumRows() { return this.cells.length; }
    getNumCols() { return this.cells[0].length; }
    getImage([row, col]) { return this.cells[row][col]; }
    setImage([row, col], name) { this.cells[row][col] = name; }
    checkLastKeyPressed() { const key = this.lastKeyPressed; this.lastKeyPressed = -1; return key; }
  }

  /* ---------- Game.java ---------- */
  const CHARACTERS = [['Mike', 'user'], ['Dustin', 'dustin'], ['Lucas', 'lucas'], ['Eleven', 'eleven']];
  const random = n => Math.floor(Math.random() * n);
  class Game {
    constructor(characterT) {
      this.characterT = characterT; this.grid = new Grid(5, 10); this.userRow = 0; this.msElapsed = 0;
      this.timesGet = 0; this.timesAvoid = 0; this.gets = 0; this.over = false; this.won = false;
      this.grid.setImage([0, 0], this.me());
    }
    me() { return CHARACTERS[this.characterT][1]; }
    step() {                                              // one turn of the loop in play(), every 100 ms
      this.isGameOver(); this.handleKeyPress();
      if (this.msElapsed % 300 === 0) { this.scrollLeft(); this.populateRightEdge(); }
      this.msElapsed += 100;
    }
    handleKeyPress() {
      const key = this.grid.checkLastKeyPressed(), before = [this.userRow, 0];
      if (key === 38 && this.userRow > 0) this.userRow--;
      else if (key === 40 && this.userRow < this.grid.getNumRows() - 1) this.userRow++;
      else return;
      const next = [this.userRow, 0]; this.handleCollision(next); this.grid.setImage(before, null); this.grid.setImage(next, this.me());
    }
    populateRightEdge() {
      const rnd = random(3), miniboss = random(7), will = random(30);
      if (rnd === 2) this.drop('get');
      if ((rnd === 1 || rnd === 3) && this.gets > 10) this.drop('avoid');
      if (this.gets > 30 && (miniboss === 5 || miniboss === 7 || miniboss === 4)) this.drop('avoid2');
      if (will === 6 && this.gets > 40) this.drop('get2');
    }
    drop(name) {                                          // the one change: nothing lands on top of the player and hides them
      const loc = [random(this.grid.getNumRows()), random(this.grid.getNumCols())];
      if (loc[0] !== this.userRow || loc[1] !== 0) this.grid.setImage(loc, name);
    }
    scrollLeft() {
      const g = this.grid;
      for (let i = 0; i < g.getNumRows(); i++) for (let j = 0; j < g.getNumCols(); j++) {
        const user = i === this.userRow && j === 0, next = i === this.userRow && j === 1;
        if (!user) {
          if (j - 1 < 0) g.setImage([i, j], null); else if (!next) g.setImage([i, j - 1], g.getImage([i, j]));
          if (j === g.getNumCols() - 1) g.setImage([i, j], null);
        }
        if (next) this.handleCollision([i, j]);
      }
    }
    handleCollision(loc) {
      const hit = this.grid.getImage(loc);
      if (hit === 'get') { this.timesGet += 5; this.gets++; beep('heart'); }
      else if (hit === 'avoid2') { this.timesAvoid += 20; beep('hit'); shake = 1; }
      else if (hit === 'avoid') { this.timesAvoid += 5; beep('hurt'); shake = .6; }
      else if (hit === 'get2') { beep('found'); this.over = this.won = true; }
      this.grid.setImage(loc, null);
    }
    getScore() { return this.timesGet - this.timesAvoid * 3; }
    isGameOver() { if (this.getScore() < 0) this.over = true; }
  }

  /* ---------- What is on the screen ---------- */
  const screen = $('screen'), g = screen.getContext('2d'), W = 1200, H = 900, RED = '#ff2b2b';
  let state = 'off', choice = 0, game = null, paused = false, shake = 0, clock = 0, spare = 0, last = 0;
  const text = (s, x, y, px, color = '#fff', align = 'center') => { g.font = `700 ${px}px ui-monospace, Menlo, Consolas, monospace`; g.textAlign = align; g.fillStyle = '#000'; g.fillText(s, x + px * .07, y + px * .07); g.fillStyle = color; g.fillText(s, x, y); };
  const cover = (img, h, top = 0) => { if (img.width) g.drawImage(img, 0, img.height * top, img.width, img.height * (1 - top), 0, 0, W, h); };
  const blink = () => still || clock % 1000 < 640;
  function sprite(name, x, y, size) {                     // fits a picture in a cell, as paintComponent() did
    const img = pics[name]; if (!img.width) return; const k = size / Math.max(img.width, img.height), w = img.width * k, h = img.height * k;
    g.drawImage(img, x + (size - w) / 2, y + (size - h) / 2, w, h);
  }
  const DRAW = {
    off() {},
    title() {
      cover(pics.title, 806); text('RETRO GAME', W / 2, 560, 62, '#ffffff');
      ['START', 'EXIT'].forEach((s, i) => text((choice === i ? '> ' : '  ') + s + '  ', W / 2, 690 + i * 90, 66, choice === i ? (blink() ? RED : '#8c1c1c') : '#b9b9c6'));
    },
    choose() {
      text('CHOOSE A CHARACTER', W / 2, 150, 72, RED);
      CHARACTERS.forEach(([name, pic], i) => {
        const x = 60 + i * 275, on = choice === i; if (on) { g.strokeStyle = RED; g.lineWidth = 9; g.strokeRect(x, 235, 255, 440); }
        g.globalAlpha = on ? 1 : .55; sprite(pic, x + 2, 280 - (on && !still ? Math.abs(Math.sin(clock / 170)) * 16 : 0), 250); text(name, x + 128, 630, 56); g.globalAlpha = 1;
      });
      if (blink()) text('PRESS START', W / 2, 810, 62);
    },
    intro() { cover(pics.intro, 800, .018); if (blink()) text('PRESS START', W / 2, 872, 62); },
    play() {
      cover(pics.forest, H); const rows = game.grid.getNumRows(), cols = game.grid.getNumCols(), size = W / cols, top = 225;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const n = game.grid.getImage([r, c]); if (n) sprite(n, c * size, top + r * size, size); }
      g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, W, 116); text('Health: ' + game.getScore(), 50, 82, 66, game.getScore() < 15 && game.gets > 10 ? '#ff6a6a' : '#fff', 'left');
      if (paused) { g.fillStyle = 'rgba(0,0,0,.66)'; g.fillRect(0, 0, W, H); text('PAUSED', W / 2, 440, 120, RED); text('Press START to go on', W / 2, 560, 58); }
    },
    win() { cover(pics.end, 800); if (blink()) text('PRESS START', W / 2, 872, 62); },
    over() { cover(pics.gameover, 800, .02); if (blink()) text('PRESS START', W / 2, 872, 62); }
  };
  const SAY = { title: 'Title screen. Start or exit.', choose: 'Choose a character: Mike, Dustin, Lucas or Eleven.', intro: 'Collect hearts, avoid monsters and find Will. Press start.', play: 'Game started.', win: 'You found Will!', over: 'Game over.' };
  function go(next) { state = next; choice = 0; paused = false; tune(); $('status').textContent = SAY[next] || ''; }

  /* ---------- Controls: the same presses drive the game and the machine ---------- */
  const KEY = { up: 38, down: 40 };
  function steer(way) {                                   // up, down, left or right
    if (state === 'play') { if (KEY[way] && !paused) game.grid.lastKeyPressed = KEY[way]; return; }
    const n = state === 'title' ? 2 : state === 'choose' ? 4 : 0; if (n) choice = (choice + (way === 'down' || way === 'right' ? 1 : n - 1)) % n;
  }
  const PUSH = {
    start() {
      if (state === 'title') { if (choice === 0) go('choose'); else location.href = './'; }
      else if (state === 'choose') { const who = choice; go('intro'); choice = who; }
      else if (state === 'intro') { game = new Game(choice); spare = 0; go('play'); }
      else if (state === 'play') { if (paused) { paused = false; tune(); } }
      else if (state === 'win' || state === 'over') go('title');
    },
    pause() { if (state === 'play') { paused = !paused; tune(); } },
    sound() { soundOn = !soundOn; $('b-sound').setAttribute('aria-pressed', soundOn); $('lamp').setAttribute('fill', soundOn ? '#6ff0a4' : '#33453b'); tune(); }
  };
  const caps = {}; for (const k in PUSH) caps[k] = $('cap-' + k);
  const down = k => caps[k].classList.add('down'), up = k => caps[k].classList.remove('down');
  const push = k => { down(k); PUSH[k](); };

  // the joystick springs toward where it is pushed
  const lean = { x: 0, y: 0 }, aim = { x: 0, y: 0 }, held = new Set(), WAY = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const ball = $('ball'), shaft = $('shaft');
  function tilt() { aim.x = aim.y = 0; for (const w of held) { aim.x += WAY[w][0]; aim.y += WAY[w][1]; } }
  function moveStick(dt) {
    const k = still ? 1 : 1 - Math.exp(-dt / 38); lean.x += (aim.x - lean.x) * k; lean.y += (aim.y - lean.y) * k;
    const x = 262 + lean.x * 50, y = 742 + (lean.y < 0 ? lean.y * 26 : lean.y * 44) + Math.abs(lean.x) * 10, s = 1 + lean.y * .13;
    ball.setAttribute('transform', `translate(${x} ${y}) scale(${s})`); shaft.setAttribute('d', `M262 822 L${x} ${y + 18}`);
  }

  const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' }, BUTTONS = { Enter: 'start', ' ': 'start', p: 'pause', m: 'sound' };
  const inView = () => scrollY < innerHeight * .45, plain = e => e.key.length === 1 ? e.key.toLowerCase() : e.key;
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || !inView() || (e.target.closest && e.target.closest('a'))) return;
    const way = KEYS[plain(e)], b = BUTTONS[plain(e)];
    if (way) { e.preventDefault(); held.add(way); tilt(); steer(way); } else if (b) { e.preventDefault(); if (!e.repeat) push(b); }
  });
  addEventListener('keyup', e => { const way = KEYS[plain(e)], b = BUTTONS[plain(e)]; if (way) { held.delete(way); tilt(); } else if (b) setTimeout(up, 70, b); });
  addEventListener('blur', () => { held.clear(); tilt(); Object.keys(caps).forEach(up); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play' && !paused) PUSH.pause(); });

  for (const k in PUSH) {
    const b = $('b-' + k); b.addEventListener('pointerdown', e => { e.preventDefault(); push(k); });
    for (const t of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(t, () => setTimeout(up, 70, k));
    b.addEventListener('click', e => { if (e.detail === 0) { push(k); setTimeout(up, 140, k); } });   // screen readers
  }
  const stick = $('stick'); let grabbed = null, way = null, again;
  const drag = e => {
    const r = stick.getBoundingClientRect(), x = (e.clientX - grabbed.x) / (r.width * .2), y = (e.clientY - grabbed.y) / (r.width * .2), far = Math.max(1, Math.hypot(x, y));
    aim.x = x / far; aim.y = y / far; const next = Math.hypot(x, y) < .45 ? null : Math.abs(y) >= Math.abs(x) ? (y < 0 ? 'up' : 'down') : (x < 0 ? 'left' : 'right');
    if (next !== way) { way = next; clearInterval(again); if (way) { steer(way); again = setInterval(() => steer(way), 230); } }
  };
  stick.addEventListener('pointerdown', e => { e.preventDefault(); stick.setPointerCapture(e.pointerId); grabbed = { x: e.clientX, y: e.clientY }; const r = stick.getBoundingClientRect(); grabbed.y = r.top + r.height * .5; grabbed.x = r.left + r.width * .5; drag(e); });
  stick.addEventListener('pointermove', e => { if (grabbed) drag(e); });
  for (const t of ['pointerup', 'pointercancel']) stick.addEventListener(t, () => { grabbed = null; way = null; clearInterval(again); aim.x = aim.y = 0; });
  screen.addEventListener('click', e => {                 // tapping the screen works too
    const r = screen.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    if (state === 'title') { if (y < 610) return; choice = y > 725 ? 1 : 0; } else if (state === 'choose' && y > 220 && y < 690) { const c = Math.min(3, Math.max(0, Math.floor((x - 50) / 275))); if (c !== choice) { choice = c; return; } }
    down('start'); setTimeout(up, 140, 'start'); PUSH.start();
  });

  /* ---------- Run ---------- */
  function frame(now) {
    const dt = Math.min(now - (last || now), 250); last = now; clock += dt; moveStick(dt);
    if (state === 'play' && !paused) {
      spare += dt; while (spare >= 100 && !game.over) { spare -= 100; game.step(); }
      if (game.over) go(game.won ? 'win' : 'over');
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.imageSmoothingEnabled = state !== 'play' && state !== 'choose';
    if (shake > .02 && !still) g.translate(Math.sin(now / 17) * 22 * shake, Math.cos(now / 23) * 14 * shake); shake *= Math.exp(-dt / 130);
    DRAW[state](); if (shake > .1) { g.fillStyle = `rgba(255,30,30,${shake * .3})`; g.fillRect(-40, -40, W + 80, H + 80); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  setTimeout(() => $('machine').classList.add('on'), still ? 0 : 250);
  setTimeout(() => go('title'), still ? 0 : 1900);
})();
