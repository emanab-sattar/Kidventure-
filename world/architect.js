// Hoot's Building Yard: read the drawing, design the house, then build and test something for the whole town. In the evening the little street lights up.
// One short day of 5 customers, then it is closed for 12 hours (jobkit.js).

// ----- the two puzzle customers: the water pipes, and a building seen from two sides. They get harder every day -----
var ARCHITECT_GAMES = (function () {
  var P = JOB.puzzle, A = ART, K = A.K, M = P.M, S = P.S, p = A.p, r = A.r, c = A.c, e = A.e, ln = A.ln, at = A.at, many = A.many, any = JOB.any, shuffle = JOB.shuffle, T = P.text;
  var GO = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // up, right, down, left. A pipe is four numbers: 1 = open on that side

  // === the pipes: they start as one working net, then every piece is turned ===
  function turned(a) { return [a[3], a[0], a[1], a[2]]; }
  function wet(q) { var on = {}, l = [q.from]; on[q.from] = 1; while (l.length) { var i = l.pop(); GO.forEach(function (g, k) { var x = i % q.w + g[0], y = Math.floor(i / q.w) + g[1], j = y * q.w + x; if (x < 0 || y < 0 || x >= q.w || y >= q.h || on[j]) return; if (q.pipe[i][k] && q.pipe[j][(k + 2) % 4]) { on[j] = 1; l.push(j); } }); } return on; }
  var pipes = {
    make: function (d) {
      var w = d < 3 ? 3 : d < 6 ? 4 : d < 10 ? 5 : d < 15 ? 6 : 7, h = d < 4 ? 2 : d < 13 ? 3 : 4, n = w * h, q = { kind: 'pipes', w: w, h: h, text: 'Our houses have no water! Can you join the pipes?' };
      do { q.pipe = Array.from({ length: n }, function () { return [0, 0, 0, 0]; }); q.from = any(h) * w; var got = [q.from], seen = {}; seen[q.from] = 1;
        while (got.length < n) { var i = got[any(2) ? got.length - 1 : any(got.length)], k = any(4), x = i % w + GO[k][0], y = Math.floor(i / w) + GO[k][1], j = y * w + x; if (x < 0 || y < 0 || x >= w || y >= h || seen[j] || q.pipe[i].filter(Boolean).length > 2) { if (got.every(function (m) { return q.pipe[m].filter(Boolean).length > 2; })) break; continue; } q.pipe[i][k] = 1; q.pipe[j][(k + 2) % 4] = 1; seen[j] = 1; got.push(j); }
        q.home = q.pipe.map(function (a, m) { return a.filter(Boolean).length === 1 && m !== q.from ? 1 : 0; });
      } while (got.length < n || q.home.reduce(function (a, b) { return a + b; }, 0) < 2);
      q.answer = q.pipe.map(function (a) { return a.slice(); });
      do { q.pipe = q.pipe.map(function (a, m) { for (var t = m === q.from && d < 3 ? 0 : any(4); t; t--) a = turned(a); return a; }); } while (this.dry(q) < Math.min(2, n / 3)); return q;
    },
    dry: function (q) { var on = wet(q); return q.home.filter(function (x, i) { return x && !on[i]; }).length; },
    draw: function (q, api, spun) {
      var G = Math.min(68, 200 / q.h, 420 / q.w), ox = 220 - q.w * G / 2, oy = 112 - q.h * G / 2, on = wet(q), all = q.home.filter(Boolean).length, dry = this.dry(q), art = r(0, 0, 440, 224, 0, '#BFE0AE', '') + many(14, function (i) { return ln('M' + (14 + i * 32) + ' ' + (12 + A.mix(i, 3) * 200) + ' l-2 -5 m5 5 l2 -5', '#8CC47F', 2); }) + r(ox - 7, oy - 7, q.w * G + 14, q.h * G + 14, 12, '#C99A6B', S);
      art += q.pipe.map(function (a, i) {
        var x = ox + (i % q.w + .5) * G, y = oy + (Math.floor(i / q.w) + .5) * G, z = G / 60, f = on[i] ? '#6FC0F0' : '#E4DFEA', arms = a.map(function (o, k) { return o ? 'M0 0 L' + GO[k][0] * 29 + ' ' + GO[k][1] * 29 : ''; }).join(' ');
        return P.tap('data-id="p' + i + '" data-pipe="' + i + '"', (i === q.from ? 'Water tower' : q.home[i] ? 'House' : 'Pipe') + (on[i] ? ', has water' : ', dry') + '. Open: ' + a.map(function (o, k) { return o ? ['up', 'right', 'down', 'left'][k] : ''; }).filter(Boolean).join(', ') + '. Tap to turn', r(x - G / 2 + 1.5, y - G / 2 + 1.5, G - 3, G - 3, 7, on[i] ? '#F3E3C4' : '#E3C79A', '') + at(x, y, z, '<g' + (spun === i ? ' class="ip-spin"' : '') + '>' + ln(arms, K, 17) + ln(arms, f, 11) + (q.home[i] || i === q.from ? '' : c(0, 0, 5.5, f, '')) + '</g>' +
          (i === q.from ? p('M-13 21 L-9 2 M13 21 L9 2', 'none', S) + r(-17, -20, 34, 24, 6, '#6FC0F0', S) + p('M-20 -18 L0 -31 L20 -18 Z', '#F9937F', S) + ln('M-9 -9 q4 -4 9 0 t9 0', '#fff', 2.6) : q.home[i] ? r(-15, -8, 30, 24, 3, on[i] ? '#FFF6D8' : '#EDE7F3', S) + p('M-20 -6 L0 -24 L20 -6 Z', on[i] ? '#F9937F' : '#B9AFCB', S) + r(-5, 2, 10, 14, 2, on[i] ? '#FFCF5C' : '#CFC6DA', M) : '')));
      }).join('');
      api.draw(P.field(art, 'Water pipes and ' + all + ' houses'), '<p class="ip-big">' + (all - dry) + ' of ' + all + ' houses have water</p>' + P.wishes([['Tap a piece to turn it', 'is-eye'], ['Start at the water tower', 'is-eye']]) + (dry ? '' : '<p>Splash! It works!</p>'));
      if (spun === undefined) api.hint('Turn the pieces so the water reaches every house.');
    },
    tap: function (q, api, b) { var i = Number(b.pipe), was = this.dry(q); q.pipe[i] = turned(q.pipe[i]); api.tone(api.SOUND.pop); this.draw(q, api, i); var now = this.dry(q); if (!now) api.win('Water for everyone! Thank you!'); else api.hint(now < was ? 'Yes! Another house has water.' : 'Follow the blue water. Where does it stop?'); }
  };

  // === two sides: choose how tall every part is, until it looks right from the front and from the side ===
  function front(q, g) { return Array.from({ length: q.n }, function (z, x) { var m = 0; for (var y = 0; y < q.n; y++) m = Math.max(m, g[y * q.n + x]); return m; }); }
  function side(q, g) { return Array.from({ length: q.n }, function (z, k) { var m = 0, y = q.n - 1 - k; for (var x = 0; x < q.n; x++) m = Math.max(m, g[y * q.n + x]); return m; }); }
  function sum(g) { return g.reduce(function (a, b) { return a + b; }, 0); }
  var F = ['#F9A08C', '#E57F69', '#FFC4B5'], G2 = ['#8DB6F4', '#6F92D8', '#BCD5FA'];
  function flat(list, x, y, u, col) { return ln('M' + (x - 6) + ' ' + y + ' h' + (list.length * u + 12), K, 3) + list.map(function (h, i) { return many(h, function (j) { return r(x + i * u, y - (j + 1) * u, u, u, 1.5, col, M); }); }).join(''); }
  var views = {
    make: function (d) {
      var n = d < 4 ? 2 : d < 14 ? 3 : 4, top = d < 3 ? 2 : d < 9 ? 3 : 4, q = { kind: 'views', n: n, top: top, count: d > 4, pick: 0, text: d > 4 ? 'Can you build this with just enough blocks?' : 'Can you build this? Here are two pictures of it.' }, g, tries = 0;
      do { g = Array.from({ length: n * n }, function () { return any(3) ? any(top) + (any(3) ? 1 : 0) : 0; }); tries++; } while (tries < 400 && (Math.max.apply(0, g) !== top || front(q, g).indexOf(0) >= 0 || side(q, g).indexOf(0) >= 0 || new Set(front(q, g).concat(side(q, g))).size < 2 || sum(g) > n * n * 1.5 + (d > 8 ? 2 : 0)));
      if (Math.max.apply(0, g) !== top || front(q, g).indexOf(0) >= 0 || side(q, g).indexOf(0) >= 0) return this.make(d);
      q.answer = g; q.front = front(q, g); q.side = side(q, g); q.blocks = sum(g); q.now = Array(n * n).fill(0); return q;
    },
    draw: function (q, api, bad) {
      var n = q.n, a = [0, 0, 25, 21, 17][n], b = a * .5, h = Math.min(a * 1.05, 128 / (q.top + n * .5)), cx = 116, cy = 196 - 2 * n * b, art = r(0, 0, 440, 224, 0, '#CDE9F8', '') + A.cloud(52, 30, 1) + A.cloud(190, 22, .8) + r(0, 128, 440, 96, 0, '#A9D9A2', '');
      function Q(x, y, z) { return (cx + (x - y) * a).toFixed(1) + ' ' + (cy + (x + y) * b - z * h).toFixed(1); }
      art += p('M' + Q(-.3, -.3, 0) + ' L' + Q(n + .3, -.3, 0) + ' L' + Q(n + .3, n + .3, 0) + ' L' + Q(-.3, n + .3, 0) + ' Z', '#E9D3B0', S); for (var k = 1; k < n; k++) art += ln('M' + Q(k, 0, 0) + ' L' + Q(k, n, 0) + ' M' + Q(0, k, 0) + ' L' + Q(n, k, 0), '#C9A56F', 2);
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) for (var z = 0; z < q.now[y * n + x]; z++) art += p('M' + Q(x, y + 1, z) + ' L' + Q(x + 1, y + 1, z) + ' L' + Q(x + 1, y + 1, z + 1) + ' L' + Q(x, y + 1, z + 1) + ' Z', F[0], M) + p('M' + Q(x + 1, y + 1, z) + ' L' + Q(x + 1, y, z) + ' L' + Q(x + 1, y, z + 1) + ' L' + Q(x + 1, y + 1, z + 1) + ' Z', G2[0], M) + p('M' + Q(x, y, z + 1) + ' L' + Q(x + 1, y, z + 1) + ' L' + Q(x + 1, y + 1, z + 1) + ' L' + Q(x, y + 1, z + 1) + ' Z', '#FFF3D6', M);
      art += T(48, 214, 17, 'Front') + T(188, 214, 17, 'Side');
      [['front', 'Front', front(q, q.now), F[0]], ['side', 'Side', side(q, q.now), G2[0]]].forEach(function (v, i) { var X = 234 + i * 99, u = Math.min(20, 74 / n, 84 / q.top), ok = q[v[0]].join() === v[2].join(); art += r(X, 14, 93, 134, 10, '#FFFDF5', S) + T(X + 46, 36, 18, v[1]) + flat(q[v[0]], X + 46.5 - n * u / 2, 136, u, v[3]) + r(X + 8, 158, 77, 26, 12, ok ? '#DDF4E2' : bad ? '#FFE1DB' : '#fff', M) + T(X + 46, 177, 16, ok ? 'Matches!' : 'Not yet'); });
      var used = sum(q.now);
      api.draw(P.field(art, 'Your building and two pictures of it'), '<p>Tap a square to make it taller</p><div class="ip-plan" style="--n:' + n + '">' + q.now.map(function (v, i) { return '<button type="button" data-id="v' + i + '" data-spot="' + i + '" aria-label="Row ' + (Math.floor(i / n) + 1) + ', place ' + (i % n + 1) + ': ' + v + ' tall"' + (v ? ' class="is-up"' : '') + '>' + v + '</button>'; }).join('') + '</div><p class="ip-front">Front</p>' + (q.count ? '<p>Blocks: <b>' + used + '</b> (at most ' + q.blocks + ')</p>' : '') + '<div class="ip-r"><button type="button" class="ip-go is-plain" data-id="clear" data-clear' + (used ? '' : ' disabled') + '>Start over</button>' + P.go('Check it!', !used) + '</div>');
      if (!used) api.hint('This is your building from above. Tap a square!');
    },
    tap: function (q, api, b) {
      if ('clear' in b) q.now = q.now.map(function () { return 0; });
      else if (b.spot) { var v = q.now[b.spot]; q.now[b.spot] = v >= q.top ? 0 : v + 1; api.hint(v >= q.top ? 'Back to zero.' : 'Look at both pictures. Do they match?'); }
      else {
        var f = q.front.join() === front(q, q.now).join(), s = q.side.join() === side(q, q.now).join(), used = sum(q.now);
        if (!f || !s) { this.draw(q, api, 1); api.oops(!f ? 'From the front it looks different. Compare the towers from left to right.' : 'The front is right! Now look at it from the side.'); return; }
        if (q.count && used > q.blocks) { api.oops('It looks right! But you used ' + (used - q.blocks) + ' too many. What can you take away?'); return; }
        api.win('It looks just like my pictures!'); return;
      }
      api.tone(api.SOUND.pop); this.draw(q, api);
    }
  };
  return { pipes: pipes, views: views, turned: turned, front: front, side: side };
})();

