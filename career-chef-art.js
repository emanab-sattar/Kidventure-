// Career Quest: all the drawings for the Chef job (food, aprons and hats, soup, blender and cups, fridge, truck). Used by career-scenes-chef.js and career-chef-rooms.js.
// Career Quest: the CHEF job. Food for taco night (dinner kitchen) and for the milkshakes (food truck).
// Every drawing sits around 0,0 and is about 125 wide and high.
(function (root) {
  var T = root.ChefKitchen.tools, shape = T.shape, line = T.line, flat = T.flat, dot = T.dot, oval = T.oval, box = T.box, at = T.at, many = T.many, range = T.range, solid = T.solid, shine = T.shine;
  var INK = '#514168', WHITE = '#FFFFFF';
  function ring(n, f) { var d = '', i; for (i = 0; i < n; i++) { var t = i / n * 6.2832, p = f(t); d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); } return d + 'Z'; }
  function leaf(x, y, t, s, c, d) { return at(x, y, t, solid('M0 0C-15 -10 -16 -32 0 -46C16 -32 15 -10 0 0Z', c || '#86CFA0', flat('M0 2V-48C22 -30 18 -8 0 2Z', d || '#69B987') + line('M0 -6V-34', 2.8, '#CFEFD8'), 4 / s), s); }

  // ---- TACO NIGHT
  function avocadoHalf(w) {
    var o = 'M0 -62C15 -62 21 -46 27 -27C34 -7 45 7 44 28C43 51 23 63 0 63C-23 63 -43 51 -44 28C-45 7 -34 -7 -27 -27C-21 -46 -15 -62 0 -62Z';
    return solid(o, '#5E9A62', flat('M14 -66H50V70H-10C40 50 34 0 14 -66Z', '#4A8252') + '<g transform="translate(-1 2) scale(.84 .87)">' + flat(o, '#BBD96F') + '</g><g transform="translate(-2 2) scale(.7 .76)">' + flat(o, '#EAF3AE') + '</g>' + shine('M-13 -36Q-10 -45 -4 -47', 4.5, .9), w || 4.6) +
      solid('M0 4C14 4 21 14 21 25C21 38 12 45 0 45S-21 38 -21 25C-21 14 -14 4 0 4Z', '#C08457', flat('M8 0H26V50H-8Q18 34 8 0Z', '#9A6340') + shine('M-11 22Q-10 14 -4 12', 4.5, .75), 4);
  }
  function tortilla(x, y, top) { // one thin soft round
    return at(x, 0, 0, solid('M-55 ' + y + 'C-55 ' + (y - 14) + ' -28 ' + (y - 20) + ' 0 ' + (y - 20) + 'S55 ' + (y - 14) + ' 55 ' + y + 'V' + (y + 3) + 'C55 ' + (y + 17) + ' 28 ' + (y + 23) + ' 0 ' + (y + 23) + 'S-55 ' + (y + 17) + ' -55 ' + (y + 3) + 'Z', '#E9C07B', flat('M20 ' + (y - 20) + 'H64V' + (y + 28) + 'H10Z', '#D9AA62') + '<ellipse cx="0" cy="' + y + '" rx="55" ry="20" fill="#FBE6B4"/>' + (top ? many([[-32, -5, 8, 3.2], [2, -12, 9, 3], [26, -5, 9, 3.6], [-14, 3, 7, 3], [38, 3, 4, 2]], function (p) { return '<ellipse cx="' + p[0] + '" cy="' + (y + p[1]) + '" rx="' + p[2] + '" ry="' + p[3] + '" fill="#DDA65C"/>'; }) + shine('M-43 ' + (y - 6) + 'Q-32 ' + (y - 14) + ' -18 ' + (y - 16), 3.6, .9) : ''), 4.4));
  }
  var KIDNEY = 'M-24 4C-27 -11 -13 -19 1 -18C16 -19 28 -10 25 5C23 16 11 17 7 8C4 1 -4 1 -7 8C-11 17 -22 15 -24 4Z';
  function cucSlice(x, y, r) { return at(x, y, 0, dot(0, 0, r, '#5FAE70', 4) + dot(0, 0, r - 6, '#E4F4CB', 0) + many(range(6), function (i) { var a = i * 1.047 + .3; return at(Math.cos(a) * r * .38, Math.sin(a) * r * .38, a * 57.3 + 90, '<ellipse rx="2.6" ry="5" fill="#A9D38B"/>'); }) + shine('M' + -r * .55 + ' ' + -r * .3 + 'Q' + -r * .4 + ' ' + -r * .55 + ' ' + -r * .1 + ' ' + -r * .6, 3.4, .95)); }
  var FOOD = {
    avocado: function () { return at(30, -4, 24, solid('M0 -58C14 -58 19 -43 25 -25C32 -6 42 7 41 26C40 48 21 58 0 58C-21 58 -40 48 -41 26C-42 7 -32 -6 -25 -25C-19 -43 -14 -58 0 -58Z', '#5E9A62', flat('M6 -62C40 0 30 40 -8 62H50V-62Z', '#477C50') + many([[-10, 10], [6, 26], [14, 4], [-20, 30], [0, -14], [22, 30], [2, 46]], function (p) { return dot(p[0], p[1], 2.4, '#8DBE85', 0); }), 5), .9) + box(27, -64, 9, 13, 3, '#A9714F', 3.6) + at(-18, 4, -10, avocadoHalf(), .98); },
    tortilla: function () { return solid('M-54 10L-72 -8L-66 40Q-62 60 -38 60H38Q62 60 66 40L72 -8L54 10Z', '#8FB1EE', flat('M20 -10H76V66H30Z', '#7196DC'), 4.4) + many([[2, 18], [-3, 9], [3, 0], [-2, -9], [2, -18], [-2, -27]], function (p, i) { return tortilla(p[0], p[1], i === 5); }) +
      solid('M-72 -8Q-52 24 -10 30Q34 28 72 -8L66 40Q62 60 38 60H-38Q-62 60 -66 40Z', '#8FB1EE', flat('M24 -10H76V66H34Z', '#7196DC') + line('M-60 22Q-44 38 -22 43M62 20Q46 38 24 43', 4, '#DCE8FD') + many([[-38, 46], [-12, 52], [14, 52], [40, 46]], function (p) { return dot(p[0], p[1], 3, '#DCE8FD', 0); }), 4.4) +
      at(6, 22, -5, solid('M-40 16C-40 -10 -22 -26 0 -26S40 -10 40 16Q40 21 34 21H-34Q-40 21 -40 16Z', '#FBE6B4', flat('M14 -30H46V26H20Q32 0 14 -30Z', '#EFCB8B') + many([[-20, 4, 7], [-2, -12, 6], [12, 8, 7], [24, -4, 4]], function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[2] * .62 + '" fill="#DDA65C"/>'; }) + shine('M-31 6Q-27 -10 -14 -17', 4, .95), 4.4)); },
    cabbage: function () {
      return solid('M-13 50H13L10 66Q0 70 -10 66Z', '#F4EAFA', '', 4.4) + solid(ring(90, function (t) { var r = 59 + 1.5 * Math.sin(7 * t) + .9 * Math.sin(11 * t + 1); return [Math.cos(t) * r * 1.02, Math.sin(t) * r * .96]; }), '#9468BC', flat('M34 -66H70V66H-10C44 44 52 -20 34 -66Z', '#7A50A4') + flat(ring(80, function (t) { var r = 50 + 2.6 * Math.sin(8 * t + 1); return [Math.cos(t) * r - 1, Math.sin(t) * r * .94]; }), '#CDA8E6') + flat(ring(80, function (t) { var r = 37 + 2.6 * Math.sin(7 * t); return [Math.cos(t) * r - 1, Math.sin(t) * r * .94 + 2]; }), '#A77BCB') + flat(ring(80, function (t) { var r = 27 + 2.4 * Math.sin(6 * t + 2); return [Math.cos(t) * r - 1, Math.sin(t) * r * .94 + 4]; }), '#DDC2F0') +
        flat('M-13 62C-9 40 -8 22 0 4C8 22 9 40 13 62Z', '#FFF9FF') + line('M0 44C-14 34 -28 30 -44 8M0 44C14 34 28 30 44 8M0 22C-10 12 -18 2 -22 -20M0 22C10 12 18 2 22 -20M0 8C-2 -8 0 -20 2 -34M-24 32C-34 22 -40 10 -42 -6M24 32C34 22 40 10 42 -6', 5, '#FFF9FF') + shine('M-50 -14Q-44 -36 -26 -47', 4.6, .75), 4.6);
    },
    shrimp: function () {
      function one() {
        var out = [], inn = [], i, n = 60; for (i = 0; i <= n; i++) { var k = i / n, a = (205 - 265 * k) * Math.PI / 180, w = 9 + 13 * Math.sin(Math.min(1, k * 1.15) * 1.57), r = 34 + k * 3; if (k > .88) w *= Math.sqrt(Math.max(0, 1 - Math.pow((k - .88) / .12, 2))); out.push([Math.cos(a) * (r + w), -Math.sin(a) * (r + w) * .98]); inn.unshift([Math.cos(a) * (r - w), -Math.sin(a) * (r - w)]); }
        var d = 'M' + out.concat(inn).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z';
        var tail = at(-32, 17, 0, at(0, 0, 208, solid('M0 4C-12 -8 -14 -26 -4 -36C8 -28 9 -10 0 4Z', '#F2766C', flat('M0 -38H14V6H0Z', '#D95F5C'), 4)) + at(3, 0, 158, solid('M0 4C-10 -8 -12 -24 -2 -34C10 -26 10 -8 0 4Z', '#F2766C', flat('M0 -38H14V6H0Z', '#D95F5C'), 4)));
        return tail + line('M-8 -17L-3 -4M9 -17L8 -3M20 -6L12 3', 9) + line('M-8 -17L-3 -4M9 -17L8 -3M20 -6L12 3', 3, '#F98F7C') + solid(d, '#FFB39C', flat('M-60 0A60 58 0 0 1 60 20L46 24A40 40 0 0 0 -44 6Z', '#F98F7C') + many([168, 134, 100, 66, 32, 0], function (g) { var a = g * Math.PI / 180, q = a - .2; return line('M' + (Math.cos(a) * 60).toFixed(1) + ' ' + (-Math.sin(a) * 60).toFixed(1) + 'Q' + (Math.cos(q) * 38).toFixed(1) + ' ' + (-Math.sin(q) * 38).toFixed(1) + ' ' + (Math.cos(a) * 14).toFixed(1) + ' ' + (-Math.sin(a) * 14).toFixed(1), 4, '#E5685F'); }) + shine('M-34 -34Q-22 -47 -6 -49', 5, .85), 4.6);
      }
      return at(4, 4, -8, one(), 1.06);
    },
    beans: function () {
      return many([[-20, -36, -16], [26, -30, 28], [-40, -4, -30], [42, -2, 22], [0, -8, -4]], function (p) { return at(p[0], p[1], p[2], solid('M-31 5C-35 -14 -17 -25 2 -24C21 -25 36 -13 32 7C29 21 13 21 10 9C6 -2 -6 -2 -10 9C-14 21 -28 19 -31 5Z', '#A0607A', flat('M8 -28H40V26H8Q26 6 8 -28Z', '#80465F') + shine('M-15 -3Q-13 -10 -4 -11', 4.4, .9), 4.2)); }) +
        solid('M-62 2H62C62 32 42 54 22 54H-22C-42 54 -62 32 -62 2Z', '#FFD978', flat('M22 -4H70V60H-6Q34 34 22 -4Z', '#EDB94F') + line('M-60 20Q0 36 60 20', 6, '#FFF3C8') + shine('M-50 12Q-47 30 -36 41', 5, .85), 4.6) + box(-28, 52, 56, 10, 5, '#EDB94F', 4.2) + box(-67, -5, 134, 13, 6, '#FFE9A6', 4.2);
    },
    radish: function () {
      return leaf(-14, -20, -34, 1.02) + leaf(-2, -22, 24, .96) + leaf(-10, -22, -4, 1.16) +
        solid('M-10 -28C16 -34 34 -16 32 8C30 28 10 38 2 48C-1 54 -4 62 -12 66C-10 56 -14 50 -20 44C-38 34 -52 22 -50 2C-48 -18 -32 -30 -10 -28Z', '#EE6C95', flat('M10 -34C26 -6 16 24 -18 36L-12 70H50V-34Z', '#D24F7B') + flat('M-40 24C-20 36 6 34 24 18L0 72H-24Z', '#FFF6F8') + shine('M-37 0Q-35 -14 -22 -18', 5.4, .8), 4.6) +
        at(38, 36, 0, dot(0, 0, 25, '#EE6C95', 4.2) + dot(0, 0, 19, '#FFFDFE', 0) + many(range(8), function (i) { return line('M0 -6V-13', 2.8, '#F6BBD0', ' transform="rotate(' + i * 45 + ')"'); }));
    },
    cucumber: function () {
      return at(-6, -12, -28, solid('M-58 -20C-70 -18 -72 18 -58 21H40C52 20 54 -18 40 -21Z', '#6DB97C', flat('M-74 4C-30 10 20 10 60 0V28H-74Z', '#4E9A62') + many([[-44, -8], [-20, -12], [6, -9], [26, -13], [-32, 8], [-6, 6], [18, 9]], function (p) { return shine('M' + p[0] + ' ' + p[1] + 'h7', 3.4, .5); }) + shine('M-50 -13H-28', 4.6, .8), 4.6) + '<g transform="translate(41 0)">' + oval(0, 0, 13, 20.5, '#E4F4CB', 4.4) + '<ellipse rx="6" ry="11" fill="#C4E3A6"/></g>') + cucSlice(-12, 38, 25) + cucSlice(34, 32, 25);
    }
  };
  // a taco. `list` says what is in it: it peeks out along the top
  var IN = { avocado: ['#CFE58A', '#8CBF68'], shrimp: ['#FFA893', '#E5685F'], cabbage: ['#B98BD8', '#8A5CB3'], beans: ['#7C5F8C', '#604570'], radish: ['#FFF6F8', '#EE6C95'], cucumber: ['#DDF2C4', '#5FAE70'], chicken: ['#F6CE93', '#C98645'], cheese: ['#FFDC6B', '#EDB23C'] };
  FOOD.chicken = function () { // grilled chicken, cut into slices
    function slice(x, y, r) { return at(x, y, r, solid('M-15 -40C-4 -50 14 -46 18 -30C24 -6 20 24 10 40C2 50 -14 46 -17 32C-23 8 -24 -20 -15 -40Z', '#F6CE93', flat('M4 -52C22 -20 14 20 -8 50H40V-52Z', '#E3A964') + line('M-18 -22L16 -34M-21 0L20 -12M-19 22L17 10', 5, '#A8662F') + shine('M-11 -32Q-15 -22 -15 -12', 4, .8), 4.4)); }
    return slice(-38, 6, -22) + slice(-12, -2, -8) + slice(14, -2, 6) + slice(40, 6, 20);
  };
  FOOD.cheese = function () { return solid('M-60 8L34 -40Q62 -34 62 2V36Q62 42 56 42H-54Q-60 42 -60 36Z', '#FFDC6B', flat('M-64 8H66V46H-64Z', '#FFD04F') + flat('M30 8H66V46H22Z', '#EDB23C') + line('M-58 9H62', 3.6, '#E0A233') + dot(-30, 27, 8, '#EDB23C', 3) + dot(6, 20, 5.5, '#EDB23C', 3) + dot(38, 29, 8, '#D99B2E', 3) + shine('M-34 -2L4 -21', 5, .8), 4.6); };
  function bit(k) { var c = IN[k]; if (k === 'chicken') return at(0, 0, 0, solid('M-20 6C-24 -6 -14 -14 0 -13S22 -8 20 4C18 14 -14 16 -20 6Z', c[0], flat('M-24 6C-6 10 10 6 14 -14H26V18H-24Z', '#E3A964') + line('M-11 -9L-5 9M3 -11L9 8', 3.4, c[1]), 3.6)); if (k === 'cheese') return line('M-15 6Q-4 -10 14 -8M-10 -8Q4 -2 15 8', 10.5) + line('M-15 6Q-4 -10 14 -8M-10 -8Q4 -2 15 8', 5, c[0]); return k === 'avocado' ? solid('M-16 12C-20 -8 -6 -20 14 -18C18 -4 6 12 -16 12Z', c[0], flat('M-20 14C0 12 14 0 14 -20L22 -18V16Z', c[1]), 3.6) : k === 'shrimp' ? at(0, 0, 0, FOOD.shrimp(), .33).replace(/stroke-width="4\.6"/g, 'stroke-width="10.5"') : k === 'cabbage' ? line('M-14 10Q-12 -10 -2 -14M-2 12Q-2 -8 10 -12M8 12Q10 0 18 -4', 10) + line('M-14 10Q-12 -10 -2 -14M-2 12Q-2 -8 10 -12M8 12Q10 0 18 -4', 4.6, c[0]) : k === 'beans' ? many([[-9, 2, 20], [10, -6, -24]], function (p) { return at(p[0], p[1], p[2], solid(KIDNEY, c[0], shine('M-14 -3Q-12 -9 -4 -10', 4.4, .9), 5.6), .6); }) : dot(0, 0, 16, c[1], 3.6) + dot(0, 0, 11, c[0], 0); }
  // The three sauces. drizzle: a wavy line of sauce with its own edge and light
  var SAUCE = { salsa: ['#E9574F', '#C23E3C', 'Tomato sauce'], lime: ['#9FD06A', '#74AC45', 'Lime sauce'], creamy: ['#FFF6E4', '#E6D3B4', 'Yogurt sauce'] };
  function drizzle(d, k, w) { w = w || 9; var c = SAUCE[k]; return line(d, w + 6.5) + line(d, w, c[0]) + '<path d="' + d + '" fill="none" stroke="' + c[1] + '" stroke-width="' + (w * .3).toFixed(1) + '" stroke-linecap="round" stroke-linejoin="round" transform="translate(' + (w * .16).toFixed(1) + ' ' + (w * .26).toFixed(1) + ')"/>' + '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="' + (w * .2).toFixed(1) + '" stroke-linecap="round" stroke-dasharray="14 26" opacity=".75" transform="translate(' + (-w * .16).toFixed(1) + ' ' + (-w * .24).toFixed(1) + ')"/>'; }
  FOOD.bottle = function (k) { // a soft bottle to squeeze. 0,0 is the middle, 130 tall
    var c = SAUCE[k]; return solid('M-7 -44L-3 -64H3L7 -44Z', c[0], flat('M1 -66H10V-42H3Z', c[1]), 4.2) + box(-21, -46, 42, 14, 5, c[1], 4.2) + solid('M-22 -32H22Q29 -30 29 -20V52Q29 62 19 62H-19Q-29 62 -29 52V-20Q-29 -30 -22 -32Z', c[0], flat('M12 -36H34V66H2Q18 20 12 -36Z', c[1]) + shine('M-19 -18V14', 5.5, .85), 4.6) + solid('M-29 2H29V38H-29Z', '#FFFDF8', '', 3.8) + (k === 'salsa' ? dot(0, 21, 11, '#EE6A5F', 3.4) + solid('M-7 11L0 14L7 11L3 6H-3Z', '#6DB97C', '', 2.6) : k === 'lime' ? dot(0, 20, 12, '#9FD06A', 3.4) + dot(0, 20, 7.5, '#E6F6C9', 0) + line('M0 13V27M-7 20H7', 2.4, '#9FD06A') : solid('M-11 14H11L8 30H-8Z', '#EAF3FF', '', 3.4) + line('M-7 14Q0 6 7 14', 3.4));
  };
  // a taco. `list` says what is in it, and it lies in there in two rows. sauce: what runs over the filling
  FOOD.taco = function (list, sauce) {
    list = list || ['cabbage', 'shrimp', 'avocado', 'radish', 'beans']; var n = list.length;
    var BACK = [[-44, -16, -48], [-25, -36, -26], [0, -46, 0], [25, -39, 24], [46, -20, 46]], FRONT = [[-49, 4, -40], [-34, -20, -18], [-11, -33, 10], [14, -33, -8], [36, -21, 20], [52, 0, 44]];
    return solid('M-50 32C-52 -28 -24 -60 12 -60S74 -30 74 28Q74 42 62 42H-38Z', '#EDB95C', flat('M36 -64H80V48H50Z', '#D79E43') + shine('M-14 -48Q0 -54 14 -53', 4, .6), 4.6) +
      many(n ? BACK : [], function (p, i) { return at(p[0] + 3, p[1], p[2], bit(list[(i + 1) % n]), 1.02); }) + many(n ? FRONT : [], function (p, i) { return at(p[0], p[1], p[2], bit(list[i % n]), .98); }) + (sauce ? drizzle('M-44 -2Q-42 -26 -30 -20T-14 -36T4 -30T20 -40T34 -20T48 -10', sauce, 7) : '') +
      solid('M-66 40C-66 -4 -38 -27 -3 -27S61 -4 61 40Q61 48 52 48H-57Q-66 48 -66 40Z', '#FBD27C', flat('M20 -32C48 -10 50 26 37 52H68V-32Z', '#EDB552') + flat('M-66 40C-66 -4 -38 -27 -3 -27S61 -4 61 40H55C53 4 30 -18 -3 -18S-58 4 -60 40Z', '#FFE6A8', .9) +
        many([[-40, 18, 6, 4], [-15, -4, 5, 3.4], [-20, 31, 6.4, 4.4], [9, 13, 5.4, 3.8], [28, 30, 6, 4], [-47, 37, 4, 3], [24, -4, 5, 3.4], [43, 14, 4.4, 3.4], [-2, 35, 3.4, 2.4]], function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[3] + '" fill="#DD9B40" opacity=".85"/>'; }) + shine('M-52 24Q-47 2 -29 -10', 5.4, .9), 4.6);
  };

  // ---- MILKSHAKES
  FOOD.icecream = function () {
    function scoop(x, y, c, d, l) { return at(x, y, 0, solid('M-31 6C-36 -20 -20 -34 0 -34S36 -20 31 6C32 16 22 18 18 10C14 20 4 20 1 11C-4 20 -14 19 -17 10C-22 17 -32 15 -31 6Z', c, flat('M10 -38C26 -16 20 8 6 24H42V-38Z', d) + shine('M-20 -8Q-18 -22 -6 -26', 5.4, .95), 4.6)); }
    return at(30, -34, 24, solid('M-11 -32H11V34H-11Z', '#F3BE7E', flat('M2 -36H16V38H2Z', '#DD9F5C') + line('M-14 -16H14M-14 0H14M-14 16H14M0 -34V34', 2.8, '#C98B48'), 4.4)) + scoop(0, -34, '#FFF3CF', '#F2DAA0') + scoop(-24, -8, '#F9B9D2', '#EE98B9') + scoop(25, -7, '#BFE8D0', '#98D3B2') +
      solid('M-52 4H52L43 56Q42 62 35 62H-35Q-42 62 -43 56Z', '#8FB1EE', flat('M18 -2H56V66H4Q26 30 18 -2Z', '#7196DC') + flat('M-54 24Q-26 36 0 26T54 26V42Q26 34 0 43T-54 40Z', '#FFFDF8') + shine('M-41 14L-39 20', 4.6, .85), 4.6) + box(-58, -3, 116, 14, 7, '#C5D7F8', 4.4) + solid('M-36 -5C-38 10 -36 20 -30 20S-23 12 -24 4C-22 -2 -16 -2 -14 -5Z', '#F9B9D2', '', 4);
  };
  FOOD.milk = function () {
    return solid('M-17 -44H17V-30C17 -18 34 -14 34 6V52Q34 62 24 62H-24Q-34 62 -34 52V6C-34 -14 -17 -18 -17 -30Z', '#D9EEF9', flat('M-40 -2Q-18 -10 0 -3T40 -3V66H-40Z', '#FFFFFF') + flat('M14 -48H40V66H2Q26 30 14 -14Z', '#B9D6EC', .7) + shine('M-24 8V34', 5.4, 1), 4.6) + solid('M-34 12Q0 22 34 12V44Q0 54 -34 44Z', '#8FB1EE', flat('M12 8H40V56H4Z', '#7196DC'), 4.2) + flat('M0 18C10 28 12 42 0 43C-12 42 -10 28 0 18Z', WHITE) + box(-22, -62, 44, 20, 7, '#8FB1EE', 4.6) + shine('M-13 -54H0', 4, .8);
  };
  FOOD.banana = function () {
    function one() { return solid('M-54 -40C-52 0 -22 34 24 36C40 37 52 32 58 24C62 18 58 14 52 14C10 12 -16 -10 -34 -46C-38 -56 -54 -52 -54 -40Z', '#FFE071', flat('M-58 -34C-50 14 -10 38 62 28L60 50H-60Z', '#F4C443') + line('M-42 -34C-32 -4 -4 20 40 24', 3.4, '#E3AC32') + flat('M46 8H66V34H46Z', '#8A6647') + shine('M-34 -26Q-26 -12 -16 -4', 5, .85), 4.8); }
    return at(4, 16, 4, one(), .98) + at(8, -4, -12, one(), .98) + solid('M-52 -50L-46 -64H-34L-30 -46L-40 -36Z', '#A9834F', flat('M-40 -66H-28V-34H-42Z', '#8A6647'), 4.2);
  };
  FOOD.cherries = function () {
    function ball(x, y) { return at(x, y, 0, solid('M0 -24C10 -31 32 -24 31 1C30 22 14 31 0 30C-14 31 -30 22 -31 1C-32 -24 -10 -31 0 -24Z', '#EC5F74', flat('M12 -32C24 -4 12 20 -14 27L-6 36H36V-32Z', '#C9445E') + shine('M-20 0Q-19 -14 -9 -17', 5.6, .85), 4.8) + line('M-7 -21Q0 -16 7 -21', 3.4, '#A8334C')); }
    return line('M-28 6C-24 -24 -6 -46 14 -56M32 10C34 -18 26 -40 14 -56', 9) + line('M-28 6C-24 -24 -6 -46 14 -56M32 10C34 -18 26 -40 14 -56', 3.4, '#8CBF68') + leaf(14, -54, 82, 1, '#8ED19B', '#6DB97C') + box(6, -63, 15, 10, 4, '#8A6647', 3.8) + ball(-29, 30) + ball(33, 32);
  };
  FOOD.pineapple = function () {
    return many([[-3, -22, -54, .8], [3, -22, 54, .8], [-3, -24, -28, 1.1], [3, -24, 28, 1.1], [0, -22, 0, 1.28]], function (p) { return at(p[0], p[1], p[2], solid('M-11 6C-14 -14 -8 -32 0 -44C8 -32 14 -14 11 6Z', '#79C48C', flat('M0 8V-46C16 -28 16 -8 12 8Z', '#58A772'), 4.4 / p[3]), p[3]); }) +
      solid('M0 -26C26 -26 40 -6 40 18C40 46 24 64 0 64S-40 46 -40 18C-40 -6 -26 -26 0 -26Z', '#FFCF5C', flat('M16 -30H48V68H-6C30 44 34 0 16 -30Z', '#EFAE3E') + line('M-52 8L4 66M-46 -20L38 66M-18 -30L52 40M14 -30L52 8M52 8L-4 66M46 -20L-38 66M18 -30L-52 40M-14 -30L-52 8', 3.4, '#CF8B2C') + many([[-1, -8], [-14, 6], [13, 6], [0, 20], [-27, 20], [27, 20], [-14, 34], [13, 34], [0, 48]], function (p) { return dot(p[0], p[1], 2.8, '#FFF0B8', 0); }) + shine('M-31 8Q-29 -8 -18 -16', 5, .8), 4.8);
  };
  FOOD.kiwi = function () {
    return at(26, -14, 24, solid('M-42 0C-42 -24 -22 -34 2 -34S44 -22 44 2S24 36 0 36S-42 24 -42 0Z', '#B48A5C', flat('M10 -38C34 -14 22 22 -20 38H50V-38Z', '#966E45') + many([[-24, -8], [-10, -20], [6, -10], [-14, 8], [12, -24], [24, 0], [6, 14], [26, 18], [-4, 26]], function (p) { return line('M' + p[0] + ' ' + p[1] + 'l4 -5', 2.8, '#E0BE8F'); }), 4.6)) +
      at(-14, 16, -8, solid('M-47 0C-47 -27 -25 -42 0 -42S47 -27 47 0S25 43 0 43S-47 27 -47 0Z', '#B48A5C', '<ellipse cx="-1" cy="0" rx="40" ry="36" fill="#A5D65E"/><ellipse cx="-1" cy="0" rx="30" ry="27" fill="#C4E886"/>' + many(range(12), function (i) { return line('M0 -14V-32', 3, '#8FC64B', ' transform="rotate(' + (i * 30 + 15) + ')"'); }) + '<ellipse cx="-1" cy="0" rx="13" ry="11" fill="#FBFBE4"/>' + many(range(12), function (i) { var a = i * .5236; return at(Math.cos(a) * 21 - 1, Math.sin(a) * 18.5, a * 57.3 + 90, '<ellipse rx="2.7" ry="4.4" fill="#4B4456"/>'); }) + shine('M-34 -10Q-29 -24 -16 -29', 4.6, .85), 4.8));
  };
  FOOD.watermelon = function () {
    return at(0, 2, -7, solid('M-62 16C-36 40 36 40 62 16L66 28C40 60 -40 60 -66 28Z', '#6DBB7E', many([-44, -20, 4, 28, 50], function (x) { return line('M' + x + ' 26Q' + (x + 5) + ' 38 ' + (x + 1) + ' 58', 7, '#4A9660'); }), 4.8) + solid('M0 -62Q5 -62 8 -56L62 16C36 40 -36 40 -62 16L-8 -56Q-5 -62 0 -62Z', '#F9808A', flat('M4 -66L70 22L40 40Q34 0 4 -66Z', '#E5636F') + flat('M-66 12C-36 34 36 34 66 12L68 44H-68Z', '#EDF7D4') + many([[-4, -30, 8], [-20, -4, 14], [10, -6, -10], [-34, 14, 20], [-4, 14, 0], [28, 12, -18]], function (p) { return at(p[0], p[1], p[2], flat('M0 -7C5 0 5 6 0 6S-5 0 0 -7Z', '#54405E')); }) + shine('M-18 -28L-32 -8', 4.8, .7), 4.8));
  };
  FOOD.peach = function () {
    return leaf(8, -38, 62, 1, '#8ED19B', '#6DB97C') + solid('M-4 -36C16 -52 58 -42 58 4C58 40 28 58 2 60C-26 60 -56 40 -56 4C-56 -42 -20 -52 -4 -36Z', '#FFC48C', flat('M18 -52C44 -16 36 34 -16 58L0 66H64V-52Z', '#F79F70') + '<ellipse cx="-26" cy="22" rx="24" ry="20" fill="#FF9C8E" opacity=".75"/>' + line('M-4 -36C-20 -14 -14 18 6 34', 5, '#E07F58') + shine('M-42 -4Q-41 -22 -27 -28', 5.6, .85), 4.8) + line('M-4 -38Q-4 -48 2 -56', 10) + line('M-4 -38Q-4 -48 2 -56', 3.6, '#A9834F');
  };
  FOOD.chocolate = function () {
    return at(0, 0, 12, solid('M-34 -62H34Q40 -62 40 -56V14H-40V-56Q-40 -62 -34 -62Z', '#9A6549', flat('M20 -66H44V20H20Z', '#7E4E38') + many([[-34, -56], [3, -56], [-34, -21], [3, -21]], function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="31" height="29" rx="5" fill="#B47C5B" stroke="#6E422F" stroke-width="3.4"/>' + shine('M' + (p[0] + 7) + ' ' + (p[1] + 8) + 'h9', 3.8, .55); }), 4.8) +
      solid('M-48 10L-34 0L-22 12L-8 -2L6 12L20 0L32 12L48 2V54Q48 62 40 62H-40Q-48 62 -48 54Z', '#E3E9F4', flat('M-52 24H52V68H-52Z', '#F59AB8') + flat('M22 -4H52V68H12Z', INK, .1) + flat('M-52 38H52V48H-52Z', '#FFE07A') + shine('M-36 14L-34 20', 4.4, 1), 4.8));
  };
  FOOD.ice = function () {
    function cube(s) { return solid('M-3 -35Q0 -37 3 -35L30 -21Q33 -19 33 -16V15Q33 19 30 21L3 35Q0 37 -3 35L-30 21Q-33 19 -33 15V-16Q-33 -19 -30 -21Z', '#BCE2F7', flat('M0 -38L36 -19L0 -3L-36 -19Z', '#F3FBFF') + flat('M0 -3L36 -20V20L0 38Z', '#93C9EC') + line('M0 -2V32M0 -2L-29 -17M0 -2L29 -17', 3, '#FFFFFF') + shine('M-22 0V11', 5, 1), 4.8 / s); }
    return solid('M-62 48C-66 40 -40 36 0 37S66 40 62 50C58 60 30 62 0 61S-58 58 -62 48Z', '#D3ECFA', '', 4) + at(29, 21, 15, cube(.98), .98) + at(-4, -25, -9, cube(.96), .96) + at(-26, 24, -17, cube(1.02), 1.02);
  };
  FOOD.blueberries = function () {
    function b(x, y, t, s) { return at(x, y, t, dot(0, 0, 30, '#7C8FDB', 4.8 / s) + flat('M8 -27A28 28 0 1 1 -14 24C20 18 22 -8 8 -27Z', '#5E70BE') + solid('M0 -12L4 -4L12 -4L6 2L9 10L0 6L-9 10L-6 2L-12 -4L-4 -4Z', '#4C5AA3', '', 3.4) + shine('M-21 -4Q-20 -14 -12 -19', 4.8, .8), s); }
    return leaf(-20, -30, -58, .9) + leaf(-14, -34, 8, .9) + b(2, -20, 10, 1) + b(-31, 26, -20, 1) + b(31, 28, 30, 1);
  };
  root.ChefFood = { food: FOOD, bit: bit, leaf: leaf, drizzle: drizzle, sauce: SAUCE };
})(typeof window !== 'undefined' ? window : this);

// Career Quest: the CHEF job. Everything that goes into a milkshake and on top of it. Loads after food3.js.
// food: around 0,0, about 125 x 125. piece: around 0,0, about 40 x 40. top: drawn on the whipped cream, whose bottom middle is 0,0. topIcon: around 0,0, about 110 x 110.
(function (root) {
  var T = root.ChefKitchen.tools, line = T.line, flat = T.flat, dot = T.dot, oval = T.oval, box = T.box, at = T.at, many = T.many, range = T.range, solid = T.solid, shine = T.shine;
  var INK = '#514168', WHITE = '#FFFFFF', CREAM = '#FFFDF6', W = 4.6;
  function egg(x, y, rx, ry, f, t) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (t ? ' transform="rotate(' + t + ' ' + x + ' ' + y + ')"' : '') + '/>'; }
  function round(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 1 ' + -2 * r + ' 0Z'; }
  function leaf(x, y, t, s, w) { s = s || 1; return at(x, y, t, solid('M0 0C-15 -10 -16 -32 0 -46C16 -32 15 -10 0 0Z', '#8ED19B', flat('M0 2V-48C22 -30 18 -8 0 2Z', '#69B987') + line('M0 -6V-34', 2.8, '#D5F1DC'), (w || 4.2) / s), s); }
  function slab(x, y, rx, ry, h, side, dark, top) { // a round slice that lies on the table
    return at(x, y, 0, solid('M' + -rx + ' 0A' + rx + ' ' + ry + ' 0 0 1 ' + rx + ' 0V' + h + 'A' + rx + ' ' + ry + ' 0 0 1 ' + -rx + ' ' + h + 'Z', side, flat('M' + rx * .25 + ' 0H' + (rx + 4) + 'V' + (h + ry + 4) + 'H0Z', dark), 4.2) + top);
  }

  // ---- parts that come back
  var BERRY = 'M0 -36C20 -48 44 -34 43 -8C41 20 18 44 5 53Q0 56 -5 53C-18 44 -41 20 -43 -8C-44 -34 -20 -48 0 -36Z';
  function calyx(w) { return solid('M0 -30C-6 -22 -12 -17 -17 -18C-18 -23 -17 -27 -15 -30C-22 -25 -31 -23 -38 -26C-34 -35 -25 -41 -14 -42C-18 -46 -20 -51 -19 -56C-10 -55 -4 -51 0 -45C4 -51 10 -55 19 -56C20 -51 18 -46 14 -42C25 -41 34 -35 38 -26C31 -23 22 -25 15 -30C17 -27 18 -23 17 -18C12 -17 6 -22 0 -30Z', '#8ED19B', flat('M3 -60H42V-10H6Z', '#69B987'), w || 4); }
  function strawberry(s) {
    return solid(BERRY, '#F4697C', flat('M20 -50C34 -10 22 26 -14 50L0 60H50V-50Z', '#D94C66') + many([[-26, -12], [-9, -8], [10, -10], [28, -8], [-31, 8], [-15, 12], [2, 10], [19, 12], [-20, 30], [-4, 30], [12, 30], [-1, 45]], function (p) { return egg(p[0], p[1], 2.3, 3.7, '#FFE08C', p[0] * -.5); }) + shine('M-36 -8Q-36 -22 -28 -29', 5, .8), W / s) + calyx(4 / s);
  }
  function strawHalf(w) { // the inside of a strawberry
    return solid(BERRY, '#F4697C', '<g transform="translate(0 1) scale(.84)">' + flat(BERRY, '#FFB4BC') + '</g><g transform="translate(0 -1) scale(.56 .66)">' + flat(BERRY, '#FFD9DB') + '</g>' + flat('M0 -26C9 -14 9 14 0 28C-9 14 -9 -14 0 -26Z', '#FFF6F3') + line('M-14 -14L-25 -20M-15 2L-28 2M-12 16L-21 24M14 -14L25 -20M15 2L28 2M12 16L21 24', 3.2, '#F88C9A'), w) + calyx(w * .9);
  }
  function blueberry(x, y, t, s, w) {
    return at(x, y, 0, solid(round(0, 0, 25), '#8496E2', flat('M8 -27C24 -8 16 16 -14 24L0 30H30V-27Z', '#6476C6') + shine('M-17 -4Q-16 -13 -9 -17', 4.4, .85), (w || W) / s) + at(3, 1, t, flat(range(10).map(function (i) { var a = i * .6283 - 1.5708, r = i % 2 ? 7 : 13; return (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); }).join('') + 'Z', '#4B599F').replace('/>', ' stroke="#4B599F" stroke-width="3" stroke-linejoin="round"/>') + dot(0, 0, 4.6, '#7384D2', 0)), s);
  }
  function cookie(r, bite, chips, w) { // `bite` is a list of circles that are bitten off
    var d = '', i, n = 160; for (i = 0; i < n; i++) { var a = i / n * 6.2832, c = Math.cos(a), e = Math.sin(a), q = r + .7 * Math.sin(9 * a) + .5 * Math.sin(5 * a + 1); (bite || []).forEach(function (b) { var m = c * b[0] + e * b[1], h = b[2] * b[2] - (b[0] * b[0] + b[1] * b[1] - m * m); if (m > 0 && h > 0) q = Math.min(q, m - Math.sqrt(h)); }); d += (i ? 'L' : 'M') + (c * q).toFixed(1) + ' ' + (e * q).toFixed(1); }
    return solid(d + 'Z', '#EDBE80', flat('M' + r * .3 + ' ' + -r * 1.2 + 'C' + r * 1.05 + ' ' + -r * .2 + ' ' + r * .5 + ' ' + r * .7 + ' ' + -r * .5 + ' ' + r * .9 + 'L0 ' + r * 1.3 + 'H' + r * 1.3 + 'V' + -r * 1.2 + 'Z', '#D79F5E') + many(chips, function (p) { return at(p[0], p[1], p[2], '<path d="M-6 0C-6 -5 -2 -6 1 -5.500C5 -5 7 -2 6 1C5 5 1 6 -2 5C-5 4.500 -6 3 -6 0Z" fill="#7E4E3C"/>' + shine('M-2.500 -2h2.500', 2.2, .6), p[3]); }) + shine('M' + -r * .74 + ' ' + -r * .2 + 'Q' + -r * .66 + ' ' + -r * .56 + ' ' + -r * .36 + ' ' + -r * .7, 4.6, .8), w);
  }
  function crumb(x, y, s, t) { // a broken bit of cookie with one bit of chocolate at its edge
    return at(x, y, t || 0, solid('M-10 3L-9 -5Q-3 -10 4 -9L10 -3L8 4L3 5L-1 9L-7 8Z', '#EDBE80', flat('M4 -12C6 -4 2 4 -4 11H14V-12Z', '#D79F5E') + at(-7, 5, 20, '<rect x="-4" y="-4" width="9" height="7" rx="2.500" fill="#7E4E3C"/>') + egg(3, -6, 2.6, 1.8, '#C98B4C'), 3.2 / s), s); }
  function squares(x, y, w, h, c, r) { return many(range(c * r), function (i) { var a = x + (i % c) * w, b = y + Math.floor(i / c) * h; return '<rect x="' + (a + 2.5) + '" y="' + (b + 2.5) + '" width="' + (w - 5) + '" height="' + (h - 5) + '" rx="4.500" fill="#B98060" stroke="#744835" stroke-width="3"/>' + shine('M' + (a + 8) + ' ' + (b + 9) + 'h' + (w * .28), 3.4, .5); }); }
  function peanut(w) {
    return solid('M0 -40C16 -41 23 -28 19 -14C17 -6 17 1 21 9C27 26 17 42 0 42S-27 26 -21 9C-17 1 -17 -6 -19 -14C-23 -28 -16 -41 0 -40Z', '#F0C78D', flat('M6 -44C16 -20 2 -4 12 14C16 30 8 38 -6 44H30V-44Z', '#D9A263') + line('M-10 -30Q-14 -20 -9 -10M1 -33Q-1 -20 1 -9M12 -28Q14 -20 10 -11M-13 14Q-17 24 -11 33M0 10Q-2 24 0 36M13 14Q17 24 11 33M-14 -20H-5M4 -21H12M-14 24H-4M3 22H15', 2.8, '#B98049'), w);
  }
  function oat(x, y, s, t) { // an ear of oats, its foot at x,y
    var g = function (a, b, r) { return at(a, b, r, solid('M0 0C-8 -5 -8 -15 0 -22C8 -15 8 -5 0 0Z', '#F5D38C', flat('M0 2V-24C12 -14 8 -4 0 2Z', '#DFB061') + line('M0 -5V-14', 1.8, '#C08D43'), 2.8)); };
    return at(x, y, t || 0, line('M0 2V-44', 3.6, '#B98B45') + g(0, -4, -52) + g(0, -4, 52) + g(0, -17, -48) + g(0, -17, 48) + g(0, -30, -42) + g(0, -30, 42) + g(0, -39, 0), s);
  }
  function carton(c, d, l, art) { // a drink carton with a folded top and a screw cap
    return solid('M20 -24L40 -33V47L20 59Z', d, '', W) + solid('M20 -24L40 -33L29 -47Z', l, '', W) + solid('M-38 -24H20L29 -47H-28Z', l, flat('M-4 -50H32L20 -22H-12Z', INK, .07), W) + solid('M-28 -61H29V-46H-28Z', l, flat('M4 -64H32V-44H0Z', INK, .1), W) +
      solid('M-38 -24H20V59H-38Z', c, art + shine('M-31 -14V6', 4.6, .85), W) + solid('M-12 -40Q-12 -45 -4 -45T4 -40V-32Q4 -28 -4 -28T-12 -32Z', d, '', 4) + shine('M-7 -38V-35', 2.8, .8);
  }

  var FOOD = {
    icecream: function () { // a paper tub with three scoops of vanilla
      function scoop(x, y) { return at(x, y, 0, solid('M-31 7C-37 -20 -20 -35 0 -35S37 -20 31 7C31 17 21 18 17 10C13 20 4 20 1 11C-4 20 -14 19 -17 10C-22 18 -31 16 -31 7Z', '#FFF4D2', flat('M8 -39C27 -16 21 8 5 24H42V-39Z', '#F6DDA2') + many([[-14, -4], [-3, -16], [6, -2], [18, -12], [-8, 6], [22, 2]], function (p) { return egg(p[0], p[1], 1.9, 1.4, '#8A6647'); }) + shine('M-22 -7Q-20 -22 -8 -27', 5.2, 1), W)); }
      return at(27, -36, 22, solid('M-10 -30Q-10 -33 -7 -33H7Q10 -33 10 -30V34H-10Z', '#F3BE7E', flat('M2 -36H16V38H2Z', '#DD9F5C') + line('M-14 -18H14M-14 -4H14M-14 10H14M0 -34V34', 2.8, '#C98B48'), 4.2)) + scoop(-4, -30) + scoop(-27, -7) + scoop(27, -7) +
        solid('M-54 5H54L45 55Q44 62 37 62H-37Q-44 62 -45 55Z', '#94B6F2', flat('M22 0H60V66H6Q30 32 22 0Z', '#7598DE') + many([-39, -13, 13, 39], function (x) { return flat('M' + (x - 6) + ' 2H' + (x + 6) + 'L' + (x * .82 + 5) + ' 66H' + (x * .82 - 5) + 'Z', '#FFFDF8', .92); }) + flat('M24 0H60V66H8Q32 32 24 0Z', '#8E7FC0', .2), W) +
        at(0, 37, 0, dot(0, 0, 18, '#FFE9A6', 4) + many(range(5), function (i) { return at(0, 0, i * 72, '<ellipse cx="0" cy="-7.500" rx="4.600" ry="6.500" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2"/>'); }) + dot(0, 0, 3.6, '#F0A93E', 2)) +
        box(-60, -3, 120, 14, 7, '#CFDEFA', 4.4) + solid('M-42 -5C-44 8 -42 21 -36 21S-29 14 -30 6C-28 0 -22 0 -20 -5Z', '#FFF4D2', '', 4);
    },
    milk: function () { // a milk bottle with a cow on it and a full glass
      return at(-18, 0, 0, solid('M-15 -44H15V-31C15 -19 35 -14 35 8V51Q35 62 24 62H-24Q-35 62 -35 51V8C-35 -14 -15 -19 -15 -31Z', '#DDF0FA', flat('M-40 -9Q-20 -17 0 -10T40 -10V66H-40Z', WHITE) + flat('M15 -48H40V-10H20Z', '#BCD8EE') + flat('M18 -12H40V66H10Q28 26 18 -12Z', '#E2E4F3') + shine('M-10 -36V-26', 4, 1), W) + box(-20, -62, 40, 20, 7, '#8FB1EE', W) + shine('M-12 -54H-2', 4, .85) +
        solid('M-35 8H35V48H-35Z', '#A9C6F6', flat('M14 4H40V52H8Z', '#86A9E8'), 4.2) + // the cow
        at(-1, 28, 0, solid('M-12 -9C-20 -14 -25 -9 -25 -5C-21 0 -16 -1 -12 -3Z', '#FFFDF8', '', 3) + solid('M12 -9C20 -14 25 -9 25 -5C21 0 16 -1 12 -3Z', '#FFFDF8', '', 3) + solid('M-13 -8Q-12 -16 0 -16T13 -8L12 4Q14 16 0 16T-12 4Z', '#FFFDF8', flat('M3 -18H16V2Q4 2 3 -18Z', '#7A6890') + egg(0, 11, 14, 8, '#F9B9D2'), 3) + egg(-5.5, -3, 1.9, 2.5, INK) + egg(6, -3, 1.9, 2.5, WHITE) + egg(-4, 10, 1.5, 2, '#C96E90') + egg(4, 10, 1.5, 2, '#C96E90'))) +
        at(38, 24, 0, solid('M-24 -36H24L19 32Q18 38 12 38H-12Q-18 38 -19 32Z', '#E6F4FC', flat('M9 -40H28V42H4Z', '#BCD8EE', .8) + flat('M-30 -14H30V42H-30Z', WHITE) + flat('M8 -14H30V42H0Q12 10 8 -14Z', '#E2E4F3') + egg(0, -15, 23, 5.5, '#F4F6FC') + line('M-23 -15A23 5.500 0 0 0 23 -15', 2.6, '#C6D3EA') + shine('M-15 -28V-24', 4, 1), W));
    },
    oatmilk: function () { // a carton with an ear of oats, and an ear next to it
      return at(-13, 1, 0, carton('#FFF3D9', '#A9CF9A', '#C5E3B5', flat('M-40 40Q-24 30 -8 38T24 36V62H-40Z', '#C5E3B5') + dot(-9, 14, 24, '#FFFFFF', 0) + oat(-9, 41, .98))) + at(38, 62, 12, oat(0, 0, 1.5));
    },
    coconutmilk: function () { // a carton with a palm tree, half a coconut full of milk and a bit of coconut
      return at(17, 0, 0, carton('#E2F5F6', '#74C2CC', '#9FDCE2', dot(-6, 0, 19, WHITE, 0) + flat('M-40 14Q-24 8 -8 12T24 10V62H-40Z', '#9FDCE2') + line('M-5 16Q-1 6 -5 -5', 5.4, '#B07F5E') + many([[-1, 1], [1, 1]], function (k) { return line('M-5 -6Q' + (-5 + k[0] * 9) + ' -17 ' + (-5 + k[0] * 18) + ' -7M-5 -6Q' + (-5 + k[0] * 9) + ' -8 ' + (-5 + k[0] * 13) + ' 3', 5.6, k[0] < 0 ? '#79C99A' : '#5FB487'); }) + line('M-5 -6Q-6 -14 -2 -18', 5.6, '#79C99A'))) +
        at(-17, 33, 0, solid('M-45 -8H45C45 20 27 31 0 31S-45 20 -45 -8Z', '#AD7D5F', flat('M20 -10H48V36H-6C20 28 26 12 20 -10Z', '#8A5F49') + line('M-34 8Q-30 18 -22 24M-18 13Q-15 22 -9 27M2 14V26M16 13Q15 21 10 26', 3, '#CFA383'), W) + oval(0, -9, 45, 17, '#A9795B', W) + egg(0, -9, 38, 12.5, CREAM) + egg(0, -6, 31, 8.6, '#DDEBF8') + line('M-19 -9Q-6 -13 8 -11', 3.4, WHITE)) +
        at(43, 48, -10, solid('M-18 -10C-12 14 12 14 19 -9C10 -2 -9 -2 -18 -10Z', '#8A5F49', flat('M-20 -15C-14 9 14 9 21 -14V-20H-20Z', CREAM), 4));
    },
    yogurt: function () { // an open cup of yogurt, its foil lid pulled back, with a spoon
      return at(-29, -32, 0, at(0, 0, -62, box(-8, -38, 16, 16, 6, '#C2CEDF', 4.2)) + solid(round(0, 0, 29), '#EEF2F9', flat('M8 -32C26 -8 18 18 -10 30L0 36H36V-32Z', '#CBD6E6') + dot(0, 0, 20, '#F7B6CF', 0) + flat('M6 -19A20 20 0 0 1 0 20C12 8 14 -6 6 -19Z', '#E794B4') + shine('M-21 -8Q-18 -17 -10 -21', 4.2, 1) + flat('M-7 4C-12 -2 -12 -8 -7 -8Q-4 -8 -3 -5Q-1 -8 2 -8C6 -7 5 -1 -3 6Z', WHITE), W)) +
        at(36, -34, 30, box(-5.5, -30, 11, 60, 5.5, '#D5DEEB', 4.4) + shine('M-1 -22V2', 2.8, 1)) +
        solid('M-48 -4C-50 -19 -36 -23 -26 -22C-26 -33 -12 -34 -2 -37C5 -39 10 -46 17 -46C23 -45 21 -38 18 -36C28 -36 32 -30 29 -24C39 -25 49 -18 48 -4Z', CREAM, flat('M18 -50C10 -30 34 -22 24 0H54V-50Z', '#E9E1F2') + line('M-26 -22Q-14 -14 6 -19M-2 -37Q4 -32 14 -35', 3.4, '#D3C7E5'), W) +
        solid('M-48 -4H48L38 55Q37 62 29 62H-29Q-37 62 -38 55Z', '#F7B6CF', flat('M20 -6H54V66H8Q28 32 20 -6Z', '#E794B4') + flat('M-50 36Q-32 27 -14 36T22 36T54 34V66H-50Z', '#FFFDF8') + flat('M22 33Q36 30 54 34V66H12Q22 50 22 33Z', '#E9E1F2') + shine('M-37 13L-35 25', 4.8, .85), W) + box(-54, -11, 108, 14, 7, '#FFD9E6', 4.4) + shine('M-44 -6H-28', 3.4, .9) +
        at(0, 33, 0, strawberry(.44), .44);
    },
    ice: function () {
      function cube(s) { return solid('M-4 -34Q0 -37 4 -34L29 -21Q33 -19 33 -14V14Q33 19 29 21L4 34Q0 37 -4 34L-29 21Q-33 19 -33 14V-14Q-33 -19 -29 -21Z', '#C3E6F9', flat('M0 -39L37 -19L0 -2L-37 -19Z', '#F5FCFF') + flat('M0 -2L37 -20V20L0 39Z', '#98CDEE') + line('M0 -1V30M0 -1L-27 -15M0 -1L27 -15', 3.2, WHITE) + shine('M-24 -3V12', 5, 1) + dot(-12, 14, 3, WHITE, 0) + dot(-7, 5, 1.8, WHITE, 0) + line('M12 14L22 4', 3.4, '#C3E6F9') + egg(-2, -20, 9, 3.6, '#D9F0FB'), W / s); }
      return solid('M-60 50C-68 40 -42 34 0 35S68 38 61 51C56 62 30 60 12 61C-6 64 -52 64 -60 50Z', '#D3ECFA', shine('M-46 54Q-30 58 -14 57', 3.6, .9), 4.2) + at(29, 21, 14, cube(1), 1) + at(0, -26, -9, cube(1), 1) + at(-27, 23, -15, cube(1.04), 1.04);
    },
    banana: function () { // a bunch, and three slices like the carrots
      function one() { return solid('M-54 -40C-52 0 -22 34 24 36C40 37 52 32 58 24C62 18 58 14 52 14C10 12 -16 -10 -34 -46C-38 -56 -54 -52 -54 -40Z', '#FFE473', flat('M-58 -34C-50 14 -10 38 62 28L60 50H-60Z', '#F6C94A') + line('M-42 -34C-32 -4 -4 20 40 24', 3.4, '#E3AC32') + flat('M47 8H66V34H47Z', '#8A6647') + shine('M-34 -28Q-26 -13 -15 -5', 5, .95), W); }
      function slice(x, y) { return slab(x, y, 20, 13, 9, '#FFE473', '#F6C94A', oval(0, 0, 20, 13, '#FFF7D6', 4.2) + egg(0, 0, 12, 7.4, '#FFEBA6') + many([90, 210, 330], function (t) { var a = t / 57.3; return egg(+(Math.cos(a) * 5).toFixed(1), +(Math.sin(a) * 3.2).toFixed(1), 2.6, 1.5, '#B98A4C', t); })); }
      return at(0, 3, 0, at(3, 2, 6, one(), 1) + at(8, -16, -11, one(), 1) + solid('M-50 -58L-45 -68H-32L-28 -54L-37 -44Z', '#A9834F', flat('M-38 -70H-24V-40H-40Z', '#8A6647'), 4.2) + slice(-38, 29) + slice(-3, 45) + slice(35, 39), .95);
    },
    strawberry: function () { return at(-15, -1, -10, strawberry(1.1), 1.1) + at(33, 27, 14, strawHalf(4.4 / .72), .72); },
    mango: function () { // a whole mango, and a cheek cut into cubes
      function cube(x, y, t, s) { return at(x, y, t, solid('M-9 -8Q-9 -11 -6 -11H6Q9 -11 9 -8V10H-9Z', '#FFC04D', flat('M-12 -14H12V-4H-12Z', '#FFE08A') + flat('M4 -4H12V12H4Z', '#F2A336'), 3.4 / s), s); }
      return leaf(-2, -48, 72, .95) + at(-10, -11, -14, solid('M-6 -42C22 -48 48 -26 50 2C52 28 30 44 2 43C-28 42 -52 28 -50 0C-48 -24 -32 -38 -6 -42Z', '#FFC656', flat('M10 -48C42 -10 28 28 -20 40L0 50H56V-48Z', '#F7A540') + flat('M-54 -6C-44 -34 -20 -46 6 -46C-6 -30 -20 -10 -48 14Z', '#F88E78') + flat('M8 46C24 40 38 28 44 8L56 10V50Z', '#D9C860') + shine('M-39 -8Q-34 -24 -20 -31', 5.4, .8) + many([[2, -18], [14, 4], [-10, 16], [-24, 4], [10, 24], [26, -10]], function (p) { return dot(p[0], p[1], 1.9, '#FFE9B0', 0); }), W)) + line('M-14 -52Q-13 -59 -7 -62', 9) + line('M-14 -52Q-13 -59 -7 -62', 3.4, '#A9834F') +
        at(17, 34, -5, solid('M-46 4C-46 -14 -26 -24 0 -24S46 -14 46 4L20 14H-20Z', '#EE9A2E', '', 4) + many([[-23, -13, -24], [0, -19, 0], [23, -13, 24]], function (p) { return cube(p[0], p[1], p[2], 1.12); }) + many([[-36, 0, -30], [-12.5, -5, -9], [12.5, -5, 9], [36, 0, 30]], function (p) { return cube(p[0], p[1], p[2], 1.22); }) + solid('M-51 1Q-50 -2 -46 0C-30 5 -15 6 0 6S30 5 46 0Q50 -2 51 1C48 21 26 30 0 30S-48 21 -51 1Z', '#FFC656', flat('M-56 13C-20 26 20 26 56 13V36H-56Z', '#F88E78') + flat('M20 0H56V36H10Q24 18 20 0Z', INK, .09) + shine('M-41 9Q-32 13 -24 14', 3.8, .9), W), .92);
    },
    pineapple: function () { // a whole one and a ring
      return at(-14, 0, 0, many([[-3, -20, -58, .86], [3, -20, 58, .86], [-4, -22, -30, 1.06], [4, -22, 30, 1.06], [0, -20, 0, 1.2]], function (p) { return at(p[0], p[1], p[2], solid('M-11 6C-14 -14 -8 -28 0 -38C8 -28 14 -14 11 6Z', '#86CFA0', flat('M0 8V-42C16 -26 16 -8 12 8Z', '#5FAE79'), W / p[3]), p[3]); }) +
        solid('M0 -24C28 -24 42 -6 42 18C42 46 26 63 0 63S-42 46 -42 18C-42 -6 -28 -24 0 -24Z', '#FFD262', flat('M18 -30H50V68H-6C30 44 36 0 18 -30Z', '#F3B443') + line('M-52 8L4 66M-46 -20L38 66M-18 -30L52 40M14 -30L52 8M52 8L-4 66M46 -20L-38 66M18 -30L-52 40M-14 -30L-52 8', 3.2, '#D08E30') + many([[-1, -8], [-14, 6], [13, 6], [0, 20], [-27, 20], [27, 20], [-14, 34], [13, 34], [0, 48]], function (p) { return dot(p[0], p[1], 3, '#FFF3C2', 0); }) + shine('M-32 8Q-30 -8 -19 -15', 5, .85), W)) +
        at(34, 34, 0, solid(round(0, 0, 28), '#E0A03A', dot(0, 0, 23, '#FFE07F', 0) + many(range(12), function (i) { return line('M0 -13V-20', 3, '#F0B640', ' transform="rotate(' + (i * 30 + 15) + ')"'); }) + shine('M-18 -8Q-15 -16 -8 -19', 3.8, 1), W) + dot(0, 0, 8, '#FFF1D8', 4));
    },
    kiwi: function () {
      return at(25, -18, 24, solid('M-42 0C-42 -24 -22 -34 2 -34S44 -22 44 2S24 36 0 36S-42 24 -42 0Z', '#BC9264', flat('M10 -38C34 -14 22 22 -20 38H50V-38Z', '#9C734A') + many([[-24, -8], [-10, -20], [6, -10], [-14, 8], [12, -24], [24, 0], [6, 14], [26, 18], [-4, 26], [18, -12], [-2, 2]], function (p) { return line('M' + p[0] + ' ' + p[1] + 'l4 -5', 2.8, '#E6C79A'); }) + egg(43, 2, 5, 7, '#7C5A3A'), W)) +
        at(-13, 14, -8, solid('M-50 0C-50 -30 -27 -45 0 -45S50 -30 50 0S27 46 0 46S-50 30 -50 0Z', '#BC9264', '<ellipse cx="-1" cy="0" rx="43" ry="39" fill="#A5D65E"/><ellipse cx="-1" cy="0" rx="35" ry="31" fill="#BDE37C"/>' + many(range(14), function (i) { var a = i * .4488 + .22; return line('M' + (Math.cos(a) * 15 - 1).toFixed(1) + ' ' + (Math.sin(a) * 13).toFixed(1) + 'L' + (Math.cos(a) * 34 - 1).toFixed(1) + ' ' + (Math.sin(a) * 30).toFixed(1), 3, '#D9F2A6'); }) + '<ellipse cx="-1" cy="0" rx="14" ry="11.500" fill="#FBFBE4"/>' + many(range(14), function (i) { var a = i * .4488; return at(Math.cos(a) * 22 - 1, Math.sin(a) * 19, a * 57.3 + 90, '<ellipse rx="2.7" ry="4.700" fill="#4B4456"/>'); }) + shine('M-37 -11Q-32 -25 -18 -31', 4.6, .95), W));
    },
    blueberries: function () {
      return leaf(-6, -34, -62, 1) + leaf(4, -34, 40, .95) + blueberry(-21, -17, 10, 1.05) + blueberry(27, -17, -14, 1.02) + blueberry(-37, 30, -20, 1) + blueberry(39, 29, 24, 1) + blueberry(1, 28, 0, 1.2);
    },
    peach: function () { // a whole peach and a half with its stone
      return leaf(0, -40, 66, 1) + at(-10, -4, 0, solid('M-4 -38C16 -54 54 -42 54 2C54 36 26 52 2 54C-26 54 -52 36 -52 2C-52 -42 -20 -54 -4 -38Z', '#FFC993', flat('M18 -54C44 -16 34 30 -16 52L0 62H60V-54Z', '#F9A677') + egg(-22, 18, 24, 20, '#FF9F92') + line('M-4 -38C-20 -16 -14 14 4 28', 4.6, '#E58560') + shine('M-39 -6Q-38 -22 -25 -29', 5.4, .9), W) + line('M-4 -39Q-4 -50 3 -57', 10) + line('M-4 -39Q-4 -50 3 -57', 3.6, '#A9834F')) +
        at(31, 29, 8, solid('M-1 -29C12 -37 32 -28 32 0C32 21 16 31 0 31S-32 21 -32 0C-32 -28 -14 -37 -1 -29Z', '#F9A677', '<g transform="scale(.83)">' + flat('M-1 -29C12 -37 32 -28 32 0C32 21 16 31 0 31S-32 21 -32 0C-32 -28 -14 -37 -1 -29Z', '#FFE3AE') + '</g>' + egg(0, 1, 18, 19.5, '#FF9F92') + shine('M-22 -8Q-20 -17 -12 -20', 3.4, 1), W) + solid('M0 -13C9 -11 12 -2 11 5C9 13 4 16 0 17C-4 16 -9 13 -11 5C-12 -2 -9 -11 0 -13Z', '#A8694D', line('M-4 -6Q-6 2 -3 9M4 -6Q6 2 3 9', 2.4, '#D39A78'), 3.8));
    },
    watermelon: function () { // the melon and a slice
      var d = round(-15, -14, 45);
      return solid(d, '#86CF92', many([-52, -31, -7, 14], function (x, i) { var k = [-20, -10, 4, 16][i]; return line('M-15 -60Q' + (x + k * .7) + ' -14 -15 32', 8, '#4F9E67'); }) + flat('M8 -62C34 -26 22 14 -24 32L0 40H40V-62Z', '#2F7A55', .22) + shine('M-49 -18Q-47 -34 -36 -43', 5, .85), W) +
        at(18, 24, -6, solid('M-46 12C-26 30 26 30 46 12L50 22C30 46 -30 46 -50 22Z', '#86CF92', many([-34, -15, 5, 24, 41], function (x) { return line('M' + x + ' 22Q' + (x + 3) + ' 32 ' + x + ' 46', 6, '#4F9E67'); }), W) + solid('M0 -48Q4 -48 7 -43L47 12C27 31 -27 31 -47 12L-7 -43Q-4 -48 0 -48Z', '#FA8791', flat('M4 -52L56 20L30 34Q26 0 4 -52Z', '#E86A77') + flat('M-52 9C-28 26 28 26 52 9L54 34H-54Z', '#F2F9DC') + many([[-1, -22, 0], [-14, -3, 12], [11, -4, -10], [-25, 9, 18], [-3, 11, 0], [20, 10, -16]], function (p) { return at(p[0], p[1], p[2], flat('M0 -6.500C4.500 0 4.500 5.500 0 5.500S-4.500 0 0 -6.500Z', '#54405E')); }) + shine('M-13 -22L-24 -6', 4.4, .8), W));
    },
    chocolate: function () { // a bar, half out of its paper, and a loose piece
      return at(-10, -1, 10, solid('M-38 -60H36Q41 -60 41 -55V16H-41V-55Q-41 -60 -38 -60Z', '#9A6549', flat('M20 -66H46V20H20Z', '#7E4E38') + squares(-37, -56, 25, 26, 3, 3), W) +
        solid('M-49 12L-35 1L-23 13L-9 -1L5 13L19 1L32 13L49 2V52Q49 60 41 60H-41Q-49 60 -49 52Z', '#E9EEF7', flat('M-54 22Q-26 14 0 22T54 21V68H-54Z', '#F7A6C2') + flat('M-54 50H54V55H-54Z', '#FFE9A6') + flat('M24 -4H54V68H12Z', INK, .1) + shine('M-37 12L-35 17', 4, 1), W)) +
        at(-15, 37, 10, solid('M-14 0C-14 -11 -6 -13 0 -13S14 -11 14 0S6 13 0 13S-14 11 -14 0Z', '#FFF3E2', '', 3) + flat('M0 8C-10 2 -10 -7 -4 -7Q0 -7 0 -3Q0 -7 4 -7C10 -7 10 2 0 8Z', '#9A6549')) +
        at(40, 43, -12, solid('M-19 -14Q-19 -18 -15 -18H15Q19 -18 19 -14V13Q19 17 15 17H-15Q-19 17 -19 13Z', '#9A6549', flat('M8 -22H24V22H4Z', '#7E4E38') + '<rect x="-12" y="-11.500" width="24" height="22" rx="4" fill="#B98060" stroke="#744835" stroke-width="3"/>' + shine('M-6 -5h6', 3.4, .6), 4.4));
    },
    peanutbutter: function () { // an open jar, thick spread, and peanuts
      return at(18, -46, 34, box(-5.5, -24, 11, 50, 5.5, '#D5DEEB', 4.4) + shine('M-1 -16V6', 2.8, 1)) + solid('M-52 -24C-56 -40 -42 -44 -32 -41C-28 -52 -14 -52 -6 -47C4 -52 16 -48 17 -40C27 -42 35 -34 32 -24Z', '#E2AA6A', flat('M6 -56C0 -44 18 -38 10 -20H40V-56Z', '#C98B4C') + line('M-42 -33Q-30 -38 -20 -33T2 -34M-22 -43Q-14 -46 -8 -41', 3.4, '#F6D3A2'), W) +
        solid('M-46 -22H26C36 -16 40 -8 40 4V48Q40 62 26 62H-46Q-60 62 -60 48V4C-60 -8 -56 -16 -46 -22Z', '#E2AA6A', flat('M18 -26H46V66H0Q32 30 18 -26Z', '#C98B4C') + flat('M-64 4H46V46H-64Z', '#FFF3DC') + flat('M22 4H46V46H18Z', '#EFD9B4') + shine('M-50 -4Q-47 -11 -42 -13', 4.6, .8) + line('M-64 4H46M-64 46H46', 4), W) + box(-56, -30, 92, 13, 6, '#F6D9AE', 4.4) +
        at(-14, 25, 58, peanut(4 / .46), .46) + at(43, 29, 16, peanut(W / .8), .8);
    },
    cookies: function () {
      return at(-14, -14, 0, cookie(47, 0, [[-22, -8, 20, 1.15], [-2, -28, -15, 1.1], [20, -16, 30, 1], [-12, 12, -10, 1], [-30, 14, 30, .8], [2, -6, 60, .9], [-10, 34, 10, .9], [24, 8, 0, 1]], W)) +
        at(23, 23, 0, cookie(38, [[20, -36, 11], [33, -22, 11], [40, -6, 9]], [[-18, -8, 20, 1.05], [-2, -22, -10, 1], [-6, 8, -30, 1.1], [14, 18, 20, 1], [-22, 14, 0, .8], [10, -1, 50, .85]], W)) + crumb(55, -18, .85, 20) + crumb(43, -36, .62, 110) + crumb(-38, 50, 1, 0) + crumb(-19, 58, .62, 200);
    },
    honey: function () { // a pot of honey, a bee on it, and a dipper full of honey
      return at(-12, 0, 0, solid('M-32 -36H32C48 -28 50 -8 50 12C50 44 36 62 0 62S-50 44 -50 12C-50 -8 -48 -28 -32 -36Z', '#FFCB62', flat('M20 -38C38 0 34 44 -4 64H60V-38Z', '#EFAC41') + shine('M-40 -2Q-39 -15 -30 -22', 5.6, .85), W) + dot(-8, 23, 26, '#FFF6DF', 4) +
        at(-8, 26, -8, many([[-3, -24], [6, 20]], function (p) { return egg(p[0], -12, 6, 8.5, '#DDF0FB', p[1]).replace('/>', ' stroke="' + INK + '" stroke-width="2.600"/>'); }) + solid('M-16 0C-16 -8 -9 -10 0 -10S16 -8 16 0S9 10 0 10S-16 8 -16 0Z', '#FFD75E', flat('M-5 -12H0V12H-5ZM5 -12H10V12H5Z', INK), 3) + dot(-10.5, -2, 1.8, INK, 0)) +
        oval(0, -46, 39, 13, '#FFE9A6', W) + solid('M-39 -46A39 13 0 0 0 39 -46V-37A39 13 0 0 1 -39 -37Z', '#FFE9A6', flat('M12 -50H44V-20H8Z', '#F3CF72'), W) + egg(0, -46, 30, 8, '#F2A93A') + line('M-18 -48Q-8 -51 4 -50', 3, '#FFE0A0') + solid('M-25 -42C-20 -38 -8 -37 -1 -38C2 -34 0 -28 -4 -27C-9 -26 -8 -14 -14 -14S-18 -28 -22 -31C-25 -34 -27 -40 -25 -42Z', '#F2A93A', '', 0).replace(/<path[^>]*fill="none"[^>]*>$/, '') + line('M-24 -39C-24 -31 -19 -34 -18.500 -24C-18 -14 -9.500 -14 -9.500 -23C-9 -30 -1 -25 -1 -36', 4) + shine('M-15 -34V-26', 3, .75)) +
        at(41, 38, 24, box(-4.5, -84, 9, 66, 4.5, '#E0B07A', 4.2) + shine('M-.5 -76V-50', 2.4, .7) + many([[-17, 12], [-7, 16.5], [3, 17.5], [13, 14]], function (p) { return box(-p[1], p[0] - 6, 2 * p[1], 11, 5.5, '#EFC48E', 4); }) + solid('M-13 -20C-6 -25 8 -25 13 -20C18 -14 15 -8 9 -9C5 -9 7 3 1 3S-1 -8 -6 -9C-13 -9 -17 -14 -13 -20Z', '#F2A93A', shine('M-8 -17H-1', 2.8, .85), 3.8));
    }
  };

  // ---- one small piece, what the inside looks like
  var PIECE = {
    icecream: function () { return solid('M-20 9C-25 4 -20 -2 -17 -2C-17 -13 -9 -19 0 -19S17 -13 17 -2C20 -2 25 4 20 9C18 14 11 14 9 11C5 16 -1 16 -4 12C-8 16 -17 15 -20 9Z', '#FFF4D2', flat('M6 -24C17 -10 12 6 2 18H26V-24Z', '#F6DDA2') + line('M-17 -1Q-12 4 -7 1T4 2T17 -1', 2.6, '#EBC983') + many([[-6, -5], [3, -11], [8, -5], [-9, 8], [4, 8]], function (p) { return dot(p[0], p[1], 1.4, '#8A6647', 0); }) + shine('M-11 -6Q-10 -12 -4 -14', 3.4, 1), 3.6); },
    yogurt: function () { return solid('M-20 2C-21 -6 -15 -8 -12 -13C-7 -19 0 -16 5 -17C13 -18 15 -11 18 -7C22 -2 20 5 16 9C13 14 7 13 2 16C-5 19 -10 14 -15 12C-19 10 -20 6 -20 2Z', CREAM, flat('M8 -20C18 -4 10 10 -8 18H26V-20Z', '#E9E1F2') + line('M-11 5C-14 -6 -3 -13 6 -9M-3 7C6 9 12 2 7 -2C3 -4 -1 -2 0 1', 2.8, '#CDBFE2') + dot(-9, 8, 2.6, '#F4849A', 0) + dot(12, -8, 2.4, '#F4849A', 0) + dot(9, 9, 2, '#F4849A', 0), 3.6); },
    ice: function () { return solid('M-3 -20Q0 -22 3 -20L17 -12Q20 -10 20 -7V8Q20 11 17 13L3 20Q0 22 -3 20L-17 13Q-20 11 -20 8V-7Q-20 -10 -17 -12Z', '#C3E6F9', flat('M0 -24L23 -11L0 1L-23 -11Z', '#F5FCFF') + flat('M0 1L23 -11V12L0 24Z', '#98CDEE') + line('M0 1V18M0 1L-16 -8M0 1L16 -8', 2.4, WHITE) + shine('M-14 0V7', 3.2, 1), 3.6); },
    banana: function () { return dot(0, 0, 19.5, '#FFE473', 3.6) + dot(0, 0, 15, '#FFF7D6', 0) + dot(0, 0, 9.5, '#FFEBA6', 0) + many([0, 120, 240], function (t) { return at(0, 0, t, egg(0, -4.6, 1.8, 3.4, '#B98A4C')); }) + shine('M-13 -4Q-11 -10 -6 -12', 2.8, 1); },
    strawberry: function () { return at(0, 1, 0, strawHalf(3.6 / .42), .42); },
    mango: function () { return solid('M-17 -7L2 -18Q4 -19 6 -18L17 -9Q19 -7 19 -4V8Q19 10 17 11L0 19Q-2 20 -4 19L-17 12Q-19 11 -19 8V-4Q-19 -6 -17 -7Z', '#FFC04D', flat('M-22 -6L4 -22L22 -7L-2 4Z', '#FFE08A') + flat('M-2 4L22 -8V12L-2 24Z', '#F2A336') + shine('M-13 0V6', 3, .9) + line('M4 9L12 5', 2.6, '#FFC04D'), 3.6); },
    pineapple: function () { return solid('M-9 13Q0 9 9 13Q12 14 13 11L20 -9Q21 -13 18 -14Q0 -22 -18 -14Q-21 -13 -20 -9L-13 11Q-12 14 -9 13Z', '#FFDB73', flat('M-24 -20H24V-6Q0 -16 -24 -6Z', '#E0A03A') + flat('M10 -20H26V18H5Z', '#D98F2A', .3) + line('M-9 -5L-6 6M0 -7V5M9 -5L6 6', 2.8, '#EDB040') + shine('M-13 -5L-11 2', 2.8, .95), 3.6); },
    kiwi: function () { return dot(0, 0, 19.5, '#BC9264', 3.6) + dot(0, 0, 16.5, '#A5D65E', 0) + dot(0, 0, 12.5, '#C4E886', 0) + egg(0, 0, 5.4, 4.8, '#FBFBE4') + many(range(9), function (i) { return at(0, 0, i * 40, egg(0, -9, 1.5, 2.7, '#4B4456')); }) + shine('M-13 -5Q-11 -10 -6 -13', 2.6, .95); },
    blueberries: function () { return at(0, 0, 0, blueberry(0, 0, 8, .8, 3.6)); },
    peach: function () { return solid('M-21 -8C-20 -13 -15 -13 -12 -10C-5 -5 5 -5 12 -10C15 -13 20 -13 21 -8C22 6 12 17 0 17S-22 6 -21 -8Z', '#FFDB9B', flat('M-26 0C-16 17 16 17 26 0V24H-26Z', '#F9A677') + flat('M-15 -14C-9 4 9 4 15 -14Z', '#F0787C') + shine('M-14 -2Q-12 4 -7 7', 2.8, .95), 3.6); },
    watermelon: function () { return solid('M0 -21Q3 -21 5 -18L20 8C21 11 19 12 17 13C7 21 -7 21 -17 13C-19 12 -21 11 -20 8L-5 -18Q-3 -21 0 -21Z', '#FA8791', flat('M2 -22L24 12L10 14Z', '#E86A77') + flat('M-24 3C-10 12 10 12 24 3V24H-24Z', '#F2F9DC') + flat('M-24 8.5C-10 17 10 17 24 8.5V24H-24Z', '#6DBB7E') + many([[-1, -9], [-6, 1], [5, 1]], function (p) { return egg(p[0], p[1], 1.8, 3, '#54405E'); }), 3.6); },
    chocolate: function () { return box(-19, -18, 38, 36, 5, '#9A6549', 3.6) + flat('M8 -16H14Q17 -16 17 -13V13Q17 16 14 16H4Z', '#7E4E38') + '<rect x="-12" y="-11" width="24" height="22" rx="4" fill="#B98060" stroke="#744835" stroke-width="2.6"/>' + shine('M-6 -5h7', 3, .65); },
    peanutbutter: function () { return solid('M-20 2C-21 -6 -15 -8 -12 -13C-7 -19 0 -16 5 -17C13 -18 15 -11 18 -7C22 -2 20 5 16 9C13 14 7 13 2 16C-5 19 -10 14 -15 12C-19 10 -20 6 -20 2Z', '#E2AA6A', flat('M8 -20C18 -4 10 10 -8 18H26V-20Z', '#C98B4C') + line('M-13 3C-14 -7 -4 -14 5 -12M-8 11Q-2 13 3 11', 3, '#F6D3A2'), 3.6) + at(2, 0, 48, peanut(2.8 / .3), .3); },
    cookies: function () { return solid('M-17 -10Q-6 -20 8 -17Q18 -12 20 0L15 5L16 13L6 12L0 17L-9 13L-19 11Q-21 -2 -17 -10Z', '#EDBE80', flat('M8 -20C12 -4 2 8 -6 20H24V-20Z', '#D79F5E') + many([[-8, -4, 10], [5, -8, 40], [1, 6, -10], [13, 1, 0]], function (p) { return at(p[0], p[1], p[2], '<rect x="-3.600" y="-3" width="7.200" height="6" rx="2.400" fill="#7E4E3C"/>'); }) + shine('M-13 -7Q-9 -12 -3 -13', 2.8, .85), 3.6); },
    honey: function () { return solid('M1 -21C6 -10 18 -3 18 8C18 17 10 21 0 21S-18 17 -18 8C-18 -3 -4 -10 1 -21Z', '#FFC44F', flat('M4 -22C14 0 8 14 -8 22H24V-22Z', '#EFA536') + shine('M-10 8Q-10 1 -5 -4', 3.6, .95), 3.6); }
  };

  // ---- on top of the shake
  function cream() {
    var SH = '#E8DFF1', FO = '#D6CAE6';
    return solid('M-52 -6C-58 -14 -56 -27 -45 -31C-34 -38 34 -38 45 -31C56 -27 58 -14 52 -6C49 1 39 2 34 -2C29 4 18 5 13 0C7 5 -6 5 -11 0C-17 5 -28 4 -32 -1C-38 3 -48 2 -52 -6Z', CREAM, flat('M24 -40H62V8H6C26 0 34 -18 24 -40Z', SH) + line('M-40 -26C-40 -16 -38 -8 -32 -1M-20 -28C-20 -16 -17 -8 -11 0M4 -28C5 -16 8 -8 13 0M27 -28C28 -16 30 -10 34 -2', 3.6, FO) + shine('M-49 -14V-20', 3.4, 1), W) +
      solid('M-37 -28C-43 -36 -40 -47 -31 -51C-22 -57 24 -57 32 -51C41 -46 43 -36 37 -28C33 -22 26 -21 21 -25C16 -20 6 -19 1 -24C-5 -19 -14 -20 -18 -25C-24 -21 -33 -22 -37 -28Z', CREAM, flat('M16 -58H46V-16H4C20 -24 24 -40 16 -58Z', SH) + line('M-26 -46C-26 -38 -24 -31 -18 -25M-7 -47C-7 -38 -4 -30 1 -24M12 -47C13 -38 16 -32 21 -25', 3.6, FO), W) +
      solid('M-23 -49C-28 -57 -23 -64 -15 -67C-6 -71 -2 -77 1 -85C2 -89 7 -88 8 -84C11 -76 17 -69 22 -63C27 -56 25 -49 20 -46C15 -42 10 -43 6 -46C1 -42 -6 -42 -10 -46C-15 -43 -20 -45 -23 -49Z', CREAM, flat('M7 -92C8 -70 20 -58 6 -40H32V-92Z', SH) + line('M-12 -62C-13 -55 -13 -51 -10 -46M4 -66C2 -58 3 -51 6 -46', 3.6, FO), W);
  }
  var CANDY = ['#F589AE', '#8FB1EE', '#FFD15C', '#8ED19B', '#B69AE4', '#FA9E77'];
  function rod(x, y, t, c, s) { return at(x, y, t, line('M-5 0H5', 8.6) + line('M-5 0H5', 5, c) + line('M-4.500 -1H-1', 1.5, WHITE, ' opacity=".7"'), s || 1); }
  function flake(x, y, t, s) { s = s || 1; return at(x, y, t, solid('M-13 2C-9 -6 -2 -7 3 -5C7 -3.500 9 -5 12 -8L14 -2C11 4 6 5 1 3.500C-4 2 -7 4 -10 8Z', '#FFFFFF', line('M-13 2C-9 -6 -2 -7 3 -5C7 -3.500 9 -5 12 -8', 5, '#D9A066'), 2.7 / s), s); }
  function mintLeaf(x, y, t, s) { // round teeth, clear veins
    var L = [], R = [], i; for (i = 0; i <= 60; i++) { var k = i / 60, w = 19 * Math.pow(Math.sin(Math.PI * Math.pow(k, .72)), .95) * (1 - .12 * k) + (k > .1 && k < .9 ? 1.5 * Math.abs(Math.sin(k * 17)) : 0); L.push((-w).toFixed(1) + ' ' + (-k * 48).toFixed(1)); R.unshift(w.toFixed(1) + ' ' + (-k * 48).toFixed(1)); }
    return at(x, y, t, solid('M' + L.concat(R).join('L') + 'Z', '#9AE3B8', flat('M0 2V-50H24V2Z', '#6CC795') + line('M0 -4V-38M0 -10L-10 -16M0 -10L10 -16M0 -19L-10 -26M0 -19L10 -26M0 -29L-6 -35M0 -29L6 -35', 2.3, '#E3FAEA'), 3.8 / s), s);
  }
  function cherry(x, y, s) { return at(x, y, 0, solid('M0 -21C9 -28 29 -22 28 1C27 20 13 28 0 27C-13 28 -27 20 -28 1C-29 -22 -9 -28 0 -21Z', '#EF6479', flat('M11 -29C22 -4 11 18 -13 24L-5 33H33V-29Z', '#CC4862') + shine('M-18 1Q-17 -11 -8 -14', 5, .9), W / s) + line('M-6 -18Q0 -14 6 -18', 3, '#A8334C'), s); }
  var CHOC = '#8E5A44';
  var TOP = {
    cream: cream,
    sprinkles: function () { return many([[-44, -16, 60], [-30, -10, -20], [-16, -18, 80], [-3, -8, 15], [12, -17, -50], [26, -9, 30], [42, -17, 75], [-31, -38, 30], [-15, -34, -60], [-2, -42, 10], [13, -33, 70], [29, -39, -25], [-14, -55, -40], [1, -59, 65], [14, -53, 10], [5, -73, -65]], function (p, i) { return rod(p[0], p[1], p[2], CANDY[(i * 5 + (i > 5 ? 1 : 0)) % 6]); }); },
    crumbs: function () { return crumb(-40, -17, 1.05, 10) + crumb(-22, -9, .7, 50) + crumb(-4, -16, 1.15, -20) + crumb(18, -9, .72, 90) + crumb(38, -18, 1.05, 40) + crumb(-28, -39, .8, 70) + crumb(-10, -36, .62, 0) + crumb(9, -40, 1.1, 30) + crumb(28, -36, .68, 100) + crumb(-10, -56, .8, 20) + crumb(9, -59, .72, 60) + crumb(4, -75, .6, 10); },
    coconutflakes: function () { return many([[-40, -16, -14, .92], [-13, -10, 24, .84], [15, -14, -24, .92], [39, -17, 30, .86], [-24, -38, 14, .86], [6, -37, -16, .9], [28, -40, 32, .74], [-2, -58, -30, .8], [12, -61, 50, .58]], function (p) { return flake(p[0], p[1], p[2], p[3]); }); },
    sauce: function () { // chocolate sauce that runs down in thick and thin drips
      return solid('M4 -88C9 -88 11 -78 16 -71C23 -64 27 -58 25 -53C35 -51 41 -46 41 -38C41 -32 38 -30 38 -26V-20C38 -13 28 -13 28 -20V-31C28 -36 21 -36 21 -31V-28C21 -22 13 -22 13 -28V-36C13 -41 7 -41 7 -36V-12C7 -4 -4 -4 -4 -12V-35C-4 -40 -11 -40 -11 -35V-31C-11 -25 -19 -25 -19 -31V-34C-19 -39 -26 -39 -26 -34V-18C-26 -11 -37 -11 -37 -18V-28C-40 -31 -41 -34 -40 -39C-39 -47 -33 -50 -25 -53C-27 -59 -23 -64 -15 -67C-6 -71 0 -88 4 -88Z', '#A3694D', flat('M7 -90C8 -70 26 -60 20 -46C16 -40 26 -30 24 -10H44V-90Z', '#814F3B') + shine('M-15 -58Q-9 -62 -3 -66M-31 -39V-24M1 -32V-16', 3.8, .55), 4.2);
    },
    cherry: function () { return line('M4 -94Q6 -116 22 -124', 8) + line('M4 -94Q6 -116 22 -124', 3.2, '#8CBF68') + cherry(4, -92, .72); },
    berries: function () { return blueberry(-39, -33, -14, .62, 4) + blueberry(-22, -47, 16, .62, 4) + at(27, -44, 16, strawHalf(4.2 / .52), .52) + blueberry(1, -30, 4, .62, 4); },
    mint: function () { return mintLeaf(-8, -70, -62, .82) + mintLeaf(12, -70, 58, .82) + mintLeaf(3, -70, -4, .74); }
  };

  // the same things without cream: they swim on the shake. 0,0 is the middle of the top, about 104 wide and 26 high
  var FLAT = {
    cream: cream,
    sauce: function () { var d = 'M-40 -1Q-30 -14 -22 -2T-5 -2T12 -2T29 -3T41 -4'; return line(d, 11, '#5E3A2C') + line(d, 6.4, '#A3694D'); },
    sprinkles: function () { return many([[-42, 0, 40], [-31, -6, -30], [-30, 5, 80], [-18, -1, 10], [-14, 8, -50], [-8, -8, 60], [0, 2, -15], [8, -7, 30], [10, 9, 70], [20, 1, -60], [27, -6, 15], [31, 5, 45], [42, -1, -30]], function (p, i) { return rod(p[0], p[1], p[2], CANDY[(i * 5) % 6]); }); },
    crumbs: function () { return crumb(-38, -4, .8, 10) + crumb(-20, 4, .66, 50) + crumb(-10, -8, .7, -20) + crumb(12, 5, .8, 90) + crumb(24, -6, .66, 40) + crumb(39, -1, .7, 70); },
    coconutflakes: function () { return many([[-38, -2, -14, .8], [-20, 6, 24, .74], [-12, -7, -24, .8], [10, 6, 30, .76], [20, -6, 14, .74], [39, 0, -16, .74]], function (p) { return flake(p[0], p[1], p[2], p[3]); }); },
    berries: function () { return blueberry(-34, -9, -14, .62, 4) + blueberry(-16, -13, 16, .62, 4) + at(32, -13, 14, strawHalf(4.2 / .5), .5); },
    mint: function () { return mintLeaf(16, -8, 38, .72) + mintLeaf(12, -8, -4, .66); },
    cherry: function () { return line('M4 -20Q6 -42 20 -50', 8) + line('M4 -20Q6 -42 20 -50', 3.2, '#8CBF68') + cherry(4, -14, .68); }
  };

  // ---- what you tap to get it
  function bowl(c, d, l) { return solid('M-52 4H52C52 34 34 52 16 52H-16C-34 52 -52 34 -52 4Z', c, flat('M20 0H58V56H-6Q30 34 20 0Z', d) + line('M-50 20Q0 36 50 20', 5, l) + shine('M-42 13Q-39 28 -30 38', 4.6, .85), W) + box(-22, 48, 44, 9, 4.5, d, 4.2) + box(-56, -3, 112, 13, 6, l, 4.2); }
  var ICON = {
    cream: function () { return at(30, -28, 34, box(-4.5, -34, 9, 36, 4.5, '#F589AE', 4)) + at(0, 4, 0, cream(), .8) + bowl('#A9C6F6', '#86A9E8', '#DCE8FD'); },
    sprinkles: function () { // a jar full of colours
      return solid('M-28 -30H28C40 -26 44 -18 44 -6V42Q44 55 31 55H-31Q-44 55 -44 42V-6C-44 -18 -40 -26 -28 -30Z', '#E6F4FC', many([[-34, 46, 10], [-20, 40, 70], [-6, 47, -20], [8, 40, 40], [22, 47, 0], [35, 40, 60], [-34, 30, -50], [-22, 24, 20], [-7, 31, 80], [7, 24, -30], [21, 31, 50], [34, 24, -10], [-34, 13, 30], [-20, 9, -60], [-6, 15, 10], [8, 8, 60], [22, 15, -40], [35, 8, 20], [-29, -2, 10], [-12, -4, 50], [4, -4, -20], [19, -2, 70], [33, -5, 0]], function (p, i) { return rod(p[0], p[1], p[2], CANDY[(i * 5 + Math.floor(i / 6)) % 6], 1.12); }) + flat('M24 -34H50V60H12Q32 20 24 -34Z', INK, .08) + shine('M-35 -8V20', 5, .9), W) +
        solid('M-32 -46Q-32 -54 -24 -54H24Q32 -54 32 -46V-34Q32 -28 26 -28H-26Q-32 -28 -32 -34Z', '#F9B9D2', flat('M10 -58H38V-24H6Z', '#EE98B9') + line('M-19 -46V-36M-6 -46V-36M7 -46V-36M20 -46V-36', 3, '#D97BA0'), W);
    },
    crumbs: function () { return at(24, -24, 14, cookie(25, 0, [[-9, -8, 20, .9], [8, -10, 0, .9], [-2, 6, 40, .9], [13, 6, 10, .8]], W)) + crumb(-38, -11, 1.3, 20) + crumb(-19, -23, 1.35, 60) + crumb(-2, -10, 1.5, 0) + crumb(-22, -7, 1.2, 100) + crumb(22, -7, 1.35, 30) + crumb(41, -8, 1.15, 80) + bowl('#F7B6CF', '#E794B4', '#FFE1EB'); },
    coconutflakes: function () {
      return flat('M-46 2Q-40 -22 -12 -28H16Q40 -22 46 2Z', '#EFE8F0') + many([[-30, -20, -20], [-12, -32, 10], [14, -31, -25], [34, -20, 30], [-22, -13, 40], [2, -20, -10], [22, -13, 20], [-37, -8, 10], [38, -9, -30], [-8, -8, 25], [10, -7, -30]], function (p) { return flake(p[0], p[1], p[2], 1.5); }) + solid('M-54 -2C-40 6 40 6 54 -2C54 36 32 54 0 54S-54 36 -54 -2Z', '#AD7D5F', flat('M22 -6H60V60H-8C24 46 32 20 22 -6Z', '#8A5F49') + flat('M-58 -10H58V2C40 20 -40 20 -58 2Z', CREAM) + line('M-40 24Q-34 36 -24 43M-20 27Q-16 39 -8 46M4 28V45M22 26Q21 37 14 45', 3.2, '#CFA383'), W);
    },
    sauce: function () { // a squeeze bottle
      return at(0, 0, 0, solid('M-7 -34L-4 -56Q0 -60 4 -56L7 -34Z', '#FFE9A6', flat('M1 -62H10V-30H1Z', '#F3CF72'), W) + solid('M-22 -22Q-22 -36 -10 -36H10Q22 -36 22 -22Z', '#FFE9A6', flat('M7 -40H26V-18H5Z', '#F3CF72'), W) + solid('M-26 -22H26Q32 -18 32 -8V42Q32 54 20 54H-20Q-32 54 -32 42V-8Q-32 -18 -26 -22Z', '#9A6549', flat('M14 -26H38V58H6Q24 20 14 -26Z', '#7E4E38') + shine('M-23 -11V-3', 5, .6), W) + solid('M-32 6Q0 14 32 6V38Q0 46 -32 38Z', '#FFF3E2', flat('M16 4H36V46H12Z', '#F0DCC2'), 4) + at(0, 25, 0, solid('M0 -13C7 -4 9 0 9 4C9 10 4 12 0 12S-9 10 -9 4C-9 0 -7 -4 0 -13Z', CHOC, shine('M-4 5Q-4 1 -2 -1', 2.4, .8), 3)));
    },
    cherry: function () { return leaf(12, -46, 84, .95) + line('M-24 6C-20 -20 -6 -40 12 -48M28 10C30 -14 24 -34 12 -48', 9) + line('M-24 6C-20 -20 -6 -40 12 -48M28 10C30 -14 24 -34 12 -48', 3.4, '#8CBF68') + cherry(-25, 25, .96) + cherry(28, 28, .96); },
    berries: function () { return at(-26, -20, -16, strawberry(.62), .62) + at(27, -20, 14, strawHalf(4.4 / .6), .6) + blueberry(1, -30, 10, .72, 4.4) + blueberry(-41, -6, -20, .62, 4.4) + blueberry(-8, -10, 0, .74, 4.4) + blueberry(17, -4, 20, .66, 4.4) + blueberry(42, -5, 10, .6, 4.4) + bowl('#BFE8D0', '#98D3B2', '#E6F8EC'); },
    mint: function () { // a small pot of mint
      return line('M0 14V-30', 8) + line('M0 14V-30', 3.4, '#6DB97C') + mintLeaf(-2, 10, -72, .95) + mintLeaf(2, 10, 72, .95) + mintLeaf(-1, -6, -44, 1.02) + mintLeaf(1, -6, 44, 1.02) + mintLeaf(0, -12, 0, .98) + solid('M-29 14H29L23 48Q22 54 16 54H-16Q-22 54 -23 48Z', '#F7A88F', flat('M11 10H34V58H4Q17 34 11 10Z', '#E08871') + shine('M-18 28L-16 40', 4.4, .7), W) + box(-35, 6, 70, 13, 6, '#FFC6B0', 4.2);
    }
  };
  // the same optical size for all: [move x, move y, size]
  var FIT = { strawberry: [0, 0, .92], ice: [0, 0, .94], kiwi: [-1, 0, .96], yogurt: [4, 0, 1], banana: [0, 1, .97] };
  Object.keys(FIT).forEach(function (k) { var draw = FOOD[k], f = FIT[k]; FOOD[k] = function () { return at(f[0], f[1], 0, draw(), f[2]); }; });
  root.ChefShake = { food: FOOD, piece: PIECE, top: TOP, flat: FLAT, topIcon: ICON };
})(typeof window !== 'undefined' ? window : this);

// Clothes for the dress-up in the dinner kitchen: 6 finished aprons, 4 hats, 4 pairs of oven mitts.
// ChefWear.aprons[0].worn()  goes into KidventureKids.draw(id, { apron: ... }), hats into { hat: ... }, mitts: ChefWear.wearMitts(drawing, ChefWear.mitts[0].art)
// ChefWear.aprons[0].hung()  is the same thing on a hook. 0,0 is the hook. Loads after kids and career-scenes-chef.js.
(function (root) {
  var T = root.ChefKitchen.tools, shape = T.shape, line = T.line, flat = T.flat, dot = T.dot, box = T.box, at = T.at, many = T.many, range = T.range, solid = T.solid, shine = T.shine;
  var INK = '#514168', WHITE = '#FFFFFF';

  // ---- SMALL HELPERS. An apron is drawn for a body: w = half the waist, wy = where the waist is, h = hem, hw = half the hem, s = outline
  var BODY = { w: 48, wy: 112, hw: 55, s: 4 }, HOOK = { w: 41, wy: 112, hw: 45, s: 2.7, hung: true };
  function size(base, more) { return Object.assign({}, base, more); }
  function skirt(g) { return 'M' + -g.w + ' ' + g.wy + 'C' + (-g.w - 3) + ' ' + (g.wy + 18) + ' ' + -g.hw + ' ' + (g.h - 18) + ' ' + -g.hw + ' ' + g.h + 'Q0 ' + (g.h + 9) + ' ' + g.hw + ' ' + g.h + 'C' + g.hw + ' ' + (g.h - 18) + ' ' + (g.w + 3) + ' ' + (g.wy + 18) + ' ' + g.w + ' ' + g.wy; }
  function bibbed(g, b, top) { return skirt(g) + 'C' + (g.w - 15) + ' ' + (g.wy - 1) + ' ' + (b + 2) + ' ' + (top + 18) + ' ' + b + ' ' + top + 'Q0 ' + (top + 3) + ' ' + -b + ' ' + top + 'C' + (-b - 2) + ' ' + (top + 18) + ' ' + (-g.w + 15) + ' ' + (g.wy - 1) + ' ' + -g.w + ' ' + g.wy + 'Z'; }
  // a line that opens towards the hem, x is where it is at the waist
  function fan(g, x, y) { var k = g.hw / g.w; return y <= g.wy ? x : x * (1 + (k - 1) * (y - g.wy) / (g.h - g.wy)); }
  function strip(g, a, b, y1, y2, c) { return flat('M' + a + ' ' + y1 + 'L' + a + ' ' + g.wy + 'L' + fan(g, a, y2) + ' ' + y2 + 'H' + fan(g, b, y2) + 'L' + b + ' ' + g.wy + 'V' + y1 + 'Z', c); }
  // even folds: thin wedges that open towards the hem
  function folds(g, xs, from, c, o) { return many(xs, function (x) { var e = fan(g, x, g.h + 10); return flat('M' + x + ' ' + from + 'L' + (e + 4.5) + ' ' + (g.h + 10) + 'H' + (e - 1.5) + 'Z', c, o || .55); }); }
  function shade(g, c, o) { return flat('M' + (g.w - 13) + ' ' + (g.wy - 40) + 'C' + (g.w - 9) + ' ' + g.wy + ' ' + (g.hw - 13) + ' ' + (g.h - 20) + ' ' + (g.hw - 15) + ' ' + (g.h + 12) + 'H80V' + (g.wy - 40) + 'Z', c, o || .5); }
  function band(d, w, c, s) { return line(d, w + s * 1.8) + line(d, w, c); } // ribbon with an outline
  // strap: round the neck when worn, up to the hook when hung
  function neck(g, x, y, w, c) { return g.hung ? band('M' + -x + ' ' + y + 'C' + -x + ' ' + (y - 16) + ' -9 ' + (y - 31) + ' 0 ' + (y - 31) + 'C9 ' + (y - 31) + ' ' + x + ' ' + (y - 16) + ' ' + x + ' ' + y, w, c, g.s) : band('M' + -x + ' ' + y + 'L' + (-x + 3) + ' 56M' + x + ' ' + y + 'L' + (x - 3) + ' 56', w, c, g.s); }
  // the ends of the ties, they come from behind the back. On the hook they stay behind the apron
  function ties(g, y, w, c) {
    var e = w + 1.5; if (g.hung) return '';
    return many([-1, 1], function (m) { return '<g transform="scale(' + m + ' 1)">' + shape('M42 ' + (y - 3) + 'Q56 ' + (y - 2) + ' 61 ' + (y + 15) + 'L' + (61 - e) + ' ' + (y + 19) + 'Q50 ' + (y + 7) + ' 42 ' + (y + 5) + 'Z', c, g.s * .85) + '</g>'; });
  }
  function under(g) { return g.hung ? '' : '<path d="M' + -(g.hw - 13) + ' ' + g.h + 'Q0 ' + (g.h + 19) + ' ' + (g.hw - 13) + ' ' + g.h + 'Z" fill="' + INK + '" opacity=".16"/>'; }
  function stitch(d, c, w) { return line(d, w || 1.7, c, ' stroke-dasharray="4.2 3.6"'); }
  // a ruffle along points (from left to right), out = how wide it is
  function ruffle(p, out, c, dark, s) {
    var n = p.length - 1, d = 'M' + p[0], back = '', g = '', i, a, b, nx, ny, l, tips = [];
    for (i = 0; i <= n; i++) { a = p[Math.max(0, i - 1)]; b = p[Math.min(n, i + 1)]; l = Math.hypot(b[0] - a[0], b[1] - a[1]); nx = -(b[1] - a[1]) / l; ny = (b[0] - a[0]) / l; tips.push([p[i][0] + nx * out * .82, p[i][1] + ny * out * .82, nx, ny]); }
    d += 'L' + tips[0][0].toFixed(1) + ' ' + tips[0][1].toFixed(1);
    for (i = 0; i < n; i++) { a = tips[i]; b = tips[i + 1]; nx = (a[2] + b[2]) / 2; ny = (a[3] + b[3]) / 2; d += 'Q' + ((a[0] + b[0]) / 2 + nx * out * .62).toFixed(1) + ' ' + ((a[1] + b[1]) / 2 + ny * out * .62).toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); if (i) g += 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + (p[i][0] + a[2] * out * .3).toFixed(1) + ' ' + (p[i][1] + a[3] * out * .3).toFixed(1); }
    for (i = n; i >= 0; i--) back += 'L' + p[i][0] + ' ' + p[i][1];
    return solid(d + back + 'Z', c, line(back.replace('L', 'M'), out * .7, dark), s) + line(g, 2.2);
  }
  function curve(a, b, c, e, n) { return range(n + 1).map(function (i) { var t = i / n, u = 1 - t; return [0, 1].map(function (k) { return +(u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * e[k]).toFixed(1); }); }); }

  // ---- THE APRONS
  function denim(g) {
    g = size(g, { h: g.hung ? 184 : 166 }); var d = bibbed(g, 25, 84), L = '#C98F5E', LD = '#A9714A', P = '#7E9ADB', k = g.hung ? 20 : 25.5;
    function pocket(x) { var y = g.wy + 16; return solid('M' + (x - 16.5) + ' ' + y + 'H' + (x + 16.5) + 'L' + (x + 17) + ' ' + (y + 23) + 'L' + x + ' ' + (y + 29) + 'L' + (x - 17) + ' ' + (y + 23) + 'Z', '#94AEE8', flat('M' + (x - 20) + ' ' + (y - 2) + 'H' + (x + 20) + 'V' + (y + 6.5) + 'H' + (x - 20) + 'Z', '#7E9ADB') + stitch('M' + (x - 14) + ' ' + (y + 6.5) + 'H' + (x + 15), '#F1F5FF') + stitch('M' + (x - 13.2) + ' ' + (y + 11) + 'V' + (y + 21) + 'L' + x + ' ' + (y + 25.4) + 'L' + (x + 13.2) + ' ' + (y + 21) + 'V' + (y + 10), '#F1F5FF', 1.4), 3) + dot(x - 16, y + .5, 2, '#FFE07A', 1.4) + dot(x + 16, y + .5, 2, '#FFE07A', 1.4); }
    return under(g) + ties(g, g.wy + 3, 5.5, L) + neck(g, 18, 88, 6.5, L) + solid(d, P, shade(g, '#6680C6', .6) + folds(g, [-34, -1, 32], g.wy + 6, '#6680C6', .5) + stitch(bibbed(size(g, { w: g.w - 4, hw: g.hw - 4, h: g.h - 5 }), 21, 88.5), '#E4ECFF', 1.6) + shine('M-17 103V108', 3, .35), g.s) +
      many([-1, 1], function (s) { return shape('M' + (s * 18 - 5.5) + ' 85.5H' + (s * 18 + 5.5) + 'V96L' + s * 18 + ' 100L' + (s * 18 - 5.5) + ' 96Z', L, 2.6) + dot(s * 18, 92, 2, '#FFE07A', 1.4); }) +
      pocket(-k) + pocket(k) + solid('M-11 100H11V113Q0 119 -11 113Z', '#94AEE8', flat('M-14 98H14V104H-14Z', P) + stitch('M-9 104H10', '#F1F5FF', 1.4), 2.8);
  }

  function even(p, n) { // n + 1 points at the same distance along a line of points
    var len = [0], i, k = 1, out = []; for (i = 1; i < p.length; i++) len.push(len[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    for (i = 0; i <= n; i++) { var l = len[len.length - 1] * i / n; while (k < p.length - 1 && len[k] < l) k++; var t = (l - len[k - 1]) / (len[k] - len[k - 1]); out.push([+(p[k - 1][0] + (p[k][0] - p[k - 1][0]) * t).toFixed(1), +(p[k - 1][1] + (p[k][1] - p[k - 1][1]) * t).toFixed(1)]); }
    return out;
  }
  function coral(g) {
    g = size(g, { h: g.hung ? 172 : 158, hw: g.hw - 3 }); var w = g.w, wy = g.wy, h = g.h, C = '#F59A90', D = '#DE776F', y = wy + 2, b = w + 8, e = y + (h - y) / .75;
    var p = even(curve([-w, y], [-b, e], [b, e], [w, y], 60), g.hung ? 15 : 13);
    var d = 'M' + -w + ' ' + y + 'C' + -b + ' ' + e + ' ' + b + ' ' + e + ' ' + w + ' ' + y + 'C' + (w - 15) + ' ' + (wy - 1) + ' 27 ' + (wy - 9) + ' 25 87Q18 83 12 86Q0 92 -12 86Q-18 83 -25 87C-27 ' + (wy - 9) + ' ' + (-w + 15) + ' ' + (wy - 1) + ' ' + -w + ' ' + y + 'Z';
    return under(size(g, { h: h + 8, hw: 40 })) + ties(g, wy + 4, 5.5, C) + neck(g, 18, 88, 7, C) + ruffle(p, 14, '#FFF3EE', '#F6CFC8', g.s * .85) +
      solid(d, '#FFFBF8', many([-3, -2, -1, 0, 1, 2, 3], function (i) { return strip(g, i * 17 - 4.6, i * 17 + 4.6, 78, h + 12, C); }) + shade(g, D, .24) + shine('M-20 95Q-22 101 -26 105', 3, .7), g.s) +
      solid('M' + (-w - .5) + ' ' + (wy - 1) + 'Q0 ' + (wy + 7) + ' ' + (w + .5) + ' ' + (wy - 1) + 'V' + (wy + 7) + 'Q0 ' + (wy + 15) + ' ' + (-w - .5) + ' ' + (wy + 7) + 'Z', C, flat('M' + (w - 14) + ' 90H80V150H' + (w - 14) + 'Z', D, .6), g.s * .8);
  }

  var GING = '#EE7F7F';
  function checks(g, x1, y1, x2, y2, step, bend) { // red and white picnic cloth
    var v = '', h = '', x, y, k = g ? g.hw / g.w : 1; for (x = 0; x <= x2; x += step) v += 'M' + x + ' ' + y1 + 'L' + x * k + ' ' + y2 + (x ? 'M' + -x + ' ' + y1 + 'L' + -x * k + ' ' + y2 : ''); for (y = y1 + step / 4; y <= y2; y += step) h += 'M' + x1 + ' ' + y + 'Q0 ' + (y + bend) + ' ' + x2 + ' ' + y;
    return '<path d="' + v + '" fill="none" stroke="' + GING + '" stroke-width="' + step / 2 + '" opacity=".55"/><path d="' + h + '" fill="none" stroke="' + GING + '" stroke-width="' + step / 2 + '" opacity=".55"/>';
  }
  function bow(x, y, k, c, dark, s) { // 0,0 is the knot
    return at(x, y, 0, solid('M-3 3C-8 12 -13 18 -14 28L-6 25L-1 29C0 19 2 11 3 3Z', c, flat('M-5 2L3 2L-1 30Z', dark), s) + solid('M-3 3C0 11 2 19 5 28L10 23L17 25C15 16 9 9 3 3Z', c, flat('M0 2H9L3 14Z', dark), s) +
      many([-1, 1], function (m) { return '<g transform="scale(' + m + ' 1)">' + solid('M0 -2C8 -13 22 -14 24 -8C26 -2 26 5 23 9C20 13 8 9 0 3Z', c, flat('M0 -2L14 -3L15 2L0 4Z', dark) + flat('M8 6Q18 10 28 2V16H8Z', dark, .6), s) + '</g>'; }) + box(-5.500, -5.500, 11, 12, 4, c, s), k);
  }
  function picnic(g) {
    g = size(g, { h: g.hung ? 178 : 160, hw: g.hw + 3 }); var wy = g.wy, h = g.h, w = g.w, hw = g.hw, p = curve([-hw, h - 1], [-hw / 2, h + 6], [hw / 2, h + 6], [hw, h - 1], 9), D = '#D9636A';
    var heart = 'M0 124C-12 114 -28 104 -28 90C-28 80 -19 77 -11 78.5C-5 80 -2 83 0 87C2 83 5 80 11 78.5C19 77 28 80 28 90C28 104 12 114 0 124Z';
    return under(size(g, { h: h + 6 })) + neck(g, 17, 84, 6.5, GING) + solid(heart, WHITE, checks(null, -40, 72, 40, 126, 11, 0) + flat('M18 70H40V126H4Q22 108 22 92Z', D, .25) + line(heart, 6.5, WHITE), g.s) + line('M0 118C-11 109 -23 101 -23 90.500C-23 84 -17 82 -11 83.500C-5 85 -2 88 0 92C2 88 5 85 11 83.500C17 82 23 84 23 90.500C23 101 11 109 0 118Z', 1.8, GING) +
      ruffle(p, 9, WHITE, '#F3DDE0', g.s * .85) + solid(skirt(g) + 'Q0 ' + (wy + 8) + ' ' + -w + ' ' + wy + 'Z', WHITE, checks(g, -80, wy + 4, 80, h + 14, 11, 9) + shade(g, D, .25) + folds(g, [-33, -20, -7, 7, 20, 33], wy + 8, D, .42), g.s) +
      solid('M' + -w + ' ' + (wy - 1) + 'Q0 ' + (wy + 6) + ' ' + w + ' ' + (wy - 1) + 'L' + (w + .5) + ' ' + (wy + 9) + 'Q0 ' + (wy + 17) + ' ' + (-w - .5) + ' ' + (wy + 9) + 'Z', GING, flat('M' + (w - 14) + ' 90H80V150H' + (w - 14) + 'Z', D, .7) + line('M' + (-w + 5) + ' ' + (wy + 3) + 'Q-20 ' + (wy + 7) + ' -2 ' + (wy + 7), 2, '#F9B1AF'), g.s * .85) + bow(0, wy + 8, .92, GING, D, 3.4);
  }

  // one square of cloth, 21 wide. kind: 0 plain, 1 dots, 2 stripes, 3 checks, 4 waves
  function patch(x, y, c, dark, kind) {
    function thin(d, w, o) { return '<path d="' + d + '" fill="none" stroke="' + dark + '" stroke-width="' + w + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
    return at(x, y, 0, '<rect width="21.400" height="21.400" fill="' + c + '"/>' + (kind === 1 ? many([[5.5, 5.5], [15.5, 5.5], [10.5, 10.500], [5.5, 15.5], [15.5, 15.5]], function (p) { return dot(p[0], p[1], 2, dark, 0); }) : kind === 2 ? thin('M3.500 0V21M10.500 0V21M17.500 0V21', 3.2) : kind === 3 ? thin('M5.250 0V21M15.750 0V21', 5.2, .6) + thin('M0 5.250H21M0 15.750H21', 5.2, .6) : kind === 4 ? thin('M0 6L5.250 3L10.500 6L15.750 3L21 6M0 12.500L5.250 9.500L10.500 12.500L15.750 9.500L21 12.500M0 19L5.250 16L10.500 19L15.750 16L21 19', 2) : ''));
  }
  function patches(g) {
    g = size(g, { h: g.hung ? 184 : 168, hw: g.hw - 1 }); var h = g.h, w = g.w, wy = g.wy, hw = g.hw, B = '#8E7CC9', y0 = 81, out = '', seams = '', r, c;
    var CL = [['#FFE8A3', '#F5B95E', 1], ['#C9E6FB', '#8FB8EC', 2], ['#FBC9D6', '#F08FA8', 3], ['#C6EED6', '#7CCB9C', 4], ['#DDD2F7', '#A997E0', 1], ['#FFD3B5', '#F5A06E', 2], ['#FFF6DC', '#F59A90', 1]], pick = [[0, 2, 1, 6, 4], [3, 6, 0, 4, 1], [1, 4, 5, 2, 3], [5, 3, 6, 1, 0], [2, 0, 4, 3, 5]];
    for (r = 0; r < 5; r++) for (c = 0; c < 5; c++) out += patch(-52.5 + c * 21, y0 + r * 21, CL[pick[r][c]][0], CL[pick[r][c]][1], CL[pick[r][c]][2]);
    out += flat('M-60 81H-52V190H-60Z', '#C6EED6') + flat('M52.500 81H60V190H52.500Z', '#FFE8A3');
    for (c = 1; c < 5; c++) seams += 'M' + (-52.5 + c * 21) + ' 78V190'; for (r = 1; r < 5; r++) seams += 'M-60 ' + (y0 + r * 21) + 'H60';
    // narrow at the neck, wide and round at the bottom
    function cut(i) { var a = w - i, b = hw - i, t = 84 + i, e = h + 3 - i, n = 17 - i * .3; return 'M' + -n + ' ' + t + 'Q0 ' + (t + 6) + ' ' + n + ' ' + t + 'C' + (n + 3) + ' ' + (t + 17) + ' ' + (a - 16) + ' ' + (wy - 1) + ' ' + a + ' ' + (wy + 3) + 'C' + (a + 3) + ' ' + (wy + 16) + ' ' + b + ' ' + (e - 34) + ' ' + b + ' ' + (e - 22) + 'Q' + b + ' ' + e + ' ' + (b - 24) + ' ' + e + 'H' + (-b + 24) + 'Q' + -b + ' ' + e + ' ' + -b + ' ' + (e - 22) + 'C' + -b + ' ' + (e - 34) + ' ' + (-a - 3) + ' ' + (wy + 16) + ' ' + -a + ' ' + (wy + 3) + 'C' + (-a + 16) + ' ' + (wy - 1) + ' ' + (-n - 3) + ' ' + (t + 17) + ' ' + -n + ' ' + t + 'Z'; }
    var d = cut(0);
    return under(g) + ties(g, wy + 5, 5.5, B) + neck(g, 13, 87, 6.5, B) + solid(d, WHITE, out + line(seams, 1.6, WHITE) + stitch(seams, B, 1.5) + shade(g, '#7A69B8', .09) + line(d, 11, B) + line(cut(3.9), 1.5, '#C9BDEF'), g.s);
  }

  function bistro(g) {
    g = size(g, { wy: g.hung ? 100 : 108, h: g.hung ? 200 : 181, hw: g.hw - 2 }); var wy = g.wy, h = g.h, w = g.w, P = '#6F5C93', D = '#5C4A7E', k = (g.hung ? 38 : 34) - w / 2, x0 = g.hung ? 17 : 19;
    var towel = 'M' + x0 + ' ' + (wy + 5) + 'Q' + (x0 + 10) + ' ' + (wy + 2) + ' ' + (x0 + 20) + ' ' + (wy + 4) + 'L' + (x0 + 22) + ' ' + (wy + 50) + 'Q' + (x0 + 11) + ' ' + (wy + 54) + ' ' + (x0 - 1) + ' ' + (wy + 51) + 'Z', y = wy + 40;
    var top = g.hung ? band('M-20 ' + (wy + 2) + 'C-20 ' + (wy - 12) + ' -8 ' + (wy - 26) + ' 0 ' + (wy - 26) + 'C8 ' + (wy - 26) + ' 20 ' + (wy - 12) + ' 20 ' + (wy + 2), 6, WHITE, g.s) : '';
    return under(g) + top + solid(skirt(g) + 'Q0 ' + (wy + 8) + ' ' + -w + ' ' + wy + 'Z', P, shade(g, D, .6) + folds(g, [-32.9, -14.1, 4.7, 23.5], wy + 12, D, .75) + many(range(11), function (i) { var x = (i - 5) * 9.4; return line('M' + x + ' ' + wy + 'L' + fan(g, x, h + 10) + ' ' + (h + 10), 1.7, '#F3EDFF'); }) + '' + line('M' + -g.hw + ' ' + (h - 3.5) + 'Q0 ' + (h + 5.5) + ' ' + g.hw + ' ' + (h - 3.5), 5, '#F6F1FF') + shine('M' + (-w + 6) + ' ' + (wy + 18) + 'V' + (wy + 38), 3, .28), g.s) +
      solid('M' + -w + ' ' + (wy - 1) + 'Q0 ' + (wy + 6) + ' ' + w + ' ' + (wy - 1) + 'L' + (w + .5) + ' ' + (wy + 10) + 'Q0 ' + (wy + 18) + ' ' + (-w - .5) + ' ' + (wy + 10) + 'Z', '#FFFDFB', flat('M' + (w - 14) + ' 80H80V150H' + (w - 14) + 'Z', '#DDD4EE'), g.s * .85) +
      solid(towel, '#FFFDFB', flat('M' + (x0 + 14) + ' ' + wy + 'L' + (x0 + 16) + ' ' + (h) + 'H80V' + wy + 'Z', '#E3DBF0') + line('M' + (x0 - 4) + ' ' + (y - 3) + 'Q' + (x0 + 11) + ' ' + y + ' ' + (x0 + 26) + ' ' + (y - 4), 3.4, '#F59A90') + line('M' + (x0 - 4) + ' ' + (y + 3.5) + 'Q' + (x0 + 11) + ' ' + (y + 6.5) + ' ' + (x0 + 26) + ' ' + (y + 2.5), 2, '#F59A90'), g.s * .8) + line('M' + (x0 + 9) + ' ' + (wy + 11) + 'L' + (x0 + 9.500) + ' ' + (wy + 28), 2, '#CFC4E3') +
      bow(-14, wy + 8, .7, '#FFFDFB', '#DDD4EE', 4);
  }

  function blocks(g) { // big plain pieces of cloth with piping between them, one wide pocket
    g = size(g, { h: g.hung ? 184 : 168, hw: g.hw - 1 }); var w = g.w, wy = g.wy, h = g.h, hw = g.hw, M = '#A5E3C1', MD = '#82CFA5', Y = '#FFE07A', YD = '#F3C85A', C = '#F59A90', CD = '#E57F78', P = '#6F5C93', py = g.hung ? 136 : 131, pb = py + (g.hung ? 29 : 25), pw = g.hung ? 29 : 31;
    var d = 'M-25 91Q-25 84 -18 84H18Q25 84 25 91C26 103 ' + (w - 15) + ' ' + (wy - 1) + ' ' + w + ' ' + wy + 'C' + (w + 3) + ' ' + (wy + 18) + ' ' + hw + ' ' + (h - 26) + ' ' + hw + ' ' + (h - 12) + 'Q' + hw + ' ' + h + ' ' + (hw - 13) + ' ' + (h + 1) + 'Q0 ' + (h + 5) + ' ' + (-hw + 13) + ' ' + (h + 1) + 'Q' + -hw + ' ' + h + ' ' + -hw + ' ' + (h - 12) + 'C' + -hw + ' ' + (h - 26) + ' ' + (-w - 3) + ' ' + (wy + 18) + ' ' + -w + ' ' + wy + 'C' + (-w + 15) + ' ' + (wy - 1) + ' -26 103 -25 91Z';
    var pocket = 'M' + -pw + ' ' + py + 'Q0 ' + (py + 3) + ' ' + pw + ' ' + py + 'L' + (pw + 1) + ' ' + (pb - 6) + 'Q' + (pw + 1) + ' ' + pb + ' ' + (pw - 6) + ' ' + (pb + .5) + 'Q0 ' + (pb + 3) + ' ' + (-pw + 6) + ' ' + (pb + .5) + 'Q' + (-pw - 1) + ' ' + pb + ' ' + (-pw - 1) + ' ' + (pb - 6) + 'Z';
    var seam = 'M-60 ' + (wy + 4) + 'Q0 ' + (wy + 12) + ' 60 ' + (wy + 4), mid = 'M0 ' + (wy + 8) + 'V' + (h + 10);
    return under(g) + ties(g, wy + 4, 5.5, P) + neck(g, 18, 88, 6.5, P) + solid(d, M, flat(seam + 'V200H-60Z', Y) + flat('M0 ' + (wy + 8) + 'Q30 ' + (wy + 8) + ' 60 ' + (wy + 4) + 'V200H0Z', C) + folds(g, [-34, -20], wy + 12, YD, .6) + folds(g, [18, 32], wy + 12, CD, .6) + shade(g, CD, .75) + flat('M-60 70H60V' + (wy + 4) + 'Q0 ' + (wy + 12) + ' -60 ' + (wy + 4) + 'Z', M) + flat('M17 70C18 96 25 108 37 ' + (wy + 5) + 'H70V70Z', MD, .7) + line(mid, 3.4, P) + line(seam, 3.4, P) + shine('M-19 91V97', 3, .7), g.s) +
      solid(pocket, '#FFF6E3', flat('M' + (pw - 9) + ' ' + (py - 3) + 'H70V200H' + (pw - 11) + 'Z', '#EBDCC4') + line('M' + (-pw - 3) + ' ' + (py + 4) + 'Q0 ' + (py + 7) + ' ' + (pw + 3) + ' ' + (py + 4), 4.4, C) + stitch('M' + (-pw + 4) + ' ' + (py + 11) + 'V' + (pb - 5) + 'Q0 ' + (pb - 1) + ' ' + (pw - 4) + ' ' + (pb - 5) + 'V' + (py + 10), '#CDB48F', 1.5), g.s * .85);
  }
  function hang(art, top, k) { return function () { return at(0, 0, 0, at(0, -top * k, 0, art(HOOK), k)); }; }
  function apron(id, name, art, top, k) { return { id: id, name: name, worn: function () { return art(BODY); }, hung: hang(art, top, k) }; }

  // ---- THE HATS, in the space of the head: the hair ends at y -30, the top of the head is at y -95. s = outline
  function brim(top) { return 'M-86 -40Q0 -74 86 -40L84 ' + top + 'Q0 ' + (top - 32) + ' -84 ' + top + 'Z'; }
  function toque(s) {
    var puff = 'M-82 -74C-108 -82 -108 -124 -74 -126C-68 -148 -32 -157 -10 -142C10 -157 56 -153 66 -128C104 -130 110 -86 82 -74Q0 -104 -82 -74Z', b = brim(-76);
    return solid(puff, '#FFFEFC', flat('M58 -160C90 -124 72 -90 60 -60H120V-150Z', '#E6E0F2') + line('M-50 -88Q-56 -102 -52 -116M-18 -94Q-20 -110 -16 -124M18 -94Q22 -110 18 -124M50 -88Q58 -102 52 -116', 3.4, '#CFC6E2') + shine('M-88 -98Q-89 -110 -78 -114', 5, 1), s) + solid(b, '#FFFEFC', flat('M54 -100L58 -30H100V-100Z', '#E6E0F2') + line('M-90 -51Q0 -85 90 -51', 5.5, '#F59A90'), s);
  }
  function beret(s) {
    var d = 'M-84 -46C-118 -66 -104 -104 -56 -114C-4 -126 72 -124 98 -92C112 -74 104 -52 82 -46Q0 -82 -84 -46Z';
    return line('M6 -116Q8 -126 16 -130', s + 7) + line('M6 -116Q8 -126 16 -130', 5, '#D9636A') + solid(d, '#EE7F7F', flat('M60 -128C92 -96 76 -72 50 -60L90 -36L122 -60V-128Z', '#D9636A', .75) + line('M-72 -60Q0 -92 72 -60', 3, '#D9636A') + shine('M-82 -80Q-78 -94 -58 -100', 6, .5), s) + solid('M-86 -38Q0 -72 86 -38L84 -51Q0 -85 -84 -51Z', '#D9636A', line('M-60 -56Q-34 -65 -10 -67', 3, '#F2A09C'), s * .9);
  }
  function bandana(s) {
    var d = 'M-88 -34C-98 -76 -62 -106 0 -106C62 -106 98 -76 88 -34Q0 -72 -88 -34Z', F = '#8FD3B4', D = '#6CBD9B';
    function tail(t, l) { return at(86, -42, t, solid('M-4 -2C6 -10 18 -10 ' + l + ' -13L' + (l - 6) + ' -1L' + (l + 2) + ' 10C20 11 6 8 -4 4Z', F, flat('M0 0L' + l + ' -1V14H0Z', D, .7) + dot(18, -4, 2.6, WHITE, 0), s * .85)); }
    return tail(-26, 34) + tail(38, 32) + solid(d, F, flat('M52 -110C82 -84 76 -60 66 -38H110V-110Z', D, .7) + many([[-70, -62], [-48, -80], [-22, -93], [8, -96], [38, -89], [62, -74], [-52, -56], [-26, -70], [2, -75], [30, -69], [56, -52], [78, -52], [-76, -42]], function (p) { return dot(p[0], p[1], 4.6, WHITE, 0); }), s) + solid('M-89 -32Q0 -70 89 -32L87 -45Q0 -83 -87 -45Z', F, flat('M50 -80V-30H100V-80Z', D, .7) + line('M-88 -34Q0 -72 88 -34', 4, D), s * .9) + dot(85, -40, 8.5, F, s * .85);
  }
  function striped(s) { // baker's cap with a short peak
    var d = 'M-86 -46C-108 -84 -66 -120 0 -120C66 -120 108 -84 86 -46Q0 -80 -86 -46Z', g = '', i;
    for (i = -3; i <= 3; i++) g += flat('M' + (i * 26 - 6.500) + ' -40Q' + (i * 30 - 6) + ' -84 ' + (i * 9 - 2.5) + ' -124H' + (i * 9 + 2.5) + 'Q' + (i * 30 + 6) + ' -84 ' + (i * 26 + 6.500) + ' -40Z', '#8FB1EE');
    return solid(d, '#FFFDF6', g + flat('M58 -124C88 -96 80 -70 70 -40H120V-124Z', '#6F7FC0', .25), s) + dot(0, -120, 6.5, '#8FB1EE', s * .85) + solid('M-87 -38Q0 -72 87 -38L85 -51Q0 -85 -85 -51Z', '#6F95DB', line('M-62 -55Q-36 -65 -10 -67', 3, '#A9C4F5'), s * .9) + solid('M-60 -47Q0 -69 60 -47C58 -30 30 -36 0 -36C-30 -36 -58 -30 -60 -47Z', '#8FB1EE', flat('M-62 -34Q0 -50 62 -34V-26H-62Z', '#6F95DB') + shine('M-42 -48Q-26 -53 -12 -54', 3.4, .6), s * .9);
  }
  function hat(id, name, art, top, k) { return { id: id, name: name, worn: function () { return art(4); }, hung: function () { return band('M-6 17V7Q-6 0 0 0Q6 0 6 7V17', 2.6, WHITE, 1.6) + at(0, 14 - top * k, 0, art(2 / k), k); } }; }

  // ---- THE OVEN MITTS. They sit on the hands, so the whole apron stays free. 0,0 is the wrist, the fingers go up, the thumb is on the right
  function mitt(F, D, C, art) { return function (s) {
    s = s || 3.8; return solid('M-15 2C-18 -14 -18 -36 -1 -37C11 -37 14 -28 14 -20C19 -27 29 -24 27 -16C25 -8 17 -2 14 3Z', F, art + flat('M6 -40C10 -26 6 -8 2 6H32V-40Z', D, .55) + line('M13.500 -20Q13 -14 14 -9', 2.400, D) + shine('M-10 -14Q-10 -24 -5 -29', 3.2, .6), s) + solid('M-17 -1Q0 3 16 -1L16.500 9Q0 13 -17 9Z', C, flat('M6 -4H20V14H4Z', INK, .09), s * .9);
  }; }
  function pairHung(art) { return line('M-15 12Q-15 0 0 0Q15 0 15 12', 2.8) + at(-15, 18, 186, '<g transform="scale(-1 1)">' + art(2.2) + '</g>', 1.05) + at(15, 18, 174, art(2.2), 1.05); }
  function mitts(id, name, art) { return { id: id, name: name, art: art, hung: function () { return pairHung(art); } }; }
  // puts the mitts on a finished drawing: over both hands, in the direction of the arm
  function wearMitts(svg, art) {
    return ['left', 'right'].reduce(function (all, side) {
      var a = all.indexOf('class="kid-arm-' + side + '"'), part, hand, d, m, q, b; if (a < 0) return all;
      part = all.slice(a); b = side === 'left' ? part.indexOf('class="kid-arm-right"') : -1; var seen = b > 0 ? part.slice(0, b) : part;
      hand = /<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="14"[^>]*\/>/.exec(seen); if (!hand) return all;
      q = /Q(-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+)"/g; while ((m = q.exec(seen.slice(0, hand.index)))) if (Math.hypot(m[3] - hand[1], m[4] - hand[2]) < 16) d = m;
      var x = +hand[1], y = +hand[2], t = d ? Math.atan2(d[4] - d[2], d[3] - d[1]) : Math.PI / 2, k = Math.sin(t) > .3 ? (side === 'left' ? -1 : 1) : (side === 'left' ? 1 : -1);
      var on = '<g transform="translate(' + (x - Math.cos(t) * 13).toFixed(1) + ' ' + (y - Math.sin(t) * 13).toFixed(1) + ') rotate(' + (t * 57.296 + 90).toFixed(1) + ') scale(' + (-k * .92) + ' .92)">' + art(4) + '</g>';
      return all.slice(0, a + hand.index) + on + all.slice(a + hand.index + hand[0].length);
    }, svg);
  }
  function rows(c, w) { return many([-30, -20, -10], function (y) { return line('M-24 ' + y + 'H34', w, c); }); }

  root.ChefWear = {
    aprons: [apron('denim', 'Blue denim', denim, 57, 1.42), apron('coral', 'Coral stripes', coral, 57, 1.3), apron('picnic', 'Picnic check', picnic, 53, 1.36), apron('patches', 'Patchwork', patches, 56, 1.42), apron('bistro', 'Bistro stripes', bistro, 74, 1.42), apron('blocks', 'Color blocks', blocks, 57, 1.42)],
    hats: [hat('tall', "Tall chef's hat", toque, -150, .49), hat('beret', 'Red beret', beret, -121, .5), hat('bandana', 'Dotted bandana', bandana, -106, .54), hat('cap', 'Striped cap', striped, -124, .54)],
    wearMitts: wearMitts,
    mitts: [mitts('plain', 'Green mitts', mitt('#8ED19B', '#63B277', '#FFF6E3', '')),
      mitts('dots', 'Dotted mitts', mitt('#8E9FE0', '#6C80CB', '#FFFDFB', many([[-9, -8], [0, -14], [-9, -21], [1, -28], [9, -7], [10, -19], [21, -17]], function (p) { return dot(p[0], p[1], 2.8, WHITE, 0); }))),
      mitts('stripes', 'Striped mitts', mitt('#FFF3C9', '#E6CF93', '#F59A90', rows('#F59A90', 4.6))),
      mitts('heart', 'Heart mitts', mitt('#EE7F7F', '#D05F66', '#FFFDFB', flat('M-2 -9C-14 -17 -9 -26 -2 -20C5 -26 10 -17 -2 -9Z', '#FFFDFB')))]
  };
})(typeof window !== 'undefined' ? window : this);

// Career Quest, CHEF: everything for the shakes. The blender, the jug, the milk, the cups, straws, lids, spoons and the cutting.
// Needs ChefKitchen.tools and ChefShake (food, piece, top). Every function gives a string of SVG and keeps nothing in mind.
(function (root) {
  var T = root.ChefKitchen.tools, line = T.line, flat = T.flat, dot = T.dot, oval = T.oval, box = T.box, at = T.at, many = T.many, range = T.range, solid = T.solid, shine = T.shine, shape = T.shape;
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', GLASS = '#E9F6FD', STEEL = '#E4EAF3', STEEL2 = '#BFCADB', PI = Math.PI, clips = 0, BUTT = ' style="stroke-linecap:butt"';
  var MILK = { milk: '#FFFEFA', oatmilk: '#FBF1DC', coconutmilk: '#FAFDFF' };

  // ---- small helpers
  function n1(v) { return Math.round(v * 10) / 10; }
  function lim(v, a, b) { return Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, v)); }
  function mixn(a, b, k) { return a + (b - a) * k; }
  function ease(k) { k = lim(k); return k * k * (3 - 2 * k); }
  function rgb(c) { if (c[0] !== '#') return (c.match(/[\d.]+/g) || [240, 230, 240]).slice(0, 3).map(Number); if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, k) { a = rgb(a); b = rgb(b); return 'rgb(' + a.map(function (v, i) { return Math.round(mixn(v, b[i], k)); }).join(',') + ')'; }
  function dark(c, k) { var v = rgb(c); if (v[0] >= v[1] && v[1] > v[0] * .72 && v[2] < v[1] * .8) return mix(c, '#C9782F', k || .2); return mix(c, Math.min.apply(null, rgb(c)) > 214 ? '#7C90C6' : '#8A4F86', k || .2); }
  function pale(c, k) { return mix(c, WHITE, k || .4); }
  function clip(d, art) { var id = 'cw-c' + (++clips); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + art + '</g>'; }
  function wrap(art, o) { return '<g opacity="' + n1(o * 10) / 10 + '">' + art + '</g>'; }
  function poly(p, open) { return 'M' + p.map(function (q) { return n1(q[0]) + ' ' + n1(q[1]); }).join('L') + (open ? '' : 'Z'); }
  function curve(P) { // a smooth line through [place, value] that never overshoots
    var n = P.length, d = [], m = [], i; for (i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
    m[0] = d[0]; m[n - 1] = d[n - 2]; for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    return function (x) { if (x <= P[0][0]) return P[0][1]; if (x >= P[n - 1][0]) return P[n - 1][1]; var k = 0; while (x > P[k + 1][0]) k++; var h = P[k + 1][0] - P[k][0], t = (x - P[k][0]) / h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * P[k][1] + (t3 - 2 * t2 + t) * h * m[k] + (-2 * t3 + 3 * t2) * P[k + 1][1] + (t3 - t2) * h * m[k + 1]; };
  }
  function area(p) { var s = 0; p.forEach(function (a, i) { var b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; }); return Math.abs(s / 2); }
  function under(p, y) { // the part of a shape that lies below a level line
    var r = []; p.forEach(function (a, i) { var b = p[(i + 1) % p.length], A = a[1] >= y, B = b[1] >= y; if (A) r.push(a); if (A !== B) { var k = (y - a[1]) / (b[1] - a[1]); r.push([a[0] + (b[0] - a[0]) * k, y]); } }); return r;
  }
  function turned(p, a) { a *= PI / 180; var c = Math.cos(a), s = Math.sin(a); return p.map(function (q) { return [q[0] * c - q[1] * s, q[0] * s + q[1] * c]; }); }
  function surface(p, part) { // how high the liquid stands. It never stands above the lip, which is 0,0
    var lo = 0, hi = Math.max.apply(null, p.map(function (q) { return q[1]; })), want = area(p) * part, i, m; if (area(under(p, 0)) <= want) return 0;
    for (i = 0; i < 18; i++) { m = (lo + hi) / 2; if (area(under(p, m)) > want) lo = m; else hi = m; } return hi;
  }

  // ---- a living stream. t is the time in seconds, o.head and o.tail (0 to 1): how far the front and the end of it have fallen
  function streamAt(x1, y1, x2, y2, u) { return [x1 + (x2 - x1) * (1 - Math.pow(1 - u, 3.2)), y1 + (y2 - y1) * (.12 * u + .88 * Math.pow(u, 1.5))]; }
  function stream(x1, y1, x2, y2, width, color, t, o) {
    o = o || {}; t = t || 0; var w = width, a = lim(o.tail || 0), b = o.head === undefined ? 1 : lim(o.head), H = Math.max(1, y2 - y1), ink = o.ink || 4.4; if (w < .6 || b - a < .02) return '';
    var N = Math.max(8, Math.min(34, Math.round(H / 11))), L = [], R = [], S = [], M = [], i;
    for (i = 0; i <= N; i++) {
      var u = a + (b - a) * i / N, p = streamAt(x1, y1, x2, y2, u), lift = w * .42 * Math.pow(1 - u, 14), q = streamAt(x1, y1, x2, y2, Math.min(1, u + .01)), r = streamAt(x1, y1, x2, y2, Math.max(0, u - .01)), dx = q[0] - r[0], dy = q[1] - r[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, far = u * H;
      p[1] -= lift; var half = w / 2 * (1.12 - .3 * Math.min(1, u * 1.6)) * (.42 + .58 * Math.min(1, u * 14)), live = Math.min(1, u * 5) * Math.min(1, w / 12), e1 = Math.sin(far * .055 - t * 15) * .9 * live + Math.sin(far * .11 - t * 21) * .7 * live, e2 = Math.sin(far * .06 - t * 15 + 2) * .9 * live + Math.sin(far * .1 - t * 19) * .6 * live;
      if (b < 1 && i > N - 3) half *= [1.12, 1, .55][i - N + 2]; if (a > 0 && i < 3) half *= [.25, .6, .9][i];
      L.push([p[0] + nx * (half + e1), p[1] + ny * (half + e1)]); R.push([p[0] - nx * (half + e2), p[1] - ny * (half + e2)]); M.push([p[0] - nx * half * .5, p[1] - ny * half * .5]); S.push([p[0] + nx * half * .42, p[1] + ny * half * .42]);
    }
    var body = poly(L.concat(R.slice().reverse())), end = streamAt(x1, y1, x2, y2, b), art = '';
    if (b >= 1 && o.splash !== false) { // rings and a low crown where it lands
      var k = lim(w / 20, .8, 1.6); art += many([0, .5], function (d) { var g = (t * 1.5 + d) % 1; return '<ellipse cx="' + n1(end[0]) + '" cy="' + n1(end[1]) + '" rx="' + n1((12 + 26 * g) * k) + '" ry="' + n1((3.6 + 6 * g) * k) + '" fill="none" stroke="' + pale(color, .7) + '" stroke-width="3.4" opacity="' + n1((1 - g) * 10) / 10 + '"/>'; });
    }
    art += '<path d="' + body + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="' + ink * 2 + '" stroke-linejoin="round" stroke-linecap="round"/><path d="' + body + '" fill="' + color + '" stroke="' + color + '" stroke-width=".8" stroke-linejoin="round"/>' + (w > 5 ? line(poly(M, 1), w * .2, dark(color, .16), ' opacity=".7"') + line(poly(S, 1), w * .17, WHITE, ' opacity=".85" stroke-dasharray="' + n1(H * .3) + ' ' + n1(w * .7 + 8) + ' ' + n1(H * .1 + 6) + ' ' + n1(w * .7 + 10) + '" stroke-dashoffset="' + n1(-t * 260) + '"') : '');
    if (b >= 1 && o.splash !== false) {
      var crown = 'M' + n1(end[0] - 17 * k) + ' ' + n1(end[1] + 1) + 'Q' + n1(end[0] - 15 * k) + ' ' + n1(end[1] - (6 + 2 * Math.sin(t * 13)) * k) + ' ' + n1(end[0] - 8 * k) + ' ' + n1(end[1] - 4 * k) + 'Q' + n1(end[0]) + ' ' + n1(end[1] - (9 + 2 * Math.cos(t * 15)) * k) + ' ' + n1(end[0] + 8 * k) + ' ' + n1(end[1] - 4 * k) + 'Q' + n1(end[0] + 15 * k) + ' ' + n1(end[1] - (6 + 2 * Math.cos(t * 11)) * k) + ' ' + n1(end[0] + 17 * k) + ' ' + n1(end[1] + 1) + 'Q' + n1(end[0]) + ' ' + n1(end[1] + 9 * k) + ' ' + n1(end[0] - 17 * k) + ' ' + n1(end[1] + 1) + 'Z'; art += flat(crown, pale(color, .45)) + line(crown, 3, dark(color, .38));
      art += many([[-1, 0, 21, 25], [1, .3, 25, 31], [-1, .62, 27, 19], [1, .8, 16, 22]], function (d) { var g = (t * 1.7 + d[1]) % 1, h = 4 * g * (1 - g); return dot(n1(end[0] + d[0] * (8 + d[2] * g) * k), n1(end[1] - (3 + d[3] * h) * k), n1((5.6 - 2 * g) * k), pale(color, .2), 2.6).replace(INK, dark(color, .5)); });
    }
    return art;
  }

  // ---- the blender. 0,0 is the middle of the bottom
  var SKINS = [['#93DCCB', '#67BBAA', '#F6789A'], ['#A9C1F6', '#7F9BE0', '#FFD15C'], ['#F7A8C4', '#DE7FA3', '#7CC9E8'], ['#C5B2EF', '#9F89D6', '#8ED19B']];
  function skin(o) { return SKINS[(o && o.skin || 0) % SKINS.length]; }
  function isMilk(k) { return !!MILK[k]; }
  function heights(o) { // how high everything stands in the jug, counted from the glass floor at -112
    var list = o.list || [], base = o.base === true ? list.length : o.base || 0, m = lim(o.mix || 0), pour = o.pour === undefined ? 1 : lim(o.pour), tall = function (n) { return n ? Math.min(176, 44 + n * 28) : 0; };
    var fresh = list.slice(base), milks = fresh.filter(isMilk), count = milks.length - (milks.length && isMilk(list[list.length - 1]) ? 1 - pour : 0), solids = fresh.filter(function (k) { return !isMilk(k); }), h = mixn(tall(base), tall(m ? list.length : base), ease(m * 1.15));
    return { list: list, base: base, mix: m, solids: solids, milk: milks, h: h, level: mixn(Math.min(200, h + count * 40), h, ease(m * 1.6)) };
  }
  function seatOf(o, n, i) { // where piece i (-1, 0, 1) of row n lies
    var H = heights(o), rows = Math.max(1, Math.max(n + 1, H.solids.length)), gap = rows > 1 ? Math.min(35, (172 - H.h) / (rows - 1)) : 0; return [i * 39 + (n % 2 ? 8 : -6), -132 - H.h - n * Math.max(12, gap) - (i ? 0 : 6)];
  }
  function blender(o) {
    o = o || {}; var S = skin(o), H = heights(o), c = o.color || '#F9B9D2', p = (o.spin || 0) % 1, on = !!o.on, a2 = p * 2 * PI, now = H.mix && o.was ? mix(o.was, c, ease(H.mix * 1.4)) : c, inside = '', FL = -112;
    var plug = o.plug || [168, -120], lid = lim(o.lid || 0), buzz = on ? [n1(Math.sin(a2 * 3) * 1.1), n1(Math.cos(a2 * 2) * .8)] : [0, 0];
    function pool(y, col, op) { // a body of liquid with its surface
      var wave = on ? 'M-96 ' + n1(y - 13 + 3 * Math.sin(a2)) + 'C-52 ' + n1(y - 8) + ' -34 ' + n1(y + 17) + ' ' + n1(6 * Math.sin(a2)) + ' ' + n1(y + 18) + 'S56 ' + n1(y - 8) + ' 96 ' + n1(y - 13 - 3 * Math.sin(a2)) : 'M-96 ' + n1(y - 2) + 'Q0 ' + n1(y + 15) + ' 96 ' + n1(y - 2);
      return '<g' + (op ? ' opacity="' + op + '"' : '') + '>' + (on ? flat('M-96 ' + n1(y - 14) + 'Q0 ' + n1(y - 30) + ' 96 ' + n1(y - 14) + 'V' + n1(y + 24) + 'H-96Z', dark(col, .13)) + line('M-70 ' + n1(y - 9) + 'Q0 ' + n1(y - 22) + ' 70 ' + n1(y - 9), 3, pale(col, .5)) : '<ellipse cx="0" cy="' + n1(y) + '" rx="84" ry="9" fill="' + pale(col, .5) + '"/>') +
        flat(wave + 'V-90H-96Z', col) + line(wave, 4, dark(col, .26)) + '</g>';
    }
    var front = function (y, col) { return flat('M26 ' + n1(y - 4) + 'H96V-90H8Q28 -180 26 ' + n1(y - 4) + 'Z', dark(col, .12), .8); };
    inside += solid('M-24 -108Q-24 -120 -10 -120H10Q24 -120 24 -108Z', STEEL, '', 4) + (on ? '<ellipse cx="0" cy="-126" rx="48" ry="8" fill="' + STEEL2 + '" opacity=".7"/>' : solid('M-4 -122Q-30 -122 -44 -140Q-24 -138 -2 -130Z', STEEL, '', 3.6) + solid('M4 -122Q30 -122 44 -140Q24 -138 2 -130Z', STEEL2, '', 3.6)) + dot(0, -125, 6, STEEL2, 3.6);
    if (H.h) {
      inside += pool(FL - H.h, now) + front(FL - H.h, now);
      if (on) inside += many([.16, .38, .6, .82], function (k, i) { var y = FL - H.h * (1 - k) + 14, P = 150, off = -(p + i * .27) * P; return line('M-92 ' + n1(y - 8) + 'Q0 ' + n1(y + 20) + ' 92 ' + n1(y - 16), 8 - i, i % 2 ? dark(now, .15) : pale(now, .5), ' stroke-dasharray="' + (92 - i * 6) + ' ' + (58 + i * 6) + '" stroke-dashoffset="' + n1(off) + '"'); }) + many(range(7), function (i) { var g = (p + i * .143) % 1, y = FL - 16 - (H.h - 24) * ((i * .37) % 1); return dot(n1(-64 + 128 * g), n1(y + 8 * Math.sin(g * PI)), 3 + i % 3 * 1.3, pale(now, .65), 0); });
      else inside += many([[-40, .2, 6], [6, .34, 4.4], [34, .16, 5.4], [-14, .1, 3.6], [-30, .62, 4], [22, .7, 3.4], [46, .5, 4]], function (q) { return dot(q[0], n1(FL - H.h * q[1] - 4), q[2], pale(now, .55), 0); });
    }
    if (H.level > H.h + 1 && H.h) inside += clip('M-100 -400H100V' + n1(FL - H.h - (on ? 6 : 1)) + 'Q0 ' + n1(FL - H.h + 15) + ' -100 ' + n1(FL - H.h - 1) + 'Z', pool(FL - H.level, MILK[H.milk[0]] || MILK.milk));
    inside += many(H.solids, function (k, n) { return many([-1, 0, 1], function (i) {
      if (!root.ChefShake.piece[k]) return ''; var s = seatOf(o, n, i), r = (n * 50 + i * 40) % 60, z = 1;
      if (on) { var g = a2 + (n * 3 + i) * 2.4, m = H.mix; s = [mixn(s[0], Math.cos(g) * 52, ease(m * 5 + .3)), mixn(s[1], FL - 24 - Math.max(50, H.level - 24) * ((n * 3 + i + 1) * .29 % 1) + Math.sin(g) * 12, ease(m * 4)) + 3 * Math.sin(g * 2)]; r += p * 360 * (i || 1); z = 1 - .9 * ease(m * 1.35); }
      return z < .16 ? '' : at(n1(s[0]), n1(s[1]), n1(r), root.ChefShake.piece[k](), n1(z * 100) / 100);
    }); });
    if (H.level > H.h + 1) inside += wrap(clip('M-100 -400H100V' + (H.h ? n1(FL - H.h) : -90) + 'H-100Z', pool(FL - H.level, MILK[H.milk[0]] || MILK.milk)), .55);
    var JUG = 'M-104 -330H84L64 -112Q63 -104 55 -104H-55Q-63 -104 -64 -112L-81 -298Q-83 -320 -104 -330Z';
    var handle = line('M82 -300H112Q128 -300 124 -284L110 -190Q107 -174 91 -174H70', 24, INK, BUTT) + line('M82 -300H112Q128 -300 124 -284L110 -190Q107 -174 91 -174H70', 14.6, S[0], BUTT) + line('M94 -304H112Q124 -303 121 -288L118 -266', 4, WHITE, ' opacity=".8"');
    var cord = o.cord === false ? '' : '<g>' + line('M70 -16C118 -4 122 14 142 0S' + n1(plug[0] - 6) + ' ' + n1(plug[1] + 74) + ' ' + plug[0] + ' ' + (plug[1] + 26), 10.5) + line('M70 -16C118 -4 122 14 142 0S' + n1(plug[0] - 6) + ' ' + n1(plug[1] + 74) + ' ' + plug[0] + ' ' + (plug[1] + 26), 3.4, '#8E7FA8') + at(plug[0], plug[1], 0, box(-23, -28, 46, 56, 11, PAPER) + flat('M10 -26H12Q21 -26 21 -17V17Q21 26 12 26H4Z', '#E3DDF0') + dot(0, -14, 3.4, INK, 0) + solid('M-12 0Q-12 -5 -7 -5H7Q12 -5 12 0V12Q12 24 0 24T-12 12Z', S[1], shine('M-5 3V11', 3.4, .8), 4) + box(-4.5, 22, 9, 13, 4, S[1], 3.6)) + '</g>';
    return (o.shadow === false ? '' : '<ellipse cx="0" cy="3" rx="108" ry="10" fill="' + INK + '" opacity=".15"/>') + cord + box(-76, -9, 34, 14, 5, '#7A6C92', 4) + box(42, -9, 34, 14, 5, '#7A6C92', 4) +
      '<g transform="translate(' + buzz[0] + ' ' + buzz[1] + ')">' + handle + flat(JUG, GLASS, .78) +
      clip(JUG, '<g class="cr-injug">' + inside + '</g>' + flat('M-100 -340H100V-324Q0 -310 -100 -324Z', WHITE, .55)) + line('M-66 -306L-52 -146', 8, WHITE, ' opacity=".85" stroke-dasharray="74 18 200"') + line('M71 -300L62 -196', 4, WHITE, ' opacity=".6"') +
      many(range(6), function (i) { var y = -290 + i * 30; return line('M' + n1(75 - (y + 330) * .0917) + ' ' + y + 'h' + (i % 2 ? -11 : -19), 3.6, '#7F97BC'); }) + shape(JUG, 'none', 5) +
      '<g class="cr-top" transform="translate(' + n1(118 * ease(lid)) + ' ' + n1(-34 * Math.sin(lim(lid) * PI / 2)) + ') rotate(' + n1(24 * ease(lid)) + ' 0 -340)">' + solid('M-26 -370Q-26 -380 -16 -380H16Q26 -380 26 -370L30 -352H-30Z', GLASS, flat('M8 -384H34V-348H4Z', '#BFDDEE') + shine('M-15 -371V-361', 4.4, 1), 4.4) + solid('M-80 -354H80Q92 -354 92 -343V-336Q92 -326 82 -326H-82Q-92 -326 -92 -336V-343Q-92 -354 -80 -354Z', S[0], flat('M34 -358H98V-322H22Q36 -338 34 -358Z', S[1]) + shine('M-78 -344H-40', 4.6, .8), 5) + '</g>' +
      solid('M-68 -112H68Q74 -112 74 -106V-98Q74 -92 68 -92H-68Q-74 -92 -74 -98V-106Q-74 -112 -68 -112Z', STEEL, flat('M20 -116H80V-88H12Z', STEEL2) + many(range(13), function (i) { return line('M' + (-60 + i * 10) + ' -106V-98', 2.6, i > 7 ? '#97A6BF' : '#B4C1D6'); }) + shine('M-64 -107H-20', 3, .9), 4.6) + '</g>' +
      solid('M-70 -92H70Q76 -92 78 -86L94 -14Q96 -3 84 -3H-84Q-96 -3 -94 -14L-78 -86Q-76 -92 -70 -92Z', S[0], flat('M52 -96H100V2H34Q62 -40 52 -96Z', S[1]) + flat('M-100 -13H100V2H-100Z', INK, .1) + shine('M-70 -78L-78 -38', 6, .75), 5) +
      solid('M-56 -82H58Q66 -82 67 -75L72 -29Q73 -20 64 -20H-62Q-71 -20 -70 -29L-65 -75Q-64 -82 -56 -82Z', PAPER, flat('M34 -84H80V-16H26Q40 -50 34 -84Z', '#E9E4F4'), 4) +
      many(range(7), function (i) { var g = (-130 + i * 260 / 6) * PI / 180; return line('M' + n1(-33 + 25 * Math.sin(g)) + ' ' + n1(-50 - 25 * Math.cos(g)) + 'l' + n1(2.4 * Math.sin(g)) + ' ' + n1(-2.4 * Math.cos(g)), 3.4, i === 6 ? S[2] : '#A79CBD'); }) + dot(-33, -50, 18, S[2], 4.4) + at(-33, -50, on ? 100 : -40, line('M0 -4V-12', 5.4, WHITE)) +
      many([['#8ED19B', 7.5], ['#FFD15C', 31.5], ['#F6789A', 55.5]], function (b, i) { var lit = on && !i; return (lit ? '<circle cx="7" cy="-50" r="19" fill="#B9F58E" opacity="' + n1((.55 + .15 * Math.sin(a2 * 2)) * 10) / 10 + '"/>' : '') + dot(b[1], lit ? -49 : -47.5, 8.2, dark(b[0], .3), 3.8) + dot(b[1], lit ? -48.5 : -51.5, 8.2, lit ? '#B4F77C' : b[0], 3.8) + (lit ? dot(b[1], -48.5, 3.6, WHITE, 0) : shine('M' + (b[1] - 4.5) + ' -53q1 -3.500 4 -4', 2.8, .9)); }) +
      line('M-2 -31H64', 3, '#CFC6DF');
  }

  // ---- the jug alone. 0,0 is the lip. a: how far it is tipped, level: how full (0 to 1, by volume)
  var JUGP = [[0, -2], [-20, 14], [-24, 34], [-40, 226], [-168, 226], [-188, -2]];
  function jugArt(a, level, c, S) {
    var P = turned(JUGP, a), y = surface(P, lim(level)), liq = level > .002 ? under(P, y) : [], D = 'M0 -2H-188L-168 216Q-167 226 -158 226H-50Q-41 226 -40 216L-24 34Q-21 8 0 -2Z';
    var H = 'M-185 28H-216Q-232 28 -228 44L-214 138Q-211 154 -195 154H-174', inside = '';
    if (liq.length) inside = at(0, 0, -a, flat(poly(liq), c) + clip(poly(liq), '<rect x="-400" y="' + n1(y) + '" width="800" height="8" fill="' + pale(c, .5) + '"/>' + many([[-60, 34, 5], [-96, 52, 4], [-34, 60, 4], [-120, 26, 4], [-80, 90, 5]], function (q) { return dot(q[0], n1(y + q[1]), q[2], pale(c, .5), 0); })) + line('M-400 ' + n1(y + 8) + 'H400', 3, dark(c, .14)));
    return line(H, 24, INK, BUTT) + line(H, 14.6, S[0], BUTT) + line('M-196 24H-216Q-228 26 -224 44L-220 68', 4, WHITE, ' opacity=".8"') + flat(D, GLASS, .78) + clip(D, inside + flat('M-68 -10H10V240H-76Q-50 90 -68 -10Z', INK, .06)) + line('M-168 26L-152 186', 8, WHITE, ' opacity=".85" stroke-dasharray="74 18 200"') + many(range(6), function (i) { var yy = 44 + i * 29; return line('M' + n1(-29 - (yy - 40) * .085) + ' ' + yy + 'h' + (i % 2 ? -11 : -19), 3.6, '#7F97BC'); }) + shape(D, 'none', 5) + line('M-178 8H-18', 3.4, WHITE, ' opacity=".8"') +
      solid('M-172 218H-36Q-29 218 -29 225V233Q-29 240 -36 240H-172Q-179 240 -179 233V225Q-179 218 -172 218Z', STEEL, flat('M-80 214H-20V244H-88Z', STEEL2) + many(range(13), function (i) { return line('M' + (-164 + i * 10) + ' 225V233', 2.6, '#A9B7CE'); }), 4.6);
  }
  function pourJug(a, level, c, o) { return at(0, 0, n1(a), jugArt(a, level, c, skin(o))); }

  // ---- milk. 0,0 is the lip, on the right side of the mouth. tilt 0 stands, 100 to 125 pours to the right
  var BOTW = curve([[0, 17], [40, 17.5], [62, 26], [82, 38], [160, 38], [170, 32]]), BOTTLE = (function () { var l = [], r = [], y; for (y = 0; y <= 170; y += 5) { l.push([-17 - BOTW(y), y]); r.unshift([-17 + BOTW(y), y]); } return l.concat(r); })();
  function bottle(kind, tilt, level) {
    tilt = tilt || 0; level = level === undefined ? 1 : lim(level); var c = MILK[kind] || MILK.milk;
    if (kind === 'oatmilk' || kind === 'coconutmilk') return at(0, 0, n1(tilt), carton(kind));
    var P = turned(BOTTLE, tilt), y = surface(P, level * .86), liq = under(P, y), D = poly(BOTTLE);
    return at(0, 0, n1(tilt), flat(D, '#CFE5F6', .85) + clip(D, (level > .01 ? at(0, 0, -n1(tilt), flat(poly(liq), c) + '<rect x="-300" y="' + n1(y) + '" width="600" height="6" fill="#DCE6F5"/>') : '') + flat('M4 -6H40V180H-10Q14 90 -2 60Z', '#7F97C8', .22)) + shape(D, 'none', 4.6) +
      solid('M-56 98Q-17 106 22 98V148Q-17 156 -56 148Z', '#8FB1EE', flat('M0 90H30V160H-8Q6 120 0 90Z', '#7196DC') + at(-17, 126, 0, solid('M-13 -10C-22 -16 -27 -10 -27 -6C-22 -1 -17 -2 -13 -4Z', PAPER, '', 3) + solid('M13 -10C22 -16 27 -10 27 -6C22 -1 17 -2 13 -4Z', PAPER, '', 3) + solid('M-14 -9Q-13 -18 0 -18T14 -9L13 5Q15 17 0 17T-13 5Z', PAPER, flat('M3 -20H18V2Q4 2 3 -20Z', '#7A6890') + oval(0, 12, 15, 8.6, '#F9B9D2', 0), 3) + dot(-6, -3, 2.4, INK, 0) + dot(6.500, -3, 2.4, WHITE, 0) + dot(-4.500, 11, 1.8, '#C96E90', 0) + dot(4.500, 11, 1.8, '#C96E90', 0)), 4.2) +
      line('M-37 12V40M-46 84V92', 5, WHITE, ' opacity=".95"') + box(-38, -6, 42, 13, 6, STEEL, 4.4) + shine('M-31 -1H-16', 3, 1));
  }
  function carton(kind) {
    var oat = kind === 'oatmilk', A = oat ? '#C9E8BC' : '#BDEBF0', B = oat ? '#8FC98E' : '#66C3CF', C = oat ? '#FFFBEF' : '#F1FCFD', ear = function (x, y, r) { return at(x, y, r, solid('M0 0C-9 -6 -9 -17 0 -25C9 -17 9 -6 0 0Z', '#F5CF7C', flat('M0 2V-27C13 -16 9 -4 0 2Z', '#DFAE58'), 3)); };
    var pic = oat ? line('M-52 152V104', 4, '#B98A3E') + ear(-52, 108, 0) + many([116, 130, 144], function (y) { return ear(-54, y, -42) + ear(-50, y, 42); }) :
      line('M-50 150Q-44 130 -50 112', 9) + line('M-50 150Q-44 130 -50 112', 4.6, '#C79468') + many([-1, 1], function (k) { return solid('M-50 112Q' + (-50 + k * 14) + ' 90 ' + (-50 + k * 34) + ' 106Q' + (-50 + k * 20) + ' 106 ' + (-50 + k * 10) + ' 112Q' + (-50 + k * 22) + ' 114 ' + (-50 + k * 25) + ' 126Q' + (-50 + k * 10) + ' 118 -50 114Z', k < 0 ? '#86D3A2' : '#5DB787', '', 3.4); }) + flat('M-100 150Q-74 142 -50 150T0 148V190H-100Z', '#8ADCE4');
    return solid('M-30 -6L0 0L-9 34H-34Z', PAPER, flat('M-16 -10L4 0L-9 38H-20Z', '#DDE6F2'), 4.4) + // the spout, folded out
      solid('M-12 34H-92L-76 -8Q-75 -12 -71 -12H-30Q-28 6 -12 34Z', A, flat('M-52 -16H0V40H-40Q-34 8 -52 -16Z', B, .55) + line('M-92 34L-52 -10L-12 34', 3, B), 4.6) + box(-80, -26, 54, 17, 5, B, 4.4) + shine('M-71 -18H-54', 3.4, .8) +
      solid('M-92 34H-12V166Q-12 172 -18 172H-86Q-92 172 -92 166Z', C, flat('M-96 30H-8V56Q-30 66 -52 56T-96 56Z', A) + pic + flat('M-26 30H-8V176H-34Q-20 100 -26 30Z', INK, .09) + shine('M-83 46V80', 5, .9), 4.8);
  }
  // how far something has to be tipped, so that exactly `level` is still in it
  function tiltFor(what, level) { var p = what === 'jug' ? JUGP : BOTTLE, full = area(p) * (what === 'jug' ? 1 : .86), lo = 0, hi = 150, i, m; level = lim(level); for (i = 0; i < 16; i++) { m = (lo + hi) / 2; if (area(under(turned(p, m), 0)) > full * level) lo = m; else hi = m; } return Math.min(what === 'jug' ? 99 : 122, hi); }
  function jugLevel(o) { var h = lim(heights(o).h + 0, 0, 218), top = 57 + h * .092; return (57 + top) / 2 * h / (area(JUGP) / 2); }

  // ---- cups. 0,0 is the middle of the bottom
  var W = 4.6;
  var CUPS = {
    glass: [
      { rim: [-178, 60], ry: 10, P: [[-178, 60], [-168, 54], [-120, 48], [-80, 39], [-56, 28], [-44, 14]], bottom: -44, floor: -50, foot: 1, tint: GLASS, back: function (w) { return ''; }, front: function (w) { // soda bar glass on a foot
        return many([-.72, -.28, .28, .72], function (k) { var p = [], y; for (y = -150; y <= -58; y += 8) p.push([w(y) * k, y + 5 * (1 - k * k)]); return line(poly(p, 1), 3.4, WHITE, ' opacity=".62"'); }) + ring(w, -164, 5, '#F589AE') + ring(w, -154, 2.6, '#F589AE'); } },
      { rim: [-176, 58], ry: 10, P: [[-176, 58], [-20, 44], [-10, 41], [-5, 33]], bottom: -5, floor: -20, tint: '#E6F8F4', front: function (w) { // tumbler with a printed band
        return printed(w, -112, -58, function () { return many([-37, 0, 37], function (x, i) { return at(x, -80, i * 25 - 20, slice(i % 2 ? '#8ED19B' : '#F9A3B8', i % 2 ? '#D6F2C6' : '#FFDCE4', 15)); }); }, .0) + ring(w, -122, 5, '#5EC3B8') + ring(w, -46, 5, '#5EC3B8') + thick(w, -20); } },
      { rim: [-178, 47], ry: 8.5, P: [[-178, 47], [-156, 47], [-148, 51], [-136, 59], [-26, 59], [-15, 57], [-9, 52], [-6, 44]], bottom: -6, floor: -16, tint: '#E4F0FF', back: function () { var d = 'M59 -126H80Q96 -126 96 -110V-68Q96 -52 80 -52H59'; return line(d, 21, INK, BUTT) + line(d, 12, '#D3E5FB', BUTT) + line('M68 -131H80Q92 -130 92 -114V-96', 3.4, WHITE, ' opacity=".9"'); }, front: function (w) { // jar with a handle
        return ring(w, -170, 4, '#A9C3EA') + ring(w, -161, 4, '#A9C3EA') + '<path d="M0 -50C-20 -66 -32 -76 -30 -90C-27 -104 -8 -104 0 -92C8 -104 27 -104 30 -90C32 -76 20 -66 0 -50Z" fill="#FFFFFF" fill-opacity=".34" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round" opacity=".9"/>'; } },
      { rim: [-180, 57], ry: 10, P: [[-180, 57], [-160, 54], [-108, 36], [-64, 46], [-40, 36], [-28, 14]], bottom: -28, floor: -36, foot: 1, tint: '#F4EAFD', front: function (w) { // round glass with a waist
        return ring(w, -112, 5, '#B69AE4') + ring(w, -103, 2.6, '#B69AE4') + many([[-24, -146, 5], [10, -138, 4], [34, -156, 5], [-10, -160, 3.6], [-26, -70, 4.4], [0, -60, 5], [25, -72, 4.4]], function (p) { return dot(p[0], p[1], p[2], '#FFFFFF', 0).replace('/>', ' opacity=".75"/>'); }); } }
    ],
    paper: [
      { P: [[-150, 58], [-20, 43], [-10, 40], [-6, 33]], tint: GLASS, front: function (w) { return sleeve(w, -112, -44, PAPER, function () { return many(range(5), function (i) { var x = -52 + i * 26; return flat('M' + (x - 7) + ' -130L' + (x + 7) + ' -130L' + (x * .82 + 5) + ' -20H' + (x * .82 - 5) + 'Z', '#F589AE'); }) + dot(0, -72, 19, PAPER, 3.6) + heart(0, -71, .8, '#F0587F'); }); } },
      { P: [[-150, 58], [-120, 57], [-40, 51], [-20, 46], [-10, 39], [-6, 31]], tint: '#E6F8F4', front: function (w) { return sleeve(w, -114, -42, '#6CCBC4', function () { return many([[-40, -94, -15], [-4, -68, 30], [36, -90, 10], [-38, -52, 60], [30, -46, -30]], function (p) { return at(p[0], p[1], p[2], slice('#FFD15C', '#FFF3B8', 14)); }); }, 1); } },
      { P: [[-150, 58], [-20, 48], [-10, 45], [-6, 38]], tint: '#F1ECFD', front: function (w) { return sleeve(w, -110, -46, '#B69AE4', function () { return many(range(15), function (i) { return dot(-52 + (i % 5) * 26 + (Math.floor(i / 5) % 2 ? 13 : 0), -92 + Math.floor(i / 5) * 21, 5.4, i % 3 ? '#FFFFFF' : '#FFE07A', 0); }); }, 2); } },
      { P: [[-150, 58], [-20, 43], [-10, 40], [-6, 33]], tint: GLASS, front: function (w) { return sleeve(w, -114, -40, '#94C5F5', function () { return dot(-15, -76, 4.6, INK, 0) + dot(15, -76, 4.6, INK, 0) + dot(-13.500, -78, 1.6, WHITE, 0) + dot(16.500, -78, 1.6, WHITE, 0) + line('M-8 -67Q0 -58 8 -67', 3.8) + oval(-27, -66, 7, 4.6, '#F9A3B8', 0) + oval(27, -66, 7, 4.6, '#F9A3B8', 0) + line('M-60 -108Q-30 -98 0 -98T60 -108', 7, WHITE, ' opacity=".7"'); }); } }
    ].map(function (d) { d.rim = [-150, 58]; d.ry = 10; d.bottom = -6; d.floor = -11; return d; }),
    bowl: [
      { P: [[-94, 98], [-82, 96], [-58, 84], [-38, 58], [-28, 22]], bottom: -28, floor: -34, foot: 1.2, tint: GLASS, front: function (w) { return many([-.8, -.45, 0, .45, .8], function (k) { var p = [], y; for (y = -70; y <= -36; y += 5) p.push([w(y) * k, y + 14 * (1 - k * k)]); return line(poly(p, 1), 3.6, WHITE, ' opacity=".7"'); }); } },
      { P: [[-94, 98], [-70, 92], [-44, 74], [-20, 46], [-12, 38]], hard: '#FDFCFF', side: '#DCE2F4', foot: 0, front: function (w) { return many([[-62, '#8FB1EE', 9], [-46, '#5E86D8', 6]], function (b) { var p = [], x; for (x = -100; x <= 100; x += 4) p.push([x, b[0] + 21 * Math.sqrt(1 - x * x / 11000) + 4.5 * Math.sin(x * .19)]); return line(poly(p, 1), b[2], b[1]); }); } },
      { P: [[-94, 98], [-74, 93], [-48, 80], [-20, 50], [-12, 38]], hard: '#F7A8C4', side: '#E283A6', foot: 0, scallop: '#FFE3EC', front: function () { return many([[-62, -46], [-31, -36], [0, -32], [31, -36], [62, -46], [-46, -24], [-16, -15], [16, -15], [46, -24]], function (p) { return dot(p[0], p[1], 5.4, '#FFFFFF', 0); }); } },
      { P: [[-94, 98], [-72, 95], [-44, 82], [-18, 54], [-8, 34]], hard: '#8FD694', side: '#5FB57A', foot: 0, inner: '#FBB3BC', front: function () { return many([-78, -46, -15, 17, 48, 78], function (x, i) { return line('M' + x + ' -84Q' + (x * .98 + 7) + ' -62 ' + n1(x * .84 - 4) + ' -46T' + n1(x * .46) + ' -4', 8, '#3F9464'); }); } }
    ].map(function (d) { d.rim = [-94, 98]; d.ry = 23; if (d.hard) { d.bottom = d.P[d.P.length - 1][0]; d.floor = -34; } return d; })
  };
  function heart(x, y, s, c) { return at(x, y, 0, flat('M0 13C-10 5 -15 0 -14 -6C-13 -13 -4 -13 0 -7C4 -13 13 -13 14 -6C15 0 10 5 0 13Z', c), s); }
  function slice(rind, flesh, r) { return dot(0, 0, r, rind, 0) + dot(0, 0, r * .8, flesh, 0) + many(range(6), function (i) { return at(0, 0, i * 60, flat('M0 ' + n1(-r * .12) + 'L' + n1(-r * .26) + ' ' + n1(-r * .62) + 'Q0 ' + n1(-r * .78) + ' ' + n1(r * .26) + ' ' + n1(-r * .62) + 'Z', rind)); }); }
  function arc(w, y, bend) { return 'M' + n1(-w(y)) + ' ' + y + 'A' + n1(w(y)) + ' ' + n1(w(y) * (bend || .13)) + ' 0 0 0 ' + n1(w(y)) + ' ' + y; }
  function ring(w, y, size, c) { return line(arc(w, y), size, c, ' stroke-linecap="butt"'); }
  function thick(w, y) { return flat(side(w, y + 2, -4) + 'Z', WHITE, .5) + line(arc(w, y, .1), 3, '#A9CDE0'); }
  function side(w, y0, y1, bend) { // the outline between two heights, open at the top
    var l = [], r = [], y, n = Math.max(3, Math.round((y1 - y0) / 2.5)), i; for (i = 0; i <= n; i++) { y = mixn(y0, y1, i / n); l.push(n1(-w(y)) + ' ' + n1(y)); r.unshift(n1(w(y)) + ' ' + n1(y)); }
    return 'M' + l.join('L') + 'A' + n1(w(y1)) + ' ' + n1(w(y1) * (bend || .13)) + ' 0 0 0 ' + r.join('L');
  }
  function belt(w, y0, y1) { return side(w, y0, y1) + 'A' + n1(w(y0)) + ' ' + n1(w(y0) * .13) + ' 0 0 1 ' + n1(-w(y0)) + ' ' + n1(y0) + 'Z'; }
  function printed(w, y0, y1, art) { return clip(belt(w, y0, y1), flat(belt(w, y0, y1), WHITE, .86) + art() + flat('M22 -200H80V0H10Z', INK, .07)); }
  function sleeve(w, y0, y1, c, art, edge) {
    var big = function (y) { return w(y) + 2.6; }, d = belt(big, y0, y1), trim = '';
    if (edge) { var p = function (y) { return many(range(edge === 1 ? 9 : 7), function (i) { var n = edge === 1 ? 9 : 7, x = (i - (n - 1) / 2) / ((n - 1) / 2) * .94 * big(y); return edge === 1 ? '' : dot(n1(x), n1(y + big(y) * .13 * Math.sqrt(1 - Math.pow(x / big(y), 2)) + 1), 8.6, '#FFF3C4', 0); }); }; trim = edge === 1 ? ring(big, y0 + 5, 7, PAPER) + ring(big, y1 - 5, 7, PAPER) : p(y0); }
    return solid(d, c, art() + trim + flat('M24 -200H90V20H8Q34 -70 24 -200Z', dark(c, .5), .2) + line('M' + n1(-big(y0) + 13) + ' ' + (y0 + 16) + 'L' + n1(-big(y1) + 13) + ' ' + (y1 - 12), 5.4, WHITE, ' opacity=".6"'), W * .95);
  }
  function design(kind, d) { var l = CUPS[kind] || CUPS.glass; return l[(d || 0) % l.length]; }
  function levelOf(D, f) { var full = D.rim[0] + (D.hard || D.ry > 20 ? 13 : 12), low = D.hard ? D.rim[0] + 36 : D.floor - 6; return mixn(low, full, lim(f)); }
  var ORDER = ['cream', 'sauce', 'sprinkles', 'crumbs', 'coconutflakes', 'berries', 'mint', 'cherry'];
  // o: fill, color, tops, fresh, lid, lidKind, straw, strawKind, strawColor, spoons, spoonKind, stream (width), from [x, y], t, sip, ink
  function cup(kind, d, o) {
    o = o || {}; W = o.ink || 4.6; var D = design(kind, d), w = curve(D.P), f = lim(o.fill || 0), c = o.color || '#F9B9D2', rim = D.rim, y = levelOf(D, f), hard = !!D.hard, inw = function (yy) { return Math.max(4, w(yy) - (hard ? 3 : 5.5)); }, rx = inw(y), ry = rx * D.ry / rim[1] * (hard ? 1 : .96), tops = o.tops || [], out = '', bowl = kind === 'bowl';
    // back
    out += '<ellipse cx="0" cy="' + (D.foot ? -1 : -2) + '" rx="' + (bowl ? 70 : 52) + '" ry="7" fill="' + INK + '" opacity="' + (o.shadow === false ? 0 : .13) + '"/>';
    if (D.back) out += D.back(w);
    if (D.foot) out += foot(D, D.foot);
    var shell = side(w, rim[0], D.bottom);
    if (!hard) out += flat(shell + 'Z', D.tint, .8);
    if (bowl && hard) out += solid('M-38 -16H38L42 -5Q42 1 36 1H-36Q-42 1 -42 -5Z', D.side, '', W * .95);
    out += oval(0, rim[0], rim[1], D.ry, hard ? D.inner || pale(D.side, .25) : pale(D.tint, .35), W);
    if (hard) out += clip(ell(0, rim[0], rim[1] - 2, D.ry - 2), flat('M20 -140H110V-40H0Q40 -90 20 -140Z', INK, .06));
    // what is in it
    if (f > .004) {
      var body = side(inw, y, hard ? D.bottom : D.floor);
      if (!hard) out += flat(body + 'Z', c) + clip(body + 'Z', flat('M' + n1(rim[1] * .34) + ' -200H120V0H' + n1(rim[1] * .1) + 'Q' + n1(rim[1] * .5) + ' -90 ' + n1(rim[1] * .34) + ' -200Z', dark(c, .16), .8) + many([[-.55, .3, 4.4], [-.2, .55, 3.4], [.3, .25, 4], [.55, .6, 3.2], [-.4, .78, 3.4], [.08, .82, 3]], function (p) { var yy = mixn(D.floor, y, p[1]); return dot(n1(inw(yy) * p[0]), n1(yy), p[2], pale(c, .55), 0); }));
      out += '<ellipse cx="0" cy="' + n1(y) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + pale(c, .3) + '" stroke="' + dark(c, .3) + '" stroke-width="3"/>' + line('M' + n1(-rx * .62) + ' ' + n1(y - ry * .1) + 'Q' + n1(-rx * .1) + ' ' + n1(y - ry * .75) + ' ' + n1(rx * .45) + ' ' + n1(y - ry * .3) + 'M' + n1(-rx * .2) + ' ' + n1(y + ry * .45) + 'Q' + n1(rx * .3) + ' ' + n1(y + ry * .6) + ' ' + n1(rx * .62) + ' ' + n1(y + ry * .1), Math.max(2.6, ry * .17), pale(c, .72));
    }
    var dry = f > .004 ? y : levelOf(D, 0) + (hard ? 0 : 4);
    if (o.stream > .5) { var fr = o.from || [0, rim[0] - 60]; out += stream(fr[0], fr[1], 0, dry, o.stream, c, o.t || 0, { head: o.head, tail: o.tail, ink: W * .95 }); }
    if (bowl && o.spoons) { var sk = [].concat(o.spoonKind === undefined ? [d || 0, (d || 0) + 1] : o.spoonKind); out += clip('M-400 -700H400V' + n1(dry) + 'H-400Z', '<g transform="translate(0 ' + n1((1 - lim(o.spoons)) * -190) + ')">' + at(-40, y - 14, -34, spoon(sk[0])) + at(40, y - 14, 34, spoon(sk[1 % sk.length])) + '</g>'); }
    var heap = bowl ? 40 * ease(lim((f - .3) / .7)) : 0; // a smoothie bowl is thick: it stands up like soft ice cream
    if (heap > 2) { var R = rx * .9, up = function (k) { return n1(y - heap * k); };
      out += '<path d="M' + n1(-R) + ' ' + n1(y + 2) + 'C' + n1(-R * 1.02) + ' ' + up(.62) + ' ' + n1(-R * .7) + ' ' + up(.72) + ' ' + n1(-R * .6) + ' ' + up(.7) + 'C' + n1(-R * .5) + ' ' + up(1.12) + ' ' + n1(R * .3) + ' ' + up(1.24) + ' ' + n1(R * .52) + ' ' + up(.8) + 'C' + n1(R * .78) + ' ' + up(.84) + ' ' + n1(R * 1.04) + ' ' + up(.5) + ' ' + n1(R) + ' ' + n1(y + 2) + 'C' + n1(R * .6) + ' ' + n1(y + ry * .8) + ' ' + n1(-R * .6) + ' ' + n1(y + ry * .8) + ' ' + n1(-R) + ' ' + n1(y + 2) + 'Z" fill="' + pale(c, .16) + '" stroke="' + dark(c, .5) + '" stroke-width="3.6" stroke-linejoin="round"/>' +
        line('M' + n1(-R * .6) + ' ' + up(.7) + 'Q' + n1(-R * .1) + ' ' + up(.1) + ' ' + n1(R * .52) + ' ' + up(.72), 5, dark(c, .24)) + line('M' + n1(-R * .84) + ' ' + up(.22) + 'Q' + n1(-R * .1) + ' ' + n1(y + ry * .5) + ' ' + n1(R * .8) + ' ' + up(.16), 5, dark(c, .2)) + line('M' + n1(-R * .4) + ' ' + up(.84) + 'Q' + n1(-R * .12) + ' ' + up(1.02) + ' ' + n1(R * .16) + ' ' + up(.96), 6, pale(c, .7)); }
    var stick = '';
    if (o.straw && !bowl) { var up = n1((1 - lim(o.straw)) * -230), pts = strawPath(o.strawKind || 'striped', !!o.sip, y, kind === 'paper'); stick = '<g transform="translate(0 ' + up + ')">' + strawArt(pts, o.strawKind || 'striped', o.strawColor) + '</g>'; var hole = n1(mixn(kind === 'paper' ? 14 : 2, kind === 'paper' ? 20 : 8, .5));
      out += (f > .004 && lim(o.straw) > .9 && !tops.length ? oval(hole, n1(dry), 15, 4.4, dark(c, .22), 0) : '') + clip('M' + n1(-inw(rim[0]) + 2) + ' ' + rim[0] + 'H-300V-900H300V' + rim[0] + 'H' + n1(inw(rim[0]) - 2) + 'L' + n1(inw(dry) - 3) + ' ' + n1(dry) + 'Q0 ' + n1(dry + 9) + ' ' + n1(-inw(dry) + 3) + ' ' + n1(dry) + 'Z', stick) + (kind === 'paper' ? '' : flat(side(inw, rim[0], dry) + 'Z', D.tint, .28)); }
    if (tops.length) { var ts = bowl ? 1 : rim[1] < 50 ? .74 : .8; if (kind === 'paper' || o.sip && !bowl) ts = .72; out += at(0, n1(y + (bowl ? 9 - heap * .86 : -3)), 0, many(ORDER.filter(function (k) { return tops.indexOf(k) >= 0; }), function (k) { return '<g' + (o.fresh === k ? ' class="cr-fall"' : '') + '>' + root.ChefShake[tops.indexOf('cream') < 0 ? 'flat' : 'top'][k]() + '</g>'; }), ts); }
    // front
    if (hard) {
      var hull = shell + 'A' + rim[1] + ' ' + D.ry + ' 0 0 1 ' + -rim[1] + ' ' + rim[0] + 'Z', lip = 'M' + -rim[1] + ' ' + rim[0] + 'A' + rim[1] + ' ' + D.ry + ' 0 0 0 ' + rim[1] + ' ' + rim[0];
      out += solid(hull, D.hard, D.front(w) + flat('M58 -110H130V10H-10Q56 -30 58 -110Z', dark(D.side, .3), .26) + (D.scallop ? many(range(9), function (i) { var g = PI * (i + .5) / 9; return dot(n1(-Math.cos(g) * rim[1] * .97), n1(rim[0] + Math.sin(g) * D.ry + 3), 11.5, D.scallop, 0); }) : line(lip, 13, D.inner ? '#EAF8D8' : pale(D.hard, .5))) + line('M-84 -62Q-74 -38 -54 -23', 6, WHITE, ' opacity=".8"'), W) + line(lip, W);
    } else {
      out += clip(shell + 'Z', D.front(w) + (kind === 'paper' ? '' : flat('M' + n1(rim[1] * .4) + ' -200H130V0H' + n1(rim[1] * .15) + 'Q' + n1(rim[1] * .52) + ' -80 ' + n1(rim[1] * .4) + ' -200Z', INK, .055)));
      if (kind === 'paper') out += D.front(w);
      var a = [], b = [], yy; for (yy = rim[0] + 22; yy < D.bottom - 14; yy += 5) (bowl || yy < rim[0] + 92 ? a : yy > rim[0] + 104 && yy < rim[0] + 124 ? b : []).push([-w(yy) + 12, yy]);
      if (kind !== 'paper') out += line(poly(a, 1) + (b.length ? poly(b, 1) : ''), 6.4, WHITE, ' opacity=".9"') + line('M' + n1(w(rim[0] + 26) - 9) + ' ' + (rim[0] + 26) + 'L' + n1(w(rim[0] + 52) - 9) + ' ' + (rim[0] + 52), 3.6, WHITE, ' opacity=".75"');
      else out += line('M' + n1(-w(-134) + 11) + ' -134V-122M-34 -30L-32 -19', 5.4, WHITE, ' opacity=".95"');
      out += line(shell, W) + '<path d="M' + -rim[1] + ' ' + rim[0] + 'A' + rim[1] + ' ' + D.ry + ' 0 0 0 ' + rim[1] + ' ' + rim[0] + '" fill="none" stroke="' + INK + '" stroke-width="' + (W + 4.4) + '" stroke-linecap="round"/><path d="M' + -rim[1] + ' ' + rim[0] + 'A' + rim[1] + ' ' + D.ry + ' 0 0 0 ' + rim[1] + ' ' + rim[0] + '" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>';
    }
    if (kind === 'paper' && o.lid) {
      var L = lim(o.lid); out += '<g transform="translate(0 ' + n1((1 - ease(L)) * -150 - 150) + ')" opacity="' + n1(Math.min(1, L * 3) * 10) / 10 + '">' + lidArt(o.lidKind === undefined ? d : o.lidKind) + '</g>';
      if (stick) out += clip('M-300 -900H300V' + n1(-150 - LIDTOP + 5) + 'H-300Z', stick);
    }
    W = 4.6; return out;
  }
  function ell(x, y, rx, ry) { return 'M' + (x - rx) + ' ' + y + 'a' + rx + ' ' + ry + ' 0 1 1 ' + 2 * rx + ' 0a' + rx + ' ' + ry + ' 0 1 1 ' + -2 * rx + ' 0Z'; }
  function foot(D, s) { var b = D.bottom, r = 40 * s; return solid('M-13 ' + (b - 4) + 'Q-10 ' + n1(b * .5) + ' ' + -r + ' -9Q' + (-r - 4) + ' -1 ' + (-r + 6) + ' 0Q0 6 ' + (r - 6) + ' 0Q' + (r + 4) + ' -1 ' + r + ' -9Q10 ' + n1(b * .5) + ' 13 ' + (b - 4) + 'Z', D.tint, flat('M4 ' + (b - 8) + 'H60V10H0Q18 -10 4 ' + (b - 8) + 'Z', INK, .09) + shine('M' + n1(-r + 10) + ' -6Q' + n1(-r * .5) + ' -9 -13 -15', 4, .95), W); }

  // ---- lids. 0,0 is the middle of the edge that closes the cup; the dome goes up to -92
  var LIDTOP = 86, LIDC = [['#8FD3F2', '#63AFDB'], ['#FFD766', '#EDB63C'], ['#C5B2EF', '#9F89D6'], ['#F7A8C4', '#DE7FA3']];
  function lidArt(k) {
    k = (k || 0) % 4; var C = LIDC[k], dome = ['M-57 -8C-60 -64 -34 -92 0 -92S60 -64 57 -8Z', 'M-57 -8C-76 -44 -50 -92 0 -92S76 -44 57 -8Z', 'M-56 -8L-48 -78Q-46 -91 -34 -91H34Q46 -91 48 -78L56 -8Z', 'M-57 -8C-60 -64 -34 -92 0 -92S60 -64 57 -8Z'][k], art = '';
    if (k === 3) art += many([-1, 1], function (s) { return at(s * 38, -76, 0, dot(0, 0, 17, C[0], W) + dot(0, 1, 8, '#FFE3EC', 0)); });
    art += '<path d="' + dome + '" fill="#E4F4FC" fill-opacity=".36" stroke="' + INK + '" stroke-width="' + W + '" stroke-linejoin="round"/>';
    art += (k === 2 ? many([-24, 0, 24], function (x) { return line('M' + n1(x * .9) + ' -80L' + n1(x * 1.15) + ' -18', 3, WHITE, ' opacity=".7"'); }) + line('M-40 -76L-46 -30', 6, WHITE, ' opacity=".95"') : line('M' + (k === 1 ? '-52 -40Q-52 -68 -28 -80' : '-46 -34Q-44 -66 -24 -77'), 6.4, WHITE, ' opacity=".95"')) + line(k === 1 ? 'M54 -44Q52 -34 50 -26' : 'M46 -40Q48 -32 48 -24', 4, WHITE, ' opacity=".8"');
    art += '<ellipse cx="24" cy="' + -(LIDTOP - 3) + '" rx="13" ry="4.600" fill="' + C[1] + '" stroke="' + INK + '" stroke-width="' + W * .75 + '"/>';
    return art + solid('M-62 -13Q-68 -13 -68 -7V2Q-68 9 -61 10Q0 21 61 10Q68 9 68 2V-7Q68 -13 62 -13Q0 -2 -62 -13Z', C[0], flat('M24 -20H76V30H12Q30 6 24 -20Z', C[1]) + line('M-66 0Q0 12 66 0', 2.8, C[1]) + shine('M-56 -5Q-40 -2 -26 -1', 4, .85), W);
  }

  // ---- straws. kind: striped, bendy, spiral, dotted
  var STRAWS = { striped: ['#F0587F', PAPER], bendy: ['#5FC7BC', '#A5E6DE'], spiral: ['#9B82DE', '#CDBDF5'], dotted: ['#FFD15C', PAPER] }, SC = ['#F0587F', '#4FA9E0', '#6CC17F', '#9B82DE'];
  function soft(P, r) { // rounds the corners of a line and gives many points on it
    var out = [], i, j; for (i = 0; i < P.length; i++) { if (!i || i === P.length - 1) { out.push(P[i]); continue; } var a = P[i - 1], b = P[i], c = P[i + 1], l1 = Math.hypot(a[0] - b[0], a[1] - b[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), q = Math.min(r, l1 / 2, l2 / 2), s = [b[0] + (a[0] - b[0]) * q / l1, b[1] + (a[1] - b[1]) * q / l1], e = [b[0] + (c[0] - b[0]) * q / l2, b[1] + (c[1] - b[1]) * q / l2]; for (j = 0; j <= 8; j++) { var t = j / 8; out.push([(1 - t) * (1 - t) * s[0] + 2 * t * (1 - t) * b[0] + t * t * e[0], (1 - t) * (1 - t) * s[1] + 2 * t * (1 - t) * b[1] + t * t * e[1]]); } } return out;
  }
  function loop(x0, y0, x1, y1, r, turns) { var p = [], n = 30 * turns, i; for (i = 0; i <= n; i++) { var g = i / n * turns * 2 * PI; p.push([mixn(x0, x1, i / n) + r * Math.sin(g) * -1, mixn(y0, y1, i / n) + r * .62 * (1 - Math.cos(g)) * -1]); } return p; }
  function strawPath(kind, sip, y, lid) { // from deep in the shake up to where you drink
    var x = lid ? 18 : 26, low = [lid ? x - 6 : -10, y + 46], hole = [24, -240];
    if (sip) return kind === 'spiral' ? [low].concat([[24, -200]], soft([[25, -224], [32, -262], [-2, -258]], 16)) : soft([low, [lid ? 25 : 30, -222], [lid ? 28 : 34, -264], [-2, -258]], 15);
    if (kind === 'bendy') return soft([low, lid ? [27, -256] : [38, -246], [78, -274]], 16);
    if (kind === 'spiral') return [low, lid ? hole : [34, -206]].concat(loop(lid ? 25 : 35, lid ? -252 : -216, lid ? 32 : 42, lid ? -276 : -262, 15, lid ? 1 : 2), [lid ? [36, -304] : [47, -292]]);
    return [low, lid ? [31, -286] : [44, -268]];
  }
  function strawArt(P, kind, color) {
    var C = STRAWS[kind] || STRAWS.striped, c = color === undefined ? C[0] : SC[color % 4], w = 10.4, s = [0], i, art, len; for (i = 1; i < P.length; i++) s.push(s[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); len = s[s.length - 1];
    function spot(l) { var k = 1; while (k < s.length - 1 && s[k] < l) k++; var a = P[k - 1], b = P[k], d = s[k] - s[k - 1] || 1, t = (l - s[k - 1]) / d; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / d, (b[1] - a[1]) / d]; }
    function range2(gap, f) { var r = '', l; for (l = gap * .6; l < len - 4; l += gap) r += f(spot(len - l), l); return r; }
    var d = poly(P, 1), cap = ' stroke-linecap="butt"'; var f0 = spot(.5); art = at(n1(f0[0]), n1(f0[1]), n1(Math.atan2(f0[3], f0[2]) * 180 / PI + 90), oval(0, 0, w / 2 + W * .45, 3.6, kind === 'striped' ? PAPER : c, W * .9)) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + W * 1.8) + '" stroke-linejoin="round" stroke-linecap="butt"/><path d="' + d + '" fill="none" stroke="' + (kind === 'striped' ? PAPER : kind === 'dotted' ? c : c) + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="butt"/>';
    if (kind === 'striped') art += range2(15, function (p) { var nx = -p[3], ny = p[2], h = w / 2 - .2, k = 4, m = 3.6; return flat(poly([[p[0] + nx * h + p[2] * (k + m), p[1] + ny * h + p[3] * (k + m)], [p[0] + nx * h + p[2] * (k - m), p[1] + ny * h + p[3] * (k - m)], [p[0] - nx * h - p[2] * (k + m), p[1] - ny * h - p[3] * (k + m)], [p[0] - nx * h - p[2] * (k - m), p[1] - ny * h - p[3] * (k - m)]]), c); });
    if (kind === 'dotted') art += range2(13, function (p) { return dot(n1(p[0]), n1(p[1]), 2.9, color === undefined ? '#F0587F' : WHITE, 0); });
    if (kind === 'bendy') art += range2(5.5, function (p, l) { var nx = -p[3], ny = p[2]; return l > 22 && l < 56 ? line('M' + n1(p[0] + nx * 5) + ' ' + n1(p[1] + ny * 5) + 'L' + n1(p[0] - nx * 5) + ' ' + n1(p[1] - ny * 5), 2.4, dark(c, .4), cap) : ''; });
    if (kind === 'spiral') art += '<path d="' + d + '" fill="none" stroke="' + pale(c, .5) + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" transform="translate(-1.5 -1.5)"/>';
    var e = spot(len - .5); return art + (kind === 'spiral' ? '' : line(poly(P.map(function (p) { return [p[0] - 2.6, p[1] - 1]; }), 1), 2, WHITE, ' opacity=".55"')) + at(n1(e[0]), n1(e[1]), n1(Math.atan2(e[3], e[2]) * 180 / PI + 90), oval(0, 0, w / 2 + W * .45, 3.6, dark(c, .45), W * .9));
  }
  function straw(kind, color) { // alone, 0,0 is its middle, about 180 high
    var P = kind === 'bendy' ? soft([[-12, 90], [-12, -52], [24, -84]], 18) : kind === 'spiral' ? [[-6, 90], [-3, 22]].concat(loop(-3, 12, 4, -50, 17, 3), [[7, -90]]) : [[-9, 90], [9, -90]]; return strawArt(P, STRAWS[kind] ? kind : 'striped', color);
  }

  // ---- spoons. 0,0 is the middle, 176 high, the round part is at the bottom
  function spoon(k) {
    k = (k || 0) % 4; var C = [[STEEL, STEEL2], ['#F589AE', '#DE6A92'], ['#E3B57E', '#C9925A'], ['#8AD8CC', '#5FB8AB']][k], head = 'M0 30C17 30 24 46 23 60C22 78 11 88 0 88S-22 78 -23 60C-24 46 -17 30 0 30Z';
    var stem = ['M-4.500 38L-7 -74Q-7 -88 0 -88T7 -74L4.500 38Z', 'M-5 38L-7 -66C-16 -72 -13 -89 0 -83C13 -89 16 -72 7 -66L5 38Z', 'M-5.500 38L-7.500 -80Q-7 -88 0 -88T7.500 -80L5.500 38Z', 'M-4.500 38L-5 -54Q-13 -62 -12 -74Q-10 -88 0 -88T12 -74Q13 -62 5 -54L4.500 38Z'][k];
    return solid(stem, C[0], flat('M1 -92H20V40H0Z', C[1]) + (k === 0 ? many(range(6), function (i) { return line('M-6 ' + (-50 + i * 11) + 'l12 -5', 2.8, '#8FA0BC'); }) : k === 2 ? line('M-2 -76V20', 2.4, '#C08A52') : k === 3 ? dot(0, -73, 5.4, PAPER, 0) : ''), W) + solid(head, C[0], flat('M6 26H30V94H-6Q22 66 6 26Z', C[1]) + oval(0, 60, 14, 18, dark(C[0], .14), 0) + line('M-12 52Q-10 43 -4 39', 4, WHITE, ' opacity=".9"'), W);
  }

  // ---- cutting. 0,0 is the middle of the board. Food lies along the board, the knife comes from the right front
  // P: [x, middle, half height]; rind, flesh, core: the cut side; n: how many slices
  var LOGS = {
    banana: { P: [[-106, -30, 5], [-96, -24, 6], [-84, -13, 15], [-50, 0, 24], [0, 5, 26], [44, 0, 24], [66, -9, 16], [76, -15, 9], [81, -18, 4]], c: '#FFE473', s: '#F6C94A', rind: '#FFE473', flesh: '#FFF7D6', core: '#FFEBA6', n: 5, art: line('M-86 -10Q-30 17 60 6', 3.4, '#E8B53C') + line('M-74 -14Q-30 -4 20 -7', 6, WHITE, ' opacity=".7"') + flat('M-112 -44H-92V-14H-112ZM74 -40H90V0H74Z', '#A98452') },
    strawberry: { egg: [43, 2.3, -.3], P: [[-62, 0, 24], [-54, 0, 37], [-34, 0, 42], [0, 0, 38], [34, 0, 27], [54, 0, 15], [62, 0, 6]], c: '#F4697C', s: '#D94C66', rind: '#F4697C', flesh: '#FFD3D8', core: '#FFFFFF', n: 4, art: many([[-40, -22], [-42, 2], [-38, 24], [-18, -28], [-20, -8], [-20, 14], [2, -20], [2, 2], [0, 24], [22, -10], [22, 10], [40, 0]], function (p) { return oval(p[0], p[1], 4, 2.5, '#FFE08A', 0); }) + line('M-30 -31Q-6 -33 18 -24', 5, WHITE, ' opacity=".7"'), left: function () { return many([-62, -24, 20, 58], function (r) { return at(-60, 0, r - 90, solid('M-8 6C-15 -10 -8 -26 0 -34C8 -26 15 -10 8 6Z', '#8ED19B', flat('M0 8V-38H20V8Z', '#69B987'), 3.8)); }) + line('M-66 0L-82 -4', 10) + line('M-66 0L-82 -4', 4, '#69B987'); } },
    mango: { egg: [42, 2.3, -.12], P: [[-86, 0, 8], [-78, 0, 25], [-50, 0, 40], [-8, 0, 44], [36, 0, 34], [64, 0, 18], [72, 0, 6]], c: '#FFC04D', s: '#F2A336', rind: '#F79B4A', flesh: '#FFD36B', core: '#FFE59A', n: 5, art: flat('M-90 -60H-30Q-60 0 -40 60H-90Z', '#F58A75', .75) + line('M-52 -27Q-26 -36 6 -33', 6, WHITE, ' opacity=".75"') + many([[-10, 12], [16, -8], [30, 14], [-26, -10], [4, 28]], function (p) { return dot(p[0], p[1], 2.6, '#FFE08A', 0); }), left: function () { return line('M-84 -2L-98 -8', 10) + line('M-84 -2L-98 -8', 4, '#9C734A'); } },
    pineapple: { egg: [46, 3, 0], P: [[-70, 0, 22], [-62, 0, 36], [-36, 0, 45], [10, 0, 46], [50, 0, 38], [66, 0, 24], [70, 0, 14]], c: '#FFD262', s: '#F3B443', rind: '#E0A03A', flesh: '#FFE07F', core: '#FFF1B4', n: 5, art: line(range(9).map(function (i) { var x = -120 + i * 24; return 'M' + x + ' -56L' + (x + 74) + ' 56M' + x + ' 56L' + (x + 74) + ' -56'; }).join(''), 3.4, '#D8932F') + line('M-40 -34Q-10 -39 26 -35', 5, WHITE, ' opacity=".6"'), left: function () { return many([-52, 52, -26, 26, 0], function (r, i) { return at(-66, r * .2, r - 90, solid('M-10 4C-13 -16 -8 -36 0 -46C8 -36 13 -16 10 4Z', i > 3 ? '#8ED19B' : '#79C68C', flat('M0 6V-50H18V6Z', '#5FAE7A'), 3.8)); }); } },
    kiwi: { egg: [41, 2.3, 0], P: [[-66, 0, 8], [-60, 0, 24], [-36, 0, 38], [0, 0, 41], [36, 0, 38], [58, 0, 24], [64, 0, 8]], c: '#BC9264', s: '#9C734A', rind: '#BC9264', flesh: '#A5D65E', core: '#F2F7CF', n: 4, seeds: 1, art: many([[-46, -14], [-34, 8], [-20, -24], [-14, 2], [-4, 22], [6, -14], [20, 6], [30, -20], [36, 18], [-40, 24], [48, -4], [-28, -8], [16, 28]], function (p) { return line('M' + p[0] + ' ' + p[1] + 'l6 2', 2.6, '#E2C49C'); }) + line('M-40 -24Q-16 -33 10 -31', 4.6, WHITE, ' opacity=".5"') },
    peach: { egg: [47, 2.2, 0], P: [[-66, 0, 12], [-60, 0, 30], [-36, 0, 44], [0, 0, 48], [36, 0, 41], [58, 0, 25], [64, 0, 8]], c: '#FFC59A', s: '#F9A677', rind: '#F99A7C', flesh: '#FFDB9B', core: '#E4767A', n: 4, art: oval(-6, 18, 34, 20, '#F98C82', 0, .6) + line('M-64 -4Q0 -26 66 -4', 4, '#F0845F') + line('M-42 -27Q-20 -38 6 -38', 5.6, WHITE, ' opacity=".75"'), left: function () { return at(-62, -8, -56, solid('M0 2C-15 -10 -15 -30 0 -42C15 -30 15 -10 0 2Z', '#8ED19B', flat('M0 4V-46H20V4Z', '#69B987') + line('M0 -4V-30', 2.6, '#D5F1DC'), 3.8)) + line('M-60 0L-76 2', 10) + line('M-60 0L-76 2', 4, '#9C734A'); } },
    watermelon: { egg: [52, 2.3, 0], P: [[-92, 0, 10], [-84, 0, 28], [-56, 0, 46], [-8, 0, 52], [38, 0, 45], [66, 0, 27], [74, 0, 10]], c: '#86CF92', s: '#5DB277', rind: '#5DB277', flesh: '#FA8791', core: '#FFA9B0', n: 5, pips: 1, art: many([-34, -14, 8, 30], function (y) { return line('M-100 ' + y * .5 + range(8).map(function (i) { return 'Q' + (-88 + i * 24) + ' ' + (y + (i % 2 ? 9 : -9)) + ' ' + (-76 + i * 24) + ' ' + y; }).join(''), 8, '#3F8F61'); }) + line('M-58 -35Q-30 -44 4 -43', 5, WHITE, ' opacity=".65"') },
    chocolate: { P: [[-88, 0, 38], [72, 0, 38]], c: '#9A6549', s: '#7E4E38', rind: '#7E4E38', flesh: '#A9745A', core: '#9A6549', n: 5, flatEnd: 1, art: many(range(15), function (i) { var x = -84 + Math.floor(i / 3) * 32, y = -34 + (i % 3) * 23; return '<rect x="' + x + '" y="' + y + '" width="26" height="19" rx="4" fill="#B27A5B" stroke="#744835" stroke-width="2.6"/>' + line('M' + (x + 6) + ' ' + (y + 6) + 'h8', 2.6, WHITE, ' opacity=".55"'); }), left: function () { return solid('M-112 -44H-78L-84 -32L-76 -20L-84 -8L-76 6L-84 18L-76 32L-82 44H-112Z', '#F9B9D2', flat('M-120 14H-70V50H-120Z', '#EE98B9') + line('M-104 -44V44', 5, WHITE, ' opacity=".7"'), 4.4); } },
    cookies: { egg: [54, 2, 0], P: [[-62, 0, 12], [-54, 0, 32], [-32, 0, 48], [0, 0, 54], [32, 0, 48], [54, 0, 32], [62, 0, 12]], c: '#EDBE80', s: '#D79F5E', rind: '#C98F4E', flesh: '#F4CF98', core: '#E9BC80', n: 4, art: many([[-34, -20, 10], [-40, 10, 40], [-12, -32, -10], [-14, -4, 30], [-18, 28, 0], [12, 12, 20], [14, -20, 50], [36, -4, -20], [30, 24, 10]], function (p) { return at(p[0], p[1], p[2], '<rect x="-7" y="-6" width="14" height="12" rx="5" fill="#7E4E3C"/><path d="M-3 -2h3" stroke="#B98060" stroke-width="2.600" stroke-linecap="round"/>'); }) + line('M-36 -33Q-20 -44 0 -46', 4.6, WHITE, ' opacity=".7"') }
  };
  function logOf(k, o) { return LOGS[k] || Object.assign({}, LOGS.peach, { left: null }, o && o.log || {}); }
  function cutPlaces(k, o) { var G = logOf(k, o), a = G.P[0][0] + (G.left ? 6 : 0), b = G.P[G.P.length - 1][0], st = (b - a) / G.n; return range(G.n).map(function (i) { return { cut: b - st * (i + 1), end: b - st * i, lie: [b - st * (i + .5) + 22 - i * 2, i % 2 ? 19 : -13] }; }); }
  function cuttingSpots(k, o) { return cutPlaces(k, o).map(function (p) { return p.lie; }); } // where the slices lie at the end
  function board(o) {
    var c = o.board || ['#F3DDB8', '#E2C08F', '#C99B66']; return '<ellipse cx="0" cy="80" rx="132" ry="10" fill="' + INK + '" opacity=".13"/>' + solid('M-118 -66H118Q132 -66 132 -52V66Q132 82 116 82H-116Q-132 82 -132 66V-52Q-132 -66 -118 -66Z', c[2], '', 4.8) + solid('M-118 -66H118Q132 -66 132 -52V54Q132 68 118 68H-118Q-132 68 -132 54V-52Q-132 -66 -118 -66Z', c[0], many([[-44, '#fff'], [-14], [22], [48]], function (y, i) { return line('M-140 ' + y[0] + 'Q-60 ' + (y[0] + (i % 2 ? 9 : -8)) + ' 10 ' + y[0] + 'T140 ' + (y[0] + 3), 3, c[1], ' opacity=".7"'); }) + line('M-116 -54Q-116 -56 -112 -56H-40', 4, WHITE, ' opacity=".8"') + line('M118 -40V52Q118 57 110 57H-60', 3.4, c[1]), 4.8);
  }
  function knife(raise, o) { // 0,0 is where the edge touches the board; the hand is at the lower right
    var sk = o.hand || '#F2C49B', cuff = o.cuff || PAPER;
    return solid('M-24 -62C-10 -54 8 -36 16 -14L38 40L22 47Q-14 4 -24 -62Z', STEEL, flat('M-26 -66Q-10 4 26 50L20 54Q-24 4 -34 -66Z', '#FFFFFF') + flat('M-24 -64C-8 -56 10 -38 18 -14L40 42L32 44L10 -8Q0 -34 -24 -64Z', STEEL2) + line('M0 -26L15 10', 4, WHITE, ' opacity=".95"'), 4.4) +
      at(29, 42, -24, solid('M-13 -4H13V12H-13Z', '#A9B7CE', '', 4) + solid('M-10 8H10L14 74Q14 84 4 84H-4Q-14 84 -14 74Z', '#6E8FDB', flat('M2 6H20V90H0Z', '#5574C0') + dot(0, 74, 3.4, STEEL, 0), 4.4) +
        solid('M-26 62Q-28 98 -16 106H22Q34 96 31 62Z', cuff, flat('M8 60H40V110H2Z', '#DCD6EA') + line('M-28 78Q2 86 34 78', 3.4, '#C9C0DD'), 4.6) + // sleeve, then the fist around the handle
        solid('M-16 20C-26 20 -30 28 -28 36C-32 44 -31 50 -27 54C-30 64 -24 72 -14 72H14C26 72 30 60 29 46C29 30 24 20 12 20Z', sk, flat('M10 14H36V78H0Q18 48 10 14Z', INK, .09) + line('M-28 37H-7Q-1 37 -1 31M-28 54H-7Q-1 54 -1 48', 3.6) + line('M-20 28H-13M-22 45H-14', 3.6, WHITE, ' opacity=".6"'), 4.6) + solid('M10 22C22 14 24 2 15 -2C7 -5 2 6 -1 17C-2 25 4 28 10 22Z', sk, shine('M12 5L8 13', 3, .6), 4.4));
  }
  function cutting(k, t, o) {
    o = o || {}; t = lim(t || 0); var G = logOf(k, o), C = cutPlaces(k, o), n = G.n, mid = curve(G.P.map(function (p) { return [p[0], p[1]]; })), x0 = G.P[0][0], xe = G.P[G.P.length - 1][0], E = G.egg, half = E ? function (x) { var a = lim((x - x0) / (xe - x0)) * 2 - 1; return E[0] * (1 + E[2] * a) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(a), E[1])), 1 / E[1]); } : curve(G.P.map(function (p) { return [p[0], p[2]]; }));
    var IN = .07, OUT = .13, span = 1 - IN - OUT, q = (t - IN) / span * n, i = lim(Math.floor(q), 0, n - 1), u = lim(q - i), DOWN = .42, UP = .56, done = q < DOWN ? 0 : lim(Math.floor(q + 1 - DOWN), 0, n);
    var piece = root.ChefShake.piece[k], Z = 1.38, art = '';
    // where the knife is: it comes down, presses, and goes up while it moves on to the next cut
    var next = Math.min(n - 1, i + 1), move = q <= 0 ? 0 : ease((u - UP) / (1 - UP)), kx = q <= 0 ? C[0].cut : mixn(C[i].cut, C[next].cut, move), up = q <= 0 ? 1 : u < DOWN ? .5 + .5 * Math.cos(PI * u / DOWN) : u < UP ? 0 : .5 - .5 * Math.cos(PI * (u - UP) / (1 - UP)); if (q >= n) { kx = C[n - 1].cut; up = 1; }
    var away = q <= 0 ? 1 - ease(t / IN) : q >= n ? ease((t - 1 + OUT) / OUT) : 0;
    // what is still whole
    var cutx = done ? C[done - 1].cut : xe, rest = done < n;
    function log(a, b) { var up1 = [], dn = [], m = 44, j; for (j = 0; j <= m; j++) { var x = x0 + (xe - x0) * (1 - Math.cos(PI * j / m)) / 2; x = lim(x, a, b); up1.push([x, mid(x) - half(x)]); dn.unshift([x, mid(x) + half(x)]); } return poly(up1.concat(dn)); }
    function face(x, w) { var h = half(x), y = mid(x), e = G.flatEnd ? function (r, c, sw) { return box(n1(x - w * r), n1(y - h * r), n1(2 * w * r), n1(2 * h * r), 4, c, sw); } : function (r, c, sw) { return oval(n1(x), n1(y), n1(Math.max(.6, w * r)), n1(h * r), c, sw); }; return e(1, G.rind, 4.4) + e(.84, G.flesh, 0) + e(.42, G.core, 0) + (G.seeds ? many(range(8), function (j) { var g = j * PI / 4; return oval(n1(x + Math.cos(g) * w * .55), n1(y + Math.sin(g) * h * .58), 1.8, 2.8, '#4B4456', 0); }) : '') + (G.pips ? many([[-.3, -.4], [.3, -.1], [-.3, .3], [.2, .55]], function (p) { return oval(n1(x + p[0] * w), n1(y + p[1] * h), 1.8, 3, '#54405E', 0); }) : ''); }
    if (rest) {
      art += '<ellipse cx="' + n1((x0 + cutx) / 2) + '" cy="' + n1(mid((x0 + cutx) / 2) + half((x0 + cutx) / 2) * .82 + 7) + '" rx="' + n1((cutx - x0) / 2 + 4) + '" ry="9" fill="' + INK + '" opacity=".14"/>' + (G.left ? G.left() : '');
      art += solid(log(x0, cutx), G.c, flat('M-140 ' + 14 + 'Q-20 40 140 8V80H-140Z', G.s) + G.art, 4.6) + (done ? face(cutx, half(cutx) * .27) : '');
    }
    // the slices: each one stands for a moment, tips over to the right and comes to rest
    for (var j = 0; j < done; j++) {
      var age = lim((q - j - DOWN) / .95), P = C[j], st = Math.max(half(P.cut + 4), 14), stand = lim(age / .16), fall = lim((age - .16) / .56), g = fall * fall * (3 - 2 * fall), rest2 = age > .72 ? Math.sin((age - .72) / .28 * PI) : 0, sx = P.cut + 7 + 6 * stand, x = mixn(sx, P.lie[0], g), y2 = mixn(mid(P.cut), P.lie[1], g) - 12 * Math.sin(g * PI) - 2.5 * rest2, wide = .2 + .8 * Math.sin(g * PI / 2);
      art += '<ellipse cx="' + n1(P.lie[0]) + '" cy="' + n1(P.lie[1] + 24) + '" rx="' + n1(25 * wide) + '" ry="7" fill="' + INK + '" opacity=".13"/>';
      if (age < .16) { // the cut end gets thin and stands up as a slice
        var b2 = mixn(P.end, P.cut + 13, stand), a2 = P.cut + 5 * stand; art += solid(log(a2, b2), G.c, flat('M-140 14Q-20 40 140 8V80H-140Z', G.s) + G.art, 4.6) + face(b2, Math.max(half(b2) * .27, 2)); }
      else if (g < .45) { var h2 = mixn(st, 27, g); art += '<g transform="translate(' + n1(x) + ' ' + n1(y2) + ') rotate(' + n1(16 * g) + ')">' + (G.flatEnd ? box(-5 - 16 * g, -h2, 10 + 32 * g, 2 * h2, 5, G.rind, 4.4) + box(-3 - 12 * g + 3, -h2 * .84, 6 + 24 * g, h2 * 1.68, 3, G.flesh, 0) : oval(-4, 0, n1(6 + 22 * g), n1(h2), G.s, 4.4) + oval(1.5, 0, n1(6 + 22 * g), n1(h2), G.rind, 4.4) + oval(1.5, 0, n1(4.6 + 18 * g), n1(h2 * .84), G.flesh, 0) + oval(1.5, 0, n1(2 + 9 * g), n1(h2 * .42), G.core, 0)) + '</g>'; }
      else if (piece) art += '<g transform="translate(' + n1(x) + ' ' + n1(y2) + ') rotate(' + n1((j % 2 ? -9 : 8) * g) + ') scale(' + n1(Z * wide * 100) / 100 + ' ' + Z + ')">' + piece() + '</g>';
    }
    // the shadow of the knife, then the knife
    var turn = -13 * up, lift = 22 * up; if (o.knife !== false && away < 1) art += '<g opacity="' + n1((1 - away) * 10) / 10 + '" transform="translate(' + n1(kx + 16 * away) + ' ' + n1(4 - 16 * away) + ')">' + wrap(at(7 + 8 * up, 9 + 6 * up, 0, flat('M-24 -62C-10 -54 8 -36 16 -14L38 40L22 47Q-14 4 -24 -62Z', INK)), .13) + '<g transform="translate(' + n1(10 * up) + ' ' + n1(-lift) + ') rotate(' + n1(turn) + ' -24 -62)">' + knife(up, o) + '</g></g>';
    return board(o) + art;
  }

  root.ChefWare = { blender: blender, seat: seatOf, jugLevel: jugLevel, pourJug: pourJug, stream: stream, bottle: bottle, tiltFor: tiltFor, cup: cup, straw: straw, lid: lidArt, spoon: spoon, cutting: cutting, cuttingSpots: cuttingSpots, order: ORDER, milkColor: MILK,
    surfaceOf: function (kind, d, fill) { return n1(levelOf(design(kind, d), fill)); }, rimOf: function (kind, d) { return design(kind, d).rim.slice(); },
    count: { glass: 4, paper: 4, bowl: 4, lid: 4, spoon: 4, skin: 4, straws: ['striped', 'bendy', 'spiral', 'dotted'], cut: Object.keys(LOGS) } };
})(typeof window !== 'undefined' ? window : this);

// Career Quest, Chef: the soup screen, seen close by. One big pot that shows its own tastes, one rolling cart with three things, and Paloma on a step stool beside the pot.
// Needs: kids5.js and career-scenes-chef.js (ChefKitchen.tools and ChefKitchen.food).
//
// ChefSoupView.draw(state)        -> all the svg inside a 1200 x 900 view, made of <g data-soup="NAME"> groups
// ChefSoupView.group(NAME, state) -> only the inside of one group, to refresh it without drawing the rest again
// ChefSoupView.names              -> the groups from back to front
//
// state (everything may be left out):
//   heat 0 off, 1 low, 2 high | known true: the dials show the taste, false: a question mark
//   salty, sour, sweet 1 (too little) .. 3 (just right) .. 5 (too much)
//   group 0 salty, 1 sour, 2 sweet, 3 soft | gone { salt: true } things already used (drawn pale)
//   mood  of Paloma: worried, thinking, surprised, happy ... | taste 'hold', 'dip' or 'mouth': where the tasting spoon is
//   stir [x, y] where the wooden spoon stands in the soup | ok true: ready, the empty bowl asks to be tapped | served true: Paloma holds a full bowl
//   bowl [x, y] and full: where the bowl is on its way and if there is soup in it | scoop true: the wooden spoon fills the bowl over the pot
//   leaves 0 to 5: how many leaves are left on the basil plant
//   color of the soup (default var(--soup)) | bits [[distance 0-1, angle, kind 0 tomato 1 herb], ...] | spin angle of the soup
//
// Things to tap: [data-tap=taste] [data-tap=serve] (the bowl) [data-tap=herb] (the plant) [data-tap=prev] [data-tap=nextshelf] [data-heat=1] [data-heat=2] [data-heat=next] [data-take=ID]
// Swipe: anywhere in [data-swipe]. Stir: drag inside spots.soup.
(function (root) {
  var T = root.ChefKitchen.tools, FOOD = root.ChefKitchen.food, shape = T.shape, line = T.line, flat = T.flat, dot = T.dot, oval = T.oval, box = T.box, at = T.at, words = T.words, many = T.many, range = T.range, solid = T.solid, shine = T.shine;
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', count = 0;
  var TASTES = [['salty', 'Salty', '#8FB1EE'], ['sour', 'Sour', '#F2CF52'], ['sweet', 'Sweet', '#F59A90']];
  var GROUPS = [
    { id: 'salty', word: 'Saltier', items: [['salt', 'Salt'], ['soy', 'Soy sauce'], ['stock', 'Stock cubes']], says: 'makes it saltier' },
    { id: 'sour', word: 'More sour', items: [['lemon', 'Lemon'], ['vinegar', 'Vinegar'], ['tamarind', 'Tamarind']], says: 'makes it more sour' },
    { id: 'sweet', word: 'Sweeter', items: [['carrots', 'Carrots'], ['corn', 'Corn'], ['honey', 'Honey']], says: 'makes it sweeter and less sour' },
    { id: 'soft', word: 'Softer', items: [['cream', 'Cream'], ['coconut', 'Coconut milk'], ['butter', 'Butter']], says: 'makes strong tastes softer' }];
  var SPOTS = {
    pot: { x: 562, y: 410, rx: 236, ry: 88, h: 288 }, // the outer rim, and how far down the bottom is
    soup: { x: 562, y: 416, rx: 202, ry: 67 },       // the soup itself: stir and drop things here
    pour: { x: 470, y: 262 },                        // the opening of a thing is held here while it pours, its drops fall to soup
    stir: { x: 640, y: 412, rx: 128, ry: 32 },       // where the wooden spoon rests; it goes round soup.x, soup.y with rx, ry
    person: { x: 148, y: 408, k: 1.3 },
    serve: { bowl: [612, 146], over: [420, 306], hand: [148, 556] }, // the middle of the bowl: on its shelf, over the pot, in both hands
    herb: { x: 738, y: 176, w: 112, h: 130, leaf: [738, 78], drop: [600, 420] }, // the foot of the plant; a picked leaf goes from leaf to drop
    shelf: { x: 540, y: 176, w: 260 },
    knob: { x: 562, y: 824, r: 40, low: [462, 844], high: [662, 850], turn: [0, -62, 62] },
    meters: { salty: [418, 582], sour: [562, 592], sweet: [706, 582], r: 65, step: 34 }, // needle turn = (n - 3) * step
    items: [[1013, 260], [1013, 466], [1013, 672]],  // the middle of the three things, each about 130 x 136
    boards: [330, 536, 742],                         // the top edge of the three trays
    cart: { x: 848, y: 36, w: 330, h: 852 }, prev: [885, 88], next: [1141, 88]
  };
  (function () { // the hand on the tasting spoon: x, y, turn. The hand and the mouth belong to the person
    var p = SPOTS.person; p.mouth = [p.x, f0(p.y + 49 * p.k)];
    SPOTS.tasteSpoon = { hold: [f0(p.x + 115 * p.k), f0(p.y + 28 * p.k), 8], dip: [302, 372, 118], mouth: [f0(p.x + 44 * p.k), f0(p.y + 82 * p.k), -53] };
    function f0(n) { return Math.round(n); }
  })();
  function f(n) { return n.toFixed(1); }
  function fine(art, k) { return art.replace(/stroke-width="([\d.]+)"/g, function (m, w) { return 'stroke-width="' + (w >= 4 && w <= 5 ? w * k : w * (1 + k) / 2).toFixed(2) + '"'; }); }
  function food(id, x, y, s) { return at(x, y, 0, fine(FOOD[id](), .92), s); }
  function inside(where, art) { var id = 'csv-' + (++count); return '<clipPath id="' + id + '">' + where + '</clipPath><g clip-path="url(#' + id + ')">' + art + '</g>'; }
  function tap(attrs, label, art, cls) { return '<g class="csv-tap ' + (cls || '') + '" ' + attrs + ' tabindex="0" role="button" aria-label="' + label + '">' + art + '</g>'; }
  var FIRE = 'M0 0C-17 -2 -21 -18 -13 -30C-10 -24 -7 -23 -5 -27C-9 -41 -1 -52 5 -60C5 -48 19 -38 19 -20C19 -8 12 -1 0 0Z';
  function flame(s) { return at(0, 0, 0, solid(FIRE, '#FBA765', flat('M1 0C-9 -2 -10 -13 -4 -21C0 -16 3 -21 4 -31C10 -24 12 -17 11 -10C10 -3 6 0 1 0Z', '#FFE07A')), s); }

  // ---- PARTS that can be used in other pictures as well
  function flames(x, y, n, step, tall) { // one fire: the outline is drawn first, for all drops together
    var OUT = 'M0 2C-19 2 -26 -11 -23 -25C-20 -39 -7 -46 3 -66C9 -50 23 -40 24 -24C25 -10 17 2 0 2Z', MID = 'M0 2C-13 2 -17 -8 -15 -18C-13 -28 -4 -33 3 -46C8 -34 16 -27 16 -17C16 -7 11 2 0 2Z', IN = 'M0 2C-7 2 -9 -4 -8 -10C-7 -16 -2 -19 2 -27C5 -19 9 -15 9 -9C9 -3 6 2 0 2Z';
    function each(what) { return many(range(n), function (i) { return '<g transform="translate(' + f((i - (n - 1) / 2) * step) + ' 0) scale(' + (i % 2 ? 1 : -1) * step / 40 + ' ' + f(tall * (i % 2 ? .92 : 1.06)) + ')"><g class="csv-flame" style="animation-delay:-' + (i * 340 % 900) + 'ms">' + what + '</g></g>'; }); }
    return at(x, y, 0, each('<path d="' + OUT + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="8.5" stroke-linejoin="round"/>') + each(flat(OUT, '#F99A5C')) + each(flat(MID, '#FFCF5E') + flat(IN, '#FFF1B8')) + many(range(n), function (i) { return '<ellipse cx="' + f((i - (n - 1) / 2) * step) + '" cy="0" rx="15" ry="4.500" fill="#86BDF5"/>'; }));
  }
  function steam(x, y, s) { return at(x, y, 0, many([-40, 0, 40], function (n, i) { return '<g class="csv-steam" style="animation-delay:-' + i * 1.1 + 's">' + line('M' + n + ' 0Q' + (n - 16) + ' -18 ' + n + ' -36T' + n + ' -72', 10, WHITE, ' opacity=".85"') + '</g>'; }), s); }
  function tomato(s, t) { return at(0, 0, t, flat('M-20 4C-22 -8 -8 -14 2 -12C15 -14 23 -5 20 5C16 13 5 12 -3 12C-12 14 -19 12 -20 4Z', '#C2574D', .6) + shape('M-19 0C-21 -10 -8 -16 2 -14C14 -16 22 -8 19 1C15 9 5 8 -3 8C-12 10 -18 8 -19 0Z', '#F0705F', 3) + line('M-10 -6Q-2 -11 7 -8', 3.4, '#FFC2B4'), s); }
  function herb(s, t) { return at(0, 0, t, solid('M-16 0C-9 -12 9 -12 17 0C9 11 -9 11 -16 0Z', '#93D6A2', flat('M-16 0H18V14H-16Z', '#6DBB86') + line('M-12 0H11', 2, '#4F9F70'), 3), s); }
  var BITS = [[.7, .25, 0], [.5, 1.35, 0], [.8, 2.45, 0], [.42, 3.7, 0], [.8, 4.35, 0], [.62, 5.45, 0], [.8, .95, 1], [.62, 3.1, 1], [.36, 5, 1], [.8, 1.75, 1]];
  function soup(x, y, rx, ry, S) { // thick soup with a swirl, pieces and bubbles
    var c = S.color || 'var(--soup, #EE7C69)', spin = S.spin || 0, flatness = ry / rx;
    return oval(x, y, rx, ry, c) + inside('<ellipse cx="' + x + '" cy="' + y + '" rx="' + (rx - 2) + '" ry="' + (ry - 2) + '"/>',
      '<path d="M' + (x - rx) + ' ' + y + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (x + rx) + ' ' + y + 'A' + rx + ' ' + ry * .82 + ' 0 0 0 ' + (x - rx) + ' ' + y + 'Z" fill="#B9483F" opacity=".36"/>' +
      '<g transform="translate(' + x + ' ' + (y + 4) + ') scale(1 ' + flatness.toFixed(3) + ') rotate(' + f(spin * 40) + ') scale(' + (rx / 244).toFixed(3) + ')">' + many([[205, 10, 95], [205, 150, 60], [205, 250, 70], [150, 60, 100], [150, 215, 90], [96, 330, 110], [96, 130, 120], [44, 20, 200]], function (w) { var A = w[1] * Math.PI / 180, B = (w[1] + w[2]) * Math.PI / 180, d = 'M' + f(Math.cos(A) * w[0]) + ' ' + f(Math.sin(A) * w[0]) + 'A' + w[0] + ' ' + w[0] + ' 0 ' + (w[2] > 180 ? 1 : 0) + ' 1 ' + f(Math.cos(B) * w[0] * .93) + ' ' + f(Math.sin(B) * w[0] * .93); return line(d, 16, '#C95A4E', ' opacity=".3" transform="translate(0 15)"') + line(d, 14, '#FBB9AA', ' opacity=".7"'); }) + '</g>' +
      '<g class="csv-bits">' + many(S.bits || BITS, function (b, i) { var a = b[1] + spin * (1.1 - b[0] * .35), k = rx / 250; return at(f(x + Math.cos(a) * b[0] * (rx - 24)), f(y + 3 + Math.sin(a) * b[0] * (ry - 16)), 0, '<g class="csv-bob" style="animation-delay:-' + f(i * .7) + 's">' + (b[2] > 1 && S.bitArt ? at(0, 0, 0, S.bitArt[b[2]](i), k * .95) : b[2] ? herb(k * .95, i * 47) : tomato(k * .95, (i * 53) % 60 - 30)) + '</g>'); }) + '</g>' +
      (S.heat ? '<g>' + many([[-.7, -.1, 13], [-.27, .3, 17], [.2, -.5, 12], [.42, .5, 17], [.7, -.05, 13], [.02, .72, 14]], function (b, i) { var r = b[2] * (S.heat === 2 ? 1.45 : 1); return at(f(x + b[0] * rx), f(y + b[1] * ry), 0, '<g class="csv-bubble" style="animation-delay:-' + f(i * .47) + 's">' + shape('M' + -r + ' 0A' + r + ' ' + r * .92 + ' 0 0 1 ' + r + ' 0Q0 ' + r * .5 + ' ' + -r + ' 0Z', '#F7A08E', 3) + shine('M' + f(-r * .5) + ' ' + f(-r * .3) + 'Q' + f(-r * .3) + ' ' + f(-r * .62) + ' 0 ' + f(-r * .64), 3, .9) + '</g>'); }) + '</g>' : ''));
  }
  function pot(x, y, rx, ry, h, c, inner, small) { // c: light, dark, rim, handle. h: from the middle of the opening to the bottom. inner: what is in it
    var L = x - rx + 12, R = x + rx - 12, B = y + h, r = Math.min(120, h * .32);
    function handle(k) { if (small) return line('M' + (x + k * (rx - 14)) + ' ' + (y + 74) + 'h' + k * 18 + 'q' + k * 22 + ' 0 ' + k * 22 + ' 27t' + -k * 22 + ' 27h' + -k * 18, 30) + line('M' + (x + k * (rx - 14)) + ' ' + (y + 74) + 'h' + k * 18 + 'q' + k * 22 + ' 0 ' + k * 22 + ' 27t' + -k * 22 + ' 27h' + -k * 18, 20, c[3]); var X = x + k * (rx - 14), d = 'M' + X + ' ' + (y + 60) + 'h' + k * 30 + 'q' + k * 28 + ' 0 ' + k * 28 + ' 30t' + -k * 28 + ' 30h' + -k * 30; return line(d, 34) + line(d, 24, c[3]) + line('M' + (X + k * 12) + ' ' + (y + 55) + 'h' + k * 20, 5, WHITE, ' opacity=".7"'); }
    return handle(-1) + handle(1) +
      solid('M' + L + ' ' + y + 'V' + (B - r) + 'Q' + L + ' ' + B + ' ' + (L + r * 1.15) + ' ' + B + 'H' + (R - r * 1.15) + 'Q' + R + ' ' + B + ' ' + R + ' ' + (B - r) + 'V' + y + 'Z', c[0], flat('M' + (R - 66) + ' ' + y + 'H' + (R + 8) + 'V' + (B + 8) + 'H' + (R - 190) + 'Q' + (R - 40) + ' ' + (B - 90) + ' ' + (R - 66) + ' ' + y + 'Z', c[1]) + flat('M' + (L - 8) + ' ' + (B - 46) + 'Q' + x + ' ' + (B + 14) + ' ' + (R + 8) + ' ' + (B - 46) + 'V' + (B + 10) + 'H' + (L - 8) + 'Z', c[1], .75) + '<path d="M' + (L - 4) + ' ' + (y + 12) + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (R + 4) + ' ' + (y + 12) + '" fill="none" stroke="' + c[1] + '" stroke-width="20" opacity=".7"/>' + shine('M' + (L + 24) + ' ' + (y + h * .42) + 'V' + (y + h * .64), 11, .7)) +
      oval(x, y, rx, ry, c[2], 5) + oval(x, y + 6, rx - 32, ry - 18, c[1], 4) + inner + '<path d="M' + (x - rx * .86) + ' ' + f(y + ry * .43) + 'A' + (rx - 14) + ' ' + (ry - 8) + ' 0 0 0 ' + f(x - rx * .2) + ' ' + f(y + ry * .91) + '" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".85"/>';
  }
  function dial(x, y, r, t, n, step) { // a taste dial. n from 1 to 5, nothing: not tasted yet. The scale gets thicker from little to much
    step = step || 34;
    function band(a, b, c, pad) { var o = [], i = [], k, g, w; pad = pad || 0; for (k = 0; k <= 16; k++) { g = (a + (b - a) * k / 16); w = r * (.07 + .27 * (g + 86) / 172) + pad; g = (g - 90) * Math.PI / 180; o.push(f(Math.cos(g) * (r * .78 + pad)) + ' ' + f(Math.sin(g) * (r * .78 + pad))); i.unshift(f(Math.cos(g) * (r * .78 - w)) + ' ' + f(Math.sin(g) * (r * .78 - w))); } return 'M' + o.concat(i).join('L') + 'Z'; }
    var right = n === 3;
    return '<g data-meter="' + t[0] + '"' + (n ? ' data-n="' + n + '"' : '') + ' role="img" aria-label="' + t[1] + (n ? ': ' + ['', 'too little', 'too little', 'just right', 'too much', 'too much'][Math.round(n)] : ': not tasted yet') + '" transform="translate(' + x + ' ' + y + ')">' +
      dot(0, 5, r, INK, 0).replace('/>', ' opacity=".18"/>') + dot(0, 0, r, right ? '#E4F7EA' : PAPER, 5) + '<g transform="translate(0 ' + r * .1 + ')">' + shape(band(-86, 86), n ? t[2] : '#E6E0F1', 3.6) + shape(band(-17, 17, 0, right ? 4 : 1.5), n ? '#7FD3A0' : '#CDEBD8', 3.6) +
      (n ? '<g class="csv-needle" transform="rotate(' + (n - 3) * step + ')">' + shape('M-6 0L-2 ' + f(-r * .66) + 'Q0 ' + f(-r * .72) + ' 2 ' + f(-r * .66) + 'L6 0Z', INK, 4) + '</g>' + dot(0, 0, 11, t[2], 4) : words(0, 8, r * .62, '?')) + '</g>' + words(0, r * .67, r * .49, t[1]) + '</g>';
  }
  function knob(x, y, r, turn) { return dot(x, y + 6, r, INK, 0).replace('/>', ' opacity=".18"/>') + dot(x, y, r, '#FFF6DC', 5) + inside('<circle cx="' + x + '" cy="' + y + '" r="' + (r - 2) + '"/>', '<circle cx="' + (x - r * .22) + '" cy="' + (y - r * .22) + '" r="' + r + '" fill="none" stroke="#E6CF9C" stroke-width="' + r * .3 + '"/>') + '<g class="csv-turn" transform="rotate(' + turn + ' ' + x + ' ' + y + ')">' + box(x - 9, y - r * .86, 18, r * 1.72, 9, WHITE, 4) + line('M' + x + ' ' + (y - r * .6) + 'v' + r * .34, 6, '#F2788B') + '</g>'; }
  function woodSpoon() { // 0,0 is where it goes into the soup
    return line('M0 0L74 -214', 25) + line('M0 0L74 -214', 15, '#EBC79C') + line('M5 -34L69 -219', 4, '#FFF0D8', ' opacity=".9"') + flat('M-26 6C-20 -14 18 -18 30 2C20 16 -14 18 -26 6Z', 'var(--soup, #EE7C69)') + line('M-27 6Q0 -14 31 3', 4, '#FFD0C4');
  }
  function tastingSpoon(full) { // 0,0 is the hand, the bowl points up
    return line('M0 34V-66', 14) + line('M0 34V-66', 6, '#C9D3E4') + solid('M0 -126C17 -126 22 -108 19 -92Q14 -70 0 -68T-19 -92C-22 -108 -17 -126 0 -126Z', '#E4EAF3', flat('M6 -128H26V-66H2Q18 -92 6 -128Z', '#B9C5D9'), 4) + (full ? oval(0, -98, 12, 18, 'var(--soup, #EE7C69)', 3) : shine('M-10 -100Q-10 -112 -4 -117', 4, .95));
  }
  function ladle(full) { // 0,0 is the hook. Not in this picture any more
    return line('M0 10V150', 19) + line('M0 10V150', 10, '#8FB1EE') + line('M-2 24V70', 3.4, '#DDE8FC') + line('M0 12C-16 6 -14 -14 0 -14S15 0 9 8', 8) + line('M0 12C-16 6 -14 -14 0 -14S15 0 9 8', 0.1) +
      solid('M-52 158H52C52 200 30 222 0 222S-52 200 -52 158Z', '#D5DEEB', flat('M22 150H60V226H-8Q30 206 22 150Z', '#A9B6C9') + shine('M-37 176Q-34 194 -22 205', 6, .95)) + oval(0, 158, 52, 13, '#F4F7FB') + (full ? oval(0, 159, 42, 8, 'var(--soup, #EE7C69)', 3) : oval(0, 160, 42, 7, '#BAC6D8', 0));
  }
  function scoop() { // the wooden spoon tips soup into the bowl. 0,0 is the middle of the bowl
    return line('M58 -88L128 -122', 24) + line('M58 -88L128 -122', 14, '#EBC79C') + line('M66 -96L122 -124', 3.6, '#FFF0D8', ' opacity=".9"') + line('M6 -66Q-6 -52 -4 -32', 22) + line('M6 -66Q-6 -52 -4 -30', 13, 'var(--soup, #EE7C69)') +
      at(34, -76, -28, solid('M-42 -10C-38 20 26 26 42 -4C44 -12 38 -16 30 -16H-32Q-42 -18 -42 -10Z', '#F0CFA4', flat('M-44 6Q0 16 44 -8V24H-44Z', '#D9AF7E')) + oval(-2, -13, 38, 9, 'var(--soup, #EE7C69)'));
  }
  function plant(left) { // a basil plant, 0,0 is its foot. left: how many leaves can still be picked, 0 to 5
    var L = [[0, -128, 0, 1], [-30, -112, -48, .92], [30, -112, 48, .92], [-36, -82, -82, .86], [36, -82, 82, .86]];
    return many(L, function (l, i) { return line('M0 -52Q0 ' + (l[1] + 22) + ' ' + l[0] * .5 + ' ' + (l[1] + 20), 8); }) + line('M0 -52V-106M0 -62Q-4 -84 -20 -86M0 -62Q4 -84 20 -86', 3.6, '#74BF8B') +
      at(-14, -58, -70, leaf_(), .62) + at(14, -58, 70, leaf_(), .62) + many(L, function (l, i) { return i < left ? '<g class="csv-leaf">' + at(l[0] * .5, l[1] + 22, l[2], leaf_(), l[3]) + '</g>' : ''; }) +
      solid('M-36 -50H36L28 0H-28Z', '#B9A8E6', flat('M10 -52H40L32 4H4Z', '#9C89D3') + shine('M-23 -30L-19 -10', 4.5, .7)) + box(-42, -62, 84, 20, 7, '#D9CEF5', 4.5);
  }
  function leaf_() { return solid('M0 0C-22 -8 -26 -32 0 -56C26 -32 22 -8 0 0Z', '#93D6A2', flat('M0 0C22 -8 26 -32 0 -56Z', '#74BF8B') + line('M0 -4V-42M0 -15L-10 -24M0 -15L10 -24M0 -28L-8 -36M0 -28L8 -36', 2.3, '#4F9F70'), 4); }
  function bowl(c, d, full) { return solid('M-62 -36H62C60 2 36 26 22 28V36H-22V28C-36 26 -60 2 -62 -36Z', c, flat('M22 -40H68V40H0Q32 10 22 -40Z', d) + shine('M-46 -14Q-42 2 -32 11', 6, .85)) + oval(0, -36, 62, 15, PAPER) + (full ? oval(0, -35, 50, 9.5, 'var(--soup, #EE7C69)', 3) + at(-14, -36, 0, herb(.62, -14)) + at(16, -33, 0, tomato(.55, 10)) : oval(0, -34, 50, 9, '#E3DDF0', 0)); }
  function stool(x, y) { // a step stool, x and y: the middle of the top
    return '<ellipse cx="' + x + '" cy="886" rx="124" ry="8" fill="' + INK + '" opacity=".14"/>' + many([-1, 1], function (k) { return line('M' + (x + k * 72) + ' ' + (y + 14) + 'L' + (x + k * 96) + ' 878', 25) + line('M' + (x + k * 72) + ' ' + (y + 14) + 'L' + (x + k * 96) + ' 878', 15, '#F59A90'); }) + box(x - 98, y + 116, 196, 28, 12, '#FBC7BE') + box(x - 104, y - 6, 208, 30, 13, '#FBC7BE') + shine('M' + (x - 84) + ' ' + (y + 5) + 'h60', 4.5, .8);
  }
  function paloma(o) { return root.KidventureKids.draw('cookPaloma', o); }
  function arrow(x, y, k, r) { return dot(x, y, r, WHITE, 4.5) + line('M' + (x - 6 * k) + ' ' + (y - 14) + 'L' + (x + 8 * k) + ' ' + y + 'L' + (x - 6 * k) + ' ' + (y + 14), 8); }

  // ---- THE PICTURE, from back to front
  var G = {
    room: function () { // a calm lilac wall, a little floor at the right side
      return '<rect width="1200" height="900" fill="#E8E2F8"/>' + many(range(7), function (r) { return many(range(9), function (c) { var o = (r * 5 + c * 3) % 11, x = -70 + c * 150 + (r % 2) * 75, y = 8 + r * 118; return box(x + 5, y + 5, 140, 108, 16, o === 2 ? '#E5DDF8' : o === 7 ? '#F3EFFD' : '#ECE7FA', 0); }); }) +
        '<rect y="806" width="1200" height="94" fill="#BFE3D6"/><rect y="806" width="1200" height="14" fill="#A3D0C0"/>' + line('M0 806H1200') + line('M880 860H930M1096 846H1150M1010 880H1066', 5, '#A3D0C0');
    },
    herb: function (S) { var p = SPOTS.herb, L = SPOTS.shelf.x, W = SPOTS.shelf.w; // a leaf falls into the soup when it is tapped
      return '<rect x="' + (L + 8) + '" y="' + (p.y + 26) + '" width="' + (W - 16) + '" height="10" rx="5" fill="' + INK + '" opacity=".12"/>' + box(L, p.y, W, 26, 11, '#FFFDF8') + flat('M' + (L + 4) + ' ' + (p.y + 16) + 'H' + (L + W - 4) + 'Q' + (L + W - 5) + ' ' + (p.y + 24) + ' ' + (L + W - 13) + ' ' + (p.y + 24) + 'H' + (L + 13) + 'Q' + (L + 5) + ' ' + (p.y + 24) + ' ' + (L + 4) + ' ' + (p.y + 16) + 'Z', '#E6DFF3') +
        tap('data-tap="herb"', 'The basil plant. Pick a leaf for the soup', '<rect x="' + (p.x - p.w / 2) + '" y="' + (p.y - p.h - 14) + '" width="' + p.w + '" height="' + (p.h + 38) + '" fill="transparent"/><g class="csv-lift">' + at(p.x, p.y, 0, plant(S.leaves === undefined ? 5 : S.leaves), .84) + '</g>'); },
    ladle: function (S) { var p = S.bowl || SPOTS.serve.bowl; // the place for serving: the empty bowl. (The group kept its old name)
      if (S.served) return '';
      return tap('data-tap="serve"', S.ok ? 'Fill the bowl with soup and serve it' : 'The empty bowl. The soup is not ready yet', '<rect x="' + (p[0] - 72) + '" y="' + (p[1] - 66) + '" width="144" height="104" fill="transparent"/>' +
        (S.ok && !S.bowl ? '<g class="csv-ask">' + many([[-60, -62, -40], [0, -78, 0], [60, -62, 40]], function (r) { return at(p[0] + r[0], p[1] + r[1], r[2], box(-5, -14, 10, 26, 5, '#FFE07A', 3.6)); }) + '</g>' : '') + '<g class="csv-lift">' + at(p[0], p[1], 0, bowl('#8FB1EE', '#6F92D8', S.full), .94) + '</g>', S.ok ? 'is-ready' : ''); },
    person: function (S) { var p = SPOTS.person, t = S.taste || 'hold', up = S.served || t === 'mouth', art = paloma({ mood: S.mood || (S.served ? 'happy' : 'worried'), arms: up ? 'cheer' : 'raise', markAt: [98, -112] });
      if (t === 'dip' && !S.served) { var h = SPOTS.tasteSpoon.dip, x = f((h[0] - p.x) / p.k), y = f((h[1] - p.y) / p.k), d = 'M38 88Q92 92 ' + x + ' ' + y; art = art.replace(/<g class="kid-arm-right">[\s\S]*?<\/g>/, '<g class="kid-arm-right"><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="28"/>' + line(d, 20, '#F59A90') + '</g>'); } // the arm reaches over the edge of the pot
      return stool(p.x, p.y + 198 * p.k) + at(p.x, p.y, 0, art, p.k); },
    stove: function (S) { var k = SPOTS.knob, X = k.x, L = 322, R = 806;
      return many([L + 24, R - 104], function (x) { return shape('M' + x + ' 866h80v18q0 8 -8 8h-64q-8 0 -8 -8Z', '#7D6E99'); }) +
        solid('M' + L + ' 750H' + R + 'V850Q' + R + ' 872 ' + (R - 22) + ' 872H' + (L + 22) + 'Q' + L + ' 872 ' + L + ' 850Z', '#F7F5FD', flat('M' + (R - 50) + ' 746H' + (R + 8) + 'V880H' + (R - 84) + 'Q' + (R - 46) + ' 850 ' + (R - 50) + ' 746Z', '#DAD3EC') + '<rect x="' + (L - 6) + '" y="750" width="' + (R - L + 12) + '" height="15" fill="#CFC6E6"/>') + box(L - 10, 728, R - L + 20, 30, 14, '#FFFFFF') + line('M' + (L + 14) + ' 740h110', 4.5, '#DAD3EC') +
        oval(X, 728, 196, 11, '#8E82AB') + (S.heat ? (S.heat === 2 ? flames(X, 726, 8, 46, 1.2) : flames(X, 726, 7, 40, .62)) : many(range(8), function (i) { return dot(X - 140 + i * 40, 726, 4, INK, 0); })) +
        many([[X - 170, 1], [X + 170, -1]], function (g) { var d = 'M' + g[0] + ' 732V704h' + g[1] * 34; return line(d, 15) + line(d, 6, '#A99DC4'); }) +
        tap('data-heat="1"', 'Low flame', '<rect x="' + (k.low[0] - 56) + '" y="770" width="106" height="98" fill="transparent"/>' + at(k.low[0], k.low[1], 0, flame(.72)) + (S.heat === 1 ? line('M' + (k.low[0] - 18) + ' 860h36', 7, '#F2788B') : '')) +
        tap('data-heat="2"', 'High flame', '<rect x="' + (k.high[0] - 50) + '" y="764" width="106" height="104" fill="transparent"/>' + at(k.high[0], k.high[1], 0, flame(1.16)) + (S.heat === 2 ? line('M' + (k.high[0] - 18) + ' 862h36', 7, '#F2788B') : '')) +
        tap('data-heat="next"', 'The knob for the flame', '<circle cx="' + k.x + '" cy="' + k.y + '" r="56" fill="transparent"/>' + (S.heat ? '' : '<circle class="csv-ask" cx="' + k.x + '" cy="' + k.y + '" r="51" fill="#FFE07A"/>') + knob(k.x, k.y, k.r, k.turn[S.heat || 0])); },
    pot: function (S) { var p = SPOTS.pot, s = SPOTS.soup; return pot(p.x, p.y, p.rx, p.ry, p.h, ['#86D0CB', '#5FB3AF', '#D3F1EC', '#5FB3AF'], soup(s.x, s.y, s.rx, s.ry, S), true); },
    meters: function (S) { var m = SPOTS.meters; return many(TASTES, function (t) { return dial(m[t[0]][0], m[t[0]][1], m.r, t, S.known ? S[t[0]] || 3 : 0, m.step); }); },
    fall: function () { return ''; }, // empty place: what falls into the soup
    spoon: function (S) { var p = S.scoop ? SPOTS.serve.over : S.stir || [SPOTS.stir.x, SPOTS.stir.y]; return at(p[0], p[1], 0, S.scoop ? scoop() : woodSpoon(), S.scoop ? 1 : .8); },
    steam: function (S) { return S.heat ? steam(450, 300, S.heat === 2 ? 1.25 : .95) : ''; },
    taste: function (S) { var h = '<circle cx="0" cy="0" r="14.500" fill="#D9A074" stroke="' + INK + '" stroke-width="4.5"/>'; // the tasting spoon, or the bowl when it is served. The hands lie on top
      if (S.served) return at(SPOTS.serve.hand[0], SPOTS.serve.hand[1], 0, bowl('#8FB1EE', '#6F92D8', true) + at(-55, -38, 0, h, 1.2) + at(55, -38, 0, h, 1.2), 1.06);
      var t = S.taste || 'hold', p = SPOTS.tasteSpoon[t]; return tap('data-tap="taste"', 'Taste the soup', '<rect x="' + (p[0] - 52) + '" y="' + (p[1] - 150) + '" width="104" height="200" fill="transparent"/><g class="csv-lift">' + at(p[0], p[1], p[2], at(0, t === 'mouth' ? 44 : 0, 0, tastingSpoon(t === 'mouth')), 1.12) + at(p[0], p[1], 0, h, 1.25) + '</g>'); },
    cart: function () { // the cart stays, only the three things on it change
      var c = '#FFD977', d = '#EDBB4B', P = [868, 1158];
      return '<ellipse cx="1013" cy="884" rx="176" ry="9" fill="' + INK + '" opacity=".16"/><rect x="868" y="110" width="290" height="700" fill="#F8F5FF"/>' + many([[908, 1], [1118, 1]], function (w) { return dot(w[0], 860, 25, '#6F608C') + dot(w[0], 860, 9, '#D5DEEB', 4); }) +
        many(P, function (x) { return line('M' + x + ' 96V822', 23) + line('M' + x + ' 96V822', 13, c) + line('M' + (x - 3) + ' 180V800', 3.4, '#FFF3C8'); }) + box(856, 806, 314, 30, 13, c) + flat('M862 822H1164V826Q1164 832 1156 832H870Q862 832 862 826Z', d) +
        many(SPOTS.boards, function (y) { return box(848, y, 330, 50, 14, '#FFFDF8') + flat('M852 ' + (y + 38) + 'H1174Q1174 ' + (y + 48) + ' 1164 ' + (y + 48) + 'H862Q852 ' + (y + 48) + ' 852 ' + (y + 38) + 'Z', '#E6DFF3'); }); },
    items: function (S) { var g = GROUPS[S.group || 0];
      return inside('<rect x="851" y="140" width="324" height="690"/>', '<g class="csv-slide" data-swipe>' + many(g.items, function (it, i) { var p = SPOTS.items[i], b = SPOTS.boards[i];
        return tap('data-take="' + it[0] + '" data-group="' + g.id + '"', it[1] + '. It ' + g.says, '<rect x="874" y="' + (b - 160) + '" width="280" height="208" fill="transparent"/><ellipse cx="1013" cy="' + (b - 1) + '" rx="74" ry="6" fill="' + INK + '" opacity=".16"/><g class="csv-lift"' + (S.gone && S.gone[it[0]] ? ' opacity=".35"' : '') + '>' + food(it[0], p[0], p[1] + (ON[it[0]] || 0), 1.09) + '</g>' + words(1013, b + 35, 35, it[1])); }) + '</g>'); },
    sign: function (S) { var n = S.group || 0; // turn to the next three things
      return box(848, 40, 330, 98, 34, '#F8BBD5') + flat('M854 112H1172Q1164 134 1144 134H882Q862 134 854 112Z', '#E796BA', .7) + words(1013, 92, n === 1 ? 37 : 42, GROUPS[n].word) + many(GROUPS, function (g, i) { return i === n ? dot(971 + i * 28, 115, 8, '#FFE07A', 4) : dot(971 + i * 28, 115, 6, WHITE, 3.4); }) +
        tap('data-tap="prev"', 'The three things before', '<rect x="842" y="34" width="92" height="102" fill="transparent"/><g class="csv-lift">' + arrow(SPOTS.prev[0], SPOTS.prev[1], -1, 27) + '</g>') + tap('data-tap="nextshelf"', 'The next three things', '<rect x="1092" y="34" width="92" height="102" fill="transparent"/><g class="csv-lift">' + arrow(SPOTS.next[0], SPOTS.next[1], 1, 27) + '</g>'); }
  };
  var ON = { carrots: -9, corn: 9, coconut: 7 }; // how far a thing moves down so that it stands on its tray
  var NAMES = ['room', 'cart', 'items', 'sign', 'herb', 'person', 'stove', 'pot', 'meters', 'fall', 'steam', 'ladle', 'spoon', 'taste'];
  var CSS = '.csv-tap{cursor:pointer;outline:none}.csv-tap:focus-visible>rect:first-child,.csv-tap:focus-visible>circle:first-child{stroke:#514168;stroke-width:4;rx:18px}.csv-lift{transform-box:fill-box;transform-origin:50% 100%;transition:transform .18s cubic-bezier(.2,.8,.2,1)}@media (hover:hover){.csv-tap:hover .csv-lift{transform:scale(1.05)}}.csv-tap:active .csv-lift{transform:scale(.97)}' +
    '@media (prefers-reduced-motion:no-preference){.csv-steam{animation:csv-steam 3.4s ease-in-out infinite}.csv-bob{animation:csv-bob 3s ease-in-out infinite}.csv-flame{animation:csv-flick .9s ease-in-out infinite alternate}.csv-bubble{animation:csv-pop 2.6s ease-out infinite}.csv-ask{animation:csv-ask 1.3s ease-in-out infinite}}' +
    '@keyframes csv-steam{0%,100%{opacity:.9}50%{transform:translateY(-12px);opacity:.4}}@keyframes csv-bob{50%{transform:translateY(4px)}}@keyframes csv-flick{to{transform:scale(.94,.86)}}@keyframes csv-pop{0%{transform:scale(.2);opacity:0}30%,75%{transform:none;opacity:1}100%{transform:scale(1.15);opacity:0}}@keyframes csv-ask{50%{opacity:.35}}';
  function group(n, S) { return G[n](S || {}); }
  function draw(S) { return '<style>' + CSS + '</style>' + many(NAMES, function (n) { return '<g data-soup="' + n + '"' + (n === 'spoon' || n === 'fall' || n === 'steam' ? ' pointer-events="none"' : '') + '>' + group(n, S) + '</g>'; }); }
  root.ChefSoupView = { draw: draw, group: group, names: NAMES, spots: SPOTS, groups: GROUPS, on: ON, css: CSS,
    parts: { pot: pot, soup: soup, dial: dial, knob: knob, flames: flames, flame: flame, steam: steam, ladle: ladle, plant: plant, scoop: scoop, woodSpoon: woodSpoon, tastingSpoon: tastingSpoon, bowl: bowl, food: food, paloma: paloma, arrow: arrow, inside: inside, tastes: TASTES, tomato: tomato, herb: herb } };
})(window);

// Career Quest: the CHEF job. New pictures for the ice cream truck: a quiet place at the lake, the big truck, the props in front and the room inside.
// Needs ChefKitchen.tools (career-scenes-chef.js). Every function gives SVG for a 1200 x 900 scene. See the sizes above each function.
(function (root) {
  var T = root.ChefKitchen.tools, shape = T.shape, line = T.line, flat = T.flat, dot = T.dot, oval = T.oval, box = T.box, at = T.at, words = T.words, many = T.many, range = T.range, solid = T.solid, shine = T.shine, leaf = T.leaf;
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDFB', PINK = '#F9B2CA', ROSE = '#EC94B4', MINT = '#9FE0D2', TEAL = '#6FC9BE', LILAC = '#CDBDF2', PLUM = '#A995E0', BLUE = '#9DBDF5', DEEP = '#7C9FE6', LEMON = '#FFE58F', RED = '#EC5F74', GREEN = '#92D6A0', FOREST = '#6CBB8B', STEEL = '#DCE3F0', GREY = '#B8C2D8', LEATHER = '#F2C48D';
  var n = 0;
  function uid() { return 'cta-' + (++n); }
  function rect(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function shadow(x, y, rx, ry, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + (ry || 10) + '" fill="' + INK + '" opacity="' + (o || .14) + '"/>'; }
  function within(form, art) { var id = uid(); return '<clipPath id="' + id + '">' + form + '</clipPath><g clip-path="url(#' + id + ')">' + art + '</g>'; }
  function fade(stops, use) { var id = uid(); return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + many(stops, function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }) + '</linearGradient>' + use('url(#' + id + ')'); }
  function curve(x0, x1, step, y, h) { var d = 'M' + x0 + ' ' + y, x; for (x = x0; x < x1; x += step) d += 'q' + step / 4 + ' ' + -h + ' ' + step / 2 + ' 0t' + step / 2 + ' 0'; return d; } // a wavy line

  // ---- LITTLE THINGS
  function bloom(x, y, s, c, m) { return at(x, y, 0, many([0, 72, 144, 216, 288], function (r) { return at(0, 0, r, dot(0, -8.4, 6.8, c, 3)); }) + dot(0, 0, 5, m || LEMON, 3), s); }
  function bulb(x, y, i, s) { return at(x, y, 0, '<circle class="cr-glow" style="animation-delay:-' + (i % 5) * .5 + 's" cx="0" cy="11" r="17" fill="#FFF0A8" opacity=".5"/>' + box(-5, -4, 10, 8, 2.5, '#8A7AA5', 2.8) + dot(0, 11, 8, '#FFEB9C', 3.2), s || 1); }
  function scoopShape(x, y, r, c, d) { var a = r / 40; return at(x, y, 0, solid('M-42 8C-50 -30 -26 -46 0 -46C28 -46 50 -30 42 8Q32 19 22 9Q10 21 0 9Q-12 21 -22 9Q-32 19 -42 8Z', c, flat('M14 -50C38 -24 30 4 8 20H60V-50Z', d) + shine('M-30 -10Q-27 -28 -12 -35', 6, .9), 4.6), a); }
  function wafer(w, h, s) { return solid('M' + -w + ' ' + -h + 'H' + w + 'L6 -5Q0 3 -6 -5Z', LEATHER, flat('M8 ' + (-h - 4) + 'H' + (w + 6) + 'L4 6H-4Z', '#DCA36A') + line('M' + -w + ' ' + -h * .72 + 'L18 -8M' + -w * .5 + ' ' + -h + 'L' + w * .7 + ' ' + -h * .42 + 'M' + w + ' ' + -h * .72 + 'L-18 -8M' + w * .5 + ' ' + -h + 'L' + -w * .7 + ' ' + -h * .42, 3, '#C48A50'), s); }
  function popsicle(c, d, s) { return at(0, 0, 0, solid('M-8 20H8V56Q8 64 0 64T-8 56Z', '#F2CF9F', rect(1, 18, 12, 50, '#D9AB72'), 4) + solid('M-29 -26Q-29 -58 0 -58T29 -26V22Q29 32 19 32H-19Q-29 32 -29 22Z', c, flat('M-34 4Q-16 -8 0 4T34 4V40H-34Z', d) + rect(15, -60, 20, 100, INK, .08) + shine('M-17 -8V-26Q-16 -38 -8 -42', 6, .85), 4.6), s); }
  // jars and cups: 0,0 is the middle of the bottom, about 60 high
  function jar(kind) {
    var f = { sprinkles: many(range(16), function (i) { return at(-17 + (i * 11 % 36), -8 - Math.floor(i / 4) * 9, i * 53, line('M-3 0H3', 5.4, [RED, DEEP, TEAL, '#F4B93E', PLUM][i % 5])); }), wafers: many([-14, 0, 14], function (x, i) { return at(x, -12, x * .9, box(-6, -56 + i % 2 * 6, 12, 58, 5, LEATHER, 3) + line('M-2 -46V-6', 2.4, '#C48A50')); }), marsh: many(range(9), function (i) { return at(-16 + i % 3 * 16, -8 - Math.floor(i / 3) * 13, i * 31, box(-6, -5, 12, 10, 4, [PAPER, '#FBC9DA', '#CFE3FB'][i % 3], 2.6)); }), cherries: many(range(8), function (i) { return dot(-15 + i % 3 * 15 + (i > 5 ? 7 : 0), -9 - Math.floor(i / 3) * 13, 7, RED, 2.8); }) }[kind];
    if (kind === 'wafers') return f + solid('M-26 -40H26V-8Q26 0 18 0H-18Q-26 0 -26 -8Z', '#DDF1FB', rect(8, -50, 20, 60, INK, .07) + shine('M-16 -32V-14', 5, .95), 4);
    return solid('M-26 -40Q-26 -48 -18 -48H18Q26 -48 26 -40V-8Q26 0 18 0H-18Q-26 0 -26 -8Z', '#EAF7FE', f + rect(12, -56, 16, 60, INK, .08) + shine('M-17 -38V-22', 5, .95), 4) + box(-22, -60, 44, 13, 5, { sprinkles: '#F7A5C2', marsh: MINT, cherries: LEMON }[kind], 4);
  }
  function cupTower(c, d, k) { return many(range(k).reverse(), function (i) { var y = -i * 12; return solid('M-20 ' + (y - 34) + 'H20L15 ' + y + 'H-15Z', c, rect(5, y - 40, 20, 44, d) + (i ? '' : rect(-24, -23, 48, 9, PAPER) + shine('M-12 -30V-12', 3.6, .8)), 3.6) + box(-23, y - 39, 46, 8, 4, PAPER, 3.4); }); }
  function potted(c, d, list) { return many([-20, 20], function (r) { return at(0, -24, r, leaf(.78, 0)); }) + many(list, function (p) { return line('M0 -20L' + p[0] + ' ' + p[1], 6.4) + line('M0 -20L' + p[0] + ' ' + p[1], 2.4, FOREST); }) + many(list, function (p) { return bloom(p[0], p[1], 1, p[2], p[3]); }) + solid('M-22 -28H22L17 -3Q16 0 12 0H-12Q-16 0 -17 -3Z', c, rect(4, -30, 24, 34, d), 4) + box(-26, -36, 52, 12, 5, c, 4); }

  // ---- A QUIET PLACE: sky, one pale hill, one ground. No outlines, so the truck and the people stand out
  // A summer day at the lake. Many small things, all in soft colors with thin pale outlines, so the truck stays the star
  function quiet() {
    var SOFT = '#8498AE', FAR = '#A9BCCB';
    function p(d, c, w, k) { return '<path d="' + d + '" fill="' + (c || 'none') + '"' + (w ? ' stroke="' + (k || SOFT) + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"' : '') + '/>'; }
    function r(x, y, w, h, c, q) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q || 0) + '" fill="' + c + '"/>'; }
    function o(x, y, a, b, c, op) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }
    function each(l, f) { return many(l, function (a, i) { return f.apply(null, a.concat(i)); }); }
    function cloud(x, y, k, n) { return '<g class="cta-cloud" style="animation-delay:-' + n + 's">' + at(x, y, 0, p('M-96 30C-128 30 -130 -4 -98 -6C-96 -34 -62 -42 -46 -24C-36 -62 18 -66 28 -28C46 -44 78 -32 76 -6C110 -8 112 30 84 30Z', '#FFFFFF') + p('M-116 14C-114 26 -108 30 -96 30H84C98 30 104 22 103 12C94 20 82 18 74 14C62 24 40 22 32 12C18 24 -10 24 -20 12C-34 22 -58 22 -66 12C-80 22 -104 24 -116 14Z', '#DCEAF8') + p('M-84 -10Q-76 -26 -60 -24M-32 -32Q-20 -50 0 -46', '', 0) + p('M44 -20Q58 -24 64 -10', '', 4, '#EEF5FC'), k) + '</g>'; }
    function fir(x, y, k, c, d) { return at(x, y, 0, r(-3, -8, 6, 10, '#B89C88') + p('M0 -58L13 -36H7L19 -16H-19L-7 -36H-13Z', c) + p('M0 -58L13 -36H7L19 -16H2Z', d) + p('M0 -58L13 -36H7L19 -16H-19L-7 -36H-13Z', '', 2.4, '#7FA898'), k); }
    function tree(x, y, k, c, d) { return at(x, y, 0, p('M-5 -26H5L7 2H-7Z', '#C6A48C', 2.6, '#9A8590') + p('M-36 -46C-48 -70 -28 -92 -10 -86C4 -104 34 -94 32 -74C50 -62 44 -34 22 -32C10 -22 -12 -22 -20 -30C-34 -28 -44 -36 -36 -46Z', c) + p('M32 -74C50 -62 44 -34 22 -32C10 -22 -12 -22 -20 -30C2 -30 26 -42 32 -74Z', d) + p('M-24 -58q6 -8 12 0M-4 -72q6 -8 12 0M6 -50q6 -8 12 0', '', 3, d) + p('M-36 -46C-48 -70 -28 -92 -10 -86C4 -104 34 -94 32 -74C50 -62 44 -34 22 -32C10 -22 -12 -22 -20 -30C-34 -28 -44 -36 -36 -46Z', '', 2.6, '#7FA898'), k); }
    function win(x, y) { return r(x - 5, y - 7, 10, 13, '#FFFDF4', 2) + r(x - 3, y - 5, 6, 9, '#A9D3EC', 1) + r(x - 7, y + 6, 14, 3, '#FFFFFF', 1); }
    function house(x, y, w, h, c, d, roof, dark, more) { // front, shadow side, roof with tiles, chimney, windows
      var a = w / 2; return at(x, y, 0, r(a * .3, -h - 27, 9, 18, '#D9A79A') + r(a * .3 - 2, -h - 29, 13, 5, '#C48F86', 1) + r(-a, -h, w, h, c) + r(a - w * .26, -h, w * .26, h, d) + p('M' + (-a - 6) + ' ' + -h + 'L' + (-a + 7) + ' ' + (-h - 25) + 'H' + (a - 7) + 'L' + (a + 6) + ' ' + -h + 'Z', roof) + p('M' + (a - 20) + ' ' + (-h - 25) + 'H' + (a - 7) + 'L' + (a + 6) + ' ' + -h + 'H' + (a - 12) + 'Z', dark) + p('M' + (-a + 8) + ' ' + (-h - 9) + 'q4 4 8 0t8 0M' + (-a + 14) + ' ' + (-h - 17) + 'q4 4 8 0t8 0', '', 2, dark) + (more || win(-a + 12, -h + 14) + win(a - 13, -h + 14)) + r(-6, -17, 12, 17, '#A98C9E', 4) + '<circle cx="3" cy="-8" r="1.300" fill="#FFF3C4"/>' + p('M' + -a + ' 0V' + -h + 'H' + (-a - 6) + 'L' + (-a + 7) + ' ' + (-h - 25) + 'H' + (a - 7) + 'L' + (a + 6) + ' ' + -h + 'H' + a + 'V0Z', '', 2.4)); }
    function church(x, y) { return at(x, y, 0, r(-13, -86, 26, 86, '#FFF6E6') + r(3, -86, 10, 86, '#EADFD6') + p('M-17 -86L0 -124L17 -86Z', '#8FB6CF') + p('M0 -124L17 -86H4Z', '#7399B8') + p('M0 -124V-136M-5 -131H5', '', 2.6, '#8498AE') + '<circle cx="0" cy="-68" r="8" fill="#FFFFFF" stroke="#8498AE" stroke-width="2.200"/>' + p('M0 -73V-68L4 -66', '', 2, '#8498AE') + p('M-5 -36V-46Q0 -52 5 -46V-36Z', '#A9D3EC', 2) + p('M-13 0V-86H-17L0 -124L17 -86H13V0Z', '', 2.4)); }
    function shine_(x, y, w, k) { return '<g class="cta-wave" style="animation-delay:-' + (x % 7) * .5 + 's">' + p('M' + x + ' ' + y + 'q' + w / 4 + ' -5 ' + w / 2 + ' 0t' + w / 2 + ' 0', '', k || 3, '#F4FBFF') + '</g>'; }
    function flower(x, y, c, k) { return at(x, y, 0, p('M0 0Q-2 -12 0 -21M0 -5Q-9 -7 -11 -14M0 -8Q8 -9 10 -15', '', 3.4, '#86BE8F') + many([0, 72, 144, 216, 288], function (a) { return at(0, -25, a, o(0, -5.4, 3.9, 5.2, c)); }) + o(0, -25, 3, 3, '#FFE9A6'), k || 1); }
    function grass(x, y, k) { return at(x, y, 0, p('M-13 0Q-14 -10 -20 -16Q-9 -12 -7 0Q-6 -16 -2 -24Q2 -14 2 0Q6 -13 14 -18Q9 -8 10 0Z', '#8FCB97'), k || 1); }
    function reeds(x, y, k) { return at(x, y, 0, p('M-14 0Q-15 -26 -22 -42M-4 0V-56M7 0Q9 -28 16 -46M15 0Q18 -16 27 -26', '', 3.4, '#86B98C') + each([[-4, -58, 0], [16, -48, 12], [-22, -44, -12]], function (a, b, c) { return at(a, b, c, r(-3.6, -9, 7.2, 19, '#B58E72', 3.6)); }), k || 1); }
    function duck(x, y, s) { return '<g class="cta-duck">' + at(x, y, 0, '<g transform="scale(' + s + ' 1)">' + o(0, 6, 25, 3.4, '#FFFFFF', .7) + p('M-19 -4Q-23 -13 -17 -12Q-7 -9 3 -10Q2 -25 13 -25Q23 -24 21 -13Q20 4 2 5Q-14 5 -19 -4Z', '#FFFDF6', 2.4) + p('M21 -18L30 -15L21 -12Z', '#F7B46B', 2) + '<circle cx="14.500" cy="-18" r="1.900" fill="#514168"/>' + p('M-9 -5Q-1 1 7 -5', '', 2.2) + '</g>') + '</g>'; }
    function bush(x, y, k, dots) { return at(x, y, 0, p('M-50 0C-60 -20 -42 -34 -28 -28C-24 -50 8 -52 14 -32C30 -42 54 -26 48 0Z', '#9AD0A2') + p('M14 -32C30 -42 54 -26 48 0H-20C8 -2 20 -14 14 -32Z', '#83BF90') + p('M-36 -12q6 -8 12 0M-10 -26q6 -8 12 0M14 -14q6 -8 12 0', '', 3, '#77B286') + each(dots ? [[-28, -18], [-4, -34], [6, -12], [30, -20], [-14, -8]] : [], function (a, b) { return o(a, b, 4.6, 4.6, dots) + o(a - 1, b - 1.2, 1.5, 1.5, '#FFFFFF'); }) + p('M-50 0C-60 -20 -42 -34 -28 -28C-24 -50 8 -52 14 -32C30 -42 54 -26 48 0Z', '', 2.6, '#7FA898'), k); }
    return fade([[0, '#A9D6F6'], [1, '#EAF6FD']], function (u) { return rect(0, 0, 1200, 420, u); }) + cloud(1112, 92, .84, 0) + cloud(92, 84, .7, 6) +
      // two rows of soft hills with a few trees
      p('M0 372Q150 300 330 342Q540 284 740 340Q930 268 1090 326Q1150 312 1200 326V430H0Z', '#D3E9DC') + p('M0 400Q210 356 430 384T850 374Q1030 346 1200 380V430H0Z', '#B9DEC2') + p('M0 400Q210 356 430 384T850 374Q1030 346 1200 380', '', 3, '#D0EBD3') +
      each([[24, 408, .78], [500, 402, .7], [560, 406, .56], [884, 402, .66], [932, 406, .5], [1152, 406, .86]], function (x, y, k, i) { return tree(x, y, k, i % 2 ? '#A9D8AF' : '#9BCFA8', i % 2 ? '#93C79D' : '#86BD97'); }) +
      // the lake
      fade([[0, '#A6D8F0'], [1, '#C9E9F6']], function (u) { return rect(0, 412, 1200, 170, u); }) + p('M0 412H1200', '', 4, '#E6F6FC') + each([[874, 452, 56], [1100, 446, 52], [930, 520, 60], [560, 456, 60], [650, 506, 50], [2, 470, 28]], function (x, y, w) { return shine_(x, y, w, 3.6); }) +
      '<g class="cta-boat">' + at(1030, 490, 0, o(0, 7, 56, 5, '#FFFFFF', .7) + p('M0 -16V-92', '', 4) + p('M-5 -20V-84Q-34 -52 -42 -20Z', '#FFFDF6', 2.8) + p('M5 -20V-80Q28 -50 34 -20Z', '#F9B7C6', 2.8) + p('M-48 -12H46Q38 8 22 8H-26Q-42 6 -48 -12Z', '#8FB0E6', 2.8) + p('M-45 -5H42L39 1H-42Z', '#FFFDF6'), .95) + '</g>' +
      // the shore: one bush, a few flowers and some grass
      p('M0 566Q160 546 330 560T700 554Q860 566 980 554T1200 560V700H0Z', '#B2DFB5') + p('M0 566Q160 546 330 560T700 554Q860 566 980 554T1200 560', '', 5, '#D5EFD0') + bush(1164, 614, .92, '#F9B7C6') +
      each([[882, 620, '#FFFFFF', 1], [908, 610, '#F9B7C6', 1], [1040, 622, '#FFFFFF', 1], [14, 622, '#F9B7C6', 1], [640, 616, '#FFFFFF', 1]], flower) + each([[862, 626], [986, 606], [1068, 624], [700, 618]], function (x, y) { return grass(x, y, 1); }) +
      // the path
      p('M0 652Q300 632 640 642T1200 630V900H0Z', '#F3EAE0') + p('M0 654Q300 634 640 644T1200 632', '', 7, '#E2D6CE') +
      each([[700, 812, 32], [600, 872, 30], [930, 872, 34], [1172, 790, 24], [246, 860, 28]], function (x, y, w) { return o(x, y, w, w * .3, '#E8DDD5'); }) +
      '<g class="cta-air">' + at(1010, 186, 0, p('M-20 46L-11 74M20 46L11 74', '', 2.4) + p('M-14 73H14L11 95Q0 99 -11 95Z', '#D9B08C', 2.6) + p('M0 -66C46 -66 64 -32 55 -2C48 20 30 36 21 50H-21C-30 36 -48 20 -55 -2C-64 -32 -46 -66 0 -66Z', '#FFF6E2') + p('M0 -66C-46 -66 -64 -32 -55 -2C-48 20 -30 36 -21 50H-12C-20 30 -38 8 -36 -20C-34 -46 -16 -62 0 -66ZM0 -66C46 -66 64 -32 55 -2C48 20 30 36 21 50H12C20 30 38 8 36 -20C34 -46 16 -62 0 -66ZM0 -66C-12 -54 -18 -40 -18 -18C-18 10 -9 32 -5 50H5C9 32 18 10 18 -18C18 -40 12 -54 0 -66Z', '#F7A6B2') + p('M-22 50H22L18 57H-18Z', '#FFE1A0', 2.2) + p('M0 -66C46 -66 64 -32 55 -2C48 20 30 36 21 50H-21C-30 36 -48 20 -55 -2C-64 -32 -46 -66 0 -66Z', '', 2.8), .95) + '</g>';
  }

  // ---- THE TRUCK: x 14 to 832, y 20 to 754
  function wheel(x) { return dot(x, 692, 60, '#6F6390') + dot(x, 692, 40, PAPER) + solid('M' + (x - 40) + ' 692a40 40 0 0 0 80 0a40 40 0 0 1 -80 0Z', '#DAD5EC', '', 1) + dot(x, 692, 40, 'none') + dot(x, 692, 25, LEMON, 4) + many([0, 60, 120, 180, 240, 300], function (r) { return at(x, 692, r, dot(0, -15, 3, INK, 0)); }) + dot(x, 692, 7, PAPER, 3.4) + shine('M' + (x - 49) + ' 678Q' + (x - 42) + ' 656 ' + (x - 24) + ' 647', 6, .4); }
  function coneOnTop() { return at(752, 230, 0, box(-42, -16, 84, 22, 8, STEEL) + wafer(38, 104, 5) + box(-27, -60, 54, 14, 7, PLUM, 4.4) + scoopShape(0, -108, 46, '#A6E6D3', '#84D0BB') + many([[-22, -118, 40], [10, -112, -30], [28, -128, 60], [-6, -136, 10]], function (p) { return at(p[0], p[1], p[2], line('M-3 0H3', 5.4, '#6A4A3A')); }) + scoopShape(2, -162, 38, '#FFFDF6', '#E8E0F4') + many([[-16, -172, 20], [14, -178, -50], [22, -164, 40], [-2, -160, -10], [-20, -156, 70]], function (p, i) { return at(p[0], p[1], p[2], line('M-3.5 0H3.5', 5.4, [RED, DEEP, TEAL, PLUM, '#F4B93E'][i])); }) + dot(4, -205, 14, RED) + shine('M-3 -209Q-1 -214 4 -215', 4, .9) + line('M6 -217Q8 -232 22 -236', 4.5), .88); }
  function sign() {
    return line('M282 234V206M622 234V206', 13) + line('M282 234V206M622 234V206', 5, STEEL) +
      solid('M236 118H400Q408 86 452 86T504 118H668Q688 118 688 138V194Q688 214 668 214H236Q216 214 216 194V138Q216 118 236 118Z', '#7FD3C8', rect(200, 196, 500, 30, '#62BDB2') + flat('M640 80H700V230H616Z', '#62BDB2')) + box(232, 132, 440, 68, 14, PAPER, 4) + words(452, 181, 45, 'Marco’s Ice Cream', '#B8437A') +
      at(452, 128, 0, shape('M0 -5C-16 -18 -11 -31 0 -24C11 -31 16 -18 0 -5Z', '#F28FB0', 3.4)) + shine('M232 130Q234 126 242 126H330', 4, .75);
  }
  function awningOut() { // striped roof over the window, wider at the bottom
    var k = 10, a0 = 296, aw = 484, b0 = 276, bw = 524;
    return many(range(k), function (i) { var a = a0 + aw / k * i, b = a0 + aw / k * (i + 1), c = b0 + bw / k * i, d = b0 + bw / k * (i + 1), q = (bw / k / 2).toFixed(1); return solid('M' + a + ' 268H' + b + 'L' + d + ' 326A' + q + ' 21 0 0 1 ' + c + ' 326Z', i % 2 ? PAPER : '#8DB2F3', flat('M' + c + ' 322H' + d + 'V360H' + c + 'Z', i % 2 ? '#DDE3F6' : '#7396DF') + (i ? '' : shine('M308 280L302 308', 5, .8))); }) + box(286, 257, 504, 18, 9, PAPER) + line('M300 263H420', 4, WHITE);
  }
  function stock() { // the shelf behind Chef Marco
    return rect(296, 326, 480, 240, '#C6EEE3') + many([340, 420, 580, 660, 740], function (x) { return line('M' + x + ' 330V560', 3, '#A9DDCF'); }) + rect(296, 490, 480, 80, '#D9CDF6') + line('M296 490H776', 4) + rect(296, 326, 480, 34, INK, .08) +
      box(310, 438, 108, 13, 5, PAPER, 4) + box(640, 438, 122, 13, 5, PAPER, 4) + at(364, 437, 0, cupTower('#F7A5C2', '#E588A9', 3), .96) + at(700, 437, 0, jar('sprinkles'), 1.04);
  }
  function flowerBox() { var c = ['#F28FB0', PAPER, LEMON, PLUM, PAPER, '#F28FB0', LEMON]; return many(range(8), function (i) { return at(318 + i * 37, 622, i % 2 ? 26 : -26, leaf(.66, 0)); }) + many(range(7), function (i) { return bloom(337 + i * 37, 610 - (i % 2) * 8, 1, c[i], i % 3 === 2 ? '#F28FB0' : '#F9C74F'); }) + solid('M306 618H590L580 654Q578 660 570 660H326Q318 660 316 654Z', '#8FD8CC', rect(280, 642, 320, 30, '#6FC4B7') + shine('M322 628H384', 4, .9)); }
  function lamp(x) { return line('M' + x + ' 238V250', 5) + bulb(x, 252, x, .9); }
  function truck(o) {
    o = o || {};
    var B = 'M44 668V492Q44 456 76 438L126 410L144 300Q154 232 220 232H780Q826 232 826 278V668Q826 690 804 690H66Q44 690 44 668Z', win = '<rect x="296" y="326" width="480" height="230" rx="12"/>';
    var cream = 'M100 220H840V300C826 316 812 304 810 288C806 272 792 276 790 290V320C788 334 770 334 768 320V286C760 270 300 262 288 288V330C286 346 266 346 264 330V292C262 276 246 276 243 292C240 306 222 306 220 292C216 278 202 280 198 296L194 330C190 346 172 342 174 326L178 300C176 288 160 290 158 304C156 322 150 334 134 334H80V220Z';
    return '<g transform="translate(-14 0)">' + shadow(440, 750, 420, 17, .17) + coneOnTop() + sign() +
      solid(B, PINK, rect(36, 634, 800, 60, '#8DB2F3') + rect(36, 664, 800, 40, '#7396DF') + flat(curve(20, 860, 84, 606, 24) + 'V640H20Z', '#8DB2F3') + rect(796, 226, 40, 480, INK, .08) + flat(cream, PAPER) + line(cream, 4) + many([[214, 250, 30], [238, 262, -40], [186, 268, 70], [262, 250, 10], [800, 256, 30], [812, 280, -30], [780, 300, 70], [168, 280, -20]], function (p, i) { return at(p[0], p[1], p[2], line('M-4 0H4', 6, [RED, DEEP, TEAL, '#F4B93E', PLUM][i % 5])); }) + shine('M66 500Q66 474 88 460', 7, .7), 5) +
      within('<path d="' + B + '"/>', line(curve(20, 860, 84, 606, 24), 19) + line(curve(20, 860, 84, 606, 24), 10, PAPER)) + shape(B, 'none', 5) +
      // the driver's door
      line('M276 356V600', 4) + line('M132 412V560Q132 580 120 590', 4) + solid('M150 414L164 344Q168 326 186 326H238Q250 326 250 338V414Q250 422 242 422H158Q149 422 150 414Z', '#CFEAFB', flat('M206 320L168 430H200L238 320Z', WHITE, .75)) + box(222, 452, 32, 13, 6, LEMON, 4) + at(176, 520, 0, scoopShape(0, 0, 26, '#FFFDF6', '#E8E0F4').replace(/stroke-width="7\.\d*"/g, 'stroke-width="4.4"') + at(0, 38, 0, wafer(20, 36, 2.8).replace(/stroke-width="[3-9][\d.]*"/g, 'stroke-width="2.6"')) + dot(0, -29, 6.4, RED, 2.6)) +
      // lights and bumpers
      dot(66, 536, 22, PAPER) + dot(66, 536, 13, LEMON, 3.6) + shine('M58 530Q61 525 66 525', 4, .9) + box(808, 540, 22, 44, 8, RED, 4.4) + box(28, 656, 92, 26, 12, STEEL) + rect(40, 670, 70, 7, GREY) + box(764, 656, 82, 26, 12, STEEL) + rect(776, 670, 58, 7, GREY) +
      // the window
      within(win, stock() + '<g class="cta-chef" transform="translate(14 0)">' + (o.chef || '') + '</g>') + shape('M308 326H764Q776 326 776 338V544Q776 556 764 556H308Q296 556 296 544V338Q296 326 308 326Z', 'none', 5) + '<g class="cta-counter">' + (!o.counter ? '' : '<g transform="translate(14 0)">' + o.counter + '</g>') + '</g>' +
      box(274, 554, 526, 26, 12, PAPER) + line('M292 573H782', 5, '#DCD5EE') + awningOut() + many([320, 408, 496, 584, 672, 760], function (x) { return bulb(x, 345, x, .8); }) +
      wheelHouse(232) + wheelHouse(672) + wheel(232) + wheel(672) + '</g>';
  }
  function wheelHouse(x) { return within('<rect x="' + (x - 90) + '" y="600" width="180" height="90"/>', dot(x, 692, 75, '#6A8AD0')); }

  // The scene in three layers. o.chef: the owl, drawn at places.chef = 486,640 (feet, size .98). o.counter: what stands on the counter (y 556); leave it out for cups and flowers.
  function outside(o) { return { back: quiet(), truck: truck(o), front: '', places: PLACES }; }
  var PLACES = {
    chef: [486, 640, .98], counterY: 556, counterLeft: 354, counterRight: 702,
    // the line stands in front of the back of the truck. Draw the last one first. No bubbles: every wish is told when it is somebody's turn
    line: [[722, 726, .76], [856, 725, .72], [992, 721, .7], [1126, 717, .68]], bubbles: [],
    cooler: [420, 878, 1], boardLeft: [112, 884, 1], truckTap: [260, 256, 526, 324],
    // inside
    guest: [180, 250, 1], wishes: [452, 200, 1], blender: [700, 494, 1]
  };

  // ---- PROPS. 0,0 is the middle of the bottom
  function cooler(open) { // 236 wide, 168 high shut, 262 high open
    var ice = many([[-78, -138, 12], [-44, -146, -14], [-6, -140, 20], [34, -147, -8], [74, -138, 16]], function (p) { return at(p[0], p[1], p[2], solid('M-17 -17H17V17H-17Z', '#DDF2FD', flat('M4 -20H20V20H-4Z', '#B4DAF3') + shine('M-10 -9H-2', 4, 1), 3.6)); });
    return shadow(0, 2, 128, 11, .17) + (open ? solid('M-104 -150L-92 -250Q-90 -262 -78 -262H78Q90 -262 92 -250L104 -150Z', PAPER, flat('M-84 -162L-76 -246H76L84 -162Z', '#D5E9FA') + flat('M34 -270H110V-140H50Z', INK, .06) + shine('M-62 -234H-20', 5, .95)) + box(-98, -152, 196, 20, 6, '#8FC5EA') + many([[-58, '#FBC0D3', '#FFFDF6', -9], [2, '#B9E8D4', '#8B5E4B', 3], [60, '#D8CBF6', '#FFE58F', 10]], function (p) { return at(p[0], -170, p[3], '<g transform="rotate(180)">' + popsicle(p[1], p[2], .86) + '</g>'); }).replace(/rotate\(180\)/g, 'rotate(0)') + ice : '') +
      box(-100, -16, 34, 18, 6, '#7A6D9C', 4) + box(66, -16, 34, 18, 6, '#7A6D9C', 4) + solid('M-110 -128H110L104 -20Q103 -8 91 -8H-91Q-103 -8 -104 -20Z', '#7FD6CC', flat('M66 -134H116V0H54Z', '#62BFB4') + rect(-120, -42, 240, 13, PAPER) + rect(-120, -27, 240, 30, '#62BFB4') + shine('M-92 -108V-72', 6, .85), 5) +
      (open ? box(-116, -138, 232, 18, 9, PAPER) : solid('M-116 -128V-146Q-116 -166 -96 -166H96Q116 -166 116 -146V-128Z', PAPER, rect(-120, -138, 240, 14, '#DAD5EC') + flat('M74 -170H120V-120H66Z', '#E9E5F5') + shine('M-94 -152H-44', 5, 1), 5) + solid('M-34 -166Q-34 -184 -18 -184H18Q34 -184 34 -166H20Q20 -172 14 -172H-14Q-20 -172 -20 -166Z', '#F28FB0', '', 4.4)) +
      box(-122, -104, 16, 34, 7, '#F28FB0', 4) + box(106, -104, 16, 34, 7, '#F28FB0', 4) +
      '<g class="cta-sign">' + at(0, -72, -4, box(-45, -54, 90, 108, 16, PAPER, 5) + box(-37, -46, 74, 92, 11, '#FFE58F', 0) + at(0, -2, 10, popsicle('#F78FB2', '#FFFDF6', .66))) + '</g>';
  }
  function frame(c, d, slate, art) { // a standing board, 188 wide, 214 high
    return shadow(0, 2, 98, 9, .16) + line('M-60 -178L-80 -2M60 -178L80 -2', 16) + line('M-60 -178L-80 -2M60 -178L80 -2', 7.4, d) + solid('M-68 -214H68Q78 -214 79 -204L90 -38Q90 -26 80 -26H-80Q-90 -26 -90 -38L-79 -204Q-78 -214 -68 -214Z', c, flat('M60 -220H100V-20H72Z', d) + rect(-100, -36, 200, 14, d) + shine('M-66 -206H-22', 4, .8), 5) + solid('M-62 -198H62L73 -42H-73Z', slate, flat('M20 -200L-30 -40H10L60 -200Z', WHITE, .07), 4) + art;
  }
  function boardSoldOut() { return frame('#C9B8F0', '#A793DC', '#5C8593', at(0, -58, 0, wafer(27, 66, 4.4) + scoopShape(0, -72, 33, '#FBC0D3', '#EE9DB9') + dot(3, -108, 9, RED, 4)) + at(0, -92, -8, box(-64, -21, 128, 42, 11, PAPER, 4.4) + words(0, 10, 29, 'Sold out', '#C23E62'))); }
  function littleShake() { return line('M8 -70L18 -104L34 -108', 11) + line('M8 -70L18 -104L34 -108', 4.6, RED) + solid('M-27 -66H27L19 -4Q18 0 13 0H-13Q-18 0 -19 -4Z', '#F9B2CA', flat('M6 -70H34V4H2Z', '#E892B0') + rect(-40, -40, 80, 13, PAPER) + shine('M-17 -57L-15 -46', 4, .9), 4) + solid('M-30 -66C-34 -84 -14 -92 0 -90C16 -92 34 -84 30 -66Z', PAPER, flat('M8 -94C22 -82 20 -70 14 -62H40V-94Z', '#E1DAF0'), 4); }
  function littleBowl() { return scoopShape(-17, -34, 20, '#FFF2C4', '#F1DA97') + scoopShape(17, -34, 20, '#A6E6D3', '#84D0BB') + dot(0, -58, 7, RED, 3.4) + solid('M-42 -32H42Q38 0 14 0H-14Q-38 0 -42 -32Z', '#9DBDF5', flat('M12 -40H50V6H2Z', '#7C9FE6') + shine('M-29 -23Q-26 -14 -20 -10', 4, .85), 4); }
  function boardMenu() { return frame('#FFE08A', '#EDBF5C', '#6B6AA6', at(-32, -112, 0, littleShake(), .74) + at(33, -148, 8, popsicle('#A6E6D3', '#FFFDF6', .6)) + line('M-46 -99Q0 -94 46 -99', 3.4, '#C9C6EC', ' stroke-dasharray="1 9"') + at(0, -51, 0, littleBowl(), .72)); }
  function boardWelcome() { // 196 wide, 186 high, a round top with flowers
    var B = 'M-86 -26V-104Q-86 -128 -62 -130Q-52 -166 0 -166Q52 -166 62 -130Q86 -128 86 -104V-26Q86 -18 78 -18H-78Q-86 -18 -86 -26Z';
    return shadow(0, 2, 98, 8, .15) + line('M-58 -20V-3M58 -20V-3', 17) + line('M-58 -20V-3M58 -20V-3', 8, '#7396DF') + solid(B, '#9DBDF5', flat('M52 -170H100V0H64Z', '#7C9FE6') + rect(-100, -30, 200, 14, '#7C9FE6'), 5) + solid('M-72 -36V-98Q-72 -114 -54 -117Q-46 -150 0 -150Q46 -150 54 -117Q72 -114 72 -98V-36Q72 -32 68 -32H-68Q-72 -32 -72 -36Z', PAPER, '', 4) + words(0, -72, 32, 'Welcome', '#B8437A') +
      at(0, -100, 0, shape('M0 0C-26 -20 -18 -42 0 -30C18 -42 26 -20 0 0Z', '#F28FB0', 4) + shine('M-10 -22Q-9 -28 -5 -29', 3.4, .95)) + line('M-34 -52Q-17 -60 0 -52T34 -52', 4, TEAL) + at(-74, -122, -50, leaf(.6, 0)) + at(-60, -132, 20, leaf(.6, 0)) + bloom(-72, -118, 1, '#F28FB0') + bloom(-50, -134, .82, LEMON, '#F4A24A') + at(76, -34, 60, leaf(.55, 0)) + bloom(72, -34, .95, LILAC);
  }

  // ---- INSIDE THE TRUCK
  // Window hole 44,60 to 540,384. The customer stands at places.guest = 180,250 size 1 in <g class="cr-guest"> and has the hands on the sill. o.guest puts one there.
  function curtain(x, s) { return at(x, 0, 0, '<g transform="scale(' + s + ' 1)">' + solid('M-6 62H62C58 120 44 160 14 196C26 236 24 290 20 336V384H-6Z', '#FFE795', flat('M34 62C36 118 22 160 2 190L-6 384H-20V62Z', '#F5D06C') + line('M50 66C46 116 32 154 8 184', 3.4, '#E8BE55') + line('M8 214V380', 3.4, '#E8BE55')) + box(-10, 188, 32, 17, 8, '#F28FB0', 4) + '</g>'); }
  function serving(guest) {
    var W = 'M44 100Q44 60 84 60H500Q540 60 540 100V384H44Z', k = 9, w = 496 / k;
    return shape('M22 98Q22 38 82 38H502Q562 38 562 98V396H22Z', '#F28FB0', 5) + flat('M548 90V390H558V98Z', '#D9739A', .8) + many([[33, 190], [33, 130], [45, 70], [551, 190], [551, 130], [539, 70]].concat(range(8).map(function (i) { return [89 + i * 58, 49]; })), function (p) { return dot(p[0], p[1], 5, '#FFF0A8', 2.6); }) +
      within('<path d="' + W + '"/>', fade([[0, '#BFE1F8'], [1, '#EFF7FD']], function (u) { return rect(40, 56, 510, 330, u); }) + flat('M40 312Q170 246 320 284T550 262V390H40Z', '#D3EBDF') + flat('M40 348Q300 330 550 344V390H40Z', '#E6E1F4') + curtain(44, 1) + curtain(540, -1)) + shape(W, 'none', 5) +

      box(8, 384, 568, 26, 11, PAPER, 5) + line('M26 402H556', 5, '#DCD5EE') + within('<path d="M44 60H540V384H44Z"/>', '<g class="cr-guest">' + (guest || '') + '</g>') + '<g class="cr-hands"></g>' +
      within('<path d="' + W + '"/>', many(range(k), function (i) { var a = 44 + i * w; return solid('M' + a + ' 56H' + (a + w) + 'V98A' + w / 2 + ' 19 0 0 1 ' + a + ' 98Z', i % 2 ? PAPER : '#8DB2F3', rect(a, 92, w, 30, i % 2 ? '#DDE3F6' : '#7396DF')); }) + rect(40, 56, 510, 12, INK, .12)) + line('M44 380V100Q44 60 84 60H500Q540 60 540 100V380', 5);
  }

  // ---- THE SHELF INSIDE. 0,0 is the middle of the bottom, about 100 high
  function bigJar(fill, lid, side) { // real glass: thick bottom, inner wall, screw lid
    var G = 'M-38 -66C-38 -76 -28 -78 -28 -84H28C28 -78 38 -76 38 -66V-12Q38 0 26 0H-26Q-38 0 -38 -12Z';
    return solid(G, '#E6F4FC', within('<path d="M-32 -78H32V-14Q32 -7 25 -7H-25Q-32 -7 -32 -14Z"/>', fill + flat('M18 -90H40V0H10Q22 -40 18 -90Z', INK, .09)) + line('M-32 -60V-15Q-32 -7 -24 -7H24Q32 -7 32 -15V-60', 2.6, '#A9CBE0') + line('M-25 -58V-30M-25 -20V-17', 5.4, WHITE, ' opacity=".95"') + line('M27 -56V-40', 3.4, WHITE, ' opacity=".7"'), 4.6) +
      solid('M-32 -102Q-32 -108 -26 -108H26Q32 -108 32 -102V-86Q32 -82 28 -82H-28Q-32 -82 -32 -86Z', lid, rect(12, -112, 24, 40, side) + many([-18, -6, 6, 18], function (x) { return line('M' + x + ' -96V-88', 3, side === lid ? INK : '#FFFFFF', ' opacity=".55"'); }) + shine('M-24 -102H-6', 3.6, .95), 4.6);
  }
  function sprinkleFill() { return rect(-34, -56, 70, 60, '#FFF6EC') + many(range(38), function (i) { var x = -29 + (i % 6) * 11.6 + (Math.floor(i / 6) % 2 ? 5 : 0), y = -10 - Math.floor(i / 6) * 7.8, t = (i * 67) % 180; return at(x, y, t, line('M-4 0H4', 8, INK) + line('M-4 0H4', 4.6, ['#F2738C', '#7FA2EC', '#6FC9BE', '#FFD15C', '#B59CEB'][(i * 3 + Math.floor(i / 6)) % 5])); }); }
  function cherryFill() { return rect(-34, -62, 70, 70, '#F9C3CE') + many([[-20, -18], [0, -17], [20, -18], [-11, -35], [10, -35], [-21, -51], [1, -52], [21, -50]], function (p, i) { return line('M' + p[0] + ' ' + (p[1] - 7) + 'q2 -10 ' + (i % 2 ? 9 : -7) + ' -14', 3, '#6BA36C') + dot(p[0], p[1], 10.4, '#EC5F74', 3) + '<path d="M' + (p[0] + 3) + ' ' + (p[1] - 8.6) + 'a9 9 0 0 1 -2 17a12 12 0 0 0 2 -17Z" fill="#C9455E"/>' + line('M' + (p[0] - 5) + ' ' + (p[1] - 2) + 'q1 -3 4 -4', 3, WHITE); }); }
  function marshFill() { return many([[-21, -17, 8], [1, -16, -6], [22, -18, 12], [-12, -34, -14], [11, -35, 10], [-22, -51, 5], [0, -52, -9], [21, -51, 14]], function (p, i) { return at(p[0], p[1], p[2], solid('M-10 -6Q0 -11 10 -6V6Q0 11 -10 6Z', i % 3 === 1 ? '#FBC3D5' : i % 3 ? '#FFFDFB' : '#CFE0FB', rect(3, -12, 10, 24, INK, .08), 3) + '<ellipse cx="0" cy="-6" rx="8" ry="2.600" fill="#FFFFFF" opacity=".9"/>'); }); }
  function cupStack(c, d, k) { // cups in each other: the top one is open, each has a rolled edge
    return many(range(k).reverse(), function (i) { var y = -i * 13; return solid('M-29 ' + (y - 62) + 'H29L21 ' + (y - 5) + 'Q0 ' + (y + 4) + ' -21 ' + (y - 5) + 'Z', PAPER, many([-22, -7, 8, 23], function (x) { return flat('M' + x + ' ' + (y - 66) + 'h8l' + (-x * .27).toFixed(1) + ' 72h-7Z', c); }) + flat('M11 ' + (y - 66) + 'H34V' + (y + 4) + 'H8Z', d, .32) + shine('M-20 ' + (y - 48) + 'L-16 ' + (y - 18), 4, .9), 4.4) + (i === k - 1 ? oval(0, y - 62, 32, 7.5, PAPER, 4.4) + oval(0, y - 61, 25, 4.4, '#CBC3E2', 0) : shape('M-32 ' + (y - 62) + 'Q-32 ' + (y - 66) + ' -27 ' + (y - 67) + 'H27Q32 ' + (y - 66) + ' 32 ' + (y - 62) + 'Q30 ' + (y - 55) + ' 0 ' + (y - 54) + 'Q-30 ' + (y - 55) + ' -32 ' + (y - 62) + 'Z', PAPER, 4.4)); });
  }
  function coneGlass() { // waffle cones in a glass
    function cone(x, y, t) { return at(x, y, t, solid('M-20 -50L-3 38H3L20 -50Z', '#F2C48D', flat('M7 -54H24L6 42H0Z', '#DBA168') + line('M-24 -34L8 24M-8 -52L16 -8M24 -34L-8 24M8 -52L-16 -8', 2.8, '#C48A50'), 4) + oval(0, -51, 21, 6, '#F9DDB4', 4) + oval(0, -50, 14, 3, '#C48A50', 0)); }
    return cone(-22, -56, -11) + cone(23, -56, 11) + cone(0, -50, 0) + flat('M-36 -62H36L30 -6Q0 4 -30 -6Z', '#DDF0FB', .62) + solid('M-36 -62H36L30 -8Q29 0 20 0H-20Q-29 0 -30 -8Z', 'none', flat('M14 -66H42V4H6Q18 -30 14 -66Z', INK, .07) + rect(-40, -9, 80, 12, WHITE, .6) + line('M-25 -50L-21 -18', 5.4, WHITE, ' opacity=".95"'), 4.6);
  }
  function shelfBoard(y) { return many([912, 1124], function (x) { return line('M' + x + ' ' + (y + 6) + 'V' + (y + 28) + 'Q' + x + ' ' + (y + 34) + ' ' + (x + 0) + ' ' + (y + 34), 12) + line('M' + x + ' ' + (y + 6) + 'V' + (y + 32), 4.6, STEEL); }) + rect(886, y + 14, 264, 9, INK, .09) + solid('M876 ' + (y - 6) + 'H1160Q1166 ' + (y - 6) + ' 1166 ' + y + 'V' + (y + 9) + 'Q1166 ' + (y + 15) + ' 1160 ' + (y + 15) + 'H876Q870 ' + (y + 15) + ' 870 ' + (y + 9) + 'V' + y + 'Q870 ' + (y - 6) + ' 876 ' + (y - 6) + 'Z', '#F9B2CA', rect(860, y - 8, 320, 11, '#FCD0DF') + rect(860, y + 9, 320, 10, '#E892B0'), 4.6); }
  function shelves() { // x 870 to 1166: three jars above, cups and cones below
    return shelfBoard(150) + shelfBoard(290) + at(922, 150, 0, bigJar(sprinkleFill(), '#8FD8CC', '#6FC4B7'), .98) + at(1018, 150, 0, bigJar(cherryFill(), '#FFE08A', '#EDBF5C'), .98) + at(1114, 150, 0, bigJar(marshFill(), '#C9B8F0', '#A793DC'), .98) + at(952, 291, 0, cupStack('#8DB2F3', '#5B7FCC', 3), .98) + at(1080, 291, 0, coneGlass(), .98);
  }
  function tray() { // 24,508 1152 x 382. The light part is 44,528 1112 x 342
    return box(24, 508, 1152, 382, 30, '#8FBDF0', 5) + flat('M30 850V862Q30 884 54 884H1146Q1170 884 1170 862V850Q1160 872 1140 872H60Q40 872 30 850Z', '#6F9BDD') + shine('M54 519H300', 5, .8) + box(44, 528, 1112, 342, 20, '#F9FCFF') + flat('M48 548Q48 532 64 532H1136Q1152 532 1152 548V546H48Z', '#DCE8F8');
  }
  function inside(o) {
    o = o || {};
    return rect(0, 0, 1200, 300, '#C3ECE2') + many([590, 846], function (x) { return line('M' + x + ' 26V300', 3.4, '#A9DDCF'); }) +
      // tiles behind the counter
      rect(0, 300, 1200, 130, '#DDD2F7') + many(range(17), function (i) { return line('M' + (i * 74 + 6) + ' 312V364M' + (i * 74 - 31) + ' 364V424', 3.4, '#F5F0FF'); }) + line('M0 364H1200', 3.4, '#F5F0FF') + rect(0, 294, 1200, 16, PAPER) + line('M0 294H1200M0 310H1200', 4) +
      rect(0, 0, 1200, 22, '#A995E0') + line('M0 22H1200') + line('M0 7H1200', 4, '#C6B7EF') + (o.shelf === false ? '' : shelves()) +
      // the counter with a few little colored stones
      rect(0, 424, 1200, 90, '#FFF6FA') + rect(0, 424, 1200, 10, '#F1DFEB') + line('M0 424H1200') + many(range(24), function (i) { return at(22 + i * 50, 450 + (i * 23) % 46, i * 47, flat('M-6 -2L1 -5L6 1L-1 5Z', ['#FBCBDB', '#BDE9DF', '#DDD2F7', '#C2D6F9'][i % 4])); }) + rect(0, 508, 1200, 392, '#F6A9C3') + line('M0 508H1200') +
      serving(o.guest) + (o.tray === false ? '' : tray());
  }

  // ---- WISHES AS PICTURES. Every icon stands around 0,0 and is about 96 wide
  function food(k) { return root.ChefShake.food[k](); }
  function no(art) { return art + line('M-38 38L38 -38', 17) + line('M-38 38L38 -38', 8, '#F2647D'); }
  function goCup() { return line('M9 -38L15 -60L30 -64', 12) + line('M9 -38L15 -60L30 -64', 5, '#F2647C') + solid('M-26 -26H26L19 42Q18 47 13 47H-13Q-18 47 -19 42Z', '#8DB2F3', flat('M8 -30H34V52H4Z', '#7396DF') + rect(-40, -4, 80, 24, PAPER) + shine('M-17 -17L-13 34', 4, .85), 4.6) + shape('M0 15C-13 5 -8 -5 0 1C8 -5 13 5 0 15Z', '#F2647C', 0) + solid('M-23 -30Q-20 -44 0 -44T23 -30Z', '#E4F4FC', '', 4.4) + box(-31, -33, 62, 11, 5, PAPER, 4.4); }
  var ICONS = {
    cold: function () { return many([0, 60, 120, 180, 240, 300], function (a) { return at(0, 0, a, line('M0 0V-41M0 -25L-13 -36M0 -25L13 -36', 16)); }) + many([0, 60, 120, 180, 240, 300], function (a) { return at(0, 0, a, line('M0 0V-41M0 -25L-13 -36M0 -25L13 -36', 7.4, '#8CCBF3')); }) + dot(0, 0, 8, '#DDF2FD', 0); },
    sweet: function () { return many([-1, 1], function (d) { return solid('M' + d * 22 + ' 0L' + d * 47 + ' -21Q' + d * 41 + ' -9 ' + d * 49 + ' 0Q' + d * 41 + ' 9 ' + d * 47 + ' 21Z', '#FFE08A', flat('M' + d * 20 + ' 2H' + d * 52 + 'V26H' + d * 20 + 'Z', '#EDBF5C'), 4.4); }) + solid('M-27 0A27 27 0 1 0 27 0A27 27 0 1 0 -27 0Z', '#F78FB2', many([0, 72, 144, 216, 288], function (a) { return at(0, 0, a, flat('M0 0Q14 -10 8 -32H-10Q2 -14 0 0Z', PAPER)); }) + flat('M12 -30Q30 0 6 30H34V-30Z', INK, .08) + shine('M-16 -9Q-12 -17 -5 -19', 5, .95), 4.6); },
    fruity: function () { return at(17, 14, 6, food('blueberries'), .47) + at(-15, -7, -4, food('strawberry'), .6); },
    chocolate: function () { return at(0, 0, 0, food('chocolate'), .64); },
    nomilk: function () { return no(at(0, 0, 0, food('milk'), .64)); },
    nonuts: function () { return no(at(0, 0, 28, solid('M0 -46C20 -46 27 -28 20 -10Q16 0 21 9C30 30 18 46 0 46S-30 30 -21 9Q-16 0 -20 -10C-27 -28 -20 -46 0 -46Z', '#F0BF84', flat('M10 -50C24 -20 4 0 12 20Q16 40 -4 50H40V-50Z', '#D99C5E') + line('M-9 -34V-20M2 -38V-22M11 -32V-20M-11 14V34M1 12V36M12 14V32M-6 -8V0M6 -8V0', 3.4, '#B97A42'), 4.6))); },
    carry: function () { return at(10, 4, 8, goCup(), .92) + line('M-47 -12H-30M-50 8H-28M-44 28H-26', 5, '#A995E0'); },
    sit: function () { return line('M-34 -36V44M-34 10H-10V44', 13) + line('M-34 -36V44M-34 10H-10V44', 5, '#F2647C') + line('M23 -2V42M8 43H38', 13) + line('M23 -2V42M8 43H38', 5, STEEL) + box(-4, -9, 54, 12, 6, '#8FD8CC', 4.4) + solid('M12 -43H36L31 -10H17Z', '#EAF7FE', rect(4, -31, 40, 30, '#F9B2CA') + rect(27, -50, 12, 50, INK, .08), 4) + line('M27 -40L32 -57', 9) + line('M27 -40L32 -57', 3.4, '#F2647C'); },
    share: function () { return many([-1, 1], function (d) { return at(d * 30, -14, d * 32, line('M0 18V-14', 11) + line('M0 18V-14', 4.4, d < 0 ? '#F28FB0' : '#6FC9BE') + oval(0, -25, 8, 12, d < 0 ? '#F9B2CA' : '#9FE0D2', 4)); }) + scoopShape(-13, -2, 20, '#FFF2C4', '#F1DA97') + scoopShape(14, -2, 20, '#F9B2CA', '#E892B0') + solid('M-42 2H42Q38 40 14 40H-14Q-38 40 -42 2Z', '#9DBDF5', flat('M12 -6H50V46H4Z', '#7C9FE6') + shine('M-29 12Q-25 23 -18 28', 5, .85), 4.6); }
  };
  function mute(art) { // the wish is still open: the same picture, almost without color
    return art.replace(/#[0-9A-Fa-f]{6}/g, function (c) { if (c === INK) return '#8E82A8'; if (c === '#F2647D') return '#EE8E9F'; var v = [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }), g = v[0] * .3 + v[1] * .59 + v[2] * .11; return 'rgb(' + v.map(function (x, i) { return Math.round((x * .12 + g * .88) * .55 + [250, 247, 255][i] * .45); }).join(',') + ')'; });
  }
  // list: [{ icon, done }], one to three wishes. 0,0 is the middle of the bubble, 268 wide, 236 high; the small bubbles go to the customer at the left
  function wishes(list) {
    var C = many2(11, 98, 82), P = list.length === 1 ? [[0, 0, 1.4]] : list.length === 2 ? [[-54, 0, 1.06], [54, 0, 1.06]] : [[-51, -42, .92], [49, -42, .88], [0, 47, .88]];
    function puff(w, c) { return many(C, function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] + w) + '" fill="' + c + '"/>'; }); }
    return '<g class="cta-wishes">' + puff(2.5, INK) + puff(-2.5, PAPER) + '<ellipse cx="0" cy="0" rx="102" ry="88" fill="' + PAPER + '"/>' + dot(-133, 58, 13, PAPER) + dot(-150, 84, 7.5, PAPER, 4) + many(list, function (w, i) { var p = P[i], a = (ICONS[w.icon] || ICONS.sweet)(); return '<g class="cta-wish' + (w.done ? ' is-done' : '') + '" data-wish="' + w.icon + '">' + at(p[0], p[1], 0, '<g class="cta-pop">' + (w.done ? a + at(35, 33, 0, happy()) : mute(a)) + '</g>', p[2]) + '</g>'; }) + '</g>';
  }
  function many2(k, rx, ry) { return range(k).map(function (i) { var a = (i / k - .25) * 2 * Math.PI; return [+(rx * Math.cos(a)).toFixed(1), +(ry * Math.sin(a)).toFixed(1), i % 2 ? 36 : 33]; }); }
  function happy() { return dot(0, 0, 14, '#8ED19B', 4) + dot(-4.6, -3, 2.1, INK, 0) + dot(4.6, -3, 2.1, INK, 0) + line('M-5.500 3Q0 8.500 5.500 3', 3); }

  // a wish that comes true jumps once; nothing moves when somebody wants less movement
  var css = '.cta-wish{transition:opacity .4s}.cta-wish.is-done{opacity:.28}.cta-row{font-family:Fredoka,sans-serif;font-weight:600}@media (prefers-reduced-motion:no-preference){.cta-duck{animation:cta-boat 12s ease-in-out infinite}.cta-air{animation:cta-air 14s ease-in-out infinite}.cta-boat{animation:cta-boat 9s ease-in-out infinite}.cta-wave{animation:cta-wave 4s ease-in-out infinite}.cta-cloud{animation:cta-cloud 18s ease-in-out infinite}.cta-wish.is-done .cta-pop{animation:cta-pop .5s cubic-bezier(.2,.8,.3,1)}}@keyframes cta-air{50%{transform:translate(-14px,-16px)}}@keyframes cta-boat{50%{transform:translate(-26px,-4px)}}@keyframes cta-wave{50%{transform:translateX(9px)}}@keyframes cta-cloud{50%{transform:translateX(24px)}}@keyframes cta-pop{0%{transform:scale(.8)}55%{transform:scale(1.1)}100%{transform:scale(1)}}';
  var ROW = {
    cold: ['Something cold', function () { return at(0, 0, 0, food('ice'), .62); }],
    chocolate: ['Chocolate', function () { return at(0, 0, 0, food('chocolate'), .6); }],
    nomilk: ['No milk', function () { return ICONS.nomilk(); }], nonuts: ['No nuts', function () { return ICONS.nonuts(); }],
    carry: ['In a cup to go', function () { return at(0, 6, 0, goCup(), .86); }], sit: ['In a real glass', function () { return at(0, 0, 0, solid('M-24 -36H24L12 14H-12Z', '#EAF5FC', flat('M-20 -16H20L12 14H-12Z', '#F9B2CA')) + line('M0 14V34', 9) + line('M0 14V34', 3, WHITE) + solid('M-20 42Q0 28 20 42Z', '#EAF5FC'), .92); }],
    share: ['A bowl for two', function () { return ICONS.share(); }],
    any: ['Any cup|or glass', function () { return at(-20, 2, 0, solid('M-24 -36H24L12 14H-12Z', '#EAF5FC', flat('M-20 -16H20L12 14H-12Z', '#F9B2CA')) + line('M0 14V34', 9) + line('M-14 36H14', 8), .72) + at(19, 4, 0, goCup(), .68); }],
    anytop: ['Any|topping', function () { return at(-17, -6, 0, root.ChefShake.topIcon.cherry(), .42) + at(17, 9, 0, root.ChefShake.topIcon.berries(), .42); }],
    anystraw: ['Any|straw', function () { return at(-16, 0, 0, root.ChefWare.straw('striped'), .42) + at(12, 0, 0, root.ChefWare.straw('bendy'), .42); }], spoons: ['Two|spoons', function () { return ICONS.share(); }]
  };
  function ANYFRUIT() { return at(20, 8, 6, food('blueberries'), .48) + at(-18, -6, -4, food('strawberry'), .54); }
  function ticket(list) { // Marco's clipboard. What is done gets a check mark. The top edge is at -152
    var top = -152, h = list.length > 3 ? 84 : 100, k = h / 100, tall = list.length * h + 26;
    return '<g class="cta-wishes">' + rect(-144, top + 8, 300, tall, INK, .14) + solid('M-150 ' + top + 'H150V' + (top + tall) + 'H-150Z', PAPER, rect(-150, top, 300, 14, '#EFE9F8')) + box(-34, top - 13, 68, 26, 9, '#8DB2F3') +
      many(list, function (w, i) { var r = w.fruits ? [w.fruits.map(function (k) { return k.charAt(0).toUpperCase() + k.slice(1); }).join('|') + (w.fruits.length > 1 ? '' : '|'), function () { return w.fruits.length > 1 ? at(-18, -8, -4, food(w.fruits[0]), .5) + at(17, 10, 4, food(w.fruits[1]), .5) : at(0, 0, 0, food(w.fruits[0]), .66); }] : w.text && w.art ? [w.text, function () { return at(0, 2, 0, w.art(), .62); }] : w.text && w.kind ? [w.text, function () { return at(0, 0, 0, root.ChefWare.straw(w.kind), .46); }] : w.text ? [w.text, ANYFRUIT] : ROW[w.icon], y = top + 18 + h / 2 + i * h, t = r[0].split(' '), n = t.length < 3 ? 1 : 2, l = r[0].indexOf('|') > 0 ? r[0].split('|') : [t.slice(0, n).join(' '), t.slice(n).join(' ')], a = l[0], b = l[1];
        return '<g class="cta-wish2" data-wish="' + w.icon + '">' + (i ? line('M-132 ' + (y - h / 2) + 'H132', 3, '#E0D9EF') : '') + at(-102, y, 0, r[1](), .84 * k) + '<text x="-56" y="' + (b ? y - 4 : y + 10) + '" class="cta-row" font-size="' + (w.fruits ? 25 : 28) + '" fill="' + INK + '">' + a + (b ? '<tspan x="-56" dy="29">' + b + '</tspan>' : '') + '</text>' + box(98, y - 18, 36, 36, 9, w.done ? '#D3F1DD' : WHITE, 4) + (w.done ? '<g class="ch-land">' + line('M106 ' + y + 'l8 9l14 -18', 5.4, '#3E9E6B') + '</g>' : '') + '</g>'; }) + '</g>';
  }

  root.ChefTruckArt = { ticket: ticket, outside: outside, cooler: cooler, boardSoldOut: boardSoldOut, boardMenu: boardMenu, boardWelcome: boardWelcome, inside: inside, wishes: wishes, wishIcons: ICONS, tray: tray, popsicle: popsicle, jar: jar, places: PLACES, css: css };
})(typeof window !== 'undefined' ? window : this);

// Career Quest: the CHEF job, seventh build. The dinner kitchen, the open fridge and the popsicles.
// Loads after career-scenes-chef.js, food3.js, food5.js and apron5.js. Everything returns a string of SVG.
(function (root) {
  var T = root.ChefKitchen.tools, line = T.line, flat = T.flat, dot = T.dot, oval = T.oval, box = T.box, at = T.at, many = T.many, range = T.range, solid = T.solid, shine = T.shine;
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', W = 4.6, ids = 0;
  function n1(v) { return +(+v).toFixed(1); }
  function rect(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function egg(x, y, rx, ry, f, t, o) { return '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + f + '"' + (t ? ' transform="rotate(' + n1(t) + ' ' + n1(x) + ' ' + n1(y) + ')"' : '') + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function shadow(x, y, rx, ry, o) { return egg(x, y, rx, ry || 10, INK, 0, o || .13); }
  function inside(shapeArt, art) { var id = 'cl-c' + (++ids); return '<clipPath id="' + id + '">' + shapeArt + '</clipPath><g clip-path="url(#' + id + ')">' + art + '</g>'; }
  function round(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 1 ' + -2 * r + ' 0Z'; }
  function rr(x, y, w, h, r) { return 'M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h - r) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + 'H' + (x + r) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) + 'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Z'; }
  function flake(x, y, r, c, w) { return at(x, y, 0, many([0, 60, 120], function (t) { return line('M0 ' + -r + 'V' + r + 'M' + n1(-r * .3) + ' ' + n1(-r * .86) + 'L0 ' + n1(-r * .56) + 'L' + n1(r * .3) + ' ' + n1(-r * .86) + 'M' + n1(-r * .3) + ' ' + n1(r * .86) + 'L0 ' + n1(r * .56) + 'L' + n1(r * .3) + ' ' + n1(r * .86), w || 3, c || WHITE, ' transform="rotate(' + t + ')"'); })); }
  function shakeFood(k) { return function () { return root.ChefShake.food[k](); }; }
  function shakePiece(k) { return function () { return root.ChefShake.piece[k](); }; }

  // ================================================================
  // THE FOOD FROM THE FRIDGE. Around 0,0, inside a box of 152 x 152
  // ================================================================
  function nugget(x, y, t, s, v) {
    var d = ['M-23 3C-26 -11 -13 -20 1 -17C14 -21 26 -10 23 3C22 17 9 18 -3 17C-15 19 -22 13 -23 3Z', 'M-21 6C-27 -4 -19 -17 -6 -15C3 -23 21 -18 22 -5C28 5 19 18 7 15C-3 21 -18 17 -21 6Z'][v ? 1 : 0];
    return at(x, y, t, solid(d, '#F4C073', flat('M8 -24C18 -6 10 10 -14 14L-10 26H34V-24Z', '#DE9A4C') + many([[-11, -4], [2, -9], [-3, 4], [11, -2], [7, 9], [-13, 7]], function (p, i) { return egg(p[0], p[1], 2.6, 1.8, i % 2 ? '#C47F38' : '#FFE0A6', i * 35); }) + shine('M-16 -4Q-14 -11 -6 -13', 3.4, .8), 4.2 / s), s);
  }
  function chick(s) { // the head of a small chicken, for a package
    return at(0, 0, 0, solid('M-9 -16C-13 -25 -5 -28 -2 -23C0 -30 8 -29 8 -22C13 -24 16 -17 11 -13Z', '#EC6B74', '', 3) + solid('M-18 18C-20 -6 -12 -17 1 -17S20 -6 18 18Z', PAPER, flat('M8 -20C14 0 12 10 6 20H24V-20Z', '#E4DDF0'), 3.4) + dot(-6, -3, 2.5, INK, 0) + dot(8, -3, 2.5, INK, 0) + solid('M-4 2H6L1 10Z', '#FFC44F', '', 2.6), s);
  }
  function stick(x, y, t, s) { return at(x, y, t, solid(rr(-34, -10, 68, 20, 7), '#F6C478', flat('M-40 2H40V14H-40Z', '#DE9A4C') + many([[-22, -4], [-8, -5], [6, -3], [20, -5], [-15, 5], [0, 6], [14, 5]], function (p, i) { return egg(p[0], p[1], 2.7, 1.7, i > 3 ? '#C47F38' : '#FFE3AE', i * 30); }) + shine('M-28 -5H-18', 2.8, .8), 4.2 / s), s); }
  function fry(x, y, t, h) { return at(x, y, t, solid('M-6 0V' + -h + 'H6V0Z', '#FFE07F', rect(1, -h - 4, 8, h + 8, '#F2BE52') + shine('M-3 ' + (6 - h) + 'V' + (18 - h), 2.4, .9), 3.8)); }
  function frank(x, y, t, s, hot) { return at(x, y, t, solid('M-46 -13C-30 -20 30 -20 46 -13C56 -10 56 10 46 13C30 20 -30 20 -46 13C-56 10 -56 -10 -46 -13Z', hot ? '#DB7050' : '#F09383', flat('M-60 3C-30 10 30 10 60 3V24H-60Z', hot ? '#B9523B' : '#D9705F') + shine('M-36 -9Q-20 -12 2 -12', 4, .75) + (hot ? line('M-28 -4L-18 8M-6 -5L4 8M18 -5L28 7', 4, '#8E3E31') : ''), 4.2 / s), s); }
  function pea(x, y, r) { return dot(x, y, r, '#92D07A', 3.6) + egg(x + r * .3, y + r * .34, r * .5, r * .42, '#6CB65E') + dot(x - r * .32, y - r * .34, r * .22, '#E8F9DC', 0); }
  function grape(x, y, r) { return solid(round(x, y, r), '#B491E4', egg(x + r * .5, y + r * .5, r * .9, r * .9, '#9470CC') + egg(x - r * .14, y - r * .1, r * .72, r * .74, '#B491E4') + shine('M' + n1(x - r * .55) + ' ' + n1(y - r * .1) + 'Q' + n1(x - r * .5) + ' ' + n1(y - r * .55) + ' ' + n1(x - r * .1) + ' ' + n1(y - r * .62), 3.2, .9), 4); }
  function chickenBody(roast) { // from the side, legs to the right, about 116 wide. The bottom is y = 36
    var a = roast ? '#E8A455' : '#FBD0C8', b = roast ? '#C97C3A' : '#EDA8A6', k = roast ? '#A8602C' : '#D98C92';
    return solid('M38 -10L54 -24C52 -33 62 -37 66 -30C74 -32 77 -22 69 -18L50 0Z', '#FFF6EA', '', W) +
      solid('M-56 12C-60 -10 -38 -38 -4 -40C30 -42 50 -20 50 6C50 26 34 36 0 36C-34 36 -53 30 -56 12Z', a, flat('M-60 16C-30 26 20 26 40 -16L60 -40V44H-60Z', b) + many([[-34, -8], [-20, -22], [2, -28], [-42, 6], [-8, -10]], function (p) { return egg(p[0], p[1], 2.4, 1.7, k, 0, .7); }) + shine('M-42 -10Q-32 -26 -12 -31', 6, .8)) +
      solid('M-36 -2C-22 -10 -4 -4 2 8C-6 22 -24 22 -34 14C-28 10 -32 4 -36 -2Z', a, flat('M-40 12C-24 14 -10 12 4 4V26H-40Z', b), 4) +
      solid('M46 -14C30 -20 14 -14 8 2C4 18 18 32 34 26C46 20 44 4 54 -4Z', a, flat('M6 14C24 20 36 8 46 -14L60 -8L40 36H6Z', b) + shine('M17 2Q20 -7 28 -10', 4.4, .8), 4.2);
  }
  function bagTop(c, d) { return solid('M-48 -66H48L45 -48H-45Z', c, flat('M10 -70H54V-44H6Z', d) + line('M-34 -62V-52M-20 -62V-52M-6 -62V-52M8 -62V-52M22 -62V-52M36 -62V-52', 3, d), W); }
  function bag(c, d, art) { return solid('M-45 -50H45C54 -16 54 22 47 60Q0 70 -47 60C-54 22 -54 -16 -45 -50Z', c, art + flat('M34 -54C44 -10 40 30 26 72H60V-54Z', INK, .1) + shine('M-40 -34Q-45 -10 -44 14', 5, .85), W) + bagTop(c, d); }
  function waffle(s, col, dark, w) { return solid('M-34 -44H34Q44 -44 44 -34V34Q44 44 34 44H-34Q-44 44 -44 34V-34Q-44 -44 -34 -44Z', col, flat('M22 -50H50V50H-6Q30 20 22 -50Z', dark) + many(range(9), function (i) { var x = -31 + (i % 3) * 22.5, y = -31 + Math.floor(i / 3) * 22.5; return box(x, y, 17, 17, 4, '#D18E43', 0) + flat('M' + (x + 3) + ' ' + (y + 14) + 'H' + (x + 14) + 'V' + (y + 4), '#E9B062'); }) + shine('M-38 -30Q-38 -38 -30 -38', 4, .9), w || W); }
  function cheeseWedge() {
    return solid('M-60 2L30 -44Q58 -34 62 2Z', '#FFEDA0', shine('M-32 -6L16 -30', 5, .9), W) + solid('M-60 2H62V44Q62 48 58 48H-56Q-60 48 -60 44Z', '#FFD75E', flat('M30 -2H66V52H14Z', '#F2B93F') + egg(-34, 20, 10, 9, '#E8A934') + egg(-32, 22, 7.5, 6.5, '#F9CB4D') + egg(6, 34, 13, 10, '#E8A934') + egg(8, 36, 10, 7.5, '#F9CB4D') + egg(36, 14, 9, 8, '#DD9A2A') + egg(37.5, 16, 6.5, 5.5, '#EDB23A') + egg(-14, 2, 9, 6, '#E8A934') + egg(-46, 46, 9, 7, '#E8A934') + egg(58, 38, 8, 8, '#DD9A2A'), W);
  }
  function wholeEgg(x, y, c, d) { return at(x, y, 0, solid('M0 -27C11 -27 20 -10 20 3C20 17 11 24 0 24S-20 17 -20 3C-20 -10 -11 -27 0 -27Z', c, flat('M8 -30C16 -6 10 14 -10 20L0 30H26V-30Z', d) + shine('M-11 -4Q-10 -13 -5 -17', 4, .95), 4.2)); }
  function pizza(warm) { // the point is below
    return solid('M-50 -34Q0 -62 50 -34L10 58Q0 72 -10 58Z', '#FFE08A', flat('M12 -60H60L4 76Z', '#F8C758') + (warm ? line('M-22 24V38M14 40V54', 9, '#FFE9A6') : ''), W) + many([[-18, -18, 13], [20, -12, 13], [0, 22, 12]], function (p) { return dot(p[0], p[1], p[2], '#EE7A6C', 4) + egg(p[0] + 3, p[1] + 4, p[2] * .55, p[2] * .4, '#D65A55') + shine('M' + (p[0] - 7) + ' ' + (p[1] - 1) + 'Q' + (p[0] - 6) + ' ' + (p[1] - 6) + ' ' + (p[0] - 1) + ' ' + (p[1] - 7), 2.8, .8); }) +
      many([[2, -20, 20], [-10, 4, -40], [14, 8, 60], [2, 44, 90]], function (p) { return at(p[0], p[1], p[2], '<path d="M-6 0Q0 -6 6 0Q0 6 -6 0Z" fill="#74BF7E" stroke="' + INK + '" stroke-width="2.6"/>'); }) +
      solid('M-60 -34C-64 -44 -56 -52 -46 -56Q0 -76 46 -56C56 -52 64 -44 60 -34C56 -24 46 -26 40 -30Q0 -50 -40 -30C-46 -26 -56 -24 -60 -34Z', '#EDB46C', flat('M-64 -32Q0 -70 64 -32V-14H-64Z', '#D6924A') + shine('M-46 -47Q-20 -60 6 -60', 5, .8), W);
  }
  function puddingCup(x, y, s, full) { return at(x, y, 0, solid('M-32 -26H32L25 24Q24 30 18 30H-18Q-24 30 -25 24Z', '#F1F6FC', flat('M-36 -14Q-18 -20 0 -14T36 -14V34H-36Z', '#9C6A50') + flat('M12 -30H36V34H4Q18 6 12 -30Z', '#7D5140', .7) + flat('M-29 -4H29L27 12H-27Z', '#FFFDF8') + line('M-18 4Q-12 -2 -6 4T6 4T18 4', 3.4, '#F4A3BC') + shine('M-23 -20L-20 -10', 4, .95), 4.4 / s) + (full || '') , s); }

  var FOOD = {
    chickennuggets: function () { // a bag with a chicken on it, and three nuggets in front
      return at(-6, -4, 0, bag('#7CCFC4', '#55B0A8', flat('M-60 22Q0 4 60 22V72H-60Z', '#FFF0B8') + dot(0, -12, 25, '#FFE28A', 4) + at(0, -9, 0, chick(.82)))) + nugget(-34, 42, -10, .86) + nugget(8, 46, 8, .92, 1) + nugget(48, 42, 20, .86);
    },
    frozenchicken: function () { // a whole chicken on a tray, with frost
      return solid('M-70 26H70L60 54Q58 60 50 60H-50Q-58 60 -60 54Z', '#9CC4F4', flat('M24 22H76V66H8Z', '#7AA5E2') + shine('M-54 36L-49 47', 4.6, .9), W) + at(-4, -4, 0, chickenBody(false)) + box(-74, 20, 148, 13, 6.5, '#CFE3FC', 4.4) +
        solid('M-45 -26C-40 -46 -20 -50 -4 -49C16 -49 34 -44 41 -26C42 -18 33 -17 31 -24C28 -30 21 -30 19 -22C17 -12 8 -13 6 -21C3 -28 -5 -28 -8 -22C-11 -15 -19 -16 -21 -22C-24 -28 -31 -26 -34 -20C-37 -14 -46 -18 -45 -26Z', '#F6FCFF', flat('M14 -54H48V-10H10Q20 -30 14 -54Z', '#CFE6F8') + shine('M-34 -34Q-26 -42 -14 -43', 4, 1), 4) + flake(-58, -44, 11, '#7FB3EC', 3.6) + flake(12, -64, 9, '#7FB3EC', 3.4);
    },
    franks: function () { // a flat pack, one frank sticks out
      return solid(rr(-60, -50, 120, 104, 12), '#E9F3FD', flat('M24 -54H64V58H10Z', '#CADDF3'), W) + frank(0, -27, 0, .92) + frank(0, 3, 0, .92) + frank(0, 33, 0, .92) + '<rect x="-60" y="-50" width="120" height="104" rx="12" fill="#FFFFFF" opacity=".16"/>' + solid('M-62 -58H62V-34Q0 -22 -62 -34Z', '#F2778B', flat('M22 -60H66V-20H12Z', '#D65A74') + flat('M-66 -40Q0 -28 66 -40V-20H-66Z', '#FFE28A'), W) + shine('M-48 -48H-24', 4.4, .85) +
        solid(round(38, 34, 23), '#FFE28A', flat('M46 8H70V60H34Z', '#F5C653'), 4) + at(38, 34, -28, solid('M-15 -5H15Q19 0 15 5H-15Q-19 0 -15 -5Z', '#E98472', '', 3) + line('M-10 -1q3 -3 6 0t6 0t6 0', 2.4, '#FFF3C4'));
    },
    fries: function () { // a red bag, torn open, with fries
      return many([[-32, -26, -16, 32], [-18, -26, -6, 44], [-3, -26, 3, 38], [12, -26, 0, 46], [26, -26, 9, 36], [36, -24, 18, 28], [-24, -22, 8, 30], [5, -22, -8, 28]], function (p) { return fry(p[0], p[1] + 6, p[2], p[3]); }) +
        solid('M-48 -30L-36 -22L-25 -31L-13 -22L0 -31L13 -22L25 -31L36 -22L48 -30C54 0 52 34 46 62Q0 72 -46 62C-52 34 -54 0 -48 -30Z', '#EF6F78', flat('M26 -36H60V74H16Q34 30 26 -36Z', '#CF5263') + flat('M-60 40Q0 26 60 40V54Q0 40 -60 54Z', '#FFFDF8') + shine('M-41 -8Q-43 10 -41 28', 5, .75), W) +
        at(0, 11, 12, solid('M-22 2C-26 -14 -10 -20 2 -18C18 -20 28 -8 24 4C20 18 6 18 -4 17C-14 18 -20 12 -22 2Z', '#E3B27A', flat('M10 -24C16 -4 8 10 -14 20H34V-24Z', '#C48F56') + many([[-10, -4], [2, -8], [6, 5], [-6, 8]], function (p) { return egg(p[0], p[1], 2.4, 1.7, '#A6713C'); }) + shine('M-15 -5Q-12 -11 -6 -12', 3, .8), 4));
    },
    fishsticks: function () { // a blue box with a fish, and two sticks
      return solid('M44 -40L60 -52V28L44 42Z', '#5E8FD6', '', W) + solid('M-54 -40H44L60 -52H-40Z', '#B9D6FA', '', W) + solid('M-54 -40H44V42H-54Z', '#86B2F0', flat('M-60 16Q-42 8 -26 16T8 16T48 14V50H-60Z', '#5E9BE2') + shine('M-45 -30V-6', 5, .85), W) +
        at(-6, -10, 0, solid('M-30 0C-20 -18 8 -20 24 -4L38 -16Q34 0 38 16L24 4C8 20 -20 18 -30 0Z', '#FFE28A', flat('M-30 4C-10 14 14 10 40 2V24H-30Z', '#F5C04F') + line('M-10 -10Q-4 0 -10 10', 3, INK), 4) + dot(-18, -3, 2.8, INK, 0)) + stick(-22, 48, -5, .98) + stick(34, 46, 8, .98);
    },
    peas: function () { // a green bag, cut open at the corner
      return at(0, 4, 0, at(-10, -6, -6, bag('#A8DE94', '#7DC374', dot(0, 6, 30, PAPER, 4) + at(2, 8, -28, solid('M-32 0C-18 -20 18 -20 32 0C18 14 -18 14 -32 0Z', '#74BF6C', flat('M-34 2C-14 12 14 12 34 2V20H-34Z', '#54A055'), 3.6) + many([-15, 0, 15], function (x) { return dot(x, -2, 7, '#B6E69A', 2.8); })))) + pea(20, 54, 11) + pea(42, 56, 11.5) + pea(62, 58, 10) + pea(33, 38, 10.5) + pea(54, 40, 10), .93);
    },
    icecreamtub: function () { // a big round tub, the lid leans behind it: strawberry and mint
      return at(34, -26, 18, solid('M-34 0A34 34 0 1 1 34 0A34 34 0 1 1 -34 0Z', '#8F9FEA', flat('M10 -40C30 -10 18 20 -14 32V40H40V-40Z', '#6E7FD0') + '<circle r="24" fill="none" stroke="#C5CEF8" stroke-width="4"/>', W)) +
        solid('M-46 -10C-50 -28 -34 -36 -26 -34C-24 -48 -4 -50 2 -40C14 -50 32 -42 32 -30C44 -30 50 -20 46 -8Z', '#FFB3C7', flat('M0 -56C-6 -36 6 -20 0 0H60V-56Z', '#BDEFD6') + flat('M36 -40C44 -24 40 -10 30 0H60V-40Z', '#97DDBB') + many([[14, -28], [26, -18], [10, -14]], function (p, i) { return box(p[0], p[1], 8, 5, 1.6, '#7D5140', 0); }) + line('M-32 -22Q-22 -14 -10 -24', 3.6, '#F0859F') + shine('M-37 -18Q-35 -26 -28 -27', 4.4, 1), W) +
        solid('M-52 -8H52L43 56Q42 62 35 62H-35Q-42 62 -43 56Z', '#C6CEF9', flat('M20 -12H58V66H8Q30 30 20 -12Z', '#9FABEC') + flat('M-60 34Q-45 24 -30 34T0 34T30 34T60 34V70H-60Z', '#FFB3C7') + flat('M20 32Q38 22 60 34V70H10Z', '#EF8FAA') + shine('M-40 6L-37 22', 5, .95), W) + box(-57, -14, 114, 15, 7.5, '#E6EAFD', 4.4) +
        at(0, 21, 0, at(-7, 0, -12, solid('M-13 -4H13L2 20Q0 23 -2 20Z', '#F3BE7E', line('M-8 -4L6 12M8 -4L-6 12', 2, '#C98B48'), 3.2) + solid('M-14 -4C-16 -18 -8 -22 0 -22S16 -18 14 -4Z', '#FF9DB8', shine('M-7 -12Q-6 -16 -2 -17', 2.6, .9), 3.2))).replace('translate(-7', 'translate(0');
    },
    pizzaslice: function () { return at(0, 0, 0, solid(rr(-60, -64, 112, 128, 9), '#B79BE8', flat('M24 -70H60V70H6Z', '#9A7BD2') + flat('M-64 34Q-34 22 -6 32T60 30V46Q26 40 -6 46T-64 48Z', '#FFE28A') + shine('M-50 -50V-16', 5, .85), W) + at(12, 6, 10, pizza(), .84)); },
    waffles: function () { // two waffles, one leans on the other
      return at(14, -10, 10, waffle(1, '#F0BE74', '#D99C50')) + at(-13, 12, -8, waffle(1, '#F7CB85', '#E5A95B'));
    },
    cheese: function () { return at(0, 0, 0, cheeseWedge(), 1.08); },
    eggs: function () { // a carton with four eggs
      return solid('M-56 -30L-46 -58Q-44 -62 -38 -62H50Q56 -62 58 -57L64 -30Z', '#C9BEEA', flat('M20 -66H70V-26H14Z', '#A798D4') + shine('M-38 -52H-16', 4.6, .85), W) + wholeEgg(-41, -10, '#FFF7EC', '#EBDCD6') + wholeEgg(-12, -10, '#F3C6A6', '#DDA27F') + wholeEgg(17, -10, '#FFF7EC', '#EBDCD6') + wholeEgg(46, -10, '#CDE7F2', '#A6CCE0') +
        solid('M-66 -4Q-56 12 -41 12Q-34 12 -27 -2Q-20 12 -12 12T2 -2Q9 12 17 12T31 -2Q38 12 46 12Q60 10 68 -4L62 42Q60 50 52 50H-50Q-58 50 -60 42Z', '#C9BEEA', flat('M28 -8H76V56H12Z', '#A798D4') + line('M-26 22V42M2 22V42M31 22V42', 4, '#8F80C2') + shine('M-51 20L-49 36', 4.6, .9), W);
    },
    yogurtcup: function () { // a blueberry yogurt with a spoon
      return at(28, -34, 24, solid('M-5 34V-14C-14 -18 -14 -36 0 -36S14 -18 5 -14V34Z', '#FFD466', flat('M1 -40H16V40H2Z', '#EFB23F'), 4.2)) + solid('M-46 -14C-46 -30 -32 -30 -26 -28C-22 -42 2 -42 6 -32C16 -38 26 -34 28 -26C40 -28 46 -22 46 -14Z', '#DCD0F8', flat('M10 -40C4 -26 20 -20 14 -10H54V-40Z', '#BBA9EA') + shine('M-34 -20Q-30 -24 -25 -22', 4, 1), W) + at(-12, -34, 0, at(0, 0, 10, root.ChefShake.piece.blueberries()), .78) + at(9, -31, 0, at(0, 0, -20, root.ChefShake.piece.blueberries()), .7) +
        solid('M-48 -12H48L37 54Q36 62 28 62H-28Q-36 62 -37 54Z', PAPER, flat('M-60 22Q-40 12 -20 20T20 20T60 18V70H-60Z', '#9AA8EE') + flat('M20 -16H54V66H8Q30 30 20 -16Z', '#6B7BD0', .32) + shine('M-38 -2L-35 12', 5, 1), W) + box(-54, -20, 108, 15, 7.5, '#B9C3F6', 4.4) + shine('M-44 -14H-28', 3.4, .95) + at(-11, 30, -14, at(0, 0, 0, root.ChefShake.piece.blueberries()), .92) + at(14, 34, 16, at(0, 0, 0, root.ChefShake.piece.blueberries()), .82);
    },
    grapes: function () { // a bunch in a bowl
      return line('M4 -40Q2 -52 -6 -62', 11) + line('M4 -40Q2 -52 -6 -62', 4, '#A9834F') + mint(4, -44, 62, .92) + many([[-22, -32], [2, -40], [25, -32], [-42, -10], [-15, -14], [11, -16], [37, -12], [-28, 2], [0, 4], [27, 3]], function (p) { return grape(p[0], p[1], 15.5); }) + bowl('#8FD5CB', '#62B7AE', '');
    },
    pudding: function () { // two chocolate puddings, one is open
      return at(32, -26, 0, puddingCup(0, 0, 1) + solid('M-37 -34H37Q41 -30 37 -26H-37Q-41 -30 -37 -34Z', '#F9C2D3', flat('M8 -38H44V-22H4Z', '#E99AB4'), 4.2)) +
        at(-16, 24, 0, puddingCup(0, 0, 1.14) + at(0, -30, 0, solid('M-38 0A38 11 0 0 1 38 0A38 11 0 0 1 -38 0Z', '#E3EBF6', egg(0, 1, 32, 8, '#8A5A46') + shine('M-18 -1Q-8 -4 2 -4', 3.4, .7), 4.2) + solid('M-16 0C-20 -8 -12 -12 -8 -11C-8 -18 2 -24 5 -24C6 -18 12 -16 11 -11C18 -11 20 -4 15 0Q0 6 -16 0Z', PAPER, flat('M4 -28C2 -14 12 -8 6 6H24V-28Z', '#E4DDF0'), 3.8) + dot(3, -25, 6.5, '#EC5F74', 3.4)));
    }
  };

  // ---- the same food when it is ready. On a plate; cooked.fries(false) leaves the plate out
  function plate(c, d) { return shadow(0, 60, 58, 6, .14) + solid('M-72 30H72Q66 58 36 58H-36Q-66 58 -72 30Z', c || '#A9C9F6', flat('M22 26H78V64H4Z', d || '#7FA8E4'), W) + oval(0, 30, 73, 20, PAPER, W) + '<ellipse cx="0" cy="31" rx="54" ry="12.500" fill="#EDF0FA"/>'; }
  function puff(l) { return many(l, function (p) { return line('M' + p[0] + ' ' + p[1] + 'q-7 -7 0 -14t0 -13', 4.4, '#B9CBE6'); }); }
  function mint(x, y, t, s) { return at(x, y, t, solid('M0 0C-15 -10 -16 -32 0 -46C16 -32 15 -10 0 0Z', '#8ED19B', flat('M0 2V-48C22 -30 18 -8 0 2Z', '#69B987') + line('M0 -6V-34', 3, '#D5F1DC'), 4 / s), s); }
  var READY = {
    chickennuggets: ['#8FD5CB', '#62B7AE', function () { return nugget(-36, 12, -8, .98) + nugget(-6, -2, 14, .98, 1) + nugget(-14, 24, 4, .98) + nugget(16, 20, -12, .9, 1) + at(42, 18, 0, solid('M-22 -8H22L17 16Q15 20 10 20H-10Q-15 20 -17 16Z', PAPER, flat('M6 -12H26V24H0Z', '#E4DDF0'), 4) + oval(0, -8, 22, 7.5, '#EE6C66', 4) + shine('M-10 -9Q-4 -12 4 -11', 3, .8)); }],
    frozenchicken: ['#F6B7C8', '#E48DA6', function () { return mint(-40, 36, -66, .72) + mint(40, 38, 70, .72) + at(-4, -6, 0, chickenBody(true)) + puff([[-26, -43], [2, -46]]); }],
    franks: ['#FFE08A', '#F2BE52', function () { // a hot dog
      return solid('M-52 -6C-60 -26 -42 -34 -30 -34H34C50 -34 62 -22 54 -4Z', '#F2C383', flat('M-60 -14H64V4H-60Z', '#DDA05A') + shine('M-38 -25H-8', 4.6, .9), W) + frank(0, -4, 0, 1.24, true) + line('M-46 -8q9 -12 18 0t18 0t18 0t18 0t18 0', 9) + line('M-46 -8q9 -12 18 0t18 0t18 0t18 0t18 0', 4.6, '#FFD84F') + solid('M-58 2Q0 16 58 2C64 22 48 34 34 34H-34C-48 34 -64 22 -58 2Z', '#F2C383', flat('M-64 20H66V40H-64Z', '#DDA05A') + shine('M-44 14Q-34 17 -20 18', 4.4, .85), W); }],
    fries: ['#A5DCB8', '#74BF92', function () { // fries in a paper cone
      return at(0, 6, 0, many([[-24, -8, -20, 38], [-12, -10, -9, 50], [1, -10, 2, 46], [14, -10, 7, 52], [26, -8, 17, 40], [-19, -4, 6, 34], [8, -4, -6, 34]], function (p) { return fry(p[0], p[1], p[2], p[3]); }) + solid('M-38 -18Q0 -2 38 -18L29 28Q28 32 23 32H-23Q-28 32 -29 28Z', '#EF6F78', many([-22, 0, 22], function (x) { return flat('M' + (x - 5) + ' -24H' + (x + 5) + 'L' + n1(x * .8 + 4) + ' 38H' + n1(x * .8 - 4) + 'Z', PAPER); }) + flat('M16 -24H44V38H6Z', '#8E3553', .22), W)); }],
    fishsticks: ['#8FB1EE', '#6A90DA', function () { return stick(-18, 20, -4, 1.06) + stick(-8, 2, 3, 1.06) + stick(-14, -17, -5, 1.06) + at(47, 16, 14, solid('M-22 6A22 22 0 0 1 22 6Z', '#FFE16B', flat('M-16 6A16 16 0 0 1 16 6Z', '#FFF6C4') + line('M0 6V-10M0 6L-12 -5M0 6L12 -5', 3, '#F8C93F'), 4)) + mint(40, 6, 34, .5); }],
    peas: ['#F9C2D3', '#EA98B3', function () { return many([[-40, 22], [-24, 26], [-7, 28], [10, 28], [27, 26], [42, 22], [-32, 10], [-15, 13], [3, 14], [20, 13], [35, 10], [-22, -2], [-5, -1], [12, -1], [27, -3], [-11, -14], [5, -15], [18, -14], [2, -26]].sort(function (a, b) { return a[1] - b[1]; }), function (p) { return pea(p[0], p[1], 10.5); }) + solid('M-13 -34L6 -42L18 -30V-22L0 -12L-13 -24Z', '#FFF0A8', flat('M-1 -21L18 -30V-14L0 -8Z', '#F5CE62') + line('M-13 -34L-1 -22L18 -30M-1 -22V-12', 2.4, '#E3B446'), 4); }],
    icecreamtub: [null, null, function (p) { // two scoops in a glass dish. It has its own foot, so no plate
      function sc(x, y, c, d, t) { return at(x, y, 0, solid('M-30 8C-36 -20 -20 -34 0 -34S36 -20 30 8C28 18 18 18 14 11C8 20 -2 18 -6 11C-14 20 -28 18 -30 8Z', c, flat('M8 -38C26 -14 20 8 4 22H40V-38Z', d) + (t || '') + shine('M-21 -6Q-19 -20 -8 -25', 5, 1), W)); }
      return shadow(0, 62, 44, 6, .14) + at(34, -46, 24, box(-5, -26, 10, 52, 3, '#EDBE80', 4) + line('M-1 -18V14', 2.6, '#C98B48')) + sc(-22, -12, '#FFB3C7', '#F28BA7') + sc(23, -12, '#BDEFD6', '#8FD8B4', many([[-12, -8], [2, -18], [8, -2], [-2, 4], [18, -10]], function (q) { return box(q[0] - 4, q[1] - 2, 8, 5, 1.6, '#7D5140', 0); })) + sc(0, -36, '#FFF4D2', '#F3DBA0') + dot(2, -70, 7, '#EC5F74', 4) + solid('M-8 34H8L9 50H-9Z', '#BBDCF1', '', 4.2) + solid('M-56 -2H56C54 26 34 38 14 38H-14C-34 38 -54 26 -56 -2Z', '#DFF1FB', flat('M22 -6H62V44H-2Q30 26 22 -6Z', '#B4D6EC') + shine('M-42 8Q-38 20 -28 26', 5, 1), W) + box(-34, 48, 68, 12, 6, '#DFF1FB', 4.4); }],
    pizzaslice: ['#C3B5EE', '#9D8CD6', function () { return '<g transform="translate(-3 6) rotate(64) scale(.84 .88)">' + pizza(true) + '</g>' + puff([[-20, -34], [4, -42]]); }],
    waffles: ['#F49AAE', '#DB7490', function () { // two waffles, syrup, cream and berries
      return at(0, 18, 0, solid('M-54 -2L-40 -18H40L54 -2V14H-54Z', '#F0BE74', flat('M-60 2H60V20H-60Z', '#D99C50') + line('M-32 4V12M-12 4V12M10 4V12M32 4V12', 4, '#B9762F'), W)) + at(0, 0, 0, solid('M-54 2L-38 -18H38L54 2V14H-54Z', '#F7CB85', line('M-46 -6H46M-22 -20L-30 4M0 -20V4M22 -20L30 4', 4, '#D18E43') + flat('M-60 5H60V20H-60Z', '#E0A356') + line('M-32 7V13M-12 7V13M10 7V13M32 7V13', 4, '#B9762F'), W)) + solid('M-38 -10C-36 -20 34 -22 40 -8C44 0 42 14 36 14S32 4 26 4S22 22 15 22S12 4 4 4S-6 12 -12 12S-14 0 -22 0S-28 8 -33 8S-40 -2 -38 -10Z', '#B9683C', shine('M-22 -11Q-8 -15 8 -14', 4, .7), 4) + solid('M-20 -14C-26 -26 -14 -30 -9 -28C-8 -40 6 -46 8 -46C9 -38 16 -36 14 -28C24 -28 26 -18 19 -13Q0 -6 -20 -14Z', PAPER, flat('M6 -50C4 -30 16 -22 6 -6H30V-50Z', '#E4DDF0'), 4.2) + at(-23, -16, -10, root.ChefShake.piece.strawberry(), .74) + at(25, -14, 0, root.ChefShake.piece.blueberries(), .72); }],
    cheese: ['#8E9FE8', '#6C7ECF', function () { // a toasted sandwich, cut in two
      return at(0, -2, 0, solid('M-54 20L-50 10H50L54 20V32Q54 37 49 37H-49Q-54 37 -54 32Z', '#F0BE7E', flat('M20 6H60V42H12Z', '#D99C55'), W) + solid('M-57 6H57V14C57 22 48 22 47 16C44 14 40 16 39 20C38 34 25 34 24 20C22 15 14 15 12 18C11 25 1 25 0 18C-3 14 -9 15 -11 20C-13 42 -30 42 -31 20C-33 15 -40 15 -43 18C-46 23 -57 22 -57 14Z', '#FFD75E', flat('M22 2H62V40H16Z', '#F2B93F') + shine('M-24 20V28', 4, .9), 4.2) + solid('M-54 -4L-39 -24Q-37 -27 -32 -27H32Q37 -27 39 -24L54 -4V6Q54 11 49 11H-49Q-54 11 -54 6Z', '#F8D59F', line('M-24 -30L-40 -2M4 -30L-12 -2M32 -30L18 -2', 6, '#DE9F58') + flat('M-60 -3H60V16H-60Z', '#E2A964') + flat('M24 -3H60V16H18Z', '#C98B48') + shine('M-34 -21H-30', 4, .9), W)); }],
    eggs: ['#9FD9C9', '#70BBA8', function () { // sunny side up, with toast
      return at(34, -14, 12, solid('M-26 24V-6C-34 -12 -30 -28 -16 -28H16C30 -28 34 -12 26 -6V24Z', '#E0A35E', '<path d="M-19 18V-9C-26 -13 -22 -21 -13 -21H13C22 -21 26 -13 19 -9V18Z" fill="#FBE0B4"/>' + solid(rr(-10, -10, 20, 16, 4), '#FFEFA0', '', 3), W)) + solid('M-58 22C-66 8 -50 0 -42 2C-38 -14 -16 -14 -8 -4C6 -12 26 -4 24 8C40 10 42 28 26 32C14 42 -4 38 -12 36C-28 44 -54 40 -58 22Z', PAPER, flat('M-62 24C-40 34 -10 28 40 20V46H-62Z', '#E9E3F3'), W) + solid('M-34 14A19 15 0 0 1 4 14A19 15 0 0 1 -34 14Z', '#FFC94D', flat('M-36 18Q-10 28 6 6V34H-36Z', '#F2A836') + shine('M-26 10Q-22 4 -14 4', 4.4, 1), 4.2); }],
    yogurtcup: ['#FFD9E3', '#F0AFC2', function () { // a bowl with fruit and crunchy bits
      return at(0, -6, 0, solid('M-52 -6C-50 24 -32 40 -16 40H16C32 40 50 24 52 -6Z', '#9AA8EE', flat('M20 -10H58V46H-4Q28 28 20 -10Z', '#7383D4') + line('M-52 12Q0 28 52 12', 5, '#C9D1FA') + shine('M-39 6Q-36 20 -28 27', 4.6, .9), W) + oval(0, -6, 56, 18, PAPER, W) + '<ellipse cx="0" cy="-5" rx="45" ry="12" fill="#DCD0F8"/>' + at(-26, -14, -12, root.ChefShake.piece.strawberry(), .86) + at(1, -20, 0, root.ChefShake.piece.blueberries(), .86) + at(25, -14, 14, root.ChefShake.piece.kiwi(), .82) + many([[-9, 1], [6, 3], [16, 4], [-1, 6]], function (p, i) { return box(p[0], p[1] - 3, 8, 6, 2.4, '#E5A95B', 2.6); })); }],
    grapes: ['#FFE08A', '#F2BE52', function () { return line('M-34 -2Q-44 -18 -54 -20', 10) + line('M-34 -2Q-44 -18 -54 -20', 3.6, '#A9834F') + mint(-34, -4, 12, .74) + many([[-24, -2], [0, -12], [22, -8], [-34, 14], [-12, 8], [12, 6], [36, 8], [-20, 24], [4, 24], [26, 22]], function (p) { return grape(p[0], p[1], 14.5); }); }],
    pudding: ['#B8E3F2', '#8BC4DC', function () { // turned out of its cup, with cream and a cherry
      return solid('M-34 -26Q-33 -34 -25 -34H25Q33 -34 34 -26L46 28Q44 38 0 38T-46 28Z', '#A8755A', flat('M12 -38H50V42H4Q24 10 12 -38Z', '#865642') + shine('M-28 -14L-35 14', 5.4, .65), W) + solid('M-34 -26C-34 -38 34 -38 34 -26C36 -14 38 0 32 0S26 -10 20 -12S14 8 7 8S2 -10 -5 -10S-12 -2 -18 -2S-20 -12 -26 -12S-37 -16 -34 -26Z', '#5F3B36', shine('M-18 -28Q-4 -31 10 -30', 4, .65), 4) + at(0, -30, 0, solid('M-22 2C-27 -8 -16 -13 -11 -12C-10 -22 2 -28 6 -28C8 -20 15 -18 14 -12C24 -12 26 -2 20 2Q0 9 -22 2Z', PAPER, flat('M6 -32C4 -14 16 -8 8 10H30V-32Z', '#E4DDF0'), 4.2) + dot(4, -30, 8, '#EC5F74', 4) + shine('M1 -32Q2 -35 5 -35', 2.4, .9)); }]
  };
  var COOKED = {}; Object.keys(READY).forEach(function (k) { COOKED[k] = function (p) { var r = READY[k]; return (r[0] && p !== false ? plate(r[0], r[1]) : '') + r[2](p); }; });

  // ================================================================
  // POPSICLES
  // ================================================================
  function darker(c, k) { return '#' + [1, 3, 5].map(function (i) { return ('0' + Math.round(parseInt(c.substr(i, 2), 16) * (k || .84)).toString(16)).slice(-2); }).join(''); }
  function limeWheel(r, w) { return dot(0, 0, r, '#8CCB5E', w) + dot(0, 0, r * .8, '#F4FAD8', 0) + many(range(8), function (i) { return at(0, 0, i * 45, flat('M0 ' + n1(-r * .12) + 'L' + n1(-r * .24) + ' ' + n1(-r * .62) + 'Q0 ' + n1(-r * .8) + ' ' + n1(r * .24) + ' ' + n1(-r * .62) + 'Z', '#BFE37A')); }); }
  function cherries(s) { return at(0, 0, 0, line('M-9 6Q-6 -14 8 -22M12 8Q14 -10 8 -22', 6) + line('M-9 6Q-6 -14 8 -22M12 8Q14 -10 8 -22', 2.6, '#7DBB63') + many([[-11, 10], [13, 13]], function (p) { return solid(round(p[0], p[1], 11), '#EE5F78', egg(p[0] + 5, p[1] + 5, 9, 9, '#CB4561') + shine('M' + (p[0] - 6) + ' ' + (p[1] - 1) + 'Q' + (p[0] - 5) + ' ' + (p[1] - 5) + ' ' + (p[0] - 1) + ' ' + (p[1] - 6), 2.8, .95), 3.8); }), s); }
  function vanillaFlower() { return many(range(5), function (i) { return at(0, 0, i * 72, solid('M0 0C-12 -6 -11 -24 0 -26C11 -24 12 -6 0 0Z', '#FFF9E2', flat('M0 2V-28C14 -20 10 -6 0 2Z', '#F6E3AC'), 3.4)); }) + dot(0, 0, 6.5, '#FFC94D', 3.4); }
  function halfCoconut() { return solid('M-25 -6H25C25 14 14 23 0 23S-25 14 -25 -6Z', '#A97A5E', flat('M8 -8H28V26H-2Q16 12 8 -8Z', '#875C48') + line('M-15 5L-11 13M-2 9V17', 2.6, '#CDA183'), 3.8) + '<ellipse cx="0" cy="-7" rx="25" ry="11" fill="#FFFFFF" stroke="#514168" stroke-width="3.800"/>' + egg(0, -5.5, 16, 5.5, '#DDEBF5'); }
  var BASES = [
    { id: 'vanilla', name: 'Vanilla milk', color: '#FFF1C4', shade: '#F1DA98', trim: ['#8FB1EE', '#6D90D8'], pic: vanillaFlower },
    { id: 'chocolate', name: 'Chocolate milk', color: '#BC8A6B', shade: '#9C6B50', trim: ['#F9C2D3', '#E99AB4'], pic: function () { return at(0, 0, -10, root.ChefShake.piece.chocolate(), 1.06); } },
    { id: 'strawberry', name: 'Strawberry milk', color: '#FFB6C8', shade: '#F28FA9', trim: ['#A5DCB8', '#74BF92'], pic: function () { return at(0, 0, 0, root.ChefShake.piece.strawberry(), 1.1); } },
    { id: 'mint', name: 'Mint cream', color: '#BCEFD5', shade: '#8DD6B1', trim: ['#A8755A', '#865642'], pic: function () { return mint(-3, 18, -26, .8) + mint(3, 18, 28, .8); } },
    { id: 'lime', name: 'Lime juice', color: '#D2EE86', shade: '#AED65A', trim: ['#F7A9BD', '#E07F9A'], pic: function () { return mint(4, -14, 62, .5) + at(-2, 2, 0, limeWheel(22, 3.8)); } },
    { id: 'blueberry', name: 'Blueberry juice', color: '#8E9FEA', shade: '#6C7DD0', trim: ['#FFE08A', '#F2BE52'], pic: function () { return at(-9, 5, 0, root.ChefShake.piece.blueberries(), .72) + at(10, -3, 0, root.ChefShake.piece.blueberries(), .72); } },
    { id: 'cherry', name: 'Cherry juice', color: '#F0708A', shade: '#D14F6D', trim: ['#8FD5CB', '#62B7AE'], pic: function () { return cherries(1); } },
    { id: 'coconut', name: 'Coconut milk', color: '#FDFEFF', shade: '#D8E6F3', trim: ['#C3B5EE', '#9D8CD6'], pic: halfCoconut }
  ];
  function base(k) { if (typeof k === 'number') return BASES[k]; for (var i = 0; i < BASES.length; i++) if (BASES[i].id === k) return BASES[i]; return null; }
  function tone(c, d) { var b = base(c); return b ? [b.color, b.shade] : [c || '#FFB6C8', d || darker(c || '#FFB6C8')]; }

  // a glass jug. 0,0 is the lip, at the top left; upright it stands on y = 200 and reaches to x = 186. It pours to the left
  var JUG = [[0, 0], [28, 34], [20, 180], [36, 198], [126, 198], [142, 180], [136, 0]];
  function liquidTop(tilt, level) { // how high the drink stands in the jug (y, seen from the lip). It always lies flat, and never higher than the lip
    var a = -tilt * Math.PI / 180, P = JUG.map(function (p) { return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; });
    function below(h) { var out = [], i, s = 0; for (i = 0; i < P.length; i++) { var p = P[i], q = P[(i + 1) % P.length], pi = p[1] >= h, qi = q[1] >= h; if (pi) out.push(p); if (pi !== qi) { var t = (h - p[1]) / (q[1] - p[1]); out.push([p[0] + t * (q[0] - p[0]), h]); } } for (i = 0; i < out.length; i++) { var u = out[i], v = out[(i + 1) % out.length]; s += u[0] * v[1] - v[0] * u[1]; } return Math.abs(s) / 2; }
    var lo = Math.min.apply(null, P.map(function (p) { return p[1]; })), hi = Math.max.apply(null, P.map(function (p) { return p[1]; })), want = below(-9999) * .84 * Math.max(0, Math.min(1, level)), i, m;
    for (i = 0; i < 26; i++) { m = (lo + hi) / 2; if (below(m) > want) lo = m; else hi = m; }
    return tilt > 0 ? Math.max(0, lo) : lo;
  }
  function stays(tilt) { // how much stays in the jug at this tilt: it runs out as long as the level is higher
    var lo = 0, hi = 1, i, m; if (!(tilt > 0)) return 1; for (i = 0; i < 18; i++) { m = (lo + hi) / 2; if (liquidTop(tilt, m) > 0) lo = m; else hi = m; } return Math.round(lo * 100) / 100;
  }
  function basejug(k, tilt, level) {
    var b = base(k) || BASES[0], t = tilt || 0, lv = level === undefined ? 1 : level, h = n1(liquidTop(t, lv)), H = 'M136 30H164Q184 30 181 50L172 126Q169 146 150 146H142';
    return at(0, 0, -t, line(H, 21) + line(H, 11.5, b.trim[0]) + solid('M0 0Q3 -8 12 -8H128Q137 -8 137 0L143 180Q143 200 124 200H38Q19 200 20 180L27 40Q26 22 8 10Q0 5 0 0Z', '#EEF7FE', (lv > 0 ? at(0, 0, t, rect(-500, h, 1000, 900, b.color) + rect(-500, h, 1000, 9, WHITE, .55)) : '') + flat('M112 -12H150V206H84Q120 120 112 -12Z', INK, .08) + shine('M40 34L35 150', 7, .9), 5) +
      solid('M20 178Q50 186 82 186T143 178V186Q143 204 124 204H38Q19 204 19 186Z', b.trim[0], flat('M108 170H150V210H92Z', b.trim[1])) + dot(84, 104, 37, PAPER, 4.4) + at(84, 104, 0, b.pic()));
  }
  function stream(k, x, y1, y2, w) { // what runs out of the jug. x, y1 is the lip, y2 the place where it lands
    var c = tone(k), r = (w || 20) / 2; if (r < 1 || y2 <= y1) return '';
    return line('M' + x + ' ' + y1 + 'Q' + (x - r) + ' ' + (y1 + 4) + ' ' + (x - r) + ' ' + (y1 + 26) + 'V' + n1(y2 - r - 4), 2 * r + 9) + line('M' + x + ' ' + y1 + 'Q' + (x - r) + ' ' + (y1 + 4) + ' ' + (x - r) + ' ' + (y1 + 26) + 'V' + n1(y2 - r + 2), 2 * r, c[0]) + line('M' + n1(x - r * .4) + ' ' + (y1 + 34) + 'V' + (y2 - 2), r * .5, c[1]) + egg(x - r, y2, r * 2.6, r * .62, c[0]) + line('M' + n1(x - r * 3.6) + ' ' + y2 + 'q' + n1(r * .9) + ' ' + n1(-r) + ' ' + n1(r * 1.7) + ' 0M' + n1(x + r * 1.6) + ' ' + y2 + 'q' + n1(-r * .9) + ' ' + n1(-r) + ' ' + n1(-r * 1.7) + ' 0', 3.6, c[1]);
  }

  // the pieces, about 40 wide
  function chipOf(x, y, t, s) { return at(x, y, t, solid('M-12 8C-12 1 -5 -2 -3 -9Q-2 -13 1 -12C6 -11 5 -3 11 2Q13 5 12 8Q0 13 -12 8Z', '#8A5A46', flat('M3 -14H14V12H2Z', '#6A4136') + shine('M-6 5Q-5 1 -2 -1', 2.4, .75), 3.4 / s), s); }
  function spr(x, y, t, c, s) { return at(x, y, t, solid('M-6 -4H6A4 4 0 0 1 6 4H-6A4 4 0 0 1 -6 -4Z', c, shine('M-5 -1H0', 1.8, .7), 2.8 / (s || 1)), s || 1); }
  var SPR = ['#F5708F', '#7FA8F2', '#FFD257', '#79CF9B', '#B08CE6', '#FF9FB6'];
  function gummy(c, d, s, w) {
    var P = [[-11, -22, 6.5, 6.5], [11, -22, 6.5, 6.5], [0, -13, 15, 13], [0, 7, 14.5, 15], [-15, 1, 6.5, 6], [15, 1, 6.5, 6], [-10, 20, 8.5, 7.5], [10, 20, 8.5, 7.5]], k = w / s;
    return at(0, 1, 0, many(P, function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[3] + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="' + n1(k * 1.5) + '"/>'; }) + many(P, function (p) { return egg(p[0], p[1], p[2], p[3], c); }) + egg(5, 9, 9, 12, d, 0, .55) + egg(11, 21, 6, 5, d, 0, .8) + egg(16, 2, 4, 4, d, 0, .8) + egg(0, 5, 8, 9, WHITE, 0, .28) + egg(0, -9, 6.5, 5, WHITE, 0, .45) + dot(-6, -15, 1.9, INK, 0) + dot(6, -15, 1.9, INK, 0) + egg(0, -11, 2.2, 1.6, INK) + shine('M-10 -13Q-9 -19 -5 -21', 2.8, .9), s);
  }
  function raspberry(s, w, leafy) {
    var L = [[-16, -11], [-5, -14], [7, -14], [17, -10], [-20, 0], [-10, -3], [2, -4], [13, -2], [21, 1], [-15, 9], [-4, 7], [8, 8], [17, 11], [-9, 18], [3, 18], [11, 19], [-2, 26]];
    return at(0, 0, 0, solid('M0 -21C16 -24 29 -13 26 3C23 18 11 32 0 33C-11 32 -23 18 -26 3C-29 -13 -16 -24 0 -21Z', '#EE5B80', flat('M12 -26C22 -2 14 20 -8 34H34V-26Z', '#CC3F68') + many(L, function (p, i) { return dot(p[0], p[1], 6.4, p[0] > 9 ? '#DB4A72' : '#F4799A', 0).replace('/>', ' stroke="#B8335C" stroke-width="1.8"/>') + dot(p[0] - 2, p[1] - 2, 1.6, WHITE, 0).replace('/>', ' opacity=".85"/>'); }), w / s) + (leafy ? solid('M0 -16C-5 -10 -11 -10 -17 -13C-17 -18 -14 -21 -11 -22C-15 -26 -15 -30 -14 -32C-8 -32 -4 -30 0 -26C4 -30 8 -32 14 -32C15 -30 15 -26 11 -22C14 -21 17 -18 17 -13C11 -10 5 -10 0 -16Z', '#8ED19B', flat('M3 -34H20V-8H4Z', '#69B987'), w * .9 / s) : ''), s);
  }
  function marsh(x, y, t, s, c, d) { return at(x, y, t, solid('M-20 -13A20 8 0 0 1 20 -13V12A20 8 0 0 1 -20 12Z', c, flat('M7 -24H24V24H2Z', d) + shine('M-14 -2V8', 3.6, 1), 4 / s) + '<ellipse cx="0" cy="-12" rx="17" ry="6" fill="#FFFFFF" opacity=".9"/>', s); }
  function scoopBall(c, d, w) { return solid('M-20 9C-25 4 -20 -2 -17 -2C-17 -13 -9 -19 0 -19S17 -13 17 -2C20 -2 25 4 20 9C18 14 11 14 9 11C5 16 -1 16 -4 12C-8 16 -17 15 -20 9Z', c, flat('M6 -24C17 -10 12 6 2 18H26V-24Z', d) + line('M-17 -1Q-12 4 -7 1T4 2T17 -1', 2.6, d) + shine('M-11 -6Q-10 -12 -4 -14', 3.4, 1), w || 3.6); }
  function miniCookie() { return solid(round(0, 0, 19.5), '#EDBE80', flat('M8 -22C18 -4 8 12 -12 18L0 24H24V-22Z', '#D79F5E') + many([[-8, -7, 10], [5, -9, 40], [-1, 3, -10], [11, 3, 0], [-10, 9, 30], [4, 12, 70]], function (p) { return at(p[0], p[1], p[2], '<rect x="-3.600" y="-3" width="7.200" height="6" rx="2.400" fill="#6A4136"/>'); }) + shine('M-14 -4Q-12 -11 -5 -14', 2.8, .85), 3.6); }
  var PIECE = {
    kiwi: shakePiece('kiwi'), strawberry: shakePiece('strawberry'), blueberry: shakePiece('blueberries'), mango: shakePiece('mango'),
    raspberry: function () { return at(0, -3, 0, raspberry(.7, 3.6)); }, pineapple: shakePiece('pineapple'), cookie: miniCookie,
    chocochip: function () { return chipOf(-7, -9, -8, 1.02) + chipOf(11, 1, 10, .92) + chipOf(-9, 12, 0, .86); },
    marshmallow: function () { return marsh(-6, -4, -14, .72, WHITE, '#DAD2F0') + marsh(8, 8, 18, .62, '#FFC4D6', '#F095B2'); },
    sprinkles: function () { return spr(-14, -10, 65, SPR[0], .86) + spr(3, -15, -15, SPR[1], .86) + spr(15, -3, 60, SPR[3], .86) + spr(-1, 1, -40, SPR[2], .86) + spr(-14, 10, 5, SPR[4], .86) + spr(6, 15, 25, SPR[0], .86); },
    gummybear: function () { return gummy('#7BD08E', '#4CAC68', .68, 3.4); },
    icecreamscoop: function () { return scoopBall('#FFA9C0', '#EE829F'); }
  };
  function bowl(c, d, back) { return back + solid('M-58 4H58C56 34 38 56 20 56H-20C-38 56 -56 34 -58 4Z', c, flat('M22 0H64V62H-4Q34 36 22 0Z', d) + line('M-58 20Q0 34 58 20', 5, WHITE, ' opacity=".6"') + shine('M-45 14Q-42 30 -32 41', 5, .85), W) + box(-26, 54, 52, 10, 5, d, 4.2) + box(-64, -5, 128, 14, 7, c, 4.4) + shine('M-52 1H-30', 3.4, .9); }
  var ICON = {
    kiwi: shakeFood('kiwi'), strawberry: shakeFood('strawberry'), blueberry: shakeFood('blueberries'), mango: shakeFood('mango'),
    raspberry: function () { return at(-22, -8, -16, raspberry(1.42, W, 1)) + at(28, 20, 16, raspberry(1.16, W, 1)); },
    pineapple: shakeFood('pineapple'), cookie: shakeFood('cookies'),
    chocochip: function () { return bowl('#8FD5CB', '#62B7AE', chipOf(-36, -8, -20, 1.35) + chipOf(36, -8, 18, 1.35) + chipOf(-13, -14, 8, 1.4) + chipOf(15, -16, -10, 1.4) + chipOf(-24, -30, 0, 1.3) + chipOf(26, -31, 16, 1.3) + chipOf(1, -38, -8, 1.45)); },
    marshmallow: function () { return marsh(20, -30, 14, 1.22, '#FFC4D6', '#F095B2') + marsh(-22, -14, -16, 1.3, WHITE, '#DAD2F0') + marsh(32, 26, 8, 1.26, WHITE, '#DAD2F0') + marsh(-16, 36, -8, 1.28, '#BFE0FA', '#93C1EC'); },
    sprinkles: function () { return root.ChefShake.topIcon.sprinkles(); },
    gummybear: function () { return at(-27, -14, -12, gummy('#F5708F', '#D14A70', 1.28, W)) + at(31, -10, 12, gummy('#FFD257', '#EBA92E', 1.2, W)) + at(1, 25, 0, gummy('#7BD08E', '#4CAC68', 1.36, W)); },
    icecreamscoop: function () { return at(6, 4, 0, line('M16 10L52 52', 25) + line('M16 10L52 52', 15.5, '#7FA8F2') + shine('M30 21L46 40', 4, .8) + line('M-4 -8L18 14', 15) + line('M-4 -8L18 14', 6, '#D9E2EF') + solid('M-66 -14A46 40 0 0 0 24 -30Z', '#D9E2EF', flat('M-10 -30H30V30H-30Q0 10 -10 -30Z', '#A9B8CE') + shine('M-52 -6Q-46 6 -34 12', 4.4, 1), W) + at(-22, -30, -8, scoopBall('#FFA9C0', '#EE829F', W / 2), 2)); }
  };

  // the four shapes. The mold is filled from above, so the tip of the popsicle is at the bottom: x -120 to 120 (double: -150 to 150), y -190 to 190
  var SHAPES = [
    { name: 'Classic', w: 120, d: 'M-120 -190H120V84C120 150 92 190 36 190H-36C-92 190 -120 150 -120 84Z', side: [[84, 120], [130, 108], [165, 82], [190, 36]], sticks: [0] },
    { name: 'Round', w: 120, d: 'M-120 -190H120V70A120 120 0 0 1 -120 70Z', side: [[70, 120], [120, 109], [160, 79], [180, 48], [190, 6]], sticks: [0] },
    { name: 'Bear', w: 120, d: 'M-120 -190H120V52C120 80 113 100 102 114C124 140 112 188 72 190C48 191 34 178 30 160Q0 168 -30 160C-34 178 -48 191 -72 190C-112 188 -124 140 -102 114C-113 100 -120 80 -120 52Z', side: [[52, 120], [114, 102], [145, 112], [175, 100], [190, 72]], sticks: [0] },
    { name: 'Double', w: 150, d: 'M-150 -190H150V96C150 160 122 190 78 190C34 190 10 162 0 128C-10 162 -34 190 -78 190C-122 190 -150 160 -150 96Z', side: [[96, 150], [140, 141], [170, 119], [190, 78]], sticks: [-76, 76] }
  ];
  function half(S, y) { var l = S.side, i; if (y <= l[0][0]) return S.w; for (i = 1; i < l.length; i++) if (y <= l[i][0]) return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * (y - l[i - 1][0]) / (l[i][0] - l[i - 1][0]); return 0; }
  function surfaceY(fill) { return n1(190 - 346 * Math.max(0, Math.min(1, fill || 0))); }
  function inMold(shape, x, y, m) { return y > -190 + (m || 0) && y < 190 - (m || 0) && Math.abs(x) < half(SHAPES[shape || 0], y) - (m || 0) && !(shape === 3 && y > 128 && Math.abs(x) < (y - 128) * .7 + (m || 0)); }
  function layersOf(o) { // [[color, shade, from, to]], from below
    if (o.layers && !o.layers.length && !o.fill) return []; // nothing poured in yet
    var a = 0, l = o.layers && o.layers.length ? o.layers : [[o.color, o.fill === undefined ? 1 : o.fill, o.shade]];
    return l.map(function (x) { var c = tone(x[0], x[2]), r = [c[0], c[1], a, Math.min(1, a + x[1])]; a = r[3]; return r; }).filter(function (x) { return x[3] > x[2]; });
  }
  function bits(o, turn) { var s = o.size || 1.35; return many(o.pieces || [], function (p) { var f = PIECE[p[0]]; return f ? at(n1(turn ? -p[1] : p[1]), n1(turn ? -p[2] : p[2]), p[3] || 0, f(), s) : ''; }); }
  function wavy(y, w, h, up) { return 'M' + -w + ' ' + y + 'q' + w / 4 + ' ' + -h + ' ' + w / 2 + ' 0t' + w / 2 + ' 0t' + w / 2 + ' 0t' + w / 2 + ' 0V' + (up ? -400 : 400) + 'H' + -w + 'Z'; }
  function fills(L, Y, w, side) { // side 1: the dark side is right, -1: left
    return many(L.map(function (l, i) { return [l, i]; }).reverse(), function (q) { var l = q[0], b = n1(Y(l[3])), d = q[1] === L.length - 1 ? 'M-160 ' + b + 'H160V400H-160Z' : wavy(b, 160, 18); return flat(d, l[0]) + inside('<path d="' + d + '"/>', flat('M' + n1(side * w * .5) + ' -220H' + side * 160 + 'V220H' + n1(side * w * .34) + 'Z', l[1], .65)); });
  }
  function popStick(x, y, h) { return solid(rr(x - 17, y, 34, h, 16), '#F2D3A8', rect(x + 4, y, 16, h, '#DDB07A') + line('M' + (x - 6) + ' ' + (y + 40) + 'V' + (y + h - 40), 2.6, '#DDB07A'), W); }

  // o: shape 0 to 3, color (a base or a color), fill 0 to 1, layers [[color, amount], ...] from below, pieces [[kind, x, y, rot]], ice 0 to 1, stick 0 to 1
  // pour: { x, from, w, color } a stream that comes from the lip of the jug at x, from (from is above -210), goes into the opening and lands on the drink
  function mold(o) {
    o = o || {}; var S = SHAPES[o.shape || 0], ice = Math.max(0, Math.min(1, o.ice || 0)), st = o.stick === undefined ? (ice > 0 ? 1 : 0) : o.stick, L = layersOf(o), top = L.length ? L[L.length - 1] : null, ys = top ? surfaceY(top[3]) : 190, B = S.w + 46, k = 2 * S.w + 40;
    var up = (1 - st) * -150, pr = o.pour;
    return shadow(0, 246, B + 20, 14, .15) + many([-1, 1], function (m) { return box(m * (B - 40) - 26, 222, 52, 24, 9, '#8C7BD0', 4.4); }) +
      solid('M' + -B + ' -184H' + B + 'L' + (B - 12) + ' 204Q' + (B - 14) + ' 230 ' + (B - 40) + ' 230H' + (40 - B) + 'Q' + (14 - B) + ' 230 ' + (12 - B) + ' 204Z', '#D9D2F6', flat('M' + (B - 34) + ' -190H' + (B + 6) + 'V240H' + (B - 70) + 'Z', '#B9ADE8') + rect(-B, -184, 2 * B, 26, INK, .08) + shine('M' + (22 - B) + ' -140V60', 9, .9) + shine('M' + (24 - B) + ' 92V106', 9, .9), 5) +
      '<g>' + solid(S.d, '#F2F7FF', rect(-160, -190, 320, 40, INK, .08) + (o.shape === 3 ? line('M0 -190V130', 6, '#D5DEF2') : '') +
        fills(L, function (v) { return surfaceY(v); }, S.w, 1) + (top && !ice ? egg(0, ys, half(S, ys), 11, top[1]) + egg(0, ys + 1.5, half(S, ys) - 7, 8, top[0]) + shine('M' + n1(-half(S, ys) * .6) + ' ' + (ys - 2) + 'Q' + n1(-half(S, ys) * .3) + ' ' + (ys - 6) + ' 0 ' + (ys - 6), 3.6, .9) : '') +
        (pr && pr.w > 0 ? stream(pr.color, pr.x || 0, -260, ys, pr.w) : '') + (o.shape === 3 && L.length ? line('M0 ' + (ys + 12) + 'V130', 7, L[0][1]) : '') + (st ? many(S.sticks, function (x) { return at(0, up, 0, '<rect x="' + (x - 15) + '" y="-190" width="30" height="190" rx="14" fill="#F6DDB6" stroke="' + INK + '" stroke-width="4" opacity=".75"/>'); }) : '') + bits(o) + '<g opacity=".16">' + fills(L, surfaceY, S.w, 1) + '</g>' +
        (ice ? '<g opacity="' + n1(ice * 10) / 10 + '">' + '<path d="' + S.d + '" fill="none" stroke="#FFFFFF" stroke-width="' + n1(8 + 16 * ice) + '" opacity=".6"/>' + (top ? flat(wavy(ys + 10, 160, 9, 1).replace('V-400', 'V' + (ys - 12)), WHITE) : '') + many([[-.72, .1, 17], [.7, .3, 20], [-.6, .78, 14], [.66, .74, 13]], function (p) { return flake(n1(S.w * p[0]), n1(ys + (190 - ys) * p[1]), p[2], WHITE, 4.4); }) + '</g>' : '') + shine('M' + (20 - S.w) + ' -150V40', 9, .7), 5) + '</g>' +
      box(-B - 12, -210, 2 * B + 24, 32, 15, '#8C7BD0', 5) + rect(-B + 6, -186, 2 * B - 14, 5, '#6F5EB4') + shine('M' + (10 - B) + ' -200H' + (70 - B), 6, .7) +
      solid('M' + (-S.w - 8) + ' -194A' + (S.w + 8) + ' 13 0 0 1 ' + (S.w + 8) + ' -194A' + (S.w + 8) + ' 13 0 0 1 ' + (-S.w - 8) + ' -194Z', '#A99BDE', top && top[3] > .93 ? egg(0, -188, S.w - 6, 8, top[0]) : '', 4) +
      (pr && pr.w > 0 ? inside('<path d="M-200 -600H200V-194H' + (S.w + 6) + 'A' + (S.w + 6) + ' 11 0 0 1 ' + (-S.w - 6) + ' -194H-200Z"/>', stream(pr.color, pr.x || 0, pr.from === undefined ? -260 : pr.from, -150, pr.w)) : '') +
      (st ? at(0, up, 0, many(S.sticks, function (x) { return popStick(x, -326, 128); }) + (st > .98 || ice ? box(-k / 2, -222, k, 34, 15, '#FFD9E6', 4.6) + shine('M' + (22 - k / 2) + ' -211H' + (76 - k / 2), 5, .95) : '')) : '') +
      (ice ? '<g opacity="' + n1(ice * 10) / 10 + '">' + many([-1, 1], function (m) { return flat('M' + m * (B + 12) + ' -186C' + m * (B + 12) + ' -150 ' + m * (B - 4) + ' -152 ' + m * (B - 6) + ' -168C' + m * (B - 14) + ' -140 ' + m * (B - 26) + ' -150 ' + m * (B - 28) + ' -172C' + m * (B - 34) + ' -160 ' + m * (B - 46) + ' -166 ' + m * (B - 46) + ' -186Z', WHITE).replace('/>', ' stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>'); }) + flake(24 - B, 170, 15, WHITE, 4.4) + flake(B - 24, 40, 13, WHITE, 4.4) + '</g>' : '');
  }
  // the finished popsicle, the right way up: x and y like the mold, the stick ends at y = 330. o.line: outline (for small ones use 5 / scale)
  function pop(o) {
    o = o || {}; var S = SHAPES[o.shape || 0], L = layersOf(Object.assign({}, o, { fill: 1 })), w = o.line || 5, sum = L.length ? L[L.length - 1][3] : 1; if (!L.length) return '';
    return many(S.sticks, function (x) { return solid(rr(x - 19, 160, 38, 170, 18), '#F2D3A8', rect(x + 4, 160, 20, 180, '#DDB07A') + rect(x - 24, 186, 48, 14, INK, .16) + line('M' + (x - 7) + ' 222V296', 2.6, '#DDB07A'), w); }) +
      '<g>' + at(0, 0, 180, solid(S.d, L[0][0], fills(L, function (v) { return 190 - 380 * v / sum; }, S.w, -1) + (o.shape === 3 ? line('M0 -190V130', 7, L[0][1]) : '') + rect(-160, -190, 320, 12, INK, .1), w)) +
      inside('<path d="' + S.d + '" transform="rotate(180)"/>', bits(o, true) + '<path d="' + S.d + '" transform="rotate(180)" fill="none" stroke="#FFFFFF" stroke-width="16" opacity=".34"/>' + shine('M' + (26 - S.w) + ' ' + (o.shape === 2 ? -30 : -70) + 'V70', 11, .8) + shine('M' + (26 - S.w) + ' 100V112', 11, .8)) + '<path d="' + S.d + '" transform="rotate(180)" fill="none" stroke="' + INK + '" stroke-width="' + w + '" stroke-linejoin="round"/></g>';
  }

  // ================================================================
  // THE DINNER KITCHEN. 1200 x 900. Draw room({ layer: 'back' }), then the cooks, then room({ layer: 'counter' })
  // ================================================================
  var SPOTS = {
    room: {
      cooks: [[424, 474, 1.06], [706, 474, 1.06], [988, 474, 1.06]], names: [[424, 704], [706, 704], [988, 704]],
      shelf: range(6).map(function (i) { return [322 + i * 110, 240, [.74, .7, .68, .6, .74, .72][i]]; }), shelfTop: 288, aprons: [[986, 162, .62], [1070, 162, .62], [1154, 162, .62]],
      platter: [706, 652], start: [706, 786], chef: [126, 846, 1.02], fridge: [20, 116, 220, 510], freezer: [20, 116, 220, 154], rack: [940, 134, 250, 170]
    },
    jobs: { cooks: [[206, 262, 1.42], [600, 262, 1.42], [994, 262, 1.42]], boards: [[41, 503, 330, 164], [435, 503, 330, 164], [829, 503, 330, 164]] },
    cook: { guests: [[108, 214, .96], [500, 214, .96], [892, 214, .96]], tray: [40, 656, 1120, 208] }
  };
  var SHELF6 = ['cabbage', 'avocado', 'tortilla', 'beans', 'shrimp', 'radish'], LOW = { cabbage: 70, avocado: 75, tortilla: 62, beans: 64, shrimp: 68, radish: 68, cucumber: 65 };
  function onShelf(k, x, base, s) { return at(x, n1(base - (LOW[k] || 66) * s + 2), 0, root.ChefFood.food[k](), s); }
  function tiles(x, y, w, h, tw, th, f, g, spots) { // calm tiles, a few of them have a color
    var o = rect(x, y, w, h, f), i, d = ''; many(spots, function (p) { o += rect(x + p[0] * tw, y + p[1] * th, tw, th, p[2]); return ''; });
    for (i = 1; i < h / th; i++) d += 'M' + x + ' ' + (y + i * th) + 'H' + (x + w); for (i = 1; i < w / tw; i++) d += 'M' + (x + i * tw) + ' ' + y + 'V' + (y + h); return o + line(d, 3, g);
  }
  function banner(x, y, w, n, sag) { // small flags for taco night, only three quiet colors
    var C = ['#FFFFFF', '#A9CFBD', '#F7C3B8'];
    return line('M' + x + ' ' + y + 'Q' + (x + w / 2) + ' ' + (y + 2 * sag) + ' ' + (x + w) + ' ' + y, 4) + many(range(n), function (i) { var t = (i + .5) / n; return at(n1(x + t * w), n1(y + 4 * sag * t * (1 - t)), n1(Math.atan(4 * sag * (1 - 2 * t) / w) * 57.3), solid('M-27 -3H27L0 44Z', C[i % 3], rect(-30, -6, 60, 10, INK, .07), 4)); });
  }
  function bigFridge() { // white, the freezer door is the upper one
    return shadow(130, 630, 118, 9, .16) + box(42, 606, 30, 24, 6, '#7C9BC9') + box(188, 606, 30, 24, 6, '#7C9BC9') + solid('M52 118H208Q238 118 238 148V588Q238 618 208 618H52Q22 618 22 588V148Q22 118 52 118Z', '#B5D0F1', flat('M194 110H244V626H172Z', '#8FB2E0') + rect(16, 264, 230, 14, '#7C9BC9') + line('M16 264H244M16 278H244', 4.4) + shine('M46 142H100', 6, .9) + shine('M46 298V420', 7, .7)) +
      many([[166, 236], [306, 420]], function (p) { return line('M56 ' + p[0] + 'V' + p[1], 19) + line('M56 ' + p[0] + 'V' + p[1], 9.500, '#F4F7FC') + line('M58 ' + (p[0] + 4) + 'V' + (p[1] - 4), 3, '#9FADC2'); }) +
      at(152, 192, 0, dot(0, 0, 36, '#7FA8E4', 4.4) + flake(0, 0, 22, WHITE, 5)) + at(150, 356, 5, box(-42, -36, 84, 74, 6, PAPER, 4) + at(0, 5, 0, root.ChefFood.food.taco(), .46) + box(-14, -44, 28, 14, 7, '#F98FA8', 3.6)) + at(178, 470, -4, box(-26, -26, 52, 56, 5, '#FFE28A', 4) + line('M-13 -8H12M-13 5H12M-13 18H2', 4, '#C9973A') + dot(0, -24, 7, '#6C8FE6', 3.4));
  }
  function room(o) {
    o = o || {}; var P = SPOTS.room, f = o.foods === undefined ? SHELF6 : o.foods || [], ap = o.aprons === undefined ? [0, 3, 4] : o.aprons || [];
    var back = rect(0, 0, 1200, 340, '#BFDCD6') + tiles(0, 340, 1200, 256, 60, 64, '#F5F9F7', '#CFDFDB', [[5, 0, '#BFDCD6'], [9, 2, '#BFDCD6'], [14, 1, '#BFDCD6'], [18, 0, '#BFDCD6'], [19, 3, '#BFDCD6']]) + line('M0 340H1200', 4.4) +
      rect(0, 596, 1200, 304, '#CFCBE2') + line('M0 668H1200M0 748H1200M0 828H1200M150 596V668M96 748V828', 3.4, '#B3AECD') + line('M0 596H1200') + banner(-20, 30, 1240, 14, 20) + bigFridge() +
      // the shelf for the taco food. It runs behind the cooks
      flat('M272 308H924V321H272Z', INK, .1) + many([286, 565, 910], function (x) { return solid('M' + (x - 9) + ' 306H' + (x + 9) + 'V322Q' + (x + 9) + ' 338 ' + x + ' 338T' + (x - 9) + ' 322Z', '#C6D1E0', rect(x + 2, 300, 10, 50, '#A3B1C6'), 4); }) + solid(rr(262, 288, 672, 24, 8), '#C38E7C', rect(258, 302, 680, 14, '#9F6D60') + shine('M280 295H420', 4, .5)) +
      many(f.slice(0, 6), function (k, i) { return k ? egg(P.shelf[i][0], 289, 44, 5, INK, 0, .16) + onShelf(k, P.shelf[i][0], 289, P.shelf[i][2]) : ''; }) +
      // the aprons of the team
      many([960, 1180], function (x) { return box(x - 9, 140, 18, 22, 6, '#C6D1E0', 4); }) + box(944, 144, 252, 15, 7.500, '#C38E7C', 4.4) + shine('M958 149H1010', 3, .5) + many(ap.slice(0, 3), function (k, i) { return k === null || !root.ChefWear ? '' : at(P.aprons[i][0], P.aprons[i][1], 0, root.ChefWear.aprons[k].hung(), P.aprons[i][2]); });
    var c1 = '#7FB5A6', c2 = '#9DCABC', c3 = '#5B9484';
    function door(x, y, w, h, knobs) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + c2 + '" stroke="' + c3 + '" stroke-width="3.600"/>' + shine('M' + (x + 14) + ' ' + (y + 14) + 'H' + (x + 44), 4, .7) + many(knobs, function (p) { return dot(p[0], p[1], 9, '#F6F9FD', 4); }); }
    var front = shadow(720, 872, 480, 10, .13) + rect(272, 850, 930, 18, '#5F7F78') + rect(250, 660, 952, 192, c1) + rect(250, 672, 952, 16, INK, .09) + line('M250 660V852H1200', 4.6) + door(276, 730, 270, 48, [[411, 754]]) + door(276, 786, 270, 50, [[411, 811]]) + door(570, 730, 132, 106, [[682, 783]]) + door(710, 730, 132, 106, [[730, 783]]) +
      // an open place with bowls and a pot
      solid(rr(868, 730, 306, 106, 14), '#54746D', rect(860, 822, 330, 20, '#7B9C93') + shadow(945, 824, 62, 6, .3) + shadow(1096, 824, 60, 6, .3) + many([[0, '#F6F9FD', '#D3DDEA'], [1, '#F7C3B8', '#E39E91'], [2, '#F6F9FD', '#D3DDEA']], function (b) { var y = 822 - b[0] * 19; return solid('M' + 893 + ' ' + (y - 34) + 'H997C995 ' + (y - 12) + ' 978 ' + y + ' 965 ' + y + 'H925C912 ' + y + ' 895 ' + (y - 12) + ' 893 ' + (y - 34) + 'Z', b[1], flat('M962 ' + (y - 40) + 'H1002V' + (y + 4) + 'H946Z', b[2]) + shine('M904 ' + (y - 24) + 'Q908 ' + (y - 14) + ' 916 ' + (y - 9), 3.6, .8), 4); }) +
        line('M1036 790H1022M1156 790H1170', 15) + line('M1036 790H1022M1156 790H1170', 6, '#F6F8FD') + solid(rr(1036, 768, 120, 56, 12), '#DCE4F1', rect(1116, 760, 50, 70, '#B4C1D8') + shine('M1050 784V806', 5, 1), 4.4) + box(1029, 758, 134, 14, 7, '#EDF1F9', 4) + box(1084, 744, 24, 14, 6, '#F28FAA', 4), 4) +
      solid('M240 626Q240 616 250 616H1206V672H250Q240 672 240 662Z', '#FBFCFF', rect(236, 654, 980, 22, '#CBD5EC') + line('M330 626Q352 642 390 638M604 632Q640 648 690 640M860 624Q890 644 936 640M1090 630Q1120 646 1160 642', 3.4, '#DDE4F3') + line('M262 625H300', 4, WHITE), 4.8);
    return o.layer === 'back' ? back : o.layer === 'counter' ? front : back + front;
  }

  // ---- the job screen: a mint green wall, a blue table and three boards. layer 'back' or 'front', the cooks stand between them
  function tool(k) { // hangs from 0,0
    var hook = line('M0 -12V4', 5);
    return k === 'whisk' ? hook + line('M0 6V42', 14) + line('M0 6V42', 6, '#8FA5F0') + solid('M0 42C22 52 26 84 0 100C-26 84 -22 52 0 42Z', '#F2F6FC', line('M0 42C-10 60 -10 84 0 100M0 42C10 60 10 84 0 100', 3.4), 4.4) : k === 'ladle' ? hook + line('M0 4V66', 13) + line('M0 4V66', 5, '#EEF3FA') + solid('M-26 66H26C26 88 14 98 0 98S-26 88 -26 66Z', '#DCE4F1', flat('M8 62H32V102H2Q16 84 8 62Z', '#B4C1D8') + shine('M-16 74Q-14 84 -8 89', 3.6, 1), 4.4) :
      hook + line('M0 4V44', 17) + line('M0 4V44', 8, '#F98FA8') + dot(0, 72, 31, '#7E8DB0') + dot(0, 72, 21, '#96A4C4', 3) + shine('M-13 66Q-10 58 -2 56', 4, .7);
  }
  function wallJobs(o) {
    o = o || {}; var back = rect(0, 0, 1200, 340, '#BFDCD6') + tiles(0, 330, 1200, 140, 60, 70, '#F5F9F7', '#CFDFDB', []) + line('M0 330H1200', 4.4) +
      many([[352, 108, ['whisk', 'ladle']], [746, 108, ['ladle', 'pan']]], function (r) { return box(r[0], 26, r[1], 13, 6.500, '#C38E7C', 4.2) + at(r[0] + 26, 46, 0, tool(r[2][0]), .84) + at(r[0] + 80, 46, 0, tool(r[2][1]), .84); });
    var rims = [['#F9A9BD', '#DE7F9A', '#FFF3F6'], ['#FFD978', '#E9B442', '#FFFAE6'], ['#8FD9CC', '#5FB5AA', '#EFFAF7']];
    var front = rect(0, 470, 1200, 430, '#B9CBEA') + line('M0 596H1200M0 724H1200M0 812H1200', 3.6, '#A3B8DE') + rect(0, 470, 1200, 18, '#DAE5F8') + line('M0 470H1200') +
      (o.boards === false ? '' : many([206, 600, 994], function (x, i) { var r = rims[i]; return shadow(x, 698, 176, 9, .18) + box(x - 178, 502, 356, 190, 26, r[1]) + box(x - 178, 490, 356, 190, 26, r[0]) + shine('M' + (x - 150) + ' 497H' + (x - 96), 4, .85) + '<rect x="' + (x - 165) + '" y="503" width="330" height="164" rx="18" fill="' + r[2] + '" stroke="' + INK + '" stroke-width="3.600"/>'; }));
    return o.layer === 'back' ? back : o.layer === 'front' ? front : back + front;
  }
  // ---- cooking the tacos: a lilac dining room with lamps, the guests stand at a teal counter
  function wallCook(o) {
    o = o || {}; var B = ['#FFE9A8', '#FFE9A8', '#FFE9A8', '#FFE9A8'];
    var back = rect(0, 0, 1200, 332, '#D3CBEA') + many(range(15), function (i) { return line('M' + (40 + i * 80) + ' 0V332', 3.4, '#C2B8DF'); }) + rect(0, 268, 1200, 64, '#FBFCFD') + line('M0 268H1200', 4) + line('M-10 20Q150 72 306 34T606 30T906 32T1210 18', 4) +
      many([[60, 40], [150, 48], [240, 45], [360, 24], [450, 20], [540, 24], [660, 40], [750, 45], [840, 41], [960, 23], [1050, 17], [1140, 17]], function (p, i) { return '<circle cx="' + p[0] + '" cy="' + (p[1] + 18) + '" r="22" fill="#FFF7D2" opacity=".55"/>' + box(p[0] - 6, p[1] - 3, 12, 10, 3, '#8E9DB8', 3) + dot(p[0], p[1] + 18, 11, B[i % 4], 3.8) + shine('M' + (p[0] - 5) + ' ' + (p[1] + 15) + 'l2 -3', 3, .9); });
    var front = rect(0, 330, 1200, 570, '#8FC3B2') + many([[150, 70], [250, 26], [760, 110], [900, 34]], function (p) { return flat('M' + p[0] + ' 330H' + (p[0] + p[1]) + 'L' + (p[0] + p[1] - 270) + ' 900H' + (p[0] - 270) + 'Z', '#9FCEBF'); }) + rect(0, 330, 1200, 20, '#CDE8DE') + line('M0 330H1200') + line('M0 392H1200', 3.4, '#76AD9B') +
      (o.tray === false ? '' : box(24, 640, 1152, 240, 30, '#F6F9FD') + rect(40, 868, 1120, 7, '#D3DDEA') + box(40, 656, 1120, 208, 22, '#FFFAFC') + shine('M56 649H150', 4, .85));
    return o.layer === 'back' ? back : o.layer === 'front' ? front : back + front;
  }

  // ================================================================
  // THE OPEN FRIDGE. The freezer is on the left, the fridge on the right, a table with four places in front
  // ================================================================
  var BASE = { chickennuggets: 68, frozenchicken: 62, franks: 59, fries: 69, fishsticks: 63, peas: 69, icecreamtub: 64, pizzaslice: 66, waffles: 64, cheese: 54, eggs: 52, yogurtcup: 64, grapes: 66, pudding: 61 }, FS = .94;
  var PLACE = {}; [['chickennuggets', 232, 238], ['frozenchicken', 376, 238], ['fries', 520, 238], ['fishsticks', 232, 450], ['peas', 376, 450], ['pizzaslice', 520, 450], ['icecreamtub', 290, 664], ['waffles', 454, 664], ['franks', 684, 238], ['cheese', 826, 238], ['eggs', 968, 238], ['yogurtcup', 684, 450], ['grapes', 826, 450], ['pudding', 968, 450]].forEach(function (p) { PLACE[p[0]] = [p[1], n1(p[2] - BASE[p[0]] * FS), FS]; });
  SPOTS.fridge = { food: PLACE, plates: [[180, 800, .95], [460, 800, .95], [740, 800, .95], [1020, 800, .95]] };
  function bottle(x, y, c, d, cap, w, h) { return at(x, y, 0, solid('M' + -w + ' ' + (18 - h) + 'Q' + -w + ' ' + (4 - h) + ' ' + -w * .45 + ' ' + (-4 - h) + 'V' + (-18 - h) + 'H' + w * .45 + 'V' + (-4 - h) + 'Q' + w + ' ' + (4 - h) + ' ' + w + ' ' + (18 - h) + 'V0H' + -w + 'Z', c, rect(w * .3, -h - 20, w, h + 24, d) + rect(-w, -h * .62, 2 * w, h * .34, PAPER) + shine('M' + (6 - w) + ' ' + (20 - h) + 'V' + (28 - h), 3.6, .9), 4.2) + box(-w * .45 - 4, -h - 30, w * .9 + 8, 15, 5, cap, 4)); }
  function openDoor(m, what) { // m -1: the left door, 1: the right one. We look at its inner side
    function X(v) { return m < 0 ? v : 1200 - v; } function q(a, b, c, d, x1, x2) { return 'M' + X(x1) + ' ' + a + 'L' + X(x2) + ' ' + b + 'V' + c + 'L' + X(x1) + ' ' + d + 'Z'; }
    return solid(q(24, 4, 738, 712, 132, 12), '#B5D0F1', flat(q(24, 4, 738, 712, 30, 12), '#8FB2E0'), 5) + solid(q(48, 34, 706, 688, 132, 32), '#FBFCFE', flat(q(48, 34, 706, 688, 132, 112), '#E3EAF3') + flat(q(48, 34, 60, 72, 132, 32), '#EDF2F8'), 4) +
      many([244, 456, 668], function (y, i) { return at(X(80), y - 6, 0, what[i]) + '<path d="' + q(y - 34, y - 38, y + 6, y + 2, 134, 30) + '" fill="#E6F0FA" fill-opacity=".82" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + line('M' + X(122) + ' ' + (y - 26) + 'L' + X(44) + ' ' + (y - 29), 3.4, WHITE); });
  }
  // one side of the fridge: back wall, side walls that run to the back, light from above and glass shelves
  function cell(x, w, y0, y1, c) {
    var d = 26, r = x + w, id = '<path d="' + rr(x, y0, w, y1 - y0, 14) + '"/>';
    return inside(id, rect(x, y0, w, y1 - y0, c[0]) + flat('M' + x + ' ' + y0 + 'L' + (x + d) + ' ' + (y0 + 30) + 'V' + (y1 - 22) + 'L' + x + ' ' + y1 + 'Z', c[1]) + flat('M' + r + ' ' + y0 + 'L' + (r - d) + ' ' + (y0 + 30) + 'V' + (y1 - 22) + 'L' + r + ' ' + y1 + 'Z', c[2]) + flat('M' + x + ' ' + y0 + 'H' + r + 'L' + (r - d) + ' ' + (y0 + 30) + 'H' + (x + d) + 'Z', c[3]) + flat('M' + x + ' ' + y1 + 'H' + r + 'L' + (r - d) + ' ' + (y1 - 22) + 'H' + (x + d) + 'Z', c[2]) +
      line('M' + (x + d) + ' ' + (y0 + 30) + 'H' + (r - d) + 'V' + (y1 - 22) + 'H' + (x + d) + 'Z', 2.6, c[4]) + flat('M' + (x + w / 2 - 60) + ' ' + (y0 + 14) + 'H' + (x + w / 2 + 60) + 'L' + (x + w / 2 + 130) + ' ' + (y0 + 150) + 'H' + (x + w / 2 - 130) + 'Z', WHITE, .5)) +
      '<rect x="' + x + '" y="' + y0 + '" width="' + w + '" height="' + (y1 - y0) + '" rx="14" fill="none" stroke="' + INK + '" stroke-width="4.8"/>' + box(x + w / 2 - 56, y0 + 7, 112, 13, 6, WHITE, 3.6);
  }
  function glass(x, w, y, c) { // a glass shelf: we look a little from above, so we see its surface and its front edge
    var d = 24; return '<path d="M' + (x + 2) + ' ' + (y + 2) + 'L' + (x + d) + ' ' + (y - 20) + 'H' + (x + w - d) + 'L' + (x + w - 2) + ' ' + (y + 2) + 'Z" fill="' + c[0] + '" fill-opacity=".85" stroke="' + c[1] + '" stroke-width="2.6"/>' + solid(rr(x, y, w, 13, 4), WHITE, rect(x, y + 7, w, 8, c[1]), 4);
  }
  function fridgeOpen(o) {
    o = o || {}; var gone = o.gone || [], y0 = 48, y1 = 680, ICE = ['#E4EFFA', '#CFDFF0'], COOL = ['#EFF4F8', '#D5DFE9'];
    function foods(l) { return o.foods === false ? '' : many(l, function (k) { var p = PLACE[k]; return gone.indexOf(k) >= 0 ? '' : egg(p[0], p[1] + BASE[k] * FS - 3, 58, 7, INK, 0, .13) + '<g class="cr-pick" data-cold="' + k + '"><rect x="' + (p[0] - 70) + '" y="' + n1(p[1] - 76) + '" width="140" height="152" fill="transparent"/><g class="ch-lift">' + at(p[0], p[1], 0, FOOD[k](), FS) + '</g></g>'; }); }
    return rect(0, 0, 1200, 700, '#BFDCD6') + rect(0, 690, 1200, 210, '#CFCBE2') + line('M0 690H1200') + shadow(600, 742, 520, 12, .16) + box(170, 706, 70, 34, 8, '#7C9BC9') + box(960, 706, 70, 34, 8, '#7C9BC9') +
      openDoor(-1, [bottle(-14, 0, '#FBFDFF', '#DCE6F1', '#8FB1EE', 19, 62) + bottle(26, 0, '#FBFDFF', '#DCE6F1', '#8FB1EE', 16, 44), box(-34, -58, 32, 58, 6, '#F6E7C6', 4) + box(4, -46, 32, 46, 6, '#FBFDFF', 4), bottle(-2, 0, '#D9EBDF', '#B9D5C4', '#75A592', 27, 54)]) +
      openDoor(1, [bottle(-18, 0, '#E98B84', '#D06F69', '#FBFDFF', 17, 56) + bottle(22, 0, '#F6D98E', '#E3BC62', '#FBFDFF', 17, 46), bottle(0, 0, '#FBFDFF', '#DCE6F1', '#8FB1EE', 27, 66), bottle(-16, 0, '#D9EBDF', '#B9D5C4', '#75A592', 18, 50) + bottle(24, 0, '#F6E7C6', '#E2CD9F', '#FBFDFF', 15, 58)]) +
      solid(rr(130, 20, 940, 694, 24), '#B5D0F1', rect(130, 690, 940, 30, '#8FB2E0') + rect(1052, 20, 24, 700, '#8FB2E0') + shine('M160 32H300', 5, 1), 5.4) +
      // the freezer: a little bluer, with frost in the corners
      cell(154, 440, y0, y1, ['#CFE3F8', '#B4D0EF', '#A9C7EA', '#C0D9F3', '#98BAE1']) + glass(154, 440, 238, ICE) + glass(154, 440, 450, ICE) +
      inside('<path d="' + rr(156, y0 + 2, 436, y1 - y0 - 4, 13) + '"/>', flat('M150 40H250Q214 60 200 84Q188 78 184 104Q170 96 164 132Q158 140 150 136ZM600 40H500Q534 60 548 84Q560 78 564 104Q578 96 584 132Q590 140 600 136Z', WHITE) + flat('M150 690V646Q176 636 196 658Q222 652 240 690ZM600 690V646Q574 636 554 658Q528 652 510 690Z', WHITE)) +
      many([[374, 118, 15], [374, 330, 15], [212, 590, 13], [536, 590, 13]], function (p) { return flake(p[0], p[1], p[2], WHITE, 3.6); }) + foods(['chickennuggets', 'frozenchicken', 'fries', 'fishsticks', 'peas', 'pizzaslice', 'icecreamtub', 'waffles']) +
      // the fridge
      cell(610, 436, y0, y1, ['#F8FAFC', '#E6ECF2', '#DDE5ED', '#EEF2F6', '#CFD9E4']) + glass(610, 436, 238, COOL) + glass(610, 436, 450, COOL) + foods(['franks', 'cheese', 'eggs', 'yogurtcup', 'grapes', 'pudding']) +
      // the drawer: the vegetables lie in it, the front is clear
      inside('<rect x="632" y="492" width="392" height="176" rx="14"/>', rect(626, 486, 404, 190, '#DDE6EE') + rect(626, 486, 404, 22, INK, .07) + at(706, 574, 0, root.ChefFood.food.cabbage(), .96) + at(828, 574, 8, root.ChefKitchen.food.carrots(), .98) + at(948, 574, 0, root.ChefFood.food.cucumber(), .96) + rect(626, 590, 404, 90, '#F3F8FC', .62) + shine('M652 606V650', 6, .95) + shine('M668 606V626', 5, .8)) + line('M632 590H1024', 4) + '<rect x="632" y="492" width="392" height="176" rx="14" fill="none" stroke="' + INK + '" stroke-width="4.6"/>' + box(772, 578, 112, 24, 11, WHITE, 4.2) +
      // the counter with four plates
      (o.table === false ? '' : rect(0, 764, 1200, 136, '#8FC3B2') + rect(0, 764, 1200, 14, '#CDE8DE') + line('M0 764H1200') + many(SPOTS.fridge.plates, function (p, i) { var c = ['#F7C3B8', '#F6D98E', '#A9CFBD', '#BFCDEB'][i]; return shadow(p[0], 868, 124, 16, .12) + oval(p[0], 850, 122, 30, WHITE, 4.4) + '<ellipse cx="' + p[0] + '" cy="849" rx="107" ry="23" fill="none" stroke="' + c + '" stroke-width="7"/>'; }));
  }

  // ---- making popsicles: a striped ice cream shop wall, a teal counter. The mold stands at 330,490 with scale 1.18
  SPOTS.pops = { mold: [330, 490, 1.18], panel: [640, 40, 532, 820] };
  function popsWall(o) {
    o = o || {}; return rect(0, 0, 1200, 700, '#FFFCFD') + many(range(9), function (i) { return rect(i * 150 - 40, 0, 75, 700, '#FFDCE6'); }) + tiles(0, 600, 1200, 100, 50, 50, '#FFFFFF', '#C9BDEE', range(48).filter(function (i) { return (i % 24 + Math.floor(i / 24)) % 2; }).map(function (i) { return [i % 24, Math.floor(i / 24), '#D9CFF7']; })) + line('M0 600H1200', 4.4) +
      many(range(16), function (i) { var x = i * 75; return solid('M' + x + ' -10H' + (x + 75) + 'V26A37.500 24 0 0 1 ' + x + ' 26Z', i % 2 ? '#FFFFFF' : '#6FCBC0', rect(x, -10, 75, 20, INK, .08), 4.4); }) +
      rect(0, 700, 1200, 200, '#8FA9F2') + rect(0, 700, 1200, 18, '#CBD7FC') + line('M0 700H1200') + line('M0 756H1200M0 826H1200', 3.6, '#7F99E6') +
      // a glass with sticks
      (o.sticks === false ? '' : shadow(64, 796, 48, 7, .16) + many([[42, -12], [56, -4], [70, 4], [84, 11]], function (p) { return at(p[0], 760, p[1], solid(rr(-8, -110, 16, 120, 8), '#F2D3A8', rect(2, -110, 8, 120, '#DDB07A'), 4)); }) + solid('M22 704H106L98 786Q97 794 90 794H38Q31 794 30 786Z', '#FFF0A8', flat('M78 700H112V800H70Z', '#F5CE62') + line('M20 742Q64 756 108 742', 6, '#F98FA8') + shine('M36 716L39 734', 4.6, 1), 4.6)) +
      (o.panel ? shadow(906, 866, 262, 9, .16) + box(640, 40, 532, 820, 34, '#6FCBC0') + shine('M676 51H760', 5, .8) + box(658, 58, 496, 784, 24, '#FFFDFE') : '');
  }

  root.ChefCool = { spots: SPOTS, room: room, wallJobs: wallJobs, wallCook: wallCook, fridgeOpen: fridgeOpen, popsWall: popsWall, food: FOOD, cooked: COOKED, plate: plate, bases: BASES, basejug: basejug, stays: stays, stream: stream, piece: PIECE, icon: ICON, shapes: SHAPES, mold: mold, pop: pop, surfaceY: surfaceY, inMold: inMold };
})(typeof window !== 'undefined' ? window : this);
