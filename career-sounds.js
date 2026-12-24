// Career Quest: the sounds for all three jobs (Teacher, Doctor, Pilot).
// A sound plays only when the child really does something: waters the plant, listens to a heart, takes a photo.
// Reading, choosing an answer, opening and closing stay quiet.
// All rules are in this one file. The scenes know nothing about sounds, so they also work without it.
(function (root) {
  'use strict';
  var FOLDER = './sounds/', KEEP = 'career-sound', on = true, box = null, files = {}, last = {}, busyUntil = 0;
  try { on = root.localStorage.getItem(KEEP) !== 'off'; } catch (e) { /* private window */ }

  // ---- the sound machine. Browsers allow sound only after the first tap ----
  function wake() {
    try {
      if (!box) { var C = root.AudioContext || root.webkitAudioContext, c = new C(), out = c.createGain(); out.connect(c.destination); box = { c: c, out: out }; }
      if (box.c.state !== 'running') { var go = box.c.resume(); if (go && go.catch) go.catch(function () { /* next tap */ }); } // iPhones stop it after a call
    } catch (e) { box = null; }
    if (box && !box.ready) { box.ready = true; fetchAll(); }
    return box;
  }
  function level() { // the same volume setting as the other games
    var v = 1; try { var n = JSON.parse(root.localStorage.getItem('kidventure-volume') || '{}').sounds; if (n >= 0 && n <= 1) v = +n; } catch (e) { /* nothing saved */ }
    return v * (root.speechSynthesis && root.speechSynthesis.speaking ? .3 : 1); // quieter while "Read to me" talks
  }
  // The sounds are in four files: one that all jobs share, and one for each job. In a file they come one after the other.
  // name: [where it starts, how long it is, how long before it can start again], in seconds
  var CLIPS = {
    shared: { cheer: [0.1, 0.69, 0.63], click: [0.93, 0.11, 0.05], done: [1.178, 0.53, 0.47], door: [1.852, 0.43, 0.37], end: [2.421, 0.99, 0.93], enginedown: [3.55, 1.66, 1.6], engineup: [5.35, 1.66, 1.6], hangup: [7.15, 0.54, 0.48], heartbeat: [7.829, 1.71, 1.65], helicopter: [9.679, 1.76, 1.7], injection: [11.579, 0.8, 0.74], miss: [12.519, 1.11, 0.6], oops: [13.767, 0.74, 0.68], pickup: [14.643, 0.43, 0.37], pop: [15.212, 0.17, 0.11], radio: [15.525, 0.71, 0.65], rain: [16.371, 1.66, 1.6], ring: [18.171, 1.36, 1.3], siren: [19.671, 2.06, 2.0], turbulence: [21.871, 1.86, 1.8] },
    teacher: { tApple: [0.1, 0.41, 0.35], tBook: [0.65, 0.86, 0.8], tCoin: [1.65, 0.36, 0.3], tCoinBack: [2.148, 0.28, 0.22], tColor: [2.568, 1.06, 1.0], tCut: [3.768, 0.56, 0.5], tDraw: [4.468, 0.69, 0.63], tFlip: [5.299, 0.49, 0.45], tGlobe: [5.931, 0.6, 0.54], tGrow: [6.674, 0.81, 0.75], tHand: [7.622, 0.51, 0.45], tLevel: [8.272, 0.96, 0.9], tLine1: [9.374, 0.52, 0.4], tLine2: [10.035, 0.47, 0.4], tLine3: [10.647, 0.44, 0.4], tLine4: [11.229, 0.41, 0.4], tMarker: [11.781, 0.46, 0.4], tPage: [12.378, 0.81, 0.75], tPin: [13.328, 0.31, 0.25], tPlate: [13.778, 0.46, 0.4], tTip: [14.382, 0.65, 0.6], tWater: [15.17, 1.26, 1.2], tWipe: [16.57, 0.76, 0.7] },
    doctor: { bead: [0.1, 0.6, 1.1], blow: [0.84, 0.96, 0.9], bones: [1.94, 0.56, 0.5], bottle: [2.643, 0.41, 0.35], breathe: [3.196, 1.16, 1.1], bubble: [4.496, 0.14, 0.08], cast: [4.771, 0.66, 0.6], clock: [5.571, 2.26, 2.2], cloth: [7.971, 0.72, 0.66], cotton: [8.829, 0.66, 0.6], crab: [9.629, 0.44, 0.38], dial: [10.209, 0.26, 0.2], feed: [10.605, 0.39, 0.33], fingers: [11.132, 0.76, 0.7], found: [12.032, 0.57, 0.51], knot: [12.742, 0.75, 0.69], label: [13.633, 0.31, 0.2], machine: [14.08, 1.28, 1.22], magnet: [15.5, 0.22, 0.2], mask: [15.859, 0.66, 0.6], plaster: [16.659, 0.44, 0.38], pour: [17.243, 0.86, 0.8], pourback: [18.243, 0.51, 0.45], power: [18.893, 1.13, 1.07], roll: [20.163, 0.89, 0.83], rope: [21.194, 0.96, 0.9], sticker: [22.294, 0.66, 0.6], 'switch': [23.094, 0.35, 0.2], thermo: [23.585, 0.4, 0.34], torch: [24.12, 0.21, 0.15], touchdown: [24.468, 0.65, 0.59], water: [25.256, 1.26, 1.2], week: [26.656, 0.49, 0.25], wrap: [27.283, 0.68, 0.62], write: [28.099, 0.86, 0.8] },
    pilot: { 'p-air': [0.1, 0.81, 0.75], 'p-bags': [1.05, 0.91, 0.85], 'p-belts': [2.1, 1.26, 1.2], 'p-boarding': [3.499, 1.52, 1.46], 'p-brush': [5.159, 0.66, 0.6], 'p-bulb': [5.959, 0.76, 0.7], 'p-fan': [6.859, 1.16, 1.1], 'p-flaps': [8.159, 0.86, 0.8], 'p-flip': [9.159, 0.65, 0.6], 'p-food': [9.944, 0.7, 0.6], 'p-found': [10.779, 0.47, 0.4], 'p-fuel': [11.385, 1.26, 1.2], 'p-gauge': [12.784, 0.26, 0.2], 'p-landing': [13.184, 1.36, 1.3], 'p-lost': [14.684, 0.81, 0.75], 'p-marshal': [15.633, 0.53, 0.45], 'p-part': [16.302, 0.84, 0.5], 'p-past-cloud': [17.277, 0.49, 0.45], 'p-photo': [17.902, 0.41, 0.35], 'p-sign': [18.452, 0.96, 0.9], 'p-spray': [19.552, 0.61, 0.55], 'p-sticker': [20.302, 0.56, 0.5], 'p-suitcase': [21.002, 0.66, 0.6], 'p-suitcase-off': [21.802, 0.61, 0.55], 'p-switch': [22.552, 0.13, 0.1], 'p-tool': [22.822, 0.44, 0.38], 'p-torch': [23.406, 0.36, 0.3], 'p-wheels': [23.906, 1.36, 1.3], 'p-wind': [25.406, 1.46, 1.4], 'p-wipers': [27.006, 1.12, 1.06] }
  };
  var WHERE = {}; Object.keys(CLIPS).forEach(function (g) { Object.keys(CLIPS[g]).forEach(function (n) { WHERE[n] = g; }); });
  function load(g) {
    return files[g] = files[g] || root.fetch(FOLDER + 'career-' + g + '.mp3').then(function (r) { if (!r.ok) throw Error(g); return r.arrayBuffer(); }).then(function (d) { return new Promise(function (yes, no) { box.c.decodeAudioData(d, yes, no); }); }).catch(function () { setTimeout(function () { delete files[g]; }, 15000); return null; }); // no internet: try again later
  }
  // The files are fetched after the first tap: the shared one, and the one for the job that is open
  function fetchAll() {
    if (!box) return; load('shared'); var q = root.document.querySelector('.cq-screen'), t = q ? q.textContent : '';
    if (/Ms\. Hannah/.test(t)) load('teacher'); if (/Dr\. Samira/.test(t)) load('doctor'); if (/Captain Eva/.test(t)) load('pilot');
  }
  var ringing = null;
  function clip(name) {
    var g = WHERE[name], c = CLIPS[g][name], asked = Date.now();
    if (ringing && /^(pickup|hangup)$/.test(name)) { try { ringing.stop(); } catch (e) { /* it is over */ } ringing = null; }
    load(g).then(function (b) { if (!b || !on || Date.now() - asked > 400) return; var s = box.c.createBufferSource(); s.buffer = b; s.connect(box.out); s.start(0, c[0], c[1]); if (name === 'ring') ringing = s; });
  }

  var heard = [];
  // One sound at a time. The same sound can't start again before it is over, so fast tapping stays calm.
  function play(name) {
    var s = WHERE[name] && CLIPS[WHERE[name]][name], now = Date.now(); if (!on || !s || root.document.hidden || !wake()) return false;
    if (last[name] && now - last[name] < Math.max(110, s[2] * 800)) return false;
    last[name] = now; busyUntil = now + s[2] * 1000; box.out.gain.value = level(); heard.push(name); if (heard.length > 200) heard.shift();
    try { clip(name); } catch (e) { /* a sound must never stop the game */ } return true;
  }
  function later(name, wait) { setTimeout(function () { play(name); }, Math.max(wait || 0, Math.min(1400, busyUntil - Date.now() + 60))); }

  // ---- the rules: [what is tapped, sound, only if this is true afterwards] ----
  // e = the thing that was tapped, was = how it looked before, pic = the picture it is in
  function find(q) { return root.document.querySelector('.story-stage ' + q); }
  function newly(e, was) { var k = was.key, now = k && find(k); return was.pressed !== 'true' && now && now.getAttribute('aria-pressed') === 'true'; }
  function look_() { var s = root.document.querySelector('.story-stage svg'); return s ? s.getAttribute('class') || '' : ''; }
  function flipped(e, was) { return was.look !== look_(); } // a switch that really moved
  function turned(c) { return function (e, was) { return flipped(e, was) && look_().split(' ').indexOf(c) >= 0; }; } // only when it goes on
  function sees(f) { var g = function (e, was) { return was.seen !== f(e); }; g.see = f; return g; } // only if this part of the picture changed
  function all(q, f) { return Array.prototype.map.call(root.document.querySelectorAll('.story-stage ' + q), f).join('|'); }
  function style(q) { return function () { return all(q, function (n) { return n.style.transform; }); }; }
  function classes(q) { return function () { return look_() + all(q, function (n) { return n.getAttribute('class'); }); }; }
  function count(q) { return function () { return root.document.querySelectorAll('.story-stage ' + q).length; }; }
  function tires(e) { return (e.getAttribute('class') || '') + (e.querySelector('.hg-needle') || { style: {} }).style.transform; }
  var cup = 0; // how much medicine is in the cup, 0 to 5
  function seen(f) { var g = function () { return true; }; g.see = f; return g; } // keeps how it looked before
  function beam() { var l = find('.zoom-stuff > path:nth-of-type(2)'); return l ? l.getAttribute('d') : ''; } // the bar of the balance
  function apple(i) { var a = find('[data-apple="' + i + '"]'); return a ? a.getAttribute('aria-label') : ''; }
  function moved(i) { var was = apple(i); setTimeout(function () { if (apple(i) !== was) play('tApple'); }, 30); }
  var grown = new root.WeakMap(); // how many pictures of the plant are on the cards
  // Doctor, the bone slider: which week is the knob at
  function week() { var k = find('.slide-all .knob'), m = k && /translate\((-?[\d.]+)/.exec(k.getAttribute('transform') || ''); return m ? Math.round((+m[1] - 180) / 280) * 2 : null; }
  function weekMoved(e, was) { return was.seen !== +e.dataset.week; }
  weekMoved.see = week;
  function colors() { return all('.fun [data-fun^=part-]', function (n) { return n.outerHTML.replace(/ class="[^"]*"|fn-side\d+/g, ''); }); }
  var RULES = [
    // --- Teacher
    ['[data-thing=globe], [data-tap=globe]', 'tGlobe'],
    ['[data-kid].zoom-tap', 'tMarker', function (e, was) { return find('[data-colour]') && newly(e, was); }], // this child gets the marker
    ['[data-colour]', 'tColor', function (e, was) { return !/is-coloured/.test(was.cls) && find('[data-colour="' + e.dataset.colour + '"].is-coloured'); }],
    ['[data-cut]', function (e, was) { return /Start again/.test(was.name) ? 'tPlate' : 'tCut'; }],
    ['[data-take]', function (e, was) { var b = beam(); return b === was.seen ? 'tApple' : b.indexOf('L880 250') >= 0 ? 'tLevel' : 'tTip'; }, seen(beam)], // the balance tips, or is level again
    ['[data-give], [data-back-coin]', function (e, was) { return /coin$/.test(was.name) ? 'tCoin' : /^Take one back/.test(was.name) && find('[aria-label$=" a coin"]') ? 'tCoinBack' : 'tHand'; }, changed], // cookies don't sound like coins
    
    ['[data-line]', function () { return 'tLine' + Math.max(1, Math.min(4, root.document.querySelectorAll('.story-stage [data-line][aria-pressed=true]').length)); }, newly], // every next child is one tone higher
    ['[data-book]', 'tBook'], ['[data-page]', 'tPage'], ['[data-turn-over]', 'tFlip'], ['[data-card]', 'tPin'],
    ['[data-pen=wipe]', 'tWipe', sees(count('.board-ink > *'))],
    // --- Doctor: rooms and toys
    ['[data-tap=ambulance]', 'siren'], ['[data-tap=skeleton]', 'bones'], ['[data-tap=door]', 'door', function (e, was) { return !find('.gt') || flipped(e, was); }],
    ['[data-hear=grandma], [data-tool=heart]', 'heartbeat'], ['[data-hear=clock]', 'clock'], ['[data-tool=eyes]', 'torch', newly], ['[data-tool=heat]', 'thermo', newly],
    ['[data-wand]', 'blow', sees(count('.air-bubble'))], ['.air-bubble', 'bubble', function (e) { return !e.isConnected; }],
    ['[data-go], [data-sky]', 'helicopter', function () { return !find('.rope > *') && !find('.wheel-big'); }], // it doesn't fly while somebody gets in or out
    ['[data-water]', 'feed', sees(count('.food > g'))], ['[data-crab]', 'crab'], ['[data-bead]', 'bead'],
    // --- Doctor: treatments, step by step
    ['[data-tool=cotton]', 'cotton', once], ['[data-tool=needle]', 'injection', once], ['[data-tool=plaster]', 'plaster', once], // the teddy
    ['[data-step=cotton]', 'cotton', once], ['[data-step=needle]', 'injection', once], ['[data-step=plaster]', 'plaster', once], ['[data-step=water]', 'water', once], ['[data-step=roll]', 'roll', once],
    ['[data-step=cloth]', 'cloth', once], ['[data-step=knot]', 'knot', once], ['[data-step=soft]', 'wrap', once], ['[data-step=hard]', 'cast', once], ['[data-step=fingers]', 'fingers', once],
    ['[data-step=mask]', 'mask', once], ['[data-step=power]', 'machine', once], ['[data-step=air]', 'breathe', once],
    ['[data-bottle]', function (e) { return e.dataset.bottle === '2' ? 'bottle' : 'miss'; }, function (e, was) { var again = e.dataset.bottle === '2' && was.pressed === 'true'; if (!again) cup = 0; return !again; }],
    ['[data-pour]', function (e) { return +e.dataset.pour > 0 ? 'pour' : 'pourback'; }, function (e) { var had = cup; cup = Math.max(0, Math.min(5, cup + +e.dataset.pour)); return cup !== had; }],
    // --- Doctor: finding out
    ['[data-sticker]', 'sticker', changed], ['[data-note]', 'write', changed],
    ['g[data-spot], g[data-look]', 'found', function (e, was) { var n = was.key && find(was.key); return n && n.getAttribute('aria-label') !== was.name; }], // only the place that is different
    ['[data-xray]', 'label', function (e, was) { return changed(e, was) && was.hand; }], ['[data-picture]', 'label', function (e, was) { return changed(e, was) && was.hand; }],
    ['[data-slot]', 'magnet', function (e, was) { return changed(e, was) && was.hand; }], // the name goes on the board
    ['[data-stop]', 'dial', newly], ['[data-week]', 'week', weekMoved], ['[data-switch]', 'switch', changed], ['[data-power=look]', 'power', changed],
    // --- Pilot: cockpit
    ['[data-tap=belts]', 'p-belts', turned('has-belts')], ['[data-tap=wipers]', 'p-wipers', turned('has-wipers')], ['[data-tap=lights]', 'p-switch', flipped], ['[data-tap=gear]', 'p-wheels', flipped], ['[data-tap=radio]', 'radio', flipped],
    // --- Pilot: hangar
    ['[data-tap=torch]', 'p-torch', function (e, was) { return /has-torch/.test(was.look) !== /has-torch/.test(look_()); }], ['[data-tap=find]', 'p-found', turned('has-lens')],
    ['[data-tap=set]', function (e, was) { return was.seen.replace(/ ?is-(checked|low|good)/g, '') !== tires(e).replace(/ ?is-(checked|low|good)/g, '') || (/is-low/.test(was.cls) && !/is-low/.test(e.getAttribute('class'))) ? 'p-air' : 'p-gauge'; }, sees(tires)],
    ['[data-tap=fan]', 'p-fan', sees(style('.hg-fan'))], ['[data-tap=part]', 'p-part', sees(classes('.hg-part'))], ['[data-tap=sign]', 'p-sign', flipped],
    ['[data-fun^=part-]', 'p-brush', sees(colors)], ['[data-fun^=theme-]', 'p-spray', sees(colors)],
    // --- Pilot: gate and outside
    ['[data-tap=load]', 'p-suitcase', sees(style('.gt-load'))], ['[data-tap=later], .gt [data-tap=back]', 'p-suitcase-off', sees(style('.gt-load'))],
    ['[data-lost]', 'p-lost', function (e, was) { return !/is-got/.test(was.cls) && /is-got/.test(e.getAttribute('class')); }],
    ['[data-fun=do-bags]', 'p-bags', fresh], ['[data-fun=do-fuel]', 'p-fuel', fresh], ['[data-fun=do-food]', 'p-food', fresh], ['[data-fun=see-gus]', 'p-marshal'], ['[data-fun=see-wind]', 'p-wind'], ['[data-fun^=st-]', 'p-sticker', fresh],
    // --- Pilot: photos
    ['[data-fun=snap]', 'p-photo']
  ];
  function now() { var s = root.document.querySelector('.story-stage svg'); return s ? s.innerHTML.length + s.innerHTML.slice(-4000) : ''; }
  function fresh(e, was) { return !/is-on/.test(was.cls); }
  function changed(e, was) { return was.html !== now(); }
  function once(e, was) { return !/, done$/.test(was.name) && changed(e, was); } // a step that is done stays quiet
  function keyOf(e) { for (var i = 0; i < e.attributes.length; i++) { var a = e.attributes[i]; if (/^data-/.test(a.name) && a.name !== 'data-tap') return '[' + a.name + '="' + a.value + '"]'; } return ''; }

  var wrong = 0;
  function act(t) {
    if (!t.closest || !t.closest('.story-stage') || t.closest('.scene-light')) return; // the owl is still explaining
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], e = t.closest(r[0]); if (!e) continue;
      return check(r, e, { cls: e.getAttribute('class') || '', pressed: e.getAttribute('aria-pressed'), name: e.getAttribute('aria-label') || '', key: keyOf(e), look: look_(), seen: r[2] && r[2].see ? r[2].see(e) : '', html: r[2] === changed || r[2] === once || /was\.html|changed/.test(String(r[2])) ? now() : '', hand: find('[aria-pressed="true"]') });
    }
  }
  function check(r, e, was) {
    var start = Date.now(), wait = find('.ck-lever'); // the cockpit checks the order of the steps first
    setTimeout(function () { if (wrong >= start || (r[2] && !r[2](e, was))) return; play(typeof r[1] === 'function' ? r[1](e, was) : r[1]); }, wait && root.document.querySelector('.story-steps') && /belts|wipers|lights|gear/.test(r[0]) ? 330 : 30);
  }

  // The speed lever: hear the engines when the lever really moved, by tap, drag or key
  function lever() { var l = find('.ck-lever'), m = l && /translateY\((-?[\d.]+)/.exec(l.style.transform); return m ? +m[1] : null; }
  function engines(was) { var a = was === undefined ? lever() : was; if (a !== null) setTimeout(function () { var b = lever(); if (b !== null && b !== a) play(b < a ? 'engineup' : 'enginedown'); }, 40); }

  // ---- hands and keys ----
  var doc = root.document, held = null, pull = null, shot = false, pen = null, drew = 0, touched = 0;
  function game(e) { return e.target.closest && e.target.closest('.cq-screen'); }
  doc.addEventListener('click', function (e) { if (!game(e)) return; if (on) wake(); if (Date.now() - touched < 500 && e.target.closest('.air')) return; engines(); act(e.target); }, true);
  doc.addEventListener('keydown', function (e) {
    if (!game(e) || e.repeat) return; if (on) wake();
    if ((e.key === 'Enter' || e.key === ' ') && !/^(BUTTON|TEXTAREA|INPUT|A)$/.test(e.target.tagName)) { if (e.target.closest('[data-apple]')) moved(e.target.closest('[data-apple]').dataset.apple); else { engines(); act(e.target); } }
    if (/^Arrow(Up|Down)$/.test(e.key) && e.target.closest('[data-tap=lever]')) { knob = flapsAt(); setTimeout(flaps, 40); }
  }, true);
  doc.addEventListener('pointerdown', function (e) {
    if (!game(e)) return; if (on) wake();
    if (e.target.closest('.air-bubble')) { touched = Date.now(); act(e.target); }
    shot = Boolean(e.target.closest('.ph-view')); pen = e.target.closest('.board-page') ? [e.clientX, e.clientY] : null;
    pull = e.target.closest('.ck-lever') ? lever() : null;
    held = e.target.closest('[data-apple]') ? e.target.closest('[data-apple]').dataset.apple : null; knob = e.target.closest('[data-tap=lever]') ? flapsAt() : null; if (knob !== null) setTimeout(flaps, 40);
  }, true);
  doc.addEventListener('pointermove', function (e) { flaps(); if (pen && Math.hypot(e.clientX - pen[0], e.clientY - pen[1]) > 14) { pen = null; if (Date.now() - drew > 1000) { drew = Date.now(); play('tDraw'); } } }, true); // once for each line
  doc.addEventListener('pointercancel', function () { held = pull = pen = null; shot = false; }, true);
  doc.addEventListener('pointerup', function (e) { setTimeout(function () { flaps(); knob = null; }, 40); if (pull !== null) { engines(pull); pull = null; } if (shot) { shot = false; play('p-photo'); } pen = null; if (held !== null) moved(held); held = null; }, true);

  // Doctor: the clock hand can be turned and the bone slider pulled with a finger. A sound for every new place
  var stop = null, slid = 0, notch = null;
  function stopNow() { var s = find('[data-stop][aria-pressed="true"]'); return s ? s.dataset.stop : null; }
  function slide() { var w = week(); if (w === null) { clearInterval(slid); slid = 0; return; } if (w !== notch) { notch = w; play('week'); } }
  doc.addEventListener('pointerdown', function (e) { if (!game(e)) return; stop = stopNow(); if (e.target.closest('.slide-all')) { clearInterval(slid); notch = week(); slid = setInterval(slide, 50); } }, true);
  ['pointerup', 'pointercancel'].forEach(function (n) { doc.addEventListener(n, function () {
    if (stop !== null) { var was = stop; stop = null; setTimeout(function () { var s = stopNow(); if (s !== null && s !== was) play('dial'); }, 40); }
    if (slid) { var mine = slid; setTimeout(function () { clearInterval(mine); if (slid === mine) slid = 0; }, 900); } // the knob still rolls to its week
  }, true); });

  // ---- what the game answers: a job is finished, a try didn't fit, a passenger comes and goes ----
  // Pilot: the plane shakes. One short sound for each time it starts, never a loop
  var shook = 0, call = '';
  function rough(rest) { if (Date.now() - shook > rest) { shook = Date.now(); later('turbulence'); } }
  // Pilot: what one changed class means. was = the classes before
  function plane(e, was) {
    function starts(q, c) { return e.matches(q) && e.classList.contains(c) && (' ' + was + ' ').indexOf(' ' + c + ' ') < 0; }
    if (e.matches('svg.ck')) {
      var c = e.classList, now = !c.contains('is-calling') ? '' : c.contains('at-ring') ? 'ring' : c.contains('at-room') || /calls-/.test(e.getAttribute('class')) ? 'talk' : c.contains('is-high') ? 'high' : c.contains('is-around') ? 'around' : c.contains('at-sky') ? 'bumpy' : '';
      if (now !== call) {
        var old = call; call = now;
        if (now === 'ring') play('ring'); else if (now === 'talk') { play('pickup'); if (c.contains('calls-amira')) rough(2600); } // her plane shakes
        else if (now === 'bumpy') rough(2600); else if (now === 'high') later('engineup', 900); else if (now === 'around') later('p-past-cloud', 900);
        else if (old === 'ring' || old === 'talk') play('hangup');
      }
      if (/(^| )is-dry( |$)/.test(was) && !c.contains('is-dry')) later('rain');
      if (starts('svg.ck', 'blink-off')) play('p-belts');
      if (starts('svg.ck', 'is-wrong')) rough(2600); // turned the wrong way
    }
    if (starts('.mp-plane', 'is-rough')) rough(8000); // a plane on the map is inside the storm
    if (starts('.tl-tool', 'is-done')) play('p-tool');
    if (starts('.gt-who', 'is-gone')) play('p-boarding'); // each passenger goes through the door
    if (starts('.gt-flap', 'is-flip')) play('p-flip');
    if (starts('svg.hg', 'is-put')) play('p-bulb');
  }
  // Pilot: the lever for the flaps, only when it really moves
  var knob = null;
  function flapsAt() { var k = find('.hg-knob'); return k ? k.getAttribute('transform') || '' : null; }
  function flaps() { var n = flapsAt(); if (knob !== null && n !== null && n !== knob) { knob = n; play('p-flaps'); } }
  var ready = null, ended = false, praised = '', words = '';
  // words of the helper that go with something the child sees
  var SAID = [[/The wind pushes us/, function () { rough(2600); }], [/We’re past it|last big cloud/, 'p-past-cloud'], [/Not yet\. First do number/, ''], [/Here comes the rope/, 'rope'], [/We landed! Dr/, 'touchdown'], [/No, not there!/, '']];
  function look(list) {
    list.forEach(function (m) {
      if (m.type === 'attributes') { if (/shake-off|is-no\b/.test(m.target.getAttribute('class') || '') && !/shake-off|is-no\b/.test(m.oldValue || '')) no();
        if (m.attributeName === 'class') plane(m.target, m.oldValue || '');
        return; }
      m.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        function got(q) { return n.matches(q) || n.querySelector(q); }
        if (got('.shake-off, .is-no')) no();
        if (n.closest('.drops') && got('.drop') && !m.removedNodes.length) play('tWater'); // the can begins to pour
        var cards = n.closest('.zoom-stuff > .cards'); if (cards) { var k = cards.querySelectorAll('text').length; if (grown.has(cards) && k > grown.get(cards)) play('tGrow'); grown.set(cards, k); } // the plant grew
        if (got('.mp-pop')) setTimeout(function () { var t = find('.fun-note text'), who = find('.mp-pop text'); play(t && who && /Thank you, Captain/.test(t.textContent) && t.textContent.indexOf(who.textContent) >= 0 ? 'cheer' : 'pop'); }, 30);
      });
    });
    var d = doc.querySelector('.cq-screen [data-done]'), yes = d ? !(d.disabled || d.getAttribute('aria-disabled') === 'true') : null;
    var side = doc.querySelector('.cq-screen .story-side'), text = side ? side.textContent : '', h1 = side && side.querySelector('.story-job h1'), job = h1 ? h1.textContent : 'job';
    if (!d) praised = ''; // a new activity
    if (text !== words) { SAID.forEach(function (s) { if (s[0].test(text) && !s[0].test(words)) { if (typeof s[1] === 'function') s[1](); else if (s[1]) play(s[1]); else no(); } }); words = text; }
    if (yes && ready === false && praised !== job) { praised = job; later(/Bump!/.test(text) ? 'p-landing' : 'done', 260); }
    ready = yes;
    var end = Boolean(doc.querySelector('.story-pages')); if (end && !ended) later('end', 200); ended = end;
    fetchAll(); button();
  }
  function no() { if (Date.now() - wrong > 600) { wrong = Date.now(); play('miss'); } }

  // ---- sound on / off, next to the ages ----
  function button() {
    var top = doc.querySelector('.cq-screen'), two = top && top.querySelector('.story-two'), bar = two && two.previousElementSibling; if (!bar || bar.querySelector('[data-sound]')) return;
    var b = doc.createElement('button'); b.type = 'button'; b.className = 'button button-white button-small career-sound'; b.setAttribute('data-sound', ''); paint(b);
    b.onclick = function () { on = !on; try { root.localStorage.setItem(KEEP, on ? 'on' : 'off'); } catch (e) { /* private window */ } paint(b); if (on) { last = {}; play('pop'); } else if (box) box.out.gain.value = 0; };
    bar.appendChild(b);
  }
  function paint(b) {
    b.setAttribute('aria-label', on ? 'Sound is on. Turn it off' : 'Sound is off. Turn it on');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500V14.500H7.500L12 18.500V5.500L7.500 9.500Z"/>' + (on ? '<path d="M15.500 9Q17.500 12 15.500 15M18.300 6.500Q22 12 18.300 17.500"/>' : '<path d="M16 9.500L21 14.500M21 9.500L16 14.500"/>') + '</svg><span>' + (on ? 'Sound on' : 'Sound off') + '</span>';
  }
  function start() { new root.MutationObserver(look).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['class', 'disabled', 'aria-disabled'] }); look([]); }
  if (doc.body) start(); else doc.addEventListener('DOMContentLoaded', start);

  root.CareerSounds = { play: play, names: Object.keys(WHERE), heard: heard, isOn: function () { return on; } };
})(window);
