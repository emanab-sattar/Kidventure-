// Hoot's Clinic: listen, pick the right tool, and help each patient feel better. One short day of 5 patients, then it closes (jobkit.js).
// No medicine in the game: only checking, cleaning, resting and kind words.
function startDoctor(box) {
  var A = ART, K = A.K, T = A.T, p = A.p, r = A.r, c = A.c, e = A.e, at = A.at, ln = A.ln, many = A.many, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone;
  var M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', FONT = 'font-family="Fredoka,sans-serif" font-weight="600"', mood = '';

  // ----- the tools, about 56 wide, the middle is 0,0. "day" is when they arrive -----
  var TOOLS = {
    temp: { name: 'Thermometer', day: 1, no: 'That one shows how hot you are.', art: '<g transform="rotate(40)">' + r(-6, -27, 12, 42, 6, '#fff', M) + c(0, 17, 9, '#F0665C', M) + r(-2, -10, 4, 24, 2, '#F0665C', '') + ln('M2.6 -18 h3 M2.6 -11 h3 M2.6 -4 h3', K, 1.5) + '</g>' },
    heart: { name: 'Stethoscope', day: 1, no: 'That one listens to your heart.', art: ln('M-15 -24 C-20 2 -6 6 -4 6 C-2 6 12 2 7 -24 M-4 6 C-4 26 16 24 16 8', K, 6.4) + ln('M-15 -24 C-20 2 -6 6 -4 6 C-2 6 12 2 7 -24 M-4 6 C-4 26 16 24 16 8', '#8FB4F5', 2.8) + c(16, 2, 8, '#E3E9F4', M) + c(16, 2, 3, '#8FB4F5', '') },
    cut: { name: 'Bandage', day: 1, no: 'That one is for scrapes.', art: JOB.ART_FOR.bandage() },
    eyes: { name: 'Glasses', day: 2, no: 'Those help you see.', art: ln('M-5 0 Q0 -5 5 0 M-24 -3 L-27 -10 M24 -3 L27 -10', K, 3) + c(-14, 1, 11, '#DDF1FB', 'stroke="#E5705F" stroke-width="4"') + c(14, 1, 11, '#DDF1FB', 'stroke="#E5705F" stroke-width="4"') + ln('M-19 -2 l5 -4 M9 -2 l5 -4', '#fff', 2.4) },
    bone: { name: 'X-ray', day: 3, no: 'That one looks at bones.', art: r(-22, -25, 44, 50, 5, '#35677A', M) + r(-17, -20, 34, 40, 2, '#4A8296', '') + '<g transform="rotate(35)">' + ln('M0 -9 V9', '#F3FBFF', 6) + [[-3.4, -11], [3.4, -11], [-3.4, 11], [3.4, 11]].map(function (q) { return c(q[0], q[1], 4.2, '#F3FBFF', ''); }).join('') + '</g>' },
    teeth: { name: 'Toothbrush', day: 4, no: 'That one cleans teeth.', art: '<g transform="rotate(-38)">' + r(-27, -3.4, 54, 7, 3.5, '#6DBB92', M) + r(8, -13, 18, 10, 2, '#fff', M) + ln('M12.5 -12 v8 M17 -12 v8 M21.5 -12 v8', '#9CC4F4', 2) + p('M8 -13 q4 -7 9 -4 q6 -4 9 4 Z', '#BFE6F7', M) + '</g>' }
  };
  // [what the patient says, ...]
  var SAYS = { temp: ['I feel so hot. My head is warm.', 'I am hot, then cold, then hot!', 'I am shaking, but my head is hot.', 'I feel like I am in an oven!'], heart: ['I ran so fast! Boom, boom, boom!', 'Is my heart okay? Can you listen?', 'I climbed all the stairs. Can you hear it?', 'Something goes thump, thump in my chest.'], cut: ['I fell off my bike. My knee hurts.', 'Ouch! I scraped my elbow.', 'I slid on the stones at playtime.', 'My skin is sore. I fell while running.'], eyes: ['The board at school looks fuzzy.', 'I read the wrong bus number today.', 'I have to sit very close to my book.', 'Far away trees look like green clouds.'], bone: ['I fell from a tree. My arm hurts.', 'My arm went crack when I fell!', 'I fell, and now I cannot lift my arm.', 'What is broken inside my arm?'], teeth: ['I ate so much candy. My teeth feel yucky.', 'My teeth feel sticky.', 'I forgot to brush last night.', 'I had honey and jam for breakfast.'] };
  var SCARED = [
    ['I am scared of the doctor.', ['It is okay to be scared. I will go slowly.', 'You can hold my wing the whole time.'], 'Do not be silly.'],
    ['Will it hurt?', ['I will tell you before I do anything.', 'You can say stop any time.'], 'Just sit still!'],
    ['I want to go home.', ['We will be quick. Want to hold the teddy?', 'I know. New places can feel scary.'], 'No crying in here.'],
    ['It is too bright and loud here.', ['Let us make it quiet together.', 'Thank you for telling me. I will turn it down.'], 'It is not loud. You are fine.'],
    ['I do not like that big machine.', ['It only takes a picture. Want to see how?', 'You can press the button with me.'], 'Stop looking at it, then.'],
    ['My mom had to wait outside.', ['She is very close. I will stay with you.', 'Shall we wave to her first?'], 'You are too big for your mom.'],
    ['Last time it was not nice.', ['I am sorry. Tell me what was not nice.', 'We can do it your way today.'], 'That was a long time ago.'],
    ['Everybody is looking at me.', ['Let me close the curtain for you.', 'That feels strange. We can go slowly.'], 'Of course they look. You are loud.']
  ];

  // ----- the clinic: 640 x 262. The phone shows the middle -----
  var PX = 340, PY = 150, teddy = at(0, 0, 1, JOB.ART_FOR.toys().split('</g>')[0] + '</g>');
  var SCENE = A.grad('dcw', '#C3E8F3', '#EAF8F4') + r(0, -50, 640, 312, 0, 'url(#dcw)', '') + A.cloud(214, 74, 1.5) + A.cloud(440, 60, 1.2) + p('M0 176 C90 136 170 166 260 150 C360 130 450 172 640 134 V210 H0 Z', '#C6EBD0', '') + p('M0 190 C140 166 270 200 390 178 C500 158 570 184 640 176 V210 H0 Z', '#A6DDBC', '') + many(16, function (i) { return c(20 + i * 40 + A.mix(i, 1) * 20, 192 + A.mix(i, 2) * 8, 2.6, i % 2 ? '#fff' : '#FFD9A8', ''); }) + r(0, 202, 640, 7, 0, '#fff', '') + r(0, 209, 640, 53, 0, '#EDF8FA', '') + many(17, function (i) { return ln('M' + (320 + (i - 8) * 44) + ' 209 L' + (320 + (i - 8) * 60) + ' 262', '#BADDE6', 1.8); }) + ln('M0 231 H640', '#BADDE6', 1.8) +
    // window
    r(20, 40, 104, 92, 6, '#fff') + A.grad('dcs', '#A3D9F3', '#E8F7EE') + r(28, 48, 88, 76, 3, 'url(#dcs)', T) + A.sun('dcu', 96, 66, 8) + A.cloud(54, 72, 1) + p('M28 110 C50 98 80 114 116 102 V124 H28 Z', '#8FD0A0', '') + A.tree(48, 116, 1.1, '#6DBB85') + ln('M72 48 V124', '#fff', 5) + r(14, 130, 116, 8, 3, '#fff', T) +
    // giraffe chart
    r(168, 92, 20, 122, 3, '#FFE08F', T) + many(11, function (i) { return ln('M168 ' + (106 + i * 10) + ' h' + (i % 2 ? 7 : 12), '#C98F3C', 1.8); }) + p('M172 94 C168 74 175 64 187 68 L201 74 C205 80 199 86 191 84 L189 94 Z', '#FFD270', M) + ln('M178 66 V57 M185 66 V57', K, 2) + c(178, 55, 2.6, '#C98F3C', T) + c(185, 55, 2.6, '#C98F3C', T) + c(187, 76, 1.8, K, '') + c(181, 124, 3.4, '#E5A94A', '') + c(182, 162, 3.4, '#E5A94A', '') +
    // cabinet with jars
    r(494, 36, 124, 88, 5, '#fff') + r(501, 43, 110, 34, 2, '#CDECEE', T) + r(501, 83, 110, 34, 2, '#CDECEE', T) + [['#F7A79C', 508], ['#FFD978', 530], ['#8FBFEF', 552], ['#9BD8B0', 574]].map(function (q) { return r(q[1], 56, 17, 21, 3, '#fff', T) + r(q[1] + 2, 64, 13, 12, 2, q[0], '') + r(q[1] - 1, 51, 19, 7, 2, '#4FB3B0', T); }).join('') + r(508, 92, 34, 25, 3, '#fff', T) + ln('M525 97 v15 M517.5 104.5 h15', '#EE6A60', 5) + many(3, function (i) { return r(556, 109 - i * 8, 42, 8, 2, ['#8FBFEF', '#fff', '#F7B9AC'][i], T); }) +
    // counter with a teddy
    A.shade(562, 252, 66, 5) + r(496, 176, 132, 74, 5, '#fff') + r(490, 168, 144, 11, 4, '#6CC4C0') + r(504, 188, 54, 54, 3, '#E5F5F5', T) + r(566, 188, 54, 54, 3, '#E5F5F5', T) + c(550, 214, 2.6, '#6CC4C0', T) + c(574, 214, 2.6, '#6CC4C0', T) + at(534, 146, 1, teddy.replace('translate(-13 2)', 'translate(0 2)')) + A.leafy(596, 162, .8, '#F7A79C') +
    // Hoot, the bed and the patient
    A.shade(92, 252, 50, 6) + at(92 - 80 * .98, 108, .98, A.hoot('Doctor')) + A.shade(PX, 254, 104, 6) + '<g class="dc-guest"></g>' + ln('M' + (PX - 88) + ' 226 V252 M' + (PX + 88) + ' 226 V252', '#8FB0C2', 7) + r(PX - 100, 204, 200, 26, 9, '#fff') + r(PX - 100, 215, 200, 15, 6, '#6CC4C0') + ln('M' + (PX - 90) + ' 222 H' + (PX + 90), '#A6E0DC', 3);

  var kit = JOB.run(box, { job: 'Doctor', place: 'The clinic', save: 'kidventure-doctor-preview', scene: SCENE, wide: [0, 0, 640, 262], phone: [160, -42, 360, 304], pay: [PX - 40, 40],
    news: function (day) { var t = Object.keys(TOOLS).filter(function (k) { return TOOLS[k].day === day; })[0]; return t ? [TOOLS[t].art, TOOLS[t].name] : null; } });
  var s = kit.s, work = kit.work, guest = kit.q('.dc-guest'), clean = true, busy = false, now = 0;

  var HARD = ['Other kids are braver than you.', 'It is nothing. Forget about it.', 'We have no time for that.', 'Only babies are scared.']; // words that do not help
  function make(kind) {
    var d = s.day, q = { kind: kind }, i, i2 = any(3);
    if (kind === 'scared') { q.i = (d - 1) % SCARED.length; i = SCARED[q.i]; q.text = i[0]; q.opts = shuffle(d < 4 ? i[1].concat(i[2]) : [i[1][any(2)], i[2], HARD[any(4)]]); return q; }
    q.text = SAYS[kind][d < 4 ? any(2) : any(4)];
    if (kind === 'temp') { q.t = d < 2 ? 38 + any(3) : 36 + any(5); q.opts = [q.t]; q.marks = d < 5 ? 1 : d < 8 ? 2 : 4; while (q.opts.length < (d < 5 ? 3 : d < 7 ? 4 : 5)) { i = 36 + any(5); if (q.opts.indexOf(i) < 0) q.opts.push(i); } if (d > 8) { q.t = 36.5 + any(4); q.opts = [q.t, q.t - .5, q.t + .5, q.t + (q.t < 38 ? 1 : -1), q.t + (q.t < 38 ? 1.5 : -1.5)]; } q.opts.sort(); }
    if (kind === 'heart') { q.n = Math.min(60, 2 + d + any(3)); q.opts = d < 6 ? [q.n - 1, q.n, q.n + 1] : [q.n - 2, q.n - 1, q.n, q.n + 1].map(function (x) { return x + i2; }); }
    if (kind === 'cut') { q.lens = d < 5 ? LEN : d < 8 ? [50, 74, 98, 124] : [70, 88, 106, 124]; q.size = any(q.lens.length); q.dirt = shuffle([0, 1, 2, 3, 4, 5]).slice(0, Math.min(6, 3 + Math.floor(d / 2))); }
    if (kind === 'eyes') { q.n = d < 5 ? 3 : 4; q.right = any(q.n); q.pic = any(4); }
    if (kind === 'bone') { q.at = any(4); q.bad = d < 5 ? [q.at] : shuffle([0, 1, 2, 3]).slice(0, d < 8 ? 2 : 3); q.at = q.bad[0]; q.small = d > 6; }
    if (kind === 'teeth') q.dirt = shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, Math.min(8, 2 + Math.floor(d / 2)));
    if (kind === 'teeth' && d > 4) q.quiz = any(QUIZ.length);
    return q;
  }
  var QUIZ = [['How long should I brush?', '2 minutes', '2 seconds', '1 hour'], ['How many times a day should I brush?', '2 times', '0 times', '20 times'], ['What is the best drink for my teeth?', 'Water', 'Cola', 'Candy milk'], ['When do I brush my teeth?', 'Before bed', 'Before every bite', 'Only on Fridays'], ['What can I eat for strong teeth?', 'Cheese', 'Lollipops', 'Ice cubes']];
  function begin() {
    if (s.cast.length !== 5 || s.ask.length !== 5) {
      var open = Object.keys(TOOLS).filter(function (k) { return TOOLS[k].day <= s.day; }), fresh = open.filter(function (k) { return TOOLS[k].day === s.day && s.day > 1; })[0], set = shuffle(open).slice(0, 4);
      while (set.length < 4) set.push(open[any(open.length)]); if (set.indexOf('heart') < 0) set[1] = 'heart'; if (fresh && set.indexOf(fresh) < 0) set[0] = fresh;
      s.cast = shuffle(ANIMALS.names.map(function (n, i) { return i; })).slice(0, 5); s.ask = shuffle(set).concat('scared').map(make); s.done = []; kit.save();
    }
    kit.top(); next();
  }
  function face(m) { mood = m; guest.setAttribute('class', 'dc-guest ' + m); }
  async function next() {
    now = s.done.length; clean = true; busy = false; kit.ready = false; kit.say(''); work.innerHTML = '<div class="dc-desk"></div>'; kit.hint('Next patient!');
    guest.innerHTML = at(PX, PY, 1, ANIMALS.draw(s.cast[now])); face('is-sad'); guest.classList.add('is-in'); tone(SOUND.bell); await kit.wait(500);
    kit.say(s.ask[now].text); if (s.ask[now].kind === 'scared') TASK.scared(s.ask[now]); else tools(); kit.ready = true;
  }
  function desk(html, tip) { work.innerHTML = '<div class="dc-desk">' + html + '</div>'; kit.hint(tip); }
  function onTap(fn) { work.firstChild.addEventListener('click', function (ev) { var b = ev.target.closest('button,[role=button]'); if (b && !b.disabled && !busy) fn(b); }); work.firstChild.addEventListener('keydown', function (ev) { var b = ev.target.closest('[role=button]'); if (b && !busy && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); fn(b); } }); }
  function oops(t) { clean = false; tone(SOUND.oops); kit.hint(t); }
  function opts(list, cls) { return '<div class="dc-opts">' + list.map(function (o) { return '<button type="button" class="dc-tile ' + (cls || '') + '" data-o="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  async function win(t) {
    if (busy) return; busy = true; kit.ready = false; tone(SOUND.good); face('is-happy'); kit.say(t); kit.hint('Well done, doctor!'); work.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    await kit.wait(500); kit.pay(now, kit.fee(clean)); await kit.wait(1900); if (s.done.length >= kit.PER_DAY) kit.endDay(); else next();
  }
  function tools() {
    var q = s.ask[now];
    desk('<div class="dc-tools">' + Object.keys(TOOLS).filter(function (k) { return TOOLS[k].day <= s.day; }).map(function (k) { return '<button type="button" data-tool="' + k + '"><svg viewBox="-32 -32 64 64" width="68" aria-hidden="true">' + TOOLS[k].art + '</svg>' + TOOLS[k].name + '</button>'; }).join('') + '</div>', 'Which tool will help?');
    onTap(function (b) { var k = b.dataset.tool; if (k !== q.kind) { b.disabled = true; oops(TOOLS[k].no + ' Try another.'); return; } tone(SOUND.pop); TASK[k](q); });
  }

  var LEN = [46, 82, 122];
  function plaster(w, k) { return r(-w / 2, -13, w, 26, 13, '#F9C79E', M) + r(-12, -13, 24, 26, 1, '#FFE9D2', M) + at(0, -4, .7, p(A.heart, '#FF7F92', '')) + (w > 60 ? [-1, 1].map(function (d) { return c(d * (w / 2 - 12), -4, 1.6, '#C98B55', '') + c(d * (w / 2 - 12), 4, 1.6, '#C98B55', ''); }).join('') : ''); }
  var TASK = {
    temp: function (q) {
      var y = function (t) { return 26 - (t - 36) * 15; };
      desk('<div class="dc-side"><svg viewBox="-44 -50 100 116" width="176" role="img" aria-label="A thermometer">' + r(-13, -46, 26, 84, 13, '#fff') + c(0, 46, 17, '#F0665C') + r(-5, y(q.t), 10, 46 - y(q.t), 0, '#F0665C', '') + p('M-5 ' + y(q.t) + ' V' + (y(q.t) - .1), 'none', '') + '<g fill="' + K + '" ' + FONT + ' font-size="11">' + many(5, function (i) { return ln('M14 ' + y(36 + i) + ' h8', i > 1 ? '#E5574D' : '#4E9B7D', 3) + '<text x="26" y="' + (y(36 + i) + 4) + '">' + ((i % (q.marks || 1)) ? '' : 36 + i) + '</text>'; }) + '</g>' + ln('M-7 -36 V-24', '#D9ECF5', 3) + '</svg><div class="dc-part">' + opts(q.opts.map(function (o) { return [o, o + '°']; })) + '</div></div>', 'What number does the red line reach?');
      var read = false;
      onTap(function (b) {
        if (!read) { if (Number(b.dataset.o) !== q.t) { b.disabled = true; oops(q.t % 1 ? 'It is between two lines. Half is .5!' : q.marks > 1 ? 'Count the little lines between the numbers.' : 'Look at the top of the red line.'); return; } read = true; tone(SOUND.pop); kit.hint(q.t + '°. ' + (q.t > 37 ? 'That is too hot! What will help?' : 'That is just right! What do you say?'));
          work.querySelector('.dc-part').innerHTML = opts(shuffle(q.t > 37 ? [['yes', 'Rest and drink water'], ['no', 'Run a race'], ['no', 'Wear a big coat']] : [['yes', 'You are not too hot. Good news!'], ['no', 'You are very hot!']]), 'is-long'); return; }
        if (b.dataset.o === 'yes') win(q.t > 37 ? 'I will rest and tell my family. Thank you!' : 'Phew! Thank you, doctor!'); else { b.disabled = true; oops(q.t > 37 ? 'That would make it hotter.' : 'Red numbers are hot. This one is green.'); }
      });
    },
    heart: function (q) {
      var run = 0;
      desk('<div class="dc-side"><button type="button" class="dc-heart" data-again aria-label="Listen again"><svg viewBox="-40 -38 80 76" width="150">' + at(0, -20, 3.1, p(A.heart, '#FF7F92', 'stroke="' + K + '" stroke-width=".9"')) + ln('M-16 -6 q3 -8 10 -7', '#FFC3CC', 4) + '</svg><span>Listen again</span></button>' + opts(q.opts.map(function (o) { return [o, o]; })) + '</div>', 'Count the beats.');
      var h = work.querySelector('.dc-heart svg');
      async function play() { var me = ++run; await kit.wait(600); for (var i = 0; i < q.n; i++) { if (me !== run || !h.isConnected || busy) return; h.classList.remove('is-beat'); void h.getBoundingClientRect(); h.classList.add('is-beat'); tone([[110, 0, .16, 'sine'], [82, .13, .2, 'sine'], [220, 0, .1]]); await kit.wait(Math.max(300, 820 - s.day * 40)); } if (me === run && h.isConnected && !busy) kit.hint('How many beats did you count?'); }
      play(); onTap(function (b) { if ('again' in b.dataset) { kit.hint('Count the beats.'); play(); return; } if (Number(b.dataset.o) === q.n) win('My heart is strong! Thank you!'); else { b.disabled = true; oops('Not quite. Listen again.'); play(); } });
    },
    cut: function (q) {
      var left = q.dirt.length, spots = [[-62, -14], [-34, 16], [-12, -22], [18, 20], [42, -18], [66, 10]], L = q.lens || LEN, w = L[q.size] - 20;
      desk('<div class="dc-col"><svg class="dc-skin" viewBox="-110 -44 220 88" role="img" aria-label="The scrape">' + r(-107, -40, 214, 80, 34, '#F3CFA6') + ln('M-90 -24 q14 -8 30 -8', '#FBE5C8', 6) + '<g class="dc-cut">' + e(0, 0, w / 2, 9, '#F2958A', '') + ln('M' + (-w / 2 + 6) + ' 1 l8 -4 l7 6' + (w > 40 ? ' l9 -6 l8 5 l9 -4' : '') + (w > 80 ? ' l9 5 l9 -6 l8 5 l8 -4' : ''), '#D9534A', 3) + '</g>' + q.dirt.map(function (i) { return '<g role="button" tabindex="0" data-dirt aria-label="Dirt">' + c(spots[i][0], spots[i][1], 16, 'transparent', '') + e(spots[i][0], spots[i][1], 10, 7, '#A9794F', '') + c(spots[i][0] + 7, spots[i][1] - 6, 3.4, '#A9794F', '') + c(spots[i][0] - 2, spots[i][1] - 2, 2, '#C79A70', '') + '</g>'; }).join('') + '</svg><div class="dc-part"></div></div>', 'First, wash it. Tap the dirt.');
      onTap(function (b) {
        if ('dirt' in b.dataset) { var x = b.querySelectorAll('circle')[0], cx = +x.getAttribute('cx'), cy = +x.getAttribute('cy'); b.removeAttribute('role'); b.removeAttribute('data-dirt'); b.removeAttribute('tabindex'); b.innerHTML = c(cx - 5, cy + 2, 6, '#DDF2FC', T) + c(cx + 6, cy - 3, 4.4, '#DDF2FC', T); b.classList.add('is-wash'); tone(SOUND.pop);
          if (!--left) { kit.hint('All clean! Which bandage covers it best?'); work.querySelector('.dc-part').innerHTML = opts(L.map(function (l, i) { return [i, '<svg viewBox="' + (-l / 2 - 3) + ' -16 ' + (l + 6) + ' 32" width="' + (l * .82 + 5) + '" role="img" aria-label="' + 'Size ' + (i + 1) + ' bandage">' + plaster(l) + '</svg>']; }), 'is-pic'); } return; }
        if (b.dataset.o === undefined) return;
        if (Number(b.dataset.o) === q.size) { work.querySelector('.dc-cut').insertAdjacentHTML('beforeend', plaster(L[q.size])); win('All better! Thank you!'); } else { b.disabled = true; oops(Number(b.dataset.o) < q.size ? 'Too small. It does not cover the scrape.' : 'Too big. Try one that just fits.'); }
      });
    },
    eyes: function (q) {
      var on = -1, N = q.n || 3, blur = [0, 1, 2, 3].map(function (x) { return N < 4 ? (x === q.right ? 0 : (x + q.right) % 2 ? 2 : 4.5) : [0, s.day > 7 ? .9 : 1.4, 2.6, 4.5][(x + 4 - q.right) % 4]; }), rows = [['E', 'F P', 'T O Z'], ['H', 'O A', 'L U K'], ['R', 'S N', 'C D E'], ['M', 'B I', 'P A T']][q.pic];
      desk('<div class="dc-side"><svg class="dc-chart" viewBox="-60 -52 120 104" width="190" role="img" aria-label="Letters on a chart">' + r(-56, -48, 112, 96, 6, '#fff') + '<g class="dc-letters" fill="' + K + '" ' + FONT + ' text-anchor="middle"><text y="-10" font-size="38">' + rows[0] + '</text><text y="17" font-size="22">' + rows[1] + '</text><text y="37" font-size="15">' + rows[2] + '</text></g></svg><div class="dc-part">' + opts([0, 1, 2, 3].slice(0, N).map(function (i) { return [i, '<svg viewBox="-29 -14 58 30" width="66" role="img" aria-label="Glasses ' + (i + 1) + '">' + TOOLS.eyes.art.replace(/#E5705F/g, ['#E5705F', '#5E9ED0', '#57A77E', '#A27FD6'][i]) + '</svg>']; }), 'is-pic') + '<button type="button" class="jg-btn" data-check disabled>These ones!</button></div></div>', 'Try the glasses. Which make it clear?');
      var l = work.querySelector('.dc-letters'), go = work.querySelector('[data-check]'); l.style.filter = 'blur(6px)';
      onTap(function (b) { if ('check' in b.dataset) { if (on === q.right) win('Wow! I can see everything!'); else oops('Still a bit fuzzy. Try the others.'); return; } on = Number(b.dataset.o); tone(SOUND.pop); l.style.filter = 'blur(' + blur[on] + 'px)'; go.disabled = false; work.querySelectorAll('.dc-tile').forEach(function (x) { x.classList.toggle('is-on', x === b); }); });
    },
    bone: function (q) {
      var found = false, all = q.bad || [q.at], hit = [], B = [[-74, 0, 0, 58], [-10, -13, 3, 54], [-10, 13, -3, 54], [52, 0, 0, 34]], W = '#F1FAFF';
      function bone(i) { var b = B[i], h = b[3] / 2, bad = all.indexOf(i) >= 0; return '<g role="button" tabindex="0" data-b="' + i + '" aria-label="Bone ' + (i + 1) + '" transform="translate(' + b[0] + ' ' + b[1] + ') rotate(' + b[2] + ')">' + r(-h - 5, -12, b[3] + 10, 24, 6, 'transparent', '') + ln('M' + -h + ' 0 H' + h, W, 9) + c(-h, -4, 5, W, '') + c(-h, 4, 5, W, '') + c(h, -4, 5, W, '') + c(h, 4, 5, W, '') + (bad ? q.small ? ln('M' + (i % 2 ? -9 : 8) + ' -4.6 l-3 4 l4 2 l-2 3', '#35677A', 1.9) : ln('M2 -6 l-4 4 l5 3 l-4 5', '#35677A', 2.6) : '') + '</g>'; }
      desk('<div class="dc-col"><svg class="dc-xray" viewBox="-124 -46 248 92" role="img" aria-label="An X-ray of an arm">' + r(-121, -43, 242, 86, 10, '#35677A') + p('M-112 -20 C-60 -30 10 -30 70 -18 C100 -30 114 -18 112 0 C114 20 98 28 70 18 C10 30 -60 30 -112 20 Z', '#4F8A9E', '') + [0, 1, 2, 3].map(bone).join('') + [-9, -3, 3, 9].map(function (y) { return ln('M80 ' + y + ' H102', W, 4); }).join('') + '<g class="dc-cast"></g></svg><div class="dc-part"></div></div>', all.length > 1 ? 'Find the ' + all.length + ' cracked bones. Tap them.' : 'Find the cracked bone. Tap it.');
      onTap(function (b) {
        if (b.dataset.b !== undefined) { if (found) return; var z = Number(b.dataset.b); if (all.indexOf(z) < 0) { oops('That bone is fine. Look for a crack.'); return; } if (hit.indexOf(z) >= 0) return; hit.push(z); tone(SOUND.pop); b.querySelector('rect').setAttribute('fill', 'rgba(255,210,94,.45)'); if (hit.length < all.length) { kit.hint('You found one! ' + (all.length - hit.length) + ' more.'); return; } found = true; kit.hint('You found it! Pick a color for the cast.');
          work.querySelector('.dc-part').innerHTML = opts([['#8FBFEF', 'blue'], ['#8FD0A8', 'green'], ['#FFD25E', 'yellow'], ['#FA9E88', 'coral']].map(function (o) { return [o[0], '<svg viewBox="0 0 30 30" width="34" role="img" aria-label="' + o[1] + '">' + c(15, 15, 12, o[0], M) + '</svg>']; })); return; }
        work.querySelector('.dc-cast').innerHTML = all.map(function (z) { return at(B[z][0], 0, 1, r(-32, -31, 64, 62, 9, b.dataset.o) + ln('M-18 -29 L-24 29 M-4 -29 L-10 29 M10 -29 L4 29 M24 -29 L18 29', 'rgba(255,255,255,.6)', 3) + at(0, -6, 1.1, p(A.heart, '#fff', T))); }).join(''); win('I love my cast! Thank you!');
      });
    },
    teeth: function (q) {
      var left = q.dirt.length;
      desk('<svg class="dc-mouth" viewBox="-116 -62 232 124" role="img" aria-label="Teeth">' + p('M-112 0 C-106 -76 106 -76 112 0 C106 76 -106 76 -112 0 Z', '#C9545A') + p('M-60 40 C-30 18 30 18 60 40 C30 52 -30 52 -60 40 Z', '#F2958A', '') + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var up = i < 4, x = -58 + (i % 4) * 39, y = up ? -40 : 4, d = q.dirt.indexOf(i) >= 0; return '<g' + (d ? ' role="button" tabindex="0" data-tooth aria-label="A dirty tooth"' : '') + '>' + r(x - 18, y, 36, 36, 9, '#fff', M) + (d ? '<g class="dc-yuck">' + p('M' + (x - 11) + ' ' + (y + 12) + ' q6 -8 13 -3 q9 0 8 8 q-2 10 -11 7 q-12 0 -10 -12 Z', '#E3B24A', '') + c(x + 8, y + 27, 3.4, '#E3B24A', '') + '</g>' : ln('M' + (x - 11) + ' ' + (y + 9) + ' q1 -4 5 -4', '#CFE6F2', 3)) + '</g>'; }).join('') + '</svg>', 'Brush the yellow teeth. Tap each one two times.');
      onTap(function (b) { if (!('tooth' in b.dataset)) return; tone(SOUND.pop); if (!b.dataset.n) { b.dataset.n = 1; b.querySelector('.dc-yuck').style.opacity = .4; return; } b.removeAttribute('data-tooth'); b.removeAttribute('role'); b.removeAttribute('tabindex'); var t = b.querySelector('rect'), x = +t.getAttribute('x') + 18, y = +t.getAttribute('y') + 18; b.querySelector('.dc-yuck').innerHTML = at(x, y, .85, p(A.star, '#BFE6F7', T)); b.querySelector('.dc-yuck').style.opacity = 1; if (--left) return; if (q.quiz === undefined) { win('So shiny! I will brush two times a day!'); return; } var z = QUIZ[q.quiz]; kit.say(z[0]); setTimeout(function () { if (now !== s.done.length || s.ask[now] !== q) return; desk(opts(shuffle([['yes', z[1]], ['no', z[2]], ['no', z[3]]]), 'is-long'), 'So shiny! One more question.'); onTap(function (o) { if (o.dataset.o === 'yes') win(z[1] + '! Now I know. Thank you!'); else { o.disabled = true; oops('That is not good for teeth. Try another.'); } }); }, 700); });
    },
    scared: function (q) {
      desk('<div class="dc-kind">' + q.opts.map(function (o, i) { return '<button type="button" data-o="' + i + '">' + o + '</button>'; }).join('') + '</div>', ANIMALS.names[s.cast[now]] + ' looks scared. What do you say?');
      onTap(async function (b) {
        if (b.dataset.o === undefined) return; if (SCARED[q.i][1].indexOf(q.opts[b.dataset.o]) < 0) { b.disabled = true; oops('That could make it worse. Try kind words.'); return; }
        tone(SOUND.good); face(''); kit.say('Okay... can we breathe together?'); var n = 0;
        desk('<div class="dc-side"><div class="dc-air"><i></i><b>3</b></div><button type="button" class="jg-btn" data-breathe>Breathe in</button></div>', 'Take 3 slow breaths with ' + ANIMALS.names[s.cast[now]] + '. Do it for real!');
        var air = work.querySelector('.dc-air'), go = work.querySelector('[data-breathe]');
        onTap(async function (x) { if (x !== go) return; go.disabled = true; air.classList.add('is-big'); go.textContent = 'In...'; await kit.wait(2200); air.classList.remove('is-big'); go.textContent = 'and out...'; await kit.wait(2200); n++; air.querySelector('b').textContent = 3 - n; if (n === 3) win('I feel calm now. You are so kind!'); else { go.textContent = 'Breathe in'; go.disabled = false; } });
      });
    }
  };
  kit.start(begin);
  return { state: s, isReady: function () { return kit.ready; }, ask: function () { return s.ask[now]; } };
}
