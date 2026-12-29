// Career Quest: the sounds for all four jobs (Teacher, Doctor, Pilot, Chef).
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
    shared: { cheer: [0.1, 0.8, 0.74], click: [1.044, 0.09, 0.03], done: [1.278, 0.8, 0.74], door: [2.222, 0.38, 0.32], end: [2.739, 0.93, 0.87], enginedown: [3.811, 1.6, 1.54], engineup: [5.552, 1.62, 1.56], hangup: [7.313, 0.44, 0.38], heartbeat: [7.893, 1.9, 1.84], helicopter: [9.933, 1.68, 1.62], injection: [11.748, 0.13, 0.07], miss: [12.015, 1.07, 0.6], oops: [13.221, 0.64, 0.58], pickup: [14.004, 0.4, 0.34], pop: [14.544, 0.14, 0.08], radio: [14.826, 0.67, 0.61], rain: [15.639, 1.59, 1.53], ring: [17.372, 1.28, 1.22], siren: [18.796, 2.66, 2.6], turbulence: [21.601, 1.79, 1.73] },
    teacher: { tApple: [0.1, 0.32, 0.26], tBook: [0.565, 0.83, 0.77], tCoin: [1.535, 0.29, 0.23], tCoinBack: [1.968, 0.2, 0.14], tColor: [2.306, 1.16, 1.1], tCut: [3.61, 0.55, 0.49], tDraw: [4.299, 0.64, 0.58], tFlip: [5.083, 0.45, 0.39], tGlobe: [5.676, 1.36, 1.3], tGrow: [7.177, 0.72, 0.66], tHand: [8.042, 0.44, 0.38], tLevel: [8.623, 0.8, 0.74], tLine1: [9.567, 0.46, 0.4], tLine2: [10.162, 0.42, 0.36], tLine3: [10.717, 0.39, 0.33], tLine4: [11.246, 0.35, 0.29], tMarker: [11.736, 0.4, 0.34], tPage: [12.275, 0.83, 0.77], tPin: [13.245, 0.22, 0.16], tPlate: [13.603, 0.41, 0.35], tTip: [14.148, 0.58, 0.52], tWater: [14.866, 1.2, 1.14], tWipe: [16.21, 0.72, 0.66] },
    doctor: { bead: [0.1, 0.57, 0.51], blow: [0.808, 0.91, 0.85], bones: [1.861, 1.36, 1.3], bottle: [3.362, 0.32, 0.26], breathe: [3.819, 1.1, 1.04], bubble: [5.059, 0.16, 0.1], cast: [5.36, 0.58, 0.52], clock: [6.076, 2.09, 2.03], cloth: [8.308, 0.66, 0.6], cotton: [9.106, 0.6, 0.54], crab: [9.847, 0.42, 0.36], 'd-ambulance': [10.411, 2.66, 2.6], 'd-arrive': [13.215, 3.92, 3.86], 'd-baby': [17.273, 1.85, 1.79], dial: [19.267, 0.17, 0.11], feed: [19.578, 0.34, 0.28], feelgood: [20.059, 0.8, 0.74], fingers: [21.003, 0.71, 0.65], fluff: [21.851, 0.55, 0.49], found: [22.545, 0.8, 0.74], knot: [23.489, 0.66, 0.6], label: [24.287, 0.26, 0.2], machine: [24.684, 1.24, 1.18], magnet: [26.065, 0.18, 0.12], mask: [26.387, 0.61, 0.55], ouch: [27.137, 1.36, 1.3], plaster: [28.634, 0.39, 0.33], pour: [29.163, 1.05, 0.99], pourback: [30.357, 1.05, 0.99], power: [31.55, 1.08, 1.02], roll: [32.769, 0.84, 0.78], rope: [33.744, 0.9, 0.84], sticker: [34.786, 0.59, 0.53], 'switch': [35.517, 0.28, 0.22], thermo: [35.937, 1.04, 0.98], tickle: [37.115, 0.43, 0.37], torch: [37.69, 0.37, 0.31], touchdown: [38.198, 0.56, 0.5], water: [38.9, 1.2, 1.14], week: [40.244, 0.47, 0.41], wrap: [40.852, 0.63, 0.57], write: [41.621, 0.82, 0.76] },
    pilot: { 'p-air': [0.1, 0.85, 0.79], 'p-bags': [1.087, 3.11, 3.05], 'p-belts': [4.333, 1.11, 1.05], 'p-blink': [5.586, 1.09, 1.03], 'p-boarding': [6.82, 1.43, 1.37], 'p-bulb': [8.391, 0.7, 0.64], 'p-car1': [9.229, 1.11, 1.05], 'p-car2': [10.476, 1.21, 1.15], 'p-car3': [11.825, 1.06, 1.0], 'p-check': [13.025, 0.29, 0.23], 'p-cover': [13.455, 1.3, 1.24], 'p-fan': [14.895, 1.11, 1.05], 'p-flaps': [16.142, 0.88, 0.82], 'p-flip': [17.16, 0.59, 0.53], 'p-food': [17.887, 0.96, 0.9], 'p-found': [18.99, 0.8, 0.74], 'p-fuel': [19.933, 2.74, 2.68], 'p-gauge': [22.818, 0.21, 0.15], 'p-knock': [23.17, 0.5, 0.44], 'p-landing': [23.809, 3.06, 3.0], 'p-lost': [27.013, 0.67, 0.61], 'p-marshal': [27.821, 0.49, 0.43], 'p-nope': [28.446, 1.36, 1.3], 'p-paint1': [29.943, 0.78, 0.72], 'p-paint2': [30.865, 0.78, 0.72], 'p-paint3': [31.787, 0.78, 0.72], 'p-paint4': [32.709, 0.78, 0.72], 'p-part': [33.63, 0.79, 0.73], 'p-past-cloud': [34.561, 0.41, 0.35], 'p-photo': [35.114, 0.86, 0.8], 'p-sign': [36.117, 1.26, 1.2], 'p-spray': [37.518, 0.78, 0.72], 'p-steer': [38.44, 1.66, 1.6], 'p-sticker': [40.244, 0.51, 0.45], 'p-storm': [40.893, 1.62, 1.56], 'p-suitcase': [42.658, 0.61, 0.55], 'p-suitcase-off': [43.403, 0.49, 0.43], 'p-switch': [44.036, 0.09, 0.03], 'p-tool': [44.271, 0.23, 0.17], 'p-torch': [44.638, 0.3, 0.24], 'p-walk': [45.079, 0.91, 0.85], 'p-wheels': [46.132, 0.85, 0.79], 'p-wind': [47.124, 1.39, 1.33], 'p-wipers': [48.658, 1.08, 1.02] },
    chef: { 'c-low': [0.100, 5.00, 4.94], 'c-high': [5.230, 5.00, 4.94], 'c-stir': [10.360, 1.80, 1.74], 'c-oven': [12.290, 0.74, 0.68], 'c-timer': [13.160, 1.34, 1.28], 'c-bell': [14.630, 2.00, 1.94], 'c-top': [16.760, 0.30, 0.24], 'c-water': [17.190, 2.00, 1.94], 'c-cut': [19.320, 0.42, 0.36], 'c-drop': [19.870, 0.58, 0.52], 'c-put': [20.576, 0.40, 0.34], 'c-pan': [21.101, 3.20, 3.14], 'c-plate': [24.426, 1.70, 1.64], 'c-pour': [26.251, 5.00, 4.94], 'c-tick': [31.381, 6.60, 6.54], 'c-write': [38.111, 0.62, 0.56], 'c-label': [38.861, 0.36, 0.30], 'c-right': [39.351, 0.83, 0.77], 'c-job': [40.307, 0.27, 0.21], 'c-sauce': [40.711, 0.64, 0.58], 'c-veg': [41.481, 0.35, 0.29], 'c-secret': [41.964, 2.60, 2.54], 'c-drive': [44.694, 4.95, 4.89], 'c-paint': [49.778, 2.90, 2.84], 'c-row': [52.808, 0.88, 0.82], 'c-pound': [53.819, 0.50, 0.44], 'c-scrape': [54.449, 0.80, 0.74], 'c-sprinkle': [55.379, 0.70, 0.64], 'c-scoop': [56.209, 0.50, 0.44], 'c-stretch': [56.839, 1.09, 1.03], 'c-roll': [58.062, 1.39, 1.33], 'c-balloon': [59.584, 1.18, 1.12], 'c-chop': [60.895, 0.29, 0.23], 'c-cream': [61.317, 1.80, 1.74], 'c-blend': [63.247, 2.30, 2.24], 'c-ride': [65.677, 2.80, 2.74], 'c-clack': [68.607, 0.31, 0.25], 'c-fold': [69.044, 0.50, 0.44], 'c-dust': [69.674, 1.60, 1.54], 'c-milk': [71.404, 2.00, 1.94], 'c-rollup': [73.534, 0.90, 0.84], 'c-ball': [74.564, 0.45, 0.39], 'c-nuts': [75.144, 0.70, 0.64] }
  };
  var WHERE = {}; Object.keys(CLIPS).forEach(function (g) { Object.keys(CLIPS[g]).forEach(function (n) { WHERE[n] = g; }); });
  function load(g) {
    return files[g] = files[g] || root.fetch(FOLDER + 'career-' + g + '.mp3').then(function (r) { if (!r.ok) throw Error(g); return r.arrayBuffer(); }).then(function (d) { return new Promise(function (yes, no) { box.c.decodeAudioData(d, yes, no); }); }).catch(function () { setTimeout(function () { delete files[g]; }, 15000); return null; }); // no internet: try again later
  }
  // The files are fetched after the first tap: the shared one, and the one for the job that is open
  function fetchAll() {
    if (!box) return; load('shared'); var q = root.document.querySelector('.cq-screen'), t = q ? q.textContent : '';
    if (/Ms\. Hannah/.test(t)) load('teacher'); if (/Dr\. Samira/.test(t)) load('doctor'); if (/Captain Eva/.test(t)) load('pilot'); if (/Chef Marco/.test(t)) load('chef');
  }
  var ringing = null, busyCar = null, cooking = null;
  function calmDown() { if (!cooking) return; var k = cooking, t = box.c.currentTime; cooking = null; try { k.g.gain.setValueAtTime(1, t); k.g.gain.linearRampToValueAtTime(0, t + .06); k.s.stop(t + .07); } catch (e) { /* it is over */ } } // Chef: a new sound ends the old one, so two never play together
  // Chef: a soft sound in the background for as long as something cooks. what() says which one, or '' when the flame is off or the picture is gone.
  // The clip is played again and again, and each time it melts into the next one, so there is no gap
  var BEHIND = { 'c-low': .55, 'c-high': .42, 'c-pan': .5, 'c-pour': .55, 'c-tick': .8, 'c-drive': .32, 'c-cream': .9, 'c-ride': .8, 'c-milk': .8, 'c-paint': .9 }, MELT = 1, bed = null, bedTimer = null;
  function behind(what) { bedTimer = bedTimer || setInterval(simmer, 120); behind.what = what; simmer(); }
  function fade(b, secs) { var t = box.c.currentTime; b.live.forEach(function (l) { try { l.g.gain.cancelScheduledValues(t); l.g.gain.setTargetAtTime(0, t, secs / 3); l.s.stop(t + secs * 1.6); } catch (e) { /* it is over */ } }); }
  function simmer() {
    var n = '', c; try { n = on && !root.document.hidden && behind.what && behind.what() || ''; } catch (e) { n = ''; }
    if (!n && !bed) { if (!behind.what || !behind.what()) { clearInterval(bedTimer); bedTimer = null; } return; }
    if (bed && bed.name !== n) { fade(bed, /pour|tick|drive|paint|row|cream|ride|milk/.test(bed.name) ? .1 : .25); bed = null; } if (!n || !wake()) return;
    if (!bed) bed = { name: n, live: [], next: 0 }; var mine = bed; box.out.gain.value = level(); if (mine.waits) return; c = CLIPS.chef[n];
    if (box.c.currentTime < mine.next - .3) return; mine.waits = true;
    load('chef').then(function (b) { mine.waits = false; if (!b || bed !== mine) return;
      var t = Math.max(box.c.currentTime + .02, mine.next), s = box.c.createBufferSource(), g = box.c.createGain(), end = t + c[1]; s.buffer = b; s.connect(g); g.connect(box.out);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(BEHIND[n], t + (mine.next ? .7 : .15)); // the clip gets quiet at its end by itself
      s.start(t, c[0], c[1]); mine.live = mine.live.slice(-1).concat({ s: s, g: g }); mine.next = end - MELT; });
  }
  // Chef, ice cream trip: quiet music for as long as the child is in a country. what() says which country, or '' when the child is gone.
  // Each piece is its own small file (career-italy.mp3 and so on). It gets quieter while a voice reads
  var MUSIC = .3, band = null, bandTimer = null;
  function tune(what) { tune.what = what; bandTimer = bandTimer || setInterval(playTune, 250); playTune(); }
  function playTune() {
    var n = '', b = band; try { n = on && !root.document.hidden && tune.what && tune.what() || ''; } catch (e) { n = ''; }
    if (b && b.name !== n) { band = null; if (b.s) { var t = box.c.currentTime; b.g.gain.cancelScheduledValues(t); b.g.gain.setTargetAtTime(0, t, .2); b.s.stop(t + 1.2); } }
    if (!n) { if (!tune.what || !tune.what.stays || !tune.what.stays()) { clearInterval(bandTimer); bandTimer = null; } return; }
    if (!wake()) return; if (band) { if (band.s) band.g.gain.setTargetAtTime(MUSIC * level(), box.c.currentTime, .3); return; }
    var mine = band = { name: n }; load(n).then(function (d) {
      if (band !== mine) return; if (!d) { setTimeout(function () { if (band === mine) band = null; }, 16000); return; }
      mine.s = box.c.createBufferSource(); mine.g = box.c.createGain(); mine.s.buffer = d; mine.s.loop = true; mine.g.gain.value = 0; mine.s.connect(mine.g); mine.g.connect(box.c.destination); mine.s.start(); mine.g.gain.setTargetAtTime(MUSIC * level(), box.c.currentTime, .5); });
  }
  function hush() { if (busyCar) { try { busyCar.stop(); } catch (e) { /* it is over */ } busyCar = null; } }
  function clip(name) {
    var g = WHERE[name], c = CLIPS[g][name], asked = Date.now();
    if (ringing && /^(pickup|hangup)$/.test(name)) { try { ringing.stop(); } catch (e) { /* it is over */ } ringing = null; }
    load(g).then(function (b) { if (!b || !on || Date.now() - asked > 400) return; var s = box.c.createBufferSource(); s.buffer = b; calmDown(); if (g === 'chef') { var own = box.c.createGain(); s.connect(own); own.connect(box.out); cooking = { s: s, g: own }; busyUntil = Date.now() + Math.min(1.4, c[1]) * 1000; } else s.connect(box.out); s.start(0, c[0], c[1]); if (name === 'ring') ringing = s; if (/^p-(bags|fuel|food|steer|landing)$/.test(name)) { hush(); busyCar = s; } });
  }

  var heard = [];
  // One sound at a time. The same sound can't start again before it is over, so fast tapping stays calm.
  // anew = start it from the beginning, even if it is still playing
  function play(name, anew) {
    var s = WHERE[name] && CLIPS[WHERE[name]][name], now = Date.now(); if (!on || !s || root.document.hidden || !wake()) return false;
    if (!anew && last[name] && now - last[name] < Math.max(110, s[2] * 800)) return false;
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
  function scaled() { return right() ? '' : 'tApple'; } // level again: only the happy sound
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
    ['[data-part]', function () { var e = find('[data-part][aria-pressed="true"]'); return e && /hurts|worried/.test(e.getAttribute('aria-label')) ? 'ouch' : 'feelgood'; }, function (e) { return !find('[data-note][aria-pressed="true"]') && find('[data-part][aria-pressed="true"]'); }],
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

  // Pilot: the wheel that steers the plane. It must really turn
  var steer = null;
  function wheelAt() { var y = find('.ck-yoke'); return y ? y.getAttribute('transform') || '' : ''; }
  doc.addEventListener('pointerdown', function (e) { steer = game(e) && e.target.closest('[data-yoke], [data-tap=yoke]') ? [e.clientX, e.clientY, wheelAt()] : null; }, true);
  doc.addEventListener('pointermove', function (e) { if (!steer || Math.hypot(e.clientX - steer[0], e.clientY - steer[1]) < 12) return; var s = [e.clientX, e.clientY, wheelAt()]; if (s[2] !== steer[2]) { steer = s; play('p-steer'); } }, true);
  ['pointerup', 'pointercancel'].forEach(function (n) { doc.addEventListener(n, function () { steer = null; }, true); });
  doc.addEventListener('keydown', function (e) { if (!game(e) || !/^Arrow/.test(e.key) || !e.target.closest('[data-yoke], [data-tap=yoke]')) return; var was = wheelAt(); setTimeout(function () { if (wheelAt() !== was) play('p-steer'); }, 160); }, true);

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
  var CUE = { lights: 'p-blink', covers: 'p-cover', flaps: 'p-flaps', up: 'p-flaps', door: 'p-knock', tail: 'p-flaps', yes: 'p-check', no: 'p-nope' };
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
        if (got('.drive-in') && find('.rain')) play(find('.come-out') ? 'd-arrive' : 'd-ambulance');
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
  function success(name) { clearTimeout(nice); nice = setTimeout(function () { if (right() && !(name === 'done' && find('[data-pot]'))) play(name); }, Math.max(260, Math.min(find('svg.ck.is-bump') ? 3600 : 1400, busyUntil - Date.now() + 60))); }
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

  root.CareerSounds = { play: play, behind: behind, tune: tune, playing: function () { return band && band.s ? band.name : ''; }, calm: calmDown, later: later, names: Object.keys(WHERE), heard: heard, isOn: function () { return on; } };
})(window);
