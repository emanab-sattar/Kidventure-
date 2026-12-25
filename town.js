// ===================================================================
// Kidventure Town: the loading-screen world kids get before they pick a background.
// The street has a house, a bakery, a supermarket with a fountain, a bus stop and a library.
// You can go inside the house, the bakery, the supermarket and the library (each one is its own picture),
// ride the bicycle, and hop on the bus for a ride around town.
// This file only DRAWS things and lists the places; game-inventor.html makes them move.
// Everything is drawn in a 640 x 260 box, like the other loading worlds.
// ===================================================================

// ----- The places -----
// game-inventor.html calls addTownWorlds() once its own worlds are set up.
function addTownWorlds() {
  // path: the climb (only the stairs in the house). Points are [left %, bottom %].
  // doors: where you go in and out. x is the door's middle, in % of the stage width.
  LOADING_WORLDS.town = {
    name: 'Town', noClimb: true, title: 'Explore Kidventure Town!', topText: '',
    path: [[50, 16.9]], ground: [4, 96], startX: 34,
    doors: [
      { id: 'house', x: 7.3, to: 'town-house', name: 'the house' },
      { id: 'bakery', x: 26.7, to: 'town-bakery', knock: true, name: 'the bakery' },
      { id: 'market', x: 42.2, to: 'town-market', name: 'the supermarket' },
      { id: 'library', x: 78, to: 'town-library', name: 'the library' }
    ],
    bike: 15.3,      // where the bicycle is parked
    busStop: 62.8    // where you wait for the bus
  };
  LOADING_WORLDS['town-house'] = {
    name: 'Town', room: true, title: 'Inside the House', topText: 'Hi, neighbour!',
    path: [[65.6, 12.3], [86.9, 56.9], [91.6, 56.9]],
    ground: [5, 65.6], startX: 12,
    doors: [{ id: 'exit', x: 5.9, to: 'town', toX: 7.3 }]
  };
  LOADING_WORLDS['town-bakery'] = {
    name: 'Town', room: true, noClimb: true, title: 'Inside the Bakery', topText: '',
    path: [[50, 12.3]], ground: [5, 92], startX: 12,
    doors: [{ id: 'exit', x: 5.9, to: 'town', toX: 26.7 }]
  };
  LOADING_WORLDS['town-market'] = {
    name: 'Town', room: true, noClimb: true, title: 'Inside the Supermarket', topText: '',
    path: [[50, 12.3]], ground: [5, 68], startX: 12,
    doors: [{ id: 'exit', x: 5.9, to: 'town', toX: 42.2 }]
  };
  LOADING_WORLDS['town-library'] = {
    name: 'Town', room: true, noClimb: true, title: 'Inside the Library', topText: '',
    path: [[50, 12.3]], ground: [5, 94], startX: 12,
    doors: [{ id: 'exit', x: 5.9, to: 'town', toX: 78 }],
    hammock: 84.4 // where you stand to climb into the hammock
  };

  LOADING_WORLD_ART.town = drawTownArt;
  LOADING_WORLD_ART['town-house'] = drawTownHouseArt;
  LOADING_WORLD_ART['town-bakery'] = drawTownBakeryArt;
  LOADING_WORLD_ART['town-market'] = drawTownMarketArt;
  LOADING_WORLD_ART['town-library'] = drawTownLibraryArt;
}

// Things to buy. The names are what Hoot's bubble says; the colours fill the shopping cart.
// how many coins each treat costs at the bakery register
var TOWN_TREAT_PRICE = { cupcake: 2, donut: 2, croissant: 3, cookie: 1, cake: 3, muffin: 2, bread: 3, pie: 4 };
var TOWN_TREATS = {
  cupcake: 'cupcake', donut: 'donut', croissant: 'croissant', cookie: 'cookie',
  cake: 'slice of cake', muffin: 'muffin', bread: 'loaf of bread', pie: 'fruit pie'
};
// price: how many coins the till adds up when the cashier scans it
var TOWN_ITEMS = {
  apples: { name: 'Apples', color: '#FF6B6B', price: 2 }, bananas: { name: 'Bananas', color: '#FFE066', price: 1 },
  carrots: { name: 'Carrots', color: '#FF9F45', price: 1 }, grapes: { name: 'Grapes', color: '#A17BE0', price: 3 },
  milk: { name: 'Milk', color: '#FFFFFF', price: 2 }, juice: { name: 'Orange juice', color: '#FFB347', price: 3 },
  cheese: { name: 'Cheese', color: '#FFD84D', price: 3 }, yogurt: { name: 'Yogurt', color: '#FFB7C9', price: 1 },
  bread: { name: 'Bread', color: '#D9A066', price: 2 }, cereal: { name: 'Cereal', color: '#FF7B7B', price: 3 },
  eggs: { name: 'Eggs', color: '#FFF4DC', price: 2 }, pasta: { name: 'Pasta', color: '#F2D06B', price: 1 },
  watermelon: { name: 'A watermelon', color: '#6CC46A', price: 4 }, oranges: { name: 'Oranges', color: '#FF9F45', price: 2 },
  pears: { name: 'Pears', color: '#B6DB5E', price: 2 }, tomatoes: { name: 'Tomatoes', color: '#F2545B', price: 1 }
};

// Library books: each has a cover colour and a tiny story Hoot reads in the hammock
var TOWN_BOOKS = {
  moon: { title: 'Hoot and the Moon', color: '#7A6BD1', story: ['Hoot flew up, up, up to say hello to the moon.', 'The moon smiled and gave Hoot a shiny star.', 'Hoot flew home and put the star by the bed. Goodnight!'] },
  fox: { title: 'The Brave Little Fox', color: '#FF9F45', story: ['A little fox heard a tiny cry in the woods.', 'It was a baby bird who could not find its nest.', 'The fox helped it home, and everyone cheered!'] },
  socks: { title: 'Ten Silly Socks', color: '#FF8CB8', story: ['Ten silly socks jumped out of the washing basket.', 'They danced, they hopped, they played hide and seek.', 'Then they all fell asleep in a big sock pile!'] },
  train: { title: 'The Rainbow Train', color: '#6CC46A', story: ['Choo choo! The rainbow train had seven colourful cars.', 'It took animals to the beach, the park and the zoo.', 'At night it slept in its station, glowing softly.'] },
  penguin: { title: 'Penguin at the Beach', color: '#5BB8F5', story: ['Pip the penguin wanted to see a warm beach.', 'Pip built a sandcastle and ate a cold ice lolly.', 'Then Pip waddled home, happy and a bit sandy!'] },
  cupcake: { title: 'The Giant Cupcake', color: '#F2B640', story: ['The baker made a cupcake as big as a house!', 'Everyone in town came with a spoon to share it.', 'Yum! It was the sweetest day in Kidventure Town.'] }
};

// The help line under the picture: short. A tiny button pops up by your animal when there is something to do.
var TOWN_HELP = {
  town: 'Run with the arrows. When a tiny button pops up, tap it (or press Up).',
  'town-house': 'Sit on the sofa, climb the stairs, and tap the TV, the lamp, the fish and the clock. A mouse hides behind one of the four little doors by the stairs: can you find it?',
  'town-bakery': 'Tap a treat to buy it.',
  'town-market': 'Take some food, then pay at the checkout.',
  'town-library': 'Pick a book and read it in the hammock. Take it back to the shelf when you are done.'
};

// The biggest total kids are asked to add up (bigger shopping trips just show the answer)
var TOWN_MAX_SUM = 40;

// What you have collected in town (kept while you go in and out of places)
var townBag = { bakeSpent: 0, treats: 0, groceries: 0, books: 0, waves: 0, rides: 0, treatList: [], groceryList: [], cakes: [] }; // what is in your bakery bag and your grocery bag, and the cakes you made

// ----- Small drawing helpers -----
var TOWN_LINE = 'stroke="#514168" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
var TOWN_BULBS = ['#FF6B9A', '#FFD23F', '#5BD6A8', '#6BB8FF', '#C38CFF', '#FF9F45'];

// A friendly flat person. (x, y) is where the feet are; s makes them bigger or smaller.
// o: skin, shirt, hair, pants, chef (a chef's hat), apron, cls (extra class)
function townPerson(x, y, s, o) {
  o = o || {};
  var skin = o.skin || '#F1C27D';
  var shirt = o.shirt || '#7FC8F8';
  var hair = o.hair || '#5B3E2B';
  return '<g class="adv-abs town-person' + (o.cls ? ' ' + o.cls : '') + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<path d="M-4 0v-9M4 0v-9" stroke="' + (o.pants || '#514168') + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M-8 -8v-10a8 8 0 0 1 16 0v10z" fill="' + shirt + '" ' + TOWN_LINE + '/>' +
    (o.apron ? '<path d="M-5 -8v-12h10v12z" fill="#FFFFFF" ' + TOWN_LINE + '/>' : '') +
    '<path d="M-7 -20l-5 9" stroke="' + shirt + '" stroke-width="3.6" stroke-linecap="round"/>' +
    '<g class="person-arm"><path d="M7 -20l5 9" stroke="' + shirt + '" stroke-width="3.6" stroke-linecap="round"/><circle cx="12" cy="-11" r="2" fill="' + skin + '"/></g>' +
    '<circle cx="0" cy="-33" r="8" fill="' + skin + '" ' + TOWN_LINE + '/>' +
    '<path d="M-8 -34a8 8 0 0 1 16 0q-8 -5 -16 0z" fill="' + hair + '" ' + TOWN_LINE + '/>' +
    '<circle cx="-3" cy="-32.5" r="1.1" fill="#514168"/><circle cx="3" cy="-32.5" r="1.1" fill="#514168"/>' +
    '<circle cx="-5" cy="-29.5" r="1.4" fill="#FF8CB8" opacity=".5"/><circle cx="5" cy="-29.5" r="1.4" fill="#FF8CB8" opacity=".5"/>' +
    '<path d="M-2.6 -29.4q2.6 2.2 5.2 0" fill="none" stroke="#514168" stroke-width="1.2" stroke-linecap="round"/>' +
    (o.chef ? '<path d="M-7 -40h14v-3a5 5 0 0 0 -2 -9a5 5 0 0 0 -10 0a5 5 0 0 0 -2 9z" fill="#FFFFFF" ' + TOWN_LINE + '/>' : '') +
    '</g>';
}

// A price tag: a gold coin with the price on it
function townCoin(x, y, price) {
  return '<g class="town-coin" pointer-events="none"><circle cx="' + x + '" cy="' + y + '" r="6" fill="#FFD23F" stroke="#514168" stroke-width="1.1"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="none" stroke="#F2A93B" stroke-width=".8"/>' +
    '<text x="' + x + '" y="' + (y + 3) + '" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="8.4" fill="#514168">' + price + '</text></g>';
}

// An adding-up board: the prices are added up here, like 2 + 1 + 3 = 6
function townSumBoard(x, y, w, cls) {
  return '<g class="town-sum ' + cls + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="20" rx="6" fill="#FFFFFF" stroke="#514168" stroke-width="1.5"/>' +
    '<circle cx="' + (x + 11) + '" cy="' + (y + 10) + '" r="5.4" fill="#FFD23F" stroke="#514168" stroke-width="1"/><circle cx="' + (x + 11) + '" cy="' + (y + 10) + '" r="3.8" fill="none" stroke="#F2A93B" stroke-width=".8"/>' +
    '<text class="town-sum-text" x="' + (x + w / 2 + 6) + '" y="' + (y + 13.6) + '" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="10" fill="#514168"></text></g>';
}

// A tappable thing: the outer group pops when tapped, the inner one is moved into place
function townTap(kind, extra, x, y, art, cls) {
  return '<g class="adv-tap town-pop' + (cls ? ' ' + cls : '') + '" data-tap="' + kind + '"' + (extra || '') + '>' +
    '<g transform="translate(' + x + ' ' + y + ')">' + art + '</g></g>';
}

// A string of twinkly fairy lights hanging from (x1, y1) to (x2, y2)
// look: each building has its own lights (TOWN_LIGHT_LOOKS below). Leave it out for rainbow round bulbs.
function townLights(x1, y1, x2, y2, count, sag, look) {
  var colors = look ? look.colors : TOWN_BULBS;
  var shape = look ? look.shape : 'round';
  var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + (sag || 8);
  var html = '<path d="M' + x1 + ' ' + y1 + 'Q' + mx + ' ' + my + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="#514168" stroke-width="1.1"/>';
  for (var i = 1; i < count; i++) {
    var t = i / count;
    var x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    var y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2 + 2.6;
    var bulb = 'class="town-bulb" style="animation-delay:-' + ((i % 3) * 0.6).toFixed(1) + 's" fill="' + colors[i % colors.length] + '" stroke="#514168" stroke-width=".8"';
    var X = x.toFixed(1), Y = y.toFixed(1);
    if (shape === 'heart') html += '<path ' + bulb + ' transform="translate(' + X + ' ' + (y - 1).toFixed(1) + ')" d="M0 3.2L-2.8 0.4a1.6 1.6 0 0 1 2.8 -2.2a1.6 1.6 0 0 1 2.8 2.2z"/>';
    else if (shape === 'star') html += '<path ' + bulb + ' transform="translate(' + X + ' ' + Y + ')" d="M0 -3.4l1 2.2 2.3 .3 -1.7 1.6 .4 2.3 -2 -1.1 -2 1.1 .4 -2.3 -1.7 -1.6 2.3 -.3z"/>';
    else if (shape === 'lantern') html += '<rect ' + bulb + ' x="' + (x - 2.2).toFixed(1) + '" y="' + (y - 2.4).toFixed(1) + '" width="4.4" height="5.4" rx="1.6"/>';
    else if (shape === 'drop') html += '<path ' + bulb + ' transform="translate(' + X + ' ' + Y + ')" d="M0 -3c2 2.4 2.6 3.4 2.6 4.4a2.6 2.6 0 0 1-5.2 0c0-1 .6-2 2.6-4.4z"/>';
    else html += '<circle ' + bulb + ' cx="' + X + '" cy="' + Y + '" r="2.4"/>';
  }
  return html;
}
// Every building has its own fairy lights
var TOWN_LIGHT_LOOKS = {
  house: { shape: 'heart', colors: ['#FF6B9A', '#FF8CB8', '#C38CFF'] },          // pink and purple hearts
  bakery: { shape: 'drop', colors: ['#FFD23F', '#FFB347', '#FFF3A0'] },          // warm golden bulbs
  market: { shape: 'lantern', colors: ['#5BD6A8', '#FFFFFF', '#FF6B6B'] },       // little green, white and red lanterns
  library: { shape: 'star', colors: ['#FFD23F', '#6BB8FF', '#FFFFFF'] }          // blue and gold stars
};

// Little bunting flags on a string
function townBunting(x1, y1, x2, y2, count, sag) {
  var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + (sag || 8);
  var html = '<path d="M' + x1 + ' ' + y1 + 'Q' + mx + ' ' + my + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="#514168" stroke-width="1.1"/>';
  for (var i = 0; i < count; i++) {
    var t = (i + 0.5) / count;
    var x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    var y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    html += '<path d="M' + (x - 4).toFixed(1) + ' ' + y.toFixed(1) + 'h8l-4 8z" fill="' + TOWN_BULBS[i % TOWN_BULBS.length] + '" stroke="#514168" stroke-width=".9" stroke-linejoin="round"/>';
  }
  return html;
}

// A lamp you can switch on and off. kind: 'street' (a lamp post), 'floor', 'desk' or 'hanging'. (x, y) is its foot (or hook).
function townLamp(kind, x, y, startOn) {
  var art;
  if (kind === 'street') {
    art = '<circle class="lamp-glow" cx="0" cy="-58" r="22" fill="#FFF3A0"/>' +
      '<path d="M0 0v-56M-6 0h12" stroke="#514168" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path class="lamp-bulb" d="M-7 -56h14l-3 -10h-8z" fill="#E6E0F4" ' + TOWN_LINE + '/><path d="M-4 -66h8l-4 -4z" fill="#514168"/>';
  } else if (kind === 'floor') {
    art = '<ellipse class="lamp-glow" cx="0" cy="-84" rx="34" ry="26" fill="#FFF3A0"/>' +
      '<path d="M0 0v-78M-9 0h18" stroke="#514168" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path class="lamp-bulb" d="M-13 -78l4 -18h18l4 18z" fill="#FFB37A" ' + TOWN_LINE + '/>';
  } else if (kind === 'desk') {
    art = '<ellipse class="lamp-glow" cx="6" cy="-18" rx="20" ry="14" fill="#FFF3A0"/>' +
      '<path d="M-6 0h12M0 0l-6 -14l10 -8" fill="none" stroke="#514168" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path class="lamp-bulb" d="M2 -26l14 4l-4 8z" fill="#6CC46A" ' + TOWN_LINE + '/>';
  } else {
    art = '<path d="M0 0v18" stroke="#514168" stroke-width="1.4"/>' +
      '<ellipse class="lamp-glow" cx="0" cy="34" rx="22" ry="18" fill="#FFF3A0"/>' +
      '<path class="lamp-bulb" d="M-11 28a11 10 0 0 1 22 0z" fill="#FF8CB8" ' + TOWN_LINE + '/><circle cx="0" cy="30" r="3" fill="#FFF3A0" stroke="#514168" stroke-width="1"/>';
  }
  return '<g class="adv-tap town-lamp' + (startOn ? ' is-on' : '') + '" data-tap="lamp"><rect x="' + (x - 14) + '" y="' + (kind === 'hanging' ? y : y - 90) + '" width="28" height="' + (kind === 'hanging' ? 50 : 90) + '" fill="transparent"/>' +
    '<g transform="translate(' + x + ' ' + y + ')">' + art + '</g></g>';
}

// A potted plant
function townPlant(x, y, s) {
  return '<g class="adv-abs" transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
    '<path d="M-6 -12c-6-6-6-14 0-16c2 6 2 12 0 16zM6 -12c6-6 6-14 0-16c-2 6-2 12 0 16zM0 -12c-3-8-2-16 0-20c2 4 3 12 0 20z" fill="#6CC46A" stroke="#514168" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<path d="M-7 0l-2 -12h18l-2 12z" fill="#FF8A6B" ' + TOWN_LINE + '/></g>';
}

