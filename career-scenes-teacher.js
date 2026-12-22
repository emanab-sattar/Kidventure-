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
    softBoard: function () { // the class board, with small pictures of what the children made
      return box(-280, 0, 560, 306, 18, WOOD_DARK) + box(-262, 18, 524, 270, 8, '#F8E2C4', 4) + many(CLASS_WORK, function (w, i) { return card(w, -170 + (i % 3) * 170, 88 + Math.floor(i / 3) * 130, [-4, 3, -2, 3, -3, 4][i], 0.62); });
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


  // ---------------------------------------------------------------
  // DRAWINGS that go on a board. 0,0 is the middle of the board.
  // ---------------------------------------------------------------
  var DRAWINGS = {
    sharing: function () { // two empty baskets and a question mark
      function basket(x) { return at(x, 26, 0, shape('M-34 -14H34L26 16H-26Z', '#E9BC86', 4) + box(-39, -21, 78, 13, 6, WOOD, 4)); }
      return basket(-60) + basket(60) + many([-65, -39, -13, 13, 39, 65], function (x) { return apple(x, -34, 0.5); });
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
      people: { teacher: [300, 790, 1.75] }, spots: {}
    },
    'math-corner': {
      skill: 'patience', bubble: 'Somebody is stuck', title: 'Help Adam Learn', where: 'The quiet maths corner',
      skills: ['Empathy', 'Patience', 'Adaptability', 'Problem solving'],
      room: function () { return room('#EFF9F3', '#E7F5ED', 610, '#FCD9B6', 'planks'); },
      things: [
        { id: 'window', item: 'window', x: 200, y: 96 },
        { id: 'board', item: 'whiteboard', x: 590, y: 74, w: 400, h: 250, drawing: 'sharing', tap: 'Share the apples on the board', tag: [742, 88, 'Share'], zoom: 'sharing' },
        { id: 'shelf', item: 'shelf', x: 1030, y: 622 },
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
        { id: 'poster', item: 'tablePoster', x: 585, y: 698, tap: 'Colour the poster together', tag: [585, 742, 'Colour'], zoom: 'poster' }
      ],
      cast: [{ who: 'teacher', spot: 'teacher', mood: 'thinking' }, { who: 'kai', spot: 'seat-1', mood: 'cross', arms: 'hold', holds: 'redMarker' }, { who: 'zuri', spot: 'seat-2', mood: 'worried', arms: 'down' }, { who: 'mika', spot: 'seat-3', mood: 'confused', arms: 'chin' }, { who: 'ravi', spot: 'seat-4', mood: 'sad', arms: 'down' }],
      people: { teacher: [1086, 812, 1.4], 'seat-1': [288, 528, 0.88, 'seat'], 'seat-2': [486, 528, 0.88, 'seat'], 'seat-3': [684, 528, 0.88, 'seat'], 'seat-4': [882, 528, 0.88, 'seat'] },
      spots: { table: { 'table-1': [222, 690, 0.72], 'table-2': [388, 690, 0.72], 'table-3': [784, 690, 0.72], 'table-4': [950, 690, 0.72] }, floor: { 'floor-1': [112, 886, 0.86], 'floor-2': [585, 890, 0.7] }, wall: { 'wall-1': [1072, 110, 1] } }
    },
    classroom: {
      skill: 'new way', bubble: 'It didn’t work', title: "A Lesson That Didn't Work", where: 'The classroom',
      skills: ['Creativity', 'Accountability', 'Adaptability', 'Critical thinking'],
      room: function () { return room('#FFF8F0', '#FFF3E6', 560, '#FCD9B6', 'planks'); },
      things: [
        { id: 'window', item: 'window', x: 176, y: 58 },
        { id: 'board', item: 'whiteboard', x: 566, y: 52, w: 430, h: 270, drawing: 'tooMuch' },
        { id: 'shelf', item: 'shelf', x: 1080, y: 572, size: 0.9, tap: 'Pick a book', tag: [1080, 262, 'Read'], zoom: 'books' },
        { id: 'sprout', item: 'growing', spot: 'sill-1', tap: 'Water the plant', tag: [176, 352, 'Water'], zoom: 'plant' },
        { id: 'watering-can', item: 'wateringCan', spot: 'sill-2', also: 'sprout' },
        { id: 'people' }
      ],
      cast: [{ who: 'teacher', spot: 'teacher', mood: 'worried' }, { who: 'kai', spot: 'desk-1', mood: 'confused' }, { who: 'isla', spot: 'desk-2', mood: 'bored' }, { who: 'mika', spot: 'desk-3', mood: 'worried' }, { who: 'malik', spot: 'desk-4', mood: 'bored' }],
      people: { teacher: [872, 566, 1.2], 'desk-1': [156, 660, 0.93, 'desk'], 'desk-2': [452, 660, 0.93, 'desk'], 'desk-3': [748, 660, 0.93, 'desk'], 'desk-4': [1044, 660, 0.93, 'desk'] },
      spots: { table: { 'sill-1': [106, 298, 0.8], 'sill-2': [246, 298, 0.66] }, desk: { 'desk-1-top': [258, 784, 0.5], 'desk-2-top': [554, 784, 0.5], 'desk-3-top': [850, 784, 0.5], 'desk-4-top': [1146, 784, 0.5] }, floor: { 'floor-1': [304, 586, 0.84, 'back'], 'floor-2': [600, 586, 0.84, 'back'] }, wall: { 'wall-1': [872, 70, 0.9] } }
    }
  };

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
  function item(t) { return t.art || (ITEMS[t.item] ? ITEMS[t.item](t) : ''); }
  function thing(id, art, tap, open) {
    return '<g class="scene-thing' + (tap ? ' scene-tap' : '') + (open ? ' is-open' : '') + '" data-thing="' + id + '"' + (tap ? ' data-tap="' + id + '" role="button" tabindex="0" aria-label="' + tap + '"' : '') + '>' + art + '</g>';
  }
  // The yellow label that says what you can do
  function tag(t) {
    var w = t.tag[2].length * 17 + 46;
    return '<g class="scene-tag" data-tap="' + t.id + '" aria-hidden="true"><g transform="translate(' + t.tag[0] + ' ' + t.tag[1] + ')"><g class="scene-tag-size"><g class="scene-tag-bob">' + box(-w / 2, -25, w, 50, 25, '#FFE58F', 4.5) + words(0, 10, 29, t.tag[2]) + '</g></g></g></g>';
  }
  function findSpot(place, id) { for (var group in place.spots) if (place.spots[group][id]) return place.spots[group][id]; return null; }

  // ---------------------------------------------------------------
  // CHECK THE PLAN. The AI sends a small plan. Anything it gets wrong is
  // skipped or moved to a free spot, so the scene can never break.
  // { place, people: [{ who, mood, arms, holds, spot }], props: [{ item, spot }], remove: ['notebook'] }
  // ---------------------------------------------------------------
  var MOST_NEW_PROPS = 3; // keeps the room tidy
  function checkPlan(plan, age) {
    plan = plan && typeof plan === 'object' ? plan : {};
    var id = Object.prototype.hasOwnProperty.call(PLACES, plan.place) ? plan.place : 'classroom', place = PLACES[id], used = {}, seen = {}, notes = [];
    function has(box, key) { return typeof key === 'string' && Object.prototype.hasOwnProperty.call(box, key); }
    function list(x) { return Array.isArray(x) ? x.filter(function (y) { return y && typeof y === 'object'; }) : []; }
    function allowed(name) { return has(PROPS, name) && PROPS[name][1] <= oldest(age); }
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
  function oldest(age) { return age === '6-8' ? 8 : age === '9-10' ? 10 : age ? 12 : 12; }

  function svg(placeId, options) {
    var place = PLACES[placeId], o = options || {};
    if (!place) return '';
    var plan = o.plan || { people: place.cast || [], props: [], remove: [] }, changes = o.changes || {}, used = o.used || {}, taken = {}, tags = '';
    plan.props.forEach(function (p) { taken[p.spot] = true; });
    function put(first) {
      var t = Object.assign({}, first, (changes.things || {})[first.id]), spot = t.spot ? findSpot(place, t.spot) : [t.x, t.y, 1];
      if (t.tag && !used[t.id]) tags += tag(t);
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
          if (spot[3] === 'desk' && !sitting[s]) out += thing(s, at(spot[0], spot[1] + 236 * spot[2], 0, ITEMS.desk(), spot[2])); // a desk nobody is using
        }
        return out + many(cast, function (first) { var p = Object.assign({}, first, (changes.people || {})[first.who]), s = place.people[p.spot]; return thing('person-' + p.who, at(s[0], s[1], 0, person(p, s), p.who === 'teacher' ? 1 : s[2])); });
      }
      return gone(t.id) || (t.also && gone(t.also)) ? '' : put(t);
    }) + props(false);
    return '<svg class="kidventure-scene" viewBox="0 0 1200 900" role="group" aria-label="' + place.where + '" xmlns="http://www.w3.org/2000/svg">' + place.room() + art + tags + '</svg>';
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

  var BOOKS = [
    { name: 'Seeds', color: MINT, pages: [['A seed sleeps in the soil.', '#DDF1FD', function () { return flat('M-100 70V6H100V70Z', BROWN) + '<ellipse cx="0" cy="36" rx="12" ry="16" fill="#F0CFA0" stroke="' + INK + '" stroke-width="4.5"/>' + dot(66, -40, 16, YELLOW, 4) + line('M-100 6H100', 4.5); }], ['Water and sun help it grow.', '#DDF1FD', function () { return flat('M-100 70V36H100V70Z', BROWN) + line('M-100 36H100', 4.5) + line('M0 36V-20M0 14Q-22 14 -28 -4M0 4Q22 4 28 -14', 5, GREEN) + flower(0, -32, PINK, 1) + dot(66, -40, 16, YELLOW, 4) + shape('M-66 -44C-76 -28 -75 -18 -66 -18C-57 -18 -56 -28 -66 -44Z', SKY, 4); }]] },
    { name: 'Rain', color: SKY, pages: [['Tiny drops make a cloud.', '#EAF4FD', function () { return cloud(0, -8, 1.4) + dot(-24, 46, 5, SKY, 3.4) + dot(2, 54, 5, SKY, 3.4) + dot(28, 46, 5, SKY, 3.4); }], ['The drops fall. It is raining!', '#DCE9F8', function () { return cloud(0, -34, 1.2) + line('M-40 8L-46 26M-12 8L-18 26M16 8L10 26M44 8L38 26', 6, BLUE) + '<ellipse cx="0" cy="54" rx="60" ry="10" fill="' + SKY + '" stroke="' + INK + '" stroke-width="4"/>'; }]] },
    { name: 'Space', color: PLUM, pages: [['A rocket flies up, up, up.', '#CFC6F0', function () { return rocket(0, 2, 20, 1.15) + at(-64, -34, 0, shape(STAR, YELLOW, 4), 0.7) + at(66, 36, 0, shape(STAR, YELLOW, 4), 0.6); }], ['This planet has a big ring.', '#CFC6F0', function () { return dot(0, 0, 34, ORANGE) + '<ellipse cx="0" cy="4" rx="62" ry="15" transform="rotate(-14 0 4)" fill="none" stroke="' + INK + '" stroke-width="13"/><ellipse cx="0" cy="4" rx="62" ry="15" transform="rotate(-14 0 4)" fill="none" stroke="' + YELLOW + '" stroke-width="5.5"/>' + flat('M-32 -11A34 34 0 0 1 32 -11Q0 8 -32 -11Z', ORANGE); }]] }
  ];

  function button(attr, label, art) { return '<g ' + attr + ' class="zoom-tap" role="button" tabindex="0" aria-label="' + label + '">' + art + '</g>'; }
  function near(e, picture) { var p = picture.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(picture.getScreenCTM().inverse()); }

  var CLOSEUPS = {
    // Share six apples between two baskets, on the board. You can also draw.
    sharing: {
      title: 'The board', hello: 'Put the apples in the baskets. Can you make it fair?',
      art: function () {
        return backdrop('#EFF9F3', '#E7F5ED') + box(40, 34, 1120, 800, 34, MINT) + '<g class="board-page"><rect x="78" y="72" width="1044" height="724" rx="16" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/><g class="board-ink"></g></g>' +
          '<g class="zoom-stuff"></g>' + box(20, 806, 1160, 40, 20, MINT) + pens(300, 772);
      },
      start: function (z) {
        var where = [0, 0, 0, 0, 0, 0], stuff = z.picture.querySelector('.zoom-stuff'), drag = null;
        function count(n) { return where.filter(function (w) { return w === n; }).length; }
        function spot(i) {
          if (!where[i]) return [250 + i * 140, 210];
          var order = where.slice(0, i).filter(function (w) { return w === where[i]; }).length;
          return [(where[i] === 1 ? 360 : 840) + [-74, 0, 74, -38, 38, 0][order], [512, 512, 512, 448, 448, 384][order]];
        }
        function basket(x, n) { return '<g class="front">' + at(x, 690, 0, ITEMS.basket({}) + box(-19, -44, 38, 36, 9, PAPER, 3) + words(0, -16, 28, n), 2) + '</g>'; }
        function paint(focus) {
          stuff.innerHTML = many(where, function (w, i) { var s = spot(i); return button('data-apple="' + i + '"', 'Apple ' + (i + 1) + (w ? ', in basket ' + w : ''), '<g transform="translate(' + s + ')">' + apple(0, 0, 1.75) + '</g>'); }) + basket(360, count(1)) + basket(840, count(2));
          if (focus !== undefined) stuff.querySelector('[data-apple="' + focus + '"]').focus({ preventScroll: true });
        }
        function put(i, place, focus) {
          where[i] = place; paint(focus ? i : undefined);
          var left = count(0), a = count(1), b = count(2);
          if (left) z.say(left === 6 ? 'Put the apples in the baskets.' : left === 1 ? 'One more apple to go.' : left + ' more apples to go.', 'smile');
          else if (a === b) z.say('Three and three. Both baskets are the same!', 'excited');
          else z.say('One basket has ' + Math.max(a, b) + ' and one has ' + Math.min(a, b) + '. What can we move?', 'thinking');
          if (!left) z.room({ things: { 'basket-1': { apples: a }, 'basket-2': { apples: b } }, people: a === b ? { kai: { mood: 'happy', arms: 'cheer' } } : { kai: { mood: 'confused', arms: 'chin' } } });
        }
        paint();
        drawing(z.picture);
        z.on('pointerdown', function (e) { var g = e.target.closest('[data-apple]'); if (!g) return; e.preventDefault(); drag = { i: +g.dataset.apple, g: g, from: near(e, z.picture), moved: false }; stuff.insertBefore(g, null); z.picture.setPointerCapture(e.pointerId); });
        z.on('pointermove', function (e) { if (!drag) return; var p = near(e, z.picture); drag.to = p; if (Math.hypot(p.x - drag.from.x, p.y - drag.from.y) > 14) drag.moved = true; if (drag.moved) drag.g.setAttribute('transform', 'translate(' + (p.x - drag.from.x) + ' ' + (p.y - drag.from.y) + ')'); });
        z.on('pointerup', function () { if (!drag) return; var d = drag; drag = null; put(d.i, d.moved ? (d.to.y > 330 ? (d.to.x < 600 ? 1 : 2) : 0) : (where[d.i] + 1) % 3); });
        z.on('pointercancel', function () { if (drag) { drag = null; paint(); } });
        z.keys(function (g) { if (g.dataset.apple) put(+g.dataset.apple, (where[+g.dataset.apple] + 1) % 3, true); else pickPen(g); });
      }
    },

    // Look at what the children made
    classWork: {
      title: 'The soft board', hello: 'Look what the class made. Tap one to see it.',
      art: function () {
        return backdrop('#F6F0FD', '#F1E9FB') + box(40, 40, 1120, 820, 34, WOOD_DARK) + box(76, 76, 1048, 748, 14, '#F8E2C4') +
          many(CLASS_WORK, function (w, i) { return button('data-card="' + i + '"', w.what, card(w, 256 + (i % 3) * 344, 268 + Math.floor(i / 3) * 370, [-3, 2, -2, 3, -2, 2][i], 1.32)); }) + '<g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var top = z.picture.querySelector('.zoom-stuff'), last = null;
        function press(g) {
          if (g.dataset.card) { last = g; var w = CLASS_WORK[+g.dataset.card]; top.innerHTML = '<rect width="1200" height="900" fill="' + INK + '" opacity=".45"/>' + button('data-shut="1"', w.what + ' Tap to close', '<g class="card-big">' + card(w, 600, 450, 0, 4) + '</g>'); top.firstChild.setAttribute('data-shut', 1); z.say(w.what, 'happy'); top.querySelector('.zoom-tap').focus({ preventScroll: true }); }
          else { top.innerHTML = ''; z.say('Tap another one.', 'smile'); if (last) last.focus({ preventScroll: true }); }
        }
        z.on('click', function (e) { var g = e.target.closest('[data-card], [data-shut]'); if (g) press(g); });
        z.keys(press);
      }
    },

    // One poster, one red marker, four children. Pick who goes, then colour one part.
    poster: {
      title: 'The poster', hello: 'There is only one red marker. Tap a child, then tap a part to colour.',
      art: function () {
        function part(id, label, art) { return '<g class="zoom-tap pencil-part" data-colour="' + id + '" role="button" tabindex="0" aria-label="Colour the ' + label + '">' + art + '</g>'; }
        var f = function (x, y) { return dot(x, y, 26, RED, 0) + many([0, 72, 144, 216, 288], function (a) { return at(x, y, a, '<ellipse cx="0" cy="-26" rx="15" ry="19" fill="' + RED + '" stroke="' + INK + '" stroke-width="4.5"/>'); }); };
        return backdrop(WOOD, '#E7C195') + at(600, 318, 0, shape('M-540 -286Q-260 -294 0 -286T540 -290L534 268Q260 276 0 268T-536 272Z', PAPER)) +
          flat('M74 580V470Q280 420 480 462T860 456T1126 462V580Z', MINT) + line('M74 470Q280 420 480 462T860 456T1126 462', 5) +
          box(480, 270, 240, 206, 4, CREAM, 5) + box(516, 306, 54, 50, 6, SKY, 5) + box(630, 306, 54, 50, 6, SKY, 5) + line('M600 152V84', 5) + dot(160, 130, 44, YELLOW, 5) + line('M250 540V450M940 540V446', 6, GREEN) + line('M900 250Q960 330 930 400', 4) +
          part('roof', 'roof', shape('M448 274L600 152L752 274Z', RED, 5)) + part('flag', 'flag', shape('M600 84L672 106L600 128Z', RED, 5)) + part('door', 'door', box(568, 376, 64, 100, 8, RED, 5)) +
          part('kite', 'kite', shape('M900 90L968 162L900 254L832 162Z', RED, 5)) + part('flower-1', 'first flower', f(250, 440)) + part('flower-2', 'second flower', f(940, 434)) + '<g class="front">' + dot(250, 440, 15, YELLOW, 4.5) + dot(940, 434, 15, YELLOW, 4.5) + '</g><g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var kids = ['kai', 'zuri', 'mika', 'ravi'], turns = { kai: 0, zuri: 0, mika: 0, ravi: 0 }, now = null, stuff = z.picture.querySelector('.zoom-stuff');
        function name(k) { return z.names[k] || (root.KidventureKids.list.filter(function (x) { return x.id === k; })[0] || {}).name; }
        function waiting() { return kids.filter(function (k) { return !turns[k]; }); }
        function paint(focus) {
          var most = Math.max.apply(null, kids.map(function (k) { return turns[k]; }));
          stuff.innerHTML = many(kids, function (k, i) {
            var x = 180 + i * 280, mood = turns[k] ? 'happy' : most > 1 ? 'sad' : 'smile';
            return button('data-kid="' + k + '" aria-pressed="' + (now === k) + '"', name(k) + (turns[k] ? ', had a turn' : ', still waiting'), '<circle cx="' + x + '" cy="752" r="122" fill="' + (now === k ? YELLOW : PAPER) + '" stroke="' + INK + '" stroke-width="5"/>' + at(x, 752, 0, root.KidventureKids.draw(k, { mood: mood, place: 'face', mark: false }), 0.86) + (now === k ? at(x + 112, 846, 14, markerPen('#E85D5D'), 1.7) : ''));
          });
          if (focus) stuff.querySelector('[data-kid="' + focus + '"]').focus({ preventScroll: true });
        }
        function press(g, key) {
          if (g.dataset.kid) { now = g.dataset.kid; paint(key && now); z.say(turns[now] && waiting().length ? name(now) + ' had a turn. Is someone still waiting?' : name(now) + ' has the marker. Tap a part to colour.', turns[now] && waiting().length ? 'thinking' : 'smile'); return; }
          if (!g.dataset.colour || g.classList.contains('is-coloured')) return;
          if (!now) { z.say('Who goes first? Tap a child.', 'smile'); return; }
          g.classList.add('is-coloured'); turns[now]++; now = null; paint();
          var left = waiting(), done = !z.picture.querySelector('[data-colour]:not(.is-coloured)');
          if (!left.length) { z.say(done ? 'The poster is done, and everyone helped!' : 'Everyone had a turn!', 'excited'); z.room({ people: { kai: { mood: 'happy' }, zuri: { mood: 'happy' }, mika: { mood: 'happy' }, ravi: { mood: 'happy', arms: 'cheer' } } }); }
          else if (done) z.say('The poster is done. But ' + left.map(name).join(' and ') + ' did not get a turn.', 'worried');
          else z.say('Nice! Who goes next?', 'happy');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },

    // Pick up the can and hold it over the pot
    plant: {
      title: 'The plant', hello: 'Pick up the can. Hold it over the pot.',
      art: function () {
        return '<rect width="1200" height="900" fill="' + PEACH + '"/>' + box(60, 40, 1080, 700, 30, SKY, 6) + flat('M640 250A40 40 0 0 1 664 180A60 60 0 0 1 770 156A50 50 0 0 1 846 206A24 24 0 0 1 846 250Z', WHITE) + dot(210, 170, 58, YELLOW, 0) + flat('M64 736V560Q260 470 470 560T1136 530V736Z', MINT) + flat('M560 736Q760 560 1136 620V736Z', GREEN) + line('M600 44V736M64 330H1136', 26) + line('M600 44V736M64 330H1136', 16, PEACH) + box(60, 40, 1080, 700, 30, 'none', 6) + box(10, 726, 1180, 70, 30, PEACH, 6) +
          '<g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var stage = z.state.plant || 0, home = [880, 730], can = home.slice(), pour = null, drag = null, auto = 0, stuff = z.picture.querySelector('.zoom-stuff');
        stuff.innerHTML = '<g class="pot"></g><g class="drops"></g>' + button('data-can="1"', 'Pick up the can and water the plant', '<g class="can"></g>');
        var pot = stuff.querySelector('.pot'), drops = stuff.querySelector('.drops'), art = stuff.querySelector('.can');
        function paint() {
          pot.innerHTML = at(350, 730, 0, ITEMS.growing({ stage: stage }), 2.6);
          art.setAttribute('transform', 'translate(' + can + ') rotate(' + (pour ? -26 : 0) + ')'); if (!art.firstChild) art.innerHTML = at(0, 0, 0, ITEMS.wateringCan(), 2.4);
          drops.innerHTML = pour ? at(can[0] - 262, can[1] - 34, 0, many([[0, 0], [-16, 34], [14, 44], [-4, 78], [12, 100]], function (d) { return '<path class="drop" d="M' + d[0] + ' ' + d[1] + 'v16" stroke="' + BLUE + '" stroke-width="9" stroke-linecap="round"/>'; })) : '';
        }
        function grow() {
          if (stage < 3) stage++;
          z.state.plant = stage; paint();
          z.say(['', 'A little sprout! Keep going.', 'It is getting taller.', 'It took time, and now it is a flower!'][stage], stage === 3 ? 'excited' : 'happy');
          z.room({ things: { sprout: { stage: stage } } });
          if (stage === 3) stop();
        }
        function stop() { clearInterval(pour); pour = null; paint(); }
        function check() { var over = can[0] > 480 && can[0] < 740 && can[1] < 640 && stage < 3; if (over && !pour) { pour = setInterval(grow, 1000); z.say('That is it. Keep pouring.', 'smile'); } else if (!over && pour) stop(); }
        paint();
        if (stage === 3) z.say('Your flower is all grown.', 'happy');
        z.on('pointerdown', function (e) { if (!e.target.closest('[data-can]') || auto) return; e.preventDefault(); var p = near(e, z.picture); drag = { x: p.x - can[0], y: p.y - can[1], start: p }; z.picture.setPointerCapture(e.pointerId); });
        z.on('pointermove', function (e) { if (!drag) return; var p = near(e, z.picture); if (Math.hypot(p.x - drag.start.x, p.y - drag.start.y) > 14) drag.moved = true; can = [Math.min(1080, Math.max(330, p.x - drag.x)), Math.min(730, Math.max(300, p.y - drag.y))]; check(); paint(); });
        function drop() { if (!drag) return; var tap = !drag.moved; drag = null; stop(); can = home.slice(); paint(); if (tap) byItself(); }
        function byItself() { if (auto || stage === 3) return; can = [610, 520]; check(); paint(); auto = setTimeout(function () { auto = 0; stop(); can = home.slice(); paint(); }, 1150); }
        z.on('pointerup', drop); z.on('pointercancel', drop);
        z.keys(byItself);
        z.end(function () { clearInterval(pour); clearTimeout(auto); });
      }
    },

    // Take a book from the shelf
    books: {
      title: 'The books', hello: 'Pick a book. It may give you an idea.',
      art: function () {
        return backdrop('#FFF8F0', '#FFF3E6') + box(60, 60, 1080, 780, 36, PEACH, 6) + box(110, 110, 980, 640, 14, '#C99C86', 5) + box(70, 730, 1060, 44, 16, PEACH, 6) +
          many(BOOKS, function (b, i) { var x = 330 + i * 270; return button('data-book="' + i + '"', 'Read the book about ' + b.name, box(x - 105, 300, 210, 432, 16, b.color, 6) + line('M' + (x - 72) + ' 302V730', 5) + box(x - 48, 350, 134, 62, 14, PAPER, 5) + words(x + 19, 393, 36, b.name) + at(x + 18, 560, 0, box(-70, -78, 140, 156, 12, PAPER, 5) + '<g transform="scale(.66)">' + b.pages[1][2]() + '</g>')); }) + '<g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var top = z.picture.querySelector('.zoom-stuff'), last = null;
        function page(p, x) {
          var w = p[0].split(' '), half = Math.ceil(w.length / 2);
          return at(x, 380, 0, box(-100, -70, 200, 140, 8, p[1], 2.4) + p[2]() + box(-100, -70, 200, 140, 8, 'none', 2.4), 2.15) + words(x, 610, 36, w.slice(0, half).join(' ')) + words(x, 656, 36, w.slice(half).join(' '));
        }
        function press(g) {
          if (g.dataset.book) { last = g; var b = BOOKS[+g.dataset.book]; top.innerHTML = '<rect data-shut="1" width="1200" height="900" fill="' + INK + '" opacity=".45"/>' + button('data-shut="1"', b.pages[0][0] + ' ' + b.pages[1][0] + ' Tap to close', '<g class="card-big">' + box(50, 150, 1100, 610, 26, b.color, 6) + shape('M600 190Q340 160 80 180V720Q340 700 600 730Q860 700 1120 720V180Q860 160 600 190Z', PAPER, 5) + line('M600 190V730', 5) + page(b.pages[0], 340) + page(b.pages[1], 860) + '</g>'); z.say(+g.dataset.book ? 'Good choice. Tap the book to close it.' : 'Pictures make it easy to see. That gives me an idea!', +g.dataset.book ? 'smile' : 'excited'); top.querySelector('.zoom-tap').focus({ preventScroll: true }); }
          else { top.innerHTML = ''; z.say('Pick another book, or go back.', 'smile'); if (last) last.focus({ preventScroll: true }); }
        }
        z.on('click', function (e) { var g = e.target.closest('[data-book], [data-shut]'); if (g) press(g); });
        z.keys(press);
      }
    }
  };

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
  function play(box, placeId, options) {
    var o = Object.assign({}, options), place = PLACES[placeId], state = {}, changes = { people: {}, things: {} }, used = {}, inside = null, calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches, alive = true;
    function say(words, mood) { if (o.onSay) o.onSay(words, mood || 'smile'); }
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
      if (!t || picture.classList.contains('zooming')) return;
      used[id] = true;
      var tag = picture.querySelector('.scene-tag[data-tap="' + id + '"]'); if (tag) tag.remove();
      var g = picture.querySelector('[data-thing="' + id + '"]');
      if (t.zoom) { zoom(t, picture); return; }
      if (id === 'globe') { var land = g.querySelector('.globe-land'); land.classList.remove('is-spinning'); void land.getBoundingClientRect(); land.classList.add('is-spinning'); }
      if (id === 'door') { state.open = !state.open; g.classList.toggle('is-open', state.open); }
      if (o.onTap) o.onTap(id, state.open);
    }
    function zoom(t, picture) {
      picture.style.transformOrigin = (t.tag[0] / 12) + '% ' + (t.tag[1] / 9) + '%';
      picture.classList.add('zooming');
      setTimeout(function () { if (alive && picture.isConnected) enter(t); }, calm ? 0 : 380);
    }
    function enter(t) {
      var c = CLOSEUPS[t.zoom], ends = [];
      box.innerHTML = '<svg class="kidventure-scene zoom-in" viewBox="0 0 1200 900" role="group" aria-label="' + c.title + '" xmlns="http://www.w3.org/2000/svg">' + c.art() + '</svg>';
      var picture = box.querySelector('svg');
      inside = { thing: t.id, ends: ends };
      if (o.onZoom) o.onZoom(c.title);
      say(c.hello, 'smile');
      c.start({
        picture: picture, say: say, state: state, names: o.names || {}, room: merge,
        on: function (name, run) { picture.addEventListener(name, run); },
        keys: function (run) { picture.addEventListener('keydown', function (e) { var g = e.target.closest('.zoom-tap'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); run(g); } }); },
        end: function (run) { ends.push(run); }
      });
    }
    function leave() { if (!inside) return ''; var id = inside.thing; inside.ends.forEach(function (run) { run(); }); inside = null; if (o.onZoom) o.onZoom(''); return id; }
    draw();
    return {
      back: function () { var id = leave(); if (!id) return; var picture = draw(true), g = picture.querySelector('[data-thing="' + id + '"]'); if (g) g.focus({ preventScroll: true }); },
      change: function (more, plan) { merge(more); if (plan) o.plan = plan; if (!inside) draw(); },
      stop: function () { alive = false; leave(); }
    };
  }

  // ---------------------------------------------------------------
  // WORDS FOR THE AI
  // ---------------------------------------------------------------
  var AGE_RULES = {
    '6-8': 'Age 6 to 8. One small problem. One feeling. Very short sentences and everyday words.',
    '9-10': 'Age 9 to 10. One problem with two sides. Children in the story can want different things.',
    '11-12': 'Age 11 to 12. A richer problem with a hidden reason, a trade-off and a result later on. Still plain words.'
  };
  // What is in this room and what the AI may add. Goes into the AI's instructions.
  function forAI(placeId, age) {
    var place = PLACES[placeId], kids = root.KidventureKids;
    if (!place) return '';
    function spots(group) { return Object.keys(place.spots[group] || {}).join(', ') || 'none'; }
    function names(kind) { return Object.keys(PROPS).filter(function (n) { return PROPS[n][0] === kind && PROPS[n][1] <= oldest(age); }).map(function (n) { return n + ' (' + PROPS[n][2] + ')'; }).join('; '); }
    return 'ROOM: ' + placeId + ' - ' + place.where + '.\n' +
      'SKILLS THIS STORY MUST TEACH: ' + place.skills.join(', ') + '. Whatever the child answers, bring the story back to these skills in the next step. Do not drag it out.\n' +
      'READER: ' + (AGE_RULES[age] || AGE_RULES['9-10']) + '\n' +
      'ALREADY IN THE ROOM: ' + place.things.filter(function (t) { return t.id !== 'people'; }).map(function (t) { return t.id + (t.zoom || t.tap ? ' (the child can tap it)' : ''); }).join(', ') + '.\n' +
      'PEOPLE: teacher; ' + (kids ? kids.list.map(function (k) { return k.id + ' (' + k.about + ')'; }).join('; ') : '') + '.\n' +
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

  root.TeacherScenes = {
    places: Object.keys(PLACES).map(function (id) { var p = PLACES[id]; return { id: id, bubble: p.bubble, skill: p.skill, title: p.title, where: p.where, skills: p.skills }; }),
    props: Object.keys(PROPS).map(function (id) { return { id: id, kind: PROPS[id][0], age: PROPS[id][1], about: PROPS[id][2] }; }),
    prop: function (id) { return ITEMS[id] ? ITEMS[id]({}) : ''; },
    teacherFace: teacherFace, teacherMoods: Object.keys(TEACHER_MOODS),
    svg: svg, play: play, checkPlan: checkPlan, forAI: forAI, artPrompt: artPrompt, checkArt: checkArt
  };
})(typeof window !== 'undefined' ? window : this);
