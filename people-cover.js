// ===== Hide people in photos, on the device =====
// Before a photo is shown or sent anywhere, three small Google MediaPipe models run right here in the
// browser (nothing is sent to do this):
//   1. DeepLab v3 finds every pixel that belongs to a person (face, body, arms, hands),
//   2. EfficientDet-Lite0 finds whole people, even small ones far away (we cover their whole box),
//   3. BlazeFace finds faces close up (we cover each face with extra room around it).
// Everything it finds is painted over with a solid colour (not a light blur, which can still show
// who someone is). Only the covered photo is kept; the original is never stored or uploaded.
// If the models cannot load (for example, no internet), the photo is BLOCKED, never sent.
// No check like this is perfect: a person can still be missed, so children should photograph only their objects.
// The library and the models are saved in vendor/mediapipe (Apache 2.0), so no other website is needed.

var PEOPLE_COVER_COLOR = '#C9B6EA';   // a soft Kidventure purple
var PEOPLE_COVER_FOLDER = './vendor/mediapipe/';
var PEOPLE_LOAD_WAIT_MS = 60000;      // the first time, the models are about 20 MB to download
var PEOPLE_MAX_SIDE = 1600;           // big photos are made smaller first (faster, and enough to see objects)
var PEOPLE_TOO_MUCH = 0.6;            // if people fill more than this part of the photo, it is a photo of people

// Detection tuning (reduces false hits on standalone objects like socks, shoes, dolls, and toys)
var PERSON_BOX_THRESHOLD = 0.62;      // EfficientDet-Lite0 min confidence for "person" on the whole photo
var TILE_PERSON_THRESHOLD = 0.76;     // Stricter threshold on zoomed-in tiles where surrounding context is cropped out
var TILE_HIGH_CONF_PERSON = 0.82;     // A tile-only person box with no DeepLab backing must be at least this confident
// Less sure "person" finds. People lying down, turned away or in the dark often score low.
var UNSURE_PERSON_MIN = 0.4;          // from here on, a find counts when a second look agrees (another view, or DeepLab)
var LIKELY_PERSON_WHOLE = 0.5;        // from here on, it counts right away on the whole photo (normal or brightened)
var LIKELY_PERSON_TILE = 0.65;        // the same for a zoomed-in tile
var UNSURE_DEEPLAB_RATIO = 0.01;      // DeepLab agrees when at least 1% of that view is a person
var FACE_BOX_THRESHOLD = 0.78;        // BlazeFace min confidence for a face (prevents stripes/patterns from triggering)
var TILE_FACE_THRESHOLD = 0.84;       // Stricter threshold for zoomed-in tiles so tiny painted doll faces trigger less often
var TILE_HIGH_CONF_FACE = 0.88;       // A tile-only face box with no DeepLab backing must be at least this confident
var DEEPLAB_WHOLE_MIN_RATIO = 0.02;   // 2% of whole photo
var DEEPLAB_TILE_MIN_RATIO = 0.06;    // 6% of a zoomed tile
var REQUIRE_DETECTOR_FOR_DEEPLAB = true; // Only apply DeepLab pixel mask when EfficientDet or BlazeFace also confirms a person/face
// Toy animals (like a toy dinosaur) can look like a person. A cover is taken off only when ALL of these agree:
var TOY_ANIMAL_MIN = 0.10;            // DeepLab sees an animal in at least this much of the box
var TOY_PERSON_MAX = 0.02;            // and practically no person in it
var TOY_PIECE_PERSON_MAX = 0.04;      // a little more room for a zoomed-in piece of a toy that already passed
var TOY_CLOSE_PERSON_MAX = 0.08;      // also not when it looks closely at just that box
var TOY_CLOSE_LOOK_MAX = 0.8;         // and the person finder does not get surer up close (it does with real people)
var TOY_BRIGHT_MIN = 0.6;             // and most of the animal is a bright toy colour (green, blue, purple), never a skin or hair colour
var TOY_FACE_THRESHOLD = 0.3;         // and BlazeFace finds no face there, even an unsure one
var DEBUG_PEOPLE_COVER = false;       // Set to true temporarily to see which model fired in DevTools Console

