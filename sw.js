// Makes Kidventure World open without internet.
// The World page starts this after a child has signed in. It keeps a copy of the World on the device.
// With internet, the newest files from the website are always used. Without internet, the copy is used.
// No photos, names, passwords or AI answers are kept here.
// A new page, script or picture for the World must be added to FILES. When a sound is replaced, change the number in KEEP.
const KEEP = 'kidventure-world-1';

const FILES = [
  'kidventure-world.html', 'index.html', 'mobile-app/app.css', 'mobile-app/app.js', 'mobile-app/icon-192.png', 'adventures.css', 'adventures.js', 'inventors-lab.css',
  'lab-hq-lines.js', 'lab-hq.js', 'loading-adventure.js', 'shared.js', 'styles.css', 'supabase-client.js',
  'town.js', 'world/animals.js', 'world/architect.css', 'world/architect.js', 'world/art.js', 'world/bakery.css',
  'world/bakery.js', 'world/clothes.js', 'world/desk.css', 'world/desk.js', 'world/doctor.css', 'world/doctor.js',
  'world/elevator.css', 'world/elevator.js', 'world/fashion.css', 'world/fashion.js', 'world/florist.css',
  'world/florist.js', 'world/flowers.js', 'world/houses.js', 'world/jobkit.css', 'world/jobkit.js',
  'world/lab.css', 'world/lab.js', 'world/map.css', 'world/map.js', 'world/music.css', 'world/music.js',
  'world/robot.css', 'world/robot.js', 'world/space.css', 'world/space.js', 'world/teacher.css',
  'world/teacher.js', 'world/world-account.js', 'world/world.css', 'world/world.js',
  'images/avatar-bear-blink.svg', 'images/avatar-bear.svg', 'images/avatar-bunny-blink.svg',
  'images/avatar-bunny.svg', 'images/avatar-cat-blink.svg', 'images/avatar-cat.svg',
  'images/avatar-fox-blink.svg', 'images/avatar-fox.svg', 'images/avatar-frog.svg', 'images/avatar-koala.svg',
  'images/avatar-lion.svg', 'images/avatar-mouse.svg', 'images/avatar-owl-blink.svg', 'images/avatar-owl.svg',
  'images/avatar-panda-blink.svg', 'images/avatar-panda.svg', 'images/avatar-penguin.svg',
  'images/avatar-unicorn.svg', 'images/banner-wave.svg', 'images/hoot-owl-blink.svg', 'images/hoot-owl.svg',
  'images/icon-arrow-left.svg', 'images/icon-arrow-right.svg', 'images/icon-camera.svg', 'images/icon-check.svg',
  'images/icon-chevron-down.svg', 'images/icon-chevron-left.svg', 'images/icon-circle-alert.svg',
  'images/icon-circle-check.svg', 'images/icon-circle-question-mark.svg', 'images/icon-compass.svg',
  'images/icon-eye-off.svg', 'images/icon-eye.svg', 'images/icon-facebook.svg', 'images/icon-instagram.svg',
  'images/icon-lightbulb.svg', 'images/icon-lock.svg', 'images/icon-log-in.svg', 'images/icon-log-out.svg',
  'images/icon-mail.svg', 'images/icon-menu.svg', 'images/icon-mic.svg', 'images/icon-pencil.svg',
  'images/icon-phone.svg', 'images/icon-refresh-cw.svg', 'images/icon-rotate-ccw.svg',
  'images/icon-shield-alert.svg', 'images/icon-shield-check.svg', 'images/icon-sparkles.svg',
  'images/icon-square.svg', 'images/icon-star.svg', 'images/icon-trash-2.svg', 'images/icon-twitter.svg',
  'images/icon-upload.svg', 'images/icon-user-check.svg', 'images/icon-user.svg', 'images/icon-volume-2.svg',
  'images/icon-x.svg', 'images/item-block.svg', 'images/item-book.svg', 'images/item-compass.svg',
  'images/item-leaf.svg', 'images/item-magnifying-glass.svg', 'images/item-pencil.svg',
  'images/kidventure-world.svg', 'images/owl-baby.svg', 'images/owl-career-quest.svg',
  'images/owl-game-inventor.svg', 'images/owl-grown.svg', 'images/owl-kid.svg', 'images/owl-young-inventors.svg',
  'images/sample-everyday-objects.svg', 'images/skill-cognitive.svg', 'images/skill-creative.svg',
  'images/skill-emotional.svg', 'images/skill-physical.svg', 'images/skill-social.svg'
];

