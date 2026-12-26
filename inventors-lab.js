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
// Building things are drawn from the AI's outline, because how they are folded, rolled or tilted matters.
// Everything else that we have a pretty drawing for (a paint palette, a teddy, a toy car...) uses that drawing.
var LAB_OUTLINE_THINGS = ['paper', 'constructionpaper', 'newspaper', 'cardboard', 'box', 'shoebox', 'tape', 'string', 'yarn', 'block', 'brick', 'straw', 'popsicle', 'cup', 'sock',
  'ball', 'plate', 'paperplate', 'bowl', 'bottle', 'waterbottle', 'towel', 'papertowel', 'toiletroll', 'blanket', 'pillow', 'book', 'foil', 'rubberband', 'ruler', 'folder', 'envelope',
  'tray', 'lid', 'bottlecap', 'napkin', 'pipecleaner', 'magnet', 'eggcarton', 'milkcarton', 'juicebox', 'paperbag', 'bag', 'paperball', 'coin', 'marbles', 'bead', 'button'];
var LAB_SMALL_PARTS = /\b(ear|eye|nose|arm|leg|foot|feet|paw|head|face|body|tail|wheel|tyre|tire|window|door|handle|bristle|page|spiral|binding|well|paint|petal|leaf|leave)s?$/;
function labPartName(p) { return String((p && p.name) || '').toLowerCase().replace(/[^a-z\u0600-\u06FF ]/g, ' ').replace(/ +/g, ' ').trim(); }
function labPartDrawing(p) {
  var name = labPartName(p);
  if (!name) return '';
  if (/\bbrush(es)?\b|\bpaintbrush(es)?\b/.test(name) && /\b(jar|cup|pot|glass|can|mug|tin)\b/.test(name)) return 'brushjar';
  if (LAB_SMALL_PARTS.test(name)) return ''; // "teddy ear" is not a teddy
  var key = findDrawingByName(name);
  if (!key || ANIMATION_DRAWINGS[key] === undefined) return '';
  if (LAB_OUTLINE_THINGS.indexOf(key) !== -1) {
    var kind = String(p.kind || '').toLowerCase(), upright = !p.open || p.open === 'up';
    var plain = kind === 'shape' && !(Array.isArray(p.outline) && p.outline.length >= 3); // the AI gave no outline to follow
    if (!plain && !(upright && (kind === 'bowl' || kind === 'bottle'))) return '';
  }
  return key;
}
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
    if (area) clean.push({ key: labPartDrawing(p), book: findDrawingByName(labPartName(p)) === 'book', small: LAB_SMALL_PARTS.test(labPartName(p)), kind: String(p.kind || '').toLowerCase(), color: p.color, color2: p.color2, open: p.open, area: area, pts: pts });
  });
  if (!clean.length) return null;
  // Our drawing already has its ears, wheels and paints, so the AI's own little parts on top of it are left out
  var pics = clean.filter(function (c) { return c.key; });
  clean = clean.filter(function (c) {
    if (c.key || !c.small) return true;
    var midX = (c.area[0] + c.area[2]) / 2, midY = (c.area[1] + c.area[3]) / 2;
    return !pics.some(function (d) { return midX >= d.area[0] && midX <= d.area[2] && midY >= d.area[1] && midY <= d.area[3]; });
  });
  // Books that are part of a tower or a ramp keep their outline; a book on its own gets our book drawing
  clean.forEach(function (c, i) {
    if (c.key || !c.book) return;
    var touching = clean.some(function (d, j) { return j !== i && !d.key && c.area[0] - 12 < d.area[2] && d.area[0] - 12 < c.area[2] && c.area[1] - 12 < d.area[3] && d.area[1] - 12 < c.area[3]; });
    if (!touching) c.key = 'book';
  });
  return labArrange(clean);
}