var peopleToolsPromise = null;

// Loads the three models once. If loading fails, the next photo tries again.
function loadPeopleTools() {
  if (peopleToolsPromise) return peopleToolsPromise;
  var loading = (async function () {
    var vision = await import(PEOPLE_COVER_FOLDER + 'vision_bundle.mjs');
    var files = await vision.FilesetResolver.forVisionTasks(PEOPLE_COVER_FOLDER + 'wasm');
    var models = PEOPLE_COVER_FOLDER + 'models/';
    var segmenter = await vision.ImageSegmenter.createFromOptions(files, {
      baseOptions: { modelAssetPath: models + 'deeplab_v3.tflite' },
      runningMode: 'IMAGE',
      outputCategoryMask: true,
      outputConfidenceMasks: false
    });
    var detector = await vision.ObjectDetector.createFromOptions(files, {
      baseOptions: { modelAssetPath: models + 'efficientdet_lite0.tflite' },
      runningMode: 'IMAGE',
      scoreThreshold: UNSURE_PERSON_MIN,
      maxResults: 25,
      categoryAllowlist: ['person']
    });
    var faces = await vision.FaceDetector.createFromOptions(files, {
      baseOptions: { modelAssetPath: models + 'blaze_face_short_range.tflite' },
      runningMode: 'IMAGE',
      minDetectionConfidence: FACE_BOX_THRESHOLD
    });
    // the same face finder, but it also reports faces it is unsure about (used before any cover is taken off)
    var unsureFaces = await vision.FaceDetector.createFromOptions(files, {
      baseOptions: { modelAssetPath: models + 'blaze_face_short_range.tflite' },
      runningMode: 'IMAGE',
      minDetectionConfidence: TOY_FACE_THRESHOLD
    });
    var labels = segmenter.getLabels ? segmenter.getLabels() : [];
    var animalLabels = ['bird', 'cat', 'cow', 'dog', 'horse', 'sheep'].map(function (name) { return labels.indexOf(name); })
      .filter(function (label) { return label !== -1; });
    var personLabel = labels.indexOf('person');
    if (personLabel === -1) personLabel = 15;   // "person" in the DeepLab (PASCAL VOC) list
    return { segmenter: segmenter, detector: detector, faces: faces, unsureFaces: unsureFaces, personLabel: personLabel, animalLabels: animalLabels };
  })();
  var timeLimit = new Promise(function (resolve, reject) {
    setTimeout(function () { reject(new Error('people check took too long')); }, PEOPLE_LOAD_WAIT_MS);
  });
  peopleToolsPromise = Promise.race([loading, timeLimit]);
  peopleToolsPromise.catch(function () { peopleToolsPromise = null; });
  return peopleToolsPromise;
}

// Starts downloading the models early (when the child opens the camera or the file picker), so it is ready sooner
function warmUpPeopleTools() {
  loadPeopleTools().catch(function () {});
}

function peopleLoadImage(url) {
  return new Promise(function (resolve, reject) {
    var img = new Image();
    img.onload = function () { resolve(img); };
    img.onerror = function () { reject(new Error('bad image')); };
    img.src = url;
  });
}

// Paints a box (made bigger by "pad" on each side) in the cover colour, kept inside the photo
function peopleCoverBox(ctx, x, y, w, h, pad, canvasW, canvasH) {
  var x1 = Math.max(0, x - w * pad), y1 = Math.max(0, y - h * pad);
  var x2 = Math.min(canvasW, x + w + w * pad), y2 = Math.min(canvasH, y + h + h * pad);
  if (x2 <= x1 || y2 <= y1) return 0;
  ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
  return (x2 - x1) * (y2 - y1);
}

