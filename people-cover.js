// ===== Hide people in photos, on the device =====
// Before a photo is shown or sent anywhere, three small Google MediaPipe models run right here in the
// browser (nothing is sent to do this):
//   1. DeepLab v3 finds every pixel that belongs to a person (face, body, arms, hands),
//   2. EfficientDet-Lite0 finds whole people, even small ones far away (we cover their whole box),
//   3. BlazeFace finds faces close up (we cover each face with extra room around it).
// Everything it finds is painted over with a solid colour (not a light blur, which can still show
// who someone is). Only the covered photo is kept; the original is never stored or uploaded.
// If the models cannot load (for example, no internet), the photo is BLOCKED, never sent.
// The AI on the server then checks the covered photo again and rejects it if a person still shows.
// The library and the models are saved in vendor/mediapipe (Apache 2.0), so no other website is needed.

var PEOPLE_COVER_COLOR = '#C9B6EA';   // a soft Kidventure purple
var PEOPLE_COVER_FOLDER = './vendor/mediapipe/';
var PEOPLE_LOAD_WAIT_MS = 60000;      // the first time, the models are about 20 MB to download
var PEOPLE_MAX_SIDE = 1600;           // big photos are made smaller first (faster, and enough to see objects)
var PEOPLE_TOO_MUCH = 0.6;            // if people fill more than this part of the photo, it is a photo of people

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
      scoreThreshold: 0.3,              // low on purpose: covering a pet by mistake is better than missing a person
      maxResults: 25,
      categoryAllowlist: ['person']
    });
    var faces = await vision.FaceDetector.createFromOptions(files, {
      baseOptions: { modelAssetPath: models + 'blaze_face_short_range.tflite' },
      runningMode: 'IMAGE',
      minDetectionConfidence: 0.6       // real faces score about 0.9; lower than this, pets and toys get covered
    });
    var labels = segmenter.getLabels ? segmenter.getLabels() : [];
    var personLabel = labels.indexOf('person');
    if (personLabel === -1) personLabel = 15;   // "person" in the DeepLab (PASCAL VOC) list
    return { segmenter: segmenter, detector: detector, faces: faces, personLabel: personLabel };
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
  view.getContext('2d').drawImage(source, region.x, region.y, region.w, region.h, 0, 0, view.width, view.height);

  // 1. person pixels, as a coloured layer for this region
  var segResult = tools.segmenter.segment(view);
  var mask = segResult.categoryMask;
  if (mask) {
    var labels = mask.getAsUint8Array();
    var layer = document.createElement('canvas');
    layer.width = mask.width;
    layer.height = mask.height;
    var layerCtx = layer.getContext('2d');
    var pixels = layerCtx.createImageData(mask.width, mask.height);
    var r = parseInt(PEOPLE_COVER_COLOR.slice(1, 3), 16), g = parseInt(PEOPLE_COVER_COLOR.slice(3, 5), 16), b = parseInt(PEOPLE_COVER_COLOR.slice(5, 7), 16);
    var count = 0;
    var minX = mask.width, minY = mask.height, maxX = -1, maxY = -1;
    for (var i = 0; i < labels.length; i++) {
      if (labels[i] === tools.personLabel) {
        var px = i % mask.width, py = (i - px) / mask.width;
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
        pixels.data[i * 4] = r;
        pixels.data[i * 4 + 1] = g;
        pixels.data[i * 4 + 2] = b;
        pixels.data[i * 4 + 3] = 255;
        count++;
      }
    }
    if (count > labels.length * 0.002) {   // ignore a few stray pixels
      layerCtx.putImageData(pixels, 0, 0);
      found.layers.push({ layer: layer, region: region });
      // also cover the whole box around those pixels, with extra room: if only part of a person was
      // found (say the body but not the head), the rest of them is still covered
      var sx = region.w / mask.width, sy = region.h / mask.height;
      found.boxes.push({ x: region.x + minX * sx, y: region.y + minY * sy, w: (maxX - minX + 1) * sx, h: (maxY - minY + 1) * sy, pad: 0.25, whole: false });
      if (region.whole) found.personPixels = count * (region.w * region.h) / labels.length;
    }
    if (mask.close) mask.close();
  }
  if (segResult.close) segResult.close();

  // 2. whole people and 3. faces, turned back into whole-photo pixels
  function keep(list, pad) {
    list.forEach(function (d) {
      var box = d.boundingBox;
      if (!box) return;
      found.boxes.push({
        x: region.x + box.originX / zoom, y: region.y + box.originY / zoom,
        w: box.width / zoom, h: box.height / zoom, pad: pad, whole: region.whole
      });
    });
  }
  keep(tools.detector.detect(view).detections || [], 0.08);
  keep(tools.faces.detect(view).detections || [], 0.35);
}

// The regions to look at: the whole photo, plus two sets of overlapping zoomed-in tiles
// (3 by 2 and 4 by 3; turned around for a tall photo), so small people far away are seen bigger and not missed.
// The models shrink what they look at to about 300 pixels, so without tiles a small person almost disappears.
function peopleRegions(w, h) {
  var list = [{ x: 0, y: 0, w: w, h: h, whole: true }];
  [[3, 2], [4, 3]].forEach(function (grid) {
    var cols = w >= h ? grid[0] : grid[1], rows = w >= h ? grid[1] : grid[0];
    var tw = Math.min(w, Math.round(w / cols * 1.5)), th = Math.min(h, Math.round(h / rows * 1.5));
    for (var row = 0; row < rows; row++) {
      for (var col = 0; col < cols; col++) {
        list.push({ x: Math.round((w - tw) * col / (cols - 1)), y: Math.round((h - th) * row / (rows - 1)), w: tw, h: th, whole: false });
      }
    }
  });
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
    var found = { layers: [], boxes: [], personPixels: 0 };
    peopleRegions(w, h).forEach(function (region) { peopleLookAt(tools, canvas, region, found); });

    // person pixels: each layer painted a few times around its spot, so the cover reaches past the edges
    var grow = Math.max(3, Math.round(Math.max(w, h) * 0.015));
    found.layers.forEach(function (item) {
      var reg = item.region;
      for (var step = 0; step <= 12; step++) {
        var angle = step * Math.PI / 6;
        var dx = step === 12 ? 0 : Math.cos(angle) * grow, dy = step === 12 ? 0 : Math.sin(angle) * grow;
        ctx.drawImage(item.layer, reg.x + dx, reg.y + dy, reg.w, reg.h);
      }
    });
    // people and faces: solid boxes with a little extra room
    ctx.fillStyle = PEOPLE_COVER_COLOR;
    var biggestBox = 0;
    found.boxes.forEach(function (box) {
      var area = peopleCoverBox(ctx, box.x, box.y, box.w, box.h, box.pad, w, h);
      if (box.whole) biggestBox = Math.max(biggestBox, area);
    });

    if (Math.max(found.personPixels, biggestBox) > w * h * PEOPLE_TOO_MUCH) {
      return { ok: false, error: 'This photo is mostly a person. Please take a photo of just your objects, with no people in it!' };
    }
    return { ok: true, url: canvas.toDataURL('image/jpeg', 0.9), peopleHidden: found.layers.length > 0 || found.boxes.length > 0 };
  } catch (err) {
    return { ok: false, error: 'Hoot could not check this photo for people, so it was not used. Please try another photo!' };
  }
}
