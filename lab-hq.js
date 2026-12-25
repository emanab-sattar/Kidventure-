// ===================================================================
// Hoot's Big Lab: the Young Inventors Lab's loading-screen world.
// Kids walk down a long lab hallway (it scrolls, like Kidventure Town) and go into four rooms. Each one is a brain game
// that gets harder the more you play:
//   * the Potion Room:  mix the colours on the recipe card, then heat and stir (colour mixing + following steps)
//   * the Wire Room:    plug each wire into its socket, then flip the power switch (matching + memory)
//   * the Machine Room: finish the shape pattern, then pull the lever to make a toy (patterns)
//   * the Memory Room:  flip cards to find the pairs of gadget parts (memory)
// The hallway has things to tap too: a light switch, a number puzzle on the chalkboard, a robot and a giant brain.
// Everything you make goes on the Invention Shelf in the hallway, and the giant brain glows brighter.
// Everything is our own drawing. The screen shows a 640 x 260 box; the hallway is 1280 wide and scrolls.
// Hoot says every instruction and hint out loud: all the sentences are in lab-hq-lines.js (load it first).
// young-inventors.html calls startLabHQ(panel, { avatar, speak(text), onRoom(name) }) and gets back { stop(), room() }.
// ===================================================================

var HQ_INK = 'stroke="#514168" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
var HQ_THIN = 'stroke="#514168" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
var HQ_HALL_W = 1280; // the hallway is two screens wide
var HQ_FONT = 'font-family="Fredoka, sans-serif" font-weight="700"';

// The four rooms: where their doors are in the hallway (x in drawing units, 0 to 1280)
var HQ_ROOMS = [
  { id: 'potion', x: 180, name: 'Potion Room', door: '#FF9EC4', icon: 'flask', badge: '#FFE0EC' },
  { id: 'wires', x: 470, name: 'Wire Room', door: '#8FD0FF', icon: 'bolt', badge: '#DDF0FF' },
  { id: 'machine', x: 760, name: 'Machine Room', door: '#FFD95C', icon: 'gear', badge: '#FFF2C2' },
  { id: 'memory', x: 1060, name: 'Memory Room', door: '#B9A7FF', icon: 'brain', badge: '#ECE5FF' }
];

// ----- The Potion Room: paints, what they make together, and the recipes -----
var HQ_PAINT = {
  red: '#F0506E', yellow: '#FFD23F', blue: '#4C8DF0', white: '#FFFFFF',
  orange: '#FF9A3D', purple: '#9B6BF2', green: '#4CC37A', pink: '#FF9EC4', sky: '#9ED6FF', cream: '#FFF0A8',
  brown: '#A0673A', mint: '#9FE8C4', peach: '#FFC09F', lavender: '#C9B3F5', muddy: '#8C8A7A'
};

// ----- The Wire Room -----
var HQ_WIRE_COLORS = ['#F0506E', '#FFD23F', '#4CC37A', '#4C8DF0', '#B57BFF', '#FF9A3D'];

// ----- The Machine Room: shapes, and the patterns (they get longer, then two pieces go missing) -----
var HQ_SHAPES = {
  circle: { color: '#F0506E', svg: '<circle cx="20" cy="20" r="14"/>' },
  square: { color: '#4C8DF0', svg: '<rect x="7" y="7" width="26" height="26" rx="5"/>' },
  triangle: { color: '#4CC37A', svg: '<path d="M20 5l16 28H4z"/>' },
  star: { color: '#FFD23F', svg: '<path d="M20 4l4.6 9.6 10.4 1.4-7.6 7.2 1.9 10.4L20 27.6l-9.3 5 1.9-10.4L5 15l10.4-1.4z"/>' },
  heart: { color: '#FF7FB0', svg: '<path d="M20 34C8 25 4 19 4 13a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 6-4 12-16 21z"/>' },
  moon: { color: '#9B6BF2', svg: '<path d="M26 5a15 15 0 1 0 9 22A12 12 0 0 1 26 5z"/>' }
};
var HQ_MACHINE_ROUNDS = [
  { unit: 'AB', missing: 1 }, { unit: 'ABC', missing: 1 }, { unit: 'AAB', missing: 1 }, { unit: 'ABB', missing: 1 },
  { unit: 'AABB', missing: 1 }, { unit: 'ABC', missing: 2 }, { unit: 'ABCD', missing: 1 }, { unit: 'AABB', missing: 2 },
  { unit: 'ABCB', missing: 2 }
];
// After those, the patterns keep getting harder: longer repeats, then two and three missing pieces
function hqHardPattern(n) {
  var tiers = [
    { units: ['ABAC', 'ABBC', 'AABC', 'ABCD'], missing: 2 },
    { units: ['AABBC', 'ABACB', 'ABCDE', 'ABBCC'], missing: 2 },
    { units: ['AABBC', 'ABCDE', 'ABACB'], missing: 3 },
    { units: ['AABBCC', 'ABACAD', 'ABCCBA'], missing: 3 }
  ];
  var tier = tiers[Math.min(tiers.length - 1, Math.floor(n / 4))];
  return { unit: tier.units[Math.floor(Math.random() * tier.units.length)], missing: tier.missing };
}

// ----- The Memory Room: gadget parts for the cards (drawn in a -12..12 box) -----
var HQ_PARTS = {
  gear: '<circle r="6.5" fill="#FFB547" ' + HQ_THIN + '/><circle r="2.4" fill="#FFFFFF" ' + HQ_THIN + '/>' +
    [0, 60, 120, 180, 240, 300].map(function (a) { return '<rect x="-1.8" y="-10.5" width="3.6" height="4.5" rx="1" fill="#FFB547" ' + HQ_THIN + ' transform="rotate(' + a + ')"/>'; }).join(''),
  bolt: '<path d="M3-11l-9 12.5h6.5l-3 9.5 9-12.5h-6.5z" fill="#FFD23F" ' + HQ_THIN + '/>',
  battery: '<rect x="-6" y="-8" width="12" height="18" rx="2.5" fill="#4CC37A" ' + HQ_THIN + '/><rect x="-2.5" y="-11" width="5" height="3" rx="1" fill="#C9D3E3" ' + HQ_THIN + '/><path d="M0-3v6M-3 0h6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>',
  magnet: '<path d="M-9-8v7a9 9 0 0 0 18 0v-7h-6v7a3 3 0 0 1-6 0v-7z" fill="#F0506E" ' + HQ_THIN + '/><path d="M-9-8h6v3.5h-6zM3-8h6v3.5h-6z" fill="#E9EDF5" ' + HQ_THIN + '/>',
  bulb: '<path d="M0-11a7 7 0 0 0-4.5 12.4V4h9V1.4A7 7 0 0 0 0-11z" fill="#FFE14D" ' + HQ_THIN + '/><rect x="-4" y="4" width="8" height="5" rx="1.5" fill="#AEB9CC" ' + HQ_THIN + '/><path d="M-2 0l2-3 2 3" fill="none" stroke="#FF9A3D" stroke-width="1.4"/>',
  spring: '<path d="M-6-10h12M-6-10l12 4-12 4 12 4-12 4 12 4M-6 10h12" fill="none" stroke="#4C8DF0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  screw: '<rect x="-7" y="-11" width="14" height="5" rx="2" fill="#C9D3E3" ' + HQ_THIN + '/><path d="M-3-6h6v12l-3 4-3-4z" fill="#AEB9CC" ' + HQ_THIN + '/><path d="M-3-2l6-2M-3 2l6-2M-3 6l6-2" stroke="#514168" stroke-width="1.2"/>',
  magnifier: '<path d="M2.6 2.6l2.6 2.6" stroke="#514168" stroke-width="3.6"/><path d="M5 5l4.4 4.4" stroke="#514168" stroke-width="6.2" stroke-linecap="round"/><path d="M5 5l4.4 4.4" stroke="#E0A060" stroke-width="3.2" stroke-linecap="round"/>' +
    '<circle cx="-2.6" cy="-2.6" r="7.4" fill="#FFD23F" ' + HQ_THIN + '/><circle cx="-2.6" cy="-2.6" r="5" fill="#CFEBFF" ' + HQ_THIN + '/><path d="M-5.4-3.2q.4-2.4 2.8-2.7" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>',
  tube: '<path d="M-4-11h8v17a4 4 0 0 1-8 0z" fill="#FFFFFF" ' + HQ_THIN + '/><path d="M-4 0h8v6a4 4 0 0 1-8 0z" fill="#9B6BF2"/><path d="M-5.5-11h11" stroke="#514168" stroke-width="2" stroke-linecap="round"/>',
  wrench: '<path d="M5-11a6 6 0 0 0-6 8l-7 7a2.4 2.4 0 0 0 3.4 3.4l7-7a6 6 0 0 0 8-6l-3.5 3-3-1-1-3z" fill="#9AA3B8" ' + HQ_THIN + '/>'
};
var HQ_MEMORY_PAIRS = [3, 4, 6, 8, 10];

// ----- The chalkboard number puzzles in the hallway: what comes next? -----
// Each new star makes the next puzzle a little harder: small steps up, then bigger steps and counting down,
// then doubling and steps that grow (1, 2, 4, 7, ...), then mixed.
function hqRandom(min, max) { return min + Math.floor(Math.random() * (max - min + 1)); }
function hqMakeTeaser(level) {
  var seq = [], i, kind;
  if (level < 3) { var a = hqRandom(1, 5), d = hqRandom(1, 3); for (i = 0; i < 4; i++) seq.push(a + d * i); }
  else if (level < 6) {
    var d2 = hqRandom(2, 5);
    if (Math.random() < 0.5) { var a2 = hqRandom(1, 9); for (i = 0; i < 4; i++) seq.push(a2 + d2 * i); }
    else { var top = hqRandom(4, 6) * d2 + hqRandom(0, 4); for (i = 0; i < 4; i++) seq.push(top - d2 * i); }
  } else if (level < 9) {
    var d3 = [5, 10, 4, 6, 7][hqRandom(0, 4)];
    if (Math.random() < 0.5) { var a3 = hqRandom(2, 20); for (i = 0; i < 4; i++) seq.push(a3 + d3 * i); }
    else { var top3 = d3 * hqRandom(6, 9); for (i = 0; i < 4; i++) seq.push(top3 - d3 * i); }
  } else {
    kind = level < 12 ? hqRandom(0, 1) : hqRandom(0, 3);
    var s = hqRandom(1, 3);
    if (kind === 0) { for (i = 0; i < 5; i++) seq.push(s * Math.pow(2, i)); } // doubling
    else if (kind === 1) { var v = s; for (i = 0; i < 5; i++) { seq.push(v); v += i + 1; } } // steps grow 1, 2, 3, 4
    else if (kind === 2) { var w = s; for (i = 0; i < 5; i++) { seq.push(w); w += 2 * (i + 1); } } // steps grow 2, 4, 6
    else { for (i = 0; i < 5; i++) seq.push(s * Math.pow(3, i)); } // times 3
  }
  var ans = seq.pop();
  var step = Math.abs(ans - seq[seq.length - 1]) || 1;
  var wrong = [ans + 1, ans - 1, ans + step, ans - step, ans + 2].filter(function (n, k, all) { return n > 0 && n !== ans && all.indexOf(n) === k; });
  return { shown: seq, ans: ans, choices: hqShuffle([ans].concat(hqShuffle(wrong).slice(0, 2))) };
}

function hqShapeSvg(name) {
  var sh = HQ_SHAPES[name];
  return '<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="' + sh.color + '" ' + HQ_INK + '>' + sh.svg + '</g></svg>';
}
function hqPartSvg(name) {
  return '<svg viewBox="-13 -13 26 26" aria-hidden="true">' + HQ_PARTS[name] + '</svg>';
}

function hqShuffle(list) {
  var a = list.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}

// ----- Little drawings used in more than one place -----
// A room's icon on a round badge (centre x, y; r is the badge size)
function hqBadge(kind, x, y, r, fill) {
  var s = r / 11;
  var inner;
  if (kind === 'flask') inner = '<path d="M-3-8h6M-2-8v5l-5.5 8.5q-1.5 3 2 3h11q3.5 0 2-3L2-3v-5" fill="#FFFFFF" ' + HQ_THIN + '/><path d="M-6 3.5h12l1 1.6q1 2.4-1.6 2.4H-6.6q-2.6 0-1.6-2.4z" fill="#FF6FA5"/>';
  else if (kind === 'bolt') inner = '<path d="M2.5-9l-7.5 10h5.5l-2.5 8 7.5-10h-5.5z" fill="#FFD23F" ' + HQ_THIN + '/>';
  else if (kind === 'gear') inner = '<g transform="scale(.78)">' + HQ_PARTS.gear + '</g>';
  else inner = hqBrainIcon();
  return '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="' + fill + '" ' + HQ_THIN + '/><g transform="scale(' + s + ')">' + inner + '</g></g>';
}
function hqBrainIcon() {
  return '<path d="M0-7C-3-10-9-8-8.4-3.4-11-1.6-10 4-6.4 4.8-5.6 8-1.8 8.6 0 6.6z" fill="#FF9EC4" ' + HQ_THIN + '/>' +
    '<path d="M0-7C3-10 9-8 8.4-3.4 11-1.6 10 4 6.4 4.8 5.6 8 1.8 8.6 0 6.6z" fill="#FF9EC4" ' + HQ_THIN + '/>' +
    '<path d="M-4.6-2.6q2 1.6 0 4M4.6-2.6q-2 1.6 0 4M0-7v13.6" fill="none" stroke="#514168" stroke-width="1.2" stroke-linecap="round"/>';
}