function startArchitect(box) {
  var GAMES = ARCHITECT_GAMES, A = ART, H = HOUSES, K = A.K, T = A.T, M = H.M, S = H.S, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone, keys = Object.keys;
  var FONT = 'font-family="Fredoka,sans-serif" font-weight="600"', STREET = JOB.world ? JOB.world.prefix + 'street' : 'kidventure-architect-street';

  var SHAPES = { cottage: ['Cottage', 1], tall: ['Tall house', 1], family: ['Family house', 1], tower: ['Star tower', 1], tree: ['Tree house', 2], lake: ['Lake house', 3] };
  var WALLS = { plaster: ['Plaster', 'smooth and bright'], wood: ['Wood', 'light and warm'], brick: ['Brick', 'strong'], stone: ['Stone', 'very strong'] };
  var CNAME = { cream: 'Cream', butter: 'Yellow', peach: 'Peach', mint: 'Mint', sky: 'Blue', lilac: 'Purple' }, RNAME = { coral: 'Red', blue: 'Blue', green: 'Green', plum: 'Purple', honey: 'Gold' };
  var GARDENS = { none: 'Just grass', roses: 'Roses', fence: 'Fence', pond: 'Pond', bush: 'Bushes' };
  // ----- the customers: what they need, and what they say when the house does not suit them -----
  var NEEDS = {
    small: { day: 1, says: 'I live alone. I want a small house on the grass, with only one floor.', shapes: ['cottage'], shape: 'I want only one floor, down on the grass.', bye: 'So cozy! I love it!' },
    up: { day: 1, says: 'My land is very thin. I want a tall house with a balcony.', shapes: ['tall'], shape: 'I want the tall, thin one with a balcony.', bye: 'What a view from my balcony! Thank you!' },
    many: { day: 1, says: 'We are a family of eight. We want the widest house!', shapes: ['family'], shape: 'We would not all fit! We want the widest one.', bye: 'Room for all of us! Thank you!' },
    stars: { day: 1, says: 'I love the stars. I want a tower with a pointy roof and a flag on top.', shapes: ['tower'], shape: 'I want the one with the pointy roof and the flag.', bye: 'I can see the moon from here!' },
    storm: { day: 1, says: 'It is stormy here! I want a cottage with brick or stone walls.', shapes: ['cottage'], walls: ['brick', 'stone'], shape: 'I want the little cottage, please.', wall: 'The storm would shake those. Brick or stone, please!', bye: 'No storm can scare me now!' },
    bird: { day: 2, says: 'I want a house up in a tree, with wood walls.', shapes: ['tree'], walls: ['wood'], shape: 'But I want to live in a tree!', wall: 'That is too heavy for the tree. Wood, please!', bye: 'Good morning, birds! Thank you!' },
    boat: { day: 3, says: 'I have a boat. I want a house that stands on the water!', shapes: ['lake'], shape: 'But I want water under my house!', bye: 'Splash! My boat is right here!' },
    hill: { day: 4, says: 'It is windy on my hill. I want a tower with stone walls.', shapes: ['tower'], walls: ['stone'], shape: 'I want a tower with a flag, please.', wall: 'The wind is so strong! Stone, please!', bye: 'The wind can blow now!' },
    twins: { day: 5, says: 'We are two families. We want the widest house, in brick.', shapes: ['family'], walls: ['brick'], shape: 'We need the widest house!', wall: 'We asked for brick walls.', bye: 'Everyone fits! Thank you!' },
    fish: { day: 6, says: 'I want to fish from my window. A wood house, please!', shapes: ['lake'], walls: ['wood'], shape: 'I need a house on the water to fish!', wall: 'Can the walls be wood?', bye: 'I caught a fish already!' }
  };
  // ----- the building yard: 640 x 262. The phone shows the middle -----
  var HX = 298, GY = 232, PX = 476, PY = 184;
  function town(x, y, k) { return at(x, y, k, A.cottage(0, 0, 20, 14, '#FFF0D0', '#F0A08C') + A.cottage(24, 1, 15, 20, '#DCE8FA', '#9BB2E3') + A.cottage(44, 0, 19, 12, '#FBE3D2', '#9CCBA6')); }
  var SCENE = A.grad('acs', '#A9DAF5', '#EEF8EC') + r(0, -50, 640, 312, 0, 'url(#acs)', '') + A.cloud(214, 14, 1.8) + A.cloud(396, -8, 1.4) + A.cloud(150, 66, 1.3) + A.cloud(612, 4, 1.4) + A.cloud(420, 72, 1) + p('M0 158 C90 104 190 146 300 126 C420 104 540 144 640 110 V262 H0 Z', '#CDEBC6', '') + town(26, 146, 1) + town(404, 134, .9) + town(560, 134, 1) + p('M0 186 C120 158 240 186 360 172 C480 160 560 182 640 170 V262 H0 Z', '#B4DFAC', '') + H.tree(150, 206, 1, '#8FD0A0') + H.tree(428, 196, .8, '#86CDA0') + H.tree(612, 200, 1.1, '#7CC48F') + p('M0 212 C160 198 480 198 640 212 V262 H0 Z', '#9ED394', '') +
    many(14, function (i) { var x = 14 + i * 47 + A.mix(i, 2) * 14, y = 246 + A.mix(i, 5) * 11; return ln('M' + (x - 3) + ' ' + y + ' l-2 -5 M' + x + ' ' + y + ' v-7 M' + (x + 3) + ' ' + y + ' l2 -5', '#7DBB78', 1.8); }) +
    // bricks, planks and a wheelbarrow
    A.shade(572, 250, 56, 5) + many(9, function (i) { var row = i < 4 ? 0 : i < 7 ? 1 : 2, n = i - [0, 4, 7][row]; return r(536 + n * 19 + row * 9, 240 - row * 9, 18, 9, 1.4, i % 3 ? '#F0977F' : '#F7B09B', M); }) + r(556, 206, 62, 5, 1, '#E3B07F', M) + r(550, 211, 64, 5, 1, '#D9A066', M) +
    // Hoot at the drawing table
    A.shade(84, 252, 50, 6) + at(84 - 80 * .98, 108, .98, A.hoot('Architect')) + '<g class="ac-lot"></g><g class="ac-guest"></g>' + H.bush(PX - 21, 250, 1.12, '#86CDA0') + H.bush(PX + 21, 250, 1.12, '#7CC48F') + H.roseBush(PX, 254, .95);

  var kit = JOB.run(box, { job: 'Architect', place: 'The building yard', save: 'kidventure-architect-preview', scene: SCENE, wide: [0, -30, 640, 292], phone: [160, -46, 360, 308], pay: [PX - 40, 84],
    news: function (day) { return { 2: [at(0, 24, .27, H.house({ shape: 'tree', wall: 'wood', color: 'butter', roof: 'coral', door: 'green' })), 'Tree houses'], 3: [at(0, 18, .3, H.house({ shape: 'lake', wall: 'wood', color: 'mint', roof: 'honey', door: 'red' })), 'Lake houses'] }[day]; } });
  var s = kit.s, work = kit.work, guest = kit.q('.ac-guest'), lot = kit.q('.ac-lot'), clean = true, busy = false, now = 0;
  function street() { try { var l = JSON.parse(localStorage.getItem(STREET)); return Array.isArray(l) ? l.filter(function (q) { return q && (H.SHAPE[q.shape] || H.TOWN[q.town]); }) : []; } catch (err) { return []; } }
  function open(list) { return keys(list).filter(function (k) { return (list[k].day || list[k][1]) <= s.day; }); }

  // ----- the day: two houses and two puzzles, then something for the whole town -----
  function need(kind) { var q = { kind: kind, look: {} }, d = s.day; q.like = d > 1 && (d > 4 || any(2)) ? keys(CNAME)[any(6)] : ''; q.roof = d > 6 ? keys(RNAME)[any(5)] : ''; q.grow = d > 2 && (d > 5 || any(2)) ? ['roses', 'fence', 'pond'][any(kind === 'boat' || kind === 'fish' ? 2 : 3)] : ''; q.text = NEEDS[kind].says + (q.like && q.grow ? ' I like ' + CNAME[q.like].toLowerCase() + ' walls and ' + { roses: 'roses', fence: 'a fence', pond: 'a pond' }[q.grow] + '.' : q.like ? ' I like ' + CNAME[q.like].toLowerCase() + ' walls.' : q.grow ? ' I want ' + { roses: 'roses', fence: 'a fence', pond: 'a pond' }[q.grow] + '.' : '') + (q.roof ? ' And a ' + RNAME[q.roof].toLowerCase() + ' roof!' : ''); return q; }
  function drawing(kind) {
    var d = s.day, q = { kind: kind }, a, b;
    if (kind === 'shapes') { q.t = 1 + any(d < 3 ? 3 : 5); q.sq = 1 + any(d < 3 ? 3 : 4); q.ci = 1 + any(3); if (d > 5) { q.t = 3 + any(3); q.sq = 1 + any(2); } q.ask = d < 5 ? any(3) : d < 6 ? 3 : 3 + any(2); a = [q.t, q.sq, q.ci, q.t + q.sq + q.ci, q.t - q.sq][q.ask]; if (a < 0) { q.ask = 3; a = q.t + q.sq + q.ci; } q.right = a; q.opts = shuffle([a, a + 1, a > 1 ? a - 1 : a + 2].concat(d > 5 ? a + 3 : [])); }
    if (kind === 'scale') { q.each = d < 2 ? 2 : d < 4 ? [2, 3][any(2)] : (d < 6 ? [2, 3, 5, 10] : d < 8 ? [3, 4, 5, 6] : [d - 3, d - 2, d - 1])[any(d < 8 ? 4 : 3)]; q.n = 3 + any(d < 3 ? 3 : 4) + (d > 6 ? 1 : 0); a = q.right = q.each * q.n; b = [a + q.each, a - q.each, q.each + q.n, a + 1].filter(function (x, i, l) { return x !== a && l.indexOf(x) === i; }); q.opts = shuffle([a].concat(shuffle(b).slice(0, d < 6 ? 2 : 3))); }
    return q;
  }
  // two customers bring a puzzle, the others want something new
  function puzzle(q) { work.innerHTML = '<div class="ip"></div>'; JOB.puzzle.start(work.firstChild, GAMES[q.kind], q.game, { hint: kit.hint, save: kit.save, tone: tone, SOUND: SOUND, win: function (t, ok) { clean = ok; q.solved = 1; win(t); } }); }
  function mixed(list) { var g = shuffle(['pipes', 'views']).map(function (k) { var x = GAMES[k].make(s.day); return { kind: k, game: x, text: x.text, look: {} }; }), l = [list[0], g[0]].concat(shuffle([list[1], g[1]])); return s.day > 1 ? shuffle(l) : l; }
  function begin() {
    if (s.cast.length !== 5 || s.ask.length !== 5) {
      var t = open(NEEDS), fresh = t.filter(function (k) { return NEEDS[k].day === s.day && s.day > 1; })[0], set = shuffle(t).slice(0, 2), d = shuffle(['shapes', 'scale']); if (fresh && set.indexOf(fresh) < 0) set[any(2)] = fresh;
      var big = s.day % 2 ? 'bridge' : 'tower', q = { kind: 'town', town: big, text: big === 'bridge' ? 'The river is in our way! Can you build a bridge?' : 'Our town needs a clock tower. But it is so windy here!' };
      if (big === 'bridge') { var n = s.day < 4 ? 3 : s.day < 7 ? 4 : 5; q.need = Array(n).fill(1); q.need[s.day < 2 ? 1 : any(n)] = 2; if (s.day > 4) shuffle(q.need.map(function (x, i) { return i; })).slice(0, s.day < 9 ? 2 : 3).forEach(function (i) { q.need[i] = 2; }); if (s.day > 8 && any(2)) q.need[q.need.indexOf(1)] = 0; q.sticks = q.need.reduce(function (a, b) { return a + b; }, 0) + (s.day < 3 ? 1 : 0); } else { n = s.day < 3 ? 3 : s.day < 6 ? 4 : s.day < 8 ? 5 : 6; do { q.blocks = shuffle(Array.from({ length: n }, function (x, i) { return i; })); } while (q.blocks.every(function (x, i) { return x === n - 1 - i; })); }
      s.cast = shuffle(ANIMALS.names.map(function (n, i) { return i; })).slice(0, 5); s.ask = mixed(set.map(function (k, i) { var q = need(k); q.plan = drawing(d[i]); return q; })).concat(q); s.done = []; kit.save();
    }
    kit.top(); next();
  }
  function face(m) { guest.setAttribute('class', 'ac-guest ' + m); }
  function drawLot() {
    var q = s.ask[now], l = q.look || {};
    lot.innerHTML = q.built ? at(HX, GY, .98, H.TOWN[q.town]()) : l.shape ? at(HX, GY, .98, H.lot(l)) : e(HX, GY + 6, 92, 15, '#E3C79A', 'stroke="#C9A56F" stroke-width="2.4"') + e(HX - 14, GY + 4, 40, 5, '#EFD9B2', '') + [[-74, 0], [74, 0], [-52, 14], [52, 14]].map(function (a) { return ln('M' + (HX + a[0]) + ' ' + (GY + a[1] + 3) + ' V' + (GY + a[1] - 12), K, 5) + ln('M' + (HX + a[0]) + ' ' + (GY + a[1] + 3) + ' V' + (GY + a[1] - 12), '#F9937F', 2.4); }).join('') + p('M' + (HX - 74) + ' ' + (GY - 9) + ' H' + (HX + 74) + ' L' + (HX + 52) + ' ' + (GY + 5) + ' H' + (HX - 52) + ' Z', 'none', 'stroke="#fff" stroke-width="2" stroke-dasharray="5 4"') + ln('M' + HX + ' ' + (GY + 4) + ' V' + (GY - 34), K, 7) + ln('M' + HX + ' ' + (GY + 4) + ' V' + (GY - 34), '#C98F5F', 3.6) + r(HX - 38, GY - 74, 76, 42, 5, '#FFF8EA', S) + at(HX, GY - 53, .8, q.kind === 'town' ? p(A.star, '#FFCF5C', 'stroke="' + K + '" stroke-width="1.4"') + '' : p('M-16 4 L0 -14 L16 4 M-11 0 V16 H11 V0', 'none', 'stroke="#6F92D8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 4"'));
  }
  async function next() {
    now = s.done.length; clean = true; busy = false; kit.ready = false; kit.say(''); work.innerHTML = '<div class="ac-desk"></div>'; kit.hint('Next customer!'); var q = s.ask[now];
    guest.innerHTML = at(PX, PY, .8, ANIMALS.draw(s.cast[now])); drawLot(); face('is-in'); tone(SOUND.bell); await kit.wait(500); kit.say(q.text);
    if (q.kind === 'town') TOWN[q.town](q); else if (q.game) puzzle(q); else if (q.planned || !q.plan || !PLAN[q.plan.kind]) design(q); else PLAN[q.plan.kind](q.plan, function (t) { planned(q, t); }); kit.ready = true;
  }
  async function planned(q, t) { busy = true; tone(SOUND.good); kit.hint(t); q.planned = 1; kit.save(); work.querySelectorAll('button').forEach(function (b) { b.disabled = true; }); await kit.wait(1100); busy = false; design(q); }
  function desk(html, tip) { work.innerHTML = '<div class="ac-desk">' + html + '</div>'; kit.hint(tip); }
  function onTap(fn) { work.firstChild.addEventListener('click', function (ev) { var b = ev.target.closest('button,[role=button]'); if (b && !b.disabled && !busy) fn(b); }); work.firstChild.addEventListener('keydown', function (ev) { var b = ev.target.closest('[role=button]'); if (b && !busy && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); fn(b); } }); }
  function oops(t) { clean = false; tone(SOUND.oops); kit.hint(t); }
  async function win(t) {
    if (busy) return; busy = true; kit.ready = false; tone(SOUND.good); face('is-happy'); kit.say(t); kit.hint('What a great builder you are!'); work.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    await kit.wait(500); kit.pay(now, kit.fee(clean)); await kit.wait(2100); if (s.done.length >= kit.PER_DAY) evening(); else next();
  }
  function opts(list) { return '<div class="ac-opts">' + list.map(function (o) { return '<button type="button" class="ac-tile" data-o="' + o + '">' + o + '</button>'; }).join('') + '</div>'; }

  // ----- 1. two customers bring a drawing: shapes or sizes -----
  function paper(x, y, w, h) { return r(x, y, w, h, 7, '#7EA5E3', S) + many(Math.floor(w / 14), function (i) { return ln('M' + (x + 7 + i * 14) + ' ' + (y + 3) + ' V' + (y + h - 3), 'rgba(255,255,255,.22)', 1); }) + many(Math.floor(h / 14), function (i) { return ln('M' + (x + 3) + ' ' + (y + 7 + i * 14) + ' H' + (x + w - 3), 'rgba(255,255,255,.22)', 1); }); }
  var WHITE = 'stroke="#fff" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"';
  var PLAN = {
    shapes: function (q, done) {
      var o = paper(0, 0, 300, 120) + r(112, 56, 76, 52, 0, 'none', WHITE) + r(141, 78, 18, 30, 0, 'none', WHITE), names = ['triangles', 'squares', 'circles'], TR = [[150, 34, 38], [44, 86, 20], [256, 86, 20], [80, 90, 16], [222, 90, 16]], SQ = [[126, 74], [174, 74], [30, 24], [54, 24]], CI = [[262, 26, 11], [234, 34, 8], [82, 28, 8]];
      o += TR.slice(0, q.t).map(function (a) { return p('M' + (a[0] - a[2] - (a[2] > 30 ? 6 : 0)) + ' ' + (a[1] + 22) + ' L' + a[0] + ' ' + (a[1] - 20) + ' L' + (a[0] + a[2] + (a[2] > 30 ? 6 : 0)) + ' ' + (a[1] + 22) + ' Z', 'rgba(255,255,255,.16)', WHITE); }).join('') + SQ.slice(0, q.sq).map(function (a) { return r(a[0] - 8, a[1] - 8, 16, 16, 0, 'rgba(255,255,255,.16)', WHITE); }).join('') + CI.slice(0, q.ci).map(function (a) { return c(a[0], a[1], a[2], 'rgba(255,255,255,.16)', WHITE); }).join('');
      desk('<svg class="ac-paper" viewBox="-3 -3 306 126" role="img" aria-label="A drawing made of shapes">' + o + '</svg>' + opts(q.opts), q.ask === 3 ? 'How many triangles, squares and circles all together?' : q.ask === 4 ? 'How many more triangles than squares?' : 'How many ' + names[q.ask] + ' are in the drawing?');
      onTap(function (b) { if (Number(b.dataset.o) === q.right) done('Yes, ' + q.right + '! Now build it.'); else { b.disabled = true; oops(q.ask === 4 ? 'Count the triangles. Take away the squares.' : q.ask === 3 ? 'Not quite. Count the triangles, then the squares, then the circles.' : 'Not quite. Point at each one and count.'); } });
    },
    scale: function (q, done) {
      var u = 34, w = q.n * u, x = 150 - w / 2;
      desk('<svg class="ac-paper" viewBox="-3 -3 306 126" role="img" aria-label="A wall that is ' + q.n + ' squares long">' + paper(0, 0, 300, 120) + r(x, 56, w, u, 0, 'rgba(255,255,255,.2)', WHITE) + many(q.n - 1, function (i) { return ln('M' + (x + (i + 1) * u) + ' 57 V' + (56 + u - 1), '#fff', 2); }) + p('M' + (x - 9) + ' 56 L' + (x + 16) + ' 26 H' + (x + w - 16) + ' L' + (x + w + 9) + ' 56 Z', 'rgba(255,255,255,.12)', WHITE) + ln('M' + (x + 1) + ' 103 H' + (x + w - 1) + ' M' + (x + 1) + ' 98 v10 M' + (x + w - 1) + ' 98 v10', '#FFE08A', 2.8) + r(136, 94, 28, 19, 6, '#FFE08A', M) + '<text x="150" y="108.6" text-anchor="middle" font-size="14" fill="' + K + '" ' + FONT + '>?</text></svg>' + opts(q.opts), 'Each square is ' + q.each + ' steps. How long is the wall?');
      onTap(function (b) { if (Number(b.dataset.o) === q.right) done(q.right + ' steps long! Now build it.'); else { b.disabled = true; oops('Count by ' + q.each + 's, one jump for each square.'); } });
    }
  };

  // ----- 2. design the house. It grows on the grass right away -----
  var STEPS = [['shape', 'Shape', 'Pick a house.'], ['wall', 'Walls', 'What are the walls made of?'], ['color', 'Color', 'Pick a color for the walls.'], ['roof', 'Roof', 'Pick a roof.'], ['door', 'Doors', 'Pick a door and windows.'], ['garden', 'Garden', 'What grows outside?']];
  function design(q) {
    var on = 0, look = q.look, VIEW = { cottage: '-84 -146 168 152', tall: '-88 -190 176 196', family: '-100 -164 200 170', tower: '-92 -206 184 212', tree: '-100 -178 200 184', lake: '-124 -166 248 200' };
    function pic(st, k) {
      var wc = H.COLORS[look.color] || '#FFF0CF', rc = H.ROOFS[look.roof] || H.ROOFS.coral;
      if (st === 'shape') return '<svg viewBox="' + VIEW[k] + '" width="82" height="70">' + H.house({ shape: k, wall: 'plaster', color: 'cream', roof: 'coral', door: 'blue' }) + '</svg>';
      if (st === 'wall') return '<svg viewBox="-34 -24 68 48" width="70">' + H.cut(H.box(-32, -22, 64, 44), wc, H.wallArt(k, wc, -32, -22, 64, 44)) + '</svg>';
      if (st === 'color') return '<svg viewBox="-17 -17 34 34" width="46">' + c(0, 0, 14, H.COLORS[k], S) + p('M-8 -5 q2 -5 7 -5', 'none', 'stroke="rgba(255,255,255,.85)" stroke-width="3" stroke-linecap="round"') + '</svg>';
      if (st === 'roof') return '<svg viewBox="-36 -24 72 46" width="72">' + H.cut('M-34 20 L-18 -20 H18 L34 20 Z', H.ROOFS[k], H.tiles(-36, 36, -17, 20, H.ROOFS[k])) + '</svg>';
      if (st === 'door') { var d = H.DOORS[k]; return '<svg viewBox="-34 -46 68 52" width="72">' + H.win(-15, -20, 18, 22, d[1], { box: 1 }) + H.door(17, 2, 22, 38, d[2], d[3], 1) + '</svg>'; }
      return '<svg viewBox="-34 -30 68 44" width="70">' + { none: ln('M-16 8 l-4 -9 M-14 8 v-12 M-12 8 l4 -9 M12 8 l-4 -9 M14 8 v-12 M16 8 l4 -9', '#6DBB85', 3), roses: H.roseBush(-10, 10, 1) + H.roseBush(17, 11, .7), fence: H.fence(-27, 27, 9), pond: e(0, 2, 29, 11, '#8CCBF0', S) + ln('M-14 0 h14', '#fff', 2.4) + e(12, 5, 6, 2.6, '#86CDA0', M), bush: H.bush(-9, 10, 1) + H.bush(18, 11, .7, '#9AD6A8') }[k] + '</svg>';
    }
    function label(st, k) { return st === 'shape' ? SHAPES[k][0] : st === 'wall' ? WALLS[k][0] + '<small>' + WALLS[k][1] + '</small>' : st === 'color' ? CNAME[k] : st === 'roof' ? RNAME[k] : st === 'door' ? H.DOORS[k][0] : GARDENS[k]; }
    function draw(tip) {
      var st = STEPS[on][0], list = { shape: open(SHAPES), wall: keys(WALLS), color: keys(CNAME), roof: keys(RNAME), door: keys(H.DOORS), garden: keys(GARDENS).filter(function (k) { return !(k === 'pond' && look.shape === 'lake'); }) }[st];
      desk('<div class="ac-tabs">' + STEPS.map(function (x, i) { return '<button type="button" data-tab="' + i + '" class="' + (i === on ? 'is-on' : look[x[0]] ? 'is-set' : '') + '"' + (i === on ? ' aria-current="step"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div><div class="ac-tiles is-' + st + '">' + list.map(function (k) { return '<button type="button" data-k="' + k + '" class="' + (look[st] === k ? 'is-on' : '') + '" aria-pressed="' + (look[st] === k) + '">' + pic(st, k) + '<span>' + label(st, k) + '</span></button>'; }).join('') + '</div><button type="button" class="jg-btn" data-next' + (look[st] ? '' : ' disabled') + '>' + (on < 5 ? 'Next' : 'All done!') + '</button>', tip || STEPS[on][2]);
      onTap(function (b) {
        if (b.dataset.tab) { on = Number(b.dataset.tab); tone(SOUND.pop); draw(); return; }
        if (b.dataset.k) { look[st] = b.dataset.k; if (look.shape === 'lake' && look.garden === 'pond') delete look.garden; kit.save(); tone(SOUND.pop); drawLot(); draw(); return; }
        tone(SOUND.pop); if (on < 5) { on++; draw(); return; }
        var miss = STEPS.map(function (x) { return !look[x[0]]; }).indexOf(true); if (miss >= 0) { on = miss; draw(); return; }
        var t = NEEDS[q.kind], no = t.shapes.indexOf(look.shape) < 0 ? [0, t.shape] : t.walls && t.walls.indexOf(look.wall) < 0 ? [1, t.wall] : q.like && look.color !== q.like ? [2, 'It is lovely! But I like ' + CNAME[q.like].toLowerCase() + ' walls.'] : q.grow && look.garden !== q.grow && !(q.grow === 'pond' && look.shape === 'lake') ? [5, 'So close! Can I have ' + { roses: 'roses', fence: 'a fence', pond: 'a pond' }[q.grow] + '?'] : q.roof && look.roof !== q.roof ? [3, 'Almost! I would love a ' + RNAME[q.roof].toLowerCase() + ' roof.'] : null;
        if (no) { on = no[0]; kit.say(no[1]); face('is-sad'); draw('Change the ' + STEPS[on][1].toLowerCase() + '.'); clean = false; tone(SOUND.oops); return; }
        win(t.bye);
      });
    }
    draw();
  }

  // ----- 3. for the whole town: build it, test it, make it stronger. A test that fails costs nothing, that is how builders learn -----
  function truck() { return A.shade(0, 1, 22, 2.4) + r(-22, -24, 25, 17, 2, '#FFCF5C', S) + ln('M-17 -20 V-11 M-10 -20 V-11 M-3 -20 V-11', '#E8A93A', 2) + p('M4 -19 H14 L21 -11 V-6 H4 Z', '#F9937F', S) + p('M8 -16 H13 L17 -11 H8 Z', '#E4F6FF', M) + [-13, 12].map(function (x) { return c(x, -5, 5.6, '#6F6188', S) + c(x, -5, 1.8, '#fff', ''); }).join(''); }
  var TOWN = {
    bridge: function (q) {
      var n = q.need.length, w = 252 / n, got = q.got || Array(n).fill(0), weak = -1;
      function used() { return got.reduce(function (a, b) { return a + b; }, 0); }
      function stick(a, b, x, y) { return ln('M' + a + ' ' + b + ' L' + x + ' ' + y, K, 8) + ln('M' + a + ' ' + b + ' L' + x + ' ' + y, '#E3B07F', 4.4); }
      desk('<p class="ac-left"></p><svg class="ac-bridge" viewBox="0 0 320 132" role="group" aria-label="A bridge"><g class="ac-under"></g><g class="ac-truck" style="transform:translate(16px,52px)">' + truck() + '</g></svg><button type="button" class="jg-btn" data-test>Test it!</button>', 'Tap under the bridge to add sticks. Then test it!');
      function draw() {
        work.querySelector('.ac-left').innerHTML = 'Sticks left: <b>' + (q.sticks - used()) + '</b>';
        work.querySelector('.ac-under').innerHTML = r(1, 1, 318, 130, 14, '#CDE9F8', '') + p('M1 100 C50 92 90 106 160 99 C230 92 270 106 319 99 V118 Q319 131 305 131 H15 Q1 131 1 118 Z', '#8CCBF0', '') + ln('M52 116 h20 M140 120 h24 M226 113 h20', 'rgba(255,255,255,.8)', 2.4) + many(n, function (i) {
          var x = 34 + w * i, m = x + w / 2; return '<g role="button" tabindex="0" data-s="' + i + '" aria-label="Part ' + (i + 1) + ', ' + ['no sticks', '1 stick', '2 sticks, a triangle'][got[i]] + '">' + r(x + 2, 60, w - 4, 62, 8, i === weak ? 'rgba(249,147,127,.35)' : 'rgba(255,255,255,.35)', 'stroke="' + (i === weak ? '#E5705F' : '#fff') + '" stroke-width="2.4" stroke-dasharray="6 5"') + (got[i] === 0 ? ln('M' + m + ' 84 v14 M' + (m - 7) + ' 91 h14', i === weak ? '#C4483A' : '#6F92D8', 4) : got[i] === 1 ? stick(m, 62, m, 122) : stick(m - w * .32, 62, m, 122) + stick(m + w * .32, 62, m, 122)) + '</g>' +
            p(i === weak ? 'M' + x + ' 52 Q' + m + ' 74 ' + (x + w) + ' 52 V61 Q' + m + ' 83 ' + x + ' 61 Z' : H.box(x, 52, w, 9), i === weak ? '#F9937F' : '#D9A066', S); }) + p('M1 52 H34 V131 H15 Q1 131 1 117 Z M319 52 H286 V131 H305 Q319 131 319 117 Z', '#9ED394', S) + ln('M4 53 H32 M288 53 H316', '#7DBB78', 4);
      }
      draw();
      onTap(async function (b) {
        if (b.dataset.s) { var i = Number(b.dataset.s); if (got[i] === 2) got[i] = 0; else if (used() < q.sticks) got[i]++; else if (got[i]) got[i] = 0; else { kit.hint('No sticks left. Tap a part to take its sticks back.'); return; } if (i === weak) weak = -1; q.got = got; kit.save(); tone(SOUND.pop); draw(); kit.hint(got[i] === 2 ? 'Two sticks make a triangle. Triangles are strong!' : 'Tap under the bridge to add sticks. Then test it!'); return; }
        busy = true; weak = -1; draw(); kit.hint('Here comes the truck!'); var t = work.querySelector('.ac-truck'), go = work.querySelector('[data-test]'); go.disabled = true; t.style.transition = 'transform .7s linear';
        for (i = 0; i < n; i++) {
          t.style.transform = 'translate(' + (34 + w * (i + .5)) + 'px,52px)'; await kit.wait(720);
          if (got[i] < q.need[i]) { weak = i; draw(); t.style.transition = 'transform .25s ease-out'; t.style.transform = 'translate(' + (34 + w * (i + .5)) + 'px,62px) rotate(4deg)'; tone(SOUND.oops); kit.hint(got[i] ? 'Creak! One stick is not enough here. Try a triangle!' : 'Creak! This part bends. It needs a stick under it.'); await kit.wait(1500); t.style.transition = 'transform .5s'; t.style.transform = 'translate(16px,52px)'; await kit.wait(500); go.disabled = false; busy = false; return; }
        }
        t.style.transform = 'translate(304px,52px)'; await kit.wait(720); busy = false; finish(q, 'It holds! Now everyone can cross!');
      });
    },
    tower: function (q) {
      var n = q.blocks.length, up = [], hgt = Math.min(26, 100 / n), F = ['#F9937F', '#FFD98A', '#A6DFC2', '#8DB6F4', '#CDB9F2', '#F7B9C8'];
      function wide(k) { return 40 + k * (108 / n); }
      function block(k, x, y, more) { return '<g ' + (more || '') + ' transform="translate(' + x + ' ' + y + ')">' + r(-wide(k) / 2, -hgt, wide(k), hgt, 3, F[k], S) + many(Math.floor(wide(k) / 18), function (i) { return r(-Math.floor(wide(k) / 18) * 9 + 4.5 + i * 18, -hgt + hgt * .28, 9, hgt * .44, 2, '#FFF6D6', M); }) + '</g>'; }
      desk('<div class="ac-stack"><svg viewBox="0 0 220 132" role="img" aria-label="The tower"></svg><div class="ac-blocks"></div></div><button type="button" class="jg-btn" data-test disabled>Test it!</button>', 'Tap the blocks to stack them, from the ground up.');
      function draw(fall) {
        work.querySelector('.ac-stack svg').innerHTML = r(1, 1, 218, 130, 14, '#CDE9F8', '') + p('M1 116 H219 V117 Q219 131 205 131 H15 Q1 131 1 117 Z', '#9ED394', '') + '<g class="ac-wind">' + ln('M12 30 h38 q9 0 9 -7 q0 -6 -6 -6 M6 50 h46 M16 70 h34 q8 0 8 7 q0 6 -6 6', '#fff', 4) + '</g>' + up.map(function (k, i) { return block(k, 118, 118 - i * hgt, 'class="ac-b' + (fall >= 0 && i >= fall ? ' is-fall' : '') + '"'); }).join('') + (up.length ? '' : '<text x="118" y="104" text-anchor="middle" font-size="13" fill="#38643F" ' + FONT + '>Start here</text>');
        work.querySelector('.ac-blocks').innerHTML = q.blocks.map(function (k) { return '<button type="button" data-b="' + k + '"' + (up.indexOf(k) >= 0 ? ' disabled' : '') + ' aria-label="Block, size ' + (k + 1) + '"><svg viewBox="' + (-wide(k) / 2 - 2) + ' ' + (-hgt - 2) + ' ' + (wide(k) + 4) + ' ' + (hgt + 4) + '" style="width:' + wide(k) * .8 + 'px">' + block(k, 0, 0) + '</svg></button>'; }).join('');
        work.querySelector('[data-test]').disabled = up.length < n;
      }
      draw();
      onTap(async function (b) {
        if (b.dataset.b) { up.push(Number(b.dataset.b)); tone(SOUND.pop); draw(); if (up.length === n) kit.hint('Now test it in the wind!'); return; }
        busy = true; b.disabled = true; kit.hint('Whoosh! Here comes the wind!'); work.querySelector('.ac-stack').classList.add('is-windy'); tone([[196, 0, .8, 'sine'], [220, .3, .9, 'sine']]); await kit.wait(1300);
        var bad = up.findIndex(function (k, i) { return i && k > up[i - 1]; }); work.querySelector('.ac-stack').classList.remove('is-windy');
        if (bad > 0) { draw(bad); work.querySelector('[data-test]').disabled = true; tone(SOUND.oops); kit.hint('It fell! A big block on a small one is wobbly. Try again!'); await kit.wait(1700); up = []; draw(); busy = false; return; }
        busy = false; finish(q, 'It stands in the wind! What a tower!');
      });
    }
  };
  function finish(q, t) { q.built = 1; drawLot(); lot.setAttribute('class', 'ac-lot is-new'); win(t); }

  // ----- the evening: every house the child ever built stands on one street, and the lights come on -----
  async function evening() {
    kit.ready = false; var over = kit.q('.jg-over'), fresh = s.ask.filter(function (q) { return !q.game; }).map(function (q) { return q.town ? { town: q.town } : q.look; }), all = street().concat(fresh).slice(-30), W = 232, w = Math.max(all.length * W + 20, 790), gap = (w - all.length * W - 20) / 2, first = all.length - fresh.length;
    try { localStorage.setItem(STREET, JSON.stringify(all)); } catch (err) {}
    over.innerHTML = '<div class="jk-card ac-street" role="dialog" aria-label="Your little street"><h3>Your little street</h3><div class="ac-row" tabindex="0" aria-label="All your houses. Scroll to see more."><svg viewBox="0 0 ' + w + ' 272" style="width:' + w * .84 + 'px" aria-hidden="true">' + A.grad('ace', '#B7C5F2', '#FFDDB8') + r(0, 0, w, 272, 0, 'url(#ace)', '') + many(Math.ceil(w / 116), function (i) { return at(30 + i * 116 + A.mix(i, 3) * 40, 16 + A.mix(i, 6) * 34, .45, p(A.star, '#FFF6D6', '')); }) + '<path d="M0 206' + many(Math.ceil(w / W) + 1, function (i) { return ' q' + W / 4 + ' -26 ' + W / 2 + ' 0 t' + W / 2 + ' 0'; }) + ' V272 H0 Z" fill="#A9D6A8"/>' + r(0, 224, w, 48, 0, '#93CB93', '') + r(0, 250, w, 22, 0, '#E9D3B0', '') + ln('M0 250 H' + w, '#C9A56F', 2.6) + ln('M8 261 H' + w, '#fff', 3).replace('/>', ' stroke-dasharray="18 16"/>') +
      all.map(function (q, i) { var x = 10 + gap + W * (i + .5); return '<g class="ac-home" style="--d:' + Math.max(0, i - first) * .55 + 's">' + '<g class="ac-shine">' + A.glow('acg' + i, x, 176, 112, '#FFE9A0', .95) + '</g>' + at(x, 230, .84, q.town ? H.TOWN[q.town]() : H.lot(q)) + '</g>' + (i ? ln('M' + (x - W / 2) + ' 246 V176', K, 5) + ln('M' + (x - W / 2) + ' 246 V176', '#6F92D8', 2.4) + c(x - W / 2, 171, 8, '#FFF1B0', S) : ''); }).join('') + '</svg></div><p class="ac-name" aria-live="polite">' + (all.length > fresh.length ? 'You have built ' + all.length + ' things here!' : 'You built all of this today!') + '</p><button type="button" class="jk-go" data-night disabled>Good night!</button></div>';
    over.hidden = false; over.onclick = null; tone(SOUND.day); var row = over.querySelector('.ac-row'), one = W * .84, calm = matchMedia('(prefers-reduced-motion: reduce)').matches; row.scrollLeft = Math.max(0, first * one); await kit.wait(700);
    over.querySelector('.ac-street').classList.add('is-lit'); for (var i = 0; i < fresh.length; i++) { row.scrollTo({ left: (first + i + .5) * one + gap * .84 - row.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' }); tone([[523 + i * 66, 0, .25], [784 + i * 66, .12, .3]]); await kit.wait(850); }
    var b = over.querySelector('[data-night]'); b.disabled = false; b.focus({ preventScroll: true }); b.onclick = kit.endDay;
  }
  kit.start(begin);
  return { state: s, isReady: function () { return kit.ready; }, ask: function () { return s.ask[now]; }, NEEDS: NEEDS };
}
