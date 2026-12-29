// Career Quest: everything that belongs to the TEACHER job.
//
//   ITEMS   every object, drawn once (window, table, basket, marker...)
//   PROPS   the ones the AI may add to a story, with what each one is
//   PLACES  the door and the three rooms, and the spots where things can go
//   CLOSEUPS  what opens when you tap something with a yellow label
//
//   TeacherScenes.play(box, 'group-table')              put a room on the page, ready to tap
//   TeacherScenes.forAI('group-table', '9-10')          what to tell the AI about this room
//   TeacherScenes.checkPlan(plan, '9-10')            check the AI's plan. Then: play(box, place, { plan: checked })
//   TeacherScenes.artPrompt('kite')                  ask the AI to draw a small missing thing
//   TeacherScenes.checkArt(answer)                   make that drawing safe and in our style
//
// The kids come from kidventure-kids.js and the teacher owl from career-data.js.
(function (root) {
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', CREAM = '#FFF3DC';
  var YELLOW = '#FFE07A', CORAL = '#F59A90', RED = '#EE7F7F', PINK = '#F8B4D0', ORANGE = '#F9B27C';
  var SKY = '#BFE3FB', BLUE = '#8FB1EE', MINT = '#A5E3C1', GREEN = '#86CFA0', TEAL = '#7FCFC8', PLUM = '#B9A8E6';
  var WOOD = '#EBC79C', WOOD_DARK = '#D6A97A', PEACH = '#FBD0AC', BROWN = '#B98A66';

  // ---- small drawing helpers (same soft purple outline as the owls and kids)
  function shape(d, fill, width) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (width || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function line(d, width, color) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (width || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function flat(d, fill, see) { return '<path d="' + d + '" fill="' + fill + '"' + (see ? ' opacity="' + see + '"' : '') + '/>'; }
  function dot(x, y, r, fill, width) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (width === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (width || 4.5) + '"') + '/>'; }
  function box(x, y, w, h, r, fill, width) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"' + (width === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (width || 4.5) + '"') + '/>'; }
  function at(x, y, turn, art, size) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (turn || 0) + ') scale(' + (size || 1) + ')">' + art + '</g>'; }
  function shadow(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + Math.max(7, w * 0.08) + '" fill="' + INK + '" opacity=".12"/>'; }
  function words(x, y, size, text) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="' + size + '" text-anchor="middle" fill="' + INK + '">' + text + '</text>'; }
  function many(list, draw) { return list.map(draw).join(''); }
  var STAR = 'M0 -15L4.6 -5L15 -4L7 3.4L9.4 14L0 8.4L-9.4 14L-7 3.4L-15 -4L-4.6 -5Z';
  var count = 0;
  var PALETTE = [INK, WHITE, PAPER, CREAM, YELLOW, CORAL, RED, PINK, ORANGE, SKY, BLUE, MINT, GREEN, TEAL, PLUM, WOOD, WOOD_DARK, PEACH, BROWN];

  function apple(x, y, size) {
    return at(x, y, 0, shape('M0 -13C-12 -22 -24 -12 -21 3C-19 17 -8 22 0 18C8 22 19 17 21 3C24 -12 12 -22 0 -13Z', RED) + line('M0 -13Q0 -22 4 -27', 4) + shape('M5 -21C10 -31 21 -30 23 -27C19 -18 10 -17 5 -21Z', GREEN, 3.4) + line('M-13 -3Q-13 -9 -8 -11', 4, WHITE), size);
  }
  // A pizza seen from above, cut in equal parts. on = which parts have the topping
  function slices(r, parts, on, tap) {
    var out = dot(0, 0, r + 9, '#E3B27C');
    for (var i = 0; i < parts; i++) {
      var a = i / parts * 2 * Math.PI - Math.PI / 2, b = (i + 1) / parts * 2 * Math.PI - Math.PI / 2, m = (a + b) / 2, full = on.indexOf(i) !== -1;
      var p = function (t, k) { return (Math.cos(t) * r * k).toFixed(1) + ' ' + (Math.sin(t) * r * k).toFixed(1); };
      var art = shape('M0 0L' + p(a, 1) + 'A' + r + ' ' + r + ' 0 0 1 ' + p(b, 1) + 'Z', full ? YELLOW : PAPER, 4) + (full ? '<circle cx="' + p(m, 0.62).split(' ')[0] + '" cy="' + p(m, 0.62).split(' ')[1] + '" r="' + (r * 0.1).toFixed(1) + '" fill="' + RED + '" stroke="' + INK + '" stroke-width="3"/>' : '');
      out += tap ? tap(i, art) : art;
    }
    return out;
  }
  function bag(size) { return at(0, 0, 0, shape('M-34 0Q-46 -4 -44 -30Q-40 -58 -16 -68H16Q40 -58 44 -30Q46 -4 34 0Z', PLUM) + shape('M-20 -68L-30 -92Q0 -80 30 -92L20 -68Z', PLUM) + line('M-20 -68H20', 6, YELLOW) + words(0, -18, 40, '?'), size); }
  function markerPen(color) { return shape('M-6 -12H6L3 0H-3Z', color, 3.6) + box(-10, -70, 20, 58, 6, WHITE, 4) + box(-10, -70, 20, 24, 6, color, 4); }
  function crayon(color) { return shape('M-7 14V-22L0 -36L7 -22V14Z', color, 3.8); }
  function bookRow(list) { // [width, height, colour, lean]
    var x = 0;
    return many(list, function (b) { var art = at(x + (b[3] ? 6 : 0), 0, b[3] || 0, box(0, -b[1], b[0], b[1], 4, b[2], 4)); x += b[0] + (b[3] ? 16 : 0); return art; });
  }

  // ---------------------------------------------------------------
  // ITEMS. 0,0 is the middle of the bottom edge of each object
  // (for things on the wall, the middle of the top edge).
  // ---------------------------------------------------------------
  var ITEMS = {
    // ---- on the wall
    window: function () {
      var id = 'teacher-window-' + (++count), glass = 'M-100 236V104C-100 40 -56 0 0 0C56 0 100 40 100 104V236Z';
      return shape('M-124 246V104C-124 26 -70 -24 0 -24C70 -24 124 26 124 104V246Z', PEACH) +
        '<clipPath id="' + id + '"><path d="' + glass + '"/></clipPath><g clip-path="url(#' + id + ')"><rect x="-100" width="200" height="236" fill="' + SKY + '"/>' +
        flat('M22 92A16 16 0 0 1 32 64A24 24 0 0 1 74 54A20 20 0 0 1 104 74V92Z', WHITE) + dot(-52, 62, 20, YELLOW, 0) +
        flat('M-110 240V196A34 34 0 0 1 -52 176A40 40 0 0 1 12 200V240Z', MINT) + flat('M0 240V212A36 36 0 0 1 50 184A40 40 0 0 1 110 178V240Z', GREEN) + '</g>' +
        shape(glass, 'none') + line('M0 0V236M-100 122H100', 15) + line('M0 2V234M-98 122H98', 7, PEACH) + box(-142, 238, 284, 26, 13, PEACH);
    },
    whiteboard: function (o) {
      var w = o.w || 480, h = o.h || 290;
      return box(-w / 2, 0, w, h, 18, MINT) + box(-w / 2 + 20, 20, w - 40, h - 40, 8, PAPER) + (o.drawing ? at(0, h / 2, 0, DRAWINGS[o.drawing]()) : '') +
        box(-w / 2 - 14, h - 8, w + 28, 22, 11, MINT) + box(-w / 2 + 40, h - 26, 52, 20, 6, PINK, 4) + box(-w / 2 + 112, h - 22, 46, 14, 5, BLUE, 4) + box(-w / 2 + 170, h - 22, 40, 14, 5, YELLOW, 4);
    },
    clock: function () { return dot(0, 44, 44, PLUM) + dot(0, 44, 32, PAPER, 4) + line('M0 44V25M0 44L14 52', 5) + dot(0, 44, 3.5, INK, 0); },
    roomSign: function () { return box(-46, 0, 92, 48, 14, YELLOW) + words(0, 35, 31, '2B'); },
    lamp: function () { return line('M0 -60V6', 5) + shape('M-46 44C-46 16 -26 4 0 4C26 4 46 16 46 44Z', YELLOW) + shape('M-20 46C-18 60 18 60 20 46Z', WHITE, 4); },

    // ---- furniture
    shelf: function () {
      return shadow(0, 0, 136) + box(-125, -336, 250, 336, 18, PEACH) + box(-104, -314, 208, 90, 6, '#C99C86', 4) + box(-104, -210, 208, 90, 6, '#C99C86', 4) + box(-104, -106, 208, 88, 6, '#C99C86', 4) +
        at(-98, -224, 0, bookRow([[25, 66, BLUE], [27, 74, MINT], [25, 62, YELLOW], [24, 62, CORAL, -14]])) + box(28, -276, 66, 50, 9, CREAM, 4) + box(48, -262, 26, 10, 5, WHITE, 3.4) +
        at(-98, -120, 0, bookRow([[23, 58, PINK], [25, 70, TEAL], [23, 64, PLUM], [26, 74, YELLOW], [23, 60, BLUE]])) + dot(62, -141, 19, ORANGE, 4) + line('M46 -148Q62 -138 78 -148', 3.4) +
        box(-92, -72, 84, 52, 9, SKY, 4) + box(-64, -56, 28, 11, 5, WHITE, 3.4) + box(8, -72, 84, 52, 9, PINK, 4) + box(36, -56, 28, 11, 5, WHITE, 3.4);
    },
    softBoard: function (o) { // the class board, with small pictures of what the children made
      return box(-280, 0, 560, 306, 18, WOOD_DARK) + box(-262, 18, 524, 270, 8, '#F8E2C4', 4) + many(workFor(o.age), function (w, i) { return card(w, -170 + (i % 3) * 170, 88 + Math.floor(i / 3) * 130, [-4, 3, -2, 3, -3, 4][i], 0.62); });
    },
    coinPot: function () { // the money the class shares
      return many([[-104, -14], [-128, -8], [98, -10], [124, -16], [110, -26]], function (c) { return shape('M' + (c[0] - 20) + ' ' + c[1] + 'a20 8 0 0 0 40 0v-7h-40z', '#FFD966', 3.6) + '<ellipse cx="' + c[0] + '" cy="' + (c[1] - 7) + '" rx="20" ry="8" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3.6"/>'; }) +
        many([[-26, -84], [0, -90], [26, -84], [-12, -76], [14, -76]], function (c) { return dot(c[0], c[1], 15, '#FFD966', 4); }) + shape('M-46 -74H46C62 -50 60 -16 44 0H-44C-60 -16 -62 -50 -46 -74Z', SKY) + box(-52, -84, 104, 16, 8, BLUE) + dot(0, -36, 18, '#FFD966', 4) + dot(0, -36, 10, YELLOW, 3);
    },
    brokenPot: function () { // a plant pot that fell over and broke
      return flat('M-58 0Q-44 -26 -12 -24Q24 -30 52 0Z', BROWN) + line('M-58 0Q-44 -26 -12 -24Q24 -30 52 0Z', 4) + line('M-6 -26Q-30 -34 -44 -50M-20 -32L-34 -30M-28 -38L-30 -50', 3.6, WOOD) + line('M4 -26Q26 -40 48 -44', 5) + shape('M46 -44C52 -62 72 -64 78 -58C76 -42 60 -36 46 -44ZM30 -38C24 -56 10 -58 4 -52C8 -38 20 -34 30 -38Z', GREEN, 3.8) + shape('M-66 0L-58 -26L-36 -18L-42 0Z', ORANGE, 4) + shape('M34 0L40 -20L62 -14L58 0Z', ORANGE, 4);
    },
    tablePoster: function () { // lying on the table
      return shape('M-196 0L-160 -44H160L196 0Z', PAPER) + flat('M-184 -10L-172 -24Q-60 -34 20 -24T172 -24L184 -10Z', MINT) + shape('M-34 -18L-30 -34H30L34 -18Z', CREAM, 3.4) + shape('M-46 -32L-14 -42H14L46 -32Z', PAPER, 3.4) + dot(-128, -33, 6, YELLOW, 3) + line('M96 -38L112 -32L100 -22L84 -30Z', 3);
    },
    globe: function () {
      var id = 'teacher-globe-' + (++count);
      return shape('M-34 0C-34 -13 -20 -18 0 -18C20 -18 34 -13 34 0Z', YELLOW) + line('M34 -128C66 -100 62 -32 8 -19', 17) + line('M34 -128C66 -100 62 -32 8 -19', 8, YELLOW) + '<clipPath id="' + id + '"><circle cy="-76" r="50"/></clipPath><g clip-path="url(#' + id + ')"><circle cy="-76" r="50" fill="' + SKY + '"/><g class="globe-land">' + many([0, 120], function (x) { return at(x, 0, 0,
        shape('M-54 -112C-34 -118 -12 -116 -16 -102C-20 -90 -30 -94 -30 -80C-30 -68 -44 -72 -56 -76Z', GREEN, 3) + shape('M6 -98C22 -112 42 -100 54 -92V-50C38 -40 34 -54 24 -56C8 -58 -6 -84 6 -98Z', GREEN, 3) + shape('M-26 -50C-14 -60 0 -52 -2 -40C-4 -30 -16 -26 -24 -32Z', GREEN, 3)); }) + '</g></g>' + '<circle cy="-76" r="50" fill="none" stroke="' + INK + '" stroke-width="4.5"/>';
    },
    plant: function () { return shape('M0 -62C-8 -96 -40 -104 -58 -98C-56 -72 -30 -56 0 -62Z', GREEN) + shape('M0 -62C6 -102 34 -118 56 -112C58 -80 32 -58 0 -62Z', MINT) + line('M0 -52V-66', 4.5) + shape('M-34 -54H34L28 -6Q28 0 22 0H-22Q-28 0 -28 -6Z', WHITE); },
    bigPlant: function () {
      return shadow(0, 0, 56) + many([[-8, -58, -62], [8, 58, 62], [-4, -34, -26], [4, 38, 28], [0, 0, 0]], function (p, i) { return at(p[0], -84, p[2], shape('M0 0C-30 -30 -28 -84 0 -112C28 -84 30 -30 0 0Z', i % 2 ? MINT : GREEN) + line('M0 -8V-76', 3.4)); }) +
        shape('M-46 -88H46L36 -8Q35 0 27 0H-27Q-35 0 -36 -8Z', ORANGE) + box(-52, -98, 104, 22, 9, ORANGE);
    },
    rug: function () { return '<ellipse cx="0" cy="-70" rx="520" ry="78" fill="#CDE9F9" stroke="' + INK + '" stroke-width="4.5"/><ellipse cx="0" cy="-70" rx="478" ry="60" fill="none" stroke="' + WHITE + '" stroke-width="9" stroke-dasharray="26 20" stroke-linecap="round"/>'; },
    chair: function () { return shape('M-86 0V-96C-86 -122 -72 -132 -50 -132H50C72 -132 86 -122 86 -96V0Z', WOOD_DARK); },
    longTable: function (o) {
      var w = o.w || 960, half = w / 2;
      return box(-half + 60, -140, 34, 140, 12, WOOD) + box(half - 94, -140, 34, 140, 12, WOOD) + box(-half + 34, -166, w - 68, 36, 12, WOOD_DARK) + box(-half, -206, w, 48, 24, WOOD) + line('M' + (-half + 40) + ' -190H' + (-half + 150) + 'M' + (half - 190) + ' -174H' + (half - 60), 3.4, WOOD_DARK);
    },
    door: function () {
      return box(-112, -430, 224, 430, 16, WOOD_DARK) +
        // what you see when it is open
        box(-90, -408, 180, 408, 8, '#FFF3DC') + '<rect x="-88" y="-84" width="176" height="82" fill="#FCD9B6"/>' + box(-62, -340, 124, 92, 8, MINT, 4) + box(-52, -330, 104, 72, 4, PAPER, 3.4) + at(0, -294, 0, shape(STAR, YELLOW, 3), 1.4) + box(-58, -128, 116, 20, 8, WOOD, 4) + line('M-44 -106V-40M44 -106V-40', 9) +
        '<g class="door-leaf">' + box(-90, -408, 180, 408, 8, TEAL) + box(-56, -372, 112, 128, 16, '#DDF1FD') + line('M-34 -288L2 -346M-6 -274L18 -314', 6, WHITE) + box(-58, -206, 116, 160, 12, '#93DAD3', 4) + dot(72, -196, 10, YELLOW) + '</g>' +
        '<g class="door-swing">' + shape('M-90 -408L-144 -434V28L-90 0Z', TEAL) + shape('M-100 -368L-133 -380V-258L-100 -254Z', '#DDF1FD', 4) + shape('M-100 -208L-133 -210V-30L-100 -46Z', '#93DAD3', 4) + dot(-138, -234, 8, YELLOW, 4) + '</g>';
    },
    cubbies: function () { // coats and bags
      function hook(x) { return dot(x, -330, 6, YELLOW, 3.6); }
      return shadow(0, 0, 150) + box(-146, -392, 292, 392, 16, PEACH) + box(-126, -372, 122, 236, 8, '#FFEBD3', 4) + box(4, -372, 122, 236, 8, '#FFEBD3', 4) + box(-126, -118, 122, 98, 8, '#C99C86', 4) + box(4, -118, 122, 98, 8, '#C99C86', 4) +
        hook(-65) + hook(65) +
        // coat
        shape('M-84 -306Q-65 -330 -46 -306L-30 -286L-24 -206H-42L-44 -162H-86L-88 -206H-106L-100 -286Z', YELLOW) + line('M-65 -306V-164M-88 -206L-86 -254M-42 -206L-44 -254', 3.6) + dot(-57, -270, 3, INK, 0) + dot(-57, -240, 3, INK, 0) +
        // school bag
        line('M50 -300Q65 -346 80 -300', 6) + box(24, -304, 82, 114, 24, BLUE) + box(36, -246, 58, 44, 10, SKY, 4) + line('M46 -274H84', 4) +
        // boots
        shape('M-108 -26V-68H-86V-44Q-70 -42 -70 -26ZM-62 -26V-68H-40V-44Q-24 -42 -24 -26Z', CORAL, 4);
    },
    stool: function () { return shadow(0, 0, 62) + shape('M-42 -66L-54 0H-36L-26 -66ZM42 -66L54 0H36L26 -66Z', WOOD_DARK) + box(-64, -86, 128, 26, 13, WOOD); },

    // ---- things people use
    basket: function (o) { // o.apples = how many are inside
      var spots = [[0, -124], [-22, -102], [22, -102], [-38, -78], [38, -78], [0, -80]].slice(6 - (o.apples || 0));
      if (o.apples && o.apples < 4) spots = [[-26, -78], [26, -78], [0, -96]].slice(0, o.apples);
      return many(spots, function (s) { return apple(s[0], s[1], 0.95); }) +
        shape('M-68 -62H68L54 -8Q52 0 44 0H-44Q-52 0 -54 -8Z', '#E9BC86') + line('M-60 -34H60M-34 -58L-30 -4M0 -58V-4M34 -58L30 -4', 3.4, BROWN) + shape('M-68 -62H68L54 -8Q52 0 44 0H-44Q-52 0 -54 -8Z', 'none') + box(-76, -74, 152, 22, 11, WOOD);
    },
    pizzaPart: function (o) { return at(0, -58, 0, slices(48, o.parts || 2, [0])); },
    appleBag: function () { return bag(0.95) + apple(62, -18, 0.8); },
    notebook: function () { return shape('M-74 0L-60 -36Q-28 -44 0 -32Q28 -44 60 -36L74 0Q34 -9 0 3Q-34 -9 -74 0Z', WHITE) + line('M0 -32V2', 3.4) + line('M-49 -25Q-32 -28 -15 -24M-54 -13Q-34 -17 -14 -12M16 -24Q32 -28 49 -25', 3) + at(38, -10, 0, dot(0, 0, 4, RED, 0) + dot(-12, 0, 4, RED, 0)); },
    blocks: function () { return box(-46, -42, 42, 42, 6, SKY) + box(4, -42, 42, 42, 6, YELLOW) + box(-21, -84, 42, 42, 6, PINK) + dot(-25, -21, 6, WHITE, 0) + dot(25, -21, 6, WHITE, 0) + dot(0, -63, 6, WHITE, 0); },
    pencilPot: function () { return at(-10, -50, -10, box(-6, -40, 12, 60, 2, YELLOW, 4)) + at(4, -50, 4, box(-6, -48, 12, 68, 2, CORAL, 4)) + at(15, -50, 16, box(-6, -36, 12, 56, 2, BLUE, 4)) + shape('M-28 -52H28L24 0H-24Z', PLUM); },
    redMarker: function () { return markerPen('#E85D5D'); },
    emptyMarkerBox: function () { return shape('M-54 -40L-66 -62H-26L-20 -40ZM54 -40L66 -62H26L20 -40Z', '#F8D9B0') + box(-54, -42, 108, 42, 8, PEACH) + many([-26, 0, 26], function (x) { return '<rect x="' + (x - 7) + '" y="-32" width="14" height="22" rx="5" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="4 5"/>'; }); },
    seeds: function () { return shape('M-32 0L-30 -76H30L32 0Z', MINT) + box(-30, -84, 60, 18, 4, YELLOW, 4) + at(0, -34, 0, line('M0 18V-4', 4) + shape('M0 -2C-4 -16 -18 -16 -20 -14C-18 -2 -8 2 0 -2ZM0 -2C4 -16 18 -16 20 -14C18 -2 8 2 0 -2Z', GREEN, 3.4)); },
    growing: function (o) { // the plant in the classroom: seed, sprout, bigger, flower
      var stage = o.stage || 0;
      return stage === 0 ? shape('M-26 -54Q0 -70 26 -54Z', BROWN) + ITEMS.emptyPot() : stage === 1 ? ITEMS.sprout() : stage === 2 ? line('M0 -46V-104', 5) + many([[-1, -70], [1, -84], [-1, -100], [1, -104]], function (l) { return shape('M0 ' + l[1] + 'C' + l[0] * 6 + ' ' + (l[1] - 22) + ' ' + l[0] * 30 + ' ' + (l[1] - 24) + ' ' + l[0] * 36 + ' ' + (l[1] - 18) + 'C' + l[0] * 32 + ' ' + l[1] + ' ' + l[0] * 14 + ' ' + (l[1] + 6) + ' 0 ' + l[1] + 'Z', GREEN, 4); }) + ITEMS.emptyPot() : ITEMS.flowerPot();
    },
    emptyPot: function () { return shape('M-36 -50H36L28 0H-28Z', ORANGE) + box(-42, -58, 84, 18, 8, ORANGE); },
    lightPlant: function () { return line('M0 -46V-116', 9) + line('M0 -46V-116', 4, GREEN) + many([[-1, -66], [1, -80], [-1, -98], [1, -112]], function (l) { return shape('M0 ' + l[1] + 'C' + l[0] * 6 + ' ' + (l[1] - 22) + ' ' + l[0] * 30 + ' ' + (l[1] - 24) + ' ' + l[0] * 36 + ' ' + (l[1] - 18) + 'C' + l[0] * 32 + ' ' + l[1] + ' ' + l[0] * 14 + ' ' + (l[1] + 6) + ' 0 ' + l[1] + 'Z', GREEN); }) + ITEMS.emptyPot(); },
    darkPlant: function () { var d = 'M0 -46C-14 -100 6 -186 42 -176'; return line(d, 9) + line(d, 4, '#E9E3A0') + many([[-5, -96, -1], [4, -138, 1], [42, -176, 1]], function (l) { return shape('M' + l[0] + ' ' + l[1] + 'q' + l[2] * 6 + ' -14 ' + l[2] * 22 + ' -10q' + -l[2] * 6 + ' 12 ' + -l[2] * 22 + ' 10Z', '#E9E3A0'); }) + ITEMS.emptyPot(); },
    sprout: function () { return line('M0 -46V-78', 5) + shape('M0 -76C-6 -98 -28 -100 -34 -96C-32 -78 -14 -70 0 -76ZM0 -76C6 -98 28 -100 34 -96C32 -78 14 -70 0 -76Z', GREEN) + shape('M-36 -50H36L28 0H-28Z', ORANGE) + box(-42, -58, 84, 18, 8, ORANGE) ; },
    wateringCan: function () { return line('M36 -58C76 -66 76 -14 38 -16', 15) + line('M36 -58C76 -66 76 -14 38 -16', 6.5, SKY) + shape('M-36 -22L-78 -64L-88 -56L-40 -6Z', SKY) + at(-84, -62, -45, box(-17, -8, 34, 14, 6, YELLOW, 4)) + shape('M-40 -70H40V-10Q40 0 30 0H-30Q-40 0 -40 -10Z', SKY); },
    sideTable: function () { return shadow(0, 0, 112) + box(-92, -120, 20, 120, 8, WOOD_DARK) + box(72, -120, 20, 120, 8, WOOD_DARK) + box(-112, -140, 224, 30, 14, WOOD); },

    // ---- more props. Small ones fit on a table, on the floor or in a hand.
    apple: function () { return apple(0, -26, 1.3); },
    orange: function () { return dot(0, -28, 28, ORANGE) + shape('M0 -54C4 -68 20 -70 24 -66C20 -54 10 -50 0 -54Z', GREEN, 3.6) + line('M-15 -32Q-14 -42 -5 -45', 4, WHITE); },
    cookies: function () { function c(x, y) { return dot(x, y, 20, '#E3B27C', 4) + dot(x - 7, y - 5, 3, BROWN, 0) + dot(x + 6, y - 2, 3, BROWN, 0) + dot(x - 1, y + 8, 3, BROWN, 0); } return c(-26, -24) + c(26, -24) + c(0, -42) + shape('M-66 -16H66Q54 0 34 0H-34Q-54 0 -66 -16Z', SKY); },
    pizza: function () { return dot(0, -52, 52, '#E3B27C') + dot(0, -52, 41, YELLOW, 4) + line('M0 -93V-11M-36 -73L36 -31M36 -73L-36 -31', 3.6) + many([[-13, -76], [22, -66], [-26, -50], [13, -28], [-12, -28], [27, -44]], function (p) { return dot(p[0], p[1], 6, RED, 3); }); },
    waterBottle: function () { return box(-20, -72, 40, 72, 12, SKY) + box(-13, -92, 26, 22, 6, BLUE) + box(-20, -48, 40, 22, 2, WHITE, 3.6); },
    lunchBox: function () { return line('M-20 -56V-72H20V-56', 7) + box(-46, -58, 92, 58, 13, MINT) + line('M-46 -34H46', 4) + box(-10, -42, 20, 16, 5, YELLOW, 3.6); },
    blueMarker: function () { return markerPen(BLUE); }, greenMarker: function () { return markerPen(GREEN); }, yellowMarker: function () { return markerPen(YELLOW); },
    crayons: function () { return at(-24, -40, -6, crayon(RED)) + at(-8, -42, 0, crayon(YELLOW)) + at(8, -42, 0, crayon(GREEN)) + at(24, -40, 6, crayon(BLUE)) + shape('M-40 -44H40V0H-40Z', PLUM) + line('M-22 -22H22', 4, WHITE); },
    paper: function () { return at(0, 0, 3, box(-34, -84, 68, 84, 5, PAPER) + line('M-20 -62H20M-20 -46H20M-20 -30H6', 3.4, '#B6A9C9')); },
    drawing: function () { return at(0, 0, -3, box(-42, -72, 84, 72, 5, PAPER) + dot(20, -52, 9, YELLOW, 3.4) + shape('M-26 -12V-34L-10 -48L6 -34V-12Z', CORAL, 3.6) + line('M-34 -10H32', 4, GREEN)); },
    paperPlane: function () { return shape('M-56 -28L52 -62L6 -2L-8 -22Z', WHITE) + line('M52 -62L-8 -22L-12 -2L6 -10', 4); },
    storyBook: function () { return box(-36, -90, 72, 90, 7, CORAL) + line('M-23 -90V0', 4) + at(8, -48, 0, shape(STAR, YELLOW, 3.4), 1.3); },
    bookStack: function () { return box(-52, -22, 104, 22, 6, BLUE) + box(-44, -44, 92, 22, 6, YELLOW) + box(-50, -66, 88, 22, 6, CORAL) + line('M-36 -11H-8M-28 -33H0M-34 -55H-6', 3.6, WHITE); },
    puzzle: function () { return shape('M-54 0V-44H-38A11 11 0 1 1 -18 -44H0V-28A11 11 0 1 0 0 -10V0Z', SKY) + shape('M8 0V-10A11 11 0 1 0 8 -30V-44H26A11 11 0 1 1 46 -44H60V0Z', PINK); },
    ball: function () { return dot(0, -34, 34, CORAL) + line('M-32 -44Q0 -24 32 -44M-26 -14Q0 -34 26 -14', 4) + dot(-12, -52, 5, WHITE, 0); },
    toyCar: function () { return shape('M-62 -16V-34Q-62 -42 -52 -43L-36 -46L-22 -66Q-18 -72 -10 -72H18Q26 -72 30 -66L42 -46Q62 -44 62 -30V-16Z', CORAL) + shape('M-24 -46L-12 -62H0V-46ZM10 -46V-62H18L30 -46Z', SKY, 3.6) + dot(-32, -14, 14, PLUM) + dot(34, -14, 14, PLUM) + dot(-32, -14, 4, WHITE, 0) + dot(34, -14, 4, WHITE, 0); },
    teddy: function () { return dot(-24, -92, 12, '#DDB083') + dot(24, -92, 12, '#DDB083') + dot(-30, -34, 12, '#DDB083') + dot(30, -34, 12, '#DDB083') + '<ellipse cx="0" cy="-28" rx="30" ry="28" fill="#DDB083" stroke="' + INK + '" stroke-width="4.5"/>' + dot(0, -74, 31, '#DDB083') + '<ellipse cx="0" cy="-64" rx="14" ry="11" fill="' + CREAM + '"/>' + dot(-12, -78, 4, INK, 0) + dot(12, -78, 4, INK, 0) + dot(0, -69, 4, INK, 0) + line('M-6 -62Q0 -57 6 -62', 3) + dot(-20, -6, 11, CREAM) + dot(20, -6, 11, CREAM); },
    puppet: function () { return shape('M-30 0L-24 -46Q-46 -46 -46 -58Q-40 -66 -20 -60H20Q40 -66 46 -58Q46 -46 24 -46L30 0Z', PLUM) + dot(0, -78, 25, YELLOW) + dot(-8, -81, 3.6, INK, 0) + dot(8, -81, 3.6, INK, 0) + line('M-7 -70Q0 -64 7 -70', 3.4) + shape('M-20 -92L-14 -112L0 -100L14 -112L20 -92Z', CORAL, 4); },
    drum: function () { return at(-24, -70, -50, box(-3, -32, 6, 46, 3, WOOD, 3.4)) + at(24, -70, 50, box(-3, -32, 6, 46, 3, WOOD, 3.4)) + shape('M-44 -50V-10Q-44 0 0 0T44 -10V-50Z', CORAL) + line('M-44 -44L-22 -6L0 -40L22 -6L44 -44', 3.6, WHITE) + '<ellipse cx="0" cy="-52" rx="46" ry="14" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="4.5"/>'; },
    bell: function () { return dot(0, -54, 7, CORAL) + shape('M-40 -12C-40 -36 -24 -48 0 -48C24 -48 40 -36 40 -12Z', YELLOW) + box(-48, -14, 96, 14, 7, PLUM); },
    sandTimer: function () { return shape('M-24 -84H24C24 -60 6 -56 6 -46C6 -36 24 -32 24 -10H-24C-24 -32 -6 -36 -6 -46C-6 -56 -24 -60 -24 -84Z', '#E8F5FE') + flat('M-16 -68H16C12 -58 3 -54 0 -46C-3 -54 -12 -58 -16 -68ZM-18 -12C-16 -24 -8 -26 0 -28C8 -26 16 -24 18 -12Z', '#F6C66B') + box(-34, -96, 68, 14, 6, WOOD) + box(-34, -14, 68, 14, 6, WOOD); },
    turnSpinner: function () { return shape('M-20 0L0 -30L20 0Z', PLUM) + dot(0, -58, 46, YELLOW) + flat('M0 -58V-102A44 44 0 0 1 44 -58ZM0 -58V-14A44 44 0 0 1 -44 -58Z', CORAL) + flat('M0 -58H44A44 44 0 0 1 0 -14Z', SKY) + '<circle cx="0" cy="-58" r="46" fill="none" stroke="' + INK + '" stroke-width="4.5"/>' + at(0, -58, 32, shape('M-6 8L0 -36L6 8Z', WHITE, 4)) + dot(0, -58, 6, INK, 0); },
    nameJar: function () { return at(-10, -60, -12, box(-5, -36, 10, 50, 5, CORAL, 3.6)) + at(4, -60, 4, box(-5, -42, 10, 56, 5, SKY, 3.6)) + at(15, -60, 18, box(-5, -34, 10, 48, 5, YELLOW, 3.6)) + box(-32, -66, 64, 66, 14, '#E8F5FE') + box(-22, -44, 44, 24, 5, PAPER, 3.6) + line('M-12 -32H12', 4); },
    heartCard: function () { return box(-36, -78, 72, 78, 7, PAPER) + at(0, -36, 0, shape('M0 18C-32 -4 -20 -28 0 -13C20 -28 32 -4 0 18Z', CORAL, 4)); },
    gift: function () { return box(-38, -52, 76, 52, 7, SKY) + box(-46, -66, 92, 20, 6, SKY) + box(-9, -66, 18, 66, 2, YELLOW, 4) + shape('M0 -66C-10 -92 -36 -90 -32 -76C-28 -66 -12 -66 0 -66C12 -66 28 -66 32 -76C36 -90 10 -92 0 -66Z', YELLOW, 4); },
    magnifier: function () { return at(26, -26, -45, box(-7, -6, 14, 44, 6, CORAL)) + dot(-4, -56, 30, '#DDF1FD', 7) + line('M-20 -60Q-18 -72 -7 -74', 4.5, WHITE); },
    flowerPot: function () { return line('M0 -44V-86', 5) + line('M0 -56Q18 -56 22 -70', 5, GREEN) + many([0, 60, 120, 180, 240, 300], function (a) { return at(0, -96, a, '<ellipse cx="0" cy="-19" rx="9" ry="12" fill="' + PINK + '" stroke="' + INK + '" stroke-width="3.6"/>'); }) + dot(0, -96, 11, YELLOW, 4) + shape('M-36 -50H36L28 0H-28Z', ORANGE) + box(-42, -58, 84, 18, 8, ORANGE); },
    tissueBox: function () { return shape('M-20 -46C-26 -72 -8 -66 0 -82C6 -68 26 -72 20 -46Z', WHITE) + box(-46, -50, 92, 50, 9, PINK) + line('M-22 -49H22', 5); },
    crown: function () { return shape('M-46 0L-52 -52L-24 -28L0 -64L24 -28L52 -52L46 0Z', YELLOW) + dot(0, -18, 7, CORAL, 3.6) + dot(-26, -15, 5, SKY, 3.4) + dot(26, -15, 5, SKY, 3.4); },
    bowl: function () { return shape('M-56 -42H56C54 -12 34 0 0 0C-34 0 -54 -12 -56 -42Z', TEAL) + line('M-40 -26Q-34 -14 -22 -9', 4, WHITE); },
    glue: function () { return shape('M-10 -70L0 -96L10 -70Z', CORAL) + box(-24, -72, 48, 72, 12, WHITE) + box(-24, -46, 48, 26, 2, CORAL, 4); },
    star: function () { return at(0, -40, 0, shape(STAR, YELLOW, 1.7), 2.7); },

    // ---- props for ages 9 and up
    scale: function () { return line('M0 -14V-96M-58 -88Q0 -104 58 -88M-58 -88L-78 -44M-58 -88L-38 -44M58 -88L38 -44M58 -88L78 -44', 4.5) + shape('M-82 -46H-34Q-38 -28 -58 -28T-82 -46ZM34 -46H82Q78 -28 58 -28T34 -46Z', YELLOW) + dot(0, -100, 8, CORAL) + shape('M-34 0Q-32 -16 0 -16T34 0Z', PLUM); },
    clipboard: function () { return box(-38, -98, 76, 98, 8, WOOD) + box(-28, -84, 56, 74, 3, PAPER, 3.6) + box(-15, -106, 30, 18, 6, PLUM, 4) + many([-66, -46, -26], function (y) { return line('M-20 ' + y + 'L-15 ' + (y + 5) + 'L-7 ' + (y - 6), 3.6, GREEN) + line('M2 ' + y + 'H20', 3.6); }); },
    fractionCircle: function () { return dot(0, -46, 46, PAPER) + flat('M0 -46V-90A44 44 0 1 1 -44 -46Z', PINK) + line('M0 -92V0M-46 -46H46', 4) + '<circle cx="0" cy="-46" r="46" fill="none" stroke="' + INK + '" stroke-width="4.5"/>'; },
    ruler: function () { return at(0, -14, -8, box(-68, -14, 136, 28, 5, YELLOW) + line('M-52 -13V-2M-36 -13V2M-20 -13V-2M-4 -13V2M12 -13V-2M28 -13V2M44 -13V-2', 3.4)); },
    beaker: function () { return shape('M-22 -88H22M-14 -88V-56L-40 -12Q-44 0 -32 0H32Q44 0 40 -12L14 -56V-88', '#E8F5FE') + flat('M-24 -34H24L36 -12Q38 -3 31 -3H-31Q-38 -3 -36 -12Z', TEAL) + dot(-8, -18, 5, WHITE, 0) + dot(9, -26, 4, WHITE, 0); },
    stickyNotes: function () { return at(-26, 0, -5, box(-24, -46, 48, 46, 3, YELLOW, 4) + line('M-13 -30H12M-13 -18H4', 3.4)) + at(28, 0, 6, box(-24, -46, 48, 46, 3, PINK, 4) + line('M-13 -30H12M-13 -18H4', 3.4)); },
    idea: function () { return shape('M-13 -26C-13 -40 -31 -46 -31 -68A31 31 0 0 1 31 -68C31 -46 13 -40 13 -26Z', YELLOW) + line('M-8 -30V-52L0 -46L8 -52V-30', 3.4) + box(-14, -26, 28, 12, 4, WHITE, 4) + box(-10, -14, 20, 14, 5, PLUM, 4); },

    // ---- props for ages 11 and up
    voteBox: function () { return at(6, -76, 8, box(-20, -32, 40, 44, 3, PAPER, 4) + line('M-9 -14L-2 -7L10 -22', 4.5, GREEN)) + box(-54, -76, 108, 76, 9, BLUE) + line('M-28 -75H34', 8) + box(-28, -50, 56, 30, 6, PAPER, 4) + line('M-10 -35L-3 -28L11 -42', 4.5, GREEN); },
    feedbackBox: function () { return at(-4, -70, -8, box(-22, -30, 44, 40, 3, PINK, 4) + line('M-10 -16H10', 3.4)) + box(-50, -70, 100, 70, 9, MINT) + line('M-30 -69H26', 8) + shape('M-24 -46H24V-22H2L-8 -12V-22H-24Z', WHITE, 4) + dot(-10, -34, 2.8, INK, 0) + dot(0, -34, 2.8, INK, 0) + dot(10, -34, 2.8, INK, 0); },
    calculator: function () { return box(-32, -90, 64, 90, 9, PLUM) + box(-22, -80, 44, 20, 4, '#DDF1E2', 3.6) + many([[-15, -46], [0, -46], [15, -46], [-15, -30], [0, -30], [15, -30], [-15, -14], [0, -14]], function (p) { return dot(p[0], p[1], 5, WHITE, 3); }) + dot(15, -14, 5, CORAL, 3); },
    tablet: function () { return at(0, 0, 0, box(-54, -78, 108, 78, 11, INK) + box(-45, -69, 90, 60, 5, SKY, 0) + flat('M-36 -14V-32H-20V-14ZM-12 -14V-48H4V-14ZM12 -14V-60H28V-14Z', WHITE)); },
    microscope: function () { return shape('M-40 0Q-40 -14 -26 -14H34Q42 -14 42 0Z', PLUM) + line('M14 -14C48 -28 42 -78 8 -80', 15) + line('M14 -14C48 -28 42 -78 8 -80', 6.5, PLUM) + box(-34, -34, 44, 10, 4, WHITE, 4) + at(-4, -70, 18, box(-11, -40, 22, 62, 6, SKY) + box(-14, -50, 28, 14, 5, YELLOW, 4) + box(-6, 20, 12, 12, 3, WHITE, 4)); },
    projectBoard: function () { return shadow(0, 0, 118) + shape('M-66 -146L-120 -130V0L-66 -10ZM66 -146L120 -130V0L66 -10Z', PINK) + box(-66, -148, 132, 140, 4, PAPER) + box(-46, -134, 92, 20, 5, YELLOW, 4) + many([[18, BLUE], [38, CORAL], [28, MINT]], function (b, i) { return box(-46 + i * 20, -56 - b[0] + 28, 14, b[0], 2, b[1], 3.4); }) + dot(32, -76, 17, SKY, 3.6) + line('M32 -93V-76L44 -64', 3.4) + line('M20 -44H46M20 -32H38M-108 -98L-80 -104M-108 -76L-80 -82M108 -98L80 -104M108 -76L80 -82', 3.4); },
    trophy: function () { return line('M-26 -84C-58 -84 -50 -48 -20 -50M26 -84C58 -84 50 -48 20 -50', 5) + shape('M-28 -96H28C28 -62 20 -44 0 -40C-20 -44 -28 -62 -28 -96Z', YELLOW) + line('M0 -40V-18', 8) + box(-26, -20, 52, 20, 6, PLUM) + at(0, -72, 0, shape(STAR, WHITE, 3.2), 0.75); },

    // ---- props that stand on the floor
    easel: function () { return shadow(0, 0, 70) + line('M0 -212V-176M-34 -60L-58 0M34 -60L58 0M0 -60V-14', 13) + line('M0 -212V-176M-34 -60L-58 0M34 -60L58 0M0 -60V-14', 4.5, WOOD) + box(-70, -182, 140, 112, 6, PAPER) + box(-78, -74, 156, 16, 7, WOOD); },
    beanbag: function () { return shadow(0, 0, 90) + shape('M-86 -22C-92 -62 -48 -112 -4 -112C44 -112 92 -62 86 -22C82 2 -82 2 -86 -22Z', PLUM) + line('M-4 -112C-24 -84 -30 -58 -26 -30M30 -98C42 -76 46 -56 40 -36', 4); },
    cushion: function () { return shape('M-66 -34Q-70 -44 -58 -42Q0 -52 58 -42Q70 -44 66 -34Q74 -20 66 -6Q70 4 58 0Q0 8 -58 0Q-70 4 -66 -6Q-74 -20 -66 -34Z', CORAL) + dot(0, -20, 5, YELLOW, 3.6); },
    schoolBag: function () { return line('M-14 -112Q0 -138 14 -112', 7) + box(-46, -114, 92, 114, 26, BLUE) + box(-32, -50, 64, 44, 10, SKY, 4) + line('M-22 -78H22', 4.5); },
    bin: function () { return shape('M-36 -78H36L28 0H-28Z', MINT) + box(-44, -90, 88, 18, 8, MINT) + line('M-14 -58L-11 -16M14 -58L11 -16', 4); },
    puddle: function () { return shape('M-78 -10C-84 -26 -52 -30 -36 -26C-20 -38 26 -36 34 -24C60 -30 86 -20 76 -8C66 4 -66 6 -78 -10Z', SKY, 4) + line('M-44 -14Q-28 -20 -12 -16', 4, WHITE); },
    crate: function () { return shape('M-60 -76H60V0H-60Z', WOOD) + line('M-60 -51H60M-60 -25H60M-42 -76V0M42 -76V0', 4) + shape('M-60 -76H60V0H-60Z', 'none'); },
    desk: function () { return shadow(0, 0, 146) + box(-92, -86, 16, 66, 6, WOOD_DARK) + box(76, -86, 16, 66, 6, WOOD_DARK) + shape('M-88 -80V-140C-88 -158 -78 -166 -62 -166H62C78 -166 88 -158 88 -140V-80Z', WOOD_DARK) + box(-122, -78, 22, 78, 8, WOOD) + box(100, -78, 22, 78, 8, WOOD) + box(-116, -88, 232, 24, 8, WOOD_DARK) + box(-138, -108, 276, 28, 14, WOOD); },

    // ---- props for the wall
    starChart: function () { return box(-74, 0, 148, 116, 9, PAPER) + many([26, 58, 90], function (y, r) { return dot(-52, y, 9, [CORAL, SKY, PLUM][r], 3.4) + many([-22, 10, 42].slice(0, 3 - (r % 2)), function (x) { return at(x, y, 0, shape(STAR, YELLOW, 4), 0.75); }); }); },
    turnList: function () { return box(-62, 0, 124, 132, 9, PAPER) + many([26, 53, 80, 107], function (y, r) { return dot(-38, y, 9, [CORAL, SKY, YELLOW, PLUM][r], 3.4) + line('M-20 ' + y + 'H14', 4) + box(28, y - 9, 18, 18, 4, WHITE, 3.4) + (r < 2 ? line('M32 ' + y + 'L36 ' + (y + 5) + 'L44 ' + (y - 7), 4, GREEN) : ''); }); },
    heartPoster: function () { return box(-56, 0, 112, 126, 9, '#FDE8F2') + at(0, 58, 0, shape('M0 18C-32 -4 -20 -28 0 -13C20 -28 32 -4 0 18Z', CORAL, 2.4), 1.8) + line('M-26 106H26', 4); },
    barChart: function () { return box(-80, 0, 160, 118, 9, PAPER) + line('M-58 18V96H60', 4) + box(-44, 56, 20, 38, 3, CORAL, 3.6) + box(-14, 36, 20, 58, 3, YELLOW, 3.6) + box(16, 68, 20, 26, 3, SKY, 3.6); },
    mindMap: function () { return box(-92, 0, 184, 124, 9, PAPER) + line('M0 62L-58 30M0 62L58 30M0 62L-58 96M0 62L58 96', 4) + box(-32, 44, 64, 36, 16, YELLOW, 4) + dot(-60, 30, 15, PINK, 4) + dot(60, 30, 15, SKY, 4) + dot(-60, 96, 15, MINT, 4) + dot(60, 96, 15, PLUM, 4); }
  };

  // ---------------------------------------------------------------
  // The prop box that the AI chooses from.
  //   [ where it can go, from what age, what it is ]
  //   small = on a table, on the floor or in a hand     floor = stands on the floor     wall = hangs on the wall
  // ---------------------------------------------------------------
  var PROPS = {
    apple: ['small', 6, 'one red apple'], orange: ['small', 6, 'one orange'], cookies: ['small', 6, 'three cookies on a plate'], pizza: ['small', 6, 'a round pizza cut in six, good for sharing'],
    basket: ['small', 6, 'an empty basket'], bowl: ['small', 6, 'an empty bowl'], waterBottle: ['small', 6, 'a water bottle'], lunchBox: ['small', 6, 'a lunch box'],
    redMarker: ['small', 6, 'a red marker'], blueMarker: ['small', 6, 'a blue marker'], greenMarker: ['small', 6, 'a green marker'], yellowMarker: ['small', 6, 'a yellow marker'], emptyMarkerBox: ['small', 6, 'a marker box with nothing left in it'],
    crayons: ['small', 6, 'a box of crayons'], pencilPot: ['small', 6, 'a pot of pencils'], glue: ['small', 6, 'a bottle of glue'], paper: ['small', 6, 'a page with writing'], drawing: ['small', 6, 'a drawing a child made'], paperPlane: ['small', 6, 'a paper plane'],
    notebook: ['small', 6, 'an open notebook'], storyBook: ['small', 6, 'a story book'], bookStack: ['small', 6, 'a pile of books'], blocks: ['small', 6, 'three counting blocks'], puzzle: ['small', 6, 'two puzzle pieces that fit together'],
    ball: ['small', 6, 'a ball'], toyCar: ['small', 6, 'a toy car'], teddy: ['small', 6, 'a teddy bear, good for comfort'], puppet: ['small', 6, 'a hand puppet, good for acting something out'], drum: ['small', 6, 'a drum'], bell: ['small', 6, 'a bell to get attention'], crown: ['small', 6, 'a dress-up crown'],
    sandTimer: ['small', 6, 'a sand timer, good for waiting and taking turns'], turnSpinner: ['small', 6, 'a spinner that picks who goes next'], nameJar: ['small', 6, 'a jar of name sticks to pick fairly'],
    heartCard: ['small', 6, 'a kind card'], gift: ['small', 6, 'a small present'], tissueBox: ['small', 6, 'tissues for someone who is sad'], star: ['small', 6, 'a gold star'], magnifier: ['small', 6, 'a magnifying glass'],
    seeds: ['small', 6, 'a packet of seeds'], sprout: ['small', 6, 'a baby plant in a pot'], flowerPot: ['small', 6, 'a flower in a pot'], wateringCan: ['small', 6, 'a watering can'], plant: ['small', 6, 'a green plant in a white pot'],
    scale: ['small', 9, 'a balance scale, good for comparing what is fair'], clipboard: ['small', 9, 'a checklist'], fractionCircle: ['small', 9, 'a circle split in four parts'], ruler: ['small', 9, 'a ruler'], beaker: ['small', 9, 'a science flask'], stickyNotes: ['small', 9, 'sticky notes with ideas'], idea: ['small', 9, 'a light bulb for a new idea'],
    voteBox: ['small', 11, 'a box for secret votes'], feedbackBox: ['small', 11, 'a box where students say what they think'], calculator: ['small', 11, 'a calculator'], tablet: ['small', 11, 'a tablet showing a chart'], microscope: ['small', 11, 'a microscope'], trophy: ['small', 11, 'a trophy'],
    easel: ['floor', 6, 'a drawing stand with blank paper'], beanbag: ['floor', 6, 'a soft beanbag'], cushion: ['floor', 6, 'a floor cushion'], schoolBag: ['floor', 6, 'a school bag'], bin: ['floor', 6, 'a bin'], puddle: ['floor', 6, 'spilled water'], crate: ['floor', 6, 'a wooden crate'], stool: ['floor', 6, 'a stool'], bigPlant: ['floor', 6, 'a big plant'], projectBoard: ['floor', 11, 'a folding project board with charts'],
    clock: ['wall', 6, 'a clock'], starChart: ['wall', 6, 'a chart with stars'], turnList: ['wall', 6, 'a list of whose turn it is'], heartPoster: ['wall', 6, 'a kindness poster'], barChart: ['wall', 9, 'a bar chart'], mindMap: ['wall', 11, 'a mind map']
  };
  // Our own things have a name in two parts (sandTimer), so 'Sand timer' is what the child reads
  function label(id) { var t = NAMED[id] || id.replace(/([A-Z])/g, ' $1').toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); }
  var NAMED = { redMarker: 'red pen', blueMarker: 'blue pen', greenMarker: 'green pen', yellowMarker: 'yellow pen', emptyMarkerBox: 'empty pen box', paper: 'page', idea: 'new idea', scale: 'balance', beaker: 'science flask', projectBoard: 'project board' };
  var TOO_YOUNG = ['teddy', 'toyCar', 'puppet', 'drum', 'crown', 'blocks', 'cookies']; // not for 11 and 12
  // The drawings that every job shares (career-props.js). Our own drawing wins when there are two of the same thing.
  var MORE = root.CareerProps || {};
  Object.keys(MORE).forEach(function (id) {
    if (PROPS[id] || ITEMS[id]) return; // the room keeps its own whiteboard, tables and globe
    var p = MORE[id], big = p[0] === 'floor' ? 1.9 : 1.1;
    PROPS[id] = [p[0], 6, p[2], 'more']; NAMED[id] = p[2];
    if (p[1]) TOO_YOUNG.push(id);
    ITEMS[id] = function () { return '<g transform="scale(' + big + ') translate(-50 -94)" stroke-linejoin="round" stroke-linecap="round">' + p[3] + '</g>'; };
  });


  // ---------------------------------------------------------------
  // DRAWINGS that go on a board. 0,0 is the middle of the board.
  // ---------------------------------------------------------------
  var DRAWINGS = {
    sharing: function () { // two empty baskets and a question mark
      function basket(x) { return at(x, 26, 0, shape('M-34 -14H34L26 16H-26Z', '#E9BC86', 4) + box(-39, -21, 78, 13, 6, WOOD, 4)); }
      return basket(-60) + basket(60) + many([-65, -39, -13, 13, 39, 65], function (x) { return apple(x, -34, 0.5); });
    },
    fractions: function () { return at(-84, -8, 0, slices(58, 2, [0])) + at(84, -8, 0, slices(58, 3, [0])) + words(0, 6, 46, '?'); },
    balance: function () { return line('M-116 -8L116 -8M0 -8V62M-34 64H34', 6) + many([-116, 116], function (x) { return line('M' + (x - 40) + ' 30L' + x + ' -8L' + (x + 40) + ' 30', 3.4) + shape('M' + (x - 48) + ' 30H' + (x + 48) + 'Q' + (x + 40) + ' 46 ' + x + ' 46T' + (x - 48) + ' 30Z', YELLOW, 4); }) + at(-140, 28, 0, bag(0.42)) + many([-108, -88], function (x) { return apple(x, 18, 0.4); }) + apple(-98, 2, 0.4) + many([[86, 18], [106, 18], [126, 18], [146, 18], [96, 2], [116, 2], [136, 2], [116, -14]], function (p) { return apple(p[0], p[1], 0.4); }); },
    sunPlant: function () { // plants need light
      return dot(-128, -40, 30, YELLOW, 4.5) + many([0, 45, 90, 135, 180, 225, 270, 315], function (a) { return at(-128, -40, a, line('M0 -42V-54', 4.5)); }) + line('M-74 -24L-26 -6M-40 -20L-26 -6L-44 2', 5, CORAL) + line('M30 40V-34M30 20Q8 16 2 0M30 4Q52 0 58 -16', 5, GREEN) + flower(30, -46, PINK, 1) + shape('M4 40H56L48 84H12Z', ORANGE, 4.5) + words(122, 12, 38, 'Light') ;
    },
    tooMuch: function () { // the lesson that didn't work: everything at once
      function text(x, y, w) { return line('M' + x + ' ' + y + 'Q' + (x + w / 4) + ' ' + (y - 5) + ' ' + (x + w / 2) + ' ' + y + 'T' + (x + w) + ' ' + y, 3.6, '#8C7FA3'); }
      var left = '', right = '';
      for (var i = 0; i < 8; i++) { left += text(-208, -98 + i * 23, i % 3 === 2 ? 82 : 112); right += text(98, -98 + i * 23, i % 3 === 1 ? 76 : 108); }
      return left + right +
        line('M-62 62H66', 4) + line('M0 62V-22M0 22Q-26 20 -34 0M0 6Q26 4 34 -16M0 62L-20 88M0 62L18 90M0 62V94', 4) + dot(0, -44, 14, YELLOW, 3.6) + many([0, 60, 120, 180, 240, 300], function (a) { return at(0, -44, a, '<ellipse cx="0" cy="-23" rx="8" ry="11" fill="' + PINK + '" stroke="' + INK + '" stroke-width="3.2"/>'); }) + dot(0, -44, 11, YELLOW, 3.4) +
        line('M-90 -60L-34 -46M-90 6L-44 2M88 -78L34 -58M90 24L44 -10M88 72L30 76M-90 74L-28 82', 3.2, CORAL) + line('M-44 -42L-34 -46L-41 -53M-53 -3L-44 2L-52 8M44 -53L34 -58M54 2L44 -10', 3.2, CORAL) +
        line('M-76 -92A15 10 0 1 1 -77 -91', 3.2, BLUE) + line('M58 -98L78 -108M58 -90L80 -98', 3.2, BLUE);
    },
    simple: function () { // the same lesson, explained in a clear way
      function step(x, art) { return at(x, 30, 0, art); }
      function soil() { return shape('M-34 0H34L26 38H-26Z', ORANGE, 4); }
      return step(-140, soil() + '<ellipse cx="0" cy="-16" rx="9" ry="13" fill="' + BROWN + '" stroke="' + INK + '" stroke-width="3.6"/>') +
        step(0, line('M0 0V-26', 4.5) + shape('M0 -24C-4 -42 -22 -42 -26 -39C-24 -24 -10 -18 0 -24ZM0 -24C4 -42 22 -42 26 -39C24 -24 10 -18 0 -24Z', GREEN, 3.8) + soil()) +
        step(140, line('M0 0V-54M0 -14Q-18 -14 -24 -28M0 -22Q18 -22 24 -36', 4.5) + many([0, 60, 120, 180, 240, 300], function (a) { return at(0, -68, a, '<ellipse cx="0" cy="-19" rx="8" ry="11" fill="' + PINK + '" stroke="' + INK + '" stroke-width="3.4"/>'); }) + dot(0, -68, 11, YELLOW, 3.6) + soil()) +
        line('M-92 20H-54M-66 10L-54 20L-66 30M48 20H86M74 10L86 20L74 30', 5, CORAL);
    }
  };

  // ---------------------------------------------------------------
  // WALLS and FLOORS
  // ---------------------------------------------------------------
  function room(wall, stripe, floorY, floor, boards) {
    var out = '<rect width="1200" height="900" fill="' + wall + '"/>', i;
    for (i = 0; i < 10; i++) out += '<rect x="' + (i * 120 + 60) + '" width="60" height="' + floorY + '" fill="' + stripe + '"/>';
    out += '<rect y="' + floorY + '" width="1200" height="' + (900 - floorY) + '" fill="' + floor + '"/>';
    if (boards === 'planks') {
      for (i = 1; i < 6; i++) out += line('M0 ' + (floorY + i * i * 7 + i * 28) + 'H1200', 3, '#F0BE90');
      out += line('M180 ' + (floorY + 6) + 'v26M640 ' + (floorY + 6) + 'v26M960 ' + (floorY + 40) + 'v40M360 ' + (floorY + 40) + 'v40', 3, '#F0BE90');
    } else {
      for (i = -6; i <= 6; i++) out += line('M' + (600 + i * 110) + ' ' + floorY + 'L' + (600 + i * 220) + ' 900', 3.4, boards);
      for (i = 0; i < 4; i++) out += line('M0 ' + (floorY + [46, 108, 184, 274][i]) + 'H1200', 3.4, boards);
    }
    return out + box(-10, floorY - 20, 1220, 24, 0, WHITE, 4.5);
  }

  // ---------------------------------------------------------------
  // PLACES. Things are drawn from top to bottom of the list, so whatever comes later is in front.
  //   things  what is in the room before the story changes anything
  //   people  where someone can be   [x, y, size, how]
  //   spots   where a prop can go    [x, y, size]     A new prop replaces the old one on that spot. 'back' = behind the children.
  //   tap     what the screen reader says. tag = the yellow label [x, y, word]. zoom = the close-up it opens.
  // ---------------------------------------------------------------
  var PLACES = {
    door: {
      title: 'Room 2B', where: 'Outside Room 2B', skills: [],
      room: function () { return room('#F6F0FD', '#F1E9FB', 640, '#E3EEFB', '#CADCF2'); },
      things: [
        { id: 'lamp-1', item: 'lamp', x: 300, y: 20 }, { id: 'lamp-2', item: 'lamp', x: 900, y: 20 },
        { id: 'sign', item: 'roomSign', x: 600, y: 46, size: 1.3 },
        { id: 'door', item: 'door', x: 600, y: 642, size: 1.2, tap: 'Open the door', tag: [600, 420, 'Open'] },
        { id: 'cubbies', item: 'cubbies', x: 1010, y: 656, size: 0.95 },
        { id: 'people' }
      ],
      cast: [{ who: 'teacher', spot: 'teacher', mood: 'happy' }],
      people: { teacher: [300, 790, 1.75] }, names: { teacher: [300, 832] }, spots: {}
    },
    'math-corner': {
      skill: 'patience', bubble: 'Somebody is stuck', title: 'Help Adam Learn', where: 'The quiet math corner',
      skills: ['Empathy', 'Patience', 'Adaptability', 'Problem solving'],
      room: function () { return room('#EFF9F3', '#E7F5ED', 610, '#FCD9B6', 'planks'); },
      things: [
        { id: 'window', item: 'window', x: 200, y: 96 },
        { id: 'board', item: 'whiteboard', x: 590, y: 74, w: 400, h: 250, drawing: 'sharing', tap: 'Share the apples on the board', tag: [742, 88, 'Apples'], zoom: 'sharing' },
        { id: 'shelf', item: 'shelf', x: 1030, y: 622, tap: 'Pick a book', tag: [1072, 462, 'Read'], zoom: 'books' },
        { id: 'globe', item: 'globe', x: 1030, y: 286, tap: 'Spin the globe', tag: [1030, 128, 'Spin'] },
        { id: 'rug', item: 'rug', x: 600, y: 900 },
        { id: 'chair', item: 'chair', x: 330, y: 690 },
        { id: 'people' },
        { id: 'table', item: 'longTable', x: 600, y: 862, w: 1000 },
        { id: 'basket-1', item: 'basket', spot: 'table-3', apples: 4 },
        { id: 'basket-2', item: 'basket', spot: 'table-4', apples: 2 },
        { id: 'notebook', item: 'notebook', spot: 'table-2', size: 1.5 }
      ],
      cast: [{ who: 'kai', spot: 'table-left', mood: 'confused', arms: 'chin' }, { who: 'teacher', spot: 'teacher', mood: 'thinking' }],
      names: { 'table-left': [330, 754], 'table-middle': [606, 754], teacher: [890, 754] },
      people: { 'table-left': [330, 510, 1.2], 'table-middle': [606, 510, 1.2], teacher: [890, 760, 1.85] },
      spots: { table: { 'table-1': [160, 684, 0.84], 'table-2': [330, 690, 0.66], 'table-3': [482, 688, 0.84], 'table-4': [728, 688, 0.84], 'table-5': [1036, 684, 0.84] }, floor: { 'floor-left': [112, 886, 0.86], 'floor-right': [1088, 886, 0.86] }, wall: { 'wall-1': [868, 92, 0.85] } }
    },
    'group-table': {
      skill: 'fairness', bubble: 'That’s not fair', title: 'Everyone Gets a Turn', where: 'The big table where the class works together',
      skills: ['Fairness', 'Inclusion', 'Ethical reasoning', 'Conflict resolution'],
      room: function () { return room('#F6F0FD', '#F1E9FB', 610, '#FCD9B6', 'planks'); },
      things: [
        { id: 'door', item: 'door', x: 150, y: 612, size: 0.98, tap: 'Open or close the door', tag: [150, 300, 'Open'] },
        { id: 'soft-board', item: 'softBoard', x: 610, y: 62, tap: 'Look at what the class made', tag: [828, 72, 'Look'], zoom: 'classWork' },
        { id: 'people' },
        { id: 'table', item: 'longTable', x: 585, y: 872, w: 810 },
        { id: 'poster', item: 'tablePoster', x: 585, y: 698, tap: 'Color the poster together', tag: [585, 822, 'Color'], zoom: 'poster' }
      ],
      cast: [{ who: 'teacher', spot: 'teacher', mood: 'thinking' }, { who: 'kai', spot: 'seat-1', mood: 'cross', arms: 'hold', holds: 'redMarker' }, { who: 'zuri', spot: 'seat-2', mood: 'worried', arms: 'down' }, { who: 'mika', spot: 'seat-3', mood: 'confused', arms: 'chin' }, { who: 'ravi', spot: 'seat-4', mood: 'sad', arms: 'down' }],
      names: { teacher: [1064, 846], 'seat-1': [288, 750], 'seat-2': [486, 750], 'seat-3': [684, 750], 'seat-4': [882, 750] },
      people: { teacher: [1064, 812, 1.2], 'seat-1': [288, 528, 0.88, 'seat'], 'seat-2': [486, 528, 0.88, 'seat'], 'seat-3': [684, 528, 0.88, 'seat'], 'seat-4': [882, 528, 0.88, 'seat'] },
      spots: { table: { 'table-1': [222, 690, 0.72], 'table-2': [388, 690, 0.72], 'table-3': [784, 690, 0.72], 'table-4': [950, 690, 0.72] }, floor: { 'floor-1': [112, 886, 0.86], 'floor-2': [585, 890, 0.7] }, wall: { 'wall-1': [1072, 110, 1] } }
    },
    classroom: {
      skill: 'new way', bubble: 'It didn’t work', title: "A Lesson That Didn't Work", where: 'The classroom',
      skills: ['Creativity', 'Accountability', 'Adaptability', 'Critical thinking'],
      room: function () { return room('#FFF8F0', '#FFF3E6', 560, '#FCD9B6', 'planks'); },
      things: [
        { id: 'window', item: 'window', x: 176, y: 58 },
        { id: 'board', item: 'whiteboard', x: 566, y: 52, w: 430, h: 270, drawing: 'tooMuch', tap: 'Draw on the board', tag: [716, 66, 'Draw'], zoom: 'draw' },
        { id: 'shelf', item: 'shelf', x: 1080, y: 572, size: 0.9, tap: 'Pick a book', tag: [1080, 262, 'Read'], zoom: 'books' },
        { id: 'sprout', item: 'growing', spot: 'sill-1', tap: 'Water the plant', tag: [176, 352, 'Water'], zoom: 'plant' },
        { id: 'watering-can', item: 'wateringCan', spot: 'sill-2', also: 'sprout' },
        { id: 'people' }
      ],
      cast: [{ who: 'teacher', spot: 'teacher', mood: 'worried' }, { who: 'kai', spot: 'desk-1', mood: 'confused' }, { who: 'isla', spot: 'desk-2', mood: 'bored' }, { who: 'mika', spot: 'desk-3', mood: 'worried' }, { who: 'malik', spot: 'desk-4', mood: 'bored' }],
      names: { teacher: [872, 314], 'desk-1': [156, 866], 'desk-2': [452, 866], 'desk-3': [748, 866], 'desk-4': [1044, 866] },
      people: { teacher: [872, 566, 1.2], 'desk-1': [156, 660, 0.93, 'desk'], 'desk-2': [452, 660, 0.93, 'desk'], 'desk-3': [748, 660, 0.93, 'desk'], 'desk-4': [1044, 660, 0.93, 'desk'] },
      spots: { table: { 'sill-1': [106, 298, 0.8], 'sill-2': [246, 298, 0.66] }, desk: { 'desk-1-top': [258, 784, 0.5], 'desk-2-top': [554, 784, 0.5], 'desk-3-top': [850, 784, 0.5], 'desk-4-top': [1146, 784, 0.5] }, floor: { 'floor-1': [304, 586, 0.84, 'back'], 'floor-2': [600, 586, 0.84, 'back'] }, wall: { 'wall-1': [872, 70, 0.9] } }
    }
  };

  // What is different for older children. The rooms stay the same, but the class needs something else from the teacher.
  // The school work itself stays easy, because the child who plays is the teacher and not the pupil.
  var AGES = {
    'math-corner': {
      '9-10': { board: { drawing: 'fractions', tap: 'Show Adam with two pizzas', tag: [742, 88, 'Pizzas'], zoom: 'pizzas' }, 'basket-1': { item: 'pizzaPart', parts: 2 }, 'basket-2': { item: 'pizzaPart', parts: 3 },
        cast: [{ who: 'kai', spot: 'table-left', mood: 'bored', arms: 'chin' }, { who: 'teacher', spot: 'teacher', mood: 'thinking' }] },
      '11-12': { board: { drawing: 'balance', tap: 'Show Adam on the scale', tag: [742, 88, 'Scale'], zoom: 'balance' }, 'basket-1': { item: 'scale' }, 'basket-2': { item: 'appleBag' },
        cast: [{ who: 'kai', spot: 'table-left', mood: 'worried', arms: 'hold' }, { who: 'teacher', spot: 'teacher', mood: 'thinking' }] }
    },
    'group-table': {
      '9-10': { poster: { item: 'coinPot', tap: 'Share out the coins', tag: [585, 822, 'Coins'], zoom: 'split' },
        cast: [{ who: 'teacher', spot: 'teacher', mood: 'thinking' }, { who: 'kai', spot: 'seat-1', mood: 'cross', arms: 'hold' }, { who: 'zuri', spot: 'seat-2', mood: 'cross', arms: 'down' }, { who: 'mika', spot: 'seat-3', mood: 'worried', arms: 'chin' }, { who: 'ravi', spot: 'seat-4', mood: 'thinking', arms: 'down' }] },
      '11-12': { poster: { item: 'coinPot', tap: 'Share out the trip money', tag: [585, 822, 'Coins'], zoom: 'trip' },
        cast: [{ who: 'teacher', spot: 'teacher', mood: 'thinking' }, { who: 'kai', spot: 'seat-1', mood: 'excited', arms: 'raise' }, { who: 'zuri', spot: 'seat-2', mood: 'smile', arms: 'down' }, { who: 'mika', spot: 'seat-3', mood: 'smile', arms: 'chin' }, { who: 'ravi', spot: 'seat-4', mood: 'worried', arms: 'hold' }] }
    },
    classroom: {
      '9-10': { board: { drawing: 'sunPlant' }, sprout: { tap: 'Show the class two plants', tag: [176, 352, 'Plants'], zoom: 'lab' },
        cast: [{ who: 'teacher', spot: 'teacher', mood: 'worried' }, { who: 'kai', spot: 'desk-1', mood: 'confused' }, { who: 'isla', spot: 'desk-2', mood: 'bored' }, { who: 'mika', spot: 'desk-3', mood: 'worried' }, { who: 'malik', spot: 'desk-4', mood: 'bored' }] },
      '11-12': { board: { drawing: 'sunPlant' }, sprout: { item: 'brokenPot', size: 1.1, tap: 'Look around for a new idea', tag: [176, 352, 'Ideas'], zoom: 'ideas' },
        cast: [{ who: 'teacher', spot: 'teacher', mood: 'surprised' }, { who: 'kai', spot: 'desk-1', mood: 'surprised', arms: 'down' }, { who: 'isla', spot: 'desk-2', mood: 'thinking' }, { who: 'mika', spot: 'desk-3', mood: 'worried' }, { who: 'malik', spot: 'desk-4', mood: 'surprised', arms: 'down' }] }
    }
  };

  var FRESH = { 'math-corner': { gone: ['basket-1', 'basket-2'] }, 'group-table': { gone: ['poster'] }, classroom: { gone: ['sprout', 'watering-can'] } };

  // The teacher owl from the Jobs page, with feelings. She stands on the floor here, so the branch is gone.
  // eyes: [look x, look y, size] or 'closed'     wings: how far the left and right wing are lifted
  var TEACHER_MOODS = {
    smile: { eyes: [0, 0, 1] },
    happy: { eyes: 'closed', wings: [40, 40] },
    excited: { eyes: [0, -1, 1.12], beak: true, brows: 'up', wings: [112, 112] },
    proud: { eyes: 'closed', wings: [112, 112] },
    thinking: { eyes: [4, -5, 1], brows: 'uneven', wings: [0, 78] },
    confused: { eyes: [-4, -4, 1], brows: 'uneven', wings: [30, 30] },
    surprised: { eyes: [0, 0, 0.72], beak: true, brows: 'up', wings: [62, 62] },
    worried: { eyes: [0, 3, 1], brows: 'worried' },
    sad: { eyes: [0, 5, 1], brows: 'worried' }
  };
  var TEACHER_BROWS = { up: 'M82 55Q93 45 106 52M134 52Q147 45 158 55', uneven: 'M80 60Q92 54 106 58M134 50Q148 40 160 51', worried: 'M80 62Q93 58 106 49M134 49Q147 58 160 62' };
  function teacherArt(mood) {
    var m = TEACHER_MOODS[mood] || TEACHER_MOODS.smile, art = root.buildCareerOwlSvg ? root.buildCareerOwlSvg({ owl: 'teacher' }) : '';
    function eye(x) {
      if (m.eyes === 'closed') return line('M' + (x - 11) + ' 91Q' + x + ' 76 ' + (x + 11) + ' 91', 4.4);
      var px = x + m.eyes[0], py = 87 + m.eyes[1], r = 9.5 * m.eyes[2];
      return dot(x, 87, 17, WHITE, 3) + dot(px, py, r, INK, 0) + dot(px - r * 0.42, py - r * 0.42, r * 0.4, WHITE, 0) + dot(px + r * 0.42, py + r * 0.42, r * 0.19, WHITE, 0);
    }
    var a = art.indexOf('<circle cx="96" cy="87" r="17"'), b = art.indexOf('<path d="M113 96C116 93');
    if (a > 0 && b > a) art = art.slice(0, a) + eye(96) + eye(144) + (m.beak ? shape('M112 101C111 121 129 121 128 101Z', '#C76B78', 2.8) : '') + art.slice(b);
    if (m.wings) art = art.replace('class="owl-wing owl-wing-left"', 'class="teacher-wing" transform="rotate(' + m.wings[0] + ' 68 136)"').replace('class="owl-wing owl-wing-right"', 'class="teacher-wing" transform="rotate(' + -m.wings[1] + ' 172 136)"');
    if (m.brows) art = art.replace(/<\/svg>\s*$/, line(TEACHER_BROWS[m.brows], 5) + '</svg>');
    return art.replace(/<path d="M26 202C72 194[^>]*>/, '').replace(/class="owl-tool /g, 'display="none" class="owl-tool ');
  }
  function teacher(size, mood) { return '<g transform="scale(' + size + ') translate(-120 -218)">' + teacherArt(mood).replace('<svg ', '<svg x="-4" y="-14" width="248" height="246" overflow="visible" ') + '</g>'; }
  // Only her face, for next to her words
  function teacherFace(mood) { return teacherArt(mood).replace(/viewBox="[^"]*"/, 'viewBox="8 22 224 150"').replace('aria-hidden="true"', 'role="img" aria-label="The teacher"'); }

  // Where the hand is, so a child can hold something
  var HANDS = { raise: [115, 56], wave: [116, 82], hold: [0, 142] };
  function person(p, spot) {
    if (p.who === 'teacher') return teacher(spot[2], p.mood);
    var arms = p.holds && !HANDS[p.arms] ? 'raise' : p.arms, hand = HANDS[arms];
    return (root.KidventureKids ? root.KidventureKids.draw(p.who, { mood: p.mood, arms: arms, place: spot[3] === 'desk' ? 'desk' : 'stand' }) : '') +
      (p.holds && hand ? at(hand[0], hand[1], arms === 'raise' ? 12 : 0, item({ item: p.holds }), 0.85) : '');
  }
  // The same room for one age: PLACES holds the youngest version, AGES says what is different for the older ones
  // fresh = a new story: the same room without the things from the ready story
  function placeFor(id, age, fresh) {
    var place = PLACES[id], more = (AGES[id] || {})[age];
    if (place && fresh) return Object.assign({}, place, { things: place.things.filter(function (t) { return FRESH[id].gone.indexOf(t.id) === -1; }).map(function (t) { return t.id === 'board' ? Object.assign({}, t, { drawing: '', tap: 'Draw on the board', tag: [t.tag[0], t.tag[1], 'Draw'], zoom: 'draw' }) : t; }) });
    if (!place || !more) return place;
    return Object.assign({}, place, { cast: more.cast || place.cast, things: place.things.map(function (t) { return more[t.id] ? Object.assign({}, t, more[t.id]) : t; }) });
  }
  function item(t) { return t.art || (ITEMS[t.item] ? ITEMS[t.item](t) : ''); }
  function thing(id, art, tap, open) {
    return '<g class="scene-thing' + (tap ? ' scene-tap' : '') + (open ? ' is-open' : '') + '" data-thing="' + id + '"' + (tap ? ' data-tap="' + id + '" role="button" tabindex="0" aria-label="' + tap + '"' : '') + '>' + art + '</g>';
  }
  // The yellow label that says what you can do
  function tag(t) {
    var w = t.tag[2].length * 17 + 46;
    return '<g class="scene-tag" data-tap="' + t.id + '" aria-hidden="true"><g transform="translate(' + t.tag[0] + ' ' + t.tag[1] + ')"><g class="scene-tag-size"><g class="scene-tag-bob">' + box(-w / 2, -25, w, 50, 25, '#FFE58F', 4.5) + words(0, 10, 29, t.tag[2]) + '</g></g></g></g>';
  }
  // Someone's name. Plain words, because only things you can tap have a label shape.
  function nameTag(x, y, text, who) {
    return '<g class="scene-name" data-name="' + who + '" aria-hidden="true"><g transform="translate(' + x + ' ' + y + ')"><g class="scene-name-size">' + words(0, 10, 30, text).replace('<text ', '<text stroke="' + PAPER + '" stroke-width="9" stroke-linejoin="round" paint-order="stroke" ') + '</g></g></g>';
  }
  function nameOf(who, names) { return names[who] || (who === 'teacher' ? 'Ms. Hannah' : (root.KidventureKids.list.filter(function (x) { return x.id === who; })[0] || {}).name || ''); }
  function findSpot(place, id) { for (var group in place.spots) if (place.spots[group][id]) return place.spots[group][id]; return null; }

  // ---------------------------------------------------------------
  // CHECK THE PLAN. The AI sends a small plan. Anything it gets wrong is
  // skipped or moved to a free spot, so the scene can never break.
  // { place, people: [{ who, mood, arms, holds, spot }], props: [{ item, spot }], remove: ['notebook'] }
  // ---------------------------------------------------------------
  var MOST_NEW_PROPS = 3; // keeps the room tidy
  function checkPlan(plan, age) {
    plan = plan && typeof plan === 'object' ? plan : {};
    var id = Object.prototype.hasOwnProperty.call(PLACES, plan.place) ? plan.place : 'classroom', place = placeFor(id, age, plan.fresh), used = {}, seen = {}, notes = [];
    function has(box, key) { return typeof key === 'string' && Object.prototype.hasOwnProperty.call(box, key); }
    function list(x) { return Array.isArray(x) ? x.filter(function (y) { return y && typeof y === 'object'; }) : []; }
    function allowed(name) { return has(PROPS, name) && fits(name, age); }
    var kids = root.KidventureKids ? root.KidventureKids.list.map(function (k) { return k.id; }) : [];
    var moods = root.KidventureKids ? root.KidventureKids.moods.map(function (m) { return m.id; }) : [];
    var arms = root.KidventureKids ? root.KidventureKids.arms : [];
    var free = Object.keys(place.people).filter(function (s) { return s !== 'teacher'; });
    var people = list(plan.people).filter(function (p) {
      var ok = (p.who === 'teacher' ? has(place.people, 'teacher') : kids.indexOf(p.who) !== -1) && !seen[p.who];
      if (ok) seen[p.who] = true; else notes.push('person skipped');
      return ok;
    }).map(function (p) {
      var spot = 'teacher';
      if (p.who !== 'teacher') { spot = free.indexOf(p.spot) !== -1 ? p.spot : free[0]; free = free.filter(function (s) { return s !== spot; }); }
      return spot && { who: p.who, spot: spot, mood: moods.indexOf(p.mood) !== -1 ? p.mood : 'smile', arms: arms.indexOf(p.arms) !== -1 ? p.arms : undefined, holds: allowed(p.holds) && PROPS[p.holds][0] === 'small' && place.people[spot][3] !== 'desk' ? p.holds : undefined };
    }).filter(Boolean);
    if (!people.length || (people.length === 1 && people[0].who === 'teacher')) people = (place.cast || []).map(function (c) { return c.who === 'teacher' && people[0] ? people[0] : c; });
    else if (!seen.teacher && place.people.teacher) people.unshift({ who: 'teacher', spot: 'teacher' });

    var props = [];
    list(plan.props).forEach(function (p) {
      if (!(allowed(p.item) || p.art) || props.length >= MOST_NEW_PROPS) { notes.push('prop skipped'); return; }
      var kind = p.art ? 'small' : PROPS[p.item][0], groups = kind === 'small' ? ['table', 'desk', 'floor'] : [kind], options = [];
      groups.forEach(function (g) { options = options.concat(Object.keys(place.spots[g] || {})); });
      var taken = place.things.map(function (t) { return t.spot; });
      var spot = options.indexOf(p.spot) !== -1 && !used[p.spot] ? p.spot : options.filter(function (s) { return !used[s] && taken.indexOf(s) === -1; })[0];
      if (!spot) { notes.push('no room for a prop'); return; }
      used[spot] = true;
      props.push({ id: 'new-' + (props.length + 1), item: p.item, art: p.art, spot: spot });
    });
    return { place: id, people: people, props: props, remove: Array.isArray(plan.remove) ? plan.remove : [], notes: notes };
  }
  // One gallery for every job, but medicine never turns up in a classroom
  var NOT_AT_SCHOOL = ['injection', 'medicineBottle', 'syrupAndSpoon', 'pillBox', 'dripStand', 'medicineFridge', 'medicineShelf', 'xRay'];
  function fits(name, age) { return NOT_AT_SCHOOL.indexOf(name) === -1 && PROPS[name][1] <= oldest(age) && (age !== '11-12' || TOO_YOUNG.indexOf(name) === -1); }
  function oldest(age) { return age === '6-8' ? 8 : age === '9-10' ? 10 : age ? 12 : 12; }

  function svg(placeId, options) {
    var o = options || {}, place = placeFor(placeId, o.age, o.fresh);
    if (!place) return '';
    var plan = o.plan || { people: place.cast || [], props: [], remove: [] }, changes = o.changes || {}, used = o.used || {}, taken = {}, tags = '';
    plan.props.forEach(function (p) { taken[p.spot] = true; });
    function put(first) {
      var t = Object.assign({}, first, (changes.things || {})[first.id], { age: o.age }), spot = t.spot ? findSpot(place, t.spot) : [t.x, t.y, 1];
      if (t.tag && t.tap !== '') tags += tag(t.id === 'door' && o.open ? Object.assign({}, t, { tag: [t.tag[0], t.tag[1], 'Close'] }) : t); // the label stays: everything can be used again
      var art = thing(t.id, at(spot[0], spot[1], 0, item(t), (t.size || 1) * spot[2]), t.tap, t.id === 'door' && o.open);
      return t.also ? art.replace('data-thing=', 'data-tap="' + t.also + '" style="cursor:pointer" data-thing=') : art;
    }
    function props(back) { return many(plan.props.filter(function (p) { return (findSpot(place, p.spot)[3] === 'back') === back; }), put); }
    function gone(id) { var t = place.things.filter(function (x) { return x.id === id; })[0]; return !t || plan.remove.indexOf(id) !== -1 || (t.spot && taken[t.spot]); }
    var art = many(place.things, function (t) {
      if (t.id === 'people') {
        var cast = o.people === false ? [] : plan.people, sitting = {}, out = props(true);
        cast.forEach(function (p) { sitting[p.spot] = true; });
        for (var s in place.people) {
          var spot = place.people[s];
          if (spot[3] === 'seat') out += thing(s, at(spot[0], 700, 0, ITEMS.chair(), 0.88)); // chairs behind the table
          if (s === 'table-middle' && sitting[s]) out += thing(s, at(606, 690, 0, ITEMS.chair())); // a second child in the math corner
          if (spot[3] === 'desk' && !sitting[s]) out += thing(s, at(spot[0], spot[1] + 236 * spot[2], 0, ITEMS.desk(), spot[2])); // a desk nobody is using
        }
        return out + many(cast, function (first) { var p = Object.assign({}, first, (changes.people || {})[first.who]), s = place.people[p.spot]; return thing('person-' + p.who, at(s[0], s[1], 0, person(p, s), p.who === 'teacher' ? 1 : s[2])); });
      }
      return gone(t.id) || (t.also && gone(t.also)) ? '' : put(t);
    }) + props(false);
    return '<svg class="kidventure-scene" viewBox="0 0 1200 900" role="group" aria-label="' + place.where + '" xmlns="http://www.w3.org/2000/svg">' + place.room() + art +
      (o.names && o.people !== false ? many(plan.people, function (p) { var n = (place.names || {})[p.spot]; return n ? nameTag(n[0], n[1], nameOf(p.who, o.names), p.who) : ''; }) : '') + tags + '</svg>';
  }

  // ---------------------------------------------------------------
  // CLOSE-UPS. What you see after tapping something with a label.
  // Each one gets: picture (the svg), say(words, mood) for the teacher, and room (what to change when you go back).
  // ---------------------------------------------------------------
  function backdrop(wall, stripe) { var out = '<rect width="1200" height="900" fill="' + wall + '"/>'; for (var i = 0; i < 10; i++) out += '<rect x="' + (i * 120 + 60) + '" width="60" height="900" fill="' + stripe + '"/>'; return out; }
  function flower(x, y, color, size) { return at(x, y, 0, many([0, 60, 120, 180, 240, 300], function (a) { return at(0, 0, a, '<ellipse cx="0" cy="-19" rx="9" ry="12" fill="' + color + '" stroke="' + INK + '" stroke-width="3.6"/>'); }) + dot(0, 0, 11, YELLOW, 4), size); }
  function cloud(x, y, size) { return at(x, y, 0, shape('M-46 22A20 20 0 0 1 -34 -14A30 30 0 0 1 20 -20A24 24 0 0 1 46 22Z', WHITE), size); }
  function rocket(x, y, turn, size) { return at(x, y, turn, shape('M-10 34Q0 62 10 34Z', YELLOW) + shape('M-16 12L-32 38L-12 34ZM16 12L32 38L12 34Z', CORAL) + shape('M0 -52C20 -32 22 8 13 36H-13C-22 8 -20 -32 0 -52Z', WHITE) + shape('M0 -52C10 -42 15 -32 17 -20H-17C-15 -32 -10 -42 0 -52Z', CORAL) + dot(0, 2, 9, SKY, 4), size); }

  // what the class has made. The picture is 200 wide and 140 high, with 0,0 in the middle.
  var CLASS_WORK = [
    { by: 'Zuri', what: 'Zuri made a rocket.', paper: '#DCD5F5', art: function () { return at(-66, -38, 0, shape(STAR, YELLOW, 4), 0.7) + at(70, 34, 0, shape(STAR, YELLOW, 4), 0.6) + dot(62, -36, 15, PINK, 4) + rocket(0, 4, 18, 1.05); } },
    { by: 'Isla', what: 'Isla painted her garden.', paper: '#DDF1FD', art: function () { return flat('M-100 70V34Q-40 18 10 34T100 30V70Z', MINT) + line('M-52 40V6M4 38V-12M58 38V4', 5, GREEN) + flower(-52, -8, PINK, 0.95) + flower(4, -26, CORAL, 1.05) + flower(58, -10, PLUM, 0.95); } },
    { by: 'Noor', what: 'Noor cut out a fish.', paper: '#CBEBFF', art: function () { return shape('M34 0L68 -26V26Z', ORANGE) + '<ellipse cx="-4" cy="0" rx="50" ry="32" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="4.5"/>' + line('M-14 -26Q4 0 -14 26M12 -26Q28 0 12 26', 4) + dot(-34, -7, 5, INK, 0) + dot(-74, -26, 7, WHITE, 3.4) + dot(-64, -48, 4.5, WHITE, 3); } },
    { by: 'Bao', what: 'Bao built a robot.', paper: '#FFF3DC', art: function () { return line('M0 -52V-40', 4.5) + dot(0, -56, 6, CORAL, 4) + box(-28, -42, 56, 40, 10, SKY) + dot(-11, -22, 6, INK, 0) + dot(11, -22, 6, INK, 0) + box(-34, 4, 68, 44, 9, PLUM) + line('M-34 18H-54V34M34 18H54V34', 7) + box(-14, 16, 28, 16, 4, YELLOW, 4) + line('M-16 48V60M16 48V60', 8); } },
    { by: 'Ravi', what: 'Ravi drew a castle.', paper: '#FDE8F2', art: function () { return shape('M-62 56V-20H-46V-8H-30V-20H-14V56Z M14 56V-20H30V-8H46V-20H62V56Z', PEACH) + box(-26, 4, 52, 52, 4, CREAM) + shape('M-11 56V34A11 11 0 0 1 11 34V56Z', BROWN, 4) + line('M0 4V-44', 4.5) + shape('M0 -44L28 -35L0 -26Z', CORAL, 4); } },
    { by: 'Anya', what: 'Anya painted a rainbow.', paper: '#E7F5ED', art: function () { return line('M-62 42A62 62 0 0 1 62 42', 14, CORAL) + line('M-49 42A49 49 0 0 1 49 42', 13, YELLOW) + line('M-36 42A36 36 0 0 1 36 42', 13, MINT) + line('M-23 42A23 23 0 0 1 23 42', 13, BLUE) + cloud(-58, 40, 0.6) + cloud(58, 40, 0.6); } }
  ];
  function card(work, x, y, turn, size) { return at(x, y, turn, box(-112, -82, 224, 164, 8, PAPER) + box(-100, -70, 200, 140, 4, work.paper, 0) + work.art() + box(-100, -70, 200, 140, 4, 'none', 3.4) + dot(0, -80, 9, CORAL, 4), size); }

  // THREE BOOKS for every age. Two pages at a time: [words, paper colour, picture].
  // ask: the left page is a question and the right page stays covered until the child taps it.
  function sock(x, y, turn, a, b, size) { return at(x, y, turn, shape('M-13 -30H13V6Q14 14 24 16Q38 18 36 28Q34 36 22 35H2Q-13 34 -13 18Z', a, 4) + line('M-11 -10H11M-11 2H11', 5, b) + line('M-13 -30H13', 6), size); }
  function face(who, mood, x, y, size) { return at(x, y, 0, root.KidventureKids.draw(who, { mood: mood, place: 'face', mark: false }), size || 0.42); }
  function moon(x, y) { return shape('M' + x + ' ' + (y - 16) + 'A17 17 0 1 0 ' + (x + 16) + ' ' + (y + 6) + 'A14 14 0 0 1 ' + x + ' ' + (y - 16) + 'Z', YELLOW, 3.6); }
  function bird(x, y, size) { return at(x, y, 0, shape('M20 -2L40 -14L36 10Z', BLUE, 4) + shape('M-26 4C-28 -20 -12 -32 4 -28C24 -24 30 -4 24 10C18 26 -20 28 -26 4Z', SKY, 4) + shape('M-2 0Q12 -8 20 2Q12 18 0 12Z', BLUE, 3.6) + shape('M-26 -8L-42 -4L-26 2Z', ORANGE, 3.6) + dot(-11, -10, 4, INK, 0) + line('M-4 24V34M8 24V34', 3.6), size); }
  function nest(x, y, size) { return at(x, y, 0, shape('M-62 -6H62Q54 34 0 34T-62 -6Z', WOOD_DARK, 4) + line('M-46 8L-20 2M-10 14L22 6M20 22L46 6M-30 22L-8 26', 4, CORAL) + line('M-26 10L0 6M4 24L30 16M-48 -2L-30 -2M34 0L52 -2', 4, BLUE), size); }
  function octopus() { return shape('M-34 6C-44 -52 44 -52 34 6C52 14 62 40 48 44C42 32 34 30 28 28C32 46 22 56 14 52C16 40 8 32 0 32C-8 32 -16 40 -14 52C-22 56 -32 46 -28 28C-34 30 -42 32 -48 44C-62 40 -52 14 -34 6Z', PINK) + dot(-13, -10, 6, INK, 0) + dot(13, -10, 6, INK, 0) + line('M-8 6Q0 13 8 6', 3.6); }
  function heart(x, y, size) { return at(x, y, 0, shape('M0 18C-26 2 -24 -18 -10 -18C-4 -18 0 -14 0 -9C0 -14 4 -18 10 -18C24 -18 26 2 0 18Z', RED, 4), size); }
  function fish(x, y, size) { return at(x, y, 0, shape('M22 0L46 -18V18Z', CORAL, 4) + shape('M-34 0C-22 -26 14 -26 28 0C14 26 -22 26 -34 0Z', ORANGE, 4) + dot(-17, -5, 4, INK, 0) + line('M0 -10Q8 0 0 10', 3.4), size); }
  function snail() { return shape('M-66 40Q-76 14 -60 8Q-44 6 -42 24H50Q64 26 66 40Z', PEACH) + line('M-62 8L-68 -10M-54 8L-50 -10', 4) + dot(-68, -12, 4, INK, 0) + dot(-50, -12, 4, INK, 0) + dot(12, -6, 34, PLUM) + line('M12 -6m-20 0a20 20 0 1 1 20 20a12 12 0 1 1 -10 -20', 4); }
  function bat(x, y, size) { return at(x, y, 0, shape('M-12 -4C-34 -34 -62 -26 -74 -4Q-60 -8 -54 6Q-42 -4 -36 12Q-24 2 -14 16ZM12 -4C34 -34 62 -26 74 -4Q60 -8 54 6Q42 -4 36 12Q24 2 14 16Z', PLUM, 4) + shape('M-18 6C-18 -12 -16 -18 -14 -32L-4 -20H4L14 -32C16 -18 18 -12 18 6C18 28 -18 28 -18 6Z', PLUM, 4) + dot(-7, -5, 5, WHITE, 3) + dot(7, -5, 5, WHITE, 3) + dot(-7, -5, 2.2, INK, 0) + dot(7, -5, 2.2, INK, 0) + line('M-5 9Q0 13 5 9', 3.2), size); }
  function ask(who) { return function () { return face(who, 'thinking', -22, 6, 0.46) + words(66, 22, 74, '?'); }; }
  var NIGHT = PLUM;
  var BOOKS = [
    { name: ['The Sock', 'Thief'], color: MINT, end: 'Ravi was angry until he found out why. It’s good to ask first.', cover: function () { return sock(-34, -6, -6, CORAL, YELLOW, 1.3) + sock(26, -6, 6, BLUE, WHITE, 1.3); }, pages: [
      ['Ravi’s socks kept going missing.', SKY, function () { return line('M-96 -40Q0 -24 96 -40', 4) + sock(-56, 0, 0, CORAL, YELLOW, 1) + sock(6, 6, 0, PLUM, WHITE, 1) + '<path d="M50 -30V36" fill="none" stroke="' + INK + '" stroke-width="3.6" stroke-dasharray="2 9" stroke-linecap="round"/>' + words(66, 14, 34, '?'); }],
      ['“Someone is stealing them!” he said.', CORAL, function () { return face('ravi', 'cross', 0, 10, 0.52); }],
      ['He stayed up all night to catch the thief.', NIGHT, function () { return moon(66, -34) + dot(24, -50, 3, YELLOW, 0) + dot(90, -58, 3, YELLOW, 0) + face('ravi', 'cross', -40, 20, 0.36) + shape('M2 68C-8 40 16 26 30 34C34 10 72 10 76 34C92 34 100 54 94 68Z', GREEN) + dot(44, 48, 8, WHITE, 3.6) + dot(66, 48, 8, WHITE, 3.6) + dot(42, 48, 3, INK, 0) + dot(64, 48, 3, INK, 0); }],
      ['The thief was a little bird.', NIGHT, function () { return flat('M-100 70V48Q0 34 100 48V70Z', GREEN) + bird(4, 8, 1.35) + sock(-58, 34, -76, PLUM, WHITE, 0.75); }],
      ['Her eggs were cold. She used the socks to keep them warm.', SKY, function () { return line('M-92 52Q0 64 92 46', 10, BROWN) + many([-30, 0, 30], function (x) { return '<ellipse cx="' + x + '" cy="0" rx="17" ry="22" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="4"/>'; }) + sock(-58, 2, -66, CORAL, YELLOW, 0.8) + sock(54, 4, 62, PLUM, WHITE, 0.8) + nest(0, 20, 1.25); }],
      ['Now Ravi knew why. He wasn’t angry anymore.', PINK, function () { return face('ravi', 'smile', 0, 10, 0.52); }],
      ['So he gave her his warmest sock.', YELLOW, function () { return face('ravi', 'happy', -36, 4, 0.48) + sock(54, 4, 8, BLUE, WHITE, 1.2); }],
      ['And soon there were three baby birds.', SKY, function () { return line('M-92 54Q0 66 92 48', 10, BROWN) + many([-34, 0, 34], function (x) { return bird(x, 2, 0.62); }) + nest(0, 26, 1.25) + heart(74, -40, 0.7); }]
    ] },
    { name: ['True or', 'false?'], color: SKY, ask: true, cover: function () { return at(0, 2, 0, octopus(), 1.05); }, pages: [
      ['An octopus has three hearts.', SKY, function () { return at(0, 0, 0, octopus(), 1.15); }], ['True! And its blood is blue.', MINT, function () { return heart(-54, 0, 1.4) + heart(0, 0, 1.4) + heart(54, 0, 1.4); }],
      ['A goldfish forgets things in three seconds.', SKY, function () { return fish(0, 6, 1.5) + dot(-72, -24, 6, WHITE, 3) + dot(-64, -44, 4, WHITE, 3); }], ['False. It can remember for months.', PINK, function () { return fish(-34, 26, 1.05) + dot(12, -4, 5, WHITE, 3.4) + dot(24, -16, 7, WHITE, 3.4) + at(46, -26, 0, cloud(0, 0, 0.85) + at(0, 4, 0, shape(STAR, YELLOW, 3), 0.9)); }],
      ['A snail has thousands of teeth.', MINT, function () { return snail(); }], ['True! They are tiny, and they sit on its tongue.', MINT, function () { return shape('M-62 -34H62Q66 46 0 50Q-66 46 -62 -34Z', RED) + many([0, 1, 2, 3], function (r) { return many([-3, -2, -1, 0, 1, 2, 3].slice(r > 2 ? 2 : r > 1 ? 1 : 0, r > 2 ? 5 : r > 1 ? 6 : 7), function (c) { return shape('M' + (c * 15 - 5) + ' ' + (r * 17 - 24) + 'h10l-5 12Z', WHITE, 2.6); }); }); }],
      ['Bats can’t see.', NIGHT, function () { return moon(66, -36) + bat(-6, 8, 1.05); }], ['False. They see well, and many also find things by sound.', PINK, function () { return bat(-32, 4, 0.72) + line('M34 -14Q42 0 34 14M50 -24Q64 0 50 24M66 -34Q86 0 66 34', 4.5); }]
    ] },
    { name: ['Silly', 'riddles'], color: PLUM, ask: true, riddle: true, cover: function () { return words(0, 46, 130, '?'); }, pages: [
      ['What gets wetter the more it dries?', YELLOW, ask('zuri')], ['A towel.', SKY, function () { return line('M-70 -44H70', 8) + shape('M-44 -44H44V46H-44Z', CORAL) + line('M-42 22H42M-42 32H42', 5, WHITE); }],
      ['What has two hands but can’t clap?', MINT, ask('mika')], ['A clock.', PINK, function () { return at(0, -56, 0, ITEMS.clock({}), 1.28); }],
      ['What has a neck but no head?', PINK, ask('isla')], ['A bottle.', MINT, function () { return at(0, 58, 0, ITEMS.waterBottle({}), 1.22); }],
      ['What goes up but never comes down?', SKY, ask('malik')], ['Your age.', YELLOW, function () { return box(-56, 2, 112, 50, 8, PINK) + shape('M-56 14V10Q-56 -4 -44 -4H44Q56 -4 56 10V14Q42 28 28 14Q14 28 0 14Q-14 28 -28 14Q-42 28 -56 14Z', WHITE, 4) + many([-30, 0, 30], function (x, i) { return box(x - 5, -34, 10, 30, 3, [BLUE, MINT, CORAL][i], 3.6) + shape('M' + x + ' -54C' + (x - 9) + ' -44 ' + (x - 6) + ' -36 ' + x + ' -36C' + (x + 6) + ' -36 ' + (x + 9) + ' -44 ' + x + ' -54Z', ORANGE, 3.2); }); }]
    ] }
  ];

  // Older children see work that older children would make
  var OLDER_WORK = [
    { by: 'Zuri', what: 'Zuri mapped the way to school.', paper: '#E7F5ED', art: function () { return flat('M-100 70V20Q-50 6 -10 30T100 14V70Z', MINT) + flat('M20 -70H100V-20Q60 -8 20 -34Z', SKY) + line('M-80 48Q-40 40 -34 8T14 -4T58 38', 5, INK) .replace('/>', ' stroke-dasharray="3 11"/>') + box(-92, 34, 26, 24, 4, CORAL, 3.6) + shape('M-96 34L-79 20L-62 34Z', YELLOW, 3.6) + shape('M58 40C46 22 46 8 58 8C70 8 70 22 58 40Z', RED, 3.6) + dot(58, 19, 4, WHITE, 0) + line('M-70 -52V-28M-70 -52L-76 -43M-70 -52L-64 -43', 3.6); } },
    { by: 'Isla', what: 'Isla showed how a volcano works.', paper: '#DDF1FD', art: function () { return shape('M-78 62L-20 -26H20L78 62Z', WOOD_DARK) + flat('M-28 60Q0 34 28 60Z', RED) + line('M0 52V-24', 11, RED) + shape('M-20 -26Q-10 -14 0 -26T20 -26L26 -12Q14 0 8 -12Q-4 8 -12 -10Q-22 0 -27 -14Z', CORAL, 3.6) + cloud(4, -48, 0.55) + line('M34 22H84M-14 46L-84 20', 3, INK); } },
    { by: 'Noor', what: 'Noor drew a short comic.', paper: '#FFF3DC', art: function () { return box(-90, -58, 84, 54, 3, SKY, 3.6) + box(6, -58, 84, 54, 3, PINK, 3.6) + box(-90, 6, 180, 54, 3, YELLOW, 3.6) + dot(-60, -24, 11, PEACH, 3.4) + shape('M-42 -48H-14V-32H-30L-38 -24V-32H-42Z', WHITE, 3) + dot(34, -24, 11, PEACH, 3.4) + dot(66, -24, 11, MINT, 3.4) + at(0, 34, 0, shape('M-26 -4L-10 -8L-6 -22L6 -10L24 -18L18 -2L30 10L10 10L0 22L-8 10L-26 14L-18 4Z', CORAL, 3.4)); } },
    { by: 'Bao', what: 'Bao made a bulb light up.', paper: '#FDE8F2', art: function () { return line('M-52 26H-76V-30H-18M18 -30H76V26H34', 4.5) + box(-52, 10, 86, 34, 7, MINT) + box(34, 19, 9, 16, 2, YELLOW, 3.4) + line('M-34 27H-20M4 27H18M11 20V34', 4) + dot(0, -40, 21, YELLOW) + box(-10, -24, 20, 14, 3, WHITE, 3.6) + line('M-34 -56L-28 -52M34 -56L28 -52M0 -70V-66', 4); } },
    { by: 'Ravi', what: 'Ravi measured the rain for five days.', paper: '#EAF4FD', art: function () { return line('M-82 -54V52H86', 4.5) + many([[-58, 34], [-28, 62], [2, 22], [32, 84], [62, 48]], function (b, i) { return box(b[0] - 11, 52 - b[1], 22, b[1], 3, [BLUE, SKY, BLUE, PLUM, SKY][i], 3.6); }); } },
    { by: 'Anya', what: 'Anya designed a bridge.', paper: '#DCD5F5', art: function () { return flat('M-100 70V44Q-50 34 0 44T100 44V70Z', SKY) + line('M-96 22H96', 9) + line('M-40 40V-50M40 40V-50', 8, CORAL) + line('M-96 18Q-60 -4 -40 -48Q0 34 40 -48Q60 -4 96 18', 4) + line('M-20 -8V20M0 4V20M20 -8V20M-62 -2V20M62 -2V20', 3); } }
  ];
  function workFor(age) { return age === '9-10' || age === '11-12' ? OLDER_WORK : CLASS_WORK; }
  function button(attr, label, art) { return '<g ' + attr + ' class="zoom-tap" role="button" tabindex="0" aria-label="' + label + '">' + art + '</g>'; }
  // A yellow button inside a picture
  function pill(x, y, w, text, color) { return box(x - w / 2, y - 36, w, 72, 36, color || '#FFE58F', 5) + words(x, y + 14, 40, text); }
  function near(e, picture) { var p = picture.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(picture.getScreenCTM().inverse()); }

  var CLOSEUPS = {
    // Share six apples between two baskets, on the board. You can also draw.
    sharing: {
      title: 'The board', hello: 'Here is a small one for Adam. Move an apple to show him.',
      art: function () {
        return backdrop('#EFF9F3', '#E7F5ED') + box(40, 34, 1120, 800, 34, MINT) + '<g class="board-page"><rect x="78" y="72" width="1044" height="724" rx="16" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/><g class="board-ink"></g></g>' +
          '<g class="zoom-stuff"></g>' + box(20, 806, 1160, 40, 20, MINT) + pens(300, 772);
      },
      start: function (z) {
        var new_ = z.task && z.task.apples, where = new_ ? Array.from({ length: new_ }, function () { return 0; }) : z.explain ? [1, 1, 1, 1, 2, 2] : [1, 1, 1, 2], X = [0, 360, 840], stuff = z.picture.querySelector('.zoom-stuff'), drag = null;
        function count(n) { return where.filter(function (w) { return w === n; }).length; }
        function spot(i) {
          if (!where[i]) return new_ ? [240 + (i % 4) * 240, 146 + Math.floor(i / 4) * 148] : [250 + i * 140, 210];
          var order = where.slice(0, i).filter(function (w) { return w === where[i]; }).length;
          return [X[where[i]] + (order % 3 - 1) * 74 + (order > 2 ? 18 : 0), 512 - Math.floor(order / 3) * 62];
        }
        function place(n, order) { return [X[n] + (order % 3 - 1) * 74 + (order > 2 ? 18 : 0), 512 - Math.floor(order / 3) * 62]; }
        // Over a basket the apple is already in it, behind the rim. Anywhere else it follows the finger, in front
        function carry(p) {
          var n = p.y > 330 ? (p.x < 600 ? 1 : 2) : 0, into = n && p.y > 400 && Math.abs(p.x - X[n]) < 200, dx = p.x - drag.from.x, dy = p.y - drag.from.y, own = spot(drag.i);
          if (into && n !== where[drag.i]) { var s = place(n, count(n)); dx = s[0] - own[0]; dy = s[1] - own[1]; } else if (into) dx = dy = 0;
          stuff.insertBefore(drag.g, into ? stuff.querySelector('[data-basket]') : null); drag.g.setAttribute('transform', 'translate(' + dx + ' ' + dy + ')');
        }
        function basket(n) { return '<g class="front" data-basket="' + n + '">' + at(X[n], 690, 0, ITEMS.basket({}) + box(-19, -44, 38, 36, 9, PAPER, 3) + words(0, -16, 28, count(n)), 2) + '</g>'; }
        function paint(focus) {
          stuff.innerHTML = many(where, function (w, i) { var s = spot(i); return button('data-apple="' + i + '"', 'Apple ' + (i + 1) + (w ? ', in basket ' + w : ''), '<g transform="translate(' + s + ')">' + (new_ && !w ? '<rect x="-76" y="-74" width="152" height="148" fill="transparent"/>' : '') + apple(0, 0, 1.75) + '</g>'); }) + basket(1) + basket(2);
          if (focus !== undefined) stuff.querySelector('[data-apple="' + focus + '"]').focus({ preventScroll: true });
        }
        function put(i, place, focus) {
          where[i] = place; paint(focus ? i : undefined);
          var left = count(0), a = count(1), b = count(2);
          if (new_) { // the teacher makes a puzzle for Adam, so the baskets must not be the same
            z.done(!left && a !== b && 'done', '', 'Made a new puzzle for Adam: ' + a + ' apples in one basket and ' + b + ' in the other.');
            z.say(left ? (left === 1 ? 'One more apple to go.' : left + ' more apples to go.') : a === b ? 'Four and four are the same already. Then Adam has nothing to fix. Move one!' : a + ' and ' + b + '. That’s not the same, so Adam can fix it.', left || a === b ? 'smile' : 'happy'); return;
          }
          if (left) z.say(left === 1 ? 'One more apple to go.' : left + ' more apples to go.', 'thinking', 'kai');
          else if (a === b) z.say('Two and two. Both are the same!', 'happy', 'kai');
          else z.say('One has ' + Math.max(a, b) + ' and one has ' + Math.min(a, b) + '. Is that the same?', 'confused', 'kai');
          z.done(!left && a === b && 'same', '', 'They used a smaller example, 3 apples and 1 apple, and made it 2 and 2, so Adam could see that both baskets need the same.');
        }
        paint();
        drawing(z.picture);
        z.on('pointerdown', function (e) { var g = e.target.closest('[data-apple]'); if (!g) return; e.preventDefault(); drag = { i: +g.dataset.apple, g: g, from: near(e, z.picture), moved: false }; z.picture.setPointerCapture(e.pointerId); });
        z.on('pointermove', function (e) { if (!drag) return; var p = near(e, z.picture); drag.to = p; if (Math.hypot(p.x - drag.from.x, p.y - drag.from.y) > 14) drag.moved = true; if (drag.moved) carry(p); });
        z.on('pointerup', function () { if (!drag) return; var d = drag; drag = null; put(d.i, d.moved ? (d.to.y > 330 ? (d.to.x < 600 ? 1 : 2) : 0) : (where[d.i] === 1 ? 2 : 1)); });
        z.on('pointercancel', function () { if (drag) { drag = null; paint(); } });
        z.keys(function (g) { if (g.dataset.apple) put(+g.dataset.apple, where[+g.dataset.apple] === 1 ? 2 : 1, true); else pickPen(g); });
      }
    },

    // An empty board to draw on
    draw: {
      title: 'The board', hello: 'Draw something for your class.',
      art: function () { return backdrop('#FFF8F0', '#FFF3E6') + box(40, 34, 1120, 800, 34, MINT) + '<g class="board-page"><rect x="78" y="72" width="1044" height="724" rx="16" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/><g class="board-ink"></g></g>' + box(20, 806, 1160, 40, 20, MINT) + pens(300, 772); },
      start: function (z) { drawing(z.picture); z.keys(pickPen); }
    },

    // Look at what the children made
    classWork: {
      title: 'The soft board', hello: 'Look what the class made. Tap one to see it.',
      art: function (age) {
        return backdrop('#F6F0FD', '#F1E9FB') + box(40, 40, 1120, 820, 34, WOOD_DARK) + box(76, 76, 1048, 748, 14, '#F8E2C4') +
          many(workFor(age), function (w, i) { return button('data-card="' + i + '"', w.what, card(w, 256 + (i % 3) * 344, 268 + Math.floor(i / 3) * 370, [-3, 2, -2, 3, -2, 2][i], 1.32)); }) + '<g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var top = z.picture.querySelector('.zoom-stuff'), last = null;
        function press(g) {
          if (g.dataset.card) { last = g; var w = workFor(z.age)[+g.dataset.card]; top.innerHTML = '<rect width="1200" height="900" fill="' + INK + '" opacity=".45"/>' + button('data-shut="1"', w.what + ' Tap to close', '<g class="card-big">' + card(w, 600, 450, 0, 4) + '</g>'); top.firstChild.setAttribute('data-shut', 1); z.say(w.what, 'happy'); top.querySelector('.zoom-tap').focus({ preventScroll: true }); }
          else { top.innerHTML = ''; z.say('Tap another one.', 'smile'); if (last) last.focus({ preventScroll: true }); }
        }
        z.on('click', function (e) { var g = e.target.closest('[data-card], [data-shut]'); if (g) press(g); });
        z.keys(press);
      }
    },

    // One poster, one red marker, four children. Pick who goes, then colour one part.
    poster: {
      title: 'The poster', hello: 'What if they spoil my house?', who: 'kai', mood: 'worried',
      art: function () {
        function part(id, label, art) { return '<g class="zoom-tap pencil-part" data-colour="' + id + '" role="button" tabindex="0" aria-label="Color the ' + label + '">' + art + '</g>'; }
        var f = function (x, y) { return dot(x, y, 26, RED, 0) + many([0, 72, 144, 216, 288], function (a) { return at(x, y, a, '<ellipse cx="0" cy="-26" rx="15" ry="19" fill="' + RED + '" stroke="' + INK + '" stroke-width="4.5"/>'); }); };
        return backdrop(WOOD, '#E7C195') + at(600, 318, 0, shape('M-540 -286Q-260 -294 0 -286T540 -290L534 268Q260 276 0 268T-536 272Z', PAPER)) +
          flat('M74 580V470Q280 420 480 462T860 456T1126 462V580Z', MINT) + line('M74 470Q280 420 480 462T860 456T1126 462', 5) +
          box(480, 270, 240, 206, 4, CREAM, 5) + box(516, 306, 54, 50, 6, SKY, 5) + box(630, 306, 54, 50, 6, SKY, 5) + line('M600 152V84', 5) + dot(160, 130, 44, YELLOW, 5) + line('M250 540V450M940 540V446', 6, GREEN) + line('M900 250Q960 330 930 400', 4) +
          part('roof', 'roof and the flag', shape('M448 274L600 152L752 274Z', RED, 5) + shape('M600 84L672 106L600 128Z', RED, 5)) + part('door', 'door', box(568, 376, 64, 100, 8, RED, 5)) +
          part('kite', 'kite', shape('M900 90L968 162L900 254L832 162Z', RED, 5)) + part('flowers', 'flowers', f(250, 440) + f(940, 434)) + '<g class="front">' + dot(250, 440, 15, YELLOW, 4.5) + dot(940, 434, 15, YELLOW, 4.5) + '</g><g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var kids = ['kai', 'zuri', 'mika', 'ravi'], turns = { kai: 0, zuri: 0, mika: 0, ravi: 0 }, now = 'kai', first = z.startMoods, stuff = z.picture.querySelector('.zoom-stuff');
        function name(k) { return z.names[k] || (root.KidventureKids.list.filter(function (x) { return x.id === k; })[0] || {}).name; }
        function waiting() { return kids.filter(function (k) { return !turns[k]; }); }
        function paint(focus) {
          var most = Math.max.apply(null, kids.map(function (k) { return turns[k]; }));
          stuff.innerHTML = many(kids, function (k, i) {
            var x = 180 + i * 280, mood = turns[k] ? 'happy' : most > 1 ? 'sad' : first[k];
            return button('data-kid="' + k + '" aria-pressed="' + (now === k) + '"', name(k) + (turns[k] ? ', had a turn' : ', still waiting'), '<circle cx="' + x + '" cy="728" r="110" fill="' + (now === k ? YELLOW : PAPER) + '" stroke="' + INK + '" stroke-width="5"/>' + at(x, 730, 0, root.KidventureKids.draw(k, { mood: mood, place: 'face', mark: false }), 0.77) + words(x, 884, 40, name(k)) + (now === k ? at(x + 106, 822, 14, markerPen('#E85D5D'), 1.6) : ''));
          });
          if (focus) stuff.querySelector('[data-kid="' + focus + '"]').focus({ preventScroll: true });
        }
        function press(g, key) {
          if (g.dataset.kid) { now = g.dataset.kid; paint(key && now); z.say(turns[now] && waiting().length ? name(now) + ' had a turn. Is someone still waiting?' : name(now) + ' has the marker. Tap a part to color.', turns[now] && waiting().length ? 'thinking' : 'smile'); return; }
          if (!g.dataset.colour || g.classList.contains('is-coloured')) return;
          if (!now) { z.say('Who goes first? Tap a child.', 'smile'); return; }
          g.classList.add('is-coloured'); var just = now; turns[now]++; now = null; paint();
          var left = waiting(), done = !z.picture.querySelector('[data-colour]:not(.is-coloured)');
          if (done) z.done(left.length ? 'left' : 'all', left[0], left.length ? left.map(name).join(' and ') + ' did not get a turn with the marker.' : 'Every child colored one part of the poster.', left.length);
          if (!left.length) z.say('Everyone had a turn!', 'excited');
          else if (done) z.say('I didn’t get a turn.', 'sad', left[0]);
          else if (turns[just] > 1) z.say('I’m still waiting.', 'sad', left[0]);
          else z.say('Nice! Who goes next?', 'happy');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },

    // Pick up the can and hold it over the pot
    plant: {
      title: 'The plant', hello: 'Pick up the can. Hold it over the pot.', cards: ['Sprout', 'Leaves', 'Flower'],
      art: function () {
        return '<rect width="1200" height="900" fill="' + PEACH + '"/>' + box(60, 40, 1080, 700, 30, SKY, 6) + flat('M640 250A40 40 0 0 1 664 180A60 60 0 0 1 770 156A50 50 0 0 1 846 206A24 24 0 0 1 846 250Z', WHITE) + dot(210, 170, 58, YELLOW, 0) + flat('M64 736V560Q260 470 470 560T1136 530V736Z', MINT) + flat('M560 736Q760 560 1136 620V736Z', GREEN) + line('M600 44V736M64 330H1136', 26) + line('M600 44V736M64 330H1136', 16, PEACH) + box(60, 40, 1080, 700, 30, 'none', 6) + box(10, 726, 1180, 70, 30, PEACH, 6) +
          '<g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var stage = z.state.plant || 0, home = [880, 730], can = home.slice(), pour = null, drag = null, auto = 0, stuff = z.picture.querySelector('.zoom-stuff');
        stuff.innerHTML = '<g class="cards"></g><g class="pot"></g><g class="drops"></g>' + button('data-can="1"', 'Pick up the can and water the plant', '<g class="can"></g>');
        var pot = stuff.querySelector('.pot'), drops = stuff.querySelector('.drops'), art = stuff.querySelector('.can');
        // the hard words from the board turn into pictures, one by one
        function cards() {
          stuff.querySelector('.cards').innerHTML = many(CLOSEUPS.plant.cards, function (word, i) {
            var x = 640 + i * 188, known = stage > i;
            return box(x - 82, 66, 164, 226, 16, PAPER, 5) + (known ? at(x, 232, 0, ITEMS.growing({ stage: i + 1 }), i === 2 ? 1 : 1.05) + words(x, 278, 40, word) : many([0, 1, 2, 3, 4, 5], function (r) { var y = 104 + r * 32; return line('M' + (x - 56) + ' ' + y + 'q14 -9 28 0t28 0t28 0' + (r % 3 === 2 ? '' : 't28 0'), 4, '#8C7FA3'); }));
          });
        }
        function paint() {
          pot.innerHTML = at(350, 730, 0, ITEMS.growing({ stage: stage }), 2.6);
          art.setAttribute('transform', 'translate(' + can + ') rotate(' + (pour ? -26 : 0) + ')'); if (!art.firstChild) art.innerHTML = at(0, 0, 0, ITEMS.wateringCan(), 2.4);
          drops.innerHTML = pour ? at(can[0] - 262, can[1] - 34, 0, many([[0, 0], [-16, 34], [14, 44], [-4, 78], [12, 100]], function (d) { return '<path class="drop" d="M' + d[0] + ' ' + d[1] + 'v16" stroke="' + BLUE + '" stroke-width="9" stroke-linecap="round"/>'; })) : '';
        }
        function grow() {
          if (stage < 3) stage++;
          z.state.plant = stage; paint(); cards();
          z.say(['', 'Look! That is a sprout.', 'It gets taller. Now it has leaves!', 'And now it is a flower!'][stage], 'happy', ['', 'mika', 'malik', 'isla'][stage]);
          z.room({ things: { sprout: { stage: stage } } });
          if (stage === 3) { stop(); z.done('grown', '', 'They watered the plant. The class watched it grow, and simple pictures took the place of the hard words on the board.'); z.room({ things: { board: { drawing: 'simple' } } }); }
        }
        function stop() { clearInterval(pour); pour = null; paint(); }
        function check() { var over = can[0] > 480 && can[0] < 740 && can[1] < 640 && stage < 3; if (over && !pour) { pour = setInterval(grow, 1000); z.say('That is it. Keep pouring.', 'smile'); } else if (!over && pour) stop(); }
        paint(); cards();
        z.on('pointerdown', function (e) { if (!e.target.closest('[data-can]') || auto) return; e.preventDefault(); var p = near(e, z.picture); drag = { x: p.x - can[0], y: p.y - can[1], start: p }; z.picture.setPointerCapture(e.pointerId); });
        z.on('pointermove', function (e) { if (!drag) return; var p = near(e, z.picture); if (Math.hypot(p.x - drag.start.x, p.y - drag.start.y) > 14) drag.moved = true; can = [Math.min(1080, Math.max(330, p.x - drag.x)), Math.min(730, Math.max(300, p.y - drag.y))]; check(); paint(); });
        function drop() { if (!drag) return; var tap = !drag.moved; drag = null; stop(); can = home.slice(); paint(); if (tap) byItself(); }
        function byItself() { if (auto || stage === 3) return; can = [610, 520]; check(); paint(); auto = setTimeout(function () { auto = 0; stop(); can = home.slice(); paint(); }, 1150); }
        z.on('pointerup', drop); z.on('pointercancel', drop);
        z.keys(byItself);
        z.end(function () { clearInterval(pour); clearTimeout(auto); });
      }
    },

    // AGES 9-10: cut two pizzas so Adam can see that more slices means smaller slices
    pizzas: {
      title: 'The board', hello: 'My guess is 1/3. Cut one pizza into 2 and the other into 3, and show me!', who: 'kai',
      art: function () { return backdrop('#EFF9F3', '#E7F5ED') + box(40, 34, 1120, 800, 34, MINT) + box(78, 72, 1044, 724, 16, PAPER, 5) + '<g class="zoom-stuff"></g>' + box(20, 806, 1160, 40, 20, MINT); },
      start: function (z) {
        var cut = z.demo || [1, 1], stuff = z.picture.querySelector('.zoom-stuff');
        function pizza(n) {
          var x = n ? 860 : 340, c = cut[n], circle = at(x, 320, 0, c === 1 ? dot(0, 0, 219, '#E3B27C') + dot(0, 0, 210, PAPER, 4) + dot(-70, -60, 20, RED, 3) + dot(80, -30, 20, RED, 3) + dot(-20, 90, 20, RED, 3) : slices(210, c, [0]));
          return '<g data-pizza="' + n + '">' + button('data-cut="' + n + '"', (n ? 'Right' : 'Left') + ' pizza, ' + (c === 1 ? 'whole' : c + ' slices') + '. ' + (c === 3 ? 'Start again' : 'Cut it'), circle + '<g class="zoom-do">' + pill(x, 744, 250, c === 3 ? 'New pizza' : 'Cut in ' + (c + 1)) + '</g>') +
            (c > 1 ? words(x - 24, 640, 60, '1') + words(x + 24, 640, 60, c) + line('M' + (x + 8) + ' 592L' + (x - 8) + ' 646', 6) : words(x, 640, 48, 'Whole')) + '</g>';
        }
        function paint(focus) { stuff.innerHTML = pizza(0) + pizza(1); if (focus !== undefined) stuff.querySelector('[data-cut="' + focus + '"]').focus({ preventScroll: true }); }
        function press(g, key) {
          var n = +g.dataset.cut; cut[n] = cut[n] === 3 ? 1 : cut[n] + 1; paint(key ? n : undefined); // 2 and 3 slices are all we need
          var small = Math.min(cut[0], cut[1]), big = Math.max(cut[0], cut[1]);
          z.done(small === 2 && big === 3 && 'saw', '', 'They cut two pizzas, one into 2 and one into 3, and Adam saw that the 1/3 slice is smaller.');
          // every line says what is still missing
          if (big === 1) z.say('Cut one pizza into 2 slices and the other into 3.', 'smile');
          else if (small === 1) z.say('One slice is 1/' + big + '. Now cut the other pizza into ' + (big === 2 ? 3 : 2) + ' slices.', 'smile');
          else if (small === big) z.say(big === 2 ? 'Both have 2 slices. Cut one of them into 3.' : 'Both have 3 slices. Tap New pizza, and cut that one into 2.', 'thinking');
          else { z.say('Oh! The 1/3 slice is smaller. More slices means smaller ones.', 'happy', 'kai'); z.room({ people: { kai: { mood: 'happy', arms: 'cheer' } } }); }
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('[data-cut]'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },

    // AGES 11-12: take the same off both sides, so Adam can see what is in the bag
    balance: {
      title: 'The scale', hello: 'How many apples are in the bag? Drag one apple from each side into the box, so the scale stays level.',
      art: function () {
        return backdrop('#EFF9F3', '#E2F3EA') + box(96, 26, 1008, 560, 30, MINT) + box(126, 56, 948, 500, 14, PAPER, 5) +
          box(-20, 640, 1240, 300, 0, WOOD, 5) + flat('M-20 643H1220V664H-20Z', '#F6DDBB') + line('M60 716H250M160 842H300M930 700H1150M20 790H110', 5, WOOD_DARK) + '<g class="zoom-stuff"></g>';
      },
      start: function (z) {
        // on = bags and apples on the left and on the right, then the apples in the box. held = the place of the apple that was tapped
        var on = [[1, 3], [0, 8], [0, 0]], IN_BAG = 5, stuff = z.picture.querySelector('.zoom-stuff'), held = null, drag = null, SIDE = ['left', 'right'], was = 0, GOLD = '#F7C95C';
        var calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
        function weight(n) { return on[n][0] * IN_BAG + on[n][1]; }
        function lean() { return Math.sign(weight(1) - weight(0)) * 34; }
        function panX(n) { return n ? 900 : 300; }
        function panY(n) { return 440 + (n ? 1 : -1) * lean(); }
        function spot(n, i) {
          if (n === 2) return [422 + (i % 6) * 71, 742 - Math.floor(i / 6) * 40];
          var row = n ? 4 : 3; return [(n ? 784 : 290) + (i % row) * (n ? 77 : 74), panY(n) - 26 - Math.floor(i / row) * 66];
        }
        function apples(n) {
          return many(Array.from({ length: on[n][1] }), function (x, i) {
            var s = spot(n, i), up = held === n && i === on[n][1] - 1;
            return button('data-take="' + n + '1" style="cursor:grab;touch-action:none" aria-pressed="' + up + '"', 'An apple ' + (n === 2 ? 'in the box' : 'on the ' + SIDE[n]), (up ? dot(s[0], s[1] - 16, 48, '#FFE58F', 4) : '') + apple(s[0], s[1] - (up ? 16 : 0), 1.62));
          });
        }
        function cord(d) { return line(d, 11) + line(d, 4, GOLD); }
        // The bowl: the back edge, what lies in it, then the front
        function pan(n) {
          var x = panX(n), y = panY(n);
          return '<g data-pan="' + n + '">' + cord('M' + (x - 182) + ' ' + (y - 6) + 'L' + x + ' ' + (y - 240) + 'L' + (x + 182) + ' ' + (y - 6)) +
            '<ellipse cx="' + x + '" cy="' + y + '" rx="200" ry="20" fill="#E0A93F" stroke="' + INK + '" stroke-width="5"/>' + (on[n][0] ? button('data-take="' + n + '0"', 'The bag', at(x - 106, y + 8, 0, bag(1.4))) : '') + apples(n) +
            '<g data-front="' + n + '" pointer-events="none">' + shape('M' + (x - 200) + ' ' + y + 'C' + (x - 190) + ' ' + (y + 96) + ' ' + (x + 190) + ' ' + (y + 96) + ' ' + (x + 200) + ' ' + y + 'C' + (x + 130) + ' ' + (y + 26) + ' ' + (x - 130) + ' ' + (y + 26) + ' ' + (x - 200) + ' ' + y + 'Z', GOLD, 5) + line('M' + (x - 158) + ' ' + (y + 32) + 'Q' + (x - 110) + ' ' + (y + 54) + ' ' + (x - 40) + ' ' + (y + 58), 7, '#FFE9AE') + '</g></g>';
        }
        // The places that light up while an apple is on its way
        function glow(n) { return '<g data-glow="' + n + '" opacity="0" pointer-events="none">' + (n === 2 ? '<rect x="344" y="662" width="512" height="226" rx="34" fill="#FFE07A"/>' : '<ellipse cx="' + panX(n) + '" cy="' + (panY(n) - 20) + '" rx="228" ry="112" fill="#FFE07A"/>') + '</g>'; }
        function crate(open) {
          var plank = function (y) { return box(366, y, 468, 46, 9, '#E3B27C', 5) + line('M392 ' + (y + 14) + 'H520M640 ' + (y + 31) + 'H800', 4, WOOD_DARK) + dot(384, y + 23, 5, INK, 0) + dot(816, y + 23, 5, INK, 0); };
          return shape('M392 690H808L830 790H370Z', '#A97A52', 5) + flat('M400 696H800L804 716H396Z', '#8E6342') + apples(2) + '<g data-front="2" pointer-events="' + (open ? 'auto' : 'none') + '">' +
            (open ? button('data-put="2"', 'Put it in the box', plank(776) + plank(826) + box(462, 790, 276, 66, 14, '#FFE58F', 5) + words(600, 835, 36, 'Put it here')) : plank(776) + plank(826) + box(526, 794, 148, 58, 12, PAPER, 5) + words(600, 835, 36, 'Box')) + '</g>';
        }
        function stand() {
          return box(576, 214, 48, 402, 16, WOOD_DARK, 5) + line('M590 262V590', 6, '#EBC79C') + box(560, 366, 80, 24, 12, GOLD, 5) + box(556, 560, 88, 34, 14, GOLD, 5) + shape('M470 660Q474 598 600 594Q726 598 730 660Z', WOOD_DARK, 5) + line('M508 634Q528 612 584 610', 6, '#EBC79C') + box(446, 650, 308, 30, 13, BROWN, 5);
        }
        function arrow(d, head) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="3 17" opacity=".75"/>' + line(head, 7); }
        function paint(focus) {
          var tilt = lean(), here = held !== null && held !== 2;
          stuff.setAttribute('data-scale', on.join('|'));
          // career-sounds.js reads the second path of this group: the bar, level when it ends at 880 190
          stuff.innerHTML = line('M452 684H748', 6, WOOD_DARK) + '<path d="M320 ' + (190 - tilt) + 'L880 ' + (190 + tilt) + '" fill="none"/>' + '<g pointer-events="none">' + glow(0) + glow(1) + glow(2) + stand() + '</g>' + pan(0) + pan(1) +
            '<g class="bal-bar" pointer-events="none" style="transform-box:view-box;transform-origin:600px 200px;transform:rotate(' + (Math.atan2(tilt, 300) * 180 / Math.PI).toFixed(2) + 'deg)">' + shape('M296 188Q450 184 540 166Q600 154 660 166Q750 184 904 188Q914 200 904 212Q750 214 660 226Q600 236 540 226Q450 214 296 212Q286 200 296 188Z', WOOD, 5) + line('M330 196Q470 192 548 176', 6, '#F8E2C4') + dot(300, 200, 15, GOLD, 5) + dot(900, 200, 15, GOLD, 5) + '</g>' +
            '<g pointer-events="none">' + box(586, 118, 28, 50, 12, GOLD, 5) + dot(600, 108, 19, CORAL, 5) + dot(600, 198, 27, GOLD, 5) + dot(600, 198, 10, tilt ? CORAL : GREEN, 4) + '</g>' +
            many([0, 1], function (n) { return held !== null && held !== n ? button('data-put="' + n + '"', 'Put it on the ' + SIDE[n], pill(panX(n), panY(n) + 104, 230, 'Put it here')) : ''; }) +
            '<g class="zoom-do">' + crate(here) + (!z.explain && !z.demo && !on[2][1] && held === null ? '<g class="bal-hint" pointer-events="none">' + arrow('M300 560Q306 700 340 724', 'M324 728L346 728L338 706') + arrow('M900 560Q894 700 860 724', 'M876 728L854 728L862 706') + '</g>' : '') +
            button('data-reset="1"', 'Put everything back', pill(1032, 822, 240, 'Start again', PAPER)) + '</g>';
          if (was !== tilt && !calm && stuff.animate) {
            stuff.querySelectorAll('[data-pan]').forEach(function (g, n) { g.animate([{ transform: 'translateY(' + (n ? was - tilt : tilt - was) + 'px)' }, { transform: 'translateY(' + (n ? tilt - was : was - tilt) * 0.16 + 'px)', offset: 0.7 }, { transform: 'none' }], { duration: 480, easing: 'ease-out' }); });
            var deg = function (t) { return 'rotate(' + Math.atan2(t, 300) * 180 / Math.PI + 'deg)'; };
            stuff.querySelector('.bal-bar').animate([{ transform: deg(was) }, { transform: deg(tilt + (tilt - was) * 0.16), offset: 0.7 }, { transform: deg(tilt) }], { duration: 480, easing: 'ease-out' });
          }
          was = tilt;
          if (focus) { var g = stuff.querySelector(focus) || stuff.querySelector('[data-take="01"], [data-take="11"], [data-reset]'); if (g) g.focus({ preventScroll: true }); }
        }
        function some(n) { return n === 1 ? 'one apple' : n + ' apples'; }
        // The owl always says what happened, and what to do next
        function tell(from, to) {
          var more = weight(1) - weight(0), level = !more, solved = level && !on[0][1], start = level && !on[2][1];
          z.done(level && !start && (solved ? 'all' : 'step'), '', solved ? 'They solved the whole puzzle for Adam while he watched.' : 'They showed Adam the first step, taking an apple off both sides, and left the rest for him.');
          if (start) z.say('It’s level, just like at the start. Drag one apple from each side into the box.', 'smile');
          else if (solved) z.say('Oh, so it’s 5. You did that really fast.', 'surprised', 'kai');
          else if (level) z.say('It’s level again! Stop here and let Adam try, or take off more.', 'happy');
          else if (from !== 2 && to !== 2) z.say('Now one side has more and the other has less, so it tips a lot. Put that apple in the box instead.', 'thinking');
          else if (more < 0 && on[0][1] < -more) z.say('The left side is heavier now. Put ' + some(-more) + ' back on the right.', 'thinking');
          else z.say('The ' + SIDE[more > 0 ? 1 : 0] + ' side is heavier now. Drag ' + some(Math.abs(more)) + ' off that side too.', 'thinking');
        }
        function hold(n, key) {
          held = held === n ? null : n; paint(key && (held === null ? '[data-take="' + n + '1"]' : '[data-put]'));
          z.say(held === null ? 'Drag an apple into the box.' : n === 2 ? 'Which side does it go back to? Drag it there, or tap “Put it here”.' : 'Drag it into the box, or tap “Put it here”.', 'smile');
        }
        function put(from, to, key) { held = null; on[from][1]--; on[to][1]++; paint(key && '[data-take="' + (from === 2 ? to : 1 - from) + '1"]'); tell(from, to); }
        function press(g, key) {
          var d = g.dataset;
          if (d.reset) { on = [[1, 3], [0, 8], [0, 0]]; held = null; paint(key && '[data-reset]'); z.say('Back to the start. Drag one apple from each side into the box, so the scale stays level.', 'smile'); z.done(false); return; }
          if (d.put) return put(held, +d.put, key);
          if (d.take[1] === '0') return z.say('The bag stays on. We want to find out how many apples are in it.', 'thinking');
          hold(+d.take[0], key);
        }
        // Where would the apple land? null = nowhere, so it goes back
        function over(p) { return p.y > 600 ? (p.x > 310 && p.x < 890 ? 2 : null) : p.y > 60 && Math.abs(p.x - panX(p.x < 600 ? 0 : 1)) < 260 ? (p.x < 600 ? 0 : 1) : null; }
        // Over a pan or the box the apple is already in it, behind the front edge. Anywhere else it follows the finger
        function carry(p, dx, dy) {
          var to = over(p), into = to === 2 ? p.y > 650 : to !== null && p.y > panY(to) - 150, own = spot(drag.n, drag.i), s = into && to !== drag.n ? spot(to, on[to][1]) : own, front = into && stuff.querySelector('[data-front="' + to + '"]');
          if (front) { front.parentNode.insertBefore(drag.g, front); dx = s[0] - own[0]; dy = s[1] - own[1]; } else stuff.appendChild(drag.g);
          drag.g.setAttribute('transform', 'translate(' + dx + ' ' + dy + ')'); light(to);
        }
        function light(to) { stuff.querySelectorAll('[data-glow]').forEach(function (g) { var n = +g.dataset.glow; g.setAttribute('opacity', n === drag.n ? 0 : n === to ? 1 : 0.45); }); }
        paint();
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
        // Drag an apple: it follows the finger, on top of everything
        z.on('pointerdown', function (e) { var g = e.target.closest('[data-take$="1"]'); if (g && !drag) { e.preventDefault(); drag = { n: +g.dataset.take[0], g: g, from: near(e, z.picture), id: e.pointerId }; } });
        z.on('pointermove', function (e) {
          if (!drag || e.pointerId !== drag.id) return; var p = near(e, z.picture), dx = p.x - drag.from.x, dy = p.y - drag.from.y;
          if (!drag.to && Math.hypot(dx, dy) < 10) return;
          if (!drag.to) {
            drag.i = Array.from(stuff.querySelectorAll('[data-take="' + drag.n + '1"]')).indexOf(drag.g);
            if (held !== null) { held = null; paint(); drag.g = stuff.querySelectorAll('[data-take="' + drag.n + '1"]')[drag.i]; }
            z.picture.setPointerCapture(e.pointerId); drag.g.style.pointerEvents = 'none'; z.picture.style.cursor = 'grabbing'; var h = stuff.querySelector('.bal-hint'); if (h) h.remove();
          }
          drag.to = p; carry(p, dx, dy);
        });
        z.on('pointerup', function (e) {
          if (!drag || e.pointerId !== drag.id) return; var d = drag; drag = null; z.picture.style.cursor = ''; if (!d.to) return;
          var to = over(d.to); if (to !== null && to !== d.n) return put(d.n, to);
          paint(); z.say(to === null ? 'Oops, it went back. Let go of the apple over the box.' : 'Drag it a bit farther, into the box.', 'smile');
        });
        z.on('pointercancel', function () { if (drag) { drag = null; z.picture.style.cursor = ''; paint(); } });
      }
    },

    // AGES 9-10: 12 coins from the lemonade stand. There is more than one fair way, and somebody always has a point.
    split: {
      title: 'The coins', hello: 'Tap a child to give them a coin.',
      art: function () { return backdrop(WOOD, '#E7C195') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var CUPS = { kai: 2, zuri: 6, mika: 2, ravi: 2 };
        coins(z, 12, null, function (k) { return [k === 'kai' ? 'His idea' : '', CUPS[k] + ' cups']; }, function (n) {
          var none = Object.keys(n).filter(function (k) { return !n[k]; })[0], m = n.mika;
          if (none) return ['I helped too. Why do I get nothing?', 'sad', none, 'little'];
          if (n.kai === 3 && n.zuri === 3 && m === 3) return ['The same for everyone? But I sold half the cups.', 'thinking', 'zuri', 'same'];
          if (m !== n.ravi) return ['We sold the same. Why don’t we get the same?', 'confused', m < n.ravi ? 'mika' : 'ravi', 'little'];
          if (n.zuri <= m) return ['I sold the most. Why don’t I get more?', 'sad', 'zuri', 'little'];
          if (n.kai < m) return ['The stand was my idea. Why do I get the least?', 'sad', 'kai', 'little'];
          if (m === 1 && n.kai > 1) return ['Only 1 coin for me? I helped too.', 'sad', 'ravi', 'little'];
          if (n.kai > n.zuri) return ['Adam gets more than me? I sold the most.', 'cross', 'zuri', 'most'];
          if (n.kai === m) return ['It only goes by the cups. But the stand was my idea.', 'worried', 'kai', 'work'];
          return ['Zuri did the most work, and Adam had the idea. I get it.', 'happy', 'ravi', 'fair'];
        });
      }
    },

    // AGES 11-12: everyone needs 5 coins for the trip. The same for everyone means that Ravi stays home.
    trip: {
      title: 'The trip money', hello: 'Only you can see this list. Tap a child to give them a coin.',
      art: function () { return backdrop(WOOD, '#E7C195') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var HAS = { kai: 3, zuri: 4, mika: 4, ravi: 1 };
        coins(z, 8, HAS, function (k) { return ['', 'Has ' + HAS[k]]; }, function (n) {
          var short = ['ravi', 'kai', 'zuri', 'mika'].filter(function (k) { return HAS[k] + n[k] < 5; }), who = short[0], name = who === 'kai' ? 'Adam' : who && who.charAt(0).toUpperCase() + who.slice(1);
          // the owl says it only to the child who plays, because nobody else sees the list
          if (who) return [(n.kai === 2 && n.zuri === 2 && n.mika === 2 ? 'Everyone got 2. But ' : '') + name + ' still needs ' + (5 - HAS[who] - n[who]) + (n.kai === 2 && n.zuri === 2 && n.mika === 2 ? '.' : ' more, so ' + name + ' can’t go.'), 'worried', 'teacher', 'short', who];
          return ['Now everyone has 5 coins. But they didn’t all get the same.', 'thinking', 'teacher', 'all'];
        });
      }
    },

    // AGES 9-10: two plants, one grown by the window and one in a cupboard. The child picks who guesses, then shows them.
    // In the dark a young plant grows long, pale and weak, because it is looking for light.
    lab: {
      title: 'The two plants', hello: 'Which plant grew taller? Tap a question mark to ask.',
      art: function () { return '<rect width="1200" height="900" fill="' + PEACH + '"/><g class="zoom-stuff"></g>'; },
      start: function (z) {
        var kids = ['kai', 'mika', 'isla', 'malik'], guessed = {}, shown = false, stuff = z.picture.querySelector('.zoom-stuff');
        var GUESS = { kai: ['I think they’re both the same. They got the same water.', 'confused'], mika: ['I think the one in the cupboard. Maybe it grew tall to look for light.', 'thinking'], isla: ['The one by the window. Plants need light to grow.', 'smile'], malik: ['Easy. The one by the window.', 'smile'] };
        function name(k) { return z.names[k] || k.charAt(0).toUpperCase() + k.slice(1); }
        function pot(x, y) { return shape('M' + (x - 60) + ' ' + (y - 66) + 'H' + (x + 60) + 'L' + (x + 46) + ' ' + y + 'H' + (x - 46) + 'Z', ORANGE, 5) + box(x - 70, y - 84, 140, 30, 11, ORANGE, 5); }
        function leaf(x, y, side, size, color) { return at(x, y, 0, shape(side > 0 ? 'M0 0C14 -30 44 -34 56 -26C48 -2 24 8 0 0Z' : 'M0 0C-14 -30 -44 -34 -56 -26C-48 -2 -24 8 0 0Z', color, 4.5), size); }
        function byWindow(x, y) { return line('M' + x + ' ' + (y - 80) + 'V' + (y - 236), 14, INK) + line('M' + x + ' ' + (y - 80) + 'V' + (y - 236), 7, GREEN) + many([[-104, 1], [-128, -1], [-164, 1], [-190, -1]], function (l) { return leaf(x, y + l[0], l[1], 1.15, GREEN); }) + leaf(x, y - 232, 1, 0.8, MINT) + leaf(x, y - 232, -1, 0.8, MINT) + pot(x, y); }
        function inDark(x, y) { var d = 'M' + x + ' ' + (y - 80) + 'C' + (x - 26) + ' ' + (y - 210) + ' ' + (x + 10) + ' ' + (y - 390) + ' ' + (x + 92) + ' ' + (y - 356); return line(d, 11, INK) + line(d, 4.5, '#E9E3A0') + leaf(x - 8, y - 190, -1, 0.42, '#E9E3A0') + leaf(x + 12, y - 290, 1, 0.42, '#E9E3A0') + leaf(x + 90, y - 356, 1, 0.5, '#E9E3A0') + pot(x, y); }
        function paint(focus) {
          stuff.innerHTML = many(['By the window: light', 'In a cupboard: no light'], function (title, n) {
            var x = 310 + n * 580;
            return '<g data-plant="' + n + '">' + box(x - 262, 28, 524, 504, 28, ['#FFF3B0', PLUM][n], 5) + words(x, 82, 42, title) +
              (shown ? n ? inDark(x, 512) : byWindow(x, 512) : box(x - 120, 170, 240, 342, 22, CREAM, 5) + words(x, 380, 110, '?')) + '</g>';
          }) + many(kids, function (k, i) {
            var x = 180 + i * 280;
            return button('data-guess="' + k + '" aria-pressed="' + Boolean(guessed[k]) + '"', 'Let ' + name(k) + ' guess', '<circle cx="' + x + '" cy="752" r="86" fill="' + (guessed[k] ? '#A7E8C6' : PAPER) + '" stroke="' + INK + '" stroke-width="5"/>' + at(x, 754, 0, root.KidventureKids.draw(k, { mood: guessed[k] ? GUESS[k][1] : z.startMoods[k], place: 'face', mark: false }), 0.6) + words(x, 882, 40, name(k)) + (guessed[k] || shown ? '' : '<g class="zoom-do">' + dot(x + 70, 692, 28, '#FFE58F', 5) + words(x + 70, 705, 38, '?') + '</g>'));
          }) + (Object.keys(guessed).length && !shown ? button('data-show="1"', 'Show the plants', pill(600, 602, 380, 'Show the plants')) : '');
          if (focus) stuff.querySelector(focus).focus({ preventScroll: true });
        }
        function press(g, key) {
          if (shown) return;
          if (g.dataset.guess) { var k = g.dataset.guess; guessed[k] = true; paint(key && '[data-guess="' + k + '"]'); z.say(GUESS[k][0], GUESS[k][1], k); return; }
          shown = true; paint();
          var quick = guessed.isla || guessed.malik, lost = guessed.kai || guessed.mika;
          if (guessed.mika) z.say('I was right! The one from the cupboard is taller. But why is it so pale?', 'excited', 'mika'); else z.say('Wait, the one from the cupboard is taller? But why does it look so weak?', 'surprised', 'isla');
          z.room({ things: { sprout: { item: 'lightPlant' }, 'watering-can': { item: 'darkPlant' } } }); // the class can still see both plants
          z.done(quick && lost ? 'both' : quick ? 'quick' : 'lost', quick ? 'kai' : 'isla', 'They showed two plants, one from the window (short, green, strong) and one from a dark cupboard (long, pale, weak). Only these children got to guess first: ' + Object.keys(guessed).map(name).join(', ') + '.');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },

    // AGES 11-12: the pot broke. Make a new lesson from two things that are still in the room.
    ideas: {
      title: 'A new lesson', hello: 'What can you still use? Pick two things for your new lesson.',
      art: function () { return backdrop('#FFF8F0', '#FFF3E6') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        // name, picture, then what a child says about it: [who, mood, words]
        var THINGS = [
          ['Broken plant', function () { return at(0, 34, 0, ITEMS.brokenPot(), 1.5); }, ['malik', 'surprised', 'Look, you can see the roots now!']],
          ['Magnifier', function () { return at(0, 44, 0, ITEMS.magnifier({}), 1.25); }, ['kai', 'thinking', 'What are we going to look at?']],
          ['Seeds', function () { return at(0, 48, 0, ITEMS.seeds(), 1.2); }, ['mika', 'happy', 'Can we each plant one and keep it?']],
          ['Pens', function () { return at(-34, 46, -8, ITEMS.redMarker(), 1.4) + at(4, 46, 0, ITEMS.blueMarker(), 1.4) + at(42, 46, 8, ITEMS.greenMarker(), 1.4); }, ['kai', 'smile', 'I could draw what it looked like before.']],
          ['The class', function () { return face('isla', 'happy', -52, 10, 0.44) + face('malik', 'smile', 54, 10, 0.44); }, ['isla', 'excited', 'I’ll be the roots. Malik, you be the sun!']],
          ['A book', function () { return at(0, 40, 0, ITEMS.storyBook({}), 1.3); }, ['isla', 'bored', 'So we just sit and read?']]
        ];
        var PAIRS = { '01': ['malik', 'excited', 'The roots have tiny hairs! I’ve never seen that.'], '03': ['mika', 'happy', 'I can draw the roots. They’re usually hidden.'], '04': ['isla', 'excited', 'We’re the plant now. Adam, you’re the stem.'], '02': ['mika', 'smile', 'That one broke, so we grow some new ones. I like that.'], '05': ['kai', 'smile', 'The book shows the roots, and we have real ones.'], '12': ['malik', 'surprised', 'There’s a tiny line where the plant comes out.'], '13': ['kai', 'smile', 'I’ll draw it big, so everyone can see.'], '14': ['mika', 'smile', 'We can take turns looking.'], '15': ['malik', 'thinking', 'The book is better than looking at nothing.'], '23': ['mika', 'happy', 'I’ll draw what mine will look like in a month.'], '24': ['isla', 'happy', 'First we act it out, then we plant one. Deal.'], '25': ['kai', 'smile', 'The book says how deep to plant them.'], '34': ['isla', 'excited', 'You draw it, we act it, they guess!'], '35': ['isla', 'bored', 'So we copy a picture from a book?'], '45': ['malik', 'smile', 'You read, and we act it out. That could work.'] };
        var picked = pickTwo(z, THINGS, 'Your new lesson', chosen);
        // what kind of lesson it is: planting, acting, looking at the roots, only reading, or drawing
        function kind() { function has(n) { return picked.indexOf(n) !== -1; } return has(2) ? 'grow' : has(4) ? 'act' : has(0) ? 'roots' : has(5) ? 'book' : 'draw'; }
        function chosen() {
          z.done(picked.length === 2 && kind(), '', 'Their new lesson uses two things: ' + picked.map(function (p) { return THINGS[p][0].toLowerCase(); }).join(' and ') + '.');
          if (!picked.length) { z.say('Pick two things to make a new lesson.', 'smile'); return; }
          var r = picked.length === 1 ? THINGS[picked[0]][2] : PAIRS[picked.slice().sort().join('')];
          z.say(r[2], r[1], r[0]);
          if (picked.length === 2) z.room({ people: r[1] === 'bored' ? { isla: { mood: 'bored' }, kai: { mood: 'smile' } } : { kai: { mood: 'happy' }, isla: { mood: 'happy' }, mika: { mood: 'smile' }, malik: { mood: 'happy' } } });
        }
      }
    },

    // THE SECOND ACTIVITY of every ready story. The task in the story file says which one
    // Check Adam's page: is the slice with the ring around it really the bigger one?
    page: {
      title: 'Adam’s page', art: function () { return backdrop(WOOD, '#E7C195') + box(70, 26, 1060, 848, 18, PAPER, 5) + words(600, 100, 46, 'Which slice is bigger?') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var ROWS = [[2, 4, 0], [6, 3, 1], [4, 3, 0], [5, 2, 1]], marks = [], stuff = z.picture.querySelector('.zoom-stuff'); // how many slices left and right, and where Adam's ring is
        function right(i) { var r = ROWS[i]; return r[r[2]] < r[1 - r[2]]; }
        function paint(focus) {
          stuff.innerHTML = many(ROWS, function (r, i) {
            var y = 214 + i * 182;
            return line('M110 ' + (y - 91) + 'H1090', 3, '#D9CFE6') + many([0, 1], function (n) { var x = 250 + n * 330; return (r[2] === n ? '<ellipse cx="' + (x + 26) + '" cy="' + y + '" rx="150" ry="80" fill="none" stroke="' + BLUE + '" stroke-width="8"/>' : '') + at(x - 30, y, 0, slices(56, r[n], [0])) + words(x + 96, y + 16, 46, '1/' + r[n]); }) +
              many([0, 1], function (n) { var x = 840 + n * 160, on = marks[i] === n; return button('data-mark="' + i + n + '" aria-pressed="' + on + '"', (n ? 'Look again' : 'Right') + ', number ' + (i + 1), '<rect x="' + (x - 80) + '" y="' + (y - 90) + '" width="160" height="180" fill="transparent"/>' + dot(x, y, 58, on ? (n ? YELLOW : MINT) : WHITE, 5) + (n ? words(x, y + 22, 62, '?') : line('M' + (x - 24) + ' ' + (y + 2) + 'l17 19l32 -40', 10))); });
          });
          if (focus) stuff.querySelector(focus).focus({ preventScroll: true });
        }
        function press(g, key) {
          var i = +g.dataset.mark.charAt(0), n = +g.dataset.mark.charAt(1), all, bad; marks[i] = n; paint(key && '[data-mark="' + i + n + '"]');
          all = ROWS.every(function (r, k) { return marks[k] !== undefined; }); bad = ROWS.filter(function (r, k) { return marks[k] !== undefined && (marks[k] === 0) !== right(k); }).length;
          z.done(all && !bad && 'done', '', 'Checked Adam’s page and found the one he should look at again.');
          if ((n === 0) !== right(i)) z.say('Look at the two slices again. Is the one in the ring really bigger?', 'thinking');
          else z.say(all && !bad ? 'Now Adam can see what he knows, and what he should look at again.' : n ? 'Yes, 1/4 is smaller than 1/3. Adam should look at that one again.' : 'Yes, that one is bigger.', 'happy');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('[data-mark]'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },
    // A new puzzle for the scale. The other side fills up by itself, so the scale is always level
    puzzle: {
      title: 'A new puzzle', art: function () { return backdrop('#EFF9F3', '#E2F3EA') + box(-20, 560, 1240, 380, 0, WOOD, 5) + flat('M-20 563H1220V584H-20Z', '#F6DDBB') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var n = [5, 3], low = [2, 1], high = [6, 4], stuff = z.picture.querySelector('.zoom-stuff'), NAME = ['In the bag', 'Next to the bag'];
        function pan(x) { return line('M' + (x - 200) + ' 420L' + x + ' 160L' + (x + 200) + ' 420', 6) + shape('M' + (x - 220) + ' 420H' + (x + 220) + 'Q' + (x + 190) + ' 486 ' + x + ' 486T' + (x - 220) + ' 420Z', '#F7C95C', 5); }
        function paint(focus) {
          stuff.innerHTML = box(588, 130, 24, 430, 8, '#F7C95C', 5) + line('M280 160H920', 16) + line('M280 160H920', 7, '#F7C95C') + dot(600, 160, 24, '#F7C95C', 5) + box(480, 536, 240, 34, 14, '#F7C95C', 5) + pan(280) + pan(920) +
            at(186, 420, 0, bag(1.3)) + many(Array.from({ length: n[1] }), function (x, i) { return apple(292 + (i % 2) * 82, 388 - Math.floor(i / 2) * 68, 1.6); }) + many(Array.from({ length: n[0] + n[1] }), function (x, i) { return apple(797 + (i % 4) * 82, 388 - Math.floor(i / 4) * 68, 1.6); }) +
            many([0, 1], function (s) { var x = 300 + s * 600; return box(x - 250, 614, 500, 250, 30, PAPER, 5) + words(x, 676, 42, NAME[s]) + words(x, 796, 84, n[s]) +
              many([-1, 1], function (d) { var off = d < 0 ? n[s] <= low[s] : n[s] >= high[s]; return off ? '<g opacity=".35">' + dot(x + d * 160, 768, 50, WHITE, 5) + words(x + d * 160, 790, 68, d < 0 ? '−' : '+') + '</g>' : button('data-more="' + s + (d < 0 ? '-' : '+') + '"', NAME[s] + (d < 0 ? ': one less' : ': one more'), '<rect x="' + (x + d * 160 - 78) + '" y="692" width="156" height="156" fill="transparent"/>' + dot(x + d * 160, 768, 50, '#FFE58F', 5) + words(x + d * 160, 790, 68, d < 0 ? '−' : '+')); }); });
          if (focus) { var f = stuff.querySelector(focus) || stuff.querySelector('[data-more]'); f.focus({ preventScroll: true }); }
        }
        function press(g, key) {
          var s = +g.dataset.more.charAt(0); n[s] += g.dataset.more.charAt(1) === '-' ? -1 : 1; paint(key && '[data-more="' + g.dataset.more + '"]');
          var same = n[0] === 5 && n[1] === 3; z.done(!same && 'done', '', 'Made a new puzzle for Adam: a bag with ' + n[0] + ' and ' + n[1] + ' more apples, against ' + (n[0] + n[1]) + '.');
          z.say(same ? 'That’s the puzzle he had today. Change a number, so it’s a new one.' : 'A bag and ' + n[1] + (n[1] === 1 ? ' apple' : ' apples') + ', against ' + (n[0] + n[1]) + '. You can still change it.', same ? 'thinking' : 'happy');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('[data-more]'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },
    // Two carry the cups, and two sell. Tap a child to hear what they say
    teams: {
      title: 'Two teams', art: function () { return backdrop('#FFF8F0', '#FFF3E6') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var KIDS = ['kai', 'zuri', 'mika', 'ravi'], team = {}, TEAM = ['Carry', 'Sell'], stuff = z.picture.querySelector('.zoom-stuff');
        var SAYS = { kai: ['smile', 'I like talking to people. I could ask them what they want.'], zuri: ['worried', 'Last time I carried all the cups alone. My arms were so tired.'], mika: ['happy', 'I don’t mind carrying things. I’m strong!'], ravi: ['smile', 'I can help to carry. Then it goes much faster.'] };
        function paint(focus) {
          stuff.innerHTML = many(KIDS, function (k, i) {
            var x = 165 + i * 290, t = team[k];
            return box(x - 134, 60, 268, 780, 30, PAPER, 5) + button('data-hear="' + k + '"', nameOf(k, z.names), dot(x, 210, 104, t === undefined ? CREAM : t ? '#FFF0B8' : '#DDF1FD', 5) + at(x, 214, 0, root.KidventureKids.draw(k, { mood: SAYS[k][0], place: 'face', mark: false }), 0.73) + words(x, 372, 46, nameOf(k, z.names))) +
              many(TEAM, function (w, n) { var y = 482 + n * 190, on = t === n; return button('data-team="' + k + n + '" aria-pressed="' + on + '"', nameOf(k, z.names) + ': ' + w, box(x - 112, y - 66, 224, 156, 28, on ? (n ? YELLOW : SKY) : WHITE, on ? 7 : 4) + (n ? dot(x - 26, y - 14, 22, YELLOW, 4) + dot(x + 4, y - 14, 22, YELLOW, 4) + dot(x + 34, y - 14, 22, YELLOW, 4) : many([-34, 6, 46], function (c) { return shape('M' + (x + c - 24) + ' ' + (y - 38) + 'h36l-6 44h-24Z', CORAL, 4); })) + words(x, y + 66, 38, w)); });
          });
          if (focus) stuff.querySelector(focus).focus({ preventScroll: true });
        }
        function press(g, key) {
          if (g.dataset.hear) { z.say(SAYS[g.dataset.hear][1], SAYS[g.dataset.hear][0], g.dataset.hear); return; }
          var k = g.dataset.team.slice(0, -1), n = +g.dataset.team.slice(-1); team[k] = n; paint(key && '[data-team="' + k + n + '"]');
          var got = Object.keys(team), carry = got.filter(function (x) { return team[x] === 0; }).length, ok = got.length === 4 && carry === 2;
          z.done(ok && 'done', '', 'Made two teams for the lemonade stand. ' + KIDS.map(function (x) { return nameOf(x, z.names) + ': ' + (team[x] ? 'sell' : 'carry'); }).join(', ') + '.');
          z.say(ok ? 'Two carry, and two sell. Nobody has to do it alone.' : got.length < 4 ? 'And the others? Tap a face to hear what they say.' : carry > 2 ? 'Too many carry the cups. We need two who carry and two who sell.' : 'Too many sell. We need two who carry and two who sell.', ok ? 'happy' : got.length < 4 ? 'smile' : 'thinking');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('[data-hear], [data-team]'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },
    // Four letters from home, and the plan for the trip. Three lines need another look
    letters: {
      title: 'The letters', art: function () { return backdrop(WOOD, '#E7C195') + box(40, 24, 1120, 104, 14, '#FFF0B8', 5) + words(600, 92, 46, 'Our trip: Friday, bus at 9:00, snack: nut bars') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var KIDS = ['kai', 'zuri', 'mika', 'ravi'], LINES = ['Phone', 'Food', 'Signed'], stuff = z.picture.querySelector('.zoom-stuff'), found = [];
        var FILLED = { kai: ['555-01', 'Eats everything', 'M. Karim'], zuri: ['555-0127', 'No nuts', 'A. Bello'], mika: ['555-0164', 'No meat', ''], ravi: ['555-0189', 'Eats everything', 'R. Shah'] };
        var WRONG = { kai0: 'Adam’s number is too short. We couldn’t call his family.', zuri1: 'Zuri can’t eat nuts, and our snack is nut bars. We need another snack.', mika2: 'Nobody signed Mika’s letter. Without that, she can’t come.' };
        function text(x, y, size, w, color) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="' + size + '" fill="' + color + '">' + w + '</text>'; }
        function paint(focus) {
          stuff.innerHTML = many(KIDS, function (k, i) {
            var X = 40 + (i % 2) * 570, Y = 146 + Math.floor(i / 2) * 372;
            return box(X, Y, 550, 356, 14, PAPER, 5) + at(X + 74, Y + 150, 0, root.KidventureKids.draw(k, { mood: 'smile', place: 'face', mark: false }), 0.44) + words(X + 74, Y + 250, 42, nameOf(k, z.names)) +
              many(LINES, function (w, n) { var id = k + n, y = Y + 76 + n * 114, hit = found.indexOf(id) !== -1, own = FILLED[k][n]; return button('data-line="' + id + '"', nameOf(k, z.names) + ', ' + w + ': ' + (own || 'empty'), box(X + 146, y - 66, 394, 108, 20, hit ? YELLOW : PAPER, hit ? 5 : 0) + text(X + 162, y - 22, 28, w, '#6B5B80') + line('M' + (X + 162) + ' ' + (y + 26) + 'H' + (X + 524), 3, '#B9AFC9') + text(X + 166, y + 16, 38, own, '#3F63B5')); });
          });
          if (focus) stuff.querySelector(focus).focus({ preventScroll: true });
        }
        function press(g, key) {
          var id = g.dataset.line, why = WRONG[id]; if (why && found.indexOf(id) === -1) found.push(id); paint(key && '[data-line="' + id + '"]');
          z.done(found.length === 3 && 'done', '', 'Checked the letters from home and found a short phone number, a snack that Zuri can’t eat, and a letter that nobody signed.');
          z.say(why ? why + (found.length === 3 ? ' That was the last one.' : '') : 'That one is okay. Look closely at the other lines, and at the plan at the top.', why ? 'happy' : 'smile');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('[data-line]'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },
    // The hard words go next to the plant: tap a word, then tap its place
    labels: {
      title: 'Words for the plant', art: function () {
        return backdrop('#EFF9F3', '#E7F5ED') + box(40, 34, 1120, 832, 34, MINT) + '<rect x="78" y="72" width="1044" height="756" rx="16" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/>' + flat('M80 600H1120V812Q1120 826 1106 826H94Q80 826 80 812Z', '#E3C3A0') + line('M80 600H1120', 5) +
          line('M330 600Q316 660 250 700M330 600Q330 690 318 770M330 600Q350 670 420 710M290 670Q270 720 224 740M370 672Q388 720 440 760', 9, WOOD_DARK) + line('M330 604V290', 18) + line('M330 604V290', 9, GREEN) + shape('M330 500C280 420 200 420 170 440C190 500 260 530 330 500Z', GREEN, 5) + shape('M330 440C380 370 450 366 482 388C466 440 400 470 330 440Z', GREEN, 5) + flower(330, 214, PINK, 3.1) + '<g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var WORDS = ['Flower', 'Leaf', 'Stem', 'Roots'], PLACE = [[214, 408], [388, 476], [548, 338], [710, 432]], ORDER = [2, 0, 3, 1], put = [], held = -1, stuff = z.picture.querySelector('.zoom-stuff');
        function paint(focus) {
          stuff.innerHTML = many(PLACE, function (p, i) { return line('M' + p[1] + ' ' + p[0] + 'H560', 4) + dot(p[1], p[0], 9, INK, 0) + (put[i] ? box(560, p[0] - 40, 210, 80, 24, '#E2F8EC', 5) + words(665, p[0] + 15, 44, WORDS[i]) : button('data-place="' + i + '"', 'Place ' + (i + 1), '<rect x="545" y="' + (p[0] - 76) + '" width="240" height="152" fill="transparent"/><rect x="560" y="' + (p[0] - 40) + '" width="210" height="80" rx="24" fill="' + (held < 0 ? PAPER : '#FFF6D6') + '" stroke="' + INK + '" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>')); }) +
            many(ORDER, function (w, i) { var y = 210 + i * 160; return put[w] ? '' : button('data-word="' + w + '" aria-pressed="' + (held === w) + '"', WORDS[w], box(850, y - 56, 230, 112, 28, held === w ? '#FFE58F' : WHITE, held === w ? 7 : 5) + words(965, y + 17, 48, WORDS[w])); });
          if (focus) { var f = stuff.querySelector(focus) || stuff.querySelector('.zoom-tap'); if (f) f.focus({ preventScroll: true }); }
        }
        function press(g, key) {
          if (g.dataset.word) { held = +g.dataset.word; paint(key && '[data-word="' + held + '"]'); z.say('Where does “' + WORDS[held] + '” go? Tap its place next to the plant.', 'smile'); return; }
          var i = +g.dataset.place;
          if (held < 0) { z.say('First tap a word. Then tap its place.', 'smile'); return; }
          if (held !== i) { z.say(['That’s the top of the plant, with all the colors. Which word fits?', 'That’s flat and green, and it catches the light. Which word fits?', 'That’s long and thin, and it holds the plant up. Which word fits?', 'That’s under the ground. Which word fits?'][i], 'thinking'); return; }
          put[i] = true; held = -1; paint(key && '[data-word]'); var n = put.filter(Boolean).length;
          z.done(n === 4 && 'done', '', 'Put the words flower, leaf, stem and roots next to the right parts of the plant.');
          z.say(n === 4 ? 'All four words are there. Now everyone can see what they mean.' : ['The flower is at the top.', 'The leaf catches the light.', 'The stem holds the plant up.', 'The roots drink the water.'][i] + ' Now the next word.', 'happy');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('[data-word], [data-place]'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },
    // A fair test: only one thing is different between the two plants
    fair: {
      title: 'A fair test', art: function () { return backdrop('#F6F0FD', '#F1E9FB') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var P = [[1, 1], [0, 0]], stuff = z.picture.querySelector('.zoom-stuff'), WORD = [['In the dark', 'In the light'], ['No water', 'Water']]; // light and water of each plant
        function paint(focus) {
          stuff.innerHTML = many(P, function (p, i) {
            var x = 310 + i * 580;
            return box(x - 260, 40, 520, 820, 34, PAPER, 5) + words(x, 104, 46, 'Plant ' + (i + 1)) + box(x - 220, 128, 440, 352, 24, p[0] ? SKY : '#8C7FA3', 5) + (p[0] ? dot(x + 148, 198, 38, YELLOW, 0) : '') + at(x, 468, 0, ITEMS.growing({ stage: 2 }), 1.8) + (p[1] ? at(x - 160, 296, 0, many([[0, 0], [34, 34], [-10, 60]], function (d) { return shape('M' + d[0] + ' ' + d[1] + 'q-18 26 0 32q18 -6 0 -32Z', BLUE, 4); })) : '') +
              many([0, 1], function (n) { var y = 556 + n * 158; return button('data-turn="' + i + n + '"', 'Plant ' + (i + 1) + ': ' + WORD[n][p[n]] + '. Tap to change', box(x - 220, y - 56, 440, 148, 34, p[n] ? (n ? SKY : '#FFE58F') : WHITE, 5) + words(x, y + 34, 48, WORD[n][p[n]])); });
          });
          if (focus) stuff.querySelector(focus).focus({ preventScroll: true });
        }
        function press(g, key) {
          var i = +g.dataset.turn.charAt(0), n = +g.dataset.turn.charAt(1); P[i][n] = 1 - P[i][n]; paint(key && '[data-turn="' + i + n + '"]');
          var light = P[0][0] !== P[1][0], water = P[0][1] !== P[1][1], ok = water && !light;
          z.done(ok && 'done', '', 'Set up a fair test with two plants. Only the water is different.');
          z.say(ok ? 'Only the water is different. Now the class can find out what water does.' : light && water ? 'Two things are different. Then nobody can know which one it was.' : light ? 'Now only the light is different. But this time, we want to test the water.' : 'Both plants get the same now. Then there’s nothing to compare.', ok ? 'happy' : 'thinking');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('[data-turn]'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },
    // Mika's plant gets a new pot. One fixed order, so there is a Things to do bar
    repot: {
      title: 'Mika’s plant', art: function () { return backdrop('#FFF8F0', '#FFF3E6') + box(-20, 640, 1240, 300, 0, WOOD, 5) + flat('M-20 643H1220V664H-20Z', '#F6DDBB') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var step = 0, NEED = ['soil', 'plant', 'soil', 'water'], STEPS = ['Soil', 'Plant', 'More soil', 'Water'], EARTH = '#A9795A', stuff = z.picture.querySelector('.zoom-stuff');
        function green(up) { return line('M0 0Q-14 40 -44 62M0 0V76M0 0Q16 42 44 58', 7, WOOD_DARK) + line('M0 4V-150', 15) + line('M0 4V-150', 7, GREEN) + shape('M0 -50C-34 -96 -82 -92 -100 -78C-86 -40 -42 -26 0 -50Z', GREEN, 5) + shape('M0 -92C34 -138 82 -134 100 -120C86 -82 42 -68 0 -92Z', GREEN, 5) + shape('M0 -146C-26 -176 -22 -208 0 -226C22 -208 26 -176 0 -146Z', GREEN, 5) + (up ? '' : line('M-60 40l-8 14M52 34l10 12', 5, WOOD_DARK)); }
        function paint(focus) {
          var fill = step > 2 ? 500 : 610; // how high the soil is
          stuff.innerHTML = shadow(600, 742, 190) + shape('M440 470H760L720 740H480Z', '#F7D9C4', 5) + (step ? flat(step > 2 ? 'M449 ' + fill + 'H751L717 735H483Z' : 'M464 ' + fill + 'H736L717 735H483Z', step > 3 ? '#8A5F45' : EARTH) : '') + (step > 1 ? at(600, 478, 0, green(true), 1.35) : '') + (step > 2 ? flat('M449 500H751L735 610H465Z', step > 3 ? '#8A5F45' : EARTH) : '') +
            shape('M440 470H760L720 740H480Z', 'none', 5) + box(420, 440, 360, 46, 14, CORAL, 5) + (step > 3 ? many([[-70, 20], [60, 10], [-20, 40]], function (d) { return at(600 + d[0] * 2, 350 + d[1], 0, shape('M0 0q-14 20 0 26q14 -6 0 -26Z', BLUE, 4)); }) : '') +
            button('data-use="soil"', 'Soil', shape('M90 470Q110 440 150 446H250Q292 440 310 470L322 740Q200 760 78 740Z', '#E3C3A0', 5) + box(110, 540, 180, 90, 18, PAPER, 5) + words(200, 602, 48, 'Soil')) +
            (step < 2 ? button('data-use="plant"', 'Mika’s plant', '<rect x="830" y="410" width="320" height="260" fill="transparent"/>' + at(900, 592, 84, green(), 0.92) + words(990, 456, 46, 'Plant')) : '') +
            button('data-use="water"', 'Water', at(1000, 806, 0, ITEMS.wateringCan(), 1.5) + words(1000, 866, 46, 'Water'));
          if (focus) (stuff.querySelector(focus) || stuff.querySelector('.zoom-tap')).focus({ preventScroll: true });
        }
        function press(g, key) {
          var id = g.dataset.use, ok = step < 4 && NEED[step] === id; if (ok) step++; paint(key && '[data-use="' + id + '"]'); z.steps(STEPS, step);
          z.done(step === 4 && 'done', '', 'Planted Mika’s broken plant again, with new soil and water.');
          if (!ok) { z.say(step === 4 ? 'That’s enough. It has everything it needs.' : step === 0 ? 'Not yet. Something else has to be in the pot first.' : 'Not yet. Something else comes first.', step === 4 ? 'smile' : 'thinking'); return; }
          z.say(['', 'Good, a soft bed for the roots. Now the plant can go in.', 'It’s in! Now it needs something that holds it up.', 'Now it stands by itself. But it’s thirsty.', 'Mika’s plant stands again, and it has water.'][step], 'happy');
        }
        paint(); z.steps(STEPS, 0);
        z.on('click', function (e) { var g = e.target.closest('[data-use]'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },

    // NEW STORIES. Three activities that fit any problem. z.task says who and what:
    // pick = two things that can help (items), order = who goes first (kids), share = giving things out (kids, item, total)
    pick: {
      title: 'What can help', art: function () { return backdrop('#FFF8F0', '#FFF3E6') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var things = z.task.items.map(function (id, i) { return [label(id), function () { return fitted[i]; }]; });
        // every thing gets the same size on its card, a pen and an easel too
        var spare = z.picture.querySelector('.zoom-stuff'), fitted = z.task.items.map(function (id) {
          spare.innerHTML = item({ item: id });
          var b = spare.getBBox(), k = Math.min(1.5, 200 / b.width, 142 / b.height);
          return at(-(b.x + b.width / 2) * k, -8 - (b.y + b.height / 2) * k, 0, spare.innerHTML, k);
        });
        var picked = pickTwo(z, things, 'This can help', function () {
          var names = picked.map(function (p) { return things[p][0].toLowerCase(); });
          z.done(picked.length === 2 && 'done', '', 'Picked these two things to help: ' + names.join(' and ') + '.');
          z.say(picked.length === 2 ? 'You picked two. You can still change them.' : picked.length ? 'One more.' : z.task.hello, picked.length === 2 ? 'happy' : 'smile');
        });
      }
    },
    order: {
      title: 'Who goes first', art: function () { return backdrop('#F6F0FD', '#F1E9FB') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var kids = z.task.kids, line_ = [], stuff = z.picture.querySelector('.zoom-stuff'), r = kids.length > 2 ? 122 : 170;
        function name(k) { return nameOf(k, z.names); }
        function paint(focus) {
          stuff.innerHTML = many(kids, function (k, i) {
            var x = 600 + (i - (kids.length - 1) / 2) * (kids.length > 2 ? 280 : 460), n = line_.indexOf(k);
            return button('data-line="' + k + '" aria-pressed="' + (n !== -1) + '"', name(k) + (n === -1 ? '' : ', number ' + (n + 1)), dot(x, 300, r, n === -1 ? PAPER : '#E2F8EC', 5) + at(x, 304, 0, root.KidventureKids.draw(k, { mood: z.task.moods[k] || 'smile', place: 'face', mark: false }), r / 142) + words(x, 300 + r + 66, 48, name(k)) + (n === -1 ? '' : dot(x + r * 0.74, 300 - r * 0.74, 36, GREEN, 4.5) + words(x + r * 0.74, 316 - r * 0.74, 46, n + 1)));
          }) + box(48, 640, 1104, 190, 30, PAPER, 5) + many(kids, function (k, i) {
            var w = 1040 / kids.length, x = 80 + w * (i + 0.5);
            return line_[i] ? box(x - w / 2 + 14, 684, w - 28, 100, 28, '#E2F8EC', 5) + words(x, 750, 42, (i + 1) + '. ' + name(line_[i])) : '<rect x="' + (x - w / 2 + 14) + '" y="684" width="' + (w - 28) + '" height="100" rx="28" fill="none" stroke="' + INK + '" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round" opacity=".6"/>' + words(x, 750, 42, (i + 1) + '.');
          });
          if (focus) stuff.querySelector(focus).focus({ preventScroll: true });
        }
        function press(g, key) {
          var k = g.dataset.line, n = line_.indexOf(k), all;
          if (n === -1) line_.push(k); else line_.splice(n, 1);
          all = line_.length === kids.length; paint(key && '[data-line="' + k + '"]');
          z.done(all && 'done', '', 'Chose this order: ' + line_.map(function (x, i) { return (i + 1) + '. ' + name(x); }).join(', ') + '.');
          z.say(all ? 'That’s your order. Tap a child to change it.' : line_.length ? 'And who is next?' : z.task.hello, all ? 'happy' : 'smile');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('[data-line]'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },
    share: {
      title: 'Share it out', art: function () { return backdrop(WOOD, '#E7C195') + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        coins(z, z.task.total, null, function () { return ['', '']; }, function (n) {
          var by = Object.keys(n).sort(function (a, b) { return n[a] - n[b]; }), low = by[0], top = by[by.length - 1];
          if (n[low] === n[top]) return ['We all got the same.', 'smile', low, 'done'];
          return [n[low] ? 'I got ' + n[low] + ', and ' + nameOf(top, z.names) + ' got ' + n[top] + '.' : 'There is nothing left for me.', n[low] ? 'thinking' : 'sad', low, 'done'];
        });
      }
    },

    // Take a book from the shelf
    books: {
      title: 'The books', hello: 'Pick a book.',
      art: function () {
        return backdrop('#FFF8F0', '#FFF3E6') + box(60, 60, 1080, 780, 36, PEACH, 6) + box(110, 110, 980, 640, 14, '#C99C86', 5) + box(70, 730, 1060, 44, 16, PEACH, 6) +
          many(BOOKS, function (b, i) { var x = 285 + i * 315; return button('data-book="' + i + '"', 'Read ' + b.name.join(' '), box(x - 138, 232, 276, 500, 18, b.color, 6) + line('M' + (x - 104) + ' 234V730', 5) + words(x + 16, 306, 50, b.name[0]) + words(x + 16, 360, 50, b.name[1]) + box(x - 84, 396, 202, 290, 16, PAPER, 5) + at(x + 17, 541, 0, b.cover(), 1.15)); }) + '<g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var top = z.picture.querySelector('.zoom-stuff'), last = null, book = null, at_ = 0, seen = false;
        function wrap(text) { var out = ['']; text.split(' ').forEach(function (w) { var n = out.length - 1; if ((out[n] + ' ' + w).length > 21) out.push(w); else out[n] += (out[n] ? ' ' : '') + w; }); return out; }
        function page(p, x) { return at(x, 290, 0, box(-100, -70, 200, 140, 8, p[1], 0) + p[2]() + box(-100, -70, 200, 140, 8, 'none', 2.4), 2.1) + many(wrap(p[0]), function (t, i) { return words(x, 500 + i * 48, 42, t); }); }
        function covered(x) { return button('data-turn-over="1"', 'Tap to see the answer', box(x - 210, 143, 420, 294, 16, '#EFE4FC', 5) + words(x, 330, 120, '?') + words(x, 500, 42, 'Tap to see')); }
        function arrow(x, way, name) { return button('data-page="' + way + '"', name, dot(x, 756, 48, '#FFE58F', 5) + line('M' + (x - way * 9) + ' 736L' + (x + way * 11) + ' 756L' + (x - way * 9) + ' 776', 8)); }
        function open(focus) {
          var left = book.pages[at_ * 2], right = book.pages[at_ * 2 + 1], many_ = book.pages.length / 2;
          top.innerHTML = '<rect data-shut="1" width="1200" height="900" fill="' + INK + '" opacity=".45"/><g class="' + (focus ? 'fade-in' : 'card-big') + '">' + box(50, 60, 1100, 610, 26, book.color, 6) + shape('M600 100Q340 70 80 90V630Q340 610 600 640Q860 610 1120 630V90Q860 70 600 100Z', PAPER, 5) + line('M600 100V640', 5) +
            page(left, 340) + (book.ask && !seen ? covered(860) : page(right, 860)) + '</g>' + (at_ ? arrow(440, -1, 'Page before') : '') + box(510, 722, 180, 68, 34, PAPER, 5) + words(600, 770, 38, (at_ + 1) + ' of ' + many_) + (at_ < many_ - 1 ? arrow(760, 1, 'Next page') : '') + button('data-shut="1"', 'Close the book', pill(1010, 756, 180, 'Close', PAPER));
          var g = null; (focus || ['[data-turn-over]', '[data-page="1"]']).concat('[data-shut][role]').forEach(function (q) { g = g || top.querySelector(q); }); g.focus({ preventScroll: true });
          if (book.ask) z.say(seen ? (at_ === many_ - 1 ? 'That was the last one. Want another book?' : (book.riddle ? 'Did you guess it? Try the next one.' : 'Did you know that? Try the next one.')) : 'What do you think? Tap the page to find out.', seen ? 'happy' : 'thinking');
          else z.say(at_ === many_ - 1 ? book.end : at_ ? 'What happens next?' : 'I love this story.', at_ ? 'thinking' : 'excited');
        }
        function press(g) {
          var d = g.dataset;
          if (d.book) { last = g; book = BOOKS[+d.book]; at_ = 0; seen = false; open(); }
          else if (d.page) { at_ += +d.page; seen = false; open(book.ask ? ['[data-turn-over]'] : ['[data-page="' + d.page + '"]', '[data-page="' + -d.page + '"]']); }
          else if (d.turnOver) { seen = true; open(['[data-page="1"]']); }
          else { top.innerHTML = ''; z.say('Pick another book, or go back.', 'smile'); if (last) last.focus({ preventScroll: true }); }
        }
        z.on('click', function (e) { var g = e.target.closest('[data-book], [data-shut], [data-page], [data-turn-over]'); if (g) press(g); });
        z.keys(press);
      }
    }
  };

  // ---- six cards, and two of them can be picked. Returns the list of what is picked.
  function pickTwo(z, things, title, changed) {
    var picked = [], stuff = z.picture.querySelector('.zoom-stuff');
    function paint(focus) {
      stuff.innerHTML = many(things, function (t, i) {
        var x = 220 + (i % 3) * 380, y = i < 3 ? 40 : 330, on = picked.indexOf(i);
        return button('data-idea="' + i + '" aria-pressed="' + (on !== -1) + '"', t[0], box(x - 172, y, 344, 264, 26, on === -1 ? PAPER : '#E2F8EC', 5) + at(x, y + 112, 0, t[1](), 1.12) + words(x, y + 238, 42, t[0]) + (on === -1 ? '' : dot(x + 142, y + 28, 30, GREEN, 4.5) + words(x + 142, y + 42, 38, on + 1)));
      }) + box(48, 640, 1104, 216, 30, PAPER, 5) + words(600, 700, 42, title) + many([0, 1], function (n) { var x = 330 + n * 540; return picked[n] === undefined ? '<rect x="' + (x - 220) + '" y="736" width="440" height="88" rx="28" fill="none" stroke="' + INK + '" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round" opacity=".6"/>' + words(x, 795, 40, n ? 'Then...' : 'First...') : box(x - 220, 736, 440, 88, 28, '#E2F8EC', 5) + words(x, 795, 42, things[picked[n]][0]); }) + line('M582 762L606 780L582 798', 7);
      if (focus) stuff.querySelector(focus).focus({ preventScroll: true });
    }
    function press(g, key) {
      var i = +g.dataset.idea, on = picked.indexOf(i);
      if (on !== -1) picked.splice(on, 1); else { if (picked.length === 2) picked.length = 0; picked.push(i); }
      paint(key && '[data-idea="' + i + '"]'); changed();
    }
    paint();
    z.on('click', function (e) { var g = e.target.closest('[data-idea]'); if (g) press(g); });
    z.keys(function (g) { press(g, true); });
    return picked;
  }

  // ---- giving coins to four children. has = what each one already has (then everybody needs 5), judge = who answers when the pot is empty
  function coins(z, total, has, notes, judge) {
    var task = z.task || {}, kids = task.kids || ['kai', 'zuri', 'mika', 'ravi'], thing_ = task.item ? label(task.item).toLowerCase() : 'coin', none = {}; // task = a new story shares something else
    kids.forEach(function (k) { none[k] = 0; });
    var given = z.demo || (z.state.coins = z.state.coins || none), stuff = z.picture.querySelector('.zoom-stuff'), last = null;
    function name(k) { return z.names[k] || (root.KidventureKids.list.filter(function (x) { return x.id === k; })[0] || {}).name; }
    function left() { return kids.reduce(function (n, k) { return n - given[k]; }, total); }
    function coin(x, y, color) { return color && task.item ? at(x, y + 21, 0, item({ item: task.item }), 0.5) : color ? dot(x, y, 22, color, 4) + dot(x, y, 13, 'none', 3) : '<circle cx="' + x + '" cy="' + y + '" r="21" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-dasharray="2 9" stroke-linecap="round" opacity=".6"/>'; }
    function paint(focus) {
      var out = '<g data-pot="1">' + box(36, 24, 1128, 112, 30, PAPER, 5) + words(1030, 97, 46, left() + (z.explain ? ' coins' : ' left'));
      for (var i = 0; i < total; i++) out += coin(92 + i * 70, 80, i < left() ? '#FFD966' : '');
      out += '</g>';
      stuff.innerHTML = out + many(kids, function (k, c) {
        var x = 171 + c * 286, own = has ? has[k] : 0, all = own + given[k], note = notes(k), mood = last && last[2] === k ? last[1] : left() ? 'smile' : has ? (all < 5 ? 'sad' : 'happy') : 'smile', row = '', most = has ? 6 : 8;
        for (var j = 0; j < Math.max(has ? 5 : 0, all); j++) row += coin(x - 98 + (j % 5) * 49, 566 + Math.floor(j / 5) * 56, j < own ? '#FFD966' : j < all ? '#A7E8C6' : '');
        return '<g data-column="' + k + '">' + box(x - 132, 158, 264, z.explain ? 590 : 712, 28, PAPER, 5) + button('data-give="' + k + '"', 'Give ' + name(k) + (task.item ? ' one' : ' a coin'), dot(x, 264, 92, has && all >= 5 ? '#E2F8EC' : '#FFF8F0', 5) + at(x, 266, 0, root.KidventureKids.draw(k, { mood: mood, place: 'face', mark: false }), 0.64) + words(x, 404, 44, name(k))) +
          words(x, 454, 40, note[1]) + words(x, 502, 40, note[0]) + row + words(x, 706, 40, has ? (all >= 5 ? 'Can go' : 'Needs ' + (5 - all)) : z.explain ? '' : task.item ? all : all + (all === 1 ? ' coin' : ' coins')) +
          '<g class="zoom-do">' + (given[k] ? button('data-back-coin="' + k + '"', 'Take one back from ' + name(k), dot(x - 62, 794, 48, PAPER, 5) + line('M' + (x - 80) + ' 794h36', 8)) : '') + (left() && all < most ? button('data-give="' + k + '" data-plus="1"', 'Give ' + name(k) + (task.item ? ' one' : ' a coin'), dot(x + 62, 794, 48, '#FFE58F', 5) + line('M' + (x + 44) + ' 794h36M' + (x + 62) + ' 776v36', 8)) : '') + '</g></g>';
      });
      if (focus) { var g = stuff.querySelector(focus); if (g) g.focus({ preventScroll: true }); }
    }
    function press(g, key) {
      var k = g.dataset.give || g.dataset.backCoin, most = has ? 6 - has[k] : 8;
      if (g.dataset.give && !left()) { z.say('There is nothing left. Take one back first.', 'thinking'); return; }
      if (g.dataset.give && given[k] >= most) { z.say(name(k) + ' has enough now.', 'thinking'); return; }
      given[k] += g.dataset.give ? 1 : -1; last = left() ? null : judge(given);
      paint(key && (g.dataset.give ? '[data-give="' + k + '"]' : '[data-back-coin="' + k + '"], [data-give="' + k + '"]'));
      if (last) {
        z.say.apply(null, last);
        ready();
      } else { z.done(false); z.say(task.item ? left() + ' left.' : left() === 1 ? 'One coin left.' : left() + ' coins left.', 'smile'); }
    }
    function ready() { z.done(last[3], last[4] || last[2], task.item ? 'Shared ' + total + ' like this (' + thing_ + '): ' + kids.map(function (k) { return name(k) + ' got ' + given[k]; }).join(', ') + '.' : 'They shared the ' + total + (has ? ' extra' : '') + ' coins like this: ' + kids.map(function (k) { return name(k) + ' got ' + given[k]; }).join(', ') + '.', /^(little|most|short)$/.test(last[3])); }
    if (!z.explain && !left()) { last = judge(given); ready(); } // the child came back to change it
    paint();
    z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
    z.keys(function (g) { press(g, true); });
  }

  // ---- the pens and the wiper on the board
  function pens(x, y) {
    function one(i, color, name, art) { return '<g class="board-pen zoom-tap' + (i === 1 ? ' is-picked' : '') + '" data-pen="' + color + '" role="button" tabindex="0" aria-label="' + name + '"><rect x="' + (x + i * 160 - 20) + '" y="' + (y - 14) + '" width="140" height="72" fill="transparent"/>' + art + '</g>'; }
    return one(0, 'wipe', 'Wipe your drawing', box(x, y - 8, 110, 34, 9, PINK, 5) + box(x, y + 18, 110, 16, 4, WHITE, 4)) + many([[BLUE, 'Blue pen'], [CORAL, 'Red pen'], [GREEN, 'Green pen']], function (p, i) { return one(i + 1, p[0], p[1], box(x + (i + 1) * 160, y + 4, 100, 30, 11, p[0], 5) + line('M' + (x + (i + 1) * 160 + 70) + ' ' + (y + 6) + 'v26', 4)); });
  }
  function pickPen(g) {
    var board = g.closest('svg'), ink = board.querySelector('.board-ink');
    if (g.dataset.pen === 'wipe') ink.innerHTML = '';
    else board.querySelectorAll('.board-pen').forEach(function (p) { p.classList.toggle('is-picked', p === g); });
  }
  function drawing(picture) {
    var stroke = null, path = '';
    function spot(e) { var p = near(e, picture); return Math.min(1108, Math.max(92, p.x)).toFixed(1) + ' ' + Math.min(782, Math.max(86, p.y)).toFixed(1); }
    picture.addEventListener('click', function (e) { var g = e.target.closest('[data-pen]'); if (g) pickPen(g); });
    picture.addEventListener('pointerdown', function (e) {
      if (!e.target.closest('.board-page')) return;
      e.preventDefault();
      var ink = picture.querySelector('.board-ink'), pen = picture.querySelector('.board-pen.is-picked');
      if (ink.childNodes.length > 150) ink.removeChild(ink.firstChild);
      stroke = document.createElementNS('http://www.w3.org/2000/svg', 'path'); path = 'M' + spot(e) + 'l.1 .1';
      [['d', path], ['fill', 'none'], ['stroke', pen ? pen.dataset.pen : BLUE], ['stroke-width', 13], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round']].forEach(function (a) { stroke.setAttribute(a[0], a[1]); });
      ink.appendChild(stroke); picture.setPointerCapture(e.pointerId);
    });
    picture.addEventListener('pointermove', function (e) { if (stroke) { path += 'L' + spot(e); stroke.setAttribute('d', path); } });
    ['pointerup', 'pointercancel'].forEach(function (n) { picture.addEventListener(n, function () { stroke = null; }); });
  }

  // ---------------------------------------------------------------
  // PLAY. Puts a room on the page and makes the tappable things work.
  //   onSay(words, mood)   the teacher says something      onZoom(title or '')   a close-up opened or closed
  //   Returns: change({ people: {...}, things: {...} }) to update the room, and back() to leave a close-up.
  // ---------------------------------------------------------------
  // A pointing hand: the tip of the finger is at 0, 0
  var HAND = shape('M-10 8C-10 -6 12 -6 12 8V52C16 44 32 44 34 56C40 48 54 50 55 62C62 56 74 60 74 72V104C74 132 56 146 30 146C6 146 -4 136 -16 118L-42 80C-50 66 -34 56 -24 66L-10 82Z', WHITE, 5) + line('M12 52V78M34 58V80M55 64V82', 4);
  function play(box, placeId, options) {
    var o = Object.assign({}, options), place = placeFor(placeId, o.age, o.fresh), state = {}, changes = { people: {}, things: {} }, used = {}, inside = null, tour = null, calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches, alive = true;
    function say(words, mood, who) { if (o.onSay) o.onSay(words, mood || 'smile', who || 'teacher'); } // who: the teacher, or the child who answers
    function merge(more) { ['people', 'things'].forEach(function (k) { for (var id in (more || {})[k] || {}) changes[k][id] = Object.assign({}, changes[k][id], more[k][id]); }); }
    function draw(from) {
      box.innerHTML = svg(placeId, Object.assign({}, o, { changes: changes, used: used, open: state.open }));
      var picture = box.querySelector('svg');
      picture.classList.add(from ? 'zoom-out' : 'fade-in');
      picture.addEventListener('click', function (e) { var g = e.target.closest('[data-tap]'); if (g) press(g.getAttribute('data-tap'), picture); });
      picture.addEventListener('keydown', function (e) { var g = e.target.closest('[data-tap]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); press(g.getAttribute('data-tap'), picture); } });
      return picture;
    }
    function press(id, picture) {
      var t = place.things.filter(function (x) { return x.id === id; })[0];
      if (!t || picture.classList.contains('zooming') || (changes.things[id] || {}).tap === '') return; // '' = this activity is over
      used[id] = true;
      var g = picture.querySelector('[data-thing="' + id + '"]');
      if (t.zoom) { zoom(t, picture); return; }
      if (id === 'globe') { var land = g.querySelector('.globe-land'); land.classList.remove('is-spinning'); void land.getBoundingClientRect(); land.classList.add('is-spinning'); }
      if (id === 'door') { state.open = !state.open; g.classList.toggle('is-open', state.open); var word = picture.querySelector('.scene-tag[data-tap="door"] text'); if (word) word.textContent = state.open ? 'Close' : 'Open'; }
      if (o.onTap) o.onTap(id, state.open);
    }
    function zoom(t, picture) {
      picture.style.transformOrigin = (t.tag[0] / 12) + '% ' + (t.tag[1] / 9) + '%';
      picture.classList.add('zooming');
      setTimeout(function () { if (alive && picture.isConnected) enter(t); }, calm ? 0 : 260);
    }
    function enter(t, main, task) {
      var c = CLOSEUPS[t.zoom], ends = [];
      box.innerHTML = '<svg class="kidventure-scene zoom-in" viewBox="0 0 1200 900" role="group" aria-label="' + c.title + '" xmlns="http://www.w3.org/2000/svg">' + c.art(o.age) + '</svg>';
      var picture = box.querySelector('svg');
      inside = { thing: t.id, ends: ends };
      if (o.onZoom) o.onZoom(c.title);
      if (!(task && task.apples) && (c.hello || (task && task.hello))) say(c.hello || task.hello, c.mood || 'smile', c.who);
      c.start({
        picture: picture, say: say, state: state, task: task, age: o.age, names: o.names || {}, room: merge, startMoods: startMoods(placeId, o.age),
        done: function (key, who, note, sad) { if (main && o.onDone) o.onDone(key ? { key: key, who: who || '', note: note, sad: Boolean(sad) } : null); },
        on: function (name, run) { picture.addEventListener(name, run); },
        keys: function (run) { picture.addEventListener('keydown', function (e) { var g = e.target.closest('.zoom-tap'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); run(g); } }); },
        end: function (run) { ends.push(run); },
        steps: function (names, n) { if (main && o.onSteps) { var l = names.map(function (w, i) { return { text: w, done: i < n }; }); l.order = true; o.onSteps(l); } } // Things to do, only for one fixed order
      });
    }
    function leave() { if (!inside) return ''; var id = inside.thing; if (o.onSteps) o.onSteps(null); inside.ends.forEach(function (run) { run(); }); inside = null; if (o.onZoom) o.onZoom(''); return id; }
    // The owl explains the problem: one part of the picture is lit and the rest is dark.
    // beat: { view: 'room' | 'close' | [x, y, width] (a closer look at the room), light: ['person-kai', '[data-pan="0"]'], tap: true, demo: what the close-up starts with }
    function explain(beat, onTap) {
      leave();
      var view = JSON.stringify([beat.view || 'room', beat.demo || 0]), picture = box.querySelector('svg');
      if (tour !== view) {
        tour = view;
        if (beat.view === 'close') {
          var c = CLOSEUPS[beat.zoom], none = function () {};
          box.innerHTML = '<svg class="kidventure-scene" viewBox="0 0 1200 900" xmlns="http://www.w3.org/2000/svg">' + c.art(o.age) + '</svg>';
          picture = box.querySelector('svg');
          c.start({ picture: picture, say: none, state: {}, age: o.age, names: o.names || {}, room: none, startMoods: startMoods(placeId, o.age), done: none, on: none, keys: none, end: function (run) { run(); }, demo: beat.demo, explain: true });
        } else {
          box.innerHTML = svg(placeId, Object.assign({}, o, { changes: changes, used: used }));
          picture = box.querySelector('svg');
          if (Array.isArray(beat.view)) picture.classList.add('is-near');
          if (Array.isArray(beat.view)) picture.setAttribute('viewBox', beat.view.join(' ') + ' ' + beat.view[2] * 0.75);
        }
        picture.classList.add('is-demo', 'zoom-in');
        picture.querySelectorAll('[tabindex]').forEach(function (g) { g.removeAttribute('tabindex'); g.removeAttribute('role'); });
      }
      picture.querySelectorAll('.scene-light').forEach(function (g) { g.remove(); });
      var v = picture.viewBox.baseVal, lit = '', where = null, table = picture.querySelector('[data-thing="table"]');
      var cut = table ? '<clipPath id="above-table"><rect x="0" y="0" width="1200" height="' + (table.getBBox().y + 4) + '"/></clipPath>' : ''; // the legs stay behind the table
      (beat.light || []).forEach(function (l) {
        picture.querySelectorAll(l.charAt(0) === '[' ? l : '[data-thing="' + l + '"]').forEach(function (e) { lit += table && /^person-(?!teacher)/.test(l) ? '<g clip-path="url(#above-table)">' + e.outerHTML + '</g>' : e.outerHTML; where = where || e.getBBox(); });
        if (/^person-/.test(l)) lit += (picture.querySelector('[data-name="' + l.slice(7) + '"]') || { outerHTML: '' }).outerHTML;
      });
      if (!lit) return;
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'scene-light');
      var dark = !(beat.tap && /^person-/.test(beat.light[0])); // a person is easy to find: the hand is enough
      g.innerHTML = cut + '<rect opacity="' + (dark ? .55 : 0) + '" x="' + (v.x - 5) + '" y="' + (v.y - 5) + '" width="' + (v.width + 10) + '" height="' + (v.height + 10) + '" fill="' + INK + '"/><g class="scene-lit">' + lit + '</g>' +
        (beat.tap ? at(Math.min(v.x + v.width - 90, where.x + where.width * 0.66), Math.min(v.y + v.height - 130, where.y + where.height * 0.62), 0, '<g class="scene-hand">' + HAND + '</g>', 1.15) : '');
      picture.appendChild(g);
      if (beat.tap) {
        g.classList.add('is-tap'); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', beat.tap);
        g.addEventListener('click', onTap);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(); } });
      }
    }
    draw();
    return {
      explain: explain,
      // The main activity of the story. Afterwards it is closed, so what the child did there stays the way it was.
      // In a new story there is no thing in the room for it, so the task says what to do: { type: 'pick', hello, items }
      act: function (id, task) { leave(); tour = null; if (task) { enter({ id: 'task', zoom: task.type }, true, task); return; } enter(place.things.filter(function (x) { return x.id === id; })[0], true); },
      close: function (id) { var t = { things: {} }; t.things[id] = { tap: '', tag: null }; leave(); merge(t); },
      back: function () { var id = leave(); if (!id) return; var picture = draw(true), g = picture.querySelector('[data-thing="' + id + '"]'); if (g) g.focus({ preventScroll: true }); },
      change: function (more, plan) { merge(more); if (plan) o.plan = plan; if (!inside && !tour && !box.querySelector('.zooming')) draw(); }, // while zooming in, the new picture waits until the child comes back
      stop: function () { alive = false; leave(); }
    };
  }

  // ---------------------------------------------------------------
  // WORDS FOR THE AI
  // ---------------------------------------------------------------
  var AGE_RULES = {
    '6-8': 'Age 6 to 8. One clear problem with one child or one group. Someone knows or wants something different, and says so soon. Very short sentences and everyday words.',
    '9-10': 'Age 9 to 10. Two sides that both make sense. The child has to listen to both and find something that works for both.',
    '11-12': 'Age 11 to 12. No perfect answer. Each choice helps someone and costs something, and later the child sees what it did to the whole group. Still plain words.'
  };
  // What is in this room and what the AI may add. Goes into the AI's instructions.
  function forAI(placeId, age, fresh, cast) { // cast = only these children, to keep it short
    var place = placeFor(placeId, age, fresh), kids = root.KidventureKids;
    if (!place) return '';
    function spots(group) { return Object.keys(place.spots[group] || {}).join(', ') || 'none'; }
    function names(kind) { return Object.keys(PROPS).filter(function (n) { return PROPS[n][0] === kind && fits(n, age); }).join(', '); }
    return 'ROOM: ' + placeId + ' - ' + place.where + '.\n' +
      'SKILLS THIS STORY MUST TEACH: ' + place.skills.join(', ') + '. Whatever the child answers, bring the story back to these skills in the next step. Do not drag it out.\n' +
      'READER: ' + (AGE_RULES[age] || AGE_RULES['9-10']) + '\n' +
      'ALREADY IN THE ROOM: ' + place.things.filter(function (t) { return t.id !== 'people'; }).map(function (t) { return t.id + (t.zoom || t.tap ? ' (the child can tap it)' : ''); }).join(', ') + '.\n' +
      'PEOPLE: teacher; ' + (kids ? kids.list.filter(function (k) { return !cast || cast.indexOf(k.id) !== -1; }).map(function (k) { return k.id + ' (' + k.about + ')'; }).join('; ') : '') + '.\n' +
      'PEOPLE SPOTS: ' + Object.keys(place.people).filter(function (s) { return s !== 'teacher'; }).join(', ') + '. The teacher keeps her own spot. TEACHER MOODS: ' + Object.keys(TEACHER_MOODS).join(', ') + '. Use her mood to show the child how it went.\n' +
      'MOODS: ' + (kids ? kids.moods.map(function (m) { return m.id; }).join(', ') : '') + '. ARMS: ' + (kids ? kids.arms.join(', ') : '') + '.\n' +
      'SMALL PROPS (spots: ' + [spots('table'), spots('desk'), spots('floor')].filter(function (s) { return s !== 'none'; }).join(', ') + '; or held by a standing child): ' + names('small') + '.\n' +
      'FLOOR PROPS (spots: ' + spots('floor') + '): ' + names('floor') + '.\n' +
      'WALL PROPS (spots: ' + spots('wall') + '): ' + names('wall') + '.\n' +
      'Use only these names. Add at most ' + MOST_NEW_PROPS + ' props, and only when the story needs them. A new prop replaces what was on that spot.\n' +
      'PLAN FORMAT: {"place":"' + placeId + '","people":[{"who":"","mood":"","arms":"","holds":"","spot":""}],"props":[{"item":"","spot":""}],"remove":[]}';
  }

  // Only for a small thing that is not in the prop box
  function artPrompt(what) {
    var name = String(what || '').replace(/[^a-zA-Z0-9 -]/g, '').slice(0, 40);
    return 'Draw one small object for a children\'s picture book scene: ' + name + '.\n' +
      'STYLE: cute, chunky and rounded, like a sticker. Flat pastel colours. No shading, no gradients, no texture, no background, no shadow, no words, no face.\n' +
      'OUTLINE: every main shape has a soft purple outline ' + INK + ', stroke-width 4.5, round ends and round corners. Small inside details use 3.5.\n' +
      'COLOURS, use only these: ' + PALETTE.join(' ') + '. Two or three main colours at most, plus one small white shine.\n' +
      'SIZE: the object stands on the line y=0, its middle is x=0, and it fits between x -60 and 60 and y -110 and 0.\n' +
      'SIMPLE: 3 to 14 shapes. Big shapes first, small details last.\n' +
      'FORMAT: return only SVG shapes, using only <path>, <circle>, <ellipse> and <rect>. No <svg>, <g>, transform, style, class, text, image, link or script.\n' +
      'EXAMPLE, a ball: <circle cx="0" cy="-34" r="34" fill="' + CORAL + '" stroke="' + INK + '" stroke-width="4.5"/><path d="M-32 -44Q0 -24 32 -44" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="-12" cy="-52" r="5" fill="' + WHITE + '"/>';
  }
  // Nothing the AI draws goes on the page as it is. Each shape is read, checked and written again in our style.
  function checkArt(text) {
    var out = [], tag = /<(path|circle|ellipse|rect)\b([^<>]*)>/g, m;
    var needs = { path: ['d'], circle: ['cx', 'cy', 'r'], ellipse: ['cx', 'cy', 'rx', 'ry'], rect: ['x', 'y', 'width', 'height', 'rx'] };
    text = String(text || '').slice(0, 9000);
    while ((m = tag.exec(text)) && out.length < 24) {
      var a = {}, bit, pair = /([a-z-]+)\s*=\s*"([^"]*)"/g, ok = true, art = '<' + m[1];
      while ((bit = pair.exec(m[2]))) a[bit[1]] = bit[2];
      needs[m[1]].forEach(function (key) {
        var v = a[key];
        if (key === 'rx' && m[1] === 'rect') v = v || '4';
        if (key === 'd') { if (!v || v.length > 900 || !/^\s*[Mm][MmLlHhVvCcSsQqTtAaZz0-9\s,.+-]*$/.test(v)) ok = false; }
        else if (!/^-?\d+(\.\d+)?$/.test(v || '') || Math.abs(+v) > 200) ok = false;
        art += ' ' + key + '="' + v + '"';
      });
      if (!ok) continue;
      var bare = a.fill === 'none', edge = a.stroke && a.stroke !== 'none';
      if (bare && !edge) continue;
      out.push(art + ' fill="' + (bare ? 'none' : nearest(a.fill)) + '"' + (edge ? ' stroke="' + (bare ? nearest(a.stroke) : INK) + '" stroke-width="' + Math.min(5, Math.max(3, parseFloat(a['stroke-width']) || 4.5)) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>');
    }
    return out.length ? '<svg x="-70" y="-118" width="140" height="122" viewBox="-70 -118 140 122">' + out.join('') + '</svg>' : '';
  }
  function nearest(color) {
    var hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color || '');
    if (!hex) return CREAM;
    function rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/(.)/g, '$1$1'); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
    var c = rgb(hex[1]);
    return PALETTE.map(function (p) { var q = rgb(p); return [Math.pow(c[0] - q[0], 2) + Math.pow(c[1] - q[1], 2) + Math.pow(c[2] - q[2], 2), p]; }).sort(function (a, b) { return a[0] - b[0]; })[0][1];
  }

  function startMoods(id, age) { var out = {}; placeFor(id, age).cast.forEach(function (c) { out[c.who] = c.mood; }); return out; }

  // On a phone, the page must not scroll while something in a picture is dragged. Browsers don't always follow
  // touch-action inside a picture, so this does it for everything that has touch-action: none, in all three jobs.
  if (root.document) root.document.addEventListener('touchmove', function (e) {
    var n = e.target, pic = n.closest && n.closest('.story-stage svg'); if (!pic || !e.cancelable || e.touches.length > 1) return;
    for (; n && n !== pic.parentNode; n = n.parentNode) if (n.nodeType === 1 && root.getComputedStyle(n).touchAction === 'none') { e.preventDefault(); return; }
  }, { passive: false });

  root.TeacherScenes = {
    places: Object.keys(PLACES).map(function (id) { var p = PLACES[id]; return { id: id, bubble: p.bubble, skill: p.skill, title: p.title, where: p.where, skills: p.skills }; }),
    props: Object.keys(PROPS).map(function (id) { return { id: id, kind: PROPS[id][0], age: PROPS[id][1], about: PROPS[id][2] }; }),
    fits: function (id, age) { return Object.prototype.hasOwnProperty.call(PROPS, id) && fits(id, age); }, label: label,
    prop: function (id) { return ITEMS[id] ? ITEMS[id]({}) : ''; },
    // how each person looks when the story starts: { kai: 'confused', teacher: 'thinking' }
    startMoods: startMoods,
    teacherFace: teacherFace, teacherMoods: Object.keys(TEACHER_MOODS),
    svg: svg, play: play, checkPlan: checkPlan, forAI: forAI, artPrompt: artPrompt, checkArt: checkArt
  };
})(typeof window !== 'undefined' ? window : this);
