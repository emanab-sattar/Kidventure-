// Hoot's Flower Shop: grow flowers, make bouquets, solve little order puzzles, and help story customers.
// One short day of 5 customers, then it is closed for 12 hours (jobkit.js). startFlorist(box) draws it inside any page box. No AI is used.

// ----- the three puzzle customers: the plant doctor, plan the garden, the mystery flower. They get harder every day -----
var FLORIST_GAMES = (function () {
  var P = JOB.puzzle, A = ART, K = A.K, M = P.M, S = P.S, p = A.p, r = A.r, c = A.c, e = A.e, ln = A.ln, at = A.at, many = A.many, any = JOB.any, shuffle = JOB.shuffle, T = P.text, B = FLORIST, F = B.F;
  function a(k) { return (/^[aeiou]/.test(F[k].name) ? 'an ' : 'a ') + F[k].name; }

  // === the plant doctor. Every problem: [day it starts, what helps, { where to look: what you see }] ===
  var SICK = {
    dry: [1, 'Water', { flower: 'The flower hangs down.', soil: 'The soil is dry and cracked.' }],
    dark: [1, 'Sun', { leaves: 'The leaves are very pale.', window: 'The curtain is closed. No light!' }],
    pot: [1, 'Bigger pot', { pot: 'Roots grow out of the pot!' }],
    bugs: [2, 'Ladybug', { leaves: 'Little bugs eat the leaves.' }],
    wet: [4, 'Dry soil', { flower: 'The flower hangs down.', soil: 'The soil is full of water.' }],
    cold: [6, 'Warm spot', { leaves: 'The leaves shiver. They are blue.', window: 'Snow! It is cold here.' }],
    bent: [8, 'Stick', { flower: 'The stem is bent. It needs help to stand.' }]
  }, FINE = { flower: 'The flower looks happy.', leaves: 'The leaves are green and strong.', soil: 'The soil feels just right.', pot: 'The pot has a good size.', window: 'It is warm and sunny here.' }, SPOT = { flower: [270, 52], leaves: [152, 116], soil: [282, 134], pot: [220, 178], window: [68, 60] };
  var HELP = {
    Water: function () { return at(0, 2, .82, p('M12 1 L25 -10 L28 -5 L14 12 Z', '#8FD0B1', M) + p('M-12 -4 C-26 -8 -28 13 -12 12', 'none', S) + p('M-14 -8 H14 V13 C14 18 -14 18 -14 13 Z', '#8FD0B1', M)); },
    Sun: function () { return c(0, 0, 8.5, '#FFD23F', M) + many(8, function (i) { return '<g transform="rotate(' + i * 45 + ')">' + ln('M0 -12.5 V-17', '#EFA51F', 3.4) + '</g>'; }); },
    'Bigger pot': function () { return p('M-14 -6 H14 L10 17 H-10 Z', '#F2BDB2', M) + r(-18, -14, 36, 10, 4, '#F7D3CA', M); },
    Ladybug: function () { return e(0, 2, 13, 12, '#EF6A5E', M) + c(0, -10, 6, K, '') + ln('M0 -8 V14', K, 2) + [[-6, 0], [6, 0], [-5, 8], [5, 8]].map(function (q) { return c(q[0], q[1], 2.3, K, ''); }).join(''); },
    'Dry soil': function () { return p('M-16 2 H16 V10 C16 17 -16 17 -16 10 Z', '#C99A6B', M) + e(0, 2, 16, 5, '#E3BE93', M) + ln('M-8 -6 q-4 -4 0 -8 M0 -6 q-4 -4 0 -8 M8 -6 q-4 -4 0 -8', '#EFA51F', 2.6); },
    'Warm spot': function () { return r(-15, -15, 30, 32, 4, '#F0C48E', M) + r(-9, -5, 18, 22, 2, '#6F4B45', M) + p('M0 16 C-9 12 -6 4 -1 -2 C0 4 8 6 0 16 Z', '#FF9A3D', M); },
    Stick: function () { return ln('M-7 17 V-15', K, 7) + ln('M-7 17 V-15', '#C99A6B', 3.4) + ln('M7 17 C7 4 5 -2 7 -10', '#6FAF80', 3.6) + ln('M-9 2 C0 -3 8 -1 10 3', '#EF6A5E', 3) + c(7, -12, 5, '#F98D86', M); }
  };
  function sickPlant(x, well) {
    var has = function (k) { return !well && x.bad.indexOf(k) >= 0; }, down = has('dry') || has('wet'), pale = has('dark'), blue = has('cold'), leaf = blue ? '#A9CDE8' : pale ? '#EAF0B8' : '#7DBF8C', stem = pale ? '#C9D38F' : '#6FA57C', pot = has('pot') ? 26 : 36;
    function lf(u, v, t) { return '<g transform="translate(' + u + ' ' + v + ') rotate(' + t + ')">' + p('M0 0 C-14 -12 -12 -32 0 -42 C12 -32 14 -12 0 0 Z', leaf, M) + ln('M0 -4 V-31', blue ? '#6E9CC0' : pale ? '#B5BD73' : '#4C8A62', 1.8) + (has('bugs') ? c(-5, -18, 3.6, '#FBEEDF', T1) + c(5, -27, 3, '#FBEEDF', T1) : '') + '</g>'; }
    var T1 = 'stroke="#4C8A62" stroke-width="1.4"', way = down ? 'M220 142 C216 104 222 78 244 70 C262 64 272 76 270 92' : has('bent') ? 'M220 142 C220 120 218 108 214 100 L248 72' : 'M220 142 C218 112 222 90 220 62', head = down ? [270, 106, 160] : has('bent') ? [256, 64, 62] : [220, 46, 0];
    var win = r(24, 16, 88, 96, 9, '#fff', S) + r(31, 23, 74, 82, 5, has('cold') ? '#C9D9EC' : '#BFE4F8', M) + (has('cold') ? many(12, function (i) { return c(38 + A.mix(i, 2) * 60, 30 + A.mix(i, 4) * 66, 2.6, '#fff', ''); }) : c(86, 42, 9, '#FFD75E', M) + A.cloud(58, 66, .9)) + ln('M68 23 V105 M31 64 H105', '#fff', 4.6) + (has('dark') ? p('M20 14 H70 V110 C54 106 36 114 20 110 Z M116 14 H66 V110 C82 106 100 114 116 110 Z', '#8E86B8', S) + ln('M34 20 V106 M52 20 V104 M84 20 V104 M102 20 V106', '#7A72A6', 2.4) : '') + ln('M14 14 H122', K, 5);
    return P.wall(pale ? '#DCD6E6' : blue ? '#E3EBF3' : '#FBEEDF', '#EBC9A4') + win + A.shade(220, 208, 58, 7) + ln(way, K, 9) + ln(way, stem, 5) + lf(219, 122, down ? -112 : -62) + lf(221, 114, down ? 116 : 60) + (has('bugs') ? [[190, 104], [252, 98], [204, 88], [240, 118]].map(function (q) { return at(q[0], q[1], 1, e(0, 0, 5, 3.8, '#5FA35A', M) + c(4.4, -.6, 2.2, K, '')); }).join('') : '') + at(head[0], head[1], 1.35, '<g transform="rotate(' + head[2] + ')">' + F[x.k].head() + '</g>') +
      (has('pot') ? [[-24, 1], [24, -1], [-10, 1], [12, -1]].map(function (q) { return ln('M' + (220 + q[0] * .7) + ' 202 q' + q[1] * -8 + ' 8 ' + q[1] * -15 + ' 6', K, 6) + ln('M' + (220 + q[0] * .7) + ' 202 q' + q[1] * -8 + ' 8 ' + q[1] * -15 + ' 6', '#EBD3A8', 3); }).join('') : '') + p('M' + (220 - pot - 4) + ' 144 H' + (220 + pot + 4) + ' L' + (220 + pot - 5) + ' 204 H' + (220 - pot + 5) + ' Z', '#B9D0EE', S) + r(220 - pot - 11, 134, pot * 2 + 22, 17, 7, '#CFE0F6', S) + e(220, 140, pot, 5.4, has('wet') ? '#8CCBF0' : has('dry') ? '#D9B98C' : '#8A5B42', M) + (has('dry') ? ln('M200 140 l8 3 l6 -4 M226 141 l7 -3 l7 4', '#9C7748', 2) : has('wet') ? ln('M204 139 q6 -3 12 0 M224 142 q6 -3 12 0', '#fff', 2) + p('M' + (220 + pot + 9) + ' 158 c-6 8 -5 13 0 13 c5 0 6 -5 0 -13 Z', '#8CCBF0', M) : '') +
      (well ? [[166, 60], [280, 50], [262, 96], [178, 104]].map(function (q) { return at(q[0], q[1], .9, p(A.star, '#FFD25E', M)); }).join('') : '');
  }
  var doctor = {
    make: function (d, known) {
      var open = Object.keys(SICK).filter(function (k) { return SICK[k][0] <= d; }), n = d < 4 ? 1 : d < 9 ? 2 : 3, rounds = d < 3 ? 1 : d < 12 ? 2 : 3, q = { kind: 'doctor', now: 0, pick: [], seen: d < 4 ? null : [], day: d, plants: [] }, last = '';
      for (var i = 0; i < rounds; i++) { var bad = [], use = {}; do { bad = []; use = {}; shuffle(open).forEach(function (k) { var w = Object.keys(SICK[k][2]); if (bad.length < n && !w.some(function (x) { return use[x]; })) { bad.push(k); w.forEach(function (x) { use[x] = 1; }); } }); } while (!bad.length || bad.join() === last); last = bad.join(); q.plants.push({ k: B.ORDER[any(known)], bad: bad }); }
      q.text = rounds > 1 ? 'My ' + rounds + ' plants are sick! What do they need?' : 'My ' + F[q.plants[0].k].name + ' is sick! What does it need?'; return q;
    },
    see: function (x, w) { var t = ''; x.bad.forEach(function (k) { if (SICK[k][2][w]) t = SICK[k][2][w]; }); return t; },
    draw: function (q, api, well) {
      var me = this, x = q.plants[q.now], art = sickPlant(x, well), open = Object.keys(SICK).filter(function (k) { return SICK[k][0] <= Math.max(3, q.day); }), clues = [];
      if (!well) Object.keys(SPOT).forEach(function (w) {
        var t = me.see(x, w), at0 = SPOT[w];
        if (q.seen) art += P.tap('data-id="l' + w + '" data-look="' + w + '"', 'Look at the ' + w, c(at0[0], at0[1], 17, q.seen.indexOf(w) >= 0 ? '#DDF4E2' : '#fff', S) + c(at0[0] - 2, at0[1] - 2, 5.6, 'none', S) + ln('M' + (at0[0] + 2.4) + ' ' + (at0[1] + 2.4) + ' l5 5', K, 3.4));
        if (t && (!q.seen || q.seen.indexOf(w) >= 0)) clues.push(t);
      });
      api.draw(P.field(art, 'A sick ' + F[x.k].name), (q.plants.length > 1 ? '<p>Plant ' + (q.now + 1) + ' of ' + q.plants.length + '</p>' : '') + (well ? '<p class="ip-big">All better!</p>' : clues.length ? P.wishes(clues.map(function (t) { return [t, 'is-eye']; })) : '<p>Tap the 5 circles to look closely.</p>') + '<div class="ip-r">' + open.map(function (k) { var h = SICK[k][1]; return P.tile('data-id="' + h + '" data-help="' + h + '"', P.svg(HELP[h](), 42), h, q.pick.indexOf(h) >= 0); }).join('') + '</div>' + P.go('Help it!', !q.pick.length || well));
      if (!well && !q.pick.length) api.hint(q.seen ? 'Look closely first. Then pick what helps.' : x.bad.length > 1 ? 'It needs more than one thing!' : 'Read the clues. What will help this plant?');
    },
    tap: async function (q, api, b) {
      var x = q.plants[q.now], i;
      if (b.look) { if (q.seen.indexOf(b.look) < 0) q.seen.push(b.look); api.tone(api.SOUND.pop); this.draw(q, api); api.hint(this.see(x, b.look) || FINE[b.look]); return; }
      if (b.help) { i = q.pick.indexOf(b.help); if (i >= 0) q.pick.splice(i, 1); else q.pick.push(b.help); api.tone(api.SOUND.pop); this.draw(q, api); return; }
      var need = x.bad.map(function (k) { return SICK[k][1]; }), extra = q.pick.filter(function (h) { return need.indexOf(h) < 0; })[0], miss = x.bad.filter(function (k) { return q.pick.indexOf(SICK[k][1]) < 0; })[0];
      if (extra) { api.oops({ Water: 'No, more water does not help here.', Sun: 'It has enough sun already.', 'Bigger pot': 'The pot is big enough.', Ladybug: 'There are no bugs here.', 'Dry soil': 'The soil is not too wet.', 'Warm spot': 'It is warm enough here.', Stick: 'The stem can stand alone.' }[extra] + ' Look at the clues again.'); return; }
      if (miss) { api.oops('Good, but it needs one more thing. Look at the ' + Object.keys(SICK[miss][2]).pop() + '.'); return; }
      api.tone(api.SOUND.open); this.draw(q, api, true); api.hint('You did it! Look how happy it is.');
      if (q.now + 1 < q.plants.length) { if (!await api.wait(1500)) return; q.now++; q.pick = []; if (q.seen) q.seen = []; this.draw(q, api); } else api.win('My plants are happy again! Thank you!');
    }
  };

  // === plan the garden. It is planted first, and the wishes are things that are true in it, so there is always an answer ===
  function side(q, i) { var x = i % q.w, l = []; if (x) l.push(i - 1); if (x < q.w - 1) l.push(i + 1); if (i >= q.w) l.push(i - q.w); if (i + q.w < q.w * q.h) l.push(i + q.w); return l; }
  function where(g, k) { var l = []; g.forEach(function (x, i) { if (x === k) l.push(i); }); return l; }
  var WISH = {
    back: [function (k) { return 'Only ' + F[k].many + ' at the back'; }, function (q, g, k) { return g.slice(0, q.w).every(function (x) { return x === k; }); }],
    front: [function (k) { return 'Only ' + F[k].many + ' at the front'; }, function (q, g, k) { return g.slice(-q.w).every(function (x) { return x === k; }); }],
    middle: [function (k) { return a(k).replace(/^a/, 'A') + ' in the very middle'; }, function (q, g, k) { return q.w * q.h % 2 === 1 && q.w % 2 === 1 && g[(q.w * q.h - 1) / 2] === k; }],
    corners: [function (k) { return a(k).replace(/^a/, 'A') + ' in every corner'; }, function (q, g, k) { return [0, q.w - 1, q.w * (q.h - 1), q.w * q.h - 1].every(function (i) { return g[i] === k; }); }],
    line: [function (k) { return 'All ' + F[k].many + ' in one row'; }, function (q, g, k) { var l = where(g, k); return l.length > 1 && l.every(function (i) { return i >= 0 && Math.floor(i / q.w) === Math.floor(l[0] / q.w); }); }],
    apart: [function (k) { return 'No ' + F[k].many + ' next to each other'; }, function (q, g, k) { var l = where(g, k); return l.length > 1 && l.every(function (i) { return side(q, i).every(function (j) { return g[j] !== k; }); }); }],
    by: [function (k, m) { return 'Every ' + F[k].name + ' next to ' + a(m); }, function (q, g, k, m) { var l = where(g, k); return l.length > 0 && l.every(function (i) { return side(q, i).some(function (j) { return g[j] === m; }); }); }],
    never: [function (k, m) { return 'No ' + F[k].name + ' next to ' + a(m); }, function (q, g, k, m) { var l = where(g, k); return l.length > 0 && where(g, m).length > 0 && l.every(function (i) { return side(q, i).every(function (j) { return g[j] !== m; }); }); }]
  };
  function holds(q, w, g) { return WISH[w[0]][1](q, g, w[1], w[2]); }
  function say(w) { return WISH[w[0]][0](w[1], w[2]); }
  var garden = {
    make: function (d, known) {
      var q = { kind: 'garden', w: d < 7 ? 3 : d < 13 ? 4 : 5, h: d < 4 ? 2 : 3, pick: '', live: d < 6, text: 'Can you plant my garden the way I like it?' }, kinds = Math.min(known, d < 2 ? 2 : d < 7 ? 3 : d < 13 ? 4 : 5), want = d < 2 ? 1 : d < 4 ? 2 : d < 7 ? 3 : d < 12 ? 4 : 5, n = q.w * q.h, best = null, t, i;
      for (t = 0; t < 260; t++) {
        var ks = shuffle(B.ORDER.slice(0, known)).slice(0, kinds), g = Array.from({ length: n }, function (x, j) { return ks[j % kinds]; }); g = shuffle(g); if (any(2)) { for (i = 0; i < q.w; i++) g[any(2) && i ? i : i] = ks[0]; } if (ks.some(function (k) { return where(g, k).length < 1; })) continue;
        var tests = many2(24, function () { return shuffle(g); }), list = [];
        ks.forEach(function (k) { Object.keys(WISH).forEach(function (w) { (w === 'by' || w === 'never' ? ks.filter(function (m) { return m !== k; }) : ['']).forEach(function (m) { var z = [w, k, m]; if (holds(q, z, g)) list.push([z, tests.filter(function (y) { return holds(q, z, y); }).length]); }); }); });
        // hard wishes first, each one of another sort, and each one must still rule something out
        var got = [], left = tests; list = shuffle(list).sort(function (x, y) { return x[1] - y[1]; }).filter(function (x) { return x[1] < 15; }); list.forEach(function (x) { if (got.length < want && !got.some(function (y) { return y[0] === x[0][0] && (y[1] === x[0][1] || x[0][0] === 'never' || got.length < 3) || y[0] === 'by' && x[0][0] === 'by' && y[1] === x[0][2] || y[1] === x[0][1] && /line|back|front/.test(y[0]) && /line|back|front/.test(x[0][0]); })) got.push(x[0]); });
        if (got.length === want) { best = [g, got]; break; } if (!best || got.length > best[1].length) best = [g, got];
      }
      q.wish = shuffle(best[1]); q.answer = best[0]; q.bed = best[0].map(function () { return ''; }); q.has = {}; best[0].forEach(function (k) { q.has[k] = (q.has[k] || 0) + 1; }); return q;
    },
    left: function (q, k) { return q.has[k] - where(q.bed, k).length; },
    draw: function (q, api, bad) {
      var me = this, ks = Object.keys(q.has), full = q.bed.every(Boolean), X = 336 / q.w, Y = 154 / q.h, ox = 70; if (!q.pick || !me.left(q, q.pick)) q.pick = ks.filter(function (k) { return me.left(q, k); })[0] || '';
      var art = r(0, 0, 440, 224, 0, '#CFE9F8', '') + A.cloud(70, 16, 1) + A.cloud(370, 14, 1.1) + p('M0 40 C90 20 180 40 250 30 C330 18 390 34 440 26 V224 H0 Z', '#BFE0AE', '') + many(11, function (i) { var x = 6 + i * 43; return p('M' + (x - 9) + ' 50 V22 L' + x + ' 12 L' + (x + 9) + ' 22 V50 Z', '#fff', M); }) + ln('M0 36 H440', K, 8) + ln('M0 36 H440', '#fff', 4) + r(ox - 10, 48, 356, 168, 16, '#C08F62', S) + T(30, 80, 16, 'Back') + T(30, 204, 16, 'Front');
      q.bed.forEach(function (k, i) { var x = ox + X * (i % q.w + .5), y = 55 + Y * (Math.floor(i / q.w) + .5), z = Math.min(1.25, Y / 48); art += P.tap('data-id="h' + i + '" data-hole="' + i + '"', (k ? F[k].name : 'Empty hole') + ', row ' + (Math.floor(i / q.w) + 1) + ', place ' + (i % q.w + 1), r(x - X / 2, y - Y / 2, X, Y, 0, 'transparent', '') + e(x, y + 14 * z, 27 * z, 9 * z, '#A87648', '') + (k ? ln('M' + x + ' ' + (y + 15 * z) + ' V' + y, '#5E9F70', 5) + at(x, y - 3 * z, .95 * z, F[k].head()) : e(x, y + 14 * z, 23 * z, 6.500 * z, 'none', 'stroke="#E9CDA6" stroke-width="2.2" stroke-dasharray="5 5"'))); });
      api.draw(P.field(art, 'A garden with ' + q.bed.length + ' holes'), P.wishes(q.wish.map(function (w, i) { return [say(w), bad === i ? 'is-no' : q.live && q.bed.some(Boolean) && full && holds(q, w, q.bed) ? 'is-ok' : '']; })) + '<div class="ip-r">' + ks.map(function (k) { var n = me.left(q, k); return P.tile('data-id="' + k + '" data-seed="' + k + '"' + (n ? '' : ' disabled'), B.pic(k, 40), '×' + n, q.pick === k && n); }).join('') + '</div>' + P.go('Show the garden!', !full));
      if (!q.bed.some(Boolean)) api.hint('Pick a flower, then tap a hole.');
    },
    tap: function (q, api, b) {
      if (b.seed) q.pick = b.seed;
      else if (b.hole) { var i = Number(b.hole); if (q.bed[i]) { q.pick = q.bed[i]; q.bed[i] = ''; api.hint('Tap a flower in the garden to take it out.'); } else { if (!q.pick) return; q.bed[i] = q.pick; if (q.bed.every(Boolean)) api.hint('All planted! Check every wish.'); else api.hint('"Next to" means left, right, in front or behind.'); } }
      else { var bad = q.wish.findIndex(function (w) { return !holds(q, w, q.bed); }); if (bad >= 0) { this.draw(q, api, bad); api.oops('Not yet: ' + say(q.wish[bad]) + '.'); return; } api.win('This is my dream garden!'); return; }
      api.tone(api.SOUND.pop); this.draw(q, api);
    }
  };
  function many2(n, fn) { return Array.from({ length: n }, fn); }

  // === the mystery flower: every pot is different, the clues leave just one ===
  var POT = { pink: '#F2BDB2', blue: '#B9D0EE', yellow: '#F6DFA2', purple: '#CFC0EC' }, NUM = ['', 'one flower', 'two flowers', 'three flowers'];
  var CLUE = {
    pot: [1, function (x) { return 'The pot is ' + x.pot + '.'; }, function (x, y) { return x.pot === y.pot; }], kind: [1, function (x) { return 'It has ' + F[x.k].many + '.'; }, function (x, y) { return x.k === y.k; }], num: [1, function (x) { return 'It has ' + NUM[x.n] + '.'; }, function (x, y) { return x.n === y.n; }], bow: [1, function (x) { return x.bow ? 'It has a bow.' : 'It has no bow.'; }, function (x, y) { return x.bow === y.bow; }],
    color: [3, function (x) { return 'The flowers are ' + F[x.k].color + '.'; }, function (x, y) { return F[x.k].color === F[y.k].color; }]
  };
  function not(what, v) { return { pot: 'The pot is not ' + v + '.', k: 'It has no ' + (F[v] ? F[v].many : '') + '.', n: 'It does not have ' + NUM[v] + '.' }[what]; }
  var mystery = {
    make: function (d, known) {
      var n = d < 4 ? 6 : d < 9 ? 8 : 12, kinds = shuffle(B.ORDER.slice(0, known)).slice(0, d < 4 ? 3 : 4), pots = shuffle(Object.keys(POT)).slice(0, d < 4 ? 2 : d < 9 ? 3 : 4), best = null;
      for (var t = 0; t < 300 && !best; t++) {
        var seen = {}, cards = []; while (cards.length < n) { var x = { k: kinds[any(kinds.length)], pot: pots[any(pots.length)], n: 1 + any(3), bow: !!any(2), off: false }, id = [x.k, x.pot, x.n, x.bow].join(); if (!seen[id]) { seen[id] = 1; cards.push(x); } }
        var goal = any(n), g = cards[goal], list = [];
        if (d < 6) Object.keys(CLUE).forEach(function (k) { if (CLUE[k][0] <= d) list.push([CLUE[k][1](g), cards.map(function (y) { return CLUE[k][2](g, y); })]); }); else shuffle(['bow', 'num', 'color', 'pot']).slice(0, d < 11 ? 2 : 1).forEach(function (k) { list.push([CLUE[k][1](g), cards.map(function (y) { return CLUE[k][2](g, y); })]); });
        if (d > 3) { pots.forEach(function (v) { if (v !== g.pot) list.push([not('pot', v), cards.map(function (y) { return y.pot !== v; })]); }); kinds.forEach(function (v) { if (v !== g.k) list.push([not('k', v), cards.map(function (y) { return y.k !== v; })]); }); [1, 2, 3].forEach(function (v) { if (v !== g.n) list.push([not('n', v), cards.map(function (y) { return y.n !== v; })]); }); }
        if (d > 7) pots.forEach(function (v) { if (v !== g.pot) { var two = shuffle([g.pot, v]); list.push(['The pot is ' + two[0] + ' or ' + two[1] + '.', cards.map(function (y) { return two.indexOf(y.pot) >= 0; })]); } });
        var on = cards.map(function () { return true; }), got = []; shuffle(list).forEach(function (c0) { if (on.filter(Boolean).length > 1 && on.some(function (o, i) { return o && !c0[1][i]; })) { got.push(c0); on = on.map(function (o, i) { return o && c0[1][i]; }); } });
        if (on.filter(Boolean).length !== 1) continue; got = got.filter(function (c0) { var rest = got.filter(function (z) { return z !== c0 && !z.out; }), one = cards.filter(function (y, i) { return rest.every(function (z) { return z[1][i]; }); }).length === 1; if (one) c0.out = true; return !one; });
        var least = d < 4 ? 2 : d < 9 ? 3 : 4; if (got.length < least || got.length > least + 1) { if (t < 280) continue; } best = { cards: cards, goal: goal, clues: got.map(function (z) { return [z[0], z[1]]; }) };
      }
      if (!best) return this.make(d, known); best.kind = 'mystery'; best.text = 'I forgot which flower is mine! Can you find it?'; return best;
    },
    draw: function (q, api, bad) {
      var n = q.cards.length, w = n < 7 ? 3 : 4, h = Math.ceil(n / w), X = 424 / w, Y = 208 / h, on = q.cards.filter(function (x) { return !x.off; }).length, z = Math.min(X / 118, Y / 96);
      var art = r(0, 0, 440, 224, 0, '#F1E6F6', '') + q.cards.map(function (x, i) {
        var u = 8 + X * (i % w + .5), v = 8 + Y * (Math.floor(i / w) + .5), heads = [[], [[0, -34]], [[-15, -30], [15, -30]], [[-22, -26], [22, -26], [0, -36]]][x.n];
        return P.tap('data-id="m' + i + '" data-card="' + i + '" aria-pressed="' + x.off + '"', (x.off ? 'Crossed out: ' : '') + NUM[x.n] + ', ' + F[x.k].many + ', ' + x.pot + ' pot, ' + (x.bow ? 'with a bow' : 'no bow'), r(u - X / 2 + 4, v - Y / 2 + 4, X - 8, Y - 8, 13, '#FFFDF5', S) + '<g' + (x.off ? ' opacity=".3"' : '') + '>' + at(u, v + 12 * z, z, heads.map(function (s) { return ln('M0 6 Q' + s[0] * .3 + ' -12 ' + s[0] + ' ' + (s[1] + 6), '#5E9F70', 3.4); }).join('') + heads.map(function (s) { return at(s[0], s[1], .82, F[x.k].head()); }).join('') + p('M-19 6 H19 L14 32 H-14 Z', POT[x.pot], M) + r(-22, 0, 44, 9, 3.5, POT[x.pot], M) + (x.bow ? p('M0 18 L-13 11 V26 Z M0 18 L13 11 V26 Z', '#EF6A5E', M) + c(0, 18, 3.6, '#EF6A5E', M) : '')) + '</g>' + (x.off ? ln('M' + (u - 24 * z) + ' ' + (v - 24 * z) + ' L' + (u + 24 * z) + ' ' + (v + 24 * z) + ' M' + (u + 24 * z) + ' ' + (v - 24 * z) + ' L' + (u - 24 * z) + ' ' + (v + 24 * z), '#EF6A5E', 6) : ''));
      }).join('');
      api.draw(P.field(art, n + ' flower pots'), P.wishes(q.clues.map(function (x, i) { return [x[0], bad === i ? 'is-no' : '']; })) + '<p>' + (on === 1 ? 'Just one left!' : on + ' pots left') + '</p>' + P.go('That is the one!', on !== 1));
      if (on === n) api.hint('Tap a pot that is wrong to cross it out.');
    },
    tap: function (q, api, b) {
      if (b.card) { var x = q.cards[b.card]; x.off = !x.off; api.tone(api.SOUND.pop); this.draw(q, api); if (x.off) api.hint('Crossed out by mistake? Tap it again.'); return; }
      var i = q.cards.findIndex(function (x) { return !x.off; }), bad = q.clues.findIndex(function (z) { return !z[1][i]; });
      if (bad >= 0) { this.draw(q, api, bad); api.oops('Not this one. The clue says: ' + q.clues[bad][0]); return; } api.win('Yes, that one is mine! Thank you!');
    }
  };
  return { doctor: doctor, garden: garden, mystery: mystery, holds: holds };
})();

