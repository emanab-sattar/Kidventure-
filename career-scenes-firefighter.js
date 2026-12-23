// Career Quest: Firefighter scenes, characters, props, and interactive rooms.
// Matches the plain JS drawing style of career-scenes-teacher.js.
// Reuses window.KidventureKids, window.CareerProps, window.TeacherScenes.prop,
// and window.buildCareerOwlSvg (Captain Tala from career-data.js).
(function (root) {
  'use strict';

  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', CREAM = '#FFF3DC';
  var CORAL = '#DA8E8B', CORAL_LIGHT = '#F59A90';
  var YELLOW = '#FFE799', GOLD = '#FFD35C', AMBER = '#E4B944';
  var BEIGE = '#E5CFB5', WOOD = '#EBC79C', WOOD_DARK = '#D6A97A', PEACH = '#FBD0AC', BROWN = '#B98A66';
  var SKY = '#BFE3FB', BLUE = '#8FB1EE', SLATE = '#7F7599';
  var MINT = '#A5E3C1', TEAL = '#7FCFC8';

  var count = 0;
  function uid(prefix) { return (prefix || 'fire') + '-' + (++count); }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shape(d, fill, width) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (width || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function line(d, width, color) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (width || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function flat(d, fill, op) { return '<path d="' + d + '" fill="' + fill + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }
  function dot(x, y, r, fill, width) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (width === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (width || 4.5) + '"') + '/>'; }
  function box(x, y, w, h, r, fill, width) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"' + (width === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (width || 4.5) + '"') + '/>'; }
  function at(x, y, turn, art, size) { return '<g transform="translate(' + x + ' ' + y + ')' + (turn ? ' rotate(' + turn + ')' : '') + (size && size !== 1 ? ' scale(' + size + ')' : '') + '">' + art + '</g>'; }
  function shadow(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + Math.max(7, w * 0.08) + '" fill="' + INK + '" opacity=".12"/>'; }
  function words(x, y, size, text, color) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="' + size + '" text-anchor="middle" fill="' + (color || INK) + '">' + esc(text) + '</text>'; }
  function many(list, fn) { return list.map(fn).join(''); }

  var STAR = 'M0 -15L4.6 -5L15 -4L7 3.4L9.4 14L0 8.4L-9.4 14L-7 3.4L-15 -4L-4.6 -5Z';

  // ---------------------------------------------------------------
  // PROPS
  // Only the two Firefighter props not already in CareerProps or
  // TeacherScenes.prop live here. Everything else is reused directly.
  // ---------------------------------------------------------------
  var PROPS = {
    firefighterHelmet: [
      'small', 0, 'firefighter helmet',
      '<path d="M22 66C20 34 36 18 50 18C64 18 80 34 78 66Z" fill="#DA8E8B" stroke="#514168" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M12 68C18 58 82 58 88 68C89 75 76 74 50 72C24 74 11 75 12 68Z" fill="#DA8E8B" stroke="#514168" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="42" y="28" width="16" height="22" rx="4" fill="#FFE799" stroke="#514168" stroke-width="3.4"/>' +
      '<path d="M32 34Q34 26 42 24" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>'
    ],
    hoseNozzle: [
      'small', 0, 'hose nozzle',
      '<rect x="38" y="42" width="24" height="48" rx="6" fill="#FFD35C" stroke="#514168" stroke-width="4"/>' +
      '<path d="M32 42H68L62 20H38Z" fill="#DA8E8B" stroke="#514168" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M44 52V78" fill="none" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round" opacity=".75"/>'
    ]
  };

  var HAND_SCALES = {
    clipboard: 0.56,
    walkieTalkie: 0.68,
    radio: 0.68,
    flashlight: 0.64,
    firefighterHelmet: 0.72,
    helmet: 0.72,
    mug: 0.56,
    toyCar: 0.54,
    toy: 0.54,
    hoseNozzle: 0.66,
    nozzle: 0.66,
    tablet: 0.52
  };
  var HAND_ALIASES = {
    radio: 'walkieTalkie',
    helmet: 'firefighterHelmet',
    toy: 'toyCar',
    nozzle: 'hoseNozzle'
  };

  function prop(id, opts) {
    var o = opts || {};
    var scale = o.scale || 1;
    var p = PROPS[id] || (root.CareerProps && root.CareerProps[id]);
    if (p) {
      var k = scale * (p[0] === 'floor' ? 1.9 : 1.1);
      return '<g transform="scale(' + k + ') translate(-50 -94)" stroke-linejoin="round" stroke-linecap="round">' + p[3] + '</g>';
    }
    if (root.TeacherScenes && typeof root.TeacherScenes.prop === 'function') {
      var tArt = root.TeacherScenes.prop(id);
      if (tArt) return scale === 1 ? tArt : at(0, 0, 0, tArt, scale);
    }
    return '';
  }

  function handProp(id, customScale) {
    var canonical = HAND_ALIASES[id] || id;
    var sc = customScale || HAND_SCALES[id] || HAND_SCALES[canonical] || 0.58;
    return prop(canonical, { scale: sc });
  }

  // ---------------------------------------------------------------
  // CHARACTERS
  // Captain Tala uses buildCareerOwlSvg from career-data.js.
  // Mika uses KidventureKids from kidventure-kids.js.
  // Adults (Nadia, Mateo, Amara, Dev) match KidventureKids style
  // with taller proportions and smaller head scale (0.84).
  // ---------------------------------------------------------------
  var HUMAN_MOODS = {
    smile:     { label: 'Smiling',   look: [0, 0],   mouth: 'smile', arms: 'down' },
    happy:     { label: 'Happy',     eyes: 'closed', mouth: 'smile', arms: 'cheer' },
    excited:   { label: 'Excited',   look: [4, -4],  mouth: 'open',  brows: 'up',      arms: 'raise' },
    confused:  { label: 'Confused',  look: [5, -4],  mouth: 'small', brows: 'uneven',  arms: 'chin' },
    thinking:  { label: 'Thinking',  look: [5, -7],  mouth: 'side',  arms: 'chin' },
    surprised: { label: 'Surprised', look: [0, 0],   pupil: 0.74,    mouth: 'gasp',    brows: 'up',      arms: 'cheer' },
    worried:   { label: 'Worried',   look: [-4, 4],  mouth: 'wavy',  brows: 'worried', arms: 'hold' },
    sad:       { label: 'Sad',       look: [0, 6],   mouth: 'frown', brows: 'worried', arms: 'down' },
    proud:     { label: 'Proud',     look: [0, -2],  mouth: 'grin',  brows: 'up',      arms: 'hips' }
  };

  var HUMAN_MOUTHS = {
    smile: function () { return line('M-10 41Q0 51 10 41', 4); },
    side:  function () { return line('M-3 44Q6 48 13 40', 4); },
    small: function () { return shape('M-6 45C-6 38 7 38 7 45C7 51 -6 51 -6 45Z', '#B5566A', 3.6); },
    gasp:  function () { return shape('M-9 47C-9 35 9 35 9 47C9 60 -9 60 -9 47Z', '#B5566A', 3.8); },
    open:  function () { return shape('M-15 38Q0 43 15 38C15 52 9 59 0 59C-9 59 -15 52 -15 38Z', '#B5566A', 3.8) + '<path d="M-8 53Q0 47 8 53Q5 57 0 57Q-5 57 -8 53Z" fill="#F9A9B4"/>'; },
    grin:  function () { return shape('M-16 39Q0 44 16 39C15 49 9 54 0 54C-9 54 -15 49 -16 39Z', WHITE, 3.8); },
    frown: function () { return line('M-9 49Q0 40 9 49', 4); },
    wavy:  function () { return line('M-12 46Q-8 41 -4 46T4 46T12 45', 3.8); }
  };

  var HUMAN_BROWS = {
    up:      'M-46 -29Q-36 -37 -25 -32M46 -29Q36 -37 25 -32',
    uneven:  'M-47 -23Q-37 -30 -25 -26M24 -33Q36 -39 47 -30',
    worried: 'M-48 -21Q-38 -24 -26 -31M48 -21Q38 -24 26 -31'
  };

  var ADULT_ARMS = {
    down:       { left: ['M-42 66Q-68 96 -62 134', -62, 138], right: ['M42 66Q68 96 62 134', 62, 138] },
    raise:      { left: ['M-42 66Q-68 96 -62 134', -62, 138], right: ['M42 68Q104 72 122 14', 124, 6] },
    pointRight: { left: ['M-42 66Q-68 96 -62 134', -62, 138], right: ['M42 70Q92 78 134 52', 142, 48] },
    pointLeft:  { left: ['M-42 70Q-92 78 -134 52', -142, 48], right: ['M42 66Q68 96 62 134', 62, 138] },
    wave:       { left: ['M-42 66Q-68 96 -62 134', -62, 138], right: ['M42 68Q106 86 120 38', 122, 30] },
    chin:       { left: ['M-42 68Q-94 114 -34 62', -26, 54],  right: ['M42 66Q68 96 34 116', 26, 118] },
    cheer:      { left: ['M-42 68Q-86 86 -66 26', -66, 18],   right: ['M42 68Q86 86 66 26', 66, 18] },
    hold:       { left: ['M-42 66Q-64 98 -22 106', -14, 106], right: ['M42 66Q64 98 22 106', 14, 106] },
    hips:       { left: ['M-42 66Q-92 88 -52 118', -48, 120], right: ['M42 66Q92 88 52 118', 48, 120] }
  };

  var ADULTS = {
    nadia: {
      name: 'Mom (Nadia)',
      skin: '#E0AC84', blush: '#EC937D', hair: '#7D575E', glasses: true,
      sleeve: TEAL, pants: '#7D8AB8', shoes: BROWN,
      delay: '0.7s',
      backHair: function (c) {
        return dot(0, -108, 25, c) + line('M-11 -118C-2 -128 14 -126 16 -112', 3.4) +
          shape('M-84 -6C-96 22 -90 54 -70 66L-58 34ZM84 -6C96 22 90 54 70 66L58 34Z', c);
      },
      frontHair: function (c) {
        return shape('M-86 12C-97 -38 -70 -90 0 -91C70 -90 97 -38 86 12C80 0 76 -14 73 -28C38 -28 6 -39 -12 -60C-26 -40 -48 -28 -73 -26C-76 -12 -80 0 -86 12Z', c) +
          line('M-12 -60C-6 -74 6 -82 22 -86M32 -74C48 -68 62 -58 68 -46', 3.4);
      },
      wear: function () {
        return box(-56, 42, 112, 124, 14, TEAL, 0) +
          shape('M-18 42H18L14 166H-14Z', PAPER, 3.6) +
          shape('M-44 106H44L40 166H-40Z', CREAM, 3.6) +
          line('M-44 106H-28M44 106H28', 4, INK);
      }
    },
    mateo: {
      name: 'Mateo',
      skin: '#C88B63', blush: '#DF7F67', hair: '#5E4B68',
      sleeve: CORAL, pants: '#796E92', stripe: YELLOW, shoes: INK,
      delay: '1.6s',
      frontHair: function (c) {
        return shape('M-86 8C-98 -22 -92 -62 -64 -82C-40 -99 24 -102 64 -82C92 -66 98 -24 86 8C79 -4 76 -18 74 -30C40 -44 -20 -46 -74 -30C-76 -18 -79 -4 -86 8Z', c) +
          line('M-46 -70C-18 -84 18 -84 48 -70', 3.4);
      },
      wear: function () {
        return box(-56, 42, 112, 124, 14, CORAL, 0) +
          '<rect x="-56" y="106" width="112" height="14" fill="' + YELLOW + '"/>' +
          '<rect x="-56" y="132" width="112" height="14" fill="' + YELLOW + '"/>' +
          line('M0 44V166', 4) +
          shape('M-22 44Q0 56 22 44L16 62Q0 68 -16 62Z', GOLD, 3.4);
      }
    },
    amara: {
      name: 'Amara',
      skin: '#8F5C46', blush: '#C96D56', hair: '#55445E',
      sleeve: BLUE, pants: '#6C6287', stripe: YELLOW, shoes: INK,
      delay: '2.4s',
      backHair: function (c) {
        return dot(-64, -84, 24, c) + dot(64, -84, 24, c) +
          box(-52, -92, 18, 10, 5, GOLD, 3.2) + box(34, -92, 18, 10, 5, GOLD, 3.2);
      },
      frontHair: function (c) {
        return shape('M-86 10C-97 -38 -74 -88 0 -89C74 -88 97 -38 86 10C79 0 76 -14 73 -27C44 -28 16 -38 0 -56C-16 -38 -44 -28 -73 -27C-76 -14 -79 0 -86 10Z', c) +
          line('M0 -88V-58', 3.4);
      },
      wear: function () {
        return box(-56, 42, 112, 124, 14, BLUE, 0) +
          shape('M-20 44L0 62L20 44', SKY, 3.4) +
          line('M0 62V166', 4) +
          at(24, 86, 0, shape(STAR, GOLD, 3), 0.72) +
          box(-34, 84, 24, 24, 4, SKY, 3.4) +
          '<rect x="-56" y="144" width="112" height="12" fill="' + BEIGE + '"/>' +
          box(-12, 140, 24, 20, 4, GOLD, 3.4);
      }
    },
    dev: {
      name: 'Dev',
      skin: '#E6B489', blush: '#EA8D79', hair: '#5A4866', glasses: true,
      sleeve: CREAM, pants: '#736B8F', shoes: INK,
      delay: '3.1s',
      frontHair: function (c) {
        return shape('M-85 8C-96 -36 -70 -92 0 -92C70 -92 96 -36 85 8C79 -4 76 -16 74 -29C44 -42 -44 -42 -74 -29C-76 -16 -79 -4 -85 8Z', c) +
          line('M-50 -62C-22 -74 22 -74 50 -62', 3.4) +
          line('M-88 8C-94 -58 94 -58 88 8', 6) + box(-98, -8, 16, 30, 8, CORAL, 3.6);
      },
      wear: function () {
        return box(-56, 42, 112, 124, 14, CREAM, 0) +
          shape('M-46 42H-16V166H-46ZM46 42H16V166H46Z', CORAL, 3.6) +
          line('M0 54V166', 4) +
          box(-38, 114, 18, 22, 4, YELLOW, 3.2);
      }
    }
  };

  var OWL_MOODS = {
    smile:     { eyes: [0, 0, 1] },
    happy:     { eyes: 'closed', wings: [38, 38] },
    excited:   { eyes: [0, -1, 1.12], beak: true, brows: 'up', wings: [104, 104] },
    proud:     { eyes: 'closed', wings: [104, 104] },
    thinking:  { eyes: [4, -4, 1], brows: 'uneven', wings: [0, 74] },
    confused:  { eyes: [-4, -4, 1], brows: 'uneven', wings: [28, 28] },
    surprised: { eyes: [0, 0, 0.72], beak: true, brows: 'up', wings: [58, 58] },
    worried:   { eyes: [0, 3, 1], brows: 'worried' },
    sad:       { eyes: [0, 5, 1], brows: 'worried' }
  };
  var OWL_BROWS = {
    up: 'M82 55Q93 45 106 52M134 52Q147 45 158 55',
    uneven: 'M80 60Q92 54 106 58M134 50Q148 40 160 51',
    worried: 'M80 62Q93 58 106 49M134 49Q147 58 160 62'
  };

  function drawKid(id, opts) {
    if (!root.KidventureKids) return '';
    var o = opts || {};
    var arms = o.point === 'right' ? 'raise' : o.point === 'left' ? 'wave' : o.arms;
    var base = root.KidventureKids.draw(id, {
      mood: o.mood || 'smile',
      arms: arms,
      place: o.place || 'stand',
      mark: Boolean(o.mark)
    });
    var skinMatch = base.match(/<path d="M-84 -4C-84 -58[^"]*" fill="([^"]+)"/);
    var skin = (skinMatch && skinMatch[1]) || '#FDE5D3';
    if (o.mood !== 'happy') {
      base = base.replace(
        /<ellipse cx="-?\d+(\.\d+)?" cy="27"/,
        '<g class="fire-blink-closed" style="animation-delay:' + (o.delay || '1.2s') + '">' +
          '<circle cx="-34" cy="6" r="26" fill="' + skin + '"/>' +
          '<path d="M-50 10Q-34 -12 -18 10" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="34" cy="6" r="26" fill="' + skin + '"/>' +
          '<path d="M18 10Q34 -12 50 10" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
        '</g>$&'
      );
    }
    var heldArt = o.holds ? handProp(o.holds) : '';
    var held = heldArt ? at(o.point === 'left' ? 114 : 112, 42, 0, heldArt, 0.85) : '';
    if (o.place === 'face') return base;
    return '<g transform="translate(0 -198)">' + base + held + '</g>';
  }

  function kidFace(id, mood, opts) {
    if (!root.KidventureKids) return '';
    return root.KidventureKids.svg(id, Object.assign({ mood: mood || 'smile', mark: false }, opts))
      .replace(/viewBox="[^"]*"/, 'viewBox="-148 -157 336 368"');
  }

  function drawAdult(id, opts) {
    var ch = ADULTS[id];
    if (!ch) return '';
    var o = opts || {};
    var mood = HUMAN_MOODS[o.mood] || HUMAN_MOODS.smile;
    var look = mood.look || [0, 0];
    var size = 15 * (mood.pupil || 1);

    function ear(side) {
      return dot(side * 86, 16, 14, ch.skin) + line('M' + (side * 93) + ' 10Q' + (side * 85) + ' 14 ' + (side * 89) + ' 22', 3);
    }
    function eyeOpen(x) {
      var px = x + look[0], py = 6 + look[1];
      return dot(x, 6, 24, WHITE) + dot(px, py, size, INK, 0) + dot(px - 5, py - 5.5, size * 0.36, WHITE, 0) + dot(px + 5, py + 5.5, size * 0.17, WHITE, 0);
    }
    function eyeClosed(x) {
      return dot(x, 6, 24, ch.skin, 0) + line('M' + (x - 16) + ' 10Q' + x + ' -12 ' + (x + 16) + ' 10', 4.8);
    }
    var eyes = mood.eyes === 'closed'
      ? line('M-50 10Q-34 -12 -18 10M18 10Q34 -12 50 10', 5)
      : '<g class="fire-blink-open" style="animation-delay:' + (ch.delay || '0.5s') + '">' + eyeOpen(-34) + eyeOpen(34) + '</g>' +
        '<g class="fire-blink-closed" style="animation-delay:' + (ch.delay || '0.5s') + '">' + eyeClosed(-34) + eyeClosed(34) + '</g>';

    var mouth = HUMAN_MOUTHS[o.speaking ? 'open' : mood.mouth]();
    var head =
      (ch.backHair ? ch.backHair(ch.hair) : '') +
      ear(-1) + ear(1) +
      shape('M-80 -6C-80 -58 -44 -84 0 -84C44 -84 80 -58 80 -6C80 44 44 68 0 68C-44 68 -80 44 -80 -6Z', ch.skin) +
      '<g transform="translate(' + (look[0] * 0.45) + ' 5)">' +
        '<ellipse cx="-48" cy="37" rx="11" ry="7" fill="' + ch.blush + '" opacity=".65"/>' +
        '<ellipse cx="48" cy="37" rx="11" ry="7" fill="' + ch.blush + '" opacity=".65"/>' +
        eyes +
        '<ellipse cx="' + (look[0] * 0.4) + '" cy="25" rx="5.5" ry="4" fill="#C9685A"/>' +
        (o.speaking ? '<g class="fire-speak-mouth">' + mouth + '</g>' : mouth) +
        (ch.glasses ? '<g fill="none" stroke="' + INK + '" stroke-width="5.5" stroke-linecap="round"><circle cx="-34" cy="6" r="27"/><circle cx="34" cy="6" r="27"/><path d="M-7 4Q0 1 7 4M-61 3L-74 -1M61 3L74 -1"/></g>' : '') +
      '</g>' +
      at(0, -5, 0, ch.frontHair(ch.hair)) +
      (mood.brows ? '<g transform="translate(' + (look[0] * 0.45) + ' 7)">' + line(HUMAN_BROWS[mood.brows], 4.4) + '</g>' : '') +
      (o.helmet ? at(0, -68, 0, handProp('firefighterHelmet', 1.68)) : '');

    var bodyId = uid('adult-body');
    var torsoPath = 'M-38 44C-50 62 -52 114 -46 164Q0 170 46 164C52 114 50 62 38 44Z';
    var body = '<clipPath id="' + bodyId + '"><path d="' + torsoPath + '"/></clipPath>' +
      '<g clip-path="url(#' + bodyId + ')">' + ch.wear() + '</g>' + shape(torsoPath, 'none');

    var legs =
      shape('M-44 156H44L39 234H8L0 184L-8 234H-39Z', ch.pants) +
      (ch.stripe ? '<rect x="-41" y="208" width="31" height="10" rx="2" fill="' + ch.stripe + '" stroke="' + INK + '" stroke-width="3.2"/><rect x="10" y="208" width="31" height="10" rx="2" fill="' + ch.stripe + '" stroke="' + INK + '" stroke-width="3.2"/>' : '') +
      shape('M-42 248C-44 230 -36 226 -22 228C-10 226 -4 230 -6 248Z', ch.shoes) +
      shape('M6 248C4 230 10 226 22 228C36 226 44 230 42 248Z', ch.shoes);

    var armsKey = o.point === 'left' ? 'pointLeft' : o.point === 'right' ? 'pointRight' : (ADULT_ARMS[o.arms] ? o.arms : mood.arms);
    var armSet = ADULT_ARMS[armsKey] || ADULT_ARMS.down;
    function drawOneArm(a) {
      return '<path d="' + a[0] + '" fill="none" stroke="' + INK + '" stroke-width="29" stroke-linecap="round" stroke-linejoin="round"/>' +
        line(a[0], 21, ch.sleeve) +
        dot(a[1], a[2], 13, ch.skin, 4.2);
    }
    var heldArt = o.holds ? handProp(o.holds) : '';
    var held = '';
    if (heldArt) {
      var holdSide = o.point === 'left' ? armSet.left : armSet.right;
      held = at(holdSide[1], holdSide[2], 0, heldArt, 0.95);
    }

    if (o.place === 'face') return '<g transform="scale(0.9)">' + head + '</g>';
    return '<g transform="translate(0 -248)">' +
      shadow(0, 248, 66) + legs + body +
      at(0, -14, 0, head, 0.84) +
      drawOneArm(armSet.left) +
      drawOneArm(armSet.right) +
      held +
    '</g>';
  }

  function adultFace(id, mood, opts) {
    return '<svg class="kidventure-kid" viewBox="-165 -140 330 246" role="img" aria-label="' + esc((ADULTS[id] || {}).name || '') + '" xmlns="http://www.w3.org/2000/svg">' +
      drawAdult(id, Object.assign({}, opts, { mood: mood, place: 'face' })) + '</svg>';
  }

  function talaDesign() {
    var career = typeof root.getCareerById === 'function' ? root.getCareerById('firefighter') : null;
    return (career && career.mentor && career.mentor.design) || { owl: 'firefighter' };
  }

  function drawTalaArt(mood, opts) {
    if (typeof root.buildCareerOwlSvg !== 'function') return '';
    var o = opts || {};
    var m = OWL_MOODS[mood] || OWL_MOODS.smile;
    var wings = m.wings ? m.wings.slice() : [0, 0];
    if (o.point === 'left' || o.arms === 'pointLeft') wings[0] = 104;
    if (o.point === 'right' || o.arms === 'pointRight' || o.arms === 'raise') wings[1] = 104;
    var art = root.buildCareerOwlSvg(talaDesign());
    var hasBlink = m.eyes !== 'closed';
    function openEye(x) {
      var px = x + m.eyes[0], py = 87 + m.eyes[1], r = 9.5 * m.eyes[2];
      return dot(x, 87, 17, WHITE, 3) + dot(px, py, r, INK, 0) + dot(px - r * 0.42, py - r * 0.42, r * 0.4, WHITE, 0) + dot(px + r * 0.42, py + r * 0.42, r * 0.19, WHITE, 0);
    }
    function closedEye(x) {
      return dot(x, 87, 16.5, '#FFF6EA', 3) + line('M' + (x - 11) + ' 91Q' + x + ' 76 ' + (x + 11) + ' 91', 4.4);
    }
    var eyesHtml = hasBlink
      ? '<g class="fire-blink-open">' + openEye(96) + openEye(144) + '</g><g class="fire-blink-closed">' + closedEye(96) + closedEye(144) + '</g>'
      : line('M85 91Q96 76 107 91', 4.4) + line('M133 91Q144 76 155 91', 4.4);
    var beakSpeak = (m.beak || o.speaking) ? shape('M112 101C111 120 129 120 128 101Z', '#C76B78', 2.8) : '';
    var a = art.indexOf('<circle cx="96" cy="87" r="17"'), b = art.indexOf('<path d="M113 96C116 93');
    if (a > 0 && b > a) {
      art = art.slice(0, a) + eyesHtml + (o.speaking ? '<g class="fire-speak-beak">' + beakSpeak + '</g>' : beakSpeak) + art.slice(b);
    }
    if (wings[0] || wings[1]) {
      art = art
        .replace('class="owl-wing owl-wing-left"', 'transform="rotate(' + wings[0] + ' 68 136)"')
        .replace('class="owl-wing owl-wing-right"', 'transform="rotate(' + (-wings[1]) + ' 172 136)"');
    }
    if (m.brows) art = art.replace(/<\/svg>\s*$/, line(OWL_BROWS[m.brows], 5) + '</svg>');
    if (o.holds) {
      var heldArt = handProp(o.holds);
      if (heldArt) {
        var hx = o.point === 'left' ? 30 : 210;
        art = art.replace(/<\/svg>\s*$/, at(hx, 128, o.point === 'left' ? -12 : 12, heldArt, 0.72) + '</svg>');
      }
    }
    return art.replace(/<path d="M26 202C72 194[^>]*>/, '');
  }

  function talaFace(mood, opts) {
    return drawTalaArt(mood, opts)
      .replace(/viewBox="[^"]*"/, 'viewBox="8 10 224 166"')
      .replace('aria-hidden="true"', 'role="img" aria-label="Captain Tala"');
  }

  function person(p, spot) {
    var sz = (spot && spot[2]) || 1;
    if (p.who === 'tala') {
      return '<g transform="scale(' + sz + ') translate(-120 -218)">' +
        drawTalaArt(p.mood, p).replace('<svg ', '<svg x="-4" y="-14" width="248" height="246" overflow="visible" ') +
      '</g>';
    }
    if (ADULTS[p.who]) return at(0, 0, 0, drawAdult(p.who, p), sz);
    return at(0, 0, 0, drawKid(p.who, p), sz);
  }

  function portrait(who, mood, opts) {
    if (who === 'tala') return talaFace(mood, opts);
    if (ADULTS[who]) return adultFace(who, mood, opts);
    return kidFace(who, mood, opts);
  }

  // ---------------------------------------------------------------
  // SHARED BACKDROP HELPER
  // ---------------------------------------------------------------
  function wallBackdrop(wall, stripe, floorY, floor, boards) {
    var out = '<rect width="1200" height="900" fill="' + wall + '"/>', i;
    for (i = 0; i < 10; i++) out += '<rect x="' + (i * 120 + 60) + '" width="60" height="' + floorY + '" fill="' + stripe + '"/>';
    out += '<rect y="' + floorY + '" width="1200" height="' + (900 - floorY) + '" fill="' + floor + '"/>';
    if (boards === 'planks') {
      for (i = 1; i < 6; i++) out += line('M0 ' + (floorY + i * i * 7 + i * 28) + 'H1200', 3, '#E8BA8F');
      out += line('M210 ' + (floorY + 6) + 'v28M620 ' + (floorY + 6) + 'v28M930 ' + (floorY + 42) + 'v38M380 ' + (floorY + 42) + 'v38', 3, '#E8BA8F');
    } else if (boards === 'tile') {
      for (i = -6; i <= 6; i++) out += line('M' + (600 + i * 115) + ' ' + floorY + 'L' + (600 + i * 225) + ' 900', 3.2, '#D7DCEB');
      for (i = 0; i < 4; i++) out += line('M0 ' + (floorY + [48, 112, 188, 276][i]) + 'H1200', 3.2, '#D7DCEB');
    }
    return out + box(-10, floorY - 20, 1220, 24, 0, WHITE, 4.5);
  }

  // ---------------------------------------------------------------
  // SCENARIO OBJECT DRAWINGS (0,0 = bottom-center, or top-center)
  // ---------------------------------------------------------------
  var ITEMS = {
    // Entrance Bay Doors
    stationDoors: function (o) {
      var open = Boolean(o.open);
      return box(-230, -456, 460, 456, 20, CORAL) +
        box(-202, -428, 404, 428, 10, '#FFF3DC') +
        '<rect x="-200" y="-110" width="400" height="108" fill="#E5CFB5"/>' +
        box(-144, -366, 288, 122, 14, YELLOW, 4) +
        words(0, -296, 38, 'STATION 4') +
        box(-110, -210, 220, 124, 16, CORAL_LIGHT, 4) +
        box(-76, -184, 152, 54, 8, SKY, 4) +
        dot(-68, -86, 20, SLATE, 4.5) + dot(68, -86, 20, SLATE, 4.5) +
        '<g class="door-leaf">' +
          box(-202, -428, 200, 428, 8, CORAL_LIGHT) + box(2, -428, 200, 428, 8, CORAL_LIGHT) +
          box(-168, -384, 132, 118, 14, SKY, 4) + box(36, -384, 132, 118, 14, SKY, 4) +
          line('M-138 -296L-102 -354M66 -296L102 -354', 5.5, WHITE) +
          box(-172, -220, 140, 176, 12, CORAL, 4) + box(32, -220, 140, 176, 12, CORAL, 4) +
          dot(-24, -196, 11, GOLD) + dot(24, -196, 11, GOLD) +
        '</g>' +
        (open ? '' : '<g class="door-swing">' +
          shape('M-202 -428L-268 -456V28L-202 0Z', CORAL_LIGHT) +
          shape('M202 -428L268 -456V28L202 0Z', CORAL_LIGHT) +
        '</g>');
    },
    stationCrest: function () {
      return box(-154, 0, 308, 66, 18, GOLD) + words(0, 44, 34, 'FIRE STATION 4');
    },
    bayLamp: function () {
      return line('M0 -64V6', 5) + shape('M-50 44C-50 14 -28 2 0 2C28 2 50 14 50 44Z', CORAL) + shape('M-22 46C-18 62 18 62 22 46Z', YELLOW, 4);
    },
    helmetStand: function () {
      return shadow(0, 0, 74) + box(-48, -14, 96, 14, 7, WOOD_DARK) + line('M0 -14V-210', 12) + line('M0 -14V-210', 5, WOOD) +
        line('M-34 -184H34', 6) + at(-24, -182, -10, handProp('helmet', 0.96)) +
        shape('M-24 -154Q0 -170 24 -154L36 -54H-36Z', GOLD, 4.2) + line('M0 -158V-56', 4);
    },

    // Scenario 1: Spot the Danger (Living Room, Hallway, Kitchen)
    livingRoomBackdrop: function () {
      return wallBackdrop('#FFF7EB', '#FBF0DF', 610, '#F6D3AC', 'planks') +
        box(-10, -10, 1220, 48, 0, '#FCE8D5', 4) +
        box(516, 134, 188, 122, 14, WOOD, 4.2) +
        box(530, 148, 160, 94, 8, '#EAF6FE', 3.4) +
        dot(566, 178, 14, YELLOW, 0) +
        flat('M532 240V206Q572 184 614 206T688 198V240Z', MINT) +
        at(1092, 610, 0, prop('bigPlant', { scale: 1.08 }));
    },
    sideTable: function () {
      return shadow(0, 0, 56) +
        box(-46, -82, 92, 82, 10, WOOD) +
        box(-34, -68, 68, 28, 6, WOOD_DARK, 3.6) +
        dot(0, -54, 4.5, GOLD, 2.8) +
        box(-52, -92, 104, 16, 7, PEACH);
    },
    hallwayBackdrop: function () {
      return wallBackdrop('#FDF0EE', '#F9E4E1', 610, '#F3CEAA', 'planks') +
        box(-10, -10, 1220, 48, 0, '#F9D8D3', 4) +
        box(-20, 150, 74, 460, 16, BEIGE, 4.2) +
        box(1146, 150, 74, 460, 16, BEIGE, 4.2) +
        at(944, 246, 0,
          dot(0, 0, 78, WOOD_DARK, 4.5) +
          dot(0, 0, 62, '#EAF6FE', 4) +
          line('M-34 -22L-10 -44M-22 10L16 -28', 4.5, WHITE) +
          box(-64, 92, 128, 16, 7, WOOD, 4) +
          box(-38, 68, 34, 24, 5, MINT, 3.4) +
          dot(28, 80, 10, CORAL_LIGHT, 3.4));
    },
    hallBench: function (o) {
      var tidy = o.state === 'checked';
      return shadow(0, 0, 104) +
        box(-86, -424, 172, 24, 8, WOOD) +
        dot(-48, -412, 6, GOLD, 3) + dot(0, -412, 6, GOLD, 3) + dot(48, -412, 6, GOLD, 3) +
        shape('M-64 -404Q-48 -394 -32 -404L-24 -304H-72Z', SKY, 4) +
        shape('M-10 -404Q0 -392 10 -404L18 -324H-16Z', YELLOW, 3.8) +
        box(-92, -104, 184, 22, 8, WOOD) +
        line('M-76 -82V0M76 -82V0', 10, WOOD_DARK) +
        box(-82, -82, 164, 22, 6, BEIGE, 3.8) +
        at(tidy ? -46 : -16, -104, 0, prop('backpack', { scale: 0.72 })) +
        at(6, 0, 0, prop('boots', { scale: 0.56 })) +
        '<g transform="translate(52 0) scale(-1 1)">' + prop('boots', { scale: 0.56 }) + '</g>';
    },
    kitchenBackdrop: function () {
      var tiles = '', tx, ty;
      for (ty = 310; ty < 430; ty += 30) tiles += line('M180 ' + ty + 'H986', 2.4, '#D6EADC');
      for (tx = 220; tx < 980; tx += 64) tiles += line('M' + tx + ' 290V430', 2.4, '#D6EADC');
      return wallBackdrop('#F0F8F3', '#E6F4EC', 614, '#F5E7D2', 'tile') +
        box(-10, -10, 1220, 48, 0, '#DFF1E6', 4) +
        '<rect x="180" y="290" width="806" height="140" rx="10" fill="#F9FCFA" stroke="' + INK + '" stroke-width="3.6"/>' +
        tiles +
        at(648, 224, 0,
          box(-84, 0, 168, 18, 7, WOOD, 4) +
          dot(-44, -22, 22, CORAL_LIGHT, 3.8) + dot(-44, -22, 11, CREAM, 3) +
          box(-6, -34, 34, 34, 6, SKY, 3.8) +
          box(38, -28, 30, 28, 6, YELLOW, 3.8)) +
        shape('M810 40H954V130L986 196H778L810 130Z', CREAM, 4.4) +
        box(772, 192, 220, 22, 8, SLATE, 4) +
        at(1092, 614, 0,
          shadow(0, 0, 74) +
          box(-62, -376, 124, 376, 18, '#CBEBFF', 4.5) +
          line('M-60 -152H60', 4.2) +
          line('M-38 -254V-188M-38 -124V-66', 6, GOLD)) +
        box(248, 712, 346, 84, 18, YELLOW, 4) +
        box(264, 724, 314, 60, 12, CREAM, 3.2);
    },
    livingWindow: function (o) {
      var id = uid('win');
      var parted = o.state === 'checked';
      return box(-98, 0, 196, 184, 14, PEACH) +
        '<clipPath id="' + id + '"><rect x="-82" y="16" width="164" height="152" rx="8"/></clipPath>' +
        '<g clip-path="url(#' + id + ')"><rect x="-82" y="16" width="164" height="152" fill="' + SKY + '"/>' +
        dot(-36, 52, 16, YELLOW, 0) +
        flat('M-88 168V122Q-24 98 30 124T88 118V168Z', MINT) + '</g>' +
        box(-82, 16, 164, 152, 8, 'none') + line('M0 16V168M-82 92H82', 6) +
        shape('M-104 4H' + (parted ? -52 : -36) + 'Q' + (parted ? -60 : -46) + ' 92 -48 188H-104Z', CORAL_LIGHT, 4.2) +
        shape('M104 4H' + (parted ? 52 : 36) + 'Q' + (parted ? 60 : 46) + ' 92 48 188H104Z', CORAL_LIGHT, 4.2) +
        line('M-116 2H116', 7) + box(-114, 178, 228, 20, 9, WOOD);
    },
    carpet: function () {
      return '<ellipse cx="0" cy="-34" rx="164" ry="44" fill="' + SKY + '" stroke="' + INK + '" stroke-width="4.5"/>' +
        '<ellipse cx="0" cy="-34" rx="132" ry="30" fill="none" stroke="' + YELLOW + '" stroke-width="7" stroke-dasharray="18 14" stroke-linecap="round"/>';
    },
    sofa: function (o) {
      var fluffed = o.state === 'checked';
      return shadow(0, 0, 146) +
        box(-126, -152, 252, 108, 24, BLUE) +
        box(-142, -96, 36, 84, 16, BLUE) + box(106, -96, 36, 84, 16, BLUE) +
        box(-112, -80, 110, 56, 12, '#B6CEF5', 4) + box(2, -80, 110, 56, 12, '#B6CEF5', 4) +
        at(fluffed ? -68 : -76, -100, fluffed ? -12 : -6, box(-26, -24, 52, 48, 12, CORAL_LIGHT, 4) + dot(0, 0, 6, YELLOW, 3)) +
        line('M-110 -20V0M110 -20V0', 9, BROWN);
    },
    homeBooks: function (o) {
      var open = o.state === 'checked';
      return shadow(0, 0, 54) +
        box(-42, -88, 84, 88, 10, WOOD) + box(-32, -74, 64, 30, 5, WOOD_DARK, 3.6) + box(-32, -34, 64, 24, 5, WOOD_DARK, 3.6) +
        box(-38, -98, 76, 16, 7, PEACH) +
        at(0, -98, 0, open ? prop('notebook', { scale: 0.58 }) : prop('bookStack', { scale: 0.76 }));
    },
    tableLamp: function (o) {
      var lit = o.state === 'checked';
      return (lit ? '<circle cx="0" cy="-68" r="50" fill="' + YELLOW + '" opacity=".5"/>' : '') +
        prop('lamp', { scale: 1.35 });
    },
    wallSocket: function (o) {
      var inspected = o.state === 'checked';
      return box(-24, -44, 48, 44, 8, inspected ? YELLOW : PAPER, 4) +
        box(-12, -35, 24, 12, 4, CREAM, 2.8) + box(-12, -19, 24, 12, 4, CREAM, 2.8) +
        dot(-6, -29, 2.2, INK, 0) + dot(6, -29, 2.2, INK, 0) + dot(-6, -13, 2.2, INK, 0) + dot(6, -13, 2.2, INK, 0) +
        (o.cord ? line('M0 -13C18 -6 30 20 12 46C-4 68 -24 64 -42 74', 5, o.cord === 'tangled' ? CORAL : INK) : '');
    },
    homeToys: function (o) {
      var tidy = o.state === 'checked' || o.state === 'resolved';
      return tidy
        ? at(-26, -2, 0, prop('blocks', { scale: 0.72 })) + at(36, 0, 0, prop('toyCar', { scale: 0.76 }))
        : at(-58, -6, -14, prop('blocks', { scale: 0.76 })) + at(64, 12, 8, prop('toyCar', { scale: 0.86 }));
    },
    smokeAlarm: function (o) {
      var testing = o.state === 'checked' || o.state === 'resolved';
      var resolved = o.state === 'resolved';
      return (testing ? line('M-44 26Q-58 46 -44 66M44 26Q58 46 44 66M-58 18Q-78 46 -58 74M58 18Q78 46 58 74', 4.5, resolved ? MINT : CORAL) : '') +
        box(-42, 0, 84, 16, 8, PAPER, 4) +
        shape('M-34 16H34L28 32H-28Z', CREAM, 4) +
        dot(0, 24, 6, resolved ? MINT : testing ? CORAL_LIGHT : AMBER, 2.8) +
        (testing ? '<circle cx="0" cy="24" r="14" fill="' + (resolved ? MINT : GOLD) + '" opacity=".55"/>' : '');
    },
    hallDoorway: function (o) {
      var clear = o.state === 'checked' || o.state === 'resolved';
      return box(-74, -296, 148, 296, 12, WOOD_DARK) +
        box(-60, -282, 120, 282, 8, TEAL) +
        box(-38, -252, 76, 88, 12, SKY, 4) +
        box(-40, -140, 80, 114, 8, '#93DAD3', 3.6) +
        dot(44, -144, 8, GOLD, 3.4) +
        shape('M-64 0H64L74 28H-74Z', clear ? MINT : BEIGE, 4);
    },
    hallwayOutlet: function (o) {
      var tidied = o.state === 'checked' || o.state === 'resolved';
      return box(-24, -46, 48, 46, 8, tidied ? MINT : PAPER, 4) +
        box(-12, -36, 24, 12, 4, CREAM, 2.8) + box(-12, -20, 24, 12, 4, CREAM, 2.8) +
        (tidied ? box(-10, -22, 22, 18, 5, CREAM, 3.6) : box(-14, -22, 34, 22, 5, YELLOW, 3.6)) +
        (tidied
          ? line('M12 -12Q32 -12 32 14', 4.5, INK)
          : line('M20 -12C54 -6 72 22 46 38C22 52 -14 34 -42 46C-64 56 -84 44 -96 36', 5, CORAL));
    },
    kitchenWindow: function () {
      return box(-72, 0, 144, 122, 10, WOOD) + box(-58, 14, 116, 94, 6, SKY, 4) +
        flat('M-56 106V74Q-16 58 20 76T56 72V106Z', MINT) +
        line('M0 14V108M-58 60H58', 5);
    },
    kitchenCounter: function () {
      return shadow(0, 0, 178) +
        box(-168, -162, 336, 162, 10, CREAM) +
        box(-152, -140, 96, 124, 6, '#F8E7CF', 3.6) + box(-48, -140, 96, 124, 6, '#F8E7CF', 3.6) + box(56, -140, 96, 124, 6, '#F8E7CF', 3.6) +
        dot(-74, -84, 5, GOLD, 2.8) + dot(-28, -84, 5, GOLD, 2.8) + dot(76, -84, 5, GOLD, 2.8) +
        box(-178, -180, 356, 26, 10, WOOD);
    },
    stove: function (o) {
      var turnedIn = o.state === 'checked' || o.state === 'resolved';
      return box(-68, -168, 136, 168, 10, PAPER) +
        box(-52, -108, 104, 78, 8, SKY, 4) +
        line('M-34 -96H34', 6) +
        dot(-42, -138, 7, CORAL, 3) + dot(-16, -138, 7, GOLD, 3) + dot(16, -138, 7, CORAL, 3) + dot(42, -138, 7, GOLD, 3) +
        box(-72, -180, 144, 18, 6, SLATE) +
        box(-38, -214, 58, 34, 6, CORAL_LIGHT, 4) +
        box(-34, -222, 50, 10, 4, YELLOW, 3.6) +
        line(turnedIn ? 'M20 -204H52' : 'M-38 -204L-82 -214', 8, SLATE);
    },
    toaster: function (o) {
      var popped = o.state === 'checked' || o.state === 'resolved';
      return (popped ? box(-18, -68, 36, 28, 6, WOOD, 3.8) : '') +
        shape('M-32 0V-32Q-32 -46 -18 -46H18Q32 -46 32 -32V0Z', CORAL_LIGHT) +
        box(32, -26, 9, 14, 4, GOLD, 3.4) +
        line(popped ? 'M-32 -12Q-52 -12 -52 -32' : 'M-32 -12Q-54 -4 -48 16', 4.5);
    },
    kettle: function (o) {
      var active = o.state === 'checked';
      return (active ? line('M-6 -84Q-12 -96 -4 -106M8 -84Q14 -96 6 -106', 3.4, BLUE) : '') +
        line('M22 -52C44 -52 44 -14 22 -14', 9) + line('M22 -52C44 -52 44 -14 22 -14', 3.6, PAPER) +
        shape('M-26 0L-18 -64H18L26 0Z', SKY) +
        box(-16, -72, 32, 10, 4, BLUE, 3.8);
    },
    fruitBowl: function () {
      return at(-20, -14, -8, prop('apple', { scale: 0.58 })) +
        at(18, -14, 10, prop('orange', { scale: 0.56 })) +
        at(0, -18, 0, prop('banana', { scale: 0.54 })) +
        prop('bowl', { scale: 0.78 });
    },

    // Scenario 2: Facing a Challenge (Training Station)
    trainingStation: function () {
      return wallBackdrop('#FDF4EE', '#FAECE4', 606, '#E8ECF4', 'tile') +
        box(28, 70, 520, 522, 18, BEIGE, 5) +
        box(50, 92, 476, 498, 12, '#DDEEFF', 4) +
        flat('M52 588V494Q190 450 320 488T524 478V588Z', MINT) +
        box(50, 92, 476, 104, 8, CORAL_LIGHT, 4.5) +
        line('M52 126H524M52 160H524', 3.8, CORAL) +
        '<path d="M566 606L510 900" stroke="' + GOLD + '" stroke-width="14" stroke-dasharray="28 18"/>' +
        box(660, 680, 460, 130, 22, '#E2F2FE', 4.5) +
        box(678, 694, 424, 102, 16, PAPER, 3.5);
    },
    fireEngine: function (o) {
      var lightsOn = o.state === 'checked';
      return shadow(0, 0, 200) +
        (lightsOn ? '<circle cx="88" cy="-214" r="34" fill="' + GOLD + '" opacity=".55"/>' : '') +
        box(-168, -198, 220, 16, 6, WOOD, 4) +
        line('M-142 -198V-182M-104 -198V-182M-66 -198V-182M-28 -198V-182M10 -198V-182', 4) +
        shape('M-182 -26V-152Q-182 -170 -164 -170H54L74 -168Q134 -168 158 -122L178 -86Q188 -66 188 -36V-26Z', CORAL, 5) +
        '<rect x="-180" y="-88" width="364" height="24" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3.8"/>' +
        shape('M78 -150H130L154 -102H78Z', SKY, 4) +
        box(28, -150, 38, 48, 6, SKY, 4) +
        box(-156, -150, 114, 52, 8, PAPER, 4) +
        line('M-136 -132H-62M-136 -116H-62', 4, SLATE) +
        at(112, -52, 0, shape(STAR, GOLD, 2.8), 0.72) +
        box(72, -190, 32, 22, 8, lightsOn ? GOLD : CORAL_LIGHT, 4) +
        box(174, -68, 18, 22, 6, lightsOn ? YELLOW : CREAM, 3.8) +
        box(-192, -32, 384, 18, 8, CREAM, 4) +
        dot(-108, -22, 34, SLATE, 5) + dot(-108, -22, 16, YELLOW, 4) +
        dot(108, -22, 34, SLATE, 5) + dot(108, -22, 16, YELLOW, 4);
    },
    equipmentLockers: function (o) {
      var open = o.state === 'checked';
      return shadow(0, 0, 126) +
        box(-112, -310, 224, 310, 14, CORAL_LIGHT) +
        (open
          ? box(-98, -294, 90, 280, 6, CREAM, 4) + box(8, -294, 90, 280, 6, CREAM, 4) +
            at(-53, -214, 0, handProp('helmet', 1.05)) +
            shape('M-76 -184Q-53 -198 -30 -184L-22 -84H-84Z', GOLD, 4) +
            at(53, -214, -18, handProp('flashlight', 0.96)) +
            at(53, -102, 0, handProp('radio', 1.08))
          : box(-98, -294, 90, 280, 6, '#F8B0A7', 4) + box(8, -294, 90, 280, 6, '#F8B0A7', 4) +
            line('M-76 -266H-30M-76 -250H-30M30 -266H76M30 -250H76', 4) +
            dot(-24, -156, 6, GOLD, 3) + dot(24, -156, 6, GOLD, 3));
    },
    protectiveGear: function (o) {
      var checked = o.state === 'checked';
      return shadow(0, 0, 76) +
        box(-62, -16, 124, 16, 7, WOOD_DARK) +
        line('M-34 -16V-190M34 -16V-190M-46 -186H46', 7) +
        at(-24, -172, -8, handProp('helmet', 0.86)) +
        at(24, -172, 8, handProp('helmet', 0.86)) +
        shape('M-32 -156Q0 -172 32 -156L44 -58H-44Z', checked ? GOLD : CORAL, 4.2) +
        '<rect x="-41" y="-92" width="82" height="14" fill="' + (checked ? WHITE : YELLOW) + '" stroke="' + INK + '" stroke-width="3"/>' +
        at(-18, 0, 0, prop('boots', { scale: 0.62 })) +
        '<g transform="translate(20 0) scale(-1 1)">' + prop('boots', { scale: 0.62 }) + '</g>';
    },
    trainingBoard: function (o) {
      var step = o.step || 0;
      return box(-178, 0, 356, 224, 16, CORAL) +
        box(-162, 16, 324, 192, 8, PAPER, 4) +
        words(0, 48, 24, 'SAFE DRILL STEPS') +
        many([['1. Gear & Helmet', 86], ['2. Check Partner', 128], ['3. Practice Hose', 170]], function (row, i) {
          var active = step === i + 1;
          return box(-138, row[1] - 24, 276, 34, 9, active ? YELLOW : CREAM, active ? 3.8 : 2.6) +
            dot(-116, row[1] - 7, 9, active ? MINT : WHITE, 3) +
            (active ? line('M-121 -7L-117 -3L-110 -12', 3.2, INK) : '') +
            '<text x="-94" y="' + (row[1] - 1) + '" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="20" fill="' + INK + '">' + row[0] + '</text>';
        });
    },
    trainingCones: function (o) {
      var highlighted = o.state === 'checked';
      return (highlighted ? '<ellipse cx="-56" cy="-6" rx="46" ry="13" fill="' + GOLD + '" opacity=".55"/><ellipse cx="44" cy="-24" rx="42" ry="12" fill="' + GOLD + '" opacity=".55"/>' : '') +
        at(-56, 0, 0, prop('trafficCone', { scale: 0.94 })) +
        at(44, -18, 0, prop('trafficCone', { scale: 0.86 }));
    },
    practiceHydrant: function (o) {
      var spraying = o.state === 'checked';
      return shadow(0, 0, 44) +
        (spraying ? line('M-26 -88Q-86 -112 -140 -68M-26 -82Q-78 -98 -126 -46', 7, SKY) + dot(-138, -56, 9, SKY, 3.4) : '') +
        box(-26, -12, 52, 12, 6, SLATE) +
        box(-20, -104, 40, 92, 10, GOLD) +
        shape('M-24 -102C-24 -128 24 -128 24 -102Z', CORAL_LIGHT) +
        box(-32, -92, 14, 22, 5, SLATE, 3.8) + box(18, -92, 14, 22, 5, SLATE, 3.8) +
        box(-6, -132, 12, 12, 4, CORAL, 3.6);
    },
    practiceBell: function (o) {
      var rung = o.state === 'checked';
      return (rung ? line('M-46 -134Q-60 -122 -46 -110M46 -134Q60 -122 46 -110', 4.5, CORAL) : '') +
        box(-28, -14, 56, 14, 7, WOOD_DARK) + line('M0 -14V-108', 8) +
        at(0, -102, 0, prop('bell', { scale: 0.78 }));
    },

    // Scenario 3: Taking Responsibility (Command & Coordination Room)
    commandRoom: function () {
      return wallBackdrop('#FDF6EE', '#F9EFE5', 600, '#EADCC8', 'planks') +
        box(34, 44, 1132, 536, 14, 'none', 0);
    },
    garageWindow: function (o) {
      var busy = o.busy;
      return box(-138, 0, 276, 220, 16, WOOD_DARK) +
        box(-122, 16, 244, 188, 8, '#EDF4FC', 4) +
        '<rect x="-120" y="132" width="240" height="70" fill="#DDE3EE"/>' +
        box(-92, 34, 184, 34, 6, CORAL_LIGHT, 3.4) +
        (busy
          ? box(-66, 108, 132, 42, 10, CREAM, 3.4) + words(0, 136, 18, 'ENGINE OUT')
          : shape('M-76 154V104Q-76 92 -64 92H44Q68 92 78 122V154Z', CORAL, 3.6) +
            '<rect x="-74" y="128" width="150" height="12" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="2.6"/>' +
            box(24, 100, 32, 22, 4, SKY, 3) +
            dot(-44, 158, 14, SLATE, 3.4) + dot(44, 158, 14, SLATE, 3.4)) +
        line('M0 16V204M-122 110H122', 4.5) +
        box(-148, 214, 296, 20, 9, WOOD);
    },
    stationClock: function (o) {
      var ticked = o.state === 'checked';
      return (ticked ? '<circle cx="0" cy="44" r="52" fill="' + GOLD + '" opacity=".48"/>' : '') +
        prop('clock');
    },
    neighborhoodMap: function (o) {
      var activePin = o.activePin || '';
      var pins = [
        { id: 'school', x: -116, y: 82, label: 'School', color: SKY },
        { id: 'park',   x: -16,  y: 162, label: 'Park',   color: MINT },
        { id: 'market', x: 102,  y: 92, label: 'Market', color: YELLOW },
        { id: 'harbor', x: 128,  y: 186, label: 'Harbor', color: CORAL_LIGHT }
      ];
      var base = box(-204, 0, 408, 248, 16, WOOD_DARK) +
        box(-188, 16, 376, 216, 8, '#FAF6EC', 4) +
        flat('M-186 184Q-40 156 186 196V230H-186Z', SKY, 0.75) +
        flat('M-76 118Q-10 100 32 134T-12 186Q-72 178 -76 118Z', MINT, 0.8) +
        line('M-170 96H168M-44 26V214M82 26V214', 9, '#E6D6C2') +
        words(0, 42, 18, 'NEIGHBORHOOD MAP');
      return base + many(pins, function (p) {
        var on = activePin === p.id;
        return '<g class="scene-tap' + (on ? ' is-selected' : '') + '" data-thing="pin-' + p.id + '" data-tap="pin-' + p.id + '" role="button" tabindex="0" aria-label="Check ' + p.label + ' on the map">' +
          (on ? dot(p.x, p.y, 26, GOLD, 0) : '') +
          shape('M' + p.x + ' ' + (p.y + 8) + 'C' + (p.x - 18) + ' ' + (p.y - 12) + ' ' + (p.x - 18) + ' ' + (p.y - 32) + ' ' + p.x + ' ' + (p.y - 32) + 'C' + (p.x + 18) + ' ' + (p.y - 32) + ' ' + (p.x + 18) + ' ' + (p.y - 12) + ' ' + p.x + ' ' + (p.y + 8) + 'Z', on ? GOLD : p.color, 3.8) +
          dot(p.x, p.y - 15, 5.5, PAPER, 2.8) +
          box(p.x - 32, p.y + 11, 64, 20, 7, PAPER, 2.4) +
          words(p.x, p.y + 26, 13, p.label) +
        '</g>';
      });
    },
    requestBoard: function (o) {
      var cards = o.cards || ['open', 'open', 'open'];
      var items = [
        { id: 'request-1', title: 'School Drill', tag: 'Ages 6-12' },
        { id: 'request-2', title: 'Hydrant Check', tag: 'Park Zone' },
        { id: 'request-3', title: 'Harbor Talk', tag: 'Safety Visit' }
      ];
      return box(-128, 0, 256, 286, 16, CORAL_LIGHT) +
        box(-114, 14, 228, 258, 8, '#F8E7CF', 4) +
        words(0, 42, 18, 'INCOMING REQUESTS') +
        many(items, function (it, i) {
          var y = 60 + i * 68, st = cards[i] || 'open';
          var pillColor = st === 'assigned' ? MINT : st === 'review' ? GOLD : SKY;
          var pillText = st === 'assigned' ? 'ASSIGNED' : st === 'review' ? 'REVIEW' : 'NEW';
          return '<g class="scene-tap' + (st !== 'open' ? ' is-selected' : '') + '" data-thing="' + it.id + '" data-tap="' + it.id + '" role="button" tabindex="0" aria-label="Update ' + it.title + ' request">' +
            box(-98, y, 196, 56, 10, PAPER, 3.6) +
            dot(-78, y + 28, 10, pillColor, 3) +
            '<text x="-58" y="' + (y + 25) + '" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="16" fill="' + INK + '">' + it.title + '</text>' +
            '<text x="-58" y="' + (y + 44) + '" font-family="Fredoka, Nunito, sans-serif" font-weight="500" font-size="13" fill="' + SLATE + '">' + it.tag + '</text>' +
            box(26, y + 14, 62, 24, 9, pillColor, 2.8) +
            words(57, y + 31, 11, pillText) +
          '</g>';
        });
    },
    statusBoard: function (o) {
      var units = o.units || [true, true, true];
      var labels = ['Engine 1', 'Team A', 'Team B'];
      return box(-128, 0, 256, 152, 14, SLATE) +
        box(-116, 12, 232, 128, 8, PAPER, 3.8) +
        words(0, 36, 16, 'TEAM & VEHICLE STATUS') +
        many(labels, function (lbl, i) {
          var y = 50 + i * 28, ready = units[i];
          return '<g class="scene-tap" data-thing="unit-' + i + '" data-tap="unit-' + i + '" role="button" tabindex="0" aria-label="Toggle ' + lbl + ' availability">' +
            box(-100, y - 4, 200, 24, 7, CREAM, 2.4) +
            '<text x="-88" y="' + (y + 13) + '" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="15" fill="' + INK + '">' + lbl + '</text>' +
            box(14, y - 1, 78, 18, 9, ready ? MINT : YELLOW, 2.4) +
            words(53, y + 12, 11, ready ? 'READY' : 'ACTIVE') +
          '</g>';
        });
    },
    dispatchDesk: function () {
      return shadow(0, 0, 224) +
        box(-184, -142, 368, 142, 14, WOOD) +
        box(-162, -124, 102, 108, 8, WOOD_DARK, 3.6) +
        box(60, -124, 102, 108, 8, WOOD_DARK, 3.6) +
        box(-196, -162, 392, 28, 12, CREAM, 4.5);
    },
    dispatchRadio: function (o) {
      var active = o.state === 'checked';
      return (active ? line('M24 -94Q42 -114 24 -134M42 -84Q66 -114 42 -144', 4.5, CORAL) : '') +
        line('M18 -56V-96', 5) + dot(18, -100, 5, GOLD, 3) +
        box(-42, -58, 84, 58, 11, SLATE) +
        box(-28, -46, 56, 20, 4, active ? YELLOW : '#CBEBFF', 3.4) +
        dot(-16, -14, 7, CORAL_LIGHT, 3) + dot(14, -14, 7, active ? MINT : BEIGE, 3);
    },
    commandMonitor: function (o) {
      var checked = o.state === 'checked';
      return box(-14, -16, 28, 16, 5, SLATE) +
        box(-54, -84, 108, 70, 10, INK) +
        box(-46, -76, 92, 54, 5, checked ? '#E2F8EC' : SKY, 0) +
        line('M-34 -48H18M-34 -34H6', 4, WHITE) +
        dot(28, -48, 10, checked ? GOLD : CORAL_LIGHT, 2.8);
    }
  };

  // ---------------------------------------------------------------
  // PLACES: ENTRANCE DOOR + THREE SCENARIOS
  // ---------------------------------------------------------------
  var PLACES = {
    'station-door': {
      title: 'Fire Station 4',
      where: 'Outside Fire Station 4 bay doors',
      room: function () { return wallBackdrop('#FCF2EF', '#F8E7E2', 642, '#E6EEF8', 'tile'); },
      things: [
        { id: 'lamp-1', item: 'bayLamp', x: 260, y: 20 },
        { id: 'lamp-2', item: 'bayLamp', x: 940, y: 20 },
        { id: 'crest', item: 'stationCrest', x: 600, y: 52 },
        { id: 'station-door', item: 'stationDoors', x: 600, y: 644, tap: 'Open the station doors', tag: [600, 430, 'Open'] },
        { id: 'helmet-stand', item: 'helmetStand', x: 1030, y: 664 },
        { id: 'people' }
      ],
      cast: [{ who: 'tala', spot: 'tala', mood: 'happy' }],
      people: { tala: [230, 810, 1.72] },
      names: { tala: 'Captain Tala' },
      areas: []
    },

    'home-safety': {
      id: 'home-safety',
      num: 'Scenario 1',
      title: 'Spot the Danger',
      age: 'Ages 6–8',
      skill: 'Observational Awareness',
      teaser: 'Explore the living room, hallway, and kitchen with Captain Tala.',
      where: 'A cozy family home with separate Living Room, Hallway, and Kitchen rooms',
      hello: 'Welcome to the living room! Tap objects around the house to look closely, or use the arrows to explore each room.',
      rooms: [
        {
          id: 'home-living',
          label: 'Living Room',
          hello: 'We are in the living room! Tap objects around the room or Mika to look closely together.',
          room: function () { return ITEMS.livingRoomBackdrop(); },
          things: [
            { id: 'living-window', label: 'Window and curtains', item: 'livingWindow', x: 274, y: 122, size: 1.18, tap: 'Check the living room window and curtains', spot: 'window', isHazard: false, conditionBefore: 'The curtains hang neatly away from the lamp and wall plug.', note: 'Captain Tala checks that the curtains hang neatly away from lamps and plugs.' },
            { id: 'side-table', item: 'sideTable', x: 248, y: 610 },
            { id: 'table-lamp', label: 'Table lamp', item: 'tableLamp', x: 248, y: 530, size: 1.05, tap: 'Check the living room lamp', spot: 'lamp', isHazard: false, conditionBefore: 'The lamp sits steady on the side table away from the curtains.', note: 'Switching the lamp helps check the bulb and cord.' },
            { id: 'living-socket', label: 'Living room wall socket', item: 'wallSocket', x: 136, y: 542, size: 1.15, cord: 'tidy', tap: 'Check the living room electrical socket', spot: 'lamp', isHazard: false, conditionBefore: 'Only one plug is in the wall socket with a neat, clear cord.', note: 'Look closely at how plugs fit into the wall outlet.' },
            { id: 'carpet', label: 'Living room carpet', item: 'carpet', x: 590, y: 814, size: 1.46, tap: 'Check the living room carpet', spot: 'sofa', isHazard: false, conditionBefore: 'The soft rug lies flat on the floor with no curled edges.', note: 'A soft woven rug keeps the living room cozy and flat underfoot.' },
            { id: 'sofa', label: 'Living room sofa', item: 'sofa', x: 590, y: 626, size: 1.2, tap: 'Check the living room sofa', spot: 'sofa', isHazard: false, conditionBefore: 'The sofa cushions sit neatly with clear floor space in front.', note: 'The family sofa is tidy with soft cushions.' },
            { id: 'books', label: 'Books on bookcase', item: 'homeBooks', x: 964, y: 614, size: 1.16, tap: 'Check the books on the bookcase', spot: 'books', isHazard: false, conditionBefore: 'Books sit neatly on the side bookcase.', note: 'Storybooks stacked cleanly beside the sofa.' },
            { id: 'toys', label: 'Toys on the floor', item: 'homeToys', x: 846, y: 742, size: 1.1, tap: 'Check the toys on the floor', spot: 'toys', isHazard: true, resolveAction: 'resolve_toys', conditionBefore: 'Blocks and a toy car are scattered across the floor walking path.', conditionAfter: 'The blocks and toy car are stacked neatly out of the walkway.', note: 'Toys near walkways can become trip hazards if left in walkways!' },
            { id: 'people' }
          ],
          cast: [
            { who: 'tala', spot: 'tala', mood: 'smile', point: 'none' },
            { who: 'mika', spot: 'mika', mood: 'smile', arms: 'down', holds: 'toy' }
          ],
          people: {
            tala: [154, 804, 1.2],
            mika: [360, 792, 1.04],
            window: [282, 792, 1.2],
            lamp: [246, 804, 1.2],
            sofa: [466, 806, 1.2],
            toys: [730, 806, 1.2],
            books: [862, 802, 1.2]
          }
        },
        {
          id: 'home-hallway',
          label: 'Hallway',
          hello: 'We are in the hallway! Look around closely and tap anything you want to inspect.',
          room: function () { return ITEMS.hallwayBackdrop(); },
          things: [
            { id: 'smoke-alarm', label: 'Ceiling smoke alarm', item: 'smokeAlarm', x: 600, y: 92, size: 1.28, tap: 'Check the ceiling smoke alarm', spot: 'doorway', isHazard: true, resolveAction: 'resolve_smoke_alarm', conditionBefore: 'The ceiling smoke alarm has not been tested yet today.', conditionAfter: 'The smoke alarm was tested and shows a clear ready signal.', note: 'Beep, beep, beep! Testing the smoke alarm makes sure everyone can hear it.' },
            { id: 'doorway', label: 'Front hallway doorway', item: 'hallDoorway', x: 600, y: 610, size: 1.2, tap: 'Check the front hallway doorway', spot: 'doorway', isHazard: false, conditionBefore: 'The front doorway and mat are wide open and unblocked.', note: 'Keeping the front exit clear helps everyone move safely.' },
            { id: 'hall-bench', label: 'Coat rack and bench', item: 'hallBench', x: 248, y: 610, size: 1.12, tap: 'Check the coat rack and hallway bench', spot: 'bench', isHazard: false, conditionBefore: 'Coats, bag, and boots sit tucked neatly at the hallway bench.', note: 'Tucking bags and boots neatly under the bench keeps the hallway path wide open.' },
            { id: 'hallway-socket', label: 'Hallway outlet and floor cord', item: 'hallwayOutlet', x: 944, y: 536, size: 1.28, tap: 'Check the hallway electrical socket and cord', spot: 'outlet', isHazard: true, resolveAction: 'resolve_hallway_socket', conditionBefore: 'A yellow multi-plug adapter has a long cord stretched across the hallway floor.', conditionAfter: 'Mom removed the extra adapter and tucked the single cord neatly by the wall.', note: 'Captain Tala checks loose cords across walkways and multi-plug outlets.' },
            { id: 'people' }
          ],
          cast: [{ who: 'tala', spot: 'tala', mood: 'smile', point: 'none' }],
          people: {
            tala: [396, 798, 1.2],
            bench: [324, 798, 1.2],
            doorway: [504, 798, 1.2],
            outlet: [826, 798, 1.2]
          }
        },
        {
          id: 'home-kitchen',
          label: 'Kitchen',
          hello: 'Here is the kitchen! Tap objects on the counter, the stove, or Mom Nadia to inspect together.',
          room: function () { return ITEMS.kitchenBackdrop(); },
          things: [
            { id: 'kitchen-window', label: 'Kitchen window', item: 'kitchenWindow', x: 344, y: 126, size: 1.24, tap: 'Look out the kitchen window', spot: 'counter', isHazard: false, conditionBefore: 'The kitchen window is closed and clear above the counter.', note: 'Daylight shines cleanly over the kitchen counter.' },
            { id: 'kitchen-counter', label: 'Kitchen counter', item: 'kitchenCounter', x: 420, y: 616, size: 1.24, tap: 'Check the kitchen counter', spot: 'counter', isHazard: false, conditionBefore: 'The wooden counter is clean and uncluttered.', note: 'Every counter surface looks clear and easy to inspect.' },
            { id: 'toaster', label: 'Toaster and cord', item: 'toaster', x: 260, y: 394, size: 1.18, tap: 'Check the toaster on the kitchen counter', spot: 'counter', isHazard: true, resolveAction: 'resolve_toaster', conditionBefore: 'The toaster sits near the edge with its cord dangling down in front.', conditionAfter: 'The toaster cord is tucked neatly behind the toaster away from the counter edge.', note: 'Always check cords and keep appliances tidy on the counter.' },
            { id: 'kettle', label: 'Electric kettle', item: 'kettle', x: 412, y: 394, size: 1.18, tap: 'Check the electric kettle', spot: 'counter', isHazard: false, conditionBefore: 'The kettle sits pushed safely back away from the counter edge.', note: 'Hot water kettles stay safely back from the counter edge.' },
            { id: 'fruit-bowl', label: 'Fruit bowl', item: 'fruitBowl', x: 562, y: 394, size: 1.18, tap: 'Check the fruit bowl on the counter', spot: 'counter', isHazard: false, conditionBefore: 'Fresh fruit sits calmly inside the wooden bowl.', note: 'Fresh apples and bananas sit neatly in the wooden bowl.' },
            { id: 'stove', label: 'Stove and pot handle', item: 'stove', x: 882, y: 616, size: 1.24, tap: 'Check the stove and pot', spot: 'stove', isHazard: true, resolveAction: 'resolve_stove', conditionBefore: 'A pot on the stove has its handle sticking straight out over the front edge.', conditionAfter: 'Mom Nadia turned the pot handle safely inward over the stove.', note: 'Turning pot handles inward keeps them safely out of reach!' },
            { id: 'people' }
          ],
          cast: [
            { who: 'tala', spot: 'tala', mood: 'smile', point: 'none' },
            { who: 'nadia', spot: 'nadia', mood: 'smile', arms: 'hold', holds: 'mug' }
          ],
          people: {
            tala: [154, 804, 1.2],
            nadia: [706, 756, 1.0],
            counter: [358, 804, 1.2],
            stove: [774, 804, 1.2]
          }
        }
      ],
      names: { tala: 'Captain Tala', nadia: 'Mom (Nadia)', mika: 'Mika' },
      areas: []
    },

    'training-station': {
      id: 'training-station',
      num: 'Scenario 2',
      title: 'Facing a Challenge',
      age: 'Ages 9–10',
      skill: 'Responsible Courage',
      teaser: 'Step inside Station 4’s garage bay and safe supervised practice lane with the crew.',
      where: 'Firefighter training station with garage bay and safe simulated practice area',
      hello: 'Welcome to Station 4’s training bay! Tap the fire engine, lockers, training board, practice hydrant, or colleagues.',
      room: function () { return ITEMS.trainingStation(); },
      things: [
        { id: 'fire-engine', item: 'fireEngine', x: 266, y: 634, tap: 'Check the fire engine lights and readiness', area: 'garage-bay', note: 'Captain Tala checks Engine 1’s headlights, ladder, and safety beacon.' },
        { id: 'equipment-lockers', item: 'equipmentLockers', x: 472, y: 604, tap: 'Open or close the equipment lockers', area: 'garage-bay', note: 'Inside the gear lockers: helmets, lanterns, and station radios ready for drills.' },
        { id: 'protective-gear', item: 'protectiveGear', x: 112, y: 800, tap: 'Inspect helmets and protective jackets', area: 'garage-bay', note: 'Protective coats and helmets keep firefighters safe during practice.' },
        { id: 'training-board', item: 'trainingBoard', x: 886, y: 120, tap: 'Step through the safe drill training board', area: 'practice-area', note: 'Every drill starts calmly: check gear, signal your partner, then practice together.' },
        { id: 'practice-bell', item: 'practiceBell', x: 642, y: 634, tap: 'Ring the drill start bell', area: 'practice-area', note: 'Ding! Time to begin the supervised safety drill.' },
        { id: 'training-cones', item: 'trainingCones', x: 752, y: 760, tap: 'Highlight the training cone lane', area: 'practice-area', note: 'Bright cones mark out our clear, safe simulated practice path.' },
        { id: 'practice-hydrant', item: 'practiceHydrant', x: 1084, y: 754, tap: 'Test the safe water practice hydrant', area: 'practice-area', note: 'A gentle simulated water spray checks aim and teamwork—zero real danger!' },
        { id: 'people' }
      ],
      cast: [
        { who: 'tala', spot: 'tala', mood: 'smile', holds: 'clipboard' },
        { who: 'mateo', spot: 'mateo', mood: 'worried', helmet: true },
        { who: 'amara', spot: 'amara', mood: 'smile', arms: 'hold', holds: 'radio' }
      ],
      people: {
        tala: [684, 650, 1.04],
        mateo: [872, 744, 0.9],
        amara: [1014, 718, 0.9],
        'garage-bay': [392, 738, 1.04],
        'practice-area': [742, 734, 1.04],
        'near-colleague': [794, 744, 1.04]
      },
      names: { tala: 'Captain Tala', mateo: 'Mateo', amara: 'Amara' },
      areas: [
        { id: 'garage-bay', label: 'Garage Bay', whoSpot: 'garage-bay', say: 'Over in the garage bay, Engine 1 and the equipment lockers are ready for inspection.' },
        { id: 'practice-area', label: 'Practice Area', whoSpot: 'practice-area', say: 'In the safe practice zone, teammates check the training board, cones, and practice hydrant.' }
      ]
    },

    'command-room': {
      id: 'command-room',
      num: 'Scenario 3',
      title: 'Taking Responsibility',
      age: 'Ages 11–12',
      skill: 'Accountability',
      teaser: 'Coordinate Station 4’s upstairs command room overlooking the garage bay below.',
      where: 'Fire station command and coordination room overlooking the garage bay',
      hello: 'Welcome upstairs to Station 4’s Command Room! Tap the map pins, incoming requests, team indicators, radio, or garage window.',
      room: function () { return ITEMS.commandRoom(); },
      things: [
        { id: 'garage-window', item: 'garageWindow', x: 186, y: 126, tap: 'Look through the window at the fire engine garage below', area: 'window', note: 'Looking downstairs into Station 4’s garage bay connects every command choice to the team below.' },
        { id: 'station-clock', item: 'stationClock', x: 186, y: 26, size: 0.92, tap: 'Check the command room clock', area: 'window', note: 'Tracking time clearly helps the crew coordinate visits and drills.' },
        { id: 'neighborhood-map', item: 'neighborhoodMap', x: 584, y: 74, area: 'map' },
        { id: 'request-board', item: 'requestBoard', x: 1004, y: 74, area: 'board' },
        { id: 'status-board', item: 'statusBoard', x: 1004, y: 392, area: 'board' },
        { id: 'dispatch-desk', item: 'dispatchDesk', x: 584, y: 804, area: 'desk' },
        { id: 'dispatch-radio', item: 'dispatchRadio', x: 454, y: 642, tap: 'Use the command dispatch radio', area: 'desk', note: 'Clear, calm radio check-ins keep every team member informed.' },
        { id: 'command-monitor', item: 'commandMonitor', x: 706, y: 642, tap: 'Inspect the coordination monitor', area: 'desk', note: 'The station log keeps track of checked locations and team readiness.' },
        { id: 'people' }
      ],
      cast: [
        { who: 'tala', spot: 'tala', mood: 'thinking', holds: 'tablet' },
        { who: 'amara', spot: 'amara', mood: 'smile', arms: 'pointLeft' },
        { who: 'dev', spot: 'dev', mood: 'smile', arms: 'hold', holds: 'radio' }
      ],
      people: {
        tala: [358, 700, 1.06],
        amara: [824, 650, 0.9],
        dev: [586, 654, 0.9],
        window: [224, 718, 1.06],
        map: [446, 672, 1.06],
        board: [876, 696, 1.06],
        desk: [364, 780, 1.06]
      },
      names: { tala: 'Captain Tala', amara: 'Amara', dev: 'Dev' },
      areas: [
        { id: 'map', label: 'Neighborhood Map', whoSpot: 'map', say: 'Tap School, Park, Market, or Harbor pins on the map to highlight where help is requested.' },
        { id: 'board', label: 'Request & Status', whoSpot: 'board', say: 'Tap incoming request cards or team/vehicle badges to update their visual status.' },
        { id: 'desk', label: 'Dispatch Desk', whoSpot: 'desk', say: 'Here at the dispatch desk, Dev and the radio connect upstairs coordination to the garage bay.' }
      ]
    }
  };

  var HOME_VISUAL_ACTIONS = [
    'tala_approach_selected',
    'tala_step_back',
    'highlight_selected',
    'clear_highlight',
    'resolve_toys',
    'resolve_smoke_alarm',
    'resolve_hallway_socket',
    'resolve_toaster',
    'resolve_stove',
    'toggle_lamp_check'
  ];

  // ---------------------------------------------------------------
  // STATIC THUMBNAIL RENDERER (used on the scenario picker cards)
  // ---------------------------------------------------------------
  function svg(placeId, options) {
    var o = options || {};
    var place = PLACES[placeId];
    if (!place) return '';
    var target = place.rooms ? place.rooms[0] : place;
    var state = o.state || {};
    var out = target.room();
    target.things.forEach(function (t) {
      if (t.id === 'people') {
        if (o.people === false) return;
        target.cast.forEach(function (c) {
          var s = target.people[c.spot];
          if (s) out += at(s[0], s[1], 0, person(c, s), 1);
        });
        return;
      }
      var itemArt = ITEMS[t.item](Object.assign({}, t, state[t.id] || {}, { open: o.open, busy: o.busy }));
      out += '<g data-thing="' + t.id + '">' + at(t.x, t.y, 0, itemArt, t.size || 1) + '</g>';
    });
    return '<svg class="kidventure-scene" viewBox="0 0 1200 900" role="group" aria-label="' + esc(place.where) + '" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  // ---------------------------------------------------------------
  // INTERACTIVE SCENE CONTROLLER
  // Keeps DOM elements stable so characters walk smoothly and blink.
  // Supports multi-room horizontal navigation with preserved state.
  // ---------------------------------------------------------------
  function play(container, placeId, options) {
    var o = Object.assign({}, options);
    var place = PLACES[placeId];
    if (!place) return { stop: function () {} };

    var alive = true;
    var walkTimers = {};
    var isMulti = Boolean(place.rooms && place.rooms.length);
    var sceneState = {
      open: false,
      selected: '',
      roomIndex: 0,
      thingStates: {},
      mapPin: '',
      reqCards: ['open', 'open', 'open'],
      units: [true, true, true],
      drillStep: 0,
      cast: {},
      roomCasts: {}
    };

    function resetCasts() {
      sceneState.cast = {};
      sceneState.roomCasts = {};
      if (isMulti) {
        place.rooms.forEach(function (r) {
          sceneState.roomCasts[r.id] = {};
          r.cast.forEach(function (c) { sceneState.roomCasts[r.id][c.who] = Object.assign({}, c); });
        });
      } else {
        place.cast.forEach(function (c) { sceneState.cast[c.who] = Object.assign({}, c); });
      }
    }
    resetCasts();

    function getRoom(idx) {
      if (!isMulti) return place;
      var i = Math.max(0, Math.min(place.rooms.length - 1, idx == null ? sceneState.roomIndex : idx));
      return place.rooms[i];
    }

    function getCastMap(roomObj) {
      return isMulti ? (sceneState.roomCasts[roomObj.id] || {}) : sceneState.cast;
    }

    function buildRoomMarkup(roomObj, roomNames) {
      var art = roomObj.room();
      var tags = '';
      var castMap = getCastMap(roomObj);
      roomObj.things.forEach(function (t) {
        if (t.id === 'people') {
          roomObj.cast.forEach(function (c) {
            var p = castMap[c.who] || c;
            var s = roomObj.people[p.spot];
            var interactive = placeId !== 'station-door';
            art += '<g class="scene-thing fire-person' + (interactive ? ' scene-tap' : '') + '" data-person="' + p.who + '" data-thing="person-' + p.who + '" data-spot="' + p.spot + '"' +
              (interactive ? ' data-tap="person-' + p.who + '" role="button" tabindex="0" aria-label="Talk with ' + esc(roomNames[p.who] || p.who) + '"' : '') +
              ' transform="translate(' + s[0] + ' ' + s[1] + ')">' +
              '<g class="fire-person-inner">' + person(p, s) + '</g>' +
            '</g>';
          });
          return;
        }
        var inner = ITEMS[t.item](Object.assign({}, t, thingExtra(t.id)));
        var isTap = Boolean(t.tap);
        art += '<g class="scene-thing' + (isTap ? ' scene-tap' : '') + (t.id === 'station-door' && sceneState.open ? ' is-open' : '') +
          (sceneState.selected === t.id ? ' is-selected' : '') + '" data-thing="' + t.id + '"' +
          (t.area ? ' data-area="' + t.area + '"' : '') +
          (isTap ? ' data-tap="' + t.id + '" role="button" tabindex="0" aria-label="' + esc(t.tap) + '"' : '') +
          '>' + at(t.x, t.y, 0, inner, t.size || 1) + '</g>';
        if (t.tag && !sceneState.open) {
          var w = t.tag[2].length * 17 + 46;
          tags += '<g class="scene-tag" data-tap="' + t.id + '" aria-hidden="true"><g transform="translate(' + t.tag[0] + ' ' + t.tag[1] + ')"><g class="scene-tag-size"><g class="scene-tag-bob">' +
            box(-w / 2, -25, w, 50, 25, '#FFE58F', 4.5) + words(0, 10, 29, t.tag[2]) +
            '</g></g></g></g>';
        }
      });
      return '<svg class="kidventure-scene' + (isMulti ? '' : ' fade-in') + '" data-room-id="' + esc(roomObj.id || placeId) + '" viewBox="0 0 1200 900" role="group" aria-label="' + esc(roomObj.label || place.where) + '" xmlns="http://www.w3.org/2000/svg">' + art + tags + '</svg>';
    }

    function syncRoomChrome() {
      if (!isMulti) return;
      var activeRoom = getRoom(sceneState.roomIndex);
      var total = place.rooms.length;
      var track = container.querySelector('.fire-rooms-track');
      if (track) track.style.transform = 'translateX(-' + (sceneState.roomIndex * (100 / total)).toFixed(6) + '%)';
      var banner = container.querySelector('.fire-room-banner');
      if (banner) banner.textContent = activeRoom.label;

      var prevBtn = container.querySelector('[data-room-prev]');
      var nextBtn = container.querySelector('[data-room-next]');
      if (prevBtn) prevBtn.disabled = sceneState.roomIndex <= 0;
      if (nextBtn) nextBtn.disabled = sceneState.roomIndex >= total - 1;

      container.querySelectorAll('[data-room-dot]').forEach(function (dotBtn, idx) {
        var on = idx === sceneState.roomIndex;
        dotBtn.classList.toggle('is-active', on);
        dotBtn.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      container.querySelectorAll('.fire-room-slide').forEach(function (slide, idx) {
        var active = idx === sceneState.roomIndex;
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        slide.querySelectorAll('[data-tap]').forEach(function (el) { el.setAttribute('tabindex', active ? '0' : '-1'); });
      });
    }

    function goRoom(nextIdx, roomOpts) {
      if (!alive || !isMulti) return;
      var clamped = Math.max(0, Math.min(place.rooms.length - 1, nextIdx));
      if (clamped === sceneState.roomIndex) return;
      sceneState.roomIndex = clamped;
      sceneState.selected = '';
      syncSelections();
      syncRoomChrome();
      var roomObj = getRoom(clamped);
      updatePerson('tala', { mood: 'happy', point: 'none', speaking: false }, roomObj);
      if (o.liveAI && o.onRoomChange) {
        o.onRoomChange({ roomIndex: clamped, roomId: roomObj.id, roomLabel: roomObj.label, hello: roomObj.hello });
      } else if (!(roomOpts && roomOpts.silent)) {
        updatePerson('tala', { mood: 'happy', point: 'none', speaking: true }, roomObj);
        notify('tala', 'happy', roomObj.hello);
      }
    }

    function bindSvg(svgEl, roomObj) {
      if (!svgEl) return;
      svgEl.addEventListener('click', function (e) {
        var g = e.target.closest && e.target.closest('[data-tap]');
        if (g) handleTap(g.getAttribute('data-tap'), roomObj);
      });
      svgEl.addEventListener('keydown', function (e) {
        var g = e.target.closest && e.target.closest('[data-tap]');
        if (g && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleTap(g.getAttribute('data-tap'), roomObj);
        }
      });
    }

    function buildFullScene() {
      if (isMulti) {
        var total = place.rooms.length;
        var slidesHtml = place.rooms.map(function (r, idx) {
          return '<div class="fire-room-slide" data-room-slide="' + idx + '">' + buildRoomMarkup(r, place.names) + '</div>';
        }).join('');
        var dotsHtml = place.rooms.map(function (r, idx) {
          return '<button type="button" class="fire-room-dot' + (idx === sceneState.roomIndex ? ' is-active' : '') + '" data-room-dot="' + idx + '" role="tab" aria-selected="' + (idx === sceneState.roomIndex ? 'true' : 'false') + '" aria-label="View ' + esc(r.label) + '"><span aria-hidden="true"></span></button>';
        }).join('');
        var prevSvg = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
        var nextSvg = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>';
        container.innerHTML =
          '<div class="fire-rooms-stage fade-in" role="region" aria-label="House rooms">' +
            '<div class="fire-room-banner" aria-live="polite">' + esc(getRoom(sceneState.roomIndex).label) + '</div>' +
            '<button type="button" class="fire-room-arrow fire-room-arrow-prev" data-room-prev aria-label="Previous room">' + prevSvg + '</button>' +
            '<div class="fire-rooms-track" style="width:' + (total * 100) + '%">' + slidesHtml + '</div>' +
            '<button type="button" class="fire-room-arrow fire-room-arrow-next" data-room-next aria-label="Next room">' + nextSvg + '</button>' +
            '<div class="fire-room-dots" role="tablist" aria-label="Room position">' + dotsHtml + '</div>' +
          '</div>';
        place.rooms.forEach(function (r, idx) {
          bindSvg(container.querySelector('[data-room-slide="' + idx + '"] svg'), r);
        });
        var prevBtn = container.querySelector('[data-room-prev]');
        var nextBtn = container.querySelector('[data-room-next]');
        if (prevBtn) prevBtn.addEventListener('click', function () { goRoom(sceneState.roomIndex - 1); });
        if (nextBtn) nextBtn.addEventListener('click', function () { goRoom(sceneState.roomIndex + 1); });
        container.querySelectorAll('[data-room-dot]').forEach(function (dotBtn) {
          dotBtn.addEventListener('click', function () { goRoom(+dotBtn.getAttribute('data-room-dot')); });
        });
        syncRoomChrome();
      } else {
        container.innerHTML = buildRoomMarkup(place, place.names);
        bindSvg(container.querySelector('svg'), place);
      }
    }

    function thingExtra(id) {
      if (id === 'station-door') return { open: sceneState.open };
      if (id === 'garage-window') return { busy: !sceneState.units[0] };
      if (id === 'neighborhood-map') return { activePin: sceneState.mapPin };
      if (id === 'request-board') return { cards: sceneState.reqCards };
      if (id === 'status-board') return { units: sceneState.units };
      if (id === 'training-board') return { step: sceneState.drillStep };
      return { state: sceneState.thingStates[id] || '' };
    }

    function getRoomSvg(roomObj) {
      if (!isMulti) return container.querySelector('svg');
      return container.querySelector('svg[data-room-id="' + roomObj.id + '"]');
    }

    function syncSelections() {
      container.querySelectorAll('.scene-thing').forEach(function (el) {
        el.classList.toggle('is-selected', el.getAttribute('data-thing') === sceneState.selected);
      });
    }

    function refreshThing(id, roomObj) {
      var targetRoom = roomObj || getRoom(sceneState.roomIndex);
      var svgEl = getRoomSvg(targetRoom);
      var t = targetRoom.things.filter(function (x) { return x.id === id; })[0];
      var g = svgEl && svgEl.querySelector('[data-thing="' + id + '"]');
      if (!t || !g) return;
      g.innerHTML = at(t.x, t.y, 0, ITEMS[t.item](Object.assign({}, t, thingExtra(id))), t.size || 1);
      syncSelections();
    }

    function findHomeThingAndRoom(id) {
      if (!isMulti) return null;
      for (var rIdx = 0; rIdx < place.rooms.length; rIdx++) {
        var r = place.rooms[rIdx];
        for (var tIdx = 0; tIdx < r.things.length; tIdx++) {
          if (r.things[tIdx].id === id) return { room: r, thing: r.things[tIdx] };
        }
      }
      return null;
    }

    function updatePerson(who, patch, roomObj) {
      var targetRoom = roomObj || getRoom(sceneState.roomIndex);
      var castMap = getCastMap(targetRoom);
      var p = castMap[who];
      if (!p) return;
      var prevSpot = p.spot;
      Object.assign(p, patch);
      var s = targetRoom.people[p.spot] || targetRoom.people[prevSpot];
      var svgEl = getRoomSvg(targetRoom);
      var g = svgEl && svgEl.querySelector('[data-person="' + who + '"]');
      if (!g || !s) return;
      var walkKey = (targetRoom.id || placeId) + ':' + who;
      if (p.spot !== prevSpot) {
        g.classList.add('is-walking');
        g.setAttribute('data-spot', p.spot);
        g.setAttribute('transform', 'translate(' + s[0] + ' ' + s[1] + ')');
        clearTimeout(walkTimers[walkKey]);
        walkTimers[walkKey] = setTimeout(function () {
          if (alive && g.isConnected) g.classList.remove('is-walking');
        }, 650);
      }
      var inner = g.querySelector('.fire-person-inner');
      if (inner) inner.innerHTML = person(p, s);
    }

    function faceDirection(fromX, targetX) {
      if (Math.abs(targetX - fromX) < 35) return 'right';
      return targetX < fromX ? 'left' : 'right';
    }

    function handleTap(id, roomObj) {
      if (!alive) return;
      var targetRoom = roomObj || getRoom(sceneState.roomIndex);
      var svgEl = getRoomSvg(targetRoom);
      if (!svgEl) return;

      if (id === 'station-door') {
        sceneState.open = true;
        var tagEl = svgEl.querySelector('.scene-tag[data-tap="station-door"]');
        if (tagEl) tagEl.remove();
        var doorEl = svgEl.querySelector('[data-thing="station-door"]');
        if (doorEl) doorEl.classList.add('is-open');
        updatePerson('tala', { mood: 'excited', point: 'right', speaking: true }, targetRoom);
        if (o.onEvent) o.onEvent({ type: 'door-open', who: 'tala', mood: 'excited', say: 'Come on inside Station 4! Let’s explore the three firefighter spaces.' });
        return;
      }

      // Live AI mode for Scenario 1: send tapped item or person to FirefighterStory
      if (o.liveAI && placeId === 'home-safety') {
        if (id.indexOf('person-') === 0) {
          var personId = id.slice(7);
          sceneState.selected = id;
          syncSelections();
          if (o.onInspect) {
            o.onInspect({
              kind: 'person',
              id: personId,
              label: (place.names && place.names[personId]) || personId,
              roomId: targetRoom.id,
              roomLabel: targetRoom.label,
              state: 'present',
              isHazard: false,
              condition: personId === 'mika'
                ? 'Mika is standing near the living room sofa holding a small toy.'
                : personId === 'nadia'
                ? 'Mom (Nadia) is standing by the kitchen counter holding a warm mug.'
                : 'Captain Tala is inspecting the room alongside you.'
            });
          }
          return;
        }
        var picked = targetRoom.things.filter(function (x) { return x.id === id; })[0];
        if (!picked) return;
        sceneState.selected = id;
        syncSelections();
        var currentState = sceneState.thingStates[id] || 'uninspected';
        var resolved = currentState === 'resolved';
        if (o.onInspect) {
          o.onInspect({
            kind: 'object',
            id: picked.id,
            label: picked.label || picked.id,
            roomId: targetRoom.id,
            roomLabel: targetRoom.label,
            state: currentState,
            isHazard: Boolean(picked.isHazard),
            resolved: resolved,
            resolveAction: picked.resolveAction || '',
            condition: resolved && picked.conditionAfter ? picked.conditionAfter : (picked.conditionBefore || picked.note || picked.tap)
          });
        }
        return;
      }

      // Non-AI taps (Scenarios 2 & 3)
      if (id.indexOf('person-') === 0) {
        var who = id.slice(7);
        sceneState.selected = id;
        if (placeId === 'home-safety') {
          if (who === 'mika') {
            updatePerson('tala', { spot: 'window', mood: 'smile', point: 'right', speaking: true }, targetRoom);
            updatePerson('mika', { mood: 'happy', arms: 'wave', speaking: true }, targetRoom);
            notify('mika', 'happy', 'Mika: “Captain Tala! I helped pick up my toy car near the sofa.”');
          } else if (who === 'nadia') {
            updatePerson('tala', { spot: 'nadia', mood: 'happy', point: 'right', speaking: true }, targetRoom);
            updatePerson('nadia', { mood: 'happy', arms: 'wave', speaking: true }, targetRoom);
            notify('nadia', 'happy', 'Nadia: “Hi Captain Tala! We love checking around our kitchen together.”');
          } else {
            updatePerson('tala', { mood: 'proud', arms: 'raise', speaking: true }, targetRoom);
            notify('tala', 'proud', 'I’m Captain Tala! Tap any object here in the ' + targetRoom.label.toLowerCase() + ', or use the arrows to check the other rooms.');
          }
        } else if (placeId === 'training-station') {
          if (who === 'mateo') {
            updatePerson('tala', { spot: 'near-colleague', mood: 'smile', point: 'right', speaking: true }, targetRoom);
            updatePerson('mateo', { mood: 'thinking', arms: 'chin', speaking: true }, targetRoom);
            updatePerson('amara', { mood: 'smile', speaking: false }, targetRoom);
            notify('mateo', 'thinking', 'Mateo: “I’m practicing the drill steps slowly so I stay steady and safe.”');
          } else if (who === 'amara') {
            updatePerson('tala', { spot: 'practice-area', mood: 'happy', point: 'right', speaking: true }, targetRoom);
            updatePerson('amara', { mood: 'proud', arms: 'wave', speaking: true }, targetRoom);
            updatePerson('mateo', { mood: 'smile', speaking: false }, targetRoom);
            notify('amara', 'proud', 'Amara: “Good teamwork starts with calm communication during training!”');
          } else {
            updatePerson('tala', { spot: 'practice-area', mood: 'happy', point: 'left', speaking: true }, targetRoom);
            notify('tala', 'happy', 'Remember: every drill in our training station is safe and supervised.');
          }
        } else if (placeId === 'command-room') {
          if (who === 'dev') {
            updatePerson('tala', { spot: 'desk', mood: 'smile', point: 'right', speaking: true }, targetRoom);
            updatePerson('dev', { mood: 'happy', arms: 'wave', speaking: true }, targetRoom);
            updatePerson('amara', { mood: 'smile', speaking: false }, targetRoom);
            notify('dev', 'happy', 'Dev: “Radio and status boards are synced with the garage bay right downstairs.”');
          } else if (who === 'amara') {
            updatePerson('tala', { spot: 'board', mood: 'thinking', point: 'left', speaking: true }, targetRoom);
            updatePerson('amara', { mood: 'happy', arms: 'pointLeft', speaking: true }, targetRoom);
            updatePerson('dev', { mood: 'smile', speaking: false }, targetRoom);
            notify('amara', 'happy', 'Amara: “I’m tracking the incoming request cards and team availability.”');
          } else {
            updatePerson('tala', { spot: 'map', mood: 'proud', point: 'right', speaking: true }, targetRoom);
            notify('tala', 'proud', 'Tap any pin on the neighborhood map, request card, or availability indicator!');
          }
        }
        return;
      }

      if (id.indexOf('pin-') === 0) {
        var pinId = id.slice(4);
        sceneState.mapPin = sceneState.mapPin === pinId ? '' : pinId;
        sceneState.selected = id;
        refreshThing('neighborhood-map', targetRoom);
        updatePerson('tala', { spot: 'map', mood: 'thinking', point: 'right', speaking: true }, targetRoom);
        updatePerson('dev', { mood: 'thinking', arms: 'hold', holds: 'tablet', speaking: false }, targetRoom);
        var pinNames = { school: 'Oak School', park: 'River Park', market: 'Market Square', harbor: 'Harbor Pier' };
        notify('tala', 'thinking', sceneState.mapPin
          ? 'Highlighting ' + (pinNames[pinId] || pinId) + ' on the Station 4 neighborhood map.'
          : 'Cleared map pin focus.');
        return;
      }

      if (id.indexOf('request-') === 0) {
        var rIdx = (+id.slice(8)) - 1;
        var cycle = { open: 'review', review: 'assigned', assigned: 'open' };
        sceneState.reqCards[rIdx] = cycle[sceneState.reqCards[rIdx]] || 'open';
        sceneState.selected = id;
        refreshThing('request-board', targetRoom);
        updatePerson('tala', { spot: 'board', mood: 'smile', point: 'right', speaking: true }, targetRoom);
        updatePerson('amara', { mood: 'thinking', arms: 'pointRight', speaking: false }, targetRoom);
        var cardNames = ['School Drill', 'Hydrant Check', 'Harbor Talk'];
        notify('amara', 'smile', 'Amara updated “' + cardNames[rIdx] + '” status to ' + sceneState.reqCards[rIdx].toUpperCase() + '.');
        return;
      }

      if (id.indexOf('unit-') === 0) {
        var uIdx = +id.slice(5);
        sceneState.units[uIdx] = !sceneState.units[uIdx];
        sceneState.selected = id;
        refreshThing('status-board', targetRoom);
        if (uIdx === 0) refreshThing('garage-window', targetRoom);
        updatePerson('tala', { spot: 'board', mood: sceneState.units[uIdx] ? 'happy' : 'thinking', point: 'right', speaking: true }, targetRoom);
        var unitLabels = ['Engine 1', 'Team A', 'Team B'];
        notify('tala', 'smile', unitLabels[uIdx] + ' is now marked ' + (sceneState.units[uIdx] ? 'READY (visible through the garage window too!)' : 'ACTIVE') + '.');
        return;
      }

      var t = targetRoom.things.filter(function (x) { return x.id === id; })[0];
      if (!t) return;
      sceneState.selected = id;
      if (id === 'training-board') {
        sceneState.drillStep = (sceneState.drillStep + 1) % 4;
      } else {
        sceneState.thingStates[id] = sceneState.thingStates[id] === 'checked' ? '' : 'checked';
      }
      refreshThing(id, targetRoom);

      var castMap = getCastMap(targetRoom);
      var spotKey = t.spot || t.area;
      var talaSpot = spotKey && targetRoom.people[spotKey] ? spotKey : (castMap.tala ? castMap.tala.spot : 'tala');
      var talaPos = targetRoom.people[talaSpot] || [600, 750];
      var dir = faceDirection(talaPos[0], t.x);
      var checked = sceneState.thingStates[id] === 'checked' || sceneState.drillStep > 0;
      var mood = id === 'smoke-alarm' || id === 'stove' ? (checked ? 'proud' : 'thinking') : (checked ? 'happy' : 'smile');
      updatePerson('tala', { spot: talaSpot, mood: mood, point: dir, speaking: true }, targetRoom);

      if (placeId === 'home-safety') {
        if (targetRoom.id === 'home-living') updatePerson('mika', { mood: checked ? 'surprised' : 'smile', arms: checked ? 'raise' : 'down', speaking: false }, targetRoom);
        if (targetRoom.id === 'home-kitchen') updatePerson('nadia', { mood: checked ? 'happy' : 'smile', arms: 'hold', holds: 'mug', speaking: false }, targetRoom);
      } else if (placeId === 'training-station' && t.area === 'practice-area') {
        updatePerson('mateo', { mood: checked ? 'proud' : 'smile', arms: checked ? 'cheer' : 'down', speaking: false }, targetRoom);
        updatePerson('amara', { mood: 'happy', arms: 'hold', holds: 'radio', speaking: false }, targetRoom);
      } else if (placeId === 'command-room' && (id === 'dispatch-radio' || id === 'command-monitor')) {
        updatePerson('dev', { mood: checked ? 'excited' : 'smile', arms: 'hold', holds: 'radio', speaking: false }, targetRoom);
      }
      notify('tala', mood, t.note || t.tap);
    }

    function applyHomeActions(spec) {
      if (!alive || placeId !== 'home-safety' || !spec || typeof spec !== 'object') return { applied: [] };
      var targetRoom = getRoom(sceneState.roomIndex);
      var applied = [];
      var targetId = typeof spec.targetId === 'string' ? spec.targetId : sceneState.selected;
      var actions = Array.isArray(spec.visualActions) ? spec.visualActions : [];
      var RESOLVE_MAP = {
        resolve_toys: 'toys',
        resolve_smoke_alarm: 'smoke-alarm',
        resolve_hallway_socket: 'hallway-socket',
        resolve_toaster: 'toaster',
        resolve_stove: 'stove'
      };

      actions.forEach(function (act) {
        if (act === 'highlight_selected' && targetId) {
          sceneState.selected = targetId;
          syncSelections();
          applied.push(act);
        } else if (act === 'clear_highlight') {
          sceneState.selected = '';
          syncSelections();
          applied.push(act);
        } else if (act === 'tala_approach_selected' && targetId) {
          var spotName = 'tala', dir = 'none';
          if (targetId === 'person-mika' || targetId === 'mika') {
            spotName = targetRoom.people.window ? 'window' : 'tala';
            dir = 'right';
          } else if (targetId === 'person-nadia' || targetId === 'nadia') {
            spotName = targetRoom.people.nadia ? 'nadia' : 'tala';
            dir = 'left';
          } else {
            var found = findHomeThingAndRoom(targetId);
            if (found && found.room.id === targetRoom.id) {
              spotName = found.thing.spot && targetRoom.people[found.thing.spot] ? found.thing.spot : 'tala';
              var pos = targetRoom.people[spotName] || [600, 750];
              dir = faceDirection(pos[0], found.thing.x);
            }
          }
          if (targetRoom.people[spotName]) {
            updatePerson('tala', { spot: spotName, point: dir }, targetRoom);
            applied.push(act);
          }
        } else if (act === 'tala_step_back') {
          updatePerson('tala', { spot: 'tala', point: 'none' }, targetRoom);
          applied.push(act);
        } else if (act === 'toggle_lamp_check') {
          var lampInfo = findHomeThingAndRoom('table-lamp');
          if (lampInfo) {
            sceneState.thingStates['table-lamp'] = sceneState.thingStates['table-lamp'] === 'checked' ? '' : 'checked';
            refreshThing('table-lamp', lampInfo.room);
            applied.push(act);
          }
        } else if (RESOLVE_MAP[act]) {
          var itemId = RESOLVE_MAP[act];
          var itemInfo = findHomeThingAndRoom(itemId);
          if (itemInfo) {
            sceneState.thingStates[itemId] = 'resolved';
            refreshThing(itemId, itemInfo.room);
            applied.push(act);
          }
        }
      });

      var speaker = typeof spec.speaker === 'string' ? spec.speaker : 'tala';
      var owlMoods = Object.keys(OWL_MOODS);
      var humanMoods = Object.keys(HUMAN_MOODS);
      var adultArms = Object.keys(ADULT_ARMS);
      var talaPatch = { speaking: speaker === 'tala' };
      if (owlMoods.indexOf(spec.talaMood) !== -1) talaPatch.mood = spec.talaMood;
      updatePerson('tala', talaPatch, targetRoom);

      if (targetRoom.id === 'home-living') {
        var mikaPatch = { speaking: speaker === 'mika' };
        if (humanMoods.indexOf(spec.familyMood) !== -1) mikaPatch.mood = spec.familyMood;
        if (spec.familyArms) mikaPatch.arms = spec.familyArms;
        updatePerson('mika', mikaPatch, targetRoom);
      } else if (targetRoom.id === 'home-kitchen') {
        var nadiaPatch = { speaking: speaker === 'nadia', holds: 'mug' };
        if (humanMoods.indexOf(spec.familyMood) !== -1) nadiaPatch.mood = spec.familyMood;
        if (adultArms.indexOf(spec.familyArms) !== -1) nadiaPatch.arms = spec.familyArms;
        updatePerson('nadia', nadiaPatch, targetRoom);
      }

      if (targetId && !sceneState.thingStates[targetId]) {
        var markSafe = findHomeThingAndRoom(targetId);
        if (markSafe && !markSafe.thing.isHazard && spec.markSafeChecked) {
          sceneState.thingStates[targetId] = 'checked';
        }
      }
      return { applied: applied, roomId: targetRoom.id };
    }

    function getHomeSnapshot() {
      if (placeId !== 'home-safety') return null;
      var activeRoom = getRoom(sceneState.roomIndex);
      return {
        roomIndex: sceneState.roomIndex,
        roomId: activeRoom.id,
        roomLabel: activeRoom.label,
        selected: sceneState.selected,
        rooms: place.rooms.map(function (r) {
          return {
            id: r.id,
            label: r.label,
            characters: r.cast.map(function (c) {
              var live = (sceneState.roomCasts[r.id] && sceneState.roomCasts[r.id][c.who]) || c;
              return { id: c.who, name: place.names[c.who] || c.who, mood: live.mood };
            }),
            objects: r.things.filter(function (t) { return t.id !== 'people' && t.tap; }).map(function (t) {
              var st = sceneState.thingStates[t.id] || 'uninspected';
              return {
                id: t.id,
                label: t.label || t.id,
                isHazard: Boolean(t.isHazard),
                resolveAction: t.resolveAction || '',
                state: st,
                condition: st === 'resolved' && t.conditionAfter ? t.conditionAfter : (t.conditionBefore || t.note || t.tap)
              };
            })
          };
        })
      };
    }

    function notify(who, mood, text) {
      if (o.onEvent) o.onEvent({ type: 'tap', who: who, mood: mood, say: text, selected: sceneState.selected });
    }

    buildFullScene();
    return {
      moveArea: function (areaObj) {
        if (!alive || !areaObj) return;
        sceneState.selected = '';
        syncSelections();
        updatePerson('tala', { spot: areaObj.whoSpot, mood: 'smile', point: 'right', speaking: true });
        notify('tala', 'smile', areaObj.say);
      },
      goRoom: goRoom,
      applyHomeActions: applyHomeActions,
      getHomeSnapshot: getHomeSnapshot,
      reset: function () {
        if (!alive) return;
        sceneState.selected = '';
        sceneState.roomIndex = 0;
        sceneState.thingStates = {};
        sceneState.mapPin = '';
        sceneState.reqCards = ['open', 'open', 'open'];
        sceneState.units = [true, true, true];
        sceneState.drillStep = 0;
        resetCasts();
        buildFullScene();
        if (o.liveAI && o.onRoomChange) {
          o.onRoomChange({ roomIndex: 0, roomId: getRoom(0).id, roomLabel: getRoom(0).label, hello: getRoom(0).hello, reset: true });
        } else {
          notify('tala', 'smile', isMulti ? getRoom(0).hello : place.hello);
        }
      },
      stop: function () {
        alive = false;
        Object.keys(walkTimers).forEach(function (k) { clearTimeout(walkTimers[k]); });
      }
    };
  }

  root.FirefighterScenes = {
    places: ['home-safety', 'training-station', 'command-room'].map(function (id) {
      var p = PLACES[id];
      return { id: id, num: p.num, title: p.title, age: p.age, skill: p.skill, teaser: p.teaser, where: p.where, hello: p.hello, areas: p.areas };
    }),
    HOME_VISUAL_ACTIONS: HOME_VISUAL_ACTIONS,
    TALA_MOODS: Object.keys(OWL_MOODS),
    FAMILY_MOODS: Object.keys(HUMAN_MOODS),
    FAMILY_ARMS: Object.keys(ADULT_ARMS),
    names: function (placeId) { return (PLACES[placeId] && PLACES[placeId].names) || {}; },
    portrait: portrait,
    talaFace: talaFace,
    svg: svg,
    play: play
  };
})(typeof window !== 'undefined' ? window : this);
