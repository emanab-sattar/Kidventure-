// Kidventure Worlds: the elevator that takes Hoot to the 10 jobs.
// startElevator(box, o) draws it inside any page box. o is optional: done (job names that are finished), onMove(), onArrive(job name). Everything is our own drawing.
var LIFT = (function () {
  var K = '#514168';
  var I = 'stroke="' + K + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  var T = 'stroke="' + K + '" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"';
  function p(d, f, s) { return '<path d="' + d + '" fill="' + (f || 'none') + '" ' + (s === undefined ? I : s) + '/>'; }
  function r(x, y, w, h, rx, f, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + f + '" ' + (s === undefined ? I : s) + '/>'; }
  function c(x, y, a, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + a + '" fill="' + f + '" ' + (s === undefined ? I : s) + '/>'; }
  function e(x, y, a, b, f, s) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (s === undefined ? I : s) + '/>'; }
  function at(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function many(n, fn) { var o = ''; for (var i = 0; i < n; i++) o += fn(i); return o; }
  var heart = 'M0 4 C-2 -4 -12 -3 -9 5 C-7 9 -2 12 0 14 C2 12 7 9 9 5 C12 -3 2 -4 0 4 Z';
  var star = 'M0 -9 L2.6 -3 L9 -2.6 L4 1.6 L5.8 8 L0 4.4 L-5.8 8 L-4 1.6 L-9 -2.6 L-2.6 -3 Z';
  function rose(x, y, k, f, d) { return at(x, y, k, c(0, 0, 9, f, T) + p('M-5 -1 C-4 -7 5 -7 5 0 C5 5 -3 5 -2 0 C-1 -3 3 -2 2 1', 'none', 'stroke="' + d + '" stroke-width="1.8" stroke-linecap="round"')); }
  function tulip(x, y, k, f) { return at(x, y, k, p('M0 8 L0 30', 'none', 'stroke="#5DAE6B" stroke-width="3" stroke-linecap="round"') + p('M0 28 C-9 24 -10 17 -8 14 C-3 17 0 21 0 28 Z', '#8BD19A', T) + p('M-8 -7 L-3 -2 L0 -9 L3 -2 L8 -7 C10 4 6 9 0 9 C-6 9 -10 4 -8 -7 Z', f, T)); }

  // ----- the rooms: 230 x 204 each, Hoot stands in the middle. Every job has its own colours, light and things. -----
  // a number from 0 to 1 that looks random but is the same every time, so stars and stones never line up
  function mix(i, k) { var v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }
  function grad(id, a, b, side) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="' + (side ? 1 : 0) + '" y2="' + (side ? 0 : 1) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs>'; }
  function glow(id, x, y, a, f, o) { return '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="' + f + '" stop-opacity="' + (o || .8) + '"/><stop offset="1" stop-color="' + f + '" stop-opacity="0"/></radialGradient></defs>' + c(x, y, a, 'url(#' + id + ')', ''); }
  function ln(d, f, w, o) { return p(d, 'none', 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o ? ' opacity="' + o + '"' : '')); }
  function shade(x, y, a, b) { return e(x, y, a, b || 4, 'rgba(30,25,50,.2)', ''); }
  function bearFace(x, y, k, f) {
    return at(x, y, k, c(-14, -13, 7, f) + c(-14, -13, 3, '#F3CFA0', '') + c(14, -13, 7, f) + c(14, -13, 3, '#F3CFA0', '') + c(0, 0, 19, f) + e(0, 6, 8.5, 6.5, '#FFF3E0', '') + c(-7, -3, 2.3, K, '') + c(7, -3, 2.3, K, '') + e(0, 3, 2.8, 2.1, K, '') + p('M-4 8 Q0 11 4 8', 'none', T));
  }
  function guitar(x, y, k, turn) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ') scale(' + k + ')">' +
      r(-3.4, -66, 6.8, 54, 1, '#5A3626') + many(7, function (i) { return ln('M-3 ' + (-58 + i * 6) + ' H3', '#E9C98A', .9); }) + p('M-5 -66 L-6 -82 Q0 -86 6 -82 L5 -66 Z', '#8A4B2D') + many(3, function (i) { return c(-8, -79 + i * 5, 1.7, '#F3D27A', T) + c(8, -79 + i * 5, 1.7, '#F3D27A', T); }) +
      p('M0 -20 C-11 -23 -18 -15 -15 -5 C-13 1 -22 5 -23 17 C-24 31 -13 37 0 37 C13 37 24 31 23 17 C22 5 13 1 15 -5 C18 -15 11 -23 0 -20 Z', '#D9822F') + p('M0 -16 C-8 -18 -14 -12 -11 -5 C-9 3 -18 7 -19 17 C-19 28 -10 33 0 33 C10 33 19 28 19 17 C18 7 9 3 11 -5 C14 -12 8 -18 0 -16 Z', '#F4B45C', '') +
      c(0, 4, 6.6, '#5A3626', 'stroke="#FFF0C9" stroke-width="1.8"') + p('M7 5 C12 6 13 14 8 17 C6 13 5 9 7 5 Z', '#A6532B', '') + r(-8, 20, 16, 4, 1.5, '#5A3626', T) + [-2.1, -.7, .7, 2.1].map(function (s) { return ln('M' + s + ' -66 V21', '#FFF6DF', .6); }).join('') + '</g>';
  }
  function croissant(x, y, k) { return at(x, y, k, p('M-13 5 C-14 -4 -6 -9 0 -9 C6 -9 14 -4 13 5 C9 2 6 1 0 1 C-6 1 -9 2 -13 5 Z', '#E9A04C', T) + p('M-7 -6 L-5 1 M0 -9 V1 M7 -6 L5 1', 'none', T)); }
  function sunflower(x, y, k) { return at(x, y, k, ln('M0 6 V34', '#4E8B57', 3) + p('M0 24 C-9 21 -11 14 -10 11 C-4 12 0 17 0 24 Z', '#6DAF6B', T) + many(10, function (i) { return '<ellipse cx="0" cy="-8" rx="3.4" ry="6" fill="#FFC83D" ' + T + ' transform="rotate(' + i * 36 + ')"/>'; }) + c(0, 0, 5.6, '#7A4A2B', T)); }
  function lavender(x, y, k) { return at(x, y, k, many(5, function (i) { var a = (i - 2) * 5; return ln('M0 34 Q' + a * .4 + ' 14 ' + a + ' 2', '#5C9A6A', 2) + many(4, function (j) { return e(a - (a * .08) * j, -8 + j * 4.4, 2.7, 2.7, '#8E7BE0', ''); }); })); }
  function poppy(x, y, k, f) { return at(x, y, k, ln('M0 6 V32', '#4E8B57', 2.8) + p('M-11 -3 C-10 -13 10 -13 11 -3 C11 7 5 9 0 9 C-5 9 -11 7 -11 -3 Z', f, T) + p('M-11 -3 C-5 -7 -3 1 0 2 C3 1 5 -7 11 -3', 'none', T) + c(0, 1, 2.2, '#3B2D3E', '')); }

  // ----- little helpers for the rooms: soft things far away have no outline, things close by do -----
  function floorTiles(a, b, l) { return r(0, 146, 230, 58, 0, a, '') + many(5, function (j) { var ys = [146, 153, 163, 176, 191, 208]; return many(14, function (i) { if ((i + j) % 2) return ''; var q = function (n, y) { return (115 + (n - 7) * (19 + (y - 146) * .34)).toFixed(1) + ' ' + y; }; return p('M' + q(i, ys[j]) + ' L' + q(i + 1, ys[j]) + ' L' + q(i + 1, ys[j + 1]) + ' L' + q(i, ys[j + 1]) + ' Z', b, ''); }); }) + ln('M0 146 H230', l, 2); }
  function floorWood(a, b, l) { return r(0, 146, 230, 58, 0, a, '') + many(15, function (i) { var x = 115 + (i - 7) * 19, z = 115 + (i - 7) * 38; return ln('M' + x + ' 146 L' + z + ' 204', b, 1.2) + ln('M' + (x + (z - x) * (.2 + mix(i, 3) * .6)) + ' ' + (146 + 58 * (.2 + mix(i, 3) * .6)) + ' h' + (19 + 11 * mix(i, 3)), b, 1.2); }) + ln('M0 146 H230', l, 2); }
  function skirting(f) { return r(0, 139, 230, 7, 0, f, '') + ln('M0 139 H230', 'rgba(80,65,100,.25)', 1); }
  function pendant(x, y, f) { return ln('M' + x + ' 0 V' + (y - 10), K, 1.3) + glow('pd' + x + y + f.slice(1), x, y + 4, 26, '#FFF1B0', .75) + p('M' + (x - 11) + ' ' + y + ' C' + (x - 10) + ' ' + (y - 13) + ' ' + (x + 10) + ' ' + (y - 13) + ' ' + (x + 11) + ' ' + y + ' Z', f, T) + e(x, y + 1, 5, 3, '#FFF7CF', T); }
  function books(x, y, w, seed) { var fs = ['#E77B6A', '#5E9ED0', '#F2C14E', '#6DBB92', '#B596E0', '#F0A067'], o = '', a = x, i = 0; while (a < x + w - 3) { var b = 3.4 + mix(i, seed) * 3, h = 10 + mix(i, seed + 9) * 6; if (a + b > x + w) break; o += r(a, y - h, b, h, .6, fs[Math.floor(mix(i, seed + 4) * 6)], 'stroke="' + K + '" stroke-width=".8"') + ln('M' + (a + 1) + ' ' + (y - h + 3) + ' h' + (b - 2), '#fff', .9); a += b; i++; } return o; }
  function leafy(x, y, k, pot) { return at(x, y, k, [-52, -30, -10, 12, 34, 54].map(function (a, i) { return '<g transform="rotate(' + a + ' 0 -8)">' + p('M0 -8 C-8 -18 -6 -32 0 -40 C6 -32 8 -18 0 -8 Z', i % 2 ? '#7CC48F' : '#58A878', T) + ln('M0 -10 V-32', '#3F8860', .9) + '</g>'; }).join('') + p('M-10 -10 H10 L7.5 8 H-7.5 Z', pot, T) + r(-11.5, -13, 23, 5, 1.4, pot, T) + ln('M-6 -2 H6', 'rgba(255,255,255,.7)', 1.6)); }
  function cloud(x, y, k) { return at(x, y, k, e(0, 0, 15, 5.4, '#fff', '') + c(-4, -4, 6, '#fff', '') + c(4, -5.4, 7, '#fff', '')); }
  function tree(x, y, k, f) { return at(x, y, k, r(-1.6, -8, 3.2, 10, 0, '#A9785A', '') + c(0, -16, 10, f, '') + c(-6, -11, 6.6, f, '') + c(6, -11, 6.6, f, '') + c(-3, -19, 3, 'rgba(255,255,255,.35)', '')); }
  function cottage(x, y, w, h, f, roof) { return r(x, y - h, w, h, 0, f, '') + p('M' + (x - 2) + ' ' + (y - h) + ' L' + (x + w / 2) + ' ' + (y - h - w * .5) + ' L' + (x + w + 2) + ' ' + (y - h) + ' Z', roof, '') + r(x + w * .18, y - h + 4, w * .24, 5, .5, '#fff', '') + r(x + w * .58, y - h + 4, w * .24, 5, .5, '#fff', '') + r(x + w * .38, y - 8, w * .24, 8, .5, '#9A6B4F', ''); }
  function sun(id, x, y, a) { return glow(id, x, y, a * 2.6, '#FFF3B0', .9) + c(x, y, a, '#FFF6D0', ''); }
  function rug(x, y, a, b, f, g) { return e(x, y, a, b, f, T) + e(x, y, a * .84, b * .78, 'none', 'stroke="' + g + '" stroke-width="1.8" stroke-dasharray="5 4"'); }
  function bread(x, y, k, turn) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (turn || 0) + ') scale(' + k + ')">' + r(-15, -4.4, 30, 8.8, 4.4, '#E8A65A', T) + ln('M-9 2 l4 -4 M-2 2 l4 -4 M5 2 l4 -4', '#FFE0AE', 1.8) + '</g>'; }
  function cake(x, y, k, f, top) { return at(x, y, k, r(-10, -10, 20, 10, 2, f, T) + p('M-10 -10 q2.5 6 5 1 q2.5 6 5 1 q2.5 6 5 -1 q2.5 5 5 -1 V-12 H-10 Z', '#FFF8EC', T) + c(0, -14.6, 2.8, top, T)); }

  var JOBS = [
    { name: 'Baker', glow: '#FFD09A', clues: ['My wings were white with flour...', '...and something smelled warm and buttery!'], art: function () {
      // a corner bakery in the morning: cream tiles, a big shop window on the village, shelves of fresh bread
      return grad('jb1', '#FFE9C9', '#FFF6E6') + r(0, 0, 230, 204, 0, 'url(#jb1)', '') + many(7, function (j) { return many(13, function (i) { return r(i * 19 - (j % 2 ? 9.5 : 0), 84 + j * 8, 18, 7, 1.2, i % 5 === j % 5 ? '#FFFDF8' : '#FFF9EE', 'stroke="#F0D9B5" stroke-width=".8"'); }); }) + skirting('#E9B98A') + floorTiles('#FFF9EF', '#F3BE95', '#C98F66') +
        // the shop window
        r(64, 20, 102, 72, 3, '#C98B5E') + grad('jb1w', '#BFE5F5', '#FDF3D8') + r(69, 25, 92, 62, 1, 'url(#jb1w)', T) + sun('jb1s', 142, 38, 6) + cloud(92, 40, .7) + p('M69 70 C88 58 108 66 126 60 C140 56 152 60 161 58 V87 H69 Z', '#A9D49A', '') + cottage(76, 80, 17, 15, '#FFE3C2', '#E58A6E') + cottage(97, 80, 14, 19, '#FBD3D0', '#7FA8CF') + cottage(115, 80, 18, 14, '#FFF0CF', '#D98B63') + tree(142, 82, .75, '#7DBE86') + tree(154, 83, .6, '#93CC93') + r(69, 80, 92, 7, 0, '#EBD5B0', '') + ln('M115 25 V87 M69 42 H161', '#C98B5E', 2.6) + r(69, 25, 92, 62, 1, 'none', T) +
        many(9, function (i) { return p('M' + (58 + i * 12.7) + ' 14 h12.7 v12 a6.35 6 0 0 1 -12.7 0 Z', i % 2 ? '#FFFAF0' : '#EE8C6E', T); }) + r(57, 10, 116, 6, 2, '#C98B5E', T) +
        // shelves: bread, jars, baskets
        [44, 74].map(function (y) { return r(3, y, 54, 4, 1, '#C98B5E', T) + ln('M10 ' + (y + 4) + ' v5 M50 ' + (y + 4) + ' v5', '#9A6B4F', 2); }).join('') + bread(15, 39, .8, 0) + bread(20, 32, .8, 0) + p('M32 32 H54 L51 44 H35 Z', '#D9A066', T) + ln('M34 36 H52 M35 40 H51', '#B27A44', 1) + [36, 41, 46, 51].map(function (x, i) { return '<g transform="rotate(' + (i * 9 - 14) + ' ' + x + ' 33)">' + r(x - 2, 17, 4.4, 17, 2.2, '#EDAE64', T) + ln('M' + (x - 1) + ' 22 l2 -2 M' + (x - 1) + ' 27 l2 -2', '#FFE0AE', 1) + '</g>'; }).join('') +
        [['#F6D9A8', 6], ['#E77B6A', 19], ['#B0774F', 32]].map(function (q) { return r(q[1], 59, 10, 15, 2, '#fff', T) + r(q[1] + 1.2, 64, 7.6, 9, 1, q[0], '') + r(q[1] - .6, 56, 11.2, 4, 1.2, '#C98B5E', T); }).join('') + c(50, 69, 4.6, '#FFF', T) + ln('M54 67 q4 1 0 5', K, 1.2) +
        // glass counter full of cakes
        shade(36, 194, 44) + r(-6, 118, 82, 72, 4, '#E9B98A') + r(-2, 122, 74, 40, 2, '#FFF8EA', T) + ln('M-2 142 H72', '#C98B5E', 2) + cake(12, 141, .95, '#F7B7A9', '#E0525A') + cake(35, 141, .95, '#A9744F', '#F6C945') + cake(58, 141, .95, '#BFE3C9', '#E0525A') + croissant(12, 157, .72) + croissant(33, 157, .72) + c(52, 156, 4.8, '#F2A8B6', T) + c(52, 156, 1.6, '#FFF8EA', T) + c(64, 156, 4.8, '#B98A5E', T) + c(64, 156, 1.6, '#FFF8EA', T) + ln('M4 132 L16 122 M8 158 L40 124', '#fff', 3, .6) + r(-8, 113, 86, 7, 2.4, '#FFFDF8') + many(6, function (i) { return ln('M' + (4 + i * 13) + ' 168 V186', '#D49A66', 1.6); }) + c(37, 177, 7.6, '#FFF8EA', T) + croissant(37, 177, .48) +
        // brick oven with copper hood
        p('M160 146 V96 C160 66 228 66 228 96 V146 Z', '#F2B48C') + many(6, function (j) { return many(6, function (i) { return ln('M' + (164 + i * 12 + (j % 2) * 5) + ' ' + (88 + j * 10) + ' h7', '#DE9367', 1.6, .8); }); }) + p('M176 76 L184 40 H206 L214 76 Z', '#E7A06A', T) + r(186, 0, 18, 41, 0, '#E7A06A', T) + r(182, 36, 26, 6, 2, '#F6C79A', T) + ln('M190 48 L186 70', '#FFE3C6', 3) + glow('jb1g', 194, 122, 42, '#FFC65C', .8) + p('M170 146 V116 C170 94 218 94 218 116 V146 Z', '#8A4F43') + p('M181 143 C177 130 187 128 186 117 C194 122 193 129 197 132 C199 126 202 124 202 120 C210 128 213 137 207 143 Z', '#FF9A3C', '') + p('M189 143 C187 135 193 133 193 128 C199 133 203 139 200 143 Z', '#FFE68C', '') + r(164, 143, 60, 6, 2, '#FFE0C2') +
        shade(204, 194, 26) + p('M182 160 H224 L220 190 H186 Z', '#D9A066') + many(3, function (j) { return ln('M' + (185 + j) + ' ' + (167 + j * 7) + ' H' + (222 - j), '#B27A44', 1.3); }) + bread(194, 157, .85, -18) + bread(210, 155, .85, 14) + r(180, 158, 46, 5, 2, '#EBBE86', T);
    } },
    { name: 'Florist', glow: '#FFE0DA', clues: ['Everything smelled so sweet...', '...and I tied a ribbon around some sunflowers!'], art: function () {
      // an elegant flower shop: open garden doors under a rose garland, wisteria, and a few big bunches
      function peony(x, y, k, f, d, l) { return at(x, y, k, many(7, function (i) { var a = i * .8976 + .3; return c((6 * Math.cos(a)).toFixed(1), (6 * Math.sin(a)).toFixed(1), 4.7, f, 'stroke="' + d + '" stroke-width="1.1"'); }) + many(5, function (i) { var a = i * 1.2566; return c((3 * Math.cos(a)).toFixed(1), (3 * Math.sin(a)).toFixed(1), 3.7, l, 'stroke="' + d + '" stroke-width=".9"'); }) + c(0, 0, 2.7, f, 'stroke="' + d + '" stroke-width=".9"') + p('M-1.3 .4 q1.3 -2 2.6 0', 'none', 'stroke="' + d + '" stroke-width=".9" stroke-linecap="round"')); }
      var PINK = ['#F9B4BC', '#CF6F80', '#FFD9DC'], CREAM = ['#FFF1DC', '#D3A978', '#FFFBF2'], CORAL = ['#FA9E88', '#C75F4C', '#FFC8B8'], LILAC = ['#CDB9F2', '#8E74C4', '#E6DAFB'];
      function bloom(x, y, k, q) { return peony(x, y, k, q[0], q[1], q[2]); }
      function leaf(x, y, k, turn, f) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ') scale(' + k + ')">' + p('M0 0 C-7 -6 -6 -16 0 -22 C6 -16 7 -6 0 0 Z', f || '#7DB98C', 'stroke="#4C8A62" stroke-width="1"') + ln('M0 -2 V-17', '#4C8A62', .8) + '</g>'; }
      function sunny(x, y, k) { return at(x, y, k, many(14, function (i) { return '<ellipse cx="0" cy="-10.4" rx="3" ry="6.4" fill="' + (i % 2 ? '#FFD24A' : '#FFC02E') + '" stroke="#D08A1C" stroke-width=".9" transform="rotate(' + i * 25.7 + ')"/>'; }) + c(0, 0, 6.6, '#8B5A3A', 'stroke="#5E3A28" stroke-width="1.2"') + many(9, function (i) { return c((3.8 * Math.cos(i * .7)).toFixed(1), (3.8 * Math.sin(i * .7)).toFixed(1), .8, '#C98B55', ''); }) + c(0, 0, 1, '#C98B55', '')); }
      function wisteria(x, y, n, k) { return ln('M' + x + ' ' + (y - 8) + ' V' + (y + n * 3), '#6BA77C', 1.2) + many(n, function (j) { var w = (1 - j / n) * 7 * k; return [-1, 0, 1].map(function (d) { return e((x + d * w * .8 + (mix(j, x) - .5) * 1.6).toFixed(1), (y + j * 4 * k + (d ? 0 : 1.6)).toFixed(1), 2.9 * k, 2.4 * k, ['#CDB9F2', '#B79CEB', '#E3D6FA'][(j + d + 3) % 3], ''); }).join(''); }); }
      function bush(x, y, k, q) { return at(x, y, k, e(0, -6, 17, 11, '#8CC892', '') + e(-9, -3, 9, 7, '#7DBD86', '') + e(9, -4, 10, 8, '#9DD3A0', '') + many(9, function (i) { return c(-14 + mix(i, x) * 28, -13 + mix(i, y) * 13, 2.4, q[i % 2 ? 0 : 2], ''); })); }
      return grad('jf1', '#DDEBD9', '#EEF5E8') + r(0, 0, 230, 204, 0, 'url(#jf1)', '') + [[5, 50], [175, 50]].map(function (q) { return r(q[0], 22, q[1], 72, 2, 'none', 'stroke="#C3D9C1" stroke-width="2"') + r(q[0] + 4, 26, q[1] - 8, 64, 1, 'none', 'stroke="#fff" stroke-width="1.2"') + r(q[0], 101, q[1], 32, 2, 'none', 'stroke="#C3D9C1" stroke-width="2"'); }).join('') + skirting('#fff') + floorTiles('#FFFBF4', '#F1E3D3', '#CDB79E') +
        // open garden doors
        p('M66 146 V70 C66 4 164 4 164 70 V146 Z', '#fff') + '<clipPath id="jf1c"><path d="M72 146 V70 C72 12 158 12 158 70 V146 Z"/></clipPath><g clip-path="url(#jf1c)">' + grad('jf1w', '#BCE6F6', '#FFF6E2') + r(70, 10, 92, 140, 0, 'url(#jf1w)', '') + sun('jf1s', 136, 42, 7) + cloud(98, 46, .9) + cloud(142, 62, .55) + p('M70 92 C88 78 104 90 120 82 C138 74 150 84 162 78 V150 H70 Z', '#C9E8C0', '') + p('M70 102 C92 92 112 104 162 94 V150 H70 Z', '#B2DCA9', '') + tree(84, 100, 1.15, '#F7C0C8') + tree(147, 98, 1.25, '#F9CDD2') + tree(102, 96, .6, '#8CC892') + tree(131, 94, .55, '#8CC892') +
        // fountain and path
        p('M108 118 C100 128 92 138 84 150 H146 C138 138 130 128 122 118 Z', '#FBEBCF', '') + e(115, 116, 14, 4, '#fff', T) + e(115, 115, 11, 2.6, '#A9DDEE', '') + r(113, 101, 4, 14, 1, '#fff', T) + e(115, 101, 7, 2.4, '#fff', T) + ln('M115 99 V92 M115 93 q-6 0 -7 7 M115 93 q6 0 7 7', '#8FD0E8', 1.5) + bush(80, 134, 1, PINK) + bush(150, 134, 1, CREAM) + bush(88, 118, .6, CREAM) + bush(142, 118, .6, PINK) + '</g>' + p('M72 146 V70 C72 12 158 12 158 70 V146', 'none', T) +
        // the two doors standing open
        p('M66 64 L50 58 V152 L66 146 Z', '#fff') + p('M62 70 L54 67 V98 L62 98 Z M62 103 L54 104 V130 L62 128 Z', '#D3ECF3', T) + p('M164 64 L180 58 V152 L164 146 Z', '#fff') + p('M168 70 L176 67 V98 L168 98 Z M168 103 L176 104 V130 L168 128 Z', '#D3ECF3', T) + c(63.6, 108, 1.5, '#E0B565', T) + c(166.4, 108, 1.5, '#E0B565', T) +
        // rose garland over the arch
        many(17, function (i) { var a = Math.PI * (i + .5) / 17, x = 115 - 50 * Math.cos(a), y = 67 - 50 * Math.sin(a); return leaf(x.toFixed(1), y.toFixed(1), .58, (i * 10.6 - 90 + (i % 2 ? 38 : -30)).toFixed(0), i % 2 ? '#8FC79A' : '#6FAF80'); }) + many(11, function (i) { var a = Math.PI * (i + .5) / 11, x = 115 - 49 * Math.cos(a), y = 67 - 49 * Math.sin(a); return bloom(x.toFixed(1), y.toFixed(1), i === 5 ? .9 : .6 + (i % 2) * .16, [PINK, CREAM, CORAL][i % 3]); }) +
        // wisteria in the corners
        r(0, 0, 230, 6, 0, '#fff', T) + [[8, 14, 9, 1], [22, 12, 6, .9], [36, 13, 8, .95], [50, 11, 4, .8], [222, 14, 9, 1], [208, 12, 6, .9], [194, 13, 8, .95], [180, 11, 4, .8]].map(function (q) { return wisteria(q[0], q[1], q[2], q[3]) + leaf(q[0] + 4, 14, .42, 120) + leaf(q[0] - 4, 14, .42, -120, '#8FC79A'); }).join('') +
        // left: tall sunflowers and one big bucket of peonies
        shade(34, 195, 42) + ln('M8 152 L4 191 M40 152 L44 191 M7 174 H42', '#C99763', 3.2) + r(-2, 147, 50, 6, 2, '#E8C292') + ln('M20 122 C18 108 12 98 10 88 M24 122 V80 M28 122 C30 108 36 100 40 92', '#5E9F70', 2.6) + leaf(18, 116, .8, -58) + leaf(30, 114, .8, 52, '#8FC79A') + leaf(24, 106, .7, -34) + sunny(8, 86, .98) + sunny(41, 90, .92) + sunny(24, 72, 1.14) + p('M11 120 H37 C41 130 39 142 33 147 H15 C9 142 7 130 11 120 Z', '#A9C8E8') + ln('M14 126 C12 132 13 138 16 142', '#fff', 2.4, .9) + r(9, 117, 30, 5, 2, '#C6DCF2', T) +
        [[38, 160, -62], [46, 152, -30], [56, 149, 0], [66, 152, 30], [74, 161, 62]].map(function (q, i) { return leaf(q[0], q[1] + 6, .72, q[2], i % 2 ? '#8FC79A' : '#6FAF80'); }).join('') + bloom(42, 162, .92, CREAM) + bloom(70, 162, .92, CORAL) + bloom(49, 152, .92, PINK) + bloom(64, 152, .92, CREAM) + bloom(56, 163, 1.08, PINK) + p('M36 170 H77 L72 193 H41 Z', '#F4F7F8') + ln('M39 178 H74', '#B9C9D2', 1.6) + p('M50 183 h13 v6 h-13 Z', '#F9B4BC', T) + r(34, 167, 45, 5, 2, '#fff', T) +
        // right: counter with the sunflower bouquet and its ribbon
        shade(196, 195, 38) + r(162, 146, 76, 45, 2, '#A9CFB1') + many(3, function (i) { return r(168 + i * 21, 153, 17, 32, 1.6, '#C6E1CB', 'stroke="#7FAE90" stroke-width="1.2"'); }) + r(157, 139, 80, 8, 2.4, '#FFFDF8') + ln('M168 143 C176 145 180 141 190 144 M204 142 q8 3 16 0', '#D9DDD8', 1.2) +
        leaf(186, 112, .8, -56) + leaf(222, 112, .8, 56, '#8FC79A') + leaf(196, 98, .72, -20, '#8FC79A') + leaf(213, 98, .72, 20) + sunny(190, 105, .82) + sunny(218, 105, .82) + sunny(204, 95, .98) + bloom(197, 112, .62, CREAM) + bloom(211, 112, .62, CREAM) + p('M184 113 C190 119 198 115 204 119 C210 115 218 119 224 113 L211 139 H197 Z', '#FFF4E2') + p('M204 119 L198 139 H210 Z', '#F3DFC0', T) + p('M204 129 C194 121 187 124 189 130 C190 136 198 134 204 129 Z M204 129 C214 121 221 124 219 130 C218 136 210 134 204 129 Z', '#FA9E88', T) + p('M202 131 L196 143 L200 142 L204 133 L208 142 L212 143 L206 131 Z', '#FA9E88', T) + c(204, 129, 2.8, '#FFC8B8', T) +
        r(163, 128, 13, 11, 2, '#CDB9F2', T) + e(169.5, 128, 6.5, 2.4, '#E6DAFB', T) + e(169.5, 128, 2, .8, '#8E74C4', '') + p('M176 134 C182 134 180 142 178 146 C176 152 182 154 180 160', 'none', 'stroke="#B79CEB" stroke-width="2.4" stroke-linecap="round"') +
        // fallen petals
        [[88, 158, 20], [142, 162, -30], [150, 186, 40], [92, 190, -10], [128, 152, 60]].map(function (q, i) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="3" ry="1.7" fill="' + (i % 2 ? '#FFC8B8' : '#F9B4BC') + '" transform="rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')"/>'; }).join('');
    } },
    { name: 'Teacher', glow: '#FFE7A6', clues: ['I was holding a piece of chalk...', '...and everyone put their hands up!'], art: function () {
      // a sunny classroom full of things children made
      return grad('jt1', '#FFF0C4', '#FFF9E4') + r(0, 0, 230, 204, 0, 'url(#jt1)', '') + many(30, function (i) { return c((i % 10) * 25 + (Math.floor(i / 10) % 2) * 12, 24 + Math.floor(i / 10) * 26, 1.3, '#F7D98C', ''); }) + r(0, 106, 230, 34, 0, '#BFE0D0', '') + ln('M0 106 H230', '#8FC3AC', 3) + skirting('#E7BE8B') + floorWood('#F0CE9E', '#D9AF78', '#B98C5B') +
        // alphabet and bunting
        r(0, 0, 230, 13, 0, '#fff', T) + '<g font-family="Fredoka,sans-serif" font-weight="700" font-size="9.5" text-anchor="middle">' + 'ABCDEFGHIJKLM'.split('').map(function (l, i) { return '<text x="' + (9 + i * 17.7) + '" y="10" fill="' + ['#E5705F', '#4F9AC9', '#E3A32C', '#57A77E'][i % 4] + '">' + l + '</text>'; }).join('') + '</g>' +
        // chalkboard
        r(56, 22, 118, 72, 3, '#CF9A62') + r(61, 27, 108, 62, 1.6, '#5C9E87', T) + p('M61 74 C90 66 120 86 169 72 V89 H61 Z', 'rgba(255,255,255,.08)', '') + '<g fill="#FFFDF2" font-family="Fredoka,sans-serif" font-weight="600"><text x="68" y="44" font-size="13">Hello!</text><text x="68" y="62" font-size="13">2 + 3 = 5</text></g>' + ln('M68 48 h36', '#FFE08A', 1.4) + ln('M134 62 V48 L146 37 L158 48 V62 Z M143 62 V53 H149 V62', '#FFE9A8', 1.6) + c(161, 35, 3.6, 'none', 'stroke="#FFD96B" stroke-width="1.5"') + ln('M126 62 v-7 M126 55 c-6 -1 -5 -9 0 -9 c5 0 6 8 0 9', '#BFF0CE', 1.6) + [0, 1, 2, 3].map(function (i) { return at(74 + i * 12, 76, .34, p(star, ['#FFE08A', '#FFB5A4', '#BDE6F7', '#fff'][i], '')); }).join('') + r(94, 90, 42, 5, 2, '#E5B47C', T) + ln('M100 89.4 h7 M110 89.4 h5', '#fff', 2.6) + ln('M120 89.4 h6', '#FFB5A4', 2.6) +
        // window with a tree, clock, pictures
        r(4, 22, 44, 52, 2, '#fff') + grad('jt1w', '#BFE6F7', '#EAF7E4') + r(8, 26, 36, 44, 1, 'url(#jt1w)', T) + cloud(18, 36, .5) + p('M8 58 C18 52 30 60 44 54 V70 H8 Z', '#A8D79A', '') + tree(32, 62, .95, '#7FC48B') + ln('M26 26 V70 M8 47 H44', '#fff', 2.6) + p('M2 20 H20 C18 38 12 50 4 54 Z', '#F7B59E', T) + p('M50 20 H32 C34 38 40 50 48 54 Z', '#F7B59E', T) + ln('M0 20 H52', '#CF9A62', 3) + r(2, 73, 48, 4, 1, '#E5B47C', T) + leafy(26, 71, .32, '#EE9A74') +
        c(202, 34, 13, '#fff') + many(12, function (i) { return c(202 + 9.8 * Math.cos(i * .5236), 34 + 9.8 * Math.sin(i * .5236), .8, K, ''); }) + ln('M202 34 V26 M202 34 L207 37', K, 1.7) + ln('M182 56 H228', '#B98C5B', 1.3) + [[184, '#FFD9CC'], [200, '#DDEBFA'], [216, '#E3F4DC']].map(function (q, i) { return r(q[0], 58, 13, 17, .8, q[1], T) + r(q[0] + 5, 54.6, 3, 5, .6, '#E5705F', '') + (i === 0 ? c(q[0] + 6.5, 66, 3.6, '#F6C945', '') : i === 1 ? p('M' + (q[0] + 2.4) + ' 72 v-5 l4 -4 l4 4 v5 Z', '#5E9ED0', '') : p('M' + (q[0] + 6.5) + ' 71 c-7 -5 -4 -10 0 -6 c4 -4 7 1 0 6 Z', '#E5705F', '')); }).join('') +
        // bookcase on the right
        r(180, 84, 50, 64, 2, '#D9A66E') + [[103, 3], [122, 8], [142, 14]].map(function (q) { return r(184, q[0] - 16, 44, 16, 0, '#F7E3C0', T) + books(185, q[0], q[1] === 8 ? 24 : 42, q[1]); }).join('') + c(219, 115, 5.6, '#F0A067', T) + p('M213.6 115 h11 M219 109.4 v11', 'none', 'stroke="#fff" stroke-width="1.2"') +
        // desk: globe, books, apple, pencils
        shade(36, 195, 44) + r(-6, 142, 84, 7, 2, '#E5B47C') + r(-2, 149, 76, 42, 2, '#D09A62') + r(4, 154, 30, 14, 1.6, '#E5B47C', T) + r(4, 172, 30, 14, 1.6, '#E5B47C', T) + r(39, 154, 30, 32, 1.6, '#E5B47C', T) + c(19, 161, 1.8, '#fff', T) + c(19, 179, 1.8, '#fff', T) + c(43, 170, 1.8, '#fff', T) + ln('M16 142 V136 M7 142 H25', '#B9793F', 3) + p('M4 108 C-3 124 10 139 28 133', 'none', 'stroke="#E0A24A" stroke-width="3" stroke-linecap="round"') + c(17, 119, 14.5, '#7CC3E8') + p('M6 113 C11 105 19 109 18 114 C15 120 9 119 6 113 Z M19 120 C27 116 31 122 26 128 C22 132 18 126 19 120 Z M20 107 l5 1 l-1 4 Z', '#8FD08F', '') + ln('M9 125 q8 4 16 1', '#fff', 1.4, .7) + c(17, 119, 14.5, 'none') + r(34, 135, 26, 7, 1.2, '#E5705F', T) + r(36, 128, 23, 7, 1.2, '#5E9ED0', T) + r(35, 121, 24, 7, 1.2, '#F2C14E', T) + ln('M38 138.6 h12 M40 131.6 h10 M39 124.6 h11', '#fff', 1.2) + p('M47 120 C40 121 39 111 44 109 C46 108 46.6 110 47 110 C47.6 110 49 108 51 109 C56 112 54 121 47 120 Z', '#E5574D', T) + ln('M47 110 q0 -4 3 -5', '#7A4A2B', 1.5) + p('M50 107 q5 -4 7 -1 q-3 4 -7 1', '#7CC48F', T) + r(64, 130, 10, 12, 1.6, '#A9D4B4', T) + ln('M66 130 l-2 -9 M69 130 v-11 M72 130 l2 -9', '#F2A93C', 2) +
        // school desk and bag
        shade(200, 195, 32) + ln('M172 162 V191 M224 162 V191', '#7F9DB8', 3.6) + p('M164 162 H232 L226 151 H170 Z', '#F9DDAE') + p('M180 158 L194 154 L208 158 L207 152 L194 149 L182 152 Z', '#fff', T) + ln('M194 154 V149', K, 1) + ln('M212 158 L222 152', '#E5705F', 2.4) + p('M184 190 V176 C184 168 206 168 206 176 V190 Z', '#7CB7DE') + r(188, 179, 14, 9, 2, '#A9D3EE', T) + ln('M190 171 q5 -6 10 0', K, 1.6);
    } },
    { name: 'Doctor', glow: '#C5F5F0', clues: ['I heard a tiny heartbeat... boom, boom...', '...and I put a bandage on a teddy bear!'], art: function () {
      // a gentle children's clinic: painted clouds and hills on the wall, everything clean and round
      return grad('jd1', '#CFEFF7', '#F1FBF7') + r(0, 0, 230, 204, 0, 'url(#jd1)', '') + cloud(60, 26, 1) + cloud(150, 20, .8) + cloud(118, 98, .6) + p('M0 118 C30 96 62 112 92 104 C128 94 160 114 230 96 V146 H0 Z', '#D3F0DA', '') + p('M0 128 C50 114 96 132 140 120 C180 110 206 122 230 118 V146 H0 Z', '#B9E5C9', '') + many(9, function (i) { var x = 84 + mix(i, 1) * 80, y = 126 + mix(i, 2) * 9; return c(x, y, 1.8, i % 2 ? '#fff' : '#FFD9A8', ''); }) + skirting('#fff') + floorTiles('#F6FCFD', '#CDE9EF', '#8DBFCB') +
        // window
        r(82, 14, 66, 62, 5, '#fff') + grad('jd1w', '#AEDFF5', '#EFF9F2') + r(87, 19, 56, 52, 3, 'url(#jd1w)', T) + sun('jd1s', 131, 32, 5.4) + cloud(102, 34, .7) + many(7, function (i) { return r(88 + i * 8, 71 - 12 - mix(i, 6) * 13, 7, 12 + mix(i, 6) * 13, 0, i % 2 ? '#BCD8EA' : '#CDE4F0', ''); }) + tree(97, 70, .5, '#8ACB90') + tree(135, 70, .6, '#8ACB90') + ln('M115 19 V71', '#fff', 3) + r(78, 74, 74, 5, 2, '#fff', T) + leafy(100, 72, .36, '#F7B59E') + r(122, 66, 5, 8, 1, '#F2C14E', T) + r(129, 63, 5, 11, 1, '#5E9ED0', T) +
        // giraffe height chart
        r(66, 60, 11, 86, 2, '#FFE8A8', T) + many(9, function (i) { return ln('M66 ' + (68 + i * 9) + ' h' + (i % 2 ? 4 : 7), '#C98F3C', 1.3); }) + p('M68 60 C66 50 70 44 76 46 L83 49 C85 52 82 55 78 54 L77 60 Z', '#FFD978', T) + ln('M71 45 V40 M75 45 V40', K, 1.3) + c(71, 39, 1.4, '#C98F3C', T) + c(75, 39, 1.4, '#C98F3C', T) + c(75, 50, 1, K, '') + c(73, 74, 1.8, '#E5A94A', '') + c(74, 97, 1.8, '#E5A94A', '') + c(73, 119, 1.8, '#E5A94A', '') +
        // cabinet with jars
        r(2, 24, 56, 62, 3, '#fff') + r(6, 28, 48, 24, 1.6, '#DDF3F4', T) + r(6, 57, 48, 24, 1.6, '#DDF3F4', T) + [['#F7A79C', 9], ['#FFD978', 20], ['#A9D4F2', 31], ['#B9E5C9', 42]].map(function (q) { return r(q[1], 36, 9, 16, 2, '#fff', T) + r(q[1] + 1, 42, 7, 9, 1, q[0], '') + r(q[1] - .4, 33, 9.8, 4, 1, '#5CC0BD', T); }).join('') + r(9, 66, 17, 15, 1.4, '#fff', T) + ln('M17.5 69.5 v8 M13.5 73.5 h8', '#EE6A60', 3) + many(3, function (i) { return r(30, 76 - i * 5, 20, 5, 1, ['#A9D4F2', '#fff', '#F7C8BE'][i], T); }) + ln('M30 28 V52 M30 57 V81', 'rgba(255,255,255,.9)', 1.6) +
        // heart monitor on its arm
        ln('M190 40 V20 H230', '#9FB9C8', 3.4) + r(162, 34, 58, 38, 5, '#fff') + r(167, 39, 48, 28, 2, '#3E8390', T) + many(3, function (i) { return ln('M167 ' + (46 + i * 7) + ' h48', '#5FA3AF', .8); }) + ln('M169 55 h9 l3 -7 l5 14 l4 -10 l3 3 h20', '#9AF7C6', 2.2) + p('M206 45 c-3 -4.4 -8 0 0 5.4 c8 -5.4 3 -9.8 0 -5.4 Z', '#FF8B80', '') +
        // trolley and stool
        shade(32, 195, 34) + ln('M8 128 V186 M54 128 V186', '#9FB9C8', 3.2) + r(3, 124, 56, 6, 2, '#fff') + r(3, 148, 56, 6, 2, '#fff') + r(3, 172, 56, 6, 2, '#fff') + c(8, 189, 3.8, '#7F98A8', T) + c(54, 189, 3.8, '#7F98A8', T) + r(10, 110, 9, 14, 1.6, '#F7C8BE', T) + r(9, 106.6, 11, 5, 1.4, '#fff', T) + c(30, 118, 5.6, '#FFE08A', T) + c(30, 118, 2.2, '#fff', T) + r(43, 108, 12, 16, 2, '#A9D4F2', T) + r(45, 103, 8, 6, 1.4, '#fff', T) + r(8, 134, 22, 14, 2, '#F7C8BE', T) + ln('M19 137 v8 M15 141 h8', '#fff', 2.6) + e(43, 144, 9, 4.4, '#fff', T) + r(9, 160, 44, 12, 2, '#FFE08A', T) + ln('M14 166 h34', '#E0B23F', 1.8) +
        // bed with teddy, lamp, curtain
        p('M216 76 H230 V150 H214 C218 126 213 104 216 76 Z', '#BFE5F2', T) + ln('M222 78 V148', '#93CBDF', 1.6) + shade(194, 195, 42) + ln('M160 166 V190 M224 166 V190', '#9FB9C8', 4) + r(152, 150, 80, 17, 5, '#fff') + r(152, 158, 80, 9, 3, '#8ED6D2', T) + r(204, 122, 28, 28, 7, '#fff') + ln('M209 128 q8 -3 16 0', '#D5E6EE', 1.6) + bearFace(188, 122, .98, '#E0A768') + p('M158 151 C156 130 214 130 222 151 Z', '#FBDD84') + [[170, 146], [184, 142], [198, 142], [210, 147]].map(function (q, i) { return at(q[0], q[1], .3, p(star, i % 2 ? '#fff' : '#F2A93C', '')); }).join('') + ln('M177 111 l11 -5', '#fff', 6) + ln('M177 111 l11 -5', '#F7C8BE', 2.4) + p('M172 135 c-6 -2 -8 5 -2 7 M206 135 c6 -2 8 5 2 7', '#E0A768', T);
    } },
    { name: 'Fashion Designer', glow: '#FFE3C6', clues: ['There were ribbons and sparkly cloth everywhere...', '...and the whole crowd clapped for my dress!'], art: function () {
      // a Paris atelier: panelled walls, a chandelier, a rail of clothes and a gown in the light
      function garment(x, f, g, kind) { return ln('M' + x + ' 50 v4', K, 1.3) + p('M' + (x - 7) + ' 59 L' + x + ' 54 L' + (x + 7) + ' 59', 'none', T) + (kind === 1 ? p('M' + (x - 5) + ' 58 H' + (x + 5) + ' L' + (x + 4) + ' 70 L' + (x + 10) + ' 98 Q' + x + ' 103 ' + (x - 10) + ' 98 L' + (x - 4) + ' 70 Z', f, T) + ln('M' + (x - 4) + ' 70 h8', g, 2) + ln('M' + (x - 3) + ' 76 L' + (x - 5) + ' 98 M' + (x + 3) + ' 76 L' + (x + 5) + ' 98', g, 1) : p('M' + (x - 8) + ' 60 L' + (x - 3) + ' 57 H' + (x + 3) + ' L' + (x + 8) + ' 60 L' + (x + 9) + ' 86 H' + (x + 5) + ' V90 H' + (x - 5) + ' V86 H' + (x - 9) + ' Z', f, T) + ln('M' + x + ' 58 V90', g, 1.2) + c(x + 2, 68, 1, g, '') + c(x + 2, 76, 1, g, '')); }
      return grad('js1', '#FBEFE6', '#FFF8F0') + r(0, 0, 230, 204, 0, 'url(#js1)', '') + [[4, 48], [58, 114], [178, 48]].map(function (q) { return r(q[0], 14, q[1], 88, 2, 'none', 'stroke="#EBCFB4" stroke-width="2"') + r(q[0] + 4, 18, q[1] - 8, 80, 1, 'none', 'stroke="#F3DFCB" stroke-width="1.3"'); }).join('') + r(0, 108, 230, 32, 0, '#F6E3D3', '') + ln('M0 108 H230', '#E3BE93', 2.4) + many(5, function (i) { return r(5 + i * 46, 114, 38, 20, 1, 'none', 'stroke="#EBCFB4" stroke-width="1.5"'); }) + r(0, 0, 230, 8, 0, '#EBCFB4', '') + many(24, function (i) { return c(5 + i * 9.8, 9, 3, '#EBCFB4', ''); }) + skirting('#fff') + floorWood('#F1D7B8', '#DDB88F', '#BE9568') +
        // tall arched window with drapes behind the rail, chandelier
        p('M84 106 V48 C84 14 146 14 146 48 V106 Z', '#fff') + grad('js1w', '#CBE9F7', '#FFF2DF') + p('M89 104 V49 C89 21 141 21 141 49 V104 Z', 'url(#js1w)', T) + p('M89 104 V84 l6 -5 v-6 h9 v9 h7 V66 l5 -5 l5 5 v18 h6 V74 h8 v8 h6 v22 Z', '#D9C9E8', '') + p('M112 84 L115 44 L118 84 L122 104 H108 Z', '#B9A7D3', '') + ln('M111 84 h8 M112.6 66 h4.8', '#fff', 1.2) + cloud(101, 46, .55) + cloud(131, 56, .5) + ln('M115 22 V104 M89 62 H141', '#fff', 2) + p('M78 22 C88 26 94 34 92 54 C90 76 84 92 82 106 H74 V22 Z', '#A9DCC5', T) + p('M152 22 C142 26 136 34 138 54 C140 76 146 92 148 106 H156 V22 Z', '#A9DCC5', T) + ln('M80 28 C84 50 80 80 78 104 M150 28 C146 50 150 80 152 104', '#7FC2A5', 1.4) + ln('M72 21 H158', '#E0B565', 3) + c(72, 21, 2.6, '#E0B565', T) + c(158, 21, 2.6, '#E0B565', T) +
        // rail of clothes
        ln('M172 50 H226 M176 50 V142 M222 50 V142 M170 142 H182 M216 142 H228', '#E0B565', 3) + garment(185, '#F6B7A6', '#fff', 1) + garment(196, '#8FB7DA', '#fff', 0) + garment(206, '#FBDD84', '#D99C2F', 1) + garment(216, '#C5AEEB', '#fff', 0) +
        // shelf of fabrics and hat boxes
        [46, 76].map(function (y) { return r(4, y, 48, 3.6, 1, '#E0B565', T); }).join('') + [['#F6B7A6', 8], ['#A9DCC5', 17], ['#FBDD84', 26], ['#8FB7DA', 35], ['#C5AEEB', 44]].map(function (q, i) { return r(q[1] - 3.6, 26 + (i % 2) * 3, 7.4, 20 - (i % 2) * 3, 2, q[0], T) + e(q[1], 26 + (i % 2) * 3, 3.7, 1.8, '#fff', T); }).join('') + r(8, 64, 20, 12, 1.4, '#FFF', T) + r(6.6, 61, 22.8, 5, 1.4, '#F6B7A6', T) + ln('M18 61 V76', '#F6B7A6', 2.4) + r(34, 66, 14, 10, 1.4, '#A9DCC5', T) + r(32.8, 63, 16.4, 4.6, 1.4, '#fff', T) +
        // gown on a round stand
        glow('js1g', 38, 130, 56, '#fff', .95) + e(38, 192, 40, 7, '#fff', T) + e(38, 189, 40, 7, '#F9E6D2', T) + ln('M38 170 V188', '#C98F4E', 3.4) + c(38, 78, 3.4, '#E0B565', T) + p('M35 82 H41 L42 90 C47 91 51 94 52 99 L46 112 H30 L24 99 C25 94 29 91 34 90 Z', '#FBE6D3', T) +
        // the golden ball gown: a wide bell skirt with draped layers, caught up with small roses
        p('M31 121 C16 128 3 150 -1 183 C5 189 11 184 17 188 C24 192 31 187 38 190 C45 187 52 192 59 188 C65 184 71 189 77 183 C73 150 60 128 45 121 Z', '#FFCB3D') +
        p('M0 178 C7 184 12 179 18 183 C25 187 31 182 38 185 C45 182 51 187 58 183 C64 179 69 184 76 178 L75 171 C68 177 63 172 57 176 C51 180 45 175 38 178 C31 175 25 180 19 176 C13 172 8 177 1 171 Z', '#FFE591', 'stroke="#D9952A" stroke-width="1"') +
        p('M4 160 C10 174 22 174 27 158 C31 174 45 174 49 158 C54 174 66 174 72 160 C67 143 57 128 45 121 H31 C19 128 9 143 4 160 Z', '#FFD75C', 'stroke="#D9952A" stroke-width="1.3" stroke-linejoin="round"') +
        ln('M6 157 C12 168 21 167 26 153 M28 153 C33 168 43 168 48 153 M50 153 C55 167 64 168 70 157 M9 152 C14 161 21 160 25 148 M30 148 C34 160 42 160 46 148 M51 148 C55 160 62 161 67 152', '#E8AC36', 1.1) +
        p('M14 142 C18 152 28 152 31 138 C34 150 42 150 45 138 C48 152 58 152 62 142 C57 131 51 125 45 121 H31 C25 125 19 131 14 142 Z', '#FFE27A', 'stroke="#D9952A" stroke-width="1.3" stroke-linejoin="round"') + ln('M17 140 C21 147 27 146 30 134 M33 135 C36 144 40 144 43 135 M46 134 C49 146 55 147 59 140', '#E8AC36', 1.1) + ln('M12 170 C14 160 18 152 21 148', '#FFF6CE', 2.2, .9) +
        [[27, 158], [49, 158], [4, 161], [72, 161]].map(function (q) { return p('M' + q[0] + ' ' + q[1] + ' l-4 9 l3.4 -1.6 M' + q[0] + ' ' + q[1] + ' l4 9 l-3.4 -1.6', '#FFD75C', 'stroke="#C98722" stroke-width="1"') + c(q[0], q[1], 3.6, '#F58E78', T) + p('M' + (q[0] - 1.6) + ' ' + q[1] + ' q1.6 -3 2.8 0 q-1 2 -2 .4', 'none', 'stroke="' + K + '" stroke-width=".8"'); }).join('') +
        // bodice, off-the-shoulder sleeves, a rose in the middle
        p('M26 102 C30 105 34 103 38 106 C42 103 46 105 50 102 C51 110 46 114 45 121 L38 126 L31 121 C30 114 25 110 26 102 Z', '#FFCB3D') + ln('M33 107 L36 122 M43 107 L40 122', '#D9952A', 1.1) +
        p('M38 105 C32 98 25 95 21 98 C17 102 20 108 25 108 C30 107 34 108 38 109 C42 108 46 107 51 108 C56 108 59 102 55 98 C51 95 44 98 38 105 Z', '#FFE591') + ln('M23 101 C28 100 33 103 37 107 M53 101 C48 100 43 103 39 107', '#E8AC36', 1.1) + c(38, 106.4, 3.4, '#F58E78', T) + p('M36.4 106.4 q1.6 -3 2.8 0 q-1 2 -2 .4', 'none', 'stroke="' + K + '" stroke-width=".8"') +
        many(12, function (i) { return at(8 + mix(i, 12) * 60, 150 + mix(i, 15) * 32, .13 + mix(i, 3) * .1, p(star, '#FFFBE6', '')); }) +
        // sewing table with sketches
        shade(196, 195, 36) + ln('M166 160 V191 M226 160 V191', '#B98C5B', 3.6) + r(158, 152, 76, 8, 2, '#EBC498') + r(170, 145, 50, 7, 2, '#F6B7A6') + p('M206 145 V131 H184 V135 H173 V124 C173 120 176 118 180 118 H211 C216 118 218 121 218 125 V145 Z', '#F6B7A6') + ln('M186 124 H204', '#fff', 2) + ln('M178.5 135 V144', '#8D93A8', 2) + c(221, 128, 5, '#E0B565', T) + r(196, 111, 7, 7, 1, '#66C9A4', T) + p('M160 152 C166 147 178 146 187 146 L186 160 C178 169 168 162 161 170 Z', '#8FB7DA', T) + many(4, function (i) { return c(166 + i * 5, 157 + (i % 2) * 3, 1, '#fff', ''); }) + r(192, 164, 22, 15, 1, '#fff', T) + p('M203 166 l-2 4 l-3 7 h10 l-3 -7 Z', '#C5AEEB', T);
    } },
    { name: 'Architect', glow: '#FFE0C2', clues: ['I had a white helmet and a pencil in my pocket...', '...and I was drawing a house as tall as the clouds!'], art: function () {
      // a bright studio high over the city: a wall of glass, a tiny model town, plans everywhere
      function tower2(x, y, w, h, f, g) { return r(x, y - h, w, h, 1, f, '') + many(Math.floor(h / 7), function (j) { return many(Math.floor(w / 5), function (i) { return r(x + 1.6 + i * 5, y - h + 3 + j * 7, 2.8, 3.8, .4, g, ''); }); }); }
      function block(x, y, w, h, d, f, g) { return p('M' + (x + w) + ' ' + y + ' l' + d + ' ' + (-d * .5) + ' v' + (-h) + ' l' + (-d) + ' ' + d * .5 + ' Z', g, T) + p('M' + x + ' ' + (y - h) + ' l' + d + ' ' + (-d * .5) + ' h' + w + ' l' + (-d) + ' ' + d * .5 + ' Z', '#FFFDF6', T) + r(x, y - h, w, h, 0, f, T) + many(Math.floor((h - 2) / 6), function (j) { return many(Math.max(1, Math.floor(w / 5)), function (i) { return r(x + 1.6 + i * 4.8, y - h + 2.6 + j * 6, 2.8, 3.2, .3, '#9CCBE8', ''); }); }); }
      return r(0, 0, 230, 204, 0, '#FBF6EC', '') +
        // glass wall and skyline
        grad('ja1', '#A9DDF3', '#FFF3DC') + r(54, 8, 176, 112, 0, 'url(#ja1)', '') + sun('ja1s', 196, 32, 8) + cloud(84, 30, 1) + cloud(142, 22, .8) + cloud(164, 48, .6) + many(13, function (i) { var h = 26 + mix(i, 3) * 34; return r(54 + i * 14, 120 - h, 12, h, 0, '#CFE3EE', ''); }) + tower2(60, 120, 18, 46, '#F9CDB4', '#fff') + tower2(81, 120, 14, 62, '#B8D9E8', '#fff') + tower2(98, 120, 20, 38, '#FBE3AE', '#fff') + tower2(121, 120, 15, 72, '#C6E3CC', '#fff') + p('M121 48 L128.5 36 L136 48 Z', '#A5D0B0', '') + ln('M128.5 36 V28', '#A5D0B0', 1.6) + tower2(139, 120, 22, 44, '#F6C1AC', '#fff') + tower2(164, 120, 15, 58, '#CDBDE6', '#fff') + p('M164 62 H179 L171.5 54 Z', '#B6A2D8', '') + tower2(182, 120, 24, 34, '#FBE3AE', '#fff') + tower2(209, 120, 18, 52, '#B8D9E8', '#fff') + many(11, function (i) { return tree(60 + i * 16.5, 122, .42 + mix(i, 8) * .2, i % 2 ? '#8FCB96' : '#A7D8A4'); }) + ln('M98 8 V120 M142 8 V120 M186 8 V120 M54 52 H230', '#6F8C86', 2.2) + r(54, 8, 180, 113, 0, 'none', 'stroke="#6F8C86" stroke-width="3.4"') + p('M60 116 L96 12 H112 L76 116 Z M150 116 L186 12 H194 L158 116 Z', 'rgba(255,255,255,.28)', '') +
        // sill, wooden slats, pinned drawings
        many(9, function (i) { return r(i * 6, 0, 4.4, 146, 1, '#E8BE8E', '') + ln('M' + (i * 6 + 4.6) + ' 0 V146', '#C99763', .9); }) + r(54, 120, 176, 7, 1, '#fff', T) + r(54, 127, 176, 13, 0, '#F3E7D4', '') + r(0, 0, 230, 7, 0, '#fff', T) + skirting('#fff') + floorWood('#EED3AE', '#D8B487', '#B98F62') +
        r(5, 18, 42, 32, 1, '#4F8FD0', T) + many(4, function (i) { return ln('M5 ' + (24 + i * 7) + ' h42 M' + (13 + i * 9) + ' 18 v32', '#fff', .5, .4); }) + ln('M12 44 V32 L20 25 L28 32 V44 Z M18 44 V37 H23 V44 M32 44 V28 H41 V44 M35 32 h3 M35 37 h3', '#fff', 1.4) + r(8, 56, 17, 22, .8, '#fff', T) + ln('M11 74 V64 L16.5 59 L22 64 V74 Z', '#E8795C', 1.3) + r(29, 55, 17, 22, .8, '#FFF3D6', T) + p('M32 73 C32 60 43 60 43 73 Z', 'none', 'stroke="#4F8FD0" stroke-width="1.3"') + ln('M31 73 h13', '#4F8FD0', 1.3) + [[26, 18], [16.5, 56], [37.5, 55]].map(function (q) { return c(q[0], q[1], 1.9, '#E8795C', T); }).join('') +
        pendant(80, 26, '#E8795C') + pendant(150, 20, '#F2C14E') + pendant(208, 27, '#6DB39A') +
        // drawing desk
        shade(36, 195, 44) + ln('M12 156 L4 191 M60 150 L68 191 M9 172 H63', '#B98556', 3.8) + p('M-6 154 L64 126 L76 146 L4 176 Z', '#F7DDB6') + p('M3 155 L56 134 L65 148 L12 169 Z', '#fff', T) + ln('M16 160 L20 151 L30 147 L38 152 M20 151 L23 158 M30 147 L34 155 M16 160 L38 152 M44 146 L50 143.6 L53 148 L47 150.6 Z', '#4F8FD0', 1.5) + ln('M42 156 L58 150', '#B8C7D6', 1.2) + p('M38 137 L52 131.6 L46 143 Z', 'rgba(120,205,180,.65)', T) + '<g transform="rotate(-24 18 146)">' + r(4, 144, 26, 4, .6, '#F2C14E', T) + many(6, function (i) { return ln('M' + (7 + i * 4) + ' 144 v2', K, .8); }) + '</g>' + ln('M66 130 L78 108 L62 92', '#6F8C86', 3) + c(78, 108, 2.6, '#F2C14E', T) + p('M64 88 L50 96 L58 107 L70 95 Z', '#6DB39A') + p('M52 99 L36 134 L62 130 L59 107 Z', 'rgba(255,241,176,.45)', '') +
        p('M-2 194 V176 H18 V194 Z', '#6DB39A', T) + [[1, -8], [6, 3], [11, -3], [15, 7]].map(function (q, i) { return '<g transform="rotate(' + q[1] + ' ' + q[0] + ' 176)">' + r(q[0] - 2.2, 156 + i * 2, 5, 22, 1.6, i % 2 ? '#CFE3F7' : '#fff', T) + '</g>'; }).join('') + r(-3, 174, 22, 5, 1.4, '#8CC9B2', T) +
        // the model town
        shade(196, 195, 38) + r(160, 160, 72, 30, 2, '#D9A878') + r(166, 165, 27, 20, 1.4, '#EBC498', T) + r(198, 165, 27, 20, 1.4, '#EBC498', T) + ln('M176 175 h8 M208 175 h8', '#B98556', 2.4) + p('M152 158 L166 140 H232 V158 Z', '#CBE8C6') + r(152, 157, 82, 5, 1.4, '#fff', T) + p('M160 158 L172 140 H178 L168 158 Z', '#F4ECDD', '') + block(202, 146, 12, 44, 7, '#fff', '#D7DEE8') + block(184, 148, 11, 26, 6, '#FFE9DA', '#F2C1A5') + block(218, 151, 11, 20, 5, '#FFF1C9', '#EBCB83') + block(196, 156, 13, 13, 5, '#E3F1EC', '#B5D5C9') + p('M179 156 v-9 l6 -6 l6 6 v9 Z', '#fff', T) + p('M177 148 l8 -8 l8 8', 'none', 'stroke="#E8795C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"') + r(183, 150, 4, 6, .4, '#E8795C', '') + [[174, 147], [214, 156], [226, 156], [176, 155]].map(function (q) { return ln('M' + q[0] + ' ' + q[1] + ' v-3', '#A9785A', 1.4) + c(q[0], q[1] - 6, 4, '#7CC48F', T); }).join('');
    } },
    { name: 'Engineer', glow: '#C9F1EE', clues: ['I typed a secret code, tap tap tap...', '...and a little robot woke up and waved at me!'], art: function () {
      // a bright coding studio: big screens, a wall of ideas, blinking computers and a friendly robot
      function code(x, y, w, n, seed) { return many(n, function (j) { var a = x + [0, 4, 8, 8, 4, 0, 4, 8][(j + seed) % 8], b = 6 + mix(j, seed) * (w * .34), d = 5 + mix(j, seed + 3) * (w * .24); return ln('M' + a + ' ' + (y + j * 4.6) + ' h' + b.toFixed(1), ['#FFB39F', '#8FF0C8', '#FFE08A', '#A9D4FF'][(j + seed) % 4], 1.9) + ln('M' + (a + b + 4).toFixed(1) + ' ' + (y + j * 4.6) + ' h' + d.toFixed(1), ['#fff', '#CDBDF8', '#8FF0C8'][(j + seed) % 3], 1.9); }); }
      return grad('jw1', '#D8F3F0', '#F6FCF7') + r(0, 0, 230, 204, 0, 'url(#jw1)', '') + ln('M0 20 H60 L70 30 H96 M230 96 H200 L190 106 H150 M150 0 V10 L160 20 H230 M0 104 H34 L44 114 H90', '#B5E2DD', 1.6) + [[96, 30], [150, 106], [90, 114]].map(function (q) { return c(q[0], q[1], 2.6, '#fff', 'stroke="#B5E2DD" stroke-width="1.6"'); }).join('') + skirting('#fff') + floorWood('#F3DDBF', '#DFBF95', '#BE976A') + rug(115, 178, 74, 17, '#FFC9B5', '#fff') +
        // window
        r(84, 14, 62, 56, 4, '#fff') + grad('jw1w', '#B4E0F7', '#FFF3DC') + r(89, 19, 52, 46, 2, 'url(#jw1w)', T) + sun('jw1s', 130, 30, 5) + cloud(103, 32, .7) + many(7, function (i) { var h = 12 + mix(i, 2) * 14; return r(89.6 + i * 7.4, 65 - h, 6.6, h, 0, ['#C5DCEC', '#F9D5C2', '#CFE8D2'][i % 3], ''); }) + ln('M115 19 V65 M89 42 H141', '#fff', 2.6) + r(80, 68, 70, 5, 1.6, '#fff', T) + leafy(97, 66, .36, '#FFB39F') + leafy(134, 66, .28, '#F6CF6B') +
        // glowing sign
        glow('jw1n', 32, 34, 40, '#FFB39F', .55) + '<g transform="translate(0 -8)">' + r(6, 20, 54, 30, 8, '#fff', T) + ln('M22 28 L14 35 L22 42 M44 28 L52 35 L44 42 M37 27 L29 43', '#FF7F66', 4) + ln('M22 28 L14 35 L22 42 M44 28 L52 35 L44 42 M37 27 L29 43', '#FFE3DA', 1.3) + ln('M16 20 V6 M50 20 V6', K, 1.2) + '</g>' +
        // ideas board with notes and a plan
        r(158, 12, 66, 48, 2.4, '#fff') + r(162, 16, 12, 11, .8, '#FFE08A', T) + r(177, 15, 12, 11, .8, '#FFC2B0', T) + r(163, 30, 12, 11, .8, '#BDEBD3', T) + r(178, 29, 12, 11, .8, '#C9DEFA', T) + ln('M164.6 20 h7 M164.6 23 h5 M179.6 19 h7 M179.6 22 h4 M165.6 34 h7 M165.6 37 h4 M180.6 33 h7 M180.6 36 h5', K, .8) + r(200, 17, 16, 8, 3, '#A9D4FF', T) + p('M208 30 l8 5.4 l-8 5.4 l-8 -5.4 Z', '#FFE08A', T) + r(194, 47, 12, 8, 1, '#BDEBD3', T) + r(211, 47, 11, 8, 1, '#FFC2B0', T) + ln('M208 25 V30 M204 38 L200 47 M212 38 L217 47', K, 1.1) + ln('M164 48 h20 M164 52 h14', '#A9B4C8', 1.4) +
        // computer tower with little lights
        r(196, 70, 34, 76, 3, '#8FA9DB') + many(5, function (i) { return r(200, 75 + i * 13, 27, 10, 1.6, '#DCE8FC', T) + c(204.5, 80 + i * 13, 1.6, ['#5FD39B', '#FFC94F', '#5FD39B', '#FF8F78', '#5FD39B'][i], '') + c(209, 80 + i * 13, 1.6, ['#FFC94F', '#5FD39B', '#5FD39B', '#FFC94F', '#8FA9DB'][i], '') + ln('M213.6 ' + (78 + i * 13) + ' h10 M213.6 ' + (82 + i * 13) + ' h10', '#8FA9DB', 1.3); }) + ln('M196 134 C186 134 190 143 178 143', '#FF8F78', 1.8) +
        // shelf over the desk
        r(4, 62, 62, 4, 1, '#E5B47C', T) + books(6, 62, 25, 31) + r(34, 52, 13, 10, 3, '#FFC94F', T) + c(38, 57, 1.3, K, '') + c(43, 57, 1.3, K, '') + ln('M40.5 52 v-3', K, 1.2) + c(40.5, 48, 1.4, '#FF8F78', T) + p('M52 62 V54 H62 V62 Z M55 54 q2 -4 4 0', '#BDEBD3', T) +
        // desk, two screens, keyboard, mug, chair
        shade(36, 195, 44) + r(42, 82, 34, 40, 3, '#fff') + r(45, 85, 28, 32, 1.6, '#47609E', T) + '<clipPath id="jw1c"><rect x="46" y="86" width="25" height="30"/></clipPath><g clip-path="url(#jw1c)">' + code(48, 90, 14, 6, 2) + '</g>' + ln('M59 122 V132', '#A9B4C8', 4) + r(-6, 74, 56, 42, 3.4, '#fff') + r(-2, 78, 48, 33, 1.8, '#3F5794', T) + r(-2, 78, 48, 5, 1, '#6F88C6', '') + c(2, 80.5, 1.1, '#FF8F78', '') + c(5.6, 80.5, 1.1, '#FFE08A', '') + c(9.2, 80.5, 1.1, '#8FF0C8', '') + code(3, 88, 40, 5, 0) + p('M16 116 H28 L30 130 H14 Z', '#DCE3EE', T) + r(8, 129, 28, 4, 1.6, '#DCE3EE', T) + r(-8, 138, 88, 7, 2.4, '#fff') + p('M8 137 L11 131.6 H42 L45 137 Z', '#F3F5FA', T) + ln('M13 133.4 H40 M12 135.4 H41', '#A9B4C8', 1) + e(51, 135.6, 3.8, 2.4, '#FF8F78', T) + r(62, 127, 10, 11, 1.6, '#FFC94F', T) + ln('M72 129.6 q5 2.6 0 6', K, 1.3) + ln('M65 124 q2 -3 0 -5 M69 124 q2 -3 0 -5', '#C2CCD8', 1.2) +
        r(-4, 145, 26, 45, 2, '#A9DEDA') + r(1, 150, 17, 9, 1.4, '#fff', T) + r(1, 163, 17, 9, 1.4, '#fff', T) + r(1, 176, 17, 9, 1.4, '#fff', T) + ln('M7 154.5 h5 M7 167.5 h5 M7 180.5 h5', '#5FA9A3', 1.8) + ln('M72 145 V191', '#A9B4C8', 4) + r(30, 146, 30, 21, 7, '#FF9F88') + ln('M35 151 q10 -3 20 0', '#FFD0C3', 2) + ln('M45 167 V180 M31 189 L45 180 L59 189', '#7A86A8', 3) + r(27, 168, 36, 7, 3.4, '#FF9F88') + c(31, 190, 2.4, '#7A86A8', T) + c(59, 190, 2.4, '#7A86A8', T) +
        // the robot, waving
        shade(188, 195, 30) + ln('M168 156 Q156 148 158 134', K, 6.4) + ln('M168 156 Q156 148 158 134', '#CFE0F5', 3.4) + c(158, 131, 5.4, '#FFC94F') + ln('M146 124 q-3 5 0 10 M170 122 q3 4 1 8', '#7FC6C0', 1.8) + ln('M208 156 Q218 162 214 174', K, 6.4) + ln('M208 156 Q218 162 214 174', '#CFE0F5', 3.4) + c(214, 176, 5, '#FFC94F') + r(168, 146, 40, 34, 9, '#fff') + r(176, 153, 24, 14, 4, '#BDEBD3', T) + p('M188 164 c-7 -4.4 -4.4 -9.6 0 -6 c4.4 -3.6 7 1.6 0 6 Z', '#FF7F66', '') + c(180, 173, 1.8, '#FFC94F', T) + c(188, 173, 1.8, '#FF8F78', T) + c(196, 173, 1.8, '#A9D4FF', T) + r(171, 179, 13, 12, 4, '#8FA9DB') + r(192, 179, 13, 12, 4, '#8FA9DB') + ln('M188 113 V104', K, 2) + c(188, 101, 4, '#FF8F78', T) + r(163, 121, 6, 13, 2.4, '#FFC94F', T) + r(207, 121, 6, 13, 2.4, '#FFC94F', T) + r(168, 112, 40, 32, 11, '#fff') + r(173, 117, 30, 21, 8, '#47609E', T) + c(182, 126, 3, '#9AF7DC', '') + c(194, 126, 3, '#9AF7DC', '') + ln('M184 132 q4 3 8 0', '#9AF7DC', 1.8);
    } },
    { name: 'Musician', glow: '#FFE0A6', clues: ['The lights went down... it was so quiet...', '...then I played one note and everybody cheered!'], art: function () {
      // a golden concert hall: painted arch, balconies, a sky ceiling, a full band on the stage
      return grad('jm1', '#FFF1DA', '#FFE4C6') + r(0, 0, 230, 204, 0, 'url(#jm1)', '') +
        // back of the stage: big shell with rays
        '<clipPath id="jm1c"><path d="M42 146 V74 C42 22 188 22 188 74 V146 Z"/></clipPath><g clip-path="url(#jm1c)">' + r(40, 20, 150, 130, 0, '#C9E6F2', '') + many(15, function (i) { var a = Math.PI * (i / 15), b = Math.PI * ((i + .5) / 15); return p('M115 140 L' + (115 - 150 * Math.cos(a)).toFixed(1) + ' ' + (140 - 150 * Math.sin(a)).toFixed(1) + ' L' + (115 - 150 * Math.cos(b)).toFixed(1) + ' ' + (140 - 150 * Math.sin(b)).toFixed(1) + ' Z', '#DDF1F8', ''); }) + many(5, function (i) { return p('M' + (115 - 26 - i * 13) + ' 146 a' + (26 + i * 13) + ' ' + (26 + i * 13) + ' 0 0 1 ' + (52 + i * 26) + ' 0', 'none', 'stroke="#F3D08B" stroke-width="' + (i === 4 ? 0 : 1.4) + '"'); }) + many(18, function (i) { return at(50 + mix(i, 1) * 130, 44 + mix(i, 2) * 52, .16 + mix(i, 3) * .16, p(star, '#FFF6CF', '')); }) + '</g>' +
        // golden arch
        p('M30 146 V72 C30 4 200 4 200 72 V146 H188 V74 C188 22 42 22 42 74 V146 Z', '#F3CD85') + p('M36 146 V73 C36 13 194 13 194 73 V146', 'none', 'stroke="#FFF1CC" stroke-width="2"') + many(13, function (i) { var a = Math.PI * (i + .5) / 13; return c(115 - 79 * Math.cos(a), 73 - 44.6 * Math.sin(a), 2.5, '#FFFBE8', T); }) + p('M105 24 C105 12 125 12 125 24 L121 33 H109 Z', '#FFE5A6', T) + ln('M112 27 V18 L119 16 V25', '#C0832F', 1.8) + c(110.6, 27, 1.9, '#C0832F', '') + c(117.6, 25, 1.9, '#C0832F', '') +
        // balconies
        [0, 1].map(function (s) { return '<g transform="' + (s ? 'translate(230 0) scale(-1 1)' : '') + '">' + [40, 84].map(function (y) { return p('M0 ' + (y - 26) + ' H20 C25 ' + (y - 14) + ' 25 ' + (y - 8) + ' 25 ' + y + ' H0 Z', '#C9685C', T) + p('M0 ' + (y - 26) + ' H14 C12 ' + (y - 12) + ' 6 ' + (y - 6) + ' 0 ' + (y - 5) + ' Z', '#F0907F', T) + c(14, y - 4, 4.4, '#FFE3C9', T) + p('M7.6 ' + (y + 2) + ' c0 -7 13 -7 13 0 Z', s ? '#8FB7DA' : '#A9D4B4', T) + p('M-2 ' + y + ' H28 C28 ' + (y + 10) + ' 20 ' + (y + 15) + ' -2 ' + (y + 15) + ' Z', '#FFF6E3', T) + ln('M0 ' + (y + 4) + ' H26', '#E0B565', 2) + p('M2 ' + (y + 6) + ' q6 8 12 0 q5 6 9 -1', 'none', 'stroke="#E0B565" stroke-width="1.4"'); }).join('') + '</g>'; }).join('') +
        // curtains gathered under the arch
        p('M42 146 V74 C42 58 56 46 74 40 C72 66 62 88 50 102 C52 118 54 134 56 146 Z', '#F2836F') + p('M188 146 V74 C188 58 174 46 156 40 C158 66 168 88 180 102 C178 118 176 134 174 146 Z', '#F2836F') + ln('M64 46 C62 68 54 86 46 98 M54 54 C52 70 48 82 44 90 M47 106 C48 120 49 134 50 145 M166 46 C168 68 176 86 184 98 M176 54 C178 70 182 82 186 90 M183 106 C182 120 181 134 180 145', '#D9614F', 1.5) + p('M43 100 C48 104 54 102 58 94 L60 99 C56 108 48 110 43 106 Z M187 100 C182 104 176 102 172 94 L170 99 C174 108 182 110 187 106 Z', '#F6D98C', T) +
        // chandelier light, stage
        p('M96 34 L58 150 H172 L134 34 Z', 'rgba(255,250,220,.42)', '') + floorWood('#E9B684', '#CF9560', '#A97142') + e(115, 176, 74, 20, 'rgba(255,246,208,.5)', '') +
        [[92, 72, .85, '#E79A2B'], [142, 66, .8, '#E5705F'], [116, 60, .62, '#6FA6CF'], [130, 92, .55, '#E79A2B']].map(function (q) { return at(q[0], q[1], q[2], ln('M0 0 V-18 L12 -21 V-3', q[3], 2.8) + e(-3.4, .6, 4.4, 3.2, q[3], '') + e(8.6, -2.4, 4.4, 3.2, q[3], '')); }).join('') +
        // grand piano
        shade(36, 194, 44) + p('M0 126 L10 88 C28 82 42 100 58 98 C70 97 74 106 74 116 V126 Z', '#8C78A3') + p('M7 124 L15 95 C28 90 42 107 58 105 C65 105 68 110 68 117 V124 Z', '#F6D9A0', T) + many(9, function (i) { return ln('M' + (14 + i * 6) + ' ' + (104 + i * 1.4) + ' V123', '#D9A95C', .9); }) + ln('M50 104 L44 125', '#F3C552', 2) + p('M26 126 V112 L44 112 V126 Z', '#fff', T) + ln('M29 116 h12 M29 119 h12 M29 122 h12', '#9A93AE', .9) + r(-4, 126, 82, 20, 5, '#7C6896') + ln('M2 130 H70', '#A998BC', 2) + r(2, 134, 70, 8.4, 1, '#FFFCF2', T) + many(17, function (i) { return ln('M' + (6 + i * 4) + ' 134 V142.4', '#B9B3C6', .7) + (i % 7 === 2 || i % 7 === 6 ? '' : r(4.8 + i * 4, 134, 2.4, 5, .3, '#5A4B6E', '')); }) + p('M4 146 L7 188 H12 L14 146 Z M62 146 L64 188 H69 L72 146 Z', '#7C6896', T) + c(9.6, 190, 2.8, '#F3C552', T) + c(66.6, 190, 2.8, '#F3C552', T) + r(24, 170, 30, 6, 3, '#E5705F', T) + ln('M28 176 V191 M50 176 V191', '#7C6896', 3) +
        // drums behind, guitar in front
        shade(196, 194, 34) + ln('M160 118 V160 M222 112 V160', '#A9AFC0', 1.8) + e(160, 118, 12, 3, '#F6D26B', T) + e(222, 111, 11, 3, '#F6D26B', T) + r(166, 126, 20, 15, 2, '#7CB7DE', T) + e(176, 126, 10, 3.4, '#fff', T) + r(194, 124, 20, 15, 2, '#7CB7DE', T) + e(204, 124, 10, 3.4, '#fff', T) + c(188, 158, 21, '#5E9ED0') + c(188, 158, 16.6, '#FFFCF2', T) + at(188, 158, .7, p(star, '#F2C14E', T)) + ln('M172 176 l-4 14 M204 176 l4 14', '#A9AFC0', 2.4) + ln('M214 172 L204 192 M214 172 L226 192', '#7C6896', 2.6) + guitar(214, 154, .92, 9);
    } },
    { name: 'Scientist', glow: '#C7F7DF', clues: ['Something was glowing green...', '...bubble, bubble... POP! It changed color!'], art: function () {
      // a wonder lab under a glass dome: planets overhead, twisting tubes, plants and bubbling jars
      return grad('jc1', '#DCE6FF', '#F5F8FF') + r(0, 0, 230, 204, 0, 'url(#jc1)', '') +
        // dome window
        '<clipPath id="jc1c"><path d="M52 104 V72 C52 10 178 10 178 72 V104 Z"/></clipPath><g clip-path="url(#jc1c)">' + grad('jc1w', '#A9D0F5', '#FCE9F0') + r(50, 14, 130, 92, 0, 'url(#jc1w)', '') + c(146, 44, 10, '#FFF9E3', '') + c(150, 41, 9, '#BFD9F5', '') + many(16, function (i) { return c(58 + mix(i, 1) * 114, 24 + mix(i, 2) * 44, .8 + mix(i, 3), '#fff', ''); }) + cloud(84, 58, .8) + cloud(150, 70, .6) + p('M52 92 C76 80 100 94 126 86 C146 80 164 88 178 84 V106 H52 Z', '#B5DFB9', '') + tree(66, 98, .7, '#8FCB96') + tree(166, 96, .8, '#8FCB96') + tree(152, 99, .5, '#A7D8A4') + '</g>' + ln('M115 26 V104 M52 72 H178 M84 32 V104 M146 32 V104', '#fff', 2.4) + p('M52 104 V72 C52 10 178 10 178 72 V104 Z', 'none', 'stroke="#8E9FD0" stroke-width="4.4"') + p('M52 104 V72 C52 10 178 10 178 72 V104 Z', 'none', 'stroke="#fff" stroke-width="1.4"') + r(47, 103, 136, 5, 1.6, '#fff', T) +
        // wall panels
        r(0, 112, 230, 28, 0, '#D2DDF8', '') + many(10, function (i) { return r(3 + i * 23, 116, 18, 20, 2, '#E3EAFC', 'stroke="#B4C4EC" stroke-width="1"'); }) + ln('M0 112 H230', '#A9BAE6', 2.4) + skirting('#fff') + floorTiles('#F7F9FF', '#D5DEF7', '#96A7D4') +
        // planets on strings
        [[72, 24, 5, '#F6B38C'], [92, 40, 6.6, '#8FD0A8'], [115, 28, 9, '#FFD978'], [138, 24, 4, '#F29B94'], [160, 38, 6, '#A9BDF2']].map(function (q, i) { return ln('M' + q[0] + ' 0 V' + (q[1] - q[2]), '#8E9FD0', 1) + c(q[0], q[1], q[2], q[3], T) + (i === 4 ? '<ellipse cx="160" cy="38" rx="11" ry="3" fill="none" stroke="#F6C27A" stroke-width="2" transform="rotate(-16 160 38)"/>' : '') + c(q[0] - q[2] * .3, q[1] - q[2] * .3, q[2] * .22, '#fff', ''); }).join('') +
        // shelf of samples
        [44, 76].map(function (y) { return r(2, y, 42, 4, 1, '#fff', T); }).join('') + [['#FF9F7D', 5], ['#7FE3B4', 15], ['#FFD978', 25], ['#C3A2FA', 35]].map(function (q) { return r(q[1], 22, 7.4, 22, 3.6, 'rgba(255,255,255,.85)', T) + r(q[1] + 1, 31, 5.4, 12, 2.6, q[0], '') + r(q[1] - .8, 19.6, 9, 4, 1, '#E5B47C', T); }).join('') + p('M5 76 V62 C5 52 21 52 21 62 V76 Z', 'rgba(255,255,255,.7)', T) + ln('M13 75 V66', '#4E9B66', 1.6) + p('M13 68 C7 67 6 62 7 60 C11 60 13 64 13 68 C13 64 15 60 19 60 C20 63 18 67 13 68 Z', '#7CC48F', T) + p('M27 76 L31 64 V57 H37 V64 L41 76 Z', 'rgba(255,255,255,.85)', T) + p('M28 75 L30.6 68 H37.6 L40 75 Z', '#FF9F7D', '') +
        // glowing tank
        glow('jc1t', 204, 74, 48, '#8FF5C8', .75) + r(184, 22, 40, 9, 3, '#A9BAE6', T) + r(189, 14, 30, 9, 3, '#C6D2F2', T) + r(187, 31, 34, 74, 2, 'rgba(225,255,242,.85)') + p('M187 46 q8.5 -5 17 0 q8.5 5 17 0 V105 H187 Z', '#79E5B7', '') + p('M200 105 C196 92 206 88 202 74 M206 105 C212 94 204 88 210 80', 'none', 'stroke="#43BD8C" stroke-width="2.6" stroke-linecap="round"') + many(12, function (i) { return c(191 + mix(i, 1) * 26, 52 + mix(i, 2) * 48, 1.2 + mix(i, 3) * 2.8, 'rgba(255,255,255,.75)', ''); }) + r(187, 31, 34, 74, 2, 'none') + ln('M192 36 V98', '#fff', 2.4, .8) + r(181, 105, 46, 11, 3, '#A9BAE6') + c(190, 110.5, 2, '#FF9F7D', '') + c(198, 110.5, 2, '#FFE08A', '') + r(205, 108, 16, 5, 1, '#fff', T) +
        // main bench: spiral tube, flasks, burner
        shade(36, 195, 44) + r(-6, 146, 84, 7, 2, '#fff') + r(-2, 153, 76, 38, 2, '#B9CAF0') + r(4, 158, 32, 28, 2, '#D7E1FA', T) + r(40, 158, 28, 12, 2, '#D7E1FA', T) + r(40, 174, 28, 12, 2, '#D7E1FA', T) + c(32, 172, 1.8, '#8E9FD0', T) + ln('M50 164 h8 M50 180 h8', '#8E9FD0', 2.2) + glow('jc1f', 18, 128, 28, '#C9A6FF', .7) + p('M12 104 V120 L-2 146 H38 L24 120 V104 Z', 'rgba(255,255,255,.85)') + p('M5 133 H31 L37.4 145 H-1.4 Z', '#B794FA', '') + p('M12 104 V120 L-2 146 H38 L24 120 V104 M9 104 H27', 'none') + c(12, 139, 2.2, '#fff', '') + c(22, 137, 1.6, '#fff', '') + c(28, 141, 1.4, '#fff', '') + c(17, 97, 3, 'rgba(183,148,250,.7)', '') + c(23, 90, 4, 'rgba(183,148,250,.5)', '') + p('M24 110 C36 110 34 100 42 100 C50 100 50 108 44 108 C38 108 38 114 46 114 C54 114 54 121 47 121 C41 121 42 127 50 128 L60 130', 'none', 'stroke="' + K + '" stroke-width="5" stroke-linecap="round"') + p('M24 110 C36 110 34 100 42 100 C50 100 50 108 44 108 C38 108 38 114 46 114 C54 114 54 121 47 121 C41 121 42 127 50 128 L60 130', 'none', 'stroke="#CFF7E4" stroke-width="2.8" stroke-linecap="round"') + r(58, 124, 15, 22, 3, 'rgba(255,255,255,.85)', T) + r(59.4, 134, 12.2, 11, 2, '#7FE3B4', '') + ln('M61 129 h4 M61 133 h3', '#8E9FD0', 1) + c(62, 118, 2, 'rgba(127,227,180,.9)', '') + c(68, 112, 2.8, 'rgba(127,227,180,.7)', '') +
        // microscope and plant table
        shade(196, 195, 34) + r(160, 156, 74, 6, 2, '#fff') + ln('M168 162 V191 M226 162 V191', '#8E9FD0', 3.6) + r(176, 170, 42, 5, 1, '#fff', T) + books(178, 170, 22, 21) + c(209, 164.6, 4.8, '#FFD978', T) + at(188, 134, .92, r(-15, 18, 32, 6, 2, '#fff') + p('M10 18 C22 6 18 -14 4 -15 L2 -9 C11 -8 13 4 3 12 V18 Z', '#fff') + '<g transform="rotate(-24)">' + r(-9, -24, 12, 26, 3, '#FF9F7D') + r(-7, -32, 8, 9, 1, '#6B7AA8', T) + r(-6, 2, 6, 6, 1, '#6B7AA8', T) + '</g>' + r(-13, 11, 18, 3, 1, '#6B7AA8', T)) + leafy(221, 147, .62, '#F6B38C');
    } },
    { name: 'Astronaut', glow: '#D3DCFF', clues: ['I was floating... I had no weight at all...', '...and the whole Earth looked as small as a ball!'], art: function () {
      // inside a space station: one huge round window, buttons and screens, and things floating about
      function screen(x, y, w, h, f, q) { return r(x, y, w, h, 2.4, '#fff', T) + r(x + 2.4, y + 2.4, w - 4.8, h - 4.8, 1.4, f, T) + q; }
      return grad('jo1', '#EEF1FF', '#DCE2FA') + r(0, 0, 230, 204, 0, 'url(#jo1)', '') + many(6, function (i) { return r(-2 + i * 40, 2, 36, 26, 4, '#F8FAFF', 'stroke="#C3CCF0" stroke-width="1.2"') + c(3 + i * 40, 7, 1, '#A9B4E0', '') + c(29 + i * 40, 7, 1, '#A9B4E0', ''); }) + r(0, 0, 230, 6, 0, '#C3CCF0', '') + ln('M12 3 H60 M90 3 H140 M170 3 H218', '#FFF9D6', 3) +
        // the window
        c(115, 76, 64, '#C3CCF0') + c(115, 76, 59, '#F8FAFF', T) + many(16, function (i) { return c(115 + 61.6 * Math.cos(i * .3927), 76 + 61.6 * Math.sin(i * .3927), 1.7, '#8792C9', ''); }) + '<clipPath id="jo1c"><circle cx="115" cy="76" r="53"/></clipPath><g clip-path="url(#jo1c)">' + grad('jo1w', '#6C7FDB', '#D9B8F2') + r(60, 20, 112, 112, 0, 'url(#jo1w)', '') + glow('jo1a', 84, 108, 46, '#FFC4E0', .7) + glow('jo1b', 148, 48, 40, '#A6F0F2', .65) + p('M60 106 C90 88 130 104 170 62 V76 C132 114 92 100 60 120 Z', 'rgba(255,255,255,.2)', '') + many(44, function (i) { return c(62 + mix(i, 1) * 108, 22 + mix(i, 2) * 108, .6 + mix(i, 3) * 1.1, i % 5 ? '#fff' : '#FFF0A8', ''); }) + [[78, 52], [146, 100], [120, 32]].map(function (q) { return at(q[0], q[1], .3, p(star, '#FFFBE0', '')); }).join('') +
        glow('jo1e', 104, 70, 40, '#fff', .7) + c(104, 70, 25, '#5FB2EE') + p('M86 56 C92 48 104 47 106 54 C104 61 98 60 96 68 C92 71 84 66 86 56 Z M110 66 C120 61 128 68 126 78 C122 87 114 84 114 77 C111 74 108 70 110 66 Z M92 82 C99 78 104 84 99 92 C94 91 90 87 92 82 Z M112 50 l6 3 l-2 5 l-5 -3 Z', '#86D492', '') + ln('M84 73 q8 -4 14 0 M104 60 q8 -3 14 1 M101 88 q7 -3 13 0 M94 50 q5 -2 9 0', '#fff', 2.6, .9) + p('M104 45 A25 25 0 0 1 104 95 A34 34 0 0 0 104 45 Z', 'rgba(50,60,150,.2)', '') + c(104, 70, 25, 'none') +
        c(147, 48, 8, '#F9CF9A', T) + '<ellipse cx="147" cy="48" rx="15" ry="3.8" fill="none" stroke="#F49A86" stroke-width="2.6" transform="rotate(-20 147 48)"/>' + c(138, 112, 6, '#EDEFFA', T) + c(136, 110, 1.4, '#C3CCE8', '') + c(140, 114, 1.1, '#C3CCE8', '') + ln('M70 36 L82 30', '#fff', 1.6) + c(70, 36, 1.4, '#fff', '') +
        '<g transform="rotate(-20 146 80)">' + r(140, 76, 12, 7, 1.6, '#fff', T) + r(126, 76.6, 12, 6, .6, '#8FB4F5', T) + r(154, 76.6, 12, 6, .6, '#8FB4F5', T) + ln('M138 79.6 h2 M152 79.6 h2 M146 76 v-4', K, 1.2) + '</g></g>' + c(115, 76, 53, 'none') + p('M74 58 C80 42 92 32 104 29', 'none', 'stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"') +
        // side walls: hatch wheel, locker, screens
        r(4, 34, 42, 58, 5, '#F8FAFF') + r(8, 38, 34, 50, 3, '#D6DDF7', T) + c(25, 56, 10, '#fff', T) + c(25, 56, 6, 'none', 'stroke="#F49A86" stroke-width="2.4"') + ln('M25 46 V66 M15 56 H35', '#F49A86', 2) + c(25, 56, 2.4, '#F9CF52', T) + r(13, 72, 24, 10, 2, '#fff', T) + c(18, 77, 2, '#7FD8A8', '') + c(25, 77, 2, '#F9CF52', '') + c(32, 77, 2, '#F49A86', '') +
        screen(184, 34, 42, 28, '#4C62B5', ln('M190 54 l6 -8 l5 5 l6 -11 l6 9 l6 -3', '#9AF7C6', 1.8) + c(215, 41, 2, '#FFE08A', '')) + screen(184, 66, 42, 26, '#DDF3FF', c(205, 79, 7.6, 'none', 'stroke="#5E7FD6" stroke-width="1.4"') + c(205, 79, 2.6, '#F9CF52', T) + c(212.6, 79, 1.9, '#5E7FD6', '')) +
        // floor and lit strip
        r(0, 146, 230, 58, 0, '#C9D2F4', '') + many(9, function (i) { return ln('M' + (115 + (i - 4) * 34) + ' 146 L' + (115 + (i - 4) * 62) + ' 204', '#AAB6E6', 1.4); }) + ln('M0 158 H230 M0 176 H230', '#AAB6E6', 1.4) + r(0, 142, 230, 5, 0, '#fff', T) + ln('M4 144.6 H226', '#FFE9A0', 1.6) +
        // control desks
        shade(34, 195, 42) + p('M-6 150 L-2 122 H68 L78 150 Z', '#fff') + r(-6, 150, 84, 40, 4, '#A9B7EE') + many(15, function (i) { return c(8 + (i % 5) * 10 + Math.floor(i / 5) * 1, 129 + Math.floor(i / 5) * 7, 2.6, ['#F49A86', '#F9CF52', '#7FD8A8', '#8FB4F5', '#C3A2FA'][(i * 3) % 5], T); }) + ln('M62 140 L66 126', K, 2.6) + c(66.6, 124, 3.6, '#F0705F', T) + r(2, 156, 34, 26, 3, '#D6DDF7', T) + many(4, function (j) { return ln('M7 ' + (162 + j * 5) + ' H31', '#8792C9', 1.8); }) + r(42, 156, 28, 11, 2, '#4C62B5', T) + ln('M46 163 q4 -6 8 0 t8 0 t5 -2', '#9AF7C6', 1.5) + r(42, 171, 28, 11, 2, '#D6DDF7', T) + c(49, 176.5, 2.4, '#F9CF52', T) + c(56, 176.5, 2.4, '#7FD8A8', T) + c(63, 176.5, 2.4, '#F49A86', T) +
        shade(198, 195, 36) + p('M160 150 L170 124 H234 V150 Z', '#fff') + r(158, 150, 78, 40, 4, '#A9B7EE') + p('M178 144 C178 128 206 128 206 144 Z', '#DDF3FF', T) + ln('M192 144 L200 135', '#F0705F', 1.8) + many(5, function (i) { return ln('M' + (181 + i * 5.4) + ' 141 v-1.6', K, .9); }) + many(6, function (i) { return r(211 + (i % 3) * 7, 131 + Math.floor(i / 3) * 7, 5, 5, 1, ['#7FD8A8', '#F9CF52', '#F49A86'][(i + 1) % 3], T); }) + r(166, 157, 28, 24, 3, '#D6DDF7', T) + at(180, 169, .62, p('M0 -14 C-7 -6 -7 4 -5 9 H5 C7 4 7 -6 0 -14 Z', '#fff', T) + p('M-5 3 L-10 10 H-5 Z M5 3 L10 10 H5 Z', '#F49A86', T) + c(0, -2, 2.6, '#8FB4F5', T)) + r(200, 157, 30, 11, 2, '#D6DDF7', T) + ln('M204 162.5 H226', '#F9CF52', 3) + r(200, 172, 30, 9, 2, '#D6DDF7', T) +
        // floating things
        '<g transform="rotate(-24 62 110)">' + r(56, 104, 12, 15, 2, '#F49A86', T) + r(58, 101, 8, 4, 1, '#fff', T) + ln('M59 111 h6', '#fff', 1.8) + '</g>' + '<g transform="rotate(30 172 108)">' + r(160, 106, 20, 4, .8, '#F9CF52', T) + p('M160 106 l-5 2 l5 2 Z', '#FFE9C9', T) + '</g>';
    } }
  ];
  function lobby() {
    // only seen through the glass of the closed doors, so it stays plain and soft
    return grad('jl1', '#EAF7F4', '#D3ECEA') + r(0, 0, 230, 204, 0, 'url(#jl1)', '');
  }

  // ----- Hoot, with a place for clothes (over the body) and a hat (over the head) -----
  var BODY = 'M 47 78 C 43 114, 56 138, 80 138 C 104 138, 117 114, 113 78 Z';
  var W = 'stroke="' + K + '" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';
  function wear(color, extra) { return '<g clip-path="url(#liftBody)">' + r(40, 76, 80, 66, 0, color, '') + (extra || '') + '</g>' + p(BODY, 'none', 'stroke="' + K + '" stroke-width="3.5" stroke-linejoin="round"'); }
  function coat(color, inner) { return wear(color, p('M66 76 L80 112 L94 76 Z', inner, W) + p('M80 112 V140', 'none', W) + c(87, 122, 2.2, K, '') + c(87, 131, 2.2, K, '')); }
  function apron(color, trim, extra) { return '<g clip-path="url(#liftBody)">' + p('M62 88 H98 L104 142 H56 Z', color, W) + p('M46 104 H60 M100 104 H114', 'none', W) + p('M58 126 H102', 'none', 'stroke="' + trim + '" stroke-width="5"') + '</g>' + (extra || ''); }
  var steth = p('M62 84 C62 104 80 104 80 112 M98 84 C98 100 82 102 80 112', 'none', 'stroke="' + K + '" stroke-width="3.6" stroke-linecap="round"') + c(80, 117, 6, '#CFC6E6', W);
  var WEAR = {
    'Baker': { body: apron('#fff', '#FF9DBB', '<g transform="translate(80 106) scale(.8)">' + p(heart, '#FF8FB4', W) + '</g>'), hat: p('M57 38 C36 30 42 6 60 11 C64 -5 96 -5 100 11 C118 6 124 30 103 38 Z', '#fff', W) + p('M56 34 C70 28 90 28 104 34 V44 C90 38 70 38 56 44 Z', '#FFC1DC', W) },
    'Florist': { body: apron('#8BD19A', '#fff', rose(80, 108, .9, '#FF8FB4', '#B8395C')), hat: e(80, 37, 46, 9, '#F6CF7A', W) + p('M56 35 C56 8 104 8 104 35 C92 40 68 40 56 35 Z', '#F9DC97', W) + p('M56 34 C68 39 92 39 104 34 V27 C92 32 68 32 56 27 Z', '#FF9DBB', W) + rose(98, 26, 1, '#FF6F91', '#B8395C') },
    'Teacher': { body: wear('#F2B53A', p('M64 76 L80 104 L96 76 Z', '#fff', W) + p('M80 104 V140', 'none', W) + c(86, 116, 2.4, '#8A5230', '') + c(86, 128, 2.4, '#8A5230', '')) + p('M80 90 L70 84 V97 Z M80 90 L90 84 V97 Z', '#2F7A62', W) + c(80, 90, 3.4, '#2F7A62', W), hat: p('M56 40 V26 C66 20 94 20 104 26 V40 C92 33 68 33 56 40 Z', '#35405E', W) + p('M80 4 L124 19 L80 34 L36 19 Z', '#46547A', W) + c(80, 19, 3, '#F3C552', W) + p('M80 19 L114 23 V38', 'none', 'stroke="#F3C552" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"') + p('M110 36 H118 L120 48 H108 Z', '#F3C552', W) },
    'Doctor': { body: coat('#fff', '#BFD8FA') + steth, hat: p('M46 47 C62 33 98 33 114 47', 'none', 'stroke="' + K + '" stroke-width="9" stroke-linecap="round"') + p('M46 47 C62 33 98 33 114 47', 'none', 'stroke="#9DB8F2" stroke-width="4" stroke-linecap="round"') + c(80, 32, 11, '#E8F4FF', W) + c(80, 32, 4, '#9DB8F2', '') },
    'Fashion Designer': { sleeve: '#F58E78', body: wear('#F58E78', p('M66 76 L72 142 H88 L94 76 Z', '#FFF9EE', W) + p('M63 76 L69 142 M97 76 L91 142', 'none', 'stroke="#F6D98C" stroke-width="3.6"') + p('M49 118 H62 M98 118 H111', 'none', 'stroke="#F6D98C" stroke-width="3.6" stroke-linecap="round"') + c(80, 118, 2.4, '#E0B565', '') + c(80, 128, 2.4, '#E0B565', '')) +
      '<g transform="translate(0 7)">' + p('M79 95 L69 114 L76 112 L80 98 L84 112 L91 114 L81 95 Z', '#66C9A4', W) + p('M80 93 C70 84 62 86 63 94 C64 101 73 100 80 93 Z M80 93 C90 84 98 86 97 94 C96 101 87 100 80 93 Z', '#8FDDBF', W) + c(80, 93, 3.8, '#66C9A4', W) + '</g>',
      hat: p('M44 47 C54 26 106 26 116 47', 'none', 'stroke="' + K + '" stroke-width="12" stroke-linecap="round"') + p('M44 47 C54 26 106 26 116 47', 'none', 'stroke="#FFF9EE" stroke-width="6.4" stroke-linecap="round"') + many(7, function (i) { var a = (i - 3) / 3; return c(80 + a * 32, 31.6 + a * a * 11, 1.7, '#E0B565', ''); }) +
        '<g transform="translate(103 27) rotate(18)">' + p('M0 0 C-13 -13 -23 -8 -21 1 C-20 10 -9 9 0 0 Z M0 0 C13 -13 23 -8 21 1 C20 10 9 9 0 0 Z', '#F58E78', W) + p('M-6 -1 L-14 -2 M6 -1 L14 -2', 'none', 'stroke="' + K + '" stroke-width="2" stroke-linecap="round"') + c(0, 0, 4.6, '#F6D98C', W) + '</g>' },
    'Architect': { sleeve: '#6FA3DC', body: wear('#6FA3DC', p('M64 76 L80 118 L96 76 Z', '#fff', W) + p('M80 118 V142', 'none', W) + p('M62 76 L56 95 L64 98 L62 102 L80 121 L68 84 Z M98 76 L104 95 L96 98 L98 102 L80 121 L92 84 Z', '#8DBBEA', W) + c(86, 126, 2.4, '#F6D98C', '')) + p('M80 96 L76.5 101 L80 116 L83.5 101 Z', '#F58E78', W) +
      p('M94 109 V103 M98 109 V101 M102 109 V104', 'none', 'stroke="' + K + '" stroke-width="5"') + p('M94 109 V103', 'none', 'stroke="#FFC94F" stroke-width="2.6"') + p('M98 109 V101', 'none', 'stroke="#F58E78" stroke-width="2.6"') + p('M102 109 V104', 'none', 'stroke="#fff" stroke-width="2.6"') + p('M91 108 H105 V117 Q98 121 91 117 Z', '#8DBBEA', W),
      hat: p('M50 42 C50 8 110 8 110 42 C92 35 68 35 50 42 Z', '#fff', W) + p('M61 20 C58 26 57 31 57 37 M99 20 C102 26 103 31 103 37', 'none', 'stroke="#C9D6E6" stroke-width="3" stroke-linecap="round"') + p('M73 12 C78 9 82 9 87 12 V35 H73 Z', '#66C9A4', W) + p('M43 43 C62 33 98 33 117 43 C98 50 62 50 43 43 Z', '#F1F6FB', W) },
    'Engineer': { sleeve: '#4DBDB5', body: wear('#4DBDB5', p('M80 90 V142', 'none', W)) + p('M54 80 C58 98 102 98 106 80 L111 88 C104 106 56 106 49 88 Z', '#7FD6CF', W) + p('M72 100 V112 M88 100 V112', 'none', 'stroke="' + K + '" stroke-width="5" stroke-linecap="round"') + p('M72 100 V112 M88 100 V112', 'none', 'stroke="#fff" stroke-width="2.4" stroke-linecap="round"') +
      r(54, 110, 52, 28, 4, '#F4F6FB', W) + p('M71 118 L64 124 L71 130 M89 118 L96 124 L89 130 M83 117 L77 131', 'none', 'stroke="#FF7F66" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"') + r(48, 136, 64, 6, 3, '#C9D2E6', W),
      hat: c(80, 5, 7.6, '#fff', W) + p('M49 40 C46 2 114 2 111 40 C92 32 68 32 49 40 Z', '#FFC94F', W) + p('M66 14 V32 M80 11 V31 M94 14 V32', 'none', 'stroke="#E9A92E" stroke-width="2.6" stroke-linecap="round"') + p('M47 34 C66 24 94 24 113 34 V45 C94 35 66 35 47 45 Z', '#FFDf8A', W) },
    'Musician': { body: p('M80 92 L64 83 V101 Z M80 92 L96 83 V101 Z', '#FF6F91', W) + c(80, 92, 4.5, '#FFD23F', W), hat: p('M41 58 C38 8 122 8 119 58', 'none', 'stroke="' + K + '" stroke-width="10" stroke-linecap="round"') + p('M41 58 C38 8 122 8 119 58', 'none', 'stroke="#FF9DBB" stroke-width="5" stroke-linecap="round"') + r(31, 48, 15, 28, 7, '#FF6F91', W) + r(114, 48, 15, 28, 7, '#FF6F91', W) },
    'Scientist': { body: coat('#fff', '#C39BF5'), hat: p('M43 46 C60 34 100 34 117 46', 'none', 'stroke="' + K + '" stroke-width="6"') + c(65, 32, 12, '#BDF0DA', W) + c(95, 32, 12, '#BDF0DA', W) + p('M77 32 H83', 'none', W) + p('M59 31 l6 -6 M89 31 l6 -6', 'none', 'stroke="#fff" stroke-width="3" stroke-linecap="round"') },
    'Astronaut': { body: wear('#fff', p('M40 128 H120', 'none', 'stroke="#C39BF5" stroke-width="6"')) + r(66, 100, 28, 18, 4, '#CFC6E6', W) + c(74, 109, 3, '#F0506E', '') + c(82, 109, 3, '#FFD23F', '') + c(89, 109, 2, '#8BD19A', ''), hat: '<ellipse cx="80" cy="53" rx="49" ry="43" fill="#CFEFFF" fill-opacity=".28" stroke="' + K + '" stroke-width="3.4"/>' + p('M46 34 C51 25 58 20 66 18', 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round"') + p('M52 87 C66 95 94 95 108 87', 'none', 'stroke="' + K + '" stroke-width="10" stroke-linecap="round"') + p('M52 87 C66 95 94 95 108 87', 'none', 'stroke="#C39BF5" stroke-width="5" stroke-linecap="round"') }
  };
  function hoot(job, asleep) {
    var w = WEAR[job] || {}, S = 'stroke="' + K + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"', L = '#D8C2FC';
    function eye(x, dx) { return asleep ? p('M' + (x - 9) + ' 59 Q' + x + ' 67 ' + (x + 9) + ' 59', 'none', S) : c(x, 59, 10.5, '#fff', W) + c(x + dx, 59, 6, K, '') + c(x + dx - 2.5, 56.5, 2.3, '#fff', ''); }
    return e(80, 142, 38, 5, 'rgba(81,65,104,.16)', '') + p('M 46 83 C 28 92, 28 121, 43 125 C 48 126, 51 122, 53 116', w.sleeve || L, S) + p('M 114 83 C 132 92, 132 121, 117 125 C 112 126, 109 122, 107 116', w.sleeve || L, S) + p(BODY, L, S) + e(80, 108, 22, 22, '#FFF9F0', '') + (w.body || '') +
      p('M 45 45 C 43 26, 50 22, 65 34', L, S) + p('M 115 45 C 117 26, 110 22, 95 34', L, S) + e(80, 61, 39, 31, L, S) + p('M 80 47 C 68 37, 49 43, 49 61 C 49 77, 63 85, 80 85 C 97 85, 111 77, 111 61 C 111 43, 92 37, 80 47 Z', '#FFF9F0', '') +
      p('M 75 64 Q 80 62 85 64 Q 83 73 80 75 Q 77 73 75 64 Z', '#F3B073', 'stroke="' + K + '" stroke-width="2.6" stroke-linejoin="round"') + eye(64, .5) + eye(96, -.5) +
      (w.hat || '');
  }

  // ----- small pictures on the buttons (40 x 40) -----
  var ICONS = [
    p('M10 20 H30 L27 34 H13 Z', '#FF9DBB') + p('M8 20 C5 13 12 9 15 11 C17 4 26 5 26 11 C32 9 36 15 32 20 Z', '#FFF1D6') + c(20, 7, 3, '#F0506E', T),
    at(20, 13, 1, tulip(0, 0, 1, '#FF8FB4')) , p('M12 28 L8 36 M28 28 L32 36', 'none', 'stroke="' + K + '" stroke-width="3.4" stroke-linecap="round"') + r(4, 6, 32, 23, 2.4, '#E9B66B') + r(7.4, 9.4, 25.2, 16.2, 1, '#4E9B7D', T) + p('M10.4 20.6 L12.8 13.6 L15.2 20.6 M11.4 18.4 H14.2 M18.2 13.6 V20.6 H20 C22.8 20.6 22.8 17 20 17 H18.2 M18.2 13.6 H19.8 C22 13.6 22 17 19.8 17 M29.6 14.6 C27.6 12.6 25 14.2 25 17.1 C25 20 27.6 21.6 29.6 19.6', 'none', 'stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"') + r(22, 27.4, 7, 2.8, 1.2, '#fff', 'stroke="' + K + '" stroke-width="1.2"'),
    '<g transform="translate(20 13) scale(1.35)">' + p(heart, '#FF6F91', T) + '</g>' + p('M20 13.5 V25.5 M14 19.5 H26', 'none', 'stroke="#fff" stroke-width="3.8" stroke-linecap="round"'),
    p('M13 6 L17 6 L20 10 L23 6 L27 6 L25 18 L33 34 H7 L15 18 Z', '#C39BF5') + p('M15 18 H25', 'none', 'stroke="#FFD23F" stroke-width="3.4"'),
    r(9, 18, 22, 16, 1, '#FFF1D6') + p('M5 19 L20 6 L35 19 Z', '#6F92DB') + r(17, 24, 7, 10, 1, '#D79A62', T),
    r(7, 8, 26, 19, 2.6, '#8FA9DB') + r(10, 11, 20, 13, 1, '#fff', T) + p('M16.4 14 L13 17.5 L16.4 21 M23.6 14 L27 17.5 L23.6 21 M21.2 13.6 L18.8 21.4', 'none', 'stroke="#FF7F66" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"') + p('M3.4 28 H36.6 L34.6 33 H5.4 Z', '#DCE8FC'),
    p('M15 29 V10 L31 6 V25', 'none', 'stroke="' + K + '" stroke-width="3.6" stroke-linejoin="round"') + e(11, 29, 5.4, 4.2, '#FF6F91') + e(27, 25, 5.4, 4.2, '#FF6F91'),
    p('M16 6 V15 L7 33 H33 L24 15 V6 Z', '#fff') + p('M12.5 23 H27.5 L32 32 H8 Z', '#8BE0B4', '') + p('M16 6 V15 L7 33 H33 L24 15 V6 M13 6 H27', 'none'),
    p('M13 24 L6 33 H14 Z M27 24 L34 33 H26 Z', '#F0787F', T) + p('M20 3 C12 12 11 22 13 32 H27 C29 22 28 12 20 3 Z', '#fff') + c(20, 18, 4, '#BFE6FF', T) + p('M15 32 H25 L20 39 Z', '#FFD23F', T)
  ];
  var MOON = p('M25 5 C13 6 7 16 11 25 C15 34 27 36 33 28 C22 29 16 16 25 5 Z', '#FFE27A') + at(31, 13, .55, p(star, '#fff', ''));

  // ----- the elevator itself: 640 x 360, sage green, emerald and brass. The doorway is 258 x 228 at (135, 78) -----
  var DX = 135, DY = 78, Z = 258 / 230, STEP = 262;
  var G = '#4F7F70', GI = 'stroke="' + G + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"', GT = 'stroke="' + G + '" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  var BR = 'url(#liftBrass)';
  function brass(d, w) { return p(d, 'none', 'stroke="#E9BE5C" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round"'); }
  function door(side) {
    // the rays start at the bottom of the crack between the doors, so both halves make one rising sun
    var hole = 'M34 122 V56 C34 22 95 22 95 56 V122 Z', rays = '';
    [[8, 210], [20, 210], [33, 210], [47, 210], [62, 128], [78, 158]].forEach(function (q) { var t = q[0] * Math.PI / 180, far = q[1]; rays += brass('M' + (129 - 34 * Math.cos(t)) + ' ' + (228 - 34 * Math.sin(t)) + ' L' + (129 - far * Math.cos(t)) + ' ' + (228 - far * Math.sin(t))); });
    return '<g class="lift-door" data-door="' + side + '"><g transform="' + (side ? 'translate(258 0) scale(-1 1)' : '') + '" clip-path="url(#liftHalf)">' +
      '<path fill-rule="evenodd" d="M0 0 H129 V228 H0 Z ' + hole + '" fill="url(#liftDoor)"/>' + '<g clip-path="url(#liftNoWindow)">' + rays + '</g>' +
      p('M95 228 A34 34 0 0 1 129 194 V228 Z', BR, GT) + brass('M81 228 A48 48 0 0 1 129 180', 2.4) +
      p(hole, 'rgba(255,255,255,.1)', 'stroke="#E9BE5C" stroke-width="6"') + p('M30.6 125.4 V56 C30.6 17 98.4 17 98.4 56 V125.4 Z', 'none', GT) + p('M37.4 118.6 V56 C37.4 27 91.6 27 91.6 56 V118.6 Z', 'none', GT) +
      p('M44 78 L62 46 M46 98 L78 42', 'none', 'stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"') + p('M0 0 H129 V228 H0 Z', 'none', GI) + '</g></g>';
  }
  // the little brass tower on the wall: a tiny elevator climbs it with you
  function towerY(f) { return 204 - f * 14; }
  function number(f, x, y, size) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="' + size + '" fill="' + G + '">' + (f || 'L') + '</text>'; }
  function tower() {
    return brass('M66 46 V36', 3) + c(66, 35, 3.4, '#FFE9A8', GT) + p('M42 56 L52 45 H80 L90 56 Z', BR, GI) + p('M32 216 V56 H100 V216 Z', '#A9DBC1', GI) +
      many(11, function (f) { return '<rect data-win="' + f + '" x="38" y="' + (towerY(f) - 6) + '" width="34" height="12" rx="3" fill="#FFFBEA" ' + GT + '/>' + number(f, 55, towerY(f) + 4.1, 11.5); }) +
      r(79, 57, 14, 154, 4, '#FFFBEA', GT) + '<g data-car>' + r(80.5, -5.5, 11, 11, 2.6, '#FFC63D', GT) + '</g>' + r(26, 213, 80, 6, 2, BR, GT);
  }
  // phone: the tower does not fit, so eleven little lights over the door show the floor
  function floorLights() {
    return '<g data-lights>' + r(140, -4, 248, 32, 13, BR, GI) + r(145, 1, 238, 22, 9, '#A9DBC1', GT) + many(11, function (f) { return '<rect data-win="' + f + '" x="' + (149 + f * 21) + '" y="4" width="20" height="16" rx="5" fill="#FFFBEA" ' + GT + '/>' + number(f, 159 + f * 21, 16.6, 13); }) + '</g>';
  }
  function shell() {
    var chips = ['#8FCDB2', '#F5B08A', '#8FB4E0', '#F2CB6E', '#B5DCC6', '#D9CBB2'];
    return '<defs><clipPath id="liftBody"><path d="' + BODY + '"/></clipPath><clipPath id="liftDoorway"><rect x="' + DX + '" y="' + DY + '" width="258" height="228"/></clipPath><clipPath id="liftHalf"><rect x="-1" y="0" width="130" height="228"/></clipPath>' +
      '<clipPath id="liftNoWindow"><path clip-rule="evenodd" d="M4 4 H129 V228 H4 Z M34 122 V56 C34 22 95 22 95 56 V122 Z"/></clipPath>' +
      '<linearGradient id="liftWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6FCF4"/><stop offset="1" stop-color="#D9EEDD"/></linearGradient><linearGradient id="liftDoor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C4E8D3"/><stop offset="1" stop-color="#93CDB1"/></linearGradient>' +
      '<linearGradient id="liftBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DC94"/><stop offset=".5" stop-color="#EBC46C"/><stop offset="1" stop-color="#F2D083"/></linearGradient><linearGradient id="liftRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8D8" stop-opacity=".75"/><stop offset="1" stop-color="#FFF8D8" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="liftSpill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="liftSpillMask"><rect y="300" width="640" height="60" fill="url(#liftSpill)"/></mask></defs>' +
      // ribbed sage walls
      r(0, -400, 640, 706, 0, 'url(#liftWall)', '') + many(46, function (i) { return r(i * 14 + 2, -400, 3, 706, 1.5, '#fff', 'opacity=".38"') + r(i * 14 + 10, -400, 2, 706, 1, '#BBD9C4', 'opacity=".5"'); }) +
      // emerald lower wall with brass fans
      r(0, 238, 640, 68, 0, '#A9DBC1', '') + many(17, function (i) { return many(3, function (k) { return brass('M' + (i * 40 - 20 + k * 6) + ' 302 A' + (20 - k * 6) + ' ' + (24 - k * 7) + ' 0 0 1 ' + (i * 40 + 20 - k * 6) + ' 302', 1.3); }) + many(3, function (k) { return brass('M' + (i * 40 - 40 + k * 6) + ' 274 A' + (20 - k * 6) + ' ' + (24 - k * 7) + ' 0 0 1 ' + (i * 40 - k * 6) + ' 274', 1.3); }); }) + r(-4, 236, 648, 6, 0, BR, GT) + r(-4, 300, 648, 8, 0, BR, GT) +
      // stone floor with coloured chips
      r(0, 308, 640, 500, 0, '#FBF7EC', '') + many(210, function (i) { var x = mix(i, 5) * 640, y = 313 + (i < 90 ? mix(i, 6) * 44 : 46 + mix(i, 6) * 165), a = 1.6 + mix(i, 7) * 3, t = mix(i, 8) * 6.3; return p('M' + [0, 1.4, 2.7, 4.3].map(function (d, n) { var w = a * (n % 2 ? 1.5 : 1); return (x + w * 1.3 * Math.cos(t + d)).toFixed(1) + ' ' + (y + w * .6 * Math.sin(t + d)).toFixed(1); }).join(' L') + ' Z', chips[i % 6], 'opacity=".75"'); }) + p('M0 308 H640', 'none', GI) +
      '<g data-rug>' + e(0, 0, 132, 27, BR, GI) + e(0, -1, 121, 22, '#A9DBC1', GT) + e(0, -1, 104, 17, 'none', 'stroke="#FBF7EC" stroke-width="2.4" stroke-dasharray="7 6"') + '</g>' +
      '<path data-spill mask="url(#liftSpillMask)" d="M' + DX + ' 308 H' + (DX + 258) + ' L' + (DX + 330) + ' 360 H' + (DX - 72) + ' Z" fill="#FFE9B8" opacity="0"/>' +
      // ceiling: a curved emerald edge and three round lamps
      '<g data-ceiling>' + [66, 264, 540].map(function (x) { return p('M' + (x - 20) + ' 24 L' + (x - 62) + ' 236 H' + (x + 62) + ' L' + (x + 20) + ' 24 Z', 'url(#liftRay)', ''); }).join('') + p('M0 0 H640 V14 C480 32 160 32 0 14 Z', '#A9DBC1', GI) + brass('M0 9 C160 26 480 26 640 9', 1.6) + [[66, 22], [264, 27], [540, 21]].map(function (q) { return e(q[0], q[1], 23, 6, BR, GT) + e(q[0], q[1] + 1, 16, 3.6, '#FFFBE6', ''); }).join('') + '</g>' + tower() + floorLights() +
      // stepped brass frame and the name plate
      p('M118 308 V92 H124 V74 H130 V66 H398 V74 H404 V92 H410 V308 Z', BR, GI) + r(131, 74, 266, 234, 2, G, '') + p('M168 66 L176 38 H352 L360 66 Z', '#FFFBEA', GI) + brass('M174 62 L181 42 H347 L354 62', 1.8) + '<text data-plate x="264" y="58.6" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="15" letter-spacing="1" fill="#3F7566"></text>' +
      '<g clip-path="url(#liftDoorway)"><g data-strip>' + many(11, function (f) { return '<g transform="translate(' + DX + ' ' + (DY - f * STEP) + ')"><g transform="scale(' + Z.toFixed(4) + ')">' + (f ? JOBS[f - 1].art() : lobby()) + '</g>' + r(-2, 228, 262, STEP - 228, 0, '#BFE3CF', '') + brass('M0 236 H258 M0 254 H258', 3) + '</g>'; }) + '</g>' +
      '<g transform="translate(' + DX + ' ' + DY + ')">' + door(0) + door(1) + '</g></g>' + r(DX, DY, 258, 230, 0, 'none', GI) + r(DX - 4, 304, 266, 6, 1.5, BR, GT) +
      '<rect class="lift-dim" y="-400" width="640" height="1300" fill="#8E9BEA"/>' +
      '<g data-hoot><g data-hop><g data-owl transform="scale(.8)"></g></g><g data-puff transform="scale(.8)"></g></g>';
  }
  return { BODY: BODY, JOBS: JOBS, ICONS: ICONS, MOON: MOON, STEP: STEP, towerY: towerY, shell: shell, hoot: hoot, star: star, at: at, p: p };
})();

