// Hoot's Classroom: help the pupils with their hands up, and notice the one who looks sad. One short day of 4 pupils, then it closes (jobkit.js).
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
    BOOK: function () { return JOB.ART_FOR.read(); },
    MAP: function () { return JOB.ART_FOR.map(); }, HEART: function () { return at(0, -17, 2.5, p(A.heart, '#FF7F92', 'stroke="' + K + '" stroke-width=".9"')); }, CROWN: function () { return JOB.ART_FOR.crown(); }, SHIRT: function () { return JOB.ART_FOR.tee(); },
    HOUSE: function () { return r(-20, -5, 40, 27, 2, '#FFF1D6', M) + p('M-27 -3 L0 -27 L27 -3 Z', '#FA9E88', M) + r(-5, 6, 11, 16, 1, '#B98055', M) + r(-16, 3, 8, 8, 1, '#CFEAF7', M) + r(10, 3, 8, 8, 1, '#CFEAF7', M); },
    APPLE: function () { return p('M0 -10 C-8 -17 -24 -12 -22 5 C-20 20 -8 26 0 20 C8 26 20 20 22 5 C24 -12 8 -17 0 -10 Z', '#EF6A6A', M) + ln('M0 -10 Q0 -19 5 -24', '#8A5A44', 4) + p('M3 -17 C8 -27 18 -25 20 -21 C16 -14 8 -13 3 -17 Z', '#8CC892', M) + ln('M-14 -3 q-3 6 0 11', '#fff', 3); },
    FLOWER: function () { return JOB.ART_FOR.flower(); }, ROCKET: function () { return at(0, 0, .92, JOB.ART_FOR.rocket()); }, BASKET: function () { return JOB.ART_FOR.basket(); }, WINDOW: function () { return JOB.ART_FOR.window(); }, BRIDGE: function () { return JOB.ART_FOR.bridge(); }
  };
  // a paw, for the pupils and the picture on the table
  function paw(f, k) { return at(0, 0, k || 1, p('M-9 8 C-13 1 -11 -5 -9 -8 C-8 -13 -3 -13 -2 -10 C-1 -14 5 -14 5 -9 C8 -13 13 -8 10 -3 C12 3 10 8 7 10 C2 13 -5 12 -9 8 Z', f, M) + e(0, 3.500, 4, 3.200, '#F2B0AE', '') + c(-5, -4, 1.7, '#F2B0AE', '') + c(1, -6, 1.7, '#F2B0AE', '') + c(6.4, -3.6, 1.6, '#F2B0AE', '')); }

  // ----- the classroom: 640 x 262. The phone shows the middle -----
  var LINE = '#8A7565';
  function soft(s) { return s.split(K).join(LINE); } // the room has soft brown lines, Hoot and the pupils keep the dark one
  function books(list, y) { return list.map(function (q) { return '<g transform="rotate(' + (q[3] || 0) + ' ' + q[0] + ' ' + y + ')">' + r(q[0], y - q[2], q[1], q[2], 1.6, q[4], T) + ln('M' + (q[0] + 2) + ' ' + (y - q[2] + 5) + ' h' + (q[1] - 4), 'rgba(255,255,255,.75)', 1.6) + '</g>'; }).join(''); }
  function chalk(d, f, w) { return ln(d, f, w || 2.6); }
  var SCENE = soft(A.grad('tcw', '#FFF7E3', '#FFFBF1') + r(0, 0, 640, 262, 0, 'url(#tcw)', '') + many(60, function (i) { var x = 16 + (i % 15) * 44 + Math.floor(i / 15) % 2 * 22, y = 40 + Math.floor(i / 15) * 30; return at(x, y, .3, p(A.star, '#F8E6B8', '')); }) +
    p('M0 158 C120 150 240 162 360 155 C480 149 560 160 640 154 V210 H0 Z', '#D3E4CC', '') + ln('M0 158 C120 150 240 162 360 155 C480 149 560 160 640 154', '#AECBA6', 3) + r(0, 200, 640, 62, 0, '#F4DDBB', '') + ln('M0 200 H640', '#E0C196', 2) + [220, 241].map(function (y, k) { return ln('M0 ' + y + ' H640', '#E8CBA2', 1.3) + many(9, function (i) { return ln('M' + (26 + i * 76 + k * 36) + ' ' + y + ' v20', '#E8CBA2', 1.3); }); }).join('') +
    // a big round rug
    e(320, 240, 214, 34, '#C9DBF1', '') + e(320, 240, 200, 29, 'none', 'stroke="#FFFDF6" stroke-width="3" stroke-dasharray=".1 8" stroke-linecap="round"') + e(320, 240, 150, 20, '#DCE8F7', '') +
    // the chalkboard, with chalk doodles
    p('M170 28 C240 23 400 23 470 28 C480 29 483 36 483 44 C486 74 486 100 482 128 C481 138 476 143 468 144 C400 149 240 149 172 144 C164 143 159 138 158 128 C154 100 154 74 157 44 C157 36 160 29 170 28 Z', '#E3BD8A') + p('M174 35 C250 31 390 31 466 35 C474 36 476 41 476 47 C479 76 479 100 475 126 C474 133 470 136 464 137 C390 141 250 141 176 137 C170 136 166 133 165 126 C161 100 161 76 164 47 C164 41 166 36 174 35 Z', '#7DB3A0', T) + p('M172 120 C240 96 330 132 472 104 L470 130 C400 140 250 140 172 135 Z', 'rgba(255,255,255,.1)', '') +
    '<g fill="#FFFDF2" ' + FONT + '><text x="184" y="70" font-size="25" transform="rotate(-3 184 70)">Hello!</text><text x="186" y="103" font-size="21" transform="rotate(1.500 186 103)">2 + 3 = 5</text></g>' + chalk('M185 78 q9 -5 18 0 t18 -1 t18 -1 t16 -1', '#FFE7A3') +
    many(3, function (i) { var a = 26 - i * 6; return chalk('M' + (338 - a) + ' 96 C' + (338 - a) + ' ' + (96 - a * 1.3) + ' ' + (338 + a) + ' ' + (96 - a * 1.3) + ' ' + (338 + a) + ' 96', ['#FFC9BE', '#FFE7A3', '#CDEBD4'][i], 3); }) + chalk('M396 104 C395 96 395 88 396 82 L413 64 C419 69 425 75 431 82 C432 90 431 97 431 104 C420 105 408 105 396 104 M409 104 V93 C412 89 416 89 419 93 V104', '#FFF0C4') + chalk('M413 60 c-7 -8 -1 -13 0 -7 c2 -6 8 0 0 7', '#FFC9BE') + c(452, 60, 8, 'none', 'stroke="#FFE08A" stroke-width="2.8"') + many(8, function (i) { var a = i * .785; return chalk('M' + (452 + 12 * Math.cos(a)).toFixed(1) + ' ' + (60 + 12 * Math.sin(a)).toFixed(1) + ' L' + (452 + 16 * Math.cos(a)).toFixed(1) + ' ' + (60 + 16 * Math.sin(a)).toFixed(1), '#FFE08A', 2.4); }) +
    // an arched window with curtains
    p('M30 134 V74 C30 34 114 34 114 74 V134 Z', '#FFFDF8') + A.grad('tcs', '#CBE6F6', '#FFF6E0') + '<clipPath id="tcc"><path d="M37 128 V75 C37 42 107 42 107 75 V128 Z"/></clipPath><g clip-path="url(#tcc)">' + r(30, 36, 84, 96, 0, 'url(#tcs)', '') + A.cloud(58, 72, .9) + p('M30 110 C54 96 80 112 114 100 V132 H30 Z', '#BADBB2', '') + A.tree(88, 112, 1.5, '#F6C7CC') + '</g>' + ln('M72 50 V128 M37 90 H107', '#FFFDF8', 4) + p('M18 40 C30 36 46 36 56 40 C52 74 42 98 24 112 C18 90 17 62 18 40 Z M126 40 C114 36 98 36 88 40 C92 74 102 98 120 112 C126 90 127 62 126 40 Z', '#F6D3C8', T) + ln('M28 42 C30 62 28 84 26 100 M42 41 C42 60 36 80 30 94 M116 42 C114 62 116 84 118 100 M102 41 C102 60 108 80 114 94', '#EDB9AC', 1.5) + ln('M12 38 Q72 31 132 38', '#D6AE79', 5) + r(24, 131, 96, 7, 3, '#FFFDF8', T) +
    // pictures the class made, drying on a string, and a round clock
    ln('M514 98 Q572 112 634 96', '#C9A67C', 1.8) + [[530, -5, 0], [566, 3, 1], [603, -4, 2]].map(function (q) { return '<g transform="translate(' + q[0] + ' 104) rotate(' + q[1] + ')">' + r(-14, 0, 28, 25, 2, '#FFFEFA', T) + [p('M0 20 C-14 11 -8 3 0 9 C8 3 14 11 0 20 Z', '#F2B0AE', ''), many(5, function (i) { var a = i * 1.257; return c((5 * Math.sin(a)).toFixed(1), (11 - 5 * Math.cos(a)).toFixed(1), 3.4, '#B5CDEF', ''); }) + c(0, 11, 2.6, '#F6CF7E', '') + ln('M0 17 V22', '#9CC3A2', 1.8), p('M-10 21 C-6 12 0 12 3 17 C6 12 10 14 11 21 Z', '#B4D6B8', '') + c(5, 7, 3.400, '#F6CF7E', '')][q[2]] + r(-2.6, -4, 5.2, 8, 1.4, '#E3BD8A', T) + '</g>'; }).join('') +
    c(574, 62, 21, '#F2B5AA') + c(574, 62, 16.500, '#FFFEFA', T) + many(4, function (i) { return c(574 + 12.500 * Math.cos(i * 1.571), 62 + 12.500 * Math.sin(i * 1.571), 1.4, LINE, ''); }) + ln('M574 62 V52.500 M574 62 L581 66', LINE, 2.6) +
    // the reading corner: a low shelf, a globe, a plant and a soft cushion
    p('M534 158 C534 153 538 151 542 151 H630 C634 151 637 154 637 158 V222 H534 Z', '#EBCB9C') + p('M541 160 H630 V187 H541 Z M541 193 H630 V218 H541 Z', '#FBEED8', T) + books([[544, 7, 22, 0, '#F2B5AA'], [552, 8, 19, 0, '#B5CDEF'], [561, 6, 23, 0, '#F6DC98'], [568, 8, 20, 0, '#B4D6B8'], [582, 7, 21, -16, '#D2C2F1'], [602, 9, 22, 0, '#F6DC98'], [612, 7, 18, 0, '#F2B5AA'], [620, 7, 22, 0, '#B5CDEF']], 187) + books([[546, 8, 20, 0, '#D2C2F1'], [555, 7, 17, 0, '#B4D6B8'], [566, 7, 20, -14, '#F2B5AA']], 218) + p('M588 200 H626 C626 210 622 217 616 218 H598 C592 217 588 210 588 200 Z', '#E3BD8A', T) + c(598, 199, 5, '#F2B5AA', T) + c(608, 197, 6, '#F6DC98', T) + c(618, 199, 5, '#B5CDEF', T) +
    c(558, 137, 12, '#A9CFEA', T) + p('M549 133 C554 126 561 129 559 134 C555 139 551 138 549 133 Z M560 141 C567 137 570 142 565 146 Z', '#B4D6B8', '') + ln('M558 149 v2 M550 151 h16', '#C9A067', 3) + at(604, 151, .62, A.leafy(0, 0, 1, '#F2B5AA')) +
    e(588, 240, 40, 12, '#D2C2F1', T) + e(588, 236, 34, 8, '#E4D9F7', '') + c(588, 236, 2.4, '#A994D6', '') +
    A.shade(80, 252, 50, 6)) + '<g class="tc-hoot">' + at(80 - 80 * .92, 118, .92, A.hoot('Teacher')) + '</g><g class="tc-kids"></g>';

  // where the pupils sit: two in front, two in the back. up: the side of the hand that goes up, lean: how the head tilts
  var SEAT = [{ x: 180, y: 194, k: .82, up: -1, lean: 7, wear: '#B5CDEF' }, { x: 274, y: 157, k: .7, up: 1, lean: -6, wear: '#F6DC98' }, { x: 366, y: 194, k: .82, up: 1, lean: -8, wear: '#F2B5AA' }, { x: 460, y: 157, k: .7, up: 1, lean: 7, wear: '#D2C2F1' }];
  var X = SEAT.map(function (q) { return q.x; });

  var kit = JOB.run(box, { job: 'Teacher', place: 'The classroom', count: 4, save: 'kidventure-teacher-preview', scene: SCENE, wide: [0, 0, 640, 262], phone: [122, 0, 396, 262], pay: [288, 64],
    news: function (day) { return { 2: [r(-26, 4, 52, 8, 3, '#E9B66B', M) + [-16, 0, 16].map(function (x) { return c(x, -5, 8, '#F0C27A', M) + c(x - 2, -7, 1.6, '#8A5A44', '') + c(x + 3, -3, 1.6, '#8A5A44', ''); }).join(''), 'Sharing and patterns'], 3: [[[-20, 12], [0, 20], [20, 28]].map(function (q, i) { return r(q[0] - 8, 18 - q[1] * 1.3, 16, q[1] * 1.3, 2, ['#9CC4F4', '#FFD25E', '#FA9E88'][i], M); }).join(''), 'Number order and rhymes'], 4: [at(0, 0, .56, pizza(4, [0])), 'Pizza parts and missing numbers'], 5: [at(-15, 0, .62, bag(2)) + at(15, 0, .62, bag(2)), 'Counting in groups'] }[day]; } });
  var s = kit.s, work = kit.work, kids = kit.q('.tc-kids'), say = kit.q('.jg-say'), now = -1, clean = true, busy = false;
  function name(i) { return ANIMALS.names[s.cast[i]]; }

  // ----- pictures for the patterns, the pizza and the bags -----
  var SHAPE = [function (f) { return c(0, 0, 13, f, M); }, function (f) { return r(-12, -12, 24, 24, 3, f, M); }, function (f) { return p('M0 -14 L15 12 H-15 Z', f, M); }, function (f) { return at(0, 0, 1.6, p(A.star, f, 'stroke="' + K + '" stroke-width="1.3" stroke-linejoin="round"')); }, function (f) { return at(0, -10, 1.6, p(A.heart, f, 'stroke="' + K + '" stroke-width="1.3" stroke-linejoin="round"')); }];
  var PAINT = ['#FA9E88', '#9CC4F4', '#FFD25E', '#8CC892', '#CDB9F2'];
  function shape(x) { return '<svg viewBox="-19 -19 38 38" aria-hidden="true">' + SHAPE[x[0]](PAINT[x[1]]) + '</svg>'; }
  function pizza(n, mine) { // "mine" are the slices that were picked
    return many(n, function (i) {
      var a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, m = (a + b) / 2, on = mine.indexOf(i) >= 0; function pt(k, w) { return (Math.sin(w) * k).toFixed(1) + ' ' + (-Math.cos(w) * k).toFixed(1); }
      return '<g class="tc-slice" data-p="' + i + '" role="button" tabindex="0" aria-pressed="' + on + '" aria-label="Slice ' + (i + 1) + '" transform="translate(' + pt(on ? 7 : 1, m) + ')">' + p('M0 0 L' + pt(42, a) + ' A42 42 0 0 1 ' + pt(42, b) + ' Z', on ? '#F2A93C' : '#E9B66B', M) + p('M0 0 L' + pt(35, a) + ' A35 35 0 0 1 ' + pt(35, b) + ' Z', on ? '#FFC94F' : '#FFE3A0', '') + '<g transform="translate(' + pt(24, m) + ')">' + c(0, 0, 5.4, '#EF7A6A', 'stroke="#D9604F" stroke-width="1.2"') + '</g><g transform="translate(' + pt(29, a + (b - a) * .2) + ')">' + e(0, 0, 2.8, 1.8, '#7CC48F', '') + '</g><g transform="translate(' + pt(13, m) + ')">' + c(0, 0, 1.7, '#7CC48F', '') + '</g></g>';
    });
  }
  function apple(x, y, k) { return at(x, y, k, c(0, 0, 7, '#EF6A6A', M) + ln('M0 -7 q0 -4 3 -5', '#6DBB92', 2.6)); }
  function bag(n, shut) { // an open bag with apples, or a closed bag with a number
    return p('M-10 -16 C-12 -30 12 -30 10 -16', 'none', 'stroke="' + K + '" stroke-width="3"') + p('M-22 -16 H22 L25 24 H-25 Z', '#FFF1D6', M) + (shut ? c(0, 5, 13, '#fff', M) + '<text x="0" y="11" text-anchor="middle" font-size="17" fill="' + K + '" ' + FONT + '>' + n + '</text>' : many(n, function (i) { var w = n > 4 ? 3 : 2, row = Math.floor(i / w), left = Math.min(w, n - row * w); return apple((i % w - (left - 1) / 2) * 15, 14 - row * 15, .92); }));
  }

  // ----- the questions. Every day is harder than the day before, and new kinds of questions come until day 5 -----
  var NEW = { 1: ['sums', 'spell', 'clock'], 2: ['share', 'next'], 3: ['order', 'rhyme'], 4: ['pizza', 'gap'], 5: ['bags'] };
  var WORDS = [['CAT', 'SUN', 'CUP', 'HAT', 'BUS', 'BEE', 'MAP'], ['STAR', 'MOON', 'CAKE', 'FROG', 'FISH', 'TREE', 'BOOK'], ['HEART', 'CROWN', 'SHIRT', 'HOUSE', 'APPLE'], ['FLOWER', 'ROCKET', 'BASKET', 'WINDOW', 'BRIDGE']];
  // [the word, what rhymes, and three that do not. The last one starts the same, to make it harder]
  var RHYMES = [['CAT', 'hat', 'dog', 'sun', 'cap'], ['BEE', 'tree', 'cup', 'fish', 'bed'], ['STAR', 'car', 'moon', 'bed', 'stop'], ['MOON', 'spoon', 'star', 'milk', 'moth'], ['CAKE', 'snake', 'bread', 'cup', 'cave'], ['FROG', 'log', 'pond', 'green', 'from'], ['FISH', 'dish', 'swim', 'frog', 'fin'], ['SUN', 'run', 'hot', 'sky', 'sum'], ['BOOK', 'cook', 'read', 'page', 'boot'], ['HAT', 'bat', 'head', 'sock', 'ham'], ['HOUSE', 'mouse', 'door', 'home', 'horse'], ['CROWN', 'town', 'king', 'gold', 'crow'], ['FLOWER', 'shower', 'plant', 'garden', 'floor'], ['ROCKET', 'pocket', 'moon', 'space', 'rock'], ['TREE', 'knee', 'leaf', 'wood', 'truck'], ['MAP', 'nap', 'road', 'way', 'mat']];
  // [what they say, [kind words...], words that would hurt, words that do not help]
  var SAD = [
    ['Nobody picked me for their team.', ['Come and play with us!', 'That feels bad. I am here with you.'], 'Stop being a baby.', 'Maybe you are too slow.'],
    ['I got my sums wrong again.', ['Mistakes help us learn. Let us try together.', 'You kept trying. That is brave!'], 'This is easy. Everyone knows it.', 'I got all of mine right.'],
    ['I miss my mom.', ['You will see her after school. Want to sit with me?', 'It is okay to miss someone.'], 'Do not think about it.', 'Only little kids say that.'],
    ['Someone laughed at my drawing.', ['I like how much work you put in.', 'That was not kind of them. Are you okay?'], 'Maybe you should not draw.', 'It was a little bit funny.'],
    ['My best friend is moving away.', ['That is really hard. Do you want to talk?', 'We can make them a card together.'], 'Just find another friend.', 'You will forget them soon.'],
    ['I am scared to read out loud.', ['We can read it together first.', 'Lots of people feel that way. Take your time.'], 'Hurry up, we are waiting.', 'There is nothing to be scared of.'],
    ['I broke my favorite pencil.', ['Oh no! You can use one of mine.', 'That is sad. Shall we try to fix it?'], 'You always break things.', 'It is only a pencil.'],
    ['It is my first day here.', ['Welcome! Do you want to sit with us?', 'I can show you around.'], 'Go and sit over there.', 'You will know it all by tomorrow.'],
    ['My friend is angry with me.', ['Do you want to tell me what happened?', 'We can go and talk to them together.'], 'It must be your fault.', 'Then be angry with them too.'],
    ['I lost the race today.', ['You did your best. I saw you try!', 'Losing feels hard. Do you want a hug?'], 'I knew you would lose.', 'It was only a silly race.'],
    ['My cat is sick.', ['I hope your cat feels better soon.', 'You must be worried. Tell me about your cat.'], 'Cats get sick. So what?', 'My cat is never sick.'],
    ['Nobody listens to my ideas.', ['I want to hear your idea!', 'That feels lonely. I am listening now.'], 'Your ideas are strange.', 'Then talk louder.']
  ];
  var PARTS = [['half', 1, 2], ['one quarter', 1, 4], ['one third', 1, 3], ['three quarters', 3, 4], ['two thirds', 2, 3]];
  function within(a, b) { return a + any(b - a + 1); }
  // the right answer and others close to it, never one of "not"
  function near(right, n, not) { var o = [right], x; while (o.length < n) { x = right - 5 + any(11); if (x >= 0 && o.indexOf(x) < 0 && (not || []).indexOf(x) < 0) o.push(x); } return shuffle(o); }
  // one sum: [text, answer]
  function sum(d) {
    var top = [0, 10, 15, 20, 30, 50, 60, 80][d] || 100 + (d - 8) * 20, step = d < 4 ? 9 : d < 6 ? 12 : d < 8 ? 30 : 30 + (d - 8) * 8, kind = any(d < 2 ? 1 : d < 5 ? 2 : 3), a, b;
    if (kind === 2) { a = d < 7 ? [2, 5, 10][any(3)] : within(2, 9); b = within(2, d < 7 ? 6 : d < 9 ? 9 : d + 1); return [b + ' &times; ' + a, a * b]; }
    if (kind) { a = within(Math.ceil(top / 2), top); b = within(d < 4 ? 1 : 3, Math.min(step, a - 1)); return [a + ' &minus; ' + b, a - b]; }
    b = within(d < 3 ? 1 : 3, Math.min(step, Math.floor(top / 2))); a = within(Math.max(1, Math.floor(top / 3) - 2), top - b); return [a + ' + ' + b, a + b];
  }
  function make(kind) {
    var d = s.day, q = { kind: kind }, i, a, b;
    if (kind === 'sums') {
      var used = {}; q.list = []; while (q.list.length < (d < 3 ? 3 : 4)) { i = sum(d); if (!used[i[0]]) { used[i[0]] = 1; q.list.push([i[0], i[1], i[1]]); } }
      q.bad = any(q.list.length); a = q.list[q.bad][1]; b = d > 4 && a > 20 && any(2) ? 10 : 1 + any(2); q.list[q.bad][2] = a > b && any(2) ? a - b : a + b; q.opts = near(a, d < 6 ? 3 : 4, [q.list[q.bad][2]]); q.text = 'I did my sums. Can you check them?';
    } else if (kind === 'spell') {
      a = WORDS[d < 2 ? 0 : d < 4 ? 1 : d < 6 ? 2 : 2 + any(2)]; q.word = a[any(a.length)]; b = q.word.split(''); while (b.length < q.word.length + (d < 3 ? d : d < 6 ? 3 : 4)) { i = 'ABDEGHILMNOPRSTUW'[any(17)]; if (b.indexOf(i) < 0) b.push(i); } q.tiles = shuffle(b); q.text = 'How do I spell this word?';
    } else if (kind === 'clock') {
      q.step = d < 3 ? 30 : d < 5 ? 15 : 5; q.h = 1 + any(12); q.m = d < 2 ? 0 : d < 3 ? 30 : q.step * (1 + any(60 / q.step - 1)); q.sm = q.m === 0 ? 30 : 0;
      if (d > 3 && any(2)) { q.later = 1 + any(Math.min(5, d - 2)); q.sh = q.h; q.sm = q.m; q.h = (q.sh + q.later - 1) % 12 + 1; q.text = 'It is ' + words(q.sh, q.m) + '. What time is it in ' + (q.later === 1 ? 'one hour' : q.later + ' hours') + '?'; }
      else { do { q.sh = 1 + any(12); } while (q.sh === q.h); q.text = 'What does the clock look like at ' + words(q.h, q.m) + '?'; }
    } else if (kind === 'share') {
      q.k = d < 3 ? 2 + any(2) : d < 5 ? 3 : 3 + any(2); q.each = d < 3 ? 2 + any(2) : d < 5 ? 3 + any(2) : 4 + any(2); q.text = 'How do we share ' + q.k * q.each + ' cookies so it is fair?';
    } else if (kind === 'next') {
      var U = d < 3 ? ['01', '001', '011'] : d < 5 ? ['012', '001', '0112'] : ['0121', '0122', '0012', '0123'], forms = shuffle([0, 1, 2, 3, 4]), paints = shuffle([0, 1, 2, 3, 4]), one = d > 5 && any(2);
      a = U[any(U.length)]; q.parts = [0, 1, 2, 3].map(function (n) { return [forms[one ? n % 2 : n], paints[n]]; }); q.row = many(d < 3 ? 6 : 7, function (n) { return a[n % a.length]; }).split('').map(Number); q.hole = d < 4 ? q.row.length - 1 : a.length + any(q.row.length - a.length); q.opts = shuffle([0, 1, 2, 3].slice(0, d < 3 ? 3 : 4)); q.text = d < 4 ? 'What comes next in my pattern?' : 'What is missing in my pattern?';
    } else if (kind === 'order') {
      q.nums = []; a = d < 4 ? 30 : d < 5 ? 50 : 99; b = d < 6 ? 0 : d < 9 ? any(70) : any(60 + (d - 8) * 60); while (q.nums.length < (d < 5 ? 4 : 5)) { i = d < 6 ? 1 + any(a) : 10 + b + any(20); if (q.nums.indexOf(i) < 0) q.nums.push(i); } q.down = d > 3 && !!any(2); do { q.nums = shuffle(q.nums); } while (q.nums.every(function (v, n) { return !n || (q.down ? v < q.nums[n - 1] : v > q.nums[n - 1]); })); q.text = q.down ? 'Can you put these from biggest to smallest?' : 'Can you put these from smallest to biggest?';
    } else if (kind === 'rhyme') { a = RHYMES[any(RHYMES.length)]; q.word = a[0]; q.right = a[1]; q.opts = shuffle(a.slice(1, d < 5 ? 4 : 5)); q.text = 'Which word rhymes with ' + q.word.toLowerCase() + '?'; }
    else if (kind === 'pizza') { a = PARTS[any(d < 5 ? 2 : d < 6 ? 3 : 5)]; b = [4, 6, 8, 12].filter(function (n) { return n % a[2] === 0 && (d < 5 ? n < 5 : d < 7 ? n > 4 && n < 9 : n > 5); }); q.cut = b[any(b.length)]; q.part = a; q.right = q.cut * a[1] / a[2]; q.text = 'I can have ' + a[0] + ' of this pizza. Which slices are mine?'; }
    else if (kind === 'gap') { a = d < 5 ? 20 : d < 7 ? 40 : d < 9 ? 100 : 100 + (d - 8) * 20; b = within(3, d < 5 ? 9 : d < 7 ? 15 : d < 9 ? 30 : 30 + (d - 8) * 8); i = within(3, a - b); q.right = b; q.sum = d > 4 && any(2) ? any(2) ? [i + b, '&minus;', '?', i] : (q.right = i + b, ['?', '&minus;', b, i]) : any(2) ? [i, '+', '?', i + b] : ['?', '+', i, i + b]; q.opts = near(q.right, d < 6 ? 3 : 4); q.text = 'One number is missing. Can you find it?'; }
    else if (kind === 'bags') { q.k = d < 7 ? 2 + any(3) : 3 + any(3); q.each = d < 7 ? 2 + any(4) : d < 9 ? [5, 6, 10][any(3)] : d - 5 + any(7); q.shut = d > 5; q.right = q.k * q.each; q.opts = [q.right, q.right + q.each]; while (q.opts.length < 4) { a = q.opts.length < 3 ? q.k + q.each : Math.max(1, q.right - q.each); while (q.opts.indexOf(a) >= 0) a++; q.opts.push(a); } q.opts = shuffle(q.opts); q.text = q.k + ' bags with ' + q.each + ' apples each. How many apples?'; }
    else { q.i = any(SAD.length); a = SAD[q.i]; q.opts = shuffle(d < 4 ? [a[1][0], a[1][1], a[2]] : [a[1][any(2)], a[2], a[3]]); q.text = a[0]; }
    return q;
  }
  // what a question is about, so the same one does not come back soon
  function mark(q) { return q.kind + ':' + (q.word || (q.kind === 'kind' ? q.i : q.kind === 'clock' ? q.h + '.' + q.m : q.kind === 'next' ? q.row.join('') : q.kind === 'pizza' ? q.part[0] + q.cut : q.kind === 'share' || q.kind === 'bags' ? q.k + 'x' + q.each : q.kind === 'order' ? q.nums.join() : q.kind === 'gap' ? q.sum.join('') : q.list[0][0])); }
  function fresh(kind) { var q, tries = 0, old = s.seen.slice(-40); do { q = make(kind); } while (old.indexOf(mark(q)) >= 0 && ++tries < 60); return q; }
  // three kinds for today: the new ones first, then those we have not seen for the longest time
  function today() {
    var d = s.day, news = d > 1 && NEW[d] || [], known = []; Object.keys(NEW).forEach(function (n) { if (n <= d) known = known.concat(NEW[n]); });
    function last(k) { for (var i = s.seen.length - 1; i >= 0; i--) if (s.seen[i].split(':')[0] === k) return i; return -1; }
    return news.concat(shuffle(known.filter(function (k) { return news.indexOf(k) < 0; })).sort(function (a, b) { return last(a) - last(b); })).slice(0, 3).map(function (k, i, l) { return i === 2 && d > 8 && l.indexOf('sums') < 0 && l.indexOf('gap') < 0 && l.indexOf('bags') < 0 ? last('sums') < last('gap') ? 'sums' : 'gap' : k; }); // from day 9 there is always one with bigger numbers
  }
  function words(h, m) { var to = h % 12 + 1; return m === 0 ? h + "\u00a0o'clock" : m === 30 ? 'half past ' + h : m === 15 ? 'quarter past ' + h : m === 45 ? 'quarter to ' + to : m < 30 ? m + ' past ' + h : 60 - m + ' to ' + to; }

  // ----- the pupils -----
  function limb(d, f, w) { return ln(d, K, w || 14) + ln(d, f, (w || 14) - 4.6); }
  // different outfits, so nobody looks the same
  function outfit(i, f) {
    var body = 'M-33 66 C-40 34 -30 4 0 3 C30 4 40 34 33 66 Z', S = M.replace('"2"', '"3"'), id = 'tcb' + i, cream = '#FFFBF0';
    return '<clipPath id="' + id + '"><path d="' + body + '"/></clipPath>' + p(body, i === 2 ? cream : f, '') + '<g clip-path="url(#' + id + ')">' + [
      ln('M-44 22 Q0 32 44 22 M-44 36 Q0 46 44 36 M-44 50 Q0 60 44 50', cream, 5),
      many(9, function (j) { return c(-27 + j % 5 * 14 + (j > 4 ? 6 : 0), j > 4 ? 48 : 32, 2.6, cream, ''); }),
      ln('M-44 18 Q0 28 44 18 M-44 28 Q0 38 44 28', '#F9DDB0', 3) + p('M-22 34 H22 L36 70 H-36 Z', f, M) + ln('M-19 35 L-24 6 M19 35 L24 6', f, 7) + c(-18, 38, 3, '#F6CF7E', M) + c(18, 38, 3, '#F6CF7E', M),
      p('M-40 58 C-14 66 14 66 40 58 V72 H-40 Z', cream, '') + at(0, 32, 1.1, p(A.heart, '#FFFBF0', ''))
    ][i] + p('M14 2 C28 20 28 46 22 70 H44 V2 Z', 'rgba(74,48,110,.08)', '') + '</g>' + p(body, 'none', S) +
      [p('M-16 5 C-8 15 8 15 16 5 L18 11 C8 21 -8 21 -18 11 Z', cream, M), p('M0 10 C-5 20 -20 19 -22 8 C-20 3 -15 2 -12 3 C-9 8 -5 10 0 10 Z M0 10 C5 20 20 19 22 8 C20 3 15 2 12 3 C9 8 5 10 0 10 Z', cream, M), '', p('M-20 2 C-12 14 12 14 20 2 L23 11 C11 23 -11 23 -23 11 Z', f, M) + ln('M-6 18 V31 M6 18 V28', cream, 2.6)][i];
  }
  // what lies on the desk
  var THINGS = [
    p('M-24 -2 C-18 -6 -10 -6 -6 -2 C-2 -6 6 -6 12 -2 V3 H-24 Z', '#FFFEFA', T) + ln('M-6 -2 V3', K, 1.4) + ln('M18 2 L30 -5', '#F6CF7E', 3.6),
    p('M12 -12 H25 L23 3 H14 Z', '#B5CDEF', T) + ln('M15 -12 L13 -21 M19 -12 V-23 M22 -12 L25 -20', '#F2B5AA', 3),
    p('M-32 3 L-28 -5 H-10 L-13 3 Z', '#FFFEFA', T) + ln('M-26 -1 h11', '#B5CDEF', 1.8) + ln('M18 1 h10 M20 -3 h10', '#B4D6B8', 3.4),
    p('M-28 -10 H-16 V3 H-28 Z', '#F2B5AA', T) + ln('M-16 -7 q6 3 0 6', K, 1.8) + ln('M-25 -14 q3 -3 0 -6 M-20 -14 q3 -3 0 -6', '#D9CBE6', 1.6)
  ];
  function desk1(i, on) { // a curvy wooden desk, 84 wide. 0,0 is the middle of the top
    return ln('M-28 10 L-32 34 M28 10 L32 34', K, 7) + ln('M-28 10 L-32 34 M28 10 L32 34', '#D9AF78', 3.6) + p('M-33 6 C-32 15 -30 21 -26 23 C-10 26 10 26 26 23 C30 21 32 15 33 6 Z', '#EBC592', M) + p('M-39 0 C-20 -5 20 -5 39 0 C43 2 43 8 39 9 C20 12 -20 12 -39 9 C-43 8 -43 2 -39 0 Z', on ? '#FFE08A' : '#FAE3BF', M) + THINGS[i];
  }
  function drawKids() {
    kids.innerHTML = [1, 3, 0, 2].map(function (i) {
      var q = SEAT[i], n = s.cast[i], f = ANIMALS.fur[n] === '#fff' ? '#FFFDF8' : ANIMALS.fur[n], done = s.done.indexOf(i) >= 0, sad = s.ask[i].kind === 'kind' && !done, up = !done && !sad, d = q.up, tall = i % 2;
      function hand(d, y) { return '<g class="tc-arm" style="animation-delay:-' + i * .9 + 's;transform-origin:' + d * 26 + 'px 30px">' + limb('M' + d * 25 + ' 32 C' + d * (tall ? 58 : 42) + ' 30 ' + d * (tall ? 62 : 54) + ' ' + (y + 40) + ' ' + d * 49 + ' ' + (y + 9), f) + limb('M' + d * 24 + ' 32 Q' + d * (tall ? 41 : 35) + ' 30 ' + d * (tall ? 47 : 40) + ' 21', i === 2 ? '#FFFBF0' : q.wear, 18) + '<g transform="translate(' + d * 49 + ' ' + y + ') rotate(' + d * 10 + ')">' + paw(f, 1.05) + '</g></g>'; }
      return '<g class="tc-kid ' + (done ? 'is-happy' : sad ? 'is-sad' : '') + (i === now ? ' is-on' : '') + '" data-kid="' + i + '"' + (done ? '' : ' role="button" tabindex="0" aria-label="' + ANIMALS.names[n] + (sad ? ' looks sad' : ' has a hand up') + '"') + ' transform="translate(' + q.x + ' ' + q.y + ') scale(' + q.k + ')">' + r(-48, -84, 96, 166, 14, 'transparent', '') +
        '<g class="tc-lean" style="animation-delay:-' + i * 1.3 + 's">' + (up ? hand(d, -56) : done ? hand(-1, -34) + hand(1, -34) : '') + outfit(i, q.wear) + '<g transform="translate(0 ' + (sad ? 13 : 0) + ') rotate(' + (sad ? -9 : q.lean) + ')"><g class="tc-head" style="animation-delay:-' + i * 1.1 + 's">' + ANIMALS.draw(n, true) + '</g></g></g>' +
        at(0, 47, 1.04, desk1(i, i === now)) + (up ? limb('M' + -d * 31 + ' 41 Q' + -d * 28 + ' 49 ' + -d * 16 + ' 46', f, 12) : sad ? limb('M-33 38 Q-26 49 -5 44', f, 12) + limb('M33 38 Q26 49 5 45', f, 12) : at(0, 61, .8, p(A.star, '#FFD25E', T))) + '</g>';
    }).join('');
  }
  function talk(i, t) { kit.say(t); if (i >= 0) say.style.setProperty('--tail', (X[i] - 160) / 320 * 100 + '%'); }
  function rest() {
    now = -1; busy = false; kit.say(''); drawKids(); var left = s.ask.filter(function (q, i) { return q.kind !== 'kind' && s.done.indexOf(i) < 0; }).length;
    kit.hint(left ? 'Tap a pupil with a hand up.' : 'Someone still looks sad. Go and see them.');
    work.innerHTML = '<div class="tc-desk tc-rest"><svg viewBox="-26 -24 52 44" width="82" aria-hidden="true">' + (left ? at(0, -2, 1.5, paw('#F6CF9E')) : at(0, -9, 1.6, p(A.heart, '#FA9E88', 'stroke="' + K + '" stroke-width="1.4"'))) + '</svg><p>' + (left ? 'Who needs help?' : 'Who needs a kind word?') + '</p></div>'; kit.ready = true;
  }
  function begin() {
    if (s.cast.length !== kit.PER_DAY || s.ask.length !== kit.PER_DAY) {
      s.cast = shuffle(ANIMALS.names.map(function (n, i) { return i; })).slice(0, kit.PER_DAY); s.ask = shuffle(today().concat('kind')).map(fresh); s.seen = s.seen.concat(s.ask.map(mark)).slice(-80); s.done = []; kit.save();
    }
    kit.top(); rest();
  }
  function open(i) { if (!kit.ready || busy || s.done.indexOf(i) >= 0 || i === now) return; now = i; clean = true; tone(SOUND.pop); drawKids(); talk(i, s.ask[i].text); TASK[s.ask[i].kind](s.ask[i]); }
  function desk(html, tip) { work.innerHTML = '<div class="tc-desk">' + html + '</div>'; kit.hint(tip); }
  function oops(t) { clean = false; tone(SOUND.oops); kit.hint(t); }
  async function win(t) {
    if (busy) return; busy = true; kit.ready = false; var i = now; tone(SOUND.good); kit.hint('Well done!'); talk(i, t);
    work.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    await kit.wait(500); kit.pay(i, Math.round(kit.fee(clean) * 1.25)); now = -1; drawKids(); await kit.wait(1700);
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
        else { b.disabled = true; oops(q.list[q.bad][1] > 12 ? 'Not quite. Try it in small steps.' : 'Not quite. Count it on your fingers.'); }
      });
    },
    spell: function (q) {
      var at0 = 0;
      desk('<div class="tc-word' + (q.word.length > 4 ? ' is-long' : '') + '"><svg viewBox="-34 -34 68 64" width="104" role="img" aria-label="' + q.word.toLowerCase() + '">' + PIC[q.word]() + '</svg><div class="tc-slots">' + q.word.split('').map(function () { return '<i></i>'; }).join('') + '</div></div><div class="tc-opts">' + q.tiles.map(function (l) { return '<button type="button" class="tc-tile" data-l="' + l + '">' + l + '</button>'; }).join('') + '</div>', 'Tap the letters in order.');
      onTap(function (b) { if (b.dataset.l !== q.word[at0]) { oops(at0 ? 'Not that one. Say the word slowly.' : 'Not that one. What sound comes first?'); return; } tone(SOUND.pop); var i = work.querySelectorAll('.tc-slots i')[at0++]; i.textContent = b.dataset.l; i.className = 'is-in'; b.disabled = true; if (at0 === q.word.length) win(q.word + '! I can spell it now!'); });
    },
    clock: function (q) {
      var h = q.sh, m = q.sm === undefined ? q.m === 0 ? 30 : 0 : q.sm, step = q.step || 30;
      desk('<div class="tc-clock"><svg viewBox="-54 -54 108 108" width="168" aria-hidden="true">' + c(0, 0, 50, '#FFC94F') + c(0, 0, 43, '#fff', T) + '<g fill="' + K + '" ' + FONT + ' font-size="11.5" text-anchor="middle">' + many(12, function (i) { var a = (i + 1) * Math.PI / 6; return '<text x="' + (34 * Math.sin(a)).toFixed(1) + '" y="' + (4 - 34 * Math.cos(a)).toFixed(1) + '">' + (i + 1) + '</text>'; }) + '</g><g class="tc-h">' + ln('M0 3 V-17', '#E5705F', 5.5) + '</g><g class="tc-m">' + ln('M0 4 V-26', '#3F78B5', 3.6) + '</g>' + c(0, 0, 3.4, K, '') + '</svg><div><div class="tc-turn"><b class="is-hour">Hour</b><button type="button" class="tc-tile" data-h="-1" aria-label="Hour back">&minus;</button><button type="button" class="tc-tile" data-h="1" aria-label="Hour forward">+</button></div><div class="tc-turn"><b class="is-min">Minutes</b><button type="button" class="tc-tile" data-m="-1" aria-label="Minutes back">&minus;</button><button type="button" class="tc-tile" data-m="1" aria-label="Minutes forward">+</button></div><button type="button" class="jg-btn" data-check>Check</button></div></div>', q.later ? 'The clock shows the time now. Move it ' + (q.later === 1 ? 'one hour' : q.later + ' hours') + ' later.' : 'Show ' + words(q.h, q.m) + '.');
      function hands() { work.querySelector('.tc-h').style.transform = 'rotate(' + (h * 30 + m / 2) + 'deg)'; work.querySelector('.tc-m').style.transform = 'rotate(' + m * 6 + 'deg)'; } hands();
      onTap(function (b) {
        if (b.dataset.h) h = (h + Number(b.dataset.h) + 11) % 12 + 1; else if (b.dataset.m) m = (m + Number(b.dataset.m) * step + 60) % 60;
        else { if (h === q.h && m === q.m) win("That's " + words(q.h, q.m) + '! Thank you!'); else oops(m !== q.m ? 'Look at the long blue hand. It points to ' + (q.m / 5 || 12) + '.' : q.later ? 'Count the hours one by one with the plus button.' : 'Look at the short red hand. It shows the hour.'); return; }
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
      var sorted = q.nums.slice().sort(function (a, b) { return q.down ? b - a : a - b; }), n = 0;
      desk('<div class="tc-slots">' + sorted.map(function () { return '<i></i>'; }).join('') + '</div><div class="tc-opts is-five">' + q.nums.map(function (v) { return '<button type="button" class="tc-tile" data-v="' + v + '">' + v + '</button>'; }).join('') + '</div>', q.down ? 'Start with the biggest number.' : 'Start with the smallest number.');
      onTap(function (b) { if (Number(b.dataset.v) !== sorted[n]) { oops(q.down ? 'There is a bigger one. Look again.' : 'There is a smaller one. Look again.'); return; } tone(SOUND.pop); var i = work.querySelectorAll('.tc-slots i')[n++]; i.textContent = b.dataset.v; i.className = 'is-in'; b.disabled = true; if (n === sorted.length) win(q.down ? 'Biggest to smallest. Thank you!' : 'Smallest to biggest. Thank you!'); else kit.hint('What comes next?'); });
    },
    rhyme: function (q) {
      desk('<div class="tc-word"><svg viewBox="-34 -34 68 64" width="104" aria-hidden="true">' + PIC[q.word]() + '</svg><b class="tc-say">' + q.word.toLowerCase() + '</b></div><div class="tc-opts">' + q.opts.map(function (o) { return '<button type="button" class="tc-tile is-word" data-o="' + o + '">' + o + '</button>'; }).join('') + '</div>', 'Say them out loud. Which ones end the same?');
      onTap(function (b) { if (b.dataset.o === q.right) win(q.word.toLowerCase() + ', ' + q.right + '! They rhyme!'); else { b.disabled = true; oops('Not that one. Say "' + q.word.toLowerCase() + ', ' + b.dataset.o + '" out loud.'); } });
    },
    next: function (q) {
      desk('<div class="tc-row">' + q.row.map(function (n, i) { return i === q.hole ? '<i>?</i>' : shape(q.parts[n]); }).join('') + '</div><div class="tc-opts">' + q.opts.map(function (n) { return '<button type="button" class="tc-tile is-shape" data-o="' + n + '" aria-label="Shape ' + (n + 1) + '">' + shape(q.parts[n]) + '</button>'; }).join('') + '</div>', 'Look for the part that comes again and again.');
      onTap(function (b) { if (Number(b.dataset.o) === q.row[q.hole]) { work.querySelector('.tc-row i').outerHTML = shape(q.parts[q.row[q.hole]]); win('Yes! That is my pattern!'); } else { b.disabled = true; oops('Not that one. Say the pattern out loud from the start.'); } });
    },
    pizza: function (q) {
      var mine = [], say2 = q.part[0][0].toUpperCase() + q.part[0].slice(1) + ' means: make ' + q.part[2] + ' equal parts and take ' + q.part[1] + '.';
      desk('<svg class="tc-pizza" viewBox="-52 -52 104 104"></svg><button type="button" class="jg-btn" data-check>Check</button>', 'Tap the slices, then tap Check.');
      var v = work.querySelector('.tc-pizza'); function draw() { v.innerHTML = pizza(q.cut, mine); work.querySelector('[data-check]').disabled = !mine.length; } draw();
      function pick(ev) { var g = ev.target.closest('[data-p]'); if (!g || busy || ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return; ev.preventDefault(); var i = Number(g.dataset.p), at1 = mine.indexOf(i); if (at1 < 0) mine.push(i); else mine.splice(at1, 1); tone(SOUND.pop); draw(); if (ev.type === 'keydown') v.querySelector('[data-p="' + i + '"]').focus(); }
      v.addEventListener('click', pick); v.addEventListener('keydown', pick);
      onTap(function () { if (mine.length === q.right) win('Yum! That is ' + q.part[0] + '!'); else oops((mine.length > q.right ? 'Too many. ' : 'Not enough. ') + say2); });
    },
    gap: function (q) {
      desk('<div class="tc-sum">' + [q.sum[0], q.sum[1], q.sum[2], '=', q.sum[3]].map(function (x) { return x === '?' ? '<i>?</i>' : '<b>' + x + '</b>'; }).join('') + '</div><div class="tc-opts">' + q.opts.map(function (o) { return '<button type="button" class="tc-tile" data-o="' + o + '">' + o + '</button>'; }).join('') + '</div>', 'Which number fits in the box?');
      onTap(function (b) { if (Number(b.dataset.o) === q.right) { var i = work.querySelector('.tc-sum i'); i.textContent = q.right; i.className = 'is-in'; win('It fits! Thank you!'); } else { b.disabled = true; oops('Not that one. Put it in the box and try the sum.'); } });
    },
    bags: function (q) {
      desk('<div class="tc-bags">' + many(q.k, function () { return '<svg viewBox="-30 -32 60 60" aria-hidden="true">' + bag(q.each, q.shut) + '</svg>'; }) + '</div><div class="tc-opts">' + q.opts.map(function (o) { return '<button type="button" class="tc-tile" data-o="' + o + '">' + o + '</button>'; }).join('') + '</div>', q.shut ? 'Every bag has ' + q.each + ' apples inside.' : 'How many apples are there all together?');
      onTap(function (b) { if (Number(b.dataset.o) === q.right) win(q.right + ' apples! Thank you!'); else { b.disabled = true; oops('Not quite. Count in steps of ' + q.each + ': ' + q.each + ', ' + q.each * 2 + '...'); } });
    },
    kind: function (q) {
      desk('<div class="tc-kind">' + q.opts.map(function (o, i) { return '<button type="button" data-o="' + i + '">' + o + '</button>'; }).join('') + '</div>', 'What would you say to ' + name(now) + '?');
      onTap(function (b) { if (SAD[q.i][1].indexOf(q.opts[b.dataset.o]) < 0) { b.disabled = true; oops(q.opts[b.dataset.o] === SAD[q.i][2] ? 'That could hurt. How would you feel?' : 'That does not help much. What would you like to hear?'); } else { b.classList.add('is-ok'); win('Thank you. I feel better now.'); } });
    }
  };
  kids.addEventListener('click', function (ev) { var g = ev.target.closest('[data-kid]'); if (g) open(Number(g.dataset.kid)); });
  kids.addEventListener('keydown', function (ev) { var g = ev.target.closest('[data-kid]'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); open(Number(g.dataset.kid)); } });
  kit.start(begin);
  return { state: s, isReady: function () { return kit.ready; }, ask: function () { return s.ask[now]; } };
}
