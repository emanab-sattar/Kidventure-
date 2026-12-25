// Hoot's Adventure: the little game kids play on the loading screen while the AI works.
// Shared by the Game Inventor and the Young Inventors Lab. Needs adventures.js and town.js first.
// A page can choose which animal explores by defining getLoadingAvatar() (it returns an avatar name).

function avatarImage(name, className) {
  var safe = ANIMATION_AVATARS.indexOf(name) !== -1 ? name : 'owl';
  return '<img src="./images/avatar-' + safe + '.svg" alt="" class="' + (className || '') + '" />';
}


// The little black cat with red lips that sits on top of every tree next to the trophy.
// It has two faces: happy, and worried (shown when that player misses).
var TREE_CAT_SVG =
  '<svg class="tree-cat" viewBox="0 0 160 150" aria-hidden="true">' +
  '<path d="M112 120C140 118 146 92 132 80" fill="none" stroke="#1E1A26" stroke-width="13" stroke-linecap="round"/>' +
  '<path d="M112 120C140 118 146 92 132 80" fill="none" stroke="#3A3446" stroke-width="7" stroke-linecap="round"/>' +
  '<path d="M48 84C42 116 56 140 80 140S118 116 112 84Z" fill="#3A3446" stroke="#1E1A26" stroke-width="4" stroke-linejoin="round"/>' +
  '<ellipse cx="80" cy="116" rx="15" ry="17" fill="#4C4559"/>' +
  '<path d="M45 46C42 24 52 20 66 33" fill="#3A3446" stroke="#1E1A26" stroke-width="4" stroke-linejoin="round"/>' +
  '<path d="M115 46C118 24 108 20 94 33" fill="#3A3446" stroke="#1E1A26" stroke-width="4" stroke-linejoin="round"/>' +
  '<path d="M50 40C49 31 53 29 59 34M110 40C111 31 107 29 101 34" fill="none" stroke="#F49AB8" stroke-width="4" stroke-linecap="round"/>' +
  '<ellipse cx="80" cy="62" rx="40" ry="32" fill="#3A3446" stroke="#1E1A26" stroke-width="4"/>' +
  '<path d="M77 67H83L80 70Z" fill="#F49AB8"/>' +
  '<path d="M48 70H34M48 75L35 79M112 70H126M112 75L125 79" stroke="#8D86A0" stroke-width="2" stroke-linecap="round"/>' +
  // happy face: golden eyes and a red-lipped smile
  '<g class="cat-happy">' +
  '<ellipse cx="64" cy="59" rx="9" ry="10" fill="#FFD84D" stroke="#1E1A26" stroke-width="2.5"/><ellipse cx="64" cy="59" rx="3" ry="7" fill="#1E1A26"/><circle cx="61" cy="55" r="2" fill="#FFFFFF"/>' +
  '<ellipse cx="96" cy="59" rx="9" ry="10" fill="#FFD84D" stroke="#1E1A26" stroke-width="2.5"/><ellipse cx="96" cy="59" rx="3" ry="7" fill="#1E1A26"/><circle cx="93" cy="55" r="2" fill="#FFFFFF"/>' +
  '<path d="M71 76Q75 73 80 75.5Q85 73 89 76Q85 84 80 84Q75 84 71 76Z" fill="#E5384F" stroke="#1E1A26" stroke-width="1.8" stroke-linejoin="round"/>' +
  '<path d="M73 77.5Q80 79.5 87 77.5" fill="none" stroke="#9E1F33" stroke-width="1.5" stroke-linecap="round"/>' +
  '</g>' +
  // worried face: sad eyebrows, red lips in a wobbly frown, a tear and a sweat drop
  '<g class="cat-worried">' +
  '<path d="M54 50L72 43M106 50L88 43" stroke="#8D86A0" stroke-width="4" stroke-linecap="round"/>' +
  '<ellipse cx="64" cy="61" rx="9" ry="10" fill="#FFD84D" stroke="#1E1A26" stroke-width="2.5"/><circle cx="64" cy="65" r="4.5" fill="#1E1A26"/>' +
  '<ellipse cx="96" cy="61" rx="9" ry="10" fill="#FFD84D" stroke="#1E1A26" stroke-width="2.5"/><circle cx="96" cy="65" r="4.5" fill="#1E1A26"/>' +
  '<path d="M71 84Q75 77 80 79Q85 77 89 84Q80 81 71 84Z" fill="#E5384F" stroke="#1E1A26" stroke-width="1.8" stroke-linejoin="round"/>' +
  '<path d="M57 72Q53 80 57 84Q61 80 57 72Z" fill="#8FD0FF" stroke="#1E1A26" stroke-width="1.8"/>' +
  '<path d="M120 30Q113 42 120 47Q127 42 120 30Z" fill="#8FD0FF" stroke="#1E1A26" stroke-width="2"/>' +
  '</g>' +
  '</svg>';

// ----- Hand-drawn icons (used instead of emojis in the show) -----
// Each one is a tiny sketch in the same outline style as the animals: dark purple lines, soft pastel fills.
var SKETCH_ICONS = {
  trophy: '<path d="M7.5 4.2h9c.2 3.9-.6 7.4-4.5 8.1-3.9-.7-4.7-4.2-4.5-8.1z" fill="#FFD54F"/><path d="M7.6 5.6C5.2 5.4 4.6 7.4 5.6 8.7c.8 1 2 1.2 2.8 1.1M16.4 5.6c2.4-.2 3 1.8 2 3.1-.8 1-2 1.2-2.8 1.1"/><path d="M12 12.4v3.4M9 19.6c.1-1.9 1.2-3.7 3-3.7s2.9 1.8 3 3.7z" fill="#FFE9A8"/><path d="M10 6.6c-.1 1.4.3 2.7 1 3.5" stroke="#FFF6D6" stroke-width="1.3"/>',
  fire: '<path d="M12 3.2c.4 2.6 3.1 3.9 4.2 6.6 1.4 3.4-.6 9.6-4.3 9.6-3.6 0-5.7-3.1-5.1-6.4.3-1.7 1.4-2.8 2.1-3.4 0 1.3.4 2.3 1.2 2.7-.4-3.1.6-6.8 1.9-9.1z" fill="#FF9F68"/><path d="M12.1 11.4c1.6 1.4 2.3 3.1 1.8 4.9-.3 1-1.1 1.7-2 1.7-1.2 0-2-1-1.9-2.3.1-1.6 1.4-2.6 2.1-4.3z" fill="#FFE07A"/>',
  rocket: '<path d="M12 2.8c3 2.3 4.3 6.1 3.4 10.6H8.6C7.7 8.9 9 5.1 12 2.8z" fill="#A9D9FA"/><circle cx="12" cy="8.4" r="1.7" fill="#FFFFFF"/><path d="M8.6 11.2l-2.4 2.9.4 2.4 2.6-1.6M15.4 11.2l2.4 2.9-.4 2.4-2.6-1.6" fill="#FF8CB8"/><path d="M10.1 15.4c-.2 1.9.5 3.5 1.9 5 1.4-1.5 2.1-3.1 1.9-5" fill="#FFD54F"/>',
  climber: '<path d="M2.8 19.8L9.6 7.6l3.3 5.4 2.1-3 6.2 9.8z" fill="#C9B6F2"/><path d="M7.6 11.2l2-1.1 1.5 1.6" stroke="#FFFFFF" stroke-width="1.4"/><path d="M15 9.9V3.6"/><path d="M15.1 3.8c1.3-.6 2.4.6 3.8.1-.1 1.1 0 1.9.1 2.8-1.4.5-2.5-.6-3.8 0" fill="#FF8CB8"/>',
  heart: '<path d="M12 19.6C6.6 16 4 13 4.2 9.6c.2-2.6 2.1-4.3 4.3-4.2 1.6.1 2.8 1 3.5 2.3.7-1.3 1.9-2.2 3.5-2.3 2.2-.1 4.1 1.6 4.3 4.2.2 3.4-2.4 6.4-7.8 10z" fill="#FF8CB8"/><path d="M7.4 9c.2-1 .9-1.6 1.8-1.7" stroke="#FFFFFF" stroke-width="1.4"/>',
  eyes: '<circle cx="7.8" cy="12" r="4.4" fill="#FFFFFF"/><circle cx="16.2" cy="12" r="4.4" fill="#FFFFFF"/><circle cx="8.4" cy="12.4" r="2" fill="#514168" stroke="none"/><circle cx="15.6" cy="12.4" r="2" fill="#514168" stroke="none"/><path d="M4 6.6c1.6-1.4 4-1.6 5.6-.6M20 6.6c-1.6-1.4-4-1.6-5.6-.6"/>',
  star: '<path d="M12 3.4l2.5 5.2 5.6.7-4.1 3.9 1.1 5.6L12 16.1l-5.1 2.7 1.1-5.6-4.1-3.9 5.6-.7z" fill="#FFE07A"/><path d="M9.4 10.4l.9-.2" stroke="#FFFFFF" stroke-width="1.4"/>',
  frog: '<path d="M4.2 14.6c0-3.6 3.5-5.8 7.8-5.8s7.8 2.2 7.8 5.8c0 2.8-3.4 4.6-7.8 4.6s-7.8-1.8-7.8-4.6z" fill="#9BDBA8"/><circle cx="8.2" cy="8.6" r="2.7" fill="#9BDBA8"/><circle cx="15.8" cy="8.6" r="2.7" fill="#9BDBA8"/><circle cx="8.3" cy="8.4" r="1.1" fill="#514168" stroke="none"/><circle cx="15.7" cy="8.4" r="1.1" fill="#514168" stroke="none"/><path d="M8.8 14.6c1.8 1.4 4.6 1.4 6.4 0"/>',
  lion: '<path d="M12 3.6c1.3 0 1.8 1.2 2.9 1.4 1.2.2 2.1-.6 3 .3.9.9.1 1.9.4 3 .3 1.1 1.5 1.6 1.5 2.9s-1.2 1.8-1.5 2.9c-.3 1.1.5 2.1-.4 3-.9.9-1.8.1-3 .3-1.1.2-1.6 1.4-2.9 1.4s-1.8-1.2-2.9-1.4c-1.2-.2-2.1.6-3-.3-.9-.9-.1-1.9-.4-3-.3-1.1-1.5-1.6-1.5-2.9s1.2-1.8 1.5-2.9c.3-1.1-.5-2.1.4-3 .9-.9 1.8-.1 3-.3C10.2 4.8 10.7 3.6 12 3.6z" fill="#F6B26B"/><circle cx="12" cy="11.4" r="4.4" fill="#FFE0A3"/><circle cx="10.4" cy="10.6" r=".8" fill="#514168" stroke="none"/><circle cx="13.6" cy="10.6" r=".8" fill="#514168" stroke="none"/><path d="M11.2 12.4h1.6l-.8.9zM10.6 13.8c.8.6 2 .6 2.8 0"/>',
  balloon: '<path d="M12 3.4c3.3 0 5.4 2.5 5.4 5.6 0 3.6-2.7 6.4-5.4 6.4S6.6 12.6 6.6 9c0-3.1 2.1-5.6 5.4-5.6z" fill="#FF8CB8"/><path d="M11.2 15.4h1.6l-.8 1.2zM12 16.6c-1.2 1.3 1.2 2.2 0 3.8"/><path d="M9.4 7.2c.4-1 1.1-1.5 2-1.7" stroke="#FFFFFF" stroke-width="1.4"/>',
  team: '<circle cx="8.4" cy="8" r="2.8" fill="#A9D9FA"/><circle cx="15.6" cy="8" r="2.8" fill="#FFB8C8"/><path d="M3.8 19.2c.2-3.6 2.2-5.8 4.6-5.8s4.4 2.2 4.6 5.8z" fill="#A9D9FA"/><path d="M11 19.2c.2-3.6 2.2-5.8 4.6-5.8s4.4 2.2 4.6 5.8z" fill="#FFB8C8"/>',
  rainbow: '<path d="M3 17.6c0-5 4-8.8 9-8.8s9 3.8 9 8.8" stroke="#FF8CB8" stroke-width="2.4"/><path d="M6 17.6c0-3.4 2.7-5.8 6-5.8s6 2.4 6 5.8" stroke="#FFD54F" stroke-width="2.4"/><path d="M9 17.6c0-1.7 1.3-2.9 3-2.9s3 1.2 3 2.9" stroke="#7FD3A6" stroke-width="2.4"/><path d="M2 18.4c.6-1.3 2.2-1.6 3.2-.6 1-1 2.6-.6 2.8.8M16 18.6c.2-1.4 1.8-1.8 2.8-.8 1-1 2.6-.7 3.2.6" fill="#FFFFFF"/>',
  music: '<path d="M9.6 16.6V5.8l9-2v10.6"/><path d="M9.6 8.4l9-2"/><ellipse cx="7.4" cy="16.8" rx="2.4" ry="1.9" fill="#C9B6F2"/><ellipse cx="16.4" cy="14.6" rx="2.4" ry="1.9" fill="#C9B6F2"/>',
  shield: '<path d="M12 3.2c2.4 1.5 4.7 2 7 2-.2 6.8-2.2 11.4-7 13.8C7.2 16.6 5.2 12 5 5.2c2.3 0 4.6-.5 7-2z" fill="#A9D9FA"/><path d="M8.8 11.4l2.2 2.3 4.2-4.6"/>',
  flag: '<path d="M6.4 21V3.4"/><path d="M6.6 4c2.6-1.2 4.6 1 7.4.2 1.4-.4 2.6-.6 3.8-.2-.5 2.4-.4 4.4.4 6.6-2.6-.8-4.4 1.4-7.4.4-1.5-.5-2.9-.6-4.2 0" fill="#FF8CB8"/>',
  splash: '<path d="M12 4c1.8 2.8 3.6 4.9 3.6 7.2a3.6 3.6 0 0 1-7.2 0C8.4 8.9 10.2 6.8 12 4z" fill="#A9D9FA"/><path d="M5.4 12.4c.9 1.4 1.8 2.4 1.8 3.5a1.8 1.8 0 0 1-3.6 0c0-1.1.9-2.1 1.8-3.5zM18.6 12.4c.9 1.4 1.8 2.4 1.8 3.5a1.8 1.8 0 0 1-3.6 0c0-1.1.9-2.1 1.8-3.5z" fill="#CDEBFD"/><path d="M10.6 10.4c.1-.8.5-1.4 1-1.8" stroke="#FFFFFF" stroke-width="1.3"/>',
  sparkle: '<path d="M12 3c.8 4.2 2.6 6.2 7 7-4.4.8-6.2 2.8-7 7-.8-4.2-2.6-6.2-7-7 4.4-.8 6.2-2.8 7-7z" fill="#FFE07A"/><path d="M18.6 15.4c.3 1.5.9 2.2 2.4 2.5-1.5.3-2.1 1-2.4 2.5-.3-1.5-.9-2.2-2.4-2.5 1.5-.3 2.1-1 2.4-2.5z" fill="#FFB8C8"/>',
  medal: '<path d="M8 2.8h3l1.6 6.2h-3.2zM16 2.8h-3l-1.6 6.2h3.2z" fill="#FF8CB8"/><circle cx="12" cy="14.4" r="5.4" fill="#FFD54F"/><path d="M12 11.6l.9 1.8 2 .2-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.2z" fill="#FFF6D6"/>'
};