// ----- The street -----
function drawTownArt() {
  var L = ADV_LINE;
  return '<defs><linearGradient id="townSky" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#4FB1F5"/><stop offset=".45" stop-color="#9DDAFF"/><stop offset=".8" stop-color="#FFD9EC"/><stop offset="1" stop-color="#FFF1D2"/></linearGradient></defs>' +
    '<rect width="640" height="260" fill="url(#townSky)"/>' +
    // a soft rainbow far away
    '<g opacity=".35" fill="none" stroke-width="7">' +
    '<path d="M110 210a210 170 0 0 1 420 0" stroke="#FF6B9A"/><path d="M117 210a203 163 0 0 1 406 0" stroke="#FFB347"/><path d="M124 210a196 156 0 0 1 392 0" stroke="#FFE066"/>' +
    '<path d="M131 210a189 149 0 0 1 378 0" stroke="#6CC46A"/><path d="M138 210a182 142 0 0 1 364 0" stroke="#6BB8FF"/><path d="M145 210a175 135 0 0 1 350 0" stroke="#A17BE0"/></g>' +
    // the sun with turning rays
    '<g class="adv-spin"><path d="M40 6v8M40 54v8M12 34h8M60 34h8M20 14l6 6M54 48l6 6M20 54l6-6M54 20l6-6" stroke="#FFC93C" stroke-width="3.4" stroke-linecap="round"/></g>' +
    '<g class="adv-sun"><circle cx="40" cy="34" r="15" fill="#FFE066" ' + L + '/><path d="M35 36q5 4 10 0" fill="none" stroke="#514168" stroke-width="1.6" stroke-linecap="round"/><circle cx="35" cy="31" r="1.4" fill="#514168"/><circle cx="45" cy="31" r="1.4" fill="#514168"/></g>' +
    '<g class="adv-drift"><g transform="translate(140 14) scale(.7)">' + ADV_CLOUD + '</g></g>' +
    '<g class="adv-drift adv-drift-slow"><g transform="translate(420 22) scale(.6)">' + ADV_CLOUD + '</g></g>' +
    '<g class="adv-drift" style="animation-delay:-20s"><g transform="translate(280 44) scale(.45)">' + ADV_CLOUD + '</g></g>' +
    // soft green hills behind the buildings
    '<path d="M0 176q60-30 130-8t140-12t150 10t120-14t100 10V204H0z" fill="#BFE9B2" ' + L + '/>' +
    '<path d="M0 190q80-14 160 0t160-4t160 4t160-2V204H0z" fill="#A6DE94"/>' +

    // the house (go inside!)
    '<rect x="64" y="104" width="8" height="18" fill="#E8895A" ' + L + '/>' +
    '<g class="town-smoke"><circle cx="68" cy="96" r="4" fill="#FFFFFF" opacity=".8"/><circle cx="73" cy="88" r="5" fill="#FFFFFF" opacity=".6"/></g>' +
    '<rect x="16" y="136" width="62" height="68" fill="#FFC2DA" ' + L + '/>' +
    '<path d="M8 138L47 102L86 138z" fill="#A17BE0" ' + L + '/>' +
    townLights(10, 137, 47, 103, 6, 2, TOWN_LIGHT_LOOKS.house) + townLights(47, 103, 84, 137, 6, 2, TOWN_LIGHT_LOOKS.house) +
    townTap('window', '', 22, 145,
      '<rect width="16" height="14" rx="2" fill="#FFF3A0" ' + L + '/>' +
      '<clipPath id="townHouseWin"><rect width="16" height="14" rx="2"/></clipPath><g class="town-window-face" clip-path="url(#townHouseWin)">' + townPerson(8, 21, 0.42, { skin: '#E0A97E', shirt: '#FF8CB8', hair: '#2E2238' }) + '</g>' +
      '<path d="M8 0v14M0 7h16" stroke="#514168" stroke-width="1.2"/><path d="M0 0q4 7 0 14M16 0q-4 7 0 14" fill="#FF8CB8" opacity=".85" stroke="#514168" stroke-width="1"/>') +
    '<rect x="56" y="145" width="16" height="14" rx="2" fill="#FFF3A0" ' + L + '/><path d="M64 145v14M56 152h16" stroke="#514168" stroke-width="1.2"/>' +
    '<rect x="54" y="159" width="20" height="4" rx="1.5" fill="#8FCF6E" stroke="#514168" stroke-width="1.1"/><circle cx="58" cy="158" r="2" fill="#FF6B9A"/><circle cx="64" cy="157" r="2" fill="#FFD23F"/><circle cx="70" cy="158" r="2" fill="#C38CFF"/>' +
    '<rect x="21" y="176" width="14" height="12" rx="2" fill="#FFF3A0" ' + L + '/>' +
    '<g class="adv-tap town-door" data-door="house"><rect x="39" y="172" width="17" height="32" rx="3" fill="#4A355E" ' + L + '/>' +
    '<g class="town-door-leaf"><rect x="39" y="172" width="17" height="32" rx="3" fill="#8E63D6" ' + L + '/><circle cx="52" cy="189" r="1.4" fill="#FFE066"/>' +
    '<path d="M47.5 178c-2-2-5 0-3 3l3 3 3-3c2-3-1-5-3-3z" fill="#FF8CB8" stroke="#514168" stroke-width=".8"/></g></g>' +
    '<rect x="36" y="202" width="23" height="3" rx="1" fill="#C7C1DA" stroke="#514168" stroke-width="1"/>' +
    townPlant(30, 204, 0.6) + townPlant(66, 204, 0.6) +

    // bunting from the house to the bakery
    townBunting(78, 140, 120, 136, 5, 10) +

    // the bakery (knock on the door!)
    '<rect x="120" y="134" width="66" height="70" fill="#FFE9A8" ' + L + '/>' +
    '<rect x="117" y="128" width="72" height="8" rx="2" fill="#FF8A6B" ' + L + '/>' +
    '<rect x="124" y="112" width="58" height="16" rx="6" fill="#FFFFFF" ' + L + '/>' +
    '<text x="153" y="124" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="10" fill="#E0567E">BAKERY</text>' +
    townLights(117, 130, 189, 130, 9, 5, TOWN_LIGHT_LOOKS.bakery) +
    '<rect x="118" y="138" width="70" height="8" fill="#FFFFFF" ' + L + '/>' +
    advRepeat(7, function (i) { return '<rect x="' + (118 + i * 10) + '" y="138" width="5" height="8" fill="#FF8CB8"/>'; }) +
    advRepeat(7, function (i) { return '<path d="M' + (118 + i * 10) + ' 146a5 4 0 0 0 10 0" fill="' + (i % 2 ? '#FFFFFF' : '#FF8CB8') + '" stroke="#514168" stroke-width="1.2"/>'; }) +
    '<rect x="124" y="156" width="28" height="26" rx="3" fill="#E6F6FF" ' + L + '/>' +
    '<clipPath id="townBakeWin"><rect x="124" y="156" width="28" height="26" rx="3"/></clipPath>' +
    '<g clip-path="url(#townBakeWin)">' + townPerson(138, 190, 0.55, { skin: '#A86B45', shirt: '#FFFFFF', chef: true, apron: true }) + '</g>' +
    '<rect x="124" y="174" width="28" height="8" fill="#FFE0EC" stroke="#514168" stroke-width="1.1"/>' +
    '<path d="M128 174l1.5 -5h5l1.5 5z" fill="#FF8CB8" stroke="#514168" stroke-width="1"/><circle cx="132" cy="168" r="2.4" fill="#FFF6E8" stroke="#514168" stroke-width=".9"/>' +
    '<circle cx="145" cy="171" r="3.2" fill="#E8A05A" stroke="#514168" stroke-width="1"/><circle cx="145" cy="171" r="1.1" fill="#FFE0EC"/>' +
    '<g class="adv-tap town-door" data-door="bakery">' +
    '<rect x="160" y="166" width="22" height="38" rx="3" fill="#C98B5A" ' + L + '/><rect x="164" y="171" width="14" height="12" rx="2" fill="#E6F6FF" stroke="#514168" stroke-width="1.1"/><circle cx="178" cy="188" r="1.4" fill="#FFE066"/>' +
    '<path d="M171 160v3" stroke="#514168" stroke-width="1.1"/><path d="M168 166a3 3 0 0 1 6 0z" fill="#FFE066" stroke="#514168" stroke-width="1.1"/>' +
    // when you knock, the door swings open and the baker comes out with a cake
    '<g class="town-bakery-open"><rect x="160" y="166" width="22" height="38" fill="#5B3E78" stroke="#514168" stroke-width="1.4"/>' +
    '<path d="M160 166l-6 3v32l6 3z" fill="#C98B5A" stroke="#514168" stroke-width="1.3" stroke-linejoin="round"/>' +
    townPerson(171, 204, 0.95, { skin: '#A86B45', shirt: '#FFFFFF', chef: true, apron: true, cls: 'town-baker-door' }) +
    '<g class="town-door-cake"><path d="M178 186h12l-1 -7h-10z" fill="#FFB7C9" stroke="#514168" stroke-width="1.1"/><path d="M179 179h10" stroke="#FFFFFF" stroke-width="1.8"/><circle cx="184" cy="176.5" r="1.8" fill="#FF6B6B" stroke="#514168" stroke-width=".9"/></g>' +
    '</g></g>' +
    townPlant(154, 204, 0.55) +

    // the supermarket (go inside and shop!)
    '<rect x="244" y="124" width="120" height="80" fill="#C7F0D6" ' + L + '/>' +
    '<rect x="240" y="118" width="128" height="9" rx="2" fill="#2FAF6E" ' + L + '/>' +
    townLights(240, 121, 368, 121, 14, 5, TOWN_LIGHT_LOOKS.market) +
    '<rect x="256" y="130" width="96" height="16" rx="5" fill="#FFFFFF" ' + L + '/>' +
    '<text x="309" y="141.5" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="9" fill="#2F8F5A">SUPERMARKET</text>' +
    '<rect x="296" y="149.5" width="62" height="26" rx="3" fill="#E6F6FF" ' + L + '/>' +
    '<rect x="299" y="167" width="56" height="7.5" fill="#C98B5A" stroke="#514168" stroke-width="1.1"/>' +
    [[304, '#FF6B6B'], [311, '#FF9F45'], [318, '#FFE066'], [330, '#B6DB5E'], [337, '#FF6B6B'], [346, '#A17BE0']].map(function (f) {
      return '<circle cx="' + f[0] + '" cy="165" r="3.4" fill="' + f[1] + '" stroke="#514168" stroke-width=".9"/>';
    }).join('') +
    '<rect x="300" y="152" width="18" height="7.6" rx="2" fill="#FF6B9A"/><text x="309" y="158" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="5.6" fill="#FFFFFF">OPEN</text>' +
    '<g class="adv-tap town-door town-slide-door" data-door="market">' +
    '<rect x="254" y="160" width="32" height="44" rx="2" fill="#4D7E6A" ' + L + '/>' +
    '<g class="town-door-left"><path d="M254 160h16v44h-16z" fill="#CDEBFD" fill-opacity=".82" stroke="#514168" stroke-width="1.3"/><path d="M258 168l5-5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/></g>' +
    '<g class="town-door-right"><path d="M270 160h16v44h-16z" fill="#CDEBFD" fill-opacity=".82" stroke="#514168" stroke-width="1.3"/><path d="M274 168l5-5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/></g></g>' +

    // the tree, the same one as on the World picture (tap it: the birds fly). It stands in front, so no roof cuts it.
    '<g class="adv-tap town-tree" data-tap="tree"><rect x="186" y="82" width="56" height="122" fill="transparent"/>' +
    '<g class="adv-abs" transform="translate(214.5 195.3) scale(.62)"><path d="M-9 -80C-8 -50 -9 -22 -19 14H19C9 -22 8 -50 9 -80Z" fill="#B98560" stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3 -52C-3 -38 -4 -26 -6 -14M4 -34C4 -24 5 -16 7 -8" fill="none" stroke="#8F6245" stroke-width="2" stroke-linecap="round"/><g class="town-leaves"><path d="M-30 -76C-52 -74 -58 -98 -44 -108C-52 -126 -36 -144 -20 -139C-14 -158 14 -158 20 -139C36 -144 52 -126 44 -108C58 -98 52 -74 30 -76C22 -64 6 -64 0 -72C-6 -64 -22 -64 -30 -76Z" fill="#7CC98A" stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M-37 -106C-42 -122 -30 -132 -16 -129C-10 -146 8 -147 14 -134C4 -136 -2 -130 -5 -122C-18 -124 -28 -118 -28 -106C-32 -109 -35 -108 -37 -106Z" fill="#A5DFAA"/><path d="M-36 -86C-28 -82 -22 -84 -18 -89M8 -84C16 -79 26 -81 30 -88M14 -112C20 -108 28 -110 31 -116" fill="none" stroke="#5DAE70" stroke-width="2.2" stroke-linecap="round"/><g class="adv-abs" transform="translate(-24 -100)"><g fill="#FFB3CF"><circle cx="0" cy="-2.3" r="2.3"/><circle cx="2.3" cy="-.6" r="2.3"/><circle cx="1.38" cy="1.95" r="2.3"/><circle cx="-1.38" cy="1.95" r="2.3"/><circle cx="-2.3" cy="-.6" r="2.3"/></g><circle r="1.49" fill="#FFE58F"/></g><g class="adv-abs" transform="translate(4 -104)"><g fill="#FFFFFF"><circle cx="0" cy="-2.3" r="2.3"/><circle cx="2.3" cy="-.6" r="2.3"/><circle cx="1.38" cy="1.95" r="2.3"/><circle cx="-1.38" cy="1.95" r="2.3"/><circle cx="-2.3" cy="-.6" r="2.3"/></g><circle r="1.49" fill="#FFE58F"/></g><g class="adv-abs" transform="translate(34 -98)"><g fill="#FFB3CF"><circle cx="0" cy="-2.3" r="2.3"/><circle cx="2.3" cy="-.6" r="2.3"/><circle cx="1.38" cy="1.95" r="2.3"/><circle cx="-1.38" cy="1.95" r="2.3"/><circle cx="-2.3" cy="-.6" r="2.3"/></g><circle r="1.49" fill="#FFE58F"/></g><g class="adv-abs" transform="translate(18 -126)"><g fill="#FFB3CF"><circle cx="0" cy="-2.3" r="2.3"/><circle cx="2.3" cy="-.6" r="2.3"/><circle cx="1.38" cy="1.95" r="2.3"/><circle cx="-1.38" cy="1.95" r="2.3"/><circle cx="-2.3" cy="-.6" r="2.3"/></g><circle r="1.49" fill="#FFE58F"/></g><g class="adv-abs" transform="translate(-4 -86)"><g fill="#FFB3CF"><circle cx="0" cy="-2.3" r="2.3"/><circle cx="2.3" cy="-.6" r="2.3"/><circle cx="1.38" cy="1.95" r="2.3"/><circle cx="-1.38" cy="1.95" r="2.3"/><circle cx="-2.3" cy="-.6" r="2.3"/></g><circle r="1.49" fill="#FFE58F"/></g><g class="adv-abs" transform="translate(-22 -120)"><g fill="#FFFFFF"><circle cx="0" cy="-2.3" r="2.3"/><circle cx="2.3" cy="-.6" r="2.3"/><circle cx="1.38" cy="1.95" r="2.3"/><circle cx="-1.38" cy="1.95" r="2.3"/><circle cx="-2.3" cy="-.6" r="2.3"/></g><circle r="1.49" fill="#FFE58F"/></g></g></g>' +
    '<g class="town-bird"><path d="M206 80q3-3 6 0q3-3 6 0" fill="none" stroke="#514168" stroke-width="1.8" stroke-linecap="round"/></g>' +
    '<g class="town-bird town-bird-2"><path d="M226 76q2.5-2.5 5 0q2.5-2.5 5 0" fill="none" stroke="#514168" stroke-width="1.8" stroke-linecap="round"/></g>' +
    '</g>' +

    // the sidewalk and the road
    '<rect x="0" y="204" width="640" height="24" fill="#F1EAFA" ' + L + '/>' +
    advRepeat(16, function (i) { return '<path d="M' + (i * 40 + 20) + ' 204v24" stroke="#DCD2EE" stroke-width="1.3"/>'; }) +
    // the fountain, close to the supermarket wall so everyone walks past in front of it: the same one as on the World picture
    '<g class="adv-tap town-fountain" data-tap="fountain"><rect x="308" y="172" width="38" height="36" fill="transparent"/>' +
    '<g class="adv-abs" transform="translate(327 199.6) scale(.46)"><path d="M-34 -19C-34 0 -26 14 -16 16H16C26 14 34 0 34 -19Z" fill="#EDE7FA" stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M-27 -7C-25 0 -22 5 -18 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><ellipse cy="-19" rx="34" ry="6" fill="#EDE7FA" stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><ellipse cy="-18.6" rx="28" ry="3.8" fill="#8AD5FA"/><path d="M-5 -18C-3 -26 -3 -34 -4 -41H4C3 -34 3 -26 5 -18Z" fill="#DCD2F2" stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 -46C-16 -37 -8 -35 0 -35C8 -35 16 -37 18 -46Z" fill="#EDE7FA" stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><ellipse cy="-46" rx="18" ry="3.6" fill="#8AD5FA" stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 -50C-9 -56 -7 -64 -2 -63C-1 -63 0 -62 0 -61C0 -62 1 -63 2 -63C7 -64 9 -56 0 -50Z" fill="#FFB3CF" stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><g fill="none" stroke="#5CC4F5" stroke-width="2.6" stroke-linecap="round"><path class="town-jet" stroke-dasharray="9 3" d="M-15 -46C-23 -44 -24 -32 -24 -20"/><path class="town-jet" stroke-dasharray="9 3" d="M15 -46C23 -44 24 -32 24 -20"/></g></g>' +
    '</g>' +
    '<rect x="0" y="228" width="640" height="32" fill="#B3ACCB" ' + L + '/>' +
    advRepeat(8, function (i) { return '<path d="M' + (i * 80 + 20) + ' 245h40" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>'; }) +

    townLamp('street', 374, 216, false) +

    // the bus stop
    '<path d="M384 216v-46M420 216v-46" stroke="#514168" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M380 172h44l-4 -8h-36z" fill="#FF8A6B" ' + L + '/>' +
    '<rect x="388" y="180" width="28" height="22" rx="2" fill="#E6F6FF" fill-opacity=".7" stroke="#514168" stroke-width="1.3"/>' +
    '<path d="M386 204h32" stroke="#9C6B4B" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M428 216v-52" stroke="#514168" stroke-width="2"/><circle cx="428" cy="160" r="8" fill="#FFD23F" ' + L + '/>' +
    '<text x="428" y="163" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="6.5" fill="#514168">BUS</text>' +

    // the library (go inside, pick a book and read it in the hammock)
    '<rect x="452" y="118" width="94" height="86" fill="#CFE6FF" ' + L + '/>' +
    '<path d="M444 120L499 94L554 120z" fill="#7A9FE0" ' + L + '/>' +
    townLights(446, 119, 552, 119, 12, 5, TOWN_LIGHT_LOOKS.library) +
    '<circle cx="499" cy="110" r="5" fill="#FFF3A0" stroke="#514168" stroke-width="1.2"/>' +
    '<rect x="472" y="124" width="54" height="12" rx="4" fill="#FFFFFF" ' + L + '/>' +
    '<text x="499" y="133" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="8" fill="#4A6FB5">LIBRARY</text>' +
    [458, 474, 518, 534].map(function (x) { return '<rect x="' + x + '" y="140" width="6" height="60" fill="#F4EEFF" stroke="#514168" stroke-width="1.2"/>'; }).join('') +
    '<rect x="454" y="200" width="90" height="4" fill="#E6E0F4" stroke="#514168" stroke-width="1.1"/>' +
    '<g class="adv-tap town-door" data-door="library"><path d="M488 204v-28a11 11 0 0 1 22 0v28z" fill="#4A355E" ' + L + '/>' +
    '<g class="town-door-leaf"><path d="M488 204v-28a11 11 0 0 1 22 0v28z" fill="#9C6B4B" ' + L + '/><circle cx="505" cy="190" r="1.4" fill="#FFE066"/>' +
    '<path d="M492 176a7 7 0 0 1 14 0z" fill="#FFF3A0" stroke="#514168" stroke-width="1"/></g></g>' +
    townPlant(482, 204, 0.55) + townPlant(516, 204, 0.55) +
    townLamp('street', 566, 216, false) +

    // a neighbour on the bench, reading
    '<g class="adv-tap" data-tap="neighbor">' +
    '<path d="M584 202h36M586 202v8M618 202v8M584 192h36" stroke="#9C6B4B" stroke-width="3" stroke-linecap="round"/>' +
    townPerson(602, 210, 0.72, { skin: '#F6D2B8', shirt: '#C38CFF', hair: '#D9D2E6', cls: 'town-neighbor' }) +
    '</g>' +
    townPlant(630, 214, 0.7);
}

// ----- Inside the house: climb the stairs to the big window and it opens -----
// One little door under the stairs in the house. It opens when tapped; the mouse may be behind it.
// x: the door's left side. The mouse drawing is shrunk to fit the small door.
var TOWN_MOUSE_ART = '<g class="town-rat"><path d="M492 226q8 2 6 -6" fill="none" stroke="#E79AB0" stroke-width="1.6" stroke-linecap="round"/>' +
    '<ellipse cx="480" cy="220" rx="10" ry="7.5" fill="#B9B0C9" stroke="#514168" stroke-width="1.3"/>' +
    '<circle cx="473" cy="208" r="4.4" fill="#B9B0C9" stroke="#514168" stroke-width="1.2"/><circle cx="473" cy="208" r="2.2" fill="#FFC2DA"/>' +
    '<circle cx="487" cy="208" r="4.4" fill="#B9B0C9" stroke="#514168" stroke-width="1.2"/><circle cx="487" cy="208" r="2.2" fill="#FFC2DA"/>' +
    '<circle cx="480" cy="213" r="6.6" fill="#C9C1D8" stroke="#514168" stroke-width="1.3"/>' +
    '<circle cx="477.6" cy="212" r="1.1" fill="#514168"/><circle cx="482.4" cy="212" r="1.1" fill="#514168"/><circle cx="480" cy="215.4" r="1.3" fill="#FF6B9A"/>' +
    '<path d="M474 216h-4M474 217.5l-3.5 1.5M486 216h4M486 217.5l3.5 1.5" stroke="#514168" stroke-width=".7"/>' +
    '<g class="town-rat-arm"><path d="M488 220q5 -3 6 -9" fill="none" stroke="#B9B0C9" stroke-width="2.6" stroke-linecap="round"/></g>' +
    '<g class="town-rat-hi"><rect x="486" y="194" width="20" height="11" rx="5" fill="#FFFFFF" stroke="#514168" stroke-width="1"/><text x="496" y="202" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="7" fill="#514168">Hi!</text></g></g>';
function townMouseDoor(i, x, y) {
  var w = 30, h = 40;
  return '<g class="adv-tap town-closet" data-tap="closet" data-hole="' + i + '">' +
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#3B2A4A" stroke="#514168" stroke-width="1.5"/>' +
    // the mouse (drawn for a bigger door, so it is shrunk; view-box keeps the page's styles from moving it)
    '<g style="transform-box: view-box; transform-origin: 0 0" transform="translate(' + (x + w / 2) + ' ' + (y + h / 2 + 3) + ') scale(.72) translate(-482 -212)">' + TOWN_MOUSE_ART + '</g>' +
    '<g class="town-closet-door"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#C99A6B" stroke="#514168" stroke-width="1.5"/>' +
    '<rect x="' + (x + 5) + '" y="' + (y + 5) + '" width="' + (w - 10) + '" height="' + (h / 2 - 7) + '" rx="2" fill="none" stroke="#9C6B4B" stroke-width="1.1"/>' +
    '<rect x="' + (x + 5) + '" y="' + (y + h / 2 + 2) + '" width="' + (w - 10) + '" height="' + (h / 2 - 7) + '" rx="2" fill="none" stroke="#9C6B4B" stroke-width="1.1"/>' +
    '<circle cx="' + (x + w - 5) + '" cy="' + (y + h / 2) + '" r="1.7" fill="#FFE066" stroke="#514168" stroke-width=".7"/>' +
    '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 4) + '" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="11" fill="#514168">' + (i + 1) + '</text></g></g>';
}

// The hands show the real time and keep moving. Each one starts part of the way round.
function townClockHands() {
  var now = new Date(), s = now.getSeconds(), m = now.getMinutes() * 60 + s, h = now.getHours() % 12 * 3600 + m;
  function hand(length, width, color, round, at) { // round: seconds for one full turn
    return '<path class="town-clock-hand" style="animation-duration: ' + round + 's; animation-delay: -' + at + 's" d="M330 58v-' + length + '" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round"/>';
  }
  return hand(7, 2.4, '#514168', 43200, h) + hand(11, 1.8, '#514168', 3600, m) + hand(11.5, 1, '#FF4F93', 60, s);
}