// the small sounds first, then the songs
const SOUNDS = [
  'tap', 'tick', 'beep', 'reveal', 'time-up', 'knock', 'sparkle', 'wobble', 'appear', 'crunch-4', 'hide', 'hop',
  'crunch-1', 'crunch-2', 'crunch-3', 'run-1', 'run-3', 'run-2', 'run-4', 'stack', 'ladder-1', 'ladder-2',
  'score', 'honk', 'slide', 'creak-3', 'ouch', 'point', 'squeak', 'paddle', 'rustle-4', 'rustle-2', 'toss',
  'meow-2', 'bell', 'rustle-3', 'hiss', 'cheer', 'fall', 'land', 'meow-1', 'miss-1', 'miss-2', 'turn', 'move',
  'shuffle', 'creak-1', 'rustle-1', 'cover', 'practice', 'go-play', 'creak-2', 'ding', 'point-jingle-2', 'splash',
  'point-jingle-3', 'winner-1', 'warm-up', 'crackle', 'point-jingle-1', 'winner-2', 'lab-hq-machine',
  'lab-hq-wires', 'lab-hq-hall', 'music-lullaby', 'lab-hq-potion', 'lab-hq-memory', 'music-menu', 'music-bossa',
  'world-engineer-1', 'lab-lobby', 'world-architect-1', 'world-teacher-1', 'world-map-1', 'world-scientist-1',
  'world-fashion-1', 'world-baker-1', 'world-sleep-1', 'music-town', 'world-doctor-1', 'world-lift-1',
  'world-florist-1'
];

const SUPABASE = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1';
const here = (file) => new URL(file, self.registration.scope).href;
const FILE_LINKS = new Set(FILES.map(here));

// ----- the first visit: keep everything the World needs -----
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const keep = await caches.open(KEEP);
    await keep.addAll(FILES.map((file) => new Request(here(file), { cache: 'no-cache' })));
    await keep.add(SUPABASE);
    await keepFonts(keep).catch(() => {}); // without the fonts the World still works
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('kidventure-world-') && name !== KEEP) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

// The fonts of the two pages. Only the letters we use (latin) are kept
async function keepFonts(keep) {
  for (const page of ['kidventure-world.html', 'index.html']) {
    const html = await (await keep.match(here(page))).text();
    const link = (html.match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/) || [])[0];
    if (!link) continue;
    const answer = await fetch(link);
    if (!answer.ok) continue;
    await keep.put(link, answer.clone());
    const css = await answer.text();
    const latin = css.split('/* latin */').slice(1).map((part) => part.split('}')[0]).join(' ') || css;
    for (const found of new Set(latin.match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g))) {
      if (!(await keep.match(found))) await keep.add(found);
    }
  }
}

// The sounds are big, so they are kept one by one while the child plays
self.addEventListener('message', (event) => {
  if (event.data !== 'keep-sounds') return;
  event.waitUntil((async () => {
    const keep = await caches.open(KEEP);
    for (const name of SOUNDS) {
      const link = here('sounds/' + name + '.mp3');
      try { if (!(await keep.match(link))) await keep.add(link); } catch (error) { return; } // no internet: go on next time
    }
  })());
});

// ----- every time a page asks for a file -----
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const link = request.url.split(/[?#]/)[0];
  if (link.startsWith(here('sounds/'))) event.respondWith(sound(request, link));
  else if (request.url === SUPABASE || /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(request.url)) event.respondWith(kept(request));
  else if (FILE_LINKS.has(link) || link === here('./')) event.respondWith(newest(request, link === here('./') ? here('index.html') : link));
  else if (request.mode === 'navigate') event.respondWith(fetch(request).catch(needsInternet));
});

// the newest file from the website, or the copy when there is no internet (or it takes too long)
async function newest(request, link) {
  const keep = await caches.open(KEEP), copy = await keep.match(link);
  const online = fetch(request).then((answer) => {
    if (answer.ok && !answer.redirected) keep.put(link, answer.clone()).catch(() => {});
    return answer;
  });
  if (!copy) return online;
  const slow = new Promise((done) => setTimeout(done, 4000));
  try { return (await Promise.race([online, slow])) || copy; } catch (error) { return copy; }
}

// things that never change: the copy first
async function kept(request) {
  return (await (await caches.open(KEEP)).match(request.url)) || fetch(request);
}

// Sounds: music players ask for a piece of the file, so the copy can give a piece too
async function sound(request, link) {
  const copy = await (await caches.open(KEEP)).match(link);
  if (!copy) return fetch(request);
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range') || '');
  if (!range) return copy;
  const all = await copy.arrayBuffer(), from = Number(range[1]), to = range[2] ? Math.min(Number(range[2]), all.byteLength - 1) : all.byteLength - 1;
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + all.byteLength } });
  return new Response(all.slice(from, to + 1), { status: 206, headers: {
    'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': String(to - from + 1),
    'Content-Range': 'bytes ' + from + '-' + to + '/' + all.byteLength
  } });
}

// The other pages (the AI games, log in and more) need internet
function needsInternet() {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>No internet | Kidventure</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@500;600;700;800&family=Pacifico&family=Cherry+Bomb+One&family=Mali:wght@700&display=swap">
<link rel="stylesheet" href="${here('styles.css')}"></head><body>
<main style="display:grid;justify-items:center;align-content:center;gap:16px;min-height:100vh;padding:24px;text-align:center">
<img src="${here('images/hoot-owl.svg')}" alt="Hoot the Owl" width="170" height="170">
<h1 class="section-title">This page needs internet</h1>
<p class="section-subtitle">You can still play in Kidventure World!</p>
<a class="button button-yellow button-large" href="${here('kidventure-world.html')}">Go to Kidventure World</a>
</main></body></html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
