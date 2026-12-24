// Hoot's Design Studio: design an outfit that suits the place, do one sewing step, mend something loved, then watch the fashion show.
// One short day of 5 customers, then it is closed for 24 hours (jobkit.js).
function startFashion(box) {
  var A = ART, C = CLOTHES, K = A.K, T = A.T, M = C.M, S = C.S, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone;
  var FONT = 'font-family="Fredoka,sans-serif" font-weight="600"', keys = Object.keys;

  // ----- where the customers are going. shapes and fabrics that suit it, and what they say when it does not -----
  var TRIPS = {
    rain: { day: 1, says: 'I am going for a walk in the rain.', shapes: ['coat'], fabrics: ['rain'], shape: 'My arms and legs would get wet!', fabric: 'The rain would come right through!', bye: 'Splash! I am so dry!', show: 'Ready for the rain' },
    snow: { day: 1, says: 'I want to build a snowman today!', shapes: ['coat'], fabrics: ['wool', 'fleece'], shape: 'Brr! I need to cover up more.', fabric: 'Brr! That is not warm enough.', bye: 'So warm! Thank you!', show: 'Ready for the snow' },
    beach: { day: 1, says: 'I am going to the beach. It is so hot!', shapes: ['dress', 'shorts'], fabrics: ['cotton'], shape: 'Phew! That covers too much for a hot day.', fabric: 'I need something light and cool.', bye: 'Nice and cool! Thank you!', show: 'Ready for the beach' },
    garden: { day: 1, says: 'I will dig in the garden and get so messy!', shapes: ['overalls'], fabrics: ['denim'], shape: 'I need something with a bib, for all the mud!', fabric: 'That could rip. I need strong cloth.', bye: 'Now I can dig all day!', show: 'Ready for the garden' },
    race: { day: 1, says: 'I have a running race!', shapes: ['shorts'], fabrics: ['cotton'], shape: 'I need my legs free to run fast!', fabric: 'I will get hot when I run. Something light?', bye: 'Zoom! I can run so fast!', show: 'Ready to race' },
    party: { day: 2, says: 'It is my birthday party! I want to shine.', shapes: ['dress', 'shorts', 'gown'], fabrics: ['silk'], shape: 'Hmm, that is not a party outfit.', fabric: 'I want something soft and shiny!', bye: 'I look so shiny! Thank you!', show: 'Ready to party' },
    sleep: { day: 3, says: 'I am going to a sleepover!', shapes: ['pajamas'], fabrics: ['fleece', 'cotton'], shape: 'I need something to sleep in.', fabric: 'I could not sleep in that. Something cozy?', bye: 'So cozy! Good night!', show: 'Ready for a sleepover' },
    ball: { day: 5, says: 'I am invited to a royal ball!', shapes: ['gown'], fabrics: ['silk'], shape: 'I need the biggest dress you have!', fabric: 'It should shine like gold!', bye: 'I feel like a star! Thank you!', show: 'Ready for the ball' }
  };
  var NAMES = { coral: 'coral', yellow: 'yellow', green: 'green', teal: 'teal', blue: 'blue', purple: 'purple', white: 'white', navy: 'dark blue' };

  // ----- old things that somebody loves, about 130 wide, the middle is 0,0 -----
  var DIM = 'rgba(74,48,110,.13)', LIT = 'rgba(255,255,255,.36)', STITCH = 'stroke="#FFDF8E" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round"';
  function edge(x0, x1, y, n, h) { var o = '', w = (x1 - x0) / n; for (var i = 0; i < n; i++) o += ' Q' + (x0 + w * (i + .5)).toFixed(1) + ' ' + (y + h) + ' ' + (x0 + w * (i + 1)).toFixed(1) + ' ' + y; return o; }
  var OLD = {
    jacket: { says: 'My grandma made this jacket. Now it has a hole.', fresh: 'bag', art: function () { return p('M-22 -44 C-44 -42 -56 -14 -60 24 L-42 29 L-34 0 L-36 44 C-14 50 14 50 36 44 L34 0 L42 29 L60 24 C56 -14 44 -42 22 -44 C10 -32 -10 -32 -22 -44 Z', '#8DB6F4', S) + p('M16 -42 C24 -14 22 22 18 47 L35 43 L33 0 L42 28 L59 23 C55 -14 44 -40 24 -43 Z', DIM, '') + p('M-30 -34 C-44 -24 -50 0 -54 22 L-47 24 C-42 2 -38 -16 -26 -34 Z', LIT, '') + ln('M0 -34 V47', K, 1.8) + ln('M-35 38 C-14 44 14 44 35 38 M-57 17 L-40 22 M57 17 L40 22', '#FFF8EA', 3.4) + p('M0 -30 C-6 -14 -28 -14 -33 -30 C-33 -40 -26 -46 -20 -47 C-15 -37 -8 -32 0 -30 Z M0 -30 C6 -14 28 -14 33 -30 C33 -40 26 -46 20 -47 C15 -37 8 -32 0 -30 Z', '#FFF8EA', S) + many(3, function (i) { return c(-6, -8 + i * 17, 3.2, '#FFCF5C', M); }) + C.rose(-20, 6, .7); }, hole: [18, 16] },
    jeans: { says: 'These are my lucky jeans. The knee is torn!', fresh: 'bag', art: function () { return '<g transform="scale(.78 1.08)">' + p('M-30 -48 C-10 -45 10 -45 30 -48 C38 -14 40 20 41 46 C30 51 14 51 6 48 L0 -8 L-6 48 C-14 51 -30 51 -41 46 C-40 20 -38 -14 -30 -48 Z', '#7D9FE0', S) + p('M14 -46 C24 -16 26 20 26 50 L40 46 C39 18 37 -14 29 -47 Z M-14 -10 C-13 14 -13 34 -14 50 L-7 48 L-1 -8 Z', DIM, '') + p('M-26 -36 C-33 -10 -35 20 -36 46 L-29 48 C-28 20 -26 -8 -19 -36 Z', LIT, '') + p('M-30 -48 C-10 -45 10 -45 30 -48 L32 -37 C10 -33 -10 -33 -32 -37 Z', '#6485CF', M) + p('M0 -34 V-12 M-28 -24 C-16 -22 -14 -30 -14 -34 M28 -24 C16 -22 14 -30 14 -34', 'none', STITCH) + p('M-41 38 C-30 43 -14 43 -6 40 V49 C-14 52 -30 52 -42 47 Z M41 38 C30 43 14 43 6 40 V49 C14 52 30 52 42 47 Z', '#C9D9F8', M) + c(0, -41, 3.4, '#FFCF5C', M) + '</g>'; }, hole: [16, 16] },
    blanket: { says: 'I had this blanket as a baby. It ripped.', fresh: 'pillow', art: function () { return p('M-56 -40' + edge(-56, 56, -40, 9, -9) + ' L58 38' + edge(58, -58, 38, 9, 11) + ' Z', '#FFF8EA', S) + p('M-50 -36 C-20 -40 20 -32 50 -36 L52 34 C20 38 -20 30 -52 34 Z', '#A6DFC2', M) + p('M24 -34 C32 -10 34 14 32 36 L52 34 L50 -36 Z', DIM, '') + p('M-44 -33 C-46 -10 -46 12 -46 32 L-38 32 C-38 10 -38 -12 -36 -34 Z', LIT, '') + [[-26, -20], [26, -20], [-28, 18], [30, 18], [-6, 24]].map(function (q) { return C.rose(q[0], q[1], .52); }).join(''); }, hole: [4, 0] },
    sweater: { says: 'My favorite sweater is torn. My dad gave it to me.', fresh: 'pillow', art: function () { return p('M-20 -45 C-44 -42 -56 -12 -61 22 L-43 28 L-33 2 C-34 18 -35 32 -35 44 C-14 49 14 49 35 44 C35 32 34 18 33 2 L43 28 L61 22 C56 -12 44 -42 20 -45 C10 -36 -10 -36 -20 -45 Z', '#FFD067', S) + p('M14 -42 C22 -14 21 20 18 47 L34 44 C34 28 34 14 33 2 L43 27 L60 21 C55 -12 44 -40 22 -44 Z', DIM, '') + p('M-28 -36 C-43 -26 -50 -2 -55 20 L-48 22 C-42 0 -37 -18 -24 -36 Z', LIT, '') + ln('M-32 -14 l5.4 6 l5.4 -6 l5.4 6 l5.4 -6 l5.4 6 l5.4 -6 l5.4 6 l5.4 -6 l5.4 6 l5.4 -6 l5.4 6', '#FFF8EA', 3) + ln('M-32 -4 h64', '#F9937F', 2.6) + p('M-35 36 C-14 41 14 41 35 36 V45 C14 50 -14 50 -35 45 Z M-59 13 L-40 19 L-43 29 L-62 23 Z M59 13 L40 19 L43 29 L62 23 Z', '#F9937F', M) + p('M-20 -46 C-10 -36 10 -36 20 -46 L23 -38 C12 -26 -12 -26 -23 -38 Z', '#F9937F', S); }, hole: [2, 16] }
  };
  var FRESH = { bag: ['a bag', function (f) { return p('M-24 -14 C-26 -58 26 -58 24 -14', 'none', 'stroke="' + K + '" stroke-width="9.4"') + p('M-24 -14 C-26 -58 26 -58 24 -14', 'none', 'stroke="#FFCF5C" stroke-width="4.8"') + p('M-38 -18 C-46 0 -52 22 -50 36 C-46 50 46 50 50 36 C52 22 46 0 38 -18 Z', f, S) + p('M20 -18 C32 0 34 26 26 45 C42 44 49 42 49 35 C51 22 45 0 37 -17 Z', DIM, '') + p('M-32 -8 C-40 8 -44 22 -43 34 L-36 38 C-37 22 -33 8 -25 -8 Z', LIT, '') + p('M-42 -22 H42 V-14' + edge(42, -42, -14, 7, 8) + ' Z', '#FFF8EA', S) + C.bow(0, -17, .72, '#F9937F'); }],
    pillow: ['a pillow', function (f) { return p('M-54 -38' + edge(-54, 54, -38, 8, -10) + ' C62 -14 62 16 56 40' + edge(56, -56, 40, 8, 10) + ' C-62 16 -62 -14 -54 -38 Z', '#FFF8EA', S) + p('M-47 -32 C-20 -38 20 -38 47 -32 C52 -10 52 14 48 34 C20 40 -20 40 -48 34 C-52 14 -52 -10 -47 -32 Z', f, M) + p('M26 -36 C36 -12 36 16 28 38 L47 33 C51 14 51 -10 46 -32 Z', DIM, '') + p('M-40 -28 C-43 -10 -43 12 -40 30 L-32 32 C-35 12 -35 -10 -31 -30 Z', LIT, ''); }] };
  var OLDCOL = { jacket: '#8DB6F4', jeans: '#7D9FE0', blanket: '#A6DFC2', sweater: '#FFD067' };
  var PATCH = { heart: ['Heart', function (k) { return at(0, -8 * k, 2 * k, p(A.heart, '#FF8F80', 'stroke="' + K + '" stroke-width="1.2"')); }], star: ['Star', function (k) { return at(0, 0, 2.2 * k, p(A.star, '#FFD25E', 'stroke="' + K + '" stroke-width="1.1" stroke-linejoin="round"')); }],
    flower: ['Flower', function (k) { return at(0, 0, k, many(6, function (i) { return c((10 * Math.cos(i * 1.047)).toFixed(1), (10 * Math.sin(i * 1.047)).toFixed(1), 7.4, '#fff', M); }) + c(0, 0, 6.6, '#FFC93F', M)); }], leaf: ['Leaf', function (k) { return at(0, 0, k, p('M-13 15 C-22 -8 -4 -20 17 -17 C21 4 8 20 -13 15 Z', '#7CC48F', M) + ln('M-16 19 L8 -8 M-5 6 L-7 -5 M-1 2 L9 3', K, 1.8)); }] };
  function hole(x, y) { return at(x, y, 1, p('M-13 -2 L-8 -10 L-2 -7 L4 -12 L8 -5 L14 0 L8 6 L4 12 L-3 8 L-10 9 Z', '#6A5A80', M) + ln('M-8 -2 l6 -3 M0 3 l7 -2', '#C9BCE0', 1.6)); }

  // ----- the studio: 640 x 262. The phone shows the middle -----
  var PX = 340, PY = 118;
  var SCENE = A.grad('fdw', '#BCCBF2', '#DCE4F8') + r(0, -50, 640, 312, 0, 'url(#fdw)', '') + many(17, function (i) { return ln('M' + (i * 40) + ' -50 V176', '#CDD8F6', 9); }) + r(0, 174, 640, 28, 0, '#FFF6E6', '') + ln('M0 174 H640', '#E0B565', 3) + many(11, function (i) { return r(12 + i * 60, 180, 44, 16, 2, 'none', 'stroke="#EBD3A4" stroke-width="2"'); }) + r(0, 202, 640, 60, 0, '#E9C79A', '') + many(17, function (i) { return ln('M' + (320 + (i - 8) * 44) + ' 202 L' + (320 + (i - 8) * 60) + ' 262', '#D3A871', 1.7); }) +
    // window with curtains
    r(28, 36, 104, 96, 5, '#fff') + A.grad('fds', '#A9DBF3', '#F3F7E4') + r(36, 44, 88, 80, 3, 'url(#fds)', T) + A.cloud(66, 66, 1) + A.cloud(104, 84, .7) + p('M36 112 C60 98 90 114 124 102 V124 H36 Z', '#9BD3A2', '') + ln('M80 44 V124', '#fff', 5) + p('M20 32 H64 C62 62 50 88 28 98 L26 138 H16 Z', '#FFF3DA', M) + p('M140 32 H96 C98 62 110 88 132 98 L134 138 H144 Z', '#FFF3DA', M) + ln('M22 100 H32 M128 100 H138', '#E0B565', 5) + ln('M12 31 H148', '#E0B565', 6) + c(12, 31, 5, '#E0B565', T) + c(148, 31, 5, '#E0B565', T) +
    // big golden mirror behind the customer
    A.shade(PX, 246, 92, 8) + p('M' + (PX - 74) + ' 218 V72 C' + (PX - 74) + ' -24 ' + (PX + 74) + ' -24 ' + (PX + 74) + ' 72 V218 Z', '#F2C65F') + A.grad('fdm', '#F4FAFF', '#D3E7F6') + p('M' + (PX - 64) + ' 214 V73 C' + (PX - 64) + ' -11 ' + (PX + 64) + ' -11 ' + (PX + 64) + ' 73 V214 Z', 'url(#fdm)', T) + ln('M' + (PX - 50) + ' 96 L' + (PX - 26) + ' 48 M' + (PX - 50) + ' 124 L' + (PX - 40) + ' 104', '#fff', 6) + many(7, function (i) { var a = Math.PI * (1.1 + i * .1333); return c((PX + 69 * Math.cos(a)).toFixed(1), (72 + 68 * Math.sin(a)).toFixed(1), 3.6, '#FFF9E0', 'stroke="#C98F2E" stroke-width="1.4"'); }) +
    // rail of clothes
    ln('M180 88 H252 M186 88 V224 M246 88 V224 M178 226 H194 M238 226 H254', K, 7) + ln('M180 88 H252 M186 88 V224 M246 88 V224 M178 226 H194 M238 226 H254', '#E0B565', 3.6) + [['coat', 'green', 201], ['dress', 'coral', 217], ['dress', 'yellow', 232]].map(function (q) { return ln('M' + q[2] + ' 90 V99', K, 1.8) + at(q[2], 98, .56, C.garment({ shape: q[0], color: q[1], fabric: 'cotton', pattern: q[0] === 'coat' ? 'plain' : 'flowers', bare: 1 })); }).join('') + r(197, 206, 38, 18, 3, '#fff', M) + r(194, 201, 44, 8, 3, '#C0A3F2', M) + ln('M216 201 V224', '#C0A3F2', 4) +
    // shelves of cloth
    [70, 112].map(function (y) { return r(492, y, 130, 7, 2, '#E0B565', T); }).join('') + ['#F58E78', '#8FB4F5', '#FFD25E', '#7FC98F', '#C0A3F2', '#6CC4C0'].map(function (f, i) { return r(497 + i * 20, 36 + i % 2 * 5, 17, 34 - i % 2 * 5, 3, f, T) + e(505.5 + i * 20, 37 + i % 2 * 5, 8.4, 3.4, '#fff', T); }).join('') + ['#EE7C66', '#5E9ED0', '#57A77E', '#F2A93C'].map(function (f, i) { return r(499 + i * 17, 93, 12, 17, 1, f, T) + r(497 + i * 17, 90, 16, 5, 2, '#FFF1D6', T) + r(497 + i * 17, 107, 16, 5, 2, '#FFF1D6', T); }).join('') + r(574, 88, 40, 24, 3, '#fff', T) + r(571, 84, 46, 8, 3, '#FA9E88', T) + ln('M594 84 V112', '#FA9E88', 4) +
    // sewing table
    A.shade(556, 252, 70, 5) + ln('M500 192 V250 M612 192 V250', '#A8744A', 7) + r(488, 184, 138, 11, 4, '#D9A66E') + r(520, 195, 72, 20, 3, '#C98F5A', T) + c(556, 205, 3, '#FFE08A', T) + r(512, 174, 84, 11, 3, '#6CC4C0') + p('M586 175 V136 H532 V148 H518 V132 C518 122 524 118 532 118 H592 C602 118 606 124 606 132 V175 Z', '#6CC4C0') + ln('M540 127 H572', '#fff', 4) + ln('M525 148 V173', '#8D93A8', 3) + c(610, 146, 9, '#E0B565', M) + r(562, 106, 14, 13, 2, '#EE7C66', T) + p('M488 184 C498 174 514 172 528 173 L526 194 C512 206 500 196 488 208 Z', '#FFD25E', M) +
    // Hoot, and the round stage
    A.shade(92, 252, 50, 6) + at(92 - 80 * .98, 108, .98, A.hoot('Fashion Designer')) + e(PX, 236, 84, 13, '#E0B565') + e(PX, 230, 84, 13, '#FFF6E6') + e(PX, 230, 66, 8.6, '#FCE6C2', '') + '<g class="fd-guest"></g>';

  var kit = JOB.run(box, { job: 'Fashion Designer', place: 'The design studio', save: 'kidventure-fashion-preview', scene: SCENE, wide: [0, -26, 640, 288], phone: [160, -42, 360, 304], pay: [PX - 132, 34],
    news: function (day) { return { 2: [C.swatch({ fabric: 'silk', color: 'yellow' }), 'Shiny silk'], 3: [at(0, -13, .5, C.garment({ shape: 'pajamas', fabric: 'fleece', color: 'blue', pattern: 'stars' })), 'Pajamas'], 4: [at(0, 0, 1.1, gridArt()), 'Matching sides'], 5: [at(0, -29, .5, C.garment({ shape: 'gown', fabric: 'silk', color: 'yellow', pattern: 'plain' })), 'Ball gowns'] }[day]; } });
  function gridArt() { return many(8, function (i) { var x = i % 4, y = i >> 2; return r(-26 + x * 13, -13 + y * 13, 13, 13, 1, (x === 0 || x === 3) !== !!y ? '#FA9E88' : '#fff', M); }) + ln('M0 -18 V18', K, 3); }
  var s = kit.s, work = kit.work, guest = kit.q('.fd-guest'), clean = true, busy = false, now = 0;
  function open(list) { return keys(list).filter(function (k) { var d = list[k]; return (Array.isArray(d) ? d[d.length - 1] : d.day) <= s.day; }); }

  // ----- the day: four customers want something new, the last one brings something old -----
  function trip(kind) {
    var q = { kind: kind, look: {} }, d = s.day; q.like = d > 1 && kind !== 'ball' && any(2) ? keys(C.COLORS)[any(7)] : ''; q.print = d > 3 && kind !== 'ball' && any(2) ? keys(C.PATTERNS)[1 + any(5)] : ''; if (kind === 'ball') q.like = 'yellow';
    q.text = TRIPS[kind].says + (q.like && q.print ? ' I love ' + NAMES[q.like] + ' and ' + q.print + '.' : q.like ? ' I love ' + NAMES[q.like] + '.' : q.print ? ' I love ' + q.print + '.' : ''); return q;
  }
  function sewing(kind) {
    var d = s.day, q = { kind: kind }, a;
    if (kind === 'measure') { q.two = d > 2 && any(2); q.each = q.two ? 2 + any(4) : 3 + any(7); q.n = q.two ? q.each * 2 : q.each; }
    if (kind === 'stitch') { q.by = d < 3 ? 1 : d < 5 ? 2 : [2, 5, 10][any(3)]; q.shape = any(3); }
    if (kind === 'buttons') { q.need = 4 + any(Math.min(6, 2 + d)); q.has = 1 + any(q.need - 2); a = q.need - q.has; q.opts = shuffle([a, a + 1, a > 1 ? a - 1 : a + 2]); }
    if (kind === 'beads') { q.unit = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2], [0, 1, 2, 1]].slice(0, d < 4 ? 3 : 5)[any(d < 4 ? 3 : 5)]; q.cols = shuffle([0, 1, 2, 3]); }
    if (kind === 'mirror') { a = Math.min(6, 2 + Math.floor(d / 2)); q.on = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, a); }
    return q;
  }
  function begin() {
    if (s.cast.length !== 5 || s.ask.length !== 5) {
      var t = open(TRIPS), fresh = t.filter(function (k) { return TRIPS[k].day === s.day && s.day > 1; })[0], set = shuffle(t).slice(0, 4), sew = ['measure', 'stitch', 'buttons', 'beads']; if (s.day > 3) sew.push('mirror');
      if (fresh && set.indexOf(fresh) < 0) set[any(4)] = fresh; sew = shuffle(sew).slice(0, 4); if (s.day === 4 && sew.indexOf('mirror') < 0) sew[0] = 'mirror';
      var old = keys(OLD)[(s.day - 1 + any(2)) % 4];
      s.cast = shuffle(ANIMALS.names.map(function (n, i) { return i; })).slice(0, 5); s.ask = set.map(function (k, i) { var q = trip(k); q.sew = sewing(sew[i]); return q; }).concat({ kind: 'mend', old: old, text: OLD[old].says, look: { shape: 'shorts', fabric: 'cotton', color: keys(C.COLORS)[any(6)], pattern: 'plain', extra: 'none' } }); s.done = []; kit.save();
    }
    kit.top(); next();
  }
  function face(m) { guest.setAttribute('class', 'fd-guest ' + m); }
  function drawGuest(held) { guest.innerHTML = at(PX, PY, .98, C.person(s.cast[now], s.ask[now].look) + (held || '')); }
  function heldArt(q, done) { return at(60, 78, .54, (done && done.fresh ? FRESH[OLD[q.old].fresh][1](OLDCOL[q.old]) + at(0, 10, 1, PATCH[done.patch][1](1.1)) : OLD[q.old].art() + (done ? at(OLD[q.old].hole[0], OLD[q.old].hole[1], 1, PATCH[done.patch][1](.95)) : hole(OLD[q.old].hole[0], OLD[q.old].hole[1])))) + c(46, 53, 7.6, ANIMALS.fur[s.cast[s.ask.indexOf(q)]], S); }
  async function next() {
    now = s.done.length; clean = true; busy = false; kit.ready = false; kit.say(''); work.innerHTML = '<div class="fd-desk"></div>'; kit.hint('Next customer!'); var q = s.ask[now], mend = q.kind === 'mend';
    drawGuest(mend ? heldArt(q) : ''); face(mend ? 'is-sad is-in' : 'is-in'); tone(SOUND.bell); await kit.wait(500); kit.say(q.text);
    if (mend) mending(q); else if (q.made) sew(q); else design(q); kit.ready = true;
  }
  function desk(html, tip) { work.innerHTML = '<div class="fd-desk">' + html + '</div>'; kit.hint(tip); }
  function onTap(fn) { work.firstChild.addEventListener('click', function (ev) { var b = ev.target.closest('button,[role=button]'); if (b && !b.disabled && !busy) fn(b); }); work.firstChild.addEventListener('keydown', function (ev) { var b = ev.target.closest('[role=button]'); if (b && !busy && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); fn(b); } }); }
  function oops(t) { clean = false; tone(SOUND.oops); kit.hint(t); }
  async function win(t) {
    if (busy) return; busy = true; kit.ready = false; tone(SOUND.good); face('is-happy'); kit.say(t); kit.hint('You are a real designer!'); work.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    await kit.wait(500); kit.pay(now, kit.fee(clean)); await kit.wait(1900); if (s.done.length >= kit.PER_DAY) show(); else next();
  }

  // ----- 1. design: shape, cloth, color, pattern, extra. The customer wears it right away -----
  var STEPS = [['shape', 'Shape', 'Pick a shape.'], ['fabric', 'Cloth', 'Pick the cloth.'], ['color', 'Color', 'Pick any color you like.'], ['pattern', 'Pattern', 'Pick a pattern.'], ['extra', 'Extra', 'Add a finishing touch.']];
  function design(q) {
    var on = 0, look = q.look;
    function pic(step, k) {
      if (step === 'shape') return '<svg viewBox="' + (k === 'gown' ? '-74 -4 148 130' : '-56 -8 112 118') + '" width="' + (k === 'gown' ? 76 : 62) + '">' + C.garment({ shape: k, bare: 1, fabric: k === 'coat' ? 'wool' : '', color: look.color || 'blue' }) + '</svg>';
      if (step === 'fabric') return '<svg viewBox="-29 -25 58 48" width="60">' + C.swatch({ fabric: k, color: look.color || 'blue' }) + '</svg>';
      if (step === 'color') return '<svg viewBox="-17 -17 34 34" width="46">' + c(0, 0, 14, C.COLORS[k], S) + p('M-8 -5 q2 -5 7 -5', 'none', 'stroke="rgba(255,255,255,.75)" stroke-width="3" stroke-linecap="round"') + '</svg>';
      if (step === 'pattern') return '<svg viewBox="-29 -25 58 48" width="60">' + C.swatch({ pattern: k, color: look.color || 'blue' }) + '</svg>';
      return '<svg viewBox="-28 -28 56 56" width="54">' + ({ none: ln('M-9 0 H9', '#A79CC4', 5), bow: C.bow(0, -4, 1.25, '#F4766F'), rose: C.rose(0, 0, 1.5), pearls: at(0, -9, 1.15, C.extra('pearls')), scarf: at(0, -17, .84, C.extra('scarf')), sparkle: at(0, 0, 1.4, p('M0 -13 C1.4 -4 4 -1.4 13 0 C4 1.4 1.4 4 0 13 C-1.4 4 -4 1.4 -13 0 C-4 -1.4 -1.4 -4 0 -13 Z', '#FFE58F', M)) })[k] + '</svg>';
    }
    function label(step, k) { return step === 'shape' ? C.SHAPES[k][0] : step === 'fabric' ? C.FABRICS[k][0] + '<small>' + C.FABRICS[k][1] + '</small>' : step === 'color' ? NAMES[k][0].toUpperCase() + NAMES[k].slice(1) : step === 'pattern' ? C.PATTERNS[k] : C.EXTRAS[k]; }
    function draw(tip) {
      var st = STEPS[on][0], list = { shape: open(C.SHAPES), fabric: open(C.FABRICS), color: keys(C.COLORS), pattern: keys(C.PATTERNS), extra: keys(C.EXTRAS) }[st];
      desk('<div class="fd-tabs">' + STEPS.map(function (x, i) { return '<button type="button" data-tab="' + i + '" class="' + (i === on ? 'is-on' : look[x[0]] ? 'is-set' : '') + '"' + (i === on ? ' aria-current="step"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div><div class="fd-tiles is-' + st + '">' + list.map(function (k) { return '<button type="button" data-k="' + k + '" class="' + (look[st] === k ? 'is-on' : '') + '" aria-pressed="' + (look[st] === k) + '">' + pic(st, k) + '<span>' + label(st, k) + '</span></button>'; }).join('') + '</div><button type="button" class="jg-btn" data-next' + (look[st] ? '' : ' disabled') + '>' + (on < 4 ? 'Next' : 'All done!') + '</button>', tip || STEPS[on][2]);
      onTap(function (b) {
        if (b.dataset.tab) { on = Number(b.dataset.tab); tone(SOUND.pop); draw(); return; }
        if (b.dataset.k) { look[st] = b.dataset.k; kit.save(); tone(SOUND.pop); drawGuest(); draw(); return; }
        tone(SOUND.pop); if (on < 4) { on++; draw(); return; }
        var miss = STEPS.map(function (x) { return !look[x[0]]; }).indexOf(true); if (miss >= 0) { on = miss; draw(); return; }
        var t = TRIPS[q.kind], no = t.shapes.indexOf(look.shape) < 0 ? [0, t.shape] : t.fabrics.indexOf(look.fabric) < 0 ? [1, t.fabric] : q.like && look.color !== q.like ? [2, 'It is nice! But I really love ' + NAMES[q.like] + '.'] : q.print && look.pattern !== q.print ? [3, 'So close! Can it have ' + q.print + '?'] : null;
        if (no) { on = no[0]; kit.say(no[1]); face('is-sad'); draw('Change the ' + STEPS[on][1].toLowerCase() + '.'); clean = false; tone(SOUND.oops); return; }
        q.made = 1; kit.save(); face(''); kit.say('I love it! Can you finish it?'); sew(q);
      });
    }
    draw();
  }

  // ----- 2. one sewing step -----
  function opts(list) { return '<div class="fd-opts">' + list.map(function (o) { return '<button type="button" class="fd-tile" data-o="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  function sew(q) { SEW[q.sew.kind](q.sew, q, function () { win(TRIPS[q.kind].bye); }); }
  // tap the numbers in order. pts: [x, y]. Used for sewing and for patches
  function stitches(view, art, pts, by, tip, done) {
    var n = 0;
    desk('<svg class="fd-sew" viewBox="' + view + '" role="img" aria-label="Sewing">' + art + '<path class="fd-thread" fill="none" stroke="#C4483A" stroke-width="3.2" stroke-dasharray="7 5" stroke-linecap="round"/>' + pts.map(function (q, i) { return '<g role="button" tabindex="0" data-i="' + i + '" aria-label="' + (i + 1) * by + '">' + c(q[0], q[1], 13, 'transparent', '') + c(q[0], q[1], 9.4, '#fff', M) + '<text x="' + q[0] + '" y="' + (q[1] + 3.6) + '" text-anchor="middle" font-size="10" fill="' + K + '" ' + FONT + '>' + (i + 1) * by + '</text></g>'; }).join('') + '</svg>', tip);
    onTap(function (b) {
      if (b.dataset.i === undefined) return; if (Number(b.dataset.i) !== n) { if (Number(b.dataset.i) > n) oops('Look for ' + (n + 1) * by + '.'); return; }
      n++; tone(SOUND.pop); b.querySelectorAll('circle')[1].setAttribute('fill', '#BFE8CC'); b.style.pointerEvents = 'none'; work.querySelector('.fd-thread').setAttribute('d', 'M' + pts.slice(0, n).map(function (q) { return q.join(' '); }).join(' L') + (n === pts.length ? ' Z' : ''));
      if (n === pts.length) done();
    });
  }
  function ring(n, a, b, turn) { return many(n, function (i) { var t = (i / n) * 6.2832 - 1.5708 + (turn || 0); return (a * Math.cos(t)).toFixed(1) + ',' + (b * Math.sin(t)).toFixed(1) + ' '; }).trim().split(' ').map(function (q) { return q.split(',').map(Number); }); }
  var BEADS = [c(0, 0, 11, '#F58E78', M), r(-10, -10, 20, 20, 3, '#8FB4F5', M), at(0, 0, 1.45, p(A.star, '#FFD25E', 'stroke="' + K + '" stroke-width="1.4" stroke-linejoin="round"')), p('M0 -13 L12 0 L0 13 L-12 0 Z', '#7FC98F', M)];
  var SEW = {
    measure: function (q, a, done) {
      var u = 25, f = C.COLORS[a.look.color];
      desk('<svg class="fd-rule" viewBox="-14 -6 296 92" role="img" aria-label="Cloth on a measuring tape">' + '<g class="fd-cloth">' + r(0, 4, u * 10.6, 34, 3, f, S) + ln('M6 12 H' + (u * 10.6 - 6) + ' M6 30 H' + (u * 10.6 - 6), 'rgba(255,255,255,.7)', 2) + '</g>' + r(-6, 46, u * 11.4, 34, 4, '#FFE08A', S) + many(11, function (i) { return ln('M' + i * u + ' 47 V' + (i % 5 ? 56 : 59), K, 2) + '<text x="' + i * u + '" y="73" text-anchor="middle" font-size="13" fill="' + K + '" ' + FONT + '>' + i + '</text>'; }) + many(10, function (i) { return '<g role="button" tabindex="0" data-n="' + (i + 1) + '" aria-label="Cut at ' + (i + 1) + '">' + r((i + 1) * u - u / 2, -4, u, 88, 0, 'transparent', '') + ln('M' + (i + 1) * u + ' 6 V36', 'rgba(81,65,104,.45)', 1.8).replace('/>', ' stroke-dasharray="4 4"/>') + '</g>'; }) + '</svg>', q.two ? 'Cut enough for 2 sleeves. Each one is ' + q.each + ' long.' : 'The sleeve is ' + q.n + ' long. Tap where to cut.');
      onTap(function (b) { var n = Number(b.dataset.n); if (!n) return; if (n !== q.n) { oops(n < q.n ? 'Too short! Find ' + (q.two ? q.each + ' + ' + q.each : q.n) + ' on the tape.' : 'Too long! Find ' + (q.two ? q.each + ' + ' + q.each : q.n) + ' on the tape.'); return; }
        work.querySelector('.fd-cloth').innerHTML = r(0, 4, n * u, 34, 3, f, S) + ln('M6 12 H' + (n * u - 6) + ' M6 30 H' + (n * u - 6), 'rgba(255,255,255,.7)', 2) + (n < 10 ? '<g class="fd-off">' + r(n * u + 7, 4, u * 10.6 - n * u - 7, 34, 3, f, S) + '</g>' : ''); done(); });
    },
    stitch: function (q, a, done) {
      var f = C.COLORS[a.look.color], P = [
        [p('M-52 -50 H52 V16 L0 52 L-52 16 Z', f, S) + p('M-52 -50 H52 V-36 H-52 Z', C.tone(f, -.14), M), [[-40, -26], [-14, -26], [14, -26], [40, -26], [38, 8], [16, 24], [-16, 24], [-38, 8]]],
        [at(0, -32, 5.6, p(A.heart, f, 'stroke="' + K + '" stroke-width=".55"')), [[0, -2], [-20, -20], [-43, -8], [-35, 17], [-12, 36], [12, 36], [35, 17], [43, -8], [20, -20]]],
        [at(0, 3, 6.4, p(A.star, f, 'stroke="' + K + '" stroke-width=".5" stroke-linejoin="round"')), [[0, -34], [13, -11], [38, -8], [20, 12], [25, 36], [0, 23], [-25, 36], [-20, 12], [-38, -8], [-13, -11]]]][q.shape];
      stitches('-66 -60 132 124', P[0], P[1], q.by, q.by === 1 ? 'Sew it on! Tap the numbers in order.' : 'Sew it on! Count by ' + q.by + 's.', done);
    },
    buttons: function (q, a, done) {
      var w = q.need * 30;
      desk('<svg class="fd-row" viewBox="' + (-w / 2 - 10) + ' -24 ' + (w + 20) + ' 48" style="max-width:' + (w * 1.35 + 20) + 'px" role="img" aria-label="' + q.has + ' of ' + q.need + ' buttons">' + r(-w / 2 - 6, -20, w + 12, 40, 6, C.COLORS[a.look.color], S) + many(q.need, function (i) { return '<g transform="translate(' + (-w / 2 + 15 + i * 30) + ' 0)">' + (i < q.has ? button() : c(0, 0, 10, 'rgba(255,255,255,.45)', 'stroke="' + K + '" stroke-width="1.8" stroke-dasharray="4 3.4"')) + '</g>'; }) + '</svg>' + opts(q.opts.map(function (o) { return [o, o]; })), 'It needs ' + q.need + ' buttons. How many more?');
      function button() { return c(0, 0, 10, '#FFD25E', M) + c(-3, 0, 1.7, K, '') + c(3, 0, 1.7, K, ''); }
      onTap(function (b) { if (Number(b.dataset.o) !== q.need - q.has) { b.disabled = true; oops('Not quite. Count the empty circles.'); return; } work.querySelectorAll('.fd-row g').forEach(function (g) { g.innerHTML = button(); }); done(); });
    },
    beads: function (q, a, done) {
      var len = q.unit.length * 2 + (q.unit.length < 3 ? 2 : 1), all = many(len + 2, function (i) { return q.cols[q.unit[i % q.unit.length]]; }).split('').map(Number), n = 0, w = (len + 2) * 30, used = q.cols.filter(function (x) { return all.indexOf(x) >= 0; }); if (used.length < 3) used.push(q.cols[3]); used.sort();
      desk('<svg class="fd-row" viewBox="' + (-w / 2 - 6) + ' -24 ' + (w + 12) + ' 48" style="max-width:' + (w * 1.35 + 12) + 'px" role="img" aria-label="A row of beads">' + ln('M' + (-w / 2) + ' 0 H' + w / 2, K, 3) + all.map(function (x, i) { return '<g transform="translate(' + (-w / 2 + 15 + i * 30) + ' 0)">' + (i < len ? BEADS[x] : c(0, 0, 11, '#fff', 'stroke="' + K + '" stroke-width="2" stroke-dasharray="4 3.4"') + '<text y="5" text-anchor="middle" font-size="14" fill="' + K + '" ' + FONT + '>?</text>') + '</g>'; }).join('') + '</svg>' + opts(used.map(function (x) { return [x, '<svg viewBox="-15 -15 30 30" width="36" role="img" aria-label="' + ['Circle', 'Square', 'Star', 'Diamond'][x] + '">' + BEADS[x] + '</svg>']; })), 'What comes next in the pattern?');
      onTap(function (b) { if (b.dataset.o === undefined) return; if (Number(b.dataset.o) !== all[len + n]) { oops('Say the pattern out loud from the start.'); return; } work.querySelectorAll('.fd-row g')[len + n].innerHTML = BEADS[all[len + n]]; n++; tone(SOUND.pop); if (n === 2) done(); else kit.hint('Yes! And after that?'); });
    },
    mirror: function (q, a, done) {
      var got = {}, f = C.COLORS[a.look.color] === C.COLORS.white ? '#F2A08C' : C.COLORS[a.look.color];
      desk('<div class="fd-mirror"><div>' + many(9, function (i) { return '<i style="background:' + (q.on.indexOf(i) >= 0 ? f : '#fff') + '"></i>'; }) + '</div><b></b><div>' + many(9, function (i) { return '<button type="button" data-c="' + i + '" aria-label="Square ' + (i + 1) + '" aria-pressed="false"></button>'; }) + '</div></div><button type="button" class="jg-btn" data-check>Check</button>', 'Make the other side match, like a mirror.');
      onTap(function (b) {
        if (b.dataset.c) { var i = b.dataset.c; got[i] = !got[i]; b.style.background = got[i] ? f : '#fff'; b.setAttribute('aria-pressed', !!got[i]); tone(SOUND.pop); return; }
        var ok = many(9, function (i) { return !!got[i] === q.on.indexOf(Math.floor(i / 3) * 3 + 2 - i % 3) >= 0 ? '1' : '0'; }).indexOf('0') < 0; if (ok) done(); else oops('Not the same yet. Fold it in your mind!');
      });
    }
  };

  // ----- 3. the last customer: mend something they love -----
  function mending(q) {
    var o = OLD[q.old], done = { patch: 'heart', fresh: false }, name = FRESH[o.fresh][0];
    desk('<div class="fd-side"><svg viewBox="-68 -58 136 116" width="170" aria-hidden="true">' + o.art() + hole(o.hole[0], o.hole[1]) + '</svg><div class="fd-kind"><button type="button" data-do="patch">Sew a patch on it</button><button type="button" data-do="fresh">Turn it into ' + name + '</button><button type="button" data-do="bin">Throw it away</button></div></div>', 'They love it. What can you do?');
    onTap(function (b) {
      if (b.dataset.do === 'bin') { b.disabled = true; oops('Oh no, they love it! Can we save it?'); return; }
      done.fresh = b.dataset.do === 'fresh'; tone(SOUND.pop); face(''); kit.say(done.fresh ? 'Wow, ' + name + '! Then I can keep it forever.' : 'A patch! Then I can still wear it.'.replace('wear', q.old === 'blanket' ? 'use' : 'wear'));
      var base = done.fresh ? FRESH[o.fresh][1](OLDCOL[q.old]) : o.art() + hole(o.hole[0], o.hole[1]);
      desk('<div class="fd-side"><svg viewBox="-68 -58 136 116" width="170" aria-hidden="true">' + base + '</svg><div class="fd-tiles is-patch">' + keys(PATCH).map(function (k) { return '<button type="button" data-p="' + k + '"><svg viewBox="-28 -28 56 56" width="56">' + PATCH[k][1](1.05) + '</svg><span>' + PATCH[k][0] + '</span></button>'; }).join('') + '</div></div>', 'Pick a patch.');
      onTap(function (x) { done.patch = x.dataset.p; tone(SOUND.pop); stitches('-62 -58 124 116', c(0, 0, 55, C.tone(OLDCOL[q.old], .12), S) + PATCH[done.patch][1](1.15), ring(s.day < 3 ? 6 : 8, 40, 40), 1, 'Sew around it. Tap the numbers in order.', function () { drawGuest(heldArt(q, done)); q.done = done; win('You saved it! Thank you so much!'); }); });
    });
  }

  // ----- the fashion show at the end of the day -----
  async function show() {
    kit.ready = false; var over = kit.q('.jg-over'), look = s.ask, SX = [62, 150, 240, 330, 418];
    over.innerHTML = '<div class="jk-card fd-show" role="dialog" aria-label="The fashion show"><h3>The fashion show!</h3><svg viewBox="0 0 480 300" role="img" aria-label="Your customers walk in your clothes">' + A.grad('fsw', '#C4D0F5', '#E6ECFB') + r(0, 0, 480, 300, 0, 'url(#fsw)', '') + r(0, 176, 480, 124, 0, '#E9C79A', '') + p('M196 172 H284 L372 300 H108 Z', '#FFF9EC', M) + p('M150 0 H330 L390 300 H90 Z', 'rgba(255,255,255,.38)', '') + p('M176 178 V70 C176 24 304 24 304 70 V178 Z', '#8FA6E0', M) + at(240, 62, 1.7, p(A.star, '#FFD25E', T)) + p('M0 0 H156 C150 60 120 104 60 118 L52 186 H0 Z', '#FA9E88', S) + p('M480 0 H324 C330 60 360 104 420 118 L428 186 H480 Z', '#FA9E88', S) + ln('M34 0 C36 50 30 100 22 184 M84 0 C82 46 62 84 42 100 M446 0 C444 50 450 100 458 184 M396 0 C398 46 418 84 438 100', '#E57F69', 3) + ln('M48 119 H66 M414 119 H432', '#F2C65F', 9) + r(0, -6, 480, 20, 0, '#F2C65F', M) + many(13, function (i) { return c(18 + i * 37, 14, 5.4, '#FFF6CF', T); }) + '<g class="fd-line"></g></svg><p class="fd-name" aria-live="polite"></p><button type="button" class="jk-go" data-bow disabled>Take a bow!</button></div>';
    over.hidden = false; over.onclick = null; var line = over.querySelector('.fd-line'), name = over.querySelector('.fd-name'), svg = 'http://www.w3.org/2000/svg';
    function put(g, x, y, k) { g.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + k + ')'; }
    for (var i = 0; i < 5; i++) {
      var g = document.createElementNS(svg, 'g'), q = look[i]; g.setAttribute('class', 'fd-walk is-happy'); g.innerHTML = '<g class="fd-step">' + C.person(s.cast[i], q.look) + (q.kind === 'mend' ? heldArt(q, q.done || { patch: 'heart' }) : '') + '</g>'; put(g, 240, 128, .42); line.appendChild(g); void g.getBoundingClientRect(); await kit.wait(60);
      put(g, 240, 172, .98); name.textContent = ANIMALS.names[s.cast[i]] + ': ' + (q.kind === 'mend' ? 'Loved and mended' : TRIPS[q.kind].show); tone([[523 + i * 66, 0, .2], [659 + i * 66, .16, .3]]); await kit.wait(1900); put(g, SX[i], 214, .6); g.classList.add('is-still'); await kit.wait(500);
    }
    tone(SOUND.day); name.textContent = 'You made all of this!'; var b = over.querySelector('[data-bow]'); b.disabled = false; b.focus({ preventScroll: true }); b.onclick = kit.endDay;
  }
  kit.start(begin);
  return { state: s, isReady: function () { return kit.ready; }, ask: function () { return s.ask[now]; }, TRIPS: TRIPS };
}