function drawTownHouseArt() {
  var L = ADV_LINE;
  var stairs = '';
  for (var i = 0; i < 8; i++) {
    var x = 420 + i * 17, y = 228 - (i + 1) * 14.5;
    stairs += '<path d="M' + x + ' ' + (y + 14.5) + 'v-14.5h17" fill="none" stroke="#514168" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<rect x="' + x + '" y="' + y + '" width="17" height="3" fill="#F2CFA0"/>';
  }
  // the railing: one post on every step, and a smooth hand rail
  var posts = '';
  for (var j = 0; j < 8; j++) {
    var px = 420 + j * 17 + 8.5, py = 228 - (j + 1) * 14.5;
    posts += '<path d="M' + px + ' ' + py + 'v-24" stroke="#9C6B4B" stroke-width="2"/>';
  }
  return '<defs><linearGradient id="townHomeWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9EC"/><stop offset="1" stop-color="#FFF0DC"/></linearGradient></defs>' +
    '<rect width="640" height="228" fill="url(#townHomeWall)"/>' +
    advRepeat(16, function (i) { return advRepeat(5, function (j) { return '<path d="M' + (i * 40 + 20 + (j % 2) * 20) + ' ' + (j * 40 + 30) + 'c-2-2-5 0-3 3l3 3 3-3c2-3-1-5-3-3z" fill="#FFC2DA"/>'; }); }) +
    '<rect y="228" width="640" height="32" fill="#E2B88A" ' + L + '/>' +
    advRepeat(8, function (i) { return '<path d="M' + (i * 80 + 30) + ' 228v32" stroke="#C99A6B" stroke-width="1.6"/>'; }) +
    // fairy lights along the ceiling
    townLights(0, 6, 210, 6, 14, 14, TOWN_LIGHT_LOOKS.house) + townLights(210, 6, 420, 6, 14, 14, TOWN_LIGHT_LOOKS.house) + townLights(420, 6, 640, 6, 14, 14, TOWN_LIGHT_LOOKS.house) +
    // the door back outside
    '<g class="adv-tap town-door" data-door="exit"><rect x="16" y="120" width="44" height="108" rx="4" fill="#BFE7FF" ' + L + '/>' +
    '<g class="town-door-leaf"><rect x="16" y="120" width="44" height="108" rx="4" fill="#8E63D6" ' + L + '/><circle cx="52" cy="176" r="2.4" fill="#FFE066"/>' +
    '<rect x="24" y="130" width="28" height="30" rx="3" fill="#E6F6FF" stroke="#514168" stroke-width="1.4"/></g></g>' +
    '<rect x="20" y="104" width="36" height="12" rx="3" fill="#6CC46A" ' + L + '/><text x="38" y="113" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="8" fill="#FFFFFF">OUT</text>' +
    // pictures and a clock on the wall
    '<rect x="96" y="54" width="56" height="40" rx="3" fill="#FFFFFF" stroke="#C98B5A" stroke-width="4"/><path d="M100 90l14-16 10 10 8-8 16 14z" fill="#8FCF6E" stroke="#514168" stroke-width="1.2" stroke-linejoin="round"/><circle cx="140" cy="66" r="4.5" fill="#FFE066"/>' +
    '<rect x="166" y="60" width="34" height="30" rx="3" fill="#FFFFFF" stroke="#C98B5A" stroke-width="4"/><path d="M183 84.500c-13 -8.500 -11 -17.500 -5.500 -17.500q4 0 5.500 4q1.500 -4 5.500 -4c5.500 0 7.500 9 -5.500 17.500z" fill="#FF6B9A" stroke="#514168" stroke-width="1.200" stroke-linejoin="round"/>' +
    // the clock (tap: the hands spin round and it chimes)
    '<g class="adv-tap town-clock" data-tap="clock"><circle cx="330" cy="58" r="16" fill="#FFFFFF" ' + L + '/>' +
    '<circle cx="330" cy="45" r="1.2" fill="#514168"/><circle cx="343" cy="58" r="1.2" fill="#514168"/><circle cx="330" cy="71" r="1.2" fill="#514168"/><circle cx="317" cy="58" r="1.2" fill="#514168"/>' +
    '<g class="adv-abs town-clock-hands">' + townClockHands() + '</g><circle cx="330" cy="58" r="1.800" fill="#514168"/></g>' +
    // a rug, the sofa with cushions, and a teddy
    '<ellipse cx="200" cy="242" rx="96" ry="10" fill="#C38CFF" opacity=".55"/><ellipse cx="200" cy="242" rx="70" ry="6" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 5"/>' +
    // the sofa (tap it, or press Up next to it, to sit down)
    '<g class="adv-tap town-sofa" data-tap="sofa">' +
    '<path d="M98 228v-42a10 10 0 0 1 10-10h104a10 10 0 0 1 10 10v42z" fill="#7FA8F5" ' + L + '/>' +
    '<rect x="92" y="196" width="136" height="22" rx="8" fill="#9CC0FF" ' + L + '/>' +
    '<rect x="108" y="182" width="22" height="18" rx="6" fill="#FFD23F" ' + L + '/><rect x="200" y="182" width="22" height="18" rx="6" fill="#FF8CB8" ' + L + '/></g>' +
    townTap('teddy', '', 120, 198,
      '<circle cx="0" cy="-10" r="9" fill="#C98B5A" ' + L + '/><circle cx="-7" cy="-18" r="3.6" fill="#C98B5A" ' + L + '/><circle cx="7" cy="-18" r="3.6" fill="#C98B5A" ' + L + '/>' +
      '<circle cx="0" cy="-22" r="7.5" fill="#C98B5A" ' + L + '/><circle cx="-2.6" cy="-23" r="1" fill="#514168"/><circle cx="2.6" cy="-23" r="1" fill="#514168"/><ellipse cx="0" cy="-19.5" rx="2.4" ry="1.8" fill="#FFE0C2"/>' +
      '<path d="M-4 -12l4 3 4 -3" fill="#FF6B9A" stroke="#514168" stroke-width=".8"/>') +
    // the lamp (tap: on and off)
    townLamp('floor', 248, 228, false) +
    // the TV (tap: on and off)
    townTap('tv', '', 272, 150,
      '<rect x="0" y="0" width="78" height="50" rx="6" fill="#514168" ' + L + '/><rect x="5" y="5" width="68" height="40" rx="3" fill="#3B3352"/><path d="M12 10l10 -2M12 14l5 -1" stroke="#6F6A86" stroke-width="2" stroke-linecap="round"/>' +
      '<g class="town-tv-show"><rect x="5" y="5" width="68" height="40" rx="3" fill="#9DDAFF"/>' +
      '<path d="M5 30a34 26 0 0 1 68 0" fill="none" stroke="#FF6B9A" stroke-width="2.4" opacity=".7"/><path d="M10 30a29 21 0 0 1 58 0" fill="none" stroke="#FFE066" stroke-width="2.4" opacity=".7"/>' +
      '<path d="M5 36q17-10 34 0t34 0V45H5z" fill="#6CC46A"/>' +
      '<g class="town-tv-star"><circle cx="39" cy="24" r="7" fill="#FFE066" stroke="#514168" stroke-width="1.2"/><circle cx="37" cy="23" r="1" fill="#514168"/><circle cx="41" cy="23" r="1" fill="#514168"/><path d="M36.5 26q2.5 2 5 0" fill="none" stroke="#514168" stroke-width="1"/></g>' +
      '<g class="town-tv-cloud"><path d="M14 16q0-4 4-4q2-3 6-2q4 0 4 4q2 2 0 4h-12q-2-1-2-2z" fill="#FFFFFF"/></g></g>' +
      '<circle class="town-tv-led" cx="68" cy="48" r="1.4" fill="#FF6B6B"/>' +
      '<path d="M30 50l-6 28M48 50l6 28M18 78h42" stroke="#514168" stroke-width="2.4" stroke-linecap="round"/>') +
    // the goldfish bowl (tap: feed the fish)
    '<rect x="364" y="200" width="52" height="28" rx="3" fill="#C98B5A" ' + L + '/>' +
    townTap('fish', '', 390, 184,
      '<circle cx="0" cy="0" r="16" fill="#CDEBFD" ' + L + '/><path d="M-14 -2h28" stroke="#FFFFFF" stroke-width="2"/>' +
      '<g class="town-fish-food"><circle cx="-4" cy="-14" r="1.3" fill="#C98B5A"/><circle cx="1" cy="-16" r="1.3" fill="#C98B5A"/><circle cx="5" cy="-13" r="1.3" fill="#C98B5A"/></g>' +
      '<g class="town-fish"><path d="M-6 4c4-5 10-5 12 0c-2 5-8 5-12 0zM-6 4l-5 -4v8z" fill="#FF9F45" stroke="#514168" stroke-width="1.2" stroke-linejoin="round"/><circle cx="3" cy="3" r="1" fill="#514168"/></g>' +
      '<g class="town-fish-bubbles"><circle cx="6" cy="-4" r="1.6" fill="none" stroke="#FFFFFF" stroke-width="1"/><circle cx="8" cy="-9" r="1.2" fill="none" stroke="#FFFFFF" stroke-width="1"/></g>' +
      '<path d="M-6 12c3-3 5 3 8 0" fill="none" stroke="#6CC46A" stroke-width="1.6"/>') +
    townPlant(410, 200, 0.8) +
    // the stairs: a solid staircase, with steps, posts and a hand rail
    '<path d="M420 228' + advRepeat(8, function () { return 'h17v-14.5'; }) + 'H640V228z" fill="#E2B88A" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M436 228l120 -100V228z" fill="#D4A676" opacity=".55"/>' +
    stairs + posts +
    // four little doors in the wall beside the stairs: a mouse hides behind one (tap a door to look)
    advRepeat(4, function (i) { return townMouseDoor(i, 566 + (i % 2) * 36, 128 + Math.floor(i / 2) * 48); }) +
    '<path d="M424 196L556 80" stroke="#9C6B4B" stroke-width="3.6" stroke-linecap="round"/>' +
    '<path d="M424 228v-34" stroke="#9C6B4B" stroke-width="5" stroke-linecap="round"/><circle cx="424" cy="192" r="4" fill="#C98B5A" stroke="#514168" stroke-width="1.3"/>' +
    townLights(424, 192, 556, 82, 9, 8, TOWN_LIGHT_LOOKS.house) +
    '<rect x="556" y="112" width="84" height="6" fill="#C99A6B" stroke="#514168" stroke-width="1.6"/>' +
    // the big window: it opens when you get to the top, and the neighbour outside waves
    '<rect x="566" y="18" width="66" height="86" rx="6" fill="#FFFFFF" ' + L + '/>' +
    '<rect x="572" y="24" width="54" height="74" rx="3" fill="#9DDAFF"/>' +
    '<path d="M572 80q14-8 28 0t26 0V98H572z" fill="#8FCF6E"/><circle cx="614" cy="36" r="6" fill="#FFE066"/>' +
    townPerson(614, 96, 0.85, { skin: '#7A4A2E', shirt: '#FFB347', hair: '#2E2238', cls: 'town-waver' }) +
    '<g class="town-pane town-pane-left"><rect x="572" y="24" width="27" height="74" fill="#E6F6FF" fill-opacity=".55" stroke="#FFFFFF" stroke-width="3"/><path d="M578 32l8 -6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></g>' +
    '<g class="town-pane town-pane-right"><rect x="599" y="24" width="27" height="74" fill="#E6F6FF" fill-opacity=".55" stroke="#FFFFFF" stroke-width="3"/><path d="M605 32l8 -6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></g>' +
    '<path d="M566 18q12 42 0 86M632 18q-12 42 0 86" fill="#FF8CB8" opacity=".9" stroke="#514168" stroke-width="1.4"/>' +
    townPlant(624, 112, 0.7);
}

// ----- Inside the bakery: tap a treat and the baker gives it to you -----
// ----- The cake you make at the bakery: tap the big cake to open the cake kitchen -----
// Stack the layers, pour the icing, drag the decorations on, put something on top. Then it goes in a box, and you pay.
// The layers wear the colours of the town: the pink house, the purple roof, the blue library, the mint supermarket and the yellow bus
var TOWN_CAKE_FLAVORS = { pink: ['Pink diamonds', '#FF9CC4', 'quilt'], cream: ['Pearls and bows', '#FFF4EC', 'swag'], lilac: ['Purple stripes', '#B28CF0', 'stripes'], blue: ['Blue sky', '#8FCBFA', 'clouds'], mint: ['Mint frills', '#93E0BC', 'frills'], lemon: ['Yellow dots', '#FFDC6B', 'dots'] }; // name, colour, pattern
var TOWN_CAKE_ICINGS = { white: ['Vanilla icing', '#FFFFFF', 'gold'], berry: ['Strawberry icing', '#FF6FA8', 'white'], purple: ['Grape icing', '#9B74E8', 'gold'], sky: ['Blueberry icing', '#5FB2F5', 'cream'], mint: ['Mint icing', '#5FCFA0', 'white'], lemon: ['Lemon icing', '#FFD23F', 'pink'] }; // name, icing, what goes around the bottom
var TOWN_CAKE_BITS = { sprinkles: 'Sprinkles', bow: 'Bow', butterfly: 'Butterfly', gem: 'Gem', heart: 'Heart', star: 'Star', moon: 'Moon', cloud: 'Cloud', lolly: 'Lollipop', candy: 'Candy', rose: 'Rose', tulip: 'Tulip', daisy: 'Daisy', leaf: 'Leaf' };
var TOWN_CAKE_TOPS = { crown: 'Crown', rainbow: 'Rainbow', flowers: 'Flowers', bow: 'Bow', candles: 'Candles' };
var TOWN_CAKE_TIERS = [178, 132, 88]; // how wide each layer is, from the bottom up
var TOWN_CAKE_LAYER = 48;             // how tall each layer is
var TOWN_SPRINKLES = ['#FF5C9E', '#FFD23F', '#5FAEF5', '#5BD6A8', '#A66BE0', '#FFFFFF'];
var TOWN_CAKE_MAX_BITS = 40, TOWN_CAKE_MAX_SPRINKLES = 160;
function townNewCake() { return { layers: [], top: '', lit: true }; } // a layer is { flavor, icing, bits }
function townCakePrice(cake) { return cake.layers.length * 2 + (cake.top ? 1 : 0); } // 2 coins for a layer, 1 for the top

// Everything sweet that goes on a cake. Each drawing is around (0, 0).
var TOWN_SWEETS = (function () {
  var T = 'stroke="#514168" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round"';
  var S = {};
  S.at = function (x, y, size, art, turn) { return '<g class="adv-abs" transform="translate(' + (+x).toFixed(1) + ' ' + (+y).toFixed(1) + ') rotate(' + (turn || 0) + ') scale(' + size + ')">' + art + '</g>'; };
  function shine(d) { return '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="1.800" stroke-linecap="round" opacity=".85"/>'; }
  S.pearl = function (x, y, r, color) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + color + '" stroke="#514168" stroke-width="1.200"/><circle cx="' + (x - r * .3).toFixed(1) + '" cy="' + (y - r * .35).toFixed(1) + '" r="' + r * .32 + '" fill="#FFFFFF"/>'; };
  S.bow = function (color, dark, light) {
    return '<path d="M-2 2q-5 9 -11 14l6 .5 2 4q5 -8 6 -16zM2 2q5 9 11 14l-6 .5 -2 4q-5 -8 -6 -16z" fill="' + dark + '" ' + T + '/><path d="M0 0C-7 -13 -22 -13 -20 0C-19 10 -7 8 0 0zM0 0C7 -13 22 -13 20 0C19 10 7 8 0 0z" fill="' + color + '" ' + T + '/>' +
      '<path d="M-5 -1q-6 -4 -11 -1.500M5 -1q6 -4 11 -1.500" fill="none" stroke="' + dark + '" stroke-width="1.500" stroke-linecap="round"/><ellipse rx="4" ry="4.800" fill="' + light + '" ' + T + '/>';
  };
  S.pinkBow = S.bow('#FF7FB2', '#E0538F', '#FFC0D8');
  S.butterfly = '<path d="M0 -1C-5 -15 -20 -14 -17 -4C-16 1 -8 2 0 1zM0 -1C5 -15 20 -14 17 -4C16 1 8 2 0 1z" fill="#B794F4" ' + T + '/><path d="M0 1C-9 2 -14 8 -10 12C-6 15 -1 8 0 1zM0 1C9 2 14 8 10 12C6 15 1 8 0 1z" fill="#FFA9CB" ' + T + '/><circle cx="-11" cy="-6" r="2.300" fill="#FFFFFF"/><circle cx="11" cy="-6" r="2.300" fill="#FFFFFF"/><path d="M0 -5v13" stroke="#514168" stroke-width="3" stroke-linecap="round"/><path d="M0 -6q-1 -5 -4 -6M0 -6q1 -5 4 -6" fill="none" ' + T + '/>';
  S.gem = '<path d="M-8 -9h16l6 7 -14 14 -14 -14z" fill="#8FCBFA" ' + T + '/><path d="M-14 -2h28M-8 -9l3 7 5 14 5 -14 3 -7M-5 -2l5 -7 5 7" fill="none" stroke="#FFFFFF" stroke-width="1.300" stroke-linejoin="round" opacity=".9"/>';
  S.heart = '<path d="M0 13C-17 2 -16 -12 -7.500 -12Q-2 -12 0 -6Q2 -12 7.500 -12C16 -12 17 2 0 13z" fill="#FF6FA8" ' + T + '/>' + shine('M-10 -3q0 -5 4 -5.500');
  S.star = '<path d="M0 -13Q2 -4.500 3.500 -4.500T13 -3.500Q6.500 1.500 6 3T8 11.500Q1.500 7.500 0 7.500T-8 11.500Q-5.500 4.500 -6 3T-13 -3.500Q-5 -3.500 -3.500 -4.500T0 -13z" fill="#FFD94F" ' + T + '/>' + shine('M-6 -1.500q3 0 4 -2.500');
  S.moon = '<path d="M4 -13a13.500 13.500 0 1 0 9 18a11 11 0 0 1 -9 -18z" fill="#FFE27A" ' + T + '/><path d="M-4 1q2 2 4 .5" fill="none" ' + T + '/><circle cx="-6" cy="5" r="1.800" fill="#FFB3CF"/>';
  S.cloud = '<path d="M-17 7q-7 -1 -6 -7q1 -5 7 -5q2 -9 11 -8q7 0 9 6q9 -3 13 3q6 0 6 6q0 5 -6 5z" fill="#FFFFFF" ' + T + '/><path d="M-13 2q6 3 11 0" fill="none" stroke="#C9B2F2" stroke-width="1.600" stroke-linecap="round"/>';
  S.lolly = '<path d="M0 8v19" stroke="#514168" stroke-width="5" stroke-linecap="round"/><path d="M0 8v19" stroke="#FFFFFF" stroke-width="2.200" stroke-linecap="round"/><circle r="12" fill="#FF8CB8" ' + T + '/><path d="M0 0c3 -4 8 0 5.500 4.500c-3.500 5.500 -12 3 -11.500 -4.500c.5 -7 9.500 -9.500 14 -4" fill="none" stroke="#FFFFFF" stroke-width="2.800" stroke-linecap="round"/>';
  S.candy = '<path d="M-9 0l-9 -6v12zM9 0l9 -6v12z" fill="#C6A5F7" ' + T + '/><circle r="10" fill="#7FDDB3" ' + T + '/><path d="M-5 -7q5 7 0 14M2 -8.500q5 8.500 0 17" fill="none" stroke="#FFFFFF" stroke-width="2.600" stroke-linecap="round"/>';
  S.rose = function (dark, color, light) {
    return '<path d="M-1 -9C-7 -11 -12 -5 -9.500 0C-12 5 -7 11 -1 9C3 12 10 8 9.500 2.500C12.500 -2.500 9 -9 4 -8C2 -10.500 0 -10 -1 -9z" fill="' + color + '" ' + T + '/><path d="M-7 -2.500C-6.500 -8 6 -9 7 -2.500C7.300 3 2.500 6.500 -.5 6.500C-4 6.500 -7.500 2.500 -7 -2.500z" fill="' + light + '"/>' +
      '<path d="M-9 .5C-5.600 1.600 -4.800 7.200 .8 7C5.600 6.500 5.600 2.500 9.500 2.100M-6.500 -2C-5.600 -7 4.900 -7.700 6.500 -2.400C6.800 1.700 3.300 4.400 0 4.200C-2.900 3.900 -3.900 .8 -2.600 -1.300C-1 -3.600 2.600 -2.800 2.400 -.3" fill="none" stroke="' + dark + '" stroke-width="1.500" stroke-linecap="round"/>';
  };
  S.pinkRose = S.rose('#C93F7C', '#FF7FB0', '#FFB0CE');
  S.whiteRose = S.rose('#E08CB0', '#FFE3EE', '#FFF7FA');
  S.redRose = S.rose('#A92E66', '#EC5B95', '#FF8CB8');
  S.leaf = '<path d="M0 0q-9 -6 -4 -17q9 5 4 17z" fill="#8ED18F" ' + T + '/><path d="M-.5 -3l-2 -8" stroke="#4F9A5C" stroke-width="1.200" stroke-linecap="round"/>';
  S.tulip = function (color, light) {
    return '<path d="M0 7V25" stroke="#5FAE6A" stroke-width="2.400" stroke-linecap="round"/><path d="M0 24q-9 -2 -9 -13q8 3 9 13z" fill="#8ED18F" ' + T + '/><path d="M-7 -8Q-3 -4 0 -12Q3 -4 7 -8Q10 5 0 9Q-10 5 -7 -8z" fill="' + color + '" ' + T + '/><path d="M0 -10Q-5.500 1 0 7.500Q5.500 1 0 -10z" fill="' + light + '"/>';
  };
  S.daisy = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<ellipse class="adv-abs" cy="-7.500" rx="2.900" ry="4.800" fill="#FFFFFF" stroke="#514168" stroke-width="1.100" transform="rotate(' + i * 40 + ')"/>'; }).join('') + '<circle r="4.200" fill="#FFD23F" ' + T + '/>';
  S.crown = '<path d="M-25 4l-5 -27 14 10 16 -20 16 20 14 -10 -5 27q-25 7 -50 0z" fill="#FFD34F" ' + T + '/><path d="M-25 -2q25 7 50 0" fill="none" stroke="#E59C22" stroke-width="2"/><path d="M-22 -9l-1.500 -7M9 -21l-6 -8" stroke="#FFF4C8" stroke-width="2.400" stroke-linecap="round"/>' +
    S.pearl(-30, -24, 3.600, '#FFA9CB') + S.pearl(0, -34, 4.200, '#FFA9CB') + S.pearl(30, -24, 3.600, '#FFA9CB') + S.at(0, -8, .5, S.heart) + S.pearl(-14, -6, 2.400, '#FFFFFF') + S.pearl(14, -6, 2.400, '#FFFFFF');
  S.rainbow = ['#FF7FB2', '#FFB45E', '#FFE066', '#7FDDB3', '#7FC4FA', '#B794F4'].map(function (c, i) { var r = 34 - i * 4.500; return '<path d="M' + -r + ' 4a' + r + ' ' + r + ' 0 0 1 ' + r * 2 + ' 0" fill="none" stroke="' + c + '" stroke-width="5"/>'; }).join('') +
    '<path d="M-36.500 4a36.500 36.500 0 0 1 73 0M-9 4a9 9 0 0 1 18 0" fill="none" ' + T + '/>' + S.at(-25, 4, .72, S.cloud) + S.at(25, 4, .72, S.cloud);
  S.flowers = S.at(-20, -17, .95, S.tulip('#FF8CB8', '#FFC0D8'), -20) + S.at(20, -17, .95, S.tulip('#FFD23F', '#FFEDA8'), 20) + S.at(0, -25, 1.050, S.tulip('#A66BE0', '#CDB0F5')) +
    S.at(-22, 1, 1, S.leaf, -65) + S.at(22, 1, 1, S.leaf, 70) + S.at(-12, -4, 1, S.whiteRose) + S.at(12, -4, 1, S.pinkRose) + S.at(0, 4, 1.100, S.redRose) + S.at(-22, 5, .62, S.daisy) + S.at(22, 5, .62, S.daisy);
  S.swirl = function (color, dark) { // a peak of piped cream
    return '<path d="M-10 3q-3 -8 5 -9q-1 -6 5 -7q0 -4 3 -5q1.500 3 0 5q5.500 1 4 7q7 1 4 9q-10 5 -21 0z" fill="' + color + '" ' + T + '/><path d="M-5 -6q5 2.500 9.500 .5M-7 -.5q6.500 3 14 .3" fill="none" stroke="' + dark + '" stroke-width="1.500" stroke-linecap="round"/>';
  };
  S.twinkle = 'M0 -9Q1.200 -1.200 9 0Q1.200 1.200 0 9Q-1.200 1.200 -9 0Q-1.200 -1.200 0 -9z'; // a sparkle
  return S;
})();