// Puts everything on the table the way the child set it up: the same places and the same sizes as in the photo.
// Only things that would be hidden behind each other are moved a little, and tiny things are made big enough to see.
// Parts that touch each other (a tower, a ramp with its legs) stay exactly together. The table is 100 x 100.
function labArrange(clean) {
  function touch(a, b, room) { return a[0] - room < b[2] && b[0] - room < a[2] && a[1] - room < b[3] && b[1] - room < a[3]; }
  function inside(a, b) { // how much of a is on top of b
    var w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
    return w > 0 && h > 0 ? w * h / Math.max(1, (a[2] - a[0]) * (a[3] - a[1])) : 0;
  }
  var group = clean.map(function (c, i) { return i; });
  clean.forEach(function (a, i) {
    clean.forEach(function (b, j) {
      if (j <= i || (a.key && b.key)) return;
      var together = !a.key && !b.key ? touch(a.area, b.area, 12) : (a.key ? inside(a.area, b.area) : inside(b.area, a.area)) > 0.5;
      if (together && group[i] !== group[j]) { var from = group[j], to = group[i]; group = group.map(function (g) { return g === from ? to : g; }); }
    });
  });
  var items = [];
  clean.forEach(function (c, i) {
    var item = items.find(function (it) { return it.group === group[i]; });
    if (!item) { item = { group: group[i], parts: [], area: c.area.slice() }; items.push(item); }
    item.parts.push(c);
    item.area = [Math.min(item.area[0], c.area[0]), Math.min(item.area[1], c.area[1]), Math.max(item.area[2], c.area[2]), Math.max(item.area[3], c.area[3])];
  });
  var count = items.length;
  function edge(pick, n) { return pick.apply(null, items.map(function (it) { return it.area[n]; })); }
  var left0 = edge(Math.min, 0), right0 = edge(Math.max, 2), low = edge(Math.max, 3), tallest = Math.max.apply(null, items.map(function (it) { return it.area[3] - it.area[1]; }));
  var middle = (left0 + right0) / 2;
  var zoom = Math.min(94 / Math.max(1, right0 - left0), (count === 1 ? 74 : 60) / Math.max(1, tallest)); // photo to table
  var deepest = Math.max.apply(null, items.map(function (it) { return (low - it.area[3]) * zoom; })), depth = Math.min(1, 30 / Math.max(1, deepest));
  var smallest = count <= 4 ? 22 : 18;
  items.forEach(function (it) {
    var w = (it.area[2] - it.area[0]) * zoom, h = (it.area[3] - it.area[1]) * zoom;
    if (it.parts.length === 1 && it.parts[0].key) { // our drawing keeps its own shape, about as big as the real thing
      var b = drawingBox(it.parts[0].key), size = Math.min(Math.sqrt(w * h / (b[2] * b[3])), 2 * w / b[2], 1.3 * h / b[3]);
      w = b[2] * size; h = b[3] * size;
    }
    var grow = Math.max(1, smallest / Math.sqrt(w * h)); grow = Math.min(grow, 40 / Math.max(w, h) > 1 ? 40 / Math.max(w, h) : 1);
    it.w = w * grow; it.h = h * grow;
    it.at = 50 + ((it.area[0] + it.area[2]) / 2 - middle) * zoom;
    it.x = it.at;
    it.base = 94 - (low - it.area[3]) * zoom * depth;
  });
  // a little setup is drawn bigger, so it fills the picture
  var wide = Math.max.apply(null, items.map(function (it) { return it.at + it.w / 2; })) - Math.min.apply(null, items.map(function (it) { return it.at - it.w / 2; }));
  var fill = Math.max(1, Math.min(3, 92 / wide, (count === 1 ? 68 : 56) / Math.max.apply(null, items.map(function (it) { return it.h; }))));
  items.forEach(function (it) { it.w *= fill; it.h *= fill; it.at = it.x = 50 + (it.at - 50) * fill; });
  function hides(a, b) { // how much of the smaller one is covered
    var w = Math.min(a.x + a.w / 2, b.x + b.w / 2) - Math.max(a.x - a.w / 2, b.x - b.w / 2), h = Math.min(a.base, b.base) - Math.max(a.base - a.h, b.base - b.h);
    return w > 0 && h > 0 ? w * h / Math.min(a.w * a.h, b.w * b.h) : 0;
  }
  function stayInside(it) { it.x = Math.max(it.w / 2 + 1, Math.min(99 - it.w / 2, it.x)); it.base = Math.max(Math.min(64, it.h + 8), Math.min(97, it.base)); }
  items.forEach(stayInside);
  for (var go = 0; go < 240; go++) {
    var crowded = false;
    items.forEach(function (a, i) {
      items.forEach(function (b, j) {
        if (j <= i || hides(a, b) <= 0.22) return;
        crowded = true;
        var way = b.at > a.at || (b.at === a.at && j > i) ? 1 : -1, back = b.base >= a.base ? 1 : -1;
        a.x -= way * 0.7; b.x += way * 0.7;
        a.base -= back * 0.25; b.base += back * 0.25;
      });
    });
    items.forEach(stayInside);
    if (!crowded) break;
    if (go % 24 === 23) items.forEach(function (it) { it.w *= 0.94; it.h *= 0.94; }); // no room: everything a bit smaller
  }
  items.sort(function (a, b) { return a.base - b.base; });
  var out = [];
  items.forEach(function (it) {
    var k = Math.min(it.w / Math.max(1, it.area[2] - it.area[0]), it.h / Math.max(1, it.area[3] - it.area[1]));
    var left = it.x - (it.area[2] - it.area[0]) * k / 2, top = it.base - (it.area[3] - it.area[1]) * k;
    function X(v) { return left + (v - it.area[0]) * k; }
    function Y(v) { return top + (v - it.area[1]) * k; }
    it.parts.forEach(function (c) {
      if (c.key && it.parts.length === 1) { out.push({ s: 'pic', key: c.key, tint: c.color, x: it.x - it.w / 2, y: it.base - it.h, w: it.w, h: it.h }); return; }
      var spot = { color: c.color, color2: c.color2, open: c.open, x: X(c.area[0]), y: Y(c.area[1]), w: (c.area[2] - c.area[0]) * k, h: (c.area[3] - c.area[1]) * k };
      if (c.key) { out.push({ s: 'pic', key: c.key, tint: c.color, x: spot.x, y: spot.y, w: spot.w, h: spot.h }); return; }
      var pts = c.pts.map(function (q) { return [X(q[0]), Y(q[1])]; });
      if (c.kind === 'line' && pts.length >= 2) out.push({ s: 'line', color: c.color, points: pts.slice(0, 10), width: 5 });
      else if (KIT_THINGS.indexOf(c.kind) !== -1) { spot.s = c.kind; out.push(spot); }
      else if (pts.length >= 3) out.push({ s: 'poly', color: c.color, points: pts });
      else if (c.kind === 'round') out.push({ s: 'ellipse', color: c.color, x: spot.x + spot.w / 2, y: spot.y + spot.h / 2, rx: spot.w / 2, ry: spot.h / 2 });
      else { spot.s = 'rect'; spot.round = 1; out.push(spot); }
    });
  });
  return out;
}

