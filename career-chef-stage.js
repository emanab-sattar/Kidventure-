// Career Quest: the Chef story on its stage. It puts the people into the three rooms, lets them change their faces,
// and opens the activities (career-scenes-chef.js, career-chef-rooms.js, career-chef-minis.js) inside the story.
// ChefScenes.play(host, room, o) is used by career-chef-story.js, in the same way as PilotScenes.
(function (root) {
  'use strict';
  var T = root.ChefKitchen.tools, at = T.at, box = T.box, dot = T.dot, line = T.line, many = T.many, words = T.words, solid = T.solid, flat = T.flat, shine = T.shine, sign = T.sign, oval = T.oval;
  var INK = '#514168', YELLOW = '#FFE07A';
  var BUBBLES = { taste: { '6-8': 'The odd soup', '9-10': 'What comes back', '11-12': 'Too pretty to be on time' }, dinner: { '6-8': 'Taco night', '9-10': 'The last check', '11-12': 'The rescue dish' }, truck: { '6-8': 'No more cones', '9-10': 'The closed bridge', '11-12': 'The stand next door' } };
  var TITLE = { taste: 'The tasting kitchen', dinner: 'The dinner kitchen', truck: 'The ice cream truck' };
  // Where people stand: [middle, the line of the feet or the counter, size]. In the dinner kitchen the three cooks stand behind the counter
  var SPOTS = {
    taste: { cookPaloma: [852, 598, 1.04], a: [656, 602, .98], b: [851, 602, .98], c: [1036, 602, .98], front: [656, 602, .98] }, // behind the long table
    dinner: { cookNico: [424, 474, 1.06], cookAmara: [706, 474, 1.06], cookKenji: [988, 474, 1.06], a: [424, 474, 1.06], b: [706, 474, 1.06], c: [988, 474, 1.06], front: [1070, 654, .96], front2: [900, 652, .98] },
    truck: { a: [690, 640, 1.04], b: [894, 626, .98], c: [1080, 614, .93], front: [894, 626, .98], bao: [664, 636, 1.02], cafe: [1100, 520, .7], beside: [880, 632, 1], left: [500, 660, 1.04] }
  };
  // The two things that are just for fun, in every room and for every age: [activity, words on the picture, x, y, what is tapped: x, y, w, h]
  // Never something that is also a story of that room
  var EXTRAS = {
    taste: [['herbGarden', 'Herbs', 634, 372, 440, 60, 390, 370], ['crazySpoon', 'Crazy spoon', 1010, 420, 850, 60, 330, 380]],
    dinner: [['apron', 'Aprons', 1070, 296, 940, 120, 250, 190], ['setTable', 'Set the table', 410, 866, 266, 710, 288, 186]],
    truck: [['paintTruck', 'Paint the truck', 450, 660, 60, 600, 560, 84], ['iceTrip', 'Ice cream trip', 1006, 322, 930, 100, 160, 200]]
  };
  var FUN = {}; Object.keys(EXTRAS).forEach(function (r) { FUN[r] = { '6-8': EXTRAS[r], '9-10': EXTRAS[r], '11-12': EXTRAS[r] }; });
  function hot(f) { return '<g class="cs-fun" data-fun="' + f[0] + '" tabindex="0" role="button" aria-label="' + f[1] + '"><rect x="' + f[4] + '" y="' + f[5] + '" width="' + f[6] + '" height="' + f[7] + '" rx="24" fill="transparent"/>' + label(f[2], f[3], f[1]) + '</g>'; }
  // The yellow label, like in the other jobs: whatever can be tapped has one
  function label(x, y, t) { var w = t.length * 15 + 44; return '<g class="cs-label">' + box(x - w / 2, y - 25, w, 50, 25, YELLOW) + words(x, y + 10, 28, t) + '</g>'; }
  // The hand from the other jobs shows where to tap
  var HAND = T.shape('M-10 8C-10 -6 12 -6 12 8V52C16 44 32 44 34 56C40 48 54 50 55 62C62 56 74 60 74 72V104C74 132 56 146 30 146C6 146 -4 136 -16 118L-42 80C-50 66 -34 56 -24 66L-10 82Z', '#FFFFFF', 5) + line('M12 52V78M34 58V80M55 64V82', 4);
  function hand(x, y) { return at(x, y, 0, '<g class="cs-hand">' + HAND + '</g>', .92); }
  function owl(mood) { return '<g class="ch-owl" data-owl>' + root.ChefKitchen.tools.owl(mood || 'smile') + '</g>'; }
  function has(S, k) { return S.shows.indexOf(k) >= 0; }
  function place(room, S, id, i) { var P = SPOTS[room]; if (room === 'truck' && S.age === '11-12' && id !== 'cafe') return P[['a', 'beside', 'left'][here(S).filter(function (n) { return n !== 'cafe'; }).indexOf(id)]] || P.left; // nobody stands behind Pia’s cart
    return P[S.at[id]] || S.age !== undefined && P[id] || P[['a', 'b', 'c', 'front'][i]] || P.front; }
  function names(room, id) { return S_NAMES[id] || ''; }
  var S_NAMES = {};
  // The person who has to be tapped glows and has the hand and the yellow name, like in the other jobs
  function draw(room, S, id, i, part) {
    var p = place(room, S, id, i), w = S.people[id], light = S.light.indexOf('person-' + id) >= 0, tall = room === 'dinner' && p[1] < 500 || room === 'taste', tap = S.tap === id, y = room === 'taste' ? 780 : p[1] + 226 * p[2];
    return '<g class="cs-person' + (light ? ' is-lit' : '') + (tap ? ' is-tap' : '') + '" data-who="' + id + '"' + (tap && part !== 'name' ? ' tabindex="0" role="button" aria-label="' + names(room, id) + '"' : '') + '>' +
      (part === 'name' ? '' : at(p[0], p[1], 0, '<g class="ch-cook">' + root.ChefRooms.person(id, w.mood || 'smile', w.arms || (/happy|excited|proud/.test(w.mood) ? 'cheer' : 'down'), true) + '</g>', p[2])) +
      (tall && part !== 'name' ? '' : (tap ? label(p[0], y, names(room, id)) : T.name(p[0], y + 8, names(room, id))) + (tap ? hand(p[0] + 84 * p[2], p[1] + 54 * p[2]) : '')) + '</g>';
  }
  function star(s) { return at(0, 0, 0, T.shape('M0 -30Q5 -5 30 0Q5 5 0 30Q-5 5 -30 0Q-5 -5 0 -30Z', YELLOW, 4), s); }
  function here(S) { return Object.keys(S.people).filter(function (id) { return id !== 'teacher' && !S.people[id].away; }); }
  // A small wall clock, so the time in the story can be seen
  function clock(x, y, h, m) { return dot(x, y, 46, '#8FB1EE', 4.6) + dot(x, y, 36, '#FFFDF8', 3.6) + many([0, 3, 6, 9], function (i) { return line('M' + x + ' ' + (y - 29) + 'v-3', 4, INK, ' transform="rotate(' + i * 30 + ' ' + x + ' ' + y + ')"'); }) + line('M' + x + ' ' + y + 'v-16', 6, INK, ' transform="rotate(' + (h * 30 + m / 2) + ' ' + x + ' ' + y + ')"') + line('M' + x + ' ' + y + 'v-25', 4.4, '#D9605F', ' transform="rotate(' + m * 6 + ' ' + x + ' ' + y + ')"') + dot(x, y, 4, INK, 0); }
  function paper(x, y, t) { return at(x, y, -4, T.box(-52, -62, 104, 124, 6, '#FFFDF8', 4.4) + '<rect x="-20" y="-74" width="40" height="20" fill="#F9B2CA" opacity=".9"/>' + words(0, -28, 24, t) + line('M-34 -8H34M-34 12H20M-34 32H28', 4.6, '#C9BEDF')); }

  // ---- THE ROOMS. S.people: who is here and how they feel, S.shows: what has changed since the start
  // While somebody talks or explains, the room gets darker and only that person or that thing stays bright (like in Doctor and Pilot)
  function dark(lit) { return '<g class="cs-dark"><rect x="-5" y="-5" width="1210" height="910" fill="' + INK + '" opacity=".46"/>' + lit + '</g>'; }
  function tasteSpot(list, id, i) { return id !== 'cookPaloma' && list.indexOf('cookPaloma') >= 0 ? 2 : i; } // next to Paloma, not in front of the food
  function HERBSHELF() { return box(880, 104, 260, 22, 9, '#F3D2A4', 4.5) + at(1010, 105, 0, root.ChefMinis.shelfBottles(), .8); } // the herbs that the child saved
  function taste(S, age) {
    var list = here(S), base = root.ChefKitchen.roomArt({}), on = { '6-8': 'soup', '9-10': 'pizza', '11-12': 'tart' }[age], O = (S.people.teacher || {}).mood, cut = 'clip-path="url(#cs-above)"';
    function who(part, only) { return many(list, function (id, i) { return only && id !== only ? '' : draw('taste', S, id, tasteSpot(list, id, i), part); }); }
    var marco = at(452, 806, 0, owl(O), 1.06), sign_ = T.name(452, 788, 'Chef Marco'), lit = S.talks;
    return base + (has(S, 'card') ? paper(900, 214, 'My soup') : '') + (has(S, 'herbs') || S.herbs ? HERBSHELF() : '') + (age === '11-12' ? clock(346, 96, 7, has(S, 'late') ? 55 : 20) : '') + '<clipPath id="cs-above"><rect width="1200" height="736"/></clipPath>' +
      who() + marco + root.ChefKitchen.longTable(on) + sign_ + who('name') +
      (!lit ? '' : dark(lit === 'teacher' ? '<g ' + cut + '>' + (S.thing ? '' : marco) + '</g>' + (S.thing ? root.ChefKitchen.thing(S.thing) : sign_) : '<g ' + cut + '>' + who('', lit) + '</g>' + who('name', lit)));
  }
  function atTable(S) { return has(S, 'fed') ? 'fed' : has(S, 'sold') ? 'hungry' : ''; } // the neighborhood table around the corner, at the end of the rescue dish
  function dinner(S, age) {
    if (atTable(S)) return root.ChefMinis.neighborsArt(atTable(S), S.dish, atTable(S) === 'hungry');
    var C = root.ChefCool, list = here(S), front = list.filter(function (id) { return !/^cook/.test(id); });
    return C.room({ layer: 'back', foods: ['cabbage', 'avocado', 'cucumber', 'beans', 'shrimp', 'radish'] }) + many(list.filter(function (id) { return /^cook/.test(id); }), function (id, i) { return draw('dinner', S, id, i); }) + C.room({ layer: 'counter' }) + root.ChefMinis.tableShelf() +
      many(list.filter(function (id) { return /^cook/.test(id); }), function (id, i) { var x = place('dinner', S, id, i)[0] - (id === 'cookKenji' && front.length ? 76 : 0); return S.tap === id ? '<g class="cs-person" data-who="' + id + '">' + label(x, 704, names('dinner', id)) + hand(x + 92, 540) + '</g>' : T.name(x, 712, names('dinner', id)); }) + (age === '11-12' ? clock(872, 118, has(S, 'later') ? 9 : 8, has(S, 'later') ? 20 : 45) : '') +
      many(front, function (id, i) { return draw('dinner', Object.assign({}, S, { at: Object.assign({}, S.at, i ? { x: '' } : {}) }), id, i + 9); }) + at(126, 846, 0, owl((S.people.teacher || {}).mood), 1.02) + T.name(126, 886, 'Chef Marco');
  }
  function atBeach(S) { return Boolean(S.beach); } // ages 9-10, after the boat: on the other side of the lake
  function truck(S, age) {
    if (atBeach(S)) { var crew = here(S).filter(function (id) { return id !== 'grandpa'; }); return root.ChefMinis.beach({ mood: (S.people.grandpa || {}).mood }) + at(440, 690, 0, owl((S.people.teacher || {}).mood), .98) + T.name(440, 806, 'Chef Marco') + many(crew.slice().reverse(), function (id) { return draw('truck', S, id, crew.indexOf(id)); }); }
    var A = root.ChefTruckArt, L = A.places, F = root.ChefFront || {}, a = A.outside({ chef: at(486, 640, 0, owl((S.people.teacher || {}).mood), .98) }), list = here(S);
    var board = S.board && S.board.art && root.ChefMinis.board.outside ? root.ChefMinis.board.outside(S.board.art, .4) : S.board && F.board ? F.board({ lines: S.board.lines, art: root.ChefMinis.board.art && root.ChefMinis.board.art(S.board.special), color: '#A5DCC2' }) : age === '6-8' ? A.boardSoldOut() : '';
    if (S.colors && root.ChefMinis.paintedTruck) a.truck = root.ChefMinis.paintedTruck({ chef: at(486, 640, 0, owl((S.people.teacher || {}).mood), .98) }, S.colors); // the child painted it
    return a.back + a.truck + (board ? at(L.boardLeft[0], L.boardLeft[1], 0, board) : '') + (age === '9-10' && root.ChefMinis.bridgeSign ? at(1096, 706, 0, root.ChefMinis.bridgeSign(), .96) : '') + at(L.cooler[0], L.cooler[1], 0, A.cooler(false)) +
      (age === '6-8' && S.people.bao && !S.people.bao.away && F.scooter ? at(790, 838, 0, F.scooter(), .86) : '') + many(list.slice().reverse(), function (id) { var i = list.indexOf(id); return id === 'cafe' && F.stand ? '' : draw('truck', S, id, i); }) +
      (age === '11-12' && F.stand ? at(1094, 700, 0, F.stand(), .86) + (S.people.cafe && !S.people.cafe.away ? at(1094, 520, 0, '<g class="cs-person" data-who="cafe">' + root.KidventureKids.draw('cafe', { mood: S.people.cafe.mood || 'smile', arms: 'down', mark: false }) + '</g>', .7) : '') + at(1094, 700, 0, F.standFront ? F.standFront() : '', .86) : '');
  }
  // In the two other rooms the same art is drawn once more over the dark: only the one who talks
  function lightUp(room, S) {
    var id = S.talks, list = here(S), i = list.indexOf(id); if (!id || room === 'dinner' && atTable(S)) return '';
    if (id === 'teacher' && atBeach(S)) return dark(at(440, 690, 0, owl((S.people.teacher || {}).mood), .98) + T.name(440, 806, 'Chef Marco'));
    if (id === 'teacher') return dark(room === 'dinner' ? at(126, 846, 0, owl((S.people.teacher || {}).mood), 1.02) + T.name(126, 886, 'Chef Marco') : '<clipPath id="cs-win"><rect x="300" y="300" width="390" height="250"/></clipPath><g clip-path="url(#cs-win)">' + at(486, 640, 0, owl((S.people.teacher || {}).mood), .98) + '</g>');
    if (i < 0) return '';
    if (room === 'dinner' && /^cook/.test(id)) { var front = list.some(function (x) { return !/^cook/.test(x); }), x = place('dinner', S, id, i)[0] - (id === 'cookKenji' && front ? 76 : 0); return dark('<clipPath id="cs-behind"><rect width="1200" height="612"/></clipPath><g clip-path="url(#cs-behind)">' + draw('dinner', S, id, i) + '</g>' + T.name(x, 712, names('dinner', id))); }
    if (id === 'cafe') return dark(at(1094, 520, 0, root.KidventureKids.draw('cafe', { mood: S.people.cafe.mood || 'smile', arms: 'down', mark: false }), .7));
    return dark(draw(room, S, id, room === 'dinner' ? list.filter(function (x) { return !/^cook/.test(x); }).indexOf(id) + 9 : i));
  }
  function whole(id, S, age) { return ROOM[id](S, age) + (id === 'taste' ? '' : lightUp(id, S)); }
  var ROOM = { taste: taste, dinner: dinner, truck: truck };
  function fresh(age) { return { age: age, people: {}, at: {}, light: [], shows: [], tap: '', board: null }; }
  var CAST = { taste: { '6-8': ['cookPaloma'], '9-10': ['traveler1', 'traveler2', 'traveler5'], '11-12': ['cookPaloma'] }, dinner: { '6-8': ['cookNico', 'cookAmara', 'cookKenji'], '9-10': ['cookNico', 'cookAmara', 'cookKenji'], '11-12': ['cookNico', 'cookAmara', 'cookKenji'] }, truck: { '6-8': ['bao', 'luna', 'noor'], '9-10': ['traveler4'], '11-12': ['traveler3'] } };

  function wrap(inside, label, defs) { return '<svg class="ch cr cs" viewBox="0 0 1200 900" role="group" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg"><style>' + root.ChefTruckArt.css + '</style>' + root.ChefKitchen.defs() + root.ChefRooms.defs() + '<g class="cs-room">' + inside + '</g></svg>'; }
  function svg(id, o) { // the small picture on the page where the child picks a room
    var S = fresh(o.age); (CAST[id][o.age] || []).forEach(function (p) { S.people[p] = { mood: 'smile' }; }); return wrap(ROOM[id](S, o.age), TITLE[id]);
  }

  // Which activity belongs to which file
  var KITCHEN = ['soup', 'pizza', 'plate'], ROOMS2 = { jobs: 'dinner', cook: 'dinner', apron: 'dinner', team: 'dinner', shake: 'truck', memory: 'truck', pops: 'truck' };
  // When is an activity finished? The message that says so, and what it means for the story
  // the shake always shows a button for what comes next
  function shakeStep(api) {
    var s = api.state(), C = s.C; if (!C) return null;
    return C.step === 'mix' && !s.busy && !C.spin && C.list.length > C.base ? { word: 'Blend', go: api.blend } : C.step === 'spoiled' ? { word: 'Wash', go: api.wash } : C.step === 'top' && api.topOk() ? { word: 'Next', go: api.finish } : null;
  }
  function finished(type, m, state) {
    if (type === 'soup') return m.did === 'ladled' || m.did === 'served' ? { key: 'all', used: state.S ? state.S.added || [] : [] } : null;
    if (type === 'pizza') return m.did === 'out' && m.crust === 'golden' ? { key: 'all', tops: state.P ? state.P.kinds || [] : [], made: state.P && state.P.made } : null;
    if (type === 'plate') return m.did === 'done' ? { key: 'all' } : null;
    if (type === 'jobs') return m.did === 'done' ? { key: m.key } : null;
    if (type === 'cook') return m.did === 'dinner' ? { key: 'all' } : null;
    if (type === 'shake' || type === 'memory') return m.did === 'done' && m.last ? { key: 'all', dish: m.dish } : null;
    if (type === 'pops') return m.did === 'done' ? { key: 'all' } : null;
    return null;
  }


  // The yellow labels inside an activity: they say what a tap does, only while it can be done. [words, x, y, what gets the tap]
  function own(e) { return (e.getAttribute('aria-label') || '').split(/[.,]/)[0]; }
  var ACTS = {
    soup: function (s) { var S = s.S; if (!S || s.busy) return []; if (S.heat !== 1) return [S.heat === 2 ? 0 : ['High', 690, 864, '[data-heat="2"]'], ['Low', 459, 864, '[data-heat="1"]']]; if (S.ok && S.known) return [['Serve', 612, 206, '[data-tap=serve]']]; return [!S.stirred ? ['Stir', 716, 262, '', 'data-tap="stir"'] : 0, S.stirred && (!S.known || S.check) ? ['Taste', 298, 262, '[data-tap=taste]'] : 0]; },
    pizza: function (s) { var P = s.P || {}, k = P.step; return k === 'shape' ? [['Pull', 600, 160], ['Sauce', 1062, 446, '[data-tap=next]']] : k === 'sauce' || k === 'cheese' ? [[k === 'sauce' ? 'Cheese' : 'Toppings', 1056, 858, '[data-tap=next]']] : k === 'tops' ? [P.tops && !(P.lacks || []).length ? ['Bake', 92, 852, '[data-tap=bake]'] : 0] : k === 'bake' ? [s.busy ? 0 : ['Turn it off', 1024, 146, '[data-tap=ovenoff]']] : k === 'done' ? [P.crust === 'light' ? ['Bake more', 1080, 858, '[data-tap=more]'] : P.crust === 'burnt' ? ['Bin', 1080, 858, '[data-tap=again]'] : 0] : []; },
    jobs: function (s) { var J = s.J; if (!J || J.ok || s.busy) return []; return J.cur !== null && J.cur !== undefined && J.cur >= 0 ? [0, 1, 2].filter(function (i) { return !J.p.some(function (p) { return p.to === i || p.at === i; }); }).map(function (i) { return ['Give', 206 + i * 394, 600, '[data-tray="' + i + '"]']; }) : [J.run ? ['Go on', 668, 862, '[data-clock]'] : ['Start', 918, 862, '[data-clock]']]; },
    cook: function (s) { var T = s.T; if (!T || s.busy) return []; var k = T.step; return k === 'pan' ? [['Warm it up', 330, 414, '[data-pan]']] : k === 'heat' && T.heat >= .5 ? [[T.side ? 'Take it out' : 'Flip', 330, 414, '[data-pan]']] : k === 'burnt' ? [['Throw it away', 330, 414, '[data-pan]']] : k === 'fill' && T.fill.length ? [['Serve', 608, 418, '[data-taco]']] : []; },
    shake: function (s) { var C = s.C; if (!C || s.busy) return []; return C.step === 'mix' && C.list.length > C.base ? [['Blend', 700, 508, '[data-blender]']] : C.step === 'spoiled' ? [['Wash', 700, 508, '[data-blender]']] : []; }, // Next is only beside the picture
    pops: function (s) { var I = s.I; return I && !I.done && !s.busy && I.list && I.list.length ? [['Put the stick in', 150, 850, '[data-stick]']] : []; },
    apron: function (s) { return [['Photo', 102, 872, '[data-photo]']]; },
    recipeCard: function (s, box) { return [].map.call(box.querySelectorAll('[data-do=thing]'), function (e) { return [own(e), 0, 854, e, 'name']; }); },
    lateMenu: function (s, box) { return [].map.call(box.querySelectorAll('[data-mn^=food-]'), function (e) { var b = e.getBoundingClientRect(), v = box.getBoundingClientRect(), x = (b.left + b.width / 2 - v.left) / v.width * 1200, y = (b.top + b.height / 2 - v.top) / v.height * 900, r = Math.abs(y - 536) < 12 ? 446 : Math.abs(y - 780) < 12 ? 688 : 0; return r && x < 760 ? [own(e), 0, r, e, 'name'] : 0; }); },
    fixIt: function (s, box) { return [].concat(box.querySelector('[data-do=knife]') ? [['Cut', 600, 604, '[data-do=knife]']] : box.querySelector('[data-do=stir]') ? [['Stir', 736, 474, '[data-do=stir]']] : []); },
    herbGarden: function (s, box) { return [s.water ? ['Water', 1050, 868, '[data-do=can]', 'pointer-events="none"'] : 0, s.cut ? ['Cut', 150, 868, '[data-do=scissors]', 'pointer-events="none"'] : 0, s.save ? ['Save them', 570, 872, '[data-do=save]'] : 0]; },
    crazySpoon: function (s) { return [s.give ? ['Give', 262, 510, '[data-do=spoon]', 'pointer-events="none"'] : 0, s.board ? ['Surprise mixes', 199, 284, '[data-do=board]'] : 0, s.back ? ['Back to the spoon', 600, 842, '[data-do=shut]'] : 0]; },
    simplePlate: [['Ready', 664, 690, '[data-do=bell]']], callFlip: [['Ring', 1040, 850, '[data-mn=bell]']],
    saveFirst: function (s, box) { return box.querySelector('.mk-lid.is-glow, .mk-glow.mk-lid, .mk-lid.mk-on') ? [['Close', 895, 440, '[data-do=lid]']] : box.querySelector('[data-drag][role=button]:not([tabindex="-1"])') && !box.querySelector('.mk-inn [data-drag][tabindex="-1"]') ? [['Put it here', 890, 800]] : []; },
    board: function (s, box) { return box.querySelector('.mk-handle.is-glow, .mk-glow.mk-handle, .mk-handle.mk-on') ? [['Carry it outside', 600, 62, '[data-do=carry]']] : []; }
  };
  function actLabels(box, name, state) {
    var svg = box.querySelector('svg'), layer = svg && svg.querySelector(':scope > .cs-acts'), rule = ACTS[name]; if (!svg || !rule) return;
    var list = (typeof rule === 'function' ? rule(state, box) : rule).filter(Boolean), m = svg.getScreenCTM(); if (!m || !m.a) return;
    list = list.map(function (l) { var e = typeof l[3] === 'string' && l[3] ? [].filter.call(svg.querySelectorAll(l[3]), function (x) { return x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden'; })[0] : l[3]; if (l[3] && (!e || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden' || e.getAttribute('tabindex') === '-1' || e.getAttribute('aria-disabled') === 'true')) return null; var x = l[1]; if (!x) { var r = e.getBoundingClientRect(); x = Math.round((r.left + r.width / 2 - m.e) / m.a / 4) * 4; } return [l[0], x, l[2], e, l[4]]; }).filter(Boolean);
    var key = list.map(function (l) { return l.slice(0, 3).join(); }).join('|'); if (!layer) { layer = document.createElementNS('http://www.w3.org/2000/svg', 'g'); layer.setAttribute('class', 'cs-acts'); layer.setAttribute('aria-hidden', 'true'); svg.appendChild(layer); }
    layer.targets = list.map(function (l) { return l[3]; }); if (layer.dataset.key === key) return; layer.dataset.key = key;
    layer.innerHTML = many(list, function (l, i) { return '<g ' + (l[4] && l[4] !== 'name' ? l[4] : l[4] ? 'pointer-events="none"' : 'data-act="' + i + '"' + (l[3] ? '' : ' pointer-events="none"')) + '>' + (l[4] === 'name' ? words(l[1], l[2], 24, l[0]) : label(l[1], l[2], l[0])) + '</g>'; });
  }

  function play(host, id, o) { var s = play_(host, id, o); root.ChefScenes.now = s; return s; }
  // The hint is only there when something has to be found out, not when the owl has just said what to do
  function puzzle(name, text, s) {
    if (/^(askLine|board|cook|jobs|pizza|fixIt|modelPlate|rescueDish|soup|recipeCard|comeBack)$/.test(name)) return false; // Eman: in the tasting kitchen only the surprise mixes have a hint
    if (name === 'shake') return Boolean(s.C && s.C.step === 'mix');
    if (name === 'lastCheck') return Boolean(s.C && !s.C.fixed);
    if (name === 'nutTrail') return !/Tap a clean|clean one/.test(text);
    return true;
  }
  function play_(host, id, o) {
    S_NAMES = o.names || S_NAMES;
    if (id === 'door') return door(host, o);
    var age = o.age, S = fresh(age), kept = {}, game = null, type = '', alive = true, asleep = false, mode = 'room', onTap = null, fun = false, dance = 0;
    if (o.fresh) { S.at = o.fresh.at || {}; }
    host.innerHTML = '<div class="cs-stage"><div class="cs-view"></div><div class="cs-play" hidden></div></div>';
    var view = host.querySelector('.cs-view'), playBox = host.querySelector('.cs-play');
    if (!o.fresh) (CAST[id][age] || []).forEach(function (p, i) { S.people[p] = { mood: 'smile' }; });
    // the room without the story: everybody is there and has a good day. S itself stays as it is
    function calm() { var c = fresh(age); (CAST[id][age] || []).forEach(function (p) { c.people[p] = { mood: 'smile' }; }); c.people.teacher = { mood: 'smile' }; c.herbs = S.herbs; c.colors = S.colors; return c; }
    var before = null;
    function free(on) {
      shut(); if (on) before = { kept: Object.assign({}, kept), S: Object.assign({}, S) }; // what the child makes now doesn't change the story
      else if (before) { Object.keys(kept).forEach(function (k) { delete kept[k]; }); Object.assign(kept, before.kept); ['beach', 'dish', 'board', 'light', 'tap', 'talks', 'thing'].forEach(function (k) { S[k] = before.S[k]; }); before = null; }
      S.free = Boolean(on); paint();
    }
    function paint() {
      if (!alive || mode === 'play') return; var N = S.free ? calm() : S, g = view.querySelector('.cs-room'), art = whole(id, N, age) + (S.funOn && !N.tap && !(id === 'dinner' && atTable(N)) && !atBeach(N) ? many(FUN[id][age], hot) : '');
      if (g) g.innerHTML = art; else view.innerHTML = wrap(art, TITLE[id]);
    }
    // the words for the activities come from career-chef-words.js and go to the panel beside the picture
    var speak = root.ChefWords.start(function () { return o.side && o.side(); }, function (html, info) { if (alive && game) { info.end = game.end; if (type === 'shake' && game.end && game.api && game.api.state) { info.more = game.api.state().C.step !== 'done'; } if (!fun) info.hint = info.hint && (!game.end || info.more) && puzzle(type, html, game.api && game.api.state ? game.api.state() : {}); info.next = playBox.querySelector('.ch-introing') && root.ChefIntro.now || (type === 'shake' && game.end && !info.more ? { word: 'Another shake', go: function () { game.again = true; game.api.another(); } } : type === 'shake' && game.api ? shakeStep(game.api) : null); o.onPanel(Object.assign({ html: html }, info)); } });
    function tell(where) { return function (m) {
      if (!alive || !game) return; if (/^(room|dinner|truck)$/.test(m.at)) { if (type === 'soup' && m.did === 'served') done(m); return; }
      if (type === 'shake' && game.again && m.did === 'done') { var K = root.CareerSounds; if (K) (K.later || K.play)('done', 0); }
      done(m); speak[where](m);
    }; }
    function done(m) { var r = finished(type, m, game.api && game.api.state ? game.api.state() : {}); if (r && !game.end) { game.end = r; if (!fun) { kept[type] = r; o.onDone(r); } } }
    function mini(name, task) { // one of the small activities
      var M = root.ChefMinis[name], last = null; game = { end: null, mini: M };
      var g = game; g.api = M.start(playBox, { age: age, data: task || {}, tell: function (m) {
        if (!alive || game !== g) return; last = m; if (m.won) g.won = true; if (name === 'herbGarden' && m.won) S.herbs = true; if (name === 'paintTruck' && m.result && m.result.colors) S.colors = m.result.colors;
        if (m.end && !g.end) { g.end = { key: m.key || 'all', result: m.result || {} }; if (!fun) { kept[name] = g.end; o.onDone(g.end); if (name === 'board') S.board = g.end.result; if (name === 'rescueDish') S.dish = g.end.result; if (name === 'loadBoat') S.beach = true; } } else if (m.end && m.result) { g.end.result = m.result; if (name === 'board') S.board = m.result; }
        var first = playBox.querySelector('.ch-introing') && root.ChefIntro.now;
        var html = speak.say(m.who, m.mood, m.text); if (m.face) html = html.replace(/(<svg[^>]*>)[\s\S]*?(<\/svg>)/, function (_, a, b) { return a + m.face + b; }); // the same face as in the picture
        o.onPanel({ html: html, next: first || m.button || null, choices: !first && m.choices || null, hint: (fun ? m.hint === true : m.hint !== false && !g.end && (m.who || 'teacher') === 'teacher' && puzzle(name, m.text, g.api && g.api.state ? g.api.state() : {})) && !first, undo: m.undo ? 'undo' : '', end: g.end });
      } });
      g.stuck = function (auto) { if (g.api && g.api.stuck) g.api.stuck(auto === true); }; g.undo = function () { if (g.api && g.api.undo) g.api.undo(); };
    }
    // What the child made before comes back later: the soup on the card, the pizza in the test, the plate that gets simpler, the special on the board
    function data(name, task) {
      var d = Object.assign({}, task), r = function (k) { return (kept[k] || {}).result || {}; };
      if (name === 'recipeCard' && kept.soup && kept.soup.used.length) d.used = kept.soup.used;
      if ((name === 'comeBack' || name === 'fixIt') && kept.pizza) { d.top = kept.pizza.tops; d.made = kept.pizza.made; }
      if (name === 'simplePlate' && r('modelPlate').parts) d.parts = r('modelPlate').parts;
      if (name === 'nutTrail') d.dish = r('lastCheck').dish;
      if (name === 'rescueDish') d.good = r('keepIt').good;
      if (name === 'paintTruck' && S.colors) d.colors = S.colors;
      if (name === 'board' && kept.shake) d.special = kept.shake.dish;
      return d;
    }
    function open(name, task, isFun) {
      var was = kept[name]; shut(); fun = Boolean(isFun); type = name; mode = 'play'; view.hidden = true; view.innerHTML = ''; playBox.hidden = false; playBox.innerHTML = '';
      if (root.ChefMinis && root.ChefMinis[name]) return mini(name, data(name, task));
      var where = KITCHEN.indexOf(name) >= 0 ? 'taste' : ROOMS2[name]; game = { end: null };
      var api = where === 'taste' ? root.ChefKitchen.start(playBox, tell('taste'), true) : root.ChefRooms.start(playBox, tell(where), where, { story: true });
      game.api = api; speak.use(api); game.stuck = api.stuck; game.undo = function (k) { if (api[k]) api[k](); };
      api.open(name === 'memory' ? 'shake' : name, name === 'memory' ? { people: [['yara', 'diego', 'zuri', 'nana', 'grandpa', 'tama'][Math.floor(Math.random() * 6)]], memory: true } : task);
    }
    function shut() { if (game && game.api && game.api.stop) game.api.stop(); game = null; type = ''; playBox.innerHTML = ''; playBox.hidden = true; view.hidden = false; mode = 'room'; }
    // nobody moved for a while: the owl gives a clue by himself
    // Every activity plays its own sounds in the moment when the thing happens. Here is only the happy one: it is finished
    var ended = null;
    function listen() { if ((fun ? game.won : game.end) && ended !== game) { ended = game; setTimeout(function () { var C = root.CareerSounds; if (alive && mode === 'play' && C) (C.later || C.play)('done', 0); }, 300); } }
    // the labels follow what the child does. A tap on a label is a tap on the thing itself
    var labels = setInterval(function () { if (!asleep && mode === 'play' && game && !document.hidden) { listen(); if (playBox.querySelector('.ch-introing')) return; if (game.end && !fun) { var l = playBox.querySelector('.cs-acts'); if (l && l.dataset.key) { l.dataset.key = ''; l.innerHTML = ''; } } else actLabels(playBox, type, game.api && game.api.state ? game.api.state() : {}); } }, 90);
    ['pointerdown', 'mousedown', 'touchstart'].forEach(function (t) { playBox.addEventListener(t, function (e) { if (e.target.closest('[data-act]')) { awake(); e.stopPropagation(); } }, { capture: true, passive: true }); }); // a finger on a label doesn't spread sauce
    playBox.addEventListener('click', function (e) { var a = e.target.closest('[data-act]'); if (!a) return; var to = a.parentNode.targets[+a.dataset.act]; e.stopPropagation(); if (to) to.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); }, true);
    var last = Date.now(), nudged = false; function awake() { last = Date.now(); nudged = false; }
    ['pointerdown', 'keydown'].forEach(function (t) { document.addEventListener(t, awake); });
    var idle = setInterval(function () { if (!asleep && game && (fun ? !game.won : !game.end) && !nudged && !playBox.querySelector('.ch-introing') && Date.now() - last > 16000 && !document.hidden) { nudged = true; if (game.mini) game.stuck(true); else game.stuck(); } }, 700);
    function pressed(e) {
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      var p = e.target.closest('[data-who]'), f = e.target.closest('[data-fun]');
      if (f && S.funOn) { e.preventDefault(); o.onFun(f.dataset.fun); return; }
      if (p && S.tap && !S.free && p.dataset.who === S.tap && onTap) { e.preventDefault(); var run = onTap; onTap = null; S.tap = ''; run(); }
    }
    view.addEventListener('click', pressed); view.addEventListener('keydown', pressed);
    paint();
    return {
      stop: function () { alive = false; shut(); clearInterval(idle); clearInterval(labels); clearInterval(dance); speak.stop(); ['pointerdown', 'keydown'].forEach(function (t) { document.removeEventListener(t, awake); }); },
      // people: { id: { mood, arms, away } }
      change: function (c) { Object.keys(c.people || {}).forEach(function (p) { S.people[p] = Object.assign({}, S.people[p], c.people[p]); }); S.light = []; S.tap = ''; S.talks = ''; S.thing = ''; paint(); },
      explain: function (c, next) { Object.keys(c.people || {}).forEach(function (p) { S.people[p] = Object.assign({}, S.people[p], c.people[p]); }); S.light = c.light || []; S.tap = c.tapWho || ''; S.talks = S.tap ? '' : (S.light[0] || 'person-teacher').slice(7); S.thing = { soup: 'soup', pizza: 'oven', modelPlate: 'tart' }[c.act] || ''; onTap = next; paint(); },
      show: function (k) { if (k && S.shows.indexOf(k) < 0) S.shows.push(k); paint(); },
      board: function (b) { S.board = b; paint(); },
      fun: function (on) { if (Boolean(S.funOn) !== Boolean(on)) { S.funOn = Boolean(on); paint(); } },
      act: function (name, task) { S.funOn = false; S.talks = S.thing = S.tap = ''; open(name === 'task' ? task.type : name, name === 'task' ? task.task || {} : task, false); },
      open: function (name) { open(name, {}, true); },
      free: free, pause: function (on) { asleep = on; awake(); }, // the child looks around, and this picture waits
      close: function () { shut(); paint(); }, back: function () { shut(); paint(); },
      api: function () { return game && game.api; },
      help: function () { if (game && speak.rest()) game.stuck(); }, undo: function (k) { if (game) game.undo(k); },
      finish: function () { var r = { key: 'all', result: {} }; if (game) { game.end = r; o.onDone(r); o.onPanel({ html: speak.say('teacher', 'happy', 'Done'), hint: true, end: r }); } }, hint: function () { return speak.hint(); }, undoArt: function (k) { return speak.undo(k); }, showing: function () { return mode; }
    };
  }
  function door(host, o) {
    host.innerHTML = root.ChefFront.svg(); var d = host.querySelector('[data-thing=door]');
    function go(e) { if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return; if (!e.target.closest('[data-thing=door]')) return; d.classList.add('is-open'); if (o.onTap) o.onTap('door'); }
    host.addEventListener('click', go); host.addEventListener('keydown', go);
    return { stop: function () { host.removeEventListener('click', go); host.removeEventListener('keydown', go); } };
  }
  root.ChefScenes = { hand: hand, label: label, places: ['taste', 'dinner', 'truck'].map(function (id) { return { id: id, bubble: BUBBLES[id]['6-8'], title: TITLE[id], where: TITLE[id], skills: [] }; }), bubble: function (id, age) { return BUBBLES[id][age]; }, dressed: function (a) { return a; }, teacherFace: function (mood) { return root.ChefKitchen.owl(mood); }, svg: svg, play: play, fun: FUN, nameOf: function (id) { return S_NAMES[id] || id; } };
})(typeof window !== 'undefined' ? window : this);