function townCakeBit(kind) {
  var S = TOWN_SWEETS, T = TOWN_INK;
  switch (kind) {
    case 'bow': return S.at(0, -2, .62, S.pinkBow);
    case 'butterfly': return S.at(0, 0, .7, S.butterfly);
    case 'gem': return S.at(0, -1, .8, S.gem);
    case 'heart': return S.at(0, 0, .78, S.heart);
    case 'star': return S.at(0, 0, .85, S.star);
    case 'moon': return S.at(0, 0, .78, S.moon);
    case 'cloud': return S.at(0, 1.500, .7, S.cloud);
    case 'lolly': return S.at(1, -4, .6, S.lolly, 12);
    case 'candy': return S.at(0, 0, .8, S.candy, -18);
    case 'rose': return S.at(0, 0, 1, S.pinkRose);
    case 'tulip': return S.at(0, -4, .62, S.tulip('#A66BE0', '#CDB0F5'));
    case 'daisy': return S.at(0, 0, .85, S.daisy);
    case 'leaf': return S.at(-2, 8, 1, S.leaf, 28);
    default: return '<g class="adv-abs" transform="rotate(28)"><path d="M-5.500 -4h11l1 13q-6.500 2 -13 0z" fill="#E4F4FF" ' + T + '/><path d="M-4 1l2 2M1 0l3 1M-2 6l3 -1M3 7l1 -3" stroke="#FF5C9E" stroke-width="1.700" stroke-linecap="round"/><path d="M-4.500 5v2M0 2l1 1" stroke="#FFB200" stroke-width="1.700" stroke-linecap="round"/><path d="M-5.500 -4q0 -5.500 5.500 -5.500t5.500 5.500z" fill="#FF8CB8" ' + T + '/></g>'; // the sprinkle shaker
  }
}

function townCakeTop(kind, lit) { // stands on y = 0
  var S = TOWN_SWEETS, T = TOWN_INK;
  switch (kind) {
    case 'crown': return S.at(0, 1, .95, S.crown);
    case 'rainbow': return S.at(0, 1, 1, S.rainbow);
    case 'flowers': return S.at(0, 0, 1, S.flowers);
    case 'bow': return S.at(0, -12, 1.250, S.pinkBow);
    case 'candles': return [[-22, 1, '#5FAEF5'], [0, 5, '#FF6FA8'], [22, 1, '#A66BE0']].map(function (c) {
      return '<g class="adv-abs" transform="translate(' + c[0] + ' ' + c[1] + ')"><rect x="-3.600" y="-27" width="7.200" height="28" rx="2" fill="#FFFFFF" ' + T + '/><rect x="-10" y="-50" width="20" height="52" fill="#FFFFFF" opacity="0"/><path d="M-3 -18l6 -5M-3 -10l6 -5M-3 -2l6 -5" stroke="' + c[2] + '" stroke-width="2.600"/><path d="M0 -27v-4" stroke="#514168" stroke-width="1.300"/>' +
        (lit === false ? '<path d="M0 -34q-3 -4 0 -7t0 -7" fill="none" stroke="#C9BEDA" stroke-width="1.600" stroke-linecap="round"/>' : '<circle cy="-38" r="11" fill="#FFE680" opacity=".45"/><g class="cake-flame"><path d="M0 -47q7.500 9 0 16q-7.500 -7 0 -16z" fill="#FF9A3D" ' + T + '/><path d="M0 -40q3 4.500 0 8q-3 -3.500 0 -8z" fill="#FFE680"/></g>') + '</g>';
    }).join('');
    default: return '';
  }
}

// The soft light on the layers and the shapes that hold the patterns in. Kept once on the page, so every little cake can use them.
function townCakeDefs() {
  if (document.getElementById('town-cake-defs')) return;
  var svg = svgFrom('<defs>' + Object.keys(TOWN_CAKE_FLAVORS).map(function (id) {
    return '<linearGradient id="cake-side-' + id + '"><stop offset="0" stop-color="#7B4FC0" stop-opacity=".12"/><stop offset=".1" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".22" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset=".45" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#6A3FB5" stop-opacity=".27"/></linearGradient>';
  }).join('') + TOWN_CAKE_TIERS.map(function (w, i) { return '<clipPath id="cake-clip-' + i + '"><path d="' + townTierShape(w / 2) + '"/></clipPath>'; }).join('') + '</defs>');
  document.body.appendChild(svg);
  function svgFrom(inner) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    el.setAttribute('id', 'town-cake-defs');
    el.setAttribute('aria-hidden', 'true');
    el.setAttribute('width', '0');
    el.setAttribute('height', '0');
    el.style.position = 'absolute';
    el.innerHTML = inner;
    return el;
  }
}
function townTierShape(r) { var ry = r * .18, top = -TOWN_CAKE_LAYER; return 'M' + -r + ' ' + top + 'V0A' + r + ' ' + ry + ' 0 0 0 ' + r + ' 0V' + top + 'A' + r + ' ' + ry + ' 0 0 1 ' + -r + ' ' + top + 'z'; }

// One layer, standing on (0, 0). i: which layer it is (0 is the bottom)
function townCakeTier(layer, i) {
  townCakeDefs();
  var S = TOWN_SWEETS, r = TOWN_CAKE_TIERS[i] / 2, ry = r * .18, H = TOWN_CAKE_LAYER, top = -H, k, x;
  var flavor = TOWN_CAKE_FLAVORS[layer.flavor], icing = TOWN_CAKE_ICINGS[layer.icing], pattern = flavor[2];
  var T = 'stroke="#514168" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  function front(x) { return ry * Math.sqrt(Math.max(0, 1 - (x / r) * (x / r))); } // the round front edge
  function around(count, y, make) { // things standing around the front, the middle ones last
    var spots = [];
    for (var n = 0; n <= count; n++) spots.push([r * Math.cos(Math.PI * n / count), y + ry * Math.sin(Math.PI * n / count)]);
    return spots.sort(function (p, q) { return p[1] - q[1]; }).map(function (p) { return make(p[0], p[1]); }).join('');
  }
  var out = '<path d="' + townTierShape(r) + '" fill="' + flavor[1] + '"/><g clip-path="url(#cake-clip-' + i + ')">';
  if (pattern === 'quilt') {
    for (k = -9; k <= 9; k++) out += '<path d="M' + (k * 18 - 40) + ' ' + (top - 10) + 'l80 80M' + (k * 18 + 40) + ' ' + (top - 10) + 'l-80 80" stroke="#FFFFFF" stroke-width="1.500" opacity=".85"/>';
  } else if (pattern === 'stripes') {
    for (k = 0; k < 13; k++) { var a = -r * Math.cos(Math.PI * k / 13), b = -r * Math.cos(Math.PI * (k + .5) / 13); out += '<path d="M' + a + ' ' + top + 'V' + (front(a) + 1) + 'L' + b + ' ' + (front(b) + 1) + 'V' + top + 'z" fill="#FFFFFF" opacity=".6"/>'; }
  } else if (pattern === 'frills') {
    for (k = 3; k >= 0; k--) {
      var y = top + 11 + k * 12, n = Math.round(r / 6), d = 'M' + r + ' ' + (y - 20) + 'V' + y;
      for (var q = n; q > 0; q--) { var x1 = -r + 2 * r * (q - 1) / n, x0 = -r + 2 * r * q / n; d += 'Q' + (x0 + x1) / 2 + ' ' + (y + front((x0 + x1) / 2) + 9) + ' ' + x1 + ' ' + (y + front(x1)); }
      out += '<path d="' + d + 'V' + (y - 20) + 'z" fill="' + (k % 2 ? flavor[1] : '#D3F5E4') + '" stroke="#514168" stroke-width="1.100" stroke-linejoin="round"/>';
    }
  } else if (pattern === 'dots') {
    for (k = 0; k < 3; k++) for (q = 0; q < 12; q++) { x = -r * Math.cos(Math.PI * (q + (k % 2 ? .5 : 0)) / 11); out += '<ellipse cx="' + x.toFixed(1) + '" cy="' + (top + 11 + k * 15 + front(x)).toFixed(1) + '" rx="' + (3.300 * Math.max(.35, front(x) / ry)).toFixed(1) + '" ry="3.300" fill="#FFFFFF"/>'; }
  } else if (pattern === 'clouds') {
    out += [[-.62, -26, .42], [-.12, -12, .5], [.42, -25, .46], [.8, -10, .36], [-.9, -7, .34]].map(function (c) { return '<g opacity=".9">' + S.at(c[0] * r, c[1] + front(c[0] * r), c[2], '<path d="M-17 7q-7 -1 -6 -7q1 -5 7 -5q2 -9 11 -8q7 0 9 6q9 -3 13 3q6 0 6 6q0 5 -6 5z" fill="#FFFFFF"/>') + '</g>'; }).join('') +
      [[-.36, -30], [.14, -31], [.62, -6], [-.42, -5]].map(function (c) { return '<path class="adv-abs" transform="translate(' + c[0] * r + ' ' + (c[1] + front(c[0] * r)) + ') scale(.5)" d="' + S.twinkle + '" fill="#FFF0A8"/>'; }).join('');
  }
  out += '</g><path d="' + townTierShape(r) + '" fill="url(#cake-side-' + layer.flavor + ')" ' + T + '/>';
  if (pattern === 'swag') { // strings of pearls with little bows
    var count = i === 2 ? 3 : i === 1 ? 4 : 5, start = top + (icing ? 19 : 11);
    for (k = 0; k < count; k++) for (q = 0; q <= 7; q++) { x = r * (Math.cos(Math.PI * (1 - k / count)) * (1 - q / 7) + Math.cos(Math.PI * (1 - (k + 1) / count)) * q / 7); out += S.pearl(x, start + front(x) + Math.sin(Math.PI * q / 7) * 11, 2.300, '#FFD978'); }
    for (k = 1; k < count; k++) { x = r * Math.cos(Math.PI * k / count); out += S.at(x, start + front(x), .46, S.pinkBow); }
  }
  if (!icing) return out + '<ellipse cx="0" cy="' + top + '" rx="' + r + '" ry="' + ry + '" fill="' + flavor[1] + '" ' + T + '/><ellipse cx="0" cy="' + top + '" rx="' + (r - 1) + '" ry="' + (ry - 1) + '" fill="#FFFFFF" opacity=".5"/>';
  // icing that runs down in round drops
  var LONG = [9, 18, 7, 13, 21, 8, 15, 6, 12], drops = Math.round(2 * r / 17), step = 2 * r / drops, wide = step * .29, gap = step / 2 - wide;
  var line = 'M' + -r + ' ' + top, shine = '';
  for (k = 0; k < drops; k++) {
    var l = -r + k * step + gap, e = l + wide * 2, y0 = top + front((l + e) / 2), low = y0 + 5 + LONG[(k + i * 2) % LONG.length];
    line += (k ? 'Q' + (l - gap) + ' ' + (top + front(l - gap) + 3) + ' ' : 'L') + l + ' ' + (y0 + 7) + 'V' + low + 'A' + wide + ' ' + wide + ' 0 0 0 ' + e + ' ' + low + 'V' + (y0 + 7);
    if (low - y0 > 12) shine += 'M' + (l + wide * .65) + ' ' + (y0 + 6) + 'V' + (low - 1);
  }
  out += '<g class="cake-icing"><path d="' + line + 'L' + r + ' ' + top + 'A' + r + ' ' + ry + ' 0 0 0 ' + -r + ' ' + top + 'z" fill="' + icing[1] + '" ' + T + '/><path d="' + shine + '" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>' +
    '<ellipse cx="0" cy="' + (top + .5) + '" rx="' + (r - 6) + '" ry="' + (ry - 2.500) + '" fill="#FFFFFF" opacity=".28"/>';
  // pearls or piped cream all around the bottom
  var trim = icing[2];
  if (trim === 'gold' || trim === 'white') return out + around(Math.round(Math.PI * r / 9), .5, function (x, y) { return S.pearl(x, y, 4, trim === 'gold' ? '#FFD978' : '#FFFFFF'); });
  return out + around(Math.round(Math.PI * r / 16), 1.500, function (x, y) { return S.at(x, y, .66, trim === 'pink' ? S.swirl('#FFA9CB', '#D9558A') : S.swirl('#FFFFFF', '#C9B2F2')); });
}
function townCakeBitArt(b, n) {
  if (b.kind === 'dot') return '<path class="adv-abs cake-dot" transform="translate(' + b.x + ' ' + b.y + ') rotate(' + b.turn + ')" d="M-2.200 0h4.400" stroke="#514168" stroke-width="3.400" stroke-linecap="round"/><path class="adv-abs" transform="translate(' + b.x + ' ' + b.y + ') rotate(' + b.turn + ')" d="M-2.200 0h4.400" stroke="' + b.color + '" stroke-width="2.500" stroke-linecap="round"/>';
  return '<g class="adv-abs cake-bit" data-bit="' + n + '" transform="translate(' + b.x + ' ' + b.y + ') scale(1.100)"><circle r="13" fill="#FFFFFF" opacity="0"/>' + townCakeBit(b.kind) + '</g>';
}
function townCakeBitsArt(layer) { return (layer.bits || []).map(townCakeBitArt).join(''); }

// The whole cake, standing on (0, 0)
function townCakeArt(cake) {
  var n = cake.layers.length;
  function each(make) { return cake.layers.map(function (layer, i) { return '<g class="adv-abs" transform="translate(0 ' + -i * TOWN_CAKE_LAYER + ')">' + make(layer, i) + '</g>'; }).join(''); }
  if (!n) return '';
  return each(function (layer, i) { return '<g class="cake-tier" data-tier="' + i + '">' + townCakeTier(layer, i) + '</g>'; }) +
    '<g class="adv-abs" transform="translate(0 ' + -n * TOWN_CAKE_LAYER + ')"><g class="cake-top" data-top="1">' + townCakeTop(cake.top, cake.lit) + '</g></g>' +
    each(function (layer, i) { return '<g class="cake-tier" data-tier="' + i + '" data-bits="1">' + townCakeBitsArt(layer) + '</g>'; }); // the decorations are in front
}

// The cake box, standing on (0, 0): a pink box with a big window, so you can see your cake inside
function townCakeBoxSize(cake) { return { w: 216, h: cake.layers.length * TOWN_CAKE_LAYER + (cake.top ? 70 : 38) }; }
function townCakeBoxArt(cake) {
  var b = townCakeBoxSize(cake), x = b.w / 2, y = -b.h + 18, L = 'stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  return '<path fill-rule="evenodd" d="M' + -x + ' ' + y + 'H' + x + 'V18H' + -x + 'zM' + (-x + 14) + ' ' + (y + 12) + 'V' + 2 + 'q0 6 6 6H' + (x - 20) + 'q6 0 6 -6V' + (y + 12) + 'z" fill="#FF9CC2" ' + L + '/>' +
    '<path d="M' + (-x + 24) + ' ' + (y + 62) + 'l34 -40M' + (-x + 24) + ' ' + (y + 84) + 'l50 -60" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".55"/>' +
    '<path d="M' + (-x - 7) + ' ' + (y - 20) + 'H' + (x + 7) + 'V' + y + advRepeat(10, function () { return 'q' + -(b.w + 14) / 20 + ' 14 ' + -(b.w + 14) / 10 + ' 0'; }) + 'z" fill="#FFFFFF" ' + L + '/><path d="M' + (-x - 7) + ' ' + (y - 11) + 'H' + (x + 7) + '" stroke="#A66BE0" stroke-width="7"/><path d="M' + (-x - 7) + ' ' + (y - 20) + 'H' + (x + 7) + 'V' + y + 'M' + (-x - 7) + ' ' + (y - 20) + 'V' + y + '" fill="none" ' + L + '/>' +
    '<g class="adv-abs" transform="translate(0 ' + (y - 14) + ') scale(1.350)"><g class="cake-box-bow">' + TOWN_SWEETS.at(0, -9, 1.250, TOWN_SWEETS.bow('#B682F0', '#8E63D6', '#E0CCF9')) + '</g></g>';
}
function townBoxedCakeArt(cake) { // the closed box with the cake in it
  var b = townCakeBoxSize(cake);
  return '<rect x="' + -b.w / 2 + '" y="' + (-b.h + 18) + '" width="' + b.w + '" height="' + b.h + '" fill="#FFF1F7"/>' + townCakeArt(cake) + townCakeBoxArt(cake);
}
// the box your animal carries
// Every cake you made, one box on top of the other. The newest three show; with more than that, a little number says how many.
function townCarriedCakeSvg() {
  var all = townBag.cakes, y = 0, boxes = '';
  all.slice(-3).forEach(function (cake) {
    boxes += '<g class="adv-abs" transform="translate(0 ' + -y + ')">' + townBoxedCakeArt(cake) + '</g>';
    y += townCakeBoxSize(cake).h - 4;
  });
  if (all.length > 3) boxes += '<circle cx="82" cy="-14" r="34" fill="#FFE066" stroke="#514168" stroke-width="7"/><text x="82" y="1" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="42" fill="#514168">' + all.length + '</text>';
  return '<svg viewBox="-120 ' + (-y - 50) + ' 240 ' + (y + 72) + '" aria-hidden="true">' + boxes + '</svg>';
}

