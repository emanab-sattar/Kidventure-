// Hoot's Robot Lab: write the steps, find the bug, test a throw, then make the robot dance.
// One short day of 5 customers, then it is closed for 12 hours (jobkit.js).
function startSoftware(box) {
  var A = ART, K = A.K, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, mix = A.mix, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone, keys = Object.keys;
  var M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', S = M.replace('"2"', '"2.8"');

  // ----- Bolt the robot. The feet stand at 0,0. pose: arms [left, right] in degrees, lean, hop -----
  function bolt(o) {
    o = o || {}; var a = o.arms || [18, -18];
    function arm(d, t) { return '<g transform="rotate(' + t + ' ' + d * 25 + ' -40)">' + ln('M' + d * 25 + ' -40 V-19', K, 10) + ln('M' + d * 25 + ' -40 V-19', '#A8C6E8', 5.4) + ln('M' + (d * 25 - 4) + ' -31 h8 M' + (d * 25 - 4) + ' -25 h8', '#7FA3CE', 1.6) + c(d * 25, -14, 6.4, '#FFCF5C', M) + ln('M' + d * 25 + ' -8.6 v-3.4', K, 2) + '</g>'; }
    return '<g transform="translate(0 ' + (o.up ? -o.up : 0) + ') rotate(' + (o.lean || 0) + ' 0 -30)">' + [-11, 11].map(function (x) { return r(x - 5, -16, 10, 12, 1, '#A8C6E8', M) + p('M' + (x - 10) + ' 0 C' + (x - 10) + ' -9 ' + (x + 10) + ' -9 ' + (x + 10) + ' 0 Z', '#5FB9AE', M); }).join('') + arm(-1, a[0]) + arm(1, a[1]) +
      r(-23, -49, 46, 36, 11, '#EAF3FB', S) + p('M12 -49 C20 -49 23 -45 23 -38 V-24 C23 -17 20 -13 12 -13 Z', 'rgba(110,140,190,.2)', '') + r(-14, -41, 28, 17, 6, '#7FD6CF', M) + at(0, -36.6, .74, p(A.heart, '#FF8F7A', 'stroke="' + K + '" stroke-width="2"')) + ln('M-16 -46 h9', '#fff', 2.6) +
      r(-7, -55, 14, 8, 2, '#A8C6E8', M) + ln('M0 -100 V-110', K, 3) + A.glow('bg' + (o.id || 0), 0, -113, 13, '#FFE58F', .9) + c(0, -113, 5, '#FFCF5C', M) + [-1, 1].map(function (d) { return r(d * 33 - 5, -84, 10, 18, 4, '#FFCF5C', M); }).join('') +
      r(-31, -101, 62, 48, 18, '#EAF3FB', S) + ln('M-20 -96 h15', '#fff', 3) + r(-23, -92, 46, 30, 12, '#40566F', M) + (o.joy ? ln('M-15 -77 q4.5 -7 9 0 M6 -77 q4.5 -7 9 0', '#9FF2E4', 3.4) : o.sad ? ln('M-15 -81 l8 4 M15 -81 l-8 4', '#9FF2E4', 3.4) : [-10, 10].map(function (x) { return r(x - 4, -85, 8, 11, 4, '#9FF2E4', '') + c(x - 1.4, -82, 1.5, '#fff', ''); }).join('')) + (o.sad ? ln('M-5 -67 q5 -4 10 0', '#9FF2E4', 2.6) : ln('M-6 -70 q6 5 12 0', '#9FF2E4', 2.6)) + '</g>';
  }

  // ----- the lab: 640 x 262, the phone shows the right side -----
  function screen(x, y, w, h, art) { return r(x, y, w, h, 7, '#fff', S) + r(x + 5, y + 5, w - 10, h - 13, 4, '#40566F', M) + art + r(x + w / 2 - 6, y + h, 12, 8, 0, '#DCE5F0', M) + r(x + w / 2 - 19, y + h + 7, 38, 5, 2.4, '#fff', M); }
  function code(x, y, n, k) { return many(n, function (i) { var a = x + [0, 6, 12, 6, 0, 6][i] * k; return ln('M' + a + ' ' + (y + i * 7) + ' h' + (7 + mix(i, 8) * 8), ['#FFCF5C', '#7FD6CF', '#FF9E88', '#C9B8F5'][i % 4], 3) + ln('M' + (a + 20) + ' ' + (y + i * 7) + ' h' + (4 + mix(i, 3) * 12), '#A9BCD2', 3); }); }
  function pot(x, y, k, f) { return A.leafy(x, y, k, f); }
  var SCENE = A.grad('rbw', '#E3F6F1', '#CDEDE6') + r(0, -60, 640, 330, 0, 'url(#rbw)', '') + many(16, function (i) { return many(5, function (j) { return c(20 + i * 40 + (j % 2) * 20, -30 + j * 38, 2.2, 'rgba(255,255,255,.75)', ''); }); }) +
    // the window with hills
    r(176, 28, 108, 96, 48, '#fff', S) + '<clipPath id="rbc">' + r(183, 35, 94, 82, 41, '#000', '') + '</clipPath><g clip-path="url(#rbc)">' + r(180, 30, 100, 92, 0, '#BFE4F8', '') + A.cloud(212, 62, 1.1) + A.cloud(256, 52, .8) + p('M176 104 C204 82 232 104 284 86 V124 H176 Z', '#A9DBA6', '') + '</g>' + ln('M230 35 V117 M183 78 H277', '#fff', 4) + r(170, 120, 120, 9, 3, '#fff', S) +
    // shelf with small robots and books
    r(318, 104, 126, 8, 3, '#F0C48E', S) + at(340, 103, .3, bolt({ id: 1 })) + r(364, 84, 9, 20, 1, '#FF9E88', M) + r(373, 80, 8, 24, 1, '#FFCF5C', M) + r(381, 86, 9, 18, 1, '#8DB6F4', M) + pot(418, 97, .62, '#FF9E88') + r(310, 27, 80, 34, 8, '#FFF8E6', S) + ln('M329 37 l-7 7 l7 7 M371 37 l7 7 l-7 7 M354 35 l-8 18', '#5FB9AE', 4.4) +
    // little lights on a string
    p('M0 6 C80 34 160 -2 240 14 C320 30 400 0 480 14 C540 24 600 6 640 14', 'none', 'stroke="#8AA8A6" stroke-width="2"') + many(15, function (i) { var x = 22 + i * 43, y = [15, 20, 17, 10, 8, 12, 17, 21, 19, 14, 9, 13, 17, 17, 13][i]; return A.glow('rl' + i, x, y + 6, 13, '#FFF0A8', .9) + e(x, y + 5, 4, 5.4, ['#FFCF5C', '#FF9E88', '#8DD9CE', '#C9B8F5'][i % 4], M.replace('"2"', '"1.6"')); }) +
    r(0, 196, 640, 74, 0, '#F2D8B4', '') + r(0, 188, 640, 9, 0, '#fff', '') + ln('M0 197 H640', '#D9B78A', 2.4) + many(9, function (i) { return ln('M' + (i * 80 - 20) + ' 262 L' + (40 + i * 70) + ' 198', '#E3C398', 1.6); }) +
    e(330, 240, 116, 19, '#BFE3EE', S) + e(330, 240, 98, 14, 'none', 'stroke="#fff" stroke-width="2.6" stroke-dasharray="7 6"') +
    // Hoot's desk
    A.shade(92, 254, 74, 6) + at(92 - 80 * .92, 74, .92, A.hoot('Engineer')) + r(2, 192, 178, 14, 5, '#F0C48E', S) + r(12, 206, 158, 56, 3, '#FFF3DE', S) + r(28, 218, 56, 32, 4, '#fff', M) + r(98, 218, 56, 32, 4, '#fff', M) + c(56, 226, 2.6, '#FFCF5C', M) + c(126, 226, 2.6, '#FFCF5C', M) + screen(10, 126, 62, 52, code(20, 138, 4, .9)) + p('M142 192 v-16 h17 v16 Z', '#FF9E88', M) + p('M159 180 q8 0 6 6 q-2 4 -6 3', 'none', M) + ln('M147 170 q3 -4 0 -8 M154 170 q3 -4 0 -8', '#fff', 2.4) + r(84, 184, 46, 8, 3, '#DCE5F0', M);
  var FRONT = r(434, 206, 118, 13, 5, '#F0C48E', S) + r(442, 219, 102, 46, 2, '#FFF3DE', S) + at(493, 238, 1, p(A.star, '#FFCF5C', M)) + pot(606, 240, 1.3, '#8DB6F4');

  // ----- arrows and blocks -----
  var DIR = { u: [0, -1, 'up', '#A9DDF2', 180], d: [0, 1, 'down', '#CDB9F2', 0], l: [-1, 0, 'left', '#B5E0BE', 90], r: [1, 0, 'right', '#FFD98A', 270] };
  function arrow(k, w) { return '<svg viewBox="-14 -14 28 28" width="' + (w || 28) + '" aria-hidden="true"><g transform="rotate(' + DIR[k][4] + ')">' + p('M-4 -11 H4 V0 H10 L0 11 L-10 0 H-4 Z', '#fff', S) + '</g></svg>'; }
  var THINGS = {
    letter: ['letter', function () { return r(-14, -9, 28, 19, 3, '#fff', M) + p('M-14 -8 L0 3 L14 -8', 'none', M) + at(0, -1, .42, p(A.heart, '#F4766F', M)); }], ball: ['ball', function () { return c(0, 0, 12, '#FF9E88', M) + p('M-11 -4 C-4 2 4 2 11 -4 M-9 8 C-3 2 3 2 9 8', 'none', 'stroke="#fff" stroke-width="3"') + c(0, 0, 12, 'none', M); }],
    flower: ['flower', function () { return ln('M0 14 V0', '#5E9F70', 3.4) + many(6, function (i) { return c((7 * Math.cos(i * 1.047)).toFixed(1), (-4 + 7 * Math.sin(i * 1.047)).toFixed(1), 4.8, '#F4766F', M); }) + c(0, -4, 4.4, '#FFD25E', M); }], toy: ['teddy', function () { return c(-8, -9, 4.6, '#CE9563', M) + c(8, -9, 4.6, '#CE9563', M) + c(0, 0, 11, '#CE9563', M) + e(0, 4, 5.4, 4, '#F9E2C4', '') + c(-4, -2, 1.5, K, '') + c(4, -2, 1.5, K, '') + c(0, 2.6, 1.5, K, ''); }],
    book: ['book', function () { return p('M0 -8 C-5 -12 -12 -11 -15 -9 V9 C-12 7 -5 7 0 11 C5 7 12 7 15 9 V-9 C12 -11 5 -12 0 -8 Z', '#8DB6F4', M) + ln('M0 -8 V11', K, 2) + ln('M-11 -4 h6 M-11 1 h6 M5 -4 h6 M5 1 h6', '#fff', 2); }]
  };
  var KEY = function () { return c(-7, 0, 6, 'none', 'stroke="' + K + '" stroke-width="7"') + ln('M-1 0 H12 M7 0 V5 M12 0 V5', K, 7) + c(-7, 0, 6, 'none', 'stroke="#FFCF5C" stroke-width="3.4"') + ln('M-1 0 H12 M7 0 V5 M12 0 V5', '#FFCF5C', 3.4); };

  // ----- a floor for the robot: a real way always exists -----
  function run(map, prog) { // walks the program and tells where it went and why it stopped
    var x = map.from[0], y = map.from[1], way = [], got = !map.key, why = '', at = -1, home = false;
    prog.some(function (b, i) { for (var n = 0; n < b[1]; n++) { x += DIR[b[0]][0]; y += DIR[b[0]][1]; at = i; if (x < 0 || y < 0 || x >= map.w || y >= map.h) { why = 'edge'; return true; } way.push([x, y, i]); if (map.wet.some(function (q) { return q[0] === x && q[1] === y; })) { why = 'wet'; return true; } if (map.key && map.key[0] === x && map.key[1] === y) got = true; home = map.to[0] === x && map.to[1] === y; } });
    if (!why && home && got) why = 'ok'; else if (!why) why = home ? 'key' : 'short';
    return { way: way, why: why, at: at };
  }
  // the shortest list of blocks, found by trying straight lines first
  function solve(map) {
    var seen = {}, line = [[map.from[0], map.from[1], !map.key, [], '']], j = 0;
    while (j < line.length) { var q = line[j++]; if (q[0] === map.to[0] && q[1] === map.to[1] && q[2]) return q[3]; var id = q.slice(0, 3).join() + q[4]; if (seen[id]) continue; seen[id] = 1;
      Object.keys(DIR).forEach(function (k) { if (k === q[4]) return; var x = q[0], y = q[1], g = q[2]; for (var n = 1; n < 5; n++) { x += DIR[k][0]; y += DIR[k][1]; if (x < 0 || y < 0 || x >= map.w || y >= map.h || map.wet.some(function (a) { return a[0] === x && a[1] === y; })) break; if (map.key && map.key[0] === x && map.key[1] === y) g = true; line.push([x, y, g, q[3].concat([[k, n]]), k]); } }); }
    return null;
  }
  function floor(d, turns) {
    for (var t = 0; t < 4000; t++) {
      var w = d < 3 ? 4 : d < 8 ? 5 : d < 13 ? 6 : 7, h = d < 2 ? 3 : d < 9 ? 4 : d < 15 ? 5 : 6, cells = shuffle(Array.from({ length: w * h }, function (x, i) { return [i % w, Math.floor(i / w)]; })), m = { w: w, h: h, from: cells[0], to: cells[1], wet: cells.slice(3, 5 + (d < 6 ? Math.min(3, d) : d < 9 ? 4 : d < 13 ? 6 : 8 + Math.min(4, Math.floor((d - 13) / 2)))), key: d > 6 || d > 2 && any(2) ? cells[2] : null }, a = solve(m);
      if (a && a.length >= turns[0] && a.length <= turns[1]) { m.best = a; return m; }
    }
    if (turns[0] > 2) return floor(d, [turns[0] - 1, turns[1] - 1]);
    return { w: 4, h: 3, from: [0, 2], to: [2, 0], wet: [[0, 0]], key: null, best: [['r', 2], ['u', 2]] };
  }
  function loose(prog) { return prog.reduce(function (o, b) { for (var i = 0; i < b[1]; i++) o.push([b[0], 1]); return o; }, []); }

  // ----- the throw: Bolt stands left, the ball flies in a real curve. Power 1 to 5, height low, middle or high -----
  var X0 = 74, Y0 = 146, RIM = 170, HIGH = { low: ['Low', 30], mid: ['Middle', 45], high: ['High', 65] };
  function fly(q, power, high) { // every point of the way, and how it ends
    var a = HIGH[high][1] * Math.PI / 180, v = Math.sqrt(82 + power * (q.steps > 5 ? 32 : 50)), vx = v * Math.cos(a), vy = v * Math.sin(a), way = [], t = 0, x, y;
    for (;;) { t += .35; x = X0 + vx * t; y = Y0 - vy * t + t * t / 2; if (q.wall && x > q.wall[0] - 15 && x < q.wall[0] + 15 && y > q.wall[1] - 8) return { way: way, end: 'wall' }; way.push([x, y]); if (y >= RIM && t * 1 > vy) { var off = x - q.at; return { way: way, end: Math.abs(off) <= 20 ? 'ok' : off < 0 ? 'short' : 'far' }; } }
  }
  function throwing(d) {
    for (;;) {
      var high = d < 2 ? 'mid' : d < 3 || d > 7 ? keys(HIGH)[any(3)] : 'high', steps = d < 6 ? 5 : 8, power = 1 + any(steps), q = { kind: 'throw', at: 0, heights: d > 1, steps: steps }, w = fly(q, power, high).way; q.at = Math.round(w[w.length - 1][0]);
      if (q.at < 170 || q.at > 408) continue;
      if (d > 2 && high !== 'low') { q.wall = [Math.round(X0 + (q.at - X0) * .48), 0]; q.wall[1] = Math.round(Math.min.apply(0, w.map(function (a) { return a[1]; })) + (d > 7 && high === 'mid' ? 16 : 24)); }
      if (fly(q, power, high).end === 'ok') return q;
    }
  }
  function day(d) {
    var list = shuffle(Object.keys(THINGS)), turns = d < 2 ? [2, 2] : d < 4 ? [2, 3] : d < 6 ? [3, 4] : d < 9 ? [4, 5] : [Math.min(9, 5 + Math.floor((d - 9) / 2)), Math.min(10, 6 + Math.floor((d - 9) / 2))];
    function walk(i) { var q = { kind: 'walk', map: floor(d, turns), thing: list[i], loops: d > 1 }; q.max = q.loops ? q.map.best.length : 0; q.text = q.map.key ? 'My ' + THINGS[q.thing][0] + ' is locked up! Get the key first.' : ['Can your robot fetch my ', 'Oh no, I lost my ', 'Please find my '][i % 3] + THINGS[q.thing][0] + (i % 3 ? '!' : '?'); q.bye = 'My ' + THINGS[q.thing][0] + '! Thank you, Bolt!'; return q; }
    function bug(i) { var q = { kind: 'bug', map: floor(d, turns), thing: list[i] }, ok = d > 1 ? q.map.best.map(function (b) { return b.slice(); }) : loose(q.map.best), k; for (var t = 0; t < 99; t++) { q.prog = ok.map(function (b) { return b.slice(); }); q.bugs = d < 6 ? 1 : d < 11 ? 2 : 3; shuffle(ok.map(function (b, n) { return n; })).slice(0, q.bugs).forEach(function (at) { k = shuffle(Object.keys(DIR).filter(function (x) { return x !== ok[at][0]; }))[0]; q.prog[at][0] = k; }); if (run(q.map, q.prog).why !== 'ok') break; } q.text = q.bugs > 1 ? 'My robot goes the wrong way. Can you find the ' + q.bugs + ' bugs?' : 'My robot goes the wrong way. Can you find the bug?'; q.bye = 'You fixed it! You are so clever!'; return q; }
    var so = throwing(d); so.text = so.wall ? 'A wall is in the way! Can Bolt throw my ball over it?' : 'Can Bolt throw my ball into the basket?'; so.bye = 'Right in the basket! Hooray!';
    return shuffle([walk(0), walk(1), bug(2), so]).concat({ kind: 'dance', text: 'It is party time! Can you teach Bolt to dance?', bye: 'What a dance! Let us have a party!' });
  }

  var CELL = 52;
  function drawFloor(m, q) {
    var w = m.w * CELL, h = m.h * CELL, C = function (a) { return [a[0] * CELL + CELL / 2, a[1] * CELL + CELL / 2]; };
    return '<svg class="rb-grid" viewBox="-4 -4 ' + (w + 8) + ' ' + (h + 8) + '" role="img" aria-label="A floor of ' + m.w + ' by ' + m.h + ' squares">' + r(0, 0, w, h, 10, '#F7E6C8', S) + many(m.w * m.h, function (i) { var x = i % m.w, y = Math.floor(i / m.w); return (x + y) % 2 ? r(x * CELL + 2, y * CELL + 2, CELL - 4, CELL - 4, 6, '#FDF4E1', '') : ''; }) +
      m.wet.map(function (a) { a = C(a); return p('M' + (a[0] - 19) + ' ' + (a[1] + 3) + ' C' + (a[0] - 22) + ' ' + (a[1] - 12) + ' ' + (a[0] - 6) + ' ' + (a[1] - 18) + ' ' + (a[0] + 5) + ' ' + (a[1] - 14) + ' C' + (a[0] + 20) + ' ' + (a[1] - 14) + ' ' + (a[0] + 24) + ' ' + (a[1] + 4) + ' ' + (a[0] + 14) + ' ' + (a[1] + 11) + ' C' + (a[0] + 2) + ' ' + (a[1] + 20) + ' ' + (a[0] - 16) + ' ' + (a[1] + 16) + ' ' + (a[0] - 19) + ' ' + (a[1] + 3) + ' Z', '#8CCBF0', M) + ln('M' + (a[0] - 10) + ' ' + (a[1] - 4) + ' q4 -5 10 -5', '#fff', 3); }).join('') +
      (m.key ? '<g class="rb-key">' + at(C(m.key)[0], C(m.key)[1], 1.2, KEY()) + '</g>' : '') + '<g class="rb-goal">' + c(C(m.to)[0], C(m.to)[1], 21, '#FFF', 'stroke="#FFCF5C" stroke-width="4"') + at(C(m.to)[0], C(m.to)[1], 1.05, THINGS[q.thing][1]()) + '</g><g class="rb-bot" style="transform:translate(' + C(m.from)[0] + 'px,' + (C(m.from)[1] + 21) + 'px)">' + at(0, 0, .39, bolt({ id: 7 })) + '</g></svg>';
  }
  // the robot does the program, one step at a time
  async function go(q, prog, api) {
    var m = q.map, out = run(m, prog), g = api.work.querySelector('.rb-bot'), mine = api.mine(), C = function (x, y) { return 'translate(' + (x * CELL + CELL / 2) + 'px,' + (y * CELL + CELL / 2 + 21) + 'px)'; };
    function lamp(i) { api.work.querySelectorAll('.rb-code button').forEach(function (b, k) { b.classList.toggle('is-now', k === i); }); }
    g.innerHTML = at(0, 0, .39, bolt({ id: 7 }));
    for (var i = 0; i < out.way.length; i++) { var a = out.way[i]; lamp(a[2]); g.style.transform = C(a[0], a[1]); tone([[440 + i * 40, 0, .1]]); await api.kit.wait(430); if (!mine()) return; if (m.key && a[0] === m.key[0] && a[1] === m.key[1]) { api.work.querySelector('.rb-key').style.opacity = 0; tone(SOUND.pop); } }
    if (out.why === 'edge') { lamp(out.at); var b = prog[out.at][0], z = out.way.length ? out.way[out.way.length - 1] : m.from; g.style.transform = C(z[0] + DIR[b][0] * .3, z[1] + DIR[b][1] * .3); await api.kit.wait(380); }
    if (out.why === 'ok') { g.innerHTML = at(0, 0, .39, bolt({ id: 7, joy: 1, arms: [140, -140] })); await api.kit.wait(300); return out; }
    g.innerHTML = at(0, 0, .39, bolt({ id: 7, sad: 1 })); (api.first ? function (t) { api.first = false; tone(SOUND.oops); api.kit.hint(t); } : api.oops)({ edge: 'Bonk! Bolt walked off the floor.', wet: 'Splash! Robots do not like water.', key: 'It is still locked. Get the key first!', short: 'Bolt stopped too early. What is missing?' }[out.why]); await api.kit.wait(1500);
    if (!mine()) return; lamp(-1); g.style.transform = C(m.from[0], m.from[1]); g.innerHTML = at(0, 0, .39, bolt({ id: 7 })); var key = api.work.querySelector('.rb-key'); if (key) key.style.opacity = 1; await api.kit.wait(420); return out;
  }
  function blocks(prog, max, say) { return prog.map(function (b, i) { return '<button type="button" data-i="' + i + '" style="--f:' + DIR[b[0]][3] + '" aria-label="' + say + ' ' + (i + 1) + ', ' + DIR[b[0]][2] + (b[1] > 1 ? ', ' + b[1] + ' times' : '') + '">' + arrow(b[0], 27) + (b[1] > 1 ? '<b>×' + b[1] + '</b>' : '') + '</button>'; }).join('') + many(Math.max(0, max - prog.length), function () { return '<i></i>'; }); }

  // ----- the dance -----
  var MOVES = { up: ['Hands up', { arms: [150, -150] }], left: ['Lean left', { lean: -14, arms: [70, -20] }], right: ['Lean right', { lean: 14, arms: [20, -70] }], jump: ['Jump', { up: 16, arms: [110, -110] }], wave: ['Wave', { arms: [18, -140] }], spin: ['Star', { arms: [90, -90], lean: 6, up: 5 }] };
  function pose(k, id) { return bolt(Object.assign({ joy: 1, id: id }, k ? MOVES[k][1] : {})); }
  function beat(i) { tone([[[523, 587, 659, 784, 880, 1047][i % 6], 0, .22], [131, 0, .16, 'sine'], [[659, 784, 880, 1047, 1175, 1319][i % 6], .18, .18]]); }

  // the rules, always on top of the desk: 1, 2, 3 and what you want to happen. The step to do now glows
  function how(list) { return '<ol class="rb-how">' + list.map(function (x, i) { return '<li' + (i === list.length - 1 ? ' class="is-goal"' : '') + '><b>' + (i === list.length - 1 ? '<svg viewBox="-10 -10 20 20" width="19" aria-hidden="true">' + p(A.star, '#FFCF5C', M) + '</svg>' : i + 1) + '</b>' + x[0] + '</li>'; }).join('') + '</ol>'; }
  function glow(api, n) { api.work.querySelectorAll('.rb-how li').forEach(function (x, i) { x.classList.toggle('is-now', i === n); }); }

  var PLAY = {
    walk: function (q, api) {
      api.first = false; var prog = q.prog || [], most = q.loops ? q.max : 10, tip = q.map.key ? 'Take Bolt to the key first, then to the ' + THINGS[q.thing][0] + '. Stay out of the water!' : 'Take Bolt to the ' + THINGS[q.thing][0] + '. Stay out of the water!';
      api.desk(how([['Tap the arrows']].concat(q.loops ? [['Tap an arrow again to repeat it']] : [], [['Press Go']], q.map.key ? [['Get the key, then the ' + THINGS[q.thing][0]]] : [['Bolt gets the ' + THINGS[q.thing][0]]])) + '<div class="dk-side">' + drawFloor(q.map, q) + '<div><p class="rb-left"></p><div class="rb-code" aria-label="Your code"></div><div class="rb-pad">' + ['l', 'u', 'd', 'r'].map(function (k) { return '<button type="button" data-k="' + k + '" style="--f:' + DIR[k][3] + '" aria-label="' + DIR[k][2] + '">' + arrow(k, 32) + '</button>'; }).join('') + '</div><div class="dk-line"><button type="button" class="jg-btn is-plain" data-undo>Undo</button><button type="button" class="jg-btn" data-go>Go!</button></div></div></div>', tip);
      function draw() { q.prog = prog; api.kit.save(); api.work.querySelector('.rb-code').innerHTML = blocks(prog, q.loops ? most : prog.length < 5 ? 5 : 10, 'Block'); api.work.querySelectorAll('[data-k]').forEach(function (b) { b.disabled = prog.length >= most; }); api.work.querySelector('[data-undo]').disabled = api.work.querySelector('[data-go]').disabled = !prog.length; api.work.querySelector('.rb-left').textContent = q.loops ? (prog.length < most ? 'You can use ' + (most - prog.length) + ' more ' + (most - prog.length > 1 ? 'arrows.' : 'arrow.') : 'Tap an arrow to repeat it.') : 'Bolt does these in order:'; glow(api, !prog.length || q.loops && prog.length < most ? 0 : !q.loops ? 1 : prog.some(function (b) { return b[1] > 1; }) || q.map.best.every(function (b) { return b[1] < 2; }) ? 2 : 1); }
      draw();
      api.onTap(async function (b) {
        if (b.dataset.k) { prog.push([b.dataset.k, 1]); tone(SOUND.pop); draw(); return; }
        if (b.dataset.i) { if (!q.loops) { api.kit.hint('Use Undo to take the last arrow away.'); return; } var x = prog[Number(b.dataset.i)]; x[1] = x[1] % 4 + 1; tone(SOUND.pop); draw(); api.kit.hint(x[1] > 1 ? 'This arrow runs ' + x[1] + ' times. That is called a loop!' : tip); return; }
        if ('undo' in b.dataset) { prog.pop(); tone(SOUND.pop); draw(); return; }
        api.busy(true); var out = await go(q, prog, api); if (!out) return; api.busy(false); if (out.why === 'ok') api.win(q.bye);
      });
    },
    bug: function (q, api) {
      var prog = q.prog, ran = false; api.first = true;
      api.desk(how([['Press Go'], [q.bugs > 1 ? 'Turn the ' + q.bugs + ' wrong arrows' : 'Turn the wrong arrow'], ['Press Go again'], [(q.map.key ? 'Get the key, then the ' : 'Bolt gets the ') + THINGS[q.thing][0]]]) + '<div class="dk-side">' + drawFloor(q.map, q) + '<div><p>' + (q.bugs > 1 ? q.bugs + ' arrows are wrong. Tap them to turn them.' : 'One arrow is wrong. Tap it to turn it.') + '</p><div class="rb-code" aria-label="The code with a bug"></div><button type="button" class="jg-btn" data-go>Go!</button></div></div>', (q.map.key ? 'Bolt must get the key, then the ' : 'Bolt must reach the ') + THINGS[q.thing][0] + '. Press Go and watch.');
      function draw() { api.kit.save(); api.work.querySelector('.rb-code').innerHTML = blocks(prog, prog.length, 'Block'); }
      draw(); glow(api, 0);
      api.onTap(async function (b) {
        if (b.dataset.i) { var x = prog[Number(b.dataset.i)], o = ['u', 'r', 'd', 'l']; x[0] = o[(o.indexOf(x[0]) + 1) % 4]; tone(SOUND.pop); draw(); api.kit.hint('Each tap turns the arrow. Then press Go!'); glow(api, 2); return; }
        api.busy(true); var out = await go(q, prog, api); if (!out) return; api.busy(false); if (out.why === 'ok') api.win(q.bye); else { glow(api, 1); if (!ran) { ran = true; api.kit.hint('Where did Bolt go wrong? Turn that arrow.'); } }
      });
      // looking at the bug the first time is not a mistake
    },
    throw: function (q, api) {
      var power = q.power || 0, high = q.heights ? q.high || '' : 'mid', tries = 0, last = [];
      function ballArt(x, y) { return at(x, y, .82, THINGS.ball[1]()); }
      function scene() {
        return p('M2 14 Q2 2 14 2 H426 Q438 2 438 14 V186 H2 Z', '#DDF1F6', '') + A.cloud(120, 34, 1.5) + A.cloud(330, 26, 1.3) + p('M2 186 H438 V198 Q438 212 424 212 H16 Q2 212 2 198 Z', '#B9DFB4', '') + r(2, 2, 436, 210, 14, 'none', S) + last.map(function (a, i) { return i % 3 ? '' : c(a[0].toFixed(1), a[1].toFixed(1), 2.6, '#8FB3C9', ''); }).join('') +
          (q.wall ? r(q.wall[0] - 10, q.wall[1], 20, 187 - q.wall[1], 3, '#F2A184', S) + many(Math.floor((184 - q.wall[1]) / 13), function (i) { var y = q.wall[1] + 13 * (i + 1); return ln('M' + (q.wall[0] - 9) + ' ' + y + ' H' + (q.wall[0] + 9) + ' M' + (q.wall[0] + (i % 2 ? 4 : -3)) + ' ' + y + ' v-12', '#C77660', 1.8); }) : '') +
          at(40, 190, .72, bolt({ id: 11, arms: [18, -128] })) + '<g class="rb-ball">' + ballArt(X0, Y0) + '</g>' + p('M' + (q.at - 25) + ' ' + RIM + ' H' + (q.at + 25) + ' L' + (q.at + 19) + ' 194 H' + (q.at - 19) + ' Z', '#F0C48E', S) + ln('M' + (q.at - 21) + ' 179 H' + (q.at + 21) + ' M' + (q.at - 8) + ' 171 l2 22 M' + (q.at + 8) + ' 171 l-2 22', '#C98F4A', 2) + r(q.at - 29, RIM - 5, 58, 8, 4, '#FFD98A', S) + p('M' + (q.at - 7) + ' ' + (RIM - 36) + ' h14 v12 h8 l-15 14 l-15 -14 h8 Z', '#F4766F', M);
      }
      api.desk(how([['Pick the power']].concat(q.heights ? [['Pick low or high']] : [], [['Press Throw'], ['Ball in the basket']])) + '<div class="dk-side"><svg class="rb-field" viewBox="0 0 440 214" role="img" aria-label="Bolt, a ball and a basket' + (q.wall ? ', with a wall between them' : '') + '"></svg><div><div class="rb-set"><b>Power</b><div class="rb-pow' + (q.steps > 5 ? ' is-eight' : '') + '">' + [1, 2, 3, 4, 5, 6, 7, 8].slice(0, q.steps || 5).map(function (n) { return '<button type="button" data-p="' + n + '" aria-label="Power ' + n + '">' + n + '</button>'; }).join('') + '</div></div>' + (q.heights ? '<div class="rb-set"><b>Height</b><div class="rb-pow">' + keys(HIGH).map(function (k) { return '<button type="button" class="is-wide" data-h="' + k + '"><svg viewBox="-13 -13 26 26" width="26" aria-hidden="true"><g transform="rotate(' + -HIGH[k][1] + ')">' + ln('M-10 0 H8 M2 -6 L9 0 L2 6', K, 3.6) + '</g></svg>' + HIGH[k][0] + '</button>'; }).join('') + '</div></div>' : '') + '<button type="button" class="jg-btn" data-go>Throw!</button></div></div>', 'Help Bolt throw the ball into the basket.');
      function draw() { api.work.querySelector('.rb-field').innerHTML = scene(); api.work.querySelectorAll('[data-p]').forEach(function (b) { var n = Number(b.dataset.p); b.classList.toggle('is-on', n <= power); b.setAttribute('aria-pressed', n === power); }); api.work.querySelectorAll('[data-h]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.h === high); b.setAttribute('aria-pressed', b.dataset.h === high); }); api.work.querySelector('[data-go]').disabled = !power || !high; step(!power ? 0 : !high ? 1 : q.heights ? 2 : 1); }
      function step(n) { glow(api, n); }
      draw();
      api.onTap(async function (b) {
        if (b.dataset.p) { power = q.power = Number(b.dataset.p); tone([[262 + power * 60, 0, .14]]); draw(); return; } if (b.dataset.h) { high = q.high = b.dataset.h; tone(SOUND.pop); draw(); return; }
        var out = fly(q, power, high), g = api.work.querySelector('.rb-ball'), mine = api.mine(); api.busy(true); tries++; api.kit.hint('Watch the ball!'); tone([[330, 0, .3, 'sine'], [660, .12, .3, 'sine']]);
        for (var i = 0; i < out.way.length; i++) { g.innerHTML = ballArt(out.way[i][0].toFixed(1), out.way[i][1].toFixed(1)); await api.kit.wait(22); if (!mine()) return; }
        last = out.way; if (out.end === 'ok') { draw(); api.work.querySelector('.rb-ball').innerHTML = ''; api.busy(false); api.win(q.bye); return; }
        var z = out.way[out.way.length - 1] || [X0, Y0]; g.innerHTML = ballArt(z[0].toFixed(1), 178); var say = { short: 'Too short! Use more power.', far: 'Too far! Use less power.', wall: high === 'high' ? 'Bump! Try a different power.' : 'Bump! Throw it higher.' }[out.end];
        // engineers test and fix, so the first two tests are free
        if (tries > 2) api.oops(say); else { tone(SOUND.oops); api.kit.hint(say); } await api.kit.wait(1100); if (!mine()) return; api.busy(false); draw();
      });
    },
    dance: function (q, api) {
      var seq = q.seq || [], N = 6;
      api.desk(how([['Pick 6 moves'], ['Press Play'], ['Everyone dances it tonight']]) + '<div class="rb-moves" aria-label="The dance"></div><div class="dk-tiles">' + Object.keys(MOVES).map(function (k) { return '<button type="button" class="rb-try" data-m="' + k + '"><svg viewBox="-60 -138 120 146" width="50" aria-hidden="true">' + pose(k, 20) + '</svg><span>' + MOVES[k][0] + '</span></button>'; }).join('') + '</div><button type="button" class="jg-btn" data-go>Play the dance!</button>', 'Pick 6 moves. Every dance is a good dance!');
      function draw() { q.seq = seq; api.kit.save(); api.work.querySelector('.rb-moves').innerHTML = many(N, function (i) { return '<button type="button" data-x="' + i + '" class="' + (seq[i] ? 'is-full' : '') + '" ' + (seq[i] ? '' : 'disabled ') + 'aria-label="' + (seq[i] ? 'Move ' + (i + 1) + ', ' + MOVES[seq[i]][0] + '. Tap to remove' : 'Empty move ' + (i + 1)) + '">' + (seq[i] ? '<svg viewBox="-60 -138 120 146" width="40" aria-hidden="true">' + pose(seq[i], 21) + '</svg>' : i + 1) + '</button>'; }); api.work.querySelector('[data-go]').disabled = seq.length < N; glow(api, seq.length < N ? 0 : 1); }
      draw();
      api.onTap(async function (b) {
        if (b.dataset.m) { if (seq.length < N) { seq.push(b.dataset.m); beat(seq.length - 1); api.thing(at(330, 244, 1.06, pose(b.dataset.m, 3))); draw(); } else api.kit.hint('Six moves! Now press play.'); return; }
        if (b.dataset.x) { seq.splice(Number(b.dataset.x), 1); tone(SOUND.pop); draw(); return; }
        api.busy(true); var mine = api.mine(); for (var i = 0; i < N * 2; i++) { api.thing(at(330, 244, 1.06, pose(seq[i % N], 3))); api.work.querySelectorAll('[data-x]').forEach(function (x, k) { x.classList.toggle('is-now', k === i % N); }); beat(i % N); await api.kit.wait(420); if (!mine()) return; }
        api.busy(false); api.win(q.bye);
      });
    }
  };

  // ----- the evening: a robot party, and everyone does the dance that the child wrote -----
  async function party(api) {
    var over = api.kit.q('.jg-over'), seq = api.s.ask[4].seq || ['up', 'jump', 'wave', 'left', 'right', 'spin'], spots = [[70, 182, .62], [152, 148, .52], [474, 152, .54], [568, 180, .62], [236, 126, .44]];
    over.innerHTML = '<div class="jk-card dk-show" role="dialog" aria-label="The robot party"><h3>The robot party</h3><svg viewBox="0 0 640 300" aria-hidden="true">' + A.grad('rpn', '#8E9BE0', '#F6C9A8') + r(0, 0, 640, 300, 0, 'url(#rpn)', '') + many(26, function (i) { return at(mix(i, 1) * 640, 24 + mix(i, 2) * 100, .32 + mix(i, 3) * .3, p(A.star, '#FFF6D6', '')); }) + p('M150 300 L300 40 H340 L490 300 Z', 'rgba(255,246,200,.35)', '') + p('M0 228 C160 212 480 212 640 228 V300 H0 Z', '#F0D3A6', '') + ln('M0 228 C160 212 480 212 640 228', '#CFA873', 3) + e(320, 262, 116, 21, '#FFF3DE', S) + e(320, 262, 96, 15, 'none', 'stroke="#6FCFC4" stroke-width="3.4" stroke-dasharray="9 8"') +
      p('M0 14 C110 58 210 58 320 20 C430 58 530 58 640 14', 'none', 'stroke="' + K + '" stroke-width="2.4"') + '<g>' + many(14, function (i) { var x = 24 + i * 45.5, z = x < 320 ? x / 320 : (x - 320) / 320, y = 16 + Math.sin(z * Math.PI) * 31; return '<g class="rb-light">' + A.glow('rp' + i, x, y + 9, 24, ['#FFF0A8', '#FFC2B4', '#B7F2E8', '#E0D2FF'][i % 4], 1) + e(x, y + 8, 6, 8, ['#FFCF5C', '#FF9E88', '#8DD9CE', '#C9B8F5'][i % 4], M) + '</g>'; }) + '</g>' +
      [spots[4], spots[1], spots[2], spots[0], spots[3]].map(function (q, i) { return at(q[0] + (i ? 0 : 0), q[1] + 48, q[2] * 1.4, '<g class="rb-hop is-happy" style="animation-delay:' + -i * .21 + 's">' + ANIMALS.draw(api.s.cast[i]) + '</g>'); }).join('') + p('M0 268 C40 244 74 276 120 262 C160 250 190 284 214 300 H0 Z M640 268 C600 244 566 276 520 262 C480 250 450 284 426 300 H640 Z', '#8FCFA4', S) + '<g class="rb-star"></g></svg><p class="dk-name" aria-live="polite">Everyone does your dance!</p><button type="button" class="jk-go" data-night disabled>Good night!</button></div>';
    over.hidden = false; over.onclick = null; tone(SOUND.day); var g = over.querySelector('.rb-star'), b = over.querySelector('[data-night]'), i = 0;
    (function step() { if (!g.isConnected) return; g.innerHTML = at(320, 264, 1.36, pose(seq[i % seq.length], 9)); if (i < 24) { beat(i % 6); i++; setTimeout(step, 420); } if (i === 7) { b.disabled = false; b.focus({ preventScroll: true }); } })();
    b.onclick = api.kit.endDay;
  }

  var api = deskGame(box, { job: 'Engineer', name: 'software', place: 'The robot lab', save: 'kidventure-software-preview', scene: SCENE, front: FRONT, wide: [0, -30, 640, 292], phone: [236, -46, 360, 308], pay: [456, 84], say: [398, 8, 214], guest: [493, 158, .8], praise: 'What a great engineer you are!', day: day, play: PLAY, show: party,
    look: function (q) { return A.shade(330, 246, 40, 5) + at(330, 244, 1.06, bolt({ id: 3 })); },
    news: function (d) { return { 2: [p('M-16 -4 C-16 -20 16 -20 16 -4', 'none', 'stroke="' + K + '" stroke-width="9" stroke-linecap="round"') + p('M-16 -4 C-16 -20 16 -20 16 -4', 'none', 'stroke="#FFCF5C" stroke-width="4.6" stroke-linecap="round"') + p('M8 -6 H25 L16 7 Z', '#FFCF5C', M) + '<text y="24" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="' + K + '">×3</text>', 'Loops'], 3: [at(0, 0, 1.7, KEY()), 'Keys'], 4: [at(0, 24, .5, bolt({ id: 30, joy: 1 })), 'Trickier floors'] }[d]; } });
  api.start();
  return { state: api.s, isReady: function () { return api.kit.ready && !api.busy(); }, ask: api.ask, solve: solve, loose: loose };
}