function sketchIcon(name, extraClass) {
  return '<svg class="sketch-icon' + (extraClass ? ' ' + extraClass : '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#514168" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    (SKETCH_ICONS[name] || SKETCH_ICONS.star) + '</svg>';
}

// ----- Loading adventures: while the AI works, the child's own animal explores a background -----
// Garden: climb Hoot's tree to the trophy. Playroom: climb the ladder and whoosh down the water slide
// into the pool. Starry Night: hike the zig-zag trail to the mountain top. The black cat always comes along.
// Points are [left %, bottom %] of the stage (where the animal's feet are).
var LOADING_WORLDS = {
  garden: {
    name: 'Tree Climb', title: 'Climb Hoot\'s Tree!', topText: 'You reached the trophy!',
    path: [[16, 12], [47, 12], [49.5, 26], [49, 38], [50, 48], [49.5, 56]]
  },
  playroom: {
    name: 'Water Slide', title: 'Climb the Water Slide!', topText: 'Wheee! Splash!',
    path: [[6, 11], [21.5, 11], [21.5, 40], [21.5, 74], [28, 76]],
    slide: [[28, 76], [36, 73], [45, 64], [54, 50], [62, 34], [70, 20], [80, 5]]
  },
  night: {
    name: 'Mountain Hike', title: 'Hike to the Mountain Top!', topText: 'You made it to the top!',
    path: [[8, 11], [26, 12], [46, 26], [36, 40], [54, 54], [45, 66], [50.5, 76]]
  }
};

// The picture for each world, drawn in a 640 x 260 box (the same size as Break the Bricks).
// Pieces with data-tap do something when tapped; the classes make things drift, twinkle and sway.
var ADV_LINE = 'stroke="#514168" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
var ADV_CLOUD = '<path d="M0 22q0-14 16-14q6-12 22-8q14-6 22 6q14 0 14 12q0 10-12 10H12Q0 28 0 22z" fill="#FFFFFF" ' + ADV_LINE + '/>';

function advRepeat(count, make) {
  var html = '';
  for (var i = 0; i < count; i++) html += make(i);
  return html;
}

function drawGardenArt() {
  var crownCircles = [[250, 74, 28], [276, 50, 32], [318, 38, 34], [360, 50, 32], [390, 74, 28], [292, 86, 26], [344, 86, 26], [318, 70, 34]];
  return '<defs>' +
    '<linearGradient id="advSkyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9E2FF"/><stop offset=".65" stop-color="#E4F4FF"/><stop offset="1" stop-color="#FFF1DA"/></linearGradient>' +
    '<linearGradient id="advHillBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDF3C4"/><stop offset="1" stop-color="#A4E3A8"/></linearGradient>' +
    '<linearGradient id="advGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94E08F"/><stop offset="1" stop-color="#5FBF72"/></linearGradient>' +
    '<linearGradient id="advTrunk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D8AA7A"/><stop offset="1" stop-color="#B07E54"/></linearGradient>' +
    '<radialGradient id="advLeafBack" cx="317" cy="30" r="100" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7EDB94"/><stop offset="1" stop-color="#3FAE66"/></radialGradient>' +
    '<radialGradient id="advLeafFront" cx="300" cy="24" r="80" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#C6F7CF"/><stop offset="1" stop-color="#76D58F"/></radialGradient>' +
    '</defs>' +
    '<rect width="640" height="260" fill="url(#advSkyG)"/>' +
    // smiling sun with turning rays and a soft glow
    '<circle cx="585" cy="46" r="40" fill="#FFE9A8" opacity=".45"/>' +
    '<g class="adv-tap adv-sun" data-tap="sun"><g class="adv-spin">' +
    advRepeat(8, function (i) { var a = i * Math.PI / 4; return '<line x1="' + (585 + Math.cos(a) * 23).toFixed(1) + '" y1="' + (46 + Math.sin(a) * 23).toFixed(1) + '" x2="' + (585 + Math.cos(a) * 31).toFixed(1) + '" y2="' + (46 + Math.sin(a) * 31).toFixed(1) + '" stroke="#F5B83D" stroke-width="3.5" stroke-linecap="round"/>'; }) +
    '</g><circle cx="585" cy="46" r="18" fill="#FFE58F" ' + ADV_LINE + '/><circle cx="579" cy="43" r="2.2" fill="#514168"/><circle cx="591" cy="43" r="2.2" fill="#514168"/>' +
    '<path d="M578 51q7 6 14 0" fill="none" ' + ADV_LINE + '/><circle cx="574" cy="50" r="3" fill="#FFB8C8"/><circle cx="596" cy="50" r="3" fill="#FFB8C8"/></g>' +
    '<g class="adv-drift"><g transform="translate(70 22)">' + ADV_CLOUD + '</g></g>' +
    '<g class="adv-drift adv-drift-slow"><g transform="translate(420 40) scale(.75)">' + ADV_CLOUD + '</g></g>' +
    // two layers of rolling hills
    '<path d="M-10 186Q90 140 200 176T420 168T650 156V240H-10Z" fill="url(#advHillBack)" ' + ADV_LINE + '/>' +
    '<path d="M-10 206Q120 178 260 200T520 192T650 190V240H-10Z" fill="#93DB98" stroke="#514168" stroke-width="1.6"/>' +
    // white picket fence
    '<rect x="-4" y="207" width="648" height="5" fill="#FFFFFF" ' + ADV_LINE + '/><rect x="-4" y="220" width="648" height="5" fill="#FFFFFF" ' + ADV_LINE + '/>' +
    advRepeat(25, function (i) { var x = i * 27; return '<path d="M' + x + ' 232V202l7-8 7 8v30z" fill="#FFFFFF" ' + ADV_LINE + '/>'; }) +
    '<rect x="-4" y="232" width="648" height="32" fill="url(#advGrass)" ' + ADV_LINE + '/>' +
    advRepeat(14, function (i) { var x = 18 + i * 46; return '<path class="adv-grass" d="M' + x + ' 240l3-7 3 7M' + (x + 8) + ' 241l2-5 2 5" fill="none" stroke="#4FA06C" stroke-width="2" stroke-linecap="round"/>'; }) +
    // flowers that sway (tap one to make it spin)
    [[44, '#F8B9D5'], [92, '#FFE58F'], [468, '#C9B6F2'], [536, '#F8B9D5'], [604, '#FFE58F']].map(function (f, i) {
      return '<g class="adv-tap adv-flower" data-tap="flower" style="animation-delay:-' + i * 0.7 + 's"><path d="M' + f[0] + ' 234v-20" stroke="#3BAA6E" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M' + f[0] + ' 226q-8-2-9-8q7 0 9 8z" fill="#7FD3A6" stroke="#514168" stroke-width="1.2"/>' +
        '<g class="adv-petals" style="transform-origin:' + f[0] + 'px 210px">' + advRepeat(5, function (k) { var a = k * Math.PI * 2 / 5; return '<circle cx="' + (f[0] + Math.cos(a) * 6).toFixed(1) + '" cy="' + (210 + Math.sin(a) * 6).toFixed(1) + '" r="5" fill="' + f[1] + '" stroke="#514168" stroke-width="1.4"/>'; }) +
        '<circle cx="' + f[0] + '" cy="210" r="3.6" fill="#F5B83D" stroke="#514168" stroke-width="1.4"/></g></g>';
    }).join('') +
    // a butterfly flutters around (two wings on each side, spots, a body and curly antennae) and a bird flies across
    '<defs><linearGradient id="advWingTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC7DD"/><stop offset="1" stop-color="#FF8CB8"/></linearGradient>' +
    '<linearGradient id="advWingLow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3D6FF"/><stop offset="1" stop-color="#B49CF0"/></linearGradient></defs>' +
    '<g class="adv-butterfly"><g class="adv-wings">' +
    '<g>' + '<path d="M-1.5 -1C-6 -12 -17 -14 -18 -6C-19 0 -10 2 -1.5 0z" fill="url(#advWingTop)" stroke="#514168" stroke-width="1.3" stroke-linejoin="round"/>' +
    '<path d="M-1.5 1C-8 2 -14 7 -12 12C-10 16 -4 12 -1.5 4z" fill="url(#advWingLow)" stroke="#514168" stroke-width="1.3" stroke-linejoin="round"/>' +
    '<circle cx="-11" cy="-6" r="2.4" fill="#FFFFFF" opacity=".85"/><circle cx="-14.5" cy="-3.5" r="1.3" fill="#FFFFFF" opacity=".85"/><circle cx="-7.5" cy="8" r="1.6" fill="#FFE58F"/>' +
    '</g>' +
    '<g>' + '<path d="M1.5 -1C6 -12 17 -14 18 -6C19 0 10 2 1.5 0z" fill="url(#advWingTop)" stroke="#514168" stroke-width="1.3" stroke-linejoin="round"/>' +
    '<path d="M1.5 1C8 2 14 7 12 12C10 16 4 12 1.5 4z" fill="url(#advWingLow)" stroke="#514168" stroke-width="1.3" stroke-linejoin="round"/>' +
    '<circle cx="11" cy="-6" r="2.4" fill="#FFFFFF" opacity=".85"/><circle cx="14.5" cy="-3.5" r="1.3" fill="#FFFFFF" opacity=".85"/><circle cx="7.5" cy="8" r="1.6" fill="#FFE58F"/>' +
    '</g></g>' +
    '<ellipse cx="0" cy="1" rx="1.8" ry="7" fill="#514168"/><circle cx="0" cy="-7" r="2.2" fill="#514168"/>' +
    '<path d="M-1 -8.5C-3 -13 -5 -15 -7 -15M1 -8.5C3 -13 5 -15 7 -15" fill="none" stroke="#514168" stroke-width="1.2" stroke-linecap="round"/>' +
    '<circle cx="-7" cy="-15" r="1.3" fill="#514168"/><circle cx="7" cy="-15" r="1.3" fill="#514168"/></g>' +
    // a bird flies across
    '<path class="adv-bird" d="M0 0q6-7 12 0q6-7 12 0" fill="none" stroke="#514168" stroke-width="2.2" stroke-linecap="round"/>' +
    // ----- Hoot's tree -----
    '<ellipse cx="317" cy="237" rx="92" ry="7" fill="#3E8A57" opacity=".25"/>' +
    // a long branch to the right for the swing (drawn first, so the crown covers its start)
    '<path d="M330 142C370 134 430 126 486 122" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
    '<path d="M330 142C370 134 430 126 486 122" fill="none" stroke="#B9875A" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M474 122q6-10 16-8q-4 10-16 8zM420 128q4-10 14-10q-2 10-14 10z" fill="#6ED08A" stroke="#514168" stroke-width="1.2"/>' +
    // the swing hangs low and sways; tap it (or walk to it and press Climb Up) to ride it
    '<g class="adv-swing adv-tap" data-tap="swing">' +
    '<rect x="432" y="122" width="54" height="96" fill="transparent"/>' + // makes the whole swing easy to tap
    '<path d="M446 126V206M472 124V206" stroke="#8B6A4E" stroke-width="2.2"/>' +
    '<rect x="438" y="204" width="42" height="9" rx="4" fill="#FF8CB8" stroke="#514168" stroke-width="2"/>' +
    '<path d="M446 206v5M459 206v5M472 206v5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>' +
    '</g>' +
    // trunk with bark lines, roots and the rose vine
    '<path d="M300 232V112q0-6 6-6h22q6 0 6 6v120z" fill="url(#advTrunk)" ' + ADV_LINE + '/>' +
    '<path d="M300 232c-8 0-16-3-20 0M334 232c8 0 16-3 20 0" fill="none" ' + ADV_LINE + '/>' +
    '<path d="M311 214v-16M326 180v-14M312 150v-12" stroke="#A3734A" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M306 228q18-18 2-34t10-32q12-14-6-26" fill="none" stroke="#3BAA6E" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M313 214q-6-3-7-8q6 1 7 8zM309 176q6-4 8-9q-7 1-8 9z" fill="#7FD3A6" stroke="#514168" stroke-width="1"/>' +
    flowerAt(321, 206, 3.2, '#FF8CB8') + flowerAt(304, 170, 3, '#FFC2DA') + flowerAt(324, 140, 3.2, '#FF8CB8') +
    // the fork where the animal sits at the top
    '<path d="M306 118L282 96M328 118L352 96" stroke="#514168" stroke-width="11" stroke-linecap="round"/>' +
    '<path d="M306 118L282 96M328 118L352 96" stroke="#B9875A" stroke-width="7" stroke-linecap="round"/>' +
    // apples hang under the leaves (tap one and it drops!)
    [[256, 113], [281, 120], [358, 120], [388, 112]].map(function (a) {
      return '<g class="adv-tap adv-apple" data-tap="apple"><path d="M' + a[0] + ' ' + (a[1] - 12) + 'v6" stroke="#6B4B2E" stroke-width="1.6"/>' +
        '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="7" fill="#F2706B" stroke="#514168" stroke-width="1.8"/>' +
        '<path d="M' + a[0] + ' ' + (a[1] - 7) + 'q3-4 7-3" fill="none" stroke="#3BAA6E" stroke-width="2" stroke-linecap="round"/><circle cx="' + (a[0] - 2.5) + '" cy="' + (a[1] - 2.5) + '" r="1.8" fill="#FFFFFF" opacity=".8"/></g>';
    }).join('') +
    // a big fluffy crown: an outlined back layer, then brighter leaves and soft highlights on top
    '<g class="adv-crown">' +
    crownCircles.map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#514168" stroke="#514168" stroke-width="5"/>'; }).join('') +
    crownCircles.map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="url(#advLeafBack)"/>'; }).join('') +
    [[262, 62, 20], [290, 42, 24], [322, 32, 24], [356, 42, 22], [304, 66, 22], [340, 64, 20]].map(function (c) {
      return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="url(#advLeafFront)"/>';
    }).join('') +
    '<path d="M268 50q10-12 24-12M304 26q12-8 26-4M350 36q10 0 16 8" fill="none" stroke="#E6FBEA" stroke-width="4.5" stroke-linecap="round"/>' +
    advRepeat(9, function (i) { var x = 250 + i * 17, y = 76 + (i % 3) * 10; return '<path d="M' + x + ' ' + y + 'q4-3 8 0" fill="none" stroke="#3E9A60" stroke-width="2" stroke-linecap="round"/>'; }) +
    '</g>' +
    // leaves drifting down from the tree
    advRepeat(6, function (i) { return '<path class="adv-petal" style="animation-delay:-' + (i * 1.1).toFixed(1) + 's" d="M' + (250 + i * 26) + ' 104q5-5 10 0q-5 5-10 0z" fill="' + (i % 2 ? '#8FE0A3' : '#FFC2DA') + '" stroke="#514168" stroke-width=".8"/>'; }) +
    // a few flowers in the grass around the roots
    flowerAt(270, 236, 3, '#FF8CB8') + flowerAt(286, 240, 2.6, '#FFE58F') + flowerAt(350, 238, 3, '#C9B6F2') + flowerAt(366, 241, 2.6, '#FFC2DA');
}

// one flower: 5 petals around a yellow middle
function flowerAt(x, y, r, color) {
  return '<g class="adv-blossom">' + advRepeat(5, function (k) {
    var a = k * Math.PI * 2 / 5 - Math.PI / 2;
    return '<circle cx="' + (x + Math.cos(a) * r).toFixed(1) + '" cy="' + (y + Math.sin(a) * r).toFixed(1) + '" r="' + r + '" fill="' + color + '" stroke="#514168" stroke-width="1"/>';
  }) + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.75).toFixed(1) + '" fill="#FFD54F" stroke="#514168" stroke-width="1"/></g>';
}

