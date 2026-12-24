// ===== AI Young Inventors Lab: the pieces of the mission =====
// The sketch pad, the build timer, the test tracker, stars, badges, inventor ranks,
// and My Workshop. Needs adventures.js first (sounds, Hoot's voice, drawings).
// The workshop stays on this device. The sketch is never saved: it is kept in memory, and on the Test screen
// Hoot looks at it once to draw the child's invention as a cartoon model.

// ----- Inventor ranks and badges -----
// Hoot's drawings of inventions can be more detailed than other drawings
var LAB_MAX_SHAPES = 42;

var LAB_RANKS = [
  { name: 'New Inventor', xp: 0 },
  { name: 'Smart Builder', xp: 40 },
  { name: 'Super Inventor', xp: 100 },
  { name: 'Master Inventor', xp: 200 }
];

// Every badge has a little hand-drawn icon (SKETCH_ICONS in loading-adventure.js) and a short "how to earn it"
var LAB_BADGES = [
  { id: 'first', title: 'First Invention', icon: 'rocket', how: 'Finish your first mission.' },
  { id: 'planner', title: 'Master Planner', icon: 'sparkle', how: 'Sketch your idea before you build.' },
  { id: 'never-give-up', title: 'Never Give Up', icon: 'climber', how: 'A try did not work, and you kept testing.' },
  { id: 'perfect', title: 'Perfect Five', icon: 'star', how: 'All 5 tries worked.' },
  { id: 'speedy', title: 'Beat the Clock', icon: 'fire', how: 'Finish building before the timer ends.' },
  { id: 'twist', title: 'Twist Tamer', icon: 'shield', how: 'Take a twist card and test again.' },
  { id: 'team', title: 'Team Player', icon: 'team', how: 'Finish a Build Battle.' },
  { id: 'regular', title: 'Lab Regular', icon: 'trophy', how: 'Finish 5 missions.' }
];

var LAB_XP = { built: 10, tested: 10, improved: 10, badge: 5 };
var LAB_SHELF_LIMIT = 24; // My Workshop keeps the newest 24 inventions

function labBadge(id) {
  for (var i = 0; i < LAB_BADGES.length; i++) {
    if (LAB_BADGES[i].id === id) return LAB_BADGES[i];
  }
  return null;
}

// Which rank some XP gives, and how far it is to the next one
function labRankFor(xp) {
  var index = 0;
  for (var i = 0; i < LAB_RANKS.length; i++) {
    if (xp >= LAB_RANKS[i].xp) index = i;
  }
  var next = LAB_RANKS[index + 1] || null;
  var from = LAB_RANKS[index].xp;
  var pct = next ? Math.round(((xp - from) / (next.xp - from)) * 100) : 100;
  return { index: index, name: LAB_RANKS[index].name, next: next, pct: Math.max(0, Math.min(100, pct)) };
}

// ----- The workshop save (this browser only, one per child profile) -----
// It keeps XP, badges, and the AI drawings of finished inventions. Never photos or sketches.
function labSaveKey(user) {
  return 'kidventure-lab-' + String((user && (user.profileId || user.username)) || 'guest');
}

function loadLabSave(user) {
  var empty = { xp: 0, missions: 0, badges: [], shelf: [] };
  try {
    var saved = JSON.parse(localStorage.getItem(labSaveKey(user)) || 'null');
    if (!saved || typeof saved !== 'object') return empty;
    var badges = Array.isArray(saved.badges) ? saved.badges.filter(function (id) { return !!labBadge(id); }) : [];
    var shelf = [];
    (Array.isArray(saved.shelf) ? saved.shelf : []).forEach(function (item) {
      var shapes = item && cleanShapes(item.shapes, LAB_MAX_SHAPES); // checked again, as if the AI had just sent it
      if (shapes && shapes.length) {
        shelf.push({
          name: String(item.name || 'My Invention').slice(0, 30),
          client: ANIMATION_AVATARS.indexOf(item.client) !== -1 ? item.client : 'bunny',
          stars: Math.max(0, Math.min(3, Number(item.stars) || 0)),
          shapes: shapes
        });
      }
    });
    return {
      xp: Math.max(0, Math.min(99999, Number(saved.xp) || 0)),
      missions: Math.max(0, Math.min(9999, Number(saved.missions) || 0)),
      badges: badges,
      shelf: shelf.slice(-LAB_SHELF_LIMIT)
      // the background is not kept: every new visit starts with the default one
    };
  } catch (err) {
    return empty;
  }
}

// ===== Resume: the mission in progress, kept on this device only =====
// Never saved: sketches, photos and the child's own typed or spoken words. Cleared when the mission is finished.
var LAB_RESUME_DAYS = 14;

function labResumeKey(user) {
  return labSaveKey(user) + '-resume';
}

function storeLabResume(user, data) {
  try { localStorage.setItem(labResumeKey(user), JSON.stringify(data)); } catch (err) { /* private mode: no resume */ }
}

function loadLabResumeRaw(user) {
  try {
    var data = JSON.parse(localStorage.getItem(labResumeKey(user)) || 'null');
    if (!data || typeof data !== 'object' || data.v !== 1) return null;
    if (!(Date.now() - Number(data.savedAt) < LAB_RESUME_DAYS * 24 * 3600 * 1000)) return null; // too old
    return data;
  } catch (err) {
    return null;
  }
}

function clearLabResume(user) {
  try { localStorage.removeItem(labResumeKey(user)); } catch (err) { /* nothing to clear */ }
}

function storeLabSave(user, save) {
  try {
    save.shelf = save.shelf.slice(-LAB_SHELF_LIMIT);
    localStorage.setItem(labSaveKey(user), JSON.stringify(save));
    return true;
  } catch (err) {
    return false;
  }
}

// ----- Small drawings -----
function labStarSvg(filled, size) {
  var s = size || 34;
  return '<svg class="lab-star' + (filled ? ' is-on' : '') + '" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z" fill="' + (filled ? '#FFD84D' : '#FFFFFF') +
    '" stroke="#514168" stroke-width="1.8" stroke-linejoin="round"/>' +
    (filled ? '<path d="M8.6 9.6l1.4-.3" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>' : '') + '</svg>';
}

function labAvatar(name, className) {
  if (name === 'hoot') return '<img src="./images/hoot-owl.svg" alt="" class="' + (className || '') + '" />'; // Hoot the owl, on the Lab home
  var safe = ANIMATION_AVATARS.indexOf(name) !== -1 ? name : 'bunny';
  return '<img src="./images/avatar-' + safe + '.svg" alt="" class="' + (className || '') + '" />';
}

// A material card picture: one of our ready drawings when the name matches, or a little craft box
var LAB_MYSTERY_ART =
  '<svg viewBox="0 0 100 100" aria-hidden="true">' + DRAW_SHADOW +
  '<path d="M18 40l32-14 32 14v40L50 94 18 80z" fill="#FFD0A8" ' + DRAW_INK + '/>' +
  '<path d="M18 40l32 14 32-14M50 54v40" fill="none" ' + DRAW_INK + '/>' +
  '<path d="M34 33l32 14v12" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".8"/>' +
  '<circle cx="74" cy="22" r="5" fill="#FFE58F" ' + DRAW_INK + '/><path d="M82 12l3-3M86 22h4" ' + DRAW_INK + '/></svg>';


// The power dots on an invention card (2 to 4 out of 4, so every invention is good at something)
function labPowerDots(level) {
  var html = '';
  for (var i = 1; i <= 4; i++) html += '<span class="lab-dot' + (i <= level ? ' is-on' : '') + '"></span>';
  return '<span class="lab-dots" aria-label="' + level + ' out of 4">' + html + '</span>';
}