function startFlorist(box) {
  var B = FLORIST, GAMES = FLORIST_GAMES, F = B.F, SAVE = JOB.saveName('Florist', 'kidventure-florist-preview'), PER_DAY = 5, STOCK_MAX = 12, MOST = 10, GROW = 2600, FRESH = 32000;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var s = { coins: 0, day: 1, served: 0, known: 3, stock: { rose: 4, tulip: 4, daisy: 4 }, today: 0, pots: [null, null, null, null], plan: null };
  try { var old = JSON.parse(localStorage.getItem(SAVE)); if (old && old.day > 0 && old.stock && old.coins >= 0 && old.pots && old.pots.length === 4) Object.keys(s).forEach(function (k) { if (old[k] !== undefined) s[k] = old[k]; }); } catch (err) {}
  JOB.purse(s);
  B.ORDER.forEach(function (k) { s.stock[k] = s.stock[k] || 0; });
  function save() { JOB.keep(s); try { var c = JSON.parse(JSON.stringify(s)); put.forEach(function (k) { c.stock[k]++; }); localStorage.setItem(SAVE, JSON.stringify(c)); } catch (err) {} }
  function coin(w) { return '<svg viewBox="0 0 24 24" width="' + w + '" height="' + w + '" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#FFC93F" stroke="#514168" stroke-width="2.2"/><circle cx="12" cy="12" r="6.6" fill="#FFE08A"/><path d="M12 7.4 L13.4 10.4 L16.6 10.7 L14.2 12.8 L15 16 L12 14.3 L9 16 L9.8 12.8 L7.4 10.7 L10.6 10.4 Z" fill="#F0A23A"/></svg>'; }
  function icon(art, w) { return B.svg('-15 -15 30 30', w, art); }

  box.className = 'fl';
  box.innerHTML = '<div class="fl-top"><b class="fl-day"></b><span class="fl-dots"></span><span class="fl-purse" aria-live="polite"></span></div>' +
    '<div class="fl-scene"><svg class="fl-view" role="img" aria-label="Hoot\'s flower shop">' + B.shop() + '<g transform="translate(312 90) scale(.84)">' + ART.hoot('Florist') + ART.at(99, 25, .8, F.rose.head()) + ART.at(80, 108, .62, F.rose.head()) + '</g><g class="fl-guest" data-guest></g>' + B.counter() + '</svg>' +
    '<div class="fl-say" hidden><p aria-live="polite"></p><div class="fl-want"></div></div><svg class="fl-view fl-front"><g data-vase transform="translate(238 188)"></g></svg><button type="button" class="fl-give">Wrap it!</button><div class="fl-pay" aria-hidden="true"></div></div>' +
    '<p class="fl-tip" aria-live="polite"></p><div class="fl-work"><section class="fl-shelf" aria-label="Your flowers"></section><section class="fl-garden" aria-label="Your garden"><div class="fl-tools"><button type="button" data-tool="w">' + B.svg('-28 -20 60 40', 42, B.can) + 'Water</button><button type="button" data-tool="s">' + icon(B.shine, 30) + 'Sun</button></div><div class="fl-pots"></div></section></div><div class="ip" hidden></div><div class="fl-over" hidden></div>';
  var q = function (x) { return box.querySelector(x); };
  var say = q('.fl-say'), want = q('.fl-want'), shelf = q('.fl-shelf'), potsBox = q('.fl-pots'), over = q('.fl-over'), who = q('[data-guest]'), tip = q('.fl-tip'), give = q('.fl-give'), vase = q('[data-vase]');
  var order = null, put = [], tool = 'w', last = -1, lastStory = -1, ready = false, paused = false, sound = null;
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, still ? Math.min(ms, 200) : ms); }); }
  function any(n) { return Math.floor(Math.random() * n); }
  function word(k, n) { return n + ' ' + (n === 1 ? F[k].name : F[k].many); }
  function count(list) { var m = {}; list.forEach(function (k) { m[k] = (m[k] || 0) + 1; }); return m; }

  // ----- sounds: soft little bells -----
  var SOUND = { bell: [[1319, 0, .5], [1760, .14, .7]], pop: [[587, 0, .12], [784, .05, .14]], drip: [[880, 0, .08], [1175, .07, .08], [988, .14, .1]], open: [[784, 0, .3], [988, .1, .3], [1319, .2, .5]], coins: [[988, 0, .12], [1319, .08, .4], [1568, .18, .4]], oops: [[330, 0, .2], [262, .16, .3]], day: [[523, 0, .3], [659, .14, .3], [784, .28, .3], [1047, .42, .7]] };
  function tone(list) { var l = JOB.loud(); if (!l || !sound || sound.state !== 'running') return; list.forEach(function (n) { var o = sound.createOscillator(), g = sound.createGain(), t = sound.currentTime + n[1]; o.type = 'triangle'; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.1 * l, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + n[2]); o.connect(g); g.connect(sound.destination); o.start(t); o.stop(t + n[2] + .02); }); }
  box.addEventListener('pointerdown', JOB.wake); box.addEventListener('pointerdown', function () { try { sound = sound || new (window.AudioContext || window.webkitAudioContext)(); sound.resume(); } catch (err) {} });

  // ----- the page -----
  var phone = matchMedia('(max-width: 620px)');
  function fit() {
    var small = phone.matches, X = small ? 20 : -100, W = small ? 396 : 640, Y = small ? -78 : -34, H = 240 - Y;
    function spot(el, l, t, wide) { el.style.left = (l - X) / W * 100 + '%'; el.style.top = (t - Y) / H * 100 + '%'; if (wide) el.style.width = wide / W * 100 + '%'; }
    box.querySelectorAll('.fl-view').forEach(function (v) { v.setAttribute('viewBox', X + ' ' + Y + ' ' + W + ' ' + H); });
    spot(say, small ? 32 : 160, small ? -50 : 0, small ? 372 : 192); spot(give, 324, 199, small ? 84 : 92); spot(q('.fl-pay'), 200, 86);
  }
  function hint(text) { tip.textContent = text; }
  function top() {
    q('.fl-day').textContent = 'Day ' + s.day; q('.fl-purse').innerHTML = coin(24) + '<b>' + s.coins + '</b>';
    q('.fl-dots').innerHTML = Array.from({ length: PER_DAY }, function (x, i) { return '<i class="' + (i < s.served ? 'is-done' : i === s.served ? 'is-now' : '') + '">' + (i === PER_DAY - 1 ? '<svg viewBox="-13 -8 26 26" width="22" height="22" aria-hidden="true"><path d="' + ART.heart + '" fill="' + (s.served > i ? '#8FD0B1' : '#FA9E88') + '" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/></svg>' : '') + '</i>'; }).join('');
  }
  function drawShelf() {
    shelf.style.setProperty('--n', Math.min(4, s.known)); shelf.classList.toggle('is-few', s.known <= 4);
    shelf.innerHTML = B.ORDER.slice(0, s.known).map(function (k) { var n = s.stock[k]; return '<button type="button" class="fl-item' + (n ? '' : ' is-out') + '" data-flower="' + k + '" aria-label="' + F[k].many + ', ' + n + ' left, ' + F[k].price + (F[k].price === 1 ? ' coin' : ' coins') + ' each"><b class="fl-n">' + n + '</b>' + B.svg('-30 -42 60 80', 74, B.pail(k, n)) + '<span class="fl-price">' + coin(15) + F[k].price + '</span></button>'; }).join('');
  }
  function drawVase() {
    vase.innerHTML = B.vase(put) + B.heads(put); vase.querySelectorAll('.fl-head').forEach(function (h, i) { h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-label', 'Take out the ' + F[put[i]].name); });
    give.classList.toggle('is-ready', put.length > 0 && ready); if (order && order.kind === 'story' && ready) rules();
    if (order && order.kind === 'pattern' && ready) want.querySelectorAll('[data-slot]').forEach(function (el, i) { el.classList.toggle('is-in', i < put.length); if (order.row && i >= order.show) el.innerHTML = put[i] ? B.pic(put[i], 40) : '<b>?</b>'; });
  }

  // ----- the garden: 4 pots. Every flower asks for water or sun, in its own order -----
  function need(o) { return !o ? '' : o.sad ? 'w' : o.step < F[o.k].needs.length && o.t < 0 ? F[o.k].needs[o.step] : ''; }
  function grown(o) { var n = F[o.k].needs.length; return o.t < 0 ? 3 * o.step / n : 3 * (o.step - 1 + Math.min(1, o.t / GROW)) / n; }
  function open(o) { return !!o && o.step === F[o.k].needs.length && o.t < 0; }
  function drawPot(i) {
    var el = potsBox.children[i], o = s.pots[i], v = !o ? 0 : open(o) ? 3 : Math.min(2, Math.floor(grown(o) + .001)), w = need(o), now = o ? [o.k, v, !!o.sad, w].join() : 'empty'; if (el.dataset.now === now) return; el.dataset.now = now;
    el.className = 'fl-pot' + (o ? open(o) && !o.sad ? ' is-open' : '' : ' is-empty');
    el.setAttribute('aria-label', !o ? 'Empty pot: plant a seed' : F[o.k].name + ', ' + (w ? 'needs ' + (w === 'w' ? 'water' : 'sun') : open(o) ? 'ready to pick' : 'growing'));
    el.innerHTML = B.svg('-36 -74 72 112', 84, B.pot(i, o && o.k, v, o && o.sad)) + (o ? '' : '<b class="fl-plus">+</b>') + (w ? '<span class="fl-need">' + icon(w === 'w' ? B.drop : B.shine, 24) + '</span>' : '');
  }
  function drawPots() { for (var i = 0; i < 4; i++) drawPot(i); }
  function setTool(t) { tool = t; box.querySelectorAll('[data-tool]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tool === t); }); }
  var before = performance.now();
  var ticking = setInterval(function () { if (!box.isConnected) { clearInterval(ticking); return; } // the garden waits when the page is hidden or a window is open
    var now = performance.now(), d = Math.min(400, now - before), changed = false; before = now; if (document.hidden || paused) return;
    s.pots.forEach(function (o) {
      if (!o) return;
      if (o.t >= 0) { o.t += d; if (o.t >= GROW) { o.t = -1; changed = true; if (open(o)) { o.age = 0; tone(SOUND.open); } } }
      else if (open(o) && !o.sad) { o.age += d; if (o.age > FRESH) { o.sad = changed = true; } }
    });
    drawPots(); if (changed) save();
  }, 100);
  potsBox.innerHTML = '<button type="button"></button>'.repeat(4);
  potsBox.addEventListener('click', async function (ev) {
    var el = ev.target.closest('.fl-pot'); if (!el) return; var i = Array.prototype.indexOf.call(potsBox.children, el), o = s.pots[i];
    if (!o) { var k = await plant(); if (k) { s.pots[i] = { k: k, step: 0, t: -1, age: 0, sad: false }; tone(SOUND.pop); drawPot(i); save(); hint('Look at the bubble. It shows what your ' + F[k].name + ' needs.'); } return; }
    var w = need(o), name = F[o.k].name;
    if (w) {
      if (w !== tool) { hint('This ' + name + ' needs ' + (w === 'w' ? 'water. Tap the watering can first.' : 'sun. Tap the sun first.')); tone(SOUND.oops); var b = q('[data-tool=' + w + ']'); b.classList.remove('is-look'); void b.offsetWidth; b.classList.add('is-look'); return; }
      if (o.sad) { o.sad = false; o.age = 0; hint('Much better! The ' + F[o.k].many + ' are happy again.'); } else { o.step++; o.t = 0; hint(w === 'w' ? 'Glug, glug! Watch it grow.' : 'Warm sunshine! Watch it grow.'); }
      tone(SOUND.drip); drawPot(i); el.insertAdjacentHTML('beforeend', '<span class="fl-give-it is-' + w + '" aria-hidden="true"><i></i><i></i><i></i></span>'); save(); return;
    }
    if (!open(o)) { hint('It is growing. Give it a moment.'); return; }
    if (s.stock[o.k] + 3 > STOCK_MAX) { hint('You have lots of ' + F[o.k].many + '. Use some first.'); return; }
    s.stock[o.k] += 3; s.pots[i] = null; tone(SOUND.pop); hint('You picked 3 ' + F[o.k].many + '!'); drawPot(i); drawShelf(); save();
  });
  box.addEventListener('click', function (ev) { var b = ev.target.closest('[data-tool]'); if (b) { setTool(b.dataset.tool); tone(SOUND.pop); } });
  function plant() {
    paused = true; over.hidden = false;
    over.innerHTML = '<div class="fl-card fl-pick" role="dialog" aria-label="What shall we plant?"><h3>What shall we plant?</h3><div>' + B.ORDER.slice(0, s.known).map(function (k) { return '<button type="button" data-pick="' + k + '">' + B.pic(k, 56) + '<span>' + F[k].many + ' <small>(' + s.stock[k] + ' left)</small></span><span class="fl-needs">' + F[k].needs.split('').map(function (n) { return icon(n === 'w' ? B.drop : B.shine, 20); }).join('') + '</span></button>'; }).join('') + '</div></div>';
    over.querySelector('button').focus({ preventScroll: true });
    return new Promise(function (ok) { function end(v) { over.hidden = true; over.innerHTML = ''; over.onclick = over.onkeydown = null; paused = false; ok(v); } over.onclick = function (ev) { var b = ev.target.closest('[data-pick]'); if (b) end(b.dataset.pick); else if (ev.target === over) end(null); }; over.onkeydown = function (ev) { if (ev.key === 'Escape') end(null); }; });
  }

  // ----- what customers ask for. Every kind of puzzle keeps the exact flowers it needs in "list" -----
  function two() { var f = B.ORDER.slice(0, s.known); return [f.splice(any(f.length), 1)[0], f[any(f.length)]]; }
  function chip(label, k, id) { return '<span data-want="' + (id || k) + '">' + (label === '' ? '' : '<b>' + label + '</b>') + B.pic(k, 40) + '</span>'; }
  function newOrder() {
    var d = s.day, kinds = d < 2 ? ['plain'] : d < 3 ? ['plain', 'twice', 'half'] : d < 4 ? ['plain', 'twice', 'half', 'pattern'] : d < 6 ? ['plain', 'twice', 'half', 'pattern', 'more', 'pattern'] : ['twice', 'three', 'half', 'pattern', 'more', 'add', 'add'], kind = d === 6 ? 'three' : d === 2 ? 'twice' : d === 3 ? 'pattern' : d === 4 ? 'more' : kinds[any(kinds.length)];
    var z = two(), a = z[0], b = z[1], n, o = { kind: kind, list: {}, paper: d > 1 ? Object.keys(B.PAPERS)[any(4)] : '', ribbon: Object.keys(B.RIBBONS)[any(4)] };
    if (kind === 'twice') { n = d < 6 ? 1 + any(2) : 2 + any(2); o.list[a] = n; o.list[b] = n * 2; o.text = word(a, n) + ', and twice as many ' + F[b].many + ', please!'; o.chips = chip(n, a) + chip('?', b); o.help = 'Twice as many means the same number, two times.'; }
    // the numbers grow every day, the bouquet does not
    else if (kind === 'add') { n = 3 + any(7); var home = d * 2 - 4 + any(d); o.list[a] = n; o.text = 'I have ' + home + ' ' + F[a].many + ' at home. I want ' + (home + n) + '. How many more do I need?'; o.chips = chip(home + ' + ? = ' + (home + n), a); o.help = 'Start at ' + home + ' and count on to ' + (home + n) + '.'; }
    else if (kind === 'three') { n = 1 + any(2); o.list[a] = n; o.list[b] = n * 3; o.text = word(a, n) + ', and three times as many ' + F[b].many + ', please!'; o.chips = chip(n, a) + chip('?', b); o.help = 'Three times as many means the same number, three times.'; }
    else if (kind === 'half') { n = d < 7 ? 2 + any(d < 5 ? 2 : 3) : 3 + any(3); o.list[a] = o.list[b] = n; o.text = n * 2 + ' flowers, please! Half ' + F[a].many + ', half ' + F[b].many + '.'; o.chips = '<span class="fl-total"><b>' + n * 2 + '</b></span>' + chip('½', a) + chip('½', b); o.help = 'Half means both have the same number.'; }
    else if (kind === 'more') { n = 2 + any(3); var m = d < 6 ? 1 : 2 + (d > 7 ? any(2) : 0); if (n * 2 + m > MOST) m = 2; o.list[a] = n + m; o.list[b] = n; o.text = n * 2 + m + ' flowers, please! ' + m + ' more ' + (m === 1 ? F[a].name : F[a].many) + ' than ' + F[b].many + '.'; o.chips = '<span class="fl-total"><b>' + (n * 2 + m) + '</b></span>' + chip('+' + m, a) + chip('?', b); o.help = 'Make them equal, then add ' + m + ' more ' + (m === 1 ? F[a].name : F[a].many) + '.'; }
    else if (kind === 'pattern') { var P = d < 5 ? [[0, 1, 0, 1, 0, 1]] : [[0, 1, 0, 1, 0, 1], [0, 0, 1, 0, 0, 1], [0, 1, 1, 0, 1, 1]], third = B.ORDER.slice(0, s.known).filter(function (k) { return k !== a && k !== b; }); if (d > 5) P = [[0, 1, 2, 0, 1, 2], [0, 1, 0, 2, 0, 1], [0, 0, 1, 0, 0, 1]].filter(function (x, i) { return d < 8 || i < 2; }); z[2] = third[any(third.length)]; o.row = P[any(P.length)].map(function (i) { return z[i]; }); o.show = o.row[3] === z[2] ? 5 : o.row[1] === b && o.row[2] === a ? 3 : 4; o.list = count(o.row); o.text = 'Can you finish my pattern?'; o.chips = o.row.map(function (k, i) { return '<span data-slot="' + i + '">' + (i < o.show ? B.pic(k, 40) : '<b>?</b>') + '</span>'; }).join(''); o.help = 'Tap all 6 flowers in order, from the start.'; }
    else { var f = B.ORDER.slice(0, s.known), c = d < 2 ? (s.served ? 2 : 1) : d < 4 ? 2 : 2 + any(2), left = Math.min(9, 4 + d); while (c-- > 0 && left > 0) { var k = f.splice(any(f.length), 1)[0]; n = Math.min(left, 1 + any(d < 2 ? 3 : 4)); left -= n; o.list[k] = n; } o.text = Object.keys(o.list).map(function (k) { return word(k, o.list[k]); }).join(', ').replace(/, ([^,]*)$/, ' and $1') + ', please!'; o.chips = Object.keys(o.list).map(function (k) { return chip(o.list[k], k); }).join(''); o.help = ''; }
    return o;
  }
  var STORIES = [
    ['My grandma is sick.', 'She', 'Get well soon!'], ['It is my mom\'s birthday!', 'She', 'Happy birthday!'], ['My teacher helped me read.', 'He', 'Thank you!'], ['I broke my friend\'s toy.', 'He', 'I am sorry!'],
    ['My sister won her race!', 'She', 'Well done!'], ['My friend is moving away.', 'She', 'I will miss you!'], ['My dad cooks for us every day.', 'He', 'Thank you!'], ['My brother is in hospital.', 'He', 'Get well soon!'], ['It is grandpa\'s birthday!', 'He', 'Happy birthday!']
  ], CARDS = ['Get well soon!', 'Happy birthday!', 'Thank you!', 'I am sorry!', 'Well done!', 'I will miss you!'];
  // what they like: [in the story, the rule on the list, the check, what to do when it is not right]
  var LIKES = [['big bouquets', '6 or more flowers', function (l) { return l.length >= 6; }, 'A big bouquet has 6 or more flowers. Add some more!'], ['small bouquets', '3 or 4 flowers', function (l) { return l.length >= 3 && l.length <= 4; }, 'A small bouquet has 3 or 4 flowers. Tap a flower in the vase to put it back.'], ['many different flowers', '3 or more kinds', function (l) { return Object.keys(count(l)).length >= 3; }, 'Use 3 or more different kinds of flowers.'],
    // these come from day 6
    ['exactly 8 flowers', 'Exactly 8 flowers', function (l) { return l.length === 8; }, 'Count the flowers in the vase. You need exactly 8.'], ['just 2 kinds of flowers', '2 kinds of flowers', function (l) { return Object.keys(count(l)).length === 2 && l.length >= 4; }, 'Use just 2 kinds, and 4 or more flowers.'], ['an even number of flowers', '2, 4, 6, 8 or 10 flowers', function (l) { return l.length > 3 && l.length % 2 === 0; }, 'Even means every flower has a friend. Try 4, 6, 8 or 10.']];
  function lovely(l) { return l.length >= 3 && l.filter(function (k) { return F[k].color === order.color; }).length * 2 >= l.length; }
  function rules() { want.querySelectorAll('[data-rule]').forEach(function (el, i) { el.classList.toggle('is-ok', i ? order.like[2](put) : lovely(put)); }); }
  function story() {
    var i; do { i = any(STORIES.length); } while (i === lastStory); lastStory = i;
    var t = STORIES[i], colors = B.ORDER.slice(0, s.known).map(function (k) { return F[k].color; }), color = colors[any(colors.length)], like = LIKES[s.day < 6 ? any(3) : 2 + any(4)], cards = [t[2]];
    while (cards.length < 3) { var x = CARDS[any(CARDS.length)]; if (cards.indexOf(x) < 0) cards.push(x); } cards.sort(function () { return Math.random() - .5; });
    return { kind: 'story', she: t[1], color: color, like: like, card: t[2], cards: cards, text: t[0] + ' ' + t[1] + ' loves ' + color + ' flowers and ' + like[0] + '.', chips: '<span class="fl-rule" data-rule><i></i>Half or more ' + color + '</span><span class="fl-rule" data-rule><i></i>' + like[1] + '</span>', slips: 0, paper: '', ribbon: '' };
  }

  // ----- the customers -----
  // today's customers: one normal order, three puzzles in a new order every day, then the special one
  function today() {
    if (!s.plan || s.plan.day !== s.day || !s.plan.list) { s.plan = { day: s.day, list: JOB.shuffle(['order', 'doctor', 'garden', 'mystery']), jobs: {} }; if (s.day === 1) s.plan.list = ['order'].concat(s.plan.list.filter(function (k) { return k !== 'order'; })); save(); }
    var k = s.plan.list[s.served]; return !k || k === 'order' ? null : s.plan.jobs[k] || (s.plan.jobs[k] = GAMES[k].make(s.day, s.known));
  }
  function puzzle(q0) {
    paused = true; box.classList.add('is-puzzle'); bubble(q0.text);
    JOB.puzzle.start(q('.ip'), GAMES[q0.kind], q0, { hint: hint, save: save, tone: tone, SOUND: SOUND, win: async function (thanks, clean) {
      var amount = JOB.puzzle.pay(s.day, clean); hint(clean ? 'Perfect the first time! +1 extra coin.' : 'You fixed it! Good thinking.');
      s.coins += amount; s.today += amount; s.served++; save(); tone(SOUND.coins); who.classList.add('is-happy'); bubble(thanks); payUp(amount); await wait(2000);
      say.hidden = true; who.classList.remove('is-here'); box.classList.remove('is-puzzle'); q('.ip').hidden = true; paused = false; await wait(650); nextGuest();
    } });
  }
  function payUp(amount) { var pay = q('.fl-pay'); pay.innerHTML = coin(30) + '<b>+' + amount + '</b>'; pay.classList.remove('is-up'); void pay.offsetWidth; pay.classList.add('is-up'); top(); }
  function bubble(text, chips) { say.hidden = false; say.querySelector('p').textContent = text; want.innerHTML = chips || ''; want.classList.toggle('is-row', !!order && order.kind === 'pattern' && !!chips); say.classList.remove('is-new'); void say.offsetWidth; say.classList.add('is-new'); }
  async function nextGuest() {
    ready = false; put = []; order = null; drawVase(); top(); say.hidden = true;
    var special = s.served === PER_DAY - 1, n; do { n = any(B.GUESTS.length); } while (n === last); last = n;
    who.innerHTML = ART.at(92, 168, 1.1, B.guest(n)); who.classList.remove('is-happy', 'is-here');
    await wait(350); tone(SOUND.bell); who.classList.add('is-here'); await wait(750);
    var game = special ? null : today(); if (game) { puzzle(game); return; }
    order = special ? story() : newOrder(); bubble(order.text, order.chips); ready = true; drawVase();
    hint(special ? 'You choose! Make something that will make ' + (order.she === 'She' ? 'her' : 'him') + ' smile.' : s.day === 1 && !s.served ? 'Tap the flowers they want, then tap Wrap it!' : order.help || 'Make the bouquet for ' + B.GUESTS[n].name + '.');
  }
  function wrong() {
    if (order.kind === 'story') { // both rules must be right. A mistake costs one heart
      if (put.length < 3) return 'Pick at least 3 flowers.';
      var no = !order.like[2](put) ? order.like[3] : !lovely(put) ? order.she + ' loves ' + order.color + '. At least half of the flowers must be ' + order.color + '.' : ''; if (no) order.slips++; return no;
    }
    if (order.kind === 'pattern') return put.join() === order.row.join() ? '' : put.length < order.row.length ? 'The pattern needs ' + order.row.length + ' flowers. Keep going!' : 'Look at the pattern again, from the start.';
    var have = count(put), bad = Object.keys(order.list).filter(function (k) { return have[k] !== order.list[k]; }), extra = put.some(function (k) { return !order.list[k]; });
    if (order.kind === 'plain') bad.forEach(function (k) { q('[data-want="' + k + '"]').classList.add('is-wrong'); });
    return bad.length || extra ? extra ? 'Tap a flower in the vase to put it back.' : order.help || 'Count the flowers and try again.' : '';
  }
  give.addEventListener('click', function () {
    if (!ready) return; if (!put.length) { hint('The vase is empty. Tap some flowers first.'); tone(SOUND.oops); return; }
    if (order.kind !== 'pattern') bubble(order.text, order.chips);
    var no = wrong(); if (no) { tone(SOUND.oops); say.querySelector('p').textContent = 'Oops, not quite! ' + order.text; if (order.kind === 'story') rules(); hint(no); return; }
    wrap();
  });
  shelf.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-flower]'); if (!b || !ready) return; var k = b.dataset.flower;
    if (!s.stock[k]) { hint('No ' + F[k].many + ' left. Plant some in an empty pot!'); tone(SOUND.oops); return; }
    if (put.length >= MOST) { hint('The vase is full.'); return; }
    s.stock[k]--; put.push(k); tone(SOUND.pop); drawShelf(); drawVase(); save();
  });
  function back(ev) { var h = ev.target.closest('.fl-head'); if (!h || !ready) return; s.stock[put.splice(Number(h.dataset.head), 1)[0]]++; tone(SOUND.pop); drawShelf(); drawVase(); save(); }
  vase.addEventListener('click', back); vase.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); back(ev); } });

  // ----- the wrapping table: paper, ribbon, and a card for the story customers -----
  function wrap() {
    paused = true; over.hidden = false; var pick = { paper: '', ribbon: '', card: '' }, st = order.kind === 'story';
    var ask = st ? order.text : 'A ' + order.ribbon + ' ribbon' + (order.paper ? ' and ' + order.paper + ' paper' : '') + ', please!';
    over.innerHTML = '<div class="fl-card" role="dialog" aria-label="Wrap the bouquet"><h3>Wrap it up!</h3><p class="fl-ask">' + (st ? '' : B.ribbonPic(order.ribbon, 34) + (order.paper ? B.paperPic(order.paper, 30) : '')) + '<span>' + ask + '</span></p><div class="fl-table"><div class="fl-big"></div><div class="fl-sets"><div>' + Object.keys(B.PAPERS).map(function (k) { return '<button type="button" data-paper="' + k + '" aria-label="' + k + ' paper">' + B.paperPic(k, 46) + '</button>'; }).join('') + '</div><div>' + Object.keys(B.RIBBONS).map(function (k) { return '<button type="button" data-ribbon="' + k + '" aria-label="' + k + ' ribbon">' + B.ribbonPic(k, 50) + '</button>'; }).join('') + '</div>' + (st ? '<div class="fl-cards">' + order.cards.map(function (t) { return '<button type="button" data-card="' + t + '">' + t + '</button>'; }).join('') + '</div>' : '') + '</div></div><p class="fl-note" aria-live="polite">' + (st ? 'Choose the paper, the ribbon and a card.' : order.paper ? 'Choose the paper and the ribbon.' : 'Any paper you like! Then the ribbon.') + '</p><button type="button" class="fl-go" data-done>Give it!</button></div>';
    var big = over.querySelector('.fl-big'), note = over.querySelector('.fl-note');
    function draw() {
      big.innerHTML = B.svg(put.length > 6 ? '-74 -94 148 180' : put.length > 3 ? '-66 -72 132 158' : '-62 -58 124 146', 210, B.bouquet(put, pick.paper, pick.ribbon) + (pick.card ? '<g transform="translate(17 30) rotate(8)"><rect x="-2" y="-9" width="42" height="24" rx="3" fill="#fff" stroke="#514168" stroke-width="2"/><path d="M4 -2 H34 M4 4 H26" stroke="#CDB9F2" stroke-width="2.4" stroke-linecap="round"/><path d="' + ART.heart + '" transform="translate(32 6) scale(.42)" fill="#FA9E88"/></g>' : ''));
      ['paper', 'ribbon', 'card'].forEach(function (t) { over.querySelectorAll('[data-' + t + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[t] === pick[t]); }); });
    }
    draw(); over.querySelector('[data-paper]').focus({ preventScroll: true });
    over.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (!('done' in b.dataset)) { ['paper', 'ribbon', 'card'].forEach(function (t) { if (b.dataset[t]) pick[t] = b.dataset[t]; }); note.textContent = ''; tone(SOUND.pop); draw(); return; }
      var no = !pick.paper ? 'Choose a paper first.' : !pick.ribbon ? 'Now choose a ribbon.' : st && !pick.card ? 'Now choose a card.' : order.paper && pick.paper !== order.paper ? 'Oops, not quite! They want ' + order.paper + ' paper.' : order.ribbon && pick.ribbon !== order.ribbon ? 'Oops, not quite! They want a ' + order.ribbon + ' ribbon.' : st && pick.card !== order.card ? 'Oops! "' + pick.card + '" does not fit. Read the story again.' : '';
      if (no) { if (st && pick.paper && pick.ribbon && pick.card) order.slips++; note.textContent = no; tone(SOUND.oops); return; }
      over.hidden = true; over.innerHTML = ''; over.onclick = null; paused = false; paid(pick);
    };
  }
  var THANKS = ['They are beautiful!', 'They smell so good!', 'Wow, thank you!', 'You have magic hands!', 'I love them!'];
  async function paid(pick) {
    ready = false; var amount, thanks, st = order.kind === 'story';
    if (st) {
      var n = Math.max(0, 3 - order.slips); amount = 5 + n; thanks = 'It is perfect! ' + order.she + ' will be so happy!';
      hint(n === 3 ? 'You listened so well! 3 out of 3 hearts.' : n + ' out of 3 hearts. You fixed it, and it is just right now!');
    } else { amount = put.reduce(function (n, k) { return n + F[k].price; }, 0) + (order.kind === 'plain' ? 0 : 1); thanks = THANKS[any(THANKS.length)]; hint(order.kind === 'plain' ? 'What a pretty bouquet!' : 'You solved it! +1 coin.'); }
    s.coins += amount; s.today += amount; s.served++; var flowers = put; put = []; save(); tone(SOUND.coins);
    who.insertAdjacentHTML('beforeend', ART.at(132, 160, .8, B.bouquet(flowers, pick.paper, pick.ribbon))); who.classList.add('is-happy'); bubble(thanks); vase.innerHTML = B.vase([]); give.classList.remove('is-ready');
    payUp(amount);
    await wait(st ? 3000 : 2000); say.hidden = true; who.classList.remove('is-here'); await wait(650); if (s.served >= PER_DAY) endDay(); else nextGuest();
  }

  // ----- the end of the day: a new flower opens -----
  function endDay() {
    paused = true; order = null; top(); tone(SOUND.day); var fresh = B.ORDER[s.known], made = s.today, was = s.day; if (fresh) { s.known++; s.stock[fresh] = 4; } B.ORDER.forEach(function (k) { if (k !== fresh) s.stock[k] = Math.min(2, s.stock[k]); }); s.day++; s.served = 0; s.today = 0; s.plan = null; save(); JOB.close('Florist', was);
    over.hidden = false;
    over.innerHTML = '<div class="fl-card" role="dialog" aria-label="Day ' + was + ' is done"><h3>Day ' + was + ' is done!</h3><p class="fl-made">You made ' + coin(26) + '<b>' + made + '</b></p>' + (fresh ? '<div class="fl-new">' + B.pic(fresh, 76) + '<span>New flower:<b>' + F[fresh].many + '</b><span class="fl-needs">needs ' + F[fresh].needs.split('').map(function (n) { return icon(n === 'w' ? B.drop : B.shine, 22); }).join('') + '</span></span></div>' : '<p class="fl-small">You have every flower! The puzzles keep coming.</p>') + '<div><button type="button" class="fl-go" data-open>Close the shop</button></div></div>';
    over.querySelector('[data-open]').focus({ preventScroll: true });
    over.onclick = function (ev) { if (!ev.target.closest('[data-open]')) return; closed(); };
  }
  // closed for 12 hours, with a real-life mission from Hoot
  async function closed() { paused = true; await JOB.mission(over, 'Florist', 'The flower shop', s.day); paused = false; drawShelf(); nextGuest(); }

  phone.addEventListener('change', fit); fit(); setTool('w'); top(); drawShelf(); drawPots(); if (JOB.waiting('Florist')) closed(); else if (s.served >= PER_DAY) endDay(); else nextGuest();
  return { state: s, order: function () { return order; }, put: function () { return put; }, isReady: function () { return ready; }, puzzle: function () { return box.classList.contains('is-puzzle') && s.plan ? s.plan.jobs[s.plan.list[s.served]] : null; } };
}