// The cake kitchen: striped wallpaper, a window, a shelf of jars, and the cake stand on a lace tablecloth
function townCakeSceneArt() {
  var L = ADV_LINE;
  function jar(x, color, dots) {
    return '<g transform="translate(' + x + ' 128)"><rect x="-13" y="-32" width="26" height="32" rx="6" fill="#FFFFFF" ' + L + '/><path d="M-11.500 -20h23v13q0 5.500 -5 5.500h-13q-5 0 -5 -5.500z" fill="' + color + '"/>' + (dots ? '<path d="M-6 -14h.1M1 -10h.1M7 -15h.1M-4 -6h.1M5 -5h.1" stroke="' + dots + '" stroke-width="4" stroke-linecap="round"/>' : '') + '<rect x="-15" y="-39" width="30" height="9" rx="3.500" fill="#FF9CC2" ' + L + '/></g>';
  }
  var pearls = advRepeat(27, function (i) {
    var a = Math.PI * (0.02 + 0.96 * i / 26);
    return '<circle cx="' + (320 - 142 * Math.cos(a)).toFixed(1) + '" cy="' + (300 + 25 * Math.sin(a)).toFixed(1) + '" r="5" fill="#FFFFFF" stroke="#514168" stroke-width="1.500"/>';
  });
  return '<rect width="640" height="390" fill="#FFF0DC"/>' + advRepeat(10, function (i) { return '<rect x="' + (i * 64) + '" width="32" height="390" fill="#FFDCE9"/>'; }) +
    townLights(-4, 4, 214, 4, 18, 14, TOWN_LIGHT_LOOKS.bakery) + townLights(214, 4, 428, 4, 18, 14, TOWN_LIGHT_LOOKS.bakery) + townLights(428, 4, 644, 4, 18, 14, TOWN_LIGHT_LOOKS.bakery) +
    // an arched window with pink curtains
    '<clipPath id="cake-window"><path d="M52 172V104a48 48 0 0 1 96 0v68z"/></clipPath><g clip-path="url(#cake-window)"><rect x="50" y="50" width="100" height="126" fill="#A9DDFF"/><circle cx="126" cy="84" r="10" fill="#FFE066"/><path d="M62 104q0 -9 10 -9q4 -8 13 -5q8 -2 10 6q8 1 8 8z" fill="#FFFFFF"/><path d="M50 152q26 -20 52 -4t50 -6v36H50z" fill="#8FD37C"/></g>' +
    '<path d="M100 56v116M52 118h96" stroke="#FFFFFF" stroke-width="5"/><path d="M52 172V104a48 48 0 0 1 96 0v68z" fill="none" ' + L + '/>' +
    '<path d="M44 60q30 -14 50 -8q-6 46 -44 66q-10 -30 -6 -58zM156 60q-30 -14 -50 -8q6 46 44 66q10 -30 6 -58z" fill="#FF9CC2" ' + L + '/><path d="M58 60q0 24 -4 44M72 57q-2 22 -12 36M142 60q0 24 4 44M128 57q2 22 12 36" fill="none" stroke="#E46B9C" stroke-width="1.600" stroke-linecap="round"/><path d="M38 54h124" stroke="#514168" stroke-width="7" stroke-linecap="round"/><path d="M38 54h124" stroke="#FFD28F" stroke-width="3" stroke-linecap="round"/><rect x="42" y="170" width="116" height="9" rx="3" fill="#FFFFFF" ' + L + '/>' +
    // a shelf of sweet things
    '<path d="M500 134v16M600 134v16" stroke="#514168" stroke-width="4" stroke-linecap="round"/><rect x="478" y="127" width="144" height="9" rx="3" fill="#C98B5A" ' + L + '/>' + jar(500, '#FFD6E6', '#FF5C9E') + jar(536, '#C6A5F7', '#8E63D6') + jar(572, '#E3F1FF', '#5FAEF5') +
    '<g transform="translate(604 118) scale(1.100)">' + townCakeBit('rose') + '</g>' +
    // the table with a lace cloth
    '<rect x="-6" y="304" width="652" height="94" fill="#C9ABF0" ' + L + '/><path d="M-6 304h652v20' + advRepeat(17, function () { return 'q-19.200 22 -38.400 0'; }) + 'z" fill="#FFFFFF" ' + L + '/>' + advRepeat(17, function (i) { return '<circle cx="' + (i * 38.4 + 13.2) + '" cy="325" r="2.600" fill="#D9C2F7"/>'; }) +
    // sparkles in the air around the cake
    [[196, 96, 1, '#FFD23F'], [232, 150, .7, '#FFFFFF'], [186, 214, .8, '#FFFFFF'], [438, 100, .8, '#FFFFFF'], [468, 170, .6, '#FFD23F'], [414, 146, 1.100, '#FFD23F'], [452, 226, .9, '#FFFFFF'], [222, 262, .6, '#FFD23F'], [286, 82, .6, '#FFFFFF']].map(function (p, i) { return '<path class="adv-abs cake-twinkle" style="animation-delay: -' + i * .37 + 's" transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')" d="' + TOWN_SWEETS.twinkle + '" fill="' + p[3] + '"/>'; }).join('') +
    // the stand
    '<ellipse cx="320" cy="360" rx="78" ry="12" fill="#514168" opacity=".16"/><path d="M302 316h36q0 20 26 38q-44 11 -88 0q26 -18 26 -38z" fill="#FF8CB8" ' + L + '/><path d="M310 326q0 16 -14 28" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".5"/>' +
    '<ellipse cx="320" cy="302" rx="144" ry="27" fill="#FF8CB8" ' + L + '/>' + pearls + '<ellipse cx="320" cy="296" rx="140" ry="25" fill="#FFFFFF" ' + L + '/><ellipse cx="320" cy="296" rx="128" ry="21" fill="#FFE8F1"/>' +
    // the price card
    '<g class="cake-price"><path d="M512 338l8 -46h82l8 46z" fill="#514168" opacity=".12" transform="translate(5 5)"/><rect x="516" y="272" width="88" height="62" rx="9" fill="#FFFFFF" ' + L + '/><rect x="522" y="278" width="76" height="50" rx="6" fill="none" stroke="#FF9CC2" stroke-width="2" stroke-dasharray="4 4"/><circle cx="543" cy="303" r="14" fill="#FFD23F" ' + L + '/><circle cx="543" cy="303" r="9" fill="none" stroke="#F2A93B" stroke-width="2"/><text class="cake-price-text" x="579" y="313" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="28" fill="#514168">0</text></g>' +
    '<g class="adv-abs" transform="translate(320 292) scale(1.220)"><g class="cake-all"><g class="cake-art"></g><g class="cake-pour"></g><g class="cake-box-in"></g></g></g>';
}

function townCakeJug(color) { // a jug of icing, pouring to the left when it is tipped
  return '<path d="M15 -9q15 -2 13 11q-2 11 -14 9" fill="none" stroke="#514168" stroke-width="7.500" stroke-linecap="round"/><path d="M15 -9q15 -2 13 11q-2 11 -14 9" fill="none" stroke="#FFFFFF" stroke-width="3.500" stroke-linecap="round"/>' +
    '<path d="M-24 -20q6 4 9 9q-6 12 -3 27q17 6 34 0q4 -20 0 -36z" fill="#FFFFFF" ' + ADV_LINE + '/><path d="M-19 -15q3 2.500 4 5q-2 4 -2.800 8q16 -5 33.700 0q-.4 -8 -1.400 -13z" fill="' + color + '"/><path d="M-17.800 -2v7a3 3 0 0 0 6 0v-6.500q4 -1.200 7 -1.500v12a3.300 3.300 0 0 0 6.600 0v-11.800q3 .2 6 .8v5.500a3 3 0 0 0 6 0v-4z" fill="' + color + '" stroke="#514168" stroke-width="1.200"/>';
}

// The puffy baker's hat your animal wears in the cake kitchen
var TOWN_CHEF_HAT = '<svg class="cake-hat" viewBox="0 0 80 62" aria-hidden="true">' +
  '<path d="M19 46V36C5 35 1 18 14 13C18 11 22 12 24 14C26 0 54 0 56 14C58 12 62 11 66 13C79 18 75 35 61 36V46z" fill="#FFFFFF" stroke="#514168" stroke-width="2.600" stroke-linejoin="round"/>' +
  '<path d="M24 14q0 4 2.500 7M56 14q0 4 -2.500 7M30 42V31M40 43V29M50 42V31" fill="none" stroke="#514168" stroke-width="1.900" stroke-linecap="round" opacity=".45"/>' +
  '<path d="M18 43Q40 48 62 43V55Q40 61 18 55z" fill="#FF8CB8" stroke="#514168" stroke-width="2.600" stroke-linejoin="round"/>' +
  '<path d="M40 57c-7 -4.600 -6.500 -9.500 -3 -9.500q2.200 0 3 2.200q.8 -2.200 3 -2.200c3.500 0 4 4.900 -3 9.500z" fill="#FFFFFF" stroke="#514168" stroke-width="1.300" stroke-linejoin="round"/></svg>';

// The little pictures on the buttons under the cake
var TOWN_CAKE_ICONS = (function () {
  var T = 'stroke="#514168" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  function icon(art) { return '<svg viewBox="0 0 48 44" aria-hidden="true">' + art + '</svg>'; }
  function shine(d) { return '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".8"/>'; }
  return {
    // three sponges stacked up
    layers: icon('<path d="M5 29v7q0 5 19 5t19 -5v-7z" fill="#B28CF0" ' + T + '/><ellipse cx="24" cy="29" rx="19" ry="5" fill="#D6C2F8" ' + T + '/><path d="M10 17v8q0 4.500 14 4.500t14 -4.500v-8z" fill="#FF8CB8" ' + T + '/><ellipse cx="24" cy="17" rx="14" ry="4" fill="#FFB3D1" ' + T + '/><path d="M15 7v7q0 3.500 9 3.500t9 -3.500v-7z" fill="#FFD978" ' + T + '/><ellipse cx="24" cy="7" rx="9" ry="3.200" fill="#FFECB8" ' + T + '/>' + shine('M9 33v3M14 22v3M18.500 11v2.500')),
    // a piping bag squeezing out a swirl of cream
    icing: icon('<path d="M7 41q-3 -6 4 -7.500q-2 -5 4 -6q0 -3.500 3.500 -5q2.500 2.500 1.500 5q6 1 4 6q7 1.500 4 7.500z" fill="#FFF7E6" ' + T + '/><path d="M12.500 33.800q5 2 9.500 -.2M9 38.500q9 2.500 17 0" fill="none" stroke="#D9BFA6" stroke-width="1.600" stroke-linecap="round"/><path d="M19 20l5.500 4.500 3 -4.500 -4.500 -4z" fill="#CFC6E0" ' + T + '/><path d="M22 16.500q3 -11 14 -14l9 8.500q-3 9 -17 9.500z" fill="#B68AF2" ' + T + '/><path d="M36 2.500q1 -1.500 3 -1l7 7q.2 2 -1 2.500z" fill="#FF8CB8" ' + T + '/><path d="M28 19q8 -3 11.500 -13" fill="none" stroke="#7B4FD6" stroke-width="1.600" stroke-linecap="round" opacity=".6"/>' + shine('M26 14q2.500 -5 7 -7.500')),
    // a rose, a butterfly and a star
    bit: icon(TOWN_SWEETS.at(35, 12, .8, TOWN_SWEETS.star, 10) + TOWN_SWEETS.at(33, 32, .82, TOWN_SWEETS.butterfly, 8) + TOWN_SWEETS.at(9, 34, 1, TOWN_SWEETS.leaf, -50) + TOWN_SWEETS.at(14, 21, 1.250, TOWN_SWEETS.pinkRose)),
    // a golden crown
    top: icon(TOWN_SWEETS.at(24, 35, .64, TOWN_SWEETS.crown)),
    // a cake box tied with a bow
    box: icon('<path d="M7 20h34v18q0 3 -3 3H10q-3 0 -3 -3z" fill="#FF8CB8" ' + T + '/><path d="M20.500 20h7v21h-7z" fill="#FFFFFF" ' + T + '/><rect x="4" y="14" width="40" height="8" rx="2.500" fill="#FFB3D1" ' + T + '/><path d="M20.500 14h7v8h-7z" fill="#FFFFFF" ' + T + '/><path d="M24 13C19 3 9 2 9.500 8C10 14 19 14 24 13zM24 13C29 3 39 2 38.500 8C38 14 29 14 24 13z" fill="#B68AF2" ' + T + '/><circle cx="24" cy="12.500" r="3.300" fill="#D3B4F5" ' + T + '/>' + shine('M11.500 26v8'))
  };
})();

// Opens the cake kitchen in place of the bakery picture. done(cake) runs with the finished cake, or done(null) if it is closed.
function openTownCakeMaker(panel, avatar, done) {
  var cake = townNewCake(), step = 'layers', past = [], locked = false, drag = null, dragged = false, SCALE = 1.22;
  function pic(art, x, y, w, h) { return '<svg viewBox="' + x + ' ' + y + ' ' + w + ' ' + h + '" aria-hidden="true">' + art + '</svg>'; }
  var STEPS = {
    layers: { word: 'Layers', tip: 'Stack your layers!', list: TOWN_CAKE_FLAVORS, look: function (id) { return pic(townCakeTier({ flavor: id }, 1), -70, -64, 140, 82); } },
    icing: { word: 'Icing', tip: 'Pour the icing!', list: TOWN_CAKE_ICINGS, look: function (id) { return pic(townCakeJug(TOWN_CAKE_ICINGS[id][1]), -35, -26, 74, 48); } },
    bit: { word: 'Decorate', tip: 'Drag them onto your cake!', list: TOWN_CAKE_BITS, look: function (id) { return pic(townCakeBit(id), -19, -12, 38, 24); } },
    top: { word: 'Top', tip: 'What goes on top?', list: TOWN_CAKE_TOPS, look: function (id) { return pic(townCakeTop(id), -42, { bow: -36, crown: -44, rainbow: -44, flowers: -41, candles: -50 }[id], 84, 58); } }
  };
  var box = document.createElement('div');
  box.className = 'cake-maker';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', 'Make your cake');
  box.innerHTML =
    '<div class="cake-card"><div class="cake-scene"><svg class="cake-big adv-art" viewBox="0 0 640 390" role="img" aria-label="Your cake">' + townCakeSceneArt() + '</svg>' +
    '<div class="cake-helper">' + avatarImage(avatar, '') + '' + TOWN_CHEF_HAT + '</div>' +
    '<p class="cake-tip" aria-live="polite"></p>' +
    '<button type="button" class="cake-round cake-close" data-cake-do="close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<button type="button" class="cake-round cake-undo" data-cake-do="undo" aria-label="Undo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5L4 9l4 4M4 9h9a6 6 0 0 1 0 11H9"/></svg></button></div>' +
    '<div class="cake-tray"></div></div>' +
    '<div class="cake-steps">' + Object.keys(STEPS).map(function (id) { return '<button type="button" class="cake-step" data-cake-step="' + id + '">' + TOWN_CAKE_ICONS[id] + '<span>' + STEPS[id].word + '</span></button>'; }).join('') +
    '<button type="button" class="cake-done" data-cake-do="take">' + TOWN_CAKE_ICONS.box + '<span>Box it!</span></button></div>';
  function find(q) { return box.querySelector(q); }
  var svg = find('.cake-big'), art = find('.cake-art'), helper = find('.cake-helper'), tray = find('.cake-tray');

  function later(ms, fn) { setTimeout(function () { if (document.body.contains(box)) fn(); }, ms); }
  function tip(text) { find('.cake-tip').textContent = text; }
  function again(el, name) { if (!el) return; el.classList.remove(name); void el.getBoundingClientRect(); el.classList.add(name); }
  function draw() {
    var n = cake.layers.length, r = TOWN_CAKE_TIERS[n] / 2;
    art.innerHTML = townCakeArt(cake) + (step === 'layers' && n < 3 && !locked ? // where the next layer goes
      '<g class="adv-abs" transform="translate(0 ' + -n * TOWN_CAKE_LAYER + ')"><path class="cake-next" d="M' + -r + ' ' + -TOWN_CAKE_LAYER + 'V0A' + r + ' ' + r * .2 + ' 0 0 0 ' + r + ' 0V' + -TOWN_CAKE_LAYER + 'A' + r + ' ' + r * .2 + ' 0 0 0 ' + -r + ' ' + -TOWN_CAKE_LAYER + 'A' + r + ' ' + r * .2 + ' 0 0 1 ' + r + ' ' + -TOWN_CAKE_LAYER + '"/></g>' : '');
    find('.cake-price-text').textContent = townCakePrice(cake);
    find('.cake-undo').hidden = !past.length;
    find('.cake-done').disabled = !n;
    svg.setAttribute('data-step', step);
    Array.prototype.forEach.call(box.querySelectorAll('[data-cake-step]'), function (b) {
      var on = b.getAttribute('data-cake-step') === step;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.disabled = !n && b.getAttribute('data-cake-step') !== 'layers';
    });
  }
  function openStep(id) {
    step = id;
    tray.innerHTML = Object.keys(STEPS[id].list).map(function (key) {
      var label = [].concat(STEPS[id].list[key])[0];
      return '<button type="button" class="cake-choice" data-value="' + key + '" aria-label="' + label + '" title="' + label + '">' + STEPS[id].look(key) + '</button>';
    }).join('');
    tray.className = 'cake-tray is-' + id;
    tip(STEPS[id].tip);
    draw();
  }
  function remember() { past.push(JSON.stringify(cake)); if (past.length > 60) past.shift(); }
  function cheer(sound) { playHootSound(sound); again(helper, 'is-new'); }
  function tierEl(i) { return art.querySelector('[data-tier="' + i + '"]'); }
  function bitsEl(i) { return art.querySelector('[data-bits][data-tier="' + i + '"]'); }
  function bounce(i) { again(tierEl(i), 'is-bouncing'); again(bitsEl(i), 'is-bouncing'); }
  function count(kind) { return cake.layers.reduce(function (sum, l) { return sum + l.bits.filter(function (b) { return (b.kind === 'dot') === (kind === 'sprinkles'); }).length; }, 0); }
  // where a point on the screen is on the cake: { tier, x, y }, or null when it is not on the cake
  function onCake(px, py) {
    var b = svg.getBoundingClientRect(), x = ((px - b.left) / b.width * 640 - 320) / SCALE, y = ((py - b.top) / b.height * 390 - 292) / SCALE;
    var n = cake.layers.length, tier = Math.max(0, Math.min(n - 1, Math.floor(-(y - 8) / TOWN_CAKE_LAYER)));
    if (!n || Math.abs(x) > TOWN_CAKE_TIERS[tier] / 2 + 10 || y > 26 || y < -n * TOWN_CAKE_LAYER - 34) return null;
    return keepOn(tier, x, y + tier * TOWN_CAKE_LAYER);
  }
  function keepOn(tier, x, y) { // never hanging off the edge
    var side = TOWN_CAKE_TIERS[tier] / 2 - 9, last = tier === cake.layers.length - 1;
    return { tier: tier, x: Math.round(Math.max(-side, Math.min(side, x)) * 10) / 10, y: Math.round(Math.max(-TOWN_CAKE_LAYER - (last ? 8 : -9), Math.min(12, y)) * 10) / 10 };
  }

  // --- layers ---
  function addLayer(flavor, tier) {
    var n = cake.layers.length;
    if (tier === undefined && n >= 3) { cheer('wobble'); again(art, 'is-wobbling'); tip('That is as tall as it goes!'); return; }
    remember();
    if (tier !== undefined && tier < n) cake.layers[tier].flavor = flavor; // dropped on a layer: change that one
    else { tier = n; cake.layers.push({ flavor: flavor, icing: '', bits: [] }); }
    cheer(tier === n ? 'stack' : 'hop');
    draw();
    if (tier === n) again(tierEl(tier), 'is-falling'); else bounce(tier);
  }
  function takeLayer(tier) {
    remember();
    cake.layers.splice(tier, 1);
    cake.layers.forEach(function (l, i) { l.bits.forEach(function (b) { var s = keepOn(i, b.x, b.y); b.x = s.x; b.y = s.y; }); });
    if (!cake.layers.length) cake.top = '';
    cheer('slide');
    draw();
  }
  // --- icing: the jug tips, and the icing runs down the cake ---
  function pour(icing, only) {
    if (locked) return;
    remember();
    var tiers = only === undefined ? cake.layers.map(function (l, i) { return i; }).reverse() : [only];
    var y = -(tiers[0] + 1) * TOWN_CAKE_LAYER, color = TOWN_CAKE_ICINGS[icing][1], holder = find('.cake-pour');
    locked = true;
    holder.innerHTML = '<g class="adv-abs" transform="translate(34 ' + (y - 46) + ')"><path class="cake-stream" d="M-34 -4q-3 20 -1 50" fill="none" stroke="#514168" stroke-width="9" stroke-linecap="round"/><path class="cake-stream" d="M-34 -4q-3 20 -1 50" fill="none" stroke="' + color + '" stroke-width="5.500" stroke-linecap="round"/><g class="cake-jug">' + townCakeJug(color) + '</g></g>';
    cheer('slide');
    tiers.forEach(function (t, k) { later(420 + k * 230, function () { cake.layers[t].icing = icing; draw(); again(tierEl(t).querySelector('.cake-icing'), 'is-pouring'); playHootSound('hop'); }); });
    later(900 + tiers.length * 230, function () { holder.innerHTML = ''; locked = false; cheer('sparkle'); });
  }
  // --- decorations ---
  function freeSpot() { // a spot away from the decorations already there
    var best = null, bestGap = -1;
    for (var i = 0; i < 24; i++) {
      var t = Math.floor(Math.random() * cake.layers.length), s = keepOn(t, (Math.random() - .5) * TOWN_CAKE_TIERS[t], -10 - Math.random() * 14);
      var gap = cake.layers[t].bits.reduce(function (m, b) { return b.kind === 'dot' ? m : Math.min(m, Math.abs(b.x - s.x) + Math.abs(b.y - s.y)); }, 999);
      if (gap > bestGap) { best = s; bestGap = gap; }
    }
    return best;
  }
  function addBit(kind, spot) {
    if (count(kind) >= TOWN_CAKE_MAX_BITS) { cheer('wobble'); return; }
    remember();
    cake.layers[spot.tier].bits.push({ kind: kind, x: spot.x, y: spot.y });
    cheer('sparkle');
    draw();
    var all = bitsEl(spot.tier).querySelectorAll('.cake-bit');
    again(all[all.length - 1], 'is-landing');
  }
  function shake(spot, many) { // a few sprinkles fall here
    for (var i = 0; i < many && count('sprinkles') < TOWN_CAKE_MAX_SPRINKLES; i++) {
      var s = keepOn(spot.tier, spot.x + (Math.random() - .5) * 26, spot.y + (Math.random() - .5) * 16);
      var b = { kind: 'dot', x: s.x, y: s.y, turn: Math.round(Math.random() * 180), color: TOWN_SPRINKLES[Math.floor(Math.random() * TOWN_SPRINKLES.length)] };
      cake.layers[s.tier].bits.unshift(b);
    }
    draw();
  }
  function useIt(value) { // a tap on something on the table
    if (step === 'layers') addLayer(value);
    else if (step === 'icing') pour(value);
    else if (step === 'top') setTop(value);
    else if (value === 'sprinkles') { remember(); for (var i = 0; i < 6; i++) shake(freeSpot(), 3); cheer('rustle-1'); }
    else addBit(value, freeSpot());
  }
  function setTop(value) {
    remember();
    cake.top = cake.top === value ? '' : value; // tap it again to take it off
    cake.lit = true;
    cheer('hop');
    tip(value === 'candles' && cake.top ? 'Tap the candles to blow them out!' : STEPS.top.tip);
    draw();
    again(art.querySelector('.cake-top'), 'is-falling');
  }

  // --- dragging: things from the table onto the cake, and decorations already on the cake ---
  function ghostAt(event) {
    var b = box.getBoundingClientRect();
    drag.ghost.style.left = (event.clientX - b.left) + 'px';
    drag.ghost.style.top = (event.clientY - b.top) + 'px';
  }
  box.onpointerdown = function (event) {
    dragged = false;
    if (locked || event.button) return;
    var choice = event.target.closest('.cake-choice'), bit = step === 'bit' && event.target.closest('.cake-bit');
    if (!choice && !bit) return;
    var tier = bit && Number(bit.closest('[data-tier]').getAttribute('data-tier')), index = bit && Number(bit.getAttribute('data-bit'));
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, value: choice ? choice.getAttribute('data-value') : cake.layers[tier].bits[index].kind, tier: tier, index: index, bit: bit, choice: choice };
    if (event.pointerType !== 'mouse') event.target.releasePointerCapture && event.target.hasPointerCapture && event.target.hasPointerCapture(event.pointerId) && event.target.releasePointerCapture(event.pointerId);
  };
  function onMove(event) {
    if (!document.body.contains(box)) { stopDrag(); return; }
    if (!drag || event.pointerId !== drag.id) return;
    if (!drag.ghost) {
      if (Math.abs(event.clientX - drag.x) + Math.abs(event.clientY - drag.y) < 7) return;
      dragged = true;
      drag.ghost = document.createElement('div');
      drag.ghost.className = 'cake-ghost is-' + step;
      drag.ghost.innerHTML = STEPS[step].look(drag.value);
      box.appendChild(drag.ghost);
      if (drag.choice) { drag.choice.classList.add('is-away'); if (drag.value === 'sprinkles') remember(); }
      else { remember(); cake.layers[drag.tier].bits.splice(drag.index, 1); draw(); } // it comes off the cake
      playHootSound('tap');
    }
    ghostAt(event);
    if (drag.value === 'sprinkles') { // shake, shake, shake
      var spot = onCake(event.clientX, event.clientY + 18);
      if (spot && (!drag.last || Math.abs(drag.last[0] - event.clientX) + Math.abs(drag.last[1] - event.clientY) > 14)) {
        drag.last = [event.clientX, event.clientY];
        shake(spot, 3);
        playHootSound('rustle-' + (1 + Math.floor(Math.random() * 4)));
      }
    }
  }
  function onUp(event) {
    if (!drag || event.pointerId !== drag.id) return;
    var d = drag;
    drag = null;
    if (d.choice) d.choice.classList.remove('is-away');
    if (!d.ghost) return;
    d.ghost.remove();
    if (event.type === 'pointercancel') { draw(); return; }
    var spot = onCake(event.clientX, event.clientY);
    var r = svg.getBoundingClientRect(), overScene = event.clientX > r.left && event.clientX < r.right && event.clientY > r.top && event.clientY < r.bottom;
    if (d.value === 'sprinkles') return;
    if (step === 'bit') {
      if (!spot) { playHootSound('slide'); draw(); return; } // dropped off the cake: gone
      if (!d.choice) past.pop(); // (moving it is one change, not two)
      if (!d.choice) { var now = JSON.stringify(cake); addBit(d.value, spot); past.pop(); past.push(now); } else addBit(d.value, spot);
    }
    else if (step === 'layers' && overScene) addLayer(d.value, cake.layers.length >= 3 && spot ? spot.tier : undefined);
    else if (step === 'icing' && spot) pour(d.value, spot.tier); // just the layer you pour it on
    else if (step === 'top' && overScene && cake.top !== d.value) setTop(d.value);
  }
  function stopDrag() {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
  }
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  function close(result) {
    stopDrag();
    box.remove();
    panel.classList.remove('is-caking');
    done(result);
  }
  function boxIt() { // the box comes down over the cake, and the ribbon is tied
    locked = true;
    step = 'boxed';
    draw();
    box.classList.add('is-boxing');
    find('.cake-box-in').innerHTML = '<g class="cake-box">' + townCakeBoxArt(cake) + '</g>';
    playHootSound('slide');
    later(620, function () { cheer('land'); });
    later(950, function () { playHootSound('sparkle'); });
    later(2000, function () { close(cake); });
  }
  box.onclick = function (event) {
    if (dragged) { dragged = false; return; }
    var act = (event.target.closest('[data-cake-do]') || box).getAttribute('data-cake-do');
    if (act === 'close') { if (step !== 'boxed') close(null); return; }
    if (locked) return;
    var choice = event.target.closest('.cake-choice'), go = event.target.closest('[data-cake-step]');
    if (choice) useIt(choice.getAttribute('data-value'));
    else if (go) { playHootSound('tap'); openStep(go.getAttribute('data-cake-step')); }
    else if (act === 'undo' && past.length) { cake = JSON.parse(past.pop()); cheer('tap'); if (!cake.layers.length && step !== 'layers') openStep('layers'); else draw(); }
    else if (act === 'take' && cake.layers.length) boxIt();
    else if (event.target.closest('.cake-top') && cake.top === 'candles') { cake.lit = !cake.lit; playHootSound(cake.lit ? 'sparkle' : 'slide'); draw(); }
    else if (event.target.closest('.cake-tier')) { // tap a layer: take it off, or make it wiggle
      var tier = Number(event.target.closest('.cake-tier').getAttribute('data-tier'));
      if (step === 'layers') takeLayer(tier);
      else { playHootSound('squeak'); bounce(tier); }
    }
  };
  panel.classList.add('is-caking'); // the bakery picture waits behind it
  panel.appendChild(box);
  openStep('layers');
  box.scrollIntoView({ block: 'nearest' });
}