// ----- Drawing the child's real invention -----
// The AI looks at the photo and lists every part it sees: what it is, its colour and where it is in the photo
// (0 to 1000). Each part is drawn in that same place and size, so the picture matches the photo.
// ratio is the photo's width divided by its height, so nothing gets stretched.
var LAB_MAX_PARTS = 18;
function labPartsToShapes(parts, ratio) {
  if (!Array.isArray(parts)) return null;
  var wide = ratio > 0 ? Math.max(0.3, Math.min(3, ratio)) : 1;
  function num(v) { var n = Number(v); return v !== null && v !== '' && isFinite(n) ? Math.max(0, Math.min(1000, n)) : null; }
  function points(list) {
    if (!Array.isArray(list)) return [];
    var ok = list.map(function (p) { return Array.isArray(p) ? [num(p[0]), num(p[1])] : [null, null]; })
      .filter(function (p) { return p[0] !== null && p[1] !== null; }).map(function (p) { return [p[0] * wide, p[1]]; });
    if (ok.length <= 20) return ok;
    return Array.from({ length: 20 }, function (x, i) { return ok[Math.floor(i * ok.length / 20)]; });
  }
  var clean = [];
  parts.slice(0, LAB_MAX_PARTS).forEach(function (p) {
    if (!p || typeof p !== 'object') return;
    var pts = points(p.outline);
    var box = Array.isArray(p.box) && p.box.length === 4 ? p.box.map(num) : null; // [top, left, bottom, right]
    var area = box && box.indexOf(null) === -1 && box[2] - box[0] >= 8 && box[3] - box[1] >= 8
      ? [box[1] * wide, box[0], box[3] * wide, box[2]] : null;
    if (!area && pts.length >= 2) {
      var xs = pts.map(function (q) { return q[0]; }), ys = pts.map(function (q) { return q[1]; });
      area = [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
    }
    if (area) clean.push({ kind: String(p.kind || '').toLowerCase(), color: p.color, color2: p.color2, open: p.open, area: area, pts: pts });
  });
  if (!clean.length) return null;
  var left = Math.min.apply(null, clean.map(function (c) { return c.area[0]; })), top = Math.min.apply(null, clean.map(function (c) { return c.area[1]; }));
  var right = Math.max.apply(null, clean.map(function (c) { return c.area[2]; })), bottom = Math.max.apply(null, clean.map(function (c) { return c.area[3]; }));
  var k = 96 / Math.max(right - left, bottom - top, 1);
  function X(v) { return 2 + (v - left) * k; }
  function Y(v) { return 2 + (v - top) * k; }
  return clean.map(function (c) {
    var pts = c.pts.map(function (q) { return [X(q[0]), Y(q[1])]; });
    if (c.kind === 'line' && pts.length >= 2) return { s: 'line', color: c.color, points: pts.slice(0, 10), width: 5 };
    var spot = { color: c.color, color2: c.color2, open: c.open, x: X(c.area[0]), y: Y(c.area[1]), w: (c.area[2] - c.area[0]) * k, h: (c.area[3] - c.area[1]) * k };
    if (KIT_THINGS.indexOf(c.kind) !== -1) { spot.s = c.kind; return spot; }
    if (pts.length >= 3) return { s: 'poly', color: c.color, points: pts };
    if (c.kind === 'round') return { s: 'ellipse', color: c.color, x: spot.x + spot.w / 2, y: spot.y + spot.h / 2, rx: spot.w / 2, ry: spot.h / 2 };
    spot.s = 'rect'; spot.round = 1;
    return spot;
  });
}

// Does the list of parts include at least one of the things seen in the photo? (If not, the AI drew something else.)
function labPartsMatch(parts, things) {
  if (!Array.isArray(parts) || !parts.length) return false;
  var last = function (name) { return String(name || '').toLowerCase().replace(/[^a-z ]/g, ' ').trim().split(/ +/).pop().replace(/(es|s)$/, ''); };
  var words = things.map(last).filter(Boolean);
  if (!words.length) return true;
  var seen = parts.map(function (p) { return p ? (String(p.name || '') + ' ' + String(p.kind || '')).toLowerCase() : ''; }).join(' ');
  return words.some(function (word) { return seen.indexOf(word) !== -1; });
}

// ----- Hoot in the Lab: the owl with one short line in a speech bubble -----
function labHootHtml(text, extraClass) {
  return '<div class="lab-hoot' + (extraClass ? ' ' + extraClass : '') + '">' +
    '<img src="./images/hoot-owl.svg" alt="Hoot the Owl" class="lab-hoot-img" />' +
    '<p class="lab-hoot-bubble" aria-live="polite">' + makeTextSafe(text) + '</p></div>';
}

// Picks Hoot's next line for a moment (a shuffled bag, so it doesn't repeat) and says it out loud
function labLine(key) {
  var list = HOOT_LAB_LINES[key] || [''];
  var line = hootReadyLineNext('lab-' + key, list);
  var following = hootBagPeek('lab-' + key, list);
  if (!isHootClipReady(following)) loadHootClip(following, '', 'Superstar'); // ready for next time
  return line;
}

// Gets Hoot's next lines ready before the child taps, so he answers right away
var LAB_NEXT_LINES = {
  home: ['labHello'], teams: ['labHello'], loading: ['labHello', 'labDrumroll'],
  mission: ['labMaterials'], materials: ['labPlan'], plan: ['labBuild'], build: ['labTest', 'labHalfway', 'labTimeUp'],
  test: ['labWorked', 'labMissed', 'labTarget', 'labFixIt', 'labShow'], show: ['labDrumroll'],
  reveal: ['labTwist', 'labDone'], twist: ['labBuild', 'labDone'], 'battle-result': ['labShow']
};
var LAB_NEXT_BATTLE_LINES = {
  teams: ['labHello', 'labBattle'], plan: ['labNextTeam', 'labBattleRace'], build: ['labFirstDone', 'labBothDone', 'labBattleTest'],
  test: ['labWorked', 'labMissed', 'labDrumroll', 'labBattleEnd']
};
function labGetNextLinesReady(step, battle, extra) {
  var keys = (battle && LAB_NEXT_BATTLE_LINES[step]) || LAB_NEXT_LINES[step] || [];
  var items = (extra || []).concat(keys.map(function (key) {
    return { text: hootBagPeek('lab-' + key, HOOT_LAB_LINES[key]), token: '', player: 'Superstar' };
  }));
  preloadHootVoice(items);
}

function labSay(text, token) {
  if (!text) return;
  // Hoot's short lines answer a tap: on time, or not at all (the words are in the bubble)
  try { hootSay(text, token || '', '', isHootFixedLine(text) ? 2500 : 0); } catch (err) { /* the words still show in the bubble */ }
}

// Puts a new line in the Hoot bubble on the page (and says it)
function labHootSays(box, text, token) {
  var bubble = box && box.querySelector('.lab-hoot-bubble');
  if (bubble) bubble.textContent = text;
  labSay(text, token);
}

// ----- Hand-drawn step icons that move (each one its own little dance) and wiggle when tapped -----
// Same outline style as Hoot's other drawings: purple ink, soft pastel fills. Never keyboard emojis.
var LAB_ICONS = {
  mission: '<path d="M3.5 7.5h17v11h-17z" fill="#FFF3D6"/><path d="M3.5 7.5l8.5 6.5 8.5-6.5"/><circle cx="12" cy="14" r="2.6" fill="#FF8CB8"/><path d="M11 13.6l.8.8 1.4-1.6" stroke="#FFFFFF" stroke-width="1.2"/>',
  plan: '<path d="M4 20.5h16" stroke-dasharray="1.5 2.5"/><path d="M6 17l2.6-.6L18.4 6.6l-2-2L6.6 14.4z" fill="#FFD54F"/><path d="M15.6 5.4l2 2" /><path d="M6 17l.6-2.6 2 2z" fill="#514168"/><path d="M16.4 4.6l1-1 2 2-1 1z" fill="#FF8CB8"/>',
  build: '<rect x="4" y="13" width="7.5" height="7" rx="1.4" fill="#A9D9FA"/><rect x="12.5" y="13" width="7.5" height="7" rx="1.4" fill="#A7E8C6"/><rect x="8.2" y="5.5" width="7.5" height="7" rx="1.4" fill="#FFB8C8"/><circle cx="12" cy="9" r="1" fill="#514168" stroke="none"/>',
  test: '<rect x="5" y="4.5" width="14" height="16" rx="2.4" fill="#FFFFFF"/><path d="M9 4.5V3h6v1.5" fill="#C9B6F2"/><path d="M8.4 12.4l2.4 2.4 4.8-5.2" stroke="#3DB86B" stroke-width="2"/>',
  show: '<path d="M12 3.4l2.5 5.2 5.6.7-4.1 3.9 1.1 5.6L12 16.1l-5.1 2.7 1.1-5.6-4.1-3.9 5.6-.7z" fill="#FFE07A"/><path d="M19.5 3v3M18 4.5h3M4 16.5v3M2.5 18h3" stroke="#FF8CB8"/>',
  improve: '<path d="M12 2.8c3 2.3 4.3 6.1 3.4 10.6H8.6C7.7 8.9 9 5.1 12 2.8z" fill="#A9D9FA"/><circle cx="12" cy="8.4" r="1.7" fill="#FFFFFF"/><path d="M8.6 11.2l-2.4 2.9.4 2.4 2.6-1.6M15.4 11.2l2.4 2.9-.4 2.4-2.6-1.6" fill="#FF8CB8"/><path d="M10.1 15.4c-.2 1.9.5 3.5 1.9 5 1.4-1.5 2.1-3.1 1.9-5" fill="#FFD54F"/>',
  done: '<path d="M8 2.8h3l1.6 6.2h-3.2zM16 2.8h-3l-1.6 6.2h3.2z" fill="#FF8CB8"/><circle cx="12" cy="14.4" r="5.4" fill="#FFD54F"/><path d="M12 11.6l.9 1.8 2 .2-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.2z" fill="#FFF6D6"/>',
  team: '<circle cx="8.4" cy="8" r="2.8" fill="#A9D9FA"/><circle cx="15.6" cy="8" r="2.8" fill="#FFB8C8"/><path d="M3.8 19.2c.2-3.6 2.2-5.8 4.6-5.8s4.4 2.2 4.6 5.8z" fill="#A9D9FA"/><path d="M11 19.2c.2-3.6 2.2-5.8 4.6-5.8s4.4 2.2 4.6 5.8z" fill="#FFB8C8"/>',
  music: '<path d="M9 17.5V6l10-2.5v11"/><ellipse cx="6.6" cy="17.6" rx="2.6" ry="2" fill="#FF8CB8"/><ellipse cx="16.6" cy="14.6" rx="2.6" ry="2" fill="#A9D9FA"/><path d="M9 9.5l10-2.5" stroke-width="2"/>',
  shelf: '<path d="M3 20.5h18M3 12.5h18"/><rect x="5" y="7" width="4" height="5.5" rx="1" fill="#A7E8C6"/><path d="M11 12.5l2-6 2 6z" fill="#FFB8C8"/><circle cx="18" cy="15.8" r="2.2" fill="#FFE07A"/><rect x="5.5" y="15" width="7" height="5.5" rx="1" fill="#A9D9FA"/>'
};
var LAB_STAGE_ICON = { Mission: 'mission', Plan: 'plan', Build: 'build', Test: 'test', Show: 'show', Improve: 'improve' };

function labIcon(name, extraClass) {
  return '<span class="lab-icon lab-icon-' + name + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="#514168" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (LAB_ICONS[name] || LAB_ICONS.show) + '</svg></span>';
}

// Tapping any step icon makes it wiggle with a little hop sound
document.addEventListener('click', function (event) {
  var icon = event.target.closest && event.target.closest('.lab-icon');
  if (!icon) return;
  icon.classList.remove('is-wiggle');
  void icon.offsetWidth; // restart the wiggle
  icon.classList.add('is-wiggle');
  playHootSound('hop');
});

// ----- The stage bar along the top of a mission -----
var LAB_STAGES = ['Mission', 'Plan', 'Build', 'Test', 'Show', 'Improve'];

function labStageBar(current) {
  var at = current === 'Done' ? LAB_STAGES.length : LAB_STAGES.indexOf(current); // 'Done': every step is ticked
  var html = '<ol class="lab-stages" aria-label="Mission steps">';
  for (var i = 0; i < LAB_STAGES.length; i++) {
    var cls = i === at ? ' is-now' : i < at ? ' is-done' : '';
    html += '<li class="lab-stage' + cls + '"' + (i === at ? ' aria-current="step"' : '') + '>' + labIcon(LAB_STAGE_ICON[LAB_STAGES[i]], 'lab-icon-small') + LAB_STAGES[i] + '</li>';
  }
  return html + '</ol>';
}

// ===== The sketch pad =====
// A paper pad in the Kidventure style (cream paper, purple ink border, dotted blueprint grid).
// The toolbar above holds colours, brush sizes, tools, and stamps of our own Kidventure drawings
// (the mission's materials, so kids can place real parts in their plan). "Both sides" mode copies every
// line to the other half. The drawing stays on this device and is never sent.
var PAD_W = 400, PAD_H = 260;
var PAD_SHAPE = 'M18 4H382Q396 4 396 18V242Q396 256 382 256H18Q4 256 4 242V18Q4 4 18 4Z';
var PAD_COLORS = [
  { name: 'Purple ink', value: '#514168' }, { name: 'Red', value: '#E0475F' }, { name: 'Pink', value: '#FF7FB0' },
  { name: 'Orange', value: '#FF9536' }, { name: 'Yellow', value: '#FFD23F' }, { name: 'Lime', value: '#9BD94A' },
  { name: 'Green', value: '#3DB86B' }, { name: 'Teal', value: '#2BBBAD' }, { name: 'Sky blue', value: '#5DB4F5' },
  { name: 'Blue', value: '#3D6FE0' }, { name: 'Violet', value: '#9B6BF2' }, { name: 'Brown', value: '#A8703F' },
  { name: 'Grey', value: '#8C8A99' }, { name: 'White', value: '#FFFFFF' }, { name: 'Rainbow', value: 'rainbow' }
];
var PAD_SIZES = [{ name: 'Thin', value: 3 }, { name: 'Medium', value: 7 }, { name: 'Thick', value: 14 }];
var PAD_ICON = {
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
  eraser: '<path d="M8 20h12M5 15l9-9 5 5-8 8H8z"/>',
  arrow: '<path d="M5 19L18 6M10 6h8v8"/>',
  mirror: '<path d="M12 3v18" stroke-dasharray="2 2.5"/><path d="M9 7L4 12l5 5zM15 7l5 5-5 5z"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  clear: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
  tidy: '<path d="M4 20L15 9"/><path d="M15 9l2-2"/><path d="M18 3v3M16.5 4.5h3M7 4v2M6 5h2M20 13v2M19 14h2"/>'
};

// ===== Magic tidy: cleans up a child's wobbly line right here on the device =====
// Near-straight lines become straight, wobbly circles, boxes and triangles snap to neat shapes,
// and every other line is smoothed so it looks calm and confident.
function tidyDistance(p, a, b) {
  var dx = b[0] - a[0], dy = b[1] - a[1], len = dx * dx + dy * dy;
  if (!len) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  var t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}
// Keeps only the points that matter (the Ramer-Douglas-Peucker method)
function tidySimplify(pts, eps) {
  if (pts.length < 3) return pts.slice();
  var far = 0, at = 0;
  for (var i = 1; i < pts.length - 1; i++) {
    var d = tidyDistance(pts[i], pts[0], pts[pts.length - 1]);
    if (d > far) { far = d; at = i; }
  }
  if (far <= eps) return [pts[0], pts[pts.length - 1]];
  var left = tidySimplify(pts.slice(0, at + 1), eps), right = tidySimplify(pts.slice(at), eps);
  return left.slice(0, -1).concat(right);
}
// Rounds off corners a little at a time (Chaikin's method), which makes a line smooth
function tidySmooth(pts, rounds) {
  for (var r = 0; r < rounds && pts.length > 2; r++) {
    var out = [pts[0]];
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1];
      out.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    out.push(pts[pts.length - 1]);
    pts = out;
  }
  return pts;
}
function tidyLength(pts) {
  var total = 0;
  for (var i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return total;
}
// A straight line that is almost flat or almost upright snaps to exactly flat or upright
function tidySnapLine(a, b) {
  var dx = b[0] - a[0], dy = b[1] - a[1];
  if (Math.abs(dy) < Math.abs(dx) * 0.14) return [a, [b[0], a[1]]];
  if (Math.abs(dx) < Math.abs(dy) * 0.14) return [a, [a[0], b[1]]];
  return [a, b];
}
function tidyStroke(pts) {
  if (!pts || pts.length < 4) return pts;
  var length = tidyLength(pts);
  var first = pts[0], last = pts[pts.length - 1];
  if (length < 14) return pts;
  // 1. a straight line
  var far = 0;
  pts.forEach(function (p) { far = Math.max(far, tidyDistance(p, first, last)); });
  if (far < Math.max(4, length * 0.05)) return tidySnapLine(first, last);
  // 2. a closed shape: the line ends near where it started
  var gap = Math.hypot(last[0] - first[0], last[1] - first[1]);
  if (length > 50 && gap < length * 0.2) {
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    pts.forEach(function (p) { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); });
    var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2, rx = (maxX - minX) / 2, ry = (maxY - minY) / 2;
    // a circle (or an oval): every point is about the same distance from the middle (a box's corners stick out)
    var spread = 0, near = Infinity, out = 0;
    pts.forEach(function (p) {
      var d = Math.hypot((p[0] - cx) / (rx || 1), (p[1] - cy) / (ry || 1));
      spread += Math.abs(d - 1); near = Math.min(near, d); out = Math.max(out, d);
    });
    if (spread / pts.length < 0.12 && out - near < 0.3) {
      if (rx / (ry || 1) > 0.82 && rx / (ry || 1) < 1.22) rx = ry = (rx + ry) / 2;
      var ring = [];
      for (var k = 0; k <= 48; k++) ring.push([cx + rx * Math.cos(k / 48 * 6.2832), cy + ry * Math.sin(k / 48 * 6.2832)]);
      return ring;
    }
    var corners = tidySimplify(pts.concat([first]), length * 0.07);
    if (corners.length >= 2 && Math.hypot(corners[corners.length - 1][0] - corners[0][0], corners[corners.length - 1][1] - corners[0][1]) < length * 0.2) corners.pop();
    // a box: 4 corners, drawn neat and square
    if (corners.length === 4) return [[minX, minY], [maxX, minY], [maxX, maxY], [minX, maxY], [minX, minY]];
    // a triangle: 3 corners
    if (corners.length === 3) return corners.concat([corners[0]]);
  }
  // 3. any other line: fewer wobbles, then smooth curves
  return tidySmooth(tidySimplify(pts, 2.2), 3);
}