// An outline with soft corners, so cut and folded things look hand-drawn, not jagged
function labRoundPath(pts) {
  var n = pts.length, d = '';
  pts.forEach(function (p, i) {
    var a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], soft = n > 6 ? 0.5 : 0.1;
    var from = [p[0] + (a[0] - p[0]) * soft, p[1] + (a[1] - p[1]) * soft], to = [p[0] + (b[0] - p[0]) * soft, p[1] + (b[1] - p[1]) * soft];
    d += (i ? 'L' : 'M') + from[0].toFixed(1) + ' ' + from[1].toFixed(1) + 'Q' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' ' + to[0].toFixed(1) + ' ' + to[1].toFixed(1);
  });
  return d + 'Z';
}

// The big picture for the show and the card: the drawing on a table in Hoot's lab
function labSceneSvg(shapes) {
  var ink = 'stroke="#514168" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"';
  var art = drawShapesSvg(shapes), box = shapesBox(shapes);
  // drawShapesSvg makes the drawing fill its square; here it goes back to its own place on the table
  var inner = art.slice(art.indexOf('<g transform='), art.lastIndexOf('</svg>')).replace(/^<g transform="[^"]*"/, '<g');
  inner = inner.replace(/<polygon points="([^"]+)"/g, function (all, list) { return '<path d="' + labRoundPath(list.split(' ').map(function (p) { return p.split(',').map(Number); })) + '"'; });
  var shadows = shapes.map(function (sh) {
    if (sh.s !== 'pic') return '';
    return '<ellipse cx="' + (sh.x + sh.w / 2).toFixed(1) + '" cy="' + (sh.y + sh.h).toFixed(1) + '" rx="' + (sh.w * 0.5).toFixed(1) + '" ry="2.2" fill="#514168" opacity=".16"/>';
  }).join('');
  if (!shadows) shadows = '<ellipse cx="' + ((box[0] + box[2]) / 2).toFixed(1) + '" cy="' + box[3].toFixed(1) + '" rx="' + ((box[2] - box[0]) / 2 + 2).toFixed(1) + '" ry="2.4" fill="#514168" opacity=".16"/>';
  var top = Math.max(0, Math.min(30, box[1] - 20)); // no big empty wall above little things
  var flags = ['#FF9FC9', '#FFE58F', '#A7E8C6', '#A9D9FA', '#DCC6F5', '#FFB98A', '#FF9FC9'].map(function (c, i) {
    var x = -4 + i * 16.6, y = top + 7 + (i % 2 ? 1.2 : 0);
    return '<path d="M' + x + ' ' + y + 'h9l-4.5 8z" fill="' + c + '" ' + ink + '/>';
  }).join('');
  return '<svg viewBox="-5 ' + top.toFixed(1) + ' 110 ' + (104 - top).toFixed(1) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A drawing of your invention" style="border-radius:14px">' +
    '<rect x="-5" width="110" height="104" fill="#EEE4FB"/><circle cx="50" cy="40" r="40" fill="#FFF9E3" opacity=".75"/>' +
    '<path d="M-6 ' + (top + 6) + 'q28 6 56 1t56 -1" fill="none" ' + ink + '/>' + flags +
    '<rect x="-7" y="52" width="114" height="60" fill="#FFDDB8" ' + ink + '/>' +
    '<path d="M-5 65H30M44 65H105M-5 80H62M76 80H105M-5 95H22M36 95H105" stroke="#F4C495" stroke-width="1.1" stroke-linecap="round"/>' +
    shadows + inner + '</svg>';
}