function drawTownBakeryArt() {
  var L = ADV_LINE;
  var top = [['cupcake', 214], ['donut', 256], ['croissant', 300], ['cookie', 420], ['cake', 462], ['muffin', 500]];
  var low = [['bread', 232], ['pie', 290], ['cupcake', 410], ['cookie', 480]];
  return '<rect width="640" height="228" fill="#FFF1DC"/>' +
    advRepeat(16, function (i) { return '<rect x="' + (i * 40) + '" y="0" width="20" height="228" fill="#FFE0EC"/>'; }) +
    advRepeat(32, function (i) { return '<rect x="' + (i * 20) + '" y="228" width="20" height="32" fill="' + (i % 2 ? '#FFFFFF' : '#FFC2DA') + '"/>'; }) +
    '<path d="M0 228h640" stroke="#514168" stroke-width="2.2"/>' +
    townLights(0, 4, 320, 4, 18, 16, TOWN_LIGHT_LOOKS.bakery) + townLights(320, 4, 640, 4, 18, 16, TOWN_LIGHT_LOOKS.bakery) +
    townBunting(70, 24, 190, 24, 6, 10) +
    // the door back outside
    '<g class="adv-tap town-door" data-door="exit"><rect x="16" y="120" width="44" height="108" rx="4" fill="#BFE7FF" ' + L + '/>' +
    '<g class="town-door-leaf"><rect x="16" y="120" width="44" height="108" rx="4" fill="#C98B5A" ' + L + '/><rect x="24" y="130" width="28" height="36" rx="3" fill="#E6F6FF" stroke="#514168" stroke-width="1.4"/><circle cx="52" cy="180" r="2.4" fill="#FFE066"/></g></g>' +
    '<rect x="20" y="104" width="36" height="12" rx="3" fill="#6CC46A" ' + L + '/><text x="38" y="113" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="8" fill="#FFFFFF">OUT</text>' +
    // shelves of bread on the wall
    '<path d="M84 82h86M84 118h86" stroke="#9C6B4B" stroke-width="4" stroke-linecap="round"/>' +
    [96, 120, 144].map(function (x) { return '<g transform="translate(' + x + ' 82)">' + townTreatArt('bread') + '</g>'; }).join('') +
    '<path d="M92 116l30 -12M118 116l30 -12M144 116l22 -9" stroke="#514168" stroke-width="7" stroke-linecap="round"/><path d="M92 116l30 -12M118 116l30 -12M144 116l22 -9" stroke="#E8A05A" stroke-width="4.4" stroke-linecap="round"/>' +
    // the menu board: "Today's Cookies" in a pretty curly font, with chalk cookies and swirls
    '<rect x="190" y="30" width="116" height="74" rx="6" fill="#3E3352" stroke="#C98B5A" stroke-width="4.5"/>' +
    '<text x="248" y="52" text-anchor="middle" font-family="Pacifico, Fredoka, cursive" font-size="14">' +
    '<tspan fill="#FF8CB8">T</tspan>'+'<tspan fill="#FFE066">o</tspan>'+'<tspan fill="#8FE3C0">d</tspan>'+'<tspan fill="#9FD0FF">a</tspan>'+'<tspan fill="#D9B8FF">y</tspan>'+'<tspan fill="#FFB36B">&#39;</tspan>'+'<tspan fill="#FF8CB8">s</tspan>' + '</text>' +
    '<text x="248" y="72" text-anchor="middle" font-family="Pacifico, Fredoka, cursive" font-size="13" fill="#FFF3A0">Cookies</text>' +
    '<path d="M200 40q6-6 12 0M284 40q6-6 12 0M202 96q8 4 16 0M278 96q8 4 16 0" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity=".6" stroke-linecap="round"/>' +
    [[220, 89, '#E8B46A'], [248, 91, '#C98B5A'], [276, 89, '#E8B46A']].map(function (c) {
      return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="6.5" fill="' + c[2] + '" stroke="#FFFFFF" stroke-width="1.2"/>' +
        '<circle cx="' + (c[0] - 2) + '" cy="' + (c[1] - 2) + '" r="1.2" fill="#5B3A2A"/><circle cx="' + (c[0] + 2.4) + '" cy="' + (c[1] + 1) + '" r="1.2" fill="#5B3A2A"/><circle cx="' + (c[0] - 1) + '" cy="' + (c[1] + 2.6) + '" r="1" fill="#5B3A2A"/>';
    }).join('') +
    '<path d="M296 58l1.4 3 3 .4-2.2 2 .6 3-2.8-1.5-2.8 1.5.6-3-2.2-2 3-.4z" fill="#FFE066"/><path d="M200 60l1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2-1.5-1.4 2-.3z" fill="#FFC2DA"/>' +
    // hanging lamps (tap: on and off)
    townLamp('hanging', 340, 0, true) + townLamp('hanging', 430, 0, true) +
    // the baker behind the counter
    '<g class="town-baker-walk">' + townPerson(372, 196, 2.1, { skin: '#A86B45', shirt: '#FFFFFF', chef: true, apron: true, cls: 'town-baker' }) + '</g>' +
    // the big cake on the counter
    townTap('bigcake', '', 236, 150,
      '<rect x="-27" y="-44" width="54" height="44" fill="#FFFFFF" opacity="0"/>' + // easy to tap, even on a phone
      '<rect x="-20" y="-10" width="40" height="10" rx="2" fill="#FFB7C9" ' + L + '/><rect x="-15" y="-20" width="30" height="10" rx="2" fill="#FFF6E8" ' + L + '/><rect x="-10" y="-30" width="20" height="10" rx="2" fill="#FFB7C9" ' + L + '/>' +
      '<circle cx="0" cy="-33" r="3" fill="#FF6B6B" ' + L + '/><path d="M-20 -4h40M-15 -14h30" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="3 3"/>') +
    // the glass counter full of treats
    '<rect x="180" y="196" width="340" height="32" fill="#FF9FB8" ' + L + '/>' +
    advRepeat(17, function (i) { return '<circle cx="' + (190 + i * 20) + '" cy="212" r="3" fill="#FFFFFF" opacity=".7"/>'; }) +
    '<rect x="180" y="150" width="340" height="46" fill="#E6F6FF" ' + L + '/>' +
    '<path d="M180 174h340" stroke="#514168" stroke-width="1.6"/><path d="M196 158l20 -6M380 158l20 -6" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
    top.map(function (t) { return townTap('treat', ' data-treat="' + t[0] + '"', t[1], 173, townTreatArt(t[0])) + townCoin(t[1] + 15, 167, TOWN_TREAT_PRICE[t[0]]); }).join('') +
    low.map(function (t) { return townTap('treat', ' data-treat="' + t[0] + '"', t[1], 195, townTreatArt(t[0])) + townCoin(t[1] + 16, 189, TOWN_TREAT_PRICE[t[0]]); }).join('') +
    // the cash register: the baker rings up every treat here
    '<g class="town-register">' +
    '<g class="town-cash-drawer"><rect x="474" y="140" width="40" height="9" rx="2" fill="#FFE066" stroke="#514168" stroke-width="1.3"/><circle cx="494" cy="144.5" r="1.4" fill="#514168"/></g>' +
    '<path d="M472 150l4 -22h36l4 22z" fill="#FF8CB8" ' + L + '/>' +
    '<rect x="480" y="112" width="28" height="13" rx="2.5" fill="#514168" stroke="#514168" stroke-width="1.2"/><rect x="482" y="114" width="24" height="9" rx="1.5" fill="#B6F0C8"/>' +
    '<text class="town-bake-till-text" x="494" y="121.5" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="7.5" fill="#2E6B47">0</text>' +
    '<path d="M494 125v3" stroke="#514168" stroke-width="2"/>' +
    advRepeat(3, function (r) { return advRepeat(4, function (c) { return '<rect x="' + (480 + c * 7.5) + '" y="' + (131 + r * 5.5) + '" width="5" height="3.6" rx="1" fill="#FFFFFF" stroke="#514168" stroke-width=".7"/>'; }); }) +
    '</g>' +
    townSumBoard(404, 86, 130, 'town-bake-sum') +
    '<g class="town-bake-moving"></g>' +
    // the oven
    townTap('oven', '', 548, 120,
      '<rect x="0" y="0" width="76" height="108" rx="6" fill="#C7C1DA" ' + L + '/><rect x="10" y="30" width="56" height="36" rx="4" fill="#5B3A44" ' + L + '/>' +
      '<rect class="town-oven-glow" x="12" y="32" width="52" height="32" rx="3" fill="#FF9F45" opacity=".55"/>' +
      '<path d="M14 62q6-5 12 0t12 0t12 0t12 0" fill="none" stroke="#FF6B3D" stroke-width="2.2" stroke-linecap="round" class="town-oven-flame"/>' +
      '<path d="M14 54h48" stroke="#9C90C9" stroke-width="2"/>' +
      '<g class="town-oven-cookies">' + [20, 32, 44, 56].map(function (x) {
        return '<ellipse cx="' + x + '" cy="50" rx="5" ry="3" fill="#F2D8A8" stroke="#514168" stroke-width="1"/><circle cx="' + (x - 1.5) + '" cy="49.4" r=".9" fill="#5B3A2A"/><circle cx="' + (x + 1.8) + '" cy="50.4" r=".9" fill="#5B3A2A"/>';
      }).join('') + '</g>' +
      '<path d="M14 36q24 -4 48 0" stroke="#FFFFFF" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/>' +
      '<g class="town-oven-steam"><path d="M26 -2q-4 -6 0 -12t0 -12" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/><path d="M50 -2q4 -6 0 -12t0 -12" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/></g>' +
      '<circle cx="18" cy="14" r="4" fill="#FFFFFF" ' + L + '/><circle cx="38" cy="14" r="4" fill="#FFFFFF" ' + L + '/><circle cx="58" cy="14" r="4" fill="#FFFFFF" ' + L + '/><path d="M14 76h48" stroke="#514168" stroke-width="3" stroke-linecap="round"/>') +
    townPlant(536, 228, 0.9);
}

// Small helpers so every shop drawing matches the Kidventure style: purple outline, a white shine, little leaves.
var TOWN_INK = 'stroke="#514168" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"';
function townShine(x, y, len) { // a short white curve, like light on a shiny thing
  return '<path d="M' + x + ' ' + y + 'q' + (len * 0.25) + ' ' + (-len * 0.5) + ' ' + len + ' ' + (-len * 0.6) + '" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity=".9"/>';
}
function townLeaf(x, y, turn) { // a little green leaf
  return '<path class="adv-abs" d="M' + x + ' ' + y + 'q2 -4 6 -3q-2 4 -6 3z" fill="#7BD389" ' + TOWN_INK + ' transform="rotate(' + (turn || 0) + ' ' + x + ' ' + y + ')"/>';
}
function townFruit(x, y, r, fill, leafy) { // a round fruit with a stem, a leaf and a shine
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" ' + TOWN_INK + '/>' +
    '<path d="M' + x + ' ' + (y - r) + 'l.8 -2.6" stroke="#7A5230" stroke-width="1.4" stroke-linecap="round"/>' +
    (leafy ? townLeaf(x + 0.6, y - r - 1, -10) : '') + townShine(x - r * 0.6, y - r * 0.05, r * 0.7);
}

function townTreatArt(kind) {
  var T = TOWN_INK;
  switch (kind) {
    case 'cupcake': return '<path d="M-7.5 0l-2 -10h19l-2 10z" fill="#FF8CB8" ' + T + '/><path d="M-4.5 -10l1 10M0 -10v10M4.5 -10l-1 10" stroke="#FFFFFF" stroke-width="1.1" opacity=".75"/>' +
      '<path d="M-10 -10q-1 -5 4 -5q1 -4 6 -4q5 0 6 4q5 0 4 5z" fill="#FFF6E8" ' + T + '/><path d="M-5 -14q4 2 10 0" fill="none" stroke="#F2E2CC" stroke-width="1.1"/>' +
      '<circle cx="0" cy="-20.5" r="2.4" fill="#FF6B6B" ' + T + '/><path d="M0.6 -22.8q1 -2 3 -2.4" fill="none" stroke="#7A5230" stroke-width="1"/>' +
      '<path d="M-6 -12l1 -.6M3 -16l1 .6M6 -12.5l.8 .8M-2 -16.5l.6 -.8" stroke="#7FC8F8" stroke-width="1.3" stroke-linecap="round"/>';
    case 'donut': return '<ellipse cx="0" cy="-7" rx="11.5" ry="7.4" fill="#E8A05A" ' + T + '/>' +
      '<path d="M-9.6 -8q0 -5.4 9.6 -5.4t9.6 5.4q-1 2 -2.4 .6q-1.6 2.4 -3.2 .4q-2 2.4 -4 .2q-2 2.4 -4 .2q-1.6 2.2 -3.2 -.2q-1.6 1.4 -2.4 -1.2z" fill="#FF8CB8" ' + T + '/>' +
      '<ellipse cx="0" cy="-8.4" rx="3.2" ry="1.8" fill="#FFF6EA" ' + T + '/>' +
      '<path d="M-6 -10.4l1.2 -.8M4.4 -11.4l1.2 .6M5.6 -8.4l.6 1M-5 -7.4l.4 1M1 -12.4h1.2" stroke="#FFE066" stroke-width="1.4" stroke-linecap="round"/>' + townShine(-8.4, -7, 4);
    case 'croissant': // five puffy rolls, the middle one on top
      return [[-10.5, -3.6, 3.6, 3], [10.5, -3.6, 3.6, 3], [-6, -6.4, 4.6, 4.4], [6, -6.4, 4.6, 4.4], [0, -7.6, 5.2, 5.6]].map(function (e, i) {
        return '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '" fill="' + (i === 4 ? '#F7C46E' : i > 1 ? '#F2B65A' : '#E8A04A') + '" ' + T + '/>';
      }).join('') + townShine(-2.6, -9.4, 4) + '<path d="M-7.4 -9l-1 2M7.4 -9l1 2" stroke="#C98A3A" stroke-width="1" stroke-linecap="round"/>';
    case 'cookie': return '<circle cx="0" cy="-8.4" r="9.4" fill="#E8B46A" ' + T + '/><circle cx="0" cy="-8.4" r="7.2" fill="none" stroke="#F2CC8A" stroke-width="1.2"/>' +
      '<circle cx="-3.4" cy="-11" r="1.7" fill="#6B4430"/><circle cx="3.4" cy="-6" r="1.7" fill="#6B4430"/><circle cx="2.6" cy="-12.6" r="1.3" fill="#6B4430"/><circle cx="-2.6" cy="-4.8" r="1.3" fill="#6B4430"/><circle cx="5.6" cy="-9.8" r="1" fill="#6B4430"/>' +
      townShine(-6.6, -9, 3.4);
    case 'cake': return '<rect x="-10.5" y="-13" width="21" height="13" rx="2" fill="#FFF6E8" ' + T + '/><path d="M-10.5 -6h21" stroke="#FF8CB8" stroke-width="2"/>' +
      '<path d="M-10.5 -10v-3q0 -2.4 2.4 -2.4h16.2q2.4 0 2.4 2.4v3q-1.6 2 -2.8 0q-1.6 2.8 -3.4 0q-1.6 2.8 -3.4 0q-1.6 2.8 -3.4 0q-1.6 2.8 -3.4 0q-1.4 2 -2.6 0z" fill="#FF8CB8" ' + T + '/>' +
      '<circle cx="0" cy="-18" r="2.6" fill="#FF6B6B" ' + T + '/><path d="M.6 -20.4q1 -2 3 -2.4" fill="none" stroke="#7A5230" stroke-width="1"/>' + townShine(-8, -12.4, 3.6);
    case 'muffin': return '<path d="M-7.5 0l-2 -9h19l-2 9z" fill="#C98B5A" ' + T + '/><path d="M-4.5 -9l1 9M0 -9v9M4.5 -9l-1 9" stroke="#A8703F" stroke-width="1"/>' +
      '<path d="M-10.6 -9q-1 -9 10.6 -9.6q11.6 .6 10.6 9.6q-2 1.6 -4 0q-2 1.6 -4 0q-2.6 1.6 -5.2 0q-2 1.6 -4 0q-2 1.6 -4 0z" fill="#9C6B4B" ' + T + '/>' +
      '<circle cx="-3.4" cy="-13" r="1.6" fill="#A17BE0" ' + T + '/><circle cx="3" cy="-12" r="1.6" fill="#A17BE0" ' + T + '/><circle cx="0" cy="-16" r="1.6" fill="#A17BE0" ' + T + '/>' + townShine(-7.4, -11.6, 3);
    case 'bread': return '<path d="M-13 0v-7q0 -7 13 -7t13 7v7z" fill="#E8A05A" ' + T + '/><path d="M-13 -3h26" stroke="#C98A3A" stroke-width="1"/>' +
      '<path d="M-7 -12l3 4M-1 -13l3 4M5 -12l3 4" stroke="#FFE0A8" stroke-width="1.8" stroke-linecap="round"/>' + townShine(-10, -6, 4);
    default: return '<path d="M-13 -3h26l-2.4 3h-21.2z" fill="#DCC6F5" ' + T + '/><path d="M-11 -3q1 -9 11 -9t11 9z" fill="#F2B65A" ' + T + '/>' +
      '<path d="M-6 -4l4 -7M0 -4l4 -7.6M6 -4l2.4 -4.6M-6 -9l12 4M-8 -6l14 4" stroke="#A84A6A" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M-12 -3q1.2 -1.6 2.4 0t2.4 0t2.4 0t2.4 0t2.4 0t2.4 0t2.4 0t2.4 0t2.4 0t2.4 0" fill="none" stroke="#C98A3A" stroke-width="1.2"/>' + townShine(-8, -6.4, 3);
  }
}

