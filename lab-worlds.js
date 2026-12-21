// ===== Young Inventors Lab: the client worlds =====
// Every animal client lives in its own little animated world, drawn in the Kidventure style
// (purple ink outlines, soft bright colours), like the Game Inventor's cartoon backgrounds.
// The worlds reuse the shared SCENE_PIECES from adventures.js and add new pieces of their own.
// Nothing here comes from the AI except which client it is and the names of the client's things,
// which are drawn with our own drawings (or the AI's numbers-and-colours shapes, already checked).

// The 3 backgrounds a child can pick on the Lab home (like the Game Inventor's backgrounds).
// The picked one stays the same in every scene of every mission, whoever the client is.
// (The home, meadow, pond, jungle and sky worlds below are kept for later choices.)
var LAB_BACKGROUNDS = ['spooky', 'moonlit', 'snow'];
var LAB_BACKGROUND_NAMES = { spooky: 'Spooky Playroom', moonlit: 'Moonlit Garden', snow: 'Snowy Hills' };
var labBackground = 'spooky';

// Words the AI gets, so the story's setting matches the picture
var LAB_WORLD_WORDS = {
  spooky: 'a friendly Halloween playroom with little smiling pumpkins, a friendly ghost, bats, cobwebs, candles and a cute skull with a bow (fun, never scary)',
  moonlit: 'a garden at night with a smiling moon, a white fence, a tree full of glowing lights, a lantern, a birdhouse and fireflies',
  snow: 'a snowy land with icebergs, an igloo and snowy pine trees',
  pond: 'a sunny pond with lily pads, reeds and dragonflies',
  jungle: 'a green jungle with bamboo, palm trees, vines and a waterfall',
  sky: 'a magical land in the clouds with a floating island and a rainbow',
  home: 'a cosy playroom with a window, a bookcase and a rug',
  meadow: 'a sunny garden with a tree, flowers and a fence'
};

// Which world to draw: always the background the child picked
function labWorldFor() {
  return LAB_BACKGROUNDS.indexOf(labBackground) !== -1 ? labBackground : 'spooky';
}

var LW_INK = 'stroke="#514168" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
var LW_INK2 = 'stroke="#514168" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';