function hqLamp(x) {
  return '<path d="M' + x + ' 0v22" stroke="#514168" stroke-width="2"/>' +
    '<path d="M' + (x - 14) + ' 34q0-12 14-12t14 12z" fill="#FFE58F" ' + HQ_THIN + '/>' +
    '<ellipse cx="' + x + '" cy="36" rx="5" ry="3" fill="#FFF6C9" ' + HQ_THIN + '/>' +
    '<path d="M' + (x - 26) + ' 70L' + (x - 12) + ' 36h24L' + (x + 26) + ' 70z" fill="#FFF6C9" opacity=".35"/>';
}

function hqFloor(width, color1, color2) {
  var tiles = '';
  for (var i = 0; i < width / 40; i++) tiles += '<rect x="' + (i * 40) + '" y="' + (i % 2 ? 204 : 232) + '" width="40" height="28" fill="' + color2 + '"/>';
  return '<rect x="0" y="204" width="' + width + '" height="56" fill="' + color1 + '"/>' + tiles +
    '<path d="M0 204H' + width + '" stroke="#514168" stroke-width="2.4"/>';
}

function hqWall(width, top, bottom) {
  return '<rect width="' + width + '" height="204" fill="' + top + '"/>' +
    '<rect x="0" y="150" width="' + width + '" height="54" fill="' + bottom + '"/>' +
    '<path d="M0 150H' + width + '" stroke="#514168" stroke-width="1.4" opacity=".25"/>';
}

function hqExitDoor() {
  return '<rect x="8" y="96" width="60" height="108" rx="6" fill="#B9A7E6" ' + HQ_INK + '/>' +
    '<rect x="16" y="106" width="44" height="40" rx="5" fill="#E9E2FA" ' + HQ_THIN + '/>' +
    '<circle cx="58" cy="156" r="4" fill="#FFD23F" ' + HQ_THIN + '/>' +
    '<rect x="14" y="74" width="48" height="16" rx="5" fill="#4CC37A" ' + HQ_THIN + '/>' +
    '<text x="38" y="86" text-anchor="middle" ' + HQ_FONT + ' font-size="11" fill="#FFFFFF">EXIT</text>';
}

function hqCog(cx, cy, r, color, cls) {
  var teeth = '';
  var n = Math.max(6, Math.round(r / 2.2));
  for (var i = 0; i < n; i++) teeth += '<rect x="' + (-r * 0.2) + '" y="' + (-r - 4) + '" width="' + (r * 0.4) + '" height="6" rx="1.2" transform="rotate(' + (360 / n * i) + ')" fill="' + color + '" ' + HQ_THIN + '/>';
  return '<g transform="translate(' + cx + ' ' + cy + ')"><g class="' + (cls || 'hq-cog') + '">' + teeth +
    '<circle r="' + r + '" fill="' + color + '" ' + HQ_THIN + '/><circle r="' + (r * 0.35) + '" fill="#FFFFFF" ' + HQ_THIN + '/></g></g>';
}

// ----- The hallway (1280 wide) -----
function hqHallArt() {
  var W = HQ_HALL_W;
  var doors = HQ_ROOMS.map(function (r) {
    var x = r.x;
    return '<rect x="' + (x - 62) + '" y="60" width="124" height="28" rx="9" fill="#FFFFFF" ' + HQ_INK + '/>' +
      hqBadge(r.icon, x - 45, 74, 10, r.badge) +
      '<text x="' + (x - 30) + '" y="78.5" ' + HQ_FONT + ' font-size="12" fill="#514168">' + r.name + '</text>' +
      '<rect x="' + (x - 40) + '" y="92" width="80" height="112" rx="8" fill="#FFFFFF" opacity=".55"/>' +
      '<rect x="' + (x - 36) + '" y="96" width="72" height="108" rx="7" fill="' + r.door + '" ' + HQ_INK + '/>' +
      '<circle cx="' + x + '" cy="126" r="15" fill="#E9F6FF" ' + HQ_INK + '/>' +
      '<path d="M' + (x - 8) + ' 120q6-6 12 0" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="' + (x + 24) + '" cy="158" r="4.5" fill="#FFD23F" ' + HQ_THIN + '/>' +
      '<rect x="' + (x - 22) + '" y="172" width="44" height="18" rx="4" fill="#FFFFFF" opacity=".35"/>' +
      '<circle class="hq-door-light hq-door-light-' + r.id + '" cx="' + x + '" cy="98" r="0"/>';
  }).join('');
  // the tank between the first two doors
  var tx = 325;
  var tank = '<rect x="' + (tx - 27) + '" y="88" width="54" height="16" rx="5" fill="#AEB9CC" ' + HQ_INK + '/>' +
    '<rect x="' + (tx - 23) + '" y="104" width="46" height="84" rx="12" fill="#DDF7EA" ' + HQ_INK + '/>' +
    '<rect class="hq-tank-water" x="' + (tx - 19) + '" y="122" width="38" height="62" rx="9" fill="#7FE0AE"/>' +
    '<g class="hq-bubbles" fill="#FFFFFF" opacity=".85"><circle cx="' + (tx - 9) + '" cy="172" r="3.5"/><circle cx="' + (tx + 5) + '" cy="162" r="2.5"/><circle cx="' + (tx - 1) + '" cy="178" r="2"/><circle cx="' + (tx + 11) + '" cy="174" r="3"/></g>' +
    '<path d="M' + (tx - 12) + ' 116q-3 18 0 40" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
    '<rect x="' + (tx - 33) + '" y="186" width="66" height="18" rx="5" fill="#AEB9CC" ' + HQ_INK + '/>' +
    '<circle cx="' + (tx - 18) + '" cy="195" r="3" fill="#4CC37A"/><circle cx="' + (tx - 8) + '" cy="195" r="3" fill="#FFD23F"/>';
  // the chalkboard puzzle between the second and third doors, with a gear clock above
  var board = '<rect x="560" y="88" width="110" height="68" rx="6" fill="#3E6B58" ' + HQ_INK + '/>' +
    '<rect x="566" y="94" width="98" height="56" rx="3" fill="none" stroke="#FFFFFF" stroke-width="1" opacity=".18"/>' +
    '<rect x="572" y="156" width="86" height="6" rx="2" fill="#B9845A" ' + HQ_THIN + '/>' +
    '<rect x="600" y="152" width="12" height="4" rx="1" fill="#FFFFFF"/><rect x="618" y="152" width="9" height="4" rx="1" fill="#FFB3C7"/>' +
    hqCog(598, 44, 13, '#FFB547') + hqCog(626, 58, 9, '#8FD0FF', 'hq-cog hq-cog-back');
  // the Invention Shelf between the third and fourth doors
  var shelf = '<rect x="848" y="58" width="124" height="22" rx="7" fill="#514168"/>' +
    '<text x="910" y="73.5" text-anchor="middle" ' + HQ_FONT + ' font-size="12" fill="#FFE58F">Invention Shelf</text>' +
    '<rect x="838" y="122" width="144" height="7" rx="2" fill="#B9845A" ' + HQ_THIN + '/>' +
    '<rect x="838" y="172" width="144" height="7" rx="2" fill="#B9845A" ' + HQ_THIN + '/>' +
    '<path d="M848 129l8 10M972 129l-8 10M848 179l8 10M972 179l-8 10" stroke="#B9845A" stroke-width="3" stroke-linecap="round"/>';
  // the giant brain jar at the end
  var jar = '<rect x="1188" y="82" width="56" height="12" rx="4" fill="#AEB9CC" ' + HQ_INK + '/>' +
    '<rect x="1190" y="94" width="52" height="82" rx="14" fill="#E4F4FF" opacity=".9" ' + HQ_INK + '/>' +
    '<path d="M1198 104q-3 26 0 54" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M1182 204l6-28h56l6 28z" fill="#9B6BF2" ' + HQ_INK + '/>' +
    '<rect x="1200" y="186" width="32" height="8" rx="3" fill="#FFE58F" ' + HQ_THIN + '/>' +
    '<path d="M1216 82V20" stroke="#AEB9CC" stroke-width="6"/><path d="M1216 82V20" stroke="#514168" stroke-width="1.4" opacity=".5"/>';
  // a poster near the end
  var poster = '<g><rect x="1128" y="36" width="48" height="68" rx="5" fill="#FFFFFF" ' + HQ_INK + '/>' +
    '<text x="1152" y="56" text-anchor="middle" ' + HQ_FONT + ' font-size="11" fill="#F0506E">Think!</text>' +
    '<text x="1152" y="74" text-anchor="middle" ' + HQ_FONT + ' font-size="11" fill="#4C8DF0">Try!</text>' +
    '<text x="1152" y="92" text-anchor="middle" ' + HQ_FONT + ' font-size="11" fill="#4CC37A">Fix!</text></g>';
  // the light switch and a plant at the start
  var start = '<rect x="50" y="112" width="20" height="30" rx="4" fill="#FFFFFF" ' + HQ_INK + '/>' +
    '<path d="M233 204l5-26h24l5 26z" fill="#FF9A3D" ' + HQ_INK + '/>' +
    '<path d="M250 178q-16-22-6-38M250 178q4-28 22-32M250 178q-4-16-24-16" fill="none" stroke="#4CC37A" stroke-width="5" stroke-linecap="round"/>';
  // the capsule tube along the ceiling (a capsule zooms through it)
  var tube = '<rect x="0" y="18" width="' + W + '" height="9" rx="4.5" fill="#E9F6FF" opacity=".9" ' + HQ_THIN + '/>' +
    '<g class="hq-capsule"><rect x="-30" y="19.5" width="24" height="6" rx="3" fill="#FF9EC4" ' + HQ_THIN + '/></g>' +
    '<g class="hq-capsule hq-capsule-2"><rect x="-30" y="19.5" width="18" height="6" rx="3" fill="#FFD23F" ' + HQ_THIN + '/></g>';
  return hqWall(W, '#EFE7FB', '#E3D8F7') +
    // ceiling pipe
    '<rect x="0" y="4" width="' + W + '" height="10" fill="#C9D3E3" ' + HQ_THIN + '/>' +
    [40, 200, 380, 560, 740, 920, 1100, 1260].map(function (x) { return '<rect x="' + (x - 6) + '" y="1" width="12" height="16" rx="3" fill="#AEB9CC" ' + HQ_THIN + '/>'; }).join('') +
    tube + hqLamp(95) + hqLamp(1030) +
    // the big sign
    '<rect x="252" y="30" width="146" height="28" rx="10" fill="#514168"/>' +
    '<text x="325" y="49" text-anchor="middle" ' + HQ_FONT + ' font-size="15" fill="#FFE58F">Hoot\'s Big Lab</text>' +
    start + doors + tank + board + shelf + poster + jar +
    hqFloor(W, '#E6F7EF', '#D2F0E2');
}


// The robot in the hallway (a tap makes it dance, and it periodically cleans footprints off the floor)
var HQ_ROBOT_SVG = '<svg viewBox="0 0 60 80" aria-hidden="true">' +
  '<g class="hq-robot-puffs" fill="#FFFFFF" opacity="0">' +
  '<circle cx="6" cy="70" r="3.5"/><circle cx="54" cy="70" r="3.5"/><circle cx="10" cy="63" r="2.2"/><circle cx="50" cy="63" r="2.2"/></g>' +
  '<path d="M30 6v10" stroke="#514168" stroke-width="2.4"/><circle class="hq-robot-light" cx="30" cy="6" r="4" fill="#F0506E" ' + HQ_THIN + '/>' +
  '<rect x="10" y="16" width="40" height="28" rx="9" fill="#C9D3E3" ' + HQ_INK + '/>' +
  '<circle cx="22" cy="30" r="5" fill="#FFFFFF" ' + HQ_THIN + '/><circle cx="38" cy="30" r="5" fill="#FFFFFF" ' + HQ_THIN + '/>' +
  '<circle class="hq-robot-eye" cx="22" cy="30" r="2.2" fill="#514168"/><circle class="hq-robot-eye" cx="38" cy="30" r="2.2" fill="#514168"/>' +
  '<path d="M24 38q6 3 12 0" fill="none" stroke="#514168" stroke-width="1.8" stroke-linecap="round"/>' +
  '<path class="hq-robot-arm" d="M14 50l-8 10" stroke="#514168" stroke-width="3" stroke-linecap="round"/>' +
  '<path class="hq-robot-arm hq-robot-arm-r" d="M46 50l8 10" stroke="#514168" stroke-width="3" stroke-linecap="round"/>' +
  '<rect x="14" y="46" width="32" height="22" rx="6" fill="#8FD0FF" ' + HQ_INK + '/>' +
  '<circle class="hq-robot-chest" cx="30" cy="57" r="4" fill="#FFD23F" ' + HQ_THIN + '/>' +
  '<rect x="12" y="68" width="36" height="8" rx="4" fill="#514168"/>' +
  '<g class="hq-robot-brush">' +
  '<rect x="8" y="74" width="44" height="5" rx="2.5" fill="#7CF2E1" ' + HQ_THIN + '/>' +
  '<path d="M14 75v3M22 75v3M30 75v3M38 75v3M46 75v3" stroke="#514168" stroke-width="1.2" stroke-linecap="round"/></g>' +
  '<g class="hq-robot-sparkles" fill="#FFE14D" opacity="0">' +
  '<path d="M4 54l1.4 3L8 58l-2.6 1L4 62l-1.4-3L0 58l2.6-1z"/>' +
  '<path d="M56 48l1.2 2.4 2.4.8-2.4.8-1.2 2.4-1.2-2.4-2.4-.8 2.4-.8z"/></g></svg>';

