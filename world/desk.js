// The day that the newer job games share: four customers, one special job for everyone, and a show in the evening.
// o is what jobkit's run() needs, plus:
//   day(d)      gives today's five jobs, each { kind, text, bye, ... }
//   play[kind]  (q, api) puts that job on the desk
//   look(q)     draws the job in the picture (inside .dk-thing), may be empty
//   guest       [x, y, size] where the customer stands, and front: what stands before them
//   show(api)   the evening, it ends by calling api.kit.endDay
function deskGame(box, o) {
  var at = ART.at, any = JOB.any, shuffle = JOB.shuffle, SOUND = JOB.SOUND, tone = JOB.tone;
  o.scene = o.scene + '<g class="dk-thing"></g><g class="dk-guest"></g>' + (o.front || '');
  var kit = JOB.run(box, o), s = kit.s, work = kit.work, guest = kit.q('.dk-guest'), clean = true, busy = false, now = 0, live = 0;
  box.classList.add('dk'); if (o.name) { box.classList.remove('jg-' + o.job.toLowerCase().split(' ')[0]); box.className = 'jg dk jg-' + o.name; }
  var api = { kit: kit, s: s, work: work, box: box,
    ask: function () { return s.ask[now]; },
    busy: function (b) { if (b !== undefined) busy = b; return busy; },
    // true while the job that started something is still on the desk
    mine: function () { var n = live; return function () { return n === live; }; },
    desk: function (html, tip) { work.innerHTML = '<div class="dk-desk">' + html + '</div>'; if (tip) kit.hint(tip); },
    // one place for every tap and for Enter or Space on drawn things
    onTap: function (fn) {
      var d = work.firstChild; function go(ev) { var b = ev.target.closest('button,[role=button]'); if (b && !b.disabled && !busy) { ev.preventDefault(); fn(b); } }
      d.addEventListener('click', go); d.addEventListener('keydown', function (ev) { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.closest('[role=button]')) go(ev); });
    },
    opts: function (list, name) { return '<div class="dk-opts">' + list.map(function (x) { return '<button type="button" class="dk-tile" data-o="' + x + '"' + (name ? ' aria-label="' + name(x) + '"' : '') + '>' + x + '</button>'; }).join('') + '</div>'; },
    face: function (m) { guest.setAttribute('class', 'dk-guest ' + m); },
    thing: function (html) { kit.q('.dk-thing').innerHTML = html; },
    oops: function (t) { clean = false; tone(SOUND.oops); if (t) kit.hint(t); },
    win: async function (t, tip) {
      if (busy) return; busy = true; kit.ready = false; tone(SOUND.good); api.face('is-happy'); kit.say(t); kit.hint(tip || o.praise); work.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
      await kit.wait(500); kit.pay(now, kit.fee(clean)); await kit.wait(2100); live++; if (s.done.length >= kit.PER_DAY) { kit.ready = false; o.show(api); } else next();
    }
  };
  async function next() {
    now = s.done.length; clean = true; busy = false; kit.ready = false; kit.say(''); work.innerHTML = '<div class="dk-desk"></div>'; kit.hint('Next customer!'); var q = s.ask[now];
    guest.innerHTML = at(o.guest[0], o.guest[1], o.guest[2], (o.suit ? o.suit(ANIMALS.draw(s.cast[now])) : ANIMALS.draw(s.cast[now]))); api.thing(o.look ? o.look(q) : ''); api.face('is-in'); tone(SOUND.bell); await kit.wait(500); kit.say(q.text); o.play[q.kind](q, api); kit.ready = true;
  }
  function begin() {
    if (s.cast.length !== 5 || s.ask.length !== 5 || s.ask.some(function (q) { return !o.play[q.kind]; })) { s.cast = shuffle(ANIMALS.names.map(function (n, i) { return i; })).slice(0, 5); s.ask = o.day(s.day); s.done = []; kit.save(); }
    kit.top(); next();
  }
  api.start = function () { kit.start(begin); };
  return api;
}
// a wrong answer that is close, for number questions
deskGame.near = function (right, step) { step = step || 1; return JOB.shuffle([right, right + step, right > step ? right - step : right + 2 * step]); };
