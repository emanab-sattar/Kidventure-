// Career Quest: everything that Chef Marco and the others say while the child cooks. The pictures are in career-scenes-chef.js.
// ChefWords.start(side, show) gives back tell(where, message). show(html, o) puts the words next to the picture.
(function (root) {
  'use strict';
  function start(getSide, show) {
  var K, now = '', BACK = '<i data-back></i>'; function side_() { return getSide() || document.createElement('div'); }
  var FACES = { Grandma: 'grandma', Malik: 'malik', 'Carla': 'momCurly', Grandpa: 'grandpa', Yara: 'yara', Noor: 'noor', Zuri: 'zuri', Luna: 'luna', Diego: 'diego', Nana: 'nana', Tama: 'tama', Paloma: 'cookPaloma', Nico: 'cookNico', Amara: 'cookAmara', Kenji: 'cookKenji', Bao: 'bao' };
  function person(who, mood) { return '<svg viewBox="-134 -162 320 388" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' + root.ChefRooms.person(FACES[who], mood || 'smile', /happy|excited|proud/.test(mood) ? 'cheer' : 'down', true) + '</svg>'; }
  function owl(mood) { return ChefKitchen.owl(mood); }
  function say(who, mood, text, urgent) { return '<div class="story-owl' + (FACES[who] ? ' is-child' : '') + '">' + (FACES[who] ? person(who, mood) : owl(mood)) + '<div class="story-bubble' + (urgent ? ' is-urgent' : '') + '"><b>' + who + '</b><p>' + text + '</p></div></div>'; }
  var full = { list: null, at: [] }; // when each part got full, so it fills up only once
  function steps(list, n) {
    var now = Date.now(); if (full.list !== list) full = { list: list, at: [] };
    list.forEach(function (t, i) { if (i >= n) delete full.at[i]; else if (!full.at[i]) full.at[i] = now; });
    return [SOUP, PIZZA, SHAKE].indexOf(list) < 0 || n >= list.length ? '' : '<div class="todo"><h2>Things to do</h2><ol class="story-steps story-capsule">' + list.map(function (t, i) { return '<li class="' + (i < n ? 'is-done' + (now - full.at[i] < 700 ? ' is-new" style="--t:-' + (now - full.at[i]) + 'ms' : '') : '') + '">' + t + (i < n ? '<span class="sr-only"> done</span>' : '') + '</li>'; }).join('') + '</ol></div>';
  }
  function button(id, t, soft) { return '<button type="button" class="button' + (soft ? ' is-soft' : '') + '" data-go="' + id + '">' + t + '</button>'; }
  // a secret outfit: the bubbles dance and the words hop in one after the other
  var STARS = '<svg class="party-stars" viewBox="0 0 74 56" aria-hidden="true">' + [[20, 20, 1, '#FFE07A'], [48, 14, .7, '#F9B2CA'], [60, 38, .85, '#9FD8F2']].map(function (a) { var p = [], i, r, w; for (i = 0; i < 10; i++) { r = (i % 2 ? 6.5 : 14) * a[2]; w = i * Math.PI / 5 - Math.PI / 2; p.push((a[0] + Math.cos(w) * r).toFixed(1) + ' ' + (a[1] + Math.sin(w) * r).toFixed(1)); } return '<path d="M' + p.join('L') + 'Z" fill="' + a[3] + '" stroke="#514168" stroke-width="1.4" stroke-linejoin="round"/>'; }).join('') + '</svg>';
  function celebrate() {
    var n = 0; side_().querySelectorAll('.story-owl').forEach(function (o, i) { o.classList.add('is-party'); o.style.setProperty('--n', i); var p = o.querySelector('p'); p.innerHTML = p.textContent.split(' ').map(function (w) { return '<span class="party-word" style="--w:' + n++ + '">' + w + '</span>'; }).join(' '); o.querySelector('.story-bubble').insertAdjacentHTML('beforeend', STARS); });
  }
  function put(html, buttons) { show(html, { hint: /data-back/.test(buttons || ''), undo: (String(buttons || '').match(/data-go="(undo|less)"/) || [])[1] || '', quiet: !buttons }); hintDraw(); }
  function join(l, or) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + (or ? ' or ' : ' and ') + l[l.length - 1]; }
  var SOUP = ['Flame', 'Stir', 'Taste', 'Make it better', 'Just right'], PIZZA = ['Shape', 'Sauce', 'Cheese', 'Top it', 'Bake'];
  function two(no) { return no.map(function (k) { return { onion: 'onions', mushroom: 'mushrooms' }[k] || k; }).join(' and '); }
  function pizzaWords(m) {
    if (m.step === 'tops' && (m.no || []).length) return 'The guests asked for onions and mushrooms. Put those on first.';
    var s = { shape: 'Pull the yellow dots in or out. Your pizza can be a star, a heart or anything you like! Then tap the sauce.', sauce: 'Spread the sauce with the spoon. Put it wherever you like. Then tap the cheese.', cheese: 'Now the cheese! A little or a lot, you choose. Then tap the toppings.', tops: 'What goes on your pizza? Drag it to any place you like.', bake: 'Watch the bar on top! When it is green, turn the oven off.' }[m.step];
    return s;
  }
  // the hint rests for ten seconds after it was used
  var REST = 10, restTill = 0;
  function restLeft() { return Math.max(0, Math.ceil((restTill - Date.now()) / 1000)); }
  // the hint: a kitchen timer. Tap it for a clue, then it turns back for ten seconds and rings
  function hint() { return '<button type="button" class="hint-timer" data-go="hint" aria-label="Hint"><svg viewBox="-60 -66 120 126" width="68" height="71" aria-hidden="true"><g stroke="#514168" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"><path d="M-30 44L-38 56M30 44L38 56" fill="none" stroke-width="8"/><circle cy="0" r="50" fill="#8FD9CC"/><path d="M18 -46A50 50 0 0 1 18 46Q36 0 18 -46Z" fill="#5FB5AA" stroke="none"/><circle r="36" fill="#FFFDF8"/><path class="hint-pie" d="" fill="#F9B7C6" stroke="none"/><path d="M0 -30V-25M30 0H25M0 30V25M-30 0H-25" fill="none" stroke-width="4"/><g class="hint-dial"><path d="M0 0V-20" stroke-width="7" fill="none"/></g><circle r="7" fill="#F4708A"/><path d="M-11 -50V-59H11V-50" fill="#F4708A"/></g></svg><span>Hint</span></button>'; }
  function hintDraw() {
    var b = side_().querySelector('.hint-timer'); if (!b) return; var k = Math.max(0, Math.min(1, (restTill - Date.now()) / (REST * 1000))), a = k * 6.2832, was = b.classList.contains('is-resting'), n = Math.ceil(k * REST);
    b.querySelector('.hint-dial').style.transform = 'rotate(' + (k * 360).toFixed(1) + 'deg)'; b.querySelector('.hint-pie').setAttribute('d', k > .995 ? 'M0 -34A34 34 0 1 1 -.1 -34Z' : k ? 'M0 0V-34A34 34 0 ' + (k > .5 ? 1 : 0) + ' 1 ' + (Math.sin(a) * 34).toFixed(1) + ' ' + (-Math.cos(a) * 34).toFixed(1) + 'Z' : '');
    b.classList.toggle('is-resting', k > 0); if (was && !k) b.classList.add('is-ringing'); if (k) { b.classList.remove('is-ringing'); b.setAttribute('aria-disabled', 'true'); } else b.removeAttribute('aria-disabled'); b.lastChild.textContent = k ? n : 'Hint';
  }
  var ticking = setInterval(hintDraw, 60);
  function big(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function needs(m) { // one short sentence for every problem
    var l = m.high.map(function (t) { return 'too ' + t; }).concat(m.low.map(function (t) { return 'not ' + t + ' enough'; }));
    return 'The soup is ' + (m.again ? 'still ' : '') + l[0] + '.' + (l.length > 1 ? ' It’s also ' + join(l.slice(1)) + '.' : '');
  }
  function tell(m) {
    now = m.at;
    if (m.at === 'room') {
      var after = say('Paloma', 'happy', 'It’s so much better now! This soup can go on our menu.');
      if (m.did === 'served') return put(after + say('Chef Marco', 'proud', 'First we tasted, and then we added only what it needed. That’s how a soup gets better.'), '');
      if (m.soup) return put(after + say('Chef Marco', 'smile', 'Now you can bake a pizza or make sauce art on a plate.'), '');
      return put(say('Paloma', 'worried', 'Chef, I made a new tomato soup. But it tastes odd!') + say('Chef Marco', 'smile', 'Let’s make it better, step by step. Tap Soup!'), '');
    }
    if (m.at === 'soup') {
      var n = !m.heat && !m.tasted ? 0 : !m.tasted ? (m.stirred ? 2 : 1) : m.adds ? 4 : 3;
      if (m.did === 'open' || (m.did === 'heat' && !m.heat)) return put(say('Chef Marco', 'smile', 'The soup is cold. Turn the knob to Low, so it warms up slowly.') + steps(SOUP, m.tasted ? n : 0), BACK);
      if (m.did === 'cold') return put(say('Chef Marco', 'thinking', 'The flame is off! Turn the knob to Low first.') + steps(SOUP, m.tasted ? n : 0), BACK);
      if (m.did === 'toohot') return put(say('Chef Marco', 'surprised', 'It’s boiling hot! Turn the flame to Low, then we can go on.') + steps(SOUP, m.tasted ? n : 0), BACK);
      if (m.did === 'heat' && m.heat === 2) return put(say('Chef Marco', 'surprised', 'Whoa, look at the big bubbles! Soup can burn like this. Turn it down to Low.') + steps(SOUP, m.tasted ? n : 0), BACK);
      if (m.did === 'heat') return put(say('Chef Marco', m.ok ? 'happy' : 'smile', m.ok ? 'Small bubbles, just right. Tap the blue bowl to serve it!' : m.tasted ? 'Good, small bubbles again. ' + (m.known && !m.check ? 'Now find something on the cart that helps.' : 'Now taste the soup.') : 'A small flame, just right! Now stir the soup with the big wooden spoon.') + steps(SOUP, m.ok ? 5 : m.tasted ? n : 1), BACK);
      if (m.did === 'stirred') return put(say('Chef Marco', 'happy', 'Good stirring! You can stir any time. Now tap the spoon in Paloma’s hand to taste it.') + steps(SOUP, m.tasted ? n : 2), BACK);
      if (m.did === 'notready') return put(say('Chef Marco', 'thinking', !m.known || m.check ? (m.check ? 'Taste it one last time first. Tap Paloma’s spoon!' : 'We don’t know yet how it tastes. Tap Paloma’s spoon first!') : needs(m) + ' Let’s fix that before we serve it.') + steps(SOUP, n), BACK);
      if (m.did === 'filling') return put(say('Chef Marco', 'happy', 'One big spoon, and one more. Careful, it’s hot!') + steps(SOUP, 5), '');
      if (m.did === 'herb') return put(say('Chef Marco', 'happy', 'Mmm, basil! It smells wonderful. ' + (m.ok && m.known ? 'Now tap the blue bowl to serve the soup!' : 'The three dials don’t change, though.')) + steps(SOUP, m.ok && m.known ? 5 : m.tasted ? 2 : 1), BACK);
      if (m.did === 'noleaf') return put(say('Chef Marco', 'smile', 'That was the last leaf. Now the plant needs time to grow!') + steps(SOUP, m.ok && m.known ? 5 : m.tasted ? 2 : 1), BACK);
      if (m.did === 'ladled') return put(say('Paloma', 'excited', 'Mmm! This is my soup, but so much better!') + say('Chef Marco', 'proud', 'First we tasted, and then we added only what it needed. That’s how a soup gets better.'), '');
      if (m.did === 'stirmore') return put(say('Chef Marco', 'smile', m.ok && m.known ? 'Nicely stirred, and it’s just right. Tap the blue bowl to serve it!' : !m.known || m.check ? 'Nicely stirred! Now tap Paloma’s spoon to taste it.' : needs(m) + ' Stirring alone doesn’t change that. Look on the cart!') + steps(SOUP, n), BACK);
      if (m.did === 'tastefirst') return put(say('Chef Marco', 'thinking', m.adds ? 'Taste it again first! Then you know if you still have to change something.' : 'Taste the soup first! Then you know what it needs.') + steps(SOUP, m.tasted ? n : 2), BACK);
      if (m.did === 'finished') return put(say('Chef Marco', 'happy', 'The soup is just right. It doesn’t need anything else. Tap the blue bowl to serve it!') + steps(SOUP, 5), BACK);
      if (m.did === 'cabinet') return put(say('Chef Marco', 'thinking', !m.tasted ? 'Look at all these things! Taste the soup first, then you know what it needs.' : !m.known ? 'Tap Paloma’s spoon first! Then you know what changed.' : needs(m) + ' What can help?') + steps(SOUP, n), BACK);
      if (m.did === 'hint') return put(say('Chef Marco', m.step === 'flame' || m.step === 'taste' ? 'smile' : 'thinking', { serve: 'It’s just right! Tap the blue bowl to serve it.', flame: 'Turn the knob to Low. A small flame is best for soup.', taste: 'Tap the spoon in Paloma’s hand. Then we know what the soup needs.', soft: 'Creamy things make strong tastes softer. Try one of these!', sweet: m.sour ? 'Sweet things make a soup less sour. Try one of these!' : 'It needs something sweet. Try one of these!', salty: 'It needs something salty. Try one of these!', sour: 'It needs something sour. Try one of these!' }[m.step]) + steps(SOUP, n), BACK);
      if (m.did === 'shut') return put(say('Chef Marco', 'smile', m.known && !m.check ? needs(m) + ' Find something on the cart that helps.' : 'Tap Paloma’s spoon to find out how the soup is now.') + steps(SOUP, n), BACK);
      if (m.did === 'add') { // what the dial shows, in words
        var what = { salt: 'A little salt is in.', soy: 'Some soy sauce is in.', cheese: 'The cheese is in.', lemon: 'A squeeze of lemon is in.', vinegar: 'A little vinegar is in.', tamarind: 'The tamarind is in. It’s a very sour fruit.', stock: 'The stock cubes are in.', butter: 'The butter is in.', carrots: 'The carrots are in.', corn: 'The corn is in.', honey: 'Some honey is in.', cream: 'Some cream is in.', coconut: 'Some coconut milk is in.' }[m.what], fixed = m.fixed.length ? ' ' + big(join(m.fixed)) + (m.fixed.length > 1 ? ' are' : ' is') + ' just right now!' : '';
        return put(say('Chef Marco', m.check ? 'happy' : m.over.length ? 'surprised' : 'smile', what + fixed + (m.check ? ' All three dials are green. Taste it one last time!' : m.over.length ? ' Oh, now it’s too ' + join(m.over) + '. ' + (m.high.length ? 'Something creamy makes that softer.' : '') : ' It’s still ' + m.high.map(function (t) { return 'too ' + t; }).concat(m.low.map(function (t) { return 'not ' + t + ' enough'; })).join(' and ') + '.')) + steps(SOUP, 4), BACK);
      }
      if (m.did === 'refuse') return put(m.why === 'enough' ? say('Chef Marco', 'happy', 'Stop, it’s just right now! ' + (m.ok ? 'Tap the blue bowl to serve it!' : 'Tap Paloma’s spoon and taste it.')) + steps(SOUP, m.ok ? 5 : 4) : say('Paloma', 'surprised', m.why === 'mild' ? 'Nothing is too strong now, so something creamy wouldn’t change it.' : 'Oh no, not that! It’s already too ' + m.kind + '.') + say('Chef Marco', 'thinking', needs(m)) + steps(SOUP, n), BACK);
      if (m.ok) return put(say('Chef Marco', 'happy', 'Mmm! Now every taste is just right. Tap the blue bowl to serve it!') + steps(SOUP, 5), BACK);
      var still = m.again && !m.worse, t = (!m.again ? '' : m.worse && m.better ? 'One taste got better, and one got worse. ' : m.better ? 'That helped! ' : m.worse ? 'Oh, that made it worse. ' : 'That didn’t change much. ') + needs({ low: m.low, high: m.high, again: still }) + (m.adds ? ' What else can help?' : ' Find what helps on the cart. You can add more than one thing!');
      return put(say('Chef Marco', m.better && !m.worse ? 'happy' : m.high.indexOf('sour') >= 0 ? 'sour' : m.high.length ? 'surprised' : 'thinking', t) + steps(SOUP, m.adds ? 4 : 3), BACK);
    }
    if (m.at === 'pizza') {
      var n = { shape: 0, sauce: 1, cheese: 2, tops: 3, bake: 4 }[m.step];
      if (m.did === 'shaped') return put(say('Chef Marco', 'happy', 'What a fun shape! Pull more dots, or tap the sauce to go on.') + steps(PIZZA, 0), BACK);
      if (m.did === 'baking') return put(say('Chef Marco', m.look === 'burnt' ? 'alarmed' : 'happy', { melt: m.cheese ? 'Look, the crust puffs up and the cheese is melting!' : 'Look, the crust puffs up!', golden: 'The bar is green. It’s just right! Turn the oven off now.', burnt: 'Oh no, it’s burning! Quick, turn the oven off!' }[m.look], m.look === 'burnt') + steps(PIZZA, 4), '');
      if (m.did === 'stuck') return put(say('Chef Marco', 'smile', m.step === 'done' ? (m.crust === 'light' ? 'It’s still soft. Tap the little oven to bake it more.' : m.crust === 'burnt' ? 'This one is burnt. Tap the bin, then we make a new one.' : 'A perfect pizza! Go back and see what else there is.') : { shape: 'Hold a yellow dot and pull it. When you like the shape, tap the sauce.', sauce: m.sauce ? 'Looks good! Tap the cheese to go on.' : 'Hold the spoon on the dough and move it around.', cheese: m.cheese ? 'So cheesy! Tap the toppings to go on.' : 'Move over the pizza to let the cheese fall.', tops: (m.no || []).length ? 'The guests asked for onions and mushrooms. Put some ' + two(m.no) + ' on the pizza first.' : m.tops ? 'Is something missing? If not, tap the little oven.' : 'Pick something from the right and drag it onto the pizza.' }[m.step]) + steps(PIZZA, n === undefined ? 5 : n), BACK);
      if (m.did === 'gloves') return put(say('Chef Marco', 'smile', 'The tray is very hot! That’s why chefs always wear oven gloves.') + steps(PIZZA, 4), '');
      if (m.did === 'spread') return;
      if (m.did === 'open' || m.did === 'step') return put(say('Chef Marco', 'smile', pizzaWords(m)) + steps(PIZZA, n), m.step === 'bake' ? '' : BACK);
      if (m.did === 'top' || m.did === 'off') return put(say('Chef Marco', m.tops > 5 ? 'happy' : 'smile', m.did === 'off' ? 'It’s off the pizza. What else do you want?' : (m.no || []).length ? 'Good! Now put on some ' + two(m.no) + ', too.' : m.first ? 'Now that you have onions and mushrooms, you can add whatever you like!' : m.tops > 5 ? 'That looks yummy! Tap the little oven to bake it.' : 'Drag more things onto your pizza. You can move them, too. Tap the oven when it’s ready.') + steps(PIZZA, m.tops ? 4 : 3), BACK);
      if (m.did === 'lacks') return put(say('Chef Marco', 'thinking', 'The guests asked for onions and mushrooms. Put some ' + two(m.no) + ' on it first.') + steps(PIZZA, 4), BACK);
      if (m.did === 'locked') return put(say('Chef Marco', 'smile', m.no.length > 1 ? 'First the onions and mushrooms. Then you can use this one.' : 'First the ' + two(m.no) + '. Then you can use this one.') + steps(PIZZA, m.tops ? 4 : 3), BACK);
      if (m.did === 'keep') return put(say('Chef Marco', 'smile', 'That’s the last of the ' + two([m.what]) + ', and the guests asked for them. So they stay on the pizza.') + steps(PIZZA, 4), BACK);
      if (m.did === 'away') return put(say('Chef Marco', 'smile', 'Okay, not that one. What else do you want?') + steps(PIZZA, m.tops ? 4 : 3), BACK);
      if (m.did === 'missed') return put(say('Chef Marco', 'smile', 'Drop it on the pizza!') + steps(PIZZA, m.tops ? 4 : 3), BACK);
      if (m.did === 'out') return put(say('Chef Marco', m.crust === 'golden' ? 'happy' : m.crust === 'burnt' ? 'sorry' : 'thinking', { light: 'The crust is still soft and light. It needs more time. Tap the oven!', golden: 'A golden, puffy crust. You turned it off at the right time!', burnt: 'This one is burnt. That happens to every chef! Next time, watch the bar and turn the oven off when it’s green. Tap the bin for a new one.' }[m.crust]) + steps(PIZZA, m.crust === 'golden' ? 5 : 4), BACK);
    }
    if (m.at === 'plate') {
      var end = (m.log ? UNDO('undo') : '') + BACK, ask = document.querySelector('[data-view=plate]'); ask.classList.remove('is-asking');
      if (m.did === 'done') return put(say('Chef Marco', 'proud', 'What a beautiful plate! A guest would feel really special with this.'), BACK);
      if (m.did === 'dot' && !m.stuck) { ask.classList.add('is-asking'); return put(say('Chef Marco', 'smile', 'Now take the wooden stick and pull it through your dots. What happens?'), end); }
      if (m.did === 'line' && !m.stuck) { ask.classList.add('is-asking'); return put(say('Chef Marco', 'smile', 'Nice line! Now take the wooden stick and pull it across. What happens?'), end); }
      if (m.did === 'pull') return put(say('Chef Marco', 'happy', m.heart ? 'Look, your dots changed! Pull right through the middle and you get hearts. Real chefs do this too.' : 'Look, the stick pulls the sauce along! Real chefs make feathers like this.'), end);
      if (m.did === 'nopull') return put(say('Chef Marco', 'smile', m.log ? 'Pull the stick right through the sauce!' : 'The stick needs some sauce first. Pick a bottle and tap the plate!'), end);
      if (m.did === 'stuck') return put(say('Chef Marco', 'smile', !m.log ? 'Tap a bottle, then tap the plate. A dot of sauce appears!' : !m.stuck ? 'Try the wooden stick! Pull it through the sauce.' : 'Add a berry or a flower. When your plate is ready, ring the bell!'), end);
      if (m.did === 'missed') return put(say('Chef Marco', 'smile', 'Drop it on the plate!'), end);
      if (!m.log) return put(say('Chef Marco', 'smile', 'Let’s make sauce art! Pick a bottle. Tap the plate for dots, or draw a line.') + '<p class="tip">Pattern makes everything six times.</p>', BACK);
      return put(say('Chef Marco', 'happy', m.did === 'deco' ? 'Beautiful! Add more, or ring the bell when it’s ready.' : 'What else does your plate need?'), end);
    }
  }
  var JOBS = ['Give out jobs', 'Get ready', 'Cook', 'Dinner'], SHAKE = ['Fill', 'Blend', 'Pour', 'On top'], POPS = ['Shape', 'Pour', 'Drop in', 'Stick', 'Freeze'];
  function UNDO(id) { return '<button type="button" class="button is-soft is-icon" data-go="' + id + '" aria-label="Undo" title="Undo"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5L4 10l5 5"/><path d="M4 10h10a5.500 5.500 0 0 1 0 11h-3"/></svg></button>'; }
  function any(l) { return l[Math.floor(Math.random() * l.length)]; }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function tellDinner(m) {
    var TEAM = m.team || ['Nico', 'Amara', 'Kenji'];
    if (m.at === 'dinner') {
      if (m.done) return put(say('Nico', 'happy', 'Thank you, Chef! That was so much easier together.') + say('Chef Marco', 'proud', 'And the guests got just what they wished for. That’s a real team!'), '');
      return put(say('Nico', 'worried', 'Chef, it’s taco night! Our guests come at seven, and I wanted to do every job myself. It’s too much!') + say('Chef Marco', 'smile', 'You have a great team, and everybody is good at something. Let’s use that!'), '');
    }
    if (m.at === 'team') {
      var O = function (h) { return put(h, BACK); }, A2 = function (mood, t, red) { return say('Chef Marco', mood, t, red); }, left = m.empty.length ? ' ' + join(m.empty) + (m.empty.length > 1 ? ' are' : ' is') + ' still waiting.' : ' Everybody has something! Ring the little bell when you’re done.';
      if (m.did === 'open') return O(A2('smile', 'Before the guests come, the team eats together. Good leaders do that! Drag something from the fridge onto a plate. Any mix is fine.'));
      if (m.did === 'took') return O(A2('smile', 'The ' + m.held + '! Who gets it? Tap a plate, or drag it there.'));
      if (m.did === 'ask') return O(m.who === 'Chef Marco' ? A2('happy', m.text) : say(m.who, 'smile', m.text) + A2('smile', 'What would ' + m.who + ' like? Drag it onto the plate!'));
      if (m.did === 'missed') return O(A2('smile', 'Drop it on one of the four plates!'));
      if (m.did === 'full') return O((m.who === 'Chef Marco' ? A2('surprised', m.text, true) : say(m.who, 'surprised', m.text, true)) + (m.who === 'Chef Marco' ? '' : A2('smile', 'Three things fit on a plate.' + left)));
      if (m.did === 'twice') return O(A2('smile', m.who === 'Chef Marco' ? 'I already have that. Something else, please!' : m.who + ' already has that. Try something else!'));
      if (m.did === 'gave') return O(m.who === 'Chef Marco' ? A2(m.love ? 'proud' : 'happy', m.text + left) : say(m.who, m.love ? 'excited' : m.hot ? 'happy' : 'surprised', m.text) + A2('smile', (m.hot ? 'Into the pan it goes, nice and hot!' : 'No cooking needed!') + left));
      if (m.did === 'stuck') return O(A2('smile', m.empty.length ? 'Tap a plate to hear what they feel like eating.' + left : 'All four plates have food. Add more, or ring the little bell!'));
      return put(say('Nico', 'excited', 'That was the best break! Now I’m ready for the guests.') + A2('proud', 'You thought of everybody. A team that eats well works well.'), BACK);
    }
    var ALLJOBS = JOBS; if (m.at === 'jobs' && m.story) JOBS = JOBS.slice(0, 2); if (m.at === 'cook' && m.story) JOBS = ['Warm', 'Fill', 'Serve'];
    try { return dinner_(m); } finally { JOBS = ALLJOBS; }
  }
  function dinner_(m) {
    var TEAM = m.team || ['Nico', 'Amara', 'Kenji'];
    if (m.at === 'jobs') {
      var GOOD = { knife: 'cutting', masher: 'mashing', stove: 'cooking on the hot stove' }, fair = Math.max.apply(null, m.counts) - Math.min.apply(null, m.counts) < 2, idle = TEAM.filter(function (t, i) { return !m.left[i]; }), most = m.left.indexOf(Math.max.apply(null, m.left)), end = '<i data-quiet></i>', n = m.next || !m.counts.some(Boolean) ? 0 : 1, ask = 'Who should ' + m.next + '?';
      if (m.did === 'open') return put(say('Chef Marco', 'smile', (m.total < 6 ? 'Four foods, four jobs! Look at the pictures on the name tags. ' : 'Six foods, six jobs! The pictures on the name tags show what everybody is good at. ') + (m.wish ? 'The heart shows what Kenji wants to learn. ' : '') + ask) + steps(JOBS, 0), end);
      if (m.did === 'who' || m.did === 'missed') return put(say('Chef Marco', 'smile', ask + ' The yellow picture shows what you need for it. Tap a cook!') + steps(JOBS, 0), end);
      if (m.did === 'pickone') return put(say('Chef Marco', 'smile', m.run ? 'First tap a job that isn’t done yet. Then tap who can help.' : 'All jobs are given out. Tap a job to give it to somebody else, or tap the clock to start.') + steps(JOBS, 1), end);
      if (m.did === 'took') return put(say('Chef Marco', 'smile', 'I’ll take this one back. ' + ask) + steps(JOBS, 0), end);
      if (m.did === 'gave' && m.wants) return put(say('Kenji', 'excited', 'Me, at the stove? I’ve always wanted to try that! It may take me 20 minutes.') + say('Chef Marco', 'smile', m.next ? ask : 'All jobs are given out. Change something, or tap the clock to start.') + steps(JOBS, m.next ? 0 : 1), end);
      if (m.did === 'gave' && m.to === 'You') return put(say('Chef Marco', m.many ? 'thinking' : 'happy', m.many ? 'Two jobs for you? Then nobody has time for the guests. Tap one of them to give it away.' : 'You’ll do this one yourself. ' + (m.next ? ask : 'Tap the clock to start!')) + steps(JOBS, m.next ? 0 : 1), end);
      if (m.did === 'gave') return put(say(m.to, m.fits ? 'happy' : 'thinking', m.fits ? 'Yes, Chef! I’m good at ' + GOOD[m.skill] + '.' : 'Okay, Chef. I’m not so good at ' + GOOD[m.skill] + ', so I’ll need 30 minutes, not 10.') + say('Chef Marco', m.next || m.fits ? 'smile' : 'thinking', m.next ? (m.fits ? 'Good choice! ' : '') + ask : m.run ? 'Now it’s shared better. Tap the clock!' : m.odd ? 'All jobs are given out. Is everybody doing what they’re good at? Change it, or tap the clock to start.' : fair ? 'Everybody does what they’re good at, and it’s fair. Tap the clock to start!' : 'Everybody does what they’re good at. But is it fair? Change it, or tap the clock to start.') + steps(JOBS, m.next ? 0 : 1), end);
      if (m.did === 'work') return put(say('Chef Marco', 'happy', 'Off we go! Now the clock is running. Watch the boards!') + steps(JOBS, 1), '');
      if (m.did === 'slow') return put(say(m.to, 'worried', 'This is really hard for me. It’s taking so long!') + say('Chef Marco', 'thinking', 'Stop the clock! Tap that job and give it to somebody who’s good at ' + GOOD[m.skill] + '. Or tap the clock to go on.') + steps(JOBS, 1), end);
      if (m.did === 'late') return put(say('Grandma', 'sad', 'It’s seven o’clock and we’re so hungry! Isn’t dinner ready yet?', true) + say('Chef Marco', 'worried', 'The guests are here, and we’re not done! Who can help so it goes faster?') + steps(JOBS, 1), end);
      if (m.did === 'stuck') return put(say('Chef Marco', 'smile', m.ok ? 'Everything is ready. Tap the pan!' : m.next ? ask + ' Look for the cook with the same yellow picture on the name tag.' : m.wait ? 'Look who’s free, and who still has jobs. Tap a job to move it, or tap the clock.' : m.odd ? 'Look at the red number of minutes. Would that job go faster with somebody else?' : 'Everybody has a job. Tap the clock to start!') + steps(JOBS, m.ok ? 2 : m.next ? 0 : 1), end);
      if (m.did === 'uneven') return put(say(TEAM[most] === 'You' ? 'Chef Marco' : TEAM[most], 'worried', (TEAM[most] === 'You' ? 'You still have ' : 'I still have ') + m.left[most] + ' jobs left!') + say('Chef Marco', 'thinking', join(idle) + (idle.length > 1 ? ' are' : ' is') + ' free. Tap one of ' + TEAM[most] + '’s jobs, then tap who can help!') + steps(JOBS, 1), end);
      if (m.did === 'done') return put(say('Kenji', 'happy', m.guests ? 'Done! But our guests had to wait.' : m.late ? 'Done! It took us a bit longer today.' : 'Done, and there’s still time!') + say('Chef Marco', 'proud', (m.late ? 'Next time we’ll look at the skills first. ' : 'It goes fast when everybody does what they’re good at. ') ) + steps(JOBS, 2), end);
    }
    if (m.at === 'cook') {
      var isare = function (w) { return cap(w) + (/s$/.test(w) ? ' are' : ' is'); }, wish = m.who + ' would like ' + join(m.want.concat(m.sauce)) + '.', M = function (mood, t, red) { return say('Chef Marco', mood, t, red); }, C = function (h, n) { return put(h + steps(JOBS, !m.story ? n || 2 : m.did === 'dinner' || m.did === 'served' ? 3 : /fold|gets/.test(m.did) ? 2 : m.step === 'fill' ? 1 : 0), m.did === 'all' ? '' : BACK); };
      if (m.did === 'open') return C(M('smile', 'The cards show what our guests want. First we need a warm tortilla. Tap the pan!'));
      if (m.did === 'warm') return C(M('smile', 'Watch the yellow arrow under the pan. When it’s in the green, tap the pan to flip the tortilla!'));
      if (m.did === 'early') return C(M('thinking', 'Not yet, it’s still pale. Wait for the green!'));
      if (m.did === 'green') return C(M('happy', m.side ? 'Golden! Tap the pan to take it out!' : 'Now! Tap the pan to flip it!'));
      if (m.did === 'flipped') return C(M('happy', 'What a flip! Now the other side. Wait for the green again.'));
      if (m.did === 'burning') return C(M('alarmed', 'It’s burning! Quick, tap the pan!', true));
      if (m.did === 'burnt') return C(M('alarmed', 'Oh no, it’s burnt! Drag it into the bin.', true));
      if (m.did === 'binburnt') return C(M('smile', 'That happens to every chef. Tap the pan for a new one and watch the green!'));
      if (m.did === 'bintaco') return C(M('smile', 'All gone. We start again. Tap the pan!'));
      if (m.did === 'stuck') return C(M('smile', m.step === 'pan' ? 'First we need a warm tortilla. Tap the pan!' : m.step === 'burnt' ? 'This one is burnt. Drag it into the bin!' : !m.n ? 'Look at the yellow card. ' + wish + ' Tap a bowl!' : m.much ? 'Is there something in the taco that ' + m.who + ' didn’t ask for? Tap its bowl to take it out.' : m.lack ? 'Look at the yellow card again. Is something still missing?' : !m.sauced ? 'The food is right! Now look at the bottle on the card. Which sauce is it?' : 'It looks just like the yellow card! Tap the taco to serve it.'));
      if (m.did === 'binempty') return C(M('smile', 'There’s nothing to throw away.'));
      if (m.did === 'panfirst') return C(M('smile', 'We need a warm tortilla first. Tap the pan!'));
      if (m.did === 'nowfill' || m.did === 'fill') return C(M('smile', wish + ' Tap the bowls to fill the tortilla.'));
      if (m.did === 'missed') return C(M('smile', 'Drop it onto the tortilla!'));
      if (m.did === 'empty' || m.did === 'foodfirst') return C(M('smile', 'The tortilla is still empty. ' + wish));
      if (m.did === 'dragit') return C(M('smile', 'Is it ready? Then tap the taco to serve it.'));
      if (m.did === 'out') return C(M('smile', isare(m.what) + ' out again. What does ' + m.who + ' want in the taco?'));
      if (m.did === 'nosauce') return C(M('smile', 'The sauce is off again. Which one is on the card?'));
      if (m.did === 'in') return C(M('smile', m.lack ? isare(m.what) + ' in! What else is on the card?' : m.much ? isare(m.what) + ' in! Look at the card. Is there too much in it?' : isare(m.what) + ' in! Now the sauce. Tap the bottle from the card.'));
      if (m.did === 'sauced') return C(M('smile', m.sauced && !m.lack && !m.much ? 'Mmm, that looks good! Tap the taco to serve it.' : 'Swoosh! ' + cap(m.what) + ' on top. Is everything like on the card?'));
      if (m.did === 'missing') return C(say(m.who, 'thinking', 'That looks good! But I also wanted ' + m.what + '.'));
      if (m.did === 'othersauce') return C(say(m.who, 'thinking', 'I’d like ' + m.what + ', please, not ' + m.has + '.') + M('smile', 'No problem! Just tap the other bottle.'));
      if (m.did === 'extra') return C(say(m.who, 'thinking', 'I didn’t ask for ' + m.what + '. Can I have it without, please?') + M('smile', 'Of course! Tap the ' + m.what + ' bowl to take it out.'));
      if (m.did === 'fold') return C(M('happy', 'Fold it, and off it goes to ' + m.who + '!'), 3);
      if (m.did === 'gets') return C(say(m.who, 'excited', 'Ooh, is that for me?'), 3);
      if (m.did === 'served') return C(say(m.who, 'happy', { Grandma: 'Mmm! So warm and crunchy. That’s just what I wanted!', Malik: 'Yum! This is the best taco ever!', Carla: 'Oh, that’s good! And everything I wished for.' }[m.who]), 3);
      if (m.did === 'nextone') return C(M('happy', 'One happy guest! The next taco is for ' + m.who + '. Tap the pan!'));
      if (m.did === 'dinner') return put((m.many > 1 ? say('Malik', 'excited', 'Wow, exactly what I wanted!') : '') + M('proud', 'You looked at every wish, and you got it just right.') + steps(JOBS, m.story ? 3 : 4), BACK);
    }
    if (m.at === 'apron') {
      var QUIET = '<i data-quiet></i>', CLUE = { Nico: 'the longest apron, the tallest hat, and hands as green as a cucumber', Amara: 'an apron with all the colors, dots on the head, and hearts on the hands', Kenji: 'blue like the sea, with stripes on the head and on the hands' }[m.who];
      if (m.did === 'secret') { put(say(m.who, 'excited', { Nico: 'Whoa! Stir to the left, stir to the right, my feet are dancing tonight!', Amara: 'Colors, dots and hearts, hooray! Spin with me, I could dance all day!', Kenji: 'One neat step, two neat steps, and... boogie! Did you see that?' }[m.who]) + say('Chef Marco', 'proud', m.every ? 'Hoo-hoo-hooray! All three secret outfits! You’re the star of my kitchen!' : 'Hoo-hoo-hooray! That’s ' + m.who + '’s secret outfit! Clap your wings, everybody!'), QUIET); return celebrate(); }
      var go = QUIET, rest = m.all ? 'Everybody has an apron! Try more, or tap the camera for a team picture!' : 'Try more, or tap ' + join(m.todo, 1) + ' on the left.';
      if (m.did === 'intro') return put(say('Chef Marco', 'smile', m.text), '');
      if (m.did === 'open') return put(say(m.who, 'happy', { Nico: 'I love dressing up! I’m always at the hot stove, so I’d like a long one.', Amara: 'I’d like something bright that makes people smile.', Kenji: 'For me something neat, please. Or surprise me!' }[m.who]) + say('Chef Marco', 'smile', 'Tap an apron, a hat or oven mitts!'), go);
      if (m.did === 'team') return put(say('Amara', 'excited', 'Look at us! Now the guests can come!') + say('Chef Marco', 'proud', 'Everybody looks different, and still you’re one team!'), QUIET);
      if (m.did === 'stuck') return put(say('Chef Marco', 'smile', m.has ? (m.found ? rest : 'Psst! ' + m.who + ' has a secret outfit: ' + CLUE + '!') : 'What would ' + m.who + ' like? Tap an apron and see what happens!'), go);
      if (m.did === 'off') return put(say(m.who, 'smile', 'Okay, off it goes. What else is there?'), go);
      var calm = /excited|proud|happy|surprised/.test(m.mood) ? 'smile' : m.mood; // the big joy is only for the secret outfit
      if (m.right) return put(say(m.who, 'happy', { Nico: ['Whoa, my feet just moved by themselves!', 'There they go again! My feet want to dance!'], Amara: ['Ooh, this one tickles my toes!', 'Hop, hop! Something is about to happen!'], Kenji: ['Oh! I hopped. I never hop!', 'Two hops! Very unusual for me.'] }[m.who][m.near > 1 ? 1 : 0]) + say('Chef Marco', 'excited', m.near === 2 ? 'Hoo! That’s right too! Only one thing is missing now. Think of ' + CLUE + '.' : 'Hoo! Did you see that hop? ' + { apron: 'This apron belongs', hat: 'This hat belongs', mitts: 'These mitts belong' }[m.kind] + ' to ' + m.who + '’s secret outfit!'), go);
      return put(say(m.who, calm, m.text) + say('Chef Marco', 'smile', m.found ? rest : m.near ? 'No hop this time. Keep looking for ' + m.who + '’s secret outfit!' : 'Nice, but no hop. The secret outfit is something else.'), go);
    }
  }
  function tellTruck(m) {
    if (m.at === 'truck') {
      if (m.did === 'served') return put(m.next ? say(m.next.who, 'smile', m.next.hello) + say('Chef Marco', 'thinking', 'Everybody needs something different. Let’s find another way again!') : say('Chef Marco', 'proud', 'No cones, and still everybody is happy! You listened to what each person needs.'), '');
      return put(say((m.next || { who: 'Bao' }).who, 'sad', 'Oh no, are the ice cream cones sold out? I was really looking forward to one.') + say('Chef Marco', 'thinking', 'The last cone is gone, and look at the line! But we have ice cream and lots of fruit. There must be another way!'), '');
    }
    if (m.at === 'shake') {
      var W = m.who, end = (m.fresh ? UNDO('less') : '') + BACK, AGAIN = BACK, S = function (n) { return steps(SHAKE, n); }, marco = function (mood, t, ask) { return (ask ? say(W, 'smile', 'The ' + m.straw + ' straw, please!') : '') + say('Chef Marco', mood, t); };
      if (m.did === 'open') return put(say(W, 'smile', m.T.ask) + marco('smile', 'The note shows what ' + W + ' needs. ' + (m.anyFruit ? (m.count > 1 ? 'It says “any two” fruits. That means you choose which two! ' : 'It says “any” fruit. That means you choose! ') : '') + 'Drag things into the blender.') + S(0), BACK);
      if (m.did === 'odd' && m.anyFruit && m.extra) return put(say(W, 'surprised', m.count > 1 ? 'Oh, I said two fruits! The ' + m.inside + ' are enough.' : 'Oh, I said one fruit! The ' + m.inside + (/s$/.test(m.inside) ? ' are' : ' is') + ' enough.') + marco('smile', 'Good that we checked. “Any ' + (m.count > 1 ? 'two' : 'fruit') + '” means you choose ' + (m.count > 1 ? 'which two, but not three' : 'which one, but only one') + '. The ' + m.what + (/s$/.test(m.what) ? ' go' : ' goes') + ' back on the shelf.') + S(0), end);
      if (m.did === 'odd') return put(say(W, 'surprised', 'Oh, I didn’t ask for ' + m.what + '. Only ' + (m.asked || (m.count > 1 ? 'two fruits' : 'one fruit')) + ', please!') + marco('smile', 'Good that we checked. The ' + m.what + ' goes back on the shelf.') + S(0), end);
      if (m.did === 'pour') return put(marco('smile', 'I’m pouring the ' + m.what + ' in.') + S(0), '');
      if (m.did === 'cut') return put(marco('smile', 'First I cut the ' + m.what + ' into small pieces.') + S(0), '');
      if (m.did === 'drop') return put(marco('smile', cap(m.what) + (/ies$/.test(m.what) ? ' go' : ' goes') + ' right in!') + S(0), '');
      if (m.did === 'wash') return put(marco('smile', 'Splish, splash! All clean again.') + S(0), '');
      if (m.did === 'washed') return put(marco('smile', 'A clean blender! Look at the note again. What goes in this time?') + S(0), BACK);
      if (m.did === 'stuck') return put(marco('smile', m.step === 'spoiled' ? 'Tap Wash. Then we try again.' : m.step === 'cup' ? m.T.cup === 'any' ? 'A glass or a cup, both are fine. You choose!' : 'Where does ' + W + ' want to drink it? Think about it, then tap a cup.' : m.step === 'top' ? (m.got ? 'Add more on top, or tap Next.' : W + ' wants ' + m.want + ' on top. Can you find it?') : m.step === 'fin' ? 'Tap what’s still missing: look below the cup!' : !m.n ? 'Look at what ' + W + ' wants. Swipe the shelf and drag something into the blender.' : m.fresh ? 'If everything is in, tap Blend and we’ll see!' : { nomilk: 'What could we use instead of milk?', cold: 'Something from the freezer makes it cold.', sweet: (m.anyFruit ? 'Any fruit is fine. You choose!' : W + ' wants ' + m.miss + '. Swipe the shelf!'), fruity: (m.anyFruit ? 'Any fruit is fine. You choose!' : W + ' wants ' + m.miss + '. Swipe the shelf!'), choc: (m.anyFruit ? 'Any fruit is fine. You choose!' : W + ' wants ' + m.miss + '. Swipe the shelf!') }[m.fail] || (m.feel === 'thick' ? 'Something you can pour makes it thinner.' : m.feel === 'thin' ? (m.T.wish[0] === 'nomilk' ? 'More fruit makes it thicker.' : 'Ice cream or more fruit makes it thicker.') : 'What else could go in?')) + S(m.step === 'mix' ? 0 : 2), (m.fresh && m.step === 'mix' ? UNDO('less') : '') + BACK);
      if (m.did === 'empty') return put(marco('smile', 'Put something new in first!') + S(0), end);
      if (m.did === 'add' || m.did === 'less') return put(marco('smile', m.did === 'less' ? (m.n ? 'It’s out. What do you want to try?' : 'The blender is empty again.') : m.n > 2 ? 'Look at the note. Is everything in? Then tap Blend!' : cap(m.what) + ', good idea! What goes well with it?') + S(m.n ? 1 : 0), m.n ? end : BACK);
      if (m.did === 'missed') return put(marco('smile', 'Drop it into the blender!') + S(m.n ? 1 : 0), m.n ? end : BACK);
      if (m.did === 'full') return put(say('Chef Marco', 'alarmed', m.fresh ? 'The blender is full! Nothing more fits. Tap Blend.' : 'The blender is full. Tap it to wash it, then we use less.', true) + S(1), end);
      if (m.did === 'blend') return put(marco('happy', 'Brrrr! Let’s see what we get.') + S(1), '');
      if (m.did === 'mixed') {
        if (m.fail === 'nomilk') return put(say(W, 'worried', 'Is there milk in it? Then I can’t drink it.') + marco('thinking', (m.hid ? 'Yes, ' + m.hid + (/s$/.test(m.hid) ? ' have' : ' has') + ' milk in ' + (/s$/.test(m.hid) ? 'them' : 'it') + ' too! ' : 'Yes, there is. ') + 'Tap Wash. What could we use instead of milk?') + S(1), AGAIN);
        if (m.fail === 'nonuts') return put(say(W, 'worried', 'It smells like peanuts! I can’t eat nuts.') + marco('thinking', 'Good that you told us! Tap Wash. Then we make one without peanut butter.') + S(1), AGAIN);
        var F = { cold: ['It tastes nice, but it isn’t cold.', 'What makes a drink cold?'], sweet: ['It’s nice, but where ' + (m.missMany ? 'are' : 'is') + ' the ' + (m.miss || 'fruit') + '?', m.anyFruit ? 'Any fruit is fine. You choose!' : 'Can you find ' + (m.missMany ? 'them' : 'it') + ' on the shelf?'], fruity: m.anyFruit ? ['Hmm, I can’t taste two different fruits.', 'Any two are fine. You choose!'] : ['It’s nice, but where ' + (m.missMany ? 'are' : 'is') + ' the ' + m.miss + '?', 'Can you find ' + (m.missMany ? 'them' : 'it') + ' on the shelf?'], choc: ['It’s nice, but where ' + (m.missMany ? 'are' : 'is') + ' the ' + m.miss + '?', 'Can you find ' + (m.missMany ? 'them' : 'it') + ' on the shelf?'] }[m.fail];
        if (F) return put(say(W, 'thinking', F[0]) + marco('thinking', F[1] + ' Add it, then blend again.') + S(1), end);
        if (m.feel === 'thick') return put(marco('surprised', 'It’s so thick that it won’t come out! ' + (m.tries > 1 ? 'Add a little ' + (m.T.wish[0] === 'nomilk' ? 'oat milk' : 'milk') + ', and it’s good.' : 'What could make it thinner? Add it!')) + S(1), end);
        if (m.feel === 'thin') return put(marco('thinking', (m.T.cup === 'bowl' ? 'It’s too runny for a spoon! ' : 'It’s as thin as water! ') + (m.tries > 1 ? 'Add ' + (m.T.wish[0] === 'nomilk' ? 'more of the same fruit' : 'ice cream') + ', and it’s good.' : 'What could make it thicker? Add it!')) + S(1), end);
        return put(say(W, 'happy', m.T.yes) + marco('smile', m.T.cup === 'any' ? 'The note says “any” cup or glass. That means you choose!' : 'What should we put it in? Tap the best one for ' + W + '!') + S(2), BACK);
      }
      if (m.did === 'cup') return put(say(W, 'thinking', { paper: { glass: 'A glass? It could fall and break on the way.', bowl: 'A bowl? I’d need both hands, and it would spill.' }, glass: { paper: 'I’m staying right here. So we don’t need to throw a cup away.', bowl: 'That’s a big bowl just for me! I’d rather sip it.' }, bowl: { glass: 'That’s for one person. We’re two!', paper: 'With one straw? We want to eat it together!' } }[m.T.cup === 'any' ? 'glass' : m.T.cup][m.cup]) + marco('smile', 'Good that you say so! What else could we use?') + S(2), BACK);
      if (m.did === 'filling') return put(marco('happy', m.T.cup === 'bowl' ? 'Good choice! It’s so thick that you can eat it with a spoon.' : 'Good choice! I’m pouring it in.') + S(2), '');
      if (m.did === 'poured') return put((m.want ? say(W, 'excited', 'Can I have ' + m.want + ' on top, please?') : '') + marco('smile', (m.want ? 'Of course! And add more if you like.' : 'The note says “any” topping. That means you choose! Then tap Next.') + (m.T.wish[0] === 'nomilk' ? ' Our cream is made from coconut. There’s no milk in it.' : '')) + S(3), BACK);
      if (m.did === 'want') return put(say(W, 'smile', 'Can I have ' + m.want + ' on top, please?') + S(3), BACK);
      if (m.did === 'topoff') return put(marco('smile', 'Okay, it’s off again. What else do you want on top?') + S(3), BACK);
      if (m.did === 'topmilk') return put(marco('thinking', 'Careful, there’s milk in that too! What else could ' + W + ' have?') + S(3), BACK);
      if (m.did === 'topped') return put(marco('happy', ({ cream: m.T.wish[0] === 'nomilk' ? 'Cream made from coconut, without milk!' : 'What a big swirl!', cherry: 'The cherry on top!', mint: 'Mint smells so fresh!' }[m.k] || any(['That looks delicious!', 'Yum, good choice!', 'Oh, how pretty!'])) + (m.got ? ' Add more, or tap Next.' : ' ' + W + ' wants ' + m.want + ', too.')) + S(3), BACK);
      if (m.did === 'fin') return put(marco('smile', { paper: 'Now tap the lid, so nothing spills.', glass: m.straw ? 'Can you find the straw?' : 'The note says “any” straw. Pick the one you like!', bowl: 'Two people, two spoons. Tap them!' }[m.mug], m.straw && m.mug === 'glass') + S(3), BACK);
      if (m.did === 'straw') return put(marco('smile', 'That’s a nice one! But look at the note.', true) + S(3), BACK);
      if (m.did === 'lidfirst') return put(marco('smile', 'First the lid, then the straw goes through it.') + S(3), BACK);
      if (m.did === 'lidon') return put(marco('smile', m.straw ? 'Click! Can you find the straw?' : 'Click! The note says “any” straw. Pick the one you like!', m.straw) + S(3), BACK);
      if (m.did === 'ready') return put(marco('happy', 'Here you go, ' + W + '!') + S(3), '');
      if (m.did === 'done') return put(say(W, 'excited', 'Yes, a ' + m.dish + '! ' + m.T.end) + marco('proud', m.last && m.line > 1 ? 'Four people, four wishes, and we found a way every time!' : { nomilk: 'We changed one thing, and now ' + W + ' can have a shake, too.', nonuts: 'No nuts, and still so good.', cold: 'No cones, but we found another way.' }[m.T.wish[0]] + (m.line > 1 ? ' Who’s next?' : '')) + S(4), BACK);
    }
    if (m.at === 'pops') {
      var n = m.fill > .3 && m.n ? 3 : m.fill > .05 ? 2 : m.did === 'open' ? 0 : 1, P2 = function (mood, t, red) { return put(say('Chef Marco', mood, t, red) + steps(POPS, n), (m.n ? UNDO('less') : '') + BACK); };
      if (m.did === 'open') return P2('smile', (m.test ? 'One popsicle for ' + m.test + ' to try! ' : '') + 'First pick a shape. Then tap the arrow.');
      if (m.did === 'shape') return P2('happy', m.shape === 'Bear' ? 'A bear! It hangs upside down in the mold. Tap the arrow to pour.' : 'Good choice! Tap the arrow to go on to the jugs.');
      if (m.did === 'page') return P2('smile', ['Pick a shape for your popsicle.', 'Hold a jug over the mold and it pours. Move it away and it stops!', m.juice ? 'Now drop things in. They stay right where you put them!' : 'These go in after the milk or juice. Pour something first!'][m.page]);
      if (m.did === 'pouring') return P2('happy', 'Here comes the ' + m.what + '!');
      if (m.did === 'juice') return P2('smile', m.fill < .3 ? 'Pour a little more, or your popsicle gets very small.' : m.colors > 1 ? 'Look, now it has layers! Pour more, or tap the arrow and drop things in.' : 'Pour another color on top, or tap the arrow and drop things in.');
      if (m.did === 'overit') return P2('smile', 'Hold the jug right over the mold, and it starts to pour.');
      if (m.did === 'brim') return P2('alarmed', 'Stop! It’s full to the top, not one more drop!', true);
      if (m.did === 'full') return P2('alarmed', 'Stop, stop! There’s no room for anything else! Put in a stick now.', true);
      if (m.did === 'missed') return P2('smile', 'Oops! Drop it inside the mold.');
      if (m.did === 'nojuice') return P2('thinking', 'The mold is ' + (m.juice ? 'still nearly' : '') + ' empty. Pour some milk or juice in first!');
      if (m.did === 'nofruit') return P2('smile', 'Only one thing is missing: drop something fun in!');
      if (m.did === 'less') return P2('smile', 'It’s out again. What do you want to try?');
      if (m.did === 'stuck') return P2('smile', !m.juice ? (m.page === 1 ? 'Hold a jug over the mold until it’s nearly full.' : 'Tap the arrow on the pink sign to find the jugs.') : m.fill < .3 ? 'It needs more. Hold a jug over the mold again.' : !m.n ? (m.page === 2 ? 'Drag something into the mold!' : 'Tap the arrow on the pink sign. There are things to drop in.') : 'Do you like it? Then tap the wooden sticks, and it freezes.');
      if (m.did === 'freeze') return put(say('Chef Marco', 'happy', 'In goes the stick, and now it gets icy cold! We have to wait a little.') + steps(POPS, 4), '');
      if (m.did === 'done') return put(say('Chef Marco', 'proud', m.test ? 'It’s ready! Let’s see what ' + m.test + ' says about it.' : 'Look at that! Cold, colorful, and all your own idea.') + steps(POPS, 5), BACK);
      return P2('smile', m.n > 7 ? 'It’s getting crowded in there! Tap the wooden sticks to freeze it.' : 'Nice spot! Drop in more, or tap the wooden sticks to freeze it.');
    }
  }
  function sayBy(id, mood, text) { var n = root.ChefScenes.nameOf(id); FACES[n] = FACES[n] || (id && id !== 'teacher' ? id : ''); return id && id !== 'teacher' ? say(n, mood || 'smile', text) : say('Chef Marco', mood || 'smile', text); }
  return { taste: tell, dinner: tellDinner, truck: tellTruck, hint: hint, steps: steps, say: sayBy, undo: UNDO, celebrate: celebrate, use: function (k) { K = k; },
    rest: function () { if (restLeft()) return false; restTill = Date.now() + REST * 1000; hintDraw(); return true; }, stop: function () { clearInterval(ticking); } };
  }
  root.ChefWords = { start: start };
})(typeof window !== 'undefined' ? window : this);
