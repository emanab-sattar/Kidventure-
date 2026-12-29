// Career Quest: the rooms of the CHEF job. First room: the tasting kitchen.
// ChefKitchen.start(stage, tell) draws the kitchen. tell(what) gives the words for the right panel.
(function (root) {
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', YELLOW = '#FFE07A', CORAL = '#F59A90', RED = '#EE7F7F', PINK = '#F8B4D0', ORANGE = '#F9B27C';
  var SKY = '#BFE3FB', BLUE = '#8FB1EE', MINT = '#A5E3C1', GREEN = '#86CFA0', PLUM = '#B9A8E6', WOOD = '#EBC79C', WOOD2 = '#D6A97A', STEEL = '#A9B6C9', TOMATO = '#F28E78';
  function shape(d, f, w) { return '<path d="' + d + '" fill="' + f + '" stroke="' + INK + '" stroke-width="' + (w || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function line(d, w, c, x) { return '<path d="' + d + '" fill="none" stroke="' + (c || INK) + '" stroke-width="' + (w || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; }
  function flat(d, f, o) { return '<path d="' + d + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function dot(x, y, r, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (w === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (w || 4.5) + '"') + '/>'; }
  function oval(x, y, rx, ry, f, w, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (w === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (w || 4.5) + '"') + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function box(x, y, w, h, r, f, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (s === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (s || 4.5) + '"') + '/>'; }
  // ONE THICKNESS FOR EVERY OUTLINE. A drawing that is made smaller or bigger would also get a thinner or thicker dark line,
  // and then people, food and furniture look as if they came from different books. So the dark lines are set right again here.
  // Arms and legs are a thick dark line with a colored line on top: there only the part that shows changes
  function even(art, size) {
    var k = 1 / Math.abs(size || 1), tops = {}, soft; if (k > .97 && k < 1.03 || typeof art !== 'string') return art; k = Math.max(.6, Math.min(1.9, k)); soft = Math.sqrt(k);
    art.replace(/<path d="([^"]+)" fill="none" stroke="#(?!514168)[^"]+" stroke-width="([\d.]+)"/g, function (m, d, w) { tops[d] = Math.max(tops[d] || 0, +w); });
    return art.replace(/<(path|rect|ellipse|circle|line|polygon)\b[^>]*stroke="#514168"[^>]*>/g, function (tag) {
      var d = tag.slice(0, 9) === '<path d="' ? tag.slice(9, tag.indexOf('"', 9)) : '', top = d && tops[d];
      return tag.replace(/stroke-width="([\d.]+)"/, function (m, w) { w = +w; w = top && top < w ? top + (w - top) * k : w > 8.5 ? w : w * (w < 3.7 ? soft : k); return 'stroke-width="' + w.toFixed(2) + '"'; });
    });
  }
  function evenAt(x, y, turn, art, size) { return at(x, y, turn, even(art, size), size); }
  function at(x, y, turn, art, size) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (turn || 0) + ') scale(' + (size || 1) + ')">' + art + '</g>'; }
  function words(x, y, size, t, c) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="' + size + '" text-anchor="middle" fill="' + (c || INK) + '">' + t + '</text>'; }
  function many(l, f) { return l.map(f).join(''); }
  function range(n) { return Array.from({ length: n }, function (_, i) { return i; }); }
  function grad(id, a, b, x) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x ? 1 : 0) + '" y2="' + (x ? 0 : 1) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
  function clip(id, inside, art) { return '<clipPath id="' + id + '">' + inside + '</clipPath><g clip-path="url(#' + id + ')">' + art + '</g>'; }
  // a word painted on the thing itself, with a small star that says: tap here
  function sign(x, y, t, id) { return '<g class="ch-sign" data-tap="' + id + '" tabindex="0" role="button" aria-label="' + t + '">' + name(x, y + 10, t).replace('font-size="28"', 'font-size="34"') + '<g transform="translate(' + (x + t.length * 9 + 24) + ' ' + (y - 14) + ') scale(.7)"><g class="ch-twinkle">' + shape('M0 -23Q4 -4 23 0Q4 4 0 23Q-4 4 -23 0Q-4 -4 0 -23Z', YELLOW, 5) + '</g></g></g>'; }
  function name(x, y, t) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="28" text-anchor="middle" fill="' + INK + '" stroke="' + WHITE + '" stroke-width="9" paint-order="stroke" stroke-linejoin="round">' + t + '</text>'; }
  function tag(x, y, t, id) { var w = t.length * 15 + 46; return '<g class="ch-tag" data-tap="' + id + '" tabindex="0" role="button" aria-label="' + t + '">' + box(x - w / 2, y - 25, w, 50, 25, YELLOW) + words(x, y + 10, 28, t) + '</g>'; }
  // a thing in the room that opens something. No label on it: a little star twinkles there
  function hot(x, y, w, h, id, label, sx, sy) { return '<g class="ch-hot2" data-tap="' + id + '" tabindex="0" role="button" aria-label="' + label + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="24" fill="transparent"/>' + (sx === undefined ? '' : '<g transform="translate(' + sx + ' ' + sy + ')"><g class="ch-twinkle">' + shape('M0 -23Q4 -4 23 0Q4 4 0 23Q-4 4 -23 0Q-4 -4 0 -23Z', YELLOW, 4) + '</g></g>') + '</g>'; }
  function steam(x, y, s) { return at(x, y, 0, many([-34, 0, 34], function (n, i) { return '<g class="ch-steam" style="animation-delay:-' + i * 1.1 + 's">' + line('M' + n + ' 0Q' + (n - 16) + ' -18 ' + n + ' -36T' + n + ' -72', 9, '#C5DCE8', ' opacity=".8"') + '</g>'; }), s || 1); }

  // ---- CHEF MARCO, the owl that the child plays
  var MOODS = { smile: { eyes: [0, 0, 1] }, happy: { eyes: 'closed', wings: [40, 0] }, proud: { eyes: 'closed', wings: [70, 0] }, thinking: { eyes: [4, -5, 1], brows: 'M81 73Q93 66 106 70M134 66Q147 58 160 66' },
    surprised: { eyes: [0, -1, 1.12], beak: 1 }, alarmed: { eyes: [0, 0, .62], beak: 2, brows: 'M78 66Q91 62 104 53M136 53Q149 62 162 66', wings: [104, 0], drop: 1 }, sorry: { eyes: [0, 4, 1], brows: 'M80 69Q93 66 106 58M134 58Q147 66 160 69' }, sour: { eyes: 'squint', brows: 'M80 70Q93 70 106 78M134 78Q147 70 160 70' } };
  function owlArt(mood) {
    var m = MOODS[mood] || MOODS.smile, art = root.buildCareerOwlSvg({ owl: 'chef' });
    function eye(x) {
      if (m.eyes === 'closed') return line('M' + (x - 11) + ' 91Q' + x + ' 76 ' + (x + 11) + ' 91', 4.4);
      if (m.eyes === 'squint') return x < 120 ? line('M85 80L103 88L85 96', 4.4) : line('M155 80L137 88L155 96', 4.4);
      var px = x + m.eyes[0], py = 87 + m.eyes[1], r = 9.5 * m.eyes[2];
      return dot(x, 87, 17, WHITE, 3) + dot(px, py, r, INK, 0) + dot(px - r * .42, py - r * .42, r * .4, WHITE, 0) + dot(px + r * .42, py + r * .42, r * .19, WHITE, 0);
    }
    var a = art.indexOf('<circle cx="96" cy="87" r="17"'), b = art.indexOf('<path d="M113 96C116 93');
    if (a > 0 && b > a) art = art.slice(0, a) + eye(96) + eye(144) + (m.beak === 2 ? shape('M110 101C107 129 133 129 130 101Z', '#C76B78', 2.8) + flat('M114 117Q120 111 126 117Q120 124 114 117Z', '#F3A9A6') : m.beak ? shape('M112 101C111 121 129 121 128 101Z', '#C76B78', 2.8) : '') + art.slice(b);
    if (m.wings) art = art.replace('class="owl-wing owl-wing-left"', 'transform="rotate(' + m.wings[0] + ' 68 136)"');
    if (m.drop) art = art.replace(/<\/svg>\s*$/, shape('M181 66C188 76 191 81 191 86A10 10 0 0 1 171 86C171 81 174 76 181 66Z', '#A9D8F2', 3) + '</svg>');
    if (m.brows) art = art.replace(/<\/svg>\s*$/, line(m.brows, 5) + '</svg>');
    return art.replace(/<path d="M26 202C72 194[^>]*>/, '');
  }
  function owl(mood) { return '<g transform="scale(1.18) translate(-120 -218)">' + owlArt(mood).replace('<svg ', '<svg x="-4" y="-14" width="248" height="246" overflow="visible" ') + '</g>'; }
  function cook(mood, arms) { return root.KidventureKids.draw('cookPaloma', { mood: mood || 'smile', arms: arms || 'hold', markAt: [-134, -92] }); }

  // ---- FOOD AND SMALL THINGS. Every thing has a light side, a dark side and a shine; the outline comes last
  var cuts = 0;
  function solid(d, f, inside, w) { var id = 'ch-s' + (++cuts); return flat(d, f) + '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inside + '</g>' + shape(d, 'none', w); }
  function shine(d, w, o) { return line(d, w || 5, WHITE, ' opacity="' + (o || .75) + '"'); }
  function leafArt(w) { // pointed leaf, 0,0 is where the stem starts
    return solid('M0 0C-17 -8 -21 -30 0 -54C21 -30 17 -8 0 0Z', '#93D6A2', flat('M0 0C17 -8 21 -30 0 -54Z', '#74BF8B') + line('M0 -4V-42M0 -15L-9 -23M0 -15L9 -23M0 -27L-7 -34M0 -27L7 -34', 2.2, '#4F9F70') + shine('M-10 -22Q-9 -31 -4 -38', 2.8, .6), w || 3.6);
  }
  function leaf(s, turn) { return at(0, 0, turn, at(0, 26, 0, leafArt(3.4)), s); }
  function sprig(s) { return at(0, 0, 0, line('M0 30Q2 14 0 4', 8) + line('M0 30Q2 14 0 4', 3.4, '#74BF8B') + at(-2, 14, -62, leafArt(3.4), .8) + at(2, 14, 62, leafArt(3.4), .8) + at(0, 8, 0, leafArt(3.4), .92), s); }
  function berry(s) { // 0,0 is the middle, about 50 wide and 62 high
    var w = 3.6;
    return at(0, 0, 0, solid('M0 31C-9 29 -27 10 -27 -6C-27 -20 -14 -23 0 -19C14 -23 27 -20 27 -6C27 10 9 29 0 31Z', '#F4848B', flat('M8 -26C24 -8 18 18 -6 32L34 34V-26Z', '#DF6673') + shine('M-18 -6Q-18 4 -12 12', 5, .55) + many([[-9, -4], [4, -7], [16, -5], [-4, 8], [9, 7], [2, 19], [-13, 9]], function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="1.7" ry="2.7" fill="#FFE9A8"/>'; }), w) +
      solid('M0 -16C-4 -10 -9 -8 -13 -9C-13 -13 -11 -15 -9 -17C-15 -15 -21 -16 -25 -20C-20 -25 -12 -26 -5 -24L-3 -34H4L5 -24C12 -26 20 -25 25 -20C21 -16 15 -15 9 -17C11 -15 13 -13 13 -9C9 -8 4 -10 0 -16Z', '#93D6A2', flat('M3 -36H30V-6H3Z', '#74BF8B'), 3.2), s);
  }
  function halfBerry(s) { // cut open: white heart in the middle
    return at(0, 0, 0, solid('M0 31C-9 29 -27 8 -27 -8C-27 -24 -12 -26 0 -21C12 -26 27 -24 27 -8C27 8 9 29 0 31Z', '#F4848B', flat('M0 24C-7 22 -19 6 -19 -7C-19 -17 -9 -18 0 -13C9 -18 19 -17 19 -7C19 6 7 22 0 24Z', '#FBC3BF') + flat('M0 14C-5 11 -9 3 -8 -4Q0 -11 8 -4C9 3 5 11 0 14Z', '#FFF3EC') + line('M-13 -8Q-15 0 -8 9M13 -8Q15 0 8 9', 2.4, '#F4848B'), 3.6), s);
  }
  function tart() { // from above: a wavy golden crust, cream, berries and mint
    var n = 18, R = 92, d = '', i, a, b;
    for (i = 0; i < n; i++) { a = i / n * 2 * Math.PI; b = (i + 1) / n * 2 * Math.PI; d += (i ? '' : 'M' + (R * Math.cos(a)).toFixed(1) + ' ' + (R * Math.sin(a)).toFixed(1)) + 'Q' + ((R + 13) * Math.cos((a + b) / 2)).toFixed(1) + ' ' + ((R + 13) * Math.sin((a + b) / 2)).toFixed(1) + ' ' + (R * Math.cos(b)).toFixed(1) + ' ' + (R * Math.sin(b)).toFixed(1); }
    return solid(d + 'Z', '#F3C58B', '<circle r="101" cx="9" cy="11" fill="none" stroke="#DDA262" stroke-width="22"/>' + many(range(n), function (k) { return line('M0 -79V-90', 4, '#CB8D50', ' transform="rotate(' + k * 20 + ')"'); }) + '<path d="M-88 -26A92 92 0 0 1 -26 -88" fill="none" stroke="#FFE3B8" stroke-width="6" stroke-linecap="round"/>') +
      dot(0, 0, 73, '#FFF4DA', 4) + '<circle cx="4" cy="5" r="66" fill="none" stroke="#F3DDB0" stroke-width="9"/>' +
      many(range(6), function (k) { return at(Math.cos(k * 1.0472) * 45, Math.sin(k * 1.0472) * 45, k * 60 + 90, k % 2 ? halfBerry(.8) : berry(.8)); }) + many([20, 140, 260], function (t) { return at(0, 0, t, leafArt(3.2), .54); }) + dot(0, 0, 10, '#8E9FE0', 3.4) + shine('M-4 -3Q-2 -6 1 -6', 3);
  }
  function plateSide(x, y) { // the same dessert from the side
    return at(x, y, 0, solid('M-78 -9A78 12 0 0 1 78 -9Q74 -2 40 2H-40Q-74 -2 -78 -9Z', '#DAD2EC', '') + oval(0, -9, 78, 11, WHITE) + oval(0, -9, 54, 7, '#F6F2FC', 2.6) +
      solid('M-60 -40Q-65 -36 -61 -32L-50 -12Q0 -4 50 -12L61 -32Q65 -36 60 -40Z', '#F3C58B', flat('M22 -44H70V0H16Z', '#DDA262') + many([-44, -27, -9, 9, 27, 44], function (x) { return line('M' + x + ' -32L' + x * .84 + ' -12', 3.2, '#CB8D50'); }) + shine('M-52 -31L-46 -19', 4, .6)) +
      shape('M-61 -38q-1 -10 9 -11q5 -7 15 -4q9 -7 19 -4q9 -5 18 0q9 -5 19 -1q10 -3 16 5q13 0 26 15q-6 5 -14 2q-8 6 -17 1q-8 5 -17 1q-9 5 -18 0q-9 5 -18 0q-9 4 -17 -1q-13 4 -21 -3Z', '#FFF4DA', 4) + at(-34, -64, -10, berry(.68)) + at(34, -64, 10, berry(.68)) + at(0, -66, 0, berry(.76)));
  }
  function carrot(s) { // a whole carrot with its green top
    return at(0, 0, 0, many([-26, 0, 26], function (t) { return at(0, -30, t, solid('M0 4C-9 -2 -11 -20 0 -34C11 -20 9 -2 0 4Z', '#93D6A2', flat('M0 4C9 -2 11 -20 0 -34Z', '#74BF8B'), 3.4)); }) +
      solid('M0 -34C15 -36 21 -26 18 -12C14 12 8 34 2 47Q0 51 -2 47C-8 34 -14 12 -18 -12C-21 -26 -15 -36 0 -34Z', '#FBB071', flat('M4 -40C16 -10 8 24 -2 50H30V-40Z', '#EE8F4E') + line('M-17 -14H-6M16 -2H5M-12 8H-3M9 20H2', 3, '#D9773A') + shine('M-10 -24Q-13 -16 -10 -6', 4, .6), 4), s);
  }
  function slice(x, y, s) { return at(x, y, 0, solid('M-19 0A19 13 0 0 1 19 0V6A19 13 0 0 1 -19 6Z', '#EE8F4E', '', 3.6) + oval(0, 0, 19, 13, '#FBB071', 3.6) + oval(0, 0, 9, 5.5, '#FFD3A3', 0) + line('M0 -9V-6M0 6V9M-14 0H-11M11 0H14', 2.4, '#EE8F4E'), s); }
  var FLAME = 'M0 0C-17 -2 -21 -18 -13 -30C-10 -24 -7 -23 -5 -27C-9 -41 -1 -52 5 -60C5 -48 19 -38 19 -20C19 -8 12 -1 0 0Z';
  function flame(s) { return at(0, 0, 0, solid(FLAME, '#FBA765', flat('M1 0C-9 -2 -10 -13 -4 -21C0 -16 3 -21 4 -31C10 -24 12 -17 11 -10C10 -3 6 0 1 0Z', '#FFE07A'), 4), s); }


  // what the chef can add. 0,0 is the middle, about 116 wide and 124 high
  var ADDART = {
    salt: function () {
      return solid('M-29 -26H29L37 50Q38 62 26 62H-26Q-38 62 -37 50Z', '#E4F3FC', flat('M-40 2Q-24 -6 -8 0T22 -3T40 1V64H-40Z', WHITE) + flat('M14 -30H44V64H20Z', '#C6DEEF', .55) + many([[-22, 18], [-8, 12], [6, 20], [-16, 34], [0, 38], [14, 32], [-24, 50], [-6, 54], [12, 50], [24, 20], [25, 44]], function (p) { return box(p[0], p[1], 5, 5, 1.2, '#D3DCEA', 0); }) + shine('M-21 -16L-26 30', 6, .95)) +
        line('M-13 -24L-16 58M13 -24L16 58', 2.4, '#C3D3E4') + solid('M-33 -24Q-36 -62 0 -64Q36 -62 33 -24Z', '#D5DEEB', flat('M8 -66Q42 -60 40 -20H14Z', '#ACBBD0') + shine('M-20 -34Q-20 -48 -10 -53', 5, .9)) + box(-37, -32, 74, 13, 6, '#C2CEDF') + many([[-11, -48], [0, -52], [11, -48], [-5, -41], [6, -41]], function (p) { return dot(p[0], p[1], 2.5, INK, 0); });
    },
    lemon: function () { // a whole lemon with a leaf, and a juicy half in front
      return at(-14, -14, -24, solid('M-54 -3C-48 -7 -46 -12 -41 -20C-27 -41 22 -42 37 -20C41 -13 45 -8 53 -6C58 -2 56 6 50 8C44 10 42 15 37 21C20 41 -26 39 -41 19C-45 12 -49 9 -54 6C-57 3 -57 0 -54 -3Z', '#FFE16B', flat('M-46 14C-20 30 24 26 42 -14L60 -8V44H-50Z', '#F8C93F') + flat('M-34 27C-10 38 22 34 38 12L44 20L20 46H-30Z', '#EFB62F') + many([[-26, -12], [-10, 6], [8, -14], [-32, 6], [22, 2], [4, 18], [-14, -24], [28, -14]], function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.4" ry="1.7" fill="#E9AE2C" opacity=".75"/>'; }) + '<ellipse cx="-14" cy="-24" rx="17" ry="5.500" transform="rotate(-12 -14 -24)" fill="#FFF6C9"/>') +
          solid('M50 -4C54 -24 72 -32 88 -28C84 -10 70 2 50 -4Z', '#86CFA0', flat('M50 -4C62 -10 76 -18 88 -28V6H50Z', '#63B482') + line('M54 -7Q68 -14 80 -24', 2.4, '#4F9E70'))) +
        at(22, 26, 0, dot(0, 0, 35, '#FBCB3E') + dot(-1, -1, 30, '#FFF9DD', 0) + many(range(9), function (i) { return at(-1, -1, i * 40, flat('M0 -5C-3 -9 -8.500 -18 -7.500 -23.500Q-6 -27 0 -27T7.500 -23.500C8.500 -18 3 -9 0 -5Z', '#FFDC52') + line('M-3 -21L-1 -13', 2, '#FFF3B0')); }) + dot(-1, -1, 6, '#FFF9DD', 0) + line('M-25 -20Q-19 -28 -9 -31', 3.6, WHITE, ' opacity=".9"'));
    },
    carrots: function () { // two carrots and some slices
      return at(-16, 2, 58, carrot(1.12)) + at(6, -20, 74, carrot(1.12)) + slice(-34, 44, 1.05) + slice(4, 50, 1.05) + slice(40, 42, 1.05);
    },
    cream: function () { // a carton of cream with a folded top. The picture on it shows a big spoon of whipped cream
      return solid('M-42 -22L-30 -48H26L44 -26V52Q44 60 36 60H-34Q-42 60 -42 52Z', '#FFFDF8', flat('M20 -50H50V64H20Z', '#D6E0F0') + flat('M-46 -24L-30 -50H26L20 -22Z', '#A9C4F5') + flat('M20 -22L26 -50L48 -26V-20Z', '#86A8E8') + flat('M-46 26Q-30 18 -14 26T20 24V64H-46Z', '#A9C4F5') + flat('M20 24Q32 18 48 24V64H20Z', '#86A8E8') + line('M-42 -21H20L44 -25', 3, '#7E9BD6') + shine('M-34 -8V12', 5, .9)) +
        line('M20 -21V58', 3, '#B9C8E2') + solid('M-32 -62H26V-46H-32Z', '#C9DAFA', flat('M14 -64H30V-44H14Z', '#A9C0EC') + line('M-28 -54H22', 2.6, '#8FA9D8')) +
        at(-11, 6, 0, dot(0, 0, 21, '#86A8E8', 3.4) + solid('M0 -15C6 -6 11 -1 11 5A11 10 0 0 1 -11 5C-11 -1 -6 -6 0 -15Z', '#FFFDF8', flat('M4 -12L14 0V18H0Q8 6 4 -12Z', '#E6ECF7'), 3) + line('M-5 5Q-4 9 0 10', 2.4, '#A9C4F5'));
    },
    tamarind: function () { // a long brown pod, and an open one with the sticky, sour inside
      function pod(r, w, bumps, from, to) { // a bent pod: a soft wave on both sides, round ends
        var a = [], b = []; range(49).forEach(function (i) { var t = i / 48, g = (from + (to - from) * t) * Math.PI / 180, end = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * t - 1), 7))), h = w * end * (1 + .1 * Math.cos((t * bumps - .5) * 6.283)); a.push([Math.cos(g) * (r + h), Math.sin(g) * (r + h) * .8]); b.unshift([Math.cos(g) * (r - h), Math.sin(g) * (r - h) * .8]); });
        return 'M' + a.concat(b).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z';
      }
      return at(4, 44, 0, line('M55 -57Q66 -66 65 -78', 8) + line('M55 -57Q66 -66 65 -78', 3, '#8C5833') + solid(pod(78, 16, 4, 206, 318), '#C08A58', '<path d="' + pod(67, 9, 4, 200, 322) + '" fill="#9C6840"/>' + '<path d="' + pod(87, 2.4, 4, 222, 262) + '" fill="#E8C197"/>' + many([232, 259, 287], function (g) { g *= Math.PI / 180; return line('M' + (Math.cos(g) * 69).toFixed(1) + ' ' + (Math.sin(g) * 69 * .8).toFixed(1) + 'L' + (Math.cos(g) * 89).toFixed(1) + ' ' + (Math.sin(g) * 89 * .8).toFixed(1), 2.4, '#8C5833', ' opacity=".6"'); }))) +
        at(0, 84, 0, solid(pod(72, 19, 4, 212, 328), '#EBC79B', '<path d="' + pod(72, 12.5, 4, 216, 324) + '" fill="#8A3F2E"/>' + '<path d="' + pod(66, 6, 4, 218, 322) + '" fill="#6C2D24"/>' + '<path d="' + pod(78, 1.8, 4, 226, 250) + '" fill="#D58A72"/><path d="' + pod(78, 1.8, 4, 262, 272) + '" fill="#D58A72"/><path d="' + pod(78, 1.8, 4, 287, 298) + '" fill="#D58A72"/>'));
    },
    stock: function () { // a cube of vegetable stock on its open golden paper, and one that is still wrapped
      function cube(top, left, right, more) { return solid('M-33 -15Q-34 -18 -30 -20L-3 -32Q0 -33 3 -32L30 -20Q34 -18 33 -15V17Q33 21 30 22L3 35Q0 36 -3 35L-30 22Q-33 21 -33 17Z', left, flat('M-36 -18L0 -35L36 -18L0 -2Z', top) + flat('M0 -2L36 -19V24L0 38Z', right) + more); }
      return at(-24, -24, 0, cube('#FFEDB0', '#F7D26A', '#E2B142', line('M-30 -18L0 -17L30 -18M-3 -32L0 -17L0 -4', 2.4, '#D9AB45') + flat('M-33 -13L0 2L-17 13Z', '#FFE596') + flat('M33 -13L0 2L17 13Z', '#EDC15A') + line('M-33 -13L-17 13L0 2L17 13L33 -13', 2.4, '#C4932F') + shine('M-27 -1V10', 3.4, .9)), 1.12) +
        at(20, 36, 0, solid('M-56 2L-40 -10L-28 -8L-8 -18L10 -14L28 -16L40 -6L54 -2L46 8L38 18L16 20L2 26L-18 20L-38 18L-44 8Z', '#FBE08F', flat('M-10 28L4 4L56 -4V30Z', '#EBC258') + line('M-40 -8L-24 6M40 -4L24 8M-34 14L-20 8M34 15L20 10', 2.4, '#D2A545'))) +
        at(20, 20, 0, cube('#E9BE7E', '#D19A58', '#AF7740', many([[-22, -4, 0], [-10, 8, 1], [-24, 12, 1], [-13, 21, 0], [12, 6, 0], [23, -3, 1], [19, 15, 0], [8, 22, 1], [-7, -22, 1], [9, -20, 0], [1, -12, 1]], function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.2" ry="2.2" fill="' + (p[2] ? '#79A862' : '#F6E2B6') + '"/>'; }) + line('M-29 -17L-3 -5M4 -5L28 -16', 2.4, '#F7DDAE')), 1);
    },
    butter: function () { // a block of butter on a blue dish, one slice lies in front
      return solid('M-66 34C-66 28 -52 25 0 25S66 28 66 34C62 50 40 58 0 58S-62 50 -66 34Z', '#A9C4F5', flat('M20 24H70V60H-6Q24 48 20 24Z', '#86A8E8')) + oval(0, 34, 65, 13, '#F4F8FF') + '<ellipse cx="0" cy="36" rx="50" ry="8" fill="#CFDCF2"/>' +
        solid('M-44 -14Q-44 -17 -41 -18L-24 -28Q-21 -30 -17 -30H46Q52 -30 52 -25V16Q52 19 49 21L32 32Q29 34 25 34H-38Q-44 34 -44 28Z', '#FFE58C', flat('M-46 -15L-20 -32H56L30 -15Z', '#FFF7D2') + flat('M30 -15L54 -31V20L30 36Z', '#F2C955') + flat('M-46 25Q-10 30 30 25V38H-46Z', '#F9D873') + line('M-42 -15H29M30 -15L50 -28M30 -13V31', 2.8, '#E3B544') + shine('M-36 -6V8', 5, .95) + shine('M-12 -24H20', 4, .95)) +
        at(-20, 36, 0, solid('M-28 3Q-28 1 -26 -1L-15 -11Q-13 -13 -10 -13H30Q35 -13 35 -9V1Q35 3 33 5L23 14Q21 16 18 16H-24Q-28 16 -28 12Z', '#FFE58C', flat('M-30 2L-13 -15H38L21 2Z', '#FFF7D2') + flat('M21 2L37 -14V5L21 18Z', '#EDBE48') + line('M-26 2H20M21 2L33 -10M21 3V14', 2.6, '#D9A638') + shine('M-9 -7H14', 3.2, .95), 4));
    },
    soy: function () { // a dark bottle with a red cap and a small spout
      return solid('M-15 -34H15V-22C17 -12 36 -6 36 14V52Q36 62 26 62H-26Q-36 62 -36 52V14C-36 -6 -17 -12 -15 -22Z', '#8A5A52', flat('M12 -36H40V66H14C24 30 22 0 12 -20Z', '#6B4146') + '<rect x="-40" y="10" width="80" height="36" fill="#FFF3D6"/>' + flat('M-40 10H40V16H-40ZM-40 40H40V46H-40Z', '#F59A90') + at(0, 28, 0, flat('M0 -10C7 -1 8 8 0 9C-8 8 -7 -1 0 -10Z', '#8A5A52')) + shine('M-26 4Q-24 -4 -16 -8', 5, .6)) +
        solid('M-20 -58Q-20 -64 -14 -64H14Q20 -64 20 -58V-36H-20Z', '#EE7F7F', flat('M8 -66H24V-34H8Z', '#D66A70') + shine('M-12 -56V-44', 4, .7));
    },
    cheese: function () { // a wedge of cheese with holes
      return solid('M-60 14L24 -44Q58 -38 60 -8V44Q60 50 54 50H-54Q-60 50 -60 44Z', '#FFD978', flat('M-64 14H64V54H-64Z', '#F7C65A') + flat('M-60 14L24 -44Q58 -38 60 -8V14Z', '#FFE79C') + many([[-34, 32, 9], [6, 36, 7], [36, 28, 10]], function (h) { return dot(h[0], h[1], h[2], '#E0A53C', 0) + dot(h[0] + 1.5, h[1] + 2, h[2] - 2.4, '#EDB64C', 0); }) + many([[16, -16, 10, 5], [-16, 2, 7, 3.4], [44, -2, 7, 4]], function (h) { return oval(h[0], h[1], h[2], h[3], '#EDB64C', 0); }) + shine('M-36 4L6 -26', 4.5, .8)) + line('M-58 14H58', 3.4, '#D99B3C');
    },
    vinegar: function (open) { // a slim glass bottle with a cork, the label shows an apple
      return solid('M-11 -44H11V-24C12 -10 30 -4 30 16V52Q30 62 20 62H-20Q-30 62 -30 52V16C-30 -4 -12 -10 -11 -24Z', '#EAF6F4', '<rect x="-40" y="-14" width="80" height="80" fill="#F6D58C"/>' + flat('M10 -46H36V66H12C20 30 20 0 10 -20Z', '#D9A94F', .45) + box(-34, 14, 68, 36, 0, '#FFFDF8', 0) + at(0, 33, 0, flat('M0 -8C9 -14 17 -6 13 4C10 13 4 13 0 11C-4 13 -10 13 -13 4C-17 -6 -9 -14 0 -8Z', '#EE7F7F') + line('M0 -9Q1 -14 5 -15', 2.6, '#74A66E')) + shine('M-20 10Q-19 0 -12 -6', 4.5, .9)) +
        (open ? oval(0, -44, 13, 4.5, '#F6FBFA') : solid('M-10 -62H10L12 -42H-12Z', '#DDB07C', flat('M3 -64H16V-40H4Z', '#C2935E')));
    },
    corn: function () { // a cob in its green leaves
      return at(0, 0, 34, solid('M0 -64C20 -58 27 -20 24 10C22 36 12 50 0 52C-12 50 -22 36 -24 10C-27 -20 -20 -58 0 -64Z', '#FFE07A', many(range(7), function (r) { return many(range(5), function (c) { return box(-27 + c * 11 + (r % 2) * 1.5, -58 + r * 14, 9.4, 12, 4.2, c > 2 ? '#F0BC45' : '#FFEDA8', 0); }); })) +
        solid('M4 60C-30 58 -44 24 -36 -20C-22 -6 -8 22 6 40Z', '#93D6A2', flat('M4 62C-14 40 -26 10 -36 -20L-20 -4L12 44Z', '#74BF8B') + line('M-30 2C-24 24 -14 40 -2 50', 2.6, '#5CA777')) + solid('M-4 60C30 60 46 26 38 -14C24 0 6 22 -6 40Z', '#86CFA0', flat('M-4 62C24 50 36 20 38 -14L50 0V66Z', '#68B582') + shine('M10 30Q22 16 28 6', 3.4, .55)));
    },
    honey: function (open) { // a round honey jar with a wooden dipper
      return line('M18 -36L46 -66', 13) + line('M18 -36L46 -66', 5, WOOD) + solid('M-30 -34H30C48 -26 52 -4 52 14C52 44 36 60 0 60S-52 44 -52 14C-52 -4 -48 -26 -30 -34Z', '#FBC65B', flat('M20 -36C36 0 34 40 0 62H60V-36Z', '#EBA53C') + box(-60, 4, 120, 34, 0, '#FFF6DF', 0) + at(0, 21, 0, dot(0, 0, 8, '#FFE07A', 3) + line('M-3 -7V7M3 -7V7', 2.6) + '<ellipse cx="-9" cy="-9" rx="8" ry="5" transform="rotate(35 -9 -9)" fill="#DDF0FB" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="9" cy="-9" rx="8" ry="5" transform="rotate(-35 9 -9)" fill="#DDF0FB" stroke="' + INK + '" stroke-width="2.4"/>') + shine('M-40 0Q-38 -14 -28 -20', 6, .8)) +
        (open ? oval(0, -36, 34, 9, '#FFE9A6') + oval(0, -35, 25, 5.5, '#EBA53C', 0) : solid('M-36 -46Q-36 -52 -30 -52H30Q36 -52 36 -46V-38Q36 -32 30 -32H-30Q-36 -32 -36 -38Z', '#FFE9A6', flat('M-40 -40H40V-28H-40Z', '#F3CF72')) + flat('M-22 -33H4V-16Q4 -10 -2 -10T-8 -16V-22Q-8 -27 -12 -27T-16 -22V-20Q-22 -20 -22 -26Z', '#FFD978'));
    },
    coconut: function () { // half a coconut, full of white milk
      return solid('M-58 -14H58C58 28 34 56 0 56S-58 28 -58 -14Z', '#A9795B', flat('M24 -16H64V60H-10C24 48 34 20 24 -16Z', '#8A5F49') + line('M-44 8Q-40 26 -28 38M-26 12Q-22 32 -12 44M2 14V32M22 10Q22 26 14 40', 3.2, '#C99A78')) + oval(0, -16, 58, 22, '#A9795B') + oval(0, -16, 49, 17, '#FFFDF8', 0) + oval(0, -13, 41, 12, '#EAF1FA', 0) + line('M-26 -15Q-10 -21 8 -18', 4, WHITE);
    }
  };
  // ---- the soup from above: thick, with tomato pieces, herbs and swirls
  function chunk(x, y, t, s) { return at(x, y, t, flat('M-17 3C-19 -7 -7 -12 2 -10C13 -12 20 -4 17 4C14 11 4 10 -3 10C-10 12 -16 10 -17 3Z', '#C95A4E', .55) + flat('M-16 0C-18 -9 -7 -14 2 -12C12 -14 19 -6 16 1C13 8 4 7 -3 7C-10 9 -15 7 -16 0Z', '#EC6F60') + line('M-8 -5Q-2 -9 6 -7', 3, '#FBB2A2'), s); }
  function soupTop() {
    return oval(385, 324, 244, 76, 'var(--soup, #EE8363)') + clip('ch-sc', '<ellipse cx="385" cy="324" rx="242" ry="74"/>',
      '<path d="M141 324A244 76 0 0 1 629 324A244 62 0 0 0 141 324Z" fill="#B9483F" opacity=".38"/>' +
      '<ellipse cx="385" cy="346" rx="190" ry="44" fill="#FFFFFF" opacity=".09"/>' +
      '<g class="ch-swirl" transform="translate(385 326) scale(1 .3)">' + many([[205, 10, 95], [205, 150, 60], [205, 250, 70], [150, 60, 100], [150, 215, 90], [96, 330, 110], [96, 130, 120], [44, 20, 200]], function (w) { var A = w[1] * Math.PI / 180, B = (w[1] + w[2]) * Math.PI / 180, d = 'M' + (Math.cos(A) * w[0]).toFixed(1) + ' ' + (Math.sin(A) * w[0]).toFixed(1) + 'A' + w[0] + ' ' + w[0] + ' 0 ' + (w[2] > 180 ? 1 : 0) + ' 1 ' + (Math.cos(B) * w[0] * .93).toFixed(1) + ' ' + (Math.sin(B) * w[0] * .93).toFixed(1); return line(d, 17, '#C95A4E', ' opacity=".3" transform="translate(0 15)"') + line(d, 15, '#FBB9AA', ' opacity=".7"'); }) + '</g>' +
      '<g class="ch-bits"></g>' + many([[232, 346], [286, 300], [318, 384], [402, 270], [446, 372], [486, 286], [560, 330], [512, 372], [352, 288], [212, 316]], function (p, i) { return i % 2 ? at(p[0], p[1], i * 40, flat('M-6 0Q0 -5 6 0Q0 5 -6 0Z', '#5FAE7C')) : '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="3" fill="#FFC38A"/>'; }) +
      '<g class="ch-cream"></g><g class="ch-bubbles">' + many([[262, 330, 13], [322, 358, 17], [420, 298, 12], [470, 344, 19], [540, 318, 13], [386, 372, 14], [300, 296, 10], [500, 374, 12]], function (b, i) { return '<g transform="translate(' + b[0] + ' ' + b[1] + ')"><g class="ch-bubble" style="animation-delay:-' + i * .47 + 's">' + shape('M' + -b[2] + ' 0A' + b[2] + ' ' + b[2] * .92 + ' 0 0 1 ' + b[2] + ' 0Q0 ' + b[2] * .5 + ' ' + -b[2] + ' 0Z', '#F7A08E', 3) + shine('M' + -b[2] * .5 + ' ' + -b[2] * .3 + 'Q' + -b[2] * .3 + ' ' + -b[2] * .62 + ' 0 ' + -b[2] * .64, 3, .9) + '</g></g>'; }) + '</g>');
  }
  // three different herbs
  function pot_(c) { return solid('M-33 -48H33L25 0H-25Z', c[0], flat('M8 -50H36L28 2H4Z', c[1]) + shine('M-23 -32L-19 -8', 4.5, .6)) + solid('M-39 -64H39V-48Q39 -44 35 -44H-35Q-39 -44 -39 -48Z', c[2], flat('M12 -66H42V-42H12Z', c[0], .8) + shine('M-29 -56H-10', 4, .9)); }
  var HERB = [
    function () { return line('M0 -62V-104', 9) + line('M0 -62V-104', 4, '#74BF8B') + at(-2, -64, -74, leafArt(), .86) + at(2, -64, 74, leafArt(), .86) + at(-2, -76, -48, leafArt(), .92) + at(2, -76, 48, leafArt(), .92) + at(-1, -92, -24, leafArt(), .84) + at(1, -92, 24, leafArt(), .84) + at(0, -98, 0, leafArt(), .72) + pot_(['#F59A90', '#E07B72', '#F9BCB4']); },
    function () { return many([[-15, -30, -112, 0], [16, 33, -108, 0], [-8, -17, -132, 1], [9, 18, -130, 1], [0, 1, -146, 1]], function (p) { var d = 'M' + p[0] + ' -60Q' + p[0] + ' -92 ' + p[1] + ' ' + p[2]; return line(d, 10) + line(d, 4.6, '#86CFA0') + (p[3] ? at(p[1], p[2], 0, solid('M0 -13q5 -4 8 1q7 0 6 7q4 5 -1 9q-1 7 -8 5q-5 4 -10 0q-7 2 -8 -5q-5 -4 -1 -9q-1 -7 6 -7q3 -5 8 -1Z', '#CDBBF3', flat('M3 -16H20V14H3Z', '#AE97E2') + shine('M-6 -6Q-4 -9 0 -9', 3, .8), 3.6)) : ''); }) + pot_(['#8FB1EE', '#6F92D8', '#B9D0F7']); },
    function () { return many([[-24, -72, -58, .8], [24, -72, 58, .8], [-16, -78, -26, 1], [16, -78, 26, 1], [0, -76, 0, 1.12]], function (p) { return at(p[0] * .4, -60, p[2], line('M0 0V-26', 8) + line('M0 0V-26', 3.4, '#74BF8B') + solid('M0 -16C-6 -10 -17 -12 -17 -21C-25 -24 -24 -35 -16 -36C-17 -46 -7 -50 0 -44C7 -50 17 -46 16 -36C24 -35 25 -24 17 -21C17 -12 6 -10 0 -16Z', '#93D6A2', flat('M2 -52H28V-6H2Z', '#74BF8B') + line('M0 -18V-36M0 -26L-8 -32M0 -26L8 -32', 2.4, '#4F9F70'), 3.6), p[3]); }) + pot_(['#FFD977', '#E9B848', '#FFEBB0']); }
  ];
  // ---- the stove, the shelf and what stands on it
  function knob(x, y, turn, r) { r = r || 15; return dot(x, y, r, '#FFF3CF', 4) + flat('M' + x + ' ' + (y - r + 2) + 'A' + (r - 2) + ' ' + (r - 2) + ' 0 0 1 ' + x + ' ' + (y + r - 2) + 'Z', '#EBD39A', .7) + line('M' + x + ' ' + y + 'V' + (y - r * .62), 4.5, INK, ' transform="rotate(' + (turn || 0) + ' ' + x + ' ' + y + ')"'); }
  function pot(x, y, s) { // the yellow soup pot
    return at(x, y, 0, line('M-104 -74H-122Q-138 -74 -138 -61T-122 -48H-104M104 -74H122Q138 -74 138 -61T122 -48H104', 17) + line('M-104 -74H-122Q-138 -74 -138 -61T-122 -48H-104M104 -74H122Q138 -74 138 -61T122 -48H104', 8, '#E8B84E') +
      solid('M-108 -104V-26Q-108 0 -80 0H80Q108 0 108 -26V-104Z', '#FFDF85', flat('M52 -110H112V6H26Q58 -30 52 -110Z', '#F0C256') + flat('M-110 -14Q0 4 110 -14V6H-110Z', '#E8B84E', .55) + shine('M-92 -70V-30', 9, .7)) + oval(0, -104, 110, 25, '#FFF2C2') + oval(0, -101, 94, 17, 'var(--soup, #EE8363)', 3.6) + line('M-62 -104Q-30 -112 10 -109M-8 -95Q26 -92 56 -98', 3.6, '#FBB2A2') + flat('M-46 -98q8 -6 17 0q-6 6 -17 0ZM30 -106q8 -5 16 0q-6 6 -16 0Z', '#C95A4E') + at(-20, -92, 74, leafArt(5), .36) + at(50, -100, -70, leafArt(5), .36), s);
  }
  // one ring of gas fire: a single connected shape, blue at the bottom, 0,0 is the middle of the burner
  function burner(n) { // clean drops of fire close together, small at the sides and tall in the middle: one outline, one fire
    var step = 40, OUT = 'M0 2C-19 2 -26 -11 -23 -25C-20 -39 -7 -46 3 -66C9 -50 23 -40 24 -24C25 -10 17 2 0 2Z', MID = 'M0 2C-13 2 -17 -8 -15 -18C-13 -28 -4 -33 3 -46C8 -34 16 -27 16 -17C16 -7 11 2 0 2Z', IN = 'M0 2C-7 2 -9 -4 -8 -10C-7 -16 -2 -19 2 -27C5 -19 9 -15 9 -9C9 -3 6 2 0 2Z';
    function each(what) { return many(range(n), function (i) { var t = (i - (n - 1) / 2), k = 1.1 - .42 * Math.pow(Math.abs(t) / (n / 2), 2); return '<g transform="translate(' + (t * step).toFixed(1) + ' 0) scale(' + (t < 0 ? 1 : -1) * 1.04 + ' ' + k.toFixed(2) + ')"><g class="ch-flame" style="animation-delay:-' + (i * 340 % 900) + 'ms">' + what + '</g></g>'; }); }
    return '<g class="ch-flames">' + each('<path d="' + OUT + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="8.500" stroke-linejoin="round"/>') + each(flat(OUT, '#F99A5C')) + each(flat(MID, '#FFCF5E') + flat(IN, '#FFF1B8')) + many(range(n), function (i) { return '<ellipse cx="' + ((i - (n - 1) / 2) * step).toFixed(1) + '" cy="1" rx="15" ry="4.500" fill="#86BDF5"/>'; }) + '</g>';
  }
  // ---- jars with things you know at once, bowls that sit in each other
  function jar(x, y, inside, top) { return at(x, y, 0, solid('M-24 -78H24Q37 -76 37 -60V-14Q37 0 23 0H-23Q-37 0 -37 -14V-60Q-37 -76 -24 -78Z', '#F1F9FF', inside + flat('M24 -80H40V2H18Q28 -40 24 -80Z', '#8FB6D6', .2) + shine('M-28 -62V-34', 5, .95)) + solid('M-30 -96H30V-77H-30Z', top[0], flat('M12 -98H34V-75H8Z', top[1]) + shine('M-21 -89H-6', 3.6, .7)), .9); }
  function cookie(x, y, s) { return at(x, y, 0, solid('M0 -14C10 -15 15 -8 15 0C16 9 8 14 0 14C-10 15 -15 8 -15 0C-16 -9 -8 -15 0 -14Z', '#EDB871', flat('M5 -16H18V18H-2Q12 6 5 -16Z', '#D99B52') + many([[-6, -5], [4, -7], [7, 4], [-3, 5], [-10, 3]], function (p) { return dot(p[0], p[1], 2.7, '#7A4E45', 0); }), 3), s); }
var JAM = '<rect x="-40" y="-66" width="80" height="70" fill="#E8697A"/>' + flat('M-40 -66Q-20 -72 0 -66T40 -66V-58H-40Z', '#F58E98') + many([[-26, -48], [-29, -14], [27, -50], [28, -10]], function (p) { return dot(p[0], p[1], 3, '#F9B4B4', 0); }) + box(-24, -52, 48, 42, 8, '#FFF9F0', 3) + at(0, -31, 0, berry(.5));
  var SPAGHETTI = '<rect x="-40" y="-70" width="80" height="72" fill="#FFE08F"/>' + many(range(9), function (i) { return line('M' + (-30 + i * 7.6) + ' ' + (-68 + (i * 5) % 9) + 'V0', 2.4, i % 2 ? '#E3AE4A' : '#F0C567'); }) + '<path d="M-40 -70L-30 -66L-23 -71L-15 -65L-8 -70L0 -66L8 -71L16 -65L24 -70L31 -66L40 -70V-82H-40Z" fill="#F1F9FF"/>';
  function jars() { return jar(926, 230, SPAGHETTI, ['#F3BC8A', '#DB9B63']) + jar(1010, 230, cookie(-15, -14, 1) + cookie(16, -15, 1) + cookie(1, -34, 1) + cookie(-21, -43, .95) + cookie(22, -45, .95), ['#8FB1EE', '#6F92D8']) + jar(1094, 230, JAM, ['#F59A90', '#E07B72']) + at(1094, 230, 0, solid('M-31 -98H31L38 -76Q32 -70 25 -76T12 -76T0 -76T-12 -76T-25 -76T-38 -76Z', '#FFF9F0', many([-26, -8, 10, 28], function (x) { return flat('M' + (x - 4) + ' -100H' + (x + 4) + 'V-66H' + (x - 4) + 'Z', '#F59A90', .75); }) + flat('M-40 -92H40V-85H-40Z', '#F59A90', .75), 4), .9); }
  function bowl(y, a, b, c) { // c: the inside, only the top bowl shows it
    return at(962, y, 0, solid('M-48 0A48 11 0 0 0 48 0C46 24 30 35 18 37V43H-18V37C-30 35 -46 24 -48 0Z', a, flat('M16 -4H52V48H4Q24 26 16 -4Z', b) + shine('M-38 14Q-35 21 -30 25', 4, .7), 4) + (c ? oval(0, 0, 48, 11, a, 4) + oval(0, 1, 38, 6.5, c, 0) : ''));
  }
  function shelfThings() { // these leave the shelf one by one when own plates stand there
    return '<g class="ch-bowls">' + bowl(299, '#F8BBD5', '#E796BA', '#DD86AD') + bowl(314, '#FFE9A6', '#EBCB74') + bowl(329, '#A2DDD0', '#79C2B2') + '</g><g class="ch-spoons">' +
      many([[1048, 298, -13], [1088, 300, 13], [1068, 290, 0]], function (p) { return at(p[0], p[1], p[2], line('M0 6V46', 11) + line('M0 6V46', 4.5, WOOD) + solid('M0 -17C11 -17 13 -4 10 6Q6 14 0 14T-10 6C-13 -4 -11 -17 0 -17Z', '#F0CFA4', oval(1, -1, 6, 9, '#D9AF7E', 0) + shine('M-6 -8Q-5 -12 -2 -13', 2.6, .7), 4)); }) +
      solid('M1038 324H1098L1092 365Q1091 372 1084 372H1052Q1045 372 1044 365Z', '#C6B6F0', flat('M1072 318H1102V374H1068Z', '#A18DD8') + flat('M1036 338H1100V347H1036Z', '#FFF3CF') + shine('M1048 331L1051 335M1052 352L1054 361', 4, .7)) + '</g>';
  }
  function panSide(x, y, s) { // a pizza on a baking tray, seen from the side
    return at(x, y, 0, solid('M-92 -4H92L82 14Q80 18 74 18H-74Q-80 18 -82 14Z', '#9FB0C9', flat('M30 -6H96V20H20Z', '#8094B3') + shine('M-74 5H-30', 4, .7), 4) + oval(0, -5, 92, 13, '#C7D3E4', 4) + oval(0, -8, 74, 12, '#EDB871', 4) + oval(0, -11, 60, 7.5, '#F5D27E', 0) + many([[-34, -11], [2, -8], [34, -12], [-10, -14]], function (p) { return oval(p[0], p[1], 9, 3.4, '#EC7468', 0); }) + many([[-18, -8], [18, -13]], function (p) { return oval(p[0], p[1], 6, 2.4, '#74BF8B', 0); }), s);
  }
  function stove() {
    return '<ellipse cx="214" cy="722" rx="194" ry="13" fill="' + INK + '" opacity=".16"/>' +
      // the back panel, the body down to the floor, and a drawer under the oven
      solid('M52 436H368Q376 436 376 444V466H44V444Q44 436 52 436Z', '#D5DEEB', flat('M330 430H380V470H330Z', '#B9C7DB') + shine('M60 447H86', 4, .8), 4.5) +
      shape('M62 700H358V716Q358 720 354 720H66Q62 720 62 716Z', '#5F6F93', 4.5) +
      solid('M48 482H372V694Q372 704 362 704H58Q48 704 48 694Z', '#A6C0F3', flat('M344 480H376V706H344Z', '#86A4E2') + flat('M44 494H376V505H44Z', '#7E9CDB', .6) + shine('M62 512V540', 5, .5)) +
      solid('M46 464H374Q384 464 384 474V488Q384 498 374 498H46Q36 498 36 488V474Q36 464 46 464Z', '#EDF1F7', flat('M30 484H390V500H30Z', '#C3CEDF') + shine('M56 474H200', 5, .95)) +
      knob(82, 530, -40) + knob(124, 530, 0) + knob(296, 530, 0) + knob(338, 530, 40) +
      solid('M88 556H332Q342 556 342 566V646Q342 656 332 656H88Q78 656 78 646V566Q78 556 88 556Z', '#C4D5F8', flat('M74 647H346V660H74ZM331 550H346V660H331Z', '#A5BDEE') + shine('M88 572V596', 4.500, .7)) +
      solid('M116 584H304Q312 584 312 592V636Q312 644 304 644H116Q108 644 108 636V592Q108 584 116 584Z', '#FFCB85', flat('M100 622H320V650H100Z', '#FFE3AE') + line('M100 634H320', 4.500, '#B98A66') + panSide(210, 620, .74) + flat('M122 650L160 580H176L138 650Z', WHITE, .4)) +
      line('M116 569H304', 14) + line('M116 569H304', 6, '#F4F7FC') +
      solid('M88 664H332Q340 664 340 672V686Q340 694 332 694H88Q80 694 80 686V672Q80 664 88 664Z', '#C4D5F8', flat('M74 686H346V698H74Z', '#A5BDEE'), 4) + line('M178 677H242', 11) + line('M178 677H242', 4, '#F4F7FC') +
      // a tea towel over the oven handle
      solid('M262 562H296V622Q290 627 284 623T273 624T262 621Z', '#FFF9F0', flat('M258 598H300V605H258ZM258 610H300V614H258Z', '#F59A90') + flat('M286 560H300V630H286Z', '#E9DCCB', .6), 4) +
      // the ring that carries the pot
      shape('M126 464L132 442H288L294 464Z', '#6E7C9C', 4) + line('M150 452H270', 6, '#8E9DB8') + line('M112 442H308', 9) + line('M112 442H308', 2.6, '#8E9DB8') + steam(210, 322, .62) + pot(210, 438, .94);
  }
  // ---- the dessert plate: a blue rim with little flowers, and a big tart
  var RIM = 320;
  function dish() {
    return dot(410, 440, RIM, '#A9CDF3') + '<circle cx="410" cy="440" r="312" fill="none" stroke="#D6E8FB" stroke-width="7"/>' +
      many(range(20), function (i) { return at(410, 440, i * 18, i % 2 ? '<circle cx="0" cy="-297" r="5" fill="#FFF9F0"/>' : many(range(5), function (n) { return '<circle cx="' + (Math.sin(n * 1.2566) * 7).toFixed(1) + '" cy="' + (-297 - Math.cos(n * 1.2566) * 7).toFixed(1) + '" r="5" fill="#FFFFFF"/>'; }) + '<circle cx="0" cy="-297" r="4" fill="#FFD977"/>'); }) +
      dot(410, 440, 280, WHITE, 4) + '<circle cx="410" cy="440" r="266" fill="none" stroke="#EFEAF8" stroke-width="10"/>';
  }
  function cloth() { // a soft checked cloth under the plate
    return '<rect width="1200" height="900" fill="#FFF6E3"/>' + many(range(8), function (i) { return '<rect x="' + (i * 160 - 20) + '" y="0" width="80" height="900" fill="#FAD3C8" opacity=".4"/>'; }) + many(range(6), function (i) { return '<rect x="0" y="' + (i * 160 + 10) + '" width="1200" height="80" fill="#FAD3C8" opacity=".4"/>'; });
  }
  function fork(x, y) { return at(x, y, 0, solid('M-19 -150V-96Q-19 -76 -6 -72L-9 138Q-9 152 0 152T9 138L6 -72Q19 -76 19 -96V-150Q19 -156 15 -156T11 -150V-108H4V-150Q4 -156 0 -156T-4 -150V-108H-11V-150Q-11 -156 -15 -156T-19 -150Z', '#E4EAF3', flat('M2 -160H24V160H2Z', '#BFCADB'), 4)); }
  function skewer() { return solid('M-150 -5H112L142 0L112 5H-150Q-155 0 -150 -5Z', '#E8BE86', flat('M-156 1H146V8H-156Z', '#CF9B5E'), 3.6) + solid('M-150 -13H-128V13H-150Q-158 13 -158 0T-150 -13Z', '#F59A90', flat('M-160 2H-126V15H-160Z', '#E07B72'), 3.6); }
  function shelf() {
    return many([232, 372], function (y) { return many([918, 1102], function (x) { return shape('M' + (x - 7) + ' ' + (y + 18) + 'H' + (x + 7) + 'V' + (y + 34) + 'Q' + (x + 7) + ' ' + (y + 41) + ' ' + x + ' ' + (y + 41) + 'T' + (x - 7) + ' ' + (y + 34) + 'Z', WOOD2, 4); }) + solid('M888 ' + y + 'H1132Q1140 ' + y + ' 1140 ' + (y + 8) + 'V' + (y + 14) + 'Q1140 ' + (y + 22) + ' 1132 ' + (y + 22) + 'H888Q880 ' + (y + 22) + ' 880 ' + (y + 14) + 'V' + (y + 8) + 'Q880 ' + y + ' 888 ' + y + 'Z', '#F0CFA4', flat('M876 ' + (y + 13) + 'H1144V' + (y + 24) + 'H876Z', '#D9AF7E') + shine('M896 ' + (y + 7) + 'H1000', 3.6, .6)); }) +
      jars() + shelfThings();
  }

  // ---- THE ROOM: a stove, a window with herbs, one shelf, one table
  function tiles(y, h) { // white tiles with soft lines
    var out = '<rect x="0" y="' + y + '" width="1200" height="' + h + '" fill="#FDFFFE"/>', rows = Math.ceil(h / 44), d = '';
    range(rows).forEach(function (r) { d += 'M0 ' + (y + r * 44) + 'H1200'; range(16).forEach(function (c) { var x = c * 80 + (r % 2) * 40; d += 'M' + x + ' ' + (y + r * 44) + 'v' + Math.min(44, h - r * 44); }); });
    return out + line(d, 3, '#DCEFE8');
  }
  function floor() {
    var V = -260, out = '<rect x="0" y="690" width="1200" height="210" fill="#FFF4E4"/>', ys = [690, 728, 782, 860, 970];
    function X(i, y) { return 600 + i * 118 * (y - V) / (690 - V); }
    ys.slice(0, -1).forEach(function (y, r) { range(16).forEach(function (n) { var i = n - 8, z = ys[r + 1]; if ((n + r) % 2) out += flat('M' + X(i, y).toFixed(1) + ' ' + y + 'L' + X(i + 1, y).toFixed(1) + ' ' + y + 'L' + X(i + 1, z).toFixed(1) + ' ' + z + 'L' + X(i, z).toFixed(1) + ' ' + z + 'Z', '#FADFCF'); }); });
    return out + line('M0 690H1200');
  }
  function hood() {
    return shape('M150 -10H270V130H150Z', 'url(#ch-hood)') + flat('M164 -8H190V128H164Z', WHITE, .6) + shape('M150 126H270L352 236H68Z', 'url(#ch-hood)') + flat('M166 130H194L134 232H92Z', WHITE, .6) + box(54, 230, 312, 34, 12, '#F6C08F') + line('M74 242H250', 4, '#FBDDBE');
  }
  function counter() { // the cupboards along the wall
    return box(372, 486, 850, 206, 0, 'url(#ch-cup)') + many([396, 654, 912], function (x) { return many([0, 124], function (n) { return box(x + n, 512, 114, 150, 12, '#BFE8D4') + line('M' + (x + n + 16) + ' 528H' + (x + n + 60), 4, '#E3F6EC') + dot(x + (n ? 142 : 96), 546, 8, YELLOW, 4); }); }) + '<rect x="372" y="674" width="850" height="16" fill="#7FC3A4"/>' + line('M372 674H1200') +
      box(362, 462, 860, 32, 8, '#F3D3A6') + line('M384 473H760', 4, '#FBE8CB') + line('M900 480H1120', 3.6, '#D9B184');
  }
  function window_() {
    var sky = '<rect x="466" y="80" width="336" height="330" fill="url(#ch-sky)"/>' +
      '<g transform="translate(722 212)"><g class="ch-rays">' + many(range(10), function (i) { return line('M0 -44V-55', 8, '#FFC94A', ' transform="rotate(' + i * 36 + ')"'); }) + '</g>' + dot(0, 0, 33, '#FFE07A', 4) + line('M-19 -8Q-14 -19 -4 -21', 5, '#FFF3BF') + '</g>' +
      flat('M502 226a18 18 0 0 1 2 -36a28 28 0 0 1 52 -6a22 22 0 0 1 34 20a11 11 0 0 1 -2 22Z', WHITE) +
      shape('M440 336Q540 256 650 316T830 300V430H440Z', '#C7E8B8', 4) + shape('M440 380Q580 320 700 368T830 356V430H440Z', '#A4D8A6', 4);
    return box(446, 60, 376, 350, 18, WHITE) + clip('ch-wn', '<rect x="466" y="80" width="336" height="330" rx="8"/>', sky) + box(466, 80, 336, 326, 8, 'none') + line('M634 80V404', 16) + line('M634 80V404', 7, WHITE) +
      // the little curtain
      shape('M438 66H830V108' + many(range(7), function () { return 'q-28 32 -56 0'; }) + 'Z', '#FFF9F0') + many([0, 2, 4, 6], function (i) { return flat('M' + (438 + i * 56) + ' 66h56v42q-28 32 -56 0Z', '#F9B9B0'); }) + shape('M438 66H830V108' + many(range(7), function () { return 'q-28 32 -56 0'; }) + 'Z', 'none') + box(424, 48, 420, 26, 12, WOOD) + line('M442 56H590', 4, '#F8E2C2') +
      // the sill with three herbs
      box(428, 400, 412, 28, 9, '#F3D3A6') + line('M446 409H640', 4, '#FBE8CB') +
      at(530, 402, 0, HERB[0]()) + at(634, 402, 0, HERB[1]()) + at(738, 402, 0, HERB[2]());
  }
  function table() { // the tasting table, with a dessert that still needs a pretty plate
    return '<g transform="translate(14 0)"><ellipse cx="746" cy="872" rx="166" ry="12" fill="' + INK + '" opacity=".13"/>' + shape('M612 730H640L632 874H614ZM852 730H880L878 874H860Z', WOOD2) + shape('M590 706H902L916 742H576Z', '#FAE3C2') + shape('M576 742H916V758Q916 766 908 766H584Q576 766 576 758Z', WOOD) + line('M650 754H800', 3.6, '#D3A877') + '<g class="ch-ontable">' + plateSide(686, 728) + '</g></g>';
  }
  // The long work table in front, over the whole width, so the stove side and the other side weigh the same. The people stand behind it
  function soupBowl(x, y, k, c) { return at(x, y, 0, shape('M-46 -44H46Q43 0 18 0H-18Q-43 0 -46 -44Z', c || '#8FD0C0') + flat('M14 -40H46Q43 0 18 0H2Q18 -14 14 -40Z', INK, .14) + line('M-31 -28Q-27 -14 -19 -10', 5, WHITE, ' opacity=".6"') + shape('M-46 -44H46Q43 0 18 0H-18Q-43 0 -46 -44Z', 'none', 4) + oval(0, -44, 46, 11, WHITE), k); }
  function midTable(k) { // what lies in the middle belongs to the story of the day
    if (k === 'tart') return at(652, 756, 0, at(-686, -728, 0, plateSide(686, 728)), 1.06);
    if (k === 'pizza') return panSide(754, 752, .86);
    return soupBowl(590, 756, .86) + soupBowl(672, 760, .86, '#F7B7C6') + line('M718 754L784 746', 15) + line('M718 754L784 746', 7, '#E8BE86') + oval(712, 755, 15, 8, '#E8BE86', 4);
  }
  function longTable(k) {
    var lemon = function (x, y, r) { return at(x, y, r, solid('M-27 0C-24 -20 20 -22 26 -4Q34 0 26 5C20 22 -22 20 -27 0Z', '#FFE27A', flat('M4 -22H34V22H-8C12 14 14 -8 4 -22Z', '#F2C64F') + shine('M-14 -8Q-8 -13 0 -13', 3.4, .9), 4)); };
    return '<ellipse cx="600" cy="886" rx="470" ry="9" fill="' + INK + '" opacity=".12"/>' + shape('M150 780H184L178 886H158ZM1016 780H1050L1042 886H1022Z', WOOD2) +
      shape('M128 734H1072L1092 772H108Z', '#FAE3C2') + line('M148 746H420', 4, '#FFF3DF') + line('M780 758H1010', 3.6, '#EFD0A4') + solid('M108 772H1092V800Q1092 808 1084 808H116Q108 808 108 800Z', WOOD, flat('M100 794H1100V812H100Z', '#D9AF7E'), 4.5) +
      // a bowl of lemons in front of the stove, and the plates for the guests on the other side
      lemon(214, 716, -14) + lemon(264, 712, 12) + lemon(240, 698, -30) + solid('M176 716H304Q300 756 262 758H218Q180 756 176 716Z', '#8FB1EE', flat('M262 712H308V762H236Q268 748 262 712Z', '#6F93D8') + shine('M192 728Q196 742 206 748', 4.5, .7)) +
      (k === 'pizza' ? '' : many([0, 1, 2], function (i) { return oval(1000 + (i % 2 ? 3 : -2), 757 - i * 11, 62, 10, ['#FFFFFF', '#F7D7DF', '#FFFFFF', '#D5E8F7'][i], 4); })) + midTable(k);
  }
  // One thing of the room by itself, for the moment when everything else goes dark
  function thing(k) { return k === 'soup' ? steam(210, 322, .62) + pot(210, 438, .94) : k === 'oven' ? stove() : midTable(k); }
  function defs() { return '<defs>' + grad('ch-wall', '#FFE9BF', '#FFF5DD') + grad('ch-sky', '#A9DAF8', '#E6F6FE') + grad('ch-cup', '#A5DCC2', '#90CFB2') + grad('ch-inside', '#F9C48E', '#FFE3AE') + grad('ch-hood', '#F7F9FC', '#D3DDEB') + grad('ch-stove', '#A9C3F4', '#8BA9E6') + grad('ch-pot', '#FFE9A0', '#F7CC62', 1) + grad('ch-counter', '#F9E4C6', '#E9C79C') + '</defs>'; }
  function roomArt(o) { return '<rect width="1200" height="900" fill="url(#ch-wall)"/>' + tiles(290, 400) + line('M0 290H1200', 4.5) + floor() + hood() + window_() + shelf() + counter() + stove() + (o && o.table ? table() : ''); }
  function room() {
    return '<rect width="1200" height="900" fill="url(#ch-wall)"/>' + tiles(290, 400) + line('M0 290H1200', 4.5) + floor() + hood() + window_() + shelf() + counter() + stove() +
      at(1050, 650, 0, '<g class="ch-cook">' + cook('worried', 'hold') + '</g>', 1.08) + table() +
      at(452, 852, 0, '<g class="ch-owl" data-owl>' + owl('smile') + '</g>', 1.06) +
      name(452, 890, 'Chef Marco') + name(1050, 890, 'Paloma') + sign(210, 408, 'Soup', 'soup') + hot(50, 446, 326, 256, 'pizza', 'Make a pizza') + sign(208, 690, 'Pizza', 'pizza') + hot(590, 616, 350, 264, 'plate', 'Decorate a dessert') + sign(764, 772, 'Dessert', 'plate');
  }

  // ---- CLOSE TO THE STOVE: the soup
  var TASTES = [['salty', 'Salty', '#8FB1EE'], ['sour', 'Sour', '#F2CF52'], ['sweet', 'Sweet', '#F59A90']];
  // twelve things to add, in four groups: one shelf of the cabinet for each group
  var ADD = { salt: ['Salt', 'salty'], soy: ['Soy sauce', 'salty'], stock: ['Stock cubes', 'salty'], lemon: ['Lemon', 'sour'], vinegar: ['Vinegar', 'sour'], tamarind: ['Tamarind', 'sour'], carrots: ['Carrots', 'sweet'], corn: ['Corn', 'sweet'], honey: ['Honey', 'sweet'], cream: ['Cream', 'soft'], coconut: ['Coconut milk', 'soft'], butter: ['Butter', 'soft'] };
  var GROUPS = [['salty', 'Salty', 'makes it saltier'], ['sour', 'Sour', 'makes it more sour'], ['sweet', 'Sweet', 'makes it sweeter and less sour'], ['soft', 'Creamy', 'makes strong tastes softer']];
  // how it goes into the pot: where it is held, how far it tips, where its opening is then, how many drops
  var POUR = { salt: [400, 160, 0, 9, 1], soy: [330, 122, 60, 9], lemon: [400, 24, 0, 9], vinegar: [330, 122, 60, 9], carrots: [330, 70, 48, 5], corn: [350, 62, 20, 9], honey: [330, 118, 56, 7], tamarind: [400, 24, 0, 7], stock: [400, 26, 0, 9, 1], butter: [400, 18, 0, 3], cream: [330, 112, 58, 9], coconut: [340, 74, 58, 9] };
  function left(x, y, size, t) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="' + size + '" fill="' + INK + '">' + t + '</text>'; }
  function fine(art, k) { return art.replace(/stroke-width="([\d.]+)"/g, function (m, w) { return 'stroke-width="' + (w >= 4 && w <= 5 ? w * k : w * (1 + k) / 2).toFixed(2) + '"'; }); }
  function roundButton(x, y, id, label, art, t, cls) { return '<g class="ch-round ' + (cls || '') + '" data-tap="' + id + '" tabindex="0" role="button" aria-label="' + label + '"><rect x="' + (x - 54) + '" y="' + (y - 50) + '" width="212" height="100" rx="50" fill="transparent"/><g class="ch-lift">' + dot(x, y, 42, YELLOW) + art + '</g>' + words(x + 58, y + 13, 38, t).replace('text-anchor="middle"', 'text-anchor="start"') + '</g>'; }

  function soup() { return root.ChefSoupView.draw({ mood: 'worried' }) + '<g class="ch-adds" pointer-events="none"></g><g class="ch-fall" pointer-events="none"></g>'; }

  // ---- THE PIZZA
  var TOPS = [['tomato', 'Tomato'], ['mushroom', 'Mushroom'], ['onion', 'Onion'], ['pepper', 'Pepper'], ['basil', 'Basil'], ['corn', 'Corn'], ['chicken', 'Chicken'], ['meatball', 'Meatballs']];
  var TOPART = {
    tomato: solid('M0 -34C20 -35 35 -20 34 0C35 20 20 34 0 34C-20 35 -35 20 -34 0C-35 -20 -20 -34 0 -34Z', '#EC7468', '<circle r="25" fill="#F9A497"/>' + many([0, 72, 144, 216, 288], function (r) { return at(0, 0, r, flat('M0 -6C-10 -9 -10 -22 0 -24C10 -22 10 -9 0 -6Z', '#EC7468') + '<ellipse cx="-2.500" cy="-16" rx="2" ry="3.4" fill="#FFE3A0"/><ellipse cx="3.200" cy="-12" rx="1.800" ry="3" fill="#FFE3A0"/>'); }) + shine('M-24 -16Q-18 -25 -8 -28', 4, .7), 4),
    mushroom: solid('M-10 8V27Q-10 34 0 34T10 27V8H27C41 6 38 -33 0 -34C-38 -33 -41 6 -27 8Z', '#FFF5E6', flat('M6 -36H42V12H12V36H4Z', '#EBD6B6', .8) + flat('M-31 -3C-32 -36 32 -36 31 -3Q34 -40 0 -40T-31 -3Z', '#D9B88C') + line('M-22 0Q-18 -16 0 -17T22 0M-12 1Q-9 -8 0 -8T12 1', 2.8, '#CDAA7D') + shine('M-22 -18Q-16 -27 -6 -29', 3.6, .7), 4),
    pepper: '<circle r="34" fill="transparent"/><g fill-rule="evenodd">' + '<path d="M0 -31C10 -40 35 -34 32 -12C44 4 30 33 12 27C5 35 -8 35 -14 27C-34 31 -43 3 -32 -10C-36 -33 -11 -40 0 -31ZM0 -15C-6 -22 -19 -19 -16 -6C-23 4 -16 15 -7 12C-3 18 3 18 7 12C16 14 23 5 16 -5C18 -18 7 -22 0 -15Z" fill="#A5DE94"/><path d="M16.5 -34.5C25.5 -32.6 33.8 -25.2 32 -12C44 4 30 33 12 27L6 14C18 14 23 5 16 -5C18 -18 10 -20 6 -18Z" fill="#7DC072"/></g>' + line('M0 -31C10 -40 35 -34 32 -12C44 4 30 33 12 27C5 35 -8 35 -14 27C-34 31 -43 3 -32 -10C-36 -33 -11 -40 0 -31ZM0 -15C-6 -22 -19 -19 -16 -6C-23 4 -16 15 -7 12C-3 18 3 18 7 12C16 14 23 5 16 -5C18 -18 7 -22 0 -15Z', 4) + shine('M-26 -14Q-26 -24 -18 -27', 4, .7),
    olive: many([[-17, 8], [17, -6]], function (p) { return at(p[0], p[1], 0, solid('M0 -18A18 18 0 1 1 0 18A18 18 0 1 1 0 -18Z', '#9585C4', flat('M4 -20H22V22H-6Q14 6 4 -20Z', '#7565A8') + shine('M-11 -5Q-9 -11 -4 -12', 3.4, .8), 4) + dot(0, 0, 6.5, '#F9A497', 3)); }),
    basil: at(0, 24, 0, at(-3, -8, -56, leafArt(3.6), .92) + at(3, -8, 56, leafArt(3.6), .92) + at(0, 0, 0, leafArt(3.6), 1.08)),
    corn: many([[-13, -13], [11, -15], [-24, 6], [0, 3], [24, 5], [-11, 21], [13, 21]], function (p, i) { return at(p[0], p[1], (i * 37) % 60 - 30, solid('M-9 -10Q0 -15 9 -10L11 6Q8 13 0 13T-11 6Z', '#FFE27A', flat('M3 -16H16V16H-2Q8 2 3 -16Z', '#F0BC45') + shine('M-5 -5V1', 2.8, .9), 3.2)); })
  };
  // onion: two big, thick pieces
  TOPART.onion = many([[-7, -13, -14, 1], [6, 17, 158, .9]], function (p) { return at(p[0], p[1], p[2], solid('M-31 13C-34 -14 -16 -25 0 -25S34 -14 31 13C30 20 20 20 18 13C16 2 10 -4 0 -4S-16 2 -18 13C-20 20 -30 20 -31 13Z', '#FBF1FC', line('M-24.5 14C-26 -8 -13 -15 0 -15S26 -8 24.500 14', 3.4, '#D9B2E4') + flat('M-36 18C-40 -20 -18 -32 0 -32S40 -20 36 18L28 16C30 -10 16 -20 0 -20S-30 -10 -28 16Z', '#B583C8') + shine('M-20 -13Q-13 -20 -4 -21', 3, .7), 4), p[3]); });
  TOPART.chicken = many([[-15, -12, -24], [15, 2, 22], [-10, 22, 70]], function (p) { return at(p[0], p[1], p[2], solid('M-17 2C-20 -8 -10 -15 0 -12C10 -16 21 -9 18 2C17 12 6 14 -2 12C-10 14 -16 10 -17 2Z', '#F9DDB4', flat('M4 -16H24V18H-6C10 8 12 -4 4 -16Z', '#E9BF8B') + line('M-9 -9L-5 9M1 -11L5 10', 3, '#C98B55') + shine('M-14 0Q-13 -5 -10 -7', 2.6, .9), 3.6)); });
  // meatballs: warm brown and a little lumpy, with tomato sauce running over the top and a bit of green
  function meatball(x, y, t, k) {
    var body = 'M-3 -20C6 -23 13 -19 17 -13C23 -7 22 1 20 7C18 15 11 20 3 20C-5 22 -13 19 -17 12C-23 6 -22 -3 -19 -9C-16 -16 -10 -20 -3 -20Z';
    return at(x, y, t, solid(body, '#C98258', flat('M12 -24C22 -4 12 14 -14 14L-10 26H28V-24Z', '#A9643F') + line('M-13 5Q-10 9 -6 8M1 13Q5 14 8 11M13 3Q15 1 15 -3', 2.8, '#8A4C30') +
      flat('M-13 -11C-12 -24 12 -25 14 -12C14 -8 10 -9 8 -7C6 -4 7 1 4 1C1 1 2 -5 -1 -6C-4 -7 -5 -4 -8 -5C-11 -6 -13 -8 -13 -11Z', '#EE6F5E') + shine('M-15 -5Q-15 -10 -12 -13', 3, .7) + at(3, -13, 20, flat('M-5 0Q0 -5 5 0Q0 5 -5 0Z', '#6DB87F')), 4 / k), k);
  }
  TOPART.meatball = meatball(-17, -9, -8, 1.06) + meatball(17, 11, 10, 1.06);
  function tray(list, art) { return box(796, 36, 380, 828, 34, '#F3D9B4') + box(814, 54, 344, 792, 24, '#FBEEDB') + many(list, function (t, i) { var x = 904 + (i % 2) * 164, y = 132 + Math.floor(i / 2) * 194; return '<g class="ch-pick" data-pick="' + t[0] + '" tabindex="0" role="button" aria-label="' + t[1] + '" transform="translate(' + x + ' ' + y + ')"><rect x="-78" y="-68" width="156" height="176" fill="transparent"/>' + dot(0, 0, 61, WHITE) + '<g class="ch-lift">' + at(0, 0, 0, art[t[0]], 1.18) + '</g><g class="ch-padlock" transform="translate(44 -42)">' + dot(0, 0, 21, '#FFFDF8', 4) + line('M-6 -2V-6A6 6 0 0 1 6 -6V-2', 4) + box(-9, -3, 18, 14, 4, '#C9B9EC', 3) + '</g></g>' + '<g pointer-events="none">' + words(x, y + 96, 30, t[1]) + '</g>'; }); }
  function wood() { return '<rect width="1200" height="900" fill="url(#ch-counter)"/>' + line('M0 150H1200M0 420H1200M0 690H1200', 4, '#D9B184') + line('M60 60H260M520 230H700M40 560H180M560 800H760M860 850H1080', 3.4, '#DDB88B'); }
  // ---- things on the table, seen from above like the pizza
  function ring(x, y, r, out, side, inside) { return oval(x + 4, y + 12, r + 4, r + 2, INK, 0, .12) + dot(x, y, r, out) + '<path d="M' + (x - r + 9) + ' ' + y + 'A' + (r - 9) + ' ' + (r - 9) + ' 0 0 1 ' + (x - 10) + ' ' + (y - r + 9) + '" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".8"/>' + dot(x, y, r - 17, side, 3.6) + inside; }
  function sauceJar(open) { // the open jar: a glass edge, thick sauce with a swirl and herbs. The lid lies next to it
    return ring(1062, 300, 112, '#DCEDF8', '#D9604F', '<circle cx="1064" cy="305" r="88" fill="#EE7C69"/>' + line('M1010 300C1014 252 1090 240 1112 288S1080 366 1046 342S1048 284 1076 300', 9, '#F9A796', ' opacity=".8"') + at(1026, 350, 60, leafArt(3.4), .8) + at(1104, 340, -40, leafArt(3.4), .7) + many([[1012, 326], [1070, 236], [1120, 306], [1064, 372]], function (p) { return dot(p[0], p[1], 3.4, '#5FAE7C', 0); })) + words(1062, 456, 30, 'Sauce') + (open ? '' :
      oval(1076, 652, 86, 84, INK, 0, .12) + many(range(24), function (i) { return line('M0 -74V-82', 7, INK, ' transform="translate(1072 640) rotate(' + i * 15 + ')"'); }) + dot(1072, 640, 78, '#F9D27A') + dot(1072, 640, 58, '#FFE6A3', 3.6) + '<path d="M1022 616A54 54 0 0 1 1056 590" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>' + at(1072, 642, 0, solid('M0 -20C20 -30 38 -16 34 6C31 26 14 32 0 30C-14 32 -31 26 -34 6C-38 -16 -20 -30 0 -20Z', '#EE7F7F', flat('M10 -28H42V36H-6Q24 14 10 -28Z', '#D66A70') + shine('M-23 -4Q-22 -14 -13 -16', 5, .8), 4) + solid('M0 -18L-20 -26L-6 -30L0 -40L6 -30L20 -26Z', '#86CFA0', '', 3.4)));
  }
  function cheeseBowl(name) { // a bowl full of grated cheese
    return ring(1062, 300, 116, '#A9C8F4', '#EDB64C', '<circle cx="1062" cy="302" r="92" fill="#FFE08A"/>' + many(range(46), function (i) { var a = i * 2.4, r = Math.sqrt((i + .5) / 46) * 78; return at((1062 + Math.cos(a) * r).toFixed(1), (302 + Math.sin(a) * r).toFixed(1), (i * 67) % 180, '<rect x="-17" y="-5" width="34" height="10" rx="5" fill="' + (i % 3 ? '#FFF1B8' : '#FFE08A') + '" stroke="#DFA944" stroke-width="2.6"/>'); })) + (name === false ? '' : words(1062, 460, 30, 'Cheese'));
  }
  function flour() { // a bowl of flour with a little hill in the middle
    return ring(1062, 300, 112, '#F8B4D0', '#EADFD0', '<path d="M976 306C980 262 1010 226 1060 222C1112 224 1146 262 1148 304C1144 352 1106 384 1062 386C1016 384 980 350 976 306Z" fill="#FFFDF8"/>' + line('M1004 318Q1030 292 1058 312T1118 306M1024 354Q1050 334 1074 350T1110 344M1022 272Q1048 254 1072 268T1108 262', 6, '#EADFD0') + many([[1000, 290], [1090, 326], [1046, 288], [1124, 282], [1060, 374]], function (p) { return dot(p[0], p[1], 3, '#EADFD0', 0); })) + words(1062, 456, 30, 'Flour') + oval(1066, 716, 66, 11, INK, 0, .14) + at(1062, 628, 0, ADDART.salt(), 1.36) + words(1062, 766, 30, 'Salt');
  }
  function pin() { // the rolling pin
    return at(128, 440, 0, oval(8, 8, 46, 250, INK, 0, .1) + solid('M-13 -262Q-13 -280 0 -280T13 -262V-200H-13ZM-13 200H13V262Q13 280 0 280T-13 262Z', '#F59A90', flat('M4 -284H16V284H4Z', '#DE7D77')) + solid('M-42 -186Q-42 -204 -24 -204H24Q42 -204 42 -186V186Q42 204 24 204H-24Q-42 204 -42 186Z', '#F0CFA4', flat('M14 -210H46V210H14Z', '#D9AF7E') + line('M-6 -150V-60M4 20V130M-16 60V150', 3.4, '#DDB88B') + shine('M-28 -170V60', 7, .6)));
  }
  function onTable(id, art) { return '<g class="ch-side" data-for="' + id + '" pointer-events="none">' + art + '</g>'; }
  // ---- an oven glove, from its own side: 0,0 is where it holds the tray. The thumb comes in front of the tray
  // an oven glove, round like a real hand: light on one side, dark on the other, and an arm that comes out of the open cuff
  function gloveBack() {
    return solid('M-66 206C-64 214 -60 400 -62 660H78C80 400 78 300 80 206Z', '#FFFDF8', flat('M34 190H96V670H26C38 500 40 320 34 190Z', '#D5DEEB') + flat('M-70 190H90V232Q10 262 -70 232Z', '#B9C5D8') + line('M-60 330Q0 350 44 326M-58 440Q6 462 42 436', 4, '#DCE4EF')) +
      solid('M-62 172C-80 92 -76 -4 -46 -48C-16 -88 42 -78 62 -30C84 26 80 100 78 172Z', '#F0897F', flat('M-70 176C-84 80 -70 -10 -40 -44C-14 -72 22 -66 28 -34C-2 -28 -26 20 -26 176Z', '#F8ABA1') + flat('M40 -80C64 -10 62 90 44 180H110V-80Z', '#D26C6B') + flat('M66 -40C80 20 80 100 72 180H110V-40Z', '#B95A60') +
        line('M-74 30Q0 -14 78 34M-76 100Q2 62 82 104M-16 -76Q-34 50 -22 176M34 -74Q46 50 36 176', 4, '#C9625F', ' opacity=".55"') + many([[-48, 64, 6], [4, 38, 10], [58, 66, 5], [-46, 138, 6], [6, 116, 10], [58, 140, 5], [-36, -8, 7], [12, -36, 9]], function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="9" fill="#FFE1D8"/>'; }) + shine('M-56 40Q-54 -10 -34 -34', 9, .75) + flat('M-90 150Q10 178 100 150V190H-90Z', '#A94F57', .45)) +
      solid('M-80 164Q8 188 94 164V206C94 236 -80 236 -80 206Z', '#FFE07A', flat('M36 160H110V240H26Q40 200 36 160Z', '#EDBB45') + flat('M74 160H110V240H70Z', '#D9A233') + shine('M-68 184V204', 7, .9)) + '<ellipse cx="7" cy="212" rx="78" ry="15" fill="#8C6A2C"/>' + flat('M-66 210C-64 230 -62 260 -62 290H76C78 260 79 230 80 210Q8 232 -66 210Z', '#C3CDDD') + flat('M-66 218C-64 240 -62 262 -62 290H40C42 262 38 240 36 226Q-14 230 -66 218Z', '#F1F4F9');
  }
  function gloveThumb() { // the thumb lies on the tray, so it throws a shadow on it
    var t = 'M-60 98C-106 76 -132 22 -115 -13C-102 -39 -65 -32 -60 -4C-55 22 -38 40 -18 52C-26 76 -42 94 -60 98Z';
    return '<g class="ch-thumb"><path d="' + t + '" transform="translate(-13 15)" fill="#4B4668" opacity=".28"/>' + solid(t, '#F0897F', flat('M-128 -20C-112 -46 -84 -34 -82 -14C-92 20 -78 56 -52 80L-70 110C-120 80 -136 30 -128 -20Z', '#F8ABA1') + flat('M-66 -34C-58 10 -46 44 -30 60C-36 76 -46 90 -58 104H0V-34Z', '#D26C6B') + line('M-118 26Q-92 8 -58 20', 4, '#C9625F', ' opacity=".55"') + shine('M-110 6Q-110 -12 -98 -19', 8, .85)) + '</g>';
  }
  // The oven door. Closed it is a window in front of the pizza, open it hangs down towards you
  function doorShut() {
    return '<path d="M116 220H1084Q1114 220 1114 250V816Q1114 846 1084 846H116Q86 846 86 816V250Q86 220 116 220ZM182 316Q158 316 158 340V782Q158 806 182 806H1018Q1042 806 1042 782V340Q1042 316 1018 316Z" fill-rule="evenodd" fill="#C4D5F8" stroke="' + INK + '" stroke-width="5"/>' + flat('M96 818H1104Q1102 836 1084 838H116Q98 836 96 818Z', '#A5BDEE') + '<rect x="160" y="318" width="880" height="486" rx="22" fill="#FFFFFF" opacity=".07"/>' + flat('M250 318H372L214 804H162V590Z', WHITE, .16) + flat('M410 318H446L288 804H252Z', WHITE, .16) + shine('M106 262V380', 7, .8) +
      line('M330 292V268M870 292V268', 14) + line('M300 268H900', 27) + line('M300 268H900', 16, '#F4F7FC') + line('M306 272H894', 5, '#C3CEDF');
  }
  function doorOpen() { return shape('M100 846H1100L1146 896Q1148 912 1130 912H70Q52 912 54 896Z', '#C4D5F8') + shape('M172 856H1028L1052 888H148Z', '#FFE3AC', 4) + flat('M190 860H420L396 886H160Z', WHITE, .35); }
  function gloves(which) { return many([1, -1], function (k) { return '<g transform="translate(' + (600 + k * 372) + ' 716) scale(' + k + ' 1) rotate(-20)">' + which() + '</g>'; }); }
  function goOn(x, y, w, h, id, label, art) { return '<g class="ch-goon" data-tap="' + id + '" tabindex="0" role="button" aria-label="' + label + '"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="26" fill="transparent"/><g>' + art + '</g></g>'; }
  function miniOven(x, y, s) { return at(x, y, 0, box(-66, -66, 132, 128, 18, '#8FB1EE', 5) + '<rect x="24" y="-62" width="38" height="120" rx="12" fill="#7196DC" opacity=".7"/>' + dot(-36, -44, 9, PAPER, 3.6) + dot(-10, -44, 9, PAPER, 3.6) + line('M18 -44H46', 7, WHITE) + box(-50, -24, 100, 70, 12, '#FFD48C', 4.4) + line('M-38 -10H38', 6, '#F58F6C') + shape('M-32 30L0 6L32 30Z', '#F5D08C', 4) + dot(-6, 22, 5, '#EC7468', 2.6) + dot(10, 24, 5, '#EC7468', 2.6), s); }
  function binArt(x, y, s) { return at(x, y, 0, solid('M-46 -48H46L36 56Q35 64 26 64H-26Q-35 64 -36 56Z', '#A9D8CC', flat('M18 -52H52V68H8Z', '#82BFB0') + line('M-20 -28L-15 44M0 -28V44M20 -28L15 44', 5, '#5E9F90')) + box(-56, -70, 112, 24, 11, '#C6EADF', 4.6) + line('M-16 -72Q-16 -86 0 -86T16 -72', 5), s); }
  function bell(x, y, s) { return at(x, y, 0, solid('M-54 26C-54 -20 -30 -42 0 -42S54 -20 54 26Z', '#FFD977', flat('M20 -46H60V30H8Q34 -4 20 -46Z', '#EDBB4B') + shine('M-36 8Q-32 -18 -14 -28', 7, .95), 5) + box(-66, 24, 132, 20, 9, '#8FB1EE', 5) + dot(0, -50, 11, '#F59A90', 4.4), s); }
  function pizza() {
    return wood() + onTable('shape', flour()).replace('data-for="shape"', 'data-for="none"') + onTable('sauce', sauceJar(true)) + onTable('cheese', cheeseBowl()) + '<g class="ch-side" data-for="shape">' + goOn(1056, 300, 250, 330, 'next', 'The sauce. Go on', at(0, 0, 0, sauceJar())) + '</g><g class="ch-side" data-for="sauce">' + goOn(1056, 760, 250, 240, 'next', 'The cheese. Go on', at(259.5, 515, 0, cheeseBowl(false), .75) + words(1056, 860, 30, 'Cheese')) + '</g><g class="ch-side" data-for="cheese">' + goOn(1056, 760, 250, 240, 'next', 'The toppings. Go on', dot(1056, 740, 82, '#D9D2F6', 5) + dot(1056, 740, 66, '#F3EEFE', 4) + many([['mushroom', -28, -26], ['pepper', 30, -20], ['tomato', -26, 30], ['basil', 30, 30]], function (t) { return at(1056 + t[1], 740 + t[2], 0, TOPART[t[0]], .84); }) + words(1056, 860, 30, 'Toppings')) + '</g>' + '<g class="ch-side" data-for="shape sauce cheese" pointer-events="none">' + pin() + '</g>' +
      '<g class="ch-board">' + oval(410, 470, 330, 326, INK, 0, .12) + box(372, 740, 76, 190, 30, WOOD2) + dot(410, 440, 322, '#E3B988') + '<circle cx="410" cy="440" r="302" fill="none" stroke="#C99768" stroke-width="4"/>' +
      '<g data-pizza><g class="ch-dough">' + shape('M0 0', '#FBE3B8') + '<path d="M0 0" fill="none" stroke="#FFF6E2" stroke-width="9"/></g><clipPath id="ch-pz"><path d="M0 0"/></clipPath><g clip-path="url(#ch-pz)"><g class="ch-sauce"></g><g class="ch-cheese"></g></g><g class="ch-tops"></g></g><g class="ch-pulls">' + many(range(8), function () { return '<g><g class="ch-pull">' + dot(0, 0, 17, YELLOW) + '</g></g>'; }) + '</g></g>' +
      '<g class="ch-tray">' + tray(TOPS, TOPART) + '</g>' +
      '<g class="ch-tool" pointer-events="none"></g><g class="ch-drag" pointer-events="none"></g>' +
      '<g class="ch-tobake">' + goOn(92, 780, 170, 200, 'bake', 'The oven. Bake the pizza', miniOven(92, 764, 1) + words(92, 862, 30, 'Oven')) + '</g><g class="ch-bin" pointer-events="none"><g class="ch-binart">' + dot(82, 780, 50, '#FFE3DF') + dot(82, 780, 38, RED, 4) + line('M66 764L98 796M98 764L66 796', 10, WHITE) + '</g></g>' +
      // the oven, seen from the front: the bar and the knob on top, the warm inside below
      '<g class="ch-bake"><rect width="1200" height="900" fill="#A6C0F3"/>' + shine('M30 30V170', 9, .5) + solid('M66 204H1134Q1160 204 1160 230V842Q1160 868 1134 868H66Q40 868 40 842V230Q40 204 66 204Z', '#E4EAF3', flat('M40 838H1160V870H40ZM1130 204H1162V870H1130Z', '#C3CEDF') + shine('M62 250V350', 8, .9)) +
        '<clipPath id="ch-bm"><rect x="100" y="238" width="1000" height="584" rx="28"/></clipPath><g clip-path="url(#ch-bm)">' + flat('M90 230H1110V830H90Z', '#F2AE6C') + flat('M210 300H990V690H210Z', '#FFD48C') + flat('M90 230H1110L990 300H210Z', '#E39B59') + flat('M90 830H1110L990 690H210Z', '#FFE3AC') +
        '<g class="ch-glow">' + '<ellipse cx="600" cy="300" rx="330" ry="120" fill="#FFF0BE" opacity=".6"/>' + many([[290, 276], [250, 772]], function (g) { var x2 = 1200 - g[0]; return line('M' + g[0] + ' ' + g[1] + 'H' + x2, 20) + line('M' + g[0] + ' ' + g[1] + 'H' + x2, 10.500, '#F58F6C') + line('M' + (g[0] + 14) + ' ' + (g[1] - 3) + 'H' + (x2 - 60), 3.4, '#FFC9A6'); }) + '</g>' +
        line('M90 230L210 300M1110 230L990 300M210 300H990V690H210ZM210 690L90 830M990 690L1110 830', 4, '#C98550') + many([400, 500], function (y) { return line('M108 ' + (y - 14) + 'L200 ' + (y + 2) + 'M1092 ' + (y - 14) + 'L1000 ' + (y + 2), 7, '#D98F50'); }) +
        // the rack
        line('M190 652H1010', 11) + line('M190 652H1010', 4.500, '#D3DDEB') + many([-6, -5, 5, 6], function (x) { return line('M' + (600 + x * 66) + ' 652L' + (600 + x * 81) + ' 728', 4.500, '#8094B3'); }) + line('M96 728H1104', 16) + line('M96 728H1104', 7.500, '#D3DDEB') + '</g>' + box(100, 238, 1000, 584, 28, 'none') +
        '<g class="ch-dooropen" transform="translate(0 846) scale(1 0) translate(0 -846)">' + doorOpen() + '</g><g class="ch-out"><g class="ch-hands" hidden>' + gloves(gloveBack) + '</g><ellipse class="ch-traydark" cx="600" cy="726" rx="380" ry="96" fill="#7A5A55" opacity=".2"/>' + solid('M196 684A404 108 0 0 0 1004 684L996 704A396 108 0 0 1 204 704Z', '#7F90AE', flat('M700 660H1010V840H660Z', '#6B7C9C')) + oval(600, 684, 404, 108, '#B4C2D6') + oval(600, 687, 380, 95, '#94A5C0', 4) +
        '<g class="ch-inoven"></g><g class="ch-hands" hidden>' + gloves(gloveThumb) + '</g></g><g class="ch-doorshut">' + doorShut() + '</g>' +
        // how it bakes
        box(70, 22, 820, 160, 30, PAPER) + words(480, 62, 29, 'How the pizza bakes') + '<clipPath id="ch-bar"><rect x="110" y="84" width="740" height="34" rx="17"/></clipPath><g clip-path="url(#ch-bar)"><rect x="110" y="84" width="740" height="34" fill="#FFF3CF"/><rect x="421" y="84" width="237" height="34" fill="#A9E2BF"/><rect x="658" y="84" width="192" height="34" fill="#C9A08C"/></g>' + line('M421 84V118M658 84V118', 4) + box(110, 84, 740, 34, 17, 'none', 4) +
        words(266, 160, 27, 'Still soft') + words(540, 160, 27, 'Just right') + words(754, 160, 27, 'Burnt') + '<g class="ch-bakepoint" transform="translate(126 101)">' + dot(0, 0, 23, '#FFB36B') + '</g>' +
        '<g data-tap="ovenoff" tabindex="0" role="button" aria-label="Turn the oven off"><rect x="920" y="10" width="208" height="168" fill="transparent"/><g class="ch-ovenknob">' + knob(1024, 64, 0, 40) + '</g>' + words(1024, 150, 32, 'Turn it off') + '</g>' + '</g>' +
      // the finished pizza on a round board
      '<g class="ch-done">' + cloth() + '<ellipse cx="612" cy="640" rx="540" ry="230" fill="' + INK + '" opacity=".13"/>' + solid('M70 540A530 260 0 0 0 1130 540V572A530 260 0 0 1 70 572Z', '#C99768', '') + oval(600, 540, 530, 260, '#E9C294') + '<ellipse cx="600" cy="540" rx="504" ry="243" fill="none" stroke="#D3A877" stroke-width="4"/><g class="ch-ready"><g></g></g><g class="ch-hot">' + steam(600, 172, 1.7).replace(/ch-steam/g, 'ch-rise') + '</g></g><g class="ch-after"><g class="ch-if-light">' + goOn(1080, 760, 200, 220, 'more', 'Back into the oven', miniOven(1080, 754, 1.12)) + '</g><g class="ch-if-burnt">' + goOn(1080, 760, 200, 230, 'again', 'Into the bin. Make a new one', binArt(1080, 760, 1.1)) + '</g></g>';
  }

  // ---- THE PLATE
  var DECO = [['berry', 'Strawberry'], ['leaf', 'Mint'], ['flower', 'Flower']], SAUCE = [['#F07F92', 'Berry', '#D95C74'], ['#F9C255', 'Mango', '#E5A02F'], ['#A184D2', 'Grape', '#8063B4']];
  var FRUIT = [berry(.5), at(0, 0, 0, solid('M-15 4C-15 -10 0 -17 9 -11C17 -4 14 12 2 14C-8 16 -15 12 -15 4Z', '#F9B455', flat('M-16 -6Q2 -2 6 16L-16 18Z', '#F08F62') + shine('M2 -8Q7 -7 9 -3', 2.6, .8), 3) + at(6, -10, 60, leafArt(5), .24)), many([[-7, -5], [7, -5], [0, -4], [-4, 4], [4, 4], [0, 12]], function (p) { return dot(p[0], p[1], 5.6, '#A184D2', 2.6) + dot(p[0] - 1.6, p[1] - 1.8, 1.4, WHITE, 0); }) + at(1, -10, 20, leafArt(5), .22)];
  var DECOART = { berry: berry(1.05), leaf: leaf(1.3), flower: many(range(5), function (i) { return at(0, 0, i * 72, solid('M0 -4C-18 -12 -16 -34 -5 -34Q0 -30 5 -34C16 -34 18 -12 0 -4Z', '#D3C6F6', flat('M0 -2C18 -12 16 -34 5 -36L0 -32Z', '#B7A4E8') + line('M0 -10V-20', 2.4, '#8F79CB'), 3.4)); }) + dot(0, 0, 9, YELLOW, 3.4) + many([[-3, -2], [3, -1], [0, 4]], function (p) { return dot(p[0], p[1], 1.3, '#D99A2E', 0); }) };
  function plate() {
    return cloth() + '<g class="ch-setting">' + fork(44, 470) + '<g class="ch-guest">' + at(776, 470, 0, solid('M0 -156C22 -156 27 -128 24 -108C21 -88 11 -80 7 -74L9 138Q9 152 0 152T-9 138L-7 -74C-11 -80 -21 -88 -24 -108C-27 -128 -22 -156 0 -156Z', '#E4EAF3', flat('M4 -160H34V160H4Z', '#BFCADB') + shine('M-12 -118Q-11 -136 -4 -142', 4, .9), 4)) + oval(800, 206, 78, 76, INK, 0, .12) + dot(794, 196, 74, '#EEF8FE') + dot(794, 196, 58, '#FFC46B', 4) + dot(812, 212, 22, '#FFE9A8', 3.4) + line('M812 192V232M792 212H832', 3, '#F0A94E') + line('M764 172L712 116', 15) + line('M764 172L712 116', 7, '#F59A90') + shine('M748 178Q752 160 768 152', 5, .9) + '</g>' + oval(410, 472, 326, 322, INK, 0, .12) + '<g data-plate>' + dish() + '<clipPath id="ch-pl"><circle cx="410" cy="440" r="277"/></clipPath><g clip-path="url(#ch-pl)" class="ch-lines"></g><g class="ch-deco"></g>' + oval(414, 452, 134, 130, INK, 0, .1) + at(410, 440, 0, tart(), 1.3) + '</g></g><g class="ch-panel">' +
      box(770, 62, 412, 760, 34, '#F3D9B4') + box(788, 80, 376, 724, 24, '#FBEEDB') +
      many(SAUCE, function (s, i) { var x = 854 + i * 122; return '<g class="ch-sauceb" data-sauce="' + i + '" tabindex="0" role="button" aria-label="' + s[1] + ' sauce" transform="translate(' + x + ' 208)"><rect x="-59" y="-116" width="118" height="224" fill="transparent"/>' + box(-55, -114, 110, 216, 24, '#FFE38A', 0).replace('<rect', '<rect class="ch-chosen"') + '<g class="ch-lift">' + at(0, 0, 0, solid('M-9 -58L-5 -92H5L9 -58Z', PAPER, flat('M2 -94H12V-56H2Z', '#DDD6EA'), 4) + solid('M-19 -62H19V-42H-19Z', PAPER, flat('M6 -64H22V-40H6Z', '#DDD6EA'), 4) + solid('M-26 -42H26Q35 -30 35 -14V48Q35 60 23 60H-23Q-35 60 -35 48V-14Q-35 -30 -26 -42Z', s[0], flat('M14 -46H40V64H10Q24 10 14 -46Z', s[2]) + shine('M-24 -20V-6', 6, .65)) + dot(0, 22, 23, PAPER, 3.6) + at(0, 23, 0, FRUIT[i]), 1.08) + '</g><g pointer-events="none">' + words(0, 94, 25, s[1]) + '</g></g>'; }) +
      '<g class="ch-sauceb" data-sauce="3" tabindex="0" role="button" aria-label="Wooden stick" transform="translate(976 382)"><rect x="-180" y="-52" width="360" height="104" fill="transparent"/>' + box(-177, -46, 354, 92, 24, '#FFE38A', 0).replace('<rect', '<rect class="ch-chosen"') + '<g class="ch-lift"><g class="ch-stick">' + at(8, -16, 0, skewer()) + '</g></g><g pointer-events="none">' + words(0, 34, 25, 'Wooden stick') + '</g></g>' +
      many(DECO, function (d, i) { var x = 854 + i * 122; return '<g class="ch-pick" data-pick="' + d[0] + '" tabindex="0" role="button" aria-label="' + d[1] + '" transform="translate(' + x + ' 520)"><rect x="-59" y="-68" width="118" height="150" fill="transparent"/>' + dot(0, 0, 55, WHITE) + '<g class="ch-lift">' + at(0, 0, 0, DECOART[d[0]], 1.1) + '</g></g>'; }) + '<g pointer-events="none">' + words(976, 624, 26, 'Drag onto the plate') + '</g>' +
      '<g class="ch-key" data-key="pattern" tabindex="0" role="switch" aria-checked="true" aria-label="Pattern, six times around">' + box(812, 668, 328, 104, 34, WHITE) + words(908, 730, 30, 'Pattern') + '<g class="ch-sw">' + box(1012, 694, 98, 52, 26, '#DDE3EC', 4) + dot(1038, 720, 18, WHITE, 4) + '</g></g></g>' +
      '<g class="ch-drag" pointer-events="none"></g>' + '<g class="ch-served">' + goOn(84, 800, 160, 170, 'platdone', 'The bell. The plate is ready', bell(84, 800, .95)) + '</g>';
  }

  // ===============================================================
  // PLAYING
  // ===============================================================
  function strips(list, w) { var d = ['M-27 12A28 28 0 0 1 27 12', 'M-22 9A22 24 0 0 1 22 9', 'M-30 8Q-20 -16 2 -17T30 2', 'M-18 10A18 20 0 0 1 18 10']; return many(list, function (p, i) { return at(p[0], p[1], p[2], line(d[i % 4], w + 5, '#A9682F') + line(d[i % 4], w, '#F6C268') + line(d[i % 4], 2.4, '#FFEBB5')); }); }
  TOPART.thin = strips([[-14, -10, 10], [14, 6, 195], [4, -20, 95]], 8.5); TOPART.hidden = TOPART.onion + '<path d="M-42 2C-40 -12 -24 -8 -14 -14C0 -20 10 -4 22 -10C36 -14 46 -2 42 10C40 22 30 18 28 30C26 40 14 38 12 28C6 22 0 30 -4 36C-10 44 -22 38 -20 26C-32 26 -44 16 -42 2Z" fill="#FFDE80" stroke="#E2A63F" stroke-width="3"/>' + oval(-14, 4, 13, 6, '#FFF3C6', 0) + oval(18, 6, 9, 5, '#FFF3C6', 0);
  // THE THICK PIZZA, seen from the front. Every point of the flat pizza gets a place in the picture and a height:
  // the crust stands up, the cheese is a soft hill, and the toppings are thick things that stand on it.
  // h is the heat from 0 to 1. From .74 on everything burns, not only the crust
  var RIGHT = .42, BURNT = .74;
  function warm(a, b, c, h, k) { var g = Math.max(0, Math.min(1, (h - .08) / .36)), d = Math.max(0, Math.min(1, (h - .66) / .3)); return 'rgb(' + a.map(function (v, i) { v += (b[i] - v) * g; v += (c[i] - v) * d; return Math.round(Math.min(255, v * (k || 1))); }).join(',') + ')'; }
  var THICK = { thin: [4, '#E0A24A'], hidden: [9, '#C58FB5'], tomato: [11, '#C8574D'], mushroom: [13, '#CDAF86'], pepper: [15, '#69A95F'], olive: [13, '#64568F'], basil: [4, '#5CA777'], onion: [9, '#C58FB5'], corn: [11, '#D9A234'], chicken: [16, '#CE9C66'], meatball: [0] };
  function plain(art, c) { return art.replace(/fill="(?!none|transparent)[^"]*"/g, 'fill="' + c + '"').replace(/stroke="(?!none)[^"]*"/g, 'stroke="' + c + '"').replace(/ opacity="[^"]*"/g, ''); }
  // a topping that has sunk into the melted cheese. The cheese follows its own shape: a soft hollow below, and a soft rim that covers its foot
  function foot_(art, wide) { return art.replace(/ clip-path="[^"]*"/g, '').replace(/fill="[^"]*"/g, 'fill="none"').replace(/stroke="([^"]*)"/g, function (m, c) { return c === INK ? 'stroke="var(--b1)"' : 'stroke="none"'; }).replace(/stroke-width="[^"]*"/g, 'stroke-width="' + wide + '"').replace(/ opacity="[^"]*"/g, ''); }
  function standing(kind, turn, squash, id) {
    var t = THICK[kind], art = TOPART[kind], H = t[0] * .85;
    function cooked(a) { return '<g class="ch-art">' + a + '</g>'; }
    function soft(a, n) { return '<g filter="url(#' + id + 'b' + n + ')">' + a + '</g>'; }
    function hollow(a) { return soft(plain(a, 'var(--b2)').replace(/stroke-width="[^"]*"/g, 'stroke-width="17"'), 2); }
    if (kind === 'meatball') { var A = meatball(-17, -15, -8, 1.08), B = meatball(17, 3, 10, 1.08), foot = function (x, y) { return soft('<path d="M' + (x - 33) + ' ' + (y - 5) + 'C' + (x - 24) + ' ' + (y + 11) + ' ' + (x + 24) + ' ' + (y + 11) + ' ' + (x + 33) + ' ' + (y - 5) + 'C' + (x + 38) + ' ' + (y + 24) + ' ' + (x - 38) + ' ' + (y + 24) + ' ' + (x - 33) + ' ' + (y - 5) + 'Z" fill="var(--b1)"/>', 1); }; return [soft('<ellipse cx="-17" cy="6" rx="34" ry="18" fill="var(--b2)"/><ellipse cx="17" cy="24" rx="34" ry="18" fill="var(--b2)"/>', 2), cooked(A) + foot(-17, 1) + cooked(B) + foot(17, 19)]; }
    function layer_(y, a, z) { return '<g transform="translate(0 ' + y + ') scale(1 ' + squash + ') rotate(' + turn + ') scale(' + z + ')">' + a + '</g>'; }
    if (kind === 'basil' || kind === 'thin') return [soft('<g opacity=".8">' + layer_(6, plain(art, 'var(--b2)'), 1.04) + '</g>', 1), cooked(layer_(0, art, 1))]; // thin leaves lie flat on the cheese
    if (kind === 'corn' || kind === 'pepper' || kind === 'chicken') return [hollow(layer_(H * .6, art, 1)), soft(layer_(H * .55, plain(art, 'var(--b1)').replace(/stroke-width="[^"]*"/g, 'stroke-width="11"'), 1), 1) + cooked(layer_(-1, art, 1))]; // small pieces lie deeper
    return [hollow(layer_(H + 3, art, 1)), cooked(many([.5, 1], function (k) { return layer_(H * k, plain(art, INK), 1); }) + many([.95, .6, .3], function (k) { return layer_(H * k - 1, plain(art, t[1]), .9); })) + soft(layer_(H + 2, foot_(art, 13), 1), 1) + cooked(layer_(-1, art, 1))];
  }
  function thickPizza(host, id, X, Y, midX, midY, squash, at_, D) { // midX and midY are the middle of the whole pizza as you see it, whatever its shape
    var cx = 0, cy = 0; (function () { var l = balls_(at_ === undefined ? 1 : puff(at_)), n = Infinity, a = [n, -n, n, -n]; l.forEach(function (b) { a = [Math.min(a[0], b[0] - b[2]), Math.max(a[1], b[0] + b[2]), Math.min(a[2], b[1] - b[2]), Math.max(a[3], b[1] + b[2])]; }); cx = midX - (a[0] + a[1]) / 2; cy = midY - (a[2] + a[3]) / 2; })();
    function puff(h) { var up = Math.max(0, Math.min(1, (h - .05) / .37)); return up * up * (3 - 2 * up); }
    // the edge: balls of dough side by side, each one grows a little differently
    function balls_(up) { return range(260).map(function (i) { var a = i / 260 * 6.28319, r0 = D.radius(a) - 14 + up * 6, w = .5 + .5 * Math.sin(a * 8 + 1.3 * Math.sin(a * 3)), r = (13 + up * (9 + 10 * w)) * X; return [cx + Math.cos(a) * r0 * X, cy + Math.sin(a) * r0 * Y - r * .72 - up * 9 * Math.max(0, -Math.sin(a)), r]; }); }
    host.innerHTML = '<g>' + '</g><clipPath id="' + id + '"><path/></clipPath><g clip-path="url(#' + id + ')"></g><g></g><g class="ch-boil"></g><g></g><clipPath id="' + id + 'f"><rect x="0" y="' + (cy - 70 * Y) + '" width="1200" height="700"/></clipPath><g clip-path="url(#' + id + 'f)"><g opacity=".999"><use href="#' + id + 'e"/></g></g>' + many([1, 2], function (n) { return '<filter id="' + id + 'b' + n + '" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="' + [0, 1.7, 5][n] + '"/></filter>'; }); host.children[3].id = id + 'e';
    var part = host.children, edge = part[1].firstChild, tops = D.tops.slice().sort(function (a, b) { return a.y - b.y; });
    part[5].innerHTML = many([0, 1], function (n) { return many(tops, function (t) { return '<g>' + standing(t.kind, t.turn, squash, id)[n] + '</g>'; }); }); // first all the cheese below, then all the things
    var spots = []; D.cheese.forEach(function (p) { if (spots.length < 11 && !spots.some(function (o) { return Math.hypot(o[0] - p[0], o[1] - p[1]) < 84; })) spots.push(p); });
    part[4].innerHTML = many(spots, function (s, i) { return '<g><g class="ch-bubble" style="animation-delay:-' + (i * .37).toFixed(2) + 's">' + shape('M-17 3A17 17 0 0 1 17 3Q0 10 -17 3Z', '#FFF3C4', 2.6) + shine('M-9 -4Q-6 -9 0 -10', 2.8, 1) + '</g></g>'; });
    function f(v) { return v.toFixed(1); }
    return function (h) {
      function near(l, t) { return l.some(function (p) { return Math.hypot(p[0] - t.x, p[1] - t.y) < 48; }); }
      var up = puff(h);
      function place(x, y) { var dx = x - 410, dy = y - 440, d = Math.min(1, Math.hypot(dx, dy) / D.radius(Math.atan2(dy, dx))); return [cx + dx * X, cy + dy * Y - (8 + up * (12 + 20 * (1 - d * d))) * X / 1.2]; }
      function rounds(l, r, ox, oy) { return l.map(function (p, i) { var c = place(p[0] + (ox || 0), p[1] + (oy || 0)), a = (r + i * 7 % 5) * X, b = (r + i * 7 % 5) * Y + up * 3; return 'M' + f(c[0]) + ' ' + f(c[1] - b) + 'a' + f(a) + ' ' + f(b) + ' 0 1 0 .01 0Z'; }).join(''); }
      function path(d, c, o) { return '<path d="' + d + '" fill="' + c + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
      var balls = balls_(up);
      function all(add, dy, k, some) { return balls.filter(function (b, i) { return !some || i % some === 5; }).map(function (b) { var r = b[2] * k + add, y = b[1] + dy * b[2]; return 'M' + f(b[0]) + ' ' + f(y - r) + 'a' + f(r) + ' ' + f(r) + ' 0 1 0 .01 0Z'; }).join(''); }
      var DOUGH = [[251, 227, 184], [241, 190, 118], [98, 68, 60]], C1 = [[255, 233, 166], [255, 222, 128], [138, 92, 64]], C2 = [[243, 201, 100], [231, 172, 70], [94, 62, 52]], C3 = [[255, 246, 204], [255, 241, 188], [170, 122, 86]], S1 = [[238, 124, 105], [233, 110, 90], [112, 62, 56]];
      function c(l, k) { return warm(l[0], l[1], l[2], h, k); }
      part[0].innerHTML = path(all(5.500, 0, 1), INK);
      edge.setAttribute('d', 'M' + range(60).map(function (i) { var a = i / 60 * 6.28319, r = D.radius(a) - 16, p = [cx + Math.cos(a) * r * X, cy + Math.sin(a) * r * Y - (8 + up * 12) * X / 1.2]; return f(p[0]) + ' ' + f(p[1]); }).join('L') + 'Z');
      var melted = h > .28, m = D.cheese;
      part[2].innerHTML = path(edge.getAttribute('d'), c(DOUGH)) + path(rounds(D.sauce, 50), c(S1)) + (melted ? path(rounds(m, 47), c(C2)) + path(rounds(m, 41, 0, -7), c(C1)) + path(rounds(spots, 24, -8, -14), c(C3)) + path(rounds(spots, 11, 26, 16), c(C2), .8) :
        path(rounds(m, 42), c(C2)) + path(rounds(m, 38, 0, -4), c(C1)) + '<path d="' + m.map(function (p, i) { var o = place(p[0] + i * 13 % 20 - 10, p[1] + i * 7 % 20 - 10), a = i * 2.1; return 'M' + f(o[0] - Math.cos(a) * 15) + ' ' + f(o[1] - Math.sin(a) * 6) + 'L' + f(o[0] + Math.cos(a) * 15) + ' ' + f(o[1] + Math.sin(a) * 6); }).join('') + '" fill="none" stroke="#FFF6CC" stroke-width="8" stroke-linecap="round"/>');
      part[2].innerHTML += '<path d="' + edge.getAttribute('d') + '" fill="none" stroke="' + c(C2, .86) + '" stroke-width="' + (46 * X * (.4 + .6 * up)).toFixed(1) + '" opacity=".38"/>'; // the shadow of the crust on the cheese
      part[3].innerHTML = path(all(0, 0, 1), c(DOUGH, .74)) + path(all(0, -.13, .87), c(DOUGH)) + path(all(0, -.42, .42), h > .84 ? '#C9A08C' : '#FFFFFF', h > .84 ? .3 : .38) + (h > .5 ? path(all(0, -.18, .24, 28), c([[169, 104, 58], [169, 104, 58], [60, 42, 44]]), .55) : '');
      part[4].style.display = melted && h < .92 && D.baking ? '' : 'none'; [].forEach.call(part[4].children, function (g, i) { var p = place(spots[i][0] - 16, spots[i][1]); g.setAttribute('transform', 'translate(' + f(p[0]) + ' ' + f(p[1]) + ')'); });
      var dark = Math.max(0, Math.min(1, (h - .66) / .3)); part[5].querySelectorAll('.ch-art').forEach(function (g) { g.style.filter = dark ? 'brightness(' + (1 - .55 * dark).toFixed(2) + ') sepia(' + (.45 * dark).toFixed(2) + ') saturate(' + (1 - .4 * dark).toFixed(2) + ')' : ''; });
      [].forEach.call(part[5].children, function (g, i) { var t = tops[i % tops.length], p = place(410 + (t.x - 410) * .9, 440 + (t.y - 440) * .88); g.setAttribute('transform', 'translate(' + f(p[0]) + ' ' + f(p[1] - 3) + ') scale(' + (X * .86).toFixed(3) + ')'); var on = near(m, t) ? [C1, C2] : near(D.sauce, t) ? [S1, [[217, 96, 79], [205, 88, 72], [84, 48, 46]]] : [DOUGH, [[235, 205, 155], [214, 160, 92], [72, 50, 46]]]; g.style.setProperty('--b1', c(on[0])); g.style.setProperty('--b2', c(on[1])); });
      host.classList.toggle('is-burning', h > .8);
    };
  }
  function reach(r) { return function (a) { var n = r.length, t = ((a / 6.28319) % 1 + 1) % 1 * n, i = Math.floor(t), f = t - i; return r[i % n] * (1 - f) + r[(i + 1) % n] * f; }; } // how far the edge is in this direction
  // a baked pizza as a picture for other scenes. made: { r, sauce, cheese, tops: [{ kind, x, y, turn }] }
  function bakedPizza(made, id, X, Y, x, y, squash) { var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); thickPizza(g, id, X, Y, x, y, squash, .58, { radius: reach(made.r), sauce: made.sauce, cheese: made.cheese, tops: made.tops })(.58); return g.innerHTML; }
  function plainPizza(kinds) { // when there is no pizza of the child: a round one
    function rings(l) { return [].concat.apply([[410, 440]], l.map(function (q) { return range(q[1]).map(function (i) { var a = i / q[1] * 6.28319 + q[0]; return [410 + Math.cos(a) * q[0], 440 + Math.sin(a) * q[0]]; }); })); }
    return { r: range(16).map(function () { return 235; }), sauce: rings([[70, 8], [135, 16]]), cheese: rings([[62, 8], [124, 15]]), tops: range(kinds.length < 3 ? 8 : 9).map(function (i) { var a = i * 2.4, r = 34 + (i * 53 % 100); return { kind: kinds[i % kinds.length], x: 410 + Math.cos(a) * r, y: 440 + Math.sin(a) * r, turn: i * 57 % 50 }; }) }; }
  // one slice, just as thick. 0,0 is its middle, the tip points to the front. tops: a kind or '' for each of the six places
  function bakedSlice(tops, id) {
    var top = 'M-116 -46Q0 -92 116 -46L8 84Q0 92 -8 84Z', arc = range(40).map(function (i) { var t = i / 39, x = -120 + 240 * t, y = -46 - 4 * t * (1 - t) * 26; return [x, y - 12, 16 + 5 * (.5 + .5 * Math.sin(i * 1.05 + Math.sin(i * .4)))]; });
    function balls(add, dy, k, some) { return arc.filter(function (b, i) { return !some || i % some === 3; }).map(function (b) { var r = b[2] * k + add; return 'M' + b[0].toFixed(1) + ' ' + (b[1] + dy * b[2] - r).toFixed(1) + 'a' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 1 0 .01 0Z'; }).join(''); }
    function p(d, c, o) { return '<path d="' + d + '" fill="' + c + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
    var at6 = [[-60, -30], [0, -34], [60, -30], [-31, 6], [31, 6], [0, 44]];
    return '<g style="--b1:#FFDE80;--b2:#E7AC46">' + many([1, 2], function (n) { return '<filter id="' + id + 'b' + n + '" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="' + [0, 1.7, 5][n] + '"/></filter>'; }) +
      p('M-116 -46Q0 -92 116 -46V-26L10 104Q0 114 -10 104L-116 -26Z', INK).replace('/>', ' stroke="' + INK + '" stroke-width="11" stroke-linejoin="round"/>') + p('M-116 -46Q0 -92 116 -46V-26L10 104Q0 114 -10 104L-116 -26Z', '#EDB66C') + p('M-116 -34L-9 96Q0 104 9 96L116 -34V-46H-116Z', '#E96E5A') + p(top, '#FFDE80') +
      many([[-88, -8, 14], [-62, 25, 17], [-30, 64, 13], [84, -4, 17], [50, 37, 13], [20, 72, 15], [104, -28, 11]], function (d) { return '<rect x="' + (d[0] - 9) + '" y="' + (d[1] - 14) + '" width="18" height="' + (d[2] + 14) + '" rx="9" fill="#FFDE80"/>'; }) +
      many([[-74, -44, 20, 9], [30, -56, 24, 8], [84, -36, 16, 8], [-14, -8, 22, 10], [4, 62, 11, 7], [52, -8, 15, 7]], function (d) { return oval(d[0], d[1], d[2], d[3], '#FFF1BC', 0); }) + many([[-34, -52, 12, 5], [-56, 2, 11, 5], [16, 28, 13, 6]], function (d) { return oval(d[0], d[1], d[2], d[3], '#F3C25E', 0, .8); }) +
      many([0, 1], function (n) { return many(tops, function (k, i) { return k ? '<g transform="translate(' + at6[i][0] + ' ' + at6[i][1] + ') scale(.68)">' + standing(k, i * 47 % 60 - 25, .74, id)[n] + '</g>' : ''; }); }) +
      p(balls(5.5, 0, 1), INK) + p(balls(0, 0, 1), '#C98F4E') + p(balls(0, -.13, .87), '#F1BE76') + p(balls(0, -.42, .42), '#FFFFFF', .38) + p(balls(0, -.18, .22, 11), '#A9683A', .55) + '</g>';
  }
  function start(host, tell, story) { // story = the activity is part of a story, so it never goes back to the old room with its own buttons
    var calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    host.innerHTML = '<svg class="ch" viewBox="0 0 1200 900" role="group" aria-label="The tasting kitchen" xmlns="http://www.w3.org/2000/svg">' + defs() + '<g data-view="room">' + room() + '</g><g data-view="soup" hidden>' + soup() + '</g><g data-view="pizza" hidden>' + pizza() + '</g><g data-view="plate" hidden>' + plate() + '</g></svg>';
    var svg = host.firstChild, view = 'room', busy = false, done = {};
    function q(s) { return svg.querySelector(s); }
    function V(v) { return q('[data-view="' + v + '"]'); }
    function show(v) { view = v; svg.querySelectorAll('[data-view]').forEach(function (g) { g.toggleAttribute('hidden', g.dataset.view !== v); }); svg.dataset.at = v; }
    function pt(e) { var m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return [p.x, p.y]; }
    function mood(m) { var o = V(view).querySelector('[data-owl]'); if (o) o.innerHTML = owl(m); }
    function glide(ms, step, end) { if (calm) { step(1); if (end) end(); return; } var t0 = performance.now(); (function go(t) { var k = Math.max(0, Math.min(1, (t - t0) / ms)); step(k); if (k < 1) requestAnimationFrame(go); else if (end) end(); })(t0); }
    function ease(k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
    function nudge(el) { el.classList.remove('is-no'); void el.getBoundingClientRect(); el.classList.add('is-no'); }

    // ---- soup: every taste goes from 1 (too little) to 5 (too much), 3 is just right
    var S;
    function look() { return { heat: S.heat, known: S.known, salty: S.salty, sour: S.sour, sweet: S.sweet, group: page, mood: S.mood, taste: S.where, stir: S.at, ok: S.ok && S.known, served: S.served, spin: S.spin, bits: S.bits, bitArt: BIT, leaves: S.leaves, bowl: S.bowl, full: S.full }; }
    function paint() { var a = look(); [].forEach.call(arguments, function (n) { var g = q('[data-soup=' + n + ']'); if (g) g.innerHTML = root.ChefSoupView.group(n, a); }); }
    function soupStart() {
      page = 0; svg.style.setProperty('--soup', '#EE7C69'); S = { heat: 0, known: false, last: null, adds: 0, tasted: 0, ok: false, stirred: 0, spin: 0, mood: 'worried', where: 'hold', at: null, served: false, check: false, adding: false, queue: [], leaves: 5, bowl: null, full: 0 }; mix();
      S.bits = [[.72, .3, 0], [.5, 1.5, 0], [.78, 2.5, 0], [.4, 3.6, 0], [.75, 4.4, 0], [.6, 5.5, 0], [.62, .95, 1], [.6, 3.05, 1], [.3, 5, 1]]; heat(0, true); paint('items', 'sign', 'herb', 'ladle', 'person', 'meters', 'spoon', 'taste');
    }
var BIT = [function (n) { return chunk(0, 0, n * 53, 1.15); }, function (n) { return at(-12, 6, 60 + n * 40, leafArt(3.4), .62); }, function () { return slice(0, 0, .95); }, function () { return at(-14, 2, 20, kernel(), .95) + at(8, -4, -30, kernel(), .95) + at(10, 12, 60, kernel(), .95); }];
    var painted = 0;
    function turnSoup(by, all) { S.spin += by; var t = performance.now(); if (all || t - painted > 32) { painted = t; paint('pot'); } }
    function any(l) { return l[Math.floor(Math.random() * l.length)]; }
    var KEEP = 'kidventure-chef-soup', olds = [];
    function before() { try { var l = JSON.parse(root.localStorage.getItem(KEEP)); if (Array.isArray(l)) return l; } catch (e) { /* nothing saved */ } return olds; }
    function remember() { olds = before().concat(S.strong).slice(-2); try { root.localStorage.setItem(KEEP, JSON.stringify(olds)); } catch (e) { /* private window */ } } // only a soup that was really tasted counts
    // What is wrong with the soup is new every time, and never one of the last two: too salty, too sour, too sweet, or it tastes of almost nothing
    function mix() {
      q('.ch-adds').innerHTML = '';
      var all = ['salty', 'sour', 'sweet', 'weak'], old = before();
      var left = all.filter(function (k) { return old.indexOf(k) < 0; }), strong = any(left.length ? left : all), weak = any(TASTES.filter(function (t) { return t[0] !== strong; }))[0];
      // two or three good choices are enough
      TASTES.forEach(function (t) { S[t[0]] = 3; });
      if (strong === 'weak') { S[weak] = 1; S[any(TASTES.filter(function (t) { return t[0] !== weak; }))[0]] = 2; }
      else { S[strong] = any([4, 5]); S[weak] = 2; }
      S.strong = strong;
    }
    function stirred() { if (S.stirred || S.heat !== 1) return; S.stirred = 1; V('soup').classList.add('is-stirred'); tell({ at: 'soup', did: 'stirred', heat: 1, tasted: S.tasted, adds: S.adds }); }
    // before something goes into the pot, the child has to know what the soup needs
    function said_() { return { low: S.low || [], high: S.high || [], adds: S.adds, tasted: S.tasted, known: S.known, heat: S.heat, ok: S.ok, check: S.check }; }
    function talk(did, more) { var m = said_(); m.at = 'soup'; m.did = did; for (var k in more) m[k] = more[k]; tell(m); }
    function pal(m) { S.mood = m; paint('person', 'taste'); }
    function pick(id) {
      if (S.adding) { if (S.queue.length < 3) S.queue.push(id); return; } // the next one waits for its turn, the child doesn't have to
      if (busy || !ready()) return;
      if (!S.known) { nudge(q('[data-tap=taste]')); mood('thinking'); return talk('tastefirst'); }
      if (why(id)) return refuse(id);
      add(id);
    }
    // what a thing does to the three tastes
    function change(kind, s) {
      var o = {}; TASTES.forEach(function (t) { o[t[0]] = s[t[0]]; });
      if (kind === 'soft') TASTES.forEach(function (t) { if (o[t[0]] > 3) o[t[0]] = 3; });
      else if (kind === 'sweet' && o.sour > 3 && o.sweet === 3) o.sour = 3; // sweet things make a sour soup milder
      else o[kind] = o[kind] < 3 ? 3 : 4; // the right thing is enough at once. Too much of it shows on the dial, too
      return o;
    }
    // Every thing that goes in moves a dial. What wouldn't change anything stays on the cart, and Paloma says why
    function why(id) {
      var kind = ADD[id][1], high = TASTES.some(function (t) { return S[t[0]] > 3; });
      return S.ok || S.check ? 'enough' : kind === 'soft' ? (high ? '' : 'mild') : S[kind] > 3 ? 'more' : '';
    }
    function refuse(id) { var g = q('[data-take=' + id + ']'), w = why(id); if (g) nudge(g); S.queue = []; pal(w === 'enough' ? 'happy' : 'surprised'); talk('refuse', { why: w, what: id, kind: ADD[id][1] }); }
    function judge() {
      function names(f) { return TASTES.filter(f).map(function (t) { return t[1].toLowerCase(); }); }
      S.low = names(function (t) { return S[t[0]] < 3; }); S.high = names(function (t) { return S[t[0]] > 3; }); return !S.low.length && !S.high.length;
    }
    function nextThing() { // the next thing that was tapped. When nothing waits, the spoon goes round once
      var id = S.queue.shift(); busy = false; S.adding = false; if (id) { if (why(id)) { refuse(id); stir(); } else add(id); } else stir();
    }
    function off(s) { return TASTES.reduce(function (n, t) { return n + Math.abs(s[t[0]] - 3); }, 0); }
    function hint() { // says the next step. For the cabinet it shows the right shelf, the child still chooses
      if (busy) return false; if (S.ok) { nudge(q('[data-tap=serve]')); talk('hint', { step: 'serve' }); return true; }
      if (S.heat !== 1) { nudge(q('[data-soup=stove] [data-heat=next]')); talk('hint', { step: 'flame' }); return true; }
      if (!S.known || S.check) { nudge(q('[data-tap=taste]')); talk('hint', { step: 'taste' }); return true; }
      var best = GROUPS.map(function (g, i) { return [off(change(g[0], S)), i === 3 ? -1 : i, i]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; })[0][2];
      toPage(best); talk('hint', { step: GROUPS[best][0], sour: S.sour > 3 }); return true;
    }
    // the cart: page 0 to 3, then it starts again
    var page = 0, shift = 0;
    function shelfAt(x) { shift = x; var g = q('.csv-slide'); if (g) g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 0)'); }
    function toPage(n) {
      var to = (n + GROUPS.length) % GROUPS.length, way = n > page ? -1 : 1, from = shift, mine = toPage.n = (toPage.n || 0) + 1;
      if (to === page) return glide(160, function (k) { if (mine === toPage.n) shelfAt(from * (1 - k)); });
      glide(150, function (k) { if (mine === toPage.n) shelfAt(from + (way * 350 - from) * k); }, function () {
        if (mine !== toPage.n) return; page = to; paint('items', 'sign'); hideFlying(); shelfAt(-way * 350); glide(240, function (k) { if (mine === toPage.n) shelfAt(-way * 350 * Math.pow(1 - k, 3)); });
      });
    }

    // the flame: 0 off, 1 low, 2 high
    function heat(n, quiet) { S.heat = n; if (!quiet) { simmer(); } svg.dataset.heat = n; paint('stove', 'pot', 'steam'); if (!quiet) { mood(n === 2 ? 'surprised' : 'smile'); tell({ at: 'soup', did: 'heat', heat: n, check: S.check, known: S.known, ok: S.ok, adds: S.adds, tasted: S.tasted, stirred: S.stirred }); } }
    function ready() { if (S.heat === 1) return true; nudge(q('[data-soup=stove] [data-heat=next]')); mood(S.heat ? 'surprised' : 'thinking'); tell({ at: 'soup', did: S.heat ? 'toohot' : 'cold', tasted: S.tasted, adds: S.adds }); return false; }
    function spoon(x, y) { S.at = x === undefined ? null : [x, y]; paint('spoon'); }
    function hand(way, ms, end) { // the tasting spoon goes smoothly from one place to the next
      var P = root.ChefSoupView.spots.tasteSpoon, a = P[S.where], b = P[way]; S.where = way; paint('person', 'taste'); var g = q('[data-soup=taste]');
      glide(ms, function (k) { k = 1 - ease(k); g.setAttribute('transform', 'translate(' + ((a[0] - b[0]) * k).toFixed(1) + ' ' + ((a[1] - b[1]) * k).toFixed(1) + ') rotate(' + ((a[2] - b[2]) * k).toFixed(1) + ' ' + b[0] + ' ' + b[1] + ')'); }, function () { g.removeAttribute('transform'); if (end) end(); });
    }
    function taste() {
      if (busy || S.ok || !ready()) return; busy = true; S.stirred = 1;
      hand('dip', 420, function () { hand('mouth', 520, function () {
        S.known = true; if (!S.tasted) remember(); S.tasted++;
        S.ok = judge(); S.check = false; S.mood = S.ok ? 'excited' : S.high.length ? 'surprised' : 'thinking'; paint('meters', 'ladle', 'person');
        var b = S.last, better = b && TASTES.some(function (t) { return Math.abs(S[t[0]] - 3) < Math.abs(b[t[0]] - 3); }), worse = b && TASTES.some(function (t) { return Math.abs(S[t[0]] - 3) > Math.abs(b[t[0]] - 3) || (t[0] === b.kind && b[t[0]] === 5); }); S.last = null;
        talk('taste', { again: !!b, better: better, worse: worse });
        setTimeout(function () { S.mood = S.ok ? 'happy' : 'thinking'; hand('hold', 420, function () { busy = false; }); }, calm ? 0 : 900);
      }); });
    }
    // the spoon goes round once by itself after something was added. The child can also stir
    function stir() { ring('c-stir', true); var last = 0, P = root.ChefSoupView.spots; glide(1000, function (k) { var a = k * 6.283 - .3; spoon(P.soup.x + P.stir.rx * Math.cos(a) * .9, P.soup.y + P.stir.ry * Math.sin(a)); turnSoup((k - last) * 2.2); last = k; }, function () { spoon(); busy = false; S.adding = false; if (S.queue.length) pick(S.queue.shift()); }); S.adding = true; busy = true; }
    function drop1(c) { return function () { return shape('M0 -14C9 0 11 11 0 12C-11 11 -9 0 0 -14Z', c, 3); }; }
    function kernel() { return solid('M-9 -10Q0 -15 9 -10L11 6Q8 13 0 13T-11 6Z', '#FFE27A', flat('M3 -16H16V16H-2Q8 2 3 -16Z', '#F0BC45'), 3); }
    var FALL = { salt: function () { return dot(0, 0, 4, WHITE, 2.4); }, soy: drop1('#8A5A52'), cheese: function (i) { return at(0, 0, i * 50, box(-13, -4, 26, 8, 4, '#FFE79C', 2.6)); }, lemon: drop1('#FFE27A'), vinegar: drop1('#F6D58C'), carrots: function () { return slice(0, 0, .95); }, corn: kernel, honey: drop1('#FBC65B'), tamarind: function (i) { return at(0, 0, i * 40, solid('M-8 0C-8 -9 8 -9 8 0C8 9 -8 9 -8 0Z', '#8E4A35', shine('M-3 -3h3', 2, .7), 3)); }, stock: function (i) { return at(0, 0, i * 50, box(-6, -6, 12, 12, 3, i % 2 ? '#D9A45C' : '#EBC07C', 2.6)); }, butter: function (i) { return at(0, 0, i * 40, box(-15, -11, 30, 22, 5, '#FFF0B4', 3)); }, cream: drop1('#FFFDF2'), coconut: drop1(WHITE) };
    function hideFlying() { var g = S.flying && q('[data-take=' + S.flying + '] .csv-lift'); if (g) g.style.visibility = 'hidden'; } // it isn't on the shelf while it pours
    function add(id) {
      if (busy || S.ok || !ready()) return; busy = true; S.adding = true; var nth = Object.keys(ADD).filter(function (k) { return ADD[k][1] === ADD[id][1]; }).indexOf(id), spot = root.ChefSoupView.spots.items[nth];
      q('.ch-adds').innerHTML = '<g class="ch-add" data-add="' + id + '">' + ADDART[id](true) + '</g>';
      var g = q('.ch-adds').firstChild, home = [spot[0], spot[1] + (root.ChefSoupView.on[id] || 0)], mine = GROUPS.map(function (g) { return g[0]; }).indexOf(ADD[id][1]), a = page === mine ? home : [1330, home[1]], how = POUR[id], to = [root.ChefSoupView.spots.pour.x + 30 - how[2], 222], tilt = how[1];
      S.flying = id; hideFlying();
      function put(x, y, r, k) { k = 1.09 - .04 * (k === undefined ? 1 : k); g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + r.toFixed(1) + ') scale(' + k.toFixed(3) + ')'); }
      glide(420, function (k) { k = ease(k); put(a[0] + (to[0] - a[0]) * k, a[1] + (to[1] - a[1]) * k, tilt * k, k); }, function () {
        var box_ = q('.ch-fall'), n = how[3], mouth = how[2], wet; wet = false; box_.innerHTML = many(range(n), function (i) { return '<g opacity="0">' + FALL[id](i) + '</g>'; });
        glide(850, function (k) { if (k >= .42 && !wet) { wet = true; ring('c-drop', true); } [].forEach.call(box_.children, function (c, i) { var t = (k - i / n * .55) / .42, x = to[0] + mouth + (i % 3 - 1) * 13; c.setAttribute('opacity', t > 0 && t < 1 ? 1 : 0); c.setAttribute('transform', 'translate(' + (x + (i % 2 ? 9 : -9) * t) + ' ' + (to[1] + 40 + t * t * 130) + ')'); }); if (how[4]) put(to[0] + Math.sin(k * 26) * 8, to[1] + Math.cos(k * 26) * 5, tilt); }, function () {
          box_.innerHTML = '';
          var kind = ADD[id][1], after = change(kind, S), was = { salty: S.salty, sour: S.sour, sweet: S.sweet }; for (var t in after) S[t] = after[t];
          if (kind === 'soft') { S.cream = (S.cream || 0) + 1; svg.style.setProperty('--soup', ['#EE7C69', '#F18F7B', '#F4A18C', '#F6B09B'][Math.min(3, S.cream)]); }
          if ((id === 'carrots' || id === 'corn') && S.bits.length < 14) { var b = id === 'corn' ? 3 : 2; S.bits.push([.5, S.adds * 1.3 + .4 - S.spin, b], [.75, S.adds * 1.3 + 3.2 - S.spin, b]); }
          S.adds++; (S.added = S.added || []).push(id); S.check = judge(); if (S.check) S.queue = []; S.mood = S.check ? 'happy' : S.high.some(function (h) { return was[h] <= 3; }) ? 'surprised' : 'smile'; turnSoup(0, true); paint('person', 'ladle', 'taste');
          if (page !== mine) home = [1330, home[1]];
          glide(420, function (k) { k = ease(k); for (var n in after) S[n] = k < 1 ? was[n] + (after[n] - was[n]) * k : after[n]; paint('meters'); put(to[0] + (home[0] - to[0]) * k, to[1] + (home[1] - to[1]) * k, tilt * (1 - k), 1 - k); }, function () { q('.ch-adds').innerHTML = ''; S.flying = ''; paint('items'); nextThing(); });
          talk('add', { what: id, fixed: TASTES.filter(function (t) { return was[t[0]] !== 3 && after[t[0]] === 3; }).map(function (t) { return t[1].toLowerCase(); }), over: TASTES.filter(function (t) { return was[t[0]] <= 3 && after[t[0]] > 3; }).map(function (t) { return t[1].toLowerCase(); }) });
        });
      });
    }
    function serveSoup() { // the bowl comes to the pot, the wooden spoon fills it, and Paloma gets it
      if (busy) return; if (!S.known || !S.ok) { nudge(q('[data-tap=serve]')); return talk('notready'); }
      busy = true; talk('filling'); var P = root.ChefSoupView.spots, a = P.serve.bowl, b = P.serve.over;
      glide(560, function (k) { k = ease(k); S.bowl = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; paint('ladle'); }, function () {
        glide(1900, function (k) { var u = k * 2 % 1, up = Math.sin(u * Math.PI); spoon(P.soup.x + 60 - 110 * up, P.soup.y + 10 - 96 * up); if ((k > .25) + (k > .75) !== S.full * 2) { S.full = ((k > .25) + (k > .75)) / 2; paint('ladle'); } }, function () {
          S.full = 1; spoon(); S.served = true; S.mood = 'excited'; paint('person', 'taste', 'ladle', 'steam'); talk('ladled'); setTimeout(function () { busy = false; if (view === 'soup' && !story) toRoom(); }, calm ? 300 : 2200);
        });
      });
    }
    function herb() { // a leaf falls into the soup. It smells good and changes nothing on the three dials
      if (busy) return; if (!S.leaves) { nudge(q('[data-tap=herb]')); return talk('noleaf'); }
      busy = true; S.leaves--; paint('herb'); var P = root.ChefSoupView.spots.herb, box_ = q('.ch-fall'), x = P.drop[0] - 90 + S.leaves * 34;
      glide(1100, function (k) { box_.innerHTML = at(P.leaf[0] + (x - P.leaf[0]) * k + Math.sin(k * 9) * 22 * (1 - k), P.leaf[1] + (P.drop[1] - P.leaf[1]) * k * k, Math.sin(k * 9) * 40, leafArt(4.4), .5); }, function () { box_.innerHTML = ''; if (S.bits.length < 18) S.bits.push([.45 + (S.leaves % 2) * .25, S.leaves * 1.3 - S.spin, 1]); turnSoup(0, true); busy = false; talk('herb'); });
    }
    function toRoom() { done.soup = true; show('room'); if (!q('.ch-bowl')) q('.ch-ontable').insertAdjacentHTML('beforeend', '<g class="ch-bowl">' + at(828, 730, 0, shape('M-46 -44H46Q43 0 18 0H-18Q-43 0 -46 -44Z', '#8FD0C0') + flat('M14 -40H46Q43 0 18 0H2Q18 -14 14 -40Z', '#6DB9A8') + line('M-31 -28Q-27 -14 -19 -10', 5, '#D3F0E8') + shape('M-46 -44H46Q43 0 18 0H-18Q-43 0 -46 -44Z', 'none', 4) + oval(0, -44, 46, 11, 'var(--soup, #EE8363)') + line('M-26 -46Q-10 -51 6 -49', 3, '#FBB9AA') + at(-6, -42, 70, leafArt(4.4), .42)) + '</g>'); q('.ch-cook').innerHTML = cook('happy', 'cheer'); mood('proud'); tell({ at: 'room', did: 'served', what: 'soup', soup: true }); }

    // ---- pizza. The dough has 16 points around the middle; the child pulls them in and out
    var P, NP = 16;
    function radius(a) { var t = ((a / 6.28319) % 1 + 1) % 1 * NP, i = Math.floor(t), f = t - i; return P.r[i % NP] * (1 - f) + P.r[(i + 1) % NP] * f; }
    function rim(cut, wave) { // a smooth closed line, `cut` inside the edge
      var l = [], n = wave ? 48 : NP; range(n).forEach(function (i) { var a = i / n * 6.28319, r = radius(a) - cut + (wave ? Math.sin(i * 2.4) * 5 + Math.sin(i * 1.1) * 4 : 0); l.push([410 + Math.cos(a) * r, 440 + Math.sin(a) * r]); });
      var d = 'M' + l[0][0].toFixed(1) + ' ' + l[0][1].toFixed(1);
      l.forEach(function (p, i) { var o = l[(i + n - 1) % n], q1 = l[(i + 1) % n], q2 = l[(i + 2) % n]; d += 'C' + (p[0] + (q1[0] - o[0]) / 6).toFixed(1) + ' ' + (p[1] + (q1[1] - o[1]) / 6).toFixed(1) + ' ' + (q1[0] - (q2[0] - p[0]) / 6).toFixed(1) + ' ' + (q1[1] - (q2[1] - p[1]) / 6).toFixed(1) + ' ' + q1[0].toFixed(1) + ' ' + q1[1].toFixed(1); });
      return d + 'Z';
    }
    function dough() {
      var p = q('[data-pizza]').querySelectorAll('.ch-dough path'); p[0].setAttribute('d', rim(0)); p[1].setAttribute('d', rim(15)); q('#ch-pz path').setAttribute('d', rim(34));
      [].forEach.call(q('.ch-pulls').children, function (c, i) { var a = i * 2 / NP * 6.28319, r = P.r[i * 2]; c.setAttribute('transform', 'translate(' + (410 + Math.cos(a) * r).toFixed(1) + ' ' + (440 + Math.sin(a) * r).toFixed(1) + ')'); });
    }
    function pull(p) { // the grabbed point follows the finger, the points beside it come along a little
      var x = p[0] - 190 - 410, y = p[1] - 440, a = D.i / NP * 6.28319, by = Math.max(125, Math.min(296, x * Math.cos(a) + y * Math.sin(a))) - D.was[D.i];
      P.r = D.was.map(function (r, n) { var d = Math.abs(n - D.i); d = Math.min(d, NP - d); return Math.max(118, Math.min(296, r + by * Math.exp(-d * d / 1.7))); }); P.shaped = true; dough();
    }
    function pizzaStart() { P = { step: 'shape', r: range(NP).map(function () { return 235; }), dabs: [], sauce: [], cheese: [], tops: 0, heat: 0 }; ['.ch-sauce', '.ch-cheese'].forEach(function (s) { q('[data-pizza] ' + s).innerHTML = '<g></g><g></g><g></g>'; }); ['.ch-tops', '.ch-tool', '.ch-inoven', '.ch-ready'].forEach(function (s) { q(s).innerHTML = ''; }); V('pizza').dataset.step = 'shape'; dough(); }
    function shapeDone() { if (P.step !== 'shape') return; P.step = 'sauce'; V('pizza').dataset.step = 'sauce'; tool(); tell({ at: 'pizza', did: 'step', step: 'sauce' }); }
    var SPOON = line('M22 -26L112 -132', 21) + line('M22 -26L112 -132', 11, '#C3CEDF') + solid('M-40 0C-40 -26 -24 -42 2 -42C28 -42 42 -24 42 0C42 26 26 44 0 44C-26 44 -40 26 -40 0Z', '#DCE4EF', '<ellipse cx="1" cy="2" rx="31" ry="32" fill="#D9604F"/><ellipse cx="2" cy="4" rx="28" ry="28" fill="#EE7C69"/>' + line('M-14 0Q-6 -16 12 -14', 5, '#FBB2A2')),
      SCOOP = line('M24 -28L104 -122', 27) + line('M24 -28L104 -122', 17, '#8FC1F0') + solid('M-46 0C-46 -28 -28 -46 0 -46C28 -46 46 -28 46 0C46 28 28 46 0 46C-28 46 -46 28 -46 0Z', '#8FC1F0', '<circle r="36" fill="#EDB64C"/>' + many([[-16, -14, 20], [10, -20, -30], [-20, 8, 70], [4, 2, 40], [22, 2, 95], [-4, 22, -14], [18, 20, 30], [-2, -8, 100]], function (p) { return at(p[0], p[1], p[2], '<rect x="-15" y="-5" width="30" height="10" rx="5" fill="#FFF1B8" stroke="#DFA944" stroke-width="2.4"/>'); }));
    function tool(x, y) { var home = x === undefined; q('.ch-tool').innerHTML = P.step === 'sauce' || P.step === 'cheese' ? at(home ? 1050 : x, home ? 300 : y, 0, P.step === 'sauce' ? SPOON : SCOOP) : ''; }
    function layer(what, n) { return q('[data-pizza] .ch-' + what).children[n]; }
    function shred(x, y, t) { return at(x, y, t % 180, '<rect x="-19" y="-5.500" width="38" height="11" rx="5.500" fill="' + (t % 2 ? '#FFF6CC' : '#FFE08A') + '" stroke="#DFA944" stroke-width="2.6"/>'); }
    function dab(x, y) {
      if (P.step === 'sauce') { layer('sauce', 0).insertAdjacentHTML('beforeend', '<circle cx="' + x + '" cy="' + y + '" r="55" fill="#D9604F"/>'); layer('sauce', 1).insertAdjacentHTML('beforeend', '<circle cx="' + x + '" cy="' + y + '" r="49" fill="#EE7C69"/>'); if (P.dabs.length % 5 === 1) layer('sauce', 2).insertAdjacentHTML('beforeend', line('M' + (x - 24) + ' ' + (y + 8) + 'Q' + x + ' ' + (y - 24) + ' ' + (x + 26) + ' ' + (y + 2), 6, '#F9A796', ' opacity=".7"')); }
      else { layer('cheese', 0).insertAdjacentHTML('beforeend', '<circle cx="' + x + '" cy="' + y + '" r="44" fill="#F3C964"/>'); layer('cheese', 1).insertAdjacentHTML('beforeend', '<circle cx="' + x + '" cy="' + y + '" r="39" fill="#FFE9A6"/>'); range(2).forEach(function (i) { var t = Math.round(x * 7 + y * 3 + i * 131), a = t % 360, r = 10 + t % 26; layer('cheese', 2).insertAdjacentHTML('beforeend', shred((x + Math.cos(a) * r).toFixed(1), (y + Math.sin(a) * r).toFixed(1), t)); }); }
    }
    function spread(x, y) {
      tool(x, y); x = Math.round(x - 190); y = Math.round(y); var dx = x - 410, dy = y - 440; if (Math.hypot(dx, dy) > radius(Math.atan2(dy, dx)) - 12) return;
      if (P.dabs.some(function (d) { return Math.hypot(x - d[0], y - d[1]) < 19; })) return; // enough here already
      P.dabs.push([x, y]); P[P.step].push([x, y]); dab(x, y); if (P.dabs.length === 1) tell({ at: 'pizza', did: 'spread', step: P.step });
    }
    function next() { // only the child says when a step is ready
      if (P.step === 'shape') return shapeDone(); if (P.step !== 'sauce' && P.step !== 'cheese') return;
      P.step = P.step === 'sauce' ? 'cheese' : 'tops'; P.dabs = []; V('pizza').dataset.step = P.step; tool(); tell({ at: 'pizza', did: 'step', step: P.step, no: lacks() });
    }
    function made() { return { r: P.r.slice(), sauce: P.sauce.slice(), cheese: P.cheese.slice(), tops: [].map.call(q('.ch-tops').children, function (g) { var m = g.getAttribute('transform').match(/-?[\d.]+/g).map(Number); return { kind: g.dataset.top, x: m[0], y: m[1], turn: m[2] }; }) }; }
    function thick(g, id, X, Y, x, y, squash, h, baking) { var m = made(); m.radius = radius; m.baking = baking; return thickPizza(g, id, X, Y, x, y, squash, h, m); }
    function drop(kind, x, y) {
      var dx = x - 410, dy = y - 440, d = Math.hypot(dx, dy), max = radius(Math.atan2(dy, dx)); if (d > max + 8) return false; max -= 62; if (d > max) { x = 410 + dx / d * max; y = 440 + dy / d * max; }
      q('.ch-tops').insertAdjacentHTML('beforeend', '<g class="ch-top" data-top="' + kind + '" transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') rotate(' + (x * 3 + y) % 50 + ')"><circle r="40" fill="transparent"/><g class="ch-land"><g class="ch-cookd">' + TOPART[kind] + '</g></g></g>'); P.tops = q('.ch-tops').children.length; ring('c-put', true); var had = P.free; locks(); tell({ at: 'pizza', did: 'top', what: kind, tops: P.tops, no: lacks(), must: P.must, first: !had && P.free }); return true;
    }
    function crust(h) { return h < RIGHT ? 'light' : h < BURNT ? 'golden' : 'burnt'; }
    var SMOKE = '<g class="ch-smoke">' + many([-170, 10, 180], function (x, i) { return '<g class="ch-rise" style="animation-delay:-' + i * .9 + 's">' + line('M' + (600 + x) + ' 520Q' + (570 + x) + ' 480 ' + (600 + x) + ' 440T' + (600 + x) + ' 360', 22, '#8C8597', ' opacity=".55"') + '</g>'; }) + '</g>';
    function ring(n, anew) { var C = root.CareerSounds; if (C) C.play(n, anew); }
    // as long as the flame is on, the soup can be heard softly in the background
    function simmer() { var C = root.CareerSounds; if (C && C.behind) C.behind(function () { return svg.isConnected && view === 'soup' && svg.getClientRects().length ? ['', 'c-low', 'c-high'][S.heat] : ''; }); }
    // a sound starts in the same moment as the thing that makes it
    function door(k) { // 0 is closed, 1 is open: it turns around its lower edge
      var a = q('.ch-doorshut'), b = q('.ch-dooropen'), up = Math.max(0, 1 - k / .72), low = Math.max(0, (k - .72) / .28);
      a.style.display = up > .01 ? '' : 'none'; a.setAttribute('transform', 'translate(0 846) scale(1 ' + Math.max(.01, Math.cos((1 - up) * 1.5708)).toFixed(4) + ') translate(0 -846)'); b.setAttribute('transform', 'translate(0 846) scale(1 ' + low.toFixed(4) + ') translate(0 -846)');
    }
    function openDoor(end) { ring('c-oven'); glide(480, function (k) { door(ease(k)); }, end); }
    function putIn(end) { // the door opens, the tray slides in, the door closes
      if (calm) { door(0); return end(); }
      var out = q('.ch-out'); function tray_(k) { out.setAttribute('transform', 'translate(600 ' + (690 + 420 * (1 - k)).toFixed(1) + ') scale(' + (1.34 - .34 * k).toFixed(4) + ') translate(-600 -690)'); }
      out.style.visibility = 'hidden'; door(0);
      setTimeout(function () { openDoor(function () { out.style.visibility = ''; glide(820, function (k) { tray_(ease(k)); }, function () { out.removeAttribute('transform'); setTimeout(function () { glide(440, function (k) { door(1 - ease(k)); }, end); }, 120); }); }); }, 260);
    }
    function lacks() { return (P.must || []).filter(function (k) { return !q('.ch-tops [data-top=' + k + ']'); }); } // this pizza has to have these
    // until the things that the guests asked for are on the pizza, everything else is locked
    function locks() { if (!(P.must || []).length || !lacks().length) P.free = true; V('pizza').querySelectorAll('[data-pick]').forEach(function (g) { var shut = !P.free && P.must.indexOf(g.dataset.pick) < 0; g.classList.toggle('is-locked', shut); if (shut) g.setAttribute('aria-disabled', 'true'); else g.removeAttribute('aria-disabled'); }); }
    function shut(g) { if (!g || !g.classList.contains('is-locked')) return false; var no = lacks(), g1 = q('[data-view=pizza] [data-pick=' + no[0] + ']'); g1.classList.remove('is-wanted'); void g1.getBoundingClientRect(); g1.classList.add('is-wanted'); tell({ at: 'pizza', did: 'locked', tops: P.tops, no: no }); return true; }
    function bake() {
      if (P.step !== 'tops' || !P.tops || busy) return; var no = lacks(); if (no.length) { nudge(q('[data-view=pizza] [data-pick=' + no[0] + ']')); return tell({ at: 'pizza', did: 'lacks', tops: P.tops, no: no }); } P.step = 'bake'; V('pizza').dataset.step = 'bake'; V('pizza').classList.remove('is-cooling'); P.heat = P.from || 0; P.from = 0; P.said = '';
      q('.ch-inoven').innerHTML = '<g></g>' + SMOKE; q('.ch-out').removeAttribute('transform'); hands(false); q('.ch-ovenknob').style.transform = 'rotate(120deg)';
      var draw = thick(q('.ch-inoven').firstChild, 'ch-pz2', 1.2, .34, 600, 672, .6, undefined, true), last = 0, t0, mine = P; busy = true; draw(P.heat); q('.ch-inoven').classList.remove('is-burning'); q('.ch-bakepoint').setAttribute('transform', 'translate(' + (128 + P.heat * 704).toFixed(1) + ' 101)');
      tell({ at: 'pizza', did: 'step', step: 'bake' });
      putIn(function () { busy = false; if (mine !== P || view !== 'pizza') return; t0 = performance.now() - P.heat * 20000; go(); });
      function go() {
        if (mine !== P || P.step !== 'bake' || view !== 'pizza') return; var t = performance.now(); P.heat = Math.min(1, (t - t0) / 20000);
        if (!last || t - last > 60 || P.heat === 1) { last = t; draw(P.heat); q('.ch-inoven').classList.toggle('is-burning', P.heat > .8); q('.ch-bakepoint').setAttribute('transform', 'translate(' + (128 + P.heat * 704).toFixed(1) + ' 101)'); }
        var now = P.heat > .2 ? P.heat < RIGHT ? 'melt' : crust(P.heat) : ''; if (now && now !== P.said) { P.said = now; if (now === 'golden') ring('c-timer'); tell({ at: 'pizza', did: 'baking', look: now, cheese: P.cheese.length }); }
        if (P.heat < 1) requestAnimationFrame(go);
      }
    }
    function hands(on) { V('pizza').querySelectorAll('.ch-hands').forEach(function (h) { h.toggleAttribute('hidden', !on); }); }
    function asPicture(host, x, y, w, h) { // draws a pizza once, and shows that picture until it lies on the table. If that can't be done, the drawing itself stays
      if (calm) return; var pic = new Image(), k = 2;
      pic.onload = function () { try { var cv = document.createElement('canvas'); cv.width = w * k; cv.height = h * k; cv.getContext('2d').drawImage(pic, 0, 0, w * k, h * k); cv.toBlob(function (b) { if (!b || P.step !== 'out') return; var url = URL.createObjectURL(b), im = document.createElementNS('http://www.w3.org/2000/svg', 'image'); [['x', x], ['y', y], ['width', w], ['height', h], ['class', 'ch-pic']].forEach(function (a) { im.setAttribute(a[0], a[1]); }); im.onload = function () { if (P.step === 'out') host.style.display = 'none'; else im.remove(); URL.revokeObjectURL(url); }; im.setAttribute('href', url); host.parentNode.insertBefore(im, host); }); } catch (e) {} };
      pic.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w * k + '" height="' + h * k + '" viewBox="' + [x, y, w, h].join(' ') + '">' + host.innerHTML + '</svg>');
    }
    function takeOut() { // the oven goes off, two oven gloves come in, hold the tray and pull it out
      if (P.step !== 'bake' || busy) return; busy = true; P.step = 'out'; V('pizza').classList.add('is-cooling'); q('.ch-ovenknob').style.transform = 'none'; var out = q('.ch-out'), hs = V('pizza').querySelectorAll('.ch-hands'); hands(true); tell({ at: 'pizza', did: 'gloves', look: crust(P.heat) });
      var ready = false;
      function part(t, a, b, how) { return how(Math.max(0, Math.min(1, (t - a) / (b - a)))); }
      function land(k) { return 1 - Math.pow(1 - k, 4); } function flow(k) { return k * k * k * (k * (k * 6 - 15) + 10); }
      hold(0);
      // one clock for everything, and every part starts before the one before it has ended: reach, grip, lift, pull, put down
      function hold(t) {
        var reach = 1 - part(t, 0, 760, land), open = 1 - part(t, 560, 860, flow), lift = part(t, 760, 1300, flow), pull = part(t, 860, 1950, flow), tilt = part(t, 1600, 2400, flow), down = part(t, 1880, 2130, flow), high = 1 + .835 * tilt;
        hs.forEach(function (h) { [].forEach.call(h.children, function (g, i) { var k = i ? -1 : 1; g.setAttribute('transform', 'translate(' + (600 + k * (372 + 70 * reach + 7 * open)).toFixed(1) + ' ' + (716 + 540 * reach).toFixed(1) + ') scale(' + k + ' 1) rotate(' + (-20 + 16 * reach).toFixed(1) + ')'); var th = g.querySelector('.ch-thumb'); if (th) th.setAttribute('transform', 'rotate(' + (24 * open).toFixed(1) + ' -40 80)'); }); });
        out.setAttribute('transform', 'translate(600 ' + (690 - 24 * lift + 44 * pull - 170 * tilt).toFixed(1) + ') scale(' + (1 + .25 * pull).toFixed(4) + ' ' + ((1 + .25 * pull) * high).toFixed(4) + ') translate(-600 -690)');
        q('.ch-traydark').setAttribute('transform', 'translate(0 ' + (26 * lift).toFixed(1) + ')'); q('.ch-traydark').setAttribute('opacity', (.2 - .1 * lift).toFixed(3));
        if (t > 1700 && !ready) { ready = true; V('pizza').classList.add('is-landing'); }
        var d = q('.ch-done'); d.style.opacity = down; q('.ch-ready').setAttribute('transform', 'translate(600 ' + (710 - 170 * tilt - 22 * high * (1 - part(t, 2080, 2450, flow))).toFixed(1) + ') scale(1 ' + (high / 1.835).toFixed(4) + ') translate(-600 -540)'); // both pizzas lie exactly on each other, so it looks like one
      }
      V('pizza').querySelectorAll('.ch-inoven .ch-boil').forEach(function (g) { g.style.display = 'none'; }); q('.ch-ready').innerHTML = '<g></g>'; var plateOne = q('.ch-ready').firstChild; thick(plateOne, 'ch-pz3', 1.5, .78, 600, 540, .8, P.heat)(P.heat);
      setTimeout(function () { if (P.step === 'out') asPicture(q('.ch-inoven').firstChild, 170, 470, 860, 400); }, 30); setTimeout(function () { if (P.step === 'out') asPicture(plateOne, 40, 200, 1120, 690); }, 130);
      setTimeout(function () { if (calm) door(1); else openDoor(); }, 0);
      setTimeout(function () { glide(2450, function (k) { hold(k * 2450); }, function () { V('pizza').classList.remove('is-landing'); q('.ch-done').style.opacity = ''; q('.ch-ready').removeAttribute('transform'); isOut(); }); }, calm ? 0 : 560); // first the knob turns and the pictures get made, then the hands come
    }
    function isOut() { V('pizza').querySelectorAll('.ch-pic').forEach(function (g) { g.remove(); }); q('.ch-ready').firstChild.style.display = ''; var c = crust(P.heat); P.step = 'done'; P.crust = c; busy = false; V('pizza').dataset.step = 'done'; q('.ch-inoven').innerHTML = ''; hands(false); if (c === 'golden') done.pizza = true; tell({ at: 'pizza', did: 'out', crust: c }); }
    function bakeMore() { P.from = P.heat; P.step = 'tops'; bake(); }

    // ---- sauce art. Every drop and line is kept as points, so that the wooden stick can pull it
    var L;
    function plateStart(again) { if (L && !again) return; V('plate').dataset.step = 'make'; L = { sauce: 0, pattern: L ? L.pattern : true, items: [], log: [] }; q('.ch-lines').innerHTML = q('.ch-deco').innerHTML = ''; pickSauce(0); pattern(L.pattern); }
    function pickSauce(i) { L.sauce = i; svg.querySelectorAll('[data-sauce]').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.sauce === i); b.setAttribute('aria-pressed', +b.dataset.sauce === i); }); }
    function pattern(on) { L.pattern = on; q('[data-key=pattern]').setAttribute('aria-checked', on); }
    function turns() { return L.pattern ? [0, 60, 120, 180, 240, 300] : [0]; }
    function spin(p, deg) { var a = deg * Math.PI / 180, x = p[0] - 410, y = p[1] - 440; return [410 + x * Math.cos(a) - y * Math.sin(a), 440 + x * Math.sin(a) + y * Math.cos(a)]; }
    function curve(l, closed) { var f = function (v) { return v.toFixed(1); }, d, n = l.length; if (n < 2) return 'M' + f(l[0][0]) + ' ' + f(l[0][1]) + 'l.1 0'; if (closed) { d = 'M' + f((l[n - 1][0] + l[0][0]) / 2) + ' ' + f((l[n - 1][1] + l[0][1]) / 2); l.forEach(function (p, i) { var z = l[(i + 1) % n]; d += 'Q' + f(p[0]) + ' ' + f(p[1]) + ' ' + f((p[0] + z[0]) / 2) + ' ' + f((p[1] + z[1]) / 2); }); return d + 'Z'; } d = 'M' + f(l[0][0]) + ' ' + f(l[0][1]); for (var i = 1; i < n - 1; i++) d += 'Q' + f(l[i][0]) + ' ' + f(l[i][1]) + ' ' + f((l[i][0] + l[i + 1][0]) / 2) + ' ' + f((l[i][1] + l[i + 1][1]) / 2); return d + 'L' + f(l[n - 1][0]) + ' ' + f(l[n - 1][1]); }
    function shown(it, mini) {
      var c = SAUCE[it.sauce];
      if (it.kind === 'dot') return many(it.copies, function (l) { var m = [0, 0]; l.forEach(function (p) { m[0] += p[0] / l.length; m[1] += p[1] / l.length; }); var gl = [27, 30, 33].map(function (n) { return [m[0] + (l[n][0] - m[0]) * .58, m[1] + (l[n][1] - m[1]) * .58]; }); return shape(curve(l, true), c[0], mini ? 11 : 4) + (mini ? '' : shine(curve(gl), 5, .7)); });
      return many(it.copies, function (l) { return line(curve(l), mini ? 27 : 19); }) + many(it.copies, function (l) { return line(curve(l), 11, c[0]); });
    }
    function redraw(it) { it.g.innerHTML = shown(it); }
    function addItem(kind, l) { var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), it = { kind: kind, sauce: L.sauce, g: g, copies: turns().map(function (r) { return l.map(function (p) { return spin(p, r); }); }), rot: turns() }; q('.ch-lines').appendChild(g); L.items.push(it); L.log.push(function () { g.remove(); L.items.splice(L.items.indexOf(it), 1); }); redraw(it); return it; }
    function drip(x, y) { addItem('dot', range(48).map(function (i) { var a = i / 48 * 6.28319; return [x + 31 * Math.cos(a), y + 31 * Math.sin(a)]; })); }
    function lineTo(x, y) { var it = L.now, l = it.copies[0], o = l[l.length - 1], far = Math.hypot(x - o[0], y - o[1]); if (far < 7) return; var n = Math.ceil(far / 8); range(n).forEach(function (i) { var p = [o[0] + (x - o[0]) * (i + 1) / n, o[1] + (y - o[1]) * (i + 1) / n]; it.rot.forEach(function (r, k) { it.copies[k].push(spin(p, r)); }); }); redraw(it); }
    function stickTo(x, y) { // everything near the tip goes along with it
      var o = L.tip, far = Math.hypot(x - o[0], y - o[1]), n = Math.ceil(far / 5), moved = false; if (far < 2) return;
      range(n).forEach(function (i) { var a = [o[0] + (x - o[0]) * i / n, o[1] + (y - o[1]) * i / n], b = [o[0] + (x - o[0]) * (i + 1) / n, o[1] + (y - o[1]) * (i + 1) / n];
        turns().forEach(function (r) { var s = spin(a, r), t = spin(b, r), dx = t[0] - s[0], dy = t[1] - s[1]; L.items.forEach(function (it) { it.copies.forEach(function (l) { l.forEach(function (p) { var ex = p[0] - s[0], ey = p[1] - s[1], d = ex * ex + ey * ey; if (d < 3000) { var f = .46 * Math.exp(-d / 640); p[0] += dx * f; p[1] += dy * f; it.pulled = moved = true; } }); }); }); }); });
      L.tip = [x, y]; if (moved) { L.pulled = true; L.items.forEach(function (it) { if (it.pulled) { it.pulled = false; redraw(it); if (it.kind === 'dot') L.heart = true; } }); }
    }
    function stickStart(x, y) { L.tip = [x, y]; L.pulled = L.heart = false; L.before = L.items.map(function (it) { return it.copies.map(function (l) { return l.map(function (p) { return p.slice(); }); }); }); showStick(x, y); }
    function showStick(x, y) { V('plate').querySelector('.ch-drag').innerHTML = at(x, y, 128, at(-142, 0, 0, skewer())); }
    function stickEnd() { V('plate').querySelector('.ch-drag').innerHTML = ''; if (!L.pulled) return tell({ at: 'plate', did: 'nopull', log: L.log.length }); var old = L.before, list = L.items.slice(); L.log.push(function () { list.forEach(function (it, i) { it.copies = old[i]; redraw(it); }); }); tell({ at: 'plate', did: 'pull', heart: L.heart, log: L.log.length }); L.stuck = true; }
    function deco(kind, x, y) { var dx = x - 410, dy = y - 440, d = Math.hypot(dx, dy); if (d > RIM) return false; if (d > 244 || d < 168) { var w = d < 168 ? 168 : 244; d = d || 1; x = 410 + dx / d * w; y = 440 + dy / d * w; } var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = many(turns(), function (r) { return '<g transform="rotate(' + r + ' 410 440) translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"><g class="ch-land">' + at(0, 0, 0, DECOART[kind], .92) + '</g></g>'; }); q('.ch-deco').appendChild(g); L.log.push(function () { g.remove(); }); tell({ at: 'plate', did: 'deco', log: L.log.length }); return true; }
    function undo() { var f = L.log.pop(); if (f) f(); tell({ at: 'plate', did: 'undo', log: L.log.length }); }
    function platDone() { if (!L.log.length) { tell({ at: 'plate', did: 'empty' }); return; } L.over = done.plate = true; V('plate').dataset.step = 'done'; tell({ at: 'plate', did: 'done', soup: done.soup }); }

    // ---- where a click goes
    function open(v, task) { if (busy) return; if (v === 'soup') soupStart(); if (v === 'pizza') { var need = task && task.must || P && P.must; if (!P || P.step === 'done' || P.step === 'bake') pizzaStart(); P.must = need; locks(); } show(v); if (v === 'plate') plateStart(L && L.over); if (v !== 'room') mood('smile'); tell({ at: v, did: 'open', step: v === 'pizza' ? P.step : '', part: 0, tops: P ? P.tops : 0, no: P && v === 'pizza' ? lacks() : [], known: S && S.known, adds: S && S.adds, heat: S && S.heat, tasted: S && S.tasted, soup: done.soup, pizza: done.pizza, log: L ? L.log.length : 0 }); }
    var TAP = { soup: function () { open('soup'); }, pizza: function () { open('pizza'); }, plate: function () { open('plate'); }, herb: herb, ovenoff: takeOut, next: next, bake: bake, more: bakeMore, again: function () { var must = P.must; pizzaStart(); P.must = must; open('pizza', { must: must }); }, platdone: platDone, taste: taste, stir: function () { if (busy) return; if (!ready()) return; busy = true; stir(); stirred(); if (S.stirred && S.tasted) talk('stirmore'); }, serve: serveSoup, prev: function () { toPage(page - 1); }, nextshelf: function () { toPage(page + 1); } };
    var KEY = { pattern: function () { pattern(!L.pattern); } };
    function press(e) {
      var b = e.target.closest('[data-tap],[data-key],[data-sauce],[data-heat],[data-take]'); if (!b || b === svg) return false;
      if (b.dataset.take) { if (e.type === 'keydown') pick(b.dataset.take); return true; }
      if (b.dataset.heat) { if (!busy) heat(b.dataset.heat === 'next' ? (S.heat + 1) % 3 : +b.dataset.heat); return true; }
      if (b.dataset.tap) TAP[b.dataset.tap](); else if (b.dataset.key) KEY[b.dataset.key](); else pickSauce(+b.dataset.sauce); return true;
    }
    svg.addEventListener('click', press);
    svg.addEventListener('keydown', function (e) {
      if (view === 'soup' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); toPage(page + (e.key === 'ArrowLeft' ? -1 : 1)); return; }
      if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); if (press(e)) return;
      var p = e.target.closest('[data-pick]'), k = Math.random() * 6.28, r = view === 'plate' ? 210 : 40 + Math.random() * 100; if (shut(p)) return; if (p) (view === 'plate' ? deco : drop)(p.dataset.pick, 410 + Math.cos(k) * r, 440 + Math.sin(k) * r);
    });
    // dragging, with a mouse or a finger. A short tap does the same thing by itself
    var D = null;
    svg.addEventListener('pointerdown', function (e) {
      if (busy && !(view === 'soup' && S.adding) || D || view !== 'soup' && e.target.closest('[data-tap]')) return; var p = pt(e), k = e.target.closest('[data-pick]'), t = e.target.closest('.ch-top');
      if (view === 'soup' && p[0] > 826 && p[1] > 138) { if (!e.target.closest('[data-tap]')) { D = { kind: 'swipe', take: (e.target.closest('[data-take]') || { dataset: {} }).dataset.take, at: shift }; toPage.n++; } }
      else if (view === 'pizza' && P.step === 'shape') { var hx = p[0] - 600, hy = p[1] - 440, ha = Math.atan2(hy, hx); if (Math.hypot(hx, hy) > 60 && Math.hypot(hx, hy) < radius(ha) + 60) D = { kind: 'pull', i: Math.round((ha / 6.28319 + 1) * NP) % NP, was: P.r.slice() }; }
      else if (view === 'pizza' && (P.step === 'sauce' || P.step === 'cheese')) { D = { kind: 'spread' }; spread(p[0], p[1]); }
      else if (view === 'pizza' && P.step === 'tops' && shut(k)) return;
      else if (view === 'pizza' && P.step === 'tops' && t) { D = { kind: 'pick', id: t.dataset.top, was: t.getAttribute('transform').match(/-?[\d.]+/g).map(Number), moved: true, art: TOPART[t.dataset.top], old: true }; t.remove(); P.tops--; V('pizza').classList.add('is-moving'); }
      else if (k && ((view === 'plate' && !L.over) || P.step === 'tops')) D = { kind: 'pick', id: k.dataset.pick, art: (view === 'plate' ? DECOART : TOPART)[k.dataset.pick] };
      else if (view === 'plate' && !L.over && !e.target.closest('[data-tap],[data-key],[data-sauce]') && Math.hypot(p[0] - 410, p[1] - 440) < RIM) { D = { kind: L.sauce === 3 ? 'stick' : 'line' }; if (L.sauce === 3) stickStart(p[0], p[1]); }
      else if (view === 'soup' && !busy && !e.target.closest('[data-tap]') && Math.pow((p[0] - 562) / 236, 2) + Math.pow((p[1] - 412) / 90, 2) < 1) { D = { kind: 'stir', a: Math.atan2((p[1] - 416) * 3, p[0] - 562) }; }
      if (!D) return; D.from = p; try { svg.setPointerCapture(e.pointerId); } catch (x) {} if (D.old) carry(p);
    });
    function stirTo(p) { var dx = p[0] - 562, dy = (p[1] - 416) * 3, d = Math.min(158, Math.hypot(dx, dy)), a = Math.atan2(dy, dx), by = a - D.a; if (by > Math.PI) by -= 6.283; if (by < -Math.PI) by += 6.283; D.a = a; spoon(562 + Math.cos(a) * d, 416 + Math.sin(a) * d * .27); if (d > 30) turnSoup(by * .7); if (Math.abs(by) > .02) ring('c-stir'); D.sum = (D.sum || 0) + Math.abs(by); if (D.sum > 3) stirred(); }
    function carry(p) { V(view).querySelector('.ch-drag').innerHTML = at(p[0], p[1], 0, D.art, 1.12); if (view === 'pizza') { var dx = p[0] - 410, dy = p[1] - 440; V('pizza').classList.add('is-moving'); V('pizza').classList.toggle('is-off', atX(p) || !!D.old && Math.hypot(dx, dy) > radius(Math.atan2(dy, dx)) + 8); } }
    function atX(p) { return Math.hypot(p[0] - 82, p[1] - 780) < 105; }
    svg.addEventListener('pointermove', function (e) {
      if (!D) return; var p = pt(e); if (Math.hypot(p[0] - D.from[0], p[1] - D.from[1]) > 14) D.moved = true;
      if (D.kind === 'swipe') { var by = p[0] - D.from[0]; if (D.moved) shelfAt(by); } else if (D.kind === 'stir') stirTo(p); else if (D.kind === 'spread') spread(p[0], p[1]); else if (D.kind === 'pull') pull(p); else if (D.kind === 'stick') { stickTo(p[0], p[1]); showStick(p[0], p[1]); } else if (D.kind === 'line') { if (D.moved) { if (!D.on) { D.on = true; L.now = addItem('line', [D.from]); } lineTo(p[0], p[1]); } } else if (D.moved) { carry(p); }
    });
    function drop_(e) {
      if (!D) return; var p = pt(e), d = D; D = null; V('pizza').classList.remove('is-moving', 'is-off'); var dr = V(view).querySelector('.ch-drag'); if (dr) dr.innerHTML = '';
      if (d.kind === 'swipe') { var by = p[0] - d.from[0]; if (d.moved || !d.take) toPage(page + (by < -70 ? 1 : by > 70 ? -1 : 0)); else pick(d.take); return; }
      if (d.kind === 'pick') {
        var put = view === 'plate' ? deco : drop;
        if (!d.moved) { var n = view === 'plate' ? L.log.length : P.tops, k = n * 2.4 + .6, r = view === 'plate' ? 206 : 40 + n * 47 % 100; put(d.id, 410 + Math.cos(k) * r, 440 + Math.sin(k) * r); }
        else if (!put(d.id, p[0], p[1])) { if (d.old && P.free && (P.must || []).indexOf(d.id) >= 0 && lacks().length) { put(d.id, d.was[0], d.was[1]); return tell({ at: view, did: 'keep', what: d.id, tops: P.tops }); } tell({ at: view, did: d.old ? 'off' : view === 'pizza' && atX(p) ? 'away' : 'missed', tops: P && P.tops, no: P && view === 'pizza' ? lacks() : [] }); }
      } else if (d.kind === 'line') { if (!d.on) drip(d.from[0], d.from[1]); tell({ at: 'plate', did: d.on ? 'line' : 'dot', stuck: L.stuck, log: L.log.length }); }
      else if (d.kind === 'stick') stickEnd();
      else if (d.kind === 'pull') tell({ at: 'pizza', did: 'shaped' });
      else if (d.kind === 'spread') tool();
      else if (d.kind === 'stir') { if (!d.moved) TAP.stir(); else spoon(); }
    }
    svg.addEventListener('pointerup', drop_);
    svg.addEventListener('pointercancel', function (e) { var dr = V(view).querySelector('.ch-drag'); if (dr) dr.innerHTML = ''; if (D && D.kind === 'swipe') toPage(page); D = null; V('pizza').classList.remove('is-moving', 'is-off'); if (view === 'pizza') tool(); });
    svg.addEventListener('touchmove', function (e) { if (D) e.preventDefault(); }, { passive: false });
    var told_ = tell; tell = function (m) { V('pizza').classList.toggle('has-tops', !!(P && P.tops)); if (m.crust) V('pizza').dataset.crust = m.crust; else if (m.did === 'open' || m.did === 'step') V('pizza').dataset.crust = ''; V('plate').classList.toggle('has-log', !!(L && L.log.length)); told_(m); };
    soupStart(); pizzaStart(); plateStart(); show('room');
    return { stuck: function () { if (busy || D) return; if (view === 'soup') hint(); else if (view === 'pizza' && P.step !== 'bake') { q('[data-view=pizza] .ch-goon') && tell({ at: 'pizza', did: 'stuck', step: P.step, tops: P.tops, sauce: P.sauce.length, cheese: P.cheese.length, crust: V('pizza').dataset.crust }); } else if (view === 'plate' && !L.over) tell({ at: 'plate', did: 'stuck', log: L.log.length, stuck: L.stuck }); }, hint: hint, made: made, open: open, bake: bake, takeOut: takeOut, bakeMore: bakeMore, shapeDone: shapeDone, undo: undo, servePlate: platDone, newPlate: function () { plateStart(true); open('plate'); }, next: next, serveSoup: serveSoup, newPizza: function () { pizzaStart(); open('pizza'); }, state: function () { if (P) { if (P.step === 'done' && !P.made) P.made = made(); P.kinds = []; V('pizza').querySelectorAll('.ch-tops > [data-top]').forEach(function (g) { if (P.kinds.indexOf(g.dataset.top) < 0) P.kinds.push(g.dataset.top); }); P.lacks = P.step === 'tops' ? lacks() : []; } return { S: S, P: P, L: L, view: view, busy: busy, page: page }; } };
  }
  root.ChefKitchen = { roomArt: roomArt, longTable: longTable, thing: thing, defs: defs, start: start, owl: owlArt, food: ADDART, foodNames: ADD, tops: TOPART, bakedPizza: bakedPizza, plainPizza: plainPizza, bakedSlice: bakedSlice, tools: { shape: shape, line: line, flat: flat, dot: dot, oval: oval, box: box, at: evenAt, even: even, words: words, many: many, range: range, grad: grad, clip: clip, name: name, sign: sign, tag: tag, steam: steam, solid: solid, shine: shine, owl: owl, leaf: leaf } };
})(typeof window !== 'undefined' ? window : this);