// Which things seen in the photo are not in the list of parts?
function labMissingThings(parts, things) {
  var list = Array.isArray(parts) ? parts.filter(function (p) { return p && typeof p === 'object'; }) : [];
  var last = function (name) { return labPartName({ name: name }).split(' ').pop().replace(/(es|s)$/, ''); };
  var seen = list.map(function (p) { return labPartName(p) + ' ' + String(p.kind || '').toLowerCase(); }).join(' ');
  var kinds = list.map(function (p) { return labPartDrawing(p) || findDrawingByName(labPartName(p)); });
  return things.filter(function (thing) {
    var word = last(thing);
    var kind = labPartDrawing({ name: thing }) || findDrawingByName(labPartName({ name: thing }));
    return !(word && seen.indexOf(word) !== -1) && !(kind && kinds.indexOf(kind) !== -1);
  });
}

// Things from the photo that the AI still forgot: our own drawing of each one, in the emptiest spot of the picture
function labAddMissing(parts, things) {
  var list = Array.isArray(parts) ? parts.slice(0, LAB_MAX_PARTS) : [];
  var boxes = list.map(function (p) { return p && Array.isArray(p.box) && p.box.length === 4 ? p.box.map(Number) : null; }).filter(Boolean);
  labMissingThings(list, things).forEach(function (thing) {
    if (!labPartDrawing({ name: thing }) || list.length >= LAB_MAX_PARTS) return;
    var best = null, bestCover = Infinity;
    for (var top = 640; top >= 40; top -= 120) {
      for (var left = 20; left <= 680; left += 110) {
        var cover = 0;
        boxes.forEach(function (b) {
          cover += Math.max(0, Math.min(b[2], top + 320) - Math.max(b[0], top)) * Math.max(0, Math.min(b[3], left + 320) - Math.max(b[1], left));
        });
        if (cover < bestCover) { bestCover = cover; best = [top, left, top + 320, left + 320]; }
      }
    }
    boxes.push(best);
    list.push({ name: thing, kind: 'shape', box: best });
  });
  return list;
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

// ===================================================================
// The drawing of the child's own photo (for the Invention Show and the card)
// Turns the child's own photo into a drawing in our style: first a purple pen sketch, then soft pastel colours.
// Everything happens on this device. No AI is asked, so the drawing always shows what is really in the photo.
// The photo must already have gone through people-cover.js. The drawing is never saved: it is gone when the page closes.
// ===================================================================
var PHOTO_DRAW_SIZE = 600; // the longest side of the drawing, in pixels

function photoDrawBlur(src, w, h, sigma) { // soft blur of one channel
  var r = Math.max(1, Math.ceil(sigma * 2.5)), k = [], sum = 0, i, x, y;
  for (i = -r; i <= r; i++) { var v = Math.exp(-i * i / (2 * sigma * sigma)); k.push(v); sum += v; }
  for (i = 0; i < k.length; i++) k[i] /= sum;
  var mid = new Float32Array(w * h), out = new Float32Array(w * h), t, q;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    t = 0;
    for (i = -r; i <= r; i++) { q = x + i; t += k[i + r] * src[y * w + (q < 0 ? 0 : q >= w ? w - 1 : q)]; }
    mid[y * w + x] = t;
  }
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    t = 0;
    for (i = -r; i <= r; i++) { q = y + i; t += k[i + r] * mid[(q < 0 ? 0 : q >= h ? h - 1 : q) * w + x]; }
    out[y * w + x] = t;
  }
  return out;
}