// Looks at one part of the photo (a "region": the whole photo, or a zoomed-in tile) with all three models.
// It only collects what it finds (in whole-photo pixels); painting happens later, all at once.
function peopleLookAt(tools, source, region, found) {
  var TILE_SIDE = 400;   // the models shrink to 320 pixels or less anyway
  var zoom = Math.min(TILE_SIDE / region.w, TILE_SIDE / region.h, 3);
  var view = document.createElement('canvas');
  view.width = Math.max(1, Math.round(region.w * zoom));
  view.height = Math.max(1, Math.round(region.h * zoom));
  var viewCtx = view.getContext('2d');
  viewCtx.drawImage(source, region.x, region.y, region.w, region.h, 0, 0, view.width, view.height);
  if (region.bright) {   // the photo added on top of itself: about twice as bright, to find people in the dark
    viewCtx.globalCompositeOperation = 'lighter';
    viewCtx.globalAlpha = 0.9;
    viewCtx.drawImage(source, region.x, region.y, region.w, region.h, 0, 0, view.width, view.height);
  }

  // 1. whole people and 2. faces, turned back into whole-photo pixels
  var tileBoxes = [];
  function keep(list, pad, tag) {
    list.forEach(function (d) {
      var box = d.boundingBox;
      if (!box) return;
      var score = d.categories && d.categories[0] ? d.categories[0].score : 0;
      if (!region.whole && tag === 'FACE' && score < TILE_FACE_THRESHOLD) return;
      if (DEBUG_PEOPLE_COVER) {
        console.log('[people-cover]', tag, { whole: region.whole, score: score, box: box, region: region });
      }
      var entry = {
        x: region.x + box.originX / zoom,
        y: region.y + box.originY / zoom,
        w: box.width / zoom,
        h: box.height / zoom,
        pad: pad,
        whole: region.whole,
        kind: tag,
        score: score,
        region: region
      };
      if (tag === 'OBJECT') found.people.push(entry);
      if (region.bright || (tag === 'OBJECT' && score < (region.whole ? PERSON_BOX_THRESHOLD : TILE_PERSON_THRESHOLD))) return;
      tileBoxes.push(entry);
    });
  }
  keep(tools.detector.detect(view).detections || [], 0.05, 'OBJECT');
  if (region.bright) return;   // the brightened photo is only used to look for whole people
  keep(tools.faces.detect(view).detections || [], 0.22, 'FACE');

  // 3. person pixels from DeepLab v3 (saved first, then checked alongside detector boxes)
  var segResult = tools.segmenter.segment(view);
  var mask = segResult.categoryMask;
  var deepLabConfirmed = false;
  var pendingLayer = null;
  if (mask) {
    var labels = mask.getAsUint8Array();
    var layer = document.createElement('canvas');
    layer.width = mask.width;
    layer.height = mask.height;
    var layerCtx = layer.getContext('2d');
    var pixels = layerCtx.createImageData(mask.width, mask.height);
    var r = parseInt(PEOPLE_COVER_COLOR.slice(1, 3), 16);
    var g = parseInt(PEOPLE_COVER_COLOR.slice(3, 5), 16);
    var b = parseInt(PEOPLE_COVER_COLOR.slice(5, 7), 16);
    var count = 0;
    for (var i = 0; i < labels.length; i++) {
      if (labels[i] === tools.personLabel) {
        pixels.data[i * 4] = r;
        pixels.data[i * 4 + 1] = g;
        pixels.data[i * 4 + 2] = b;
        pixels.data[i * 4 + 3] = 255;
        count++;
      }
    }
    var ratio = labels.length > 0 ? count / labels.length : 0;
    region.personRatio = ratio;
    var minRatio = region.whole ? DEEPLAB_WHOLE_MIN_RATIO : DEEPLAB_TILE_MIN_RATIO;
    if (ratio > minRatio) {
      deepLabConfirmed = true;
      if (DEBUG_PEOPLE_COVER) {
        console.log('[people-cover] DEEPLAB', {
          whole: region.whole,
          pct: (ratio * 100).toFixed(2) + '%',
          regionBoxes: tileBoxes.length,
          region: region
        });
      }
      layerCtx.putImageData(pixels, 0, 0);
      pendingLayer = {
        layer: layer,
        region: region,
        regionHasPersonBox: false,
        pixelArea: ratio * region.w * region.h
      };
    }
    if (mask.close) mask.close();
  }
  if (segResult.close) segResult.close();

  // Keep whole-photo boxes immediately; on zoomed-in tiles, require strong confidence OR DeepLab agreement
  // so cropped everyday objects (like socks or plush toys) do not get covered with a purple box.
  var keptInRegion = 0;
  tileBoxes.forEach(function (entry) {
    var highEnough = entry.kind === 'FACE' ? entry.score >= TILE_HIGH_CONF_FACE : entry.score >= TILE_HIGH_CONF_PERSON;
    if (region.whole || deepLabConfirmed || highEnough) {
      found.boxes.push(entry);
      keptInRegion++;
    } else if (DEBUG_PEOPLE_COVER) {
      console.log('[people-cover] IGNORED weak tile hit', entry);
    }
  });
  if (pendingLayer) {
    pendingLayer.regionHasPersonBox = keptInRegion > 0;
    found.pendingLayers.push(pendingLayer);
  }
}

