// Hoot's Classroom: help the pupils with their hands up, and notice the one who looks sad. One short day of 5 pupils, then it closes (jobkit.js).
function startTeacher(box) {
  var A = ART, K = A.K, T = A.T, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, mix = A.mix, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone;
  var M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', FONT = 'font-family="Fredoka,sans-serif" font-weight="600"';

  // ----- small pictures for the spelling words, about 60 wide, the middle is 0,0 -----
  var PIC = {
    CAT: function () { return p('M-19 -8 L-17 -25 L-6 -16 H6 L17 -25 L19 -8 C22 12 12 20 0 20 C-12 20 -22 12 -19 -8 Z', '#F2B06A', M) + c(-8, -1, 2.4, K, '') + c(8, -1, 2.4, K, '') + p('M-3 5 H3 L0 8 Z', '#EF6A6A', M) + p('M-6 12 Q-3 14 0 9 Q3 14 6 12', 'none', M) + ln('M-14 6 H-25 M-14 10 L-24 14 M14 6 H25 M14 10 L24 14', K, 1.6); },
    SUN: function () { return many(8, function (i) { return '<g transform="rotate(' + i * 45 + ')">' + ln('M0 -19 V-26', '#F2A93C', 5) + '</g>'; }) + c(0, 0, 14, '#FFD25E', M) + c(-5, -2, 1.7, K, '') + c(5, -2, 1.7, K, '') + p('M-4 4 Q0 8 4 4', 'none', M); },
    CUP: function () { return p('M13 -8 C28 -10 28 10 11 9', 'none', 'stroke="' + K + '" stroke-width="7"') + p('M13 -8 C28 -10 28 10 11 9', 'none', 'stroke="#9CC4F4" stroke-width="3"') + p('M-17 -15 H15 L11 19 H-13 Z', '#9CC4F4', M) + ln('M-14.6 -2 H12.6', '#fff', 5) + e(-1, -15, 16, 4, '#8A5A44', M); },
    HAT: function () { return e(0, 12, 28, 7, '#F6CF7A', M) + p('M-16 11 C-17 -22 17 -22 16 11 C8 15 -8 15 -16 11 Z', '#F9DC97', M) + p('M-16 11 C-8 15 8 15 16 11 L16 3 C8 7 -8 7 -16 3 Z', '#6DBB92', M); },
    BUS: function () { return r(-27, -17, 54, 31, 6, '#FFC94F', M) + many(3, function (i) { return r(-22 + i * 15, -12, 12, 11, 2, '#CFEAF7', M); }) + ln('M-26 5 H26', '#E5863C', 3) + c(-14, 15, 6, '#6F6188', M) + c(14, 15, 6, '#6F6188', M) + c(-14, 15, 2, '#fff', '') + c(14, 15, 2, '#fff', ''); },
    BEE: function () { return e(-5, -15, 7, 11, '#E3F3FC', M) + e(8, -15, 7, 11, '#E3F3FC', M) + e(0, 2, 22, 14, '#FFD25E', M) + ln('M-1 -10 V14 M9 -9 V13', K, 5) + c(-13, 0, 2, K, '') + p('M-16 6 Q-13 9 -10 6', 'none', M) + ln('M-14 -10 q-2 -7 -8 -8', K, 2) + p('M22 0 L28 2 L22 5 Z', K, ''); },
    STAR: function () { return at(0, 0, 2.7, p(A.star, '#FFD25E', 'stroke="' + K + '" stroke-width=".8" stroke-linejoin="round"')); },
    MOON: function () { return p('M8 -24 C-12 -24 -22 -10 -20 4 C-18 20 0 28 16 20 C0 16 -6 6 -4 -6 C-2 -16 2 -21 8 -24 Z', '#FFE08A', M) + at(16, -8, .7, p(A.star, '#FFC94F', M)); },
    CAKE: function () { return r(-22, -2, 44, 22, 3, '#F9DFB6', M) + p('M-22 -2 C-22 -12 22 -12 22 -2 V4 q-4 7 -8 1 q-4 8 -9 0 q-5 7 -9 0 q-5 7 -9 0 q-5 5 -9 -1 Z', '#FA9E88', M) + r(-2, -21, 4, 12, 1, '#9CC4F4', M) + p('M0 -29 C5 -24 4 -21 0 -21 C-4 -21 -5 -24 0 -29 Z', '#FFC94F', M); },
    FROG: function () { return c(-11, -13, 7.6, '#8FD08F', M) + c(11, -13, 7.6, '#8FD08F', M) + e(0, 3, 24, 17, '#8FD08F', M) + c(-11, -14, 2.6, K, '') + c(11, -14, 2.6, K, '') + p('M-12 6 Q0 16 12 6', 'none', M); },
    FISH: function () { return p('M14 0 L28 -13 V13 Z', '#FA9E88', M) + p('M-26 0 C-14 -20 10 -18 18 0 C10 18 -14 20 -26 0 Z', '#FFB59C', M) + c(-14, -3, 2.4, K, '') + ln('M-3 -10 Q3 0 -3 10 M6 -8 Q11 0 6 8', '#fff', 3); },
    TREE: function () { return r(-4, 4, 8, 20, 1, '#B98055', M) + p('M0 -27 C12 -28 18 -18 15 -12 C25 -8 21 8 10 8 H-10 C-21 8 -25 -8 -15 -12 C-18 -18 -12 -28 0 -27 Z', '#7CC48F', M) + ln('M-8 -14 q4 -6 9 -5', '#CDEBCF', 3); },
    BOOK: function () { return JOB.ART_FOR.read(); }
  };
  var HAND = p('M-6 14 V2 C-13 0 -13 -7 -7 -6 V-13 C-7 -17 -2 -17 -2 -13 V-15 C-2 -19 3 -19 3 -15 V-12 C3 -15 8 -15 8 -11 V3 C8 8 6 11 5 14 Z', '#FFE3B8', M);

  // ----- the classroom: 640 x 262. The phone shows the middle -----
  function shelfBooks(x, y, w, seed) { var o = '', a = x, i = 0; while (a < x + w - 6) { var b = 6 + mix(i, seed) * 5, h = 20 + mix(i, seed + 9) * 9; if (a + b > x + w) break; o += r(a, y - h, b, h, 1, ['#E77B6A', '#5E9ED0', '#F2C14E', '#6DBB92', '#B596E0', '#F0A067'][Math.floor(mix(i, seed + 4) * 6)], T); a += b + .8; i++; } return o; }
  var X = [168, 244, 320, 396, 472], Y = 192;
  var SCENE = A.grad('tcw', '#FFEFC2', '#FFF8E2') + r(0, 0, 640, 262, 0, 'url(#tcw)', '') + many(76, function (i) { return c((i % 19) * 35 + (Math.floor(i / 19) % 2) * 17, 34 + Math.floor(i / 19) * 30, 1.7, '#F7DB92', ''); }) +
    r(0, 150, 640, 50, 0, '#B9DDCB', '') + ln('M0 150 H640', '#86BDA5', 4) + many(16, function (i) { return ln('M' + (20 + i * 40) + ' 156 V194', '#A5D0BC', 2); }) + r(0, 196, 640, 8, 0, '#E7BE8B', '') + r(0, 204, 640, 58, 0, '#F0CE9E', '') + many(17, function (i) { var x = 320 + (i - 8) * 44; return ln('M' + x + ' 204 L' + (320 + (i - 8) * 60) + ' 262', '#DDB57F', 1.6); }) +
    // chalkboard
    r(160, 24, 320, 122, 5, '#CF9A62') + r(168, 32, 304, 104, 3, '#5C9E87', T) + p('M168 116 C230 100 300 130 472 104 V136 H168 Z', 'rgba(255,255,255,.08)', '') + '<g fill="#FFFDF2" ' + FONT + '><text x="186" y="66" font-size="24">Hello!</text><text x="186" y="100" font-size="24">2 + 3 = 5</text></g>' + ln('M186 74 h64', '#FFE08A', 2.4) + ln('M372 104 V76 L396 56 L420 76 V104 Z M389 104 V88 H403 V104', '#FFE9A8', 3) + c(446, 54, 8, 'none', 'stroke="#FFD96B" stroke-width="3"') + ln('M446 41 v-4 M446 67 v4 M433 54 h-4 M459 54 h4 M437 45 l-3 -3 M455 63 l3 3 M455 45 l3 -3 M437 63 l-3 3', '#FFD96B', 2.6) + ln('M344 104 v-13 M344 91 c-13 -2 -11 -20 0 -20 c11 0 13 18 0 20', '#BFF0CE', 3) + r(280, 141, 80, 8, 3, '#E5B47C', T) + ln('M292 139 h12 M310 139 h8', '#fff', 4) + ln('M328 139 h10', '#FFB5A4', 4) +
    // window, clock and children's pictures
    r(22, 40, 98, 92, 4, '#fff') + A.grad('tcs', '#BFE6F7', '#EAF7E4') + r(30, 48, 82, 76, 2, 'url(#tcs)', T) + A.cloud(54, 66, .9) + p('M30 104 C52 94 78 110 112 96 V124 H30 Z', '#A8D79A', '') + A.tree(92, 108, 1.6, '#7FC48B') + ln('M71 48 V124 M30 84 H112', '#fff', 4) + p('M16 36 H56 C52 70 38 96 22 104 Z', '#FA9E88', T) + p('M126 36 H86 C90 70 104 96 120 104 Z', '#FA9E88', T) + ln('M12 35 H130', '#CF9A62', 6) +
    c(562, 58, 24, '#fff') + many(12, function (i) { return c(562 + 18 * Math.cos(i * .5236), 58 + 18 * Math.sin(i * .5236), 1.4, K, ''); }) + ln('M562 58 V44 M562 58 L571 63', K, 3) +
    // bookcase
    r(536, 98, 96, 128, 4, '#D9A66E') + [[134, 3], [174, 8], [216, 14]].map(function (q) { return r(543, q[0] - 32, 82, 32, 0, '#F7E3C0', T) + shelfBooks(545, q[0], q[1] === 8 ? 44 : 78, q[1]); }).join('') + c(607, 160, 12, '#7CC3E8', T) + p('M598 156 C603 149 610 152 608 157 C604 162 600 161 598 156 Z M608 164 C615 160 619 165 613 169 Z', '#8FD08F', '') + ln('M607 172 V174 M599 174 H615', '#B9793F', 3) +
    A.shade(80, 252, 50, 6) + at(80 - 80 * .92, 118, .92, A.hoot('Teacher')) + A.leafy(518, 232, .8, '#EE9A74') + '<g class="tc-kids"></g>';

  var kit = JOB.run(box, { job: 'Teacher', place: 'The classroom', save: 'kidventure-teacher-preview', scene: SCENE, wide: [0, 0, 640, 262], phone: [122, 0, 396, 262], pay: [288, 64],
    news: function (day) { return { 2: [r(-26, 4, 52, 8, 3, '#E9B66B', M) + [-16, 0, 16].map(function (x) { return c(x, -5, 8, '#F0C27A', M) + c(x - 2, -7, 1.6, '#8A5A44', '') + c(x + 3, -3, 1.6, '#8A5A44', ''); }).join(''), 'Sharing'], 3: [[[-20, 12], [0, 20], [20, 28]].map(function (q, i) { return r(q[0] - 8, 18 - q[1] * 1.3, 16, q[1] * 1.3, 2, ['#9CC4F4', '#FFD25E', '#FA9E88'][i], M); }).join(''), 'Smallest to biggest'], 4: [at(-14, 0, .5, PIC.CAT()) + at(15, 0, .5, PIC.HAT()), 'Words that rhyme'] }[day]; } });
  var s = kit.s, work = kit.work, kids = kit.q('.tc-kids'), say = kit.q('.jg-say'), now = -1, clean = true, busy = false;
  function name(i) { return ANIMALS.names[s.cast[i]]; }

  // ----- the questions. They get a little harder every day -----
  var WORDS = [['CAT', 'SUN', 'CUP', 'HAT', 'BUS', 'BEE'], ['STAR', 'MOON', 'CAKE', 'FROG', 'FISH', 'TREE', 'BOOK']];
  var RHYMES = [['CAT', 'hat', 'dog', 'sun'], ['BEE', 'tree', 'cup', 'fish'], ['STAR', 'car', 'moon', 'bed'], ['MOON', 'spoon', 'star', 'milk'], ['CAKE', 'snake', 'bread', 'cup'], ['FROG', 'log', 'pond', 'green'], ['FISH', 'dish', 'swim', 'frog'], ['SUN', 'run', 'hot', 'sky'], ['BOOK', 'cook', 'read', 'page'], ['HAT', 'bat', 'head', 'sock']];
  // [what they say, [kind words...], [words that would hurt]]
  var SAD = [
    ['Nobody picked me for their team.', ['Come and play with us!', 'That feels bad. I am here with you.'], 'Stop being a baby.'],
    ['I got my sums wrong again.', ['Mistakes help us learn. Let us try together.', 'You kept trying. That is brave!'], 'This is easy. Everyone knows it.'],
    ['I miss my mom.', ['You will see her after school. Want to sit with me?', 'It is okay to miss someone.'], 'Do not think about it.'],
    ['Someone laughed at my drawing.', ['I like how much work you put in.', 'That was not kind of them. Are you okay?'], 'Maybe you should not draw.'],
    ['My best friend is moving away.', ['That is really hard. Do you want to talk?', 'We can make them a card together.'], 'Just find another friend.'],
    ['I am scared to read out loud.', ['We can read it together first.', 'Lots of people feel that way. Take your time.'], 'Hurry up, we are waiting.']
  ];
  function make(kind) {
    var d = s.day, q = { kind: kind }, i, a, b;
    if (kind === 'sums') {
      var top = Math.min(20, 8 + d * 2), used = {}; q.list = [];
      while (q.list.length < (d < 3 ? 3 : 4)) { if (d > 1 && any(2)) { a = 4 + any(top - 4); b = 1 + any(a - 1); i = [a + ' &minus; ' + b, a - b]; } else { a = 1 + any(top - 2); b = 1 + any(top - a); i = [a + ' + ' + b, a + b]; } if (!used[i[0]]) { used[i[0]] = 1; q.list.push([i[0], i[1], i[1]]); } }
      q.bad = any(q.list.length); var right = q.list[q.bad][1]; q.list[q.bad][2] = right + (right > 2 && any(2) ? -1 : 1) * (1 + any(2)); if (q.list[q.bad][2] < 0) q.list[q.bad][2] = right + 1;
      var o = [right, q.list[q.bad][2]]; while (o.length < 3) { a = Math.max(0, right - 3 + any(7)); if (o.indexOf(a) < 0) o.push(a); } o.splice(1, 1); while (o.length < 3) { a = Math.max(0, right - 3 + any(7)); if (o.indexOf(a) < 0 && a !== q.list[q.bad][2]) o.push(a); } q.opts = shuffle(o);
      q.text = 'I did my sums. Can you check them?';
    } else if (kind === 'spell') {
      a = WORDS[d < 3 ? 0 : any(3) ? 1 : 0]; q.word = a[any(a.length)]; b = q.word.split(''); while (b.length < q.word.length + Math.min(3, d)) { i = 'ABDEGHILMNOPRSTW'[any(16)]; if (b.indexOf(i) < 0) b.push(i); } q.tiles = shuffle(b); q.text = 'How do I spell this word?';
    } else if (kind === 'clock') {
      q.h = 1 + any(12); q.m = d < 2 ? 0 : d < 5 ? any(2) * 30 : any(4) * 15; do { q.sh = 1 + any(12); } while (q.sh === q.h); q.text = 'What does the clock look like at ' + words(q.h, q.m) + '?';
    } else if (kind === 'share') {
      q.k = 2 + any(d < 4 ? 2 : 3); q.each = Math.min(5, 2 + Math.floor(d / 3)) + (d > 1 ? any(2) : 0); if (q.k * q.each > 16) q.each = Math.floor(16 / q.k); q.text = 'How do we share ' + q.k * q.each + ' cookies so it is fair?';
    } else if (kind === 'order') {
      q.nums = []; a = Math.min(100, 12 + d * 6); while (q.nums.length < (d < 6 ? 4 : 5)) { i = 1 + any(a); if (q.nums.indexOf(i) < 0) q.nums.push(i); } q.text = 'Can you help me put these in order?';
    } else if (kind === 'rhyme') { a = RHYMES[any(RHYMES.length)]; q.word = a[0]; q.right = a[1]; q.opts = shuffle(a.slice(1)); q.text = 'Which word rhymes with ' + q.word.toLowerCase() + '?'; }
    else { q.i = (d - 1 + any(2)) % SAD.length; a = SAD[q.i]; q.opts = shuffle([a[1][0], a[1][1], a[2]]); q.text = a[0]; }
    return q;
  }
  function words(h, m) { return m === 0 ? h + "\u00a0o'clock" : m === 30 ? 'half past ' + h : m === 15 ? 'quarter past ' + h : 'quarter to ' + (h % 12 + 1); }

  // ----- the pupils -----
  function drawKids() {
    kids.innerHTML = X.map(function (x, i) {
      var done = s.done.indexOf(i) >= 0, sad = s.ask[i].kind === 'kind' && !done, up = !done && !sad;
      return '<g class="tc-kid ' + (done ? 'is-happy' : sad ? 'is-sad' : '') + (i === now ? ' is-on' : '') + '" data-kid="' + i + '"' + (done ? '' : ' role="button" tabindex="0" aria-label="' + name(i) + (sad ? ' looks sad' : ' has a hand up') + '"') + '>' + r(x - 38, 84, 76, 170, 8, 'transparent', '') +
        (up ? '<g class="tc-arm" style="animation-delay:-' + i * .7 + 's">' + ln('M' + (x + 21) + ' 226 C' + (x + 32) + ' 214 ' + (x + 35) + ' 180 ' + (x + 34) + ' 150', K, 13) + ln('M' + (x + 21) + ' 226 C' + (x + 32) + ' 214 ' + (x + 35) + ' 180 ' + (x + 34) + ' 154', '#FFF6E6', 9) + at(x + 35, 140, .95, HAND) + '</g>' : '') +
        at(x, Y, .7, ANIMALS.draw(s.cast[i])) + r(x - 35, 226, 70, 9, 3, i === now ? '#FFD25E' : '#F9DDAE') + r(x - 30, 235, 60, 19, 3, '#E5B47C') + (done ? at(x, 245, .8, p(A.star, '#FFD25E', T)) : ln('M' + (x - 14) + ' 244 H' + (x + 14), '#CF9A62', 3)) + '</g>';
    }).join('');
  }
  function talk(i, t) { kit.say(t); if (i >= 0) say.style.setProperty('--tail', (X[i] - 160) / 320 * 100 + '%'); }
  function rest() {
    now = -1; busy = false; kit.say(''); drawKids(); var left = s.ask.filter(function (q, i) { return q.kind !== 'kind' && s.done.indexOf(i) < 0; }).length;
    kit.hint(left ? 'Tap a pupil with a hand up.' : 'Someone still looks sad. Go and see them.');
    work.innerHTML = '<div class="tc-desk tc-rest"><svg viewBox="-26 -24 52 44" width="82" aria-hidden="true">' + (left ? HAND : at(0, -9, 1.6, p(A.heart, '#FA9E88', 'stroke="' + K + '" stroke-width="1.4"'))) + '</svg><p>' + (left ? 'Who needs help?' : 'Who needs a kind word?') + '</p></div>'; kit.ready = true;
  }
  function begin() {
    if (s.cast.length !== 5 || s.ask.length !== 5) {
      var kinds = ['sums', 'spell', 'clock']; if (s.day > 1) kinds.push('share'); if (s.day > 2) kinds.push('order'); if (s.day > 3) kinds.push('rhyme');
      var fresh = { 2: 'share', 3: 'order', 4: 'rhyme' }[s.day], set = shuffle(kinds).slice(0, 4); while (set.length < 4) set.push(['sums', 'spell'][any(2)]); if (fresh && set.indexOf(fresh) < 0) set[0] = fresh;
      s.cast = shuffle(ANIMALS.names.map(function (n, i) { return i; })).slice(0, 5); s.ask = shuffle(set.concat('kind')).map(make); s.done = []; kit.save();
    }
    kit.top(); rest();
  }
  function open(i) { if (!kit.ready || busy || s.done.indexOf(i) >= 0 || i === now) return; now = i; clean = true; tone(SOUND.pop); drawKids(); talk(i, s.ask[i].text); TASK[s.ask[i].kind](s.ask[i]); }
  function desk(html, tip) { work.innerHTML = '<div class="tc-desk">' + html + '</div>'; kit.hint(tip); }
  function oops(t) { clean = false; tone(SOUND.oops); kit.hint(t); }
  async function win(t) {
    if (busy) return; busy = true; kit.ready = false; var i = now; tone(SOUND.good); kit.hint('Well done!'); talk(i, t);
    work.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    await kit.wait(500); kit.pay(i, kit.fee(clean)); now = -1; drawKids(); await kit.wait(1700);
    if (s.done.length >= kit.PER_DAY) kit.endDay(); else rest();
  }
  function onTap(fn) { work.firstChild.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (b && !b.disabled && !busy) fn(b); }); }

  var TASK = {
    sums: function (q) {
      var found = false;
      desk('<div class="tc-page">' + q.list.map(function (n, i) { return '<button type="button" data-n="' + i + '"><span>' + n[0] + ' =</span><b>' + n[2] + '</b></button>'; }).join('') + '</div><div class="tc-opts"></div>', 'One answer is wrong. Tap it.');
      onTap(function (b) {
        if (b.dataset.n) { if (found) return; if (Number(b.dataset.n) !== q.bad) { b.classList.add('is-ok'); b.disabled = true; oops('That one is right! Look for the wrong one.'); return; }
          found = true; tone(SOUND.pop); b.classList.add('is-bad'); kit.hint('You found it! What is the right answer?'); work.querySelector('.tc-opts').innerHTML = q.opts.map(function (o) { return '<button type="button" class="tc-tile" data-o="' + o + '">' + o + '</button>'; }).join(''); return; }
        if (Number(b.dataset.o) === q.list[q.bad][1]) { var x = work.querySelector('.is-bad'); x.classList.remove('is-bad'); x.classList.add('is-ok'); x.querySelector('b').textContent = b.dataset.o; win('Oh, now I get it. Thank you!'); }
        else { b.disabled = true; oops('Not quite. Count it on your fingers.'); }
      });
    },
    spell: function (q) {
      var at0 = 0;
      desk('<div class="tc-word"><svg viewBox="-34 -34 68 64" width="104" role="img" aria-label="' + q.word.toLowerCase() + '">' + PIC[q.word]() + '</svg><div class="tc-slots">' + q.word.split('').map(function () { return '<i></i>'; }).join('') + '</div></div><div class="tc-opts">' + q.tiles.map(function (l) { return '<button type="button" class="tc-tile" data-l="' + l + '">' + l + '</button>'; }).join('') + '</div>', 'Tap the letters in order.');
      onTap(function (b) { if (b.dataset.l !== q.word[at0]) { oops(at0 ? 'Not that one. Say the word slowly.' : 'Not that one. What sound comes first?'); return; } tone(SOUND.pop); var i = work.querySelectorAll('.tc-slots i')[at0++]; i.textContent = b.dataset.l; i.className = 'is-in'; b.disabled = true; if (at0 === q.word.length) win(q.word + '! I can spell it now!'); });
    },
    clock: function (q) {
      var h = q.sh, m = q.m === 0 ? 30 : 0;
      desk('<div class="tc-clock"><svg viewBox="-54 -54 108 108" width="168" aria-hidden="true">' + c(0, 0, 50, '#FFC94F') + c(0, 0, 43, '#fff', T) + '<g fill="' + K + '" ' + FONT + ' font-size="11.5" text-anchor="middle">' + many(12, function (i) { var a = (i + 1) * Math.PI / 6; return '<text x="' + (34 * Math.sin(a)).toFixed(1) + '" y="' + (4 - 34 * Math.cos(a)).toFixed(1) + '">' + (i + 1) + '</text>'; }) + '</g><g class="tc-h">' + ln('M0 3 V-17', '#E5705F', 5.5) + '</g><g class="tc-m">' + ln('M0 4 V-26', '#3F78B5', 3.6) + '</g>' + c(0, 0, 3.4, K, '') + '</svg><div><div class="tc-turn"><b class="is-hour">Hour</b><button type="button" class="tc-tile" data-h="-1" aria-label="Hour back">&minus;</button><button type="button" class="tc-tile" data-h="1" aria-label="Hour forward">+</button></div><div class="tc-turn"><b class="is-min">Minutes</b><button type="button" class="tc-tile" data-m="-1" aria-label="Minutes back">&minus;</button><button type="button" class="tc-tile" data-m="1" aria-label="Minutes forward">+</button></div><button type="button" class="jg-btn" data-check>Check</button></div></div>', 'Show ' + words(q.h, q.m) + '.');
      function hands() { work.querySelector('.tc-h').style.transform = 'rotate(' + (h * 30 + m / 2) + 'deg)'; work.querySelector('.tc-m').style.transform = 'rotate(' + m * 6 + 'deg)'; } hands();
      var step = s.day < 5 ? 30 : 15;
      onTap(function (b) {
        if (b.dataset.h) h = (h + Number(b.dataset.h) + 11) % 12 + 1; else if (b.dataset.m) m = (m + Number(b.dataset.m) * step + 60) % 60;
        else { if (h === q.h && m === q.m) win("That's " + words(q.h, q.m) + '! Thank you!'); else oops(m !== q.m ? 'Look at the long blue hand. ' + { 0: 'It points to 12.', 15: 'It points to 3.', 30: 'It points to 6.', 45: 'It points to 9.' }[q.m] : 'Look at the short red hand. It shows the hour.'); return; }
        tone(SOUND.pop); hands();
      });
    },
    share: function (q) {
      var left = q.k * q.each, got = Array(q.k).fill(0), who = shuffle(ANIMALS.names.map(function (n, i) { return i; }).filter(function (i) { return s.cast.indexOf(i) < 0; })).slice(0, q.k);
      function ck(x, y, k) { return at(x, y, k, c(0, 0, 9, '#F0C27A', M) + c(-3, -2, 1.7, '#8A5A44', '') + c(3, 2, 1.7, '#8A5A44', '') + c(2, -4, 1.4, '#8A5A44', '')); }
      desk('<svg class="tc-jar" aria-hidden="true"></svg><div class="tc-share"></div><button type="button" class="jg-btn" data-check>Check</button>', 'Tap a friend to give them a cookie.');
      function draw() {
        var j = work.querySelector('.tc-jar'); j.setAttribute('viewBox', '0 0 ' + (q.k * q.each * 22 + 12) + ' 30'); j.style.maxWidth = q.k * q.each * 25 + 'px'; j.innerHTML = r(2, 20, q.k * q.each * 22 + 8, 8, 3, '#E9B66B', M) + many(left, function (i) { return ck(17 + i * 22, 13, 1); });
        work.querySelector('.tc-share').innerHTML = got.map(function (n, i) { return '<div><button type="button" class="tc-friend" data-give="' + i + '" aria-label="Give a cookie to ' + ANIMALS.names[who[i]] + ', who has ' + n + '"><svg viewBox="-54 -106 108 128" width="74">' + ANIMALS.draw(who[i]) + '</svg><svg viewBox="-44 -14 88 30" width="96">' + e(0, 5, 42, 10, '#fff', M) + many(n, function (a) { return ck((a - (n - 1) / 2) * Math.min(15, 66 / n), 0, .8); }) + '</svg></button><button type="button" class="tc-back" data-back="' + i + '"' + (n ? '' : ' disabled') + ' aria-label="Take one back">&minus;</button></div>'; }).join('');
        work.querySelector('[data-check]').disabled = left > 0;
      } draw();
      onTap(function (b) {
        if (b.dataset.give) { if (!left) { kit.hint('No cookies left. Take one back if you need to.'); return; } if (got[b.dataset.give] >= 8) return; got[b.dataset.give]++; left--; }
        else if (b.dataset.back) { got[b.dataset.back]--; left++; }
        else { if (got.every(function (n) { return n === q.each; })) win(q.each + ' each. That is fair!'); else oops('Not fair yet. Everyone needs the same.'); return; }
        tone(SOUND.pop); draw(); kit.hint(left ? 'Tap a friend to give them a cookie.' : 'All shared! Is it fair?');
      });
    },
    order: function (q) {
      var sorted = q.nums.slice().sort(function (a, b) { return a - b; }), n = 0;
      desk('<div class="tc-slots">' + sorted.map(function () { return '<i></i>'; }).join('') + '</div><div class="tc-opts">' + q.nums.map(function (v) { return '<button type="button" class="tc-tile" data-v="' + v + '">' + v + '</button>'; }).join('') + '</div>', 'Start with the smallest number.');
      onTap(function (b) { if (Number(b.dataset.v) !== sorted[n]) { oops('There is a smaller one. Look again.'); return; } tone(SOUND.pop); var i = work.querySelectorAll('.tc-slots i')[n++]; i.textContent = b.dataset.v; i.className = 'is-in'; b.disabled = true; if (n === sorted.length) win('Smallest to biggest. Thank you!'); else kit.hint('What comes next?'); });
    },
    rhyme: function (q) {
      desk('<div class="tc-word"><svg viewBox="-34 -34 68 64" width="104" aria-hidden="true">' + PIC[q.word]() + '</svg><b class="tc-say">' + q.word.toLowerCase() + '</b></div><div class="tc-opts">' + q.opts.map(function (o) { return '<button type="button" class="tc-tile is-word" data-o="' + o + '">' + o + '</button>'; }).join('') + '</div>', 'Say them out loud. Which ones end the same?');
      onTap(function (b) { if (b.dataset.o === q.right) win(q.word.toLowerCase() + ', ' + q.right + '! They rhyme!'); else { b.disabled = true; oops('Not that one. Say "' + q.word.toLowerCase() + ', ' + b.dataset.o + '" out loud.'); } });
    },
    kind: function (q) {
      desk('<div class="tc-kind">' + q.opts.map(function (o, i) { return '<button type="button" data-o="' + i + '">' + o + '</button>'; }).join('') + '</div>', 'What would you say to ' + name(now) + '?');
      onTap(function (b) { if (q.opts[b.dataset.o] === SAD[q.i][2]) { b.disabled = true; oops('That could hurt. How would you feel?'); } else { b.classList.add('is-ok'); win('Thank you. I feel better now.'); } });
    }
  };
  kids.addEventListener('click', function (ev) { var g = ev.target.closest('[data-kid]'); if (g) open(Number(g.dataset.kid)); });
  kids.addEventListener('keydown', function (ev) { var g = ev.target.closest('[data-kid]'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); open(Number(g.dataset.kid)); } });
  kit.start(begin);
  return { state: s, isReady: function () { return kit.ready; }, ask: function () { return s.ask[now]; } };
}