// New pieces for the Lab's worlds (each one is a small drawing)
var LAB_PIECES = {
  // ----- Snow -----
  snowMountains: sceneSvg('0 0 200 56',
    '<path d="M0 56V36L24 14L40 28L62 4L88 32L104 20L128 38L152 8L178 32L200 22V56Z" fill="#DCEBFF"/>' +
    '<path d="M0 36L24 14L40 28L62 4L88 32L104 20L128 38L152 8L178 32L200 22" fill="none" stroke="#514168" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M62 4L88 32L70 30L64 40ZM152 8L178 32L160 30L154 42ZM24 14L40 28L30 27L26 34Z" fill="#C3D9F7"/>' +
    '<path d="M54 13L62 4L71 14L66 12L62 17L58 12ZM144 17L152 8L161 18L156 16L152 21L148 16ZM18 20L24 14L30 20L26 19L24 22L21 19Z" fill="#FFFFFF" stroke="#514168" stroke-width="1.1" stroke-linejoin="round"/>'),
  iceberg: sceneSvg('0 0 120 70',
    '<path d="M6 60L26 24L42 32L58 6L78 28L92 18L114 60Z" fill="#FFFFFF" ' + LW_INK + '/>' +
    '<path d="M58 6L78 28L66 30L62 60H52L54 26ZM92 18L114 60H98L94 30Z" fill="#D9EEFB"/>' +
    '<path d="M30 40L36 44M70 40L74 46" ' + LW_INK2 + '/>' +
    '<path d="M0 62Q15 56 30 62T60 62T90 62T120 62V70H0Z" fill="#7FC4EE" ' + LW_INK2 + '/>'),
  igloo: sceneSvg('0 0 100 64',
    '<path d="M8 62A42 42 0 0 1 92 62Z" fill="#FFFFFF" ' + LW_INK + '/>' +
    '<path d="M20 38H80M12 50H88M30 26H70M40 26V38M60 26V38M28 38V50M50 38V50M72 38V50M40 50V62M62 50V62" fill="none" stroke="#B8D8F2" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M38 62V50A12 12 0 0 1 62 50V62Z" fill="#7FB7EE" ' + LW_INK + '/>' +
    '<path d="M8 62H92" ' + LW_INK + '/>'),
  snowPine: sceneSvg('0 0 54 100',
    '<path d="M23 98V82H31V98" fill="#C99A6E" ' + LW_INK + '/>' +
    '<path d="M27 4L42 30H34L48 54H38L52 82H2L16 54H6L20 30H12Z" fill="#6FCB9F" ' + LW_INK + '/>' +
    '<path d="M27 4L36 20Q31 17 27 21Q23 17 18 20ZM20 30H34Q30 34 27 31Q24 35 20 30ZM16 54H38Q34 59 30 55Q26 60 22 55Q19 58 16 54Z" fill="#FFFFFF" ' + LW_INK2 + '/>'),
  snowman: sceneSvg('0 0 50 76',
    '<circle cx="25" cy="54" r="19" fill="#FFFFFF" ' + LW_INK + '/>' +
    '<circle cx="25" cy="24" r="13" fill="#FFFFFF" ' + LW_INK + '/>' +
    '<path d="M14 13H36M18 13V2H32V13" fill="#514168" ' + LW_INK2 + '/>' +
    '<circle cx="21" cy="21" r="1.8" fill="#514168"/><circle cx="29" cy="21" r="1.8" fill="#514168"/>' +
    '<path d="M25 25L35 28L25 29Z" fill="#FFB27A" ' + LW_INK2 + '/>' +
    '<path d="M13 36Q25 41 37 36L36 42Q25 46 14 42Z" fill="#FF8CB8" ' + LW_INK2 + '/><path d="M31 40L33 50L28 50Z" fill="#FF8CB8" ' + LW_INK2 + '/>' +
    '<circle cx="25" cy="50" r="1.8" fill="#514168"/><circle cx="25" cy="58" r="1.8" fill="#514168"/>' +
    '<path d="M7 46L-2 38M43 46L52 38" ' + LW_INK2 + '/>'),
  fish: sceneSvg('0 0 34 20',
    '<path d="M4 10Q14 0 24 10Q14 20 4 10Z" fill="#FFB27A" ' + LW_INK2 + '/><path d="M24 10L32 4V16Z" fill="#FFB27A" ' + LW_INK2 + '/>' +
    '<circle cx="10" cy="9" r="1.5" fill="#514168"/>'),
  seaWaves: sceneSvg('0 0 400 20',
    '<path d="M0 8Q12 2 24 8T48 8T72 8T96 8T120 8T144 8T168 8T192 8T216 8T240 8T264 8T288 8T312 8T336 8T360 8T384 8T408 8V20H0Z" fill="#8FD0F4" ' + LW_INK2 + '/>'),

  // ----- Pond -----
  pondWater: sceneSvg('0 0 220 50',
    '<ellipse cx="110" cy="26" rx="106" ry="22" fill="#8FD3F5" ' + LW_INK + '/>' +
    '<ellipse class="lw-ripple" cx="70" cy="28" rx="16" ry="4" fill="none" stroke="#FFFFFF" stroke-width="2"/>' +
    '<ellipse class="lw-ripple lw-ripple-late" cx="150" cy="22" rx="14" ry="3.5" fill="none" stroke="#FFFFFF" stroke-width="2"/>' +
    '<path d="M28 30A11 6 0 1 1 46 26L36 28Z" fill="#7FD3A6" ' + LW_INK2 + '/>' +
    '<path d="M176 34A12 6 0 1 1 196 30L186 32Z" fill="#7FD3A6" ' + LW_INK2 + '/>' +
    '<path d="M112 38A10 5 0 1 1 128 35L120 36Z" fill="#7FD3A6" ' + LW_INK2 + '/>' +
    '<g ' + LW_INK2 + '><path d="M182 26Q186 18 190 26Q186 22 182 26Z" fill="#FFB8D8"/><path d="M186 27Q181 19 186 16Q191 19 186 27Z" fill="#FF8CB8"/></g>' +
    '<circle cx="36" cy="24" r="3" fill="#FFE066" ' + LW_INK2 + '/>'),
  reeds: sceneSvg('0 0 44 90',
    '<g fill="none" stroke="#5FBF8C" stroke-width="3" stroke-linecap="round"><path d="M10 90Q8 50 12 18"/><path d="M22 90Q24 46 20 8"/><path d="M34 90Q32 56 36 26"/></g>' +
    '<g fill="#C99A6E" ' + LW_INK2 + '><rect x="8" y="16" width="8" height="20" rx="4"/><rect x="16" y="6" width="8" height="22" rx="4"/><rect x="32" y="24" width="8" height="18" rx="4"/></g>' +
    '<path d="M4 90Q2 66 -2 56M40 90Q44 70 48 62" fill="none" stroke="#7FD3A6" stroke-width="3" stroke-linecap="round"/>'),
  dragonfly: sceneSvg('0 0 40 24',
    '<g fill="#E3F3FE" ' + LW_INK2 + ' opacity=".95"><ellipse cx="14" cy="7" rx="9" ry="3.5"/><ellipse cx="26" cy="7" rx="9" ry="3.5"/><ellipse cx="13" cy="14" rx="7" ry="3"/><ellipse cx="27" cy="14" rx="7" ry="3"/></g>' +
    '<rect x="18" y="3" width="4" height="20" rx="2" fill="#7FB7EE" ' + LW_INK2 + '/><circle cx="20" cy="4" r="3" fill="#7FB7EE" ' + LW_INK2 + '/>'),
  mushroom: sceneSvg('0 0 40 36',
    '<path d="M15 34V20H25V34Z" fill="#FFF6E6" ' + LW_INK2 + '/>' +
    '<path d="M3 22Q4 4 20 4Q36 4 37 22Z" fill="#FF8C8C" ' + LW_INK + '/>' +
    '<circle cx="13" cy="13" r="3" fill="#FFFFFF"/><circle cx="25" cy="10" r="2.5" fill="#FFFFFF"/><circle cx="29" cy="17" r="2" fill="#FFFFFF"/>'),
  stones: sceneSvg('0 0 80 22',
    '<g fill="#C7C1DA" ' + LW_INK2 + '><ellipse cx="14" cy="14" rx="12" ry="7"/><ellipse cx="40" cy="16" rx="9" ry="5"/><ellipse cx="64" cy="13" rx="13" ry="8"/></g>' +
    '<path d="M8 11Q13 9 18 11M58 10Q64 7 70 10" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>'),

  // ----- Jungle -----
  bamboo: sceneSvg('0 0 50 140',
    '<g fill="#9BDB8A" ' + LW_INK2 + '><rect x="6" y="10" width="10" height="130" rx="4"/><rect x="22" y="0" width="10" height="140" rx="4"/><rect x="38" y="24" width="9" height="116" rx="4"/></g>' +
    '<path d="M6 40H16M6 74H16M6 108H16M22 30H32M22 64H32M22 98H32M38 56H47M38 92H47" ' + LW_INK2 + '/>' +
    '<g fill="#6FCB9F" ' + LW_INK2 + '><path d="M16 38Q28 28 34 34Q24 40 16 38Z"/><path d="M22 62Q8 52 2 58Q12 66 22 62Z"/><path d="M32 96Q46 88 50 94Q42 100 32 96Z"/><path d="M16 106Q4 98 -2 104Q8 110 16 106Z"/></g>'),
  palm: sceneSvg('0 0 100 140',
    '<path d="M44 140Q40 100 52 56H62Q52 100 58 140Z" fill="#D9A066" ' + LW_INK + '/>' +
    '<path d="M46 120H57M47 100H58M50 80H60" ' + LW_INK2 + '/>' +
    '<g fill="#6FCB9F" ' + LW_INK + '><path d="M56 54Q30 30 4 44Q30 38 56 58Z"/><path d="M58 54Q80 26 98 40Q78 38 60 58Z"/><path d="M56 52Q50 18 26 10Q48 26 54 56Z"/><path d="M58 52Q70 20 92 16Q72 30 60 56Z"/><path d="M56 56Q34 58 20 76Q38 64 58 60Z"/></g>' +
    '<g fill="#B97A4A" ' + LW_INK2 + '><circle cx="52" cy="60" r="5"/><circle cx="62" cy="62" r="5"/></g>'),
  vines: sceneSvg('0 0 400 46',
    '<path d="M0 4Q50 30 100 6T200 8T300 6T400 4" fill="none" stroke="#5FBF8C" stroke-width="4" stroke-linecap="round"/>' +
    (function () {
      var out = '';
      var spots = [[30, 16], [70, 18], [120, 12], [165, 14], [230, 16], [270, 12], [330, 15], [370, 10]];
      spots.forEach(function (p, i) {
        out += '<path d="M' + p[0] + ' ' + p[1] + 'q-8 6 -4 14q6 -2 4 -14z" fill="#7FD3A6" ' + LW_INK2 + '/>';
        if (i % 2 === 0) out += '<g class="lw-flower" ' + LW_INK2 + '><circle cx="' + (p[0] + 8) + '" cy="' + (p[1] + 4) + '" r="5" fill="' + ['#FF8CB8', '#FFB27A', '#DCC6F5', '#FFE066'][i / 2] + '"/><circle cx="' + (p[0] + 8) + '" cy="' + (p[1] + 4) + '" r="1.8" fill="#FFE066"/></g>';
      });
      return out;
    })()),
  bigLeaves: sceneSvg('0 0 110 70',
    '<g ' + LW_INK + '><path d="M54 70Q20 66 6 34Q34 26 54 70Z" fill="#5FBF8C"/><path d="M56 70Q60 30 96 14Q104 50 56 70Z" fill="#7FD3A6"/><path d="M54 70Q48 40 62 6Q80 34 54 70Z" fill="#9BDB8A"/></g>' +
    '<path d="M54 70Q30 54 14 38M56 70Q76 42 92 22M54 70Q56 40 62 12" fill="none" ' + LW_INK2 + '/>'),
  parrot: sceneSvg('0 0 40 46',
    '<path d="M14 44L18 30" ' + LW_INK2 + '/><path d="M22 44L22 30" ' + LW_INK2 + '/>' +
    '<path d="M10 22Q8 6 20 6Q32 6 30 22Q30 34 20 34Q10 34 10 22Z" fill="#FF8C8C" ' + LW_INK + '/>' +
    '<path d="M10 22Q4 30 8 40Q16 34 18 26Z" fill="#7FB7EE" ' + LW_INK2 + '/>' +
    '<path d="M28 12Q36 12 34 20Q30 16 27 17Z" fill="#FFE066" ' + LW_INK2 + '/>' +
    '<circle cx="24" cy="13" r="2.4" fill="#FFFFFF" ' + LW_INK2 + '/><circle cx="24.5" cy="13" r="1" fill="#514168"/>' +
    '<path d="M2 44H38" stroke="#B97A4A" stroke-width="4" stroke-linecap="round"/>'),
  waterfall: sceneSvg('0 0 70 100',
    '<path d="M2 100V30Q4 10 18 8H52Q66 10 68 30V100Z" fill="#B9A9D6" ' + LW_INK + '/>' +
    '<path d="M20 8H50V100H20Z" fill="#A9D9FA" ' + LW_INK2 + '/>' +
    '<g class="lw-fall" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"><path d="M27 10V100"/><path d="M35 10V100"/><path d="M43 10V100"/></g>' +
    '<path d="M4 34L14 30M56 40L66 36M6 70L16 66" ' + LW_INK2 + '/>' +
    '<g fill="#FFFFFF" ' + LW_INK2 + '><circle cx="22" cy="96" r="5"/><circle cx="34" cy="98" r="6"/><circle cx="47" cy="96" r="5"/></g>'),

  // ----- Sky -----
  floatIsland: sceneSvg('0 0 150 96',
    '<path d="M12 40Q75 28 138 40L104 74L84 90L64 76L40 70Z" fill="#C9B6F2" ' + LW_INK + '/>' +
    '<path d="M40 56L54 62M90 58L104 54M70 72L78 80" ' + LW_INK2 + '/>' +
    '<ellipse cx="75" cy="40" rx="64" ry="11" fill="#A7E8C6" ' + LW_INK + '/>' +
    '<g ' + LW_INK2 + '><circle cx="34" cy="38" r="4" fill="#FF8CB8"/><circle cx="116" cy="38" r="4" fill="#FFE066"/><circle cx="104" cy="44" r="3.5" fill="#DCC6F5"/></g>' +
    '<path class="lw-fall" d="M118 46V96" fill="none" stroke="#A9D9FA" stroke-width="4" stroke-linecap="round"/>'),
  castle: sceneSvg('0 0 80 96',
    '<g ' + LW_INK + '><rect x="14" y="40" width="52" height="54" fill="#FFD6EC"/><rect x="4" y="30" width="16" height="64" fill="#FFE3F2"/><rect x="60" y="30" width="16" height="64" fill="#FFE3F2"/><rect x="30" y="22" width="20" height="72" fill="#FFF0F8"/>' +
    '<path d="M2 32L12 12L22 32Z" fill="#C9B6F2"/><path d="M58 32L68 12L78 32Z" fill="#C9B6F2"/><path d="M28 24L40 0L52 24Z" fill="#A9D9FA"/>' +
    '<path d="M34 94V78A6 6 0 0 1 46 78V94Z" fill="#DCC6F5"/></g>' +
    '<g fill="#FFE066" ' + LW_INK2 + '><circle cx="40" cy="40" r="4"/><rect x="8" y="46" width="7" height="9" rx="3"/><rect x="65" y="46" width="7" height="9" rx="3"/></g>' +
    '<path class="lw-flag" d="M40 0V-10L50 -6L40 -3" fill="#FF8CB8" ' + LW_INK2 + '/>'),
  cloudFloor: sceneSvg('0 0 400 40',
    '<path d="M0 40V20Q14 6 30 16Q42 2 60 14Q74 4 88 16Q104 4 120 16Q136 6 150 18Q166 2 184 14Q200 4 214 16Q230 6 246 16Q262 2 280 14Q294 6 310 16Q326 4 342 16Q358 6 372 16Q388 6 400 18V40Z" fill="#FFFFFF" ' + LW_INK + '/>'),
  sparkle: sceneSvg('0 0 20 20',
    '<path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z" fill="#FFE066" ' + LW_INK2 + '/>'),

  // ----- Home -----
  rug: sceneSvg('0 0 220 40',
    '<ellipse cx="110" cy="20" rx="106" ry="17" fill="#FFB8C8" ' + LW_INK + '/>' +
    '<ellipse cx="110" cy="20" rx="84" ry="12" fill="#FFE07A" stroke="#514168" stroke-width="2"/>' +
    '<ellipse cx="110" cy="20" rx="58" ry="7.5" fill="#A9D9FA" stroke="#514168" stroke-width="2"/>'),
  mouseHole: sceneSvg('0 0 40 34',
    '<path d="M4 34V18A16 16 0 0 1 36 18V34Z" fill="#514168" ' + LW_INK + '/>' +
    '<circle cx="15" cy="22" r="1.8" fill="#FFE066"/><circle cx="23" cy="22" r="1.8" fill="#FFE066"/>'),
  yarnBasket: sceneSvg('0 0 60 46',
    '<g ' + LW_INK2 + '><circle cx="20" cy="18" r="11" fill="#FF8CB8"/><circle cx="38" cy="16" r="10" fill="#A9D9FA"/></g>' +
    '<path d="M12 14Q20 10 28 16M30 12Q38 8 46 14" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M4 24H56L50 44H10Z" fill="#E9C9A0" ' + LW_INK + '/><path d="M8 32H52M10 38H50" ' + LW_INK2 + '/>'),
  // ----- Spooky Playroom (a friendly Halloween playroom) -----
  nightWindow: sceneSvg('0 0 140 104',
    '<rect x="4" y="4" width="132" height="92" rx="8" fill="#C99A6E" ' + LW_INK + '/>' +
    '<rect x="14" y="14" width="112" height="72" rx="4" fill="#4E5BC8" ' + LW_INK2 + '/>' +
    '<circle cx="96" cy="38" r="15" fill="#FFE58F" ' + LW_INK2 + '/><circle cx="91" cy="34" r="3" fill="#F6D06A"/><circle cx="101" cy="44" r="2.4" fill="#F6D06A"/>' +
    '<g fill="#FFFFFF"><circle cx="30" cy="26" r="1.6"/><circle cx="52" cy="40" r="1.3"/><circle cx="40" cy="62" r="1.6"/><circle cx="116" cy="70" r="1.3"/><circle cx="70" cy="24" r="1.3"/></g>' +
    '<path class="lw-flap" d="M44 50Q50 44 56 50Q60 46 64 50Q60 52 60 56Q56 52 50 56Q48 52 44 50Z" fill="#7A55B8" ' + LW_INK2 + '/>' +
    '<path d="M70 14V86M14 50H126" ' + LW_INK + '/>' +
    '<path d="M4 96H136V102H4Z" fill="#B48258" ' + LW_INK2 + '/>'),
  cobweb: sceneSvg('0 0 60 60',
    '<g fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity=".95">' +
    '<path d="M0 0L58 22M0 0L44 44M0 0L22 58"/>' +
    '<path d="M18 7Q14 14 7 18M33 12Q24 24 12 33M47 17Q34 34 17 47"/></g>' +
    '<path d="M44 44V52" stroke="#FFFFFF" stroke-width="1.2"/><circle cx="44" cy="55" r="3.4" fill="#7A55B8" ' + LW_INK2 + '/>'),
  pumpkin: sceneSvg('0 0 70 60',
    '<path d="M35 12Q34 4 40 2" fill="none" stroke="#6CC46A" stroke-width="4" stroke-linecap="round"/>' +
    '<ellipse cx="20" cy="36" rx="16" ry="21" fill="#FF9F43" ' + LW_INK + '/><ellipse cx="50" cy="36" rx="16" ry="21" fill="#FF9F43" ' + LW_INK + '/>' +
    '<ellipse cx="35" cy="36" rx="16" ry="23" fill="#FFB25E" ' + LW_INK + '/>' +
    '<path d="M24 30L29 24L33 30ZM37 30L41 24L46 30Z" fill="#FFE066" ' + LW_INK2 + '/>' +
    '<path d="M23 40Q35 52 47 40Q41 44 35 44Q29 44 23 40Z" fill="#FFE066" ' + LW_INK2 + '/>' +
    '<circle cx="21" cy="38" r="3" fill="#FF8CB8" opacity=".7"/><circle cx="49" cy="38" r="3" fill="#FF8CB8" opacity=".7"/>'),
  ghost: sceneSvg('0 0 50 60',
    '<path d="M6 54V26A19 19 0 0 1 44 26V54L38 49L32 55L25 49L18 55L12 49Z" fill="#FFFFFF" ' + LW_INK + '/>' +
    '<circle cx="19" cy="26" r="3" fill="#514168"/><circle cx="31" cy="26" r="3" fill="#514168"/>' +
    '<path d="M21 34Q25 38 29 34" fill="none" ' + LW_INK2 + '/>' +
    '<circle cx="14" cy="32" r="3" fill="#FF8CB8" opacity=".6"/><circle cx="36" cy="32" r="3" fill="#FF8CB8" opacity=".6"/>' +
    '<path d="M6 34L-2 28M44 34L52 28" ' + LW_INK2 + '/>'),
  bat: sceneSvg('0 0 50 26',
    '<g class="lw-flap"><path d="M25 12Q15 0 2 6Q8 10 6 16Q12 12 16 18Q20 12 25 16Q30 12 34 18Q38 12 44 16Q42 10 48 6Q35 0 25 12Z" fill="#8E63CF" ' + LW_INK2 + '/></g>' +
    '<circle cx="25" cy="13" r="5" fill="#8E63CF" ' + LW_INK2 + '/><circle cx="23" cy="12" r="1" fill="#FFFFFF"/><circle cx="27" cy="12" r="1" fill="#FFFFFF"/>'),
  witchHat: sceneSvg('0 0 50 40',
    '<path d="M4 36Q25 30 46 36Q25 42 4 36Z" fill="#8E63CF" ' + LW_INK2 + '/>' +
    '<path d="M14 34L24 4Q30 2 32 8L36 34Z" fill="#8E63CF" ' + LW_INK2 + '/><path d="M15 28H35" stroke="#FFE066" stroke-width="4"/>'),

  bunting: sceneSvg('0 0 400 40',
    '<path d="M0 3Q100 22 200 4Q300 22 400 3" fill="none" stroke="#514168" stroke-width="2"/>' +
    '<g ' + LW_INK2 + '>' +
    '<path d="M14 6L34 9L22 30Z" fill="#FF9F43"/><path d="M46 11L66 14L54 34Z" fill="#B58BE6"/><path d="M80 14L100 15L88 36Z" fill="#7FE0A8"/>' +
    '<path d="M114 14L134 13L122 35Z" fill="#FF9F43"/><path d="M148 11L168 8L156 31Z" fill="#B58BE6"/>' +
    '<path d="M214 6L234 9L222 30Z" fill="#7FE0A8"/><path d="M246 11L266 14L254 34Z" fill="#FF9F43"/><path d="M280 14L300 15L288 36Z" fill="#B58BE6"/>' +
    '<path d="M314 14L334 13L322 35Z" fill="#7FE0A8"/><path d="M348 11L368 8L356 31Z" fill="#FF9F43"/></g>' +
    '<g fill="#514168"><circle cx="23" cy="15" r="1.6"/><circle cx="56" cy="20" r="1.6"/><circle cx="123" cy="21" r="1.6"/><circle cx="255" cy="20" r="1.6"/><circle cx="357" cy="17" r="1.6"/></g>'),
  skull: sceneSvg('0 0 40 40',
    '<path d="M6 19A14 14 0 0 1 34 19V26Q34 30 30 30V37H10V30Q6 30 6 26Z" fill="#FFFFFF" ' + LW_INK2 + '/>' +
    '<circle cx="14" cy="21" r="4.6" fill="#514168"/><circle cx="26" cy="21" r="4.6" fill="#514168"/>' +
    '<circle cx="15.2" cy="19.8" r="1.4" fill="#FFFFFF"/><circle cx="27.2" cy="19.8" r="1.4" fill="#FFFFFF"/>' +
    '<path d="M18.6 27.5L20 25L21.4 27.5Z" fill="#514168"/><path d="M14 31V37M18 31V37M22 31V37M26 31V37" ' + LW_INK2 + '/>' +
    '<path d="M27 9L33 5L33 12ZM27 9L21 5L21 12Z" fill="#FF8CB8" ' + LW_INK2 + '/><circle cx="27" cy="9" r="2" fill="#FF8CB8" ' + LW_INK2 + '/>'),
  candles: sceneSvg('0 0 50 44',
    '<g ' + LW_INK2 + '><rect x="6" y="20" width="9" height="22" rx="2" fill="#FFF3E2"/><rect x="20" y="12" width="10" height="30" rx="2" fill="#FFF3E2"/><rect x="35" y="24" width="9" height="18" rx="2" fill="#FFF3E2"/></g>' +
    '<g class="lw-flicker" fill="#FFB25E" ' + LW_INK2 + '><path d="M10.5 18Q7 13 10.5 7Q14 13 10.5 18Z"/><path d="M25 10Q21 5 25 -1Q29 5 25 10Z"/><path d="M39.5 22Q36 17 39.5 11Q43 17 39.5 22Z"/></g>' +
    '<circle cx="25" cy="6" r="10" fill="#FFE066" opacity=".25"/>'),
  spider: sceneSvg('0 0 20 60',
    '<path d="M10 0V40" stroke="#FFFFFF" stroke-width="1.2"/>' +
    '<path d="M2 40L6 44M2 48L6 46M18 40L14 44M18 48L14 46" ' + LW_INK2 + '/>' +
    '<circle cx="10" cy="45" r="6" fill="#B58BE6" ' + LW_INK2 + '/><circle cx="8" cy="44" r="1.2" fill="#FFFFFF"/><circle cx="12" cy="44" r="1.2" fill="#FFFFFF"/>'),
  roundRug: sceneSvg('0 0 220 40',
    '<ellipse cx="110" cy="20" rx="106" ry="17" fill="#8E63CF" ' + LW_INK + '/>' +
    '<ellipse cx="110" cy="20" rx="86" ry="11" fill="none" stroke="#FFB25E" stroke-width="3.5" stroke-dasharray="12 8"/>' +
    '<ellipse cx="110" cy="20" rx="44" ry="5" fill="none" stroke="#C9B3F0" stroke-width="2.5"/>'),
};