// The food on the supermarket shelves (and in your cart and bag). Each one is drawn standing on y = 0.
function townItemArt(kind) {
  var T = TOWN_INK;
  switch (kind) {
    case 'apples': return townFruit(-6, -5.6, 5.4, '#FF6B6B') + townFruit(6, -5.6, 5.4, '#FF6B6B') + townFruit(0, -14.4, 5.4, '#FF6B6B', true);
    case 'bananas': return '<g class="adv-abs" transform="translate(-13 -25) scale(.26)">' + ANIMATION_DRAWINGS.banana + '</g>'; // the same pretty banana as the game cartoon
    case 'carrots': return [[-4.8, -12], [4.6, 11]].map(function (c, i) {
      var x = c[0];
      return '<g class="adv-abs" transform="translate(' + x + ' -1) rotate(' + c[1] + ')">' +
        // lush leafy green carrot top (rounded leaves, not thin sticks)
        '<path d="M0 -18c-3 -3 -5 -7 -2 -9c2 -1 4 2 2 9z" fill="#6CC46A" stroke="#514168" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M0 -18c-1.4 -4 -0.4 -9 1.6 -9c2 0 2 5 -1.6 9z" fill="#8AE07E" stroke="#514168" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M0 -18c2.6 -2.6 5.6 -5 5 -2.2c-.5 2 -2.6 2.8 -5 2.2z" fill="#58B258" stroke="#514168" stroke-width="1.1" stroke-linejoin="round"/>' +
        // plump rounded tapered carrot body standing down to y = 0
        '<path d="M-5.2 -15.5q0 -3.8 5.2 -3.8t5.2 3.8l-3.2 14q-.7 2.2 -2 2.2t-2 -2.2z" fill="#FF9436" ' + T + '/>' +
        // soft highlight & crisp ridge marks so it reads instantly as a carrot
        '<path d="M-2.8 -14.5l1 8.5" stroke="#FFC987" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M-3.4 -11.5h2.6M0.2 -8.2h2.4M-2.2 -4.8h2" stroke="#D96818" stroke-width="1.15" stroke-linecap="round"/></g>';
    }).join('');
    case 'grapes': return '<path d="M1 -19l1 -4" stroke="#7A5230" stroke-width="1.4" stroke-linecap="round"/>' + townLeaf(2, -21, -20) +
      [[-4.4, -15], [2.6, -15.6], [-7, -9], [0, -9], [6.4, -9.6], [-3.4, -3.4], [3.4, -3.6]].map(function (g) {
        return '<circle cx="' + g[0] + '" cy="' + g[1] + '" r="3.5" fill="#A17BE0" ' + T + '/><circle cx="' + (g[0] - 1.1) + '" cy="' + (g[1] - 1.1) + '" r=".9" fill="#FFFFFF" opacity=".8"/>';
      }).join('');
    case 'milk': return '<path d="M-7 0v-14h14v14z" fill="#FFFFFF" ' + T + '/><path d="M-7 -14l3 -6h8l3 6z" fill="#D7EEFC" ' + T + '/>' +
      '<rect x="-2.4" y="-23" width="4.8" height="3" rx="1" fill="#7FC8F8" ' + T + '/><path d="M-7 -11h14v6h-14z" fill="#7FC8F8"/>' +
      '<path d="M0 -10.4q-2 2.6 0 3.6q2 -1 0 -3.6z" fill="#FFFFFF"/><path d="M-5 -2.6v-0.4" stroke="#C7C1DA" stroke-width="1.2" stroke-linecap="round"/><path d="M-5 -12v-0.6" stroke="#C7C1DA" stroke-width="1.2" stroke-linecap="round"/>';
    case 'juice': return '<rect x="-7" y="-18" width="14" height="18" rx="2" fill="#FFB347" ' + T + '/><path d="M2.6 -18l3 -6.4h2.4" fill="none" stroke="#FF6B6B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="-8.6" r="3.6" fill="#FF9F45" stroke="#FFFFFF" stroke-width="1.2"/><path d="M0 -12.2l.6 -1.2" stroke="#7A5230" stroke-width="1"/>' + townLeaf(0.8, -12.6, -15) +
      '<path d="M-4.6 -15v8" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>';
    case 'cheese': return '<path d="M-11 0v-8.6h22v8.6z" fill="#FFD84D" ' + T + '/><path d="M-11 -8.6l14 -7.4 8 7.4z" fill="#FFE680" ' + T + '/>' +
      '<ellipse cx="-5" cy="-4.4" rx="2" ry="1.6" fill="#F2B640"/><ellipse cx="3" cy="-3" rx="1.4" ry="1.2" fill="#F2B640"/><ellipse cx="6.6" cy="-6" rx="1.2" ry="1" fill="#F2B640"/><ellipse cx="1.4" cy="-10.6" rx="1.6" ry=".8" fill="#F2C94C"/>' +
      '<path d="M-8.6 -2.2h3" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>';
    case 'yogurt': return '<path d="M-6.4 0l-2 -12.4h16.8l-2 12.4z" fill="#FFB7C9" ' + T + '/><rect x="-9.4" y="-15.4" width="18.8" height="3.4" rx="1.4" fill="#FFFFFF" ' + T + '/>' +
      '<path d="M7 -15.4l3 -2.4" stroke="#514168" stroke-width="1.2" stroke-linecap="round"/><path d="M0 -8.6q-3.4 -3 -3.4 -.2q0 2.6 3.4 4.4q3.4 -1.8 3.4 -4.4q0 -2.8 -3.4 .2z" fill="#FF6B8F" stroke="#514168" stroke-width=".8"/>' +
      '<path d="M-5.4 -10.4l1.2 8" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>';
    case 'bread': return townTreatArt('bread');
    case 'cereal': return '<rect x="-8" y="-22" width="16" height="22" rx="2" fill="#FF7B7B" ' + T + '/><rect x="-6" y="-20" width="12" height="4" rx="1.4" fill="#FFFFFF"/>' +
      '<path d="M-5.6 -9q0 6 5.6 6t5.6 -6z" fill="#FFFFFF" ' + T + '/><circle cx="-2.6" cy="-10" r="1.7" fill="#FFE066" ' + T + '/><circle cx="1" cy="-11" r="1.7" fill="#FFB347" ' + T + '/><circle cx="3.6" cy="-9.6" r="1.4" fill="#FFE066" ' + T + '/>' +
      '<path d="M-6 -14v-0.4" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>';
    case 'eggs': return '<ellipse cx="-6.4" cy="-8" rx="3.4" ry="4.2" fill="#FFF4DC" ' + T + '/><ellipse cx="0" cy="-8.4" rx="3.4" ry="4.2" fill="#FFFFFF" ' + T + '/><ellipse cx="6.4" cy="-8" rx="3.4" ry="4.2" fill="#FFF4DC" ' + T + '/>' +
      '<path d="M-12 -6h24l-2 6h-20z" fill="#C7C1DA" ' + T + '/><path d="M-6 -6v6M0 -6v6M6 -6v6" stroke="#A59DBF" stroke-width="1"/>' +
      '<circle cx="-7.4" cy="-9.6" r=".8" fill="#FFFFFF"/><circle cx="-1" cy="-10" r=".8" fill="#F0ECF8"/><circle cx="5.4" cy="-9.6" r=".8" fill="#FFFFFF"/>';
    case 'pasta': return '<path d="M-7.6 0q-2 -9 0 -17h15.2q2 8 0 17z" fill="#F2D06B" ' + T + '/><path d="M-6 -17l6 -3.6 6 3.6" fill="#F2D06B" ' + T + '/>' +
      '<path d="M-3 -19.4h6" stroke="#FF6B6B" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="0" cy="-8" rx="4.8" ry="4.4" fill="#FFF6E8" ' + T + '/>' +
      '<path d="M-3 -9.4l1.6 1.2 1.4 -1.2 1.4 1.2 1.6 -1.2M-3 -6.4l1.6 1.2 1.4 -1.2 1.4 1.2 1.6 -1.2" fill="none" stroke="#E0A92A" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M-5.6 -14.4v3" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>';
    case 'watermelon': return '<path d="M-12.4 -2a12.4 12.4 0 0 1 24.8 0z" fill="#6CC46A" ' + T + '/><path d="M-10.4 -2a10.4 10.4 0 0 1 20.8 0z" fill="#D8F5C0"/>' +
      '<path d="M-9.2 -2a9.2 9.2 0 0 1 18.4 0z" fill="#FF6B6B"/><path d="M-12.4 -2h24.8" ' + T + '/>' +
      '<path d="M-4.4 -6.4l.6 1.6M0 -8.6l.4 1.6M4.4 -6.4l-.4 1.6M-1 -4.4l.2 1.2M2.6 -4l.2 1" stroke="#514168" stroke-width="1.4" stroke-linecap="round"/>' + townShine(-7, -4, 3);
    case 'oranges': return townFruit(-5.6, -5.6, 5.4, '#FF9F45') + townFruit(5.6, -5.6, 5.4, '#FF9F45') + townFruit(0, -14.4, 5.4, '#FF9F45', true);
    case 'pears': return [-5.4, 5.4].map(function (x, i) {
      return '<path d="M' + x + ' -18.6q2.6 0 2.6 3.6q0 2.6 2.6 5.6q2.6 4 0 7.4q-2.4 2 -5.2 2t-5.2 -2q-2.6 -3.4 0 -7.4q2.6 -3 2.6 -5.6q0 -3.6 2.6 -3.6z" fill="#B6DB5E" ' + T + '/>' +
        '<path d="M' + x + ' -18.6l.6 -2.6" stroke="#7A5230" stroke-width="1.3" stroke-linecap="round"/>' + (i ? townLeaf(x + 0.6, -20.4, -20) : '') + townShine(x - 3.4, -6, 2.6);
    }).join('');
    case 'tomatoes': return [-5.6, 5.6].map(function (x) {
      return '<circle cx="' + x + '" cy="-5.8" r="5.6" fill="#F2545B" ' + T + '/><path d="M' + (x - 3) + ' -10.4l3 1.2 3 -1.2 -1.6 2 -1.4 -.6 -1.4 .6z" fill="#6CC46A" stroke="#514168" stroke-width=".8" stroke-linejoin="round"/>' + townShine(x - 3.4, -5.4, 2.6);
    }).join('');
    default: return townFruit(-5.6, -5.8, 5.4, '#F2545B') + townFruit(5.6, -5.8, 5.4, '#F2545B');
  }
}

// The bicycle (an HTML piece, so it can roll along with your animal)
// A low, slim, bright pink bicycle with a swan-neck frame, dark tyres and a little basket of roses and tulips
var TOWN_BIKE_SVG = (function () {
  var INK = '#514168';
  function tube(d, color, width) { // a coloured line with a thin outline
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (width + 1.5) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function wheel(x) {
    var spokes = '';
    for (var a = 0; a < 180; a += 22.5) {
      var c = 15 * Math.cos(a * Math.PI / 180), s = 15 * Math.sin(a * Math.PI / 180);
      spokes += 'M' + (x - c).toFixed(1) + ' ' + (60 - s).toFixed(1) + 'L' + (x + c).toFixed(1) + ' ' + (60 + s).toFixed(1);
    }
    return '<g class="bike-wheel"><circle cx="' + x + '" cy="60" r="16" fill="#FFFFFF" opacity=".75"/><path d="' + spokes + '" stroke="#B98AD0" stroke-width=".8"/><circle cx="' + x + '" cy="60" r="17.500" fill="none" stroke="' + INK + '" stroke-width="3.600"/>' +
      '<circle cx="' + x + '" cy="60" r="15" fill="none" stroke="#FF5C9E" stroke-width="1.900"/><circle cx="' + x + '" cy="60" r="2.200" fill="#FFF4F8" stroke="' + INK + '" stroke-width="1.200"/></g>';
  }
  function rose(x, y, size, dark, mid, light) { // outer petals, then smaller ones curling into the middle
    var line = '" stroke="' + INK + '" stroke-width=".8" stroke-linejoin="round"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + size + ')">' +
      '<path d="M-1 -5.500C-5 -6.500 -7.500 -3 -6 0C-7.500 3 -4.500 6.500 -1 5.500C2 7.500 6.500 5 6 1.500C8 -1.500 5.500 -5.500 2.500 -5C1.500 -6.500 0 -6.300 -1 -5.500z" fill="' + mid + line +
      '<path d="M-4.300 -1.500C-4 -4.800 3.500 -5.500 4.300 -1.500C4.500 2 1.500 4 -.3 4C-2.500 4 -4.600 1.500 -4.300 -1.500z" fill="' + light + '"/>' +
      '<path d="M-5.600 .3C-3.500 1 -3 4.500 .5 4.300C3.500 4 3.500 1.500 6 1.300M-4 -1.300C-3.500 -4.300 3 -4.800 4 -1.500C4.200 1 2 2.700 0 2.600C-1.800 2.400 -2.400 .5 -1.600 -.8C-.6 -2.200 1.600 -1.700 1.500 -.2" fill="none" stroke="' + dark + '" stroke-width="1" stroke-linecap="round"/></g>';
  }
  function tulip(x, y, turn, color, light) { // a stem and a cup of three petals
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ')"><path d="M0 5V20" stroke="#3F9A58" stroke-width="1.500"/>' +
      '<path d="M-4 -5.500Q-1.500 -3 0 -7.500Q1.500 -3 4 -5.500Q6 3.500 0 5.500Q-6 3.500 -4 -5.500z" fill="' + color + '" stroke="' + INK + '" stroke-width=".8" stroke-linejoin="round"/>' +
      '<path d="M0 -6Q-3.500 0 0 4.600Q3.500 0 0 -6z" fill="' + light + '"/><path d="M-3.300 -3.500Q-3.600 1 -1.500 3.500" fill="none" stroke="#FFFFFF" stroke-width=".8" stroke-linecap="round" opacity=".8"/></g>';
  }
  function leaf(x, y, turn) { return '<path transform="translate(' + x + ' ' + y + ') rotate(' + turn + ')" d="M0 0q-3.400 -4.500 0 -9.500q3.400 5 0 9.500z" fill="#5FBF73" stroke="' + INK + '" stroke-width=".8"/>'; }
  return '<svg viewBox="0 0 120 80" overflow="visible" aria-hidden="true">' + wheel(24) + wheel(96) +
    // slim mudguards
    tube('M3 55.500A21.500 21.500 0 0 1 40 45.700', '#FF8CB8', 1.6) + tube('M81 44.500A21.500 21.500 0 0 1 117 55.500', '#FF8CB8', 1.6) +
    '<g transform="translate(0 12) scale(1 .8)">' + // (the frame is a little lower than it is drawn)
    // the frame: two long swan-neck curves
    tube('M24 60L48 37M24 60H57', '#FF4F93', 1.8) + tube('M45 27L57 60', '#FF4F93', 2.3) +
    tube('M83.500 32C80 47 69 51 52 46', '#FF4F93', 1.8) + tube('M84.500 35C82 54 71 60 57 60', '#FF4F93', 2.3) +
    tube('M81.500 17L85.500 38Q87.500 51 96 60', '#FF4F93', 2.3) +
    // pedal
    '<circle cx="57" cy="60" r="3.800" fill="#FFF4F8" stroke="' + INK + '" stroke-width="1.300"/><path d="M57 60l4 9.500M57 70h8" stroke="' + INK + '" stroke-width="1.500" stroke-linecap="round"/>' +
    // the seat
    '<path d="M33 24.500q-.5 -5.500 6 -5q7 .8 14.500 .3q3 1.500 .5 3.500q-6 1.200 -9.500 4q-10.500 2 -11.500 -2.800z" fill="#A66BE0" stroke="' + INK + '" stroke-width="1.400" stroke-linejoin="round"/><path d="M36.500 23q3 -1.500 7 -.8" fill="none" stroke="#FFFFFF" stroke-width="1.600" stroke-linecap="round"/>' +
    // a long curved handlebar
    tube('M82 18Q81 9 72 10.500Q66 12 64.500 17', '#FFF4F8', .900) + '<path d="M66.500 12.800Q64.700 14.500 64 18" fill="none" stroke="' + INK + '" stroke-width="3.800" stroke-linecap="round"/><path d="M66.500 12.800Q64.700 14.500 64 18" fill="none" stroke="#A66BE0" stroke-width="2.300" stroke-linecap="round"/>' +
    // the flowers, then the basket in front of them
    '</g><g transform="translate(12 11) scale(.88)">' +
    leaf(90, 17, -58) + leaf(97, 6, -22) + leaf(107, 6, 20) + leaf(113, 17, 58) +
    tulip(89, 6, -24, '#FF6FA8', '#FF9CC2') + tulip(101.500, -1, 0, '#A66BE0', '#C79BF2') + tulip(114, 6, 24, '#FF8A5C', '#FFB08C') +
    rose(96, 7, .85, '#E0608F', '#FFD0E0', '#FFF0F5') + rose(107.500, 7, .85, '#D9558A', '#FF9CC2', '#FFB9D3') +
    rose(92, 15, .85, '#D9558A', '#FF8CB8', '#FFB0CE') + rose(111.500, 15, .85, '#E0608F', '#FFD0E0', '#FFF0F5') + rose(101.700, 13.500, 1.050, '#C93F73', '#F76C9C', '#FF92B8') +
    '<path d="M87 19h29q-.5 11 -4.500 17.500q-10 2.500 -20 0q-4 -6.500 -4.500 -17.500z" fill="#F2B872" stroke="' + INK + '" stroke-width="1.100" stroke-linejoin="round"/>' +
    '<path d="M88.500 24.500h26M89.500 30h24M94 20l2 17M101.500 20v18M109 20l-2 17" stroke="#B87B45" stroke-width="1"/>' +
    '<path d="M87 19h29" stroke="' + INK + '" stroke-width="3.200" stroke-linecap="round"/><path d="M87 19h29" stroke="#FFD28F" stroke-width="1.800" stroke-linecap="round"/>' +
    '</g></svg>';
})();

// The shopping cart (an HTML piece too): a big basket with a green handle. The food you took sits in it, big enough to see.
function townCartSvg(items) {
  // the food is piled up so it sticks out over the top: front row first, the next rows sit higher
  var spots = [[19, 24], [31, 24], [43, 24], [54, 24], [25, 16], [37, 16], [49, 16], [20, 9], [32, 9], [44, 9]];
  var food = items.slice(0, 10).map(function (item, i) {
    var s = spots[i];
    return '<g transform="translate(' + s[0] + ' ' + s[1] + ') scale(.78)">' + townItemArt(item) + '</g>';
  }).reverse().join(''); // the back rows are drawn first
  return '<svg viewBox="0 0 64 46" overflow="visible" aria-hidden="true">' +
    '<path d="M10 14h50l-5 18H15z" fill="#DDF6E6" stroke="#514168" stroke-width="2" stroke-linejoin="round"/>' + food +
    // the front of the basket: thin see-through wires so the food shows
    '<path d="M12 22h46M22 14l1 18M33 14v18M44 14l-1 18" stroke="#9C90C9" stroke-width="1" opacity=".55"/>' +
    '<path d="M15 32h40" stroke="#514168" stroke-width="2" stroke-linecap="round"/>' +
    // the frame and the green handle
    '<path d="M15 32l-1 5h40" fill="none" stroke="#514168" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M10 14l-4 -9" stroke="#514168" stroke-width="2.2" stroke-linecap="round"/>' +
    '<rect x="1" y="1.5" width="10" height="5" rx="2.5" fill="#2FAF6E" stroke="#514168" stroke-width="1.6"/>' +
    '<circle cx="19" cy="41" r="3.6" fill="#6F6A86" stroke="#514168" stroke-width="1.6"/><circle cx="49" cy="41" r="3.6" fill="#6F6A86" stroke="#514168" stroke-width="1.6"/></svg>';
}

// The green grocery bag from the supermarket. The last things you bought peek out of the top.
function townGroceryBagSvg(items) {
  var peek = items.slice(-3).map(function (item, i) {
    return '<g transform="translate(' + (11 + i * 8) + ' 15) scale(.5)">' + townItemArt(item) + '</g>';
  }).join('');
  return '<svg viewBox="0 0 36 44" overflow="visible" aria-hidden="true">' +
    '<path d="M10 14q0 -9 8 -9t8 9" fill="none" stroke="#2FAF6E" stroke-width="2.4"/>' + peek +
    '<path d="M4 14h28l-1.5 28H5.5z" fill="#8FE3B0" stroke="#514168" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M4 18h28" stroke="#2FAF6E" stroke-width="2"/>' +
    '<path d="M18 33c-5 0-6-6-2-9c3 1 4 5 2 9zM18 33c4-1 7-4 6-8c-4 0-6 4-6 8z" fill="#2FAF6E" stroke="#514168" stroke-width=".9"/>' +
    '<circle cx="29" cy="38" r="5.4" fill="#FFE066" stroke="#514168" stroke-width="1.3"/><text x="29" y="40.6" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="7" fill="#514168">' + items.length + '</text>' +
    '</svg>';
}

// The paper bakery bag your animal carries. The last treats you bought peek out of the top.
function townBakeBagSvg(treats) {
  var peek = treats.slice(-3).map(function (t, i) {
    return '<g transform="translate(' + (12 + i * 8) + ' 15) scale(.5)">' + townTreatArt(t) + '</g>';
  }).join('');
  return '<svg viewBox="0 0 36 44" overflow="visible" aria-hidden="true">' +
    '<path d="M11 14q0 -9 7 -9t7 9" fill="none" stroke="#C98B5A" stroke-width="2.2"/>' + peek +
    '<path d="M4 14h28l-2 28H6z" fill="#FFC2DA" stroke="#514168" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M4 14l4 4 4 -4 4 4 4 -4 4 4 4 -4 4 4" fill="none" stroke="#514168" stroke-width="1.2"/>' +
    '<path d="M18 26c-2-2.4-6-.4-3.6 3l3.6 3.6 3.6 -3.6c2.4 -3.4 -1.6 -5.4 -3.6 -3z" fill="#FF6B9A" stroke="#514168" stroke-width="1"/>' +
    (treats.length ? '<circle cx="29" cy="38" r="5.4" fill="#FFE066" stroke="#514168" stroke-width="1.3"/><text x="29" y="40.6" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="7" fill="#514168">' + treats.length + '</text>' : '') +
    '</svg>';
}

// ----- The water splash: water bursts out everywhere when someone drops into the pool -----
// A crown of water with round tips, drops that fly out and fall back, and a ring on the water.
var WATER_SPLASH_SVG = (function () {
  var cx = 180, cy = 224;
  var parts = [];
  parts.push('<ellipse class="sp-ring" cx="' + cx + '" cy="' + (cy + 8) + '" rx="84" ry="14" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".85"/>');
  parts.push('<ellipse cx="' + cx + '" cy="' + (cy + 8) + '" rx="58" ry="10" fill="#A9D9FA" stroke="#514168" stroke-width="2"/>');
  var peaks = [[-50, -34], [-24, -58], [0, -70], [24, -58], [50, -34]];
  var valleys = [[-37, -10], [-12, -16], [12, -16], [37, -10]];
  var r = 4.2;
  var d = 'M' + (cx - 44) + ' ' + (cy + 6) + 'C' + (cx - 46) + ' ' + (cy - 6) + ' ' + (cx - 48) + ' ' + (cy - 18) + ' ';
  peaks.forEach(function (p, k) {
    d += (cx + p[0] - r) + ' ' + (cy + p[1] + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (cx + p[0] + r) + ' ' + (cy + p[1] + r);
    if (k < valleys.length) {
      var v = valleys[k], n = peaks[k + 1];
      d += 'C' + (cx + p[0] + r + 2) + ' ' + (cy + p[1] + 18) + ' ' + (cx + v[0] - 3) + ' ' + (cy + v[1] - 2) + ' ' + (cx + v[0]) + ' ' + (cy + v[1]) +
        'C' + (cx + v[0] + 3) + ' ' + (cy + v[1] - 2) + ' ' + (cx + n[0] - r - 2) + ' ' + (cy + n[1] + 18) + ' ';
    }
  });
  d += 'C' + (cx + 48) + ' ' + (cy - 18) + ' ' + (cx + 46) + ' ' + (cy - 6) + ' ' + (cx + 44) + ' ' + (cy + 6) + 'C' + (cx + 16) + ' ' + (cy + 14) + ' ' + (cx - 16) + ' ' + (cy + 14) + ' ' + (cx - 44) + ' ' + (cy + 6) + 'z';
  parts.push('<g class="sp-crown" style="transform-origin:' + cx + 'px ' + (cy + 8) + 'px"><path d="' + d + '" fill="#7FD3FA" stroke="#514168" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<path d="M' + (cx - 22) + ' ' + (cy + 4) + 'c-2-8 -2-18 0-28M' + cx + ' ' + (cy + 6) + 'v-40M' + (cx + 22) + ' ' + (cy + 4) + 'c2-8 2-18 0-28" stroke="#CDEBFD" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    peaks.map(function (p) { return '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1] - 9) + '" r="' + (Math.abs(p[0]) < 30 ? 3.6 : 3) + '" fill="#CDEBFD" stroke="#514168" stroke-width="1.5"/>'; }).join('') + '</g>');
  var drops = [[158, 100, 1.9], [140, 112, 1.6], [122, 104, 2.1], [104, 124, 1.7], [90, 108, 2.2], [76, 124, 1.7], [58, 104, 2.1], [40, 112, 1.6], [22, 100, 1.9],
    [166, 128, 1.3], [14, 128, 1.3], [112, 146, 1.2], [68, 146, 1.2], [132, 140, 1.2], [48, 140, 1.2], [28, 74, 1.3], [152, 74, 1.3]];
  drops.forEach(function (q, k) {
    var a = q[0] * Math.PI / 180, dx = Math.cos(a) * q[1], dy = -Math.sin(a) * q[1], s = q[2];
    parts.push('<g class="sp-drop" style="--dx:' + dx.toFixed(1) + 'px;--dy:' + dy.toFixed(1) + 'px;--d:' + (k * 0.012).toFixed(3) + 's">' +
      '<g class="adv-abs" transform="translate(' + (cx + dx).toFixed(1) + ' ' + (cy - 30 + dy).toFixed(1) + ') rotate(' + (-q[0] - 90) + ') scale(' + s + ')">' +
      '<path d="M0 -7C2.6 -4.2 5 -1.6 5 1.6a5 5 0 0 1-10 0C-5 -1.6-2.6 -4.2 0 -7z" fill="' + (k % 3 ? '#A9D9FA' : '#CDEBFD') + '" stroke="#514168" stroke-width="' + (1.5 / s).toFixed(2) + '" stroke-linejoin="round"/>' +
      '<path d="M-2 1.5c0-1.2.5-2 1.2-2.6" stroke="#FFFFFF" stroke-width="' + (1.1 / s).toFixed(2) + '" fill="none" stroke-linecap="round"/></g></g>');
  });
  [[148, 150], [32, 150], [98, 164], [80, 164], [175, 112], [5, 112], [124, 168], [56, 168]].forEach(function (q) {
    var a = q[0] * Math.PI / 180;
    parts.push('<circle class="sp-dot" cx="' + (cx + Math.cos(a) * q[1]).toFixed(1) + '" cy="' + (cy - 30 - Math.sin(a) * q[1]).toFixed(1) + '" r="3.4" fill="#CDEBFD" stroke="#514168" stroke-width="1.4"/>');
  });
  return '<svg class="water-splash" viewBox="0 0 360 270" aria-hidden="true">' + parts.join('') + '</svg>';
})();


