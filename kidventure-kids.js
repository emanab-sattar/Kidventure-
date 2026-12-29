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
      name: 'Adam', about: 'Curious. Always asks why.', skin: '#FAD9BD', blush: '#F9B0A2', hair: '#8FC0F5',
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
  function beard(c) { // short and fluffy, along the jaw, and no mustache. The cheeks and the mouth stay free.
    return shape('M-87 -2C-91 14 -90 28 -84 38A15 15 0 0 0 -66 58A16 16 0 0 0 -42 74A17 17 0 0 0 -15 81A17 17 0 0 0 15 81A17 17 0 0 0 42 74A16 16 0 0 0 66 58A15 15 0 0 0 84 38C90 28 91 14 87 -2C80 6 77 18 72 30C64 48 46 60 24 62Q0 65 -24 62C-46 60 -64 48 -72 30C-77 18 -80 6 -87 -2Z', c);
  }
  // Short hair around the back of the head, for people who are bald on top
  function horseshoe(c) { var d = 'M-64 -46C-88 -50 -101 -24 -99 4C-98 28 -92 46 -76 52L-56 40V-40Z'; return shape(d, c) + mirror(shape(d, c)); }
  // One thick braid from the head down to the chest
  function braid(x, y, parts, c, tie) { var out = ''; for (var i = parts - 1; i >= 0; i--) out += shape('M' + (x - 15 + i) + ' ' + (y + i * 17) + 'Q' + x + ' ' + (y - 12 + i * 17) + ' ' + (x + 15 - i) + ' ' + (y + i * 17) + 'Q' + (x + 15 - i) + ' ' + (y + 17 + i * 17) + ' ' + x + ' ' + (y + 23 + i * 17) + 'Q' + (x - 15 + i) + ' ' + (y + 17 + i * 17) + ' ' + (x - 15 + i) + ' ' + (y + i * 17) + 'Z', c, 3.6); var e = y + parts * 17 + 4; return shape('M' + (x - 6) + ' ' + (e + 2) + 'L' + (x - 9) + ' ' + (e + 20) + 'Q' + x + ' ' + (e + 27) + ' ' + (x + 9) + ' ' + (e + 20) + 'L' + (x + 6) + ' ' + (e + 2) + 'Z', c, 3.6) + out + box(x - 9, e - 4, 18, 10, 4, tie, 3.2); }
  // Thin light threads that stay inside a shape
  var nets = 0;
  function net(d, lines, c, o, w) { var id = 'kid-net' + (++nets); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')" opacity="' + o + '">' + line(lines, w, c) + '</g>'; }
  // A plain T-shirt with a round neck. The three cooks wear it, an apron goes on top (see the option apron)
  function tee(kid, color, rib, shade) {
    return fill(color) + '<path d="M36 100C38 118 37 136 32 160H64V96Z" fill="' + shade + '"/>' + shape('M-31 56Q0 100 31 56Z', rib, 3.2) + '<path d="M-23 56Q0 84 23 56Z" fill="' + kid.skin + '"/>' + line('M-23 56Q0 84 23 56', 3) + line('M-50 139Q0 145 50 139', 2.4, rib);
  }
  var ADULTS = {
    // ---- THE RESTAURANT KITCHEN
    cookNico: {
      name: 'Nico', about: 'Cooks in the dinner kitchen. Blond hair under a soft blue checked cap. Works hard and forgets to ask for help.', skin: '#FDE0CC', blush: '#F9ABA0', hair: '#F6CE73', freckles: '#E5A083', markAt: [140, -84],
      sleeve: '#A9D9FA', shortSleeve: true, tee: '#82BFEA', bottoms: '#7D93C9', longLegs: true, shoes: '#F9B27C',
      front: function (c, kid, bare) { // bare: another hat goes on top, so only the hair
        if (bare) return shape('M-88 12C-101 -40 -76 -95 0 -95C76 -95 101 -40 88 12C82 2 78 -10 76 -22C66 -16 56 -18 48 -26C40 -16 26 -14 14 -26C4 -14 -12 -14 -20 -26C-30 -16 -44 -14 -52 -24C-58 -16 -66 -16 -76 -20C-78 -8 -82 2 -88 12Z', c);
        var cap = 'M-88 -38C-102 -88 -60 -116 0 -116C60 -116 102 -88 88 -38Q0 -66 -88 -38Z', g = '', x; for (x = -120; x <= 120; x += 30) g += 'M' + x + ' -130L' + x * .92 + ' -20M-120 ' + (x / 1.6 - 60) + 'Q0 ' + (x / 1.6 - 88) + ' 120 ' + (x / 1.6 - 60);
        return shape('M-88 12C-98 -10 -96 -34 -86 -50H86C96 -34 98 -10 88 12C82 2 78 -10 76 -22C66 -16 56 -18 48 -26C40 -16 26 -14 14 -26C4 -14 -12 -14 -20 -26C-30 -16 -44 -14 -52 -24C-58 -16 -66 -16 -76 -20C-78 -8 -82 2 -88 12Z', c) + shape(cap, '#8FB1EE') + net(cap, g, '#C9DBFA', .9, 6) + shape(cap, 'none') + shape('M-90 -34Q0 -64 90 -34L88 -52Q0 -82 -88 -52Z', '#6F95DB') + line('M-70 -55Q-40 -63 -14 -65', 3.4, '#A9C4F5');
      },
      wear: function () { return tee(this, '#A9D9FA', '#82BFEA', '#97CDF3'); }
    },
    cookAmara: {
      name: 'Amara', about: 'Cooks in the dinner kitchen. A golden braid lies around her head like a crown. Quick hands, big laugh.', skin: '#855845', blush: '#C4694F', hair: '#F2C04F', markAt: [142, -78],
      sleeve: '#C9BBF0', shortSleeve: true, tee: '#A794DE', bottoms: '#6FBFB6', longLegs: true, shoes: '#F59A90',
      front: function (c, kid, bare) { // bare: a hat goes on top, so the braid only shows beside it
        var out = shape('M-88 8C-99 -40 -72 -92 0 -92C72 -92 99 -40 88 8C82 -4 78 -16 75 -30Q36 -36 0 -56Q-36 -36 -75 -30C-78 -16 -82 -4 -88 8Z', c) + line('M0 -58V-70M-34 -44Q-38 -54 -46 -60M34 -44Q38 -54 46 -60', 3), i;
        for (i = 0; i < 11; i++) { if (bare && i > 0 && i < 10) continue; var t = (-172 + i * 16.4) * Math.PI / 180; out += at(Math.cos(t) * 89, -22 + Math.sin(t) * 78, -172 + i * 16.4 + 90, shape('M-17 6C-17 -12 2 -17 15 -11C19 2 4 15 -9 14C-15 13 -17 10 -17 6Z', i % 2 ? c : '#F8D274', 3.4)); }
        return out + dot(-88, 40, 7, '#F59A90', 3) + dot(88, 40, 7, '#F59A90', 3);
      },
      wear: function () { return tee(this, '#C9BBF0', '#A794DE', '#BAAAE8'); }
    },
    cookKenji: {
      name: 'Kenji', about: 'Cooks in the dinner kitchen. Dark blue hair, round glasses and a small white paper cap. Calm and exact.', skin: '#F0C7A0', blush: '#F2A08C', hair: '#6374B8', glasses: true, markAt: [140, -84],
      sleeve: '#FFFDF8', shortSleeve: true, tee: '#A5E3C1', bottoms: '#F59A90', longLegs: true, shoes: '#8FB1EE',
      front: function (c, kid, bare) {
        return shape('M-88 16C-100 -36 -78 -94 0 -94C78 -94 100 -36 88 16C81 8 78 -10 76 -30C60 -28 46 -32 36 -42C16 -28 -20 -22 -76 -28C-78 -10 -81 8 -88 16Z', c) + line('M36 -42Q40 -50 48 -56M-54 -34Q-46 -44 -36 -50', 3) + (bare ? '' :
          at(0, 0, -3, shape('M-74 -58L-60 -112Q0 -96 60 -112L74 -58Q0 -82 -74 -58Z', WHITE) + '<path d="M22 -100L58 -109L71 -61Q48 -70 26 -73Z" fill="#E3E9F5"/>' + line('M-69 -72Q0 -94 69 -72', 7, '#F59A90') + shape('M-74 -58L-60 -112Q0 -96 60 -112L74 -58Q0 -82 -74 -58Z', 'none')));
      },
      wear: function () { return tee(this, '#FFFDF8', '#A5E3C1', '#EEEAF6'); }
    },
    cookPaloma: {
      name: 'Paloma', about: 'Cooks with Chef Marco. Pink hair with a low side bun in a puffy hair net, and a coral jacket.', skin: '#D9A074', blush: '#EE8D72', hair: '#E0708A', markAt: [140, -80],
      sleeve: '#F59A90', bottoms: '#7D93C9', longLegs: true, shoes: '#FFFFFF',
      back: function (c) { return shape('M58 34C74 14 112 24 110 54C108 82 70 86 58 64Z', c) + line('M74 42C84 36 95 40 98 52M78 66C86 69 93 66 97 60', 3) + line('M62 34Q72 48 63 66', 13) + line('M62 34Q72 48 63 66', 6, WHITE); },
      front: function (c) { // the side sweep shows in front. The net is a thin bubble around the rest, with small folds at the band
        var cap = 'M-88 -30C-106 -74 -68 -109 0 -109C68 -109 106 -74 88 -30Q0 -84 -88 -30Z', g = '', x, folds = [[-58, -51, -8, -13], [-36, -59, -5, -14], [-13, -64, -2, -14], [11, -64, 2, -14], [34, -59, 5, -14], [56, -50, 8, -13]];
        for (x = -240; x <= 240; x += 19) g += 'M' + x + ' -112Q' + (x + 50) + ' -66 ' + (x + 76) + ' 0M' + x + ' -112Q' + (x - 50) + ' -66 ' + (x - 76) + ' 0';
        return shape('M-86 14C-98 -14 -94 -34 -84 -48H84C96 -34 98 -8 87 16C80 6 78 -8 74 -18C38 -8 -6 -14 -42 -44C-50 -32 -60 -26 -74 -22C-77 -8 -79 2 -86 14Z', c) + line('M-14 -36C10 -24 40 -22 66 -30', 3) +
          shape(cap, '#F6F9FD') + '<path d="M-82 -30C-97 -70 -62 -101 0 -101C62 -101 97 -70 82 -30Q0 -84 -82 -30Z" fill="' + c + '"/>' + line('M-52 -64C-46 -78 -34 -88 -18 -92', 7, '#F2A0B3') + net(cap, g, '#8E2F4B', .42, 1.7) + shape(cap, 'none') +
          folds.map(function (f) { return line('M' + f[0] + ' ' + f[1] + 'l' + f[2] + ' ' + f[3], 2.8); }).join('') + line('M-88 -32Q0 -84 88 -32', 15) + line('M-88 -32Q0 -84 88 -32', 7.5, WHITE) + dot(-88, 38, 5, YELLOW, 3) + dot(88, 38, 5, YELLOW, 3);
      },
      wear: function () { return fill('#F59A90') + shape('M-22 56L0 78L22 56L30 62L4 90H-4L-30 62Z', WHITE, 3.2) + dot(-14, 84, 3, WHITE, 2.4) + dot(14, 84, 3, WHITE, 2.4) + shape('M-52 100H52V154H-52Z', WHITE, 3.6) + line('M-52 106H52', 5, MINT) + box(-17, 118, 34, 20, 5, '#EAF7F0', 3); }
    },
    grandma: {
      name: 'Grandma', about: 'Silver bun and round glasses. Tells the best stories.', skin: '#F9D8B4', blush: '#F7A896', hair: '#E3EBD6', sleeve: PLUM, bottoms: TEAL, skirt: true, shoes: CORAL, socks: WHITE, glasses: true, markAt: [128, -100],
      back: function (c) { return puff(0, -112, 36, 9, c) + line('M-16 -112C-14 -128 14 -128 14 -110', 3.4); },
      front: function (c) { return shape('M-92 14C-104 -44 -70 -97 0 -97C70 -97 104 -44 92 14C82 8 78 -8 74 -24C48 -30 20 -42 0 -62C-20 -42 -48 -30 -74 -24C-78 -8 -82 8 -92 14Z', c) + line('M-52 -68C-60 -60 -66 -52 -69 -42M52 -68C60 -60 66 -52 69 -42M-14 -84Q0 -90 14 -84', 3.4) + line('M-58 52q5 5 11 4M58 52q-5 5 -11 4', 3) + dot(-88, 40, 5, YELLOW, 3) + dot(88, 40, 5, YELLOW, 3); },
      wear: function () { return fill(CREAM) + shape('M-60 56H-16C-20 88 -22 118 -20 152H-60ZM60 56H16C20 88 22 118 20 152H60Z', PLUM) + dot(0, 100, 3.4, INK, 0) + dot(0, 118, 3.4, INK, 0) + '<path d="M-24 66Q0 92 24 66" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-dasharray="1 9" stroke-linecap="round"/>'; }
    },
    dad: {
      name: 'Dad', about: 'Short blue hair and an orange shirt. Always helps.', skin: '#F7CFB0', blush: '#F59E90', hair: '#4F86C6', sleeve: ORANGE, bottoms: BLUE, longLegs: true, shoes: WOOD_DARK,
      front: function (c) { return shape('M-90 6C-100 -34 -92 -74 -58 -86C-44 -108 30 -116 58 -92C92 -84 100 -34 90 6C82 -6 80 -20 77 -36C46 -34 8 -40 -18 -54C-34 -42 -56 -36 -77 -36C-80 -20 -82 -6 -90 6Z', c) + line('M-20 -78C2 -92 34 -92 50 -76', 3.4); },
      wear: function () { return fill(ORANGE) + shape('M-20 58L0 84L20 58L28 66L4 92H-4L-28 66Z', CREAM, 3.4) + line('M0 92V146', 3.4) + dot(8, 108, 3, INK, 0) + dot(8, 126, 3, INK, 0); }
    },
    nurse: {
      name: 'Nurse', about: 'Lilac bun and teal clothes. Calm and kind.', skin: '#E8B48A', blush: '#EE957E', hair: '#B9A8E6', sleeve: TEAL, bottoms: TEAL, longLegs: true, shoes: WHITE,
      back: function (c) { return puff(0, -104, 32, 8, c); },
      front: function (c) { return shape('M-88 18C-100 -40 -72 -93 0 -93C72 -93 100 -40 88 18C80 6 77 -10 75 -28C48 -30 16 -40 -10 -58C-26 -42 -50 -32 -75 -28C-77 -10 -80 6 -88 18Z', c) + line('M-14 -80Q4 -86 22 -78', 3.4); },
      wear: function () { return fill(TEAL) + shape('M-20 58L0 86L20 58Z', WHITE, 3.4); }
    },
    // The hole in a beard is where the mouth is
    dadBald: {
      name: 'Dad', about: 'Bald on top, with round glasses. Tells funny jokes.', skin: '#D99F70', blush: '#EE8D72', hair: '#8A6FC8', glasses: true,
      sleeve: MINT, bottoms: PLUM, longLegs: true, shoes: BLUE,
      back: function (c) { return horseshoe(c); },
      front: function () { return line('M-44 -58C-36 -66 -27 -70 -16 -72', 6, '#F0C39B'); },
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
    maya: {
      name: 'Maya', about: 'Cannot eat nuts, and says so. Two long braids and a dress with lemons.', skin: '#C98E60', blush: '#E8806B', hair: '#5E6FB5',
      sleeve: '#FFF6D8', bottoms: '#7CCBB0', skirt: true, shoes: '#F28FA8', socks: WHITE,
      back: function (c) { return many2([-1, 1], function (m) { return '<g transform="scale(' + m + ' 1)">' + shape('M66 10C92 8 104 24 100 40C110 48 110 62 102 70C108 80 104 94 94 98L78 96C68 90 66 78 72 70C64 60 64 48 72 40C64 32 60 20 66 10Z', c) + line('M72 40Q86 46 100 40M72 70Q88 76 102 70', 3.2) + shape('M76 94H98L104 118Q88 126 74 116Z', c) + box(75, 88, 24, 12, 6, '#F28FA8', 3.4) + '</g>'; }); },
      front: function (c) { return shape('M-90 14C-102 -40 -74 -94 0 -94C74 -94 102 -40 90 14C82 0 78 -12 76 -24C44 -26 16 -42 0 -62C-16 -42 -44 -26 -76 -24C-78 -12 -82 0 -90 14Z', c) + line('M0 -92V-64M-62 -58C-52 -70 -42 -76 -30 -80M62 -58C52 -70 42 -76 30 -80', 3.2); },
      wear: function () { return fill('#7CCBB0') + shape('M-60 52H60V80Q0 92 -60 80Z', '#FFF6D8') + many2([[-24, 106], [16, 98], [-4, 130], [32, 126], [-36, 136]], function (p) { return at(p[0], p[1], 24, shape('M-9 0Q-6 -7 0 -7T9 0Q6 7 0 7T-9 0Z', YELLOW, 2.8)); }); }
    },
    walter: {
      name: 'Walter', about: 'An older man from around the corner. A checked cap, a big curled mustache, round glasses and a knitted cardigan.', skin: '#F3CDAE', blush: '#EE9E8C', hair: '#E6E0F6', glasses: true,
      sleeve: '#EE9384', bottoms: '#7F9BD6', longLegs: true, shoes: '#9A7159',
      back: function (c) { return horseshoe(c) + line('M-92 -18Q-99 4 -92 26M92 -18Q99 4 92 26', 3, '#C3B8E2'); },
      front: function (c, kid, hat) {
        var CAP = 'M-90 -24C-104 -58 -76 -92 -40 -98C-8 -110 40 -108 66 -92C96 -78 104 -48 90 -26C50 -46 -46 -46 -90 -24Z', PEAK = 'M-94 -20C-72 -50 40 -56 78 -36C70 -20 10 -14 -40 -12C-66 -11 -88 -10 -94 -20Z';
        return at(0, 3, 0, shape('M0 33C-9 25 -25 26 -34 36C-39 42 -47 42 -51 34C-54 48 -40 56 -25 51C-14 48 -5 45 0 40C5 45 14 48 25 51C40 56 54 48 51 34C47 42 39 42 34 36C25 26 9 25 0 33Z', '#F4F0FA', 3.6) + line('M-12 37Q-22 36 -31 44M12 37Q22 36 31 44', 2.6, '#BDB1DE')) +
          (hat ? '' : '<clipPath id="kid-cap"><path d="' + CAP + '"/></clipPath>' + shape(CAP, '#F3C25B') + '<g clip-path="url(#kid-cap)">' + [-70, -34, 4, 42, 78].map(function (x) { return line('M' + x + ' -112Q' + (x * 1.2) + ' -70 ' + (x * 1.22) + ' -20', 7, '#FBDD94'); }).join('') + line('M-104 -78Q0 -112 106 -76M-108 -52Q0 -84 108 -50', 7, '#FBDD94') + line('M-106 -65Q0 -98 108 -63', 2.6, '#D9973C') + [-52, -14, 24, 62].map(function (x) { return line('M' + x + ' -112Q' + (x * 1.2) + ' -70 ' + (x * 1.22) + ' -20', 2.6, '#D9973C'); }).join('') + '</g>' + shape(CAP, 'none') + shape(PEAK, '#D9973C') + line('M-72 -26Q-20 -42 44 -38', 3.4, '#F3C25B') + dot(8, -106, 7, '#D9973C', 3.6));
      },
      wear: function () { return fill('#FFFDF7') + line('M-10 70V150M10 70V150', 2.6, '#BFD3EA') + shape('M-14 54L0 74L14 54L22 66L8 86L0 76L-8 86L-22 66Z', '#FFFFFF', 3.2) + shape('M-62 50H-24L-6 108V156H-62Z', '#EE9384') + shape('M62 50H24L6 108V156H62Z', '#EE9384') + line('M-46 96V146M-34 88V146M-22 98V146M46 128V146M34 128V146M22 128V146', 3, '#D9766A') + at(-8, 6, 0, shape('M20 98H42V116Q31 124 20 116Z', '#F6AEA2', 3) + shape('M22 98L27 86L32 95L38 87L41 98Z', '#8FD9CC', 3)) + dot(-13, 118, 3.8, '#C98F52', 2.8) + dot(-13, 136, 3.8, '#C98F52', 2.8); }
    },
    leo: {
      name: 'Leo', about: 'A student with little money. Blue locs tied up with a yellow band, a hoodie and a backpack.', skin: '#93624A', blush: '#CB6F55', hair: '#6F86D6', markAt: [128, -78],
      sleeve: '#8FD9C2', bottoms: '#5E74A8', longLegs: true, shoes: '#F4F0FA',
      back: function (c) { // the locs on top fall out of the band to all sides
        function loc(x, y, t, l) { return at(x, y, t, shape('M-10 4V' + -(l - 10) + 'Q-10 ' + -l + ' 0 ' + -l + 'T10 ' + -(l - 10) + 'V4Z', c, 3.8) + line('M-9 ' + -(l * .32) + 'L9 ' + -(l * .46) + 'M-9 ' + -(l * .62) + 'L9 ' + -(l * .76), 2.8, '#4F63B4')); }
        return [[-74, 52], [74, 52], [-48, 56], [48, 56], [-24, 54], [24, 54], [0, 56]].map(function (a) { return loc(a[0] * .14, -88, a[0], a[1]); }).join('') + [-1, 1].map(function (m) { return loc(m * 84, 2, 180 - m * 6, 82) + loc(m * 70, 6, 180 - m * 4, 70); }).join('');
      },
      front: function (c) {
        var d = '#4F63B4', l = '#94A7EC'; return shape('M-90 16C-100 -40 -74 -92 0 -92C74 -92 100 -40 90 16C84 12 80 4 78 -10C74 -26 66 -34 56 -40C38 -50 18 -54 0 -54C-18 -54 -38 -50 -56 -40C-66 -34 -74 -26 -78 -10C-80 4 -84 12 -90 16Z', c) +
          line('M-58 -40Q-42 -72 -14 -88M-34 -49Q-24 -72 -6 -88M34 -49Q24 -72 6 -88M58 -40Q42 -72 14 -88M0 -54V-88M-78 -14Q-74 -54 -32 -82M78 -14Q74 -54 32 -82', 3.2, d) + line('M-66 -34Q-54 -60 -34 -74M46 -52Q38 -66 26 -76', 3.4, l) + box(-25, -103, 50, 17, 8.5, YELLOW, 3.8) + line('M-15 -97H-4', 3, '#FFF3B8') + [-1, 1].map(function (m) { return dot(m * 90, 38, 5.5, YELLOW, 3.2); }).join('');
      },
      wear: function () { return fill('#8FD9C2') + shape('M-34 52C-30 80 -12 86 0 86S30 80 34 52Z', '#6BBFA6', 3.4) + line('M-10 84V108M10 84V104', 4.4, INK) + line('M-10 85V106M10 85V102', 1.8, WHITE) + shape('M-26 124H26L32 156H-32Z', '#A9E6D3', 3.2) + shape('M-48 56H-31L-29 154H-47ZM48 56H31L29 154H47Z', '#F28FA8') + line('M-38 66L-37 146M38 66L37 146', 2.8, '#FBC3D2') + box(-44, 98, 13, 12, 3, YELLOW, 3) + box(31, 98, 13, 12, 3, YELLOW, 3); }
    },
    olga: {
      name: 'Olga', about: 'Nils’s mom. Long apricot waves with a mint headband, freckles, leaf earrings and a warm coat.', skin: '#FCDCC4', blush: '#F8A89B', hair: '#F2A27E', freckles: '#E09A78',
      sleeve: '#8C9BE0', bottoms: '#6A79B8', longLegs: true, shoes: '#C98F52',
      long: function (c) { return shape('M-84 -24C-108 0 -92 22 -104 44C-114 64 -94 76 -100 96C-102 112 -84 120 -66 112C-50 106 -46 92 -44 70V30H44V70C46 92 50 106 66 112C84 120 102 112 100 96C94 76 114 64 104 44C92 22 108 0 84 -24Z', c) + line('M-88 14Q-80 34 -88 52T-82 92M-72 44Q-66 62 -72 78M88 14Q80 34 88 52T82 92M72 44Q66 62 72 78', 3.4, '#D07C58'); },
      front: function (c) {
        return shape('M-90 26C-106 -34 -78 -94 -4 -96C76 -98 106 -36 90 26C82 16 77 4 76 -14C66 -18 58 -28 54 -42C30 -24 -6 -26 -22 -52C-30 -32 -52 -20 -74 -18C-76 2 -82 16 -90 26Z', c) + line('M-22 -52Q-16 -44 -6 -38M54 -42Q50 -34 40 -30', 3) + line('M-62 -30Q-50 -40 -42 -52M62 -52Q72 -40 76 -26M8 -42Q24 -40 36 -46', 3.2, '#D07C58') +
          line('M-86 -34C-62 -78 48 -90 84 -40', 16) + line('M-86 -34C-62 -78 48 -90 84 -40', 8, '#8FD9CC') + line('M-46 -79Q-30 -85 -12 -86', 3.6, '#FBC7AC') + [-1, 1].map(function (m) { return at(m * 91, 44, m * -8, shape('M0 -8C-9 0 -8 12 0 18C8 12 9 0 0 -8Z', '#7CCB8B', 3) + line('M0 -4V12', 2.2, '#3F8F57')); }).join('');
      },
      wear: function () { return fill('#8C9BE0') + shape('M-28 50H28V74Q0 90 -28 74Z', '#FFF6E2', 3.6) + line('M-16 62V78M-5 64V82M6 64V82M17 62V78', 2.8, '#E3D2AE') + line('M0 84V152', 3.6) + [98, 122].map(function (y) { return line('M-15 ' + y + 'H15', 3) + box(-20, y - 5, 13, 10, 4, '#E7B27E', 2.8) + box(7, y - 5, 13, 10, 4, '#E7B27E', 2.8); }).join('') + line('M-42 132H-24M24 132H42', 3.8, '#5F6FBE'); }
    },
    nils: {
      name: 'Nils', about: 'Olga’s little son. Wild apricot curls, freckles, a gap in his teeth and a yellow sweater with a sailboat.', skin: '#FCDCC4', blush: '#F8A89B', hair: '#F7B48F', freckles: '#E09A78', markAt: [138, -86],
      sleeve: '#FFD978', bottoms: '#6FA8DC', shoes: '#F28F86', socks: WHITE,
      front: function (c) {
        var d = '#D98A63'; return shape('M-88 12C-104 4 -108 -16 -96 -28C-110 -44 -98 -68 -80 -68C-82 -90 -56 -104 -40 -94C-32 -114 -4 -116 6 -102C20 -116 48 -110 50 -92C70 -98 90 -80 84 -62C102 -58 108 -36 95 -24C106 -10 102 6 88 12C82 4 79 -6 77 -18C66 -14 54 -20 52 -32C40 -22 24 -26 20 -38C10 -26 -8 -28 -14 -40C-22 -28 -40 -28 -46 -38C-52 -24 -66 -18 -77 -20C-79 -6 -82 4 -88 12Z', c) +
          line('M-78 -40C-88 -48 -78 -62 -68 -54C-62 -48 -70 -40 -74 -46M-42 -66C-54 -72 -46 -88 -34 -80C-28 -74 -36 -66 -40 -72M4 -74C-8 -78 -2 -96 10 -88C16 -82 8 -74 4 -80M46 -66C36 -72 44 -86 54 -78C60 -72 52 -64 48 -70M76 -34C66 -40 74 -52 82 -46', 3, d) + line('M-80 -61Q-76 -70 -66 -74M16 -96Q26 -102 36 -97', 3.6, '#FFD7BE');
      },
      wear: function () { return fill('#FFD978') + line('M-24 62C-16 78 16 78 24 62', 9) + line('M-24 62C-16 78 16 78 24 62', 3.4, '#FFF1C4') + shape('M-24 118H24C22 130 14 134 0 134S-22 130 -24 118Z', '#F28F86', 3.2) + line('M0 118V86', 3.4) + shape('M4 88C18 94 22 104 21 112H4Z', WHITE, 3) + shape('M-4 94C-13 98 -17 106 -17 112H-4Z', '#A9D9FA', 3) + line('M-44 143Q-33 137 -22 143T0 143T22 143T44 143', 3.6, '#5B9BD6'); }
    },
    grandpa: {
      name: 'Grandpa', about: 'White hair, a bow tie and a walking stick. Knows every bird.', skin: '#CF9263', blush: '#E67F66', hair: '#F4F0FA', stick: '#EBC79C',
      sleeve: BLUE, bottoms: ORANGE, longLegs: true, shoes: WOOD_DARK,
      back: function (c) { return horseshoe(c); },
      front: function (c) { return line('M-34 -68C-24 -73 -14 -76 -4 -77', 5, '#E6B48C'); },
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
    },
    mechanic: {
      name: 'Rosa', about: 'The mechanic. Braids with yellow beads and a yellow scarf and green overalls. Knows every screw.', skin: '#B97F58', blush: '#DE8367', hair: '#8A6FC8', markAt: [144, -80],
      sleeve: WHITE, bottoms: '#6FBFB6', longLegs: true, shoes: '#F9B27C',
      back: function (c) { return [[-34, -78, -100, 12, 64], [-44, -70, -86, 30, 84], [34, -78, 100, 12, 64], [44, -70, 86, 30, 84]].map(function (b) { var d = 'M' + b[0] + ' ' + b[1] + 'Q' + b[2] * 1.12 + ' -40 ' + b[2] + ' ' + b[4]; return line(d, 22) + line(d, 14, c) + line('M' + (b[2] - 6) + ' ' + (b[4] - 12) + 'H' + (b[2] + 6), 6.5, YELLOW); }).join(''); },
      front: function (c) { return shape('M-88 10C-98 -36 -74 -96 0 -98C74 -96 98 -36 88 10C82 -4 78 -16 74 -30Q38 -40 0 -54Q-38 -40 -74 -30C-78 -16 -82 -4 -88 10Z', c) + line('M0 -56V-74M-40 -44L-34 -62M40 -44L34 -62', 3) + shape('M-84 -36Q0 -84 84 -36L80 -58Q0 -106 -80 -58Z', YELLOW) + dot(-44, -64, 4, WHITE, 0) + dot(0, -75, 4, WHITE, 0) + dot(44, -64, 4, WHITE, 0) + at(70, -62, 24, shape('M0 0L-6 -26L12 -22ZM0 0L22 -14L26 4Z', YELLOW, 3.6)); },
      wear: function () { return fill(WHITE) + shape('M-46 104H-26V78H26V104H46V152H-46Z', '#6FBFB6') + line('M-26 80L-30 56M26 80L30 56', 11) + line('M-26 80L-30 56M26 80L30 56', 4.5, '#6FBFB6') + shape('M-16 92H16V112Q0 120 -16 112Z', '#93D3CB', 3.4) + dot(-24, 82, 4, YELLOW, 3) + dot(24, 82, 4, YELLOW, 3); }
    },
    pilotAmira: {
      name: 'Captain Amira', about: 'Flies the plane ahead of us. A long braid and a white cap.', skin: '#D9A074', blush: '#EE8D72', hair: '#A892E0',
      sleeve: '#5F7FC4', bottoms: '#5F7FC4', longLegs: true, shoes: WOOD_DARK,
      over: function (c) { return braid(-50, 58, 3, c, CORAL); },
      front: function (c) { return shape('M-88 34C-98 -6 -94 -36 -84 -56H84C94 -36 98 -8 88 14C80 4 78 -10 76 -24C40 -22 2 -30 -22 -44C-34 -30 -54 -20 -74 -16C-76 4 -80 22 -88 34Z', c) + shape('M-84 -50C-104 -92 -62 -116 0 -116C62 -116 104 -92 84 -50Q0 -72 -84 -50Z', WHITE) + shape('M-84 -52Q0 -74 84 -52L82 -36Q0 -58 -82 -36Z', CORAL) + shape('M0 -99L5 -89L30 -95Q25 -81 8 -80L0 -74L-8 -80Q-25 -81 -30 -95L-5 -89Z', YELLOW, 3.2); },
      wear: function () { return fill(WHITE) + shape('M-62 54H-24L-6 96V154H-62ZM62 54H24L6 96V154H62Z', '#5F7FC4') + shape('M-7 66H7L10 104L0 116L-10 104Z', CORAL, 3.4) + dot(14, 122, 3.4, YELLOW, 2.4) + dot(14, 138, 3.4, YELLOW, 2.4) + at(34, 100, 0, shape('M0 -5L4 1L18 -4Q15 6 5 6L0 11L-5 6Q-15 6 -18 -4L-4 1Z', YELLOW, 2.6), .8); }
    },
    pilotBen: {
      name: 'Captain Ben', about: 'Short white hair. Has been flying for thirty years.', skin: '#F3C9A8', blush: '#F2A08C', hair: '#F4F0FA',
      sleeve: WHITE, bottoms: PLUM, longLegs: true, shoes: WOOD_DARK,
      back: function (c) { return horseshoe(c); },
      front: function (c) { return shape('M-84 -50C-104 -92 -62 -116 0 -116C62 -116 104 -92 84 -50Q0 -72 -84 -50Z', '#CFE3F8') + shape('M-84 -52Q0 -74 84 -52L82 -36Q0 -58 -82 -36Z', BLUE) + shape('M0 -99L5 -89L30 -95Q25 -81 8 -80L0 -74L-8 -80Q-25 -81 -30 -95L-5 -89Z', YELLOW, 3.2); },
      wear: function () { return fill(WHITE) + shape('M-46 56H-22L0 104L22 56H46V154H-46Z', '#6FBFB6') + dot(0, 118, 3.4, YELLOW, 2.4) + dot(0, 134, 3.4, YELLOW, 2.4) + shape('M0 76L-17 66V86ZM0 76L17 66V86Z', YELLOW, 3.4) + dot(0, 76, 4.5, YELLOW, 3); }
    },
    pilotMei: {
      name: 'Captain Mei', about: 'A straight blue bob. Always looks far ahead.', skin: '#F8D9BD', blush: '#F5A293', hair: '#4C7FB5',
      sleeve: '#E6DDFA', bottoms: '#7C6BB8', longLegs: true, shoes: CORAL,
      back: function (c) { return shape('M-92 -40Q-108 40 -84 66Q-60 78 -50 60H50Q60 78 84 66Q108 40 92 -40Z', c); },
      front: function (c) { return shape('M-90 26C-98 -10 -94 -36 -84 -56H84C94 -36 98 -10 90 26C82 12 78 -4 76 -20Q0 -28 -76 -20C-78 -4 -82 12 -90 26Z', c) + line('M-30 -26L-27 -38M8 -27V-40M42 -25L39 -37', 3) + shape('M-84 -50C-104 -92 -62 -116 0 -116C62 -116 104 -92 84 -50Q0 -72 -84 -50Z', '#E6DDFA') + shape('M-84 -52Q0 -74 84 -52L82 -36Q0 -58 -82 -36Z', PLUM) + shape('M0 -99L5 -89L30 -95Q25 -81 8 -80L0 -74L-8 -80Q-25 -81 -30 -95L-5 -89Z', YELLOW, 3.2); },
      wear: function () { return fill('#E6DDFA') + shape('M-28 56Q0 84 28 56L32 72Q0 96 -32 72Z', ORANGE, 3.6) + shape('M-8 82L-16 112L-2 104L4 84Z', ORANGE, 3.4) + at(28, 108, 0, shape('M0 -5L4 1L18 -4Q15 6 5 6L0 11L-5 6Q-15 6 -18 -4L-4 1Z', YELLOW, 2.6), .9); }
    },
    controlNina: {
      name: 'Nina', about: 'Works next to Omar in flight control.', skin: '#FCE0CB', blush: '#F7A6A0', hair: '#F9A66C',
      sleeve: '#BFE3FB', bottoms: '#4FB3AC', longLegs: true, shoes: CORAL,
      back: function (c) { return shape('M40 -84C96 -112 128 -60 116 -10C110 22 122 40 108 58C88 50 82 22 86 -10C88 -36 74 -56 52 -62Z', c) + line('M100 -66C108 -44 100 -14 102 20', 3.2) + dot(62, -76, 11, TEAL, 3.6); },
      front: function (c) { return shape('M-88 12C-98 -40 -72 -91 0 -91C72 -91 98 -40 88 12C80 0 77 -14 75 -26Q0 -36 -75 -26C-77 -14 -80 0 -88 12Z', c) + line('M-36 -31L-32 -46M2 -33V-49M40 -31L36 -46M-60 -60C-52 -70 -42 -76 -30 -80', 3.2); },
      wear: function () { return fill('#BFE3FB') + shape('M-46 56H-20L0 100L20 56H46V154H-46Z', '#E9A94F') + shape('M-22 56L0 74L-14 86ZM22 56L0 74L14 86Z', WHITE, 3.4) + line('M-46 124H46', 6, '#F6CF8E') + dot(0, 114, 3, INK, 0) + dot(0, 134, 3, INK, 0); }
    },
    control: {
      name: 'Omar', about: 'Works in flight control on the ground. Flat top and round glasses. Guides all the planes.', skin: '#93624A', blush: '#CB6F55', hair: '#E27C8E', glasses: true,
      sleeve: '#A5E3C1', bottoms: WOOD_DARK, longLegs: true, shoes: YELLOW,
      front: function (c) { return shape('M-88 6C-95 -14 -95 -34 -88 -50C-92 -72 -88 -92 -74 -97C-50 -104 50 -104 74 -97C88 -92 92 -72 88 -50C94 -34 95 -14 88 6C82 -6 79 -18 76 -32C60 -44 44 -50 26 -50H-26C-44 -50 -60 -44 -76 -32C-79 -18 -82 -6 -88 6Z', c) + line('M-56 -84C-42 -88 -28 -90 -14 -90M-76 -46L-70 -54M76 -46L70 -54', 3.4); },
      wear: function () { return fill('#A5E3C1') + shape('M-22 56L0 74L-14 86ZM22 56L0 74L14 86Z', WHITE, 3.4) + line('M-13 80L0 116L13 80', 3.4, '#5F7FC4') + box(-13, 112, 26, 30, 5, WHITE, 3.4) + dot(0, 122, 4.500, '#8FB1EE', 0) + line('M-6 133H6', 3, '#8FB1EE'); }
    },
    // ---- PEOPLE AT THE AIRPORT. Everybody has their own hair, their own colors and one thing of their own.
    steward: {
      name: 'Sami', about: 'Works in the cabin. Swept teal hair and a yellow scarf.', skin: '#E2AB7C', blush: '#EB8A74', hair: '#4FB3AC',
      sleeve: WHITE, bottoms: '#7C6BB8', longLegs: true, shoes: YELLOW,
      front: function (c) { return shape('M-86 0C-93 -20 -92 -40 -82 -54C-90 -84 -58 -112 -14 -108C26 -124 88 -106 98 -66C92 -70 88 -70 84 -68C94 -46 94 -20 86 0C80 -10 78 -22 76 -34C44 -32 6 -46 -14 -64C-30 -50 -54 -42 -75 -38C-78 -24 -80 -10 -86 0Z', c) + line('M-14 -64C10 -86 44 -92 72 -80M-58 -78C-46 -90 -32 -94 -18 -93', 3.4); },
      wear: function () { return fill(WHITE) + shape('M-60 54H-20L0 94L20 54H60V154H-60Z', PLUM) + shape('M-20 58Q0 78 20 58L24 72Q0 92 -24 72Z', YELLOW, 3.4) + shape('M6 80L20 106L8 108L-2 84Z', YELLOW, 3.4) + dot(0, 116, 3.4, YELLOW, 2.6) + dot(0, 134, 3.4, YELLOW, 2.6); }
    },
    gateAgent: {
      name: 'Joana', about: 'Works at the gate. A short bob with one pink side.', skin: '#C98A60', blush: '#E27C63', hair: '#5E8FD6', hair2: '#F7A3CB',
      sleeve: CORAL, bottoms: '#5F7FC4', skirt: true, shoes: WHITE, socks: '#CFE3F8',
      front: function (c, kid) { return shape('M-10 -66C-24 -40 -52 -28 -74 -24C-76 0 -72 26 -62 46C-78 58 -98 50 -102 34C-108 -20 -98 -96 0 -96C98 -96 104 -30 98 12C94 26 80 28 72 16C76 2 76 -12 74 -24C46 -26 10 -40 -10 -66Z', c) + shape('M-10 -66C-24 -40 -52 -28 -74 -24C-76 0 -72 26 -62 46C-78 58 -98 50 -102 34C-107 -10 -100 -62 -58 -84C-38 -90 -20 -82 -10 -66Z', kid.hair2) + line('M-88 -20C-92 0 -90 18 -84 34M20 -82C44 -78 62 -66 74 -48', 3.2); },
      wear: function () { return fill(CORAL) + shape('M-24 56L0 84L24 56L32 66L6 98H-6L-32 66Z', WHITE, 3.4) + line('M0 98V152', 3.4) + dot(10, 112, 3.2, YELLOW, 2.4) + dot(10, 130, 3.2, YELLOW, 2.4) + box(-38, 104, 24, 14, 4, WHITE, 3); }
    },
    marshal: {
      name: 'Gus', about: 'Shows the planes where to park. Orange vest and blue ear covers.', skin: '#FCDCC4', blush: '#F8A89B', hair: '#F2C24E', freckles: '#E5A083',
      sleeve: '#CFE3F8', bottoms: '#5F7FC4', longLegs: true, shoes: WOOD_DARK,
      front: function (c) { return shape('M-84 -6C-92 -26 -90 -46 -78 -58C-72 -84 -48 -98 -28 -98C-26 -118 6 -130 34 -122C26 -116 26 -108 32 -102C58 -98 76 -80 80 -58C92 -46 92 -26 84 -6C80 -18 78 -28 74 -38C40 -34 4 -40 -18 -54C-32 -42 -54 -36 -74 -36C-78 -28 -80 -18 -84 -6Z', c) + line('M-90 0C-100 -80 -40 -92 0 -90C40 -92 100 -80 90 0', 15) + line('M-90 0C-100 -80 -40 -92 0 -90C40 -92 100 -80 90 0', 7, '#5F7FC4') + box(-108, -8, 28, 50, 13, '#8FB1EE') + box(80, -8, 28, 50, 13, '#8FB1EE'); },
      wear: function () { return fill('#CFE3F8') + shape('M-60 54H-18L-10 154H-60ZM60 54H18L10 154H60Z', '#FF9F5A') + '<path d="M-60 112H-14L-12 126H-60ZM60 112H14L12 126H60Z" fill="#FFF0A8"/>' + line('M-34 56V112M34 56V112', 7, '#FFF0A8'); }
    },
    traveler1: {
      name: 'Hugo', about: 'Long green hair in a knot. Travels with a guitar.', skin: '#F0C7A0', blush: '#F2A08C', hair: '#86C98F',
      sleeve: '#5F7FC4', bottoms: '#F2D6A8', longLegs: true, shoes: CORAL,
      back: function (c) { return shape('M-22 -88C-34 -120 -12 -138 8 -134C32 -132 36 -106 20 -88Z', c) + line('M-10 -100C-8 -118 6 -124 16 -118', 3.4); },
      front: function (c) { return shape('M-88 40C-100 -30 -78 -94 0 -94C78 -94 100 -30 88 40C78 34 74 10 75 -16C52 -30 24 -48 6 -66C-14 -44 -50 -26 -75 -16C-74 10 -78 34 -88 40Z', c) + line('M6 -66C2 -76 0 -84 0 -92M-34 -60C-30 -72 -22 -80 -14 -84M42 -58C38 -70 30 -78 24 -82', 3.2) + box(-16, -99, 32, 11, 5, CORAL, 3.4); },
      wear: function () { return fill(WHITE) + shape('M-60 54H-22C-12 90 -14 120 -14 154H-60ZM60 54H22C12 90 14 120 14 154H60Z', '#5F7FC4') + line('M-40 100H-22M22 100H40', 3.4, '#AEC3EE') + line('M-14 72Q0 86 14 72', 3) + dot(0, 84, 4.500, CORAL, 2.8); }
    },
    traveler2: {
      name: 'Rita', about: 'Very short red hair and big gold earrings. Always in a hurry.', skin: '#8F5E45', blush: '#CB6F55', hair: '#E8705F',
      sleeve: '#F2C24E', bottoms: '#3F6E9E', longLegs: true, shoes: '#F7A3CB',
      front: function (c) { return shape('M-86 -2C-94 -40 -74 -88 -8 -92C60 -100 96 -52 86 -2C82 -14 80 -26 76 -36C66 -30 58 -32 50 -40C40 -30 26 -30 16 -40C4 -30 -12 -32 -20 -42C-32 -32 -46 -32 -54 -40C-62 -32 -70 -30 -76 -32C-80 -22 -82 -12 -86 -2Z', c) + line('M-52 -66C-40 -76 -26 -80 -10 -80', 3.4, '#F5A093') + '<g fill="none" stroke="' + INK + '" stroke-width="9"><circle cx="-90" cy="46" r="13"/><circle cx="90" cy="46" r="13"/></g><g fill="none" stroke="#FFD35E" stroke-width="4"><circle cx="-90" cy="46" r="13"/><circle cx="90" cy="46" r="13"/></g>'; },
      wear: function () { return fill('#F2C24E') + shape('M-22 54L0 92L22 54L38 60L8 112H-8L-38 60Z', '#FFE9AE', 3.4) + shape('M-60 126H60V140H-60Z', '#3F6E9E', 3.4) + box(-9, 123, 18, 20, 4, WHITE, 3); }
    },
    // ---- AIR HOSTESSES: the same three colors, three different uniforms
    hostessNia: {
      name: 'Nia', about: 'Air hostess. A tall wrapped bun, a small round hat and a coral scarf.', skin: '#94604A', blush: '#D0705A', hair: '#7A4F8C',
      sleeve: '#4C6FB3', bottoms: '#4C6FB3', skirt: true, shoes: CORAL, socks: WHITE,
      back: function (c) { return shape('M36 -84C22 -116 44 -138 66 -128C92 -120 90 -88 66 -74Z', c) + line('M46 -96C52 -112 68 -114 76 -104M52 -86C62 -96 72 -96 78 -90', 3.2); },
      front: function (c) { return shape('M-87 6C-98 -38 -72 -91 0 -91C72 -91 98 -38 87 6C80 -4 78 -16 76 -30C40 -34 -6 -50 -30 -66C-40 -48 -58 -38 -76 -32C-78 -16 -81 -4 -87 6Z', c) + line('M-30 -66C-4 -74 28 -72 52 -58', 3.2) + at(-20, -86, -12, shape('M-40 6Q-42 -26 0 -28Q42 -26 40 6Q0 16 -40 6Z', '#4C6FB3') + line('M-39 -3Q0 7 39 -3', 7, YELLOW) + line('M-40 -7Q0 3 40 -7M-40 1Q0 11 40 1', 2.6)) + dot(-88, 38, 4.500, YELLOW, 2.8) + dot(88, 38, 4.500, YELLOW, 2.8); },
      wear: function () { return fill('#4C6FB3') + shape('M-26 56L0 88L26 56Z', WHITE, 3.4) + shape('M-26 58Q0 82 26 58L28 72Q0 94 -28 72Z', CORAL, 3.4) + shape('M10 78L34 92L22 104L4 86Z', CORAL, 3.4) + line('M0 92V152', 3.4) + dot(9, 112, 3.2, YELLOW, 2.4) + dot(9, 130, 3.2, YELLOW, 2.4) + at(-30, 106, 0, shape('M0 -5L4 1L18 -4Q15 6 5 6L0 11L-5 6Q-15 6 -18 -4L-4 1Z', YELLOW, 2.6), .8); }
    },
    hostessElif: {
      name: 'Elif', about: 'Air hostess. Smooth honey waves and a yellow bow at the neck.', skin: '#F7CFB0', blush: '#F59E90', hair: '#E9A94F',
      sleeve: WHITE, bottoms: '#D9667F', skirt: true, shoes: '#4C6FB3', socks: WHITE,
      long: function (c) { return shape('M-84 -20C-110 6 -92 28 -106 52C-112 80 -84 96 -56 84V30H56V84C84 96 112 80 106 52C92 28 110 6 84 -20Z', c) + line('M-88 20C-80 36 -94 48 -88 66M88 20C80 36 94 48 88 66', 3.2); },
      front: function (c) { return shape('M-88 24C-104 -34 -78 -94 -6 -96C74 -98 104 -36 88 24C78 12 78 -4 78 -20C62 -34 50 -46 44 -62C20 -34 -36 -24 -74 -22C-78 -4 -80 10 -88 24Z', c) + line('M44 -62C38 -74 26 -82 12 -84M-58 -60C-48 -72 -34 -80 -20 -82', 3.2) + shape('M-66 -58C-40 -96 32 -104 62 -72L56 -60C28 -84 -32 -78 -58 -48Z', '#D9667F'); },
      wear: function () { return fill(WHITE) + shape('M-62 54H-26L-16 96V154H-62ZM62 54H26L16 96V154H62Z', '#D9667F') + shape('M0 74L-24 60Q-30 74 -24 88ZM0 74L24 60Q30 74 24 88Z', YELLOW, 3.4) + shape('M-4 76L-12 104L0 98L12 104L4 76Z', YELLOW, 3.2) + dot(0, 74, 5.500, YELLOW, 3) + at(36, 104, 0, shape('M0 -5L4 1L18 -4Q15 6 5 6L0 11L-5 6Q-15 6 -18 -4L-4 1Z', YELLOW, 2.6), .8); }
    },
    hostessSuki: {
      name: 'Suki', about: 'Air hostess. A short mint cut with a clip and a striped scarf.', skin: '#FDE5D3', blush: '#F9A9A9', hair: '#74C9AE',
      sleeve: '#8D7BC8', bottoms: '#8D7BC8', longLegs: true, shoes: WHITE,
      front: function (c) { return shape('M-90 20C-102 -40 -76 -94 0 -95C76 -94 102 -40 90 20C84 32 74 28 74 14C76 0 76 -12 74 -24C60 -24 44 -30 34 -42C20 -26 -20 -20 -44 -26L-40 -36C-52 -28 -62 -24 -74 -24C-76 -12 -76 0 -74 14C-74 28 -84 32 -90 20Z', c) + line('M34 -42C30 -58 20 -70 6 -76M-66 -52C-58 -66 -46 -74 -32 -78', 3.2) + at(58, -46, 48, box(-16, -6, 32, 12, 6, YELLOW, 3.2) + dot(-6, 0, 2.6, CORAL, 0) + dot(6, 0, 2.6, CORAL, 0)); },
      wear: function () { return fill('#8D7BC8') + shape('M-60 112H60V154H-60Z', '#7463AE', 3.4) + shape('M-28 56Q0 80 28 56L34 74Q0 100 -34 74Z', WHITE, 3.4) + line('M-22 66L-26 78M-8 72L-10 86M8 72L10 86M22 66L26 78', 5, CORAL) + dot(-10, 100, 3, YELLOW, 2.4) + dot(10, 100, 3, YELLOW, 2.4) + dot(-10, 122, 3, YELLOW, 2.4) + dot(10, 122, 3, YELLOW, 2.4) + at(36, 98, 0, shape('M0 -5L4 1L18 -4Q15 6 5 6L0 11L-5 6Q-15 6 -18 -4L-4 1Z', YELLOW, 2.6), .7); }
    },
    // ---- THE CONTROL TOWER: Omar, Nina and Theo
    controlTheo: {
      name: 'Theo', about: 'Works in flight control. Sandy hair to the side, a headset and suspenders.', skin: '#F3C9A8', blush: '#F2A08C', hair: '#D3A56A', freckles: '#D98F70',
      sleeve: '#FFF1C4', shortSleeve: true, bottoms: '#5E8FB0', longLegs: true, shoes: '#E27C8E',
      front: function (c) { return shape('M-87 0C-96 -26 -92 -50 -80 -64C-72 -92 -30 -104 6 -98C50 -104 88 -82 88 -50C94 -32 93 -14 87 0C81 -10 78 -22 76 -36C62 -36 50 -44 42 -56C10 -38 -40 -34 -74 -40C-78 -26 -81 -12 -87 0Z', c) + line('M42 -56C18 -52 -14 -56 -34 -70M60 -78C66 -72 70 -66 72 -58', 3.2) + line('M-92 4C-100 -76 -44 -104 0 -104', 12) + line('M-92 4C-100 -76 -44 -104 0 -104C44 -104 82 -84 90 -40', 12) + line('M-92 4C-100 -76 -44 -104 0 -104C44 -104 82 -84 90 -40', 5, '#8FA9D3') + box(-108, -6, 28, 48, 13, '#5E8FB0') + line('M-94 40Q-86 64 -46 60', 7) + line('M-94 40Q-86 64 -46 60', 2.8, WHITE) + dot(-42, 59, 6.500, '#5E8FB0', 3); },
      wear: function () { return fill('#FFF1C4') + line('M-28 54V152M28 54V152', 13) + line('M-28 54V152M28 54V152', 6, '#E27C8E') + shape('M-22 56L0 74L-14 86ZM22 56L0 74L14 86Z', WHITE, 3.4) + dot(0, 100, 3, INK, 0) + dot(0, 120, 3, INK, 0); }
    },
    // ---- SECURITY: dark blue and yellow, with a badge
    securityMara: {
      name: 'Mara', about: 'Security. A cap with a star and a low ponytail. Finds everything that is lost.', skin: '#D9A074', blush: '#EE8D72', hair: '#A3546B',
      sleeve: '#3F5F92', bottoms: '#2F4870', longLegs: true, shoes: '#6B5C86',
      over: function (c) { return shape('M50 48C76 52 80 84 66 112C52 108 46 78 50 48Z', c) + line('M60 62C66 78 66 92 62 104', 3) + box(46, 50, 24, 11, 5, YELLOW, 3.2); },
      front: function (c) { return shape('M-88 20C-97 -10 -94 -34 -84 -54H84C94 -34 97 -10 88 20C80 8 78 -6 76 -22Q38 -26 0 -40Q-38 -26 -76 -22C-78 -6 -80 8 -88 20Z', c) + shape('M-82 -52C-92 -86 -70 -108 0 -110C70 -108 92 -86 82 -52Q0 -66 -82 -52Z', '#3F5F92') + line('M-80 -60Q0 -74 80 -60', 9, YELLOW) + line('M-82 -52Q0 -66 82 -52M-82 -66Q0 -80 82 -66', 3.2) + shape('M-66 -52Q0 -66 66 -52Q48 -30 0 -36Q-48 -30 -66 -52Z', '#2F4870') + at(0, -88, 0, shape(STAR, YELLOW, 3.2), .9); },
      wear: function () { return fill('#3F5F92') + shape('M-22 56L0 76L-14 88ZM22 56L0 76L14 88Z', '#5F7FB4', 3.4) + shape('M-6 74H6L9 122L0 132L-9 122Z', YELLOW, 3.2) + at(32, 100, 0, shape(STAR, YELLOW, 3.4), .7) + box(-42, 96, 22, 18, 4, '#5F7FB4', 3) + shape('M-60 138H60V154H-60Z', '#2F4870', 3.2) + box(-10, 136, 20, 16, 4, YELLOW, 3); }
    },
    securityJon: {
      name: 'Jon', about: 'Security. Very short green hair, a yellow vest and a walkie-talkie.', skin: '#B97F58', blush: '#DE8367', hair: '#5FA37A',
      sleeve: '#5F7FB4', bottoms: '#2F4870', longLegs: true, shoes: '#6B5C86',
      front: function (c) { return shape('M-85 -4C-94 -46 -66 -91 0 -91C66 -91 94 -46 85 -4C81 -14 79 -24 78 -36L62 -46H-62L-78 -36C-79 -24 -81 -14 -85 -4Z', c) + line('M-52 -68L-48 -60M-30 -78L-27 -69M-6 -81V-72M18 -80L16 -71M42 -73L38 -65', 3, '#3F7D59'); },
      wear: function () { return fill('#5F7FB4') + shape('M-60 54H-20L-6 154H-60ZM60 54H20L6 154H60Z', '#FFD75E') + '<path d="M-60 118H-11L-9 130H-60ZM60 118H11L9 130H60Z" fill="#FFFFFF"/>' + shape('M-18 58L0 72L-10 82ZM18 58L0 72L10 82Z', '#7F9CCB', 3) + box(-42, 78, 16, 32, 5, '#3A4A66', 3.2) + line('M-34 78V64', 4) + dot(-34, 90, 3, MINT, 0) + at(34, 96, 0, shape(STAR, WHITE, 3.2), .6); }
    },
    securityIda: {
      name: 'Ida', about: 'Security. Silver hair in a side braid, a blue sweater and shoulder stripes.', skin: '#FCE0CB', blush: '#F7A6A0', hair: '#C6CDE0', glasses: true,
      sleeve: '#4F78B8', bottoms: '#3A4A66', skirt: true, shoes: '#3F5F92', socks: '#FFD75E',
      over: function (c) { return braid(56, 54, 3, c, '#FFD75E'); },
      front: function (c) { return shape('M-88 14C-100 -38 -74 -93 0 -94C76 -94 102 -36 88 30C80 14 78 -4 76 -20C34 -24 -20 -40 -44 -64C-50 -46 -62 -32 -75 -26C-78 -10 -80 2 -88 14Z', c) + line('M-44 -64C-12 -72 32 -66 62 -46M-20 -80C10 -86 42 -78 60 -66', 3.2); },
      wear: function () { return fill('#4F78B8') + shape('M-20 56L0 80L20 56L28 64L4 94H-4L-28 64Z', WHITE, 3.4) + shape('M-4 76H4L6 96L0 102L-6 96Z', '#FFD75E', 3) + line('M-60 124H60', 9, '#3F5F92') + line('M-48 64L-36 60M-48 72L-36 68M48 64L36 60M48 72L36 68', 4.500, '#FFD75E') + at(32, 104, 0, shape(STAR, '#FFD75E', 3.2), .62); }
    },
    // ---- OUTSIDE, NEXT TO THE PLANES, AND IN THE BUILDING
    loader: {
      name: 'Bruno', about: 'Loads the suitcases. A green cap turned around and thick gloves.', skin: '#CF9263', blush: '#E67F66', hair: '#5B6FA8',
      sleeve: '#F2C24E', shortSleeve: true, bottoms: '#5E9E7C', longLegs: true, shoes: '#C98A60',
      front: function (c) { return shape('M-87 12C-96 -8 -95 -30 -84 -50H84C95 -30 96 -8 87 12C81 2 79 -12 77 -24C66 -20 58 -24 50 -32C40 -22 24 -22 14 -32C2 -20 -14 -22 -24 -32C-34 -22 -48 -22 -56 -30C-62 -22 -70 -22 -77 -24C-79 -12 -81 2 -87 12Z', c) + shape('M-86 -44C-88 -98 -44 -116 0 -116C44 -116 88 -98 86 -44Q0 -60 -86 -44Z', '#5E9E7C') + shape('M-30 -52Q0 -84 30 -52Q0 -58 -30 -52Z', c, 3.4) + line('M-86 -46Q0 -62 86 -46', 8, '#437D60') + dot(0, -116, 6, '#F2C24E', 3.4) + line('M-34 -112C-52 -98 -58 -80 -58 -62M34 -112C52 -98 58 -80 58 -62', 3); },
      wear: function () { return overalls('#F2C24E', '#5E9E7C', '#8AC3A4') + line('M-58 126H-28M28 126H58', 7, '#FFF0A8'); }
    },
    fueler: {
      name: 'Olga', about: 'Fills the planes with fuel. A red helmet and a blue jumpsuit.', skin: '#F0C7A0', blush: '#F2A08C', hair: '#C98A4B',
      sleeve: '#6FA8DC', bottoms: '#6FA8DC', longLegs: true, shoes: '#3A4A66',
      long: function (c) { return shape('M-82 -10C-100 20 -96 56 -86 80C-74 88 -54 82 -48 70V20H48V70C54 82 74 88 86 80C96 56 100 20 82 -10Z', c) + line('M-74 44V70M74 44V70', 3.2); },
      front: function (c) { return shape('M-88 26C-97 -6 -95 -34 -84 -54H84C95 -34 97 -6 88 26C80 12 78 -6 76 -22C44 -20 20 -28 0 -38C-20 -28 -44 -20 -76 -22C-78 -6 -80 12 -88 26Z', c) + shape('M-84 -46C-90 -100 -46 -120 0 -120C46 -120 90 -100 84 -46Z', '#E8705F') + shape('M-16 -119Q-20 -84 -18 -48H18Q20 -84 16 -119Z', '#F5A093', 3.4) + shape('M-98 -46Q0 -66 98 -46Q100 -34 90 -34Q0 -52 -90 -34Q-100 -34 -98 -46Z', '#E8705F') + line('M-62 -84C-56 -96 -46 -102 -36 -106', 6, WHITE); },
      wear: function () { return fill('#6FA8DC') + shape('M-24 56L0 78L-12 90ZM24 56L0 78L12 90Z', '#94C2EC', 3.4) + line('M0 80V152', 5, '#3A4A66') + '<path d="M-60 116H60V128H-60Z" fill="#FFF0A8"/>' + line('M-60 116H60M-60 128H60', 2.6) + box(-42, 92, 24, 18, 4, '#94C2EC', 3) + shape('M30 90C24 98 24 108 31 108C38 108 38 98 30 90Z', YELLOW, 3); }
    },
    cafe: {
      name: 'Pia', about: 'Works in the airport café. Two-colored curls under a red scarf and a striped apron.', skin: '#C98A60', blush: '#E27C63', hair: '#F2A65E', hair2: '#D9667F',
      sleeve: '#F7E3C4', bottoms: '#8AC3A4', skirt: true, shoes: '#D9667F', socks: WHITE,
      back: function (c, kid) { return puff(-72, 26, 28, 7, c) + puff(74, 26, 28, 7, '#D9667F'); },
      front: function (c, kid) { return shape('M-88 8C-98 -36 -74 -93 0 -94C74 -93 98 -36 88 8C82 -4 78 -16 75 -28A18 18 0 0 1 42 -34A20 20 0 0 1 4 -38A20 20 0 0 1 -36 -34A18 18 0 0 1 -75 -26C-78 -14 -82 -4 -88 8Z', c) + shape('M-88 -30C-82 -74 -40 -98 0 -98C40 -98 82 -74 88 -30L80 -46Q0 -92 -80 -46Z', '#E8705F') + [-52, -26, 26, 52].map(function (x) { return dot(x, -66 + Math.abs(x) * 0.2, 4, WHITE, 0); }).join('') + shape('M-6 -94L-26 -116Q-34 -100 -20 -92ZM6 -94L26 -116Q34 -100 20 -92Z', '#E8705F', 3.4) + dot(0, -94, 6, '#E8705F', 3.4); },
      wear: function () { return fill('#F7E3C4') + shape('M-30 78H30L36 154H-36Z', WHITE) + line('M-18 80V152M0 80V152M18 80V152', 6, '#8AC3A4') + line('M-28 78L-34 54M28 78L34 54', 5) + box(-16, 112, 32, 22, 5, '#8AC3A4', 3.2) + shape('M-6 110V104Q0 98 6 104V110Z', '#C98A60', 3); }
    },
    traveler4: {
      name: 'Lena', about: 'Two long pink braids and a travel hat. Collects postcards.', skin: '#FDE5D3', blush: '#F9A9A9', hair: '#F08FB4',
      sleeve: '#A9D9FA', bottoms: '#86C98F', skirt: true, shoes: '#8D7BC8', socks: YELLOW,
      over: function (c) { return braid(-54, 56, 3, c, YELLOW) + braid(54, 56, 3, c, YELLOW); },
      front: function (c) { return shape('M-88 26C-98 -30 -80 -76 0 -80C80 -76 98 -30 88 26C78 10 76 -8 74 -22C44 -26 16 -36 0 -52C-16 -36 -44 -26 -74 -22C-76 -8 -78 10 -88 26Z', c) + shape('M-62 -62C-66 -112 -34 -126 0 -114C34 -126 66 -112 62 -62Z', '#F2D6A8') + shape('M-64 -78Q0 -62 64 -78L65 -58H-65Z', '#4FB3AC') + shape('M-112 -54C-108 -72 -54 -66 0 -66C54 -66 108 -72 112 -54C104 -42 54 -48 0 -48C-54 -48 -104 -42 -112 -54Z', '#F2D6A8'); },
      wear: function () { return fill('#A9D9FA') + shape('M-34 54L-26 154H-8L-14 54ZM34 54L26 154H8L14 54Z', '#5F9ED6', 3.4) + dot(0, 104, 3.2, INK, 0) + dot(0, 122, 3.2, INK, 0); }
    },
    traveler5: {
      name: 'Kofi', about: 'Short locs with a blue headband. Plays basketball.', skin: '#94604A', blush: '#D0705A', hair: '#F2C24E',
      sleeve: '#F28B87', shortSleeve: true, bottoms: '#4F86C6', shoes: WHITE, socks: '#F28B87',
      back: function (c) { return [-74, -52, -28, 0, 28, 52, 74].map(function (x) { var d = 'M' + x * 0.55 + ' -80L' + x * 1.08 + ' ' + (-126 + Math.abs(x) * 0.42); return line(d, 25) + line(d, 17, c); }).join(''); },
      front: function (c) { return shape('M-86 2C-95 -34 -72 -92 0 -92C72 -92 95 -34 86 2C82 -8 79 -20 76 -32Q0 -58 -76 -32C-79 -20 -82 -8 -86 2Z', c) + shape('M-86 -34Q0 -78 86 -34L82 -54Q0 -98 -82 -54Z', '#5E8FD6') + line('M-50 -64Q0 -84 50 -64', 3.6, '#CFE3F8'); },
      wear: function () { return fill('#F28B87') + line('M-46 60V152M46 60V152', 6, WHITE) + '<text x="0" y="130" font-family="Fredoka, sans-serif" font-weight="600" font-size="44" text-anchor="middle" fill="#FFFFFF" stroke="' + INK + '" stroke-width="5" paint-order="stroke">7</text>' + line('M-18 66C-12 78 12 78 18 66', 3.4); }
    },
    traveler3: {
      name: 'Mrs. Park', about: 'Silver blue hair in a side wave. Flies to see her sister.', skin: '#F9D8B4', blush: '#F7A896', hair: '#A9BEDD',
      sleeve: '#D988A8', bottoms: '#7A5C8E', skirt: true, shoes: '#4FB3AC', socks: WHITE,
      front: function (c) { return shape('M-90 24C-106 -34 -86 -100 -8 -104C70 -112 112 -60 98 4C100 26 88 42 74 34C82 20 80 0 74 -20C62 -10 46 -14 40 -28C24 -16 2 -24 -4 -42C-24 -26 -52 -22 -73 -22C-76 -4 -80 12 -90 24Z', c) + line('M-4 -42C-10 -66 14 -86 44 -80M40 -28C38 -48 54 -62 74 -56M-62 -56C-54 -70 -42 -78 -28 -82', 3.4) + shape('M-70 -46L-46 -62L-40 -54L-64 -38Z', '#FFE07A', 3); },
      wear: function () { return fill('#D988A8') + '<path d="M-26 64Q0 98 26 64" fill="none" stroke="' + INK + '" stroke-width="13" stroke-dasharray="1 11" stroke-linecap="round"/><path d="M-26 64Q0 98 26 64" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-dasharray="1 11" stroke-linecap="round"/>' + line('M0 98V152', 3.4) + dot(9, 112, 3, WHITE, 2.4) + dot(9, 130, 3, WHITE, 2.4); }
    },
    // ---- MORE PILOTS AND MECHANICS, for the new stories
    copilotMaya: {
      name: 'Maya', about: 'A co-pilot. Two low coral buns and a clip with a star.', skin: '#8F5E45', blush: '#CB6F55', hair: '#F28B87', markAt: [128, -78],
      sleeve: '#CFE3F8', bottoms: '#5F7FC4', longLegs: true, shoes: '#FFD166',
      back: function (c) { return dot(-84, 44, 27, c) + dot(84, 44, 27, c) + line('M-96 40Q-84 28 -72 40M72 40Q84 28 96 40', 3.2); },
      front: function (c) { return shape('M-88 18C-100 -34 -76 -95 0 -96C76 -95 100 -34 88 18C80 6 77 -8 75 -22C50 -26 22 -40 6 -62C-16 -38 -46 -26 -75 -22C-77 -8 -80 6 -88 18Z', c) + line('M6 -62C4 -72 4 -80 6 -88M-52 -56C-44 -68 -34 -76 -22 -80M56 -52C48 -66 38 -74 28 -78', 3.2) + at(-46, -52, -14, shape(STAR, YELLOW, 3.2), .72); },
      wear: function () { return fill('#CFE3F8') + shape('M-24 56L0 76L-14 90ZM24 56L0 76L14 90Z', WHITE, 3.4) + shape('M-7 72H7L10 116L0 128L-10 116Z', '#5F7FC4', 3.4) + line('M-52 62L-38 57M-52 71L-38 66M52 62L38 57M52 71L38 66', 4.5, YELLOW) + at(30, 106, 0, shape('M0 -5L4 1L18 -4Q15 6 5 6L0 11L-5 6Q-15 6 -18 -4L-4 1Z', YELLOW, 2.6), .9); }
    },
    copilotNoah: {
      name: 'Noah', about: 'A co-pilot. Big mint curls, round glasses and a red sweater under the jacket.', skin: '#E2AB7C', blush: '#EB8A74', hair: '#7CCBB0', glasses: true, markAt: [128, -78],
      sleeve: '#5E74A8', bottoms: '#F2D6A8', longLegs: true, shoes: '#E27C8E',
      front: function (c) { return shape('M-88 8C-104 -8 -104 -34 -90 -46C-96 -72 -74 -92 -52 -88C-42 -110 -10 -114 6 -100C26 -114 56 -104 62 -86C86 -88 104 -64 92 -44C106 -30 102 -6 88 8C82 -2 80 -14 78 -26C64 -18 48 -24 42 -36C28 -24 8 -26 0 -40C-12 -26 -32 -26 -42 -38C-50 -24 -66 -20 -78 -26C-80 -14 -82 -2 -88 8Z', c) + line('M-62 -62Q-50 -76 -36 -66M-14 -78Q0 -90 14 -76M36 -66Q50 -78 62 -62', 3.2); },
      wear: function () { return fill('#E8705F') + shape('M-62 54H-30C-20 90 -14 120 -14 154H-62ZM62 54H30C20 90 14 120 14 154H62Z', '#5E74A8') + shape('M-22 58Q0 78 22 58L20 70Q0 88 -20 70Z', '#F5A093', 3.4) + line('M-46 118H-26M26 118H46', 4, YELLOW) + at(38, 96, 0, shape('M0 -5L4 1L18 -4Q15 6 5 6L0 11L-5 6Q-15 6 -18 -4L-4 1Z', YELLOW, 2.6), .7); }
    },
    mechanicEli: {
      name: 'Eli', about: 'A mechanic. Swept orange hair, safety glasses on top and a blue jumpsuit.', skin: '#F8D9BD', blush: '#F5A293', hair: '#EE8F5B', freckles: '#E09A78', markAt: [144, -80],
      sleeve: '#5E8FD6', bottoms: '#5E8FD6', longLegs: true, shoes: '#6B5C86',
      front: function (c) { return shape('M-87 4C-96 -24 -94 -48 -82 -60C-86 -88 -58 -104 -30 -100C-8 -122 30 -116 38 -102C66 -104 92 -84 90 -56C96 -36 94 -14 87 4C81 -8 78 -20 76 -32C40 -34 4 -44 -20 -56C-34 -44 -56 -36 -75 -34C-78 -20 -81 -8 -87 4Z', c) + line('M-20 -56C-6 -60 14 -60 28 -56', 3.2) + line('M-86 -52Q0 -92 86 -52', 9, '#6B5C86') + shape('M-52 -88H-8Q0 -76 8 -88H52Q62 -88 60 -74L56 -60Q52 -52 40 -53L14 -56Q4 -58 0 -66Q-4 -58 -14 -56L-40 -53Q-52 -52 -56 -60L-60 -74Q-62 -88 -52 -88Z', '#CDEBFA') + line('M-40 -78L-46 -66M20 -78L14 -66', 4.5, WHITE); },
      wear: function () { return fill('#5E8FD6') + shape('M-24 56L0 80L-12 92ZM24 56L0 80L12 92Z', '#8FB1EE', 3.4) + line('M0 82V152', 3.4) + box(-44, 98, 28, 26, 5, '#8FB1EE', 3.2) + line('M-36 98V84M-26 98V88', 5, YELLOW) + box(16, 100, 28, 14, 4, WHITE, 3) + line('M-58 138H58', 9, '#FFB067') + box(-9, 131, 18, 15, 4, YELLOW, 3); }
    },
    mechanicInes: {
      name: 'Ines', about: 'A mechanic. A high blue ponytail, a red headscarf and orange overalls.', skin: '#D9A074', blush: '#EE8D72', hair: '#5B7FC7', markAt: [144, -80],
      sleeve: '#FFF1C4', shortSleeve: true, bottoms: '#F2995E', longLegs: true, shoes: '#4FB3AC',
      back: function (c) { return shape('M30 -84C44 -128 104 -122 112 -78C118 -40 98 -14 104 14C84 8 70 -18 74 -50Z', c) + line('M62 -98C84 -98 96 -76 92 -46', 3.2); },
      front: function (c) { return shape('M-87 10C-97 -34 -74 -92 0 -93C74 -92 97 -34 87 10C81 -2 78 -14 76 -28C58 -22 40 -26 28 -40C6 -24 -44 -20 -76 -30C-78 -16 -81 -2 -87 10Z', c) + shape('M-84 -36Q0 -84 84 -36L78 -62Q0 -106 -78 -62Z', '#E8705F') + [-50, -18, 18, 50].map(function (x) { return dot(x, -67 + Math.abs(x) * .12, 4, WHITE, 0); }).join('') + shape('M-66 -58L-94 -74Q-98 -56 -84 -52ZM-66 -58L-74 -88Q-54 -88 -54 -68Z', '#E8705F', 3.4); },
      wear: function () { return overalls('#FFF1C4', '#F2995E', '#F8BE93'); }
    },
    copilot: {
      name: 'Leo', about: 'The co-pilot. Orange hair, freckles and a light blue cap. Always in a good mood.', skin: '#FCE0CB', blush: '#F7A6A0', hair: '#F9A66C', markAt: [128, -78],
      sleeve: WHITE, bottoms: '#8FB1EE', longLegs: true, shoes: '#F59A90',
      freckles: '#E9A285',
      front: function (c) {
        return shape('M-88 10C-97 -10 -95 -34 -84 -56H84C95 -34 97 -10 88 10C81 0 79 -12 77 -24C60 -20 44 -26 30 -34C34 -27 34 -22 30 -17C8 -18 -12 -26 -24 -36C-24 -28 -28 -22 -34 -18C-50 -18 -64 -22 -77 -28C-79 -12 -82 0 -88 10Z', c) +
          shape('M-84 -50C-104 -92 -62 -116 0 -116C62 -116 104 -92 84 -50Q0 -72 -84 -50Z', '#A9D3F5') + shape('M-84 -52Q0 -74 84 -52L82 -36Q0 -58 -82 -36Z', WHITE) +
          shape('M-60 -44Q0 -62 60 -44Q42 -26 0 -31Q-42 -26 -60 -44Z', '#8FB1EE') + shape('M0 -99L5 -89L30 -95Q25 -81 8 -80L0 -74L-8 -80Q-25 -81 -30 -95L-5 -89Z', YELLOW, 3.2); },
      wear: function () { return fill(WHITE) + shape('M-7 66H7L11 120L0 134L-11 120Z', '#F59A90', 3.4) + shape('M-24 56L0 74L-14 88ZM24 56L0 74L14 88Z', WHITE, 3.4) + at(28, 104, 0, shape('M0 -5L4 1L18 -4Q15 6 5 6L0 11L-5 6Q-15 6 -18 -4L-4 1Z', YELLOW, 2.6)); }
    }
  };
  var EVERYBODY = Object.assign({}, KIDS, ADULTS);
  function many2(list, f) { return list.map(f).join(''); }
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
  // In a room there is something behind the little drawing, so it gets a white edge
  function edge(art) { return art.replace(/fill="(?!none)[^"]*"/g, 'fill="#FFFFFF"').replace(/stroke="[^"]*"/g, 'stroke="#FFFFFF"').replace(/stroke-width="([\d.]+)"/g, function (all, n) { return 'stroke-width="' + (+n + 8) + '"'; }); }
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
  var HEMS = {}; HEMS[YELLOW] = '#F2C35A'; HEMS[CREAM] = '#EADBC0'; HEMS[MINT] = '#7CCBA4'; // the rolled edge is a little darker than the sleeve
  // Short sleeve of a T-shirt: the first part of the same curve as the arm, with a rolled edge. The hand lies on top.
  function teeArm(kid, arm) {
    var c = arm[0].match(/-?\d*\.?\d+/g).map(Number), hand = dot(arm[1], arm[2], 14, kid.skin), bends = !/^M[^A-Z]+Q[^A-Z]+$/i.test(arm[0]);
    function on(t) { var u = 1 - t; return [u * u * c[0] + 2 * u * t * c[2] + t * t * c[4], u * u * c[1] + 2 * u * t * c[3] + t * t * c[5]]; }
    var t = 0, l = 0, p = on(0), q; while (l < 25 && t < .6) { t += .01; q = on(t); l += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; }
    var m = [c[0] + (c[2] - c[0]) * t, c[1] + (c[3] - c[1]) * t], x = p[0] - m[0], y = p[1] - m[1], n = Math.hypot(x, y), f = function (v) { return v.toFixed(1); }; x /= n; y /= n;
    function edge(along, across) { return f(p[0] + x * along - y * across) + ' ' + f(p[1] + y * along + x * across); }
    var d = 'M' + c[0] + ' ' + c[1] + 'Q' + f(m[0]) + ' ' + f(m[1]) + ' ' + f(p[0]) + ' ' + f(p[1]), hem = 'M' + edge(0, 13) + 'Q' + edge(5, 0) + ' ' + edge(0, -13);
    var b = on(t * .7), e = [c[2] + (c[4] - c[2]) * t * .7, c[3] + (c[5] - c[3]) * t * .7], bare = 'M' + f(b[0]) + ' ' + f(b[1]) + 'Q' + f(e[0]) + ' ' + f(e[1]) + ' ' + c[4] + ' ' + c[5]; if (bends) bare = arm[0]; // the arm starts inside the sleeve
    return sleeve(bare, kid.skin, 17) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="30"/><path d="M' + f(c[0] - Math.sign(c[0]) * 1.5) + ' ' + (c[1] - 1) + 'L' + d.slice(1) + '" fill="none" stroke="' + kid.sleeve + '" stroke-width="22" stroke-linejoin="round"/>' + dot(c[0], c[1], 8, kid.sleeve, 0) + shape(hem + 'L' + edge(-5, -13) + 'Q' + edge(0, 0) + ' ' + edge(-5, 13) + 'Z', kid.tee || HEMS[kid.sleeve] || kid.sleeve, 3) + hand;
  }
  function drawArm(kid, arm, long) { // long: long sleeves for everybody, for a sling or a cast
    if ((kid.tee || kid.shortSleeve) && !long) return teeArm(kid, arm);
    var hand = dot(arm[1], arm[2], 14, kid.skin);
    return sleeve(arm[0], kid.sleeve, 20) + hand;
  }

  function drawHead(kid, mood, hat) { // hat: SVG that replaces the own hat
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
      eye(-34) + eye(34) + (kid.freckles ? [[-52, 34], [-43, 39], [-55, 43], [52, 34], [43, 39], [55, 43]].map(function (f) { return dot(f[0], f[1], 2.2, kid.freckles, 0); }).join('') : '') + '<ellipse cx="' + turn + '" cy="27" rx="5.5" ry="4" fill="#C9685A"/>' + MOUTHS[mood.mouth]() + (kid.glasses ? '<g fill="none" stroke="' + INK + '" stroke-width="4.2" stroke-linecap="round"><circle cx="-34" cy="6" r="30"/><circle cx="34" cy="6" r="30"/><path d="M-5 3Q0 0 5 3M-63 2L-76 -2M63 2L76 -2"/></g>' : '') + '</g>' +
      at(0, kid.hairUp || -5, 0, kid.front(kid.hair, kid, !!hat) + (hat || '')) + (mood.brows ? '<g transform="translate(' + turn + ' 7)">' + line(BROWS[mood.brows], 4.6) + '</g>' : '');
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
    var id = 'kid-body-' + (++count), d = kid.tee ? 'M-33 58Q-39 67 -45.5 75.5C-48 100 -47 124 -46 146Q0 152 46 146C47 124 48 100 45.5 75.5Q39 67 33 58Z' : 'M-34 60C-46 74 -48 110 -46 146Q0 152 46 146C48 110 46 74 34 60Z';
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

  // The drawing only, so a scene can place it inside its own svg.
  // Clothes for dressing up, each an SVG string: apron (over the body, under head and arms), scarf (over the apron, under the chin), hat (instead of the own hat)
  function draw(id, options) {
    var kid = EVERYBODY[id], o = options || {}, mood = o.feels || MOODS[o.mood] || MOODS.smile, desk = o.place === 'desk';
    if (!kid) return '';
    var tilt = mood.look && mood.look[0] ? (mood.look[0] > 0 ? 4 : -4) : 0;
    function turned(art) { return '<g transform="rotate(' + tilt + ' 0 60)">' + art + '</g>'; }
    var head = '<g class="kid-head">' + turned(drawHead(kid, mood, o.hat)) + '</g>', longHair = kid.long ? turned(kid.long(kid.hair)) : '';
    var mark = mood.mark && o.mark !== false ? '<g class="kid-mark">' + at((o.markAt || kid.markAt || [116, -84])[0], (o.markAt || kid.markAt || [116, -84])[1], 0, (o.markAt ? edge(MARKS[mood.mark]()) : '') + MARKS[mood.mark]()) + '</g>' : '';
    var body = drawBody(kid) + (o.apron ? '<g class="kid-apron">' + o.apron + '</g>' : '') + (o.scarf ? '<g class="kid-scarf">' + o.scarf + '</g>' : '');
    if (o.place === 'face') return longHair + (kid.over ? turned(kid.over(kid.hair)) : '') + head + mark;
    var arms = o.limbs || (desk ? DESK_ARMS : ARMS)[o.arms] || (!desk && CARE_ARMS[o.arms]) || (desk ? DESK_ARMS : ARMS)[mood.arms];
    var both = '<g class="kid-arm-left">' + drawArm(kid, arms.left, o.sleeves === 'long') + '</g><g class="kid-arm-right">' + drawArm(kid, arms.right, o.sleeves === 'long') + '</g>';
    var shadow = '<ellipse cx="0" cy="' + (desk ? 236 : 198) + '" rx="' + (desk ? 146 : 66) + '" ry="9" fill="' + INK + '" opacity=".13"/>';
    if (desk) return shadow + drawDesk(false) + '<g transform="translate(0 30)">' + drawLegs(kid) + '</g>' + longHair + body + head + drawDesk(true) + openBook(0, 126) + both + mark;
    if (o.place === 'sit') { var L = kid.longLegs ? kid.bottoms : kid.skin; return longHair + body + [-1, 1].map(function (s) { return box(s * 19 - 11, 150, 22, 30, 8, L) + shape('M' + (s * 20 - 17) + ' 190V184Q' + (s * 20 - 17) + ' 172 ' + (s * 20) + ' 172T' + (s * 20 + 17) + ' 184V190Z', kid.shoes) + box(s * 19 - 19, 120, 38, 40, 17, kid.bottoms); }).join('') + head + both + (kid.over ? kid.over(kid.hair) + head : '') + mark; }
    var stick = kid.stick && arms.right[1] === 60 ? line('M64 196V122Q64 106 78 106Q88 106 88 116', 13) + line('M64 196V122Q64 106 78 106Q88 106 88 116', 6, kid.stick) : '';
    return shadow + longHair + drawLegs(kid) + body + head + stick + both + (kid.over ? kid.over(kid.hair) + head : '') + mark;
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

  // The baby and the owls. They are finished drawings: 0,0 is the middle, about 240 wide and 240 high.
  var OTHERS = [
    { id: 'baby', name: 'Baby', about: 'Laughs and waves. Too small to walk yet.', art: '<g transform="translate(0 -44) scale(.82)"><rect x="-37" y="118" width="33" height="50" rx="15" fill="#FFE08A" stroke="#514168" stroke-width="4.5"/><rect x="4" y="118" width="33" height="50" rx="15" fill="#FFE08A" stroke="#514168" stroke-width="4.5"/><path d="M-32 40Q-48 92 -40 134Q0 150 40 134Q48 92 32 40Z" fill="#FFE08A" stroke="#514168" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 60V138" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="78" r="3.6" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="9" cy="98" r="3.6" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><path d="M-32 62Q-58 74 -54 112" fill="none" stroke="#514168" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/><path d="M-32 62Q-58 74 -54 112" fill="none" stroke="#FFE08A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-54" cy="112" r="14" fill="#F7CFB0" stroke="#514168" stroke-width="4.5"/><path d="M32 62Q58 74 54 112" fill="none" stroke="#514168" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 62Q58 74 54 112" fill="none" stroke="#FFE08A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="112" r="14" fill="#F7CFB0" stroke="#514168" stroke-width="4.5"/><circle cx="-55" cy="6" r="12" fill="#F7CFB0" stroke="#514168" stroke-width="4.5"/><circle cx="55" cy="6" r="12" fill="#F7CFB0" stroke="#514168" stroke-width="4.5"/><path d="M-55 0C-55 -38 -30 -54 0 -54C30 -54 55 -38 55 0C55 34 30 50 0 50C-30 50 -55 34 -55 0Z" fill="#F7CFB0" stroke="#514168" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2 -53Q-16 -76 4 -78Q20 -76 11 -63" fill="none" stroke="#514168" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2 -53Q-16 -76 4 -78Q20 -76 11 -63" fill="none" stroke="#93D3F2" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-36 -20Q-28 -26 -18 -22M36 -20Q28 -26 18 -22" fill="none" stroke="#514168" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-24" cy="4" r="12" fill="#514168"/><circle cx="-28" cy="0" r="4.6" fill="#FFFFFF"/><circle cx="-20" cy="8" r="2.2" fill="#FFFFFF"/><circle cx="24" cy="4" r="12" fill="#514168"/><circle cx="20" cy="0" r="4.6" fill="#FFFFFF"/><circle cx="28" cy="8" r="2.2" fill="#FFFFFF"/><circle cx="-37" cy="22" r="8" fill="#F59E90"/><circle cx="37" cy="22" r="8" fill="#F59E90"/><path d="M-13 21Q0 25 13 21Q11 39 0 39Q-11 39 -13 21Z" fill="#A8506A" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>' },
    { id: 'babyCrying', name: 'Baby crying', about: 'The same baby, tired and sad.', art: '<g transform="translate(0 -44) scale(.82)"><rect x="-37" y="118" width="33" height="50" rx="15" fill="#FFE08A" stroke="#514168" stroke-width="4.5"/><rect x="4" y="118" width="33" height="50" rx="15" fill="#FFE08A" stroke="#514168" stroke-width="4.5"/><path d="M-32 40Q-48 92 -40 134Q0 150 40 134Q48 92 32 40Z" fill="#FFE08A" stroke="#514168" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 60V138" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="78" r="3.6" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="9" cy="98" r="3.6" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><path d="M-32 62Q-58 74 -54 112" fill="none" stroke="#514168" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/><path d="M-32 62Q-58 74 -54 112" fill="none" stroke="#FFE08A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-54" cy="112" r="14" fill="#F7CFB0" stroke="#514168" stroke-width="4.5"/><path d="M32 62Q58 74 54 112" fill="none" stroke="#514168" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 62Q58 74 54 112" fill="none" stroke="#FFE08A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="112" r="14" fill="#F7CFB0" stroke="#514168" stroke-width="4.5"/><circle cx="-55" cy="6" r="12" fill="#F7CFB0" stroke="#514168" stroke-width="4.5"/><circle cx="55" cy="6" r="12" fill="#F7CFB0" stroke="#514168" stroke-width="4.5"/><path d="M-55 0C-55 -38 -30 -54 0 -54C30 -54 55 -38 55 0C55 34 30 50 0 50C-30 50 -55 34 -55 0Z" fill="#F7CFB0" stroke="#514168" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2 -53Q-16 -76 4 -78Q20 -76 11 -63" fill="none" stroke="#514168" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2 -53Q-16 -76 4 -78Q20 -76 11 -63" fill="none" stroke="#93D3F2" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-36 -16L-18 -10M36 -16L18 -10M-34 4Q-25 -6 -15 4M34 4Q25 -6 15 4" fill="none" stroke="#514168" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-37" cy="20" r="8" fill="#F59E90"/><circle cx="37" cy="20" r="8" fill="#F59E90"/><path d="M-17 18Q0 8 17 18Q20 42 0 42Q-20 42 -17 18Z" fill="#A8506A" stroke="#514168" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 38Q0 28 9 38Q0 42 -9 38Z" fill="#F59E90"/><path d="M-46 14C-54 26 -53 34 -46 34C-39 34 -38 26 -46 14Z" fill="#BFE3FB" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 14C54 26 53 34 46 34C39 34 38 26 46 14Z" fill="#BFE3FB" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>' },
    { id: 'owlHannah', name: 'Ms. Hannah', about: 'The teacher owl.', art: '<g transform="scale(1.02) translate(-120 -134)"><svg x="-4" y="-14" width="248" height="246" overflow="visible" viewBox="-4 -14 248 246" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="120" cy="218" rx="64" ry="10" fill="#514168" fill-opacity="0.1"/><g display="none" class="owl-tool owl-tool-left"><g transform="translate(27,162) rotate(-8)"><rect x="-19" y="-24" width="38" height="48" rx="4" fill="#F2958F" stroke="#514168" stroke-width="3"/><path d="M-11 -24V24" fill="none" stroke="#514168" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-3 -11H11M-3 -3H7" stroke="#FFF8EE" stroke-width="4" stroke-linecap="round"/></g></g><g display="none" class="owl-tool owl-tool-right"><g transform="translate(199,146) rotate(14)"><rect x="-3" y="-34" width="6" height="74" rx="3" fill="#EBCBA3" stroke="#514168" stroke-width="3"/><circle cx="0" cy="-36" r="5" fill="#F2958F" stroke="#514168" stroke-width="2.6"/></g></g><g class="owl-wing owl-wing-left"><path d="M62 128C42 138 38 172 58 186C70 194 82 182 82 162C82 146 74 132 62 128Z" fill="#EEDA89" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="owl-wing owl-wing-right"><path d="M178 128C198 138 202 172 182 186C170 194 158 182 158 162C158 146 166 132 178 128Z" fill="#EEDA89" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="#FFEEAB"/><path d="M82 144C82 126 98 118 120 118C142 118 158 126 158 144C158 176 144 198 120 198C96 198 82 176 82 144Z" fill="#FFF8EE"/><path d="M102 156C106 162 112 162 116 156M124 156C128 162 134 162 138 156M112 172C116 178 124 178 128 172" stroke="#DFCBB8" stroke-width="3" stroke-linecap="round"/><clipPath id="o-owlHannah-career-owl-1"><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z"/></clipPath><g clip-path="url(#o-owlHannah-career-owl-1)"><path d="M50 80H94C86 126 88 172 104 212H50Z" fill="#A7E8C6" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M190 80H146C154 126 152 172 136 212H190Z" fill="#A7E8C6" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="none" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 203C90 210 86 214 91 216C96 218 100 212 102 206M102 206C103 213 105 217 109 216C113 215 111 209 109 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M146 203C150 210 154 214 149 216C144 218 140 212 138 206M138 206C137 213 135 217 131 216C127 215 129 209 131 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 142L103 133V151ZM120 142L137 133V151Z" fill="#F2958F" stroke="#514168" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="120" cy="142" r="4.5" fill="#F2958F" stroke="#514168" stroke-width="2.4"/><path d="M66 64C58 46 66 36 84 48C89 51 92 56 94 60" fill="#EEDA89" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M174 64C182 46 174 36 156 48C151 51 148 56 146 60" fill="#EEDA89" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="120" cy="86" rx="60" ry="49" fill="#FFEEAB" stroke="#514168" stroke-width="3.5"/><path d="M72 86C72 64 90 54 108 62C115 65 120 71 120 71C120 71 125 65 132 62C150 54 168 64 168 86C168 109 148 124 120 124C92 124 72 109 72 86Z" fill="#FFF6EA"/><ellipse cx="81" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><ellipse cx="159" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><circle cx="96" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="96" cy="87" r="9.5" fill="#514168"/><circle cx="92.01" cy="83.01" r="3.80" fill="#FFFFFF"/><circle cx="99.99" cy="90.99" r="1.80" fill="#FFFFFF"/><circle cx="144" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="144" cy="87" r="9.5" fill="#514168"/><circle cx="140.01" cy="83.01" r="3.80" fill="#FFFFFF"/><circle cx="147.99" cy="90.99" r="1.80" fill="#FFFFFF"/><path d="M113 96C116 93 124 93 127 96C129 99 124 108 120 109C116 108 111 99 113 96Z" fill="#F6BD7A" stroke="#514168" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><g fill="none" stroke="#514168" stroke-width="5" stroke-linecap="round"><circle cx="96" cy="87" r="19"/><circle cx="144" cy="87" r="19"/><path d="M115 84Q120 80 125 84M77 83L64 80M163 83L176 80"/></g></svg></g>' },
    { id: 'owlSamira', name: 'Dr. Samira', about: 'The doctor owl.', art: '<g transform="scale(1.02) translate(-120 -134)"><svg x="-4" y="-14" width="248" height="246" overflow="visible" viewBox="-4 -14 248 246" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="120" cy="218" rx="64" ry="10" fill="#514168" fill-opacity="0.1"/><g class="owl-wing owl-wing-left"><path d="M62 128C42 138 38 172 58 186C70 194 82 182 82 162C82 146 74 132 62 128Z" fill="#7FC5E6" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="owl-wing owl-wing-right"><path d="M178 128C198 138 202 172 182 186C170 194 158 182 158 162C158 146 166 132 178 128Z" fill="#7FC5E6" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="#9EDDFA"/><path d="M82 144C82 126 98 118 120 118C142 118 158 126 158 144C158 176 144 198 120 198C96 198 82 176 82 144Z" fill="#FFF8EE"/><path d="M102 156C106 162 112 162 116 156M124 156C128 162 134 162 138 156M112 172C116 178 124 178 128 172" stroke="#DFCBB8" stroke-width="3" stroke-linecap="round"/><clipPath id="o-owlSamira-career-owl-2"><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z"/></clipPath><g clip-path="url(#o-owlSamira-career-owl-2)"><path d="M50 80H94C86 126 88 172 104 212H50Z" fill="#FFFFFF" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M190 80H146C154 126 152 172 136 212H190Z" fill="#FFFFFF" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="none" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 203C90 210 86 214 91 216C96 218 100 212 102 206M102 206C103 213 105 217 109 216C113 215 111 209 109 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M146 203C150 210 154 214 149 216C144 218 140 212 138 206M138 206C137 213 135 217 131 216C127 215 129 209 131 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M86 126C86 148 100 158 120 158C140 158 154 148 154 126M120 158V170" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M86 126C86 148 100 158 120 158C140 158 154 148 154 126M120 158V170" fill="none" stroke="#A7E8C6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="120" cy="180" r="11" fill="#DDE6F0" stroke="#514168" stroke-width="3"/><circle cx="120" cy="180" r="5" fill="#FFFFFF" stroke="#514168" stroke-width="2.2"/><path d="M66 64C58 46 66 36 84 48C89 51 92 56 94 60" fill="#7FC5E6" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M174 64C182 46 174 36 156 48C151 51 148 56 146 60" fill="#7FC5E6" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="120" cy="86" rx="60" ry="49" fill="#9EDDFA" stroke="#514168" stroke-width="3.5"/><path d="M72 86C72 64 90 54 108 62C115 65 120 71 120 71C120 71 125 65 132 62C150 54 168 64 168 86C168 109 148 124 120 124C92 124 72 109 72 86Z" fill="#FFF6EA"/><ellipse cx="81" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><ellipse cx="159" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><circle cx="96" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="96" cy="87" r="9.5" fill="#514168"/><circle cx="92.01" cy="83.01" r="3.80" fill="#FFFFFF"/><circle cx="99.99" cy="90.99" r="1.80" fill="#FFFFFF"/><circle cx="144" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="144" cy="87" r="9.5" fill="#514168"/><circle cx="140.01" cy="83.01" r="3.80" fill="#FFFFFF"/><circle cx="147.99" cy="90.99" r="1.80" fill="#FFFFFF"/><path d="M113 96C116 93 124 93 127 96C129 99 124 108 120 109C116 108 111 99 113 96Z" fill="#F6BD7A" stroke="#514168" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></g>' },
    { id: 'owlEva', name: 'Captain Eva', about: 'The pilot owl.', art: '<g transform="scale(1.02) translate(-120 -134)"><svg x="-4" y="-14" width="248" height="246" overflow="visible" viewBox="-4 -14 248 246" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="120" cy="218" rx="64" ry="10" fill="#514168" fill-opacity="0.1"/><g class="owl-wing owl-wing-left"><path d="M62 128C42 138 38 172 58 186C70 194 82 182 82 162C82 146 74 132 62 128Z" fill="#C4635E" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="owl-wing owl-wing-right"><path d="M178 128C198 138 202 172 182 186C170 194 158 182 158 162C158 146 166 132 178 128Z" fill="#C4635E" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="#DF7C77"/><path d="M82 144C82 126 98 118 120 118C142 118 158 126 158 144C158 176 144 198 120 198C96 198 82 176 82 144Z" fill="#FFF8EE"/><path d="M102 156C106 162 112 162 116 156M124 156C128 162 134 162 138 156M112 172C116 178 124 178 128 172" stroke="#DFCBB8" stroke-width="3" stroke-linecap="round"/><clipPath id="o-owlEva-career-owl-3"><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z"/></clipPath><g clip-path="url(#o-owlEva-career-owl-3)"><rect x="50" y="80" width="140" height="130" fill="#C99A72"/><path d="M120 130V212" fill="none" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 172H102V186H80ZM138 172H160V186H138Z" fill="#B98A63" stroke="#514168" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><clipPath id="o-owlEva-ck-ob-1"><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z"/></clipPath><g class="ck-belt"><g clip-path="url(#o-owlEva-ck-ob-1)"><path d="M84 118L118 172M156 118L122 172M56 170Q120 190 184 170" fill="none" stroke="#514168" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 118L118 172M156 118L122 172M56 170Q120 190 184 170" fill="none" stroke="#EE7F7F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="none" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><g class="ck-belt"><rect x="106" y="167" width="28" height="23" rx="7" fill="#FFE07A" stroke="#514168" stroke-width="3.4"/><path d="M115 178.5h10" fill="none" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M94 203C90 210 86 214 91 216C96 218 100 212 102 206M102 206C103 213 105 217 109 216C113 215 111 209 109 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M146 203C150 210 154 214 149 216C144 218 140 212 138 206M138 206C137 213 135 217 131 216C127 215 129 209 131 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 122C94 134 146 134 162 122C166 134 158 144 144 146C134 147 126 144 120 138C114 144 106 147 96 146C82 144 74 134 78 122Z" fill="#FFF8EE" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 64C58 46 66 36 84 48C89 51 92 56 94 60" fill="#C4635E" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M174 64C182 46 174 36 156 48C151 51 148 56 146 60" fill="#C4635E" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="120" cy="86" rx="60" ry="49" fill="#DF7C77" stroke="#514168" stroke-width="3.5"/><path d="M72 86C72 64 90 54 108 62C115 65 120 71 120 71C120 71 125 65 132 62C150 54 168 64 168 86C168 109 148 124 120 124C92 124 72 109 72 86Z" fill="#FFF6EA"/><ellipse cx="81" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><ellipse cx="159" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><circle cx="96" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="96" cy="87" r="9.5" fill="#514168"/><circle cx="92.01" cy="83.01" r="3.80" fill="#FFFFFF"/><circle cx="99.99" cy="90.99" r="1.80" fill="#FFFFFF"/><circle cx="144" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="144" cy="87" r="9.5" fill="#514168"/><circle cx="140.01" cy="83.01" r="3.80" fill="#FFFFFF"/><circle cx="147.99" cy="90.99" r="1.80" fill="#FFFFFF"/><path d="M113 96C116 93 124 93 127 96C129 99 124 108 120 109C116 108 111 99 113 96Z" fill="#F6BD7A" stroke="#514168" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 88C52 50 84 30 120 30C156 30 188 50 180 88C184 104 178 114 171 116C164 110 166 98 167 86C163 64 140 60 120 64C100 60 77 64 73 86C74 98 76 110 69 116C62 114 56 104 60 88Z" fill="#C99A72" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 50C90 36 150 36 176 50" fill="none" stroke="#514168" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="77" y="29" width="40" height="28" rx="13" fill="#A9D9FA" stroke="#514168" stroke-width="3.5"/><rect x="123" y="29" width="40" height="28" rx="13" fill="#A9D9FA" stroke="#514168" stroke-width="3.5"/><path d="M86 39Q90 35 96 35M132 39Q136 35 142 35" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/></svg></g>' },
    { id: 'owlMarco', name: 'Chef Marco', about: 'The chef owl.', art: '<g transform="scale(1.02) translate(-120 -134)"><svg x="-4" y="-14" width="248" height="246" overflow="visible" viewBox="-4 -14 248 246" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="120" cy="218" rx="64" ry="10" fill="#514168" fill-opacity="0.1"/><g display="none" class="owl-tool owl-tool-right"><g transform="translate(200,140) rotate(14)"><rect x="-3" y="-8" width="6" height="50" rx="3" fill="#EBCBA3" stroke="#514168" stroke-width="3"/><path d="M-4 -8C-16 -20 -13 -42 0 -42C13 -42 16 -20 4 -8Z" fill="#DDE6F0" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -40V-10M-6 -38C-9 -26 -5 -14 -2 -9M6 -38C9 -26 5 -14 2 -9" fill="none" stroke="#514168" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></g><g class="owl-wing owl-wing-left"><path d="M62 128C42 138 38 172 58 186C70 194 82 182 82 162C82 146 74 132 62 128Z" fill="#EDB88C" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="owl-wing owl-wing-right"><path d="M178 128C198 138 202 172 182 186C170 194 158 182 158 162C158 146 166 132 178 128Z" fill="#EDB88C" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="#FED2AF"/><path d="M82 144C82 126 98 118 120 118C142 118 158 126 158 144C158 176 144 198 120 198C96 198 82 176 82 144Z" fill="#FFF8EE"/><path d="M102 156C106 162 112 162 116 156M124 156C128 162 134 162 138 156M112 172C116 178 124 178 128 172" stroke="#DFCBB8" stroke-width="3" stroke-linecap="round"/><clipPath id="kid-owl-chef"><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z"/></clipPath><g clip-path="url(#kid-owl-chef)"><rect x="50" y="80" width="140" height="130" fill="#FFFFFF"/><circle cx="109" cy="160" r="3.2" fill="#F2958F" stroke="#514168" stroke-width="2.2"/><circle cx="109" cy="176" r="3.2" fill="#F2958F" stroke="#514168" stroke-width="2.2"/><circle cx="109" cy="192" r="3.2" fill="#F2958F" stroke="#514168" stroke-width="2.2"/><circle cx="131" cy="160" r="3.2" fill="#F2958F" stroke="#514168" stroke-width="2.2"/><circle cx="131" cy="176" r="3.2" fill="#F2958F" stroke="#514168" stroke-width="2.2"/><circle cx="131" cy="192" r="3.2" fill="#F2958F" stroke="#514168" stroke-width="2.2"/></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="none" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 203C90 210 86 214 91 216C96 218 100 212 102 206M102 206C103 213 105 217 109 216C113 215 111 209 109 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M146 203C150 210 154 214 149 216C144 218 140 212 138 206M138 206C137 213 135 217 131 216C127 215 129 209 131 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 122C94 134 146 134 162 122C164 130 156 138 140 142C122 146 98 144 80 136C75 133 76 125 78 122Z" fill="#F2958F" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M132 137L142 158C144 162 154 159 152 153L144 134" fill="#F2958F" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 64C58 46 66 36 84 48C89 51 92 56 94 60" fill="#EDB88C" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M174 64C182 46 174 36 156 48C151 51 148 56 146 60" fill="#EDB88C" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="120" cy="86" rx="60" ry="49" fill="#FED2AF" stroke="#514168" stroke-width="3.5"/><path d="M72 86C72 64 90 54 108 62C115 65 120 71 120 71C120 71 125 65 132 62C150 54 168 64 168 86C168 109 148 124 120 124C92 124 72 109 72 86Z" fill="#FFF6EA"/><ellipse cx="81" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><ellipse cx="159" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><circle cx="96" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="96" cy="87" r="9.5" fill="#514168"/><circle cx="92" cy="83" r="3.8" fill="#FFFFFF"/><circle cx="100" cy="91" r="1.8" fill="#FFFFFF"/><circle cx="144" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="144" cy="87" r="9.5" fill="#514168"/><circle cx="140" cy="83" r="3.8" fill="#FFFFFF"/><circle cx="148" cy="91" r="1.8" fill="#FFFFFF"/><path d="M113 96C116 93 124 93 127 96C129 99 124 108 120 109C116 108 111 99 113 96Z" fill="#F6BD7A" stroke="#514168" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M82 34C62 34 62 8 84 8C90 -10 150 -10 156 8C178 8 178 34 158 34L156 54Q120 46 84 54Z" fill="#FFFFFF" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M106 22V34M134 22V34" fill="none" stroke="#514168" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></g>' },
    { id: 'owlTala', name: 'Captain Tala', about: 'The firefighter owl.', art: '<g transform="scale(1.02) translate(-120 -134)"><svg x="-4" y="-14" width="248" height="246" overflow="visible" viewBox="-4 -14 248 246" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="120" cy="218" rx="64" ry="10" fill="#514168" fill-opacity="0.1"/><g class="owl-wing owl-wing-left"><path d="M62 128C42 138 38 172 58 186C70 194 82 182 82 162C82 146 74 132 62 128Z" fill="#E4B944" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="owl-wing owl-wing-right"><path d="M178 128C198 138 202 172 182 186C170 194 158 182 158 162C158 146 166 132 178 128Z" fill="#E4B944" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="#FFD35C"/><path d="M82 144C82 126 98 118 120 118C142 118 158 126 158 144C158 176 144 198 120 198C96 198 82 176 82 144Z" fill="#FFF8EE"/><path d="M102 156C106 162 112 162 116 156M124 156C128 162 134 162 138 156M112 172C116 178 124 178 128 172" stroke="#DFCBB8" stroke-width="3" stroke-linecap="round"/><clipPath id="kid-owl-firefighter"><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z"/></clipPath><g clip-path="url(#kid-owl-firefighter)"><rect x="50" y="80" width="140" height="130" fill="#F2958F"/><path d="M50 164H190M50 186H190" fill="none" stroke="#514168" stroke-width="13"/><path d="M50 164H190M50 186H190" fill="none" stroke="#FFE58F" stroke-width="7"/><path d="M120 130V212" fill="none" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z" fill="none" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 203C90 210 86 214 91 216C96 218 100 212 102 206M102 206C103 213 105 217 109 216C113 215 111 209 109 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M146 203C150 210 154 214 149 216C144 218 140 212 138 206M138 206C137 213 135 217 131 216C127 215 129 209 131 204" fill="#F4BA7E" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 122C94 134 146 134 162 122C166 134 158 144 144 146C134 147 126 144 120 138C114 144 106 147 96 146C82 144 74 134 78 122Z" fill="#FFE58F" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 64C58 46 66 36 84 48C89 51 92 56 94 60" fill="#E4B944" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M174 64C182 46 174 36 156 48C151 51 148 56 146 60" fill="#E4B944" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="120" cy="86" rx="60" ry="49" fill="#FFD35C" stroke="#514168" stroke-width="3.5"/><path d="M72 86C72 64 90 54 108 62C115 65 120 71 120 71C120 71 125 65 132 62C150 54 168 64 168 86C168 109 148 124 120 124C92 124 72 109 72 86Z" fill="#FFF6EA"/><ellipse cx="81" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><ellipse cx="159" cy="103" rx="9" ry="5.5" fill="#FFD6E7"/><circle cx="96" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="96" cy="87" r="9.5" fill="#514168"/><circle cx="92" cy="83" r="3.8" fill="#FFFFFF"/><circle cx="100" cy="91" r="1.8" fill="#FFFFFF"/><circle cx="144" cy="87" r="17" fill="#FFFFFF" stroke="#514168" stroke-width="3"/><circle cx="144" cy="87" r="9.5" fill="#514168"/><circle cx="140" cy="83" r="3.8" fill="#FFFFFF"/><circle cx="148" cy="91" r="1.8" fill="#FFFFFF"/><path d="M113 96C116 93 124 93 127 96C129 99 124 108 120 109C116 108 111 99 113 96Z" fill="#F6BD7A" stroke="#514168" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 54C64 24 90 8 120 8C150 8 176 24 174 54Z" fill="#F2958F" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 58C58 47 90 49 120 49C150 49 182 47 190 58C192 67 172 65 156 62C138 59 102 59 84 62C68 65 48 67 50 58Z" fill="#F2958F" stroke="#514168" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 18L136 23V34C136 44 128 50 120 53C112 50 104 44 104 34V23Z" fill="#FFE58F" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></g>' }
  ];

  // What people can wear on top of their own clothes: draw('cookNico', { apron: KidventureKids.wear.aprons.denim[1], hat: KidventureKids.wear.hats.tall[1] })
  var WEAR = {
    aprons: {
      denim: ['Blue denim', '<path d="M-42 166Q0 185 42 166Z" fill="#514168" opacity=".16"/><g transform="scale(-1 1)"><path d="M42 112Q56 113 61 130L54 134Q50 122 42 120Z" fill="#C98F5E" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M42 112Q56 113 61 130L54 134Q50 122 42 120Z" fill="#C98F5E" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-18 88L-15 56M18 88L15 56" fill="none" stroke="#514168" stroke-width="13.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-18 88L-15 56M18 88L15 56" fill="none" stroke="#C98F5E" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-48 112C-51 130 -55 148 -55 166Q0 175 55 166C55 148 51 130 48 112C33 111 27 102 25 84Q0 87 -25 84C-27 102 -33 111 -48 112Z" fill="#7E9ADB"/><clipPath id="kidwear-1"><path d="M-48 112C-51 130 -55 148 -55 166Q0 175 55 166C55 148 51 130 48 112C33 111 27 102 25 84Q0 87 -25 84C-27 102 -33 111 -48 112Z"/></clipPath><g clip-path="url(#kidwear-1)"><path d="M35 72C39 112 42 146 40 178H80V72Z" fill="#6680C6" opacity="0.6"/><path d="M-34 118L-35.37 176H-41.37Z" fill="#6680C6" opacity="0.5"/><path d="M-1 118L3.32 176H-2.67Z" fill="#6680C6" opacity="0.5"/><path d="M32 118L42.03 176H36.03Z" fill="#6680C6" opacity="0.5"/><path d="M-44 112C-47 130 -51 143 -51 161Q0 170 51 161C51 143 47 130 44 112C29 111 23 106.5 21 88.5Q0 91.5 -21 88.5C-23 106.5 -29 111 -44 112Z" fill="none" stroke="#E4ECFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4.2 3.6"/><path d="M-17 103V108" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.35"/></g><path d="M-48 112C-51 130 -55 148 -55 166Q0 175 55 166C55 148 51 130 48 112C33 111 27 102 25 84Q0 87 -25 84C-27 102 -33 111 -48 112Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-23.5 85.5H-12.5V96L-18 100L-23.5 96Z" fill="#C98F5E" stroke="#514168" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-18" cy="92" r="2" fill="#FFE07A" stroke="#514168" stroke-width="1.4"/><path d="M12.5 85.5H23.5V96L18 100L12.5 96Z" fill="#C98F5E" stroke="#514168" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="92" r="2" fill="#FFE07A" stroke="#514168" stroke-width="1.4"/><path d="M-42 128H-9L-8.5 151L-25.5 157L-42.5 151Z" fill="#94AEE8"/><clipPath id="kidwear-2"><path d="M-42 128H-9L-8.5 151L-25.5 157L-42.5 151Z"/></clipPath><g clip-path="url(#kidwear-2)"><path d="M-45.5 126H-5.5V134.5H-45.5Z" fill="#7E9ADB"/><path d="M-39.5 134.5H-10.5" fill="none" stroke="#F1F5FF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4.2 3.6"/><path d="M-38.7 139V149L-25.5 153.4L-12.3 149V138" fill="none" stroke="#F1F5FF" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4.2 3.6"/></g><path d="M-42 128H-9L-8.5 151L-25.5 157L-42.5 151Z" fill="none" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-41.5" cy="128.5" r="2" fill="#FFE07A" stroke="#514168" stroke-width="1.4"/><circle cx="-9.5" cy="128.5" r="2" fill="#FFE07A" stroke="#514168" stroke-width="1.4"/><path d="M9 128H42L42.5 151L25.5 157L8.5 151Z" fill="#94AEE8"/><clipPath id="kidwear-3"><path d="M9 128H42L42.5 151L25.5 157L8.5 151Z"/></clipPath><g clip-path="url(#kidwear-3)"><path d="M5.5 126H45.5V134.5H5.5Z" fill="#7E9ADB"/><path d="M11.5 134.5H40.5" fill="none" stroke="#F1F5FF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4.2 3.6"/><path d="M12.3 139V149L25.5 153.4L38.7 149V138" fill="none" stroke="#F1F5FF" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4.2 3.6"/></g><path d="M9 128H42L42.5 151L25.5 157L8.5 151Z" fill="none" stroke="#514168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="128.5" r="2" fill="#FFE07A" stroke="#514168" stroke-width="1.4"/><circle cx="41.5" cy="128.5" r="2" fill="#FFE07A" stroke="#514168" stroke-width="1.4"/><path d="M-11 100H11V113Q0 119 -11 113Z" fill="#94AEE8"/><clipPath id="kidwear-4"><path d="M-11 100H11V113Q0 119 -11 113Z"/></clipPath><g clip-path="url(#kidwear-4)"><path d="M-14 98H14V104H-14Z" fill="#7E9ADB"/><path d="M-9 104H10" fill="none" stroke="#F1F5FF" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4.2 3.6"/></g><path d="M-11 100H11V113Q0 119 -11 113Z" fill="none" stroke="#514168" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'],
      coral: ['Coral stripes', '<path d="M-27 166Q0 185 27 166Z" fill="#514168" opacity=".16"/><g transform="scale(-1 1)"><path d="M42 113Q56 114 61 131L54 135Q50 123 42 121Z" fill="#F59A90" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M42 113Q56 114 61 131L54 135Q50 123 42 121Z" fill="#F59A90" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-18 88L-15 56M18 88L15 56" fill="none" stroke="#514168" stroke-width="14.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-18 88L-15 56M18 88L15 56" fill="none" stroke="#F59A90" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-48,114L-59.5 114.0Q-68.0 121.4 -59.3 127.4Q-64.9 137.4 -54.4 141.8Q-56.5 153.0 -45.1 153.7Q-44.1 164.8 -33.1 162.0Q-29.8 172.5 -20.1 166.9Q-14.9 176.6 -6.7 169.2Q0.0 177.9 6.7 169.2Q14.9 176.6 20.1 166.9Q29.8 172.5 33.1 162.0Q44.1 164.8 45.1 153.7Q56.5 153.0 54.4 141.8Q64.9 137.4 59.3 127.4Q68.0 121.4 59.5 114.0L48 114L48 125.5L44.3 136.3L37.2 145.3L27.8 151.8L17.1 155.8L5.7 157.8L-5.7 157.8L-17.1 155.8L-27.8 151.8L-37.2 145.3L-44.3 136.3L-48 125.5L-48 114Z" fill="#FFF3EE"/><clipPath id="kidwear-5"><path d="M-48,114L-59.5 114.0Q-68.0 121.4 -59.3 127.4Q-64.9 137.4 -54.4 141.8Q-56.5 153.0 -45.1 153.7Q-44.1 164.8 -33.1 162.0Q-29.8 172.5 -20.1 166.9Q-14.9 176.6 -6.7 169.2Q0.0 177.9 6.7 169.2Q14.9 176.6 20.1 166.9Q29.8 172.5 33.1 162.0Q44.1 164.8 45.1 153.7Q56.5 153.0 54.4 141.8Q64.9 137.4 59.3 127.4Q68.0 121.4 59.5 114.0L48 114L48 125.5L44.3 136.3L37.2 145.3L27.8 151.8L17.1 155.8L5.7 157.8L-5.7 157.8L-17.1 155.8L-27.8 151.8L-37.2 145.3L-44.3 136.3L-48 125.5L-48 114Z"/></clipPath><g clip-path="url(#kidwear-5)"><path d="M48 114L48 125.5L44.3 136.3L37.2 145.3L27.8 151.8L17.1 155.8L5.7 157.8L-5.7 157.8L-17.1 155.8L-27.8 151.8L-37.2 145.3L-44.3 136.3L-48 125.5L-48 114" fill="none" stroke="#F6CFC8" stroke-width="9.79" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-48,114L-59.5 114.0Q-68.0 121.4 -59.3 127.4Q-64.9 137.4 -54.4 141.8Q-56.5 153.0 -45.1 153.7Q-44.1 164.8 -33.1 162.0Q-29.8 172.5 -20.1 166.9Q-14.9 176.6 -6.7 169.2Q0.0 177.9 6.7 169.2Q14.9 176.6 20.1 166.9Q29.8 172.5 33.1 162.0Q44.1 164.8 45.1 153.7Q56.5 153.0 54.4 141.8Q64.9 137.4 59.3 127.4Q68.0 121.4 59.5 114.0L48 114L48 125.5L44.3 136.3L37.2 145.3L27.8 151.8L17.1 155.8L5.7 157.8L-5.7 157.8L-17.1 155.8L-27.8 151.8L-37.2 145.3L-44.3 136.3L-48 125.5L-48 114Z" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-59.3 127.4L-52.1 126.2M-54.4 141.8L-48.0 138.3M-45.1 153.7L-40.1 148.4M-33.1 162.0L-29.7 155.5M-20.1 166.9L-18.2 159.9M-6.7 169.2L-6.1 162.0M6.7 169.2L6.1 162.0M20.1 166.9L18.2 159.9M33.1 162.0L29.7 155.5M45.1 153.7L40.1 148.4M54.4 141.8L48.0 138.3M59.3 127.4L52.1 126.2" fill="none" stroke="#514168" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-48 114C-56 172.66 56 172.66 48 114C33 111 27 103 25 87Q18 83 12 86Q0 92 -12 86Q-18 83 -25 87C-27 103 -33 111 -48 114Z" fill="#FFFBF8"/><clipPath id="kidwear-6"><path d="M-48 114C-56 172.66 56 172.66 48 114C33 111 27 103 25 87Q18 83 12 86Q0 92 -12 86Q-18 83 -25 87C-27 103 -33 111 -48 114Z"/></clipPath><g clip-path="url(#kidwear-6)"><path d="M-55.6 78L-55.6 112L-61.44 170H-51.27L-46.4 112V78Z" fill="#F59A90"/><path d="M-38.6 78L-38.6 112L-42.65 170H-32.48L-29.4 112V78Z" fill="#F59A90"/><path d="M-21.6 78L-21.6 112L-23.86 170H-13.70L-12.4 112V78Z" fill="#F59A90"/><path d="M-4.6 78L-4.6 112L-5.08 170H5.08L4.6 112V78Z" fill="#F59A90"/><path d="M12.4 78L12.4 112L13.70 170H23.86L21.6 112V78Z" fill="#F59A90"/><path d="M29.4 78L29.4 112L32.48 170H42.65L38.6 112V78Z" fill="#F59A90"/><path d="M46.4 78L46.4 112L51.27 170H61.44L55.6 112V78Z" fill="#F59A90"/><path d="M35 72C39 112 39 138 37 170H80V72Z" fill="#DE776F" opacity="0.24"/><path d="M-20 95Q-22 101 -26 105" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/></g><path d="M-48 114C-56 172.66 56 172.66 48 114C33 111 27 103 25 87Q18 83 12 86Q0 92 -12 86Q-18 83 -25 87C-27 103 -33 111 -48 114Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-48.5 111Q0 119 48.5 111V119Q0 127 -48.5 119Z" fill="#F59A90"/><clipPath id="kidwear-7"><path d="M-48.5 111Q0 119 48.5 111V119Q0 127 -48.5 119Z"/></clipPath><g clip-path="url(#kidwear-7)"><path d="M34 90H80V150H34Z" fill="#DE776F" opacity="0.6"/></g><path d="M-48.5 111Q0 119 48.5 111V119Q0 127 -48.5 119Z" fill="none" stroke="#514168" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'],
      picnic: ['Picnic check', '<path d="M-45 166Q0 185 45 166Z" fill="#514168" opacity=".16"/><path d="M-17 84L-14 56M17 84L14 56" fill="none" stroke="#514168" stroke-width="13.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-17 84L-14 56M17 84L14 56" fill="none" stroke="#EE7F7F" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 124C-12 114 -28 104 -28 90C-28 80 -19 77 -11 78.5C-5 80 -2 83 0 87C2 83 5 80 11 78.5C19 77 28 80 28 90C28 104 12 114 0 124Z" fill="#FFFFFF"/><clipPath id="kidwear-8"><path d="M0 124C-12 114 -28 104 -28 90C-28 80 -19 77 -11 78.5C-5 80 -2 83 0 87C2 83 5 80 11 78.5C19 77 28 80 28 90C28 104 12 114 0 124Z"/></clipPath><g clip-path="url(#kidwear-8)"><path d="M0 72L0 126M11 72L11 126M-11 72L-11 126M22 72L22 126M-22 72L-22 126M33 72L33 126M-33 72L-33 126" fill="none" stroke="#EE7F7F" stroke-width="5.5" opacity=".55"/><path d="M-40 74.75Q0 74.75 40 74.75M-40 85.75Q0 85.75 40 85.75M-40 96.75Q0 96.75 40 96.75M-40 107.75Q0 107.75 40 107.75M-40 118.75Q0 118.75 40 118.75" fill="none" stroke="#EE7F7F" stroke-width="5.5" opacity=".55"/><path d="M18 70H40V126H4Q22 108 22 92Z" fill="#D9636A" opacity="0.25"/><path d="M0 124C-12 114 -28 104 -28 90C-28 80 -19 77 -11 78.5C-5 80 -2 83 0 87C2 83 5 80 11 78.5C19 77 28 80 28 90C28 104 12 114 0 124Z" fill="none" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M0 124C-12 114 -28 104 -28 90C-28 80 -19 77 -11 78.5C-5 80 -2 83 0 87C2 83 5 80 11 78.5C19 77 28 80 28 90C28 104 12 114 0 124Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 118C-11 109 -23 101 -23 90.50C-23 84 -17 82 -11 83.50C-5 85 -2 88 0 92C2 88 5 85 11 83.50C17 82 23 84 23 90.50C23 101 11 109 0 118Z" fill="none" stroke="#EE7F7F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-58,159L-59.4 166.2Q-54.9 172.8 -48.4 168.4Q-42.8 174.7 -35.7 169.9Q-29.3 176.1 -21.9 171.1Q-14.8 176.9 -7.3 171.6Q0.0 177.2 7.3 171.6Q14.8 176.9 21.9 171.1Q29.3 176.1 35.7 169.9Q42.8 174.7 48.4 168.4Q54.9 172.8 59.4 166.2L58 159L47.3 161.1L35 162.6L21.5 163.7L7.2 164.2L-7.2 164.2L-21.5 163.7L-35 162.6L-47.3 161.1L-58 159Z" fill="#FFFFFF"/><clipPath id="kidwear-9"><path d="M-58,159L-59.4 166.2Q-54.9 172.8 -48.4 168.4Q-42.8 174.7 -35.7 169.9Q-29.3 176.1 -21.9 171.1Q-14.8 176.9 -7.3 171.6Q0.0 177.2 7.3 171.6Q14.8 176.9 21.9 171.1Q29.3 176.1 35.7 169.9Q42.8 174.7 48.4 168.4Q54.9 172.8 59.4 166.2L58 159L47.3 161.1L35 162.6L21.5 163.7L7.2 164.2L-7.2 164.2L-21.5 163.7L-35 162.6L-47.3 161.1L-58 159Z"/></clipPath><g clip-path="url(#kidwear-9)"><path d="M58 159L47.3 161.1L35 162.6L21.5 163.7L7.2 164.2L-7.2 164.2L-21.5 163.7L-35 162.6L-47.3 161.1L-58 159" fill="none" stroke="#F3DDE0" stroke-width="6.3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-58,159L-59.4 166.2Q-54.9 172.8 -48.4 168.4Q-42.8 174.7 -35.7 169.9Q-29.3 176.1 -21.9 171.1Q-14.8 176.9 -7.3 171.6Q0.0 177.2 7.3 171.6Q14.8 176.9 21.9 171.1Q29.3 176.1 35.7 169.9Q42.8 174.7 48.4 168.4Q54.9 172.8 59.4 166.2L58 159L47.3 161.1L35 162.6L21.5 163.7L7.2 164.2L-7.2 164.2L-21.5 163.7L-35 162.6L-47.3 161.1L-58 159Z" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-48.4 168.4L-47.7 163.8M-35.7 169.9L-35.3 165.3M-21.9 171.1L-21.7 166.4M-7.3 171.6L-7.2 166.9M7.3 171.6L7.2 166.9M21.9 171.1L21.7 166.4M35.7 169.9L35.3 165.3M48.4 168.4L47.7 163.8" fill="none" stroke="#514168" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-48 112C-51 130 -58 142 -58 160Q0 169 58 160C58 142 51 130 48 112Q0 120 -48 112Z" fill="#FFFFFF"/><clipPath id="kidwear-10"><path d="M-48 112C-51 130 -58 142 -58 160Q0 169 58 160C58 142 51 130 48 112Q0 120 -48 112Z"/></clipPath><g clip-path="url(#kidwear-10)"><path d="M0 116L0 174M11 116L13.29 174M-11 116L-13.29 174M22 116L26.58 174M-22 116L-26.58 174M33 116L39.87 174M-33 116L-39.87 174M44 116L53.16 174M-44 116L-53.16 174M55 116L66.45 174M-55 116L-66.45 174M66 116L79.75 174M-66 116L-79.75 174M77 116L93.04 174M-77 116L-93.04 174" fill="none" stroke="#EE7F7F" stroke-width="5.5" opacity=".55"/><path d="M-80 118.75Q0 127.75 80 118.75M-80 129.75Q0 138.75 80 129.75M-80 140.75Q0 149.75 80 140.75M-80 151.75Q0 160.75 80 151.75M-80 162.75Q0 171.75 80 162.75M-80 173.75Q0 182.75 80 173.75" fill="none" stroke="#EE7F7F" stroke-width="5.5" opacity=".55"/><path d="M35 72C39 112 45 140 43 172H80V72Z" fill="#D9636A" opacity="0.25"/><path d="M-33 120L-36.80 170H-42.80Z" fill="#D9636A" opacity="0.42"/><path d="M-20 120L-20.53 170H-26.53Z" fill="#D9636A" opacity="0.42"/><path d="M-7 120L-4.26 170H-10.26Z" fill="#D9636A" opacity="0.42"/><path d="M7 120L13.26 170H7.26Z" fill="#D9636A" opacity="0.42"/><path d="M20 120L29.53 170H23.53Z" fill="#D9636A" opacity="0.42"/><path d="M33 120L45.80 170H39.80Z" fill="#D9636A" opacity="0.42"/></g><path d="M-48 112C-51 130 -58 142 -58 160Q0 169 58 160C58 142 51 130 48 112Q0 120 -48 112Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-48 111Q0 118 48 111L48.5 121Q0 129 -48.5 121Z" fill="#EE7F7F"/><clipPath id="kidwear-11"><path d="M-48 111Q0 118 48 111L48.5 121Q0 129 -48.5 121Z"/></clipPath><g clip-path="url(#kidwear-11)"><path d="M34 90H80V150H34Z" fill="#D9636A" opacity="0.7"/><path d="M-43 115Q-20 119 -2 119" fill="none" stroke="#F9B1AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-48 111Q0 118 48 111L48.5 121Q0 129 -48.5 121Z" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(0 120) rotate(0) scale(0.92)"><path d="M-3 3C-8 12 -13 18 -14 28L-6 25L-1 29C0 19 2 11 3 3Z" fill="#EE7F7F"/><clipPath id="kidwear-12"><path d="M-3 3C-8 12 -13 18 -14 28L-6 25L-1 29C0 19 2 11 3 3Z"/></clipPath><g clip-path="url(#kidwear-12)"><path d="M-5 2L3 2L-1 30Z" fill="#D9636A"/></g><path d="M-3 3C-8 12 -13 18 -14 28L-6 25L-1 29C0 19 2 11 3 3Z" fill="none" stroke="#514168" stroke-width="3.54" stroke-linecap="round" stroke-linejoin="round"/><path d="M-3 3C0 11 2 19 5 28L10 23L17 25C15 16 9 9 3 3Z" fill="#EE7F7F"/><clipPath id="kidwear-13"><path d="M-3 3C0 11 2 19 5 28L10 23L17 25C15 16 9 9 3 3Z"/></clipPath><g clip-path="url(#kidwear-13)"><path d="M0 2H9L3 14Z" fill="#D9636A"/></g><path d="M-3 3C0 11 2 19 5 28L10 23L17 25C15 16 9 9 3 3Z" fill="none" stroke="#514168" stroke-width="3.54" stroke-linecap="round" stroke-linejoin="round"/><g transform="scale(-1 1)"><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z" fill="#EE7F7F"/><clipPath id="kidwear-14"><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z"/></clipPath><g clip-path="url(#kidwear-14)"><path d="M0 -2L14 -3L15 2L0 4Z" fill="#D9636A"/><path d="M8 6Q18 10 28 2V16H8Z" fill="#D9636A" opacity="0.6"/></g><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z" fill="none" stroke="#514168" stroke-width="3.54" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z" fill="#EE7F7F"/><clipPath id="kidwear-15"><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z"/></clipPath><g clip-path="url(#kidwear-15)"><path d="M0 -2L14 -3L15 2L0 4Z" fill="#D9636A"/><path d="M8 6Q18 10 28 2V16H8Z" fill="#D9636A" opacity="0.6"/></g><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z" fill="none" stroke="#514168" stroke-width="3.54" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="-5.5" y="-5.5" width="11" height="12" rx="4" fill="#EE7F7F" stroke="#514168" stroke-width="3.54"/></g>'],
      patches: ['Patchwork', '<path d="M-41 168Q0 187 41 168Z" fill="#514168" opacity=".16"/><g transform="scale(-1 1)"><path d="M42 114Q56 115 61 132L54 136Q50 124 42 122Z" fill="#8E7CC9" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M42 114Q56 115 61 132L54 136Q50 124 42 122Z" fill="#8E7CC9" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-13 87L-10 56M13 87L10 56" fill="none" stroke="#514168" stroke-width="13.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-13 87L-10 56M13 87L10 56" fill="none" stroke="#8E7CC9" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-17 84Q0 90 17 84C20 101 32 111 48 115C51 128 54 137 54 149Q54 171 30 171H-30Q-54 171 -54 149C-54 137 -51 128 -48 115C-32 111 -20 101 -17 84Z" fill="#FFFFFF"/><clipPath id="kidwear-16"><path d="M-17 84Q0 90 17 84C20 101 32 111 48 115C51 128 54 137 54 149Q54 171 30 171H-30Q-54 171 -54 149C-54 137 -51 128 -48 115C-32 111 -20 101 -17 84Z"/></clipPath><g clip-path="url(#kidwear-16)"><g transform="translate(-52.5 81) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFE8A3"/><circle cx="5.5" cy="5.5" r="2" fill="#F5B95E"/><circle cx="15.5" cy="5.5" r="2" fill="#F5B95E"/><circle cx="10.5" cy="10.5" r="2" fill="#F5B95E"/><circle cx="5.5" cy="15.5" r="2" fill="#F5B95E"/><circle cx="15.5" cy="15.5" r="2" fill="#F5B95E"/></g><g transform="translate(-31.5 81) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FBC9D6"/><path d="M5.25 0V21M15.75 0V21" fill="none" stroke="#F08FA8" stroke-width="5.2" opacity="0.6"/><path d="M0 5.25H21M0 15.75H21" fill="none" stroke="#F08FA8" stroke-width="5.2" opacity="0.6"/></g><g transform="translate(-10.5 81) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#C9E6FB"/><path d="M3.50 0V21M10.50 0V21M17.50 0V21" fill="none" stroke="#8FB8EC" stroke-width="3.2"/></g><g transform="translate(10.5 81) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFF6DC"/><circle cx="5.5" cy="5.5" r="2" fill="#F59A90"/><circle cx="15.5" cy="5.5" r="2" fill="#F59A90"/><circle cx="10.5" cy="10.5" r="2" fill="#F59A90"/><circle cx="5.5" cy="15.5" r="2" fill="#F59A90"/><circle cx="15.5" cy="15.5" r="2" fill="#F59A90"/></g><g transform="translate(31.5 81) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#DDD2F7"/><circle cx="5.5" cy="5.5" r="2" fill="#A997E0"/><circle cx="15.5" cy="5.5" r="2" fill="#A997E0"/><circle cx="10.5" cy="10.5" r="2" fill="#A997E0"/><circle cx="5.5" cy="15.5" r="2" fill="#A997E0"/><circle cx="15.5" cy="15.5" r="2" fill="#A997E0"/></g><g transform="translate(-52.5 102) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#C6EED6"/><path d="M0 6L5.25 3L10.50 6L15.75 3L21 6M0 12.50L5.25 9.50L10.50 12.50L15.75 9.50L21 12.50M0 19L5.25 16L10.50 19L15.75 16L21 19" fill="none" stroke="#7CCB9C" stroke-width="2"/></g><g transform="translate(-31.5 102) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFF6DC"/><circle cx="5.5" cy="5.5" r="2" fill="#F59A90"/><circle cx="15.5" cy="5.5" r="2" fill="#F59A90"/><circle cx="10.5" cy="10.5" r="2" fill="#F59A90"/><circle cx="5.5" cy="15.5" r="2" fill="#F59A90"/><circle cx="15.5" cy="15.5" r="2" fill="#F59A90"/></g><g transform="translate(-10.5 102) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFE8A3"/><circle cx="5.5" cy="5.5" r="2" fill="#F5B95E"/><circle cx="15.5" cy="5.5" r="2" fill="#F5B95E"/><circle cx="10.5" cy="10.5" r="2" fill="#F5B95E"/><circle cx="5.5" cy="15.5" r="2" fill="#F5B95E"/><circle cx="15.5" cy="15.5" r="2" fill="#F5B95E"/></g><g transform="translate(10.5 102) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#DDD2F7"/><circle cx="5.5" cy="5.5" r="2" fill="#A997E0"/><circle cx="15.5" cy="5.5" r="2" fill="#A997E0"/><circle cx="10.5" cy="10.5" r="2" fill="#A997E0"/><circle cx="5.5" cy="15.5" r="2" fill="#A997E0"/><circle cx="15.5" cy="15.5" r="2" fill="#A997E0"/></g><g transform="translate(31.5 102) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#C9E6FB"/><path d="M3.50 0V21M10.50 0V21M17.50 0V21" fill="none" stroke="#8FB8EC" stroke-width="3.2"/></g><g transform="translate(-52.5 123) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#C9E6FB"/><path d="M3.50 0V21M10.50 0V21M17.50 0V21" fill="none" stroke="#8FB8EC" stroke-width="3.2"/></g><g transform="translate(-31.5 123) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#DDD2F7"/><circle cx="5.5" cy="5.5" r="2" fill="#A997E0"/><circle cx="15.5" cy="5.5" r="2" fill="#A997E0"/><circle cx="10.5" cy="10.5" r="2" fill="#A997E0"/><circle cx="5.5" cy="15.5" r="2" fill="#A997E0"/><circle cx="15.5" cy="15.5" r="2" fill="#A997E0"/></g><g transform="translate(-10.5 123) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFD3B5"/><path d="M3.50 0V21M10.50 0V21M17.50 0V21" fill="none" stroke="#F5A06E" stroke-width="3.2"/></g><g transform="translate(10.5 123) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FBC9D6"/><path d="M5.25 0V21M15.75 0V21" fill="none" stroke="#F08FA8" stroke-width="5.2" opacity="0.6"/><path d="M0 5.25H21M0 15.75H21" fill="none" stroke="#F08FA8" stroke-width="5.2" opacity="0.6"/></g><g transform="translate(31.5 123) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#C6EED6"/><path d="M0 6L5.25 3L10.50 6L15.75 3L21 6M0 12.50L5.25 9.50L10.50 12.50L15.75 9.50L21 12.50M0 19L5.25 16L10.50 19L15.75 16L21 19" fill="none" stroke="#7CCB9C" stroke-width="2"/></g><g transform="translate(-52.5 144) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFD3B5"/><path d="M3.50 0V21M10.50 0V21M17.50 0V21" fill="none" stroke="#F5A06E" stroke-width="3.2"/></g><g transform="translate(-31.5 144) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#C6EED6"/><path d="M0 6L5.25 3L10.50 6L15.75 3L21 6M0 12.50L5.25 9.50L10.50 12.50L15.75 9.50L21 12.50M0 19L5.25 16L10.50 19L15.75 16L21 19" fill="none" stroke="#7CCB9C" stroke-width="2"/></g><g transform="translate(-10.5 144) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFF6DC"/><circle cx="5.5" cy="5.5" r="2" fill="#F59A90"/><circle cx="15.5" cy="5.5" r="2" fill="#F59A90"/><circle cx="10.5" cy="10.5" r="2" fill="#F59A90"/><circle cx="5.5" cy="15.5" r="2" fill="#F59A90"/><circle cx="15.5" cy="15.5" r="2" fill="#F59A90"/></g><g transform="translate(10.5 144) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#C9E6FB"/><path d="M3.50 0V21M10.50 0V21M17.50 0V21" fill="none" stroke="#8FB8EC" stroke-width="3.2"/></g><g transform="translate(31.5 144) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFE8A3"/><circle cx="5.5" cy="5.5" r="2" fill="#F5B95E"/><circle cx="15.5" cy="5.5" r="2" fill="#F5B95E"/><circle cx="10.5" cy="10.5" r="2" fill="#F5B95E"/><circle cx="5.5" cy="15.5" r="2" fill="#F5B95E"/><circle cx="15.5" cy="15.5" r="2" fill="#F5B95E"/></g><g transform="translate(-52.5 165) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FBC9D6"/><path d="M5.25 0V21M15.75 0V21" fill="none" stroke="#F08FA8" stroke-width="5.2" opacity="0.6"/><path d="M0 5.25H21M0 15.75H21" fill="none" stroke="#F08FA8" stroke-width="5.2" opacity="0.6"/></g><g transform="translate(-31.5 165) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFE8A3"/><circle cx="5.5" cy="5.5" r="2" fill="#F5B95E"/><circle cx="15.5" cy="5.5" r="2" fill="#F5B95E"/><circle cx="10.5" cy="10.5" r="2" fill="#F5B95E"/><circle cx="5.5" cy="15.5" r="2" fill="#F5B95E"/><circle cx="15.5" cy="15.5" r="2" fill="#F5B95E"/></g><g transform="translate(-10.5 165) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#DDD2F7"/><circle cx="5.5" cy="5.5" r="2" fill="#A997E0"/><circle cx="15.5" cy="5.5" r="2" fill="#A997E0"/><circle cx="10.5" cy="10.5" r="2" fill="#A997E0"/><circle cx="5.5" cy="15.5" r="2" fill="#A997E0"/><circle cx="15.5" cy="15.5" r="2" fill="#A997E0"/></g><g transform="translate(10.5 165) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#C6EED6"/><path d="M0 6L5.25 3L10.50 6L15.75 3L21 6M0 12.50L5.25 9.50L10.50 12.50L15.75 9.50L21 12.50M0 19L5.25 16L10.50 19L15.75 16L21 19" fill="none" stroke="#7CCB9C" stroke-width="2"/></g><g transform="translate(31.5 165) rotate(0) scale(1)"><rect width="21.40" height="21.40" fill="#FFD3B5"/><path d="M3.50 0V21M10.50 0V21M17.50 0V21" fill="none" stroke="#F5A06E" stroke-width="3.2"/></g><path d="M-60 81H-52V190H-60Z" fill="#C6EED6"/><path d="M52.50 81H60V190H52.50Z" fill="#FFE8A3"/><path d="M-31.5 78V190M-10.5 78V190M10.5 78V190M31.5 78V190M-60 102H60M-60 123H60M-60 144H60M-60 165H60" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-31.5 78V190M-10.5 78V190M10.5 78V190M31.5 78V190M-60 102H60M-60 123H60M-60 144H60M-60 165H60" fill="none" stroke="#8E7CC9" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4.2 3.6"/><path d="M35 72C39 112 41 148 39 180H80V72Z" fill="#7A69B8" opacity="0.09"/><path d="M-17 84Q0 90 17 84C20 101 32 111 48 115C51 128 54 137 54 149Q54 171 30 171H-30Q-54 171 -54 149C-54 137 -51 128 -48 115C-32 111 -20 101 -17 84Z" fill="none" stroke="#8E7CC9" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M-15.83 87.9Q0 93.9 15.83 87.9C18.83 104.9 28.1 111 44.1 115C47.1 128 50.1 133.1 50.1 145.1Q50.1 167.1 26.1 167.1H-26.1Q-50.1 167.1 -50.1 145.1C-50.1 133.1 -47.1 128 -44.1 115C-28.1 111 -18.83 104.9 -15.83 87.9Z" fill="none" stroke="#C9BDEF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-17 84Q0 90 17 84C20 101 32 111 48 115C51 128 54 137 54 149Q54 171 30 171H-30Q-54 171 -54 149C-54 137 -51 128 -48 115C-32 111 -20 101 -17 84Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'],
      bistro: ['Bistro stripes', '<path d="M-40 181Q0 200 40 181Z" fill="#514168" opacity=".16"/><path d="M-48 108C-51 126 -53 163 -53 181Q0 190 53 181C53 163 51 126 48 108Q0 116 -48 108Z" fill="#6F5C93"/><clipPath id="kidwear-17"><path d="M-48 108C-51 126 -53 163 -53 181Q0 190 53 181C53 163 51 126 48 108Q0 116 -48 108Z"/></clipPath><g clip-path="url(#kidwear-17)"><path d="M35 68C39 108 40 161 38 193H80V68Z" fill="#5C4A7E" opacity="0.6"/><path d="M-32.9 120L-32.29 191H-38.29Z" fill="#5C4A7E" opacity="0.75"/><path d="M-14.1 120L-11.26 191H-17.26Z" fill="#5C4A7E" opacity="0.75"/><path d="M4.7 120L9.75 191H3.75Z" fill="#5C4A7E" opacity="0.75"/><path d="M23.5 120L30.78 191H24.78Z" fill="#5C4A7E" opacity="0.75"/><path d="M-47 108L-52.56 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-37.6 108L-42.05 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-28.20 108L-31.53 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-18.8 108L-21.02 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9.4 108L-10.51 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 108L0 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.4 108L10.51 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.8 108L21.02 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.20 108L31.53 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M37.6 108L42.05 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M47 108L52.56 191" fill="none" stroke="#F3EDFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-53 177.5Q0 186.5 53 177.5" fill="none" stroke="#F6F1FF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-42 126V146" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"/></g><path d="M-48 108C-51 126 -53 163 -53 181Q0 190 53 181C53 163 51 126 48 108Q0 116 -48 108Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-48 107Q0 114 48 107L48.5 118Q0 126 -48.5 118Z" fill="#FFFDFB"/><clipPath id="kidwear-18"><path d="M-48 107Q0 114 48 107L48.5 118Q0 126 -48.5 118Z"/></clipPath><g clip-path="url(#kidwear-18)"><path d="M34 80H80V150H34Z" fill="#DDD4EE"/></g><path d="M-48 107Q0 114 48 107L48.5 118Q0 126 -48.5 118Z" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 113Q29 110 39 112L41 158Q30 162 18 159Z" fill="#FFFDFB"/><clipPath id="kidwear-19"><path d="M19 113Q29 110 39 112L41 158Q30 162 18 159Z"/></clipPath><g clip-path="url(#kidwear-19)"><path d="M33 108L35 181H80V108Z" fill="#E3DBF0"/><path d="M15 145Q30 148 45 144" fill="none" stroke="#F59A90" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 151.5Q30 154.5 45 150.5" fill="none" stroke="#F59A90" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M19 113Q29 110 39 112L41 158Q30 162 18 159Z" fill="none" stroke="#514168" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 119L28.5 136" fill="none" stroke="#CFC4E3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-14 116) rotate(0) scale(0.7)"><path d="M-3 3C-8 12 -13 18 -14 28L-6 25L-1 29C0 19 2 11 3 3Z" fill="#FFFDFB"/><clipPath id="kidwear-20"><path d="M-3 3C-8 12 -13 18 -14 28L-6 25L-1 29C0 19 2 11 3 3Z"/></clipPath><g clip-path="url(#kidwear-20)"><path d="M-5 2L3 2L-1 30Z" fill="#DDD4EE"/></g><path d="M-3 3C-8 12 -13 18 -14 28L-6 25L-1 29C0 19 2 11 3 3Z" fill="none" stroke="#514168" stroke-width="5.71" stroke-linecap="round" stroke-linejoin="round"/><path d="M-3 3C0 11 2 19 5 28L10 23L17 25C15 16 9 9 3 3Z" fill="#FFFDFB"/><clipPath id="kidwear-21"><path d="M-3 3C0 11 2 19 5 28L10 23L17 25C15 16 9 9 3 3Z"/></clipPath><g clip-path="url(#kidwear-21)"><path d="M0 2H9L3 14Z" fill="#DDD4EE"/></g><path d="M-3 3C0 11 2 19 5 28L10 23L17 25C15 16 9 9 3 3Z" fill="none" stroke="#514168" stroke-width="5.71" stroke-linecap="round" stroke-linejoin="round"/><g transform="scale(-1 1)"><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z" fill="#FFFDFB"/><clipPath id="kidwear-22"><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z"/></clipPath><g clip-path="url(#kidwear-22)"><path d="M0 -2L14 -3L15 2L0 4Z" fill="#DDD4EE"/><path d="M8 6Q18 10 28 2V16H8Z" fill="#DDD4EE" opacity="0.6"/></g><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z" fill="none" stroke="#514168" stroke-width="5.71" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z" fill="#FFFDFB"/><clipPath id="kidwear-23"><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z"/></clipPath><g clip-path="url(#kidwear-23)"><path d="M0 -2L14 -3L15 2L0 4Z" fill="#DDD4EE"/><path d="M8 6Q18 10 28 2V16H8Z" fill="#DDD4EE" opacity="0.6"/></g><path d="M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z" fill="none" stroke="#514168" stroke-width="5.71" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="-5.5" y="-5.5" width="11" height="12" rx="4" fill="#FFFDFB" stroke="#514168" stroke-width="5.71"/></g>'],
      blocks: ['Color blocks', '<path d="M-41 168Q0 187 41 168Z" fill="#514168" opacity=".16"/><g transform="scale(-1 1)"><path d="M42 113Q56 114 61 131L54 135Q50 123 42 121Z" fill="#6F5C93" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M42 113Q56 114 61 131L54 135Q50 123 42 121Z" fill="#6F5C93" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-18 88L-15 56M18 88L15 56" fill="none" stroke="#514168" stroke-width="13.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-18 88L-15 56M18 88L15 56" fill="none" stroke="#6F5C93" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-25 91Q-25 84 -18 84H18Q25 84 25 91C26 103 33 111 48 112C51 130 54 142 54 156Q54 168 41 169Q0 173 -41 169Q-54 168 -54 156C-54 142 -51 130 -48 112C-33 111 -26 103 -25 91Z" fill="#A5E3C1"/><clipPath id="kidwear-24"><path d="M-25 91Q-25 84 -18 84H18Q25 84 25 91C26 103 33 111 48 112C51 130 54 142 54 156Q54 168 41 169Q0 173 -41 169Q-54 168 -54 156C-54 142 -51 130 -48 112C-33 111 -26 103 -25 91Z"/></clipPath><g clip-path="url(#kidwear-24)"><path d="M-60 116Q0 124 60 116V200H-60Z" fill="#FFE07A"/><path d="M0 120Q30 120 60 116V200H0Z" fill="#F59A90"/><path d="M-34 124L-34.50 178H-40.50Z" fill="#F3C85A" opacity="0.6"/><path d="M-20 124L-18.44 178H-24.44Z" fill="#F3C85A" opacity="0.6"/><path d="M18 124L25.15 178H19.15Z" fill="#E57F78" opacity="0.6"/><path d="M32 124L41.21 178H35.21Z" fill="#E57F78" opacity="0.6"/><path d="M35 72C39 112 41 148 39 180H80V72Z" fill="#E57F78" opacity="0.75"/><path d="M-60 70H60V116Q0 124 -60 116Z" fill="#A5E3C1"/><path d="M17 70C18 96 25 108 37 117H70V70Z" fill="#82CFA5" opacity="0.7"/><path d="M0 120V178" fill="none" stroke="#6F5C93" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-60 116Q0 124 60 116" fill="none" stroke="#6F5C93" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-19 91V97" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/></g><path d="M-25 91Q-25 84 -18 84H18Q25 84 25 91C26 103 33 111 48 112C51 130 54 142 54 156Q54 168 41 169Q0 173 -41 169Q-54 168 -54 156C-54 142 -51 130 -48 112C-33 111 -26 103 -25 91Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-31 131Q0 134 31 131L32 150Q32 156 25 156.5Q0 159 -25 156.5Q-32 156 -32 150Z" fill="#FFF6E3"/><clipPath id="kidwear-25"><path d="M-31 131Q0 134 31 131L32 150Q32 156 25 156.5Q0 159 -25 156.5Q-32 156 -32 150Z"/></clipPath><g clip-path="url(#kidwear-25)"><path d="M22 128H70V200H20Z" fill="#EBDCC4"/><path d="M-34 135Q0 138 34 135" fill="none" stroke="#F59A90" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-27 142V151Q0 155 27 151V141" fill="none" stroke="#CDB48F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4.2 3.6"/></g><path d="M-31 131Q0 134 31 131L32 150Q32 156 25 156.5Q0 159 -25 156.5Q-32 156 -32 150Z" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>']
    },
    hats: {
      tall: ['Tall chef\'s hat', '<path d="M-82 -74C-108 -82 -108 -124 -74 -126C-68 -148 -32 -157 -10 -142C10 -157 56 -153 66 -128C104 -130 110 -86 82 -74Q0 -104 -82 -74Z" fill="#FFFEFC"/><clipPath id="kidwear-26"><path d="M-82 -74C-108 -82 -108 -124 -74 -126C-68 -148 -32 -157 -10 -142C10 -157 56 -153 66 -128C104 -130 110 -86 82 -74Q0 -104 -82 -74Z"/></clipPath><g clip-path="url(#kidwear-26)"><path d="M58 -160C90 -124 72 -90 60 -60H120V-150Z" fill="#E6E0F2"/><path d="M-50 -88Q-56 -102 -52 -116M-18 -94Q-20 -110 -16 -124M18 -94Q22 -110 18 -124M50 -88Q58 -102 52 -116" fill="none" stroke="#CFC6E2" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-88 -98Q-89 -110 -78 -114" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="1"/></g><path d="M-82 -74C-108 -82 -108 -124 -74 -126C-68 -148 -32 -157 -10 -142C10 -157 56 -153 66 -128C104 -130 110 -86 82 -74Q0 -104 -82 -74Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-86 -40Q0 -74 86 -40L84 -76Q0 -108 -84 -76Z" fill="#FFFEFC"/><clipPath id="kidwear-27"><path d="M-86 -40Q0 -74 86 -40L84 -76Q0 -108 -84 -76Z"/></clipPath><g clip-path="url(#kidwear-27)"><path d="M54 -100L58 -30H100V-100Z" fill="#E6E0F2"/><path d="M-90 -51Q0 -85 90 -51" fill="none" stroke="#F59A90" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-86 -40Q0 -74 86 -40L84 -76Q0 -108 -84 -76Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'],
      beret: ['Red beret', '<path d="M6 -116Q8 -126 16 -130" fill="none" stroke="#514168" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 -116Q8 -126 16 -130" fill="none" stroke="#D9636A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-84 -46C-118 -66 -104 -104 -56 -114C-4 -126 72 -124 98 -92C112 -74 104 -52 82 -46Q0 -82 -84 -46Z" fill="#EE7F7F"/><clipPath id="kidwear-28"><path d="M-84 -46C-118 -66 -104 -104 -56 -114C-4 -126 72 -124 98 -92C112 -74 104 -52 82 -46Q0 -82 -84 -46Z"/></clipPath><g clip-path="url(#kidwear-28)"><path d="M60 -128C92 -96 76 -72 50 -60L90 -36L122 -60V-128Z" fill="#D9636A" opacity="0.75"/><path d="M-72 -60Q0 -92 72 -60" fill="none" stroke="#D9636A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M-82 -80Q-78 -94 -58 -100" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/></g><path d="M-84 -46C-118 -66 -104 -104 -56 -114C-4 -126 72 -124 98 -92C112 -74 104 -52 82 -46Q0 -82 -84 -46Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-86 -38Q0 -72 86 -38L84 -51Q0 -85 -84 -51Z" fill="#D9636A"/><clipPath id="kidwear-29"><path d="M-86 -38Q0 -72 86 -38L84 -51Q0 -85 -84 -51Z"/></clipPath><g clip-path="url(#kidwear-29)"><path d="M-60 -56Q-34 -65 -10 -67" fill="none" stroke="#F2A09C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-86 -38Q0 -72 86 -38L84 -51Q0 -85 -84 -51Z" fill="none" stroke="#514168" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'],
      bandana: ['Dotted bandana', '<g transform="translate(86 -42) rotate(-26) scale(1)"><path d="M-4 -2C6 -10 18 -10 34 -13L28 -1L36 10C20 11 6 8 -4 4Z" fill="#8FD3B4"/><clipPath id="kidwear-30"><path d="M-4 -2C6 -10 18 -10 34 -13L28 -1L36 10C20 11 6 8 -4 4Z"/></clipPath><g clip-path="url(#kidwear-30)"><path d="M0 0L34 -1V14H0Z" fill="#6CBD9B" opacity="0.7"/><circle cx="18" cy="-4" r="2.6" fill="#FFFFFF"/></g><path d="M-4 -2C6 -10 18 -10 34 -13L28 -1L36 10C20 11 6 8 -4 4Z" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(86 -42) rotate(38) scale(1)"><path d="M-4 -2C6 -10 18 -10 32 -13L26 -1L34 10C20 11 6 8 -4 4Z" fill="#8FD3B4"/><clipPath id="kidwear-31"><path d="M-4 -2C6 -10 18 -10 32 -13L26 -1L34 10C20 11 6 8 -4 4Z"/></clipPath><g clip-path="url(#kidwear-31)"><path d="M0 0L32 -1V14H0Z" fill="#6CBD9B" opacity="0.7"/><circle cx="18" cy="-4" r="2.6" fill="#FFFFFF"/></g><path d="M-4 -2C6 -10 18 -10 32 -13L26 -1L34 10C20 11 6 8 -4 4Z" fill="none" stroke="#514168" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-88 -34C-98 -76 -62 -106 0 -106C62 -106 98 -76 88 -34Q0 -72 -88 -34Z" fill="#8FD3B4"/><clipPath id="kidwear-32"><path d="M-88 -34C-98 -76 -62 -106 0 -106C62 -106 98 -76 88 -34Q0 -72 -88 -34Z"/></clipPath><g clip-path="url(#kidwear-32)"><path d="M52 -110C82 -84 76 -60 66 -38H110V-110Z" fill="#6CBD9B" opacity="0.7"/><circle cx="-70" cy="-62" r="4.6" fill="#FFFFFF"/><circle cx="-48" cy="-80" r="4.6" fill="#FFFFFF"/><circle cx="-22" cy="-93" r="4.6" fill="#FFFFFF"/><circle cx="8" cy="-96" r="4.6" fill="#FFFFFF"/><circle cx="38" cy="-89" r="4.6" fill="#FFFFFF"/><circle cx="62" cy="-74" r="4.6" fill="#FFFFFF"/><circle cx="-52" cy="-56" r="4.6" fill="#FFFFFF"/><circle cx="-26" cy="-70" r="4.6" fill="#FFFFFF"/><circle cx="2" cy="-75" r="4.6" fill="#FFFFFF"/><circle cx="30" cy="-69" r="4.6" fill="#FFFFFF"/><circle cx="56" cy="-52" r="4.6" fill="#FFFFFF"/><circle cx="78" cy="-52" r="4.6" fill="#FFFFFF"/><circle cx="-76" cy="-42" r="4.6" fill="#FFFFFF"/></g><path d="M-88 -34C-98 -76 -62 -106 0 -106C62 -106 98 -76 88 -34Q0 -72 -88 -34Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-89 -32Q0 -70 89 -32L87 -45Q0 -83 -87 -45Z" fill="#8FD3B4"/><clipPath id="kidwear-33"><path d="M-89 -32Q0 -70 89 -32L87 -45Q0 -83 -87 -45Z"/></clipPath><g clip-path="url(#kidwear-33)"><path d="M50 -80V-30H100V-80Z" fill="#6CBD9B" opacity="0.7"/><path d="M-88 -34Q0 -72 88 -34" fill="none" stroke="#6CBD9B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-89 -32Q0 -70 89 -32L87 -45Q0 -83 -87 -45Z" fill="none" stroke="#514168" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="85" cy="-40" r="8.5" fill="#8FD3B4" stroke="#514168" stroke-width="3.4"/>'],
      cap: ['Striped cap', '<path d="M-86 -46C-108 -84 -66 -120 0 -120C66 -120 108 -84 86 -46Q0 -80 -86 -46Z" fill="#FFFDF6"/><clipPath id="kidwear-34"><path d="M-86 -46C-108 -84 -66 -120 0 -120C66 -120 108 -84 86 -46Q0 -80 -86 -46Z"/></clipPath><g clip-path="url(#kidwear-34)"><path d="M-84.5 -40Q-96 -84 -29.5 -124H-24.5Q-84 -84 -71.5 -40Z" fill="#8FB1EE"/><path d="M-58.5 -40Q-66 -84 -20.5 -124H-15.5Q-54 -84 -45.5 -40Z" fill="#8FB1EE"/><path d="M-32.5 -40Q-36 -84 -11.5 -124H-6.5Q-24 -84 -19.5 -40Z" fill="#8FB1EE"/><path d="M-6.5 -40Q-6 -84 -2.5 -124H2.5Q6 -84 6.5 -40Z" fill="#8FB1EE"/><path d="M19.5 -40Q24 -84 6.5 -124H11.5Q36 -84 32.5 -40Z" fill="#8FB1EE"/><path d="M45.5 -40Q54 -84 15.5 -124H20.5Q66 -84 58.5 -40Z" fill="#8FB1EE"/><path d="M71.5 -40Q84 -84 24.5 -124H29.5Q96 -84 84.5 -40Z" fill="#8FB1EE"/><path d="M58 -124C88 -96 80 -70 70 -40H120V-124Z" fill="#6F7FC0" opacity="0.25"/></g><path d="M-86 -46C-108 -84 -66 -120 0 -120C66 -120 108 -84 86 -46Q0 -80 -86 -46Z" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-120" r="6.5" fill="#8FB1EE" stroke="#514168" stroke-width="3.4"/><path d="M-87 -38Q0 -72 87 -38L85 -51Q0 -85 -85 -51Z" fill="#6F95DB"/><clipPath id="kidwear-35"><path d="M-87 -38Q0 -72 87 -38L85 -51Q0 -85 -85 -51Z"/></clipPath><g clip-path="url(#kidwear-35)"><path d="M-62 -55Q-36 -65 -10 -67" fill="none" stroke="#A9C4F5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M-87 -38Q0 -72 87 -38L85 -51Q0 -85 -85 -51Z" fill="none" stroke="#514168" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-60 -47Q0 -69 60 -47C58 -30 30 -36 0 -36C-30 -36 -58 -30 -60 -47Z" fill="#8FB1EE"/><clipPath id="kidwear-36"><path d="M-60 -47Q0 -69 60 -47C58 -30 30 -36 0 -36C-30 -36 -58 -30 -60 -47Z"/></clipPath><g clip-path="url(#kidwear-36)"><path d="M-62 -34Q0 -50 62 -34V-26H-62Z" fill="#6F95DB"/><path d="M-42 -48Q-26 -53 -12 -54" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/></g><path d="M-60 -47Q0 -69 60 -47C58 -30 30 -36 0 -36C-30 -36 -58 -30 -60 -47Z" fill="none" stroke="#514168" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>']
    }
  };

  // The helper owl of any job, with a face that fits what it says. Needs career-data.js.
  //   owl('firefighter', 'happy')   0,0 is the middle, about 240 wide. tools: true shows what it holds.
  var OWL_MOODS = {
    smile: {eyes: [0, 0, 1]},
    happy: {eyes: 'closed', wings: [40, 0]},
    proud: {eyes: 'closed', wings: [70, 0]},
    thinking: {eyes: [4, -5, 1], brows: 'M81 73Q93 66 106 70M134 66Q147 58 160 66', wings: [0, 78]},
    surprised: {eyes: [0, -1, 1.12], beak: true},
    alarmed: {eyes: [0, 0, 0.62], beak: 2, brows: 'M78 66Q91 62 104 53M136 53Q149 62 162 66', wings: [104, 0], drop: 1},
    sorry: {eyes: [0, 4, 1], brows: 'M80 69Q93 66 106 58M134 58Q147 66 160 69'},
    sour: {eyes: 'squint', brows: 'M80 70Q93 70 106 78M134 78Q147 70 160 70'},
    excited: {eyes: [0, -1, 1.12], beak: true, wings: [112, 112]},
    confused: {eyes: [-4, -4, 1], brows: 'M81 73Q93 66 106 70M134 66Q147 58 160 66', wings: [30, 30]},
    worried: {eyes: [0, 3, 1.05], brows: 'M80 73Q93 70 106 62M134 62Q147 70 160 73'}
  };
  function owl(job, mood, tools) {
    var m = OWL_MOODS[mood] || OWL_MOODS.smile, art = root.buildCareerOwlSvg ? root.buildCareerOwlSvg({ owl: job }) : '';
    function eye(x) {
      if (m.eyes === 'closed') return line('M' + (x - 11) + ' 91Q' + x + ' 76 ' + (x + 11) + ' 91', 4.4);
      if (m.eyes === 'squint') return x < 120 ? line('M85 80L103 88L85 96', 4.4) : line('M155 80L137 88L155 96', 4.4);
      var px = x + m.eyes[0], py = 87 + m.eyes[1], r = 9.5 * m.eyes[2];
      return dot(x, 87, 17, WHITE, 3) + dot(px, py, r, INK, 0) + dot(px - r * 0.42, py - r * 0.42, r * 0.4, WHITE, 0) + dot(px + r * 0.42, py + r * 0.42, r * 0.19, WHITE, 0);
    }
    var a = art.indexOf('<circle cx="96" cy="87" r="17"'), b = art.indexOf('<path d="M113 96C116 93'), beak = '', top = '';
    if (m.beak) beak = m.beak === 2 ? shape('M110 101C107 129 133 129 130 101Z', '#C76B78', 2.8) : shape('M112 101C111 121 129 121 128 101Z', '#C76B78', 2.8);
    if (a > 0 && b > a) art = art.slice(0, a) + eye(96) + eye(144) + beak + art.slice(b);
    if (m.wings) art = art.replace('class="owl-wing owl-wing-left"', 'transform="rotate(' + m.wings[0] + ' 68 136)"').replace('class="owl-wing owl-wing-right"', 'transform="rotate(' + -m.wings[1] + ' 172 136)"');
    if (m.drop) top += shape('M181 66C188 76 191 81 191 86A10 10 0 0 1 171 86C171 81 174 76 181 66Z', '#A9D8F2', 3);
    if (m.brows) top += line(m.brows, 5);
    if (!tools) art = art.replace(/<g class="owl-tool /g, '<g display="none" class="owl-tool ');
    art = art.replace(/<path d="M26 202C72 194[^>]*>/, '').replace(/<\/svg>\s*$/, top + '</svg>').replace('<svg ', '<svg x="-4" y="-14" width="248" height="246" overflow="visible" ');
    return art ? '<g transform="scale(1.02) translate(-120 -134)">' + art + '</g>' : '';
  }

  root.KidventureKids = {
    others: OTHERS,
    owl: owl,
    owlMoods: Object.keys(OWL_MOODS),
    wear: WEAR,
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
