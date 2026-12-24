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
    if (box && !box.ready) { box.ready = true; FILES.forEach(load); }
    return box;
  }
  function level() { // the same volume setting as the other games
    var v = 1; try { var n = JSON.parse(root.localStorage.getItem('kidventure-volume') || '{}').sounds; if (n >= 0 && n <= 1) v = +n; } catch (e) { /* nothing saved */ }
    return v * (root.speechSynthesis && root.speechSynthesis.speaking ? .3 : 1); // quieter while "Read to me" talks
  }
  // The recorded sounds are fetched after the first tap, so they are ready when they are needed
  var FILES = ['rustle-2', 'rustle-4', 'hop', 'stack', 'splash', 'reveal', 'slide', 'ladder-1', 'honk', 'beep', 'miss-1', 'score', 'cheer', 'winner-1', 'crackle'];
  function load(name) {
    return files[name] = files[name] || root.fetch(FOLDER + name + '.mp3').then(function (r) { if (!r.ok) throw Error(name); return r.arrayBuffer(); }).then(function (d) { return new Promise(function (yes, no) { box.c.decodeAudioData(d, yes, no); }); }).catch(function () { delete files[name]; return null; });
  }
  function file(name, loud) {
    var asked = Date.now(); load(name).then(function (b) { if (!b || !on || Date.now() - asked > 400) return; var s = box.c.createBufferSource(), g = box.c.createGain(); s.buffer = b; g.gain.value = loud; s.connect(g); g.connect(box.out); s.start(); });
  }
  // one tone: from, to (how high), when, how long, how loud, wave
  function tone(a, b, at, long, loud, wave) {
    var c = box.c, t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = wave || 'sine'; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + long);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(loud, t + Math.min(.02, long / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + long);
    o.connect(g); g.connect(box.out); o.start(t); o.stop(t + long + .02);
  }
  // air: wind, water, spray. kind: lowpass, bandpass, highpass
  function air(kind, a, b, at, long, loud) {
    var c = box.c, t = c.currentTime + at, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    if (!box.noise) { box.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); var d = box.noise.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    s.buffer = box.noise; s.loop = true; f.type = kind; f.Q.value = kind === 'bandpass' ? 1.4 : .5; f.frequency.setValueAtTime(a, t); f.frequency.exponentialRampToValueAtTime(b, t + long);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(loud, t + long * .3); g.gain.exponentialRampToValueAtTime(.0001, t + long);
    s.connect(f); f.connect(g); g.connect(box.out); s.start(t, Math.random()); s.stop(t + long + .02);
  }
  function times(n, f) { for (var i = 0; i < n; i++) f(i); }

  // name: [what it does, seconds it lasts]
  var SOUNDS = {
    // recorded, from the sounds folder
    paper: [function () { file('rustle-2', .5); }, .4], cloth: [function () { file('rustle-4', .5); }, .4], drop: [function () { file('hop', .45); }, .25],
    stamp: [function () { file('stack', .55); }, .3], splash: [function () { file('splash', .4); }, .9], reveal: [function () { file('reveal', .55); }, .2], whoosh: [function () { file('slide', .3); }, .5],
    bones: [function () { file('ladder-1', .4); }, .3], honk: [function () { file('honk', .25); }, .5], beep: [function () { file('beep', .25); }, .2], miss: [function () { file('miss-1', .35); }, .6],
    done: [function () { file('score', .5); }, .35], cheer: [function () { file('cheer', .5); }, .6], end: [function () { file('winner-1', .5); }, 1], radio: [function () { file('crackle', .35); }, 1.2],
    // made here
    click: [function () { air('highpass', 2500, 1800, 0, .03, .16); tone(320, 190, 0, .05, .1, 'triangle'); }, .06],
    pop: [function () { tone(360, 880, 0, .09, .2); }, .1],
    coin: [function () { tone(988, 988, 0, .1, .1, 'triangle'); tone(1319, 1319, .08, .34, .1, 'triangle'); }, .4],
    scribble: [function () { times(3, function (i) { air('bandpass', 1700 + i * 250, 2600, i * .11, .1, .2); }); }, .35],
    cut: [function () { air('highpass', 3200, 1500, 0, .13, .13); tone(210, 120, .1, .07, .16, 'triangle'); }, .2],
    water: [function () { times(9, function (i) { tone(430 + i * 47 % 210, 760 + i * 71 % 300, i * .085, .08, .06); }); air('bandpass', 900, 1300, 0, .85, .05); }, .9],
    heart: [function () { times(3, function (i) { tone(74, 46, i * .82, .16, .6); tone(60, 40, i * .82 + .23, .2, .45); }); }, 2.5],
    clock: [function () { times(6, function (i) { tone(i % 2 ? 1150 : 1500, i % 2 ? 900 : 1200, i * .38, .03, .11, 'triangle'); }); }, 2.2],
    blow: [function () { air('bandpass', 480, 900, 0, 1.1, .11); }, 1.1],
    chopper: [function () { times(16, function (i) { air('lowpass', 420, 160, i * .1, .09, .28 * Math.min(1, (17 - i) / 8)); }); }, 1.6],
    siren: [function () { times(2, function (i) { tone(620, 830, i * .7, .36, .05, 'triangle'); tone(830, 620, i * .7 + .34, .36, .05, 'triangle'); }); }, 1.4],
    belts: [function () { tone(784, 784, 0, .5, .13); tone(587, 587, .32, .75, .13); }, 1],
    wipers: [function () { times(2, function (i) { air('bandpass', 700, 1500, i * .55, .28, .13); air('bandpass', 1400, 650, i * .55 + .28, .26, .1); }); }, 1.1],
    faster: [function () { air('lowpass', 170, 720, 0, 1.3, .3); tone(82, 165, 0, 1.3, .07, 'sawtooth'); }, 1.3],
    slower: [function () { air('lowpass', 680, 150, 0, 1.2, .26); tone(160, 78, 0, 1.2, .06, 'sawtooth'); }, 1.2],
    motor: [function () { tone(118, 150, 0, .7, .06, 'sawtooth'); air('lowpass', 380, 300, 0, .7, .12); tone(120, 70, .7, .12, .2, 'triangle'); }, .85],
    ring: [function () { times(2, function (i) { tone(740, 740, i * .5, .15, .08, 'triangle'); tone(932, 932, i * .5 + .15, .2, .08, 'triangle'); }); }, .9],
    hiss: [function () { air('highpass', 3400, 5200, 0, .4, .1); }, .4],
    spray: [function () { air('highpass', 2300, 3600, 0, .42, .12); }, .45],
    photo: [function () { air('highpass', 2600, 1500, 0, .04, .3); air('highpass', 1700, 2900, .1, .06, .24); }, .18],
    wind: [function () { air('bandpass', 300, 780, 0, .8, .22); air('bandpass', 760, 280, .75, .9, .18); }, 1.6],
    landing: [function () { air('highpass', 2600, 1400, 0, .22, .13); tone(95, 48, .04, .25, .45); air('lowpass', 620, 130, .15, 1.5, .26); }, 1.6]
  };

  var heard = [];
  // One sound at a time. The same sound can't start again before it is over, so fast tapping stays calm.
  function play(name) {
    var s = SOUNDS[name], now = Date.now(); if (!on || !s || root.document.hidden || !wake()) return false;
    if (last[name] && now - last[name] < Math.max(110, s[1] * 800)) return false;
    last[name] = now; busyUntil = now + s[1] * 1000; box.out.gain.value = level(); heard.push(name); if (heard.length > 200) heard.shift();
    try { s[0](); } catch (e) { /* a sound must never stop the game */ } return true;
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
  var RULES = [
    // --- Teacher
    ['[data-thing=globe], [data-tap=globe]', 'whoosh'],
    ['[data-colour]', 'scribble', function (e, was) { return !/is-coloured/.test(was.cls) && find('[data-colour="' + e.dataset.colour + '"].is-coloured'); }],
    ['[data-cut]', 'cut', function (e, was) { return !/Start again/.test(was.name); }], ['[data-take]', 'drop'], ['[data-give]', 'coin', function (e, was) { return was.html !== now(); }], ['[data-show]', 'reveal'],
    ['[data-idea], [data-line]', 'pop', newly], ['[data-page], [data-card], [data-book]', 'paper'], ['[data-turn-over]', 'reveal'], ['[data-pen=wipe]', 'cloth'],
    // --- Doctor
    ['[data-tap=ambulance]', 'siren'], ['[data-tap=skeleton]', 'bones'],
    ['[data-hear=grandma], [data-tool=heart]', 'heart'], ['[data-hear=clock]', 'clock'], ['[data-tool=eyes]', 'click'], ['[data-tool=heat]', 'beep'],
    ['[data-tool=cotton], [data-step=cotton], [data-step=cloth], [data-step=knot], [data-step=soft], [data-step=hard], [data-step=roll], [data-step=mask]', 'cloth', once], ['[data-tool=plaster], [data-step=plaster], [data-sticker], [data-note]', 'stamp', once],
    ['[data-step=water]', 'water', once], ['[data-step=power]', 'motor', once], ['[data-step=air]', 'blow', once],
    ['g[data-spot], g[data-look]', 'reveal', function (e, was) { var n = was.key && find(was.key); return n && n.getAttribute('aria-label') !== was.name; }], // found the place that is different
    ['[data-wand]', 'blow', sees(count('.air-bubble'))], ['.air-bubble', 'pop', function (e) { return !e.isConnected; }], ['[data-go], [data-sky]', 'chopper'], ['[data-water]', 'splash', sees(count('.food > g'))], ['[data-crab]', 'drop'], ['[data-bead]', 'click'],
    ['[data-slot], [data-xray], [data-picture]', 'stamp', function (e, was) { return changed(e, was) && was.hand; }], ['[data-switch]', 'click', changed], ['[data-pour]', 'water', function (e) { var was = cup; cup = Math.max(0, Math.min(5, cup + +e.dataset.pour)); return cup !== was; }],
    ['[data-bottle]', 'miss', function (e, was) { if (e.dataset.bottle === '2') { if (was.pressed !== 'true') cup = 0; return false; } cup = 0; return true; }], ['[data-item]', 'pop', newly],
    // --- Pilot: cockpit
    ['[data-tap=belts]', 'belts', turned('has-belts')], ['[data-tap=wipers]', 'wipers', turned('has-wipers')], ['[data-tap=lights]', 'click', flipped], ['[data-tap=torch]', function () { return look_().indexOf('has-lens') >= 0 ? 'reveal' : 'click'; }, flipped], ['[data-tap=gear]', 'motor', flipped], ['[data-tap=radio]', 'radio', flipped], ['[data-tap^=call-]', 'ring', function (e, was) { return find('.at-ring') && !/at-ring/.test(was.look); }],
    // --- Pilot: hangar
    ['[data-tap=set]', function (e, was) { return was.seen.replace(/ ?is-(checked|low|good)/g, '') !== tires(e).replace(/ ?is-(checked|low|good)/g, '') || (/is-low/.test(was.cls) && !/is-low/.test(e.getAttribute('class'))) ? 'hiss' : 'click'; }, sees(tires)],
    ['[data-tap=fan]', 'motor', sees(style('.hg-fan'))], ['[data-tap=part]', 'motor', sees(classes('.hg-part'))], ['[data-tap=find]', 'reveal', flipped], ['[data-tap=bulb]', 'click'], ['[data-tap=sign]', 'scribble'],
    ['[data-fun^=theme-], [data-fun^=part-]', 'spray', function (e) { return e.dataset.fun.indexOf('part-') || find('.fun [data-fun^=paint-].is-on'); }],
    // --- Pilot: gate and outside
    ['[data-tap=load], [data-tap=later], [data-tap=back]', 'stamp', sees(style('.gt-load'))], ['[data-lost]', 'reveal', function (e, was) { return !/is-got/.test(was.cls) && /is-got/.test(e.getAttribute('class')); }], ['[data-tap=door]', 'whoosh'], ['[data-fun=do-bags]', 'stamp', fresh], ['[data-fun=do-fuel]', 'water', fresh], ['[data-fun=do-food]', 'honk', fresh], ['[data-fun=see-wind]', 'wind'], ['[data-fun^=st-]', 'stamp'],
    // --- Pilot: photos
    ['[data-fun=snap]', 'photo']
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
  function engines(was) { var a = was === undefined ? lever() : was; if (a !== null) setTimeout(function () { var b = lever(); if (b !== null && b !== a) play(b < a ? 'faster' : 'slower'); }, 40); }

  // ---- hands and keys ----
  var doc = root.document, held = null, pull = null, shot = false, pen = null, drew = 0, touched = 0;
  function game(e) { return e.target.closest && e.target.closest('.cq-screen'); }
  doc.addEventListener('click', function (e) { if (!game(e)) return; if (on) wake(); if (Date.now() - touched < 500 && e.target.closest('.air')) return; engines(); act(e.target); }, true);
  doc.addEventListener('keydown', function (e) {
    if (!game(e) || e.repeat) return; if (on) wake();
    if ((e.key === 'Enter' || e.key === ' ') && !/^(BUTTON|TEXTAREA|INPUT|A)$/.test(e.target.tagName)) { if (e.target.closest('[data-apple]')) play('drop'); else { engines(); act(e.target); } }
    if (/^Arrow(Up|Down)$/.test(e.key) && e.target.closest('[data-tap=lever]')) play('motor');
  }, true);
  doc.addEventListener('pointerdown', function (e) {
    if (!game(e)) return; if (on) wake();
    if (e.target.closest('.air-bubble')) { touched = Date.now(); act(e.target); }
    shot = Boolean(e.target.closest('.ph-view')); pen = e.target.closest('.board-page') ? [e.clientX, e.clientY] : null;
    pull = e.target.closest('.ck-lever') ? lever() : null;
    held = e.target.closest('[data-apple]') ? [e.clientX, e.clientY] : null; if (e.target.closest('[data-tap=lever]')) play('motor');
  }, true);
  doc.addEventListener('pointermove', function (e) { if (pen && Math.hypot(e.clientX - pen[0], e.clientY - pen[1]) > 14) { pen = null; if (Date.now() - drew > 1000) { drew = Date.now(); play('scribble'); } } }, true); // once for each line
  doc.addEventListener('pointercancel', function () { held = pull = pen = null; shot = false; }, true);
  doc.addEventListener('pointerup', function (e) { if (pull !== null) { engines(pull); pull = null; } if (shot) { shot = false; play('photo'); } pen = null; if (held) play('drop'); held = null; }, true);

  // ---- what the game answers: a job is finished, a try didn't fit, a passenger comes and goes ----
  var ready = null, ended = false, praised = '', words = '';
  // words of the helper that go with something the child sees
  var SAID = [[/The wind pushes us/, 'wind'], [/We’re past it|last big cloud/, 'whoosh'], [/Not yet\. First do number/, '']];
  function look(list) {
    list.forEach(function (m) {
      if (m.type === 'attributes') { if (/shake-off|is-no\b/.test(m.target.getAttribute('class') || '') && !/shake-off|is-no\b/.test(m.oldValue || '')) no();
        if (m.target.matches('.tl-tool.is-done') && !/is-done/.test(m.oldValue || '')) play('stamp'); return; } // a tool is back in its place
      m.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        function got(q) { return n.matches(q) || n.querySelector(q); }
        if (got('.shake-off, .is-no')) no();
        if (n.matches('.drop') || (n.closest('.drops') && got('.drop'))) play('water');
        if (got('.mp-pop')) setTimeout(function () { var t = find('.fun-note text'), who = find('.mp-pop text'); play(t && who && /Thank you, Captain/.test(t.textContent) && t.textContent.indexOf(who.textContent) >= 0 ? 'cheer' : 'pop'); }, 30);
      });
    });
    var d = doc.querySelector('.cq-screen [data-done]'), yes = d ? !(d.disabled || d.getAttribute('aria-disabled') === 'true') : null;
    var side = doc.querySelector('.cq-screen .story-side'), text = side ? side.textContent : '', h1 = side && side.querySelector('.story-job h1'), job = h1 ? h1.textContent : 'job';
    if (!d) praised = ''; // a new activity
    if (text !== words) { SAID.forEach(function (s) { if (s[0].test(text) && !s[0].test(words)) { if (s[1]) play(s[1]); else no(); } }); words = text; }
    if (yes && ready === false && praised !== job) { praised = job; later(/Bump!/.test(text) ? 'landing' : 'done', 260); }
    ready = yes;
    var end = Boolean(doc.querySelector('.story-pages')); if (end && !ended) later('end', 200); ended = end;
    button();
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

  root.CareerSounds = { play: play, names: Object.keys(SOUNDS), heard: heard, isOn: function () { return on; } };
})(window);
