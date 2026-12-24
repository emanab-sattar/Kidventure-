// Hoot's Flower Shop: grow flowers, make bouquets, solve little order puzzles, and help story customers.
// One short day of 5 customers, then it is closed for 12 hours (jobkit.js). startFlorist(box) draws it inside any page box. No AI is used.
function startFlorist(box) {
  var B = FLORIST, F = B.F, SAVE = JOB.saveName('Florist', 'kidventure-florist-preview'), PER_DAY = 5, STOCK_MAX = 12, MOST = 10, GROW = 2600, FRESH = 32000;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var s = { coins: 0, day: 1, served: 0, known: 3, stock: { rose: 4, tulip: 4, daisy: 4 }, today: 0, pots: [null, null, null, null] };
  try { var old = JSON.parse(localStorage.getItem(SAVE)); if (old && old.day > 0 && old.stock && old.coins >= 0 && old.pots && old.pots.length === 4) Object.keys(s).forEach(function (k) { if (old[k] !== undefined) s[k] = old[k]; }); } catch (err) {}
  JOB.purse(s);
  B.ORDER.forEach(function (k) { s.stock[k] = s.stock[k] || 0; });
  function save() { JOB.keep(s); try { var c = JSON.parse(JSON.stringify(s)); put.forEach(function (k) { c.stock[k]++; }); localStorage.setItem(SAVE, JSON.stringify(c)); } catch (err) {} }
  function coin(w) { return '<svg viewBox="0 0 24 24" width="' + w + '" height="' + w + '" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#FFC93F" stroke="#514168" stroke-width="2.2"/><circle cx="12" cy="12" r="6.6" fill="#FFE08A"/><path d="M12 7.4 L13.4 10.4 L16.6 10.7 L14.2 12.8 L15 16 L12 14.3 L9 16 L9.8 12.8 L7.4 10.7 L10.6 10.4 Z" fill="#F0A23A"/></svg>'; }
  function icon(art, w) { return B.svg('-15 -15 30 30', w, art); }

  box.className = 'fl';
  box.innerHTML = '<div class="fl-top"><b class="fl-day"></b><span class="fl-dots"></span><span class="fl-purse" aria-live="polite"></span></div>' +
    '<div class="fl-scene"><svg class="fl-view" role="img" aria-label="Hoot\'s flower shop">' + B.shop() + '<g transform="translate(312 90) scale(.84)">' + ART.hoot('Florist') + ART.at(99, 25, .8, F.rose.head()) + ART.at(80, 108, .62, F.rose.head()) + '</g><g class="fl-guest" data-guest></g>' + B.counter() + '</svg>' +
    '<div class="fl-say" hidden><p aria-live="polite"></p><div class="fl-want"></div></div><svg class="fl-view fl-front"><g data-vase transform="translate(238 188)"></g></svg><button type="button" class="fl-give">Wrap it!</button><div class="fl-pay" aria-hidden="true"></div></div>' +
    '<p class="fl-tip" aria-live="polite"></p><div class="fl-work"><section class="fl-shelf" aria-label="Your flowers"></section><section class="fl-garden" aria-label="Your garden"><div class="fl-tools"><button type="button" data-tool="w">' + B.svg('-28 -20 60 40', 42, B.can) + 'Water</button><button type="button" data-tool="s">' + icon(B.shine, 30) + 'Sun</button></div><div class="fl-pots"></div></section></div><div class="fl-over" hidden></div>';
  var q = function (x) { return box.querySelector(x); };
  var say = q('.fl-say'), want = q('.fl-want'), shelf = q('.fl-shelf'), potsBox = q('.fl-pots'), over = q('.fl-over'), who = q('[data-guest]'), tip = q('.fl-tip'), give = q('.fl-give'), vase = q('[data-vase]');
  var order = null, put = [], tool = 'w', last = -1, lastStory = -1, ready = false, paused = false, sound = null;
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, still ? Math.min(ms, 200) : ms); }); }
  function any(n) { return Math.floor(Math.random() * n); }
  function word(k, n) { return n + ' ' + (n === 1 ? F[k].name : F[k].many); }
  function count(list) { var m = {}; list.forEach(function (k) { m[k] = (m[k] || 0) + 1; }); return m; }

  // ----- sounds: soft little bells -----
  var SOUND = { bell: [[1319, 0, .5], [1760, .14, .7]], pop: [[587, 0, .12], [784, .05, .14]], drip: [[880, 0, .08], [1175, .07, .08], [988, .14, .1]], open: [[784, 0, .3], [988, .1, .3], [1319, .2, .5]], coins: [[988, 0, .12], [1319, .08, .4], [1568, .18, .4]], oops: [[330, 0, .2], [262, .16, .3]], day: [[523, 0, .3], [659, .14, .3], [784, .28, .3], [1047, .42, .7]] };
  function tone(list) { var l = JOB.loud(); if (!l || !sound || sound.state !== 'running') return; list.forEach(function (n) { var o = sound.createOscillator(), g = sound.createGain(), t = sound.currentTime + n[1]; o.type = 'triangle'; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.1 * l, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + n[2]); o.connect(g); g.connect(sound.destination); o.start(t); o.stop(t + n[2] + .02); }); }
  box.addEventListener('pointerdown', JOB.wake); box.addEventListener('pointerdown', function () { try { sound = sound || new (window.AudioContext || window.webkitAudioContext)(); sound.resume(); } catch (err) {} });

  // ----- the page -----
  var phone = matchMedia('(max-width: 620px)');
  function fit() {
    var small = phone.matches, X = small ? 20 : -100, W = small ? 396 : 640, Y = small ? -78 : -34, H = 240 - Y;
    function spot(el, l, t, wide) { el.style.left = (l - X) / W * 100 + '%'; el.style.top = (t - Y) / H * 100 + '%'; if (wide) el.style.width = wide / W * 100 + '%'; }
    box.querySelectorAll('.fl-view').forEach(function (v) { v.setAttribute('viewBox', X + ' ' + Y + ' ' + W + ' ' + H); });
    spot(say, small ? 32 : 160, small ? -50 : 0, small ? 372 : 192); spot(give, 324, 199, small ? 84 : 92); spot(q('.fl-pay'), 200, 86);
  }
  function hint(text) { tip.textContent = text; }
  function top() {
    q('.fl-day').textContent = 'Day ' + s.day; q('.fl-purse').innerHTML = coin(24) + '<b>' + s.coins + '</b>';
    q('.fl-dots').innerHTML = Array.from({ length: PER_DAY }, function (x, i) { return '<i class="' + (i < s.served ? 'is-done' : i === s.served ? 'is-now' : '') + '">' + (i === PER_DAY - 1 ? '<svg viewBox="-13 -8 26 26" width="22" height="22" aria-hidden="true"><path d="' + ART.heart + '" fill="' + (s.served > i ? '#8FD0B1' : '#FA9E88') + '" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/></svg>' : '') + '</i>'; }).join('');
  }
  function drawShelf() {
    shelf.style.setProperty('--n', Math.min(4, s.known)); shelf.classList.toggle('is-few', s.known <= 4);
    shelf.innerHTML = B.ORDER.slice(0, s.known).map(function (k) { var n = s.stock[k]; return '<button type="button" class="fl-item' + (n ? '' : ' is-out') + '" data-flower="' + k + '" aria-label="' + F[k].many + ', ' + n + ' left, ' + F[k].price + (F[k].price === 1 ? ' coin' : ' coins') + ' each"><b class="fl-n">' + n + '</b>' + B.svg('-30 -42 60 80', 74, B.pail(k, n)) + '<span class="fl-price">' + coin(15) + F[k].price + '</span></button>'; }).join('');
  }
  function drawVase() {
    vase.innerHTML = B.vase(put) + B.heads(put); vase.querySelectorAll('.fl-head').forEach(function (h, i) { h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-label', 'Take out the ' + F[put[i]].name); });
    give.classList.toggle('is-ready', put.length > 0 && ready); if (order && order.kind === 'story' && ready) rules();
    if (order && order.kind === 'pattern' && ready) want.querySelectorAll('[data-slot]').forEach(function (el, i) { el.classList.toggle('is-in', i < put.length); if (order.row && i >= order.show) el.innerHTML = put[i] ? B.pic(put[i], 40) : '<b>?</b>'; });
  }

  // ----- the garden: 4 pots. Every flower asks for water or sun, in its own order -----
  function need(o) { return !o ? '' : o.sad ? 'w' : o.step < F[o.k].needs.length && o.t < 0 ? F[o.k].needs[o.step] : ''; }
  function grown(o) { var n = F[o.k].needs.length; return o.t < 0 ? 3 * o.step / n : 3 * (o.step - 1 + Math.min(1, o.t / GROW)) / n; }
  function open(o) { return !!o && o.step === F[o.k].needs.length && o.t < 0; }
  function drawPot(i) {
    var el = potsBox.children[i], o = s.pots[i], v = !o ? 0 : open(o) ? 3 : Math.min(2, Math.floor(grown(o) + .001)), w = need(o), now = o ? [o.k, v, !!o.sad, w].join() : 'empty'; if (el.dataset.now === now) return; el.dataset.now = now;
    el.className = 'fl-pot' + (o ? open(o) && !o.sad ? ' is-open' : '' : ' is-empty');
    el.setAttribute('aria-label', !o ? 'Empty pot: plant a seed' : F[o.k].name + ', ' + (w ? 'needs ' + (w === 'w' ? 'water' : 'sun') : open(o) ? 'ready to pick' : 'growing'));
    el.innerHTML = B.svg('-36 -74 72 112', 84, B.pot(i, o && o.k, v, o && o.sad)) + (o ? '' : '<b class="fl-plus">+</b>') + (w ? '<span class="fl-need">' + icon(w === 'w' ? B.drop : B.shine, 24) + '</span>' : '');
  }
  function drawPots() { for (var i = 0; i < 4; i++) drawPot(i); }
  function setTool(t) { tool = t; box.querySelectorAll('[data-tool]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tool === t); }); }
  var before = performance.now();
  var ticking = setInterval(function () { if (!box.isConnected) { clearInterval(ticking); return; } // the garden waits when the page is hidden or a window is open
    var now = performance.now(), d = Math.min(400, now - before), changed = false; before = now; if (document.hidden || paused) return;
    s.pots.forEach(function (o) {
      if (!o) return;
      if (o.t >= 0) { o.t += d; if (o.t >= GROW) { o.t = -1; changed = true; if (open(o)) { o.age = 0; tone(SOUND.open); } } }
      else if (open(o) && !o.sad) { o.age += d; if (o.age > FRESH) { o.sad = changed = true; } }
    });
    drawPots(); if (changed) save();
  }, 100);
  potsBox.innerHTML = '<button type="button"></button>'.repeat(4);
  potsBox.addEventListener('click', async function (ev) {
    var el = ev.target.closest('.fl-pot'); if (!el) return; var i = Array.prototype.indexOf.call(potsBox.children, el), o = s.pots[i];
    if (!o) { var k = await plant(); if (k) { s.pots[i] = { k: k, step: 0, t: -1, age: 0, sad: false }; tone(SOUND.pop); drawPot(i); save(); hint('Look at the bubble. It shows what your ' + F[k].name + ' needs.'); } return; }
    var w = need(o), name = F[o.k].name;
    if (w) {
      if (w !== tool) { hint('This ' + name + ' needs ' + (w === 'w' ? 'water. Tap the watering can first.' : 'sun. Tap the sun first.')); tone(SOUND.oops); var b = q('[data-tool=' + w + ']'); b.classList.remove('is-look'); void b.offsetWidth; b.classList.add('is-look'); return; }
      if (o.sad) { o.sad = false; o.age = 0; hint('Much better! The ' + F[o.k].many + ' are happy again.'); } else { o.step++; o.t = 0; hint(w === 'w' ? 'Glug, glug! Watch it grow.' : 'Warm sunshine! Watch it grow.'); }
      tone(SOUND.drip); drawPot(i); el.insertAdjacentHTML('beforeend', '<span class="fl-give-it is-' + w + '" aria-hidden="true"><i></i><i></i><i></i></span>'); save(); return;
    }
    if (!open(o)) { hint('It is growing. Give it a moment.'); return; }
    if (s.stock[o.k] + 3 > STOCK_MAX) { hint('You have lots of ' + F[o.k].many + '. Use some first.'); return; }
    s.stock[o.k] += 3; s.pots[i] = null; tone(SOUND.pop); hint('You picked 3 ' + F[o.k].many + '!'); drawPot(i); drawShelf(); save();
  });
  box.addEventListener('click', function (ev) { var b = ev.target.closest('[data-tool]'); if (b) { setTool(b.dataset.tool); tone(SOUND.pop); } });
  function plant() {
    paused = true; over.hidden = false;
    over.innerHTML = '<div class="fl-card fl-pick" role="dialog" aria-label="What shall we plant?"><h3>What shall we plant?</h3><div>' + B.ORDER.slice(0, s.known).map(function (k) { return '<button type="button" data-pick="' + k + '">' + B.pic(k, 56) + '<span>' + F[k].many + ' <small>(' + s.stock[k] + ' left)</small></span><span class="fl-needs">' + F[k].needs.split('').map(function (n) { return icon(n === 'w' ? B.drop : B.shine, 20); }).join('') + '</span></button>'; }).join('') + '</div></div>';
    over.querySelector('button').focus({ preventScroll: true });
    return new Promise(function (ok) { function end(v) { over.hidden = true; over.innerHTML = ''; over.onclick = over.onkeydown = null; paused = false; ok(v); } over.onclick = function (ev) { var b = ev.target.closest('[data-pick]'); if (b) end(b.dataset.pick); else if (ev.target === over) end(null); }; over.onkeydown = function (ev) { if (ev.key === 'Escape') end(null); }; });
  }

  // ----- what customers ask for. Every kind of puzzle keeps the exact flowers it needs in "list" -----
  function two() { var f = B.ORDER.slice(0, s.known); return [f.splice(any(f.length), 1)[0], f[any(f.length)]]; }
  function chip(label, k, id) { return '<span data-want="' + (id || k) + '">' + (label === '' ? '' : '<b>' + label + '</b>') + B.pic(k, 40) + '</span>'; }
  function newOrder() {
    var d = s.day, kinds = d < 2 ? ['plain'] : d < 3 ? ['plain', 'twice', 'half'] : d < 4 ? ['plain', 'twice', 'half', 'pattern'] : d < 6 ? ['plain', 'twice', 'half', 'pattern', 'more', 'pattern'] : ['twice', 'three', 'half', 'pattern', 'more', 'pattern'], kind = d === 6 && s.served === 1 ? 'three' : d > 6 && s.served === 2 ? 'add' : d === 2 && s.served === 1 ? 'twice' : d === 3 && s.served === 1 ? 'pattern' : d === 4 && s.served === 1 ? 'more' : kinds[any(kinds.length)];
    var z = two(), a = z[0], b = z[1], n, o = { kind: kind, list: {}, paper: d > 1 ? Object.keys(B.PAPERS)[any(4)] : '', ribbon: Object.keys(B.RIBBONS)[any(4)] };
    if (kind === 'twice') { n = d < 6 ? 1 + any(2) : 2 + any(2); o.list[a] = n; o.list[b] = n * 2; o.text = word(a, n) + ', and twice as many ' + F[b].many + ', please!'; o.chips = chip(n, a) + chip('?', b); o.help = 'Twice as many means the same number, two times.'; }
    // the numbers grow every day, the bouquet does not
    else if (kind === 'add') { n = 3 + any(7); var home = d * 2 - 4 + any(d); o.list[a] = n; o.text = 'I have ' + home + ' ' + F[a].many + ' at home. I want ' + (home + n) + '. How many more do I need?'; o.chips = chip(home + ' + ? = ' + (home + n), a); o.help = 'Start at ' + home + ' and count on to ' + (home + n) + '.'; }
    else if (kind === 'three') { n = 1 + any(2); o.list[a] = n; o.list[b] = n * 3; o.text = word(a, n) + ', and three times as many ' + F[b].many + ', please!'; o.chips = chip(n, a) + chip('?', b); o.help = 'Three times as many means the same number, three times.'; }
    else if (kind === 'half') { n = d < 7 ? 2 + any(d < 5 ? 2 : 3) : 3 + any(3); o.list[a] = o.list[b] = n; o.text = n * 2 + ' flowers, please! Half ' + F[a].many + ', half ' + F[b].many + '.'; o.chips = '<span class="fl-total"><b>' + n * 2 + '</b></span>' + chip('½', a) + chip('½', b); o.help = 'Half means both have the same number.'; }
    else if (kind === 'more') { n = 2 + any(3); var m = d < 6 ? 1 : 2 + (d > 7 ? any(2) : 0); if (n * 2 + m > MOST) m = 2; o.list[a] = n + m; o.list[b] = n; o.text = n * 2 + m + ' flowers, please! ' + m + ' more ' + (m === 1 ? F[a].name : F[a].many) + ' than ' + F[b].many + '.'; o.chips = '<span class="fl-total"><b>' + (n * 2 + m) + '</b></span>' + chip('+' + m, a) + chip('?', b); o.help = 'Make them equal, then add ' + m + ' more ' + (m === 1 ? F[a].name : F[a].many) + '.'; }
    else if (kind === 'pattern') { var P = d < 5 ? [[0, 1, 0, 1, 0, 1]] : [[0, 1, 0, 1, 0, 1], [0, 0, 1, 0, 0, 1], [0, 1, 1, 0, 1, 1]], third = B.ORDER.slice(0, s.known).filter(function (k) { return k !== a && k !== b; }); if (d > 5) P = [[0, 1, 2, 0, 1, 2], [0, 1, 0, 2, 0, 1], [0, 0, 1, 0, 0, 1]].filter(function (x, i) { return d < 8 || i < 2; }); z[2] = third[any(third.length)]; o.row = P[any(P.length)].map(function (i) { return z[i]; }); o.show = o.row[3] === z[2] ? 5 : o.row[1] === b && o.row[2] === a ? 3 : 4; o.list = count(o.row); o.text = 'Can you finish my pattern?'; o.chips = o.row.map(function (k, i) { return '<span data-slot="' + i + '">' + (i < o.show ? B.pic(k, 40) : '<b>?</b>') + '</span>'; }).join(''); o.help = 'Tap all 6 flowers in order, from the start.'; }
    else { var f = B.ORDER.slice(0, s.known), c = d < 2 ? (s.served ? 2 : 1) : d < 4 ? 2 : 2 + any(2), left = Math.min(9, 4 + d); while (c-- > 0 && left > 0) { var k = f.splice(any(f.length), 1)[0]; n = Math.min(left, 1 + any(d < 2 ? 3 : 4)); left -= n; o.list[k] = n; } o.text = Object.keys(o.list).map(function (k) { return word(k, o.list[k]); }).join(', ').replace(/, ([^,]*)$/, ' and $1') + ', please!'; o.chips = Object.keys(o.list).map(function (k) { return chip(o.list[k], k); }).join(''); o.help = ''; }
    return o;
  }
  var STORIES = [
    ['My grandma is sick.', 'She', 'Get well soon!'], ['It is my mom\'s birthday!', 'She', 'Happy birthday!'], ['My teacher helped me read.', 'He', 'Thank you!'], ['I broke my friend\'s toy.', 'He', 'I am sorry!'],
    ['My sister won her race!', 'She', 'Well done!'], ['My friend is moving away.', 'She', 'I will miss you!'], ['My dad cooks for us every day.', 'He', 'Thank you!'], ['My brother is in hospital.', 'He', 'Get well soon!'], ['It is grandpa\'s birthday!', 'He', 'Happy birthday!']
  ], CARDS = ['Get well soon!', 'Happy birthday!', 'Thank you!', 'I am sorry!', 'Well done!', 'I will miss you!'];
  // what they like: [in the story, the rule on the list, the check, what to do when it is not right]
  var LIKES = [['big bouquets', '6 or more flowers', function (l) { return l.length >= 6; }, 'A big bouquet has 6 or more flowers. Add some more!'], ['small bouquets', '3 or 4 flowers', function (l) { return l.length >= 3 && l.length <= 4; }, 'A small bouquet has 3 or 4 flowers. Tap a flower in the vase to put it back.'], ['many different flowers', '3 or more kinds', function (l) { return Object.keys(count(l)).length >= 3; }, 'Use 3 or more different kinds of flowers.'],
    // these come from day 6
    ['exactly 8 flowers', 'Exactly 8 flowers', function (l) { return l.length === 8; }, 'Count the flowers in the vase. You need exactly 8.'], ['just 2 kinds of flowers', '2 kinds of flowers', function (l) { return Object.keys(count(l)).length === 2 && l.length >= 4; }, 'Use just 2 kinds, and 4 or more flowers.'], ['an even number of flowers', '2, 4, 6, 8 or 10 flowers', function (l) { return l.length > 3 && l.length % 2 === 0; }, 'Even means every flower has a friend. Try 4, 6, 8 or 10.']];
  function lovely(l) { return l.length >= 3 && l.filter(function (k) { return F[k].color === order.color; }).length * 2 >= l.length; }
  function rules() { want.querySelectorAll('[data-rule]').forEach(function (el, i) { el.classList.toggle('is-ok', i ? order.like[2](put) : lovely(put)); }); }
  function story() {
    var i; do { i = any(STORIES.length); } while (i === lastStory); lastStory = i;
    var t = STORIES[i], colors = B.ORDER.slice(0, s.known).map(function (k) { return F[k].color; }), color = colors[any(colors.length)], like = LIKES[s.day < 6 ? any(3) : 2 + any(4)], cards = [t[2]];
    while (cards.length < 3) { var x = CARDS[any(CARDS.length)]; if (cards.indexOf(x) < 0) cards.push(x); } cards.sort(function () { return Math.random() - .5; });
    return { kind: 'story', she: t[1], color: color, like: like, card: t[2], cards: cards, text: t[0] + ' ' + t[1] + ' loves ' + color + ' flowers and ' + like[0] + '.', chips: '<span class="fl-rule" data-rule><i></i>Half or more ' + color + '</span><span class="fl-rule" data-rule><i></i>' + like[1] + '</span>', slips: 0, paper: '', ribbon: '' };
  }

  // ----- the customers -----
  function bubble(text, chips) { say.hidden = false; say.querySelector('p').textContent = text; want.innerHTML = chips || ''; want.classList.toggle('is-row', !!order && order.kind === 'pattern' && !!chips); say.classList.remove('is-new'); void say.offsetWidth; say.classList.add('is-new'); }
  async function nextGuest() {
    ready = false; put = []; order = null; drawVase(); top(); say.hidden = true;
    var special = s.served === PER_DAY - 1, n; do { n = any(B.GUESTS.length); } while (n === last); last = n;
    who.innerHTML = ART.at(92, 168, 1.1, B.guest(n)); who.classList.remove('is-happy', 'is-here');
    await wait(350); tone(SOUND.bell); who.classList.add('is-here'); await wait(750);
    order = special ? story() : newOrder(); bubble(order.text, order.chips); ready = true; drawVase();
    hint(special ? 'You choose! Make something that will make ' + (order.she === 'She' ? 'her' : 'him') + ' smile.' : s.day === 1 && !s.served ? 'Tap the flowers they want, then tap Wrap it!' : s.day === 1 && s.served === 1 ? 'Running low? Tap an empty pot to plant more.' : order.help || 'Make the bouquet for ' + B.GUESTS[n].name + '.');
  }
  function wrong() {
    if (order.kind === 'story') { // both rules must be right. A mistake costs one heart
      if (put.length < 3) return 'Pick at least 3 flowers.';
      var no = !order.like[2](put) ? order.like[3] : !lovely(put) ? order.she + ' loves ' + order.color + '. At least half of the flowers must be ' + order.color + '.' : ''; if (no) order.slips++; return no;
    }
    if (order.kind === 'pattern') return put.join() === order.row.join() ? '' : put.length < order.row.length ? 'The pattern needs ' + order.row.length + ' flowers. Keep going!' : 'Look at the pattern again, from the start.';
    var have = count(put), bad = Object.keys(order.list).filter(function (k) { return have[k] !== order.list[k]; }), extra = put.some(function (k) { return !order.list[k]; });
    if (order.kind === 'plain') bad.forEach(function (k) { q('[data-want="' + k + '"]').classList.add('is-wrong'); });
    return bad.length || extra ? extra ? 'Tap a flower in the vase to put it back.' : order.help || 'Count the flowers and try again.' : '';
  }
  give.addEventListener('click', function () {
    if (!ready) return; if (!put.length) { hint('The vase is empty. Tap some flowers first.'); tone(SOUND.oops); return; }
    if (order.kind !== 'pattern') bubble(order.text, order.chips);
    var no = wrong(); if (no) { tone(SOUND.oops); say.querySelector('p').textContent = 'Oops, not quite! ' + order.text; if (order.kind === 'story') rules(); hint(no); return; }
    wrap();
  });
  shelf.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-flower]'); if (!b || !ready) return; var k = b.dataset.flower;
    if (!s.stock[k]) { hint('No ' + F[k].many + ' left. Plant some in an empty pot!'); tone(SOUND.oops); return; }
    if (put.length >= MOST) { hint('The vase is full.'); return; }
    s.stock[k]--; put.push(k); tone(SOUND.pop); drawShelf(); drawVase(); save();
  });
  function back(ev) { var h = ev.target.closest('.fl-head'); if (!h || !ready) return; s.stock[put.splice(Number(h.dataset.head), 1)[0]]++; tone(SOUND.pop); drawShelf(); drawVase(); save(); }
  vase.addEventListener('click', back); vase.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); back(ev); } });

  // ----- the wrapping table: paper, ribbon, and a card for the story customers -----
  function wrap() {
    paused = true; over.hidden = false; var pick = { paper: '', ribbon: '', card: '' }, st = order.kind === 'story';
    var ask = st ? order.text : 'A ' + order.ribbon + ' ribbon' + (order.paper ? ' and ' + order.paper + ' paper' : '') + ', please!';
    over.innerHTML = '<div class="fl-card" role="dialog" aria-label="Wrap the bouquet"><h3>Wrap it up!</h3><p class="fl-ask">' + (st ? '' : B.ribbonPic(order.ribbon, 34) + (order.paper ? B.paperPic(order.paper, 30) : '')) + '<span>' + ask + '</span></p><div class="fl-table"><div class="fl-big"></div><div class="fl-sets"><div>' + Object.keys(B.PAPERS).map(function (k) { return '<button type="button" data-paper="' + k + '" aria-label="' + k + ' paper">' + B.paperPic(k, 46) + '</button>'; }).join('') + '</div><div>' + Object.keys(B.RIBBONS).map(function (k) { return '<button type="button" data-ribbon="' + k + '" aria-label="' + k + ' ribbon">' + B.ribbonPic(k, 50) + '</button>'; }).join('') + '</div>' + (st ? '<div class="fl-cards">' + order.cards.map(function (t) { return '<button type="button" data-card="' + t + '">' + t + '</button>'; }).join('') + '</div>' : '') + '</div></div><p class="fl-note" aria-live="polite">' + (st ? 'Choose the paper, the ribbon and a card.' : order.paper ? 'Choose the paper and the ribbon.' : 'Any paper you like! Then the ribbon.') + '</p><button type="button" class="fl-go" data-done>Give it!</button></div>';
    var big = over.querySelector('.fl-big'), note = over.querySelector('.fl-note');
    function draw() {
      big.innerHTML = B.svg(put.length > 6 ? '-74 -94 148 180' : put.length > 3 ? '-66 -72 132 158' : '-62 -58 124 146', 210, B.bouquet(put, pick.paper, pick.ribbon) + (pick.card ? '<g transform="translate(17 30) rotate(8)"><rect x="-2" y="-9" width="42" height="24" rx="3" fill="#fff" stroke="#514168" stroke-width="2"/><path d="M4 -2 H34 M4 4 H26" stroke="#CDB9F2" stroke-width="2.4" stroke-linecap="round"/><path d="' + ART.heart + '" transform="translate(32 6) scale(.42)" fill="#FA9E88"/></g>' : ''));
      ['paper', 'ribbon', 'card'].forEach(function (t) { over.querySelectorAll('[data-' + t + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[t] === pick[t]); }); });
    }
    draw(); over.querySelector('[data-paper]').focus({ preventScroll: true });
    over.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (!('done' in b.dataset)) { ['paper', 'ribbon', 'card'].forEach(function (t) { if (b.dataset[t]) pick[t] = b.dataset[t]; }); note.textContent = ''; tone(SOUND.pop); draw(); return; }
      var no = !pick.paper ? 'Choose a paper first.' : !pick.ribbon ? 'Now choose a ribbon.' : st && !pick.card ? 'Now choose a card.' : order.paper && pick.paper !== order.paper ? 'Oops, not quite! They want ' + order.paper + ' paper.' : order.ribbon && pick.ribbon !== order.ribbon ? 'Oops, not quite! They want a ' + order.ribbon + ' ribbon.' : st && pick.card !== order.card ? 'Oops! "' + pick.card + '" does not fit. Read the story again.' : '';
      if (no) { if (st && pick.paper && pick.ribbon && pick.card) order.slips++; note.textContent = no; tone(SOUND.oops); return; }
      over.hidden = true; over.innerHTML = ''; over.onclick = null; paused = false; paid(pick);
    };
  }
  var THANKS = ['They are beautiful!', 'They smell so good!', 'Wow, thank you!', 'You have magic hands!', 'I love them!'];
  async function paid(pick) {
    ready = false; var amount, thanks, st = order.kind === 'story';
    if (st) {
      var n = Math.max(0, 3 - order.slips); amount = 5 + n; thanks = 'It is perfect! ' + order.she + ' will be so happy!';
      hint(n === 3 ? 'You listened so well! 3 out of 3 hearts.' : n + ' out of 3 hearts. You fixed it, and it is just right now!');
    } else { amount = put.reduce(function (n, k) { return n + F[k].price; }, 0) + (order.kind === 'plain' ? 0 : 1); thanks = THANKS[any(THANKS.length)]; hint(order.kind === 'plain' ? 'What a pretty bouquet!' : 'You solved it! +1 coin.'); }
    s.coins += amount; s.today += amount; s.served++; var flowers = put; put = []; save(); tone(SOUND.coins);
    who.insertAdjacentHTML('beforeend', ART.at(132, 160, .8, B.bouquet(flowers, pick.paper, pick.ribbon))); who.classList.add('is-happy'); bubble(thanks); vase.innerHTML = B.vase([]); give.classList.remove('is-ready');
    var pay = q('.fl-pay'); pay.innerHTML = coin(30) + '<b>+' + amount + '</b>'; pay.classList.remove('is-up'); void pay.offsetWidth; pay.classList.add('is-up'); top();
    await wait(st ? 3000 : 2000); say.hidden = true; who.classList.remove('is-here'); await wait(650); if (s.served >= PER_DAY) endDay(); else nextGuest();
  }

  // ----- the end of the day: a new flower opens -----
  function endDay() {
    paused = true; order = null; top(); tone(SOUND.day); var fresh = B.ORDER[s.known], made = s.today, was = s.day; if (fresh) { s.known++; s.stock[fresh] = 4; } s.day++; s.served = 0; s.today = 0; save(); JOB.close('Florist', was);
    over.hidden = false;
    over.innerHTML = '<div class="fl-card" role="dialog" aria-label="Day ' + was + ' is done"><h3>Day ' + was + ' is done!</h3><p class="fl-made">You made ' + coin(26) + '<b>' + made + '</b></p>' + (fresh ? '<div class="fl-new">' + B.pic(fresh, 76) + '<span>New flower:<b>' + F[fresh].many + '</b><span class="fl-needs">needs ' + F[fresh].needs.split('').map(function (n) { return icon(n === 'w' ? B.drop : B.shine, 22); }).join('') + '</span></span></div>' : '<p class="fl-small">You have every flower! The puzzles keep coming.</p>') + '<div><button type="button" class="fl-go" data-open>Close the shop</button></div></div>';
    over.querySelector('[data-open]').focus({ preventScroll: true });
    over.onclick = function (ev) { if (!ev.target.closest('[data-open]')) return; closed(); };
  }
  // closed for 12 hours, with a real-life mission from Hoot
  async function closed() { paused = true; await JOB.mission(over, 'Florist', 'The flower shop', s.day); paused = false; drawShelf(); nextGuest(); }

  phone.addEventListener('change', fit); fit(); setTool('w'); top(); drawShelf(); drawPots(); if (JOB.waiting('Florist')) closed(); else if (s.served >= PER_DAY) endDay(); else nextGuest();
  return { state: s, order: function () { return order; }, put: function () { return put; }, isReady: function () { return ready; } };
}