// Footprints and periodic cleaner robot timings for Hoot's hallway
var HQ_PRINT_MAX = 36; // keep the trail messy without slowing the page down
var HQ_PRINT_GAP = 30; // drawing units between steps
var HQ_BOT_DOCK_X = 1114; // centered in the open wall space between Memory Room door (1100) and giant brain jar (1182)
var HQ_BOT_DOCK_Y = 132;
var HQ_BOT_FLOOR_Y = 170;
var HQ_BOT_W = 54;
var HQ_BOT_H = 72;
var HQ_BOT_CLEAN_WAIT_MS = 45000; // wait ~45s after dirt builds so kids see gradual tracks before cleaning
var HQ_BOT_DIRTY_LIMIT = 16; // also wake up early once the floor gets noticeably messy
var HQ_BOT_SPEED = 4.2; // drawing units per 30ms tick
var HQ_BOT_SHORT_LINES = ['Clean time!', 'Sweep, sweep!', 'Scrub time!', 'Shine time!'];
var HQ_CLEAN_LINES = [
  'Beep boop! Dusty footprints detected. Clean time!',
  'Whirrr! Time to sweep the lab floor!',
  'Bzzzt! Leaving the hallway shiny and clean!'
];
var HQ_PRINT_SVG = '<svg viewBox="0 0 18 12" aria-hidden="true">' +
  '<ellipse cx="7.5" cy="6.5" rx="4.2" ry="3.2"/>' +
  '<circle cx="13.5" cy="3.2" r="1.5"/>' +
  '<circle cx="15" cy="6.6" r="1.5"/>' +
  '<circle cx="12.8" cy="9.6" r="1.4"/>' +
  '<circle cx="3.2" cy="3" r="0.9" opacity=".55"/>' +
  '<circle cx="2.6" cy="9.2" r="0.8" opacity=".45"/></svg>';

// The giant brain in the jar: it glows brighter as you solve things
var HQ_BRAIN_SVG = '<svg viewBox="0 0 60 52" aria-hidden="true">' +
  '<g class="hq-sparks" stroke="#FFD23F" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l5 5M54 6l-5 5M30 0v6M2 30h6M58 30h-6"/></g>' +
  '<g class="hq-brain-shape"><path d="M30 10C24 4 12 7 13 16 7 18 6 28 12 31 11 38 19 42 25 40 27 44 30 44 30 44z" fill="#FF9EC4" ' + HQ_INK + '/>' +
  '<path d="M30 10C36 4 48 7 47 16 53 18 54 28 48 31 49 38 41 42 35 40 33 44 30 44 30 44z" fill="#FF9EC4" ' + HQ_INK + '/>' +
  '<path d="M20 18q5 3 1 8M16 28q6 0 8 5M40 18q-5 3-1 8M44 28q-6 0-8 5M30 10v34" fill="none" stroke="#514168" stroke-width="1.6" stroke-linecap="round"/></g>' +
  '<path d="M30 44v8" stroke="#AEB9CC" stroke-width="3"/></svg>';

// The medal you win in the Memory Room
var HQ_MEDAL_SVG = '<svg viewBox="0 0 40 50" aria-hidden="true"><path d="M12 2l6 18h-8L4 2zM28 2l-6 18h8l6-18z" fill="#4C8DF0" ' + HQ_THIN + '/>' +
  '<circle cx="20" cy="32" r="14" fill="#FFD23F" ' + HQ_INK + '/><circle cx="20" cy="32" r="10" fill="#FFE58F" ' + HQ_THIN + '/>' +
  '<g transform="translate(20 32) scale(.7)">' + hqBrainIcon() + '</g></svg>';

// ----- The Potion Room -----
function hqPotionArt() {
  var jars = '';
  [[112, '#F0506E', 30], [134, '#FFD23F', 24], [156, '#4C8DF0', 34], [180, '#4CC37A', 26]].forEach(function (b) {
    jars += '<rect x="' + (b[0] - 8) + '" y="' + (80 - b[2]) + '" width="16" height="' + b[2] + '" rx="4" fill="#FFFFFF" opacity=".85" ' + HQ_THIN + '/>' +
      '<rect x="' + (b[0] - 6) + '" y="' + (80 - b[2] * 0.6) + '" width="12" height="' + (b[2] * 0.6 - 2) + '" rx="3" fill="' + b[1] + '"/>' +
      '<rect x="' + (b[0] - 9) + '" y="' + (76 - b[2]) + '" width="18" height="5" rx="2" fill="#B9845A" ' + HQ_THIN + '/>';
  });
  // the colour wheel poster (a hint!)
  var wheel = '';
  var wheelColors = ['#F0506E', '#FF9A3D', '#FFD23F', '#4CC37A', '#4C8DF0', '#9B6BF2'];
  for (var i = 0; i < 6; i++) {
    var a1 = (i * 60 - 90) * Math.PI / 180, a2 = ((i + 1) * 60 - 90) * Math.PI / 180;
    wheel += '<path d="M404 48L' + (404 + 24 * Math.cos(a1)).toFixed(1) + ' ' + (48 + 24 * Math.sin(a1)).toFixed(1) + 'A24 24 0 0 1 ' + (404 + 24 * Math.cos(a2)).toFixed(1) + ' ' + (48 + 24 * Math.sin(a2)).toFixed(1) + 'z" fill="' + wheelColors[i] + '" stroke="#514168" stroke-width="1.2"/>';
  }
  return hqWall(640, '#FDEAF3', '#F8D8E7') +
    // left shelf with jars
    '<rect x="96" y="80" width="104" height="6" rx="2" fill="#B9845A" ' + HQ_THIN + '/>' + jars +
    hqLamp(236) +
    // colour wheel poster
    '<rect x="370" y="12" width="68" height="74" rx="5" fill="#FFFFFF" ' + HQ_INK + '/>' + wheel +
    '<circle cx="404" cy="48" r="6" fill="#FFFFFF" stroke="#514168" stroke-width="1.2"/>' +
    '<text x="404" y="82" text-anchor="middle" ' + HQ_FONT + ' font-size="8.5" fill="#514168">Colour wheel</text>' +
    // the rack shelf for finished potions
    '<rect x="504" y="104" width="124" height="7" rx="2" fill="#B9845A" ' + HQ_THIN + '/>' +
    hqExitDoor() +
    // the long table and the hot plate
    '<rect x="100" y="168" width="470" height="14" rx="5" fill="#E8B07A" ' + HQ_INK + '/>' +
    '<rect x="118" y="182" width="10" height="22" fill="#B9845A" ' + HQ_THIN + '/><rect x="542" y="182" width="10" height="22" fill="#B9845A" ' + HQ_THIN + '/>' +
    '<rect x="280" y="156" width="80" height="12" rx="4" fill="#C9D3E3" ' + HQ_INK + '/>' +
    '<ellipse class="hq-plate" cx="320" cy="156" rx="30" ry="3.5" fill="#8A8FA8"/>' +
    hqFloor(640, '#FFF4E2', '#FBE6CB');
}

function hqFlaskSvg() {
  return '<svg viewBox="0 0 80 110" aria-hidden="true">' +
    '<defs><clipPath id="hq-flask-clip"><path d="M30 10h20v30l24 50q4 12-10 12H16Q2 102 6 90l24-50z"/></clipPath></defs>' +
    '<g clip-path="url(#hq-flask-clip)"><rect class="hq-liquid" x="0" y="110" width="80" height="110" fill="#FFFFFF"/>' +
    '<g class="hq-boil" fill="#FFFFFF" opacity=".8"><circle cx="28" cy="94" r="3"/><circle cx="44" cy="98" r="2.4"/><circle cx="54" cy="92" r="3.4"/><circle cx="36" cy="88" r="2"/></g>' +
    '<g class="hq-foam" fill="#FFFFFF"><circle cx="24" cy="60" r="6"/><circle cx="40" cy="54" r="8"/><circle cx="56" cy="60" r="6"/></g></g>' +
    '<path d="M30 10h20v30l24 50q4 12-10 12H16Q2 102 6 90l24-50z" fill="none" ' + HQ_INK + '/>' +
    '<path d="M26 10h28" stroke="#514168" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M36 52h8M34 66h12M30 80h20" stroke="#514168" stroke-width="1.2" opacity=".35"/>' +
    '<path d="M22 84q-2 6 2 10" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity=".8"/></svg>';
}

function hqBottleSvg(color) {
  return '<svg viewBox="0 0 40 60" aria-hidden="true"><path d="M14 4h12v12l8 12v24q0 5-5 5H11q-5 0-5-5V28l8-12z" fill="' + HQ_PAINT[color] + '" ' + HQ_INK + '/>' +
    '<rect x="12" y="2" width="16" height="7" rx="2" fill="#B9845A" ' + HQ_THIN + '/>' +
    '<rect x="10" y="34" width="20" height="12" rx="3" fill="#FFFFFF" opacity=".85" ' + HQ_THIN + '/>' +
    '<circle cx="20" cy="40" r="3.2" fill="' + HQ_PAINT[color] + '" ' + HQ_THIN + '/></svg>';
}

var HQ_KNOB_SVG = '<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12" fill="#F0506E" ' + HQ_INK + '/><path class="hq-knob-mark" d="M15 15V6" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>';
var HQ_STIR_SVG = '<svg viewBox="0 0 30 70" aria-hidden="true"><path class="hq-rod" d="M15 2v50" stroke="#C9E8FF" stroke-width="5" stroke-linecap="round"/><path class="hq-rod" d="M15 2v50" stroke="#514168" stroke-width="1.2" opacity=".6"/>' +
  '<path d="M4 34h22v28q0 6-6 6H10q-6 0-6-6z" fill="#FFFFFF" opacity=".8" ' + HQ_INK + '/></svg>';
var HQ_DRAIN_SVG = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 16h28l-3 20H9z" fill="#C9D3E3" ' + HQ_INK + '/><path d="M10 6q10-6 20 0" fill="none" ' + HQ_INK + '/>' +
  '<path d="M14 24q6 6 12 0" fill="none" stroke="#4C8DF0" stroke-width="2.4" stroke-linecap="round"/></svg>';
var HQ_FLAME_SVG = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2c4 5 6 8 6 11a6 6 0 0 1-12 0c0-2 1-4 3-5 0 2 1 3 2 3 0-3 0-6 1-9z" fill="#FF9A3D" ' + HQ_THIN + '/></svg>';
var HQ_SPOON_SVG = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 18L13 6" stroke="#514168" stroke-width="2.6" stroke-linecap="round"/><path d="M4 18L13 6" stroke="#C9E8FF" stroke-width="1.2" stroke-linecap="round"/><circle cx="14" cy="5" r="3.5" fill="#C9E8FF" ' + HQ_THIN + '/></svg>';

