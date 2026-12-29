// Career Quest: the CHEF job. Second room: the dinner kitchen on taco night. Third room: the ice cream truck at the lake.
// ChefRooms.start(stage, tell, room) draws one room. tell(what) gives the words for the right panel.
(function (root) {
  var T = root.ChefKitchen.tools, shape = T.shape, line = T.line, flat = T.flat, dot = T.dot, oval = T.oval, box = T.box, at = T.at, words = T.words, many = T.many, range = T.range, grad = T.grad, name = T.name, sign = T.sign, steam = T.steam, solid = T.solid, shine = T.shine, owl = T.owl, FOOD = root.ChefFood.food, bit = root.ChefFood.bit;
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', YELLOW = '#FFE07A', CORAL = '#F59A90', PLUM = '#B9A8E6', GREEN = '#86CFA0', BLUE = '#8FB1EE';
  var clips = 0;
  function inside(shapeArt, art) { var id = 'cr-c' + (++clips); return '<clipPath id="' + id + '">' + shapeArt + '</clipPath><g clip-path="url(#' + id + ')">' + art + '</g>'; }
  function rect(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function shadow(x, y, rx, ry, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + (ry || 10) + '" fill="' + INK + '" opacity="' + (o || .13) + '"/>'; }
  var WEAR = {}; // what the cooks wear: { cookNico: { apron: 0, hat: 1, mitts: 2 } }
  function person(id, mood, arms, mark, feels) { var w = WEAR[id] || {}, W = root.ChefWear, o = { mood: mood, arms: arms }; if (arms === 'sill') o.limbs = { left: ['M-39 88Q-70 106 -50 130', -50, 140], right: ['M39 88Q70 106 50 130', 50, 140] }; if (feels) { o.feels = feels; o.mark = false; } if (w.apron !== undefined) o.apron = W.aprons[w.apron].worn(); if (w.hat !== undefined) o.hat = W.hats[w.hat].worn(); var art = root.KidventureKids.draw(id, o); return w.mitts === undefined ? art : W.wearMitts(art, W.mitts[w.mitts].art); }
  function plain(x, y, size, t, c, anchor) { return '<text x="' + x + '" y="' + y + '" font-family="Nunito, sans-serif" font-weight="800" font-size="' + size + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (c || INK) + '">' + t + '</text>'; }

  // ---- SMALL THINGS
  function boardArt(w) { return solid('M' + -w + ' -12Q' + -w + ' -18 ' + (-w + 6) + ' -18H' + (w - 6) + 'Q' + w + ' -18 ' + w + ' -12V-4Q' + w + ' 2 ' + (w - 6) + ' 2H' + (-w + 6) + 'Q' + -w + ' 2 ' + -w + ' -4Z', '#F6D9AE', rect(-w, -7, 2 * w, 12, '#DDB37F') + shine('M' + (-w + 14) + ' -13H' + (-w + 50), 3.4, .8)); }
  function tree(x, y, s, c, d) { return at(x, y, 0, line('M0 0V-26', 15) + line('M0 0V-26', 6, '#C99A6B') + solid('M-34 -30C-48 -46 -36 -66 -24 -66C-22 -88 22 -90 26 -66C40 -64 46 -44 34 -30C20 -20 -22 -20 -34 -30Z', c, flat('M8 -90C24 -66 18 -40 -8 -20H52V-90Z', d) + shine('M-24 -50Q-22 -62 -12 -68', 5, .5)), s); }
  function flowers(x, y, w) { var n = Math.round(w / 30), c = [CORAL, YELLOW, '#F8B4D0', PAPER, PLUM]; return many(range(n), function (i) { var fx = x + 16 + i * (w - 32) / (n - 1), fy = y - 10 - (i % 3) * 8; return at(fx, y + 4, i % 2 ? 22 : -22, T.leaf(.62, 0)); }) + many(range(n), function (i) { var fx = x + 16 + i * (w - 32) / (n - 1), fy = y - 12 - (i * 7 % 3) * 9; return many([0, 72, 144, 216, 288], function (r) { return at(fx, fy, r, dot(0, -8, 6.5, c[i % 5], 2.8)); }) + dot(fx, fy, 5, i % 5 === 1 ? CORAL : '#FFF3B0', 2.8); }) + solid('M' + x + ' ' + y + 'H' + (x + w) + 'L' + (x + w - 10) + ' ' + (y + 34) + 'H' + (x + 10) + 'Z', '#EBC79C', rect(x, y + 20, w, 20, '#D6A97A') + line('M' + (x + 14) + ' ' + (y + 9) + 'h' + w * .2, 4, '#FFF0D9')); }
  function bulbs(d, pts) { return line(d, 3.6) + many(pts, function (p, i) { return '<circle cx="' + p[0] + '" cy="' + (p[1] + 12) + '" r="19" fill="#FFF0A8" opacity=".45" class="cr-glow" style="animation-delay:-' + i * .4 + 's"/>' + box(p[0] - 5, p[1] - 3, 10, 8, 2, '#8A7AA5', 2.8) + dot(p[0], p[1] + 12, 8.5, '#FFE98F', 3.4); }); }
  // a thing in the room that opens something. No label on it: a little star twinkles there
  function hot(x, y, w, h, id, label, sx, sy) { return '<g class="ch-hot2" data-tap="' + id + '" tabindex="0" role="button" aria-label="' + label + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="24" fill="transparent"/>' + (sx === undefined ? '' : star4(sx, sy)) + '</g>'; }
  function pick(attr, label, x, y, w, h, art) { return '<g class="cr-pick" ' + attr + ' tabindex="0" role="button" aria-label="' + label + '"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" fill="transparent"/>' + art + '</g>'; }

  // ================================================================
  // THE DINNER KITCHEN: taco night
  // ================================================================
  var TEAM = [['cookNico', 'Nico', 206, '#DCEBFC', 424, ['stove', 'knife']], ['cookAmara', 'Amara', 600, '#EAE3FA', 706, ['knife', 'masher']], ['cookKenji', 'Kenji', 994, '#DCF3E6', 988, ['masher', 'stove']]];
  // what has to be done, and which skill is good for it
  var JOBS = { shrimp: ['Fry', 'the shrimp', 'stove'], avocado: ['Mash', 'the avocado', 'masher'], beans: ['Cook', 'the beans', 'stove'], cabbage: ['Cut', 'the cabbage', 'knife'], radish: ['Slice', 'the radish', 'knife'], cucumber: ['Slice', 'the cucumber', 'knife'] };
  var SKILL = { knife: 'cutting', masher: 'mashing', stove: 'the hot stove' }, FILL = { shrimp: 'Shrimp', avocado: 'Avocado', beans: 'Beans', cabbage: 'Cabbage', radish: 'Radish', cucumber: 'Cucumber' };
  function skillArt(k) { // 0,0 is the middle, about 84 wide
    return k === 'knife' ? at(0, 0, -38, solid('M-50 -12H12V12H-32Q-46 8 -50 -12Z', '#E4EAF3', flat('M-50 2H12V14H-36Z', '#BFCADB'), 4) + box(10, -12, 40, 16, 7, CORAL, 4)) :
      k === 'masher' ? line('M0 -42V4', 17) + line('M0 -40V0', 8, CORAL) + line('M-26 6H26M-20 6V22M20 6V22', 9) + line('M-26 6H26M-20 6V22M20 6V22', 2, '#E4EAF3') + solid('M-32 20H32V34Q32 38 28 38H-28Q-32 38 -32 34Z', '#E4EAF3', rect(-34, 30, 70, 10, '#BFCADB') + line('M-14 22V36M2 22V36M18 22V36', 3, '#8E9DB8'), 4) :
      line('M22 12L46 12', 15) + line('M22 12L46 12', 6, CORAL) + solid('M-46 2H26Q24 28 6 28H-26Q-44 28 -46 2Z', '#8E9DB8', flat('M4 0H30V32H-6Q8 20 4 0Z', '#74839F') + shine('M-37 12L-32 19', 4, .8), 4) + many([-26, -8, 10], function (x, i) { return line('M' + x + ' -10q-7 -8 0 -15t0 -13', 4.6, i === 1 ? '#F2A24E' : '#F59A90'); });
  }
  function badge(x, y, k, s, on) { return at(x, y, 0, dot(0, 0, 37, on ? YELLOW : PAPER, 4.4) + at(0, 0, 0, skillArt(k), .62), s || 1); }
  function bowlOf(k) { // a job that is done: a bowl with the food cut small
    if (k === 'tortilla') return at(12, -6, 0, FOOD.taco([]), .74) + at(-10, 14, 0, FOOD.taco([]), .74);
    return many([[-34, -2, -20], [-12, -16, 10], [14, -16, -12], [36, -2, 24], [-20, 4, 0], [22, 4, 16], [0, 0, -8]], function (p) { return at(p[0], p[1], p[2], bit(k), 1); }) + solid('M-56 2H56C56 26 38 46 20 46H-20C-38 46 -56 26 -56 2Z', '#FFFDF8', flat('M20 -4H62V50H-4Q32 28 20 -4Z', '#E4DDF0') + line('M-54 16Q0 30 54 16', 5, '#F59A90') + shine('M-44 12Q-42 26 -34 34', 4, 1), 4.4) + box(-60, -4, 120, 12, 6, '#FFFDF8', 4);
  }
  var MIXES = [['cabbage', 'shrimp', 'avocado', 'radish', 'beans'], ['cucumber', 'beans', 'radish', 'avocado', 'cabbage'], ['radish', 'avocado', 'shrimp', 'cabbage', 'cucumber']];
  function platter(full, w) { // the big plate for the family. 0,0 is the middle of the bottom
    var W = 178; return at(0, 0, 0, shadow(0, 2, W, 8, .16) + solid('M' + -W + ' -22H' + W + 'Q' + (W - 8) + ' 0 ' + (W - 44) + ' 0H' + (44 - W) + 'Q' + (8 - W) + ' 0 ' + -W + ' -22Z', '#8FB1EE', flat('M' + W * .4 + ' -30H' + (W + 6) + 'V6H' + W * .2 + 'Z', '#7196DC') + shine('M' + (24 - W) + ' -14H' + (70 - W), 4, .8)) + box(-W - 5, -30, 2 * W + 10, 12, 6, '#C5D7F8', 4) + many(range(full === true ? 4 : +full), function (i) { return at((i - 1.5) * 84, -76, 0, FOOD.taco(MIXES[i % 3]), .98); }), w / W);
  }
  function evening() { // the big window: the table outside, ready for the guests
    var x = 296, y = 44, w = 520, h = 300, m = x + w / 2; return box(x - 18, y - 18, w + 36, h + 36, 26, '#FFF9EE') + inside('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>', rect(x, y, w, h, 'url(#cr-dusk)') + '<circle cx="' + (x + 412) + '" cy="' + (y + 78) + '" r="54" fill="#FFF3B8" opacity=".45"/>' + dot(x + 412, y + 78, 36, '#FFEFA0', 0) + flat('M' + x + ' ' + (y + 150) + 'Q' + (x + 130) + ' ' + (y + 90) + ' ' + (x + 270) + ' ' + (y + 138) + 'T' + (x + w) + ' ' + (y + 120) + 'V' + (y + h) + 'H' + x + 'Z', '#BFE0B0') + line('M' + x + ' ' + (y + 150) + 'Q' + (x + 130) + ' ' + (y + 90) + ' ' + (x + 270) + ' ' + (y + 138) + 'T' + (x + w) + ' ' + (y + 120), 4) +
      line('M' + (x - 6) + ' ' + (y + 26) + 'Q' + (x + 130) + ' ' + (y + 62) + ' ' + m + ' ' + (y + 40) + 'T' + (x + w + 6) + ' ' + (y + 22), 3.4) + many([[70, 46], [160, 53], [250, 42], [340, 36], [440, 33]], function (p) { return dot(x + p[0], y + p[1] + 8, 7, '#FFF6CF', 3.4); }) +
      // the long table with a cloth, plates and flowers
      many([-150, 150], function (k) { return box(m + k - 7, y + 206, 14, 72, 4, '#D6A97A', 4); }) + many([-225, 225], function (k) { return box(m + k - 24, y + 214, 48, 12, 5, '#EBC79C', 4) + line('M' + (m + k - 16) + ' ' + (y + 226) + 'V' + (y + 276) + 'M' + (m + k + 16) + ' ' + (y + 226) + 'V' + (y + 276), 4.4); }) +
      solid('M' + (m - 190) + ' ' + (y + 156) + 'H' + (m + 190) + 'L' + (m + 206) + ' ' + (y + 214) + 'H' + (m - 206) + 'Z', '#FFFDF8', flat('M' + (m - 220) + ' ' + (y + 196) + 'H' + (m + 220) + 'V' + (y + 222) + 'H' + (m - 220) + 'Z', '#F9C0B6')) + many([-140, -70, 70, 140], function (k) { return oval(m + k, y + 156, 25, 6, '#DCE8FD', 3.4); }) + at(m, y + 156, 0, many([[-13, -34, CORAL], [13, -36, YELLOW], [0, -46, '#F8B4D0']], function (f) { return line('M0 -14L' + f[0] + ' ' + f[1], 3.4, '#6DB97C') + dot(f[0], f[1], 9, f[2], 3.4); }) + box(-11, -22, 22, 24, 6, '#A9D9FA', 3.6))) + box(x, y, w, h, 14, 'none');
  }
  function fridge() { return shadow(131, 628, 104, 9, .16) + box(54, 606, 26, 22, 6, '#7196DC') + box(182, 606, 26, 22, 6, '#7196DC') + solid('M66 196H196Q226 196 226 226V586Q226 616 196 616H66Q36 616 36 586V226Q36 196 66 196Z', '#A9C6F7', flat('M184 190H232V622H166Z', '#8DAFEC') + line('M36 350H226', 4.5) + shine('M60 220H110', 6, .85)) + line('M64 270V322M64 382V452', 15) + line('M64 270V322M64 382V452', 6.5, YELLOW) + at(146, 276, 7, box(-34, -28, 68, 56, 6, PAPER, 3.6) + at(0, 2, 0, FOOD.taco(), .34)); }
  function kitchen(J, A) {
    var done = J && J.served, C = root.ChefCool, P = C.spots.room;
    return C.room({ layer: 'back', foods: done ? [] : ['cabbage', 'avocado', 'cucumber', 'beans', 'shrimp', 'radish'] }) +
      many(TEAM, function (c, i) { return at(c[4], 474, 0, '<g class="ch-cook">' + person(c[0], done ? 'happy' : i === 0 ? 'worried' : 'smile', done ? 'cheer' : i ? '' : 'hold', false) + '</g>', 1.06); }) + C.room({ layer: 'counter' }) +
      (done ? at(P.platter[0], P.platter[1], 0, platter(true, 130)) : '') + many(TEAM, function (c) { return name(c[4], 712, c[1]); }) + at(126, 846, 0, '<g class="ch-owl" data-owl>' + owl(done ? 'proud' : 'smile') + '</g>', 1.02) + name(126, 886, 'Chef Marco') +
      (done ? hot(270, 610, 920, 240, 'jobs', 'Start again') + note(706, 786, 'Again', 'jobs') : hot(270, 610, 920, 240, 'jobs', 'Give out the jobs') + note(706, 786, 'Job list', 'jobs')) + hot(940, 120, 250, 190, 'apron', 'Dress up the team') + sign(1070, 296, 'Aprons', 'apron') + hot(20, 116, 220, 510, 'team', 'Open the fridge') + sign(130, 262, 'Fridge', 'team');
  }
  function slot(c, i, n) { return n === 4 ? [TEAM[c][2] + (i % 2 ? 46 : -122), 546 + Math.floor(i / 2) * 80, .52, 1] : n > 3 ? [TEAM[c][2] + (i % 3 - 1) * 104, 570 + Math.floor(i / 3) * 78, .52] : [TEAM[c][2] + (i - (n - 1) / 2) * 106, 608, n === 3 ? .6 : .7]; }
  function clock(x, y, min) { // the hands show the real time
    return dot(x, y, 58, CORAL) + dot(x, y, 46, PAPER, 4) + many(range(12), function (i) { return line('M' + x + ' ' + (y - 37) + 'v-3', 4, INK, ' transform="rotate(' + i * 30 + ' ' + x + ' ' + y + ')"'); }) + line('M' + x + ' ' + y + 'v-20', 7, INK, ' transform="rotate(' + (min / 2 + 180) + ' ' + x + ' ' + y + ')"') + line('M' + x + ' ' + y + 'v-32', 5, '#D9605F', ' transform="rotate(' + min * 6 + ' ' + x + ' ' + y + ')"') + dot(x, y, 5, INK, 0);
  }
  function bigClock(min, how) { // 0,0 is the middle. how: run, stop. The colored part is the time that is left until the guests come
    var end = JOBTASK.short ? 200 : 60, all = min + (JOBTASK.short ? 170 : 0), left = Math.max(0, Math.min(59.9, end - all)), a = all * 6 * Math.PI / 180, b = a + left * 6 * Math.PI / 180, r = 60, red = how === 'stop';
    function hand(d, w, l, c) { return '<g transform="rotate(' + d.toFixed(1) + ')">' + line('M0 8V' + -l, w + 4.4) + line('M0 6V' + (2 - l), w, c) + '</g>'; }
    return shadow(0, 92, 62, 7, .16) + many([-1, 1], function (s) { return at(s * 48, -66, s * 38, box(-20, -13, 40, 21, 10, red ? '#F28F86' : '#8FB1EE', 4.4) + line('M0 8V18', 7)); }) + line('M0 -78V-92', 9) + dot(0, -92, 7, YELLOW, 4) + line('M-52 66L-64 88M52 66L64 88', 12) + dot(0, 0, 82, red ? '#F28F86' : '#8FB1EE', 5.4) + shine('M-68 -20Q-60 -48 -34 -62', 6, .7) + dot(0, 0, 67, PAPER, 4.6) +
      (left > .5 ? '<path d="M0 0L' + (Math.sin(a) * r).toFixed(1) + ' ' + (-Math.cos(a) * r).toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + (left > 30 ? 1 : 0) + ' 1 ' + (Math.sin(b) * r).toFixed(1) + ' ' + (-Math.cos(b) * r).toFixed(1) + 'Z" fill="' + (red ? '#FBD0CA' : '#CDEBD6') + '"/>' : '') + many(range(12), function (i) { return '<g transform="rotate(' + i * 30 + ')">' + line('M0 -58V' + (i % 3 ? -53 : -48), i % 3 ? 4 : 6.4, i ? INK : '#E8685F') + '</g>'; }) + hand(all / 2 + 180, 7, 30, '#8E9DB8') + hand(all * 6, 5, 46, '#E8685F') + dot(0, 0, 7, YELLOW, 4);
  }
  function hour(min) { min = Math.floor(min); if (JOBTASK.short) min += 170; return (6 + Math.floor(min / 60)) + ':' + ('0' + min % 60).slice(-2); }
  function shelfSpot(i) { return [120 + i * 192, 74]; }
  // In a story the job list can be different. few: four jobs, and every cook is good at one thing. learn: Kenji wants to try the stove. short: the child takes the place of Amara
  var ALLTEAM = TEAM.map(function (t) { return t.slice(); }), JOBTASK = {};
  function teamFor(o) {
    JOBTASK = o || {}; TEAM.forEach(function (t, i) { ALLTEAM[i].forEach(function (x, n) { t[n] = x; }); });
    if (JOBTASK.few) [['stove'], ['knife'], ['masher']].forEach(function (l, i) { TEAM[i][5] = l; });
    if (JOBTASK.learn) TEAM[2][5] = ['masher'];
    if (JOBTASK.short) { TEAM[1][1] = 'You'; TEAM[1][5] = ['knife', 'masher', 'stove']; }
  }
  function heart(x, y, s) { return at(x, y, 0, solid('M0 16C-26 -2 -18 -22 -6 -18Q-1 -16 0 -11Q1 -16 6 -18C18 -22 26 -2 0 16Z', '#F4708A', flat('M4 -22H26V18H-4Q14 2 4 -22Z', '#D9566F') + shine('M-10 -9Q-9 -13 -5 -13', 3, .9), 3.6), s || 1); }
  function yourPlace(x, y) { // the child's own hat and apron are waiting there
    var W = root.ChefWear; return at(x, y, 0, line('M0 -190V-176', 9) + box(-70, -200, 140, 14, 7, '#D6A97A', 4.4) + at(0, -118, 0, W.hats[0].hung(), .86) + at(0, 20, 0, W.aprons[0].hung(), .92));
  }
  function jobsView() {
    var C = root.ChefCool;
    return C.wallJobs({ layer: 'back' }).replace(/<g transform="translate\((352|746)[^]*$/, '') + rect(0, 0, 1200, 330, '#BFDCD6') + line('M0 330H1200', 4) + many([60, 600, 1140], function (x) { return box(x - 9, 146, 18, 26, 6, '#C6D1E0', 4); }) + box(18, 130, 1164, 22, 9, '#C38E7C', 4.6) + shine('M40 137H190', 4, .5) + '<g class="cr-team"></g>' + C.wallJobs({ layer: 'front', boards: false }) +
      many(TEAM, function (t, i) { var c = '#F0C9A4', d = '#D0A27B'; return '<g class="cr-board" data-tray="' + i + '" tabindex="0" role="button" aria-label="Give it to ' + t[1] + '"><rect x="' + (t[2] - 190) + '" y="170" width="380" height="522" fill="transparent"/>' + box(t[2] - 178, 500, 356, 190, 26, d) + box(t[2] - 178, 490, 356, 190, 26, c) + '<rect class="cr-in" x="' + (t[2] - 165) + '" y="503" width="330" height="164" rx="18" fill="' + '#FBFCFD' + '" stroke="' + INK + '" stroke-width="3.6"/></g>'; }) + '<g class="cr-shelf"></g><g class="cr-clock"></g><g class="cr-things"></g><g class="cr-names" pointer-events="none">' + many(TEAM, function (t) { return box(t[2] - 136, 436, 272, 66, 18, PAPER) + words(t[2] - 58, 480, 34, t[1]) + many(t[5], function (k, i) { var n = t[5].length + (JOBTASK.learn && t[0] === 'cookKenji' ? 1 : 0); return badge(t[2] + (n > 2 ? 0 : n > 1 ? 44 : 78) + i * (n > 2 ? 50 : 58), 469, k, n > 2 ? .64 : .74); }) + (JOBTASK.learn && t[0] === 'cookKenji' ? badge(t[2] + 102, 469, 'stove', .74) + heart(t[2] + 122, 444, .9) : ''); }) + '</g><g class="cr-card2"></g><g class="cr-chef" data-owl></g><g class="cr-serve"></g><g class="ch-drag" pointer-events="none"></g>';
  }
  // ---- DRESS UP: a rack with finished aprons, hats and oven mitts. One tap and the cook wears it
  // the mirror: a dressing room mirror with lamps around it. In the glass you see the room behind the cook
  function mirror() {
    var IN = 'M140 786V304C140 -16 560 -16 560 304V786Z', OUT = 'M92 812V300C92 -84 608 -84 608 300V812Z', l = [], t, id = 'cr-glass';
    [410, 510, 610, 710].forEach(function (y) { l.push([116, y], [584, y]); });
    for (t = 0; t < 9; t++) { var u = .02 + t * .12, v = 1 - u; l.push([v * v * v * 116 + 3 * v * v * u * 116 + 3 * v * u * u * 584 + u * u * u * 584, v * v * v * 306 + 3 * v * v * u * -50 + 3 * v * u * u * -50 + u * u * u * 306]); }
    return '<g transform="translate(106 70) scale(.9)"><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9F7FC"/><stop offset=".5" stop-color="#CDE8F3"/><stop offset="1" stop-color="#DDF1F8"/></linearGradient>' +
      '<ellipse cx="356" cy="852" rx="300" ry="15" fill="' + INK + '" opacity=".16"/>' + many([-1, 1], function (n) { return solid('M' + (350 + n * 214) + ' 812h' + n * 54 + 'l' + n * 14 + ' 34h' + n * -82 + 'Z', '#C98553', '', 5); }) +
      solid(OUT, '#F6B5A8', flat('M430 -90H620V820H568V300C568 60 540 -20 430 -90Z', '#E48F88') + '<path d="M102 806V300C104 100 190 -8 330 -14" fill="none" stroke="#FFDCD3" stroke-width="7" stroke-linecap="round"/>', 5.6) +
      solid(IN, 'url(#' + id + ')', // the room in the glass, light and pale
        '<g opacity=".55">' + rect(130, 590, 440, 210, '#C9C6E0') + line('M130 590H570', 4, '#A9A6C6') + line('M130 690H570', 3, '#B9B6D3') + box(186, 214, 118, 150, 10, '#BFE0F4', 0) + rect(186, 214, 118, 150, 'none') + line('M186 224V354Q186 364 196 364H294Q304 364 304 354V224Q304 214 294 214H196Q186 214 186 224M245 214V364M186 290H304', 5, '#9DB9C9') + line('M404 392H560', 9, '#C3A58C') + box(424, 336, 40, 52, 8, '#F2C9BE', 0) + box(476, 322, 30, 66, 8, '#BCD9C4', 0) + box(516, 346, 34, 42, 8, '#F3DFA6', 0) + '</g>' +
        flat('M140 520L420 20H500L140 660Z', WHITE, .34) + flat('M140 730L548 40L560 90V120L170 786H140Z', WHITE, .2) + '<path d="M154 790V304C154 150 214 40 330 26" fill="none" stroke="#FFFFFF" stroke-width="7" opacity=".85" stroke-linecap="round"/><path d="M546 780V304C546 220 528 150 500 110" fill="none" stroke="#9CC3D6" stroke-width="8" opacity=".55" stroke-linecap="round"/>', 5.6) +
      many(l, function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="21" fill="#FFF0A8" opacity=".5"/>' + dot(p[0], p[1], 12, '#FFF6CF', 4) + dot(p[0] - 3.5, p[1] - 4, 3.4, WHITE, 0); }) +
      solid('M66 800H634Q644 800 644 810V826Q644 836 634 836H66Q56 836 56 826V810Q56 800 66 800Z', '#E9A06F', flat('M50 819H650V840H50Z', '#C98553') + line('M74 808H420', 4, '#FFD3AC'), 5.4) + '<ellipse cx="350" cy="776" rx="124" ry="11" fill="' + INK + '" opacity=".16"/></g><g class="cr-secret"></g>';
  }
  // what is already found of the secret outfit: apron, hat, mitts
  function secretSign(on, all) {
    return box(232, 836, 380, 58, 29, all ? '#FFE28A' : PAPER, 4.6) + words(326, 875, 26, 'Secret outfit') + many([['apron', 456], ['hat', 514], ['mitts', 572]], function (k) {
      var y = on[k[0]], c = y ? '#4FB07C' : '#D9D4E6';
      return dot(k[1], 865, 23, y ? '#DDF5E6' : '#F1EEF8', y ? 3 : 2.4) + at(k[1], 865, 0, k[0] === 'apron' ? shape('M-7 -13H7L8 -4Q13 -3 13 2V13H-13V2Q-13 -3 -8 -4Z', c, 2) : k[0] === 'hat' ? shape('M-10 5C-19 2 -16 -11 -8 -9C-6 -16 6 -16 8 -9C16 -11 19 2 10 5V12H-10Z', c, 2) : shape('M-7 13V2C-12 2 -13 -5 -8 -6C-8 -14 8 -14 9 -5V13Z', c, 2)) + (y ? '<g class="ch-land">' + dot(k[1] + 17, 848, 10, '#4FB07C', 2.2) + line('M' + (k[1] + 13) + ' 848l3 4l6 -7', 3, WHITE) + '</g>' : '');
    });
  }
  function apronView() {
    var W = root.ChefWear;
    function row(kind, list, y, size) { return many(list, function (o, i) { var x = 749 + i * 115; return pick('data-wear="' + kind + '" data-n="' + i + '"', o.name, x, y, 114, 112, '<rect class="cr-on" x="' + (x - 53) + '" y="' + (y - 53) + '" width="106" height="106" rx="24" fill="' + YELLOW + '"/><g class="ch-lift">' + at(x, y - 40, 0, o.hung(), size) + '</g>'); }); }
    return rect(0, 0, 1200, 900, '#BFDCD6') + rect(0, 760, 1200, 140, '#CFCBE2') + line('M0 830H1200', 3, '#B3AECD') + line('M0 760H1200') + '<g class="cr-who"></g><g class="cr-try">' + mirror() + '</g><g class="cr-apron"></g>' +
      '<g class="cr-choose">' + box(660, 40, 516, 820, 34, '#8FD9CC') + box(678, 58, 480, 784, 24, '#FFFEFB') + many([0, 1], function (n) { return box(694, 84 + n * 250, 448, 14, 7, '#D6A97A', 4) + rect(694, 0, 0, 0, INK); }) +
      many(W.aprons, function (o, i) { var x = 766 + (i % 3) * 152, y = 90 + Math.floor(i / 3) * 250; return pick('data-wear="apron" data-n="' + i + '"', o.name, x, y + 116, 150, 240, '<rect class="cr-on" x="' + (x - 71) + '" y="' + (y + 20) + '" width="142" height="206" rx="26" fill="' + YELLOW + '"/><g class="ch-lift">' + at(x, y + 6, 0, o.hung(), 1.02) + '</g>'); }) + line('M700 594H1136', 4, '#EBD5B4') + row('hat', W.hats, 656, .98) + row('mitts', W.mitts, 776, .98) + '</g>';
  }
  var LIKES = [{ l: [0, 4], t: 'long' }, { l: [3, 5], t: 'bright' }, { l: [0, 1, 4], t: 'neat' }]; // what each cook asked for

  // ================================================================
  // COOKING THE TACOS: warm a tortilla in the pan, fill it, put sauce on it, and the plate slides to the guest
  var GUESTS = [['grandma', 'Grandma'], ['malik', 'Malik'], ['momCurly', 'Lucia']], HAVE = ['shrimp', 'chicken', 'beans', 'cabbage', 'avocado', 'radish', 'cheese'], MEAT = ['shrimp', 'chicken'], SAUCES = ['salsa', 'lime', 'creamy'], SAUCENAME = { salsa: 'Tomato', lime: 'Lime', creamy: 'Yogurt' };
  FILL.chicken = 'Chicken'; FILL.cheese = 'Cheese';
  var PANAT = [212, 468], BOARDAT = [608, 520], PLATEAT = [1112, 602];
  function face(id, mood) { return root.KidventureKids.draw(id, { place: 'face', mood: mood || 'smile', mark: false }); }
  function guestX(i, n) { return n < 3 ? 150 + i * 580 : 108 + i * 392; }
  function eater(i, n, mood, arms, more) { return at(guestX(i, n), 214, 0, '<g class="ch-cook">' + person(GUESTS[i][0], mood, arms, false) + '</g>' + (more || ''), .96); }
  function orderCard(o, i, now, n) { // the wish of one guest, in pictures: the food and the sauce
    var c = i === now ? '#FFE98F' : PAPER, wide = n < 3, bx = guestX(i, n) + (wide ? 232 : 198), w = wide ? 132 : 98, all = o.want.map(function (k) { return FOOD[k](); }).concat(at(0, 0, 0, FOOD.bottle(o.sauce), 1)), m = all.length, P = wide ? (m === 3 ? [[-80, 0], [0, 0], [82, 0]] : [[-96, 0], [-33, 0], [36, 0], [97, 0]]) : m === 3 ? [[-42, -42], [42, -42], [0, 38]] : [[-42, -42], [42, -42], [-42, 40], [42, 40]], y = 170, h = wide ? 72 : 92;
    return '<g class="cr-order">' + solid('M' + (bx - w + 24) + ' ' + (y - h) + 'H' + (bx + w - 24) + 'Q' + (bx + w) + ' ' + (y - h) + ' ' + (bx + w) + ' ' + (y - h + 24) + 'V' + (y + h - 24) + 'Q' + (bx + w) + ' ' + (y + h) + ' ' + (bx + w - 24) + ' ' + (y + h) + 'H' + (bx - w + 24) + 'Q' + (bx - w) + ' ' + (y + h) + ' ' + (bx - w) + ' ' + (y + h - 24) + 'V' + (y + 34) + 'L' + (bx - w - 20) + ' ' + (y + 18) + 'L' + (bx - w) + ' ' + (y + 2) + 'V' + (y - h + 24) + 'Q' + (bx - w) + ' ' + (y - h) + ' ' + (bx - w + 24) + ' ' + (y - h) + 'Z', c, '', 4.4) +
      (i < now ? at(bx, y, 0, dot(0, 0, 44, '#A9E2BF', 4.4) + line('M-20 2L-6 16L21 -15', 9)) : many(all, function (art, k) { return at(bx + P[k][0], y + P[k][1], 0, art, wide ? (m > 3 ? .52 : .6) : .54); })) + '</g>';
  }
  function bin(x, y) { return at(x, y, 0, shadow(0, 0, 66, 8, .16) + solid('M-54 -142H54L44 -8Q43 0 34 0H-34Q-43 0 -44 -8Z', '#A9D8CC', flat('M22 -146H60V6H12Z', '#82BFB0') + line('M-24 -116L-18 -24M0 -116V-24M24 -116L18 -24', 5, '#5E9F90')) + '<g class="cr-lid">' + box(-64, -166, 128, 26, 12, '#C6EADF') + line('M-18 -168Q-18 -184 0 -184T18 -168', 5) + '</g>'); }
  // how the tortilla looks after some time: pale, golden, then dark
  function done_(h, side) { var v = h < .5 ? h * .9 : h < .84 ? .45 + (h - .5) * .6 : .66 + (h - .84) * 2.1; return side ? Math.max(.6, v) : v; }
  function smoke(x, y) { return '<g class="cr-smoke">' + many([[-34, 0, 20], [6, -26, 26], [40, 2, 18], [-8, -64, 20], [26, -92, 15]], function (p) { return '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="' + p[2] + '" fill="#8C8399" opacity=".5"/>'; }) + '</g>'; }
  function flame(x, y, s, i) { return at(x, y, 0, '<g class="cr-flame" style="animation-delay:-' + (i * .23).toFixed(2) + 's">' + solid('M-15 2C-22 -14 -8 -20 -8 -36C4 -30 6 -20 9 -14C12 -17 12 -21 11 -25C22 -14 22 -4 15 2Z', '#FFB35C', flat('M-7 4C-11 -6 -2 -10 -1 -19C8 -13 11 -4 7 4Z', '#FFE98F'), 3.4) + '</g>', s); }
  function stove() { // a small gas stove with an iron grate, two knobs and the bar that shows how brown it is
    return shadow(212, 640, 184, 9, .18) + many([64, 360], function (x) { return box(x - 15, 622, 30, 16, 5, '#5F6D8A', 4); }) + solid('M44 556H380Q392 556 392 568V616Q392 630 378 630H46Q32 630 32 616V568Q32 556 44 556Z', '#F7FAFE', rect(26, 612, 372, 22, '#CBD6E8') + flat('M340 550H398V636H316Z', '#DDE6F2') + shine('M50 566H120', 4.5, 1), 5) + box(24, 542, 376, 22, 9, '#8E9DB8', 4.8) + rect(30, 555, 364, 7, '#74839F') + many([112, 160, 212, 264, 312], function (x, i) { return flame(x, 545, i % 2 ? .82 : .96, i); }) +
      line('M52 542V524H372V542M132 524V542M292 524V542', 10) + line('M52 542V524H372V542M132 524V542M292 524V542', 3.4, '#8794AE') +
      '<g class="cr-bar">' + box(74, 578, 280, 28, 14, '#FDF1CF', 4) + rect(214, 580, 73, 24, '#A5DE94') + rect(315, 580, 26, 24, '#F39A8E') + line('M214 580V604M287 580V604M315 580V604', 2.6) + '</g><g class="cr-hand" transform="translate(74 0)">' + solid('M0 576L-14 556H14Z', YELLOW, '', 4.4) + line('M0 576V608', 5.4) + '</g>';
  }
  function boardTop() { // the wooden board, seen from the front and a little from above
    return shadow(608, 640, 186, 9, .16) + solid('M470 448H746Q756 448 760 458L802 604V620Q802 634 788 634H428Q414 634 414 620V604L456 458Q460 448 470 448Z', '#F2D3A8', rect(408, 606, 400, 34, '#D9AE79') + line('M500 470Q480 530 466 590M560 460Q552 480 548 500M690 460Q716 540 726 596M640 588Q646 594 644 602', 3.4, '#E3BD8C') + flat('M740 440L808 610H770L716 440Z', '#E6C08F') + shine('M480 462H556', 5, .85), 5) + line('M416 606H800', 3.6, '#B98A5A') + dot(778, 596, 0, INK, 0);
  }
  function plateArt2(s) { return at(0, 0, 0, shadow(0, 14, 80, 8, .16) + oval(0, 0, 82, 21, '#8FB1EE', 4.8) + '<ellipse cx="0" cy="-3" rx="78" ry="17" fill="#C5D7F8"/><ellipse cx="0" cy="-1" rx="56" ry="11" fill="#FFFDF8"/>' + many([-66, -44, 44, 66], function (x) { return dot(x, Math.abs(x) > 50 ? -3 : 7, 3, '#7196DC', 0); }) + shine('M-68 -6Q-56 -14 -36 -16', 4, 1), s || 1); }
  // The open tortilla on the board. What goes in lies there in a pile, always in the same places
  var PILE = [[-96, 2], [-74, -16], [-48, 6], [-26, -20], [2, 8], [24, -18], [50, 4], [74, -14], [96, 0], [-62, 22], [-8, 26], [40, 24], [-86, -6], [12, -4], [64, 18]];
  function open_(list, sauce, flow) { // flow: how much of the sauce is on it already, 0 to 1
    var n = list.length, zig = 'M-112 4L-88 -26L-64 24L-38 -30L-12 28L14 -30L40 26L64 -26L88 20L110 -4'; // the sauce goes to and fro
    return at(0, 0, 0, root.ChefPan.tortilla(.6, .5, 158)) + many(list, function (k, l) { return many(range(n > 3 ? 6 : 7), function (i) { var p = PILE[(i * 2 + l * 5) % 15]; return at(p[0] * (1 - l * .06), p[1] - l * 7, (i * 67 + l * 40) % 90 - 45, bit(k), 1.24); }); }) + (sauce ? at(0, -8 - n * 5, 0, flow === undefined ? root.ChefFood.drizzle(zig, sauce, 11) : root.ChefFood.drizzle(zig, sauce, 11).replace(/<path /g, function (m) { return '<path pathLength="1" stroke-dasharray="' + flow.toFixed(3) + ' 2" '; }).replace(/stroke-dasharray="14 26"/, ''), 1) : '');
  }
  function bitten(art, n) { // a taco with one or two bites out of it, at the top left
    if (!n) return art; var id = 'cr-b' + (++clips), B = [[-52, -44, 30], [-22, -56, 27]].slice(0, n), rim = many([[-58, -14, 9], [-40, -20, 9], [-28, -32, 9]].concat(n > 1 ? [[-18, -26, 9], [0, -36, 9], [6, -50, 8]] : []), function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; });
    function hole(k, less) { return '<mask id="' + id + k + '"><rect x="-90" y="-90" width="180" height="180" fill="#FFF"/><g fill="#000"' + (less ? '' : ' stroke="#000" stroke-width="9"') + '>' + many(B, function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }) + rim + '</g></mask>'; }
    return hole('a', 1) + hole('b') + '<filter id="' + id + 'f"><feFlood flood-color="' + INK + '"/><feComposite in2="SourceAlpha" operator="in"/></filter><g mask="url(#' + id + 'a)"><g filter="url(#' + id + 'f)">' + art + '</g></g><g mask="url(#' + id + 'b)">' + art + '</g>';
  }
  function cookView(n) {
    return '<g class="cr-cam">' + root.ChefCool.wallCook({ layer: 'back' }) + '<g class="cr-orders"></g>' + root.ChefCool.wallCook({ layer: 'front', tray: false }) + '<g class="cr-guestnames"></g>' + boardTop() +
      '<g data-pan tabindex="0" role="button" aria-label="The hot pan"><rect x="24" y="394" width="390" height="244" fill="transparent"/>' + stove() + '<g class="ch-lift">' + at(PANAT[0], PANAT[1] - 12, 0, root.ChefPan.pan(244, 62, 172), .8) + '</g></g><g class="cr-onpan" pointer-events="none"></g>' +
      '<g class="cr-sauces"></g><g class="cr-taco"></g><g class="cr-plate"></g>' +
      '<g class="cr-bin" data-bin tabindex="0" role="button" aria-label="The bin"><rect x="14" y="650" width="172" height="244" fill="transparent"/>' + bin(100, 872) + words(100, 676, 28, 'Bin') + '</g>' + box(200, 652, 976, 232, 30, '#F6F9FD') + rect(216, 872, 944, 7, '#D3DDEA') + box(216, 668, 944, 200, 22, '#FFFAFC') + '<g class="cr-bowls"></g><g class="cr-act2" pointer-events="none"></g></g><g class="ch-drag" pointer-events="none"></g>';
  }
  // THE EVENING OUTSIDE: the terrace of the restaurant. Everybody sits at the table and eats what the child made
  function leaves(list, c, d, l) { // a soft round bush or treetop: [x, y, r]
    var all = function (k, col, dx, dy) { return many(list, function (p) { return '<circle cx="' + (p[0] + dx) + '" cy="' + (p[1] + dy) + '" r="' + (p[2] * k).toFixed(1) + '" fill="' + col + '"/>'; }); };
    return many(list, function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] + 5) + '" fill="' + INK + '"/>'; }) + all(1, d, 0, 0) + all(.86, c, -p5(list), -6) + many(list, function (p, n) { return n % 2 ? '' : line('M' + (p[0] - p[2] * .5) + ' ' + (p[1] - p[2] * .3) + 'q' + p[2] * .14 + ' ' + -p[2] * .26 + ' ' + p[2] * .42 + ' ' + -p[2] * .3, 6, l); });
  }
  function p5(list) { return list.length > 4 ? 8 : 4; }
  function blossom(x, y, r, c) { return many(range(5), function (n) { var a = n * 1.257 + x; return dot((x + Math.cos(a) * r * .72).toFixed(1), (y + Math.sin(a) * r * .72).toFixed(1), r * .56, c, 3.4); }) + many(range(5), function (n) { var a = n * 1.257 + x; return dot((x + Math.cos(a) * r * .6).toFixed(1), (y + Math.sin(a) * r * .6).toFixed(1), r * .5, c, 0); }) + dot(x, y, r * .36, '#FFE07A', 2.6); }
  function planter(x, y, w, c) { // a flower box that stands on the wall
    var n = Math.round(w / 34); return shadow(x, y + 3, w / 2, 5, .16) + leaves(range(n).map(function (i) { return [x - w / 2 + 18 + i * (w - 36) / (n - 1), y - 46 - (i % 2) * 9, 23]; }), '#9BD2A2', '#7DBD8B', '#C5EBC4') + many(range(n), function (i) { return blossom(x - w / 2 + 22 + i * (w - 44) / (n - 1), y - 52 - (i % 2 ? 16 : -2), 12, ['#F9A8B4', '#FFFDF8', '#F9C4D6'][i % 3]); }) + box(x - w / 2, y - 36, w, 38, 9, c || '#F2B79B') + rect(x - w / 2 + 5, y - 10, w - 10, 9, '#D99478') + shine('M' + (x - w / 2 + 14) + ' ' + (y - 25) + 'h' + w * .3, 4, .7);
  }
  function chair(x) { return solid('M' + (x - 128) + ' 700V458Q' + (x - 128) + ' 414 ' + (x - 84) + ' 414H' + (x + 84) + 'Q' + (x + 128) + ' 414 ' + (x + 128) + ' 458V700Z', '#EDBE93', rect(x + 96, 400, 40, 310, '#D79F72') + box(x - 98, 446, 196, 270, 22, '#FBE0C2', 4.4) + many([-60, -20, 20, 60], function (k) { return line('M' + (x + k) + ' 450V700', 4, '#E3B48A'); }) + shine('M' + (x - 114) + ' 540V466Q' + (x - 114) + ' 432 ' + (x - 84) + ' 429', 5, .8)); }
  function house() { // the edge of the restaurant: a warm wall, a lit window with shutters, the awning
    var x = 24, y = 236, w = 126, h = 190;
    return solid('M-20 -20H196V700H-20Z', '#FFF0D8', rect(150, -20, 60, 720, '#F5DDBB') + many([[166, 210, 34], [150, 470, 40], [-8, 478, 34], [172, 540, 26]], function (b) { return box(b[0], b[1], b[2], 15, 4, '#F6D5B4', 0) + rect(b[0], b[1] + 12, b[2], 3, '#E9BE97'); })) +
      solid('M' + x + ' ' + (y + h) + 'V' + (y + 50) + 'Q' + x + ' ' + y + ' ' + (x + w / 2) + ' ' + y + 'T' + (x + w) + ' ' + (y + 50) + 'V' + (y + h) + 'Z', '#FFE9A6', '<circle cx="' + (x + w / 2) + '" cy="' + (y + 96) + '" r="74" fill="#FFF8DC"/>' + flat('M' + x + ' ' + (y - 10) + 'H' + (x + 40) + 'Q' + (x + 34) + ' ' + (y + 90) + ' ' + (x - 4) + ' ' + (y + 128) + 'Z', '#F9C4D6') + flat('M' + (x + w) + ' ' + (y - 10) + 'H' + (x + w - 40) + 'Q' + (x + w - 34) + ' ' + (y + 90) + ' ' + (x + w + 4) + ' ' + (y + 128) + 'Z', '#F3AFC6')) + line('M' + (x + w / 2) + ' ' + y + 'V' + (y + h) + 'M' + x + ' ' + (y + 104) + 'H' + (x + w), 5, '#FFFDF8') + line('M' + (x + w / 2) + ' ' + y + 'v0', 1) +
      '<path d="M' + x + ' ' + (y + h) + 'V' + (y + 50) + 'Q' + x + ' ' + y + ' ' + (x + w / 2) + ' ' + y + 'T' + (x + w) + ' ' + (y + 50) + 'V' + (y + h) + 'Z" fill="none" stroke="' + INK + '" stroke-width="5"/>' + planter(x + w / 2, y + h + 34, 152, '#8FB1EE') +
      solid('M-20 92H206L232 172Q216 196 198 172Q180 196 162 172Q144 196 126 172Q108 196 90 172Q72 196 54 172Q36 196 18 172Q0 196 -20 172Z', '#FFFDF8', many(range(4), function (k) { return flat('M' + (-6 + k * 58) + ' 80H' + (22 + k * 58) + 'L' + (38 + k * 62) + ' 200H' + (2 + k * 62) + 'Z', '#F9A8B4'); }) + rect(-20, 160, 260, 40, INK, .06)) + rect(-20, 78, 230, 16, '#D9A06B') + line('M-20 78H210V94H-20', 4.8);
  }
  function bigTree() { // it holds the other end of the lights
    return solid('M1098 700Q1120 520 1096 330L1064 250L1094 236L1122 296L1150 210H1190L1168 330Q1160 520 1186 700Z', '#D9AE86', flat('M1140 200H1210V710H1146Q1128 520 1140 200Z', '#BF8F68') + line('M1112 640Q1124 560 1116 480M1124 420V372', 4, '#B98A63')) + leaves([[1010, 96, 60], [1086, 168, 66], [1190, 178, 70], [1100, 52, 84], [1200, 60, 80], [1024, 26, 62], [1120, 120, 84], [1130, 96, 70]], '#A9DBAE', '#86C595', '#D3F2CF');
  }
  function dinnerTable(T) {
    var n = T.plates.length, X = function (i) { return n < 2 ? 600 : n < 3 ? 350 + i * 500 : 230 + i * 370; }, side = n === 1 ? 930 : 600;
    return '<defs><linearGradient id="cr-eve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDC6F0"/><stop offset=".5" stop-color="#FBD3CF"/><stop offset="1" stop-color="#FFF0C9"/></linearGradient></defs>' + rect(0, 0, 1200, 560, 'url(#cr-eve)') +
      // far away: the sun goes down behind the hills, a few houses have their lights on
      '<circle cx="600" cy="372" r="150" fill="#FFF6D3" opacity=".5"/><circle cx="600" cy="372" r="104" fill="#FFF6D3" opacity=".65"/>' + dot(600, 372, 66, '#FFE79A', 0) + flat('M0 430Q180 330 380 408Q560 338 760 402Q960 330 1200 410V600H0Z', '#CBD9E4') + flat('M0 480Q220 404 470 456Q700 398 900 452Q1060 420 1200 462V620H0Z', '#BFE0C4') +
      many([[536, 446, 34, '#FFFDF8', '#F6B7A8'], [576, 438, 42, '#FFF0D8', '#F2A596'], [628, 444, 34, '#FFFDF8', '#B9C6EC']], function (h) { var x = h[0], y = h[1], w = h[2]; return rect(x, y - 30, w, 34, h[3]) + flat('M' + (x - 5) + ' ' + (y - 29) + 'L' + (x + w / 2) + ' ' + (y - 54) + 'L' + (x + w + 5) + ' ' + (y - 29) + 'Z', h[4]) + rect(x + w / 2 - 5, y - 21, 10, 13, '#FFD772'); }) + flat('M180 548Q420 462 600 452Q800 458 1060 548Z', '#AED7B5') +
      // the low wall around the terrace
      solid('M-20 548H1220V720H-20Z', '#FBE9D6', many(range(24), function (i) { var r = i % 2, x = Math.floor(i / 2) * 112 - (r ? 56 : 0); return box(x, 574 + r * 38, 104, 32, 10, ['#F6DAC0', '#F9E2CC', '#F3D3B8'][i % 3], 0); })) + box(-20, 534, 1240, 26, 8, '#FFF7EC') + rect(-20, 550, 1240, 7, '#EBCDB0') +
      (n === 3 ? '' : planter(side === 600 ? 600 : 960, 536, 170)) + house() +
      bulbs('M206 96Q420 214 640 176T1020 112', [[290, 133], [390, 163], [500, 178], [610, 179], [720, 164], [830, 143], [925, 127]]) + bigTree() +
      many(GUESTS.slice(0, n), function (g, i) { return chair(X(i)) + at(X(i), 392, 0, '<g class="ch-cook">' + person(g[0], i === 1 ? 'excited' : 'happy', 'cheer', false) + '</g>', 1.62); }) +
      // the table, seen a little from above: a cloth with soft checks that get bigger towards us
      solid('M-20 640H1220V920H-20Z', '#FFFDF8', many(range(17), function (i) { var a = i - 8.25; return i % 2 ? flat('M' + (600 + a * 82) + ' 640H' + (600 + (a + 1) * 82) + 'L' + (600 + (a + 1) * 104) + ' 920H' + (600 + a * 104) + 'Z', '#BFD6F6').replace('<path', '<path opacity=".55"') : ''; }) + many([[640, 24], [694, 34], [766, 40], [852, 52]], function (r) { return rect(0, r[0], 1200, r[1], '#BFD6F6', .5); }) + rect(0, 636, 1200, 16, INK, .08)) + line('M0 640H1200') +
      (n === 3 ? '' : shadow(side, 808, 58, 8, .15) + at(side, 806, 0, pitcher(), 1.3) + many(n === 1 ? [398] : [146, 1056], function (k) { return at(k, 800, 0, shadow(0, 2, 26, 5, .14) + solid('M-25 -66H25L20 -6Q19 0 12 0H-12Q-19 0 -20 -6Z', '#F1F9FF', flat('M-30 -44H30V6H-30Z', '#FFD9A0') + flat('M8 -70H30V6H4Z', INK, .07) + dot(-4, -24, 8, '#FFB65C', 0) + shine('M-16 -56V-22', 4, .9), 4.4), 1.2); })) +
      many(T.plates, function (l, i) { return at(X(i), 826, 0, shadow(0, 8, 160, 14, .16) + oval(0, -16, 158, 40, '#8FB1EE', 5) + '<ellipse cx="0" cy="-20" rx="150" ry="34" fill="#C5D7F8"/>' + oval(0, -20, 116, 24, '#FFFDF8', 3.6) + '<g class="ch-land">' + at(0, -84, 0, FOOD.taco(l.fill, l.sauce), 1.42) + '</g>'); });
  }
  function pitcher() { return line('M30 -92Q66 -88 58 -52Q54 -32 34 -28', 15) + line('M30 -92Q66 -88 58 -52Q54 -32 34 -28', 6, '#DDEBF8') + solid('M-34 -114H34L38 -14Q38 0 24 0H-24Q-38 0 -38 -14Z', '#EEF6FC', flat('M-37 -74H37L40 6H-40Z', '#FFD9A0') + flat('M16 -118H46V6H6Z', INK, .08) + dot(-10, -52, 13, '#FFB65C', 3.4) + line('M-10 -63V-41M-21 -52H1', 2.4, '#FFE3B8') + dot(14, -26, 11, '#FFB65C', 3.4) + shine('M-24 -100V-30', 5, .9), 4.6); }

  // ================================================================
  // THE ICE CREAM TRUCK
  // ================================================================
  var STEEL = '#DDE4F2';
  function cone(s) { return at(0, 0, 0, solid('M-34 -96H34L6 -6Q0 2 -6 -6Z', '#F3BE7E', flat('M8 -100H40L4 6H-4Z', '#DD9F5C') + line('M-40 -70L20 -10M-20 -100L30 -50M40 -70L-20 -10M20 -100L-30 -50', 3, '#C98B48')) + solid('M-44 -98C-54 -136 -24 -158 0 -156C28 -158 54 -132 44 -98Q34 -86 24 -96Q12 -84 0 -96Q-12 -84 -24 -96Q-34 -86 -44 -98Z', '#F9B9D2', flat('M14 -160C40 -130 30 -104 10 -88H56V-160Z', '#EE98B9') + shine('M-32 -118Q-28 -138 -12 -144', 6, .9)) + dot(4, -164, 13, '#EC5F74'), s); }
  function coneStand(empty) { return at(0, 0, 0, many([-34, 0, 34], function (x) { return empty ? '' : at(x, 0, 0, cone(.42)); }) + solid('M-60 -36H60V-20H-60Z', '#EBC79C', '', 4) + many([-34, 0, 34], function (x) { return oval(x, -36, 11, 4, '#9C7142', 3.2); }) + line('M-50 -20V0M50 -20V0', 11) + line('M-50 -20V0M50 -20V0', 4, '#EBC79C')); }
  var TASTE = { icecream: ['Ice cream', '#FFF0D6', 1], milk: ['Milk', '#FFFFFF', 1], oatmilk: ['Oat milk', '#F6E7CC', 1], coconutmilk: ['Coconut milk', '#FFFDF6', 1], yogurt: ['Yogurt', '#FFE6EE', 1], ice: ['Ice', '#E4F4FC', .5], banana: ['Banana', '#FFE58F', 3], strawberry: ['Strawberry', '#FB9FB0', 4], mango: ['Mango', '#FFBE5C', 4], pineapple: ['Pineapple', '#FFD468', 3], kiwi: ['Kiwi', '#B5DC7C', 4], blueberries: ['Blueberries', '#8F98E0', 4], peach: ['Peach', '#FFBC88', 3], watermelon: ['Watermelon', '#FA8F96', 3], chocolate: ['Chocolate', '#A87355', 4], peanutbutter: ['Peanut butter', '#D9A566', 3], cookies: ['Cookies', '#CFA070', 2], honey: ['Honey', '#FFCB5C', 1.5] };
  var MILKS = ['milk', 'oatmilk', 'coconutmilk'], DROPS = ['ice', 'icecream', 'yogurt', 'blueberries', 'honey', 'peanutbutter'], FRUIT = ['banana', 'strawberry', 'mango', 'pineapple', 'kiwi', 'blueberries', 'peach', 'watermelon'], HASMILK = ['milk', 'icecream', 'yogurt', 'chocolate', 'cookies'];
  function isMilk(k) { return MILKS.indexOf(k) >= 0; }
  function foodArt(k) { return root.ChefShake.food[k](); }
  // everybody who may come to the truck. Four of them stand in line, other ones every time
  var PEOPLE = [
    { id: 'bao', who: 'Milo', cup: 'paper', wish: ['cold', 'sweet'], hello: 'Hi! I’m riding my scooter around the lake. What can I take with me?', ask: 'Something cold with {F}, please! And I can only hold it with one hand.', yes: 'Mmm, cold and sweet! And now I can ride on.', end: 'I can hold it with one hand. This is even better than a cone!' },
    { id: 'grandpa', who: 'Grandpa', cup: 'glass', wish: ['nomilk', 'fruity'], hello: 'Hello! It’s my turn. Milk makes my tummy hurt. Is there anything for me?', ask: 'A shake with {F}, please, but without milk.', sit: 'I’ll sit down here.', free: true, yes: 'So fruity, and no milk! I’ll enjoy it.', end: 'And no milk! I haven’t had one in years.' },
    { id: 'yara', who: 'Yara', cup: 'bowl', wish: ['nonuts', 'choc'], hello: 'Hi! I’d love something for my brother and me. But no nuts, please!', ask: 'A smoothie bowl with {F}, please, for me and my brother! But no nuts. They make me sick.', yes: 'Yes, chocolate! My brother and I want to eat it together.', end: 'It’s big enough for both of us, and I can eat all of it!' },
    { id: 'zuri', who: 'Zuri', cup: 'paper', wish: ['cold', 'fruity'], hello: 'I ran all the way here, and I’m so hot! Do you have anything for me?', ask: 'Something cold with {F}, please. I have to run on in a minute!', yes: 'That’s just what I need! Now I have to go on.', end: 'Now I’ll be the fastest one today!' },
    { id: 'luna', who: 'Luna', cup: 'glass', wish: ['nomilk', 'sweet'], hello: 'Hello. I brought my book. I can’t have milk, is that a problem?', ask: 'A shake with {F}, please, but without milk. I’ll sit here and read my book.', yes: 'So sweet, and no milk. Now I can sit down and read.', end: 'A good book and a good shake. I’m staying here!' },
    { id: 'diego', who: 'Diego', cup: 'bowl', wish: ['cold', 'choc'], hello: 'My sister and I want the same thing, and we only have money for one!', ask: 'A cold smoothie bowl with {F}, please. My sister and I share it!', yes: 'Cold and chocolatey! My sister is already waiting.', end: 'Half for me, half for my sister. Well... almost half!' },
    { id: 'nana', who: 'Nana', cup: 'glass', wish: ['nonuts', 'fruity'], hello: 'Good day! I have all the time in the world. But I can’t eat nuts.', ask: 'A shake with {F}, please, and no nuts.', sit: 'I’ll sit here and look at the people.', free: true, yes: 'It smells like summer!', end: 'It tastes like the garden I had as a girl.' },
    { id: 'tama', who: 'Tama', cup: 'paper', wish: ['nomilk', 'cold'], hello: 'Hi! I’m on my way to fix a bike. Do you have anything without milk?', ask: 'Something cold without milk, please. I need to take it with me.', yes: 'Nice and cold, and no milk! I have to go and fix that bike.', end: 'That bike will be ready in no time!' }
  ], STRAWS = [['striped', 'Striped'], ['bendy', 'Bendy'], ['spiral', 'Curly'], ['dotted', 'Dotted']], HOW = { paper: 'carry', glass: 'sit', bowl: 'share' }, PICTURE = { choc: 'chocolate' };
  // these three only come in a story
  var MORE = [
    { id: 'noor', who: 'Noor', cup: 'glass', wish: ['nomilk', 'fruity'], hello: 'Hi! Milk makes my tummy hurt.', ask: 'Can I have a shake with {F}, please? But no milk!', sit: 'I’ll drink it right here.', free: true, yes: 'So fruity, and no milk!', end: 'And no milk at all!' },
    { id: 'momCurly', who: 'Lucia', cup: 'paper', wish: ['nonuts', 'fruity'], hello: 'Hi! I can’t have nuts.', ask: 'A shake with {F}, please, and no nuts.', sit: 'I’ll sit down right here.', free: true, yes: 'Fresh fruit, and no nuts!', end: 'And you know exactly what’s in it!' }];
  function byId(id) { return PEOPLE.concat(MORE).filter(function (p) { return p.id === id; })[0]; }
  function newLine() { // four people who need different things
    for (var l, i = 0; i < 80; i++) { l = PEOPLE.map(function (p) { return [Math.random(), p]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 4).map(function (p) { return p[1]; }); if (['paper', 'glass', 'bowl'].every(function (c) { return l.some(function (p) { return p.cup === c; }); }) && ['nomilk', 'nonuts'].every(function (w) { return l.some(function (p) { return p.wish[0] === w; }); })) break; }
    return l;
  }
  function skinOf(id) { return root.KidventureKids.look(id).skin; }
  // what a guest can ask for on top: how they say it, and how it stands on the note. It always fits what they may eat
  var ONTOP = { cherry: ['a cherry', 'A cherry|on top'], berries: ['berries', 'Berries|on top'], cream: ['cream', 'Cream|on top'], sprinkles: ['sprinkles', 'Sprinkles|on top'], mint: ['mint', 'Mint|on top'], coconutflakes: ['coconut', 'Coconut|on top'], sauce: ['chocolate sauce', 'Choco sauce|on top'] }, lastWant = '';
  function wantOf(p) { var l = Object.keys(ONTOP).filter(function (k) { return k !== lastWant && !(k === 'sauce' && p.wish[0] === 'nomilk'); }); lastWant = l[Math.floor(Math.random() * l.length)]; return lastWant; }
  // and which fruit they ask for: two of them, or one. Other ones every time
  var lastFruit = [];
  function fruitsOf(p) { if (p.wish.indexOf('choc') >= 0) return ['chocolate', Math.random() < .5 ? 'banana' : 'strawberry']; var n = p.wish.indexOf('fruity') >= 0 ? 2 : p.wish.indexOf('sweet') >= 0 ? 1 : 0; if (!n) return []; lastFruit = FRUIT.filter(function (k) { return lastFruit.indexOf(k) < 0; }).map(function (k) { return [Math.random(), k]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, n).map(function (x) { return x[1]; }); return lastFruit; }
  function fruitWords(l) { return l.map(function (k) { return TASTE[k][0].toLowerCase(); }).join(' and '); }
  // Every guest keeps what they need (no milk, no nuts, cold). The rest is new every time: which fruit, which cup, what on top, which straw.
  // Some of it can be "any": then the child chooses. At least one thing is always free and at least one is not
  function orderOf(p, o) {
    var any = function (k) { return Math.random() < k; }, x = Object.assign({}, p), bowl = p.cup === 'bowl', choc = p.wish.indexOf('choc') >= 0;
    if (o && o.fruits) { x.fruits = o.fruits; x.wish = [/^no/.test(p.wish[0]) ? p.wish[0] : 'cold', 'sweet']; x.ask = 'A shake with {F}, please!'; } else x.fruits = fruitsOf(p);
    x.count = x.fruits.length; x.want = wantOf(p); x.straw = STRAWS[Math.floor(Math.random() * 4)][0];
    if (x.free) x.cup = any(.34) ? 'any' : any(.5) ? 'paper' : 'glass';
    if (x.count && !choc && !(o && o.fruits) && any(.2)) x.fruits = [];
    if (any(.4)) x.want = ''; if (any(.5)) x.straw = '';
    if (x.cup !== 'any' && x.want && (x.straw || bowl) && (x.fruits.length || !x.count)) { if (bowl || any(.5)) x.want = ''; else x.straw = ''; }
    if (!x.fruits.length && x.count && !x.want && !x.straw && x.cup === 'any') x.want = wantOf(p);
    x.ask = x.ask.replace('{F}', x.fruits.length ? fruitWords(x.fruits) : x.count > 1 ? 'any two fruits' : 'any fruit') + (x.free && x.cup === 'glass' ? ' ' + x.sit : x.free && x.cup === 'paper' ? ' I’ll take it with me.' : '');
    return x;
  }
  var TOPS = [['cream', 'Whipped cream'], ['sprinkles', 'Sprinkles'], ['sauce', 'Choco sauce'], ['crumbs', 'Cookie bits'], ['berries', 'Berries'], ['cherry', 'Cherry'], ['mint', 'Mint'], ['coconutflakes', 'Coconut']], TOPORDER = ['cream', 'sauce', 'sprinkles', 'crumbs', 'coconutflakes', 'berries', 'mint', 'cherry'];
  function shakeColor(list) { // every food gives its own colour, fruit more than milk. Mixed colours stay fresh and don't turn grey
    var n = 0, c = [0, 0, 0], strong = 0; list.forEach(function (k) { var w = TASTE[k][2], v = [1, 3, 5].map(function (p) { return parseInt(TASTE[k][1].substr(p, 2), 16); }); n += w; strong += w * (Math.max.apply(0, v) - Math.min.apply(0, v)); v.forEach(function (x, i) { c[i] += x * w; }); });
    n = n || 1; c = c.map(function (v) { return v / n; }); var top = Math.max.apply(0, c), now = top - Math.min.apply(0, c), more = Math.min(3, Math.max(1, strong / n * .85 / (now || 1)));
    return 'rgb(' + c.map(function (v) { return Math.round(Math.max(0, top - (top - v) * more)); }).join(',') + ')';
  }
  function piece(k) { return root.ChefShake.piece[k](); } // one small piece, after cutting
  function jugOf(list, base) { // what is in the blender: the part that is blended already, milk, and new pieces on top
    if (base === true) base = list.length; var fresh = list.slice(base), milk = fresh.filter(isMilk).length, solids = fresh.filter(function (k) { return !isMilk(k); }), h = base ? Math.min(176, 44 + base * 28) : 0, level = Math.min(208, h + milk * 40), c = shakeColor(list.slice(0, base));
    function pool(y, col, o) { return '<path d="M-90 ' + y + 'Q-44 ' + (y - 14) + ' 0 ' + y + 'T90 ' + y + 'V-90H-90Z" fill="' + col + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
    function top(y) { return line('M-90 ' + y + 'Q-44 ' + (y - 14) + ' 0 ' + y + 'T90 ' + y, 5, '#C3CCE4'); }
    return (milk && base ? pool(-104 - level, '#FFFDF6') + top(-104 - level) : '') + (base ? pool(-104 - h, c) + flat('M20 -340H90V-90H4Z', INK, .05) + many([[-34, -150, 7], [10, -170, 5], [30, -134, 6], [-8, -128, 4]], function (p) { return dot(p[0], p[1], p[2], WHITE, 0).replace('/>', ' opacity=".6"/>'); }) : '') +
      many(solids, function (k, n) { return many([-1, 0, 1], function (i) { var p = seat(n, i, h); return at(p[0], p[1], (n * 50 + i * 40) % 60, piece(k)); }); }) + (milk && !base ? pool(-104 - level, '#FFFDF6', .8) + top(-104 - level) : '');
  }
  function seat(n, i, h) { return [i * 38 + (n % 2 ? 8 : -6), -126 - h - n * 34 + (i ? 0 : -6)]; }
  function blender(list, base, s) { // 0,0 is the middle of the bottom
    return at(0, 0, 0, shadow(0, 2, 104, 11, .16) + line('M78 -292H112Q126 -292 122 -276L108 -196Q104 -182 90 -182H70', 21) + line('M78 -292H112Q126 -292 122 -276L108 -196Q104 -182 90 -182H70', 11, '#D9EEF9') +
      solid('M-82 -330H82L62 -104H-62Z', '#EEF8FE', '<g class="cr-injug">' + jugOf(list, base) + '</g>' + shine('M-58 -300L-46 -160', 8, .9), 5) + many([-250, -200, -150], function (y) { return line('M' + (72 - (y + 250) * .0885) + ' ' + y + 'h-18', 4, '#9DB6CF'); }) +
      '<g class="cr-top">' + solid('M-90 -350H90V-328H-90Z', CORAL, flat('M30 -354H94V-324H20Z', '#DE7D77')) + box(-30, -370, 60, 22, 9, CORAL, 4.4) + '</g>' + solid('M-70 -104H70L92 -14Q94 0 80 0H-80Q-94 0 -92 -14Z', CORAL, flat('M30 -110H100V6H14Z', '#DE7D77') + shine('M-60 -86L-70 -46', 7, .7)) + dot(0, -46, 25, '#FFF3CF') + line('M0 -46V-62', 5), s || 1);
  }
  function knife() { return solid('M-92 -13H26V15H-58Q-84 10 -92 -13Z', '#E4EAF3', flat('M-90 2H26V18H-60Z', '#BFCADB'), 4.4) + box(24, -17, 72, 25, 11, CORAL, 4.4) + shine('M38 -9H70', 4, .7); }
  function cup(kind, c, s) { // 0,0 is the middle of the bottom
    var straw = line('M10 -150L30 -232L58 -240', 15) + line('M10 -150L30 -232L58 -240', 6.4, CORAL);
    return at(0, 0, 0, kind === 'glass' ? straw + solid('M-56 -178H56L38 -16Q36 -6 26 -6H-26Q-36 -6 -38 -16Z', '#EEF8FE', flat('M-60 -152Q-28 -164 0 -152T60 -152V0H-60Z', c) + flat('M14 -182H62V0H6Z', INK, .08) + shine('M-38 -138L-30 -56', 7, .85)) + solid('M-44 -8H44Q50 -8 50 2V6H-50V2Q-50 -8 -44 -8Z', '#D9EEF9', '', 4.4) : kind === 'paper' ? straw + solid('M-56 -150H56L42 -8Q41 4 30 4H-30Q-41 4 -42 -8Z', PAPER, many([-48, -16, 16, 48], function (x) { return flat('M' + (x - 8) + ' -156H' + (x + 8) + 'L' + x * .76 + ' 10H' + (x * .76 - 11) + 'Z', '#F9C0B6'); }) + flat('M20 -156H62V8H8Z', INK, .08)) + dot(0, -72, 30, c, 4.4) + shine('M-15 -78Q-13 -87 -4 -90', 4.6, .8) + solid('M-64 -166H64V-148H-64Z', '#D9EEF9', flat('M20 -170H70V-144H14Z', '#B9D6EC')) + solid('M-52 -166C-50 -190 -28 -196 0 -196S50 -190 52 -166Z', '#EEF8FE', flat('M-46 -166C-40 -182 -24 -186 0 -186S40 -182 46 -166Z', c) + shine('M-34 -174Q-28 -183 -16 -186', 4.6, .95)) : line('M44 -96L98 -178', 17) + line('M44 -96L98 -178', 7.6, STEEL) + oval(0, -92, 96, 22, '#EEF8FE') + oval(0, -90, 82, 15, c, 3.6) + solid('M-96 -92C-94 -40 -52 -14 -30 -14H30C52 -14 94 -40 96 -92Q0 -50 -96 -92Z', '#D9EEF9', flat('M-78 -72Q0 -44 78 -72C70 -40 40 -26 24 -26H-24C-40 -26 -70 -40 -78 -72Z', c) + flat('M36 -90H100V-10H10Q50 -40 36 -90Z', INK, .08) + shine('M-76 -62Q-66 -42 -50 -32', 6, .9)) + box(-40, -16, 80, 14, 7, '#B9D6EC', 4.4), s || 1);
  }
  function star4(x, y) { return '<g pointer-events="none" transform="translate(' + x + ' ' + y + ')"><g class="ch-twinkle">' + shape('M0 -23Q4 -4 23 0Q4 4 0 23Q-4 4 -23 0Q-4 -4 0 -23Z', YELLOW, 4) + '</g></g>'; }
  function note(x, y, t, id) { // a paper note, taped to the cupboard
    return '<g class="ch-goon" data-tap="' + id + '"><g></g>' + '<g>' + at(x, y - 6, -3, rect(-66, -44, 140, 104, INK, .12) + box(-70, -50, 140, 104, 6, PAPER, 4.4) + '<rect x="-24" y="-62" width="48" height="22" fill="#F9B2CA" opacity=".9"/>' + words(0, -8, 29, t) + line('M-46 14H-20M-8 14H46M-46 34H-20M-8 34H30', 5, '#C9BEDF')) + '</g></g>';
  }
  function outdoors(o) { return root.ChefTruckArt.outside(o || {}); }
  function far() { var a = outdoors({ chef: at(486, 640, 0, owl('proud'), .98) }); return a.back + at(-24, 268, 0, a.truck, .62); } // the truck stands further away
  function truckRoom(Q, I) {
    var n = Q.served.length, all = n > 3, rest = Q.line.slice(n), T = root.ChefTruckArt, L = T.places, a = outdoors({ chef: at(486, 640, 0, '<g class="ch-owl" data-owl>' + owl(n ? 'proud' : 'smile') + '</g>', .98) });
    return a.back + a.truck + at(L.boardLeft[0], L.boardLeft[1], 0, T.boardSoldOut()) + at(L.cooler[0], L.cooler[1], 0, T.cooler(false)) +
      many(range((all ? Q.served : rest).length).reverse(), function (i) { var q = L.line[i], x = all ? Q.served[i] : rest[i]; return all ? sips(x, 'happy', q[0], q[1], q[2]) : at(q[0], q[1], 0, '<g class="ch-cook">' + person(x.id, i ? 'smile' : 'thinking', '', false) + '</g>', q[2]); }) +
      (all ? hot(260, 256, 526, 324, 'shake', 'Open the truck again') + sign(528, 620, 'Open again', 'shake') : hot(630, 600, 184, 290, 'shake', 'The next person in line') + star4(796, 620)) + hot(300, 690, 240, 196, 'pops', 'Make popsicles') + star4(520, 742);
  }
  function awning(x, w, y) { var n = Math.round(w / 64), s = w / n; return many(range(n), function (i) { var a = x + i * s; return shape('M' + a + ' ' + (y + 12) + 'H' + (a + s) + 'V' + (y + 50) + 'A' + s / 2 + ' 20 0 0 1 ' + a + ' ' + (y + 50) + 'Z', i % 2 ? PAPER : '#7FD0C4'); }) + box(x - 12, y, w + 24, 22, 11, '#EBC79C'); }
  function counterTop(y) { return rect(0, y, 1200, 900 - y, 'url(#cr-wood)') + rect(0, y, 1200, 16, '#FBE8CB') + line('M0 ' + y + 'H1200'); }
  var PAGES = [['icecream', 'milk', 'ice', 'oatmilk', 'coconutmilk', 'yogurt'], ['strawberry', 'banana', 'mango', 'pineapple', 'kiwi', 'blueberries'], ['chocolate', 'peach', 'watermelon', 'cookies', 'peanutbutter', 'honey']], CUPS = [['glass', 'Real glass'], ['paper', 'Cup with a lid'], ['bowl', 'Big bowl']];
  function spotOf(k) { var p = 0, n = 0; PAGES.forEach(function (l, i) { if (l.indexOf(k) >= 0) { p = i; n = l.indexOf(k); } }); return [600 + (n % 3 - 1) * 276, 594 + Math.floor(n / 3) * 170, p]; }
  function finView(cup) { // lid and straws, only straws, or two spoons
    return (cup !== 'bowl' ? box(110, 530, 980, 350, 28, '#8FBDF0') + box(124, 543, 952, 324, 20, '#F9FCFF') : box(390, 530, 420, 350, 28, '#8FBDF0') + box(404, 543, 392, 324, 20, '#F9FCFF')) + (cup === 'paper' ? pick('data-fin="lid"', 'Lid', 262, 700, 240, 300, '<g class="ch-lift">' + at(262, 1006, 0, '<path d="M-60 -152C-62 -214 -34 -240 0 -240S62 -214 60 -152Z" fill="#E4F4FC" stroke="' + INK + '" stroke-width="4.6"/>' + flat('M14 -236C44 -232 56 -206 56 -166H26Q34 -206 14 -236Z', '#C9E3F2') + oval(0, -232, 15, 5.5, '#8FB6D2', 3.6) + shine('M-42 -178Q-38 -208 -20 -220', 7, 1) + solid('M-68 -164H68V-144H-68Z', '#D9EEF9', flat('M20 -168H74V-140H14Z', '#B9D6EC') + shine('M-56 -156H-30', 4, .9)), 1.6) + '</g>' + words(262, 842, 38, 'Lid')) : '') + (cup === 'bowl' ? pick('data-fin="spoons"', 'Two spoons', 600, 700, 400, 300, '<g class="ch-lift">' + many([-1, 1], function (d) { return at(600 + d * 44, 670, d * 14, line('M0 -20V106', 17) + line('M0 -20V106', 7.6, d < 0 ? '#F9C0B6' : STEEL) + oval(0, -48, 28, 38, d < 0 ? '#F9C0B6' : STEEL)); }) + '</g>' + words(600, 842, 38, 'Two spoons')) : many(STRAWS, function (w, i) { var x = cup === 'paper' ? 480 + i * 164 : 240 + i * 240; return pick('data-fin="straw" data-kind="' + w[0] + '"', w[1] + ' straw', x, 700, 160, 300, '<g class="ch-lift">' + at(x, 690, 0, root.ChefWare.straw(w[0]), 1.18) + '</g>' + words(x, 846, 34, w[1])); }));
  }
  function shakeView(p) {
    function arrow(x, d, l) { return pick('data-turn="' + d + '"', l, x, 690, 96, 120, '<g class="ch-lift">' + dot(x, 690, 36, YELLOW, 4.4) + line('M' + (x - d * 7) + ' 674L' + (x + d * 9) + ' 690L' + (x - d * 7) + ' 706', 8) + '</g>'); }
    var TA = root.ChefTruckArt, tray = TA.tray();
    return TA.inside({ tray: false, shelf: false }) + box(872, 36, 300, 16, 8, STEEL, 4.4) + '<g class="cr-card"></g><g class="cr-blend"></g><g class="cr-cupnow"></g>' + '<g class="cr-tray">' + tray + inside('<rect x="180" y="534" width="840" height="332"/>', '<g class="cr-pages">' + many(PAGES, function (l, n) { return at(n * 840, 0, 0, '<g class="cr-page" data-page="' + n + '">' + many(l, function (k) { var q = spotOf(k); return pick('data-mix="' + k + '"', TASTE[k][0], q[0], q[1] + 14, 268, 166, '<g class="ch-lift">' + at(q[0], q[1] + 2, 0, foodArt(k), .86) + '</g>' + words(q[0], q[1] + 90, 32, TASTE[k][0])); }) + '</g>'); }) + '</g>') + arrow(122, -1, 'Before') + arrow(1078, 1, 'More') + many(PAGES, function (l, n) { return '<circle class="cr-dot" cx="' + (1050 + n * 28) + '" cy="762" r="9" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3.6"/>'; }) + '</g>' +
      '<g class="cr-cups">' + many(CUPS, function (c, i) { var x = 230 + i * 370; return pick('data-cup="' + c[0] + '"', c[1], x, 700, 340, 370, shadow(x, 812, 96, 10) + '<g class="ch-lift">' + at(x, 806, 0, cupNow(c[0], '', { lid: 1 }), 1.06) + '</g>' + words(x, 866, 38, c[1])); }) + '</g>' +
      '<g class="cr-tops">' + tray + many(TOPS, function (t, i) { var x = 178 + (i % 4) * 282, y = 588 + Math.floor(i / 4) * 178, n = t[0] === 'cream' && p.wish[0] === 'nomilk' ? 'Coconut cream' : t[1]; return pick('data-top="' + t[0] + '"', n, x, y + 20, 270, 172, '<rect class="cr-on" x="' + (x - 130) + '" y="' + (y - 62) + '" width="260" height="166" rx="24" fill="' + YELLOW + '"/><g class="ch-lift">' + at(x, y - 2, 0, root.ChefShake.topIcon[t[0]](), .76) + '</g>' + words(x, y + 90, 32, n)); }) + '</g>' +
      '<g class="cr-fin"></g>' +
      '<g class="cr-final"></g>'+ '<g class="cr-act" pointer-events="none"></g><g class="ch-drag" pointer-events="none"></g>';
  }

  // ---- ICE POPS from the fruit that is left
  var JUICE = [['Peach juice', '#FFCB9A', '#F0A264'], ['Berry juice', '#C3B8F2', '#9688DA'], ['Melon juice', '#FDB4B5', '#EE8087']], BITS = ['kiwi', 'peach', 'watermelon', 'banana', 'blueberries'];
  function sliceArt(k) {
    if (k === 'kiwi') return dot(0, 0, 25, '#A5D65E', 4) + dot(0, 0, 16, '#C4E886', 0) + dot(0, 0, 7, '#FBFBE4', 0) + many(range(8), function (i) { var a = i * .785; return dot(Math.cos(a) * 12, Math.sin(a) * 12, 2.4, '#4B4456', 0); });
    if (k === 'banana') return dot(0, 0, 22, '#FFF1B0', 4) + dot(0, 0, 14, '#FFE58F', 0) + many([0, 120, 240], function (t) { return at(0, 0, t, '<ellipse cx="0" cy="-6" rx="2" ry="4" fill="#C99A5B"/>'); });
    if (k === 'blueberries') return dot(0, 0, 17, '#7C8FDB', 4) + dot(1, 1, 7, '#4C5AA3', 0) + shine('M-10 -3Q-9 -9 -4 -11', 3.4, .8);
    if (k === 'peach') return solid('M-28 -8C-14 -26 18 -26 28 -6C32 6 22 10 14 4C4 -4 -8 -2 -16 6C-26 12 -34 2 -28 -8Z', '#FFB97E', flat('M-32 4C-12 -8 12 -8 34 6V20H-32Z', '#FF9C8E') + shine('M-16 -12Q-6 -17 4 -16', 3.6, .85), 4);
    return solid('M0 -28Q4 -28 6 -24L28 12C14 24 -14 24 -28 12L-6 -24Q-4 -28 0 -28Z', '#F9808A', flat('M-32 8C-14 20 14 20 32 8V28H-32Z', '#6DBB7E') + many([[-6, -6], [7, -2], [0, 8]], function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.6" ry="4" fill="#54405E"/>'; }), 4);
  }
  var FILLS = [['kiwi', 'Kiwi'], ['strawberry', 'Strawberry'], ['blueberry', 'Blueberry'], ['mango', 'Mango'], ['raspberry', 'Raspberry'], ['pineapple', 'Pineapple'], ['cookie', 'Cookie'], ['chocochip', 'Choco chips'], ['marshmallow', 'Marshmallow'], ['sprinkles', 'Sprinkles'], ['gummybear', 'Gummy bear'], ['icecreamscoop', 'Ice cream']];
  var CARDS3 = ['Shape', 'Pour', 'Drop in'];
  function popsView() { return root.ChefCool.popsWall({ panel: true, sticks: false }) + '<g class="cr-mold"></g><g class="cr-choose"></g><g class="cr-act4" pointer-events="none"></g><g class="ch-drag" pointer-events="none"></g>'; }
  function popsPanel(I) {
    var C = root.ChefCool, n = I.page;
    function arrow(x, d) { return '<g class="cr-pick" data-popage="' + d + '" tabindex="0" role="button" aria-label="' + (d < 0 ? 'Before' : 'More') + '"><rect x="' + (x - 50) + '" y="60" width="100" height="104" fill="transparent"/><g class="ch-lift">' + dot(x, 110, 32, WHITE, 4.6) + line('M' + (x - 7 * d) + ' 95L' + (x + 8 * d) + ' 110L' + (x - 7 * d) + ' 125', 8) + '</g></g>'; }
    return box(658, 58, 496, 104, 24, '#FBC2D2', 4.6) + words(906, 118, 42, CARDS3[n]) + many(CARDS3, function (c, i) { return dot(878 + i * 28, 141, i === n ? 8 : 6, i === n ? YELLOW : WHITE, 3.6); }) + (n ? arrow(712, -1) : '') + (n < 2 ? arrow(1100, 1) : '') +
      (n === 0 ? many(C.shapes, function (o, i) { var x = 782 + (i % 2) * 248, y = 338 + Math.floor(i / 2) * 326; return pick('data-shape="' + i + '"', o.name, x, y + 14, 236, 310, '<rect class="cr-on" x="' + (x - 112) + '" y="' + (y - 140) + '" width="224" height="306" rx="30" fill="' + YELLOW + '"/><g class="ch-lift">' + at(x, y - 26, 0, C.pop({ shape: i, color: ['mint', 'strawberry', 'vanilla', 'blueberry'][i], line: 10 }), .44) + '</g>' + words(x, y + 148, 32, o.name)).replace('cr-pick', 'cr-pick' + (i === I.shape ? ' is-chosen' : '')); }) :
        n === 1 ? many(C.bases, function (b, i) { var x = 782 + (i % 2) * 248, y = 232 + Math.floor(i / 2) * 164; return pick('data-base="' + b.id + '"', b.name, x, y + 14, 236, 160, '<g class="ch-lift">' + at(x - 46, y - 58, 0, C.basejug(b.id, 0, 1), .58) + '</g>' + words(x, y + 86, 27, b.name)); }) :
          many(FILLS, function (f, i) { var x = 746 + (i % 3) * 160, y = 236 + Math.floor(i / 3) * 164; return pick('data-bit="' + f[0] + '"', f[1], x, y + 14, 156, 160, '<g class="ch-lift">' + at(x, y, 0, C.icon[f[0]](), .72) + '</g>' + words(x, y + 82, 25, f[1])); }));
  }
  function stickGlass(on) { return '<g class="cr-pick" data-stick tabindex="0" role="button" aria-label="The wooden sticks"><rect x="0" y="600" width="130" height="220" fill="transparent"/>' + (on ? '<ellipse class="cr-glow" cx="64" cy="724" rx="62" ry="96" fill="' + YELLOW + '"/>' : '') + '<g class="ch-lift">' + many([[46, -8], [64, 2], [82, 10]], function (p) { return at(p[0], 760, p[1], solid('M-8 -104Q-8 -112 0 -112T8 -104V10H-8Z', '#F2D3A8', '', 4)); }) + solid('M22 704H106L98 786Q97 794 90 794H38Q31 794 30 786Z', '#BFE6F7', flat('M78 700H112V800H70Z', '#93CBE6') + shine('M38 720L42 762', 5, .95), 4.6) + '</g></g>'; }

  // ---- THE HAPPY END is outside at the lake, with whoever got it
  function holds(id, mood, x, y, s, art) { return at(x, y, 0, '<g class="ch-cook">' + person(id, mood, 'hold', false) + '</g>' + art + many([-1, 1], function (k) { return dot(k * 19, 116, 12.5, skinOf(id), 4.4); }), s); }
  // the cup for the shake. o: fill 0 to 1, tops, lid, straw, spoons (0 to 1: how far they are in). 0,0 is the middle of the bottom
  function cupNow(kind, c, o) { o = Object.assign({ color: c || '#FFFFFF', fill: 0 }, o || {}); var d = o.design || 0; o.lidKind = o.spoonKind = d; o.strawKind = o.strawKind || STRAWS[d][0]; if (o.straw && !o.strawColor) o.strawColor = undefined; return root.ChefWare.cup(kind, d, o); }
  function cupDone(x) { return cupNow(x.cup, x.color, { design: x.design, strawKind: x.straw, fill: 1, sip: 1, tops: x.tops, lid: x.cup === 'paper' ? 1 : 0, straw: x.cup === 'bowl' ? 0 : 1, spoons: x.cup === 'bowl' ? 1 : 0 }); }
  function sips(x, mood, px, py, s) { return holds(x.id, mood, px, py, s, at(0, x.cup === 'bowl' ? 146 : 147, 0, cupDone(x), x.cup === 'bowl' ? .4 : .35)); }
  function lake() { // a quiet place at the water: big soft shapes, one boat, one tree
    return '<defs><linearGradient id="cr-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE1F8"/><stop offset="1" stop-color="#FFF6E0"/></linearGradient><linearGradient id="cr-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BDE3F5"/><stop offset="1" stop-color="#8FCDEB"/></linearGradient></defs>' + rect(0, 0, 1200, 460, 'url(#cr-day)') +
      many([[150, 120, 1], [1010, 70, .8]], function (c) { return '<g transform="translate(' + c[0] + ' ' + c[1] + ') scale(' + c[2] + ')" fill="#FFFFFF" opacity=".9"><circle cx="-52" cy="4" r="30"/><circle cx="-8" cy="-14" r="44"/><circle cx="42" cy="2" r="32"/><rect x="-82" y="2" width="156" height="32" rx="16"/></g>'; }) +
      flat('M0 372Q170 286 360 360Q560 300 760 352Q960 288 1200 366V460H0Z', '#D3E4DF') + flat('M0 410Q240 350 480 404Q760 356 1200 408V460H0Z', '#BFE0C4') + rect(0, 424, 1200, 170, 'url(#cr-lake)') + many([[70, 470, 70], [330, 540, 90], [880, 474, 80], [690, 548, 60], [180, 564, 50]], function (p) { return line('M' + p[0] + ' ' + p[1] + 'q' + p[2] / 4 + ' -7 ' + p[2] / 2 + ' 0t' + p[2] / 2 + ' 0', 4.4, '#FFFFFF', ' opacity=".7"'); }) +
      at(190, 500, 0, '<ellipse cx="0" cy="12" rx="78" ry="7" fill="#6FB6DA" opacity=".5"/>' + line('M0 -6V-138', 6) + solid('M8 -132Q70 -74 66 -20H8Z', '#FFFDF8', flat('M26 -120Q80 -70 70 -16H40Q48 -70 26 -120Z', '#EDE4F4'), 4.4) + solid('M-8 -116Q-50 -66 -50 -20H-8Z', '#F9B2B6', flat('M-20 -106H0V-10H-22Z', '#EE959F'), 4.4) + solid('M-70 -8H74Q64 18 44 18H-42Q-62 16 -70 -8Z', '#8FB1EE', flat('M-80 6H80V24H-80Z', '#6F92D8'), 4.6)) +
      flat('M0 590Q300 562 620 580T1200 572V700H0Z', '#A9DBAE') + line('M0 590Q300 562 620 580T1200 572', 4, '#86C595') + many([[60, 622], [292, 612], [905, 612]], function (p) { return line('M' + p[0] + ' ' + p[1] + 'l-6 -17M' + p[0] + ' ' + p[1] + 'v-21M' + p[0] + ' ' + p[1] + 'l7 -16', 4, '#7DBD8B'); }) +
      // the terrace: light stone, bigger towards us
      solid('M-20 656H1220V920H-20Z', '#FBE9D6', many(range(15), function (i) { var a = i - 7; return line('M' + (600 + a * 96) + ' 656L' + (600 + a * 150) + ' 920', 3.4, '#EBCDB0'); }) + many([700, 760, 836], function (y) { return line('M0 ' + y + 'H1200', 3.4, '#EBCDB0'); }) + rect(0, 652, 1200, 12, '#FFF7EC'), 4.6) + planter(1040, 700, 230) + planter(96, 700, 200, '#8FB1EE');
  }
  function parasol(x) { // a big striped one behind the chair
    var d = 'M-392 214Q-330 26 0 22Q330 26 392 214Q343 246 294 216Q245 246 196 216Q147 246 98 216Q49 246 0 216Q-49 246 -98 216Q-147 246 -196 216Q-245 246 -294 216Q-343 246 -392 214Z';
    return at(x, 0, 0, box(-9, 30, 18, 660, 8, '#E3B27C', 4.8) + solid(d, '#FFFDF8', flat('M0 22Q-250 40 -294 250H-430V22Z', '#F9A8B4') + flat('M0 22Q-170 60 -196 250H-294Q-250 60 0 22Z', '#FFFDF8') + flat('M0 22Q-90 70 -98 250H-196Q-170 60 0 22Z', '#F9A8B4') + flat('M0 22Q90 70 98 250H196Q170 60 0 22Z', '#F9A8B4') + flat('M0 22Q250 40 294 250H430V22Z', '#F9A8B4') + flat('M60 16Q330 40 420 240H330Q250 70 60 16Z', INK, .07) + shine('M-330 160Q-280 82 -190 56', 8, .8), 5.4) + dot(0, 18, 12, '#FFE07A', 4.8));
  }
  function roundTable(x) { // in front of whoever sits there
    return '<ellipse cx="' + x + '" cy="892" rx="300" ry="20" fill="' + INK + '" opacity=".13"/>' + solid('M' + (x - 300) + ' 712Q' + (x - 306) + ' 850 ' + (x - 268) + ' 884Q' + (x - 224) + ' 860 ' + (x - 180) + ' 892Q' + (x - 90) + ' 866 ' + x + ' 896Q' + (x + 90) + ' 866 ' + (x + 180) + ' 892Q' + (x + 224) + ' 860 ' + (x + 268) + ' 884Q' + (x + 306) + ' 850 ' + (x + 300) + ' 712Z', '#E9F4FB', flat('M' + (x + 150) + ' 700H' + (x + 320) + 'V910H' + (x + 190) + 'Z', '#CFE2F1') + many([-206, -96, 14, 118, 222], function (k) { return line('M' + (x + k) + ' 800Q' + (x + k * 1.03) + ' 840 ' + (x + k * 1.05) + ' 872', 4, '#BFD6E8'); }), 5) + oval(x, 712, 300, 62, '#FBFEFF', 5) + '<ellipse cx="' + x + '" cy="712" rx="274" ry="50" fill="none" stroke="#BFD6F6" stroke-width="7"/>' +
      at(x + 168, 716, 0, '<ellipse cx="0" cy="3" rx="42" ry="8" fill="' + INK + '" opacity=".14"/>' + many([[-22, -78], [18, -86], [-2, -62]], function (p, i) { return line('M0 -34L' + p[0] + ' ' + p[1], 4, '#7DBD8B') + blossom(p[0], p[1], 15, ['#F9A8B4', '#FFFDF8', '#FFD98A'][i]); }) + solid('M-22 -44H22Q30 -20 24 -4Q22 2 14 2H-14Q-22 2 -24 -4Q-30 -20 -22 -44Z', '#8FD8CC', flat('M8 -48H34V6H4Z', '#62BDB2') + shine('M-16 -34V-14', 4, .8), 4.4));
  }
  function shakeEnd(Q) { // the guest who has just got the shake, or everybody at the end
    var l = Q.served, n = l.length, rest = Q.line.slice(n);
    if (n > 3) return far() + '<g class="ch-land">' + many(l, function (x, i) { return sips(x, i % 2 ? 'excited' : 'happy', 165 + i * 290, 548 + (i % 2) * 16, 1.34); }) + '</g>';
    var sits = l[n - 1].cup === 'glass', x = rest.length ? 430 : 600;
    function others() { return many(range(rest.length).reverse(), function (i) { return at(930 + i * 124, 640 - i * 6, 0, '<g class="ch-cook">' + person(rest[i].id, 'smile', '', false) + '</g>', .9 - i * .05); }) + (rest.length ? hot(800, 500, 400, 330, 'shake', 'The next person in line') + star4(976, 520) : ''); } // who is still waiting
    var two = l[n - 1].cup === 'bowl' && [l[n - 1].id, l[n - 1].id === 'yara' ? 'diego' : 'yara'].sort().reverse(); // one bowl, two spoons: brother and sister at the table
    var here = two ? parasol(x) + many(two, function (id, i) { var a = x + (i ? 148 : -148); return '<g transform="translate(' + a + ' 651) scale(.78) translate(-600 -651)">' + chair(600) + '</g>' + at(a, 452, 0, '<g class="ch-cook">' + person(id, 'excited', 'down', false) + '</g>', 1.32); }) + roundTable(x) + shadow(x, 716, 74, 9, .16) + at(x, 716, 0, cupDone(l[n - 1]), 1.02) : '';
    if (two) return lake() + here + others();
    return lake() + (sits ? parasol(x) + chair(x) : '') + '<g class="ch-land">' + (sits ? sips(l[n - 1], 'excited', x, 402, 1.66) : shadow(x, 762, 110, 12, .14) + sips(l[n - 1], 'excited', x, 420, 1.9)) + '</g>' + (sits ? roundTable(x) : '') + others();
  }
  function popArt(I, s) { return at(0, 0, 0, root.ChefCool.pop({ shape: I.shape, layers: I.layers, pieces: I.list, line: 5 / s }), s); }
  function popsEnd(I) {
    return far() + '<g class="ch-land">' + many(I.kids, function (p, i) { return at(I.kids.length < 2 ? 560 : i ? 860 : 262, 446, 0, '<g class="ch-cook">' + person(p, 'happy', 'raise', false) + '</g>' + at(122, -44, 14, popArt(I, .32)) + dot(110, 27, 13, skinOf(p), 4.4), 1.8); }) + '</g>';
  }
  function dip(x, y, c, d, k) { return at(x, y, 0, shadow(0, 2, 62, 8) + oval(0, -58, 66, 17, '#FFFDF8') + oval(0, -56, 54, 11, c, 3.6) + many([[-24, -58], [2, -54], [24, -59]], function (p) { return dot(p[0], p[1], 5, d, 0); }) + solid('M-66 -54C-64 -22 -44 0 -22 0H22C44 0 64 -22 66 -54Q0 -30 -66 -54Z', '#FFFDF8', flat('M22 -60H74V6H0Q34 -20 22 -60Z', '#E4DDF0') + line('M-56 -26Q0 -6 56 -26', 6, k)) , 1.15); }

  // ---- THE TEAM MEAL: whatever is in the fridge and the freezer, for the four who cook
  var COLD = { chickennuggets: ['Chicken nuggets', 1], frozenchicken: ['Chicken', 1], fries: ['Fries', 1], fishsticks: ['Fish sticks', 1], peas: ['Peas', 1], pizzaslice: ['Pizza', 1], icecreamtub: ['Ice cream', 0], waffles: ['Waffles', 1], franks: ['Chicken franks', 1], cheese: ['Cheese', 0], eggs: ['Eggs', 1], yogurtcup: ['Yogurt', 0], grapes: ['Grapes', 0], pudding: ['Pudding', 0] };
  var EATERS = [['cookNico', 'Nico'], ['cookAmara', 'Amara'], ['cookKenji', 'Kenji'], ['', 'Chef Marco']];
  function teamView() {
    var art = root.ChefCool.fridgeOpen({}).replace(/class="cr-pick" data-cold="(\w+)"/g, function (m, k) { return 'class="cr-pick" data-cold="' + k + '" tabindex="0" role="button" aria-label="' + COLD[k][0] + '"'; });
    return art + '<g class="cr-plates"></g><g class="cr-act3" pointer-events="none"></g><g class="ch-drag" pointer-events="none"></g>';
  }
  function plateSpot(i) { return [180 + i * 280, 800]; }
  function teamEnd(M) { // everybody at the table with their own plate
    return rect(0, 0, 1200, 900, '#BFDCD6') + bulbs('M-10 60Q300 150 600 96T1210 60', [[110, 90], [270, 116], [440, 116], [610, 95], [780, 78], [940, 68], [1100, 64]]) +
      many(EATERS, function (e, i) { var x = 160 + i * 293; return '<g class="ch-land">' + (e[0] ? at(x, 400, 0, person(e[0], ['excited', 'happy', 'proud'][i], ['raise', 'cheer', 'hold'][i], false), 1.3) : at(x, 660, 0, owl('proud'), 1.35)) + '</g>'; }) + rect(0, 620, 1200, 280, '#8FC3B2') + rect(0, 620, 1200, 20, '#CDE8DE') + line('M0 620H1200') +
      many(M.plates, function (l, i) { return plateArt(160 + i * 293, 724, l, i, 1.12); });
  }
  function plateArt(x, y, l, i, s) { return at(x, y, 0, oval(0, 50, 122, 30, '#FFFFFF', 4.4) + '<ellipse cx="0" cy="49" rx="107" ry="23" fill="none" stroke="' + ['#F7C3B8', '#F6D98E', '#A9CFBD', '#BFCDEB'][i] + '" stroke-width="7"/>' + many(l, function (k, n) { var c = l.length, dx = c === 1 ? 0 : c === 2 ? (n - .5) * 92 : (n - 1) * 72, z = c === 1 ? .92 : c === 2 ? .68 : .56; return at(dx, 44 - 48 * z + (c === 3 && n === 1 ? 10 : 0), 0, root.ChefCool.cooked[k](false), z); }), s); }

  // ================================================================
  // PLAYING
  // ================================================================
  function defs2() { return '<defs>' + grad('cr-wall', '#FFE3BF', '#FFF0D8') + grad('cr-dusk', '#FFC2A3', '#FFEDBB') + grad('cr-wood', '#F9E4C6', '#EFCFA4') + grad('cr-sky', '#B5DFFA', '#EAF7FE') + grad('cr-lake', '#A9DAF5', '#8CC8EC') + '</defs>'; }
  function start(host, tell, which, story) {
    var dinner = which === 'dinner', calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches, J = null, C = null, I = null, D = null, A = { who: 0 }, view = 'room', busy = false, token = 0;
    host.innerHTML = '<svg class="ch cr" viewBox="0 0 1200 900" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="' + (dinner ? 'The dinner kitchen' : 'The ice cream truck at the lake') + '"><style>' + (dinner ? '' : root.ChefTruckArt.css) + '</style>' + defs2() +
      many(dinner ? ['room', 'jobs', 'cook', 'apron', 'team'] : ['room', 'shake', 'pops'], function (v) { return '<g data-view="' + v + '"' + (v === 'room' ? '' : ' hidden') + '></g>'; }) + '</svg>';
    var svg = host.firstChild;
    function V(v) { return svg.querySelector('[data-view=' + v + ']'); }
    function q(s) { return svg.querySelector(s); }
    function room() { V('room').innerHTML = dinner ? kitchen(J, A) : truckRoom(Q, I); }
    function wait(ms, f) { var mine = token; setTimeout(function () { if (mine === token) f(); }, calm ? Math.min(ms, 60) : ms); }
    function show(v) { token++; busy = false; D = null; view = v; svg.dataset.at = v; svg.querySelectorAll('[data-view]').forEach(function (g) { g.toggleAttribute('hidden', g.dataset.view !== v); }); }
    function no(el) { if (!el) return; el.classList.remove('is-no'); void el.getBoundingClientRect(); el.classList.add('is-no'); }
    function point(e) { var m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return [p.x, p.y]; }
    function mixUp(l) { return l.map(function (x) { return [Math.random(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); }

    // ---- giving out the jobs. 0, 1 and 2 are the cooks, -1 is still a card in Chef Marco's hand
    function count(c) { return J.p.filter(function (x) { return x.at === c; }).length; }
    function left(c) { return J.p.filter(function (x) { return x.at === c && !x.clean; }).length; }
    function counts(f) { return [0, 1, 2].map(f); }
    function jobsDraw(fresh) {
      var l = counts(left), most = Math.max.apply(null, l), n = counts(count), seen = [0, 0, 0], ready = J.p.filter(function (x) { return x.clean; }).length;
      var go = !busy && !J.ok && J.cur === null, how = J.run && !J.ok ? busy ? 'run' : 'stop' : ''; q('.cr-clock').innerHTML = how ? runArt(how) : '<g data-clock' + (go ? ' tabindex="0" role="button"' : '') + ' aria-label="Start the clock" class="' + (go ? 'cr-pick' : '') + '"><rect x="836" y="706" width="164" height="180" fill="transparent"/>' + (go ? '<circle class="cr-glow" cx="918" cy="780" r="76" fill="' + YELLOW + '"/>' : '') + '<g class="ch-lift">' + at(918, 780, 0, clock(0, 0, J.min + (JOBTASK.short ? 170 : 0)), .84) + '</g>' + words(918, 868, 32, hour(J.min)) + '</g>';
      q('.cr-team').innerHTML = many(TEAM, function (t, i) { var slow = J.p.some(function (x) { return x.at === i && !x.clean && !fits(x) && !wants(x); }), mood = J.ok ? 'happy' : slow && J.run ? 'worried' : i === 0 && !n[0] && !n[1] && !n[2] || l[i] > 3 || J.wait && l[i] === most ? 'worried' : slow ? 'thinking' : 'smile'; return JOBTASK.short && i === 1 ? yourPlace(t[2], 330) : at(t[2], 316, 0, person(t[0], mood, mood === 'smile' ? 'hold' : '', i === 0), 1.02); });
      q('.cr-shelf').innerHTML = many(J.p, function (x, i) { if (x.at >= 0) return ''; var p = shelfSpot(i), on = i === J.cur; return pick('data-shelf="' + i + '"', JOBS[x.k].join(' '), p[0], p[1] + 4, 176, 150, (on ? '<rect x="' + (p[0] - 78) + '" y="6" width="156" height="122" rx="30" fill="' + YELLOW + '"/>' : '') + '<g class="ch-lift">' + at(p[0], p[1], 0, FOOD[x.k](), .74) + '</g>'); });
      J.p.forEach(function (x) { if (x.at >= 0) x.spot = slot(x.at, seen[x.at]++, n[x.at]); });
      var first = {}; J.p.forEach(function (x, i) { if (x.at >= 0 && !x.clean && first[x.at] === undefined) first[x.at] = i; });
      q('.cr-things').innerHTML = many(J.p, function (x, i) { if (x.at < 0) return ''; var s = x.spot, d = s[2] > .58; return '<g class="cr-job' + (x.clean ? ' is-clean' : '') + '" data-job="' + i + '"' + (x.clean ? '' : ' tabindex="0" role="button" aria-label="' + JOBS[x.k].join(' ') + '. Take it back"') + '><rect x="' + (s[0] - 52) + '" y="' + (s[1] - (d ? 86 : 38)) + '" width="' + (s[3] ? 164 : 104) + '" height="' + (d ? 140 : 76) + '" fill="transparent"/><g class="ch-lift"><g class="' + (fresh === i ? 'ch-land' : busy && J.run && !x.clean && first[x.at] === i ? 'cr-atwork' : x.clean && J.run ? 'ch-land' : '') + '">' + at(s[0], s[1] - (d ? 32 : 0), 0, x.clean ? bowlOf(x.k) : FOOD[x.k](), s[2]) + '</g></g>' + (d ? words(s[0], s[1] + 48, 27, x.clean ? 'Done' : JOBS[x.k][0]) : s[3] ? words(s[0] + 74, s[1] + 9, 27, x.clean ? 'Done' : JOBS[x.k][0]) : '') + '</g>'; });
      q('.cr-names').querySelectorAll('.cr-tool').forEach(function (g) { g.remove(); }); if (busy && J.run) q('.cr-names').insertAdjacentHTML('beforeend', many(TEAM, function (t, i) { return first[i] === undefined ? '' : '<g class="cr-tool cr-atwork">' + at(t[2] + 60, 408, 0, skillArt(JOBS[J.p[first[i]].k][2]), 1.25) + '</g>'; }));
      q('.cr-chef').innerHTML = at(150, 886, 0, owl(J.ok ? 'proud' : J.wait ? 'thinking' : 'smile'), .72);
      var x = J.cur === null ? null : J.p[J.cur], more = J.p.filter(function (y, i) { return y.at < 0 && i !== J.cur; }).length;
      q('.cr-card2').innerHTML = x ? many(range(Math.min(2, more)), function (i) { return at(556, 796, 2 + i * 2, box(-274, -84, 548, 168, 26, '#FFF3CF')); }) + '<g data-card tabindex="0" role="button" aria-label="' + JOBS[x.k].join(' ') + '"><g class="ch-land">' + box(282, 712, 548, 168, 26, PAPER) + '<g class="ch-lift">' + at(428, 796, 0, FOOD[x.k](), 1.08) + '</g>' + at(530, 0, 0, '<g text-anchor="start">' + words(0, 786, 46, JOBS[x.k][0]).replace('text-anchor="middle"', '') + words(0, 838, 38, JOBS[x.k][1]).replace('text-anchor="middle"', '') + '</g>') + badge(776, 758, JOBS[x.k][2], 1.05, true) + '</g></g>' : J.ok && story ? at(570, 850, 0, words(0, -42, 36, 'Everything is ready')) : how ? '' : J.ok ? '<g class="cr-pick" data-tap="cook" tabindex="0" role="button" aria-label="The pan. Cook the tacos"><rect x="340" y="706" width="460" height="180" fill="transparent"/><ellipse class="cr-glow" cx="560" cy="800" rx="216" ry="82" fill="' + YELLOW + '"/><g class="ch-lift">' + line('M700 812L790 838', 32) + line('M700 812L790 838', 20, CORAL) + oval(560, 806, 170, 58, '#74839F', 5) + oval(560, 796, 170, 58, '#8E9DB8', 5) + oval(560, 798, 142, 45, '#7B8AA7', 4) + shine('M424 786Q444 764 488 754', 7, .5) + '</g></g>' : at(570, 850, 0, words(0, -42, 36, 'All jobs are given out'));
      q('.cr-card2').innerHTML += J.late ? many(GUESTS, function (g, i) { return at(1016 + i * 66, 796, 0, root.KidventureKids.draw(g[0], { place: 'face', mood: J.ok ? 'happy' : ['bored', 'worried', 'cross'][i] }), .3); }) + words(1082, 868, 30, J.ok ? 'They waited' : 'They are waiting') : JOBTASK.short ? words(1076, 786, 34, '12 guests') + words(1076, 832, 34, 'are waiting') : words(1076, 786, 34, 'Guests come') + words(1076, 832, 40, 'at 7:00');
      q('.cr-names').querySelectorAll('.cr-mins').forEach(function (g) { g.remove(); });
      q('.cr-names').insertAdjacentHTML('beforeend', many(TEAM, function (t, i) { var m = 0, bad = false; J.p.forEach(function (x) { if (x.at === i && !x.clean) { m += x.need * 10; bad = bad || !fits(x) && !wants(x); } }); return m ? '<g class="cr-mins">' + box(t[2] - 72, 664, 144, 44, 22, bad ? '#FFD0C8' : '#D5F2DD', 4) + words(t[2], 696, 30, m + ' min') + '</g>' : ''; }));
    }
    function runArt(how) { // the big clock in the middle: it runs while the team works, and it stops when somebody needs help
      var run = how === 'run', free = !run && J.cur === null; return J.cur !== null ? '<g class="cr-stopped">' + at(918, 792, 0, bigClock(J.min, how), .82) + '</g>' : '<g data-clock' + (free ? ' tabindex="0" role="button"' : '') + ' aria-label="' + (run ? 'The clock is running' : 'Go on') + '" class="' + (free ? 'cr-pick' : '') + '"><rect x="300" y="700" width="530" height="190" fill="transparent"/><g class="ch-lift"><g class="' + (run ? 'cr-tick' : 'cr-stopped') + '">' + at(432, 798, 0, '<g class="cr-bigclock">' + bigClock(J.min, how) + '</g>', .92) + '</g></g><g class="cr-time">' + words(668, run ? 806 : 782, run ? 84 : 66, hour(J.min)) + '</g>' + words(668, run ? 854 : 822, 30, run ? 'The team is working' : 'The clock has stopped') + '</g>';
    }
    function runClock(to, then) { // ten minutes go by, and you can see every one of them. The ticking lives only as long as the hands move
      var from = J.min, me = J, K = root.CareerSounds; J.turning = true; if (K && K.behind) K.behind(function () { return J === me && J.turning && svg.isConnected && svg.getClientRects().length ? 'c-tick' : ''; });
      glide(2300, function (t) { J.min = from + (to - from) * t; var c = q('.cr-bigclock'), h = q('.cr-time'); if (c) c.innerHTML = bigClock(J.min, 'run'); if (h) h.innerHTML = words(668, 806, 84, hour(J.min)); }, function () { J.min = to; J.turning = false; then(); });
    }
    function fits(x) { return x.at >= 0 && TEAM[x.at][5].indexOf(JOBS[x.k][2]) >= 0; }
    function jobsStart(o) { teamFor(o); T = null; J = { p: mixUp(o && o.few ? ['shrimp', 'cabbage', 'avocado', 'beans'] : o && o.short ? ['beans', 'cabbage', 'avocado', 'shrimp'] : Object.keys(JOBS)).map(function (k) { return { k: k, at: -1, clean: false, need: 0 }; }), cur: 0, min: 0, run: false, wait: false, ok: false }; V('jobs').innerHTML = jobsView(); jobsDraw(); }
    function jobsTell(did, i) { var x = J.cur === null ? null : JOBS[J.p[J.cur].k], y = i === undefined ? null : J.p[i]; tell({ at: 'jobs', did: did, counts: counts(count), left: counts(left), run: J.run, wait: J.wait, ok: J.ok, time: hour(J.min), late: J.min > 30, guests: !!J.late,  next: x ? (x[0].toLowerCase() + ' ' + x[1]) : '', job: y ? JOBS[y.k].join('|').split('|').slice(0, 2).join(' ').toLowerCase() : '', skill: y ? JOBS[y.k][2] : '', to: y && y.at >= 0 ? TEAM[y.at][1] : '', fits: y ? fits(y) : false, wants: y ? wants(y) : false, many: JOBTASK.short && J.p.filter(function (x) { return x.at === 1; }).length > 1, total: J.p.length, story: Boolean(story), wish: Boolean(JOBTASK.learn), team: TEAM.map(function (t) { return t[1]; }), key: J.p.some(function (x) { return x.at === 2 && JOBS[x.k][2] === 'stove'; }) ? 'kenji' : 'nico', odd: J.p.filter(function (x) { return x.at >= 0 && !x.clean && !fits(x) && !wants(x); }).length }); }
    function assign(c) { // the card goes to this cook
      if (busy || J.ok) return; if (J.cur === null) { for (var n = J.p.length - 1; n >= 0; n--) if (J.p[n].at === c && !J.p[n].clean) return takeBack(n); return jobsTell('pickone'); } var i = J.cur; J.p[i].at = c; J.p[i].need = fits(J.p[i]) ? 1 : wants(J.p[i]) ? 2 : 3; J.p[i].slow = false; J.cur = null; J.p.some(function (x, n) { if (x.at < 0) { J.cur = n; return true; } return false; }); jobsDraw(i); ring('c-job', true); jobsTell('gave', i);
    }
    function wants(x) { return Boolean(JOBTASK.learn && x.at === 2 && JOBS[x.k][2] === 'stove'); } // Kenji really wants to learn this
    function takeBack(i) { if (busy || J.ok || J.p[i].clean) return; J.p[i].at = -1; J.cur = i; jobsDraw(); jobsTell('took', i); }
    function work() { // everybody does one job at a time, ten minutes each. When somebody is free and somebody else still has a lot, the clock stops
      if (busy || J.ok || J.cur !== null) return; J.run = true; J.wait = false; busy = true; jobsDraw(); jobsTell('work');
      (function next() {
        runClock(J.min + 10, function () {
          [0, 1, 2].forEach(function (c) { var x = J.p.filter(function (k) { return k.at === c && !k.clean; })[0]; if (x && --x.need < 1) x.clean = true; });
          var l = counts(left), most = Math.max.apply(null, l), late = most && J.min >= 60 && !J.late && !JOBTASK.short; if (late) J.late = true; jobsDraw();
          if (late) { busy = false; J.wait = true; jobsDraw(); return jobsTell('late'); }
          var hard = J.p.findIndex(function (x) { return x.at >= 0 && !x.clean && !fits(x) && !wants(x) && x.need === 2 && !x.slow; }); if (hard >= 0) { J.p[hard].slow = true; J.slowest = hard; busy = false; J.wait = true; jobsDraw(); return jobsTell('slow', hard); }
          if (!most) return wait(700, function () { J.ok = true; busy = false; jobsDraw(); jobsTell('done'); });
          if (Math.min.apply(null, l) === 0 && most > 1) { busy = false; J.wait = true; jobsDraw(); return jobsTell('uneven'); }
          next();
        });
      })();
    }

    // ---- cooking the tacos
    var T = null;
    function streaming(on) { var K = root.CareerSounds; if (K && K.behind) K.behind(function () { return on() && svg.isConnected && svg.getClientRects().length ? 'c-cream' : ''; }); } // for as long as something runs
    function ring(n, anew) { var K = root.CareerSounds; if (K) K.play(n, anew); }
    function cookStart(o) {
      if (o && (!J || !J.ok)) { teamFor(null); J = { p: Object.keys(JOBS).map(function (k) { return { k: k, at: 0, clean: true }; }), min: 60, ok: true }; }
      var meat = mixUp(MEAT), rest = mixUp(HAVE.filter(function (k) { return MEAT.indexOf(k) < 0; })), sauces = mixUp(SAUCES), n = o && o.orders || 3;
      T = { have: HAVE, now: 0, step: 'pan', fill: [], sauce: '', plates: [], orders: [{ want: [meat[0], rest[0]], sauce: sauces[0] }, { want: [meat[1], rest[1], rest[2]], sauce: sauces[1] }, { want: [rest[3], rest[4], rest[0]], sauce: sauces[2] }].slice(0, n) };
      V('cook').innerHTML = cookView(n); cookDraw();
    }
    function any(l) { return l[Math.floor(Math.random() * l.length)]; }
    function cookDraw() {
      var n = T.orders.length;
      q('.cr-orders').innerHTML = many(T.orders, function (x, i) { return eater(i, n, i < T.now ? 'happy' : 'smile', i < T.now ? 'cheer' : 'down'); }) + many(T.orders, function (x, i) { return orderCard(x, i, T.now, n); });
      q('.cr-guestnames').innerHTML = many(T.orders, function (x, i) { return name(guestX(i, n), 378, GUESTS[i][1]); });
      q('.cr-onpan').innerHTML = T.step === 'pan' ? at(PANAT[0], PANAT[1], 0, '<g class="ch-twinkle">' + shape('M0 -30Q5 -5 30 0Q5 5 0 30Q-5 5 -30 0Q-5 -5 0 -30Z', YELLOW, 4) + '</g>') : T.step === 'heat' || T.step === 'burnt' ? panArt() : '';
      q('.cr-taco').innerHTML = T.step === 'fill' ? '<g data-taco tabindex="0" role="button" aria-label="The taco. Tap it when it’s ready"><rect x="440" y="430" width="336" height="180" fill="transparent"/>' + at(BOARDAT[0], BOARDAT[1], 0, open_(T.fill, T.sauce)) + '</g>' : '';
      q('.cr-hand').setAttribute('transform', 'translate(' + (74 + 280 * (T.step === 'burnt' ? 1 : T.step === 'heat' ? T.heat : 0)) + ' 0)');
      q('.cr-plate').innerHTML = at(PLATEAT[0], PLATEAT[1], 0, plateArt2(.94));
      q('.cr-sauces').innerHTML = many(SAUCES, function (k, i) { var x = 846 + i * 80, on = T.sauce === k; return pick('data-sauce="' + k + '"', FOODSAUCE(k), x, 540, 78, 196, '<rect class="cr-on" x="' + (x - 37) + '" y="446" width="74" height="196" rx="22" fill="' + YELLOW + '"/>' + shadow(x, 606, 32, 6, .16) + '<g class="ch-lift">' + at(x, 542, 0, FOOD.bottle(k), 1.02) + '</g>' + words(x, 634, 22, SAUCENAME[k])).replace('cr-pick', 'cr-pick' + (on ? ' is-chosen' : '') + (T.step === 'fill' ? '' : ' is-later')); });
      q('.cr-bowls').innerHTML = many(T.have, function (k, i) { var W = 944 / T.have.length, x = 216 + (i + .5) * W, on = T.fill.indexOf(k) >= 0; return pick('data-fill="' + k + '"', FILL[k], x, 770, W, 196, '<rect class="cr-on" x="' + (x - W / 2 + 5) + '" y="677" width="' + (W - 10) + '" height="184" rx="24" fill="' + YELLOW + '"/><g class="ch-lift">' + at(x, 752, 0, bowlOf(k), .98) + '</g>' + words(x, 846, 27, FILL[k])).replace('cr-pick', 'cr-pick' + (on ? ' is-chosen' : '') + (T.step === 'fill' ? '' : ' is-later')); });
    }
    function FOODSAUCE(k) { return root.ChefFood.sauce[k][2]; }
    function cookTell(did, k) {
      var i = Math.min(T.now, T.orders.length - 1), o = T.orders[i];
      tell({ at: 'cook', did: did, many: T.orders.length, story: Boolean(story), step: T.step, who: GUESTS[i][1], next: T.orders[T.now + 1] && GUESTS[T.now + 1][1], want: o.want.map(function (x) { return FILL[x].toLowerCase(); }), sauce: FOODSAUCE(o.sauce).toLowerCase(), has: T.sauce && FOODSAUCE(T.sauce).toLowerCase(), n: T.fill.length, what: k && (FILL[k] || FOODSAUCE(k)).toLowerCase(), side: T.side, lack: o.want.some(function (x) { return T.fill.indexOf(x) < 0; }), much: T.fill.some(function (x) { return o.want.indexOf(x) < 0; }), sauced: T.sauce === o.sauce });
    }
    function panArt() { var h = T.step === 'burnt' ? 1 : T.heat; return at(PANAT[0], PANAT[1] - 6, 0, root.ChefPan.tortilla(done_(h, T.side), .42, 107)) + (h > .84 ? smoke(PANAT[0], PANAT[1] - 56) : steam(PANAT[0], PANAT[1] - 36, .7 + h * .5)); }
    function heatUp() { // the hand walks along the bar: too early, just right (green), burning (red)
      var mine = T, my = token, t0 = performance.now(), look = ''; T.heat = 0; T.step = 'heat'; T.said = ''; T.hot = true;
      var K = root.CareerSounds; if (K && K.behind) K.behind(function () { return svg.isConnected && view === 'cook' && T && T.hot && svg.getClientRects().length ? 'c-pan' : ''; });
      (function go() {
        if (mine !== T || my !== token || T.step !== 'heat' || view !== 'cook') return; T.heat = Math.min(1, (performance.now() - t0) / 9000);
        q('.cr-hand').setAttribute('transform', 'translate(' + (74 + 280 * T.heat).toFixed(1) + ' 0)');
        var now = T.heat > .84 ? 'burning' : T.heat >= .5 ? 'green' : '', l = T.heat.toFixed(1) + now; if (l !== look) { look = l; q('.cr-onpan').innerHTML = panArt(); }
        if (now && now !== T.said) { T.said = now; cookTell(now); }
        if (T.heat >= 1) { T.step = 'burnt'; T.hot = false; cookDraw(); return cookTell('burnt'); }
        requestAnimationFrame(go);
      })();
    }
    function pan() {
      if (busy) return; if (T.step === 'fill') return cookTell('nowfill'); if (T.step === 'burnt') return trash();
      if (T.step === 'pan') { T.side = 0; T.heat = 0; T.step = 'heat'; cookDraw(); cookTell('warm'); return heatUp(); }
      if (T.heat < .5) { no(q('[data-pan]')); return cookTell('early'); }
      busy = true; T.step = 'move'; var g = q('.cr-onpan'), h = done_(T.heat, T.side), X = PANAT[0], Y = PANAT[1] - 6;
      if (!T.side) return glide(680, function (t) { var a = Math.sin(t * Math.PI); g.innerHTML = '<ellipse cx="' + X + '" cy="' + (Y + 6) + '" rx="' + (104 - 36 * a) + '" ry="' + (40 - 16 * a) + '" fill="' + INK + '" opacity=".16"/>' + at(X, Y - a * 150, -8 * a, root.ChefPan.tortilla(t > .5 ? .6 : h, root.ChefPan.turned(t * Math.PI), 107)); }, function () { busy = false; T.side = 1; T.heat = 0; T.step = 'heat'; cookDraw(); cookTell('flipped'); heatUp(); });
      T.hot = false; glide(560, function (t) { var e = soft(t); g.innerHTML = at(X + (BOARDAT[0] - X) * e, Y + (BOARDAT[1] - Y) * e - Math.sin(t * Math.PI) * 90, 0, root.ChefPan.tortilla(.6, .42 + .08 * e, 107 + 51 * e)); }, function () { T.step = 'fill'; T.fill = []; T.sauce = ''; busy = false; cookDraw(); cookTell('fill'); });
    }
    function trash(p) { // a burnt tortilla or the whole taco goes away, then the pan is free again
      if (busy) return; var burnt = T.step === 'burnt'; if (!burnt && T.step !== 'fill') { no(q('[data-bin]')); return cookTell('binempty'); }
      var art = burnt ? root.ChefPan.tortilla(1, .42, 107) : open_(T.fill, T.sauce), a = p || (burnt ? PANAT : BOARDAT), act = q('.cr-act2'); busy = true; T.step = 'move'; q('.cr-taco').innerHTML = q('.cr-onpan').innerHTML = ''; q('.cr-bin').classList.add('is-open');
      glide(520, function (t) { act.innerHTML = at(a[0] + (100 - a[0]) * t, a[1] + (730 - a[1]) * t - Math.sin(t * Math.PI) * 110, t * 160, art, 1 - .68 * t); }, function () { act.innerHTML = ''; q('.cr-bin').classList.remove('is-open'); busy = false; T.step = 'pan'; T.fill = []; T.sauce = ''; cookDraw(); cookTell(burnt ? 'binburnt' : 'bintaco'); });
    }
    function bowlX(k) { return 216 + (T.have.indexOf(k) + .5) * 944 / T.have.length; }
    function fill(k) {
      if (busy) return; if (T.step !== 'fill') { no(q('[data-pan]')); return cookTell('panfirst'); }
      var x = bowlX(k), act = q('.cr-act2'), out = T.fill.indexOf(k), rung = false; busy = true;
      if (out >= 0) { T.fill.splice(out, 1); cookDraw(); return glide(420, function (t) { act.innerHTML = many([-1, 0, 1], function (n) { return at(BOARDAT[0] + n * 40 + (x - BOARDAT[0] - n * 40) * soft(t), BOARDAT[1] - 20 + (728 - BOARDAT[1]) * t - Math.sin(t * Math.PI) * 90, t * 200, bit(k), 1.24); }); }, function () { act.innerHTML = ''; busy = false; cookTell('out', k); }); }
      glide(760, function (t) {
        if (!rung && t > .4) { rung = true; ring('c-veg', true); }
        act.innerHTML = many(range(7), function (n) { var a = Math.max(0, Math.min(1, (t - n * .07) / .56)), p = PILE[(n * 2 + T.fill.length * 5) % 15]; return a ? at(x + (n % 3 - 1) * 16 + (BOARDAT[0] + p[0] - x) * soft(a), 722 + (BOARDAT[1] + p[1] - 722) * a - Math.sin(a * Math.PI) * 130, a * 200, bit(k), 1.24) : ''; });
      }, function () { act.innerHTML = ''; T.fill.push(k); busy = false; cookDraw(); cookTell('in', k); });
    }
    function squeeze(k) { // the bottle goes over the taco, turns upside down and draws a line of sauce
      if (busy) return; if (T.step !== 'fill') { no(q('[data-pan]')); return cookTell('panfirst'); } if (!T.fill.length) return cookTell('foodfirst');
      if (T.sauce === k) { T.sauce = ''; cookDraw(); return cookTell('nosauce', k); }
      T.sauce = ''; cookDraw(); busy = true; var act = q('.cr-act2'), from = [846 + SAUCES.indexOf(k) * 80, 542], stands = q('[data-sauce=' + k + '] .ch-lift'); if (stands) stands.style.opacity = 0;
      var out = false; glide(1500, function (t) {
        if (!out && t > .26) { out = true; ring('c-sauce', true); }
        var a = soft(Math.min(1, t / .24)), b = soft(Math.max(0, (t - .8) / .2)), f = Math.max(0, Math.min(1, (t - .26) / .5)), sway = Math.abs((f * 4.5) % 2 - 1), x = BOARDAT[0] - 112 + 222 * f, y = BOARDAT[1] - 112 + (sway - .5) * 26, k1 = a * (1 - b);
        act.innerHTML = (f ? at(BOARDAT[0], BOARDAT[1], 0, open_(T.fill, k, f)) : '') + at(from[0] + (x - from[0]) * k1, from[1] + (y - from[1]) * k1 - Math.sin(Math.min(1, t / .24) * Math.PI) * 30, -168 * k1, FOOD.bottle(k), 1.02);
      }, function () { act.innerHTML = ''; T.sauce = k; busy = false; cookDraw(); cookTell('sauced', k); });
    }
    function look(x, y, s) { q('.cr-cam').setAttribute('transform', 'translate(' + (600 - x * s).toFixed(1) + ' ' + (450 - y * s).toFixed(1) + ') scale(' + s.toFixed(3) + ')'); }
    function serveTaco(p) {
      if (busy || T.step !== 'fill') return; if (!T.fill.length) return cookTell('empty');
      var o = T.orders[T.now], miss = o.want.filter(function (k) { return T.fill.indexOf(k) < 0; }), extra = T.fill.filter(function (k) { return o.want.indexOf(k) < 0; });
      if (extra.length) return cookTell('extra', extra[0]); if (miss.length) return cookTell('missing', miss[0]); if (T.sauce !== o.sauce) return cookTell(T.sauce ? 'othersauce' : 'missing', o.sauce);
      busy = true; var l = { fill: T.fill.slice(), sauce: T.sauce }, i = T.now, n = T.orders.length, act = q('.cr-act2'), a = p || BOARDAT, taco = FOOD.taco(l.fill, l.sauce), flat_ = open_(l.fill, l.sauce), gx = guestX(i, n), gy = 384; q('.cr-taco').innerHTML = ''; cookTell('fold');
      glide(520, function (t) { act.innerHTML = t < .5 ? at(a[0], a[1], 0, '<g transform="scale(' + (1 - .3 * t).toFixed(3) + ' ' + (1 - 1.5 * t).toFixed(3) + ')">' + flat_ + '</g>') : at(a[0], a[1] + 40, 0, '<g transform="scale(1 ' + (.3 + .7 * soft(t * 2 - 1)).toFixed(3) + ')">' + at(0, -66, 0, taco, 1.45) + '</g>'); }, function () {
        glide(520, function (t) { var e = soft(t); act.innerHTML = at(a[0] + (PLATEAT[0] - a[0]) * e, a[1] - 26 + (PLATEAT[1] - 44 - a[1] + 26) * e - Math.sin(t * Math.PI) * 80, 0, taco, 1.45 - .45 * e); }, function () {
          q('.cr-plate').innerHTML = ''; ring('c-plate', true); q('.cr-guestnames').innerHTML = many(T.orders, function (x, k) { return k === i ? '' : name(guestX(k, n), 378, GUESTS[k][1]); });
          glide(1500, function (t) { // up to the counter of the guests, and along it
            var u = soft(Math.min(1, t / .3)), v = soft(Math.max(0, (t - .22) / .78)), x = PLATEAT[0] + (gx - PLATEAT[0]) * v, y = PLATEAT[1] + (gy - PLATEAT[1]) * u, z = soft(Math.max(0, (t - .45) / .55)); act.innerHTML = at(x, y, 0, plateArt2(.94) + at(0, -44, 0, taco)); look(600 + (Math.max(262, gx) - 600) * z, 450 + (232 - 450) * z, 1 + 1.3 * z);
          }, function () {
            var eats = 0, id = GUESTS[i][0], who = q('.cr-orders .ch-cook') && svg.querySelectorAll('.cr-orders .ch-cook')[i].parentNode; cookTell('gets');
            function bite(m) { act.innerHTML = at(gx, gy, 0, plateArt2(.94)); who.innerHTML = '<g class="ch-cook">' + person(id, m > 1 ? 'happy' : 'excited', 'hold', false) + '</g>' + at(0, 88, 0, bitten(taco, m), .84) + many([-1, 1], function (s) { return dot(s * 34, 112, 11.5, skinOf(id), 4); }); if (m && !calm) who.firstChild.classList.add('cr-yum'); }
            wait(500, function () { bite(0); wait(650, function () { bite(1); wait(900, function () { bite(2); cookTell('served'); wait(1900, function () {
              T.plates.push(l); T.step = 'pan'; T.fill = []; T.sauce = '';
              if (T.now + 1 >= T.orders.length) { T.now++; J.served = true; busy = false; V('cook').innerHTML = dinnerTable(T); room(); return cookTell('dinner'); }
              glide(520, function (t) { var z = 1 - soft(t); look(600 + (Math.max(262, gx) - 600) * z, 450 + (232 - 450) * z, 1 + 1.3 * z); }, function () { q('.cr-cam').removeAttribute('transform'); act.innerHTML = ''; T.now++; busy = false; cookDraw(); cookTell('nextone'); });
            }); }); }); });
          });
        });
      });
    }

    // ---- dress up
    var CALM = { excited: { look: [0, 5], mouth: 'smile', brows: 'up' }, happy: { look: [0, 0], mouth: 'smile' }, proud: { look: [0, -2], mouth: 'smile' }, smile: { look: [0, 0], mouth: 'smile' }, confused: { look: [0, 5], mouth: 'small', brows: 'uneven' }, thinking: { look: [5, 3], mouth: 'side', brows: 'uneven' }, surprised: { look: [0, 4], pupil: .8, mouth: 'small', brows: 'up' }, worried: { look: [0, 6], mouth: 'wavy', brows: 'worried' }, bored: { look: [0, 6], eyes: 'half', mouth: 'flat' } };
    function atMirror(id, mood) { return person(id, mood, 'down', false, CALM[mood] || CALM.smile); } // no signs beside the head and no hands in front of the apron: here you want to see the clothes
    function fitting(who) { var w = WEAR[TEAM[who][0]] || {}, k = SECRET[who], o = {}; ['apron', 'hat', 'mitts'].forEach(function (x) { o[x] = FOUND[who] || w[x] === k[x]; }); return o; }
    function apronDraw(turn) {
      var id = TEAM[A.who][0]; V('apron').querySelectorAll('.cr-try, .cr-choose').forEach(function (g) { g.toggleAttribute('hidden', !!A.given); });
      q('.cr-apron').innerHTML = A.given ? rect(0, 0, 1200, 900, '#BFDCD6') + rect(0, 760, 1200, 140, '#CFCBE2') + line('M0 760H1200') + bulbs('M-10 60Q300 150 600 96T1210 60', [[110, 90], [270, 116], [440, 116], [610, 95], [780, 78], [940, 68], [1100, 64]]) + many([[0, 226], [2, 966], [1, 600]], function (p) { return shadow(p[1], 806, 110, 13) + at(p[1], 484, 0, '<g class="ch-land">' + person(TEAM[p[0]][0], 'happy', ['hips', 'raise', 'raise'][p[0]], false, [{ look: [4, 0], mouth: 'open', brows: 'up' }, { eyes: 'closed', mouth: 'open' }, { look: [-4, 0], mouth: 'grin' }][p[0]]) + '</g>', 1.6); }) :
        at(421, 430, 0, '<g class="' + (turn ? 'cr-turn' : '') + '">' + atMirror(id, A.mood || 'smile') + '</g>', 1.6); if (q('.cr-secret')) q('.cr-secret').innerHTML = secretSign(fitting(A.who), FOUND[A.who]);
      q('.cr-who').innerHTML = A.given ? '' : many(TEAM, function (t, i) { return '<g data-who="' + i + '" tabindex="0" role="button" aria-label="' + t[1] + '" aria-pressed="' + (i === A.who) + '" class="cr-pick"><rect x="14" y="' + (176 + i * 188) + '" width="176" height="180" fill="transparent"/><circle cx="102" cy="' + (246 + i * 188) + '" r="64" fill="' + (i === A.who ? YELLOW : WHITE) + '" stroke="' + INK + '" stroke-width="' + (i === A.who ? 4.2 : 3) + '"/>' + at(102, 262 + i * 188, 0, root.KidventureKids.draw(t[0], { place: 'face', mark: false, mood: (WEAR[t[0]] || {}).apron === undefined ? 'smile' : 'happy', hat: (WEAR[t[0]] || {}).hat === undefined ? undefined : root.ChefWear.hats[WEAR[t[0]].hat].worn() }), .5) + words(102, 344 + i * 188, 30, t[1]) + '</g>'; }) + (dressed() === 3 ? '<g data-photo tabindex="0" role="button" aria-label="The camera. Take a team picture" class="cr-pick"><rect x="14" y="740" width="176" height="150" fill="transparent"/><ellipse class="cr-glow" cx="102" cy="812" rx="88" ry="70" fill="' + YELLOW + '"/><g class="ch-lift">' + box(72, 758, 60, 30, 9, '#7E9BE0', 4.4) + box(36, 776, 132, 84, 18, '#A9C6F7') + rect(38, 806, 128, 24, '#7E9BE0') + dot(102, 820, 32, WHITE, 5) + dot(102, 820, 20, '#74839F', 4.4) + shine('M92 814Q95 808 102 807', 4, .9) + dot(150, 792, 5, YELLOW, 3) + '</g></g>' : '')
      if (A.given) return; var w = WEAR[id] || {};
      V('apron').querySelectorAll('[data-wear]').forEach(function (g) { var on = w[g.dataset.wear] === +g.dataset.n; g.classList.toggle('is-chosen', on); g.setAttribute('aria-pressed', on); });
    }
    // every cook feels something else about every apron, hat and pair of mitts: [mood, words, arms]
    var FEEL = [
      { apron: [['excited', 'Six pockets! Room for all my spoons!'], ['confused', 'A ruffle? On me? Hmm, it’s kind of bouncy.', 'chin'], ['surprised', 'Uh-oh, now I look like a picnic blanket!', 'cheer'], ['thinking', 'So many colors! Will the soup look at me funny?', 'chin'], ['excited', 'Long and strong! No splash can get me now!'], ['smile', 'One big pocket! My snack fits in there.', 'hips']], hat: [['proud', 'I feel two heads taller!', 'hips'], ['surprised', 'Ooh la la! Is that me?', 'cheer'], ['happy', 'My hair stays out of the pan. Good!', 'cheer'], ['smile', 'Ready for a very fast dinner!', 'raise']], mitts: [['smile', 'Now nothing is too hot for me!', 'cheer'], ['happy', 'Dots make me smile.', 'raise'], ['thinking', 'Do stripes make me faster?', 'chin'], ['surprised', 'Aww, hearts! The pan will like them.', 'cheer']] },
      { apron: [['bored', 'It’s nice, but it’s a bit quiet for me.', 'chin'], ['excited', 'A ruffle! It dances when I dance!'], ['happy', 'Now I want sandwiches!', 'cheer'], ['excited', 'All the colors at once! I’m never taking it off!'], ['thinking', 'So serious! Should I talk like a head chef now?', 'chin'], ['excited', 'Green AND yellow AND pink? Yes, please!']], hat: [['surprised', 'Whoa, don’t let me bump into the lamp!', 'cheer'], ['proud', 'I’m an artist, and my paint is salsa!', 'hips'], ['excited', 'Dots on my head! I love it!', 'raise'], ['confused', 'Which way is the front?', 'chin']], mitts: [['bored', 'Good, but can they be louder?', 'chin'], ['excited', 'Dots, dots, dots! Clap, clap!', 'raise'], ['happy', 'Stripes go with everything!', 'cheer'], ['excited', 'Hearts on my hands! High five!', 'raise']] },
      { apron: [['proud', 'Neat pockets, straight lines. Very good.', 'hips'], ['worried', 'Oh. It’s very... frilly. Do I have to dance?', 'hold'], ['smile', 'Every square is the same size. I like that.', 'down'], ['surprised', 'So wild! My eyes need a little break.', 'cheer'], ['excited', 'Now this is elegant. I could bow all day!'], ['thinking', 'Three colors at once? I need a moment.', 'chin']], hat: [['proud', 'A real chef’s hat. I’ll wear it with pride.', 'hips'], ['confused', 'It keeps sliding to one side!', 'chin'], ['smile', 'Simple and useful.', 'down'], ['surprised', 'Me, in a cap? My sister won’t believe it!', 'cheer']], mitts: [['happy', 'Plain and neat. Just right.', 'cheer'], ['thinking', 'Are there the same number of dots on each hand?', 'chin'], ['proud', 'The stripes are nice and straight.', 'hips'], ['surprised', 'Hearts? Well... they do keep my hands safe.', 'cheer']] }
    ], LOVE = [[0, 4], [1, 3, 5], [0, 4]];
    function dressed() { return TEAM.filter(function (t) { return (WEAR[t[0]] || {}).apron !== undefined; }).length; }
    function apronTell(did, kind, n) { var w = WEAR[TEAM[A.who][0]] || {}, f = kind && did === 'on' ? FEEL[A.who][kind][n] : null; tell({ at: 'apron', did: did, who: TEAM[A.who][1], has: w.apron !== undefined, kind: kind, n: n, mood: f && f[0], text: f && f[1], love: A.love, right: did === 'on' && !FOUND[A.who] && kind && w[kind] === SECRET[A.who][kind], near: close(), found: !!FOUND[A.who], every: FOUND[0] && FOUND[1] && FOUND[2], all: dressed() === 3, todo: TEAM.filter(function (t) { return (WEAR[t[0]] || {}).apron === undefined; }).map(function (t) { return t[1]; }) }); }
    // the secret outfit: one apron, one hat and one pair of mitts together, and the cook dances
    var SECRET = [{ apron: 4, hat: 0, mitts: 0 }, { apron: 3, hat: 2, mitts: 3 }, { apron: 0, hat: 3, mitts: 2 }], FOUND = {};
    function star(id, mood) { // the arm that is up, on both sides
      var a = person(id, mood, 'raise', false, mood === 'happy' ? { eyes: 'closed', mouth: 'open' } : { look: [0, -3], mouth: 'open', brows: 'up' }).replace(/<ellipse cx="0" cy="198"[^>]*\/>/, ''), i = a.indexOf('<g class="kid-arm-left">'), j = a.indexOf('<g class="kid-arm-right">'), n = 0, k = j, tag = /<g[\s>]|<\/g>/g, m; tag.lastIndex = j;
      while ((m = tag.exec(a))) { n += m[0] === '</g>' ? -1 : 1; if (!n) { k = tag.lastIndex; break; } }
      var arm = a.slice(j, k); return a.slice(0, i) + '<g transform="scale(-1 1)">' + arm + '</g>' + a.slice(j);
    }
    function close() { var w = WEAR[TEAM[A.who][0]] || {}, k = SECRET[A.who]; return ['apron', 'hat', 'mitts'].filter(function (x) { return w[x] === k[x]; }).length; }
    function hops() { // this piece is right: the feet already start to dance, one hop for every piece that is found
      var who = A.who, id = TEAM[who][0], mine = A.party = {}, n = close();
      wait(420, function () { if (A.party !== mine) return; glide(520 * n, function (t) {
        if (A.party !== mine || A.given || view !== 'apron') return; var b = Math.min(n - .001, t * n), u = b - Math.floor(b), hop = t >= 1 ? 0 : Math.sin(u * Math.PI);
        q('.cr-apron').innerHTML = shadow(421, 742, 80 - 14 * hop, 9, .16) + '<g transform="translate(421 ' + (742 - 34 * hop).toFixed(1) + ') rotate(' + (Math.floor(b) % 2 ? 4 : -4) * hop + ')">' + at(0, -312, 0, person(id, 'happy', 'down', false, { eyes: 'closed', mouth: 'open' }).replace(/<ellipse cx="0" cy="198"[^>]*\/>/, ''), 1.6) + '</g>';
      }, function () { if (A.party === mine) { A.party = null; apronDraw(); } }); });
    }
    function party() {
      var who = A.who, id = TEAM[who][0], mine = A.party = {}, X = [0, -46, 46, 0];
      A.love = false; apronDraw(); FOUND[who] = true; wait(260, function () { if (A.party === mine) ring('c-secret', true); });
      glide(2700, function (t) {
        if (A.party !== mine || A.given || view !== 'apron') return; var end = t >= 1, b = Math.min(2.999, t * 3), n = Math.floor(b), u = b - n, hop = end ? 0 : Math.sin(u * Math.PI), low = end ? 0 : Math.max(0, 1 - Math.min(u, 1 - u) * 7), x = end ? 0 : X[n] + (X[n + 1] - X[n]) * u;
        q('.cr-apron').innerHTML = shadow(421 + x, 742, 80 - 26 * hop, 9, .16) + '<g transform="translate(' + (421 + x).toFixed(1) + ' ' + (742 - 74 * hop).toFixed(1) + ') rotate(' + (end ? 0 : [-6, 7, 0][n] * hop).toFixed(1) + ') scale(' + (1 + .05 * low).toFixed(3) + ' ' + (1 - .07 * low).toFixed(3) + ')">' + at(0, -312, 0, star(id, end ? 'happy' : 'excited'), 1.6) + '</g>';
      }, function () { if (A.party === mine) A.party = null; });
    }
    function apronOpen(i, say) { A.who = i; A.party = null; A.given = false; A.mood = 'smile'; A.love = false; if (!V('apron').innerHTML) V('apron').innerHTML = apronView(); apronDraw(); if (say) apronTell('open'); }
    function apronIntro() { // the owl explains it first
      if (!story || !root.ChefIntro) return apronTell('open');
      root.ChefIntro(svg, [
        { lit: ['.cr-who', '.cr-try', '.cr-apron'], text: 'Our cooks want to dress up! Tap Nico, Amara or Kenji on the left. The one you tap stands at the mirror.' },
        { lit: ['.cr-choose'], text: 'Aprons, hats and oven mitts! Tap one, and the cook puts it on. Tap it again to take it off.' },
        { lit: ['.cr-try', '.cr-secret', '.cr-apron', '.cr-choose'], text: 'Every cook has one secret outfit: an apron, a hat and mitts. Is a piece right? Then the cook hops, and it lights up below the mirror. Find all three, and you’ll see a special dance!' }
      ], function (t) { tell({ at: 'apron', did: 'intro', text: t, who: TEAM[A.who][1], todo: [] }); }, function () { apronTell('open'); });
    }
    function wear(kind, n) {
      if (A.given) return; var id = TEAM[A.who][0], w = WEAR[id] = WEAR[id] || {}, off = w[kind] === n, f = FEEL[A.who][kind][n]; if (off) delete w[kind]; else w[kind] = n; ring('c-job', true); // a soft pop when it goes on or off
      A.mood = off ? 'smile' : f[0]; A.arms = off ? 'down' : f[2] || 'raise'; A.love = !off && (kind === 'apron' ? LOVE[A.who].indexOf(n) >= 0 : f[0] === 'excited'); A.party = null; if (!off && close() === 3 && !FOUND[A.who]) { party(); room(); return apronTell('secret'); } apronDraw(!off); room(); apronTell(off ? 'off' : 'on', kind, n); if (!off && !FOUND[A.who] && w[kind] === SECRET[A.who][kind]) hops();
    }
    function apronNext() { A.given = true; A.party = null; A.love = false; apronDraw(); apronTell('team'); }

    // ---- the team meal. There is no wrong plate, but everybody has a taste of their own
    var M = null;
    var YUM = [
      { say: 'I’ve been at the hot stove all day. Something that fills me up, please!', love: ['chickennuggets', 'frozenchicken', 'franks', 'pizzaslice'], yes: 'Yes! Now I can cook until midnight!', cold: 'Brrr, that cools me down. I needed that!', ok: 'Mmm, I’ll eat that!' },
      { say: 'I like it colorful! Surprise me.', love: ['icecreamtub', 'grapes', 'yogurtcup', 'waffles', 'peas'], yes: 'Look at those colors! My plate is smiling at me!', cold: 'Dessert first? You’re my hero!', ok: 'Yum! What color comes next?' },
      { say: 'Something simple, please. I like it when I know what’s on my plate.', love: ['eggs', 'cheese', 'fishsticks', 'fries'], yes: 'Simple and good. That’s exactly my thing.', cold: 'Oh, cold! But neat.', ok: 'Interesting. I’ll try it.' },
      { say: 'And I eat what’s left. That’s what I always do!', love: ['pudding', 'fries', 'pizzaslice'], yes: 'Hoo-hoo! My favorite!', cold: 'A cold treat for an old owl. Lovely!', ok: 'Tasty! Thank you.' }];
    function teamStart() { M = { plates: [[], [], [], []], cur: null, done: false }; V('team').innerHTML = teamView(); teamDraw(); }
    function teamDraw() {
      q('.cr-plates').innerHTML = many(M.plates, function (l, i) { var p = plateSpot(i); return '<g class="cr-pick" data-plate="' + i + '" tabindex="0" role="button" aria-label="' + EATERS[i][1] + '’s plate"><rect x="' + (p[0] - 138) + '" y="712" width="276" height="188" fill="transparent"/>' + (M.cur ? '<ellipse class="cr-glow" cx="' + p[0] + '" cy="' + (p[1] + 48) + '" rx="136" ry="42" fill="' + YELLOW + '"/>' : '') + plateArt(p[0], p[1], l, i, 1) + box(p[0] - 78, 854, 156, 36, 16, PAPER, 4) + words(p[0], 881, 27, EATERS[i][1]) + '</g>'; }) + (M.plates.every(function (l) { return l.length; }) ? '<g class="cr-pick" data-eat tabindex="0" role="button" aria-label="The bell. Time to eat"><circle class="cr-glow" cx="600" cy="752" r="66" fill="' + YELLOW + '"/><g class="ch-lift">' + at(600, 762, 0, solid('M-40 20C-40 -14 -22 -32 0 -32S40 -14 40 20Z', '#FFD977', shine('M-26 6Q-24 -12 -10 -20', 6, .95), 4.6) + box(-50, 18, 100, 16, 7, '#F4708A', 4.4) + dot(0, -39, 9, '#8FB1EE', 4)) + '</g></g>' : '');
      V('team').querySelectorAll('[data-cold]').forEach(function (g) { g.classList.toggle('is-held', g.dataset.cold === M.cur); });
    }
    function teamTell(did, i, k) { tell({ at: 'team', did: did, who: i === undefined ? '' : EATERS[i][1], food: k && COLD[k][0], text: i === undefined ? '' : did === 'full' ? 'Whoa, that’s a mountain! My plate is full.' : !k ? YUM[i].say : YUM[i].love.indexOf(k) >= 0 ? YUM[i].yes : !COLD[k][1] ? YUM[i].cold : YUM[i].ok, love: i !== undefined && k && YUM[i].love.indexOf(k) >= 0, hot: k && COLD[k][1], empty: EATERS.filter(function (e, n) { return !M.plates[n].length; }).map(function (e) { return e[1]; }), held: M.cur && COLD[M.cur][0].toLowerCase() }); }
    function teamPut(k, i, from) {
      if (busy || M.done) return; if (M.plates[i].length > 2) { no(V('team').querySelector('[data-plate="' + i + '"]')); return teamTell('full', i); } if (M.plates[i].indexOf(k) >= 0) return teamTell('twice', i, k);
      busy = true; M.cur = null; teamDraw(); var a = from || root.ChefCool.spots.fridge.food[k], p = plateSpot(i), act = q('.cr-act3'), raw = root.ChefCool.food[k](), done = root.ChefCool.cooked[k](false), z = COLD[k][1];
      glide(from ? 200 : 520, function (t) { t = soft(t); act.innerHTML = at(a[0] + (p[0] - a[0]) * t, a[1] + (690 - a[1]) * t - (from ? 0 : Math.sin(t * Math.PI) * 70), 0, raw, 1); }, function () {
        glide(z ? 900 : 60, function (t) { act.innerHTML = at(p[0], 690, 0, pan2(z), 1) + (t < .5 ? at(p[0] + Math.sin(t * 60) * 3, 672, 0, raw, .8) : at(p[0], 672 - Math.sin(t * Math.PI) * 26, 0, done, .84)) + (z ? steam(p[0], 620, 1.2) : ''); }, function () { act.innerHTML = ''; M.plates[i].push(k); busy = false; teamDraw(); teamTell('gave', i, k); });
      });
    }
    function pan2(on) { return on ? line('M96 34L150 48', 24) + line('M96 34L150 48', 13, '#F98FA8') + oval(0, 36, 112, 26, '#74839F', 5) + oval(0, 30, 112, 26, '#8E9DB8', 4.6) : ''; }
    function eat() { if (busy) return; M.done = true; V('team').innerHTML = teamEnd(M); teamTell('eat'); }

    // ---- another way: a shake
    var Q = { served: [], line: newLine() }; // who has got a shake already
    function now() { return Q.line[Math.min(Q.line.length - 1, Q.served.length)]; }
    var BODY = { icecream: 2, banana: 2, milk: -2, oatmilk: -2, coconutmilk: -2, chocolate: 1, cookies: 1, yogurt: 1, peanutbutter: 1, honey: .5, ice: 0 };
    function thick(l) { return l.reduce(function (t, k) { return t + (BODY[k] === undefined ? 1.5 : BODY[k]); }, 0); }
    function has(l) { return C.list.filter(function (k) { return l.indexOf(k) >= 0; }); }
    // what the guest wishes, and if the shake has it
    function missing() { return C.fruits.filter(function (k) { return C.list.indexOf(k) < 0; }); } // the fruit that the guest asked for and that isn't in yet
    function fruity() { return C.fruits.length ? !missing().length : kinds().length === C.count; }
    function kinds() { return has(FRUIT).filter(function (k, i, a) { return a.indexOf(k) === i; }); } // the different fruits that are in
    function cupOk(k) { return now().cup === 'any' ? k === 'glass' || k === 'paper' : k === now().cup; }
    // a taste that nobody asked for: the guest says so before it goes in
    function odd(k) { var fruit = FRUIT.indexOf(k) >= 0; if (!C.count || !fruit && ['chocolate', 'cookies', 'peanutbutter'].indexOf(k) < 0) return false; return C.fruits.length ? C.fruits.indexOf(k) < 0 : !fruit || kinds().length >= C.count && kinds().indexOf(k) < 0; } // "any two fruits" means two, not three
    var TEST = {
      cold: function () { return has(['icecream', 'ice']).length > 0; }, sweet: fruity, nomilk: function () { return !has(HASMILK).length; },
      fruity: fruity, nonuts: function () { return !has(['peanutbutter']).length; }, choc: fruity
    };
    // too thick: one glass of milk (or some ice) makes it good, always. Too thin: anything thick does. After two tries it's good in any case
    function judge() {
      C.fail = (now().wish.filter(function (w) { return !TEST[w](); })[0]) || ''; var fresh = C.list.slice(C.judged || 0), sum = thick(C.list); C.judged = C.list.length;
      if (C.told && (C.told === 'thick' ? fresh.some(function (k) { return isMilk(k) || k === 'ice'; }) : fresh.some(function (k) { return !isMilk(k) && k !== 'ice'; }))) C.eased = true;
      if (C.tries > 1 || C.list.length > 7) C.eased = true;
      C.feel = C.eased ? 'right' : now().cup === 'bowl' ? (sum < 2 ? 'thin' : 'right') : sum > 3 ? 'thick' : sum < -1 ? 'thin' : 'right'; if (!C.fail && C.feel !== 'right') { C.told = C.feel; C.tries = (C.tries || 0) + 1; }
    }
    function shakeName() { var f = C.list.filter(function (k, i, a) { return !isMilk(k) && k !== 'ice' && k !== 'icecream' && a.indexOf(k) === i; }).sort(function (a, b) { return (C.fruits.indexOf(b) >= 0) - (C.fruits.indexOf(a) >= 0); }).map(function (k) { return TASTE[k][0].toLowerCase().replace('blueberries', 'blueberry').replace('cookies', 'cookie'); }).slice(0, 2); return (f.length ? f.join(' and ') : 'ice cream') + (C.cup === 'bowl' ? ' smoothie bowl' : ' shake'); }
    function shakeTell(did, k) { var hid = has(HASMILK).filter(function (x) { return x !== 'milk'; })[0]; tell({ at: 'shake', did: did, who: C.who, step: C.step, n: C.list.length, fresh: C.list.length - C.base, what: k && TASTE[k] && TASTE[k][0].toLowerCase(), k: k, cup: k, fail: C.fail, hid: hid && TASTE[hid][0].toLowerCase(), feel: C.feel, tries: C.tries, miss: fruitWords(missing()), missMany: missing().length > 1 || missing()[0] === 'blueberries', want: C.want && ONTOP[C.want][0], got: topOk(), straw: C.wantStraw && nameOfStraw(C.wantStraw).toLowerCase(), mug: C.cup, anyFruit: C.count > 0 && !C.fruits.length, count: C.count, asked: fruitWords(C.fruits), inside: fruitWords(kinds()), extra: did === 'odd' && FRUIT.indexOf(k) >= 0, dish: shakeName(), tops: C.tops.length, last: Q.served.length >= Q.line.length, line: Q.line.length, T: now0() }); }
    function now0() { return Q.line.filter(function (p) { return p.who === C.who; })[0]; }
    function nameOfStraw(k) { return STRAWS.filter(function (s) { return s[0] === k; })[0][1]; }
    function topOk() { return !C.want || C.tops.indexOf(C.want) >= 0; }
    function wishes() { // done as soon as it is in; "no milk" and "no nuts" only after blending
      var g = q('.cr-card'), l = now().wish.map(function (w) { return { icon: PICTURE[w] || w, fruits: /^(fruity|sweet|choc)$/.test(w) && C.fruits.length ? C.fruits : undefined, text: /^(fruity|sweet)$/.test(w) && !C.fruits.length ? (C.count > 1 ? 'Any two|fruits' : 'Any|fruit') : undefined, icon2: 'fruit', done: !!((C.base || !/^no/.test(w)) && TEST[w]()) }; }).concat({ icon: now().cup === 'any' ? 'any' : HOW[now().cup], done: !!C.cup }).concat(C.step === 'top' || C.step === 'fin' ? [{ icon: C.want ? 'top' : 'anytop', text: C.want ? ONTOP[C.want][1] : undefined, art: root.ChefShake.topIcon[C.want], done: C.want ? C.tops.indexOf(C.want) >= 0 : C.tops.length > 0 || C.step === 'fin' }, { icon: C.cup === 'bowl' ? 'spoons' : C.wantStraw ? 'straw' : 'anystraw', kind: C.wantStraw, text: C.cup !== 'bowl' && C.wantStraw ? nameOfStraw(C.wantStraw) + '|straw' : undefined, done: !!(C.fin && (C.fin.straw || C.fin.spoons)) }] : []), key = JSON.stringify(l);
      if (g.dataset.key === key) return; g.dataset.key = key; g.innerHTML = at(1024, 208, 0, root.ChefTruckArt.ticket(l));
    }
    function fold(on) { // the ticket folds up after a while. One tap opens it again
      var g = q('.cr-card'); if (!C || !C.memory || !g) return; g.classList.toggle('is-folded', on); var t = q('.cr-fold'); if (!t) { g.insertAdjacentHTML('afterend', '<g class="cr-fold cr-pick" data-fold tabindex="0" role="button" aria-label="Look at the order again"><rect x="908" y="60" width="232" height="130" fill="transparent"/><g class="ch-lift">' + solid('M916 66H1132V160L1114 148L1096 160L1078 148L1060 160L1042 148L1024 160L1006 148L988 160L970 148L952 160L934 148L916 160Z', PAPER, rect(916, 60, 216, 14, '#D3DDEA')) + words(1024, 122, 32, 'Look again') + '</g></g>'); t = q('.cr-fold'); } t.style.display = on ? '' : 'none';
      if (!on) wait(6000, function () { if (view === 'shake') fold(true); });
    }
    function guest(mood) { // both hands rest on the edge of the window
      q('.cr-guest').innerHTML = at(292, 246, 0, person(now().id, mood, 'sill', false), 1.08); q('.cr-hands').innerHTML = many([-1, 1], function (s) { return at(292 + s * 56, 386, 0, solid('M-19 5C-20 -9 -11 -15 0 -15S20 -9 19 5C18 13 -18 13 -19 5Z', skinOf(now().id), line('M-6 1V9M6 1V9', 3.4), 4.6)); }); }
    function jug(o) { var fresh = C.list.length > C.base && !C.spin, bad = C.step === 'spoiled'; q('.cr-blend').innerHTML = (fresh && C.step === 'mix' || bad ? '<ellipse class="cr-glow" cx="700" cy="446" rx="132" ry="70" fill="' + YELLOW + '"/>' : '') + '<g data-blender tabindex="0" role="button" aria-label="' + (bad ? 'Wash the blender' : 'Blend') + '" class="cr-pick"><rect x="592" y="120" width="216" height="384" fill="transparent"/>' + at(700, 494, 0, '<g class="cr-blender' + (C.spin ? ' is-on' : '') + '">' + root.ChefWare.blender(Object.assign({ list: C.list, base: C.base, skin: C.skin, lid: 0, color: shakeColor(C.spin || !C.base ? C.list : C.list.slice(0, C.base)) }, o || {})) + '</g>', .98) + '</g>'; }
    function shakeStart(o) { if (o && o.people) Q = { served: [], line: o.people.map(function (id) { return orderOf(byId(id), o); }) }; else if (Q.served.length >= Q.line.length) { Q.served = []; Q.line = newLine().map(function (p) { return orderOf(p); }); } C = { who: now().who, want: now().want, fruits: now().fruits, count: now().count, wantStraw: now().straw, skin: Math.floor(Math.random() * 4), design: Math.floor(Math.random() * 4), step: 'mix', list: [], base: 0, cup: '', queue: [], tops: [], page: 0 }; V('shake').innerHTML = shakeView(now()); V('shake').dataset.step = 'mix'; guest('smile'); jug(); wishes(); turnPage(0); if (o && o.memory) C.memory = true; }
    // somebody else would like one, too. Other people every time, as long as the child wants to go on
    function another() {
      if (busy || !C || C.step !== 'done') return; if (!waiting.length) waiting = ['yara', 'zuri', 'grandpa', 'tama', 'nana', 'momCurly'].map(function (id) { return [Math.random(), id]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }).filter(function (id) { return id !== now().id; });
      shakeStart({ people: [waiting.shift()] }); shakeTell('open');
    }
    var waiting = [];
    function turnPage(d) { if (!C) return; C.page = (C.page + d + 3) % 3; q('.cr-pages').style.transform = 'translateX(' + -840 * C.page + 'px)'; V('shake').querySelectorAll('.cr-dot').forEach(function (g, i) { g.setAttribute('fill', i === C.page ? YELLOW : PAPER); }); V('shake').querySelectorAll('.cr-page').forEach(function (g, i) { g.style.visibility = i === C.page ? '' : 'hidden'; }); }
    function glide(ms, step, end) { var mine = token; if (calm) { step(1); return end(); } var t0 = performance.now(); (function go(t) { if (mine !== token) return; var k = Math.max(0, Math.min(1, (t - t0) / ms)); step(k); if (k < 1) requestAnimationFrame(go); else end(); })(t0); }
    function soft(k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
    function bottleOf(k) { var b = FOOD.milk(); return k === 'milk' ? b : b.split('#8FB1EE').join(k === 'oatmilk' ? '#A5D3A4' : '#7DCFC8').split('#7196DC').join(k === 'oatmilk' ? '#82BC88' : '#5FB7B0'); }
    // milk is poured. Fruit and chocolate are cut on the board first. Ice and ice cream drop right in
    function mix(k, p) {
      if (C.step !== 'mix') return; if (busy) { if (!C.spin && C.queue.length < 3) C.queue.push(k); return; }
      if (C.list.length - C.base > 4 || C.list.length > 8) return shakeTell('full');
      if (odd(k)) { no(q('[data-mix=' + k + ']')); guest('surprised'); wait(1600, function () { if (C && C.step === 'mix' && !busy) guest('smile'); }); return shakeTell('odd', k); }
      busy = true; var from = p || spotOf(k), act = q('.cr-act'), W = root.ChefWare; shakeTell(isMilk(k) ? 'pour' : DROPS.indexOf(k) >= 0 ? 'drop' : 'cut', k);
      function done() { act.innerHTML = ''; V('shake').classList.remove('is-cutting'); if (!isMilk(k)) ring(k === 'icecream' ? 'c-scoop' : 'c-drop', true); C.list.push(k); jug(C.queue.length ? { lid: 1 } : {}); busy = false; if (!C.queue.length) glide(260, function (t) { jug({ lid: 1 - soft(t) }); }, function () {}); shakeTell('add', k); if (C.queue.length) mix(C.queue.shift()); }
      function fly(to, end) { glide(380, function (t) { t = soft(t); jug({ lid: t }); act.innerHTML = at(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, 0, foodArt(k), .84); }, end); }
      function fall(starts, rest) { // the pieces fly over the edge one after another and land in the glass
        var o = { list: C.list, base: C.base }, row = C.list.slice(C.base).filter(function (x) { return !isMilk(x); }).length, n = starts.length;
        glide(420 + n * 170, function (t) { act.innerHTML = (rest || '') + many(starts, function (st, i) { var a = Math.max(0, Math.min(1, (t * (420 + n * 170) - i * 170) / 420)), e = W.seat(o, row, i % 3 - 1), ex = 700 + e[0] * .98, ey = 494 + e[1] * .98, up = Math.min(1, a / .55), dn = Math.max(0, (a - .55) / .45), x = st[0] + (700 + (i % 3 - 1) * 22 - st[0]) * up, y = st[1] + (112 - st[1]) * (1 - Math.pow(1 - up, 2)); if (dn) { x += (ex - x) * dn; y += (ey - y) * dn * dn; } return at(x, y, a * 200 * (i % 2 ? 1 : -1), piece(k)); }); }, done);
      }
      if (isMilk(k)) { // the bottle tips over the edge, the milk runs and the glass fills up
        var rest = [622, 84], tilt = k === 'milk' ? 100 : 110;
        return glide(460, function (t) { t = soft(t); jug({ lid: t }); act.innerHTML = at(from[0] + (rest[0] - from[0]) * t, from[1] - 80 + (rest[1] - from[1] + 80) * t, 0, W.bottle(k, 0, .9)); }, function () {
          C.list.push(k); var milk = true; streaming(function () { return milk; }); glide(1900, function (t) { if (t > .82) milk = false; var a = Math.min(1, t / .22), b = Math.max(0, (t - .84) / .16), p = Math.max(0, Math.min(1, (t - .24) / .6)), lx = rest[0] + 46 * soft(a) - 46 * soft(b), ly = rest[1] + 22 * soft(a) - 22 * soft(b), end = 494 - 112 - Math.min(150, (C.base * 22 + 20 + p * 30)); jug({ lid: 1, pour: p }); act.innerHTML = (t > .2 && t < .9 ? W.stream(lx, ly, 700, end, 15, k === 'oatmilk' ? '#FBF1DC' : '#FFFEFA', t * 1.9, { head: Math.min(1, (t - .2) / .12), tail: Math.max(0, (t - .82) / .08) }) : '') + at(lx, ly, 0, W.bottle(k, tilt * soft(a) * (1 - soft(b)), .9 - .35 * p)); }, function () { milk = false; C.list.pop(); done(); });
        });
      }
      if (DROPS.indexOf(k) >= 0) return fly([700, 60], function () { fall([[666, 74], [700, 60], [734, 74]]); });
      V('shake').classList.add('is-cutting'); fly([1000, 440], function () {
        var cuts = W.cuttingSpots(k).length, cutNow = 0; glide(1900, function (t) { var c = Math.min(cuts, Math.floor((t - .07) / .8 * cuts + .58)); if (c > cutNow) { cutNow = c; ring('c-chop', true); } act.innerHTML = at(1000, 452, 0, W.cutting(k, t)); }, function () { fall(W.cuttingSpots(k).slice(0, 5).map(function (p) { return [1000 + p[0], 452 + p[1]]; }), at(1000, 452, 0, W.cutting(k, 0, { hand: false, board: true })).replace(/^<g /, '<g style="display:none" ')); });
      });
    }
    function less() { // only takes out what is not blended yet
      if (busy || C.step !== 'mix' || C.list.length <= C.base) return; C.list.pop(); jug(); shakeTell('less');
    }
    function wash() { if (busy) return; busy = true; shakeTell('wash'); var l = C.list.slice(); glide(900, function (t) { q('.cr-blend').innerHTML = at(700, 494 - Math.sin(t * Math.PI) * 60, Math.sin(t * Math.PI) * 100, root.ChefWare.blender({ list: t < .5 ? l : [], base: t < .5 ? l.length : 0, color: shakeColor(l), skin: C.skin, cord: false }), .98); }, function () { busy = false; var k = C.skin; C.list = []; C.base = C.judged = C.tries = 0; C.told = ''; C.eased = false; C.step = 'mix'; C.queue = []; C.skin = k; jug(); wishes(); guest('smile'); shakeTell('washed'); }); }
    function blend() {
      if (busy || C.step !== 'mix') return; if (C.list.length <= C.base) { no(q('.cr-blender')); return shakeTell('empty'); }
      busy = C.spin = true; var was = C.base ? shakeColor(C.list.slice(0, C.base)) : '', before = C.base; shakeTell('blend'); ring('c-blend', true);
      glide(2200, function (t) { jug({ base: before, on: true, spin: t * 9 % 1, mix: soft(t), was: was || undefined }); }, function () { busy = C.spin = false; C.base = C.list.length; jug(); judge(); wishes(); var good = !C.fail && C.feel === 'right', bad = C.fail === 'nomilk' || C.fail === 'nonuts'; if (bad) { C.step = 'spoiled'; jug(); } guest(good ? 'happy' : bad ? 'worried' : 'thinking'); if (good) { C.step = 'cup'; V('shake').dataset.step = 'cup'; } shakeTell('mixed'); });
    }
    function cupShow(o) { q('.cr-cupnow').innerHTML = shadow(700, 494, 84, 9, .16) + (C.step === 'top' ? '<g data-give tabindex="0" role="button" aria-label="The cup is ready" class="cr-pick"><rect x="576" y="130" width="250" height="374" fill="transparent"/>' : '<g>') + at(700, 490, 0, cupNow(C.cup, C.color, Object.assign({ design: C.design, strawKind: C.straw, fill: 1, tops: C.tops }, o || {})), 1.5) + '</g>'; }
    // the right cup comes to the front, and the jug pours the shake into it
    function takeCup(k) {
      if (C.step !== 'cup' || busy) return; if (!cupOk(k)) { no(q('[data-cup=' + k + ']')); guest('thinking'); return shakeTell('cup', k); }
      C.cup = k; q('.cr-fin').innerHTML = finView(k); C.color = shakeColor(C.list); wishes(); busy = true; C.step = 'pour'; V('shake').dataset.step = 'pour'; shakeTell('filling', k);
      var W = root.ChefWare, act = q('.cr-act'), x0 = 230 + CUPS.map(function (c) { return c[0]; }).indexOf(k) * 370, g = q('.cr-cupnow'), Z = 1.9, K = 1.3, rim = { glass: 178, paper: 150, bowl: 94 }[k], lip = [772, 806 - rim * Z - 74], full = .92, a0 = W.tiltFor('jug', full); q('.cr-blend').innerHTML = '';
      function jugAt(x, y, a, l, s) { return at(x, y, 0, W.pourJug(a, l, C.color, { skin: C.skin }), s); }
      glide(760, function (t) { t = soft(t); g.innerHTML = shadow(x0 + (818 - x0) * t, 812, 90 + 40 * t, 11, .14) + at(x0 + (818 - x0) * t, 806, 0, cupNow(k, C.color, { design: C.design }), 1.06 + (Z - 1.06) * t); act.innerHTML = jugAt(746 + (lip[0] - 746) * t, 164 + (lip[1] - 164) * t, a0 * .8 * t, full, 1 + (K - 1) * t); }, function () {
        var runs = true; streaming(function () { return runs; }); glide(3000, function (t) { if (t > .95) runs = false; var f = Math.min(1, Math.max(0, (t - .1) / .82)), l = full * (1 - f), a = t < .1 ? a0 * (.8 + 2 * t) : W.tiltFor('jug', Math.max(.02, l)), w = t < .06 || t > .97 ? 0 : t > .9 ? 15 * (.97 - t) / .07 : Math.min(15, (t - .06) * 220);
          g.innerHTML = shadow(818, 812, 130, 11, .14) + at(818, 806, 0, cupNow(k, C.color, { design: C.design, fill: f, stream: w, from: [(lip[0] - 818) / Z, (lip[1] - 806) / Z], t: t * 3 }), Z); act.innerHTML = jugAt(lip[0], lip[1], a, l, K); }, function () {
          runs = false; glide(460, function (t) { t = soft(t); act.innerHTML = '<g opacity="' + (1 - t) + '">' + jugAt(lip[0] - 60 * t, lip[1] - 120 * t, W.tiltFor('jug', .02) * (1 - .6 * t), 0, K) + '</g>'; g.innerHTML = at(818 - 118 * t, 806 - 316 * t, 0, cupNow(k, C.color, { design: C.design, fill: 1 }), Z - .4 * t); }, function () { act.innerHTML = ''; busy = false; C.step = 'top'; V('shake').dataset.step = 'top'; cupShow(); wishes(); guest('happy'); shakeTell('poured', k); });
        });
      });
    }
    function topping(k) {
      if (C.step !== 'top' || busy) return; var b = q('[data-top=' + k + ']');
      if (C.tops.indexOf(k) >= 0) { C.tops.splice(C.tops.indexOf(k), 1); b.classList.remove('is-chosen'); cupShow(); wishes(); return shakeTell('topoff', k); }
      if (now().wish[0] === 'nomilk' && (k === 'sauce' || k === 'crumbs')) { no(b); return shakeTell('topmilk', k); }
      busy = true; var n = TOPS.map(function (t) { return t[0]; }).indexOf(k), fx = 178 + (n % 4) * 282, fy = 588 + Math.floor(n / 4) * 178, act = q('.cr-act'), ty = C.cup === 'bowl' ? 150 : 100, tip = k === 'cherry' || k === 'mint' ? 0 : 118;
      glide(480, function (t) { t = soft(t); act.innerHTML = at(fx + (636 - fx) * t, fy + (ty - fy) * t, tip * Math.max(0, t * 2 - 1), root.ChefShake.topIcon[k](), .76); }, function () {
        ring(/sprinkles|crumbs|flakes/.test(k) ? 'c-sprinkle' : 'c-top', true); C.tops.push(k); b.classList.add('is-chosen'); cupShow({ fresh: k }); wishes(); shakeTell('topped', k); wait(420, function () { act.innerHTML = ''; busy = false; });
      });
    }
    function finish() {
      if (C.step !== 'top') return; if (busy) return wait(200, function () { if (C && C.step === 'top') finish(); }); // the last topping is still falling
      if (!topOk()) { no(q('[data-top=' + C.want + ']')); return shakeTell('want'); }
      C.step = 'fin'; C.fin = {}; V('shake').dataset.step = 'fin'; wishes(); shakeTell('fin'); }
    function finPart(k, kind) {
      if (C.step !== 'fin' || busy || C.fin[k]) return; if (k === 'straw' && C.cup === 'paper' && !C.fin.lid) { no(q('[data-fin=straw]')); return shakeTell('lidfirst'); }
      if (k === 'straw' && C.wantStraw && kind !== C.wantStraw) { no(q('[data-fin=straw][data-kind=' + kind + ']')); return shakeTell('straw'); }
      busy = true; if (k === 'straw') C.straw = kind || 'striped'; q('[data-fin=' + k + ']' + (kind ? '[data-kind=' + kind + ']' : '')).style.visibility = 'hidden'; glide(620, function (t) { var o = Object.assign({}, C.fin); o[k] = Math.max(.02, soft(t)); cupShow(o); }, function () {
        ring('c-put', true); C.fin[k] = 1; cupShow(C.fin); busy = false; wishes(); if (k === 'lid') return shakeTell('lidon');
        busy = true; V('shake').dataset.step = 'ready'; shakeTell('ready'); wait(900, function () { busy = false; C.step = 'done'; C.done = true; Q.served.push({ id: now().id, who: C.who, cup: C.cup, design: C.design, straw: C.straw, color: C.color, tops: C.tops.slice(), list: C.list.slice() }); V('shake').dataset.step = 'done'; q('.cr-final').innerHTML = shakeEnd(Q); room(); shakeTell('done'); });
      });
    }

    // ---- ice pops
    function layers() { return I.layers.map(function (l) { return [l[0], l[1]]; }); }
    function full() { return I.layers.reduce(function (t, l) { return t + l[1]; }, 0); }
    function popsDraw(o) {
      var m = q('.cr-mold'); if (I.done) { m.innerHTML = popsEnd(I); q('.cr-choose').innerHTML = ''; return; }
      m.innerHTML = at(330, 490, 0, root.ChefCool.mold(Object.assign({ shape: I.shape, layers: layers(), pieces: I.list, ice: I.ice || 0, stick: I.stick || 0 }, o || {})), 1.18) + stickGlass(I.list.length && full() > .3);
    }
    function popsPage(n) { I.page = Math.max(0, Math.min(2, n)); q('.cr-choose').innerHTML = popsPanel(I); }
    function popsTell(did, k) { var b = root.ChefCool.bases.filter(function (x) { return x.id === k; })[0], f = FILLS.filter(function (x) { return x[0] === k; })[0]; tell({ at: 'pops', did: did, test: I.test && byId(I.kids[0]) ? byId(I.kids[0]).who : '', page: I.page, n: I.list.length, fill: full(), juice: full() > 0, colors: I.layers.length, what: b ? b.name.toLowerCase() : f ? f[1].toLowerCase() : '', shape: root.ChefCool.shapes[I.shape].name }); }
    function popsStart(o) { I = { test: o && o.test, kids: o && o.kids ? o.kids.slice() : newLine().slice(0, 2).map(function (p) { return p.id; }), list: [], layers: [], shape: 0, page: 0, done: false }; V('pops').innerHTML = popsView(); popsDraw(); popsPage(0); }
    function inMold(p) { return [(p[0] - 330) / 1.18, (p[1] - 490) / 1.18]; }
    function put(k, p) { // it stays where the child lets go. A tap or a key: a free place near the middle
      if (busy || I.done) return; if (full() < .05) return popsTell('nojuice'); var y0 = root.ChefCool.surfaceY(full()), c;
      if (I.list.length > 9) { q('.cr-mold').classList.remove('is-no'); void q('.cr-mold').getBoundingClientRect(); q('.cr-mold').classList.add('is-no'); return popsTell('full'); }
      if (p) { c = inMold(p); if (!root.ChefCool.inMold(I.shape, c[0], c[1], 6)) return popsTell('missed'); if (c[1] < y0 + 4) c[1] = y0 + 24; if (!root.ChefCool.inMold(I.shape, c[0], c[1], 22)) c[0] *= .8; }
      else for (var i = 0; i < 60; i++) { c = [(Math.random() - .5) * 200, y0 + 30 + Math.random() * (150 - y0)]; if (root.ChefCool.inMold(I.shape, c[0], c[1], 30) && I.list.every(function (l) { return Math.hypot(l[1] - c[0], l[2] - c[1]) > 58 - i * .7; })) break; }
      I.list.push([k, Math.round(c[0]), Math.round(c[1]), (I.list.length * 53) % 70 - 35]); ring('c-drop', true); popsDraw(); popsTell('add', k);
    }
    // the jug: hold it over the mold and it pours, move away and it stops. A tap pours a third
    var J2 = null;
    function jugOver(p) { return p[0] > 150 && p[0] < 560 && p[1] < 560; }
    function jugArt(k, x, y, t) { var a = 62 * t; return at(x, y, 0, root.ChefCool.basejug(k, a, 1 - .5 * t * Math.min(1, full())), 1); }
    function addTo(k, a) { var l = I.layers[I.layers.length - 1]; a = Math.min(a, 1 - full()); if (a <= 0) return false; if (l && l[0] === k) l[1] += a; else if (I.layers.length < 4) I.layers.push([k, a]); else l[1] += a; return true; }
    function jugStart(k) { if (full() > .99) return popsTell('brim'); J2 = { k: k, p: null, t: 0 }; var mine = token, last = performance.now(), told = false, J = J2; streaming(function () { return J2 === J && J.run; }); (function go(now) { if (!J2 || mine !== token) return; var dt = Math.min(60, now - last) / 1000; last = now; if (J2.p) { var over = jugOver(J2.p) && full() < 1; J2.t = Math.max(0, Math.min(1, J2.t + (over ? dt * 3.2 : -dt * 4))); var x = J2.t > .02 ? Math.max(300, Math.min(420, J2.p[0])) : J2.p[0], y = J2.t > .02 ? Math.min(210, J2.p[1]) : J2.p[1], run = J2.t > .75; J2.run = run; if (run) { if (!told) { told = true; popsTell('pouring', J2.k); } addTo(J2.k, dt * .34); popsDraw(); } q('.cr-act4').innerHTML = (run ? root.ChefCool.stream(J2.k, Math.min(400, x), y + 6, 490 + 1.18 * root.ChefCool.surfaceY(full()), 18) : '') + jugArt(J2.k, x, y, J2.t); if (run && full() >= .999) { jugEnd(); return popsTell('brim'); } } requestAnimationFrame(go); })(last); }
    function jugEnd() { var k = J2 && J2.k; J2 = null; q('.cr-act4').innerHTML = ''; popsDraw(); return k; }
    function pourTap(k) { if (busy || I.done) return; if (full() > .99) return popsTell('brim'); busy = true; popsTell('pouring', k); ring('c-cream', true); var got = 0; glide(1500, function (t) { var a = Math.min(1, t / .2) * Math.min(1, (1 - t) / .15), want = Math.max(0, Math.min(1, (t - .2) / .65)) * .34; addTo(k, want - got); got = want; popsDraw(); q('.cr-act4').innerHTML = (a > .8 ? root.ChefCool.stream(k, 350, 200, 490 + 1.18 * root.ChefCool.surfaceY(full()), 18) : '') + jugArt(k, 350, 194, a); }, function () { busy = false; q('.cr-act4').innerHTML = ''; popsDraw(); popsTell(full() > .99 ? 'brim' : 'juice', k); }); }
    function popsLess() { if (busy || !I.list.length) return; I.list.pop(); popsDraw(); popsTell('less'); }
    function freeze() {
      if (busy || I.done) return; if (full() < .3) return popsTell('nojuice'); if (!I.list.length) return popsTell('nofruit'); busy = true; popsTell('freeze');
      glide(520, function (t) { I.stick = Math.max(.01, soft(t)); popsDraw(); }, function () { ring('c-put', true); glide(1900, function (t) { I.ice = t; popsDraw(); }, function () { wait(500, function () { busy = false; I.done = true; popsDraw(); room(); popsTell('done'); }); }); });
    }

    function open(v, o) {
      if (v === 'jobs') { jobsStart(o); show(v); return jobsTell('open'); }
      if (v === 'cook') { if (!o && (!J || !J.ok)) return; cookStart(o); show(v); return cookTell('open'); }
      if (v === 'team') { teamStart(); show(v); return teamTell('open'); }
      if (v === 'apron') { apronOpen(0); show(v); return apronIntro(); }
      if (v === 'shake') { shakeStart(o); show(v); fold(false); return shakeTell('open'); }
      if (v === 'pops') { popsStart(o); show(v); return popsTell('open'); }
      if (C && !C.done) C = null; if (I && !I.done) I = null; if (J && !J.served) J = null;
      room(); show('room'); tell({ at: which, did: J && J.served ? 'worked' : Q.served.length ? 'served' : 'open', done: J && J.served, n: Q.served.length, next: which === 'truck' && Q.line[Q.served.length] || null });
    }
    function trayAt(p) { return p[1] < 700 ? p[0] < 403 ? 0 : p[0] < 797 ? 1 : 2 : -1; }
    svg.addEventListener('pointerdown', function (e) {
      if (e.button || D || busy && !(view === 'shake' && C.step === 'mix')) return; var p = point(e), g;
      if (view === 'jobs' && !J.ok && (g = e.target.closest('[data-job], [data-card], [data-shelf]')) && !g.classList.contains('is-clean')) { var n = g.dataset.shelf !== undefined ? +g.dataset.shelf : g.dataset.job === undefined ? J.cur : +g.dataset.job; D = { kind: 'job', i: n, el: g, shelf: g.dataset.shelf !== undefined, card: g.dataset.job === undefined, art: at(0, 0, 0, FOOD[J.p[n].k](), .9) }; }
      else if (view === 'shake' && C.step === 'mix' && (g = e.target.closest('[data-mix]'))) D = { kind: 'mix', id: g.dataset.mix, el: g, art: at(0, 0, 0, foodArt(g.dataset.mix), .84) };
      else if (view === 'shake' && C.step === 'mix' && p[1] > 508 && !e.target.closest('[data-turn]')) D = { kind: 'swipe', el: svg, art: '' };
      else if (view === 'pops' && !I.done && (g = e.target.closest('[data-bit]'))) D = { kind: 'bit', id: g.dataset.bit, el: g, art: at(0, 0, 0, root.ChefCool.piece[g.dataset.bit](), 1.45) };
      else if (view === 'pops' && !I.done && (g = e.target.closest('[data-base]'))) D = { kind: 'base', id: g.dataset.base, el: g, art: '' };
      else if (view === 'team' && !M.done && (g = e.target.closest('[data-cold]'))) D = { kind: 'cold', id: g.dataset.cold, el: g, art: root.ChefCool.food[g.dataset.cold]() };
      else if (view === 'cook' && !J.served && T.step === 'burnt' && e.target.closest('[data-pan]')) D = { kind: 'burnt', el: q('.cr-onpan'), art: root.ChefPan.tortilla(1, .42, 107) };
      else if (view === 'cook' && !J.served && (g = e.target.closest('[data-taco]'))) D = { kind: 'taco', el: g, art: at(0, 0, 0, open_(T.fill, T.sauce), .9) };
      else if (view === 'cook' && !J.served && (g = e.target.closest('[data-fill]'))) D = { kind: 'fill', id: g.dataset.fill, el: g, art: many([-1, 0, 1], function (n) { return at(n * 30, n ? 8 : -8, n * 40, bit(g.dataset.fill), 1.6); }) };
      else if (view === 'cook' && !J.served && (g = e.target.closest('[data-sauce]'))) D = { kind: 'sauce', id: g.dataset.sauce, el: g, art: FOOD.bottle(g.dataset.sauce) };
      if (!D) return; D.from = p; e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch (x) { /* no matter */ }
    });
    svg.addEventListener('pointermove', function (e) {
      if (!D) return; var p = point(e); if (Math.hypot(p[0] - D.from[0], p[1] - D.from[1]) > 12) D.moved = true; if (!D.moved) return;
      if (D.kind === 'base') { if (!D.on) { D.on = true; jugStart(D.id); } if (J2) J2.p = p; return; }
      if (D.kind === 'mix' && !D.way) { D.way = 1; if (Math.abs(p[0] - D.from[0]) > 1.4 * Math.abs(p[1] - D.from[1])) D.kind = 'swipe'; } if (D.kind === 'swipe') return;
      if (D.kind === 'job') { D.el.style.opacity = 0; svg.querySelectorAll('[data-tray]').forEach(function (t) { t.classList.toggle('is-over', +t.dataset.tray === trayAt(p)); }); }
      if (D.kind === 'burnt' || D.kind === 'taco') { D.el.style.opacity = 0; q('.cr-bin').classList.toggle('is-open', p[0] < 200 && p[1] > 600); q('.cr-plate').classList.toggle('is-over', D.kind === 'taco' && onPlate(p)); }
      V(view).querySelector('.ch-drag').innerHTML = at(p[0], p[1], 0, D.art, 1.1);
    });
    var lifted = 0; function onPlate(p) { return p[0] > 1010 && p[1] > 330 && p[1] < 680; }
    function drop(e) {
      if (!D) return; if (!D.moved) lifted = Date.now(); var d = D, p = point(e), g = V(view).querySelector('.ch-drag'); D = null; if (g) g.innerHTML = ''; d.el.style.opacity = ''; svg.querySelectorAll('.is-over').forEach(function (t) { t.classList.remove('is-over'); });
      if (e.type === 'pointercancel') return;
      if (d.kind === 'base') { lifted = Date.now(); if (!d.moved) { jugEnd(); return pourTap(d.id); } var had = J2 && J2.k; jugEnd(); return had && popsTell(full() ? 'juice' : 'overit', d.id); }
      if (d.kind === 'cold') { if (!d.moved) return; lifted = Date.now(); var pl = p[1] > 640 ? Math.max(0, Math.min(3, Math.round((p[0] - 180) / 280))) : -1; return pl < 0 ? teamTell('missed') : teamPut(d.id, pl, p); }
      if (view === 'cook') { lifted = Date.now(); q('.cr-bin').classList.remove('is-open'); var toBin = d.moved && p[0] < 200 && p[1] > 600;
        if (d.kind === 'burnt') return !d.moved || toBin ? trash(d.moved && p) : cookTell('burnt');
        if (d.kind === 'taco') return toBin ? trash(p) : !d.moved || onPlate(p) ? serveTaco() : cookTell('dragit');
        if (d.kind === 'sauce') return d.moved && !(p[1] < 660 && p[0] > 410 && p[0] < 806) ? cookTell('missed') : squeeze(d.id);
        return d.moved && p[1] < 660 && !(p[0] > 410 && p[0] < 806) ? cookTell('missed') : d.moved && p[1] > 660 ? 0 : fill(d.id); }
      if (d.kind === 'swipe') { if (Math.abs(p[0] - d.from[0]) > 50) { lifted = Date.now(); turnPage(p[0] < d.from[0] ? 1 : -1); } return; }
      if (d.kind === 'job') { var t = trayAt(p); if (!d.moved) { if (d.shelf) { J.cur = d.i; jobsDraw(); } } if (!d.moved) return d.card ? jobsTell('who') : takeBack(d.i); if (t < 0) return d.card ? jobsTell('missed') : takeBack(d.i); if (J.p[d.i].at === t) return; J.p[d.i].at = -1; J.cur = d.i; return assign(t); }
      if (d.kind === 'mix') return d.moved && (p[1] > 506 || p[0] < 480 || p[0] > 850) ? shakeTell('missed') : mix(d.id, d.moved && p);
      put(d.id, d.moved && p);
    }
    svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
    svg.addEventListener('touchmove', function (e) { if (D) e.preventDefault(); }, { passive: false });
    function press(b) { if (b.dataset.fold !== undefined) fold(false); else if (b.dataset.tap === 'work') work(); else if (b.dataset.tap) open(b.dataset.tap); else if (b.dataset.tray) { if (!J.ok) assign(+b.dataset.tray); } else if (b.dataset.cup) takeCup(b.dataset.cup); else if (b.dataset.turn) turnPage(+b.dataset.turn); else if (b.dataset.top) topping(b.dataset.top); else if (b.dataset.fin) finPart(b.dataset.fin, b.dataset.kind); else if (b.dataset.base) pourTap(b.dataset.base); else if (b.dataset.shape) { if (busy) return; I.shape = +b.dataset.shape; I.list = I.list.filter(function (l) { return root.ChefCool.inMold(I.shape, l[1], l[2], 10); }); popsDraw(); popsPage(0); popsTell('shape'); } else if (b.dataset.popage) { popsPage(I.page + +b.dataset.popage); popsTell('page'); } else if (b.dataset.stick !== undefined) freeze(); else if (b.dataset.pan !== undefined) pan(); else if (b.dataset.bin !== undefined) trash(); else if (b.dataset.cold) { M.cur = M.cur === b.dataset.cold ? null : b.dataset.cold; teamDraw(); teamTell(M.cur ? 'took' : 'open'); } else if (b.dataset.plate) { if (M.cur) teamPut(M.cur, +b.dataset.plate); else teamTell('ask', +b.dataset.plate); } else if (b.dataset.eat !== undefined) eat(); else if (b.dataset.blender !== undefined) { if (C.step === 'spoiled' || C.step === 'mix' && C.list.length > 8 && C.list.length === C.base) wash(); else blend(); } else if (b.dataset.give !== undefined) finish(); else if (b.dataset.clock !== undefined) (J.cur === null ? work() : jobsTell('who')); else if (b.dataset.photo !== undefined) apronNext(); else if (b.dataset.who) apronOpen(+b.dataset.who, true); else if (b.dataset.wear) wear(b.dataset.wear, +b.dataset.n); }
    var TAPS = '[data-tap], [data-fold], [data-tray], [data-cup], [data-turn], [data-top], [data-fin], [data-base], [data-shape], [data-popage], [data-stick], [data-pan], [data-bin], [data-cold], [data-plate], [data-eat], [data-blender], [data-give], [data-clock], [data-photo], [data-who], [data-wear]';
    svg.addEventListener('click', function (e) { var b = e.target.closest(TAPS); if (b && !((b.dataset.tray || b.dataset.pan !== undefined || b.dataset.cold || b.dataset.plate || b.dataset.base || b.dataset.stick !== undefined) && Date.now() - lifted < 250)) press(b); }); // the click that belongs to a finger just lifted from a job is not a second tap
    svg.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return; var b = e.target.closest(TAPS + ', [data-job], [data-card], [data-shelf], [data-mix], [data-bit], [data-fill], [data-taco], [data-sauce]'); if (!b) return; e.preventDefault();
      if (b.dataset.mix) mix(b.dataset.mix); else if (b.dataset.fill) fill(b.dataset.fill); else if (b.dataset.sauce) squeeze(b.dataset.sauce); else if (b.dataset.taco !== undefined) serveTaco(); else if (b.dataset.bit) put(b.dataset.bit); else if (b.dataset.job) takeBack(+b.dataset.job); else if (b.dataset.shelf) { J.cur = +b.dataset.shelf; jobsDraw(); jobsTell('who'); } else if (b.dataset.card !== undefined) jobsTell('who'); else press(b);
    });
    room(); svg.dataset.at = 'room';
    return { open: open, topOk: topOk, another: another, work: work, blend: blend, wash: wash, finish: finish, less: function () { (view === 'pops' ? popsLess : less)(); }, freeze: freeze, serveTaco: serveTaco, nextApron: apronNext, wearing: WEAR, stop: function () { token++; }, stuck: function () { if (busy || D) return; if (view === 'jobs') jobsTell('stuck'); else if (view === 'cook' && !J.served) cookTell('stuck'); else if (view === 'team' && !M.done) teamTell('stuck'); else if (view === 'shake' && C.step !== 'done') shakeTell('stuck'); else if (view === 'pops' && !I.done) popsTell('stuck'); else if (view === 'apron' && !A.given) apronTell('stuck'); }, state: function () { return { T: T, J: J, C: C, I: I, A: A, Q: Q, view: view, busy: busy }; } };
  }
  root.ChefRooms = { person: person, defs: defs2, start: start, people: PEOPLE };
})(typeof window !== 'undefined' ? window : this);
