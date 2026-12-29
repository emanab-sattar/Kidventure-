// Career Quest: the cockpit of the PILOT job. First picture, to look at.
(function (root) {
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', YELLOW = '#FFE07A', CORAL = '#F59A90', RED = '#EE7F7F', PINK = '#F8B4D0', ORANGE = '#F9B27C';
  var SKY = '#BFE3FB', BLUE = '#8FB1EE', MINT = '#A5E3C1', GREEN = '#86CFA0', TEAL = '#7FCFC8', PLUM = '#B9A8E6', WOOD = '#EBC79C';
  function shape(d, f, w) { return '<path d="' + d + '" fill="' + f + '" stroke="' + INK + '" stroke-width="' + (w || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function line(d, w, c, x) { return '<path d="' + d + '" fill="none" stroke="' + (c || INK) + '" stroke-width="' + (w || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; }
  function flat(d, f, o, x) { return '<path d="' + d + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : '') + (x || '') + '/>'; }
  function dot(x, y, r, f, w, c) { return '<circle' + (c ? ' class="' + c + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (w === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (w || 4.5) + '"') + '/>'; }
  function box(x, y, w, h, r, f, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (s === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (s || 4.5) + '"') + '/>'; }
  function at(x, y, turn, art, size) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (turn || 0) + ') scale(' + (size || 1) + ')">' + art + '</g>'; }
  function words(x, y, size, t, c) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="' + size + '" text-anchor="middle" fill="' + (c || INK) + '">' + t + '</text>'; }
  function many(l, f) { return l.map(f).join(''); }
  function range(n) { return Array.from({ length: n }, function (_, i) { return i; }); }
  function clip(id, d, art) { return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + art + '</g>'; }

  // THE SKIES. sky = from high to low. sea = the clouds under us, from far to near.
  var SKIES = {
    day:    { sky: ['#8CC8F5', '#A9D8F9', '#C6E6FB', '#E3F3FC'], sea: ['#E4EEFB', '#F1F6FD', '#FFFFFF'], sun: [744, 186, '#FFE07A', '#FFD35E'], rock: '#A9B9E4', land: '#9ADBB4', light: 0 },
    sunset: { sky: ['#8E8FD8', '#C79BD9', '#F6A9B4', '#FFD0A0'], sea: ['#F3B0BE', '#F9C6C0', '#FFE0CF'], sun: [744, 268, '#FFD98A', '#FFC48A'], rock: '#8B79BE', land: '#B79AD6', light: .12 },
    night:  { sky: ['#5F62AE', '#6F74BE', '#858BCF', '#9FA6DE'], sea: ['#A9B0E3', '#BDC3EC', '#D3D8F5'], sun: [842, 168, '#FFF6D6', '#8186C9'], rock: '#7F84C6', land: '#7F84C6', light: .22 },
    storm:  { sky: ['#93A3CB', '#A5B4D7', '#B9C6E3', '#CFD9EE'], sea: ['#BECAE4', '#D0D9ED', '#E2E8F5'], sun: null, rock: '#A4B1D3', land: '#A4B1D3', light: .16 },
    fog:    { sky: ['#C5CEE2', '#D0D8E8', '#DCE2EE', '#E6EAF3'], sea: ['#E0E5EF', '#E9EDF4', '#F3F5F9'], sun: [842, 190, '#FBF6E4', '#E3E7EE'], rock: '#C6CEDF', land: '#C6CEDF', light: 0 }
  };
  // One row of round clouds, wide enough to move
  function puffs(y, r, color, edge, seed) {
    var d = 'M-500 1000V' + y, x = -500, i = seed;
    while (x < 1750) { var w = r * (1.5 + ((i * 37) % 10) / 9); d += 'a' + (w / 2) + ' ' + (w * (.36 + ((i * 53) % 7) / 40)) + ' 0 0 1 ' + w + ' 0'; x += w; i++; }
    return flat(d + 'V1000Z', color) + line(d.replace('M-500 1000V' + y, 'M-500 ' + y), edge ? 4 : 0, edge || color);
  }
  function balloon(x, y, s) {
    var B = 'M0 -70C44 -70 62 -34 50 -2C42 20 22 34 14 46H-14C-22 34 -42 20 -50 -2C-62 -34 -44 -70 0 -70Z';
    return at(x, y, 0, '<g class="ck-float">' + clip('ck-b' + x, B, '<rect x="-70" y="-80" width="140" height="140" fill="' + CORAL + '"/>' + flat('M-20 -80C-34 -40 -30 10 -8 50H8C30 10 34 -40 20 -80Z', YELLOW) + flat('M-70 -80H-42C-62 -30 -48 10 -20 50H-70ZM70 -80H42C62 -30 48 10 20 50H70Z', TEAL)) + shape(B, 'none', 4) + line('M-12 47L-9 64M12 47L9 64', 3) + box(-13, 63, 26, 19, 5, WOOD, 3.6) + '</g>', s);
  }
  function bolt(x, y, s) { return at(x, y, 0, '<g class="ck-bolt">' + shape('M6 -60L-26 8H-4L-18 62L28 -14H6L24 -60Z', '#FFEFA8', 4) + '</g>', s); }
  // x, y = where the cloud goes past us. z = how far away it is
  var FLY = [[-330, 96, 3.7], [300, 120, 3.2], [-190, -70, 2.75], [430, 70, 2.3], [-470, 130, 1.9], [230, -96, 1.55], [-280, 150, 1.2], [520, 110, .95], [-560, -60, .8]].map(function (c) { return { x: c[0], y: c[1], z: c[2] }; });
  function place(c) { return 'translate(' + (600 + c.x / c.z).toFixed(1) + ' ' + (276 + c.y / c.z).toFixed(1) + ') scale(' + (.95 / c.z).toFixed(3) + ')'; }
  function see(c) { return (Math.max(0, Math.min(1, 4 - c.z)) * Math.max(0, Math.min(1, (c.z - .36) / .4)) * .74).toFixed(3); }
  function mist(c, n) { return '<g transform="' + place(c) + '" opacity="' + see(c) + '"><ellipse rx="' + (250 + n % 3 * 40) + '" ry="' + (62 + n % 2 * 20) + '" fill="url(#ck-mist)"/></g>'; }
  function cloudAt(c, color, shade) { return '<g transform="' + place(c) + '" opacity="' + see(c) + '">' + flat('M-92 28A28 28 0 0 1 -84 -22A34 34 0 0 1 -38 -42A46 46 0 0 1 42 -48A36 36 0 0 1 86 -14A24 24 0 0 1 84 30Q64 42 40 32Q8 44 -28 33Q-62 42 -92 28Z', color) + line('M-62 14q18 12 40 4M4 18q24 10 50 -2M-26 -20q14 -12 30 -6', 6, shade) + '</g>'; }
  function sun(x, y, face, rays, shade, size) { return at(x, y, 0, '<g class="ck-sun">' + many(range(10), function (n) { return '<path transform="rotate(' + n * 36 + ')" d="M-9 -72Q0 -104 9 -72Q0 -66 -9 -72Z" fill="' + rays + '" stroke="' + rays + '" stroke-width="3" stroke-linejoin="round"/>'; }) + '</g>' + dot(0, 0, 56, face, 5) + flat('M-40 16Q-30 48 4 48Q38 46 48 10Q26 36 -4 34Q-26 32 -40 16Z', shade), size); }
  function outside(kind) {
    var k = SKIES[kind], edge = kind === 'night' ? '#949BD6' : kind === 'storm' ? '#A9B6D6' : kind === 'fog' ? '' : kind === 'sunset' ? '#E79BB0' : '#BFD3EE';
    var out = '<linearGradient id="ck-sky" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="400">' + many(k.sky, function (c, i) { return '<stop offset="' + i / 3 + '" stop-color="' + c + '"/>'; }) + '</linearGradient>' +
      many(k.sea, function (c, i) { return '<linearGradient id="ck-sea' + i + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + (330 + i * 22) + '" x2="0" y2="' + (440 + i * 18) + '"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + (i ? k.sea[i - 1] : k.sky[2]) + '"/></linearGradient>'; }) + '<rect x="-500" y="-420" width="2250" height="1400" fill="url(#ck-sky)"/>';
    var orb = ''; if (kind === 'day' || kind === 'sunset') orb = sun(k.sun[0], k.sun[1], k.sun[2], k.sun[3], kind === 'day' ? '#FFC94A' : '#FFB067', 1); else if (k.sun && kind !== 'fog') orb = dot(k.sun[0], k.sun[1], kind === 'sunset' ? 128 : 92, k.sun[3], 0) + dot(k.sun[0], k.sun[1], kind === 'sunset' ? 88 : 56, k.sun[2], kind === 'fog' ? 0 : 4);
    if (kind === 'night') orb += dot(822, 156, 9, '#EFE2B4', 0) + dot(858, 184, 13, '#EFE2B4', 0) + dot(848, 142, 6, '#EFE2B4', 0);
    if (kind === 'night') out +=
      '<g class="ck-aurora">' + flat('M-300 150Q-60 20 170 150T620 140T1100 190V286Q860 210 620 250T170 262Q-60 160 -300 290Z', '#7FE0C2', .38) + flat('M-300 210Q-40 100 200 206T700 196T1200 246V310Q900 250 640 284T170 300Q-60 210 -300 320Z', '#B79DF0', .42) + '</g>' +
      many(range(46), function (i) { return '<path class="ck-star" style="animation-delay:-' + (i % 7) * .5 + 's" transform="translate(' + (-20 + (i * 389) % 1240) + ' ' + (90 + (i * i * 37 + i * 11) % 236) + ') scale(' + (.32 + (i * 13 % 5) / 11) + ')" d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" fill="#FFF3C0"/>'; });
    out += orb;
    var G = { day: ['#7FC3E8', '#A5D8F1', '#A8DBA9', '#CBE6A0', '#F1DE9C'], sunset: ['#C987B4', '#F2AFB0', '#A98AC6', '#BE9BD0', '#D9A9CB'], night: ['#474E98', '#6E76BC', '#3E4488', '#4A5096', '#535AA2'] }[kind];
    if (G) { // the world below us: sea, coast, fields and a river, smaller towards the horizon
      out += '<linearGradient id="ck-gr" gradientUnits="userSpaceOnUse" x1="0" y1="272" x2="0" y2="430"><stop offset="0" stop-color="' + G[1] + '"/><stop offset="1" stop-color="' + G[0] + '"/></linearGradient><rect x="-500" y="272" width="2250" height="900" fill="url(#ck-gr)"/>' +
        shape('M-500 292Q-120 280 90 286T372 292Q420 300 384 312T452 340Q520 356 470 384T560 470L520 900H-500Z', G[2], .1) + shape('M1700 288Q1200 280 1010 288T872 300Q826 308 866 320T812 350Q770 372 830 396T800 520L900 900H1700Z', G[2], .1) +
        flat('M-60 300H130L70 324H-140ZM170 300H296L276 322H120ZM-20 336H190L150 372H-110ZM240 334H350L352 368H206ZM930 306H1060L1100 330H926ZM1100 304H1240L1330 328H1142ZM906 342H1050L1096 382H890Z', G[3]) + flat('M140 300H164L108 324H84ZM80 384H270L260 440H10ZM1064 342H1200L1290 384H1118ZM950 392H1100L1140 450H930Z', G[4]) +
        line('M206 292Q160 314 206 330T170 372T230 440', 7, G[1]) + flat('M560 304q30 -10 58 0q-20 8 -58 0ZM694 330q30 -12 66 0q-26 12 -66 0Z', G[2]) +
        many([[60, 1], [104, 1.4], [1010, 1.3], [1052, .9]], function (m) { return at(m[0], 292, 0, shape('M-26 4L-4 -22L6 -12L12 -18L30 4Z', G[2], 2.6) + flat('M-4 -20L-12 -10L-5 -12L0 -8L4 -12Z', WHITE), m[1]); }) +
        '<rect x="-500" y="266" width="2250" height="22" fill="' + (kind === 'night' ? '#A9B0E6' : WHITE) + '" opacity=".4"/>';
      if (kind === 'night') out += many([[230, 352], [318, 316], [980, 356], [1040, 318], [120, 318], [560, 304], [900, 420]], function (c, n) { return many(range(13), function (i) { return dot(c[0] + (i * 29 + n * 7) % 62 - 30, c[1] + (i * 17 + n * 5) % 22 - 10, 1.4 + (i % 3) * .6, i % 4 ? '#FFE08A' : '#FFF6D6', 0); }); });
      else out += '<g class="ck-jet">' + line('M250 178L420 160', 9, WHITE, ' opacity=".55"') + at(436, 158, 84, shape('M0 -18C4 -18 5 -9 5 -6L19 5V11L5 6L4 15L10 20V23L0 21L-10 23V20L-4 15L-5 6L-19 11V5L-5 -6C-5 -9 -4 -18 0 -18Z', WHITE, 3.4), .8) + '</g>';
    }
    if (kind === 'storm') out += puffs(300, 62, k.sea[0], '', 3) + puffs(336, 96, k.sea[1], '', 11);
    if (kind === 'fog') out += '<radialGradient id="ck-mist"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#FFFFFF" stop-opacity=".75"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>' + many([[250, 150, 520, 70], [900, 200, 560, 80], [520, 262, 700, 66]], function (m) { return '<ellipse cx="' + m[0] + '" cy="' + m[1] + '" rx="' + m[2] + '" ry="' + m[3] + '" fill="url(#ck-mist)" opacity=".8"/>'; }) + '<linearGradient id="ck-fg" gradientUnits="userSpaceOnUse" x1="0" y1="120" x2="0" y2="330"><stop offset="0" stop-color="#F1F4F8" stop-opacity="0"/><stop offset="1" stop-color="#F1F4F8"/></linearGradient><rect x="-500" y="120" width="2250" height="1000" fill="url(#ck-fg)"/>';
    // clouds that come towards us. How fast they come is how fast we fly
    out += '<g class="ck-fly">' + many(FLY, function (c, n) { return kind === 'fog' ? mist(c, n) : cloudAt(c, { day: WHITE, sunset: '#FFEDE6', night: '#D5DBF6', storm: '#7485B6', fog: WHITE }[kind], { day: '#C9E0F5', sunset: '#F7C4C2', night: '#A4AEE0', storm: '#5F70A3', fog: '#D3DAE6' }[kind]); }) + '</g>' +
      '<g class="ck-streaks">' + many(range(14), function (i) { var a = i / 14 * Math.PI * 2 + .2, c = Math.cos(a), n = Math.sin(a); return line('M' + (600 + c * 170).toFixed(0) + ' ' + (276 + n * 110).toFixed(0) + 'L' + (600 + c * 620).toFixed(0) + ' ' + (276 + n * 400).toFixed(0), 8, WHITE, ' stroke-dasharray="90 400" style="animation-delay:-' + (i * .37 % 1).toFixed(2) + 's"'); }) + '</g>';
    if (kind === 'storm') out += bolt(420, 200, 1) + bolt(850, 196, .8) + '<g class="ck-rain">' + many(range(54), function (i) { return line('M' + (-60 + (i * 173) % 1360) + ' ' + (20 + (i * 89) % 420) + 'l-12 34', 4, '#E2EAFB'); }) + '</g>';
    return out;
  }

  // ---- THE WINDOW: four panes in a strong frame, like a real one
  var GLASS = ['M88 462C78 330 100 216 176 152L300 122L268 462Z', 'M330 118Q460 102 588 100V462H298Z', 'M612 100Q740 102 870 118L902 462H612Z', 'M900 122L1024 152C1100 216 1122 330 1112 462H932Z'];
  var FRAME = '#E9EDF2', EDGE = '#98A5B8', DARK = '#23384F', GLOW = '#8FE8CF';
  function bolts(list) { return many(list, function (p) { return dot(p[0], p[1], 5, WHITE, 2.6); }); }
  function wiper(x, way) { return '<g class="ck-wipe ck-wipe-' + (way > 0 ? 'l' : 'r') + '" style="transform-origin:' + x + 'px 468px">' + line('M' + x + ' 468l' + way * 96 + ' -40', 11) + line('M' + x + ' 468l' + way * 96 + ' -40', 4.5, EDGE) + line('M' + (x + way * 44) + ' 446l' + way * 122 + ' -50', 9) + '</g>'; }
  function windows(kind) {
    return shape('M52 500C34 330 58 190 152 118Q360 66 600 64Q840 66 1048 118C1142 190 1166 330 1148 500Z', FRAME) + line('M74 486C58 330 82 204 164 138Q370 86 600 84Q830 86 1036 138C1118 204 1142 330 1126 486', 4, WHITE) +
      clip('ck-glass', GLASS.join(''), '<g class="ck-tilt"><g transform="translate(0 46)">' + outside(kind) + '</g></g>' +
        '<g class="ck-beams">' + '<linearGradient id="ck-bm" gradientUnits="userSpaceOnUse" x1="0" y1="440" x2="0" y2="170"><stop offset="0" stop-color="#FFF0A6" stop-opacity=".95"/><stop offset="1" stop-color="#FFF0A6" stop-opacity="0"/></linearGradient>' + flat('M540 440L372 150H560L556 440ZM660 440L828 150H640L644 440Z', 'url(#ck-bm)') + '</g>' +
        shape('M390 500C440 430 520 408 600 408C680 408 760 430 810 500Z', PAPER) + flat('M572 410H628L642 500H558Z', CORAL) + line('M572 410L558 500M628 410L642 500', 4) + line('M446 452Q490 426 544 420', 5, '#E3E8F3') + dot(548, 440, 8, YELLOW, 3.4) + dot(652, 440, 8, YELLOW, 3.4) +
        many(['M330 440L450 90H494L384 440Z', 'M396 440L506 90H520L416 440Z', 'M690 440L790 90H838L742 440Z', 'M960 420L1036 130L1062 150L1000 420Z', 'M120 420L206 130H232L156 420Z'], function (g) { return flat(g, WHITE, .17); }) + wiper(352, 1) + wiper(848, -1)) +
      many(GLASS, function (g) { return line(g, 5); }) + bolts([[283, 178], [274, 300], [266, 420], [917, 178], [926, 300], [934, 420]]);
  }
  // ---- THREE SWITCHES ABOVE US. Each one really does something.
  var SWITCHES = [['lights', 'Lights', YELLOW, 'M0 -9A9 9 0 0 1 5 6H-5A9 9 0 0 1 0 -9ZM-4 10H4'], ['wipers', 'Wipers', SKY, 'M-12 7Q0 -10 12 7M0 7L8 -8'], ['belts', 'Belts', CORAL, 'M-13 -5H-4V5H-13M13 -5H4V5H13M-4 0H4']];
  function above() {
    return '<g data-thing="overhead">' + shape('M290 -10H910L864 106Q600 90 336 106Z', EDGE) + shape('M322 -10H878L842 88Q600 74 358 88Z', '#EDF1F5', 3.6) +
      '<g data-thing="switches">' + many(SWITCHES, function (w, i) { var x = 468 + i * 132; return '<g class="ck-switch" data-tap="' + w[0] + '" tabindex="0" role="switch" aria-checked="false" aria-label="' + w[1] + '"><rect x="' + (x - 62) + '" y="-6" width="124" height="80" fill="transparent"/>' + box(x - 38, 8, 76, 40, 14, DARK, 4) + '<rect class="ck-lamp" x="' + (x - 35.5) + '" y="10.5" width="71" height="35" rx="11.5" fill="' + w[2] + '"/><g class="ck-knob">' + box(x - 33, 13, 34, 30, 9, WHITE, 3.6) + '</g>' + words(x, 72, 23, w[1]) + '</g>'; }) + '</g></g>';
  }
  // ---- THE INSTRUMENTS
  function ring(x, y, r, art, id) { return dot(x, y + 5, r + 13, EDGE) + dot(x, y, r + 12, WHITE) + '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + art + '</g>' + dot(x, y, r, 'none', 4); }
  function shine(x, y, r) { return line('M' + (x - r * .72) + ' ' + (y - r * .34) + 'A' + r * .8 + ' ' + r * .8 + ' 0 0 1 ' + (x - r * .26) + ' ' + (y - r * .76), 6, WHITE, ' opacity=".55"'); }
  function ticks(x, y, a, b, from, to, step, color, w) { var out = ''; for (var t = from; t <= to; t += step) { var n = (t - 90) * Math.PI / 180; out += 'M' + (x + Math.cos(n) * a).toFixed(1) + ' ' + (y + Math.sin(n) * a).toFixed(1) + 'L' + (x + Math.cos(n) * b).toFixed(1) + ' ' + (y + Math.sin(n) * b).toFixed(1); } return line(out, w || 3, color); }
  function ball() { // how the plane leans: the same as outside
    var x = 320, y = 596;
    return ring(x, y, 78, '<g class="ck-tilt2"><rect x="120" y="396" width="400" height="200" fill="#8CC8F5"/><rect x="120" y="596" width="400" height="200" fill="#D9A877"/>' + line('M120 596H520', 5, WHITE) + line('M302 574H338M290 552H350M302 618H338M290 640H350', 4, WHITE) + '</g>' + ticks(x, y, 76, 66, -60, 60, 20, WHITE, 4) + flat('M320 524l9 16h-18Z', YELLOW) + line('M262 596h34l10 12M378 596h-34l-10 12', 11) + line('M262 596h34l10 12M378 596h-34l-10 12', 5.5, YELLOW) + dot(x, y, 7, YELLOW, 3.4) + shine(x, y, 78), 'ck-s1');
  }
  function radar(kind) { // what is in front of us, and the way we go
    var x = 556, y = 640, blob = 'M-34 14A15 15 0 0 1 -26 -12A22 22 0 0 1 14 -16A18 18 0 0 1 34 14Z';
    return box(424, 509, 264, 182, 26, EDGE) + box(424, 503, 264, 182, 26, WHITE) + '<clipPath id="ck-s2"><rect x="438" y="517" width="236" height="154" rx="15"/></clipPath><g clip-path="url(#ck-s2)"><rect x="438" y="517" width="236" height="154" fill="' + DARK + '"/>' +
      many([34, 68, 102, 136], function (q) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="none" stroke="' + GLOW + '" stroke-width="2.6" opacity=".55"/>'; }) + line('M556 640V500M556 640L436 571M556 640L676 571', 2, GLOW, ' opacity=".35"') + ticks(x, y, 102, 94, -75, 75, 15, GLOW, 2.6) +
      '<g class="ck-sweep" style="transform-origin:556px 640px">' + flat('M556 640L556 480A160 160 0 0 1 636 501Z', GLOW, .22) + line('M556 640L636 501', 3, GLOW) + '</g>' +
      (kind === 'storm' ? at(520, 566, 0, flat(blob, '#F7D774') + at(0, 1, 0, flat(blob, '#F08C80'), .55), 1.1) + at(618, 556, 0, flat(blob, '#F7D774'), .7) : at(626, 590, 0, flat(blob, GLOW, .55), .55)) +
      line(kind === 'storm' ? 'M556 622Q566 588 574 572T568 530' : 'M556 622Q548 580 586 536', 5, WHITE, ' stroke-dasharray="1 11"') + at(kind === 'storm' ? 568 : 588, 530, 45, box(-7, -7, 14, 14, 3, '#F8B4D0', 3)) +
      at(x, y, 0, shape('M0 -18C4 -18 5 -9 5 -6L19 5V11L5 6L4 15L10 20V23L0 21L-10 23V20L-4 15L-5 6L-19 11V5L-5 -6C-5 -9 -4 -18 0 -18Z', YELLOW, 3)) + flat('M450 517h40l-26 40h-26v-28q0 -12 12 -12Z', WHITE, .16) + '</g>' + box(438, 517, 236, 154, 15, 'none', 4);
  }
  function dial(x, name, turn) {
    var y = 559, r = 43;
    function arc(a, b, c) { function p(t) { var n = (t - 90) * Math.PI / 180; return (x + Math.cos(n) * 35).toFixed(1) + ' ' + (y + Math.sin(n) * 35).toFixed(1); } return line('M' + p(a) + 'A35 35 0 0 1 ' + p(b), 6, c); }
    return ring(x, y, r, '<rect x="' + (x - 60) + '" y="' + (y - 60) + '" width="120" height="120" fill="' + DARK + '"/>' + (name === 'speed' ? arc(-120, -48, SKY) + arc(-40, 40, MINT) + arc(48, 120, CORAL) : arc(-120, 120, SKY)) + ticks(x, y, 27, 22, -120, 120, 40, WHITE, 2.6) +
      '<g class="ck-needle ck-needle-' + name + '" style="transform-origin:' + x + 'px ' + y + 'px;--a:' + turn + 'deg">' + shape('M' + (x - 5) + ' ' + (y + 6) + 'L' + x + ' ' + (y - 31) + 'L' + (x + 5) + ' ' + (y + 6) + 'Z', YELLOW, 2.6) + '</g>' + dot(x, y, 6, WHITE, 3) + shine(x, y, r), 'ck-' + name) +
      box(x - 58, 621, 116, 32, 11, DARK, 4) + '<text class="ck-num-' + name + '" x="' + x + '" y="645" font-family="Fredoka, sans-serif" font-weight="600" font-size="22" text-anchor="middle" fill="' + GLOW + '">' + (name === 'speed' ? '800 km/h' : '10,000 m') + '</text>';
  }
  function panel(kind) {
    return shape('M-20 500Q600 454 1220 500V704H-20Z', 'url(#ck-pan)') + flat('M-20 510Q600 464 1220 510V530Q600 484 -20 530Z', INK, .16) + at(357 - 320 * .88, 598 - 596 * .88, 0, ball(), .88) + at(566 - 556 * .88, 598 - 594 * .88, 0, radar(kind), .88) + at(0, 16, 0, dial(751, 'high', 0) + dial(874, 'speed', 0)) +
      bolts([ [944, 524], [944, 684]]) +
      // the soft roof over the instruments, with the compass in the middle
      shape('M-20 482Q600 432 1220 482V518Q600 468 -20 518Z', '#6F809C') + line('M-10 491Q600 442 1210 491', 5, '#A8B6CB') +
      // the belts light: one small picture, on top of the dashboard
      '<circle class="ck-blinkring" cx="600" cy="448" r="44" fill="none" stroke="#FFE07A" stroke-width="12" opacity="0"/><g class="ck-beltlight">' + box(570, 420, 60, 56, 15, EDGE) + box(576, 426, 48, 42, 10, DARK, 3) + '<rect class="ck-sign" x="577.5" y="427.500" width="45" height="39" rx="8.5" fill="#FFE07A"/>' + ['#7F93B2', INK].map(function (c, i) { return '<g class="' + (i ? 'ck-sign' : 'ck-belt-off') + '"><g transform="translate(599 448) scale(.68)">' + line('M-20 -20L-12 22H10', 6, i ? '#8D9BB2' : '#4F6684') + dot(-2, -20, 8.5, c, 0) + line('M-3 -5L1 13H19L22 25', 12, c) + (i ? line('M-11 9L11 2', 8, RED) : '') + '</g></g>'; }).join('') + '</g>';
  }
  // ---- BETWEEN THE SEATS: two levers for the engines, one for the wheels
  function middle() {
    function slot(x, a, b) { return line('M' + x + ' ' + a + 'V' + b, 18) + line('M' + x + ' ' + a + 'V' + b, 10, DARK); }
    return shape('M612 730Q612 710 632 710H896Q914 710 916 728L936 910H594Z', EDGE) + shape('M630 744Q630 726 648 726H880Q898 726 899 742L914 910H616Z', '#EDF1F5', 4) +
      slot(664, 780, 872) + slot(714, 780, 872) + line('M746 790h14M746 827h7M746 862h14', 4.5) + many([['Fast', 760, 797, 50], ['Normal', 811, 833, 28], ['Slow', 840, 869, 50]], function (w) { return '<g data-tap="speed" data-speed="' + w[0].toLowerCase() + '"><rect x="742" y="' + w[1] + '" width="78" height="' + w[3] + '" fill="transparent"/>' + words(787, w[2], w[0] === 'Normal' ? 17 : 19, w[0]) + '</g>'; }) + line('M816 744L824 890', 4, EDGE) + slot(862, 792, 846) +
      '<g class="ck-lever" data-tap="speed">' + '<rect x="636" y="760" width="106" height="130" fill="transparent"/>' + many([664, 714], function (x) { return box(x - 23, 808, 46, 36, 14, CORAL) + line('M' + (x - 11) + ' 820h15', 4.5, '#FBD3CD'); }) + '</g>' +
      '<g class="ck-gear" data-tap="gear">' + line('M862 834V808', 17) + line('M862 834V808', 8, WHITE) + dot(862, 796, 25, '#5F6F99') + dot(862, 796, 13, WHITE, 4) + dot(862, 796, 4, INK, 0) + '</g>' +
      many([838, 862, 886], function (x) { return dot(x, 882, 8, WHITE, 3.4) + '<circle class="ck-ok" cx="' + x + '" cy="882" r="6" fill="#5CC98C"/>'; });
  }
  function yoke() {
    var W = 'M268 744Q258 836 316 840H482Q540 836 530 744';
    return '<g class="ck-yoke" data-yoke tabindex="0" role="slider" aria-label="The steering wheel of the plane" aria-valuemin="-14" aria-valuemax="14" aria-valuenow="0"><rect x="224" y="706" width="350" height="200" fill="transparent"/>' + shape('M370 812H428L440 930H358Z', EDGE) + line('M388 868L384 920M410 868L414 920', 4, FRAME) +
      line(W, 48) + line(W, 38, '#5F7FC4') + line('M257 762Q256 744 262 732M519 762Q519 744 523 734', 6, '#AEC3EE') + line('M254 778l28 -4M255 794l30 -5M259 809l29 -8M544 778l-28 -4M543 794l-30 -5M539 809l-29 -8', 5, '#46629F') +
      dot(270, 732, 12, CORAL, 4) + dot(528, 732, 12, YELLOW, 4) + shape('M344 790Q346 774 364 774H434Q452 774 454 790L462 858Q462 874 446 874H352Q336 874 336 858Z', WHITE) + shape('M356 796Q357 786 368 786H430Q441 786 442 796L448 850Q448 862 436 862H362Q350 862 350 850Z', '#EDF1F5', 3) + at(399, 822, 0, shape('M0 -13L9 3L44 -10Q38 14 12 15L0 25L-12 15Q-38 14 -44 -10L-9 3Z', YELLOW, 4)) + '</g>';
  }
  // ---- PEOPLE AND THEIR SEATS
  function seat(x, y, s) { return at(x, y, 0, box(-26, 176, 52, 90, 10, '#98A5B8') + shape('M-58 -40C-62 -120 -42 -138 0 -138C42 -138 62 -120 58 -40Z', '#7DA0DC') + shape('M-96 176C-114 80 -110 -6 -86 -44Q-76 -58 -50 -58H50Q76 -58 86 -44C110 -6 114 80 96 176Z', '#7DA0DC') + shape('M-70 160C-82 80 -78 14 -62 -16Q-55 -28 -40 -28H40Q55 -28 62 -16C78 14 82 80 70 160Z', '#B9D0F4', 4) + box(-116, 136, 232, 58, 26, '#B9D0F4') + line('M-88 156H20', 5, WHITE), s); }
  function belt() { return line('M-30 62L-14 150M30 62L14 150', 13) + line('M-30 62L-14 150M30 62L14 150', 6, '#F7B7A8') + box(-13, 128, 26, 20, 6, YELLOW, 3.4); }
  function harness() { return '<g class="ck-belt">' + line('M-30 62L-11 124M30 62L11 124M-44 130H44', 14) + line('M-30 62L-11 124M30 62L11 124M-44 130H44', 7, RED) + box(-17, 115, 34, 28, 9, YELLOW, 4) + '</g>'; }
  function headset() { return box(-106, -14, 26, 48, 12, '#8FA9D3') + box(80, -14, 26, 48, 12, '#8FA9D3') + line('M-98 -2V20M98 -2V20', 5, '#C9DAF0') + line('M-98 36Q-88 66 -40 60', 7) + line('M-98 36Q-88 66 -40 60', 2.6, WHITE) + dot(-36, 59, 7, '#8FA9D3', 3); }
  var OWL_MOODS = {
    smile: { eyes: [0, 0, 1] }, happy: { eyes: 'closed', wings: [40, 40] }, excited: { eyes: [0, -1, 1.12], beak: true, wings: [112, 112] }, proud: { eyes: 'closed', wings: [112, 112] },
    thinking: { eyes: [4, -5, 1], brows: 'M81 73Q93 66 106 70M134 66Q147 58 160 66', wings: [0, 78] }, confused: { eyes: [-4, -4, 1], brows: 'M81 73Q93 66 106 70M134 66Q147 58 160 66', wings: [30, 30] },
    surprised: { eyes: [0, -1, 1.12], beak: true }, worried: { eyes: [0, 3, 1.05], brows: 'M80 73Q93 70 106 62M134 62Q147 70 160 73' }
  };
  function owlArt(mood) {
    var m = OWL_MOODS[mood] || OWL_MOODS.smile, art = root.buildCareerOwlSvg ? root.buildCareerOwlSvg({ owl: 'pilot' }) : '';
    function eye(x) {
      if (m.eyes === 'closed') return line('M' + (x - 11) + ' 91Q' + x + ' 76 ' + (x + 11) + ' 91', 4.4);
      var px = x + m.eyes[0], py = 87 + m.eyes[1], r = 9.5 * m.eyes[2];
      return dot(x, 87, 17, WHITE, 3) + dot(px, py, r, INK, 0) + dot(px - r * 0.42, py - r * 0.42, r * 0.4, WHITE, 0) + dot(px + r * 0.42, py + r * 0.42, r * 0.19, WHITE, 0);
    }
    var a = art.indexOf('<circle cx="96" cy="87" r="17"'), b = art.indexOf('<path d="M113 96C116 93');
    if (a > 0 && b > a) art = art.slice(0, a) + eye(96) + eye(144) + (m.beak ? shape('M112 101C111 121 129 121 128 101Z', '#C76B78', 2.8) : '') + art.slice(b);
    if (m.wings) art = art.replace('class="owl-wing owl-wing-left"', 'class="teacher-wing" transform="rotate(' + m.wings[0] + ' 68 136)"').replace('class="owl-wing owl-wing-right"', 'class="teacher-wing" transform="rotate(' + -m.wings[1] + ' 172 136)"');
    if (m.brows) art = art.replace(/<\/svg>\s*$/, line(m.brows, 5) + '</svg>');
    var BODY = 'M64 134C64 102 88 86 120 86C152 86 176 102 176 134C176 178 156 206 120 206C84 206 64 178 64 134Z', at_ = art.lastIndexOf('<path d="' + BODY + '"'), n = 'ck-ob-' + (++owlArt.n);
    if (at_ > 0) art = art.slice(0, at_) + '<clipPath id="' + n + '"><path d="' + BODY + '"/></clipPath><g class="ck-belt"><g clip-path="url(#' + n + ')">' + line('M84 118L118 172M156 118L122 172M56 170Q120 190 184 170', 12) + line('M84 118L118 172M156 118L122 172M56 170Q120 190 184 170', 6, RED) + '</g></g>' + art.slice(at_).replace('/>', '/><g class="ck-belt">' + box(106, 167, 28, 23, 7, YELLOW, 3.4) + line('M115 178.5h10', 3) + '</g>');
    return art.replace(/<path d="M26 202C72 194[^>]*>/, '');
  }
  owlArt.n = 0;
  function owl(mood) {
    var art = owlArt(mood);
    return '<g transform="scale(1.18) translate(-120 -218)">' + art.replace('<svg ', '<svg x="-4" y="-14" width="248" height="246" overflow="visible" ') + '</g>';
  }
  // ---- THE RADIO: a phone on the dashboard. It takes us outside, where we see who we talk to
  function phone() {
    return '<g class="ck-phone" data-tap="radio"><rect x="196" y="506" width="72" height="196" fill="transparent"/>' + (function (d) { return line(d, 9) + line(d, 3.6, '#8FA9D3'); })('M232 664q-15 5 0 10t0 10t0 10') + at(232, 594, 0, box(-32, -74, 64, 146, 16, '#5F7FC4') + line('M-22 -54V48', 4, '#9DB6E8') + '<g class="ck-handset">' + shape('M-25 -72Q-25 -86 -11 -86H11Q25 -86 25 -72V-50Q25 -38 16 -34V30Q25 34 25 46V62Q25 76 11 76H-11Q-25 76 -25 62V46Q-25 34 -16 30V-34Q-25 -38 -25 -50Z', CORAL) + flat('M14 -84Q23 -82 23 -72V-50Q23 -40 14 -36V32Q23 36 23 46V62Q23 72 14 74Q18 0 14 -84Z', '#E57F76', .7) + line('M-17 -70V-54M-9 -24V20M-17 50V60', 5, '#FBD3CD') + many([[-6, -66], [6, -66], [-6, -55], [6, -55], [-6, 52], [6, 52], [0, 62]], function (p) { return dot(p[0], p[1], 2.6, INK, 0); }) + '</g>' + box(-31, -14, 62, 20, 8, '#DCE4EE', 4) + line('M-20 -8H10', 3.4, WHITE), .88) + '</g>';
  }
  function label(x, y, t, id) { var w = t.length * 14.6 + 44; return '<g class="' + (id ? 'ck-tag' : 'ck-sign2') + '"' + (id ? ' data-tap="' + id + '" tabindex="0" role="button" aria-label="' + t + '"' : '') + '>' + box(x - w / 2, y - 24, w, 48, 24, id ? YELLOW : WHITE) + words(x, y + 10, 28, t) + '</g>'; }
  function face(who, x, y) {
    var K = root.KidventureKids, body = K.draw(who, { mood: 'smile', arms: 'down', mark: false }).replace(/<ellipse cx="0" cy="198"[^>]*>/, '').replace('<g class="kid-arm-left">', headset() + '<g class="kid-arm-left">');
    return dot(x, y, 98, WHITE) + '<clipPath id="ck-f-' + who + '"><circle cx="' + x + '" cy="' + y + '" r="88"/></clipPath><g clip-path="url(#ck-f-' + who + ')"><rect x="' + (x - 90) + '" y="' + (y - 90) + '" width="180" height="180" fill="' + (who === 'control' ? '#D8F0E2' : '#FCE3DC') + '"/>' + at(x, y + 16, 0, body, .74) + '</g>' + dot(x, y, 88, 'none', 4);
  }
  function bubble(x, y, w, lines, tip) { var h = 34 + lines.length * 36; return shape('M' + (x + 24) + ' ' + y + 'H' + (x + w - 24) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + 24) + (tip > 0 ? 'V' + (y + h / 2 - 14) + 'L' + (x + w + 26) + ' ' + (y + h / 2) + 'L' + (x + w) + ' ' + (y + h / 2 + 14) : '') + 'V' + (y + h - 24) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - 24) + ' ' + (y + h) + 'H' + (x + 24) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - 24) + (tip < 0 ? 'V' + (y + h / 2 + 14) + 'L' + (x - 26) + ' ' + (y + h / 2) + 'L' + x + ' ' + (y + h / 2 - 14) : '') + 'V' + (y + 24) + 'Q' + x + ' ' + y + ' ' + (x + 24) + ' ' + y + 'Z', WHITE) + many(lines, function (t, i) { return words(x + w / 2, y + 48 + i * 36, 27, t); }); }
  // ---- A PLANE FROM BEHIND AND A LITTLE ABOVE. The nose points away from us
  function planeAway(id, body, accent) {
    function both(art) { return art + '<g transform="scale(-1 1)">' + art + '</g>'; }
    return both(flat('M-150 26L-262 330H-196L-122 26Z', WHITE, .3)) +
      both(shape('M-160 -34Q-160 -54 -138 -54Q-114 -54 -114 -34L-112 22Q-114 38 -137 38Q-160 38 -162 22Z', '#E3EAF2') + '<ellipse cx="-137" cy="27" rx="18" ry="10" fill="' + DARK + '" stroke="' + INK + '" stroke-width="3.4"/>' + line('M-150 -34V8', 4, WHITE)) +
      both(shape('M-34 -52L-298 28Q-314 34 -310 44L-304 52L-34 26Z', '#F1F5F9') + flat('M-40 12L-300 45L-304 52L-34 26Z', '#C3CFDE') + line('M-190 4L-184 32M-96 -26L-92 22', 3, '#AEBBCD') + shape('M-311 44L-330 2Q-332 -6 -322 -6H-312L-294 30Z', accent)) +
      '<linearGradient id="ck-b-' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9D4E2"/><stop offset=".45" stop-color="' + body + '"/><stop offset="1" stop-color="#D5DEE9"/></linearGradient>' +
      shape('M-42 58Q-50 -40 -36 -98Q-24 -136 0 -138Q24 -136 36 -98Q50 -40 42 58Q28 104 0 108Q-28 104 -42 58Z', 'url(#ck-b-' + id + ')') + shape('M-22 -108Q0 -124 22 -108L18 -98Q0 -110 -18 -98Z', DARK, 3) + flat('M-41 40Q0 58 41 40L36 72Q0 90 -36 72Z', accent) +
      both(shape('M-22 66L-112 92Q-122 96 -116 104L-16 102Z', '#EAF0F6')) + shape('M-7 104L-9 34Q-14 -2 -30 -36Q-34 -46 -24 -46H-10Q-3 -46 0 -36L9 96Q8 108 0 110Q-7 110 -7 104Z', accent) + flat('M-22 -34H-6L-3 -16H-15Z', YELLOW) + dot(0, 106, 7, DARK, 3);
  }
  function label(x, y, t, id) { var w = t.length * 14.6 + 44; return '<g class="' + (id ? 'ck-tag' : 'ck-sign2') + '"' + (id ? ' data-tap="' + id + '" tabindex="0" role="button" aria-label="' + t + '"' : '') + '>' + box(x - w / 2, y - 24, w, 48, 24, id ? YELLOW : WHITE) + words(x, y + 10, 28, t) + '</g>'; }
  function sign(x, y, t, high, c) { var w = Math.max(t.length * 13.4, 120) + 40; return '<g class="ck-sign2">' + box(x - w / 2, y - 24, w, 74, 22, WHITE) + words(x, y + 8, 26, t) + '<text' + (c ? ' class="' + c + '"' : '') + ' x="' + x + '" y="' + (y + 37) + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="21" text-anchor="middle" fill="#5A6EA8">' + high + '</text></g>'; }
  function face(who, x, y, color, size, mood) {
    var K = root.KidventureKids, id = who + x, body = K.draw(who, { mood: mood || 'smile', arms: 'down', mark: false }).replace(/<ellipse cx="0" cy="198"[^>]*>/, '').replace('<g class="kid-arm-left">', headset() + '<g class="kid-arm-left">');
    return at(x, y, 0, dot(0, 0, 98, WHITE) + '<clipPath id="ck-f-' + id + '"><circle r="88"/></clipPath><g clip-path="url(#ck-f-' + id + ')"><rect x="-90" y="-90" width="180" height="180" fill="' + color + '"/>' + at(0, 18, 0, body, .74) + '</g>' + dot(0, 0, 88, 'none', 4), size || 1);
  }
  function bubble(x, y, w, lines, right) { var h = 34 + lines.length * 36, m = y + h / 2; return shape('M' + (x + 24) + ' ' + y + 'H' + (x + w - 24) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + 24) + (right ? 'V' + (m - 14) + 'L' + (x + w + 24) + ' ' + m + 'L' + (x + w) + ' ' + (m + 14) : '') + 'V' + (y + h - 24) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - 24) + ' ' + (y + h) + 'H' + (x + 24) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - 24) + 'V' + (y + 24) + 'Q' + x + ' ' + y + ' ' + (x + 24) + ' ' + y + 'Z', WHITE) + many(lines, function (t, i) { return words(x + w / 2, y + 48 + i * 36, 27, t); }); }

  // ---- WHO WE CAN CALL, and what is happening where they are
  var PILOTS = [
    { id: 'amira', who: 'pilotAmira', name: 'Captain Amira', color: '#FCE3DC', body: '#FFF6DC', accent: TEAL, x: 800, y: 420, size: .54, high: '10,000 m', says: ['It’s very bumpy here.', 'Everything is shaking!'], where: 'Ahead of you', look: 'She’s right inside the gray clouds. What do you want to ask her?', facts: ['Belts on', '700 km/h'], inside: 'She flies slower than we do, and everyone on her plane has their belt on.' },
    { id: 'ben', who: 'pilotBen', name: 'Captain Ben', color: '#DDF1E4', body: '#FFFFFF', accent: BLUE, x: 400, y: 226, size: .4, high: '11,000 m', says: ['I’m higher than you.', 'It’s calm up here.'], where: 'Higher than you', look: 'He’s above the clouds. What do you want to ask him?', facts: ['Belts off', '800 km/h'], inside: 'The air is calm up there, so people can take their belts off.' },
    { id: 'mei', who: 'pilotMei', name: 'Captain Mei', color: '#E6E0FA', body: '#FFFFFF', accent: PLUM, x: 1016, y: 432, size: .36, high: '10,000 m', says: ['There’s a storm cloud here.', 'I’m flying around it.'], where: 'Near a storm', look: 'She’s near a big storm. What do you want to ask her?', facts: ['Belts on', '800 km/h'], inside: 'She keeps her speed, but the way around the storm is longer.' }
  ];
  var TUFT = 'M-92 28A28 28 0 0 1 -84 -22A34 34 0 0 1 -38 -42A46 46 0 0 1 42 -48A36 36 0 0 1 86 -14A24 24 0 0 1 84 30Q64 42 40 32Q8 44 -28 33Q-62 42 -92 28Z';
  // The clouds far below us. They get bigger as they come closer
  var UNDER = range(22).map(function (i) { return { x: ((i * 613) % 1500) - 750, y: 128 + (i * 37) % 40, z: .42 + (22 - i) * .28 }; });
  function placeUnder(c) { return 'translate(' + (600 + c.x / c.z).toFixed(1) + ' ' + (412 + c.y / c.z).toFixed(1) + ') scale(' + (1.25 / c.z).toFixed(3) + ' ' + (.72 / c.z).toFixed(3) + ')'; }
  function seeUnder(c) { return (Math.max(0, Math.min(1, (6.8 - c.z) / 1.4)) * Math.max(0, Math.min(1, (c.z - .3) / .25)) * .92).toFixed(3); }
  function outsideView(kind) {
    var sk = SKIES[kind], G = { day: ['#7DB9DD', '#BFE2F2', '#93CBB4'], sunset: ['#B57FB4', '#F3B9B4', '#A987C0'], night: ['#3F468F', '#7F87C9', '#4A5199'], storm: ['#8494BD', '#C2CDE5', '#7C8CB6'], fog: ['#DDE3EC', '#EDF1F6', '#D3DBE6'] }[kind];
    var puff = { day: ['#FFFFFF', '#CFE3F5'], sunset: ['#FFEAE2', '#F4BFC0'], night: ['#C3CAF0', '#969FD8'], storm: ['#DCE3F2', '#A9B6D6'], fog: ['#FFFFFF', '#DCE3EC'] }[kind];
    return '<linearGradient id="ck-osky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sk.sky[0] + '"/><stop offset="1" stop-color="' + sk.sky[3] + '"/></linearGradient><linearGradient id="ck-olow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + G[1] + '"/><stop offset=".5" stop-color="' + G[0] + '"/></linearGradient>' +
      '<rect x="-20" y="-20" width="1240" height="436" fill="url(#ck-osky)"/><rect x="-20" y="412" width="1240" height="508" fill="url(#ck-olow)"/>' +
      (kind === 'night' ? many(range(30), function (i) { return dot((i * 389) % 1200, 20 + (i * i * 37 + i * 11) % 330, 1.6 + i % 3 * .7, '#FFF3C0', 0); }) + dot(1090, 330, 40, '#FFF6D6', 4) : kind === 'day' || kind === 'sunset' ? sun(kind === 'day' ? 262 : 640, kind === 'day' ? 142 : 330, sk.sun[2], sk.sun[3], kind === 'day' ? '#FFC94A' : '#FFB067', .84) : '') +
      // land, so far down that you only see soft shapes
      (kind === 'fog' || kind === 'storm' ? '' : flat('M0 424Q180 418 330 428T560 450Q420 470 470 500T300 580Q120 610 0 590ZM1200 422Q1000 420 900 434T980 470Q900 500 1010 530T1200 560Z', G[2], .55)) + '<rect y="396" width="1200" height="40" fill="' + (kind === 'night' ? '#8E96D3' : WHITE) + '" opacity=".38"/>' +
      '<g class="ck-under">' + many(UNDER, function (c) { return '<g transform="' + placeUnder(c) + '" opacity="' + seeUnder(c) + '">' + flat(TUFT, puff[0]) + flat('M-90 26Q-40 2 0 16T86 26Q64 42 40 32Q8 44 -28 33Q-62 42 -90 26Z', puff[1]) + '</g>'; }) + '</g>';
  }
  function look(p) {
    var before = '', after = '';
    if (p.id === 'bumps') p = { id: 'amira', only: true };
    if (p.id === 'amira') { before = many([[600, 380, 1.5], [800, 340, 2], [1010, 384, 1.6], [800, 440, 1.9]], function (c) { return at(c[0], c[1], 0, flat(TUFT, '#8E9EC6', .92) + line('M-52 14q18 12 40 4M4 18q24 10 50 -2', 4, '#7888B4'), c[2]); }); after = '<g class="ck-front">' + many([[668, 462, 1.25], [930, 448, 1.35], [806, 500, 1.2]], function (c) { return at(c[0], c[1], 0, flat(TUFT, '#C6D0E8', .5), c[2]); }) + '</g>' + '<g class="ck-air">' + line('M540 372q22 -16 44 0t44 0M980 372q22 -16 44 0t44 0M640 296q18 -14 36 0t36 0', 6, WHITE) + '</g>'; }
    if (p.only) return '<g class="ck-look ck-look-bumps">' + before + after + '</g>';
    if (p.id === 'mei') { before = at(720, 330, 0, flat('M-150 104Q-196 96 -188 50Q-206 0 -152 -16Q-150 -84 -84 -86Q-52 -150 18 -130Q84 -146 102 -82Q168 -76 162 -16Q208 14 180 60Q186 100 140 104Q0 124 -150 104Z', '#7F90BD') + flat('M-150 104Q-196 96 -188 50Q-120 84 -60 60T60 66T180 60Q186 100 140 104Q0 124 -150 104Z', '#62739F') + line('M-96 -30q20 -30 52 -24M20 -76q30 -14 50 10M-20 10q30 14 60 -4', 6, '#A3B1D6') + '<g class="ck-bolt">' + shape('M6 60L-20 118H0L-12 164L30 98H8L24 60Z', YELLOW, 4) + '</g>') + line('M470 640Q880 640 966 500', 6, WHITE, ' stroke-dasharray="1 16"'); }
    if (p.id === 'ben') before = line('M60 300H880', 4, WHITE, ' stroke-dasharray="2 16" opacity=".8"');
    return '<g class="ck-look ck-look-' + p.id + '">' + before + '<g class="ck-' + (p.id === 'amira' ? 'rough' : 'easy') + '">' + at(p.x, p.y, p.id === 'mei' ? 9 : 0, planeAway(p.id, p.body, p.accent), p.size) + '</g>' + after + '<g data-tap="more" data-pilot="' + p.id + '" tabindex="0" role="button" class="ck-tag" aria-label="More about this plane"><rect x="' + (p.x - 140) + '" y="' + (p.y - 80) + '" width="280" height="170" fill="transparent"/><g class="ck-less">' + sign(p.x, p.y + 108, p.name, p.high) + box(p.x - 58, p.y + 168, 116, 46, 23, YELLOW) + words(p.x, p.y + 200, 27, 'More') + '</g><g class="ck-more">' + box(p.x - 128, p.y + 84, 256, 186, 26, WHITE) + words(p.x, p.y + 120, 27, p.name) + many([['Height', p.high], ['Speed', p.facts[1]], ['Belts', p.facts[0].slice(6)]], function (f, i) { var y = p.y + 158 + i * 40; return line('M' + (p.x - 106) + ' ' + (y - 24) + 'H' + (p.x + 106), 2.6, '#DDE3EC') + '<text x="' + (p.x - 104) + '" y="' + (y + 7) + '" font-family="Nunito, sans-serif" font-weight="600" font-size="24" fill="' + INK + '">' + f[0] + '</text><text x="' + (p.x + 104) + '" y="' + (y + 7) + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="24" text-anchor="end" fill="' + INK + '">' + f[1] + '</text>'; }) + '</g></g></g>';
  }
  function person(who, mood, arms) { return root.KidventureKids.draw(who, { mood: mood, arms: arms, mark: false }).replace(/<ellipse cx="0" cy="198"[^>]*>/, '').replace('<g class="kid-arm-left">', headset() + '<g class="kid-arm-left">'); }
  function ringing(p) { return '<g class="ck-dial ck-dial-' + p.id + '">' + many([150, 200, 250], function (q, i) { return '<circle class="ck-ripple" style="animation-delay:' + i * .22 + 's" cx="600" cy="400" r="' + q + '" fill="none" stroke="#8FB1EE" stroke-width="9"/>'; }) + face(p.who, 600, 400, p.color, 1.35) + words(600, 720, 36, 'Calling ' + p.name + '…') + '</g>'; }
  // ---- TALKING. ask = what I can ask, and the answer. back = what the pilot asks me, and what they say to my answer
  var TALK = {
    amira: { ask: [['When did the bumps start?', ['10 minutes ago.', 'It’s still bumpy now.']], ['Is everyone okay?', ['Yes. Everyone is sitting', 'with their belt on.']]],
      back: ['Are you flying', 'this way too?'], mine: [['Yes, I’ll be there soon.', ['Then put your belts on', 'before you get here.']], ['I’ll ask flight control first.', ['Good idea. They know', 'where the air is calm.']]] },
    ben: { ask: [['Why did you fly higher?', ['It was bumpy down there.', 'So I went up.']], ['Do you see the gray clouds?', ['Yes, they’re below me.', 'Nothing shakes up here.']]],
      back: ['Do you want to', 'fly up here too?'], mine: [['Yes, I want to go up.', ['Ask flight control first.', 'They must say yes.']], ['I don’t know yet.', ['That’s okay. You can ask', 'flight control for help.']]] },
    mei: { ask: [['Why don’t you fly through it?', ['A storm shakes a plane', 'a lot. Around is safer.']], ['Does it take longer?', ['Yes, 10 more minutes.', 'I have enough fuel.']]],
      back: ['Is there a storm', 'near you too?'], mine: [['No, only bumpy air.', ['Okay. But keep looking', 'out for dark clouds.']], ['I’ll look at my screen.', ['Good. Storms are yellow', 'and red on the screen.']]] }
  };
  var OMAR = { id: 'control', who: 'control', name: 'flight control', color: '#D8F0E2' };
  // ---- FLIGHT CONTROL: a room high up in a tower, made of the same silver, glass and dark screens as our cockpit
  var PANES = ['M-30 -30H282L318 372H-30Z', 'M306 -30H894L858 372H342Z', 'M918 -30H1230V372H882Z'];
  function airfield() { // we are high up: the horizon is far away, and everything on the ground is small and seen from above
    function tree(x, y, s) { return at(x, y, 0, '<ellipse cx="7" cy="7" rx="17" ry="8" fill="#5B8F70" opacity=".35"/>' + shape('M-16 0Q-20 -14 -8 -18Q0 -28 10 -18Q21 -13 15 1Q0 9 -16 0Z', '#86C793', 3) + line('M-7 -11Q-2 -17 5 -16', 3, '#C6EBC8'), s); }
    function ground(a, b, y1, y2) { function p(q, y) { return (600 + q * (y - 84)).toFixed(1) + ' ' + y; } return 'M' + p(a, y1) + 'L' + p(b, y1) + 'L' + p(b, y2) + 'L' + p(a, y2) + 'Z'; } // everything on the ground gets smaller towards one point on the horizon
    function small(x, y, s) { return at(x, y, 0, flat(TUFT, WHITE, .94) + line('M-52 14q18 12 40 4M4 18q24 10 50 -2', 6, '#CFE4F6'), s); }
    function away(id, x, y, s) { return '<ellipse cx="' + (x + 5) + '" cy="' + (y + 13) + '" rx="' + 250 * s + '" ry="' + 46 * s + '" fill="#4F5F80" opacity=".28"/>' + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ' ' + s * .82 + ')">' + planeAway(id, '#FFFFFF', CORAL).replace(/<path d="M-150 26L[^>]*>/g, '').replace(/stroke-width="4.5"/g, 'stroke-width="11"').replace(/stroke-width="3[.0-9]*"/g, 'stroke-width="7"') + '</g>'; }
    return '<linearGradient id="ct-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-10" x2="0" y2="92"><stop offset="0" stop-color="#8FCBF5"/><stop offset="1" stop-color="#E4F4FD"/></linearGradient><linearGradient id="ct-grass" gradientUnits="userSpaceOnUse" x1="0" y1="88" x2="0" y2="372"><stop offset="0" stop-color="#CDEAC6"/><stop offset=".4" stop-color="#B0DEAC"/><stop offset="1" stop-color="#93CE99"/></linearGradient><rect x="-30" y="-30" width="1260" height="410" fill="url(#ct-sky)"/>' +
      small(410, 34, .4) + small(792, 46, .32) + small(236, 58, .26) + small(1040, 30, .42) + flat('M-30 92Q90 62 214 80T452 74T720 80T960 68T1230 84V100H-30Z', '#B9DCE6') + '<rect x="-30" y="90" width="1260" height="290" fill="url(#ct-grass)"/>' +
      // fields far away
      flat('M-30 98H120L70 118H-30ZM150 97H262L236 114H112ZM900 97H1010L1050 114H926ZM1040 97H1230V116H1082Z', '#E6E3A8', .75) + flat('M282 95H400L386 109H262ZM770 95H872L898 111H782Z', '#9AD3A2', .8) +
      // the lawns are cut in stripes. One runway, and next to it a small road that brings the planes to the building
      flat(ground(-1.5, -1, 104, 380) + ground(-2.6, -2, 104, 380) + ground(-4.2, -3.3, 104, 380) + ground(.56, .84, 104, 380), '#D3EFC8', .55) +
      flat(ground(1.06, 1.36, 116, 380) + ground(.3, 1.1, 124, 131) + ground(.3, 1.1, 196, 215), '#BCC5D2') + flat('M' + (600 + 1.3 * 96) + ' 180H1240V300H' + (600 + 1.3 * 216) + 'Z', '#C6CEDA') + line('M' + (600 + 1.21 * 32) + ' 116L' + (600 + 1.21 * 296) + ' 380M636 127.5H' + (600 + 1.21 * 43) + 'M648 205H' + (600 + 1.21 * 121), 2.6, '#F2CF63') +
      flat(ground(-.36, .36, 104, 380), '#A3AEC0') + line('M' + (600 - .33 * 20) + ' 104L' + (600 - .33 * 296) + ' 380M' + (600 + .33 * 20) + ' 104L' + (600 + .33 * 296) + ' 380', 3, WHITE) + many(range(6), function (i) { var y = 108 + i * 18 + i * i * 4; return flat(ground(-.022, .022, y, y + 7 + i * 3), WHITE); }) +
      // left: trees and the wind bag. Right: the building with planes that wait in front of it
      many([[36, 164, .7], [70, 170, .9], [104, 165, .7], [232, 152, .6], [30, 318, 1.2], [76, 330, 1.35], [388, 150, .6], [418, 146, .6], [820, 134, .5], [846, 137, .6]], function (t) { return tree(t[0], t[1], t[2]); }) +
      '<ellipse cx="196" cy="280" rx="34" ry="11" fill="none" stroke="#fff" stroke-width="4"/>' + line('M196 280V242', 7) + line('M196 280V242', 2.6, WHITE) + shape('M197 242L232 247V258L197 261Z', WHITE, 3) + flat('M206 244L215 245V259L206 260ZM223 246L231 247V258L223 259Z', CORAL) +
      flat('M914 186H1240V198H926Z', '#7C8AA5', .3) + shape('M914 158H1240V188H914Z', '#EDF1F7', 3) + flat('M922 166H1240V181H922Z', '#8CC8F5') + line('M948 166V181M976 166V181M1004 166V181M1032 166V181M1060 166V181M1088 166V181M1116 166V181M1144 166V181M1172 166V181M1200 166V181', 2.6, WHITE) + shape('M906 160L932 138H1240V160Z', '#7DA0DC', 3) + line('M938 144H1190', 3, '#B9D0F4') +
      line('M978 200V276M1108 200V276', 2.6, '#F2CF63') + away('wait', 978, 232, .125) + away('wait2', 1108, 232, .125) + away('go', 600, 208, .13);
  }
  var FOGGY = false; // the third story: fog at our airport
  function scope() { // what Omar sees: everyone from above
    var x = 600, y = 500;
    function who(q) { return at(q[0], q[1], q[4], shape('M0 -30C7 -30 9 -15 9 -10L32 8V18L9 10L7 25L17 33V38L0 35L-17 38V33L-7 25L-9 10L-32 18V8L-9 -10C-9 -15 -7 -30 0 -30Z', q[2], 3), .92) + at(q[0], q[1] + 57, 0, sign(0, 0, q[3], q[5]), .8); }
    return '<ellipse cx="600" cy="724" rx="250" ry="12" fill="#5B6B8C" opacity=".3"/>' + shape('M520 700H680L700 730H500Z', '#98A5B8') + box(326, 276, 548, 440, 40, EDGE) + box(326, 268, 548, 440, 40, WHITE) + line('M352 306Q354 290 372 288H470', 5, '#E3EAF3') +
      '<clipPath id="ck-scope"><rect x="348" y="290" width="504" height="396" rx="24"/></clipPath><g clip-path="url(#ck-scope)"><rect x="348" y="290" width="504" height="396" fill="' + DARK + '"/>' + many([84, 168, 252, 336], function (r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + GLOW + '" stroke-width="3" opacity=".42"/>'; }) + line('M600 290V686M348 500H852', 2.4, GLOW, ' opacity=".3"') + '<g class="ck-sweep" style="transform-origin:600px 500px">' + flat('M600 500V80A420 420 0 0 1 810 136Z', GLOW, .16) + '</g>' +
        (FOGGY ? at(600, 414, 0, flat(TUFT, '#DCE4EE', .85), 1.7) + dot(600, 410, 9, YELLOW, 3) + sign(600, 446, 'Sunny Island', 'Fog') + dot(420, 340, 9, YELLOW, 3) + sign(436, 378, 'Green Bay', 'No fog') : WHO.tower ? '' : at(600, 408, 0, flat(TUFT, '#F7D774', .9) + at(0, 2, 0, flat(TUFT, '#F08C80'), .6), 1.5) + at(772, 354, 0, flat(TUFT, '#F7D774', .9), .62) + line('M600 554V336', 5, WHITE, ' stroke-dasharray="1 14"')) + '<circle class="ck-tipring" cx="424" cy="352" r="42" fill="none" stroke="#FFE07A" stroke-width="7"/>' +
        many(WHO.tower ? [[600, 574, YELLOW, 'My plane', 0, '10,000 m'], [784, 336, MINT, 'Plane 2', 30, '9,000 m'], [430, 470, SKY, 'Plane 3', -10, '11,000 m']] : FOGGY ? [[600, 574, YELLOW, 'My plane', 0, '10,000 m'], [784, 326, MINT, 'Waits', 30, '10,000 m'], [790, 516, '#D9CDF7', 'Waits', -30, '10,000 m'], [424, 500, SKY, 'Leaves', -10, '10,000 m']] : [[600, 570, YELLOW, 'My plane', 0, '10,000 m'], [600, 402, MINT, 'Amira', 0, '10,000 m'], [424, 352, SKY, 'Ben', 0, '11,000 m'], [772, 494, '#D9CDF7', 'Mei', -18, '10,000 m']], who) + flat('M348 290H470L380 686H348Z', WHITE, .05) + '</g>' + box(348, 290, 504, 396, 24, 'none');
  }
  var ROOM = {
    hello: ['Hello, Captain!', 'There’s bumpy air', 'ahead of you.'],
    // what I can ask, the answer, and the place on the radar that lights up
    ask: [['How big is the bumpy air?', ['It’s 50 km long.', 'The air above it', 'is calm.'], [600, 400, 104]], ['Is anyone near me?', ['Only Amira. She’s', 'far ahead, so you', 'have enough space.'], [600, 402, 46]],
      ['Which way is faster?', ['Higher is faster.', 'Flying around takes', '10 more minutes.'], [600, 400, 104]], ['What would you do?', ['It’s calm where Ben', 'is. I’d go higher,', 'but you decide!'], [424, 352, 42]]],
    choose: ['Okay, Captain.', 'What do you want', 'to do?'],
    ways: [['Go higher', ['Yes, you can. Climb', 'to 11,000 meters.', 'Please say it back.'], 'is-high', 'Climbing to 11,000 meters.', 'Climbing to 12,000 meters.', ['No, not 12,000.', 'Climb to 11,000', 'meters, please.']],
      ['Fly around it', ['Yes, you can. Turn', 'left, around the cloud.', 'Please say it back.'], 'is-around', 'Turning left, around the cloud.', 'Turning right, around the cloud.', ['No, not right.', 'Turn left, around', 'the cloud, please.']]]
  };
  function omarSays(t) { return shape('M914 296H1166Q1190 296 1190 320V422Q1190 446 1166 446H1068L1046 470L1034 446H914Q890 446 890 422V320Q890 296 914 296Z', WHITE) + many(t, function (w, i) { return words(1040, 338 + i * 36, 26, w); }); }
  function row(list, y) { var w = list.map(function (q) { return q.length * 14.6 + 44; }), x = 600 - (w.reduce(function (a, b) { return a + b; }, 0) + (list.length - 1) * 28) / 2; return many(list, function (q, i) { var c = x + w[i] / 2; x += w[i] + 28; return label(c, y, q, 'omar-' + i); }); }
  function controlRoom() {
    return '<g class="ck-room"><rect x="-30" y="-30" width="1260" height="960" fill="url(#ck-wall)"/>' + '<clipPath id="ct-view"><path d="' + PANES.join('') + '"/></clipPath><g clip-path="url(#ct-view)">' + airfield() + (FOGGY ? '<rect x="-30" y="-30" width="1260" height="410" fill="#F1F4F8" opacity=".9"/>' + at(300, 230, 0, flat(TUFT, WHITE, .9), 2) + at(760, 180, 0, flat(TUFT, WHITE, .9), 2.4) + at(1040, 280, 0, flat(TUFT, WHITE, .9), 1.6) : '') + flat('M70 -30H122L62 372H10ZM136 -30H156L96 372H76ZM392 -30H440L404 372H356ZM1070 -30H1122L1090 372H1038Z', WHITE, .2) + '</g>' + many(PANES, function (g) { return line(g, 5); }) +
      dot(294, 40, 5, WHITE, 2.6) + dot(318, 310, 5, WHITE, 2.6) + dot(906, 40, 5, WHITE, 2.6) + dot(882, 310, 5, WHITE, 2.6) + line('M-10 392H1210', 4, WHITE) + line('M-10 470H300M900 470H1210', 3.4, '#C3CDDA') +
      // two chairs, two people
      many([[150, '#7DA0DC'], [1044, '#7DA0DC']], function (c) { return shape('M' + (c[0] - 98) + ' 740C' + (c[0] - 112) + ' 600 ' + (c[0] - 98) + ' 520 ' + (c[0] - 62) + ' 506H' + (c[0] + 62) + 'C' + (c[0] + 98) + ' 520 ' + (c[0] + 112) + ' 600 ' + (c[0] + 98) + ' 740Z', c[1]) + line('M' + (c[0] - 84) + ' 610Q' + (c[0] - 84) + ' 546 ' + (c[0] - 60) + ' 526', 5, '#B9D0F4'); }) +
      at(150, 590, 0, person(WHO.tower2 || 'controlNina', 'smile', 'down'), .98) + at(1044, 590, 0, person(WHO.tower || 'control', 'smile', 'raise'), .98) +
      // the long silver desk
      shape('M-20 712Q600 690 1220 712V930H-20Z', 'url(#ck-pan)') + shape('M-20 700Q600 678 1220 700V730Q600 708 -20 730Z', '#6F809C') + line('M-10 708Q600 686 1210 708', 3.4, '#A9B9D3') + scope() +
      shape('M-20 790Q600 772 1220 790V930H-20Z', 'url(#ck-low)') + line('M-10 800Q600 782 1210 800', 4, WHITE) + many([[24, 812], [1176, 812], [24, 878], [1176, 878]], function (p) { return dot(p[0], p[1], 5, WHITE, 2.6); }) +
      // Nina follows the wind. Omar has a cup of tea
      dot(278, 690, 44, EDGE) + dot(278, 684, 43, WHITE) + dot(278, 684, 33, DARK) + many(range(8), function (i) { return line('M278 656v5', 3.4, i % 2 ? GLOW : WHITE, ' transform="rotate(' + i * 45 + ' 278 684)"'); }) + '<g class="ct-wind" style="transform-origin:278px 684px">' + shape('M278 660L287 700L278 693L269 700Z', YELLOW, 3) + '</g>' +
      '<ellipse cx="936" cy="728" rx="34" ry="7" fill="#5B6B8C" opacity=".28"/>' + line('M960 690q20 0 18 14t-22 12', 11) + line('M960 690q20 0 18 14t-22 12', 4, CORAL) + shape('M910 676H962L958 720Q936 730 914 720Z', CORAL) + '<ellipse cx="936" cy="676" rx="26" ry="7" fill="#B98A66" stroke="' + INK + '" stroke-width="4"/>' + line('M922 688V708', 5, '#FBD3CD') + line('M928 658q-6 -9 0 -17M944 658q6 -9 0 -17', 4, WHITE) +
      name(150, 772, called(WHO.tower2 || 'controlNina')) + name(1044, 772, called(WHO.tower || 'control')) +
'<g class="ck-omar">' + omarSays(ROOM.hello) + '</g><g class="ck-ctalk"></g>' + label(1066, 440, 'Hang up', 'back') + '</g>';
  }
  function call(kind) {
    return '<g class="ck-out"><rect class="ck-shade" width="1200" height="900" fill="#2A3B62" opacity=".45"/>' +
      // the screen with everyone we can call
      '<g class="ck-panel">' + line('M1040 90V26', 16) + line('M1040 90V26', 7, '#8FB1EE') + dot(1040, 22, 12, CORAL) + box(54, 82, 1092, 736, 52, '#5F7FC4', 6) + box(78, 106, 1044, 688, 36, '#F4F7FB') + many(PILOTS.concat([OMAR]), ringing) + '</g><g class="ck-list">' + words(600, 172, 38, 'Who do you want to call?') +
        many(PILOTS, function (p, i) { var x = 268 + i * 332; return '<g class="ck-card" data-pilot="' + p.id + '" data-tap="call-' + p.id + '" tabindex="0" role="button" aria-label="Call ' + p.name + '"><rect x="' + (x - 146) + '" y="208" width="292" height="360" rx="30" fill="' + WHITE + '" stroke="' + INK + '" stroke-width="4.5"/>' + face(p.who, x, 322, p.color, 1) + words(x, 458, 29, p.name) + '<text x="' + x + '" y="490" font-family="Nunito, sans-serif" font-weight="600" font-size="23" text-anchor="middle" fill="' + INK + '">' + p.where + '</text>' +
          '<g class="ck-free">' + box(x - 84, 505, 168, 48, 24, MINT) + words(x, 538, 27, 'Call') + '</g><g class="ck-busy">' + box(x - 84, 505, 168, 48, 24, '#E3E7EE') + words(x, 538, 27, 'Busy', '#6B6480') + '</g></g>'; }) +
        '<g class="ck-card" data-tap="call-control" tabindex="0" role="button" aria-label="Call flight control"><rect x="122" y="598" width="726" height="160" rx="30" fill="' + WHITE + '" stroke="' + INK + '" stroke-width="4.5"/>' + face(WHO.tower || 'control', 206, 678, '#D8F0E2', .66) + '<text x="290" y="668" font-family="Fredoka, sans-serif" font-weight="600" font-size="29" fill="' + INK + '">Flight control</text><text x="290" y="704" font-family="Nunito, sans-serif" font-weight="600" font-size="23" fill="' + INK + '">' + called(WHO.tower || 'control') + ' sees every plane.</text>' + box(650, 653, 168, 50, 25, MINT) + words(734, 687, 27, 'Call') + '</g>' + label(986, 678, 'Close', 'hangup') + '</g>' +
      // outside, high above the clouds
      '<g class="ck-sky">' + outsideView(kind) + look({ id: 'bumps' }) + '<g class="ck-route">' + line('M330 540C180 500 60 400 130 330S330 262 420 262', 8, WHITE, ' stroke-dasharray="1 19"') + '</g>' + many(PILOTS, look) + '<g class="ck-mine"><g class="ck-easy">' + at(330, 640, 0, planeAway('mine', WHITE, CORAL), .82) + '</g>' + sign(330, 774, 'My plane', '10,000 m', 'ck-my-high') + '</g>' +
        many(PILOTS, function (p) { return '<g class="ck-look ck-look-' + p.id + '">' + '<g class="ck-says">' + bubble(600, 104, 352, p.says, true) + '</g>' + face(p.who, 1076, 158, p.color, 1, p.id === 'amira' ? 'worried' : 'smile') + '</g>'; }) + '<g class="ck-talk"></g><g class="ck-incall">' + label(1076, 292, 'Hang up', 'back') + '</g><g class="ck-nocall">' + label(118, 48, 'Back', 'back') + '</g></g>' +
      // the room on the ground where Omar works. His radar shows us from above
      controlRoom() + '</g>';
  }
  function name(x, y, t) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="28" text-anchor="middle" fill="' + INK + '" stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round">' + t + '</text>'; }
  function tag(x, y, t, id) { var w = t.length * 15 + 40; return '<g class="ck-tag" data-tap="' + id + '" tabindex="0" role="button" aria-label="' + t + '">' + box(x - w / 2, y - 24, w, 48, 24, YELLOW) + words(x, y + 10, 28, t) + '</g>'; }
  var WHO = {}; // the people of a new story: copilot, tower, tower2, and plain = nothing special on the radar
  function called(id) { return (root.KidventureKids.adults.filter(function (k) { return k.id === id; })[0] || {}).name; }
  function leo(mood, arms) { return root.KidventureKids.draw(WHO.copilot || 'copilot', { mood: mood || 'smile', arms: arms || 'hold', markAt: [62, -152] }).replace(/<ellipse cx="0" cy="198"[^>]*>/, '').replace('<g class="kid-head">', harness() + '<g class="kid-head">').replace('<g class="kid-arm-left">', headset() + '<g class="kid-arm-left">'); }
  function svg(o) {
    o = Object.assign({ sky: 'day' }, o); WHO = o.who || {}; FOGGY = o.sky === 'fog' && !o.who;
    var K = root.KidventureKids, k = SKIES[o.sky];
    return '<svg class="kidventure-scene ck ck-' + o.sky + '" viewBox="0 0 1200 900" role="group" aria-label="The cockpit" xmlns="http://www.w3.org/2000/svg">' +
      '<g class="ck-in"><linearGradient id="ck-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6F8FA"/><stop offset="1" stop-color="#D6DCE4"/></linearGradient><linearGradient id="ck-pan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C3CDDA"/><stop offset="1" stop-color="#A3B0C2"/></linearGradient><linearGradient id="ck-low" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B4BECB"/><stop offset=".35" stop-color="#D3DAE3"/></linearGradient><rect width="1200" height="900" fill="url(#ck-wall)"/>' +
      line('M-10 100Q96 100 160 40L196 -10M1210 100Q1104 100 1040 40L1004 -10', 4, '#B4BECB') + flat('M0 700H1200V900H0Z', 'url(#ck-low)') + shape('M-10 852Q600 838 1210 852V910H-10Z', '#8D9BB2', 4) + windows(o.sky) + above() + panel(o.sky) + phone() + line('M-20 704H1220') +
      box(56, 760, 104, 160, 0, '#98A5B8') + shape('M18 744C2 640 10 566 34 540Q48 526 68 526H148Q168 526 182 540C206 566 212 640 196 744Z', '#7DA0DC') + shape('M36 732C24 650 28 590 46 566Q56 554 72 554H144Q160 554 170 566C188 590 192 650 180 732Z', '#B9D0F4', 4) + box(-12, 716, 240, 50, 24, '#B9D0F4') + line('M20 734H120', 5, WHITE) + '<g data-thing="person-teacher">' + at(108, 742, 0, '<g class="pl-eva">' + owl() + '</g>') + '</g>' +
      middle() + seat(1072, 626, 1.04) + '<g data-thing="person-copilot">' + at(1072, 626, 0, '<g class="pl-leo">' + leo(o.mood, o.arms) + '</g>', 1.06) + '</g>' + yoke() +
      name(108, 884, 'Captain Eva') + name(1072, 884, called(WHO.copilot || 'copilot')) + (o.tags === false ? '' : tag(232, 484, 'Radio', 'radio') + tag(399, 730, 'Steer', 'yoke') + tag(700, 734, 'Speed', 'speed') + tag(868, 734, 'Wheels', 'gear')) + '</g>' + call(o.sky) + '</svg>';
  }
  function play(box, o, tell) {
    var H = o.hook || null; // in a story, the talk is next to the picture and not in it
    var push = 0, lean = 0, up = 0, speed = 1, wantLean = 0, wantUp = 0, landing = false, ground = 900, way = 1, drag = null, high = 10000, head = 0, wantSpeed = 1, km = 800, wantKm = 800, pull = null, skip = false, clouds = FLY.map(function (c) { return { x: c.x, y: c.y, z: c.z }; }), frame, last = 0, move = { slow: 0, mid: 0, fast: 0 }, calm = root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.innerHTML = svg(o);
    var pic = box.querySelector('svg'), one = function (q) { return pic.querySelector(q); }, tilt = one('.ck-tilt'), tilt2 = one('.ck-tilt2'), yoke = one('.ck-yoke'), lucky = one('.ck-lucky'), flyers = Array.from(one('.ck-fly').children);
    function point(e) { var p = pic.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(pic.getScreenCTM().inverse()); }
    function turn(e, a, x, y, dy) { if (e) e.setAttribute('transform', 'translate(0 ' + (dy || 0).toFixed(1) + ') rotate(' + a.toFixed(2) + ' ' + x + ' ' + y + ')'); }
    function step(t) {
      if (!pic.isConnected) return;
      var d = Math.min(50, t - last) / 16; last = t;
      lean += (wantLean + push - lean) * .08 * d; up += (wantUp - up) * .08 * d;
      head = (head + lean * .03 * d + 136) % 136; one('.ck-num-high').textContent = (Math.round(high / 50) * 50).toLocaleString('en-US') + ' m'; one('.ck-needle-high').style.setProperty('--a', (landing ? -110 : (high - 10000) / 2000 * 100) + 'deg');
      turn(tilt, -lean, 600, 330, up * 46 * way); turn(tilt2, -lean, 320, 596, up * 30 * way); turn(yoke, lean * 1.7, 399, 822, up * (way < 0 ? 24 : -12)); turn(lucky, lean * 1.5 + (calm ? 0 : Math.sin(t / 700) * 2.5), 600, 0);
      speed += (wantSpeed - speed) * .06 * d; km += (wantKm - km) * .08 * d; one('.ck-num-speed').textContent = Math.round(km / 10) * 10 + ' km/h';
      clouds.forEach(function (c, i) {
        c.z -= .0062 * d * (calm ? .15 : speed) * Math.max(.35, c.z / 2); c.x -= lean * .35 * d * c.z / 2; if (c.x < -760) c.x += 1500; if (c.x > 760) c.x -= 1500;
        if (c.z < .36) { c.z = 4; c.x = (Math.random() < .5 ? -1 : 1) * (170 + Math.random() * 420); c.y = Math.random() < .3 ? -50 - Math.random() * 60 : 60 + Math.random() * 100; flyers[i].parentNode.insertBefore(flyers[i], flyers[i].parentNode.firstChild); }
        flyers[i].setAttribute('transform', place(c)); flyers[i].setAttribute('opacity', see(c));
      });
      high = landing ? ground : Math.max(9000, Math.min(12000, high + up * 5 * d)); 
      if (pic.classList.contains('is-calling')) fly(t, d);
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
    var STEPS = { slow: [.3, 36, -84, 600, 'Slow now. The clouds take their time.'], normal: [1, 0, 0, 800, 'Our normal speed.'], fast: [3.2, -36, 84, 950, 'Fast! The clouds rush past us.'] }, gear = 'normal';
    function setSpeed(n, quiet) { if (n === gear && !quiet) return; gear = n; var t = STEPS[n]; wantSpeed = t[0]; one('.ck-needle-speed').style.setProperty('--a', t[2] + 'deg'); one('.ck-lever').style.transform = 'translateY(' + t[1] + 'px)'; wantKm = t[3]; pic.classList.toggle('has-fast', n === 'fast'); if (!quiet) tell(t[4]); }
    pic.addEventListener('pointerdown', function (e) { if (e.target.closest('.ck-lever')) { e.preventDefault(); pull = { y: point(e).y, at: STEPS[gear][1] }; pic.setPointerCapture(e.pointerId); } });
    pic.addEventListener('pointermove', function (e) { if (!pull) return; var m = point(e).y - pull.y; if (Math.abs(m) > 8) pull.moved = true; if (pull.moved) { var y = pull.at + m; setSpeed(y < -18 ? 'fast' : y > 18 ? 'slow' : 'normal'); } });
    pic.addEventListener('pointerup', function () { if (!pull) return; if (!pull.moved) nextSpeed(); pull = null; skip = true; setTimeout(function () { skip = false; }, 0); });
    pic.addEventListener('pointercancel', function () { pull = null; });
    function nextSpeed(e) { var word = e && e.target.closest('[data-speed]'); if (word) return setSpeed(word.dataset.speed); if (H) { var y = e && e.target.closest('.ck-lever,[data-speed]') && e.clientY ? point(e).y : 0; if (y) return setSpeed(y < 806 ? 'fast' : y > 846 ? 'slow' : gear === 'slow' ? 'normal' : 'slow'); return setSpeed(gear === 'slow' ? 'normal' : 'slow'); } setSpeed(gear === 'normal' ? 'fast' : gear === 'fast' ? 'slow' : 'normal'); }
    pic.addEventListener('pointerdown', function (e) { if (e.target.closest('[data-yoke],[data-tap=yoke]')) { e.preventDefault(); drag = point(e); drag.left = e.target.closest('[data-tap=yoke]') ? (pic.leftNext = !pic.leftNext) : drag.x < 399; pic.setPointerCapture(e.pointerId); } });
    pic.addEventListener('pointermove', function (e) { if (!drag) return; var p = point(e); wantLean = Math.max(-13, Math.min(13, (p.x - drag.x) / 9)); wantUp = Math.max(-1, Math.min(1, (p.y - drag.y) / 80)); drag.moved = true; tell(Math.abs(wantLean) > 4 ? (wantLean > 0 ? 'We turn right. Look, the round dial leans too!' : 'We turn left. Look, the round dial leans too!') : wantUp > .4 ? 'Pull it towards you and we go up.' : wantUp < -.4 ? 'Push it away and we go down.' : 'Hold it steady.'); });
    function drop() { if (!drag) return; if (!drag.moved && way < 0) { wantUp = 1; setTimeout(function () { if (!drag) wantUp = 0; }, 900); } else if (!drag.moved) { wantLean = H ? (drag.left ? -10 : 10) : lean > 2 ? -10 : 10; setTimeout(function () { if (!drag) wantLean = 0; }, 1300); tell('Hold the wheel and move it. Then the whole plane leans.'); } else { wantLean = wantUp = 0; } drag = null; }
    pic.addEventListener('pointerup', drop); pic.addEventListener('pointercancel', drop);
    var SAYS = { lights: ['Our lights shine far ahead now.', 'Lights off.'], wipers: ['Wipers on. The glass stays clear.', 'Wipers off.'], belts: ['Ding! Belts on. Click!', 'Belts off. People can walk around now.'], gear: ['Wheels down! Three green lights mean all the wheels are out.', 'Wheels up. We need them again when we land.'] };
    function flip(n, quiet) { var on = pic.classList.toggle('has-' + n), b = one('.ck-switch[data-tap=' + n + ']'); if (b) { b.setAttribute('aria-checked', on); if (!quiet) b.classList.add('is-used'); } if (n === 'belts' && !quiet) { pic.classList.remove('blink-on', 'blink-off'); void pic.getBoundingClientRect(); pic.classList.add(on ? 'blink-on' : 'blink-off'); } if (!quiet) tell(SAYS[n][on ? 0 : 1], n === 'belts' ? 'Leo' : ''); }
    if (o.sky === 'storm') { flip('wipers', true); flip('belts', true); } if (o.sky === 'night' || o.sky === 'fog') flip('lights', true);
    var heard = {}, busy = '', under = UNDER.map(function (c) { return { x: c.x, y: c.y, z: c.z }; }), puffs2 = Array.from(one('.ck-under').children), rough = one('.ck-rough'), ringing = 0, easy = Array.from(pic.querySelectorAll('.ck-easy')), CLASSES = ['at-list', 'at-sky', 'at-room', 'at-ring', 'has-more', 'has-tip', 'is-high', 'is-around'].concat(PILOTS.concat([OMAR]).map(function (p) { return 'calls-' + p.id; }));
    var talk = null;
    function says(id, lines) { if (H) return H.says(pilot(id).who, lines.join(' ')); one('.ck-look-' + id + ' .ck-says').innerHTML = bubble(600, 104, 352, lines, true); }
    function choices(list) { if (H) return H.choices(list.map(function (q) { return q[0]; }), speak); one('.ck-talk').innerHTML = many(list, function (q, i) { return label(830, (list.length > 1 ? 752 : 786) + i * 68, q[0], 'say-' + i); }); }
    function next() {
      var T = TALK[talk.id], left = T.ask.filter(function (q) { return talk.asked.indexOf(q) < 0; });
      talk.now = H && !left.length ? [['Thank you. Bye!']] : H ? left : talk.step === 'ask' ? left.concat([['Thank you, that helps.']]).slice(left.length === 2 ? 0 : 0, left.length === 2 ? 2 : 3) : talk.step === 'back' ? T.mine : [['Bye!']];
      choices(talk.now);
    }
    function speak(i) {
      var q = talk.now[i], id = talk.id, T = TALK[id], w = q[0].length * 14.6 + 48; if (!q || talk.wait) return;
      if (talk.step === 'bye' || (H && !q[1])) { if (H) H.called(talk.id, talk.asked.length); list(); return tell('Good to know! Call someone else, or ask flight control.'); }
      talk.wait = true; if (H) H.mine(q[0]); else one('.ck-talk').innerHTML = shape('M474 754H' + (450 + w) + 'Q' + (474 + w) + ' 754 ' + (474 + w) + ' 778V796Q' + (474 + w) + ' 820 ' + (450 + w) + ' 820H474Q450 820 450 796L424 788L450 776Q450 754 474 754Z', WHITE) + words(462 + w / 2, 797, 28, q[0]);
      ringing = setTimeout(function () {
        if (q[1]) says(id, q[1]);
        if (talk.step === 'ask') { if (q[1]) { talk.asked.push(q); if (H) H.parts[id] = talk.asked.length; } else { talk.step = 'back'; says(id, T.back); tell(pilot(id).name + ' asks you something too. What do you say?'); } }
        else talk.step = 'bye';
        ringing = setTimeout(function () { talk.wait = false; next(); }, 1100);
      }, 1200);
    }
    var desk = null;
    var DESK = (H && H.room) || ROOM;
    function omar(t, spot) { if (H) H.says(WHO.tower || 'control', t.join(' ')); else one('.ck-omar').innerHTML = omarSays(t); pic.classList.toggle('has-tip', !!spot); if (spot) ['cx', 'cy', 'r'].forEach(function (k, i) { one('.ck-tipring').setAttribute(k, spot[i]); }); }
    function deskRow() {
      var left = DESK.ask.filter(function (q) { return desk.asked.indexOf(q) < 0; }).slice(0, H && desk.asked.length >= (H.asks || 1) ? 1 : 2);
      desk.now = desk.step === 'ask' ? left.concat(H && desk.asked.length < (H.asks || 1) ? [] : [[H ? 'Thank you, ' + called(WHO.tower || 'control') + '. That’s all.' : 'I’m ready to choose.']]) : desk.step === 'choose' ? ROOM.ways : desk.way[2] === 'is-high' ? [[desk.way[3], 1], [desk.way[4], 0]] : [[desk.way[4], 0], [desk.way[3], 1]];
      if (H) { desk.wait = false; return H.choices(desk.now.map(function (q) { return q[0]; }), askOmar); }
      one('.ck-ctalk').innerHTML = row(desk.now.map(function (q) { return q[0]; }), 846); desk.wait = false;
    }
    function askOmar(i) {
      if (!desk || desk.wait || !desk.now[i]) return; var q = desk.now[i], step = desk.step, w = q[0].length * 14.6 + 48;
      if (H && step === 'ask' && !q[1]) { H.called('control', desk.asked.length); return list(); }
      desk.wait = true; if (H) H.mine(q[0]); else one('.ck-ctalk').innerHTML = shape('M' + (624 - w / 2) + ' 812H' + (576 + w / 2) + 'Q' + (600 + w / 2) + ' 812 ' + (600 + w / 2) + ' 836V854Q' + (600 + w / 2) + ' 878 ' + (576 + w / 2) + ' 878H616L600 896L584 878H' + (624 - w / 2) + 'Q' + (600 - w / 2) + ' 878 ' + (600 - w / 2) + ' 854V836Q' + (600 - w / 2) + ' 812 ' + (624 - w / 2) + ' 812Z', WHITE) + words(600, 855, 28, q[0]);
      ringing = setTimeout(function () {
        if (step === 'back' && q[1]) return decide(desk.way[2]);
        if (step === 'back') { omar(desk.way[5]); tell('Listen to Omar again. Then say the same as he does.'); }
        else if (step === 'choose') { desk.way = q; desk.step = 'back'; omar(q[1]); tell('Pilots say it back. Then flight control knows they heard it right.'); }
        else if (q[1]) { desk.asked.push(q); if (H) { H.asked = desk.asked.length; H.parts.control = H.asked; } omar(q[1], q[2]); }
        else { desk.step = 'choose'; omar(ROOM.choose); tell('You’re the captain, so you choose.'); }
        ringing = setTimeout(deskRow, 900);
      }, 1100);
    }
    function go(names) { clearTimeout(ringing); talk = null; desk = null; one('.ck-ctalk').innerHTML = ''; one('.ck-talk').innerHTML = ''; CLASSES.forEach(function (c) { pic.classList.remove(c); }); names.forEach(function (c) { pic.classList.add(c); }); one('.ck-my-high').textContent = names.indexOf('is-high') < 0 ? '10,000 m' : '11,000 m'; }
    function pilot(id) { return PILOTS.filter(function (p) { return p.id === id; })[0]; }
    function radio(on) {
      if (!on) { pic.classList.remove('is-calling'); return tell('Back in the cockpit.'); }
      heard = {}; busy = Math.random() < .5 ? 'ben' : 'mei'; // Amira is never busy: her bumpy air is what this is about
      pic.querySelectorAll('.ck-card[data-pilot]').forEach(function (c) { c.classList.toggle('is-busy', c.dataset.pilot === busy || !!(H && H.only)); });
      go(['at-list']); pic.classList.add('is-calling'); tell('Other pilots can tell us what the air is like where they are.');
    }
    // Hanging up is fine after two questions. Before that, the call doesn't count yet
    function hang() { var id = talk ? talk.id : desk ? 'control' : '', n = (talk || desk || { asked: [] }).asked.length; list(); if (H && id) { if (n >= 2) H.called(id, n); else H.early(id); } }
    function list() { go(['at-list']); tell(Object.keys(heard).length ? 'You can call someone else, or ask flight control.' : 'Who do you want to call?'); }
    function ring(who) {
      if (who === busy || (H && H.only && who !== H.only)) return tell(pilot(who).name + ' is talking to someone else. Try another pilot.');
      go(['at-ring', 'calls-' + who]); tell('Ring, ring…');
      ringing = setTimeout(function () {
        if (who === 'control') { go(['at-room']); omar(DESK.hello); desk = { step: 'ask', asked: [] }; deskRow(); return tell('Omar sees every plane. Ask him what you want to know.'); }
        heard[who] = true; go(['at-sky', 'calls-' + who]); tell(pilot(who).look); says(who, pilot(who).says); talk = { id: who, step: 'ask', asked: [] }; next();
      }, 1500);
    }
    function decide(how) { go(['at-sky']); void pic.getBoundingClientRect(); setTimeout(function () { if (!pic.classList.contains('at-sky')) return; go(['at-sky', how]); ringing = setTimeout(function () { tell(how === 'is-high' ? 'We’re above the bumpy air now. Up here it’s calm.' : 'We flew around it. The bumpy air is behind us now.'); }, how === 'is-high' ? 4300 : 6600); }, 350); tell(how === 'is-high' ? 'We climb to 11,000 meters, over the bumpy air.' : 'We turn left and fly around the bumpy air.'); }
    // Bumpy air: small, uneven moves. Never the same twice, and never a jump
    function drift(t, a, b, c) { return Math.sin(t / a) * .5 + Math.sin(t / b + 1.3) * .32 + Math.sin(t / c + 2.1) * .18; }
    function fly(t, d) {
      if (!pic.classList.contains('at-sky') || calm) return;
      easy.forEach(function (g, i) { g.setAttribute('transform', 'translate(0 ' + (drift(t + i * 900, 1900, 1270, 760) * 5).toFixed(2) + ')'); });
      rough.setAttribute('transform', 'translate(' + (drift(t, 610, 340, 210) * 8).toFixed(2) + ' ' + (drift(t + 500, 330, 190, 110) * 19).toFixed(2) + ') rotate(' + (drift(t + 200, 560, 310, 170) * 5).toFixed(2) + ' 800 420)');
      under.forEach(function (c, i) { c.z -= .0075 * d * Math.max(.3, c.z / 2.4); if (c.z < .3) { c.z = 6.8; c.x = (Math.random() - .5) * 1900; puffs2[i].parentNode.insertBefore(puffs2[i], puffs2[i].parentNode.firstChild); } puffs2[i].setAttribute('transform', placeUnder(c)); puffs2[i].setAttribute('opacity', seeUnder(c)); });
    }
    function tap(e) { var f = e.target.closest('[data-tap]'); if (f && /^call-/.test(f.dataset.tap)) return ring(f.dataset.tap.slice(5)); if (f && f.dataset.tap === 'radio') return radio(true); if (f && f.dataset.tap === 'hangup') return radio(false); if (f && f.dataset.tap === 'back') return hang(); if (f && f.dataset.tap === 'more') { var w = pilot(f.dataset.pilot); return tell(pic.classList.toggle('has-more') ? w.inside : w.look); } if (f && /^say-/.test(f.dataset.tap)) return speak(+f.dataset.tap.slice(4)); if (f && /^omar-/.test(f.dataset.tap)) return askOmar(+f.dataset.tap.slice(5)); if (f && SAYS[f.dataset.tap]) return flip(f.dataset.tap); if (!skip && e.target.closest('[data-tap=speed]')) nextSpeed(e); }
    pic.addEventListener('click', tap);
    pic.addEventListener('keydown', function (e) { var y = e.target.closest('[data-yoke],[data-tap=yoke]'), k = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (y && k) { e.preventDefault(); wantLean = k[0]; wantUp = k[1]; } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e); } });
    var letGo = 0; pic.addEventListener('keydown', function () { clearTimeout(letGo); }, true); pic.addEventListener('keyup', function () { clearTimeout(letGo); letGo = setTimeout(function () { wantLean = wantUp = 0; }, 700); });
    return { clouds: clouds, low: function () { landing = true; high = 900; }, lean: function (n) { wantLean = n; }, turning: function () { return wantLean; }, down: function () { return wantUp; }, landing: function (n) { way = -1; ground = n; wantKm = 250 + n / 3; }, stopped: function () { drag = null; wantLean = wantUp = 0; ground = 0; wantKm = 0; }, push: function (n) { push = n; }, leaning: function () { return lean; }, gear: function () { return gear; },
      has: function (n) { return n === 'slow' ? gear === 'slow' : pic.classList.contains('has-' + n); },
      set: function (n, on) { if (n === 'slow') return setSpeed(on ? 'slow' : 'normal', true); if (pic.classList.contains('has-' + n) !== on) flip(n, true); },
      blink: function (on) { if (pic.classList.contains('has-belts') !== on) flip('belts'); },
      way: function (how) { if (how === 'is-high') high = 11000; pic.classList.add('is-calling'); decide(how); }, inside: function () { go([]); pic.classList.remove('is-calling'); }, stop: function () { clearTimeout(ringing); cancelAnimationFrame(frame); } };
  }
  root.PilotArt = { owlArt: owlArt, leo: leo, sun: sun, shape: shape, line: line, flat: flat, dot: dot, box: box, at: at, words: words, many: many, range: range, owl: owl, name: name, tag: tag, bolts: bolts };
  root.PilotCockpit = { play: play, svg: svg, skies: Object.keys(SKIES) };
})(typeof window !== 'undefined' ? window : this);

// Career Quest: the hangar of the PILOT job, where the plane is checked before it flies.
(function (root) {
  var A = root.PilotArt, shape = A.shape, line = A.line, flat = A.flat, dot = A.dot, box = A.box, at = A.at, words = A.words, many = A.many, range = A.range;
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', YELLOW = '#FFE07A', CORAL = '#F59A90', RED = '#EE7F7F', SKY = '#BFE3FB', MINT = '#A5E3C1', GREEN = '#86CFA0', DARK = '#23384F', STEEL = '#A9B6C9', STEEL2 = '#8494AE', ORANGE = '#F9B27C';
  function mirror(art) { return '<g transform="translate(1200 0) scale(-1 1)">' + art + '</g>'; }
  function grad(id, a, b, x) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x ? 1 : 0) + '" y2="' + (x ? 0 : 1) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }

  // ---- THE HALL: a round roof, and wide open doors to the airfield
  function hall() {
    var DOOR = 'M150 590V236Q150 166 220 166H980Q1050 166 1050 236V590Z';
    return grad('hg-wall', '#F7F4EE', '#E6EAF0') + grad('hg-sky', '#8FCBF5', '#E4F4FD') + grad('hg-floor', '#C9D2DE', '#E9EDF2') +
      '<rect width="1200" height="900" fill="url(#hg-wall)"/>' + line('M40 170V590M96 170V590M1160 170V590M1104 170V590', 3.4, '#D3DAE4') +
      '<clipPath id="hg-door"><path d="' + DOOR + '"/></clipPath><g clip-path="url(#hg-door)"><rect x="150" y="160" width="900" height="440" fill="url(#hg-sky)"/>' +
        many([[250, 236, .9], [420, 208, .55], [985, 214, .62]], function (c) { return '<g class="sky-drift">' + at(c[0], c[1], 0, flat('M-92 28A28 28 0 0 1 -84 -22A34 34 0 0 1 -38 -42A46 46 0 0 1 42 -48A36 36 0 0 1 86 -14A24 24 0 0 1 84 30Q64 42 40 32Q8 44 -28 33Q-62 42 -92 28Z', WHITE, .9) + line('M-52 14q18 12 40 4M4 18q24 10 50 -2', 6, '#D7E9F8'), c[2]) + '</g>'; }) +
        shape('M130 520Q260 478 400 508T700 500T1070 512V600H130Z', '#BFE3B4', .1) + shape('M130 536H1070V600H130Z', '#A8DBA9', .1) + flat('M560 536H640L760 600H440Z', '#AEB7C6') + many(range(3), function (i) { return flat('M' + (597 - i) + ' ' + (542 + i * 18) + 'h' + (6 + i * 2) + 'l1 ' + (8 + i * 2) + 'h-' + (8 + i * 2) + 'Z', WHITE); }) +
        // the tower, and the wind bag that shows where the wind comes from
        '<g transform="translate(-128 -96)">' + shape('M986 640V436H1012V640Z', PAPER, 4) + shape('M970 436L976 402H1022L1028 436Z', SKY, 4) + line('M990 402L988 436M1008 402L1010 436', 3) + shape('M968 402H1030L1020 388H978Z', CORAL, 4) + line('M999 388V368', 4) + '</g><g transform="translate(14 -112)">' +
        line('M196 650V420', 6) + '<g class="hg-wind">' + shape('M198 422L256 432V450L198 452Z', WHITE, 4) + flat('M212 425L226 427V451L212 452ZM239 430L252 432V450L239 451Z', CORAL) + shape('M198 422L256 432V450L198 452Z', 'none', 4) + '</g></g></g>' +
      line(DOOR.replace('Z', ''), 22) + line(DOOR.replace('Z', ''), 12, '#7DA0DC') +
      // the roof
      shape('M-10 176Q600 60 1210 176V-10H-10Z', '#D9E2EE') + line('M-10 150Q600 34 1210 150', 4, WHITE) + line('M-10 60Q600 -40 1210 60', 5, STEEL) + many(range(12), function (i) { var x = 20 + i * 106, a = (x - 600) / 610; return line('M' + x + ' ' + (118 + a * a * 58) + 'L' + (x + 53) + ' ' + (6 + a * a * 40), 5, STEEL) + line('M' + (x + 53) + ' ' + (6 + a * a * 40) + 'L' + (x + 106) + ' ' + (118 + Math.pow((x - 494) / 610, 2) * 58), 5, STEEL); }) +
      many([250, 950], function (x) { return line('M' + x + ' 82V132', 5) + shape('M' + (x - 44) + ' 164Q' + (x - 40) + ' 132 ' + x + ' 130Q' + (x + 40) + ' 132 ' + (x + 44) + ' 164Z', '#7DA0DC') + '<ellipse cx="' + x + '" cy="164" rx="44" ry="9" fill="#FFF3C4" stroke="' + INK + '" stroke-width="4"/>'; }) +
      // the shiny floor with its yellow line
      flat('M0 588H1200V900H0Z', 'url(#hg-floor)') + line('M0 588H150M1050 588H1200') + line('M0 588H1200', 3, STEEL) + flat('M586 588H614L640 900H560Z', YELLOW, .75) + flat('M330 600H470L380 740H200ZM760 600H860L980 740H850Z', WHITE, .35) + line('M0 672H1200M0 776H1200M420 588L250 900M780 588L950 900', 3, '#B9C4D3', ' opacity=".6"');
  }

  // ---- THE PLANE, looking straight at us
  function engine(x, y, id) {
    var out = shape('M' + (x - 26) + ' ' + (y - 62) + 'L' + (x - 16) + ' ' + (y - 108) + 'H' + (x + 22) + 'L' + (x + 30) + ' ' + (y - 62) + 'Z', '#DFE6EF') + '<g data-coat="engine">' + dot(x, y, 92, '#F3F6FA') + '</g>' + dot(x, y, 76, STEEL) + dot(x, y, 68, DARK);
    out += '<g class="hg-fan hg-fan-' + id + '" data-tap="fan" style="transform-origin:' + x + 'px ' + y + 'px">' + dot(x, y, 66, DARK, 0) + many(range(16), function (i) { return '<path transform="rotate(' + i * 22.5 + ' ' + x + ' ' + y + ')" d="M' + (x - 5) + ' ' + (y - 14) + 'Q' + (x - 17) + ' ' + (y - 42) + ' ' + (x - 9) + ' ' + (y - 63) + 'Q' + (x + 2) + ' ' + (y - 67) + ' ' + (x + 10) + ' ' + (y - 62) + 'Q' + (x + 1) + ' ' + (y - 40) + ' ' + (x + 5) + ' ' + (y - 14) + 'Z" fill="' + (i % 2 ? '#B7C5DA' : '#D3DDEA') + '" stroke="' + INK + '" stroke-width="2.4"/>'; }) +
      dot(x, y, 21, '#5F7FC4') + line('M' + x + ' ' + y + 'q9 -2 7 -9t-15 -5t-7 16t17 11', 4, WHITE) + '</g>';
    return out + line('M' + (x - 78) + ' ' + (y - 34) + 'A85 85 0 0 1 ' + (x - 30) + ' ' + (y - 80), 6, WHITE);
  }
  function wheel(x, y, w, h) { return box(x - w / 2, y, w, h, w * .42, '#5D6884') + line('M' + (x - w * .2) + ' ' + (y + 10) + 'V' + (y + h - 10) + 'M' + (x + w * .2) + ' ' + (y + 10) + 'V' + (y + h - 10), 3.4, '#8E99B3'); }
  function plane() {
    var FL = '#F9C766', wing = '<g data-coat="body">' + shape('M500 452L60 366Q36 358 54 348L492 388Z', '#F6F8FB') + '</g>' + flat('M494 446L62 362L70 356L492 424Z', '#CBD6E4') + '<g data-coat="tail">' + shape('M70 366Q40 362 34 340L18 268H42L74 350Z', CORAL) + '</g>' + shape('M392 396L300 384V392L392 412Z', '#DFE6EF', 3);
    return '<ellipse cx="600" cy="690" rx="470" ry="30" fill="#5B6B8C" opacity=".2"/>' +
      // the tail behind
      '<g class="hg-move hg-move-tail">' + shape('M588 92H612L616 216H584Z', FL, 4) + '</g>' + '<g data-coat="tail">' + shape('M578 230L590 74Q600 52 610 74L622 230Z', CORAL) + '</g><g data-coat="d2">' + flat('M592 92Q600 70 608 92L611 120H589Z', YELLOW) + '</g>' + shape('M560 246L392 216Q384 210 394 206L570 222Z', '#E7ECF3') + mirror(shape('M560 246L392 216Q384 210 394 206L570 222Z', '#E7ECF3')) +
      // big wheels
      many([448, 752], function (x) { return shape('M' + (x - 10) + ' 440H' + (x + 10) + 'V610H' + (x - 10) + 'Z', '#DFE6EF') + wheel(x - 27, 574, 38, 94) + wheel(x + 27, 574, 38, 94); }) +
      many([0, 1], function (r) { var f = '<clipPath id="hg-under' + r + '"><path d="M40 362L520 456V720H40Z"/></clipPath><g clip-path="url(#hg-under' + r + ')"><g class="hg-move hg-move-' + (r ? 'right' : 'left') + '" transform="translate(0 -52)">' + shape('M84 366L196 388V439L84 417Z', FL, 4) + shape('M352 420L434 436V487L352 471Z', FL, 4) + line('M96 404L186 422M362 458L428 471', 4, '#FFE9B8') + '</g></g>'; return r ? mirror(f) : f; }) +
      wing + mirror(wing) + engine(272, 470, 1) + engine(928, 470, 2) +
      // the body
      grad('hg-body', '#FFFFFF', '#D5DEEA') + '<g data-coat="body">' + shape('M600 176C704 176 768 254 768 360C768 474 700 548 600 548C500 548 432 474 432 360C432 254 496 176 600 176Z', 'url(#hg-body)') + '</g>' +
      '<g data-coat="d1">' + flat('M435 390Q600 452 765 390Q762 416 754 436Q600 494 446 436Q438 416 435 390Z', CORAL) + '</g>' + line('M435 390Q600 452 765 390M446 436Q600 494 754 436', 4) + line('M462 300Q480 226 540 204', 8, WHITE) +
      // the same windows that you look through in the cockpit
      many(['M474 322Q480 274 506 254L540 248L532 322Z', 'M548 247Q572 242 594 242V326H540Z', 'M606 242Q628 242 652 247L660 326H606Z', 'M660 248L694 254Q720 274 726 322L668 322Z'], function (g) { return shape(g, '#8CC8F5', 5); }) + flat('M560 254H578L562 318H550ZM622 252H634L618 318H610ZM496 272L512 262L500 314H488Z', WHITE, .45) +
      // nose, small lights, and the little pipe that feels how fast the air goes
      '<g data-coat="nose">' + dot(600, 440, 50, '#F6F8FB') + '</g>' + line('M568 424Q578 402 602 402', 5, WHITE) + many([506, 694], function (x) { return dot(x, 470, 12, '#FFF6D6') + '<circle class="hg-on" cx="' + x + '" cy="470" r="30" fill="#FFF0A6" opacity="0"/>'; }) + line('M470 372H440L432 384', 11) + line('M470 372H440L432 384', 4.5, STEEL) + line('M730 372H760L768 384', 11) + line('M730 372H760L768 384', 4.5, STEEL) +
      // nose wheel with its yellow blocks
      shape('M588 540H612V640H588Z', '#DFE6EF') + line('M600 560V620', 4, STEEL) + wheel(578, 618, 36, 88) + wheel(622, 618, 36, 88) + shape('M526 706L538 674H552L558 706ZM674 706L662 674H648L642 706Z', YELLOW) +
      // lights on the wings: red on the plane's left side, green on its right side
      dot(30, 262, 11, MINT) + dot(1170, 262, 11, RED) + '<g class="hg-on" opacity="0"><circle class="hg-green" cx="30" cy="262" r="28" fill="#7BE0A8" opacity=".55"/><circle cx="1170" cy="262" r="28" fill="#FF7D7D" opacity=".55"/></g>';
  }
  // ---- WHAT ISN'T RIGHT TODAY. It blinks when the flashlight is on it. The child taps it
  var FINDS = [], ALL = [
    { id: 'nest', x: 928, y: 508, say: 'You found it! A bird made a nest in this engine. It must come out before we fly.', art: at(654, 0, 0, shape('M232 500Q236 536 274 538Q312 536 316 500Q296 512 274 512Q252 512 232 500Z', '#C99A66', 4) + many([[256, 498, -8], [274, 494, 0], [292, 498, 8]], function (e) { return '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="9.500" ry="12" fill="#BFE3FB" stroke="' + INK + '" stroke-width="3.4" transform="rotate(' + e[2] + ' ' + e[0] + ' ' + e[1] + ')"/>'; }) + shape('M232 500Q252 514 274 514Q296 514 316 500Q318 518 304 530Q290 538 274 538Q258 538 244 530Q230 518 232 500Z', '#D9AE7C', 4) + line('M240 514L258 528M262 518L280 534M286 516L272 532M306 512L292 530M228 506L220 498M320 506L330 500', 3.4, '#9A7046')) },
    { id: 'drops', x: 862, y: 606, say: 'You found it! Something drips from this engine. We have to find out why.', art: at(-66, 0, 0, '<ellipse cx="928" cy="628" rx="44" ry="12" fill="#8D7BC8" stroke="' + INK + '" stroke-width="4"/><ellipse cx="914" cy="625" rx="14" ry="3.500" fill="#CFC4EE"/>' + shape('M928 572C920 584 919 594 928 595C937 594 936 584 928 572Z', '#8D7BC8', 3.6) + shape('M930 600C925 607 925 613 930 614C935 613 935 607 930 600Z', '#8D7BC8', 3.2)) },
    { id: 'dirt', x: 650, y: 286, say: 'You found it! There’s mud on this window. We have to see everything when we fly.', art: shape('M628 270C632 256 646 260 650 262C660 252 676 262 672 274C684 280 676 296 664 294C662 306 646 308 642 298C628 302 618 286 628 270Z', '#B98A66', 3.8) + dot(686, 304, 5, '#B98A66', 3) + dot(622, 306, 4, '#B98A66', 3) + line('M640 274Q646 268 652 272', 3.4, '#DDB896') },
    { id: 'cover', x: 436, y: 404, say: 'You found it! There’s still a red cover on the plane. It must come off before we fly.', art: shape('M414 368H450V398H414Z', RED, 4) + '<g class="hg-ribbon">' + shape('M423 398H441L450 462L434 450L420 464Z', RED, 4) + line('M432 408L434 438', 3.4, '#FBD3CD') + '</g>' },
    { id: 'dent', x: 990, y: 414, say: 'You found it! This engine makes the plane fly. But its edge has a crack.', art: shape('M966 384Q988 392 984 412Q1000 420 1004 438Q1014 420 1008 404Q996 384 978 376Z', '#7687A6', 3.6) + line('M984 412L970 418L976 430L962 436', 4) + line('M990 392L1000 410', 3.4, '#C3CEDF') },
    { id: 'door', x: 716, y: 354, say: 'You found it! This small door is open. It has to be closed before we fly.', art: box(692, 336, 42, 36, 5, DARK, 4) + line('M700 346h16M700 356h22', 3.4, CORAL) + line('M704 364h12', 3.4, YELLOW) + shape('M734 336L764 326V366L734 372Z', '#F3F6FA', 4) + dot(756, 348, 3, INK, 0) }
  ];
  // ---- THE THREE SETS OF TIRES
  var SETS = [{ id: 'left', x: 448, y: 568, w: 104, h: 106, gx: 448, gy: 738, name: 'left' }, { id: 'front', x: 600, y: 612, w: 100, h: 100, gx: 600, gy: 776, name: 'front' }, { id: 'right', x: 752, y: 568, w: 104, h: 106, gx: 826, gy: 722, name: 'right' }];
  function gauges() {
    return many(SETS, function (s) {
      return '<g class="hg-set" data-set="' + s.id + '" data-tap="set" tabindex="0" role="button" aria-label="Check the ' + s.name + ' tires"><rect class="hg-pick" x="' + (s.x - s.w / 2) + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="24" fill="#FFE07A" fill-opacity=".22" stroke="#FFE07A" stroke-width="7" stroke-dasharray="14 12"/>' +
        '<g class="hg-gauge">' + line('M' + s.x + ' ' + (s.y + s.h - 14) + 'Q' + (s.x + 10) + ' ' + (s.gy - 30) + ' ' + s.gx + ' ' + (s.gy - 30), 7) + dot(s.gx, s.gy, 50, WHITE) + at(s.gx, s.gy, 0, line('M-30 18A35 35 0 0 1 -26 -24', 8, CORAL) + line('M-18 -30A35 35 0 0 1 30 18', 8, GREEN) + '<g class="hg-needle">' + line('M0 4V-24', 5.5) + '</g>' + dot(0, 4, 6, INK, 0)) + '</g></g>';
    });
  }
  function lens() { return '<g class="hg-lens"><clipPath id="hg-lc"><circle cx="600" cy="318" r="176"/></clipPath>' + dot(600, 318, 188, YELLOW) + '<g clip-path="url(#hg-lc)"><rect x="420" y="130" width="360" height="380" fill="#CDE7F8"/><use class="hg-near" href="#hg-plane"/></g>' + dot(600, 318, 176, 'none', 4.5) + '</g>'; }
  function cart() {
    return '<ellipse cx="300" cy="860" rx="92" ry="12" fill="#5B6B8C" opacity=".2"/>' + dot(246, 846, 13, '#5D6884') + dot(354, 846, 13, '#5D6884') + box(222, 718, 156, 120, 14, CORAL) + many([0, 1, 2], function (i) { return box(236, 734 + i * 33, 128, 26, 7, '#F9BDB5', 3.6) + line('M284 ' + (747 + i * 33) + 'h32', 5); }) + box(212, 702, 176, 22, 9, STEEL) +
      // what lies on top: the torch, and the tool that measures the air in a tire
      '<g class="hg-torch-lies">' + at(262, 690, 0, box(-34, -11, 46, 20, 7, '#5F7FC4', 4) + shape('M12 -12L30 -19V17L12 10Z', YELLOW, 4) + dot(-14, -1, 4, WHITE, 2.6)) + '</g>' + at(344, 684, 0, line('M-20 14Q-34 4 -22 -8', 5) + dot(0, 0, 19, WHITE, 4) + line('M0 2L8 -8', 3.6, RED) + line('M-11 -4A12 12 0 0 1 11 -4', 3, GREEN));
  }
  // Where to look for each line of the list: the places on the plane, what the big picture shows, and how big
  var SPOTS = [{ id: 'lights', big: 3, at: [[2, 224, 60, 76], [1138, 224, 60, 76]], see: [[44, 278], [1156, 278]] }, { id: 'covers', big: 2, at: [[396, 352, 74, 122], [730, 352, 74, 122]] }, { id: 'flaps', big: 1.55, line: 'wing', at: [[62, 340, 152, 120], [986, 340, 152, 120]] }, { id: 'door', big: 3.1, at: [[678, 320, 72, 68]] }, { id: 'tail', big: 1.3, line: 'tail', at: [[534, 40, 132, 192]] }];
  // The list that the captain signs, and the box that Rosa leaves under the plane
  function checks() {
    return many([['left', 66, 344, 146, 112], ['right', 988, 344, 146, 112], ['tail', 534, 40, 132, 192]], function (p) { return '<g class="hg-part" data-tap="part" data-part="' + p[0] + '" tabindex="0" role="button" aria-label="Move the ' + (p[0] === 'tail' ? 'tail' : p[0] + ' wing') + '"><rect class="hg-partbox" x="' + p[1] + '" y="' + p[2] + '" width="' + p[3] + '" height="' + p[4] + '" rx="24" fill="#FFE07A" fill-opacity=".12" stroke="#F5C64F" stroke-width="7" stroke-dasharray="14 12"/><g class="hg-okay">' + at(p[1] + p[3] - 8, p[2] + 8, 0, dot(0, 0, 25, '#8ED3AC') + line('M-10 1L-3 9L11 -8', 7, WHITE)) + '</g><g class="hg-notokay">' + at(p[1] + p[3] - 8, p[2] + 8, 0, dot(0, 0, 25, RED) + line('M0 -12V3M0 12V12.500', 7, WHITE)) + '</g></g>'; }) +
      '<g class="hg-guide" pointer-events="none">' + '<g class="hg-gwing" id="hg-gwing">' + many([0, 1], function (r) { var l = line('M78 419L200 443', 6, '#F07C72', ' stroke-dasharray="12 9"'); return r ? mirror(l) : l; }) + '</g>' + '<g class="hg-gtail" id="hg-gtail">' + line('M552 104V212M648 104V212', 6, '#F07C72', ' stroke-dasharray="12 9"') + '</g>' + '</g>' +
      '<g class="hg-levers">' + box(414, 690, 136, 178, 24, '#8494AE') + line('M482 712V846', 22) + line('M482 712V846', 12, '#DCE4EE') + line('M508 712H526M508 770H526M508 828H526', 6) + '<g data-tap="lever" tabindex="0" role="button" aria-label="The lever for the flaps. Use the arrow keys"><rect x="414" y="690" width="136" height="178" fill="transparent"/><g class="hg-knob">' + box(440, 696, 84, 38, 17, YELLOW) + line('M456 710H508M456 720H508', 4, '#E2A93B') + '</g></g>' + '<g class="hg-small">' + box(664, 700, 172, 170, 14, '#B98552') + box(680, 722, 140, 134, 6, WHITE, 4) + box(720, 688, 60, 26, 8, STEEL, 4) + line('M694 748l8 8l14 -16M694 780l8 8l14 -16', 6, GREEN) + line('M728 750H806M728 782H806', 6, '#C6CEDC') + line('M694 838H806', 4) + '<path class="hg-name" d="M702 832C712 800 722 806 716 826C726 808 736 808 734 828C746 806 754 814 750 828C764 812 772 816 768 828Q782 822 798 816" fill="none" stroke="#5F7FC4" stroke-width="6" stroke-linecap="round"/></g></g>' +
      '<g class="hg-spots" pointer-events="none">' + many(SPOTS, function (s) {
        return '<g class="hg-spot" data-spot="' + s.id + '"><mask id="hg-m-' + s.id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="900"><rect width="1200" height="900" fill="#fff"/>' + many(s.at, function (q) { return '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="22" fill="#000"/>'; }) + '</mask><rect width="1200" height="900" fill="#2A3B62" opacity=".55" mask="url(#hg-m-' + s.id + ')"/>' +
          many(s.at, function (q, i) {
            var x = s.at.length > 1 ? [380, 774][i] : 600, y = 590, R = 138, cx = q[0] + q[2] / 2, cy = q[1] + q[3] / 2, fx = s.see ? s.see[i][0] : cx, fy = s.see ? s.see[i][1] : cy, far = Math.hypot(x - cx, y - cy), k = 'hg-z-' + s.id + i, down = q[1] + q[3];
            return '<g class="hg-glow">' + '<path d="M' + cx + ' ' + down + 'L' + (cx + (x - cx) * (far - R) / far).toFixed(0) + ' ' + (cy + (y - cy) * (far - R) / far).toFixed(0) + '" stroke="#FFE07A" stroke-width="7" stroke-dasharray="4 15" stroke-linecap="round"/><rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="22" fill="#FFE07A" fill-opacity=".16" stroke="#FFE07A" stroke-width="10"/></g>' +
              dot(x, y, R + 11, '#FFE07A') + '<clipPath id="' + k + '"><circle cx="' + x + '" cy="' + y + '" r="' + R + '"/></clipPath><g clip-path="url(#' + k + ')"><rect x="' + (x - R) + '" y="' + (y - R) + '" width="' + 2 * R + '" height="' + 2 * R + '" fill="#CDE7F8"/><g transform="translate(' + (x - fx * s.big) + ' ' + (y - fy * s.big) + ') scale(' + s.big + ')"><use href="#hg-plane"/>' + (s.line ? '<use href="#hg-g' + s.line + '"/>' : '') + '</g></g>' + dot(x, y, R, 'none', 4.5);
          }) + '</g>';
      }) + '</g>' +
      '<g class="hg-bulbs">' + '<circle class="hg-dark-lamp" cx="32" cy="262" r="30" fill="none" stroke="#F5C64F" stroke-width="7" stroke-dasharray="12 9"/>' + box(440, 734, 340, 128, 24, '#98A5B8') + box(454, 746, 312, 104, 16, '#DCE4EE', 4) + many([['red', '#F07C72', 510], ['green', '#7FDDB0', 610], ['yellow', '#FFE07A', 710]], function (b) { return '<g data-tap="bulb" data-bulb="' + b[0] + '" tabindex="0" role="button" aria-label="The ' + b[0] + ' bulb"><rect x="' + (b[2] - 48) + '" y="736" width="96" height="124" fill="transparent"/><g class="hg-glass">' + shape('M' + (b[2] - 15) + ' 812V796C' + (b[2] - 40) + ' 782 ' + (b[2] - 36) + ' 752 ' + b[2] + ' 752C' + (b[2] + 36) + ' 752 ' + (b[2] + 40) + ' 782 ' + (b[2] + 15) + ' 796V812Z', b[1]) + box(b[2] - 15, 810, 30, 28, 6, STEEL, 4) + line('M' + (b[2] - 13) + ' 820H' + (b[2] + 13) + 'M' + (b[2] - 13) + ' 829H' + (b[2] + 13), 3) + line('M' + (b[2] - 17) + ' 780Q' + (b[2] - 16) + ' 768 ' + (b[2] - 6) + ' 764', 5, WHITE) + '</g></g>'; }) + '</g>';
  }
  function clipboard() { // on its own stand, with a small mark for every line that is checked
    return '<g class="hg-list" data-tap="paper"><ellipse cx="790" cy="868" rx="104" ry="11" fill="#5B6B8C" opacity=".22"/>' + line('M742 800L714 866M838 800L866 866', 16) + line('M742 800L714 866M838 800L866 866', 7, '#C98F5A') + '<g class="cl-board">' + at(790, 748, 0, box(-82, -90, 164, 186, 15, '#B98552') + box(-66, -70, 132, 152, 7, WHITE, 4) + box(-32, -104, 64, 30, 10, STEEL, 4.5) +
      many(LINES, function (l, i) { var y = -48 + i * 24; return box(-54, y - 8, 16, 16, 4, WHITE, 3) + line('M-26 ' + y + 'H' + [44, 52, 38, 50, 32][i], 5, '#B9C3D6') + '<g class="cl-mark" data-mark="' + l[0] + '"><g class="cl-yes">' + line('M-54 ' + (y - 1) + 'l6 7l12 -15', 6, '#3FA873') + '</g><g class="cl-no">' + line('M-53 ' + (y - 7) + 'l14 14M-39 ' + (y - 7) + 'l-14 14', 5.500, '#E0605A') + '</g></g>'; })) + '</g></g>';
  }
  // the list, big: every line shows if the captain has looked at it already
  var LINES = [['lights', 'The lights work'], ['covers', 'All red covers are off'], ['flaps', 'Both flaps go down'], ['door', 'Small doors are closed'], ['tail', 'The tail moves']];
  function button(id, x, y, w, t, more) { return '<g data-tap="' + id + '"' + (more || '') + ' tabindex="0" role="button" aria-label="' + t + '">' + box(x, y, w, 56, 28, YELLOW, 4.5) + words(x + w / 2, y + 38, 29, t) + '</g>'; }
  function paper() {
    return '<g class="hg-ask">' + box(236, 764, 712, 108, 30, WHITE, 5) + '<text class="hg-asked" x="270" y="829" font-family="Fredoka, sans-serif" font-weight="600" font-size="32" fill="' + INK + '"></text><g class="hg-answer">' + button('yes', 712, 790, 100, 'Yes') + button('no', 826, 790, 100, 'No') + '</g></g>' +
      '<g class="hg-paper"><rect width="1200" height="900" fill="' + INK + '" opacity=".45" data-tap="unpaper"/>' + box(250, 54, 700, 812, 26, '#B98552') + box(278, 92, 644, 746, 12, WHITE, 4) + box(512, 28, 176, 62, 16, STEEL) + '<text x="316" y="164" font-family="Fredoka, sans-serif" font-weight="600" font-size="42" fill="' + INK + '">Before the flight</text><text class="hg-count" x="316" y="204" font-family="Fredoka, sans-serif" font-weight="600" font-size="27" fill="#5F6F92"></text>' + button('unpaper', 762, 128, 124, 'Close') + line('M308 226H892', 3.4, '#D9DEE8') +
      many(LINES, function (l, i) { var y = 276 + i * 82; return '<g class="hg-line" data-line="' + l[0] + '" data-tap="line" tabindex="0" role="button" aria-label="' + l[1] + '"><rect class="hg-lineback" x="296" y="' + (y - 36) + '" width="608" height="72" rx="20" fill="#FFFFFF"/><text x="380" y="' + (y + 13) + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="37" fill="' + INK + '">' + l[1] + '</text><g class="hg-was"><circle cx="338" cy="' + y + '" r="23" fill="none" stroke="#8E9BB5" stroke-width="5" stroke-dasharray="9 8"/></g><g class="hg-true">' + at(338, y, 0, dot(0, 0, 25, '#8ED3AC', 4.5) + line('M-11 1L-3 9L12 -9', 7, WHITE)) + '</g><g class="hg-false">' + at(338, y, 0, dot(0, 0, 25, RED, 4.5) + line('M-9 -9L9 9M9 -9L-9 9', 7, WHITE)) + line('M376 ' + y + 'H' + (386 + l[1].length * 18), 5, RED) + '</g></g>'; }) +
      line('M308 660H892', 3.4, '#D9DEE8') + '<text x="316" y="754" font-family="Fredoka, sans-serif" font-weight="600" font-size="34" fill="' + INK + '">Captain</text>' + line('M470 772H760', 4, '#8E9BB5') + '<path class="hg-mine" d="M490 760C508 700 530 712 518 750C538 716 558 716 554 754C578 710 596 726 586 756C614 724 632 734 622 756Q652 746 690 734" fill="none" stroke="#5F7FC4" stroke-width="8" stroke-linecap="round"/>' + button('sign', 790, 718, 104, 'Sign', ' class="hg-sign"') + '</g>';
  }
  function toolbox() { return '<g class="hg-box" data-find="tools">' + at(714, 818, 0, '<ellipse cx="0" cy="40" rx="70" ry="9" fill="#5B6B8C" opacity=".22"/>' + line('M-26 -6L-40 -40M8 -6L22 -44', 9) + line('M-26 -6L-40 -40', 4, STEEL) + line('M8 -6L22 -44', 4, ORANGE) + shape('M34 -4L44 -34H62L52 -4Z', STEEL, 4) + box(-60, -8, 120, 46, 8, '#5F7FC4') + line('M-60 8H60', 4) + box(-12, 0, 24, 16, 4, YELLOW, 3.6)) + '</g>'; }
  function svg(o) {
    o = o || {}; FINDS = ALL.filter(function (f) { return (o.finds || ['cover', 'dent', 'door']).indexOf(f.id) >= 0; });
    var K = root.KidventureKids;
    return '<svg class="kidventure-scene hg" viewBox="0 0 1200 900" role="group" aria-label="The hangar" xmlns="http://www.w3.org/2000/svg">' + hall() + '<g id="hg-plane">' + plane() + many(FINDS, function (f) { return '<g class="hg-find" data-find="' + f.id + '" data-tap="find">' + '<circle class="hg-halo" cx="' + f.x + '" cy="' + f.y + '" r="50" fill="#FFE07A"/>' + f.art + '</g>'; }) + '<g class="hg-shut">' + box(692, 336, 42, 36, 5, '#EEF2F7', 3.6) + dot(726, 354, 3, INK, 0) + '</g></g>' + gauges() +
      box(28, 742, 164, 108, 12, '#EBC79C') + line('M28 778H192M28 814H192', 4, '#D0A273') + box(28, 742, 164, 108, 12, 'none') + '<g data-thing="person-teacher">' + at(110, 744, 0, '<g class="pl-eva">' + A.owl() + '</g>') + '</g>' + checks() + clipboard() + toolbox() + '<g data-thing="torch">' + cart() + '</g>' + '<g data-thing="person-mechanic">' + at(1044, 662, 0, '<g class="pl-rosa">' + K.draw(o.mechanic || 'mechanic', { mood: o.mood || 'smile', arms: 'hips', markAt: [100, -64] }) + '</g>') + '</g>' +
      '<g class="hg-dark" pointer-events="none"><defs><radialGradient id="hg-spot"><stop offset="0" stop-color="#000"/><stop offset=".72" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="hg-hole" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="900"><rect width="1200" height="900" fill="#fff"/><circle class="hg-light" cx="600" cy="420" r="120" fill="url(#hg-spot)"/></mask></defs><rect width="1200" height="900" fill="#2A3B62" opacity=".4" mask="url(#hg-hole)"/><circle class="hg-light" cx="600" cy="420" r="112" fill="#FFF3B0" opacity=".22"/></g>' +
      many(FINDS, function (f) { return '<g class="hg-hit" data-find="' + f.id + '" data-tap="find"><circle cx="' + f.x + '" cy="' + f.y + '" r="52" fill="transparent"/><circle class="hg-ring" cx="' + f.x + '" cy="' + f.y + '" r="50" fill="none" stroke="#86CFA0" stroke-width="9"/></g>'; }) +
      A.name(110, 888, 'Captain Eva') + A.name(1044, 888, K.adults.filter(function (k) { return k.id === (o.mechanic || 'mechanic'); })[0].name) + A.tag(928, 588, 'Fan', 'fan') + A.tag(600, 742, 'Tires', 'tires') + A.tag(1094, 218, 'Lights', 'lights') + A.tag(478, 780, 'It works', 'works') + A.tag(736, 780, 'It stops early', 'stuck') + A.tag(750, 800, 'Sign', 'sign') + A.tag(300, 636, 'Flashlight', 'torch') + lens() + '</svg>';
  }
  function play(host, o, tell) {
    o = o || {}; host.innerHTML = svg(o); var LOW = o.low || 'right';
    var pic = host.querySelector('svg'), found = {}, turns = 0, checked = {}, filled = false;
    function on(c) { return pic.classList.contains(c); }
    function all(q) { return pic.querySelectorAll(q); }
    function point(e) { var p = pic.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(pic.getScreenCTM().inverse()); }
    function shine(x, y) {
      all('.hg-light').forEach(function (l) { l.setAttribute('cx', x); l.setAttribute('cy', y); });
      FINDS.forEach(function (f) { var lit = !found[f.id] && Math.hypot(f.x - x, f.y - y) < 92; pic.querySelector('.hg-find[data-find=' + f.id + ']').classList.toggle('is-lit', lit); if (lit && !f.told) { f.told = true; tell('Something blinks here. What is it? Tap it!'); } });
    }
    function light(yes) { pic.classList.toggle('has-torch', yes); pic.classList.remove('has-tires', 'has-lens'); if (!yes) all('.is-lit').forEach(function (n) { n.classList.remove('is-lit'); }); }
    pic.addEventListener('pointermove', function (e) { if (on('has-torch') && !on('has-lens')) { var p = point(e); shine(p.x, p.y); } });
    pic.addEventListener('pointerdown', function (e) { if (on('has-torch') && !on('has-lens') && !e.target.closest('.ck-tag')) { var p = point(e); shine(p.x, p.y); } });
    function find(id) {
      var f = FINDS.filter(function (n) { return n.id === id; })[0], node = pic.querySelector('.hg-find[data-find=' + id + ']');
      if (!on('has-torch')) return tell('Take the flashlight. Then you can look closely.');
      if (!found[id] && !node.classList.contains('is-lit')) return;
      found[id] = true; node.classList.remove('is-lit'); pic.querySelector('.hg-hit[data-find=' + id + ']').classList.add('is-found');
      pic.querySelector('.hg-near').setAttribute('transform', 'translate(' + (600 - f.x * 2.9) + ' ' + (318 - f.y * 2.9) + ') scale(2.9)'); pic.classList.add('has-lens');
      var left = FINDS.length - Object.keys(found).length; tell(f.say + (left ? ' ' + left + ' more to find.' : ' That was the last one!'));
    }
    function check(node) {
      var id = node.dataset.set; light(false); pic.classList.add('has-tires');
      if (id === LOW && checked[LOW] && !filled && !o.leave) { filled = true; node.classList.remove('is-low'); node.classList.add('is-good'); return tell('Psssh! Now these tires have enough air too.', 'Rosa'); }
      checked[id] = true; node.classList.add('is-checked', id === LOW && !filled ? 'is-low' : 'is-good');
      var left = SETS.length - Object.keys(checked).length;
      tell(id === LOW && !filled ? o.leave ? 'The needle is in the red part.' + (left ? ' Check the other tires too.' : '') : 'The needle is in the red part. These tires need more air. Tap them again and I’ll fill them.' : 'The needle is in the green part. ' + (left ? 'Check the other tires too.' : o.leave ? 'You checked them all, and one pair is red.' : 'You checked all the tires.'), o.leave ? '' : 'Rosa');
    }
    function tap(e) {
      if (on('has-lens')) { pic.classList.remove('has-lens'); return tell(Object.keys(found).length === FINDS.length ? 'You looked at the whole plane. Now we know what to fix.' : 'Keep looking with your light.'); }
      var t = e.target.closest('[data-tap]'); if (!t) return;
      if (t.dataset.tap === 'torch') { light(!on('has-torch')); tell(on('has-torch') ? 'Move your light over the plane. If something blinks, tap it.' : 'Flashlight off. Tap Flashlight to look again.'); }
      if (t.dataset.tap === 'find') find(t.dataset.find);
      if (t.dataset.tap === 'set') check(t);
      if (t.dataset.tap === 'tires') { var open = on('has-tires'); light(false); pic.classList.toggle('has-tires', !open); tell(open ? 'Okay, I’ll put it away.' : 'There are three pairs of tires. Tap each pair. Green means enough air. Red means too little.', 'Rosa'); }
      if (t.dataset.tap === 'fan') { turns += 720; all('.hg-fan').forEach(function (f, i) { f.style.transform = 'rotate(' + (o.bad === 'fan' && i ? turns / 720 * 40 : turns) + 'deg)'; }); tell(o.bad === 'fan' ? 'Krrr! Do you hear that? This fan makes a strange noise, and it’s slow.' : 'Both fans turn fast and quietly. They’re okay.', 'Rosa'); }
      if (t.dataset.tap === 'lights') tell(pic.classList.toggle('has-lights') ? o.bad === 'lights' ? 'The red light is on. But the green light stays off!' : 'One red light and one green light. Both are okay.' : 'Lights off.');
    }
    pic.addEventListener('click', tap);
    pic.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); var lit = on('has-torch') && !on('has-lens') && pic.querySelector('.hg-find.is-lit'); if (lit) find(lit.dataset.find); else tap(e); } var l = pic.querySelector('.hg-light'), k = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] }[e.key]; if (k && pic.classList.contains('has-torch')) { e.preventDefault(); shine(+l.getAttribute('cx') + k[0], +l.getAttribute('cy') + k[1]); } });
    FINDS.forEach(function (f) { f.told = false; });
    var clocks = [], home = { left: 0, right: 0, tail: 0 };
    function put(k, n, ms) { var g = pic.querySelector('.hg-move-' + k); g.style.transition = 'transform ' + (ms || 0) + 'ms ease-in-out'; g.style.transform = k === 'tail' ? 'translate(' + n * 34 + 'px,0)' : 'translate(0,' + (n * 52 - 52) + 'px)'; }
    return { finds: FINDS,
      // one part moves as far as it can. far = 1 is all the way
      move: function (k, far) { clocks.forEach(clearTimeout); clocks = []; Object.keys(home).forEach(function (n) { put(n, 0, 260); }); if (!k) return; clocks.push(setTimeout(function () { put(k, k === 'tail' ? -1 : far, 850); }, 320)); if (k === 'tail') clocks.push(setTimeout(function () { put(k, far, 850); }, 1350)); },
      wings: function (l, r) { put('left', l, 850); put('right', r, 850); },
      flaps: function (n) { put('left', n, 60); put('right', n, 60); } };
  }
  root.PilotHangar = { paper: paper, svg: svg, play: play, plane: function () { return plane().replace(/hg-body/g, 'hg-body2').replace(/ (class|data-tap)="[^"]*"/g, ''); } };
})(typeof window !== 'undefined' ? window : this);

// Career Quest: the gate of the PILOT job, where the captain talks with the passengers.
(function (root) {
  var A = root.PilotArt, shape = A.shape, line = A.line, flat = A.flat, dot = A.dot, box = A.box, at = A.at, words = A.words, many = A.many, range = A.range;
  var INK = '#514168', WHITE = '#FFFFFF', YELLOW = '#FFE07A', CORAL = '#F59A90', SKY = '#BFE3FB', MINT = '#A5E3C1', BLUE = '#7DA0DC', DARK = '#23384F', STEEL = '#A9B6C9', GLOW = '#8FE8CF';
  var CLOUD = 'M-92 28A28 28 0 0 1 -84 -22A34 34 0 0 1 -38 -42A46 46 0 0 1 42 -48A36 36 0 0 1 86 -14A24 24 0 0 1 84 30Q64 42 40 32Q8 44 -28 33Q-62 42 -92 28Z';
  function grad(id, a, b) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
  function text(x, y, size, t, c, end, soft) { return '<text x="' + x + '" y="' + y + '" font-family="' + (soft ? 'Nunito' : 'Fredoka') + ', sans-serif" font-weight="' + (soft ? 700 : 600) + '" font-size="' + size + '" fill="' + (c || INK) + '"' + (end ? ' text-anchor="' + end + '"' : '') + '>' + t + '</text>'; }
  function wrap(t, most) { var out = ['']; t.split(' ').forEach(function (w) { var l = out[out.length - 1]; if ((l + ' ' + w).trim().length > most) out.push(w); else out[out.length - 1] = (l + ' ' + w).trim(); }); return out; }

  // ---- THE PASSENGERS of each age. They stand at the same three places
  var CAST = {
    '6-8': [{ id: 'dadBeard', name: 'Erik', kg: 23, bag: '#8FB1EE' }, { id: 'momScarf', name: 'Salma', kg: 12, bag: '#F59A90' }, { id: 'malik', name: 'Malik', kg: 8, bag: '#FFD166' }],
    '9-10': [{ id: 'dad', name: 'Oskar', kg: 21, bag: '#8FB1EE', about: 'My tools are in there. I need them tomorrow at noon.' }, { id: 'momCurly', name: 'Carla', kg: 14, bag: '#F59A90', about: 'Those are the costumes for a school play. The play is on Friday, in 3 days.' }, { id: 'luna', name: 'Luna', kg: 9, bag: '#FFD166', about: 'My swimming things are in there. It’s the lightest one.' }],
    '11-12': [{ id: 'dadBald', name: 'Tomas', kg: 16, bag: '#8FB1EE', clue: ['smile', 'A man with a cane? Yes! He bought water at the café, and then he left.'] }, { id: 'imani', name: 'Imani', kg: 9, bag: '#F59A90', clue: ['surprised', 'He asked me where Gate 14 is! So I showed him the way.'] }, { id: 'mom', name: 'Nadia', kg: 13, bag: '#FFD166', clue: ['worried', 'I didn’t see him. But if we leave after 10:35, I miss my next flight.'] }]
  };
  function place(list, wide) { list.forEach(function (p, i) { p.who = p.id; p.x = (wide ? [394, 602, 810] : [376, 562, 750])[i]; p.seat = [360, 588, 816][i]; p.put = [444, 666, 740][i]; p.bag = p.bag || ['#8FB1EE', '#F59A90', '#FFD166'][i]; }); return list; }
  Object.keys(CAST).forEach(function (a) { place(CAST[a], a !== '9-10'); });
  var PEOPLE = CAST['6-8'], LIMIT = 30, SPOTS = [150, 310, 470], TIME = { '6-8': ['10:30', 'Late', 0], '9-10': ['10:30', 'Wait', 10], '11-12': ['10:30', 'Wait', 20], 'new': ['10:30', 'Wait', 20], 'late': ['10:30', 'Late', 0] };
  // ---- OUTSIDE: our plane at the gate. First the storm, later the sun
  function outside() {
    return '<clipPath id="gt-win"><rect x="34" y="44" width="836" height="500" rx="26"/></clipPath><g clip-path="url(#gt-win)">' + grad('gt-gray', '#8E9FC6', '#D5DDEC') + grad('gt-blue', '#8FCBF5', '#E4F4FD') +
      '<rect x="30" y="40" width="850" height="510" fill="url(#gt-blue)"/>' + at(716, 128, 0, A.sun(0, 0, YELLOW, '#FFD35E', '#FFC94A', .8)) + many([[170, 120, .8], [560, 96, .55]], function (c) { return '<g class="sky-drift">' + at(c[0], c[1], 0, flat(CLOUD, WHITE, .95) + line('M-52 14q18 12 40 4M4 18q24 10 50 -2', 6, '#D7E9F8'), c[2]) + '</g>'; }) +
      '<g class="gt-storm"><rect x="30" y="40" width="850" height="510" fill="url(#gt-gray)"/>' + many([[120, 120, 1.5, '#7E8FBC'], [380, 84, 1.7, '#8A9AC4'], [690, 118, 1.8, '#7486B5'], [830, 190, 1.1, '#94A3CA']], function (c) { return at(c[0], c[1], 0, flat(CLOUD, c[3]) + line('M-52 14q18 12 40 4M4 18q24 10 50 -2', 5, '#6577A6'), c[2]); }) + '</g>' +
      flat('M30 420Q200 384 420 410T880 396V560H30Z', '#B5DDB2') + '<rect x="30" y="446" width="850" height="110" fill="#B4BFCE"/>' + line('M30 446H880', 4, '#D5DCE6') + flat('M430 446H470L500 550H400Z', '#F2CF63', .8) +
      '<ellipse cx="450" cy="520" rx="250" ry="16" fill="#4F5F80" opacity=".22"/>' + at(450 - 336, 128, 0, root.PilotHangar.plane(), .56) +
      // the wind bag flies straight in the strong wind, and hangs down when it is calm
      line('M826 462V330', 8) + line('M826 462V330', 3, WHITE) + '<g class="gt-bag">' + shape('M824 332L756 342V360L824 366Z', WHITE, 4) + flat('M808 335L792 337.500V363L808 364.500ZM776 340L762 342V359.500L776 361Z', CORAL) + shape('M824 332L756 342V360L824 366Z', 'none', 4) + '</g>' +
      '<g class="gt-storm"><g class="gt-rain">' + many(range(70), function (i) { return line('M' + (40 + (i * 173) % 960) + ' ' + ((i * 97) % 620 - 60) + 'l-10 30', 3.4, WHITE, ' opacity=".6"'); }) + '</g></g>' +
      flat('M90 40H170L90 550H10ZM196 40H222L142 550H116ZM640 40H720L640 550H560Z', WHITE, .16) + '</g>';
  }
  function room() {
    var frame = 'M60 44H844Q870 44 870 70V518Q870 544 844 544H60Q34 544 34 518V70Q34 44 60 44Z';
    return grad('gt-wall', '#F8F6F1', '#E7ECF3') + grad('gt-floor', '#D5DDE8', '#EDF1F6') + grad('gt-desk', '#8FB0E6', '#6F92D0') + grad('gt-way', '#FFF3CF', '#E9DCC0') +
      '<rect x="-700" y="-500" width="2600" height="1140" fill="url(#gt-wall)"/>' + line('M886 -10V620', 4, '#D3DAE4') + '<g data-thing="window" data-tap="window">' + outside() + '</g>' + line(frame, 26) + line(frame, 16, WHITE) + many([310, 590], function (x) { return line('M' + x + ' 50V538', 18) + line('M' + x + ' 50V538', 9, WHITE); }) +
      many([[310, 44], [590, 44], [310, 544], [590, 544]], function (p) { return dot(p[0], p[1], 5, WHITE, 2.6); }) +
      // the shiny floor
      '<rect x="-700" y="896" width="2600" height="600" fill="#EDF1F6"/><rect x="-700" y="620" width="2600" height="280" fill="url(#gt-floor)"/>' + box(-700, 604, 2600, 18, 0, '#C3CDDA', 4) + flat('M90 622H320L170 1300H-300ZM400 622H590L530 1300H230ZM660 622H850L980 1300H600Z', WHITE, .4) + line('M-10 730H1210M-10 836H1210', 3, '#C3CDDA', ' opacity=".7"') +
      // seats
      many([360, 474, 588, 702, 816], function (x) { return box(x - 50, 536, 100, 88, 20, BLUE) + line('M' + (x - 34) + ' 562V600', 5, '#B9D0F4') + box(x - 54, 618, 108, 26, 12, '#98B6EA'); }) + line('M330 654H846', 12) + line('M330 654H846', 5, STEEL) + line('M380 656V694M796 656V694', 12) + line('M380 656V694M796 656V694', 5, STEEL);
  }
  function door() {
    return box(922, 286, 252, 334, 18, '#6F809C') + '<clipPath id="gt-door"><rect x="940" y="304" width="216" height="314" rx="8"/></clipPath><g clip-path="url(#gt-door)"><rect x="940" y="304" width="216" height="320" fill="url(#gt-way)"/>' +
        shape('M940 304L992 350V566L940 624ZM1156 304L1104 350V566L1156 624Z', '#F6E3B8', 3.6) + shape('M992 566H1104L1156 624H940Z', '#C9A98A', 3.6) + shape('M992 350H1104V566H992Z', '#FFF7DF', 3.6) + shape('M1020 566V424Q1020 398 1048 398T1076 424V566Z', '#5D7299', 3.6) + line('M966 420V486M1130 420V486', 6, WHITE) +
        many([[940, 'l'], [1048, 'r']], function (d) { return '<g class="gt-leaf gt-leaf-' + d[1] + '">' + box(d[0], 300, 108, 324, 4, '#CFE4F6', 4) + flat('M' + (d[0] + 14) + ' 304H' + (d[0] + 42) + 'L' + (d[0] + 20) + ' 620H' + (d[0] + 4) + 'Z', WHITE, .5) + line('M' + (d[0] + (d[1] === 'l' ? 90 : 18)) + ' 446V500', 8, INK) + '</g>'; }) + '</g>' + box(940, 304, 216, 316, 8, 'none', 4) +
      dot(1048, 292, 13, DARK, 4) + '<circle class="gt-lamp" cx="1048" cy="292" r="8"/>';
  }
  function board() {
    return line('M960 -10V44M1136 -10V44', 9) + line('M960 -10V44M1136 -10V44', 3.4, STEEL) + box(906, 40, 284, 196, 24, '#6F809C') + box(918, 52, 260, 172, 16, DARK, 4) + text(938, 92, 27, 'Gate 4', YELLOW) +
      // the clock
      dot(1144, 82, 21, WHITE, 4) + '<g class="gt-long">' + line('M1144 82V68', 4) + '</g><g class="gt-short">' + line('M1144 82V73', 4.6) + '</g>' + line('M934 110H1162', 2.6, '#4A6484') + text(938, 146, 25, 'Sunny Island', WHITE) +
      '<g class="gt-flap"><text class="gt-time" x="938" y="198" font-family="Fredoka, sans-serif" font-weight="600" font-size="34" fill="' + GLOW + '">10:30</text><g class="gt-chip"><rect x="1040" y="166" width="122" height="44" rx="14"/><text x="1101" y="196" font-family="Fredoka, sans-serif" font-weight="600" font-size="25" text-anchor="middle" fill="' + INK + '">Late</text></g></g>';
  }
  function desk() {
    return '<ellipse cx="150" cy="884" rx="146" ry="12" fill="#5B6B8C" opacity=".22"/>' + '<g data-thing="person-teacher">' + at(98, 704, 0, '<g class="pl-eva">' + A.owl() + '</g>') + '</g>' + shape('M20 728H282L270 880H32Z', 'url(#gt-desk)') + line('M46 748L52 862', 6, '#B9D0F4') + shape('M104 772H198L194 824H108Z', '#5F82C2', 4) + at(151, 798, 0, shape('M0 -13L9 3L44 -10Q38 14 12 15L0 25L-12 15Q-38 14 -44 -10L-9 3Z', YELLOW, 4), .8) + box(6, 704, 290, 28, 12, '#F6F8FB') + line('M24 712H150', 4, WHITE) +
      // the microphone, and the screen of the captain
      '<g class="gt-mic">' + box(196, 692, 58, 14, 6, '#5D6884') + line('M225 692Q228 640 206 622', 9) + line('M225 692Q228 640 206 622', 3.6, STEEL) + at(200, 612, -36, box(-17, -34, 34, 52, 17, '#5D6884') + line('M-10 -18H10M-10 -6H10', 3.6, '#A9B6C9') + box(-19, 12, 38, 12, 5, YELLOW, 4)) + '<g class="gt-waves">' + line('M168 596q-14 -8 -22 -24M178 572q-10 -10 -12 -26', 6, BLUE) + '</g></g>';
  }
  function suitcase(p) { var d = p.who === 'malik' ? 0 : 0; return shape('M-12 -84V-104Q-12 -112 -4 -112H4Q12 -112 12 -104V-84', 'none', 9) + line('M-12 -84V-104Q-12 -112 -4 -112H4Q12 -112 12 -104V-84', 3.4, STEEL) + box(-34, -84, 68, 78, 14, p.bag) + line('M-15 -72V-18M0 -72V-18M15 -72V-18', 5, WHITE, ' opacity=".55"') + dot(-20, -2, 7, '#5D6884', 3.4) + dot(20, -2, 7, '#5D6884', 3.4); }
  function scale() {
    return '<g transform="translate(62 0)"><ellipse cx="884" cy="838" rx="78" ry="10" fill="#5B6B8C" opacity=".24"/>' + line('M884 806V700', 16) + line('M884 806V700', 8, STEEL) + box(834, 654, 100, 56, 14, '#6F809C') + box(843, 663, 82, 38, 8, DARK, 3.4) + '<text class="gt-kg" x="884" y="690" font-family="Fredoka, sans-serif" font-weight="600" font-size="24" text-anchor="middle" fill="' + GLOW + '">0 kg</text>' + box(822, 812, 124, 26, 10, '#DCE4EE') + line('M838 820H900', 4, WHITE) + '</g>';
  }
  function person(p, mood, arms) { if (!arms && /^(thinking)$/.test(mood) && !p.sits) arms = 'chin'; return root.KidventureKids.draw(p.who, { mood: mood, arms: arms || 'down', place: p.sits ? 'sit' : undefined, markAt: [94, -128] }); }
  function lock(x, y) { return '<g class="gt-lock">' + shape('M' + (x - 9) + ' ' + y + 'V' + (y - 8) + 'a9 9 0 0 1 18 0V' + y, 'none', 5) + box(x - 14, y - 1, 28, 21, 6, WHITE, 4) + '</g>'; }
  // ---- CLOSE TO THE SCALE: the suitcases on the left, the captain's flight paper on the right
  function loading() {
    return '<rect width="1200" height="900" fill="url(#gt-wall)"/><rect y="640" width="1200" height="260" fill="url(#gt-floor)"/>' + box(-20, 622, 1240, 20, 0, '#C3CDDA', 4) + flat('M80 642H230L150 900H-60ZM420 642H560L560 900H330Z', WHITE, .4) + line('M-10 776H1210', 3, '#C3CDDA', ' opacity=".7"') +
      line('M310 560V190', 34) + line('M310 560V190', 22, STEEL) + line('M304 540V210', 4, WHITE) + box(178, 74, 264, 142, 26, '#6F809C') + box(196, 92, 228, 106, 16, DARK, 4) + many([[190, 86], [430, 86], [190, 204], [430, 204]], function (q) { return dot(q[0], q[1], 4, '#DCE4EE', 2.4); }) + '<text class="gt-sum" x="310" y="164" font-family="Fredoka, sans-serif" font-weight="600" font-size="56" text-anchor="middle">0 kg</text>' +
      '<ellipse cx="310" cy="622" rx="284" ry="14" fill="#5B6B8C" opacity=".24"/>' + box(96, 592, 40, 26, 8, '#5D6884') + box(484, 592, 40, 26, 8, '#5D6884') + box(44, 560, 532, 40, 16, '#DCE4EE') + line('M66 572H420', 5, WHITE) +
      // the cart for tomorrow
      '<g class="gt-cart"><ellipse cx="310" cy="884" rx="130" ry="9" fill="#5B6B8C" opacity=".24"/>' + line('M424 850V700H452', 14) + line('M424 850V700H452', 6, STEEL) + box(196, 840, 230, 24, 10, BLUE) + dot(232, 872, 13, '#5D6884', 4) + dot(390, 872, 13, '#5D6884', 4) + dot(232, 872, 3, WHITE, 0) + dot(390, 872, 3, WHITE, 0) + box(30, 782, 150, 48, 14, WHITE, 4) + words(105, 815, 27, 'Tomorrow') + '</g>' +
      many(PEOPLE, function (p) { return '<g class="gt-load" data-load="' + p.id + '" data-tap="load" tabindex="0" role="button" aria-label="The suitcase of ' + p.name + '"><g transform="translate(' + SPOTS[PEOPLE.indexOf(p)] + ' 850) scale(1.86)">' + suitcase(p) + '</g>' + box(SPOTS[PEOPLE.indexOf(p)] - 48, 740, 96, 38, 12, WHITE, 3.6) + words(SPOTS[PEOPLE.indexOf(p)], 767, 25, p.name) + '</g>'; }) + '<g class="gt-paper"></g>' + A.tag(100, 48, 'Back', 'close');
  }
  // fresh = the people of a new story
  function svg(age, fresh) {
    if (fresh) { age = fresh.kind === 'late' ? 'late' : 'new'; PEOPLE = place(fresh.people, fresh.kind !== 'weigh'); } else PEOPLE = CAST[age] || CAST['6-8']; var T = TIME[age] || TIME['6-8'];
    return '<svg class="kidventure-scene gt' + (age === '9-10' || (fresh && fresh.kind === 'weigh') ? '' : ' no-scale') + (age === '6-8' || age === 'late' || !age ? ' is-stormy' : '') + '" viewBox="0 0 1200 900" role="group" aria-label="The gate" xmlns="http://www.w3.org/2000/svg"><g class="gt-in">' + room() + door() + '<g data-thing="board" data-tap="board">' + board().replace('>10:30<', '>' + T[0] + '<').replace('>Late<', '>' + T[1] + '<') + '</g><g class="gt-scale" data-thing="scale" data-tap="weigh">' + scale() + '</g>' +
      many(PEOPLE, function (p) { return '<g class="gt-who" data-thing="person-' + p.id + '" data-who="' + p.id + '" data-tap="who" tabindex="0" role="button" aria-label="Talk with ' + p.name + '"><g class="gt-body" transform="translate(' + p.x + ' 640) scale(.88)">' + person(p, 'smile') + '</g><g class="gt-name">' + A.name(p.x, 852, p.name) + '</g><g class="gt-q ck-tag" data-tap="who">' + dot(p.x + 62, 520, 25, YELLOW) + words(p.x + 62, 531, 31, '?') + '</g></g>'; }) +
      many(PEOPLE, function (p) { return '<g class="gt-case" data-case="' + p.id + '"><g transform="translate(' + (p.x + 76) + ' 816)">' + suitcase(p) + '</g></g>'; }) +
      (age === '11-12' ? '<g class="gt-late-one"><g class="gt-body" transform="translate(1130 640) scale(.88)">' + root.KidventureKids.draw('grandpa', { mood: 'happy', arms: 'down' }) + '</g></g>' : '') +
      '<g data-thing="desk">' + desk() + '<g class="gt-left-case"><g transform="translate(278 874)">' + suitcase({ bag: '#A7E8C6' }) + '</g></g></g><g class="gt-tags">' + A.name(age === '6-8' ? 152 : 130, 852, 'Captain Eva') + A.tag(946, 624, 'Weigh', 'weigh') + A.tag(1048, 246, 'Board', 'board') + A.tag(452, 112, 'Window', 'window') + A.tag(1048, 440, 'Door', 'door') + '<g class="gt-later">' + box(228, 788, 108, 34, 12, WHITE, 4) + words(282, 812, 20, 'Tomorrow') + '</g></g></g>' + (age === '9-10' || (fresh && fresh.kind === 'weigh') ? '<g class="gt-loading">' + loading() + '</g>' : '') + (age === '11-12' ? '<g class="gt-far">' + far() + '</g>' : '') + '</svg>';
  }
  // ---- THE OTHER GATE, where Walter is
  function far() {
    return '<rect width="1200" height="900" fill="url(#gt-wall)"/><rect y="620" width="1200" height="280" fill="url(#gt-floor)"/>' + box(-20, 604, 1240, 18, 0, '#C3CDDA', 4) + flat('M90 622H320L250 900H-10ZM760 622H950L1010 900H730Z', WHITE, .4) +
      '<clipPath id="gt-win2"><rect x="60" y="120" width="560" height="420" rx="26"/></clipPath><g clip-path="url(#gt-win2)"><rect x="60" y="120" width="560" height="420" fill="url(#gt-blue)"/>' + at(190, 210, 0, flat(CLOUD, WHITE, .95), .8) + at(470, 260, 0, flat(CLOUD, WHITE, .95), .6) + flat('M60 440Q240 404 420 430T640 420V560H60Z', '#B5DDB2') + '<rect x="60" y="470" width="580" height="80" fill="#B4BFCE"/>' + flat('M120 120H200L120 540H40ZM440 120H470L390 540H360Z', WHITE, .18) + '</g>' + line('M86 120H594Q620 120 620 146V514Q620 540 594 540H86Q60 540 60 514V146Q60 120 86 120Z', 24) + line('M86 120H594Q620 120 620 146V514Q620 540 594 540H86Q60 540 60 514V146Q60 120 86 120Z', 14, WHITE) + line('M340 126V534', 17) + line('M340 126V534', 8, WHITE) +
      line('M780 -10V60M1020 -10V60', 9) + line('M780 -10V60M1020 -10V60', 3.4, STEEL) + box(720, 56, 360, 150, 24, '#6F809C') + box(734, 70, 332, 122, 16, DARK, 4) + text(900, 152, 54, 'Gate 14', YELLOW, 'middle') +
      box(790, 286, 252, 334, 18, '#6F809C') + box(808, 304, 216, 316, 8, '#CFE4F6', 4) + flat('M824 306H852L830 618H812Z', WHITE, .5) + line('M916 306V618', 5) + line('M898 446V500M934 446V500', 8) + dot(916, 292, 12, DARK, 4) + dot(916, 292, 7, '#F07C72', 0) +
      many([150, 270, 390, 510], function (x) { return box(x - 54, 520, 108, 94, 20, BLUE) + line('M' + (x - 36) + ' 548V588', 5, '#B9D0F4') + box(x - 58, 608, 116, 28, 12, '#98B6EA'); }) + line('M110 646H552', 12) + line('M110 646H552', 5, STEEL) + line('M170 648V692M492 648V692', 12) + line('M170 648V692M492 648V692', 5, STEEL) +
      '<g class="gt-walter" transform="translate(640 600) scale(1.25)">' + root.KidventureKids.draw('grandpa', { mood: 'surprised', arms: 'down' }) + '</g>' + A.name(640, 886, 'Walter') + '<g class="gt-mara"><g transform="translate(900 600) scale(1.25)">' + root.KidventureKids.draw('securityMara', { mood: 'smile', arms: 'hips' }) + '</g>' + A.name(900, 886, 'Mara') + '</g>';
  }
  function play(host, age, hook) {
    var fresh = hook.fresh; host.innerHTML = svg(age, fresh); if (fresh) age = fresh.kind === 'late' ? 'late' : 'new'; PEOPLE.forEach(function (p) { p.sits = false; });
    var pic = host.querySelector('svg'), one = function (q) { return pic.querySelector(q); }, timers = [], on = {}, out = null, picked = null, moods = {}, comes = false, called = false, late = false, heard = {}, seen = {}, mode = '';
    function later(f, ms) { timers.push(setTimeout(function () { if (pic.isConnected) f(); }, ms)); }
    function by(id) { return PEOPLE.filter(function (p) { return p.id === id; })[0]; }
    function face(p, mood, arms) { moods[p.id] = mood; one('.gt-who[data-who=' + p.id + '] .gt-body').innerHTML = person(p, mood, arms); }
    function clock(min) { one('.gt-long').setAttribute('transform', 'rotate(' + min * 6 + ' 1144 82)'); one('.gt-short').setAttribute('transform', 'rotate(' + (300 + min / 2) + ' 1144 82)'); }
    clock((TIME[age] || TIME['6-8'])[2]);
    function flap() { var f = one('.gt-flap'); f.classList.remove('is-flip'); void f.getBoundingClientRect(); f.classList.add('is-flip'); }
    function open(word) { pic.classList.add('is-open'); one('.gt-chip text').textContent = word; flap(); }
    function stand(p) { p.sits = false; face(p, moods[p.id] || 'smile'); one('.gt-who[data-who=' + p.id + ']').style.transform = ''; if (p !== out) one('.gt-case[data-case=' + p.id + ']').style.transform = ''; }
    function seat(id) { if (pic.classList.contains('is-boarded')) return; var p = id ? by(id) : PEOPLE.filter(function (x) { return !x.sits; })[0]; if (!p) return PEOPLE.forEach(stand); if (p.sits) stand(p); else sit(p); seats(); }
    function seats() { var t = one('.ck-tag[data-tap=seats]'); if (t) t.parentNode.style.visibility = PEOPLE.some(function (p) { return p.sits && p.seat > 740; }) ? 'hidden' : ''; }
    function sit(p) { if (p.sits) return; p.sits = true; face(p, moods[p.id] || 'smile'); one('.gt-who[data-who=' + p.id + ']').style.transform = 'translate(' + (p.seat - p.x) + 'px,-132px)'; if (p !== out) one('.gt-case[data-case=' + p.id + ']').style.transform = 'translate(' + (p.put - p.x - 76) + 'px,-112px)'; }

    // THE WEIGHT: every suitcase goes on the scale, and the captain's paper shows if the plane gets too heavy
    function sum() { return PEOPLE.reduce(function (n, p) { return n + (on[p.id] ? p.kg : 0); }, 0); }
    function paper() {
      var t = sum(), n = Object.keys(on).length, over = t > LIMIT, all3 = n === PEOPLE.length || out, y = 560, cards = '', big = root.innerWidth <= 600, F = big ? 1.3 : 1; // bigger words on a phone
      var body = text(700, big ? 142 : 122, 34 * F, 'My flight paper') + (big ? '' : text(700, 160, 25, 'Sunny Island, Gate 4', '#6B5C86', '', 1)) + line('M700 180H1112', 3, '#D9DEE8') + text(700, 222, 27 * F, 'Space left') + text(1112, 222, 28 * F, LIMIT + ' kg', INK, 'end') +
        many(PEOPLE, function (p, i) { var h = 268 + i * 58, gone = out === p; return at(724, h - 8, 0, root.KidventureKids.draw(p.who, { mood: 'smile', place: 'face', mark: false }), .2) + text(764, h + 4, 27 * F, p.name, INK, '', 1) + text(1112, h + 4, 27 * F, gone ? 'Tomorrow' : on[p.id] ? p.kg + ' kg' : '...', gone ? '#5B79B8' : INK, 'end'); }) + line('M700 412H1112', 3, '#D9DEE8');
      var w = Math.min(412, t * 8.24), at30 = 700 + LIMIT * 8.24; body += text(700, 454, 27 * F, big ? 'All' : 'All suitcases') + text(1112, 454, 30 * F, t + ' kg', over ? '#C9473B' : INK, 'end') + box(700, 470, 412, 34, 17, '#EEF1F6', 4) + (t ? '<rect x="703" y="473" width="' + Math.max(28, w - 6) + '" height="28" rx="14" fill="' + (over ? '#F07C72' : '#7FD3A8') + '"/>' : '') + line('M' + at30 + ' 462V512', 5) + text(at30, 540, 22 * F, LIMIT + ' kg', INK, 'middle');
      function note(t, c) { var L = wrap(t, big ? 22 : 28), H = big ? 41 : 34; body += box(700, y, 412, L.length * H + 28, 20, c, 4) + many(L, function (l, i) { return text(720, y + (big ? 48 : 41) + i * H, 26 * F, l, INK, '', 1); }); y += L.length * H + 44; }
      function key(t, id, main) { cards += '<g class="gt-say" data-tap="' + id + '" tabindex="0" role="button" aria-label="' + t + '">' + box(700, y, 412, big ? 72 : 56, 20, main ? YELLOW : '#F7F9FC', 4) + words(906, y + (big ? 48 : 37), 26 * F, t) + '</g>'; y += big ? 86 : 70; }
      if (over && !out && !picked && all3) note((t - LIMIT) + ' kg too much. Tap the suitcase that can fly tomorrow.', '#FBD5CF');
      if (over && !out && picked) { note(picked.name + ': “' + picked.about + '”', '#EFE4FC'); key('Fly it tomorrow', 'later', 1); }
      if (out) { note(over ? t + ' kg. That’s still ' + (t - LIMIT) + ' kg too much.' : t + ' kg. That’s okay now.', over ? '#FBD5CF' : '#D5F1E1'); key('Pick another one', 'back', over); }
      var high = Math.max(y + 4, 566) + 14 - 60;
      one('.gt-paper').innerHTML = '<g transform="translate(0 ' + (Math.max(0, (900 - high) / 2 - 56)) + ')">' + box(660, 50, 492, high + 20, 30, '#7DA0DC') + box(680, 74, 452, high - 22, 16, WHITE, 4) + box(826, 34, 160, 44, 16, STEEL) + dot(906, 40, 9, WHITE, 4) + body + cards + '</g>';
      var g = one('.gt-sum'); g.textContent = t + ' kg'; g.setAttribute('fill', over ? '#FF9D92' : GLOW);
      PEOPLE.forEach(function (p, i) { var c = one('.gt-load[data-load=' + p.id + ']'); c.style.transform = out === p ? 'translate(' + (310 - SPOTS[i]) + 'px,-20px)' : on[p.id] ? 'translate(0,-291px)' : ''; c.classList.toggle('is-picked', picked === p); });
      pic.classList.toggle('is-full', !!all3);
      hook.done(out && !over ? out.id : null);
    }
    function load(p) {
      if (out) return hook.say(sum() > LIMIT ? 'It’s still too heavy. Pick another suitcase to fly tomorrow.' : p === out ? 'This suitcase flies tomorrow.' : 'This suitcase flies today.', 'thinking');
      if (!on[p.id]) { on[p.id] = true; paper(); var n = PEOPLE.length - Object.keys(on).length; return hook.say(sum() > LIMIT ? (n ? 'It’s too heavy already. Put the last one on too, so we know the whole weight.' : 'All three together are ' + sum() + ' kilos. That’s too heavy. Tap each suitcase to see when it’s needed.') : p.name + '’s suitcase is ' + p.kg + ' kilos. Put the next one on.', sum() > LIMIT ? 'worried' : 'smile'); }
      if (Object.keys(on).length < PEOPLE.length) return hook.say('This one is on the scale already. Put the next one on.', 'smile');
      picked = p; paper(); hook.say('Think about it. How heavy is it, and when does ' + p.name + ' need it?', 'thinking');
    }
    var shut = null;
    function found(k, id) {
      if (k === 'board' && id !== 'ours') return hook.say('That plane goes somewhere else. We fly to Sunny Island.', 'thinking');
      if (k === 'window' && id !== 'see-wind') return hook.say(id === 'see-gus' ? 'So it’s the storm! How strong is the wind? Look at the wind bag.' : 'Good to know! But what keeps our plane here? Look at the wind bag.', 'thinking');
      seen[k] = true; if (seen.window && seen.board) hook.done('all');
      hook.say((k === 'window' ? 'There’s a storm! The wind is too strong to fly.' : 'It says: Late, 10:30. It’s 10:00 now, so we wait 30 minutes.') + ' Now tap Close.', k === 'window' ? 'surprised' : 'thinking');
    }
    function tap(e) {
      var t = e.target.closest('[data-tap]'); if (!t) return; var k = t.dataset.tap;
      if (mode === 'weigh') {
        if (k === 'weigh') { pic.classList.add('is-loading'); paper(); return hook.say('Tap the suitcases to put them on the scale. Watch your flight paper.', 'smile'); }
        if (k === 'load') return load(by(t.dataset.load));
        if (k === 'later') { out = picked; picked = null; delete on[out.id]; paper(); return hook.say(sum() > LIMIT ? 'It’s lighter now, but still too heavy for our plane.' : 'Now it’s not too heavy anymore. Tap I’m done, or pick another one.', sum() > LIMIT ? 'worried' : 'happy'); }
        if (k === 'back') { on[out.id] = true; out = null; paper(); return hook.say('All the suitcases are on the scale again. Which one can wait?', 'thinking'); }
      }
      if (mode === 'clues' && (k === 'window' || k === 'board')) {
        shut = root.PilotFun.open(host, 'gate', k, function () { shut = null; var tag = one('.ck-tag[data-tap=' + (seen.window ? 'board' : 'window') + ']'); if (tag && mode === 'clues') tag.focus({ preventScroll: true }); if (mode === 'clues') hook.say(seen.window && seen.board ? 'Now you know why. Tap I’m done!' : seen.window ? 'Now tap the board.' : seen.board ? 'Now tap the window.' : 'Look at the window and at the board.', 'smile'); }, '6-8', function (id) { found(k, id); }) || shut;
        if (pic.contains(document.activeElement) && one('.fun .fun-hit')) one('.fun .fun-hit').focus({ preventScroll: true });
        return hook.say(k === 'board' ? 'These are all the flights. We fly to Sunny Island. Which one is ours?' : 'Look closely. What keeps our plane on the ground?', 'thinking');
      }
      if (mode === 'ask' && k === 'who') {
        var p = by(t.closest('.gt-who').dataset.who); heard[p.id] = true; pic.querySelector('.gt-who[data-who=' + p.id + ']').classList.add('is-happy'); face(p, p.clue[0]);
        if (Object.keys(heard).length === PEOPLE.length) hook.done('all');
        return hook.say(p.clue[1], p.clue[0], p.id);
      }
      if (mode === 'board' && k === 'door' && !pic.classList.contains('is-boarded')) {
        pic.classList.add('is-boarded'); hook.say('Welcome on board!', 'happy');
        PEOPLE.slice().reverse().forEach(function (p, i) { later(function () { p.sits = false; face(p, 'happy', 'wave'); ['.gt-who[data-who=' + p.id + ']'].concat(p === out ? [] : ['.gt-case[data-case=' + p.id + ']']).forEach(function (q) { var g = one(q); g.style.transform = 'translate(' + (1048 - p.x) + 'px,-150px)'; g.classList.add('is-gone'); }); }, 500 + i * 850); });
        if (comes) later(function () { pic.classList.add('walter-in'); hook.say('And there’s Walter! He made it.', 'happy'); }, 500 + 3 * 850);
        later(function () { pic.classList.add('is-shut'); hook.done('all'); }, 500 + 3 * 850 + (comes ? 3000 : 900));
      }
    }
    pic.addEventListener('click', tap); pic.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e); } });
    return { pic: pic, seat: seat,
      face: function (id, mood, arms) { var p = by(id); if (p) face(p, mood || moods[id] || 'smile', arms); if (id === 'grandpa' && one('.gt-walter')) { if (called && !comes) pic.classList.add('is-far'); one('.gt-walter').innerHTML = root.KidventureKids.draw('grandpa', { mood: mood || 'smile', arms: 'down' }); } },
      show: function (what) {
        if (what === 'sit') sit(by('momScarf') || PEOPLE[0]);
        if (what === 'far') { called = true; pic.classList.add('is-far'); clock(25); }
        if (what === 'wait') { comes = true; later(function () { pic.classList.remove('is-far'); }, 1800); clock(26); }
        if (/^leave/.test(what)) { late = what === 'leave5'; pic.classList.remove('is-far'); pic.classList.add('has-left-case'); clock(26); }
        if (what === 'help') pic.classList.add('has-mara');
        if (what === 'near') pic.classList.remove('is-far');
      },
      bar: function (name) {
        if (name === 'clues') return [['Look outside', seen.window], ['Read the board', seen.board]];
        if (name === 'ask') return PEOPLE.map(function (p) { return [p.name, heard[p.id]]; });
        if (name === 'weigh') return [['Weigh all three', out || Object.keys(on).length === PEOPLE.length], ['Choose one', out], ['Not too heavy', out && sum() <= LIMIT]];
      },
      start: function (name) {
        mode = name; if (name !== 'weigh') pic.classList.remove('is-loading');
        if (name === 'clues') hook.say('Tap the window or the board to see it up close.', 'smile');
        if (name === 'weigh') { pic.classList.add('is-clear'); if (Object.keys(on).length || out) { pic.classList.add('is-loading'); paper(); } hook.say('The scale is next to the suitcases. Tap Weigh!', 'smile'); }
        if (name === 'ask') { pic.classList.add('is-told'); hook.say(fresh ? 'Tap each person. Everyone knows something.' : 'Maybe someone saw Walter. Tap each person here.', 'thinking'); }
        if (name === 'board') { pic.classList.remove('is-far', 'is-stormy'); if (age === '6-8') clock(28); if (age === '11-12') clock(comes ? 40 : late ? 35 : 30); if (comes || late) one('.gt-time').textContent = comes ? '10:40' : '10:35'; open('Open'); hook.say(age === '6-8' ? 'Look, the sun is back! Tap the door.' : 'The light on the door is green. Tap the door!', 'happy'); }
      },
      end: function () { mode = ''; if (shut) shut(); pic.classList.remove('is-loading', 'is-told'); if (out) { one('.gt-case[data-case=' + out.id + ']').style.transform = 'translate(' + (278 - out.x - 76) + 'px,58px)'; pic.classList.add('has-later'); one('[data-thing=desk]').appendChild(one('.gt-case[data-case=' + out.id + ']')); } },
      help: function () { hook.say({ clues: seen.window ? 'You looked outside. Now look at the board.' : seen.board ? 'You looked at the board. Now look out of the window.' : 'Look at the window and at the board first.', weigh: out ? 'It’s still too heavy. Pick another suitcase.' : Object.keys(on).length < PEOPLE.length ? 'First weigh all three suitcases.' : 'It’s too heavy. Tap each suitcase to see when it’s needed. Then choose one for tomorrow.', ask: 'Someone hasn’t told you anything yet. Tap the people with a question mark.', board: pic.classList.contains('is-boarded') ? 'Wait until everyone is in.' : 'Tap the door to open it.' }[mode] || '', 'thinking'); },
      stop: function () { timers.forEach(clearTimeout); }
    };
  }
  root.PilotGate = { svg: svg, play: play };
})(typeof window !== 'undefined' ? window : this);

// ---- THE EXTRAS: two real things in every room that a child can play with. They never change the story.
(function (root) {
  var A = root.PilotArt, shape = A.shape, line = A.line, flat = A.flat, dot = A.dot, box = A.box, at = A.at, words = A.words, many = A.many, range = A.range;
  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', YELLOW = '#FFE07A', CORAL = '#F59A90', MINT = '#A5E3C1', GREEN = '#86CFA0', SKY = '#BFE3FB', BLUE = '#7DA0DC', STEEL = '#A9B6C9', DARK = '#23384F', PLUM = '#B9A8E6', ORANGE = '#F9B27C', WOOD = '#D9B083', PINK = '#F8B4D0';
  var CLOUD = 'M-92 28A28 28 0 0 1 -84 -22A34 34 0 0 1 -38 -42A46 46 0 0 1 42 -48A36 36 0 0 1 86 -14A24 24 0 0 1 84 30Q64 42 40 32Q8 44 -28 33Q-62 42 -92 28Z';
  function kid(id, mood, arms) { return root.KidventureKids.draw(id, { mood: mood || 'smile', arms: arms || 'down', mark: false }); }
  function cloud(x, y, s, o) { return at(x, y, 0, flat(CLOUD, WHITE, o || .95) + line('M-52 14q18 12 40 4M4 18q24 10 50 -2', 6, '#D7E9F8'), s); }
  function one(art, c) { return art.replace(/fill="(?!none)[^"]*"/g, 'fill="' + c + '"').replace(/stroke="[^"]*"/g, 'stroke="' + c + '"'); }
  function tick(x, y, s) { return '<g class="fun-tick">' + at(x, y, 0, dot(0, 0, 24, '#8ED3AC') + line('M-10 1L-3 9L11 -8', 7, WHITE), s || 1) + '</g>'; }
  function hit(id, name, art, cls) { return '<g class="fun-hit' + (cls ? ' ' + cls : '') + '" data-fun="' + id + '" tabindex="0" role="button" aria-label="' + name + '">' + art + '</g>'; }
  function panel(color, title, art) {
    return '<rect x="-700" y="-500" width="2600" height="2000" fill="' + INK + '" opacity=".45"/><g class="fun-panel">' + box(44, 44, 1112, 812, 50, color, 6) + box(68, 122, 1064, 710, 34, PAPER) + words(70 + 470, 100, 40, title, WHITE).replace('<text ', '<text class="fun-title" stroke="' + INK + '" stroke-width="9" paint-order="stroke" stroke-linejoin="round" ') + art +
      '<g class="fun-close" data-fun="close" tabindex="0" role="button" aria-label="Close">' + box(984, 58, 144, 54, 27, YELLOW) + words(1056, 95, 30, 'Close') + '</g></g>';
  }

  // ---- PICTURES that come back in several places
  var STARP = 'M0 -26L8 -9L26 -7L12 6L16 25L0 15L-16 25L-12 6L-26 -7L-8 -9Z';

  // ---- OUR PLANE FROM THE SIDE. The nose is on the right. 0,0 = the middle of the body. Designs like on real planes: d1 and d2 are the two colors of a design
  var BODY = 'M-404 -34C-380 -52 -300 -64 -210 -64H296C372 -64 432 -32 442 4C438 36 380 62 300 62H-150C-260 62 -370 14 -420 -16Q-424 -28 -404 -34Z', TAILFIN = 'M-392 -36L-452 -206Q-456 -222 -438 -222H-376Q-362 -222 -354 -208L-248 -62Z';
  var SHINE = shape(STARP, WHITE, 0);
  var THEMES = {
    stripe: { name: 'Stripes', c: { body: '#FFFFFF', belly: '#DCE4EE', tail: '#F59A90', d1: '#F59A90', d2: '#FFE07A', nose: '#FFFFFF', engine: '#EAF0F6', wing: '#CBD6E4' }, d1: 'M-440 -8Q0 8 460 -6V12Q0 26 -440 10Z', d2: 'M-440 14Q0 30 460 16V25Q0 40 -440 24Z', logo: function (c) { return flat('M-60 30L30 -46L52 -22L-30 48Z', c.d2) + flat('M-48 56L62 -36L74 -22L-24 70Z', WHITE, .9); } },
    wave: { name: 'Big wave', c: { body: '#FFFFFF', belly: '#FFFFFF', tail: '#7DA0DC', d1: '#7DA0DC', d2: '#A9D8F5', nose: '#FFFFFF', engine: '#7DA0DC', wing: '#CBD6E4' }, d1: 'M-440 -80H-236C-190 -60 -170 30 -20 40C120 48 200 50 330 80H-440Z', d2: 'M-236 -80H-200C-156 -56 -130 14 0 24C130 34 260 34 430 40L330 80C200 50 120 48 -20 40C-170 30 -190 -60 -236 -80Z', logo: function (c) { return line('M-46 14q16 -20 32 0t32 0t32 0M-34 38q16 -20 32 0t32 0t32 0', 12, WHITE) + dot(4, -28, 17, YELLOW, 0); } },
    sunset: { name: 'Sunny', c: { body: '#FFFFFF', belly: '#FFE07A', tail: '#F9B27C', d1: '#F9B27C', d2: '#FFE07A', nose: '#FFFFFF', engine: '#F9B27C', wing: '#CBD6E4' }, d1: 'M-440 -80H-150L-270 80H-440ZM-120 -80H-84L-204 80H-240Z', d2: 'M-56 -80H-32L-152 80H-176ZM-6 -80H8L-112 80H-126Z', logo: function () { return many(range(8), function (i) { return '<g transform="rotate(' + i * 45 + ')">' + line('M0 -34V-46', 9, WHITE) + '</g>'; }) + dot(0, 0, 24, WHITE, 0); } },
    night: { name: 'Night sky', c: { body: '#3F5488', belly: '#7DA0DC', tail: '#3F5488', d1: '#FFE07A', d2: '#FFFFFF', nose: '#FFFFFF', engine: '#3F5488', wing: '#CBD6E4' }, d1: many([[-330, -24, .8], [-190, 22, .75], [170, 22, .62], [-60, 20, .5]], function (s) { return star(s); }), d2: many([[-268, -46, .42], [-262, 12, .4], [-120, 26, .36], [226, 26, .4], [330, 22, .5], [60, 22, .36], [-368, -14, .34]], function (s) { return star(s); }), logo: function (c) { return flat('M14 -40A42 42 0 1 0 38 30A34 34 0 0 1 14 -40Z', c.d1); } },
    hills: { name: 'Mountains', c: { body: '#FFFFFF', belly: '#86CFA0', tail: '#86CFA0', d1: '#86CFA0', d2: '#A9D8F5', nose: '#FFFFFF', engine: '#86CFA0', wing: '#CBD6E4' }, d2: 'M-440 80V-30L-392 -58L-330 -8L-270 -50L-196 12L-140 -14L-60 34L10 10L90 44V80Z', d1: 'M-440 80V6L-380 -26L-310 18L-250 -14L-160 38L-100 18L-20 48L60 34L160 80Z', logo: function (c) { return flat('M-58 42L-14 -36L10 2L24 -18L60 42Z', WHITE) + flat('M-28 -10L-14 -36L2 -10L-8 -2L-16 -12Z', c.d2); } },
    fun: { name: 'Confetti', c: { body: '#FFFFFF', belly: '#F8A8CB', tail: '#B9A8E6', d1: '#B9A8E6', d2: '#F8A8CB', nose: '#F8A8CB', engine: '#B9A8E6', wing: '#CBD6E4' }, d1: many([[-350, -20, 24], [-268, -44, 17], [-290, 8, 20], [-196, 20, 24], [-90, 24, 15], [10, 22, 10], [116, 24, 7]], ball), d2: many([[-310, -34, 13], [-226, -10, 17], [-150, 36, 14], [-140, 8, 11], [-44, 34, 12], [60, 30, 9], [-396, -28, 12]], ball), logo: function () { return shape('M0 34C-48 4 -38 -34 -14 -32C-4 -30 0 -20 0 -16C0 -20 4 -30 14 -32C38 -34 48 4 0 34Z', WHITE, 0); } }
  };
  function star(s) { return 'M' + s[0] + ' ' + (s[1] - 26 * s[2]) + many([[8, 17], [18, 2], [-14, 13], [4, 19], [-16, -10], [-16, 10], [4, -19], [-14, -13], [18, -2]], function (p) { return 'l' + (p[0] * s[2]).toFixed(1) + ' ' + (p[1] * s[2]).toFixed(1); }) + 'Z'; }
  function ball(s) { return 'M' + (s[0] - s[2]) + ' ' + s[1] + 'a' + s[2] + ' ' + s[2] + ' 0 1 0 ' + s[2] * 2 + ' 0a' + s[2] + ' ' + s[2] + ' 0 1 0 ' + -s[2] * 2 + ' 0Z'; }
  var painted = { theme: 'stripe', c: Object.assign({}, THEMES.stripe.c), on: false };
  function rim(x, y, r) { return dot(x, y, r, '#5D6884') + dot(x, y, r * .52, '#EDF1F7', 3.4) + dot(x, y, r * .15, '#8E9DB8', 0); }
  function side(o) {
    o = o || {}; var T = THEMES[o.theme || painted.theme], c = o.c || painted.c, id = 'fn-side' + (++side.n), clip = ' clip-path="url(#' + id + ')"';
    function p(k, art) { return o.big ? '<g class="fun-hit pt-part" data-fun="part-' + k + '" tabindex="0" role="button" aria-label="Paint the ' + PART[k] + '">' + art + '</g>' : art; }
    var out = '<g class="fun-plane">' + shape('M-322 -10L-470 -40Q-482 -40 -476 -30L-430 6L-300 14Z', '#DCE4EE') + p('tail', '<g class="fun-tailfin">' + '<clipPath id="' + id + 't"><path d="' + TAILFIN + '"/></clipPath>' + shape(TAILFIN, c.tail) + '<g pointer-events="none" clip-path="url(#' + id + 't)"><g transform="translate(-372 -136) scale(.92)">' + T.logo(c) + '</g></g>' + shape(TAILFIN, 'none').replace('/>', ' pointer-events="none"/>') + '</g>') +
      '<clipPath id="' + id + '"><path d="' + BODY + '"/></clipPath>' + p('body', flat(BODY, c.body)) + p('belly', '<path' + clip + ' d="M-440 20Q0 36 460 14V80H-440Z" fill="' + c.belly + '"/>') + (T.logo === THEMES.hills.logo ? ['d2', 'd1'] : ['d1', 'd2']).map(function (k) { return p(k, '<path' + clip + ' d="' + T[k] + '" fill="' + c[k] + '"/>'); }).join('') + p('nose', '<path' + clip + ' d="M392 -70H460V80H392Q418 4 392 -70Z" fill="' + c.nose + '"/>' + '<path' + clip + ' d="M392 -70Q418 4 392 80" fill="none" stroke="' + INK + '" stroke-width="3.4"/>') + shape(BODY, 'none').replace('/>', ' pointer-events="none"/>') + '<g pointer-events="none">' +
      many(range(12), function (i) { return box(-250 + i * 40, -40, 20, 27, 9, '#8CC8F5', 3.6) + line('M' + (-245 + i * 40) + ' -31V-26', 3.4, WHITE); }) + line('M-190 -56H240', 4, WHITE, ' opacity=".7"') + shape('M352 -44L394 -36Q414 -24 424 -10L362 -12Q350 -28 352 -44Z', '#8CC8F5') + flat('M366 -38L378 -36L384 -14L370 -14Z', WHITE, .5) +
      box(268, -44, 42, 82, 9, '#EFF3F8', 3.6) + box(280, -35, 18, 22, 8, '#8CC8F5', 3.2) + line('M302 2V12', 4.5) +
      // the big door for suitcases and the wheels
      '<g class="fun-hold">' + box(-218, 2, 74, 50, 8, DARK, 4) + '<g class="fun-holddoor">' + box(-218, 2, 74, 50, 8, '#EFF3F8', 4) + line('M-190 42h18', 4.5) + '</g></g>' +
      line('M-20 60V112', 15) + line('M-20 60V112', 6, STEEL) + rim(-42, 122, 25) + rim(4, 122, 25) + line('M330 56V116', 13) + line('M330 56V116', 5, STEEL) + rim(330, 126, 20) + '</g>' +
      p('engine', shape('M70 40H122L112 66H62Z', '#DCE4EE', 4) + shape('M52 58H136Q154 60 154 82T136 106H56Q40 104 40 82T52 58Z', c.engine) + '<ellipse cx="146" cy="82" rx="11" ry="23" fill="' + DARK + '" stroke="' + INK + '" stroke-width="4"/>' + line('M62 70H112', 5, WHITE)) + p('wing', shape('M110 26L-116 116Q-130 124 -112 126H-66Q-54 126 -40 118L176 34Q150 22 110 26Z', c.wing) + line('M96 38L-92 114', 4, WHITE)) + '</g>';
    return o.thick ? out.replace(/stroke-width="([\d.]+)"/g, function (m, w) { return 'stroke-width="' + (w * o.thick).toFixed(1) + '"'; }) : out;
  }
  side.n = 0;

  // =====================================================================
  // THE PLACES around our airport
  // =====================================================================
  function tree(x, y, s) { return at(x, y, 0, line('M0 26V6', 7) + line('M0 26V6', 3, '#B98A66') + shape('M0 -30C16 -30 22 -14 16 0C10 12 -10 12 -16 0C-22 -14 -16 -30 0 -30Z', '#7CC593', 4) + line('M-7 -14Q-3 -20 3 -20', 3, '#C6EBC8'), s || 1); }
  function palm(x, y, s) { return at(x, y, 0, line('M0 40Q10 10 2 -20', 11) + line('M0 40Q10 10 2 -20', 5, '#D3A56A') + many([[-1, 1], [1, 1]], function (f) { return '<g transform="translate(2 -22) scale(' + f[0] + ' 1)">' + shape('M0 0C14 -20 36 -18 44 2C30 -6 14 -4 0 0Z', '#7CC593', 4) + shape('M0 0C20 -4 34 8 32 24C22 10 12 4 0 0Z', '#94D6A6', 4) + '</g>'; }) + dot(-3, -18, 5, ORANGE, 3) + dot(7, -17, 5, ORANGE, 3), s || 1); }
  function land(d, c, sand) { return shape(d, sand || '#F7E3B0', 5) + '<g transform="scale(.8 .74)">' + flat(d, c) + '</g>'; }
  // ----- Every place rises out of the sea: shallow water, foam, wet sand, beach, and a step up to the grass -----
  // One outline for everything on an island: 4 around things, 2.6 inside them, however big or small they are drawn
  function even(art) {
    var sizes = [1];
    return art.replace(/<g\b[^>]*>|<\/g>|<[^>]*stroke="#514168"[^>]*>/g, function (t) {
      var now = sizes[sizes.length - 1];
      if (t === '</g>') { sizes.pop(); return t; }
      if (!t.indexOf('<g')) { var k = t.match(/scale\((-?[\d.]+)/); sizes.push(now * (k ? Math.abs(k[1]) : 1)); return t; }
      return t.replace(/stroke-width="([\d.]+)"/, function (m, w) { return 'stroke-width="' + ((w > 3.3 ? 4 : 2.6) / now).toFixed(2) + '"'; });
    });
  }
  function tint(d, c, o, m) { return '<path d="' + d + '" fill="' + c + '" opacity="' + (o || 1) + '"' + (m ? ' transform="' + m + '"' : '') + '/>'; }
  function isle(d, g, c) {
    c = c || ['#BFE3B4', '#8FC79C', '#D6F0C8'];
    return tint(d, '#8FD8E2', .55, 'translate(0 12) scale(1.2 1.26)') + tint(d, '#C4EEF0', .9, 'translate(0 11) scale(1.12 1.15)') + '<path d="' + d + '" transform="translate(0 11) scale(1.065 1.07)" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-dasharray="58 9 30 7"/>' +
      shape(d, '#D8B98C', 5).replace('/>', ' transform="translate(0 11)"/>') + shape(d, '#F8E6BC', 4) + (g ? '<g transform="translate(0 2)">' + shape(g, c[1], 4) + '</g><g transform="translate(0 -7)">' + shape(g, c[0], 4) + tint(g, c[2], .8, 'translate(-6 -7) scale(.8 .62)') + '</g>' : '');
  }
  function leafy(x, y, s, c) { c = c || ['#8CCB98', '#6FB484', '#B4E2B4']; return at(x, y, 0, '<ellipse cx="4" cy="2" rx="25" ry="7" fill="#5B8F70" opacity=".3"/>' + shape('M-5 1L-4 -24H5L6 1Q0 4 -5 1Z', WOOD, 3.6) + shape('M-26 -30C-34 -46 -20 -58 -12 -56C-8 -72 16 -72 20 -56C34 -54 36 -36 24 -28C18 -18 -18 -18 -26 -30Z', c[0], 4) + flat('M-23 -31C-10 -26 14 -28 22 -48C32 -44 32 -34 23 -30C16 -21 -16 -20 -23 -31Z', c[1]) + flat('M-13 -50C-9 -62 4 -65 9 -60C2 -59 -6 -54 -8 -47Z', c[2]), s); }
  function palmy(x, y, s, f) { return at(x, y, 0, '<g transform="scale(' + (f ? -1 : 1) + ' 1)"><ellipse cx="6" cy="2" rx="22" ry="6" fill="#B08D5B" opacity=".35"/>' + shape('M-7 2C-2 -20 2 -40 12 -62L20 -58C12 -38 8 -18 7 2Z', '#D3A679', 4) + line('M-2 -12L6 -10M2 -26L10 -23M6 -40L14 -37', 2.6, '#9A7148') +
      many([[18, '#6FB484'], [-28, '#8CCB98'], [152, '#6FB484'], [205, '#8CCB98'], [-82, '#A7DBA9']], function (q) { return '<g transform="translate(17 -61) rotate(' + q[0] + ')">' + shape('M0 0C14 -15 36 -14 48 4C40 2 37 2 34 6C30 2 26 2 22 6C18 2 12 2 0 0Z', q[1], 3.600) + '</g>'; }) + dot(12, -55, 5.500, '#A9764A', 3) + dot(22, -54, 5.500, '#A9764A', 3) + '</g>', s); }
  function wave(l) { return many(l, function (w) { return line('M' + w[0] + ' ' + w[1] + 'q9 -8 18 0t18 0', 4, WHITE); }); }
  var ISLAND = 'M-146 12C-152 -30 -98 -58 -40 -52C-4 -66 56 -62 88 -48C132 -40 156 -10 142 20C128 52 62 60 14 54C-40 68 -132 56 -146 12Z';
  function airport() {
    return isle('M-164 12C-168 -44 -90 -72 -20 -62C66 -80 160 -44 158 12C152 62 66 74 -6 66C-90 80 -158 60 -164 12Z', 'M-146 8C-148 -38 -84 -60 -18 -52C60 -66 142 -34 140 8C132 46 60 56 -6 50C-84 62 -140 46 -146 8Z') +
      shape('M-122 24L88 -26L112 0L-100 54Z', '#A9B4C6', 4) + flat('M-100 54L112 0L109 -4L-104 48Z', '#8E9AB0') + line('M-74 34L62 1', 4, WHITE, ' stroke-dasharray="13 11"') + many([0, 1, 2], function (i) { return line('M' + (-108 + i * 5) + ' ' + (29 + i * 7) + 'l15 -4M' + (76 + i * 6) + ' ' + (-14 + i * 6) + 'l14 -3', 3.400, WHITE); }) +
      shape('M-108 -20V-58H8V-20Z', '#FBFCFE', 4) + flat('M-8 -56H6V-22H-8Z', '#DCE4EE') + shape('M-118 -56Q-50 -96 18 -56Z', BLUE, 4) + flat('M-50 -73Q-16 -72 10 -59H-50Z', '#6F92D0') + box(-98, -48, 78, 17, 3, '#A9DAF2', 3.4) + line('M-78 -47V-32M-58 -47V-32M-38 -47V-32', 2.6) + line('M-92 -44L-86 -35M-52 -44L-46 -35', 2.4, WHITE) + shape('M-15 -20V-38H0V-20Z', CORAL, 3) +
      shape('M58 -20L62 -84H84L88 -20Z', '#FBFCFE', 4) + flat('M75 -82H82L86 -22H75Z', '#DCE4EE') + line('M62 -54H84', 5, CORAL) + shape('M50 -86L55 -112H91L96 -86Z', '#A9DAF2', 4) + line('M67 -110L65 -88M80 -110L82 -88', 2.600) + box(46, -88, 54, 8, 3, STEEL, 3.4) + shape('M50 -112Q73 -134 96 -112Z', BLUE, 4) + line('M73 -122V-140', 3.4) + dot(73, -142, 4, CORAL, 3);
  }
  function beach() {
    return isle(ISLAND, 'M-20 -20C-14 -50 54 -54 84 -40C122 -32 136 -8 124 8C104 22 70 8 40 12C10 12 -22 4 -20 -20Z') + // the little beach hut
      '<g transform="translate(66 -10) scale(1.18)">' + shape('M-26 4V-28H26V4Z', '#F2D3A4', 4) + flat('M10 -26H24V2H10Z', '#DDB67F') + box(-8, -19, 17, 22, 2, '#7DA0DC', 3) + shape('M-38 -24L-16 -54H16L38 -24Q26 -18 20 -25Q12 -17 4 -25Q-6 -17 -13 -25Q-24 -17 -38 -24Z', '#F0C46C', 4) + flat('M4 -52H15L35 -25Q26 -21 20 -28Q13 -20 8 -26Z', '#DDA94F') + line('M-13 -46L-19 -33M2 -47V-34', 2.600, '#C9953F') + '</g>' +
      palmy(2, -4, 1.2, 1) +
      // umbrella and towel
      flat('M-104 32Q-76 22 -44 32Q-76 42 -104 32Z', '#D9B98A', .7) + shape('M-66 24L-24 24L-10 40L-54 40Z', '#9CC4F4', 4) + line('M-52 24L-39 40M-38 24L-25 40', 5, WHITE) + line('M-84 32V-24', 8) + line('M-84 32V-24', 3, WHITE) +
      shape('M-132 -16C-128 -48 -108 -62 -84 -62C-60 -62 -40 -48 -36 -16Q-44 -25 -52 -16Q-60 -25 -68 -16Q-76 -25 -84 -16Q-92 -25 -100 -16Q-108 -25 -116 -16Q-124 -25 -132 -16Z', CORAL, 4) + flat('M-114 -18C-112 -42 -100 -56 -87 -59C-94 -46 -98 -34 -99 -19Q-107 -26 -114 -18ZM-69 -19C-70 -34 -74 -46 -81 -59C-68 -56 -56 -42 -54 -18Q-61 -26 -69 -19Z', WHITE) + shape('M-132 -16C-128 -48 -108 -62 -84 -62C-60 -62 -40 -48 -36 -16Q-44 -25 -52 -16Q-60 -25 -68 -16Q-76 -25 -84 -16Q-92 -25 -100 -16Q-108 -25 -116 -16Q-124 -25 -132 -16Z', 'none', 4) + dot(-84, -65, 4, YELLOW, 3) +
      '<g class="mp-ball">' + dot(26, 34, 13, WHITE, 4) + flat('M26 23A11 11 0 0 1 37 34H26ZM26 45A11 11 0 0 1 15 34H26Z', '#7FCFC8') + '</g>';
  }
  function greenBay() {
    return isle(ISLAND, 'M-130 6C-132 -28 -86 -48 -36 -42C0 -54 54 -50 82 -38C118 -30 134 -8 122 8C96 22 40 12 14 16C-20 24 -36 46 -70 40C-108 38 -128 28 -130 6Z') +
      leafy(-100, 6, 1) + leafy(-34, -4, 1) + leafy(-68, 18, 1.2, ['#A3D6A0', '#80BE8B', '#C6EBBE']) +
      '<g transform="translate(50 -14) scale(1.12)">' + shape('M22 -48V-66H33V-40Z', '#E8A48F', 3.400) + shape('M-30 26V-22L4 -50L38 -22V26Z', '#FFF3CF', 4) + flat('M20 -34L36 -21V24H20Z', '#EAD8A6') + shape('M-40 -18L4 -56L48 -18L39 -12L4 -42L-31 -12Z', CORAL, 4) + box(-5, 0, 18, 26, 3, '#7DA0DC', 3.4) + dot(8, 14, 1.800, YELLOW, 0) + box(-24, -8, 14, 14, 2, '#A9DAF2', 3) + line('M-17 -8V6M-24 -1H-10', 2.200) + dot(4, -26, 5.500, '#A9DAF2', 3) + '</g>' +
      '<g class="mp-boat"><g transform="translate(104 66)">' + '<ellipse cx="0" cy="18" rx="46" ry="8" fill="#6FB6DC" opacity=".5"/>' + shape('M-34 0H36L25 17H-24Z', CORAL, 4) + flat('M-30 9H29L24 15H-23Z', '#D97068') + line('M0 0V-52', 5) + shape('M5 -50C24 -40 32 -22 32 -7H5Z', WHITE, 4) + flat('M7 -14H30L31 -9H7Z', '#DCE4EE') + shape('M-5 -42L-26 -7H-5Z', YELLOW, 4) + line('M-40 19q9 -8 18 0t18 0t18 0t18 0', 4.500, WHITE) + '</g></g>';
  }
  function lighthouse() {
    var R = 'M-104 34C-112 12 -88 0 -72 -8L-54 -30L-20 -38L12 -34L40 -40L62 -18L88 -6C108 4 112 24 98 36C64 52 -70 52 -104 34Z';
    return tint(R, '#8FD8E2', .55, 'translate(0 6) scale(1.2 1.22)') + tint(R, '#C4EEF0', .9, 'translate(0 5) scale(1.1 1.14)') + '<path d="' + R + '" transform="translate(0 7) scale(1.05 1.05)" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="46 9 26 7" stroke-linecap="round"/>' +
      '<g class="mp-beam">' + flat('M-22 -112L190 -156V-68Z', '#FFF0A8', .8) + '</g>' + shape(R, '#C9C5DB', 5) + flat('M62 -16L86 -4C104 5 108 22 96 33C70 44 30 46 4 46L30 18L22 -4L40 -36Z', '#A9A4C4') + flat('M-54 -28L-20 -35L-32 -12L-66 -2Z', '#E2DFEE') + line('M-88 20L-62 10L-44 22M-20 34L4 22L24 30M58 16L78 22', 3.400, '#8781AB') +
      flat('M-62 -14L-54 -30L-20 -38L12 -34L40 -40L60 -20Q30 -26 6 -20Q-30 -16 -62 -14Z', '#A3D6A0') + line('M-62 -14L-54 -30L-20 -38L12 -34L40 -40L60 -20', 4) +
      // the keeper's house and the tower
      '<g transform="translate(34 -28)">' + shape('M-20 6V-18H26V6Z', '#FFF3CF', 4) + flat('M14 -16H24V4H14Z', '#EAD8A6') + shape('M-28 -16L-16 -36H22L34 -16Z', '#7DA0DC', 4) + flat('M2 -34H21L31 -18H4Z', '#6786C6') + box(-10, -10, 11, 16, 2, CORAL, 3) + box(8, -10, 11, 9, 2, '#A9DAF2', 3) + '</g>' +
      '<g transform="translate(-22 0)">' + shape('M-23 -26L-14 -98H14L23 -26Q0 -18 -23 -26Z', '#FFFFFF', 4) + flat('M-20.500 -46L-17.500 -68Q0 -62 17.500 -68L20.500 -46Q0 -39 -20.500 -46Z', '#EE7F7F') + flat('M-15.500 -86L-14 -97H14L15.500 -86Q0 -81 -15.500 -86Z', '#EE7F7F') + flat('M6 -97H13L21 -27Q14 -23 8 -23Z', '#8E84B4', .28) + shape('M-6 -23V-36Q0 -44 6 -36V-23Z', '#7DA0DC', 3) + box(-4, -80, 8, 10, 3, '#A9DAF2', 2.800) +
      box(-21, -104, 42, 8, 3, STEEL, 3.6) + line('M-19 -104V-113M19 -104V-113M-19 -112H19', 2.800) + box(-11, -126, 22, 22, 3, '#FFE07A', 3.6) + line('M-4 -124L-6 -108', 3, WHITE) + shape('M-17 -125Q0 -148 17 -125Z', '#EE7F7F', 4) + dot(0, -141, 4, YELLOW, 3) + '</g>' + wave([[-128, 48], [92, 50]]);
  }
  function volcano() {
    var C = 'M-104 22C-78 -4 -58 -46 -34 -92Q0 -106 34 -92C54 -48 76 -6 106 22Q0 48 -104 22Z';
    return '<g class="mp-smoke">' + dot(2, -112, 17, WHITE, 4) + dot(22, -136, 22, WHITE, 4) + flat('M8 -128C10 -114 34 -112 41 -128C44 -112 14 -102 8 -128Z', '#D9D5E8') + dot(-4, -160, 15, WHITE, 4) + flat('M-15 -154C-10 -147 4 -147 8 -156C6 -142 -12 -142 -15 -154Z', '#D9D5E8') + '</g>' + isle(ISLAND, 'M-130 8C-132 -24 -86 -40 -36 -36C0 -44 54 -42 82 -34C118 -28 134 -8 122 12C96 40 -96 48 -130 8Z', ['#A3D6A0', '#80BE8B', '#C6EBBE']) +
      shape(C, '#B3A2DC', 5) + flat('M10 -98Q26 -97 33 -91C53 -47 75 -7 103 21Q72 32 34 34C48 10 22 -14 32 -36C14 -52 18 -76 10 -98Z', '#9483C4') + flat('M-31 -88C-52 -48 -68 -12 -90 14Q-74 20 -60 20C-50 -8 -52 -36 -26 -66Z', '#CDBFEE') +
      // warm lava runs down the side
      shape('M-35 -91Q0 -104 35 -91L41 -78C34 -66 28 -72 24 -62C20 -46 8 -46 6 -62C4 -72 -4 -70 -6 -56C-6 -28 -14 -6 -20 -8C-28 -10 -22 -36 -24 -54C-26 -66 -38 -62 -41 -78Z', '#F28F7C', 4) + flat('M-27 -80C-22 -70 -16 -74 -16 -58C-16 -44 -18 -30 -19 -18C-12 -32 -10 -48 -11 -62C-12 -74 2 -80 8 -72Q-6 -84 -27 -80Z', '#FFD98A') +
      '<ellipse cx="0" cy="-92" rx="33" ry="9" fill="#6E5C9E" stroke="' + INK + '" stroke-width="4"/><ellipse cx="0" cy="-90" rx="22" ry="5" fill="#F59A90"/><ellipse cx="0" cy="-89" rx="12" ry="2.600" fill="#FFE07A"/>' + leafy(-100, 28, 1, ['#A3D6A0', '#80BE8B', '#C6EBBE']) + leafy(102, 28, 1);
  }
  // The whale is IN the water: a window cuts it off at the surface, so only what is above the sea shows
  function whale() {
    return '<ellipse cx="0" cy="24" rx="112" ry="17" fill="#6FB6DC" opacity=".6"/><svg x="-170" y="-260" width="340" height="286" viewBox="-170 -260 340 286"><g class="mp-spout">' + line('M-26 -50Q-30 -88 -56 -92M-26 -50Q-22 -88 4 -92M-26 -50V-102', 10) + line('M-26 -50Q-30 -88 -56 -92M-26 -50Q-22 -88 4 -92M-26 -50V-102', 5.500, '#CDEBFA') + '</g><g class="mp-whale">' +
      shape('M-92 14C-96 -34 -58 -58 -16 -52C30 -48 48 -18 66 -18C74 -32 58 -50 72 -56C86 -58 92 -46 96 -38C106 -50 126 -48 124 -32C120 -10 102 2 90 8C78 46 26 52 -12 50C-60 50 -90 40 -92 14Z', '#8FB1EE') + flat('M-60 -36C-36 -54 6 -50 26 -32C8 -40 -34 -44 -60 -36Z', '#B9D0F8') + flat('M88 6C76 42 26 49 -12 47C-20 47 -30 46 -38 45C10 42 56 26 68 -8Z', '#7391D2') + flat('M-88 22C-50 34 0 36 44 24C28 44 6 47 -12 47C-52 47 -80 40 -88 22Z', WHITE) + line('M-72 30Q-40 38 -2 37', 2.600, '#B9C7E4') + shape('M-10 14C-4 36 14 44 26 38C22 24 10 10 -10 14Z', '#7391D2', 4) + dot(-58, -4, 6, INK, 0) + dot(-60, -6, 2, WHITE, 0) + line('M-84 14Q-68 24 -54 14', 4) + dot(-45, 6, 6, '#F6B7BE', 0) + shape('M-33 -53Q-26 -58 -19 -53', 'none', 4) +
      '</g></svg><g class="mp-foam">' + line('M-104 27q13 -12 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0', 7, WHITE) + line('M-70 42q12 -9 24 0t24 0M20 44q12 -9 24 0t24 0', 4, WHITE) + '</g>';
  }
  var PLACES = [
    { id: 'city', name: 'Our airport', x: 274, y: 640, ly: 108, art: even(airport()) },
    { id: 'sunny', name: 'Sunny Island', x: 926, y: 342, ly: 104, art: even(beach()) },
    { id: 'bay', name: 'Green Bay', x: 930, y: 630, ly: 118, art: even(greenBay()) },
    { id: 'smoke', name: 'Smoke Mountain', x: 274, y: 376, ly: 104, art: even(volcano()) },
    { id: 'light', name: 'Lighthouse Rock', x: 604, y: 424, ly: 92, art: even(lighthouse()) }
  ], WHALE = { id: 'whale', name: 'Whale Sea', art: even(whale()) };
  function placesFor(age) { return PLACES.filter(function (p) { return age !== '6-8' || p.id !== 'light'; }); }
  function place(id) { return id === 'whale' ? WHALE : PLACES.filter(function (p) { return p.id === id; })[0]; }
  // =====================================================================
  // COCKPIT 1: THE MAP. The plane follows the finger. People wait, and the child decides who flies first and which way to go.
  // =====================================================================
  var FROM_ABOVE = '<g class="mp-me">' + shape('M0 -34C8 -34 11 -18 11 -10L38 12V22L11 13L8 28L20 38V44L0 40L-20 44V38L-8 28L-11 13L-38 22V12L-11 -10C-11 -18 -8 -34 0 -34Z', YELLOW, 4) + line('M0 -22V20', 4, WHITE) + '</g>';
  // four groups of skin tones: every flight takes people from different groups
  var TRAVELERS = [[['traveler4', 'Lena'], ['dadBeard', 'Finley'], ['mom', 'Nora']], [['traveler1', 'Hugo'], ['traveler3', 'Mrs. Park'], ['momScarf', 'Salma'], ['grandma', 'Grandma Jo']], [['dadBald', 'Mr. Reyes'], ['nana', 'Nana Lou']], [['traveler2', 'Rita'], ['traveler5', 'Kofi'], ['momCurly', 'Carla']]], RINGS = ['#FFE07A', '#A5E3C1', '#F8B9D4', '#CDBFF2'];
  var SHORT = { city: 'Airport', sunny: 'Sunny', bay: 'Bay', light: 'Light', smoke: 'Smoke' }, PUMPS = ['city', 'bay'];
  function mixed(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), k = l[i]; l[i] = l[j]; l[j] = k; } return l; }
  function face(id, mood, s) { return '<g transform="translate(0 ' + 8 * s / .31 + ') scale(' + s + ')">' + root.KidventureKids.draw(id, { mood: mood, place: 'face', mark: false }) + '</g>'; }
  function pump(x, y, s) { return at(x, y, 0, box(-15, -30, 30, 52, 6, '#F59A90', 4) + box(-9, -23, 18, 14, 3, WHITE, 3) + line('M15 -14H22V10Q22 17 28 16V-10', 4) + box(-21, 20, 42, 9, 4, STEEL, 3.6), s); }
  function storm() { return shape(CLOUD, '#8494BC', 5) + line('M-52 14q18 12 40 4M4 18q24 10 50 -2', 6, '#66779F') + shape('M10 36L-12 68H4L-6 98L28 58H12L22 36Z', '#FFE07A', 5); }
  // The words at the top of a close-up. They change while the child plays
  function note(x, y, w) { return '<g class="fun-note" pointer-events="none">' + box(x - w / 2, y - 29, w, 58, 29, WHITE, 4) + words(x, y + 10, 27, '') + '</g>'; }
  function tellIn(g) { var n = g.querySelector('.fun-note'), t = n.querySelector('text'); return function (s, loud) { if (t.textContent === s && !loud) return; t.textContent = s; t.setAttribute('font-size', s.length > 42 ? 24 : s.length > 35 ? 25 : 27); again(n, loud ? 'is-loud' : 'is-new'); n.classList.remove(loud ? 'is-new' : 'is-loud'); }; }
  var evas = 0;
  function eva(x, y, size, cls) { var id = 'mp-eva-' + (++evas); return '<g class="' + cls + '"><clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + (size - 2) + '"/></clipPath>' + dot(x, y, size, '#F1E7FB', 4) + '<g clip-path="url(#' + id + ')"><g transform="translate(' + x + ' ' + y + ') scale(' + size / 62 + ') translate(-120 -78)">' + A.owlArt('happy').replace('<svg ', '<svg x="-4" y="-14" width="248" height="246" overflow="visible" ') + '</g></g>' + dot(x, y, size, 'none', 4) + '</g>'; }
  var POINTER = shape('M-10 8C-10 -6 12 -6 12 8V52C16 44 32 44 34 56C40 48 54 50 55 62C62 56 74 60 74 72V104C74 132 56 146 30 146C6 146 -4 136 -16 118L-42 80C-50 66 -34 56 -24 66L-10 82Z', WHITE, 5) + line('M12 52V78M34 58V80M55 64V82', 4);
  // The first thing the child sees: what this game is about
  function intro(n) {
    return '<g class="mp-intro"><rect x="70" y="118" width="1060" height="726" rx="20" fill="' + INK + '" opacity=".5"/>' + box(250, 250, 700, 430, 40, WHITE, 5) + eva(374, 384, 84, 'mp-big') +
      many(['You are the pilot today!', n + ' people want to fly', 'with you.'], function (t, i) { return words(690, 336 + i * 48, i ? 34 : 38, t); }) + many(['Pick them up. Then bring them to the place', 'they want to go. I’ll show you every step!'], function (t, i) { return words(600, 514 + i * 42, 30, t); }) +
      hit('go', 'Let’s go', box(480, 594, 240, 66, 33, YELLOW, 5) + words(600, 638, 32, 'Let’s go!')) + '</g>';
  }
  function map(wet, age) {
    var P = 'M92 164L300 146L510 168L720 146L920 166L1108 148V790L920 808L720 788L510 810L300 788L92 806Z', old = age === '11-12';
    return '<clipPath id="mp-c"><path d="' + P + '"/></clipPath>' + flat('M100 176L300 160L1120 162V802L300 802L104 818Z', INK, .16) + '<g class="mp-map" clip-path="url(#mp-c)"><rect x="80" y="130" width="1040" height="700" fill="#A9DCF1"/>' + flat('M80 420C240 380 330 470 480 420S760 360 880 440S1060 420 1130 400V560C1000 600 900 500 760 560S420 620 300 540S140 560 80 580Z', '#9BD3EC', .55) +
      many([[500, 262], [1040, 224], [520, 520], [650, 676], [1052, 500], [118, 520]], function (w) { return line('M' + w[0] + ' ' + w[1] + 'q12 -10 24 0t24 0', 5, WHITE); }) + many([], function (x, i) { return flat('M' + x + ' 130H' + (x + (i % 2 ? 60 : -60)) + 'V830H' + x + 'Z', i % 2 ? WHITE : INK, i % 2 ? .22 : .05) + line('M' + x + ' 140V820', 2.6, '#94C6E0'); }) +
      many(placesFor(age), function (p) { return hit('to-' + p.id, 'Fly to ' + p.name, '<g transform="translate(' + p.x + ' ' + p.y + ')"><rect x="-140" y="-110" width="280" height="210" fill="transparent"/><g transform="scale(.92)">' + p.art + '</g>' + (old && PUMPS.indexOf(p.id) >= 0 ? pump(p.id === 'city' ? 112 : -108, p.id === 'city' ? 18 : 26, 1) : '') + '<text y="' + p.ly + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="30" text-anchor="middle" fill="' + INK + '" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">' + p.name + '</text></g>', 'mp-place mp-' + p.id); }) +
      many([0], function () { return '<g class="mp-storm" pointer-events="none">' + storm() + '</g>'; }) + '<g class="mp-aim" pointer-events="none" opacity="0"><circle r="24" fill="none" stroke="#EE7F7F" stroke-width="6" stroke-dasharray="12 9"/></g><g class="mp-plane" pointer-events="none"><g class="mp-shake">' + FROM_ABOVE + '</g></g><g class="mp-next" pointer-events="none" opacity="0"><ellipse class="mp-ring" cy="-22" rx="146" ry="98" fill="none" stroke="#FFC93C" stroke-width="11"/><g class="mp-hand"><g transform="translate(48 -34) scale(.6)">' + POINTER + '</g></g></g><g class="mp-waits" pointer-events="none"></g>' +
      '</g>' + shape(P, 'none', 5).replace('/>', ' pointer-events="none"/>') +
      // who is on board, and how much fuel is left
      '<g class="mp-seats" pointer-events="none">' + box(old ? 380 : 446, 712, old ? 398 : 306, 80, 28, WHITE, 5) + many([0, 1], function (i) { return dot((old ? 424 : 490) + i * 144, 752, 30, '#E6EBF3', 4); }) + '<g class="mp-aboard"></g>' + (old ? pump(694, 756, .72) + box(714, 738, 58, 28, 9, '#E6EBF3', 4) + '<rect class="mp-fuel" x="717" y="741" width="52" height="22" rx="7" fill="#7FD3A8"/>' : '') + '</g>' + note(650, 168, 560) + '<g pointer-events="none">' + eva(334, 166, 46, 'mp-eva') + '</g>' +
      '<g class="mp-more">' + hit('more', 'Fly with new people', box(472, 610, 236, 66, 33, YELLOW, 5) + words(590, 653, 30, 'New people')) + '</g>' + intro(age === '6-8' ? 'Three' : 'Four');
  }
  function playMap(g, point, host, age) {
    var ALL = placesFor(age), one_ = function (q) { return g.querySelector(q); }, plane = one_('.mp-plane'), aim = one_('.mp-aim'), tell = tellIn(g), storms = Array.from(g.querySelectorAll('.mp-storm')), old = age === '11-12';
    var home = place('city'), x = home.x - 96, y = home.y + 16, a = Math.PI / 4, v = 0, size = 1, goal = null, spot = home, held = false, people = [], fuel = 100, last = 0, clock = 0, bumped = -9, warned = false, dry = false, wait = 0, left = 0;
    function near(p) { return ALL.filter(function (q) { return p.x < q.x + 128 && p.x > q.x - (p.y > q.y + 50 ? 200 : 128) && p.y > q.y - 92 && p.y < q.y + 136; })[0]; }
    function fly(p, q) { if (dry || wait > clock) return; q = q || near(p); goal = q ? { x: q.x - 96, y: q.y + 16, at: q } : { x: Math.max(130, Math.min(1070, p.x)), y: Math.max(200, Math.min(760, p.y)) }; if (spot && goal.at === spot) goal = null; else spot = null; if (q && waiting(q)) pop(q, waiting(q), 'smile'); }
    var shown = null;
    function hide() { shown = null; one_('.mp-waits').innerHTML = ''; }
    function pop(q, p, mood) {
      if (shown && shown.at === q && shown.p === p) { shown.t = clock; return; }
      shown = { at: q, p: p, t: clock };
      one_('.mp-waits').innerHTML = '<g data-at="' + q.id + '" transform="translate(' + q.x + ' ' + (q.y - 32) + ')"><g class="mp-pop">' + dot(0, 0, 88, WHITE, 5) + dot(0, 0, 77, p.ring, 0) + at(0, -4, 0, face(p.id, mood, .6)) + box(-p.name.length * 8.5 - 22, 58, p.name.length * 17 + 44, 46, 23, WHITE, 4) + words(0, 90, 27, p.name) + '</g></g>';
    }
    // THE NEXT STEP: the owl says it, and a ring and a hand show it. The child may still fly anywhere else
    var next = null, sign = one_('.mp-next');
    function closest(l) { return l.slice().sort(function (m, n) { return Math.hypot(m.x - x, m.y - y) - Math.hypot(n.x - x, n.y - y); })[0]; }
    function guide(quiet) {
      var on = people.filter(function (p) { return p.is === 'flies'; }), off = people.filter(function (p) { return p.is === 'waits'; });
      next = old && warned ? closest(PUMPS.map(place)) : on.length ? closest(on.map(function (p) { return p.to; })) : off.length ? closest(off.map(function (p) { return p.from; })) : null;
      if (!next) return; sign.setAttribute('transform', 'translate(' + next.x + ' ' + next.y + ')');
      var who = (on.length ? on.filter(function (p) { return p.to === next; }) : off.filter(function (p) { return p.from === next; }))[0], where = next === home ? 'our airport' : next.name;
      if (!quiet && who) tell('Tap ' + where + '. ' + (on.length ? 'Fly ' + who.name + ' there!' : who.name + ' is waiting!'));
    }
    function waiting(q) { return people.filter(function (p) { return p.is === 'waits' && p.from === q; })[0]; }
    function draw() {
      one_('.mp-aboard').innerHTML = many([0, 1], function (i) { return i < people.filter(function (p) { return p.is === 'flies'; }).length ? '' : words((old ? 424 : 490) + i * 144 + 76, 759, 20, 'Free').replace('<text', '<text opacity=".55"'); }) + many(people.filter(function (p) { return p.is === 'flies'; }), function (p, i) { var cx = (old ? 424 : 490) + i * 144; return at(cx, 752, 0, dot(0, 0, 34, p.ring, 4) + face(p.id, 'happy', .25)) + words(cx + 76, 759, 20, SHORT[p.to.id]); });
      ALL.forEach(function (q) { one_('.mp-' + q.id).classList.toggle('is-goal', people.some(function (p) { return p.is === 'flies' && p.to === q; })); });
      if (old) { var f = one_('.mp-fuel'); f.setAttribute('width', Math.max(0, fuel * .52).toFixed(1)); f.setAttribute('fill', fuel < 28 ? '#EE7F7F' : '#7FD3A8'); }
    }
    function fresh() {
      var spots = [home].concat(mixed(ALL.filter(function (p) { return p !== home; }))), all = [home].concat(spots.slice(1)), n = { '6-8': 3 }[age] || 4;
      if (spot && spot !== home) { spots.splice(spots.indexOf(spot), 1); spots.unshift(spot); }
      var rings = mixed(RINGS); people = mixed(TRAVELERS).slice(0, n).map(function (group, i) { var t = mixed(group)[0]; return { ring: rings[i], id: t[0], name: t[1], from: spots[i], to: mixed(all.filter(function (p) { return p !== spots[i]; }))[0], is: 'waits' }; });
      left = n; g.classList.remove('is-all'); hide(); draw();
    }
    function land(p) {
      spot = p; v = 0; goal = null; next = null;
      var off = people.filter(function (q) { return q.is === 'flies' && q.to === p; }), said = '';
      off.forEach(function (q) { q.is = 'home'; left--; }); if (off.length) { said = off.map(function (q) { return q.name; }).join(' and ') + (off.length > 1 ? ' are' : ' is') + ' here. Thank you, Captain!'; pop(p, off[0], 'happy'); wait = clock + .9; }
      if (old && PUMPS.indexOf(p.id) >= 0 && fuel < 97) { fuel = 100; warned = dry = false; if (!said) said = 'The tank is full again.'; }
      draw(); if (said) tell(said);
      later(g, function () { if (spot === p) board(p, said); }, off.length ? 1900 : 60);
      if (!left) later(g, function () { if (left) return; tell('Everyone is there. Well flown, Captain!'); g.classList.add('is-all'); }, 1900);
    }
    function board(p, said) {
      var who = waiting(p); if (!who) { if (!said && left) tell('Nobody is waiting here.'); later(g, function () { if (spot === p && left) guide(); }, said ? 60 : 1500); return; }
      pop(p, who, 'smile'); if (people.filter(function (q) { return q.is === 'flies'; }).length > 1) { tell('Both seats are full. First drop someone off.', true); later(g, function () { if (spot === p) guide(); }, 2200); return; }
      tell(who.name + ' wants to go to ' + (who.to === home ? 'our airport' : who.to.name) + '.'); wait = clock + 1.6;
      later(g, function () { if (who.is !== 'waits' || spot !== p) return; who.is = 'flies'; hide(); draw(); guide(); }, 1700);
    }
    function step(t) {
      if (!g.isConnected) return; var d = Math.min(3, (t - (last || t)) / 16.7); last = t; clock += d / 60;
      storms.forEach(function (s, i) { var k = clock * (i ? .22 : .17); s.x = 600 + Math.sin(k * 1.6) * (old ? 84 : 56); s.y = age === '6-8' ? 520 + Math.sin(k * 2.1) * 30 : 606 + Math.sin(k * 2.1) * 18; s.setAttribute('transform', 'translate(' + s.x.toFixed(1) + ' ' + s.y.toFixed(1) + ') scale(.62)'); });
      if (shown && clock - shown.t > 3.2 && !(goal && goal.at === shown.at)) hide();
      var rough = false;
      if (goal) {
        var dx = goal.x - x, dy = goal.y - y, far = Math.hypot(dx, dy), turn = Math.atan2(dy, dx) - a; turn = Math.atan2(Math.sin(turn), Math.cos(turn));
        rough = storms.some(function (s) { return Math.hypot(s.x - x, s.y - y) < 62; });
        a += Math.max(-1, Math.min(1, turn)) * (.09 + 5 / (far + 20)) * d; var want = Math.min(4.4, Math.max(1, far / 15)) * (Math.abs(turn) > 1.1 ? .35 : 1) * (rough ? .4 : 1) * (dry ? .55 : 1); v += (want - v) * .12 * d;
        var go = Math.min(far, v * d); x += Math.cos(a) * go; y += Math.sin(a) * go; if (far < 14) { x = goal.x; y = goal.y; }
        if (old && !dry) { fuel -= go * (rough ? .075 : .027); draw.n = (draw.n || 0) + 1; if (draw.n % 8 === 0) draw(); if (fuel < 28 && !warned) { warned = true; guide(true); tell('Not much fuel left. Fly to a red pump!', true); } if (fuel <= 0) { fuel = 0; var q = PUMPS.map(place).sort(function (m, n) { return Math.hypot(m.x - x, m.y - y) - Math.hypot(n.x - x, n.y - y); })[0]; fly(q, q); dry = true; held = false; draw(); tell('The tank is empty! We glide to a pump.', true); } }
        if (rough && clock - bumped > 3) { bumped = clock; tell('Bumpy! Fly around the storm clouds.', true); }
        if (far < 14 && goal) { if (goal.at) land(goal.at); else if (!held) { goal = null; v = 0; } }
      }
      size += ((spot ? 1 : 1.32) - size) * .1 * d;
      plane.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (a * 180 / Math.PI + 90).toFixed(1) + ') scale(' + size.toFixed(3) + ')'); plane.classList.toggle('is-rough', rough);
      sign.setAttribute('opacity', next && spot !== next && !(goal && goal.at === next) ? 1 : 0);
      aim.setAttribute('opacity', goal && !spot ? 1 : 0); if (goal) aim.setAttribute('transform', 'translate(' + (goal.at ? goal.at.x - 96 : goal.x) + ' ' + goal.y + ')');
      ALL.forEach(function (p) { one_('.mp-' + p.id).classList.toggle('is-here', Math.hypot(p.x - 50 - x, p.y - y) < 130); });
      requestAnimationFrame(step);
    }
    var sea = one_('.mp-map');
    sea.addEventListener('pointerdown', function (e) { e.preventDefault(); held = true; g.setPointerCapture(e.pointerId); fly(point(e)); });
    g.addEventListener('pointermove', function (e) { if (held) fly(point(e)); });
    function up() { held = false; } g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
    fresh(); tell('Tap “Let’s go!”'); requestAnimationFrame(step);
    return function (id, e, key) { var card = one_('.mp-intro'); if (id === 'go') { if (card) card.remove(); land(home); return; } if (card) return; if (id === 'more') { fresh(); if (spot) land(spot); } else if (key && !id.indexOf('to-')) { var p = place(id.slice(3)); fly(p, p); } };
  }

  // =====================================================================
  // COCKPIT 2: FLIGHT PHOTOS. The world goes by below the window. The child aims, picks near or far, and takes the photo.
  // Every photo shows what was really in the frame, so no two pages look the same.
  // =====================================================================
  var CAMERA = box(-20, -36, 40, 20, 6, '#5F7FC4', 4.5) + box(-52, -24, 104, 68, 14, '#7DA0DC') + flat('M-49 14H49V32Q49 41 40 41H-40Q-49 41 -49 32Z', '#5F7FC4') + dot(0, 10, 25, WHITE) + dot(0, 10, 16, DARK, 4) + dot(-5, 4, 4.500, WHITE, 0) + dot(37, -10, 5, YELLOW, 3.4);
  var BALLOON = shape('M0 -70C44 -70 62 -34 50 -2C42 20 22 34 14 46H-14C-22 34 -42 20 -50 -2C-62 -34 -44 -70 0 -70Z', CORAL, 4) + flat('M-8 -67C-40 -56 -38 4 -11 44H11C38 4 40 -56 8 -67Z', '#7FCFC8') + flat('M0 -67C-18 -40 -16 8 -5 44H5C16 8 18 -40 0 -67Z', YELLOW) + shape('M0 -70C44 -70 62 -34 50 -2C42 20 22 34 14 46H-14C-22 34 -42 20 -50 -2C-62 -34 -44 -70 0 -70Z', 'none', 4) + line('M-12 47L-9 64M12 47L9 64', 3) + box(-14, 63, 28, 20, 5, WOOD, 3.6);
  var RAINBOW = many([['#F59A90', 118], ['#F9C78B', 100], ['#FFE07A', 82], ['#A5E3C1', 64], ['#A9C8F2', 46]], function (c) { return line('M' + -c[1] + ' 40A' + c[1] + ' ' + c[1] + ' 0 0 1 ' + c[1] + ' 40', 19, c[0]); }) + flat(CLOUD, WHITE).replace('<path ', '<path transform="translate(-86 46) scale(.62)" ') + flat(CLOUD, WHITE).replace('<path ', '<path transform="translate(88 46) scale(.62)" ');
  function bird(x, y, s) { return at(x, y, 0, '<g class="ph-wing">' + shape('M0 4C-10 -14 -30 -20 -44 -10C-28 -8 -14 2 0 14C14 2 28 -8 44 -10C30 -20 10 -14 0 4Z', WHITE, 4) + '</g>', s); }
  function SEES() { return {
    sunny: { say: 'Island', art: place('sunny').art, s: 1.15 }, light: { say: 'Lighthouse', art: place('light').art, s: 1.35 }, smoke: { say: 'Volcano', art: place('smoke').art, s: 1.15 }, bay: { say: 'Green Bay', art: place('bay').art, s: 1.15 }, whale: { say: 'Whale', art: place('whale').art, s: 1.05, moves: true },
    balloon: { say: 'Balloon', art: BALLOON, s: .95, sky: true }, birds: { say: 'Birds', art: bird(-46, 14, .9) + bird(20, -18, 1.1) + bird(62, 30, .8), s: 1, sky: true }, rainbow: { say: 'Rainbow', art: RAINBOW, s: 1, sky: true }, jet: { say: 'Plane', art: '<g transform="translate(0 10) scale(.22)">' + side({ theme: 'fun', c: THEMES.fun.c }).replace(/stroke-width="([\d.]+)"/g, function (m, w) { return 'stroke-width="' + w * 2.4 + '"'; }) + '</g>', s: 1, sky: true } }; }
  var OWN = { say: ['Your own', 'idea'], ok: function () { return true; } };
  function wishes(age) {
    var S = SEES(), jump = { say: ['The whale', 'in the air'], ok: function (l, far, up) { return l.indexOf('whale') >= 0 && up; } };
    if (age === '6-8') return mixed(['sunny', 'light', 'smoke', 'bay', 'whale']).slice(0, 2).concat(mixed(['balloon', 'birds', 'rainbow', 'jet']).slice(0, 1)).map(function (k) { return { pic: k, say: [S[k].say], ok: function (l) { return l.indexOf(k) >= 0; } }; }).concat([OWN]);
    var sky = function (k) { return S[k].sky; }, both = { say: ['Sea and sky', 'together'], ok: function (l) { return l.some(sky) && l.some(function (k) { return !sky(k); }); } }, close = { say: ['Something', 'very close'], ok: function (l, far) { return l.length > 0 && !far; } };
    return age === '9-10' ? [{ say: ['Something', 'in the sky'], ok: function (l) { return l.some(sky); } }, jump, { say: ['Two things', 'at once'], ok: function (l) { return l.length > 1; } }, OWN] : [both, jump, close, OWN];
  }
  var VIEW = [92, 138, 1016, 430], SLOT = [186, 402, 618, 834];
  function photos() {
    return '<clipPath id="ph-c"><rect x="92" y="138" width="1016" height="430" rx="30"/></clipPath><linearGradient id="ph-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FCBF5"/><stop offset="1" stop-color="#E4F4FD"/></linearGradient><linearGradient id="ph-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BDE4F6"/><stop offset="1" stop-color="#7FC3E8"/></linearGradient>' +
      '<g class="ph-view" clip-path="url(#ph-c)"><g class="ph-world"></g><g class="ph-frame" pointer-events="none"><rect class="ph-r1" fill="none" stroke="' + INK + '" stroke-width="13" rx="14"/><rect class="ph-r2" fill="none" stroke="#FFFFFF" stroke-width="6" rx="14"/></g><rect class="ph-flash" x="92" y="138" width="1016" height="430" fill="#FFFFFF" opacity="0" pointer-events="none"/></g>' + box(92, 138, 1016, 430, 30, 'none') +
      '<g class="ph-page"></g>' + hit('zoom', 'Near or far', box(954, 588, 150, 58, 29, WHITE, 5) + '<g class="ph-zoom">' + words(1029, 627, 28, 'Closer') + '</g>', 'ph-near') +
      hit('snap', 'Take the photo', dot(1029, 736, 72, YELLOW, 6) + at(1029, 730, 0, CAMERA, .92), 'ph-snap') + note(600, 176, 620);
  }
  function playPhotos(g, point, host, age) {
    var S = SEES(), want = wishes(age).map(function (w) { return { w: w, art: '', say: '' }; }), one_ = function (q) { return g.querySelector(q); }, world = one_('.ph-world'), tell = tellIn(g), W = 3300, off = 0, clock = 0, last = 0, held = false, far = true, fx = 600, fy = 350, L = null, stop = 0, up = false;
    var seaK = mixed(['sunny', 'light', 'smoke', 'bay', 'whale', 'whale']), skyK = mixed(['balloon', 'birds', 'rainbow', 'jet', 'balloon', 'birds']); if (seaK[0] === 'whale' && seaK[5] === 'whale') seaK.unshift(seaK.splice(2, 1)[0]);
    // things on the sea every 550, and something in the sky a little to the side of each
    var things = seaK.map(function (k, i) { return { k: k, x: i * 550 + 420, y: 424 + (i % 2) * 34, sea: true, i: i }; }).concat(skyK.map(function (k, i) { return { k: k, x: i * 550 + 420 + (i % 2 ? 130 : -90), y: k === 'rainbow' ? 266 : 236 + (i % 3) * 14, i: i }; }));
    things.sort(function (m, n) { return (m.k === 'rainbow' ? -1 : 0) - (n.k === 'rainbow' ? -1 : 0) || (m.sea ? 1 : 0) - (n.sea ? 1 : 0); });
    world.innerHTML = '<rect x="80" y="130" width="1040" height="212" fill="url(#ph-sky)"/><g class="ph-clouds">' + many(range(6), function (i) { return cloud(160 + i * 260, 200 + i * 37 % 80, .55 + i % 3 * .12, .8); }) + '</g><rect x="80" y="336" width="1040" height="240" fill="url(#ph-sea)"/><g class="ph-waves">' + many(range(27), function (i) { return line('M' + (100 + (i * 187) % 1560) + ' ' + (360 + (i * 53) % 200) + 'q12 -10 24 0t24 0', 4.5, WHITE, ' opacity=".7"'); }) + '</g>' + many(things, function (t) { return '<g class="ph-thing">' + '<g transform="scale(' + S[t.k].s + ')">' + S[t.k].art + '</g></g>'; });
    var nodes = Array.from(world.querySelectorAll('.ph-thing')), clouds = one_('.ph-clouds'), waves = one_('.ph-waves'), spouts = [];
    function size() { return far ? [372, 279] : [208, 156]; }
    function frame() { var s = size(); fx = Math.max(92 + s[0] / 2 + 8, Math.min(1108 - s[0] / 2 - 8, fx)); fy = Math.max(138 + s[1] / 2 + 8, Math.min(568 - s[1] / 2 - 8, fy)); ['.ph-r1', '.ph-r2'].forEach(function (q) { var r = one_(q); r.setAttribute('x', fx - s[0] / 2); r.setAttribute('y', fy - s[1] / 2); r.setAttribute('width', s[0]); r.setAttribute('height', s[1]); }); }
    function page() {
      one_('.ph-page').innerHTML = many(want, function (q, i) {
        var X = SLOT[i], w = q.w, inner = q.art ? '<svg x="' + (X - 90) + '" y="600" width="180" height="135" viewBox="' + q.box + '" class="ph-shot">' + q.art + '</svg>' + box(X - 90, 600, 180, 135, 8, 'none', 4) + (q.say.length > 14 && q.say.indexOf(' and ') > 0 ? words(X, 767, 23, q.say.split(' and ')[0] + ' and') + words(X, 792, 23, q.say.split(' and ')[1]) : words(X, 780, Math.min(26, 330 / q.say.length), q.say)) + tick(X + 84, 604, .8) :
          '<rect x="' + (X - 90) + '" y="600" width="180" height="135" rx="8" fill="#F1EEF8" stroke="#B7ACD0" stroke-width="4" stroke-dasharray="11 9"/>' + (w.pic ? '<g opacity=".95">' + at(X, w.pic === 'balloon' ? 664 : w.pic === 'smoke' ? 694 : 672, 0, S[w.pic].art, w.pic === 'balloon' ? .72 : w.pic === 'smoke' ? .4 : .5) + '</g>' + words(X, 780, 26, w.say[0]) : at(X, 667, 0, w === OWN ? shape(STARP, YELLOW, 4) : CAMERA.replace(/<(rect|path|circle)/g, '<$1'), w === OWN ? 1.5 : .8) + words(X, 764, 25, w.say[0]) + words(X, 793, 25, w.say[1]));
        var card = box(X - 100, 588, 200, 222, 14, WHITE, 5) + inner; return q.art ? '<g class="is-done">' + hit('again-' + i, q.say + '. Take this photo again', card, i === stop ? 'is-new' : '') + '</g>' : card;
      }); stop = -1;
    }
    function snap() {
      if (held === 'wait') return; var s = size(), a = fx - s[0] / 2, b = fy - s[1] / 2, seen = [], high = false;
      things.forEach(function (t) { var mx = s[0] / 2 + (far ? 10 : 46), my = s[1] / 2 + (far ? 0 : 40); if (Math.abs(t.sx - fx) < mx && Math.abs(t.sy - fy) < my) { if (seen.indexOf(t.k) < 0) seen.push(t.k); if (t.k === 'whale' && t.up) high = true; } });
      again(one_('.ph-flash'), 'is-on'); again(one_('.ph-snap'), 'is-pop');
      var q = want.filter(function (w) { return !w.art && w.w !== OWN && w.w.ok(seen, far, high); })[0] || want.filter(function (w) { return !w.art && w.w === OWN; })[0], name = seen.map(function (k) { return k === 'whale' && high ? 'Jumping whale' : S[k].say; });
      var both = name.length > 1 && name[0] + ' and ' + name[1].toLowerCase(); if (both && both.length > 19) { both = ''; if (high) name = ['Jumping whale']; } var say = both ? both : name[0] || (fy < 300 ? 'Only sky' : 'The big sea');
      if (!q) { var todo = want.filter(function (w) { return !w.art; }); return tell(todo.length ? 'Nice photo! But you still need: ' + todo[0].w.say.join(' ').toLowerCase() + '.' : 'Your page is full. Tap a photo to take it again.', true); }
      q.art = world.innerHTML; q.box = [a, b, s[0], s[1]].map(function (n) { return n.toFixed(1); }).join(' '); q.say = say; stop = want.indexOf(q); page(); one_('.ph-page .is-new') && one_('.ph-page .is-new').parentNode.classList.add('is-pop');
      var rest = want.filter(function (w) { return !w.art; }).length; tell(rest ? say + '! ' + (rest === 1 ? 'One more photo.' : rest + ' more photos.') : 'Your page is full. What a flight!'); g.classList.toggle('is-all', !rest);
    }
    function step(t) {
      if (!g.isConnected) return; var d = Math.min(3, (t - (last || t)) / 16.7) * (held ? .3 : 1) * (calm() ? .5 : 1); last = t; clock += d / 60; off += 1.55 * d;
      clouds.setAttribute('transform', 'translate(' + (-(off * .25) % 260).toFixed(1) + ' 0)'); waves.setAttribute('transform', 'translate(' + (-(off * .9) % 540).toFixed(1) + ' 0)');
      things.forEach(function (q, i) {
        var x = ((q.x - off * (q.k === 'jet' ? .82 : 1)) % W + W) % W; if (x > W - 320) x -= W; var y = q.y, r = 0, jump = 0; q.up = false;
        if (q.k === 'whale') { var p = (clock + q.i * 1.7) % 4.6; if (p < 1.7) { var h = Math.sin(p / 1.7 * Math.PI); jump = h * 128; r = (p / 1.7 - .5) * -38; q.up = h > .45; } nodes[i].querySelector('.mp-whale').setAttribute('transform', 'translate(0 ' + (10 - jump).toFixed(1) + ') rotate(' + r.toFixed(1) + ')'); r = 0; nodes[i].querySelector('.mp-spout').style.opacity = p > 3 && p < 4.2 ? 1 : 0; }
        if (q.k === 'balloon') y += Math.sin(clock * .9 + i) * 16; if (q.k === 'birds') { y += Math.sin(clock * 1.7) * 9; nodes[i].querySelectorAll('.ph-wing').forEach(function (n, j) { n.setAttribute('transform', 'scale(1 ' + (.75 + Math.sin(clock * 9 + j) * .45).toFixed(2) + ')'); }); }
        if (q.k === 'smoke') nodes[i].querySelector('.mp-smoke').setAttribute('transform', 'translate(0 ' + (Math.sin(clock * 2) * 6).toFixed(1) + ')'); if (q.k === 'light') { var bm = nodes[i].querySelector('.mp-beam'); bm.style.opacity = 1; bm.setAttribute('transform', 'rotate(' + (Math.sin(clock * 1.1) * 26).toFixed(1) + ' -22 -112)'); }
        q.sx = x; q.sy = y - jump - (q.sea && q.k !== 'whale' ? 14 : 0); nodes[i].style.display = x < -260 || x > 1460 ? 'none' : ''; nodes[i].setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + r.toFixed(1) + ')');
      });
      requestAnimationFrame(step);
    }
    var view = one_('.ph-view'); function to(e) { var p = point(e); fx = p.x; fy = p.y; frame(); }
    view.addEventListener('pointerdown', function (e) { e.preventDefault(); held = true; to(e); g.setPointerCapture(e.pointerId); });
    g.addEventListener('pointermove', function (e) { if (held || (e.pointerType === 'mouse' && e.target.closest('.ph-view'))) to(e); });
    g.addEventListener('pointerup', function () { if (held) { held = false; snap(); } }); g.addEventListener('pointercancel', function () { held = false; });
    g.addEventListener('keydown', function (e) { var m = { ArrowLeft: [-34, 0], ArrowRight: [34, 0], ArrowUp: [0, -34], ArrowDown: [0, 34] }[e.key]; if (m) { e.preventDefault(); fx += m[0]; fy += m[1]; frame(); } });
    page(); frame(); tell('Your co-pilot flies now. You take the photos!'); requestAnimationFrame(step);
    return function (id) {
      if (id === 'snap') snap(); else if (id === 'zoom') { far = !far; one_('.ph-zoom text').textContent = far ? 'Closer' : 'Wider'; frame(); }
      else if (!id.indexOf('again-')) { var q = want[+id.slice(6)]; q.art = ''; g.classList.remove('is-all'); page(); tell('Take this one again: ' + q.w.say.join(' ').toLowerCase() + '.'); }
    };
  }

  // =====================================================================
  // HANGAR 1: THE TOOL BOARD. Every tool has its own place, so nothing stays inside a plane.
  // =====================================================================
  var TOOLS = [
    { id: 'wrench', name: 'Wrench', art: shape('M-15 -92C-44 -84 -48 -44 -20 -30L-15 60C-40 72 -38 108 -12 116V92H12V116C38 108 40 72 15 60L20 -30C48 -44 44 -84 15 -92V-58H-15Z', STEEL) + line('M-6 -22L-3 52', 6, WHITE) },
    { id: 'driver', name: 'Screwdriver', art: shape('M-7 -4H7V88L3 112H-3L-7 88Z', STEEL) + shape('M-20 -100Q-20 -114 0 -114T20 -100V-28Q20 -14 10 -6H-10Q-20 -14 -20 -28Z', ORANGE) + line('M-8 -96V-28M8 -96V-28', 4.5) },
    { id: 'hammer', name: 'Hammer', art: box(-10, -62, 20, 172, 9, WOOD) + line('M-3 -40V90', 5, '#F0D6B4') + shape('M-52 -104H26Q48 -100 60 -72Q34 -78 24 -62H-52Q-58 -62 -58 -70V-96Q-58 -104 -52 -104Z', '#7F92B4') + line('M-46 -92H14', 5, '#C3D0E6') },
    { id: 'pliers', name: 'Pliers', art: shape('M-8 -18C-46 10 -46 76 -34 112H-16C-24 74 -20 36 6 8Z', CORAL) + shape('M8 -18C46 10 46 76 34 112H16C24 74 20 36 -6 8Z', '#EE7F7F') + shape('M-22 0C-34 -36 -30 -82 -6 -108L-3 -40H3L6 -108C30 -82 34 -36 22 0Z', STEEL) + dot(0, -8, 11, WHITE, 4) + line('M-14 -52H-8M8 -52H14M-14 -66H-9M9 -66H14', 3.4) },
    { id: 'tape', name: 'Tape', art: line('M44 58H92V72', 13) + line('M44 58H92V72', 6, YELLOW) + box(-60, -52, 108, 122, 34, '#86CFA0') + dot(-6, 6, 34, '#C9EBD3', 4) + dot(-6, 6, 12, WHITE, 4) + line('M-46 -20Q-44 -38 -26 -40', 5, WHITE) },
    { id: 'lamp', name: 'Flashlight', art: box(-19, -34, 38, 146, 13, '#5F7FC4') + line('M-9 -14V88', 5, '#9DB6E8') + dot(6, 12, 8, YELLOW, 4) + shape('M-19 -28L-40 -76V-92H40V-76L19 -28Z', '#8494AE') + '<ellipse cx="0" cy="-94" rx="40" ry="13" fill="#FFF0A8" stroke="' + INK + '" stroke-width="4.5"/>' }
  ];
  var HOOK = { wrench: 188, driver: 352, hammer: 520, pliers: 694, tape: 858, lamp: 1020 }, LIES = ['tape', 'hammer', 'lamp', 'wrench', 'pliers', 'driver'];
  function board() {
    return box(92, 150, 1016, 318, 24, '#9CC3E8') + many(range(76), function (i) { return dot(126 + (i % 19) * 53, 180 + Math.floor(i / 19) * 86, 4, '#7FAAD6', 0); }) + box(92, 150, 1016, 318, 24, 'none') +
      many(TOOLS, function (t) { return hit('hook-' + t.id, 'The place for the ' + t.name.toLowerCase(), '<g transform="translate(' + HOOK[t.id] + ' 304)"><rect x="-76" y="-134" width="152" height="276" rx="20" fill="transparent"/>' + one(t.art, '#6D95C6') + '</g>', 'tl-hook'); }) +
      shape('M92 530H1108L1124 792H76Z', '#EBC79C') + line('M100 600H1104M94 690H1110', 4, '#D0A273') + shape('M76 786H1124V812H76Z', '#D0A273') +
      many(LIES, function (id, i) { var t = TOOLS.filter(function (q) { return q.id === id; })[0]; return hit('tool-' + id, t.name, '<g class="tl-lift"><rect x="-66" y="-120" width="142" height="240" fill="transparent"/><ellipse class="tl-shade" cx="0" cy="98" rx="52" ry="11" fill="' + INK + '" opacity=".14"/>' + t.art + '</g>', 'tl-tool'); }) + tickRow();
  }
  function tickRow() { return '<g class="fun-yay">' + box(376, 474, 448, 58, 29, '#D5F1E1') + words(600, 514, 31, 'Every tool is back!') + '</g>'; }
  function playTools(g, point) {
    var pos = {}, held = null, picked = null, left = 6;
    function el(id) { return g.querySelector('[data-fun=tool-' + id + ']'); }
    function put(id, x, y, r) { el(id).style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + (r || 0) + 'deg)'; }
    LIES.forEach(function (id, i) { pos[id] = [186 + i * 166, 666, [-14, 12, -10, 16, -12, 10][i]]; put.apply(null, [id].concat(pos[id])); });
    function pick(id) { if (picked) el(picked).classList.remove('is-picked'); picked = id; if (id) el(id).classList.add('is-picked'); g.querySelector('.fun-title').textContent = id ? 'Now tap its place on the board' : 'Put every tool back in its place'; }
    function home(id) { el(id).classList.add('is-done'); put(id, HOOK[id], 304, 0); pick(null); if (!--left) g.classList.add('is-all'); }
    function wrong(id) { put.apply(null, [id].concat(pos[id])); again(el(id), 'is-no'); }
    g.addEventListener('pointerdown', function (e) { var t = e.target.closest('.tl-tool'); if (!t || t.classList.contains('is-done')) return; e.preventDefault(); held = { id: t.dataset.fun.slice(5), p: point(e), moved: false }; t.parentNode.insertBefore(t, g.querySelector('.fun-yay')); g.setPointerCapture(e.pointerId); });
    g.addEventListener('pointermove', function (e) { if (!held) return; var p = point(e), x = p.x - held.p.x, y = p.y - held.p.y; if (Math.hypot(x, y) > 9) held.moved = true; if (held.moved) { el(held.id).classList.add('is-held'); put(held.id, pos[held.id][0] + x, pos[held.id][1] + y, 0); } });
    function drop(e) {
      if (!held) return; var h = held; held = null; el(h.id).classList.remove('is-held'); if (!h.moved) { pick(picked === h.id ? null : h.id); return; }
      var p = point(e), x = pos[h.id][0] + p.x - h.p.x, y = pos[h.id][1] + p.y - h.p.y; if (Math.abs(x - HOOK[h.id]) < 82 && y < 470) home(h.id); else if (y < 470) wrong(h.id); else put.apply(null, [h.id].concat(pos[h.id])); skip = true; setTimeout(function () { skip = false; }, 0);
    }
    var skip = false; g.addEventListener('pointerup', drop); g.addEventListener('pointercancel', function () { if (held) { put.apply(null, [held.id].concat(pos[held.id])); el(held.id).classList.remove('is-held'); held = null; } });
    return function (id, e, key) { if (skip) return; if (key && !id.indexOf('tool-') && !e.classList.contains('is-done')) return pick(id.slice(5)); if (id.indexOf('hook-') || !picked) return; if (id.slice(5) === picked) home(picked); else wrong(picked); };
  }

  // =====================================================================
  // HANGAR 2: PAINT THE PLANE. First a paint, then a part of the plane. The designs are like the ones on real planes. The paint stays on the plane.
  // =====================================================================
  function pot(c) { return '<ellipse cx="0" cy="50" rx="56" ry="10" fill="' + INK + '" opacity=".16"/>' + shape('M-44 -30L-38 44Q0 58 38 44L44 -30Z', '#EEF2F7') + shape('M-42 -8Q0 6 42 -8L39 26Q0 40 -39 26Z', c, 4) + '<ellipse cx="0" cy="-30" rx="44" ry="13" fill="' + c + '" stroke="' + INK + '" stroke-width="4.5"/>' + line('M-26 -32Q-10 -38 8 -37', 4.5, WHITE); }
  var PAINTS = [['White', '#FFFFFF'], ['Coral', '#F59A90'], ['Orange', '#F9B27C'], ['Yellow', '#FFE07A'], ['Green', '#86CFA0'], ['Sky blue', '#A9D8F5'], ['Blue', '#7DA0DC'], ['Purple', '#B9A8E6'], ['Pink', '#F8A8CB'], ['Dark blue', '#3F5488']];
  var PART = { tail: 'tail', body: 'top of the plane', belly: 'bottom of the plane', d1: 'design', d2: 'design', nose: 'nose', engine: 'engine', wing: 'wing' };
  var BRUSH = '<g transform="rotate(38)">' + box(-8, 34, 16, 74, 8, WOOD, 4) + box(-11, 14, 22, 24, 4, STEEL, 4) + '<path class="pt-hair" d="M-11 16C-16 -4 -4 -12 0 -24C6 -12 16 -4 11 16Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/></g>';
  function paint() {
    return '<clipPath id="pt-c"><rect x="70" y="124" width="1060" height="706" rx="32"/></clipPath><g clip-path="url(#pt-c)"><rect x="60" y="120" width="1080" height="420" fill="#E3EDF8"/><rect x="60" y="500" width="1080" height="340" fill="#D3DBE6"/>' + line('M60 500H1140', 4) + many([200, 440, 680, 920], function (x) { return line('M' + x + ' 124V498', 3, '#CBD9EA'); }) + '<ellipse cx="620" cy="540" rx="450" ry="18" fill="' + INK + '" opacity=".16"/></g>' + '<g class="pt-plane" transform="translate(616 392)"></g>' + box(70, 124, 1060, 706, 32, 'none') + note(760, 192, 560) +
      many(Object.keys(THEMES), function (k, i) { return hit('theme-' + k, 'Design: ' + THEMES[k].name, '<g transform="translate(' + (161 + i * 175.6) + ' 632)"><rect x="-82" y="-62" width="164" height="124" rx="22" fill="#FFFFFF" stroke="' + INK + '" stroke-width="4.5"/><rect class="fun-ring" x="-82" y="-62" width="164" height="124" rx="22" fill="#FFF6D9" stroke="#F5C64F" stroke-width="9"/><g transform="translate(2 4) scale(.158)">' + side({ theme: k, c: THEMES[k].c, thick: 2.7 }) + '</g>' + words(0, 52, 23, THEMES[k].name) + '</g>'); }) +
      many(PAINTS, function (c, i) { return hit('paint-' + i, c[0] + ' paint', '<g transform="translate(' + (124 + i * 105.800) + ' 762)"><circle class="fun-ring" r="50" fill="#FFF6D9" stroke="#F5C64F" stroke-width="6"/><rect x="-52" y="-54" width="104" height="112" fill="transparent"/><g transform="scale(.76)">' + pot(c[1]) + '</g></g>'); }) + '<g class="pt-brush" pointer-events="none" opacity="0">' + BRUSH + '</g>';
  }
  function playPaint(g, point, host) {
    var pick = -1, tell = tellIn(g), plane = g.querySelector('.pt-plane'), brush = g.querySelector('.pt-brush'), n = 0;
    function show() {
      plane.innerHTML = side({ big: true }); g.querySelectorAll('[data-fun^=theme-],[data-fun^=paint-]').forEach(function (e) { e.classList.toggle('is-on', e.dataset.fun === 'theme-' + painted.theme || e.dataset.fun === 'paint-' + pick); }); coat(host);
    }
    show(); tell('Pick a design, or a paint for your brush.');
    g.addEventListener('pointermove', function (e) { if (pick < 0 || e.pointerType === 'touch') return; var p = point(e); brush.setAttribute('opacity', p.y < 556 && p.y > 130 ? 1 : 0); brush.setAttribute('transform', 'translate(' + (p.x + 6) + ' ' + (p.y + 24) + ')'); });
    return function (id, e, key) {
      if (!id.indexOf('theme-')) { painted.theme = id.slice(6); painted.c = Object.assign({}, THEMES[painted.theme].c); painted.on = true; show(); again(plane, 'is-pop'); return tell('Nice! Now you can change every color.'); }
      if (!id.indexOf('paint-')) { pick = +id.slice(6); brush.querySelector('.pt-hair').setAttribute('fill', PAINTS[pick][1]); show(); return tell(PAINTS[pick][0] + '! Now tap a part of the plane.'); }
      if (id.indexOf('part-')) return; if (pick < 0) return tell('First pick a paint.', true);
      var k = id.slice(5); painted.c[k] = PAINTS[pick][1]; painted.on = true; show(); var part = plane.querySelector('[data-fun=part-' + k + ']'); again(part, 'is-wet'); if (key) part.focus({ preventScroll: true });
      tell(++n % 4 ? 'The ' + PART[k] + ' is ' + PAINTS[pick][0].toLowerCase() + ' now.' : 'Looks great, Captain! What’s next?');
    };
  }
  // The same paint on our plane in the hangar and at the gate
  function coat(host) { if (painted.on) host.querySelectorAll('[data-coat]').forEach(function (g) { if (g.closest('.fun')) return; var c = painted.c[g.getAttribute('data-coat')], e = g.firstElementChild; if (c && e) e.style.fill = c; }); }

  // =====================================================================
  // GATE 1: THE BOARD, close up. Every flight that leaves today. Tap a line to see where it goes.
  // =====================================================================
  function gray(wet, art) { return wet ? art.split(WHITE).join('#A9B6D2').split('#D7E9F8').join('#8494BC') : art; }
  function rain(x, y, w, h) { return '<g pointer-events="none">' + many(range(70), function (i) { var a = x + (i * 173) % w, b = y + (i * 97) % h; return line('M' + a + ' ' + b + 'l-9 30', 4, '#EAF1FA', ' opacity=".75"'); }) + '</g>'; }
  var FLIGHTS = [
    { id: 'light', time: '10:10', to: 'Lighthouse Rock', gate: 'Gate 2', far: '1 hour' }, { id: 'ours', time: '10:30', to: 'Sunny Island', gate: 'Gate 4', far: '2 hours' }, { id: 'bay', time: '10:45', to: 'Green Bay', gate: 'Gate 14', far: '3 hours' }, { id: 'smoke', time: '11:00', to: 'Smoke Mountain', gate: 'Gate 7', far: '4 hours' }, { id: 'city', time: '11:20', to: 'Bridge City', gate: 'Gate 9', far: '2 hours' }];
  var PLACE = {
    light: '<ellipse cx="0" cy="48" rx="106" ry="15" fill="#8FCBF5"/>' + shape('M-56 46Q-40 14 0 16T58 46Z', STEEL, 4) + shape('M-17 18L-11 -44H11L17 18Z', WHITE, 4) + flat('M-15 0L-13 -18H13L15 0Z', CORAL) + shape('M-17 18L-11 -44H11L17 18Z', 'none', 4) + box(-14, -62, 28, 18, 4, YELLOW, 4) + shape('M-19 -62L0 -78L19 -62Z', CORAL, 4) + flat('M18 -58L88 -76V-34L18 -48Z', YELLOW, .6),
    ours: '<ellipse cx="0" cy="48" rx="104" ry="15" fill="#8FCBF5"/>' + shape('M-70 44Q0 4 70 44Z', '#F7DDA0', 4) + line('M10 30Q20 -8 2 -36', 11) + line('M10 30Q20 -8 2 -36', 4.6, WOOD) + many([[-46, -30], [-24, -62], [26, -64], [50, -32]], function (p) { return shape('M2 -36Q' + (p[0] * .5) + ' ' + (p[1] - 12) + ' ' + p[0] + ' ' + p[1] + 'Q' + (p[0] * .5) + ' ' + (p[1] + 14) + ' 2 -36Z', GREEN, 3.4); }) + dot(-66, -48, 16, YELLOW, 4),
    bay: flat('M-104 44Q-60 -6 -6 20T104 44Z', '#9FD3A0') + '<ellipse cx="14" cy="46" rx="90" ry="14" fill="#8FCBF5"/>' + shape('M-34 30H44L30 50H-20Z', CORAL, 4) + line('M4 30V-44', 5) + shape('M10 -40L46 18H10Z', WHITE, 4) + shape('M-2 -30L-28 18H-2Z', YELLOW, 4),
    smoke: shape('M-96 50L-26 -30H24L96 50Z', '#B79AA8', 4) + shape('M-26 -30H24L36 -16Q22 -4 10 -16T-14 -14T-38 -16Z', CORAL, 4) + many([[-4, -48, 13], [14, -62, 16], [36, -72, 12]], function (d) { return dot(d[0], d[1], d[2], WHITE, 3.4); }),
    city: many([[-88, -20, '#7DA0DC'], [-48, -52, CORAL], [48, -40, PLUM]], function (b) { return box(b[0], b[1], 40, 70, 5, b[2], 4) + many([[10, 14], [26, 14], [10, 34], [26, 34]], function (w) { return box(b[0] + w[0] - 4, b[1] + w[1] - 5, 8, 10, 2, '#FFF3CF', 0).replace(/stroke="[^"]*"/, 'stroke="none"'); }); }) + shape('M-108 50V36Q0 -10 108 36V50Q0 14 -108 50Z', STEEL, 4)
  };
  function mine(svg) { var t = svg && svg.querySelector('.gt-time'), c = svg && svg.querySelector('.gt-chip text'); return [t ? t.textContent : '10:30', c ? c.textContent : 'Wait']; }
  function flights(wet, age, svg) {
    var our = mine(svg);
    return box(68, 122, 1064, 710, 34, '#2C4563') + many([['Time', 122], ['To', 292], ['Gate', 690]], function (h) { return '<text x="' + h[1] + '" y="166" font-family="Fredoka, sans-serif" font-weight="500" font-size="26" fill="#B9D0F4">' + h[0] + '</text>'; }) +
      many(FLIGHTS, function (f, i) {
        var y = 184 + i * 78, own = f.id === 'ours', st = own ? our[1] : wet ? 'Late' : i ? 'On time' : 'Open', late = st === 'Late' || st === 'Wait';
        function t(x, v, c) { return '<text x="' + x + '" y="' + (y + 46) + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="34" fill="' + c + '">' + v + '</text>'; }
        return hit('fl-' + f.id, f.time + ', ' + f.to + ', ' + f.gate + ', ' + st, '<rect class="fb-row" x="92" y="' + y + '" width="1016" height="68" rx="16"/><g class="fb-flip" style="animation-delay:' + i * 90 + 'ms">' + t(122, own ? our[0] : f.time, '#9BE8D2') + t(292, f.to, WHITE) + t(690, f.gate, YELLOW) + '<rect x="926" y="' + (y + 11) + '" width="156" height="46" rx="16" fill="' + (late ? '#FF9D92' : '#A5E3C1') + '"/>' + words(1004, y + 43, 27, st) + '</g><g class="fb-go" style="animation-delay:' + (900 + i * 260) + 'ms">' + dot(868, y + 34, 21, YELLOW, 4) + line('M862 ' + (y + 24) + 'L873 ' + (y + 34) + 'L862 ' + (y + 44), 5) + '</g><rect class="fb-glow" style="animation-delay:' + (900 + i * 260) + 'ms" x="92" y="' + y + '" width="1016" height="68" rx="16"/>', 'fb-line');
      }) + '<g class="fb-note"></g>';
  }
  function playFlights(g, point, host, age, ask) {
    var note = g.querySelector('.fb-note'), svg = g.ownerSVGElement;
    function blank() { note.innerHTML = box(92, 590, 1016, 220, 26, PAPER, 4) + words(600, 712, 34, ask ? 'Where is our flight to Sunny Island? Tap it.' : 'Tap a flight to see where it goes.'); } blank();
    return function (id, e) {
      if (id.indexOf('fl-')) return; g.classList.add('is-used'); id = id.slice(3); var f = FLIGHTS.filter(function (x) { return x.id === id; })[0], own = id === 'ours', our = mine(svg);
      g.querySelectorAll('.fb-line').forEach(function (r) { r.classList.toggle('is-on', r === e); });
      note.innerHTML = '<clipPath id="fb-c"><rect x="92" y="590" width="1016" height="220" rx="26"/></clipPath>' + box(92, 590, 1016, 220, 26, '#DFF1FC', 4) + '<g clip-path="url(#fb-c)">' + cloud(470, 744, .42) + cloud(720, 774, .34) + '</g>' + words(600, 636, 32, own ? (ask ? 'That’s our flight: ' + our[0] + ', and it’s late!' : 'Our flight! It’s ' + f.far + ' to Sunny Island.') : 'This plane goes to ' + f.to + '. It’s ' + f.far + ' away.') +
        line('M260 734H880', 5, BLUE, ' stroke-dasharray="4 16"') + at(180, 744, 0, line('M0 44V-6', 16) + line('M0 44V-6', 8, WHITE) + shape('M-30 -8L-38 -40H38L30 -8Z', SKY, 4) + shape('M-42 -40Q0 -60 42 -40Z', '#6F92D0', 4), .9) + at(980, 736, 0, PLACE[id], .92) + '<g class="fb-fly">' + at(270, 734, 90, shape('M0 -34C8 -34 10 -17 10 -11L36 9V20L10 11L8 28L19 37V43L0 39L-19 43V37L-8 28L-10 11L-36 20V9L-10 -11C-10 -17 -8 -34 0 -34Z', own ? YELLOW : WHITE, 4)) + '</g>' + box(92, 590, 1016, 220, 26, 'none', 4);
      if (ask) ask(id);
    };
  }

  // =====================================================================
  // GATE 2: OUTSIDE, close up. Our plane, the wind bag and the people who work there. Tap them to see what they do.
  // =====================================================================
  function called(id) { return (root.KidventureKids.adults.filter(function (k) { return k.id === id; })[0] || {}).name || ''; }
  var WORK = {
    'do-bags': ['loader', 'I put the suitcases into the plane.', 'I put the suitcases in, so we’re ready after the storm.'],
    'do-fuel': ['fueler', 'I fill up the plane with fuel. It needs a lot!', 'I fill up the fuel while we wait.'],
    'do-food': ['hostessSuki', 'I bring the food and the drinks.', 'I bring the food while we wait.'],
    'see-gus': ['marshal', 'I show the planes where to go.', 'I keep all the planes here until the storm is gone.'],
    'see-wind': ['', 'The wind bag hangs down. So there isn’t much wind.', 'The wind bag stands straight out. The wind is too strong to fly!']
  };
  var COMES = { 'do-bags': 'Here come the suitcases! Tap my car.', 'do-fuel': 'Here comes the fuel! Tap my truck.', 'do-food': 'Here comes the food! Tap my truck.', 'see-gus': 'I show the planes where to go. Tap me!' };
  function windbag(wet) {
    return hit('see-wind', 'The wind bag', '<rect x="920" y="196" width="190" height="130" fill="transparent"/>' + line('M1082 462V236', 13) + line('M1082 462V236', 5.5, WHITE) + '<g transform="translate(72 -14)"><g class="wb-turn">' + shape('M1008 234L868 250V282L1008 298Z', WHITE, 5) + flat('M975 240L940 244V288L975 292ZM908 248L872 252V280L908 285Z', CORAL) + shape('M1008 234L868 250V282L1008 298Z', 'none', 5) + '</g></g>');
  }
  function workers(wet) { return apron(wet) + '<g class="wk-say" pointer-events="none"></g>'; }
  function playWorkers(g, point, host, age, ask) {
    var box_ = g.querySelector('.wk-say'), run = playReady(g), wet = g.ownerSVGElement.classList.contains('is-stormy'), n = 0, now = -1, turn = 0;
    function car(i) { return g.querySelector('[data-fun=' + CARS[i] + ']'); }
    function say(who, t) { var L = [''], name = who && called(who); t.split(' ').forEach(function (w) { if ((L[L.length - 1] + ' ' + w).trim().length > (who ? 34 : 38)) L.push(w); else L[L.length - 1] = (L[L.length - 1] + ' ' + w).trim(); });
      box_.innerHTML = box(330, 138, 556, 104, 26, WHITE, 4) + (who ? at(380, 200, 0, root.KidventureKids.draw(who, { mood: 'smile', place: 'face', mark: false }), .34) : '') + many(L, function (l, i) { return '<text x="' + (who ? 434 : 608) + '" y="' + ((L.length > 1 ? 182 : 200) + i * 36) + '" text-anchor="' + (who ? 'start' : 'middle') + '" font-family="Fredoka, sans-serif" font-weight="500" font-size="27" fill="' + INK + '">' + l + '</text>'; }); }
    // one car drives away to the right, the next one comes in from the left
    function drive(by) {
      var old = now, next = now < 0 ? (by > 0 ? 0 : CARS.length - 1) : (now + by + CARS.length) % CARS.length, e = car(next), my = ++turn; now = next;
      if (old >= 0) { car(old).classList.add('is-gone'); car(old).classList.remove('is-here'); }
      e.style.transition = 'none'; e.classList.remove('is-gone'); void e.getBoundingClientRect(); e.style.transition = ''; e.classList.add('is-here');
      box_.innerHTML = ''; later(g, function () { if (my === turn) { if (e.classList.contains('is-on')) say(WORK[CARS[next]][0], 'I’m ready! Call the next one.'); else say(WORK[CARS[next]][0], COMES[CARS[next]]); } }, 700);
    }
    say('', ask ? 'Look closely. What keeps our plane on the ground? Tap it.' : 'Who helps our plane? Press an arrow!');
    return function (id, e) {
      if (id === 'go-left' || id === 'go-right') return drive(id === 'go-left' ? -1 : 1);
      if (!WORK[id]) return; turn++; say(WORK[id][0], WORK[id][wet ? 2 : 1]); if (id.indexOf('do-')) again(e, 'is-seen'); else if (!e.classList.contains('is-on')) { if (++n === 3) later(g, function () { say('', wet ? 'Everything is in. Now we wait for the storm to end.' : 'The plane is full and ready to fly!'); }, 3700); }
      run(id, e); if (ask) ask(id);
    };
  }

  // =====================================================================
  // GATE 3: THE HIDDEN QUEST. Someone from security looks for three lost things. Whoever finds them gets a sticker.
  // =====================================================================
  // id, name, x, y, size, turn, and what it hides behind: only a part of it looks out. 'case' = x and y start at the last suitcase
  var LOST = {
    '6-8': [['teddy', 'teddy', 292, 792, .66, 14, 'desk'], ['toyCar', 'toy car', 40, -10, .6, 0, 'case'], ['sunHat', 'sun hat', 944, 238, .7, 8, 'board']],
    '9-10': [['headphones', 'headphones', 1000, 664, .56, 12, 'scale'], ['camera', 'camera', 290, 812, .56, 8, 'desk'], ['scarf', 'scarf', 1180, 236, .66, 0, 'board']],
    '11-12': [['glasses', 'glasses', 176, 690, .56, -12, 'desk'], ['key', 'key', 902, 196, .56, 60, 'board'], ['book', 'book', 40, -6, .52, 10, 'case']]
  };
  // The guard: always someone who makes the group at the gate more mixed, light and dark
  function guardOf(svg) {
    if (svg.__guard) return svg.__guard; var n = 0, sum = 0; svg.querySelectorAll('.gt-who').forEach(function (e) { sum += tone(e.dataset.who); n++; });
    return svg.__guard = !n || sum / n > 200 ? 'securityJon' : sum / n > 180 ? 'securityMara' : 'securityIda';
  }
  // how light someone's skin is, read from the drawing itself
  function tone(id) { var s = root.KidventureKids.look(id).skin; return parseInt(s.slice(1, 3), 16) * .3 + parseInt(s.slice(3, 5), 16) * .59 + parseInt(s.slice(5), 16) * .11; }
  function guardArt(svg) { var id = guardOf(svg); return '<g transform="translate(1104 640) scale(.88)">' + kid(id, 'smile', 'down') + '</g>' + '<g class="gd-name">' + A.name(1104, 852, called(id)) + '</g>'; }
  function prop(id) { var p = (root.CareerProps || {})[id]; return p ? '<g transform="translate(-50 -50)">' + p[3] + '</g>' : dot(0, 0, 34, YELLOW); }
  function medal(c, art) { var p = many(range(12), function (i) { var a = i * Math.PI / 6; return dot(Math.cos(a) * 46, Math.sin(a) * 46, 15, WHITE, 0); }); return '<g>' + dot(0, 3, 62, INK, 0).replace('/>', ' opacity=".18"/>') + p + dot(0, 0, 50, c, 4) + art + '</g>'; }
  var JET = shape('M0 -34C8 -34 10 -17 10 -11L36 9V20L10 11L8 28L19 37V43L0 39L-19 43V37L-8 28L-10 11L-36 20V9L-10 -11C-10 -17 -8 -34 0 -34Z', WHITE, 4);
  var STICKERS = [['star', 'Star', medal('#7DA0DC', at(0, 2, 0, shape(STARP, YELLOW, 3), 1.3))], ['jet', 'Plane', medal(CORAL, at(0, 0, 45, JET, .84))], ['sun', 'Sun', medal(SKY, many(range(8), function (i) { return '<g transform="rotate(' + i * 45 + ')">' + line('M0 -28V-37', 6, '#EFA93F') + '</g>'; }) + dot(0, 0, 21, YELLOW, 4) + dot(-7, -3, 2.6, INK, 0) + dot(7, -3, 2.6, INK, 0) + line('M-7 6Q0 13 7 6', 3.4))],
    ['wings', 'Wings', medal(PLUM, shape('M0 -13L9 3L44 -10Q38 14 12 15L0 25L-12 15Q-38 14 -44 -10L-9 3Z', YELLOW, 4))], ['search', 'Magnifying glass', medal(MINT, line('M12 14L30 32', 14) + line('M12 14L30 32', 6, WOOD) + dot(-6, -6, 21, '#DFF1FC', 5) + line('M-16 -8Q-14 -17 -6 -18', 4, WHITE))], ['heart', 'Heart', medal(YELLOW, shape('M0 30C-44 0 -34 -30 -14 -28Q-4 -27 0 -14Q4 -27 14 -28C34 -30 44 0 0 30Z', '#F07C9A', 4))]];
  function sticker(id) { return (STICKERS.filter(function (s) { return s[0] === id; })[0] || STICKERS[0])[2]; }
  function quest(svg) { return svg.__quest || (svg.__quest = { on: false, got: {}, n: 0, pick: '' }); }
  function lookFor(q, age, big) { return many(LOST[age], function (l, i) { var ok = q.got[l[0]]; return at(540 + i * 210, big, 0, dot(0, 0, 82, ok ? '#D5F1E1' : '#E9EFF8', 4) + '<g transform="scale(1.12)">' + prop(l[0]) + '</g>' + (ok ? at(58, -56, 0, dot(0, 0, 24, '#8ED3AC') + line('M-10 1L-3 9L11 -8', 7, WHITE)) : '')) + words(540 + i * 210, big + 122, 28, l[1].charAt(0).toUpperCase() + l[1].slice(1)); }); }
  function guard(wet, age, svg) {
    var q = quest(svg), all = q.n === 3, t = q.pick ? 'Thank you for helping me!|Your sticker is on your desk.|You can change it here.' : all ? 'You found all three things!|Thank you so much for helping me.|Now pick a sticker!' : q.on ? (q.n === 2 ? 'One thing is still lost.' : 3 - q.n + ' things are still lost.') + '|Is it too hard? Tap “Hint”.' : 'Hi! I’m ' + called(guardOf(svg)) + ' from security.|People lost three things in here.|Can you help me find them?', L = [''];
    L = t.split('|');
    return '<clipPath id="qs-c"><rect x="68" y="122" width="1064" height="710" rx="34"/></clipPath><g clip-path="url(#qs-c)"><rect x="68" y="122" width="352" height="710" fill="#DCE7F8"/>' + at(244, 470, 0, '<g class="qs-jon">' + kid(guardOf(svg), all ? 'happy' : 'smile', all ? 'raise' : 'hips') + '</g>', 1.36) + '</g>' + words(244, 800, 34, called(guardOf(svg))) +
      box(452, 156, 640, L.length * 44 + 48, 30, '#EFE4FC', 4) + many(L, function (l, i) { return words(772, 208 + i * 44, 34, l); }) +
      (all ? many(STICKERS, function (s, i) { return hit('st-' + s[0], s[1], '<circle class="st-ring" cx="' + (560 + i % 3 * 210) + '" cy="' + (446 + Math.floor(i / 3) * 204) + '" r="86"/>' + '<g class="st-art">' + at(560 + i % 3 * 210, 446 + Math.floor(i / 3) * 204, 0, s[2], 1.12) + '</g>', q.pick === s[0] ? 'is-on' : ''); }) + '<g class="st-note"></g>' : lookFor(q, age, 440) + hit('go', 'I’ll look for them', box(582, 664, 380, 84, 42, YELLOW) + words(772, 719, 36, q.on ? 'Keep looking' : 'I’ll look for them')));
  }
  function playGuard(g) {
    var svg = g.ownerSVGElement, q = quest(svg);
    return function (id, e) {
      if (id === 'go') { q.on = true; svg.classList.add('has-quest'); owl(svg, 'Look around the room for the lost things. When you see one, tap it!', 'smile', 'look'); return 'close'; }
      if (id.indexOf('st-')) return; if (!q.pick) owl(svg, 'What a nice sticker! It’s on your desk now.', 'happy', 'over'); q.pick = id.slice(3); g.querySelectorAll('.fun-hit').forEach(function (h) { h.classList.toggle('is-on', h === e); }); badge(svg);
      g.querySelector('.st-note').innerHTML = words(772, 798, 30, 'Great choice! It’s on your desk now.');
    };
  }
  // Captain Eva says it on the right side, next to the picture
  function owl(svg, text, mood, step) { var q = quest(svg); svg.dispatchEvent(new CustomEvent('owl-says', { bubbles: true, detail: { text: text, mood: mood, step: step, who: called(guardOf(svg)), job: 'Help ' + called(guardOf(svg)) + ' find the lost things.', steps: (q.list || []).map(function (l) { return { text: l.name.charAt(0).toUpperCase() + l.name.slice(1), done: !!q.got[l.id] }; }) } })); }
  function badge(svg) { var c = svg.querySelector('.lost-count'); if (c) c.innerHTML = ''; var q = quest(svg), s = svg.querySelector('.gt-badge'); root.PilotFun.sticker = q.pick || root.PilotFun.sticker; if (q.pick) svg.classList.add('quest-over'); if (s) s.innerHTML = root.PilotFun.sticker ? at(62, 786, -8, sticker(root.PilotFun.sticker), .54) : ''; }
  // The lost things in the room. They are only there after the child says yes.
  function hide(svg, age) {
    var q = quest(svg), top = svg.querySelector('.gt-tags'), g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); if (!top) return; g.setAttribute('class', 'gt-lost');
    var cases = svg.querySelectorAll('.gt-case'), last = cases[cases.length - 1], m = last && /translate\(([\d.]+)[ ,]+([\d.]+)/.exec(last.innerHTML), list = (LOST[age] || LOST['6-8']).map(function (l) {
      var x = l[2], y = l[3], back = svg.querySelector('[data-thing=' + (l[6] === 'case' ? 'desk' : l[6]) + ']');
      if (l[6] === 'case') { if (m) { x += +m[1]; y += +m[2]; back = cases[0]; } else { x = 292; y = 850; } }
      var how = 'translate(' + x + ' ' + y + ') rotate(' + l[5] + ') scale(' + l[4] + ')', a = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      a.setAttribute('class', 'gt-lost'); a.setAttribute('pointer-events', 'none'); a.innerHTML = '<g class="lost-art" data-art="' + l[0] + '" transform="' + how + '">' + prop(l[0]) + '</g>'; if (back) back.parentNode.insertBefore(a, back);
      return { id: l[0], name: l[1], x: x, y: y, how: how };
    }); q.list = list;
    g.innerHTML = many(list, function (l) { return '<g class="lost" data-lost="' + l.id + '" tabindex="0" role="button" aria-label="A lost thing: ' + l.name + '"><circle cx="' + l.x + '" cy="' + l.y + '" r="54" fill="transparent"/><g class="lost-found" transform="' + l.how + '">' + prop(l.id) + '</g></g>'; }) + '<g class="lost-light" pointer-events="none"></g><g class="lost-count"></g>';
    top.parentNode.insertBefore(g, top); var b = document.createElementNS('http://www.w3.org/2000/svg', 'g'); b.setAttribute('class', 'gt-badge'); b.setAttribute('pointer-events', 'none'); top.parentNode.insertBefore(b, top);
    badge(svg);
    function count() {
      g.querySelector('.lost-count').innerHTML = q.pick ? '' : q.n === 3 ? '<g class="lost-glow"><circle cx="1104" cy="632" r="86" fill="none" stroke="' + INK + '" stroke-width="13"/><circle cx="1104" cy="632" r="86" fill="none" stroke="#FFC93C" stroke-width="7"/></g>' + A.name(1104, 852, called(guardOf(svg))) :
        '<g class="lost-hint" data-lost-hint="1" tabindex="0" role="button" aria-label="Hint: light up a hiding place"><rect x="908" y="826" width="134" height="70" fill="transparent"/>' + box(914, 838, 120, 46, 23, YELLOW, 4) + at(940, 858, 0, shape('M-6 9V5Q-13 0 -13 -7A13 13 0 0 1 13 -7Q13 0 6 5V9Z', WHITE, 3.4) + line('M-5 14H5', 4), .92) + words(988, 870, 26, 'Hint') + '</g>' + box(1042, 838, 154, 46, 16, WHITE, 4) + words(1119, 869, 23, q.n + ' of 3 found');
    } count();
    var dark = 0, turn = 0;
    function hint() { // lights up the place of one thing that is still lost, the next tap shows the next one
      var left = list.filter(function (l) { return !q.got[l.id]; }), l = left[turn++ % left.length], spot = g.querySelector('.lost-light'); if (!l) return;
      spot.innerHTML = '<g class="lost-glow">' + dot(l.x, l.y, 66, '#FFE58F', 0).replace('/>', ' opacity=".3"/>') + '<circle cx="' + l.x + '" cy="' + l.y + '" r="66" fill="none" stroke="' + INK + '" stroke-width="13"/><circle cx="' + l.x + '" cy="' + l.y + '" r="66" fill="none" stroke="#FFC93C" stroke-width="7"/></g>';
      clearTimeout(dark); dark = setTimeout(function () { spot.innerHTML = ''; }, 3200);
    }
    function take(e) {
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ' || !e.target.closest) return;
      if (e.target.closest('[data-lost-hint]')) { e.preventDefault(); e.stopPropagation(); if (q.on && !svg.parentNode.querySelector('.scene-light')) hint(); return; }
      var t = e.target.closest('[data-lost]'); if (!t) return; e.preventDefault(); e.stopPropagation(); var id = t.dataset.lost; if (q.got[id] || !q.on || svg.parentNode.querySelector('.scene-light')) return;
      var l = list.filter(function (x) { return x.id === id; })[0], art = svg.querySelector('[data-art="' + id + '"]'); q.got[id] = true; q.n++; if (art) art.remove(); g.querySelector('.lost-light').innerHTML = ''; clearTimeout(dark);
      t.style.transform = 'translate(' + (1104 - l.x) + 'px,' + (720 - l.y) + 'px)'; t.classList.add('is-got'); t.setAttribute('tabindex', '-1'); count(); if (q.n === 3) { svg.classList.add('quest-done'); owl(svg, 'You found all three things! Now tap ' + called(guardOf(svg)) + '. There’s a sticker for you!', 'happy', 'thanks'); } else owl(svg, 'You found the ' + l.name + '! ' + (q.n === 2 ? 'One thing is' : 'Two things are') + ' still lost.', 'happy', 'look');
    }
    svg.addEventListener('click', take); svg.addEventListener('keydown', take);
  }

  // =====================================================================
  // GET THE PLANE READY. Suitcases, food and fuel go in.
  // =====================================================================
  // ---- THE PEOPLE'S CARS outside: every one has a cab, lights, real wheels and its own machine
  function wheels(l) { return many(l, function (x) { return rim(x, 0, 23); }); }
  function beacon(x, y) { return shape('M' + (x - 9) + ' ' + y + 'V' + (y - 8) + 'a9 9 0 0 1 18 0V' + y + 'Z', '#FF9F5A', 3.4) + box(x - 13, y - 2, 26, 7, 3, '#5D6884', 3) + line('M' + (x - 4) + ' ' + (y - 5) + 'V' + (y - 9), 3, WHITE); }
  function cab(x, y, c, dark, pale) { // the front of a truck, it looks to the right
    return at(x, y, 0, shape('M0 0V-92Q0 -100 8 -100H38Q47 -100 51 -91L62 -56L74 -49Q80 -45 80 -38V0Z', c) + flat('M2 -21H78V-2H2Z', dark) + flat('M4 -92Q4 -96 9 -96H20V-24H4Z', pale, .55) +
      shape('M12 -87H37Q42 -87 44 -81L53 -54H12Z', SKY, 4) + flat('M18 -85H27L20 -56H14Z', WHITE, .75) + line('M40 -55Q36 -66 45 -70', 4.4) + line('M8 -50V-6M56 -50V-6', 2.8, INK, ' opacity=".5"') + line('M14 -40H25', 5) + line('M0 -21H80', 3) +
      line('M53 -66H62', 4) + box(59, -76, 9, 20, 4, '#5D6884', 3) + dot(74, -31, 7, '#FFF0A6', 3.4) + box(66, -10, 22, 12, 5, '#DCE4EE', 3.6) + beacon(25, -101));
  }
  // three bags that do not look the same: a suitcase with stickers, a sports bag, a backpack
  var BAGS = [
    line('M-9 -50V-66H9V-50', 6) + box(-24, -52, 48, 50, 10, CORAL, 4) + line('M-14 -44V-10M14 -44V-10', 3.4, '#D9786F') + dot(-1, -34, 7.500, YELLOW, 2.6) + at(4, -16, -10, box(-9, -5, 18, 10, 3, WHITE, 2.4)) + line('M24 -40L32 -34', 3) + box(28, -34, 11, 15, 3, '#FFF3CF', 2.6) + dot(-15, 0, 4.500, '#5D6884', 2.6) + dot(15, 0, 4.500, '#5D6884', 2.6),
    line('M-14 -36Q-12 -56 0 -56T14 -36', 5) + shape('M-29 -2Q-33 -36 -20 -38H20Q33 -36 29 -2Z', MINT, 4) + flat('M-12 -36H-4V-4H-13ZM4 -36H12L13 -4H4Z', WHITE, .9) + line('M-24 -26H24', 3) + dot(20, -26, 3, YELLOW, 2.2) + shape('M-29 -2Q-33 -36 -20 -38H20Q33 -36 29 -2Z', 'none', 4),
    line('M-6 -56Q0 -66 6 -56', 5) + shape('M-23 -2V-34Q-23 -58 0 -58T23 -34V-2Z', YELLOW, 4) + shape('M-15 -4V-22Q-15 -26 -11 -26H11Q15 -26 15 -22V-4Z', '#F9C766', 3.4) + line('M-15 -17H15', 2.8) + line('M-14 -38H14', 3.4) + dot(8, -38, 3, WHITE, 2.2) + line('M-17 -30Q-17 -50 -4 -52', 3.4, WHITE)
  ];
  function beltcar() {
    var A1 = [214, 700], B1 = [430, 450];
    return '<ellipse cx="276" cy="796" rx="176" ry="11" fill="' + INK + '" opacity=".16"/>' +
      // the strong arm that holds the belt up
      line('M316 700L352 552', 15) + line('M316 700L352 552', 7, STEEL) + line('M318 692L332 632', 11, '#EDF1F7') +
      // the belt: a dark band with rollers, and a rail to hold on to
            shape('M198 712L420 444L446 464L236 734Z', '#8E9DB8') + line('M214 704L432 452', 15, '#3A4A66') + '<path class="ld-belt" d="M214 704L432 452" fill="none" stroke="#6E80A4" stroke-width="13" stroke-dasharray="4 14"/>' + line('M234 720L438 470', 5, YELLOW) + dot(432, 455, 10, '#DCE4EE', 4) +
      // the car under it
      shape('M176 744V722Q176 706 192 706H300V676Q300 664 312 664H372Q388 666 392 684L398 712Q408 716 408 728V744Z', '#F9C766') + flat('M178 730H406V742H178Z', '#EFA93F') + flat('M184 722Q184 714 194 714H292V719H184Z', WHITE, .55) +
      box(308, 640, 14, 42, 6, '#5D6884', 3.6) + box(308, 676, 42, 13, 6, '#5D6884', 3.6) + line('M378 676L362 650', 6) + line('M352 654L374 645', 7) + dot(396, 716, 6.500, '#FFF0A6', 3) + box(398, 734, 20, 12, 5, '#DCE4EE', 3.4) + line('M176 700V686H290V704', 4.4, INK) + at(0, 766, 0, wheels([222, 356]));
  }
  function fuelcar() {
    return '<ellipse cx="652" cy="796" rx="136" ry="11" fill="' + INK + '" opacity=".16"/>' + box(606, 640, 30, 18, 6, STEEL, 4) + line('M612 636H630', 6) +
      box(546, 654, 150, 92, 44, '#6FA8DC') + flat('M590 657H652Q690 659 692 684Q660 668 620 670T552 688Q558 658 590 657Z', '#A9CFF0', .9) + flat('M552 716Q560 743 592 743H650Q684 742 691 716Z', '#5B8FC6', .75) + line('M574 660V740M668 660V740', 3, INK, ' opacity=".45"') +
      dot(621, 683, 17, WHITE, 3.6) + shape('M621 671Q632 684 629 690A9 9 0 0 1 613 690Q610 684 621 671Z', '#F9B27C', 3) + '<g class="ld-gauge">' + box(574, 706, 96, 24, 12, WHITE, 4) + '<rect class="ld-fill" x="578" y="710" width="88" height="16" rx="8" fill="#7FD3A8"/>' + line('M600 706V713M622 706V713M644 706V713', 2.6) + '</g>' +
      box(542, 744, 176, 16, 7, '#4F6FAE', 4) + line('M556 752H640', 3, '#8FB1EE') + cab(692, 754, '#7DB3E6', '#4F6FAE', '#CDE5F9') +
      dot(570, 742, 20, '#F59A90', 4) + dot(570, 742, 12, 'none', 3) + dot(570, 742, 5, WHITE, 3) + at(0, 772, 0, wheels([612, 736]));
  }
  function foodcar() {
    return '<ellipse cx="956" cy="796" rx="150" ry="11" fill="' + INK + '" opacity=".16"/><g class="ld-lift">' + many([['M862 730L954 646M954 730L862 646'], ['M862 646L954 562M954 646L862 562']], function (p) { return line(p[0], 11) + line(p[0], 4.6, STEEL); }) + many([[908, 688], [862, 646], [954, 646], [908, 604]], function (d) { return dot(d[0], d[1], 5.500, YELLOW, 3); }) + '</g>' +
      '<g class="ld-box">' + box(836, 598, 158, 122, 12, '#FFF8E6') + flat('M839 690H991V716H839Z', '#F9B27C') + line('M838 690H992', 3) + line('M850 706H980', 3, WHITE) +
      box(828, 586, 174, 18, 7, '#F9B27C', 4) + line('M842 594H930', 3, WHITE) +
      // a warm plate with a lid
      at(948, 662, 0, shape('M-27 10A27 27 0 0 1 27 10Z', '#A5E3C1', 4) + dot(0, -20, 5, YELLOW, 3.2) + line('M-17 2Q-14 -9 -4 -12', 3.4, WHITE) + box(-34, 9, 68, 9, 4, WHITE, 3.6)) +
      box(828, 716, 176, 14, 6, STEEL, 4) + line('M836 723H930', 3, WHITE) +
      '<g class="ld-cart">' + shape('M864 632q-3 -10 6 -10t6 10Z', '#F07C72', 2.8) + line('M871 622l3 -6', 2.8) + shape('M884 634L881 616H897L894 634Z', '#FFD66B', 2.8) + line('M890 616l5 -11', 2.8) + box(854, 634, 52, 72, 8, '#B9D0F4', 4) + many([646, 664, 682], function (y, i) { return box(860, y, 40, 13, 4, [YELLOW, WHITE, MINT][i], 2.8) + line('M875 ' + (y + 6.5) + 'H885', 3); }) + dot(864, 710, 5, '#5D6884', 3) + dot(896, 710, 5, '#5D6884', 3) + '</g></g>' +
      box(828, 742, 180, 18, 8, '#5E9E7C', 4) + line('M842 750H960', 3, '#A5E3C1') + cab(1002, 754, MINT, '#5E9E7C', '#DDF6E8') + at(0, 772, 0, wheels([880, 1042]));
  }
  // The plane is there. The cars come one after the other when the child presses an arrow.
  var CARS = ['do-bags', 'do-fuel', 'do-food', 'see-gus'];
  function apron(wet) {
    function arrow(id, x, d, name) { return hit(id, name, '<circle cx="' + x + '" cy="576" r="64" fill="transparent"/>' + dot(x, 576, 40, YELLOW, 5) + line(d, 11), 'ld-arrow'); }
    return '<clipPath id="ld-c"><rect x="70" y="124" width="1060" height="706" rx="32"/></clipPath><g clip-path="url(#ld-c)"><linearGradient id="ld-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (wet ? '#8E9FC6' : '#8FCBF5') + '"/><stop offset="1" stop-color="' + (wet ? '#D5DDEC' : '#E4F4FD') + '"/></linearGradient><rect x="60" y="120" width="1080" height="420" fill="url(#ld-sky)"/>' + gray(wet, (wet ? '' : cloud(990, 210, .7)) + cloud(150, 230, .5)) + (wet ? rain(80, 126, 1050, 400) : '') + flat('M60 440Q300 390 560 422T1140 410V520H60Z', '#B5DDB2') + '<rect x="60" y="484" width="1080" height="350" fill="#C3CCD9"/>' + line('M60 484H1140', 4, '#DDE4EC') +
      (wet ? windbag(wet) : '') + '<g transform="translate(30 60) scale(.92)"><ellipse cx="610" cy="500" rx="440" ry="18" fill="' + INK + '" opacity=".18"/><g class="ld-plane" transform="translate(620 346) scale(1.02)">' + side() + '<g class="ld-lights">' + many([[438, 4], [-446, -218]], function (l) { return dot(l[0], l[1], 26, '#FFF0A6', 0) + dot(l[0], l[1], 9, YELLOW, 4); }) + '</g></g>' +
      hit('do-bags', 'Put the suitcases in', '<g transform="translate(-116.6 -192.9) scale(1.27)">' + '<rect x="170" y="440" width="360" height="370" fill="transparent"/><g class="ld-bob">' + beltcar() + '</g>' + many(BAGS, function (b, i) { return '<g class="ld-case ld-case-' + i + '">' + b + '</g>'; }) + at(484, 704, 0, '<g class="ld-kid">' + kid('loader', 'smile', 'down') + '</g>', .5) + tick(402, 640) + '</g>', 'ld-car') +
      hit('do-fuel', 'Fill up the fuel', '<g transform="translate(-194.4 -264.4) scale(1.36)">' + '<rect x="410" y="600" width="370" height="210" fill="transparent"/>' + many([[15, INK], [6, '#F59A90']], function (h) { return '<path class="ld-hose" d="M548 742C476 730 476 610 540 540" fill="none" stroke="' + h[1] + '" stroke-width="' + h[0] + '" stroke-linecap="round"/>'; }) + '<g transform="translate(-22 0)"><g class="ld-bob">' + fuelcar() + '</g></g>' + tick(684, 636) + at(464, 704, 0, '<g class="ld-kid">' + kid('fueler', 'smile', 'hips') + '</g>', .5) + '</g>', 'ld-car') +
      hit('do-food', 'Bring the food', '<g transform="translate(-285.0 -212.8) scale(1.3)">' + '<rect x="740" y="590" width="340" height="220" fill="transparent"/><g class="ld-bob">' + foodcar() + '</g>' + tick(1064, 632) + at(778, 704, 0, '<g class="ld-kid">' + kid('steward', 'smile', 'down') + '</g>', .5) + '</g>', 'ld-car') +
      hit('see-gus', called('marshal') + ' shows the planes where to go', '<rect x="830" y="510" width="230" height="300" fill="transparent"/><g class="wk-gus">' + at(930, 640, 0, kid('marshal', 'happy', 'raise').replace('<g class="kid-head">', '<g>' + line('M114 28L132 -50', 20) + line('M114 28L132 -50', 11, '#FF9F5A') + '</g><g class="kid-head">'), .84) + '</g>', 'ld-car') +
      '</g></g>' + box(70, 124, 1060, 706, 32, 'none').replace('/>', ' pointer-events="none"/>') + arrow('go-left', 122, 'M133 556L111 576L133 596', 'The car before') + arrow('go-right', 1078, 'M1067 556L1089 576L1067 596', 'The next car');
  }
  function playReady(g) {
    var n = 0; return function (id, e) {
      if (id.indexOf('do-') || e.classList.contains('is-on')) return; e.classList.add('is-on'); if (id === 'do-bags') g.classList.add('is-hold-open');
      later(g, function () { e.classList.add('is-done'); if (id === 'do-bags') g.classList.remove('is-hold-open'); if (++n === 3) g.classList.add('is-all'); }, id === 'do-bags' ? 3600 : 3000);
    };
  }

  // ---- WHAT THE THINGS LOOK LIKE IN THE ROOMS, and where their label is
  var ROOMS = {
    cockpit: [
      { id: 'map', tag: 'Map', x: 412, y: 380, color: '#7DA0DC', title: 'Pick up and drop off', draw: map, play: playMap, art: at(412, 456, -4, '<ellipse cx="0" cy="34" rx="64" ry="7" fill="' + INK + '" opacity=".22"/>' + shape('M-62 -38L-22 -48L20 -36L62 -46V24L20 34L-22 22L-62 32Z', '#CFEAF7') + flat('M-22 -48L20 -36V34L-22 22Z', '#B4DDF2') + shape('M-50 -14C-46 -28 -24 -26 -26 -12C-28 2 -48 2 -50 -14Z', '#BFE3B4', 3) + shape('M26 -14C32 -28 52 -24 50 -8C48 8 28 4 26 -14Z', '#F7E3B0', 3) + line('M-34 10Q-6 -20 30 4', 4.5, '#EE7F7F', ' stroke-dasharray="1 9"') + line('M-22 -48V22M20 -36V34', 3) + shape('M-62 -38L-22 -48L20 -36L62 -46V24L20 34L-22 22L-62 32Z', 'none')) },
      { id: 'photos', tag: 'Photos', x: 862, y: 366, color: '#B9A8E6', title: 'Photos of our flight', draw: photos, play: playPhotos, art: at(862, 446, 5, '<ellipse cx="2" cy="42" rx="56" ry="7" fill="' + INK + '" opacity=".22"/>' + CAMERA) }],
    hangar: [
      { id: 'tools', tag: 'Tools', x: 1122, y: 400, color: '#F9B27C', title: 'Put every tool back in its place', draw: board, play: playTools, art: '<g transform="translate(0 -20)">' + box(1058, 424, 128, 124, 12, '#9CC3E8') + many([[1082, 'wrench', .4], [1122, 'driver', .4], [1162, 'hammer', .4]], function (t) { return at(t[0], 488, 0, TOOLS.filter(function (q) { return q.id === t[1]; })[0].art.replace(/stroke-width="[^"]*"/g, 'stroke-width="8"'), t[2]); }) + dot(1068, 434, 3, INK, 0) + dot(1176, 434, 3, INK, 0) + '</g>' },
      { id: 'paint', tag: 'Paint', x: 462, y: 742, color: '#86CFA0', title: 'Paint our plane', draw: paint, play: playPaint, art: at(430, 822, 0, pot('#7DA0DC'), .62) + at(496, 832, 0, pot('#F9C75E'), .62) + at(456, 860, -8, line('M-40 0H18', 11) + line('M-40 0H18', 5, WOOD) + box(16, -10, 16, 20, 3, STEEL, 3.6) + shape('M32 -10C48 -12 58 -4 64 4C54 10 44 11 32 10Z', '#7DA0DC', 3.6), .9) }],
    gate: [
      { id: 'window', own: true, color: '#7DA0DC', title: 'Outside', draw: workers, play: playWorkers },
      { id: 'board', own: true, color: '#6F809C', title: 'All flights today', draw: flights, play: playFlights },
      { id: 'guard', tag: 'Security', x: 1104, y: 500, color: '#7DA0DC', title: 'Security needs your help', draw: guard, play: playGuard, art: '' }]
  };
  function calm() { return root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function again(e, cls) { e.classList.remove(cls); void e.getBoundingClientRect(); e.classList.add(cls); }
  function later(g, f, ms) { setTimeout(function () { if (g.isConnected) f(); }, calm() ? Math.min(ms, 60) : ms); }
  // Opens the close-up inside the picture. Nothing of the room can be tapped while it is open
  function open(host, room, id, back, age, ask) {
    var f = ROOMS[room].filter(function (x) { return x.id === id; })[0], svg = host.querySelector('svg'); if (!f || svg.querySelector('.fun')) return null;
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'fun fun-' + id); g.innerHTML = panel(f.color, f.title, f.draw(svg.classList.contains('is-stormy'), age || '6-8', svg)); svg.appendChild(g);
    function point(e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
    var act = f.play(g, point, host, age || '6-8', ask);
    function shut() { if (!g.isConnected) return; g.remove(); if (back) back(); }
    function run(e, key) { var t = e.target.closest('[data-fun]'); if (!t) return; if (t.dataset.fun === 'close') return shut(); if (act(t.dataset.fun, t, key) === 'close') shut(); }
    ['click', 'pointerdown', 'pointermove', 'pointerup'].forEach(function (n) { g.addEventListener(n, function (e) { e.stopPropagation(); }); });
    g.addEventListener('click', function (e) { run(e); });
    g.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') return shut(); if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(e, true); } });
    return shut;
  }
  root.PilotFun = { rooms: ROOMS, open: open, coat: coat, hide: hide, guardArt: guardArt, sticker: '' };
})(typeof window !== 'undefined' ? window : this);

// Career Quest: the pictures for the PILOT job, ready for the story. The airport door, and the three rooms.
(function (root) {
  var A = root.PilotArt, shape = A.shape, line = A.line, flat = A.flat, dot = A.dot, box = A.box, at = A.at, words = A.words, many = A.many, range = A.range;
  var INK = '#514168', WHITE = '#FFFFFF', YELLOW = '#FFE07A', CORAL = '#F59A90', STEEL = '#A9B6C9';
  var BUBBLES = {
    cockpit: { '6-8': 'Here comes the rain', '9-10': 'It’s bumpy ahead', '11-12': 'Fog everywhere' },
    hangar: { '6-8': 'Is the plane okay?', '9-10': 'One red needle', '11-12': 'I signed too early' },
    gate: { '6-8': 'Why are we waiting?', '9-10': 'Too many suitcases', '11-12': 'Where is Walter?' }
  };
  var SKY = { '6-8': 'storm', '9-10': 'day', '11-12': 'fog' };
  var LEO = { '6-8': 'smile', '9-10': 'smile', '11-12': 'smile' };
  var HAND = shape('M-10 8C-10 -6 12 -6 12 8V52C16 44 32 44 34 56C40 48 54 50 55 62C62 56 74 60 74 72V104C74 132 56 146 30 146C6 146 -4 136 -16 118L-42 80C-50 66 -34 56 -24 66L-10 82Z', WHITE, 5) + line('M12 52V78M34 58V80M55 64V82', 4);
  var STEP = { belts: ['Belts', 'belts'], wipers: ['Wipers', 'wipers'], lights: ['Lights', 'lights'], slow: ['Slow down', 'speed'], gear: ['Wheels', 'gear'] };
  // What Omar knows about the fog
  var FOG = {
    hello: ['Hello, Captain! You can’t land here right now. What do you want to know?'],
    ask: [['How long will the fog stay?', ['Nobody knows. Maybe 30 minutes, and maybe the whole evening.']], ['Where else can we land?', ['In Green Bay. There’s no fog there. But it’s 2 hours by bus to Sunny Island.']],
      ['What do the other planes do?', ['Two of them are waiting in the air. One already went to Green Bay.']]]
  };

  // ---- THE AIRPORT from outside: the building with the door, the tower, and our plane
  function airport(open, name) {
    function cloud(x, y, s) { return at(x, y, 0, flat('M-92 28A28 28 0 0 1 -84 -22A34 34 0 0 1 -38 -42A46 46 0 0 1 42 -48A36 36 0 0 1 86 -14A24 24 0 0 1 84 30Q64 42 40 32Q8 44 -28 33Q-62 42 -92 28Z', WHITE) + line('M-52 14q18 12 40 4M4 18q24 10 50 -2', 6, '#D7E9F8'), s); }
    function window(x, who, mood) { return '<clipPath id="ap-' + x + '"><rect x="' + x + '" y="352" width="118" height="132" rx="14"/></clipPath>' + box(x, 352, 118, 132, 14, '#CFE4F6', 4.5) + '<g clip-path="url(#ap-' + x + ')">' + flat('M' + (x + 14) + ' 352h26l-22 140h-26Z', WHITE, .55) + (who ? at(x + 59, 446, 0, root.KidventureKids.draw(who, { mood: mood, arms: 'wave', mark: false }), .56) : '') + '</g>' + box(x, 352, 118, 132, 14, 'none', 4.5) + box(x - 8, 480, 134, 14, 6, WHITE, 4); }
    return '<svg class="kidventure-scene ap" viewBox="0 0 1200 900" role="group" aria-label="The airport" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ap-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FCBF5"/><stop offset="1" stop-color="#E4F4FD"/></linearGradient><linearGradient id="ap-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBFAF7"/><stop offset="1" stop-color="#E3E9F2"/></linearGradient></defs><rect width="1200" height="900" fill="url(#ap-sky)"/>' +
      at(1086, 116, 0, A.sun(0, 0, YELLOW, '#FFD35E', '#FFC94A', .8)) + cloud(150, 96, .8) + cloud(566, 74, .6) + cloud(930, 220, .62) + flat('M0 640Q180 560 380 620T760 600T1200 610V900H0Z', '#B5DDB2') + '<rect y="700" width="1200" height="200" fill="#C3CCD9"/>' + line('M0 700H1200', 4.5) + flat('M640 760H1200V778H640Z', '#F2CF63', .9) +
      // the tower
      shape('M716 700L730 372H786L800 700Z', 'url(#ap-wall)') + line('M744 420V660', 5, WHITE) + shape('M690 372L674 282H842L826 372Z', '#BFE3FB') + line('M732 284L738 370M784 284L778 370', 4.5) + flat('M694 290H716L722 366H706Z', WHITE, .6) + shape('M664 284Q666 258 692 256H824Q850 258 852 284Z', '#6F92D0') + line('M758 256V206', 6) + dot(758, 200, 10, CORAL, 4) + box(684, 366, 148, 18, 8, '#DCE4EE', 4.5) +
      // the building
      shape('M34 312Q340 176 646 312V822H34Z', 'url(#ap-wall)') + shape('M10 328Q340 172 670 328L660 296Q340 138 20 296Z', '#7DA0DC') + line('M52 298Q340 172 628 298', 5, '#B9D0F4') + window(64, 'luna', 'happy') + window(209, 'tama', 'smile') + window(354, '', '') + window(498, 'yara', 'excited') +
      box(34, 520, 612, 26, 0, '#98B6EA', 4.5) +
      // the sign
      box(196, 214, 288, 84, 26, WHITE) + at(248, 256, 0, shape('M0 -13L9 3L44 -10Q38 14 12 15L0 25L-12 15Q-38 14 -44 -10L-9 3Z', YELLOW, 4), .78) + words(376, 270, name ? 36 : 40, name || 'Airport') +
      // the big window next to the door
      box(446, 588, 172, 170, 14, '#CFE4F6') + flat('M466 590H506L476 756H448Z', WHITE, .55) + line('M532 590V756', 4.5) + box(436, 756, 192, 16, 7, WHITE, 4) +
      // the door
      '<g class="ap-door' + (open ? ' is-open' : '') + '" data-thing="door" data-tap="door" tabindex="0" role="button" aria-label="Open the door">' + box(196, 566, 228, 256, 14, '#6F809C') + '<clipPath id="ap-way"><rect x="212" y="582" width="196" height="240"/></clipPath><g clip-path="url(#ap-way)"><rect x="212" y="582" width="196" height="240" fill="#FFF3CF"/>' + shape('M212 822L252 772H368L408 822Z', '#D9C7A8', 4) + line('M252 772V582M368 772V582', 4) + box(280, 640, 60, 132, 6, '#8FB1EE', 4) + '<g class="ap-leaf ap-leaf-l">' + box(210, 580, 101, 246, 4, '#CFE4F6', 4) + flat('M224 582H248L228 822H212Z', WHITE, .55) + line('M296 690V734', 7) + '</g><g class="ap-leaf ap-leaf-r">' + box(309, 580, 101, 246, 4, '#CFE4F6', 4) + flat('M322 582H346L326 822H310Z', WHITE, .55) + line('M324 690V734', 7) + '</g></g>' + box(212, 582, 196, 242, 6, 'none', 4) + '</g>' +
      // our plane
      at(926 - 600 * .43, 520, 0, root.PilotHangar.plane(), .43) +
      flat('M0 826H660V900H0Z', '#DDE3EC') + line('M0 826H660V900', 4.5) + (name ? at(700, 800, 0, '<ellipse cx="0" cy="66" rx="150" ry="11" fill="#4F5F80" opacity=".24"/>' + box(-136, -72, 272, 124, 24, YELLOW) + box(-120, -54, 200, 52, 10, '#CFE4F6', 4) + line('M-54 -54V-2M14 -54V-2', 4) + box(92, -54, 32, 96, 8, '#CFE4F6', 4) + line('M-136 20H92', 4, CORAL) + many([-82, 60], function (x) { return dot(x, 50, 23, '#5D6B8A', 4.5) + dot(x, 50, 9, WHITE, 3); }), .9) : '') + '<g data-thing="person-teacher">' + at(106, 856, 0, '<g class="pl-eva">' + A.owl('happy') + '</g>', .84) + '</g>' + A.name(122, 888, 'Captain Eva') + (name ? '' : A.tag(310, 646, 'Open', 'door')) + '</svg>';
  }
  function svg(id, o) {
    o = o || {}; var age = o.age || '6-8';
    if (id === 'door') return airport();
    if (id === 'cockpit') return root.PilotCockpit.svg({ sky: SKY[age], mood: 'smile', tags: false });
    if (id === 'hangar') return tidy(root.PilotHangar.svg({ mood: 'smile' }), age);
    return root.PilotGate.svg(age);
  }
  // ---- TWO THINGS TO PLAY WITH IN EVERY ROOM (career extras at the top of this file). They are only for fun and never change the story.
  var FUN = root.PilotFun, TOYS = {}; Object.keys(FUN.rooms).forEach(function (r) { TOYS[r] = FUN.rooms[r].map(function (f) { return f.id; }); }); TOYS.gate.push('seats', 'who');
  function add(before, cls, id, label, art, inside) { var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', cls); if (id) { g.setAttribute('data-tap', id); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', label); } g.innerHTML = art; if (inside) before.appendChild(g); else before.parentNode.insertBefore(g, before); return g; }
  function toys(id, svg, age) {
    var q = function (s) { return svg.querySelector(s); }, top = { cockpit: q('.ck-in'), hangar: svg, gate: q('.gt-tags') }[id];
    FUN.rooms[id].forEach(function (f) {
      if (f.own) return; // the picture has it already
      var art = [f.id, f.tag, f.id === 'guard' ? FUN.guardArt(svg) : f.art];
      if (id === 'cockpit') add(top, 'toy', art[0], art[1], art[2], true); // on the dashboard, in front of the window
      if (id === 'hangar') add(f.id === 'tools' ? q('[data-thing=person-mechanic]') : q('[data-thing=torch]'), 'toy', art[0], art[1], art[2]);
      if (id === 'gate') add(q('.gt-who'), 'toy', art[0], art[1], art[2]);
      tagged(top, A.tag(f.x, f.y, f.tag, f.id));
    });
    if (id === 'gate') { tagged(top, A.tag(766, 474, 'Seats', 'seats')); FUN.hide(svg, age); }
    if (id !== 'cockpit') FUN.coat(svg.parentNode);
  }
  function tagged(top, art) { var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = art; top.appendChild(g); }

  // Only the first story is about things that are wrong with the plane. In the others they are not there.
  function tidy(art, age) { return age === '6-8' ? art : art.replace('class="kidventure-scene hg"', 'class="kidventure-scene hg is-tidy"'); }

  // Did the child just use the keyboard?
  var lastKey = 0; if (typeof document !== 'undefined') { document.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') lastKey = Date.now(); }, true); document.addEventListener('pointerdown', function () { lastKey = 0; }, true); }
  function play(host, id, o) {
    var alive = true, tour = false, act = null, calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches, moods = {}, cabin = null, gate = null, hangar = null, timers = [], fresh = o.fresh || null, conf = fresh ? { mechanic: fresh.mechanic, finds: fresh.finds || [], bad: fresh.bad, low: fresh.low, leave: true } : {}, sky = fresh ? fresh.sky : SKY[o.age], watch = 0, PILOT = (fresh && fresh.copilot) || 'copilot', FIXER = (fresh && fresh.mechanic) || 'mechanic', rainy = sky === 'storm' && (fresh ? fresh.kind === 'rain' : o.age === '6-8');
    function one(q) { return host.querySelector(q); }
    function later(f, ms) { timers.push(setTimeout(function () { if (alive) f(); }, ms)); }
    function say(t, mood, who) { if (t && act && (who === PILOT || who === FIXER) && moods[who] !== (mood || 'smile')) face(who, mood || 'smile'); if (t && act && o.onSay) o.onSay(t, mood || 'smile', who || 'teacher'); }
    function shakeWords() { var all = document.querySelectorAll('.story-side .story-bubble'), b = all[all.length - 1]; if (b) b.classList.add('is-shaking'); }
    function done(key, note) { if (act && o.onDone) o.onDone(key ? { key: key, who: '', note: note || '' } : null); }
    function tell(t, who) { if (act) act.heard = t; if (act && act.quiet) return; say(t, who === 'Leo' || who === 'Rosa' ? 'smile' : /^(Oh|The needle is in the red)/.test(t) ? 'worried' : 'smile', { Leo: PILOT, Rosa: FIXER }[who]); }

    // Only what the child can use now has a label and can be tapped
    var allowed = [];
    var shutFun = null;
    function allow(list, shut) { if (!list.length && !shut && !act && TOYS[id] && !one('.ap')) list = TOYS[id]; allowed = list; host.querySelectorAll('.ck-tag').forEach(function (t) { t.style.display = list.indexOf(t.dataset.tap) >= 0 || t.dataset.tap === 'paper' ? '' : 'none'; }); host.querySelectorAll('[data-tap][tabindex]').forEach(function (t) { t.setAttribute('tabindex', /^(un)?paper$/.test(t.dataset.tap) || list.indexOf(t.dataset.tap) >= 0 && !t.classList.contains('toy') ? '0' : '-1'); }); }
    function guard(e) {
      var list_ = e.target.closest && e.target.closest('[data-tap]'), lk = list_ && list_.dataset.tap;
      if (lk === 'paper' || lk === 'unpaper' || (lk === 'line' && !(act && act.reads))) { var key = e.type === 'keydown'; if (key && e.key !== 'Enter' && e.key !== ' ') return; e.stopPropagation(); if (key) e.preventDefault(); if (e.type !== 'pointerdown' && lk !== 'line') paper(lk === 'paper', key); return; }
      if (e.type === 'keydown' && e.key === 'Escape' && LIST.open) { e.stopPropagation(); return paper(false, true); }
      if (host.querySelector('.scene-light')) return; // the owl shows something: only the hand can be tapped
      var t = e.target.closest && (e.target.closest('[data-tap],[data-yoke]')); if (!t) return;
      var k = t.dataset.tap || 'yoke';
      if (allowed.indexOf(k) < 0) { e.stopPropagation(); if (e.type === 'pointerdown') e.preventDefault(); if (e.type === 'click' && act && act.help && !act.over && k !== 'yoke') act.help(); }
      else if (e.type === 'keydown' && act && act.click && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); if (k !== 'radio' || !one('.ck.is-calling')) t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); } // here a key does the same as a tap
    }
    ['click', 'pointerdown', 'keydown'].forEach(function (n) { host.addEventListener(n, guard, true); });
    function again(e, cls) { e.classList.remove(cls); void e.getBoundingClientRect(); e.classList.add(cls); }
    function toy(e) {
      if (act || !TOYS[id] || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
      var t = e.target.closest('[data-tap]'), k = t && t.dataset.tap; if (!k || TOYS[id].indexOf(k) < 0 || allowed.indexOf(k) < 0) return;
      e.preventDefault(); e.stopPropagation(); if (k === 'seats' || k === 'who') { var w = t.closest('.gt-who'); return gate.seat(w && w.dataset.who); }
      var byKey = e.type === 'keydown'; shutFun = FUN.open(host, id, k, function () { shutFun = null; var tag = byKey && one('.ck-tag[data-tap=' + k + ']'); if (tag) tag.focus({ preventScroll: true }); }, o.age) || shutFun;
      if (byKey && one('.fun .fun-hit')) one('.fun .fun-hit').focus({ preventScroll: true });
    }
    host.addEventListener('click', toy); host.addEventListener('keydown', toy);

    // THE CLIPBOARD: it opens big whenever the child taps it, and shows what is checked and what isn't
    var LIST = { seen: {}, now: '', open: false };
    function paper(open, key) {
      var pic = one('svg'); if (!pic || !one('.hg-paper')) return; LIST.open = open; pic.classList.toggle('has-paper', open); var n = 0;
      host.querySelectorAll('.hg-line').forEach(function (g) { var s = LIST.seen[g.dataset.line]; if (s) n++; g.setAttribute('class', 'hg-line' + (s ? ' ' + s : '')); }); one('.hg-count').textContent = n + ' of 5 checked';
      if (key) { var e = one(open ? '.hg-paper g[data-tap=unpaper]' : '.ck-tag[data-tap=paper]'); if (e) e.focus({ preventScroll: true }); }
    }
    function build() {
      if (id === 'door') host.innerHTML = airport();
      if (id === 'cockpit') { if (cabin) cabin.stop(); cabin = root.PilotCockpit.play(host, { sky: sky, mood: moods[PILOT] || LEO[o.age], hook: hook, who: fresh ? { copilot: PILOT, tower: fresh.tower && fresh.tower[0], tower2: fresh.tower && fresh.tower[1] } : null }, tell); if (rainy) { cabin.set('wipers', false); cabin.set('belts', false); one('svg').classList.add('is-dry'); } if (sky === 'fog') cabin.set('lights', false); }
      if (id === 'hangar') { hangar = root.PilotHangar.play(host, conf, tell); one('svg').classList.toggle('is-tidy', !fresh && o.age !== '6-8'); if (!fresh && o.age === '11-12') one('svg').classList.add('has-list', 'has-cover'); one('svg').classList.toggle('is-dim', conf.bad === 'lights'); }
      if (id === 'gate') gate = root.PilotGate.play(host, o.age, { fresh: fresh, say: say, done: function (k) { done(k); } });
      if (TOYS[id]) toys(id, one('svg'), o.age); if (one('.has-list')) { tagged(one('svg'), A.tag(790, 866, 'My list', 'paper')); tagged(one('svg'), root.PilotHangar.paper()); LIST.seen = {}; paper(false); } one('svg').classList.add('is-story', 'fade-in'); allow([], true);
      Object.keys(moods).forEach(function (w) { face(w, moods[w]); });
    }
    function face(who, mood, arms) {
      moods[who] = mood; var e;
      if (who === 'teacher') { e = one('.pl-eva'); if (e) e.innerHTML = A.owl(mood); }
      else if (who === PILOT && (e = one('.pl-leo'))) e.innerHTML = A.leo(mood, arms || (mood === 'thinking' ? 'chin' : mood === 'happy' ? 'cheer' : 'hold'));
      else if (who === FIXER && (e = one('.pl-rosa'))) e.innerHTML = root.KidventureKids.draw(FIXER, { mood: mood, arms: arms || (mood === 'thinking' ? 'chin' : mood === 'happy' ? 'raise' : mood === 'smile' ? 'hips' : 'down'), markAt: [100, -64] });
      else if (gate) gate.face(who, mood, arms);
    }

    // ---- THE RADIO: the picture shows who is talking, and the words are next to it
    var hook = { calls: {}, parts: {}, told: false,
      early: function (who) { hook.told = true; later(function () { say('Ask ' + ({ amira: 'Captain Amira', ben: 'Captain Ben', mei: 'Captain Mei' }[who] || (root.KidventureKids.adults.filter(function (k) { return k.id === (fresh && fresh.tower || 'control'); })[0] || { name: 'Omar' }).name) + ' two questions first. Then you can hang up.', 'smile'); }, 0); }, last: null, only: '', asks: 1, room: fresh ? fresh.room : o.age === '11-12' ? FOG : null,
      says: function (who, t) { hook.last = { who: who, says: t, mood: who === 'pilotAmira' ? 'worried' : 'smile', mine: hook.said }; hook.said = ''; chat({}); },
      said: '', mine: function (t) { hook.said = t; if (hook.last) chat({ says: '…', mine: t }); },
      choices: function (list, pick) { chat({ ask: 'What do you say?', options: list, pick: pick }); },
      called: function (who, n) {
        hook.told = true; hook.calls[who] = n; hook.last = null; hook.said = ''; if (o.onChat) o.onChat(null); var c = Object.keys(hook.calls);
        if (hook.first && c.indexOf(hook.first) < 0) later(function () { say('That helps. Now call Captain Amira. She’s right in the bumpy air!', 'smile'); }, 0);
        else if (hook.first && c.every(function (k) { return k === hook.first || k === 'control'; })) later(function () { say('Good to know! Now call one more pilot. Maybe it’s calm somewhere else.', 'smile'); }, 0);
        else if (hook.first && c.indexOf('control') < 0) later(function () { say('Only flight control is left. Tap Call under Omar.', 'smile'); }, 0);
        else { done(hook.first ? 'control' : c[0]); later(function () { say(hook.only ? 'Now you know enough to decide.' : 'You called all three. Now tap I’m done!', 'happy'); }, 0); }
      } };
    function chat(more) { if (act && o.onChat && hook.last) o.onChat(Object.assign({}, hook.last, more)); if (more.options && Date.now() - lastKey < 9000) later(next, 60); }

    var ACTS = {
      radio: function (t) {
        hook.calls = {}; hook.parts = {}; hook.asked = 0; hook.only = t.only || ''; hook.first = t.first || ''; hook.need = t.calls || 1; hook.asks = t.asks || 2;
        act.bar = function () { if (hook.only) return range(hook.asks).map(function (i) { return [i ? 'One more question' : 'Your first question', 'control' in hook.calls || hook.asked > i]; }).concat([['Say thank you', 'control' in hook.calls]]); var c = Object.keys(hook.calls), p = c.filter(function (k) { return k !== 'control' && k !== hook.first; }); var two = p[0] || (hook.parts.ben ? 'ben' : hook.parts.mei ? 'mei' : ''); function full(k) { return Math.min(1, (hook.parts[k] || 0) / 2); } return [['Captain Amira', hook.first in hook.calls, full(hook.first)], [two ? { ben: 'Captain Ben', mei: 'Captain Mei' }[two] : 'One more pilot', p.length, full(two)], ['Flight control', 'control' in hook.calls, full('control')]]; };
        act.quiet = true;
        allow(['radio', 'call-amira', 'call-ben', 'call-mei', 'call-control', 'hangup', 'back']);
        host.addEventListener('click', act.click = function (e) { var k = (e.target.closest('[data-tap]') || { dataset: {} }).dataset.tap; hook.said = ''; if (k === 'back') { hook.last = null; o.onChat(null); if (!hook.told) later(function () { act && act.list(); }, 0); } hook.told = false;
          if (k === 'hangup') later(function () { if (act && act.list && !one('.ck.is-calling') && !act.over && Object.keys(hook.calls).length < hook.need) act.list(); }, 0);
          if (k === 'radio') say(t.only ? 'Tap Call next to flight control.' : whom(), 'smile');
          if (/^call-/.test(k)) { if (one('.ck.at-list')) say('This pilot is talking to someone else. Call another one.', 'thinking'); else say('Ring, ring…', 'smile'); } });
        act.list = function () { say(!one('.ck.is-calling') ? 'Here is the radio. Tap it!' : t.only ? 'Tap Call next to flight control.' : whom(), 'smile'); };
        act.help = function () { say(!one('.ck.is-calling') ? 'The radio is next to me. Tap it!' : hook.only ? 'Ask flight control at least two things. Then say thank you.' : whom(), 'thinking'); };
        function whom() { var c = Object.keys(hook.calls); return hook.first && c.indexOf(hook.first) < 0 ? 'Tap Call under Captain Amira. She’s in the bumpy air right now.' : hook.first && c.every(function (k) { return k === hook.first || k === 'control'; }) ? 'Now call one more pilot. Tap Call.' : hook.first && c.indexOf('control') < 0 ? 'Now call Omar at flight control. Tap Call.' : 'Who else do you want to call? Tap Call.'; }
        act.end = function () { host.removeEventListener('click', act.click); cabin.inside(); };
        say('Here is the radio. Tap it!', 'smile');
      },
      steps: function (t) {
        if (t.sky && t.sky !== sky) { sky = t.sky; build(); } else cabin.inside(); if (fresh) act.dry = true;
        act.quiet = true; var later_ = false, list = t.steps, at_ = 0, mixed = false; list.forEach(function (k) { cabin.set(k, false); });
        allow(['belts', 'wipers', 'lights', 'speed', 'gear']);
        host.querySelectorAll('.ck-tag').forEach(function (g) { g.style.display = list.some(function (k) { return STEP[k][1] === g.dataset.tap; }) ? '' : 'none'; });
        act.order = true; act.bar = function () { return list.map(function (k, i) { return [STEP[k][0], i < at_]; }); }; function draw() { bar(); }
        var WHERE = { belts: 'Tap the Belts switch at the top.', wipers: 'Tap the Wipers switch at the top.', lights: 'Tap the Lights switch at the top.', slow: 'Turn the speed to Slow.', gear: 'Tap Wheels.' }, WELL = { belts: 'Now everyone knows: sit down, belt on!', wipers: 'The wipers are on. Now we can see better.', lights: 'The lights are on. Now others can see us better.', slow: 'Good. The speed is on Slow now.', gear: 'The wheels are down, and all three lights are green.' };
        var wasGear = cabin.gear();
        act.check = function () {
          var gear = cabin.gear(); if (gear !== wasGear) { wasGear = gear; if (gear === 'fast') { mixed = true; say('That’s Fast! Then the plane shakes even more. Turn the speed down to Slow.', 'worried', PILOT); return; } if (gear === 'normal' && list.indexOf('slow') >= 0) { mixed = true; say(at_ > list.indexOf('slow') ? 'Wait, now we’re faster again. Turn the speed back to Slow.' : 'This is our normal speed. That’s still too fast. Turn it to Slow.', 'thinking', PILOT); if (at_ > list.indexOf('slow')) return; } }
          list.forEach(function (k, i) {
            if (i < at_ && !cabin.has(k)) { if (k === 'slow') { if (cabin.gear() === 'fast' || later_) return; later_ = true; later(function () { later_ = false; if (act && !cabin.has('slow')) { cabin.set('slow', true); wasGear = 'slow'; } }, 2600); } else cabin.set(k, true); }
            if (i > at_ && cabin.has(k)) { cabin.set(k, false); mixed = true; var pic = one('svg'); pic.classList.remove('is-no'); void pic.getBoundingClientRect(); pic.classList.add('is-no'); say('Not yet. Something else comes first. ' + WHERE[list[at_]], 'thinking'); } // is-no = the sound for "not yet"
          });
          if (at_ < list.length && cabin.has(list[at_])) { var k = list[at_++], own = one('.ck-tag[data-tap=' + STEP[k][1] + ']'); if (own) own.style.display = 'none'; draw(); if (at_ === list.length) done(mixed ? 'mixed' : 'order'); say(WELL[k] + (at_ < list.length ? ' Next: ' + WHERE[list[at_]] : ''), at_ === list.length ? 'happy' : 'smile'); }
        };
        watch = setInterval(function () { if (act && act.check && !(host.querySelector('.ck-lever') || {}).held) act.check(); }, 220);
        act.help = function () { say(WHERE[list[at_]], 'thinking'); };
        act.end = function () { clearInterval(watch); if (act.dry && rainy) one('svg').classList.remove('is-dry'); if (t.sky) { cabin.stop(); cabin = null; host.innerHTML = airport(false, 'Green Bay'); one('svg').classList.add('is-story', 'fade-in'); allow([]); } };
        if (t.sky) cabin.low();
        draw(); say('First things first. ' + WHERE[list[0]], 'smile');
      },
      // bumpy air: the wind pushes the plane, and the captain holds it straight. The ball stays in the green part
      level: function () {
        cabin.inside(); act.quiet = true; var gusts = [-9, 10, -11], n = 0, good = 0, rest = true, told = 0, g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); allow(['yoke']); cabin.set('belts', true);
        act.order = true; act.bar = function () { return [['First gust', n > 0], ['Second gust', n > 1], ['Last gust', n > 2]]; };
        g.setAttribute('class', 'pl-level'); g.innerHTML = A.box(400, 418, 400, 62, 31, '#FFFFFF', 5) + A.box(414, 432, 372, 34, 17, '#FBD3CD', 3) + A.box(540, 432, 120, 34, 17, '#8ED3AC', 3) + '<g class="pl-ball">' + A.dot(600, 449, 21, '#FFE07A', 5) + A.line('M590 443Q594 435 602 435', 4, '#FFFFFF') + '</g>'; one('.ck-in').insertBefore(g, one('[data-thing=person-teacher]')); var ball = g.querySelector('.pl-ball');
        function side(x) { return x > 0 ? 'right' : 'left'; }
        function gust() { rest = false; good = 0; cabin.push(gusts[n]); say('Whoa! The wind pushes us to the ' + side(gusts[n]) + '. Turn ' + side(-gusts[n]) + ', and hold it there!', 'surprised', PILOT); told = Date.now(); }
        watch = setInterval(function () {
          var l = cabin.leaning(); ball.setAttribute('transform', 'translate(' + Math.max(-164, Math.min(164, l * 13)).toFixed(1) + ' 0)'); if (!alive || rest) return;
          var worse = cabin.turning() * gusts[n] > 0 && Math.abs(cabin.turning()) > 4; one('svg').classList.toggle('is-wrong', worse); good = Math.abs(l) < 4.4 ? good + 1 : 0; g.classList.toggle('is-good', good > 2);
          if (worse && Date.now() - told > 1500) { told = Date.now(); say('Now we lean even more! Turn ' + side(-gusts[n]) + '.', 'worried', PILOT); shakeWords(); }
          else if (!worse && Math.abs(cabin.turning()) > 4 && l * gusts[n] < 0 && Math.abs(l) > 5 && Date.now() - told > 2600) { told = Date.now(); say('A little less now. Bring the ball back to the green part.', 'thinking', PILOT); }
          if (good > 12) { rest = true; n++; cabin.push(0); if (n === gusts.length) { say('The plane is steady. That was really good!', 'happy', PILOT); done('all'); later(function () { cabin.lean(0); }, 300); allow([]); } else { say('Steady! But I think there’s more wind.', 'happy', PILOT); later(function () { gust(); }, 2300); } }
        }, 100);
        act.help = function () { say('Hold the blue wheel and turn it to the ' + side(-gusts[Math.min(n, 2)]) + ' until the ball is in the green part.', 'thinking'); };
        act.end = function () { clearInterval(watch); one('svg').classList.remove('is-wrong'); g.remove(); cabin.push(0); cabin.lean(0); };
        say('Do you see the ball? When it’s in the green part, the plane is straight.', 'smile', PILOT); later(gust, 2600);
      },
      // the landing, one step after the other: get over the runway, open the wheels, bring the plane down
      land: function (t) {
        sky = t.sky || 'day'; build(); act.quiet = true; allow(['yoke']); cabin.set('lights', true); cabin.set('slow', true); cabin.low();
        var p = 0, off = 210, step = 'line', ticks = 0, told = Date.now(), busy = Date.now(), held = false, close = false, g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'pl-runway'); one('.ck-tilt').appendChild(g);
        var hand = document.createElementNS('http://www.w3.org/2000/svg', 'g'); hand.setAttribute('pointer-events', 'none'); one('svg').appendChild(hand);
        act.order = true; act.bar = function () { return [['Over the runway', step !== 'line'], ['Wheels open', cabin.has('gear')], ['On the ground', act.over]]; };
        function draw() {
          var top = 330, y = 372 + p * 300, x1 = 600 + off * (.55 + p * .3), x2 = 600 + off * (.9 + p * 1.5), a = 16 + p * 60, b = 66 + p * 640; function X(k, s) { return x1 + (x2 - x1) * k + (a + (b - a) * k) * s; } function Y(k) { return top + (y - top) * k; }
          g.innerHTML = '<rect x="-400" y="326" width="2000" height="700" fill="#BFE3B4"/>' + A.flat('M-400 326Q0 296 400 326T1200 322T1700 326V350H-400Z', '#A3D6A0') + A.shape('M' + [[0, -1], [0, 1], [1, 1], [1, -1]].map(function (q) { return X(q[0], q[1]).toFixed(1) + ' ' + Y(q[0]).toFixed(1); }).join('L') + 'Z', '#8F9BB0', 4) + A.many([.06, .2, .4, .66], function (k) { var e = k + .035 + k * .13; return A.flat('M' + [[k, -.05], [k, .05], [e, .05], [e, -.05]].map(function (q) { return X(q[0], q[1]).toFixed(1) + ' ' + Y(q[0]).toFixed(1); }).join('L') + 'Z', '#FFFFFF'); }) + A.many([.08, .22, .42, .7, 1], function (k) { return A.many([-1.12, 1.12], function (s) { return A.dot(X(k, s).toFixed(1), Y(k).toFixed(1), (3 + k * (4 + p * 8)).toFixed(1), '#FFE07A', 3); }); });
        }
        // the hand shows what to do: move the wheel to the side, tap Wheels, or pull the wheel down
        var shown = ''; function show(how) { if (how === shown) return; shown = how; hand.innerHTML = how ? '<g class="pl-hand pl-hand-' + how + '">' + at(how === 'tap' ? 872 : 399, how === 'tap' ? 800 : 726, 0, HAND, .8) + '</g>' : ''; }
        function side() { return off > 0 ? 'right' : 'left'; }
        function owl(text, mood) { told = Date.now(); say(text, mood || 'smile'); }
        draw(); cabin.landing(900);
        watch = setInterval(function () {
          if (!alive || act.over) return; var w = cabin.turning(), d = cabin.down(), now = Date.now(), quiet = now - told; if (Math.abs(w) > 3 || Math.abs(d) > .3) busy = now;
          if (step === 'line') {
            off = Math.max(-330, Math.min(330, off - w * .62)); var worse = Math.abs(off) > 50 && w * off < 0 && Math.abs(w) > 3; one('svg').classList.toggle('is-wrong', worse); show(now - busy > 5000 ? off > 0 ? 'right' : 'left' : '');
            ticks = Math.abs(off) < 50 ? ticks + 1 : 0;
            if (ticks > 5) { step = 'gear'; busy = now; allow(['yoke', 'gear']); owl('Great, we’re over the runway! Step 2: Open the wheels. Tap “Wheels”.', 'happy'); }
            else if (worse && quiet > 1800) { owl('Now we fly away from the runway! Move the wheel to the ' + side() + '.', 'worried'); shakeWords(); }
            else if (quiet > 9000) owl('The runway is on the ' + side() + '. Hold the blue wheel and move it that way.', 'thinking');
          } else {
            off = off * .94 - w * .3;
            if (step === 'gear') {
              p = Math.min(.24, p + .002); show(now - busy > 5000 ? 'tap' : '');
              if (cabin.has('gear')) { step = 'wait'; show(''); allow([]); owl('The wheels are open! Do you see the three green lights?', 'happy'); later(function () { step = 'down'; allow(['yoke']); show('down'); owl('Step 3: Land the plane. Hold the blue wheel and pull it down, like the hand.'); }, 2600); }
              else if (d > .5 && quiet > 1800) { owl('Wait! Without wheels, the plane would slide on its belly. Tap “Wheels” first.', 'surprised'); }
              else if (quiet > 9000) owl('The plane can’t roll without its wheels. Tap “Wheels”.', 'thinking');
            } else if (step === 'down') {
              if (d > .3) { p = Math.min(1, p + (p > .75 ? .0055 : .0085) * d); show(''); if (!held) { held = true; owl('Good, we’re going down. Keep holding it!', 'happy'); } else if (p > .75 && !close) { close = true; owl('Almost there! Keep holding it, nice and slow…', 'surprised'); } }
              else if (d < -.3) { p = Math.max(.24, p - .004); if (quiet > 1800) owl('Now we’re going up again! Pull the wheel down.', 'worried'); }
              else { if (now - busy > 1600) show('down'); if (held && quiet > 2600 && now - busy > 1200 && now - busy < 5000 || quiet > 9000) owl(held ? 'We’re not on the ground yet. Pull the wheel down again, and hold it.' : 'Hold the blue wheel and pull it down, like the hand.', 'thinking'); }
              cabin.landing(Math.min(900, Math.round(900 * (1 - p) / .76)));
            }
          }
          draw();
          if (p >= 1) { act.over = true; show(''); cabin.stopped(); one('svg').classList.add('is-bump'); allow([]); done('all'); say('Bump! The wheels are on the runway. That was a smooth landing!', 'happy', PILOT); }
        }, 60);
        act.help = function () { busy = 0; owl(step === 'line' ? 'First we need to be over the runway. Hold the blue wheel and move it to the ' + side() + '.' : step === 'gear' ? 'Now open the wheels. Tap “Wheels”.' : 'Hold the blue wheel and pull it down until we’re on the ground.', 'thinking'); };
        act.end = function () { clearInterval(watch); cabin.stop(); cabin = null; host.innerHTML = airport(false, 'Green Bay'); one('svg').classList.add('is-story', 'fade-in'); allow([]); };
        owl('Step 1: Get over the runway. It’s on the right, so hold the blue wheel and move it right.');
      },
      steer: function () {
        cabin.inside(); act.quiet = true; var turns = [1, -1, 1], n = 0, rest = false, told = 0, tilt = one('.ck-tilt');
        allow(['yoke']); act.order = true; act.bar = function () { return [['First cloud', n > 0], ['Second cloud', n > 1], ['Last cloud', n > 2]]; };
        function cloud() {
          var s = turns[n], g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'pl-cloud');
          g.innerHTML = at(600 + s * 200, 250, 0, flat('M-92 28A28 28 0 0 1 -84 -22A34 34 0 0 1 -38 -42A46 46 0 0 1 42 -48A36 36 0 0 1 86 -14A24 24 0 0 1 84 30Q64 42 40 32Q8 44 -28 33Q-62 42 -92 28Z', '#66779F') + line('M-52 14q18 12 40 4M4 18q24 10 50 -2', 6, '#52628A'), 2.1);
          tilt.appendChild(g); act.cloud = g; say('Big cloud on the ' + (s > 0 ? 'right' : 'left') + '! Turn ' + (s > 0 ? 'left' : 'right') + '!', 'surprised', PILOT);
        }
        watch = setInterval(function () {
          if (!alive || n >= turns.length) return; var w = cabin.turning(), wrong = !rest && Math.abs(w) >= 5 && w * turns[n] > 0; one('svg').classList.toggle('is-wrong', wrong); if (act.cloud && !rest) act.cloud.classList.toggle('is-close', wrong);
          if (rest || Math.abs(w) < 5) return;
          if (!wrong) { rest = true; var g = act.cloud; g.style.transform = 'translateX(' + turns[n] * 760 + 'px)'; n++; later(function () { g.remove(); }, 1100); say(n === turns.length ? 'That was the last big cloud!' : 'Good! We’re past it.', 'happy', PILOT); if (n === turns.length) { one('svg').classList.add('is-calmer'); done('all'); allow([]); } else later(function () { rest = false; cloud(); }, 1900); }
          else if (Date.now() - told > 1500) { told = Date.now(); say('That’s where the cloud is! Turn the other way.', 'worried', PILOT); shakeWords(); } // as long as the child holds it the wrong way, the plane, the wheel and the words shake
        }, 120);
        act.help = function () { say('Hold the blue wheel and move it to the ' + (turns[n] > 0 ? 'left' : 'right') + '.', 'thinking'); };
        act.end = function () { clearInterval(watch); one('svg').classList.remove('is-wrong'); host.querySelectorAll('.pl-cloud').forEach(function (g) { g.remove(); }); cabin.lean(0); cabin.stop(); sky = 'day'; build(); cabin.set('belts', true); cabin.set('slow', true); };
        cloud();
      },
      look: function () {
        allow(['torch', 'find']); act.quiet = false; act.bar = function () { var n = host.querySelectorAll('.hg-hit.is-found').length; return [['First thing', n > 0], ['Second thing', n > 1], ['Third thing', n > 2]]; };
        watch = setInterval(function () { if (host.querySelectorAll('.hg-hit.is-found').length === 3 && !act.over) { act.over = true; done('all'); } }, 250);
        act.help = function () { say(one('.has-torch') ? 'Something is still not okay. Move your light over the whole plane.' : 'Take the flashlight first. Then move it over the plane.', 'thinking'); };
        act.end = function () { clearInterval(watch); var p = one('svg'); if (p.classList.contains('has-torch')) { p.classList.remove('has-torch', 'has-lens'); } p.querySelectorAll('.hg-ring').forEach(function (r) { r.style.display = 'none'; }); };
        say('Take the flashlight, and look at every part of the plane.', 'smile');
      },
      tires: function (t) {
        conf.leave = Boolean(t.leave || fresh); allow(['tires', 'set']); act.bar = function () { return ['left', 'front', 'right'].map(function (k) { return [{ left: 'Left tires', front: 'Front tires', right: 'Right tires' }[k], one('.hg-set[data-set=' + k + '].is-checked')]; }); };
        watch = setInterval(function () { if (!act.over && host.querySelectorAll('.hg-set.is-checked').length === 3 && (conf.leave || !one('.hg-set.is-low'))) { act.over = true; done('all'); } }, 250);
        act.help = function () { say(host.querySelectorAll('.hg-set.is-checked').length < 3 ? 'Check all three pairs of tires. Tap them one by one.' : 'One needle is still in the red part. Tap those tires again.', 'thinking'); };
        act.end = function () { clearInterval(watch); if (!conf.leave) one('svg').classList.remove('has-tires'); };
        say('Tap Tires. Then tap each pair of tires.', 'smile');
      },
      // the parts that move: the captain moves each one, looks closely, and decides if it works
      flaps: function (t) {
        act.quiet = true; var pic = one('svg'), NAME = { left: 'left wing', right: 'right wing', tail: 'tail' }, ids = ['left', 'right', 'tail'], bad = conf.stuck = fresh ? fresh.low : 'right', seen = {}, now = '', busy = false; pic.classList.remove('has-torch', 'has-lens');
        allow(['part', 'works', 'stuck']); pic.classList.add('has-parts');
        act.bar = function () { return [['Left wing', seen.left], ['Right wing', seen.right], ['Tail', seen.tail]]; };
        function show() { ids.forEach(function (k) { one('.hg-part[data-part=' + k + ']').setAttribute('class', 'hg-part' + (seen[k] ? k === bad ? ' is-bad' : ' is-good' : '') + (now === k ? ' is-now' : '')); }); pic.classList.toggle('has-choice', !!now && !busy); }
        function hear(k) { pic.classList.remove('cue-flaps', 'cue-tail'); void pic.getBoundingClientRect(); later(function () { pic.classList.add(k === 'tail' ? 'cue-tail' : 'cue-flaps'); }, 60); }
        function move(k) { now = k; busy = true; show(); hear(k); hangar.move(k, k === bad ? .4 : 1); say(k === 'tail' ? 'Look at the tail. It should move left and right, just as far.' : 'Look under the ' + NAME[k] + '. Its flaps should go all the way down to the yellow line.', 'thinking', FIXER); later(function () { busy = false; show(); say('What did you see? You decide.', 'smile', FIXER); }, 2300); }
        host.addEventListener('click', act.click = function (e) {
          var g = e.target.closest('[data-tap]'), k = g && g.dataset.tap; if (!g || busy) return;
          if (k === 'part') return move(g.dataset.part);
          if ((k !== 'works' && k !== 'stuck') || !now) return;
          if ((k === 'stuck') !== (now === bad)) { say(now === bad ? 'Hmm, are you sure? Watch it one more time.' : 'I think it went all the way. Watch it one more time.', 'thinking', FIXER); var again_ = now; busy = true; show(); later(function () { hear(again_); hangar.move(again_, again_ === bad ? .4 : 1); }, 900); later(function () { busy = false; show(); }, 3200); return; }
          seen[now] = true; hangar.move(''); var last = now; now = ''; show(); var left = ids.filter(function (n) { return !seen[n]; }); if (!left.length) { act.over = true; done('all'); }
          say((last === bad ? 'You’re right. It stops too early.' : 'Yes, it moves all the way.') + (left.length ? ' Now check another part.' : ' You checked all three parts.'), last === bad ? 'worried' : 'smile', FIXER);
        });
        act.help = function () { say(now ? 'Did it move all the way? Tap one of the two buttons.' : 'Tap a yellow box. Then watch how that part moves.', 'thinking'); };
        act.end = function () { host.removeEventListener('click', act.click); pic.classList.remove('has-parts', 'has-choice'); };
        show(); say('Tap a part with a yellow box, and watch how it moves.', 'smile');
      },
      // after the repair: the captain moves both wings with the lever, and signs only after looking
      lever: function () {
        act.quiet = true; var pic = one('svg'), low = false, back = false, signed = false, held = false, v = 0; conf.stuck = ''; pic.classList.remove('has-torch', 'has-lens'); pic.classList.add('has-lever'); allow(['lever', 'sign']);
        act.order = true; act.bar = function () { return [['Flaps down', low], ['Flaps up', back], ['Sign', signed]]; };
        function set(n) {
          if (signed) return; v = Math.max(0, Math.min(1, n)); hangar.flaps(v); one('.hg-knob').setAttribute('transform', 'translate(0 ' + (v * 116).toFixed(1) + ')');
          if (!low && v > .96) { low = true; pic.classList.remove('cue-flaps', 'cue-up'); pic.classList.add('cue-flaps'); say('Both sides go all the way down now! Pull the lever up again.', 'happy', FIXER); }
          else if (low && !back && v < .04) { back = true; pic.classList.remove('cue-flaps'); pic.classList.add('cue-up'); pic.classList.add('has-sign'); if (pic.classList.contains('has-list')) { LIST.seen.covers = LIST.seen.flaps = 'is-true'; } say(pic.classList.contains('has-list') ? 'Up again, both together. Now every line is true. Tap the clipboard, and sign it!' : 'Up again, both together. Now you’ve seen it. You can sign!', 'smile', FIXER); }
        }
        function y(e) { var s = one('svg'), p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()).y; }
        act.down = function (e) { if (!e.target.closest('[data-tap=lever]')) return; e.preventDefault(); held = true; set((y(e) - 700) / 116); }; act.move = function (e) { if (held) set((y(e) - 700) / 116); }; act.up = function () { held = false; };
        act.key = function (e) { if (!e.target.closest || !e.target.closest('[data-tap=lever]')) return; var d = { ArrowDown: .25, ArrowUp: -.25 }[e.key]; if (d) { e.preventDefault(); set(v + d); } };
        act.click = function (e) { if (!e.target.closest('[data-tap=sign]') || !back || signed) return; signed = act.over = true; pic.classList.add('is-signed'); later(function () { paper(false); }, 1300); done('all'); say('Now your name is there, and it’s true.', 'happy', FIXER); };
        host.addEventListener('pointerdown', act.down); root.addEventListener('pointermove', act.move); root.addEventListener('pointerup', act.up); root.addEventListener('pointercancel', act.up); host.addEventListener('keydown', act.key); host.addEventListener('click', act.click);
        act.help = function () { say(!low ? 'Pull the yellow lever all the way down, and watch the wings.' : !back ? 'Now pull the lever up again.' : pic.classList.contains('has-list') && !LIST.open ? 'Tap the clipboard. Then tap Sign.' : 'Tap Sign on the list.', 'thinking'); };
        act.end = function () { host.removeEventListener('pointerdown', act.down); root.removeEventListener('pointermove', act.move); root.removeEventListener('pointerup', act.up); root.removeEventListener('pointercancel', act.up); host.removeEventListener('keydown', act.key); host.removeEventListener('click', act.click); hangar.flaps(0); pic.classList.remove('has-lever', 'has-sign', 'is-signed'); };
        set(0); say('I fixed it! Pull the yellow lever down, and watch both wings.', 'smile', FIXER);
      },
      // one light on the wing stays dark: find the bulb with the same color
      bulbs: function () {
        act.quiet = true; var pic = one('svg'), on = false, put = false; pic.classList.remove('has-torch', 'has-lens', 'has-lights'); pic.classList.add('is-broken'); allow(['lights']);
        act.order = true; act.bar = function () { return [['Lights on', on], ['New bulb', put], ['Try again', act.over]]; };
        host.addEventListener('click', act.click = function (e) {
          var g = e.target.closest('[data-tap]'), k = g && g.dataset.tap;
          if (k === 'lights') {
            if (!pic.classList.contains('has-lights')) { pic.classList.add('has-lights'); }
            if (put) { act.over = true; done('all'); allow([]); return say('Red here and green there. Now other planes can see us!', 'happy', FIXER); }
            if (!on) { on = true; pic.classList.add('has-bulbs'); allow(['bulb']); say('Oh! The red light is on, but the green light stays dark. Which bulb do I need?', 'surprised', FIXER); }
          }
          if (k === 'bulb' && !put) {
            if (g.dataset.bulb !== 'green') { var n = g.querySelector('.hg-glass'); n.classList.remove('is-no'); void n.getBoundingClientRect(); n.classList.add('is-no'); return say(g.dataset.bulb === 'red' ? 'We already have a red light on the other wing. This side is a different color.' : 'Yellow is pretty, but this side of the plane has another color.', 'thinking', FIXER); }
            put = true; pic.classList.add('is-put'); pic.classList.remove('has-lights'); allow([]); say('Yes, green! I’ll put it in.', 'happy', FIXER);
            later(function () { pic.classList.remove('has-bulbs', 'is-put', 'is-broken'); allow(['lights']); say('Done! Tap Lights again. Does it work now?', 'smile', FIXER); }, 1500);
          }
        });
        act.help = function () { say(!on ? 'Tap Lights to turn the lights on.' : !put ? 'Look at the end of the dark wing. Which color is the little light?' : 'Tap Lights one more time.', 'thinking'); };
        act.end = function () { host.removeEventListener('click', act.click); pic.classList.remove('has-bulbs', 'is-put', 'is-broken'); };
        say('Are all the lights on the wings okay? Tap Lights.', 'smile', FIXER);
      },
      // the list that the captain signed: read a line, look at the plane, and decide if the line is true
      list: function () {
        act.quiet = act.reads = true; var pic = one('svg'), seen = LIST.seen, now = '', busy = false, LINES = ['lights', 'covers', 'flaps', 'door', 'tail'], BAD = ['covers', 'flaps']; conf.stuck = 'right'; pic.classList.remove('has-torch', 'has-lens', 'is-signed', 'cover-off');
        // first how it should be, then what to look at
        var LOOK = { lights: 'A plane has a red light on one wing and a green light on the other. So other pilots see which way it flies. Do both of them blink?', covers: 'These small tubes measure how fast we fly. Red covers keep them clean when the plane is parked. Before a flight, both covers have to be off. Are they?', flaps: 'Flaps are parts of the wings that slide down. They help us fly slowly, so we can land. Both have to reach the red line. Do they?', door: 'Behind this small door are parts that Rosa checks. When it’s closed, it’s flat, and you can’t see inside. Is it closed?', tail: 'The tail helps the plane turn. It has to move to both sides, all the way to the red lines. Does it?' };
        var AGAIN = { lights: 'Look at the two circles. One light should be red, and the other one green. Do you see both?', covers: 'Look at the circle on the left. What is hanging there?', flaps: 'Watch the circle on the right. Does the flap really reach the red line?', door: 'Look at the circle. The door is flat, and you can’t see inside. That’s how it should be.', tail: 'Watch the tail again. Does it reach the red line on both sides?' };
        var SAW = { lights: 'Yes, one is green and one is red. This line is true.', covers: 'Right, one red cover is still on! This line isn’t true.', flaps: 'Right, one flap stops too early. This line isn’t true.', door: 'Yes, the small door is closed. This line is true.', tail: 'Yes, it moves all the way to both sides. This line is true.' };
        // a short sign for the sounds: what moves or happens right now
        function cue(k) { pic.setAttribute('class', pic.getAttribute('class').replace(/ ?cue-\w+/g, '')); void pic.getBoundingClientRect(); if (k) pic.classList.add('cue-' + k); }
        function play(k) { cue(k); if (k === 'flaps') { hangar.wings(0, 0); later(function () { if (now === k) hangar.wings(1, .4); }, 60); } if (k === 'tail') hangar.move('tail', 1); wiggle('.hg-on', k === 'lights' ? 'cl-blink .5s steps(1) 3' : '', k === 'lights' ? '.9' : ''); wiggle('.hg-ribbon', k === 'covers' ? 'cl-swing .5s ease-in-out 3' : ''); }
        // set on the parts themselves, so the round pictures move too
        function wiggle(q, how, see) { host.querySelectorAll('#hg-plane ' + q).forEach(function (g) { g.style.animation = 'none'; void g.getBoundingClientRect(); g.style.animation = calm ? '' : how; g.style.opacity = see || ''; g.style.transformOrigin = '432px 398px'; }); }
        host.querySelectorAll('.hg-find').forEach(function (g) { g.style.display = g.dataset.find === 'cover' ? '' : 'none'; }); one('#hg-plane .hg-shut').style.display = 'inline'; // the round pictures show only what is really there
        allow(['line', 'yes', 'no']); act.bar = function () { return [['Lights', seen.lights], ['Covers', seen.covers], ['Flaps', seen.flaps], ['Doors', seen.door], ['Tail', seen.tail]]; };
        function show() {
          pic.classList.toggle('is-asking', !!now); pic.classList.toggle('has-answer', !!now && !busy); if (now) one('.hg-asked').textContent = one('.hg-line[data-line=' + now + '] text').textContent;
          pic.setAttribute('data-look', now || ''); pic.classList.toggle('has-lights', now === 'lights'); pic.classList.toggle('wants-list', !now && Object.keys(seen).length < LINES.length);
          host.querySelectorAll('.cl-mark').forEach(function (m) { m.setAttribute('class', 'cl-mark ' + (seen[m.dataset.mark] || '')); });
        }
        function look(k) { now = k; busy = true; hangar.move(''); show(); play(k); say(LOOK[k], 'smile'); later(function () { busy = false; show(); }, k === 'flaps' || k === 'tail' ? 2300 : 1200); }
        host.addEventListener('click', act.click = function (e) {
          var g = e.target.closest('[data-tap]'), k = g && g.dataset.tap; if (!g || busy) return;
          if (k === 'line') { if (seen[g.dataset.line]) return say('You checked this line already. ' + SAW[g.dataset.line], 'smile'); paper(false); return look(g.dataset.line); }
          if ((k !== 'yes' && k !== 'no') || !now) return; var bad = BAD.indexOf(now) >= 0;
          if ((k === 'no') !== bad) { var n = now; cue('no'); say(AGAIN[n], 'thinking'); later(function () { if (act && now === n) play(n); }, 900); return; }
          seen[now] = bad ? 'is-false' : 'is-true'; var last = now, left = LINES.length - Object.keys(seen).length; now = ''; show(); cue('yes'); wiggle('.hg-on', ''); if (last === 'flaps') later(function () { cue('up'); }, 480); hangar.move(''); if (!left) { act.over = true; done('all'); }
          say(SAW[last] + (left ? ' Tap the clipboard for the next line.' : ' You read the whole list. Two lines aren’t true.'), bad ? 'worried' : 'smile');
        });
        act.help = function () { if (now && !busy) play(now); say(now ? LOOK[now] : LIST.open ? 'Tap a line. Then you see the plane again.' : 'Tap the clipboard, and pick a line.', 'thinking'); };
        act.end = function () { host.removeEventListener('click', act.click); hangar.move(''); pic.setAttribute('data-look', ''); cue(''); pic.classList.remove('wants-list', 'is-asking', 'has-answer', 'has-lights'); pic.classList.add('cover-off'); };
        show(); say('Your name is on this list. Tap the clipboard, and pick a line to check.', 'smile');
      },
      check: function () { // the short list before a flight: fans, lights, tires
        act.quiet = false; var at_ = 0, SAY = ['First, check the fans. Tap Fans.', 'Now the lights. Tap Lights.', 'Now the tires. Tap Tires.'], USE = [['fan'], ['lights'], ['tires', 'set']];
        act.order = true; act.bar = function () { return ['Fans', 'Lights', 'Tires'].map(function (t, i) { return [t, i < at_]; }); };
        function next() { bar(); allow(USE[at_] || []); }
        host.addEventListener('click', act.click = function (e) {
          var k = (e.target.closest('[data-tap]') || { dataset: {} }).dataset.tap; if (act.over || !USE[at_] || USE[at_].indexOf(k) < 0) return;
          if (at_ < 2) { var was = act.heard; at_++; next(); say(was + ' ' + SAY[at_], conf.bad === k ? 'worried' : 'smile', FIXER); } else if (host.querySelectorAll('.hg-set.is-checked').length === 3) { at_ = 3; act.over = true; next(); done('all'); }
        });
        act.help = function () { say(SAY[Math.min(at_, 2)], 'thinking'); };
        act.end = function () { host.removeEventListener('click', act.click); one('svg').classList.remove('has-tires', 'has-lights'); };
        next(); say(SAY[0], 'smile');
      },
      fill: function () {
        act.quiet = true; allow(['set']); var pic = one('svg'), right = one('.hg-set[data-set=right]'), n = 0, needle = right.querySelector('.hg-needle'); pic.classList.remove('has-torch', 'has-lens'); pic.classList.add('has-tires');
        host.querySelectorAll('.hg-set').forEach(function (g) { g.classList.add('is-checked', g === right ? 'is-low' : 'is-good'); });
        host.addEventListener('click', act.click = function (e) {
          var g = e.target.closest('[data-set]'); if (!g) return; e.stopPropagation();
          if (g !== right) return say('These tires have enough air.', 'smile', FIXER);
          if (n >= 4) return say('Stop, that’s enough! The needle is green.', 'smile', FIXER);
          n++; needle.style.transform = 'rotate(' + [-78, -48, -22, 12, 45][n] + 'deg)';
          if (n === 4) { right.classList.remove('is-low'); right.classList.add('is-good'); needle.style.transform = ''; done('all'); }
          say(['', 'Psssh! It’s still red. Pump again.', 'Psssh! It’s going up. Pump again.', 'Psssh! Almost green. One more time.', 'Psssh! Now the needle is green.'][n], n === 4 ? 'happy' : 'smile', FIXER);
        }, true);
        act.help = function () { say('The needle isn’t green yet. Tap the tires on the right again.', 'thinking'); };
        act.end = function () { host.removeEventListener('click', act.click, true); pic.classList.remove('has-tires'); };
        say('Tap the tires with the red needle to pump air into them.', 'smile', FIXER);
      }
    };
    ['clues', 'weigh', 'ask', 'board'].forEach(function (name) {
      ACTS[name] = function () { allow({ clues: ['window', 'board'], weigh: ['weigh', 'load', 'later', 'back'], ask: ['who'], board: ['door'] }[name]); act.help = gate.help; act.end = gate.end; if (gate.bar(name)) act.bar = function () { return gate.bar(name); }; gate.start(name); };
    });
    // What is done and what is still missing. order: the steps have one fixed order, so the story shows them as Things to do
    var barClock = 0, barWas = '';
    function bar() {
      if (!act || !act.bar || !o.onSteps) return; var list = act.bar().map(function (b) { return { text: b[0], done: !!b[1], part: b[1] ? 1 : b[2] || 0 }; }), now = JSON.stringify(list); if (now === barWas) return; barWas = now; list.order = Boolean(act.order); o.onSteps(list);
    }
    function leave() { if (!act) return; clearInterval(barClock); barWas = ''; var a = act; if (a.end) a.end(); act = null; host.classList.remove('is-flying'); allow([]); if (o.onChat) o.onChat(null); if (o.onSteps) o.onSteps(null); }

    // The owl explains the problem: one part of the picture is lit and the rest is dark
    function explain(beat, onTap) {
      if (shutFun) shutFun(); leave(); if (!tour) { tour = true; build(); } allow([], true);
      Object.keys(beat.people || {}).forEach(function (w) { var p = beat.people[w]; if (p.mood) face(w, p.mood, p.arms); });
      var picture = one('svg'); picture.querySelectorAll('.scene-light').forEach(function (g) { g.remove(); });
      var key = beat.light[0], WHERE = { 'person-switches': '[data-thing=overhead]', 'person-radio': '.ck-phone',  'person-torch': '[data-thing=torch]', 'person-tires': '#hg-plane', 'person-board': 'g[data-thing=board]', 'person-scale': 'g[data-thing=scale]', 'person-desk': '[data-thing=desk]' };
      var e = key === 'person-window' ? one('.ck-tilt').parentNode : one(WHERE[key] || (key === 'person-' + PILOT ? '[data-thing=person-copilot]' : key === 'person-' + FIXER ? '[data-thing=person-mechanic]' : '') || WHERE['person-' + key] || '[data-thing="' + key + '"]'); if (!e) return;
      var b = key === 'person-window' ? { x: 400, y: 150, width: 400, height: 260 } : key === 'person-tires' ? { x: 500, y: 520, width: 200, height: 190 } : e.getBBox();
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), art = e.outerHTML; g.setAttribute('class', 'scene-light');
      if (key === 'person-tires') art = '<clipPath id="pl-cut"><rect x="394" y="566" width="108" height="112" rx="24"/><rect x="548" y="610" width="104" height="104" rx="24"/><rect x="698" y="566" width="108" height="112" rx="24"/></clipPath><g clip-path="url(#pl-cut)">' + art.replace(/id="hg-plane"/, '') + '</g>';
      if (key === 'person-window' && root.innerWidth <= 600) art += '<g style="filter:brightness(.68)">' + one('[data-thing=overhead]').outerHTML + '</g>'; // the big switches of the phone stay in front
      var tagline = key === 'person-' + PILOT || key === 'person-' + FIXER ? o.names[key.slice(7)] : ''; if (tagline) picture.querySelectorAll('text').forEach(function (n) { if (n.textContent === tagline) art += n.outerHTML; });
      g.innerHTML = '<rect x="-5" y="-5" width="1210" height="910" fill="' + INK + '" opacity="' + (beat.tap && /^person-(?!switches|radio|torch|tires|board|scale|desk|window|teacher)/.test(key) ? 0 : .42) + '"/><g class="scene-lit">' + art + '</g>' + (beat.tap ? at(Math.min(1080, b.x + b.width * .66), Math.min(690, b.y + b.height * .5), 0, '<g class="scene-hand">' + HAND + '</g>', 1.15) : '');
      g.querySelectorAll('[tabindex]').forEach(function (t) { t.removeAttribute('tabindex'); }); g.querySelectorAll('.ck-tag').forEach(function (t) { t.style.display = 'none'; });
      picture.appendChild(g);
      if (beat.tap) { g.classList.add('is-tap'); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', beat.tap); g.addEventListener('click', onTap); g.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); onTap(); } }); }
    }
    // With the keyboard, the focus goes to the next thing to do and not back to the top of the page
    function keys(e) {
      if (e.key !== 'Enter' && e.key !== ' ') return; later(next, 90);
      if (id === 'door') setTimeout(function () { var now = document.activeElement, room = document.querySelector('[data-room]'); if (room && (!now || now === document.body)) room.focus({ preventScroll: true }); }, 1500);
    }
    function next() {
        var now = document.activeElement; if (now && now !== document.body && now.isConnected && now.getClientRects().length) return;
        if (act && hook.last && one('.ck.is-calling:not(.at-list)')) { var said = document.querySelector('.story-side [data-chat]'); if (said) said.focus({ preventScroll: true }); return; } // on the radio, the next thing is what the child can say
        var to = one('.scene-light.is-tap') || (act && !act.over && Array.from(host.querySelectorAll('.ck-tag, [data-tap][tabindex="0"]')).filter(function (t) { return t.getClientRects().length && t.getAttribute('tabindex') === '0' && (one('.ck.is-calling') ? /^call-/.test(t.dataset.tap) : !/^(call-|hangup|back)/.test(t.dataset.tap)); })[0]) || document.querySelector('.story-side button:not([data-read]):not([data-end]):not(:disabled)');
        if (to) to.focus({ preventScroll: true });
    }
    document.addEventListener('keydown', keys, true); if (Date.now() - lastKey < 1600) later(next, 200);
    build();
    if (id === 'door') { allow(['door']); host.addEventListener('click', function (e) { if (e.target.closest('[data-tap=door]') && o.onTap) { one('.ap-door').classList.add('is-open'); one('.ck-tag').style.display = 'none'; one('svg').style.transformOrigin = '26% 78%'; o.onTap('door', true); } }); one('.ap-door').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.dispatchEvent(new MouseEvent('click', { bubbles: true })); } }); }
    return {
      explain: explain,
      act: function (name, task) { if (shutFun) shutFun(); paper(false); leave(); host.querySelectorAll('.scene-light').forEach(function (g) { g.remove(); }); tour = false; var t = Object.assign({}, task), kind = t.type || name; act = {}; host.classList.toggle('is-flying', /^(level|land|steer)$/.test(kind)); ACTS[kind](t); bar(); barClock = setInterval(bar, 150); },
      close: leave, back: function () {},
      free: function () { allow([]); host.querySelectorAll('.hg-paper, .ck-tag[data-tap=paper]').forEach(function (e) { e.remove(); }); host.querySelectorAll('[data-tap=paper]').forEach(function (e) { e.removeAttribute('data-tap'); e.removeAttribute('tabindex'); e.style.cursor = 'default'; }); }, // the child looks around: everything to play with is open, and the list of the story isn't
      // the phone opens over the picture: who it is, and if it still rings
      phone: function (who, state, mood) {
        var pic = one('svg'), g = one('.ph'); if (!who) { if (g) g.remove(); return; } if (shutFun) shutFun();
        if (!g) { g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'ph'); pic.appendChild(g); }
        g.classList.toggle('is-ringing', state === 'ring');
        g.innerHTML = '<rect width="1200" height="900" fill="' + INK + '" opacity=".45"/><g class="ph-body">' + box(382, 44, 436, 812, 64, '#5F7FC4') + box(408, 92, 384, 716, 34, '#F3F7FD', 4) + box(540, 62, 120, 14, 7, '#46629F', 0) + words(600, 164, 34, state === 'ring' ? 'Calling…' : 'On the phone') +
          '<circle class="ph-wave" cx="600" cy="388" r="150" fill="none" stroke="#8FB1EE" stroke-width="10"/><circle class="ph-wave ph-wave2" cx="600" cy="388" r="150" fill="none" stroke="#8FB1EE" stroke-width="10"/>' + dot(600, 388, 150, '#CFE4F6') + '<clipPath id="ph-face"><circle cx="600" cy="388" r="147"/></clipPath><g clip-path="url(#ph-face)">' + at(600, 408, 0, root.KidventureKids.draw(who.who, { mood: mood || 'smile', arms: 'down', mark: false }), 1.22) + '</g>' +
          words(600, 610, 48, who.name) + words(600, 656, 30, who.at) + dot(600, 736, 42, state === 'ring' ? '#8ED3AC' : '#F07C72') + '<g transform="translate(600 736) rotate(' + (state === 'ring' ? 0 : 135) + ') scale(1.15)">' + shape('M-20 -14C-22 6 -6 22 14 20L20 12L10 4L4 8C-2 6 -6 2 -8 -4L-4 -10L-12 -20Z', WHITE, 3) + '</g></g>';
      },
      change: function (more) { if (shutFun) shutFun(); paper(false); var all = (more || {}).people || {}, sad = Object.keys(all).some(function (w) { return /^(worried|sad|surprised|cross)$/.test((all[w] || {}).mood) && w !== 'teacher'; });
        [PILOT, FIXER].forEach(function (w) { if (sad && !all[w] && /^(happy|proud|excited)$/.test(moods[w])) face(w, 'thinking'); }); Object.keys((more || {}).people || {}).forEach(function (w) { var p = more.people[w]; if (p && p.mood) face(w, p.mood, p.arms); }); },
      show: function (what) { if (shutFun) shutFun();
        if (id === 'cockpit') { if (what === 'rain') one('svg').classList.remove('is-dry'); else if (what === 'belts-off') cabin.blink(false); else if (what === 'lean') cabin.lean(-8); else if (what === 'level') cabin.lean(0); else { cabin.way(what); later(function () { if (!act && cabin) cabin.inside(); }, what === 'is-high' ? 5200 : 7400); } }
        if (id === 'hangar') what.split(' ').forEach(function (f) { host.querySelectorAll('[data-find=' + f.replace('+', '') + ']').forEach(function (g) { g.style.display = f[0] === '+' ? 'inline' : 'none'; }); });
        if (id === 'gate') gate.show(what);
      },
      help: function () { if (act && act.help) act.help(); },
      stop: function () { alive = false; document.removeEventListener('keydown', keys, true); clearInterval(watch); clearInterval(barClock); timers.forEach(clearTimeout); if (cabin) cabin.stop(); if (gate) gate.stop(); ['click', 'pointerdown', 'keydown'].forEach(function (n) { host.removeEventListener(n, guard, true); }); ['click', 'keydown'].forEach(function (n) { host.removeEventListener(n, toy); }); }
    };
  }
  root.PilotScenes = {
    places: ['cockpit', 'hangar', 'gate'].map(function (id) { return { id: id, bubble: BUBBLES[id]['6-8'], title: { cockpit: 'The cockpit', hangar: 'The hangar', gate: 'The gate' }[id], where: { cockpit: 'The cockpit', hangar: 'The hangar', gate: 'The gate' }[id], skills: [] }; }),
    bubble: function (id, age) { return BUBBLES[id][age]; },
    dressed: function (art) { return art; },
    teacherFace: function (mood) { return A.owlArt(mood).replace('aria-hidden="true"', 'role="img" aria-label="Captain Eva"'); },
    svg: svg, play: play
  };
})(typeof window !== 'undefined' ? window : this);
