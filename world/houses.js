// The houses for the Architect game. A "plan" is { shape, wall, color, roof, door, window, garden }. The ground is y = 0, the middle is x = 0.
var HOUSES = (function () {
  var A = ART, K = A.K, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, mix = A.mix, id = 0;
  var M = 'stroke="' + K + '" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"', S = M.replace('1.7', '2.5'), DIM = 'rgba(74,48,110,.13)', LIT = 'rgba(255,255,255,.4)', CREAM = '#FFF8EA';
  function tone(hex, k) { return '#' + [1, 3, 5].map(function (i) { var v = parseInt(hex.substr(i, 2), 16); v = Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return ('0' + v.toString(16)).slice(-2); }).join(''); }
  var COLORS = { cream: '#FFF0CF', butter: '#FFDF8A', peach: '#FFC3A6', mint: '#BFE6CC', sky: '#B9D7F7', lilac: '#D9C8F6' };
  var ROOFS = { coral: '#F0806C', blue: '#6F92D8', green: '#5FAE8B', plum: '#9C82CF', honey: '#E8AE4E' };
  // [name, window, door, door color, shutter color]
  var DOORS = { blue: ['Blue, round', 'arch', 'round', '#6FA3DC', '#8CC9A6'], red: ['Red, glass', 'square', 'glass', '#F9937F', '#FFF8EA'], green: ['Green, round', 'arch', 'round', '#6DBB85', '#FFDF8A'], yellow: ['Yellow, glass', 'square', 'glass', '#FFCF5C', '#8DB6F4'] };
  // cut a shape out: color, texture, shadow and light inside it, then the outline
  function cut(d, f, inside, s) { var u = 'hs' + id++; return '<clipPath id="' + u + '">' + p(d, '#000', '') + '</clipPath>' + p(d, f, '') + '<g clip-path="url(#' + u + ')">' + inside + '</g>' + p(d, 'none', s || S); }
  function box(x, y, w, h) { return 'M' + x + ' ' + y + ' H' + (x + w) + ' V' + (y + h) + ' H' + x + ' Z'; }

  // ----- walls -----
  function wallArt(kind, f, x, y, w, h) {
    var d = tone(f, -.13), o = '';
    if (kind === 'brick') for (var j = 0; j * 7 < h; j++) for (var i = -1; i * 14 < w; i++) { var t = mix(i + 3, j + 2); if (t > .52) o += r(x + i * 14 + (j % 2) * 7 + 1, y + j * 7 + 1, 12, 5, 1.2, t > .8 ? tone(f, .35) : d, ''); }
    if (kind === 'wood') for (j = 1; j * 8 < h; j++) o += ln('M' + x + ' ' + (y + j * 8) + ' H' + (x + w), d, 1.5) + ln('M' + x + ' ' + (y + j * 8 + 1.6) + ' H' + (x + w), LIT, 1);
    if (kind === 'stone') for (j = 0; j * 11 < h; j++) for (i = -1; i * 17 < w; i++) o += r(x + i * 17 + (j % 2) * 8 + mix(i + 2, j) * 3, y + j * 11 + 1, 13 + mix(i, j + 5) * 3, 8.6, 4, mix(i + 5, j + 1) > .5 ? d : tone(f, .3), 'stroke="' + tone(f, -.22) + '" stroke-width=".8"');
    if (kind === 'plaster') o += many(Math.round(w * h / 420), function (i) { var a = x + mix(i, 21) * w, b = y + mix(i, 22) * h; return ln('M' + a.toFixed(1) + ' ' + b.toFixed(1) + ' h' + (3 + mix(i, 23) * 4).toFixed(1), d, 1.5); });
    return o;
  }
  function wall(x, y, w, h, q) { return cut(box(x, y, w, h), q.wallC, wallArt(q.wall, q.wallC, x, y, w, h) + r(x + w - w * .2, y, w * .2, h, 0, DIM, '') + r(x, y, w, 7, 0, 'rgba(74,48,110,.16)', '') + r(x, y + h - 6, w, 6, 0, tone(q.wallC, -.22), '')); }

  // ----- roofs: round tiles in rows, with a pale edge -----
  function tiles(x0, x1, y0, y1, f) { var o = '', j = 0; for (var y = y0; y < y1 + 8; y += 7.5, j++) { for (var x = x0 - (j % 2) * 5.5, i = 0; x < x1 + 6; x += 11, i++) o = p('M' + x.toFixed(1) + ' ' + (y - 3) + ' V' + y.toFixed(1) + ' a5.5 5.5 0 0 0 11 0 V' + (y - 3) + ' Z', mix(i + 1, j + 4) > .72 ? tone(f, .2) : mix(i + 2, j + 7) > .75 ? tone(f, -.1) : f, 'stroke="' + tone(f, -.26) + '" stroke-width="1"') + o; } return o; }
  function roof(d, x0, x1, y0, y1, q, side) { return cut(d, q.roofC, tiles(x0, x1, y0, y1, q.roofC) + (side || '')); }
  // a front gable: a wall under two sloping roof boards
  function gable(cx, w, y, h, q, inside) {
    var a = cx - w / 2, b = cx + w / 2, tri = 'M' + a + ' ' + y + ' L' + cx + ' ' + (y - h) + ' L' + b + ' ' + y + ' Z', out = 'M' + (a - 9) + ' ' + (y + 5) + ' L' + cx + ' ' + (y - h - 9) + ' L' + (b + 9) + ' ' + (y + 5);
    return cut(tri, q.wallC, wallArt(q.wall === 'plaster' ? 'plaster' : q.wall, q.wallC, a, y - h, w, h) + p('M' + cx + ' ' + (y - h) + ' L' + b + ' ' + y + ' H' + (b - 12) + ' Z', DIM, '')) + (inside || '') + p(out, 'none', 'stroke="' + K + '" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"') + p(out, 'none', 'stroke="' + q.roofC + '" stroke-width="8.4" stroke-linejoin="round" stroke-linecap="round"') + p('M' + (a - 9) + ' ' + (y + 2.6) + ' L' + cx + ' ' + (y - h - 11.6) + ' L' + (b + 9) + ' ' + (y + 2.6), 'none', 'stroke="' + tone(q.roofC, .4) + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"') +
      p('M' + (a + 1) + ' ' + (y + 3.6) + ' L' + cx + ' ' + (y - h - 1.2) + ' L' + (b - 1) + ' ' + (y + 3.6), 'none', 'stroke="' + CREAM + '" stroke-width="2.6" stroke-dasharray=".1 5" stroke-linecap="round"');
  }
  function chimney(x, y, h) { return r(x - 7, y - h, 14, h, 1, '#E79A80', S) + ln('M' + (x - 6) + ' ' + (y - h + 8) + ' h6 M' + (x + 1) + ' ' + (y - h + 14) + ' h5 M' + (x - 6) + ' ' + (y - h + 20) + ' h5', '#C77660', 1.6) + r(x - 9.6, y - h - 5, 19.2, 7, 2, '#FFF1D8', S) + [[2, -14, 5], [8, -24, 6.6], [3, -36, 8]].map(function (q) { return c(x + q[0], y - h + q[1], q[2], 'rgba(255,255,255,.9)', ''); }).join(''); }

  // ----- windows with a warm light, curtains, and flowers -----
  function blooms(x, y, w, n) { var o = many(n * 2, function (i) { return e(x - w / 2 + (i + .5) * w / (n * 2), y - 1 + mix(i, 31) * 2, 4, 3.4, i % 2 ? '#6DBB85' : '#8FD0A0', ''); }); return o + many(n, function (i) { var a = x - w / 2 + (i + .5) * w / n, b = y - 4 - mix(i, 32) * 3, f = ['#F4766F', '#fff', '#FFC94F', '#C2A5F1'][(i + Math.round(Math.abs(x))) % 4]; return many(5, function (k) { return c((a + 2.3 * Math.cos(k * 1.257)).toFixed(1), (b + 2.3 * Math.sin(k * 1.257)).toFixed(1), 1.8, f, 'stroke="' + tone(f, -.3) + '" stroke-width=".5"'); }) + c(a, b, 1.3, f === '#FFC94F' ? '#E58A3C' : '#FFCF5C', ''); }); }
  function planter(x, y, w) { return blooms(x, y, w - 2, Math.max(3, Math.round(w / 8))) + r(x - w / 2, y, w, 7, 1.6, '#C98F5F', M) + ln('M' + (x - w / 2 + 3) + ' ' + (y + 3) + ' H' + (x + w / 2 - 3), '#E3B07F', 1.4); }
  function win(x, y, w, h, kind, o) {
    o = o || {}; var a = x - w / 2, b = y - h / 2, arch = 'M' + a + ' ' + (b + h) + ' V' + (b + w / 2) + ' A' + w / 2 + ' ' + w / 2 + ' 0 0 1 ' + (a + w) + ' ' + (b + w / 2) + ' V' + (b + h) + ' Z', d = kind === 'round' ? 'M' + (x - w / 2) + ' ' + y + ' a' + w / 2 + ' ' + w / 2 + ' 0 1 0 ' + w + ' 0 a' + w / 2 + ' ' + w / 2 + ' 0 1 0 ' + -w + ' 0 Z' : kind === 'arch' ? arch : box(a, b, w, h), out = '';
    if (o.shut && kind !== 'round') out += [-1, 1].map(function (s) { var sx = s < 0 ? a - 9.4 : a + w + 2.4; return r(sx, b + (kind === 'arch' ? 3 : 0), 7, h - (kind === 'arch' ? 3 : 0), 1.4, o.shut, M) + ln('M' + (sx + 2) + ' ' + (b + 7) + ' h3 M' + (sx + 2) + ' ' + (b + 11) + ' h3 M' + (sx + 2) + ' ' + (b + 15) + ' h3', tone(o.shut, -.25), 1.2); }).join('');
    out += p(d, 'none', 'stroke="' + K + '" stroke-width="6.2" stroke-linejoin="round"') + cut(d, '#FFD36E', r(a, b + h * .45, w, h * .55, 0, '#FFE49A', '') + p('M' + a + ' ' + b + ' H' + x + ' C' + (x - w * .2) + ' ' + (b + h * .3) + ' ' + (a + w * .16) + ' ' + (b + h * .5) + ' ' + a + ' ' + (b + h * .66) + ' Z M' + (a + w) + ' ' + b + ' H' + x + ' C' + (x + w * .2) + ' ' + (b + h * .3) + ' ' + (a + w - w * .16) + ' ' + (b + h * .5) + ' ' + (a + w) + ' ' + (b + h * .66) + ' Z', '#FFF3D6', 'stroke="#E8C88A" stroke-width=".8"') + ln('M' + x + ' ' + b + ' V' + (b + h) + ' M' + a + ' ' + (y + (kind === 'arch' ? 2 : 0)) + ' H' + (a + w), '#fff', 1.6), 'stroke="#fff" stroke-width="2.6"') ;
    if (o.box) out += planter(x, b + h + 2, w + 8);
    return out;
  }
  // ----- doors: with a step, a lamp and a wreath -----
  function door(x, y, w, h, kind, f, dark) {
    var a = x - w / 2, b = y - h, d = kind === 'round' ? 'M' + a + ' ' + y + ' V' + (b + w / 2) + ' A' + w / 2 + ' ' + w / 2 + ' 0 0 1 ' + (a + w) + ' ' + (b + w / 2) + ' V' + y + ' Z' : box(a, b, w, h);
    return p(d, 'none', 'stroke="' + K + '" stroke-width="8" stroke-linejoin="round"') + p(d, 'none', 'stroke="' + CREAM + '" stroke-width="4.4" stroke-linejoin="round"') + cut(d, f, many(4, function (i) { return ln('M' + (a + w * (i + 1) / 4).toFixed(1) + ' ' + b + ' V' + y, tone(f, -.17), 1.4); }) + r(a + w * .74, b, w * .3, h, 0, DIM, ''), M) + (kind === 'glass' ? cut(box(a + 4, b + 4, w - 8, h * .42), '#FFEDB5', ln('M' + x + ' ' + b + ' V' + y, '#fff', 1.8), M) : at(x, b + h * .36, w / 26, many(9, function (i) { return c((6 * Math.cos(i * .698)).toFixed(1), (6 * Math.sin(i * .698)).toFixed(1), 2.6, i % 3 ? '#6DBB85' : '#F4766F', 'stroke="' + K + '" stroke-width=".7"'); }))) + c(a + w - 4.4, y - h * .4, 1.8, '#FFCF5C', 'stroke="' + K + '" stroke-width="1"') +
      r(a - 6, y - 3, w + 12, 5, 2, '#E9DCC6', M) + (dark ? '' : ln('M' + (a + w + 7) + ' ' + (b + 9) + ' v3', K, 2) + A.glow('hl' + id++, a + w + 7, b + 17, 11, '#FFE58F', .8) + p('M' + (a + w + 4) + ' ' + (b + 13) + ' h6 l1 8 h-8 Z', '#FFE58F', M));
  }
  // ----- gardens -----
  function bush(x, y, k, f) { return at(x, y, k, p('M-16 0 C-22 -8 -15 -17 -8 -15 C-6 -24 8 -24 9 -15 C17 -17 22 -7 16 0 Z', f || '#7CC48F', S) + p('M-11 -6 C-13 -11 -9 -13 -6 -12 M0 -17 C3 -19 6 -17 6 -14', 'none', 'stroke="rgba(255,255,255,.55)" stroke-width="2.2" stroke-linecap="round"')); }
  function roseBush(x, y, k) { return bush(x, y, k, '#6DBB85') + [[-9, -8], [0, -15], [9, -8], [1, -5]].map(function (q) { return c(x + q[0] * k, y + q[1] * k, 3.6 * k, '#F4766F', 'stroke="#B8414A" stroke-width="1"') + p('M' + (x + q[0] * k - 1.4 * k) + ' ' + (y + q[1] * k) + ' q' + 1.4 * k + ' ' + -2.4 * k + ' ' + 2.6 * k + ' 0', 'none', 'stroke="#B8414A" stroke-width=".9"'); }).join(''); }
  function tree(x, y, k, f) { return at(x, y, k, p('M-4 0 C-3 -12 -4 -20 -2 -30 H3 C4 -20 3 -12 5 0 Z', '#B98055', S) + p('M0 -74 C14 -78 24 -66 20 -57 C32 -52 30 -34 18 -32 C12 -24 -12 -24 -18 -32 C-30 -34 -32 -52 -20 -57 C-24 -66 -14 -78 0 -74 Z', f || '#86CDA0', S) + p('M-13 -60 C-12 -67 -5 -69 0 -67 M-22 -44 C-21 -48 -18 -50 -15 -50', 'none', 'stroke="rgba(255,255,255,.6)" stroke-width="2.6" stroke-linecap="round"') + p('M18 -56 C24 -46 16 -34 2 -30 C10 -26 16 -30 18 -32 C30 -34 32 -52 18 -56 Z', DIM, '')); }
  function fence(x0, x1, y) { var o = ln('M' + x0 + ' ' + (y - 11) + ' H' + x1 + ' M' + x0 + ' ' + (y - 5) + ' H' + x1, K, 4.6) + ln('M' + x0 + ' ' + (y - 11) + ' H' + x1 + ' M' + x0 + ' ' + (y - 5) + ' H' + x1, '#fff', 2.2); for (var x = x0 + 3; x < x1; x += 9) o += p('M' + (x - 2.8) + ' ' + y + ' V' + (y - 13) + ' L' + x + ' ' + (y - 17) + ' L' + (x + 2.8) + ' ' + (y - 13) + ' V' + y + ' Z', '#fff', M.replace('1.7', '1.4')); return o; }
  function path(x, w) { return p('M' + (x - w / 2) + ' 0 H' + (x + w / 2) + ' C' + (x + w * .8) + ' 9 ' + (x + w * .7) + ' 16 ' + (x + w * 1.3) + ' 26 H' + (x - w * .9) + ' C' + (x - w * .4) + ' 16 ' + (x - w * .9) + ' 9 ' + (x - w / 2) + ' 0 Z', '#F3DDB6', 'stroke="#D9B98A" stroke-width="1.6"') + [[-3, 5, 5], [5, 11, 6], [-5, 17, 7], [9, 21, 7]].map(function (q) { return e(x + q[0], q[1], q[2], 2, '#E3C595', ''); }).join(''); }

  var SHAPE = {
    // a low cottage with one big curved roof
    cottage: function (q) {
      return chimney(42, -84, 34) + wall(-62, -56, 124, 56, q) + roof('M-76 -50 C-62 -58 -52 -98 -34 -108 H34 C52 -98 62 -58 76 -50 C40 -56 -40 -56 -76 -50 Z', -80, 80, -106, -52, q, p('M34 -108 C52 -98 62 -58 76 -50 L44 -53 C40 -76 34 -96 20 -108 Z', DIM, '') + ln('M-34 -106 H34', tone(q.roofC, .35), 5)) + p('M-73 -49 C-40 -55 40 -55 73 -49', 'none', 'stroke="' + CREAM + '" stroke-width="2.6" stroke-dasharray=".1 5.4" stroke-linecap="round"') +
        gable(0, 44, -56, 32, q, win(0, -65, 13, 13, 'round')) + win(-40, -29, 20, 25, q.window, { shut: q.trim, box: 1 }) + win(40, -29, 20, 25, q.window, { shut: q.trim, box: 1 }) + door(0, 0, 25, 39, q.door, q.doorC, 1);
    },
    // two floors, steep roof and a little balcony
    tall: function (q) {
      return chimney(-26, -138, 30) + wall(-42, -118, 84, 118, q) + gable(0, 84, -118, 58, q, win(0, -138, 17, 17, 'round')) + win(-22, -92, 17, 25, q.window, { shut: q.trim }) + win(22, -92, 17, 25, q.window, { shut: q.trim }) + ln('M-42 -62 H42', K, 2) + r(-38, -65, 76, 6, 2, CREAM, S) + many(10, function (i) { return ln('M' + (-33 + i * 7.33) + ' -65 V-75', K, 3.8) + ln('M' + (-33 + i * 7.33) + ' -65 V-75', '#fff', 1.7); }) + r(-38, -79, 76, 5, 2, '#fff', M) + blooms(-22, -78, 24, 3) + blooms(22, -78, 24, 3) + win(-24, -29, 20, 25, q.window, { box: 1 }) + door(17, 0, 25, 40, q.door, q.doorC);
    },
    // a round tower for looking at the stars, with a small wing
    tower: function (q) {
      var w = q.wallC;
      return wall(4, -52, 62, 52, q) + roof('M0 -46 L12 -80 H58 L76 -46 Z', 0, 80, -78, -48, q, p('M58 -80 L76 -46 H56 L46 -80 Z', DIM, '')) + win(45, -26, 19, 22, q.window, { shut: q.trim, box: 1 }) + cut('M-52 0 V-124 H10 V0 C-10 5 -32 5 -52 0 Z', w, wallArt(q.wall, w, -52, -124, 62, 130) + r(-6, -126, 18, 132, 0, DIM, '') + r(-52, -124, 62, 8, 0, 'rgba(74,48,110,.16)', '') + r(-50, -126, 7, 130, 0, LIT, '')) + r(-57, -88, 72, 6, 2.4, CREAM, S) +
        roof('M-62 -120 C-44 -136 -30 -160 -21 -184 C-12 -160 2 -136 20 -120 C-4 -113 -38 -113 -62 -120 Z', -66, 24, -180, -118, q, p('M-21 -184 C-12 -160 2 -136 20 -120 L0 -115 C-4 -138 -12 -160 -21 -184 Z', DIM, '')) + ln('M-21 -184 V-202', K, 2.4) + p('M-21 -202 L0 -196 L-21 -189 Z', '#FFCF5C', M) + win(-21, -103, 22, 21, 'arch') + win(-35, -66, 14, 17, 'arch') + win(-8, -57, 14, 17, 'arch') + door(-22, 1, 24, 37, q.door, q.doorC);
    },
    // a cabin up in a big tree
    tree: function (q) {
      return p('M-74 -78 C-98 -84 -98 -118 -74 -122 C-78 -150 -44 -168 -26 -154 C-14 -180 34 -180 42 -152 C66 -164 94 -138 80 -116 C102 -106 96 -74 70 -76 Z', '#7CC48F', S) + p('M-60 -128 C-58 -142 -44 -148 -34 -144 M0 -164 C10 -168 22 -164 26 -156 M58 -144 C66 -142 70 -134 68 -128', 'none', 'stroke="rgba(255,255,255,.55)" stroke-width="4" stroke-linecap="round"') + cut('M-22 0 C-14 -20 -16 -50 -22 -70 H22 C16 -50 14 -20 24 0 C10 -4 -8 -4 -22 0 Z', '#B98055', ln('M-8 -66 C-4 -40 -6 -20 -10 0 M8 -66 C5 -40 7 -20 10 0', '#99643C', 2.4) + p('M8 -70 H30 V4 H12 Z', DIM, '')) + ln('M-20 -56 L-44 -68 M20 -56 L44 -68', K, 10) + ln('M-20 -56 L-44 -68 M20 -56 L44 -68', '#B98055', 5.4) +
        wall(-44, -114, 88, 44, q) + gable(0, 88, -114, 38, q, win(0, -127, 15, 15, 'round')) + win(-23, -93, 19, 22, q.window, { shut: q.trim }) + door(20, -71, 21, 34, q.door, q.doorC) + r(-60, -72, 120, 7, 2.4, '#D9A66E', S) + many(5, function (i) { return ln('M' + (-55 + i * 9) + ' -72 V-84', K, 4) + ln('M' + (-55 + i * 9) + ' -72 V-84', '#F0CE9E', 1.8); }) + ln('M-58 -85 H-16', K, 5) + ln('M-58 -85 H-16', '#F0CE9E', 2.6) + ln('M34 -66 V-1 M50 -66 V-1', K, 4.6) + ln('M34 -66 V-1 M50 -66 V-1', '#E3B07F', 2.2) + many(6, function (i) { return ln('M34 ' + (-57 + i * 10) + ' H50', K, 4.4) + ln('M34 ' + (-57 + i * 10) + ' H50', '#E3B07F', 2); }) + ln('M-50 -65 V-17 M-34 -65 V-17', '#8A6A50', 2) + r(-54, -18, 24, 5, 2, '#F9937F', M);
    },
    // a house on legs, over the water
    lake: function (q) {
      return e(0, 14, 122, 17, '#8CCBF0', S) + many(5, function (i) { return r(-66 + i * 31, -30, 8, 40, 2, '#B98055', S); }) + ln('M-60 -4 L-32 -24 M32 -24 L62 -4', K, 5) + ln('M-60 -4 L-32 -24 M32 -24 L62 -4', '#D9A66E', 2.6) + many(5, function (i) { return e(-62 + i * 31, 9, 8, 2.4, 'rgba(255,255,255,.7)', ''); }) + ln('M-92 17 h20 M-14 21 h26 M66 17 h18', 'rgba(255,255,255,.8)', 2.4) +
        chimney(30, -112, 28) + wall(-50, -88, 100, 58, q) + roof('M-64 -82 L-34 -128 H34 L64 -82 Z', -66, 66, -126, -84, q, p('M34 -128 L64 -82 H44 L22 -128 Z', DIM, '') + ln('M-34 -126 H34', tone(q.roofC, .35), 5)) + gable(-14, 36, -90, 24, q, win(-14, -97, 11, 11, 'round')) + win(-29, -60, 21, 25, q.window, { box: 1 }) + win(31, -60, 21, 25, q.window, { box: 1 }) + door(2, -30, 21, 38, q.door, q.doorC, 1) + r(-78, -32, 156, 8, 3, '#D9A66E', S) + ln('M-74 -28 H74', '#F0CE9E', 1.8) + [-74, 52].map(function (x) { return many(3, function (i) { return ln('M' + (x + i * 11) + ' -32 V-46', K, 4) + ln('M' + (x + i * 11) + ' -32 V-46', '#fff', 1.8); }) + ln('M' + (x - 2) + ' -47 H' + (x + 24), K, 5) + ln('M' + (x - 2) + ' -47 H' + (x + 24), '#fff', 2.6); }).join('') + at(-86, 14, 1, p('M-17 -5 H17 C15 6 9 9 0 9 C-9 9 -15 6 -17 -5 Z', '#F9937F', S) + ln('M-13 -1 H13', '#fff', 2.2) + ln('M0 -5 V-30', K, 2.4) + p('M2 -29 C12 -22 14 -14 13 -9 H2 Z', '#fff', M));
    },
    // a wide home for a big family, with a porch
    family: function (q) {
      return chimney(66, -108, 28) + wall(-84, -92, 168, 92, q) + roof('M-94 -86 L-74 -130 H74 L94 -86 Z', -96, 96, -128, -88, q, p('M74 -130 L94 -86 H72 L58 -130 Z', DIM, '') + ln('M-74 -128 H74', tone(q.roofC, .35), 5)) + gable(-46, 58, -90, 42, q, win(-46, -102, 15, 15, 'round')) + gable(46, 58, -90, 42, q, win(46, -102, 15, 15, 'round')) + win(-46, -70, 19, 22, q.window, { shut: q.trim, box: 1 }) + win(46, -70, 19, 22, q.window, { shut: q.trim, box: 1 }) + win(0, -70, 16, 22, 'arch') + win(-57, -25, 20, 24, q.window, { box: 1 }) + win(57, -25, 20, 24, q.window, { box: 1 }) + door(0, 0, 27, 39, q.door, q.doorC, 1) + ln('M-27 0 V-44 M27 0 V-44', K, 7) + ln('M-27 0 V-44 M27 0 V-44', '#fff', 3.8) + roof('M-38 -44 L-26 -58 H26 L38 -44 Z', -40, 40, -57, -46, q);
    }
  };
  function plan(q) { var d = DOORS[q.door] || ['', 'square', 'round', '#CFC8DE', '#E6E0EE']; return { wallC: COLORS[q.color] || '#FBF7EE', wall: q.wall || 'plaster', roofC: ROOFS[q.roof] || '#C9C2DA', window: d[1], door: d[2], doorC: d[3], trim: d[4] }; }
  function house(q) { return SHAPE[q.shape](plan(q)); }
  var ROOM = { cottage: 86, tall: 64, tower: 84, tree: 92, lake: 116, family: 104 }, WAY = { cottage: 0, tall: 17, tower: -22, tree: 42, family: 0 };
  // the house with its garden and path, ready to stand anywhere
  function lot(q) { var w = ROOM[q.shape]; return (q.shape === 'lake' ? '' : path(WAY[q.shape], 22)) + house(q) + (q.garden && q.garden !== 'none' ? garden(q.garden, w, q.shape) : ''); }
  // what the whole town asked for
  var TOWN = {
    bridge: function () { return e(0, 14, 104, 16, '#8CCBF0', S) + ln('M-70 18 h20 M-6 22 h24 M50 17 h18', 'rgba(255,255,255,.8)', 2.4) + cut('M-108 4 C-70 -44 70 -44 108 4 H74 C70 -12 48 -14 42 6 H30 C24 -20 -24 -20 -30 6 H-42 C-48 -14 -70 -12 -74 4 Z', '#E9D3B0', wallArt('stone', '#E9D3B0', -108, -40, 216, 50) + p('M-108 4 C-70 -44 70 -44 108 4 L100 4 C66 -30 -66 -30 -100 4 Z', LIT, '')) + many(9, function (i) { var x = -80 + i * 20, y = -33 + Math.pow((x) / 80, 2) * 20; return ln('M' + x + ' ' + (y + 6).toFixed(1) + ' V' + (y - 10).toFixed(1), K, 5) + ln('M' + x + ' ' + (y + 6).toFixed(1) + ' V' + (y - 10).toFixed(1), '#fff', 2.4); }) + p('M-84 -22 C-50 -50 50 -50 84 -22', 'none', 'stroke="' + K + '" stroke-width="7.4" stroke-linecap="round"') + p('M-84 -22 C-50 -50 50 -50 84 -22', 'none', 'stroke="#F9937F" stroke-width="3.8" stroke-linecap="round"') + [-90, 90].map(function (x) { return ln('M' + x + ' -4 V-52', K, 5) + ln('M' + x + ' -4 V-52', '#C98F5F', 2.4) + p('M' + (x - 7) + ' -52 h14 l-2 -14 h-10 Z', '#FFE58F', M) + p('M' + (x - 8) + ' -66 L' + x + ' -74 L' + (x + 8) + ' -66 Z', '#6F92D8', M) + blooms(x, -28, 18, 3); }).join(''); },
    tower: function () { var q = plan({ color: 'butter', roof: 'coral' }); q.wall = 'brick'; return bush(-52, 5, .9) + bush(54, 5, .9) + wall(-40, -54, 80, 54, q) + wall(-30, -104, 60, 50, q) + r(-46, -58, 92, 8, 3, CREAM, S) + wall(-22, -146, 44, 42, q) + r(-35, -108, 70, 7, 3, CREAM, S) + roof('M-32 -144 C-18 -156 -6 -176 0 -192 C6 -176 18 -156 32 -144 C16 -139 -16 -139 -32 -144 Z', -34, 34, -188, -142, q, p('M0 -192 C6 -176 18 -156 32 -144 L16 -140 C12 -158 6 -174 0 -192 Z', DIM, '')) + ln('M0 -192 V-204', K, 2.4) + c(0, -205, 3.4, '#FFCF5C', M) + c(0, -124, 15, '#fff', S) + many(12, function (i) { return c((11 * Math.cos(i * .5236)).toFixed(1), (-124 + 11 * Math.sin(i * .5236)).toFixed(1), 1, K, ''); }) + ln('M0 -124 V-133 M0 -124 L6 -121', K, 2.2) + win(-14, -80, 14, 20, 'arch') + win(14, -80, 14, 20, 'arch') + win(-26, -28, 14, 18, 'arch', { box: 1 }) + win(26, -28, 14, 18, 'arch', { box: 1 }) + door(0, 0, 23, 36, 'round', '#6FA3DC', 1); }
  };
  function garden(kind, w, shape) {
    if (kind === 'fence' && shape === 'lake') return fence(-w - 26, -w + 4, 24) + fence(w - 4, w + 26, 24);
    if (kind === 'pond' && shape === 'lake') return bush(-w, 7, .9) + roseBush(w, 7, .9);
    if (kind === 'pond' && shape === 'tree') return e(-w + 8, 15, 27, 8, '#8CCBF0', S) + ln('M' + (-w - 4) + ' 14 h12', '#fff', 2.2) + bush(w, 6, .8);
    if (kind === 'roses') return roseBush(-w, 6, .95) + roseBush(w, 6, .95) + roseBush(-w + 22, 12, .7);
    if (kind === 'fence') return fence(-w - 18, -8, 16) + fence(48, w + 26, 16);
    if (kind === 'pond') return e(w - 6, 15, 27, 8, '#8CCBF0', S) + ln('M' + (w - 18) + ' 14 h12', '#fff', 2.2) + e(w + 4, 17, 5, 2, '#86CDA0', M) + bush(-w, 7, .9) + bush(-w + 20, 12, .66, '#9AD6A8');
    return bush(-w, 6, .95) + bush(w, 6, .95);
  }
  return { COLORS: COLORS, ROOFS: ROOFS, SHAPE: SHAPE, DOORS: DOORS, TOWN: TOWN, ROOM: ROOM, house: house, garden: garden, lot: lot, win: win, door: door, wallArt: wallArt, cut: cut, box: box, tiles: tiles, fence: fence, roseBush: roseBush, tree: tree, bush: bush, path: path, tone: tone, M: M, S: S };
})();
