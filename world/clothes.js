// The clothes for Hoot's Design Studio. A "look" is { shape, fabric, color, pattern, extra }. The chin is at 0,0 and the feet are near 0,114.
var CLOTHES = (function () {
  var A = ART, K = '#7A6590', DARK = A.K, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, id = 0, NOSHOES = false;
  var M = 'stroke="' + K + '" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"', S = M.replace('"1.8"', '"2.6"'), CREAM = '#FFF8EA', GOLD = '#EFC766';
  function tone(hex, k) { return '#' + [1, 3, 5].map(function (i) { var v = parseInt(hex.substr(i, 2), 16); v = Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return ('0' + v.toString(16)).slice(-2); }).join(''); }
  // every color comes with a second color that looks good with it, for bows, sashes and shoes
  var COLORS = { coral: '#F2A79B', yellow: '#F9DC92', green: '#A8D0AE', teal: '#8FCBCB', blue: '#A9C5F0', purple: '#CDBAF0', white: '#FFFBF3', navy: '#7486C4' };
  var MATE = { coral: '#FFF0D6', yellow: '#EFA79C', green: '#FBE7C0', teal: '#FFE9C2', blue: '#FBDDD6', purple: '#FBE6BE', white: '#EFA79C', navy: '#F7DE9C' };
  // [name, what it is good for, first day]
  var FABRICS = { cotton: ['Cotton', 'light and cool', 1], rain: ['Rain cloth', 'keeps water out', 1], wool: ['Wool', 'very warm', 1], denim: ['Denim', 'very strong', 1], silk: ['Silk', 'soft and shiny', 2], fleece: ['Fleece', 'fluffy and cozy', 3] };
  var SHAPES = { shorts: ['Shirt and shorts', 1], dress: ['Dress', 1], coat: ['Coat', 1], overalls: ['Overalls', 1], pajamas: ['Pajamas', 3], gown: ['Ball gown', 5] };
  var PATTERNS = { plain: 'Plain', stripes: 'Stripes', dots: 'Dots', stars: 'Stars', flowers: 'Flowers', checks: 'Checks' };
  var EXTRAS = { none: 'Nothing', bow: 'Bow', rose: 'Rose', pearls: 'Pearls', scarf: 'Scarf', sparkle: 'Sparkles' };
  function print(kind, f, u) {
    var pale = f === COLORS.white, k = pale ? '#FBC3B4' : tone(f, .62), a = { stripes: [10, 10, r(1, 0, 3.4, 10, 0, k, '') + r(6.6, 0, 1, 10, 0, k, '')], dots: [12, 12, c(3, 3, 1.7, k, '') + c(9, 9, 1.7, k, '')], stars: [22, 22, at(6, 6, .46, p(A.star, k, '')) + at(17, 17, .46, p(A.star, k, ''))],
      flowers: [22, 22, [[6, 6], [17, 17]].map(function (q) { return ln('M' + (q[0] + 3) + ' ' + (q[1] + 3) + ' l3 2.4', pale ? '#A9CDB0' : tone(f, -.22), 2) + many(5, function (i) { var t = i * 1.257; return c((q[0] + 2.6 * Math.sin(t)).toFixed(1), (q[1] - 2.6 * Math.cos(t)).toFixed(1), 1.9, pale ? '#F9A996' : '#fff', ''); }) + c(q[0], q[1], 1.5, '#F2C25C', ''); }).join('')], checks: [16, 16, r(0, 0, 8, 16, 0, k, 'opacity=".55"') + r(0, 0, 16, 8, 0, k, 'opacity=".55"')] }[kind];
    return a ? '<pattern id="' + u + 'p" width="' + a[0] + '" height="' + a[1] + '" patternUnits="userSpaceOnUse">' + a[2] + '</pattern>' : '';
  }
  function weave(kind, f, u) {
    var d = tone(f, -.13), a = { rain: [30, 30, p('M8 5 C10.6 8.6 10.6 11 8 11 C5.4 11 5.4 8.6 8 5 Z M23 19 C25.6 22.6 25.6 25 23 25 C20.4 25 20.4 22.6 23 19 Z', '#E4F6FF', '')], wool: [9, 8, ln('M0 1.5 L4.5 5.5 L9 1.5', d, 1.5)], denim: [5, 5, ln('M0 5 L5 0', d, .8)], silk: [44, 44, p('M8 0 C19 14 -3 30 8 44 H17 C6 30 28 14 17 0 Z', 'rgba(255,255,255,.42)', '')], fleece: [12, 11, ln('M1 4 q2.4 -4 4.8 0 M7 9.5 q2.4 -4 4.8 0', d, 1.2)] }[kind];
    return a ? '<pattern id="' + u + 'w" width="' + a[0] + '" height="' + a[1] + '" patternUnits="userSpaceOnUse">' + a[2] + '</pattern>' : '';
  }
  function cloth(look) {
    var u = 'cl' + id++ + '_', n = 0, f = COLORS[look.color] || '#FBF3E6', pr = print(look.pattern, f, u), we = look.fabric === 'silk' || !pr || look.swatch ? weave(look.fabric, f, u) : '';
    // cut out a piece: the color, the print, a soft shadow on one side and light on the other, then the outline
    function cut(d, o) {
      o = o || {}; var k = o.f || f, own = k === f, q = u + 'c' + n++;
      return '<clipPath id="' + q + '">' + p(d, '#000', '') + '</clipPath>' + p(d, k, '') + (own && we ? p(d, 'url(#' + u + 'w)', '') : '') + (own && pr ? p(d, 'url(#' + u + 'p)', '') : '') + (o.folds ? '<g clip-path="url(#' + q + ')">' + o.folds + '</g>' : '') + p(d, 'none', o.s || S);
    }
    return { f: f, mate: MATE[look.color] || '#FFE3A3', dark: tone(f, -.17), light: tone(f, .55), fabric: look.fabric, defs: '<defs>' + pr + we + '</defs>', cut: cut };
  }
  function both(fn) { return fn(-1) + fn(1); }
  function X(d, s) { return d.replace(/X(-?[\d.]+)/g, function (m, v) { return +(s * v).toFixed(1); }); } // mirrors a path: X marks the numbers to flip
  var DIM = 'rgba(74,48,110,.13)', LIT = 'rgba(255,255,255,.34)';
  // a wavy hem from x0 to x1
  function wave(x0, x1, y, n, h, sag) { var o = '', w = (x1 - x0) / n; for (var i = 0; i < n; i++) { var t = (i + 1) / n, yy = y + (sag || 0) * 4 * t * (1 - t); o += ' Q' + (x0 + w * (i + .5)).toFixed(1) + ' ' + (yy + h).toFixed(1) + ' ' + (x0 + w * (i + 1)).toFixed(1) + ' ' + yy.toFixed(1); } return o; }
  function fluff(list, a) { return list.map(function (q) { return c(q[0], q[1], a + 1.3, K, ''); }).join('') + list.map(function (q) { return c(q[0], q[1], a, CREAM, ''); }).join('') + list.map(function (q) { return ln('M' + (q[0] - 2) + ' ' + (q[1] + 1) + ' q2 2 4 0', '#E9DCC6', 1.1); }).join(''); }
  function row(x0, x1, y, n, sag) { return Array.from({ length: n }, function (z, i) { var t = i / (n - 1); return [x0 + (x1 - x0) * t, y + (sag || 0) * 4 * t * (1 - t)]; }); }
  function bow(x, y, k, f) { return at(x, y, k, p('M-2 2 L-9 17 L-3.6 14.6 L-.6 18 L1 4 Z M2 2 L9 17 L3.6 14.6 L.6 18 L-1 4 Z', tone(f, -.1), M) + p('M0 0 C-7 -11 -18 -10 -18 -1 C-18 8 -7 8 0 0 Z M0 0 C7 -11 18 -10 18 -1 C18 8 7 8 0 0 Z', f, M) + ln('M-5 -1 C-9 -4 -12 -4 -14 -2 M5 -1 C9 -4 12 -4 14 -2', tone(f, -.22), 1.3) + r(-4, -4.6, 8, 9.2, 3.6, tone(f, .25), M)); }
  function rose(x, y, k) { var o = 'stroke="#A8485A" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"'; return at(x, y, k, p('M-9 5 C-17 2 -18 10 -14 13 C-8 13 -6 9 -9 5 Z M9 5 C17 2 18 10 14 13 C8 13 6 9 9 5 Z', '#7CC48F', M) + p('M0 -11 C6 -14 12 -9 11 -3 C15 1 12 9 6 10 C3 13 -3 13 -6 10 C-12 9 -15 1 -11 -3 C-12 -9 -6 -14 0 -11 Z', '#E58A86', o) + p('M-11 -3 C-8 3 -4 5 0 5 M11 -3 C11 4 5 9 -2 9', 'none', o) + p('M0 -8 C5 -9 8 -5 7 -1 C7 4 3 6 -1 5 C-6 5 -8 1 -7 -3 C-6 -6 -3 -8 0 -8 Z', '#F2B0AE', o) + p('M3 -3 C2 -6 -3 -5 -3 -1 C-3 2 2 2 3 0', 'none', o)); }
  // round collar with a soft edge
  function collar(f, edge) { return both(function (d) { return p(X('MX0 11 CX-5 21 X-22 22 X-25 11 CX-26 5 X-21 2 X-16 1 CX-12 8 X-6 11 X0 11 Z', d), f, S) + p(X('MX-3 14.4 CX-9 19 X-19 18.6 X-21.6 10', d), 'none', 'stroke="' + edge + '" stroke-width="1.8" stroke-linecap="round" stroke-dasharray=".1 3.6"'); }); }
  function shoes(kind, f) {
    if (NOSHOES) return '';
    return both(function (d) {
      var x = d * 14;
      if (kind === 'boots') return p('M' + (x - 9.6) + ' 90 H' + (x + 9.6) + ' V104 C' + (x + 9.6 + (d > 0 ? 6 : 0)) + ' 105 ' + (x + 10 + (d > 0 ? 6 : 0)) + ' 117 ' + (x + 8 + (d > 0 ? 6 : 0)) + ' 117 H' + (x - 8 - (d < 0 ? 6 : 0)) + ' C' + (x - 10 - (d < 0 ? 6 : 0)) + ' 117 ' + (x - 9.6 - (d < 0 ? 6 : 0)) + ' 105 ' + (x - 9.6) + ' 104 Z', f, S) + r(x - 11, 88, 22, 6, 3, tone(f, .5), M) + ln('M' + (x - 5) + ' 98 V105', 'rgba(255,255,255,.7)', 2.4);
      if (kind === 'warm') return p('M' + (x - 9.6) + ' 92 H' + (x + 9.6) + ' V104 C' + (x + 14) + ' 106 ' + (x + 14) + ' 117 ' + (x + 11) + ' 117 H' + (x - 11) + ' C' + (x - 14) + ' 117 ' + (x - 14) + ' 106 ' + (x - 9.6) + ' 104 Z', f, S) + fluff(row(x - 8, x + 8, 92, 4), 4);
      if (kind === 'slip') return e(x + d * 2, 111, 14, 7.6, f, S) + fluff(row(x + d * 2 - 8, x + d * 2 + 8, 106, 4), 3.8);
      if (kind === 'sport') return r(x - 7, 92, 14, 14, 2, '#fff', M) + ln('M' + (x - 6) + ' 96 H' + (x + 6), f, 2.4) + p('M' + (x - 9) + ' 103 C' + (x - 5) + ' 106 ' + (x + 5) + ' 106 ' + (x + 9) + ' 103 C' + (x + 15) + ' 106 ' + (x + 15) + ' 114 ' + (x + 14) + ' 116 H' + (x - 14) + ' C' + (x - 15) + ' 114 ' + (x - 15) + ' 106 ' + (x - 9) + ' 103 Z', f, S) + ln('M' + (x - 13) + ' 115 H' + (x + 13), '#fff', 3) + ln('M' + (x - 4) + ' 107.4 H' + (x + 4) + ' M' + (x - 4) + ' 110.6 H' + (x + 4), '#fff', 1.7) + ln('M' + (x - 14) + ' 117 H' + (x + 14), K, 2);
      return r(x - 6.6, 94, 13.2, 13, 2, '#fff', M) + p('M' + (x - 9) + ' 95' + wave(x - 9, x + 9, 95, 4, 5) + ' L' + (x + 7) + ' 91 H' + (x - 7) + ' Z', '#fff', M) + p('M' + (x - 13) + ' 110 C' + (x - 12) + ' 103 ' + (x - 6) + ' 105 ' + x + ' 108 C' + (x + 6) + ' 105 ' + (x + 12) + ' 103 ' + (x + 13) + ' 110 C' + (x + 14) + ' 118 ' + (x - 14) + ' 118 ' + (x - 13) + ' 110 Z', f, S) + c(x, 106.6, 2.3, '#fff', M);
    });
  }
  function puff(q, cuff) { return both(function (d) { return q.cut(X('MX15 4 CX27 -3 X42 5 X42 17 CX42 24 X36 27 X30 26 CX25 25 X21 21 X19 17 Z', d), { folds: ln(X('MX25 4 CX27 10 X28 16 X28 23 MX33 5 CX35 11 X35 17 X34 24', d), DIM, 2.4) }) + p(X('MX22 19 CX27 26 X36 29 X42 22 LX43.6 27 CX37 34 X26 32 X20.6 24 Z', d), cuff, M); }); }
  function arms(q, cuff, soft) { return both(function (d) { return q.cut(X('MX15 4 CX29 3 X37 20 X50 44 LX35 53 CX30 42 X26 34 X21 27 Z', d), { folds: p(X('MX17 5 CX27 8 X32 28 X38 51 LX35 53 CX30 42 X26 34 X21 27 Z', d), DIM, '') }) + (soft ? fluff([[d * 36.4, 51], [d * 42, 48.6], [d * 47.6, 45.4]], 4.6) : p(X('MX33 48 LX47.4 39.4 LX51.4 45 LX36.6 54.4 Z', d), cuff, M)); }); }

  var CUT = {
    dress: function (q) {
      var y = 88, sk = 'M-15 36 C-30 44 -48 64 -54 ' + y + wave(-54, 54, y, 8, 6, 6) + ' C48 64 30 44 15 36 Z', lace = q.f === COLORS.white ? '#FBE3DC' : '#FFFDF8';
      return shoes('', q.mate) + p('M-26 54 C-40 66 -49 80 -51 94' + wave(-51, 51, 94, 12, 5, 6) + ' C49 80 40 66 26 54 Z', '#FFFDF8', M) + q.cut(sk, { folds: p('M-8 36 C-18 54 -28 74 -31 104 H-19 C-16 76 -10 54 -4 36 Z M8 36 C18 54 28 74 31 104 H42 C38 72 26 50 13 36 Z', DIM, '') + p('M-14 40 C-30 54 -40 70 -45 92 L-38 94 C-33 72 -23 54 -11 40 Z M1 40 C3 58 4 78 2 100 H9 C11 78 8 56 4 40 Z', LIT, '') }) +
        p('M-50 76' + wave(-50, 50, 76, 8, 6, 6) + ' L52.6 83' + wave(52.6, -52.6, 83, 8, 5, 6) + ' Z', lace, 'stroke="' + tone(q.f, -.3) + '" stroke-width="1.2" stroke-linejoin="round"') + [[-37, 82.6], [-13, 86.4], [13, 86.4], [37, 82.6]].map(function (a) { return p('M' + (a[0] - 5.500) + ' ' + a[1] + ' q-4 -3 -6 1 q3 3 6 -1 M' + (a[0] + 5.500) + ' ' + a[1] + ' q4 -3 6 1 q-3 3 -6 -1', '#A9CDB0', 'stroke="#7FA98A" stroke-width=".9"') + rose(a[0], a[1], .4); }).join('') +
        puff(q, lace) + q.cut('M-16 3 C-22 12 -20 26 -15.500 38 C-6 42 6 42 15.500 38 C20 26 22 12 16 3 C9 11 -9 11 -16 3 Z', { folds: p('M10 0 C16 14 14 28 10 44 H24 V0 Z', DIM, '') }) + ln('M-6 20 L-4.600 37 M6 20 L4.600 37', tone(q.f, -.25), 1.1) + many(3, function (i) { return c(0, 22 + i * 5, 1.4, '#FFFDF8', 'stroke="' + tone(q.f, -.4) + '" stroke-width=".9"'); }) + collar(lace, q.f === COLORS.white ? '#EFA79C' : q.f) + p('M-17 34 C-7 39 7 39 17 34 L17.600 40.600 C7 45 -7 45 -17.600 40.600 Z', q.mate, M) + bow(0, 41, .74, q.mate);
    },
    coat: function (q) {
      var soft = q.fabric === 'wool' || q.fabric === 'fleece', wet = q.fabric === 'rain';
      return shoes(soft ? 'warm' : 'boots', soft ? tone('#C99566', .12) : q.mate) + (wet ? p('M-26 14 C-46 -2 -40 -20 -30 -22 H30 C40 -20 46 -2 26 14 Z', q.dark, S) : '') + q.cut('M-18 4 C-25 14 -23 28 -19 40 C-30 54 -38 72 -41 88 C-20 98 20 98 41 88 C38 72 30 54 19 40 C23 28 25 14 18 4 Z', { folds: p('M-10 42 C-17 58 -23 76 -25 98 H-14 C-13 76 -9 58 -6 42 Z M12 42 C20 56 26 74 28 98 H44 L40 70 L22 42 Z', DIM, '') + p('M-17 44 C-27 56 -33 72 -36 90 L-30 92 C-27 74 -21 58 -14 44 Z', LIT, '') }) +
        ln('M0 14 V94', K, 1.8) + (soft ? fluff(row(-39, 39, 87, 11, 6.6), 5.4) : ln('M-39 83 C-20 92 20 92 39 83', q.light, 2.8)) + arms(q, soft ? '' : q.light, soft) + r(-20, 37, 40, 7.6, 3, q.dark, M) + r(-5, 35.4, 10, 11, 2.6, GOLD, M) + [[-7, 24], [7, 24], [-7, 56], [7, 56], [-8, 70], [8, 70]].map(function (b) { return c(b[0], b[1], 2.8, GOLD, M); }).join('') + both(function (d) { return p(X('MX17 58 LX30 60 LX32 66 LX18 64 Z', d), q.light, M); }) +
        (soft ? fluff([[-23, 6], [-19, 12], [-12, 15], [-4, 16], [4, 16], [12, 15], [19, 12], [23, 6]], 5.6) : p('M0 13 C-6 25 -24 24 -27 12 C-27 5 -21 1 -16 0 C-12 8 -6 12 0 13 Z M0 13 C6 25 24 24 27 12 C27 5 21 1 16 0 C12 8 6 12 0 13 Z', q.light, S));
    },
    overalls: function (q) {
      var t = cloth({ color: 'white' }), leg = 'M-23 44 C-28 62 -31 82 -31 97 C-23 101 -11 101 -4 98 C-4 86 -2 76 0 68 C2 76 4 86 4 98 C11 101 23 101 31 97 C31 82 28 62 23 44 Z';
      return shoes('sport', q.mate) + t.cut('M-17 3 C-26 12 -26 36 -23 50 H23 C26 36 26 12 17 3 C9 11 -9 11 -17 3 Z') + both(function (d) { return t.cut(X('MX15 4 CX29 1 X39 12 X41 25 CX36 31 X29 31 X24 27 LX19 18 Z', d), { folds: ln(X('MX20 10 LX38 9 MX22 17 LX41 15.4 MX24 24 LX42 22', d), q.mate, 2.8) }) + p(X('MX23 25 CX28 31 X36 31 X41 24 LX42 28 CX37 35 X27 35 X22.4 29 Z', d), '#fff', M); }) +
        q.cut(leg, { folds: p('M12 44 C18 62 20 82 20 102 H34 L24 44 Z M-8 46 C-7 58 -9 72 -11 100 H-3 L0 68 L2 46 Z', DIM, '') + p('M-20 48 C-24 64 -27 80 -27 98 H-22 C-22 80 -19 64 -15 48 Z', LIT, '') }) + both(function (d) { return p(X('MX3.6 93 CX11 97 X23 97 X31.4 92 LX32 100 CX23 105 X11 105 X3.4 101 Z', d), q.light, M) + ln(X('MX23 50 CX22 58 X16 60 X12 58', d), GOLD, 1.8); }) +
        q.cut('M-14 20 C-7 23 7 23 14 20 L19 45 C7 49 -7 49 -19 45 Z') + ln('M-11.6 23.6 C-6 26 6 26 11.6 23.6', GOLD, 1.6) + ln('M-20 45 C-7 49.6 7 49.6 20 45', K, 2) + both(function (d) { return p(X('MX10 22 CX12 12 X12 8 X13 3 LX19 4 CX19 12 X17 18 X16 23 Z', d), q.f, M) + c(d * 13, 22.6, 3.4, GOLD, M); }) + p('M-7 29 H7 V37 C7 41 3 42.6 0 43.4 C-3 42.6 -7 41 -7 37 Z', q.light, M) + at(0, 32, .44, p(A.heart, '#E58A86', '')) + at(-18, 78, .42, many(5, function (i) { var a = i * 1.257; return c((8 * Math.sin(a)).toFixed(1), (-8 * Math.cos(a)).toFixed(1), 6.4, '#fff', M); }) + c(0, 0, 5, GOLD, M));
    },
    shorts: function (q) {
      return shoes('sport', q.mate) + q.cut('M-22 48 C-27 58 -32 68 -33 79 C-24 84 -11 84 -4 81 L0 67 L4 81 C11 84 24 84 33 79 C32 68 27 58 22 48 Z', { f: q.mate, folds: p('M10 48 C16 60 18 72 18 86 H36 L24 48 Z', DIM, '') }) + both(function (d) { return ln(X('MX23.4 53 CX27 61 X30 70 X31 78', d), '#fff', 2.8); }) + p('M-33 79 C-24 84 -11 84 -4 81 M33 79 C24 84 11 84 4 81', 'none', S) +
        both(function (d) { return q.cut(X('MX14 4 CX29 1 X39 13 X42 27 CX37 33 X29 33 X24 29 LX19 18 Z', d), { folds: p(X('MX15 4 LX26 34 LX18 22 Z', d), DIM, '') }) + p(X('MX23.4 26.4 CX28 32 X37 31 X42 24.6 LX43 29 CX38 37 X27 36.4 X22.6 30.6 Z', d), q.mate, M); }) +
        q.cut('M-17 3 C-26 12 -26 36 -24 53 C-8 57 8 57 24 53 C26 36 26 12 17 3 C9 11 -9 11 -17 3 Z', { folds: p('M12 2 C18 20 18 38 14 60 H30 V2 Z', DIM, '') + p('M-20 12 C-22 26 -21 40 -20 56 H-15 C-17 40 -17 26 -14 12 Z', LIT, '') }) + ln('M-22.6 49 C-8 53 8 53 22.6 49', q.mate, 2.8) + p('M0 13 C-5 22 -20 21 -23 10 C-23 5 -19 2 -16 1 C-12 8 -6 12 0 13 Z M0 13 C5 22 20 21 23 10 C23 5 19 2 16 1 C12 8 6 12 0 13 Z', q.mate, S) + ln('M0 14 V27', K, 1.6) + c(3.4, 20, 1.7, '#fff', M) + c(3.4, 26, 1.7, '#fff', M);
    },
    pajamas: function (q) {
      return shoes('slip', q.mate) + q.cut('M-23 50 C-28 66 -30 86 -30 101 C-22 105 -10 105 -4 102 L0 70 L4 102 C10 105 22 105 30 101 C30 86 28 66 23 50 Z', { folds: p('M12 50 C18 66 20 86 20 106 H34 L24 50 Z M-9 54 C-9 72 -11 88 -12 106 H-3 L0 70 L2 54 Z', DIM, '') }) + both(function (d) { return ln(X('MX4.6 97.6 CX11 100.6 X22 100.6 X29.4 97', d), '#fff', 3); }) + arms(q, '#fff') +
        q.cut('M-17 3 C-26 12 -27 38 -27 57 C-9 62 9 62 27 57 C27 38 26 12 17 3 C9 11 -9 11 -17 3 Z', { folds: p('M12 2 C18 22 19 42 16 64 H32 V2 Z', DIM, '') + p('M-20 14 C-23 28 -23 42 -23 60 H-18 C-19 42 -18 28 -15 14 Z', LIT, '') }) + ln('M-25.6 53.6 C-9 58.4 9 58.4 25.6 53.6 M1.6 22 V57', '#fff', 2.6) + p('M-16 1 C-22 4 -22 10 -19 14 L-10 17 L-9 21 L0 25 L9 21 L10 17 L19 14 C22 10 22 4 16 1 L0 22 Z', '#fff', M) + p('M-13 2 L0 20 L13 2 C8 9 -8 9 -13 2 Z', q.light, M) + many(3, function (i) { return c(-3.6, 31 + i * 8.6, 2.2, q.mate, M); }) + p('M9 32 H21 V42 C18 44.6 12 44.6 9 42 Z', q.light, M) + p('M16.6 34.4 C12.6 34.4 11.4 40.6 16.8 41 C14.4 39.4 14.4 36 16.6 34.4 Z', GOLD, 'stroke="' + K + '" stroke-width="1"');
    },
    gown: function (q) {
      var L = tone(q.f, .3), P = tone(q.f, .62), G = tone(q.f, -.24), o = 'stroke="' + G + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
      return q.cut('M-15 38 C-38 46 -62 78 -68 108' + wave(-68, 68, 108, 8, 8, 6) + ' C62 78 38 46 15 38 Z', { folds: p('M-46 60 C-56 78 -60 96 -60 120 H-48 C-46 96 -42 78 -34 58 Z M30 54 C42 76 46 96 46 124 H70 L60 76 Z M-14 90 C-15 102 -15 112 -14 124 H-4 V90 Z', DIM, '') }) +
        p('M-66 101' + wave(-66, 66, 101, 8, 8, 6) + ' L62 90' + wave(62, -62, 90, 8, 8, 6) + ' Z', P, o) + p('M-15 38 C-34 44 -52 64 -58 86 C-46 100 -30 92 -20 74 C-13 96 13 96 20 74 C30 92 46 100 58 86 C52 64 34 44 15 38 Z', L, S) + ln('M-52 82 C-42 90 -32 84 -24 70 M-46 72 C-38 79 -30 74 -22 62 M52 82 C42 90 32 84 24 70 M46 72 C38 79 30 74 22 62 M-14 74 C-8 84 8 84 14 74 M-12 64 C-7 72 7 72 12 64', G, 1.5) + p('M-15 38 C-28 42 -38 52 -42 62 C-34 71 -24 66 -18 54 C-11 68 11 68 18 54 C24 66 34 71 42 62 C38 52 28 42 15 38 Z', P, o) + ln('M-37 60 C-31 64 -24 58 -19 48 M37 60 C31 64 24 58 19 48 M-12 53 C-6 60 6 60 12 53', G, 1.4) + ln('M-40 50 C-48 58 -53 68 -56 78', '#fff', 2.4, .8) +
        [[-20, 74], [20, 74], [-57, 88], [57, 88]].map(function (a) { return p('M' + a[0] + ' ' + a[1] + ' l-5 13 l4.4 -2 l1.6 2.6 l1.6 -2.6 l4.4 2 l-5 -13', L, o) + rose(a[0], a[1], .56); }).join('') +
        (q.arm || '') + q.cut('M-16 9 C-22 18 -18 28 -15 38 L0 47 L15 38 C18 28 22 18 16 9 Z', { folds: p('M7 6 L6 48 H20 V6 Z', DIM, '') }) + ln('M-7 18 L-4 43 M7 18 L4 43', G, 1.4) + p('M-15 37 L0 46 L15 37', 'none', 'stroke="' + P + '" stroke-width="3" stroke-linejoin="round"') + p('M0 16 C-8 5 -20 2 -31 5 C-42 8 -42 22 -33 24 C-22 25 -10 21 0 24 C10 21 22 25 33 24 C42 22 42 8 31 5 C20 2 8 5 0 16 Z', P, S) + ln('M-37 13 C-27 9 -14 12 -5 19 M-34 19 C-25 16 -14 17 -6 21 M37 13 C27 9 14 12 5 19 M34 19 C25 16 14 17 6 21', G, 1.4) + rose(0, 20, .62);
    }
  };
  function extra(kind, shape) {
    if (kind === 'bow') return shape === 'gown' ? bow(0, 44, .9, '#E58A86') : bow(0, 13, .86, '#E58A86');
    if (kind === 'rose') return rose(shape === 'gown' ? -18 : -13, shape === 'gown' ? 10 : 18, .8);
    if (kind === 'pearls') return Array.from({ length: 11 }, function (z, i) { var t = (i - 5) / 5; return c((t * 20).toFixed(1), (15 - t * t * 11).toFixed(1), 2.8, '#fff', 'stroke="#8D80A8" stroke-width="1.2"') + c((t * 20 - .8).toFixed(1), (14.2 - t * t * 11).toFixed(1), .8, '#FFE9D6', ''); }).join('');
    if (kind === 'scarf') return p('M9 10 C14 20 12 32 15 43 L4 45 C3 34 3 22 1 12 Z', '#E58A86', S) + ln('M3.4 33 L13.6 31.4 M4 38.6 L14.4 37', '#FFE3A3', 2.4) + ln('M5 45 V50 M9.4 44.6 V49.6 M14 43.4 V48.4', K, 1.8) + p('M-24 0 C-12 11 12 11 24 0 C28 5 28 10 25 13 C12 22 -12 22 -25 13 C-28 10 -28 5 -24 0 Z', '#E58A86', S) + ln('M-17 7 L-19 15 M-6 10 L-6.6 18.4 M17 7 L19 15', '#FFE3A3', 2.4);
    if (kind === 'sparkle') return [[-13, 27, .5], [12, 33, .42], [-22, 62, .56], [8, 70, .5], [20, 76, .5], [-14, 82, .4]].slice(0, shape === 'shorts' || shape === 'pajamas' ? 5 : 6).map(function (q) { return at(q[0], q[1], q[2], p('M0 -13 C1.4 -4 4 -1.4 13 0 C4 1.4 1.4 4 0 13 C-1.4 4 -4 1.4 -13 0 C-4 -1.4 -1.4 -4 0 -13 Z', '#FFFBE0', 'stroke="#E0A23A" stroke-width="2"')); }).join('');
    return '';
  }
  function garment(look, arm) { var q = cloth(look); q.arm = arm; NOSHOES = !!look.bare; var o = q.defs + CUT[look.shape || 'shorts'](q) + extra(look.extra, look.shape); NOSHOES = false; return o.split(K).join({ yellow: '#A9803F', white: '#A58C7C' }[look.color] || (COLORS[look.color] ? tone(q.f, -.42) : '#A58C7C')); }
  // a whole customer: legs, paws, clothes and head
  function person(n, look) {
    var f = ANIMALS.fur[n], leg = both(function (d) { return ln('M' + d * 14 + ' 60 V106', DARK, 17) + ln('M' + d * 14 + ' 60 V106', f, 11.8); }), arm = both(function (d) { return ln('M' + d * 23 + ' 14 C' + d * 32 + ' 24 ' + d * 37 + ' 36 ' + d * 42 + ' 48', DARK, 15.4) + ln('M' + d * 23 + ' 14 C' + d * 32 + ' 24 ' + d * 37 + ' 36 ' + d * 42 + ' 48', f, 10.2) + c(d * 44, 53, 8.2, f, S.split(K).join(DARK)); });
    // the skirt of a big dress goes under the paws
    return leg + (look.shape === 'gown' ? garment(look, arm) : arm + garment(look)) + ANIMALS.draw(n, true);
  }
  function swatch(look) { var q = cloth({ fabric: look.fabric, pattern: look.pattern, color: look.color, swatch: 1 }); return q.defs + q.cut('M-25 -19 C-12 -25 10 -14 25 -20 V17 C10 24 -10 12 -25 19 Z', { s: M }); }
  return { COLORS: COLORS, FABRICS: FABRICS, SHAPES: SHAPES, PATTERNS: PATTERNS, EXTRAS: EXTRAS, tone: tone, garment: garment, person: person, swatch: swatch, extra: extra, bow: bow, rose: rose, M: M, S: S };
})();