// Smooths the little details (wood grain, cloth) but keeps the edges of things sharp
async function photoDrawSmooth(c, w, h, radius, near, passes) {
  for (var p = 0; p < passes; p++) {
    var o = [new Float32Array(w * h), new Float32Array(w * h), new Float32Array(w * h)];
    var weights = new Float32Array(1024);
    for (var i = 0; i < 1024; i++) weights[i] = Math.exp(-i / 1024 * 9);
    var scale = 1024 / (9 * 2 * near * near);
    for (var y = 0; y < h; y++) {
      if (y % 40 === 0) await new Promise(function (go) { setTimeout(go, 0); }); // Hoot keeps moving while we draw
      for (var x = 0; x < w; x++) {
      var at = y * w + x, L = c[0][at], A = c[1][at], B = c[2][at], sl = 0, sa = 0, sb = 0, s = 0;
      for (var dy = -radius; dy <= radius; dy++) {
        var yy = y + dy; if (yy < 0 || yy >= h) continue;
        for (var dx = -radius; dx <= radius; dx++) {
          var xx = x + dx; if (xx < 0 || xx >= w || dx * dx + dy * dy > radius * radius) continue;
          var n = yy * w + xx, l = c[0][n] - L, a = c[1][n] - A, b = c[2][n] - B;
          var d = (l * l + a * a + b * b) * scale; if (d >= 1023) continue;
          var g = weights[d | 0]; s += g; sl += g * c[0][n]; sa += g * c[1][n]; sb += g * c[2][n];
        }
      }
      o[0][at] = sl / s; o[1][at] = sa / s; o[2][at] = sb / s;
      }
    }
    c = o;
  }
  return c;
}

