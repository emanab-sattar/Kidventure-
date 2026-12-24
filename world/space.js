// Hoot's Space Station: join the stars, fill the rocket, find the planet, read a secret message, then build a rocket and fly.
// One short day of 5 customers, then it is closed for 24 hours (jobkit.js).
function startAstronaut(box) {
  var A = ART, K = A.K, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, mix = A.mix, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone, keys = Object.keys;
  var M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', S = M.replace('"2"', '"2.8"'), FONT = 'font-family="Fredoka,sans-serif" font-weight="700"', id = 0;
  function star(x, y, k, f) { return at(x, y, k, p(A.star, f || '#FFE08A', '')); }
  function stars(n, w, h, seed) { return many(n, function (i) { return star((mix(i, seed) * w).toFixed(0), (mix(i, seed + 5) * h).toFixed(0), (.22 + mix(i, seed + 9) * .4).toFixed(2), i % 4 ? '#FFF8DC' : '#FFE08A'); }); }

  // ----- the planets. Each is drawn in a circle of 26 around 0,0 -----
  function ball(f, inside, a) { var u = 'pl' + id++; a = a || 26; return '<clipPath id="' + u + '">' + c(0, 0, a, '#000', '') + '</clipPath>' + c(0, 0, a, f, '') + '<g clip-path="url(#' + u + ')">' + inside + p('M' + a * .3 + ' ' + -a + ' C' + a * .9 + ' ' + -a * .4 + ' ' + a * .7 + ' ' + a * .8 + ' ' + -a * .5 + ' ' + a + ' H' + a + ' V' + -a + ' Z', 'rgba(60,45,110,.16)', '') + '</g>' + c(0, 0, a, 'none', S) + p('M' + -a * .62 + ' ' + -a * .3 + ' C' + -a * .5 + ' ' + -a * .62 + ' ' + -a * .24 + ' ' + -a * .72 + ' ' + -a * .06 + ' ' + -a * .74, 'none', 'stroke="rgba(255,255,255,.75)" stroke-width="3" stroke-linecap="round"'); }
  function crater(l, f) { return l.map(function (q) { return e(q[0], q[1], q[2], q[2] * .8, f, ''); }).join(''); }
  function land() { return p('M-22 -14 C-14 -24 2 -22 2 -14 C2 -6 -8 -8 -8 0 C-10 8 -20 4 -22 -14 Z M6 0 C14 -8 26 -4 24 6 C20 16 10 20 6 12 C4 8 2 4 6 0 Z M8 -22 C14 -22 18 -18 16 -14 C10 -12 6 -18 8 -22 Z M-14 16 C-6 12 0 18 -4 24 H-14 Z', '#8CCB8E', ''); }
  var PLANET = {
    Mercury: [.5, function () { return ball('#C3BCC6', crater([[-9, -4, 5], [8, -10, 4], [6, 9, 6], [-8, 13, 3]], '#A79FAF')); }, 'Mercury is the closest to the sun.'],
    Venus: [.72, function () { return ball('#F8D28B', ln('M-26 -10 C-10 -18 6 -2 26 -12 M-26 4 C-8 -4 8 12 26 2 M-22 17 C-8 11 6 21 20 14', '#E9B45F', 4.4)); }, 'Venus is the hottest planet.'],
    Earth: [.76, function () { return ball('#7DBDF2', land() + ln('M-24 -2 q8 -5 15 0 M4 -6 q8 -4 14 0 M-6 12 q6 -4 12 0', '#fff', 3.4)); }, 'Earth is our home.'],
    Mars: [.6, function () { return ball('#EE8763', crater([[-8, 4, 6], [10, -6, 4.6], [6, 13, 4]], '#D66E4C') + e(0, -25, 12, 5, '#fff', '')); }, 'Mars is the red planet.'],
    Jupiter: [1.12, function () { return ball('#F6D9B2', ln('M-28 -13 H28', '#DFA476', 6) + ln('M-28 -2 H28', '#EDC094', 4) + ln('M-28 9 H28', '#D99A6C', 6) + ln('M-28 19 H28', '#EDC094', 4) + e(9, 9, 7, 4.6, '#E5735B', M)); }, 'Jupiter is the biggest planet.'],
    Saturn: [.92, function () { return p('M-41 9 C-48 -2 -20 -14 0 -9 M41 -9 C48 2 20 14 0 9', 'none', 'stroke="none"') + '<g transform="rotate(-16)">' + e(0, 0, 41, 11, '#F9D9A0', S) + '</g>' + ball('#F9C878', ln('M-24 -8 H24', '#E7AE59', 4) + ln('M-26 11 H26', '#FFE0A6', 5), 22) + '<g transform="rotate(-16)">' + p('M-41 0 C-41 15 41 15 41 0 C41 -2 38 -4 34 -5 C32 5 -32 5 -34 -5 C-38 -4 -41 -2 -41 0 Z', '#FBE3B4', S) + p('M-37 3 C-28 11 28 11 37 3', 'none', 'stroke="#DDA85C" stroke-width="2"') + '</g>'; }, 'Saturn has big, beautiful rings.'],
    Uranus: [.86, function () { return p('M-3 -36 C-12 -36 -12 36 -3 36', 'none', 'stroke="' + K + '" stroke-width="5"') + ball('#A6E3E4', ln('M-26 -7 H26', '#C6F0EF', 5) + ln('M-26 9 H26', '#8BD2D5', 4), 22) + p('M-3 -36 C8 -36 8 36 -3 36', 'none', 'stroke="' + K + '" stroke-width="5"') + p('M-3 -36 C8 -36 8 36 -3 36', 'none', 'stroke="#EAFBFB" stroke-width="2"'); }, 'Uranus rolls on its side, like a ball.'],
    Neptune: [.84, function () { return ball('#6F93EA', ln('M-26 -9 C-10 -14 8 -4 26 -10 M-26 8 C-8 3 8 14 26 7', '#93B1F5', 4) + e(-6, 1, 6, 3.4, '#4E70C9', '')); }, 'Neptune is the farthest from the sun.'],
  };
  var ASK = { Saturn: [1, 'I want to see the planet with big rings!'], Mars: [1, 'I want to visit the red planet!'], Jupiter: [1, 'I want to go to the biggest planet!'], Earth: [1, 'I miss home. Which planet do we live on?'], Mercury: [2, 'I want to go to the planet closest to the sun!'], Neptune: [2, 'I want to go to the farthest planet from the sun!'], Venus: [3, 'I am always cold. Which planet is the hottest?'], Uranus: [3, 'Which planet rolls on its side?'] };
  function moon(k) { return ball('#EDE9F2', crater([[-9, -6, 5], [9, -2, 6.4], [-4, 12, 4.4], [12, 14, 3]], '#D2CBDD')); }

  // ----- the rocket. It stands on 0,0 and is about 190 tall. The passengers look out of the windows -----
  var HUE = { white: ['White', '#FFFDF8'], coral: ['Coral', '#F98F7C'], sky: ['Blue', '#8DB6F4'], mint: ['Mint', '#A6DFC2'], sun: ['Yellow', '#FFD76B'], lilac: ['Purple', '#C6B2F3'] };
  var MARK = { star: ['Star', function (f) { return p(A.star, f, M); }], heart: ['Heart', function (f) { return at(0, -4, .95, p(A.heart, f, M)); }], bolt: ['Lightning', function (f) { return p('M3 -11 L-7 2 H0 L-3 11 L8 -3 H1 Z', f, M); }], flower: ['Flower', function (f) { return many(6, function (i) { return c((6 * Math.cos(i * 1.047)).toFixed(1), (6 * Math.sin(i * 1.047)).toFixed(1), 4.4, f, M); }) + c(0, 0, 3.6, '#FFF3C2', M); }] };
  function rocket(q, o) {
    q = q || {}; o = o || {}; var b = (HUE[q.body] || HUE.white)[1], f = (HUE[q.fins] || HUE.coral)[1], d = 'M0 -192 C26 -168 37 -128 37 -88 C37 -58 32 -34 25 -18 H-25 C-32 -34 -37 -58 -37 -88 C-37 -128 -26 -168 0 -192 Z', u = 'rk' + id++;
    function port(y, a, who) { var z = 'po' + id++; return '<clipPath id="' + z + '">' + c(0, y, a, '#000', '') + '</clipPath>' + c(0, y, a + 4, '#FFCF5C', S) + c(0, y, a, '#CDEBFA', M) + (who === undefined ? p('M' + -a * .5 + ' ' + (y + 1) + ' C' + -a * .5 + ' ' + (y - a * .5) + ' ' + -a * .2 + ' ' + (y - a * .6) + ' 1 ' + (y - a * .6), 'none', 'stroke="#fff" stroke-width="3.4" stroke-linecap="round"') : '<g clip-path="url(#' + z + ')" class="is-happy">' + at(0, y + a * .86, a / 47, ANIMALS.draw(who, true)) + '</g>' + c(0, y, a, 'none', M)); }
    return (o.fire ? '<g class="sp-fire">' + p('M-17 -8 C-26 18 -10 32 0 58 C10 32 26 18 17 -8 Z', '#FBA85C', S) + p('M-9 -8 C-13 10 -5 18 0 34 C5 18 13 10 9 -8 Z', '#FFE58F', '') + '</g>' : '') + p('M-31 -62 C-54 -46 -60 -22 -56 4 C-46 -10 -36 -14 -24 -16 Z M31 -62 C54 -46 60 -22 56 4 C46 -10 36 -14 24 -16 Z', f, S) + p('M-47 -30 C-51 -20 -52 -12 -51 -6 M42 -44 C48 -36 51 -26 52 -18', 'none', 'stroke="rgba(255,255,255,.6)" stroke-width="3.4" stroke-linecap="round"') + p('M-16 -20 H16 L20 -4 H-20 Z', '#8E98B8', S) +
      '<clipPath id="' + u + '">' + p(d, '#000', '') + '</clipPath>' + p(d, b, '') + '<g clip-path="url(#' + u + ')">' + r(-40, -196, 80, 46, 0, f, '') + ln('M-40 -150 H40', K, 2.8) + r(-40, -36, 80, 9, 0, f, '') + p('M14 -200 C28 -150 26 -60 10 -14 H50 V-200 Z', 'rgba(74,48,110,.12)', '') + ln('M-26 -140 C-31 -118 -32 -92 -30 -70', 'rgba(255,255,255,.8)', 5) + '</g>' + p(d, 'none', S) + c(0, -194, 5, '#FFCF5C', M) +
      port(-122, 19, o.crew ? o.crew[0] : undefined) + (o.crew ? port(-74, 17, o.crew[1]) : at(0, -72, 1.5, MARK[q.mark || 'star'][1]((HUE[q.fins] || ['', '#FFCF5C'])[1]))) + p('M-5 -44 H5 L8 6 H-8 Z', f, S);
  }

  // ----- the station: 640 x 262, the phone shows the right side -----
  function panel(x, y, w, h) { return r(x, y, w, h, 14, '#F7F9FF', 'stroke="#C3CCEB" stroke-width="2.4"') + [[10, 10], [w - 10, 10], [10, h - 10], [w - 10, h - 10]].map(function (q) { return c(x + q[0], y + q[1], 2.4, '#C3CCEB', ''); }).join(''); }
  var SCENE = r(0, -60, 640, 330, 0, '#E4EAFC', '') + panel(-10, -50, 160, 230) + panel(158, -50, 128, 230) + panel(294, -50, 170, 230) + panel(472, -50, 180, 230) +
    // the big round window with Earth
    c(300, 72, 78, '#fff', S) + c(300, 72, 67, '#5D68B5', M) + '<clipPath id="spw">' + c(300, 72, 66, '#000', '') + '</clipPath><g clip-path="url(#spw)">' + A.grad('spn', '#5560AE', '#A28FD6') + c(300, 72, 66, 'url(#spn)', '') + at(232, 4, 1, stars(22, 136, 136, 3)) + at(330, 118, 2.1, PLANET.Earth[1]()) + at(262, 44, .42, moon()) + '</g>' + c(300, 72, 67, 'none', M) + many(10, function (i) { var a = i * .628; return c((300 + 72.6 * Math.cos(a)).toFixed(1), (72 + 72.6 * Math.sin(a)).toFixed(1), 2.6, '#FFCF5C', 'stroke="' + K + '" stroke-width="1.2"'); }) +
    // screens over the desk
    r(20, 24, 104, 62, 8, '#fff', S) + r(26, 30, 92, 50, 4, '#5D68B5', M) + p('M32 66 C46 34 60 72 74 50 S98 40 112 54', 'none', 'stroke="#9FF2E4" stroke-width="3" stroke-linecap="round"') + star(44, 42, .5) + star(96, 66, .5) + ln('M0 6 H150 M158 8 H222', '#C3CCEB', 6) +
    r(0, 196, 640, 74, 0, '#C9D2EE', '') + r(0, 188, 640, 9, 0, '#fff', '') + ln('M0 197 H640', '#A3AED6', 2.4) + many(9, function (i) { return ln('M' + (i * 80 - 20) + ' 262 L' + (40 + i * 70) + ' 198', '#B5C0E3', 1.8); }) + ln('M0 224 H640', '#B5C0E3', 1.8) +
    e(312, 243, 92, 17, '#F6A08E', S) + e(312, 243, 77, 12, 'none', 'stroke="#FFF1DC" stroke-width="2.6" stroke-dasharray="7 6"') +
    A.shade(90, 254, 74, 6) + at(90 - 80 * .92, 86, .92, A.hoot('Astronaut')) +
    p('M4 206 C4 196 12 192 22 192 H164 C174 192 180 196 180 206 V212 H4 Z', '#F6A08E', S) + r(12, 212, 158, 54, 4, '#F7F9FF', S) + [['#F4766F', 30], ['#FFD25E', 52], ['#8CCFA0', 74]].map(function (q) { return c(q[1], 234, 6.6, q[0], M); }).join('') + r(94, 224, 62, 22, 6, '#5D68B5', M) + ln('M102 235 h8 l4 -6 l6 12 l4 -6 h22', '#9FF2E4', 2.6);
  var FRONT = r(448, 206, 118, 13, 5, '#F6A08E', S) + r(456, 219, 102, 46, 2, '#F7F9FF', S) + at(507, 242, .5, PLANET.Saturn[1]()) + A.leafy(610, 242, 1.25, '#FFCF5C');
  // a clear helmet for every visitor
  function suit(art) { return art + p('M-30 22 C-18 32 18 32 30 22', 'none', 'stroke="' + K + '" stroke-width="13" stroke-linecap="round"') + p('M-30 22 C-18 32 18 32 30 22', 'none', 'stroke="#fff" stroke-width="7.4" stroke-linecap="round"') + '<ellipse cx="0" cy="-46" rx="64" ry="72" fill="#DDF1FF" fill-opacity=".22" stroke="' + K + '" stroke-width="3"/>' + p('M-50 -68 C-44 -92 -30 -104 -16 -108', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round"') + p('M46 -14 C42 -4 36 4 30 8', 'none', 'stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"'); }

  // ----- star pictures, points in the order they are joined -----
  var SHAPES = {
    kite: [[150, 14], [206, 62], [178, 104], [150, 152], [122, 104], [94, 62]], house: [[92, 152], [92, 78], [150, 22], [208, 78], [208, 152], [150, 152]], boat: [[60, 104], [150, 104], [150, 18], [214, 80], [256, 114], [212, 154], [92, 150]], crown: [[72, 146], [62, 44], [112, 92], [150, 26], [188, 92], [238, 44], [228, 146]],
    fish: [[50, 40], [96, 82], [150, 36], [222, 58], [248, 88], [218, 122], [150, 138], [50, 134]], heart: [[150, 154], [78, 96], [70, 48], [104, 22], [150, 52], [196, 22], [230, 48], [222, 96]], star: [[150, 12], [172, 62], [226, 66], [184, 100], [200, 152], [150, 122], [100, 152], [116, 100], [74, 66], [128, 62]]
  };
  var SIGN = ['M-8 -8 H8 V8 H-8 Z', 'M0 -10 L10 8 H-10 Z', A.star, 'M0 -10 L10 0 L0 10 L-10 0 Z', 'M6 -9 C-8 -9 -11 4 -4 9 C2 12 8 9 10 6 C2 6 -2 -2 6 -9 Z', 'M-3 -10 H3 V-3 H10 V3 H3 V10 H-3 V3 H-10 V-3 H-3 Z', 'M-9 -5 L0 -10 L9 -5 V5 L0 10 L-9 5 Z', 'M-10 -4 H10 L5 8 H-5 Z'], SF = ['#F4766F', '#FFD25E', '#8DB6F4', '#8CCFA0', '#B7A2F0', '#FBA85C', '#7FD3CB', '#F3A6C8'];
  function sign(i, w) { return '<svg viewBox="-13 -13 26 26" width="' + w + '" aria-hidden="true">' + p(SIGN[i], SF[i], M) + '</svg>'; }

  function day(d) {
    var easy = d < 2 ? ['kite', 'house'] : d < 4 ? ['boat', 'crown', 'kite', 'house'] : ['fish', 'heart', 'star', 'crown', 'boat'], sh = easy[any(easy.length)], by = d < 2 ? 1 : d < 3 ? 2 : [2, 5, 10, 3][any(d < 5 ? 3 : 4)];
    var top = d < 3 ? 3 : 5, use = d < 3 ? 2 : 3, cans, goal; do { cans = Array.from({ length: d < 3 ? 4 : 5 }, function () { return 1 + any(top + 2); }); goal = cans.slice(0, use).reduce(function (a, b) { return a + b; }, 0); } while (cans.indexOf(goal) >= 0 || new Set(cans).size < 3); 
    var who = shuffle(keys(ASK).filter(function (k) { return ASK[k][0] <= d; }))[0]; if (d === 2 || d === 3) who = shuffle(keys(ASK).filter(function (k) { return ASK[k][0] === d; }))[0];
    var words = d < 2 ? ['MOON', 'STAR'] : d < 4 ? ['HOME', 'MARS', 'HELLO'] : ['EARTH', 'SPACE', 'HELLO', 'PLANET'], w = words[any(words.length)], back = d > 3, L = w.split('').filter(function (x, i, l) { return l.indexOf(x) === i; }), extra = shuffle('BCDFGIKUWY'.split('')).slice(0, back ? 7 - Math.min(6, L.length) : 6 - Math.min(5, L.length)), key = shuffle(L.concat(extra));
    return shuffle([
      { kind: 'stars', shape: sh, by: by, text: 'My favorite stars look like a ' + sh + '. Can you find them?', bye: 'There it is! So pretty!' },
      { kind: 'fuel', cans: shuffle(cans), goal: goal, text: 'My rocket is empty! It needs exactly ' + goal + ' liters.', bye: 'A full tank! Off I go!' },
      { kind: 'planet', who: who, text: ASK[who][1], bye: 'Yes! Let us go there!' },
      { kind: 'code', word: w, keys: key, back: back, text: 'I got a secret message from space! Can you read it?', bye: 'It says ' + w + '! You did it!' }
    ]).concat({ kind: 'rocket', text: 'We all want to fly tonight! Can you build our rocket?', bye: 'It is perfect! All aboard!' });
  }

  var PLAY = {
    stars: function (q, api) {
      var P = SHAPES[q.shape], n = P.length, got = 0;
      function num(i) { return (i + 1) * q.by; }
      api.desk('<svg class="sp-sky" viewBox="0 0 300 176" role="group" aria-label="The night sky"></svg>', q.by > 1 ? 'Count by ' + q.by + 's: ' + num(0) + ', ' + num(1) + ', ' + num(2) + '... Tap the stars in order.' : 'Tap the stars in order: 1, 2, 3...');
      function draw() {
        api.work.querySelector('.sp-sky').innerHTML = A.grad('sks', '#4F5AA8', '#8F80CC') + r(2, 2, 296, 172, 16, 'url(#sks)', S) + '<g opacity=".55">' + at(6, 6, 1, stars(26, 288, 160, 12)) + '</g>' + (got === n ? p('M' + P.map(function (a) { return a.join(' '); }).join(' L') + ' Z', 'rgba(255,224,138,.35)', '') : '') + ln('M' + P.slice(0, Math.max(1, got)).concat(got === n ? [P[0]] : []).map(function (a) { return a.join(' '); }).join(' L'), '#FFF1B8', 3.4) +
          P.map(function (a, i) { var on = i < got; return '<g role="button" tabindex="' + (on ? -1 : 0) + '" data-i="' + i + '" aria-label="Star ' + num(i) + '">' + c(a[0], a[1], 17, 'rgba(255,255,255,0)', '') + at(a[0], a[1], q.by > 1 ? 1.95 : 1.55, p(A.star, on ? '#FFD25E' : '#fff', 'stroke="' + K + '" stroke-width="1.4" stroke-linejoin="round"')) + (got === n ? '' : '<text x="' + a[0] + '" y="' + (a[1] + 4.4) + '" text-anchor="middle" font-size="' + (num(i) > 9 ? 11.5 : 12.5) + '" fill="' + K + '" ' + FONT + '>' + num(i) + '</text>') + '</g>'; }).join('');
      }
      draw();
      api.onTap(async function (b) { var i = Number(b.dataset.i); if (i < got) return; if (i !== got) { api.oops(got ? 'What comes after ' + num(got - 1) + '?' : 'Start with ' + num(0) + '.'); return; } got++; tone([[523 * Math.pow(1.0905, got), 0, .3], [1046 * Math.pow(1.0905, got), .05, .2, 'sine']]); draw(); if (got === n) { api.busy(true); await api.kit.wait(500); api.busy(false); api.win(q.bye); } });
    },
    fuel: function (q, api) {
      var on = [];
      function sum() { return on.reduce(function (a, i) { return a + q.cans[i]; }, 0); }
      api.desk('<svg class="sp-tank" viewBox="0 0 420 74" role="img" aria-label="The fuel tank"></svg><div class="sp-cans">' + q.cans.map(function (n, i) { return '<button type="button" data-i="' + i + '" aria-label="' + n + ' liters"><svg viewBox="-26 -30 52 58" width="56" aria-hidden="true">' + p('M-19 -14 H4 L18 -4 V22 Q18 26 14 26 H-15 Q-19 26 -19 22 Z', '#F6A08E', S) + p('M-12 -14 V-22 H-1 V-14', 'none', 'stroke="' + K + '" stroke-width="4" stroke-linejoin="round"') + ln('M9 -11 L18 -20', K, 6) + ln('M9 -11 L18 -20', '#FFCF5C', 2.6) + r(-13, -4, 24, 24, 5, '#fff', M) + '<text x="-1" y="14.6" text-anchor="middle" font-size="19" fill="' + K + '" ' + FONT + '>' + n + '</text></svg></button>'; }).join('') + '</div><button type="button" class="jg-btn" data-go>Fill it up</button>', 'Pick cans that make exactly ' + q.goal + '.');
      function draw() { var t = sum(), w = 380 / q.goal, over = t > q.goal; api.work.querySelector('.sp-tank').innerHTML = r(16, 10, 388, 34, 17, '#fff', S) + '<clipPath id="ft">' + r(18, 12, 384, 30, 15, '#000', '') + '</clipPath><g clip-path="url(#ft)">' + r(18, 12, Math.min(384, 4 + t * w), 30, 0, over ? '#F4877C' : '#8CCFA0', '') + ln('M22 19 H' + Math.max(23, Math.min(396, t * w)), t ? 'rgba(255,255,255,.6)' : 'none', 4) + '</g>' + many(q.goal - 1, function (i) { return ln('M' + (20 + (i + 1) * w) + ' 34 V43', K, 1.6); }) + '<text x="210" y="66" text-anchor="middle" font-size="18" fill="' + K + '" ' + FONT + '>' + (on.length ? on.map(function (i) { return q.cans[i]; }).join(' + ') + ' = ' + t : 'Empty') + '</text>'; api.work.querySelectorAll('[data-i]').forEach(function (b) { var x = on.indexOf(Number(b.dataset.i)) >= 0; b.classList.toggle('is-on', x); b.setAttribute('aria-pressed', x); }); api.work.querySelector('[data-go]').disabled = !on.length; }
      draw();
      api.onTap(function (b) {
        if (b.dataset.i) { var i = Number(b.dataset.i), k = on.indexOf(i); if (k >= 0) on.splice(k, 1); else on.push(i); tone([[260 + sum() * 30, 0, .2, 'sine']]); draw(); return; }
        var t = sum(); if (t === q.goal) { api.thing(look(q, 1)); api.win(q.bye); } else api.oops(t > q.goal ? 'Too much! Take ' + (t - q.goal) + ' away.' : 'Not full yet. It needs ' + (q.goal - t) + ' more.');
      });
    },
    planet: function (q, api) {
      api.desk('<div class="sp-all">' + keys(PLANET).map(function (k) { return '<button type="button" data-k="' + k + '"><svg viewBox="-44 -40 88 80" aria-hidden="true">' + at(0, 0, k === 'Saturn' ? 1 : .55 + PLANET[k][0] * .55, PLANET[k][1]()) + '</svg><span>' + k + '</span></button>'; }).join('') + '</div><p class="sp-fact">They are in order, starting from the sun.</p>', 'Tap the right planet.');
      api.onTap(function (b) { var k = b.dataset.k; api.work.querySelector('.sp-fact').textContent = PLANET[k][2]; if (k === q.who) { b.classList.add('is-yes'); api.thing(look(q, 1)); api.win(q.bye, PLANET[k][2]); } else { b.disabled = true; api.oops('Good guess! That is ' + k + '. Try another.'); } });
    },
    code: function (q, api) {
      var got = 0, w = q.word.split(''), tip = q.back ? 'Every letter moved one step. Go one letter back: B means A.' : 'Every shape is a letter. Find its match below.';
      function up(x) { return String.fromCharCode(x.charCodeAt(0) + 1); }
      api.desk('<div class="sp-code"></div><div class="sp-keys">' + q.keys.map(function (x, i) { return '<button type="button" data-l="' + x + '" aria-label="' + x + '">' + (q.back ? '' : sign(i, 25)) + x + '</button>'; }).join('') + '</div>', tip);
      function draw() { api.work.querySelector('.sp-code').innerHTML = w.map(function (x, i) { return '<div><i class="is-sign">' + (q.back ? up(x) : sign(q.keys.indexOf(x), 30)) + '</i><i class="' + (i === got ? 'is-now' : '') + '">' + (i < got ? x : '') + '</i></div>'; }).join(''); }
      draw();
      api.onTap(async function (b) { if (b.dataset.l !== w[got]) { api.oops(q.back ? 'Which letter comes just before ' + up(w[got]) + '?' : 'Look at the shape again. Find the same one.'); return; } got++; tone([[659 + got * 60, 0, .12, 'square', .04], [659 + got * 60, .14, .12, 'square', .04]]); draw(); api.kit.hint(tip); if (got === w.length) { api.busy(true); await api.kit.wait(500); api.busy(false); api.win(q.bye); } });
    },
    rocket: function (q, api) {
      var m = q.made || (q.made = {}), on = 0, STEP = [['body', 'Body', 'Pick a color for your rocket.'], ['fins', 'Wings', 'Pick a color for the wings.'], ['mark', 'Picture', 'Pick a picture for the side.'], ['to', 'Trip', 'Where will you fly tonight?']];
      function draw() {
        var st = STEP[on][0], list = st === 'mark' ? keys(MARK) : st === 'to' ? keys(TRIP) : keys(HUE);
        api.desk('<div class="dk-tabs">' + STEP.map(function (x, i) { return '<button type="button" data-t="' + i + '" class="' + (i === on ? 'is-on' : m[x[0]] ? 'is-set' : '') + '">' + x[1] + '</button>'; }).join('') + '</div><div class="dk-tiles sp-rocket">' + list.map(function (k) { return '<button type="button" data-k="' + k + '" class="' + (m[st] === k ? 'is-on' : '') + '" aria-pressed="' + (m[st] === k) + '">' + (st === 'mark' ? '<svg viewBox="-15 -15 30 30" width="50" aria-hidden="true">' + MARK[k][1]((HUE[m.fins] || HUE.coral)[1]) + '</svg><span>' + MARK[k][0] : st === 'to' ? '<svg viewBox="-44 -32 88 64" width="78" aria-hidden="true">' + TRIP[k][1]() + '</svg><span>' + TRIP[k][0] : '<svg viewBox="-17 -17 34 34" width="48" aria-hidden="true">' + c(0, 0, 14, HUE[k][1], S) + ln('M-7 -5 q2 -4 7 -4', '#fff', 3) + '</svg><span>' + HUE[k][0]) + '</span></button>'; }).join('') + '</div><button type="button" class="jg-btn" data-go' + (m[st] ? '' : ' disabled') + '>' + (on < 3 ? 'Next' : 'All done!') + '</button>', STEP[on][2]);
        api.onTap(function (b) { tone(SOUND.pop); if (b.dataset.t) { on = Number(b.dataset.t); draw(); return; } if (b.dataset.k) { m[st] = b.dataset.k; api.kit.save(); api.thing(look(q)); draw(); return; } if (on < 3) { on++; draw(); return; } var no = STEP.map(function (x) { return !m[x[0]]; }).indexOf(true); if (no >= 0) { on = no; draw(); } else api.win(q.bye); });
      }
      draw();
    }
  };
  var TRIP = { moon: ['The Moon', function () { return at(0, 0, 1, moon()); }, '#EDE9F2', '#CFC7DB'], mars: ['Mars', function () { return PLANET.Mars[1](); }, '#EE9270', '#D66E4C'], candy: ['A new planet', function () { return ball('#F7B4C9', ln('M-26 -8 C-10 -16 8 0 26 -8 M-26 10 C-8 2 8 18 26 8', '#FFE9A8', 6)) + star(-30, -20, .7) + star(30, 18, .7); }, '#F9C6D3', '#EFA3B8'] };
  // what stands on the rug
  function look(q, done) {
    if (q.kind === 'rocket') return A.shade(312, 247, 46, 5) + at(312, 240, .92, rocket(q.made));
    if (q.kind === 'fuel') return A.shade(312, 247, 46, 5) + at(312, done ? 232 : 240, .92, rocket({ body: 'white', fins: 'sky' }, { fire: done }));
    var stand = A.shade(312, 247, 40, 5) + p('M288 244 L300 204 H324 L336 244 Z', '#FFCF5C', S);
    if (q.kind === 'planet') return stand + ln('M312 206 V196', K, 5) + at(312, 158, 1.5, done ? PLANET[q.who][1]() : c(0, 0, 26, '#fff', S) + '<text y="11" text-anchor="middle" font-size="32" fill="' + K + '" ' + FONT + '>?</text>');
    if (q.kind === 'code') return stand + ln('M312 206 V186', K, 6) + '<g transform="translate(312 170) rotate(-28)">' + p('M-42 -6 C-38 30 38 30 42 -6 Z', '#fff', S) + e(0, -6, 42, 10, '#DCE4FA', S) + ln('M0 -8 V-34', K, 3.4) + c(0, -37, 6, '#F4766F', M) + '</g>' + [0, 1].map(function (i) { return p('M' + (346 + i * 12) + ' ' + (116 - i * 6) + ' q' + (12 + i * 4) + ' 10 ' + (8 + i * 4) + ' ' + (24 + i * 8), 'none', 'stroke="#F2B53A" stroke-width="4" stroke-linecap="round"'); }).join('');
    return stand + r(268, 130, 88, 70, 8, '#fff', S) + r(275, 137, 74, 56, 4, '#5D68B5', M) + ln('M286 180 L298 156 L316 164 L334 146', '#FFF1B8', 2.4) + star(286, 180, .8) + star(298, 156, .8) + star(316, 164, .8) + star(334, 146, .9);
  }

  // ----- the evening: count down, fly, and land together -----
  async function trip(api) {
    var over = api.kit.q('.jg-over'), m = api.s.ask[4].made || {}, T = TRIP[m.to] || TRIP.moon, cast = api.s.cast, n = [62, 152, 476, 576, 228];
    over.innerHTML = '<div class="jk-card dk-show" role="dialog" aria-label="The rocket trip"><h3>Ready to fly!</h3><svg viewBox="0 0 640 320" aria-hidden="true"></svg><p class="dk-name" aria-live="polite"></p><button type="button" class="jk-go" data-night disabled>Good night!</button></div>';
    over.hidden = false; over.onclick = null; var v = over.querySelector('.dk-show>svg'), t = over.querySelector('.dk-name'), h = over.querySelector('h3'), b = over.querySelector('[data-night]');
    function pad(fire) { return A.grad('trn', '#7C86CE', '#F7C6A8') + r(0, 0, 640, 320, 0, 'url(#trn)', '') + at(0, 4, 1, stars(26, 640, 120, 21)) + p('M0 244 C120 214 230 240 330 226 C450 210 540 238 640 220 V320 H0 Z', '#9CC6B4', '') + p('M0 266 C160 254 480 254 640 266 V320 H0 Z', '#A9D6A0', S) + r(222, 268, 196, 14, 5, '#C3CCDA', S) + r(238, 282, 164, 10, 3, '#A3AEC4', S) + [[196, 1], [428, 0]].map(function (q) { var x = q[0]; return ln('M' + x + ' 268 V96 M' + (x + 18) + ' 268 V96', K, 5.6) + ln('M' + x + ' 268 V96 M' + (x + 18) + ' 268 V96', '#F6A08E', 2.6) + many(8, function (i) { return ln('M' + x + ' ' + (264 - i * 21) + ' L' + (x + 18) + ' ' + (243 - i * 21), K, 2.4); }); }).join('') + '<g class="' + (fire ? 'sp-fly' : '') + '">' + at(320, 262, 1.14, rocket(m, { crew: cast, fire: fire })) + '</g>' + (fire ? many(12, function (i) { return c(230 + i * 16, 274 - mix(i, 4) * 14, 14 + mix(i, 6) * 13, '#FFF9F0', 'stroke="#D9D3E6" stroke-width="2"'); }) : '') + at(80, 226, .58, A.hoot('Astronaut')).replace('translate(80 226)', 'translate(66 212)'); }
    v.innerHTML = pad(0); for (var i = 5; i > 0; i--) { t.textContent = i + '...'; tone([[440, 0, .18]]); await api.kit.wait(650); }
    t.textContent = 'Blast off!'; v.innerHTML = pad(1); tone([[82, 0, 2, 'sine', .22], [123, .1, 1.8, 'triangle', .1], [880, 0, .4]]); await api.kit.wait(2300);
    h.textContent = 'You are in space!'; t.textContent = 'Wave to Earth!'; v.innerHTML = A.grad('trs', '#4F5AA8', '#9383CE') + r(0, 0, 640, 320, 0, 'url(#trs)', '') + '<g class="sp-star">' + at(-60, -40, 1, stars(60, 760, 400, 33)) + '</g>' + at(94, 262, 2.6, PLANET.Earth[1]()) + at(560, 70, 1.9, T[1]()) + at(330, 270, .7, PLANET.Saturn[1]()) + '<g transform="translate(320 200)"><g class="sp-trip"><g transform="rotate(64) translate(0 60) scale(.72)">' + rocket(m, { crew: cast, fire: 1 }) + '</g></g></g>'; tone([523, 659, 784, 1047].map(function (f, i) { return [f, i * .3, .7, 'sine']; })); await api.kit.wait(3000);
    h.textContent = m.to === 'candy' ? 'You found a new planet!' : 'You landed on ' + (m.to === 'mars' ? 'Mars' : 'the Moon') + '!'; t.textContent = 'Everyone jumps so high here!'; v.innerHTML = A.grad('trl', '#4F5AA8', '#A593DC') + r(0, 0, 640, 320, 0, 'url(#trl)', '') + at(0, 0, 1, stars(44, 640, 200, 41)) + at(540, 70, 1.6, PLANET.Earth[1]()) + p('M0 246 C120 214 240 236 330 228 C450 218 540 240 640 224 V320 H0 Z', T[2], S) + [[80, 296, 26], [250, 304, 18], [520, 292, 24], [410, 306, 15]].map(function (q) { return e(q[0], q[1], q[2], q[2] * .3, T[3], ''); }).join('') + at(300, 246, .92, rocket(m)) + ln('M392 238 V170', K, 4) + p('M392 170 C404 164 416 178 432 170 V196 C416 204 404 190 392 196 Z', '#FFCF5C', S) + at(411, 184, .72, p(A.heart, '#F4766F', M)) +
      n.map(function (x, i) { var y = [232, 262, 262, 232, 274][i]; return A.shade(x, y + 36, 26, 4) + '<g class="sp-hop is-happy" style="animation-delay:' + (-i * .43).toFixed(2) + 's">' + at(x, y, .56, suit(ANIMALS.draw(cast[i])) + p('M-34 60 C-34 68 34 68 34 60 Z', '#fff', S)) + '</g>'; }).join('');
    tone(SOUND.day); await api.kit.wait(1100); b.disabled = false; b.focus({ preventScroll: true }); b.onclick = api.kit.endDay;
  }

  var api = deskGame(box, { job: 'Astronaut', name: 'astronaut', place: 'The space station', save: 'kidventure-astronaut-preview', scene: SCENE, front: FRONT, wide: [0, -30, 640, 292], phone: [240, -46, 360, 308], pay: [470, 84], say: [432, -6, 196], guest: [507, 158, .74], suit: suit, praise: 'What a great astronaut you are!', day: day, play: PLAY, show: trip, look: look,
    news: function (d) { return { 2: [[2, 4, 6].map(function (n, i) { return at(-20 + i * 20, i % 2 ? -8 : 8, 1.5, p(A.star, '#FFE08A', M.replace('"2"', '"1.4"'))) + '<text x="' + (-20 + i * 20) + '" y="' + (i % 2 ? -3 : 13) + '" text-anchor="middle" font-size="12" fill="' + K + '" ' + FONT + '>' + n + '</text>'; }).join(''), 'Stars that count by twos'], 3: [at(-10, -6, .66, PLANET.Venus[1]()) + at(14, 10, .6, PLANET.Uranus[1]()), 'Two more planets'], 4: ['<text y="8" text-anchor="middle" font-size="24" fill="' + K + '" ' + FONT + '>B = A</text>', 'A harder secret code'] }[d]; } });
  api.start();
  return { state: api.s, isReady: function () { return api.kit.ready && !api.busy(); }, ask: api.ask, SHAPES: SHAPES };
}
