// Hoot's Design Studio: design an outfit that suits the place, do one sewing step, mend something loved, then watch the fashion show.
// One short day of 5 customers, then it is closed for 12 hours (jobkit.js).

// ----- the two puzzle customers: who wears what, and the quilt. They get harder every day -----
var FASHION_GAMES = (function () {
  var P = JOB.puzzle, A = ART, C = CLOTHES, K = A.K, M = P.M, S = P.S, r = A.r, at = A.at, ln = A.ln, any = JOB.any, shuffle = JOB.shuffle, T = P.text;
  var COLOR = { coral: 'coral', yellow: 'yellow', green: 'green', blue: 'blue', purple: 'purple', navy: 'dark blue' }, SHAPE = { shorts: 'shorts', dress: 'a dress', coat: 'a coat', overalls: 'overalls' }, FAB = { shorts: 'cotton', dress: 'cotton', coat: 'wool', overalls: 'denim' };
  function name(i) { return ANIMALS.names[i]; }
  function orders(n) { var out = []; (function go(got) { if (got.length === n) { out.push(got); return; } for (var i = 0; i < n; i++) if (got.indexOf(i) < 0) go(got.concat(i)); })([]); return out; }

  // === who wears what: hand out the clothes so that every clue is true. "at" means which friend (0 = left) has a thing on ===
  function holds(z, w) { var i = w.indexOf(z[1]); return z[0] === 'is' ? w[z[2]] === z[1] : z[0] === 'not' ? w[z[2]] !== z[1] : z[0] === 'by' ? Math.abs(i - z[2]) === 1 : z[0] === 'end' ? i === 0 || i === w.length - 1 : z[0] === 'left' ? i < z[2] : z[0] === 'right' ? i > z[2] : Math.abs(i - w.indexOf(z[2])) === 1; }
  var who = {
    make: function (d) {
      var n = d < 4 ? 3 : d < 10 ? 4 : 5, all = orders(n), cs = shuffle(Object.keys(COLOR)), ps = shuffle(['stripes', 'dots', 'stars', 'flowers', 'checks']), q = { kind: 'who', pick: 0, on: Array(n).fill(-1), who: shuffle(ANIMALS.names.map(function (x, i) { return i; })).slice(0, n) }, best = null;
      q.wear = cs.slice(0, n).map(function (c0, i) { var sh = Object.keys(SHAPE)[any(4)]; return { shape: sh, fabric: FAB[sh], color: c0, pattern: ps[i], extra: 'none' }; });
      function thing(i) { return any(2) ? COLOR[q.wear[i].color] : q.wear[i].pattern; }
      for (var t = 0; t < 200 && !best; t++) {
        var w = all[any(all.length)], list = [], sure = d < 3 ? 1 : d < 8 && any(2) ? 1 : 0;
        w.forEach(function (x, i) { var f = name(q.who[i]);
          if (sure) list.push([['is', x, i], f + ' wears ' + thing(x) + '.']);
          for (var j = 0; j < n; j++) { if (j !== x) list.push([['not', j, i], f + ' does not wear ' + thing(j) + '.']); if (j !== i && d > 1) { if (Math.abs(j - i) === 1) list.push([['by', x, j], 'The friend in ' + thing(x) + ' is next to ' + name(q.who[j]) + '.']); if (d > 4) list.push([[i < j ? 'left' : 'right', x, j], 'The friend in ' + thing(x) + ' is ' + (i < j ? 'left' : 'right') + ' of ' + name(q.who[j]) + '.']); if (d > 6 && Math.abs(i - j) === 1) list.push([['pair', x, w[j]], 'The friend in ' + thing(x) + ' is next to the one in ' + thing(w[j]) + '.']); } }
          if (d > 2 && (i === 0 || i === n - 1)) list.push([['end', x], 'The friend in ' + thing(x) + ' is at one end.']); });
        var left = all, got = []; shuffle(list).forEach(function (z) { if (z[0][0] === 'is' && got.some(function (y) { return y[0][0] === 'is'; })) return; if (left.length < 2) return; var now = left.filter(function (y) { return holds(z[0], y); }); if (now.length < left.length) { left = now; got.push(z); } });
        if (left.length > 1) continue; got = got.filter(function (z) { var rest = got.filter(function (y) { return y !== z && !y.out; }), one = all.filter(function (y) { return rest.every(function (v) { return holds(v[0], y); }); }).length === 1; if (one) z.out = 1; return !one; });
        if (got.length > (d < 4 ? 3 : d < 10 ? 4 : 5) || got.length < 2) continue; best = [w, got];
      }
      if (!best) return this.make(d); q.answer = best[0]; q.clue = best[1].map(function (z) { return [z[0], z[1][0].toUpperCase() + z[1].slice(1)]; }); q.text = 'It is photo day! Who wears what?'; return q;
    },
    draw: function (q, api, bad) {
      var n = q.on.length, X = 424 / n, z = Math.min(.66, X / 128), out = q.wear.map(function (x, i) { return i; }).filter(function (i) { return q.on.indexOf(i) < 0; }), art = P.wall('#F1E6F6', '#EBD3B4', 170); if (out.length && out.indexOf(q.pick) < 0) q.pick = out[0];
      art += r(60, 12, 320, 130, 10, '#FFFDF5', S) + r(70, 22, 300, 110, 6, '#CFE5F7', M) + A.cloud(130, 52, 1.1) + A.cloud(310, 46, 1.2);
      art += q.who.map(function (w, i) { var x = 8 + X * (i + .5), o = q.on[i]; return P.tap('data-id="w' + i + '" data-friend="' + i + '"', name(w) + (o < 0 ? ', nothing to wear yet' : ', in ' + COLOR[q.wear[o].color] + ' ' + q.wear[o].pattern), r(x - X / 2, 0, X, 224, 0, 'transparent', '') + A.shade(x, 194, 60 * z, 6) + at(x, 196 - 118 * z, z, C.person(w, o < 0 ? {} : q.wear[o])) + r(x - X / 2 + 7, 199, X - 14, 21, 9, '#FFFDF5', M) + T(x, 215, n > 4 ? 15 : 17, name(w))); }).join('');
      api.draw(P.field(art, n + ' friends in a row'), P.wishes(q.clue.map(function (y, i) { return [y[1], bad === i ? 'is-no' : '']; })) + '<div class="ip-r">' + q.wear.map(function (x, i) { return out.indexOf(i) < 0 ? '' : '<button type="button" class="ip-t' + (q.pick === i ? ' is-on' : '') + '" data-id="o' + i + '" data-wear="' + i + '" aria-pressed="' + (q.pick === i) + '" aria-label="' + COLOR[x.color] + ', ' + x.pattern + '">' + P.svg(C.garment({ shape: x.shape, bare: 1, fabric: x.fabric, color: x.color, pattern: x.pattern }), 52, '-56 -8 112 118') + '</button>'; }).join('') + '</div>' + P.go('Take the photo!', out.length));
      if (out.length === n) api.hint('Pick clothes, then tap a friend.');
    },
    tap: function (q, api, b) {
      if (b.wear) q.pick = Number(b.wear);
      else if (b.friend) { var i = Number(b.friend); if (q.on[i] >= 0) { q.pick = q.on[i]; q.on[i] = -1; api.hint('Tap a friend again to change their clothes.'); } else { if (q.on.indexOf(q.pick) >= 0) return; q.on[i] = q.pick; api.hint(q.on.indexOf(-1) < 0 ? 'Now check every clue.' : 'Read the clues. Who is next?'); } }
      else { var bad = q.clue.findIndex(function (z) { return !holds(z[0], q.on); }); if (bad >= 0) { this.draw(q, api, bad); api.oops('Not yet. The clue says: ' + q.clue[bad][1]); return; } api.win('Say cheese! We look so good!'); return; }
      api.tone(api.SOUND.pop); this.draw(q, api);
    }
  };

  // === the quilt: every row and every column has each cloth once ===
  function ways(g, n, max) { var i = g.indexOf(-1); if (i < 0) return 1; var sum = 0; for (var v = 0; v < n && sum < max; v++) if (free(g, n, i, v)) { g[i] = v; sum += ways(g, n, max - sum); g[i] = -1; } return sum; }
  function free(g, n, i, v) { var y = Math.floor(i / n), x = i % n; for (var j = 0; j < n; j++) if (y * n + j !== i && g[y * n + j] === v || j * n + x !== i && g[j * n + x] === v) return false; return true; }
  var quilt = {
    make: function (d) {
      var n = d < 5 ? 3 : d < 13 ? 4 : 5, gone = d < 5 ? 2 + d : d < 13 ? d + 1 : Math.min(16, d - 1), rows = shuffle(Array.from({ length: n }, function (x, i) { return i; })), cols = shuffle(rows.slice()), g = []; rows.forEach(function (a) { cols.forEach(function (b) { g.push((a + b) % n); }); });
      var cut = g.slice(), left = gone; shuffle(g.map(function (x, i) { return i; })).forEach(function (i) { if (!left) return; var v = cut[i]; cut[i] = -1; if (ways(cut.slice(), n, 2) > 1) cut[i] = v; else left--; });
      var cs = shuffle(['coral', 'yellow', 'green', 'blue', 'purple']), ps = shuffle(['stripes', 'dots', 'stars', 'flowers', 'checks']);
      return { kind: 'quilt', n: n, set: cut, now: cut.slice(), pick: 0, cloth: cs.slice(0, n).map(function (c0, i) { return { color: c0, pattern: ps[i], fabric: 'cotton' }; }), text: 'My quilt is not finished. Can you help?' };
    },
    draw: function (q, api, bad) {
      var n = q.n, G = Math.min(62, 196 / n), ox = 220 - n * G / 2, oy = 112 - n * G / 2, full = q.now.indexOf(-1) < 0, art = P.wall('#F6EEFB', '#EBD3B4', 176) + r(ox - 11, oy - 11, n * G + 22, n * G + 22, 12, '#FFFDF5', S) + r(ox - 6, oy - 6, n * G + 12, n * G + 12, 8, 'none', 'stroke="#F2A79B" stroke-width="2.4" stroke-dasharray="6 4"');
      function cell(k, x, y, w) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" viewBox="-17 -17 34 34" preserveAspectRatio="xMidYMid slice">' + C.swatch(q.cloth[k]) + '</svg>'; }
      q.now.forEach(function (v, i) { var x = ox + i % n * G, y = oy + Math.floor(i / n) * G, own = q.set[i] < 0, no = bad && bad.indexOf(i) >= 0, box = (v < 0 ? r(x + 2, y + 2, G - 4, G - 4, 6, '#fff', 'stroke="#A79CC4" stroke-width="2.4" stroke-dasharray="5 4"') + T(x + G / 2, y + G / 2 + 7, 20, '?') : cell(v, x + 2, y + 2, G - 4) + r(x + 2, y + 2, G - 4, G - 4, 5, 'none', no ? 'stroke="#E5493A" stroke-width="5"' : own ? S : M)); art += own ? P.tap('data-id="q' + i + '" data-cell="' + i + '"', 'Row ' + (Math.floor(i / n) + 1) + ', place ' + (i % n + 1) + ', ' + (v < 0 ? 'empty' : q.cloth[v].pattern), r(x, y, G, G, 0, 'transparent', '') + box) : box; });
      api.draw(P.field(art, 'A quilt with ' + n + ' rows'), P.wishes([['Every row: each cloth once', bad && bad.row ? 'is-no' : ''], ['Every column: each cloth once', bad && !bad.row ? 'is-no' : '']]) + '<div class="ip-r">' + q.cloth.map(function (x, i) { return '<button type="button" class="ip-t' + (q.pick === i ? ' is-on' : '') + '" data-id="k' + i + '" data-cloth="' + i + '" aria-pressed="' + (q.pick === i) + '" aria-label="' + x.color + ' ' + x.pattern + '">' + P.svg(C.swatch(x), 54, '-29 -25 58 48') + '</button>'; }).join('') + '</div>' + P.go('Sew it!', !full));
      if (q.now.join() === q.set.join()) api.hint('Pick a cloth, then tap an empty square.');
    },
    tap: function (q, api, b) {
      var n = q.n; if (b.cloth) q.pick = Number(b.cloth); else if (b.cell) { q.now[b.cell] = q.now[b.cell] === q.pick ? -1 : q.pick; api.hint(q.now.indexOf(-1) < 0 ? 'All full! Check the rows and columns.' : 'Which cloth is missing in this row?'); }
      else {
        var bad = null; for (var k = 0; k < 2 * n && !bad; k++) { var seen = {}, l = Array.from({ length: n }, function (x, j) { return k < n ? k * n + j : j * n + k - n; }); l.forEach(function (i) { if (!bad && seen[q.now[i]] !== undefined) { bad = [seen[q.now[i]], i]; bad.row = k < n; } seen[q.now[i]] = i; }); }
        if (bad) { this.draw(q, api, bad); api.oops('These two are the same, and they share a ' + (bad.row ? 'row' : 'column') + '.'); return; } api.win('It is so cozy! I love my quilt!'); return;
      }
      api.tone(api.SOUND.pop); this.draw(q, api);
    }
  };
  return { who: who, quilt: quilt, holds: holds, orders: orders, ways: ways };
})();