// ----- The Wire Room -----
function hqWiresArt() {
  var tools = '<rect x="428" y="16" width="200" height="72" rx="8" fill="#F2E3C9" ' + HQ_INK + '/>';
  for (var r = 0; r < 4; r++) for (var c = 0; c < 12; c++) tools += '<circle cx="' + (440 + c * 16) + '" cy="' + (28 + r * 16) + '" r="1.6" fill="#C9AE86"/>';
  tools += '<path d="M450 30l26 40" stroke="#9AA3B8" stroke-width="6" stroke-linecap="round"/><circle cx="450" cy="30" r="7" fill="none" stroke="#9AA3B8" stroke-width="4"/>' +
    '<path d="M500 26v34" stroke="#F0506E" stroke-width="8" stroke-linecap="round"/><path d="M500 60v18" stroke="#9AA3B8" stroke-width="3"/>' +
    '<path d="M532 28l10 46M552 28l-10 46" stroke="#4C8DF0" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M576 26h30v14h-30z" fill="#FFD23F" ' + HQ_THIN + '/><path d="M591 40v34" stroke="#514168" stroke-width="4" stroke-linecap="round"/>';
  return hqWall(640, '#E6F3FF', '#D5E8F8') +
    // the wiring board on the wall
    '<rect x="136" y="26" width="270" height="170" rx="14" fill="#5A6E8C" ' + HQ_INK + '/>' +
    '<rect x="146" y="36" width="250" height="150" rx="10" fill="#6E84A6"/>' +
    '<g stroke="#8CA2C4" stroke-width="1.4" opacity=".7">' +
    [60, 90, 120, 150].map(function (y) { return '<path d="M156 ' + y + 'H386"/>'; }).join('') + '</g>' +
    [[150, 40], [392, 40], [150, 182], [392, 182]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#C9D3E3" ' + HQ_THIN + '/>'; }).join('') +
    tools +
    hqExitDoor() +
    // the workbench for the gadget, and a toolbox
    '<rect x="430" y="170" width="200" height="12" rx="4" fill="#E8B07A" ' + HQ_INK + '/>' +
    '<rect x="446" y="182" width="10" height="22" fill="#B9845A" ' + HQ_THIN + '/><rect x="604" y="182" width="10" height="22" fill="#B9845A" ' + HQ_THIN + '/>' +
    '<rect x="476" y="190" width="70" height="26" rx="4" fill="#F0506E" ' + HQ_INK + '/><path d="M498 190v-6h26v6" fill="none" ' + HQ_INK + '/><rect x="506" y="198" width="10" height="5" rx="1" fill="#FFD23F"/>' +
    hqFloor(640, '#EEF4FA', '#DCE7F2');
}

// The gadgets for the Wire Room: grey until the power is on
function hqGadgetSvg(kind) {
  if (kind === 'lamp') {
    return '<svg viewBox="0 0 100 120" aria-hidden="true"><path class="hq-glow" d="M50 40L14 104h72z" fill="#FFF3A6" opacity="0"/>' +
      '<path d="M30 18h40l12 30H18z" class="hq-g-part" fill="#9AA3B8" ' + HQ_INK + '/><rect x="46" y="48" width="8" height="52" fill="#9AA3B8" ' + HQ_INK + '/>' +
      '<ellipse cx="50" cy="104" rx="26" ry="8" fill="#9AA3B8" ' + HQ_INK + '/><circle class="hq-bulb" cx="50" cy="50" r="7" fill="#C9CCD6" ' + HQ_THIN + '/></svg>';
  }
  if (kind === 'fan') {
    return '<svg viewBox="0 0 100 120" aria-hidden="true"><circle cx="50" cy="46" r="38" fill="#E9F6FF" ' + HQ_INK + '/>' +
      '<g class="hq-blades"><path d="M50 46q-6-28 10-30 8 14-10 30zM50 46q28-6 30 10-14 8-30-10zM50 46q6 28-10 30-8-14 10-30zM50 46q-28 6-30-10 14-8 30 10z" class="hq-g-part" fill="#9AA3B8" ' + HQ_THIN + '/></g>' +
      '<circle cx="50" cy="46" r="6" fill="#514168"/><rect x="45" y="84" width="10" height="20" fill="#9AA3B8" ' + HQ_INK + '/>' +
      '<rect x="26" y="102" width="48" height="12" rx="5" fill="#9AA3B8" ' + HQ_INK + '/><circle class="hq-bulb" cx="62" cy="108" r="3" fill="#C9CCD6"/></svg>';
  }
  if (kind === 'radio') {
    return '<svg viewBox="0 0 100 120" aria-hidden="true"><g class="hq-notes" fill="#9B6BF2" opacity="0"><path d="M18 24v-14l8-2v12" stroke="#514168" stroke-width="1.4" fill="none"/><circle cx="16" cy="25" r="3"/><circle cx="24" cy="21" r="3"/><path d="M78 20V8" stroke="#514168" stroke-width="1.4"/><circle cx="76" cy="21" r="3"/></g>' +
      '<path d="M66 44L82 14" stroke="#514168" stroke-width="2.4" stroke-linecap="round"/><circle cx="82" cy="14" r="3" fill="#F0506E"/>' +
      '<rect x="12" y="44" width="76" height="58" rx="10" class="hq-g-part" fill="#9AA3B8" ' + HQ_INK + '/>' +
      '<circle cx="36" cy="73" r="16" fill="#E9EDF5" ' + HQ_INK + '/><g stroke="#514168" stroke-width="1.4" opacity=".5"><path d="M26 67h20M24 73h24M26 79h20"/></g>' +
      '<rect x="58" y="56" width="22" height="12" rx="3" class="hq-bulb" fill="#C9CCD6" ' + HQ_THIN + '/>' +
      '<circle cx="64" cy="86" r="5" fill="#FFD23F" ' + HQ_THIN + '/><circle cx="76" cy="86" r="5" fill="#FFD23F" ' + HQ_THIN + '/>' +
      '<rect x="20" y="102" width="12" height="8" rx="2" fill="#514168"/><rect x="68" y="102" width="12" height="8" rx="2" fill="#514168"/></svg>';
  }
  return '<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M50 8v14" stroke="#514168" stroke-width="3"/><circle class="hq-bulb" cx="50" cy="8" r="6" fill="#C9CCD6" ' + HQ_THIN + '/>' +
    '<rect x="20" y="22" width="60" height="42" rx="12" class="hq-g-part" fill="#9AA3B8" ' + HQ_INK + '/>' +
    '<circle class="hq-eye" cx="38" cy="43" r="7" fill="#5B6275" ' + HQ_THIN + '/><circle class="hq-eye" cx="62" cy="43" r="7" fill="#5B6275" ' + HQ_THIN + '/>' +
    '<rect x="26" y="68" width="48" height="34" rx="8" class="hq-g-part" fill="#9AA3B8" ' + HQ_INK + '/>' +
    '<rect x="40" y="78" width="20" height="10" rx="3" class="hq-bulb" fill="#C9CCD6" ' + HQ_THIN + '/>' +
    '<rect x="22" y="104" width="56" height="10" rx="5" fill="#514168"/></svg>';
}

function hqSwitchSvg(total, done, on) {
  var lights = '';
  for (var i = 0; i < total; i++) lights += '<circle cx="' + (20 - (total - 1) * 3.5 + i * 7) + '" cy="10" r="2.6" fill="' + (i < done ? '#7CF2B0' : '#5B6275') + '" stroke="#514168" stroke-width="1"/>';
  return '<svg viewBox="0 0 40 60" aria-hidden="true"><rect x="2" y="2" width="36" height="56" rx="6" fill="#C9D3E3" ' + HQ_INK + '/>' + lights +
    '<rect x="12" y="20" width="16" height="32" rx="4" fill="#514168"/>' +
    '<rect class="hq-switch-handle" x="14" y="' + (on ? 22 : 36) + '" width="12" height="14" rx="3" fill="' + (on ? '#4CC37A' : '#F0506E') + '" ' + HQ_THIN + '/></svg>';
}

// ----- The Machine Room -----
function hqMachineArt() {
  return hqWall(640, '#FFF6DA', '#FBEBC0') +
    // pipes and a steam valve over the machine
    '<path d="M520 0v26" stroke="#AEB9CC" stroke-width="10"/><path d="M520 0v26" stroke="#514168" stroke-width="1.4" opacity=".4"/>' +
    '<g class="hq-steam-puffs" fill="#FFFFFF" opacity=".9"><circle cx="540" cy="14" r="5"/><circle cx="550" cy="8" r="4"/></g>' +
    hqExitDoor() +
    // cogs on the wall
    hqCog(612, 150, 12, '#FFB547') + hqCog(618, 182, 8, '#8FD0FF', 'hq-cog hq-cog-back') +
    // the toy machine
    '<rect x="452" y="52" width="140" height="130" rx="14" fill="#FF9EC4" ' + HQ_INK + '/>' +
    '<path d="M470 52l14-26h72l14 26z" fill="#FFD95C" ' + HQ_INK + '/>' +
    '<rect x="476" y="70" width="92" height="40" rx="8" fill="#E9F6FF" ' + HQ_INK + '/>' +
    '<g class="hq-screen-cogs">' + hqCog(504, 90, 9, '#FFB547') + hqCog(530, 90, 7, '#4CC37A', 'hq-cog hq-cog-back') + '</g>' +
    '<circle class="hq-mlight" cx="486" cy="128" r="6" fill="#4CC37A" ' + HQ_THIN + '/><circle class="hq-mlight" cx="506" cy="128" r="6" fill="#FFD23F" ' + HQ_THIN + '/><circle class="hq-mlight" cx="526" cy="128" r="6" fill="#F0506E" ' + HQ_THIN + '/>' +
    // the pressure gauge
    '<circle cx="566" cy="130" r="13" fill="#FFFFFF" ' + HQ_INK + '/><path d="M556 134a10 10 0 0 1 20 0" fill="none" stroke="#F0506E" stroke-width="2" opacity=".6"/>' +
    '<g transform="translate(566 130)"><path class="hq-needle" d="M0 0L0-9" stroke="#514168" stroke-width="2.4" stroke-linecap="round"/></g>' +
    '<rect x="496" y="150" width="56" height="20" rx="5" fill="#514168"/>' +
    // the conveyor belt into the machine
    '<rect x="100" y="96" width="354" height="16" rx="8" fill="#8A8FA8" ' + HQ_INK + '/>' +
    '<g class="hq-rollers">' + [118, 158, 198, 238, 278, 318, 358, 398, 438].map(function (x) { return '<circle cx="' + x + '" cy="104" r="4" fill="#C9D3E3" ' + HQ_THIN + '/>'; }).join('') + '</g>' +
    '<rect x="118" y="112" width="8" height="92" fill="#8A8FA8" ' + HQ_THIN + '/><rect x="430" y="112" width="8" height="92" fill="#8A8FA8" ' + HQ_THIN + '/>' +
    // the toy box under the chute
    '<path d="M552 182v6h-56v-6" fill="none" stroke="#514168" stroke-width="2"/>' +
    hqFloor(640, '#FFF0C7', '#FBE3A6');
}
var HQ_LEVER_SVG = '<svg viewBox="0 0 30 80" aria-hidden="true"><rect x="6" y="52" width="18" height="24" rx="4" fill="#8A8FA8" ' + HQ_INK + '/>' +
  '<g class="hq-lever-arm"><path d="M15 60V14" stroke="#514168" stroke-width="5" stroke-linecap="round"/><circle cx="15" cy="12" r="8" fill="#F0506E" ' + HQ_INK + '/></g></svg>';
var HQ_TOYBOX_SVG = '<svg viewBox="0 0 80 40" aria-hidden="true"><path d="M4 4h72l-6 34H10z" fill="#B9845A" ' + HQ_INK + '/><path d="M14 14h52" stroke="#514168" stroke-width="1.4" opacity=".4"/><text x="40" y="29" text-anchor="middle" ' + HQ_FONT + ' font-size="10" fill="#FFF0C7">TOYS</text></svg>';

// ----- The Memory Room -----
function hqMemoryArt() {
  return hqWall(640, '#EAE6FF', '#DCD5FA') +
    hqExitDoor() +
    // the card wall
    '<rect x="150" y="18" width="350" height="180" rx="14" fill="#514168"/>' +
    '<rect x="156" y="24" width="338" height="168" rx="10" fill="#6A5A86"/>' +
    // the brain-o-meter tube
    '<rect x="516" y="28" width="22" height="164" rx="11" fill="#FFFFFF" ' + HQ_INK + '/>' +
    '<circle cx="527" cy="186" r="14" fill="#FF9EC4" ' + HQ_INK + '/>' +
    // a poster and a little bookshelf
    '<rect x="552" y="30" width="72" height="70" rx="5" fill="#FFFFFF" ' + HQ_INK + '/>' +
    '<g transform="translate(588 56) scale(1.5)">' + hqBrainIcon() + '</g>' +
    '<text x="588" y="92" text-anchor="middle" ' + HQ_FONT + ' font-size="10" fill="#514168">Remember!</text>' +
    '<rect x="556" y="124" width="70" height="80" rx="4" fill="#B9845A" ' + HQ_INK + '/>' +
    '<rect x="562" y="130" width="58" height="30" fill="#8C5E3C"/><rect x="562" y="166" width="58" height="32" fill="#8C5E3C"/>' +
    [['#F0506E', 566, 22], ['#4C8DF0', 576, 26], ['#FFD23F', 586, 20], ['#4CC37A', 598, 24], ['#9B6BF2', 608, 26]].map(function (b) { return '<rect x="' + b[1] + '" y="' + (160 - b[2]) + '" width="8" height="' + b[2] + '" fill="' + b[0] + '" ' + HQ_THIN + '/>'; }).join('') +
    [['#FF9A3D', 566, 24], ['#9ED6FF', 576, 28], ['#FF9EC4', 588, 22]].map(function (b) { return '<rect x="' + b[1] + '" y="' + (198 - b[2]) + '" width="10" height="' + b[2] + '" fill="' + b[0] + '" ' + HQ_THIN + '/>'; }).join('') +
    hqFloor(640, '#F1EEFF', '#E2DCFA');
}
var HQ_CARD_BACK = '<svg viewBox="-13 -13 26 26" aria-hidden="true"><g opacity=".9" transform="scale(.9)">' + hqBrainIcon() + '</g></svg>';

// ----- The game -----
function startLabHQ(panel, opts) {
  opts = opts || {};
  var avatar = opts.avatar || 'owl';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var room = 'hall';
  var worldW = HQ_HALL_W;
  var heroX = 150;
  var facing = 1;
  var walkDir = 0, walkTimer = null, sayTimer = null, laterTimers = [];
  var stopped = false;
  var shelf = []; // everything you made: { html, label }
  var stars = 0; // chalkboard puzzles solved
  var lightsOff = false;
  var doneRooms = {}; // rooms where you finished something (their door light turns green)

  // room states
  var potion = { recipe: 0, poured: [], stage: 'pour', made: [] };
  var wires = { gadget: 0, colors: [], sockets: [], done: [], picked: -1, peek: false, flash: -1, ready: false, on: false };
  var machine = { round: 0, full: [], shown: 0, missing: 1, filled: [], choices: [], ready: false, busy: false, toys: [] };
  var memory = { round: 0, deck: [], open: [], matched: [], lock: false, cols: 3, rows: 2 };
  var teaser = hqMakeTeaser(0);

  // hallway footprints and cleaner robot state (kept across room visits)
  var prints = []; // { x, el }
  var lastPrintX = heroX;
  var footSide = 1;
  var dirtySince = 0;
  var lastCleanAt = Date.now();
  var botState = 'idle'; // 'idle' | 'to-floor' | 'sweep' | 'return-x' | 'to-dock'
  var botX = HQ_BOT_DOCK_X;
  var botY = HQ_BOT_DOCK_Y;
  var botTargets = [];
  var botTimer = null;
  var botCheckTimer = null;
  var botSayTimer = null;
  var botCleanCount = 0;
  var lastScrubAt = 0;

  panel.innerHTML =
    '<div class="hq">' +
    '<div class="hq-play">' +
    '<div class="hq-view">' + // the stage plus Hoot's words (on phones the words sit under the stage)
    '<div class="hq-stage" role="group" aria-label="Hoot\'s Big Lab">' +
    '<div class="hq-world">' +
    '<svg class="hq-art" preserveAspectRatio="none" aria-hidden="true"></svg>' +
    '<div class="hq-prints" aria-hidden="true"></div>' +
    '<svg class="hq-wires" preserveAspectRatio="none" aria-hidden="true"></svg>' +
    '<div class="hq-dark" aria-hidden="true"></div>' +
    '<div class="hq-layer"></div>' +
    '<div class="hq-bot-host">' +
    '<button type="button" class="hq-thing hq-tap hq-robot" data-hq-tap="robot" aria-label="Lab cleaner robot">' +
    '<span class="hq-bot-say" hidden></span>' + HQ_ROBOT_SVG + '</button>' +
    '</div>' +
    '<div class="hq-hero">' + avatarImage(avatar, 'hq-hero-img') +
    '<button type="button" class="hq-hint" hidden><span aria-hidden="true">&#9650;</span><span class="hq-hint-word"></span></button></div>' +
    '</div>' +
    '</div>' +
    '<p class="hq-bubble" aria-live="polite"></p>' +
    '</div>' +
    '<div class="hq-pad" role="group" aria-label="Walk">' +
    '<button type="button" class="hq-padbtn" data-hq-walk="-1" aria-label="Walk left">' + PAD_ARROW + '<span>Left</span></button>' +
    '<button type="button" class="hq-padbtn hq-padbtn-go" data-hq-go aria-label="Go in or out">' + PAD_ARROW + '<span>Go</span></button>' +
    '<button type="button" class="hq-padbtn" data-hq-walk="1" aria-label="Walk right">' + PAD_ARROW + '<span>Right</span></button>' +
    '</div></div>' +
    '<p class="hq-help"></p>' + // what to do in this room, written under the picture
    '</div>';

  var stage = panel.querySelector('.hq-stage');
  var view = panel.querySelector('.hq-view');
  var world = panel.querySelector('.hq-world');
  var art = panel.querySelector('.hq-art');
  var printsLayer = panel.querySelector('.hq-prints');
  var wireSvg = panel.querySelector('.hq-wires');
  var layer = panel.querySelector('.hq-layer');
  var botHost = panel.querySelector('.hq-bot-host');
  var botEl = panel.querySelector('.hq-robot');
  var botSayEl = panel.querySelector('.hq-bot-say');
  var hero = panel.querySelector('.hq-hero');
  var hint = panel.querySelector('.hq-hint');
  var hintWord = panel.querySelector('.hq-hint-word');
  var bubble = panel.querySelector('.hq-bubble');
  var help = panel.querySelector('.hq-help');

  function later(fn, ms) { var t = setTimeout(function () { if (!stopped) fn(); }, ms); laterTimers.push(t); return t; }

  // Hoot's speech bubble: it stays long enough to read
  function say(text, ms) {
    bubble.textContent = text;
    bubble.classList.add('is-on');
    clearTimeout(sayTimer);
    sayTimer = setTimeout(function () { bubble.classList.remove('is-on'); }, Math.max(ms || 3200, 1200 + text.length * 65));
  }
  // what to do in this room: written under the picture when you walk in
  function sayIntro(text) { help.textContent = text; }

  // Where to put something on the stage, in drawing units (the box is worldW wide and 260 tall)
  function at(x, y, w, h) {
    return 'left:' + (x / worldW * 100).toFixed(3) + '%;top:' + (y / 2.6).toFixed(3) + '%;width:' + (w / worldW * 100).toFixed(3) + '%;' +
      (h ? 'height:' + (h / 2.6).toFixed(3) + '%;' : '');
  }
  function replay(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  // Something you made goes on the Invention Shelf in the hallway
  function addToShelf(html, label, roomId) {
    shelf.push({ html: html, label: label });
    if (shelf.length > 8) shelf.shift();
    if (roomId) doneRooms[roomId] = true;
    if (opts.onScore) opts.onScore(shelf.length);
  }
  function brainPower() { return Math.min(8, shelf.length + stars); }

  // ----- walking and doors -----
  function ground() { return room === 'hall' ? [24, worldW - 24] : [26, 128]; }
  function nearDoor() {
    if (room !== 'hall') return heroX < 78 ? { id: 'hall', word: 'Go out' } : null;
    for (var i = 0; i < HQ_ROOMS.length; i++) {
      if (Math.abs(heroX - HQ_ROOMS[i].x) < 32) return { id: HQ_ROOMS[i].id, word: 'Go in' };
    }
    return null;
  }
  function placeHero() {
    var viewW = stage.clientWidth || 640;
    var cam = Math.max(0, Math.min(worldW - 640, heroX - 320));
    var camPx = Math.round(-cam / 640 * viewW);
    hero.style.left = Math.round(heroX / 640 * viewW) + 'px';
    hero.style.width = Math.round(54 / 640 * viewW) + 'px';
    hero.classList.toggle('is-left', facing < 0);
    // the hallway scrolls in whole pixels so vector art and avatars stay crisp while moving
    world.style.transform = camPx ? 'translateX(' + camPx + 'px)' : 'none';
    var door = nearDoor();
    hint.hidden = !door;
    if (door) hintWord.textContent = door.word;
  }
  // ----- hallway footprints and periodic cleaner robot -----
  function placeBot() {
    botEl.style.left = (botX / HQ_HALL_W * 100).toFixed(3) + '%';
    botEl.style.top = (botY / 2.6).toFixed(3) + '%';
    botEl.style.width = (HQ_BOT_W / HQ_HALL_W * 100).toFixed(3) + '%';
    botEl.style.height = (HQ_BOT_H / 2.6).toFixed(3) + '%';
  }
  function botSay(text, ms) {
    if (!botSayEl) return;
    clearTimeout(botSayTimer);
    if (!text) {
      botSayEl.hidden = true;
      botSayEl.textContent = '';
      return;
    }
    botSayEl.textContent = text;
    botSayEl.hidden = false;
    if (ms) {
      botSayTimer = setTimeout(function () {
        if (!stopped) {
          botSayEl.hidden = true;
          botSayEl.textContent = '';
        }
      }, ms);
    }
  }
  function dirtOpacityFor(ageIndex, total) {
    // Gradual dirt buildup: early tracks start very faint and slowly grow darker as more walking happens
    var buildup = Math.min(1, total / HQ_BOT_DIRTY_LIMIT);
    var recency = total > 1 ? 1 - ageIndex / (total * 2.2) : 0.4;
    var raw = 0.12 + buildup * 0.44 + (1 - recency) * 0.12;
    return Math.max(0.12, Math.min(0.68, raw)).toFixed(2);
  }
  function refreshDirtLevels() {
    var total = prints.length;
    for (var i = 0; i < total; i++) {
      var p = prints[i];
      if (!p || !p.el || p.el.classList.contains('is-wiped')) continue;
      p.el.style.opacity = dirtOpacityFor(i, total);
      var scale = (0.76 + Math.min(0.28, (total / HQ_BOT_DIRTY_LIMIT) * 0.28)).toFixed(2);
      p.el.style.transform = 'translate(-50%, -50%) rotate(' + p.tilt + 'deg) scale(' + scale + ')';
    }
  }
  function dropFootprint(x, dir) {
    if (room !== 'hall') return;
    var el = document.createElement('span');
    var y = 230 + footSide * 4.5 + (Math.random() * 2.5 - 1.25);
    var tilt = Math.round((Math.random() * 14 - 7) + (dir < 0 ? 180 : 0));
    footSide = -footSide;
    el.className = 'hq-print';
    el.style.left = (x / HQ_HALL_W * 100).toFixed(3) + '%';
    el.style.top = (y / 2.6).toFixed(3) + '%';
    el.style.width = (17 / HQ_HALL_W * 100).toFixed(3) + '%';
    el.style.height = (11 / 2.6).toFixed(3) + '%';
    el.style.opacity = '0.12';
    el.style.transform = 'translate(-50%, -50%) rotate(' + tilt + 'deg) scale(0.76)';
    el.innerHTML = HQ_PRINT_SVG;
    printsLayer.appendChild(el);
    prints.push({ x: x, el: el, tilt: tilt });
    if (!dirtySince) dirtySince = Date.now();
    while (prints.length > HQ_PRINT_MAX) {
      var old = prints.shift();
      if (old.el && old.el.parentNode) old.el.parentNode.removeChild(old.el);
    }
    refreshDirtLevels();
  }
  function wipePrintsNear(centerX) {
    var kept = [];
    var wipedAny = false;
    for (var i = 0; i < prints.length; i++) {
      var p = prints[i];
      if (Math.abs(p.x - centerX) <= 30) {
        wipedAny = true;
        (function (node) {
          node.classList.add('is-wiped');
          setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 280);
        })(p.el);
      } else {
        kept.push(p);
      }
    }
    if (wipedAny) {
      var now = Date.now();
      if (now - lastScrubAt >= 420) {
        lastScrubAt = now;
        playHootSound('rustle');
      }
    }
    prints = kept;
    if (!prints.length) dirtySince = 0;
  }
  function resetBotToDock(keepSay) {
    clearInterval(botTimer);
    botTimer = null;
    botState = 'idle';
    botX = HQ_BOT_DOCK_X;
    botY = HQ_BOT_DOCK_Y;
    botTargets = [];
    botEl.classList.remove('is-cleaning', 'is-clean-left', 'is-clean-right');
    if (!keepSay) botSay('', 0);
    placeBot();
  }
  function startRobotClean(fromTap) {
    if (stopped || room !== 'hall' || botState !== 'idle' || !prints.length) return;
    var shortLine = HQ_BOT_SHORT_LINES[botCleanCount % HQ_BOT_SHORT_LINES.length];
    botCleanCount = botCleanCount + 1;
    playHootSound('beep');
    botSay(shortLine, 0);
    if (reduceMotion) {
      var all = prints.slice();
      prints = [];
      dirtySince = 0;
      lastCleanAt = Date.now();
      all.forEach(function (p) {
        p.el.classList.add('is-wiped');
        setTimeout(function () { if (p.el.parentNode) p.el.parentNode.removeChild(p.el); }, 280);
      });
      playHootSound('sparkle');
      botSay('All clean!', 1800);
      if (fromTap) say(HQ_CLEAN_LINES[Math.floor(Math.random() * HQ_CLEAN_LINES.length)], 2600);
      return;
    }
    var minX = HQ_BOT_DOCK_X, maxX = HQ_BOT_DOCK_X;
    for (var i = 0; i < prints.length; i++) {
      if (prints[i].x < minX) minX = prints[i].x;
      if (prints[i].x > maxX) maxX = prints[i].x;
    }
    botTargets = [];
    var rightTarget = Math.min(HQ_HALL_W - HQ_BOT_W, maxX - HQ_BOT_W / 2 + 12);
    var leftTarget = Math.max(18, minX - HQ_BOT_W / 2 - 12);
    if (rightTarget > HQ_BOT_DOCK_X + 8) botTargets.push(rightTarget);
    if (leftTarget < HQ_BOT_DOCK_X - 8) botTargets.push(leftTarget);
    botState = 'to-floor';
    lastScrubAt = 0;
    botEl.classList.add('is-cleaning');
    if (fromTap) say(HQ_CLEAN_LINES[Math.floor(Math.random() * HQ_CLEAN_LINES.length)], 2600);
    clearInterval(botTimer);
    botTimer = setInterval(tickRobot, 30);
  }
  function tickRobot() {
    if (stopped || !document.body.contains(panel)) return stop();
    if (room !== 'hall') return resetBotToDock();
    if (botState === 'to-floor') {
      botY = Math.min(HQ_BOT_FLOOR_Y, botY + 3.2);
      if (botY >= HQ_BOT_FLOOR_Y) {
        botState = botTargets.length ? 'sweep' : 'return-x';
        playHootSound('rustle');
        lastScrubAt = Date.now();
      }
      placeBot();
      return;
    }
    if (botState === 'sweep') {
      var target = botTargets[0];
      var dx = target - botX;
      var move = Math.abs(dx) <= HQ_BOT_SPEED ? dx : (dx < 0 ? -HQ_BOT_SPEED : HQ_BOT_SPEED);
      botX += move;
      botEl.classList.toggle('is-clean-left', move < 0);
      botEl.classList.toggle('is-clean-right', move > 0);
      wipePrintsNear(botX + HQ_BOT_W / 2);
      placeBot();
      if (Math.abs(botX - target) < 0.5) {
        botTargets.shift();
        if (!botTargets.length) botState = 'return-x';
      }
      return;
    }
    if (botState === 'return-x') {
      var back = HQ_BOT_DOCK_X - botX;
      var stepX = Math.abs(back) <= HQ_BOT_SPEED ? back : (back < 0 ? -HQ_BOT_SPEED : HQ_BOT_SPEED);
      botX += stepX;
      botEl.classList.toggle('is-clean-left', stepX < 0);
      botEl.classList.toggle('is-clean-right', stepX > 0);
      wipePrintsNear(botX + HQ_BOT_W / 2);
      placeBot();
      if (Math.abs(botX - HQ_BOT_DOCK_X) < 0.5) {
        botX = HQ_BOT_DOCK_X;
        botEl.classList.remove('is-clean-left', 'is-clean-right');
        botState = 'to-dock';
      }
      return;
    }
    if (botState === 'to-dock') {
      botY = Math.max(HQ_BOT_DOCK_Y, botY - 3.2);
      placeBot();
      if (botY <= HQ_BOT_DOCK_Y) {
        lastCleanAt = Date.now();
        dirtySince = prints.length ? lastCleanAt : 0;
        playHootSound('sparkle');
        botSay('All clean!', 1800);
        resetBotToDock(true);
      }
    }
  }
  function checkAutoClean() {
    if (stopped || room !== 'hall' || botState !== 'idle' || !prints.length) return;
    var now = Date.now();
    var longEnough = dirtySince && (now - dirtySince >= HQ_BOT_CLEAN_WAIT_MS) && (now - lastCleanAt >= HQ_BOT_CLEAN_WAIT_MS);
    var superDirty = prints.length >= HQ_BOT_DIRTY_LIMIT && (now - lastCleanAt >= 15000);
    if ((prints.length >= 5 && longEnough) || superDirty) {
      startRobotClean(false);
    }
  }
  botCheckTimer = setInterval(checkAutoClean, 2000);
  placeBot();

  function step(dir) {
    var g = ground();
    facing = dir;
    var prevX = heroX;
    heroX = Math.max(g[0], Math.min(g[1], heroX + dir * 6));
    if (room === 'hall' && heroX !== prevX && Math.abs(heroX - lastPrintX) >= HQ_PRINT_GAP) {
      dropFootprint(heroX, dir);
      lastPrintX = heroX;
    }
    hero.classList.add('is-walking');
    placeHero();
  }
  function startWalk(dir) {
    if (walkDir === dir) return;
    stopWalk();
    walkDir = dir;
    step(dir);
    walkTimer = setInterval(function () { if (!document.body.contains(panel)) return stop(); step(walkDir); }, 30);
  }
  function stopWalk() {
    walkDir = 0;
    clearInterval(walkTimer);
    walkTimer = null;
    hero.classList.remove('is-walking');
  }
  function useDoor() {
    var door = nearDoor();
    if (!door) { say(room === 'hall' ? HQ_SAY.walkToDoor : HQ_SAY.exitSign); return; }
    playHootSound('knock');
    if (door.id === 'hall') {
      var from = HQ_ROOMS.filter(function (r) { return r.id === room; })[0];
      enter('hall', from ? from.x : 150);
    } else {
      enter(door.id, 60);
    }
  }

  // ----- drawing a room -----
  function enter(name, x) {
    // Cancel anything still waiting from the room we left (for example a potion refill),
    // so it cannot pop up inside the new room.
    laterTimers.forEach(clearTimeout);
    laterTimers = [];
    machine.busy = false;
    memory.lock = false;
    if (name !== 'hall') resetBotToDock();
    room = name;
    worldW = name === 'hall' ? HQ_HALL_W : 640;
    heroX = x;
    if (name === 'hall') lastPrintX = x;
    facing = 1;
    printsLayer.hidden = name !== 'hall';
    botHost.hidden = name !== 'hall';
    stage.className = 'hq-stage hq-in-' + name + (reduceMotion ? ' is-still' : '') + (lightsOff ? ' is-dark' : '');
    view.className = 'hq-view hq-view-' + name;
    world.style.width = (worldW / 640 * 100) + '%';
    art.setAttribute('viewBox', '0 0 ' + worldW + ' 260');
    wireSvg.setAttribute('viewBox', '0 0 ' + worldW + ' 260');
    wireSvg.innerHTML = '';
    if (name === 'hall') {
      art.innerHTML = hqHallArt();
      drawHall();
      placeBot();
      sayIntro(shelf.length ? HQ_SAY.introHallBack : HQ_SAY.introHall);
    } else if (name === 'potion') {
      art.innerHTML = hqPotionArt();
      startRecipe();
      sayIntro(HQ_SAY.introPotion);
    } else if (name === 'wires') {
      art.innerHTML = hqWiresArt();
      newGadget(true);
    } else if (name === 'machine') {
      art.innerHTML = hqMachineArt();
      newPattern();
      sayIntro(HQ_SAY.introMachine);
    } else {
      art.innerHTML = hqMemoryArt();
      newMemory();
      sayIntro(HQ_SAY.introMemory);
    }
    placeHero();
    if (opts.onRoom) opts.onRoom(name);
  }

  // ----- the hallway -----
  function drawHall() {
    var power = brainPower();
    var html =
      '<button type="button" class="hq-thing hq-tap hq-switch-btn" data-hq-tap="light" style="' + at(48, 110, 24, 34) + '" aria-label="Light switch"><span class="hq-switch-dot' + (lightsOff ? ' is-off' : '') + '"></span></button>' +
      '<button type="button" class="hq-thing hq-tap" data-hq-tap="tank" style="' + at(298, 88, 54, 116) + '" aria-label="Bubbling tank"></button>' +
      teaserHtml() +
      '<button type="button" class="hq-thing hq-tap hq-brain" data-hq-tap="brain" style="' + at(1190, 110, 52, 46) + '--power:' + (power / 8) + '" aria-label="The giant brain">' + HQ_BRAIN_SVG + '</button>';
    // the Invention Shelf: up to 4 things on each plank
    if (!shelf.length) html += '<p class="hq-thing hq-shelf-empty" style="' + at(846, 96, 128) + '">Make things in the rooms!</p>';
    shelf.forEach(function (item, i) {
      var row = i < 4 ? 0 : 1, col = i % 4;
      html += '<button type="button" class="hq-thing hq-shelf-item" data-hq-shelf="' + i + '" style="' + at(844 + col * 34, row ? 140 : 90, 32, 32) + '" aria-label="' + item.label + '">' + item.html + '</button>';
    });
    // a green light over each door where you finished something
    HQ_ROOMS.forEach(function (r) {
      if (doneRooms[r.id]) html += '<span class="hq-thing hq-door-done" style="' + at(r.x - 7, 89, 14, 14) + '" aria-hidden="true"></span>';
    });
    layer.innerHTML = html;
  }
  function teaserHtml() {
    var stickers = '';
    for (var s = 0; s < Math.min(stars, 6); s++) stickers += '<span class="hq-sticker" aria-hidden="true">&#9733;</span>';
    return '<p class="hq-thing hq-chalk-q" style="' + at(562, 94, 106) + '">' + teaser.shown.join(', ') + ', <b>?</b></p>' +
      '<div class="hq-thing hq-chalk-row" style="' + at(566, 120, 98, 28) + '">' +
      teaser.choices.map(function (n) { return '<button type="button" class="hq-chalk-btn" data-hq-teaser="' + n + '" aria-label="' + n + '">' + n + '</button>'; }).join('') + '</div>' +
      '<div class="hq-thing hq-stickers" style="' + at(560, 160, 110, 14) + '">' + stickers + '</div>';
  }
  function pickTeaser(n, btn) {
    if (n !== teaser.ans) {
      playHootSound('miss');
      replay(btn, 'is-wrong');
      say(HQ_SAY.teaserWrong, 2800);
      return;
    }
    playHootSound('ding');
    stars++;
    say([3, 6, 9, 12].indexOf(stars) !== -1 ? HQ_SAY.teaserLevelUp : HQ_SAY.teaserRight, 3000);
    teaser = hqMakeTeaser(stars);
    drawHall();
  }
  function tapHall(kind, el) {
    if (kind === 'tank') {
      playHootSound('splash');
      replay(stage, 'is-blub');
      say(HQ_SAY.tank[Math.floor(Math.random() * HQ_SAY.tank.length)], 2000);
    } else if (kind === 'robot') {
      if (botState === 'idle' && prints.length) {
        startRobotClean(true);
      } else if (botState !== 'idle') {
        playHootSound('beep');
        botSay(HQ_BOT_SHORT_LINES[Math.floor(Math.random() * HQ_BOT_SHORT_LINES.length)], 0);
        say(HQ_CLEAN_LINES[Math.floor(Math.random() * HQ_CLEAN_LINES.length)], 2200);
      } else {
        playHootSound('beep');
        replay(el, 'is-dance');
        botSay('Beep boop!', 1800);
        say(HQ_SAY.robot[Math.floor(Math.random() * HQ_SAY.robot.length)], 2400);
      }
    } else if (kind === 'brain') {
      playHootSound('sparkle');
      replay(el, 'is-zap');
      var power = brainPower();
      say(power >= 8 ? HQ_SAY.brainFull : power ? HQ_SAY.brainGlow : HQ_SAY.brainEmpty, 3000);
    } else if (kind === 'light') {
      lightsOff = !lightsOff;
      playHootSound('tap');
      stage.classList.toggle('is-dark', lightsOff);
      drawHall();
      say(lightsOff ? HQ_SAY.lightsOff : HQ_SAY.lightsOn, 2400);
    }
  }

  // ----- the Potion Room -----
  function potionTier() { return Math.floor(potion.recipe / HQ_RECIPES.length); }
  function recipeNow() {
    var tier = potionTier();
    if (!tier) return HQ_RECIPES[potion.recipe];
    var base = HQ_RECIPES[(potion.recipe * 4) % HQ_RECIPES.length]; // a new order each time round
    return { mix: base.mix, color: base.color, heat: true, stir: true, noName: true, hideCard: tier >= 2 };
  }
  function startRecipe() {
    potion.poured = [];
    potion.stage = 'pour';
    potion.cardHidden = false;
    drawPotionRoom();
    if (recipeNow().hideCard) later(function () { if (potion.stage === 'pour' && !potion.poured.length) { potion.cardHidden = true; drawPotionRoom(); } }, 4500);
  }
  function peekCard() {
    if (!potion.cardHidden) return;
    potion.cardHidden = false;
    drawPotionRoom();
    say(HQ_SAY.peek, 1600);
    later(function () { if (potion.stage === 'pour') { potion.cardHidden = true; drawPotionRoom(); } }, 1600);
  }
  function drawPotionRoom() {
    var r = recipeNow();
    var slots = r.mix.map(function (c, i) {
      var got = potion.poured[i];
      return '<span class="hq-drop' + (got ? ' is-full' : '') + '"' + (got ? ' style="background:' + HQ_PAINT[got] + '"' : '') + '></span>';
    }).join('');
    var heatDone = potion.stage === 'stir' || potion.stage === 'done';
    var steps = (r.heat ? '<span class="hq-step' + (heatDone ? ' is-done' : '') + '" title="Heat it">' + HQ_FLAME_SVG + '</span>' : '') +
      (r.stir ? '<span class="hq-step' + (potion.stage === 'done' ? ' is-done' : '') + '" title="Stir it">' + HQ_SPOON_SVG + '</span>' : '');
    var tubes = potion.made.slice(-6).map(function (c, i) {
      return '<span class="hq-thing hq-tube" style="' + at(512 + i * 19, 72, 12, 32) + '--c:' + HQ_PAINT[c] + '"></span>';
    }).join('');
    layer.innerHTML =
      (potion.cardHidden
        ? '<button type="button" class="hq-thing hq-recipe hq-recipe-hidden" data-hq-recipe style="' + at(452, 6, 182) + '"><p class="hq-recipe-make"><span class="hq-blob hq-blob-q">?</span> Tap to peek</p>'
        : '<div class="hq-thing hq-recipe" style="' + at(452, 6, 182) + '">' +
          '<p class="hq-recipe-make"><span class="hq-blob" style="background:' + HQ_PAINT[r.color] + '"></span> Make <strong>' + (r.noName ? 'this colour' : HQ_PAINT_NAMES[r.color]) + '</strong></p>') +
      '<p class="hq-recipe-steps"><span class="hq-drops" title="Colours to pour">' + slots + '</span>' + steps + '</p>' + (potion.cardHidden ? '</button>' : '</div>') +
      tubes +
      '<span class="hq-thing hq-stream" style="' + at(316, 18, 8, 50) + '" aria-hidden="true"></span>' +
      '<span class="hq-thing hq-steam" style="' + at(296, 18, 48, 40) + '" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<div class="hq-thing hq-flask" style="' + at(286, 62, 68) + '">' + hqFlaskSvg() + '</div>' +
      '<button type="button" class="hq-thing hq-knob" data-hq-knob style="' + at(362, 150, 20, 20) + '" aria-label="Hot plate knob">' + HQ_KNOB_SVG + '</button>' +
      '<button type="button" class="hq-thing hq-stir" data-hq-stir style="' + at(238, 98, 26, 70) + '" aria-label="Glass stirring stick">' + HQ_STIR_SVG + '</button>' +
      '<button type="button" class="hq-thing hq-drain" data-hq-drain style="' + at(504, 128, 40) + '" aria-label="Tip out the flask">' + HQ_DRAIN_SVG + '<span>Tip out</span></button>' +
      HQ_BOTTLES.map(function (c, i) {
        var x = [128, 180, 392, 444][i];
        return '<button type="button" class="hq-thing hq-bottle' + (i < 2 ? ' hq-bottle-left' : ' hq-bottle-right') + '" data-hq-bottle="' + c + '" style="' + at(x, 117, 34) + '" aria-label="' + HQ_PAINT_NAMES[c] + ' paint">' + hqBottleSvg(c) + '</button>';
      }).join('');
    showLiquid();
  }
  function mixOf(list) {
    if (!list.length) return 'white';
    if (list.length === 1) return list[0];
    return HQ_MIXES[list.slice().sort().join('+')] || 'muddy';
  }
  function showLiquid() {
    var liquid = layer.querySelector('.hq-liquid');
    if (!liquid) return;
    var need = recipeNow().mix.length;
    var level = potion.poured.length ? 20 + 52 * potion.poured.length / need : 0;
    liquid.setAttribute('fill', HQ_PAINT[mixOf(potion.poured)] || '#FFFFFF');
    liquid.setAttribute('y', String(110 - level));
  }
  function pour(color) {
    var r = recipeNow();
    if (potion.stage !== 'pour') { say(potion.stage === 'heat' ? HQ_SAY.needHeat : potion.stage === 'stir' ? HQ_SAY.needStir : HQ_SAY.waitRecipe, 2400); return; }
    if (potion.poured.indexOf(color) !== -1) { say(HQ_SAY.sameColour, 2200); return; }
    potion.poured.push(color);
    var btn = layer.querySelector('[data-hq-bottle="' + color + '"]');
    replay(btn, 'is-pouring');
    var stream = layer.querySelector('.hq-stream');
    if (stream) { stream.style.background = HQ_PAINT[color]; replay(stream, 'is-on'); }
    playHootSound('splash');
    later(function () { drawPotionRoom(); }, 450);
    if (potion.poured.length < r.mix.length) return;
    var made = mixOf(potion.poured);
    potion.stage = 'check';
    later(function () {
      if (made !== r.color) {
        playHootSound('miss');
        say(HQ_TALK.mixWrong(potion.poured), 4200);
        later(function () { startRecipe(); }, 2200);
        return;
      }
      playHootSound('gotPoint');
      if (r.heat) { potion.stage = 'heat'; say(HQ_TALK.mixNowHeat(made), 3200); }
      else if (r.stir) { potion.stage = 'stir'; say(HQ_TALK.mixNowStir(made), 3200); }
      else finishPotion();
      drawPotionRoom();
    }, 950);
  }
  function heat() {
    var r = recipeNow();
    var knob = layer.querySelector('.hq-knob');
    if (potion.stage === 'pour' || potion.stage === 'check') { replay(knob, 'is-wrong'); say(potion.poured.length ? HQ_SAY.finishPouring : HQ_SAY.pourThenHeat, 2400); return; }
    if (!r.heat) { replay(knob, 'is-wrong'); say(HQ_SAY.noHeat, 2400); return; }
    if (potion.stage !== 'heat') return;
    playHootSound('crackle');
    stage.classList.add('is-hot');
    replay(knob, 'is-turned');
    potion.stage = r.stir ? 'wait' : 'check';
    later(function () {
      if (r.stir) { potion.stage = 'stir'; drawPotionRoom(); say(HQ_SAY.hotNowStir, 3000); }
      else { drawPotionRoom(); finishPotion(); }
    }, 1500);
  }
  function stir() {
    var r = recipeNow();
    var rod = layer.querySelector('.hq-stir');
    if (potion.stage === 'heat') { replay(rod, 'is-wrong'); say(HQ_SAY.heatFirst, 2600); return; }
    if (potion.stage !== 'stir') { replay(rod, 'is-wrong'); say(!r.stir ? HQ_SAY.noStir : HQ_SAY.pourThenStir, 2400); return; }
    playHootSound('rustle');
    replay(rod, 'is-stirring');
    potion.stage = 'check';
    later(function () { finishPotion(); }, 1100);
  }
  function finishPotion() {
    var r = recipeNow();
    potion.stage = 'done';
    stage.classList.remove('is-hot');
    drawPotionRoom();
    var flask = layer.querySelector('.hq-flask');
    if (flask) flask.classList.add('is-fizzing');
    playHootSound('sparkle');
    var pop = document.createElement('span');
    pop.className = 'hq-thing hq-pop';
    pop.setAttribute('style', at(296, 80, 50));
    pop.innerHTML = hqBottleSvg(r.color);
    layer.appendChild(pop);
    potion.made.push(r.color);
    addToShelf(hqBottleSvg(r.color), HQ_TALK.potionLabel(r), 'potion');
    say(HQ_TALK.potionMade(r), 3600);
    later(function () {
      potion.recipe++;
      startRecipe();
      var r2 = recipeNow();
      var levelUp = potion.recipe % HQ_RECIPES.length === 0;
      say(levelUp && r2.hideCard ? HQ_SAY.levelHideCard : levelUp ? HQ_SAY.levelNoNames : r2.mix.length > 2 && !r2.noName ? HQ_SAY.threeColours : HQ_SAY.nextRecipe, 3400);
    }, 3000);
  }
  function tipOut() {
    if (potion.stage === 'done' || potion.stage === 'wait') return;
    if (!potion.poured.length) { say(HQ_SAY.flaskEmpty, 2000); return; }
    playHootSound('splash');
    stage.classList.remove('is-hot');
    startRecipe();
    say(HQ_SAY.allClean, 2000);
  }

  // ----- the Wire Room -----
  function wirePoint(side, i) {
    var n = wires.colors.length;
    var y = n === 1 ? 110 : 52 + i * (126 / (n - 1));
    return { x: side === 'plug' ? 178 : 364, y: y };
  }
  function memoryWires() { return wires.gadget >= 2; }
  function plugSize() { var n = wires.colors.length; return n < 2 ? 28 : Math.min(28, 126 / (n - 1) - 3); }
  function newGadget(entering) {
    // harder each time: more wires (up to 6), then memory sockets, then mixed-up plugs and a shorter look
    var count = Math.min(HQ_WIRE_COLORS.length, 3 + wires.gadget);
    wires.colors = HQ_WIRE_COLORS.slice(0, count).map(function (c, i) { return i; });
    if (wires.gadget >= 4) wires.colors = hqShuffle(wires.colors);
    wires.sockets = hqShuffle(wires.colors);
    // make sure at least two wires cross
    if (wires.sockets.join() === wires.colors.join()) wires.sockets.reverse();
    wires.done = [];
    wires.picked = -1;
    wires.flash = -1;
    wires.ready = false;
    wires.on = false;
    wires.peek = memoryWires();
    drawWireRoom();
    if (wires.peek) {
      if (entering) sayIntro(HQ_SAY.introWiresMemory);
      else say(wires.gadget === 2 ? HQ_SAY.introWiresMemory : HQ_SAY.wiresHarder, 3200);
      // you get a little longer to look while Hoot explains
      var lookTime = Math.max(1400, 3600 - (wires.gadget - 2) * 450) + (entering || wires.gadget === 2 ? 5000 : 1500);
      later(function () { wires.peek = false; drawWireRoom(); say(HQ_SAY.wiresHidden, 2800); }, lookTime);
    } else {
      if (entering) sayIntro(HQ_SAY.introWires);
      else say(HQ_TALK.anotherBroken(HQ_GADGETS[wires.gadget % HQ_GADGETS.length]), 2800);
    }
  }
  function drawWireRoom() {
    var kind = HQ_GADGETS[wires.gadget % HQ_GADGETS.length];
    var plugs = wires.colors.map(function (c, i) {
      var p = wirePoint('plug', i);
      var done = wires.done.indexOf(c) !== -1;
      return '<button type="button" class="hq-thing hq-plug' + (done ? ' is-done' : '') + (wires.picked === c ? ' is-picked' : '') + '" data-hq-plug="' + c + '" style="' + at(p.x - plugSize() / 2, p.y - plugSize() / 2, plugSize(), plugSize()) + '--c:' + HQ_WIRE_COLORS[c] + '" aria-label="' + HQ_WIRE_NAMES[c] + ' wire"' + (done ? ' disabled' : '') + '></button>';
    }).join('');
    var sockets = wires.sockets.map(function (c, i) {
      var p = wirePoint('socket', i);
      var done = wires.done.indexOf(c) !== -1;
      var hidden = memoryWires() && !wires.peek && !done && wires.flash !== c;
      return '<button type="button" class="hq-thing hq-socket' + (done ? ' is-done' : '') + (hidden ? ' is-hidden' : '') + '" data-hq-socket="' + c + '" style="' + at(p.x - plugSize() / 2, p.y - plugSize() / 2, plugSize(), plugSize()) + '--c:' + HQ_WIRE_COLORS[c] + '" aria-label="' + (hidden ? 'hidden socket' : HQ_WIRE_NAMES[c] + ' socket') + '"' + (done ? ' disabled' : '') + '></button>';
    }).join('');
    layer.innerHTML = plugs + sockets +
      '<div class="hq-thing hq-gadget hq-gadget-' + kind + (wires.on ? ' is-on' : '') + '" style="' + at(462, 54, 98) + '">' + hqGadgetSvg(kind) + '</div>' +
      '<button type="button" class="hq-thing hq-switch' + (wires.ready && !wires.on ? ' is-ready' : '') + '" data-hq-switch style="' + at(574, 104, 44, 66) + '" aria-label="Power switch">' + hqSwitchSvg(wires.colors.length, wires.done.length, wires.on) + '</button>' +
      (wires.on ? '<span class="hq-thing hq-sparkle" style="' + at(452, 40, 120, 120) + '" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' : '');
    // the wires that are plugged in
    wireSvg.innerHTML = wires.done.map(function (c) {
      var a = wirePoint('plug', wires.colors.indexOf(c));
      var b = wirePoint('socket', wires.sockets.indexOf(c));
      var d = 'M' + a.x + ' ' + a.y + 'C' + (a.x + 80) + ' ' + a.y + ' ' + (b.x - 80) + ' ' + b.y + ' ' + b.x + ' ' + b.y;
      return '<path d="' + d + '" fill="none" stroke="#514168" stroke-width="9" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + HQ_WIRE_COLORS[c] + '" stroke-width="5.5" stroke-linecap="round"/>';
    }).join('');
  }
  function pickPlug(c) {
    if (wires.peek) { say(HQ_SAY.lookFirst, 2000); return; }
    wires.picked = c;
    playHootSound('tap');
    drawWireRoom();
    say(memoryWires() ? HQ_TALK.whereSocket(c) : HQ_TALK.tapSocket(c), 2200);
  }
  function pickSocket(c) {
    if (wires.peek) { say(HQ_SAY.lookFirst, 2000); return; }
    if (wires.picked === -1) { say(HQ_SAY.wireFirst, 2200); return; }
    if (c !== wires.picked) {
      playHootSound('crackle');
      wires.flash = c; // show its colour for a moment
      drawWireRoom();
      replay(layer.querySelector('[data-hq-socket="' + c + '"]'), 'is-zap');
      say(HQ_TALK.zap(c), 2400);
      later(function () { wires.flash = -1; if (room === 'wires') drawWireRoom(); }, 1100);
      return;
    }
    wires.done.push(c);
    wires.picked = -1;
    playHootSound('stack');
    drawWireRoom();
    if (wires.done.length === wires.colors.length) {
      wires.ready = true;
      drawWireRoom();
      say(HQ_SAY.allWiresIn, 3000);
    }
  }
  function flipSwitch() {
    if (wires.on) return;
    if (!wires.ready) {
      playHootSound('crackle');
      replay(layer.querySelector('.hq-switch'), 'is-wrong');
      say(HQ_SAY.nothingHappens, 2400);
      return;
    }
    var kind = HQ_GADGETS[wires.gadget % HQ_GADGETS.length];
    wires.on = true;
    playHootSound('beep');
    later(function () { playHootSound(kind === 'radio' ? 'bell' : 'sparkle'); }, 300);
    drawWireRoom();
    addToShelf('<span class="hq-gadget is-on">' + hqGadgetSvg(kind) + '</span>', HQ_TALK.gadgetLabel(kind), 'wires');
    say(HQ_TALK.gadgetFixed(kind), 3200);
    later(function () { wires.gadget++; newGadget(); }, 3400);
  }

  // ----- the Machine Room -----
  function newPattern() {
    var plan = machine.round < HQ_MACHINE_ROUNDS.length ? HQ_MACHINE_ROUNDS[machine.round] : hqHardPattern(machine.round - HQ_MACHINE_ROUNDS.length);
    var unit = plan.unit;
    var letters = [];
    for (var i = 0; i < unit.length; i++) if (letters.indexOf(unit[i]) === -1) letters.push(unit[i]);
    var picks = hqShuffle(Object.keys(HQ_SHAPES)).slice(0, letters.length);
    var map = {};
    letters.forEach(function (l, i) { map[l] = picks[i]; });
    machine.missing = plan.missing;
    machine.shown = unit.length <= 4 ? Math.max(5, unit.length * 2) : unit.length + 3;
    machine.full = [];
    for (var k = 0; k < machine.shown + machine.missing; k++) machine.full.push(map[unit[k % unit.length]]);
    machine.filled = [];
    machine.ready = false;
    var answers = machine.full.slice(machine.shown).filter(function (s, i, all) { return all.indexOf(s) === i; });
    var others = hqShuffle(Object.keys(HQ_SHAPES).filter(function (s) { return answers.indexOf(s) === -1; }));
    machine.choices = hqShuffle(answers.concat(others.slice(0, Math.max(0, 2 + machine.missing - answers.length))));
    drawMachineRoom();
  }
  function drawMachineRoom() {
    var total = machine.shown + machine.missing;
    var gapX = Math.min(31, 340 / total); // the chips get a bit closer when the pattern is long
    var startX = 277 - total * gapX / 2;
    var chips = '';
    for (var i = 0; i < total; i++) {
      var shape = i < machine.shown ? machine.full[i] : machine.filled[i - machine.shown];
      var isGap = i >= machine.shown;
      chips += '<span class="hq-thing hq-chip' + (isGap ? ' hq-chip-q' : '') + (isGap && shape ? ' is-filled' : '') + (isGap && i === machine.shown + machine.filled.length ? ' is-next' : '') + '" style="' + at(startX + i * gapX, 94 - (gapX - 3), gapX - 3, gapX - 3) + '">' + (shape ? hqShapeSvg(shape) : '?') + '</span>';
    }
    var n = machine.choices.length;
    var cx = 277 - (n * 46 + (n - 1) * 10) / 2;
    var toys = machine.toys.slice(-3).map(function (t, i) {
      return '<span class="hq-thing hq-toy-in" style="' + at(500 + i * 16, 150, 24, 24) + '">' + drawObjectSvg(t) + '</span>';
    }).join('');
    layer.innerHTML = chips +
      '<div class="hq-thing hq-choices" style="' + at(cx, 134, n * 46 + (n - 1) * 10, 46) + '">' + machine.choices.map(function (s) {
        return '<button type="button" class="hq-choice" data-hq-shape="' + s + '" aria-label="' + s + '">' + hqShapeSvg(s) + '</button>';
      }).join('') + '</div>' +
      toys +
      '<span class="hq-thing hq-toybox" style="' + at(486, 166, 76) + '" aria-hidden="true">' + HQ_TOYBOX_SVG + '</span>' +
      '<button type="button" class="hq-thing hq-lever' + (machine.ready ? ' is-ready' : '') + '" data-hq-lever style="' + at(592, 70, 30, 80) + '" aria-label="Machine lever">' + HQ_LEVER_SVG + '</button>';
  }
  function pickShape(s, btn) {
    if (machine.busy) return;
    if (machine.ready) { say(HQ_SAY.patternDone, 2200); replay(layer.querySelector('.hq-lever'), 'is-wrong'); return; }
    var want = machine.full[machine.shown + machine.filled.length];
    if (s !== want) {
      playHootSound('miss');
      replay(btn, 'is-wrong');
      say(machine.missing > 1 && machine.filled.length ? HQ_SAY.notThatAfter : HQ_SAY.notThat, 3000);
      return;
    }
    playHootSound('point');
    machine.filled.push(s);
    if (machine.filled.length === machine.missing) {
      machine.ready = true;
      say(HQ_SAY.patternComplete, 2800);
    } else {
      say(HQ_SAY.whatAfter, 2400);
    }
    drawMachineRoom();
  }
  function pullLever() {
    if (machine.busy) return;
    var lever = layer.querySelector('.hq-lever');
    if (!machine.ready) { replay(lever, 'is-wrong'); playHootSound('creak'); say(HQ_SAY.needPattern, 2400); return; }
    machine.busy = true;
    lever.classList.add('is-pulled');
    playHootSound('creak');
    stage.classList.add('is-making');
    later(function () { playHootSound('wobble'); }, 400);
    var toy = HQ_TOYS[machine.round % HQ_TOYS.length];
    later(function () {
      stage.classList.remove('is-making');
      machine.toys.push(toy);
      drawMachineRoom();
      var drop = document.createElement('span');
      drop.className = 'hq-thing hq-toy';
      drop.setAttribute('style', at(498, 110, 48, 48));
      drop.innerHTML = drawObjectSvg(toy);
      layer.appendChild(drop);
      playHootSound('ding');
      addToShelf(drawObjectSvg(toy), HQ_TALK.toyLabel(toy), 'machine');
      say(HQ_TALK.toyMade(toy), 3000);
    }, 1500);
    later(function () {
      machine.round++;
      machine.busy = false;
      newPattern();
      var round = machine.round;
      say(round === 5 ? HQ_SAY.twoMissing : round >= 9 && (round - 9) % 4 === 0 ? HQ_SAY.longerPatterns : HQ_SAY.newPattern, 2600);
    }, 3800);
  }

  // ----- the Memory Room -----
  function newMemory() {
    var pairs = HQ_MEMORY_PAIRS[Math.min(memory.round, HQ_MEMORY_PAIRS.length - 1)];
    var parts = hqShuffle(Object.keys(HQ_PARTS)).slice(0, pairs);
    memory.deck = hqShuffle(parts.concat(parts));
    memory.open = [];
    memory.matched = [];
    memory.lock = false;
    memory.cols = pairs === 3 ? 3 : pairs === 10 ? 5 : 4;
    memory.rows = pairs <= 4 ? 2 : pairs === 6 ? 3 : 4;
    drawMemoryRoom();
  }
  function drawMemoryRoom() {
    var gap = 8;
    var areaW = 322, areaH = 156;
    var w = (areaW - (memory.cols - 1) * gap) / memory.cols;
    var h = (areaH - (memory.rows - 1) * gap) / memory.rows;
    var html = memory.deck.map(function (part, i) {
      var col = i % memory.cols, row = Math.floor(i / memory.cols);
      var open = memory.open.indexOf(i) !== -1, matched = memory.matched.indexOf(i) !== -1;
      return '<button type="button" class="hq-thing hq-card' + (open || matched ? ' is-open' : '') + (matched ? ' is-matched' : '') + '" data-hq-card="' + i + '" style="' + at(164 + col * (w + gap), 30 + row * (h + gap), w, h) + '" aria-label="' + (open || matched ? part : 'Hidden card') + '"' + (matched ? ' disabled' : '') + '>' +
        (open || matched ? hqPartSvg(part) : HQ_CARD_BACK) + '</button>';
    }).join('');
    var fill = memory.matched.length / memory.deck.length;
    html += '<span class="hq-thing hq-meter" style="' + at(520, 32, 14, 152) + '" aria-hidden="true"><i style="height:' + (fill * 100) + '%"></i></span>';
    layer.innerHTML = html;
  }
  function flipCard(i) {
    if (memory.lock || memory.open.indexOf(i) !== -1 || memory.matched.indexOf(i) !== -1) return;
    memory.open.push(i);
    playHootSound('turn');
    drawMemoryRoom();
    replay(layer.querySelector('[data-hq-card="' + i + '"]'), 'is-flipping');
    if (memory.open.length < 2) return;
    var a = memory.open[0], b = memory.open[1];
    if (memory.deck[a] === memory.deck[b]) {
      memory.matched.push(a, b);
      memory.open = [];
      playHootSound('ding');
      later(function () { drawMemoryRoom(); }, 300);
      if (memory.matched.length === memory.deck.length) {
        later(function () {
          playHootSound('cheer');
          addToShelf(HQ_MEDAL_SVG, HQ_SAY.medalLabel, 'memory');
          say(HQ_SAY.allRemembered, 3200);
        }, 600);
        later(function () {
          memory.round++;
          newMemory();
          say(memory.round < HQ_MEMORY_PAIRS.length ? HQ_SAY.moreCards : memory.round === HQ_MEMORY_PAIRS.length ? HQ_SAY.swapStart : HQ_SAY.watchSwaps, 3400);
        }, 3600);
      } else {
        say(HQ_SAY.match[Math.floor(Math.random() * HQ_SAY.match.length)], 1600);
      }
    } else {
      memory.lock = true;
      later(function () {
        memory.open = [];
        memory.lock = false;
        playHootSound('whoosh');
        // the hardest level: two hidden cards swap places, and you can see which ones
        var swapped = [];
        if (memory.round >= HQ_MEMORY_PAIRS.length) {
          var hidden = [];
          for (var k = 0; k < memory.deck.length; k++) if (memory.matched.indexOf(k) === -1) hidden.push(k);
          hidden = hqShuffle(hidden);
          if (hidden.length >= 4) {
            swapped = [hidden[0], hidden[1]];
            var tmp = memory.deck[swapped[0]]; memory.deck[swapped[0]] = memory.deck[swapped[1]]; memory.deck[swapped[1]] = tmp;
          }
        }
        drawMemoryRoom();
        swapped.forEach(function (k) { replay(layer.querySelector('[data-hq-card="' + k + '"]'), 'is-swapped'); });
        if (swapped.length) say(HQ_SAY.swapped, 1800);
      }, 1000);
    }
  }

  // ----- controls -----
  panel.addEventListener('click', function (event) {
    var t = event.target.closest('button');
    if (!t || !panel.contains(t) || t.disabled) return;
    if (t === hint || t.hasAttribute('data-hq-go')) useDoor();
    else if (t.hasAttribute('data-hq-tap')) tapHall(t.getAttribute('data-hq-tap'), t);
    else if (t.hasAttribute('data-hq-teaser')) pickTeaser(Number(t.getAttribute('data-hq-teaser')), t);
    else if (t.hasAttribute('data-hq-shelf')) { var item = shelf[Number(t.getAttribute('data-hq-shelf'))]; if (item) { playHootSound('tap'); replay(t, 'is-hop'); say(item.label, 2400); } }
    else if (t.hasAttribute('data-hq-bottle')) pour(t.getAttribute('data-hq-bottle'));
    else if (t.hasAttribute('data-hq-knob')) heat();
    else if (t.hasAttribute('data-hq-recipe')) peekCard();
    else if (t.hasAttribute('data-hq-stir')) stir();
    else if (t.hasAttribute('data-hq-drain')) tipOut();
    else if (t.hasAttribute('data-hq-plug')) pickPlug(Number(t.getAttribute('data-hq-plug')));
    else if (t.hasAttribute('data-hq-socket')) pickSocket(Number(t.getAttribute('data-hq-socket')));
    else if (t.hasAttribute('data-hq-switch')) flipSwitch();
    else if (t.hasAttribute('data-hq-shape')) pickShape(t.getAttribute('data-hq-shape'), t);
    else if (t.hasAttribute('data-hq-lever')) pullLever();
    else if (t.hasAttribute('data-hq-card')) flipCard(Number(t.getAttribute('data-hq-card')));
  });
  // hold an arrow to keep walking
  panel.querySelectorAll('[data-hq-walk]').forEach(function (b) {
    var dir = Number(b.getAttribute('data-hq-walk'));
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); startWalk(dir); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { b.addEventListener(n, stopWalk); });
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); step(dir); } });
  });
  function onScreen() {
    var r = stage.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  }
  function keyDown(e) {
    if (stopped) return;
    if (!document.body.contains(panel)) return stop();
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || !onScreen()) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); if (!e.repeat) startWalk(e.key === 'ArrowLeft' ? -1 : 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); useDoor(); }
  }
  function keyUp(e) {
    if ((e.key === 'ArrowLeft' && walkDir === -1) || (e.key === 'ArrowRight' && walkDir === 1)) stopWalk();
  }
  document.addEventListener('keydown', keyDown);
  document.addEventListener('keyup', keyUp);
  window.addEventListener('resize', placeHero);

  function stop() {
    if (stopped) return;
    stopped = true;
    stopWalk();
    clearInterval(botTimer);
    clearInterval(botCheckTimer);
    botTimer = null;
    botCheckTimer = null;
    clearTimeout(botSayTimer);
    botSayTimer = null;
    clearTimeout(sayTimer);
    laterTimers.forEach(clearTimeout);
    document.removeEventListener('keydown', keyDown);
    document.removeEventListener('keyup', keyUp);
    window.removeEventListener('resize', placeHero);
  }

  enter('hall', 150);
  return {
    stop: stop,
    room: function () { return room; },
    // for tests: jump every room to a level, and read the answers right now
    setLevel: function (n) { potion.recipe = n; wires.gadget = n; machine.round = n; memory.round = n; stars = n; teaser = hqMakeTeaser(n); },
    peek: function () {
      return { room: room, x: heroX, recipe: recipeNow(), potionStage: potion.stage, cardHidden: !!potion.cardHidden, teaserShown: teaser.shown, machineNeed: machine.full.slice(machine.shown + machine.filled.length), deck: memory.deck.slice(), shelf: shelf.length, stars: stars, teaser: teaser.ans };
    }
  };
}