function drawPlayroomArt() {
  var bulbColors = ['#FF8CB8', '#FFE58F', '#7FD3A6', '#A9D9FA', '#C9B6F2'];
  return '<defs><linearGradient id="advWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8E2FF"/><stop offset=".6" stop-color="#F6EEFF"/><stop offset="1" stop-color="#FFEFE4"/></linearGradient>' +
    '<linearGradient id="advWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BDDFB"/><stop offset="1" stop-color="#4FAEE6"/></linearGradient>' +
    '<linearGradient id="advTiles" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6F6FC"/><stop offset="1" stop-color="#CDEBF7"/></linearGradient>' +
    '<pattern id="advDots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="1.8" fill="#7B4FD6" opacity=".12"/></pattern></defs>' +
    '<rect width="640" height="260" fill="url(#advWall)"/><rect width="640" height="232" fill="url(#advDots)"/>' +
    // twinkling fairy lights
    '<path d="M0 10Q160 44 320 10Q480 44 640 10" fill="none" stroke="#514168" stroke-width="1.6"/>' +
    advRepeat(16, function (i) {
      var x = 20 + i * 40, t = (x % 320) / 320, y = 10 + 34 * 2 * t * (1 - t);
      return '<ellipse class="adv-bulb" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's" cx="' + x + '" cy="' + (y + 6).toFixed(1) + '" rx="4.5" ry="6" fill="' + bulbColors[i % 5] + '" stroke="#514168" stroke-width="1.4"/>';
    }) +
    // an arched window with a sunny sky, a rainbow and a drifting cloud, framed by curtains
    '<defs><linearGradient id="advWinSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD3FA"/><stop offset="1" stop-color="#DDF3FF"/></linearGradient>' +
    '<linearGradient id="advCurtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFB3CF"/><stop offset=".5" stop-color="#FFD3E3"/><stop offset="1" stop-color="#FF9EC2"/></linearGradient>' +
    '<clipPath id="advWin"><path d="M30 126V92a34 34 0 0 1 68 0v34z"/></clipPath></defs>' +
    '<g transform="translate(0 14)">' +
    '<path d="M24 130V92a40 40 0 0 1 80 0v38z" fill="#FFFFFF" ' + ADV_LINE + '/>' +
    '<g clip-path="url(#advWin)"><rect x="28" y="54" width="72" height="74" fill="url(#advWinSky)"/>' +
    '<path d="M34 128a30 30 0 0 1 60 0" fill="none" stroke="#FF8CB8" stroke-width="4"/><path d="M39 128a25 25 0 0 1 50 0" fill="none" stroke="#FFE58F" stroke-width="4"/><path d="M44 128a20 20 0 0 1 40 0" fill="none" stroke="#7FD3A6" stroke-width="4"/><path d="M49 128a15 15 0 0 1 30 0" fill="none" stroke="#A9D9FA" stroke-width="4"/>' +
    '<circle cx="84" cy="74" r="7" fill="#FFE07A" stroke="#514168" stroke-width="1.4"/>' +
    '<g class="adv-drift adv-drift-win"><g transform="translate(22 78) scale(.42)">' + ADV_CLOUD + '</g></g></g>' +
    '<path d="M30 126V92a34 34 0 0 1 68 0v34z" fill="none" ' + ADV_LINE + '/>' +
    '<path d="M64 58v68M30 100h68" stroke="#FFFFFF" stroke-width="3"/><path d="M64 58v68M30 100h68" fill="none" stroke="#514168" stroke-width="1" opacity=".35"/>' +
    // curtains tied back with little bows
    '<path d="M18 54q14 2 18 10q-6 22 4 44q-6 14-2 26h-20z" fill="url(#advCurtain)" ' + ADV_LINE + '/>' +
    '<path d="M110 54q-14 2-18 10q6 22-4 44q6 14 2 26h20z" fill="url(#advCurtain)" ' + ADV_LINE + '/>' +
    '<path d="M14 54h100" stroke="#B9875A" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="54" r="3.5" fill="#FFD54F" stroke="#514168" stroke-width="1.2"/><circle cx="114" cy="54" r="3.5" fill="#FFD54F" stroke="#514168" stroke-width="1.2"/>' +
    '<circle cx="35" cy="108" r="3" fill="#C9B6F2" stroke="#514168" stroke-width="1.2"/><circle cx="93" cy="108" r="3" fill="#C9B6F2" stroke="#514168" stroke-width="1.2"/>' +
    // window sill
    '<rect x="16" y="128" width="96" height="8" rx="4" fill="#FFFFFF" ' + ADV_LINE + '/>' +
    '</g>' +
    // a beach ball by the pool (tap it to bounce!)
    '<ellipse cx="246" cy="234" rx="16" ry="4" fill="#514168" opacity=".12"/>' +
    '<g class="adv-tap adv-ball" data-tap="ball"><circle cx="246" cy="218" r="14" fill="#FFFFFF" ' + ADV_LINE + '/>' +
    '<path d="M246 204a14 14 0 0 1 12 7l-12 7z" fill="#FF8CB8"/><path d="M258 225a14 14 0 0 1-12 7v-14z" fill="#FFD54F"/><path d="M234 225a14 14 0 0 1 0-14l12 7z" fill="#7CCBF5"/>' +
    '<circle cx="246" cy="218" r="14" fill="none" ' + ADV_LINE + '/><circle cx="246" cy="218" r="3" fill="#FFFFFF" stroke="#514168" stroke-width="1.4"/></g>' +
    // tiled floor and the pool
    '<rect x="-4" y="232" width="648" height="32" fill="url(#advTiles)" ' + ADV_LINE + '/>' +
    advRepeat(20, function (i) { return '<path d="M' + (i * 32 + 16) + ' 234v26" stroke="#BFE0F2" stroke-width="2"/>'; }) +
    '<path d="M440 222q0-6 6-6h200v48H440z" fill="url(#advWater)" ' + ADV_LINE + '/>' +
    '<clipPath id="advPool"><rect x="442" y="218" width="200" height="44"/></clipPath>' +
    '<g clip-path="url(#advPool)"><g class="adv-waves"><path d="M420 232q8-5 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/></g>' +
    advRepeat(5, function (i) { return '<circle class="adv-rise" style="animation-delay:-' + (i * 0.8).toFixed(1) + 's" cx="' + (470 + i * 34) + '" cy="258" r="' + (2.5 + (i % 2)) + '" fill="#FFFFFF" opacity=".8"/>'; }) + '</g>' +
    // rubber duck (tap it!)
    '<g class="adv-tap adv-duck" data-tap="duck"><path d="M590 230c-2-14 10-18 18-14 4-10 18-8 18 2 0 6-4 9-8 10 8 2 10 12 2 16h-22c-6 0-8-8-8-14z" fill="#FFD54F" ' + ADV_LINE + '/>' +
    '<path d="M626 216l9 2-8 4z" fill="#F6A04D" stroke="#514168" stroke-width="1.4"/><circle cx="618" cy="213" r="1.8" fill="#514168"/></g>' +
    // ladder, platform and the striped slide
    '<path d="M124 232V64M152 232V64" stroke="#F2A93B" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M124 212h28M124 190h28M124 168h28M124 146h28M124 124h28M124 102h28M124 80h28" stroke="#F2A93B" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M300 232V112M380 232V186" stroke="#C9B6F2" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="116" y="58" width="92" height="10" rx="5" fill="#FF8CB8" stroke="#514168" stroke-width="2.2"/>' +
    '<path d="M200 64C290 66 345 140 390 186S450 226 482 230" fill="none" stroke="#514168" stroke-width="20" stroke-linecap="round"/>' +
    '<path d="M200 64C290 66 345 140 390 186S450 226 482 230" fill="none" stroke="#5FB3EA" stroke-width="15" stroke-linecap="round"/>' +
    '<path class="adv-slide-stripes" d="M206 64C294 68 346 140 391 185S451 224 480 228" fill="none" stroke="#CDEBFD" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round"/>';
}

function drawNightArt() {
  var stars = [[40, 30], [96, 70], [150, 22], [210, 58], [262, 18], [420, 24], [452, 70], [500, 40], [548, 82], [612, 96], [118, 120], [36, 110], [600, 140], [470, 120]];
  return '<defs><linearGradient id="advNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F1C4C"/><stop offset=".55" stop-color="#433A80"/><stop offset="1" stop-color="#9A72B4"/></linearGradient>' +
    '<linearGradient id="advPeak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B7A8E6"/><stop offset="1" stop-color="#8573C0"/></linearGradient>' +
    '<linearGradient id="advNightGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F8466"/><stop offset="1" stop-color="#2D6650"/></linearGradient>' +
    '<radialGradient id="advMoonGlow"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".55"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="640" height="260" fill="url(#advNight)"/>' +
    // soft northern lights
    '<path class="adv-aurora" d="M-20 70C80 30 160 90 260 50S440 20 540 60S660 40 680 30V0H-20z" fill="#7FE0C2" opacity=".14"/>' +
    '<path class="adv-aurora adv-aurora-2" d="M-20 50C100 80 200 20 320 50S500 80 680 40V0H-20z" fill="#C9A6FF" opacity=".12"/>' +
    stars.map(function (s, i) { return '<circle class="adv-twinkle" style="animation-delay:-' + (i * 0.43).toFixed(2) + 's" cx="' + s[0] + '" cy="' + s[1] + '" r="' + (i % 3 ? 1.6 : 2.4) + '" fill="#FFF6D6"/>'; }).join('') +
    // big stars to tap
    [[72, 46], [236, 34], [480, 92], [530, 20]].map(function (s, i) {
      return '<g class="adv-tap adv-star" data-tap="star" style="animation-delay:-' + i * 0.6 + 's"><path d="M' + s[0] + ' ' + (s[1] - 9) + 'l2.6 6.4 6.4 2.6-6.4 2.6-2.6 6.4-2.6-6.4-6.4-2.6 6.4-2.6z" fill="#FFD84D" stroke="#514168" stroke-width="1.4" stroke-linejoin="round"/></g>';
    }).join('') +
    '<g class="adv-shoot"><path d="M0 0l-46 16" stroke="#FFF6D6" stroke-width="2.6" stroke-linecap="round"/><circle cx="0" cy="0" r="3" fill="#FFFFFF"/></g>' +
    // sleepy moon (tap it!)
    '<circle cx="585" cy="44" r="48" fill="url(#advMoonGlow)"/>' +
    '<g class="adv-tap adv-moon" data-tap="moon"><circle cx="585" cy="44" r="19" fill="#FFE58F" ' + ADV_LINE + '/><circle cx="594" cy="37" r="16" fill="#28245A"/>' +
    '<path d="M574 44q3 3 6 0" fill="none" ' + ADV_LINE + '/><path d="M574 52q4 3 8 0" fill="none" ' + ADV_LINE + '/></g>' +
    '<g class="adv-drift adv-drift-slow" opacity=".5"><g transform="translate(470 54) scale(.5)">' + ADV_CLOUD + '</g></g>' +
    '<path d="M-10 232L80 150L150 200L230 130L330 210L420 140L520 196L600 120L650 170V232Z" fill="#3A3272" ' + ADV_LINE + '/>' +
    // snowy tips on the far mountains
    [[80, 150], [230, 130], [420, 140], [600, 120]].map(function (m) {
      return '<path d="M' + m[0] + ' ' + m[1] + 'l12 11-5-1-7 5-7-5-5 1z" fill="#E9E4FF" stroke="#514168" stroke-width="1.4" stroke-linejoin="round"/>';
    }).join('') +
    '<rect x="-4" y="232" width="648" height="32" fill="url(#advNightGround)" ' + ADV_LINE + '/>' +
    // pine trees
    [[22, 1], [58, .8], [628, .7]].map(function (p) {
      return '<g class="adv-abs" transform="translate(' + p[0] + ' 232) scale(' + p[1] + ')"><path d="M-3 0v-10h6v10z" fill="#8B6A4E" stroke="#514168" stroke-width="1.6"/><path d="M0 -70l18 30h-8l14 22H-24l14-22h-8z" fill="#2F6E57" ' + ADV_LINE + '/></g>';
    }).join('') +
    // the big mountain, its trail and glowing lanterns
    '<path d="M120 232L330 32L540 232z" fill="url(#advPeak)" ' + ADV_LINE + '/>' +
    '<path d="M330 32L540 232H420z" fill="#514168" opacity=".16"/>' +
    '<path d="M330 32l30 30-14-4-16 12-16-12-14 4z" fill="#FFFFFF" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>' +
    // ridges, rocks and little pines on the slopes
    '<path d="M250 150l18 10M380 110l16 12M420 180l20 8M200 200l14 6" stroke="#514168" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>' +
    [[190, 214, .45], [470, 206, .5], [400, 168, .38], [262, 120, .32]].map(function (t) {
      return '<g class="adv-abs" transform="translate(' + t[0] + ' ' + t[1] + ') scale(' + t[2] + ')"><path d="M0 -60l16 28h-7l12 20H-21l12-20h-7z" fill="#3E7D63" stroke="#514168" stroke-width="3"/></g>';
    }).join('') +
    [[150, 226, 9], [512, 224, 7], [360, 226, 6]].map(function (r) {
      return '<ellipse cx="' + r[0] + '" cy="' + r[1] + '" rx="' + r[2] + '" ry="' + (r[2] * 0.6).toFixed(1) + '" fill="#9C90C9" stroke="#514168" stroke-width="1.6"/>';
    }).join('') +
    '<polyline points="166,229 294,192 230,156 346,120 288,88 323,62" fill="none" stroke="#FFF6D6" stroke-width="3.5" stroke-dasharray="9 7" stroke-linecap="round" stroke-linejoin="round"/>' +
    [[294, 192], [230, 156], [346, 120], [288, 88]].map(function (l, i) {
      return '<circle class="adv-glow" style="animation-delay:-' + i * 0.5 + 's" cx="' + l[0] + '" cy="' + l[1] + '" r="11" fill="#FFE066" opacity=".35"/><circle cx="' + l[0] + '" cy="' + l[1] + '" r="5" fill="#FFE066" stroke="#514168" stroke-width="1.4"/>';
    }).join('') +
    // a little tent with a glowing lantern
    '<g transform="translate(96 232)"><path d="M-26 0L0 -40L26 0z" fill="#FFB37A" ' + ADV_LINE + '/><path d="M0 -40L26 0H8z" fill="#E8895A" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M0 -40L-6 0H6z" fill="#5B3E78" stroke="#514168" stroke-width="1.6"/><path d="M0 -40l-4 -6M0 -40l5 -5" stroke="#514168" stroke-width="2" stroke-linecap="round"/>' +
    '<circle class="adv-glow" cx="-18" cy="-8" r="8" fill="#FFE066" opacity=".35"/><rect x="-21" y="-12" width="6" height="8" rx="2" fill="#FFE066" stroke="#514168" stroke-width="1.4"/></g>' +
    // glowing mushrooms in the grass
    [[130, 233], [548, 234], [70, 236]].map(function (m, i) {
      return '<g class="adv-glow" style="animation-delay:-' + i * 0.7 + 's"><path d="M' + (m[0] - 1.5) + ' ' + m[1] + 'v-5h3v5z" fill="#F4EEFF" stroke="#514168" stroke-width="1"/><path d="M' + (m[0] - 6) + ' ' + (m[1] - 5) + 'a6 5 0 0 1 12 0z" fill="#9BE7FF" stroke="#514168" stroke-width="1.2"/></g>';
    }).join('') +
    // the campsite: a campfire with a little grill on top (don't walk into it!)
    '<ellipse cx="572" cy="236" rx="30" ry="5" fill="#FFB36B" opacity=".25"/>' +
    '<g class="adv-tap adv-fire" data-tap="fire">' +
    '<path d="M550 236l44-10M550 226l44 10" stroke="#8B6A4E" stroke-width="6" stroke-linecap="round"/>' +
    [[548, 238], [560, 240], [584, 240], [596, 238]].map(function (r) { return '<ellipse cx="' + r[0] + '" cy="' + r[1] + '" rx="5" ry="3.4" fill="#A79BD0" stroke="#514168" stroke-width="1.3"/>'; }).join('') +
    '<path class="adv-flame" d="M572 228c-12-4-12-18-2-28 0 8 4 10 6 10 0-8 4-14 10-18-2 10 8 14 6 26-2 8-10 12-20 10z" fill="#FF9F68" ' + ADV_LINE + '/>' +
    '<path class="adv-flame adv-flame-in" d="M576 226c-6-2-6-10 0-14 0 4 2 6 4 6 0-4 2-6 4-8 0 6 4 8 2 12-1 4-5 5-10 4z" fill="#FFE07A"/>' +
    '<path d="M552 206h40M552 210h40M556 204v28M588 204v28" stroke="#6F6A86" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M554 206v6M562 206v6M570 206v6M578 206v6M586 206v6" stroke="#6F6A86" stroke-width="1.6"/>' +
    '</g>' +
    // a stump with a bag of marshmallows and roasting sticks (tap it to toast one!)
    '<g class="adv-tap adv-mallow-bag" data-tap="marshmallow"><rect x="598" y="190" width="42" height="50" fill="transparent"/>' +
    '<path d="M604 236v-14h22v14z" fill="#B9875A" ' + ADV_LINE + '/><ellipse cx="615" cy="222" rx="11" ry="4" fill="#E2B88A" ' + ADV_LINE + '/>' +
    '<path d="M607 220l-4-16h16l-3 16z" fill="#FFFFFF" stroke="#514168" stroke-width="1.6" stroke-linejoin="round"/><path d="M605 208h12" stroke="#FF8CB8" stroke-width="2.4"/>' +
    '<rect x="607" y="210" width="5" height="5" rx="1.6" fill="#FFF6E8" stroke="#514168" stroke-width="1"/><rect x="611" y="213" width="5" height="5" rx="1.6" fill="#FFF6E8" stroke="#514168" stroke-width="1"/>' +
    '<path d="M622 222l8-26M626 222l10-24" stroke="#8B6A4E" stroke-width="2" stroke-linecap="round"/></g>' +
    // the roasting stick your animal holds while toasting (shown only then)
    '<g class="adv-roast"><path d="M538 216L566 206" stroke="#8B6A4E" stroke-width="2.6" stroke-linecap="round"/>' +
    '<rect class="adv-mallow" x="562" y="200" width="10" height="10" rx="3.2" stroke="#514168" stroke-width="1.6"/></g>' +
    // fireflies
    advRepeat(6, function (i) { return '<circle class="adv-firefly" style="animation-delay:-' + (i * 1.3).toFixed(1) + 's" cx="' + (60 + i * 100) + '" cy="' + (200 - (i % 3) * 24) + '" r="2.6" fill="#FFF3A0"/>'; });
}

var LOADING_WORLD_ART = { garden: drawGardenArt, playroom: drawPlayroomArt, night: drawNightArt };
addTownWorlds(); // Kidventure Town and its shops (town.js)

var loadingAdventure = null; // the running adventure (so a new loading screen replaces the old one)

function loadingWorldFor(scene) {
  return LOADING_WORLDS[scene] ? scene : 'town'; // no background picked yet: Kidventure Town
}

// Puts Hoot's Adventure in the loading card (the only loading game on this page)
function addLoadingAdventures(box, scene) {
  var card = box && box.querySelector('.discovery-card');
  var playArea = card && card.querySelector('.room-play-area');
  if (!playArea) return;
  var title = card.querySelector('.room-header .panel-title');
  var scoreBadge = card.querySelector('.room-count-badge');
  var world = loadingWorldFor(scene); // no background picked yet: Kidventure Town

  // On this page the loading screen is only Hoot's Adventure. The shared Break the Bricks game
  // (still used on the other pages) is taken off the page, which also stops it and its arrow keys.
  var panel = document.createElement('div');
  panel.className = 'room-play-area adv-panel'; // the same white panel as the bricks game
  panel.dataset.advScene = scene && LOADING_WORLDS[scene] ? scene : '';
  var topBadge = document.createElement('div');
  topBadge.className = 'room-count-badge adv-top-badge';
  topBadge.innerHTML = drawSmallIcon('star', 'small-icon') + '<span id="adv-top-text">Top: 0</span>';
  if (scoreBadge) scoreBadge.parentNode.replaceChild(topBadge, scoreBadge);
  playArea.parentNode.replaceChild(panel, playArea);

  // the world matches the background picked for the show; the chips let a kid switch
  function startWorld(name) {
    world = name;
    if (title) title.textContent = LOADING_WORLDS[world].title;
    startLoadingAdventure(panel, world);
  }
  startWorld(world);
  panel.addEventListener('click', function (event) {
    var chip = event.target.closest('[data-adv-world]');
    var now = loadingAdventure && loadingAdventure.worldName;
    if (chip && chip.getAttribute('data-adv-world') !== now) { // (inside a shop, the Town chip takes you back outside)
      playHootSound('tap');
      startWorld(chip.getAttribute('data-adv-world'));
    }
  });
}