// Little extra stickers in the same hand-drawn style (purple outline, soft fill)
var PAD_STICKERS = {
  star: '<path d="M50 10l12 25 27 3-20 19 6 27-25-14-25 14 6-27-20-19 27-3z" fill="#FFE07A" ' + DRAW_INK + '/><path d="M38 40l5-1" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
  heart: '<path d="M50 88C24 70 10 54 12 36c1-13 11-22 23-21 7 .5 12 4 15 10 3-6 8-9.5 15-10 12-1 22 8 23 21 2 18-12 34-38 52z" fill="#FF8CB8" ' + DRAW_INK + '/><path d="M26 34c1-5 4-8 9-9" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none"/>',
  flower: '<g ' + DRAW_INK + ' fill="#FFB8D8"><circle cx="50" cy="26" r="15"/><circle cx="74" cy="44" r="15"/><circle cx="65" cy="72" r="15"/><circle cx="35" cy="72" r="15"/><circle cx="26" cy="44" r="15"/></g><circle cx="50" cy="52" r="12" fill="#FFE07A" ' + DRAW_INK + '/>'
};

function padIcon(name) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + PAD_ICON[name] + '</svg>';
}

// Which of our ready drawings fits a material name ('' when none does)
function labMaterialKey(name) {
  var text = String(name || '').toLowerCase();
  // two-word names first ("egg carton", "toilet paper"), then the last word ("paper cups" is cups), then any word
  for (var k in DRAWING_WORDS) {
    if (DRAWING_WORDS[k].some(function (w) { return w.indexOf(' ') !== -1 && text.indexOf(w) !== -1; })) return k;
  }
  var words = text.split(/\s+/);
  return pickDrawing({ name: words[words.length - 1] }) || pickDrawing({ name: text });
}