// How much two boxes overlap, as a part of the smaller one (0 to 1)
function peopleOverlap(a, b) {
  var wide = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  var tall = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  if (wide <= 0 || tall <= 0) return 0;
  return wide * tall / Math.max(1, Math.min(a.w * a.h, b.w * b.h));
}

// Adds the people the detector was less sure about: right away when it was fairly sure,
// otherwise only when a second look agrees (the same person in another view, or DeepLab)
function peopleAddUnsure(found) {
  var wholeRatio = 0;
  found.regions.forEach(function (region) { if (region.whole) wholeRatio = region.personRatio || 0; });
  found.people.forEach(function (entry) {
    if (found.boxes.indexOf(entry) !== -1) return;
    var fullView = entry.whole || entry.region.bright;
    var likely = entry.score >= (fullView ? LIKELY_PERSON_WHOLE : LIKELY_PERSON_TILE);
    var agreed = likely || (fullView ? wholeRatio : entry.region.personRatio || 0) >= UNSURE_DEEPLAB_RATIO ||
      found.people.some(function (other) { return other.region !== entry.region && peopleOverlap(entry, other) >= 0.4; });
    if (agreed) found.boxes.push(entry);
  });
  found.pendingLayers.forEach(function (item) {
    item.regionHasPersonBox = found.boxes.some(function (box) { return box.region === item.region; });
  });
}

// Draws one part of the photo on its own small canvas for the models
function peopleSmallView(source, x, y, w, h) {
  var zoom = Math.min(400 / w, 400 / h, 3);
  var view = document.createElement('canvas');
  view.width = Math.max(8, Math.round(w * zoom));
  view.height = Math.max(8, Math.round(h * zoom));
  view.getContext('2d').drawImage(source, x, y, w, h, 0, 0, view.width, view.height);
  return view;
}

// A strong green, blue or purple: a toy colour that skin and hair never have
function peopleIsToyColor(r, g, b) {
  var most = Math.max(r, g, b), least = Math.min(r, g, b);
  if (most < 40 || (most - least) / most < 0.4) return false;
  return r < most && !(r > g && r > b * 0.95);
}

// How much of a box (in parts of the view, 0 to 1) is a person, and how much is an animal
function peopleShares(tools, view, x1, y1, x2, y2) {
  var result = tools.segmenter.segment(view);
  var mask = result.categoryMask;
  var labels = mask.getAsUint8Array();
  var total = 0, person = 0, animal = 0, bright = 0;
  var pixels = view.getContext('2d').getImageData(0, 0, view.width, view.height).data;
  for (var y = Math.floor(y1 * mask.height); y < y2 * mask.height && y < mask.height; y++) {
    for (var x = Math.floor(x1 * mask.width); x < x2 * mask.width && x < mask.width; x++) {
      var label = labels[y * mask.width + x];
      total++;
      if (label === tools.personLabel) person++;
      else if (tools.animalLabels.indexOf(label) !== -1) {
        animal++;
        var at = (Math.floor((y + 0.5) / mask.height * view.height) * view.width + Math.floor((x + 0.5) / mask.width * view.width)) * 4;
        if (peopleIsToyColor(pixels[at], pixels[at + 1], pixels[at + 2])) bright++;
      }
    }
  }
  if (mask.close) mask.close();
  if (result.close) result.close();
  return total ? { person: person / total, animal: animal / total, bright: animal ? bright / animal : 0 } : { person: 1, animal: 0, bright: 0 };
}