// When the game can't be made (for example with no internet), kids can still play in Kidventure Town
function addTownOffer(box) {
  var card = box && box.querySelector('.room-error-card');
  var actions = card && card.querySelector('.room-error-actions');
  if (!actions) return;
  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'button button-white town-offer-btn';
  button.innerHTML = drawSmallIcon('compass', 'small-icon') + '<span>Play in Kidventure Town</span>';
  actions.appendChild(button);
  button.onclick = function () {
    button.disabled = true;
    var panel = document.createElement('div');
    panel.className = 'room-play-area adv-panel town-offer-panel';
    card.appendChild(panel);
    startLoadingAdventure(panel, 'town');
    panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
}

// Each world and each shop in town has its own music. They reuse our tunes: the town theme for the street,
// and the Young Inventors Lab tunes inside the shops (all in sounds/, listed in sounds/CREDITS.md).
var LOADING_MUSIC = {
  town: 'music-town', 'town-house': 'lab-lobby', 'town-bakery': 'lab-hq-potion', 'town-market': 'lab-hq-machine',
  'town-library': 'lab-hq-memory', garden: 'music-menu', playroom: 'music-bossa', night: 'music-lullaby'
};
// The tune for the world you are in now ('' when no loading world is playing)
function loadingMusicTrack() {
  return loadingAdventure && !loadingAdventure.stopped ? (LOADING_MUSIC[loadingAdventure.worldName] || '') : '';
}
// Stops the loading world when the loading screen goes away (its timers and its arrow keys)
function stopLoadingAdventure() {
  if (loadingAdventure) loadingAdventure.stop();
  loadingAdventure = null;
}

var PAD_ARROW = '<svg class="adv-pad-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5c.5 0 1 .3 1.3.8l6 10.4c.6 1-.1 2.3-1.3 2.3H6c-1.2 0-1.9-1.3-1.3-2.3l6-10.4c.3-.5.8-.8 1.3-.8z" fill="currentColor"/></svg>';

function startLoadingAdventure(panel, worldName, opts) {
  if (loadingAdventure) loadingAdventure.stop();
  opts = opts || {};
  var world = LOADING_WORLDS[worldName];
  var inTown = worldName.indexOf('town') === 0; // the street or one of its shops
  var avatar = (typeof getLoadingAvatar === 'function' && getLoadingAvatar()) || 'owl'; // the page picks the animal
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasSwing = worldName === 'garden';
  panel.innerHTML =
    (function () {
      if (inTown && worldName !== 'town') {
        return ''; // the door takes you back outside
      }
      return '';
    })() +
    '<div class="adv-play-row">' +
    '<div class="adv-stage adv-' + worldName + '" aria-label="' + world.title + '">' +
    '<svg class="adv-art" viewBox="0 0 640 260" preserveAspectRatio="none" aria-hidden="true">' + LOADING_WORLD_ART[worldName]() + '</svg>' +
    (worldName === 'garden' ? '<span class="adv-prize adv-trophy">' + sketchIcon('trophy') + '</span>' : '') +
    (worldName === 'night' ? '<span class="adv-prize adv-flag">' + sketchIcon('flag') + '</span>' : '') +
    (worldName === 'playroom' ? '<span class="adv-ring adv-ring-hero"></span><span class="adv-ring adv-ring-cat"></span><span class="adv-splash">' + WATER_SPLASH_SVG + '</span>' : '') +
    (world.bike !== undefined ? '<div class="adv-bike adv-tap" data-tap="bike">' + TOWN_BIKE_SVG + '</div>' : '') +
    (world.busStop !== undefined ? '<div class="adv-bus adv-tap" data-tap="bus">' + TOWN_BUS_SVG + '<span class="bus-seat">' + avatarImage(avatar, '') + '</span></div>' : '') +
    (worldName === 'town-library' ? '<div class="adv-book" aria-hidden="true"></div>' : '') +
    (worldName === 'town-market' ? '<div class="adv-cart">' + townCartSvg([]) + '</div>' : '') +
    (inTown ? '<div class="adv-bakebag" hidden></div><div class="adv-grocerybag" hidden></div><div class="adv-mycake" hidden></div>' : '') +
    (inTown && typeof townPurse !== 'undefined' && townPurse && townPurse.show ? '<b class="adv-purse" aria-live="polite"></b>' : '') + // your coins, on pages without their own purse
    // the adding-up question at the bakery and the checkout
    ((worldName === 'town-bakery' || worldName === 'town-market') ? '<div class="town-quiz" hidden><p class="town-quiz-q"></p><div class="town-quiz-row"></div></div>' : '') + // the bags you carry: bakery and groceries
    '<div class="adv-actor adv-cat" data-tap="cat">' + TREE_CAT_SVG + '<span class="adv-meow" aria-hidden="true">Meow!</span></div>' +
    '<div class="adv-actor adv-hero' + (worldName === 'town-bakery' ? ' is-shopping' : '') + '">' + avatarImage(avatar, 'adv-hero-img') +
    '<button type="button" class="adv-hint" hidden><span class="adv-hint-arrow" aria-hidden="true">&#9650;</span><span class="adv-hint-word"></span></button></div>' +
    '<p class="adv-bubble" aria-live="polite"></p>' +
    '</div>' +
    // a game-controller arrow pad beside the picture: up/down to climb, left/right to run
    '<div class="adv-side">' +
    '<div class="adv-dpad" role="group" aria-label="Move">' +
    '<button type="button" class="adv-pad adv-pad-up" data-adv-move="1" aria-label="Climb up">' + PAD_ARROW + '<span class="adv-pad-word">Up</span></button>' +
    '<button type="button" class="adv-pad adv-pad-left" data-adv-run="-1" aria-label="Run left">' + PAD_ARROW + '<span class="adv-pad-word">Left</span></button>' +
    '<span class="adv-pad-dot" aria-hidden="true"></span>' +
    '<button type="button" class="adv-pad adv-pad-right" data-adv-run="1" aria-label="Run right">' + PAD_ARROW + '<span class="adv-pad-word">Right</span></button>' +
    '<button type="button" class="adv-pad adv-pad-down" data-adv-move="-1" aria-label="Go down">' + PAD_ARROW + '<span class="adv-pad-word">Down</span></button>' +
    '</div>' +
    '<button type="button" class="button button-white adv-btn adv-btn-tag" data-adv-tag aria-pressed="false">' +
    // a tiny cat and your animal chasing each other inside the button
    '<span class="tag-chase" aria-hidden="true"><span class="tag-chase-runner tag-chase-hero">' + avatarImage(avatar, '') + '</span>' +
    '<span class="tag-chase-runner tag-chase-cat">' + TREE_CAT_SVG + '</span></span>' +
    '<span class="adv-tag-label">Play Tag</span></button>' +
    '</div>' +
    '</div>' +
    (world.room ? '' : '<p class="adv-help">') + (world.room ? '' : inTown ? TOWN_HELP[worldName] : ('Use the arrow pad or the arrow keys: up and down to climb, left and right to run. Press Play Tag and run away from the cat!' +
    (hasSwing ? ' Tap the swing to ride it.' : '') + (worldName === 'night' ? ' Tap the marshmallows (or press Up by the fire) to toast one!' : '') +
    ' Tap things in the picture for surprises!')) + (world.room ? '' : '</p>');
  var topText = document.getElementById('adv-top-text');

  var stage = panel.querySelector('.adv-stage');
  var hero = stage.querySelector('.adv-hero');
  var cat = stage.querySelector('.adv-cat');
  var bubble = stage.querySelector('.adv-bubble');
  var tagButton = panel.querySelector('[data-adv-tag]');
  var swingArt = stage.querySelector('.adv-swing');
  var bikeEl = stage.querySelector('.adv-bike');
  var cartEl = stage.querySelector('.adv-cart');
  var busEl = stage.querySelector('.adv-bus');
  function newRiders() { busEl.querySelector('.bus-people').innerHTML = townBusPeople(); } // different people every time the bus comes
  if (busEl) newRiders();
  var bookEl = stage.querySelector('.adv-book');
  var hintEl = stage.querySelector('.adv-hint');
  var bakeBagEl = stage.querySelector('.adv-bakebag');
  var groceryBagEl = stage.querySelector('.adv-grocerybag');
  var myCakeEl = stage.querySelector('.adv-mycake');
  var purseEl = stage.querySelector('.adv-purse');
  function drawPurse() { purseEl.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#FFC93F" stroke="#514168" stroke-width="2.2"/><circle cx="12" cy="12" r="6.6" fill="#FFE08A"/><path d="M12 7.4 L13.4 10.4 L16.6 10.7 L14.2 12.8 L15 16 L12 14.3 L9 16 L9.8 12.8 L7.4 10.7 L10.6 10.4 Z" fill="#F0A23A"/></svg><span>' + townPurse.coins() + '</span>'; }
  if (purseEl) { drawPurse(); townPurse.changed = drawPurse; }
  // the card's title follows the place you are in
  var cardTitle = panel.closest('.discovery-card') && panel.closest('.discovery-card').querySelector('.room-header .panel-title');
  if (cardTitle) cardTitle.textContent = world.title;

  // Each world has its own sounds: leaves on the tree, a wooden ladder, crunchy gravel on the mountain
  var CLIMB_SOUND = { garden: 'rustle', playroom: 'ladder', night: 'crunch', town: 'ladder', 'town-house': 'ladder' }[worldName];
  var RUN_SOUND = worldName === 'night' ? 'crunch' : 'run';
  var RUN_SPEED = 28;            // % of the stage width per second
  var base = world.path[0];      // where the climb starts, on the ground
  var GROUND_MIN = world.ground ? world.ground[0] : 4;
  var GROUND_MAX = world.ground ? world.ground[1] : worldName === 'playroom' ? 64 : 96; // don't run into the pool
  var SWING = { x: 459, y: 125, rope: 84, spot: 459 / 6.4 }; // the swing's branch point in the picture (640 x 260)
  var CAMP = worldName === 'night' ? { fire: 572 / 6.4, toast: 527 / 6.4 } : null; // the campfire, and where you stand to toast

  // Lengths along the path, so the animal moves at the same speed on every part
  function measure(points) {
    var lengths = [0];
    for (var i = 1; i < points.length; i++) {
      var dx = (points[i][0] - points[i - 1][0]) * 2.46; // the stage is 640 x 260, so about 2.5 times wider than tall
      var dy = points[i][1] - points[i - 1][1];
      lengths.push(lengths[i - 1] + Math.sqrt(dx * dx + dy * dy));
    }
    return lengths;
  }
  function pointOn(points, lengths, p) {
    if (p <= 0) return [points[0][0] + p * 30, points[0][1]]; // before the start: wait a little to the left
    var target = Math.min(p, 1) * lengths[lengths.length - 1];
    for (var i = 1; i < points.length; i++) {
      if (lengths[i] >= target) {
        var part = (target - lengths[i - 1]) / ((lengths[i] - lengths[i - 1]) || 1);
        return [points[i - 1][0] + (points[i][0] - points[i - 1][0]) * part, points[i - 1][1] + (points[i][1] - points[i - 1][1]) * part];
      }
    }
    return points[points.length - 1];
  }
  function clampGround(x) { return Math.max(GROUND_MIN, Math.min(GROUND_MAX, x)); }
  var ROUND_STREET = worldName === 'town'; // in the street you can run off one end and come back in at the other
  function freeGround(x) { return ROUND_STREET ? x : clampGround(x); }
  function sign(n) { return n > 0 ? 1 : n < 0 ? -1 : 0; }
  var pathLengths = measure(world.path);
  // Where the real climb starts (in the garden you walk along the grass first, then climb at the tree trunk)
  var CLIMB_AT = 0;
  for (var ci = 0; ci < world.path.length - 1; ci++) { if (world.path[ci + 1][1] > world.path[ci][1] + 0.5) { CLIMB_AT = ci; break; } }
  var climbSpotX = world.path[CLIMB_AT][0];
  var climbSpotP = CLIMB_AT ? pathLengths[CLIMB_AT] / pathLengths[pathLengths.length - 1] : 0;
  function nearClimb() {
    return !world.noClimb && (Math.abs(state.groundX - base[0]) < 14 || Math.abs(state.groundX - climbSpotX) < 14);
  }
  function closerToClimbSpot() { return CLIMB_AT > 0 && Math.abs(state.groundX - climbSpotX) < Math.abs(state.groundX - base[0]); }

  function updateBadge() {
    if (topText && topText.parentNode) topText.parentNode.style.display = inTown ? 'none' : ''; // the town has no counter: just play
    if (inTown) return;
    if (topText) topText.textContent = 'Top: ' + state.tops + (state.tags ? ' \u00B7 Escapes: ' + state.tags : '') +
      (state.marshmallows ? ' \u00B7 Marshmallows: ' + state.marshmallows : '');
  }
  var slideLengths = world.slide ? measure(world.slide) : null;
  var startX = opts.x !== undefined && opts.x !== null ? opts.x : world.startX !== undefined ? world.startX : base[0];

  var state = {
    active: true, stopped: false,
    p: 0, goal: 0, catP: -0.12, hold: 0,
    groundX: startX, groundGoal: null, run: 0, runDist: 0,
    catX: startX - 3.6, wantSwing: false, wantClimb: false,
    worldName: worldName, wantAction: null, skipTap: false,
    biking: false, bikeX: world.bike, cart: [], busy: false,
    bus: { x: -16, phase: 'arrive', t: 0, rider: false }, cartParked: false, book: null, readToken: 0, autoHold: false, hint: '',
    tag: null, tagWait: 0, catDash: null, catWrap: 0, tags: 0,
    swingAngle: 0, swingS: 0, swingC: 1, paddleTime: 0,
    marshmallows: 0, hurtWait: 0, catHurtWait: 0, wantToast: false, toastHalf: false,
    mode: 'walk', modeTime: 0, tops: 0,
    lastInput: performance.now(), lastX: null, catLastX: null, lastStep: 0,
    stop: function () {
      state.stopped = true;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    }
  };
  loadingAdventure = state;

  function say(text) {
    bubble.textContent = text;
    bubble.classList.remove('is-showing');
    void bubble.offsetWidth; // restart the pop animation
    bubble.classList.add('is-showing');
  }

  function place(el, point, lastKey) {
    el.style.left = point[0] + '%';
    el.style.bottom = point[1] + '%';
    if (state[lastKey] !== null && Math.abs(point[0] - state[lastKey]) > 0.05) {
      el.classList.toggle('is-facing-left', point[0] < state[lastKey]);
    }
    state[lastKey] = point[0];
  }
  function pop(el) {
    el.classList.add('is-popping');
    setTimeout(function () { el.classList.remove('is-popping'); }, 500);
  }
  function onTheGround() { return state.p <= 0.0001 && state.goal <= 0.0001; }

  function input() {
    state.lastInput = performance.now();
    if (state.mode === 'demo') state.mode = 'walk';
  }
  function move(direction) {
    input();
    state.skipTap = false;
    if (state.mode === 'swing') { if (direction < 0) hopOff(); return; }
    state.autoHold = false;
    if (state.mode === 'read') { if (direction < 0) stopReading(''); state.skipTap = true; return; }
    if (state.mode === 'sit') { if (direction < 0) standUp(); state.skipTap = true; return; }
    if (state.mode === 'walk' && inTown && townMove(direction)) { state.skipTap = true; return; } // doors, the bike, the bus, shopping, books
    if (state.mode === 'toast') { if (direction < 0) stopToast('Maybe next time!'); return; }
    if (state.mode !== 'walk') return;
    // next to the campfire, "up" means toast a marshmallow
    if (direction > 0 && CAMP && onTheGround() && Math.abs(state.groundX - CAMP.toast) < 8) { startToast(); return; }
    // next to the swing, "up" means hop on the swing
    if (direction > 0 && hasSwing && onTheGround() && Math.abs(state.groundX - SWING.spot) < 6) { startSwing(); return; }
    // Up does what the tiny button says. Away from the climb, with nothing to do, Up is a jump.
    if (direction > 0 && onTheGround() && !nearClimb()) { state.skipTap = true; jump(); return; }
    if (direction > 0 && onTheGround() && closerToClimbSpot()) { state.skipTap = true; climbAll(); return; } // by the tree trunk: climb from right here
    state.hold = direction;
    state.groundGoal = null;
  }
  function runTo(direction) {
    input();
    if (state.mode === 'swing') hopOff();
    if (state.mode === 'toast') stopToast('Maybe next time!');
    if (state.mode === 'read') stopReading('');
    if (state.mode === 'sit') standUp();
    if (state.mode !== 'walk') return;
    state.autoHold = false;
    if (!onTheGround()) { state.goal = 0; state.hold = 0; } // hop back down first, then run
    state.run = direction;
    if (state.groundGoal !== null && sign(state.groundGoal - state.groundX) !== direction) state.groundGoal = null; // turning around
    state.wantSwing = state.wantClimb = state.wantClimbAll = state.wantToast = false;
    state.wantAction = null;
  }

  // ----- Marshmallows at the campfire (Mountain Hike) -----
  function startToast() {
    if (state.tag) endTag('');
    state.mode = 'toast';
    state.modeTime = 0;
    state.toastHalf = false;
    state.run = state.hold = 0;
    state.groundGoal = null;
    state.groundX = CAMP.toast;
    hero.classList.remove('is-facing-left', 'is-moving'); // face the fire
    place(hero, [state.groundX, base[1]], 'lastX');
    stage.classList.add('is-toasting');
    playHootSound('crackle');
    say('Toasting a marshmallow over the fire...');
  }
  function stopToast(text) {
    stage.classList.remove('is-toasting');
    state.mode = 'walk';
    if (text) say(text);
  }
  // ----- The campfire is hot! Walk into it and you hop back -----
  function ouch() {
    var side = state.groundX < CAMP.fire ? -1 : 1;
    state.run = 0;
    state.groundGoal = clampGround(CAMP.fire + side * 12);
    state.wantSwing = state.wantClimb = state.wantClimbAll = state.wantToast = false;
    state.hurtWait = 1.2;
    playHootSound('ouch');
    say('Ouch! Too hot! Stay away from the fire.');
    hero.classList.add('is-hurt');
    setTimeout(function () { hero.classList.remove('is-hurt'); }, 650);
  }
  function catOuch() {
    var side = state.catX < CAMP.fire ? -1 : 1;
    var spot = clampGround(CAMP.fire + side * 11);
    if (state.tag) state.catDash = spot; else state.catX = spot;
    state.catHurtWait = 1.5;
    playHootSound('hiss');
    meow();
    say('Hiss! The cat says that is hot!');
    cat.classList.add('is-hurt');
    setTimeout(function () { cat.classList.remove('is-hurt'); }, 650);
  }

  // ----- Tag with the black cat: it chases you, then you chase it -----
  function updateTagButton() {
    tagButton.querySelector('.adv-tag-label').textContent = state.tag ? 'Stop Tag' : 'Play Tag';
    tagButton.setAttribute('aria-pressed', state.tag ? 'true' : 'false');
    tagButton.classList.toggle('is-on', !!state.tag);
    stage.classList.toggle('is-tag', !!state.tag);
  }
  function endTag(text) {
    state.tag = null;
    state.catDash = null;
    updateTagButton();
    if (text) say(text);
  }
  function toggleTag() {
    input();
    if (state.tag) { endTag('Good game of tag!'); return; }
    if (world.room) { say('Tag is for outside!'); return; }
    state.wantAction = null;
    if (state.mode === 'swing') hopOff();
    if (state.mode === 'bus') { // you are on the bus: the cat runs after it
      state.tag = 'cat';
      state.catDash = null;
      state.meowTime = 1;
      updateTagButton();
      meow();
      say('Meow! The cat is running after the bus!');
      return;
    }
    if (state.mode !== 'walk') return;
    if (!onTheGround()) { state.p = state.goal = 0; state.hold = 0; } // come straight down to play
    state.tag = 'cat';
    startChase(); // the cat leaps behind you and waits a moment: your head start
    updateTagButton();
    meow();
    say('Meow! The cat is coming to get you. Run!');
  }
  function updateTag(dt) {
    var dx = state.groundX - state.catX;
    if (state.catDash !== null) {
      // a big leap to its spot behind you
      var d = state.catDash - state.catX;
      var step = 75 * dt;
      state.catX = state.catX + sign(d) * Math.min(Math.abs(d), step);
      if (Math.abs(d) <= step) state.catDash = null;
      return true;
    }
    if (state.tagWait > 0) { state.tagWait = state.tagWait - dt; return false; } // your head start
    if (state.catWrap) { catGoesAround(30, dt); return true; } // you went around the street: the cat comes around after you
    // the cat chases you, a bit slower than you, so you can get away
    state.chaseTime = state.chaseTime + dt;
    state.catX = state.catX + sign(dx) * Math.min(Math.abs(dx), 22 * dt);
    state.meowTime = (state.meowTime || 0) + dt;
    if (state.meowTime > 2.2) { state.meowTime = 0; meow(); } // meow while chasing
    // stay away for 5 seconds: one escape
    state.escapeTime = state.escapeTime + dt;
    if (state.escapeTime > 5) {
      state.escapeTime = 0;
      state.tags = state.tags + 1;
      updateBadge();
      playHootSound('sparkle');
      say('You got away! Keep running!');
    }
    if (Math.abs(dx) < 4 && state.chaseTime > 1.2) {
      // caught! The cat leaps behind you again and the chase goes on
      playHootSound('hop');
      meow();
      say('Caught you! Run again!');
      startChase();
    }
    return true;
  }
  // You are on the bus. The cat runs along behind it, out of the picture and in again on the other side
  function catAfterBus(dt) {
    var bus = state.bus, before = state.catX;
    if (!state.tag) { // not playing: the cat waits in the street
      state.catWrap = 0;
      var home = Math.max(4, Math.min(96, state.catX));
      state.catX = state.catX + sign(home - state.catX) * Math.min(Math.abs(home - state.catX), 26 * dt);
    } else if (state.catWrap) catGoesAround(26, dt);
    else {
      if (bus.phase === 'leave' && bus.x > 88 || bus.phase === 'away') { if (state.catX > -5) state.catWrap = 1; } // the bus drove off: run after it
      else {
        var spot = Math.max(-6, bus.x - 17); // just behind the bus (bus.x is its middle)
        state.catX = state.catX + sign(spot - state.catX) * Math.min(Math.abs(spot - state.catX), 19 * dt);
      }
      state.meowTime = (state.meowTime || 0) + dt;
      if (state.meowTime > 2.2) { state.meowTime = 0; meow(); }
    }
    place(cat, [state.catX, base[1]], 'catLastX');
    return Math.abs(state.catX - before) > 0.02;
  }
  // The cat always starts BEHIND you: on the side your animal is not facing
  function leapBehind() {
    var facing = hero.classList.contains('is-facing-left') ? -1 : 1;
    var behind = -facing;
    var room = behind < 0 ? state.groundX - GROUND_MIN : GROUND_MAX - state.groundX;
    state.catDash = clampGround(state.groundX + behind * Math.min(22, room));
    // with a wall right behind you, the cat starts close, so you get a longer head start
    return room;
  }
  function startChase() {
    var room = leapBehind();
    state.tagWait = room < 10 ? 1.8 : 1.2;
    state.chaseTime = 0;
    state.escapeTime = 0;
    state.meowTime = 1.4; // a meow right when it starts chasing
    pop(cat);
  }
  // the cat says "Meow!" (a little word pops up over it)
  function meow() {
    playHootSound('meow');
    cat.classList.remove('is-meowing');
    void cat.offsetWidth;
    cat.classList.add('is-meowing');
  }

  // ----- The swing (garden) -----
  function startSwing() {
    if (state.tag) endTag('');
    state.mode = 'swing';
    state.modeTime = 0;
    state.run = state.hold = 0;
    state.groundGoal = null;
    state.swingS = 0; state.swingC = 1;
    swingArt.classList.add('is-riding');
    hero.classList.add('is-swinging');
    hero.classList.remove('is-moving');
    playHootSound('hop');
    say('Wheee! Press Go Down to hop off.');
  }
  function hopOff() {
    var rad = state.swingAngle * Math.PI / 180;
    state.groundX = clampGround((SWING.x - SWING.rope * Math.sin(rad)) / 6.4);
    swingArt.classList.remove('is-riding');
    swingArt.style.transform = '';
    hero.classList.remove('is-swinging');
    hero.style.transform = '';
    state.mode = 'walk';
    state.p = state.goal = 0;
    place(hero, [state.groundX, base[1]], 'lastX');
    pop(hero);
    playHootSound('land');
    say('Hop! Back on the grass.');
  }

  Array.prototype.forEach.call(panel.querySelectorAll('[data-adv-move], [data-adv-run]'), function (button) {
    var isRun = button.hasAttribute('data-adv-run');
    var direction = Number(button.getAttribute(isRun ? 'data-adv-run' : 'data-adv-move'));
    var pressedAt = 0;
    function go() { pressedAt = performance.now(); if (isRun) runTo(direction); else move(direction); }
    // a quick tap takes one step; holding keeps going
    function release() {
      if (!pressedAt) return;
      var quick = performance.now() - pressedAt < 260;
      pressedAt = 0;
      if (isRun) { state.run = 0; if (quick) tapStep(direction, 'run'); }
      else { state.hold = 0; if (quick) tapStep(direction, 'climb'); }
    }
    button.onpointerdown = function (event) {
      event.preventDefault();
      if (button.setPointerCapture) { try { button.setPointerCapture(event.pointerId); } catch (e) {} } // keep going even if the finger slides a little
      go();
    };
    button.onpointerup = button.onpointerleave = button.onpointercancel = release;
    button.onkeydown = function (event) { if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) { event.preventDefault(); go(); } };
    button.onkeyup = release;
  });
  tagButton.onclick = toggleTag;
  // One step from a quick tap on the arrow pad
  function tapStep(direction, kind) {
    if (state.mode !== 'walk') return;
    if (kind !== 'run' && (state.skipTap || world.noClimb)) { state.skipTap = false; return; } // the press already did something
    if (kind === 'run') {
      var from = state.groundGoal !== null && sign(state.groundGoal - state.groundX) === direction ? state.groundGoal : state.groundX;
      state.groundGoal = state.biking ? from + direction * 16 : freeGround(from + direction * 10); // taps add up
      if (ROUND_STREET && state.groundGoal > 97) state.groundGoal = Math.max(state.groundGoal, 8 + streetLoop()); // go all the way to the other end
      if (ROUND_STREET && state.groundGoal < 3) state.groundGoal = Math.min(state.groundGoal, 92 - streetLoop());
      state.wantSwing = state.wantClimb = state.wantClimbAll = false;
      state.wantAction = null;
    } else if (direction > 0) {
      if (onTheGround() && Math.abs(state.groundX - base[0]) > 0.5) { state.groundGoal = base[0]; state.wantClimb = true; } // walk to the start, then climb
      else state.goal = Math.min(1, Math.max(state.p, state.goal) + 0.12);
    } else {
      state.goal = Math.max(0, Math.min(state.p, state.goal) - 0.12);
    }
  }

  // Tap things in the picture for a surprise; tap the ground to walk there; tap the climb to go up a little
  var TAP_SOUNDS = { apple: 'fall', flower: 'sparkle', sun: 'sparkle', ball: 'hop', duck: 'wobble', star: 'sparkle', moon: 'sparkle', fire: 'crackle' };
  stage.onclick = function (event) {
    input();
    var thing = event.target.closest('[data-tap]');
    var kind = thing && thing.getAttribute('data-tap');
    var doorEl = event.target.closest('[data-door]');
    if (inTown && (doorEl || thing) && townTapThing(thing, kind, doorEl)) return;
    if (kind === 'marshmallow') {
      if (state.mode === 'toast' || state.mode !== 'walk') return;
      if (!onTheGround()) { state.goal = 0; state.hold = 0; }
      if (state.tag) endTag('');
      state.run = 0;
      state.groundGoal = CAMP.toast; // walk over to the fire, then toast
      state.wantToast = true;
      state.wantSwing = state.wantClimb = state.wantClimbAll = false;
      return;
    }
    if (kind === 'swing') {
      if (state.mode === 'swing') { hopOff(); return; }
      if (state.mode !== 'walk') return;
      if (!onTheGround()) { state.goal = 0; state.hold = 0; } // climb down, then walk to the swing
      if (state.tag) endTag('');
      state.run = 0;
      state.groundGoal = SWING.spot; // walk over, then hop on
      state.wantSwing = true;
      state.wantClimb = false;
      return;
    }
    if (thing) {
      if (thing.classList.contains('is-tapped')) return;
      thing.classList.add('is-tapped');
      if (kind !== 'cat') playHootSound(TAP_SOUNDS[kind] || 'tap'); // the cat meows instead
      if (kind === 'cat') { meow(); if (!state.tag) say('Meow! The cat says hi!'); }
      if (kind === 'fire') say('Crackle, crackle! So warm!');
      if (kind === 'duck') say('Squeak squeak!');
      if (kind === 'ball') say('Boing!');
      setTimeout(function () { thing.classList.remove('is-tapped'); }, kind === 'apple' ? 2600 : 1100);
      return;
    }
    if (state.mode === 'swing') { hopOff(); return; }
    if (state.mode === 'sit') standUp();
    if (state.mode === 'read') stopReading('');
    if (state.mode !== 'walk') return;
    state.autoHold = false;
    var box = stage.getBoundingClientRect();
    var x = (event.clientX - box.left) / (box.width || 1) * 100;
    if (!world.noClimb && !state.biking && onTheGround() && CLIMB_AT > 0 && Math.abs(x - climbSpotX) < 6) { climbAll(); return; } // tapped the tree trunk
    if (world.noClimb || state.biking || onTheGround() && Math.abs(x - base[0]) > 8) {
      if (!onTheGround()) { state.goal = 0; state.hold = 0; }
      state.groundGoal = clampGround(x); // walk to where the child tapped
      state.wantSwing = state.wantClimb = state.wantClimbAll = false;
      state.wantAction = null;
    } else {
      climbAll(); // walk to the start if needed, then climb all the way up
    }
  };
  var ARROWS = { ArrowUp: 1, ArrowDown: -1, ArrowLeft: -1, ArrowRight: 1 };
  function onKeyDown(event) {
    if (!state.active || state.making || !document.body.contains(stage) || !(event.key in ARROWS)) return;
    event.preventDefault(); // don't scroll the page while playing
    if (event.repeat) return;
    keyDownAt[event.key] = performance.now();
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') runTo(ARROWS[event.key]);
    else move(ARROWS[event.key]);
  }
  var keyDownAt = {};
  function onKeyUp(event) {
    if (!(event.key in ARROWS)) return;
    var isRun = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
    if (isRun) state.run = 0; else state.hold = 0;
    // a quick key press takes one step, like a quick tap on the pad
    if (keyDownAt[event.key] && performance.now() - keyDownAt[event.key] < 260) tapStep(ARROWS[event.key], isRun ? 'run' : 'climb');
    keyDownAt[event.key] = 0;
  }
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  function reachTop() {
    state.tops = state.tops + 1;
    if (inTown) townBag.waves = townBag.waves + 1; // waving from the library roof or the window
    updateBadge();
    say(world.topText);
    stage.classList.add('is-celebrating');
    if (worldName === 'town-house') { stage.classList.add('is-window-open'); playHootSound('whoosh'); }
    playHootSound(worldName === 'playroom' ? 'slide' : 'cheer');
    state.mode = worldName === 'playroom' ? 'slide' : 'celebrate';
    state.modeTime = 0;
  }
  // ===== Kidventure Town: doors, the bicycle, the bakery, the supermarket =====
  function later(ms, fn) { setTimeout(function () { if (!state.stopped) fn(); }, ms); } // skipped if the world has changed
  function xOf(el) {
    var box = stage.getBoundingClientRect(), r = el.getBoundingClientRect();
    return (r.left + r.width / 2 - box.left) / (box.width || 1) * 100;
  }
  function flash(el, ms) {
    el.classList.add('is-tapped');
    setTimeout(function () { el.classList.remove('is-tapped'); }, ms || 1100);
  }
  // walk over to a spot, then do something there
  function goThenDo(x, fn) {
    if (state.mode !== 'walk') return;
    if (state.tag && fn !== boardBus && fn !== startBike) endTag(''); // the cat keeps chasing you when you hop on the bus or the bicycle
    if (!onTheGround()) { state.goal = 0; state.hold = 0; }
    state.run = 0;
    state.wantSwing = state.wantClimb = state.wantClimbAll = false;
    x = clampGround(x);
    if (onTheGround() && Math.abs(state.groundX - x) < 1.2) { state.groundGoal = null; fn(); return; }
    state.groundGoal = x;
    state.wantAction = fn;
  }
  function nearDoor() {
    var doors = world.doors || [];
    for (var i = 0; i < doors.length; i++) if (Math.abs(state.groundX - doors[i].x) < 4.5) return doors[i];
    return null;
  }
  function goToWorld(name, x) {
    state.mode = 'leaving';
    stage.classList.add('is-leaving'); // a quick fade, then the new place
    later(120, function () { startLoadingAdventure(panel, name, { x: x }); });
  }
  function useDoor(door) {
    if (state.mode === 'door' || state.mode === 'leaving') return;
    if (state.biking) hopOffBike(true);
    state.mode = 'door';
    state.run = state.hold = 0;
    state.groundGoal = null;
    state.groundX = door.x;
    place(hero, [state.groundX, base[1]], 'lastX');
    if (door.knock) {
      // knock, knock! The baker opens the door with a cake for you
      playHootSound('knock');
      say('Knock, knock!');
      later(380, function () { playHootSound('knock'); });
      later(1200, function () {
        stage.classList.add('is-bakery-open');
        playHootSound('ding');
        townBag.treats = townBag.treats + 1;
        pop(hero);
        say('A cake for you!');
      });
      later(3400, function () { goToWorld(door.to); });
      return;
    }
    stage.setAttribute('data-opening-door', door.id);
    stage.classList.add('is-door-open');
    playHootSound(door.id === 'market' ? 'whoosh' : 'tap');
    later(220, function () { goToWorld(door.to, door.toX); });
  }
  // the bicycle: hop on, ride fast, hop off
  function startBike() {
    state.biking = true;
    state.groundX = state.bikeX;
    hero.classList.add('is-biking');
    bikeEl.classList.add('is-riding');
    playHootSound('bell');
  }
  // You can run or ride off one end of the street and come back in at the other end, like the bus
  function streetEdge() { return state.biking ? 111 : 105; }          // how far past the picture you go (the bicycle is longer)
  function streetLoop() { return streetEdge() * 2 - 100; }            // the jump to the other end
  function goAround() {
    var x = state.groundX, edge = streetEdge(), loop = streetLoop();
    var way = x > edge ? 1 : x < 100 - edge ? -1 : 0;
    if (way) {
      state.groundX = x - way * loop;
      if (state.groundGoal !== null) state.groundGoal = state.groundGoal - way * loop;
      state.lastX = null; // (keep facing the same way)
      state.catDash = null;
      state.catWrap = state.catWrap === -way ? 0 : way; // the cat runs out after you, and comes in after you (unless you came straight back)
    }
    // never stop where nobody can see you: keep going until you are back in the picture
    if (!state.run && state.groundGoal === null && (state.groundX > 97 || state.groundX < 3)) {
      var goingLeft = hero.classList.contains('is-facing-left');
      if (state.groundX > 97) state.groundGoal = goingLeft ? 92 : 8 + loop;
      else state.groundGoal = goingLeft ? 92 - loop : 8;
    }
  }
  // the cat runs out of the picture on one side and comes back in on the other
  function catGoesAround(speed, dt) {
    state.catX = state.catX + state.catWrap * speed * dt;
    if (state.catX > 106 || state.catX < -6) { state.catX = state.catWrap > 0 ? -6 : 106; state.catWrap = 0; state.catLastX = null; }
  }
  function hopOffBike(quiet) {
    state.biking = false;
    state.groundGoal = null;
    state.groundX = clampGround(state.groundX);
    state.bikeX = state.groundX;
    hero.classList.remove('is-biking');
    bikeEl.classList.remove('is-riding', 'is-rolling');
    if (!quiet) playHootSound('land');
  }
  // a little jump (Up with nothing to do)
  function jump() {
    hero.classList.remove('is-jumping');
    void hero.offsetWidth;
    hero.classList.add('is-jumping');
    playHootSound('hop');
    later(520, function () { hero.classList.remove('is-jumping'); });
  }
  // ----- the bakery: every time, the baker picks up your treat, rings it up at the register, and hands it to you -----
  function renderBakeBag() {
    if (bakeBagEl) {
      bakeBagEl.hidden = !townBag.treatList.length;
      bakeBagEl.innerHTML = townBakeBagSvg(townBag.treatList);
    }
    if (groceryBagEl) {
      groceryBagEl.hidden = !townBag.groceryList.length;
      groceryBagEl.innerHTML = townGroceryBagSvg(townBag.groceryList);
    }
    if (myCakeEl) {
      myCakeEl.hidden = !townBag.cakes.length;
      myCakeEl.innerHTML = townBag.cakes.length ? townCarriedCakeSvg() : '';
    }
  }
  // ----- the big cake: tap it to make your own. Your animal carries the finished cake -----
  var BIG_CAKE_X = 236 / 6.4;
  function makeCake() {
    if (!state.busy && !canPay(7)) return; // the biggest cake: 3 layers and a top
    if (state.busy) return;
    state.busy = state.making = true;
    state.mode = 'shop';
    state.run = state.hold = 0;
    state.groundGoal = null;
    hero.classList.remove('is-moving');
    playHootSound('sparkle');
    openTownCakeMaker(panel, avatar, function (cake) {
      state.making = state.busy = false;
      state.mode = 'walk';
      if (!cake) return;
      payForCake(cake);
    });
  }
  // the baker carries the boxed cake to the register, you add up the coins and pay, and the box is yours
  function payForCake(cake) {
    var price = townCakePrice(cake), heroX = state.groundX * 6.4;
    var baker = stage.querySelector('.town-baker-walk'), moving = stage.querySelector('.town-bake-moving');
    var register = stage.querySelector('.town-register'), till = stage.querySelector('.town-bake-till-text'), board = stage.querySelector('.town-bake-sum');
    var piece = svgPiece('adv-abs town-bake-piece', townBoxedCakeArt(cake));
    function bakerTo(x) { baker.style.transform = 'translateX(' + (x - 372) + 'px)'; }
    function boxTo(x, y, size) { piece.style.transform = 'translate(' + x + 'px, ' + y + 'px) scale(' + size + ')'; }
    state.busy = true;
    state.mode = 'shop';
    showSum(board, '');
    bakerTo(300);
    boxTo(236, 145, .3);
    moving.appendChild(piece);
    void piece.getBoundingClientRect();
    say('Your cake is ready!');
    later(700, function () { bakerTo(410); boxTo(350, 145, .3); }); // over to the register
    later(1350, function () {
      register.classList.add('is-ringing');
      if (till) till.textContent = price;
      playHootSound('beep');
      later(160, function () { playHootSound('ding'); });
      var before = state.bakeSpent || 0, after = before + price; // your treats from this visit count too
      var parts = before ? [before, price] : cake.layers.map(function () { return 2; }).concat(cake.top ? [1] : []);
      var sum = parts.join(' + ');
      state.bakeSpent = after;
      if (parts.length < 2) { showSum(board, townCoins(price)); clearSumSoon(board); say(townCoins(price) + ', please!'); later(450, handOver); return; }
      showSum(board, sum + ' = ?');
      askSum(sum, after, function (right) {
        showSum(board, sum + ' = ' + after);
        clearSumSoon(board);
        say(right ? 'Yes! ' + townCoins(after) + '!' : 'It is ' + townCoins(after) + '.');
        later(300, handOver);
      });
    });
    // the baker hands you the box
    function handOver() {
      spend(price);
      bakerTo(Math.max(240, Math.min(452, heroX + 50)));
      boxTo(heroX, 145, .3);
      stage.classList.add('is-serving');
      later(650, function () { boxTo(heroX + (hero.classList.contains('is-facing-left') ? -32 : 32), 226, .12); }); // over the counter to you
      later(1150, function () {
        piece.remove();
        register.classList.remove('is-ringing');
        stage.classList.remove('is-serving');
        townBag.cakes.push(cake); // on top of the ones you already have
        renderBakeBag();
        pop(myCakeEl);
        pop(hero);
        playHootSound('cheer');
        say('Enjoy your cake!');
        state.mode = 'walk';
        state.busy = false;
      });
    }
  }
  function serveTreat(el) {
    if (state.busy) return;
    var treat = el.getAttribute('data-treat');
    var price = TOWN_TREAT_PRICE[treat] || 2;
    if (!canPay(price)) return;
    state.busy = true;
    var baker = stage.querySelector('.town-baker-walk');
    var moving = stage.querySelector('.town-bake-moving');
    var register = stage.querySelector('.town-register');
    var till = stage.querySelector('.town-bake-till-text');
    var spot = /translate\(([\d.]+) ([\d.]+)\)/.exec(el.firstChild.getAttribute('transform')) || [0, 300, 180];
    var tx = Number(spot[1]), ty = Number(spot[2]);
    var heroX = state.groundX * 6.4; // your animal, in picture units
    function bakerTo(x) { baker.style.transform = 'translateX(' + (Math.max(200, Math.min(452, x)) - 372) + 'px)'; return Math.max(200, Math.min(452, x)); }
    function pieceTo(x, y, size) { piece.style.transform = 'translate(' + x + 'px, ' + y + 'px) scale(' + (size || 1) + ')'; }
    state.mode = 'shop';
    state.run = state.hold = 0;
    state.groundGoal = null;
    hero.classList.remove('is-moving');
    flash(el, 600);
    playHootSound('tap');
    // 1. the baker walks over to the treat and picks it up
    var bx = bakerTo(tx);
    var piece = svgPiece('adv-abs town-bake-piece', townTreatArt(treat));
    pieceTo(tx, ty);
    moving.appendChild(piece);
    later(560, function () { pieceTo(bx + 22, 142, 1.15); });
    // 2. over to the register: ka-ching!
    later(1150, function () { bakerTo(452); pieceTo(470, 140, 1.15); });
    later(1700, function () {
      register.classList.add('is-ringing');
      if (till) till.textContent = price;
      playHootSound('beep');
      later(160, function () { playHootSound('ding'); });
      // add it up: what you spent on this visit + this treat. The child works out the total.
      var before = state.bakeSpent || 0; // starts at 0 on every visit, so old shopping is not added
      var after = before + price;
      var board = stage.querySelector('.town-bake-sum');
      state.bakeSpent = after;
      if (!before) { showSum(board, townCoins(price)); clearSumSoon(board); later(450, handOver); return; }
      showSum(board, before + ' + ' + price + ' = ?');
      askSum(before + ' + ' + price, after, function (right) {
        showSum(board, before + ' + ' + price + ' = ' + after);
        clearSumSoon(board);
        say(right ? 'Yes! ' + townCoins(after) + '!' : 'It is ' + townCoins(after) + '.');
        later(300, handOver);
      });
    });
    // 3. the baker hands the treat to you, and it goes in your bag
    function handOver() {
      spend(price);
      bakerTo(heroX); pieceTo(Math.max(200, Math.min(500, heroX)), 146, 1.15); stage.classList.add('is-serving'); // over the counter to you
      later(600, function () { pieceTo(heroX + (hero.classList.contains('is-facing-left') ? 19 : -19), 222, 0.5); }); // ...and down into your bag
      later(1050, function () {
        piece.remove();
        register.classList.remove('is-ringing');
        stage.classList.remove('is-serving');
        townBag.treats = townBag.treats + 1;
        townBag.treatList.push(treat);
        renderBakeBag();
        if (bakeBagEl) pop(bakeBagEl);
        pop(hero);
        playHootSound('hop');
        if (!stage.querySelector('.town-quiz:not([hidden])')) say('Yum, a ' + (TOWN_TREATS[treat] || 'treat') + '!');
        state.mode = 'walk';
        state.busy = false;
        if (state.wantCake) { state.wantCake = false; goThenDo(BIG_CAKE_X, makeCake); } // you tapped the big cake while the baker was busy
      });
    }
  }
  // ----- real coins: a page can set townPurse = { coins(), spend(n) }. Without it, shopping stays pretend -----
  function canPay(n) {
    if (typeof townPurse === 'undefined' || !townPurse || townPurse.coins() >= n) return true;
    var more = n - townPurse.coins();
    playHootSound('wobble');
    say('You need ' + more + ' more ' + (more === 1 ? 'coin' : 'coins') + '. Do a job' + (townPurse.show ? ' in Kidventure World' : '') + ' to earn some!');
    return false;
  }
  function spend(n) { if (typeof townPurse !== 'undefined' && townPurse) townPurse.spend(n); }
  function itemPrice(item) { return (TOWN_ITEMS[item] && TOWN_ITEMS[item].price) || 1; }
  // ----- the supermarket: food goes in the cart, then the cashier scans each thing at the checkout -----
  function renderCart() { if (cartEl) cartEl.innerHTML = townCartSvg(state.cart); }
  function pickItem(el) {
    if (state.cart.length >= 10) { say('Cart full! Time to pay.'); return; }
    if (!canPay(state.cart.reduce(function (sum, item) { return sum + itemPrice(item); }, itemPrice(el.getAttribute('data-item'))))) return;
    state.cartParked = false; // the cart comes with you again
    state.cart.push(el.getAttribute('data-item'));
    showSum(stage.querySelector('.town-market-sum'), ''); // new shopping: the old sum goes away
    state.hint = null;
    renderCart();
    flash(el, 700);
    if (cartEl) pop(cartEl);
    playHootSound('hop');
  }
  // Asks the child to add up the coins: three answers to tap. A wrong answer shows the right one.
  // done(right) runs once they have answered. Big totals are not asked (they just show).
  function askSum(sumText, answer, done) {
    var box = stage.querySelector('.town-quiz');
    if (!box || answer > TOWN_MAX_SUM) { done(false); return; }
    var choices = [answer];
    var tries = [1, -1, 2, -2, 3, 10, -10];
    for (var i = 0; choices.length < 3 && i < tries.length; i++) {
      var c = answer + tries[Math.floor(Math.random() * tries.length)];
      if (c > 0 && choices.indexOf(c) === -1) choices.push(c);
    }
    for (var k = 1; choices.length < 3; k++) if (choices.indexOf(answer + k) === -1) choices.push(answer + k);
    choices.sort(function () { return Math.random() - 0.5; });
    box.querySelector('.town-quiz-q').textContent = 'How many coins? ' + sumText + ' = ?';
    box.querySelector('.town-quiz-row').innerHTML = choices.map(function (n) {
      return '<button type="button" class="town-quiz-btn" data-quiz="' + n + '">' + n + '</button>';
    }).join('');
    box.hidden = false;
    playHootSound('point');
    var answered = false;
    box.onpointerdown = function (event) { event.stopPropagation(); }; // a tap here is not a tap on the picture
    box.onclick = function (event) {
      event.stopPropagation();
      var b = event.target.closest('[data-quiz]');
      if (!b || answered) return;
      answered = true;
      var right = Number(b.getAttribute('data-quiz')) === answer;
      Array.prototype.forEach.call(box.querySelectorAll('[data-quiz]'), function (x) {
        x.disabled = true;
        if (Number(x.getAttribute('data-quiz')) === answer) x.classList.add('is-right');
      });
      if (!right) b.classList.add('is-wrong');
      playHootSound(right ? 'cheer' : 'wobble');
      later(right ? 900 : 2000, function () { box.hidden = true; done(right); });
    };
  }
  function townCoins(n) { return n + (n === 1 ? ' coin' : ' coins'); }
  // the adding-up board: shows the sum, and makes the text smaller when it gets long
  // the answer stays up for a moment, then the board is empty again
  function clearSumSoon(board) {
    var turn = state.sumTurn;
    later(2800, function () { if (state.sumTurn === turn) showSum(board, ''); });
  }
  function showSum(board, text) {
    if (!board) return;
    state.sumTurn = (state.sumTurn || 0) + 1;
    var label = board.querySelector('.town-sum-text');
    label.textContent = text;
    label.setAttribute('font-size', text.length > 30 ? 6.6 : text.length > 22 ? 8 : 10);
    board.classList.toggle('is-shown', !!text);
    board.classList.remove('is-bumped');
    void board.getBoundingClientRect();
    if (text) board.classList.add('is-bumped');
  }
  function svgPiece(className, inner) {
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', className);
    g.innerHTML = inner;
    return g;
  }
  function checkout() {
    if (!state.cart.length) { say('Take some food first!'); return; }
    var items = state.cart.slice();
    var belt = stage.querySelector('.town-belt-items');
    var bag = stage.querySelector('.town-bag-items');
    var till = stage.querySelector('.town-till-text');
    var scanner = stage.querySelector('.town-scanner');
    var total = 0;
    var GAP = 900; // one thing every 0.9 seconds
    state.mode = 'checkout';
    state.run = state.hold = 0;
    state.groundGoal = null;
    hero.classList.remove('is-facing-left');
    stage.classList.remove('is-paid');
    stage.classList.add('is-scanning');
    bag.innerHTML = '';
    var sumBoard = stage.querySelector('.town-market-sum');
    var prices = [];
    showSum(sumBoard, '');
    if (till) till.textContent = '0';
    items.forEach(function (item, n) {
      var piece = null;
      var t = 150 + n * GAP;
      // 1. it comes out of your cart onto the belt
      later(t, function () {
        state.cart.shift();
        renderCart();
        piece = svgPiece('adv-abs town-belt-item', townItemArt(item));
        piece.style.transform = 'translate(514px, 166px) scale(1)';
        belt.appendChild(piece);
        void piece.getBoundingClientRect();
        later(40, function () { piece.style.transform = 'translate(548px, 166px) scale(1)'; }); // 2. the belt carries it to the scanner
      });
      // 3. beep! The cashier scans it and the till adds the price
      later(t + 500, function () {
        playHootSound('beep');
        flash(scanner, 300);
        var price = (TOWN_ITEMS[item] && TOWN_ITEMS[item].price) || 1;
        total = total + price;
        if (till) till.textContent = '+' + price; // the till shows each price; the child adds them up at the end
        prices.push(price);
        showSum(sumBoard, prices.join(' + '));
        var tag = svgPiece('town-price-pop', '<text x="548" y="140" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="10" fill="#2FAF6E">+' + ((TOWN_ITEMS[item] && TOWN_ITEMS[item].price) || 1) + '</text>');
        belt.appendChild(tag);
        later(800, function () { tag.remove(); });
      });
      // 4. into the bag it goes
      later(t + 620, function () { if (piece) piece.style.transform = 'translate(598px, 156px) scale(.6)'; });
      later(t + 1050, function () {
        if (piece) piece.remove();
        bag.appendChild(svgPiece('', '<g class="adv-abs" transform="translate(' + (590 + (n % 4) * 5) + ' ' + (150 - Math.floor(n / 4) * 3) + ') scale(.5)">' + townItemArt(item) + '</g>'));
      });
    });
    // 5. all done: the till says Paid, the receipt prints, and the cashier waves
    later(350 + items.length * GAP, function () {
      if (prices.length < 2) { clearSumSoon(sumBoard); finish(null); return; }
      showSum(sumBoard, prices.join(' + ') + ' = ?');
      askSum(prices.join(' + '), total, function (right) {
        showSum(sumBoard, prices.join(' + ') + ' = ' + total);
        clearSumSoon(sumBoard);
        finish(right);
      });
    });
    function finish(right) {
      spend(total);
      stage.classList.remove('is-scanning');
      stage.classList.add('is-paid', 'is-serving');
      if (till) till.textContent = 'Paid!';
      later(1400, function () { stage.classList.remove('is-serving'); });
      townBag.groceries = townBag.groceries + items.length;
      playHootSound('ding');
      // the cashier hands you the full bag: you carry it around town
      later(900, function () {
        bag.innerHTML = '';
        townBag.groceryList = townBag.groceryList.concat(items);
        renderBakeBag();
        if (groceryBagEl) pop(groceryBagEl);
        playHootSound('hop');
      });
      later(250, function () { playHootSound('cheer'); });
      say((right === true ? 'Yes! ' : right === false ? 'It is ' : '') + townCoins(total) + '. Thank you!');
      state.cartParked = Math.min(92, state.groundX + 9.5); // the empty cart stays here at the checkout
      state.mode = 'walk';
    }
  }
  function nearest(selector, maxGap, filter) {
    var best = null, bestGap = maxGap;
    Array.prototype.forEach.call(stage.querySelectorAll(selector), function (el) {
      if (filter && !filter(el)) return;
      if (el.townX === undefined) el.townX = xOf(el); // these things never move, so measure once
      var gap = Math.abs(el.townX - state.groundX);
      if (gap < bestGap) { best = el; bestGap = gap; }
    });
    return best;
  }
  // ----- the house: sit on the sofa -----
  var SOFA_X = 162 / 6.4;
  function sitDown() {
    if (state.tag) endTag('');
    state.mode = 'sit';
    state.run = state.hold = 0;
    state.groundGoal = null;
    hero.classList.remove('is-moving', 'is-facing-left'); // face the TV
    hero.classList.add('is-sitting');
    hero.style.left = SOFA_X + '%';
    hero.style.bottom = '21%';
    playHootSound('hop');
    var tv = stage.querySelector('[data-tap="tv"]');
    if (tv && tv.classList.contains('is-on')) say('Cartoon time!');
  }
  function standUp() {
    state.mode = 'walk';
    hero.classList.remove('is-sitting');
    state.groundX = SOFA_X;
    place(hero, [state.groundX, base[1]], 'lastX');
    playHootSound('land');
  }
  // What the tiny button by your animal does right now in town (or null)
  function townHint() {
    var door = nearDoor();
    if (door) return { label: door.to === 'town' ? 'Go out' : door.knock ? 'Knock' : 'Go in', act: function () { useDoor(door); } };
    if (bikeEl && Math.abs(state.groundX - state.bikeX) < 5) return { label: 'Get on', act: startBike };
    if (busEl && Math.abs(state.groundX - world.busStop) < 6 && state.bus.phase === 'wait') return { label: 'Get on', act: boardBus };
    if (worldName === 'town-house' && Math.abs(state.groundX - SOFA_X) < 7) return { label: 'Sit', act: sitDown };
    if (worldName === 'town-library') {
      if (state.book && Math.abs(state.groundX - world.hammock) < 7) return { label: 'Read', act: startReading };
      var slot = state.book && nearest('[data-book="' + state.book + '"]', 9);
      if (slot) return { label: 'Put back', act: function () { returnBook(slot); } };
      var book = !state.book && nearest('[data-book]', 5);
      if (book) return { label: 'Pick', act: function () { pickBook(book); } };
    }
    if (worldName === 'town-bakery') {
      if (state.groundX > BIG_CAKE_X - 1 && state.groundX < BIG_CAKE_X + 2.5) return { label: 'Cake', act: makeCake };
      var treat = nearest('[data-treat]', 6);
      if (treat) return { label: 'Buy', act: function () { serveTreat(treat); } };
      if (state.groundX > 84) return { label: 'Bake', act: function () { quickTap(stage.querySelector('[data-tap="oven"]'), 'oven'); } };
    }
    if (worldName === 'town-market') {
      if (state.groundX > 66) return state.cart.length ? { label: 'Pay', act: checkout } : null;
      var item = nearest('[data-item]', 5);
      if (item) return { label: 'Take', act: function () { pickItem(item); } };
    }
    return null;
  }
  // the Up button in town. Returns true if it did something.
  function townMove(direction) {
    if (state.biking) {
      if (direction < 0) { hopOffBike(); return true; }
      if (nearDoor()) { useDoor(nearDoor()); return true; }
      jump();
      return true;
    }
    if (direction < 0 || !onTheGround()) return false;
    var hint = townHint();
    if (hint) { hint.act(); return true; }
    if (busEl && Math.abs(state.groundX - world.busStop) < 6) { say('Wait for the bus!'); return true; }
    if (worldName === 'town-library' && Math.abs(state.groundX - world.hammock) < 7) { say('Pick a book first!'); return true; }
    if (worldName === 'town-house' && Math.abs(state.groundX - base[0]) < 8) return false; // climb the stairs
    jump();
    return true;
  }
  // The house's mouse game: a little mouse hides behind one of the four doors under the stairs.
  // Tap a door to look. Found it? It waves, then hides behind another door for the next round.
  function peekDoor(door) {
    if (state.mouseBusy || door.classList.contains('is-open')) return;
    var hole = Number(door.getAttribute('data-hole'));
    if (townBag.mouseAt === undefined) townBag.mouseAt = Math.floor(Math.random() * 4);
    door.classList.add('is-open');
    playHootSound('creak');
    if (hole === townBag.mouseAt) {
      state.mouseBusy = true;
      door.classList.add('has-rat');
      later(450, function () { playHootSound('squeak'); });
      later(700, function () { playHootSound('cheer'); });
      townBag.mice = (townBag.mice || 0) + 1;
      say('You found the mouse!');
      later(2600, function () { // the doors close and the mouse sneaks to another one
        Array.prototype.forEach.call(stage.querySelectorAll('.town-closet'), function (d) { d.classList.remove('is-open', 'has-rat'); });
        var next = Math.floor(Math.random() * 3);
        townBag.mouseAt = next >= townBag.mouseAt ? next + 1 : next;
        state.mouseBusy = false;
        playHootSound('shuffle');
        say('It is hiding again!');
      });
    } else {
      say('Not here!');
      later(1300, function () { door.classList.remove('is-open'); });
    }
  }
  // Taps that work right away, even from the sofa or the hammock
  function quickTap(thing, kind) {
    switch (kind) {
      case 'lamp': thing.classList.toggle('is-on'); playHootSound('tap'); return true; // every lamp turns on and off by itself
      case 'tv': thing.classList.toggle('is-on'); playHootSound(thing.classList.contains('is-on') ? 'sparkle' : 'tap'); return true;
      case 'fish': flash(thing, 2400); playHootSound('paddle'); later(900, function () { playHootSound('wobble'); }); return true;
      case 'teddy': flash(thing, 900); playHootSound('hop'); return true;
      case 'clock': flash(thing, 1600); playHootSound('bell'); later(700, function () { playHootSound('bell'); }); return true;
      case 'closet': peekDoor(thing); return true; // which door is the mouse behind?
      case 'oven': flash(thing, 1400); playHootSound('ding'); say('Fresh cookies!'); return true;
    }
    return false;
  }
  var QUICK_TAPS = { lamp: 1, tv: 1, fish: 1, teddy: 1, clock: 1, closet: 1 };
  // taps on things in town. Returns true if the tap was used.
  function townTapThing(thing, kind, doorEl) {
    if (state.mode === 'read' || state.mode === 'sit') {
      if (QUICK_TAPS[kind]) return quickTap(thing, kind);
      if (state.mode === 'read') stopReading(''); else standUp();
      if (kind === 'hammock' || kind === 'sofa') return true;
    }
    if (kind === 'bigcake' && state.mode === 'shop') { flash(thing, 900); state.wantCake = true; return true; } // the baker is busy: the cake is next
    if (state.mode !== 'walk' && state.mode !== 'demo') return true;
    if (doorEl && (!thing || doorEl.contains(thing) || thing.contains(doorEl))) {
      var id = doorEl.getAttribute('data-door');
      var door = (world.doors || []).filter(function (d) { return d.id === id; })[0];
      if (door) goThenDo(door.x, function () { useDoor(door); });
      return true;
    }
    if (!thing) return false;
    if (quickTap(thing, kind)) return true;
    switch (kind) {
      case 'bike':
        if (state.biking) hopOffBike(); else goThenDo(state.bikeX, startBike);
        return true;
      case 'bigcake': flash(thing, 900); goThenDo(BIG_CAKE_X, makeCake); return true;
      case 'treat': goThenDo(xOf(thing), function () { serveTreat(thing); }); return true;
      case 'bus': if (state.bus.phase === 'wait') goThenDo(world.busStop, boardBus); else goThenDo(world.busStop, function () {}); return true;
      case 'book':
        if (state.book === thing.getAttribute('data-book')) goThenDo(xOf(thing), function () { returnBook(thing); }); // its empty spot: put it back
        else goThenDo(xOf(thing), function () { pickBook(thing); });
        return true;
      case 'hammock': goThenDo(world.hammock, startReading); return true;
      case 'sofa': goThenDo(SOFA_X, sitDown); return true;
      case 'item': goThenDo(xOf(thing), function () { pickItem(thing); }); return true;
      case 'till': goThenDo(68, checkout); return true;
      case 'tree': flash(thing, 1600); playHootSound('rustle'); later(250, function () { playHootSound('sparkle'); }); return true;
      case 'fountain': flash(thing, 1500); playHootSound('paddle'); later(300, function () { playHootSound('sparkle'); }); say('Make a wish!'); return true;
      case 'window': flash(thing, 2400); playHootSound('sparkle'); say('Hi!'); return true;
      case 'neighbor': flash(thing, 1600); playHootSound('sparkle'); say('Hello!'); return true;
    }
    return false;
  }
  // ----- the bus: it stops at the bus stop, waits, then drives on. Hop on for a ride! -----
  var BUS_SPEED = 20;                                   // % of the stage per second
  var busStopX = world.busStop !== undefined ? world.busStop - 6.5 : 0; // where the bus stops (so its door is at the stop)
  function updateBus(dt) {
    var bus = state.bus;
    bus.t = bus.t + dt;
    if (bus.phase === 'arrive') {
      bus.x = Math.min(busStopX, bus.x + BUS_SPEED * dt);
      if (bus.x >= busStopX) {
        bus.phase = 'wait';
        bus.t = 0;
        if (bus.rider) dropOff();
        else if (Math.abs(state.groundX - world.busStop) < 18 && state.mode === 'walk') playHootSound('honk');
      }
    } else if (bus.phase === 'wait') {
      if (bus.t > 6) bus.phase = 'leave';
    } else if (bus.phase === 'leave') {
      bus.x = bus.x + BUS_SPEED * dt;
      if (bus.x > 116) { bus.phase = 'away'; bus.t = 0; }
    } else if (bus.t > (bus.rider ? 2.5 : 5)) {
      bus.x = -16;
      newRiders();
      bus.phase = 'arrive';
    }
    busEl.style.left = bus.x + '%';
    busEl.classList.toggle('is-moving', bus.phase === 'arrive' || bus.phase === 'leave');
  }
  function boardBus() {
    if (state.bus.phase !== 'wait') { say('Wait for the bus!'); return; }
    state.catDash = null;
    if (state.tag) say('The cat is running after the bus!');
    if (state.biking) hopOffBike(true);
    state.mode = 'bus';
    state.run = state.hold = 0;
    state.groundGoal = null;
    state.bus.rider = true;
    state.bus.t = 5.2; // the bus leaves right away
    hero.classList.add('is-hidden');
    busEl.classList.add('has-rider');
    townBag.rides = townBag.rides + 1;
    playHootSound('bell');
  }
  function dropOff() {
    state.bus.rider = false;
    busEl.classList.remove('has-rider');
    state.mode = 'walk';
    state.groundX = world.busStop;
    place(hero, [state.groundX, base[1]], 'lastX');
    hero.classList.remove('is-hidden');
    pop(hero);
    playHootSound('bell');
    state.lastInput = performance.now();
    if (state.tag) { // the chase goes on: a head start first
      state.catWrap = 0;
      state.tagWait = 1.2;
      state.chaseTime = state.escapeTime = 0;
      say('Run! The cat is right behind you!');
    }
  }
  // ----- the library: pick a book, read it in the hammock, then put it back on the shelf -----
  function pickBook(el) {
    var key = el.getAttribute('data-book');
    var book = TOWN_BOOKS[key];
    if (!book) return;
    if (state.book) { var old = stage.querySelector('[data-book="' + state.book + '"]'); if (old) old.classList.remove('is-taken'); } // swap books
    state.book = key;
    el.classList.add('is-taken'); // an empty spot on the shelf
    playHootSound('sparkle');
    if (bookEl) { bookEl.innerHTML = townHeldBookSvg(book.color, false); bookEl.classList.add('is-shown'); bookEl.classList.remove('is-open'); }
    say('"' + book.title + '"');
  }
  function returnBook(el) {
    el.classList.remove('is-taken');
    flash(el, 700);
    state.book = null;
    if (bookEl) bookEl.classList.remove('is-shown', 'is-open');
    playHootSound('tap');
    townBag.books = townBag.books + 1;
    say('Thank you!');
  }
  function startReading() {
    if (!state.book) { say('Pick a book first!'); return; }
    var book = TOWN_BOOKS[state.book];
    if (state.tag) endTag('');
    state.mode = 'read';
    state.run = state.hold = 0;
    state.groundGoal = null;
    var token = state.readToken = state.readToken + 1;
    hero.classList.add('is-reading');
    hero.classList.remove('is-moving', 'is-facing-left');
    hero.style.left = world.hammock + '%';
    hero.style.bottom = '27%';
    stage.classList.add('is-reading');
    if (bookEl) { bookEl.innerHTML = townHeldBookSvg(book.color, true); bookEl.classList.add('is-open'); }
    playHootSound('hop');
    say(book.story[0]);
    later(3600, function () { if (state.readToken === token) say(book.story[1]); });
    later(7200, function () { if (state.readToken === token) say(book.story[2]); });
    later(10800, function () { if (state.readToken === token) { playHootSound('cheer'); say('The end!'); } });
  }
  function stopReading(text) {
    state.readToken = state.readToken + 1; // stops the story
    state.mode = 'walk';
    hero.classList.remove('is-reading');
    stage.classList.remove('is-reading');
    state.groundX = world.hammock - 6;
    place(hero, [state.groundX, base[1]], 'lastX');
    if (bookEl && state.book) { bookEl.classList.remove('is-open'); bookEl.innerHTML = townHeldBookSvg(TOWN_BOOKS[state.book].color, false); }
    playHootSound('land');
    if (text) say(text);
  }

  // how high the floor is at x: flat, then up the stairs in the house
  function floorAt(x) {
    var way = world.path;
    if (world.noClimb || x <= way[0][0]) return base[1];
    for (var i = 1; i < way.length; i++) {
      if (x <= way[i][0]) return way[i - 1][1] + (way[i][1] - way[i - 1][1]) * (x - way[i - 1][0]) / (way[i][0] - way[i - 1][0]);
    }
    return way[way.length - 1][1];
  }
  // the bike rolls under your animal; the cart rolls in front of it
  function placeTownThings(moving) {
    var left = hero.classList.contains('is-facing-left');
    if (bikeEl) {
      var bx = state.biking ? state.groundX : state.bikeX;
      bikeEl.style.left = bx + '%';
      bikeEl.style.bottom = (base[1] - 1) + '%';
      if (state.biking) bikeEl.classList.toggle('is-facing-left', left);
      bikeEl.classList.toggle('is-rolling', state.biking && moving);
    }
    if (bookEl && state.book) {
      // the book is in your animal's hands (open, small, at its side while reading so it doesn't cover your animal)
      var reading = state.mode === 'read';
      bookEl.style.left = (reading ? world.hammock + 3.4 : state.groundX + (left ? -2.6 : 2.6)) + '%';
      bookEl.style.bottom = (reading ? 30 : base[1] + 4) + '%';
    }
    // the bags ride behind your animal: the bakery bag first, the grocery bag behind it
    var hideBag = state.mode === 'bus' || state.mode === 'read' || state.mode === 'sit';
    var back = left ? 1 : -1, gap = 3;
    var at = state.p > 0.0001 ? pointOn(world.path, pathLengths, state.p)[0] : state.groundX; // on the stairs everything climbs with you
    var cakeRides = state.biking && myCakeEl && !myCakeEl.hidden; // on the bicycle the cake sits behind you, not on the flowers
    if (cakeRides) gap = 8.5;
    [bakeBagEl, groceryBagEl].forEach(function (bagEl) {
      if (!bagEl || bagEl.hidden) return;
      bagEl.style.visibility = hideBag ? 'hidden' : '';
      bagEl.style.left = (at + back * gap) + '%';
      bagEl.style.bottom = (floorAt(at + back * gap) + (state.biking ? 5.8 : 1)) + '%';
      gap = gap + 3.2;
    });
    if (myCakeEl && !myCakeEl.hidden) { // your cake is in front of your animal
      myCakeEl.style.visibility = hideBag ? 'hidden' : '';
      var cakeX = at - back * (cakeRides ? -4.2 : 4);
      myCakeEl.style.left = cakeX + '%';
      myCakeEl.style.bottom = (floorAt(cakeX) + (cakeRides ? 8.6 : 1)) + '%';
    }
    if (cartEl) {
      cartEl.style.left = (state.cartParked !== false ? state.cartParked : Math.max(4, Math.min(92, state.groundX + (left ? -9.5 : 9.5)))) + '%'; // in front of your animal (or parked at the checkout)
      cartEl.style.bottom = base[1] + '%';
      if (state.cartParked === false) cartEl.classList.toggle('is-facing-left', left);
    }
  }

  // ----- climb all the way by itself (tap the ladder, or the tiny Climb button) -----
  function climbAll() {
    if (state.mode !== 'walk' && state.mode !== 'demo') return;
    state.mode = 'walk';
    if (state.tag) endTag('');
    state.run = 0;
    state.wantSwing = state.wantToast = false;
    state.wantAction = null;
    if (onTheGround()) {
      var spot = closerToClimbSpot() ? climbSpotX : base[0];
      if (Math.abs(state.groundX - spot) > 0.5) { state.groundGoal = spot; state.wantClimbAll = true; return; } // walk there first
      if (spot === climbSpotX) { state.groundX = spot; state.p = state.goal = climbSpotP; } // start climbing right at the trunk
    }
    state.groundGoal = null;
    state.hold = 1;
    state.autoHold = true;
  }
  function climbDown() {
    state.run = 0;
    state.hold = -1;
    state.autoHold = true;
  }
  // ----- the tiny button by your animal: Climb, Get on, Go in, Sit... -----
  var CLIMB_WORD = { garden: 'Climb tree', playroom: 'Climb ladder', night: 'Climb mountain', 'town-house': 'Climb stairs' }[worldName] || 'Climb';
  function currentHint() {
    var m = state.mode;
    if (m === 'swing') return { label: 'Get off', act: hopOff };
    if (m === 'read') return { label: 'Get out', act: function () { stopReading(''); } };
    if (m === 'sit') return { label: 'Get up', act: standUp };
    if (m !== 'walk' && m !== 'demo') return null;
    if (state.biking) return { label: 'Get off', act: function () { hopOffBike(); } };
    if (state.groundGoal !== null || state.run || state.autoHold) return null; // busy going somewhere
    if (!world.noClimb && state.p > 0.0001) {
      if (state.p >= 0.999) return worldName === 'playroom' ? null : { label: 'Go down', act: climbDown };
      return { label: CLIMB_WORD, act: climbAll };
    }
    if (inTown) { var t = townHint(); if (t) return t; }
    if (CAMP && Math.abs(state.groundX - CAMP.toast) < 8) return { label: 'Toast', act: startToast };
    if (hasSwing && Math.abs(state.groundX - SWING.spot) < 6) return { label: 'Swing', act: startSwing };
    if (nearClimb()) return { label: CLIMB_WORD, act: climbAll }; // shows near the climb, and right next to it
    return null;
  }
  // keep the tiny button inside the picture (and anchor Supermarket "Pay" neatly over the checkout counter/till)
  function keepHintInside() {
    if (hintEl.hidden) return;
    var box = stage.getBoundingClientRect(), heroBox = hero.getBoundingClientRect();
    var half = hintEl.offsetWidth / 2, middle = heroBox.left + heroBox.width / 2;
    var target = (worldName === 'town-market' && state.hint === 'Pay')
      ? box.left + box.width * 0.77
      : middle;
    var want = Math.max(box.left + 4 + half, Math.min(box.right - 4 - half, target));
    hintEl.style.marginLeft = (want - middle).toFixed(1) + 'px';
  }
  function updateHint() {
    if (!hintEl) return;
    var hint = currentHint();
    var label = hint ? hint.label : '';
    if (label === state.hint) { keepHintInside(); return; }
    state.hint = label;
    hintEl.hidden = !label;
    hintEl.querySelector('.adv-hint-word').textContent = label;
    hintEl.setAttribute('aria-label', label);
    keepHintInside();
  }
  if (hintEl) {
    hintEl.onclick = function (event) {
      event.stopPropagation(); // not a tap on the picture
      input();
      var hint = currentHint();
      if (hint) hint.act();
      state.hint = null; // refresh the button
    };
  }

  function walkToward(x, dt) {
    var d = x - state.groundX;
    state.groundX = state.groundX + sign(d) * Math.min(Math.abs(d), RUN_SPEED * (state.biking ? 1.7 : 1) * dt);
  }

  var lastTime = performance.now();
  function frame(now) {
    if (state.stopped) return;
    if (!document.body.contains(stage)) { state.stop(); return; }
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (!state.active) { requestAnimationFrame(frame); return; }
    state.modeTime = state.modeTime + dt;
    var moving = false;
    var catMoving = false;

    if (state.mode === 'walk' || state.mode === 'demo') {
      // After a while with no taps, the animal explores on its own (up, then back down)
      if (state.mode === 'walk' && !reduceMotion && !world.noClimb && !state.biking && now - state.lastInput > 7000 && !state.hold && !state.run && !state.tag &&
          state.groundGoal === null && Math.abs(state.groundX - base[0]) < 0.01) state.mode = 'demo';
      if (state.mode === 'demo') {
        if (state.p >= 0.999) state.demoDown = true;
        if (state.p <= 0.001) state.demoDown = false;
        state.goal = state.demoDown ? Math.max(0, state.goal - dt * 0.18) : Math.min(1, state.goal + dt * 0.14);
      }
      var ground = onTheGround();
      var before = state.p;
      var beforeX = state.groundX;
      if (ground && state.hold > 0 && Math.abs(state.groundX - base[0]) > 0.01) {
        walkToward(base[0], dt); // walk to the bottom of the climb first
      } else if (state.hold) {
        // holding a button: steady climbing (about 3 seconds from the bottom to the top)
        state.p = Math.max(0, Math.min(1, state.p + state.hold * dt * 0.34));
        state.goal = state.p;
      } else {
        state.p = state.p + (state.goal - state.p) * Math.min(1, dt * 6);
      }
      if (Math.abs(state.goal - state.p) < 0.0005) state.p = state.goal;
      if (state.autoHold && (state.p >= 1 || (state.hold < 0 && state.p <= 0))) { state.hold = 0; state.autoHold = false; state.goal = state.p; }
      if (ground) {
        if (state.run) {
          state.groundX = state.groundX + state.run * RUN_SPEED * (state.biking ? 1.7 : 1) * dt;
          state.groundX = freeGround(state.groundX);
          if (state.groundGoal !== null && sign(state.groundGoal - state.groundX) !== state.run) state.groundGoal = null; // ran past it
        } else if (state.groundGoal !== null) {
          walkToward(state.groundGoal, dt);
          if (Math.abs(state.groundX - state.groundGoal) < 0.3) {
            state.groundX = state.groundGoal;
            state.groundGoal = null;
            if (state.wantClimb) { state.wantClimb = false; state.goal = 0.12; }
            if (state.wantClimbAll) { state.wantClimbAll = false; climbAll(); }
            if (state.wantSwing) { state.wantSwing = false; startSwing(); }
            if (state.wantToast) { state.wantToast = false; startToast(); }
            if (state.wantAction) { var act = state.wantAction; state.wantAction = null; act(); }
          }
        }
      }
      var rode = Math.abs(state.groundX - beforeX);
      if (ROUND_STREET) goAround();
      if (CAMP && ground && state.mode === 'walk') {
        state.hurtWait = Math.max(0, state.hurtWait - dt);
        if (!state.hurtWait && Math.abs(state.groundX - CAMP.fire) < 3.5) ouch();
      }
      var stepped = ROUND_STREET ? rode : Math.abs(state.groundX - beforeX);
      moving = Math.abs(state.p - before) > 0.0003 || stepped > 0.01;
      if (Math.abs(state.p - before) > 0.0003 && Math.abs(state.p - state.lastStep) > 0.07) { state.lastStep = state.p; playHootSound(CLIMB_SOUND); }
      state.runDist = state.runDist + stepped;
      if (state.runDist > 5) { state.runDist = 0; if (!state.biking) playHootSound(RUN_SOUND); }

      var heroPoint = state.p > 0.0001 ? pointOn(world.path, pathLengths, state.p) : [state.groundX, base[1] + (state.biking ? 5.8 : 0)];
      if (state.mode === 'walk' || state.mode === 'demo') place(hero, heroPoint, 'lastX'); // (not when it just got on the swing, into the hammock or onto the bus)

      // the cat: plays tag, follows you on the ground, or climbs a little behind you
      if (state.tag && state.p > 0.0001) endTag('Tag is paused. Come down to play again!');
      var catBefore = state.catX;
      if (state.tag) {
        state.catP = -0.12;
        catMoving = updateTag(dt);
      } else {
        state.catP = state.catP + ((state.p - 0.12) - state.catP) * Math.min(1, dt * 4);
        var catTarget = state.p > 0.0001 ? base[0] + Math.min(0, state.catP) * 30
          : state.groundX + (hero.classList.contains('is-facing-left') ? 6 : -6);
        if (CAMP && Math.abs(catTarget - CAMP.fire) < 5) catTarget = CAMP.fire + (state.groundX < CAMP.fire ? -6 : 6); // the cat keeps away from the fire
        if (state.catWrap) { // still running out of the picture
          catGoesAround(state.biking ? 52 : 34, dt);
          if (!state.catWrap) catBefore = state.catX;
        } else state.catX = state.catX + (Math.max(2, Math.min(98, catTarget)) - state.catX) * Math.min(1, dt * 4);
      }
      if (CAMP && state.catP <= 0) {
        state.catHurtWait = Math.max(0, state.catHurtWait - dt);
        if (!state.catHurtWait && state.catDash === null && Math.abs(state.catX - CAMP.fire) < 3) catOuch();
      }
      var catPoint = state.catP > 0 ? pointOn(world.path, pathLengths, state.catP) : [state.catX, base[1]];
      place(cat, catPoint, 'catLastX');
      if (Math.abs(state.catX - catBefore) > 0.02 || state.catP > 0 && moving) catMoving = true;

      if (state.p >= 0.999 && before < 0.999) reachTop();
      if (state.p <= 0.001 && before > 0.001) {
        playHootSound('land');
        stage.classList.remove('is-window-open');
        if (!inTown) say('Back at the start! Climb again!');
      }
    } else if (state.mode === 'bus') {
      catMoving = catAfterBus(dt);
    } else if (state.mode === 'swing') {
      // the swing goes higher and higher; the animal rides on the seat
      var amp = Math.min(24, 8 + state.modeTime * 8);
      var phase = state.modeTime * 2.5;
      var angle = reduceMotion ? 0 : amp * Math.sin(phase);
      state.swingAngle = angle;
      swingArt.style.transform = 'rotate(' + angle + 'deg)';
      var rad = angle * Math.PI / 180;
      hero.style.left = ((SWING.x - SWING.rope * Math.sin(rad)) / 6.4) + '%';
      hero.style.bottom = ((260 - (SWING.y + SWING.rope * Math.cos(rad))) / 2.6) + '%';
      hero.style.transform = 'translateX(-50%) rotate(' + angle + 'deg)';
      var s = Math.sin(phase), c = Math.cos(phase);
      if (!reduceMotion) {
        if (state.swingS < 0 && s >= 0 && amp > 12) playHootSound('whoosh'); // one soft whoosh per swing, going forward
      }
      state.swingS = s; state.swingC = c;
      // the cat sits on the grass and watches
      state.catX = state.catX + ((SWING.spot - 10) - state.catX) * Math.min(1, dt * 3);
      catMoving = Math.abs((SWING.spot - 10) - state.catX) > 0.5;
      place(cat, [state.catX, base[1]], 'catLastX');
    } else if (state.mode === 'toast') {
      // hold the marshmallow over the fire until it is golden
      state.catX = state.catX + ((CAMP.toast - 9) - state.catX) * Math.min(1, dt * 3);
      catMoving = Math.abs((CAMP.toast - 9) - state.catX) > 0.5;
      place(cat, [state.catX, base[1]], 'catLastX');
      if (!state.toastHalf && state.modeTime > 1.6) { state.toastHalf = true; playHootSound('crackle'); say('Ooh, it is turning golden...'); }
      if (state.modeTime > 3.4) {
        state.marshmallows = state.marshmallows + 1;
        updateBadge();
        stopToast('Yum! A toasty marshmallow!');
        playHootSound('sparkle');
        pop(hero);
      }
    } else if (state.mode === 'celebrate') {
      if (state.modeTime > 2.4) {
        stage.classList.remove('is-celebrating');
        state.mode = 'walk';
        state.goal = state.p;
        state.lastInput = now - 4000; // stay at the top a moment, then explore again
      }
    } else if (state.mode === 'slide') {
      // whoosh down the slide; the cat follows a moment later
      var t = Math.min(1, state.modeTime / 1.4);
      var eased = t * t * (3 - 2 * t);
      place(hero, pointOn(world.slide, slideLengths, eased), 'lastX');
      var catT = Math.max(0, Math.min(1, (state.modeTime - 0.45) / 1.4));
      if (catT > 0) {
        place(cat, pointOn(world.slide, slideLengths, catT * catT * (3 - 2 * catT)), 'catLastX');
      } else {
        state.catP = state.catP + (0.98 - state.catP) * Math.min(1, dt * 4); // the cat hurries up to the top first
        place(cat, pointOn(world.path, pathLengths, state.catP), 'catLastX');
      }
      hero.classList.add('is-sliding');
      cat.classList.toggle('is-sliding', catT > 0 && catT < 1);
      if (state.modeTime > 1.9) {
        hero.classList.remove('is-sliding');
        cat.classList.remove('is-sliding');
        place(cat, [91, 5], 'catLastX');
        stage.classList.add('is-splashing');
        playHootSound('splash');
        setTimeout(function () { playHootSound('cheer'); }, 450);
        state.mode = 'pool';
        state.modeTime = 0;
        state.paddleTime = 0;
      }
    } else if (state.mode === 'pool') {
      // float and paddle in the swim rings, then walk back to the ladder
      state.paddleTime = state.paddleTime + dt;
      if (state.paddleTime > 0.8 && state.modeTime < 2.2) { state.paddleTime = 0; playHootSound('paddle'); }
      if (state.modeTime > 2.6) {
        stage.classList.remove('is-splashing', 'is-celebrating');
        state.p = 0; state.goal = 0; state.catP = -0.12;
        state.groundX = base[0]; state.catX = base[0] - 3.6;
        place(hero, [state.groundX, base[1]], 'lastX');
        place(cat, [state.catX, base[1]], 'catLastX');
        pop(hero); pop(cat);
        say('Let\'s go again!');
        state.mode = 'walk';
        state.lastInput = now - 4000;
      }
    }
    if (inTown) { if (busEl && state.mode !== 'door' && state.mode !== 'leaving') updateBus(dt); placeTownThings(moving); }
    updateHint();
    hero.classList.toggle('is-moving', moving && state.mode !== 'swing' && !state.biking);
    cat.classList.toggle('is-moving', catMoving || (moving && !state.tag && state.mode !== 'swing'));
    requestAnimationFrame(frame);
  }
  place(hero, [state.groundX, base[1]], 'lastX');
  place(cat, [state.catX, base[1]], 'catLastX');
  if (!inTown) say(worldName === 'playroom' ? 'Climb the ladder to the slide!' : worldName === 'night' ? 'Follow the trail up the mountain!' : 'Climb up to the trophy, or ride the swing!');
  updateBadge();
  if (inTown) { renderBakeBag(); placeTownThings(false); }
  if (typeof onLoadingWorldChange === 'function') onLoadingWorldChange(worldName); // the page changes the music
  requestAnimationFrame(frame);
}