// Where each piece goes in each world (in % of the scene), like the Game Inventor's SCENE_LAYOUTS
var LAB_WORLD_LAYOUTS = {
  spooky: [
    { piece: 'bunting', left: 0, top: 0, width: 100 },
    { piece: 'cobweb', left: 0, top: 0, width: 16 },
    { piece: 'cobweb', right: 0, top: 0, width: 14, className: 'lw-flip' },
    { piece: 'spider', left: 13, top: 4, width: 2.6, className: 'lw-dangle' },
    { piece: 'nightWindow', left: 33, top: 12, width: 34 },
    { piece: 'bat', left: -8, top: 16, width: 7, className: 'scene-fly' },
    { piece: 'bat', left: -8, top: 32, width: 5, className: 'scene-fly scene-fly-late' },
    { piece: 'spookyShelf', left: 3, bottom: 21, width: 15 },
    { piece: 'ghost', right: 10, top: 22, width: 11, className: 'lw-float' },
    { piece: 'pumpkinPile', right: 2, bottom: 19, width: 21 },
    { piece: 'roundRug', left: 22, bottom: 5, width: 56 }
  ],
  moonlit: [
    { piece: 'moon', left: 30, top: 20, width: 10 },
    { piece: 'backHills', left: 0, bottom: 45, width: 100, className: 'lw-night-back' },
    { piece: 'hills', left: 0, bottom: 41, width: 100, className: 'lw-night-front' },
    { piece: 'fence', left: 0, bottom: 41, width: 100 },
    { piece: 'grass', left: 0, bottom: 40, width: 100 },
    { piece: 'appleTree', left: 3, bottom: 40, width: 17, className: 'lw-lantern-tree' },
    { piece: 'lantern', left: 21, bottom: 41, width: 4.5 },
    { piece: 'flowers', left: 25, bottom: 40, width: 15, className: 'lw-night-flowers' },
    { piece: 'birdhouse', right: 24, bottom: 40, width: 5, className: 'lw-night-house' },
    { piece: 'bushes', right: 2, bottom: 40, width: 20 },
    { piece: 'stones', left: 3, bottom: 5, width: 14 },
    { piece: 'flowers', left: 18, bottom: 0, width: 13, className: 'lw-night-flowers' },
    { piece: 'flowers', right: 1, bottom: 2, width: 14, className: 'lw-night-flowers' }
  ],
  snow: [
    { piece: 'sun', right: 5, top: 4, width: 11 },
    { piece: 'cloud', left: 6, top: 8, width: 14, className: 'scene-drift' },
    { piece: 'cloud', left: 52, top: 4, width: 10, className: 'scene-drift scene-drift-slow' },
    { piece: 'bird', left: -8, top: 18, width: 5, className: 'scene-fly' },
    { piece: 'snowMountains', left: 0, bottom: 34, width: 100 },
    { piece: 'seaWaves', left: 0, bottom: 22, width: 100, className: 'lw-waves' },
    { piece: 'iceberg', left: 58, bottom: 21, width: 22, className: 'lw-float' },
    { piece: 'fish', left: 40, bottom: 26, width: 5, className: 'lw-jump' },
    { piece: 'igloo', left: 2, bottom: 14, width: 22 },
    { piece: 'snowPine', right: 3, bottom: 13, width: 9 },
    { piece: 'snowPine', right: 12, bottom: 15, width: 6.5 },
    { piece: 'snowman', left: 25, bottom: 12, width: 8 }
  ],
  pond: [
    { piece: 'skyRainbow', left: 30, top: 8, width: 28 },
    { piece: 'sun', right: 5, top: 4, width: 11 },
    { piece: 'cloud', left: 6, top: 8, width: 14, className: 'scene-drift' },
    { piece: 'cloud', left: 60, top: 6, width: 9, className: 'scene-drift scene-drift-fast' },
    { piece: 'bird', left: -8, top: 20, width: 4.5, className: 'scene-fly scene-fly-late' },
    { piece: 'backHills', left: 0, bottom: 32, width: 100 },
    { piece: 'hills', left: 0, bottom: 28, width: 100 },
    { piece: 'appleTree', left: 2, bottom: 25, width: 16 },
    { piece: 'pondWater', left: 30, bottom: 8, width: 62 },
    { piece: 'reeds', left: 25, bottom: 12, width: 8, className: 'lw-sway' },
    { piece: 'reeds', right: 2, bottom: 10, width: 9, className: 'lw-sway lw-sway-late' },
    { piece: 'mushroom', left: 18, bottom: 8, width: 6 },
    { piece: 'stones', left: 4, bottom: 4, width: 14 },
    { piece: 'flowers', right: 12, bottom: 26, width: 14 },
    { piece: 'dragonfly', left: 46, top: 36, width: 6, className: 'scene-flutter' },
    { piece: 'dragonfly', right: 22, top: 30, width: 5, className: 'scene-flutter scene-flutter-late' }
  ],
  jungle: [
    { piece: 'sun', right: 34, top: 6, width: 10 },
    { piece: 'cloud', left: 30, top: 10, width: 12, className: 'scene-drift scene-drift-slow' },
    { piece: 'backHills', left: 0, bottom: 30, width: 100, className: 'lw-deep' },
    { piece: 'waterfall', right: 14, bottom: 22, width: 14 },
    { piece: 'palm', left: 0, bottom: 14, width: 20, className: 'lw-sway-slow' },
    { piece: 'bamboo', right: 1, bottom: 10, width: 11, className: 'lw-sway' },
    { piece: 'bamboo', left: 18, bottom: 16, width: 8, className: 'lw-sway lw-sway-late' },
    { piece: 'parrot', left: 12, top: 32, width: 6, className: 'lw-bob' },
    { piece: 'vines', left: 0, top: 0, width: 100 },
    { piece: 'butterfly', left: 52, top: 30, width: 4.5, className: 'scene-flutter' },
    { piece: 'bigLeaves', left: -3, bottom: 0, width: 22 },
    { piece: 'bigLeaves', right: -3, bottom: 0, width: 20, className: 'lw-flip' },
    { piece: 'flowers', left: 22, bottom: 6, width: 14 }
  ],
  sky: [
    { piece: 'rainbow', left: 6, top: 8, width: 26 },
    { piece: 'cloud', left: 40, top: 6, width: 14, className: 'scene-drift' },
    { piece: 'cloud', right: 4, top: 22, width: 12, className: 'scene-drift scene-drift-slow' },
    { piece: 'cloud', left: 2, top: 40, width: 10, className: 'scene-drift scene-drift-fast' },
    { piece: 'floatIsland', right: 6, top: 26, width: 26, className: 'lw-float' },
    { piece: 'castle', right: 15, top: 9, width: 9, className: 'lw-float' },
    { piece: 'sparkle', left: 30, top: 34, width: 3, className: 'lw-twinkle' },
    { piece: 'sparkle', left: 56, top: 22, width: 2.5, className: 'lw-twinkle lw-twinkle-late' },
    { piece: 'sparkle', right: 40, top: 46, width: 3, className: 'lw-twinkle' },
    { piece: 'butterfly', left: 22, top: 50, width: 4.5, className: 'scene-flutter' },
    { piece: 'cloudFloor', left: 0, bottom: 14, width: 100 }
  ],
  home: [
    { piece: 'rainbow', left: 3, top: 14, width: 13 },
    { piece: 'bookcase', left: 3, bottom: 24, width: 16 },
    { piece: 'window', left: 32, top: 9, width: 36 },
    { piece: 'clock', right: 20, top: 11, width: 6 },
    { piece: 'frame', right: 14, top: 26, width: 8 },
    { piece: 'plant', right: 2, bottom: 23, width: 11 },
    { piece: 'mouseHole', right: 16, bottom: 26, width: 6 },
    { piece: 'rug', left: 22, bottom: 5, width: 56 },
    { piece: 'yarnBasket', left: 4, bottom: 6, width: 12 }
  ],
  meadow: SCENE_LAYOUTS.garden
};