function photoDrawToLab(r, g, b) {
  function f(v) { v /= 255; return v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92; }
  function t(v) { return v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; }
  r = f(r); g = f(g); b = f(b);
  var x = t((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), y = t(0.2126 * r + 0.7152 * g + 0.0722 * b), z = t((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
function photoDrawToRgb(L, A, B) {
  function t(v) { return v * v * v > 0.008856 ? v * v * v : (v - 16 / 116) / 7.787; }
  function f(v) { v = v > 0.0031308 ? 1.055 * Math.pow(v, 1 / 2.4) - 0.055 : 12.92 * v; return Math.max(0, Math.min(255, v * 255)); }
  var y = (L + 16) / 116, x = t(y + A / 500) * 0.95047, z = t(y - B / 200) * 1.08883; y = t(y);
  return [f(3.2406 * x - 1.5372 * y - 0.4986 * z), f(-0.9689 * x + 1.8758 * y + 0.0415 * z), f(0.0557 * x - 0.204 * y + 1.057 * z)];
}

// Takes away the little specks of ink, and short thin lines (wood grain, glitter), so only real lines stay
function photoDrawNoSpecks(ink, w, h, from, smallest, short, strong) {
  var seen = new Uint8Array(w * h);
  for (var i = 0; i < ink.length; i++) {
    if (seen[i] || ink[i] < from) continue;
    var group = [i], at = 0, left = w, right = 0, top = h, low = 0, total = 0; seen[i] = 1;
    while (at < group.length) {
      var p = group[at++], x = p % w, y = (p / w) | 0;
      total += ink[p];
      if (x < left) left = x; if (x > right) right = x; if (y < top) top = y; if (y > low) low = y;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        var xx = x + dx, yy = y + dy, q = yy * w + xx;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h || seen[q] || ink[q] < from) continue;
        seen[q] = 1; group.push(q);
      }
    }
    var size = Math.max(right - left, low - top);
    if (size < smallest || (size < short && total / group.length < strong)) for (at = 0; at < group.length; at++) ink[group[at]] = 0;
  }
}

// The sketch: for every spot, is it a line? Lines are followed along their own direction,
// so they come out long and flowing like a pen, not as dots. Gives 0 (paper) to 1 (ink).
function photoDrawSketch(light, w, h) {
  var n = w * h, soft = photoDrawBlur(light, w, h, 1.1), xx = new Float32Array(n), yy = new Float32Array(n), xy = new Float32Array(n), x, y, i, s;
  for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) {
    i = y * w + x;
    var gx = soft[i + 1 - w] + 2 * soft[i + 1] + soft[i + 1 + w] - soft[i - 1 - w] - 2 * soft[i - 1] - soft[i - 1 + w];
    var gy = soft[i + w - 1] + 2 * soft[i + w] + soft[i + w + 1] - soft[i - w - 1] - 2 * soft[i - w] - soft[i - w + 1];
    xx[i] = gx * gx; yy[i] = gy * gy; xy[i] = gx * gy;
  }
  xx = photoDrawBlur(xx, w, h, 2.6); yy = photoDrawBlur(yy, w, h, 2.6); xy = photoDrawBlur(xy, w, h, 2.6);
  var tx = new Float32Array(n), ty = new Float32Array(n), across = new Float32Array(n), out = new Float32Array(n);
  for (i = 0; i < n; i++) { var turn = 0.5 * Math.atan2(2 * xy[i], xx[i] - yy[i]); tx[i] = -Math.sin(turn); ty[i] = Math.cos(turn); }
  function at(map, px, py) {
    px = px < 0 ? 0 : px > w - 1.01 ? w - 1.01 : px; py = py < 0 ? 0 : py > h - 1.01 ? h - 1.01 : py;
    var x0 = px | 0, y0 = py | 0, fx = px - x0, fy = py - y0, q = y0 * w + x0;
    return (map[q] * (1 - fx) + map[q + 1] * fx) * (1 - fy) + (map[q + w] * (1 - fx) + map[q + w + 1] * fx) * fy;
  }
  var near = [], far = [], sn = 0, sf = 0;
  for (s = -5; s <= 5; s++) { near.push(Math.exp(-s * s / 2)); far.push(Math.exp(-s * s / 5.6)); sn += near[s + 5]; sf += far[s + 5]; }
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    i = y * w + x; var sum = 0;
    for (s = -5; s <= 5; s++) sum += at(light, x + ty[i] * s, y - tx[i] * s) * (far[s + 5] / sf - near[s + 5] / sn);
    across[i] = sum;
  }
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    i = y * w + x; var total = across[i], weight = 1;
    for (var way = -1; way <= 1; way += 2) {
      var px = x, py = y, dx = tx[i] * way, dy = ty[i] * way;
      for (s = 1; s <= 9; s++) {
        px += dx; py += dy; if (px < 0 || py < 0 || px >= w - 1 || py >= h - 1) break;
        var q = (py + 0.5 | 0) * w + (px + 0.5 | 0), g = Math.exp(-s * s / 32); total += at(across, px, py) * g; weight += g;
        var keep = tx[q] * dx + ty[q] * dy < 0 ? -1 : 1; dx = tx[q] * keep; dy = ty[q] * keep;
      }
    }
    out[i] = total / weight;
  }
  return out;
}

// The Kidventure version of a colour: light, soft and a little sweeter than the photo. Greys turn into our lilac.
function photoDrawPastel(L, A, B) {
  var chroma = Math.sqrt(A * A + B * B), grey = Math.max(0, Math.min(1, (24 - chroma) / 14)), dark = 1 - L / 100;
  var steps = 4, v = L / 100 * steps, floor = Math.floor(v), part = v - floor; // paint in soft layers, light and shade
  part = part < 0.35 ? 0 : part > 0.65 ? 1 : (part - 0.35) / 0.3;
  L = (floor + part) / steps * 100;
  var more = chroma < 1 ? 1 : Math.min(1.5, 58 / chroma) * Math.min(1, 0.75 + chroma / 60);
  return photoDrawToRgb(70 + L * 0.295, A * more * (1 - grey) + grey * dark * 12, B * more * (1 - grey) - grey * dark * 24 + grey * (1 - dark) * 3);
}