// Is this "person" really a toy animal? Only yes when every check agrees; any doubt keeps the cover.
function peopleIsToyAnimal(tools, source, wholeView, box, w, h, isPiece) {
  if (box.kind !== 'OBJECT') return false;
  var x1 = Math.max(0, box.x), y1 = Math.max(0, box.y);
  var x2 = Math.min(w, box.x + box.w), y2 = Math.min(h, box.y + box.h);
  if (x2 - x1 < 2 || y2 - y1 < 2) return false;
  var far = peopleShares(tools, wholeView, x1 / w, y1 / h, x2 / w, y2 / h);
  if (far.animal < TOY_ANIMAL_MIN || far.person >= (isPiece ? TOY_PIECE_PERSON_MAX : TOY_PERSON_MAX)) return false;
  if (far.bright < TOY_BRIGHT_MIN) return false;
  if (isPiece) return true;   // the closer looks were already done on the whole toy
  var room = 0.15 * Math.max(x2 - x1, y2 - y1);
  var cx = Math.max(0, x1 - room), cy = Math.max(0, y1 - room);
  var close = peopleSmallView(source, cx, cy, Math.min(w, x2 + room) - cx, Math.min(h, y2 + room) - cy);
  if (peopleShares(tools, close, 0, 0, 1, 1).person >= TOY_CLOSE_PERSON_MAX) return false;
  var surerUpClose = (tools.detector.detect(close).detections || []).some(function (d) {
    return !d.categories || !d.categories[0] || d.categories[0].score >= TOY_CLOSE_LOOK_MAX;
  });
  if (surerUpClose) return false;
  return (tools.unsureFaces.detect(close).detections || []).length === 0;
}

// Takes the covers off toy animals. It starts from the whole photo; a zoomed-in cover goes only when it
// sits on a toy animal that was already cleared in the whole photo.
function peopleClearToyAnimals(tools, source, found, w, h) {
  if (!found.boxes.some(function (box) { return box.whole && box.kind === 'OBJECT'; })) return;
  var wholeView = peopleSmallView(source, 0, 0, w, h);
  var toys = found.boxes.filter(function (box) { return box.whole && peopleIsToyAnimal(tools, source, wholeView, box, w, h); });
  if (!toys.length) return;
  found.boxes = found.boxes.filter(function (box) {
    if (box.whole) return toys.indexOf(box) === -1;
    var onToy = toys.some(function (toy) {
      return Math.min(box.x + box.w, toy.x + toy.w) - Math.max(box.x, toy.x) > 0 && Math.min(box.y + box.h, toy.y + toy.h) - Math.max(box.y, toy.y) > 0 &&
        (Math.min(box.x + box.w, toy.x + toy.w) - Math.max(box.x, toy.x)) * (Math.min(box.y + box.h, toy.y + toy.h) - Math.max(box.y, toy.y)) >= 0.7 * box.w * box.h;
    });
    return !(onToy && peopleIsToyAnimal(tools, source, wholeView, box, w, h, true));
  });
  found.pendingLayers.forEach(function (item) {
    item.regionHasPersonBox = found.boxes.some(function (box) { return box.region === item.region; });
  });
}