function startFashion(box) {
  var GAMES = FASHION_GAMES, A = ART, C = CLOTHES, K = A.K, T = A.T, M = C.M, S = C.S, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone;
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
    ball: { day: 5, says: 'I am invited to a royal ball!', shapes: ['gown'], fabrics: ['silk'], shape: 'I need the biggest dress you have!', fabric: 'It should shine like gold!', bye: 'I feel like a star! Thank you!', show: 'Ready for the ball' },
    picnic: { day: 4, says: 'We have a picnic in the hot sun.', shapes: ['dress', 'shorts'], fabrics: ['cotton'], shape: 'Phew! That is too much for a hot day.', fabric: 'I need something light and cool.', bye: 'Perfect for my picnic!', show: 'Ready for a picnic' },
    paint: { day: 6, says: 'I will paint a big fence all day!', shapes: ['overalls'], fabrics: ['denim'], shape: 'I need a bib, for all the paint!', fabric: 'That could rip. I need strong cloth.', bye: 'Now I can paint!', show: 'Ready to paint' },
    ski: { day: 7, says: 'I will slide down a snowy hill!', shapes: ['coat'], fabrics: ['wool', 'fleece'], shape: 'Brr! I need to cover up more.', fabric: 'Brr! That is not warm enough.', bye: 'Whee! I am so warm!', show: 'Ready for the snowy hill' }
  };
  var NAMES = { coral: 'coral', yellow: 'yellow', green: 'green', teal: 'teal', blue: 'blue', purple: 'purple', white: 'white', navy: 'dark blue' };

  // ----- old things that somebody loves, about 130 wide, the middle is 0,0 -----
  var DIM = 'rgba(74,48,110,.13)', LIT = 'rgba(255,255,255,.36)', STITCH = 'stroke="#FFDF8E" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round"';
  function edge(x0, x1, y, n, h) { var o = '', w = (x1 - x0) / n; for (var i = 0; i < n; i++) o += ' Q' + (x0 + w * (i + .5)).toFixed(1) + ' ' + (y + h) + ' ' + (x0 + w * (i + 1)).toFixed(1) + ' ' + y; return o; }
  var OLD = {
    jacket: { says: 'My grandma made this jacket. Now it has a hole.', fresh: 'bag', art: function () { return p('M-22 -44 C-44 -42 -56 -14 -60 24 L-42 29 L-34 0 L-36 44 C-14 50 14 50 36 44 L34 0 L42 29 L60 24 C56 -14 44 -42 22 -44 C10 -32 -10 -32 -22 -44 Z', '#A9C5F0', S) + p('M16 -42 C24 -14 22 22 18 47 L35 43 L33 0 L42 28 L59 23 C55 -14 44 -40 24 -43 Z', DIM, '') + p('M-30 -34 C-44 -24 -50 0 -54 22 L-47 24 C-42 2 -38 -16 -26 -34 Z', LIT, '') + ln('M0 -34 V47', K, 1.8) + ln('M-35 38 C-14 44 14 44 35 38 M-57 17 L-40 22 M57 17 L40 22', '#FFF8EA', 3.4) + p('M0 -30 C-6 -14 -28 -14 -33 -30 C-33 -40 -26 -46 -20 -47 C-15 -37 -8 -32 0 -30 Z M0 -30 C6 -14 28 -14 33 -30 C33 -40 26 -46 20 -47 C15 -37 8 -32 0 -30 Z', '#FFF8EA', S) + many(3, function (i) { return c(-6, -8 + i * 17, 3.2, '#FFCF5C', M); }) + C.rose(-20, 6, .7); }, hole: [18, 16] },
    jeans: { says: 'These are my lucky jeans. The knee is torn!', fresh: 'bag', art: function () { return '<g transform="scale(.78 1.08)">' + p('M-30 -48 C-10 -45 10 -45 30 -48 C38 -14 40 20 41 46 C30 51 14 51 6 48 L0 -8 L-6 48 C-14 51 -30 51 -41 46 C-40 20 -38 -14 -30 -48 Z', '#8FA9DF', S) + p('M14 -46 C24 -16 26 20 26 50 L40 46 C39 18 37 -14 29 -47 Z M-14 -10 C-13 14 -13 34 -14 50 L-7 48 L-1 -8 Z', DIM, '') + p('M-26 -36 C-33 -10 -35 20 -36 46 L-29 48 C-28 20 -26 -8 -19 -36 Z', LIT, '') + p('M-30 -48 C-10 -45 10 -45 30 -48 L32 -37 C10 -33 -10 -33 -32 -37 Z', '#7890CF', M) + p('M0 -34 V-12 M-28 -24 C-16 -22 -14 -30 -14 -34 M28 -24 C16 -22 14 -30 14 -34', 'none', STITCH) + p('M-41 38 C-30 43 -14 43 -6 40 V49 C-14 52 -30 52 -42 47 Z M41 38 C30 43 14 43 6 40 V49 C14 52 30 52 42 47 Z', '#C9D9F8', M) + c(0, -41, 3.4, '#FFCF5C', M) + '</g>'; }, hole: [16, 16] },
    blanket: { says: 'I had this blanket as a baby. It ripped.', fresh: 'pillow', art: function () { return p('M-56 -40' + edge(-56, 56, -40, 9, -9) + ' L58 38' + edge(58, -58, 38, 9, 11) + ' Z', '#FFF8EA', S) + p('M-50 -36 C-20 -40 20 -32 50 -36 L52 34 C20 38 -20 30 -52 34 Z', '#BFE0C8', M) + p('M24 -34 C32 -10 34 14 32 36 L52 34 L50 -36 Z', DIM, '') + p('M-44 -33 C-46 -10 -46 12 -46 32 L-38 32 C-38 10 -38 -12 -36 -34 Z', LIT, '') + [[-26, -20], [26, -20], [-28, 18], [30, 18], [-6, 24]].map(function (q) { return C.rose(q[0], q[1], .52); }).join(''); }, hole: [4, 0] },
    sweater: { says: 'My favorite sweater is torn. My dad gave it to me.', fresh: 'pillow', art: function () { return p('M-20 -45 C-44 -42 -56 -12 -61 22 L-43 28 L-33 2 C-34 18 -35 32 -35 44 C-14 49 14 49 35 44 C35 32 34 18 33 2 L43 28 L61 22 C56 -12 44 -42 20 -45 C10 -36 -10 -36 -20 -45 Z', '#F9DC92', S) + p('M14 -42 C22 -14 21 20 18 47 L34 44 C34 28 34 14 33 2 L43 27 L60 21 C55 -12 44 -40 22 -44 Z', DIM, '') + p('M-28 -36 C-43 -26 -50 -2 -55 20 L-48 22 C-42 0 -37 -18 -24 -36 Z', LIT, '') + ln('M-32 -14 l5.4 6 l5.4 -6 l5.4 6 l5.4 -6 l5.4 6 l5.4 -6 l5.4 6 l5.4 -6 l5.4 6 l5.4 -6 l5.4 6', '#FFF8EA', 3) + ln('M-32 -4 h64', '#EFA79C', 2.6) + p('M-35 36 C-14 41 14 41 35 36 V45 C14 50 -14 50 -35 45 Z M-59 13 L-40 19 L-43 29 L-62 23 Z M59 13 L40 19 L43 29 L62 23 Z', '#EFA79C', M) + p('M-20 -46 C-10 -36 10 -36 20 -46 L23 -38 C12 -26 -12 -26 -23 -38 Z', '#EFA79C', S); }, hole: [2, 16] }
  };
  var FRESH = { bag: ['a bag', function (f) { return p('M-24 -14 C-26 -58 26 -58 24 -14', 'none', 'stroke="' + K + '" stroke-width="9.4"') + p('M-24 -14 C-26 -58 26 -58 24 -14', 'none', 'stroke="#FFCF5C" stroke-width="4.8"') + p('M-38 -18 C-46 0 -52 22 -50 36 C-46 50 46 50 50 36 C52 22 46 0 38 -18 Z', f, S) + p('M20 -18 C32 0 34 26 26 45 C42 44 49 42 49 35 C51 22 45 0 37 -17 Z', DIM, '') + p('M-32 -8 C-40 8 -44 22 -43 34 L-36 38 C-37 22 -33 8 -25 -8 Z', LIT, '') + p('M-42 -22 H42 V-14' + edge(42, -42, -14, 7, 8) + ' Z', '#FFF8EA', S) + C.bow(0, -17, .72, '#F9937F'); }],
    pillow: ['a pillow', function (f) { return p('M-54 -38' + edge(-54, 54, -38, 8, -10) + ' C62 -14 62 16 56 40' + edge(56, -56, 40, 8, 10) + ' C-62 16 -62 -14 -54 -38 Z', '#FFF8EA', S) + p('M-47 -32 C-20 -38 20 -38 47 -32 C52 -10 52 14 48 34 C20 40 -20 40 -48 34 C-52 14 -52 -10 -47 -32 Z', f, M) + p('M26 -36 C36 -12 36 16 28 38 L47 33 C51 14 51 -10 46 -32 Z', DIM, '') + p('M-40 -28 C-43 -10 -43 12 -40 30 L-32 32 C-35 12 -35 -10 -31 -30 Z', LIT, ''); }] };
  var OLDCOL = { jacket: '#A9C5F0', jeans: '#8FA9DF', blanket: '#BFE0C8', sweater: '#F9DC92' };
  var PATCH = { heart: ['Heart', function (k) { return at(0, -8 * k, 2 * k, p(A.heart, '#FF8F80', 'stroke="' + K + '" stroke-width="1.2"')); }], star: ['Star', function (k) { return at(0, 0, 2.2 * k, p(A.star, '#FFD25E', 'stroke="' + K + '" stroke-width="1.1" stroke-linejoin="round"')); }],
    flower: ['Flower', function (k) { return at(0, 0, k, many(6, function (i) { return c((10 * Math.cos(i * 1.047)).toFixed(1), (10 * Math.sin(i * 1.047)).toFixed(1), 7.4, '#fff', M); }) + c(0, 0, 6.6, '#FFC93F', M)); }], leaf: ['Leaf', function (k) { return at(0, 0, k, p('M-13 15 C-22 -8 -4 -20 17 -17 C21 4 8 20 -13 15 Z', '#7CC48F', M) + ln('M-16 19 L8 -8 M-5 6 L-7 -5 M-1 2 L9 3', K, 1.8)); }] };
  function hole(x, y) { return at(x, y, 1, p('M-13 -2 L-8 -10 L-2 -7 L4 -12 L8 -5 L14 0 L8 6 L4 12 L-3 8 L-10 9 Z', '#6A5A80', M) + ln('M-8 -2 l6 -3 M0 3 l7 -2', '#C9BCE0', 1.6)); }

  // ----- the studio: 640 x 262. The phone shows the middle -----
  var PX = 340, PY = 118, LINE = '#8E7799';
  function soft(s) { return s.split(K).join(LINE); } // the room has soft lines, Hoot and the customers keep the dark one
  function sprigs(x0, y0, n, m, dx, dy, a, b) { return many(n * m, function (i) { var y = i % m, x = Math.floor(i / m), X = x0 + x * dx + (y % 2) * dx / 2, Y = y0 + y * dy; return ln('M' + X + ' ' + (Y + 7) + ' q1 -5 0 -8 M' + X + ' ' + (Y + 4) + ' l-3.500 -2 M' + X + ' ' + (Y + 4) + ' l3.500 -2', b, 1.3) + c(X - 2, Y - 2, 2, a, '') + c(X + 2, Y - 2, 2, a, '') + c(X, Y - 4.600, 2, a, '') + c(X, Y - 2.500, 1.1, '#FFF3D0', ''); }); }
  var SCENE = soft(A.grad('fdw', '#F3ECFA', '#FDF6F0') + r(0, -50, 640, 312, 0, 'url(#fdw)', '') + sprigs(14, -34, 17, 7, 40, 30, '#DCCBF0', '#C5DAC4') +
    // white panels, a wooden floor and a round rug
    r(0, 166, 640, 38, 0, '#FFFCF6', '') + ln('M0 166 H640', '#D9C6E6', 3) + many(11, function (i) { return r(12 + i * 60, 173, 44, 23, 3, 'none', 'stroke="#E6D9EE" stroke-width="1.8"'); }) + r(0, 202, 640, 60, 0, '#F0DABC', '') + ln('M0 202 H640', '#D9BE98', 2) + [216, 234].map(function (y, k) { return ln('M0 ' + y + ' H640', '#E2C6A0', 1.3) + many(9, function (i) { return ln('M' + (30 + i * 76 + k * 34) + ' ' + y + ' v18', '#E2C6A0', 1.3); }); }).join('') + e(PX, 238, 164, 22, '#E3D5F3', '') + e(PX, 238, 154, 19, 'none', 'stroke="#FFFCF6" stroke-width="2.4" stroke-dasharray=".1 7" stroke-linecap="round"') +
    // a tall window with lace curtains
    r(26, 20, 108, 118, 5, '#FFFDF8') + A.grad('fds', '#CFE6F6', '#FFF6E6') + r(34, 28, 92, 102, 3, 'url(#fds)', T) + A.cloud(66, 56, 1) + A.cloud(104, 76, .7) + p('M34 116 C60 100 92 116 126 104 V130 H34 Z', '#C3DDBE', '') + ln('M80 28 V130 M34 74 H126', '#FFFDF8', 4) + [-1, 1].map(function (d) { return p('M' + (80 + d * 66) + ' 14 H' + (80 + d * 10) + ' C' + (80 + d * 12) + ' 54 ' + (80 + d * 28) + ' 84 ' + (80 + d * 50) + ' 96 C' + (80 + d * 44) + ' 118 ' + (80 + d * 44) + ' 136 ' + (80 + d * 42) + ' 152 H' + (80 + d * 68) + ' Z', '#FBE8E1', M) + ln('M' + (80 + d * 56) + ' 18 C' + (80 + d * 54) + ' 50 ' + (80 + d * 56) + ' 76 ' + (80 + d * 58) + ' 90 M' + (80 + d * 38) + ' 18 C' + (80 + d * 40) + ' 50 ' + (80 + d * 46) + ' 74 ' + (80 + d * 54) + ' 90 M' + (80 + d * 56) + ' 104 V148', '#EFCFC6', 1.6) + C.bow(80 + d * 57, 96, .62, '#CDBAF0'); }).join('') + p('M10 10 H150 V22' + edge(150, 10, 22, 7, 13) + ' Z', '#FBE8E1', M) + ln('M8 10 H152', '#DDB878', 5) + c(8, 10, 5, '#EFC766', M) + c(152, 10, 5, '#EFC766', M) +
    // the golden mirror behind the customer, with a little garland of roses
    A.shade(PX, 246, 92, 8) + p('M' + (PX - 74) + ' 218 V72 C' + (PX - 74) + ' -24 ' + (PX + 74) + ' -24 ' + (PX + 74) + ' 72 V218 Z', '#F2D694') + A.grad('fdm', '#FBFDFF', '#E1E9F8') + p('M' + (PX - 65) + ' 214 V73 C' + (PX - 65) + ' -12 ' + (PX + 65) + ' -12 ' + (PX + 65) + ' 73 V214 Z', 'url(#fdm)', T) + ln('M' + (PX - 52) + ' 96 L' + (PX - 30) + ' 50 M' + (PX - 52) + ' 122 L' + (PX - 42) + ' 102', '#fff', 5) + many(9, function (i) { var a = Math.PI * (1.12 + i * .095), x = PX + 70 * Math.cos(a), y = 72 + 70 * Math.sin(a); return A.e(x.toFixed(1), y.toFixed(1), 9, 4, i % 2 ? '#A9CDB0' : '#C3DCC4', 'stroke="#7FA98A" stroke-width="1" transform="rotate(' + (i * 17 - 68) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"'); }) + many(5, function (i) { var a = Math.PI * (1.2 + i * .15); return C.rose((PX + 70 * Math.cos(a)).toFixed(1), (72 + 70 * Math.sin(a)).toFixed(1), i === 2 ? .8 : .56); }) +
    // rail of dresses
    ln('M176 84 H254 M184 84 V224 M248 84 V224 M176 226 H192 M240 226 H256', LINE, 6) + ln('M176 84 H254 M184 84 V224 M248 84 V224 M176 226 H192 M240 226 H256', '#EBCB8C', 3.4) + [['coat', 'blue', 200], ['dress', 'purple', 216], ['dress', 'yellow', 232]].map(function (q) { return ln('M' + q[2] + ' 86 V96', LINE, 1.6) + at(q[2], 95, .58, C.garment({ shape: q[0], color: q[1], fabric: 'cotton', pattern: q[0] === 'coat' ? 'plain' : 'flowers', bare: 1 })); }).join('') + r(196, 204, 40, 20, 3, '#FFFDF8', M) + r(193, 199, 46, 8, 3, '#F2B9B0', M) + ln('M216 199 V224', '#F2B9B0', 4) + C.bow(216, 199, .5, '#F2B9B0') +
    // shelves of cloth, thread and a hat box
    [70, 112].map(function (y) { return r(492, y, 134, 6, 3, '#EBCB8C', T); }).join('') + ['#F2A79B', '#A9C5F0', '#F9DC92', '#A8D0AE', '#CDBAF0', '#8FCBCB'].map(function (f, i) { return r(497 + i * 21, 37 + i % 2 * 5, 18, 33 - i % 2 * 5, 4, f, T) + e(506 + i * 21, 38 + i % 2 * 5, 8.8, 3.6, '#FFFDF8', T) + ln('M' + (502 + i * 21) + ' 48 V66', 'rgba(255,255,255,.6)', 2); }).join('') + ['#EFA79C', '#A9C5F0', '#A8D0AE', '#F6CF7E'].map(function (f, i) { return r(499 + i * 17, 93, 12, 17, 2, f, T) + r(497 + i * 17, 89, 16, 5, 2.4, '#FFF6E4', T) + r(497 + i * 17, 107, 16, 5, 2.4, '#FFF6E4', T); }).join('') + r(574, 90, 42, 22, 5, '#FFFDF8', T) + many(4, function (i) { return ln('M' + (580 + i * 10) + ' 91 V111', '#E8DDF6', 3); }) + r(571, 84, 48, 9, 4, '#CDBAF0', T) + C.bow(595, 88, .56, '#F2A79B') +
    // a cream sewing machine on a small white table
    A.shade(556, 252, 70, 5) + ln('M502 192 C496 214 508 230 500 250 M610 192 C616 214 604 230 612 250', '#CDB28C', 6) + r(486, 184, 142, 10, 5, '#FFFCF6', M) + r(522, 194, 70, 18, 5, '#FBEFDD', T) + c(557, 203, 3, '#EFC766', T) + r(510, 175, 88, 10, 4, '#FFF6E4', M) + p('M586 176 V138 H532 V149 H518 V132 C518 122 524 117 533 117 H592 C602 117 607 123 607 132 V176 Z', '#FFF6E4', M) + C.rose(560, 127, .52) + ln('M541 127 q5 -4 9 0 M570 127 q5 -4 9 0', '#8DBE98', 2.4) + ln('M525 149 V174', '#B3A9C4', 3) + c(611, 146, 9, '#EFC766', M) + c(611, 146, 3, '#FFF6E4', T) + r(562, 104, 14, 13, 3, '#EFA79C', T) + p('M486 185 C498 174 514 172 526 174 L524 196 C512 208 500 198 486 210 Z', '#CDBAF0', M) + ln('M491 190 C500 184 510 182 520 183', '#EDE4FA', 2)) +
    // Hoot, and the round stage
    A.shade(92, 252, 50, 6) + at(92 - 80 * .98, 108, .98, A.hoot('Fashion Designer')) + soft(e(PX, 236, 84, 13, '#EBCB8C') + e(PX, 230, 84, 13, '#FFFCF6') + e(PX, 230, 68, 9, '#F6EEFB', '')) + '<g class="fd-guest"></g>';

  var kit = JOB.run(box, { job: 'Fashion Designer', place: 'The design studio', save: 'kidventure-fashion-preview', scene: SCENE, wide: [0, -26, 640, 288], phone: [160, -42, 360, 304], pay: [PX - 132, 34],
    news: function (day) { return { 2: [C.swatch({ fabric: 'silk', color: 'yellow' }), 'Shiny silk'], 3: [at(0, -13, .5, C.garment({ shape: 'pajamas', fabric: 'fleece', color: 'blue', pattern: 'stars' })), 'Pajamas'], 4: [at(0, 0, 1.1, gridArt()), 'Matching sides'], 5: [at(0, -29, .5, C.garment({ shape: 'gown', fabric: 'silk', color: 'yellow', pattern: 'plain' })), 'Ball gowns'] }[day]; } });
  function gridArt() { return many(8, function (i) { var x = i % 4, y = i >> 2; return r(-26 + x * 13, -13 + y * 13, 13, 13, 1, (x === 0 || x === 3) !== !!y ? '#FA9E88' : '#fff', M); }) + ln('M0 -18 V18', K, 3); }
  var s = kit.s, work = kit.work, guest = kit.q('.fd-guest'), clean = true, busy = false, now = 0;
  function open(list) { return keys(list).filter(function (k) { var d = list[k]; return (Array.isArray(d) ? d[d.length - 1] : d.day) <= s.day; }); }

  // ----- the day: two customers want something new, two bring a puzzle, the last one brings something old -----
  var ADD = { bow: 'a bow', rose: 'a rose', pearls: 'pearls', scarf: 'a scarf', sparkle: 'sparkles' };
  function trip(kind) {
    var q = { kind: kind, look: {} }, d = s.day; q.like = d > 1 && kind !== 'ball' && (d > 4 || any(2)) ? keys(C.COLORS)[any(7)] : ''; q.extra = d > 6 && kind !== 'ball' ? keys(ADD)[any(5)] : ''; q.print = d > 3 && kind !== 'ball' && (d > 5 || any(2)) ? keys(C.PATTERNS)[1 + any(5)] : ''; if (kind === 'ball') q.like = 'yellow';
    q.text = TRIPS[kind].says + (q.like && q.print ? ' I love ' + NAMES[q.like] + (q.extra ? ', ' : ' and ') + q.print + (q.extra ? ' and ' + ADD[q.extra] : '') + '.' : q.like ? ' I love ' + NAMES[q.like] + '.' : q.print ? ' I love ' + q.print + '.' : ''); return q;
  }
  function sewing(kind) {
    var d = s.day, q = { kind: kind }, a;
    if (kind === 'measure') { q.two = d > 4 || d > 2 && any(2) ? 2 : 0; if (d > 5 && any(d > 7 ? 3 : 2)) q.two = 3 + (d > 7 ? any(2) : 0); q.each = q.two > 3 ? 2 : q.two > 2 ? 2 + any(2) : q.two ? 2 + any(4) : 3 + any(7); q.n = q.two ? q.each * q.two : q.each; }
    if (kind === 'stitch') { q.by = d < 3 ? 1 : d < 5 ? 2 : (d < 7 ? [2, 5, 10] : d < 9 ? [3, 4, 6] : [d - 3, d - 2, d - 1])[any(3)]; q.shape = any(3); }
    if (kind === 'buttons') { q.need = d < 6 ? 4 + any(Math.min(6, 2 + d)) : 9 + any(4); q.has = 1 + any(q.need - 2); a = q.need - q.has; q.opts = shuffle([a, a + 1, a > 1 ? a - 1 : a + 2]); }
    if (kind === 'beads') { q.unit = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2], [0, 1, 2, 1], [0, 0, 1, 2], [0, 1, 1, 2], [0, 1, 2, 3]].slice(d < 6 ? 0 : 4, d < 4 ? 3 : d < 6 ? 5 : 8); q.unit = q.unit[any(q.unit.length)]; q.cols = shuffle([0, 1, 2, 3]); }
    if (kind === 'mirror') { q.size = d < 7 ? 3 : 4; a = d < 7 ? Math.min(6, 2 + Math.floor(d / 2)) : Math.min(10, d - 2); q.on = shuffle(Array.from({ length: q.size * q.size }, function (x, i) { return i; })).slice(0, a); }
    return q;
  }
  // two customers bring a puzzle, the others want something new
  function puzzle(q) { work.innerHTML = '<div class="ip"></div>'; JOB.puzzle.start(work.firstChild, GAMES[q.kind], q.game, { hint: kit.hint, save: kit.save, tone: tone, SOUND: SOUND, win: function (t, ok) { clean = ok; q.solved = 1; win(t); } }); }
  function mixed(list) { var g = shuffle(['who', 'quilt']).map(function (k) { var x = GAMES[k].make(s.day); return { kind: k, game: x, text: x.text, look: { shape: ['dress', 'shorts', 'coat', 'overalls'][any(4)], fabric: 'cotton', color: keys(C.COLORS)[any(6)], pattern: keys(C.PATTERNS)[1 + any(5)], extra: 'none' } }; }), l = [list[0], g[0]].concat(shuffle([list[1], g[1]])); return s.day > 1 ? shuffle(l) : l; }
  function begin() {
    if (s.cast.length !== 5 || s.ask.length !== 5) {
      var t = open(TRIPS), fresh = t.filter(function (k) { return TRIPS[k].day === s.day && s.day > 1; })[0], set = shuffle(t).slice(0, 2), sew = ['measure', 'stitch', 'buttons', 'beads']; if (s.day > 3) sew.push('mirror');
      if (fresh && set.indexOf(fresh) < 0) set[any(2)] = fresh; sew = shuffle(sew).slice(0, 2); if (s.day === 4 && sew.indexOf('mirror') < 0) sew[0] = 'mirror';
      var old = keys(OLD)[(s.day - 1 + any(2)) % 4];
      s.cast = shuffle(ANIMALS.names.map(function (n, i) { return i; })).slice(0, 5); s.ask = mixed(set.map(function (k, i) { var q = trip(k); q.sew = sewing(sew[i]); return q; })).concat({ kind: 'mend', old: old, text: OLD[old].says, look: { shape: 'shorts', fabric: 'cotton', color: keys(C.COLORS)[any(6)], pattern: 'plain', extra: 'none' } }); s.done = []; kit.save();
    }
    kit.top(); next();
  }
  function face(m) { guest.setAttribute('class', 'fd-guest ' + m); }
  function drawGuest(held) { guest.innerHTML = at(PX, PY, .98, C.person(s.cast[now], s.ask[now].look) + (held || '')); }
  function heldArt(q, done) { return at(60, 78, .54, (done && done.fresh ? FRESH[OLD[q.old].fresh][1](OLDCOL[q.old]) + at(0, 10, 1, PATCH[done.patch][1](1.1)) : OLD[q.old].art() + (done ? at(OLD[q.old].hole[0], OLD[q.old].hole[1], 1, PATCH[done.patch][1](.95)) : hole(OLD[q.old].hole[0], OLD[q.old].hole[1])))) + c(46, 53, 7.6, ANIMALS.fur[s.cast[s.ask.indexOf(q)]], S); }
  async function next() {
    now = s.done.length; clean = true; busy = false; kit.ready = false; kit.say(''); work.innerHTML = '<div class="fd-desk"></div>'; kit.hint('Next customer!'); var q = s.ask[now], mend = q.kind === 'mend';
    drawGuest(mend ? heldArt(q) : ''); face(mend ? 'is-sad is-in' : 'is-in'); tone(SOUND.bell); await kit.wait(500); kit.say(q.text);
    if (mend) mending(q); else if (q.game) puzzle(q); else if (q.made) sew(q); else design(q); kit.ready = true;
  }
  function desk(html, tip) { work.innerHTML = '<div class="fd-desk">' + html + '</div>'; kit.hint(tip); }
  function onTap(fn) { work.firstChild.addEventListener('click', function (ev) { var b = ev.target.closest('button,[role=button]'); if (b && !b.disabled && !busy) fn(b); }); work.firstChild.addEventListener('keydown', function (ev) { var b = ev.target.closest('[role=button]'); if (b && !busy && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); fn(b); } }); }
  function oops(t) { clean = false; tone(SOUND.oops); kit.hint(t); }
  async function win(t) {
    if (busy) return; busy = true; kit.ready = false; tone(SOUND.good); face('is-happy'); kit.say(t); kit.hint('You are a real designer!'); work.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    await kit.wait(500); kit.pay(now, kit.fee(clean)); await kit.wait(1900); if (s.done.length >= kit.PER_DAY) show(); else next();
  }

  // ----- 1. design: shape, cloth, color, pattern, extra. The customer wears it right away -----
  var STEPS = [['shape', 'Shape', 'Pick a shape.'], ['fabric', 'Cloth', 'Pick the cloth.'], ['color', 'Color', 'Pick a color.'], ['pattern', 'Pattern', 'Pick a pattern.'], ['extra', 'Extra', 'Add a finishing touch.']];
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
        var t = TRIPS[q.kind], no = t.shapes.indexOf(look.shape) < 0 ? [0, t.shape] : t.fabrics.indexOf(look.fabric) < 0 ? [1, t.fabric] : q.like && look.color !== q.like ? [2, 'It is nice! But I really love ' + NAMES[q.like] + '.'] : q.print && look.pattern !== q.print ? [3, 'So close! Can it have ' + q.print + '?'] : q.extra && look.extra !== q.extra ? [4, 'Almost! Can you add ' + ADD[q.extra] + '?'] : null;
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
      desk('<svg class="fd-rule" viewBox="-14 -6 296 92" role="img" aria-label="Cloth on a measuring tape">' + '<g class="fd-cloth">' + r(0, 4, u * 10.6, 34, 3, f, S) + ln('M6 12 H' + (u * 10.6 - 6) + ' M6 30 H' + (u * 10.6 - 6), 'rgba(255,255,255,.7)', 2) + '</g>' + r(-6, 46, u * 11.4, 34, 4, '#FFE08A', S) + many(11, function (i) { return ln('M' + i * u + ' 47 V' + (i % 5 ? 56 : 59), K, 2) + '<text x="' + i * u + '" y="73" text-anchor="middle" font-size="13" fill="' + K + '" ' + FONT + '>' + i + '</text>'; }) + many(10, function (i) { return '<g role="button" tabindex="0" data-n="' + (i + 1) + '" aria-label="Cut at ' + (i + 1) + '">' + r((i + 1) * u - u / 2, -4, u, 88, 0, 'transparent', '') + ln('M' + (i + 1) * u + ' 6 V36', 'rgba(81,65,104,.45)', 1.8).replace('/>', ' stroke-dasharray="4 4"/>') + '</g>'; }) + '</svg>', q.two ? 'Cut enough for ' + (q.two === true ? 2 : q.two) + (q.two > 2 ? ' ribbons' : ' sleeves') + '. Each one is ' + q.each + ' long.' : 'The sleeve is ' + q.n + ' long. Tap where to cut.');
      onTap(function (b) { var n = Number(b.dataset.n); if (!n) return; if (n !== q.n) { oops((n < q.n ? 'Too short! Find ' : 'Too long! Find ') + (q.two ? Array(q.two === true ? 2 : q.two).fill(q.each).join(' + ') : q.n) + ' on the tape.'); return; }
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
      var got = {}, z = q.size || 3, f = C.COLORS[a.look.color] === C.COLORS.white ? '#F2A08C' : C.COLORS[a.look.color];
      desk('<div class="fd-mirror' + (z > 3 ? ' is-four' : '') + '"><div>' + many(z * z, function (i) { return '<i style="background:' + (q.on.indexOf(i) >= 0 ? f : '#fff') + '"></i>'; }) + '</div><b></b><div>' + many(z * z, function (i) { return '<button type="button" data-c="' + i + '" aria-label="Square ' + (i + 1) + '" aria-pressed="false"></button>'; }) + '</div></div><button type="button" class="jg-btn" data-check>Check</button>', 'Make the other side match, like a mirror.');
      onTap(function (b) {
        if (b.dataset.c) { var i = b.dataset.c; got[i] = !got[i]; b.style.background = got[i] ? f : '#fff'; b.setAttribute('aria-pressed', !!got[i]); tone(SOUND.pop); return; }
        var ok = many(z * z, function (i) { return !!got[i] === q.on.indexOf(Math.floor(i / z) * z + z - 1 - i % z) >= 0 ? '1' : '0'; }).indexOf('0') < 0; if (ok) done(); else oops('Not the same yet. Fold it in your mind!');
      });
    }
  };

  // ----- 3. the last customer: mend something they love -----
  function mending(q) {
    var by = s.day < 5 ? 1 : s.day < 7 ? 2 : s.day < 9 ? 3 : s.day - 5, o = OLD[q.old], done = { patch: 'heart', fresh: false }, name = FRESH[o.fresh][0];
    desk('<div class="fd-side"><svg viewBox="-68 -58 136 116" width="170" aria-hidden="true">' + o.art() + hole(o.hole[0], o.hole[1]) + '</svg><div class="fd-kind"><button type="button" data-do="patch">Sew a patch on it</button><button type="button" data-do="fresh">Turn it into ' + name + '</button><button type="button" data-do="bin">Throw it away</button></div></div>', 'They love it. What can you do?');
    onTap(function (b) {
      if (b.dataset.do === 'bin') { b.disabled = true; oops('Oh no, they love it! Can we save it?'); return; }
      done.fresh = b.dataset.do === 'fresh'; tone(SOUND.pop); face(''); kit.say(done.fresh ? 'Wow, ' + name + '! Then I can keep it forever.' : 'A patch! Then I can still wear it.'.replace('wear', q.old === 'blanket' ? 'use' : 'wear'));
      var base = done.fresh ? FRESH[o.fresh][1](OLDCOL[q.old]) : o.art() + hole(o.hole[0], o.hole[1]);
      desk('<div class="fd-side"><svg viewBox="-68 -58 136 116" width="170" aria-hidden="true">' + base + '</svg><div class="fd-tiles is-patch">' + keys(PATCH).map(function (k) { return '<button type="button" data-p="' + k + '"><svg viewBox="-28 -28 56 56" width="56">' + PATCH[k][1](1.05) + '</svg><span>' + PATCH[k][0] + '</span></button>'; }).join('') + '</div></div>', 'Pick a patch.');
      onTap(function (x) { done.patch = x.dataset.p; tone(SOUND.pop); stitches('-62 -58 124 116', c(0, 0, 55, C.tone(OLDCOL[q.old], .12), S) + PATCH[done.patch][1](1.15), ring(s.day < 3 ? 6 : s.day < 6 ? 8 : 10, 40, 40), by, by > 1 ? 'Sew around it. Count by ' + by + 's.' : 'Sew around it. Tap the numbers in order.', function () { drawGuest(heldArt(q, done)); q.done = done; win('You saved it! Thank you so much!'); }); });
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
      put(g, 240, 172, .98); name.textContent = ANIMALS.names[s.cast[i]] + ': ' + (q.kind === 'mend' ? 'Loved and mended' : q.kind === 'who' ? 'Ready for photo day' : q.kind === 'quilt' ? 'Has the coziest quilt' : TRIPS[q.kind].show); tone([[523 + i * 66, 0, .2], [659 + i * 66, .16, .3]]); await kit.wait(1900); put(g, SX[i], 214, .6); g.classList.add('is-still'); await kit.wait(500);
    }
    tone(SOUND.day); name.textContent = 'You made all of this!'; var b = over.querySelector('[data-bow]'); b.disabled = false; b.focus({ preventScroll: true }); b.onclick = kit.endDay;
  }
  kit.start(begin);
  return { state: s, isReady: function () { return kit.ready; }, ask: function () { return s.ask[now]; }, TRIPS: TRIPS };
}
