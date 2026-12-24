// Hoot's Science Lab: guess and test what floats and what a magnet pulls, measure water, make shadows, then get a volcano ready.
// A wrong guess is never lost: scientists guess, test, and look again. One short day of 5 customers, then closed for 12 hours (jobkit.js).
function startScientist(box) {
  var A = ART, K = A.K, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, mix = A.mix, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone, keys = Object.keys;
  var M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', S = M.replace('"2"', '"2.8"');

  function bottle(x, y, f, k, h) { return at(x, y, k || 1, r(-10, -(h || 26), 20, h || 26, 5, '#F6FBFF', M) + r(-8.6, -(h || 26) * .62, 17.2, (h || 26) * .58, 4, f, '') + r(-5, -(h || 26) - 8, 10, 8, 1, '#C98F5F', M) + ln('M-6 ' + (-(h || 26) + 7) + ' v8', '#fff', 2.4)); }
  function rose(x, y, k) { return at(x, y, k, p('M0 -8 C6 -9 9 -4 8 0 C9 5 4 9 0 8 C-5 9 -9 5 -8 0 C-9 -5 -5 -9 0 -8 Z', '#F4766F', 'stroke="#A8434C" stroke-width="1.6"') + p('M-4 -1 C-4 -5 3 -5 4 -1 C5 3 -1 4 -2 1 M-7 2 C-4 7 3 7 6 3', 'none', 'stroke="#A8434C" stroke-width="1.5" stroke-linecap="round"')); }

  // ----- the lab: 640 x 262, the phone shows the right side. A glass garden room full of plants -----
  var SCENE = A.grad('scw', '#FFF6DE', '#FDE9BE') + r(0, -60, 640, 330, 0, 'url(#scw)', '') +
    r(160, 2, 268, 142, 16, '#fff', S) + '<clipPath id="scc">' + r(168, 10, 252, 126, 10, '#000', '') + '</clipPath><g clip-path="url(#scc)">' + A.grad('scs', '#BDE6F6', '#EAF7EC') + r(160, 0, 270, 144, 0, 'url(#scs)', '') + A.cloud(206, 40, 1.4) + A.cloud(330, 30, 1.2) + A.cloud(392, 58, 1) + p('M160 112 C210 80 270 112 330 94 C370 82 400 92 430 84 V144 H160 Z', '#C4E6B8', '') + A.tree(196, 122, 1.5, '#9CD3A0') + A.tree(238, 126, 1.2, '#8CC998') + A.tree(396, 118, 1.5, '#9CD3A0') + '</g>' + ln('M252 10 V136 M336 10 V136 M168 62 H420', '#fff', 5) + r(152, 138, 284, 10, 4, '#fff', S) +
    [[176, .72, '#FFB59E'], [222, .62, '#8DB6F4'], [406, .72, '#F6C667']].map(function (q) { return A.leafy(q[0], 132, q[1], q[2]); }).join('') +
    // hanging plants
    [[196, 18], [390, 14]].map(function (q) { return ln('M' + q[0] + ' -60 V' + q[1], K, 1.8) + many(5, function (i) { return p('M' + (q[0] - 14 + i * 7) + ' ' + (q[1] + 8) + ' c-6 10 4 16 0 ' + (22 + mix(i, 5) * 12).toFixed(0), 'none', 'stroke="#6DBB85" stroke-width="5" stroke-linecap="round"'); }) + p('M' + (q[0] - 17) + ' ' + q[1] + ' H' + (q[0] + 17) + ' C' + (q[0] + 15) + ' ' + (q[1] + 18) + ' ' + (q[0] - 15) + ' ' + (q[1] + 18) + ' ' + (q[0] - 17) + ' ' + q[1] + ' Z', '#FFB59E', S); }).join('') +
    // the shelf with bottles
    r(6, 66, 132, 8, 3, '#DDA37A', S) + bottle(24, 65, '#F4766F') + bottle(50, 65, '#FFD25E', 1, 34) + bottle(76, 65, '#8DB6F4') + bottle(102, 65, '#A9DB9C', 1, 32) + bottle(125, 65, '#B7A2F0', .85) +
    r(0, 196, 640, 74, 0, '#E7EEF0', '') + many(9, function (i) { return many(3, function (j) { return (i + j) % 2 ? r(i * 74 - 10 - j * 6, 197 + j * 23, 74 + j, 23, 0, '#F6FAFA', '') : ''; }); }) + r(0, 188, 640, 9, 0, '#fff', '') + ln('M0 197 H640', '#BFCDD0', 2.4) +
    A.shade(82, 254, 52, 6) + at(82 - 80 * .98, 108, .98, A.hoot('Scientist')) +
    // the work table in the middle
    r(176, 206, 244, 13, 5, '#DDA37A', S) + r(188, 219, 220, 46, 2, '#FFF8E8', S) + r(202, 229, 84, 26, 4, '#fff', M) + r(310, 229, 84, 26, 4, '#fff', M) + c(244, 242, 3, '#8CCFA0', M) + c(352, 242, 3, '#8CCFA0', M) +
    // small things on the table: a stand with tubes, a magnifying glass
    r(190, 186, 58, 5, 2, '#C98F5F', M) + ['#F4766F', '#FFD25E', '#8DB6F4', '#A9DB9C'].map(function (f, i) { return r(195 + i * 13, 168, 9, 34, 4.5, '#F6FBFF', M) + r(196.4 + i * 13, 184, 6.2, 16.6, 3, f, ''); }).join('') + r(190, 200, 58, 6, 2, '#C98F5F', M);
  var FRONT = r(446, 206, 118, 13, 5, '#8CCFA0', S) + r(454, 219, 102, 46, 2, '#FFF8E8', S) + at(505, 240, 1, p('M-5 -13 H5 M-3 -13 V-4 L-11 9 C-12 12 -10 13 -8 13 H8 C10 13 12 12 11 9 L3 -4 V-13', '#fff', M) + p('M-7 4 H7 L10 10 C10.6 12 9 12 8 12 H-8 C-9 12 -10.6 12 -10 10 Z', '#F4766F', '')) + A.leafy(608, 242, 1.3, '#8DB6F4') + rose(601, 208, 1) + rose(622, 214, .9);

  // ----- things to test. The picture is about 44 wide, the middle is 0,0 -----
  var THING = {
    duck: ['Rubber duck', 1, 0, function () { return p('M-18 4 C-24 -8 -8 -12 -4 -5 C-4 -22 16 -20 14 -8 C14 -2 12 0 14 4 C14 16 -12 18 -18 4 Z', '#FFD25E', M) + p('M13 -9 L22 -7 L13 -3 Z', '#F9A84B', M) + c(7, -10, 1.8, K, '') + p('M-10 4 q5 6 11 0', 'none', M); }],
    apple: ['Apple', 1, 0, function () { return p('M0 -9 C-8 -16 -20 -10 -18 3 C-17 14 -8 20 0 16 C8 20 17 14 18 3 C20 -10 8 -16 0 -9 Z', '#EF6A6A', M) + ln('M0 -9 C0 -14 2 -18 4 -20', K, 2.6) + p('M3 -14 C6 -20 13 -20 16 -17 C13 -12 7 -11 3 -14 Z', '#8CC892', M) + ln('M-12 -3 q1 -5 5 -6', '#fff', 3); }],
    leaf: ['Leaf', 1, 0, function () { return p('M-20 10 C-18 -12 2 -20 20 -14 C18 4 2 18 -14 12 Z', '#8CC892', M) + ln('M-22 15 C-10 6 2 -4 13 -9 M-4 1 L-5 -8 M3 -4 L10 1', '#4E9563', 2); }],
    cork: ['Cork', 1, 0, function () { return p('M-10 -14 H10 L13 14 H-13 Z', '#D9A677', M) + e(0, -14, 10, 4, '#EBC49B', M) + c(-4, 0, 1.6, '#B07F54', '') + c(5, 6, 1.8, '#B07F54', '') + c(2, -6, 1.3, '#B07F54', ''); }],
    pencil: ['Pencil', 1, 0, function () { return '<g transform="rotate(-24)">' + r(-20, -5, 32, 10, 1, '#FFD25E', M) + p('M12 -5 L22 0 L12 5 Z', '#FFE9D2', M) + r(-25, -5, 6, 10, 2, '#FA9E88', M) + ln('M-18 0 H12', '#E9A93A', 1.6) + '</g>'; }],
    beach: ['Beach ball', 1, 0, function () { return c(0, 0, 18, '#fff', M) + p('M0 -18 C-12 -10 -12 10 0 18 C-20 18 -24 -14 0 -18 Z', '#8DB6F4', M) + p('M0 -18 C12 -10 12 10 0 18 C20 18 24 -14 0 -18 Z', '#FA9E88', M); }],
    stone: ['Stone', 0, 0, function () { return p('M-20 10 C-24 -4 -10 -16 2 -13 C16 -14 24 0 19 10 C14 16 -14 16 -20 10 Z', '#A9AEC0', M) + ln('M-12 -2 q4 -6 10 -6', '#D3D7E2', 3) + ln('M4 4 l7 -4', '#858BA1', 2); }],
    coin: ['Coin', 0, 0, function () { return c(0, 0, 16, '#FFC93F', M) + c(0, 0, 10.5, '#FFE08A', 'stroke="#D99A2B" stroke-width="1.6"') + at(0, 0, .8, p(A.star, '#F0A23A', '')); }],
    marble: ['Glass marble', 0, 0, function () { return c(0, 0, 14, '#A9DDF2', M) + p('M-9 6 C-4 -6 4 6 10 -5 C6 8 -2 12 -9 6 Z', '#B7A2F0', '') + ln('M-7 -6 q3 -4 7 -4', '#fff', 3); }],
    nail: ['Iron nail', 0, 1, function () { return '<g transform="rotate(-36)">' + p('M-14 -3.4 H16 L24 0 L16 3.4 H-14 Z', '#A9B4C6', M) + r(-20, -9, 6, 18, 2, '#8C98AE', M) + ln('M-10 -.6 H12', '#fff', 1.8) + '</g>'; }],
    clip: ['Paper clip', 0, 1, function () { return '<g transform="rotate(-30)">' + ['stroke="' + K + '" stroke-width="7"', 'stroke="#A9B4C6" stroke-width="3.2"'].map(function (o) { return p('M14 -6 H-12 C-20 -6 -20 7 -12 7 H14 C22 7 22 -11 14 -11 H-8', 'none', o + ' stroke-linecap="round" stroke-linejoin="round"'); }).join('') + '</g>'; }],
    bolt: ['Iron bolt', 0, 1, function () { return p('M-9 -18 H9 L14 -11 L9 -4 H-9 L-14 -11 Z', '#A9B4C6', M) + r(-6, -4, 12, 22, 2, '#C3CCDA', M) + ln('M-6 2 l12 3 M-6 8 l12 3 M-6 14 l12 3', K, 1.6); }],
    shoe: ['Iron horseshoe', 0, 1, function () { return ['stroke="' + K + '" stroke-width="13"', 'stroke="#8C98AE" stroke-width="8"'].map(function (o) { return p('M-11 14 C-20 -6 -12 -15 0 -15 C12 -15 20 -6 11 14', 'none', o + ' stroke-linecap="round"'); }).join('') + [[-13, 6], [-13, -5], [0, -15], [13, -5], [13, 6]].map(function (q) { return c(q[0], q[1], 1.5, K, ''); }).join(''); }],
    cup: ['Paper cup', 1, 0, function () { return p('M-14 -14 H14 L10 16 H-10 Z', '#fff', M) + p('M-13 -5 H13 L12 5 H-12 Z', '#8CCFA0', M) + e(0, -14, 14, 4, '#EDF3F6', M); }]
  };
  function thing(k, w) { return '<svg viewBox="-27 -24 54 48" width="' + w + '" aria-hidden="true">' + THING[k][3]() + '</svg>'; }
  function test(kind, d) {
    var i = kind === 'float' ? 1 : 2, all = shuffle(keys(THING)), n = d < 3 ? 2 : d < 6 ? 3 : 4, yes = all.filter(function (k) { return THING[k][i]; }).slice(0, n), no = all.filter(function (k) { return !THING[k][i]; }).slice(0, (d < 6 ? 6 : 8) - n);
    return kind === 'float' ? { kind: 'float', yes: yes, items: shuffle(yes.concat(no)), text: 'I am going to the lake! Which ' + n + ' things float?', bye: 'They float! Thank you!' } : { kind: 'magnet', yes: yes, items: shuffle(yes.concat(no)), text: 'I got a magnet! Which ' + n + ' things will it pull?', bye: 'Snap! It really works!' };
  }
  // ----- shadow puppets: near the lamp the shadow is big, near the wall it is small -----
  var PUP = { star: ['Star', A.star, 1.7, '#FFD25E'], heart: ['Heart', A.heart, 1.9, '#F4766F'], house: ['House', 'M-15 16 V-2 H-19 L0 -19 L19 -2 H15 V16 Z', 1, '#8DB6F4'], fish: ['Fish', 'M-20 0 C-14 -14 4 -14 11 -2 L20 -11 V11 L11 2 C4 14 -14 14 -20 0 Z', 1, '#FA9E88'], boat: ['Boat', 'M-19 5 H-3 V-18 L16 1 H2 V5 H19 L12 16 H-12 Z', 1, '#8CCFA0'], tree: ['Tree', 'M0 -20 L14 -3 H8 L17 9 H4 V18 H-4 V9 H-17 L-8 -3 H-14 Z', 1, '#A9DB9C'] }, FAR = [80, 115, 150, 185, 220];
  function puppet(k, f, o) { var u = PUP[k]; return '<g transform="translate(0 ' + (k === 'heart' ? -9 : 0) + ') scale(' + u[2] + ')">' + p(u[1], f, o === undefined ? M.replace('"2"', '"' + (2 / u[2]).toFixed(2) + '"') : o) + '</g>'; }
  function day(d) {
    var P = d < 3 ? [1, 2, 3] : d < 6 ? [1, 2, 5] : d < 8 ? [2, 3, 7] : [3, 4, 9], size = d < 3 ? 10 : 20, goal = d < 2 ? 4 + any(5) : d < 3 ? 5 + any(5) : d < 6 ? 8 + any(12) : 12 + any(8), least = d < 2 ? 0 : (function () { for (var n = 1; n < 9; n++) { if ((function go(g, u) { return u ? P.some(function (x) { return x <= g && go(g - x, u - 1); }) : !g; })(goal, n)) return n; } return 0; })();
    // from day 9 the cups and the jar grow every day
    if (d > 8) { P = [d - 5 + any(2), d - 3 + any(2), d - 1 + any(2)]; goal = 0; for (var u = 3 + any(2); u; u--) goal += P[any(3)]; size = Math.ceil((goal + 2) / 50) * 50; least = 1; while (!(function go(g, u) { return u ? P.some(function (x) { return x <= g && go(g - x, u - 1); }) : !g; })(goal, least)) least++; }
    var m = { kind: 'measure', goal: goal, size: size, cups: P, use: least, text: 'My little plant needs ' + goal + ' spoons of water. No more, no less!', bye: 'It is growing already!' };
    var toys = shuffle(keys(PUP)).slice(0, d < 4 ? 3 : d < 7 ? 4 : 6), sh = { kind: 'shadow', toys: toys, toy: toys[any(toys.length)], at: d < 2 ? [0, 2, 4][any(3)] : any(5), text: 'We play shadow theater! Can you make this shadow?', bye: 'Yes! That is the one!' };
    // the recipe: so many spoons and cups make one step of foam. It changes, so children read it again
    var mixes = d < 3 ? [1, 1] : d < 5 ? d % 2 ? [1, 2] : [2, 1] : d < 7 ? d % 2 ? [1, 3] : [3, 1] : d % 2 ? [3, 2] : [2, 3], v = { kind: 'volcano', need: mixes, goal: d < 2 ? 2 + any(2) : d < 3 ? 3 + any(3) : d < 5 ? 2 + any(2) : d < 7 ? 2 : d < 9 ? 2 + any(2) : 3, text: 'Tonight is the volcano show! The foam must flow down to the flag.', bye: 'It works! See you tonight!' };
    return shuffle([sh, m, test('float', d), test('magnet', d)]).concat(v);
  }

  // the volcano: the ground is 0,0. Foam wells up at the top and runs down the sides, 5 steps from top to bottom
  var HILL = 'M-108 0 C-62 -16 -50 -72 -30 -112 H30 C50 -72 62 -16 108 0 C60 10 -60 10 -108 0 Z', STEP = 20;
  function side(y) { for (var t = 0; t <= 1; t += .01) { var u = 1 - t, b = u * u * u * -112 + 3 * u * u * t * -72 + 3 * u * t * t * -16; if (b >= y) return u * u * u * 30 + 3 * u * u * t * 50 + 3 * u * t * t * 62 + t * t * t * 108; } return 108; }
  function volcano(goal, L, id, plain) {
    var len = [.7, .98, .78, 1, .74, .96, .8], down = 'M-91 -140', puff = [[-20, -113, 11], [20, -113, 11], [-9, -118, 13], [10, -119, 12], [0, -124, 11]], k = Math.min(1, L);
    len.forEach(function (q, i) { var y = (-112 + Math.max(0, L * q) * STEP - 6).toFixed(1); down += ' V' + y + ' a13 13 0 0 0 26 0'; });
    return A.shade(0, 4, 112, 7) + p(HILL, '#C99A74', S) + p('M30 -112 C50 -72 62 -16 108 0 C80 6 40 8 10 8 C44 -20 40 -70 16 -112 Z', 'rgba(74,48,110,.13)', '') + ln('M-60 -18 l12 -14 M-34 -50 l8 -16 M52 -20 l-10 -14 M-10 -14 l8 -12', '#A87B58', 3.4) + e(0, -112, 30, 8, '#7A5560', S) +
      (L > .02 ? '<clipPath id="vh' + id + '">' + p(HILL, '#000', '') + '</clipPath><g clip-path="url(#vh' + id + ')">' + p(down + ' V-140 Z', '#FB9F6B', S) + many(26, function (i) { var x = -84 + mix(i, 2) * 168, y = -108 + mix(i, 6) * Math.max(0, L * STEP * .72 - 8); return c(x.toFixed(1), y.toFixed(1), (2 + mix(i, 9) * 3).toFixed(1), 'rgba(255,255,255,.5)', ''); }) + '</g>' + p(HILL, 'none', S) +
        '<g class="sc-puff" style="transform-origin:0 -112px"><g transform="translate(0 -112) scale(' + k.toFixed(2) + ') translate(0 112)">' + puff.map(function (q) { return c(q[0], q[1], q[2], '#FB9F6B', S); }).join('') + puff.map(function (q) { return c(q[0], q[1], q[2] - 1.3, '#FB9F6B', ''); }).join('') + r(-28, -115, 56, 12, 6, '#FB9F6B', '') + c(-9, -122, 4, 'rgba(255,255,255,.65)', '') + c(9, -118, 2.8, 'rgba(255,255,255,.6)', '') + c(-20, -113, 2.6, 'rgba(255,255,255,.6)', '') + '</g></g>' : '') +
      (plain ? '' : many(5, function (i) { var y = -112 + (i + 1) * STEP, x = side(y); return i + 1 === goal ? '' : ln('M' + (x - 5).toFixed(1) + ' ' + y + ' h12', K, 2.4) + '<text x="' + (x + 13).toFixed(1) + '" y="' + (y + 5) + '" font-family="Fredoka,sans-serif" font-weight="600" font-size="14" fill="' + K + '">' + (i + 1) + '</text>'; })) +
      (goal ? at(side(-112 + goal * STEP), -112 + goal * STEP, 1, ln('M-6 0 H4 V-30', K, 3) + p('M4 -31 H31 L25 -22 L31 -13 H4 Z', '#8CCFA0', M) + '<text x="14" y="-17.4" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="14" fill="' + K + '">' + goal + '</text>') : '');
  }
  function spoon() { return ln('M0 2 V13', K, 5) + ln('M0 2 V12.6', '#C3CCDA', 2.4) + e(0, -5, 7.5, 8, '#C3CCDA', M) + e(0, -6.4, 5.4, 5, '#fff', ''); }
  function cup() { return p('M-10 -9 H8 L6 11 H-8 Z', '#fff', M) + p('M-9 -3 H7 L6 11 H-8 Z', '#FFE39A', M) + p('M8 -5 C16 -6 15 6 7 5', 'none', M); }

  var PLAY = {
    // pick a puppet and a place, then turn on the lamp and look
    shadow: function (q, api) {
      var toy = '', place = -1, tries = 0, on = false;
      function big(i) { return 260 / FAR[i]; }
      function shade(k, i, f, o) { return at(370, 98, big(i) * .94, puppet(k, f, o)); }
      function pic() {
        return p('M2 16 Q2 2 16 2 H434 Q448 2 448 16 V198 H2 Z', on ? '#FFF6D8' : '#D9DDF3', '') + (on ? p('M52 98 L300 10 V186 Z', '#FFE58F', '') : '') + r(2, 172, 446, 28, 0, '#DDA37A', '') + r(300, 10, 140, 176, 10, on ? '#FFFBEA' : '#F1F1FA', S) +
          (on && toy && place >= 0 ? shade(toy, place, '#8A80AE', '') : '') + shade(q.toy, q.at, 'none', 'stroke="' + K + '" stroke-width="' + (2.6 / big(q.at) / PUP[q.toy][2]).toFixed(2) + '" stroke-dasharray="' + [5, 4].map(function (n) { return (n / big(q.at) / PUP[q.toy][2]).toFixed(2); }).join(' ') + '" stroke-linejoin="round"') +
          FAR.map(function (x, i) { return e(40 + x, 181, 15, 9, place === i ? '#FFCF5C' : '#FFF3DC', M) + '<text x="' + (40 + x) + '" y="186" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="14" fill="' + K + '">' + (i + 1) + '</text>'; }).join('') +
          (toy && place >= 0 ? ln('M' + (40 + FAR[place]) + ' 104 V174', K, 5) + ln('M' + (40 + FAR[place]) + ' 104 V173', '#E9B66B', 2.2) + at(40 + FAR[place], 98, .94, puppet(toy, PUP[toy][3])) : '') +
          r(22, 172, 34, 8, 3, '#7FA9F0', S) + ln('M39 172 V118', K, 6) + ln('M39 172 V118', '#7FA9F0', 2.6) + c(50, 98, 11, on ? '#FFE27A' : '#fff', S) + p('M14 86 L44 78 Q50 98 44 118 L14 110 Q8 98 14 86 Z', '#7FA9F0', S) + r(2, 2, 446, 196, 14, 'none', S);
      }
      api.desk('<div class="dk-side"><svg class="sc-room" viewBox="0 0 450 200" role="img" aria-label="A lamp, five places, and a wall with the shadow to make: ' + PUP[q.toy][0] + '"></svg><div><div class="dk-tiles sc-pups">' + q.toys.map(function (k) { return '<button type="button" data-t="' + k + '"><svg viewBox="-23 -23 46 46" width="44" aria-hidden="true">' + puppet(k, PUP[k][3]) + '</svg><span>' + PUP[k][0] + '</span></button>'; }).join('') + '</div><div class="sc-pick"><b>Place</b><div>' + FAR.map(function (x, i) { return '<button type="button" data-p="' + i + '" aria-label="Place ' + (i + 1) + '">' + (i + 1) + '</button>'; }).join('') + '</div></div><button type="button" class="jg-btn" data-go>Lamp on!</button></div></div>', 'Pick a puppet and a place. Fit the dotted line!');
      function draw() { api.work.querySelector('.sc-room').innerHTML = pic(); api.work.querySelectorAll('[data-t]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.t === toy); b.setAttribute('aria-pressed', b.dataset.t === toy); }); api.work.querySelectorAll('[data-p]').forEach(function (b) { b.classList.toggle('is-on', Number(b.dataset.p) === place); b.setAttribute('aria-pressed', Number(b.dataset.p) === place); }); api.work.querySelector('[data-go]').disabled = !toy || place < 0; }
      draw();
      api.onTap(async function (b) {
        if (b.dataset.t || b.dataset.p) { on = false; if (b.dataset.t) toy = b.dataset.t; else place = Number(b.dataset.p); tone(SOUND.pop); draw(); api.kit.hint(!toy ? 'Now pick a puppet.' : place < 0 ? 'Now pick a place for it.' : 'Will it fit the dotted line? Turn on the lamp!'); return; }
        on = true; tries++; draw(); tone([[523, 0, .1], [784, .08, .3, 'sine']]); var mine = api.mine(); api.busy(true); await api.kit.wait(700); if (!mine()) return; api.busy(false);
        if (toy === q.toy && place === q.at) { api.win(q.bye); return; }
        var say = toy !== q.toy ? 'That is a different shape. Try another puppet.' : place < q.at ? 'Too big! Move it closer to the wall.' : 'Too small! Move it closer to the lamp.'; if (tries > 2) api.oops(say); else { tone(SOUND.oops); api.kit.hint(say); }
      });
    },
    float: function (q, api) { guess(q, api, 1); }, magnet: function (q, api) { guess(q, api, 2); },
    measure: function (q, api) {
      var got = 0, used = 0, H = 104, tip = q.use ? 'Fill it to ' + q.goal + '. Use only ' + q.use + (q.use > 1 ? ' pours.' : ' pour.') : 'Fill the jar to exactly ' + q.goal + '.', step = q.size / 10;
      api.desk('<div class="dk-side"><svg class="sc-jar" viewBox="-46 -126 112 132" role="img" aria-label="The jar"></svg><div><p class="sc-used" aria-live="polite"></p><div class="sc-drops">' + q.cups.map(function (n) { return '<button type="button" data-n="' + n + '"><svg viewBox="-16 -14 32 28" width="34" aria-hidden="true">' + p('M-10 -9 H8 L6 11 H-8 Z', '#fff', M) + p('M-9 -1 H7 L6 11 H-8 Z', '#7FB3F2', M) + p('M8 -5 C16 -6 15 6 7 5', 'none', M) + '</svg>+' + n + '</button>'; }).join('') + '</div><div class="dk-line"><button type="button" class="jg-btn is-plain" data-out>Empty it</button><button type="button" class="jg-btn" data-go>Water the plant</button></div></div></div>', tip);
      function draw() { var y = -4 - got / q.size * H; api.work.querySelector('.sc-jar').innerHTML = '<clipPath id="jr">' + r(-34, -118, 68, 116, 12, '#000', '') + '</clipPath>' + r(-34, -118, 68, 116, 12, 'rgba(240,250,255,.9)', '') + '<g clip-path="url(#jr)">' + (got ? r(-36, y, 72, 130, 0, '#8CC4F4', '') + p('M-36 ' + y + ' q9 -5 18 0 t18 0 t18 0 t18 0 v6 H-36 Z', '#BFE0FA', '') : '') + '</g>' + r(-34, -118, 68, 116, 12, 'none', S) + many(10, function (i) { var n = (i + 1) * step, a = -4 - (i + 1) / 10 * H; return ln('M34 ' + a + ' H' + (n === q.goal ? 8 : 18), K, 2) + (i % 2 || step < 2 && 0 ? '<text x="42" y="' + (a + 4.4) + '" font-family="Fredoka,sans-serif" font-weight="600" font-size="12.5" fill="' + K + '">' + n + '</text>' : ''); }) + ln('M-26 -104 V-60', '#fff', 5) + (q.use ? '' : '<text x="-8" y="-14" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="' + K + '">' + got + '</text>'); api.work.querySelector('.sc-used').textContent = q.use ? 'Pours: ' + used + ' of ' + q.use : 'You need ' + q.goal; api.work.querySelector('[data-go]').disabled = !got; api.work.querySelectorAll('[data-n]').forEach(function (b) { b.disabled = q.use && used >= q.use; }); }
      draw();
      api.onTap(function (b) {
        if (b.dataset.n) { var n = Number(b.dataset.n); if (got + n > q.size) { api.kit.hint('The jar is too full for that!'); return; } got += n; used++; tone([[300 + Math.min(20, got) * 24, 0, .2, 'sine'], [360 + Math.min(20, got) * 24, .1, .2, 'sine']]); draw(); if (got > q.goal) api.kit.hint('Oh, that is too much! Empty it and try again.'); return; } if ('out' in b.dataset) { got = used = 0; tone(SOUND.pop); draw(); api.kit.hint(tip); return; }
        if (got === q.goal) { api.thing(look(q, 1)); api.win(q.bye); } else api.oops(got > q.goal ? 'Too much! It needs ' + q.goal + '. The jar shows ' + got + '.' : 'Not enough. It needs ' + q.goal + '. The jar shows ' + got + '.');
      });
    },
    // baking soda and vinegar: both are needed, what is left over does nothing
    volcano: function (q, api) {
      var n = [0, 0], tries = 0, WHAT = [['Baking soda', spoon, 'spoon'], ['Vinegar', cup, 'cup']], tip = 'Read the recipe. How much do you need?', max = Math.max(6, q.goal * Math.max(q.need[0], q.need[1]));
      function icon(f) { return '<svg viewBox="-15 -16 32 32" width="30" aria-hidden="true">' + f() + '</svg>'; }
      api.desk('<div class="dk-side"><svg class="sc-hill" viewBox="-116 -146 256 164" role="img" aria-label="The volcano, with a flag at step ' + q.goal + '"></svg><div><p class="sc-recipe">' + WHAT.map(function (x, i) { return '<span>' + q.need[i] + '&nbsp;' + x[2] + (q.need[i] > 1 ? 's' : '') + icon(x[1]) + '</span>'; }).join(' + ') + ' = 1 step</p>' + WHAT.map(function (x, i) { return '<div class="sc-pick' + (max > 6 ? ' is-many' : '') + '"><b>' + x[0] + '</b><div>' + many(max, function (k) { return '<button type="button" data-w="' + i + '" data-n="' + (k + 1) + '" aria-label="' + (k + 1) + ' ' + x[2] + (k ? 's' : '') + ' of ' + x[0].toLowerCase() + '">' + (k + 1) + '</button>'; }) + '</div></div>'; }).join('') + '<button type="button" class="jg-btn" data-go>Mix!</button></div></div>', tip);
      function draw(L) { api.work.querySelector('.sc-hill').innerHTML = volcano(q.goal, L || 0, 'd'); }
      function marks() { api.work.querySelectorAll('[data-n]').forEach(function (b) { var k = Number(b.dataset.n); b.classList.toggle('is-on', k <= n[b.dataset.w]); b.setAttribute('aria-pressed', k === n[b.dataset.w]); }); api.work.querySelector('[data-go]').disabled = !n[0] || !n[1]; }
      draw(); marks();
      api.onTap(async function (b) {
        if (b.dataset.n) { n[b.dataset.w] = Number(b.dataset.n); tone([[300 + b.dataset.n * 50, 0, .14, 'sine']]); marks(); draw(); return; }
        var can = n.map(function (x, i) { return Math.floor(x / q.need[i]); }), foam = Math.min(can[0], can[1], 5), mine = api.mine(); api.busy(true); tries++; api.kit.hint('Fizz, fizz, fizz...'); tone([[196, 0, .7, 'triangle', .06], [247, .2, .7, 'triangle', .06]]);
        for (var L = 0; L < foam; L += .07) { draw(L); await api.kit.wait(32); if (!mine()) return; } draw(foam); await api.kit.wait(250); if (!mine()) return;
        if (foam === q.goal) { q.made = 1; api.thing(look(q)); api.busy(false); api.win(q.bye); return; }
        var low = can.map(function (x) { return x < q.goal; }), say = foam > q.goal ? 'It went past the flag! Use a little less.' : low[0] && low[1] ? 'It stopped too soon. Use more of both!' : low[0] ? 'It stopped too soon. It needs more baking soda!' : 'It stopped too soon. It needs more vinegar!'; if (tries > 2) api.oops(say); else { tone(SOUND.oops); api.kit.hint(say); } api.busy(false);
      });
    }
  };
  // guess first, then test it for real
  function guess(q, api, col) {
    var pick = [], n = q.yes.length, water = col === 1;
    function choose(say) {
      api.desk('<div class="dk-tiles sc-things">' + q.items.map(function (k) { return '<button type="button" data-k="' + k + '">' + thing(k, 54) + '<span>' + THING[k][0] + '</span></button>'; }).join('') + '</div><button type="button" class="jg-btn" data-go>Test it!</button>', say || 'Make a guess. Pick ' + n + ' things.');
      draw();
      api.onTap(async function (b) {
        if (b.dataset.k) { var i = pick.indexOf(b.dataset.k); if (i >= 0) pick.splice(i, 1); else if (pick.length < n) pick.push(b.dataset.k); else { api.kit.hint('You have ' + n + '. Tap one to put it back.'); return; } tone(SOUND.pop); draw(); return; }
        if (!('go' in b.dataset)) return; var mine = api.mine(), good = pick.filter(function (k) { return THING[k][col]; }); api.busy(true); api.kit.hint('Let us find out!');
        api.work.firstChild.innerHTML = '<svg class="sc-tank" viewBox="0 0 440 196" role="img" aria-label="The test">' + (water ? r(40, 62, 360, 126, 14, '#EAF7FD', S) + p('M42 88 q22 -8 45 0 t45 0 t45 0 t45 0 t45 0 t45 0 t45 0 t41 0 V174 Q398 186 386 186 H54 Q42 186 42 174 Z', '#A6D8F5', '') + ln('M60 170 q10 -5 20 0 M330 172 q10 -5 20 0', '#fff', 3) + ln('M42 88 q22 -8 45 0 t45 0 t45 0 t45 0 t45 0 t45 0 t45 0 t41 0', '#fff', 3.4) + ln('M54 78 V150', '#fff', 5) : r(56, 12, 328, 44, 8, '#F4766F', S) + p('M220 12 H376 Q384 12 384 20 V48 Q384 56 376 56 H220 Z', '#8DB6F4', S) + ln('M70 21 H206 M234 21 H368', 'rgba(255,255,255,.6)', 4) + '<g text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#fff"><text x="138" y="46">N</text><text x="302" y="46">S</text></g>' + r(40, 176, 360, 12, 5, '#DDA37A', S)) + pick.map(function (k, i) { return '<g class="sc-fall" style="transform:translate(' + (220 + (i - (n - 1) / 2) * 104) + 'px,' + (water ? 30 : 154) + 'px)">' + THING[k][3]() + '</g>'; }).join('') + '</svg>';
        await api.kit.wait(700); if (!mine()) return;
        var g = api.work.querySelectorAll('.sc-fall'); pick.forEach(function (k, i) { var yes = THING[k][col], x = 220 + (i - (n - 1) / 2) * 104; g[i].style.transform = 'translate(' + x + 'px,' + (water ? yes ? 82 : 166 : yes ? 82 : 154) + 'px)'; }); tone(water ? [[392, 0, .2, 'sine'], [294, .16, .3, 'sine']] : [[784, .5, .1], [1047, .56, .14]]); await api.kit.wait(1500); if (!mine()) return;
        if (good.length === n) { api.busy(false); api.win(q.bye, water && pick.indexOf('apple') >= 0 ? 'Surprise! An apple floats because it has a lot of air inside.' : ''); return; }
        var bad = pick.filter(function (k) { return !THING[k][col]; }), say = 'The ' + THING[bad[0]][0].toLowerCase() + (water ? ' sinks! ' : ' does not move! ') + (water ? 'It is too heavy for its size.' : 'Magnets pull iron.'); api.oops(say); await api.kit.wait(1900); if (!mine()) return; q.out = (q.out || []).concat(bad); pick = good; api.busy(false); choose('Now you know more! Pick ' + bad.length + ' new ' + (bad.length > 1 ? 'things.' : 'thing.'));
      });
    }
    function draw() { api.work.querySelectorAll('[data-k]').forEach(function (b) { var on = pick.indexOf(b.dataset.k) >= 0; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); b.disabled = (q.out || []).indexOf(b.dataset.k) >= 0; }); api.work.querySelector('[data-go]').disabled = pick.length < n; }
    choose();
  }
  // what stands on the table in the middle of the lab
  function look(q, a, b) {
    var x = 334, y = 206;
    if (q.kind === 'shadow') return at(x, y, 1, r(-62, -104, 124, 88, 8, '#FFFBEA', S) + e(0, -46, 40, 30, '#FFF0B8', '') + at(0, -60, 1.5, puppet(q.toy, '#8A80AE', '')) + r(-68, -110, 136, 11, 5, '#F4766F', S) + p('M-60 -99 C-54 -70 -60 -40 -62 -16 H-50 C-40 -44 -42 -74 -40 -99 Z M60 -99 C54 -70 60 -40 62 -16 H50 C40 -44 42 -74 40 -99 Z', '#FA9E88', S) + r(-68, -18, 136, 18, 4, '#F0C48E', S));
    if (q.kind === 'measure') return at(x, y, 1, a ? ln('M0 -28 V-78', '#5E9F70', 5) + p('M0 -52 C-20 -54 -26 -66 -24 -72 C-10 -72 -1 -64 0 -52 Z M0 -44 C20 -46 26 -58 24 -64 C10 -64 1 -56 0 -44 Z', '#8CC892', S) + many(7, function (i) { return '<g transform="translate(0 -88) rotate(' + i * 51.4 + ')">' + p('M0 0 C-8 -8 -7 -20 0 -22 C7 -20 8 -8 0 0 Z', '#FFD25E', M) + '</g>'; }) + c(0, -88, 7, '#C98A55', M) : ln('M0 -28 V-46', '#5E9F70', 4) + p('M0 -40 C-12 -42 -15 -50 -14 -54 C-5 -54 0 -48 0 -40 Z M0 -40 C12 -42 15 -50 14 -54 C5 -54 0 -48 0 -40 Z', '#A9D8A8', M)) + at(x, y, 1, p('M-22 -28 H22 L17 0 H-17 Z', '#FFB59E', S) + r(-25, -34, 50, 9, 3, '#FFB59E', S));
    if (q.kind === 'float') return at(x, y, 1, p('M-58 -56 H58 V-8 Q58 0 50 0 H-50 Q-58 0 -58 -8 Z', '#EAF7FD', S) + p('M-56 -38 q14 -6 28 0 t28 0 t28 0 t28 0 V-8 Q56 -2 50 -2 H-50 Q-56 -2 -56 -8 Z', '#A6D8F5', '') + at(-6, -46, .9, p('M-24 2 H24 L16 16 H-16 Z', '#F4766F', M) + ln('M0 2 V-32', K, 2.6) + p('M3 -30 C16 -22 18 -12 17 -4 H3 Z', '#fff', M)));
    if (q.kind === 'magnet') return at(x, y - 44, 1, ['stroke="' + K + '" stroke-width="29"', 'stroke="#F4766F" stroke-width="23"'].map(function (o) { return p('M-27 30 V-10 C-27 -46 27 -46 27 -10 V30', 'none', o); }).join('') + r(-39.6, 20, 25, 22, 1, '#E6ECF5', S) + r(14.6, 20, 25, 22, 1, '#E6ECF5', S) + ln('M-31 10 V-10 C-31 -22 -24 -30 -14 -33', 'rgba(255,255,255,.7)', 4) + ln('M-54 14 l-8 -5 M-54 28 h-9 M54 14 l8 -5 M54 28 h9', '#F2B53A', 3.4));
    return at(x, y - 2, .62, volcano(0, q.made ? q.goal : 0, 'l', 1));
  }

  // ----- the evening: the child pours the vinegar and the foam runs down to the flag -----
  async function show(api) {
    var over = api.kit.q('.jg-over'), goal = api.s.ask[4].goal, X = [56, 142, 534, 604, 216], Y = [252, 272, 272, 252, 280];
    function pic(L, cheer) { return A.grad('scn', '#A9B4EE', '#FBD9BC') + r(0, 0, 640, 316, 0, 'url(#scn)', '') + many(20, function (i) { return at(mix(i, 1) * 640, 12 + mix(i, 2) * 90, .28 + mix(i, 3) * .3, p(A.star, '#FFFBE6', '')); }) + p('M0 206 C100 168 190 202 300 184 C420 166 520 198 640 172 V316 H0 Z', '#C2DFB9', '') + A.tree(60, 200, 1.9, '#A3D2A2') + A.tree(150, 198, 1.5, '#B0DAAC') + A.tree(500, 192, 1.6, '#B0DAAC') + A.tree(588, 190, 2, '#A3D2A2') + p('M0 232 C160 214 480 214 640 232 V316 H0 Z', '#A5D49C', S) + at(330, 262, 1.42, volcano(goal, L, 's', 1)) + X.map(function (x, i) { return '<g class="' + (cheer ? 'is-happy' : '') + '">' + at(x, Y[i], .68, ANIMALS.draw(api.s.cast[i])) + '</g>'; }).join('') + many(7, function (i) { return A.leafy(24 + i * 99, 330, .7, '#FFB59E'); }); }
    over.innerHTML = '<div class="jk-card dk-show" role="dialog" aria-label="The volcano show"><h3>Your volcano show!</h3><svg viewBox="0 0 640 316" aria-hidden="true">' + pic(0) + '</svg><p class="dk-name" aria-live="polite">Everyone is here. Pour the vinegar!</p><button type="button" class="jk-go" data-pour>Pour!</button></div>';
    over.hidden = false; over.onclick = null; var t = over.querySelector('.dk-name'), b = over.querySelector('[data-pour]'), v = over.querySelector('svg'); b.focus({ preventScroll: true });
    b.onclick = async function () {
      b.onclick = null; b.disabled = true; t.textContent = 'Fizz, fizz, fizz...'; tone([[196, 0, 1.4, 'triangle', .06], [247, .3, 1.4, 'triangle', .06], [294, .7, 1.4, 'triangle', .06]]);
      for (var L = 0; L < goal; L += .035) { v.innerHTML = pic(L); await api.kit.wait(34); }
      v.innerHTML = pic(goal, 1); t.textContent = 'It flows right to the flag!'; tone([523, 659, 784, 1047].map(function (f, i) { return [f, i * .12, .45]; })); await api.kit.wait(1400);
      b.removeAttribute('data-pour'); b.setAttribute('data-night', ''); b.textContent = 'Good night!'; b.disabled = false; b.focus({ preventScroll: true }); b.onclick = api.kit.endDay;
    };
  }

  var api = deskGame(box, { job: 'Scientist', name: 'scientist', place: 'The science lab', save: 'kidventure-scientist-preview', scene: SCENE, front: FRONT, wide: [0, -30, 640, 292], phone: [244, -46, 360, 308], pay: [468, 84], say: [440, 8, 184], guest: [505, 158, .8], praise: 'What a great scientist you are!', day: day, play: PLAY, show: show, look: look,
    news: function (d) { return { 3: [at(0, 22, .3, volcano(0, 3, 'n', 1)), 'A new volcano recipe'] }[d]; } });
  api.start();
  return { state: api.s, isReady: function () { return api.kit.ready && !api.busy(); }, ask: api.ask };
}
