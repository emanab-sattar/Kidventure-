// Hoot's Music Room: copy a tune, fill the beats, find the right sound for a mood, hear high and low, then write a song for the concert.
// Everything you hear can also be seen, so it works without sound. One short day of 5 customers, then closed for 12 hours (jobkit.js).
function startMusician(box) {
  var A = ART, K = A.K, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, mix = A.mix, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone, keys = Object.keys;
  var M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', S = M.replace('"2"', '"2.8"');
  function rose(x, y, k, f) { f = f || '#F4766F'; return at(x, y, k, p('M0 -8 C6 -9 9 -4 8 0 C9 5 4 9 0 8 C-5 9 -9 5 -8 0 C-9 -5 -5 -9 0 -8 Z', f, 'stroke="#A8434C" stroke-width="1.6"') + p('M-4 -1 C-4 -5 3 -5 4 -1 C5 3 -1 4 -2 1 M-7 2 C-4 7 3 7 6 3', 'none', 'stroke="#A8434C" stroke-width="1.5" stroke-linecap="round"')); }
  function leaf(x, y, a) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + p('M0 0 C-5 -5 -4 -12 0 -15 C4 -12 5 -5 0 0 Z', '#7CC48F', 'stroke="#3F8860" stroke-width="1.5"') + '</g>'; }

  // ----- the instruments, about 90 tall, the middle is 0,0 -----
  var INS = {
    box: ['Music box', function () { return r(-30, 6, 60, 30, 4, '#8DB6F4', S) + r(-30, 13, 60, 6, 0, '#FFCF5C', M) + rose(0, 27, .8) + leaf(-12, 31, -60) + leaf(12, 31, 60) + p('M-30 6 L-24 -26 H24 L30 6 Z', '#CFE0FB', S) + p('M-24 0 L-19 -20 H19 L24 0 Z', '#fff', M) + ln('M0 6 V-2', K, 2.4) + p('M-9 2 L0 -9 L9 2 Z', '#FF9E88', M) + c(0, -13, 4.4, '#F6D2B8', M) + ln('M-3 -8 L-9 -17 M3 -8 L9 -17', K, 2.2); }],
    harp: ['Harp', function () { return many(6, function (i) { return ln('M' + (-15 + i * 7.4) + ' ' + (-26 - Math.sin(i / 1.9) * 7).toFixed(1) + ' V' + (30 - i * 8), '#B9ABD6', 1.8); }) + p('M-24 36 C-28 6 -28 -18 -24 -36', 'none', 'stroke="' + K + '" stroke-width="10" stroke-linecap="round"') + p('M-24 -34 C-8 -46 8 -22 28 -32', 'none', 'stroke="' + K + '" stroke-width="10" stroke-linecap="round"') + p('M28 -32 C28 0 8 24 -22 38', 'none', 'stroke="' + K + '" stroke-width="12" stroke-linecap="round"') + p('M-24 36 C-28 6 -28 -18 -24 -36', 'none', 'stroke="#FFD25E" stroke-width="5" stroke-linecap="round"') + p('M-24 -34 C-8 -46 8 -22 28 -32', 'none', 'stroke="#FFD25E" stroke-width="5" stroke-linecap="round"') + p('M28 -32 C28 0 8 24 -22 38', 'none', 'stroke="#F2B53A" stroke-width="7" stroke-linecap="round"') + r(-32, 37, 24, 6, 2, '#F2B53A', S) + rose(-24, -38, .8); }],
    flute: ['Flute', function () { return '<g transform="rotate(-32)">' + r(-42, -6, 84, 12, 5, '#DDE6F4', S) + r(-42, -6, 13, 12, 4, '#FFCF5C', M) + ln('M-24 -2.4 H36', '#fff', 2.4) + [-20, -4, 7, 18, 29].map(function (x, i) { return c(x, 0, i ? 3.4 : 3, i ? '#FFCF5C' : K, M); }).join('') + '</g>'; }],
    drum: ['Drum', function () { return ln('M-34 -34 L-8 -10 M34 -34 L8 -10', K, 7) + ln('M-34 -34 L-8 -10 M34 -34 L8 -10', '#F0C48E', 3.4) + p('M-30 -6 H30 V26 C30 40 -30 40 -30 26 Z', '#FF8F7A', S) + p('M-28 2 L-14 34 L0 6 L14 34 L28 2', 'none', 'stroke="#FFF4DE" stroke-width="3" stroke-linejoin="round"') + p('M-30 24 C-30 38 30 38 30 24 V30 C30 43 -30 43 -30 30 Z', '#FFCF5C', M) + e(0, -6, 30, 10, '#FFFBF0', S) + c(-9, -11, 5, '#FFCF5C', M) + c(9, -11, 5, '#FFCF5C', M); }],
    trumpet: ['Trumpet', function () { return p('M-40 -4 H8 C22 -4 28 -10 34 -22 V26 C28 14 22 8 8 8 H-40 Z', '#FFCF5C', S) + r(-22, -4, 34, 22, 9, 'none', 'stroke="' + K + '" stroke-width="7"') + r(-22, -4, 34, 22, 9, 'none', 'stroke="#FFCF5C" stroke-width="2.6"') + ln('M-34 -.6 H6', '#FFF1C2', 2.6) + e(35, 2, 6, 24, '#F2B53A', S) + r(-46, -5, 8, 14, 3, '#F2B53A', S) + [-14, -4, 6].map(function (x) { return r(x - 3, -18, 6, 14, 1.4, '#fff', M) + r(x - 4, -23, 8, 5, 2, '#FF8F7A', M); }).join(''); }],
    violin: ['Violin', function () { return '<g transform="rotate(24)">' + r(-4, -44, 8, 40, 2, '#7A5647', M) + p('M-6 -44 C-8 -54 8 -54 6 -44 Z', '#C98055', M) + p('M0 -12 C14 -14 19 -4 15 3 C10 9 11 12 17 17 C25 27 17 42 0 42 C-17 42 -25 27 -17 17 C-11 12 -10 9 -15 3 C-19 -4 -14 -14 0 -12 Z', '#D98A55', S) + p('M-10 -6 C-14 -3 -13 1 -10 4', 'none', 'stroke="#F6BE8E" stroke-width="3" stroke-linecap="round"') + r(-3, -20, 6, 28, 1.4, '#7A5647', M) + ln('M-9 14 q-3 5 0 10 M9 14 q3 5 0 10', K, 2) + r(-7, 21, 14, 4, 1, '#F6D2A8', M) + ln('M-1.6 -40 V34 M1.6 -40 V34', '#FFF4DE', 1) + '</g>' + ln('M-32 34 L36 -30', K, 5) + ln('M-32 34 L36 -30', '#F0C48E', 2.2); }]
  };
  // name: [partial, strength, wave, length]
  var VOICE = { box: [[2, .08, 'sine', 1], [4, .03, 'sine', .7]], harp: [[1, .1, 'triangle', 1.2], [2, .04, 'sine', .8]], flute: [[1, .1, 'sine', .8], [2, .02, 'triangle', .6]], drum: [[.25, .22, 'sine', .3], [.5, .06, 'triangle', .1]], trumpet: [[1, .045, 'sawtooth', .5], [2, .02, 'square', .4]], violin: [[1, .05, 'sawtooth', .9], [1.005, .04, 'triangle', .9]], xylo: [[1, .12, 'sine', .6], [4, .03, 'sine', .2]] };
  function play(f, ins, len, loud) { tone(VOICE[ins || 'xylo'].map(function (v) { return [f * v[0], 0, v[3] * (len || 1), v[2], v[1] * (loud || 1)]; })); }
  var FQ = [262, 294, 330, 349, 392, 440, 494, 523], HUE = ['#F4877C', '#FBB36B', '#FFD766', '#A9DB9C', '#7FD3CB', '#8DB6F4', '#B7A2F0', '#F3A6C8'], NAME = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'high C'];

  // ----- the music room: 640 x 262, the phone shows the right side -----
  function note(x, y, k, f, two) { return at(x, y, k, two ? ln('M-5 6 V-14 L11 -18 V2', K, 3) + p('M-5 -14 L11 -18 V-12 L-5 -8 Z', f, M) + e(-9, 7, 5.4, 4.2, f, M) + e(7, 3, 5.4, 4.2, f, M) : ln('M3 6 V-16 C6 -10 12 -10 11 -2', K, 3) + e(-2, 7, 6, 4.6, f, M)); }
  var SCENE = A.grad('muw', '#EFE8FF', '#DCD0F7') + r(0, -60, 640, 330, 0, 'url(#muw)', '') + many(12, function (i) { return r(i * 56 - 8, -60, 22, 260, 0, 'rgba(255,255,255,.35)', ''); }) +
    // tall window with curtains
    r(300, 8, 104, 142, 50, '#fff', S) + '<clipPath id="muc">' + r(307, 15, 90, 128, 44, '#000', '') + '</clipPath><g clip-path="url(#muc)">' + A.grad('mus', '#F9C9A6', '#FCEBC4') + r(300, 8, 104, 142, 0, 'url(#mus)', '') + A.sun('mun', 356, 84, 13) + p('M300 112 C326 96 356 114 404 98 V150 H300 Z', '#B9DBA4', '') + '</g>' + ln('M352 15 V143 M307 76 H397', '#fff', 4) + ln('M284 0 H420', K, 7) + ln('M284 0 H420', '#F2B53A', 3.4) + p('M286 2 H330 C326 40 318 84 296 150 H282 Z', '#F6B79E', S) + p('M418 2 H374 C378 40 386 84 408 150 H422 Z', '#F6B79E', S) + ln('M298 10 C298 50 294 90 290 130 M406 10 C406 50 410 90 414 130 M314 10 C312 44 306 76 300 100 M390 10 C392 44 398 76 404 100', '#DB8F78', 2) + rose(296, 100, .8) + rose(408, 100, .8) +
    // pictures and notes on the wall
    note(236, 26, 1.05, '#8DB6F4', 1) + note(166, 38, 1, '#FFD766') + note(110, 62, .9, '#F4877C', 1) +
    r(0, 196, 640, 74, 0, '#EBC79C', '') + r(0, 187, 640, 10, 0, '#fff', '') + ln('M0 197 H640', '#CFA06E', 2.4) + many(9, function (i) { return ln('M' + (i * 80 - 20) + ' 262 L' + (40 + i * 70) + ' 198', '#DBB184', 1.6); }) +
    e(352, 240, 104, 18, '#F6A98F', S) + e(352, 240, 87, 13, 'none', 'stroke="#FFF1DC" stroke-width="2.6" stroke-dasharray="7 6"') +
    // the piano with roses, and Hoot
    A.shade(206, 250, 78, 6) + r(142, 98, 128, 146, 8, '#C98A62', S) + r(136, 90, 140, 12, 4, '#DDA37A', S) + r(152, 110, 108, 40, 5, '#DDA37A', M) + r(180, 104, 52, 38, 2, '#FFFDF4', M) + ln('M186 113 H226 M186 119 H226 M186 125 H226 M186 131 H226', '#C9BCE0', 1.4) + e(196, 124, 3.4, 2.6, K, '') + ln('M199 124 V112', K, 1.6) + e(212, 118, 3.4, 2.6, K, '') + ln('M215 118 V108', K, 1.6) + p('M134 164 H278 V184 H134 Z', '#DDA37A', S) + r(140, 158, 132, 14, 1, '#fff', M) + many(16, function (i) { return ln('M' + (148 + i * 8.2) + ' 158 V172', K, 1); }) + many(16, function (i) { return [2, 6, 9, 13].indexOf(i) >= 0 ? '' : r(145.6 + i * 8.2, 158, 4.6, 8, 0, K, ''); }) + r(144, 184, 10, 62, 2, '#C98A62', S) + r(258, 184, 10, 62, 2, '#C98A62', S) + r(188, 232, 14, 6, 2, '#FFCF5C', M) + r(210, 232, 14, 6, 2, '#FFCF5C', M) +
    p('M196 90 C192 80 194 72 198 70 H216 C220 72 222 80 218 90 Z', '#8DB6F4', M) + leaf(194, 66, -58) + leaf(220, 66, 58) + leaf(207, 52, 4) + rose(198, 60, 1.05) + rose(215, 61, 1.05, '#FFB59E') + rose(207, 50, 1.05) + many(2, function (i) { var x = i ? 256 : 156; return A.glow('mg' + i, x, 66, 22, '#FFF0A8', .9) + r(x - 3.4, 73, 6.8, 17, 1.4, '#FFFBF0', M) + p('M' + x + ' 60 C' + (x + 5) + ' 66 ' + (x + 3) + ' 71 ' + x + ' 71 C' + (x - 3) + ' 71 ' + (x - 5) + ' 66 ' + x + ' 60 Z', '#FFCF5C', M); }) +
    A.shade(76, 254, 50, 6) + at(76 - 80 * .96, 112, .96, A.hoot('Musician'));
  var FRONT = r(450, 206, 118, 13, 5, '#DDA37A', S) + r(458, 219, 102, 46, 2, '#FFF3DE', S) + note(508, 240, .95, '#F4877C', 1) + A.leafy(612, 242, 1.25, '#F6A98F');

  // ----- the jobs of the day -----
  var MOOD = {
    baby: { says: 'My baby cannot sleep. Play something calm.', speed: 'slow', loud: 'soft', ins: ['box', 'harp', 'flute', 'violin'], bye: 'Shhh. The baby is sleeping!' },
    party: { says: 'It is my birthday! I want to dance!', speed: 'fast', loud: 'loud', ins: ['drum', 'trumpet', 'violin'], bye: 'Now everyone is dancing!' },
    march: { says: 'I am walking in the big parade. Make it strong!', speed: 'fast', loud: 'loud', ins: ['drum', 'trumpet'], bye: 'Left, right, left, right! Perfect!' },
    rain: { says: 'I want to read a book by the window. Something quiet, please.', speed: 'slow', loud: 'soft', ins: ['box', 'harp', 'flute', 'violin'], bye: 'So peaceful. Thank you!' },
    mouse: { day: 3, says: 'A tiny mouse runs home. Make it quick, but quiet!', speed: 'fast', loud: 'soft', ins: ['box', 'harp', 'flute', 'violin'], bye: 'Pitter, patter! That is my mouse!' },
    giant: { day: 4, says: 'A giant walks in my story. Slow, heavy steps, please!', speed: 'slow', loud: 'loud', ins: ['drum', 'trumpet'], bye: 'Boom... boom... Here comes the giant!' },
    snow: { day: 5, says: 'Snow falls in my play. Nobody makes a sound.', speed: 'slow', loud: 'soft', ins: ['box', 'harp', 'flute', 'violin'], bye: 'I can almost feel the snow!' },
    storm: { day: 6, says: 'A wild storm comes in my story! Run, run!', speed: 'fast', loud: 'loud', ins: ['drum', 'trumpet'], bye: 'What a storm! I got goosebumps!' },
    bee: { day: 7, says: 'A little bee is busy, but the baby is sleeping!', speed: 'fast', loud: 'soft', ins: ['box', 'harp', 'flute', 'violin'], bye: 'Bzzz! And the baby still sleeps!' }
  };
  function day(d) {
    var len = d < 2 ? 3 : d < 4 ? 4 : d < 6 ? 5 : d < 8 ? 6 : Math.min(10, d - 1), bars = d < 2 ? 5 : d < 4 ? 6 : 8, t = [any(bars)], x; while (t.length < len) { x = any(bars); if (Math.abs(x - t[t.length - 1]) < 4 && (x !== t[t.length - 1] || d > 1)) t.push(x); }
    var total = d < 3 ? 4 : d < 7 ? 8 : 12, had = d < 2 ? [] : d < 6 ? [[1, 2], [2], [1], [2, 1]][any(4)].slice(0, d < 3 ? 1 : 2) : [[1, 2, 1], [2, 1], [1, 1, 1], [1, 4], [2, 1, 2]][any(5)].slice(0, d < 7 ? 2 : 3), gap = total - had.reduce(function (a, b) { return a + b; }, 0), least = 0, g = gap; [4, 2, 1].forEach(function (n) { while (g >= n) { g -= n; least++; } });
    var many_ = d < 2 ? 0 : Math.min(gap, least + (d < 6 ? any(2) : 1 + any(d < 8 ? 2 : 3))), high = !!any(2), mid = d > 5 && !!any(2), z = any(5), q3 = d < 3 ? [0, 4, 7] : d < 5 ? [1, 3, 6] : d < 7 ? [2, 4, 5] : [z, z + 1, z + 2], open = keys(MOOD).filter(function (m) { return (MOOD[m].day || 1) <= d; }), k = shuffle(open)[0]; if (d > 2 && d < 8 && any(2)) k = open[open.length - 1];
    return shuffle([{ kind: 'copy', tune: t, bars: bars, text: 'I forgot how my song goes. Can you copy it?', bye: 'That is my song! Thank you!' }, { kind: 'beats', total: total, had: had, use: many_, text: 'My song has a hole in it! It needs ' + total + ' beats.', bye: 'Now it is a whole song!' }, { kind: 'mood', mood: k, text: MOOD[k].says, bye: MOOD[k].bye }, { kind: 'birds', notes: shuffle(q3), high: high, mid: mid, text: mid ? 'Which bird sings in the middle? Not the highest, not the lowest!' : high ? 'Which bird sings the highest?' : 'Which bird sings the lowest?', bye: 'What good ears you have!' }]).concat({ kind: 'song', text: 'We have a garden concert tonight! Can you write the song?', bye: 'I love it! See you at the concert!' });
  }
  var NOTES = { 1: ['1 beat', '#FFD98A', function () { return ln('M6 12 V-16', K, 3.4) + e(0, 13, 7.4, 5.6, K, ''); }], 2: ['2 beats', '#A9DDF2', function () { return ln('M6 12 V-16', K, 3.4) + e(0, 13, 6.4, 4.8, '#fff', 'stroke="' + K + '" stroke-width="3.2"'); }], 4: ['4 beats', '#B5E0BE', function () { return e(0, 3, 9, 6.4, '#fff', 'stroke="' + K + '" stroke-width="4"'); }] };
  function noteSvg(n, w) { return '<svg viewBox="-14 -20 28 42" width="' + w + '" aria-hidden="true">' + NOTES[n][2]() + '</svg>'; }
  function xylo(n) {
    var w = 460 / n; return '<svg class="mu-xylo" viewBox="-6 -8 492 142" role="group" aria-label="A xylophone">' + ln('M4 40 L476 30 M4 92 L476 102', K, 11) + ln('M4 40 L476 30 M4 92 L476 102', '#DDA37A', 6) + many(n, function (i) { var h = 124 - i * 60 / n, x = 10 + i * w; return '<g class="mu-bar" role="button" tabindex="0" data-n="' + i + '" aria-label="' + NAME[i] + '"><g>' + r(x + 3, 66 - h / 2, w - 6, h, 9, HUE[i], S) + ln('M' + (x + 11) + ' ' + (74 - h / 2) + ' V' + (58 + h / 2), 'rgba(255,255,255,.6)', 4) + c(x + w / 2 + 3, 78 - h / 2, 3.4, '#fff', M) + c(x + w / 2 + 3, 54 + h / 2, 3.4, '#fff', M) + '</g></g>'; }) + '</svg>';
  }
  function lamp(api, sel, i) { api.work.querySelectorAll(sel).forEach(function (b, k) { b.classList.toggle('is-lit', k === i); }); }

  var PLAY = {
    copy: function (q, api) {
      var got = 0, n = q.tune.length, mine = api.mine();
      api.desk('<div class="mu-dots" aria-hidden="true"></div>' + xylo(q.bars) + '<button type="button" class="jg-btn is-plain" data-again>Listen again</button>', 'Watch and listen.');
      function dots() { api.work.querySelector('.mu-dots').innerHTML = q.tune.map(function (x, i) { return '<i class="' + (i < got ? 'is-on' : '') + '"></i>'; }).join(''); }
      async function show() { api.busy(true); got = 0; dots(); api.kit.hint('Watch and listen.'); await api.kit.wait(600); for (var i = 0; i < n; i++) { if (!mine()) return; lamp(api, '.mu-bar', q.tune[i]); play(FQ[q.tune[i]]); await api.kit.wait(Math.max(230, 440 - 12 * api.s.day)); lamp(api, '.mu-bar', -1); await api.kit.wait(130); } if (!mine()) return; api.busy(false); api.kit.hint('Your turn! Play the same ' + n + ' notes.'); }
      show();
      api.onTap(async function (b) {
        if ('again' in b.dataset) { show(); return; }
        var i = Number(b.dataset.n); lamp(api, '.mu-bar', i); play(FQ[i]); setTimeout(function () { if (mine()) lamp(api, '.mu-bar', -1); }, 200);
        if (i !== q.tune[got]) { api.busy(true); await api.kit.wait(350); api.oops('Almost! Listen one more time.'); await api.kit.wait(1100); if (mine()) show(); return; }
        got++; dots(); if (got === n) { api.busy(true); await api.kit.wait(450); api.busy(false); api.win(q.bye); }
      });
    },
    beats: function (q, api) {
      var put = [], tip = q.use ? 'Fill it with exactly ' + q.use + (q.use > 1 ? ' notes.' : ' note.') : 'Add notes until all ' + q.total + ' beats are full.';
      function full() { return q.had.concat(put).reduce(function (a, b) { return a + b; }, 0); }
      api.desk('<div class="mu-line" style="--n:' + q.total + '" aria-label="The song"></div><div class="mu-notes">' + [1, 2, 4].map(function (n) { return '<button type="button" data-n="' + n + '" style="--f:' + NOTES[n][1] + '">' + noteSvg(n, 28) + NOTES[n][0] + '</button>'; }).join('') + '</div><button type="button" class="jg-btn" data-go>Play it!</button>', tip);
      function draw() { api.work.querySelector('.mu-line').innerHTML = q.had.concat(put).map(function (n, i) { var f = i < q.had.length; return '<button type="button" ' + (f ? 'class="is-fixed" tabindex="-1"' : 'data-x="' + (i - q.had.length) + '"') + ' style="width:' + n / q.total * 100 + '%;' + (f ? '' : '--f:' + NOTES[n][1]) + '" aria-label="' + NOTES[n][0] + (f ? '' : '. Tap to remove') + '">' + noteSvg(n, 32) + '</button>'; }).join(''); api.work.querySelector('[data-go]').disabled = full() !== q.total; }
      draw();
      api.onTap(async function (b) {
        if (b.dataset.x) { put.splice(Number(b.dataset.x), 1); tone(SOUND.pop); draw(); api.kit.hint(tip); return; }
        if (b.dataset.n) { var n = Number(b.dataset.n); if (full() + n > q.total) { api.kit.hint('That one is too long. It does not fit!'); return; } put.push(n); play(FQ[(put.length * 2) % 7], 'xylo', n); draw(); if (full() === q.total) api.kit.hint('It is full! Play it.'); return; }
        if (!('go' in b.dataset)) return;
        var mine = api.mine(), all = q.had.concat(put); api.busy(true); for (var i = 0; i < all.length; i++) { lamp(api, '.mu-line button', i); play(FQ[[0, 2, 4, 5, 4, 2, 1, 0][i % 8]], 'harp', all[i] * .6 + .4); await api.kit.wait(300 * all[i]); if (!mine()) return; } lamp(api, '.mu-line button', -1); api.busy(false);
        if (q.use && put.length !== q.use) { api.oops('It sounds nice! But use exactly ' + q.use + (q.use > 1 ? ' notes.' : ' note.') + ' You used ' + put.length + '.'); return; }
        api.win(q.bye);
      });
    },
    mood: function (q, api) {
      var m = MOOD[q.mood], pick = {}, TUNE = [0, 2, 4, 2, 5, 4];
      api.desk('<div class="dk-tiles">' + keys(INS).map(function (k) { return '<button type="button" class="mu-ins" data-i="' + k + '"><svg viewBox="-50 -52 100 104" width="58" aria-hidden="true">' + INS[k][1]() + '</svg><span>' + INS[k][0] + '</span></button>'; }).join('') + '</div><div class="mu-pick"><button type="button" data-speed="slow">Slow</button><button type="button" data-speed="fast">Fast</button><button type="button" data-loud="soft">Soft</button><button type="button" data-loud="loud">Loud</button></div><button type="button" class="jg-btn" data-go>Play it!</button>', 'Pick an instrument, then slow or fast, soft or loud.');
      function draw() { api.work.querySelectorAll('.dk-tiles button,.mu-pick button').forEach(function (b) { var on = pick.i === b.dataset.i && !!pick.i || !!b.dataset.speed && pick.speed === b.dataset.speed || !!b.dataset.loud && pick.loud === b.dataset.loud; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); api.work.querySelector('[data-go]').disabled = !(pick.i && pick.speed && pick.loud); }
      draw();
      api.onTap(async function (b) {
        if (b.dataset.i) { pick.i = b.dataset.i; play(392, pick.i); api.thing(stool(pick.i)); draw(); return; } if (b.dataset.speed) { pick.speed = b.dataset.speed; tone(SOUND.pop); draw(); return; } if (b.dataset.loud) { pick.loud = b.dataset.loud; tone(SOUND.pop); draw(); return; }
        var mine = api.mine(), gap = pick.speed === 'slow' ? 520 : 210; api.busy(true); api.kit.hint('Listen!'); for (var i = 0; i < 6; i++) { play(FQ[TUNE[i]], pick.i, pick.speed === 'slow' ? 1.3 : .6, pick.loud === 'loud' ? 1.5 : .5); api.thing(stool(pick.i, i + 1)); await api.kit.wait(gap); if (!mine()) return; } api.busy(false);
        var calm = m.speed === 'slow'; if (m.ins.indexOf(pick.i) < 0) api.oops(m.loud === 'soft' ? 'That one is too noisy for this. Try another!' : 'That one is very quiet. Try a stronger one!'); else if (pick.speed !== m.speed) api.oops(calm ? 'Too fast! This one is slow.' : 'Too slow! Fast music makes you move.'); else if (pick.loud !== m.loud) api.oops(m.loud === 'soft' ? 'Too loud! Make it soft.' : 'Too soft! Make it loud.'); else api.win(q.bye);
      });
    },
    birds: function (q, api) {
      var heard = {}, best = q.mid ? q.notes.slice().sort(function (a, b) { return a - b; })[1] : q.high ? Math.max.apply(0, q.notes) : Math.min.apply(0, q.notes), F = ['#8DB6F4', '#FFD766', '#F4877C'];
      function bird(i, on) { var n = q.notes[i], o = 'M4 78', w = 26 - n * 2.6, x = 4; if (on) while (x + w <= 118) { o += ' q' + w / 4 + ' -13 ' + w / 2 + ' 0 t' + w / 2 + ' 0'; x += w; } return '<svg viewBox="0 0 122 92" width="122" aria-hidden="true">' + ln('M22 56 H100', '#B98055', 5) + at(60, 34, 1, p('M-20 6 L-38 0 L-36 12 Z', F[i], S) + p('M-22 4 C-22 -16 -2 -24 10 -18 C22 -14 22 4 14 14 C4 22 -20 20 -22 4 Z', F[i], S) + p('M-12 4 C-8 -4 4 -2 4 6 C2 14 -10 13 -12 4 Z', 'rgba(255,255,255,.55)', M) + c(9, -8, 2.6, K, '') + (on ? p('M18 -8 L31 -12 L20 -3 L30 2 L18 0 Z', '#FFB347', M) : p('M18 -7 L29 -3 L18 1 Z', '#FFB347', M)) + ln('M-4 18 V22 M4 18 V22', K, 2.4)) + (on ? ln(o, K, 2.8) : ln('M4 78 H118', '#C9BCE0', 2.8)) + '</svg>'; }
      api.desk('<div class="mu-birds">' + many(3, function (i) { return '<div class="mu-bird"><button type="button" data-hear="' + i + '" aria-label="Listen to bird ' + (i + 1) + '">' + bird(i) + '</button><button type="button" data-pick="' + i + '" aria-label="Pick bird ' + (i + 1) + '" disabled>This one</button></div>'; }) + '</div><p>Close waves are high. Wide waves are low.</p>', 'Tap each bird to hear it sing.');
      api.onTap(function (b) {
        if (b.dataset.hear) { var i = Number(b.dataset.hear); heard[i] = 1; play(FQ[q.notes[i]] * 1.5, 'flute', 1.4); b.innerHTML = bird(i, 1); lamp(api, '[data-hear]', i); if (keys(heard).length === 3) { api.work.querySelectorAll('[data-pick]').forEach(function (x) { x.disabled = !!x.dataset.no; }); api.kit.hint(q.mid ? 'Which one is in the middle?' : 'Which one is the ' + (q.high ? 'highest' : 'lowest') + '?'); } return; }
        if (q.notes[Number(b.dataset.pick)] === best) api.win(q.bye); else { b.dataset.no = 1; b.disabled = true; api.oops('Not this one. Listen to all three again.'); }
      });
    },
    song: function (q, api) {
      var N = 8, ROW = [5, 4, 2, 1, 0], song = q.song || Array(N).fill(-1);
      api.desk('<div class="mu-grid">' + ROW.map(function (n) { return many(N, function (i) { return '<button type="button" data-s="' + i + '" data-n="' + n + '" style="--f:' + HUE[n] + '" aria-label="Beat ' + (i + 1) + ', note ' + NAME[n] + '"></button>'; }); }).join('') + '</div><button type="button" class="jg-btn" data-go>Play my song!</button>', 'Tap the squares to make your song. High notes are at the top.');
      function draw(now) { api.work.querySelectorAll('[data-s]').forEach(function (b) { var on = song[b.dataset.s] === Number(b.dataset.n); b.classList.toggle('is-on', on); b.classList.toggle('is-now', now === Number(b.dataset.s)); b.setAttribute('aria-pressed', on); }); q.song = song; api.work.querySelector('[data-go]').disabled = song.filter(function (n) { return n >= 0; }).length < 4; }
      draw();
      api.onTap(async function (b) {
        if (b.dataset.s) { var n = Number(b.dataset.n), i = Number(b.dataset.s); song[i] = song[i] === n ? -1 : n; if (song[i] >= 0) play(FQ[n], 'harp'); draw(); api.kit.save(); var left = 4 - song.filter(function (x) { return x >= 0; }).length; api.kit.hint(left > 0 ? 'Lovely! Add ' + left + ' more.' : 'Add more, or play your song!'); return; }
        var mine = api.mine(); api.busy(true); for (i = 0; i < N * 2; i++) { draw(i % N); if (song[i % N] >= 0) play(FQ[song[i % N]], 'harp'); await api.kit.wait(270); if (!mine()) return; } draw(); api.busy(false); api.win(q.bye);
      });
    }
  };
  // the round stool in the middle shows the instrument
  function stool(k, n) { return A.shade(352, 248, 34, 5) + ln('M336 214 L328 246 M368 214 L376 246', K, 8) + ln('M336 214 L328 246 M368 214 L376 246', '#C98A62', 3.8) + e(352, 212, 32, 9, '#FFCF5C', S) + (k === 'flute' ? '<g transform="translate(352 199) rotate(32) scale(.92)">' + INS[k][1]() + '</g>' : at(352, { box: 171, trumpet: 180 }[k] || 166, .92, INS[k][1]())) + (n ? note(392 + (n % 2) * 12, 150 - n * 7, .9, HUE[n], n % 2) + note(312 - (n % 2) * 12, 158 - n * 7, .8, HUE[7 - n], !(n % 2)) : ''); }

  // ----- the evening: the animals play the child's song in the rose garden -----
  function concert(api) {
    var over = api.kit.q('.jg-over'), song = api.s.ask[4].song || [0, 2, 4, 2, 0, 2, 4, 5], who = ['violin', 'harp', 'drum', 'trumpet', 'flute'], X = [92, 206, 320, 434, 548], Y = [202, 184, 200, 184, 202];
    var posts = [38, 149, 263, 377, 491, 602];
    function roseBush(x, y, k) { return at(x, y, k, p('M-34 6 C-46 -8 -34 -26 -18 -22 C-12 -38 14 -38 18 -22 C34 -28 46 -8 34 6 Z', '#7CC48F', S) + p('M-26 -8 C-26 -14 -20 -17 -15 -15 M2 -28 C8 -29 12 -26 12 -21', 'none', 'stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-linecap="round"') + rose(-20, -7, .95) + rose(1, -20, 1.05, '#FFB59E') + rose(21, -8, .95) + rose(1, -1, .85, '#FFE3D6')); }
    function vine(x, k) { return p('M' + (x - 5) + ' 222 C' + (x + 12) + ' 196 ' + (x - 13) + ' 176 ' + (x + 5) + ' 152 C' + (x + 13) + ' 136 ' + (x - 7) + ' 120 ' + x + ' 104', 'none', 'stroke="#5DAE78" stroke-width="3" stroke-linecap="round"') + [[-6, 206, -50], [8, 190, 40], [-7, 170, -40], [8, 146, 50], [-4, 126, -40]].map(function (q) { return leaf(x + q[0], q[1], q[2]); }).join('') + [[3, 198], [-4, 160], [4, 118]].map(function (q, i) { return rose(x + q[0], q[1], .82, (i + k) % 2 ? '#FFB59E' : ''); }).join(''); }
    over.innerHTML = '<div class="jk-card dk-show" role="dialog" aria-label="The garden concert"><h3>The garden plays your song!</h3><svg viewBox="0 0 640 312" aria-hidden="true">' + A.grad('mcn', '#A9B4EE', '#FBD9BC') + r(0, 0, 640, 312, 0, 'url(#mcn)', '') + many(18, function (i) { return at(mix(i, 1) * 640, 8 + mix(i, 2) * 70, .28 + mix(i, 3) * .28, p(A.star, '#FFFBE6', '')); }) + p('M0 196 C110 156 210 190 320 172 C430 154 540 190 640 166 V312 H0 Z', '#C2DFB9', '') + A.tree(112, 190, 2, '#A3D2A2') + A.tree(206, 186, 1.6, '#B0DAAC') + A.tree(436, 184, 1.8, '#A3D2A2') + A.tree(548, 186, 2.1, '#B0DAAC') + p('M0 232 C160 214 480 214 640 232 V312 H0 Z', '#A5D49C', '') +
      // the white garden house
      e(320, 262, 310, 32, '#D9A777', S) + e(320, 254, 310, 32, '#F6DDB8', S) + many(15, function (i) { var x = 40 + i * 40, h = 30 * Math.sqrt(1 - Math.pow((x - 320) / 312, 2)); return ln('M' + x + ' ' + (254 - h).toFixed(1) + ' V' + (254 + h).toFixed(1), '#E8C798', 1.8); }) +
      ln('M38 186 H602 M38 218 H602', K, 6.4) + ln('M38 186 H602 M38 218 H602', '#fff', 3.2) + many(40, function (i) { return ln('M' + (45 + i * 14.1).toFixed(1) + ' 188 V216', '#fff', 2.6); }) +
      posts.map(function (x, i) { return r(x - 6, 92, 12, 142, 2, '#fff', S) + r(x - 10, 226, 20, 9, 2, '#fff', S) + vine(x, i); }).join('') +
      p('M10 96 C70 74 200 66 262 22 C286 4 354 4 378 22 C440 66 570 74 630 96 Z', '#8FA9EA', S) + p('M320 9 V94 M262 22 C250 52 226 78 196 94 M378 22 C390 52 414 78 444 94 M214 50 C176 72 126 84 92 94 M426 50 C464 72 514 84 548 94', 'none', 'stroke="#6E8AD2" stroke-width="2.4" stroke-linecap="round"') + p('M40 88 C100 76 190 70 246 38', 'none', 'stroke="rgba(255,255,255,.6)" stroke-width="4" stroke-linecap="round"') + r(8, 92, 624, 11, 5, '#fff', S) + ln('M320 8 V-2', K, 3) + rose(320, 8, 1.5) + leaf(306, 14, -60) + leaf(334, 14, 60) +
      // little lights between the posts
      posts.slice(0, 5).map(function (x, i) { var z = posts[i + 1], w = z - x, m = (x + z) / 2; return p('M' + x + ' 104 Q' + m + ' 144 ' + z + ' 104', 'none', 'stroke="#8C7A9E" stroke-width="1.6"') + many(5, function (k) { var t = (k + 1) / 6, y = 104 + 80 * t * (1 - t); return A.glow('gl' + i + k, x + w * t, y + 5, 13, '#FFF1A8', .95) + e(x + w * t, y + 5, 3.6, 4.6, '#FFDf7A', M.replace('"2"', '"1.5"')); }); }).join('') +
      X.map(function (x, i) { var n = api.s.cast[i], y = Y[i] + 6; return A.shade(x, y + 54, 36, 5) + '<g class="mu-sway is-happy" style="transform-origin:' + x + 'px 270px;animation-delay:' + -i * .35 + 's">' + at(x, y, .82, ANIMALS.draw(n) + p('M-34 60 C-34 68 34 68 34 60', 'none', S)) + at(x, y + 40, .74, INS[who[i]][1]()) + '</g>'; }).join('') + '<g>' + many(8, function (i) { return '<g class="mu-float" style="animation-delay:' + -i * .45 + 's">' + note(60 + i * 74, 150 + mix(i, 4) * 40, .9, HUE[i], i % 2) + '</g>'; }) + '</g>' +
      many(7, function (i) { return roseBush(20 + i * 100, 312, i % 2 ? .78 : .95); }) + '</svg><p class="dk-name" aria-live="polite">Everyone plays the song you wrote!</p><button type="button" class="jk-go" data-night disabled>Good night!</button></div>';
    over.hidden = false; over.onclick = null; tone(SOUND.day); var b = over.querySelector('[data-night]'), card = over.firstChild, i = 0;
    setTimeout(function step() { if (!card.isConnected || i >= 32) return; var n = song[i % 8]; if (n >= 0) { play(FQ[n], ['harp', 'flute', 'violin', 'harp'][i >> 3]); if (i > 15) play(FQ[n] * 2, 'box'); } if (i % 4 === 0) play(262, 'drum'); if (i % 8 === 0) play(131, 'harp', 1.6); if (i === 9) { b.disabled = false; b.focus({ preventScroll: true }); } i++; setTimeout(step, 270); }, 900);
    b.onclick = api.kit.endDay;
  }

  var api = deskGame(box, { job: 'Musician', name: 'musician', place: 'The music room', save: 'kidventure-musician-preview', scene: SCENE, front: FRONT, wide: [0, -30, 640, 292], phone: [252, -46, 360, 308], pay: [472, 84], say: [424, 8, 198], guest: [509, 158, .8], praise: 'What a great musician you are!', day: day, play: PLAY, show: concert,
    look: function (q) { return stool({ copy: 'violin', beats: 'drum', mood: 'box', birds: 'flute', song: 'harp' }[q.kind]); },
    news: function (d) { return { 2: [note(0, 4, 2, '#8DB6F4', 1), 'Longer tunes'], 3: [at(-12, 6, 1.4, NOTES[2][2]()) + at(16, -2, 1.4, NOTES[4][2]()), 'Songs with 8 beats'], 4: [HUE.map(function (f, i) { return r(-28 + i * 7, -24 + i * 2.4, 6, 48 - i * 4.8, 2, f, M); }).join(''), 'A bigger xylophone'] }[d]; } });
  api.start();
  return { state: api.s, isReady: function () { return api.kit.ready && !api.busy(); }, ask: api.ask, MOOD: MOOD };
}
