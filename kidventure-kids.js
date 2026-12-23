// Kidventure kids. Every child in every Career Quest scene comes from this file.
//
//   KidventureKids.svg('kai')                                    standing and smiling
//   KidventureKids.svg('kai', { mood: 'confused' })              same child, another feeling
//   KidventureKids.svg('kai', { mood: 'happy', place: 'desk' })  sitting at a desk
//   KidventureKids.svg('kai', { place: 'face' })                 only the face
//   KidventureKids.svg('kai', { mood: 'happy', arms: 'raise' })  choose the arms too
//
// place: stand, desk, face
// mood:  see KidventureKids.moods     arms: see KidventureKids.arms
(function (root) {
  var INK = '#514168';
  var WHITE = '#FFFFFF', CREAM = '#FFF8EE', YELLOW = '#FFE07A', CORAL = '#F59A90', PINK = '#F8A9CB';
  var SKY = '#A9D9FA', BLUE = '#8FB1EE', MINT = '#A5E3C1', TEAL = '#7FCFC8', PLUM = '#B3A2E2', ORANGE = '#F9B27C';
  var WOOD = '#EBC79C', WOOD_DARK = '#D6A97A';

  var STAR = 'M0 -15L4.6 -5L15 -4L7 3.4L9.4 14L0 8.4L-9.4 14L-7 3.4L-15 -4L-4.6 -5Z';

  // ---- small drawing helpers (same soft purple outline as the owls)
  function shape(d, fill, width) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (width || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function line(d, width, color) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (width || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, width) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (width === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (width || 4) + '"') + '/>'; }
  function box(x, y, w, h, r, fill, width) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (width || 4) + '"/>'; }
  function at(x, y, turn, art, size) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (turn || 0) + ') scale(' + (size || 1) + ')">' + art + '</g>'; }
  function mirror(art) { return '<g transform="scale(-1 1)">' + art + '</g>'; }
  // A bumpy cloud shape, for curls and puffs
  function puff(x, y, r, bumps, color) {
    var d = '', step = Math.PI * 2 / bumps, size = r * Math.sin(step / 2) * 1.12;
    for (var i = 0; i <= bumps; i++) {
      var px = (x + r * Math.cos(i * step - 1.2)).toFixed(1), py = (y + r * Math.sin(i * step - 1.2)).toFixed(1);
      d += i ? 'A' + size.toFixed(1) + ' ' + size.toFixed(1) + ' 0 0 1 ' + px + ' ' + py : 'M' + px + ' ' + py;
    }
    return shape(d + 'Z', color);
  }

  // ---------------------------------------------------------------
  // THE KIDS. The middle of the head is 0,0. To change a child, edit it here.
  // ---------------------------------------------------------------
  var KIDS = {
    kai: {
      name: 'Kai', about: 'Curious. Always asks why.', skin: '#FAD9BD', blush: '#F9B0A2', hair: '#8FC0F5',
      sleeve: MINT, bottoms: ORANGE, shoes: YELLOW, socks: WHITE,
      front: function (c) {
        return shape('M-88 8C-101 -16 -99 -54 -77 -71C-70 -94 -38 -107 -12 -101C-4 -111 10 -114 22 -108C20 -123 38 -130 46 -119C39 -115 40 -107 48 -102C78 -97 99 -66 92 -37C99 -22 96 -4 88 8C81 -2 78 -14 76 -28C66 -26 55 -32 47 -45C43 -36 31 -31 17 -32C20 -36 20 -41 18 -47C6 -34 -14 -28 -35 -30C-31 -34 -30 -38 -31 -43C-42 -30 -56 -24 -71 -24C-75 -13 -80 -3 -88 8Z', c) +
          line('M-58 -74C-50 -82 -40 -86 -30 -87M56 -80C64 -75 70 -68 73 -60', 3.4);
      },
      wear: function () {
        return fill(MINT) + shape('M-30 62C-28 78 -14 86 0 86C14 86 28 78 30 62Z', '#8AD0AA') + shape('M-26 146L-20 120H20L26 146Z', '#C6F0D8', 3.4) +
          line('M-10 86V102M10 86V102', 3.4, WHITE);
      }
    },
    zuri: {
      name: 'Zuri', about: 'Brave. First to put a hand up.', skin: '#A9704F', blush: '#D9785F', hair: '#F7A3CB', markAt: [143, -58],
      sleeve: YELLOW, bottoms: BLUE, shoes: CORAL, socks: WHITE,
      back: function (c) { return puff(-68, -84, 36, 9, c) + puff(68, -84, 36, 9, c); },
      front: function (c) {
        return shape('M-87 10C-98 -36 -76 -86 0 -88C76 -86 98 -36 87 10C80 0 77 -12 74 -25C46 -25 17 -36 0 -57C-17 -36 -46 -25 -74 -25C-77 -12 -80 0 -87 10Z', c) + line('M0 -86V-60', 3.4) +
          line('M-50 -66C-58 -60 -64 -52 -67 -44M50 -66C58 -60 64 -52 67 -44', 3.4) +
          at(-48, -76, -38, box(-17, -7, 34, 14, 7, YELLOW, 3.6)) + at(48, -76, 38, box(-17, -7, 34, 14, 7, YELLOW, 3.6));
      },
      wear: function () {
        return overalls(YELLOW, BLUE, '#B8CFF7');
      }
    },
    mika: {
      name: 'Mika', about: 'Kind. Looks after her friends.', skin: '#FDE5D3', blush: '#F9A9A9', hair: '#8ADDC8',
      sleeve: CORAL, bottoms: PLUM, skirt: true, shoes: YELLOW, socks: WHITE,
      back: function (c) { return dot(28, -106, 31, c) + line('M14 -116C22 -128 40 -126 44 -112C46 -102 36 -96 28 -101', 3.4) + shape('M-80 -8C-102 14 -101 54 -84 74C-72 68 -66 56 -64 40ZM80 -8C102 14 101 54 84 74C72 68 66 56 64 40Z', c); },
      front: function (c) {
        return shape('M-87 14C-99 -36 -72 -90 0 -91C72 -90 99 -36 87 14C80 4 76 -10 74 -24C38 -22 2 -34 -20 -58C-28 -40 -48 -28 -72 -23C-76 -10 -80 4 -87 14Z', c) +
          line('M-20 -58C-18 -68 -12 -76 -4 -81M34 -72C48 -66 60 -56 66 -45', 3.4) + shape('M8 -86C18 -94 40 -94 50 -84L46 -75C36 -82 22 -83 13 -78Z', CORAL, 3.6);
      },
      wear: function () {
        return fill(CREAM) + shape('M-60 56H-14C-18 88 -20 118 -18 152H-60ZM60 56H14C18 88 20 118 18 152H60Z', CORAL) + dot(0, 98, 3, INK, 0) + dot(0, 116, 3, INK, 0);
      }
    },
    ravi: {
      name: 'Ravi', about: 'Dreamer. Full of big ideas.', skin: '#D99F70', blush: '#EE8D72', hair: '#B493E6', hairUp: -10,
      sleeve: CREAM, shortSleeve: true, bottoms: TEAL, shoes: PINK, socks: WHITE,
      back: function (c) { return puff(-70, -22, 30, 8, c) + puff(70, -22, 30, 8, c); },
      front: function (c) {
        return shape('M-88 6A14 14 0 0 1 -95 -19A15 15 0 0 1 -88 -46C-70 -84 70 -84 88 -46A15 15 0 0 1 95 -19A14 14 0 0 1 88 6A13 13 0 0 1 74 -14A17 17 0 0 1 48 -28A18 18 0 0 1 18 -31A18 18 0 0 1 -14 -31A18 18 0 0 1 -45 -28A17 17 0 0 1 -73 -14A13 13 0 0 1 -88 6Z', c) +
          at(0, 0, 5, shape('M-76 -50C-80 -96 -46 -120 0 -120C46 -120 80 -96 78 -50C40 -62 -36 -62 -76 -50Z', YELLOW) + line('M0 -119C-10 -100 -13 -80 -12 -60', 3.4) + dot(0, -121, 7, CORAL, 3.6) +
            shape('M-74 -66C-104 -64 -124 -48 -118 -36C-114 -30 -106 -33 -98 -36C-66 -47 -28 -50 14 -48C24 -48 24 -60 14 -62C-14 -70 -46 -70 -74 -66Z', CORAL));
      },
      wear: function () { return fill(CREAM) + '<path d="M-60 88H60V104H-60ZM-60 122H60V138H-60Z" fill="' + ORANGE + '"/>' + line('M-18 66C-12 78 12 78 18 66', 3.4); }
    },
    noor: {
      name: 'Noor', about: 'Calm. A very good listener.', skin: '#F0C7A0', blush: '#F2A08C', hair: '#F9B5B0', noEars: true, hairUp: -1,
      sleeve: TEAL, bottoms: BLUE, longLegs: true, shoes: CORAL,
      back: function (c) { return shape('M-95 -4C-100 -66 -56 -102 0 -102C56 -102 100 -66 95 -4C96 32 84 58 62 74C36 90 -36 90 -62 74C-84 58 -96 32 -95 -4Z', c); },
      front: function (c) {
        return '<path d="M-93 -4C-98 -64 -54 -100 0 -100C54 -100 98 -64 93 -4C94 30 82 56 60 72H-60C-82 56 -94 30 -93 -4ZM-71 8C-71 46 -42 69 0 69C42 69 71 46 71 8C71 -34 42 -53 0 -53C-42 -53 -71 -34 -71 8Z" fill="' + c + '" fill-rule="evenodd"/>' +
          line('M-71 8C-71 -34 -42 -53 0 -53C42 -53 71 -34 71 8C71 46 42 69 0 69C-42 69 -71 46 -71 8Z') + line('M-56 -72C-46 -80 -36 -84 -26 -86M83 26C78 48 60 66 34 77', 3.4) + at(-62, 58, -12, shape(STAR, YELLOW, 4), 0.8);
      },
      wear: function () { return fill(TEAL) + dot(-24, 112, 4, WHITE, 0) + dot(0, 126, 4, WHITE, 0) + dot(24, 112, 4, WHITE, 0) + dot(-24, 138, 4, WHITE, 0) + dot(24, 138, 4, WHITE, 0); }
    },
    finn: {
      name: 'Finn', about: 'Bouncy. Never runs out of energy.', skin: '#FDE0CC', blush: '#F9ABA0', hair: '#FBA968', freckles: '#E39A7C', markAt: [138, -86],
      sleeve: SKY, bottoms: PLUM, shoes: CORAL, socks: WHITE,
      front: function (c) {
        return shape('M-87 8C-97 -14 -98 -40 -88 -56C-98 -65 -104 -77 -102 -87C-89 -87 -78 -84 -68 -79C-67 -95 -58 -110 -46 -117C-41 -107 -34 -100 -26 -96C-18 -109 -4 -120 11 -123C11 -112 15 -103 22 -97C34 -107 50 -112 65 -110C61 -99 61 -89 66 -79C80 -83 94 -81 104 -75C97 -66 92 -58 90 -50C98 -34 96 -12 87 8C80 -2 77 -14 75 -26C64 -24 54 -31 46 -41C38 -33 26 -29 12 -31C7 -36 4 -42 2 -49C-8 -35 -26 -28 -44 -29C-47 -33 -48 -37 -48 -42C-55 -31 -64 -26 -74 -25C-77 -14 -80 -2 -87 8Z', c) + line('M-46 -84C-38 -78 -32 -70 -30 -62M30 -78C34 -72 36 -66 36 -58', 3.4);
      },
      wear: function () { return fill(SKY) + line('M-60 112L-40 100L-20 112L0 100L20 112L40 100L60 112', 15) + line('M-60 112L-40 100L-20 112L0 100L20 112L40 100L60 112', 7.5, YELLOW) + line('M-18 66C-12 78 12 78 18 66', 3.4); }
    },
    luna: {
      name: 'Luna', about: 'Quiet. Loves stars and stories.', skin: '#E8B48A', blush: '#EE957E', hair: '#CDBBF6',
      sleeve: PINK, bottoms: PINK, skirt: true, shoes: PLUM, socks: WHITE,
      long: function (c) { return shape('M-86 -10C-104 40 -104 96 -92 128C-84 138 -50 136 -44 120V40H44V120C50 136 84 138 92 128C104 96 104 40 86 -10Z', c) + line('M-76 84V118M76 84V118', 3.4); },
      front: function (c) {
        return shape('M-87 22C-99 -36 -74 -91 0 -91C74 -91 99 -36 87 22C79 8 76 -8 75 -25C52 -19 -52 -19 -75 -25C-76 -8 -79 8 -87 22Z', c) + line('M-26 -22L-22 -34M22 -22L26 -34', 3.4) +
          line('M-75 -53C-46 -84 46 -84 75 -53', 15) + line('M-75 -53C-46 -84 46 -84 75 -53', 7.5, YELLOW) + at(52, -73, 14, shape(STAR, YELLOW, 3.4), 1.15);
      },
      wear: function () { return fill(PINK) + shape('M-32 58C-34 78 -20 86 -4 80L0 72L4 80C20 86 34 78 32 58Z', CREAM, 3.6) + dot(0, 98, 3.4, INK, 0) + dot(0, 116, 3.4, INK, 0); }
    },
    diego: {
      name: 'Diego', about: 'Funny. Makes everyone laugh.', skin: '#CF9263', blush: '#E67F66', hair: '#F28B87',
      sleeve: MINT, shortSleeve: true, bottoms: BLUE, shoes: YELLOW, socks: WHITE,
      front: function (c) {
        return shape('M-87 8C-97 -18 -96 -46 -82 -62C-85 -82 -70 -98 -46 -101C-12 -126 54 -126 84 -98C96 -87 94 -72 85 -63C98 -44 98 -16 87 8C80 -4 78 -16 76 -30C40 -27 0 -35 -30 -51C-40 -38 -56 -28 -74 -26C-77 -14 -80 -2 -87 8Z', c) + line('M-28 -78C0 -96 40 -98 66 -84M-6 -66C20 -76 46 -76 66 -66', 3.4);
      },
      wear: function () { return fill(MINT) + shape('M6 88L-14 114H-2L-6 134L15 107H3Z', YELLOW, 3.4) + line('M-18 66C-12 78 12 78 18 66', 3.4); }
    },
    imani: {
      name: 'Imani', about: 'Leader. Keeps the team together.', skin: '#855845', blush: '#C4694F', hair: '#FFBE7D', markAt: [140, -72],
      sleeve: PLUM, bottoms: CORAL, skirt: true, shoes: YELLOW, socks: WHITE,
      back: function (c) { return puff(0, -44, 97, 15, c); },
      front: function (c) {
        var edge = 'A13 13 0 0 0 -74 -14A17 17 0 0 0 -47 -29A18 18 0 0 0 -16 -34A18 18 0 0 0 16 -34A18 18 0 0 0 47 -29A17 17 0 0 0 74 -14A13 13 0 0 0 88 2';
        return '<path d="M-88 2' + edge + 'C96 -60 50 -98 0 -98C-50 -98 -96 -60 -88 2Z" fill="' + c + '"/>' + line('M-88 2' + edge) + line('M-91 -46C-54 -86 54 -86 91 -46', 20) + line('M-91 -46C-54 -86 54 -86 91 -46', 12, MINT);
      },
      wear: function () { return fill(YELLOW) + shape('M-60 56H-16C-20 88 -22 118 -20 152H-60ZM60 56H16C20 88 22 118 20 152H60Z', PLUM) + at(0, 108, 0, shape('M0 11C-18 -1 -11 -14 0 -6C11 -14 18 -1 0 11Z', CORAL, 3.4)); }
    },
    bao: {
      name: 'Bao', about: 'Clever. Notices the small things.', skin: '#F9D8B4', blush: '#F7A896', hair: '#B9DD84', glasses: true,
      sleeve: CREAM, shortSleeve: true, bottoms: CORAL, shoes: TEAL, socks: WHITE,
      front: function (c) {
        return shape('M-3 -92C-12 -104 -26 -108 -34 -102C-28 -92 -14 -88 -2 -90C-2 -106 8 -118 22 -118C24 -106 14 -94 2 -90', c) + shape('M-92 8C-102 -52 -66 -96 0 -96C66 -96 102 -52 92 8C86 13 78 10 75 2C74 -8 75 -17 73 -26C30 -34 -30 -34 -73 -26C-75 -17 -74 -8 -75 2C-78 10 -86 13 -92 8Z', c) + line('M-62 -58C-54 -70 -42 -77 -30 -80', 3.4);
      },
      wear: function () { return overalls(CREAM, CORAL, '#FBC3BB'); }
    },
    isla: {
      name: 'Isla', about: 'Gentle. Loves plants and animals.', skin: '#FCDCC4', blush: '#F8A89B', hair: '#FFDC7C', freckles: '#E5A083', markAt: [134, -102],
      sleeve: CORAL, bottoms: MINT, skirt: true, shoes: BLUE, socks: WHITE,
      back: function (c) {
        function braid(x) { return dot(x * 84, 44, 17, c) + dot(x * 89, 68, 15, c) + dot(x * 91, 90, 13, c) + shape('M' + x * 91 + ' 104L' + (x * 91 - 11) + ' 124H' + (x * 91 + 11) + 'Z', c) + box(x * 91 - 10, 99, 20, 10, 5, CORAL, 3.4); }
        return braid(-1) + braid(1);
      },
      front: function (c) {
        return shape('M-87 10C-98 -36 -76 -86 0 -88C76 -86 98 -36 87 10C80 0 77 -12 74 -25C46 -25 17 -32 0 -46C-17 -32 -46 -25 -74 -25C-77 -12 -80 0 -87 10Z', c) +
          at(0, 0, -5, shape('M-64 -58C-66 -104 -40 -126 0 -126C40 -126 66 -104 64 -58Z', '#FBE7BE') + shape('M-62 -92C-30 -80 30 -80 62 -92L65 -58H-65Z', PLUM) + shape('M-122 -52C-122 -70 -60 -72 0 -72C60 -72 122 -70 122 -52C122 -38 60 -46 0 -46C-60 -46 -122 -38 -122 -52Z', '#FBE7BE'));
      },
      wear: function () { return overalls(CORAL, MINT, '#CFF2DF'); }
    },
    malik: {
      name: 'Malik', about: 'Sporty. Always plays fair.', skin: '#93624A', blush: '#CB6F55', hair: '#7DB2EC',
      sleeve: ORANGE, bottoms: TEAL, longLegs: true, shoes: WHITE,
      front: function (c) {
        var locs = [[-34, -90, -86, -22], [34, -90, 86, -22], [-24, -96, -62, -40], [24, -96, 62, -40], [-13, -99, -38, -44], [13, -99, 38, -44], [0, -100, -12, -46], [4, -100, 14, -46]];
        return shape('M-87 4C-98 -40 -70 -94 0 -94C70 -94 98 -40 87 4C81 -6 78 -20 76 -34C50 -50 -50 -50 -76 -34C-78 -20 -81 -6 -87 4Z', c) +
          locs.map(function (l, i) {
            var d = 'M' + l[0] + ' ' + l[1] + 'Q' + l[2] * 0.95 + ' ' + (l[1] + 12) + ' ' + l[2] + ' ' + l[3];
            return line(d, 24) + line(d, 16, c) + (i % 3 === 0 ? line('M' + (l[2] - 7) + ' ' + (l[3] - 4) + 'H' + (l[2] + 7), 6, YELLOW) : '');
          }).join('');
      },
      wear: function () { return fill(ORANGE) + shape('M-30 62C-28 78 -14 86 0 86C14 86 28 78 30 62Z', '#EE9A5F') + shape('M-26 146L-20 120H20L26 146Z', '#FCD2AF', 3.4) + line('M-10 86V102M10 86V102', 3.4, WHITE); }
    },
    anya: {
      name: 'Anya', about: 'Artist. Draws on everything.', skin: '#F7CFB0', blush: '#F59E90', hair: '#F9A3B8', hair2: '#93D3F2',
      sleeve: PLUM, bottoms: YELLOW, skirt: true, shoes: TEAL, socks: WHITE,
      front: function (c, kid) {
        var half = 'M0 -92C-76 -92 -106 -36 -97 44C-90 57 -72 55 -65 42C-76 22 -78 0 -74 -25C-46 -25 -17 -36 0 -57Z';
        return shape(half, c) + mirror(shape(half, kid.hair2)) + line('M-44 -70C-56 -62 -64 -52 -68 -40M44 -70C56 -62 64 -52 68 -40', 3.4);
      },
      wear: function () { return fill(PLUM) + at(0, 110, 0, shape(STAR, YELLOW, 3.2), 1.25) + line('M-18 66C-12 78 12 78 18 66', 3.4); }
    },
    tama: {
      name: 'Tama', about: 'Helper. Good at fixing things.', skin: '#BE8058', blush: '#DE7A60', hair: '#79CC9C',
      sleeve: YELLOW, shortSleeve: true, bottoms: CORAL, shoes: BLUE, socks: WHITE,
      back: function (c) { return dot(0, -110, 22, c) + line('M-9 -116C-4 -124 10 -122 10 -112', 3.4); },
      front: function (c) {
        return shape('M-87 6C-98 -40 -70 -91 0 -91C70 -91 98 -40 87 6C81 -4 78 -18 76 -34C50 -54 -50 -54 -76 -34C-78 -18 -81 -4 -87 6Z', c) + line('M-46 -56C-40 -68 -30 -78 -20 -84M46 -56C40 -68 30 -78 20 -84M0 -58V-80', 3.4) + box(-17, -98, 34, 13, 6.5, CORAL, 3.6);
      },
      wear: function () { return fill(YELLOW) + shape('M-60 56H-18C-10 88 -8 118 -8 152H-60ZM60 56H18C10 88 8 118 8 152H60Z', SKY) + box(-37, 116, 19, 18, 4, '#D3ECFC', 3) + box(18, 116, 19, 18, 4, '#D3ECFC', 3); }
    },
    yara: {
      name: 'Yara', about: 'Bold. Tells you the truth, kindly.', skin: '#E2AB7C', blush: '#EB8A74', hair: '#E08CCB',
      sleeve: BLUE, bottoms: ORANGE, shoes: MINT, socks: WHITE, markAt: [138, -78],
      back: function (c) { return puff(-80, 66, 31, 8, c) + puff(80, 66, 31, 8, c) + puff(-88, 22, 32, 8, c) + puff(88, 22, 32, 8, c); },
      front: function (c) {
        return shape('M-88 10A15 15 0 0 1 -99 -16A18 18 0 0 1 -92 -48A19 19 0 0 1 -72 -77A21 21 0 0 1 -38 -96A23 23 0 0 1 2 -102A23 23 0 0 1 41 -95A21 21 0 0 1 74 -75A19 19 0 0 1 93 -46A18 18 0 0 1 99 -14A15 15 0 0 1 88 10A14 14 0 0 1 75 -12A18 18 0 0 1 47 -27A20 20 0 0 1 12 -36A20 20 0 0 1 -14 -54A24 24 0 0 1 -46 -28A18 18 0 0 1 -74 -12A14 14 0 0 1 -88 10Z', c) + line('M-14 -54C-12 -66 -6 -76 4 -82', 3.4) +
          at(-54, -66, -34, shape('M0 0L-19 -12V12ZM0 0L19 -12V12Z', YELLOW, 3.6) + dot(0, 0, 5.5, YELLOW, 3.4));
      },
      wear: function () { return fill(CREAM) + '<path d="M-60 84H60V96H-60ZM-60 108H60V120H-60ZM-60 132H60V144H-60Z" fill="' + BLUE + '"/>' + line('M-18 66C-12 78 12 78 18 66', 3.4); }
    }
  };

  // ---------------------------------------------------------------
  // THE GROWN-UPS. Drawn the same way, but never in KidventureKids.list, so nobody's grandma becomes a pupil.
  // Three dads, three moms, three grandparents and three nurses.
  // ---------------------------------------------------------------
  function beard(c) { // short and fluffy, along the jaw, with a mustache. The cheeks and the mouth stay free.
    return shape('M-87 -2C-91 14 -90 28 -84 38A15 15 0 0 0 -66 58A16 16 0 0 0 -42 74A17 17 0 0 0 -15 83A17 17 0 0 0 15 83A17 17 0 0 0 42 74A16 16 0 0 0 66 58A15 15 0 0 0 84 38C90 28 91 14 87 -2C80 6 77 18 72 30C64 48 46 60 24 62Q0 65 -24 62C-46 60 -64 48 -72 30C-77 18 -80 6 -87 -2Z', c) + shape('M0 33C-7 27 -22 28 -31 40C-20 45 -8 44 0 39C8 44 20 45 31 40C22 28 7 27 0 33Z', c, 3.6);
  }
  var ADULTS = {
    grandma: {
      name: 'Grandma', about: '', skin: '#F9D8B4', blush: '#F7A896', hair: '#E3EBD6', sleeve: PLUM, bottoms: TEAL, skirt: true, shoes: CORAL, socks: WHITE, glasses: true, markAt: [128, -100],
      back: function (c) { return puff(0, -112, 36, 9, c) + line('M-16 -112C-14 -128 14 -128 14 -110', 3.4); },
      front: function (c) { return shape('M-92 14C-104 -44 -70 -97 0 -97C70 -97 104 -44 92 14C82 8 78 -8 74 -24C48 -30 20 -42 0 -62C-20 -42 -48 -30 -74 -24C-78 -8 -82 8 -92 14Z', c) + line('M-52 -68C-60 -60 -66 -52 -69 -42M52 -68C60 -60 66 -52 69 -42M-14 -84Q0 -90 14 -84', 3.4) + line('M-58 52q5 5 11 4M58 52q-5 5 -11 4', 3) + dot(-88, 40, 5, YELLOW, 3) + dot(88, 40, 5, YELLOW, 3); },
      wear: function () { return fill(CREAM) + shape('M-60 56H-16C-20 88 -22 118 -20 152H-60ZM60 56H16C20 88 22 118 20 152H60Z', PLUM) + dot(0, 100, 3.4, INK, 0) + dot(0, 118, 3.4, INK, 0) + '<path d="M-24 66Q0 92 24 66" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-dasharray="1 9" stroke-linecap="round"/>'; }
    },
    dad: {
      name: 'Dad', about: '', skin: '#F7CFB0', blush: '#F59E90', hair: '#4F86C6', sleeve: ORANGE, bottoms: BLUE, longLegs: true, shoes: WOOD_DARK,
      front: function (c) { return shape('M-90 6C-100 -34 -92 -74 -58 -86C-44 -108 30 -116 58 -92C92 -84 100 -34 90 6C82 -6 80 -20 77 -36C46 -34 8 -40 -18 -54C-34 -42 -56 -36 -77 -36C-80 -20 -82 -6 -90 6Z', c) + line('M-20 -78C2 -92 34 -92 50 -76', 3.4) + shape('M0 35C-7 29 -23 30 -33 45C-22 49.5 -9 48.5 0 43C9 48.5 22 49.5 33 45C23 30 7 29 0 35Z', c, 3.6); },
      wear: function () { return fill(ORANGE) + shape('M-20 58L0 84L20 58L28 66L4 92H-4L-28 66Z', CREAM, 3.4) + line('M0 92V146', 3.4) + dot(8, 108, 3, INK, 0) + dot(8, 126, 3, INK, 0); }
    },
    nurse: {
      name: 'Nurse', about: '', skin: '#E8B48A', blush: '#EE957E', hair: '#B9A8E6', sleeve: TEAL, bottoms: TEAL, longLegs: true, shoes: WHITE,
      back: function (c) { return puff(0, -104, 32, 8, c); },
      front: function (c) { return shape('M-88 18C-100 -40 -72 -93 0 -93C72 -93 100 -40 88 18C80 6 77 -10 75 -28C48 -30 16 -40 -10 -58C-26 -42 -50 -32 -75 -28C-77 -10 -80 6 -88 18Z', c) + line('M-14 -80Q4 -86 22 -78', 3.4); },
      wear: function () { return fill(TEAL) + shape('M-20 58L0 86L20 58Z', WHITE, 3.4); }
    },
    // The hole in a beard is where the mouth is
    dadBald: {
      name: 'Dad', about: 'Bald on top, with round glasses. Tells funny jokes.', skin: '#D99F70', blush: '#EE8D72', hair: '#8A6FC8', glasses: true,
      sleeve: MINT, bottoms: PLUM, longLegs: true, shoes: BLUE,
      front: function (c) {
        var side = 'M-89 10C-101 -8 -102 -36 -90 -54C-85 -62 -74 -60 -71 -52C-69 -44 -73 -38 -72 -30C-71 -16 -80 -4 -89 10Z';
        return shape(side, c) + mirror(shape(side, c)) + line('M-91 -34C-93 -26 -92 -18 -90 -12M91 -34C93 -26 92 -18 90 -12', 3.2) + line('M-46 -56C-37 -65 -27 -70 -14 -72', 6, '#F0C39B');
      },
      wear: function () { return fill(MINT) + '<path d="M-60 96H60V108H-60ZM-60 122H60V134H-60Z" fill="' + CREAM + '"/>' + line('M-18 66C-12 78 12 78 18 66', 3.4); }
    },
    dadBeard: {
      name: 'Dad', about: 'A fluffy beard. Loves the garden.', skin: '#FDE0CC', blush: '#F9ABA0', hair: '#FBA968',
      sleeve: CORAL, bottoms: TEAL, longLegs: true, shoes: WOOD_DARK,
      front: function (c) {
        return beard(c) + shape('M-88 6C-98 -20 -98 -52 -82 -70C-78 -92 -52 -106 -30 -102C-14 -120 22 -122 36 -108C62 -112 86 -92 84 -70C98 -52 98 -20 88 6C81 -4 78 -18 76 -34C50 -34 22 -42 4 -58C-14 -42 -46 -32 -76 -34C-78 -18 -81 -4 -88 6Z', c) + line('M4 -58C8 -68 16 -76 28 -80M-54 -76C-46 -84 -38 -88 -28 -88', 3.4);
      },
      wear: function () { return fill(CORAL) + line('M-34 52V156M0 92V156M34 52V156M-64 104H64M-64 130H64', 6, '#FBC3BB') + shape('M-20 58L0 80L20 58L30 66L4 90H-4L-30 66Z', CREAM, 3.4); }
    },
    mom: {
      name: 'Mom', about: 'Long wavy hair. Always has time.', skin: '#FCDCC4', blush: '#F8A89B', hair: '#F2958F',
      sleeve: SKY, bottoms: PLUM, skirt: true, shoes: CORAL, socks: WHITE,
      long: function (c) { return shape('M-84 -20C-112 20 -86 44 -104 78C-114 108 -78 126 -48 112V30H48V112C78 126 114 108 104 78C86 44 112 20 84 -20Z', c) + line('M-80 44C-72 62 -86 78 -78 98M80 44C72 62 86 78 78 98', 3.4); },
      front: function (c) { return shape('M-88 20C-102 -40 -72 -96 6 -96C76 -96 102 -40 88 20C78 6 76 -10 70 -26C40 -26 6 -40 -26 -66C-34 -44 -52 -30 -72 -22C-77 -8 -80 8 -88 20Z', c) + line('M-26 -66C-22 -76 -14 -82 -4 -86', 3.4) + dot(-88, 38, 5, YELLOW, 3) + dot(88, 38, 5, YELLOW, 3); },
      wear: function () { return fill(SKY) + shape('M-26 58Q0 88 26 58Z', '#FCDCC4', 3.4) + dot(-30, 104, 4, WHITE, 0) + dot(0, 116, 4, WHITE, 0) + dot(30, 104, 4, WHITE, 0) + dot(-16, 136, 4, WHITE, 0) + dot(18, 138, 4, WHITE, 0); }
    },
    momCurly: {
      name: 'Mom', about: 'Curly hair and a yellow bow. Sings a lot.', skin: '#A9704F', blush: '#D9785F', hair: '#A892E0', markAt: [144, -86],
      sleeve: YELLOW, bottoms: CORAL, longLegs: true, shoes: WHITE,
      back: function (c) { return puff(0, -34, 100, 13, c) + puff(-78, 28, 28, 8, c) + puff(78, 28, 28, 8, c); },
      front: function (c) {
        var edge = 'A15 15 0 0 0 -72 -16A19 19 0 0 0 -38 -32A21 21 0 0 0 0 -38A21 21 0 0 0 38 -32A19 19 0 0 0 72 -16A15 15 0 0 0 88 6';
        return '<path d="M-88 6' + edge + 'C98 -56 52 -96 0 -96C-52 -96 -98 -56 -88 6Z" fill="' + c + '"/>' + line('M-88 6' + edge) + at(50, -78, 22, shape('M0 0L-22 -13V13ZM0 0L22 -13V13Z', YELLOW, 3.6) + dot(0, 0, 6, YELLOW, 3.4));
      },
      wear: function () { return fill(YELLOW) + shape('M-30 58L0 92L30 58L18 52H-18Z', CREAM, 3.4) + at(0, 122, 0, shape('M0 11C-18 -1 -11 -14 0 -6C11 -14 18 -1 0 11Z', CORAL, 3.4)); }
    },
    momScarf: {
      name: 'Mom', about: 'Wears a mint scarf. Calm and clever.', skin: '#F0C7A0', blush: '#F2A08C', hair: '#A5E3C1', noEars: true, hairUp: -1, glasses: true,
      sleeve: PINK, bottoms: BLUE, longLegs: true, shoes: PLUM,
      back: function (c) { return shape('M-95 -4C-100 -66 -56 -102 0 -102C56 -102 100 -66 95 -4C96 32 88 62 66 82C36 98 -36 98 -66 82C-88 62 -96 32 -95 -4Z', c); },
      front: function (c) {
        return '<path d="M-93 -4C-98 -64 -54 -100 0 -100C54 -100 98 -64 93 -4C94 30 82 56 60 72H-60C-82 56 -94 30 -93 -4ZM-71 8C-71 46 -42 69 0 69C42 69 71 46 71 8C71 -34 42 -53 0 -53C-42 -53 -71 -34 -71 8Z" fill="' + c + '" fill-rule="evenodd"/>' +
          line('M-71 8C-71 -34 -42 -53 0 -53C42 -53 71 -34 71 8C71 46 42 69 0 69C-42 69 -71 46 -71 8Z') + line('M-64 -36C-42 -62 42 -62 64 -36', 7, '#7CCBA0') + line('M58 60C52 76 30 86 8 88', 3.4);
      },
      wear: function () { return fill(PINK) + dot(0, 108, 3.4, INK, 0) + dot(0, 126, 3.4, INK, 0) + shape('M14 118H36V132Q25 142 14 132Z', '#FBD0E2', 3.4); }
    },
    grandpa: {
      name: 'Grandpa', about: 'White moustache and a walking stick. Knows every bird.', skin: '#CF9263', blush: '#E67F66', hair: '#F4F0FA', stick: '#EBC79C',
      sleeve: BLUE, bottoms: ORANGE, longLegs: true, shoes: WOOD_DARK,
      back: function (c) { return puff(-80, -8, 24, 8, c) + puff(80, -8, 24, 8, c); },
      front: function (c) { return shape('M-88 6C-96 -22 -90 -48 -74 -58C-64 -52 -64 -40 -72 -30C-74 -16 -80 -4 -88 6ZM88 6C96 -22 90 -48 74 -58C64 -52 64 -40 72 -30C74 -16 80 -4 88 6Z', c) + line('M-34 -68C-24 -73 -14 -76 -4 -77', 5, '#E6B48C') + shape('M0 34C-8 27 -26 28 -36 44C-24 49 -10 48 0 42C10 48 24 49 36 44C26 28 8 27 0 34Z', c, 3.6); },
      wear: function () { return fill(CREAM) + shape('M-60 56H-14C-16 90 -12 118 -10 152H-60ZM60 56H14C16 90 12 118 10 152H60Z', BLUE) + shape('M0 74L-17 64V84ZM0 74L17 64V84Z', CORAL, 3.4) + dot(0, 74, 5, CORAL, 3.2); }
    },
    nana: {
      name: 'Grandma', about: 'Short lilac hair and a flower. Bakes the best bread.', skin: '#E2AB7C', blush: '#EB8A74', hair: '#D9CDF4',
      sleeve: CORAL, bottoms: BLUE, skirt: true, shoes: TEAL, socks: WHITE,
      back: function (c) { return puff(-74, 14, 30, 8, c) + puff(74, 14, 30, 8, c); },
      front: function (c) {
        return shape('M-88 14A17 17 0 0 1 -98 -16A21 21 0 0 1 -88 -54A25 25 0 0 1 -52 -86A29 29 0 0 1 0 -98A29 29 0 0 1 52 -86A25 25 0 0 1 88 -54A21 21 0 0 1 98 -16A17 17 0 0 1 88 14A15 15 0 0 1 74 -12A22 22 0 0 1 38 -30A24 24 0 0 1 -4 -38A24 24 0 0 1 -42 -30A20 20 0 0 1 -74 -12A15 15 0 0 1 -88 14Z', c) +
          at(-64, -62, 0, [0, 72, 144, 216, 288].map(function (a) { return at(0, 0, a, dot(0, -11, 8, PINK, 3.2)); }).join('') + dot(0, 0, 6.5, YELLOW, 3.2)) + line('M-60 53q5 5 11 4M60 53q-5 5 -11 4', 3);
      },
      wear: function () { return fill(CORAL) + shape('M-44 52C-34 92 -14 108 0 116C14 108 34 92 44 52Z', YELLOW, 3.6) + line('M-24 74C-14 88 14 88 24 74', 3, '#E9BE4F'); }
    },
    nurseBen: {
      name: 'Nurse', about: 'Short blue hair and coral clothes. Very strong.', skin: '#F7CFB0', blush: '#F59E90', hair: '#7DB2EC',
      sleeve: CORAL, bottoms: CORAL, longLegs: true, shoes: WHITE,
      front: function (c) { return shape('M-87 4C-98 -30 -92 -70 -62 -84C-50 -106 -30 -96 -20 -108C-6 -96 12 -114 24 -100C40 -110 52 -96 64 -84C92 -70 98 -30 87 4C81 -6 78 -20 76 -36C48 -46 -48 -46 -76 -36C-78 -20 -81 -6 -87 4Z', c) + line('M-48 -70C-40 -78 -32 -82 -22 -84', 3.4); },
      wear: function () { return fill(CORAL) + shape('M-20 58L0 86L20 58Z', WHITE, 3.4) + box(14, 104, 24, 22, 4, '#FBC3BB', 3.2) + line('M22 104V97', 4, BLUE); }
    },
    nurseJoy: {
      name: 'Nurse', about: 'Two pink puffs and yellow clothes. Laughs a lot.', skin: '#93624A', blush: '#CB6F55', hair: '#F7A3CB', markAt: [140, -80],
      sleeve: YELLOW, bottoms: YELLOW, longLegs: true, shoes: WHITE,
      back: function (c) { return puff(-54, -96, 27, 8, c) + puff(54, -96, 27, 8, c); },
      front: function (c) { return shape('M-87 8C-98 -40 -72 -90 0 -90C72 -90 98 -40 87 8C81 -4 78 -18 75 -32C50 -48 -50 -48 -75 -32C-78 -18 -81 -4 -87 8Z', c) + line('M-30 -46C-28 -60 -36 -74 -46 -80M0 -45V-88M30 -46C28 -60 36 -74 46 -80', 3.4); },
      wear: function () { return fill(YELLOW) + shape('M-20 58L0 86L20 58Z', WHITE, 3.4) + at(26, 112, 0, shape('M0 11C-18 -1 -11 -14 0 -6C11 -14 18 -1 0 11Z', CORAL, 3.4)); }
    }
  };
  var EVERYBODY = Object.assign({}, KIDS, ADULTS);
  function fill(color) { return '<rect x="-62" y="52" width="124" height="104" fill="' + color + '"/>'; }

  // Overalls on top of a shirt
  function overalls(shirt, color, pocket) {
    return fill(shirt) + shape('M-27 92H27V112C36 116 44 118 56 118V152H-56V118C-44 118 -36 116 -27 112Z', color) + shape('M-27 94L-35 64M27 94L35 64', 'none', 13) + line('M-27 94L-35 64M27 94L35 64', 6, color) +
      dot(-26, 97, 4.5, WHITE, 3) + dot(26, 97, 4.5, WHITE, 3) + shape('M-13 114H13V124C13 131 7 133 0 133C-7 133 -13 131 -13 124Z', pocket, 3.2);
  }

  // ---------------------------------------------------------------
  // FEELINGS. look: where the eyes point. mark: the little drawing beside the head.
  // ---------------------------------------------------------------
  var MOODS = {
    smile:     { label: 'Smiling',   look: [0, 0], mouth: 'smile', arms: 'down' },
    happy:     { label: 'Happy',     eyes: 'closed', mouth: 'smile', mark: 'sparkles', arms: 'cheer' },
    excited:   { label: 'Excited',   look: [5, -5], mouth: 'open', brows: 'up', mark: 'rays', arms: 'raise' },
    confused:  { label: 'Confused',  look: [6, -5], mouth: 'small', brows: 'uneven', mark: 'question', arms: 'chin' },
    thinking:  { label: 'Thinking',  look: [6, -8], mouth: 'side', mark: 'thought', arms: 'chin' },
    surprised: { label: 'Surprised', look: [0, 0], pupil: 0.72, mouth: 'gasp', brows: 'up', mark: 'surprise', arms: 'cheer' },
    worried:   { label: 'Worried',   look: [-5, 5], mouth: 'wavy', brows: 'worried', mark: 'sweat', arms: 'hold' },
    sad:       { label: 'Sad',       look: [0, 7], mouth: 'frown', brows: 'worried', mark: 'raincloud', arms: 'down' },
    cross:     { label: 'Cross',     look: [-5, 2], mouth: 'flat', brows: 'cross', mark: 'scribble', arms: 'hips' },
    bored:     { label: 'Bored',     look: [0, 6], eyes: 'half', mouth: 'flat', mark: 'dots', arms: 'chin' },
    proud:     { label: 'Proud',     look: [0, -2], mouth: 'grin', brows: 'up', mark: 'star', arms: 'hips' }
  };

  var MOUTHS = {
    smile: function () { return line('M-10 41Q0 51 10 41', 4); },
    side: function () { return line('M-3 44Q6 48 13 40', 4); },
    small: function () { return shape('M-6 45C-6 38 7 38 7 45C7 51 -6 51 -6 45Z', '#B5566A', 3.6); },
    gasp: function () { return shape('M-9 47C-9 35 9 35 9 47C9 60 -9 60 -9 47Z', '#B5566A', 3.8); },
    open: function () { return shape('M-15 38Q0 43 15 38C15 52 9 59 0 59C-9 59 -15 52 -15 38Z', '#B5566A', 3.8) + '<path d="M-8 53Q0 47 8 53Q5 57 0 57Q-5 57 -8 53Z" fill="#F9A9B4"/>'; },
    grin: function () { return shape('M-16 39Q0 44 16 39C15 49 9 54 0 54C-9 54 -15 49 -16 39Z', WHITE, 3.8); },
    frown: function () { return line('M-9 49Q0 40 9 49', 4); },
    flat: function () { return line('M-9 47Q0 43 9 47', 4); },
    wavy: function () { return line('M-12 46Q-8 41 -4 46T4 46T12 45', 3.8); }
  };
  var BROWS = {
    up: 'M-46 -29Q-36 -37 -25 -32M46 -29Q36 -37 25 -32',
    uneven: 'M-47 -23Q-37 -30 -25 -26M24 -33Q36 -39 47 -30',
    worried: 'M-48 -21Q-38 -24 -26 -31M48 -21Q38 -24 26 -31',
    cross: 'M-48 -31L-22 -19M48 -31L22 -19'
  };
  var SPARK = 'M0 -15Q2.5 -2.5 13 0Q2.5 2.5 0 15Q-2.5 2.5 -13 0Q-2.5 -2.5 0 -15Z';
  function ray(x, y, turn) { return at(x, y, turn, box(-5, -13, 10, 26, 5, YELLOW, 3.4)); }
  var MARKS = { // 0,0 is up and to the right of the head
    sparkles: function () { return at(4, -4, 0, shape(SPARK, YELLOW, 3.4), 1.25) + at(-10, 32, 0, shape(SPARK, YELLOW, 4), 0.75); },
    rays: function () { return ray(-12, -16, 14) + ray(11, 2, 44) + ray(22, 30, 74); },
    question: function () { return line('M-12 -14C-12 -32 16 -32 16 -14C16 -3 2 -4 2 9', 14) + dot(2, 27, 7, INK, 0) + line('M-12 -14C-12 -32 16 -32 16 -14C16 -3 2 -4 2 9', 6.5, YELLOW) + dot(2, 27, 3.4, YELLOW, 0); },
    surprise: function () { return shape('M-9 -30H11L6 6H-4Z', CORAL, 4) + dot(1, 22, 7, CORAL, 4); },
    thought: function () { return dot(-22, 28, 4.5, WHITE, 3.4) + dot(-9, 14, 7, WHITE, 3.4) + shape('M-8 -6A12 12 0 0 1 -4 -28A17 17 0 0 1 28 -30A13 13 0 0 1 32 -6Z', WHITE, 3.6); },
    sweat: function () { return shape('M-12 -14C-24 4 -23 18 -12 18C-1 18 0 4 -12 -14Z', SKY, 3.6) + at(12, 14, 0, shape('M0 -12C-9 3 -8 11 0 11C8 11 9 3 0 -12Z', SKY, 3.6)); },
    raincloud: function () { return shape('M-18 0A12 12 0 0 1 -14 -22A17 17 0 0 1 18 -24A13 13 0 0 1 22 0Z', '#C9D6EC', 3.6) + line('M-10 10L-13 19M3 10L0 19M16 10L13 19', 4.5, '#7FB4E8'); },
    scribble: function () { return line('M-16 2C-26 -18 6 -30 8 -10C10 6 -12 4 -8 -8C-4 -22 26 -20 24 0C22 12 10 14 4 10', 4.2); },
    dots: function () { return dot(-16, 6, 6, WHITE, 3.6) + dot(3, 0, 6, WHITE, 3.6) + dot(22, -6, 6, WHITE, 3.6); },
    star: function () { return at(0, -2, 10, shape(STAR, YELLOW, 3.4), 1.3); }
  };

  // ---------------------------------------------------------------
  // ARMS. Each arm goes from the shoulder to a small round hand.
  // ---------------------------------------------------------------
  var ARMS = {
    down:  { left: ['M-38 86Q-64 104 -60 130', -60, 134], right: ['M38 86Q64 104 60 130', 60, 134] },
    raise: { left: ['M-38 86Q-64 104 -60 130', -60, 134], right: ['M38 88Q96 92 113 38', 115, 28] },
    wave:  { left: ['M-38 86Q-64 104 -60 130', -60, 134], right: ['M38 88Q100 108 114 62', 116, 54] },
    chin:  { left: ['M-38 88Q-92 128 -36 82', -28, 73], right: ['M38 86Q66 112 30 122', 22, 123] },
    cheer: { left: ['M-38 88Q-76 116 -48 86', -44, 82], right: ['M38 88Q76 116 48 86', 44, 82] },
    hold:  { left: ['M-38 86Q-62 112 -18 116', -10, 114], right: ['M38 86Q62 112 18 116', 10, 116] },
    hips:  { left: ['M-38 86Q-90 104 -50 128', -46, 130], right: ['M38 86Q90 104 50 128', 46, 130] }
  };
  // Arms for somebody with a sore arm or leg, or with a baby. They are not in KidventureKids.arms.
  var CARE_ARMS = {
    sore:  { left: ['M-38 86Q-70 102 -70 128', -70, 135], right: ['M38 86Q60 122 -26 121', -38, 121] },
    cradle: { left: ['M-38 87Q-59 97 -49 110Q-46 112 8 110', 21, 110], right: ['M38 86Q64 104 60 130', 60, 134] },
    sling: { left: ['M-38 86Q-74 116 -10 120', 2, 119], right: ['M38 86Q64 104 60 130', 60, 134] },
    carry: { left: ['M-38 86Q-72 112 -46 118', -36, 119], right: ['M38 86Q72 112 46 118', 36, 119] },
    show:  { left: ['M-38 86Q-62 112 -18 116', -10, 118], right: ['M38 88Q96 100 104 56', 105, 46] },
    leg:   { left: ['M-38 86Q-70 116 -40 146', -33, 153], right: ['M38 86Q64 104 60 130', 60, 134] }
  };
  // The same arms, resting on a desk
  var DESK_ARMS = {
    down:  { left: ['M-40 90Q-78 112 -50 128', -44, 129], right: ['M40 90Q78 112 50 128', 44, 129] },
    raise: { left: ['M-40 90Q-78 112 -50 128', -44, 129], right: ARMS.raise.right },
    wave:  { left: ['M-40 90Q-78 112 -50 128', -44, 129], right: ARMS.wave.right },
    chin:  { left: ['M-40 92Q-86 136 -36 84', -28, 74], right: ['M40 90Q78 112 50 128', 44, 129] },
    cheer: ARMS.cheer,
    hold:  { left: ['M-40 90Q-72 116 -20 122', -11, 121], right: ['M40 90Q72 116 20 122', 11, 123] },
    hips:  { left: ['M-40 90Q-84 118 -34 122', -24, 121], right: ['M40 90Q84 118 34 122', 24, 124] }
  };

  // The outline has a flat end at the shoulder, so the sleeve joins the shirt
  function sleeve(d, color, width) {
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (width + 8) + '" stroke-linejoin="round"/>' + line(d, width, color);
  }
  function drawArm(kid, arm, long) { // long: long sleeves for everybody, for a sling or a cast
    var hand = dot(arm[1], arm[2], 14, kid.skin);
    if (!kid.shortSleeve || long) return sleeve(arm[0], kid.sleeve, 20) + hand;
    // Short sleeve: a bare arm with only the first part covered
    var c = arm[0].match(/-?\d+/g).map(Number), x = c[2] - c[0], y = c[3] - c[1], length = Math.hypot(x, y);
    x /= length; y /= length;
    function point(along, across) { return (c[0] + x * along - y * across).toFixed(1) + ' ' + (c[1] + y * along + x * across).toFixed(1); }
    var cuff = 'L' + point(22, 15) + 'Q' + point(27, 0) + ' ' + point(22, -15);
    return sleeve(arm[0], kid.skin, 17) + hand +
      '<path d="M' + point(-7, 11) + cuff + 'L' + point(-7, -11) + 'Z" fill="' + kid.sleeve + '"/>' + line('M' + point(0, 13) + cuff + 'L' + point(0, -13));
  }

  function drawHead(kid, mood) {
    var look = mood.look || [0, 0], turn = look[0] * 0.5, size = 15.5 * (mood.pupil || 1);
    function ear(side) { return dot(side * 88, 18, 15, kid.skin) + line('M' + side * 95 + ' 11Q' + side * 86 + ' 15 ' + side * 91 + ' 24', 3.2); }
    function eye(x) {
      if (mood.eyes === 'closed') return line('M' + (x - 17) + ' 10Q' + x + ' -13 ' + (x + 17) + ' 10', 5);
      var px = x + look[0], py = 6 + look[1];
      return dot(x, 6, 25, WHITE) + dot(px, py, size, INK, 0) + dot(px - 5.5, py - 6, size * 0.36, WHITE, 0) + dot(px + 5.5, py + 6, size * 0.17, WHITE, 0) + (mood.eyes === 'half' ? shape('M' + (x - 25) + ' 5A25 25 0 0 1 ' + (x + 25) + ' 5Z', kid.skin) : '');
    }
    return (kid.back ? kid.back(kid.hair) : '') + (kid.noEars ? '' : ear(-1) + ear(1)) +
      shape('M-84 -4C-84 -58 -46 -84 0 -84C46 -84 84 -58 84 -4C84 46 46 70 0 70C-46 70 -84 46 -84 -4Z', kid.skin) +
      '<g transform="translate(' + turn + ' 5)"><ellipse cx="-50" cy="39" rx="12" ry="8" fill="' + kid.blush + '" opacity=".75"/><ellipse cx="50" cy="39" rx="12" ry="8" fill="' + kid.blush + '" opacity=".75"/>' +
      eye(-34) + eye(34) + (kid.freckles ? [[-52, 34], [-43, 39], [-55, 43], [52, 34], [43, 39], [55, 43]].map(function (f) { return dot(f[0], f[1], 2.2, kid.freckles, 0); }).join('') : '') + '<ellipse cx="' + turn + '" cy="27" rx="5.5" ry="4" fill="#C9685A"/>' + MOUTHS[mood.mouth]() + (kid.glasses ? '<g fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"><circle cx="-34" cy="6" r="29"/><circle cx="34" cy="6" r="29"/><path d="M-5 3Q0 0 5 3M-63 2L-76 -2M63 2L76 -2"/></g>' : '') + '</g>' +
      at(0, kid.hairUp || -5, 0, kid.front(kid.hair, kid)) + (mood.brows ? '<g transform="translate(' + turn + ' 7)">' + line(BROWS[mood.brows], 4.6) + '</g>' : '');
  }

  function drawLegs(kid) {
    function leg(side) {
      return (kid.longLegs ? '' : box(side * 21 - 11, 146, 22, 34, 6, kid.skin) + box(side * 21 - 11, 172, 22, 16, 5, kid.socks)) +
        shape('M' + (side * 21 - 17) + ' 198C' + (side * 21 - 19) + ' 180 ' + (side * 21 - 12) + ' 178 ' + side * 21 + ' 180C' + (side * 21 + 12) + ' 178 ' + (side * 21 + 19) + ' 180 ' + (side * 21 + 17) + ' 198Z', kid.shoes);
    }
    return (kid.longLegs ? shape('M-45 134H45L41 186H5L0 160L-5 186H-41Z', kid.bottoms) + leg(-1) + leg(1) : leg(-1) + leg(1)) + (kid.longLegs ? '' : kid.skirt ? shape('M-44 136H44L54 164Q0 174 -54 164Z', kid.bottoms) : shape('M-45 134H45L43 163H5L0 154L-5 163H-43Z', kid.bottoms));
  }

  var count = 0;
  function drawBody(kid) {
    var id = 'kid-body-' + (++count), d = 'M-34 60C-46 74 -48 110 -46 146Q0 152 46 146C48 110 46 74 34 60Z';
    return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + kid.wear() + '</g>' + shape(d, 'none');
  }

  function drawDesk(front) {
    if (!front) return box(-92, 150, 16, 66, 6, WOOD_DARK) + box(76, 150, 16, 66, 6, WOOD_DARK) + shape('M-88 156V96C-88 78 -78 70 -62 70H62C78 70 88 78 88 96V156Z', WOOD_DARK);
    return box(-122, 158, 22, 78, 8, WOOD) + box(100, 158, 22, 78, 8, WOOD) + box(-116, 148, 232, 24, 8, WOOD_DARK) + box(-138, 128, 276, 28, 14, WOOD);
  }
  function openBook(x, y) {
    return at(x, y, 0, shape('M-58 15L-48 -13Q-22 -21 0 -10Q22 -21 48 -13L58 15Q26 7 0 17Q-26 7 -58 15Z', WHITE) + line('M0 -10V16M-40 -5Q-24 -9 -11 -4M40 -5Q24 -9 11 -4M-43 4Q-26 0 -12 5M43 4Q26 0 12 5', 2.6));
  }

  var VIEWS = { stand: [-190, -160, 380, 372], desk: [-190, -160, 380, 410], face: [-196.179, -160, 392.358, 254] };

  // The drawing only, so a scene can place it inside its own svg
  function draw(id, options) {
    var kid = EVERYBODY[id], o = options || {}, mood = MOODS[o.mood] || MOODS.smile, desk = o.place === 'desk';
    if (!kid) return '';
    var tilt = mood.look && mood.look[0] ? (mood.look[0] > 0 ? 4 : -4) : 0;
    function turned(art) { return '<g transform="rotate(' + tilt + ' 0 60)">' + art + '</g>'; }
    var head = '<g class="kid-head">' + turned(drawHead(kid, mood)) + '</g>', longHair = kid.long ? turned(kid.long(kid.hair)) : '';
    var mark = mood.mark && o.mark !== false ? '<g class="kid-mark">' + at((kid.markAt || [116, -84])[0], (kid.markAt || [116, -84])[1], 0, MARKS[mood.mark]()) + '</g>' : '';
    if (o.place === 'face') return longHair + head + mark;
    var arms = (desk ? DESK_ARMS : ARMS)[o.arms] || (!desk && CARE_ARMS[o.arms]) || (desk ? DESK_ARMS : ARMS)[mood.arms];
    var both = '<g class="kid-arm-left">' + drawArm(kid, arms.left, o.sleeves === 'long') + '</g><g class="kid-arm-right">' + drawArm(kid, arms.right, o.sleeves === 'long') + '</g>';
    var shadow = '<ellipse cx="0" cy="' + (desk ? 236 : 198) + '" rx="' + (desk ? 146 : 66) + '" ry="9" fill="' + INK + '" opacity=".13"/>';
    if (desk) return shadow + drawDesk(false) + '<g transform="translate(0 30)">' + drawLegs(kid) + '</g>' + longHair + drawBody(kid) + head + drawDesk(true) + openBook(0, 126) + both + mark;
    var stick = kid.stick && arms.right[1] === 60 ? line('M64 196V122Q64 106 78 106Q88 106 88 116', 13) + line('M64 196V122Q64 106 78 106Q88 106 88 116', 6, kid.stick) : '';
    return shadow + longHair + drawLegs(kid) + drawBody(kid) + head + stick + both + mark;
  }

  function svg(id, options) {
    var o = options || {}, kid = EVERYBODY[id], mood = MOODS[o.mood] || MOODS.smile;
    if (!kid) return '';
    return '<svg class="' + (o.className || 'kidventure-kid') + '" viewBox="' + (VIEWS[o.place] || VIEWS.stand).join(' ') + '" role="img" aria-label="' + kid.name + ', ' + mood.label.toLowerCase() + '" xmlns="http://www.w3.org/2000/svg">' + draw(id, o) + '</svg>';
  }


  // Anya's baby brother
  function baby(hands, legs) {
    var SKIN = '#F7CFB0', SUIT = '#FFE08A';
    function arm(s) { var h = hands[s < 0 ? 0 : 1], d = 'M' + s * 32 + ' 62Q' + s * 58 + ' 74 ' + h[0] + ' ' + h[1]; return line(d, 31) + line(d, 22, SUIT) + dot(h[0], h[1], 14, SKIN); }
    return box(-37, 118, 33, legs || 50, 15, SUIT) + box(4, 118, 33, legs || 50, 15, SUIT) + shape('M-32 40Q-48 92 -40 134Q0 150 40 134Q48 92 32 40Z', SUIT) + line('M0 60V138', 3.4) + dot(9, 78, 3.6, WHITE, 3) + dot(9, 98, 3.6, WHITE, 3) + arm(-1) + arm(1) +
      dot(-55, 6, 12, SKIN) + dot(55, 6, 12, SKIN) + shape('M-55 0C-55 -38 -30 -54 0 -54C30 -54 55 -38 55 0C55 34 30 50 0 50C-30 50 -55 34 -55 0Z', SKIN) + line('M-2 -53Q-16 -76 4 -78Q20 -76 11 -63', 8) + line('M-2 -53Q-16 -76 4 -78Q20 -76 11 -63', 2.4, '#93D3F2') +
      line('M-36 -16L-18 -10M36 -16L18 -10M-34 4Q-25 -6 -15 4M34 4Q25 -6 15 4', 5) + dot(-37, 20, 8, '#F59E90', 0) + dot(37, 20, 8, '#F59E90', 0) + shape('M-17 18Q0 8 17 18Q20 42 0 42Q-20 42 -17 18Z', '#A8506A') + '<path d="M-9 38Q0 28 9 38Q0 42 -9 38Z" fill="#F59E90"/>' +
      shape('M-46 14C-54 26 -53 34 -46 34C-39 34 -38 26 -46 14Z', SKY, 3) + shape('M46 14C54 26 53 34 46 34C39 34 38 26 46 14Z', SKY, 3);
  }
  function crying(who) { var by = EVERYBODY[who] || ADULTS.nurse; // the baby in somebody's arms, looking out
    var ARM = 'M-38 86Q-86 116 -56 138Q-42 148 -18 146M38 86Q86 116 56 138Q42 148 18 146';
    return at(0, 108, 0, baby([[-36, 84], [36, 84]], 34).replace(/stroke-width="([\d.]+)"/g, function (m, w) { return 'stroke-width="' + (w * 1.7).toFixed(1) + '"'; }), 0.46) + '<path d="' + ARM + '" fill="none" stroke="' + INK + '" stroke-width="28"/>' + line(ARM, 20, by.sleeve) + dot(-14, 146, 13, by.skin, 4) + dot(14, 146, 13, by.skin, 4);
  }

  root.KidventureKids = {
    crying: crying,
    look: function (id) { var k = EVERYBODY[id]; return { skin: k.skin, sleeve: k.sleeve, bareLegs: !k.longLegs }; },
    blushes: Object.keys(EVERYBODY).map(function (id) { return EVERYBODY[id].blush; }),
    list: Object.keys(KIDS).map(function (id) { return { id: id, name: KIDS[id].name, about: KIDS[id].about }; }),
    adults: Object.keys(ADULTS).map(function (id) { return { id: id, name: ADULTS[id].name, about: ADULTS[id].about }; }),
    moods: Object.keys(MOODS).map(function (id) { return { id: id, label: MOODS[id].label }; }),
    arms: Object.keys(ARMS),
    draw: draw,
    svg: svg
  };
})(typeof window !== 'undefined' ? window : this);