// img: an <img> or canvas. Returns a canvas with the drawing on it: first the sketch, then the colours.
async function drawPhotoAsCartoon(img) {
  var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  var k = PHOTO_DRAW_SIZE / Math.max(iw, ih);
  var w = Math.max(8, Math.round(iw * k)), h = Math.max(8, Math.round(ih * k)), n = w * h, i, x, y;
  var canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  var ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, w, h);
  var px = ctx.getImageData(0, 0, w, h).data;
  var c = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
  for (i = 0; i < n; i++) { var q = photoDrawToLab(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]); c[0][i] = q[0]; c[1][i] = q[1]; c[2][i] = q[2]; }
  // a dim or pale photo gets the full range from dark to light
  var light = Array.from(c[0]).sort(function (a, b) { return a - b; }), low = light[n * 0.02 | 0], high = light[n * 0.98 | 0];
  var stretch = Math.max(1, Math.min(2.2, 94 / Math.max(20, high - low)));
  if (stretch > 1.02) for (i = 0; i < n; i++) { c[0][i] = Math.max(0, Math.min(100, 3 + (c[0][i] - low) * stretch)); c[1][i] *= Math.min(1.4, stretch); c[2][i] *= Math.min(1.4, stretch); }

  c = await photoDrawSmooth(c, w, h, 4, 5, 2);
  // dark things get clear lines too: shade differences count more in the dark
  var tone = c[0].map(function (v) { return 100 * Math.pow(v / 100, 0.72); });
  var ink = photoDrawSketch(tone, w, h);
  await new Promise(function (go) { setTimeout(go, 0); });
  photoDrawNoSpecks(ink, w, h, 0.55, 24, 75, 1.75);
  c = await photoDrawSmooth(c, w, h, 5, 8, 3);
  c = c.map(function (one) { return photoDrawBlur(one, w, h, 0.9); });

  var W = w * 2, H = h * 2, sheet = document.createElement('canvas'); sheet.width = W; sheet.height = H;
  var sheetCtx = sheet.getContext('2d'), all = sheetCtx.createImageData(W, H), ap = all.data;
  for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
    i = y * W + x;
    var fx = Math.min(w - 1.001, x / 2), fy = Math.min(h - 1.001, y / 2), x0 = fx | 0, y0 = fy | 0, j = y0 * w + x0;
    fx -= x0; fy -= y0;
    var a = (1 - fx) * (1 - fy), b = fx * (1 - fy), d = (1 - fx) * fy, e = fx * fy;
    function mix(m) { return m[j] * a + m[j + 1] * b + m[j + w] * d + m[j + w + 1] * e; }
    var paint = photoDrawPastel(mix(c[0]), mix(c[1]), mix(c[2])), line = Math.max(0, Math.min(1, (mix(ink) - 0.55) / 0.75));
    line = line * line * (3 - 2 * line);
    ap[i * 4] = paint[0] * (1 - line) + 81 * line; ap[i * 4 + 1] = paint[1] * (1 - line) + 65 * line; ap[i * 4 + 2] = paint[2] * (1 - line) + 104 * line; ap[i * 4 + 3] = 255;
  }
  sheetCtx.putImageData(all, 0, 0);
  return sheet;
}

// The drawing of 1 to 3 photos as one picture (side by side), or '' if it did not work
async function drawPhotosAsCartoon(photos) {
  try {
    var done = [];
    for (var i = 0; i < photos.length && i < 3; i++) {
      var img = new Image();
      img.src = 'data:' + photos[i].mimeType + ';base64,' + photos[i].data;
      await img.decode();
      done.push(await drawPhotoAsCartoon(img));
    }
    if (!done.length) return '';
    if (done.length === 1) return done[0].toDataURL('image/jpeg', 0.9);
    var tall = 640, gap = 14;
    var wide = done.reduce(function (sum, d) { return sum + d.width * tall / d.height; }, gap * (done.length - 1));
    var sheet = document.createElement('canvas'); sheet.width = Math.round(wide); sheet.height = tall;
    var ctx = sheet.getContext('2d'); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, sheet.width, tall);
    var x = 0;
    done.forEach(function (d) { var w = d.width * tall / d.height; ctx.drawImage(d, x, 0, w, tall); x += w + gap; });
    return sheet.toDataURL('image/jpeg', 0.9);
  } catch (err) { return ''; }
}
