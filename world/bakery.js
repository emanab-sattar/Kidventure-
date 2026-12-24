// Hoot's Bakery: bake, serve and set your own prices. One short day of 5 customers, then it is closed for 12 hours (jobkit.js).
// startBakery(box) draws the game inside any page box. No AI is used. Everything is our own drawing.
var BAKERY = (function () {
  var A = ART, K = A.K, T = A.T, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, many = A.many, ln = A.ln, mix = A.mix;
  var M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';

  // ----- the food: 48 x 48, the middle is 0,0. Brown lines and soft light make it look freshly baked -----
  var BR = '#7B4A38', N = 'stroke="' + BR + '" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"', N1 = 'stroke="' + BR + '" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"';
  function berry(x, y, k) { return at(x, y, k, p('M0 -6 C-8 -9 -9 0 -5 5 C-2 9 2 9 5 5 C9 0 8 -9 0 -6 Z', '#EF5663', N1) + p('M-5 -2 C-5 1 -4 3 -3 4', 'none', 'stroke="#FF9AA2" stroke-width="1.5" stroke-linecap="round"') + [[-1, -1], [3, -2], [1, 3], [4, 2], [-2, 6]].map(function (q) { return c(q[0], q[1], .6, '#FFE9A8', ''); }).join('') + p('M-6 -7 L-2 -5 L0 -8 L2 -5 L6 -7 L3 -3 H-3 Z', '#6DB877', N1)); }
  function swirl(f, d, l) { return p('M-15 5 C-20 0 -15 -6 -11 -5 C-14 -10 -8 -14 -5 -12 C-6 -17 -1 -20 1 -21 C2 -17 7 -16 6 -12 C11 -14 14 -9 11 -5 C16 -6 20 0 15 5 C9 8 -9 8 -15 5 Z', f, N) + p('M-10 -4.6 C-4 -1.6 6 -2 11.4 -5.4 M-4.4 -11.4 C-1 -9.6 3 -10 6 -12.4 M-13 3.4 C-5 6 6 6 13.4 2.4', 'none', 'stroke="' + d + '" stroke-width="1.5" stroke-linecap="round"') + p('M-12.6 0 q.6 -2.6 3 -3 M-7.6 -8 q.8 -2 2.6 -2', 'none', 'stroke="' + l + '" stroke-width="2" stroke-linecap="round"'); }
  var TOPS = {
    strawberry: { name: 'strawberry', art: function () { return swirl('#FFC0CB', '#EE96A6', '#fff') + berry(1, -18.5, .74); } },
    chocolate: { name: 'chocolate', art: function () { return swirl('#A9704F', '#855037', '#D3A183') + '<g transform="rotate(14 3 -20)">' + r(1.4, -28, 4.4, 13, 2, '#E9B878', N1) + ln('M2 -25 l3.4 -1.6 M2 -21.6 l3.4 -1.6', '#A9704F', 1) + '</g>' + many(7, function (i) { return c(-9 + mix(i, 3) * 18, -9 + mix(i, 4) * 11, .9, ['#FFE9A8', '#fff'][i % 2], ''); }); } },
    vanilla: { name: 'vanilla', art: function () { return swirl('#FFF6DD', '#E9D2A0', '#fff') + at(1, -20, .56, p(A.star, '#FFC93F', N)) + many(9, function (i) { return c(-10 + mix(i, 1) * 21, -9 + mix(i, 2) * 12, 1, ['#8FD0B1', '#F58E98', '#8FB4F5'][i % 3], ''); }); } }
  };
  function cup() { return p('M-13 3 H13 L9.8 20 H-9.8 Z', '#8FD0B1', N) + many(5, function (i) { return p('M' + (-9.6 + i * 4.8) + ' 4 L' + (-7.4 + i * 3.7) + ' 19.4', 'none', 'stroke="#E4F6EC" stroke-width="1.7"'); }); }
  var FOOD = {
    cookie: { name: 'cookie', many: 'cookies', price: 1, art: function () { return p('M0 -17 C5 -18 8 -14 12 -12 C17 -8 17 -3 17 1 C18 7 13 11 10 14 C5 18 -1 17 -5 16 C-11 16 -15 11 -16 6 C-19 1 -16 -5 -14 -9 C-11 -14 -6 -17 0 -17 Z', '#E2A15C', N) + e(-1, -2, 14, 12.6, '#F0BC7C', '') + p('M-11 -6 C-9 -11 -4 -13 0 -13', 'none', 'stroke="#FFE0B0" stroke-width="2.4" stroke-linecap="round"') + [[-7, -3, 3.3], [4, -8, 2.8], [2, 3, 3.5], [-5, 8, 2.6], [10, 0, 2.7], [8, 9, 2.4]].map(function (q) { return c(q[0], q[1], q[2], '#6E4030', '') + c(q[0] - .9, q[1] - 1, .8, '#B98670', ''); }).join(''); } },
    cupcake: { name: 'cupcake', many: 'cupcakes', price: 2, tops: true, art: function (t) { var q = TOPS[t]; return cup() + (q ? q.art() : p('M-14 5 C-18 -9 -7 -12 0 -12 C7 -12 18 -9 14 5 C9 7 -9 7 -14 5 Z', '#EDB36C', N) + p('M-10 -3 C-9 -7 -5 -8 -1 -8.4', 'none', 'stroke="#FFE0B0" stroke-width="2.4" stroke-linecap="round"') + ln('M3 -5 l2 2 M8 -1 l1.4 2 M-2 -1 l2 1.6', '#CF8F48', 1.4)); } },
    croissant: { name: 'croissant', many: 'croissants', price: 2, art: function () { return p('M-20 12 C-23 2 -17 -6 -11 -8 C-7 -14 7 -14 11 -8 C17 -6 23 2 20 12 C18 15 14 13 12 9 C9 4 5 3 0 3 C-5 3 -9 4 -12 9 C-14 13 -18 15 -20 12 Z', '#E9A24A', N) + p('M-11 -8 C-12 -2 -10 2 -7.4 4 C-3 3 3 3 7.4 4 C10 2 12 -2 11 -8 C5 -13.6 -5 -13.6 -11 -8 Z', '#F2B965', '') + p('M-11 -8 C-12 -2 -10 2 -7.6 4 M11 -8 C12 -2 10 2 7.6 4 M-4 -11.6 C-5 -6 -4 -1 -2.6 3 M4 -11.6 C5 -6 4 -1 2.6 3 M-17 1 C-15 4 -14 7 -14 11 M17 1 C15 4 14 7 14 11', 'none', 'stroke="#B8702A" stroke-width="1.4" stroke-linecap="round"') + p('M-8 -8 q1 -2 2 -2.4 M-1.6 -10 h3.4 M-17 -1 q1 -3 3 -4', 'none', 'stroke="#FFE3A8" stroke-width="2" stroke-linecap="round"'); } },
    donut: { name: 'donut', many: 'donuts', price: 2, art: function () { return e(0, 1, 18, 16.6, '#DE9E58', N) + p('M-16 -1 C-17 -12 -8 -16 0 -16 C8 -16 17 -12 16 -1 C17 6 12 4 11 8 C9 12 5 8 2 11 C-2 15 -4 9 -8 11 C-13 12 -11 5 -16 -1 Z', '#C7A6F2', 'stroke="#8E69C2" stroke-width="1.1"') + p('M-12 -5 C-11 -10 -6 -12.6 -1 -12.8', 'none', 'stroke="#EADBFF" stroke-width="2.4" stroke-linecap="round"') + e(0, -1, 5.4, 4.4, '#FFF9EE', N) + many(13, function (i) { var a = i * .483 + .2, m = i % 2 ? 8.4 : 11.8; return '<rect x="-2" y="-.8" width="4" height="1.6" rx=".8" fill="' + ['#FFD75E', '#fff', '#FF8FA3', '#8BE0B4'][i % 4] + '" transform="translate(' + (m * Math.cos(a)).toFixed(1) + ' ' + (m * .84 * Math.sin(a) - 1.4).toFixed(1) + ') rotate(' + i * 55 + ')"/>'; }); } },
    bread: { name: 'loaf of bread', many: 'loaves of bread', price: 3, art: function () { return p('M-20 12 V0 C-25 -9 -17 -15 -9 -14 C-4 -16.6 4 -16.6 9 -14 C17 -15 25 -9 20 0 V12 C20 15 18 16 16 16 H-16 C-18 16 -20 15 -20 12 Z', '#DB9446', N) + p('M-17 0 C-21 -7 -14 -12 -8 -11 C-4 -13.4 4 -13.4 8 -11 C14 -12 21 -7 17 0 V5 H-17 Z', '#EDB064', '') + p('M-11 -9 C-9 -6 -7 -3 -7.6 1 M-1 -11 C1 -7 2 -4 1.4 0 M9 -9 C11 -6 11.6 -3 11 1', 'none', 'stroke="#FFE7BD" stroke-width="3.2" stroke-linecap="round"') + ln('M-15 9 H15', '#C27C34', 1.2) + p('M-18 -5 q.6 -3 3 -4', 'none', 'stroke="#FFE0A8" stroke-width="2" stroke-linecap="round"'); } },
    pretzel: { name: 'pretzel', many: 'pretzels', price: 2, art: function () { var d = 'M-7 15 C4 7 15 0 15 -8 C15 -16 4 -17 0 -7 C-4 -17 -15 -16 -15 -8 C-15 0 -4 7 7 15'; return ln(d, BR, 9.6) + ln(d, '#CF8038', 6.4) + '<g transform="translate(-.6 -.9)">' + ln(d, '#E9A55C', 2.4) + '</g>' + [[-14, -8], [14, -8], [-7, -13], [7, -13], [-12, -1], [12, -1], [0, 5], [6, 13], [-6, 13]].map(function (q) { return r(q[0] - 1, q[1] - 1, 2, 2, .5, '#fff', ''); }).join(''); } },
    macaron: { name: 'macaron', many: 'macarons', price: 2, art: function () { function one(y, f, d, l, m) { return at(0, y, 1, p('M-15 -1 C-15 -9.6 15 -9.6 15 -1 Z', f, N) + r(-15.4, -2, 30.8, 3.4, 1.6, d, N1) + r(-13.6, 1, 27.2, 4, 2, m, N1) + r(-15.4, 4.6, 30.8, 3.4, 1.6, d, N1) + p('M-15 7.6 C-14 13 14 13 15 7.6 Z', f, N) + ln('M-10 -4 q3 -2.4 7 -2.4', l, 2)); } return one(7, '#F9B9C2', '#F2A2AE', '#FFE6EA', '#FFF6E2') + one(-11, '#A8DFC1', '#8FD0AE', '#E4F9EE', '#FFF6E2'); } },
    tart: { name: 'berry tart', many: 'berry tarts', price: 3, art: function () { return p('M-20 1 L-15 14 C-14 16 14 16 15 14 L20 1 Z', '#DF9F55', N) + many(7, function (i) { return ln('M' + (-15 + i * 5) + ' 4 L' + (-11.4 + i * 3.8) + ' 14', '#B9772F', 1.3); }) + e(0, 0, 20, 7, '#EDB66E', N) + e(0, -.6, 16.6, 5, '#FFF3D0', '') + [[-11, -3], [11, -3], [0, -1]].map(function (q) { return berry(q[0], q[1], .72); }).join('') + [[-5.4, -6], [5.4, -6], [-6, 0], [6, 0]].map(function (q) { return c(q[0], q[1], 3.7, '#6677CE', N1) + c(q[0] - 1.1, q[1] - 1.2, 1, '#C9D2FF', ''); }).join('') + p('M0 -8 C-1 -14 5 -16 8 -14 C8 -9 4 -7 0 -8 Z', '#7CC48F', N1); } }
  };
  var RECIPES = ['cookie', 'croissant', 'cupcake', 'donut', 'bread', 'pretzel', 'macaron', 'tart'];
  function pic(key, size) { var q = key.split(':'); return '<svg class="bk-pic" viewBox="-26 -29 52 52" width="' + (size || 48) + '" height="' + (size || 48) + '" aria-hidden="true">' + FOOD[q[0]].art(q[1]) + '</svg>'; }
  function coin(s) { return '<svg class="bk-coin" viewBox="0 0 24 24" width="' + (s || 20) + '" height="' + (s || 20) + '" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#FFCF4A" stroke="' + K + '" stroke-width="2"/><circle cx="12" cy="12" r="6.6" fill="#FFE28A"/>' + at(12, 12.4, .55, p(A.star, '#F0A92E', '')) + '</svg>'; }

  // ----- the birthday cake -----
  var CREAMS = { pink: '#F9B4BC', mint: '#A5DDBE', blue: '#A9CFF3', yellow: '#FFDF7E' }, DEEP = { pink: '#E58A98', mint: '#76BE97', blue: '#76A9DC', yellow: '#EBB93C' };
  function topping(kind, x, y, k) {
    return at(x, y, k || 1, kind === 'strawberry' ? berry(0, 0, .82) : kind === 'blueberry' ? c(0, 0, 5, '#6F7FD0', T) + p('M-2 -2 L0 -.6 L2 -2 M0 -.6 V1.6', 'none', 'stroke="#3F4C9A" stroke-width="1.2" stroke-linecap="round"') : kind === 'flower' ? many(5, function (i) { var a = i * 1.2566 - 1.57; return c((4 * Math.cos(a)).toFixed(1), (4 * Math.sin(a)).toFixed(1), 3.1, '#fff', T); }) + c(0, 0, 2.6, '#FFC93F', T) : at(0, -3, .62, p(A.heart, '#EE5A5F', 'stroke="' + K + '" stroke-width="2.6"')));
  }
  function bigCake(q) {
    var f = CREAMS[q.cream] || '#FFF6E6', d = DEEP[q.cream] || '#E6CFA0';
    function drip(x, y, w, n) { var s = w / n, o = 'M' + x + ' ' + y; for (var i = 0; i < n; i++) o += ' q' + s * .1 + ' ' + (i % 2 ? 9 : 14) + ' ' + s * .5 + ' ' + (i % 2 ? 9 : 14) + ' q' + s * .4 + ' 0 ' + s * .5 + ' ' + (i % 2 ? -9 : -14); return o; }
    return e(80, 149, 66, 6, 'rgba(60,40,70,.14)', '') + e(80, 141, 71, 7.4, '#fff', M) + p('M12 143 C30 151 130 151 148 143', 'none', 'stroke="#E9C46A" stroke-width="2"') + r(20, 92, 120, 46, 9, '#FFF9EE', M) + p(drip(20, 100, 120, 8) + ' V96 Q140 88 130 88 H30 Q20 88 20 96 Z', f, M) + ln('M28 95 H70', '#fff', 3, .75) +
      many(11, function (i) { return c(26 + i * 10.8, 135, 4.6, f, 'stroke="' + d + '" stroke-width="1.4"'); }) + r(40, 50, 80, 40, 8, '#FFF9EE', M) + p(drip(40, 58, 80, 6) + ' V54 Q120 46 111 46 H49 Q40 46 40 54 Z', f, M) + ln('M48 53 H76', '#fff', 3, .75) + many(8, function (i) { return c(46 + i * 9.8, 87, 4, f, 'stroke="' + d + '" stroke-width="1.4"'); }) +
      (q.top ? many(5, function (i) { return topping(q.top, 32 + i * 24, 117, 1.15); }) + many(3, function (i) { return topping(q.top, 58 + i * 22, 74, 1); }) : '') +
      many(q.candles || 0, function (i) { var x = 80 + (i - (q.candles - 1) / 2) * 8.4; return r(x - 2, 27, 4, 20, 1, ['#F58E78', '#8FB4F5', '#FFC93F'][i % 3], 'stroke="' + K + '" stroke-width="1.2"') + ln('M' + (x - 1.6) + ' 34 l3.2 -2 M' + (x - 1.6) + ' 40 l3.2 -2', '#fff', 1.2) + p('M' + x + ' 14 C' + (x - 4.6) + ' 20 ' + (x - 3) + ' 25 ' + x + ' 25 C' + (x + 3) + ' 25 ' + (x + 4.6) + ' 20 ' + x + ' 14 Z', '#FFB02E', 'stroke="' + K + '" stroke-width="1"') + c(x, 22, 1.4, '#FFF1B0', ''); });
  }

  // ----- the customers: only the top half shows, they stand behind the counter. The chin is at 0,0 -----
  var GUESTS = [
    { name: 'Bear', f: '#CE9563', in: '#F3CFA0', wear: '#7CB7DE' }, { name: 'Bunny', f: '#F6EFEA', in: '#F9C4CC', wear: '#F9B4BC' }, { name: 'Cat', f: '#F2B266', in: '#FFE1BC', wear: '#7FD6CF' }, { name: 'Fox', f: '#EE8A55', in: '#fff', wear: '#8CC892' },
    { name: 'Frog', f: '#93CF86', in: '#D9F1CB', wear: '#FFD25E' }, { name: 'Panda', f: '#fff', in: '#5A5168', wear: '#EE7C66' }, { name: 'Mouse', f: '#C3C7D8', in: '#F9C4CC', wear: '#C3A2FA' }
  ];
  function guest(n, party) {
    var g = GUESTS[n], S = 'stroke="' + K + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', k = g.name, dark = g.in;
    var ears = k === 'Bunny' ? [-1, 1].map(function (d) { return '<g transform="rotate(' + d * 9 + ' ' + d * 14 + ' -60)">' + e(d * 14, -84, 9, 28, g.f, S) + e(d * 14, -82, 4, 19, g.in, '') + '</g>'; }).join('') :
      k === 'Cat' || k === 'Fox' ? p('M-34 -46 L-36 -80 L-10 -66 Z M34 -46 L36 -80 L10 -66 Z', g.f, S) + p('M-30 -56 L-31 -71 L-19 -64 Z M30 -56 L31 -71 L19 -64 Z', k === 'Fox' ? '#5A5168' : g.in, '') :
      k === 'Frog' ? c(-19, -66, 13, g.f, S) + c(19, -66, 13, g.f, S) :
      (function (a) { return c(-27, -62, a, k === 'Panda' ? dark : g.f, S) + c(27, -62, a, k === 'Panda' ? dark : g.f, S) + (k === 'Panda' ? '' : c(-27, -62, a * .55, g.in, '') + c(27, -62, a * .55, g.in, '')); })(k === 'Mouse' ? 18 : 12);
    var eyes = k === 'Frog' ? [-19, 19].map(function (x) { return c(x, -67, 8, '#fff', M) + c(x, -66, 4.2, K, '') + c(x - 1.4, -68, 1.5, '#fff', ''); }).join('') : (k === 'Panda' ? '<ellipse cx="-14" cy="-37" rx="9.6" ry="11.4" fill="' + dark + '" transform="rotate(20 -14 -37)"/><ellipse cx="14" cy="-37" rx="9.6" ry="11.4" fill="' + dark + '" transform="rotate(-20 14 -37)"/>' : '') + [-14, 14].map(function (x) { return c(x, -38, 5.2, k === 'Panda' ? '#fff' : K, '') + (k === 'Panda' ? c(x, -37.6, 3.2, K, '') : '') + c(x - 1.8, -40, 1.8, '#fff', ''); }).join('');
    var face = k === 'Fox' ? p('M-37 -28 C-24 -36 -10 -24 0 -22 C10 -24 24 -36 37 -28 C32 -6 14 0 0 0 C-14 0 -32 -6 -37 -28 Z', '#fff', '') : k === 'Frog' || k === 'Panda' ? '' : e(0, -16, 15, 11.5, k === 'Bunny' || k === 'Mouse' ? '#fff' : k === 'Cat' ? g.in : '#FFF0DC', '');
    var nose = k === 'Frog' ? c(-3, -34, 1.2, K, '') + c(3, -34, 1.2, K, '') : e(0, -23, 5, 3.6, k === 'Bunny' || k === 'Cat' || k === 'Mouse' ? '#E98DA0' : K, '');
    var mouth = '<g class="bk-smile">' + (k === 'Frog' ? p('M-20 -24 Q0 -6 20 -24', 'none', S) : p('M0 -19 V-15 M-8 -15 Q-4 -9 0 -15 Q4 -9 8 -15', 'none', 'stroke="' + K + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"')) + '</g>' + '<g class="bk-open">' + p('M-8 -17 H8 C8 -5 -8 -5 -8 -17 Z', '#9A4A55', M) + p('M-4 -9.6 Q0 -13 4 -9.6 Q0 -6 -4 -9.6 Z', '#F58E98', '') + '</g>' + '<g class="bk-worry">' + p('M-7 -8 Q0 -14 7 -8', 'none', 'stroke="' + K + '" stroke-width="2.6" stroke-linecap="round"') + p('M-22 -50 L-11 -54 M22 -50 L11 -54', 'none', 'stroke="' + K + '" stroke-width="2.8" stroke-linecap="round"') + p('M33 -56 C28 -48 29 -43 33 -43 C37 -43 38 -48 33 -56 Z', '#9FD3F2', T) + '</g>';
    return p('M-34 60 C-40 24 -26 -4 0 -4 C26 -4 40 24 34 60 Z', g.f, S) + p('M-34 60 C-40 24 -26 4 -16 2 C-10 14 10 14 16 2 C26 4 40 24 34 60 Z', g.wear, S) + ln('M-15 4 C-9 14 9 14 15 4', '#fff', 3) + c(0, 30, 2.4, '#fff', T) + c(0, 41, 2.4, '#fff', T) + p('M-30 58 C-34 34 -30 16 -22 8 L-17 12 C-24 26 -25 42 -23 58 Z', 'rgba(255,255,255,.28)', '') +
      ears + p('M0 -72 C24 -72 41 -56 41 -36 C41 -12 22 2 0 2 C-22 2 -41 -12 -41 -36 C-41 -56 -24 -72 0 -72 Z', g.f, S) + face + eyes + nose + mouth + e(-27, -22, 6, 4, 'rgba(245,130,140,.38)', '') + e(27, -22, 6, 4, 'rgba(245,130,140,.38)', '') +
      (party ? '' : ({ Bear: p('M0 10 L-15 2 V19 Z M0 10 L15 2 V19 Z', '#EE7C66', M) + c(0, 10, 4, '#F6D98C', M), Bunny: '<g transform="translate(25 -66) rotate(16)">' + p('M0 0 C-12 -12 -20 -7 -19 1 C-18 9 -8 8 0 0 Z M0 0 C12 -12 20 -7 19 1 C18 9 8 8 0 0 Z', '#EE7C66', M) + c(0, 0, 4, '#F6D98C', M) + '</g>', Cat: p('M-30 -62 C-40 -84 -10 -92 8 -90 C30 -88 38 -74 28 -61 C12 -70 -14 -70 -30 -62 Z', '#6DB39A', S) + ln('M2 -90 V-97', K, 4), Fox: p('M-20 -1 C-10 9 10 9 20 -1 L23 9 C10 19 -10 19 -23 9 Z', '#FFD25E', S) + p('M8 13 L6 40 L18 38 L18 11 Z', '#FFD25E', S) + ln('M7.4 33 L17.6 31', '#EE7C66', 3), Frog: '<g transform="translate(0 -5) scale(.8)">' + e(0, -90, 40, 7, '#F6D98C', S) + p('M-22 -91 C-22 -117 22 -117 22 -91 C10 -87 -10 -87 -22 -91 Z', '#FBE6AE', S) + p('M-22 -93 C-10 -89 10 -89 22 -93 V-99 C10 -95 -10 -95 -22 -99 Z', '#EE7C66', M) + '</g>', Panda: p('M-20 -1 C-10 9 10 9 20 -1 L22 8 C10 17 -10 17 -22 8 Z', '#8FD0B1', S), Mouse: '<g transform="translate(24 -66)">' + many(6, function (i) { var a = i * 1.047; return c((6.4 * Math.cos(a)).toFixed(1), (6.4 * Math.sin(a)).toFixed(1), 4.6, '#fff', M); }) + c(0, 0, 4.4, '#FFC93F', M) + '</g>' })[k] || '') +
      (k === 'Mouse' || k === 'Cat' ? ln('M-42 -20 L-28 -18 M42 -20 L28 -18 M-41 -11 L-28 -13 M41 -11 L28 -13', K, 1.4) : '') +
      (party ? p('M-15 -68 L4 -108 L17 -66 C8 -73 -6 -74 -15 -68 Z', '#FFD25E', S) + ln('M-9 -78 L13 -77 M-4 -89 L9 -89', '#EE7C66', 3.4) + c(4, -109, 5.6, '#EE7C66', M) : '');
  }

  // ----- the shop, 640 wide with the counter at 200. A phone sees the middle 408 -----
  var GOLD = '#E3B95B';
  function rose(x, y, k, q) { return at(x, y, k, many(7, function (i) { var a = i * .8976 + .3; return c((6 * Math.cos(a)).toFixed(1), (6 * Math.sin(a)).toFixed(1), 4.7, q[0], 'stroke="' + q[1] + '" stroke-width="1.1"'); }) + many(5, function (i) { var a = i * 1.2566; return c((3 * Math.cos(a)).toFixed(1), (3 * Math.sin(a)).toFixed(1), 3.7, q[2], 'stroke="' + q[1] + '" stroke-width=".9"'); }) + c(0, 0, 2.7, q[0], 'stroke="' + q[1] + '" stroke-width=".9"')); }
  var ROSES = [['#F9B4BC', '#CF6F80', '#FFD9DC'], ['#FFF1DC', '#D3A978', '#FFFBF2'], ['#FA9E88', '#C75F4C', '#FFC8B8']];
  function leaf(x, y, k, turn, f) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ') scale(' + k + ')">' + p('M0 0 C-7 -6 -6 -16 0 -22 C6 -16 7 -6 0 0 Z', f || '#7DB98C', 'stroke="#4C8A62" stroke-width="1"') + ln('M0 -2 V-17', '#4C8A62', .8) + '</g>'; }
  function globe(x, y) { return ln('M' + x + ' -120 V' + (y - 14), GOLD, 2) + A.glow('bg' + (x + 200), x, y, 40, '#FFF3B8', .9) + r(x - 6, y - 18, 12, 7, 2, GOLD, T) + c(x, y, 12.5, '#FFFBE6', 'stroke="' + GOLD + '" stroke-width="2.4"') + p('M' + (x - 7) + ' ' + (y - 3) + ' q2 -5 6 -5', 'none', 'stroke="#fff" stroke-width="2.6" stroke-linecap="round"'); }
  function niche(x, id, rows) { // an arched cabinet with gold shelves
    return '<g transform="translate(' + x + ' 0)">' + p('M0 212 V62 C0 8 108 8 108 62 V212 Z', '#fff', M) + p('M8 212 V63 C8 18 100 18 100 63 V212 Z', '#FCEBD8', 'stroke="' + GOLD + '" stroke-width="2.6"') + A.glow(id, 54, 60, 56, '#FFF8DC', .95) + [88, 132, 176].map(function (y, i) { return rows[i](y) + r(9.4, y, 89.2, 4.6, 0, GOLD, '') + ln('M9.4 ' + (y + 5) + ' H98.6', '#C0943F', 1); }).join('') + many(5, function (i) { return leaf(24 + i * 15, 24 - Math.sin(i / 4 * 3.14) * 10, .62, (i - 2) * 34 + (i % 2 ? 20 : -20), i % 2 ? '#8FC79A' : '#6FAF80'); }) + rose(38, 17, .76, ROSES[1]) + rose(70, 17, .76, ROSES[2]) + rose(54, 13, 1, ROSES[0]) + '</g>';
  }
  function stand(x, y, w) { return p('M' + (x - 2.4) + ' ' + (y - 8) + ' h4.8 l3 8 h-10.8 Z', '#fff', T) + e(x, y - 9, w, 2.6, '#fff', T); }
  function mini(x, y, f, d) { return stand(x, y, 15) + r(x - 11, y - 24, 22, 14, 2.4, '#FFF8EC', T) + p('M' + (x - 11) + ' ' + (y - 19) + ' q2.75 5 5.5 0 q2.75 6 5.5 0 q2.75 5 5.5 0 q2.75 6 5.5 0 V' + (y - 24) + ' q0 -3 -3 -3 H' + (x - 8) + ' q-3 0 -3 3 Z', f, T) + [-6, 0, 6].map(function (a) { return berry(x + a, y - 29, .44); }).join(''); }
  function tower(x, y) { return stand(x, y, 15) + many(4, function (j) { return many(4 - j, function (i) { return r(x - 13.4 + j * 3.4 + i * 6.8, y - 15.6 - j * 5.4, 6.4, 5, 2.4, ['#F9B9C2', '#A8DFC1', '#FFE08A', '#CDB9F2'][(i + j) % 4], N1); }); }); }
  function shop() {
    var bun = function (x, y) { return A.bread(x, y, .82, 0); };
    return A.grad('bk1', '#CDEBD8', '#E9F7EC') + r(-110, -120, 660, 400, 0, 'url(#bk1)', '') + [[208, 124]].map(function (q) { return r(q[0], -12, q[1], 176, 3, 'none', 'stroke="#fff" stroke-width="3"') + r(q[0] + 6, -6, q[1] - 12, 164, 2, 'none', 'stroke="' + GOLD + '" stroke-width="1.3" opacity=".75"'); }).join('') + r(340, -12, 82, 176, 3, 'none', 'stroke="#fff" stroke-width="3"') + r(346, -6, 70, 164, 2, 'none', 'stroke="' + GOLD + '" stroke-width="1.3" opacity=".75"') + r(-110, 170, 660, 60, 0, '#fff', '') + ln('M-110 170 H550', GOLD, 3) +
      // arched window on the village
      p('M22 172 V70 C22 -14 200 -14 200 70 V172 Z', '#fff', M) + '<clipPath id="bkw"><path d="M31 164 V71 C31 -3 191 -3 191 71 V164 Z"/></clipPath><g clip-path="url(#bkw)">' + A.grad('bk2', '#B5E1F6', '#FFF3DC') + r(28, 0, 168, 168, 0, 'url(#bk2)', '') + A.sun('bk3', 158, 50, 9) + A.cloud(70, 48, 1.1) + A.cloud(126, 34, .8) + p('M28 118 C60 96 90 108 120 100 C150 92 170 100 196 94 V168 H28 Z', '#BFE3B8', '') +
      [[34, 25, 40, '#FFE0C4', '#E98E74'], [61, 22, 52, '#FBD0D2', '#8FB4D6'], [138, 23, 46, '#FFF0C9', '#E98E74'], [164, 26, 36, '#D9E6FA', '#B79CE0']].map(function (q) { var x = q[0], w = q[1], y = 150 - q[2]; return r(x, y, w, q[2], 0, q[3], '') + p('M' + (x - 3) + ' ' + y + ' L' + (x + 3) + ' ' + (y - 13) + ' H' + (x + w - 3) + ' L' + (x + w + 3) + ' ' + y + ' Z', q[4], '') + many(2, function (j) { return many(2, function (i) { return r(x + 4 + i * (w - 14), y + 6 + j * 14, 6, 9, 3, '#fff', '') + r(x + 3 + i * (w - 14), y + 14.6 + j * 14, 8, 2, 0, '#8CC892', ''); }); }); }).join('') + A.tree(94, 152, 1.5, '#F9C3CB') + A.tree(127, 152, 1.3, '#F7CDD2') + r(28, 148, 168, 20, 0, '#F6E6C8', '') + many(12, function (i) { return e(36 + i * 14, 155 + (i % 2) * 5, 5, 1.4, '#E6D0A6', ''); }) + '</g>' + ln('M111 8 V164 M31 78 H191', '#fff', 4) + p('M31 164 V71 C31 -3 191 -3 191 71 V164 Z', 'none', 'stroke="' + GOLD + '" stroke-width="2.6"') +
      many(17, function (i) { var a = Math.PI * (i + .5) / 17; return leaf((111 - 86 * Math.cos(a)).toFixed(1), (68 - 63 * Math.sin(a)).toFixed(1), .7, (i * 10.6 - 90 + (i % 2 ? 36 : -30)).toFixed(0), i % 2 ? '#8FC79A' : '#6FAF80'); }) + many(13, function (i) { var a = Math.PI * (i + .5) / 13; return rose((111 - 86 * Math.cos(a)).toFixed(1), (68 - 63 * Math.sin(a)).toFixed(1), .78 + (i % 2) * .2, ROSES[i % 3]); }) +
      // a gold shelf with cakes behind the box
      r(214, 146, 112, 5, 1.6, GOLD, T) + p('M224 151 q0 9 -9 9 M316 151 q0 9 9 9', 'none', 'stroke="#C0943F" stroke-width="2.4"') + mini(234, 146, '#F9B4BC') + tower(270, 146) + mini(306, 146, '#FFE08A') +
      niche(-98, 'bkn1', [function (y) { return [20, 34, 48].map(function (x, i) { return '<g transform="rotate(' + (i * 9 - 9) + ' ' + (x + 8) + ' ' + y + ')">' + r(x + 6, y - 40, 7, 36, 3.5, '#EBA955', N1) + ln('M' + (x + 8) + ' ' + (y - 32) + ' l3 -3 M' + (x + 8) + ' ' + (y - 24) + ' l3 -3', '#FFE3B0', 1.6) + '</g>'; }).join('') + p('M20 ' + (y - 18) + ' H66 L62 ' + y + ' H24 Z', '#E2B072', N1) + ln('M22 ' + (y - 12) + ' H64 M23 ' + (y - 6) + ' H63', '#B9803F', 1.2) + A.leafy(83, y - 7, .5, '#F7B9A8'); }, function (y) { return [26, 54, 82].map(function (x) { return at(x, y - 12, .66, FOOD.croissant.art()); }).join(''); }, function (y) { return [28, 56, 84].map(function (x) { return at(x, y - 11, .68, FOOD.bread.art()); }).join(''); }]) +
      niche(430, 'bkn2', [function (y) { return mini(32, y, '#A8DFC1') + tower(72, y); }, function (y) { return [24, 44, 64, 84].map(function (x, i) { return at(x, y - 12, .6, FOOD.cupcake.art(['strawberry', 'vanilla', 'chocolate', 'strawberry'][i])); }).join(''); }, function (y) { return [28, 56, 84].map(function (x, i) { return at(x, y - 10, .64, FOOD.tart.art()); }).join(''); }]) +
      globe(268, 24) + globe(385, 34);
  }
  function counter() {
    return r(-110, 200, 660, 30, 0, '#FFFDFA', M) + ln('M-80 212 C-50 206 -30 220 0 212 M20 222 C50 214 70 224 100 218 M330 214 C360 208 390 222 420 212 M450 222 C480 216 500 224 530 218', '#DCDDE2', 1.8) + ln('M-60 218 l12 6 M396 206 l14 8', '#E9E9ED', 1.4) + r(-110, 229, 660, 9, 0, GOLD, M) + ln('M-110 232 H550', '#FBE7AE', 1.6) + r(-110, 238, 660, 40, 0, '#A9DBC1', '');
  }
  // the box fits the order: small, medium or big. A birthday cake gets its own tall box.
  var BOXES = { small: { w: 78, h: 32, pic: 44 }, medium: { w: 120, h: 38, pic: 38 }, big: { w: 158, h: 46, pic: 34 }, cake: { w: 104, h: 96, pic: 0 } }, MID = 238, LOW = 234;
  function bow(y, k) { return at(MID, y, k, p('M0 0 C-14 -12 -25 -8 -23 0 C-22 9 -9 9 0 0 Z M0 0 C14 -12 25 -8 23 0 C22 9 9 9 0 0 Z M-2 2 L-11 18 L-4 16 L0 5 L4 16 L11 18 L2 2 Z', '#FA9E88', M) + c(0, 0, 4.4, '#F6D98C', M)); }
  function boxBack(size) { var b = BOXES[size], x = MID - b.w / 2, y = LOW - b.h; return size === 'cake' ? '' : p('M' + (x + 4) + ' ' + (y - 14) + ' H' + (x + b.w - 4) + ' L' + (x + b.w + 6) + ' ' + (y - 32) + ' H' + (x - 6) + ' Z', '#FFF6EC', M) + r(x + 4, y - 15, b.w - 8, 24, 2, '#F3DFCB', M); }
  function boxFront(size) {
    var b = BOXES[size], x = MID - b.w / 2, y = LOW - b.h, d = 'M' + x + ' ' + y + ' H' + (x + b.w) + ' L' + (x + b.w - 5) + ' ' + LOW + ' H' + (x + 5) + ' Z', n = Math.ceil(b.w / 12.4);
    return p(d, '#FFFDF8', M) + '<clipPath id="bkb-' + size + '"><path d="' + d + '"/></clipPath><g clip-path="url(#bkb-' + size + ')">' + many(n, function (i) { return r(x + 3 + i * 12.4, y - 2, 6, b.h + 4, 0, '#BFE6CF', ''); }) + (size === 'cake' ? r(MID - 6, y, 12, b.h, 0, '#F58E78', '') : r(x - 2, LOW - b.h * .62, b.w + 4, 8, 0, '#F58E78', '')) + '</g>' + p(d, 'none', M) + (size === 'cake' ? r(x - 5, y - 9, b.w + 10, 15, 3, '#F58E78', M) + bow(y - 10, 1.25) : bow(LOW - b.h * .62 + 4, size === 'small' ? .72 : .92));
  }
  return { FOOD: FOOD, TOPS: TOPS, RECIPES: RECIPES, GUESTS: GUESTS, CREAMS: CREAMS, pic: pic, coin: coin, bigCake: bigCake, topping: topping, guest: guest, shop: shop, counter: counter, boxBack: boxBack, boxFront: boxFront, BOXES: BOXES, MID: MID, LOW: LOW };
})();

function startBakery(box) {
  var B = BAKERY, F = B.FOOD, SAVE = JOB.saveName('Baker', 'kidventure-bakery-preview');
  var PER_DAY = 5, CAKE = 8, STOCK_MAX = 12, BOX_MAX = 10, GOLD = 4500; // oven times in milliseconds
  function toasty() { return Math.max(6500, 11000 - (s.day - 1) * 500); } // the golden time gets shorter every day
  function burnt() { return toasty() + 4000; }
  function pace() { return s.day < 2 ? 1.5 : s.day < 3 ? 1.2 : (s.day < 10 ? Math.max(.62, 1.05 - (s.day - 3) * .06) : Math.max(.42, .62 - (s.day - 9) * .012)); } // how patient people are
  function low(k) { return Math.max(1, F[k].price - 1); } // you can go 1 coin down or 1 coin up
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var s = { coins: 0, day: 1, served: 0, known: 3, stock: { cookie: 4, croissant: 4, cupcake: 4 }, price: {}, today: 0, marks: [] };
  try { var old = JSON.parse(localStorage.getItem(SAVE)); if (old && old.day > 0 && old.stock && old.price && old.coins >= 0) Object.keys(s).forEach(function (k) { if (old[k] !== undefined) s[k] = old[k]; }); } catch (err) {}
  JOB.purse(s);
  B.RECIPES.forEach(function (k) { s.stock[k] = s.stock[k] || 0; s.price[k] = Math.max(low(k), Math.min(F[k].price + 1, s.price[k] || F[k].price)); });
  function save() { JOB.keep(s); try { var o = JSON.parse(JSON.stringify(s)); put.forEach(function (k) { o.stock[k.split(':')[0]]++; }); localStorage.setItem(SAVE, JSON.stringify(o)); } catch (err) {} }

  box.className = 'bk';
  box.innerHTML = '<div class="bk-top"><b class="bk-day"></b><span class="bk-dots"></span><span class="bk-purse" aria-live="polite"></span></div>' +
    '<div class="bk-scene"><svg class="bk-view" role="img" aria-label="Hoot\'s bakery">' + B.shop() + '<g data-hoot transform="translate(306 90) scale(.84)">' + ART.hoot('Baker') + '</g><g class="bk-guest" data-guest></g>' + B.counter() + '<g data-back></g></svg>' +
    '<div class="bk-say" hidden><p aria-live="polite"></p><div class="bk-want"></div><div class="bk-time" hidden><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="13" r="9" fill="#fff" stroke="#514168" stroke-width="2.4"/><path d="M12 8 V13 L15.5 15 M9 2 H15" fill="none" stroke="#514168" stroke-width="2.4" stroke-linecap="round"/></svg><span><i></i></span></div></div><div class="bk-in"></div><svg class="bk-view bk-front" aria-hidden="true">' + '<g data-front></g></svg><button type="button" class="bk-give">Give it!</button><div class="bk-pay" aria-hidden="true"></div></div>' +
    '<p class="bk-tip" aria-live="polite"></p><div class="bk-work"><section aria-label="Your shelf"><div class="bk-shelf"></div></section><section aria-label="Your ovens"><div class="bk-ovens"></div></section></div><div class="bk-over" hidden></div>';
  var q = function (x) { return box.querySelector(x); };
  var say = q('.bk-say'), inBox = q('.bk-in'), shelf = q('.bk-shelf'), ovensBox = q('.bk-ovens'), over = q('.bk-over'), who = q('[data-guest]'), tip = q('.bk-tip'), give = q('.bk-give');
  var order = null, put = [], clock = null, size = 'small', party0 = false, closePick = null, ovens = [null, null, null], last = -1, ready = false, paused = false, sound = null;
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, still ? Math.min(ms, 200) : ms); }); }
  function any(n) { return Math.floor(Math.random() * n); }
  function word(k, n) { return n === 1 ? F[k].name : F[k].many; }

  // ----- sounds -----
  function tone(list) {
    var l = JOB.loud(); if (!sound || !l) return;
    list.forEach(function (n) { var t = sound.currentTime + (n[1] || 0), o = sound.createOscillator(), g = sound.createGain(); o.type = n[3] || 'sine'; o.frequency.value = n[0]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((n[4] || .1) * l, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + (n[2] || .3)); o.connect(g); g.connect(sound.destination); o.start(t); o.stop(t + (n[2] || .3) + .05); });
  }
  var SOUND = { bell: [[1568, 0, .5], [1175, .16, .7]], pop: [[520, 0, .12], [760, .05, .12]], ding: [[1319, 0, .6], [1760, .1, .6]], coins: [[988, 0, .12], [1319, .08, .4], [1568, .18, .4]], oops: [[330, 0, .2, 'triangle'], [262, .16, .3, 'triangle']], day: [[523, 0, .3], [659, .14, .3], [784, .28, .3], [1047, .42, .7]] };
  box.addEventListener('pointerdown', JOB.wake); box.addEventListener('pointerdown', function () { try { sound = sound || new (window.AudioContext || window.webkitAudioContext)(); sound.resume(); } catch (err) {} });

  // ----- the page -----
  var phone = matchMedia('(max-width: 620px)');
  var X = 0, Y = 0, WW = 640, HH = 274;
  function spot(el, l, t, wide) { el.style.left = (l - X) / WW * 100 + '%'; el.style.top = (t - Y) / HH * 100 + '%'; if (wide) el.style.width = wide / WW * 100 + '%'; }
  function fit() {
    var small = phone.matches; X = small ? 20 : -100; WW = small ? 396 : 640; Y = small ? -82 : -34; HH = 240 - Y;
    box.querySelectorAll('.bk-view').forEach(function (v) { v.setAttribute('viewBox', X + ' ' + Y + ' ' + WW + ' ' + HH); });
    spot(say, small ? 32 : 152, small ? -54 : 0, small ? 372 : 184); spot(give, 324, 199, small ? 84 : 92); spot(q('.bk-pay'), 200, 96); drawBox();
  }
  phone.addEventListener('change', fit); setBox('small');
  function setBox(n) { size = n; q('[data-back]').innerHTML = B.boxBack(n); q('[data-front]').innerHTML = B.boxFront(n); }
  function top() {
    q('.bk-day').textContent = 'Day ' + s.day;
    q('.bk-dots').innerHTML = ART.many(PER_DAY, function (i) { return '<i class="' + (i < s.served ? (s.marks[i] === 0 ? 'is-missed' : 'is-done') : i === s.served ? 'is-now' : '') + '">' + (i === PER_DAY - 1 ? '<svg viewBox="8 8 144 146" width="22" height="22" aria-hidden="true">' + B.bigCake({ cream: 'pink', candles: 3 }) + '</svg>' : '') + '</i>'; });
    q('.bk-dots').setAttribute('aria-label', s.served + ' of ' + PER_DAY + ' customers served');
    q('.bk-purse').innerHTML = B.coin(24) + '<b>' + s.coins + '</b>';
  }
  function hint(t) { tip.textContent = t; }
  function drawShelf() {
    shelf.style.setProperty('--n', Math.min(4, s.known)); shelf.classList.toggle('is-few', s.known <= 4);
    shelf.innerHTML = B.RECIPES.slice(0, s.known).map(function (k) { var n = s.stock[k]; return '<button type="button" class="bk-item' + (n ? '' : ' is-out') + '" data-food="' + k + '" aria-label="' + F[k].name + ', ' + n + ' left, ' + s.price[k] + ' coins"><b class="bk-n">' + n + '</b><span class="bk-plate">' + B.pic(k + (F[k].tops ? ':none' : ''), 60) + '</span><span class="bk-price">' + B.coin(15) + s.price[k] + '</span></button>'; }).join('');
  }
  function drawBox(fresh) {
    var b = B.BOXES[size], two = put.length > 5, w = b.w - 12;
    inBox.innerHTML = put.map(function (k, i) {
      var back = two && i >= 5, n = two ? (back ? put.length - 5 : 5) : put.length, j = back ? i - 5 : i, step = n > 1 ? Math.min(b.pic * .86, (w - b.pic) / (n - 1)) : 0, x = B.MID + (j - (n - 1) / 2) * step - b.pic / 2, y = B.LOW - b.h + 11 - b.pic - (back ? 15 : 0);
      return '<button type="button" data-out="' + i + '"' + (fresh && i === put.length - 1 ? ' class="is-new"' : '') + ' style="left:' + (x - X) / WW * 100 + '%;top:' + (y - Y) / HH * 100 + '%;width:' + b.pic / WW * 100 + '%;z-index:' + (back ? 1 : 2) + '" aria-label="Take out the ' + F[k.split(':')[0]].name + '">' + B.pic(k, 40) + '</button>';
    }).join('');
    give.classList.toggle('is-ready', put.length > 0 && ready);
  }
  function drawOvens() {
    ovensBox.innerHTML = '<div class="bk-hood" aria-hidden="true">' + ovens.map(function () { return '<span class="bk-dial"><i></i></span>'; }).join('') + '</div><div class="bk-bar" aria-hidden="true"></div><div class="bk-glass">' + ovens.map(function (o, i) {
      return '<button type="button" class="bk-oven" data-oven="' + i + '" aria-label="' + (o ? 'Tray of ' + F[o.food].many : 'Empty tray: bake something') + '">' + (o ? '<span class="bk-foods">' + B.pic(o.food, 40) + B.pic(o.food, 40) + B.pic(o.food, 40) + '</span>' : '<b>+</b><em>Bake</em>') + '<span class="bk-tray"></span></button>';
    }).join('') + '</div>';
    heat();
  }
  function heat() {
    var t2 = toasty(), t3 = burnt(), dials = ovensBox.querySelectorAll('.bk-dial');
    ovensBox.style.setProperty('--a', GOLD / t3 * 290 + 'deg'); ovensBox.style.setProperty('--b', t2 / t3 * 290 + 'deg');
    ovensBox.querySelectorAll('.bk-oven').forEach(function (el, i) { var o = ovens[i], st = !o ? 'empty' : o.t < GOLD ? 'raw' : o.t < t2 ? 'gold' : o.t < t3 ? 'toasty' : 'burnt'; el.dataset.state = dials[i].dataset.state = st; dials[i].firstChild.style.transform = 'rotate(' + (o ? Math.min(318, o.t / t3 * 290 + (o.t >= t3 ? 28 : 0)) : 0) + 'deg)'; });
  }
  var before = performance.now();
  var ticking = setInterval(function () { if (!box.isConnected) { clearInterval(ticking); return; } // everything stops when the page is hidden. The ovens also wait while you make a birthday cake
    var now = performance.now(), d = Math.min(400, now - before); before = now; if (document.hidden) return;
    if (!paused) { ovens.forEach(function (o) { if (!o) return; var a = o.t; o.t += d; if (a < GOLD && o.t >= GOLD) tone(SOUND.ding); }); heat(); }
    if (clock) { clock.left -= d; showTime(); if (clock.left <= 0) timeUp(); }
  }, 100);
  function startClock(ms) { clock = { total: ms, left: ms }; showTime(); }
  function showTime() {
    var part = clock ? Math.max(0, clock.left / clock.total) : 0, mood = part > .5 ? 'good' : part > .25 ? 'hurry' : 'last';
    box.querySelectorAll('.bk-time').forEach(function (t) { t.hidden = !clock; t.dataset.mood = mood; t.querySelector('i').style.width = part * 100 + '%'; });
    who.classList.toggle('is-worried', !!clock && mood === 'last');
  }
  async function timeUp() {
    clock = null; ready = false; showTime(); if (closePick) closePick(); if (party0) { party0 = false; over.hidden = true; over.innerHTML = ''; over.onclick = null; paused = false; }
    put.forEach(function (k) { s.stock[k.split(':')[0]]++; }); put = []; drawShelf(); drawBox(); tone(SOUND.oops);
    s.marks[s.served] = 0; s.served++; save(); top(); who.classList.add('is-worried');
    bubble('Oh no, I have to go! See you next time.'); hint('Out of time! You will be faster with the next one.');
    await wait(2300); leave();
  }
  async function leave() { say.hidden = true; who.classList.remove('is-here'); put = []; drawBox(); await wait(650); if (s.served >= PER_DAY) endDay(); else nextGuest(); }

  // ----- small windows -----
  function pick(title, list) {
    over.hidden = false;
    over.innerHTML = '<div class="bk-card bk-pick" role="dialog" aria-label="' + title + '"><h3>' + title + '</h3><div>' + list.map(function (o) { return '<button type="button" data-pick="' + o[0] + '">' + o[1] + '<span>' + o[2] + '</span></button>'; }).join('') + '</div></div>';
    over.querySelector('button').focus({ preventScroll: true });
    return new Promise(function (ok) { function end(v) { closePick = null; over.hidden = true; over.innerHTML = ''; over.onclick = over.onkeydown = null; ok(v); } closePick = function () { end(null); }; over.onclick = function (ev) { var b = ev.target.closest('[data-pick]'); if (b) end(b.dataset.pick); else if (ev.target === over) end(null); }; over.onkeydown = function (ev) { if (ev.key === 'Escape') end(null); }; });
  }

  // ----- the customers -----
  function newOrder() {
    var d = s.day, kinds = d < 2 ? (s.served ? 1 + any(2) : 1) : d < 3 ? 2 : d < 6 ? 2 + any(2) : d < 8 ? 2 + any(3) : 3 + any(2), most = d < 2 ? 3 : d < 4 ? 4 : 5, left = Math.min(d < 8 ? 9 : 10, 4 + d), list = {}, note = '', foods = B.RECIPES.slice(0, s.known), secs = 12, first = d === 1 && !s.served;
    while (kinds-- > 0 && left > 0) {
      var k = foods.splice(any(foods.length), 1)[0], n = Math.min(left, 1 + any(most)), dear = s.price[k] - F[k].price;
      if (dear > 0 && n > 1 && Math.random() < .6) { n = 1; note = 'Ooh, that costs a lot. Just one ' + F[k].name + ', please!'; }
      else if (dear < 0 && left > n && Math.random() < .6) { n++; note = 'What a good price! I will take one more.'; }
      left -= n; secs += 3 + n * 3 + (F[k].tops ? n * 2.5 : 0) + (s.stock[k] < n ? 9 : 0);
      if (F[k].tops) { var t = Object.keys(B.TOPS), a = t.splice(any(3), 1)[0], b = d > 1 && n > 1 && any(3) ? 1 + any(n - 1) : 0; list[k + ':' + a] = n - b; if (b) list[k + ':' + t[any(2)]] = b; } else list[k] = n;
    }
    var rush = d > 1 && Math.random() < (d < 6 ? .3 : .45); if (rush) note = 'I am in a hurry! Quick, please!';
    return { list: list, note: note, rush: rush, ms: secs * 1000 * pace() * (rush ? .72 : 1) * (first ? 1.5 : 1) };
  }
  function said(o) { if (Object.keys(o.list).length > 3) return 'All of these'; return Object.keys(o.list).map(function (k) { var a = k.split(':'), n = o.list[k]; return n + ' ' + (a[1] ? a[1] + ' ' : '') + word(a[0], n); }).join(', ').replace(/, ([^,]*)$/, ' and $1'); }
  function bubble(text, list) {
    say.hidden = false; say.querySelector('p').textContent = text;
    say.querySelector('.bk-want').innerHTML = list ? Object.keys(list).map(function (k) { return '<span data-want="' + k + '"><b>' + list[k] + '</b>' + B.pic(k, 40) + '</span>'; }).join('') : '';
    say.classList.remove('is-new'); void say.offsetWidth; say.classList.add('is-new');
  }
  async function nextGuest() {
    ready = false; put = []; drawBox(); top();
    var special = s.served === PER_DAY - 1, n; do { n = any(B.GUESTS.length); } while (n === last); last = n;
    who.innerHTML = ART.at(92, 168, 1.1, B.guest(n, special)); who.classList.remove('is-happy', 'is-here', 'is-worried'); if (special) setBox('cake'); say.hidden = true;
    await wait(350); tone(SOUND.bell); who.classList.add('is-here'); await wait(750);
    if (special) { party(); return; }
    order = newOrder(); var many2 = Object.keys(order.list).reduce(function (n, k) { return n + order.list[k]; }, 0); setBox(many2 < 3 ? 'small' : many2 < 6 ? 'medium' : 'big'); drawBox(); startClock(order.ms); bubble(order.note || 'Hello! ' + said(order) + ', please!', order.list); ready = true; drawBox();
    hint(s.day === 1 && s.served === 0 ? 'Tap the food they want, then tap Give it!' : s.day === 1 && s.served === 1 ? 'Running low? Tap an oven to bake more.' : (order.rush ? B.GUESTS[n].name + ' is in a hurry. Being fast pays double extra!' : 'Fill the box for ' + B.GUESTS[n].name + ' before the time runs out.'));
  }
  async function paid(amount, thanks) {
    var tip2 = clock && clock.left / clock.total > .6 ? (order && order.rush && !party0 ? 2 : 1) : 0; clock = null; party0 = false; showTime(); if (tip2) { amount += tip2; thanks = 'So fast! ' + thanks; hint('+' + tip2 + ' extra ' + (tip2 === 1 ? 'coin' : 'coins') + ' for being fast!'); }
    ready = false; s.marks[s.served] = 1; tone(SOUND.coins); s.coins += amount; s.today += amount; s.served++; save();
    who.classList.add('is-happy'); bubble(thanks);
    var pay = q('.bk-pay'); pay.innerHTML = B.coin(30) + '<b>+' + amount + '</b>'; pay.classList.remove('is-up'); void pay.offsetWidth; pay.classList.add('is-up'); top();
    await wait(1700); leave();
  }
  var THANKS = ['Yum! Thank you!', 'It smells so good!', 'My favorite! Thank you!', 'Wow, still warm!', 'You are the best baker!'];
  function giveBox() {
    if (!ready) return; if (!put.length) { hint('The box is empty. Tap some food on your shelf.'); tone(SOUND.oops); return; }
    var have = {}, wrong = [], extra = false; put.forEach(function (k) { have[k] = (have[k] || 0) + 1; });
    Object.keys(order.list).forEach(function (k) { if (have[k] !== order.list[k]) wrong.push(k); }); Object.keys(have).forEach(function (k) { if (!order.list[k]) extra = true; });
    if (wrong.length || extra) {
      tone(SOUND.oops); bubble('Oops, not quite! I asked for ' + said(order) + '.', order.list); wrong.forEach(function (k) { q('[data-want="' + k + '"]').classList.add('is-wrong'); });
      hint(extra ? 'Tap food in the box to put it back.' : 'Count what is in the box and try again.'); return;
    }
    paid(put.reduce(function (n, k) { return n + s.price[k.split(':')[0]]; }, 0), THANKS[any(THANKS.length)]);
  }

  // ----- customer number 5 wants a birthday cake -----
  async function party() {
    var creams = Object.keys(B.CREAMS), tops = ['strawberry', 'blueberry', 'flower', 'heart'];
    var want = { cream: creams[any(4)], top: tops[any(4)], candles: 3 + any(s.day < 2 ? 4 : 7) }, mine = { cream: '', top: '', candles: 0 }, ago = s.day < 5 ? 0 : s.day < 7 ? 1 : 1 + any(3), riddle = ago ? (ago === 1 ? 'Last year I was ' : ago + ' years ago I was ') + (want.candles - ago) + '.' : '';
    if (ago && want.candles <= ago) { want.candles = ago + 3; riddle = (ago === 1 ? 'Last year I was ' : ago + ' years ago I was ') + '3.'; }
    if (s.day > 9 && any(2)) { var pal = 1 + any(want.candles - 1); riddle = 'My brother is ' + pal + '. I am ' + (want.candles - pal) + (want.candles - pal > 1 ? ' years' : ' year') + ' older.'; ago = 1; }
    bubble(ago ? 'It is my birthday! ' + riddle + ' How old am I now?' : 'It is my birthday! I am ' + want.candles + ' today!'); hint('A birthday cake! This one pays ' + CAKE + ' coins.'); await wait(ago ? 2900 : 1900); if (closePick) closePick();
    paused = true; party0 = true; over.hidden = false;
    function icon(x, art) { return '<svg viewBox="' + x + '" aria-hidden="true">' + art + '</svg>'; }
    var A = ART, bag = function (f) { return icon('0 0 40 52', A.p('M6 6 C14 2 26 2 34 6 L24 40 H16 Z', '#FFFDF8') + A.p('M9 15 C16 12 24 12 31 15 L24 40 H16 Z', f, '') + A.p('M6 6 C14 2 26 2 34 6 L24 40 H16 Z', 'none') + A.p('M16 40 H24 L21.6 49 H18.4 Z', '#C9D2E6', A.T)); }, bowl = function (t) { return icon('0 0 56 48', [[17, 20], [28, 15], [39, 20], [23, 25], [34, 25]].map(function (d) { return B.topping(t, d[0], d[1], 1.35); }).join('') + A.p('M6 26 H50 C49 40 40 45 28 45 C16 45 7 40 6 26 Z', '#A9CFF3') + A.ln('M12 31 C14 37 18 40 23 41', '#fff', 2.4)); };
    over.innerHTML = '<div class="bk-card bk-party" role="dialog" aria-label="Make the birthday cake"><h3>Make the same cake!</h3>' + say.querySelector('.bk-time').outerHTML + '<div class="bk-cakes"><figure><figcaption>They want this</figcaption>' + icon('4 0 152 156', B.bigCake(ago ? { cream: want.cream, top: want.top, candles: 0 } : want)) + '</figure><figure><figcaption>Your cake</figcaption><span data-mine></span></figure></div>' +
      '<div class="bk-tools"><div>' + creams.map(function (k) { return '<button type="button" data-cream="' + k + '" aria-label="' + k + ' cream">' + bag(B.CREAMS[k]) + '</button>'; }).join('') + '</div><div>' + tops.map(function (k) { return '<button type="button" data-top="' + k + '" aria-label="' + k + ' on top">' + bowl(k) + '</button>'; }).join('') + '</div>' +
      '<div class="bk-candles"><button type="button" data-candle="-1" aria-label="Take a candle away">&minus;</button><span>Candles <b data-count>0</b></span><button type="button" data-candle="1" aria-label="Add a candle">+</button></div></div><p class="bk-note" aria-live="polite">' + (ago ? riddle + ' How many candles now?' : 'Squeeze on the cream, add the toppings, count the candles.') + '</p><button type="button" class="bk-go" data-done>Give the cake!</button></div>';
    var spot = over.querySelector('[data-mine]'), note = over.querySelector('.bk-note');
    function draw() { spot.innerHTML = icon('4 0 152 156', B.bigCake(mine)); over.querySelector('[data-count]').textContent = mine.candles; over.querySelectorAll('[data-cream],[data-top]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cream ? b.dataset.cream === mine.cream : b.dataset.top === mine.top); }); }
    draw(); startClock((16 + want.candles * 1.6) * 1000 * pace());
    over.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.cream) { mine.cream = b.dataset.cream; tone(SOUND.pop); note.textContent = ''; } else if (b.dataset.top) { mine.top = b.dataset.top; tone(SOUND.pop); note.textContent = ''; }
      else if (b.dataset.candle) { mine.candles = Math.max(0, Math.min(9, mine.candles + Number(b.dataset.candle))); tone(SOUND.pop); note.textContent = ''; }
      else {
        var bad = mine.cream !== want.cream ? 'Look at the cream color again.' : mine.top !== want.top ? 'Look at the toppings again.' : mine.candles !== want.candles ? ago ? 'Not yet. ' + riddle + ' Count on from there.' : 'Count the candles again. They are ' + want.candles + ' years old!' : '';
        if (bad) { note.textContent = 'Almost! ' + bad; note.classList.remove('is-oops'); void note.offsetWidth; note.classList.add('is-oops'); tone(SOUND.oops); return; }
        over.hidden = true; over.innerHTML = ''; over.onclick = null; paused = false; paid(CAKE, 'My dream cake! Thank you!'); return;
      }
      draw();
    };
  }

  // ----- the end of the day: a new recipe and your own prices -----
  function endDay() {
    if (closePick) closePick(); paused = true; over.hidden = false; tone(SOUND.day); top();
    var fresh = s.known < B.RECIPES.length ? B.RECIPES[s.known] : null, made = s.today;
    if (fresh) { s.known++; s.stock[fresh] = 4; }
    s.day++; s.served = 0; s.today = 0; s.marks = []; save(); JOB.close('Baker', s.day - 1);
    over.innerHTML = '<div class="bk-card bk-end" role="dialog" aria-label="The day is done"><h3>Day ' + (s.day - 1) + ' is done!</h3><p class="bk-made">You made ' + B.coin(26) + ' <b>' + made + '</b></p>' + (fresh ? '<p class="bk-new">' + B.pic(fresh, 58) + '<span>New recipe:<b>' + F[fresh].many + '</b></span></p>' : '') +
      '<h4>Set your prices for tomorrow</h4><p class="bk-small">Low price: people buy more. High price: people buy less.</p><div class="bk-prices"></div><button type="button" class="bk-go" data-open>Close the shop</button></div>';
    var list = over.querySelector('.bk-prices');
    function draw() { list.innerHTML = B.RECIPES.slice(0, s.known).map(function (k) { var d = s.price[k] - F[k].price; return '<div>' + B.pic(k + (F[k].tops ? ':strawberry' : ''), 40) + '<button type="button" data-price="' + k + '" data-by="-1" aria-label="Lower the price of ' + F[k].many + '"' + (s.price[k] <= low(k) ? ' disabled' : '') + '>&minus;</button><b>' + s.price[k] + '</b><button type="button" data-price="' + k + '" data-by="1" aria-label="Raise the price of ' + F[k].many + '"' + (d >= 1 ? ' disabled' : '') + '>+</button></div>'; }).join(''); }
    draw();
    over.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.price) { s.price[b.dataset.price] += Number(b.dataset.by); tone(SOUND.pop); save(); draw(); drawShelf(); return; }
      closed();
    };
  }

  // closed for 12 hours, with a real-life mission from Hoot
  async function closed() { paused = true; await JOB.mission(over, 'Baker', 'The bakery', s.day); paused = false; drawShelf(); nextGuest(); }

  // ----- taps -----
  shelf.addEventListener('click', async function (ev) {
    var b = ev.target.closest('[data-food]'); if (!b || !ready) return; var k = b.dataset.food, key = k;
    if (!s.stock[k]) { hint('No ' + F[k].many + ' left. Tap an oven to bake more!'); tone(SOUND.oops); ovensBox.classList.remove('is-look'); void ovensBox.offsetWidth; ovensBox.classList.add('is-look'); return; }
    if (put.length >= BOX_MAX) { hint('The box is full. Tap food in the box to put it back.'); return; }
    if (F[k].tops) { var t = await pick('Which cream?', Object.keys(B.TOPS).map(function (n) { return [n, B.pic(k + ':' + n, 66), n]; })); if (!t || !ready) return; key = k + ':' + t; }
    s.stock[k]--; put.push(key); tone(SOUND.pop); save(); drawShelf(); drawBox(true);
  });
  inBox.addEventListener('click', function (ev) { var b = ev.target.closest('[data-out]'); if (!b || !ready) return; var k = put.splice(Number(b.dataset.out), 1)[0].split(':')[0]; s.stock[k]++; tone(SOUND.pop); save(); drawShelf(); drawBox(); });
  give.addEventListener('click', giveBox);
  ovensBox.addEventListener('click', async function (ev) {
    var b = ev.target.closest('[data-oven]'); if (!b) return; var i = Number(b.dataset.oven), o = ovens[i];
    if (!o) {
      var k = await pick('What shall we bake?', B.RECIPES.slice(0, s.known).map(function (n) { return [n, B.pic(n + (F[n].tops ? ':none' : ''), 60), F[n].many + ' <small>(' + s.stock[n] + ' left)</small>']; }));
      if (k) { ovens[i] = { food: k, t: 0 }; tone(SOUND.pop); drawOvens(); hint('Take them out when they are golden!'); } return;
    }
    if (o.t < GOLD) { hint('Not ready yet. Wait until they are golden.'); return; }
    ovens[i] = null;
    if (o.t >= burnt()) { hint('Oh no, too hot! Those are burnt. Try again!'); tone(SOUND.oops); }
    else { var room = s.stock[o.food] + 3 <= STOCK_MAX; s.stock[o.food] = Math.min(STOCK_MAX, s.stock[o.food] + 3); if (!room) { hint('Your shelf is full! Sell some ' + F[o.food].many + ' first.'); tone(SOUND.pop); } else if (o.t < toasty()) { s.coins++; s.today++; top(); hint('Perfect! Golden ' + F[o.food].many + '. +1 coin!'); tone(SOUND.coins); } else { hint('A little dark, but still tasty!'); tone(SOUND.pop); } save(); drawShelf(); }
    drawOvens();
  });
  fit(); top(); drawShelf(); drawOvens(); if (JOB.waiting('Baker')) closed(); else if (s.served >= PER_DAY) endDay(); else nextGuest();
  return { state: s, order: function () { return order; }, isReady: function () { return ready; } };
}