// ----- Inside the supermarket: fill your cart, then pay at the checkout -----
function drawTownMarketArt() {
  var L = ADV_LINE;
  var rows = [['apples', 'bananas', 'carrots', 'grapes'], ['milk', 'juice', 'cheese', 'yogurt'], ['bread', 'cereal', 'eggs', 'pasta']];
  return '<rect width="640" height="228" fill="#E8FAEF"/>' +
    advRepeat(16, function (i) { return '<rect x="' + (i * 40) + '" y="16" width="20" height="212" fill="#DDF6E6"/>'; }) +
    '<rect y="0" width="640" height="16" fill="#2FAF6E"/>' +
    advRepeat(16, function (i) { return '<rect x="' + (i * 40) + '" y="228" width="40" height="32" fill="' + (i % 2 ? '#FFFFFF' : '#E3F7FF') + '"/>'; }) +
    '<path d="M0 228h640" stroke="#514168" stroke-width="2.2"/>' +
    townBunting(70, 16, 270, 16, 10, 12) + townBunting(270, 16, 460, 16, 9, 12) +
    // the sliding doors back outside
    '<g class="adv-tap town-door town-slide-door" data-door="exit"><rect x="12" y="110" width="52" height="118" rx="3" fill="#BFE7FF" ' + L + '/>' +
    '<g class="town-door-left"><path d="M12 110h26v118h-26z" fill="#CDEBFD" fill-opacity=".85" stroke="#514168" stroke-width="1.6"/><path d="M20 124l8-8" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/></g>' +
    '<g class="town-door-right"><path d="M38 110h26v118h-26z" fill="#CDEBFD" fill-opacity=".85" stroke="#514168" stroke-width="1.6"/><path d="M46 124l8-8" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/></g></g>' +
    '<rect x="20" y="94" width="36" height="12" rx="3" fill="#6CC46A" ' + L + '/><text x="38" y="103" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="8" fill="#FFFFFF">OUT</text>' +
    // hanging signs
    [[170, 'Food', '#FF6B9A'], [340, 'Fruit', '#FF9F45'], [540, 'Checkout', '#2FAF6E']].map(function (s) {
      return '<path d="M' + (s[0] - 20) + ' 16v18M' + (s[0] + 20) + ' 16v18" stroke="#514168" stroke-width="1.4"/><rect x="' + (s[0] - 32) + '" y="34" width="64" height="16" rx="5" fill="' + s[2] + '" ' + L + '/>' +
        '<text x="' + s[0] + '" y="46" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="10" fill="#FFFFFF">' + s[1] + '</text>';
    }).join('') +
    townLamp('hanging', 260, 16, true) + townLamp('hanging', 420, 16, true) +
    // the big shelf
    '<rect x="90" y="66" width="164" height="162" fill="#FFE2B8" ' + L + '/>' +
    '<path d="M90 108h164M90 150h164M90 190h164" stroke="#E8895A" stroke-width="5"/>' +

    rows.map(function (row, r) {
      return row.map(function (item, i) { return townTap('item', ' data-item="' + item + '"', 112 + i * 40, 105 + r * 42, '<rect x="-18" y="-28" width="36" height="44" fill="transparent"/>' + townItemArt(item)) + townCoin(112 + i * 40, 117 + r * 42, TOWN_ITEMS[item].price); }).join('');
    }).join('') +
    // the fruit stand
    '<path d="M280 228v-40h120v40z" fill="#C98B5A" ' + L + '/><path d="M280 204h120M300 188v40M340 188v40M380 188v40" stroke="#9C6B4B" stroke-width="1.6"/>' +
    '<path d="M276 160h128l-8 -14h-112z" fill="#FF6B9A" ' + L + '/>' + advRepeat(8, function (i) { return '<path d="M' + (284 + i * 15) + ' 146l-3 14" stroke="#FFFFFF" stroke-width="4"/>'; }) +
    '<path d="M284 160v28M396 160v28" stroke="#514168" stroke-width="2"/>' +
    [['watermelon', 300], ['oranges', 340], ['pears', 380]].map(function (f) { return townTap('item', ' data-item="' + f[0] + '"', f[1], 188, '<rect x="-18" y="-28" width="36" height="44" fill="transparent"/>' + townItemArt(f[0])) + townCoin(f[1], 198, TOWN_ITEMS[f[0]].price); }).join('') +
    townTap('item', ' data-item="tomatoes"', 414, 228, '<rect x="-18" y="-34" width="36" height="36" fill="transparent"/>' + '<rect x="-14" y="-16" width="28" height="16" rx="2" fill="#C98B5A" ' + L + '/>' + '<g transform="translate(0 -16)">' + townItemArt('tomatoes') + '</g>') + townCoin(414, 220, TOWN_ITEMS.tomatoes.price) +
    // the checkout: the cashier, the till and the belt
    townPerson(560, 196, 2.0, { skin: '#E0A97E', shirt: '#2FAF6E', hair: '#2E2238', cls: 'town-cashier' }) +
    '<rect x="468" y="170" width="150" height="58" fill="#B7A9F0" ' + L + '/>' +
    advRepeat(7, function (i) { return '<rect x="' + (476 + i * 20) + '" y="190" width="10" height="10" rx="2" fill="#D6CCFA"/>'; }) +
    '<rect x="468" y="166" width="150" height="8" fill="#514168"/>' +
    advRepeat(9, function (i) { return '<path d="M' + (512 + i * 8) + ' 167v6" stroke="#6F6A86" stroke-width="1.4"/>'; }) +
    // the scanner: a red light that beeps for each thing
    '<g class="town-scanner"><rect x="540" y="150" width="16" height="16" rx="3" fill="#3B3352" stroke="#514168" stroke-width="1.3"/><rect x="543" y="153" width="10" height="7" rx="1.5" fill="#6F6A86"/>' +
    '<path class="town-scan-beam" d="M543 165h10" stroke="#FF3B3B" stroke-width="2.2" stroke-linecap="round"/></g>' +
    // the paper bag: scanned food goes in here
    '<path d="M584 166l2 -24h24l2 24z" fill="#D9A066" stroke="#514168" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<g class="town-bag-items"></g>' +
    '<g class="town-bag-front"><path d="M584 166l1.2 -15h25.6l1.2 15z" fill="#E8B87A" stroke="#514168" stroke-width="1.4" stroke-linejoin="round"/><path d="M592 156q6 4 12 0" fill="none" stroke="#B87A3A" stroke-width="1.3"/></g>' +
    '<g class="town-belt-items"></g>' +
    // the adding-up board: each price is added as the cashier scans it
    townSumBoard(462, 66, 172, 'town-market-sum') +
    // the receipt prints out of the till when you have paid
    '<g class="town-receipt"><path d="M480 142v-22l2 2 2-2 2 2 2-2 2 2 2-2v22z" fill="#FFFFFF" stroke="#514168" stroke-width="1"/><path d="M482 126h10M482 130h8M482 134h10" stroke="#C7C1DA" stroke-width="1.2"/></g>' +
    townTap('till', '', 486, 166,
      '<rect x="-18" y="-24" width="36" height="24" rx="3" fill="#6F6A86" ' + L + '/><rect x="-14" y="-20" width="28" height="10" rx="2" fill="#B6F0C8"/>' +
      '<text class="town-till-text" x="0" y="-12" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="8" fill="#2E6B47">0</text>' +
      '<path d="M-10 -5h20" stroke="#D8CFEA" stroke-width="2" stroke-dasharray="3 2"/>') +
    townPlant(624, 228, 1);
}

// ----- Inside the library: pick a book, then read it in the hammock -----
function townBookCover(key, x, y) {
  var book = TOWN_BOOKS[key];
  return townTap('book', ' data-book="' + key + '"', x, y,
    '<rect x="-9" y="-26" width="18" height="26" rx="2" fill="' + book.color + '" stroke="#514168" stroke-width="1.4"/>' +
    '<rect x="-6" y="-21" width="12" height="8" rx="1.5" fill="#FFFFFF" opacity=".85"/><path d="M-9 -26v26" stroke="#514168" stroke-width="2.4"/>' +
    '<circle cx="0" cy="-7" r="2.4" fill="#FFE066" stroke="#514168" stroke-width=".8"/>');
}
function drawTownLibraryArt() {
  var L = ADV_LINE;
  var spineColors = ['#FF6B9A', '#FFD23F', '#5BD6A8', '#6BB8FF', '#C38CFF', '#FF9F45', '#7A6BD1', '#6CC46A'];
  function spines(x, y, count, seed) {
    var html = '';
    for (var i = 0; i < count; i++) {
      var h = 20 + ((i * 7 + seed) % 7);
      html += '<rect x="' + (x + i * 7) + '" y="' + (y - h) + '" width="6" height="' + h + '" rx="1" fill="' + spineColors[(i + seed) % spineColors.length] + '" stroke="#514168" stroke-width=".9"/>';
    }
    return html;
  }
  return '<rect width="640" height="228" fill="#FFF3DF"/>' +
    '<rect y="176" width="640" height="52" fill="#E9C89C"/><path d="M0 176h640" stroke="#C99A6B" stroke-width="3"/>' +
    advRepeat(16, function (i) { return '<path d="M' + (i * 40 + 20) + ' 180v46" stroke="#D9B585" stroke-width="1.4"/>'; }) +
    '<rect y="228" width="640" height="32" fill="#B9875A" ' + L + '/>' +
    advRepeat(8, function (i) { return '<path d="M' + (i * 80 + 40) + ' 228v32" stroke="#9C6B4B" stroke-width="1.6"/>'; }) +
    '<ellipse cx="540" cy="244" rx="80" ry="9" fill="#6BB8FF" opacity=".5"/>' +
    townLights(0, 4, 320, 4, 18, 14, TOWN_LIGHT_LOOKS.library) + townLights(320, 4, 640, 4, 18, 14, TOWN_LIGHT_LOOKS.library) +
    // the door back outside
    '<g class="adv-tap town-door" data-door="exit"><path d="M16 228v-90a22 22 0 0 1 44 0v90z" fill="#BFE7FF" ' + L + '/>' +
    '<g class="town-door-leaf"><path d="M16 228v-90a22 22 0 0 1 44 0v90z" fill="#9C6B4B" ' + L + '/><circle cx="52" cy="186" r="2.4" fill="#FFE066"/>' +
    '<path d="M24 160v-20a14 14 0 0 1 28 0v20z" fill="#E6F6FF" stroke="#514168" stroke-width="1.4"/></g></g>' +
    '<rect x="20" y="98" width="36" height="12" rx="3" fill="#6CC46A" ' + L + '/><text x="38" y="107" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="8" fill="#FFFFFF">OUT</text>' +
    // the tall bookshelf: tap a book with its cover showing
    '<rect x="78" y="40" width="176" height="188" rx="3" fill="#B9875A" ' + L + '/>' +
    '<rect x="84" y="46" width="164" height="182" fill="#8E5E3A"/>' +
    '<path d="M84 92h164M84 138h164M84 184h164" stroke="#C99A6B" stroke-width="5"/>' +
    spines(88, 90, 8, 0) + spines(186, 90, 8, 3) + spines(88, 136, 6, 5) + spines(196, 136, 7, 1) + spines(88, 182, 9, 2) + spines(200, 182, 6, 4) +
    townBookCover('moon', 160, 90) + townBookCover('fox', 176, 90) +
    townBookCover('socks', 144, 136) + townBookCover('train', 172, 136) +
    townBookCover('penguin', 162, 182) + townBookCover('cupcake', 182, 182) +
    '<rect x="96" y="20" width="140" height="18" rx="6" fill="#FFFFFF" ' + L + '/>' +
    '<text x="166" y="33" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="10" fill="#4A6FB5">Pick a book!</text>' +
    // a big round window
    '<circle cx="330" cy="64" r="32" fill="#9DDAFF"/><circle cx="344" cy="49" r="6" fill="#FFE066"/><path d="M299.500 74Q315 62 330 70T360.500 74A32 32 0 0 1 299.500 74z" fill="#8FCF6E"/>' +
    '<path d="M330 32v64M298 64h64" stroke="#FFFFFF" stroke-width="3"/><circle cx="330" cy="64" r="32" fill="none" ' + L + '/>' +
    // the librarian at the desk, with a desk lamp
    townPerson(330, 190, 1.8, { skin: '#F6D2B8', shirt: '#7A9FE0', hair: '#B5651D', cls: 'town-librarian' }) +
    '<rect x="276" y="160" width="108" height="68" rx="3" fill="#C98B5A" ' + L + '/><path d="M276 172h108" stroke="#9C6B4B" stroke-width="2"/>' +
    '<rect x="286" y="148" width="20" height="5" fill="#FF6B9A" stroke="#514168" stroke-width="1"/><rect x="288" y="143" width="18" height="5" fill="#5BD6A8" stroke="#514168" stroke-width="1"/><rect x="286" y="138" width="20" height="5" fill="#FFD23F" stroke="#514168" stroke-width="1"/>' +
    '<rect x="286" y="153" width="22" height="7" fill="#6BB8FF" stroke="#514168" stroke-width="1"/>' +
    townLamp('desk', 362, 160, true) +
    townPlant(404, 228, 1.1) +
    // the floor lamp beside the reading corner
    townLamp('floor', 440, 228, false) +
    // the reading corner: a cosy hammock between two posts
    '<path d="M470 228V96M610 228V96" stroke="#9C6B4B" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M462 96h16M602 96h16" stroke="#514168" stroke-width="2"/>' +
    '<g class="adv-tap town-hammock" data-tap="hammock"><rect x="470" y="110" width="140" height="90" fill="transparent"/>' +
    '<path d="M472 116L494 150M608 116L586 150" stroke="#514168" stroke-width="1.6"/>' +
    '<path d="M494 150q46 56 92 0q-46 20 -92 0z" fill="#FF8CB8" ' + L + '/>' +
    '<path d="M500 158q40 30 80 0" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="7 6"/>' +
    '<path d="M494 150q46 20 92 0" fill="none" stroke="#FFE066" stroke-width="3"/></g>' +
    townBunting(470, 100, 610, 100, 8, 10) +
    '<rect x="486" y="214" width="26" height="14" rx="5" fill="#FFD23F" ' + L + '/><rect x="568" y="214" width="26" height="14" rx="5" fill="#5BD6A8" ' + L + '/>';
}

// ----- The bus: an HTML piece that drives along the road (your animal can ride it) -----
var TOWN_BUS_SVG = '<svg viewBox="0 0 140 56" aria-hidden="true">' +
  '<rect x="3" y="6" width="134" height="38" rx="10" fill="#FFD23F" stroke="#514168" stroke-width="2.2"/>' +
  '<rect x="3" y="33" width="134" height="5" fill="#FF8A6B"/>' +
  '<rect x="10" y="12" width="20" height="16" rx="3" fill="#E6F6FF" stroke="#514168" stroke-width="1.6"/>' +
  '<rect x="36" y="12" width="20" height="16" rx="3" fill="#E6F6FF" stroke="#514168" stroke-width="1.6"/>' +
  '<rect x="62" y="12" width="20" height="16" rx="3" fill="#E6F6FF" stroke="#514168" stroke-width="1.6"/>' +
  '<rect x="96" y="12" width="18" height="30" rx="2" fill="#CDEBFD" stroke="#514168" stroke-width="1.6"/><path d="M105 12v30" stroke="#514168" stroke-width="1.2"/>' +
  '<path d="M120 12h10q5 0 5 6v10h-15z" fill="#E6F6FF" stroke="#514168" stroke-width="1.6" stroke-linejoin="round"/>' +
  '<g class="bus-people"></g>' +
  '<rect x="128" y="34" width="6" height="4" rx="1" fill="#FFFFFF" stroke="#514168" stroke-width=".8"/>' +
  '<g class="bus-wheel"><circle cx="28" cy="45" r="8" fill="#6F6A86" stroke="#514168" stroke-width="2"/><path d="M28 39v12M22 45h12" stroke="#D8CFEA" stroke-width="1.4"/></g>' +
  '<g class="bus-wheel"><circle cx="112" cy="45" r="8" fill="#6F6A86" stroke="#514168" stroke-width="2"/><path d="M112 39v12M106 45h12" stroke="#D8CFEA" stroke-width="1.4"/></g>' +
  '</svg>';

// The people on the bus: new ones get on every time it comes back (loading-adventure.js asks for them)
// skin, hair colour, shirt, hair style, extra (glasses, beard, bow)
var TOWN_RIDERS = [
  ['#F6D2B8', '#B5651D', '#5BD6A8', 'short'], ['#A86B45', '#2E2238', '#FF8A6B', 'curly'], ['#E0A97E', '#4A3428', '#7A9FE0', 'long'],
  ['#F9DDC8', '#F2C14E', '#C38CFF', 'pigtails'], ['#7A4A2E', '#2E2238', '#FFD23F', 'bun'], ['#E8B78F', '#7FC4B0', '#7FC4B0', 'scarf'],
  ['#F6D2B8', '#D9D2E6', '#8FB4F5', 'bun', 'glasses'], ['#C98B5E', '#2E2238', '#5BD6A8', 'short', 'beard'], ['#F9DDC8', '#D9583B', '#8FD0B1', 'long', 'bow'],
  ['#8A5636', '#4A2E22', '#C38CFF', 'long', 'glasses'], ['#E0A97E', '#EE7C66', '#7A9FE0', 'cap'], ['#C98B5E', '#C38CFF', '#C38CFF', 'scarf'],
  ['#F6D2B8', '#5E3A26', '#FFB347', 'curly', 'glasses'], ['#7A4A2E', '#2E2238', '#FF9DB8', 'pigtails', 'bow'], ['#F9DDC8', '#D9D2E6', '#6DB39A', 'short', 'beard'], ['#A86B45', '#3F8F78', '#FFD23F', 'cap']
];
var townRidersLeft = [];
function townRider(x, o) {
  var skin = o[0], hair = o[1], style = o[3], extra = o[4], ink = ' stroke="#514168" stroke-width="1" stroke-linejoin="round"', back = '', front = '<path d="M-4.7 -.8C-5 -7 5 -7 4.7 -.8C2 -1.4 0 -2.4 -1 -3.4C-2 -2 -3.4 -1.2 -4.7 -.8z" fill="' + hair + '"' + ink + '/>';
  if (style === 'long') back = '<path d="M-5.4 6V-1C-5.4 -7.4 5.4 -7.4 5.4 -1V6z" fill="' + hair + '"' + ink + '/>';
  if (style === 'bun') back = '<circle cy="-6" r="2.3" fill="' + hair + '"' + ink + '/>';
  if (style === 'pigtails') back = '<ellipse cx="-6" cy="1.6" rx="1.9" ry="3" fill="' + hair + '"' + ink + '/><ellipse cx="6" cy="1.6" rx="1.9" ry="3" fill="' + hair + '"' + ink + '/>';
  if (style === 'curly') front = '<path d="M-5 .2C-7.4 -1 -6.6 -4 -4.8 -4C-4.8 -6.6 -1.8 -7.2 -.6 -5.8C.8 -7.4 4 -6.8 4.4 -4.4C6.8 -4 7 -1 5 .2C4 -.8 3.6 -2 2.4 -2.2C.8 -1.4 -.8 -1.4 -2.4 -2.2C-3.6 -2 -4 -.8 -5 .2z" fill="' + hair + '"' + ink + '/>';
  if (style === 'cap') front = '<path d="M-4.9 -1.4C-5 -7.4 5 -7.4 4.9 -1.4z" fill="' + hair + '"' + ink + '/><path d="M1 -1.4H7.4Q7 -3 4.6 -3z" fill="' + hair + '"' + ink + '/>';
  if (style === 'scarf') { back = '<path d="M-6 7C-7 -8.6 7 -8.6 6 7z" fill="' + hair + '"' + ink + '/>'; front = ''; }
  return '<g transform="translate(' + x + ' 21.4)">' + back + '<path d="M-7 8C-7 4.4 -4 4 0 4C4 4 7 4.4 7 8z" fill="' + o[2] + '"' + ink + '/>' +
    '<circle r="' + (style === 'scarf' ? 4.2 : 4.7) + '" fill="' + skin + '"' + ink + '/>' + front +
    (extra === 'beard' ? '<path d="M-4.4 1.4C-4 6 4 6 4.4 1.4C2 2.4 -2 2.4 -4.4 1.4z" fill="' + hair + '" stroke="#514168" stroke-width=".7"/>' : '') +
    '<circle cx="-1.7" cy=".6" r=".8" fill="#514168"/><circle cx="1.7" cy=".6" r=".8" fill="#514168"/>' +
    (extra === 'beard' ? '' : '<path d="M-1.2 2.3q1.2 1 2.4 0" fill="none" stroke="#514168" stroke-width=".7" stroke-linecap="round"/>') +
    (extra === 'glasses' ? '<path d="M-.3 .6h.6" stroke="#514168" stroke-width=".7"/><circle cx="-1.9" cy=".6" r="1.6" fill="none" stroke="#514168" stroke-width=".7"/><circle cx="1.9" cy=".6" r="1.6" fill="none" stroke="#514168" stroke-width=".7"/>' : '') +
    (extra === 'bow' ? '<path d="M3 -4.4l-2.4 -1.6v3.2zM3 -4.4l2.4 -1.6v3.2z" fill="#FF8CB8" stroke="#514168" stroke-width=".7" stroke-linejoin="round"/>' : '') + '</g>';
}
function townBusPeople() {
  // like a pack of cards: nobody rides again until everyone else has had a turn
  if (townRidersLeft.length < 3) townRidersLeft = TOWN_RIDERS.filter(function (o) { return townRidersLeft.indexOf(o) < 0 && townLastRiders.indexOf(o) < 0; }).sort(function () { return Math.random() - .5; }).concat(townRidersLeft);
  townLastRiders = townRidersLeft.splice(-3);
  return '<clipPath id="townBusWin"><path d="M10.8 12.8h18.4v14.4H10.8zM36.8 12.8h18.4v14.4H36.8zM120.6 12.6H130q4.4 0 4.4 5.4v9.4H120.6z"/></clipPath>' +
    '<g clip-path="url(#townBusWin)">' + townRider(20, townLastRiders[0]) + townRider(46, townLastRiders[1]) + townRider(127, townLastRiders[2]) + '</g>';
}
var townLastRiders = [];

// The book your animal carries (closed), and the open book while reading
function townHeldBookSvg(color, open) {
  if (open) {
    return '<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M20 6C14 2 7 2 2 4v18c5-2 12-2 18 2c6-4 13-4 18-2V4c-5-2-12-2-18 2z" fill="#FFFFFF" stroke="#514168" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M20 6v18" stroke="#514168" stroke-width="1.2"/><path d="M6 9h10M6 13h10M24 9h10M24 13h10M6 17h8M24 17h8" stroke="#C7C1DA" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M2 22c5-2 12-2 18 2c6-4 13-4 18-2" fill="none" stroke="' + color + '" stroke-width="3"/></svg>';
  }
  return '<svg viewBox="0 0 20 26" aria-hidden="true"><rect x="2" y="1" width="16" height="24" rx="2" fill="' + color + '" stroke="#514168" stroke-width="1.6"/>' +
    '<rect x="5" y="5" width="10" height="7" rx="1.5" fill="#FFFFFF" opacity=".85"/><path d="M2 1v24" stroke="#514168" stroke-width="2.4"/></svg>';
}
