// Hoot's Space Station: go on a space walk, land on the moon, find the planet, catch messages with the dish, then build a rocket and fly.
// One short day of 5 customers, then it is closed for 12 hours (jobkit.js).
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

  // ----- things that float away. About 24 wide, the middle is 0,0. kind: food or tool -----
  var GEAR = {
    apple: ['food', function () { return p('M0 -5 C-5 -10 -12 -6 -11 2 C-10 9 -5 12 0 10 C5 12 10 9 11 2 C12 -6 5 -10 0 -5 Z', '#EF6A6A', M) + p('M1 -6 C2 -12 7 -13 10 -11 C8 -7 4 -5 1 -6 Z', '#8CC892', M); }],
    cookie: ['food', function () { return c(0, 0, 11, '#E5B478', M) + [[-4, -4], [4, -2], [-2, 5], [6, 5]].map(function (q) { return c(q[0], q[1], 2, '#8A5A44', ''); }).join(''); }],
    carrot: ['food', function () { return '<g transform="rotate(35)">' + p('M-3 -8 C-8 -14 -4 -17 -1 -10 C-1 -18 4 -18 2 -10 C6 -16 9 -12 4 -8 Z', '#8CC892', M) + p('M-6 -8 H6 C7 0 3 9 0 14 C-3 9 -7 0 -6 -8 Z', '#FBA85C', M) + '</g>'; }],
    cheese: ['food', function () { return p('M-13 6 L9 -9 C13 -6 13 -2 13 6 Z', '#FFD25E', M) + r(-13, 5, 26, 7, 1.5, '#FFE08A', M) + c(4, 1, 2.2, '#F2B53A', '') + c(-4, 8.6, 1.6, '#F2B53A', ''); }],
    wrench: ['tool', function () { return '<g transform="rotate(40)">' + r(-3.4, -5, 6.8, 19, 3, '#A9B4C6', M) + p('M-8 -13 V-7 C-8 -1 8 -1 8 -7 V-13 L3.4 -15 V-8 H-3.4 V-15 Z', '#A9B4C6', M) + '</g>'; }],
    hammer: ['tool', function () { return '<g transform="rotate(-30)">' + r(-2.8, -6, 5.6, 21, 2, '#DDA37A', M) + r(-11, -14, 22, 9, 2.6, '#8E98B8', M) + '</g>'; }],
    driver: ['tool', function () { return '<g transform="rotate(35)">' + r(-1.8, -14, 3.6, 14, 1, '#C3CCDA', M) + r(-5, -1, 10, 15, 4, '#F4766F', M) + ln('M0 3 V10', '#fff', 1.8) + '</g>'; }],
    tape: ['tool', function () { return p('M0 11 H14 V6 H8', '#8DB6F4', M) + c(0, 0, 11, '#8DB6F4', M) + c(0, 0, 5, '#fff', M); }]
  };
  function gear(k) { return GEAR[k][1](); }
  // an animal out in space: a jetpack, arms and boots. The middle is about 0,-20
  function floater(who) {
    return r(-48, -4, 96, 58, 18, '#C3CCDA', S) + ln('M-26 44 L-50 60 M26 44 L52 24', K, 23) + ln('M-26 44 L-50 60 M26 44 L52 24', '#fff', 17) + c(-55, 63, 10, '#F6A08E', S) + c(57, 20, 10, '#F6A08E', S) + r(-24, 56, 20, 32, 9, '#fff', S) + r(4, 56, 20, 32, 9, '#fff', S) + r(-27, 78, 25, 13, 6, '#F6A08E', S) + r(2, 78, 25, 13, 6, '#F6A08E', S) + suit(ANIMALS.draw(who)) + p('M-30 58 C-30 70 30 70 30 58 Z', '#fff', S);
  }
  // the moon lander stands on 0,0 and is about 62 tall
  function lander(who, fire) {
    var z = 'ld' + id++;
    return (fire ? '<g class="sp-fire"><g transform="translate(0 -10) scale(1 ' + (fire > 1 ? 1.5 : .8) + ') translate(0 10)">' + p('M-8 -14 C-13 4 -4 10 0 24 C4 10 13 4 8 -14 Z', '#FBA85C', M) + p('M-4 -14 C-6 -2 -2 2 0 10 C2 2 6 -2 4 -14 Z', '#FFE58F', '') + '</g></g>' : '') + ln('M-17 -22 L-29 -2 M17 -22 L29 -2', K, 5) + ln('M-17 -22 L-29 -2 M17 -22 L29 -2', '#FFCF5C', 2) + r(-36, -4, 14, 5, 2.4, '#FFCF5C', M) + r(22, -4, 14, 5, 2.4, '#FFCF5C', M) +
      p('M-8 -18 H8 L11 -9 H-11 Z', '#8E98B8', M) + r(-22, -29, 44, 14, 4, '#F6A08E', S) + p('M-19 -29 C-26 -44 -15 -62 0 -62 C15 -62 26 -44 19 -29 Z', '#fff', S) + '<clipPath id="' + z + '">' + c(0, -44, 11, '#000', '') + '</clipPath>' + c(0, -44, 11, '#CDEBFA', M) + (who === undefined ? '' : '<g clip-path="url(#' + z + ')">' + at(0, -34.6, .235, ANIMALS.draw(who, true)) + '</g>') + c(0, -44, 11, 'none', M) + ln('M0 -62 V-70', K, 2.4) + c(0, -71, 2.6, '#F4766F', M);
  }
  // the dish looks straight up when it is not turned. It turns around 0,0
  function dish(on) {
    return r(-6, -4, 12, 16, 3, '#8E98B8', M) + p('M-46 -26 C-42 8 42 8 46 -26 Z', '#fff', S) + p('M-30 -7 C-16 2 16 2 30 -7', 'none', 'stroke="#C3CCEB" stroke-width="3.4" stroke-linecap="round"') + e(0, -26, 46, 9, '#DCE4FA', S) + e(0, -25, 26, 4.4, '#C3CCEB', '') + ln('M-26 -24 L0 -54 L26 -24', K, 2.6) + ln('M0 -28 V-52', K, 3) + c(0, -56, 6.4, '#F4766F', M) + c(-2, -58, 1.8, '#fff', '') +
      many(3, function (i) { var w = 10 + i * 8, y = -68 - i * 9; return p('M' + -w + ' ' + (y + w * .3) + ' Q0 ' + (y - w * .45) + ' ' + w + ' ' + (y + w * .3), 'none', 'class="sp-wave" stroke="#F2B53A" stroke-width="4" stroke-linecap="round" opacity="' + (on > i ? 1 : .22) + '"'); });
  }
  function mast(h) { return p('M-24 0 L-9 ' + -h * .55 + ' H9 L24 0 Z', '#FFCF5C', S) + r(-5.5, -h, 11, h * .5, 3, '#8E98B8', M) + r(-31, -5, 62, 10, 5, '#F6A08E', S); }
  // who sends a message
  var PEN = {
    rover: ['The Mars rover says beep, beep!', function () { return r(-15, -2, 30, 10, 3, '#fff', M) + ln('M-6 -2 V-11', K, 3) + r(-12, -17, 13, 8, 2.4, '#8DB6F4', M) + c(-6, -13, 2, '#fff', '') + [-11, 0, 11].map(function (x) { return c(x, 10, 5, '#8E98B8', M); }).join(''); }],
    alien: ['A space friend says hello!', function () { return ln('M-5 -10 L-9 -18 M5 -10 L9 -18', K, 2.4) + c(-9, -18, 2.6, '#FFD25E', M) + c(9, -18, 2.6, '#FFD25E', M) + p('M0 -13 C-17 -13 -16 10 0 12 C16 10 17 -13 0 -13 Z', '#A6DFC2', M) + c(-5.4, -2, 3.4, K, '') + c(5.4, -2, 3.4, K, '') + c(-4.4, -3, 1.1, '#fff', '') + c(6.4, -3, 1.1, '#fff', '') + p('M-4 5 Q0 8.6 4 5', 'none', M); }],
    robot: ['A robot sends you a star!', function () { return r(-12, -12, 24, 18, 5, '#C6B2F3', M) + r(-8, -8, 16, 9, 3, '#fff', M) + c(-3.6, -3.6, 1.8, K, '') + c(3.6, -3.6, 1.8, K, '') + r(-8, 6, 16, 8, 2, '#8DB6F4', M) + ln('M0 -12 V-17', K, 2.4) + at(0, -18, .42, p(A.star, '#FFD25E', M)); }],
    ship: ['A spaceship says we see you!', function () { return p('M-9 -3 C-9 -17 9 -17 9 -3 Z', '#CDEBFA', M) + e(0, 2, 19, 7, '#F98F7C', M) + [-10, 0, 10].map(function (x) { return c(x, 3, 2, '#FFE08A', ''); }).join(''); }],
    comet: ['A comet zooms by. Whoosh!', function () { return p('M-2 -8 C8 -18 16 -18 22 -20 C18 -12 18 -6 8 4 Z', '#BFE3FB', M) + c(-3, 2, 10, '#8DB6F4', M) + c(-6, 1, 1.6, K, '') + c(0, 1, 1.6, K, '') + p('M-6 5 Q-3 8 0 5', 'none', M); }]
  };

  // from day 5: count the planets from the sun. From day 8: start somewhere and fly on
  var ASK2 = { Mercury: 'Which planet comes right before Venus?', Venus: 'I want to see the planet between Mercury and Earth!', Earth: 'I want to go to the third planet from the sun!', Mars: 'Which planet comes right after Earth?', Jupiter: 'I want to go to the fifth planet from the sun!', Saturn: 'Which planet comes right after Jupiter?', Uranus: 'I want to go to the seventh planet from the sun!', Neptune: 'Which planet comes right after Uranus?' };
  function far(who, d) { var l = keys(PLANET), i = l.indexOf(who), n = 2 + any(3), up = i - n >= 0 && (any(2) || i + n > 7), a = up ? i - n : i + n; if (a < 0 || a > 7) { a = i ? i - 1 : 1; n = 1; up = !!i; } var on = function (n, up) { return n + (n > 1 ? ' planets ' : ' planet ') + (up ? 'away from the sun' : 'closer to the sun'); }, b;
    if (d < 10) return 'Start at ' + l[a] + '. Fly ' + on(n, up) + '!';
    do { b = any(8); a = any(8); } while (b === i || a === b); return 'Start at ' + l[a] + '. Fly ' + on(Math.abs(b - a), b > a) + ', then ' + on(Math.abs(i - b), i > b) + '!'; }
  function day(d) {
    var want = d < 2 ? '' : any(2) ? 'food' : 'tool', all = shuffle(keys(GEAR)), good = want ? all.filter(function (k) { return GEAR[k][0] === want; }) : all.slice(0, 5), rest = want ? all.filter(function (k) { return GEAR[k][0] !== want; }).slice(0, 3) : [];
    var who = shuffle(keys(ASK).filter(function (k) { return ASK[k][0] <= d; }))[0]; if (d === 2 || d === 3) who = shuffle(keys(ASK).filter(function (k) { return ASK[k][0] === d; }))[0];
    // from day 5 there is a list, and from day 7 its order counts too
    if (d > 4) { all = shuffle(keys(GEAR)); good = all.slice(0, d < 9 ? 4 : d < 11 ? 5 : d < 13 ? 6 : 7); rest = all.slice(good.length); }
    var turns = shuffle(d < 6 ? [-52, -18, 20, 54] : [-58, -29, 0, 28, 56]).slice(0, d < 2 ? 2 : d < 4 ? 3 : d < 6 ? 4 : 5).map(function (a) { return a + (d < 6 ? any(13) - 6 : any(7) - 3); }), pens = shuffle(keys(PEN)).slice(0, turns.length);
    return shuffle([
      { kind: 'walk', good: good, items: shuffle(good.concat(rest)), list: d > 4, row: d > 6, text: d > 6 ? 'Can you catch the things on my list, in the same order?' : d > 4 ? 'Everything floated away! Can you catch only the things on my list?' : want === 'food' ? 'My snacks floated away! Can you catch all the food?' : want ? 'My toolbox opened! Can you catch all the tools?' : 'Oh no, my things floated away! Can you catch them?', bye: 'You got them all! Thank you!' },
      { kind: 'land', green: d < 2 ? [55, 100] : d < 4 ? [56, 84] : d < 6 ? [60, 82] : [60 + Math.min(7, Math.floor(d / 2)), 82 - Math.min(5, Math.floor((d - 5) / 2))], text: 'I want to land on the moon. Softly, please!', bye: 'What a soft landing!' },
      { kind: 'planet', who: who, text: d < 5 ? ASK[who][1] : d < 8 ? ASK2[who] : far(who, d), bye: 'Yes! Let us go there!' },
      { kind: 'dish', turns: turns, pens: pens, text: 'Someone in space is calling us! Who is it?', bye: 'We found them all! Hello, space!' }
    ]).concat({ kind: 'rocket', text: 'We all want to fly tonight! Can you build our rocket?', bye: 'It is perfect! All aboard!' });
  }

  // runs a moving game on the desk until that job is over. t is in seconds
  function every(mine, fn) {
    var last = performance.now(), t = 0; requestAnimationFrame(function tick(now) { if (!mine() || !box.isConnected) return; var dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; t += dt; fn(dt, t); requestAnimationFrame(tick); });
  }
  // a hand shows where to press first, until the child touches the game
  function hand(api, el) {
    var d = api.work.firstChild, b = el.getBoundingClientRect(), o = d.getBoundingClientRect(), h = document.createElement('div'); h.className = 'sp-hand'; h.style.left = b.left - o.left + b.width / 2 + 'px'; h.style.top = b.top - o.top + b.height * .62 + 'px';
    h.innerHTML = '<svg viewBox="0 0 40 48" width="44" aria-hidden="true">' + p('M13 4 C10 4 9 6 9 9 V26 L6 23 C2 21 0 25 3 28 L12 40 C14 44 18 45 22 45 H26 C33 45 36 40 36 34 V24 C36 20 31 19 30 23 C30 18 24 18 24 22 C24 17 17 17 17 21 V9 C17 6 16 4 13 4 Z', '#fff', S) + '</svg>'; d.appendChild(h);
    d.addEventListener('pointerdown', function () { h.remove(); }, { once: true }); d.addEventListener('keydown', function () { h.remove(); }, { once: true });
  }
  var PLAY = {
    // tap a thing, and the animal flies there and takes it. In space there is no floor, so everything floats
    walk: function (q, api) {
      var x = 58, y = 96, vx = 0, vy = 0, goal = -1, got = [], mine = api.mine();
      api.desk('<svg class="sp-sky sp-play" viewBox="0 0 320 190" role="group" aria-label="Space">' + A.grad('swk', '#4F5AA8', '#8F80CC') + '<clipPath id="swc">' + r(2, 2, 316, 186, 16, '#000', '') + '</clipPath><g clip-path="url(#swc)">' + r(0, 0, 320, 190, 0, 'url(#swk)', '') + '<g opacity=".7">' + at(4, 4, 1, stars(34, 310, 176, 12)) + '</g>' + at(286, 176, 2.1, PLANET.Earth[1]()) +
        '<g class="sp-line"></g><g class="sp-me">' + at(0, 6, .33, floater(api.s.cast[api.s.done.length])) + '</g><g class="sp-bits">' + q.items.map(function (k, i) { return '<g data-i="' + i + '" role="button" tabindex="0" aria-label="' + k + '">' + c(0, 0, 21, 'rgba(255,255,255,.24)', 'stroke="#fff" stroke-width="1.6" stroke-dasharray="4 4" class="sp-ring"') + at(0, 0, 1.25, gear(k)) + '</g>'; }).join('') + '</g>' +
        // the way home
        p('M-10 60 H12 C24 60 24 132 12 132 H-10 Z', '#F7F9FF', S) + c(4, 96, 9, '#FFCF5C', M) + '</g>' + r(2, 2, 316, 186, 16, 'none', S) + '</svg><div class="sp-bag" aria-live="polite"></div>', q.row ? 'Start with the first thing on the list below.' : q.list ? 'Catch only the things on the list below.' : 'Tap one to catch it.');
      var sky = api.work.querySelector('.sp-sky'), me = sky.querySelector('.sp-me'), cord = sky.querySelector('.sp-line'), bits = [].slice.call(sky.querySelectorAll('[data-i]'));
      var spots = shuffle([[112, 36], [188, 34], [264, 40], [138, 98], [210, 94], [284, 104], [106, 154], [182, 152]]);
      function place(i, t) { return [spots[i][0] + Math.sin(t * .7 + i * 2) * 6, spots[i][1] + Math.cos(t * .9 + i) * 5]; }
      function bag() { api.work.querySelector('.sp-bag').innerHTML = q.good.map(function (k) { return '<i class="' + (got.indexOf(k) >= 0 ? 'is-in' : q.row && k === q.good[got.length] ? 'is-next' : '') + '"><svg viewBox="-17 -19 34 38" width="38" role="img" aria-label="' + k + '">' + gear(k) + '</svg></i>'; }).join(''); }
      bag(); bits.forEach(function (b, i) { b.setAttribute('transform', 'translate(' + place(i, 0).join(' ') + ')'); }); hand(api, bits[q.items.indexOf(q.good[0])]);
      api.onTap(function (b) {
        var i = Number(b.dataset.i); if (bits[i].done) return;
        if (q.list && q.good.indexOf(q.items[i]) < 0) { api.oops('That is not on the list. Look below.'); return; }
        if (q.row && q.items[i] !== q.good[got.length]) { if (goal !== i) api.oops('Not yet! Take them in the order of the list.'); return; }
        if (q.good.indexOf(q.items[i]) < 0) { api.oops(GEAR[q.items[i]][0] === 'food' ? 'That is food. Tap the tools!' : 'That is a tool. Tap the food!'); return; }
        goal = i; bits.forEach(function (e, j) { e.classList.toggle('is-goal', j === i); }); tone([[262, 0, .16, 'sine'], [392, .07, .18, 'sine']]);
      });
      every(mine, function (dt, t) {
        var a = goal < 0 ? [x, y] : place(goal, t), dx = a[0] - x, dy = a[1] - y, far = Math.hypot(dx, dy), go = goal < 0 ? 0 : Math.min(190, 40 + far * 2.6), k = Math.min(1, dt * 5);
        vx += ((far ? dx / far * go : 0) - vx) * k; vy += ((far ? dy / far * go : 0) - vy) * k; x += vx * dt; y += vy * dt;
        me.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + (y + Math.sin(t * 1.6) * 2.4).toFixed(1) + ') rotate(' + (vx * .12).toFixed(1) + ')');
        cord.innerHTML = p('M10 96 Q' + (x * .5).toFixed(1) + ' ' + (Math.max(96, y) + 34 - Math.min(30, x * .1)).toFixed(1) + ' ' + (x - 8).toFixed(1) + ' ' + (y + 12).toFixed(1), 'none', 'stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"');
        bits.forEach(function (b, i) { if (b.done) return; var a = place(i, t); b.setAttribute('transform', 'translate(' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ')'); });
        if (goal < 0 || api.busy() || far > 20) return;
        var b = bits[goal]; b.done = true; b.remove(); got.push(q.items[goal]); goal = -1; bag(); tone([[523 + got.length * 90, 0, .16], [784 + got.length * 110, .08, .26]]);
        var n = q.good.length - got.length; api.kit.hint(n ? n + ' more to catch!' : 'You got them all!'); if (!n) { api.busy(true); setTimeout(function () { if (mine()) { api.busy(false); api.win(q.bye); } }, 600); }
      });
    },
    // hold to push, let go in the green. The ship waits until the child has let go, so nobody has to hurry
    land: function (q, api) {
      var G = q.green || [55, 100], power = 0, on = false, state = 'wait', h = 100, clock = 0, size = '', puff = 0, mine = api.mine(), who = api.s.cast[api.s.done.length], TIP = 'Hold the button. Let go in the green!';
      api.desk('<svg class="sp-sky sp-moon" viewBox="0 0 320 166" role="img" aria-label="The moon">' + A.grad('sld', '#4F5AA8', '#A593DC') + '<clipPath id="slc">' + r(2, 2, 316, 162, 16, '#000', '') + '</clipPath><g clip-path="url(#slc)">' + r(0, 0, 320, 166, 0, 'url(#sld)', '') + '<g opacity=".8">' + at(4, 4, 1, stars(30, 310, 110, 17)) + '</g>' + at(268, 38, .82, PLANET.Earth[1]()) + p('M0 134 C50 122 100 132 160 128 C220 124 270 134 320 126 V170 H0 Z', '#EDE9F2', S) + [[40, 150, 15], [262, 148, 18], [96, 158, 9], [206, 159, 8]].map(function (a) { return e(a[0], a[1], a[2], a[2] * .32, '#CFC7DB', ''); }).join('') +
        '<g class="sp-dust" opacity="0">' + many(7, function (i) { return c(118 + i * 14, 141 - mix(i, 3) * 6, 8 + mix(i, 5) * 5, '#fff', 'stroke="#CFC7DB" stroke-width="1.6"'); }) + '</g><g class="sp-ship"></g></g>' + r(2, 2, 316, 162, 16, 'none', S) + '</svg><div class="sp-fuel" aria-hidden="true"><i style="left:' + G[0] + '%;width:' + (G[1] - G[0]) + '%"></i><u></u></div><button type="button" class="jg-btn sp-push" data-push>Hold</button>', TIP);
      var ship = api.work.querySelector('.sp-ship'), bar = api.work.querySelector('.sp-fuel'), fill = bar.querySelector('u'), dust = api.work.querySelector('.sp-dust'), push = api.work.querySelector('[data-push]');
      function good() { return power >= G[0] && power <= G[1]; }
      function hold(ev) { if (ev) ev.preventDefault(); if (state !== 'wait' || api.busy()) return; on = true; power = 0; push.classList.add('is-down'); }
      function free() { if (!on) return; on = false; push.classList.remove('is-down'); push.textContent = 'Hold'; push.classList.remove('is-now'); if (power < 6) { power = 0; api.kit.hint('Keep holding the button!'); return; } state = good() ? 'soft' : power < G[0] ? 'bump' : 'up'; clock = 0; }
      push.addEventListener('pointerdown', function (ev) { try { push.setPointerCapture(ev.pointerId); } catch (err) {} hold(ev); }); push.addEventListener('contextmenu', function (ev) { ev.preventDefault(); }); ['pointerup', 'pointercancel', 'blur'].forEach(function (n) { push.addEventListener(n, free); });
      push.addEventListener('keydown', function (ev) { if (ev.key === ' ' || ev.key === 'Enter') { if (ev.repeat) ev.preventDefault(); else hold(ev); } }); push.addEventListener('keyup', free);
      function again() { state = 'wait'; h = 100; power = 0; dust.setAttribute('opacity', 0); api.kit.hint(TIP); }
      function down() { h = 0; clock = 0; dust.setAttribute('opacity', .9); }
      hand(api, push);
      every(mine, function (dt, t) {
        clock += dt;
        if (on) { power = Math.min(100, power + 30 * dt); push.textContent = good() ? 'Let go!' : power > G[1] ? 'Let go!' : 'Keep holding...'; push.classList.toggle('is-now', good()); if (t > puff) { puff = t + .13; tone([[good() ? 392 : 110 + power * 1.6, 0, .14, 'triangle', .08]]); } }
        else if (state === 'soft') { h -= Math.max(14, h * .95) * dt; if (h <= 0) { down(); state = 'done'; api.win(q.bye, 'The moon pulls you down. The engine pushes you up!'); } }
        else if (state === 'bump') { h -= (60 + clock * 130) * dt; if (h <= 0) { down(); state = 'hurt'; tone([[110, 0, .3, 'sine', .16]]); api.oops('Bump! Too little. Hold longer.'); } }
        else if (state === 'up') { h += 55 * dt; if (h > 175) { state = 'hurt'; clock = 0; api.oops('Whoops, too much! Let go sooner.'); } }
        else if (state === 'hurt' && clock > 1.9) again();
        var f = on || state === 'soft' ? 1 : state === 'up' ? 1 : 0; f = f && (power > 66 ? 2 : 1); if (size !== f) { size = f; ship.innerHTML = lander(who, f); }
        var shake = on ? Math.sin(t * 50) * .8 : 0; ship.setAttribute('transform', 'translate(' + (160 + shake).toFixed(1) + ' ' + (140 - h * .66 + (state === 'wait' ? Math.sin(t * 2) * 2 : 0)).toFixed(1) + ')'); fill.style.width = power + '%'; bar.classList.toggle('is-good', good()); bar.dataset.p = power.toFixed(0);
      });
    },
    // someone hides behind every question mark. Turn the dish until its light touches one
    dish: function (q, api) {
      var a = 0, to = null, turn = 0, got = [], lock = 0, beep = 0, shown = -1, mine = api.mine(), arrow = function (d) { return '<button type="button" class="sp-turn" data-turn="' + d + '" aria-label="Turn ' + (d < 0 ? 'left' : 'right') + '"><svg viewBox="-13 -13 26 26" width="30" aria-hidden="true">' + p('M' + -7 * d + ' -9 L' + 8 * d + ' 0 L' + -7 * d + ' 9 Z', '#fff', S) + '</svg></button>'; };
      function spot(i) { var z = q.turns[i] * Math.PI / 180; return [160 + Math.sin(z) * 112, 158 - Math.cos(z) * 112]; }
      api.desk('<div class="sp-dish">' + arrow(-1) + '<svg class="sp-sky sp-play" viewBox="0 0 320 190" role="img" aria-label="The night sky">' + A.grad('sds', '#4F5AA8', '#8F80CC') + '<clipPath id="sdc">' + r(2, 2, 316, 186, 16, '#000', '') + '</clipPath><g clip-path="url(#sdc)">' + r(0, 0, 320, 190, 0, 'url(#sds)', '') + '<g opacity=".7">' + at(4, 4, 1, stars(40, 310, 150, 23)) + '</g>' + p('M0 180 C80 168 240 168 320 180 V190 H0 Z', '#C9D2EE', S) + '<g class="sp-beam">' + p('M0 -40 L-17 -190 H17 Z', 'rgba(255,240,170,.42)', '') + '</g>' + q.turns.map(function (z, i) { var o = spot(i); return '<g data-who="' + i + '">' + at(o[0].toFixed(1), o[1].toFixed(1), 1.35, '<g class="sp-ask">' + c(0, 0, 14, '#fff', S) + '<text y="7.4" text-anchor="middle" font-size="21" fill="' + K + '" ' + FONT + '>?</text></g>') + '</g>'; }).join('') + at(160, 184, .72, mast(38)) + '<g class="sp-big"></g></g>' + r(2, 2, 316, 186, 16, 'none', S) + '</svg>' + arrow(1) + '</div>', 'Turn the dish to a question mark.');
      var sky = api.work.querySelector('.sp-sky'), big = sky.querySelector('.sp-big'), beam = sky.querySelector('.sp-beam'), small = api.kit.q('.sp-small');
      [].forEach.call(api.work.querySelectorAll('[data-turn]'), function (b) { var d = Number(b.dataset.turn); b.addEventListener('pointerdown', function () { if (!api.busy()) { turn = d; to = null; } }); ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach(function (n) { b.addEventListener(n, function () { if (turn === d) turn = 0; }); }); b.addEventListener('contextmenu', function (ev) { ev.preventDefault(); }); b.addEventListener('keydown', function (ev) { if ((ev.key === 'Enter' || ev.key === ' ') && !api.busy()) { ev.preventDefault(); to = Math.max(-66, Math.min(66, a + d * 6)); } }); });
      function aim(ev) { if (api.busy()) return; var b = sky.getBoundingClientRect(), px = (ev.clientX - b.left) / b.width * 320 - 160, py = 158 - (ev.clientY - b.top) / b.height * 190; to = Math.max(-66, Math.min(66, Math.atan2(px, Math.max(8, py)) * 180 / Math.PI)); }
      sky.addEventListener('pointerdown', function (ev) { try { sky.setPointerCapture(ev.pointerId); } catch (err) {} aim(ev); }); sky.addEventListener('pointermove', function (ev) { if (ev.buttons) aim(ev); });
      var first = q.turns[0] < 0 ? -1 : 1; hand(api, api.work.querySelector('[data-turn="' + first + '"]'));
      every(mine, function (dt, t) {
        if (turn) a += turn * 42 * dt; else if (to !== null) { var d = to - a; a += Math.sign(d) * Math.min(Math.abs(d), 75 * dt); } a = Math.max(-66, Math.min(66, a));
        var near = 99, who = -1; q.turns.forEach(function (z, i) { if (got.indexOf(i) < 0 && Math.abs(z - a) < near) { near = Math.abs(z - a); who = i; } });
        var hit = near < 9, s = hit ? 3 : 1; if (s !== shown) { shown = s; big.innerHTML = dish(s); if (small) small.innerHTML = dish(s); }
        big.setAttribute('transform', 'translate(160 158) rotate(' + a.toFixed(1) + ') scale(.72)'); beam.setAttribute('transform', 'translate(160 158) rotate(' + a.toFixed(1) + ')'); if (small) small.setAttribute('transform', 'rotate(' + (a * .5).toFixed(1) + ')');
        if (api.busy() || who < 0) return;
        if (hit && t > beep) { beep = t + .14; tone([[784, 0, .08, 'sine', .11]]); }
        lock = hit ? lock + dt : 0; if (lock < .2) return;
        lock = 0; got.push(who); turn = 0; to = q.turns[who]; var o = spot(who), k = q.pens[who]; sky.querySelector('[data-who="' + who + '"]').innerHTML = at(o[0].toFixed(1), o[1].toFixed(1), 1.35, '<g class="sp-pop">' + c(0, -2, 23, 'rgba(255,255,255,.24)', '') + PEN[k][1]() + '</g>'); tone([[784, 0, .16], [988, .12, .16], [1319, .24, .4]]); api.kit.hint(PEN[k][0] + (got.length < q.turns.length ? ' Now find the next one.' : ''));
        if (got.length === q.turns.length) { api.busy(true); setTimeout(function () { if (mine()) { api.busy(false); api.win(q.bye, PEN[k][0]); } }, 1300); }
      });
    },
    planet: function (q, api) {
      api.desk('<div class="sp-all">' + keys(PLANET).map(function (k) { return '<button type="button" data-k="' + k + '"><svg viewBox="-44 -40 88 80" aria-hidden="true">' + at(0, 0, k === 'Saturn' ? 1 : .55 + PLANET[k][0] * .55, PLANET[k][1]()) + '</svg><span>' + k + '</span></button>'; }).join('') + '</div><p class="sp-fact">They are in order, starting from the sun.</p>', 'Tap the right planet.');
      api.onTap(function (b) { var k = b.dataset.k; api.work.querySelector('.sp-fact').textContent = PLANET[k][2]; if (k === q.who) { b.classList.add('is-yes'); api.thing(look(q, 1)); api.win(q.bye, PLANET[k][2]); } else { b.disabled = true; api.oops('Good guess! That is ' + k + '. Try another.'); } });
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
    if (q.kind === 'land') return A.shade(312, 247, 46, 5) + at(312, 244, 1.75, lander());
    if (q.kind === 'dish') return A.shade(312, 247, 46, 5) + at(312, 244, 1, mast(62)) + '<g transform="translate(312 182)"><g class="sp-small">' + dish(3) + '</g></g>';
    var stand = A.shade(312, 247, 40, 5) + p('M288 244 L300 204 H324 L336 244 Z', '#FFCF5C', S);
    if (q.kind === 'planet') return stand + ln('M312 206 V196', K, 5) + at(312, 158, 1.5, done ? PLANET[q.who][1]() : c(0, 0, 26, '#fff', S) + '<text y="11" text-anchor="middle" font-size="32" fill="' + K + '" ' + FONT + '>?</text>');
    // an open toolbox, and its things float out
    return A.shade(312, 247, 46, 5) + at(276, 176, 1.25, '<g class="sp-bob">' + gear('wrench') + '</g>') + at(348, 168, 1.25, '<g class="sp-bob" style="animation-delay:-1.1s">' + gear('apple') + '</g>') + at(312, 146, 1.25, '<g class="sp-bob" style="animation-delay:-.6s">' + gear('cookie') + '</g>') + p('M270 206 L262 184 H362 L354 206 Z', '#F9B9A9', S) + r(264, 204, 96, 40, 6, '#F6A08E', S) + r(264, 204, 96, 11, 4, '#FFCF5C', S) + r(302, 209, 20, 13, 4, '#fff', M);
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
    news: function (d) { return { 2: [at(0, 24, .78, lander()), 'A trickier moon landing'], 3: [at(-10, -6, .66, PLANET.Venus[1]()) + at(14, 10, .6, PLANET.Uranus[1]()), 'Two more planets'], 4: [at(0, 0, 1.4, PEN.ship[1]()), 'More friends in space'] }[d]; } });
  api.start();
  return { state: api.s, isReady: function () { return api.kit.ready && !api.busy(); }, ask: api.ask, GEAR: GEAR };
}
