// The florist's drawings: 8 flowers, pots, bouquets, 7 customers and the flower shop. All our own drawing.
var FLORIST = (function () {
  var A = ART, K = A.K, T = A.T, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, many = A.many, ln = A.ln, mix = A.mix;
  var M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', GOLD = '#E3B95B';
  function f1(n) { return Math.round(n * 10) / 10; }
  function o(col, w) { return 'stroke="' + col + '" stroke-width="' + (w || 1.3) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function turn(a, art, x, y) { return '<g transform="rotate(' + f1(a) + (x === undefined ? '' : ' ' + x + ' ' + y) + ')">' + art + '</g>'; }
  function leaf(x, y, k, a, f) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + k + ')">' + p('M0 0 C-7 -6 -6 -16 0 -22 C6 -16 7 -6 0 0 Z', f || '#7DB98C', o('#4C8A62', 1.2)) + ln('M0 -2 V-17', '#4C8A62', .9) + '</g>'; }

  // ----- the flower heads: about 30 wide, the middle is 0,0 -----
  // color: what customers call it. needs: what it wants while it grows, w = water, s = sun
  var F = {
    rose: { name: 'rose', many: 'roses', color: 'red', price: 2, needs: 'www', head: function () {
      var d = '#A8485A';
      return [-58, 58, 180].map(function (a) { return turn(a, p('M0 -11 C-4 -14 -3 -18 0 -21 C3 -18 4 -14 0 -11 Z', '#8DBE98', o('#5C9470', 1))); }).join('') +
        many(5, function (i) { return turn(i * 72 + 36, p('M-3 -3 C-13 -7 -11 -17 0 -16.4 C11 -17 13 -7 3 -3 Z', i % 2 ? '#DE6C7A' : '#E57C87', o(d, 1.2))); }) +
        many(4, function (i) { return turn(i * 90 + 10, p('M-3 0 C-10 -4 -8 -11.4 0 -11 C8 -11.4 10 -4 3 0 Z', i % 2 ? '#EC919A' : '#F0A0A6', o(d, 1.1))); }) +
        c(0, 0, 5.6, '#F6B7B8', o(d, 1.1)) + p('M3.6 -2.4 C1 -5.4 -4.4 -3.4 -3.6 .8 C-3 4 2.4 3.8 2.6 .8 C2.6 -1 .4 -1.6 -.6 -.2', 'none', o(d, 1.2)) + p('M-9 -9.4 C-7.6 -11.6 -5.4 -12.8 -3 -13', 'none', o('#FBD0D0', 1.8)); } },
    tulip: { name: 'tulip', many: 'tulips', color: 'yellow', price: 1, needs: 'w', head: function () {
      var d = '#C8933B';
      return p('M-6 -14 C-2 -10 2 -10 6 -14 C10 -6 8 6 0 12 C-8 6 -10 -6 -6 -14 Z', '#F8CF72', o(d, 1.2)) + p('M-12 -12 C-5 -9 0 -2 0 13 C-10 14 -15 6 -14 -2 C-14 -6 -13 -9 -12 -12 Z', '#FFE6A3', o(d, 1.2)) + p('M12 -12 C5 -9 0 -2 0 13 C10 14 15 6 14 -2 C14 -6 13 -9 12 -12 Z', '#FFDF90', o(d, 1.2)) + p('M-10.6 -4 C-10.6 1 -9 5 -6.4 7.6', 'none', o('#FFF8DD', 2.2)) + ln('M7 0 C6.600 4 5 7 3 9', '#EDBE62', 1.2); } },
    daisy: { name: 'daisy', many: 'daisies', color: 'white', price: 1, needs: 'ws', head: function () {
      return many(12, function (i) { return turn(i * 30 + 6, p('M0 -4 C-4.4 -8 -4 -15 0 -16 C4 -15 4.4 -8 0 -4 Z', i % 2 ? '#fff' : '#FBF6EE', o('#BDB1CC', 1.1))); }) + c(0, 0, 5.8, '#FFD67A', o('#C99A45', 1.2)) + many(6, function (i) { return c(f1(3 * Math.cos(i * 1.05)), f1(3 * Math.sin(i * 1.05)), .8, '#E39A25', ''); }) + p('M-3 -2.6 q1 -1.4 2.6 -1.4', 'none', o('#FFF0B8', 1.4)); } },
    lavender: { name: 'lavender', many: 'lavenders', color: 'purple', price: 2, needs: 's', head: function () {
      return ln('M0 16 V-12', '#6FA57C', 2) + many(6, function (j) { var w = [3.4, 5.4, 6.4, 6.6, 6, 4.6][j], y = -13 + j * 4.7; return [-1, 1, 0].map(function (d) { return '<ellipse cx="' + f1(d * w * .74) + '" cy="' + f1(y + (d ? 0 : 1.8)) + '" rx="3.5" ry="3.1" fill="' + ['#DACBF7', '#BBA5E6', '#CAB7F0'][(j + d + 4) % 3] + '" ' + o('#8C76BE', 1) + '/>'; }).join(''); }) + e(0, -17.4, 2.5, 3, '#C9B2F4', o('#7A5CB8', 1)); } },
    sunflower: { name: 'sunflower', many: 'sunflowers', color: 'yellow', price: 2, needs: 'sws', head: function () {
      return many(16, function (i) { return turn(i * 22.5, e(0, -12.4, 3.4, 5.6, i % 2 ? '#FFE08C' : '#F9CB64', o('#C28F3C', 1))); }) + c(0, 0, 7.8, '#B07C58', o('#80573E', 1.2)) + many(10, function (i) { return c(f1(5.2 * Math.cos(i * .628)), f1(5.2 * Math.sin(i * .628)), 1, '#C98B55', ''); }) + many(5, function (i) { return c(f1(2.3 * Math.cos(i * 1.257)), f1(2.3 * Math.sin(i * 1.257)), .9, '#C98B55', ''); }); } },
    peony: { name: 'peony', many: 'peonies', color: 'pink', price: 3, needs: 'wsw', head: function () {
      var d = '#C9849A';
      return many(9, function (i) { var a = i * .698; return c(f1(10.4 * Math.cos(a)), f1(10.4 * Math.sin(a)), 5.7, '#F9B9C8', o(d, 1.2)); }) + many(7, function (i) { var a = i * .8976 + .3; return c(f1(6.2 * Math.cos(a)), f1(6.2 * Math.sin(a)), 5, '#FFD3DD', o(d, 1.1)); }) + many(5, function (i) { var a = i * 1.2566 + .2; return c(f1(2.9 * Math.cos(a)), f1(2.9 * Math.sin(a)), 3.4, '#FFEDF1', o(d, 1)); }) + c(0, 0, 2, '#FFD97A', o('#D9A23E', .9)); } },
    hydrangea: { name: 'hydrangea', many: 'hydrangeas', color: 'blue', price: 3, needs: 'ww', head: function () {
      return c(0, 0, 14.6, '#A9BEEC', o('#6F88BF', 1.2)) + [[0, 0], [-8.6, -4.6], [8.4, -5], [-7.6, 6.6], [7.8, 6.8], [0, -10], [0, 10.4], [-13, 1.4], [13, 1]].map(function (q, i) { return '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + (i * 27) + ')">' + many(4, function (j) { return turn(j * 90, e(0, -3, 2.5, 2.9, ['#CFDCFA', '#E3EBFF', '#C2CFF6'][i % 3], o('#7F97CC', .8))); }) + c(0, 0, 1.2, '#FFF3C4', '') + '</g>'; }).join(''); } },
    orchid: { name: 'orchid', many: 'orchids', color: 'purple', price: 3, needs: 'sww', head: function () {
      var d = '#9A5FA8';
      return [0, 130, 230].map(function (a) { return turn(a, p('M0 -1 C-6.4 -6 -5.4 -15 0 -17 C5.4 -15 6.4 -6 0 -1 Z', '#F4DDF7', o(d, 1.2))); }).join('') + [-1, 1].map(function (s) { return p('M0 0 C' + s * 4 + ' -10 ' + s * 15 + ' -11 ' + s * 16 + ' -4 C' + s * 17 + ' 4 ' + s * 8 + ' 6 0 0 Z', '#FBEDFC', o(d, 1.3)) + ln('M' + s * 4 + ' -1.6 L' + s * 11 + ' -4 M' + s * 4 + ' .4 L' + s * 11 + ' 0', '#D9A8E2', 1.1); }).join('') + p('M0 -2 C-6 1 -6 5 -3 7 C-3 10 3 10 3 7 C6 5 6 1 0 -2 Z', '#C06FCB', o('#7F4590', 1.2)) + c(0, 1, 1.7, '#FFD75E', ''); } }
  };
  var ORDER = ['rose', 'tulip', 'daisy', 'lavender', 'sunflower', 'peony', 'hydrangea', 'orchid']; // a new one opens every day
  // [front, back, line]
  var RIBBONS = { gold: ['#F3D58C', '#D9AE55', '#A67C2E'], red: ['#D9717F', '#B8505F', '#8C3646'], blue: ['#A9C3EC', '#7E9FD3', '#54739F'], lilac: ['#D2C2F1', '#AB94DC', '#7C66AE'] };
  var PAPERS = { cream: ['#FFF7EA', '#F4E3CB', '#B99C78'], pink: ['#FBDDDD', '#F2C0C3', '#B97F88'], green: ['#DCEBD6', '#BAD5B6', '#779A78'], blue: ['#DCE8F8', '#BCD0EC', '#7990B5'] };

  function wrapSvg(v, w, art, cls) { return '<svg class="fl-pic ' + (cls || '') + '" viewBox="' + v + '" width="' + w + '" aria-hidden="true">' + art + '</svg>'; }
  function pic(k, w) { return wrapSvg('-20 -20 40 40', w, F[k].head()); }
  function stem(x0, y0, x1, y1) { return p('M' + f1(x0) + ' ' + f1(y0) + ' Q' + f1(x0 * .5 + x1 * .5) + ' ' + f1(y0 * .4 + y1 * .6) + ' ' + f1(x1) + ' ' + f1(y1), 'none', o('#5E9F70', 2.6)); }
  function bow(x, y, k, q) { var l = o(q[2], 1.5); return at(x, y, k, // a soft satin bow with long tails
    p('M-2 2 C-6 12 -14 18 -13 33 L-8 29 L-4 34 C-5 22 1 14 2 4 Z M2 2 C5 11 12 15 13 28 L8 25.500 L4 30 C4 20 -1 14 -2 4 Z', q[0], l) +
    p('M-3 -3 C-12 -15 -29 -13 -27 -1 C-26 9 -11 8 -3 3 Z M3 -3 C12 -15 29 -13 27 -1 C26 9 11 8 3 3 Z', q[0], l) + p('M-3 -1 C-10 -7 -19 -7 -21 -2 C-18 3 -10 3 -3 1 Z M3 -1 C10 -7 19 -7 21 -2 C18 3 10 3 3 1 Z', q[1], '') +
    p('M-22 -7 C-19 -10 -15 -10 -12 -8 M13 -9 C17 -11 21 -9 23 -6', 'none', o('rgba(255,255,255,.8)', 1.8)) + p('M-4.6 -4 C-2 -5.600 2 -5.600 4.6 -4 C5.600 -1 5.600 2 4.6 4.400 C2 5.600 -2 5.600 -4.6 4.400 C-5.600 2 -5.600 -1 -4.6 -4 Z', q[0], l)); }
  function ribbonPic(k, w) { return wrapSvg('-30 -16 60 52', w, bow(0, 0, 1, RIBBONS[k])); }
  function paperPic(k, w) { var q = PAPERS[k], l = o(q[2], 1.4); return wrapSvg('-24 -22 48 44', w, p('M-20 -9 Q-20 -16 -14 -15 Q-10 -21 -5 -17 Q0 -22 5 -17 Q10 -21 14 -15 Q20 -16 20 -9 L5 19 H-5 Z', q[1], l) + p('M-20 -8 Q-14 -10 -11 -5 Q-6 -6 -3 0 Q2 0 4 5 L5 19 H-5 Z', q[0], l) + p('M20 -8 Q14 -10 11 -5 Q6 -6 3 0 Q-2 2 -3 8 L-5 19 H5 Z', q[0], l)); }

  // where each flower sits: a soft dome, the back rows first
  var SHAPES = { 1: [1], 2: [2], 3: [1, 2], 4: [2, 2], 5: [2, 3], 6: [3, 3], 7: [2, 3, 2], 8: [3, 3, 2], 9: [2, 4, 3], 10: [3, 4, 3] };
  function places(n) { var rows = SHAPES[n] || [], out = []; rows.forEach(function (m, i) { var gap = m > 3 ? 21 : 23; for (var j = 0; j < m; j++) { var x = (j - (m - 1) / 2) * gap; out.push([x, -(rows.length - 1 - i) * 19 + Math.abs(x) * .17]); } }); return out; }
  function greens(n) { var w = n > 6 ? 1.25 : n > 3 ? 1.05 : .85; return [-76, -50, -24, 24, 50, 76].map(function (a, i) { return leaf(f1(Math.sin(a / 57.3) * 14 * w), f1(6 - (1 - Math.abs(a) / 90) * 26 * w), f1(1.15 * w), a, i % 2 ? '#8FC79A' : '#6FAF80'); }).join(''); }
  // the flowers in a glass vase. 0,0 is the rim, it stands 46 lower
  function vase(list) {
    var at0 = places(list.length);
    return (list.length ? greens(list.length) : '') + at0.map(function (q) { return stem(q[0], q[1] - 10, q[0] * .16, 34); }).join('') + p('M-19 0 C-15 12 -23 22 -21 36 C-20 45 20 45 21 36 C23 22 15 12 19 0 Z', 'rgba(214,238,250,.55)', M) + p('M-19.6 20 C-10 17 10 23 19.6 20 C21 26 21.6 32 21 36 C20 44 -20 44 -21 36 C-21.6 32 -21 26 -19.6 20 Z', 'rgba(140,200,235,.5)', '') + ln('M-14 8 C-13 14 -16 20 -16.4 28', '#fff', 3) + e(0, 0, 19, 3.6, 'rgba(255,255,255,.55)', M);
  }
  function heads(list, kx) { return places(list.length).map(function (q, i) { return '<g data-head="' + i + '" class="fl-head" transform="translate(' + f1(q[0] * (kx || 1)) + ' ' + f1(q[1] - 12) + ')">' + F[list[i]].head() + '</g>'; }).join(''); }
  // little white filler flowers and a soft green sprig, both grow up from 0,0
  function breath(x, y, a, k) { return at(x, y, k || 1, turn(a, ln('M0 0 C-1 -8 0 -14 -5 -21 M-1 -9 C2 -14 5 -16 6 -22 M0 -5 C1 -14 0 -20 0 -27', '#9CC3A2', 1.2) + [[-5, -22], [6, -23], [0, -28], [-2, -16], [4, -17]].map(function (q, i) { return c(q[0], q[1], i > 2 ? 2 : 2.6, '#fff', o('#C9BBD6', .9)) + c(q[0], q[1], .8, '#FFE08A', ''); }).join(''))); }
  function sprig(x, y, a, k) { return at(x, y, k || 1, turn(a, ln('M0 0 C2 -10 0 -20 1 -30', '#7FA98A', 1.6) + [[-5, -8, -40], [6, -12, 40], [-5, -17, -36], [6, -21, 36], [-3.6, -26, -26], [1, -32, 0]].map(function (q, i) { return turn(q[2], e(q[0], q[1], 3.8, 5, i % 2 ? '#C3DCC4' : '#A9CDB0', o('#7FA98A', 1)), q[0], q[1]); }).join(''))); }
  // a wavy paper edge through these points
  function frill(pts, up) { return pts.map(function (q, i) { if (!i) return 'L' + f1(q[0]) + ' ' + f1(q[1]); var b = pts[i - 1], dx = q[0] - b[0], dy = q[1] - b[1], n = Math.sqrt(dx * dx + dy * dy) || 1; return 'Q' + f1((q[0] + b[0]) / 2 + dy / n * up) + ' ' + f1((q[1] + b[1]) / 2 - dx / n * up) + ' ' + f1(q[0]) + ' ' + f1(q[1]); }).join(' '); }
  // the wrapped bouquet, tied at 0,46: ruffled paper, thin tissue, greens, the flowers, then the front folds and a satin bow
  function bouquet(list, paper, ribbon) {
    var q = PAPERS[paper] || ['#FFFFFF', '#F1EDF6', '#A79CC4'], l = o(q[2], 1.6), spots = places(list.length), side = 18, high = 0;
    spots.forEach(function (s) { side = Math.max(side, Math.abs(s[0]) + 15); high = Math.min(high, s[1] - 26); });
    function fan(w, h, n) { return many2(n, function (i) { var a = Math.PI * (1.03 - 1.06 * i / (n - 1)); return [Math.cos(a) * w, -4 - Math.sin(a) * h]; }); }
    function many2(n, f) { var out = []; for (var i = 0; i < n; i++) out.push(f(i)); return out; }
    var w = side + 15, h = -high + 5, n = list.length > 6 ? 10 : list.length > 3 ? 9 : 8, fill = side * .8, g = '';
    [[-62, 1], [-34, 0], [-12, 1], [14, 0], [36, 1], [62, 0]].forEach(function (s) { var x = Math.sin(s[0] / 57.3) * fill, y = -8 + (1 - Math.cos(s[0] / 57.3)) * 14 + high * .34 * Math.cos(s[0] / 57.3); g += s[1] ? sprig(f1(x), f1(y), s[0] * .8, .92) : breath(f1(x), f1(y), s[0] * .8, 1.05); });
    // front fold: one side. s = -1 left, 1 right
    function fold(s, y1) { var top = [[s * w * .98, -2], [s * w * .72, 6], [s * w * .44, 11], [s * w * .16, 15], [-s * 5, y1]]; if (s < 0) return p('M-8 46 ' + frill(top, 3.4) + ' L7 46 Z', q[0], l); return p('M8 46 ' + frill(top, -3.4) + ' L-7 46 Z', q[0], l); }
    return p('M-7 46 ' + frill(fan(w, h, n), 5.4) + ' L7 46 Z', q[1], l) + p('M-6 44 ' + frill(fan(w - 6, h - 6, n + 1), 4.4) + ' L6 44 Z', '#FFFDF8', o('#DCD0C4', 1)) +
      g + greens(list.length) + heads(list) +
      p('M-6 45 ' + frill([[-17, 65], [-9, 69], [0, 66], [9, 69], [17, 65]], -2.4) + ' L6 45 Z', q[1], l) + ln('M-3 50 L-7 64 M3 50 L7 64', q[2], .9) +
      fold(-1, 20) + fold(1, 23) + ln('M' + f1(w * .66) + ' 12 C' + f1(w * .44) + ' 24 14 34 6 43 M' + f1(-w * .66) + ' 12 C' + f1(-w * .44) + ' 24 -14 34 -6 43 M' + f1(w * .3) + ' 19 C12 28 7 36 4 43', q[1], 1.7) + ln('M' + f1(-w * .84) + ' 6 C' + f1(-w * .6) + ' 14 ' + f1(-w * .4) + ' 24 -20 32', 'rgba(255,255,255,.85)', 2) +
      (ribbon ? bow(0, 46, .92, RIBBONS[ribbon]) : p('M-8 43 H8 V48 H-8 Z', '#FFFDF8', l));
  }

  // ----- pots: grown goes from 0 (just soil) to 3 (open). 72 wide, 104 tall, the soil is at 0,0 -----
  var POTS = ['#F2BDB2', '#B9D0EE', '#F6DFA2', '#CFC0EC'];
  function pot(i, k, grown, sad) {
    var plant = '', g = '#6FAF80';
    if (k) {
      if (grown < 1) plant = e(-6, -1, 3, 2, '#E8C48E', T) + e(5, 0, 3, 2, '#E8C48E', T);
      else if (grown < 2) plant = ln('M0 0 V-13', '#5E9F70', 3) + leaf(0, -9, .72, -52, '#8FC79A') + leaf(0, -9, .72, 52);
      else if (grown < 3) plant = [[-10, -26, -14], [0, -34, 0], [10, -26, 14]].map(function (q) { return stem(q[0], q[1], q[0] * .3, 0) + '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')">' + p('M0 5 C-7 2 -5 -7 0 -11 C5 -7 7 2 0 5 Z', { red: '#F98D86', yellow: '#FFD75E', white: '#fff', purple: '#C9B2F4', pink: '#FFD3DD', blue: '#B9D4FA' }[F[k].color], T) + p('M-5 1 C-4 7 4 7 5 1 L0 4 Z', g, T) + '</g>'; }).join('') + leaf(-2, -5, .85, -62, '#8FC79A') + leaf(2, -5, .85, 62);
      else plant = (sad ? [[-22, -20, -58], [21, -22, 58], [2, -34, 24]] : [[-17, -33, -8], [17, -33, 8], [0, -50, 0]]).map(function (q) { return stem(q[0], q[1] + 4, q[0] * .2, 0) + '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ') scale(' + (sad ? .86 : 1) + ')">' + F[k].head() + '</g>'; }).join('') + leaf(-3, -4, .9, -66, '#8FC79A') + leaf(3, -4, .9, 66);
    }
    return e(0, 32, 21, 3.4, 'rgba(47,95,80,.18)', '') + '<g class="fl-plant' + (sad ? ' is-sad' : '') + '">' + plant + '</g>' + p('M-18 5 H18 L13 31 H-13 Z', POTS[i], M) + r(-21, -1, 42, 8, 3, POTS[i], M) + e(0, .4, 15, 1.6, '#8A5B42', '') + ln('M-11 12 L-9 24', 'rgba(255,255,255,.65)', 3);
  }
  var drop = p('M0 -11 C-9 1 -8 9 0 9 C8 9 9 1 0 -11 Z', '#7CC0F0', M) + p('M-3.6 1 C-4 4 -2.6 5.6 -1 6', 'none', o('#fff', 2));
  var shine = many(8, function (i) { return turn(i * 45, ln('M0 -8.6 V-11.6', '#EFA51F', 2.6)); }) + c(0, 0, 6.2, '#FFD23F', M);
  var can = p('M10 1 L22 -9 L25 -5 L12 11 Z', '#8FD0B1', M) + p('M20 -13 L29 -5', 'none', 'stroke="' + K + '" stroke-width="3.6" stroke-linecap="round"') + p('M-12 -4 C-24 -8 -26 12 -12 11', 'none', 'stroke="' + K + '" stroke-width="6.4"') + p('M-12 -4 C-24 -8 -26 12 -12 11', 'none', 'stroke="#8FD0B1" stroke-width="2.8"') + p('M-13 -8 H12 L14 15 H-15 Z', '#8FD0B1', M) + p('M-11 -8 C-9 -16 8 -16 10 -8', 'none', M) + ln('M-9 -2 L-10 8', '#fff', 3);

  // a pail full of one flower, for the shop's shelf
  function pail(k, n) {
    var spots = [[-13, -10], [13, -10], [0, -20], [0, -4]].slice(0, n > 3 ? 4 : n);
    if (n === 1) spots = [[0, -10]]; if (n === 2) spots = [[-9, -10], [9, -10]]; if (n === 3) spots = [[-12, -8], [12, -8], [0, -17]];
    return e(0, 34, 19, 3, 'rgba(47,95,80,.18)', '') + (n ? [-68, -36, 36, 68].map(function (a, i) { return leaf(f1(a / 6), 4, 1.02, a, i % 2 ? '#8FC79A' : '#6FAF80'); }).join('') : '') + spots.map(function (q) { return at(q[0], q[1], .92, F[k].head()); }).join('') + p('M-17 7 C-16 18 -15 27 -11.6 33 H11.6 C15 27 16 18 17 7 Z', '#FFF8EC', M) + p('M-16 15.5 C-6 18.500 6 18.500 16 15.5 L15 21 C6 24 -6 24 -15 21 Z', '#D2C2F1', o('#9C87C9', 1.1)) + p('M-18.6 4.500 C-8 8 8 8 18.6 4.500 V9 C8 12.500 -8 12.500 -18.6 9 Z', '#FFFDF8', M) + ln('M-11.500 25 L-9.6 30', '#fff', 2.4);
  }

  // ----- the customers. Only the top half shows. The chin is at 0,0 -----
  var GUESTS = [
    { name: 'Dog', f: '#F3DDBE', in: '#B97F56', wear: '#8FB4F5' }, { name: 'Koala', f: '#B9C2D2', in: '#F6DDE2', wear: '#FFD25E' }, { name: 'Deer', f: '#DDA36C', in: '#FFF0DC', wear: '#8CC892' }, { name: 'Lion', f: '#FBCB6B', in: '#E0894A', wear: '#7FD6CF' },
    { name: 'Penguin', f: '#5C6C94', in: '#fff', wear: '#F58E78' }, { name: 'Hedgehog', f: '#F9E0BF', in: '#A9795A', wear: '#C3A2FA' }, { name: 'Raccoon', f: '#C9CCDA', in: '#646079', wear: '#F6C75E' }
  ];
  function guest(n) {
    var g = GUESTS[n], S = 'stroke="' + K + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', k = g.name, HEAD = 'M0 -72 C24 -72 41 -56 41 -36 C41 -12 22 2 0 2 C-22 2 -41 -12 -41 -36 C-41 -56 -24 -72 0 -72 Z';
    var back = k === 'Lion' ? many(14, function (i) { var a = i * .4488; return c(f1(40 * Math.cos(a)), f1(-35 + 38 * Math.sin(a)), 13, g.in, S); }) + c(0, -35, 41, g.in, '') : k === 'Hedgehog' ? p('M-40 -8 L-54 -14 L-45 -24 L-60 -32 L-47 -40 L-58 -54 L-42 -55 L-46 -72 L-30 -68 L-28 -84 L-14 -76 L-4 -90 L6 -77 L20 -87 L25 -72 L42 -76 L40 -60 L57 -57 L47 -43 L61 -34 L46 -26 L55 -14 L40 -8 Z', g.in, S) : k === 'Deer' ? [-1, 1].map(function (d) { return ln('M' + d * 14 + ' -66 C' + d * 16 + ' -82 ' + d * 24 + ' -86 ' + d * 26 + ' -98 M' + d * 19 + ' -82 L' + d * 9 + ' -92', K, 7.4) + ln('M' + d * 14 + ' -66 C' + d * 16 + ' -82 ' + d * 24 + ' -86 ' + d * 26 + ' -98 M' + d * 19 + ' -82 L' + d * 9 + ' -92', '#C98F5A', 3.4) + turn(d * 62, e(d * 34, -60, 8, 17, g.f, S) + e(d * 34, -60, 3.6, 10, g.in, ''), d * 34, -56); }).join('') : '';
    var ears = k === 'Koala' ? [-1, 1].map(function (d) { return c(d * 34, -58, 19, g.f, S) + c(d * 34, -57, 11, g.in, ''); }).join('') : k === 'Lion' || k === 'Hedgehog' ? c(-28, -64, 10, g.f, S) + c(28, -64, 10, g.f, S) : k === 'Raccoon' ? p('M-36 -46 L-35 -80 L-10 -68 Z M36 -46 L35 -80 L10 -68 Z', g.f, S) + p('M-31 -57 L-30.6 -71 L-19 -65 Z M31 -57 L30.6 -71 L19 -65 Z', g.in, '') : '';
    var face = k === 'Penguin' ? p('M0 -46 C-10 -62 -34 -54 -33 -34 C-32 -12 -16 -3 0 -3 C16 -3 32 -12 33 -34 C34 -54 10 -62 0 -46 Z', '#fff', '') : k === 'Raccoon' ? p('M-40 -34 C-34 -50 -16 -48 -5 -36 C-8 -26 -28 -22 -38 -24 Z M40 -34 C34 -50 16 -48 5 -36 C8 -26 28 -22 38 -24 Z', g.in, '') + e(0, -15, 16, 12, '#fff', '') + ln('M0 -68 V-50', g.in, 6) : k === 'Dog' ? p('M8 -71 C30 -68 40 -54 40 -38 C34 -26 16 -26 9 -38 C5 -48 4 -60 8 -71 Z', '#DDB083', '') + e(0, -15, 16, 12, '#fff', '') : k === 'Koala' ? '' : e(0, -15, 16, 12, '#FFF4E4', '') + (k === 'Deer' ? [[-18, -58], [-8, -64], [8, -64], [18, -58]].map(function (q) { return e(q[0], q[1], 2.4, 1.8, '#FFF0DC', ''); }).join('') : '');
    var white = k === 'Raccoon', eyes = [-14, 14].map(function (x) { return c(x, -36, white ? 6 : 5.2, white ? '#fff' : K, '') + (white ? c(x, -35.6, 3.8, K, '') : '') + c(x - 1.8, -38, 1.8, '#fff', ''); }).join('');
    var nose = k === 'Koala' ? p('M0 -34 C6 -34 8 -26 7 -20 C5 -15 -5 -15 -7 -20 C-8 -26 -6 -34 0 -34 Z', K, '') + ln('M-3 -29 q1 -2 3 -2', '#8E84A6', 1.8) : k === 'Penguin' ? p('M-9 -25 C-4 -31 4 -31 9 -25 C5 -18 -5 -18 -9 -25 Z', '#F9A84B', M) : e(0, -23, 5.4, 4, k === 'Lion' ? '#8A5230' : K, '');
    var my = k === 'Koala' ? 4 : k === 'Penguin' ? 3 : 0, mouth = '<g class="fl-smile" transform="translate(0 ' + my + ')">' + p((k === 'Koala' || k === 'Penguin' ? '' : 'M0 -19 V-15 ') + 'M-8 -15 Q-4 -9 0 -15 Q4 -9 8 -15', 'none', 'stroke="' + K + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"') + '</g><g class="fl-open" transform="translate(0 ' + my + ')">' + p('M-8 -17 H8 C8 -5 -8 -5 -8 -17 Z', '#9A4A55', M) + p('M-4 -9.6 Q0 -13 4 -9.6 Q0 -6 -4 -9.6 Z', '#F58E98', '') + '</g>';
    var extra = { // something nice to wear
      Dog: [-1, 1].map(function (d) { return p('M' + d * 26 + ' -66 C' + d * 44 + ' -68 ' + d * 54 + ' -48 ' + d * 50 + ' -30 C' + d * 47 + ' -20 ' + d * 36 + ' -24 ' + d * 35 + ' -36 C' + d * 34 + ' -48 ' + d * 30 + ' -56 ' + d * 26 + ' -66 Z', g.in, S); }).join('') + p('M-20 -1 C-10 9 10 9 20 -1 L22 8 C10 17 -10 17 -22 8 Z', '#EE7C66', S) + p('M-8 12 L0 28 L10 12 Z', '#EE7C66', S),
      Koala: at(-27, -72, .62, F.daisy.head()) + at(-10, -80, .62, F.daisy.head()) + at(8, -80, .62, F.daisy.head()) + at(25, -73, .62, F.daisy.head()),
      Deer: p('M-20 -1 C-10 9 10 9 20 -1 L23 9 C10 19 -10 19 -23 9 Z', '#FFF4E2', S) + p('M8 13 L6 42 L18 40 L18 11 Z', '#FFF4E2', S) + ln('M7.4 34 L17.8 32', '#8CC892', 3),
      Lion: p('M0 10 L-15 2 V19 Z M0 10 L15 2 V19 Z', '#C3A2FA', M) + c(0, 10, 4, '#F6D98C', M),
      Penguin: p('M-33 -58 C-34 -92 34 -92 33 -58 C14 -68 -14 -68 -33 -58 Z', '#FFD25E', S) + p('M-35 -55 C-16 -68 16 -68 35 -55 V-64 C16 -76 -16 -76 -35 -64 Z', '#FFF4E2', S) + c(0, -86, 7, '#FFF4E2', S),
      Hedgehog: ln('M-9 -36 h-10 M9 -36 h10', K, 0) + c(-14, -36, 11, 'rgba(255,255,255,.35)', 'stroke="#C98A20" stroke-width="2.6"') + c(14, -36, 11, 'rgba(255,255,255,.35)', 'stroke="#C98A20" stroke-width="2.6"') + ln('M-3 -38 q3 -2 6 0', '#C98A20', 2.6),
      Raccoon: e(0, -70, 42, 7.4, '#F6D98C', S) + p('M-24 -71 C-24 -100 24 -100 24 -71 C10 -66 -10 -66 -24 -71 Z', '#FBE6AE', S) + p('M-24 -73 C-10 -68 10 -68 24 -73 V-80 C10 -75 -10 -75 -24 -80 Z', '#8CC892', M)
    }[k];
    return p('M-34 60 C-40 24 -26 4 -16 2 C-10 14 10 14 16 2 C26 4 40 24 34 60 Z', g.wear, S) + ln('M-15 4 C-9 14 9 14 15 4', '#fff', 3) + c(0, 34, 2.4, '#fff', T) + p('M-30 58 C-34 34 -30 16 -22 8 L-17 12 C-24 26 -25 42 -23 58 Z', 'rgba(255,255,255,.28)', '') +
      back + ears + p(HEAD, g.f, S) + (k === 'Lion' ? p('M-12 -71 C-8 -60 -4 -64 0 -56 C4 -64 8 -60 12 -71 Z', g.in, M) : '') + '<g>' + face + '</g>' + (k === 'Dog' || k === 'Penguin' ? p(HEAD, 'none', S) : '') + eyes + nose + mouth + e(-27, -21, 6, 4, 'rgba(245,130,140,.4)', '') + e(27, -21, 6, 4, 'rgba(245,130,140,.4)', '') + extra;
  }

  // ----- the flower shop: 640 wide, the counter is at 200. A phone sees the middle 396 -----
  var ROSES = [['#F9B4BC', '#CF6F80', '#FFD9DC'], ['#FFF1DC', '#D3A978', '#FFFBF2'], ['#FA9E88', '#C75F4C', '#FFC8B8']];
  function bloom(x, y, k, q) { return at(x, y, k, many(7, function (i) { var a = i * .8976 + .3; return c(f1(6 * Math.cos(a)), f1(6 * Math.sin(a)), 4.7, q[0], o(q[1], 1.1)); }) + many(5, function (i) { var a = i * 1.2566; return c(f1(3 * Math.cos(a)), f1(3 * Math.sin(a)), 3.7, q[2], o(q[1], .9)); }) + c(0, 0, 2.7, q[0], o(q[1], .9))); }
  function wisteria(x, y, n, k) { return ln('M' + x + ' ' + (y - 12) + ' V' + (y + n * 3 * k), '#6BA77C', 1.6) + many(n, function (j) { var w = (1 - j / n) * 8 * k; return [-1, 0, 1].map(function (d) { return e(f1(x + d * w * .8 + (mix(j, x) - .5) * 1.8), f1(y + j * 4.4 * k + (d ? 0 : 1.8)), 3.3 * k, 2.8 * k, ['#CDB9F2', '#B79CEB', '#E3D6FA'][(j + d + 3) % 3], ''); }).join(''); }) + leaf(x + 4, y, .55, 118) + leaf(x - 4, y, .55, -118, '#8FC79A'); }
  function bush(x, y, k, q) { return at(x, y, k, e(0, -6, 17, 11, '#8CC892', '') + e(-9, -3, 9, 7, '#7DBD86', '') + e(9, -4, 10, 8, '#9DD3A0', '') + many(9, function (i) { return c(f1(-14 + mix(i, x) * 28), f1(-13 + mix(i, y) * 13), 2.4, q[i % 2 ? 0 : 2], ''); })); }
  var LINE = '#94796F';
  function soft(s) { return s.split(K).join(LINE); } // the shop has soft brown lines, Hoot and the customers keep the dark one
  function china(x, y, k, f) { return at(x, y, k, p('M-16 0 C-17 9 -13 18 -10 20 H10 C13 18 17 9 16 0 Z', '#FFFDF6', M) + p('M-16 6 C-6 9 6 9 16 6 L14.600 12 C6 15 -6 15 -14.600 12 Z', f, '') + r(-18.500, -3, 37, 5.600, 2.6, '#FFFDF6', M)); }
  function shop() {
    return soft(A.grad('fs1', '#FFF9EE', '#FBEEDF') + r(-110, -120, 660, 400, 0, 'url(#fs1)', '') + many(119, function (i) { var m = i % 7, x = -96 + Math.floor(i / 7) * 40 + m % 2 * 20, y = -88 + m * 33; return ln('M' + x + ' ' + (y + 8) + ' q1 -5 0 -9 M' + x + ' ' + (y + 5) + ' l-4 -2.500 M' + x + ' ' + (y + 5) + ' l4 -2.500', '#CFE0C8', 1.4) + c(x, y - 3, 2.8, '#F6CDC6', '') + c(x, y - 3, 1.1, '#FFF6E0', ''); }) + r(-110, 146, 660, 80, 0, '#C9DABF', '') + r(-110, 142, 660, 6, 2, '#FFFBF2', T) + [[-92, 88], [208, 104], [326, 96]].map(function (q) { return r(q[0], 156, q[1], 40, 4, '#D7E5CE', 'stroke="#AFC6A4" stroke-width="1.8"'); }).join('')) + soft(
      // garden doors
      p('M10 200 V66 C10 -20 200 -20 200 66 V200 Z', '#fff', M) + '<clipPath id="fsw"><path d="M20 200 V67 C20 -8 190 -8 190 67 V200 Z"/></clipPath><g clip-path="url(#fsw)">' + A.grad('fs2', '#B5E1F6', '#FFF6E2') + r(16, -10, 180, 214, 0, 'url(#fs2)', '') + A.sun('fs3', 152, 40, 10) + A.cloud(66, 44, 1.2) + A.cloud(122, 26, .8) + p('M16 106 C50 84 84 100 112 90 C146 78 170 92 194 84 V204 H16 Z', '#C9E8C0', '') + p('M16 122 C60 104 120 126 194 108 V204 H16 Z', '#B2DCA9', '') + A.tree(38, 122, 1.9, '#F7C0C8') + A.tree(172, 116, 2, '#F9CDD2') + A.tree(66, 112, 1, '#8CC892') + A.tree(148, 108, .95, '#8CC892') +
      p('M96 132 C84 150 66 176 50 204 H164 C146 176 128 150 116 132 Z', '#FBEBCF', '') + e(106, 136, 20, 5.6, '#fff', T) + e(106, 134.6, 16, 3.6, '#A9DDEE', '') + r(103, 114, 6, 20, 1, '#fff', T) + e(106, 114, 10, 3.2, '#fff', T) + ln('M106 111 V101 M106 102 q-9 0 -10 10 M106 102 q9 0 10 10', '#8FD0E8', 2) + bush(40, 166, 1.5, ROSES[0]) + bush(174, 164, 1.5, ROSES[1]) + bush(56, 140, .9, ROSES[1]) + bush(158, 138, .9, ROSES[2]) + '</g>' + p('M20 200 V67 C20 -8 190 -8 190 67 V200', 'none', 'stroke="' + GOLD + '" stroke-width="2.6"') +
      many(19, function (i) { var a = Math.PI * (i + .5) / 19; return leaf(f1(105 - 92 * Math.cos(a)), f1(64 - 68 * Math.sin(a)), .8, (i * 9.5 - 90 + (i % 2 ? 36 : -30)).toFixed(0), i % 2 ? '#8FC79A' : '#6FAF80'); }) + many(13, function (i) { var a = Math.PI * (i + .5) / 13; return bloom(f1(105 - 91 * Math.cos(a)), f1(64 - 67 * Math.sin(a)), i === 6 ? 1.25 : .9 + (i % 2) * .22, ROSES[(i + 2) % 3]); }) +
      // left: a big vase of peonies and roses on a round table with a lace cloth
      ln('M-72 180 L-78 214 M-40 180 L-34 214', '#D9BC92', 5) + p('M-98 164 C-98 158 -14 158 -14 164 L-10 184' + ' Q-17 191 -24 184 Q-31 191 -38 184 Q-45 191 -52 184 Q-59 191 -66 184 Q-73 191 -80 184 Q-87 191 -94 184 Q-99 188 -102 184 Z', '#FFFDF8', M) + sprig(-76, 108, -40, 1.5) + sprig(-38, 108, 40, 1.5) + sprig(-57, 96, 0, 1.6) + breath(-68, 98, -22, 1.6) + breath(-46, 98, 22, 1.6) + leaf(-78, 118, 1.2, -66) + leaf(-36, 118, 1.2, 66, '#8FC79A') + at(-57, 62, 1.1, F.peony.head()) + at(-80, 78, 1.05, F.rose.head()) + at(-34, 78, 1.05, F.peony.head()) + at(-57, 92, 1.12, F.rose.head()) + at(-81, 102, .92, F.peony.head()) + at(-33, 102, .92, F.rose.head()) + p('M-73 118 H-41 C-40 126 -34 132 -36 146 C-38 158 -44 162 -48 163 H-66 C-70 162 -76 158 -78 146 C-80 132 -74 126 -73 118 Z', '#DDE8F8', M) + ln('M-71 134 C-74 142 -73 150 -69 156', '#fff', 3.4) + r(-76, 114, 38, 6, 3, '#F1F6FD', M) +
      // a white shelf with little pots and a ribbon rack
      r(212, 150, 112, 5, 1.6, '#fff', T) + p('M222 155 q0 9 -9 9 M314 155 q0 9 9 9', 'none', o('#AFC6A4', 2.4)) + [[232, 'red'], [268, 'lilac'], [304, 'gold']].map(function (q) { var z = RIBBONS[q[1]]; return r(q[0] - 9, 134, 18, 13, 1, z[0], T) + ln('M' + (q[0] - 5) + ' 134 v13 M' + q[0] + ' 134 v13 M' + (q[0] + 5) + ' 134 v13', z[1], 1) + r(q[0] - 12, 131, 24, 4, 1.6, '#fff', T) + r(q[0] - 12, 146, 24, 4, 1.6, '#fff', T); }).join('') +
      // right: a white stand with china pots
      r(434, 24, 5, 190, 2, '#FFFBF2', T) + r(533, 24, 5, 190, 2, '#FFFBF2', T) + [['peony', 'daisy', 84], ['hydrangea', 'rose', 146]].map(function (q, j) { return [[461, q[0]], [510, q[1]]].map(function (z, i) { return leaf(z[0] - 9, q[2] - 18, .9, -50) + leaf(z[0] + 9, q[2] - 18, .9, 50, '#8FC79A') + at(z[0] - 11, q[2] - 27, .84, F[z[1]].head()) + at(z[0] + 11, q[2] - 27, .84, F[z[1]].head()) + at(z[0], q[2] - 39, .9, F[z[1]].head()) + china(z[0], q[2] - 19, .95, ['#F6CDC6', '#C9DABF', '#F6E0A8', '#D8CBEF'][j * 2 + i]); }).join('') + r(428, q[2], 116, 6, 3, '#FFFBF2', M); }).join('') +
      // a little wisteria in the corners
      [[-94, 2, 8, 1.1], [-70, -6, 5, 1], [352, -8, 5, 1], [374, -2, 8, 1.1], [396, -8, 5, 1], [534, -6, 6, 1]].map(function (q) { return ln('M' + q[0] + ' -120 V' + q[1], '#8DB594', 2) + wisteria(q[0], q[1], q[2], q[3]); }).join(''));
  }
  function counter() {
    return soft(r(-110, 200, 660, 24, 0, '#FFFCF5', M) + ln('M-84 209 q30 6 60 2 M92 216 q34 -7 70 -1 M330 208 q40 7 90 1 M452 216 q30 -5 60 0', '#EADFD3', 1.6) + r(-110, 224, 660, 60, 0, '#E9B7AE', M) + many(24, function (i) { return p('M' + (-110 + i * 27.500) + ' 224 h27.500 q-13.750 12 -27.500 0 Z', '#FFFCF5', T); })) + [[-60, 208, 20], [130, 213, -30], [410, 213, 40]].map(function (q, i) { return turn(q[2], e(q[0], q[1], 5, 2.8, i % 2 ? '#F6CDC6' : '#EFB3AE', ''), q[0], q[1]); }).join('');
  }
  return { F: F, ORDER: ORDER, RIBBONS: RIBBONS, PAPERS: PAPERS, GUESTS: GUESTS, pic: pic, ribbonPic: ribbonPic, paperPic: paperPic, svg: wrapSvg, vase: vase, heads: heads, places: places, bouquet: bouquet, pot: pot, pail: pail, guest: guest, shop: shop, counter: counter, drop: drop, shine: shine, can: can };
})();
