// Shared by every job game: coins, soft sounds, and the real-life mission at the end of a day.
// Kidventure makes screen time count, so every job can be played for one short day, and then it is closed for 12 hours.
// While it is closed, Hoot has a mission to use the same skill in real life.
var JOB = (function () {
  var K = '#514168', M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', CLOSED = 12 * 60 * 60 * 1000, sound = null;
  function any(n) { return Math.floor(Math.random() * n); }
  function shuffle(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = any(i + 1), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function coin(w) { return '<svg viewBox="0 0 24 24" width="' + w + '" height="' + w + '" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#FFC93F" stroke="' + K + '" stroke-width="2.2"/><circle cx="12" cy="12" r="6.6" fill="#FFE08A"/><path d="M12 7.4 L13.4 10.4 L16.6 10.7 L14.2 12.8 L15 16 L12 14.3 L9 16 L9.8 12.8 L7.4 10.7 L10.6 10.4 Z" fill="#F0A23A"/></svg>'; }
  function wake() { try { sound = sound || new (window.AudioContext || window.webkitAudioContext)(); sound.resume(); } catch (err) {} }
  function loud() { return typeof hootVolume === 'undefined' ? 1 : hootSoundOn ? hootVolume.sounds * 1.6 : 0; } // the Sounds button and its slider
  function tone(list) { var l = loud(); if (!l || !sound || sound.state !== 'running') return; list.forEach(function (n) { var o = sound.createOscillator(), g = sound.createGain(), t = sound.currentTime + n[1]; o.type = n[3] || 'triangle'; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime((n[4] || .1) * l, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + n[2]); o.connect(g); g.connect(sound.destination); o.start(t); o.stop(t + n[2] + .02); }); }
  var SOUND = { bell: [[1319, 0, .5], [1760, .14, .7]], pop: [[587, 0, .12], [784, .05, .14]], good: [[784, 0, .25], [988, .1, .25], [1319, .2, .5]], coins: [[988, 0, .12], [1319, .08, .4], [1568, .18, .4]], oops: [[330, 0, .2], [262, .16, .3]], day: [[523, 0, .3], [659, .14, .3], [784, .28, .3], [1047, .42, .7]] };

  // ----- small pictures for the missions, about 60 wide, the middle is 0,0 -----
  var A = ART, p = A.p, r = A.r, c = A.c, e = A.e, ln = A.ln, at = A.at, many = A.many;
  function face(x, y, k, f, hair) { return at(x, y, k, c(0, 0, 11, f, M) + p('M-11 -1 C-12 -14 12 -14 11 -1 C5 -4 -2 -5 -4 -8 C-6 -4 -9 -2 -11 -1 Z', hair, M) + c(-4, 2, 1.5, K, '') + c(4, 2, 1.5, K, '') + p('M-3.4 5.6 Q0 8.6 3.4 5.6', 'none', M)); }
  function body(x, y, k, f) { return at(x, y, k, p('M-13 18 C-13 4 -7 0 0 0 C7 0 13 4 13 18 Z', f, M)); }
  function pair(a, b) { return body(-13, 10, 1, a) + face(-13, 0, 1, '#F6D2B8', '#B5651D') + body(14, 10, 1, b) + face(14, 0, 1, '#C98B5E', '#3A2E48'); }
  var ART_FOR = {
    snack: function () { return p('M-24 0 H24 C23 18 12 22 0 22 C-12 22 -23 18 -24 0 Z', '#9CC4F4', M) + c(-11, -5, 8, '#FFD25E', M) + c(4, -8, 9, '#EF6A6A', M) + c(15, -3, 6.6, '#8CC892', M) + p('M4 -17 q1 -5 5 -6', 'none', M) + e(0, 1, 24, 4, '#C6DCF2', M) + ln('M-14 9 C-12 14 -8 16 -5 17', '#fff', 3); },
    table: function () { return c(0, 0, 17, '#fff', M) + c(0, 0, 10.5, '#DDF1E5', M) + ln('M-27 -14 V18 M-30.4 -14 V-6 M-23.6 -14 V-6 M-30.4 -6 H-23.6', K, 2.6) + p('M25 18 V-14 C32 -10 32 0 25 4 Z', '#C9D2E6', M); },
    blocks: function () { return r(-24, 6, 48, 15, 2, '#9CC4F4', M) + r(-17, -9, 34, 15, 2, '#FFD25E', M) + r(-10, -23, 20, 14, 2, '#FA9E88', M) + ln('M-18 12 H-6 M-11 -3 H0', '#fff', 3); },
    talk: function () { return pair('#8FD0B1', '#CDB9F2') + p('M-6 -28 H22 V-14 H4 L-2 -9 L-1 -14 H-6 Z', '#fff', M) + ln('M0 -23.4 H16 M0 -18.8 H11', '#C9BCE0', 2.2); },
    shop: function () { return r(-24, -4, 48, 25, 2, '#FFF4E2', M) + p('M-27 -18 H27 L24 -4 H-24 Z', '#FA9E88', M) + p('M-14 -18 L-12.6 -4 M0 -18 V-4 M14 -18 L12.6 -4', 'none', 'stroke="#fff" stroke-width="5"') + p('M-27 -18 H27 L24 -4 H-24 Z', 'none', M) + r(-18, 6, 13, 15, 1, '#9CC4F4', M) + at(10, 10, .5, c(0, 0, 13, '#FFC93F', M)); },
    look: function () { return c(-5, -5, 16, '#E8F4FF', M) + ln('M7 7 L21 21', K, 8) + ln('M7 7 L21 21', '#FFC94F', 4) + c(-9, -6, 4.4, '#EF6A6A', M) + c(1, -2, 4.4, '#FFD25E', M) + ln('M-16 -11 q3 -5 8 -5', '#fff', 2.6); },
    leaves: function () { return [[-15, 12, -26, '#8CC892'], [2, 16, 4, '#F2B53A'], [18, 13, 32, '#F28F6A']].map(function (q) { return '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ') scale(1.45)">' + p('M0 0 C-8 -6 -7 -17 0 -24 C7 -17 8 -6 0 0 Z', q[3], M) + ln('M0 5 V-18 M0 -6 L-4 -10 M0 -6 L4 -10', K, 1.3) + '</g>'; }).join(''); },
    flower: function () { return ln('M0 24 V-2', '#5E9F70', 4) + p('M0 17 C-13 14 -15 6 -14 3 C-6 4 0 9 0 17 Z', '#8CC892', M) + many(6, function (i) { return '<g transform="translate(0 -9) rotate(' + i * 60 + ')">' + p('M0 0 L-6 -8 L0 -16 L6 -8 Z', i % 2 ? '#FA9E88' : '#FFC8B8', M) + '</g>'; }) + c(0, -9, 4.6, '#FFD25E', M); },
    plant: function () { return A.leafy(6, 16, .92, '#F2A184') + p('M-29 -20 C-36 -10 -35 -4 -29 -4 C-23 -4 -22 -10 -29 -20 Z M-20 -4 C-25 4 -24 8 -20 8 C-16 8 -15 4 -20 -4 Z', '#7CC0F0', M); },
    color: function () { return p('M0 -22 C-18 -22 -28 -9 -26 3 C-24 16 -8 14 -9 19 C-9 24 2 23 8 21 C24 17 28 4 25 -6 C22 -17 12 -22 0 -22 Z', '#F3D9B4', M) + [[-14, -7, '#EF6A6A'], [-3, -14, '#FFD25E'], [10, -11, '#8CC892'], [16, 0, '#9CC4F4'], [9, 11, '#CDB9F2']].map(function (q) { return c(q[0], q[1], 4.6, q[2], M); }).join(''); },
    pattern: function () { return [-21, -7, 7, 21].map(function (x, i) { return i % 2 ? c(x, 2, 6.4, '#9CC4F4', M) : r(x - 6, -14, 12, 32, 5, '#FFD25E', M); }).join(''); },
    love: function () { return pair('#9CC4F4', '#FA9E88') + at(0, -26, .95, p(A.heart, '#FF7F92', M)); },
    teach: function () { return r(-27, -22, 38, 28, 2, '#E9B66B', M) + r(-23, -18, 30, 20, 1, '#4E9B7D', M) + ln('M-17 -8 h6 M-14 -11 v6 M-6 -11 v6 M-1 -10 h5 M-1 -6 h5', '#fff', 2) + body(17, 11, .95, '#CDB9F2') + face(17, 2, .92, '#E0A97E', '#4A3428'); },
    read: function () { return p('M0 -12 C-8 -18 -20 -18 -27 -14 V14 C-20 10 -8 10 0 16 C8 10 20 10 27 14 V-14 C20 -18 8 -18 0 -12 Z', '#fff', M) + ln('M0 -12 V16', K, 2) + ln('M-21 -7 H-7 M-21 -1 H-7 M-21 5 H-10', '#C9BCE0', 2.4) + c(14, -3, 6, '#FFD25E', M) + ln('M7 7 H21', '#8CC892', 3); },
    toys: function () { return at(-13, 2, .9, c(-9, -13, 5.4, '#CE9563', M) + c(9, -13, 5.4, '#CE9563', M) + c(0, -5, 12, '#CE9563', M) + e(0, 14, 11, 9, '#CE9563', M) + e(0, -1, 5, 3.8, '#F9E2C4', '') + c(-4, -7, 1.6, K, '') + c(4, -7, 1.6, K, '') + c(0, -2, 1.5, K, '')) + at(15, 2, .84, e(-5, -21, 3.6, 10, '#F6EFEA', M) + e(5, -21, 3.6, 10, '#F6EFEA', M) + c(0, -5, 12, '#F6EFEA', M) + e(0, 14, 11, 9, '#F6EFEA', M) + c(-4, -6, 1.6, K, '') + c(4, -6, 1.6, K, '') + c(0, -2, 1.5, '#E98DA0', '')); },
    count: function () { return p('M-28 20 V8 H-14 V-3 H0 V-14 H14 V-25 H28 V20 Z', '#F6D27C', M) + ln('M-14 8 V20 M0 -3 V20 M14 -14 V20', '#D9A94A', 1.8) + ln('M-21 13 v3 M-8 5 h4 M6 -6 h4', '#fff', 2.4); },
    letters: function () { return [[-19, '#FFD25E', 'M-5 7 L0 -7 L5 7 M-3 2.4 H3'], [0, '#9CC4F4', 'M-4 -7 V7 H1 C7 7 7 0 1 0 H-4 M-4 -7 H0 C6 -7 6 0 0 0'], [19, '#FA9E88', 'M5 -4.6 C2 -9 -6 -7 -6 0 C-6 7 2 9 5 4.6']].map(function (q, i) { return '<g transform="translate(' + q[0] + ' ' + (i % 2 ? -4 : 4) + ') rotate(' + (i - 1) * 7 + ')">' + r(-9.6, -12, 19.2, 24, 3, q[1], M) + p(q[2], 'none', 'stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"') + '</g>'; }).join(''); },
    heart: function () { return at(0, -13, 2.1, p(A.heart, '#FF7F92', 'stroke="' + K + '" stroke-width="1.1"')) + ln('M-27 4 H-12 L-6 -7 L2 14 L8 0 L11 4 H27', '#fff', 5) + ln('M-27 4 H-12 L-6 -7 L2 14 L8 0 L11 4 H27', K, 2.4); },
    wash: function () { return p('M-14 20 V2 C-14 -4 -6 -4 -6 2 V-12 C-6 -17 1 -17 1 -12 V-14 C1 -19 8 -19 8 -14 V-8 C8 -12 15 -12 15 -7 V8 C15 16 10 20 6 22 H-8 Z', '#F6D2B8', M) + [[-22, -12, 6], [20, -20, 5], [24, 4, 6.6], [-24, 7, 4.6], [-12, -21, 4]].map(function (q) { return c(q[0], q[1], q[2], '#D9F0FC', M) + c(q[0] - 1.6, q[1] - 1.6, 1.3, '#fff', ''); }).join(''); },
    bandage: function () { return '<g transform="rotate(-32)">' + r(-26, -9, 52, 18, 9, '#F9C79E', M) + r(-9, -9, 18, 18, 1, '#FFE9D2', M) + [[-18, -3], [-18, 3], [18, -3], [18, 3]].map(function (q) { return c(q[0], q[1], 1.3, '#C98B55', ''); }).join('') + at(0, -3, .6, p(A.heart, '#FF7F92', '')) + '</g>'; },
    water: function () { return p('M-14 -22 H14 L10 21 H-10 Z', '#EAF6FD', M) + p('M-12.4 -8 C-6 -11 4 -5 12.4 -8 L10 21 H-10 Z', '#8CCBF2', M) + ln('M-8 -16 L-6 12', '#fff', 3) + ln('M4 -10 L11 -30 H17', '#FA9E88', 3.6); },
    outfit: function () { return ln('M0 -18 C-1 -28 9 -28 7 -21 M0 -18 L-19 -8 M0 -18 L19 -8', K, 2.6) + p('M-10 -14 L-26 -4 L-20 7 L-13 3 V24 H13 V3 L20 7 L26 -4 L10 -14 Q0 -4 -10 -14 Z', '#9CC4F4', M) + p('M-13 14 H13 V24 H-13 Z', '#FFD25E', M) + at(0, 1, .55, p(A.heart, '#FA9E88', M)); },
    bridge: function () { return r(-29, 0, 15, 22, 2, '#CDB9F2', M) + r(14, 0, 15, 22, 2, '#CDB9F2', M) + p('M-29 0 C-14 -7 14 -7 29 0 V-5 C14 -12 -14 -12 -29 -5 Z', '#fff', M) + [[-7, -14], [7, -14], [0, -14], [0, -19]].map(function (q) { return e(q[0], q[1], 6, 3.4, '#FFC93F', M); }).join('') + ln('M-10 16 q3 -4 6 0 t6 0 t6 0', '#9CC4F4', 2.6); },
    fort: function () { return p('M-27 21 V-4 C-20 -22 20 -22 27 -4 V21 Z', '#9CC4F4', M) + ln('M-14 -14 V-2 M0 -17 V-4 M14 -14 V-2', '#fff', 3) + p('M-9 21 V8 C-9 -1 9 -1 9 8 V21 Z', '#6F6188', M) + r(-31, 4, 17, 18, 5, '#FFD25E', M) + r(14, 4, 17, 18, 5, '#FA9E88', M) + ln('M0 -17 V-28', K, 2.4) + p('M0 -28 L12 -24 L0 -20 Z', '#8CC892', M); },
    map: function () { return p('M-28 -16 L-9 -22 L9 -16 L28 -22 V16 L9 22 L-9 16 L-28 22 Z', '#EAF6EA', M) + ln('M-9 -22 V16 M9 -16 V22', '#B9D9C2', 2) + p('M-23 11 C-14 2 -10 12 -2 4 S6 -6 13 -4', 'none', 'stroke="#FA9E88" stroke-width="2.8" stroke-dasharray="4 4" stroke-linecap="round"') + p('M18 2 C10 -7 11 -16 18 -16 C25 -16 26 -7 18 2 Z', '#EF6A6A', M) + c(18, -9.6, 2.6, '#fff', '') + r(-24, -12, 9, 8, 1, '#FFD25E', M); },
    triangle: function () { return p('M-27 20 L-9 -12 L9 20 Z', '#FFD25E', M) + p('M2 20 L15 -4 L28 20 Z', '#FA9E88', M) + p('M-2 -8 L8 -26 L18 -8 Z', '#9CC4F4', M); },
    window: function () { return r(-20, -24, 40, 40, 3, '#fff', M) + r(-15, -19, 30, 30, 1, '#CFEAF7', M) + ln('M0 -19 V11 M-15 -4 H15', '#fff', 3.4) + p('M-15 -19 H-2 C-3 -8 -9 0 -15 3 Z M15 -19 H2 C3 -8 9 0 15 3 Z', '#FA9E88', M) + r(-24, 14, 48, 7, 2, '#C98F5F', M) + [[-14, 11], [-4, 11], [6, 11], [16, 11]].map(function (q, i) { return c(q[0], q[1], 4, ['#EF6A6A', '#FFD25E', '#CDB9F2', '#EF6A6A'][i], M); }).join(''); },
    clap: function () { return [[-10, -16, '#F6D2B8'], [10, 16, '#C98B5E']].map(function (q) { return '<g transform="translate(' + q[0] + ' 3) rotate(' + q[1] + ')">' + p('M-9 18 V-2 C-9 -6 -5 -6 -5 -2 V-15 C-5 -19 0 -19 0 -15 V-17 C0 -21 5 -21 5 -17 V-13 C5 -17 10 -17 10 -13 V7 C10 14 7 18 5 20 H-7 Z', q[2], M) + '</g>'; }).join('') + ln('M0 -27 V-21 M-15 -26 L-12 -20 M15 -26 L12 -20', '#F2B53A', 3.4); },
    pots: function () { return p('M-20 -4 H20 V13 C20 21 -20 21 -20 13 Z', '#FA9E88', M) + e(0, -4, 20, 6, '#FFF4E2', M) + ln('M-20 6 H-26 M20 6 H26', K, 5) + ln('M-26 -26 L-8 -7 M26 -26 L8 -7', K, 6) + ln('M-26 -26 L-8 -7 M26 -26 L8 -7', '#F0C48E', 2.8) + c(-8, -7, 4, '#FFD25E', M) + c(8, -7, 4, '#FFD25E', M); },
    ear: function () { return p('M-12 -4 C-14 -26 16 -28 16 -6 C16 6 6 6 5 15 C4 24 -9 24 -10 14', '#F6D2B8', M) + p('M-5 -5 C-6 -16 9 -17 9 -6 C9 1 0 0 0 7', 'none', M) + ln('M-21 -14 q-6 9 0 18 M-27 -19 q-9 14 0 28', '#9CC4F4', 3.4); },
    sing: function () { return pair('#FA9E88', '#8FD0B1') + ln('M-6 -20 V-31 L6 -34 V-23', K, 2.6) + e(-9, -20, 4, 3, '#FFD25E', M) + e(3, -23, 4, 3, '#FFD25E', M) + e(25, -21, 4, 3, '#CDB9F2', M) + ln('M29 -21 V-32 l5 4', K, 2.4); },
    volcano: function () { return p('M-29 22 C-16 10 -13 -4 -9 -10 H9 C13 -4 16 10 29 22 Z', '#C08B68', M) + p('M-10 -10 C-14 -4 -13 6 -9 4 C-6 2 -5 -2 -2 2 C0 10 3 11 5 5 C6 0 9 2 11 0 C13 -4 11 -8 10 -10 Z', '#FA9E88', M) + e(0, -10, 10, 3.4, '#EF6A6A', M) + [[-8, -19, 5], [3, -17, 6], [-1, -28, 5], [11, -25, 4]].map(function (q, i) { return c(q[0], q[1], q[2], i % 2 ? '#FFD25E' : '#FA9E88', M); }).join(''); },
    float: function () { return p('M-28 -4 H28 C27 16 14 22 0 22 C-14 22 -27 16 -28 -4 Z', '#D9F0FC', M) + p('M-27 3 C-18 -1 -9 7 0 3 C9 -1 18 7 27 3 C25 16 13 21 0 21 C-13 21 -25 16 -27 3 Z', '#8CCBF2', M) + p('M-15 2 C-20 -8 -8 -12 -6 -6 C-4 -18 10 -16 8 -7 L14 -6 L8 -3 C8 4 -10 5 -15 2 Z', '#FFD25E', M) + c(4, -10, 1.4, K, '') + e(8, 15, 6, 3.4, '#A79CC4', M); },
    ice: function () { return p('M-14 -4 L0 -12 L14 -4 V12 L0 20 L-14 12 Z', '#CFEFFF', M) + p('M-14 -4 L0 4 L14 -4 M0 4 V20', 'none', M) + ln('M-9 3 v6', '#fff', 3) + e(0, 23, 22, 3, '#8CCBF2', '') + c(18, -20, 8, '#FFD25E', M) + ln('M18 -33 v2 M31 -20 h-2 M27 -29 l-2 2 M5 -20 h2 M9 -29 l2 2', '#F2B53A', 3); },
    moon: function () { return p('M8 -24 C-14 -24 -24 -8 -20 6 C-15 22 6 26 18 13 C4 14 -4 6 -4 -5 C-4 -13 0 -20 8 -24 Z', '#FFE08A', M) + at(17, -12, .8, p(A.star, '#fff', M)) + at(23, 5, .5, p(A.star, '#fff', M)) + c(-12, 4, 2.4, '#F2C55C', '') + c(-5, 14, 3, '#F2C55C', ''); },
    rocket: function () { return '<g transform="rotate(18)">' + p('M-10 8 L-19 18 V6 L-10 -4 Z M10 8 L19 18 V6 L10 -4 Z', '#FA9E88', M) + p('M-6 15 C-6 23 -2 25 0 30 C2 25 6 23 6 15 Z', '#FFD25E', M) + p('M0 -29 C11 -20 12 -4 10 15 H-10 C-12 -4 -11 -20 0 -29 Z', '#fff', M) + p('M0 -29 C5 -25 8 -20 9.4 -14 H-9.4 C-8 -20 -5 -25 0 -29 Z', '#FA9E88', M) + c(0, -3, 5.6, '#9CC4F4', M) + '</g>'; },
    stars: function () { var P = [[-24, 6], [-10, -14], [6, -6], [20, -22], [24, 8], [4, 16]]; return r(-31, -31, 62, 58, 12, '#7F8CD6', M) + ln('M' + P.map(function (q) { return q.join(' '); }).join(' L') + ' Z', '#fff', 1.8) + P.map(function (q) { return at(q[0], q[1], .56, p(A.star, '#FFE08A', M)); }).join(''); },
    basket: function () { return p('M-22 -2 H22 L16 24 H-16 Z', '#E9B66B', M) + ln('M-19 7 H19 M-17 16 H17 M-8 -2 L-6 24 M8 -2 L6 24', '#C98F4A', 2) + r(-25, -6, 50, 8, 4, '#F6CE8C', M) + p('M-26 -14 C-20 -28 -8 -30 0 -20', 'none', 'stroke="#9CC4F4" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"') + c(4, -16, 8, '#FA9E88', M) + p('M-1 -20 q5 4 10 1', 'none', 'stroke="#fff" stroke-width="2.4" stroke-linecap="round"'); },
    shadow: function () { return p('M-30 -6 L-18 -14 L-10 6 L-24 12 Z', '#7FA9F0', M) + p('M-13 -12 L28 -26 V24 L-9 7 Z', '#FFF0B0', M) + p(A.star, '#8A80AE', 'transform="translate(14 0) scale(1.1)"') + ln('M-22 12 V24 M-30 24 H-14', K, 3); },
    crown: function () { return p('M-25 17 L-28 -14 L-13 1 L0 -23 L13 1 L28 -14 L25 17 Z', '#FFD25E', M) + r(-25, 11, 50, 9, 2, '#F6B93F', M) + c(-28, -15, 3.4, '#FA9E88', M) + c(0, -24, 3.4, '#9CC4F4', M) + c(28, -15, 3.4, '#8CC892', M) + at(0, 0, .6, p(A.heart, '#EF6A6A', M)); },
    tee: function () { return p('M-10 -22 L-28 -10 L-21 3 L-14 -1 V23 H14 V-1 L21 3 L28 -10 L10 -22 Q0 -12 -10 -22 Z', '#fff', M) + ln('M-12.6 1 H12.6 M-12.6 9 H12.6 M-12.6 17 H12.6', '#FA9E88', 4); },
    show: function () { return p('M-14 24 L-7 -2 H7 L14 24 Z', '#FFF1C6', M) + p('M-29 -27 H-9 C-9 -8 -16 6 -29 10 Z M29 -27 H9 C9 -8 16 6 29 10 Z', '#FA9E88', M) + ln('M-31 -27 H31', K, 3) + at(0, -9, 1.05, p(A.star, '#FFD25E', M)); },
    fold: function () { return [['#9CC4F4', 12], ['#FFD25E', 1], ['#8CC892', -10], ['#FA9E88', -21]].map(function (q, i) { return r(-24 + i, q[1], 48 - i * 2, 11, 5, q[0], M) + ln('M' + (-16 + i) + ' ' + (q[1] + 5.5) + ' H' + (4 - i), '#fff', 2); }).join(''); },
    draw: function () { return r(-24, -25, 38, 49, 3, '#fff', M) + p('M-9 -17 H-1 L1 -5 L9 15 H-19 L-11 -5 Z', '#CDB9F2', M) + '<g transform="translate(17 4) rotate(28)">' + r(-4, -24, 8, 32, 1, '#FFD25E', M) + p('M-4 8 L0 17 L4 8 Z', '#FFE9D2', M) + r(-4, -29, 8, 6, 2, '#FA9E88', M) + '</g>'; },
    jump: function () { return body(0, 0, .95, '#8FD0B1') + ln('M-10 7 L-22 -6 M10 7 L22 -6 M-5 17 L-12 27 M5 17 L12 27', K, 6.4) + ln('M-10 7 L-22 -6 M10 7 L22 -6', '#F6D2B8', 2.6) + ln('M-5 17 L-12 27 M5 17 L12 27', '#8FB4F5', 2.6) + face(0, -10, 1, '#F6D2B8', '#B5651D') + ln('M-26 18 q-3 4 0 8 M26 18 q3 4 0 8', '#C9BCE0', 2.6); }
  };
  // [picture, words]. Safe at home, no shopping, no screens. A few ask for a grown-up.
  var MISSIONS = {
    Baker: [['snack', 'Help a grown-up make a snack. Count everything that goes in.'], ['table', 'Set the table for everyone at home. How many plates do you need?'], ['blocks', 'Build a pretend cake with blocks or cushions. How many layers can you make?'], ['talk', 'Ask someone at home: what food did you love when you were little?'], ['shop', 'Play shop! Put prices on 5 things and sell them to your family.'], ['look', 'Find 5 round things in your home.']],
    Florist: [['leaves', 'Go outside with a grown-up. Find 3 leaves that look different.'], ['flower', 'Make a paper flower for someone you love.'], ['plant', 'Give a plant some water. No plant? Draw one and give it to someone.'], ['color', 'Pick a color. Find 5 things at home with that color.'], ['pattern', 'Make a pattern with spoons and cups, or anything you like.'], ['love', 'Tell someone one thing you love about them.']],
    Teacher: [['teach', 'Teach someone at home one thing you know.'], ['read', 'Read a story out loud to someone. A toy counts too!'], ['toys', 'Play school with your toys. How many are in your class?'], ['count', 'Count all the doors in your home. Then count the chairs. Which has more?'], ['letters', 'Make the first letter of your name with things you find.'], ['talk', 'Ask someone to teach you a new word in another language.']],
    Doctor: [['heart', 'Feel your heartbeat. Jump 10 times. Feel it again. What changed?'], ['wash', 'Wash your hands with soap while you sing Happy Birthday two times.'], ['bandage', 'Be a doctor for a toy. What does it need to feel better?'], ['water', 'Drink a glass of water. Bring one to someone else too.'], ['jump', 'Do 10 jumps and 10 big stretches with someone.'], ['talk', 'Ask someone: how do you feel today? Then really listen.']]
  };
  MISSIONS['Fashion Designer'] = [['outfit', 'Make an outfit from old clothes at home. Ask a grown-up first!'], ['crown', 'Make a paper crown for someone you love.'], ['tee', 'Find 3 clothes at home with a pattern on them.'], ['show', 'Put on a fashion show for your family.'], ['fold', 'Fold 5 clothes. How neat can you make them?'], ['draw', 'Draw an outfit for your best friend. Use paper and pencils.']];
  MISSIONS.Architect = [['bridge', 'Build a bridge from paper. How many coins can it hold?'], ['fort', 'Make a cushion fort. What makes it stand up?'], ['map', 'Draw a map of your home. Where is your room?'], ['triangle', 'Find 5 triangles at home or outside.'], ['blocks', 'Stack a tower as tall as you can. What goes at the bottom?'], ['window', 'Count every window in your home. Which room has the most?']];
  MISSIONS['Engineer'] = [['map', 'Be a robot! Someone tells you: 3 steps, turn, 2 steps. Then swap.'], ['draw', 'Write the steps for brushing your teeth. Did you forget one?'], ['pattern', 'Make a clapping loop: clap, clap, stomp. Repeat it 5 times.'], ['basket', 'Throw rolled-up socks into a basket. Then step back and try again.'], ['look', 'Fix one small thing at home with a grown-up.'], ['jump', 'Teach your robot dance to someone in your family.']];
  MISSIONS.Musician = [['clap', 'Clap a beat. Can someone copy you?'], ['pots', 'Make a drum from a box or a pot. Play your song!'], ['ear', 'Close your eyes for one minute. How many sounds can you hear?'], ['sing', 'Sing a song with someone you love.'], ['water', 'Put water in 3 glasses. Tap them gently. Which one is highest?'], ['talk', 'Ask a grown-up: what song did you love when you were little?']];
  MISSIONS.Scientist = [['volcano', 'Make a volcano with vinegar and baking soda. Do it with a grown-up!'], ['float', 'Fill a bowl with water. Guess first: which things float?'], ['ice', 'Put one ice cube in the sun and one in the shade. Which melts first?'], ['shadow', 'Make a shadow with a lamp and your hand. How does it get bigger?'], ['look', 'Find 3 tiny things outside. What do you notice?'], ['leaves', 'Drop a leaf and a spoon. Which one lands first? Why?']];
  MISSIONS.Astronaut = [['moon', 'Look at the moon tonight. Draw the shape you see.'], ['rocket', 'Build a rocket from boxes and cushions. Count down from 10!'], ['jump', 'Do 10 star jumps. Astronauts exercise every day!'], ['snack', 'Pack 5 things you would take to space. Why those?'], ['stars', 'Find a star shape in the sky, or make one with buttons.'], ['talk', 'Ask someone: would you go to the moon? Why?']];
  function key(job) { return (JOB.world ? JOB.world.prefix + 'mission-' : 'kidventure-mission-') + job; }
  function load(job) { try { var o = JSON.parse(localStorage.getItem(key(job))); if (o && o.until > Date.now() + CLOSED) { o.until = Date.now() + CLOSED; localStorage.setItem(key(job), JSON.stringify(o)); } return o && MISSIONS[job][o.i] ? o : null; } catch (err) { return null; } }
  function store(job, o) { try { if (o) localStorage.setItem(key(job), JSON.stringify(o)); else localStorage.removeItem(key(job)); } catch (err) {} if (JOB.world) JOB.world.changed(); }

  // the day is over: the 12 hours start now, even if the page is closed or opened again
  function close(job, day) { var m = load(job); if (!m) { m = { i: (day - 1) % MISSIONS[job].length, until: Date.now() + CLOSED }; store(job, m); } return m; }
  function left(ms) { var t = Math.max(0, Math.ceil(ms / 1000)), two = function (n) { return (n < 10 ? '0' : '') + n; }; return two(Math.floor(t / 3600)) + ':' + two(Math.floor(t / 60) % 60) + ':' + two(t % 60); }
  var clock = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fff" stroke="' + K + '" stroke-width="2.4"/><path d="M12 6.4 V12 L15.6 14.4" fill="none" stroke="' + K + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // shows the closed sign and one idea to try in real life inside "over". "day" is the day that opens next.
  // No coins for the idea: the app cannot know if it was done. The answer comes when the next day opens.
  function mission(over, job, place, day) {
    if (JOB.world) { JOB.world.sleep(job); return new Promise(function () {}); } // in Kidventure World, Hoot goes to bed
    var list = MISSIONS[job], m = close(job, day - 1); over.hidden = false;
    return new Promise(function (ok) {
      function hoot(w) { return '<svg viewBox="18 -18 124 170" width="' + w + '" aria-hidden="true">' + ART.hoot(job) + '</svg>'; }
      function draw() {
        var q = list[m.i], open = Date.now() >= m.until;
        over.innerHTML = '<div class="jk-card" role="dialog" aria-label="' + place + '"><h3>' + (open ? place + ' is open again!' : place + ' is closed for a little while') + '</h3>' +
          (open ? '<div class="jk-hoot is-big">' + hoot(130) + '</div><button type="button" class="jk-go" data-next>Open day ' + day + '</button>' :
          '<div class="jk-paper"><svg viewBox="-36 -36 72 68" width="118" aria-hidden="true">' + ART_FOR[q[0]]() + '</svg><p>' + q[1] + '</p></div><div class="jk-hoot">' + hoot(84) + '<p class="jk-words">You learned it here. Now try it in real life!</p></div><button type="button" class="jk-other" data-other>Another idea</button>' +
          '<p class="jk-clock">' + clock + 'Opens again in <b></b></p>' + (JOB.preview ? '<button type="button" class="jk-skip" data-skip>Preview only: skip the wait</button>' : '')) + '</div>';
        tick();
      }
      function tick() { var b = over.querySelector('.jk-clock b'); if (!b) return; if (Date.now() >= m.until) { tone(SOUND.day); draw(); return; } b.textContent = left(m.until - Date.now()); }
      var timer = setInterval(tick, 1000);
      over.onclick = function (ev) {
        var b = ev.target.closest('button'); if (!b) return;
        if ('other' in b.dataset) { m.i = (m.i + 1) % list.length; tone(SOUND.pop); }
        else if ('skip' in b.dataset) m.until = 0;
        else if ('next' in b.dataset) { clearInterval(timer); store(job, null); over.onclick = null; over.hidden = true; over.innerHTML = ''; ok(); return; }
        store(job, m); draw();
      };
      draw();
    });
  }
  // one purse for every job and the town (world.js). Without the world, a job keeps its own coins
  function saveName(job, alone) { return JOB.world ? JOB.world.prefix + job.toLowerCase().replace(' ', '-') : alone; }
  function purse(s) { if (JOB.world) s.coins = JOB.world.coins(); }
  function keep(s) { if (JOB.world) JOB.world.keep(s.coins); }

  // ----- the page the classroom and the clinic share: top bar, picture, hint, work place, and the end of the day -----
  // o: { job, place, save, scene, front, last (icon of the 5th visitor), news(day) }
  function run(box, o) {
    var SAVE = saveName(o.job, o.save);
    var PER_DAY = o.count || 5, s = { coins: 0, day: 1, done: [], today: 0, cast: [], ask: [], seen: [] };
    try { var old = JSON.parse(localStorage.getItem(SAVE)); if (old && old.day > 0 && old.coins >= 0 && Array.isArray(old.done)) Object.keys(s).forEach(function (k) { if (old[k] !== undefined) s[k] = old[k]; }); } catch (err) {}
    purse(s);
    box.className = 'jg jg-' + o.job.toLowerCase();
    box.innerHTML = '<div class="jg-top"><b class="jg-day"></b><span class="jg-dots"></span><span class="jg-purse" aria-live="polite"></span></div><div class="jg-scene"><svg class="jg-view" role="img" aria-label="' + o.place + '">' + '<defs><clipPath id="liftBody"><path d="M 47 78 C 43 114, 56 138, 80 138 C 104 138, 117 114, 113 78 Z"/></clipPath></defs>' + o.scene + '</svg><div class="jg-say" hidden><p aria-live="polite"></p></div><div class="jg-pay" aria-hidden="true"></div></div><p class="jg-tip" aria-live="polite"></p><div class="jg-work"></div><div class="jg-over" hidden></div>';
    var q = function (x) { return box.querySelector(x); }, over = q('.jg-over'), phone = matchMedia('(max-width: 620px)');
    box.addEventListener('pointerdown', wake);
    var kit = { s: s, q: q, work: q('.jg-work'), PER_DAY: PER_DAY, ready: false,
      save: function () { keep(s); try { localStorage.setItem(SAVE, JSON.stringify(s)); } catch (err) {} },
      wait: function (ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); },
      hint: function (t) { q('.jg-tip').textContent = t; },
      say: function (t) { var b = q('.jg-say'); b.hidden = !t; if (t) b.querySelector('p').textContent = t; b.classList.remove('is-new'); void b.offsetWidth; b.classList.add('is-new'); },
      top: function () { q('.jg-day').textContent = 'Day ' + s.day; q('.jg-purse').innerHTML = coin(24) + '<b>' + s.coins + '</b>'; var n = s.done.length; q('.jg-dots').innerHTML = Array.from({ length: PER_DAY }, function (x, i) { return '<i class="' + (i < n ? 'is-done' : i === n ? 'is-now' : '') + '">' + (i === PER_DAY - 1 ? '<svg viewBox="-13 -8 26 26" width="22" height="22" aria-hidden="true"><path d="' + ART.heart + '" fill="' + (n > i ? '#8FD0B1' : '#FA9E88') + '" stroke="' + K + '" stroke-width="2.4" stroke-linejoin="round"/></svg>' : '') + '</i>'; }).join(''); },
      // coins grow a little every day. One more for getting it right the first time
      fee: function (clean) { return 3 + Math.min(9, Math.round((s.day - 1) * 1.3)) + (clean ? 1 : 0); },
      pay: function (who, n) { s.coins += n; s.today += n; s.done.push(who); kit.save(); kit.top(); tone(SOUND.coins); var p = q('.jg-pay'); p.innerHTML = coin(30) + '<b>+' + n + '</b>'; p.classList.remove('is-up'); void p.offsetWidth; p.classList.add('is-up'); },
      endDay: function () {
        var was = s.day, made = s.today, news = o.news(was + 1); s.day++; s.done = []; s.today = 0; s.cast = []; s.ask = []; kit.save(); close(o.job, was); kit.ready = false; tone(SOUND.day); over.hidden = false;
        over.innerHTML = '<div class="jk-card jg-end" role="dialog" aria-label="Day ' + was + ' is done"><h3>Day ' + was + ' is done!</h3><p class="jk-bonus">You made ' + coin(28) + '<b>' + made + '</b></p>' + (news ? '<div class="jg-new"><svg viewBox="-32 -32 64 64" width="74" aria-hidden="true">' + news[0] + '</svg><span>Next time:<b>' + news[1] + '</b></span></div>' : '') + '<div><button type="button" class="jk-go" data-open>Close ' + o.place.toLowerCase() + '</button></div></div>';
        over.querySelector('[data-open]').focus({ preventScroll: true }); over.onclick = function (ev) { if (ev.target.closest('[data-open]')) kit.closed(); };
      },
      closed: async function () { kit.ready = false; await mission(over, o.job, o.place, s.day); kit.begin(); },
      start: function (begin) { kit.begin = begin; kit.top(); if (load(o.job)) kit.closed(); else if (s.done.length >= PER_DAY) kit.endDay(); else begin(); }
    };
    function fit() {
      var small = phone.matches, z = small ? o.phone : o.wide; q('.jg-view').setAttribute('viewBox', z.join(' '));
      function spot(el, x, y, w) { el.style.left = (x - z[0]) / z[2] * 100 + '%'; el.style.top = (y - z[1]) / z[3] * 100 + '%'; if (w) el.style.width = w / z[2] * 100 + '%'; }
      if (o.say) spot(q('.jg-say'), small ? z[0] + 12 : o.say[0], small ? z[1] + 28 : o.say[1], small ? z[2] - 24 : o.say[2]); spot(q('.jg-pay'), o.pay[0], o.pay[1]);
    }
    phone.addEventListener('change', fit); fit(); return kit;
  }
  return { saveName: saveName, purse: purse, keep: keep, load: load, store: store, left: left, clock: clock, any: any, shuffle: shuffle, coin: coin, wake: wake, tone: tone, loud: loud, SOUND: SOUND, run: run, close: close, mission: mission, waiting: function (job) { return !!load(job); }, MISSIONS: MISSIONS, ART_FOR: ART_FOR };
})();

// ----- the puzzle table that the bakery and the flower shop share: a picture on the left, what you can tap on the right -----
JOB.puzzle = (function () {
  var A = ART, K = A.K, M = 'stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', S = M.replace('"2"', '"2.8"');
  function text(x, y, size, t, side) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (side || 'middle') + '" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + size + '" fill="' + K + '">' + t + '</text>'; }
  return {
    M: M, S: S, text: text,
    field: function (art, label) { return '<svg class="ip-f" viewBox="0 0 440 224" role="group" aria-label="' + label + '"><clipPath id="ipc">' + A.r(2, 2, 436, 220, 16, '#000', '') + '</clipPath><g clip-path="url(#ipc)">' + art + '</g>' + A.r(2, 2, 436, 220, 16, 'none', S) + '</svg>'; },
    wall: function (a, b, y) { return A.r(0, 0, 440, 224, 0, a, '') + A.many(8, function (i) { return A.many(3, function (j) { return A.c(30 + i * 56 + (j % 2) * 28, 24 + j * 42, 2.6, 'rgba(255,255,255,.75)', ''); }); }) + A.r(0, y || 158, 440, 90, 0, b, '') + A.ln('M0 ' + (y || 158) + ' H440', K, 2.6); },
    tap: function (attr, name, art) { return '<g role="button" tabindex="0" ' + attr + ' aria-label="' + name + '">' + art + '</g>'; },
    tile: function (attr, art, name, on) { return '<button type="button" class="ip-t' + (on ? ' is-on' : '') + '" ' + attr + ' aria-pressed="' + !!on + '">' + art + '<b>' + name + '</b></button>'; },
    svg: function (art, w, view) { return '<svg viewBox="' + (view || '-22 -22 44 44') + '" width="' + w + '" aria-hidden="true">' + art + '</svg>'; },
    wishes: function (list) { return '<ul class="ip-w">' + list.map(function (x) { return '<li class="' + (x[1] || '') + '"><i></i>' + x[0] + '</li>'; }).join('') + '</ul>'; },
    go: function (t, off) { return '<button type="button" class="ip-go" data-go' + (off ? ' disabled' : '') + '>' + t + '</button>'; },
    // starts a game in the panel. o: { hint, save, tone, SOUND, win(thanks, clean) }
    start: function (panel, play, q, o) {
      var clean = true, busy = false, live = true, keep = null;
      var api = { hint: o.hint, tone: o.tone, SOUND: o.SOUND, save: o.save,
        draw: function (field, side) { var f = document.activeElement && panel.contains(document.activeElement) && document.activeElement.getAttribute('data-id'); panel.innerHTML = field + '<div>' + side + '</div>'; if (f) { keep = panel.querySelector('[data-id="' + f + '"]'); if (keep && !keep.disabled) keep.focus({ preventScroll: true }); } o.save(); },
        oops: function (t) { clean = false; o.tone(o.SOUND.oops); o.hint(t); },
        wait: function (ms) { busy = true; return new Promise(function (ok) { setTimeout(function () { busy = false; ok(live && panel.isConnected); }, ms); }); },
        win: function (t) { busy = true; live = false; o.win(t, clean); } };
      function go(ev) { var b = ev.target.closest('button,[role=button]'); if (!b || !panel.contains(b) || b.disabled || busy) return; ev.preventDefault(); play.tap(q, api, b.dataset); }
      panel.onclick = go; panel.onkeydown = function (ev) { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.closest('[role=button]')) go(ev); };
      panel.hidden = false; play.draw(q, api);
    },
    // what a puzzle pays: a little more every day, and 1 more without mistakes
    pay: function (day, clean) { return 3 + Math.min(9, Math.round((day - 1) * 1.3)) + (clean ? 1 : 0); }
  };
})();
