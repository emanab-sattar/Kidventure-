// Career Quest: the pictures for the DOCTOR job. A first draft.
// The engine is the same as in career-scenes-teacher.js: same walls, floor, furniture, labels and close-ups.
(function (root) {

  var INK = '#514168', WHITE = '#FFFFFF', PAPER = '#FFFDF8', CREAM = '#FFF3DC';
  var YELLOW = '#FFE07A', CORAL = '#F59A90', RED = '#EE7F7F', PINK = '#F8B4D0', ORANGE = '#F9B27C';
  var SKY = '#BFE3FB', BLUE = '#8FB1EE', MINT = '#A5E3C1', GREEN = '#86CFA0', TEAL = '#7FCFC8', PLUM = '#B9A8E6';
  var WOOD = '#EBC79C', WOOD_DARK = '#D6A97A', PEACH = '#FBD0AC', BROWN = '#B98A66';

  // ---- small drawing helpers (same soft purple outline as the owls and kids)
  function shape(d, fill, width) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (width || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function line(d, width, color) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (width || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function flat(d, fill, see) { return '<path d="' + d + '" fill="' + fill + '"' + (see ? ' opacity="' + see + '"' : '') + '/>'; }
  function dot(x, y, r, fill, width) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (width === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (width || 4.5) + '"') + '/>'; }
  function box(x, y, w, h, r, fill, width) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"' + (width === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (width || 4.5) + '"') + '/>'; }
  function at(x, y, turn, art, size) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (turn || 0) + ') scale(' + (size || 1) + ')">' + art + '</g>'; }
  function shadow(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + Math.max(7, w * 0.08) + '" fill="' + INK + '" opacity=".12"/>'; }
  function words(x, y, size, text) { return '<text x="' + x + '" y="' + y + '" font-family="Fredoka, sans-serif" font-weight="600" font-size="' + size + '" text-anchor="middle" fill="' + INK + '">' + text + '</text>'; }
  function many(list, draw) { return list.map(draw).join(''); }
  var STAR = 'M0 -15L4.6 -5L15 -4L7 3.4L9.4 14L0 8.4L-9.4 14L-7 3.4L-15 -4L-4.6 -5Z';
  var count = 0;
  function apple(x, y, size) {
    return at(x, y, 0, shape('M0 -13C-12 -22 -24 -12 -21 3C-19 17 -8 22 0 18C8 22 19 17 21 3C24 -12 12 -22 0 -13Z', RED) + line('M0 -13Q0 -22 4 -27', 4) + shape('M5 -21C10 -31 21 -30 23 -27C19 -18 10 -17 5 -21Z', GREEN, 3.4) + line('M-13 -3Q-13 -9 -8 -11', 4, WHITE), size);
  }


  function backdrop(wall, stripe) { var out = '<rect width="1200" height="900" fill="' + wall + '"/>'; for (var i = 0; i < 10; i++) out += '<rect x="' + (i * 120 + 60) + '" width="60" height="900" fill="' + stripe + '"/>'; return out; }
  function flower(x, y, color, size) { return at(x, y, 0, many([0, 60, 120, 180, 240, 300], function (a) { return at(0, 0, a, '<ellipse cx="0" cy="-19" rx="9" ry="12" fill="' + color + '" stroke="' + INK + '" stroke-width="3.6"/>'); }) + dot(0, 0, 11, YELLOW, 4), size); }
  function cloud(x, y, size) { return at(x, y, 0, shape('M-46 22A20 20 0 0 1 -34 -14A30 30 0 0 1 20 -20A24 24 0 0 1 46 22Z', WHITE), size); }
  function rocket(x, y, turn, size) { return at(x, y, turn, shape('M-10 34Q0 62 10 34Z', YELLOW) + shape('M-16 12L-32 38L-12 34ZM16 12L32 38L12 34Z', CORAL) + shape('M0 -52C20 -32 22 8 13 36H-13C-22 8 -20 -32 0 -52Z', WHITE) + shape('M0 -52C10 -42 15 -32 17 -20H-17C-15 -32 -10 -42 0 -52Z', CORAL) + dot(0, 2, 9, SKY, 4), size); }
  function heart(x, y, size) { return at(x, y, 0, shape('M0 18C-26 2 -24 -18 -10 -18C-4 -18 0 -14 0 -9C0 -14 4 -18 10 -18C24 -18 26 2 0 18Z', RED, 4), size); }
  function xray(kind){ // a pale shape is the outside, white is what is inside. Every white part has the same outline.
   var B='#F4F8FF',SOFT='#8DA1DC';
   function bones(list){return many(list,function(b){return line(b[0],b[1]+6.4)})+many(list,function(b){return line(b[0],b[1],B)})} // [path, thickness]
   if(kind==='hand'){
    var soft='',list=[];
    // where it starts, which way it points, how long each bone is
    many([[-31,52,-20,[42,24,17,11]],[-10,48,-7,[50,31,22,13]],[11,48,5,[53,34,24,14]],[32,52,17,[49,30,21,13]],[42,76,54,[34,25,17]]],function(f){
     var r=f[2]*Math.PI/180,dx=Math.sin(r),dy=-Math.cos(r),x=f[0],y=f[1],sx=x,sy=y;
     f[3].forEach(function(n){list.push(['M'+x.toFixed(1)+' '+y.toFixed(1)+'L'+(x+dx*(n-9)).toFixed(1)+' '+(y+dy*(n-9)).toFixed(1),9]);x+=dx*(n+7);y+=dy*(n+7)});
     soft+=line('M'+sx+' '+sy+'L'+(x-dx*12).toFixed(1)+' '+(y-dy*12).toFixed(1),31,SOFT);return ''});
    soft+=flat('M-46 60L-58 12Q-30 -6 0 -6Q30 -8 60 8L52 50L78 58L50 92Q38 104 36 146H-34Q-36 104 -44 88Z',SOFT);
    return soft+bones(list)+many([[-26,70],[-8,66],[10,66],[27,71],[-15,85],[4,84],[21,87]],function(p){return dot(p[0],p[1],8.5,B,3.2)})+bones([['M-14 106V140',12],['M14 106V140',12]]);
   }
   if(kind==='fish'){
    var soft2=shape('M-122 2Q-70 -72 20 -50Q58 -40 82 -10L128 -48Q114 2 128 50L82 14Q58 44 20 54Q-70 74 -122 2Z',SOFT,.1);
    return soft2+bones([0,1,2,3,4].map(function(n){var x=-26+n*22,h=40-n*6;return ['M'+x+' 2Q'+(x+13)+' '+(-h*.5)+' '+(x+5)+' '+(-h)+'M'+x+' 2Q'+(x+13)+' '+(h*.5+4)+' '+(x+5)+' '+(h+4),5]}))+
     many([0,1,2,3,4,5],function(n){return box(-37+n*22,-6,19,16,6,B,3.2)})+many([-30,-10,10,30],function(a){return at(98,2,a,box(0,-3.5,27,7,3.5,B,3))})+
     shape('M-112 2Q-86 -42 -46 -30Q-34 2 -46 34Q-86 46 -112 2Z',B,3.4)+dot(-74,-8,8,SOFT,3.2)+line('M-104 8Q-90 14 -80 12',3.2);
   }
   function gear(x,y,r,n,c){return at(x,y,0,many(range(n),function(k){return at(0,0,k*360/n,box(-r*.2,-r*1.3,r*.4,r*.6,2,c,3.2))})+dot(0,0,r,c,3.2)+dot(0,0,r*.34,SOFT,3.2))}
   function spring(x,y,h){var d='M'+x+' '+y,k=5;for(var q=0;q<k;q++)d+='l'+(q%2?-14:14)+' '+(h/k);return bones([[d,4.5]])}
   // the pale robot is the outside; inside there are gears, a battery, wires and springs
   return line('M0 -100V-128',5,SOFT)+dot(0,-132,9,SOFT,0)+box(-56,-104,112,78,18,SOFT,0)+box(-16,-30,32,20,0,SOFT,0)+box(-58,-16,116,100,16,SOFT,0)+line('M-66 0L-100 48M66 0L100 48',24,SOFT)+line('M-28 80V132M28 80V132',28,SOFT)+
    many([-26,26],function(x){return dot(x,-68,13,B,3.2)+dot(x,-68,5,SOFT,3)})+bones([['M-26 -52Q-26 -40 -8 -40V4M26 -52Q26 -40 8 -40V4',4]])+
    gear(-26,20,17,8,B)+gear(14,42,14,8,B)+box(24,-6,26,32,4,B,3.2)+box(31,-12,12,7,2,B,3)+line('M39 2L32 12H42L35 21',3)+
    spring(-35,86,40)+spring(21,86,40)+bones([['M-68 4L-94 42',5],['M68 4L94 42',5]])+many([[-68,4],[-94,42],[68,4],[94,42]],function(p){return dot(p[0],p[1],7,B,3.2)});
  }
  // ---------------------------------------------------------------
  // DOCTOR THINGS. Same rules as ITEMS: 0,0 is the middle of the bottom edge (on the wall: the middle of the top edge).
  // ---------------------------------------------------------------
  function range(n) { return Array.from({ length: n }, function (_, i) { return i; }); }
  function oval(x, y, a, b, fill, width) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '"' + (width === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (width || 4.5) + '"') + '/>'; }
  // Lines keep the same thickness when a drawing is made bigger or smaller
  function thin(art, by) { return art.replace(/stroke-width="([\d.]+)"/g, function (m, w) { return 'stroke-width="' + (w * by).toFixed(2) + '"'; }); }
  function gallery(id, x, y, size) { return at(x, y, 0, '<g transform="translate(-50 -50)" stroke-linejoin="round" stroke-linecap="round">' + thin(root.CareerProps[id][3], Math.min(1, 1.15 / size)) + '</g>', size); }
  function plaster(l) { return box(-l / 2, -l * 0.17, l, l * 0.34, l * 0.17, '#A9E2D2', 3.6) + box(-l * 0.2, -l * 0.17, l * 0.4, l * 0.34, 2, WHITE, 3) + flat('M0 ' + l * 0.09 + 'C' + -l * 0.16 + ' ' + -l * 0.02 + ' ' + -l * 0.1 + ' ' + -l * 0.14 + ' 0 ' + -l * 0.06 + 'C' + l * 0.1 + ' ' + -l * 0.14 + ' ' + l * 0.16 + ' ' + -l * 0.02 + ' 0 ' + l * 0.09 + 'Z', CORAL); }
  function icePack() { // a soft round ice bag: a screw cap, gathered cloth and ice cubes that show through
    return shape('M-13 -20C-26 -14 -43 -6 -43 12C-43 30 -26 36 0 36C26 36 43 30 43 12C43 -6 26 -14 13 -20Z', SKY) + many([[-19, 13, -14], [2, 20, 10], [20, 8, 24]], function (c) { return at(c[0], c[1], c[2], box(-8, -8, 16, 16, 4, WHITE, 0)); }) + line('M-7 -16Q-9 -9 -15 -5M7 -16Q9 -9 15 -5M0 -16V-7', 3) + box(-18, -34, 36, 17, 7, CORAL);
  }
  function bone(d, w) { return line(d, w + 7) + line(d, w, PAPER); }
  var ARM = 'M0 0L34 34L58 -22';
  var STEEL = '#D9E1EC', STEEL_DARK = '#B4C1D3', GLASS = '#DDF1FD', AQUA = '#8FD3D6';
  // A real stethoscope: two ear tips, two metal arms, one tube and the round part that listens. 0,0 is the hook it hangs on.
  function steth(size) {
    var w = Math.min(1, 1.1 / size);
    return at(0, 0, 0, line('M-26 -34Q-40 -8 -34 26Q-28 58 0 70Q28 58 34 26Q40 -8 26 -34', 13 * w) + line('M-26 -34Q-40 -8 -34 26M34 26Q40 -8 26 -34', 5.5 * w, STEEL) + line('M-34 26Q-28 58 0 70Q28 58 34 26', 5.5 * w, TEAL) +
      line('M0 70V112Q0 150 30 150Q58 150 58 122V112', 14 * w) + line('M0 70V112Q0 150 30 150Q58 150 58 122V112', 6.5 * w, TEAL) + oval(-23, -38, 9, 7, INK, 0) + oval(23, -38, 9, 7, INK, 0) + dot(58, 94, 22, STEEL, 4.5 * w) + dot(58, 94, 13, WHITE, 3.4 * w), size);
  }
  function wheel(x, y, r) { return dot(x, y, r || 14, STEEL_DARK) + dot(x, y, (r || 14) * 0.35, WHITE, 0); }
  function hillView(x, y, w, h) { return box(x, y, w, h, 0, SKY, 0) + flat('M' + x + ' ' + (y + h) + 'V' + (y + h * 0.74) + 'Q' + (x + w * 0.3) + ' ' + (y + h * 0.5) + ' ' + (x + w * 0.55) + ' ' + (y + h * 0.76) + 'T' + (x + w) + ' ' + (y + h * 0.66) + 'V' + (y + h) + 'Z', MINT); }

  // CLINIC WALLS. A wipe-clean lower wall, a rail that beds can bump into, a smooth floor and a coloured line that shows the way.
  function clinic(o) {
    var y = o.floorY;
    return box(-400, 0, 2000, 900, 0, o.wall, 0) + box(-400, y - 170, 2000, 170, 0, o.low, 0) + box(-410, y - 184, 2020, 22, 0, o.rail) + box(-400, y, 2000, 900 - y, 0, o.floor, 0) + box(-400, y - 14, 2000, 14, 0, o.rail, 0) + line('M-400 ' + y + 'H1600', 4.5);
  }

  function bubble(r) { return '<circle r="' + r + '" fill="#EAF6FF" fill-opacity=".5" stroke="#8FB6E8" stroke-width="' + Math.max(3, r * 0.06).toFixed(1) + '"/>' + line('M' + -r * 0.62 + ' ' + -r * 0.28 + 'A' + r * 0.68 + ' ' + r * 0.68 + ' 0 0 1 ' + -r * 0.1 + ' ' + -r * 0.67, r * 0.13, WHITE) + line('M' + r * 0.7 + ' ' + r * 0.1 + 'A' + r * 0.7 + ' ' + r * 0.7 + ' 0 0 1 ' + r * 0.26 + ' ' + r * 0.66, r * 0.1, '#F9B9D6') + line('M' + r * 0.06 + ' ' + r * 0.7 + 'A' + r * 0.7 + ' ' + r * 0.7 + ' 0 0 1 ' + -r * 0.36 + ' ' + r * 0.6, r * 0.1, '#A9E2D2'); }
  function soap() { // a bottle of bubbles with the wand standing in it. 0,0 is the middle of its foot
    return line('M0 -92V-190', 13) + line('M0 -92V-190', 5, CORAL) + '<circle cx="0" cy="-232" r="42" fill="#EAF6FF" stroke="' + INK + '" stroke-width="15"/><circle cx="0" cy="-232" r="42" fill="none" stroke="' + CORAL + '" stroke-width="7"/>' + shape('M-52 -78Q-52 -96 -34 -96H34Q52 -96 52 -78V-14Q52 0 38 0H-38Q-52 0 -52 -14Z', '#CDEBFB') + flat('M-49 -60Q-24 -72 0 -60T49 -60V-14Q49 -3 38 -3H-38Q-49 -3 -49 -14Z', '#8FD0F2') + dot(-22, -34, 7, WHITE, 0) + dot(16, -22, 5, WHITE, 0) + dot(4, -46, 4, WHITE, 0) + box(-38, -108, 76, 20, 8, CORAL);
  }
  // The rescue helicopter, flying to the left. 0,0 is where it touches the ground.
  function copter(o) {
    o = o || {};
    return '<g class="rotor-tail" transform="translate(196 -112)">' + line('M0 -26V26', 9) + line('M0 -26V26', 3.6, STEEL) + '</g>' + shape('M54 -112L190 -122V-100L62 -66Z', WHITE) + shape('M172 -118L190 -158H212L204 -98Z', CORAL) + line('M-52 -4H62M-34 -34V-6M40 -34V-6', 13) + line('M-52 -4H62M-34 -34V-6M40 -34V-6', 5, STEEL) +
      shape('M-104 -74C-104 -122 -62 -142 -8 -142H34C74 -142 88 -108 80 -72C74 -42 44 -32 8 -32H-52C-86 -32 -104 -48 -104 -74Z', WHITE) + flat('M-102 -68H81C76 -44 46 -34 8 -34H-52C-84 -34 -100 -48 -102 -68Z', CORAL) + line('M-103 -68H81', 3.6) + shape('M-96 -76C-94 -112 -64 -130 -28 -130V-76Z', GLASS, 4) + line('M-80 -92Q-74 -108 -58 -116', 5, WHITE) +
      box(-10, -128, 56, 46, 12, GLASS, 4) + (o.rider || '') + dot(62, -100, 0, WHITE, 0) + at(16, -52, 0, box(-15, -5, 30, 10, 2, WHITE, 0) + box(-5, -15, 10, 30, 2, WHITE, 0)) + box(-14, -160, 28, 20, 6, STEEL) + '<ellipse class="rotor-blur" cx="0" cy="-164" rx="156" ry="11" fill="#B9C6E4" opacity="0"/><g class="rotor-top" transform="translate(0 -164)">' + box(-150, -6, 300, 12, 6, STEEL) + '</g>' + dot(0, -164, 9, YELLOW);
  }
  // FISH. They all look to the left. The tail and the fins are separate, so that they can move.
  function tailOf(x, art) { return '<g transform="translate(' + x + ' 0)"><g class="fish-tail">' + art + '</g></g>'; }
  function finOf(x, y, art) { return '<g transform="translate(' + x + ' ' + y + ')"><g class="fish-fin">' + art + '</g></g>'; }
  function eye(x, y, r) { return dot(x, y, r, WHITE, 3.6) + dot(x - r * 0.15, y, r * 0.62, INK, 0) + dot(x - r * 0.38, y - r * 0.28, r * 0.24, WHITE, 0); }
  function fishArt(kind) {
    var id = 'fish-' + kind + '-' + (fishArt.n = (fishArt.n || 0) + 1);
    function body(d, color, inside) { return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>' + shape(d, color) + '<g clip-path="url(#' + id + ')">' + inside + '</g>' + shape(d, 'none'); }
    if (kind === 'clown') return tailOf(62, shape('M-6 0C10 -30 34 -40 50 -34C58 -16 58 16 50 34C34 40 10 30 -6 0Z', ORANGE) + line('M18 -10L38 -18M20 0H42M18 10L38 18', 3, '#E98B52')) + shape('M-26 -38C-14 -66 34 -62 44 -26Z', ORANGE) + shape('M-8 40C0 60 26 58 32 34Z', ORANGE) +
      body('M-86 4C-78 -34 -34 -48 6 -42C40 -36 62 -14 66 0C62 16 40 38 6 44C-34 50 -78 36 -86 4Z', ORANGE, shape('M-44 -60Q-22 0 -44 60H-14Q8 0 -14 -60Z', WHITE, 4) + shape('M22 -60Q38 0 22 60H42Q56 0 42 -60Z', WHITE, 4) + flat('M-90 20Q-20 60 70 16V60H-90Z', '#E98B52', 0.35)) + finOf(-4, 12, shape('M0 0C18 -12 36 -2 34 14C24 24 6 18 0 0Z', '#FFC39A', 4)) + eye(-58, -8, 12) + line('M-82 12Q-74 18 -66 14', 3.6);
    if (kind === 'tang') return tailOf(58, shape('M-4 0C14 -14 34 -40 48 -40C42 -14 42 14 48 40C34 40 14 14 -4 0Z', YELLOW)) + shape('M-46 -40C-10 -70 40 -58 56 -14Z', '#6F9BE8') + shape('M-36 42C-6 66 38 56 54 14Z', '#6F9BE8') +
      body('M-84 2C-74 -40 -30 -54 4 -48C36 -42 58 -18 62 0C58 18 36 44 4 48C-30 54 -74 40 -84 2Z', '#8DB6F5', flat('M-40 -34C-6 -44 34 -30 56 -4C34 -14 18 -10 10 4C0 22 -26 14 -20 -4C-18 -16 -32 -22 -40 -34Z', '#5470BE') + flat('M-90 22Q-20 64 70 14V64H-90Z', '#6F9BE8', 0.4)) + finOf(-14, 14, shape('M0 0C18 -12 34 -2 32 12C22 22 6 16 0 0Z', YELLOW, 4)) + eye(-56, -8, 12) + line('M-80 12Q-72 18 -64 13', 3.6);
    return tailOf(40, shape('M-4 0C10 -22 28 -28 38 -26C34 -10 34 10 38 26C28 28 10 22 -4 0Z', '#FFE58F')) + shape('M-20 -42C-6 -92 36 -100 58 -92C40 -74 36 -48 38 -14Z', '#FFE58F') + shape('M-20 42C-6 92 36 100 58 92C40 74 36 48 38 14Z', '#FFE58F') +
      body('M-68 4C-58 -34 -26 -60 4 -54C32 -48 46 -20 46 0C46 20 32 48 4 54C-26 60 -58 38 -68 4Z', '#FFF3C4', shape('M-34 -70Q-20 0 -34 70H-18Q-2 0 -18 -70Z', PLUM, 4) + shape('M8 -70Q22 0 8 70H26Q40 0 26 -70Z', PLUM, 4)) + finOf(-8, 14, shape('M0 0C16 -10 30 0 26 14C16 20 4 14 0 0Z', '#FFE58F', 4)) + eye(-44, -6, 10) + line('M-65 12Q-58 16 -52 12', 3.4);
  }
  function water() { // 1200 wide and 556 high: light from above and two soft hills of sand
    return box(0, 0, 1200, 760, 0, '#BDE6F7', 0) + flat('M0 0H1200V190Q900 250 600 200T0 210Z', '#D3F0FB') + flat('M170 0H290L200 620H20ZM520 0H600L640 620H470ZM860 0H1000L1140 620H930Z', WHITE, 0.28) + flat('M0 470Q260 400 560 460T1200 420V800H0Z', '#F0DDB0') + shape('M-20 510Q300 440 620 500T1220 476V800H-20Z', '#F8EBC8') + many([[120, 560], [300, 530], [520, 545], [760, 552], [980, 530], [1090, 556]], function (p) { return dot(p[0], p[1], 6, '#E5CE9C', 0); });
  }
  function kelp(kind, t) { // a water plant that bends. 0,0 is where it grows
    var c = [['#7CCB97', '#A6E0B8'], ['#5DBFB0', '#93DDD0'], ['#8CCB7A', '#B9E3A6']][kind], n = [6, 5, 4][kind], out = '', x = 0, y = 0, d = 'M0 0', leaves = '';
    for (var i = 1; i <= n; i++) { var a = Math.sin(t * 1.3 + i * 0.7 + kind * 2) * 0.05 * i, nx = x + Math.sin(a) * 54, ny = y - Math.cos(a) * 54; d += 'L' + nx.toFixed(1) + ' ' + ny.toFixed(1); leaves += many([-1, 1], function (s) { return '<g transform="translate(' + nx.toFixed(1) + ' ' + ny.toFixed(1) + ') rotate(' + (a * 57 + s * (52 - i * 3)).toFixed(1) + ')">' + shape('M0 0C-16 -18 -14 -48 0 -62C14 -48 16 -18 0 0Z', c[s > 0 ? 1 : 0], 4) + '</g>'; }); x = nx; y = ny; }
    out = line(d, 13) + line(d, 6, c[0]) + leaves;
    return out + '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')">' + shape('M0 6C-16 -12 -12 -44 0 -58C12 -44 16 -12 0 6Z', c[1], 4) + '</g>';
  }
  // A wheelchair that is pushed to the left. rider = the child, drawn with the middle of the head at 0,-112.
  function wheelchair(rider) {
    return line('M30 -44V-108H48', 12) + line('M30 -44V-108H48', 5, STEEL) + box(20, -104, 16, 62, 7, BLUE) + (rider || '') + (rider ? shape('M-34 -58Q0 -70 30 -58L32 -26Q0 -18 -40 -24Z', MINT) : box(-34, -52, 66, 16, 8, BLUE)) + line('M-32 -36L-44 -10H-58', 12) + line('M-32 -36L-44 -10H-58', 5, STEEL) + '<g class="wheel-big" transform="translate(14 -28)">' + '<circle r="27" fill="#FFFFFF" fill-opacity=".35" stroke="' + INK + '" stroke-width="6"/>' + line('M-24 0H24M0 -24V24', 3) + dot(0, 0, 5, YELLOW, 3.4) + '</g>' + dot(-30, -9, 8, STEEL_DARK);
  }

  function castle() { // stands on the sand. 0,0 is the middle of the ground
    function tower(x, h, w, roof) { return box(x - w / 2, -h, w, h + 90, 6, '#F6D3DF') + shape('M' + (x - w / 2 - 12) + ' ' + -h + 'L' + x + ' ' + (-h - 74) + 'L' + (x + w / 2 + 12) + ' ' + -h + 'Z', roof) + shape('M' + (x - 11) + ' ' + (-h + 56) + 'V' + (-h + 36) + 'Q' + x + ' ' + (-h + 18) + ' ' + (x + 11) + ' ' + (-h + 36) + 'V' + (-h + 56) + 'Z', '#7E6A9E', 4); }
    return tower(-84, 130, 62, PLUM) + tower(84, 104, 62, '#8FD3D6') + shape('M-64 90V-86H-44V-68H-22V-86H22V-68H44V-86H64V90Z', '#FBE3EA') + shape('M-26 90V-4Q0 -40 26 -4V90Z', '#7E6A9E') + line('M-52 -40H-36M34 -46H52M-50 30H-38M40 22H54', 4, '#E3B4C6') + line('M84 -178V-206', 4.5) + shape('M84 -206L112 -196L84 -186Z', CORAL, 4);
  }

  var ITEMS = {
    // ---- the hospital from outside. 0,0 is the top left corner of the picture.
    front: function (o) { // the front wall, which comes off when the doors open
      function pane(x, y, w, h, art) { return box(x, y, w, h, 14, GLASS) + (art && art.indexOf('clipPath') > 0 ? art : (art || '') + line('M' + (x + 18) + ' ' + (y + h * 0.42) + 'L' + (x + 48) + ' ' + (y + 22) + 'M' + (x + 26) + ' ' + (y + h * 0.62) + 'L' + (x + 74) + ' ' + (y + 26), 6, WHITE)) + box(x, y, w, h, 14, 'none') + box(x - 12, y + h - 4, w + 24, 18, 8, PAPER); }
      function peek(who, x, y, clip, mood) { return o && o.empty ? '' : '<clipPath id="peek-' + who + '"><rect x="' + clip[0] + '" y="' + clip[1] + '" width="' + clip[2] + '" height="' + clip[3] + '" rx="12"/></clipPath><g clip-path="url(#peek-' + who + ')">' + at(x, y, 0, thin(drawKid(who, { mood: mood || 'smile', arms: 'wave', mark: false }), 1.5), 0.62) + '</g>'; }
      return box(92, 126, 1016, 690, 22, '#FBE3DA') + box(92, 452, 1016, 34, 0, WHITE) +
        pane(160, 206, 168, 178) + pane(390, 206, 168, 178, peek('bao', 474, 322, [392, 208, 164, 174])) + pane(642, 206, 168, 178, peek('luna', 726, 322, [644, 208, 164, 174])) + pane(872, 206, 168, 178, flat('M874 208H1038V262Q956 286 874 262Z', '#F8C9D8')) +
        pane(560, 534, 480, 178) + line('M720 534V712M880 534V712', 4.5);
    },
    // glass doors that slide apart
    slidingDoors: function () {
      return box(-150, -300, 300, 300, 8, '#FFF6E3') + box(-140, -92, 280, 92, 0, '#DCEFEF', 0) + at(-92, -262, 0, hooks()) + box(24, -210, 92, 70, 10, WHITE, 4) + at(70, -175, 0, heartShape(CORAL), 0.9) + box(-150, -300, 300, 300, 8, 'none') +
        '<g class="slide-left">' + box(-150, -300, 150, 300, 6, 'rgba(205,234,250,.93)') + line('M-122 -150L-74 -262M-104 -96L-50 -222', 7, WHITE) + box(-24, -182, 10, 74, 5, STEEL_DARK, 4) + '</g><g class="slide-right">' + box(0, -300, 150, 300, 6, 'rgba(205,234,250,.93)') + line('M34 -150L82 -262M52 -96L106 -222', 7, WHITE) + box(14, -182, 10, 74, 5, STEEL_DARK, 4) + '</g>' +
        box(-176, -334, 352, 40, 12, AQUA) + shape('M-196 6L-168 -8H168L196 6Z', STEEL_DARK);
    },
    clinicSign: function () { return line('M-66 0V26M66 0V26', 8) + box(-124, -84, 248, 88, 26, WHITE) + at(-78, -40, 0, heartShape(CORAL), 1.35) + words(34, -26, 46, 'Clinic'); },
    ambulance: function () {
      return shadow(0, 0, 178) + shape('M-170 -30V-150Q-170 -168 -152 -168H62V-30Z', WHITE) + shape('M62 -30V-142H112Q124 -142 130 -132L156 -88Q170 -84 170 -68V-30Z', WHITE) + shape('M78 -126H108Q114 -126 118 -120L134 -90H78Z', GLASS, 4) + flat('M-168 -74H168V-54H-168Z', CORAL) + line('M-168 -74H168M-168 -54H168', 3.4) + box(-176, -36, 352, 16, 8, STEEL_DARK) +
        box(-134, -146, 66, 44, 9, GLASS, 4) + at(-10, -112, 0, heartShape(CORAL), 1.25) + '<g class="siren">' + box(-30, -192, 60, 26, 12, BLUE) + '</g><g class="siren-light">' + line('M-50 -196l-22 -12M0 -208v-24M50 -196l22 -12', 6, YELLOW) + '</g>' + dot(156, -56, 8, YELLOW, 4) + many([-104, 98], function (x) { return dot(x, -20, 31, INK, 0) + dot(x, -20, 16, STEEL, 0) + dot(x, -20, 5, INK, 0); });
    },
    tree: function () { return shadow(0, 0, 60) + box(-11, -80, 22, 80, 6, WOOD_DARK) + shape('M-70 -74Q-96 -112 -62 -140Q-66 -190 -10 -190Q44 -202 56 -152Q94 -128 68 -82Q0 -52 -70 -74Z', GREEN) + line('M-34 -140Q-28 -160 -10 -164', 4, MINT); },

    // ---- the check-up room
    couch: function () { // a padded couch with a clean paper sheet, and a step to climb up
      return shadow(0, 0, 236) + box(-110, -152, 220, 118, 14, STEEL) + line('M-86 -112H-20M-86 -88H-20', 4, STEEL_DARK) + box(-190, -38, 380, 30, 12, STEEL_DARK) + many([-164, 164], function (x) { return wheel(x, -8, 11); }) +
        '<g transform="translate(-170 -196) rotate(-24)">' + box(-26, -186, 52, 200, 24, AQUA) + '</g>' + box(-214, -208, 428, 60, 26, AQUA) + line('M-170 -176H176', 3.4, '#6FBCC1') + box(-150, -214, 346, 18, 6, WHITE) + dot(206, -216, 17, WHITE) + dot(206, -216, 5, STEEL_DARK, 3);
    },
    step: function () { return shadow(0, 0, 76) + box(-66, -40, 132, 40, 8, STEEL) + box(-74, -52, 148, 20, 8, YELLOW) + line('M-50 -42H50', 3.4, WOOD_DARK); },
    visitorChair: function () { return shadow(0, 0, 92) + line('M-62 -106L-74 -2M62 -106L74 -2', 12) + line('M-62 -106L-74 -2M62 -106L74 -2', 5, STEEL) + box(-80, -290, 160, 150, 34, PLUM) + box(-88, -128, 176, 38, 18, '#CDBFF2'); },
    rollingStool: function () { return shadow(0, 0, 84) + line('M0 -92V-28M0 -28L-62 -12M0 -28L62 -12M0 -28V-10', 14) + line('M0 -92V-28M0 -28L-62 -12M0 -28L62 -12M0 -28V-10', 6, STEEL) + wheel(-64, -10, 11) + wheel(64, -10, 11) + wheel(0, -8, 11) + box(-74, -122, 148, 34, 17, CORAL); },
    lightBox: function () { // it glows behind the x-rays
      return box(-206, 0, 412, 196, 16, STEEL) + many([0, 1, 2], function (i) { var k = ['hand', 'fish', 'robot'][i]; return box(-190 + i * 128, 16, 122, 164, 6, '#6F86C6', 4) + at(-129 + i * 128, i === 1 ? 98 : 94, 0, thin(xray(k), 1.4), 0.37); });
    },
    hookRail: function () { return box(-58, 0, 116, 20, 10, WHITE) + line('M0 18V36Q0 46 11 42', 6);
    },
    stethoscope: function () { return steth(0.98); },
    lamp: function () { return line('M0 -20V44L86 98', 15) + line('M0 -20V44L86 98', 6, STEEL) + dot(0, 44, 9, WHITE, 4) + at(98, 108, -32, flat('M-46 26L-86 150H86L46 26Z', '#FFF3B8', 0.55) + shape('M-52 28Q-48 -14 0 -16Q48 -14 52 28Z', YELLOW) + box(-60, 22, 120, 14, 7, WHITE)); },

    skeleton: function () { // a model of the bones inside us. It stands on wheels.
      return shadow(0, 0, 70) + line('M0 -8V-120', 13) + line('M0 -8V-120', 5, STEEL) + shape('M-52 -8Q0 -34 52 -8Z', STEEL_DARK) + dot(-44, 0, 9, PLUM, 4) + dot(44, 0, 9, PLUM, 4) +
        many([-1, 1], function (s) { return bone('M' + s * 18 + ' -168L' + s * 24 + ' -110L' + s * 21 + ' -56', 9) + bone('M' + s * 21 + ' -52H' + s * 38, 9) + dot(s * 24, -110, 8, PAPER, 3.6); }) +
        bone('M0 -286V-184', 10) + many([-262, -240, -218], function (y, i) { i = (y + 262) / 22; var w = 40 - i * 4; return bone('M' + -w + ' ' + (y + 9) + 'Q0 ' + (y - 12) + ' ' + w + ' ' + (y + 9), 8); }) + bone('M-44 -284H44', 8) +
        shape('M-34 -190Q0 -174 34 -190Q38 -162 16 -158Q0 -168 -16 -158Q-38 -162 -34 -190Z', PAPER) +
        bone('M-46 -280L-62 -228L-54 -176', 9) + dot(-62, -228, 8, PAPER, 3.6) + dot(-54, -168, 11, PAPER, 4) +
        '<g transform="translate(46 -280)"><g class="bone-arm">' + bone('M0 0L22 48L44 0', 9) + dot(22, 48, 8, PAPER, 3.6) + dot(47, -9, 12, PAPER, 4) + '</g></g>' +
        shape('M-26 -304H26V-292Q26 -284 16 -284H-16Q-26 -284 -26 -292Z', PAPER) + shape('M-46 -346C-46 -396 46 -396 46 -346C46 -322 32 -304 0 -304C-32 -304 -46 -322 -46 -346Z', PAPER) + dot(-17, -342, 11, INK, 0) + dot(17, -342, 11, INK, 0) + dot(-20, -346, 3.4, WHITE, 0) + dot(14, -346, 3.4, WHITE, 0) + line('M-15 -319Q0 -308 15 -319', 4) + dot(-31, -326, 6, PINK, 0) + dot(31, -326, 6, PINK, 0);
    },
    pictureChart: function () { // an eye chart with pictures: big at the top and small at the bottom
      function heart(x, y, s) { return at(x, y, 0, flat('M0 18C-34 -4 -20 -26 0 -12C20 -26 34 -4 0 18Z', CORAL), s); }
      return box(-82, 0, 164, 208, 14, WOOD, 5) + box(-68, 14, 136, 180, 8, WHITE, 5) + heart(0, 56, 1.35) + at(-26, 110, 0, flat(STAR, YELLOW), 1.35) + dot(26, 110, 15, SKY, 0) + dot(-36, 148, 8.5, TEAL, 0) + heart(0, 148, 0.52) + at(36, 148, 0, flat(STAR, YELLOW), 0.75) + dot(-36, 174, 4.6, CORAL, 0) + dot(-12, 174, 4.6, SKY, 0) + dot(12, 174, 4.6, YELLOW, 0) + dot(36, 174, 4.6, TEAL, 0);
    },
    bodyChart: function () { // a clipboard with the outline of a child. The doctor marks what hurts.
      return box(-46, -128, 92, 128, 9, AQUA) + box(-35, -112, 70, 102, 4, PAPER, 3.6) + box(-18, -138, 36, 22, 7, PLUM, 4) + dot(0, -88, 13, PEACH, 3.4) + shape('M-13 -72H13L25 -48L17 -44L11 -54V-22H2V-40H-2V-22H-11V-54L-17 -44L-25 -48Z', SKY, 3.4) + words(24, -78, 24, '?');
    },

    // ---- the ward
    bedBack: function () { // the raised end, the pillow and the two end panels
      return shadow(0, 0, 330) + box(-366, -366, 42, 300, 20, AQUA) + '<g transform="translate(-286 -212) rotate(-15)">' + box(-28, -196, 60, 216, 26, WHITE) + '</g>' + at(-190, -290, -6, shape('M-86 -84Q-94 -96 -76 -94Q0 -106 76 -94Q94 -96 88 -82Q96 0 88 80H-88Q-96 0 -86 -84Z', '#FFF3DC')) + box(320, -262, 42, 196, 20, AQUA);
    },
    bed: function () { // the blanket is only over her legs, so you can see Luna
      return many([-270, 270], function (x) { return line('M' + x + ' -112V-26', 17) + line('M' + x + ' -112V-26', 8, STEEL) + wheel(x, -16, 17); }) + box(-338, -138, 676, 34, 15, STEEL) + box(-330, -196, 660, 66, 28, WHITE) +
        shape('M-272 -196Q-268 -218 -236 -218Q0 -226 292 -212Q326 -208 326 -180V-166Q180 -150 20 -158T-272 -160Z', '#D8CBF7') + line('M-240 -186Q-60 -196 130 -186', 3.4, '#BBA8EA');
    },
    bear: function (o) { return bear(0, 0, 1, o); },
    wideWindow: function () { // the roof next door has a landing place for the rescue helicopter
      return box(-232, 0, 464, 268, 18, WHITE) + '<clipPath id="window-in"><rect x="-212" y="20" width="424" height="228" rx="8"/></clipPath><g clip-path="url(#window-in)">' + box(-212, 20, 424, 228, 0, '#CDEBFB', 0) + dot(-150, 70, 24, YELLOW, 0) + at(134, 74, 0, thin(cloud(0, 0, 1), 0.8), 0.62) + flat('M-212 190Q-120 120 -20 180T212 150V250H-212Z', '#BFE8CD') + at(56, 210, 0, box(-104, 0, 208, 60, 6, '#F8D3C6') + box(-116, -10, 232, 18, 7, WHITE)) + at(56, 198, 0, thin(copter(), 1.7), 0.42) + '</g>' + box(-212, 20, 424, 228, 8, 'none') + box(-248, 258, 496, 22, 10, STEEL);
    },

    bedside: function () { // drawers next to the bed, with the bubbles on top
      return shadow(0, 0, 84) + box(-66, -16, 18, 16, 4, STEEL_DARK) + box(48, -16, 18, 16, 4, STEEL_DARK) + box(-74, -154, 148, 142, 14, '#F8D3E2') + line('M-74 -84H74', 4.5) + line('M-18 -120H18M-18 -48H18', 7, WHITE) + box(-84, -170, 168, 22, 10, WHITE) + at(0, -170, 0, thin(soap(), 1.5), 0.62);
    },
    bubbleTable: function () { return ITEMS.bedside() + at(64, -230, 0, at(-34, -34, 0, thin(bubble(22), 1)) + at(22, -76, 0, bubble(30)) + at(-30, -128, 0, bubble(15))); },

    // ---- the waiting room
    callScreen: function (o) { // it hangs from the ceiling and shows who is next
      var order = o.order || [];
      return line('M-150 -50V8M150 -50V8', 12) + line('M-150 -50V8M150 -50V8', 5, STEEL) + box(-250, 0, 500, 200, 30, '#A9DDD8') + box(-234, 16, 468, 168, 18, '#EAF7F5', 4) + many([0, 1, 2], function (i) { var x = -152 + i * 152; return box(x - 65, 30, 130, 140, 16, i ? WHITE : '#FFE58F', 4) + (order[i] ? at(x, 112, 0, thin(drawKid(order[i], { mood: 'smile', place: 'face', mark: false }), 1.4), 0.4) + words(x - 46, 62, 32, i + 1) : words(x, 124, 72, i + 1)); });
    },
    seats: function () { // chairs that are joined together
      return shadow(0, 0, 350) + line('M-330 -76H330M-290 -76L-312 -4M290 -76L312 -4M-332 -4H-286M286 -4H332', 15) + line('M-330 -76H330M-290 -76L-312 -4M290 -76L312 -4M-332 -4H-286M286 -4H332', 6.5, STEEL) +
        many([[-230, CORAL, '#F7B4AC'], [0, YELLOW, '#FFECAE'], [230, BLUE, '#B4CBF5']], function (c) { return shape('M' + (c[0] - 98) + ' -118V-280Q' + (c[0] - 98) + ' -316 ' + (c[0] - 62) + ' -316H' + (c[0] + 62) + 'Q' + (c[0] + 98) + ' -316 ' + (c[0] + 98) + ' -280V-118Z', c[1]) + shape('M' + (c[0] - 106) + ' -138Q' + c[0] + ' -156 ' + (c[0] + 106) + ' -138V-110Q' + (c[0] + 104) + ' -92 ' + (c[0] + 84) + ' -92H' + (c[0] - 84) + 'Q' + (c[0] - 104) + ' -92 ' + (c[0] - 106) + ' -110Z', c[2]); });
    },
    counter: function () { // the front desk
      return shape('M-196 0V-196H230V0H-170Q-196 0 -196 -26Z', '#F8C9B8') + flat('M-190 -84H228V-54H-190Z', '#FBE3DA') + at(-120, -100, 0, heartShape(WHITE), 1.9) + box(-218, -220, 460, 34, 15, WHITE);
    },
    deskThings: function () { return box(-46, -92, 104, 74, 10, STEEL) + box(-6, -20, 24, 16, 2, STEEL_DARK, 4) + box(-30, -8, 72, 10, 5, STEEL) + at(6, -56, 0, heartShape(CORAL), 0.7); },
    bell: function () { return shape('M-28 -12Q-26 -38 0 -38T28 -12Z', YELLOW) + dot(0, -42, 5, CORAL, 3.6) + box(-34, -13, 68, 13, 6, PLUM); },
    wallTank: function () { // a fish tank that is built into the wall
      return box(-206, 0, 412, 210, 54, WHITE) + '<clipPath id="wall-tank"><rect x="-188" y="18" width="376" height="174" rx="40"/></clipPath><g clip-path="url(#wall-tank)">' + at(-188, 18, 0, thin(water(), 1.4), 0.3133) + at(96, 150, 0, thin(castle(), 2.4), 0.32) + at(-136, 186, 0, thin(kelp(0, 0), 2.4), 0.32) +
        at(-58, 114, 0, thin(fishArt('clown'), 2), 0.48) + at(6, 62, 0, '<g transform="scale(-1 1)">' + thin(fishArt('tang'), 2) + '</g>', 0.42) + '</g>' + box(-188, 18, 376, 174, 40, 'none') + line('M-166 66Q-162 42 -138 38', 6, WHITE);
    },
    beadMaze: function () { // the toy that every waiting room has
      return shadow(0, 0, 128) + box(-90, -70, 24, 70, 8, WOOD_DARK) + box(66, -70, 24, 70, 8, WOOD_DARK) + box(-124, -88, 248, 30, 15, WOOD) + many([['M-92 -88C-92 -220 -30 -220 -20 -150S50 -100 56 -170S96 -190 96 -88', CORAL], ['M-60 -88C-70 -170 -10 -260 26 -200S-6 -130 20 -88', BLUE], ['M-30 -88C-36 -140 70 -250 78 -88', GREEN]], function (w) { return line(w[0], 11) + line(w[0], 5, w[1]); }) + many([[-84, -150, YELLOW], [-68, -178, YELLOW], [56, -170, PLUM], [-46, -170, PINK], [24, -202, MINT], [76, -116, ORANGE], [64, -146, ORANGE]], function (b) { return dot(b[0], b[1], 13, b[2]); });
    },
    plantPot: function () { return shadow(0, 0, 44) + many([[-34, 24], [30, -20], [0, 0]], function (p) { return at(p[0] / 3, -62, p[1] * -1.2, shape('M0 0C-26 -34 -24 -84 0 -108C24 -84 26 -34 0 0Z', p[0] ? GREEN : MINT)); }) + shape('M-38 -68H38L30 0H-30Z', WHITE); }
  };
  function heartShape(color) { return shape('M0 18C-32 -4 -20 -28 0 -13C20 -28 32 -4 0 18Z', color, 4); }
  function hooks() { // the doctor's coat and stethoscope on the wall
    return box(-30, -6, 116, 14, 7, WHITE, 4) + at(6, 4, 0, shape('M-14 0L-34 14L-42 78H-24V128H24V78H42L34 14L14 0L0 26Z', WHITE, 4) + line('M0 26V126', 3.4)) + at(66, 40, 0, steth(0.56));
  }
  function bear(x, y, size, o) {
    var w = 4.5 / Math.max(1, size * 0.8), FUR = '#DDB083', put = o || {};
    function D(a, b, r, c) { return dot(a, b, r, c, w); } function O(a, b, c, d, f) { return oval(a, b, c, d, f, w); }
    return at(x, y, 0, D(-40, -160, 18, FUR) + D(40, -160, 18, FUR) + O(0, -46, 50, 48, FUR) + oval(0, -40, 28, 28, CREAM, 0) + O(-54, -62, 16, 28, FUR) + at(54, -62, -20, O(0, 0, 16, 28, FUR)) + O(-34, -10, 22, 17, FUR) + O(34, -10, 22, 17, FUR) + oval(-34, -9, 11, 8, CREAM, 0) + oval(34, -9, 11, 8, CREAM, 0) + O(0, -122, 56, 48, FUR) + O(0, -107, 22, 16, CREAM) + dot(-22, -128, 5.5, INK, 0) + dot(22, -128, 5.5, INK, 0) + oval(0, -113, 6, 4.5, INK, 0) + line('M-6 -103Q0 -98 6 -103', w * 0.8) + (put.plaster ? at(57, -64, -14, thin(plaster(30), 0.6)) : ''), size);
  }
  function swimmer(x, y, size, color, back) { var w = 4.5 / Math.max(1, size * 0.8); return at(x, y, 0, '<g transform="scale(' + (back ? -1 : 1) + ' 1)">' + shape('M34 0L66 -24V24Z', color, w) + shape('M-44 0C-26 -34 22 -34 40 0C22 34 -26 34 -44 0Z', color, w) + line('M4 -22Q16 0 4 22', w * 0.8) + dot(-22, -5, 4.5, INK, 0) + '</g>', size); }

  // ---------------------------------------------------------------
  // PLACES: the clinic door and the three rooms
  // ---------------------------------------------------------------
  var PLACES = {
    door: {
      title: 'The clinic', where: 'Outside the clinic', skills: [],
      room: function () { return outside(); },
      things: [
        { id: 'front', item: 'front', x: 0, y: 0 },
        { id: 'sign', item: 'clinicSign', x: 600, y: 116 },
        { id: 'door', item: 'slidingDoors', x: 340, y: 816, tap: 'Open the doors', tag: [340, 690, 'Open'] },
        { id: 'tree', item: 'tree', x: 1100, y: 836, size: 1 },
        { id: 'ambulance', item: 'ambulance', x: 836, y: 868, size: 1.12, tap: 'Turn on the lights of the ambulance', tag: [836, 598, 'Ambulance'] },
        { id: 'people' }
      ],
      cast: [{ who: 'teacher', spot: 'teacher', mood: 'happy' }],
      people: { teacher: [118, 852, 1.02] }, names: { teacher: [118, 880] }, spots: {}
    },
    'check-up': {
      skill: 'listening', bubble: 'My arm hurts', title: 'Bao’s sore arm', where: 'The check-up room',
      skills: ['Careful listening', 'Empathy', 'Patience', 'Trust'],
      room: function () { return clinic({ wall: '#EFFAF8', low: '#D3EFEA', rail: '#A4DCD5', floorY: 650, floor: '#E9F1F4' }); },
      things: [
        { id: 'board', item: 'lightBox', x: 330, y: 58, size: 0.88, tap: 'Look at the x-rays', tag: [330, 58, 'X-rays'], zoom: 'xrays' },
        { id: 'rail', item: 'hookRail', x: 856, y: 96 },
        { id: 'stethoscope', item: 'stethoscope', x: 862, y: 162, tap: 'Listen with the stethoscope', tag: [862, 76, 'Listen'], zoom: 'listen' },
        { id: 'skeleton', item: 'skeleton', x: 1068, y: 700, size: 1.08, tap: 'Wave to the skeleton', tag: [1068, 222, 'Wave'] },
        { id: 'couch', item: 'couch', x: 290, y: 838 },
        { id: 'chair', item: 'visitorChair', x: 606, y: 800 },
        { id: 'stool', item: 'rollingStool', x: 856, y: 842 },
        { id: 'chart', item: 'bodyChart', x: 228, y: 812, size: 0.86, tap: 'Find out where it hurts', tag: [228, 838, 'Check'], zoom: 'check' },
        { id: 'people' }
      ],
      cast: [{ who: 'grandma', spot: 'chair', mood: 'worried', arms: 'hold' }, { who: 'bao', spot: 'couch', mood: 'smile', arms: 'sore' }, { who: 'teacher', spot: 'teacher', mood: 'thinking' }],
      names: { couch: [326, 734], chair: [606, 830], teacher: [856, 870] },
      people: { couch: [326, 474, 1.12], chair: [606, 514, 1.24], teacher: [856, 728, 1.42] }, spots: {}
    },
    treatment: {
      skill: 'honesty', bubble: 'Will it hurt?', title: 'The Little Pinch', where: 'The ward',
      skills: ['Honesty', 'Trust', 'Courage', 'Kind words'],
      room: function () { return clinic({ wall: '#FBF4FC', low: '#EBDDF6', rail: '#CDB8EC', floorY: 660, floor: '#F1EDF6' }); },
      things: [
        { id: 'window', item: 'wideWindow', x: 800, y: 74, tap: 'Fly the rescue helicopter', tag: [1000, 80, 'Fly'], zoom: 'copter' },
        { id: 'bed-back', item: 'bedBack', x: 440, y: 850 },
        { id: 'people' },
        { id: 'table', item: 'bed', x: 440, y: 850 },
        { id: 'bubbles', item: 'bubbleTable', x: 896, y: 792, tap: 'Blow bubbles with Luna', tag: [896, 742, 'Bubbles'], zoom: 'bubbles' },
        { id: 'teddy', item: 'bear', x: 486, y: 656, size: 0.92, tap: 'Show Luna on her teddy', tag: [486, 704, 'Teddy'], zoom: 'teddy' },
      ],
      cast: [{ who: 'luna', spot: 'bed', mood: 'worried', arms: 'hold' }, { who: 'teacher', spot: 'teacher', mood: 'thinking' }],
      names: { bed: [262, 874], teacher: [1072, 878] },
      people: { bed: [262, 482, 1.14], teacher: [1072, 846, 1.2] }, spots: {}
    },
    waiting: {
      skill: 'first things first', bubble: 'Who goes first?', title: 'Three Children, One Doctor', where: 'The waiting room',
      skills: ['Deciding what comes first', 'Fairness', 'Calm thinking', 'Kind words'],
      room: function () { return clinic({ wall: '#FFFAEC', low: '#FBEBC8', rail: '#F6D594', floorY: 610, floor: '#F6F0E6' }); },
      things: [
        { id: 'tank', item: 'wallTank', x: 958, y: 58, tap: 'Feed the fish', tag: [1096, 64, 'Feed'], zoom: 'fish' },
        { id: 'board', item: 'callScreen', x: 400, y: 46, tap: 'Choose who goes first', tag: [606, 56, 'Next'], zoom: 'queue' },
        { id: 'seats', item: 'seats', x: 400, y: 838 },
        { id: 'people' },
        { id: 'counter', item: 'counter', x: 978, y: 706 },
        { id: 'computer', item: 'deskThings', x: 1120, y: 490 },
        { id: 'toys', item: 'beadMaze', x: 1010, y: 880, size: 0.74, tap: 'Play with the beads', tag: [1010, 858, 'Play'], zoom: 'beads' }
      ],
      cast: [{ who: 'teacher', spot: 'teacher', mood: 'thinking' }, { who: 'finn', spot: 'sofa-1', mood: 'smile', arms: 'down' }, { who: 'noor', spot: 'sofa-2', mood: 'thinking', arms: 'hold', wear: 'scratch' }, { who: 'malik', spot: 'sofa-3', mood: 'worried', arms: 'hold' }],
      names: { teacher: [1030, 562], 'sofa-1': [170, 872], 'sofa-2': [400, 872], 'sofa-3': [630, 872] },
      people: { teacher: [978, 590, 1.32], 'sofa-1': [170, 580, 1.04], 'sofa-2': [400, 580, 1.04], 'sofa-3': [630, 580, 1.04] }, spots: {}
    }
  };
  function outside() { return box(0, 0, 1200, 900, 0, '#DDF1FD', 0) + at(150, 62, 0, cloud(0, 0, 1.1)) + cloud(1010, 58, 0.9) + dot(1120, 128, 0, YELLOW, 0) + flat('M0 640Q160 560 330 640T720 620T1200 610V900H0Z', '#C4EBD2') + box(0, 806, 1200, 94, 0, '#E6E3EE', 0) + line('M0 806H1200', 4.5) + line('M20 888H1200', 6, WHITE).replace('<path', '<path stroke-dasharray="46 34"'); }

  var AGES = {};
  // Something on a child: an ice pack, a plaster or a scratch. It is drawn where that child's arm or knee is.
  var WEAR = {
    ice: function () { return at(-42, 116, -10, thin(icePack(), 1.3), 0.64) + dot(-16, 108, 14, '#F9D8B4'); },
    arm: function () { return at(-49, 98, 62, thin(plaster(30), 0.8)); },
    scratch: function () { return line('M-31 160L-22 166M-26 156L-17 162', 3.4, RED); },
    knee: function () { return at(-23, 162, -14, thin(plaster(30), 0.8)); }
  };

  // The teacher owl from the Jobs page, with feelings. She stands on the floor here, so the branch is gone.
  // eyes: [look x, look y, size] or 'closed'     wings: how far the left and right wing are lifted
  var TEACHER_MOODS = {
    smile: { eyes: [0, 0, 1] },
    happy: { eyes: 'closed', wings: [40, 40] },
    excited: { eyes: [0, -1, 1.12], beak: true, brows: 'up', wings: [112, 112] },
    proud: { eyes: 'closed', wings: [112, 112] },
    thinking: { eyes: [4, -5, 1], brows: 'uneven', wings: [0, 78] },
    confused: { eyes: [-4, -4, 1], brows: 'uneven', wings: [30, 30] },
    surprised: { eyes: [0, 0, 0.72], beak: true, brows: 'up', wings: [62, 62] },
    worried: { eyes: [0, 3, 1], brows: 'worried' },
    sad: { eyes: [0, 5, 1], brows: 'worried' }
  };
  var TEACHER_BROWS = { up: 'M82 55Q93 45 106 52M134 52Q147 45 158 55', uneven: 'M80 60Q92 54 106 58M134 50Q148 40 160 51', worried: 'M80 62Q93 58 106 49M134 49Q147 58 160 62' };
  function teacherArt(mood) {
    var m = TEACHER_MOODS[mood] || TEACHER_MOODS.smile, art = root.buildCareerOwlSvg ? root.buildCareerOwlSvg({ owl: 'doctor' }) : '';
    function eye(x) {
      if (m.eyes === 'closed') return line('M' + (x - 11) + ' 91Q' + x + ' 76 ' + (x + 11) + ' 91', 4.4);
      var px = x + m.eyes[0], py = 87 + m.eyes[1], r = 9.5 * m.eyes[2];
      return dot(x, 87, 17, WHITE, 3) + dot(px, py, r, INK, 0) + dot(px - r * 0.42, py - r * 0.42, r * 0.4, WHITE, 0) + dot(px + r * 0.42, py + r * 0.42, r * 0.19, WHITE, 0);
    }
    var a = art.indexOf('<circle cx="96" cy="87" r="17"'), b = art.indexOf('<path d="M113 96C116 93');
    if (a > 0 && b > a) art = art.slice(0, a) + eye(96) + eye(144) + (m.beak ? shape('M112 101C111 121 129 121 128 101Z', '#C76B78', 2.8) : '') + art.slice(b);
    if (m.wings) art = art.replace('class="owl-wing owl-wing-left"', 'class="teacher-wing" transform="rotate(' + m.wings[0] + ' 68 136)"').replace('class="owl-wing owl-wing-right"', 'class="teacher-wing" transform="rotate(' + -m.wings[1] + ' 172 136)"');
    if (m.brows) art = art.replace(/<\/svg>\s*$/, line(TEACHER_BROWS[m.brows], 5) + '</svg>');
    return art.replace(/<path d="M26 202C72 194[^>]*>/, '').replace(/class="owl-tool /g, 'display="none" class="owl-tool ');
  }
  function teacher(size, mood) { return '<g transform="scale(' + size + ') translate(-120 -218)">' + teacherArt(mood).replace('<svg ', '<svg x="-4" y="-14" width="248" height="246" overflow="visible" ') + '</g>'; }
  // Only her face, for next to her words
  function teacherFace(mood) { return teacherArt(mood).replace(/viewBox="[^"]*"/, 'viewBox="8 22 224 150"').replace('aria-hidden="true"', 'role="img" aria-label="Dr. Samira"'); }

  // Where the hand is, so a child can hold something
  var HANDS = { raise: [115, 56], wave: [116, 82], hold: [0, 142] };
  function person(p, spot) {
    if (p.who === 'teacher') return teacher(spot[2], p.mood);
    var arms = p.holds && !HANDS[p.arms] ? 'raise' : p.arms, hand = HANDS[arms];
    return (root.KidventureKids ? dressed(drawKid(p.who, { mood: p.mood, arms: arms, place: 'stand' }), p.spot === 'bed' && /^castLeg/.test(p.wear || '') ? '' : p.wear) : '') +
      (p.holds && hand ? at(hand[0], hand[1], arms === 'raise' ? 12 : 0, item({ item: p.holds }), 0.85) : '');
  }
  function placeFor(id, age, fresh) { if (fresh) return freshPlace(placeFor(id, id === 'waiting' ? '6-8' : age), id, fresh); var place = PLACES[id], more = (AGES[id] || {})[age]; return !more ? place : Object.assign({}, place, { cast: more.cast || place.cast, people: more.people || place.people, room: more.room || place.room, bubble: more.bubble, things: place.things.map(function (t) { return more[t.id] ? Object.assign({}, t, more[t.id]) : t; }).concat(more.extra || []) }); }
  function item(t) { return t.art || (ITEMS[t.item] ? ITEMS[t.item](t) : ''); }
  function thing(id, art, tap, open) {
    return '<g class="scene-thing' + (tap ? ' scene-tap' : '') + (open ? ' is-open' : '') + '" data-thing="' + id + '"' + (tap ? ' data-tap="' + id + '" role="button" tabindex="0" aria-label="' + tap + '"' : '') + '>' + art + '</g>';
  }
  // The yellow label that says what you can do
  function tag(t) {
    var w = t.tag[2].length * 17 + 46;
    return '<g class="scene-tag" data-tap="' + t.id + '" aria-hidden="true"><g transform="translate(' + t.tag[0] + ' ' + t.tag[1] + ')"><g class="scene-tag-size"><g class="scene-tag-bob">' + box(-w / 2, -25, w, 50, 25, '#FFE58F', 4.5) + words(0, 10, 29, t.tag[2]) + '</g></g></g></g>';
  }
  // Someone's name. Plain words, because only things you can tap have a label shape.
  function nameTag(x, y, text, who) {
    return '<g class="scene-name" data-name="' + who + '" aria-hidden="true"><g transform="translate(' + x + ' ' + y + ')"><g class="scene-name-size">' + words(0, 10, 30, text).replace('<text ', '<text stroke="' + PAPER + '" stroke-width="9" stroke-linejoin="round" paint-order="stroke" ') + '</g></g></g>';
  }
  function nameOf(who, names) { return names[who] || (who === 'teacher' ? 'Dr. Samira' : (root.KidventureKids.list.filter(function (x) { return x.id === who; })[0] || {}).name || ''); }
  function findSpot(place, id) { for (var group in place.spots) if (place.spots[group][id]) return place.spots[group][id]; return null; }
  function svg(placeId, options) {
    var o = options || {}, place = placeFor(placeId, o.age, o.fresh);
    if (!place) return '';
    var plan = o.plan || { people: place.cast || [], props: [], remove: [] }, changes = o.changes || {}, used = o.used || {}, taken = {}, tags = '';
    plan.props.forEach(function (p) { taken[p.spot] = true; });
    function put(first) {
      var t = Object.assign({}, first, (changes.things || {})[first.id], { age: o.age }), spot = t.spot ? findSpot(place, t.spot) : [t.x, t.y, 1];
      if (t.tag && t.tap !== '') tags += tag(t.id === 'door' && o.open ? Object.assign({}, t, { tag: [t.tag[0], t.tag[1], 'Close'] }) : t); // the label stays: everything can be used again
      var art = thing(t.id, at(spot[0], spot[1], 0, item(t), (t.size || 1) * spot[2]), t.tap, t.id === 'door' && o.open);
      return t.also ? art.replace('data-thing=', 'data-tap="' + t.also + '" style="cursor:pointer" data-thing=') : art;
    }
    function props(back) { return many(plan.props.filter(function (p) { return (findSpot(place, p.spot)[3] === 'back') === back; }), put); }
    function gone(id) { var t = place.things.filter(function (x) { return x.id === id; })[0]; return !t || plan.remove.indexOf(id) !== -1 || (t.spot && taken[t.spot]); }
    var art = many(place.things, function (t) {
      if (t.id === 'people') {
        var cast = o.people === false ? [] : plan.people, sitting = {}, out = props(true);
        cast.forEach(function (p) { sitting[p.spot] = true; });
        for (var s in place.people) {
          var spot = place.people[s];
          if (spot[3] === 'seat') out += thing(s, at(spot[0], 700, 0, ITEMS.chair(), 0.88)); // chairs behind the table
          
          if (spot[3] === 'desk' && !sitting[s]) out += thing(s, at(spot[0], spot[1] + 236 * spot[2], 0, ITEMS.desk(), spot[2])); // a desk nobody is using
        }
        return out + many(cast, function (first) { var p = Object.assign({}, first, (changes.people || {})[first.who]), s = place.people[p.spot]; return p.away ? '' : thing('person-' + p.who, at(s[0], s[1], 0, person(p, s), p.who === 'teacher' ? 1 : s[2])); });
      }
      return gone(t.id) || (t.also && gone(t.also)) ? '' : put(t);
    }) + props(false) + (o.people === false ? '' : many(plan.people, function (first) { var p = Object.assign({}, first, (changes.people || {})[first.who]); return p.spot === 'bed' && !p.away && /^castLeg/.test(p.wear || '') ? restingLeg(drawKid(p.who, { mood: 'smile', arms: 'down', mark: false })) : ''; }));
    return '<svg class="kidventure-scene" viewBox="0 0 1200 900" role="group" aria-label="' + place.where + '" xmlns="http://www.w3.org/2000/svg">' + place.room((changes.things || {}).board || {}) + art +
      (o.names && o.people !== false ? many(plan.people, function (p) { var n = (place.names || {})[p.spot]; return n && !((changes.people || {})[p.who] || {}).away ? nameTag(n[0], n[1], nameOf(p.who, o.names), p.who) : ''; }) : '') + tags + '</svg>';
  }

  function button(attr, label, art) { return '<g ' + attr + ' class="zoom-tap" role="button" tabindex="0" aria-label="' + label + '">' + art + '</g>'; }
  // A yellow button inside a picture
  function pill(x, y, w, text, color) { return box(x - w / 2, y - 36, w, 72, 36, color || '#FFE58F', 5) + words(x, y + 14, 40, text); }
  function near(e, picture) { var p = picture.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(picture.getScreenCTM().inverse()); }
  // A close-up looks at one part of the same clinic: the plain wall, the rail and the wipe-clean wall under it
  function wall(top, low, rail, y) { return box(0, 0, 1200, 900, 0, top, 0) + box(0, y, 1200, 900 - y, 0, low, 0) + box(-10, y - 14, 1220, 28, 0, rail, 5); }
  function lit(x, y, w, h, r) { return '<rect class="pick" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="#FFF0A8" stroke="' + YELLOW + '" stroke-width="8"/>'; }
  function arch(x) { return 'M' + x + ' 836V796Q' + (x + 2) + ' 744 ' + (x + 52) + ' 744Q' + (x + 102) + ' 744 ' + (x + 104) + ' 796V836Z'; }
  function fluff(x, y, size) { return at(x, y, 0, thin(shape('M-78 30Q-104 26 -100 2Q-94 -18 -70 -16Q-66 -46 -36 -48Q-12 -76 20 -56Q52 -60 58 -26Q92 -26 92 6Q90 28 66 30Z', WHITE, 5) + flat('M-97 8Q-80 18 -58 10Q-40 22 -14 12Q12 24 36 10Q62 18 89 6Q88 26 66 27H-78Q-96 25 -97 8Z', '#DCEBFA'), 1 / size), size); }
  var CLOSEUPS = {
    // Touch each place gently. Bao's words say one thing, and his face says another.
    check: {
      title: 'Bao', hello: 'Nothing hurts!', who: 'bao',
      art: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 560) + box(-20, 800, 1240, 120, 0, '#E9F1F4', 5) + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var X = 450, Y = 366, S = 2.3, stuff = z.picture.querySelector('.zoom-stuff'), now = '', seen = {}, put = '', wrong = false, timer = 0;
        var PARTS = { // the circle, what Bao says, face, arms, name, where the sticker goes
          head: [[0, -72], 'My head is fine!', 'smile', 'down', 'Head', [0, -56]], arm: [[-70, 104], 'Um… my arm is fine.', 'worried', 'sore', 'Arm', [-65, 104]], leg: [[22, 160], 'My leg is fine too!', 'smile', 'down', 'Leg', [22, 160]]
        };
        function all() { return Object.keys(PARTS).every(function (k) { return seen[k]; }); }
        function paint(focus) {
          var p = PARTS[now], mood = put === 'arm' ? 'sad' : put ? 'surprised' : p ? p[2] : 'smile', arms = put === 'arm' ? 'sore' : put ? 'down' : p ? p[3] : 'down', s = put && PARTS[put][5];
          stuff.innerHTML = '<g class="front">' + shadow(X, 830, 190) + at(X, Y, 0, thin(drawKid('bao', { mood: mood, arms: arms, mark: false }).replace(/<ellipse[^>]*opacity="\.13"\/>/, ''), 0.62), S) + (put ? at(X + s[0] * S, Y + s[1] * S, -8, sticker(25)) : '') + '</g>' +
            (put ? '' : many(Object.keys(PARTS), function (k) {
              var x = X + PARTS[k][0][0] * S, y = Y + PARTS[k][0][1] * S, sad = k === 'arm';
              return button('data-part="' + k + '" aria-pressed="' + (now === k) + '"', PARTS[k][4] + (seen[k] ? (sad ? ', his face was worried' : ', his face was happy') : ''), dot(x, y, 38, seen[k] ? WHITE : PAPER, 5) + (now === k ? '<circle cx="' + x + '" cy="' + y + '" r="44" fill="none" stroke="#FFC93C" stroke-width="7"/>' : '') + (seen[k] ? dot(x - 12, y - 7, 4.6, INK, 0) + dot(x + 12, y - 7, 4.6, INK, 0) + line(sad ? 'M' + (x - 13) + ' ' + (y + 17) + 'Q' + x + ' ' + (y + 5) + ' ' + (x + 13) + ' ' + (y + 17) : 'M' + (x - 13) + ' ' + (y + 8) + 'Q' + x + ' ' + (y + 21) + ' ' + (x + 13) + ' ' + (y + 8), 5) : words(x, y + 15, 44, '?')));
            })) +
            button('data-sticker="1"', 'Put the yellow sticker on', box(870, 250, 250, 290, 26, WHITE, 5) + (now && !put && all() ? '<g class="next-step">' + dot(995, 368, 92, '#FFF0A8', 0) + '</g>' : '') + (put ? '<circle cx="995" cy="368" r="62" fill="none" stroke="#CFC8DC" stroke-width="5" stroke-dasharray="12 12"/>' : at(995, 368, -8, sticker(64))) + words(995, 506, 40, 'Sticker'));
          if (focus && stuff.querySelector(focus)) stuff.querySelector(focus).focus({ preventScroll: true });
        }
        function hint() { // only when the child asks for help
          if (put) return;
          if (!all()) z.say('Touch all three circles. Look at his face each time.', 'thinking');
          else z.say('Where does it hurt? Tap that circle, and then tap the sticker.', 'thinking');
        }
        function press(g, key) {
          if (g.dataset.part) { now = g.dataset.part; seen[now] = true; paint(key && '[data-part="' + now + '"]'); z.say(PARTS[now][1], PARTS[now][2], 'bao'); return; }
          if (put) { if (put !== 'arm') { clearTimeout(timer); back(key); } return; }
          if (!now) { z.say('Tap a circle first. Then tap the sticker.', 'thinking'); return; }
          put = now; paint(key && '[data-sticker]');
          if (put === 'arm') { z.done(wrong ? 'more' : 'first', '', 'They saw that Bao’s face did not fit his words, and put the sticker on his sore arm.'); z.say('Okay. My arm hurts a little.', 'sad', 'bao'); }
          else { wrong = true; z.done(null); z.say('No, not there!', 'surprised', 'bao'); timer = setTimeout(back, 1800); }
        }
        function back(key) { put = ''; now = ''; paint(key === true && '[data-sticker]'); } // the sticker goes back to its card
        z.help(hint); z.end(function () { clearTimeout(timer); });
        paint(); presses(z, press);
      }
    },

    // Out of the door: somebody waits there. Only a picture, for the start of a story.
    hall: {
      title: 'Outside the room',
      art: function () {
        return box(0, 0, 1200, 900, 0, '#EFFAF8', 0) + box(0, 620, 1200, 280, 0, '#D3EFEA', 0) + box(-10, 606, 1220, 28, 0, '#A4DCD5', 5) + box(-10, 790, 1220, 120, 0, '#E9F1F4', 5) +
          box(196, 54, 868, 756, 14, WHITE, 5) + '<clipPath id="hall-in"><rect x="226" y="84" width="808" height="706"/></clipPath><g clip-path="url(#hall-in)">' + box(226, 84, 808, 706, 0, '#FFFAEC', 0) + box(226, 560, 808, 90, 0, '#FBEBC8', 0) + line('M226 560H1034', 5, '#F6D594') + box(226, 650, 808, 150, 0, '#F6F0E6', 0) + line('M226 650H1034', 5) +
          at(-338, -18, 0, box(716, 150, 200, 150, 16, GLASS, 5) + flat('M719 262Q780 226 830 252T913 244V284Q913 297 900 297H732Q719 297 719 284Z', MINT) + line('M816 152V298', 5), 0.85) + '</g><g class="hall-people"></g>' + box(226, 84, 808, 706, 6, 'none', 5) +
          shape('M226 84L96 132V846L226 790Z', AQUA, 5) + shape('M200 150L122 176V420L200 404Z', GLASS, 5) + box(112, 474, 16, 62, 8, WHITE, 4);
      },
      start: function (z) {
        var g = z.picture.querySelector('.hall-people');
        function stands(k, x, size, mood, arms, art) { var d = drawKid(k, { mood: mood, arms: arms, mark: false }).replace(/<ellipse[^>]*opacity="\.13"\/>/, ''); if (art) d = d.replace(/<g class="kid-arm-(left|right)">.*?<\/g>/g, '') + art; return shadow(x, 762, 58 * size) + at(x, 762 - 197 * size, 0, thin(d, 1.2 / size), size); }
        g.innerHTML = z.demo[0] === 'baby' ? stands('dad', 440, 1.62, 'worried', 'hold') + stands('nurse', 800, 1.62, 'smile', 'carry', crying()) + words(440, 866, 42, 'Dad') + words(800, 866, 42, 'Nurse') : stands('grandma', 630, 1.8, 'smile', 'wave') + words(630, 866, 42, 'Grandma');
      }
    },

    // Three x-rays and three names that are mixed up. Tap a name and then an x-ray, or the other way round.
    xrays: {
      title: 'The x-rays', hello: 'An x-ray shows what is inside. What could these be? Tap a name, and then tap the x-ray that fits.',
      art: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 640) + box(36, 48, 1128, 632, 30, STEEL, 6) + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var KIND = {
          hand: ['A hand', 'Yes, it’s a hand! There are 27 bones in one hand.', 1.12, -18, { fish: 'Look, this one has a tail. Does a hand have a tail?', robot: 'I see springs and a battery in here. Are those in your hand too?' }],
          fish: ['A fish', 'Yes, it’s a fish! Animals can have x-rays too.', 1.08, 0, { hand: 'I can count five fingers here. Does a fish have fingers?', robot: 'There’s a battery in here. Does a fish need a battery?' }],
          robot: ['A toy robot', 'Yes, it’s a toy robot! He has no bones. He has springs and a battery.', 1.12, 0, { hand: 'These are all bones. What would be inside a toy robot?', fish: 'This one has bones and a tail. What would be inside a toy robot?' }]
        }, ids = Object.keys(KIND), TRAY = ['robot', 'hand', 'fish'], done = {}, name = '', pic = '', bad = '', wait = later(z), stuff = z.picture.querySelector('.zoom-stuff');
        function all() { return ids.every(function (k) { return done[k]; }); }
        function tag(x, y, w, k, color) { return box(x - w / 2, y, w, 78, 39, color, 5) + words(x, y + 53, 40, KIND[k][0]); }
        function paint(focus) {
          stuff.innerHTML = many(ids, function (k) {
            var x = 236 + ids.indexOf(k) * 364, w = KIND[k], no = bad === k, on = pic === k || (name && !done[k]);
            return (no ? '<g class="shake-off">' : '') + button('data-xray="' + k + '"', done[k] ? w[0] : 'An x-ray. What is it?', (on || no ? '<rect x="' + (x - 164) + '" y="80" width="328" height="456" rx="18" fill="none" stroke="' + (no ? '#E0705F' : '#FFC93C') + '" stroke-width="' + (pic === k || no ? 24 : 16) + '"/>' : '') + box(x - 164, 80, 328, 456, 18, '#6F86C6', 5) + at(x + w[3], 308, 0, xray(k), w[2]) +
              (done[k] ? tag(x, 566, 292, k, '#BFEBD0') : '<rect x="' + (x - 146) + '" y="566" width="292" height="78" rx="39" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="4.5" stroke-dasharray="13 10"/>' + words(x, 624, 52, '?')) + (no ? '<g class="fall-off">' + tag(x, 566, 292, name, '#FBD5CF') + '</g>' : '')) + (no ? '</g>' : '');
          }) + (all() ? button('data-again="1"', 'Mix the names again', pill(600, 774, 380, 'Mix them again', WHITE)) : many(TRAY, function (k) {
            var x = 236 + TRAY.indexOf(k) * 364;
            return done[k] ? '<rect x="' + (x - 146) + '" y="736" width="292" height="78" rx="39" fill="#FFFFFF" fill-opacity=".45" stroke="#A4DCD5" stroke-width="4.5" stroke-dasharray="13 10"/>' : button('data-label="' + k + '" aria-pressed="' + (name === k) + '"', KIND[k][0], (name === k ? '<rect x="' + (x - 146) + '" y="736" width="292" height="78" rx="39" fill="none" stroke="#FFC93C" stroke-width="22"/>' : '') + tag(x, 736, 292, k, name === k ? '#FFE58F' : WHITE));
          }));
          if (focus && stuff.querySelector(focus)) stuff.querySelector(focus).focus({ preventScroll: true });
        }
        function press(g, key) {
          var d = g.dataset, back = function (q) { return key && '[' + q + ']'; };
          wait(); bad = '';
          if (d.again) { TRAY = TRAY[0] === 'robot' ? ['fish', 'robot', 'hand'] : ['robot', 'hand', 'fish']; done = {}; name = pic = ''; paint(back('data-label')); z.say('Mixed up again! Which name fits which x-ray?', 'happy'); return; }
          if (d.xray && done[d.xray]) { paint(back('data-xray="' + d.xray + '"')); z.say(KIND[d.xray][1].replace(/^Yes, it/, 'It'), 'smile'); return; }
          if (d.label) name = d.label; else pic = d.xray;
          if (!name || !pic) { paint(back(d.label ? 'data-label="' + name + '"' : 'data-xray="' + pic + '"')); z.say(name ? KIND[name][0] + '. Which x-ray shows that? Tap it.' : 'Look closely. What could that be? Tap a name.', 'thinking'); return; }
          var n = name, p = pic;
          if (n !== p) { bad = p; pic = ''; paint(back('data-xray="' + p + '"')); z.say(KIND[n][4][p], 'thinking'); wait(function () { bad = ''; paint(back('data-xray="' + p + '"')); }, 1500); return; }
          done[p] = true; name = pic = ''; paint(back('data-xray="' + p + '"'));
          z.say(KIND[p][1], p === 'robot' ? 'excited' : 'happy', undefined, all() ? [['teacher', 'You matched all three!', 'happy']] : undefined);
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },

    // Dr. Samira has the ear tips in her ears. Hold the other end on something and hear what is inside.
    listen: {
      title: 'The stethoscope', hello: 'I listen here, and you hold the round part. Tap one!',
      art: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 470) + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var WHO = z.patient || (z.age === '9-10' ? 'anya' : 'bao'), NAME = z.names[WHO], stuff = z.picture.querySelector('.zoom-stuff'), now = '', KIND = {
          grandma: [576, 548, 'Boom-boom', 'Boom-boom! That’s ' + NAME + '’s heart. It works all day and all night.', 'happy', 'Listen to ' + NAME + '’s heart'],
          clock: [812, 486, 'Tick-tock', 'Tick-tock! A clock has no heart. It has little wheels inside.', 'surprised', 'Listen to the clock'],
          teddy: [1040, 540, 'Poof', 'No heartbeat! Teddy is full of soft fluff!', 'excited', 'Listen to the teddy']
        }, ids = Object.keys(KIND);
        var ART = {
          grandma: function () { return at(576, 398, 0, thin(drawKid(WHO, { mood: now === 'grandma' ? 'happy' : 'smile', arms: 'down', mark: false }), 0.95), 1.3); },
          clock: function () { return line('M766 588l-18 38M858 588l18 38', 13) + dot(754, 384, 24, CORAL, 5) + dot(870, 384, 24, CORAL, 5) + line('M812 380v-20', 8) + dot(812, 492, 106, CORAL, 5) + dot(812, 492, 82, PAPER, 5) + many([0, 90, 180, 270], function (a) { return at(812, 492, a, line('M0 -68V-58', 6)); }) + line('M812 492V440M812 492L846 512', 8) + dot(812, 492, 8, INK, 0); },
          teddy: function () { return bear(1040, 626, 1.5); }
        };
        function paint(focus) {
          var k = KIND[now], x = k ? k[0] : 330, y = k ? k[1] : 770, tube = 'M232 672C232 ' + (k ? 890 : 800) + ' ' + (k ? x - 10 : 330) + ' ' + (k ? 890 : 830) + ' ' + x + ' ' + (y + 34);
          stuff.innerHTML = box(440, 624, 790, 40, 18, WHITE, 5) + box(470, 664, 760, 260, 0, STEEL, 5) + line('M470 760H1200', 5, STEEL_DARK) + line('M560 712H680M900 712H1020', 9, STEEL_DARK) +
            many(ids, function (id) { var b = { grandma: [450, 200, 230, 422], clock: [690, 340, 244, 284], teddy: [936, 340, 210, 284] }[id]; return button('data-hear="' + id + '" aria-pressed="' + (now === id) + '"', KIND[id][5], '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" fill="transparent"/>' + (id === 'grandma' ? clip('desk2', 0, 0, 1200, 622, ART.grandma()) : ART[id]())); }) +
            '<g class="front"><g transform="translate(232 850)">' + listener(2.5, k ? k[4] : 'smile') + '</g>' + line(tube, 25) + line(tube, 14, TEAL) + dot(x, y, 42, STEEL, 5) + dot(x, y, 26, WHITE, 4.5) +
            (k ? '<g class="sound">' + many([60, 82], function (r) { return line('M' + (x - r) + ' ' + (y - 24) + 'Q' + (x - r - 15) + ' ' + y + ' ' + (x - r) + ' ' + (y + 24) + 'M' + (x + r) + ' ' + (y - 24) + 'Q' + (x + r + 15) + ' ' + y + ' ' + (x + r) + ' ' + (y + 24), 7, CORAL); }) + '</g>' + sayBubble(260, 128, 320, k[2]) : '') + '</g>';
          if (focus) stuff.querySelector('[data-hear="' + focus + '"]').focus({ preventScroll: true });
        }
        function press(g, key) { now = g.dataset.hear; paint(key && now); z.say(KIND[now][3], KIND[now][4]); }
        paint();
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },

    // Show Luna every step on her teddy. The next step is lit up, and a wrong one says what comes first.
    teddy: {
      title: 'The teddy', hello: 'Show me on Teddy, please. What comes first?', who: 'luna', mood: 'worried',
      art: function () { return wall('#FBF4FC', '#EBDDF6', '#CDB8EC', 400) + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var did = {}, now = '', ORDER = ['cotton', 'needle', 'plaster'], stuff = z.picture.querySelector('.zoom-stuff'), TOOLS = { cotton: 'Cotton', needle: 'Injection', plaster: 'Band-aid' };
        var ART = {
          cotton: function (x, y, s) { return at(x, y, 0, shape('M-40 24C-66 22 -64 -10 -42 -12C-44 -40 -8 -48 4 -28C24 -46 56 -24 44 -4C64 6 54 30 34 26C22 42 -18 42 -40 24Z', WHITE, 4.5 / s) + line('M-20 2Q-12 -10 0 -4M14 8Q24 0 32 8', 3.4 / s, '#CFC8E6'), s); },
          needle: function (x, y, s, turn) { return at(x, y, turn || 0, line('M-66 0H-34', 4 / s) + box(-34, -13, 66, 26, 6, '#E8F5FE', 4.5 / s) + box(-28, -9, 32, 18, 3, SKY, 0) + line('M-16 -12V-4M-4 -12V-4M8 -12V-4', 3 / s) + line('M32 0H56', 9 / s) + box(54, -17, 11, 34, 4, PLUM, 4.5 / s), s); },
          plaster: function (x, y, s, turn) { return at(x, y, turn || 0, thin(plaster(96), 1.2 / s), s); }
        };
        function paint(focus) {
          if (z.steps) z.steps(ORDER.map(function (k) { return TOOLS[k]; }), ORDER.filter(function (k) { return did[k]; }).length);
          var mood = now === 'needle' ? 'surprised' : now === 'plaster' ? 'happy' : now === 'cotton' ? 'smile' : 'worried', next = ORDER.filter(function (k) { return !did[k]; })[0];
          stuff.innerHTML = '<g class="front">' + at(830, 256, 0, shape('M-250 -130Q-270 -170 -220 -168Q0 -200 220 -168Q270 -170 250 -130Q280 100 260 320H-260Q-280 100 -250 -130Z', WHITE, 5)) + at(830, 326, 0, thin(drawKid('luna', { mood: mood, arms: 'hold', mark: false }), 0.72), 1.95) + shape('M-20 566Q300 540 640 562T1220 556V700H-20Z', WHITE, 5) + flat('M-20 604Q300 580 640 600T1220 594V700H-20Z', '#C9B9F2') + line('M-20 604Q300 580 640 600T1220 594', 5) + bear(350, 600, 2.75, { plaster: did.plaster }) +
            (now === 'cotton' ? '<g class="wipe">' + ART.cotton(520, 414, 1.1) + '</g>' : now === 'needle' ? '<g class="poke">' + ART.needle(612, 412, 1.35, 0) + '</g>' : '') +
            box(60, 640, 1080, 290, 44, STEEL, 6) + box(88, 666, 1024, 290, 30, '#EEF2F8', 5) + '</g>' +
            many(ORDER, function (k) { var i = ORDER.indexOf(k), x = 260 + i * 340; return button('data-tool="' + k + '"', 'Step ' + (i + 1) + ', ' + TOOLS[k] + (did[k] ? ', done' : ''), '<rect x="' + (x - 150) + '" y="676" width="300" height="214" fill="transparent"/>' + (k === next ? '<g class="next-step">' + lit(x - 146, 682, 292, 200, 26) + '</g>' : '') + '<g' + (did[k] || k === next ? '' : ' opacity=".45"') + '>' + ART[k](x + 14, 766, { cotton: 1.45, needle: 1.35, plaster: 1.6 }[k], k === 'needle' ? -14 : k === 'plaster' ? -8 : 0) + '</g>' + (did[k] ? dot(x - 112, 716, 25, MINT, 5) + line('M' + (x - 123) + ' 717l8 9l15 -19', 6) : dot(x - 112, 716, 25, k === next ? YELLOW : WHITE, 5) + words(x - 112, 727, 32, i + 1)) + words(x, 864, 40, TOOLS[k])); });
          if (focus) stuff.querySelector('[data-tool="' + focus + '"]').focus({ preventScroll: true });
        }
        z.help(function () { z.say('Tap the yellow one. That comes next.', 'thinking'); var light = stuff.querySelector('.next-step'); if (light) { light.classList.remove('is-asking'); void light.getBoundingClientRect(); light.classList.add('is-asking'); } });
        function press(g, key) {
          var k = g.dataset.tool, next = ORDER.filter(function (x) { return !did[x]; })[0];
          if (next && !did[k] && k !== next) { // too early: say why, and show the right one again
            nope(z, g); z.say(next === 'cotton' ? (k === 'needle' ? 'Wait! First we clean the skin. Tap the cotton.' : 'The band-aid comes last. First we clean the skin with cotton.') : 'Not yet. Luna needs to see the injection too. Then nothing is a surprise.', 'thinking');
            var light = stuff.querySelector('.next-step'); light.classList.remove('is-asking'); void light.getBoundingClientRect(); light.classList.add('is-asking'); return;
          }
          now = k; did[k] = true; paint(key && k);
          if (k === 'cotton') z.say('That’s soft! It only cleans the skin. What’s next?', 'smile', 'luna');
          else if (k === 'needle') z.say('Oh. So that’s the part that pinches. And then?', 'surprised', 'luna');
          else z.say('Then it’s over, and Teddy gets a band-aid!', 'happy', 'luna');
          z.done(did.plaster && 'all', '', 'They showed Luna every step on her teddy, and the injection too.');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },

    // Doctors use bubbles so that children breathe slowly. A bubble grows on the wand, lets go and floats. Tap it and it pops.
    bubbles: {
      title: 'The bubbles', hello: 'Bubbles help us breathe slowly. Tap the wand and blow!',
      art: function () {
        return wall('#FBF4FC', '#EBDDF6', '#CDB8EC', 400) + '<g class="front">' + at(840, 256, 0, shape('M-250 -130Q-270 -170 -220 -168Q0 -200 220 -168Q270 -170 250 -130Q280 100 260 320H-260Q-280 100 -250 -130Z', WHITE, 5)) + '<g class="who"></g>' + shape('M400 640Q620 600 860 616T1220 606V920H400Z', '#D8CBF7', 5) + line('M470 690Q700 654 1000 662', 5, '#BBA8EA') + box(-20, 790, 560, 130, 0, '#F8D3E2', 5) + box(-40, 760, 610, 38, 19, WHITE, 5) + line('M200 850H330', 9, WHITE) + '</g>' +
          button('data-wand="1"', 'Blow a bubble', '<rect x="150" y="330" width="260" height="440" fill="transparent"/>' + at(280, 762, 0, thin(soap(), 0.72), 1.62)) + '<g class="air"></g><g class="front pops"></g>';
      },
      start: function (z) {
        var WHO = z.patient || { '9-10': 'tama', '11-12': 'finn' }[z.age] || 'luna', WAND = [280, 386], all = [], blown = 0, popped = 0, mood = '', growing = null, wait = 0, clock = 0, air = z.picture.querySelector('.air'), pops = z.picture.querySelector('.pops');
        function face(m) { if (m === mood) return; mood = m; z.picture.querySelector('.who').innerHTML = at(840, 350, 0, thin(drawKid(WHO, { mood: m, arms: WHO === 'tama' ? 'sling' : m === 'happy' ? 'cheer' : 'hold', mark: false }) + (WHO === 'tama' ? WEAR.cast() : ''), 0.72), 1.95); }
        function make(r, x, y) {
          var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), b = { el: g, r: r, x: x, y: y, vx: 0, vy: 0, seed: Math.random() * 9, age: 0 };
          g.setAttribute('class', 'air-bubble'); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', 'A bubble. Pop it'); g.innerHTML = bubble(r); g.of = b; air.appendChild(g); return b;
        }
        function blow() {
          if (growing) return;
          if (all.length > 11) { z.say('So many bubbles! Pop some first.', 'surprised'); return; }
          blown++; growing = make(46 + (blown * 37) % 42, WAND[0], WAND[1]); growing.small = 2 + blown % 2;
          z.say(blown === 1 ? 'Breathe in… and blow out slowly.' : blown === 4 ? 'Look at ' + z.names[WHO] + '. That helps to feel calm!' : blown % 2 ? 'In… and out. What a big one!' : 'Nice and slow. Now pop one!', blown === 4 ? 'happy' : 'smile');
          face(blown > 3 ? 'happy' : 'smile');
        }
        function pop(b, quiet) {
          if (all.indexOf(b) === -1) return;
          all.splice(all.indexOf(b), 1); b.el.remove();
          var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('transform', 'translate(' + b.x.toFixed(1) + ' ' + b.y.toFixed(1) + ')');
          g.innerHTML = '<g class="pop-drops">' + many(range(8), function (i) { return at(0, 0, i * 45, line('M0 ' + -b.r * 0.72 + 'V' + -b.r, 7, ['#8FD0F2', '#F9B9D6', '#A9E2D2', '#D8CBF7'][i % 4])); }) + '</g>'; pops.appendChild(g); g.addEventListener('animationend', function () { g.remove(); });
          if (!quiet) { popped++; if (popped % 5 === 0) z.say('Pop, pop, pop! That’s ' + popped + ' bubbles.', 'excited'); }
        }
        face('worried');
        loop(z, function (dt, calm) {
          clock += dt;
          if (growing) { // it swells on the wand first
            var g = growing; g.age += dt / (calm ? 0.05 : 1.15); var k = Math.min(1, g.age), e = 1 - Math.pow(1 - k, 2.2), s = 0.25 + 0.75 * e, w = Math.sin(clock * 13) * 0.045 * k;
            g.x = WAND[0] + g.r * s * 0.75 * e; g.y = WAND[1] - 10 * e;
            g.el.setAttribute('transform', 'translate(' + g.x.toFixed(1) + ' ' + g.y.toFixed(1) + ') scale(' + (s * (1 + w + 0.12 * (1 - k))).toFixed(3) + ' ' + (s * (1 - w)).toFixed(3) + ')');
            if (k === 1) { g.vx = 150; g.vy = -46; g.age = 0; all.push(g); wait = g.small; growing = null; }
          }
          if (wait > 0 && Math.floor(clock * 6) !== Math.floor((clock - dt) * 6)) { wait--; var b2 = make(15 + Math.random() * 13, WAND[0] + 20, WAND[1]); b2.vx = 190 + Math.random() * 90; b2.vy = -90 + Math.random() * 110; all.push(b2); }
          all.slice().forEach(function (b) {
            b.age += dt;
            b.vx += (Math.sin(clock * 0.7 + b.seed) * 30 - b.vx) * 0.75 * dt; b.vy += (Math.cos(clock * 0.9 + b.seed * 2) * 26 - 9 - b.vy) * 0.75 * dt; // slow air
            if (b.x < b.r + 30) b.vx += 160 * dt; if (b.x > 1170 - b.r) b.vx -= 160 * dt; if (b.y < b.r + 30) b.vy += 160 * dt; if (b.y > 700 - b.r) b.vy -= 160 * dt;
            all.forEach(function (o) { var dx = b.x - o.x, dy = b.y - o.y, d = Math.hypot(dx, dy) || 1, near_ = b.r + o.r + 4 - d; if (o !== b && near_ > 0) { b.vx += dx / d * near_ * 9 * dt; b.vy += dy / d * near_ * 9 * dt; } }); // they push each other softly
            if (!calm) { b.x += b.vx * dt; b.y += b.vy * dt; } else if (b.age <= dt * 1.5) { b.x = 180 + Math.random() * 840; b.y = 120 + Math.random() * 380; }
            b.x = Math.max(b.r + 8, Math.min(1192 - b.r, b.x)); b.y = Math.max(b.r + 8, Math.min(760 - b.r, b.y));
            var w = calm ? 0 : Math.sin(clock * 5 + b.seed) * 0.035 * Math.max(0.5, 2.4 - b.age);
            b.el.setAttribute('transform', 'translate(' + b.x.toFixed(1) + ' ' + b.y.toFixed(1) + ') scale(' + (1 + w).toFixed(3) + ' ' + (1 - w).toFixed(3) + ')');
            if (b.age > 26) pop(b, true);
          });
        });
        z.on('pointerdown', function (e) { var g = e.target.closest('.air-bubble'); if (g) pop(g.of); });
        z.on('click', function (e) { if (e.target.closest('[data-wand]')) blow(); else { var g = e.target.closest('.air-bubble'); if (g) pop(g.of); } });
        z.on('keydown', function (e) { var g = e.target.closest('.air-bubble, [data-wand]'); if (!g || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); if (g.of) { pop(g.of); z.picture.querySelector('[data-wand]').focus({ preventScroll: true }); } else blow(); });
      }
    },

    // Fly the rescue helicopter. Two children need help, one after the other: a rope brings the child up,
    // and on the roof Dr. Samira comes out with a wheelchair. After that, fly anywhere.
    copter: {
      title: 'The rescue helicopter', hello: 'Finn fell on the mountain. Tap Finn to fly there!',
      art: function () { // drawn like the fish tank: soft round shapes, and everything that can move does move
        function win(x, id) { return shape(arch(x), GLASS, 5) + '<g class="' + id + '"></g>' + '<g class="' + id + '-curtain">' + flat('M' + (x + 3) + ' 832V790Q' + (x + 4) + ' 750 ' + (x + 44) + ' 747Q' + (x + 34) + ' 796 ' + (x + 3) + ' 832ZM' + (x + 101) + ' 832V790Q' + (x + 100) + ' 750 ' + (x + 60) + ' 747Q' + (x + 70) + ' 796 ' + (x + 101) + ' 832Z', '#FBD3DF') + '</g>' + shape(arch(x), 'none', 5) + box(x - 10, 830, 124, 18, 9, WHITE, 5); }
        return box(0, 0, 1200, 900, 0, '#A9DDF7', 0) + flat('M0 150Q220 100 460 160T900 150T1200 180V900H0Z', '#C3E8FA') + flat('M0 320Q260 260 520 330T1200 330V900H0Z', '#DDF2FA') + flat('M0 470Q300 400 620 470T1200 460V900H0Z', '#FDEFE0') +
          '<g class="zoom-tap" data-sky="1" role="button" tabindex="0" aria-label="Fly around in the sky"><rect width="1200" height="900" fill="transparent"/></g><g class="front">' +
          '<g transform="translate(1040 130)"><g class="sun-rays">' + many(range(10), function (n) { return at(0, 0, n * 36, shape('M-9 -72Q0 -104 9 -72Q0 -66 -9 -72Z', '#FFD35E', 0.1)); }) + '</g></g>' + dot(1040, 130, 56, YELLOW, 5) + flat('M1000 146Q1010 178 1044 178Q1078 176 1088 140Q1066 166 1036 164Q1014 162 1000 146Z', '#FFC94A') +
          '<g class="far-clouds">' + fluff(180, 128, 0.72) + '</g>' +
          // far away: soft mountains and round hills
          flat('M400 620Q470 430 540 470Q590 380 660 452Q730 520 800 470Q880 400 940 480Q1010 550 1200 520V700H400Z', '#D8D3F0') + flat('M540 470Q590 380 660 452Q636 470 616 450Q590 478 570 458Q556 474 540 470ZM800 470Q880 400 940 480Q914 482 898 464Q872 484 852 464Q826 480 800 470Z', '#F4F2FC') +
          flat('M380 660Q520 540 700 590T1000 570T1220 570V900H380Z', '#A8DDB4') + flat('M480 660Q640 590 800 622T1220 610V900H480Z', '#8ACF9E') +
          // the mountain: three colours of rock, thick snow, and grass that climbs up
          shape('M-60 900V640Q-10 600 30 574Q66 548 84 520Q104 464 176 462H312Q372 464 390 524Q404 566 436 580Q492 560 520 606Q548 668 640 760V900Z', '#B7A6E0', 5) +
          flat('M-58 640Q-10 602 32 576Q68 550 88 526Q150 590 120 690Q100 780 130 900H-58Z', '#9C8ACB') + flat('M300 540Q360 600 350 690Q346 760 390 830L620 800Q560 700 518 608Q492 564 436 584Q400 570 388 528Q340 560 300 540Z', '#CDBDEE') + flat('M436 584Q492 564 518 608Q540 660 600 724Q520 700 500 650Q470 620 436 584Z', '#DFD3F6') +
          many([[176, 640, 0.9], [60, 690, 0.8]], function (r) { return at(r[0], r[1], 0, flat('M-26 10Q-20 -14 4 -14Q26 -10 30 10Q4 20 -26 10Z', '#A796D6'), r[2]); }) +
          shape('M82 526Q104 464 176 462H312Q372 464 390 524Q394 552 372 556Q352 556 346 536Q334 590 304 590Q276 588 272 550Q260 616 224 618Q190 614 188 562Q176 584 154 580Q136 574 136 554Q120 576 98 566Q78 552 82 526Z', '#FFFFFF', 5) + flat('M85 528Q92 502 112 484Q120 520 146 532Q180 526 190 548Q214 560 238 546Q258 526 276 542Q300 556 322 538Q340 518 352 530Q374 540 388 526Q392 550 372 553Q354 552 347 526Q334 587 304 587Q279 585 273 538Q258 613 224 615Q193 611 189 552Q175 581 154 577Q139 571 137 544Q119 573 98 563Q82 550 85 528Z', '#D6E6FA') +
          // the waterfall comes out of the rock and runs into the lake
          shape('M318 670Q318 634 350 634Q382 634 384 672Q360 682 318 670Z', '#7E6DB2', 5) + '<clipPath id="fall-in"><path d="M326 666Q350 654 376 668Q372 740 392 836H318Q330 740 326 666Z"/></clipPath>' + shape('M326 666Q350 654 376 668Q372 740 392 836H318Q330 740 326 666Z', '#8FD3F5', 5) + '<g clip-path="url(#fall-in)" class="falling"></g>' +
          flat('M-10 742Q40 706 92 742Q150 716 206 762Q260 740 312 780V840H-10Z', '#7CC792') + flat('M396 800Q440 756 496 782Q548 760 640 800V850H396Z', '#7CC792') + flat('M0 800Q140 768 316 800L300 850H0ZM394 806Q500 788 640 816V900H394Z', '#A5DFAE') +
          // the lake
          shape('M22 846Q34 806 170 808Q300 798 404 812Q528 814 536 852Q546 910 470 940H60Q8 900 22 846Z', '#74C6EE', 5) + flat('M40 846Q60 822 176 822Q300 814 400 826Q500 828 518 850Q400 836 280 842Q140 842 40 846Z', '#A8DFF7') + '<g class="ripples"></g></g>' +
          // the hospital
          '<g class="front">' + shape('M560 940V700Q560 664 596 664H1260V940Z', '#FCD9C8', 5) + flat('M563 716V702Q564 667 597 667H1200V700Q900 726 563 716Z', '#F6C3AE') + win(604, 'bed-0') + win(748, 'bed-1') + dot(1016, 800, 72, WHITE, 5) + flat('M950 824Q980 866 1024 869Q1068 864 1084 822Q1050 852 1012 850Q976 846 950 824Z', '#EDE6F6') + '<g transform="translate(1016 806)"><g class="big-heart">' + at(0, 0, 0, thin(heartShape(CORAL), 0.5), 2.5) + '</g></g>' +
          '</g><g class="cloud-near front"></g><g class="place-a"></g><g class="front">' + shape('M552 640H1240V676H552Q534 676 534 658Q534 640 552 640Z', WHITE, 5) + flat('M540 664Q560 668 600 666H1200V673H553Q543 672 540 664Z', '#E3DDF0') + '</g><g class="place-b"></g><g class="front fly"></g><g class="front people"></g>' +
          // the round lift house on the roof, where the doctor comes out
          '<g class="front">' + shape('M1070 646V572Q1072 494 1154 490Q1236 494 1240 572V646Z', '#8FD3D6', 5) + flat('M1073 643V574Q1076 516 1124 500Q1096 536 1098 643Z', '#73BFC4') + shape('M1108 644V588Q1110 546 1146 544Q1182 546 1184 588V644Z', GLASS, 5) + line('M1146 546V644', 4.5) + line('M1122 612V588Q1124 574 1132 568', 5, WHITE) + '</g><g class="front wind"></g><g class="front reeds"></g>';
      },
      start: function (z) {
        var CHILDREN = [{ who: z.age === '11-12' ? 'kai' : 'finn', x: 242, y: 466 }, { who: 'zuri', x: 262, y: 838, boat: true }], ROOF = [738, 646], S = 0.9;
        var p = { x: ROOF[0], y: ROOF[1], vx: 0, vy: 0, tilt: 0, spin: 0, turn: 0, face: 1, want: 1 }, goal = null, turnOf = 0, rider = '', busy = null, clock = 0;
        function q(c) { return z.picture.querySelector(c); }
        var a = q('.place-a'), b = q('.place-b'), fly = q('.fly'), people = q('.people'), wind = q('.wind');
        function near_(a, b) { return Math.max(0, 1 - Math.abs(a - b)); }
        // What moves by itself. t = seconds
        function alive(t) {
          q('.sun-rays').setAttribute('transform', 'rotate(' + (t * 5 % 360).toFixed(1) + ')');
          q('.big-heart').setAttribute('transform', 'scale(' + (1 + near_(t * 1.1 % 1 * 4, 1) * 0.07).toFixed(3) + ')');
          q('.falling').innerHTML = many(range(9), function (n) { var y = 640 + (n * 26 + t * 120) % 230, x = 334 + n * 23 % 40; return line('M' + x + ' ' + y.toFixed(1) + 'q' + (n % 2 ? 3 : -3) + ' 12 0 26', 6, n % 3 ? '#C9ECFC' : WHITE); });
          q('.ripples').innerHTML = many(range(5), function (n) { var k = (t * 0.55 + n / 5) % 1; return '<ellipse cx="' + (355 + (n % 3 - 1) * 22) + '" cy="' + (836 + n % 2 * 4) + '" rx="' + (12 + k * 26).toFixed(1) + '" ry="' + (8 + k * 6).toFixed(1) + '" fill="#FFFFFF" opacity="' + (0.95 - k * 0.95).toFixed(2) + '"/>'; }) + many([[90, 866], [180, 888], [470, 884], [420, 862]], function (w, n) { var d = Math.sin(t * 1.2 + n * 1.7) * 12; return line('M' + (w[0] + d).toFixed(1) + ' ' + w[1] + 'q14 -7 28 0t28 0', 5, '#C9ECFC'); });
          q('.reeds').innerHTML = many([[14, 906, 92, 0], [38, 910, 122, 2], [62, 912, 80, 4]], function (g) { var bend = Math.sin(t * 1.3 + g[3]) * 9, tx = g[0] + bend, ty = g[1] - g[2], d = 'M' + g[0] + ' ' + g[1] + 'Q' + g[0] + ' ' + (g[1] - g[2] * 0.6) + ' ' + tx.toFixed(1) + ' ' + ty; return line(d, 11) + line(d, 4, '#5FB57C') + at(tx, ty, bend, shape('M0 6C-12 -8 -8 -30 0 -40C8 -30 12 -8 0 6Z', '#8FD8A6', 4)); });
        }
        function name(k) { return { finn: 'Finn', kai: 'Adam', zuri: 'Zuri' }[k]; }
        function kid(k, mood, arms, size) { return thin(drawKid(k, { mood: mood, arms: arms, mark: false }), 1.45).replace(/<ellipse[^>]*opacity="\.13"\/>/, '').replace(/^/, '<g transform="scale(' + size + ')">') + '</g>'; }
        function face(k, size) { return at(0, 0, 0, thin(drawKid(k, { mood: 'happy', place: 'face', mark: false }), 1.7), size); }
        function ease(k) { k = Math.max(0, Math.min(1, k)); return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
        function part(from, long) { return ease((busy.t - from) / long); }
        function boat() { return shape('M-96 -34Q0 -22 96 -34Q90 -4 62 8Q0 20 -62 8Q-90 -4 -96 -34Z', CORAL, 4) + line('M-84 -23Q0 -12 84 -23', 5, '#FFE3DC'); }
        function waiting() { // the child who needs help, with a name and a light behind
          var c = CHILDREN[turnOf];
          a.innerHTML = c && !rider && !busy ? button('data-go="child"', 'Fly to ' + name(c.who), '<g class="next-step"><circle cx="' + c.x + '" cy="' + (c.y - 92) + '" r="104" fill="#FFF0A8" opacity=".85"/></g><g transform="translate(' + c.x + ' ' + (c.y - 102) + ')">' + kid(c.who, 'worried', 'wave', 0.5) + '</g>' + (c.boat ? '<g transform="translate(' + c.x + ' ' + c.y + ')">' + boat() + '</g>' : '') + at(c.x + 84, c.y - 150, 0, box(-46, -24, 92, 48, 24, PAPER, 4.5) + words(0, 10, 29, name(c.who)))) : c && c.boat ? '<g class="front" transform="translate(' + c.x + ' ' + c.y + ')">' + boat() + '</g>' : turnOf > 1 ? '<g class="front" transform="translate(262 838)">' + boat() + '</g>' : '';
        }
        function pad() {
          b.innerHTML = button('data-go="roof"', 'Land on the roof of the hospital', (rider && !busy ? '<g class="next-step"><ellipse cx="' + ROOF[0] + '" cy="650" rx="196" ry="42" fill="#FFF0A8" stroke="' + YELLOW + '" stroke-width="8"/></g>' : '<ellipse cx="' + ROOF[0] + '" cy="650" rx="170" ry="34" fill="transparent"/>') + '<ellipse cx="' + ROOF[0] + '" cy="652" rx="150" ry="17" fill="' + AQUA + '" stroke="' + INK + '" stroke-width="5"/><ellipse cx="' + ROOF[0] + '" cy="652" rx="122" ry="11" fill="none" stroke="#FFFFFF" stroke-width="4"/>' + at(ROOF[0], 652, 0, '<g transform="scale(1 .36)">' + line('M-20 -22V22M20 -22V22M-20 0H20', 10, WHITE) + '</g>')) + '<ellipse class="under front" cx="0" cy="653" rx="130" ry="15" fill="' + INK + '" opacity="0"/>';
        }
        function body() { fly.innerHTML = '<g class="rope"></g><g class="copter">' + thin(copter({ rider: rider ? '<clipPath id="copter-seat"><rect x="-10" y="-128" width="56" height="46" rx="12"/></clipPath><g clip-path="url(#copter-seat)">' + at(18, -98, 0, face(rider, 0.26)) + '</g>' : '' }), 1.05) + '</g>'; }
        function paint() { waiting(); pad(); body(); }
        q('.cloud-near').innerHTML = fluff(620, 236, 1.1);
        function go(x, y, land) { goal = { x: x, y: y, land: land }; }
        // THE ROPE: it comes down, the child holds on, and both go up into the helicopter
        function lift(dt) {
          var c = CHILDREN[turnOf], t = busy.t, foot = p.y - 30 * S, top = c.y - 102, down = part(0.2, 1.1), up = part(1.9, 1.7), swing = Math.sin(clock * 2.6) * 5 * (1 - up) * (t > 1.9 ? 1 : 0.4), size = 0.5 * (1 - 0.35 * ease((t - 3.1) / 0.5)), y = top + (foot - 20 - top) * up, end = t < 1.9 ? foot + (top - 26 - foot) * down : y - 26;
          var held = t > 1.5;
          q('.rope').innerHTML = (t < 3.6 ? line('M' + p.x + ' ' + foot + 'Q' + (p.x + swing) + ' ' + (foot + end) / 2 + ' ' + (p.x + swing) + ' ' + end, 8) + line('M' + p.x + ' ' + foot + 'Q' + (p.x + swing) + ' ' + (foot + end) / 2 + ' ' + (p.x + swing) + ' ' + end, 3, YELLOW) + (held ? '' : '<circle cx="' + (p.x + swing) + '" cy="' + (end + 14) + '" r="15" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="' + (p.x + swing) + '" cy="' + (end + 14) + '" r="15" fill="none" stroke="' + YELLOW + '" stroke-width="5"/>') +
            '<g transform="translate(' + (held ? p.x + swing : c.x).toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (held ? swing * 1.2 : 0).toFixed(1) + ')" opacity="' + (1 - ease((t - 3.3) / 0.3)).toFixed(2) + '">' + kid(c.who, held ? 'happy' : 'surprised', held ? 'cheer' : 'wave', size) + (held ? line('M' + -36 * size + ' ' + 96 * size + 'Q0 ' + 112 * size + ' ' + 36 * size + ' ' + 96 * size, 12) + line('M' + -36 * size + ' ' + 96 * size + 'Q0 ' + 112 * size + ' ' + 36 * size + ' ' + 96 * size, 5, YELLOW) : '') + '</g>' : '') + (c.boat ? '<g transform="translate(' + c.x + ' ' + c.y + ')">' + boat() + '</g>' : '');
          if (t > 3.7) { rider = c.who; busy = null; paint(); z.say(name(c.who) + ' is safe inside. Now tap the hospital roof!', 'happy'); }
        }
        // ON THE ROOF: Dr. Samira brings a wheelchair, the child hops out and sits down, and they go inside together
        function meet() {
          var c = CHILDREN[turnOf], t = busy.t, came = part(0.7, 1.9), left = part(6.1, 2.1), chair = 1112 - (1112 - 920) * came + (1112 - 920) * left, doc = chair + 100, walks = (came > 0 && came < 1) || (left > 0 && left < 1), step = walks ? Math.abs(Math.sin(clock * 9)) * 6 : 0;
          var out = ease((t - 2.7) / 0.8), sit = ease((t - 4) / 0.7), seated = t > 4.7, hop = Math.sin(Math.min(1, Math.max(0, (t - 2.7) / 0.8)) * Math.PI) * 34 + Math.sin(Math.min(1, Math.max(0, (t - 4) / 0.7)) * Math.PI) * 40;
          var inChair = '<g transform="translate(-4 -98)">' + kid(c.who, 'happy', left > 0 ? 'wave' : 'down', 0.42) + '</g>';
          people.innerHTML = (t > 0.6 ? shadow(chair + 4, 652, 58) + '<g transform="translate(' + doc.toFixed(1) + ' ' + (648 - step).toFixed(1) + ') rotate(' + (walks ? Math.sin(clock * 9) * 3 : 0).toFixed(1) + ')">' + teacher(0.6, seated ? 'happy' : 'smile') + '</g><g transform="translate(' + chair.toFixed(1) + ' 650)">' + wheelchair(seated ? inChair : '') + '</g>' : '') +
            (t > 2.7 && !seated ? '<g transform="translate(' + (756 + 80 * out + 80 * sit).toFixed(1) + ' ' + (560 - 14 * out - hop + 6 * sit).toFixed(1) + ')">' + kid(c.who, 'smile', out < 1 ? 'cheer' : 'down', 0.3 + 0.17 * out - 0.05 * sit) + '</g>' : '');
          q('.wheel-big') && many([].slice.call(people.querySelectorAll('.wheel-big')), function (w) { w.setAttribute('transform', 'translate(14 -28) rotate(' + (chair * 2.1).toFixed(0) + ')'); return ''; });
          if (rider && t > 2.7) { rider = ''; body(); }
          if (!busy.b && t > 3.4) { busy.b = 1; z.say('Hello, ' + name(c.who) + '. Sit down here. I’ll look after you.', 'smile'); }
          if (!busy.c && t > 6) { busy.c = 1; z.say('Thank you for coming so fast!', 'happy', c.who); }
          if (t > 8.4) {
            people.innerHTML = ''; var x = 604 + turnOf * 144; q('.bed-' + turnOf + '-curtain').innerHTML = '';
            q('.bed-' + turnOf).innerHTML = '<clipPath id="bed-in-' + turnOf + '"><path d="' + arch(x) + '"/></clipPath><g clip-path="url(#bed-in-' + turnOf + ')">' + box(x, 744, 104, 92, 0, '#FFF3C4', 0) + '<g transform="translate(' + (x + 50) + ' 798)">' + kid(c.who, 'happy', 'wave', 0.33) + '</g></g>';
            turnOf++; busy = null; paint();
            z.say(turnOf === 1 ? 'Look, ' + name(CHILDREN[0].who) + ' is waving from the window! Oh no, Zuri’s boat is stuck. Tap Zuri!' : 'You saved them both! Now you can fly anywhere you like.', turnOf === 1 ? 'surprised' : 'excited');
          }
        }
        function arrive(land) {
          if (land === 'child') { busy = { run: lift, t: 0 }; waiting(); z.say('Hold on tight, ' + name(CHILDREN[turnOf].who) + '! Here comes the rope.', 'happy'); }
          else if (rider) { busy = { run: meet, t: 0 }; pad(); z.say('We landed! Dr. Samira is coming with a wheelchair.', 'happy'); }
          else if (CHILDREN[turnOf]) z.say('We’re on the roof. ' + name(CHILDREN[turnOf].who) + ' is still waiting!', 'smile');
        }
        if (z.age === '11-12') z.say('Adam fell on the mountain. Tap Adam to fly there!', 'smile');
        paint(); alive(0);
        loop(z, function (dt, calm) {
          clock += dt; if (!calm) alive(clock);
          var ax = 0, ay = 0, onRoof = !goal && Math.abs(p.y - ROOF[1]) < 3 && Math.abs(p.x - ROOF[0]) < 3, hover = busy && busy.run === lift;
          if (goal) {
            var gx = goal.x, gy = goal.y, off = Math.abs(gx - p.x);
            if (goal.land === 'roof' && off > 26) gy = 470; // fly above it first, then come down
            else if (goal.land === 'child' && p.x > 470 && p.y > 470) gy = Math.min(gy, 460); // away from the roof first
            else if (!goal.land) gy = Math.min(gy, p.x > 470 || gx > 470 ? 560 : 640);
            ax = (gx - p.x) * 3.2 - p.vx * 2.9; ay = (gy - p.y) * 4 - p.vy * 3.6;
            var most = 620, long = Math.hypot(ax, ay); if (long > most) { ax *= most / long; ay *= most / long; }
            if (goal.land && Math.hypot(goal.x - p.x, goal.y - p.y) < 5 && Math.hypot(p.vx, p.vy) < 26) { p.x = goal.x; p.y = goal.y; p.vx = p.vy = ax = ay = 0; var l = goal.land; goal = null; arrive(l); }
          }
          p.vx += ax * dt; p.vy += ay * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          p.tilt += ((goal ? Math.max(-15, Math.min(15, p.vx * 0.035 + ax * 0.016)) : 0) - p.tilt) * Math.min(1, 7 * dt);
          if (goal && Math.abs(goal.x - p.x) > 40) p.want = goal.x > p.x ? -1 : 1; p.face += (p.want - p.face) * Math.min(1, 5 * dt);
          p.spin += ((onRoof && !goal ? (calm ? 0 : 0.1) : 1) - p.spin) * Math.min(1, 1.8 * dt); p.turn += dt * 26 * p.spin;
          var ship = q('.copter'), bob = !onRoof && !calm && (!goal || !goal.land) ? Math.sin(clock * 2.4) * 4 : 0, wide = Math.abs(p.face) < 0.12 ? 0.12 * p.want : p.face;
          if (busy) { busy.t += dt; busy.run(dt); ship = q('.copter'); }
          ship.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + (p.y + bob).toFixed(1) + ') rotate(' + p.tilt.toFixed(2) + ' 0 -90) scale(' + (S * wide).toFixed(3) + ' ' + S + ')');
          var up = Math.max(0, (ROOF[1] - p.y) / 260), under = q('.under'); under.setAttribute('cx', Math.max(650, Math.min(1000, p.x)).toFixed(1)); under.setAttribute('opacity', p.x > 600 && p.y < 660 ? Math.max(0, 0.14 - up * 0.14).toFixed(2) : 0);
          if (!calm) {
            ship.querySelector('.rotor-top').setAttribute('transform', 'translate(0 -164) scale(' + (0.2 + 0.8 * Math.abs(Math.cos(p.turn))).toFixed(3) + ' 1)'); ship.querySelector('.rotor-blur').setAttribute('opacity', (p.spin * 0.5).toFixed(2)); ship.querySelector('.rotor-tail').setAttribute('transform', 'translate(196 -112) rotate(' + (p.turn * 57 % 360).toFixed(1) + ')');
            q('.cloud-near').setAttribute('transform', 'translate(' + (Math.sin(clock * 0.14) * 70).toFixed(1) + ' 0)'); q('.far-clouds').setAttribute('transform', 'translate(' + (Math.sin(clock * 0.09 + 1) * 50).toFixed(1) + ' 0)');
            // the wind of the rotor: snow on the mountain, rings on the lake
            wind.innerHTML = hover ? many(range(6), function (i) { var k = (clock * 0.8 + i / 6) % 1, c = CHILDREN[turnOf] || CHILDREN[0], side = i % 2 ? 1 : -1; return c.boat ? '<ellipse cx="' + c.x + '" cy="' + (c.y + 12) + '" rx="' + (90 + k * 120).toFixed(0) + '" ry="' + (14 + k * 24).toFixed(0) + '" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="' + ((1 - k) * 0.6).toFixed(2) + '"/>' : '<circle cx="' + (c.x + side * (40 + k * 130)).toFixed(0) + '" cy="' + (c.y - 6 - Math.sin(k * 3) * 26 - i * 3).toFixed(0) + '" r="' + (6 + k * 12).toFixed(0) + '" fill="#FFFFFF" opacity="' + (1 - k).toFixed(2) + '"/>'; }) : '';
            if (!busy && !rider && CHILDREN[turnOf] && CHILDREN[turnOf].boat && a.firstChild) a.firstChild.setAttribute('transform', 'translate(0 ' + (Math.sin(clock * 1.8) * 4).toFixed(1) + ')');
          }
        });
        function press(g, at_) {
          if (busy) return; // first let them finish
          var c = CHILDREN[turnOf];
          if (g.dataset.go === 'child') { go(c.x, c.y - 246, 'child'); z.say('Here we go! We’re coming, ' + name(c.who) + '.', 'happy'); }
          else if (g.dataset.go === 'roof') go(ROOF[0], ROOF[1], 'roof');
          else { go(Math.max(170, Math.min(1010, at_.x)), Math.max(180, Math.min(640, at_.y + 80)), ''); if (c && !p.told) { p.told = true; z.say(rider ? 'Wheee! ' + name(rider) + ' needs a doctor. Tap the roof.' : 'Wheee! Don’t forget ' + name(c.who) + '.', 'smile'); } }
        }
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g, near(e, z.picture)); });
        z.keys(function (g) { var n = press.n = (press.n || 0) + 1; press(g, { x: 240 + (n * 311) % 720, y: 180 + (n * 97) % 220 }); });
      }
    },

    // Three children and three places. Ask first, then decide.
    queue: {
      title: 'The board', hello: 'They can tell you how they feel.',
      art: function () { return wall('#FFFAEC', '#FBEBC8', '#F6D594', 600) + line('M240 -10V40M960 -10V40', 16) + line('M240 -10V40M960 -10V40', 7, STEEL) + box(40, 30, 1120, 454, 50, '#A9DDD8', 6) + box(70, 60, 1060, 394, 30, '#EAF7F5', 5) + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var OLD = z.age === '9-10', TOP = OLD ? 'yara' : 'malik', KIDS = OLD ? { mika: ['My ear hurts a bit, and I’m a little cold. But I can wait.', 'worried'], yara: ['My foot really hurts. I can’t stand on it.', 'worried'], bao: ['I’ve waited the longest! I only need a new band-aid.', 'bored'] } : { finn: ['I came first! I’m here for a check-up. I feel great.', 'smile'], noor: ['I scratched my knee. It stings a bit.', 'thinking'], malik: ['I can’t… breathe… very well.', 'worried'] };
        var ids = Object.keys(KIDS), slots = z.explain ? ids.slice() : [null, null, null], now = '', heard = {}, bad = -1, wrong = false, wait = later(z), stuff = z.picture.querySelector('.zoom-stuff');
        function name(k) { return z.names[k]; }
        function all() { return ids.every(function (k) { return heard[k]; }); }
        // Why this patient doesn't belong in this place. Nothing means that it's fine.
        function why(k, i) {
          if (OLD) {
            if (k === 'yara' && i) return 'Yara can’t stand on her foot. Can she wait that long?';
            if (k === 'mika' && !i) return 'Mika said that her ear only hurts a bit. Who is in more pain?';
            if (k === 'bao' && !i) return 'Bao has waited a long time, but he only needs a band-aid. Who needs help sooner?';
            return '';
          }
          if (k === 'malik' && i) return 'Malik can’t breathe well. He can’t wait! Which number is the first one?';
          if (k === 'noor' && i !== 1) return i ? 'Finn feels great, but Noor’s knee stings. So Noor comes before Finn.' : 'Noor’s knee stings, but she can wait a little. Who can’t breathe well?';
          if (k === 'finn' && i !== 2) return i ? 'Finn feels great, so he can wait. Who has a knee that stings?' : 'Finn feels great, so he can wait. Who can’t breathe well?';
          return '';
        }
        function mood(k) { return k === TOP ? (slots[0] === TOP ? 'smile' : 'worried') : KIDS[k][1]; }
        function head(k, x, y, s) { return at(x, y, 0, thin(drawKid(k, { mood: mood(k), place: 'face', mark: false }), 1.05), s); }
        function paint(focus) {
          stuff.innerHTML = many([0, 1, 2], function (i) {
            var x = 260 + i * 340, no = bad === i, k = no ? now : slots[i];
            return (no ? '<g class="shake-off">' : '') + button('data-slot="' + i + '"', 'Place ' + (i + 1) + (k ? ', ' + name(k) : ', empty'), '<rect x="' + (x - 146) + '" y="88" width="292" height="354" rx="26" fill="' + (no ? '#FBD5CF' : k ? (i ? WHITE : '#FFF3C4') : now && all() ? '#FFF6D6' : WHITE) + '" stroke="' + (bad === i ? '#E0705F' : now && !k && all() ? '#FFC93C' : INK) + '" stroke-width="' + (bad === i || (now && !k && all()) ? 9 : 5) + '"/>' + (no ? dot(x, 265, 82, WHITE, 5) + words(x, 303, 108, i + 1) + '<g class="fall-off">' + head(k, x, 262, 0.92) + '</g>' : k ? head(k, x, 262, 0.92) + words(x, 420, 38, name(k)) : dot(x, 265, 82, ['#FFE58F', '#F9D0DD', '#CFE0FA'][i], 5) + words(x, 303, 108, i + 1)) + (k && !no ? dot(x - 112, 122, 34, YELLOW, 5) + words(x - 112, 136, 40, i + 1) : '')) + (no ? '</g>' : '');
          }) + (z.explain ? '' : many(ids, function (k) {
            var x = 260 + ids.indexOf(k) * 340, placed = slots.indexOf(k) !== -1;
            return button('data-kid="' + k + '" aria-pressed="' + (now === k) + '"', name(k) + (heard[k] ? '' : ', tap to ask'), (function () { var c = ids.indexOf(k), art = shape('M' + (x - 130) + ' 940V640Q' + (x - 130) + ' 590 ' + (x - 80) + ' 590H' + (x + 80) + 'Q' + (x + 130) + ' 590 ' + (x + 130) + ' 640V940Z', now === k ? '#FFF0A8' : ['#F7B4AC', '#FFD98A', '#B4CBF5'][c], 5) + (now === k ? '<path d="M' + (x - 130) + ' 940V640Q' + (x - 130) + ' 590 ' + (x - 80) + ' 590H' + (x + 80) + 'Q' + (x + 130) + ' 590 ' + (x + 130) + ' 640V940Z" fill="none" stroke="' + YELLOW + '" stroke-width="12"/>' : ''); return art + at(x, 664, 0, thin(drawKid(k, { mood: mood(k), arms: k === 'finn' ? 'down' : 'hold', mark: false }), 0.95), 1.08) + (placed ? dot(x + 104, 836, 27, YELLOW, 5) + words(x + 104, 848, 34, slots.indexOf(k) + 1) : ''); })() + box(x - 84, 830, 168, 56, 28, PAPER, 5) + words(x, 871, 38, name(k)) + (heard[k] ? '' : box(x + 76, 506, 88, 62, 26, WHITE, 5) + many([-20, 0, 20], function (d) { return dot(x + 120 + d, 537, 6, INK, 0); })));
          }));
          if (focus && stuff.querySelector(focus)) stuff.querySelector(focus).focus({ preventScroll: true });
        }
        z.help(function () { var left = ids.some(function (k) { return !heard[k]; }); z.say(left ? 'Listen to all three first. Tap the ones with the dots.' : 'Who needs help the most? Tap that patient, and then tap number 1.', 'thinking'); });
        function finish() {
          if (slots.indexOf(null) !== -1) { z.done(null); return false; }
          var ok = slots[0] === TOP;
          z.room({ things: { board: { order: slots.slice() } } });
          z.done(ok && !wrong ? 'first' : 'late', TOP, 'The order on the list is ' + slots.map(name).join(', ') + '.', !ok);
          if (OLD) z.say(ok ? 'Me first? Thank you!' : 'Do I have to wait? It really hurts.', ok ? 'smile' : 'worried', TOP); else if (ok) z.say('Thank… you.', 'smile', 'malik'); else z.say('It’s okay… I can… wait.', 'worried', 'malik');
          return true;
        }
        function press(g, key) {
          wait(); bad = -1; // a quick second tap: nobody is still falling off the board
          if (g.dataset.kid) { now = g.dataset.kid; var had_ = all(); heard[now] = true; paint(key && '[data-kid="' + now + '"]');
            z.say(KIDS[now][0], KIDS[now][1], now, all() ? [['teacher', had_ ? 'Which number is right for ' + name(now) + '? Tap it.' : 'Now you know all three. Who needs help the most?', 'thinking']] : undefined); return; }
          var i = +g.dataset.slot, had = slots[i];
          if (!now) { if (had) { slots[i] = null; paint(key && '[data-slot="' + i + '"]'); finish(); z.say(name(had) + ' is off the list. What’s the right place?', 'thinking'); } else z.say(all() ? 'Tap a patient first. Then tap a number.' : 'Listen to the patients first. Tap one of them.', 'smile'); return; }
          if (!all()) { z.say('Wait! You don’t know yet how the others feel. Listen to all three first.', 'thinking'); return; }
          var no = why(now, i); if (no) { wrong = true; bad = i; paint(key && '[data-slot="' + i + '"]'); z.say(no, 'thinking'); wait(function () { bad = -1; paint(key && '[data-slot="' + i + '"]'); }, 1500); return; }
          var from = slots.indexOf(now), who = now;
          if (from !== -1) slots[from] = had && from !== i ? had : null;
          slots[i] = who; now = ''; paint(key && '[data-slot="' + i + '"]');
          if (!finish()) z.say(name(who) + ' is number ' + (i + 1) + '. Who comes next?', 'happy');
        }
        paint();
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
        z.keys(function (g) { press(g, true); });
      }
    },

    // The fish swim on their own. Tap the water: food falls in, and the hungry ones race to it.
    fish: {
      title: 'The fish tank', hello: 'They look hungry. Tap the water to drop some food!',
      art: function () {
        return wall('#FFFAEC', '#FBEBC8', '#F6D594', 690) + '<clipPath id="tank-in"><rect x="72" y="80" width="1056" height="730" rx="96"/></clipPath>' + box(34, 42, 1132, 806, 132, WHITE, 6) + '<g class="zoom-tap" data-water="1" role="button" tabindex="0" aria-label="Drop some food in the water"><g clip-path="url(#tank-in)">' + at(0, 76, 0, water()) + '</g></g><g class="front"><g clip-path="url(#tank-in)"><g class="weeds-back"></g>' + at(830, 652, 0, castle(), 1.25) + '<g class="air"></g><g class="food"></g><g class="swim"></g><g class="weeds-front"></g></g></g>' +
          button('data-crab="1"', 'Wave to the crab', '<g class="crab"></g>') + '<g class="front">' + line('M122 236Q126 156 196 134', 12, WHITE) + line('M118 280V262', 12, WHITE) + box(72, 80, 1056, 730, 96, 'none', 6) + '</g>';
      },
      start: function (z) {
        function q(c) { return z.picture.querySelector(c); }
        var fishes = [{ k: 'clown', n: 'Sunny', x: 380, y: 330, s: 1.18, hy: 40 }, { k: 'tang', n: 'Pip', x: 800, y: 260, s: 1.12, hy: 200 }, { k: 'angel', n: 'Dot', x: 560, y: 500, s: 1.02, hy: 330 }], flakes = [], clock = 0, eaten = 0, frame = 0, air = [], crab = { x: 470, d: 1, wave: 0 };
        q('.swim').innerHTML = many(fishes, function (f) { return '<g>' + thin(fishArt(f.k), 0.9) + '</g>'; });
        fishes.forEach(function (f, i) { f.el = q('.swim').children[i]; f.tail = f.el.querySelector('.fish-tail'); f.fin = f.el.querySelector('.fish-fin'); f.el.of = f; f.vx = i % 2 ? 40 : -40; f.vy = 0; f.face = i % 2 ? -1 : 1; f.beat = i * 2; f.gulp = 0; f.tx = f.x; f.ty = f.y; f.until = 0; });
        q('.crab').innerHTML = '<g class="crab-legs">' + line('M-34 -14L-56 -2L-62 10M-26 -8L-42 6L-46 16M34 -14L56 -2L62 10M26 -8L42 6L46 16', 6) + '</g><g class="claw-l">' + line('M-34 -26L-56 -44', 7) + shape('M-56 -40C-78 -44 -82 -70 -66 -80L-62 -64L-50 -76C-40 -62 -42 -44 -56 -40Z', CORAL) + '</g><g class="claw-r">' + line('M34 -26L56 -44', 7) + shape('M56 -40C78 -44 82 -70 66 -80L62 -64L50 -76C40 -62 42 -44 56 -40Z', CORAL) + '</g>' + line('M-14 -40V-54M14 -40V-54', 5) + oval(0, -24, 42, 24, CORAL) + eye(-14, -60, 10) + eye(14, -60, 10) + line('M-8 -20Q0 -13 8 -20', 4);
        function drop(x) {
          if (flakes.length > 8) { z.say('That’s plenty! Let them eat first.', 'surprised'); return; }
          x = Math.max(170, Math.min(1030, x));
          var turn = fishes.slice().sort(function (a, b) { return a.x - b.x; }); // one piece for each fish, and the piece on its own side
          for (var i = 0; i < 3; i++) { var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = shape('M-9 -4L2 -10L10 -2L5 9L-7 7Z', [ORANGE, '#E98B52', YELLOW][i], 3.6); q('.food').appendChild(g); flakes.push({ el: g, x: x + (i - 1) * 46, y: 96 - i * 16, seed: i * 2 + x, age: 0, whose: turn[i] }); }
        }
        function gone(f) { flakes.splice(flakes.indexOf(f), 1); f.el.remove(); }
        loop(z, function (dt, calm) {
          clock += dt; frame++;
          flakes.slice().forEach(function (f) { f.age += dt; if (f.y < 690) { f.y += (f.age < 0.25 ? 190 : 66) * dt; f.x += Math.sin(clock * 2.4 + f.seed) * 26 * dt; } if (f.age > 14) { gone(f); return; } f.el.setAttribute('transform', 'translate(' + f.x.toFixed(1) + ' ' + f.y.toFixed(1) + ') rotate(' + (Math.sin(clock * 2 + f.seed) * 40).toFixed(1) + ')'); });
          fishes.forEach(function (f, i) {
            // Every fish eats only its own piece. Dot lives lower down and waits until the food has sunk a little.
            var want = null, best = 1e9;
            flakes.forEach(function (k) { if (k.whose !== f || k.y < (f.k === 'angel' ? 300 : 130)) return; var d = Math.hypot(k.x - f.x, k.y - f.y); if (d < best) { best = d; want = k; } });
            if (!want && (clock > f.until || Math.hypot(f.tx - f.x, f.ty - f.y) < 40)) { f.until = clock + 5 + Math.random() * 3; f.tx = f.x > 600 ? 210 + Math.random() * 260 : 720 + Math.random() * 270; f.ty = 190 + f.hy + Math.random() * 90; }
            var mouth = 82 * f.s, tx = want ? want.x + (want.x > f.x ? -mouth : mouth) * 0.85 : f.tx, ty = want ? want.y - 6 : f.ty, dx = tx - f.x, dy = ty - f.y, d = Math.hypot(dx, dy) || 1, fast = want ? 330 : 74, sp = Math.min(fast, d * (want ? 4.2 : 1.2));
            if (calm && !want) sp = 0;
            var pull = want ? 5 : 1.4; f.vx += (dx / d * sp - f.vx) * Math.min(1, pull * dt); f.vy += (dy / d * sp - f.vy) * Math.min(1, pull * dt);
            fishes.forEach(function (o) { var ex = f.x - o.x, ey = f.y - o.y, e = Math.hypot(ex, ey) || 1; if (o !== f && e < 170 && !want) { f.vy += (ey >= 0 ? 1 : -1) * (170 - e) * 1.1 * dt; } });
            f.x += f.vx * dt; f.y += f.vy * dt; f.x = Math.max(170, Math.min(1030, f.x)); f.y = Math.max(160, Math.min(650, f.y));
            var side = want ? (want.x > f.x ? -1 : 1) : Math.abs(f.vx) > 9 ? (f.vx > 0 ? -1 : 1) : f.face > 0 ? 1 : -1; f.face += (side - f.face) * Math.min(1, 6.5 * dt);
            var v = Math.hypot(f.vx, f.vy); if (!calm || want) f.beat += dt * (4.5 + v * 0.055); f.gulp = Math.max(0, f.gulp - dt * 3.4);
            var wide = Math.abs(f.face) < 0.14 ? 0.14 * side : f.face, tilt = Math.max(-24, Math.min(24, f.vy * 0.13)) * (f.face > 0 ? -1 : 1), g = 1 + Math.sin(f.gulp * Math.PI) * 0.1;
            f.el.setAttribute('transform', 'translate(' + f.x.toFixed(1) + ' ' + (f.y + (calm ? 0 : Math.sin(clock * 1.7 + i * 2) * 5)).toFixed(1) + ') rotate(' + tilt.toFixed(1) + ') scale(' + (wide * f.s * g).toFixed(3) + ' ' + (f.s * g).toFixed(3) + ')');
            f.tail.setAttribute('transform', 'scale(' + (0.8 + 0.24 * Math.sin(f.beat)).toFixed(3) + ' ' + (1 + 0.05 * Math.sin(f.beat)).toFixed(3) + ') skewY(' + (7 * Math.cos(f.beat)).toFixed(1) + ')'); f.fin.setAttribute('transform', 'rotate(' + (20 * Math.sin(f.beat * 0.8)).toFixed(1) + ')');
            if (want && Math.hypot(want.x - (f.x - side * mouth), want.y - f.y) < 40) { gone(want); f.gulp = 1; f.ate = (f.ate || 0) + 1; eaten++; if (!flakes.length) z.say(eaten >= 9 ? 'Now they’re all full. Happy fish!' : 'Sunny, Pip and Dot all got a bite! Yum.', eaten >= 9 ? 'excited' : 'happy'); }
          });
          if (calm && frame > 1) { return; }
          // bubbles from the castle, plants that bend, and a crab that walks to and fro
          if (Math.floor(clock * 1.6) !== Math.floor((clock - dt) * 1.6) && Math.sin(clock * 0.9) > -0.2) { var g2 = document.createElementNS('http://www.w3.org/2000/svg', 'g'), r = 7 + Math.random() * 10; g2.innerHTML = '<circle r="' + r.toFixed(1) + '" fill="#F1FAFF" stroke="#7FBFE4" stroke-width="3.6"/>'; q('.air').appendChild(g2); air.push({ el: g2, x: 830, y: 610, seed: clock }); }
          air.slice().forEach(function (b) { b.y -= 88 * dt; b.el.setAttribute('transform', 'translate(' + (b.x + Math.sin(clock * 2.6 + b.seed) * 12).toFixed(1) + ' ' + b.y.toFixed(1) + ')'); if (b.y < 96) { b.el.remove(); air.splice(air.indexOf(b), 1); } });
          if (frame % 2) { q('.weeds-back').innerHTML = at(190, 690, 0, kelp(0, clock), 1.25) + at(1030, 670, 0, kelp(1, clock + 1), 1.05) + at(620, 640, 0, kelp(2, clock + 2), 0.8); q('.weeds-front').innerHTML = at(270, 780, 0, kelp(1, clock + 3), 0.95) + at(130, 800, 0, kelp(2, clock + 4), 1.1) + dot(330, 792, 26, '#D9D3E8') + dot(374, 802, 17, '#F9D0DD') + dot(1010, 800, 24, '#CFE0FA'); }
          crab.wave = Math.max(0, crab.wave - dt); if (!crab.wave) { crab.x += crab.d * 24 * dt; if (crab.x > 660 || crab.x < 440) crab.d *= -1; }
          q('.crab').setAttribute('transform', 'translate(' + crab.x.toFixed(1) + ' ' + (768 - (crab.wave ? Math.abs(Math.sin(crab.wave * 7)) * 12 : 0)).toFixed(1) + ')');
          q('.crab-legs').setAttribute('transform', 'translate(' + (crab.wave ? 0 : Math.sin(clock * 9) * 3).toFixed(1) + ' 0)');
          var up = crab.wave ? Math.sin(crab.wave * 14) * 16 - 12 : Math.sin(clock * 2) * 4; q('.claw-l').setAttribute('transform', 'rotate(' + (-up).toFixed(1) + ' -34 -26)'); q('.claw-r').setAttribute('transform', 'rotate(' + up.toFixed(1) + ' 34 -26)');
        });
        function wave() { crab.wave = 1.6; z.say('The crab says hello with both claws!', 'happy'); }
        z.on('click', function (e) { if (e.target.closest('[data-crab]')) wave(); else if (e.target.closest('[data-water]')) drop(near(e, z.picture).x); });
        z.keys(function (g) { if (g.dataset.crab) wave(); else drop(240 + ((drop.n = (drop.n || 0) + 1) * 311) % 720); });
      }
    },

    // Three wires with beads. Tap a bead and it slides to the other end.
    beads: {
      title: 'The bead maze', hello: 'Tap a bead. Where will it go?',
      art: function () {
        return wall('#FFFAEC', '#FBEBC8', '#F6D594', 600) + box(-20, 850, 1240, 90, 0, '#F6F0E6', 5) + shadow(600, 868, 480) + box(120, 748, 960, 104, 40, WOOD, 6) + line('M176 800H330M820 822H1010', 4, WOOD_DARK) + '<g class="zoom-stuff"></g>';
      },
      start: function (z) {
        var WIRES = [
          ['M210 752C190 420 210 130 420 130S640 470 780 420S990 330 990 752', CORAL, [[YELLOW, 'circle'], [PINK, 'square'], [YELLOW, 'circle']]],
          ['M330 752C330 560 250 330 430 330S560 640 700 620S1090 90 870 90S660 500 800 752', BLUE, [[PLUM, 'square'], [MINT, 'circle'], [PLUM, 'square']]],
          ['M470 752C470 520 540 210 660 230S560 560 640 752', GREEN, [[ORANGE, 'circle'], [SKY, 'square']]]
        ], stuff = z.picture.querySelector('.zoom-stuff'), GAP = 74, side = WIRES.map(function (w) { return w[2].map(function () { return 0; }); }), moving = 0, frames = [], moved = 0;
        stuff.innerHTML = many(WIRES, function (w) { return line(w[0], 20) + '<path class="wire" d="' + w[0] + '" fill="none" stroke="' + w[1] + '" stroke-width="10" stroke-linecap="round"/>'; }) + many(WIRES, function (w) { var n = WIRES.indexOf(w); return many(range(w[2].length), function (i) { var b = w[2][i]; return button('data-bead="' + n + '-' + i + '"', 'A bead on wire ' + (n + 1), '<g class="bead">' + (b[1] === 'circle' ? dot(0, 0, 36, b[0], 5) : box(-33, -33, 66, 66, 14, b[0], 5)) + dot(-11, -12, 7, WHITE, 0) + '</g>'); }); }) + '<g class="front">' + many([210, 990, 330, 800, 470, 640], function (x) { return box(x - 22, 738, 44, 20, 8, WOOD_DARK, 4.5); }) + '</g>';
        var wires = [].slice.call(stuff.querySelectorAll('.wire'));
        function el(n, i) { return stuff.querySelector('[data-bead="' + n + '-' + i + '"] .bead'); }
        // beads that have crossed wait at the far end, the others at the start. The order on the wire never changes.
        function rest(n, i) { var long = wires[n].getTotalLength(), all = side[n].length; return side[n][i] ? long - 56 - (all - 1 - i) * GAP : 56 + i * GAP; }
        function put(n, i, at_) { var p = wires[n].getPointAtLength(at_); el(n, i).setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')'); }
        WIRES.forEach(function (w, n) { w[2].forEach(function (b, i) { put(n, i, rest(n, i)); }); });
        function slide(n, i, from, wait) {
          moving++; var start = 0, to = rest(n, i), ms = root.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 900;
          frames.push(root.requestAnimationFrame(function step(t) { start = start || t + wait; var k = Math.max(0, Math.min(1, (t - start) / ms)), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; put(n, i, from + (to - from) * e); if (k < 1) frames.push(root.requestAnimationFrame(step)); else moving--; }));
        }
        function press(g) {
          if (moving) return;
          var id = g.dataset.bead.split('-').map(Number), n = id[0], i = id[1], go = !side[n][i], old = side[n].map(function (x, k) { return rest(n, k); }), count_ = 0;
          side[n].forEach(function (x, k) { if (go ? k >= i && !x : k <= i && x) side[n][k] = go ? 1 : 0; }); // the ones in front have to go too
          side[n].forEach(function (x, k) { if (rest(n, k) !== old[k]) { slide(n, k, old[k], (go ? side[n].length - 1 - k : k) * 90); count_++; } });
          moved++;
          var all = side.every(function (w) { return w.every(Boolean); });
          z.say(all ? 'You did it! Every bead is on the other side.' : count_ > 1 ? 'Whoosh! That one pushed its friends along.' : moved % 2 ? 'Up, up, and down it goes!' : 'Round the bend. Nice!', all ? 'excited' : 'happy');
        }
        z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g); });
        z.keys(press);
        z.end(function () { frames.forEach(root.cancelAnimationFrame.bind(root)); });
      }
    }
  };
  // Runs on every frame until the child leaves. dt is the time since the last frame, in seconds. calm = the child wants less movement.
  function loop(z, run) {
    var id = 0, last = 0, calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    id = root.requestAnimationFrame(function step(t) { var dt = last ? Math.min(0.04, (t - last) / 1000) : 0.016; last = t; run(dt, calm); id = root.requestAnimationFrame(step); });
    z.end(function () { root.cancelAnimationFrame(id); });
  }
  function clip(id, x, y, w, h, art) { return '<clipPath id="clip-' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#clip-' + id + ')">' + art + '</g>'; }
  function sayBubble(x, y, w, text) { return box(x - w / 2, y - 48, w, 96, 40, WHITE, 5) + shape('M' + (x - 18) + ' ' + (y + 46) + 'l4 34l30 -34', WHITE, 5) + box(x - 24, y + 36, 48, 10, 0, WHITE, 0) + words(x, y + 17, 50, text); }
  // Dr. Samira with the ear tips in her ears. The tube starts at the middle of her chest.
  function listener(size, mood) {
    var a = teacher(size, mood).replace(/<circle cx="120" cy="180"[^>]*>/g, '');
    return a + '<g transform="scale(' + size + ') translate(-120 -218)">' + line('M86 126Q62 116 60 92M154 126Q178 116 180 92', 9) + line('M86 126Q62 116 60 92M154 126Q178 116 180 92', 4, STEEL) + dot(61, 88, 7, INK, 0) + dot(179, 88, 7, INK, 0) + '</g>';
  }

  // ---------------------------------------------------------------
  // AGES 9-10 AND 11-12. The rooms and the skill stay the same. The people, the problem and the activity are new.
  // ---------------------------------------------------------------
  // A child or grown-up in a close-up, with an outline that is as thick as everything else
  function who(k, x, y, size, mood, arms, more) { return at(x, y, 0, thin(drawKid(k, { mood: mood || 'smile', arms: arms || 'down', place: more, mark: false }).replace(/<ellipse[^>]*opacity="\.13"\/>/, ''), 1.2 / size), size); }
  function face(k, x, y, size, mood) { return who(k, x, y, size, mood, '', 'face'); }
  function curve(x, y, w, up) { return line('M' + (x - w) + ' ' + y + 'Q' + x + ' ' + (y + (up ? -w : w)) + ' ' + (x + w) + ' ' + y, 5); }
  // Runs a close-up: click, keyboard, and the focus stays where it was after a new drawing
  function presses(z, press) {
    z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g) press(g, false, e); });
    z.keys(function (g) { press(g, true); });
  }
  function refocus(z, key, find) { var g = key && z.picture.querySelector(find); if (g) g.focus({ preventScroll: true }); }
  // A wrong card shakes. It works after a repaint too, because it looks for the same card again.
  function nope(z, g) {
    var n = ['step', 'tool', 'ask', 'switch', 'note', 'say', 'item'].filter(function (k) { return g.dataset[k] !== undefined; })[0], el = n && z.picture.querySelector('[data-' + n + '="' + g.dataset[n] + '"]');
    if (!el) return; el.classList.remove('shake-off'); void el.getBoundingClientRect(); el.classList.add('shake-off');
  }
  function later(z) { var t = 0; z.end(function () { clearTimeout(t); }); return function (run, ms) { clearTimeout(t); if (run) t = setTimeout(run, ms); }; }

  function sticker(r) { return dot(0, 0, r, '#FFD84D', 5) + line('M' + -r * 0.45 + ' ' + -r * 0.35 + 'Q' + -r * 0.2 + ' ' + -r * 0.62 + ' ' + r * 0.12 + ' ' + -r * 0.6, 5, WHITE); }
  WEAR.sticker = function () { return at(-65, 104, -8, thin(sticker(12), 0.8)); };
  // Anya's baby brother: 0,0 is the middle of his face. Yellow pyjamas with feet, one curl, and big tears.
  function baby(hands, legs) {
    var SKIN = '#F7CFB0', SUIT = '#FFE08A';
    function arm(s) { var h = hands[s < 0 ? 0 : 1], d = 'M' + s * 32 + ' 62Q' + s * 58 + ' 74 ' + h[0] + ' ' + h[1]; return line(d, 31) + line(d, 22, SUIT) + dot(h[0], h[1], 14, SKIN); }
    return box(-37, 118, 33, legs || 50, 15, SUIT) + box(4, 118, 33, legs || 50, 15, SUIT) + shape('M-32 40Q-48 92 -40 134Q0 150 40 134Q48 92 32 40Z', SUIT) + line('M0 60V138', 3.4) + dot(9, 78, 3.6, WHITE, 3) + dot(9, 98, 3.6, WHITE, 3) + arm(-1) + arm(1) +
      dot(-55, 6, 12, SKIN) + dot(55, 6, 12, SKIN) + shape('M-55 0C-55 -38 -30 -54 0 -54C30 -54 55 -38 55 0C55 34 30 50 0 50C-30 50 -55 34 -55 0Z', SKIN) + line('M-2 -53Q-16 -76 4 -78Q20 -76 11 -63', 8) + line('M-2 -53Q-16 -76 4 -78Q20 -76 11 -63', 2.4, '#93D3F2') +
      line('M-36 -16L-18 -10M36 -16L18 -10M-34 4Q-25 -6 -15 4M34 4Q25 -6 15 4', 5) + dot(-37, 20, 8, '#F59E90', 0) + dot(37, 20, 8, '#F59E90', 0) + shape('M-17 18Q0 8 17 18Q20 42 0 42Q-20 42 -17 18Z', '#A8506A') + flat('M-9 38Q0 28 9 38Q0 42 -9 38Z', '#F59E90') +
      shape('M-46 14C-54 26 -53 34 -46 34C-39 34 -38 26 -46 14Z', SKY, 3) + shape('M46 14C54 26 53 34 46 34C39 34 38 26 46 14Z', SKY, 3);
  }
  function crying() { // in the nurse's arms, looking out
    var ARM = 'M-38 86Q-86 116 -56 138Q-42 148 -18 146M38 86Q86 116 56 138Q42 148 18 146';
    return at(0, 108, 0, thin(baby([[-36, 84], [36, 84]], 34), 1.15), 0.46) + '<path d="' + ARM + '" fill="none" stroke="' + INK + '" stroke-width="28"/>' + line(ARM, 20, TEAL) + dot(-14, 146, 13, '#93624A', 4) + dot(14, 146, 13, '#93624A', 4);
  }
  function castOn() { return line('M-57 103Q-46 118 -13 120', 33) + line('M-57 103Q-46 118 -13 120', 24, WHITE) + line('M-44 105L-49 120M-28 108L-31 124', 3, '#CFC8E6') + dot(3, 119, 14, '#BE8058', 4); }
  // A soft mask over nose and mouth. It turns with the head, because the head leans when a child looks to the side.
  function mask(art) {
    var lean = +((/class="kid-head"><g transform="rotate\((-?[\d.]+)/.exec(art || '') || [])[1] || 0), side = 1.5 * ((/<ellipse cx="(-?[\d.]+)" cy="27" rx="5.5"/.exec(art || '') || [])[1] || 0);
    return '<g transform="rotate(' + lean + ' 0 60)">' + line('M' + (side - 20) + ' 40Q-52 38 -80 22M' + (side + 20) + ' 40Q52 38 80 22', 4) + at(side, 0, 0, shape('M0 23C12 23 20 31 25 44C29 58 15 67 0 67C-15 67 -29 58 -25 44C-20 31 -12 23 0 23Z', '#E4F3FD', 4) + dot(0, 52, 6, WHITE, 3.4)) + '</g>';
  }
  function tube(x, y) { var d = 'M8 64C44 66 72 92 ' + x + ' ' + y; return line(d, 10) + line(d, 4.5, '#CFE3F5'); }
  function breathing(art) { // a small breathing machine on the lap, with a soft mask
    return tube(34, 126) + mask(art) + box(-34, 114, 68, 42, 10, AQUA, 4) + dot(-16, 135, 7, GREEN, 3.4) + line('M0 135H20', 4);
  }
  // What someone wears has to be on the small picture in the side panel too
  function worn(id, age, who) { var p = placeFor(id, age).cast.filter(function (c) { return c.who === who && AGES[id] && AGES[id][age] && c.wear; })[0]; return p ? { arms: p.arms, art: WEAR[p.wear]() } : { art: '' }; }
  WEAR.blanket = function () { // wrapped all around, with one side over the other, and a hand that holds it closed
    return shape('M-30 82Q-60 86 -65 124L-70 164Q-36 180 0 180Q36 180 70 164L65 124Q60 86 30 82Q16 95 0 95Q-16 95 -30 82Z', '#A9C6F5', 4) + line('M-67 149Q-34 164 0 164Q34 164 67 149', 5, WHITE) + line('M-55 108Q-50 124 -53 142M55 108Q50 124 53 142', 3.4, '#7F9FDD') + line('M14 94Q12 136 -12 179', 4) + dot(9, 118, 10, '#E8B48A', 4);
  };
  WEAR.torch = function () { return flat('M20 92L76 58L92 96L28 108Z', '#FFF0A8') + at(6, 112, -28, box(-26, -8, 34, 16, 5, BLUE, 3.6) + shape('M8 -8L22 -14V14L8 8Z', YELLOW, 3.6)) + dot(-13, 116, 11, '#8A5A44', 0) ; };
  WEAR.cast = castOn; WEAR.breathe = breathing;

  // SMALL PICTURES for the cards that Grandma and the doctor point at. 0,0 is the middle.
  var PIC = {
    eat: function () { return line('M-20 -34q-9 -12 0 -22M8 -34q-9 -12 0 -22', 5, STEEL_DARK) + shape('M-52 -16H52Q50 38 18 42H-18Q-50 38 -52 -16Z', CORAL, 5) + oval(0, -16, 52, 12, '#FFE9B8', 5); },
    sleep: function () { return shape('M12 -52A50 50 0 1 0 46 24A42 42 0 0 1 12 -52Z', YELLOW, 5) + at(42, -34, 0, flat(STAR, YELLOW), 0.9); },
    home: function () { return box(-38, -8, 76, 56, 5, '#FFF3DC', 5) + shape('M-56 -4L0 -54L56 -4Z', CORAL, 5) + box(-12, 14, 24, 34, 4, PLUM, 5); },
    leg: function () { return shape('M-22 -56H18V8Q18 18 34 22Q50 28 48 42H-22Z', '#F9D8B4', 5) + line('M-22 24H20', 5); },
    hurt: function () { return shape('M-22 -56H18V8Q18 18 34 22Q50 28 48 42H-22Z', '#F9D8B4', 5) + line('M-22 24H20', 5) + line('M38 -44L56 -54M42 -22H62M38 0L56 8', 6, CORAL); },
    walk: function () { return shape('M-50 -30H-18Q-14 -8 12 -2Q50 4 50 28V34H-50Z', BLUE, 5) + box(-54, 28, 108, 16, 8, WHITE, 5) + line('M-8 -14L-18 -4M8 -6L-2 6', 5, WHITE); },
    stairs: function () { return shape('M-54 46V18H-22V-6H10V-30H52V46Z', '#CDBFF2', 5); },
    fall: function () { return shape('M-60 50V34H-22V10H16V-14H60V50Z', '#CDBFF2', 5) + at(-4, -22, -58, line('M0 -12V18M0 18L-14 40M0 18L16 36M0 -2L-20 -14M0 -2L22 -10', 15) + line('M0 -12V18M0 18L-14 40M0 18L16 36M0 -2L-20 -14M0 -2L22 -10', 6, SKY) + dot(0, -28, 15, '#F9D8B4', 5)) + line('M38 -52L46 -64M52 -40L66 -46', 5, CORAL); },
    good: function () { return dot(0, 0, 44, YELLOW, 5) + dot(-15, -9, 5, INK, 0) + dot(15, -9, 5, INK, 0) + curve(0, 10, 18); },
    love: function () { return at(0, 4, 0, thin(heartShape(CORAL), 0.55), 2.3); }
  };
  // THE BONE THAT GROWS BACK. t = weeks, from 0 to 6. 0,0 is the middle of the break.
  function armBone(t) {
    var B = '#F4F8FF', SOFT = '#8DA1DC', apart = Math.max(0, 1 - t / 3.7), bump = Math.sin(Math.min(1, t / 5) * Math.PI * 0.62) * (t > 4.6 ? 1 - (t - 4.6) * 0.42 : 1), crack = Math.max(0, Math.min(1, (5.7 - t) / 1.4));
    function half(side) { return '<g transform="translate(' + side * apart * 17 + ' ' + -apart * 5 + ') rotate(' + side * apart * 5 + ' ' + side * 300 + ' 0)">' + shape('M' + side * 3 + ' -21L' + side * 9 + ' -7L' + side * 1 + ' 6L' + side * 7 + ' 21H' + side * 240 + 'Q' + side * 268 + ' 21 ' + side * 280 + ' 34Q' + side * 322 + ' 38 ' + side * 318 + ' 0Q' + side * 322 + ' -38 ' + side * 280 + ' -34Q' + side * 268 + ' -21 ' + side * 240 + ' -21Z', B, 5) + '</g>'; }
    return shape('M-470 -106Q-200 -126 0 -112T470 -100V104Q200 124 0 112T-470 106Z', SOFT, 0.1) + half(-1) + half(1) +
      (t > 0.4 ? '<g opacity="' + Math.min(1, (t - 0.4) / 0.9).toFixed(2) + '">' + shape('M-62 -21Q0 ' + (-21 - 30 * bump).toFixed(1) + ' 62 -21L62 21Q0 ' + (21 + 30 * bump).toFixed(1) + ' -62 21Z', t > 5.7 ? B : t < 3 ? '#B9C9F2' : '#DCE6FB', 5) + flat('M-66 -18H-54V18H-66ZM54 -18H66V18H54Z', t > 5.7 ? B : t < 3 ? '#D3DEF8' : '#E8EFFD') + '</g>' : '') +
      (t > 0.4 && crack ? '<g opacity="' + crack.toFixed(2) + '">' + line('M-3 -26L5 -9L-5 5L3 26', t < 3 ? 0.1 : 6) + '</g>' : '');
  }
  // A HAND ON AN X-RAY. where: 'thumb' or 'little' is the place of the broken bone. Without it the hand is healthy.
  function handPicture(where) {
    var art = xray('hand'), hit = 0, B = { thumb: [/M32\.0 52\.0L[-\d.]+ [-\d.]+/g, 'M32 54L34 45M53 27L47 12', 42, 34], little: [/M-47\.8 5\.9\d*L[-\d.]+ [-\d.]+|M-47\.\d 5\.\d+L[-\d.]+ [-\d.]+|M-4\d\.\d [56]\.\dL[-\d.]+ [-\d.]+/g, 'M-46 8L-47 4M-62 -4L-58 -14', -53, -2] }[where];
    if (!B) return art;
    art = art.replace(B[0], function () { hit += 1; return B[1]; });
    if (hit !== 2) throw new Error('The broken bone is missing: ' + where + ' ' + hit);
    return art.replace(/(<path[^>]*d="M-46 60L-58 12[^>]*>)/, function (g) { return g + dot(B[2], B[3], 25, '#F7A79D', 0); });
  }

  // THINGS IN THE ROOMS
  ITEMS.dayClock = function () { return dot(0, 82, 82, WHITE) + '<clipPath id="day-half"><rect x="-70" y="12" width="140" height="70"/></clipPath>' + dot(0, 82, 66, '#8C86C4', 4) + '<g clip-path="url(#day-half)">' + dot(0, 82, 66, '#FFE9A8', 4) + '</g>' + line('M-66 82H66', 4) + dot(0, 44, 13, YELLOW, 4) + at(0, 122, 0, flat('M4 -15A15 15 0 1 0 14 7A12 12 0 0 1 4 -15Z', '#FFF3C4')) + line('M0 82L-34 60', 7) + dot(0, 82, 7, INK, 0); };
  ITEMS.pictureBoard = function () { return box(-104, 0, 208, 158, 16, PLUM) + many(['eat', 'sleep', 'home', 'walk', 'leg', 'stairs'], function (k, i) { var x = -64 + (i % 3) * 64, y = 45 + Math.floor(i / 3) * 68; return box(x - 27, y - 30, 54, 60, 9, WHITE, 3.6) + at(x, y, 0, thin(PIC[k](), 1.7), 0.36); }); };
  ITEMS.boneBox = function (o) { return box(-150, 0, 300, 176, 16, STEEL) + box(-134, 16, 268, 144, 8, '#6F86C6', 4) + clip('bone-small', -132, 18, 264, 140, at(0, 78, 0, thin(armBone(o.week || 0), 2.2), 0.34)); };
  ITEMS.handBox = function () { return box(-206, 0, 412, 196, 16, STEEL) + many(['thumb', 'little', ''], function (on, i) { return box(-190 + i * 128, 16, 122, 164, 6, '#6F86C6', 4) + at(-129 + i * 128, 94, 0, thin(handPicture(on), 1.4), 0.38); }); };
  ITEMS.goggles = function () { return line('M-62 -20Q-84 -2 -40 0H40Q84 -2 62 -20', 11) + line('M-62 -20Q-84 -2 -40 0H40Q84 -2 62 -20', 4, CORAL) + line('M-10 -26H10', 9) + box(-62, -42, 54, 34, 16, SKY) + box(8, -42, 54, 34, 16, SKY) + line('M-48 -24L-40 -33M22 -24L30 -33', 4, WHITE); };
  ITEMS.packedBag = function () { return line('M-20 -118Q-20 -146 0 -146T20 -118', 11) + line('M-20 -118Q-20 -146 0 -146T20 -118', 4, BLUE) + shape('M-56 -10V-78Q-54 -122 0 -122T56 -78V-10Q56 0 46 0H-46Q-56 0 -56 -10Z', BLUE) + box(-38, -58, 76, 46, 12, '#B4CBF5') + line('M-22 -92H22', 5, WHITE) + line('M0 -58V-46', 5); };
  ITEMS.planScreen = function () { return line('M-150 -50V8M150 -50V8', 12) + line('M-150 -50V8M150 -50V8', 5, STEEL) + box(-250, 0, 500, 200, 30, '#A9DDD8') + box(-234, 16, 468, 168, 18, '#EAF7F5', 4) + many(range(6), function (i) { return box(-204 + i * 68, 74, 68, 66, 4, WHITE, 4); }) + at(68, 48, 0, bus(), 0.34) + line('M68 66V150', 6, CORAL); };
  ITEMS.powerBox = function (o) { var on = o.on || []; return box(-160, 0, 320, 184, 22, STEEL) + box(-142, 18, 284, 60, 12, WHITE, 4) + battery(-70, 48, 0.42, o.full ? 0 : on.length) + many([0, 1, 2, 3, 4], function (i) { return toggle(-112 + i * 56, 130, 0.42, on.indexOf(['light', 'blanket', 'phone', 'fridge', 'doors'][i]) >= 0); }); };
  function bus() { return shape('M-92 20V-38Q-92 -58 -72 -58H72Q92 -58 92 -38V20Z', YELLOW, 5) + many([-58, -18, 22], function (x) { return box(x - 15, -42, 32, 28, 6, GLASS, 4); }) + box(52, -42, 30, 62, 6, GLASS, 4) + line('M-90 2H50', 5, WHITE) + dot(-48, 22, 17, STEEL_DARK, 5) + dot(48, 22, 17, STEEL_DARK, 5); }
  function battery(x, y, size, used) { var w = 5 / Math.max(size, 0.7); return at(x, y, 0, box(104, -20, 16, 40, 6, STEEL_DARK, w) + box(-110, -46, 216, 92, 18, WHITE, w) + many([0, 1, 2], function (i) { return box(-94 + i * 64, -30, 54, 60, 8, i < 3 - used ? '#8CDBAE' : '#F1EDF6', w); }), size); }
  function toggle(x, y, size, on) { var w = 5 / Math.max(size, 0.7); return at(x, y, 0, box(-50, -78, 100, 156, 50, on ? '#8CDBAE' : '#E6E1EF', w) + dot(0, on ? -28 : 28, 38, WHITE, w), size); }

  // What is different for older children
  AGES['check-up'] = {
    '6-8': { bubble: 'My arm hurts', board: { item: 'pictureChart', x: 330, y: 40, size: 1, tap: undefined, tag: undefined, zoom: undefined } }, // no x-rays yet at this age
    '9-10': { bubble: 'She’s always tired', chart: { item: 'bodyChart', x: 228, y: 812, size: 0.86, tap: 'Check Anya', tag: [228, 838, 'Check'], zoom: 'tools' },
      cast: [{ who: 'dad', spot: 'chair', mood: 'worried', arms: 'hold' }, { who: 'anya', spot: 'couch', mood: 'bored', arms: 'down' }, { who: 'teacher', spot: 'teacher', mood: 'thinking' }] },
    '11-12': { bubble: 'I can’t walk well', chart: { item: 'pictureBoard', x: 637, y: 84, size: 1, tap: 'Talk to Grandma with pictures', tag: [632, 262, 'Pictures'], zoom: 'pictures' },
      cast: [{ who: 'grandma', spot: 'couch', mood: 'smile', arms: 'hold' }, { who: 'teacher', spot: 'teacher', mood: 'thinking' }],
      people: { couch: [326, 458, 1.2], chair: [606, 540, 1.1], teacher: [856, 728, 1.42] } }
  };
  AGES.treatment = {
    '9-10': { bubble: 'My arm hurts', teddy: { item: 'boneBox', x: 300, y: 84, size: 1, tap: 'Look at the X-ray', tag: [300, 268, 'X-ray'], zoom: 'armxray' }, extra: [{ id: 'goggles', item: 'goggles', x: 520, y: 654, size: 0.95 }],
      bubbles: { tap: 'Blow bubbles with Tama' }, cast: [{ who: 'tama', spot: 'bed', mood: 'worried', arms: 'cradle' }, { who: 'teacher', spot: 'teacher', mood: 'thinking' }] },
    '11-12': { bubble: 'It really hurts', teddy: { item: 'handBox', x: 290, y: 84, size: 1, tap: 'Choose the medicine', tag: [290, 290, 'Medicine'], zoom: 'medicine' }, extra: [{ id: 'bag', item: 'packedBag', x: 500, y: 656, size: 0.95 }],
      bubbles: { tap: 'Blow bubbles with Finn' }, cast: [{ who: 'finn', spot: 'bed', mood: 'worried', arms: 'sore' }, { who: 'teacher', spot: 'teacher', mood: 'thinking' }] }
  };
  AGES.waiting = {
    '9-10': { bubble: 'Look again', board: { order: [] },
      cast: [{ who: 'teacher', spot: 'teacher', mood: 'thinking' }, { who: 'mika', spot: 'sofa-1', mood: 'thinking', arms: 'down' }, { who: 'yara', spot: 'sofa-2', mood: 'worried', arms: 'hold' }, { who: 'bao', spot: 'sofa-3', mood: 'bored', arms: 'chin' }] },
    '11-12': { bubble: 'The lights went out', board: { item: 'powerBox', y: 60, tap: 'Choose what stays on', tag: [576, 66, 'Power'], zoom: 'power' }, room: function (o) { return (o.on || []).indexOf('light') >= 0 ? clinic({ wall: '#FFFAEC', low: '#FBEBC8', rail: '#F6D594', floorY: 610, floor: '#F6F0E6' }) : clinic({ wall: '#E9E5F4', low: '#DAD3EA', rail: '#BFB4DB', floorY: 610, floor: '#E5E0EE' }); },
      cast: [{ who: 'teacher', spot: 'teacher', mood: 'surprised' }, { who: 'kai', spot: 'sofa-1', mood: 'smile', arms: 'hold', wear: 'breathe' }, { who: 'luna', spot: 'sofa-2', mood: 'worried', arms: 'hold' }, { who: 'imani', spot: 'sofa-3', mood: 'worried', arms: 'hold' }] }
  };

  // CHECK-UP, AGES 9-10: turn the clock through Anya's day, and find out why she is tired
  CLOSEUPS.day = {
    title: 'Anya’s day', hello: 'This is Anya’s day. Turn the clock to see it.',
    art: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 720) + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      var STOPS = [['Morning', -90], ['School', 0], ['Evening', 90], ['Night', 180]], C = [952, 330], now = z.demo ? z.demo[0] : 0, seen = { 0: true }, right = false, stuff = z.picture.querySelector('.zoom-stuff'), held = false, angle = STOPS[now][1];
      var LINES = [['I’m already tired when I wake up.', 'bored'], ['After lunch I can’t keep my eyes open.', 'bored'], ['I’m in bed at eight. My tablet stays in the kitchen.', 'smile'], ['My baby brother cries, and I wake up. Then I can’t fall asleep again.', 'bored']];
      function view(x, y, night) { return box(x, y, 150, 130, 12, night ? '#6F6AAE' : GLASS, 5) + (night ? at(x + 78, y + 62, 0, flat('M8 -34A34 34 0 1 0 32 16A28 28 0 0 1 8 -34Z', '#FFF3C4')) : dot(x + 104, y + 44, 20, YELLOW, 0) + flat('M' + (x + 3) + ' ' + (y + 96) + 'Q' + (x + 70) + ' ' + (y + 70) + ' ' + (x + 147) + ' ' + (y + 94) + 'V' + (y + 118) + 'Q' + (x + 147) + ' ' + (y + 127) + ' ' + (x + 138) + ' ' + (y + 127) + 'H' + (x + 12) + 'Q' + (x + 3) + ' ' + (y + 127) + ' ' + (x + 3) + ' ' + (y + 118) + 'Z', MINT)) + box(x - 8, y + 124, 166, 14, 7, WHITE, 5); }
      var SCENE = [
        function () { return box(0, 0, 700, 600, 0, '#FFF6E3', 0) + view(60, 60) + who('anya', 380, 262, 1.55, 'bored', 'chin') + box(-20, 462, 740, 34, 10, WOOD, 5) + box(-20, 496, 740, 120, 0, '#F6E0BF', 5) + at(400, 430, 0, thin(PIC.eat(), 0.95), 1.05).replace(/<path d="M-20 -34.*?\/>/, '') + shape('M132 402H192L184 460H140Z', SKY, 5); },
        function () { return box(0, 0, 700, 600, 0, '#EFF6FD', 0) + box(0, 520, 700, 80, 0, '#E6E3EE', 0) + line('M0 520H700', 5) + view(60, 60) + who('anya', 380, 232, 1.42, 'bored', 'chin', 'desk'); },
        function () { return box(0, 0, 700, 600, 0, '#F1EAFB', 0) + view(60, 60, true) + box(238, 168, 424, 400, 30, WOOD, 5) + shape('M272 250Q262 214 300 216Q450 200 600 216Q638 214 628 250Q640 340 628 440H272Q260 340 272 250Z', WHITE, 5) + who('anya', 450, 290, 1.3, 'smile', 'hold') + shape('M226 474Q450 436 664 474V620H226Z', '#F8C9D8', 5) + line('M256 510Q450 478 644 510', 5, '#EFA9C0'); },
        function () { return box(0, 0, 700, 600, 0, '#B9B2E3', 0) + box(0, 520, 700, 80, 0, '#A49CD4', 0) + line('M0 520H700', 5) + view(60, 60, true) + who('anya', 200, 316, 1.12, 'worried', 'raise') +
          (z.explain ? '' : '<g data-baby="1" class="zoom-tap" style="pointer-events:all" role="button" tabindex="0" aria-label="The baby is crying">') + box(356, 330, 302, 16, 8, WOOD_DARK, 5) + many(range(7), function (i) { return box(390 + i * 34, 346, 10, 150, 4, WOOD_DARK, 3.4); }) + box(366, 484, 282, 30, 10, WHITE, 5) + at(508, 306, 0, baby([[-66, 118], [66, 118]]), 1.12) +
          box(350, 312, 22, 236, 10, WOOD, 5) + box(642, 312, 22, 236, 10, WOOD, 5) + many(range(7), function (i) { return box(392 + i * 34, 436, 10, 80, 4, WOOD, 4); }) + box(346, 424, 322, 20, 9, WOOD, 5) + box(346, 508, 322, 20, 9, WOOD, 5) + dot(434, 430, 15, '#F7CFB0', 5) + dot(582, 430, 15, '#F7CFB0', 5) +
          '<g class="sound">' + line('M424 258L400 244M432 230L416 210M592 258L616 244M584 230L600 210', 6, CORAL) + '</g>' + (z.explain ? '' : '</g>'); }
      ];
      function icon(i) { return i === 0 ? line('M-26 12H26M0 -26V-18M-24 -12L-18 -7M24 -12L18 -7', 5) + shape('M-16 12A16 16 0 0 1 16 12Z', YELLOW, 5) : i === 1 ? dot(0, 0, 15, YELLOW, 5) + many(range(8), function (n) { return at(0, 0, n * 45, line('M0 -22V-28', 5)); }) : i === 2 ? thinPic('home') : at(-3, 0, 0, shape('M4 -24A24 24 0 1 0 24 11A20 20 0 0 1 4 -24Z', '#FFF3C4', 5)); }
      function thinPic(k) { return at(0, 1, 0, thin(PIC[k](), 1.9), 0.46); }
      function hand() { return '<g class="day-hand" transform="translate(' + C[0] + ' ' + C[1] + ') rotate(' + angle.toFixed(1) + ')">' + line('M0 0V-84', 18) + line('M0 0V-84', 8, CORAL) + dot(0, 0, 17, CORAL, 5) + '</g>'; }
      function paint(key) {
        stuff.innerHTML = '<g class="front">' + box(38, 40, 700, 620, 34, WHITE, 5) + '<clipPath id="day-scene"><rect x="56" y="58" width="664" height="584" rx="22"/></clipPath><g clip-path="url(#day-scene)"><g transform="translate(38 58)">' + SCENE[now]() + '</g></g>' + box(56, 58, 664, 584, 22, 'none', 5) + '</g>' +
          '<g class="front day-dial">' + dot(C[0], C[1], 200, WHITE, 5) + dot(C[0], C[1], 178, '#FFF6D6', 0) + '<clipPath id="day-low"><rect x="700" y="' + C[1] + '" width="500" height="260"/></clipPath><g clip-path="url(#day-low)">' + dot(C[0], C[1], 178, '#CFC8EE', 0) + '</g></g>' +
          many(STOPS, function (s, i) { var a = s[1] * Math.PI / 180, x = C[0] + Math.sin(a) * 134, y = C[1] - Math.cos(a) * 134; return button('data-stop="' + i + '" aria-pressed="' + (i === now) + '"', s[0], (!seen[i] && !z.explain ? '<g class="next-step">' + dot(x, y, 52, '#FFE58F', 0) + '</g>' : '') + dot(x, y, 42, i === now ? '#FFE58F' : seen[i] ? WHITE : PAPER, 5) + at(x, y, 0, icon(i))); }) +
          '<g class="front">' + hand() + words(C[0], 600, 50, STOPS[now][0]) + '</g>' +
          (z.explain ? '' : button('data-why="1"', 'This is why she is tired', '<g>' + pill(388, 790, 420, 'This is why!', right ? '#BFEBD0' : '#FFE58F') + '</g>'));
        refocus(z, key, key);
      }
      function turn(i, key) {
        now = i; angle = STOPS[i][1]; seen[i] = true; paint(key && '[data-stop="' + i + '"]');
        z.say(LINES[i][0], LINES[i][1], 'anya');
      }
      function hint() { // only when the child asks for help
        if (!right) z.say(now === 3 ? 'Is this what makes her tired? Then tap “This is why!”' : 'Which part of the day makes her tired? Stop there and tap “This is why!”', 'thinking');
      }
      function press(g, key) {
        if (g.dataset.stop) { turn(+g.dataset.stop, key); return; }
        if (g.dataset.baby) { // he cries, and he wiggles while he does it
          if (g.animate && !(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches)) g.animate([0, -7, 5, -7, 5, -4, 0].map(function (y) { return { transform: 'translateY(' + y + 'px)' }; }), { duration: 1100 });
          return;
        }
        if (right) return;
        if (now === 3) { right = true; paint(key && '[data-why]'); z.done([0, 1, 2].every(function (n) { return seen[n]; }) ? 'whole' : 'night', 'anya', 'They found out that Anya gets up at night for the baby.'); z.say(LINES[3][0], LINES[3][1], 'anya'); return; }
        z.say(now === 2 ? 'She goes to bed on time. What happens after that?' : 'She is already tired there. What happens before that?', 'thinking');
      }
      paint();
      // The hand can be turned with a finger too
      function where(e) { var p = near(e, z.picture), a = Math.atan2(p.x - C[0], -(p.y - C[1])) * 180 / Math.PI; return { far: Math.hypot(p.x - C[0], p.y - C[1]), a: a }; }
      function closest(a) { var best = 0, d = 999; STOPS.forEach(function (s, i) { var x = Math.abs(((a - s[1]) % 360 + 540) % 360 - 180); if (x < d) { d = x; best = i; } }); return best; }
      z.on('pointerdown', function (e) { var w = where(e); if (w.far < 88) { held = true; try { z.picture.setPointerCapture(e.pointerId); } catch (x) { /* fine without it */ } } });
      z.on('pointermove', function (e) { if (!held) return; angle = where(e).a; var h = z.picture.querySelector('.day-hand'); h.setAttribute('transform', 'translate(' + C[0] + ' ' + C[1] + ') rotate(' + angle.toFixed(1) + ')'); });
      function drop() { if (!held) return; held = false; turn(closest(angle)); }
      z.on('pointerup', drop); z.on('pointercancel', drop);
      z.help(hint); presses(z, press);
    }
  };

  // CHECK-UP, AGES 11-12: Grandma is the patient. Tap a picture to ask her about it.
  CLOSEUPS.pictures = {
    title: 'The picture board', hello: 'What do you want to ask Grandma about? Tap a picture.',
    art: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 690) + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      // name, the picture that Grandma shows, her face, what she says
      var ASK = { eat: ['Food', 'good', 'smile', 'I eat well.'], sleep: ['Sleep', 'sleep', 'sad', 'I slept badly.'], home: ['Home', 'love', 'happy', 'I love my home.'],
        walk: ['Walking', 'walk', 'sad', 'I walk very slowly. It’s my leg.'], leg: ['Leg', 'hurt', 'worried', 'It hurts when I stand up. It started on the stairs.'], stairs: ['Stairs', 'fall', 'worried', 'I fell on the stairs last night.'] };
      // one answer leads to the next question: walking, then her leg, then the stairs
      var LOCK = { leg: 'walk', stairs: 'leg' }, other = false;
      function open(k) { return !LOCK[k] || seen[LOCK[k]]; }
      var ids = Object.keys(ASK), now = z.demo || '', seen = {}, stuff = z.picture.querySelector('.zoom-stuff');
      function paint(key) {
        var a = ASK[now];
        stuff.innerHTML = '<g class="front">' + shadow(306, 806, 118) + who('grandma', 296, 505, 1.5, a ? a[2] : 'smile', 'hold') +
          (a ? '<g class="fade-in">' + shape('M213 20H375Q415 20 415 60V146Q415 186 375 186H318L294 220L276 186H213Q173 186 173 146V60Q173 20 213 20Z', WHITE, 5) + at(294, 103, 0, thin(PIC[a[1]](), 0.85), 1.14) + '</g>' : '') + '</g>' +
          box(576, 60, 590, 590, 34, PLUM, 5) + many(ids, function (k, i) {
            var x = 676 + (i % 3) * 195, y = 208 + Math.floor(i / 3) * 284;
            if (!open(k)) return button('data-ask="' + k + '" aria-disabled="true"', ASK[k][0] + ', locked', box(x - 84, y - 126, 168, 252, 22, '#E6E1EE', 5) + '<g opacity=".35">' + at(x, y - 30, 0, thin(PIC[k](), 0.85), 1.16) + '</g><g opacity=".6">' + words(x, y + 94, 34, ASK[k][0]) + '</g>' + at(x + 54, y - 92, 0, '<path d="M-7 -3V-9Q-7 -17 0 -17Q7 -17 7 -9V-3" fill="none" stroke="#7B7194" stroke-width="4"/><rect x="-11" y="-4" width="22" height="18" rx="5" fill="#7B7194"/>', 1.25));
            return button('data-ask="' + k + '" aria-pressed="' + (now === k) + '"', 'Ask about: ' + ASK[k][0], box(x - 84, y - 126, 168, 252, 22, now === k ? '#FFF0A8' : WHITE, 5) + (now === k ? '<rect x="' + (x - 84) + '" y="' + (y - 126) + '" width="168" height="252" rx="22" fill="none" stroke="#FFC93C" stroke-width="8"/>' : '') + at(x, y - 30, 0, thin(PIC[k](), 0.85), 1.16) + words(x, y + 94, 34, ASK[k][0]));
          });
        refocus(z, key, '[data-ask="' + now + '"]');
      }
      function hint() { z.say(seen.stairs ? 'You know what happened now. Tap “I’m done”.' : seen.leg ? 'It started on the stairs. Ask her about them.' : seen.walk ? 'She said that it’s her leg. Ask her about it.' : 'She can’t walk well. Which picture fits that?', 'thinking'); }
      function press(g, key) {
        var k = g.dataset.ask, a = ASK[k], first = !seen[k];
        if (!open(k)) { other = true; nope(z, g); z.say(!seen.walk ? (k === 'leg' ? 'You don’t know that it’s her leg yet. First ask how she walks.' : 'You don’t know about any stairs yet. First ask how she walks.') : 'Not yet. Ask about her leg first. Then you can ask about the stairs.', 'thinking'); return; }
        now = k; seen[k] = true; if (!LOCK[k] && k !== 'walk') other = true;
        paint(key);
        if (seen.stairs) z.done(other ? 'stairs' : 'pain', 'grandma', 'They found out that Grandma fell on the stairs.');
        z.say(a[3], a[2], 'grandma', first && k === 'walk' ? [['teacher', 'Good question. Now you can ask about her leg.', 'smile']] : first && k === 'leg' ? [['teacher', 'The stairs? Now you can ask about them.', 'thinking']] : null);
      }
      paint(); z.help(hint); presses(z, press);
    }
  };

  // TREATMENT, AGES 9-10: slide through the weeks and watch a bone grow back together
  CLOSEUPS.bone = {
    title: 'The bone', hello: 'Move the slider. You can watch a broken bone heal.',
    art: function () { return wall('#FBF4FC', '#EBDDF6', '#CDB8EC', 606) + '<g class="front">' + box(40, 36, 1120, 540, 36, STEEL, 5) + box(70, 66, 1060, 480, 18, '#6F86C6', 5) + '<clipPath id="bone-in"><rect x="73" y="69" width="1054" height="474" rx="16"/></clipPath></g><g class="front" clip-path="url(#bone-in)"><g class="bone-now"></g></g><g class="zoom-stuff"></g>'; },
    start: function (z) {
      var X = function (t) { return 180 + t * 140; }, t = z.demo ? z.demo[0] : 0, goal = t, seen = {}, held = false, ready = false, last = '', stuff = z.picture.querySelector('.zoom-stuff'), pic = z.picture.querySelector('.bone-now');
      var SAY = { 0: ['This is the day he broke it. The bone is in two parts.', 'worried'], 2: ['After 2 weeks, new bone starts to grow. But it’s still soft.', 'thinking'], 4: ['This is today. It’s nearly closed. But can you see the thin line?', 'thinking'], 6: ['After 6 weeks the line is gone. Now the bone is strong!', 'happy'] };
      stuff.innerHTML = '<g class="slide-all" style="touch-action:none"><g class="front">' + box(150, 672, 900, 36, 18, WHITE, 5) + '</g>' + many([0, 2, 4, 6], function (w) { return button('data-week="' + w + '"', w === 4 ? 'Week 4, today' : 'Week ' + w, '<rect x="' + (X(w) - 90) + '" y="620" width="180" height="230" fill="transparent"/>' + dot(X(w), 690, 9, INK, 0) + (w === 4 ? box(X(4) - 84, 752, 168, 62, 31, '#FFE58F', 5) + words(X(4), 795, 38, 'Today') : words(X(w), 795, 38, 'Week ' + w))); }) + '<g class="front knob">' + dot(0, 690, 38, CORAL, 5) + line('M-9 676V704M9 676V704', 5) + '</g></g>';
      var knob = z.picture.querySelector('.knob');
      function paint() { pic.innerHTML = at(600, 300, 0, thin(armBone(t), 0.86), 1.18); knob.setAttribute('transform', 'translate(' + X(t).toFixed(1) + ' 0)'); }
      function reach() { // the child stopped somewhere
        var w = Math.round(t / 2) * 2; if (Math.abs(t - w) > 0.05 || held) return;
        var key = w + '/' + Boolean(seen[6]); if (key === last) return; last = key; seen[w] = true;
        if (w === 4 && seen[6]) { ready = true; z.room({ things: { teddy: { week: 4 } } }); z.done('seen', 'tama', 'They saw that Tama’s bone is nearly healed, but not strong yet.'); z.say('There’s still a line today. So the bone isn’t ready yet.', 'thinking'); }
        else z.say(SAY[w][0], SAY[w][1]);
      }
      function hint() { if (ready) return; if (!seen[6]) z.say('Slide all the way to week 6. See how a strong bone looks.', 'thinking'); else z.say('Now slide back to today. Is the bone ready?', 'thinking'); }
      paint();
      if (z.explain) return;
      loop(z, function (dt, calm) { if (Math.abs(goal - t) < 0.004) { if (t !== goal) { t = goal; paint(); } reach(); return; } t = calm ? goal : t + (goal - t) * Math.min(1, dt * (held ? 22 : 7)); paint(); });
      function spot(e) { return Math.max(0, Math.min(6, (near(e, z.picture).x - 180) / 140)); }
      z.on('pointerdown', function (e) { if (!e.target.closest('.slide-all')) return; held = true; goal = spot(e); try { z.picture.setPointerCapture(e.pointerId); } catch (x) { /* fine without it */ } });
      z.on('pointermove', function (e) { if (held) goal = spot(e); });
      function drop() { if (!held) return; held = false; goal = Math.round(goal / 2) * 2; }
      z.on('pointerup', drop); z.on('pointercancel', drop);
      z.help(hint);
      z.on('click', function (e) { var g = e.target.closest('.zoom-tap'); if (g && !e.detail) goal = +g.dataset.week; });
      z.keys(function (g) { goal = +g.dataset.week; });
    }
  };

  // TREATMENT, AGES 11-12: two names are on the wrong x-rays. What the children wear shows which hand is whose.
  CLOSEUPS.names = {
    title: 'The X-rays', hello: 'I think somebody mixed up the names. Tap a child and ask where it hurts.',
    art: function () { return wall('#FBF4FC', '#EBDDF6', '#CDB8EC', 600) + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      // each picture shows where the bone is broken, and each child says where it hurts. Put the right name on every picture.
      var ON = ['thumb', 'little', ''], RIGHT = ['finn', 'isla', 'yara'], KIDS = ['isla', 'yara', 'finn'], KID = { finn: ['Ow! It hurts a lot, here next to my thumb.', 'worried'], isla: ['My little finger hurts.', 'sad'], yara: ['It doesn’t hurt anymore. Look, I can move all my fingers!', 'happy'] };
      var got = z.demo ? RIGHT.slice() : ['', '', ''], now = '', bad = -1, right = Boolean(z.demo), stuff = z.picture.querySelector('.zoom-stuff'), wait = later(z);
      var NO = { finn: ['', 'Here the little finger is broken. But Finn’s hand hurts next to his thumb.', 'Nothing is broken here. But Finn’s hand hurts a lot.'], isla: ['Here a bone next to the thumb is broken. But Isla’s little finger hurts.', '', 'Nothing is broken here. But Isla’s little finger hurts.'], yara: ['A bone is broken here. But Yara’s hand doesn’t hurt.', 'The little finger is broken here. But Yara can move all her fingers.', ''] };
      function name(k) { return z.names[k] || k; }
      function paint(key) {
        stuff.innerHTML = '<g class="front">' + box(40, 26, 1120, 430, 30, STEEL, 5) + '</g>' + many(ON, function (on, i) {
          var x = 230 + i * 370, k = got[i], no = bad === i, edge = no ? '#F0736D' : '#FFC93C';
          return (no ? '<g class="shake-off">' : '') + button('data-picture="' + i + '"', 'X-ray ' + (i + 1) + ', ' + (on === 'thumb' ? 'a bone next to the thumb is broken' : on ? 'the little finger is broken' : 'nothing is broken') + (k ? ', ' + name(k) : ''), box(x - 160, 48, 320, 386, 16, '#6F86C6', 5) + at(x - 8, 236, 0, thin(handPicture(on), 0.95), 1.2) + (bad === i || (now && !k) ? '<rect x="' + (x - 160) + '" y="48" width="320" height="386" rx="16" fill="none" stroke="' + edge + '" stroke-width="10"/>' : '') +
            (k ? '<g class="fade-in">' + box(x - 104, 474, 208, 62, 31, '#CFF1DD', 5) + words(x, 519, 38, name(k)) + '</g>' : '<rect x="' + (x - 104) + '" y="474" width="208" height="62" rx="31" fill="' + PAPER + '" stroke="#B9AFC9" stroke-width="4.5" stroke-dasharray="12 10"/>' + words(x, 519, 38, '?'))) + (no ? '</g>' : '');
        }) + (z.explain ? '' : many(KIDS, function (k, i) {
          var x = 222 + i * 370, y = 692, set = got.indexOf(k) >= 0;
          return button('data-child="' + k + '" aria-pressed="' + (now === k) + '"', name(k) + '. Ask where it hurts', '<rect x="' + (x - 130) + '" y="560" width="280" height="330" fill="transparent"/>' + (now === k ? box(x - 132, 562, 280, 326, 40, '#FFF0A8', 5) : '') + shadow(x, 876, 58) + who(k, x, y, 0.92, KID[k][1], 'show') + (k === 'yara' ? '' : line('M' + (x + 116) + ' ' + (y + 24) + 'l12 -12M' + (x + 122) + ' ' + (y + 42) + 'h15M' + (x + 116) + ' ' + (y + 60) + 'l12 11', 6, '#E9615C')) + (set ? dot(x - 104, 848, 21, '#BFEBD0', 4.5) + line('M' + (x - 113) + ' 848l7 8l12 -15', 5) : ''));
        })) + (bad < 0 ? '' : '<g class="shake-off front"><g class="fall-off">' + box(126 + bad * 370, 474, 208, 62, 31, '#FBD5CF', 5) + words(230 + bad * 370, 519, 38, name(now)) + '</g></g>');
        refocus(z, key, key);
      }
      function hint() { if (right) return; z.say(now ? 'Listen to where it hurts. Then look for that place in the X-rays, and tap the right one.' : 'Tap a child and ask where it hurts.', 'thinking'); }
      function press(g, key) {
        if (right) return;
        if (g.dataset.child) {
          var k = g.dataset.child; wait(); bad = -1; now = got.indexOf(k) < 0 ? k : ''; paint(key && '[data-child="' + k + '"]');
          z.say(KID[k][0], KID[k][1], k, now ? [['teacher', 'Which X-ray fits? Tap it.', 'thinking']] : null); return;
        }
        var i = +g.dataset.picture, me = '[data-picture="' + i + '"]';
        if (got[i]) { z.say('This one is done. It’s ' + name(got[i]) + '’s hand.', 'smile'); return; }
        if (!now) { z.say('Whose hand is it? Tap a child first and ask where it hurts.', 'thinking'); return; }
        if (RIGHT[i] !== now) { bad = i; paint(key && me); z.say(NO[now][i], 'thinking'); wait(function () { bad = -1; paint(key && me); }, 1500); return; }
        wait(); bad = -1; got[i] = now; now = ''; right = got.every(Boolean); paint(key && me);
        if (right) { z.done('found', 'finn', 'They found out that Finn’s and Yara’s x-rays had the wrong names. The broken bone is in Finn’s hand.'); z.say('So Finn’s bone is broken, not Yara’s! Their names were mixed up on the list.', 'surprised'); }
        else z.say('Yes, that fits. That’s ' + name(got[i]) + '’s hand. Who is next?', 'smile');
      }
      paint(); z.help(hint); presses(z, press);
    }
  };

  // WAITING ROOM, AGES 11-12: the power is out, and the battery can run only three of five things
  CLOSEUPS.power = {
    title: 'The power box', hello: 'Tap a switch to turn something on.',
    art: function () { return '<g class="zoom-back"></g><g class="zoom-stuff"></g>'; },
    start: function (z) {
      // name, what somebody says when it is on, and when it is turned off again
      var THINGS = {
        light: ['Lights', ['teacher', 'happy', 'That’s better. Now we can see each other.'], ['imani', 'worried', 'It’s so dark in here.']],
        blanket: ['Blanket', ['luna', 'happy', 'Oh, that’s warm. Thank you!'], ['luna', 'worried', 'I got wet in the rain. I’m really cold.']],
        phone: ['Phone', ['teacher', 'smile', 'Now we can call more doctors.'], ['teacher', 'thinking', 'We can’t call more doctors now.']],
        fridge: ['Fridge', ['teacher', 'smile', 'Good. The medicine stays cold.'], ['teacher', 'thinking', 'The medicine stays cold for one more hour.']],
        doors: ['Doors', ['teacher', 'smile', 'Now the doors open by themselves again.'], ['teacher', 'thinking', 'The doors won’t open by themselves now.']]
      };
      var ids = Object.keys(THINGS), on = {}, stuff = z.picture.querySelector('.zoom-stuff'), back = z.picture.querySelector('.zoom-back'), wait = later(z), full = false, view = false;
      (z.demo || []).forEach(function (k) { on[k] = true; });
      function used() { return ids.filter(function (k) { return on[k]; }).length; }
      function art(k, lit) {
        return k === 'light' ? line('M0 -78V-46', 6) + shape('M-46 6Q-40 -46 0 -48Q40 -46 46 6Z', lit ? YELLOW : '#D9D3E6', 5) + dot(0, 10, 13, lit ? '#FFF6D0' : WHITE, 5) + (lit ? line('M-34 36L-44 56M0 40V62M34 36L44 56', 6, YELLOW) : '') :
          k === 'blanket' ? shape('M-58 -32Q0 -48 58 -32V40Q0 26 -58 40Z', lit ? '#A9C6F5' : '#D9D3E6', 5) + line('M-58 14Q0 0 58 14', 5) + line('M-34 -22V6M0 -28V0M34 -22V6', 5, WHITE) + (lit ? line('M-26 -52q-8 -10 0 -20M0 -56q-8 -10 0 -20M26 -52q-8 -10 0 -20', 5, CORAL) : '') :
          k === 'phone' ? box(-31, -62, 62, 116, 14, STEEL_DARK, 5) + box(-22, -48, 44, 84, 5, lit ? '#CDEBFB' : '#7E76A0', 4) + (lit ? at(0, -4, 0, heartShape(CORAL), 0.9) : '') :
          k === 'fridge' ? box(-42, -64, 84, 118, 12, lit ? '#E4F3FD' : '#D9D3E6', 5) + line('M-42 -22H42M-28 -48V-34M-28 -8V14', 5) + line('M12 4V30M-1 17H25', 9, lit ? CORAL : '#A79FC2') + line('M-28 54V62M28 54V62', 6) :
          box(-58, -58, 116, 110, 8, '#FFF6E3', 5) + (lit ? '' : line('M0 -56V50', 5)) + box(-58, -58, lit ? 26 : 58, 110, 6, GLASS, 5) + box(lit ? 32 : 0, -58, lit ? 26 : 58, 110, 6, GLASS, 5);
      }
      function paint(key) {
        var L_ = on.light, n = used();
        back.innerHTML = L_ ? wall('#FFFAEC', '#FBEBC8', '#F6D594', 760) : wall('#DAD4EA', '#C9C1DF', '#AFA3CF', 760);
        stuff.innerHTML = '<g class="front">' + box(40, 36, 1120, 700, 40, STEEL, 5) + '<g class="cells' + (full ? ' is-full' : '') + '">' + battery(214, 126, 1.12, n) + '</g>' + words(446, 114, 38, 'Battery') + words(446, 156, 32, n === 3 ? 'All used' : 3 - n + ' left') +
          box(600, 62, 524, 128, 30, WHITE, 5) + clip('kai-top', 610, 66, 130, 119, face('kai', 680, 140, 0.52, 'smile') + at(680, 140, 0, shape('M-19 18Q0 8 19 18Q24 40 0 50Q-24 40 -19 18Z', '#E4F3FD', 6), 0.62)) + words(910, 118, 34, 'Breathing machine') + dot(796, 151, 11, GREEN, 4) + words(926, 163, 32, 'Always on') + '</g>' +
          many(ids, function (k, i) { var x = 162 + i * 219, lit = on[k]; return button('data-switch="' + k + '" aria-pressed="' + Boolean(lit) + '"', THINGS[k][0] + (lit ? ', on' : ', off'), box(x - 98, 222, 196, 482, 26, lit ? '#FFF6D6' : WHITE, 5) + at(x, 326, 0, thin(art(k, lit), 0.85), 1.16) + words(x, 460, 36, THINGS[k][0]) + toggle(x, 588, 1.05, lit)); }) + (n === 3 ? button('data-power="look"', 'See what happens', pill(600, 822, 400, 'See what happens', '#FFE58F')) : '');
        refocus(z, key, key);
      }
      // WHAT HAPPENED: what is on, what is off, and who feels it. Green is good, red hurts somebody, yellow is okay for now.
      var THEN = { light: ['Imani can see|the stairs now', 'Imani can’t see|the stairs', '#FBD5CF'], blanket: ['Luna is warm', 'Luna is still|very cold', '#FBD5CF'], phone: ['We can call|more doctors', 'We can’t call|more doctors', '#FFF0A8'], fridge: ['The medicine|stays cold', 'It stays cold|for one hour', '#FFF0A8'], doors: ['They open|by themselves', 'We push them|by hand', '#FFF0A8'] };
      function hurts() { return ['light', 'blanket'].filter(function (k) { return !on[k]; }); }
      function show() {
        back.innerHTML = on.light ? wall('#FFFAEC', '#FBEBC8', '#F6D594', 470) : wall('#CFC8E2', '#BDB3D6', '#A397C6', 470);
        stuff.innerHTML = '<g class="front">' + box(330, 24, 540, 66, 33, WHITE, 5) + words(600, 69, 36, 'What happens now') + many(ids, function (k, i) {
          var x = 128 + i * 236, lit = on[k], c = lit ? '#BFEBD0' : THEN[k][2], t = THEN[k][lit ? 0 : 1].split('|'), sad = !lit && c === '#FBD5CF';
          var pic = k === 'light' ? who('imani', x, 330, 0.98, lit ? 'happy' : 'worried', lit ? 'cheer' : 'hold') : k === 'blanket' ? at(x, 330, 0, thin(drawKid('luna', { mood: lit ? 'happy' : 'worried', arms: 'hold', mark: false }).replace(/<ellipse[^>]*opacity="\.13"\/>/, '') + (lit ? WEAR.blanket() : ''), 1.2), 0.98) + (lit ? '' : line('M' + (x - 104) + ' 396l-10 12l10 12l-10 12M' + (x + 104) + ' 396l10 12l-10 12l10 12', 6, BLUE)) : at(x, 400, 0, thin(art(k, lit), 0.85), 1.5);
          return pic + box(x - 111, 548, 222, 200, 24, c, 5) + words(x, 600, 34, THINGS[k][0] + (lit ? ' on' : ' off')) + many(t, function (l, j) { return words(x, 646 + j * 34, 28, l); }) +
            dot(x, 748, 25, c, 5) + dot(x - 8, 742, 3.8, INK, 0) + dot(x + 8, 742, 3.8, INK, 0) + line(sad ? 'M' + (x - 9) + ' 758Q' + x + ' 748 ' + (x + 9) + ' 758' : lit ? 'M' + (x - 9) + ' 753Q' + x + ' 763 ' + (x + 9) + ' 753' : 'M' + (x - 8) + ' 756H' + (x + 8), 4.5);
        }) + '</g>' + button('data-power="back"', 'Change the battery', pill(600, 838, 420, 'Change the battery', '#FFE58F'));
      }
      function look(key) {
        view = true; wait(); show(); refocus(z, key, '[data-power]'); result(); z.room({ things: { board: { on: ids.filter(function (k) { return on[k]; }) } } });
        var h = hurts(), t = h.length === 2 ? 'Look, Imani can’t see, and Luna is still cold. Is that okay, or do you want to change something?' : h[0] === 'light' ? 'Luna is warm. But Imani could fall on the dark stairs. Do you want to change something?' : h.length ? 'We can all see now. But Luna is still very cold. Do you want to change something?' : 'Nobody is cold, and nobody has to walk in the dark. You can keep it like this.';
        z.say(t, h.length ? 'thinking' : 'happy');
      }
      function result() {
        var n = used(); if (n < 3) { z.done(null); return; }
        var key = !on.blanket && !on.light ? 'both' : !on.blanket ? 'cold' : !on.light ? 'dark' : !on.phone ? 'phone' : 'doors';
        z.done(key, '', 'On: ' + ids.filter(function (k) { return on[k]; }).map(function (k) { return THINGS[k][0]; }).join(', ') + '. Off: ' + ids.filter(function (k) { return !on[k]; }).map(function (k) { return THINGS[k][0]; }).join(', ') + '.', hurts().length);
      }
      function press(g, key) {
        if (g.dataset.power === 'back') { view = false; z.done(null); paint(key && '[data-switch="light"]'); z.say('Turn one off, and then you can turn another one on.', 'smile'); return; }
        if (g.dataset.power) { look(key); return; }
        var k = g.dataset.switch; wait(); full = false;
        if (!on[k] && used() === 3) { full = true; paint(key && '[data-switch="' + k + '"]'); nope(z, g); z.say('The battery can only run three. Turn one off first.', 'thinking'); return; }
        on[k] = !on[k]; paint(key && '[data-switch="' + k + '"]'); var s = THINGS[k][on[k] ? 1 : 2]; z.say(s[2], s[1], s[0]);
        if (used() === 3) wait(function () { z.say('That’s three. Tap “See what happens”.', 'smile'); }, 2200);
      }
      paint(); z.help(function () { var n = 3 - used(); if (!n) { z.say(view ? 'Look at everybody. Are they okay?' : 'Tap “See what happens” first.', 'thinking'); return; } z.say('The battery can run ' + n + ' more ' + (n === 1 ? 'thing' : 'things') + '. Who needs what the most?', 'thinking'); }); presses(z, press);
    }
  };

  // ---------------------------------------------------------------
  // THE CHECK-UP ROOM: what a doctor does with the hands
  // ---------------------------------------------------------------
  function own(who, mood, arms, art) { // a child with other arms than the usual ones. arms: 'left', 'right' or 'both' are taken away
    return drawKid(who, { mood: mood, arms: 'down', mark: false }).replace(/<ellipse[^>]*opacity="\.13"\/>/, '').replace(/<g class="kid-arm-(left|right)">.*?<\/g>/g, function (g, side) { return arms === 'both' || arms === side ? '' : g; }) + art;
  }
  var SKIN = '#F9D8B4', CLOTH = '#BFE0F6';
  // Bao with his sore arm on a soft cushion: the upper arm goes down, the elbow bends, and the forearm lies flat.
  function armOut(mood) {
    var d = 'M-44 92L-66 113L-96 113', SLEEVE = '#FFF8EE';
    return own('bao', mood, 'left',
      shape('M-98 103H-108Q-113 97 -108 93Q-101 90 -97 96L-93 103ZM-94 102H-113Q-124 103 -124 113Q-124 124 -113 124H-94Z', SKIN, 4) + line('M-123 109H-114M-123 117H-114', 2.6) +
      '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="32" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + SLEEVE + '" stroke-width="24" stroke-linejoin="round" stroke-linecap="round"/>' +
      line('M-66 101Q-62 106 -56 105', 2.8, '#D9CDB8') + line('M-95 100V126', 13) + line('M-95 100V126', 5.5, WHITE));
  }
  function armTable(x, y, s) { return box(x - 156 * s, y + 143 * s, 106 * s, 14 * s, 8, WOOD, 5) + box(x - 116 * s, y + 156 * s, 22 * s, 47 * s, 4, WOOD_DARK, 5) + box(x - 146 * s, y + 125 * s, 88 * s, 20 * s, 22, PLUM, 5); }
  var ARMSPOT = { shoulder: [-43, 92], elbow: [-70, 113], hand: [-110, 113] };

  CLOSEUPS.check = {
    title: 'Bao’s arm', hello: 'My arm hurts. Please be careful!', who: 'bao', mood: 'worried',
    art: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 560) + box(-20, 820, 1240, 100, 0, '#E9F1F4', 5) + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      var X = 556, Y = 345, S = 2.6, stuff = z.picture.querySelector('.zoom-stuff'), now = '', seen = {}, put = '', wrong = false, wait = later(z);
      var PARTS = { shoulder: ['Shoulder', 'That’s okay.', 'smile'], elbow: ['Elbow', 'Ouch! That hurts.', 'sad'], hand: ['Hand', 'That tickles!', 'happy'] }, ids = Object.keys(PARTS);
      function paint(key) {
        var mood = put ? (put === 'elbow' ? 'smile' : 'surprised') : now ? PARTS[now][2] : 'worried', right = put === 'elbow', open = ids.every(function (k) { return seen[k]; });
        stuff.innerHTML = '<g class="front">' + shadow(X, 868, 190) + armTable(X, Y, S) + at(X, Y, 0, thin(armOut(mood), 0.62), S) + '</g>' +
          (many(ids, function (k) {
            var x = X + ARMSPOT[k][0] * S, y = Y + ARMSPOT[k][1] * S, sad = k === 'elbow';
            return button('data-part="' + k + '" aria-pressed="' + (now === k) + '"', PARTS[k][0] + (seen[k] ? (sad ? ', that hurts' : ', that is okay') : ''), '<circle cx="' + x + '" cy="' + y + '" r="40" fill="transparent"/>' + dot(x, y, 25, seen[k] ? (sad ? '#F7A79D' : '#BFEBD0') : PAPER, 4.5) + (now === k ? '<circle cx="' + x + '" cy="' + y + '" r="31" fill="none" stroke="#FFC93C" stroke-width="7"/>' : '') + (seen[k] ? dot(x - 8, y - 5, 3.6, INK, 0) + dot(x + 8, y - 5, 3.6, INK, 0) + line(sad ? 'M' + (x - 8) + ' ' + (y + 11) + 'Q' + x + ' ' + (y + 3) + ' ' + (x + 8) + ' ' + (y + 11) : 'M' + (x - 8) + ' ' + (y + 5) + 'Q' + x + ' ' + (y + 14) + ' ' + (x + 8) + ' ' + (y + 5), 4.5) : words(x, y + 11, 32, '?')));
          })) +
          '<g class="front">' + box(846, 130, 322, 430, 24, WOOD, 5) + box(866, 160, 282, 380, 12, WHITE, 5) + box(937, 108, 140, 44, 14, STEEL, 5) + words(1007, 212, 36, 'Your notes') + words(1007, 256, 28, open ? 'Where does it hurt?' : 'Check his arm first') + '</g>' +
          many(ids, function (k, i) { var y = 320 + i * 82, on = put === k; return button('data-note="' + k + '" aria-pressed="' + on + '"' + (open ? '' : ' aria-disabled="true"'), 'Write down: ' + PARTS[k][0] + (open ? '' : '. Check all three places first'), open ? box(884, y - 33, 246, 66, 33, on ? (right ? '#BFEBD0' : '#F7A79D') : put ? WHITE : '#FFF0A8', on ? 6 : 4.5) + words(1007, y + 12, 36, PARTS[k][0]) : '<rect x="884" y="' + (y - 33) + '" width="246" height="66" rx="33" fill="#F1EEF5" stroke="#C9C2D6" stroke-width="4"/><g opacity=".5">' + words(990, y + 12, 36, PARTS[k][0]) + '</g>' + at(1102, y, 0, '<path d="M-7 -3V-9Q-7 -17 0 -17Q7 -17 7 -9V-3" fill="none" stroke="#8E84A6" stroke-width="4"/><rect x="-11" y="-4" width="22" height="18" rx="5" fill="#8E84A6"/>')); });
        refocus(z, key, key);
      }
      function press(g, key) {
        if (g.dataset.part) { if (put) return; now = g.dataset.part; seen[now] = true; paint(key && '[data-part="' + now + '"]'); z.say(PARTS[now][1], PARTS[now][2], 'bao', ids.every(function (k) { return seen[k]; }) ? [['teacher', 'You checked all three. Now tap your notes.', 'smile']] : undefined); return; }
        if (put === 'elbow') return;
        if (!ids.every(function (k) { return seen[k]; })) { nope(z, g); z.say('Your notes are still locked. Check all three places first.', 'thinking'); return; }
        put = g.dataset.note; paint(key && '[data-note="' + put + '"]');
        if (put === 'elbow') { z.done(wrong ? 'more' : 'first', '', 'They touched Bao’s arm gently and wrote down that his elbow hurts.'); z.say('Yes, that’s the place.', 'smile', 'bao'); }
        else { wrong = true; nope(z, g); z.say('No, not there!', 'surprised', 'bao'); wait(function () { put = ''; paint(); }, 1700); }
      }
      z.help(function () { if (put === 'elbow') return; z.say(ids.every(function (k) { return seen[k]; }) ? 'Where did Bao say “ouch”? Tap that place in your notes.' : 'Touch all three circles. Look at his face each time.', 'thinking'); });
      paint(); presses(z, press);
    }
  };

  // THE SLING: one wide cloth. It holds the forearm in front of the tummy, and its two ends go up and around the neck.
  var POCKET = 'M-61 100Q-69 121 -51 129Q-20 136 10 127Q18 117 17 101Q-20 108 -61 100Z', TIED = 'M-33 50L-61 97Q-70 120 -51 129Q-20 136 10 127Q18 117 18 101L22 50H7L1 98Q-18 102 -36 98L-14 50Z';
  function slingArt(tied) {
    return shape(tied ? TIED : POCKET, CLOTH, 3.8) + line('M-53 119Q-20 128 9 117', 2.8, '#8FBFE0') + (tied ? line('M-36 98L-50 106M1 98L8 105', 2.8, '#8FBFE0') + shape('M14 78L4 89L14 92ZM16 78L28 87L18 92Z', CLOTH, 3) + dot(15, 77, 6, CLOTH, 3.4) : '');
  }
  // The arm and the sling are under the chin, so they are drawn before the head
  function dressed(art, id) {
    if (!id) return art;
    if (LIMB[id]) return LIMB[id](art);
    if (id === 'fever') return root.KidventureKids.blushes.reduce(function (a, c) { return a.split(c).join('#E9615C'); }, art); // red, hot cheeks
    var arm = (art.match(/<g class="kid-arm-left">.*?<\/g>/) || [])[0];
    if (id === 'jab' && arm) return art.replace(arm, function () { return bareArm() + jabPlaster(); });
    if (!/^sling/.test(id)) return art + WEAR[id](art);
    // The hand lies in front of the cloth, and the pocket of his dungarees is under it
    return art.replace(arm, '').replace(/<path[^>]*fill="#FBC3BB"[^>]*>/, '').replace('<g class="kid-head">', function (g) { return arm + slingArt(id === 'sling') + dot(23, 111, 15.4, handOf(art), 4) + line('M31 104Q35 103 36 105M33 111H38M31 118Q35 119 36 117', 2.8) + g; });
  }
  WEAR.boot = function () { return shape('M-37 150Q-22 145 -7 150V176Q2 180 1 197H-42V176Z', '#C9D6EC', 3.8) + line('M-37 160H-7M-38 172H-6', 5.5, '#8FA3C8') + line('M-42 192H1', 4, '#8FA3C8'); };
  // Every picture on a card sits in the middle of its place and has about the same size, however it was drawn
  function centred(art, x, y, w, h) { return '<g data-centre="' + [x, y, w, h].join(' ') + '">' + art + '</g>'; }
  function settle(box_) {
    Array.prototype.forEach.call(box_.querySelectorAll('[data-centre]'), function (g) {
      var b = g.getBBox(), c = g.getAttribute('data-centre').split(' ').map(Number); if (!b.width) return;
      var s = Math.min(1.2, c[2] / b.width, c[3] / b.height);
      g.setAttribute('transform', 'translate(' + (c[0] - (b.x + b.width / 2) * s).toFixed(1) + ' ' + (c[1] - (b.y + b.height / 2) * s).toFixed(1) + ') scale(' + s.toFixed(3) + ')');
    });
  }
  // THREE TOOLS. What the doctor finds goes into the notes.
  CLOSEUPS.tools = {
    kid: 'anya', first: 'bored', T: { heart: ['Heart', 'Good', 'Is my heart loud?', 'smile', 'Note: Her heart sounds good.', 'smile', 'Stethoscope'], eyes: ['Eyes', 'Sleepy', 'That’s bright!', 'surprised', 'Note: Her eyes look sleepy.', 'thinking', 'Light'], heat: ['Temperature', 'Fine', 'Am I too hot?', 'thinking', 'Note: Her temperature is fine.', 'smile', 'Thermometer'] }, result: 'Heart good, temperature fine, eyes sleepy.', title: 'Anya’s check-up', hello: 'Pick a tool, and we’ll see what it tells us.',
    art: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 560) + box(-20, 820, 1240, 100, 0, '#E9F1F4', 5) + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      var who_ = this.kid, hot = this.hot, first = this.first, result = this.result, X = 320, Y = 366, S = 2.3, stuff = z.picture.querySelector('.zoom-stuff'), now = '', seen = {}, again = false;
      var T_ = this.T, ids = Object.keys(T_);
      function torch() { return box(-16, -8, 32, 84, 10, BLUE, 5) + shape('M-26 -34H26L16 -6H-16Z', STEEL, 5) + box(-8, 20, 16, 18, 6, WHITE, 4); }
      function heat() { return shape('M-15 -62Q0 -76 15 -62V22A28 28 0 1 1 -15 22Z', WHITE, 5) + dot(0, 42, 16, CORAL, 0) + line('M0 42V-18', 10, CORAL) + line('M22 -44H32M22 -24H32M22 -4H32', 4); }
      function piece(x, y) { return dot(x, y, 34, STEEL, 5) + dot(x, y, 21, WHITE, 4.5); }
      function icon(k, x, y) { return centred(k === 'eyes' ? at(0, 0, 20, torch()) : k === 'heat' ? at(0, 0, 14, heat()) : thin(steth(0.98), 1.1), x, y, 116, 142); }
      function paint(key) {
        var mood = now ? T_[now][3] : first, tube = 'M' + X + ' ' + (Y + 128 * S) + 'C' + X + ' 830 588 850 588 676', ears = 'M588 676Q546 650 546 586Q546 544 565 522M588 676Q630 650 630 586Q630 544 611 522';
        stuff.innerHTML = '<g class="front">' + shadow(X, 830, 170) + at(X, Y, 0, thin(dressed(drawKid(who_, { mood: now === 'eyes' ? (who_ === 'mika' || hot ? 'sad' : 'smile') : mood, arms: 'down', mark: false }).replace(/<ellipse[^>]*opacity="\.13"\/>/, ''), who_ === 'mika' || hot ? 'fever' : ''), 0.62), S) +
          (now === 'heart' ? line(tube, 21) + line(ears, 17) + line(ears, 8, STEEL) + line(tube, 11, TEAL) + dot(565, 520, 11, PLUM, 5) + dot(611, 520, 11, PLUM, 5) + piece(X, Y + 116 * S) :
            now === 'eyes' ? flat('M' + (X + 236) + ' ' + (Y - 48) + 'L' + (X + 20) + ' ' + (Y - 66) + 'V' + (Y + 92) + 'L' + (X + 236) + ' ' + (Y + 2) + 'Z', '#FFF0A8', 0.6) + at(X + 258, Y - 24, -90, torch(), 1.05) :
            now === 'heat' ? at(X + 252, Y + 60, 0, heat(), 1.25) : '') + '</g>' +
          '<g class="front">' + box(668, 60, 490, 360, 24, WOOD, 5) + box(690, 92, 446, 308, 12, WHITE, 5) + box(838, 38, 150, 46, 14, STEEL, 5) + words(913, 146, 38, 'Your notes') + many(ids, function (k, i) { var y = 214 + i * 74; return line('M712 ' + (y + 22) + 'H1114', 3, '#DCD5E6') + words(720, y + 4, 34, T_[k][0]).replace('text-anchor="middle"', 'text-anchor="start"') + (seen[k] ? '<g class="fade-in">' + pill(1040, y - 8, 148, T_[k][1], '#BFEBD0').replace(/height="72"/, 'height="54"').replace(/y="[\d.]+"/, 'y="' + (y - 35) + '"').replace(/font-size="40"/, 'font-size="32"').replace(/(<text x="[\d.]+" y=")[\d.]+/, '$1' + (y + 3)) + '</g>' : ''); }) + '</g>' +
          many(ids, function (k, i) { var x = 745 + i * 168; return button('data-tool="' + k + '" aria-pressed="' + (now === k) + '"', T_[k][6] + (seen[k] ? ', used' : ''), box(x - 77, 450, 154, 250, 24, now === k ? '#FFF0A8' : WHITE, 5) + icon(k, x, 548) + words(x, 672, 34, { heart: 'Listen', eyes: 'Look', heat: 'Measure' }[k])); });
        settle(stuff); refocus(z, key, key);
      }
      function press(g, key) {
        now = g.dataset.tool; if (seen[now]) again = true; seen[now] = true; paint(key && '[data-tool="' + now + '"]');
        if (ids.every(function (k) { return seen[k]; })) z.done(again ? 'again' : 'once', '', result);
        z.say(T_[now][2], T_[now][3], who_, [['teacher', T_[now][4], T_[now][5]]]);
      }
      z.help(function () { z.say('Look at your notes. Which part is still empty?', 'thinking'); });
      paint(); presses(z, press);
    }
  };

  // TWO LEGS: one is fine, one is sore. What is different?
  CLOSEUPS.legs = {
    title: 'Grandma’s legs', hello: 'Look at one leg, and then at the other. What is different?',
    art: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 640) + box(-20, 800, 1240, 120, 0, '#E9F1F4', 5) + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      var A = 330, B = 700, stuff = z.picture.querySelector('.zoom-stuff'), found = {}, miss = '';
      var REAL = { mark: ['Yes, there.', 'worried', 'grandma', 'Blue mark'], ankle: ['This ankle is much thicker!', 'surprised', 'grandma', 'Thick ankle'], shoe: ['I can’t close this shoe today.', 'sad', 'grandma', 'Open shoe'] }, ids = Object.keys(REAL);
      function leg(x, sore) {
        var a = sore ? 88 : 60; // half as thick as the ankle is wide
        return shadow(x, 816, 150) + shape('M' + (x - 82) + ' 120C' + (x - 96) + ' 300 ' + (x - 92) + ' 420 ' + (x - 62) + ' 520C' + (x - 56) + ' 570 ' + (x - a) + ' 600 ' + (x - a) + ' 650V730H' + (x + a) + 'V650C' + (x + a) + ' 600 ' + (x + 56) + ' 570 ' + (x + 62) + ' 520C' + (x + 92) + ' 420 ' + (x + 96) + ' 300 ' + (x + 82) + ' 120Z', SKIN, 5) +
          line('M' + (x - 34) + ' 250Q' + x + ' 274 ' + (x + 34) + ' 250', 5, '#E3B58A') +
          (sore ? shape('M' + (x - 26) + ' 402Q' + (x - 6) + ' 372 ' + (x + 24) + ' 388Q' + (x + 46) + ' 416 ' + (x + 22) + ' 446Q' + (x - 14) + ' 458 ' + (x - 30) + ' 434Z', '#A9B2E6', 0.1) + shape('M' + (x - 8) + ' 408Q' + (x + 8) + ' 398 ' + (x + 20) + ' 412Q' + (x + 18) + ' 432 ' + (x - 2) + ' 432Z', '#8792D8', 0.1) : '') +
          at(x, 0, 0, sore ? openShoe() : tiedShoe());
      }
      function lace(d) { return line(d, 15) + line(d, 7.5, WHITE); }
      function sole(w) { return box(-w, 788, w * 2, 28, 14, WHITE, 5); }
      // tied: the two sides meet, the laces cross, and there is a bow on top
      function tiedShoe() {
        return shape('M-70 688Q0 716 70 688C80 728 106 748 106 802H-106C-106 748 -80 728 -70 688Z', CORAL, 5) + shape('M-20 704Q0 710 20 704L15 768Q0 778 -15 768Z', '#FBD3CD', 4) + sole(114) +
          lace('M-30 768L30 744M30 768L-30 744') + lace('M0 722C-24 690 -66 696 -58 718C-52 736 -20 732 0 722C24 690 66 696 58 718C52 736 20 732 0 722') + lace('M0 722L-24 752M0 722L24 752') + box(-10, 712, 20, 20, 8, WHITE, 4);
      }
      // open: the ankle is too thick, so the sides stand apart, the laces hang down, and you can see the inside
      function openShoe() {
        return shape('M-96 694H96L40 784H-40Z', '#D8766C', 5) + shape('M-36 706Q0 690 36 706L22 786H-22Z', '#FBD3CD', 5) +
          shape('M-92 684Q-116 674 -130 690C-124 736 -132 760 -132 802H132C132 760 124 736 130 690Q116 674 92 684Q66 752 0 770Q-66 752 -92 684Z', CORAL, 5) + sole(140) +
          many([-1, 1], function (d) { return dot(d * 102, 706, 6.5, INK, 0) + lace('M' + d * 82 + ' 740C' + d * 112 + ' 736 ' + d * 122 + ' 762 ' + d * 104 + ' 782S' + d * 118 + ' 832 ' + d * 158 + ' 822'); });
      }
      function skirt(x) { return shape('M' + (x - 150) + ' -20H' + (x + 150) + 'L' + (x + 166) + ' 150Q' + x + ' 186 ' + (x - 166) + ' 150Z', TEAL, 5); }
      var AREA = { mark: [0, 414, 74, 70], ankle: [0, 610, 118, 58], shoe: [0, 754, 168, 82], knee: [0, 258, 84, 66] };
      function paint(key) {
        var spots = [];
        ['knee', 'mark', 'ankle', 'shoe'].forEach(function (k) { spots.push([k, A, REAL[k] ? k : 'same-' + k], [k, B, 'same-b-' + k]); });
        stuff.innerHTML = '<g class="front">' + leg(A, true) + leg(B, false) + skirt((A + B) / 2 - 185) + skirt((A + B) / 2 + 185) + shape('M' + (A - 176) + ' -20H' + (B + 176) + 'V136Q' + (A + B) / 2 + ' 190 ' + (A - 176) + ' 136Z', TEAL, 5) + words(A, 872, 38, 'Sore leg') + words(B, 872, 38, 'Healthy leg') + '</g>' +
          many(spots, function (s) { var a = AREA[s[0]], x = s[1] + a[0]; return button('data-spot="' + s[2] + '"', (s[1] === A ? 'Sore leg, ' : 'Healthy leg, ') + ({ mark: 'middle', knee: 'knee' }[s[0]] || s[0]) + (found[s[2]] ? ', different' : ''), '<ellipse cx="' + x + '" cy="' + a[1] + '" rx="' + a[2] + '" ry="' + a[3] + '" fill="transparent"' + (found[s[2]] ? ' stroke="#FFC93C" stroke-width="10"' : miss === s[2] ? ' stroke="#B9AFC9" stroke-width="6" stroke-dasharray="12 11"' : '') + '/>'); }) +
          '<g class="front">' + box(930, 200, 236, 350, 24, WHITE, 5) + words(1048, 256, 34, 'Different') + many(ids, function (k, i) { var y = 322 + i * 84; return found[k] ? '<g class="fade-in">' + box(948, y - 34, 200, 62, 31, '#FFF0A8', 5) + words(1048, y + 7, 29, REAL[k][3]) + '</g>' : '<rect x="948" y="' + (y - 34) + '" width="200" height="62" rx="31" fill="none" stroke="#CFC8DC" stroke-width="4" stroke-dasharray="11 10"/>'; }) + '</g>';
        refocus(z, key, key);
      }
      function press(g, key) {
        var k = g.dataset.spot, r = REAL[k]; miss = r ? '' : k; if (r) found[k] = true; paint(key && '[data-spot="' + k + '"]');
        if (ids.every(function (i) { return found[i]; })) z.done('all', '', 'They found the blue mark, the thick ankle and the shoe that does not close.');
        if (r) z.say(r[0], r[1], r[2]); else z.say('Look at the other leg too. Is it really different there?', 'thinking');
      }
      z.help(function () { var n = ids.filter(function (k) { return !found[k]; }).length; z.say('There ' + (n === 1 ? 'is 1 more place' : 'are ' + n + ' more places') + ' to find. Go from the knee down to the shoe.', 'thinking'); });
      paint(); presses(z, press);
    }
  };

  // TWO X-RAYS: a healthy leg and Grandma's leg. One bone has a thin line in it.
  function legPicture(crack) {
    var B = '#F4F8FF', SOFT = '#8DA1DC';
    return flat('M-72 -290C-88 -140 -70 -20 -52 70C-52 120 -66 150 -64 206H150Q176 176 150 146Q90 116 60 70C74 -20 90 -140 72 -290Z', SOFT) +
      shape('M-38 -290Q-46 -262 -26 -238Q-14 -80 -22 48Q-34 74 -24 92H30Q42 72 30 48Q16 -80 26 -238Q44 -262 36 -290Z', B, 4) + shape('M48 -284Q40 -262 47 -244L42 60Q36 84 48 98Q62 88 57 62L58 -244Q64 -266 58 -284Z', B, 4) +
      shape('M-26 104Q4 92 40 106Q52 122 38 138H-16Q-34 126 -26 104Z', B, 4) + shape('M-52 146Q-30 134 6 146Q14 166 2 188H-44Q-62 172 -52 146Z', B, 4) + many([[34, 156, 34, 30], [74, 162, 34, 24], [112, 170, 32, 18]], function (b) { return box(b[0] - b[2] / 2, b[1] - b[3] / 2 + 6, b[2], b[3], 8, B, 4); }) +
      (crack ? line('M-22 -12L-6 -26L2 -14L16 -30L21 -26', 7) : '');
  }
  CLOSEUPS.compare = {
    title: 'Two X-rays', hello: 'One leg is healthy, so you can compare them.',
    art: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 700) + box(60, 36, 1080, 700, 30, STEEL, 6) + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      var P = [336, 864], stuff = z.picture.querySelector('.zoom-stuff'), found = false, right = false, miss = '';
      var AREA = { top: [0, -215, 74, 52], crack: [2, -20, 74, 60], ankle: [4, 104, 80, 42], foot: [70, 172, 100, 34] };
      function paint(key) {
        stuff.innerHTML = '<g class="front">' + many(P, function (x, i) { return box(x - 236, 70, 472, 560, 18, '#6F86C6', 5) + clip('leg-in-' + i, x - 233, 73, 466, 554, at(x - 26, 376, 0, legPicture(i === 1), 1)) + words(x, 694, 40, i ? 'Grandma’s leg' : 'Healthy leg'); }) + '</g>' +
          many([0, 1], function (i) { return many(Object.keys(AREA), function (k) { var a = AREA[k], id = i + k, x = P[i] - 26 + a[0], on = id === '1crack' && found; return button('data-look="' + id + '"', (i ? 'Grandma’s leg' : 'Healthy leg') + ', ' + { top: 'top of the bone', crack: 'middle of the bone', ankle: 'ankle', foot: 'foot' }[k] + (on ? ', a thin line' : ''), '<ellipse cx="' + x + '" cy="' + (376 + a[1]) + '" rx="' + a[2] + '" ry="' + a[3] + '" fill="transparent"' + (on ? ' stroke="#FFC93C" stroke-width="10"' : miss === id ? ' stroke="#DDE4FA" stroke-width="6" stroke-dasharray="12 11"' : '') + '/>'); }); }) +
          (found ? button('data-say="no"', 'Nothing is broken', right ? '' : pill(336, 806, 430, 'Nothing is broken', WHITE)) + button('data-say="yes"', 'The bone has a crack', pill(864, 806, 470, 'The bone has a crack', right ? '#BFEBD0' : WHITE)) : '<g class="front">' + words(600, 820, 40, 'Step 1: Tap the place that looks different.') + '</g>');
        refocus(z, key, key);
      }
      function press(g, key) {
        if (right) return;
        if (g.dataset.look) { var k = g.dataset.look; if (k === '1crack') { found = true; miss = ''; paint(key && '[data-say="no"]'); z.say('You found a thin line. Step 2: choose what it shows.', 'thinking'); return; } miss = k; paint(key && '[data-look="' + k + '"]'); z.say(k === '0crack' || k.charAt(0) === '0' ? 'That is the healthy leg. Is Grandma’s leg the same there?' : 'The healthy leg has that too. Keep looking.', 'thinking'); return; }
        if (g.dataset.say === 'no') { nope(z, g); z.say('Look at the line again. Does the healthy bone have one?', 'thinking'); return; }
        right = true; paint(key && '[data-say="yes"]'); z.done('crack', '', 'They compared the X-rays and found a small crack in the bone.'); z.say('I see it too. That’s a small crack.', 'smile');
      }
      z.help(function () { z.say(found ? 'You found the line. Now decide what it shows.' : 'Follow the big bone from top to bottom, first in one picture and then in the other.', 'thinking'); });
      paint(); presses(z, press);
    }
  };

  // ---------------------------------------------------------------
  // A TREATMENT IN THREE STEPS. The dashed shape on the patient shows where the next step is.
  //   order, shown: ids   text: id -> [name, what the patient says, face]   icon, hint, draw(step, mood)
  // ---------------------------------------------------------------
  function steps(c) {
    return {
      title: c.title, hello: c.hello, who: c.who, mood: c.mood,
      art: function () { return c.room() + '<g class="zoom-stuff"></g>'; },
      start: function (z) {
        var X = 330, Y = 345, S = 2.6, stuff = z.picture.querySelector('.zoom-stuff'), step = 0, taps = 0;
        // Younger children are told every step, and the next card is yellow. Older ones get a question that helps them to find it.
        function next(n) { return c.tell ? c.tell[n] : c.help[n]; }
        function blink() { var l = stuff.querySelector('.next-step'); if (!l) return; l.classList.remove('is-asking'); void l.getBoundingClientRect(); l.classList.add('is-asking'); }
        function paint(key) {
          if (c.tell && z.steps) z.steps(c.order.map(function (k) { return c.text[k][0]; }), step); // without tell, the child finds the order out
          var mood = step ? c.text[c.order[step - 1]][2] : c.first || 'worried', hint = c.hints[step];
          stuff.innerHTML = '<g class="front">' + shadow(X, 868, 190) + at(X, Y, 0, thin(c.draw(step, mood, taps).replace(/<ellipse[^>]*opacity="\.13"\/>/, '') + (hint ? '<path d="' + hint + '" fill="#FFE58F" fill-opacity="' + (step ? 0.16 : 0.5) + '" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round" stroke-dasharray="7 5"/>' : ''), 0.62), S) + '</g>' +
            many(c.shown, function (k, i) {
              var x = 716 + i * 182, n = c.order.indexOf(k), on = n < step, now = c.tell && n === step, dim = c.tell && n > step;
              return button('data-step="' + k + '" aria-pressed="' + on + '"', c.text[k][0] + (on ? ', done' : ''), box(x - 80, 250, 160, 250, 24, on ? '#E9F8F0' : WHITE, 5) + (now ? '<g class="next-step">' + lit(x - 73, 257, 146, 236, 18) + '</g>' : '') + '<g' + (dim ? ' opacity=".5"' : '') + '>' + centred(c.icon(k, 0, 0, on), x, 366, 112, 112) + words(x, 470, 30, c.text[k][0]) + '</g>' + (on ? dot(x - 52, 280, 21, '#BFEBD0', 4.5) + line('M' + (x - 61) + ' 281l7 7l12 -15', 5) : c.tell ? dot(x - 52, 280, 21, now ? YELLOW : WHITE, 4.5) + words(x - 52, 291, 30, n + 1) : ''));
            });
          stuff.innerHTML += meter();
          settle(stuff); refocus(z, key, key);
        }
        // A step that has to be done a few times gets a bar. Every time fills one part of it.
        function meter() {
          var k = Object.keys(c.more || {}).filter(function (id) { return step >= c.order.indexOf(id); })[0]; if (!k) return '';
          var all = c.more[k].length + 1, n = step > c.order.indexOf(k) ? all : taps, w = 476 / all;
          return '<g class="front">' + box(636, 536, 524, 170, 24, WHITE, 5) + '<text x="664" y="590" font-family="Fredoka, sans-serif" font-weight="600" font-size="34" fill="' + INK + '">' + c.meter + '</text>' + words(1078, 590, 34, n + ' of ' + all) +
            many(range(all), function (i) { var x = 660 + i * w; return box(x + 4, 616, w - 8, 60, 18, '#EEF2F8', 5) + (i < n ? '<g' + (i === n - 1 ? ' class="fill-in"' : '') + '>' + box(x + 4, 616, w - 8, 60, 18, n === all ? '#8CDBAE' : '#A9DDF8', 5) + '</g>' : ''); }) + '</g>';
        }
        function press(g, key) {
          var k = g.dataset.step, n = c.order.indexOf(k);
          if (n < step) { z.say(step === c.order.length ? 'You did all three steps. Now tap “I’m done”.' : 'You did that one already. ' + next(step), 'smile'); blink(); return; }
          if (n > step) { nope(z, g); z.say(c.early[k][step], 'thinking'); blink(); return; }
          if (c.more && c.more[k] && taps < c.more[k].length) { taps++; paint(key && '[data-step="' + k + '"]'); z.say(c.more[k][taps - 1][0], c.more[k][taps - 1][1], c.kid, [['teacher', c.more[k][taps - 1][2], 'smile']]); return; }
          step++; paint(key && '[data-step="' + k + '"]'); if (step === c.order.length) z.done('on', '', c.note); z.say(c.text[k][1], c.text[k][2], c.kid, [['teacher', step < c.order.length ? next(step) : 'All done! Now tap “I’m done”.', 'smile']]);
        }
        z.help(function () { if (step < c.order.length) { z.say(next(step), 'thinking'); blink(); } });
        paint(); presses(z, press);
      }
    };
  }
  var ROOMS = {
    check: function () { return wall('#EFFAF8', '#D3EFEA', '#A4DCD5', 560) + box(-20, 820, 1240, 100, 0, '#E9F1F4', 5); },
    ward: function () { return wall('#FBF4FC', '#EBDDF6', '#CDB8EC', 560) + box(-20, 820, 1240, 100, 0, '#F1EDF6', 5); },
    wait: function () { return wall('#FFFAEC', '#FBEBC8', '#F6D594', 560) + box(-20, 820, 1240, 100, 0, '#F6F0E6', 5); }
  };
  function cottonArt(s) { return shape('M-40 24C-66 22 -64 -10 -42 -12C-44 -40 -8 -48 4 -28C24 -46 56 -24 44 -4C64 6 54 30 34 26C22 42 -18 42 -40 24Z', WHITE, 4.5 / (s || 1)); }
  function needleArt(s) { s = s || 1; return line('M-60 0H-34', 4 / s) + box(-34, -13, 66, 26, 6, '#E8F5FE', 4.5 / s) + box(-28, -9, 32, 18, 3, SKY, 0) + line('M32 0H56', 9 / s) + box(54, -17, 11, 34, 4, PLUM, 4.5 / s); }
  function handIcon(x, y, skin) {
    return at(x, y + 6, 0, many([[-27, -20], [-9, -34], [9, -34], [27, -20]], function (f) { return line('M' + f[0] * 0.8 + ' 14L' + f[0] + ' ' + f[1], 23) + line('M' + f[0] * 0.8 + ' 14L' + f[0] + ' ' + f[1], 14, skin); }) + line('M26 26L46 8', 23) + shape('M-32 8H32V26Q30 48 0 48Q-30 48 -32 26Z', skin, 5) + line('M24 24L46 8', 14, skin) + flat('M-28 10H28V22H-28Z', skin) + line('M-52 -34l-10 -10M-28 -58l-4 -14M28 -58l4 -14', 5, CORAL));
  }

  var CAST_HINTS = ['M-62 92Q-66 86 -58 82L-40 82L-34 94H6V127H-56Q-70 126 -68 110Z', 'M-62 92Q-66 86 -58 82L-40 82L-34 94H6V127H-56Q-70 126 -68 110Z', 'M20 91A20 20 0 1 1 19.9 91Z'];
  var SLING_ICON = function (k, x, y) { return k === 'cloth' ? at(x, y, 0, shape('M-62 -30H62L6 44Q0 50 -6 44Z', CLOTH, 5) + line('M-36 -14H36', 4, '#8FBFE0')) : k === 'knot' ? at(x, y, 0, shape('M0 0L-46 -28Q-56 0 -46 28ZM0 0L46 -28Q56 0 46 28Z', CLOTH, 5) + shape('M-6 8L-24 52H-4L4 10ZM6 8L24 52H4L-4 10Z', CLOTH, 5) + dot(0, 0, 14, CLOTH, 5)) : handIcon(x, y, SKIN); };
  var CAST_HINTS_RIGHT = ['M62 92Q66 86 58 82L40 82L34 94H-6V127H56Q70 126 68 110Z', 'M62 92Q66 86 58 82L40 82L34 94H-6V127H56Q70 126 68 110Z', 'M-20 91A20 20 0 1 0 -19.9 91Z'];
  var LEG_HINTS = { left: ['M-40 150H-2V174Q5 184 3 202H-45Q-47 184 -40 174Z', 'M-40 150H-2V174Q5 184 3 202H-45Q-47 184 -40 174Z', 'M-21 181A18 11 0 1 1 -21.1 181Z'], right: ['M40 150H2V174Q-5 184 -3 202H45Q47 184 40 174Z', 'M40 150H2V174Q-5 184 -3 202H45Q47 184 40 174Z', 'M21 181A18 11 0 1 1 20.9 181Z'] };
  var CAST_ICON = function (k, x, y) { return k === 'fingers' ? handIcon(x, y, '#BE8058') : at(x, y, 0, box(-46, -40, 92, 84, 14, k === 'soft' ? '#DDEBFA' : WHITE, 5) + oval(-46, 2, 15, 42, k === 'soft' ? '#C4DAF2' : '#EDE9F5', 5) + (k === 'soft' ? line('M-8 -40V44M18 -40V44', 3.4, '#A9C6E6') : line('M-14 -24L4 28M8 -30L28 26', 3.4, '#CFC8E6') + line('M-20 -8H34M-16 14H34', 3.4, '#CFC8E6'))); };
  var MASK_ICON = function (k, x, y, on) { return k === 'mask' ? at(x, y, 0, line('M-34 -14L-58 -26M34 -14L58 -26', 5) + shape('M-38 -18Q0 -44 38 -18Q46 26 0 46Q-46 26 -38 -18Z', '#E4F3FD', 5) + dot(0, 12, 10, WHITE, 4.5)) : k === 'power' ? toggle(x, y, 0.72, on) : at(x, y, 0, line('M-50 -18H14Q34 -18 34 -34Q34 -48 20 -48Q8 -48 8 -38M-50 4H40Q58 4 58 20Q58 34 44 34Q32 34 32 24M-50 26H4', 14) + line('M-50 -18H14Q34 -18 34 -34Q34 -48 20 -48Q8 -48 8 -38M-50 4H40Q58 4 58 20Q58 34 44 34Q32 34 32 24M-50 26H4', 6, SKY)); };
  var KNEE_ICON = function (k, x, y) { return k === 'water' ? at(x, y, 0, shape('M0 -50C-34 -8 -36 40 0 42C36 40 34 -8 0 -50Z', SKY, 5) + line('M-14 14Q-12 26 0 28', 5, WHITE)) : k === 'plaster' ? at(x, y, -30, thin(plaster(96), 1.2), 1.15) : at(x, y, 0, line('M-34 -40L20 -8L-6 46', 38) + line('M-34 -40L20 -8L-6 46', 28, BLUE) + shape('M-28 34H4Q22 38 24 54H-30Z', CORAL, 5)); };
  CLOSEUPS.sling = steps({
    kid: 'bao', title: 'The sling', hello: 'Tap the cloth. It goes under his sore arm.', first: 'smile', room: ROOMS.check, order: ['cloth', 'knot', 'fingers'], shown: ['cloth', 'knot', 'fingers'],
    tell: ['Tap the cloth. It goes under his sore arm.', 'Tap the knot. It holds the cloth up at his neck.', 'Tap his fingers. See if he can still move them.'],
    early: { knot: ['Not the knot yet. There’s no cloth to tie. Tap the cloth first.'], fingers: ['We check his fingers at the end. Tap the cloth first.', 'Wait, the cloth isn’t tied yet. It could fall down! Tap the knot first.'] }, note: 'They put the sling on Bao’s arm.',
    text: { cloth: ['Cloth', 'That’s soft.', 'thinking'], knot: ['Knot', 'Now my arm can’t swing.', 'smile'], fingers: ['Fingers', 'Look, I can wiggle them!', 'happy'] },
    help: ['His arm needs something to lie on. What can go under it?', 'The cloth has to stay up. What holds it?', 'Now check his hand. Can he still move it?'],
    hints: [POCKET, 'M-55 96L-30 74L-19 82L-36 97ZM1 96L4 76H19L18 98Z', 'M21 89A21 21 0 1 1 20.9 89Z'],
    icon: SLING_ICON,
    draw: function (n, mood) { var kid = drawKid('bao', { mood: mood, arms: 'cradle', mark: false }); return n ? dressed(kid, n > 1 ? 'sling' : 'sling-cloth') : kid; }
  });

  // Luna holds her arm out a little. One smooth arm: sleeve, a folded edge, bare skin and the hand.
  function bareArm() {
    var d = 'M-39 88Q-62 96 -88 131';
    function part(from, to, w, c) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-dasharray="0 ' + from + ' ' + (to - from) + ' 999"/>'; }
    return part(3, 70, 30, INK) + part(0, 70, 22.5, '#E8B48A') + part(0, 27, 22.5, '#F8A9CB') + part(19, 27, 26, '#F8A9CB') + part(17, 19.6, 26, '#E58DB4') + part(26, 29.6, 30, INK) + dot(-39, 88, 11.2, '#F8A9CB', 0) + dot(-90, 133, 14, '#E8B48A', 3.8);
  }
  function jabPlaster() { return at(-71, 111, -48, thin(plaster(23), 0.8)); }
  function rolled(mood) { return own('luna', mood, 'left', bareArm()); }
  CLOSEUPS.jab = steps({
    kid: 'luna', title: 'Luna’s injection', hello: 'Tap the cotton. It cleans her skin.', room: ROOMS.ward, order: ['cotton', 'needle', 'plaster'], shown: ['cotton', 'needle', 'plaster'],
    tell: ['Tap the cotton. It cleans her skin.', 'Tap the injection. Be quick and gentle.', 'Tap the band-aid. It covers the little spot.'],
    early: { needle: ['Not the injection yet. Her skin has to be clean. Tap the cotton first.'], plaster: ['The band-aid comes last. Tap the cotton first.', 'Not yet. There’s nothing to cover. Tap the injection first.'] }, note: 'They gave Luna her injection, step by step.',
    text: { cotton: ['Cotton', 'That’s a bit cold.', 'thinking'], needle: ['Injection', 'Ow! Oh, that’s all?', 'surprised'], plaster: ['Band-aid', 'A band-aid, just like Teddy!', 'happy'] },
    help: ['The skin has to be clean first. What did you use on Teddy?', 'Her arm is clean now. What’s next?', 'It’s over. What goes on the little spot?'],
    hints: ['M-72 95A16 16 0 1 1 -72.1 95Z', 'M-72 95A16 16 0 1 1 -72.1 95Z', 'M-72 95A16 16 0 1 1 -72.1 95Z'],
    icon: function (k, x, y) { return k === 'cotton' ? at(x, y, 0, cottonArt(1.1), 1.1) : k === 'needle' ? at(x, y, -40, needleArt(1), 1) : at(x, y, -30, thin(plaster(96), 1.2), 1.15); },
    draw: function (n, mood) { return rolled(mood) + (n === 1 ? at(-74, 107, 0, thin(cottonArt(1), 0.8), 0.32) : n === 2 ? at(-88, 89, -128, thin(needleArt(1), 0.8), 0.46) : n === 3 ? jabPlaster() : ''); }
  });

  // THE CAST: a soft layer, then the hard one. Tama's fingers stay free.
  // One firm shape over the bent arm. The elbow is a corner, so it doesn't look like a rope.
  function wrapped(c, mark, art) {
    return shape('M-61 90Q-60 83 -53 83L-43 84Q-37 85 -34 97H3V126H-50Q-67 125 -65 110Z', c, 4) + mark + dot(21, 110, 14.6, handOf(art), 4);
  }
  WEAR.soft = function (art) { return wrapped('#DDEBFA', line('M-40 100V122M-26 101V122M-12 101V122', 2.8, '#A9C6E6'), art); };
  WEAR.cast = function (art) { return wrapped(WHITE, line('M-59 97L-42 104M-34 101L-24 122M-16 101L-6 122', 2.8, '#CFC8E6'), art); };
  CLOSEUPS.cast = steps({
    kid: 'tama', title: 'The cast', hello: 'Tap the soft wrap. It goes on his skin first.', room: ROOMS.ward, order: ['soft', 'hard', 'fingers'], shown: ['soft', 'hard', 'fingers'],
    tell: ['Tap the soft wrap. It goes on his skin first.', 'Tap the cast. It gets hard, so the bone can keep still.', 'Tap his fingers. See if he can still move them.'],
    early: { hard: ['The hard cast would hurt on his bare skin. Tap the soft wrap first.'], fingers: ['We check his fingers at the end. Tap the soft wrap first.', 'The wrap is soft, so the bone can still move. Tap the cast first.'] }, note: 'They put a cast on Tama’s arm.',
    text: { soft: ['Soft wrap', 'That feels like a pillow.', 'smile'], hard: ['Cast', 'It’s getting warm and hard!', 'surprised'], fingers: ['Fingers', 'I can move all of them!', 'happy'] },
    help: ['A hard cast on bare skin hurts. What goes under it?', 'The bone has to keep still. What is hard enough?', 'Now check his hand. Can he still move his fingers?'],
    hints: ['M-62 92Q-66 86 -58 82L-40 82L-34 94H6V127H-56Q-70 126 -68 110Z', 'M-62 92Q-66 86 -58 82L-40 82L-34 94H6V127H-56Q-70 126 -68 110Z', 'M20 91A20 20 0 1 1 19.9 91Z'],
    icon: CAST_ICON,
    draw: function (n, mood) { var kid = drawKid('tama', { mood: mood, arms: 'cradle', mark: false }); return kid + (n === 1 ? WEAR.soft(kid) : n > 1 ? WEAR.cast(kid) : ''); }
  });

  // Noor's trouser leg is rolled up: the trousers end higher on that side, and her own leg goes down into the shoe
  function rolledLeg(art) {
    return art.replace(/(<path[^>]*d=")M-45 134H45L41 186H5L0 160L-5 186H-41Z("[^>]*>)/, function (g, a, b) { return box(-37, 146, 28, 40, 6, '#F0C7A0', 4) + a + 'M-45 134H45L41 186H5L0 160L-2 152H-44Z' + b; }) + box(-47, 146, 46, 9, 4.5, '#AFC6F6', 3.6);
  }
  WEAR.scratch = function () { return line('M-29 161L-20 165M-27 168L-18 172', 3.4, '#E0705F'); };
  WEAR.knee = function () { return at(-23, 167, -10, thin(plaster(23), 0.8)); };

  // WHAT IS WRONG WITH THIS ARM? Step 1: find the place. Step 2: say what is wrong. The answers come only when the place is found.
  function wholeArm() {
    var B = '#F4F8FF';
    return shape('M-470 -106Q-200 -126 0 -112T470 -100V104Q200 124 0 112T-470 106Z', '#8DA1DC', 0.1) + shape('M-240 -21H240Q268 -21 280 -34Q322 -38 318 0Q322 38 280 34Q268 21 240 21H-240Q-268 21 -280 34Q-322 38 -318 0Q-322 -38 -280 -34Q-268 -21 -240 -21Z', B, 5);
  }
  CLOSEUPS.armxray = {
    title: 'The X-ray', hello: 'The top arm is healthy, so you can compare them.',
    art: function () { return ROOMS.ward() + box(40, 30, 1120, 586, 30, STEEL, 6) + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      var stuff = z.picture.querySelector('.zoom-stuff'), found = false, right = false, tried = false, miss = '', no = '', CX = 742, K = 0.86, ROW = [178, 456];
      var AREA = { left: [-300, 0, 80, 62], mid: [0, -14, 80, 62], right: [300, 0, 80, 62] };
      var SAY = { well: 'It’s healthy', skin: 'It’s a scratch', broken: 'It’s broken' };
      function paint(key) {
        stuff.innerHTML = '<g class="front">' + many([0, 1], function (i) { var y = ROW[i]; return box(66, y - 122, 1068, 246, 18, '#6F86C6', 5) + clip('arm-in-' + i, 69, y - 119, 1062, 240, at(CX, y, 0, thin(i ? armBone(0) : wholeArm(), 0.8), K)) + box(88, y - 34, 236, 66, 33, i ? '#FFE58F' : WHITE, 5) + words(206, y + 11, 33, i ? 'Tama’s arm' : 'Healthy arm'); }) + '</g>' +
          many([0, 1], function (i) { return many(Object.keys(AREA), function (k) { var a = AREA[k], id = i + k, x = CX + a[0] * K, y = ROW[i] + a[1] * K, on = id === '1mid' && found; return button('data-look="' + id + '"', (i ? 'Tama’s arm' : 'Healthy arm') + ', ' + { left: 'left end of the bone', mid: 'middle of the bone', right: 'right end of the bone' }[k] + (on ? ', a gap' : ''), '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a[2] * K + '" ry="' + a[3] * K + '" fill="transparent"' + (on ? ' stroke="#FFC93C" stroke-width="10"' : miss === id ? ' stroke="#DDE4FA" stroke-width="6" stroke-dasharray="12 11"' : '') + '/>'); }); }) +
          '<g class="front">' + (found ? words(600, 676, 40, 'Step 2: What’s wrong with Tama’s arm?') : words(600, 712, 40, 'Step 1: Tap the place that looks different.')) + '</g>' +
          many(found ? Object.keys(SAY) : [], function (k, i) { return button('data-say="' + k + '" aria-pressed="' + (right && k === 'broken') + '"', SAY[k], pill(224 + i * 376, 752, 344, SAY[k], right && k === 'broken' ? '#BFEBD0' : no === k ? '#FBD5CF' : WHITE)); });
        refocus(z, key, key);
      }
      function done(key) { right = true; no = ''; paint(key); z.done(tried ? 'again' : 'seen', '', 'They compared the X-rays and found out that the bone is broken.'); z.say('Yes, I see it too. The bone is in two parts, so it’s broken.', 'smile'); }
      function press(g, key) {
        if (right) return;
        if (g.dataset.look) {
          var k = g.dataset.look, me = key && '[data-look="' + k + '"]'; no = '';
          if (k === '1mid') { found = true; miss = ''; paint(me); z.say('You found it! There’s a gap in the bone. Now choose what’s wrong with his arm.', 'surprised'); return; }
          miss = k; tried = true; paint(me); z.say(k.charAt(0) === '0' ? 'That’s the healthy arm. Does Tama’s arm look the same there?' : 'Both arms look the same there. Keep looking.', 'thinking'); return;
        }
        var s = g.dataset.say, at_ = key && '[data-say="' + s + '"]';
        if (s === 'broken') { done(at_); return; }
        tried = true; no = s; paint(at_);
        nope(z, g); z.say(s === 'well' ? 'Look at the gap again. Does the healthy arm have one?' : 'A scratch is on the skin, so an X-ray doesn’t show it. What do you see in the bone?', 'thinking');
      }
      z.help(function () { z.say(found ? 'You found the gap. Now tap one of the three answers under the X-ray.' : 'First find the place that looks different. Follow the bone from left to right, first on the healthy arm and then on Tama’s.', 'thinking'); });
      paint(); presses(z, press);
    }
  };

  // The breathing machine. air: 0 = off, 1 = on. puff: the breath that you can see
  function machine(art, on, puff) {
    return art + tube(34, 118) + box(-24, 104, 60, 38, 9, '#7FCFC7', 4) + dot(-9, 123, 7, on ? '#8CDBAE' : '#E6E1EF', 3.4) + line('M8 118H26M8 128H20', 3.4) + mask(art) +
      (puff ? '<g class="breath">' + many([[-52, 62, 9], [-70, 50, 6], [52, 64, 9], [71, 52, 6]], function (p) { return dot(p[0], p[1], p[2], '#DDF1FC', 3); }) + '</g>' : '');
  }
  CLOSEUPS.mask = steps({
    kid: 'malik', meter: 'Slow breaths', title: 'Malik’s mask', hello: 'Tap the mask. It goes over his nose and mouth.', first: 'worried', room: ROOMS.wait, order: ['mask', 'power', 'air'], shown: ['mask', 'power', 'air'],
    tell: ['Tap the mask. It goes over his nose and mouth.', 'Tap the switch. Then air comes into the mask.', 'Now breathe with him, nice and slow. Tap “Breathe” until the bar is full.'],
    early: { power: ['The mask isn’t on his face yet, so the air can’t reach him. Tap the mask first.'], air: ['We do that at the end. First he needs his mask.', 'The machine is still off, so there’s no air. Tap the switch first.'] }, note: 'They put the mask on Malik, turned on the machine and breathed slowly with him.',
    more: { air: [['In… and out…', 'thinking', 'Good! Two more.'], ['In… and out…', 'smile', 'His breathing is slower now. One more!']] },
    text: { mask: ['Mask', 'It’s… soft.', 'worried'], power: ['Switch', 'Oh… I can feel the air.', 'surprised'], air: ['Breathe', 'Ah, that’s so much better!', 'happy'] },
    help: ['', '', ''],
    hints: ['M-32 28Q-5 12 22 28Q28 56 -5 70Q-38 56 -32 28Z', 'M-32 98H44V150H-32Z', ''],
    icon: MASK_ICON,
    draw: function (n, mood, taps) { var kid = drawKid('malik', { mood: n === 2 && taps ? 'smile' : mood, arms: 'down', mark: false }); return n ? machine(kid, n > 1, taps || n > 2) : kid; }
  });
  CLOSEUPS.knee = steps({
    kid: 'noor', title: 'Noor’s knee', hello: 'Roll up her pant leg. Then you can see her knee.', first: 'worried', room: ROOMS.wait, order: ['roll', 'water', 'plaster'], shown: ['roll', 'water', 'plaster'],
    tell: ['Roll up her pant leg. Then you can see her knee.', 'Tap the water. It cleans the scratch.', 'Tap the band-aid. It keeps the dirt out.'],
    early: { water: ['Not yet. Her pants would get wet! Roll them up first.'], plaster: ['The band-aid comes last. Roll up her pant leg first.', 'Not the band-aid yet. There’s still dirt on her knee. Tap the water first.'] }, note: 'They cleaned Noor’s knee and put a band-aid on it.',
    text: { roll: ['Roll up', 'There it is. It stings a bit.', 'worried'], water: ['Water', 'Brr, that’s cold! Is it clean now?', 'surprised'], plaster: ['Band-aid', 'Look, I can bend my knee again!', 'happy'] },
    help: ['', '', ''],
    hints: ['M-49 144H1V186H-49Z', 'M-23 150A17 17 0 1 1 -23.1 150Z', 'M-23 150A17 17 0 1 1 -23.1 150Z'],
    icon: KNEE_ICON,
    draw: function (n, mood) { return (n ? rolledLeg : String)(drawKid('noor', { mood: mood, arms: 'down', mark: false })) + (!n ? '' : n < 3 ? WEAR.scratch() : WEAR.knee()) + (n === 2 ? at(-47, 170, 0, shape('M0 -10C-6 -1 -6 7 0 7C6 7 6 -1 0 -10Z', SKY, 2.6)) + at(-2, 166, 0, shape('M0 -10C-6 -1 -6 7 0 7C6 7 6 -1 0 -10Z', SKY, 2.6)) : ''); }
  });

  // THE SAME THREE TOOLS, but this time something has changed
  CLOSEUPS.recheck = Object.assign({}, CLOSEUPS.tools, {
    title: 'Mika’s check-up', hello: 'Mika was fine before. Find out what is different now.', art: function () { return ROOMS.wait() + '<g class="zoom-stuff"></g>'; }, kid: 'mika', first: 'sad',
    T: { heart: ['Heart', 'Fast', 'It’s beating so fast.', 'worried', 'Note: Her heart is faster than before.', 'thinking', 'Stethoscope'], eyes: ['Eyes', 'Tired', 'The light hurts a bit.', 'sad', 'Note: Her eyes look tired.', 'thinking', 'Light'], heat: ['Temperature', 'High', 'I feel hot and cold.', 'sad', 'Note: Her temperature is high. That’s new!', 'worried', 'Thermometer'] },
    result: 'Heart fast, temperature high, eyes tired.'
  });

  // THE RIGHT MEDICINE. The chart says whose it is, what is not allowed, and how much. The names and lines are made up for the game.
  CLOSEUPS.medicine = {
    title: 'The medicine', hello: 'Every bottle has a label. Compare it with Finn’s chart.',
    art: function () { return ROOMS.ward() + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      // what is in it, what it is for, the colour of the medicine
      var B = [['Strawberry', 'For pain', '#F7A3A0'], ['Lemon', 'For coughs', '#FFE27A'], ['Grape', 'For pain', '#BBA4EC']], stuff = z.picture.querySelector('.zoom-stuff'), now = -1, fill = 0, wrong = false, ok = false, level = 0, fly = 0, tip = 0, shake = 0, drawn = '';
      function fruit(k, x, y, size) {
        return at(x, y, 0, k === 'Grape' ? line('M0 -20V-32', 4) + shape('M0 -24Q12 -38 26 -28Q18 -16 0 -24Z', GREEN, 3.4) + many([[-16, -12], [0, -14], [16, -12], [-9, 2], [9, 2], [0, 16]], function (p) { return dot(p[0], p[1], 9.5, '#A98BE3', 3.4); }) :
          k === 'Lemon' ? at(0, 0, -18, shape('M-34 0Q-28 -4 -24 -10Q-12 -22 6 -20Q20 -18 26 -7Q30 -3 35 0Q30 3 26 7Q18 20 0 20Q-16 20 -24 10Q-28 4 -34 0Z', '#FFD84D', 3.6) + line('M-10 -10Q0 -14 10 -11', 3.4, '#FFF3C4')) + shape('M12 -20Q18 -36 34 -32Q30 -18 12 -20Z', GREEN, 3.4) :
          shape('M0 29C-15 22 -28 5 -26 -8C-24 -21 -9 -22 0 -16C9 -22 24 -21 26 -8C28 5 15 22 0 29Z', '#F0736D', 3.6) + many([[-14, -3], [0, -4], [14, -3], [-8, 8], [8, 8], [0, 18]], function (p) { return line('M' + p[0] + ' ' + p[1] + 'v3.4', 3.2, '#FFE9B8'); }) + line('M0 -20Q1 -29 7 -33', 4) + shape('M0 -10L-9 -13L-21 -9L-15 -18L-20 -25L-8 -23L0 -28L8 -23L20 -25L15 -18L21 -9L9 -13Z', GREEN, 3.4), size || 1);
      }
      function bottle(i, open) { var b = B[i]; return (open ? '' : box(-34, 92, 68, 40, 8, WHITE, 5)) + shape('M-30 130H30V150Q74 164 74 206V400Q74 420 54 420H-54Q-74 420 -74 400V206Q-74 164 -30 150Z', b[2], 5) + box(-74, 206, 148, 166, 0, WHITE, 5) + words(0, 240, 28, b[1]) + fruit(b[0], 0, 300, 1.05) + words(0, 360, 26, b[0]); }
      function cup(marks) { return line('M752 560L772 800H908L928 560', 5) + many([1, 2, 3, 4, 5], function (n) { return line('M' + (878 + n * 3) + ' ' + (798 - n * 38) + 'H' + (902 + n * 3), 4.5) + (marks ? words(856, 809 - n * 38, 31, n) : ''); }); }
      function juice(h, c) { h *= 38; return h > 0.5 ? '<path d="M' + (772 - h * 20 / 240).toFixed(1) + ' ' + (798 - h).toFixed(1) + 'H' + (908 + h * 20 / 240).toFixed(1) + 'L908 798H772Z" fill="' + c + '"/>' : ''; }
      function paint(key) {
        stuff.innerHTML = '<g class="front">' + box(52, 50, 420, 610, 24, WOOD, 5) + box(76, 84, 372, 552, 12, WHITE, 5) + box(182, 26, 160, 48, 14, STEEL, 5) + words(262, 134, 38, 'Finn’s chart') + face('finn', 262, 200, 0.42, 'smile') +
          box(96, 256, 332, 96, 18, '#FFF3C4', 4) + words(262, 292, 27, 'He needs medicine:') + words(262, 334, 33, 'For pain') +
          box(96, 364, 332, 104, 18, '#FDE3E0', 4) + fruit('Strawberry', 148, 420, 1.15) + words(290, 404, 27, 'Allergic to:') + words(290, 446, 33, 'Strawberry') +
          box(96, 480, 332, 138, 18, '#E4F1FC', 4) + at(-218, 250, 0, '<path d="M752 560L772 800H908L928 560Z" fill="' + WHITE + '"/>' + juice(3, B[2][2]) + thin(cup(), 2), 0.44) + words(312, 536, 27, 'How much:') + words(312, 582, 33, 'Fill it to 3') + '</g>' +
          '<g class="front">' + box(540, 420, 600, 20, 6, '#CDB8EC', 5) + '</g>' + many([0, 1, 2], function (i) { var gone = ok && i === 2; return button('data-bottle="' + i + '" aria-pressed="' + (now === i) + '"', B[i][0] + '. ' + B[i][1], gone ? '<rect x="966" y="92" width="148" height="328" fill="transparent"/>' : '<g class="bottle-' + i + '">' + at(640 + i * 200, 0, 0, bottle(i)) + '</g>'); }) +
          '<g class="front pour-now"></g>' + (ok ? button('data-pour="-1"', 'Pour some back', dot(1000, 700, 46, WHITE, 5) + line('M980 700H1020', 9)) + button('data-pour="1"', 'Pour in more', dot(1112, 700, 46, '#FFE58F', 5) + line('M1092 700H1132M1112 680V720', 9)) : '');
        drawn = ''; pour(); refocus(z, key, key);
      }
      // the bottle comes down from the shelf, tips over and fills the cup
      function pour() {
        var id = [ok, level.toFixed(3), fly.toFixed(3), tip.toFixed(2)].join(); if (id === drawn) return; drawn = id;
        var e = fly * fly * (3 - 2 * fly), top = 814 - level * 38, c = B[2][2], stream = tip > 0.7 && level < fill - 0.02;
        stuff.querySelector('.pour-now').innerHTML = !ok ? '' : '<g opacity="' + Math.min(1, fly * 1.6).toFixed(2) + '">' + at(0, 16, 0, '<path d="M752 560L772 800H908L928 560Z" fill="' + WHITE + '"/>' + juice(level, c)) + '</g>' + (stream ? '<path d="M808 578V' + top.toFixed(1) + '" stroke="' + c + '" stroke-width="15" stroke-linecap="round"/>' : '') + '<g opacity="' + Math.min(1, fly * 1.6).toFixed(2) + '">' + at(0, 16, 0, cup(true)) + '</g>' +
          at(1040 + (800 - 1040) * e, 130 + (562 - 130) * e, (66 + 46 * tip) * e, at(0, -130, 0, thin(bottle(2, fly > 0.1), 1 + 0.4 * e)), 1 - 0.42 * e);
      }
      loop(z, function (dt, calm) {
        if (shake > 0) { shake = calm ? 0 : Math.max(0, shake - dt * 2.4); var g = stuff.querySelector('.bottle-' + now); if (g) g.setAttribute('transform', 'translate(' + (Math.sin(shake * 26) * 9 * shake).toFixed(1) + ' 0)'); }
        if (!ok) return;
        if (calm) { fly = 1; tip = 0; level = fill; pour(); return; }
        fly = Math.min(1, fly + dt * 1.5);
        var more = fly === 1 && level < fill - 0.004;
        tip = Math.max(0, Math.min(1, tip + (more ? 4 : -3) * dt));
        if (more) { if (tip > 0.7) level = Math.min(fill, level + dt * 1.7); } else if (level > fill) level = Math.max(fill, level - dt * 2.6);
        pour();
      });
      function press(g, key) {
        if (g.dataset.bottle) {
          var i = +g.dataset.bottle; if (ok && i === 2) return; now = i; ok = i === 2; fill = level = fly = tip = 0; shake = ok ? 0 : 1; z.done(null); paint(key && '[data-bottle="' + i + '"]');
          if (i === 0) { wrong = true; z.say('Strawberry! I’m allergic to that.', 'worried', 'finn'); } else if (i === 1) { wrong = true; z.say('That one is for coughs. But it’s my hand that hurts!', 'confused', 'finn'); } else z.say('It’s for pain, and there’s no strawberry in it. Now tap plus to pour. How much does he need?', 'smile');
          return;
        }
        fill = Math.max(0, Math.min(5, fill + +g.dataset.pour)); if (fill > 3) wrong = true;
        if (fill === 3) { z.done(wrong ? 'again' : 'right', '', 'They read the chart and gave Finn the right medicine.'); z.say('The cup is filled to 3, just like in his chart.', 'smile'); }
        else { z.done(null); z.say(fill > 3 ? 'That’s too much for Finn. Tap minus to pour some back.' : fill ? 'His chart says 3. Is that enough?' : 'The cup is empty now.', 'thinking'); }
      }
      z.help(function () { z.say(!ok ? 'Check two things on every bottle: what it’s for, and what is in it.' : 'Look at the little cup in his chart. Fill yours to the same number.', 'thinking'); });
      paint(); presses(z, press);
    }
  };

  // GET READY: the notes say what the next patient needs
  // A LOOK OUTSIDE. Nothing to do here, only to watch: the ambulance comes, and then the story goes on in the waiting room.
  function night(by) { return box(-20, -20, 1240, 940, 0, '#5D529B', 0).replace('/>', ' opacity="' + by + '"/>'); }
  function rain() { return '<g class="rain">' + many(range(34), function (i) { var x = (i * 173) % 1240 - 10, y = (i * 311) % 900 - 40; return line('M' + x + ' ' + y + 'l-9 34', 4, '#E3EEFF'); }) + '</g>'; }
  function siren(art) { return art.replace('class="siren-light"', 'class="siren-on"'); }
  function wetCloud(x, y, s) { return at(x, y, 0, shape('M-70 30Q-104 26 -96 -4Q-88 -28 -60 -24Q-46 -62 -6 -54Q28 -66 46 -32Q84 -36 90 -4Q94 28 62 30Z', '#B9B4D8', 4.5), s); }
  function stretcher() { // 0,0 is on the ground. The patient sits up under a warm blanket.
    return shadow(0, 0, 130) + line('M-96 -70L96 -10M96 -70L-96 -10', 13) + line('M-96 -70L96 -10M96 -70L-96 -10', 6, STEEL) + wheel(-98, -8, 12) + wheel(98, -8, 12) + box(-126, -92, 252, 28, 12, TEAL, 5) + box(-124, -196, 46, 112, 18, WHITE, 5) +
      '<clipPath id="on-stretcher"><rect x="-190" y="-420" width="300" height="334"/></clipPath><g clip-path="url(#on-stretcher)">' + at(-44, -216, 0, thin(drawKid('mika', { mood: 'worried', arms: 'hold', mark: false }).replace(/<ellipse[^>]*opacity="\.13"\/>/, ''), 1.15), 0.86) + '</g>' + shape('M-92 -126Q-44 -144 6 -132Q90 -140 118 -112V-74H-100Q-106 -108 -92 -126Z', '#A9C6F5', 5) + line('M-98 -92Q10 -98 118 -90', 5, WHITE);
  }
  var still = function () {};
  CLOSEUPS.drive = {
    title: 'The ambulance in the storm', start: still,
    art: function () {
      return box(0, 0, 1200, 900, 0, '#CFCBEA', 0) + flat('M0 600Q180 500 380 590T780 560T1200 590V900H0Z', '#B6D9C6') + at(1010, 566, 0, thin(at(-600, -816, 0, ITEMS.front({ empty: true }) + at(600, 116, 0, ITEMS.clinicSign())), 2.2), 0.3) + flat('M0 650Q300 610 620 640T1200 620V900H0Z', '#A3CDB4') + at(120, 690, 0, thin(ITEMS.tree(), 1.2), 0.9) + at(720, 676, 0, thin(ITEMS.tree(), 1.3), 0.7) + box(-20, 690, 1240, 230, 0, '#D6D2E6', 5) + line('M20 806H1200', 9, WHITE).replace('<path', '<path stroke-dasharray="70 50"') + night(0.26) +
        wetCloud(190, 130, 1.5) + wetCloud(600, 96, 1.2) + wetCloud(980, 150, 1.4) + '<g class="drive-in">' + at(500, 862, 0, flat('M170 -78L520 -130V26L170 -30Z', '#FFF3B8').replace('/>', ' opacity=".6"/>') + thin(siren(ITEMS.ambulance()), 0.75), 1.55) + '</g>' + rain();
    }
  };
  CLOSEUPS.arrive = {
    title: 'The ambulance is here', start: still,
    art: function () {
      return outside() + ITEMS.front({ empty: true }) + at(600, 116, 0, ITEMS.clinicSign()) + at(1110, 836, 0, ITEMS.tree()) + night(0.26) + '<g class="is-open">' + at(340, 816, 0, ITEMS.slidingDoors()) + '</g>' + wetCloud(170, 70, 1.1) + wetCloud(1010, 66, 1.1) + rain() +
        '<g class="drive-in">' + at(886, 872, 0, siren(ITEMS.ambulance()), 1.2) + '</g><g class="come-out">' + at(176, 878 - 197 * 1.15, 0, thin(drawKid('nurse', { mood: 'smile', arms: 'down', mark: false }), 0.95), 1.15) + at(420, 878, 0, stretcher(), 1.12) + '</g>';
    }
  };
  CLOSEUPS.ready = {
    title: 'Get ready', hello: 'Look at your notes. What does this patient need?',
    art: function () { return ROOMS.wait() + '<g class="zoom-stuff"></g>'; },
    start: function (z) {
      var CARDS_ = { bed: ['Bed on wheels', 'Good. This patient can’t walk.'], game: ['Board game', 'Nice for later. But look at your notes. What helps right now?'], blanket: ['Warm blanket', 'Good. This patient is very cold.'], lamp: ['Big lamp', 'Good. It’s dark outside, and you have to see what hurts.'], ice: ['Cold drink', 'This patient is already very cold. Would that help?'], skates: ['Crutches', 'You need legs that can stand for that. What is better for now?'] };
      var ids = Object.keys(CARDS_), NEED = { bed: 'walk', blanket: 'cold', lamp: 'dark' }, on = {}, stuff = z.picture.querySelector('.zoom-stuff');
      var ART = {
        bed: function () { return line('M-60 -26V20M-60 14H62M62 14V-4', 14) + line('M-60 -26V20M-60 14H62M62 14V-4', 6, STEEL) + box(-54, -12, 112, 24, 10, TEAL, 5) + box(-50, -28, 34, 20, 8, WHITE, 5) + line('M-40 20L-30 40M40 20L30 40', 5) + dot(-34, 46, 9, PLUM, 5) + dot(34, 46, 9, PLUM, 5); },
        game: function () { return box(-46, -44, 92, 92, 10, '#FFE9B8', 5) + many(range(9), function (i) { return i % 2 ? '' : box(-34 + (i % 3) * 23, -32 + Math.floor(i / 3) * 23, 22, 22, 3, CORAL, 0); }) + dot(-10, 2, 9, BLUE, 4) + dot(24, 24, 9, YELLOW, 4); },
        blanket: function () { return box(-54, 12, 108, 32, 12, '#8FB1EE', 5) + box(-54, -16, 108, 32, 12, '#BCD3F8', 5) + box(-54, -44, 108, 32, 12, '#8FB1EE', 5) + line('M-30 -42V-14M30 -42V-14', 5, WHITE); },
        lamp: function () { return shape('M-52 -34L6 -22V24L-52 36Z', YELLOW, 5) + box(6, -14, 54, 30, 8, BLUE, 5) + dot(34, -2, 5, WHITE, 3.4) + line('M-64 -24L-74 -30M-66 0H-78M-64 26L-74 32', 5, '#F2B93B'); },
        ice: function () { return shape('M-32 -30H32L24 48H-24Z', '#CDEBFB', 5) + box(-20, -14, 20, 20, 4, WHITE, 4) + box(0, 8, 20, 20, 4, WHITE, 4) + line('M10 -30L20 -60H34', 8) + line('M10 -30L20 -60H34', 3, CORAL); },
        skates: function () { return many([-20, 20], function (x) { return line('M' + x + ' -46V52', 15) + line('M' + x + ' -46V52', 7, STEEL) + box(x - 17, -56, 34, 15, 7, PLUM, 4.5) + line('M' + (x - 11) + ' -2H' + (x + 11), 11) + line('M' + (x - 11) + ' -2H' + (x + 11), 5, CORAL); }); }
      };
      function paint(key) {
        stuff.innerHTML = '<g class="front">' + box(40, 160, 330, 500, 24, WOOD, 5) + box(62, 194, 286, 444, 12, WHITE, 5) + box(130, 136, 150, 48, 14, STEEL, 5) + words(205, 252, 36, 'Your notes') +
          many([['walk', 'Can’t walk'], ['cold', 'Very cold'], ['dark', 'It’s dark outside']], function (r, i) { var y = 330 + i * 100, got = Object.keys(on).some(function (k) { return NEED[k] === r[0]; }); return box(82, y - 38, 246, 72, 22, got ? '#BFEBD0' : '#F4F0FA', 4) + words(205, y + 10, 31, r[1]); }) + '</g>' +
          many(ids, function (k, i) { var x = 520 + (i % 3) * 244, y = 270 + Math.floor(i / 3) * 290; return button('data-item="' + k + '" aria-pressed="' + Boolean(on[k]) + '"', CARDS_[k][0], box(x - 108, y - 128, 216, 262, 24, on[k] ? '#E9F8F0' : WHITE, on[k] ? 7 : 5) + centred(thin(ART[k](), 0.8), x, y - 28, 150, 142) + words(x, y + 104, 28, CARDS_[k][0])); });
        settle(stuff); refocus(z, key, key);
      }
      function press(g, key) {
        var k = g.dataset.item; if (NEED[k]) on[k] = true; paint(key && '[data-item="' + k + '"]');
        if (Object.keys(on).length === 3) z.done('all', '', 'They got the bed, the blanket and the lamp ready.');
        if (!NEED[k]) nope(z, g);
        z.say(CARDS_[k][1], NEED[k] ? 'smile' : 'thinking');
      }
      z.help(function () { z.say('Read your notes line by line. The lines that aren’t green still need something.', 'thinking'); });
      paint(); presses(z, press);
    }
  };

  // ---------------------------------------------------------------
  // NEW STORIES. The rooms and their toys stay the same. The people, the problem and the activity change,
  // so everything here works for every child and grown-up in kidventure-kids.js.
  // ---------------------------------------------------------------
  function drawKid(id, how) { return root.KidventureKids.draw(id, Object.assign({ sleeves: 'long' }, how)); }
  function look(id) { return root.KidventureKids.look(id); }
  // The people of a new story in the usual room. The big thing of the room becomes a board with this patient on it.
  function freshPlace(place, id, f) {
    var things = place.things.filter(function (t) { return t.id !== 'bag' && t.id !== 'goggles' && ['teddy', 'board', 'chart', 'chair', 'stool'].indexOf(t.id) < 0 || (id === 'check-up' && t.id !== 'chart'); });
    var spot = { 'check-up': [592, 60, 0.66], treatment: [300, 66, 0.92], waiting: [400, 46, 1] }[id];
    things = things.map(function (t) { return t.item === 'lightBox' ? Object.assign({}, t, { x: 226 }) : t.id === 'bubbles' ? Object.assign({}, t, { tap: 'Blow bubbles with ' + f.name }) : t; });
    things.splice(id === 'waiting' ? 1 : id === 'treatment' ? 1 : 2, 0, { id: 'case', item: 'caseBoard', x: spot[0], y: spot[1], size: spot[2], who: f.patient, pics: f.pics });
    return Object.assign({}, place, { things: things, cast: f.cast, people: Object.assign({ visitor: [604, 470, 1.14] }, place.people), names: Object.assign({ visitor: [604, 874] }, place.names) });
  }
  ITEMS.caseBoard = function (o) {
    return line('M-150 -90V8M150 -90V8', 12) + line('M-150 -90V8M150 -90V8', 5, STEEL) + box(-226, 0, 452, 206, 28, '#A9DDD8') + box(-210, 16, 420, 174, 18, WHITE, 4) + box(-196, 30, 142, 146, 14, '#EFE4FC', 3.6) +
      '<g transform="translate(-125 118)">' + thin(drawKid(o.who, { mood: 'smile', place: 'face', mark: false }), 1.6).replace(/^/, '<g transform="scale(.56)">') + '</g></g>' +
      many((o.pics || []).slice(0, 2), function (p, i) { return gallery(p, 14 + i * 120, 104, 1.06); });
  };
  function handOf(art) { return (/<g class="kid-arm-left">.*?<circle[^>]*fill="(#\w+)"[^>]*>(?=<\/g>)/.exec(art || '') || [])[1] || '#BE8058'; }
  // The other arm, or a leg. Everybody has the same arms and legs, so one drawing fits them all.
  function mirrored(art) { return '<g transform="scale(-1 1)">' + art + '</g>'; }
  function otherArm(art) { // the arms change places
    var l = (art.match(/<g class="kid-arm-left">.*?<\/g>/) || [''])[0], r = (art.match(/<g class="kid-arm-right">.*?<\/g>/) || [''])[0];
    return l && r ? art.split(l).join('@L').split(r).join('@R').replace('@L', function () { return mirrored(r); }).replace('@R', function () { return mirrored(l); }) : art;
  }
  // The cast goes on in the place of the shoe and under the clothes, and the toes look out. n: 0 = nothing yet, 1 = soft wrap, 2 = cast
  function onLeg(art, right, n) {
    var skin = handOf(art), pants = (art.match(/<path[^>]*d="M-45 134H45L41 186[^>]*>/) || [''])[0], shoe = (art.match(right ? /<path[^>]*d="M4 198C[^>]*>/ : /<path[^>]*d="M-38 198C[^>]*>/) || [''])[0]; if (!shoe) return art;
    var foot = shape('M-34 198C-36 187 -28 186 -21 186C-14 186 -6 187 -8 198Z', skin, 3.6) + line('M-25.5 193V197M-16.5 193V197', 2.6);
    var leg = !n ? box(-34, 146, 26, 42, 6, skin, 4) + shape('M-39 198C-41 181 -33 178 -21 178C-9 178 -1 181 -3 198Z', skin, 4) + line('M-29 191V197M-21 190V197M-13 191V197', 2.8) :
      shape('M-36 146V175C-41 181 -42 189 -41 194Q-41 198 -36 198H-6Q-1 198 -1 194C0 189 -1 181 -6 175V146Z', n === 1 ? '#DDEBFA' : WHITE, 4) + (n === 1 ? line('M-33 167H-9M-36 178H-6', 2.8, '#A9C6E6') : line('M-30 167L-12 174M-31 178L-20 183', 2.8, '#CFC8E6')) + foot;
    var hem = pants.replace('L41 186H5L0 160L-5 186H-41Z', right ? 'L43 163H5L0 157L-5 186H-41Z' : 'L41 186H5L0 157L-5 163H-43Z');
    return art.replace(pants, '').replace(shoe, function () { return right ? mirrored(leg) : leg; }).replace('<clipPath id="kid-body', function (x) { return hem + x; });
  }
  // In bed the blanket would hide the cast, so the leg lies on a pillow on top of the blanket
  function restingLeg(art) {
    return '<g transform="translate(273 187) scale(.72)">' + box(478, 634, 206, 40, 18, WHITE, 5) + shape('M612 566C604 530 618 520 634 520C650 520 664 530 658 566Z', handOf(art), 5) + line('M626 526V538M643 526V538', 3) +
      shape('M412 590H590Q606 584 606 560Q608 546 634 546T662 562V622Q662 644 640 644H412Z', WHITE, 5) + line('M446 602L470 632M492 602L516 632M538 602L562 632M620 574L650 584', 3.4, '#CFC8E6') + box(392, 580, 38, 74, 16, '#CDB8EC', 5) + '</g>';
  }
  function crutch() { return line('M80 84L88 196', 12) + line('M80 84L88 196', 5, '#E7B36A') + line('M66 86L94 82', 14) + line('M66 86L94 82', 6.5, SKY) + line('M72 131L94 129', 10) + line('M72 131L94 129', 4, '#E7B36A') + box(82, 192, 13, 8, 3, '#5D6884', 3); }
  var LIMB = {
    hurtRight: otherArm,
    castRight: function (art) { return otherArm(art) + mirrored(WEAR.cast(art)); },
    castLegLeft: function (art) { return crutch() + onLeg(art, false, 2); },
    castLegRight: function (art) { return mirrored(crutch()) + onLeg(art, true, 2); }
  };
  function toesIcon(x, y, skin) { return at(x, y, 0, many([[-34, 6, 9], [-19, -4, 10], [-2, -9, 11], [18, -10, 13]], function (t) { return dot(t[0], t[1], t[2], skin, 5); }) + shape('M-44 14Q-40 6 -20 8T34 -2Q44 6 38 30Q32 46 -4 46T-44 14Z', skin, 5) + line('M-46 -16l-9 -9M-20 -28l-3 -13M20 -34l4 -13', 5, CORAL)); }
  function sideArt(who, mood, arms) { return drawKid(who, { mood: mood, arms: arms, mark: false }); }

  // The treatments in three steps, for everybody. w: who, name, he, his, him
  var CARE = {
    sling: function (w, L) { return {
      title: 'The sling', order: ['cloth', 'knot', 'fingers'], first: 'worried',
      tell: ['Tap the cloth. It goes under the sore arm.', 'Tap the knot. It holds the cloth up at the neck.', 'Tap the fingers. See if they can still move.'],
      help: ['The arm needs something to lie on. What can go under it?', 'The cloth has to stay up. What holds it?', 'Now check the hand. Can the fingers still move?'],
      early: { knot: ['Not the knot yet. There’s no cloth to tie. Tap the cloth first.'], fingers: ['We check the fingers at the end. Tap the cloth first.', 'Wait, the cloth isn’t tied yet. It could fall down! Tap the knot first.'] },
      text: { cloth: ['Cloth', 'That’s soft.', 'thinking'], knot: ['Knot', 'Now my arm can’t swing.', 'smile'], fingers: ['Fingers', 'Look, I can wiggle them!', 'happy'] },
      hints: [POCKET, 'M-55 96L-30 74L-19 82L-36 97ZM1 96L4 76H19L18 98Z', 'M21 89A21 21 0 1 1 20.9 89Z'], icon: function (k, x, y) { return k === 'fingers' ? handIcon(x, y, L.skin) : SLING_ICON(k, x, y); },
      draw: function (n, mood) { var kid = sideArt(w.who, mood, 'cradle'); return n ? dressed(kid, n > 1 ? 'sling' : 'sling-cloth') : kid; } }; },
    cast: function (w, L) { var right = /Right/.test(w.limb), leg = /Leg/.test(w.limb), toes = leg ? 'toes' : 'fingers'; return {
      title: 'The cast', order: ['soft', 'hard', 'fingers'], first: 'worried',
      tell: ['Tap the soft wrap. It goes on first.', 'Tap the cast. It gets hard, so the bone can keep still.', 'Tap the ' + toes + '. See if they can still move.'],
      help: ['A hard cast on bare skin hurts. What goes under it?', 'The bone has to keep still. What is hard enough?', 'Now check the ' + (leg ? 'foot' : 'hand') + '. Can the ' + toes + ' still move?'],
      early: { hard: ['The hard cast would hurt on bare skin. Tap the soft wrap first.'], fingers: ['We check the ' + toes + ' at the end. Tap the soft wrap first.', 'The wrap is soft, so the bone can still move. Tap the cast first.'] },
      text: { soft: ['Soft wrap', 'That feels like a pillow.', 'smile'], hard: ['Cast', 'It’s getting warm and hard!', 'surprised'], fingers: [leg ? 'Toes' : 'Fingers', 'I can move all of them!', 'happy'] },
      hints: leg ? (right ? LEG_HINTS.right : LEG_HINTS.left) : right ? CAST_HINTS_RIGHT : CAST_HINTS, icon: function (k, x, y) { return k === 'fingers' ? (leg ? toesIcon : handIcon)(x, y, L.skin) : CAST_ICON(k, x, y); },
      draw: function (n, mood) {
        if (leg) return onLeg(sideArt(w.who, mood, 'down'), right, Math.min(n, 2));
        var kid = sideArt(w.who, mood, 'cradle'), on = n === 1 ? WEAR.soft(kid) : n > 1 ? WEAR.cast(kid) : ''; return right ? otherArm(kid) + (on && mirrored(on)) : kid + on;
      } }; },
    mask: function (w) { return {
      title: 'The breathing mask', order: ['mask', 'power', 'air'], first: 'worried', meter: 'Slow breaths',
      tell: ['Tap the mask. It goes over the nose and mouth.', 'Tap the switch. Then air comes into the mask.', 'Now breathe together, nice and slow. Tap “Breathe” until the bar is full.'],
      help: ['The air has to get to the nose and mouth. What do you put there?', 'The mask is on, but there’s no air yet. What is still off?', 'Now breathe together, nice and slow, until the bar is full.'],
      early: { power: ['The mask isn’t on yet, so the air can’t get there. Tap the mask first.'], air: ['We do that at the end. The mask comes first.', 'The machine is still off, so there’s no air. Tap the switch first.'] },
      more: { air: [['In… and out…', 'thinking', 'Good! Two more.'], ['In… and out…', 'smile', w.His + ' breathing is slower now. One more!']] },
      text: { mask: ['Mask', 'It’s… soft.', 'worried'], power: ['Switch', 'Oh… I can feel the air.', 'surprised'], air: ['Breathe', 'Ah, that’s so much better!', 'happy'] },
      hints: ['M-32 28Q-5 12 22 28Q28 56 -5 70Q-38 56 -32 28Z', 'M-32 98H44V150H-32Z', ''], icon: MASK_ICON,
      draw: function (n, mood, taps) { var kid = sideArt(w.who, n === 2 && taps ? 'smile' : mood, 'down'); return n ? machine(kid, n > 1, taps || n > 2) : kid; } }; },
    palm: function (w) { return {
      title: 'The hand', order: ['water', 'cotton', 'plaster'], first: 'worried',
      tell: ['Tap the water. It cleans the hand.', 'Tap the cotton. It makes the hand dry.', 'Tap the band-aid. It keeps the dirt out.'],
      help: ['There’s dirt on the hand. What takes it off?', 'The hand is clean, but it’s wet. What do you need?', 'Now it’s clean and dry. How do you keep the dirt out?'],
      early: { cotton: ['Not yet. There’s still dirt on the hand. Tap the water first.'], plaster: ['The band-aid comes last. Tap the water first.', 'A band-aid doesn’t stick on a wet hand. Tap the cotton first.'] },
      text: { water: ['Water', 'Brr, that’s cold!', 'surprised'], cotton: ['Cotton', 'That feels soft.', 'smile'], plaster: ['Band-aid', 'Look, I can close my hand again!', 'happy'] },
      hints: ['M-60 115A19 19 0 1 1 -60.1 115Z', 'M-60 115A19 19 0 1 1 -60.1 115Z', 'M-60 115A19 19 0 1 1 -60.1 115Z'], icon: function (k, x, y) { return k === 'cotton' ? at(x, y, 0, cottonArt(1.1), 1.1) : KNEE_ICON(k, x, y); },
      draw: function (n, mood) { return sideArt(w.who, mood, 'down') + (n < 3 ? WEAR.scrape() : WEAR.bandaid()) + (n === 1 ? at(-84, 128, 0, shape('M0 -10C-6 -1 -6 7 0 7C6 7 6 -1 0 -10Z', SKY, 2.6)) + at(-38, 146, 0, shape('M0 -10C-6 -1 -6 7 0 7C6 7 6 -1 0 -10Z', SKY, 2.6)) : n === 2 ? at(-74, 128, 0, thin(cottonArt(1), 0.8), 0.32) : ''); } }; }
  };
  WEAR.scrape = function () { return line('M-67 130L-58 134M-63 137L-54 141', 3.4, '#D9533F'); };
  WEAR.bandaid = function () { return at(-60, 135, -24, thin(plaster(25), 0.8)); };
  function backdrop(place) { return ({ 'check-up': ROOMS.check, treatment: ROOMS.ward, waiting: ROOMS.wait })[place](); }
  CLOSEUPS.care = {
    title: 'Your job', art: function (age, task) { return backdrop(task.place) + '<g class="zoom-stuff"></g>'; },
    start: function (z) { var t = z.task, c = CARE[t.care](t, look(t.who)); if (z.age !== '6-8') delete c.tell; steps(Object.assign(c, { kid: t.who, shown: t.shown || c.order, room: null, note: '' })).start(z); }
  };
  CLOSEUPS.measure = { title: 'The three tools', art: CLOSEUPS.care.art, start: function (z) { CLOSEUPS.tools.start.call(Object.assign({}, CLOSEUPS.tools, z.task), z); } };
  // The notes say what this patient needs. Every card is a picture from the list of elements.
  CLOSEUPS.needs = {
    title: 'Get ready', art: CLOSEUPS.care.art,
    start: function (z) {
      var t = z.task, on = {}, stuff = z.picture.querySelector('.zoom-stuff');
      function card(id) { return t.cards.filter(function (c) { return c.id === id; })[0]; }
      function paint(key) {
        stuff.innerHTML = '<g class="front">' + box(40, 160, 330, 500, 24, WOOD, 5) + box(62, 194, 286, 444, 12, WHITE, 5) + box(130, 136, 150, 48, 14, STEEL, 5) + words(205, 252, 36, 'Your notes') +
          many(t.notes, function (n, i) { var y = 330 + i * 100, got = t.cards.some(function (c) { return c.note === i && on[c.id]; }); return box(82, y - 38, 246, 72, 22, got ? '#BFEBD0' : '#F4F0FA', 4) + words(205, y + 10, n.length > 14 ? 27 : 31, n); }) + '</g>' +
          many(t.cards, function (c, i) { var x = 520 + (i % 3) * 244, y = 270 + Math.floor(i / 3) * 290; return button('data-item="' + c.id + '" aria-pressed="' + Boolean(on[c.id]) + '"', c.name, box(x - 108, y - 128, 216, 262, 24, on[c.id] ? '#E9F8F0' : WHITE, on[c.id] ? 7 : 5) + centred(gallery(c.id, 0, 0, 1.5), x, y - 24, 146, 142) + words(x, y + 104, c.name.length > 13 ? 24 : 28, c.name)); });
        settle(stuff); refocus(z, key, key);
      }
      function press(g, key) {
        var c = card(g.dataset.item), good = c.note !== undefined; if (good) on[c.id] = true; paint(key && '[data-item="' + c.id + '"]');
        if (Object.keys(on).length === t.notes.length) z.done('all', '', ''); if (!good) nope(z, g);
        z.say(c.say, good ? 'smile' : 'thinking');
      }
      z.help(function () { z.say('Read your notes line by line. The lines that aren’t green still need something.', 'thinking'); });
      paint(); presses(z, press);
    }
  };

  // ---------------------------------------------------------------
  // PLAY. Puts a room on the page and makes the tappable things work.
  //   onSay(words, mood)   the teacher says something      onZoom(title or '')   a close-up opened or closed
  //   Returns: change({ people: {...}, things: {...} }) to update the room, and back() to leave a close-up.
  // ---------------------------------------------------------------
  // A pointing hand: the tip of the finger is at 0, 0
  var HAND = shape('M-10 8C-10 -6 12 -6 12 8V52C16 44 32 44 34 56C40 48 54 50 55 62C62 56 74 60 74 72V104C74 132 56 146 30 146C6 146 -4 136 -16 118L-42 80C-50 66 -34 56 -24 66L-10 82Z', WHITE, 5) + line('M12 52V78M34 58V80M55 64V82', 4);
  function play(box, placeId, options) {
    var o = Object.assign({}, options), place = placeFor(placeId, o.age, o.fresh), state = {}, changes = { people: {}, things: {} }, used = {}, inside = null, tour = null, calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches, alive = true;
    function say(words, mood, who, more) { if (o.onSay) o.onSay(words, mood || 'smile', who || 'teacher', more); } // who: the teacher, or the child who answers
    function merge(more) { ['people', 'things'].forEach(function (k) { for (var id in (more || {})[k] || {}) changes[k][id] = Object.assign({}, changes[k][id], more[k][id]); }); }
    function draw(from) {
      box.innerHTML = svg(placeId, Object.assign({}, o, { changes: changes, used: used, open: state.open }));
      var picture = box.querySelector('svg');
      picture.classList.add(from ? 'zoom-out' : 'fade-in');
      picture.addEventListener('click', function (e) { var g = e.target.closest('[data-tap]'); if (g) press(g.getAttribute('data-tap'), picture); });
      picture.addEventListener('keydown', function (e) { var g = e.target.closest('[data-tap]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); press(g.getAttribute('data-tap'), picture); } });
      return picture;
    }
    function press(id, picture) {
      var t = place.things.filter(function (x) { return x.id === id; })[0];
      if (!t || picture.classList.contains('zooming') || (changes.things[id] || {}).tap === '') return; // '' = this activity is over
      used[id] = true;
      var g = picture.querySelector('[data-thing="' + id + '"]');
      if (t.zoom) { zoom(t, picture); return; }
      if (/skeleton|ambulance/.test(id)) { var part = g.querySelector('.bone-arm, .siren-light'); part.classList.remove('is-moving'); void part.getBoundingClientRect(); part.classList.add('is-moving'); }
      if (id === 'door') { state.open = !state.open; g.classList.toggle('is-open', state.open); var word = picture.querySelector('.scene-tag[data-tap="door"] text'); if (word) word.textContent = state.open ? 'Close' : 'Open'; }
      if (o.onTap) o.onTap(id, state.open);
    }
    function zoom(t, picture) {
      picture.style.transformOrigin = (t.tag[0] / 12) + '% ' + (t.tag[1] / 9) + '%';
      picture.classList.add('zooming');
      setTimeout(function () { if (alive && picture.isConnected) enter(t); }, calm ? 0 : 260);
    }
    function enter(t, main, task) {
      var c = CLOSEUPS[t.zoom], ends = [];
      box.innerHTML = '<svg class="kidventure-scene zoom-in" viewBox="0 0 1200 900" role="group" aria-label="' + ((task || {}).title || c.title) + '" xmlns="http://www.w3.org/2000/svg">' + c.art(o.age, task) + '</svg>';
      var picture = box.querySelector('svg');
      inside = { thing: t.id, ends: ends };
      if (o.onZoom) o.onZoom((task || {}).title || c.title);
      if (c.hello || task) say((task || {}).hello || c.hello, c.mood || 'smile', c.who);
      c.start({
        picture: picture, say: say, state: state, task: task, patient: (o.fresh || {}).patient, age: o.age, names: o.names || {}, room: merge, startMoods: startMoods(placeId, o.age),
        done: function (key, who, note, sad) { if (main && o.onDone) o.onDone(key ? { key: key, who: who || '', note: note, sad: Boolean(sad) } : null); },
        steps: function (names, n) { if (main && o.onSteps) { var list = names.map(function (t, i) { return { text: t, done: i < n }; }); list.order = true; o.onSteps(list); } }, // Things to do: only for steps with one fixed order
        on: function (name, run) { picture.addEventListener(name, run); },
        keys: function (run) { picture.addEventListener('keydown', function (e) { var g = e.target.closest('.zoom-tap'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); run(g); } }); },
        end: function (run) { ends.push(run); },
        help: function (run) { inside.help = run; } // what to say when the child taps I'm done too early
      });
    }
    function leave() { if (!inside) return ''; var id = inside.thing; inside.ends.forEach(function (run) { run(); }); inside = null; if (o.onSteps) o.onSteps(null); if (o.onZoom) o.onZoom(''); return id; }
    // The owl explains the problem: one part of the picture is lit and the rest is dark.
    // beat: { view: 'room' | 'close' | [x, y, width] (a closer look at the room), light: ['person-kai', '[data-pan="0"]'], tap: true, demo: what the close-up starts with }
    function explain(beat, onTap) {
      leave(); if (beat.people) merge({ people: beat.people });
      var view = JSON.stringify([beat.view || 'room', beat.zoom, beat.demo || 0, beat.people || 0]), picture = box.querySelector('svg');
      if (tour !== view) {
        tour = view;
        if (beat.view === 'close') {
          var c = CLOSEUPS[beat.zoom], none = function () {};
          box.innerHTML = '<svg class="kidventure-scene" viewBox="0 0 1200 900" xmlns="http://www.w3.org/2000/svg">' + c.art(o.age) + '</svg>';
          picture = box.querySelector('svg');
          c.start({ picture: picture, say: none, state: {}, age: o.age, names: o.names || {}, room: none, startMoods: startMoods(placeId, o.age), done: none, on: none, keys: none, end: function (run) { run(); }, help: none, demo: beat.demo, explain: true });
        } else {
          box.innerHTML = svg(placeId, Object.assign({}, o, { changes: changes, used: used }));
          picture = box.querySelector('svg');
          if (Array.isArray(beat.view)) picture.classList.add('is-near');
          if (Array.isArray(beat.view)) picture.setAttribute('viewBox', beat.view.join(' ') + ' ' + beat.view[2] * 0.75);
        }
        picture.classList.add('is-demo', 'zoom-in');
        picture.querySelectorAll('[tabindex]').forEach(function (g) { g.removeAttribute('tabindex'); g.removeAttribute('role'); });
      }
      picture.querySelectorAll('.scene-light').forEach(function (g) { g.remove(); });
      var v = picture.viewBox.baseVal, lit = '', where = null, table = picture.querySelector('[data-thing="table"]');
      var cut = table ? '<clipPath id="above-table"><rect x="0" y="0" width="1200" height="' + (table.getBBox().y + 4) + '"/></clipPath>' : ''; // the legs stay behind the table
      (beat.light || []).forEach(function (l) {
        picture.querySelectorAll(l.charAt(0) === '[' ? l : '[data-thing="' + l + '"]').forEach(function (e) { lit += table && /^person-(?!teacher)/.test(l) ? '<g clip-path="url(#above-table)">' + e.outerHTML + '</g>' : e.outerHTML; where = where || e.getBBox(); });
        if (/^person-/.test(l)) lit += (picture.querySelector('[data-name="' + l.slice(7) + '"]') || { outerHTML: '' }).outerHTML;
      });
      if (!lit) return;
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'scene-light');
      var dark = !(beat.tap && /^person-/.test(beat.light[0])); // a person is easy to find: the hand is enough
      g.innerHTML = cut + '<rect opacity="' + (dark ? .55 : 0) + '" x="' + (v.x - 5) + '" y="' + (v.y - 5) + '" width="' + (v.width + 10) + '" height="' + (v.height + 10) + '" fill="' + INK + '"/><g class="scene-lit">' + lit + '</g>' +
        (beat.tap ? at(Math.min(v.x + v.width - 90, where.x + where.width * 0.66), Math.min(v.y + v.height - 130, where.y + where.height * 0.62), 0, '<g class="scene-hand">' + HAND + '</g>', 1.15) : '');
      picture.appendChild(g);
      if (beat.tap) {
        g.classList.add('is-tap'); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', beat.tap);
        g.addEventListener('click', onTap);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(); } });
      }
    }
    draw();
    return {
      explain: explain,
      // The main activity of the story. Afterwards it is closed, so what the child did there stays the way it was.
      // In a new story there is no thing in the room for it, so the task says what to do: { type: 'pick', hello, items }
      act: function (id, task) { leave(); tour = null; if (task) { enter({ id: 'task', zoom: task.type }, true, task); return; } enter(place.things.filter(function (x) { return x.id === id; })[0], true); },
      close: function (id) { var t = { things: {} }; t.things[id] = { tap: '', tag: null }; leave(); tour = null; merge(t); },
      back: function () { var id = leave(); if (!id) return; var picture = draw(true), g = picture.querySelector('[data-thing="' + id + '"]'); if (g) g.focus({ preventScroll: true }); },
      change: function (more, plan) { merge(more); if (plan) o.plan = plan; if (!inside && !tour && !box.querySelector('.zooming')) draw(); }, // while zooming in, the new picture waits until the child comes back
      help: function () { if (inside && inside.help) inside.help(); },
      stop: function () { alive = false; leave(); }
    };
  }

  function startMoods(id, age) { var out = {}; placeFor(id, age).cast.forEach(function (c) { out[c.who] = c.mood; }); return out; }

  root.DoctorScenes = {
    places: Object.keys(PLACES).map(function (id) { var p = PLACES[id]; return { id: id, bubble: p.bubble, skill: p.skill, title: p.title, where: p.where, skills: p.skills }; }),
    bubble: function (id, age) { return placeFor(id, age).bubble; },
    worn: worn, dressed: function (art, id) { return dressed(art, id); }, startMoods: startMoods, teacherFace: teacherFace, svg: svg, play: play
  };
})(typeof window !== 'undefined' ? window : this);