function labMaterialArt(name) {
  var key = labMaterialKey(name);
  return key ? drawObjectSvg(key) : LAB_MYSTERY_ART;
}

// The SVG of one stamp (a ready drawing or a sticker), sized for drawing onto the canvas
function padStampSvg(id) {
  var body = PAD_STICKERS[id] || ANIMATION_DRAWINGS[id] || PAD_STICKERS.star;
  return '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">' + body + '</svg>';
}

// The pad's border, drawn on top so it always stays crisp
function padOutlineSvg() {
  return '<svg class="pad-outline" viewBox="0 0 ' + PAD_W + ' ' + PAD_H + '" aria-hidden="true">' +
    '<path d="' + PAD_SHAPE + '" fill="none" stroke="#514168" stroke-width="3.6"/>' +
    '<path d="M200 12V248" stroke="#514168" stroke-width="1.2" stroke-dasharray="3 6" opacity=".25"/>' +
    '</svg>';
}

// AI-drawn things (drawShapesSvg) keep the same outline thickness at any size. In a small picture
// (a stamp, the shelf) that thick outline covers the little parts like sparkles and dots, so here the
// outline shrinks with the picture like a normal drawing. thinner: 1 = normal, smaller = finer lines.
function labThinOutlines(svg, thinner) {
  var zoom = Number((svg.match(/scale\(([\d.]+)\)/) || [])[1]);
  if (!(zoom > 0)) return svg;
  return svg.replace(/stroke-width="([\d.]+)"([^>]*?) vector-effect="non-scaling-stroke"/g, function (all, width, between) {
    return 'stroke-width="' + (Number(width) * thinner / zoom).toFixed(2) + '"' + between;
  });
}

// An AI-drawn invention for a small spot like the workshop shelf: finer outlines so every part shows
function labSmallShapesSvg(shapes) {
  return labThinOutlines(drawShapesSvg(shapes), 0.7);
}

// The stamps for this mission: the client, the client's own things, the secret materials, then stickers.
// Each stamp is { id, label, src (a picture the canvas can draw), html (the button picture) }.
function padStampList(opts) {
  var list = [];
  function add(id, label, svg, src) {
    if (list.some(function (st) { return st.id === id; })) return;
    // the canvas needs a picture with a size, so we give the <svg> exactly one width and height
    // (writing them twice makes the picture broken and the stamp would draw nothing)
    var full = svg ? svg.replace(/<svg\b[^>]*>/, function (tag) {
      return tag.replace(/\s(width|height)="[^"]*"/g, '').replace('<svg', '<svg width="100" height="100"');
    }) : '';
    full = labThinOutlines(full, 1);
    list.push({ id: id, label: label, src: src || 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(full), html: full || '<img src="' + src + '" alt="" />' });
  }
  if (opts.client && ANIMATION_AVATARS.indexOf(opts.client) !== -1) add('client', opts.client, '', './images/avatar-' + opts.client + '.svg');
  (opts.props || []).forEach(function (prop, i) {
    if (prop.drawing && ANIMATION_DRAWINGS[prop.drawing] !== undefined) add(prop.drawing, prop.name || prop.drawing, padStampSvg(prop.drawing));
    else if (prop.shapes) add('prop' + i, prop.name || 'thing', drawShapesSvg(prop.shapes));
  });
  (opts.materials || []).concat(['paper', 'box']).forEach(function (name) {
    var key = ANIMATION_DRAWINGS[name] !== undefined ? name : labMaterialKey(name);
    if (key && list.length < 7) add(key, name, padStampSvg(key));
  });
  ['star', 'heart', 'flower'].forEach(function (id) { if (list.length < 9) add(id, id, padStampSvg(id)); });
  return list;
}