// The ground and sky colours of each world
var LAB_WORLD_GROUND_HEIGHT = { spooky: 25, moonlit: 40, snow: 24, pond: 30, jungle: 22, sky: 16, home: 25, meadow: 40 };

// Little things that fall or twinkle over a world
function labWorldParticles(world) {
  if (world === 'snow') return '<div class="lw-snow">' + new Array(19).join('<i></i>') + '</div><div class="lw-aurora"></div>';
  if (world === 'moonlit') return '<div class="scene-stars lw-stars">' + new Array(16).join('<i></i>') + '</div><div class="scene-fireflies">' + new Array(7).join('<i></i>') + '</div>';
  if (world === 'spooky') return '<div class="lw-sparks">' + new Array(9).join('<i></i>') + '</div>';
  if (world === 'sky') return '<div class="scene-stars lw-stars">' + new Array(16).join('<i></i>') + '</div>';
  if (world === 'jungle') return '<div class="lw-leaves">' + new Array(7).join('<i></i>') + '</div>';
  if (world === 'pond') return '<div class="lw-bubbles">' + new Array(7).join('<i></i>') + '</div>';
  return '';
}

// Puts one drawing inside another at a fixed spot, so pieces that belong together never drift apart
function lwNest(svg, x, y, w, h) {
  return svg.replace('<svg ', '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" ');
}
// The bookcase with candles and a skull standing on top, drawn as one piece
LAB_PIECES.spookyShelf = sceneSvg('0 0 90 140',
  lwNest(SCENE_PIECES.bookcase, 0, 28, 90, 112) + lwNest(LAB_PIECES.candles, 6, 1, 40, 35) + lwNest(LAB_PIECES.skull, 54, 8, 28, 28));
