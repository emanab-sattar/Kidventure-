// All 14 animals from the bakery and the flower shop, for the other jobs. Only the top half shows. The chin is at 0,0.
var ANIMALS = (function () {
  var A = ART, K = A.K, T = A.T, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, many = A.many, ln = A.ln;
  var M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  var one = (function () {
  var GUESTS = [
    { name: 'Bear', f: '#CE9563', in: '#F3CFA0', wear: '#7CB7DE' }, { name: 'Bunny', f: '#F6EFEA', in: '#F9C4CC', wear: '#F9B4BC' }, { name: 'Cat', f: '#F2B266', in: '#FFE1BC', wear: '#7FD6CF' }, { name: 'Fox', f: '#EE8A55', in: '#fff', wear: '#8CC892' },
    { name: 'Frog', f: '#93CF86', in: '#D9F1CB', wear: '#FFD25E' }, { name: 'Panda', f: '#fff', in: '#5A5168', wear: '#EE7C66' }, { name: 'Mouse', f: '#C3C7D8', in: '#F9C4CC', wear: '#C3A2FA' }
  ];
  function guest(n, bare) {
    var party = false;
    var g = GUESTS[n], S = 'stroke="' + K + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', k = g.name, dark = g.in;
    var ears = k === 'Bunny' ? [-1, 1].map(function (d) { return '<g transform="rotate(' + d * 9 + ' ' + d * 14 + ' -60)">' + e(d * 14, -84, 9, 28, g.f, S) + e(d * 14, -82, 4, 19, g.in, '') + '</g>'; }).join('') :
      k === 'Cat' || k === 'Fox' ? p('M-34 -46 L-36 -80 L-10 -66 Z M34 -46 L36 -80 L10 -66 Z', g.f, S) + p('M-30 -56 L-31 -71 L-19 -64 Z M30 -56 L31 -71 L19 -64 Z', k === 'Fox' ? '#5A5168' : g.in, '') :
      k === 'Frog' ? c(-19, -66, 13, g.f, S) + c(19, -66, 13, g.f, S) :
      (function (a) { return c(-27, -62, a, k === 'Panda' ? dark : g.f, S) + c(27, -62, a, k === 'Panda' ? dark : g.f, S) + (k === 'Panda' ? '' : c(-27, -62, a * .55, g.in, '') + c(27, -62, a * .55, g.in, '')); })(k === 'Mouse' ? 18 : 12);
    var eyes = k === 'Frog' ? [-19, 19].map(function (x) { return c(x, -67, 8, '#fff', M) + c(x, -66, 4.2, K, '') + c(x - 1.4, -68, 1.5, '#fff', ''); }).join('') : (k === 'Panda' ? '<ellipse cx="-14" cy="-37" rx="9.6" ry="11.4" fill="' + dark + '" transform="rotate(20 -14 -37)"/><ellipse cx="14" cy="-37" rx="9.6" ry="11.4" fill="' + dark + '" transform="rotate(-20 14 -37)"/>' : '') + [-14, 14].map(function (x) { return c(x, -38, 5.2, k === 'Panda' ? '#fff' : K, '') + (k === 'Panda' ? c(x, -37.6, 3.2, K, '') : '') + c(x - 1.8, -40, 1.8, '#fff', ''); }).join('');
    var face = k === 'Fox' ? p('M-37 -28 C-24 -36 -10 -24 0 -22 C10 -24 24 -36 37 -28 C32 -6 14 0 0 0 C-14 0 -32 -6 -37 -28 Z', '#fff', '') : k === 'Frog' || k === 'Panda' ? '' : e(0, -16, 15, 11.5, k === 'Bunny' || k === 'Mouse' ? '#fff' : k === 'Cat' ? g.in : '#FFF0DC', '');
    var nose = k === 'Frog' ? c(-3, -34, 1.2, K, '') + c(3, -34, 1.2, K, '') : e(0, -23, 5, 3.6, k === 'Bunny' || k === 'Cat' || k === 'Mouse' ? '#E98DA0' : K, '');
    var mouth = '<g class="an-smile">' + (k === 'Frog' ? p('M-20 -24 Q0 -6 20 -24', 'none', S) : p('M0 -19 V-15 M-8 -15 Q-4 -9 0 -15 Q4 -9 8 -15', 'none', 'stroke="' + K + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"')) + '</g>' + '<g class="an-open">' + p('M-8 -17 H8 C8 -5 -8 -5 -8 -17 Z', '#9A4A55', M) + p('M-4 -9.6 Q0 -13 4 -9.6 Q0 -6 -4 -9.6 Z', '#F58E98', '') + '</g>' + '<g class="an-worry">' + p('M-7 -8 Q0 -14 7 -8', 'none', 'stroke="' + K + '" stroke-width="2.6" stroke-linecap="round"') + p('M-22 -50 L-11 -54 M22 -50 L11 -54', 'none', 'stroke="' + K + '" stroke-width="2.8" stroke-linecap="round"') + p('M33 -56 C28 -48 29 -43 33 -43 C37 -43 38 -48 33 -56 Z', '#9FD3F2', T) + '</g>';
    return (bare ? '' : p('M-34 60 C-40 24 -26 -4 0 -4 C26 -4 40 24 34 60 Z', g.f, S) + p('M-34 60 C-40 24 -26 4 -16 2 C-10 14 10 14 16 2 C26 4 40 24 34 60 Z', g.wear, S) + ln('M-15 4 C-9 14 9 14 15 4', '#fff', 3) + c(0, 30, 2.4, '#fff', T) + c(0, 41, 2.4, '#fff', T) + p('M-30 58 C-34 34 -30 16 -22 8 L-17 12 C-24 26 -25 42 -23 58 Z', 'rgba(255,255,255,.28)', '')) +
      ears + p('M0 -72 C24 -72 41 -56 41 -36 C41 -12 22 2 0 2 C-22 2 -41 -12 -41 -36 C-41 -56 -24 -72 0 -72 Z', g.f, S) + face + eyes + nose + mouth + e(-27, -22, 6, 4, 'rgba(245,130,140,.38)', '') + e(27, -22, 6, 4, 'rgba(245,130,140,.38)', '') +
      (party || (bare && /Bear|Fox|Panda/.test(k)) ? '' : ({ Bear: p('M0 10 L-15 2 V19 Z M0 10 L15 2 V19 Z', '#EE7C66', M) + c(0, 10, 4, '#F6D98C', M), Bunny: '<g transform="translate(25 -66) rotate(16)">' + p('M0 0 C-12 -12 -20 -7 -19 1 C-18 9 -8 8 0 0 Z M0 0 C12 -12 20 -7 19 1 C18 9 8 8 0 0 Z', '#EE7C66', M) + c(0, 0, 4, '#F6D98C', M) + '</g>', Cat: p('M-30 -62 C-40 -84 -10 -92 8 -90 C30 -88 38 -74 28 -61 C12 -70 -14 -70 -30 -62 Z', '#6DB39A', S) + ln('M2 -90 V-97', K, 4), Fox: p('M-20 -1 C-10 9 10 9 20 -1 L23 9 C10 19 -10 19 -23 9 Z', '#FFD25E', S) + p('M8 13 L6 40 L18 38 L18 11 Z', '#FFD25E', S) + ln('M7.4 33 L17.6 31', '#EE7C66', 3), Frog: '<g transform="translate(0 -5) scale(.8)">' + e(0, -90, 40, 7, '#F6D98C', S) + p('M-22 -91 C-22 -117 22 -117 22 -91 C10 -87 -10 -87 -22 -91 Z', '#FBE6AE', S) + p('M-22 -93 C-10 -89 10 -89 22 -93 V-99 C10 -95 -10 -95 -22 -99 Z', '#EE7C66', M) + '</g>', Panda: p('M-20 -1 C-10 9 10 9 20 -1 L22 8 C10 17 -10 17 -22 8 Z', '#8FD0B1', S), Mouse: '<g transform="translate(24 -66)">' + many(6, function (i) { var a = i * 1.047; return c((6.4 * Math.cos(a)).toFixed(1), (6.4 * Math.sin(a)).toFixed(1), 4.6, '#fff', M); }) + c(0, 0, 4.4, '#FFC93F', M) + '</g>' })[k] || '') +
      (k === 'Mouse' || k === 'Cat' ? ln('M-42 -20 L-28 -18 M42 -20 L28 -18 M-41 -11 L-28 -13 M41 -11 L28 -13', K, 1.4) : '') +
      (party ? p('M-15 -68 L4 -108 L17 -66 C8 -73 -6 -74 -15 -68 Z', '#FFD25E', S) + ln('M-9 -78 L13 -77 M-4 -89 L9 -89', '#EE7C66', 3.4) + c(4, -109, 5.6, '#EE7C66', M) : '');
  }

    return { list: GUESTS, draw: guest };
  })(), two = (function () {
  function f1(n) { return Math.round(n * 10) / 10; }
  function o(col, w) { return 'stroke="' + col + '" stroke-width="' + (w || 1.3) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function turn(a, art, x, y) { return '<g transform="rotate(' + f1(a) + (x === undefined ? '' : ' ' + x + ' ' + y) + ')">' + art + '</g>'; }
  var F = { daisy: { head: function () {
      return many(12, function (i) { return turn(i * 30 + 6, p('M0 -4 C-4.4 -8 -4 -15 0 -16 C4 -15 4.4 -8 0 -4 Z', i % 2 ? '#fff' : '#F4F1FB', o('#A79CC4', 1.2))); }) + c(0, 0, 5.8, '#FFCB45', o('#C98A20', 1.4)) + many(6, function (i) { return c(f1(3 * Math.cos(i * 1.05)), f1(3 * Math.sin(i * 1.05)), .8, '#E39A25', ''); }) + p('M-3 -2.6 q1 -1.4 2.6 -1.4', 'none', o('#FFF0B8', 1.4)); } } };
  var GUESTS = [
    { name: 'Dog', f: '#F3DDBE', in: '#B97F56', wear: '#8FB4F5' }, { name: 'Koala', f: '#B9C2D2', in: '#F6DDE2', wear: '#FFD25E' }, { name: 'Deer', f: '#DDA36C', in: '#FFF0DC', wear: '#8CC892' }, { name: 'Lion', f: '#FBCB6B', in: '#E0894A', wear: '#7FD6CF' },
    { name: 'Penguin', f: '#5C6C94', in: '#fff', wear: '#F58E78' }, { name: 'Hedgehog', f: '#F9E0BF', in: '#A9795A', wear: '#C3A2FA' }, { name: 'Raccoon', f: '#C9CCDA', in: '#646079', wear: '#F6C75E' }
  ];
  function guest(n, bare) {
    var g = GUESTS[n], S = 'stroke="' + K + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', k = g.name, HEAD = 'M0 -72 C24 -72 41 -56 41 -36 C41 -12 22 2 0 2 C-22 2 -41 -12 -41 -36 C-41 -56 -24 -72 0 -72 Z';
    var back = k === 'Lion' ? many(14, function (i) { var a = i * .4488; return c(f1(40 * Math.cos(a)), f1(-35 + 38 * Math.sin(a)), 13, g.in, S); }) + c(0, -35, 41, g.in, '') : k === 'Hedgehog' ? p('M-40 -8 L-54 -14 L-45 -24 L-60 -32 L-47 -40 L-58 -54 L-42 -55 L-46 -72 L-30 -68 L-28 -84 L-14 -76 L-4 -90 L6 -77 L20 -87 L25 -72 L42 -76 L40 -60 L57 -57 L47 -43 L61 -34 L46 -26 L55 -14 L40 -8 Z', g.in, S) : k === 'Deer' ? [-1, 1].map(function (d) { return ln('M' + d * 14 + ' -66 C' + d * 16 + ' -82 ' + d * 24 + ' -86 ' + d * 26 + ' -98 M' + d * 19 + ' -82 L' + d * 9 + ' -92', K, 7.4) + ln('M' + d * 14 + ' -66 C' + d * 16 + ' -82 ' + d * 24 + ' -86 ' + d * 26 + ' -98 M' + d * 19 + ' -82 L' + d * 9 + ' -92', '#C98F5A', 3.4) + turn(d * 62, e(d * 34, -60, 8, 17, g.f, S) + e(d * 34, -60, 3.6, 10, g.in, ''), d * 34, -56); }).join('') : '';
    var ears = k === 'Koala' ? [-1, 1].map(function (d) { return c(d * 34, -58, 19, g.f, S) + c(d * 34, -57, 11, g.in, ''); }).join('') : k === 'Lion' || k === 'Hedgehog' ? c(-28, -64, 10, g.f, S) + c(28, -64, 10, g.f, S) : k === 'Raccoon' ? p('M-36 -46 L-35 -80 L-10 -68 Z M36 -46 L35 -80 L10 -68 Z', g.f, S) + p('M-31 -57 L-30.6 -71 L-19 -65 Z M31 -57 L30.6 -71 L19 -65 Z', g.in, '') : '';
    var face = k === 'Penguin' ? p('M0 -46 C-10 -62 -34 -54 -33 -34 C-32 -12 -16 -3 0 -3 C16 -3 32 -12 33 -34 C34 -54 10 -62 0 -46 Z', '#fff', '') : k === 'Raccoon' ? p('M-40 -34 C-34 -50 -16 -48 -5 -36 C-8 -26 -28 -22 -38 -24 Z M40 -34 C34 -50 16 -48 5 -36 C8 -26 28 -22 38 -24 Z', g.in, '') + e(0, -15, 16, 12, '#fff', '') + ln('M0 -68 V-50', g.in, 6) : k === 'Dog' ? p('M8 -71 C30 -68 40 -54 40 -38 C34 -26 16 -26 9 -38 C5 -48 4 -60 8 -71 Z', '#DDB083', '') + e(0, -15, 16, 12, '#fff', '') : k === 'Koala' ? '' : e(0, -15, 16, 12, '#FFF4E4', '') + (k === 'Deer' ? [[-18, -58], [-8, -64], [8, -64], [18, -58]].map(function (q) { return e(q[0], q[1], 2.4, 1.8, '#FFF0DC', ''); }).join('') : '');
    var white = k === 'Raccoon', eyes = [-14, 14].map(function (x) { return c(x, -36, white ? 6 : 5.2, white ? '#fff' : K, '') + (white ? c(x, -35.6, 3.8, K, '') : '') + c(x - 1.8, -38, 1.8, '#fff', ''); }).join('');
    var nose = k === 'Koala' ? p('M0 -34 C6 -34 8 -26 7 -20 C5 -15 -5 -15 -7 -20 C-8 -26 -6 -34 0 -34 Z', K, '') + ln('M-3 -29 q1 -2 3 -2', '#8E84A6', 1.8) : k === 'Penguin' ? p('M-9 -25 C-4 -31 4 -31 9 -25 C5 -18 -5 -18 -9 -25 Z', '#F9A84B', M) : e(0, -23, 5.4, 4, k === 'Lion' ? '#8A5230' : K, '');
    var my = k === 'Koala' ? 4 : k === 'Penguin' ? 3 : 0, mouth = '<g class="an-smile" transform="translate(0 ' + my + ')">' + p((k === 'Koala' || k === 'Penguin' ? '' : 'M0 -19 V-15 ') + 'M-8 -15 Q-4 -9 0 -15 Q4 -9 8 -15', 'none', 'stroke="' + K + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"') + '</g><g class="an-open" transform="translate(0 ' + my + ')">' + p('M-8 -17 H8 C8 -5 -8 -5 -8 -17 Z', '#9A4A55', M) + p('M-4 -9.6 Q0 -13 4 -9.6 Q0 -6 -4 -9.6 Z', '#F58E98', '') + '</g><g class="an-worry" transform="translate(0 ' + my + ')">' + p('M-7 -8 Q0 -14 7 -8', 'none', 'stroke="' + K + '" stroke-width="2.6" stroke-linecap="round"') + '</g><g class="an-worry">' + p('M-22 -47 L-11 -51 M22 -47 L11 -51', 'none', 'stroke="' + (k === 'Penguin' ? '#2F3557' : K) + '" stroke-width="2.8" stroke-linecap="round"') + p('M33 -54 C28 -46 29 -41 33 -41 C37 -41 38 -46 33 -54 Z', '#9FD3F2', T) + '</g>';
    var extra = { // something nice to wear
      Dog: [-1, 1].map(function (d) { return p('M' + d * 26 + ' -66 C' + d * 44 + ' -68 ' + d * 54 + ' -48 ' + d * 50 + ' -30 C' + d * 47 + ' -20 ' + d * 36 + ' -24 ' + d * 35 + ' -36 C' + d * 34 + ' -48 ' + d * 30 + ' -56 ' + d * 26 + ' -66 Z', g.in, S); }).join('') + (bare ? '' : p('M-20 -1 C-10 9 10 9 20 -1 L22 8 C10 17 -10 17 -22 8 Z', '#EE7C66', S) + p('M-8 12 L0 28 L10 12 Z', '#EE7C66', S)),
      Koala: at(-27, -72, .62, F.daisy.head()) + at(-10, -80, .62, F.daisy.head()) + at(8, -80, .62, F.daisy.head()) + at(25, -73, .62, F.daisy.head()),
      Deer: p('M-20 -1 C-10 9 10 9 20 -1 L23 9 C10 19 -10 19 -23 9 Z', '#FFF4E2', S) + p('M8 13 L6 42 L18 40 L18 11 Z', '#FFF4E2', S) + ln('M7.4 34 L17.8 32', '#8CC892', 3),
      Lion: p('M0 10 L-15 2 V19 Z M0 10 L15 2 V19 Z', '#C3A2FA', M) + c(0, 10, 4, '#F6D98C', M),
      Penguin: p('M-33 -58 C-34 -92 34 -92 33 -58 C14 -68 -14 -68 -33 -58 Z', '#FFD25E', S) + p('M-35 -55 C-16 -68 16 -68 35 -55 V-64 C16 -76 -16 -76 -35 -64 Z', '#FFF4E2', S) + c(0, -86, 7, '#FFF4E2', S),
      Hedgehog: ln('M-9 -36 h-10 M9 -36 h10', K, 0) + c(-14, -36, 11, 'rgba(255,255,255,.35)', 'stroke="#C98A20" stroke-width="2.6"') + c(14, -36, 11, 'rgba(255,255,255,.35)', 'stroke="#C98A20" stroke-width="2.6"') + ln('M-3 -38 q3 -2 6 0', '#C98A20', 2.6),
      Raccoon: e(0, -70, 42, 7.4, '#F6D98C', S) + p('M-24 -71 C-24 -100 24 -100 24 -71 C10 -66 -10 -66 -24 -71 Z', '#FBE6AE', S) + p('M-24 -73 C-10 -68 10 -68 24 -73 V-80 C10 -75 -10 -75 -24 -80 Z', '#8CC892', M)
    }[k] || '';
    if (bare && /Deer|Lion/.test(k)) extra = '';
    return (bare ? '' : p('M-34 60 C-40 24 -26 4 -16 2 C-10 14 10 14 16 2 C26 4 40 24 34 60 Z', g.wear, S) + ln('M-15 4 C-9 14 9 14 15 4', '#fff', 3) + c(0, 34, 2.4, '#fff', T) + p('M-30 58 C-34 34 -30 16 -22 8 L-17 12 C-24 26 -25 42 -23 58 Z', 'rgba(255,255,255,.28)', '')) +
      back + ears + p(HEAD, g.f, S) + (k === 'Lion' ? p('M-12 -71 C-8 -60 -4 -64 0 -56 C4 -64 8 -60 12 -71 Z', g.in, M) : '') + '<g>' + face + '</g>' + (k === 'Dog' || k === 'Penguin' ? p(HEAD, 'none', S) : '') + eyes + nose + mouth + e(-27, -21, 6, 4, 'rgba(245,130,140,.4)', '') + e(27, -21, 6, 4, 'rgba(245,130,140,.4)', '') + extra;
  }

    return { list: GUESTS, draw: guest };
  })();
  var N = one.list.length;
  return { names: one.list.concat(two.list).map(function (g) { return g.name; }), fur: one.list.concat(two.list).map(function (g) { return g.f; }),
    // bare: only the head, for the design studio
    draw: function (n, bare) { return n < N ? one.draw(n, bare) : two.draw(n - N, bare); } };
})();