// Builds the sketch pad inside box. opts: { materials, client, props } (they become stamps).
// Returns { hasDrawing(), stop() }.
function setupButterflyPad(box, opts) {
  opts = opts || {};
  var stampList = padStampList(opts);
  var stamps = stampList.map(function (st) { return st.id; });
  var state = { color: '#514168', size: 7, tool: 'pen', stamp: stamps[0], mirror: false, tidy: true, ops: [], drawing: null, draggingStamp: null, hue: 0 };

  var stampImages = {};
  stampList.forEach(function (st) {
    var img = new Image();
    img.onload = function () { redraw(); };
    img.src = st.src;
    stampImages[st.id] = img;
  });

  var colorButtons = PAD_COLORS.map(function (c, i) {
    var swatch = c.value === 'rainbow' ? 'background:conic-gradient(#E0475F,#FFD23F,#3DB86B,#5DB4F5,#9B6BF2,#E0475F)' : 'background:' + c.value;
    return '<button type="button" class="pad-color' + (i === 0 ? ' is-on' : '') + '" data-pad-color="' + c.value + '" aria-label="' + c.name + '" aria-pressed="' + (i === 0) + '" style="' + swatch + '"></button>';
  }).join('');
  var sizeButtons = PAD_SIZES.map(function (s) {
    return '<button type="button" class="pad-size' + (s.value === 7 ? ' is-on' : '') + '" data-pad-size="' + s.value + '" aria-label="' + s.name + ' brush" aria-pressed="' + (s.value === 7) + '"><span style="width:' + (s.value + 4) + 'px;height:' + (s.value + 4) + 'px"></span></button>';
  }).join('');
  var toolButtons = [['pen', 'Pen'], ['eraser', 'Eraser'], ['arrow', 'Arrow']].map(function (t) {
    return '<button type="button" class="pad-tool' + (t[0] === 'pen' ? ' is-on' : '') + '" data-pad-tool="' + t[0] + '" aria-pressed="' + (t[0] === 'pen') + '">' + padIcon(t[0]) + '<span>' + t[1] + '</span></button>';
  }).join('') + '<button type="button" class="pad-tool" data-pad-mirror aria-pressed="false" title="Draw on one side and it copies onto the other side">' + padIcon('mirror') + '<span>Both sides</span></button>';
  var stampButtons = stampList.map(function (st) {
    return '<button type="button" class="pad-stamp" data-pad-stamp="' + st.id + '" aria-label="' + makeTextSafe(st.label) + ' stamp" aria-pressed="false">' + st.html + '</button>';
  }).join('');

  box.innerHTML =
    '<div class="pad">' +
    '<div class="pad-toolbar">' +
    '<div class="pad-group" role="group" aria-label="Colours"><p class="pad-label">Colours</p><div class="pad-colors">' + colorButtons + '</div></div>' +
    '<div class="pad-group" role="group" aria-label="Brush size"><p class="pad-label">Brush</p><div class="pad-sizes">' + sizeButtons + '</div></div>' +
    '<div class="pad-group" role="group" aria-label="Tools"><p class="pad-label">Tools</p><div class="pad-tools">' + toolButtons + '</div></div>' +
    '<div class="pad-group" role="group" aria-label="Stamps"><p class="pad-label">Stamps</p><div class="pad-stamps">' + stampButtons + '</div></div>' +
    '<div class="pad-group pad-group-end"><button type="button" class="pad-tool pad-tidy is-on" data-pad-tidy aria-pressed="true">' + padIcon('tidy') + '<span>Magic tidy</span></button>' +
    '<button type="button" class="pad-tool" data-pad-undo>' + padIcon('undo') + '<span>Undo</span></button>' +
    '<button type="button" class="pad-tool" data-pad-clear>' + padIcon('clear') + '<span>Clear</span></button></div>' +
    '</div>' +
    '<div class="pad-paper">' +
    '<canvas class="pad-canvas" role="img" aria-label="Your sketch pad. Draw your idea here."></canvas>' +
    padOutlineSvg() +
    '</div>' +
    '<p class="pad-private">' + (opts.privateNote || 'Hoot looks at your sketch to make your test model. It is never saved.') + '</p>' +
    '</div>';

  var paper = box.querySelector('.pad-paper');
  var canvas = box.querySelector('.pad-canvas');
  var ctx = canvas.getContext('2d');
  var padPath = null; // the pad's shape, in pad units (400 x 260)
  var ink = document.createElement('canvas'); // the child's lines live on their own layer, so the eraser shows the wings again
  var inkCtx = ink.getContext('2d');
  var scale = 1;

  function makePadPath() {
    return new Path2D(PAD_SHAPE);
  }

  // cream paper with a soft dotted blueprint grid
  function paintPaper(c) {
    c.fillStyle = '#FFFCF5';
    c.fill(padPath);
    c.save();
    c.clip(padPath);
    c.fillStyle = 'rgba(81,65,104,.16)';
    for (var x = 14; x < PAD_W; x += 16) {
      for (var y = 14; y < PAD_H; y += 16) { c.beginPath(); c.arc(x, y, 1.1, 0, 6.3); c.fill(); }
    }
    c.restore();
  }

  function colorAt(op, i) {
    return op.color === 'rainbow' ? 'hsl(' + ((op.hue + i * 9) % 360) + ',85%,58%)' : op.color;
  }

  function strokeLine(c, op, pts) {
    c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = op.size;
    c.globalCompositeOperation = op.erase ? 'destination-out' : 'source-over';
    if (op.color === 'rainbow' && !op.erase) {
      for (var i = 1; i < pts.length; i++) {
        c.strokeStyle = colorAt(op, i);
        c.beginPath(); c.moveTo(pts[i - 1][0], pts[i - 1][1]); c.lineTo(pts[i][0], pts[i][1]); c.stroke();
      }
    } else {
      c.strokeStyle = op.erase ? '#000' : op.color;
      c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
      for (var j = 1; j < pts.length; j++) c.lineTo(pts[j][0], pts[j][1]);
      if (pts.length === 1) c.lineTo(pts[0][0] + 0.1, pts[0][1]);
      c.stroke();
    }
    c.globalCompositeOperation = 'source-over';
  }

  function arrowHead(c, op, x1, y1, x2, y2) {
    var angle = Math.atan2(y2 - y1, x2 - x1), len = 10 + op.size * 1.4;
    c.strokeStyle = colorAt(op, 0); c.lineWidth = op.size; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.moveTo(x2 - len * Math.cos(angle - 0.5), y2 - len * Math.sin(angle - 0.5)); c.lineTo(x2, y2);
    c.lineTo(x2 - len * Math.cos(angle + 0.5), y2 - len * Math.sin(angle + 0.5));
    c.stroke();
  }

  function stampSize(op) {
    return 34 + op.size * 2.4;
  }

  function stampAt(c, op, x, y) {
    var img = stampImages[op.stamp];
    if (!img || !img.complete || !img.naturalWidth) return; // drawn as soon as it has loaded
    var size = stampSize(op);
    c.drawImage(img, x - size / 2, y - size / 2, size, size);
  }

  function drawOp(c, op) {
    var copies = op.mirror ? [false, true] : [false];
    copies.forEach(function (flip) {
      var mx = function (x) { return flip ? PAD_W - x : x; };
      // with Magic tidy on, finished pen lines use their cleaned-up points (the eraser stays exactly where it went)
      var pts = op.t === 'line' && state.tidy && op.clean && !op.erase ? op.clean : op.pts;
      if (op.t === 'line') strokeLine(c, op, pts.map(function (p) { return [mx(p[0]), p[1]]; }));
      else if (op.t === 'arrow') arrowHead(c, op, mx(op.x1), op.y1, mx(op.x2), op.y2);
      else if (op.t === 'stamp') stampAt(c, op, mx(op.x), op.y);
    });
  }

  function redraw() {
    if (!padPath) return;
    var w = canvas.width, h = canvas.height;
    ink.width = w; ink.height = h;
    inkCtx.setTransform(scale, 0, 0, scale, 0, 0);
    var start = 0;
    for (var i = state.ops.length - 1; i >= 0; i--) { if (state.ops[i].t === 'clear') { start = i + 1; break; } }
    for (var j = start; j < state.ops.length; j++) drawOp(inkCtx, state.ops[j]);
    if (state.drawing) drawOp(inkCtx, state.drawing);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    paintPaper(ctx);
    ctx.save();
    ctx.clip(padPath);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(ink, 0, 0);
    ctx.restore();
  }

  function resize() {
    var rect = paper.getBoundingClientRect();
    if (!rect.width) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.width * (PAD_H / PAD_W) * dpr);
    scale = canvas.width / PAD_W;
    redraw();
  }

  function padPoint(event) {
    var rect = canvas.getBoundingClientRect();
    return [((event.clientX - rect.left) / rect.width) * PAD_W, ((event.clientY - rect.top) / rect.height) * PAD_H];
  }

  function newOp(kind, point) {
    var op = { t: kind, color: state.color, size: state.size, mirror: state.mirror, hue: state.hue };
    state.hue = (state.hue + 47) % 360; // the next rainbow line starts on a new colour
    if (kind === 'line') { op.pts = [point]; op.erase = state.tool === 'eraser'; if (op.erase) op.size = state.size * 2.4; }
    if (kind === 'arrow') { op.x1 = op.x2 = point[0]; op.y1 = op.y2 = point[1]; }
    if (kind === 'stamp') { op.stamp = state.stamp; op.x = point[0]; op.y = point[1]; }
    return op;
  }

  function clampPad(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function hitStamp(point) {
    for (var i = state.ops.length - 1; i >= 0; i--) {
      var op = state.ops[i];
      if (op.t === 'clear') break;
      if (op.t !== 'stamp') continue;
      var half = stampSize(op) / 2 + 4;
      var copies = op.mirror ? [true, false] : [false];
      for (var k = 0; k < copies.length; k++) {
        var flip = copies[k];
        var sx = flip ? PAD_W - op.x : op.x;
        if (Math.abs(point[0] - sx) <= half && Math.abs(point[1] - op.y) <= half) {
          return { op: op, flip: flip, dx: point[0] - sx, dy: point[1] - op.y, moved: false };
        }
      }
    }
    return null;
  }

  function updatePadCursor(point) {
    if (state.draggingStamp) { canvas.style.cursor = 'grabbing'; return; }
    if (state.tool === 'stamp' && point && hitStamp(point)) { canvas.style.cursor = 'grab'; return; }
    canvas.style.cursor = state.tool === 'stamp' ? 'copy' : 'crosshair';
  }

  canvas.addEventListener('pointerdown', function (event) {
    event.preventDefault();
    var point = padPoint(event);
    try { canvas.setPointerCapture(event.pointerId); } catch (err) { /* older browsers */ }
    if (state.tool === 'stamp') {
      var hit = hitStamp(point);
      if (hit) {
        state.draggingStamp = hit;
        updatePadCursor(point);
        return;
      }
      var stampOp = newOp('stamp', point);
      state.ops.push(stampOp);
      state.draggingStamp = { op: stampOp, flip: false, dx: 0, dy: 0, moved: true };
      playHootSound('tap');
      redraw();
      updatePadCursor(point);
      if (opts.onChange) opts.onChange();
      return;
    }
    state.drawing = newOp(state.tool === 'arrow' ? 'arrow' : 'line', point);
    redraw();
  });
  canvas.addEventListener('pointermove', function (event) {
    var point = padPoint(event);
    if (state.draggingStamp) {
      var drag = state.draggingStamp;
      var newX = clampPad(point[0] - drag.dx, 14, PAD_W - 14);
      var newY = clampPad(point[1] - drag.dy, 14, PAD_H - 14);
      drag.op.x = drag.flip ? PAD_W - newX : newX;
      drag.op.y = newY;
      drag.moved = true;
      redraw();
      return;
    }
    if (!state.drawing) {
      updatePadCursor(point);
      return;
    }
    if (state.drawing.t === 'arrow') { state.drawing.x2 = point[0]; state.drawing.y2 = point[1]; }
    else state.drawing.pts.push(point);
    redraw();
  });
  function finish() {
    if (state.draggingStamp) {
      var moved = state.draggingStamp.moved;
      state.draggingStamp = null;
      updatePadCursor(null);
      if (moved && opts.onChange) opts.onChange();
      return;
    }
    if (!state.drawing) return;
    var op = state.drawing;
    state.drawing = null;
    var tiny = op.t === 'arrow' && Math.abs(op.x2 - op.x1) + Math.abs(op.y2 - op.y1) < 8;
    if (op.t === 'line' && !op.erase) op.clean = tidyStroke(op.pts);
    if (!tiny) state.ops.push(op);
    redraw();
    if (opts.onChange) opts.onChange();
  }
  canvas.addEventListener('pointerup', finish);
  canvas.addEventListener('pointercancel', finish);
  canvas.addEventListener('lostpointercapture', finish);

  function pressOnly(selector, button) {
    box.querySelectorAll(selector).forEach(function (b) {
      var on = b === button;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  box.addEventListener('click', function (event) {
    var b = event.target.closest('button');
    if (!b || !box.contains(b)) return;
    playHootSound('tap');
    if (b.hasAttribute('data-pad-color')) {
      state.color = b.getAttribute('data-pad-color');
      pressOnly('[data-pad-color]', b);
      if (state.tool === 'eraser') { state.tool = 'pen'; pressOnly('[data-pad-tool], [data-pad-stamp]', box.querySelector('[data-pad-tool="pen"]')); }
    } else if (b.hasAttribute('data-pad-size')) {
      state.size = Number(b.getAttribute('data-pad-size'));
      pressOnly('[data-pad-size]', b);
    } else if (b.hasAttribute('data-pad-tool')) {
      state.tool = b.getAttribute('data-pad-tool');
      pressOnly('[data-pad-tool], [data-pad-stamp]', b);
    } else if (b.hasAttribute('data-pad-stamp')) {
      state.tool = 'stamp';
      state.stamp = b.getAttribute('data-pad-stamp');
      pressOnly('[data-pad-tool], [data-pad-stamp]', b);
    } else if (b.hasAttribute('data-pad-mirror')) {
      state.mirror = !state.mirror;
      b.classList.toggle('is-on', state.mirror);
      b.setAttribute('aria-pressed', String(state.mirror));
    } else if (b.hasAttribute('data-pad-tidy')) {
      state.tidy = !state.tidy;
      b.classList.toggle('is-on', state.tidy);
      b.setAttribute('aria-pressed', String(state.tidy));
      paper.classList.remove('is-tidying'); void paper.offsetWidth; if (state.tidy) paper.classList.add('is-tidying');
      redraw();
    } else if (b.hasAttribute('data-pad-undo')) {
      state.ops.pop();
      redraw();
    } else if (b.hasAttribute('data-pad-clear')) {
      if (state.ops.length && state.ops[state.ops.length - 1].t !== 'clear') state.ops.push({ t: 'clear' }); // Undo brings it back
      redraw();
    }
    if (opts.onChange) opts.onChange();
  });

  padPath = makePadPath();
  var observer = window.ResizeObserver ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(paper); else window.addEventListener('resize', resize);
  resize();

  return {
    // true when something is drawn (after the last Clear)
    hasDrawing: function () {
      for (var i = state.ops.length - 1; i >= 0; i--) {
        if (state.ops[i].t === 'clear') return false;
        if (!state.ops[i].erase) return true;
      }
      return false;
    },
    // a picture of the sketch, kept in memory only: it is pinned on the workbench and Hoot uses it once to draw the test model (never saved)
    getImage: function () { try { return canvas.toDataURL('image/png'); } catch (err) { return ''; } },
    // Only the part with drawing on it (plus a little space), so a small sketch still looks big when it is pinned up
    getCroppedImage: function () {
      try {
        var w = canvas.width, h = canvas.height;
        var data = inkCtx.getImageData(0, 0, w, h).data; // the ink layer has only the drawing (the paper is on the canvas)
        var left = w, top = h, right = -1, bottom = -1;
        for (var y = 0; y < h; y += 2) {
          for (var x = 0; x < w; x += 2) {
            if (data[(y * w + x) * 4 + 3] > 20) {
              if (x < left) left = x; if (x > right) right = x;
              if (y < top) top = y; if (y > bottom) bottom = y;
            }
          }
        }
        if (right < 0) return '';
        var pad = Math.round(w * 0.03);
        left = Math.max(0, left - pad); top = Math.max(0, top - pad);
        right = Math.min(w, right + pad); bottom = Math.min(h, bottom + pad);
        var out = document.createElement('canvas');
        out.width = right - left; out.height = bottom - top;
        out.getContext('2d').drawImage(canvas, left, top, out.width, out.height, 0, 0, out.width, out.height);
        return out.toDataURL('image/png');
      } catch (err) { return ''; }
    },
    // Only the ink and stamps (transparent background, cropped to the drawing), so the exact sketch displays cleanly on the test stage and show stage
    getCroppedInkImage: function () {
      try {
        var w = canvas.width, h = canvas.height;
        var data = inkCtx.getImageData(0, 0, w, h).data;
        var left = w, top = h, right = -1, bottom = -1;
        for (var y = 0; y < h; y += 2) {
          for (var x = 0; x < w; x += 2) {
            if (data[(y * w + x) * 4 + 3] > 20) {
              if (x < left) left = x; if (x > right) right = x;
              if (y < top) top = y; if (y > bottom) bottom = y;
            }
          }
        }
        if (right < 0) return '';
        var pad = Math.round(Math.max(w, h) * 0.03);
        left = Math.max(0, left - pad); top = Math.max(0, top - pad);
        right = Math.min(w, right + pad); bottom = Math.min(h, bottom + pad);
        var out = document.createElement('canvas');
        out.width = Math.max(1, right - left); out.height = Math.max(1, bottom - top);
        out.getContext('2d').drawImage(ink, left, top, out.width, out.height, 0, 0, out.width, out.height);
        return out.toDataURL('image/png');
      } catch (err) { return ''; }
    },
    stop: function () { if (observer) observer.disconnect(); else window.removeEventListener('resize', resize); }
  };
}

// ===== The build timer: a ring that counts down, with optional music =====
// Returns { stop(), pause(), resume(), left() }. onHalf and onEnd are called once.
function startLabTimer(box, minutes, handlers) {
  var total = minutes * 60, left = total, paused = false, halfDone = false, ended = false;
  var ring = box.querySelector('.lab-ring-fill');
  var text = box.querySelector('.lab-timer-text');
  var CIRCLE = 2 * Math.PI * 42;
  function show() {
    var m = Math.floor(left / 60), s = left % 60;
    if (text) text.textContent = m + ':' + (s < 10 ? '0' : '') + s;
    if (ring) ring.setAttribute('stroke-dasharray', (CIRCLE * (left / total)).toFixed(1) + ' ' + CIRCLE.toFixed(1));
  }
  show();
  var handle = setInterval(function () {
    if (paused || ended) return;
    left = Math.max(0, left - 1);
    show();
    if (!halfDone && left <= total / 2) { halfDone = true; if (handlers.onHalf) handlers.onHalf(); }
    if (left > 0 && left <= 5) playHootSound('tick');
    if (left === 0) { ended = true; clearInterval(handle); if (handlers.onEnd) handlers.onEnd(); }
  }, 1000);
  return {
    stop: function () { ended = true; clearInterval(handle); },
    pause: function () { paused = true; },
    resume: function () { paused = false; },
    isPaused: function () { return paused; },
    left: function () { return left; }
  };
}

function labTimerHtml(minutes) {
  return '<div class="lab-timer" role="timer" aria-label="Build timer">' +
    '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#EADFF5" stroke-width="10"/>' +
    '<circle class="lab-ring-fill" cx="50" cy="50" r="42" fill="none" stroke="#FF9F45" stroke-width="10" stroke-linecap="round" transform="rotate(-90 50 50)"/>' +
    '<circle cx="50" cy="50" r="47.5" fill="none" stroke="#514168" stroke-width="1.4"/><circle cx="50" cy="50" r="36.5" fill="none" stroke="#514168" stroke-width="1.4"/></svg>' +
    '<div class="lab-timer-middle"><span class="lab-timer-text">' + minutes + ':00</span><span class="lab-timer-of">of ' + minutes + ' minutes</span></div></div>';
}

// ===== The test tracker: 5 tries, each one worked or not =====
function labTriesHtml(tries, total) {
  var html = '<ol class="lab-tries">';
  for (var i = 0; i < total; i++) {
    var t = tries[i];
    var cls = t === true ? ' is-ok' : t === false ? ' is-no' : i === tries.length ? ' is-next' : '';
    var label = t === true ? 'worked' : t === false ? 'did not work' : 'not tried yet';
    var inner = t === true
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10" fill="none" stroke="#514168" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : t === false
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="#514168" stroke-width="3.2" stroke-linecap="round"/></svg>'
        : '<span>' + (i + 1) + '</span>';
    html += '<li class="lab-try' + cls + '" aria-label="Try ' + (i + 1) + ': ' + label + '"><span class="lab-try-dot">' + inner + '</span><span class="lab-try-name">Try ' + (i + 1) + '</span></li>';
  }
  return html + '</ol>';
}

function labCountWorked(tries) {
  return tries.filter(function (t) { return t === true; }).length;
}

// ===== The Invention Show stage =====
var LAB_CURTAIN_SVG =
  '<svg class="show-curtain-art" viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden="true">' +
  '<path d="M0 0h200q-26 200 8 400H0z" fill="#F45D8C" stroke="#514168" stroke-width="4"/>' +
  '<path d="M40 0q-12 200 22 400M90 0q-16 200 14 400M140 0q-14 200 18 400" stroke="#D9457A" stroke-width="6" fill="none"/>' +
  '<path d="M150 0q-8 200 20 400" stroke="#FF92B6" stroke-width="5" fill="none"/></svg>';

// The two teams' animals for a Build Battle (the client is never on a team)
var LAB_TEAM_ANIMALS = ['bunny', 'fox', 'bear', 'cat', 'panda', 'frog', 'penguin', 'lion', 'koala', 'mouse', 'unicorn'];
var LAB_TEAM_COLORS = ['#FDE8F2', '#FFE9D6'];

// "Team Fox": a team is named after the animal it picked
function labTeamName(team) {
  return 'Team ' + team.animal.charAt(0).toUpperCase() + team.animal.slice(1);
}

// The Build Battle trophy (our own drawing): only the winning team gets it
var LAB_TROPHY_SVG =
  '<svg viewBox="0 0 100 100" aria-hidden="true">' +
  '<ellipse cx="50" cy="94" rx="30" ry="4" fill="#514168" opacity=".15"/>' +
  '<path d="M30 22H16q0 22 18 26M70 22h14q0 22-18 26" fill="none" stroke="#514168" stroke-width="5" stroke-linecap="round"/>' +
  '<path d="M28 12h44v18q0 22-22 26-22-4-22-26z" fill="#FFD84D" stroke="#514168" stroke-width="4" stroke-linejoin="round"/>' +
  '<path d="M36 20q0 16 8 24" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".8"/>' +
  '<path d="M44 56h12v14H44z" fill="#F5B83D" stroke="#514168" stroke-width="4" stroke-linejoin="round"/>' +
  '<rect x="30" y="70" width="40" height="16" rx="4" fill="#B9845A" stroke="#514168" stroke-width="4"/>' +
  '<path d="M50 22l3.5 7 7.5 1-5.5 5 1.5 7.5L50 39l-7 3.5L44.5 35 39 30l7.5-1z" fill="#FFFFFF" stroke="#514168" stroke-width="2.4" stroke-linejoin="round"/>' +
  '</svg>';

// A little crown for the team that is ahead
var LAB_CROWN_SVG =
  '<svg viewBox="0 0 40 28" aria-hidden="true"><path d="M4 24L2 6l10 8 8-12 8 12 10-8-2 18z" fill="#FFD84D" stroke="#514168" stroke-width="2.6" stroke-linejoin="round"/>' +
  '<circle cx="20" cy="17" r="2.6" fill="#E0475F"/></svg>';

// ===== Drawn bits for the workbench, the twist and the show =====
var LAB_GEAR_SVG = function (fill) {
  return '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="21" fill="' + fill + '" stroke="#514168" stroke-width="9" stroke-dasharray="7.5 6"/>' +
    '<circle cx="30" cy="30" r="21" fill="none" stroke="' + fill + '" stroke-width="4"/><circle cx="30" cy="30" r="17" fill="' + fill + '" stroke="#514168" stroke-width="2.5"/><circle cx="30" cy="30" r="6" fill="#FFFFFF" stroke="#514168" stroke-width="2.5"/></svg>';
};
// A sleek, cozy hanging workshop lamp: cord from the ceiling, brass cap, warm peach-to-gold dome shade, and glowing bulb
var LAB_LAMP_SVG = '<svg viewBox="0 0 96 76" aria-hidden="true">' +
  '<defs>' +
  '<linearGradient id="labLampShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFA6B8"/><stop offset="68%" stop-color="#FFCA99"/><stop offset="100%" stop-color="#FFE08A"/></linearGradient>' +
  '<radialGradient id="labLampGlow" cx="50%" cy="62%" r="48%"><stop offset="0%" stop-color="#FFF7B8" stop-opacity="0.9"/><stop offset="55%" stop-color="#FFE89C" stop-opacity="0.32"/><stop offset="100%" stop-color="#FFE89C" stop-opacity="0"/></radialGradient>' +
  '</defs>' +
  '<ellipse cx="48" cy="60" rx="44" ry="16" fill="url(#labLampGlow)"/>' +
  '<path d="M48 0V20" stroke="#514168" stroke-width="2.8" stroke-linecap="round"/>' +
  '<rect x="40" y="16" width="16" height="9" rx="3.5" fill="#FFE08A" stroke="#514168" stroke-width="2.4"/>' +
  '<path d="M16 54C16 32 30 23 48 23C66 23 80 32 80 54Z" fill="url(#labLampShade)" stroke="#514168" stroke-width="2.8" stroke-linejoin="round"/>' +
  '<path d="M26 44C28 34 36 29 46 28" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" opacity=".78"/>' +
  '<rect x="13" y="51" width="70" height="6" rx="3" fill="#FFD66B" stroke="#514168" stroke-width="2.4"/>' +
  '<path d="M37 57A11 9.5 0 0 0 59 57Z" fill="#FFF9C4" stroke="#514168" stroke-width="2.2" stroke-linejoin="round"/></svg>';
var LAB_TAPE_SVG = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="56" r="34" fill="#FFE58F" stroke="#514168" stroke-width="4"/><circle cx="50" cy="56" r="16" fill="#FFFCF5" stroke="#514168" stroke-width="4"/><path d="M78 72l18 10v10L74 80" fill="#FFF3B8" stroke="#514168" stroke-width="4" stroke-linejoin="round"/><path d="M30 40a26 26 0 0 1 14-8" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/></svg>';

// ===== Photo-to-Cartoon Converter (pure browser Canvas, exact silhouette & colors of the uploaded build) =====
// Crops tightly around the detected invention box, smooths flat areas like cel-shading, boosts storybook colors,
// and draws crisp Kidventure dark-purple (#514168) ink outlines using a Sobel edge pass.
function cartoonizeBuildPhoto(imageUrl, box, maxSide, jpegQuality) {
  return new Promise(function (resolve) {
    if (!imageUrl) return resolve('');
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      try {
        var iw = img.naturalWidth || img.width;
        var ih = img.naturalHeight || img.height;
        if (!iw || !ih) return resolve('');

        // Crop tightly onto the detected invention with gentle padding so nothing is clipped
        var sx = 0, sy = 0, sw = iw, sh = ih;
        if (Array.isArray(box) && box.length === 4) {
          var y0 = Math.max(0, Math.min(1000, Number(box[0])));
          var x0 = Math.max(0, Math.min(1000, Number(box[1])));
          var y1 = Math.max(0, Math.min(1000, Number(box[2])));
          var x1 = Math.max(0, Math.min(1000, Number(box[3])));
          if (x1 > x0 + 60 && y1 > y0 + 60) {
            var padX = (x1 - x0) * 0.08;
            var padY = (y1 - y0) * 0.08;
            var cx0 = Math.max(0, x0 - padX) / 1000;
            var cy0 = Math.max(0, y0 - padY) / 1000;
            var cx1 = Math.min(1000, x1 + padX) / 1000;
            var cy1 = Math.min(1000, y1 + padY) / 1000;
            sx = Math.round(cx0 * iw);
            sy = Math.round(cy0 * ih);
            sw = Math.max(1, Math.round((cx1 - cx0) * iw));
            sh = Math.max(1, Math.round((cy1 - cy0) * ih));
          }
        }

        var side = Math.max(80, Math.min(360, maxSide || 320));
        var scale = Math.min(side / sw, side / sh, 1.5);
        var w = Math.max(40, Math.round(sw * scale));
        var h = Math.max(40, Math.round(sh * scale));

        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

        var src = ctx.getImageData(0, 0, w, h);
        var sdata = src.data;
        var smooth = new Uint8ClampedArray(sdata.length);

        // Pass 1: fast edge-preserving 3x3 smoothing (keeps flat regions painterly & edges crisp)
        for (var y = 0; y < h; y++) {
          for (var x = 0; x < w; x++) {
            var idx = (y * w + x) * 4;
            var r0 = sdata[idx], g0 = sdata[idx + 1], b0 = sdata[idx + 2];
            var sr = 0, sg = 0, sb = 0, swt = 0;
            for (var dy = -1; dy <= 1; dy++) {
              var ny = y + dy;
              if (ny < 0 || ny >= h) continue;
              for (var dx = -1; dx <= 1; dx++) {
                var nx = x + dx;
                if (nx < 0 || nx >= w) continue;
                var nidx = (ny * w + nx) * 4;
                var dr = sdata[nidx] - r0;
                var dg = sdata[nidx + 1] - g0;
                var db = sdata[nidx + 2] - b0;
                var dist2 = dr * dr + dg * dg + db * db;
                if (dist2 < 2400) {
                  var wt = dist2 < 550 ? 2 : 1;
                  sr += sdata[nidx] * wt;
                  sg += sdata[nidx + 1] * wt;
                  sb += sdata[nidx + 2] * wt;
                  swt += wt;
                }
              }
            }
            smooth[idx] = sr / swt;
            smooth[idx + 1] = sg / swt;
            smooth[idx + 2] = sb / swt;
            smooth[idx + 3] = 255;
          }
        }

        // Pass 2: grayscale buffer for Sobel edge detection
        var gray = new Float32Array(w * h);
        for (var i = 0, p = 0; i < sdata.length; i += 4, p++) {
          gray[p] = 0.299 * smooth[i] + 0.587 * smooth[i + 1] + 0.114 * smooth[i + 2];
        }

        // Pass 3: Kidventure cel-shading (storybook color boost + banding) + #514168 purple ink outlines
        var out = ctx.createImageData(w, h);
        var odata = out.data;
        var levels = 7;
        var step = 255 / (levels - 1);
        for (var yy = 0; yy < h; yy++) {
          for (var xx = 0; xx < w; xx++) {
            var ii = (yy * w + xx) * 4;
            var r = smooth[ii], g = smooth[ii + 1], b = smooth[ii + 2];

            // Gentle saturation boost & warm lift
            var lum = 0.299 * r + 0.587 * g + 0.114 * b;
            r = lum + (r - lum) * 1.28 + 6;
            g = lum + (g - lum) * 1.28 + 5;
            b = lum + (b - lum) * 1.28 + 8;

            // Soft cel-shaded quantization (blended slightly with smooth color so gradients stay cute)
            var qr = Math.round(Math.max(0, Math.min(255, r)) / step) * step;
            var qg = Math.round(Math.max(0, Math.min(255, g)) / step) * step;
            var qb = Math.round(Math.max(0, Math.min(255, b)) / step) * step;
            r = Math.max(0, Math.min(255, qr * 0.72 + r * 0.28));
            g = Math.max(0, Math.min(255, qg * 0.72 + g * 0.28));
            b = Math.max(0, Math.min(255, qb * 0.72 + b * 0.28));

            // Sobel edge strength for crisp Kidventure ink lines (#514168 -> 81, 65, 104)
            var edge = 0;
            if (xx > 0 && xx < w - 1 && yy > 0 && yy < h - 1) {
              var tl = gray[(yy - 1) * w + (xx - 1)];
              var tc = gray[(yy - 1) * w + xx];
              var tr = gray[(yy - 1) * w + (xx + 1)];
              var ml = gray[yy * w + (xx - 1)];
              var mr = gray[yy * w + (xx + 1)];
              var bl = gray[(yy + 1) * w + (xx - 1)];
              var bc = gray[(yy + 1) * w + xx];
              var br = gray[(yy + 1) * w + (xx + 1)];
              var gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
              var gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
              edge = Math.sqrt(gx * gx + gy * gy);
            }

            if (edge > 58) {
              var ink = Math.min(1, (edge - 58) / 80);
              odata[ii] = Math.round(r * (1 - ink) + 81 * ink);
              odata[ii + 1] = Math.round(g * (1 - ink) + 65 * ink);
              odata[ii + 2] = Math.round(b * (1 - ink) + 104 * ink);
            } else {
              odata[ii] = Math.round(r);
              odata[ii + 1] = Math.round(g);
              odata[ii + 2] = Math.round(b);
            }
            odata[ii + 3] = 255;
          }
        }
        ctx.putImageData(out, 0, 0);

        // Return compact JPEG for shelf storage or crisp PNG for stage/card
        resolve(typeof jpegQuality === 'number'
          ? canvas.toDataURL('image/jpeg', jpegQuality)
          : canvas.toDataURL('image/png'));
      } catch (err) {
        resolve('');
      }
    };
    img.onerror = function () { resolve(''); };
    img.src = imageUrl;
  });
}