// A little pile of pumpkins in the corner: two small ones behind, a big one wearing the witch hat in front
LAB_PIECES.pumpkinPile = sceneSvg('0 0 150 80',
  lwNest(LAB_PIECES.pumpkin, 0, 40, 46, 39) + lwNest(LAB_PIECES.pumpkin, 112, 49, 34, 29) +
  lwNest(LAB_PIECES.pumpkin, 35, 12, 80, 68) + lwNest(LAB_PIECES.witchHat, 55, 0, 40, 32));

function labPieceHtml(item) {
  var style = 'width:' + item.width + '%;';
  ['left', 'right', 'top', 'bottom'].forEach(function (side) {
    if (item[side] !== undefined) style += side + ':' + item[side] + '%;';
  });
  var inner = item.piece === 'fence' ? '' : (LAB_PIECES[item.piece] || SCENE_PIECES[item.piece] || '');
  return '<div class="scene-piece scene-' + item.piece + (item.className ? ' ' + item.className : '') + '" style="' + style + '">' + inner + '</div>';
}

// One of the client's things (a drawing we have, or the AI's checked shapes)
function labPropSvg(prop) {
  if (!prop) return '';
  if (prop.drawing && ANIMATION_DRAWINGS[prop.drawing] !== undefined) return drawObjectSvg(prop.drawing);
  if (prop.shapes) return drawShapesSvg(prop.shapes);
  return '';
}