function startElevator(box, o) {
  o = o || {}; var done = o.done || [];
  // o.dream: the job Hoot dreams of today. The buttons are only lights then, and the dream starts by itself
  function isDone(f) { return done.indexOf(LIFT.JOBS[f - 1].name) >= 0; }
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.className = 'lift';
  var order = [9, 10, 7, 8, 5, 6, 3, 4, 1, 2]; // like a real elevator: the first floor is at the bottom
  box.innerHTML = '<div class="lift-scene"><svg class="lift-view" role="img" aria-label="Hoot in the elevator">' + LIFT.shell() + '</svg><button type="button" class="lift-talk" hidden><b>Hoot</b><span aria-live="polite"></span><i aria-hidden="true"></i></button></div><div class="lift-plate"></div>';
  var view = box.querySelector('.lift-view'), plate = box.querySelector('.lift-plate');
  var phone = matchMedia('(max-width: 560px)');
  function layout() {
    plate.innerHTML = '<button type="button" class="lift-btn lift-moon"' + (o.dream ? ' disabled' : '') + ' data-floor="dream" aria-label="Dream: Hoot picks a surprise job"><svg viewBox="0 0 40 40" aria-hidden="true">' + LIFT.MOON + '</svg><span>Dream</span></button>' +
      order.map(function (f) { var n = LIFT.JOBS[f - 1].name, d = isDone(f); return '<button type="button" class="lift-btn' + (d ? ' is-done' : '') + '"' + (d || o.dream ? ' disabled' : '') + ' data-floor="' + f + '" aria-label="Floor ' + f + ': ' + n + (d ? ', done' : '') + '" title="' + n + '"><svg viewBox="0 0 40 40" aria-hidden="true">' + LIFT.ICONS[f - 1] + '</svg><b>' + (d ? '<svg viewBox="-10 -10 20 20"><path d="' + LIFT.star + '" fill="#FFC63D" stroke="#514168" stroke-width="2" stroke-linejoin="round"/></svg>' : f) + '</b><span>' + n.replace(/^Fashion /, '') + '</span></button>'; }).join('');
    light(lit); fit();
  }
  // On a phone the doors fill the space beside the buttons, however tall it is, and Hoot is bigger.
  var spot = { size: 0.8, wait: [66, 334], front: [264, 340] }, inFront = false;
  function fit() {
    var small = phone.matches, tall = small ? Math.max(430, Math.round(300 * scene.clientHeight / Math.max(1, scene.clientWidth))) : 360, up = small ? Math.round((tall - 360) * 0.52) : 0, ground = tall - up;
    view.setAttribute('viewBox', small ? '114 ' + -up + ' 300 ' + tall : '0 0 640 360');
    q('[data-ceiling]').setAttribute('transform', 'translate(0 ' + -up + ')');
    q('[data-lights]').setAttribute('transform', 'translate(0 ' + Math.min(4, Math.round((34 - up) / 2)) + ')');
    q('[data-lights]').style.display = small ? '' : 'none';
    spot = small ? { size: 1.5, wait: [264, ground - 26], front: [264, ground - 26] } : { size: 0.8, wait: [66, 334], front: [264, 340] };
    owl.setAttribute('transform', 'scale(' + spot.size + ')'); puff.setAttribute('transform', 'scale(' + spot.size + ')');
    talk.style.bottom = small ? Math.round((ground - spot.wait[1] + 214) * scene.clientWidth / 300) + 'px' : '';
    q('[data-rug]').style.display = small ? '' : 'none'; q('[data-rug]').setAttribute('transform', 'translate(264 ' + (ground - 34) + ')');
    hootBox.style.transition = 'none'; stand(inFront); hootBox.getBoundingClientRect(); hootBox.style.transition = '';
  }
  var q = function (s) { return box.querySelector(s); };
  var scene = q('.lift-scene'), strip = q('[data-strip]'), car = q('[data-car]'), sign = q('[data-plate]'), spill = q('[data-spill]'), talk = q('.lift-talk'), hootBox = q('[data-hoot]'), owl = q('[data-owl]'), hop = q('[data-hop]'), puff = q('[data-puff]');
  var floor = 0, lit = null, busy = false, next = null, open = false, sound = null;

  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, still ? Math.min(ms, 250) : ms); }); }
  function light(f) { lit = f; plate.querySelectorAll('.lift-btn').forEach(function (b) { b.classList.toggle('is-on', b.dataset.floor === String(f)); }); }
  function place(f) {
    strip.setAttribute('transform', 'translate(0 ' + f * LIFT.STEP + ')');
    car.setAttribute('transform', 'translate(0 ' + LIFT.towerY(f) + ')');
    var at = Math.round(f);
    if (sign.dataset.at !== String(at)) {
      sign.dataset.at = at;
      sign.textContent = at ? at + '  \u00b7  ' + LIFT.JOBS[at - 1].name.toUpperCase() : 'LOBBY';
      sign.setAttribute('font-size', sign.textContent.length > 22 ? 11.6 : sign.textContent.length > 18 ? 12.5 : 15);
      box.querySelectorAll('[data-win]').forEach(function (w) { w.setAttribute('fill', w.dataset.win === String(at) ? '#FFC63D' : '#FFFBEA'); });
    }
  }
  function stand(front) { inFront = front; var at = front ? spot.front : spot.wait; hootBox.style.transform = 'translate(' + (at[0] - 80 * spot.size) + 'px,' + (at[1] - 141 * spot.size) + 'px)'; }
  async function walk(front) { hop.classList.add('hop'); stand(front); await wait(760); hop.classList.remove('hop'); }
  function doors(isOpen) { open = isOpen; if (isOpen && floor) spill.setAttribute('fill', LIFT.JOBS[floor - 1].glow); spill.style.opacity = isOpen ? .8 : 0; box.querySelectorAll('[data-door]').forEach(function (d) { d.style.transform = isOpen ? 'translateX(' + (d.dataset.door === '1' ? 126 : -126) + 'px)' : ''; }); return wait(820); }
  function dress(job, asleep) { owl.innerHTML = LIFT.hoot(job, asleep); }
  function sparkle() { puff.innerHTML = '<g class="puff">' + [[30, 30], [130, 34], [22, 92], [138, 96], [80, 4], [50, 128], [112, 128]].map(function (s, i) { return LIFT.at(s[0], s[1], 1.5, LIFT.p(LIFT.star, ['#FFD23F', '#FF9DBB', '#fff'][i % 3])); }).join('') + '</g>'; }
  // Hoot says one line of his dream. A tap on the bubble goes on right away.
  function tell(text, ms) {
    talk.hidden = false; talk.querySelector('span').textContent = text;
    talk.classList.remove('is-new'); void talk.offsetWidth; talk.classList.add('is-new');
    return new Promise(function (ok) { var t = setTimeout(done, ms); function done() { clearTimeout(t); talk.onclick = null; ok(); } talk.onclick = done; });
  }
  function ding() {
    var l = JOB.loud(); if (!l || !sound || !box.isConnected) return;
    [1175, 880].forEach(function (hz, i) {
      var t = sound.currentTime + i * 0.22, o = sound.createOscillator(), g = sound.createGain();
      o.frequency.value = hz; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12 * l, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
      o.connect(g); g.connect(sound.destination); o.start(t); o.stop(t + 0.85);
    });
  }
  function ride(to) {
    var from = floor, far = Math.abs(to - from), ms = still ? 1 : 900 + far * 330, t0 = performance.now();
    return new Promise(function (ok) {
      (function tick(now) {
        var k = Math.min(1, Math.max(0, (now - t0) / ms)), s = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        place(from + (to - from) * s);
        if (k < 1) requestAnimationFrame(tick); else { floor = to; ok(); }
      })(t0);
    });
  }
  async function go(target) {
    busy = true; light(target); if (o.onMove) o.onMove();
    if (open) {
      if (target === floor) { await wait(200); light(null); busy = false; if (o.onArrive) o.onArrive(LIFT.JOBS[floor - 1].name); return; }
      dress(''); await walk(false); await doors(false);
    }
    var to = target;
    if (target === 'dream') { // Hoot falls asleep and dreams of a job
      box.classList.add('is-dream');
      var free = order.filter(function (f) { return !isDone(f); }), other = free.filter(function (f) { return f !== floor; }); if (other.length) free = other;
      to = o.dream ? order.filter(function (f) { return LIFT.JOBS[f - 1].name === o.dream; })[0] : free[Math.floor(Math.random() * free.length)];
      var job = LIFT.JOBS[to - 1];
      dress('', true); await tell('Zzz... zzz... Oh! I was asleep!', 2200);
      dress(''); await tell('I had the best dream!', 2200);
      await tell(job.clues[0], 3400); await tell(job.clues[1], 3400);
      await tell((/^[AE]/.test(job.name) ? 'I was an ' : 'I was a ') + job.name.toLowerCase() + '! Let\'s go there!', 2600);
      talk.hidden = true; box.classList.remove('is-dream'); light(to); await wait(300);
    }
    await ride(to); ding(); await wait(250); await doors(true);
    await walk(true); sparkle(); await wait(160); dress(LIFT.JOBS[to - 1].name);
    await wait(500); light(null); busy = false;
    if (next !== null) { var n = next; next = null; go(n); } else if (o.onArrive) o.onArrive(LIFT.JOBS[to - 1].name);
  }
  function hear() { try { sound = sound || new (window.AudioContext || window.webkitAudioContext)(); sound.resume(); } catch (err) {} }
  plate.addEventListener('click', function (ev) {
    var b = ev.target.closest('.lift-btn'); if (!b) return;
    hear();
    var f = b.dataset.floor === 'dream' ? 'dream' : Number(b.dataset.floor);
    if (busy) { next = f; return; }
    go(f);
  });
  phone.addEventListener('change', layout);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(scene); else addEventListener('resize', fit);
  dress(''); place(0); layout();
  if (o.dream) { box.classList.add('is-guided'); plate.setAttribute('aria-hidden', 'true'); hear(); setTimeout(function () { if (box.isConnected) go('dream'); }, 500); }
}