// The regions to look at: the whole photo, 4 overlapping quadrants (2 by 2) and a brightened whole photo,
// keeping enough context so everyday objects (like shoes) are not mistaken for people.
function peopleRegions(w, h) {
  var list = [{ x: 0, y: 0, w: w, h: h, whole: true }];
  var cols = 2, rows = 2;
  var tw = Math.min(w, Math.round(w * 0.6));
  var th = Math.min(h, Math.round(h * 0.6));
  for (var row = 0; row < rows; row++) {
    for (var col = 0; col < cols; col++) {
      list.push({
        x: Math.round((w - tw) * col / (cols - 1)),
        y: Math.round((h - th) * row / (rows - 1)),
        w: tw,
        h: th,
        whole: false
      });
    }
  }
  list.push({ x: 0, y: 0, w: w, h: h, whole: false, bright: true });
  return list;
}

// The main job. Gets a photo (a data URL) and gives back:
//   { ok: true, url: the covered photo, peopleHidden: true or false }
//   { ok: false, error: a kind message for the child }
async function hidePeopleInPhoto(photoUrl) {
  var tools;
  try {
    tools = await loadPeopleTools();
  } catch (err) {
    return { ok: false, error: 'Hoot could not check this photo for people, so it was not used. Please check your internet and try again, or use the sample picture!' };
  }
  try {
    var img = await peopleLoadImage(photoUrl);
    var scale = Math.min(1, PEOPLE_MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    var w = Math.max(1, Math.round(img.naturalWidth * scale));
    var h = Math.max(1, Math.round(img.naturalHeight * scale));
    var canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);

    // First LOOK everywhere (on the untouched photo), then PAINT everything at the end
    var found = { pendingLayers: [], boxes: [], people: [], regions: peopleRegions(w, h), personPixels: 0 };
    found.regions.forEach(function (region) { peopleLookAt(tools, canvas, region, found); });
    peopleAddUnsure(found);
    try {
      peopleClearToyAnimals(tools, canvas, found, w, h);
    } catch (toyErr) {
      console.warn('[people-cover] toy check failed, so every cover stays', toyErr);
    }

    // Only keep DeepLab pixel masks that are backed up by a person/face box in THAT same region
    // (prevents a false hit in one zoomed corner tile from masking dolls or objects across the whole photo)
    var keptLayers = found.pendingLayers.filter(function (item) {
      if (!REQUIRE_DETECTOR_FOR_DEEPLAB) return true;
      return item.regionHasPersonBox;
    });

    keptLayers.forEach(function (item) {
      if (item.region.whole) found.personPixels = item.pixelArea;
    });

    // person pixels: each kept layer painted slightly expanded around its edges
    var grow = Math.max(2, Math.round(Math.max(w, h) * 0.008));
    keptLayers.forEach(function (item) {
      var reg = item.region;
      for (var step = 0; step <= 12; step++) {
        var angle = step * Math.PI / 6;
        var dx = step === 12 ? 0 : Math.cos(angle) * grow;
        var dy = step === 12 ? 0 : Math.sin(angle) * grow;
        ctx.drawImage(item.layer, reg.x + dx, reg.y + dy, reg.w, reg.h);
      }
    });

    // people and faces: solid boxes with a little extra room
    ctx.fillStyle = PEOPLE_COVER_COLOR;
    var biggestBox = 0;
    found.boxes.forEach(function (box) {
      var area = peopleCoverBox(ctx, box.x, box.y, box.w, box.h, box.pad, w, h);
      if (box.whole || box.region.bright) biggestBox = Math.max(biggestBox, area);
    });

    if (Math.max(found.personPixels, biggestBox) > w * h * PEOPLE_TOO_MUCH) {
      return { ok: false, error: 'This photo looks like mostly a person (or a close-up doll like a Barbie). Take a photo of your other objects, or type your toy\'s name in the notes box with no photo!' };
    }
    return {
      ok: true,
      url: canvas.toDataURL('image/jpeg', 0.9),
      peopleHidden: keptLayers.length > 0 || found.boxes.length > 0
    };
  } catch (err) {
    return { ok: false, error: 'Hoot could not check this photo for people, so it was not used. Please try another photo!' };
  }
}
