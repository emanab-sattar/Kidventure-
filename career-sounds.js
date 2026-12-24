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
    shared: { cheer: [0.1, 1.15, 1.09], click: [1.39, 0.11, 0.05], done: [1.638, 0.93, 0.87], door: [2.708, 0.43, 0.37], end: [3.277, 0.99, 0.93], enginedown: [4.406, 1.66, 1.6], engineup: [6.206, 1.66, 1.6], hangup: [8.006, 0.54, 0.48], heartbeat: [8.684, 1.9, 1.84], helicopter: [10.724, 1.76, 1.7], injection: [12.624, 1.03, 0.97], miss: [13.794, 1.11, 0.6], oops: [15.042, 0.74, 0.68], pickup: [15.918, 0.43, 0.37], pop: [16.487, 0.17, 0.11], radio: [16.801, 0.71, 0.65], rain: [17.647, 1.72, 1.66], ring: [19.507, 1.36, 1.3], siren: [21.007, 2.06, 2.0], turbulence: [23.207, 1.86, 1.8] },
    teacher: { tApple: [0.1, 0.33, 0.27], tBook: [0.57, 0.62, 0.56], tCoin: [1.33, 0.43, 0.37], tCoinBack: [1.905, 0.33, 0.27], tColor: [2.38, 0.57, 0.51], tCut: [3.09, 0.73, 0.67], tDraw: [3.96, 0.41, 0.35], tFlip: [4.51, 0.46, 0.4], tGlobe: [5.11, 0.76, 0.7], tGrow: [6.011, 0.76, 0.7], tHand: [6.911, 0.34, 0.28], tLevel: [7.391, 0.96, 0.9], tLine1: [8.493, 0.52, 0.4], tLine2: [9.154, 0.47, 0.4], tLine3: [9.766, 0.44, 0.4], tLine4: [10.348, 0.41, 0.4], tMarker: [10.9, 0.33, 0.27], tPage: [11.37, 0.36, 0.3], tPin: [11.87, 0.36, 0.3], tPlate: [12.37, 0.46, 0.4], tTip: [12.974, 0.44, 0.38], tWater: [13.554, 1.32, 1.26], tWipe: [15.014, 0.51, 0.45] },
    doctor: { bead: [0.1, 0.3, 0.24], blow: [0.54, 0.96, 0.9], bones: [1.637, 1.38, 1.32], bottle: [3.157, 0.65, 0.59], breathe: [3.947, 1.16, 1.1], bubble: [5.247, 0.38, 0.32], cast: [5.767, 0.69, 0.63], clock: [6.597, 2.02, 1.96], cloth: [8.757, 0.5, 0.44], cotton: [9.397, 0.98, 0.92], crab: [10.517, 0.38, 0.32], 'd-ambulance': [11.037, 2.97, 2.91], 'd-baby': [14.147, 1.56, 1.5], dial: [15.847, 0.34, 0.28], feed: [16.327, 0.39, 0.33], feelgood: [16.854, 0.48, 0.42], fingers: [17.474, 0.62, 0.56], fluff: [18.234, 0.82, 0.76], found: [19.194, 0.57, 0.51], knot: [19.905, 0.62, 0.56], label: [20.665, 0.32, 0.26], machine: [21.125, 1.28, 1.22], magnet: [22.544, 0.22, 0.16], mask: [22.909, 0.58, 0.52], ouch: [23.629, 0.52, 0.46], plaster: [24.289, 0.54, 0.48], pour: [24.969, 0.59, 0.53], pourback: [25.699, 0.39, 0.33], power: [26.229, 1.13, 1.07], roll: [27.499, 1.03, 0.97], rope: [28.669, 0.82, 0.76], sticker: [29.629, 0.53, 0.47], 'switch': [30.299, 0.22, 0.16], thermo: [30.659, 1.37, 1.31], tickle: [32.169, 0.43, 0.37], torch: [32.744, 0.94, 0.88], touchdown: [33.824, 1.08, 1.02], water: [35.044, 1.41, 1.35], week: [36.594, 0.31, 0.25], wrap: [37.044, 0.55, 0.49], write: [37.734, 0.5, 0.44] },
    pilot: { 'p-air': [0.1, 0.72, 0.66], 'p-bags': [0.96, 3.27, 3.21], 'p-belts': [4.37, 1.26, 1.2], 'p-blink': [5.769, 1.45, 1.39], 'p-boarding': [7.359, 1.04, 0.98], 'p-bulb': [8.539, 0.88, 0.82], 'p-car1': [9.559, 1.35, 1.29], 'p-car2': [11.049, 1.53, 1.47], 'p-car3': [12.719, 1.7, 1.64], 'p-check': [14.559, 0.73, 0.67], 'p-cover': [15.429, 1.3, 1.24], 'p-fan': [16.869, 1.16, 1.1], 'p-flapdown': [18.169, 1.18, 1.12], 'p-flaps': [19.489, 0.59, 0.53], 'p-flapup': [20.219, 0.6, 0.54], 'p-flip': [20.959, 0.53, 0.47], 'p-food': [21.629, 3.07, 3.01], 'p-found': [24.839, 0.47, 0.4], 'p-fuel': [25.444, 3.43, 3.37], 'p-gauge': [29.014, 0.36, 0.3], 'p-knock': [29.514, 0.91, 0.85], 'p-landing': [30.564, 1.69, 1.63], 'p-lost': [32.393, 0.58, 0.52], 'p-marshal': [33.113, 0.52, 0.46], 'p-nope': [33.773, 0.84, 0.78], 'p-paint1': [34.753, 0.46, 0.4], 'p-paint2': [35.353, 0.46, 0.4], 'p-paint3': [35.953, 0.46, 0.4], 'p-paint4': [36.553, 0.46, 0.4], 'p-part': [37.153, 0.56, 0.5], 'p-past-cloud': [37.853, 0.49, 0.45], 'p-photo': [38.478, 0.51, 0.45], 'p-sign': [39.128, 0.84, 0.78], 'p-spray': [40.108, 0.6, 0.54], 'p-sticker': [40.848, 0.45, 0.39], 'p-storm': [41.438, 1.72, 1.66], 'p-suitcase': [43.298, 0.59, 0.53], 'p-suitcase-off': [44.028, 0.45, 0.39], 'p-switch': [44.618, 0.26, 0.2], 'p-tail': [45.018, 2.46, 2.4], 'p-tool': [47.618, 0.49, 0.43], 'p-torch': [48.248, 0.37, 0.31], 'p-walk': [48.758, 0.94, 0.88], 'p-wheels': [49.838, 1.42, 1.36], 'p-wind': [51.398, 1.46, 1.4], 'p-wipers': [52.998, 1.17, 1.11] }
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
  var ringing = null, busyCar = null;
  function hush() { if (busyCar) { try { busyCar.stop(); } catch (e) { /* it is over */ } busyCar = null; } }
  function clip(name) {
    var g = WHERE[name], c = CLIPS[g][name], asked = Date.now();
    if (ringing && /^(pickup|hangup)$/.test(name)) { try { ringing.stop(); } catch (e) { /* it is over */ } ringing = null; }
    load(g).then(function (b) { if (!b || !on || Date.now() - asked > 400) return; var s = box.c.createBufferSource(); s.buffer = b; s.connect(box.out); s.start(0, c[0], c[1]); if (name === 'ring') ringing = s; if (/^p-(bags|fuel|food)$/.test(name)) { hush(); busyCar = s; } });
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
  var painted = 0; // every stroke of paint is the next note
  var cup = 0; // how much medicine is in the cup, 0 to 5
  function seen(f) { var g = function () { return true; }; g.see = f; return g; } // keeps how it looked before
  function beam() { var l = find('.zoom-stuff > path:nth-of-type(2)'); return l ? l.getAttribute('d') : ''; } // the bar of the balance
  function apple(i) { var a = find('[data-apple="' + i + '"]'); return a ? a.getAttribute('aria-label') : ''; }
  function scaled(before) { var b = beam(); return b === before ? 'tApple' : b.indexOf('L880 190') >= 0 ? 'tLevel' : 'tTip'; }
  function onScale() { var l = find('.zoom-stuff[data-scale]'); return l ? l.getAttribute('data-scale') : ''; }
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
    ['[data-put]', function (e, was) { return scaled(was.seen); }, seen(beam)], // the balance tips, or is level again
    ['[data-give], [data-back-coin]', function (e, was) { return /coin$/.test(was.name) ? 'tCoin' : /^Take one back/.test(was.name) && find('[aria-label$=" a coin"]') ? 'tCoinBack' : 'tHand'; }, changed], // cookies don't sound like coins
    
    ['[data-line]', function () { return 'tLine' + Math.max(1, Math.min(4, root.document.querySelectorAll('.story-stage [data-line][aria-pressed=true]').length)); }, newly], // every next child is one tone higher
    ['[data-book]', 'tBook'], ['[data-page]', 'tPage'], ['[data-turn-over]', 'tFlip'], ['[data-card]', 'tPin'],
    ['[data-pen=wipe]', 'tWipe', sees(count('.board-ink > *'))],
    // --- Doctor: rooms and toys
    ['[data-tap=ambulance]', 'siren'], ['[data-tap=skeleton]', 'bones'], ['[data-tap=door]', 'door', function (e, was) { return !find('.gt') || flipped(e, was); }],
    ['[data-part]', function () { var e = find('[data-part][aria-pressed="true"]'), side = root.document.querySelector('.story-side'); return e && /hurts|worried/.test(e.getAttribute('aria-label')) ? 'ouch' : /tickles/.test(side ? side.textContent : '') ? 'tickle' : 'feelgood'; }, function (e) { return !find('[data-note][aria-pressed="true"]') && find('[data-part][aria-pressed="true"]'); }],
    ['[data-hear=teddy]', 'fluff'], ['[data-hear=grandma], [data-tool=heart]', 'heartbeat'], ['[data-hear=clock]', 'clock'], ['[data-tool=eyes]', 'torch', newly], ['[data-tool=heat]', 'thermo', newly],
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
    ['[data-baby]', 'd-baby'], ['[data-stop]', function (e) { return e.dataset.stop === '3' ? 'd-baby' : 'dial'; }, newly], ['[data-week]', 'week', weekMoved], ['[data-switch]', 'switch', changed], ['[data-power=look]', 'power', changed],
    // --- Pilot: cockpit
    ['[data-tap=belts]', 'p-belts', turned('has-belts')], ['[data-tap=wipers]', 'p-wipers', turned('has-wipers')], ['[data-tap=lights]', 'p-switch', flipped], ['[data-tap=gear]', 'p-wheels', flipped], ['[data-tap=radio]', 'radio', flipped],
    // --- Pilot: hangar
    ['[data-tap=torch]', 'p-torch', function (e, was) { return /has-torch/.test(was.look) !== /has-torch/.test(look_()); }], ['[data-tap=find]', 'p-found', turned('has-lens')],
    ['[data-tap=set]', function (e, was) { return was.seen.replace(/ ?is-(checked|low|good)/g, '') !== tires(e).replace(/ ?is-(checked|low|good)/g, '') || (/is-low/.test(was.cls) && !/is-low/.test(e.getAttribute('class'))) ? 'p-air' : 'p-gauge'; }, sees(tires)],
    ['[data-tap=fan]', 'p-fan', sees(style('.hg-fan'))], ['[data-tap=part]', 'p-part', sees(classes('.hg-part'))], ['[data-tap=sign]', 'p-sign', flipped],
    ['[data-fun^=part-]', function () { return 'p-paint' + (1 + painted++ % 4); }, sees(colors)], ['[data-fun^=theme-]', 'p-spray', sees(colors)],
    // --- Pilot: gate and outside
    ['[data-tap=load]', 'p-suitcase', sees(style('.gt-load'))], ['[data-tap=later], .gt [data-tap=back]', 'p-suitcase-off', sees(style('.gt-load'))],
    ['[data-lost-hint]', 'pop'], ['[data-lost]', 'p-lost', function (e, was) { return !/is-got/.test(was.cls) && /is-got/.test(e.getAttribute('class')); }],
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
  doc.addEventListener('pointerup', function (e) { var a = onScale(), b = beam(); if (a) setTimeout(function () { if (onScale() !== a && !e.target.closest('[data-put], [data-reset]')) play(scaled(b)); }, 0); }, true);
  ['pointerup', 'pointercancel'].forEach(function (n) { doc.addEventListener(n, function () {
    if (stop !== null) { var was = stop; stop = null; setTimeout(function () { var s = stopNow(); if (s !== null && s !== was) play(s === '3' ? 'd-baby' : 'dial'); }, 40); }
    if (slid) { var mine = slid; setTimeout(function () { clearInterval(mine); if (slid === mine) slid = 0; }, 900); } // the knob still rolls to its week
  }, true); });

  // ---- what the game answers: a job is finished, a try didn't fit, a passenger comes and goes ----
  // Pilot: the plane shakes. One short sound for each time it starts, never a loop
  var shook = 0, call = '';
  function working() { return Boolean(root.document.querySelector('.cq-screen [data-done]')); }
  function rough(rest) { if (!working()) return; if (Date.now() - shook > rest) { shook = Date.now(); later('turbulence'); } }
  var CUE = { lights: 'p-blink', covers: 'p-cover', flaps: 'p-flapdown', up: 'p-flapup', door: 'p-knock', tail: 'p-tail', yes: 'p-check', no: 'p-nope' };
  // Pilot: what one changed class means. was = the classes before
  function plane(e, was) {
    function starts(q, c) { return e.matches(q) && e.classList.contains(c) && (' ' + was + ' ').indexOf(' ' + c + ' ') < 0; }
    if (e.matches('svg.ck')) {
      var c = e.classList, now = !c.contains('is-calling') ? '' : c.contains('at-ring') ? 'ring' : c.contains('at-room') || /calls-/.test(e.getAttribute('class')) ? 'talk' : c.contains('is-high') ? 'high' : c.contains('is-around') ? 'around' : c.contains('at-sky') ? 'bumpy' : '';
      if (now !== call) {
        var old = call; call = now;
        if (now === 'ring') play('ring'); else if (now === 'talk') { play('pickup'); if (c.contains('calls-amira')) rough(2600); } // her plane shakes
        else if (now === 'bumpy') rough(2600); else if (now === 'high' && working()) later('engineup', 900); else if (now === 'around' && working()) later('p-past-cloud', 900);
        else if (old === 'ring' || old === 'talk') play('hangup');
      }
      if (working() && /(^| )is-dry( |$)/.test(was) && !c.contains('is-dry')) later('rain');
      if (working() && starts('svg.ck', 'blink-off')) play('p-belts');
      if (starts('svg.ck', 'is-wrong')) rough(2600); // turned the wrong way
    }
    if (starts('.mp-plane', 'is-rough')) rough(8000); // a plane on the map is inside the storm
    if (starts('svg.ck', 'is-bump')) play('p-landing');
    if (e.matches('svg.hg')) { Object.keys(CUE).forEach(function (k) { if (starts('svg.hg', 'cue-' + k)) play(CUE[k]); }); if (starts('svg.hg', 'has-paper')) play('pop'); } // the checklist
    if (starts('.tl-tool', 'is-done')) play('p-tool');
    if (starts('.fun, .fun *', 'is-all') && !find('.mp-plane')) later('cheer', 500); // every tool is back
    if (starts('.ld-car', 'is-here')) play({ 'do-bags': 'p-car1', 'do-fuel': 'p-car2', 'do-food': 'p-car3' }[e.dataset.fun] || 'p-walk'); // it rolls in
    if (starts('.ld-car', 'is-gone')) hush(); // it drives away, so its work can't be heard any more
    if (starts('svg.gt', 'quest-done')) later('done', 300);
    if (starts('.gt-who', 'is-gone')) play('p-boarding'); // each passenger goes through the door
    if (starts('.gt-flap', 'is-flip')) play('p-flip');
    if (starts('svg.hg', 'is-put')) play('p-bulb');
  }
  // Pilot: the lever for the flaps, only when it really moves
  var knob = null;
  function flapsAt() { var k = find('.hg-knob'); return k ? k.getAttribute('transform') || '' : null; }
  function flaps() { var n = flapsAt(); if (knob !== null && n !== null && n !== knob) { knob = n; play('p-flaps'); } }
  var ready = null, ended = false, was_ = '', nice = 0, words = '';
  // words of the helper that go with something the child sees
  var SAID = [[/The wind pushes us/, function () { rough(2600); }], [/We’re past it|last big cloud/, 'p-past-cloud'], [/Not yet\. First do number/, ''], [/Here comes the rope/, 'rope'], [/is safe inside\./, 'done'], [/We landed! Dr|We’re on the roof/, 'touchdown'], [/You saved them both!/, 'cheer'], [/No, not there!/, '']];
  function look(list) {
    list.forEach(function (m) {
      if (m.type === 'attributes') { if (/shake-off|is-no\b/.test(m.target.getAttribute('class') || '') && !/shake-off|is-no\b/.test(m.oldValue || '')) no();
        if (m.attributeName === 'class') plane(m.target, m.oldValue || '');
        return; }
      m.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        function got(q) { return n.matches(q) || n.querySelector(q); }
        if (got('.fun-window') && n.closest('.is-stormy')) play('p-storm'); // the window opens: a storm
        if (got('.drive-in') && find('.rain')) play('d-ambulance');
        if (got('.shake-off, .is-no')) no();
        if (n.closest('.drops') && got('.drop') && !m.removedNodes.length) play('tWater'); // the can begins to pour
        var cards = n.closest('.zoom-stuff > .cards'); if (cards) { var k = cards.querySelectorAll('text').length; if (grown.has(cards) && k > grown.get(cards)) play('tGrow'); grown.set(cards, k); } // the plant grew
        if (got('.mp-pop')) setTimeout(function () { var t = find('.fun-note text'), who = find('.mp-pop text'); play(t && who && /Thank you, Captain/.test(t.textContent) && t.textContent.indexOf(who.textContent) >= 0 ? 'cheer' : 'pop'); }, 30);
      });
    });
    var d = doc.querySelector('.cq-screen [data-done]'), yes = d ? !(d.disabled || d.getAttribute('aria-disabled') === 'true') : null;
    var side = doc.querySelector('.cq-screen .story-side'), text = side ? side.textContent : '';
    if (text !== words) { SAID.forEach(function (s) { if (s[0].test(text) && !s[0].test(words)) { if (typeof s[1] === 'function') s[1](); else if (s[1]) play(s[1]); else no(); } }); words = text; }
    // It is right: a sound every time, in whatever order the child got there. 
    var how = d ? d.getAttribute('data-done') : ''; // 'sad' = somebody is not happy with it, 'all' = everything is finished
    if (yes && how !== 'sad' && (ready === false || (ready && how !== was_ && (how === 'all' || was_ === 'sad')))) success('done');
    ready = yes; was_ = how;
    var end = Boolean(doc.querySelector('.story-pages')); if (end && !ended) later('end', 200); ended = end;
    fetchAll(); button();
  }
  function right() { var d = doc.querySelector('.cq-screen [data-done]'); return d && d.getAttribute('data-done') !== 'sad' && !(d.disabled || d.getAttribute('aria-disabled') === 'true'); }
  function success(name) { clearTimeout(nice); nice = setTimeout(function () { if (right()) play(name); }, Math.max(260, Math.min(1400, busyUntil - Date.now() + 60))); }
  function no() { if (Date.now() - wrong > 600) { wrong = Date.now(); play(find('.tl-tool.is-no') ? 'p-nope' : 'miss'); } }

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
