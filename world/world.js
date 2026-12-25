// Kidventure World: a home with three moving pictures. Tap one to go in:
//   Hoot's Dream Lift: Hoot dreams of a job, the lift goes there, and the child does it. After every job Hoot sleeps for 12 hours
//   Kidventure Town: the coins of every job are spent here
//   Hoot's Big Lab: brain games. No coins are made or spent there
// startWorld(box, cloud) draws it inside any page box. cloud is optional (world-account.js): it keeps everything in the child's account.
// Needs art.js, jobkit.js, the ten job files, elevator.js, the town files and the lab files (lab-hq-lines.js, lab-hq.js).
function startWorld(box, cloud) {
  var A = ART, K = A.K, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, mix = A.mix;
  // every child has their own saves, also when they share a tablet
  var PREFIX = 'kidventure-world-' + (cloud ? cloud.child + '-' : ''), SAVE = cloud ? PREFIX + 'purse' : 'kidventure-world';
  var S = 'stroke="' + K + '" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"', M = S.replace('2.8', '2');
  var START = { Baker: startBakery, Florist: startFlorist, Teacher: startTeacher, Doctor: startDoctor, 'Fashion Designer': startFashion, Architect: startArchitect, Engineer: startSoftware, Musician: startMusician, Scientist: startScientist, Astronaut: startAstronaut }, NAMES = Object.keys(START);

  // coins: the one purse. done: the jobs with a star. job: the job of today, once it has started.
  // dream: what Hoot dreams of today. last: the job before, so the next dream is always a different one
  var w = { coins: 0, done: [], job: '', dream: '', last: '' };
  function read() { w.coins = 0; w.done = []; w.job = w.dream = w.last = ''; try { var old = JSON.parse(localStorage.getItem(SAVE)); if (old && old.coins >= 0 && Array.isArray(old.done)) { w.coins = Number(old.coins); w.done = NAMES.filter(function (n) { return old.done.indexOf(n) >= 0; }); w.job = START[old.job] ? old.job : ''; w.dream = START[old.dream] ? old.dream : ''; w.last = START[old.last] ? old.last : ''; } } catch (err) {} }
  function save() { try { localStorage.setItem(SAVE, JSON.stringify(w)); } catch (err) {} changed(); }

  // ----- the child's account: one packet with the purse, the stars, the clock and every job. The newest packet wins -----
  var AT = PREFIX + 'at', PARTS = ['purse', 'street'].concat(NAMES.map(function (n) { return n.toLowerCase().replace(' ', '-'); }), NAMES.map(function (n) { return 'mission-' + n; })), later = 0, synced = false, sending = false;
  function at0() { try { return Number(localStorage.getItem(AT)) || 0; } catch (err) { return 0; } }
  function changed() { if (!cloud) return; seen = Date.now(); try { localStorage.setItem(AT, seen); } catch (err) {} clearTimeout(later); later = setTimeout(send, 1200); }
  function pack() { var o = { at: at0(), parts: {} }; PARTS.forEach(function (k) { try { var v = localStorage.getItem(PREFIX + k); if (v) o.parts[k] = JSON.parse(v); } catch (err) {} }); return o; }
  function unpack(o) { PARTS.forEach(function (k) { try { if (o.parts[k]) localStorage.setItem(PREFIX + k, JSON.stringify(o.parts[k])); else localStorage.removeItem(PREFIX + k); } catch (err) {} }); seen = o.at; try { localStorage.setItem(AT, o.at); } catch (err) {} read(); }
  // looks in the account. True when it was newer than this device
  async function fetchNew(before) { var o = await cloud.load(); synced = true; if (o && o.at > before && o.parts) { unpack(o); return true; } return false; }
  async function send() {
    clearTimeout(later); later = 0; if (!cloud) return; if (sending) { later = setTimeout(send, 800); return; } sending = true;
    try { if (!synced && await fetchNew(began)) { refresh(); return; } await cloud.save(pack()); }
    catch (err) { later = setTimeout(send, 15000); } // no internet: it stays on this device and tries again
    finally { sending = false; }
  }
  if (cloud) document.addEventListener('visibilitychange', async function () { // another device may have played, so look again
    if (document.hidden) { if (later) send(); return; } look(); if (later || sending) return; try { if (await fetchNew(at0())) refresh(); } catch (err) {}
  });
  window.addEventListener('online', function () { if (later) send(); }); // the internet is back: send what was earned without it
  read(); var began = at0(), seen = began;
  // the same child also shopped in the town of the loading screen (another page): count those coins here
  function look() { if (!cloud || at0() <= seen) return; seen = at0(); read(); refresh(); }
  window.addEventListener('pageshow', function (ev) { if (ev.persisted) look(); });

  // ----- music: every place has its own song. The town and the lab play what they play on the loading screens -----
  // The Musician and the Astronaut have none: there the child listens to the sounds of the taps.
  var SONGS = { home: 'world-map-1', lift: 'world-lift-1', sleep: 'world-sleep-1', Baker: 'world-baker-1', Florist: 'world-florist-1', Teacher: 'world-teacher-1', Doctor: 'world-doctor-1', 'Fashion Designer': 'world-fashion-1', Architect: 'world-architect-1', Engineer: 'world-engineer-1', Musician: '', Scientist: 'world-scientist-1', Astronaut: '' }, job = '';
  function songNow() { return place === 'town' ? loadingMusicTrack() : place === 'lab' ? 'lab-hq-' + (lab ? lab.room() : 'hall') : SONGS[place === 'game' ? job : place]; }
  function silent() { return !hootMusicSource || hootMusicSource.paused; }
  function music() {
    var song = songNow();
    if (!song || !hootMusicOn) { stopHootMusic(); return; }
    HOOT_MUSIC_VOLUME = song.indexOf('world-') === 0 ? .7 : .45; // the World's own songs are recorded softer, so they play louder
    if (HOOT_MUSIC_TRACK !== song) setHootMusicTrack(song);
    startHootMusic();
  }
  window.onLoadingWorldChange = function () { if (place === 'town') music(); }; // each shop in town has its own song
  // browsers only play music after a tap
  ['pointerdown', 'click'].forEach(function (kind) { document.addEventListener(kind, function (ev) { if (hootMusicOn && !ev.target.closest('.kw-mix') && silent()) music(); }, true); });
  // the same Music and Sounds buttons as in the other adventures
  function volume(kind, label) {
    var on = kind === 'music' ? hootMusicOn : hootSoundOn, level = Math.round(hootVolume[kind] * 100);
    return '<div class="mix-control' + (on ? '' : ' is-off') + '" data-mix="' + kind + '"><button type="button" class="mix-toggle" aria-pressed="' + on + '">' + (kind === 'music' ? '<span class="mix-eq" aria-hidden="true"><i></i><i></i><i></i></span>' : '') + '<span class="mix-label">' + label + ': ' + (on ? 'On' : 'Off') + '</span></button><input type="range" class="mix-slider" min="0" max="100" step="5" value="' + level + '" aria-label="' + label + ' volume" style="--level: ' + level + '%" /></div>';
  }
  function setMix(mix, on) {
    var kind = mix.dataset.mix, slide = mix.querySelector('.mix-slider');
    if (kind === 'music') { hootMusicOn = on; music(); } else hootSoundOn = on;
    if (on && !hootVolume[kind]) setHootVolume(kind, .5); // on, but silent: go to half way
    slide.value = Math.round(hootVolume[kind] * 100); slide.style.setProperty('--level', slide.value + '%');
    mix.classList.toggle('is-off', !on); mix.querySelector('.mix-toggle').setAttribute('aria-pressed', on); mix.querySelector('.mix-label').textContent = (kind === 'music' ? 'Music: ' : 'Sounds: ') + (on ? 'On' : 'Off');
  }

  box.className = 'kw';
  box.innerHTML = '<div class="kw-top"><b class="kw-stars" role="img"></b><b class="kw-purse" aria-live="polite"></b><div class="kw-mix sound-mixer" role="group" aria-label="Sound controls">' + volume('music', 'Music') + volume('sounds', 'Sounds') + '</div><button type="button" class="kw-place"><svg viewBox="0 0 124 50" width="124" height="50" aria-hidden="true"><path d="M4 27L22 8H112Q118 8 118 14V40Q118 46 112 46H22Z" fill="#514168" opacity=".25"/><path d="M4 23L22 4H112Q118 4 118 10V36Q118 42 112 42H22Z" fill="#F6D7A6" stroke="#514168" stroke-width="3" stroke-linejoin="round"/><path d="M25 8.500H110" stroke="#FFEBC9" stroke-width="3" stroke-linecap="round"/><g transform="translate(-48 0)"><path d="M154 43C149 37 142 38 140 44C146 48 151 47 154 43Z" fill="#8CCFA0" stroke="#514168" stroke-width="1.800" stroke-linejoin="round"/><g transform="translate(159 41) scale(.92)"><g fill="#FFB3CF" stroke="#514168" stroke-width="1.500"><circle cy="-5" r="4"/><circle cx="4.800" cy="-1.400" r="4"/><circle cx="3" cy="4.200" r="4"/><circle cx="-3" cy="4.200" r="4"/><circle cx="-4.800" cy="-1.400" r="4"/></g><circle r="3.200" fill="#FFE27A"/></g></g></svg><span>Back</span></button><a class="kw-place kw-exit" href="./index.html"><svg viewBox="0 0 172 50" width="172" height="50" aria-hidden="true"><path d="M4 27L22 8H160Q166 8 166 14V40Q166 46 160 46H22Z" fill="#514168" opacity=".25"/><path d="M4 23L22 4H160Q166 4 166 10V36Q166 42 160 42H22Z" fill="#F6D7A6" stroke="#514168" stroke-width="3" stroke-linejoin="round"/><path d="M25 8.500H158" stroke="#FFEBC9" stroke-width="3" stroke-linecap="round"/><path d="M154 43C149 37 142 38 140 44C146 48 151 47 154 43Z" fill="#8CCFA0" stroke="#514168" stroke-width="1.800" stroke-linejoin="round"/><g transform="translate(159 41) scale(.92)"><g fill="#FFB3CF" stroke="#514168" stroke-width="1.500"><circle cy="-5" r="4"/><circle cx="4.800" cy="-1.400" r="4"/><circle cx="3" cy="4.200" r="4"/><circle cx="-3" cy="4.200" r="4"/><circle cx="-4.800" cy="-1.400" r="4"/></g><circle r="3.200" fill="#FFE27A"/></g></svg><span>Back to Home</span></a></div><div class="kw-room"></div>';
  var q = function (x) { return box.querySelector(x); }, room = q('.kw-room'), clock = 0, place = '', game = null, lab = null;
  JOB.world = { prefix: PREFIX, changed: changed, coins: function () { return w.coins; }, keep: function (n) { if (place !== 'game') return; if (n === w.coins) changed(); else { w.coins = n; save(); } }, sleep: function () { if (place === 'game') sleep(); } };
  window.townPurse = { coins: function () { return w.coins; }, spend: function (n) { w.coins = Math.max(0, w.coins - n); save(); top(); var b = q('.kw-purse'); b.classList.remove('is-new'); void b.offsetWidth; b.classList.add('is-new'); } };
  q('.kw-mix').onclick = function (ev) { var b = ev.target.closest('.mix-toggle'); if (!b) return;
    if (b.parentNode.dataset.mix === 'music' && hootMusicOn && hootVolume.music && songNow() && silent()) { music(); return; } // it says On, but the browser was still waiting for a tap: start the song
    setMix(b.parentNode, b.getAttribute('aria-pressed') !== 'true'); };
  q('.kw-mix').oninput = function (ev) { var mix = ev.target.closest('.mix-control'), level = Number(ev.target.value); setHootVolume(mix.dataset.mix, level / 100); setMix(mix, level > 0); };
  q('.kw-mix').onchange = function (ev) { if (ev.target.closest('[data-mix=sounds]')) playHootSound('tap'); }; // a little sample
  function starArt(size, f) { return '<svg viewBox="-11 -11 22 22" width="' + size + '" aria-hidden="true">' + p(A.star, f || '#FFC63D', M) + '</svg>'; }
  function top() {
    q('.kw-stars').innerHTML = starArt(24) + w.done.length + ' of 10'; q('.kw-stars').setAttribute('aria-label', w.done.length + ' of 10 jobs done'); q('.kw-purse').innerHTML = JOB.coin(24) + '<span>' + w.coins + '</span>';
    q('.kw-place').hidden = place === 'home' || place === 'wait'; q('.kw-exit').hidden = place !== 'home'; // from the map, back to the website's home page
    q('.kw-stars').hidden = q('.kw-purse').hidden = place === 'game' || place === 'lab'; // a job shows its own purse, and the lab has no coins
  }
  function show(name) { if (lab) { lab.stop(); lab = null; } if (typeof loadingAdventure !== 'undefined' && loadingAdventure) loadingAdventure.stop(); clearInterval(clock); place = name; game = null; room.className = 'kw-room kw-' + name; room.innerHTML = ''; room.onclick = null; box.classList.toggle('is-home', name === 'home'); top(); }

  // the job that is closed now, if there is one. Its star is counted even when the page was shut
  function closed() { var n = NAMES.filter(function (x) { return JOB.waiting(x); })[0]; if (n && w.done.indexOf(n) < 0) { w.done.push(n); w.job = ''; save(); } return n; }
  function jobs() { if (closed()) sleep(); else if (w.job) play(w.job); else lift(); }
  // the account had something newer: draw the place where the child is again
  function refresh() { if (place === 'home') home(); else if (place === 'town' || place === 'lab') top(); else jobs(); }

  // ----- the home: three moving pictures -----
  var PLACES = { jobs: ["Hoot's Dream Lift", 'Earn coins', jobs], town: ['Kidventure Town', 'Spend your coins', town], lab: ["Hoot's Big Lab", 'Play brain games', brain] };
  function liftPicture() { // Hoot sleeps beside the lift. He dreams of a job, and the doors open there
    return '<svg class="kw-lift-pic" viewBox="98 26 474 326" preserveAspectRatio="xMidYMid slice">' + LIFT.shell() +
      '<g class="kw-dream"><g fill="#FFFDF5" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"><circle cx="462" cy="180" r="6"/><circle cx="470" cy="160" r="9"/><path d="M430 142 C410 142 402 122 418 110 C408 90 430 74 446 82 C456 64 488 64 496 82 C516 76 534 94 524 112 C538 126 526 144 508 142 C498 154 442 154 430 142 Z"/></g><g data-dream transform="translate(442 82) scale(1.42)"></g></g></svg>';
  }
  function home() {
    if (closed()) w.job = '';
    show('home');
    var avatar = (typeof getLoadingAvatar === 'function' && getLoadingAvatar()) || 'owl', art = {
      jobs: liftPicture(),
      town: '<div class="kw-pan"><svg class="adv-art" viewBox="0 0 640 260">' + drawTownArt() + '</svg><div class="kw-rider">' + avatarImage(avatar, '') + TOWN_BIKE_SVG + '</div></div>',
      lab: '<div class="kw-pan is-long"><svg class="hq-art" viewBox="0 0 1280 260">' + hqHallArt() + '</svg><div class="kw-robot">' + HQ_ROBOT_SVG + '</div><div class="kw-walker">' + avatarImage(avatar, '') + '</div></div>'
    };
    room.innerHTML = '<h1 class="kw-title">Kidventure World</h1><p class="kw-ask">Where do you want to go?</p><div class="kw-doors">' + Object.keys(PLACES).map(function (k) {
      return '<button type="button" class="kw-door" data-go="' + k + '"><span class="kw-pic" aria-hidden="true">' + art[k] + '</span><b>' + PLACES[k][0] + '</b><small>' + PLACES[k][1] + '</small></button>'; }).join('') + '</div>';
    room.onclick = function (ev) { var b = ev.target.closest('[data-go]'); if (!b) return; JOB.wake(); JOB.tone(JOB.SOUND.pop); PLACES[b.dataset.go][2](); scrollTo(0, 0); };
    music();
    // the lift picture: a new dream every few seconds
    var pic = q('.kw-lift-pic'), strip = pic.querySelector('[data-strip]'), sign = pic.querySelector('[data-plate]'), dream = pic.querySelector('[data-dream]'), f = Math.floor(Math.random() * 10), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    pic.querySelector('[data-hoot]').setAttribute('transform', 'translate(384 192)'); pic.querySelector('[data-owl]').innerHTML = LIFT.hoot('', true); pic.querySelector('[data-owl]').setAttribute('transform', 'scale(1)');
    pic.querySelector('[data-lights]').style.display = 'none'; pic.querySelector('[data-rug]').style.display = 'none';
    function doors(open) { pic.classList.toggle('is-open', open); }
    function go(n) { strip.style.transform = 'translateY(' + n * LIFT.STEP + 'px)'; sign.textContent = LIFT.JOBS[n - 1].name.toUpperCase(); sign.setAttribute('font-size', sign.textContent.length > 12 ? 13 : 15); pic.querySelector('[data-car]').setAttribute('transform', 'translate(0 ' + LIFT.towerY(n) + ')'); dream.innerHTML = LIFT.ICONS[n - 1]; }
    go(f + 1); doors(true); if (still) return;
    clock = setInterval(function () { if (!pic.isConnected || document.hidden) return; doors(false); setTimeout(function () { if (!pic.isConnected) return; f = (f + 1 + Math.floor(Math.random() * 8)) % 10; go(f + 1); setTimeout(function () { doors(true); }, 900); }, 800); }, 4600);
  }

  // ----- Hoot's Dream Lift: Hoot picks. Never a job that has a star, and never the one from the day before -----
  function lift() {
    show('lift'); room.innerHTML = '<div class="kw-elevator"></div><div class="kw-bar" aria-live="polite"></div>'; var bar = q('.kw-bar');
    if (!w.dream || w.done.indexOf(w.dream) >= 0) { // the dream stays the same when the page is opened again
      var free = NAMES.filter(function (n) { return w.done.indexOf(n) < 0; }), other = free.filter(function (n) { return n !== w.last; }); if (other.length) free = other;
      w.dream = free[Math.floor(Math.random() * free.length)]; save();
    }
    music(); bar.innerHTML = '<p>Hoot is dreaming...</p>'; var here = q('.kw-elevator');
    startElevator(here, { done: w.done, dream: w.dream, onArrive: function (n) {
      if (!here.isConnected) return; var an = /^[AE]/.test(n) ? 'an ' : 'a ';
      bar.innerHTML = '<p>Be ' + an + n.toLowerCase() + ' today?</p><button type="button" class="jk-go">Start!</button>'; bar.querySelector('button').onclick = function () { w.job = w.last = n; w.dream = ''; save(); JOB.wake(); play(n); };
    } });
  }
  function play(n) { show('game'); job = n; music(); var b = document.createElement('div'); room.appendChild(b); game = START[n](b); scrollTo(0, 0); }

  // ----- Hoot's Big Lab: only for fun, no coins -----
  function brain() { show('lab'); room.innerHTML = '<div class="room-play-area hq-panel"></div>'; lab = startLabHQ(room.firstChild, { avatar: (typeof getLoadingAvatar === 'function' && getLoadingAvatar()) || 'owl', onRoom: function () { if (lab) music(); } }); music(); }

  // ----- the town: open all the time, shopping costs real coins -----
  function town() { show('town'); room.innerHTML = '<div class="kw-card"><div class="room-play-area adv-panel town-offer-panel"></div></div>'; var panel = room.querySelector('.adv-panel'); panel.addEventListener('click', function (ev) { var b = ev.target.closest('[data-adv-world]'); if (b) startLoadingAdventure(panel, b.dataset.advWorld); }); startLoadingAdventure(panel, 'town'); music(); }
  q('.kw-place').onclick = function () { JOB.wake(); JOB.tone(JOB.SOUND.pop); home(); scrollTo(0, 0); };

  // ----- Hoot's bedroom: 640 x 316. Every job that is done lights a picture on the wall -----
  function rose(x, y, k, f) { return at(x, y, k, p('M0 -8 C6 -9 9 -4 8 0 C9 5 4 9 0 8 C-5 9 -9 5 -8 0 C-9 -5 -5 -9 0 -8 Z', f || '#F4766F', 'stroke="#A8434C" stroke-width="1.6"') + p('M-4 -1 C-4 -5 3 -5 4 -1 C5 3 -1 4 -2 1 M-7 2 C-4 7 3 7 6 3', 'none', 'stroke="#A8434C" stroke-width="1.5" stroke-linecap="round"')); }
  function sprig(x, y, k, f) { return p('M' + x + ' ' + y + ' m' + -9 * k + ' ' + 4 * k + ' q' + -7 * k + ' ' + -7 * k + ' ' + -11 * k + ' 0 q' + 6 * k + ' ' + 5 * k + ' ' + 11 * k + ' 0 Z M' + x + ' ' + y + ' m' + 9 * k + ' ' + 4 * k + ' q' + 7 * k + ' ' + -7 * k + ' ' + 11 * k + ' 0 q' + -6 * k + ' ' + 5 * k + ' ' + -11 * k + ' 0 Z', '#8CCFA0', '') + rose(x, y, k, f); }
  function bedroom(asleep) {
    var wall = asleep ? ['#C6CEF4', '#E3DDF6'] : ['#FFF3D9', '#FFE9D2'], X = [178, 462], quilt = 'M166 236 C200 214 236 224 264 218 C300 210 340 210 376 218 C404 224 440 214 474 236 V312 H166 Z';
    return '<svg class="kw-bed" viewBox="0 0 640 316" role="img" aria-label="' + (asleep ? 'Hoot is asleep in bed' : 'Hoot is awake') + '"><defs><clipPath id="liftBody"><path d="' + LIFT.BODY + '"/></clipPath></defs>' + A.grad('kwa', wall[0], wall[1]) + r(0, 0, 640, 262, 0, 'url(#kwa)', '') + many(16, function (i) { return ln('M' + (20 + i * 40) + ' 0 V252', asleep ? 'rgba(255,255,255,.28)' : 'rgba(255,255,255,.6)', 12); }) +
      r(0, 262, 640, 60, 0, asleep ? '#D9B79A' : '#EFCBA4', '') + many(9, function (i) { return ln('M' + (30 + i * 74) + ' 262 L' + (i * 86 - 24) + ' 316', 'rgba(120,80,60,.22)', 1.6); }) + r(0, 252, 640, 11, 0, '#fff', '') + ln('M0 263 H640', 'rgba(81,65,104,.3)', 2) +
      e(320, 304, 262, 24, asleep ? '#A9BDEE' : '#BFD2F8', S) + e(320, 303, 246, 19, 'none', 'stroke="#fff" stroke-width="2.4" stroke-dasharray="8 7"') +
      // ten pictures on a string
      p('M8 22 Q320 74 632 22', 'none', 'stroke="' + K + '" stroke-width="2"') + NAMES.map(function (n, i) { var x = 41 + i * 62, t = (x - 8) / 624, y = 22 + 104 * t * (1 - t), on = w.done.indexOf(n) >= 0; return ln('M' + x + ' ' + y.toFixed(1) + ' v9', K, 2) + (on ? A.glow('kwg' + i, x, y + 34, 40, '#FFF2B8', .95) : '') + c(x, y + 34, 25, on ? '#FFFDF5' : 'rgba(255,255,255,.55)', on ? S : 'stroke="#9A92BE" stroke-width="2" stroke-dasharray="5 4"') + '<g opacity="' + (on ? 1 : .28) + '" transform="translate(' + (x - 18.4) + ' ' + (y + 15.6).toFixed(1) + ') scale(.92)">' + LIFT.ICONS[i] + '</g>' + (on ? at(x + 18, y + 52, 1.1, p(A.star, '#FFC63D', M)) : ''); }).join('') +
      // the window
      r(30, 112, 112, 116, 14, '#fff', S) + '<clipPath id="kwc">' + r(38, 120, 96, 100, 9, '#000', '') + '</clipPath><g clip-path="url(#kwc)">' + A.grad('kws', asleep ? '#6C78C9' : '#AEE0F6', asleep ? '#B3A8E4' : '#FFF4D6') + r(30, 112, 112, 116, 0, 'url(#kws)', '') + (asleep ? A.glow('kwm', 104, 146, 34, '#FFF6CE', .7) + p('M106 130 C95 131 90 141 95 150 C100 158 112 158 117 150 C107 152 100 142 106 130 Z', '#FFE9A0', '') + many(9, function (i) { return at(42 + mix(i, 2) * 88, 126 + mix(i, 5) * 56, .3 + mix(i, 7) * .3, p(A.star, '#FFF8DC', '')); }) : A.sun('kwn', 106, 146, 11) + A.cloud(66, 146, 1)) + p('M30 206 C60 188 100 200 142 190 V228 H30 Z', asleep ? '#7F9FBB' : '#A9D8A8', '') + A.tree(58, 208, 1.2, asleep ? '#6F8FAE' : '#8CCB98') + '</g>' + ln('M86 118 V222 M36 170 H136', '#fff', 5) +
      p('M24 106 C52 118 50 150 26 196 C20 208 20 222 24 236 H10 V106 Z M148 106 C120 118 122 150 146 196 C152 208 152 222 148 236 H162 V106 Z', '#FFC2AE', S) + r(4, 100, 164, 9, 4.5, '#E9B66B', S) + r(24, 226, 124, 8, 4, '#fff', S) + A.leafy(66, 220, .6, '#FA9E88') + rose(108, 218, .8) + rose(120, 220, .7, '#FFB59E') +
      // the bed: headboard, pillow, Hoot, blanket
      p('M190 300 V152 C190 122 236 128 262 118 C296 104 344 104 378 118 C404 128 450 122 450 152 V300 Z', '#E4B07C', S) + p('M206 290 V160 C206 140 244 142 268 133 C300 121 340 121 372 133 C396 142 434 140 434 160 V290 Z', '#F6D3A6', M) + at(320, 124, 1.5, p('M0 4 C-2 -4 -12 -3 -9 5 C-7 9 -2 12 0 14 C2 12 7 9 9 5 C12 -3 2 -4 0 4 Z', '#FA9E88', M.replace('"2"', '"1.4"'))) + X.map(function (x) { return r(x - 7, 160, 14, 150, 5, '#D79C66', S) + c(x, 154, 11, '#FFD98A', S); }).join('') +
      p('M226 236 C214 196 222 174 246 176 C290 166 350 166 394 176 C418 174 426 196 414 236 Z', '#fff', S) + p('M238 190 C246 184 256 184 262 186 M402 190 C394 184 384 184 378 186', 'none', 'stroke="#CBD3EE" stroke-width="3" stroke-linecap="round"') +
      '<g class="' + (asleep ? 'kw-breath' : '') + '">' + at(232, 114, 1.1, LIFT.hoot('', asleep) + (asleep ? p('M46 44 C46 8 88 -6 118 14 C134 24 140 40 134 52 C128 44 122 40 114 42 C92 32 68 32 46 44 Z', '#8DB6F4', S) + p('M62 24 L70 36 M82 12 L88 33 M106 10 L106 37', 'none', 'stroke="#fff" stroke-width="4" stroke-linecap="round"') + p('M44 46 C66 32 94 32 116 46 V37 C94 24 66 24 44 37 Z', '#fff', S) + c(134, 56, 8, '#fff', S) : '')) + '</g>' +
      p(quilt, asleep ? '#9DB4F0' : '#AFC5F6', S) + '<clipPath id="kwq"><path d="' + quilt + '"/></clipPath><g clip-path="url(#kwq)">' + many(17, function (i) { var b = i < 6 ? 0 : i < 11 ? 1 : 2, a = i - [0, 6, 11][b]; return sprig(190 + a * 52 + (b % 2) * 26, 252 + b * 23, .85, ['#F4766F', '#FFE3D6', '#FFB59E'][i % 3]); }) + '</g>' + p('M166 236 C200 214 236 224 264 218 C300 210 340 210 376 218 C404 224 440 214 474 236 C470 246 440 232 404 238 C376 230 300 226 264 236 C236 236 200 232 172 246 C168 244 166 240 166 236 Z', '#FFFDF8', S) +
      (asleep ? '' : p('M250 224 c-3 -11 18 -13 19 -1 Z M371 224 c1 -12 22 -10 19 1 Z', '#D8C2FC', S)) +
      // the little table with the lamp
      A.shade(560, 306, 50, 6) + r(516, 236, 88, 68, 5, '#F6D3A6', S) + r(526, 248, 68, 22, 4, '#FFE9CC', M) + r(526, 276, 68, 20, 4, '#FFE9CC', M) + c(560, 259, 3, '#FA9E88', M) + c(560, 286, 3, '#FA9E88', M) + r(508, 228, 104, 10, 5, '#E4B07C', S) + (asleep ? A.glow('kwl', 542, 184, 66, '#FFE9A8', .9) : '') + ln('M542 226 V192', K, 6) + ln('M542 226 V192', '#FFD98A', 2.8) + e(542, 226, 15, 5, '#FFD98A', S) + p('M526 164 H558 L570 194 H514 Z', asleep ? '#FFE7A0' : '#FFD3C2', S) +
      r(576, 206, 24, 22, 4, '#fff', S) + rose(582, 200, .85) + rose(595, 198, .85, '#FFB59E') + rose(588, 190, .9, '#FFE3D6') +
      (asleep ? '<g class="kw-zzz" fill="#6F6BB0" font-family="Fredoka,sans-serif" font-weight="700"><text x="398" y="178" font-size="24">z</text><text x="418" y="156" font-size="30">z</text><text x="442" y="130" font-size="38">Z</text></g>' : '') + '</svg>';
  }
  function sleep() {
    var n = closed(); if (!n) { jobs(); return; } show('sleep'); music(); w.job = ''; save();
    var m = JOB.load(n), list = JOB.MISSIONS[n], all = w.done.length >= NAMES.length;
    function draw() {
      var q0 = list[m.i], open = Date.now() >= m.until;
      room.innerHTML = '<div class="kw-card kw-night">' + bedroom(!open) + '<div class="kw-note">' + (open ? '<h3>' + (all ? 'You did all ten jobs!' : 'Hoot is awake!') + '</h3><p class="kw-say">' + (all ? 'Every floor is open again. Now you can earn even more!' : 'He had a new dream. Where will it take you?') + '</p><button type="button" class="jk-go" data-next>See the dream</button>' :
        '<h3>Good night, Hoot!</h3><p class="kw-say">You learned it here. Now try it in real life!</p><div class="jk-paper"><svg viewBox="-36 -36 72 68" width="104" aria-hidden="true">' + JOB.ART_FOR[q0[0]]() + '</svg><p>' + q0[1] + '</p></div><button type="button" class="jk-other" data-other>Another idea</button>' +
        '<p class="jk-clock">' + JOB.clock + 'Hoot wakes up in <b></b></p>' + (JOB.preview ? '<button type="button" class="jk-skip" data-skip>Preview only: skip the wait</button>' : '')) + '</div></div>'; tick();
    }
    function tick() { var b = room.querySelector('.jk-clock b'); if (!b) return; if (Date.now() >= m.until) { JOB.tone(JOB.SOUND.day); draw(); return; } b.textContent = JOB.left(m.until - Date.now()); }
    clock = setInterval(tick, 1000); draw();
    room.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b || place !== 'sleep') return;
      if ('next' in b.dataset) { JOB.store(n, null); if (all) { w.done = []; save(); } lift(); return; }
      if ('other' in b.dataset) { m.i = (m.i + 1) % list.length; JOB.tone(JOB.SOUND.pop); } else if ('skip' in b.dataset) m.until = 0; else return;
      JOB.store(n, m); draw();
    };
  }
  if (!cloud) home();
  else { // wait a moment for the account, but never keep a child waiting when the internet is slow
    show('wait'); room.innerHTML = '<p class="kw-wait">Getting your coins...</p>'; var opened = false;
    var open = function () { if (!opened) { opened = true; home(); } };
    setTimeout(open, 5000); fetchNew(began).then(function (fresh) { if (opened && fresh) home(); if (!fresh && at0()) changed(); }).catch(function () { if (!later) later = setTimeout(send, 15000); }).then(open); // no internet: try again later
  }
  return { state: w, place: function () { return place; }, game: function () { return game; } };
}