// The mission's problem drawn on its own (for the problem card under the scene).
// Returns { art, name }: the drawings side by side, and their names joined, both safe to show.
function labProblemParts(props) {
  var arts = [], names = [];
  (props || []).slice(0, 2).forEach(function (prop) {
    var art = labPropSvg(prop);
    if (art) { arts.push('<span class="lab-problem-item">' + art + '</span>'); if (prop.name) names.push(makeTextSafe(prop.name)); }
  });
  return { art: arts.join(''), name: names.join(' + ') };
}

// Builds a whole world with the client standing in it.
// options: { props: [{ name, drawing | shapes }], mood: 'happy' | 'sad' | '', className, noClient }
function labWorldHtml(client, options) {
  var opts = options || {};
  var world = LAB_BACKGROUNDS.indexOf(opts.world) !== -1 ? opts.world : labWorldFor(); // a thumbnail can ask for one world
  var html = '<div class="lab-world lw-' + world + (opts.className ? ' ' + opts.className : '') + '" aria-hidden="true">' +
    '<div class="lw-ground" style="height:' + LAB_WORLD_GROUND_HEIGHT[world] + '%"></div>' +
    labWorldParticles(world);
  if (world === 'home') html += drawFairyLights();
  LAB_WORLD_LAYOUTS[world].forEach(function (item) { html += labPieceHtml(item); });
  // The mission's problem stands in the scene, drawn big with a white sticker outline so it pops
  // from any background, and a small name tag underneath
  var arts = [], names = [];
  (opts.props || []).slice(0, 2).forEach(function (prop) {
    var art = labPropSvg(prop);
    if (art) { arts.push('<span class="lw-problem-item">' + art + '</span>'); if (prop.name) names.push(makeTextSafe(prop.name)); }
  });
  if (arts.length) {
    html += '<div class="lw-problem' + (arts.length > 1 ? ' is-two' : '') + '">' +
      '<div class="lw-problem-art">' + arts.join('') + '</div>' +
      (names.length ? '<span class="lw-problem-name">' + names.join(' + ') + '</span>' : '') +
      '</div>';
  }
  if (!opts.noClient) {
    html += '<div class="lw-client' + (opts.mood ? ' is-' + opts.mood : '') + '">' + labAvatar(client, '') + '<span class="lw-shadow"></span></div>';
  }
  return html + '</div>';
}

// Makes the client in a world jump for joy or wobble sadly for a moment
function labClientReact(rootEl, mood) {
  var who = rootEl && rootEl.querySelector('.lw-client');
  if (!who) return;
  who.classList.remove('is-happy', 'is-sad');
  void who.offsetWidth; // restart the animation
  who.classList.add(mood === 'happy' ? 'is-happy' : 'is-sad');
  // a big tick or cross pops up over the client, so the result of the try is easy to see
  var old = who.querySelector('.lw-react');
  if (old) old.parentNode.removeChild(old);
  var pop = document.createElement('span');
  pop.className = 'lw-react ' + (mood === 'happy' ? 'is-yes' : 'is-no');
  pop.setAttribute('aria-hidden', 'true');
  pop.innerHTML = mood === 'happy'
    ? '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#8EE0B0" stroke="#514168" stroke-width="3"/><path d="M12 21l6 6 11-13" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    : '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#FFB8CF" stroke="#514168" stroke-width="3"/><path d="M14 14l12 12M26 14l-12 12" fill="none" stroke="#514168" stroke-width="4" stroke-linecap="round"/></svg>';
  who.appendChild(pop);
}
