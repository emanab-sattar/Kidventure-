// =====================================================================
// Kidventure Career Quest — Icons, Story Scenes & Interactive Stages
// Combined cleanly from original Career Quest modules in exact load order.
// =====================================================================

// ---------------------------------------------------------------------
// PART 1: Small Icons
// ---------------------------------------------------------------------
// Kidventure Career Quest — Phase 6 Illustrated Decision & Prop Icons
// Flat pastel SVG mini-illustrations (viewBox="0 0 64 64") with rounded shapes
// and Kidventure dark purple (#514168) outlines. Zero external image APIs.
(function (global) {
  var O = '#514168';

  var ICONS = {
    mat:
      '<ellipse cx="32" cy="40" rx="24" ry="12" fill="#F9C5D5" stroke="' + O + '" stroke-width="2.6"/>' +
      '<ellipse cx="32" cy="39" rx="18" ry="8" fill="#FFE6EE" stroke="' + O + '" stroke-width="1.6"/>' +
      '<path d="M18 39 Q25 35 32 39 T46 39" fill="none" stroke="' + O + '" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M22 24 C22 18 28 18 32 23 C36 18 42 18 42 24 C42 30 32 35 32 35 C32 35 22 30 22 24 Z" fill="#FFB3C6" stroke="' + O + '" stroke-width="2"/>',

    treat:
      '<path d="M14 38 L50 38 L46 52 Q32 56 18 52 Z" fill="#A8E6CF" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<ellipse cx="32" cy="38" rx="18" ry="6" fill="#DDF8EB" stroke="' + O + '" stroke-width="2.2"/>' +
      '<path d="M22 27 C19 25 19 20 23 20 C25 20 26 22 27 23 L37 23 C38 22 39 20 41 20 C45 20 45 25 42 27 C45 29 45 34 41 34 C39 34 38 32 37 31 L27 31 C26 32 25 34 23 34 C19 34 19 29 22 27 Z" fill="#FFE29E" stroke="' + O + '" stroke-width="2.2" stroke-linejoin="round"/>',

    scope:
      '<path d="M18 14 C18 32 26 36 32 36 C38 36 46 32 46 14" fill="none" stroke="' + O + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<circle cx="18" cy="14" r="4" fill="#9BD8F4" stroke="' + O + '" stroke-width="2.2"/>' +
      '<circle cx="46" cy="14" r="4" fill="#9BD8F4" stroke="' + O + '" stroke-width="2.2"/>' +
      '<path d="M32 36 L32 46 C32 52 46 52 46 44" fill="none" stroke="' + O + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<circle cx="46" cy="40" r="8" fill="#FFE799" stroke="' + O + '" stroke-width="2.4"/>' +
      '<circle cx="46" cy="40" r="3.5" fill="#FFFFFF" stroke="' + O + '" stroke-width="1.5"/>',

    pat:
      '<path d="M19 38 C16 33 17 26 21 26 C24 26 25 30 25 30 L25 18 C25 15 30 15 30 18 L30 26 C30 13 35 13 35 17 L35 26 C35 15 40 15 40 19 L40 28 C40 22 45 22 45 27 L45 38 C45 48 39 53 31 53 C24 53 20 46 19 38 Z" fill="#F6C8A4" stroke="' + O + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M10 18 L16 20 M52 16 L47 20 M12 10 L17 14" stroke="#E07A5F" stroke-width="2.4" stroke-linecap="round"/>',

    rush:
      '<circle cx="34" cy="34" r="19" fill="#FFD3C4" stroke="' + O + '" stroke-width="2.6"/>' +
      '<circle cx="34" cy="34" r="14" fill="#FFF9F4" stroke="' + O + '" stroke-width="1.6"/>' +
      '<line x1="34" y1="34" x2="34" y2="23" stroke="' + O + '" stroke-width="2.8" stroke-linecap="round"/>' +
      '<line x1="34" y1="34" x2="43" y2="38" stroke="#D9534F" stroke-width="2.8" stroke-linecap="round"/>' +
      '<line x1="8" y1="24" x2="17" y2="24" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<line x1="6" y1="34" x2="14" y2="34" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<line x1="9" y1="44" x2="18" y2="44" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>',

    listen:
      '<path d="M22 14 H44 A6 6 0 0 1 50 20 V34 A6 6 0 0 1 44 40 H28 L18 48 V40 A6 6 0 0 1 16 34 V20 A6 6 0 0 1 22 14 Z" fill="#C9E9FA" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M26 27 C26 23 30 23 32 26 C34 23 38 23 38 27 C38 31 32 35 32 35 C32 35 26 31 26 27 Z" fill="#F7A8B8" stroke="' + O + '" stroke-width="1.8"/>',

    blanket:
      '<rect x="12" y="20" width="40" height="28" rx="9" fill="#D4C2F0" stroke="' + O + '" stroke-width="2.6"/>' +
      '<path d="M12 31 H52" stroke="#FFFFFF" stroke-width="4"/>' +
      '<path d="M12 31 H52" stroke="' + O + '" stroke-width="1.6"/>' +
      '<circle cx="24" cy="40" r="3" fill="#FFE799"/><circle cx="38" cy="40" r="3" fill="#FFE799"/>',

    chart:
      '<rect x="16" y="13" width="32" height="40" rx="6" fill="#FFFFFF" stroke="' + O + '" stroke-width="2.6"/>' +
      '<rect x="24" y="8" width="16" height="9" rx="4" fill="#FFE799" stroke="' + O + '" stroke-width="2.2"/>' +
      '<path d="M23 28 L27 32 L34 24" fill="none" stroke="#22A06B" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="37" y1="28" x2="43" y2="28" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<line x1="23" y1="39" x2="42" y2="39" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<line x1="23" y1="45" x2="36" y2="45" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>',

    book:
      '<path d="M10 18 Q21 13 32 20 Q43 13 54 18 V48 Q43 43 32 50 Q21 43 10 48 Z" fill="#FFF3C4" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<line x1="32" y1="20" x2="32" y2="50" stroke="' + O + '" stroke-width="2.2"/>' +
      '<line x1="16" y1="27" x2="27" y2="29" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/>' +
      '<line x1="37" y1="29" x2="48" y2="27" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/>',

    cards:
      '<rect x="10" y="18" width="24" height="30" rx="6" fill="#C9E9FA" stroke="' + O + '" stroke-width="2.4" transform="rotate(-8 22 33)"/>' +
      '<rect x="26" y="16" width="26" height="32" rx="6" fill="#FFE799" stroke="' + O + '" stroke-width="2.4" transform="rotate(6 39 32)"/>' +
      '<circle cx="39" cy="28" r="5" fill="#F9A8D4" stroke="' + O + '" stroke-width="1.8"/>' +
      '<path d="M32 39 L46 39" stroke="' + O + '" stroke-width="2" stroke-linecap="round"/>',

    bridge:
      '<path d="M8 42 H56" stroke="' + O + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<rect x="8" y="34" width="48" height="8" rx="3" fill="#EBD0B3" stroke="' + O + '" stroke-width="2.2"/>' +
      '<polygon points="14,42 26,42 20,52" fill="#FFE799" stroke="' + O + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="26,42 38,42 32,26" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="38,42 50,42 44,52" fill="#FFE799" stroke="' + O + '" stroke-width="2.2" stroke-linejoin="round"/>',

    ramp:
      '<polygon points="10,48 54,48 54,28" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<line x1="10" y1="43" x2="50" y2="23" stroke="#FFE799" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="28" cy="30" r="6" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.2"/>',

    wrench:
      '<path d="M18 48 L36 30 C35 23 39 15 47 14 L43 22 L47 26 L54 22 C54 30 47 35 41 34 L23 52 C19 56 14 51 18 48 Z" fill="#C9E9FA" stroke="' + O + '" stroke-width="2.4" stroke-linejoin="round"/>',

    strap:
      '<rect x="14" y="20" width="36" height="28" rx="8" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.6"/>' +
      '<rect x="12" y="29" width="40" height="10" rx="4" fill="#FFE799" stroke="' + O + '" stroke-width="2.2"/>' +
      '<rect x="26" y="27" width="12" height="14" rx="3" fill="#F9BC92" stroke="' + O + '" stroke-width="2"/>',

    rocket:
      '<path d="M32 10 C42 18 44 30 42 44 L22 44 C20 30 22 18 32 10 Z" fill="#FFFFFF" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<circle cx="32" cy="28" r="6" fill="#83B7DA" stroke="' + O + '" stroke-width="2.2"/>' +
      '<path d="M22 36 L14 46 L22 44 Z M42 36 L50 46 L42 44 Z" fill="#F9A8D4" stroke="' + O + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M27 46 L32 56 L37 46 Z" fill="#FFE799" stroke="' + O + '" stroke-width="2" stroke-linejoin="round"/>',

    bowl:
      '<path d="M12 30 H52 L48 48 Q32 54 16 48 Z" fill="#F9BC92" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<ellipse cx="32" cy="30" rx="20" ry="6" fill="#FFF3C4" stroke="' + O + '" stroke-width="2.2"/>' +
      '<line x1="40" y1="28" x2="50" y2="14" stroke="' + O + '" stroke-width="3" stroke-linecap="round"/>',

    label:
      '<path d="M14 26 L28 14 L50 14 L50 42 L28 42 L14 30 Z" fill="#C8E3A3" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<circle cx="24" cy="28" r="4" fill="#FFFFFF" stroke="' + O + '" stroke-width="2"/>' +
      '<path d="M31 28 L35 32 L44 22" fill="none" stroke="' + O + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',

    cone:
      '<rect x="14" y="46" width="36" height="8" rx="4" fill="#F9A07A" stroke="' + O + '" stroke-width="2.4"/>' +
      '<polygon points="20,46 44,46 36,14 28,14" fill="#FFAD87" stroke="' + O + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M25 32 H39 M27 23 H37" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>',

    helmet:
      '<path d="M14 38 A18 18 0 0 1 50 38 Z" fill="#FFE799" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<rect x="10" y="38" width="44" height="7" rx="3.5" fill="#F7C97E" stroke="' + O + '" stroke-width="2.4"/>' +
      '<rect x="29" y="18" width="6" height="16" rx="3" fill="#FFF7D6" stroke="' + O + '" stroke-width="1.6"/>',

    sprout:
      '<path d="M20 40 H44 L41 52 H23 Z" fill="#F4A98B" stroke="' + O + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<line x1="32" y1="40" x2="32" y2="24" stroke="#2D8A5A" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M32 30 C21 29 17 20 21 16 C27 16 32 22 32 30 Z" fill="#8ED3A6" stroke="' + O + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M32 26 C43 25 47 16 43 12 C37 12 32 18 32 26 Z" fill="#B6E3C6" stroke="' + O + '" stroke-width="2.2" stroke-linejoin="round"/>',

    water:
      '<path d="M32 12 C32 12 16 30 16 40 A16 16 0 0 0 48 40 C48 30 32 12 32 12 Z" fill="#9FD8F6" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M25 40 A7 7 0 0 0 32 47" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>',

    magnifier:
      '<circle cx="28" cy="27" r="14" fill="#DDF4FF" stroke="' + O + '" stroke-width="2.8"/>' +
      '<path d="M21 22 A9 9 0 0 1 28 17" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>' +
      '<line x1="38" y1="38" x2="51" y2="51" stroke="' + O + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<line x1="38" y1="38" x2="51" y2="51" stroke="#F9BC92" stroke-width="2.5" stroke-linecap="round"/>',

    palette:
      '<path d="M32 12 C18 12 10 22 10 34 C10 46 20 52 30 52 C36 52 36 45 40 43 C46 40 54 38 54 29 C54 19 44 12 32 12 Z" fill="#FFF3D6" stroke="' + O + '" stroke-width="2.6"/>' +
      '<circle cx="23" cy="27" r="4" fill="#F9A8D4" stroke="' + O + '" stroke-width="1.6"/>' +
      '<circle cx="34" cy="22" r="4" fill="#9FD8F6" stroke="' + O + '" stroke-width="1.6"/>' +
      '<circle cx="44" cy="28" r="4" fill="#A4E0CA" stroke="' + O + '" stroke-width="1.6"/>' +
      '<circle cx="24" cy="39" r="4" fill="#FFE799" stroke="' + O + '" stroke-width="1.6"/>',

    shield:
      '<path d="M32 10 L50 17 V32 C50 43 41 51 32 55 C23 51 14 43 14 32 V17 Z" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M24 33 L30 39 L41 26" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',

    robot:
      '<line x1="32" y1="12" x2="32" y2="20" stroke="' + O + '" stroke-width="2.6"/>' +
      '<circle cx="32" cy="11" r="4" fill="#FFE799" stroke="' + O + '" stroke-width="2"/>' +
      '<rect x="14" y="20" width="36" height="28" rx="10" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.6"/>' +
      '<circle cx="25" cy="32" r="4" fill="#FFFFFF" stroke="' + O + '" stroke-width="1.8"/>' +
      '<circle cx="39" cy="32" r="4" fill="#FFFFFF" stroke="' + O + '" stroke-width="1.8"/>' +
      '<path d="M26 41 Q32 45 38 41" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>',

    solar:
      '<circle cx="48" cy="16" r="7" fill="#FFE799" stroke="' + O + '" stroke-width="2"/>' +
      '<polygon points="12,42 46,42 52,26 18,26" fill="#83B7DA" stroke="' + O + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<line x1="29" y1="26" x2="29" y2="42" stroke="#FFFFFF" stroke-width="1.8"/>' +
      '<line x1="15" y1="34" x2="49" y2="34" stroke="#FFFFFF" stroke-width="1.8"/>' +
      '<rect x="27" y="42" width="6" height="10" fill="#EBD0B3" stroke="' + O + '" stroke-width="2"/>',

    pause:
      '<circle cx="32" cy="32" r="20" fill="#E3F2FA" stroke="' + O + '" stroke-width="2.6"/>' +
      '<rect x="23" y="21" width="6" height="22" rx="3" fill="#514168"/>' +
      '<rect x="35" y="21" width="6" height="22" rx="3" fill="#514168"/>',

    team:
      '<circle cx="22" cy="26" r="8" fill="#F9C5D5" stroke="' + O + '" stroke-width="2.3"/>' +
      '<circle cx="42" cy="26" r="8" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.3"/>' +
      '<path d="M10 50 C10 40 34 40 34 50 Z" fill="#F9C5D5" stroke="' + O + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M30 50 C30 40 54 40 54 50 Z" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.3" stroke-linejoin="round"/>',

    star:
      '<path d="M32 10 L38.5 23.5 L53.5 25.5 L42.5 36 L45.2 51 L32 43.8 L18.8 51 L21.5 36 L10.5 25.5 L25.5 23.5 Z" fill="#FFE799" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>',

    bulb:
      '<path d="M32 11 C21 11 15 19 15 28 C15 35 20 39 23 43 V47 H41 V43 C44 39 49 35 49 28 C49 19 43 11 32 11 Z" fill="#FFE799" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<rect x="25" y="47" width="14" height="7" rx="3" fill="#C9E9FA" stroke="' + O + '" stroke-width="2.2"/>'
  };

  function pickIconKey(text, fallback) {
    var s = String(text || '').toLowerCase();
    if (/blanket|cozy|warm towel/.test(s)) return 'blanket';
    if (/mat|rug|cushion|pillow|soft spot|pad/.test(s)) return 'mat';
    if (/treat|snack|bone|cookie|sniff|reward/.test(s)) return 'treat';
    if (/steth|scope|heartbeat|listen to heart/.test(s)) return 'scope';
    if (/pat |pet fast|touch right away|poke|grab/.test(s)) return 'pat';
    if (/rush|skip|hurry|fast|quickly|ignore|without check|all at once|change both|guess/.test(s)) return 'rush';
    if (/whisper|listen|ask |comfort|voice|calm|gentle|talk|smile|greet|hug/.test(s)) return 'listen';
    if (/card|picture|visual|sticker|sign/.test(s)) return 'cards';
    if (/book|read|story|library|note|journal/.test(s)) return 'book';
    if (/chart|check|list|log|record|stamp|fact|manifest|report|audit/.test(s)) return 'chart';
    if (/bridge|truss|brace|arch|beam|support|fold|strong|structure/.test(s)) return 'bridge';
    if (/ramp|wheelchair|stroller|slope|path|tile|access/.test(s)) return 'ramp';
    if (/wrench|fix|repair|tighten|bolt|gear|plug|reseat|connector/.test(s)) return 'wrench';
    if (/strap|velcro|buckle|tie|anchor|secure|pack/.test(s)) return 'strap';
    if (/rocket|space|orbit|dome|station|crew|planet/.test(s)) return 'rocket';
    if (/bowl|cook|mix|bake|kitchen|whisk|dish|lunch|meal|soup|dough|cake/.test(s)) return 'bowl';
    if (/label|tag|allerg|nut-free|color-code|sort/.test(s)) return 'label';
    if (/cone|crosswalk|curb|line|wait behind|traffic|walk/.test(s)) return 'cone';
    if (/helmet|buckle|chin|gear|mirror|vest/.test(s)) return 'helmet';
    if (/plant|seed|sprout|garden|leaf|soil|tree|eco/.test(s)) return 'sprout';
    if (/water|rain|drain|swale|drop|pour|rinse|splash/.test(s)) return 'water';
    if (/inspect|look|peek|check under|observ|clue|magnif|measure|test|baseline/.test(s)) return 'magnifier';
    if (/paint|draw|color|sketch|fabric|design|photo|camera|art/.test(s)) return 'palette';
    if (/shield|safe|protect|phish|passphrase|privacy|cyber|lock|link/.test(s)) return 'shield';
    if (/robot|sensor|code|battery|app|game/.test(s)) return 'robot';
    if (/solar|wind|energy|sun|panel|power/.test(s)) return 'solar';
    if (/pause|breathe|wait|slow|rest|quiet|break/.test(s)) return 'pause';
    if (/team|buddy|friend|grown-up|mentor|helper|together|share|fair|turn/.test(s)) return 'team';
    if (/star|celebrate|proud|thank|done|badge/.test(s)) return 'star';
    return fallback || 'bulb';
  }

  function renderIconSvg(keyOrText, className) {
    var key = ICONS[keyOrText] ? keyOrText : pickIconKey(keyOrText, 'bulb');
    var cls = className ? ' class="' + className + '"' : '';
    return '<svg viewBox="0 0 64 64"' + cls + ' aria-hidden="true">' + ICONS[key] + '</svg>';
  }

  global.KIDVENTURE_CQ_ICONS = {
    ICONS: ICONS,
    pickIconKey: pickIconKey,
    renderIconSvg: renderIconSvg
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 2: Story Scenes
// ---------------------------------------------------------------------
// Kidventure Career Quest — Phase 6 Storybook Illustrated Scene & Visual-Action Engine
// Draws real, full-bleed flat pastel SVG workplace scenes (viewBox="0 0 800 360") with
// rounded shapes and Kidventure dark purple (#514168) outlines — NO dashed boxes, NO "+" slots!
// Visually depicts the actual workplace, secondary characters, problem state, placed objects,
// proposed action, and resulting consequences across ALL 34 professions and 102 scenarios.
(function (global) {
  var O = '#514168';

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Computes a clean, unified visual state from either local adventure state OR a validated
  // adult-only Gemini evaluation response (zero arbitrary code execution).
  function deriveVisualState(career, scenario, worldState, override) {
    var ov = override || {};
    var placed = (worldState && worldState.placedObjects) || {};
    var hasIssue = Boolean(worldState && worldState.unresolvedProblems && worldState.unresolvedProblems.length > 0);
    var repaired = Boolean(worldState && worldState.repairedIssues && worldState.repairedIssues.length > 0);
    var stageId = (worldState && worldState.stageId) || 'morning-decision';
    var approved = (worldState && worldState.approvedDecisions) || [];
    var lastDec = approved.length ? approved[approved.length - 1] : null;
    var placedCount = Object.keys(placed).filter(function (k) { return placed[k]; }).length;

    var mood = ov.subjectMood || 'worried';
    var status = ov.sceneStatus || 'problem';
    var action = ov.activeAction || 'idle';

    if (!ov.subjectMood) {
      if (stageId === 'day-complete' || stageId === 'reflection') {
        mood = 'proud';
        status = 'complete';
        action = 'celebrate';
      } else if (repaired && !hasIssue) {
        mood = 'happy';
        status = 'improved';
        action = 'fix';
      } else if (hasIssue) {
        mood = (lastDec && lastDec.quality === 'needs-repair') ? 'startled' : 'worried';
        status = 'problem';
        action = (lastDec && lastDec.quality === 'needs-repair') ? 'rush' : 'idle';
      } else if (lastDec && lastDec.quality === 'strong') {
        mood = 'happy';
        status = 'improved';
        action = 'celebrate';
      } else if (placedCount >= 2) {
        mood = 'calm';
        status = 'improved';
      } else if (placedCount >= 1) {
        mood = 'curious';
        status = 'trying';
      }
    }

    var CAREER_DEFAULT_ARCHETYPES = {
      doctor: 'clinic-room', dentist: 'clinic-room', nurse: 'clinic-room', pharmacist: 'clinic-room', veterinarian: 'clinic-room',
      teacher: 'classroom-studio', journalist: 'classroom-studio',
      engineer: 'building-workshop', builder: 'building-workshop', architect: 'building-workshop', 'mechanical-engineer': 'building-workshop', 'civil-engineer': 'building-workshop',
      astronaut: 'space-aero', pilot: 'space-aero', 'aerospace-engineer': 'space-aero',
      scientist: 'science-discovery', 'forensic-scientist': 'science-discovery',
      chef: 'kitchen-bakery', baker: 'kitchen-bakery', entrepreneur: 'kitchen-bakery',
      firefighter: 'safety-plaza', 'police-officer': 'safety-plaza',
      artist: 'art-fashion-photo', photographer: 'art-fashion-photo', 'fashion-designer': 'art-fashion-photo',
      farmer: 'nature-garden-ocean', 'marine-biologist': 'nature-garden-ocean', 'environmental-scientist': 'nature-garden-ocean', 'renewable-energy-engineer': 'nature-garden-ocean',
      'product-designer': 'tech-lab', 'software-engineer': 'tech-lab', 'cybersecurity-specialist': 'tech-lab', 'robotics-engineer': 'tech-lab', 'game-developer': 'tech-lab'
    };
    var resolvedCareerId = career ? career.id : (scenario ? scenario.careerId : '');
    var resolvedArchetype = (scenario && (scenario.archetype || (scenario.interactiveConfig && scenario.interactiveConfig.archetype))) || CAREER_DEFAULT_ARCHETYPES[resolvedCareerId] || 'clinic-room';

    return {
      careerId: resolvedCareerId,
      scenarioId: scenario ? scenario.id : '',
      archetype: resolvedArchetype,
      subjectMood: mood,
      sceneStatus: status,
      activeAction: action,
      placed: placed,
      placedCount: placedCount,
      hasIssue: hasIssue,
      repaired: repaired,
      stageId: stageId,
      highlightIds: ov.highlightIds || []
    };
  }

  // ---- Reusable Illustrated Characters & Mood Helpers ----
  function drawMoodSparkle(x, y, mood) {
    if (mood === 'happy' || mood === 'proud') {
      return (
        '<g class="cq-anim-hearts">' +
          '<path d="M' + (x - 16) + ' ' + y + ' L' + (x - 13) + ' ' + (y - 7) + ' L' + (x - 10) + ' ' + y + ' L' + (x - 3) + ' ' + (y + 3) + ' L' + (x - 10) + ' ' + (y + 6) + ' L' + (x - 13) + ' ' + (y + 13) + ' L' + (x - 16) + ' ' + (y + 6) + ' L' + (x - 23) + ' ' + (y + 3) + ' Z" fill="#FFE799" stroke="' + O + '" stroke-width="1.8" stroke-linejoin="round"/>' +
          '<path d="M' + (x + 18) + ' ' + (y - 6) + ' C' + (x + 18) + ' ' + (y - 12) + ' ' + (x + 24) + ' ' + (y - 12) + ' ' + (x + 27) + ' ' + (y - 7) + ' C' + (x + 30) + ' ' + (y - 12) + ' ' + (x + 36) + ' ' + (y - 12) + ' ' + (x + 36) + ' ' + (y - 6) + ' C' + (x + 36) + ' ' + (y + 1) + ' ' + (x + 27) + ' ' + (y + 7) + ' ' + (x + 27) + ' ' + (y + 7) + ' C' + (x + 27) + ' ' + (y + 7) + ' ' + (x + 18) + ' ' + (y + 1) + ' ' + (x + 18) + ' ' + (y - 6) + ' Z" fill="#FFB3C6" stroke="' + O + '" stroke-width="1.8"/>' +
        '</g>'
      );
    }
    if (mood === 'startled') {
      return (
        '<g class="cq-anim-startle">' +
          '<path d="M' + (x - 26) + ' ' + (y - 2) + ' L' + (x - 16) + ' ' + (y + 6) + '" stroke="#E07A5F" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M' + (x - 32) + ' ' + (y + 10) + ' L' + (x - 20) + ' ' + (y + 14) + '" stroke="#E07A5F" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M' + (x + 24) + ' ' + (y - 6) + ' L' + (x + 17) + ' ' + (y + 4) + '" stroke="#E07A5F" stroke-width="3.2" stroke-linecap="round"/>' +
          '<circle cx="' + (x + 30) + '" cy="' + (y + 10) + '" r="3.5" fill="#9FD8F6" stroke="' + O + '" stroke-width="1.4"/>' +
        '</g>'
      );
    }
    if (mood === 'worried') {
      return (
        '<g class="cq-anim-worry">' +
          '<path d="M' + (x + 28) + ' ' + (y - 10) + ' C' + (x + 28) + ' ' + (y - 10) + ' ' + (x + 21) + ' ' + (y + 1) + ' ' + (x + 21) + ' ' + (y + 6) + ' A7 7 0 0 0 ' + (x + 35) + ' ' + (y + 6) + ' C' + (x + 35) + ' ' + (y + 1) + ' ' + (x + 28) + ' ' + (y - 10) + ' ' + (x + 28) + ' ' + (y - 10) + ' Z" fill="#9FD8F6" stroke="' + O + '" stroke-width="1.8"/>' +
          '<path d="M' + (x - 26) + ' ' + (y + 2) + ' Q' + (x - 32) + ' ' + (y + 10) + ' ' + (x - 26) + ' ' + (y + 18) + '" fill="none" stroke="' + O + '" stroke-width="2" stroke-opacity="0.45" stroke-linecap="round"/>' +
        '</g>'
      );
    }
    if (mood === 'calm' || mood === 'curious') {
      return '<circle class="cq-anim-pulse" cx="' + (x + 26) + '" cy="' + y + '" r="5" fill="#FFE799" stroke="' + O + '" stroke-width="1.6"/>';
    }
    return '';
  }

  // Barnaby the Puppy with real animated body language!
  function drawPuppy(cx, cy, mood, action, scale) {
    var sc = scale || 1;
    var earRotL = (mood === 'worried' || mood === 'startled') ? 28 : (mood === 'curious' ? -6 : -14);
    var earRotR = (mood === 'worried' || mood === 'startled') ? -28 : (mood === 'curious' ? 14 : 14);
    var tailAngle = (mood === 'happy' || mood === 'proud') ? -26 : (mood === 'worried' || mood === 'startled' ? 32 : 0);
    var jumpY = mood === 'startled' ? -10 : 0;
    var subjCls = 'cq-anim-subject' + (mood === 'happy' || mood === 'proud' ? ' is-happy' : (mood === 'startled' ? ' is-startled' : (mood === 'worried' ? ' is-worried' : ' is-calm')));
    var tailCls = (mood === 'happy' || mood === 'proud') ? 'cq-anim-tail-fast' : ((mood === 'calm' || mood === 'curious') ? 'cq-anim-tail-slow' : '');
    var eyeSvg = '';
    var mouthSvg = '';

    if (mood === 'happy' || mood === 'proud') {
      eyeSvg =
        '<path d="M-19 -6 Q-13 -13 -7 -6" fill="none" stroke="' + O + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M7 -6 Q13 -13 19 -6" fill="none" stroke="' + O + '" stroke-width="3" stroke-linecap="round"/>';
      mouthSvg =
        '<path d="M-9 10 Q0 20 9 10" fill="none" stroke="' + O + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M-4 14 Q0 22 4 14 Z" fill="#FFB3C6" stroke="' + O + '" stroke-width="1.4"/>';
    } else if (mood === 'startled') {
      eyeSvg =
        '<circle cx="-13" cy="-6" r="6" fill="#FFFFFF" stroke="' + O + '" stroke-width="2.2"/><circle cx="-13" cy="-6" r="2.8" fill="' + O + '"/>' +
        '<circle cx="13" cy="-6" r="6" fill="#FFFFFF" stroke="' + O + '" stroke-width="2.2"/><circle cx="13" cy="-6" r="2.8" fill="' + O + '"/>';
      mouthSvg = '<ellipse cx="0" cy="13" rx="5.5" ry="4" fill="#D97A7A" stroke="' + O + '" stroke-width="1.8"/>';
    } else if (mood === 'worried') {
      eyeSvg =
        '<circle cx="-13" cy="-4" r="4.6" fill="' + O + '"/><circle cx="-11.5" cy="-5.8" r="1.6" fill="#FFFFFF"/>' +
        '<circle cx="13" cy="-4" r="4.6" fill="' + O + '"/><circle cx="14.5" cy="-5.8" r="1.6" fill="#FFFFFF"/>' +
        '<path d="M-21 -12 L-8 -15" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M21 -12 L8 -15" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>';
      mouthSvg = '<path d="M-8 14 Q0 9 8 14" fill="none" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>';
    } else {
      eyeSvg =
        '<circle cx="-13" cy="-5" r="4.8" fill="' + O + '"/><circle cx="-11.5" cy="-6.8" r="1.7" fill="#FFFFFF"/>' +
        '<circle cx="13" cy="-5" r="4.8" fill="' + O + '"/><circle cx="14.5" cy="-6.8" r="1.7" fill="#FFFFFF"/>';
      mouthSvg = '<path d="M-8 11 Q0 16 8 11" fill="none" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>';
    }

    var handSvg = '';
    if (action === 'pat-quick' || action === 'rush') {
      handSvg =
        '<g class="cq-anim-rush-hand" transform="translate(-52,-68) rotate(18)">' +
          '<path d="M12 24 C10 18 14 12 18 14 L22 24 L26 10 C28 6 33 8 32 12 L29 26 L36 14 C39 11 43 14 40 18 L34 30 L42 21 C45 19 48 23 44 27 L34 40 C26 48 16 44 12 36 Z" fill="#F6C8A4" stroke="' + O + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '</g>';
    }

    var scopeOnPup = '';
    if (action === 'listen-check') {
      scopeOnPup =
        '<g transform="translate(26,34)">' +
          '<circle class="cq-anim-heartbeat" cx="0" cy="0" r="17" fill="none" stroke="#FFB3C6" stroke-width="3.5"/>' +
          '<circle cx="0" cy="0" r="11" fill="#FFE799" stroke="' + O + '" stroke-width="2.4"/>' +
          '<circle cx="0" cy="0" r="5" fill="#FFFFFF" stroke="' + O + '" stroke-width="1.6"/>' +
          '<path d="M0 -11 Q24 -38 56 -30" fill="none" stroke="#83B7DA" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M0 -11 Q24 -38 56 -30" fill="none" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/>' +
        '</g>';
    }

    return (
      '<g transform="translate(' + cx + ',' + (cy + jumpY) + ') scale(' + sc + ')">' +
        '<g class="' + subjCls + '">' +
          '<g transform="translate(36,44) rotate(' + tailAngle + ')">' +
            '<g class="' + tailCls + '">' +
              '<path d="M0 0 C22 -24 38 -18 28 -2 C22 8 10 10 0 8 Z" fill="#D49A6A" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
            '</g>' +
          '</g>' +
          '<ellipse cx="6" cy="48" rx="44" ry="30" fill="#E8B88B" stroke="' + O + '" stroke-width="2.8"/>' +
          '<ellipse cx="-2" cy="52" rx="22" ry="16" fill="#FFF3E0"/>' +
          '<path d="M-24 22 Q0 32 24 22" fill="none" stroke="#6EC6B8" stroke-width="8" stroke-linecap="round"/>' +
          '<path d="M-24 22 Q0 32 24 22" fill="none" stroke="' + O + '" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="0" cy="30" r="6" fill="#FFE799" stroke="' + O + '" stroke-width="2"/>' +
          '<ellipse cx="-20" cy="74" rx="13" ry="8" fill="#FFF3E0" stroke="' + O + '" stroke-width="2.5"/>' +
          '<ellipse cx="14" cy="74" rx="13" ry="8" fill="#FFF3E0" stroke="' + O + '" stroke-width="2.5"/>' +
          '<g transform="translate(-4,-10)">' +
            '<g transform="translate(-30,-10) rotate(' + earRotL + ')">' +
              '<ellipse cx="-8" cy="14" rx="14" ry="26" fill="#C98A5B" stroke="' + O + '" stroke-width="2.6"/>' +
            '</g>' +
            '<g transform="translate(30,-10) rotate(' + earRotR + ')">' +
              '<ellipse cx="8" cy="14" rx="14" ry="26" fill="#C98A5B" stroke="' + O + '" stroke-width="2.6"/>' +
            '</g>' +
            '<ellipse cx="0" cy="0" rx="34" ry="30" fill="#E8B88B" stroke="' + O + '" stroke-width="2.8"/>' +
            '<ellipse cx="0" cy="10" rx="17" ry="13" fill="#FFF3E0"/>' +
            eyeSvg +
            '<ellipse cx="0" cy="4" rx="6.5" ry="4.5" fill="' + O + '"/>' +
            '<circle cx="-2" cy="2.8" r="1.5" fill="#FFFFFF"/>' +
            mouthSvg +
          '</g>' +
          scopeOnPup +
          handSvg +
          drawMoodSparkle(4, -56, mood) +
        '</g>' +
      '</g>'
    );
  }

  // Mochi the Kitten (distinct animal for vet-kitten-paw and vet-shelter-morning!)
  function drawKitten(cx, cy, mood, showBurr, scale) {
    var sc = scale || 1;
    var subjCls = 'cq-anim-subject' + (mood === 'happy' || mood === 'proud' ? ' is-happy' : (mood === 'startled' ? ' is-startled' : (mood === 'worried' ? ' is-worried' : ' is-calm')));
    var tailCls = (mood === 'happy' || mood === 'proud') ? 'cq-anim-tail-fast' : 'cq-anim-tail-slow';
    var eyeSvg = (mood === 'happy' || mood === 'proud')
      ? '<path d="M-16 -4 Q-10 -11 -4 -4" fill="none" stroke="' + O + '" stroke-width="2.8" stroke-linecap="round"/><path d="M4 -4 Q10 -11 16 -4" fill="none" stroke="' + O + '" stroke-width="2.8" stroke-linecap="round"/>'
      : '<circle cx="-10" cy="-4" r="4.6" fill="' + O + '"/><circle cx="-8.5" cy="-5.8" r="1.6" fill="#FFFFFF"/><circle cx="10" cy="-4" r="4.6" fill="' + O + '"/><circle cx="11.5" cy="-5.8" r="1.6" fill="#FFFFFF"/>';
    var mouthSvg = (mood === 'worried' || mood === 'startled')
      ? '<path d="M-6 10 Q0 6 6 10" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>'
      : '<path d="M-7 8 Q-3.5 13 0 8 Q3.5 13 7 8" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>';
    var burrSvg = showBurr
      ? '<g class="cq-anim-pulse" transform="translate(-26,64)"><circle cx="0" cy="0" r="8" fill="#8C6E54" stroke="' + O + '" stroke-width="2"/><path d="M-10 0 H10 M0 -10 V10 M-7 -7 L7 7 M7 -7 L-7 7" stroke="#8C6E54" stroke-width="2.2" stroke-linecap="round"/></g>'
      : '';
    var purrWaves = (mood === 'happy' || mood === 'proud')
      ? '<g class="cq-anim-pulse" stroke="#83B7DA" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M-48 0 Q-56 6 -48 12"/><path d="M48 0 Q56 6 48 12"/></g>'
      : '';
    return (
      '<g transform="translate(' + cx + ',' + cy + ') scale(' + sc + ')">' +
        '<g class="' + subjCls + '">' +
          '<g class="' + tailCls + '" transform="translate(30,44)">' +
            '<path d="M0 0 C22 -4 34 -30 18 -36 C10 -38 8 -28 16 -24" fill="none" stroke="#F4C7B3" stroke-width="11" stroke-linecap="round"/>' +
            '<path d="M0 0 C22 -4 34 -30 18 -36 C10 -38 8 -28 16 -24" fill="none" stroke="' + O + '" stroke-width="2.6" stroke-linecap="round"/>' +
          '</g>' +
          '<ellipse cx="4" cy="46" rx="36" ry="26" fill="#FCE5D8" stroke="' + O + '" stroke-width="2.6"/>' +
          '<ellipse cx="-18" cy="68" rx="11" ry="7" fill="#FFFFFF" stroke="' + O + '" stroke-width="2.4"/>' +
          '<ellipse cx="14" cy="68" rx="11" ry="7" fill="#FFFFFF" stroke="' + O + '" stroke-width="2.4"/>' +
          '<g transform="translate(-4,-8)">' +
            '<polygon points="-28,-8 -24,-38 -4,-18" fill="#FCE5D8" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
            '<polygon points="-23,-14 -21,-30 -10,-19" fill="#FFB3C6"/>' +
            '<polygon points="28,-8 24,-38 4,-18" fill="#FCE5D8" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
            '<polygon points="23,-14 21,-30 10,-19" fill="#FFB3C6"/>' +
            '<ellipse cx="0" cy="0" rx="30" ry="26" fill="#FCE5D8" stroke="' + O + '" stroke-width="2.6"/>' +
            '<path d="M-6 -24 L0 -12 L6 -24" fill="#E8A98F"/>' +
            eyeSvg +
            '<polygon points="-4,3 4,3 0,8" fill="#F291A3" stroke="' + O + '" stroke-width="1.4" stroke-linejoin="round"/>' +
            '<line x1="-18" y1="6" x2="-36" y2="3" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/>' +
            '<line x1="-18" y1="10" x2="-36" y2="12" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/>' +
            '<line x1="18" y1="6" x2="36" y2="3" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/>' +
            '<line x1="18" y1="10" x2="36" y2="12" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/>' +
            mouthSvg +
          '</g>' +
          burrSvg +
          purrWaves +
          drawMoodSparkle(2, -56, mood) +
        '</g>' +
      '</g>'
    );
  }

  // Diverse friendly kid character (used in Teacher classroom, Doctor clinic, Safety plaza!)
  function drawKid(cx, cy, skin, hair, shirt, mood, raiseHand) {
    var subjCls = 'cq-anim-subject' + (mood === 'happy' || mood === 'proud' ? ' is-happy' : (mood === 'startled' ? ' is-startled' : ' is-calm'));
    var eyeSvg = (mood === 'happy' || mood === 'proud')
      ? '<path d="M-10 -2 Q-7 -6 -4 -2" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/><path d="M4 -2 Q7 -6 10 -2" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>'
      : '<circle cx="-7" cy="-2" r="2.6" fill="' + O + '"/><circle cx="7" cy="-2" r="2.6" fill="' + O + '"/>';
    var mouthSvg = (mood === 'worried' || mood === 'startled')
      ? '<path d="M-6 8 Q0 4 6 8" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>'
      : '<path d="M-6 5 Q0 11 6 5" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>';
    var armSvg = raiseHand
      ? '<g class="cq-anim-wave"><path d="M18 32 Q32 8 28 -12" fill="none" stroke="' + shirt + '" stroke-width="11" stroke-linecap="round"/><path d="M18 32 Q32 8 28 -12" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/><circle cx="28" cy="-14" r="5" fill="' + skin + '" stroke="' + O + '" stroke-width="2"/></g>'
      : '';
    return (
      '<g transform="translate(' + cx + ',' + cy + ')">' +
        '<g class="' + subjCls + '">' +
          '<path d="M-22 68 C-22 36 -16 26 0 26 C16 26 22 36 22 68 Z" fill="' + shirt + '" stroke="' + O + '" stroke-width="2.5" stroke-linejoin="round"/>' +
          armSvg +
          '<circle cx="0" cy="0" r="22" fill="' + hair + '" stroke="' + O + '" stroke-width="2.4"/>' +
          '<circle cx="0" cy="2" r="19" fill="' + skin + '" stroke="' + O + '" stroke-width="2.2"/>' +
          '<path d="M-19 -2 C-16 -18 14 -20 19 -2 C10 -10 -10 -10 -19 -2 Z" fill="' + hair + '" stroke="' + O + '" stroke-width="2"/>' +
          eyeSvg +
          '<circle cx="-11" cy="4" r="3" fill="#FFB3C6" fill-opacity="0.55"/>' +
          '<circle cx="11" cy="4" r="3" fill="#FFB3C6" fill-opacity="0.55"/>' +
          mouthSvg +
        '</g>' +
      '</g>'
    );
  }

  // Friendly adult visitor / pet owner / teammate / client standing in every workplace scene
  function drawOwner(cx, cy, skin, hair, sweater, mood, scale, accessory) {
    var s = scale || 1;
    var acc = accessory || 'none';
    var eyeSvg = (mood === 'happy' || mood === 'proud')
      ? '<path d="M-9 -2 Q-6 -6 -3 -2" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/><path d="M3 -2 Q6 -6 9 -2" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>'
      : '<circle cx="-6" cy="-2" r="2.5" fill="' + O + '"/><circle cx="6" cy="-2" r="2.5" fill="' + O + '"/>';
    var browSvg = (mood === 'worried' || mood === 'startled')
      ? '<path d="M-10 -9 Q-6 -12 -2 -9" fill="none" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/><path d="M2 -9 Q6 -12 10 -9" fill="none" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/>'
      : '';
    var mouthSvg = (mood === 'worried' || mood === 'startled')
      ? '<path d="M-5 8 Q0 5 5 8" fill="none" stroke="' + O + '" stroke-width="2.1" stroke-linecap="round"/>'
      : '<path d="M-6 5 Q0 11 6 5" fill="none" stroke="' + O + '" stroke-width="2.1" stroke-linecap="round"/>';
    var accSvg = '';
    if (acc === 'hardhat') {
      accSvg = '<path d="M-22 -4 A22 20 0 0 1 22 -4 Z" fill="#FFE799" stroke="' + O + '" stroke-width="2.3"/><rect x="-27" y="-6" width="54" height="7" rx="3.5" fill="#F7C97E" stroke="' + O + '" stroke-width="2"/>';
    } else if (acc === 'helmet') {
      accSvg = '<circle cx="0" cy="0" r="27" fill="#FFFFFF" fill-opacity="0.34" stroke="#B9DDF5" stroke-width="3"/><circle cx="0" cy="0" r="27" fill="none" stroke="' + O + '" stroke-width="2" stroke-opacity="0.45"/>';
    } else if (acc === 'goggles') {
      accSvg = '<rect x="-15" y="-8" width="12" height="10" rx="4" fill="#B9E5FC" fill-opacity="0.65" stroke="' + O + '" stroke-width="1.9"/><rect x="3" y="-8" width="12" height="10" rx="4" fill="#B9E5FC" fill-opacity="0.65" stroke="' + O + '" stroke-width="1.9"/><line x1="-3" y1="-3" x2="3" y2="-3" stroke="' + O + '" stroke-width="1.9"/>';
    } else if (acc === 'badge') {
      accSvg = '<rect x="6" y="42" width="12" height="10" rx="3" fill="#FFE799" stroke="' + O + '" stroke-width="1.8"/>';
    } else if (acc === 'apron') {
      accSvg = '<path d="M-16 42 H16 L19 84 H-19 Z" fill="#FFFFFF" stroke="' + O + '" stroke-width="2" stroke-linejoin="round"/>';
    }
    return (
      '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')" class="cq-scene-person">' +
        '<g class="cq-anim-subject ' + (mood === 'happy' || mood === 'proud' ? 'is-happy' : 'is-calm') + '">' +
          '<ellipse cx="0" cy="116" rx="28" ry="7" fill="#514168" fill-opacity="0.14"/>' +
          '<rect x="-15" y="76" width="12" height="38" rx="6" fill="#6F86A8" stroke="' + O + '" stroke-width="2.3"/>' +
          '<rect x="3" y="76" width="12" height="38" rx="6" fill="#6F86A8" stroke="' + O + '" stroke-width="2.3"/>' +
          '<path d="M-26 84 C-26 42 -18 26 0 26 C18 26 26 42 26 84 Z" fill="' + sweater + '" stroke="' + O + '" stroke-width="2.5" stroke-linejoin="round"/>' +
          '<path d="M-6 28 L0 48 L6 28" fill="#FFFFFF" stroke="' + O + '" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M-22 44 Q-40 50 -48 44" fill="none" stroke="' + sweater + '" stroke-width="11" stroke-linecap="round"/>' +
          '<path d="M-22 44 Q-40 50 -48 44" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="-50" cy="44" r="5.5" fill="' + skin + '" stroke="' + O + '" stroke-width="2"/>' +
          '<path d="M-23 8 C-25 -22 25 -22 23 8 C23 22 14 26 0 26 C-14 26 -23 22 -23 8 Z" fill="' + hair + '" stroke="' + O + '" stroke-width="2.4"/>' +
          '<circle cx="0" cy="2" r="19" fill="' + skin + '" stroke="' + O + '" stroke-width="2.2"/>' +
          '<path d="M-19 -2 C-14 -18 14 -19 19 -2 C9 -10 -10 -10 -19 -2 Z" fill="' + hair + '" stroke="' + O + '" stroke-width="2"/>' +
          browSvg +
          eyeSvg +
          '<circle cx="-11" cy="4" r="3" fill="#FFB3C6" fill-opacity="0.45"/>' +
          '<circle cx="11" cy="4" r="3" fill="#FFB3C6" fill-opacity="0.45"/>' +
          mouthSvg +
          accSvg +
        '</g>' +
      '</g>'
    );
  }

  // ---- 10 Genuine Storybook Workplace Scene Renderers ----

  function renderClinicScene(vs) {
    var isVet = vs.careerId === 'veterinarian';
    var isPharmacy = vs.careerId === 'pharmacist';
    var isDentist = vs.careerId === 'dentist';
    var p = vs.placed;
    var showMat = Boolean(p['soft-mat'] || p['cozy-blanket'] || p['comfort-mat'] || vs.activeAction === 'comfort-mat' || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete');
    var showTreat = Boolean(p['treat-jar'] || p['tiny-treat'] || vs.activeAction === 'offer-treat');
    var showScope = Boolean(p['toy-scope'] || p['listen-pad'] || vs.activeAction === 'listen-check');
    var showChart = Boolean(p['paw-chart'] || p['fact-notes'] || p['care-chart'] || vs.sceneStatus === 'complete' || vs.repaired);

    var wallColor = isVet ? '#EAF8F5' : (isDentist ? '#ECF6FE' : '#F2F9F6');
    var accent = isVet ? '#6EC6B8' : (isDentist ? '#7FC1E8' : '#7BC9A8');

    var base =
      '<rect width="800" height="360" fill="' + wallColor + '"/>' +
      // Soft arched sunlit window
      '<rect x="64" y="42" width="142" height="128" rx="71" fill="#D5F0FB" stroke="' + O + '" stroke-width="3"/>' +
      '<circle cx="162" cy="84" r="18" fill="#FFE799"/>' +
      '<path d="M84 126 Q106 108 132 118 Q154 106 184 126 L184 166 L84 166 Z" fill="#FFFFFF" fill-opacity="0.9"/>' +
      '<line x1="135" y1="42" x2="135" y2="170" stroke="' + O + '" stroke-width="2.4"/>' +
      '<line x1="64" y1="120" x2="206" y2="120" stroke="' + O + '" stroke-width="2.4"/>' +
      // Medical cross plaque
      '<rect x="260" y="54" width="54" height="54" rx="14" fill="#FFFFFF" stroke="' + O + '" stroke-width="2.6"/>' +
      '<rect x="280" y="64" width="14" height="34" rx="4" fill="' + accent + '"/>' +
      '<rect x="270" y="74" width="34" height="14" rx="4" fill="' + accent + '"/>' +
      // Wainscoting + pastel tile floor
      '<rect x="0" y="218" width="800" height="58" fill="#D3ECE6" stroke="' + O + '" stroke-width="2" stroke-opacity="0.18"/>' +
      '<rect x="0" y="276" width="800" height="84" fill="#C4E3DC"/>' +
      '<ellipse cx="420" cy="316" rx="220" ry="26" fill="#FFFFFF" fill-opacity="0.5"/>' +
      // Wall wellness chart (shows stamps when completed/placed!)
      '<g transform="translate(672,30) scale(0.84)">' +
        '<rect x="0" y="0" width="96" height="114" rx="12" fill="#FFFFFF" stroke="' + O + '" stroke-width="2.6"/>' +
        '<rect x="24" y="-8" width="48" height="16" rx="6" fill="#FFE799" stroke="' + O + '" stroke-width="2.2"/>' +
        '<line x1="16" y1="28" x2="80" y2="28" stroke="' + O + '" stroke-width="2.2" stroke-opacity="0.35" stroke-linecap="round"/>' +
        '<line x1="16" y1="48" x2="72" y2="48" stroke="' + O + '" stroke-width="2.2" stroke-opacity="0.35" stroke-linecap="round"/>' +
        '<line x1="16" y1="68" x2="66" y2="68" stroke="' + O + '" stroke-width="2.2" stroke-opacity="0.35" stroke-linecap="round"/>' +
        (showChart
          ? '<circle cx="64" cy="86" r="18" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.2"/><path d="M56 86 L62 92 L73 79" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'
          : '<circle cx="64" cy="86" r="14" fill="#F1EEF8"/>') +
      '</g>';

    if (isVet) {
      var isKitten = vs.scenarioId === 'vet-kitten-paw';
      var isShelter = vs.scenarioId === 'vet-shelter-morning';
      if (isKitten) {
        var burrRemoved = Boolean(p['brush-comb'] || vs.repaired || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete');
        var hasWrap = Boolean(p['blanket-wrap'] || showMat);
        base +=
          '<rect x="255" y="250" width="24" height="68" rx="8" fill="#D5B28D" stroke="' + O + '" stroke-width="2.6"/>' +
          '<rect x="505" y="250" width="24" height="68" rx="8" fill="#D5B28D" stroke="' + O + '" stroke-width="2.6"/>' +
          '<rect x="222" y="226" width="340" height="30" rx="14" fill="#FFFFFF" stroke="' + O + '" stroke-width="3"/>' +
          (hasWrap ? '<rect x="280" y="206" width="190" height="28" rx="14" fill="#D4C2F0" stroke="' + O + '" stroke-width="2.6"/>' : '') +
          drawKitten(375, 152, vs.subjectMood, !burrRemoved, 1.04) +
          (p['soft-light'] ? '<g transform="translate(500,118)"><path d="M-24 22 L0 -12 L24 22 Z" fill="#FFE799" fill-opacity="0.55"/><rect x="-18" y="-22" width="36" height="16" rx="8" fill="#FFE799" stroke="' + O + '" stroke-width="2.2"/></g>' : '') +
          drawOwner(634, 182, '#E9B996', '#5A3E36', '#D4C2F0', vs.subjectMood, 0.96);
      } else if (isShelter) {
        var bowlsFull = Boolean(vs.placedCount >= 1 || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete');
        base +=
          '<ellipse cx="305" cy="276" rx="74" ry="20" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.6"/>' +
          '<ellipse cx="495" cy="276" rx="74" ry="20" fill="#F9C5D5" stroke="' + O + '" stroke-width="2.6"/>' +
          drawPuppy(305, 206, vs.subjectMood, vs.activeAction, 0.72) +
          drawKitten(495, 214, vs.subjectMood, false, 0.78) +
          '<g transform="translate(400,286)"><path d="M-22 6 H22 L16 20 Q0 24 -16 20 Z" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.2"/>' +
            (bowlsFull ? '<ellipse cx="0" cy="6" rx="18" ry="5" fill="#7FD1F5" stroke="' + O + '" stroke-width="1.6"/>' : '') +
          '</g>' +
          drawOwner(648, 186, '#C98E6B', '#2F2626', '#FFE29E', vs.subjectMood, 0.95);
      } else {
        base +=
          '<rect x="330" y="138" width="160" height="14" rx="6" fill="#EBD0B3" stroke="' + O + '" stroke-width="2.4"/>' +
          '<rect x="352" y="100" width="32" height="38" rx="8" fill="#FFE799" stroke="' + O + '" stroke-width="2.2"/>' +
          '<rect x="358" y="92" width="20" height="10" rx="4" fill="#F7C97E" stroke="' + O + '" stroke-width="2"/>' +
          '<rect x="404" y="108" width="28" height="30" rx="8" fill="#F9C5D5" stroke="' + O + '" stroke-width="2.2"/>' +
          '<rect x="255" y="250" width="24" height="68" rx="8" fill="#D5B28D" stroke="' + O + '" stroke-width="2.6"/>' +
          '<rect x="505" y="250" width="24" height="68" rx="8" fill="#D5B28D" stroke="' + O + '" stroke-width="2.6"/>' +
          '<rect x="222" y="226" width="340" height="30" rx="14" fill="#FFFFFF" stroke="' + O + '" stroke-width="3"/>' +
          '<rect x="226" y="242" width="332" height="10" rx="5" fill="#DCEFF5"/>' +
          (showMat
            ? '<g class="cq-svg-pop"><rect x="260" y="206" width="210" height="28" rx="14" fill="#F9C5D5" stroke="' + O + '" stroke-width="2.6"/><path d="M280 220 Q310 212 340 220 T400 220 T450 220" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/></g>'
            : '') +
          // Gentle leash looping softly to the owner's hand
          '<path d="M402 198 Q490 226 584 224" fill="none" stroke="#E07B93" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 0"/>' +
          drawPuppy(365, 146, vs.subjectMood, showScope ? 'listen-check' : vs.activeAction, 1) +
          (showTreat
            ? '<g class="cq-svg-pop" transform="translate(494,200)"><path d="M-24 10 H24 L18 28 Q0 32 -18 28 Z" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.4"/><ellipse cx="0" cy="10" rx="24" ry="7" fill="#DDF8EB" stroke="' + O + '" stroke-width="2"/><path d="M-10 3 C-12 0 -8 -4 -4 -1 H4 C8 -4 12 0 10 3 C12 6 8 9 4 7 H-4 C-8 9 -12 6 -10 3 Z" fill="#FFE29E" stroke="' + O + '" stroke-width="1.8"/></g>'
            : '') +
          drawOwner(634, 182, '#F2C9A5', '#4E3931', '#B9DDF5', vs.subjectMood, 0.96) +
          '<circle cx="145" cy="316" r="10" fill="#A4E0CA" fill-opacity="0.7"/>' +
          '<circle cx="132" cy="304" r="4" fill="#A4E0CA" fill-opacity="0.7"/><circle cx="145" cy="300" r="4" fill="#A4E0CA" fill-opacity="0.7"/><circle cx="158" cy="304" r="4" fill="#A4E0CA" fill-opacity="0.7"/>';
      }
    } else if (isPharmacy) {
      base +=
        // Pharmacy counter & clearly labeled colorful safety bottles
        '<rect x="230" y="218" width="350" height="104" rx="16" fill="#FFFFFF" stroke="' + O + '" stroke-width="3"/>' +
        '<rect x="220" y="206" width="370" height="20" rx="10" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.6"/>' +
        '<rect x="290" y="156" width="46" height="50" rx="10" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.4"/>' +
        '<rect x="298" y="174" width="30" height="20" rx="4" fill="#FFFFFF" stroke="' + O + '" stroke-width="1.8"/>' +
        '<rect x="370" y="150" width="46" height="56" rx="10" fill="#FFE799" stroke="' + O + '" stroke-width="2.4"/>' +
        '<rect x="378" y="170" width="30" height="22" rx="4" fill="#FFFFFF" stroke="' + O + '" stroke-width="1.8"/>' +
        (vs.hasIssue
          ? '<path d="M460 156 L496 206 H424 Z" fill="#FFB3A7" stroke="' + O + '" stroke-width="2.4"/><text x="460" y="196" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="22" font-weight="700" fill="' + O + '">!</text>'
          : '<circle cx="476" cy="180" r="24" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.4"/><path d="M465 180 L473 188 L488 172" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>') +
        drawOwner(650, 186, '#D9A17C', '#3A2B26', '#FFE29E', vs.subjectMood, 0.94, 'none');
    } else {
      // Doctor / Dentist / Nurse — Friendly child patient + parent/caregiver!
      base +=
        '<rect x="222" y="232" width="320" height="28" rx="14" fill="#FFFFFF" stroke="' + O + '" stroke-width="3"/>' +
        '<rect x="246" y="256" width="22" height="60" rx="8" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.4"/>' +
        '<rect x="496" y="256" width="22" height="60" rx="8" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.4"/>' +
        (showMat ? '<rect x="240" y="218" width="284" height="24" rx="12" fill="#D4C2F0" stroke="' + O + '" stroke-width="2.4"/>' : '') +
        drawKid(375, 166, '#E9B996', '#5F4339', '#F9C5D5', vs.subjectMood, vs.subjectMood === 'proud' || vs.subjectMood === 'happy') +
        drawOwner(638, 184, '#E9B996', '#5F4339', '#A4E0CA', vs.subjectMood, 0.95, 'none') +
        drawMoodSparkle(380, 118, vs.subjectMood);
    }

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="' + esc((vs.hasIssue ? 'Clinic scene showing a worried moment' : 'Clinic scene showing calm, happy progress')) + '">' + base + '</svg>';
  }

  function renderClassroomScene(vs) {
    var p = vs.placed;
    var hasCards = Boolean(p['picture-cards'] || p['visual-cards'] || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete');
    var hasCalm = Boolean(p['calm-corner'] || p['quiet-nook'] || p['cozy-cushion'] || vs.placedCount >= 1);
    var kidsMood = vs.subjectMood;
    var raiseHands = kidsMood === 'happy' || kidsMood === 'proud';

    var svg =
      '<rect width="800" height="360" fill="#FFF7EB"/>' +
      // Sunny arched window
      '<rect x="44" y="42" width="124" height="122" rx="18" fill="#D5F0FB" stroke="' + O + '" stroke-width="3"/>' +
      '<circle cx="128" cy="82" r="18" fill="#FFE799"/>' +
      '<line x1="106" y1="42" x2="106" y2="164" stroke="' + O + '" stroke-width="2.4"/>' +
      // Chalkboard
      '<rect x="216" y="42" width="368" height="126" rx="18" fill="#A6D9BE" stroke="#C79F7A" stroke-width="8"/>' +
      '<rect x="216" y="42" width="368" height="126" rx="18" fill="none" stroke="' + O + '" stroke-width="2.6"/>' +
      (hasCards
        ? '<rect x="250" y="72" width="66" height="66" rx="10" fill="#FFE799" stroke="' + O + '" stroke-width="2.2"/><circle cx="283" cy="100" r="14" fill="#F9A8D4" stroke="' + O + '" stroke-width="1.8"/>' +
          '<rect x="336" y="72" width="66" height="66" rx="10" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.2"/><path d="M352 106 L369 86 L386 106 Z" fill="#FFFFFF" stroke="' + O + '" stroke-width="1.8"/>' +
          '<rect x="422" y="72" width="66" height="66" rx="10" fill="#F9C5D5" stroke="' + O + '" stroke-width="2.2"/><path d="M442 105 L455 116 L474 92" fill="none" stroke="#22A06B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<path d="M262 84 Q340 76 420 84 M262 114 Q360 122 500 112" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-opacity="0.75"/>') +
      // Bookshelf on right
      '<rect x="626" y="54" width="128" height="176" rx="14" fill="#EBD0B3" stroke="' + O + '" stroke-width="2.8"/>' +
      '<rect x="642" y="80" width="22" height="46" rx="5" fill="#F9A8D4" stroke="' + O + '" stroke-width="2"/>' +
      '<rect x="668" y="86" width="20" height="40" rx="5" fill="#FFE799" stroke="' + O + '" stroke-width="2"/>' +
      '<rect x="692" y="78" width="24" height="48" rx="5" fill="#83B7DA" stroke="' + O + '" stroke-width="2"/>' +
      '<rect x="642" y="150" width="94" height="10" rx="4" fill="#C79F7A" stroke="' + O + '" stroke-width="2"/>' +
      // Wooden floor + colorful reading rug
      '<rect x="0" y="236" width="800" height="124" fill="#F2DEC5"/>' +
      '<ellipse cx="400" cy="306" rx="250" ry="38" fill="#D4C2F0" stroke="' + O + '" stroke-width="2.6"/>' +
      '<ellipse cx="400" cy="306" rx="212" ry="26" fill="#EFE6FA"/>' +
      // Calm reading cushions appearing naturally
      (hasCalm ? '<ellipse cx="148" cy="296" rx="42" ry="18" fill="#FFE799" stroke="' + O + '" stroke-width="2.4"/><ellipse cx="136" cy="284" rx="28" ry="14" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.2"/>' : '') +
      // 3 diverse students reacting live + helper/partner teacher on right!
      drawKid(260, 224, '#F1C6A4', '#4A3228', '#FFE799', kidsMood, raiseHands) +
      drawKid(376, 218, '#B8845F', '#2E2335', '#9FD8F6', kidsMood === 'startled' ? 'worried' : kidsMood, raiseHands) +
      drawKid(492, 224, '#E7C0A0', '#C47A4B', '#F9C5D5', kidsMood, raiseHands) +
      drawOwner(648, 198, '#D9A882', '#3F2E28', '#D4C2F0', kidsMood, 0.9, 'badge') +
      drawMoodSparkle(376, 166, kidsMood);

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="Illustrated sunny classroom scene">' + svg + '</svg>';
  }

  function renderSpaceScene(vs) {
    var strapped = Boolean(vs.placed['strap-lock'] || vs.placed['velcro-straps'] || vs.placed['manifest-tag'] || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete');
    var lightColor = vs.hasIssue && !strapped ? '#FFAD70' : '#4ADE80';
    var pouchPos = strapped
      ? [{ x: 140, y: 186, r: 0 }, { x: 222, y: 186, r: 0 }, { x: 180, y: 242, r: 0 }]
      : [{ x: 122, y: 128, r: -18 }, { x: 238, y: 108, r: 22 }, { x: 186, y: 204, r: -14 }];

    var pouches = pouchPos.map(function (pt, idx) {
      var fill = ['#FFE799', '#B9DDF5', '#F9C5D5'][idx];
      return (
        '<g transform="translate(' + pt.x + ',' + pt.y + ') rotate(' + pt.r + ')">' +
          '<rect x="-28" y="-22" width="56" height="44" rx="12" fill="' + fill + '" stroke="' + O + '" stroke-width="2.6"/>' +
          '<rect x="-32" y="-6" width="64" height="12" rx="4" fill="' + (strapped ? '#6EC6B8' : '#FFFFFF') + '" stroke="' + O + '" stroke-width="2"/>' +
          (strapped ? '<circle cx="0" cy="0" r="3" fill="#FFFFFF"/>' : '') +
        '</g>'
      );
    }).join('');

    var svg =
      '<rect width="800" height="360" fill="#23325A"/>' +
      // Curved spaceship hull frame
      '<rect x="24" y="24" width="752" height="312" rx="44" fill="#E6EEFA" stroke="' + O + '" stroke-width="4"/>' +
      // Big space viewport showing Earth & stars!
      '<rect x="296" y="48" width="290" height="148" rx="34" fill="#172347" stroke="' + O + '" stroke-width="4"/>' +
      '<circle cx="348" cy="90" r="3" fill="#FFF7C2"/><circle cx="534" cy="78" r="2.6" fill="#FFFFFF"/><circle cx="468" cy="70" r="2" fill="#B9E5FC"/>' +
      '<circle cx="436" cy="212" r="96" fill="#5CB6E5" stroke="#BAE6FD" stroke-width="4"/>' +
      '<path d="M380 156 Q418 142 440 162 Q462 150 492 174 L492 194 L374 194 Z" fill="#8ED3A6"/>' +
      // Cargo wall rack
      '<rect x="78" y="152" width="204" height="140" rx="20" fill="#CBD8EE" stroke="' + O + '" stroke-width="3"/>' +
      pouches +
      // Control console right side
      '<rect x="614" y="114" width="132" height="176" rx="20" fill="#B9DDF5" stroke="' + O + '" stroke-width="3"/>' +
      '<circle cx="654" cy="156" r="14" fill="' + lightColor + '" stroke="' + O + '" stroke-width="2.4"/>' +
      '<circle cx="702" cy="156" r="14" fill="' + (vs.hasIssue ? '#FFE799' : '#4ADE80') + '" stroke="' + O + '" stroke-width="2.4"/>' +
      '<rect x="634" y="192" width="92" height="20" rx="8" fill="#FFFFFF" stroke="' + O + '" stroke-width="2"/>' +
      '<rect x="634" y="226" width="92" height="44" rx="10" fill="#23325A" stroke="' + O + '" stroke-width="2"/>' +
      '<path d="M648 254 L668 240 L688 250 L712 234" fill="none" stroke="' + lightColor + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      // Deck floor + friendly crewmate in pastel space suit
      '<rect x="28" y="286" width="744" height="48" rx="18" fill="#B8C8E3"/>' +
      drawOwner(548, 184, '#F2C9A5', '#3D2B24', '#FFFFFF', vs.subjectMood, 0.92, 'helmet') +
      drawMoodSparkle(430, 112, vs.subjectMood);

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="Illustrated spacecraft interior scene">' + svg + '</svg>';
  }

  function renderWorkshopScene(vs) {
    var braced = Boolean(vs.placed['triangle-truss'] || vs.placed['paper-arch'] || vs.placed['brace'] || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete');
    var deckY = braced ? 212 : 228;
    var deckCurve = braced
      ? '<rect x="190" y="200" width="420" height="22" rx="8" fill="#EBD0B3" stroke="' + O + '" stroke-width="3"/>'
      : '<path d="M190 200 Q400 242 610 200 L610 220 Q400 264 190 220 Z" fill="#EBD0B3" stroke="' + O + '" stroke-width="3"/>';

    var trusses = braced
      ? '<polygon points="260,222 330,222 295,274" fill="#FFE799" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<polygon points="365,222 435,222 400,274" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<polygon points="470,222 540,222 505,274" fill="#FFE799" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>'
      : '<path d="M370 250 L430 250" stroke="#E07A5F" stroke-width="3.4" stroke-dasharray="6 6" stroke-linecap="round"/>';

    var svg =
      '<rect width="800" height="360" fill="#FDF3E7"/>' +
      // Blueprint pinned on wall
      '<rect x="78" y="42" width="186" height="114" rx="14" fill="#83B7DA" stroke="' + O + '" stroke-width="3"/>' +
      '<path d="M104 120 H238 M124 120 L171 76 L218 120" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      // Sunlit workshop floor & piers
      '<rect x="0" y="274" width="800" height="86" fill="#E7D3BC"/>' +
      '<rect x="174" y="218" width="44" height="88" rx="10" fill="#B9DDF5" stroke="' + O + '" stroke-width="3"/>' +
      '<rect x="582" y="218" width="44" height="88" rx="10" fill="#B9DDF5" stroke="' + O + '" stroke-width="3"/>' +
      deckCurve + trusses +
      // Little wooden test cart rolling smoothly!
      '<g transform="translate(' + (braced ? 400 : 370) + ',' + (deckY - 46) + ')">' +
        '<rect x="-28" y="-4" width="56" height="28" rx="8" fill="#F9A8D4" stroke="' + O + '" stroke-width="2.6"/>' +
        '<circle cx="-14" cy="28" r="8" fill="#FFE799" stroke="' + O + '" stroke-width="2.4"/>' +
        '<circle cx="14" cy="28" r="8" fill="#FFE799" stroke="' + O + '" stroke-width="2.4"/>' +
      '</g>' +
      // Friendly foreman/teammate wearing pastel yellow hard hat
      drawOwner(688, 186, '#C98E6B', '#2F2626', '#A4E0CA', vs.subjectMood, 0.95, 'hardhat') +
      drawMoodSparkle(400, 118, vs.subjectMood);

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="Illustrated engineering model bridge workshop">' + svg + '</svg>';
  }

  function renderKitchenScene(vs) {
    var labeled = Boolean(vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete' || vs.placedCount >= 1);
    var svg =
      '<rect width="800" height="360" fill="#FFF3E6"/>' +
      // Range hood & hanging pastel pans
      '<path d="M270 30 H530 L560 92 H240 Z" fill="#FFE2C7" stroke="' + O + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="80" y1="78" x2="206" y2="78" stroke="' + O + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="114" cy="112" r="22" fill="#F9BC92" stroke="' + O + '" stroke-width="2.6"/>' +
      '<circle cx="174" cy="118" r="18" fill="#FFE799" stroke="' + O + '" stroke-width="2.6"/>' +
      // Countertop
      '<rect x="0" y="232" width="800" height="128" fill="#F6D8B8"/>' +
      '<rect x="70" y="218" width="660" height="24" rx="12" fill="#FFFFFF" stroke="' + O + '" stroke-width="3"/>' +
      // Mixing bowl + steam
      '<g transform="translate(260,180)">' +
        '<path d="M-46 0 H46 L36 38 Q0 46 -36 38 Z" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.8"/>' +
        '<ellipse cx="0" cy="0" rx="46" ry="12" fill="#FFF3C4" stroke="' + O + '" stroke-width="2.4"/>' +
        '<path d="M-14 -18 Q-20 -34 -10 -46 M10 -20 Q16 -36 6 -48" fill="none" stroke="' + O + '" stroke-width="3" stroke-opacity="0.35" stroke-linecap="round"/>' +
      '</g>' +
      // Two allergy-safe prep trays (with green checkmark tags when organized!)
      '<rect x="410" y="182" width="136" height="36" rx="10" fill="#FFE799" stroke="' + O + '" stroke-width="2.8"/>' +
      '<circle cx="446" cy="196" r="12" fill="#8ED3A6" stroke="' + O + '" stroke-width="2"/>' +
      '<circle cx="486" cy="196" r="12" fill="#FFB3A7" stroke="' + O + '" stroke-width="2"/>' +
      (labeled
        ? '<rect x="536" y="172" width="52" height="44" rx="8" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.4"/><path d="M549 194 L558 203 L575 184" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<rect x="536" y="176" width="46" height="38" rx="8" fill="#FFD3C4" stroke="' + O + '" stroke-width="2.4"/><text x="559" y="203" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="22" font-weight="700" fill="' + O + '">?</text>') +
      drawOwner(678, 186, '#F2C9A5', '#5A3E36', '#F9C5D5', vs.subjectMood, 0.94, 'apron') +
      drawMoodSparkle(468, 126, vs.subjectMood);

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="Illustrated sunny kitchen scene">' + svg + '</svg>';
  }

  function renderPlazaScene(vs) {
    var safe = !vs.hasIssue || vs.placedCount >= 1 || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete';
    var svg =
      '<rect width="800" height="360" fill="#E6F4FF"/>' +
      '<circle cx="670" cy="68" r="34" fill="#FFE799"/>' +
      '<path d="M90 88 Q120 60 156 76 Q188 58 218 88 Z" fill="#FFFFFF"/>' +
      // Cute school/station building
      '<rect x="64" y="114" width="212" height="128" rx="18" fill="#F9C5D5" stroke="' + O + '" stroke-width="3"/>' +
      '<rect x="136" y="172" width="68" height="70" rx="10" fill="#FFE799" stroke="' + O + '" stroke-width="2.6"/>' +
      // Crosswalk street
      '<rect x="0" y="242" width="800" height="118" fill="#D2DCEB"/>' +
      '<rect x="290" y="256" width="42" height="86" rx="6" fill="#FFFFFF"/>' +
      '<rect x="370" y="256" width="42" height="86" rx="6" fill="#FFFFFF"/>' +
      '<rect x="450" y="256" width="42" height="86" rx="6" fill="#FFFFFF"/>' +
      // Safety cones placed cleanly at curb!
      (safe
        ? '<g transform="translate(230,242)"><polygon points="-16,28 16,28 6,-12 -6,-12" fill="#FFAD87" stroke="' + O + '" stroke-width="2.4"/><line x1="-10" y1="10" x2="10" y2="10" stroke="#FFFFFF" stroke-width="4"/></g>' +
          '<g transform="translate(556,242)"><polygon points="-16,28 16,28 6,-12 -6,-12" fill="#FFAD87" stroke="' + O + '" stroke-width="2.4"/><line x1="-10" y1="10" x2="10" y2="10" stroke="#FFFFFF" stroke-width="4"/></g>'
        : '') +
      drawKid(330, 198, '#F1C6A4', '#4A3228', '#FFE799', vs.subjectMood, safe) +
      drawKid(436, 204, '#C6916B', '#2E2335', '#A4E0CA', vs.subjectMood, false) +
      drawOwner(658, 186, '#B8845F', '#2E2335', '#B9DDF5', vs.subjectMood, 0.95, 'badge') +
      drawMoodSparkle(384, 146, vs.subjectMood);

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="Illustrated sunny community plaza scene">' + svg + '</svg>';
  }

  function renderStudioScene(vs) {
    var colorful = vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete' || vs.placedCount >= 1;
    var svg =
      '<rect width="800" height="360" fill="#FCEEF7"/>' +
      // Drying banner sketches
      '<path d="M80 62 Q400 94 720 62" fill="none" stroke="' + O + '" stroke-width="2.4"/>' +
      '<rect x="148" y="68" width="54" height="62" rx="6" fill="#FFE799" stroke="' + O + '" stroke-width="2.2"/>' +
      '<rect x="268" y="76" width="54" height="62" rx="6" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.2"/>' +
      '<rect x="504" y="76" width="54" height="62" rx="6" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.2"/>' +
      '<rect x="0" y="266" width="800" height="94" fill="#F0D4E6"/>' +
      // Wooden easel & painted canvas
      '<line x1="340" y1="296" x2="395" y2="112" stroke="#C79F7A" stroke-width="10" stroke-linecap="round"/>' +
      '<line x1="460" y1="296" x2="405" y2="112" stroke="#C79F7A" stroke-width="10" stroke-linecap="round"/>' +
      '<rect x="316" y="122" width="168" height="130" rx="14" fill="#FFFFFF" stroke="' + O + '" stroke-width="3"/>' +
      (colorful
        ? '<circle cx="372" cy="176" r="24" fill="#FFE799" stroke="' + O + '" stroke-width="2"/><path d="M332 232 Q378 182 426 220 T470 206 V240 H332 Z" fill="#8ED3A6" stroke="' + O + '" stroke-width="2"/>'
        : '<path d="M342 184 Q380 162 420 194" fill="none" stroke="' + O + '" stroke-width="3" stroke-opacity="0.3" stroke-linecap="round"/>') +
      drawOwner(648, 186, '#E9B996', '#6A4436', '#FFE29E', vs.subjectMood, 0.95, 'none') +
      drawMoodSparkle(400, 96, vs.subjectMood);

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="Illustrated creative art studio scene">' + svg + '</svg>';
  }

  function renderNatureScene(vs) {
    var blooming = !vs.hasIssue || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete' || vs.placedCount >= 1;
    var isMarine = vs.careerId === 'marine-biologist';
    var sky = isMarine ? '#C5ECF8' : '#E3F6EC';
    var ground = isMarine ? '#7BC6DE' : '#9AD6A9';
    var svg =
      '<rect width="800" height="360" fill="' + sky + '"/>' +
      '<circle cx="654" cy="70" r="36" fill="#FFE799"/>' +
      '<path d="M0 242 Q210 198 420 236 T800 220 L800 360 L0 360 Z" fill="' + ground + '"/>' +
      (isMarine
        ? '<circle cx="240" cy="160" r="10" fill="#FFFFFF" fill-opacity="0.7"/><circle cx="268" cy="126" r="7" fill="#FFFFFF" fill-opacity="0.7"/>' +
          '<path d="M300 300 C290 250 340 230 360 280 C380 230 430 240 420 300 Z" fill="#F9A8D4" stroke="' + O + '" stroke-width="2.6"/>' +
          '<ellipse cx="470" cy="190" rx="34" ry="20" fill="#FFE799" stroke="' + O + '" stroke-width="2.6"/><polygon points="502,190 526,174 526,206" fill="#F9BC92" stroke="' + O + '" stroke-width="2.4"/><circle cx="456" cy="186" r="4" fill="' + O + '"/>'
        : '<rect x="180" y="256" width="440" height="44" rx="14" fill="#C79F7A" stroke="' + O + '" stroke-width="3"/>' +
          [260, 400, 540].map(function (px) {
            var h = blooming ? 68 : 28;
            return '<line x1="' + px + '" y1="256" x2="' + px + '" y2="' + (256 - h) + '" stroke="#2D8A5A" stroke-width="6" stroke-linecap="round"/>' +
              '<circle cx="' + (px - 14) + '" cy="' + (256 - h + 12) + '" r="13" fill="#8ED3A6" stroke="' + O + '" stroke-width="2"/>' +
              '<circle cx="' + (px + 14) + '" cy="' + (256 - h + 6) + '" r="13" fill="#B6E3C6" stroke="' + O + '" stroke-width="2"/>' +
              (blooming ? '<circle cx="' + px + '" cy="' + (256 - h - 8) + '" r="12" fill="#FFE799" stroke="' + O + '" stroke-width="2"/>' : '');
          }).join('')) +
      drawOwner(676, 186, '#C98E6B', '#2F2626', '#A4E0CA', vs.subjectMood, 0.94, 'badge') +
      drawMoodSparkle(400, 118, vs.subjectMood);

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="Illustrated outdoor nature scene">' + svg + '</svg>';
  }

  function renderTechScene(vs) {
    var happy = !vs.hasIssue || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete' || vs.placedCount >= 1;
    var accent = happy ? '#4ADE80' : '#FFAD70';
    var svg =
      '<rect width="800" height="360" fill="#E8F2FC"/>' +
      '<rect x="0" y="256" width="800" height="104" fill="#D5E3F5"/>' +
      // Dual desk monitors
      '<rect x="130" y="102" width="194" height="122" rx="16" fill="#FFFFFF" stroke="' + O + '" stroke-width="3"/>' +
      '<rect x="148" y="120" width="158" height="86" rx="10" fill="#23325A"/>' +
      '<path d="M168 178 L198 148 L226 168 L266 138" fill="none" stroke="' + accent + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      // Friendly helper robot reacting live!
      '<g transform="translate(490,152)">' +
        '<line x1="0" y1="-56" x2="0" y2="-34" stroke="' + O + '" stroke-width="4"/>' +
        '<circle cx="0" cy="-60" r="10" fill="' + accent + '" stroke="' + O + '" stroke-width="2.6"/>' +
        '<rect x="-56" y="-34" width="112" height="90" rx="26" fill="#B9DDF5" stroke="' + O + '" stroke-width="3"/>' +
        '<rect x="-38" y="-14" width="76" height="44" rx="14" fill="#23325A"/>' +
        (happy
          ? '<circle cx="-16" cy="4" r="7" fill="#4ADE80"/><circle cx="16" cy="4" r="7" fill="#4ADE80"/><path d="M-12 18 Q0 26 12 18" fill="none" stroke="#4ADE80" stroke-width="3.6" stroke-linecap="round"/>'
          : '<circle cx="-16" cy="6" r="6" fill="#FFAD70"/><circle cx="16" cy="6" r="6" fill="#FFAD70"/><path d="M-12 20 Q0 14 12 20" fill="none" stroke="#FFAD70" stroke-width="3.6" stroke-linecap="round"/>') +
        '<rect x="-34" y="56" width="68" height="50" rx="16" fill="#FFE799" stroke="' + O + '" stroke-width="3"/>' +
      '</g>' +
      drawOwner(682, 186, '#E9B996', '#3A2B26', '#D4C2F0', vs.subjectMood, 0.94, 'goggles') +
      drawMoodSparkle(490, 74, vs.subjectMood);

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="Illustrated tech makerspace scene">' + svg + '</svg>';
  }

  function renderScienceScene(vs) {
    var fair = !vs.hasIssue || vs.sceneStatus === 'improved' || vs.sceneStatus === 'complete' || vs.placedCount >= 1;
    var svg =
      '<rect width="800" height="360" fill="#E8F7F4"/>' +
      '<rect x="64" y="232" width="672" height="28" rx="12" fill="#FFFFFF" stroke="' + O + '" stroke-width="3"/>' +
      '<rect x="0" y="260" width="800" height="100" fill="#CDEAE4"/>' +
      // Potted sprouts comparing fair test!
      '<g transform="translate(260,232)"><path d="M-28 0 H28 L22 -36 H-22 Z" fill="#F4A98B" stroke="' + O + '" stroke-width="2.6"/><line x1="0" y1="-36" x2="0" y2="-92" stroke="#2D8A5A" stroke-width="6" stroke-linecap="round"/><circle cx="-16" cy="-84" r="14" fill="#8ED3A6" stroke="' + O + '" stroke-width="2.2"/><circle cx="16" cy="-94" r="14" fill="#B6E3C6" stroke="' + O + '" stroke-width="2.2"/></g>' +
      '<g transform="translate(380,232)"><path d="M-28 0 H28 L22 -36 H-22 Z" fill="#F4A98B" stroke="' + O + '" stroke-width="2.6"/><line x1="0" y1="-36" x2="0" y2="-' + (fair ? 88 : 54) + '" stroke="#2D8A5A" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-' + (fair ? 94 : 60) + '" r="16" fill="' + (fair ? '#8ED3A6' : '#FFE799') + '" stroke="' + O + '" stroke-width="2.2"/></g>' +
      // Bubbling beaker
      '<path d="M512 138 H544 L568 230 H488 Z" fill="#B9E5FC" stroke="' + O + '" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<circle cx="524" cy="186" r="8" fill="#FFFFFF" fill-opacity="0.8"/><circle cx="536" cy="160" r="6" fill="#FFFFFF" fill-opacity="0.8"/>' +
      drawOwner(676, 186, '#F2C9A5', '#4E3931', '#FFFFFF', vs.subjectMood, 0.94, 'goggles') +
      drawMoodSparkle(390, 102, vs.subjectMood);

    return '<svg viewBox="0 0 800 360" class="cq-story-svg" role="img" aria-label="Illustrated discovery science lab scene">' + svg + '</svg>';
  }

  function renderStorySceneSvg(career, scenario, worldState, override) {
    var vs = deriveVisualState(career, scenario, worldState, override);
    switch (vs.archetype) {
      case 'clinic-room': return renderClinicScene(vs);
      case 'classroom-studio': return renderClassroomScene(vs);
      case 'space-aero': return renderSpaceScene(vs);
      case 'building-workshop': return renderWorkshopScene(vs);
      case 'kitchen-bakery': return renderKitchenScene(vs);
      case 'safety-plaza': return renderPlazaScene(vs);
      case 'art-fashion-photo': return renderStudioScene(vs);
      case 'nature-garden-ocean': return renderNatureScene(vs);
      case 'tech-lab': return renderTechScene(vs);
      case 'science-discovery': return renderScienceScene(vs);
      default: return renderClinicScene(vs);
    }
  }

  function pickVisitorRole(careerId, archetype) {
    if (careerId === 'veterinarian') return { label: 'Talk to owner', fallback: 'He has never been here before. Soft voices help!' };
    if (careerId === 'pharmacist') return { label: 'Talk to customer', fallback: 'Can you double-check the label on my bottle?' };
    if (archetype === 'clinic-room') return { label: 'Talk to parent', fallback: 'My child is a little nervous. Can we go step by step?' };
    if (archetype === 'classroom-studio') return { label: 'Talk to helper', fallback: 'A clear picture step helps the class follow along!' };
    if (archetype === 'space-aero') return { label: 'Talk to crewmate', fallback: 'Let us strap everything down and check the list together!' };
    if (archetype === 'building-workshop') return { label: 'Talk to teammate', fallback: 'Let us check where the weight pushes down most!' };
    if (archetype === 'kitchen-bakery') return { label: 'Talk to diner', fallback: 'Please check the labels so everyone eats safely!' };
    if (archetype === 'safety-plaza') return { label: 'Talk to neighbor', fallback: 'Clear paths and calm signals help everyone stay safe!' };
    if (archetype === 'art-fashion-photo') return { label: 'Talk to client', fallback: 'I want something bold and easy to understand!' };
    if (archetype === 'nature-garden-ocean') return { label: 'Talk to volunteer', fallback: 'Fresh water and gentle care help everything thrive!' };
    if (archetype === 'tech-lab') return { label: 'Talk to user', fallback: 'Can you test one small fix and check that it feels clear?' };
    return { label: 'Talk to partner', fallback: 'Let us change just one thing so our test stays fair!' };
  }

  function buildScenarioHotspots(careerId, scenarioId, archetype, baseLayout, scenario) {
    if (scenarioId === 'vet-puppy-checkup') return baseLayout.hotspots;
    if (scenarioId === 'vet-kitten-paw') return baseLayout.hotspots;
    if (scenarioId === 'vet-shelter-morning') return baseLayout.hotspots;

    var role = pickVisitorRole(careerId, archetype);
    var p = (scenario && scenario.phase3Slots) || {};
    var summaryRaw = (scenario && (scenario.summary || scenario.openingSituation || '')) || '';
    var shortSummary = String(summaryRaw).replace(/\s+/g, ' ').trim();
    if (shortSummary.length > 74) shortSummary = shortSummary.slice(0, 71).replace(/\s+\S*$/, '') + '...';

    var personText = (p.visitorLine || (Array.isArray(p.hintTiers) && p.hintTiers[0])) || role.fallback;
    if (personText.length > 80) personText = personText.slice(0, 77).replace(/\s+\S*$/, '') + '...';
    var subjectText = shortSummary || baseLayout.clueText;
    var objectText = (Array.isArray(p.hintTiers) && p.hintTiers[1]) ? p.hintTiers[1] : baseLayout.clueText;
    if (objectText.length > 80) objectText = objectText.slice(0, 77).replace(/\s+\S*$/, '') + '...';

    var personPos = baseLayout.personPos || { x: 83, y: 50 };
    var out = [];
    for (var i = 0; i < baseLayout.hotspots.length; i++) {
      var h = baseLayout.hotspots[i];
      if (h.kind === 'person') {
        out.push({ id: 'person', kind: 'person', x: h.x, y: h.y, label: role.label, text: personText });
      } else if (h.kind === 'subject') {
        out.push({ id: 'subject', kind: 'subject', x: h.x, y: h.y, label: h.label, text: subjectText });
      } else {
        out.push({ id: 'object', kind: 'object', x: h.x, y: h.y, label: h.label, text: objectText });
      }
    }
    if (!out.some(function (x) { return x.kind === 'person'; })) {
      out.push({ id: 'person', kind: 'person', x: personPos.x, y: personPos.y, label: role.label, text: personText });
    }
    return out;
  }

  function getSceneLayout(careerId, scenarioId, archetype, scenario) {
    var arch = archetype || 'clinic-room';
    var base;
    if (arch === 'clinic-room') {
      if (scenarioId === 'vet-kitten-paw') {
        base = {
          startX: 16, startY: 82, standX: 32, standY: 82, subjectX: 47, subjectY: 50, clueX: 47, clueY: 58, clueText: 'Fuzzy burr on paw!',
          hotspots: [
            { id: 'subject', kind: 'subject', x: 47, y: 49, label: 'Mochi the kitten', text: 'Mochi holds up her back paw. A tiny burr is stuck!' },
            { id: 'person', kind: 'person', x: 79, y: 50, label: 'Talk to owner', text: 'Mochi is shy with bright lights. Soft voices help!' },
            { id: 'object', kind: 'object', x: 89, y: 26, label: 'Check wall chart', text: 'Check paws gently before brushing out a burr.' }
          ]
        };
      } else if (scenarioId === 'vet-shelter-morning') {
        base = {
          startX: 16, startY: 84, standX: 30, standY: 84, subjectX: 44, subjectY: 66, clueX: 50, clueY: 79, clueText: 'Check water bowl!',
          hotspots: [
            { id: 'subject', kind: 'subject', x: 38, y: 63, label: 'Check the pets', text: 'Both pets are waking up and looking around.' },
            { id: 'person', kind: 'person', x: 81, y: 52, label: 'Talk to helper', text: 'Please fill the water bowl first this morning!' },
            { id: 'object', kind: 'object', x: 50, y: 79, label: 'Check water bowl', text: 'The water bowl is empty. Fresh water helps!' }
          ]
        };
      } else if (careerId === 'pharmacist') {
        base = {
          startX: 16, startY: 84, standX: 36, standY: 84, subjectX: 58, subjectY: 50, clueX: 58, clueY: 48, clueText: 'Check bottle label!',
          personPos: { x: 81, y: 52 },
          hotspots: [
            { id: 'object', kind: 'object', x: 40, y: 50, label: 'Check blue bottle', text: 'Read the label twice before handing it over.' },
            { id: 'subject', kind: 'subject', x: 59, y: 49, label: 'Check sign', text: 'Double-check every name and dose clearly.' },
            { id: 'person', kind: 'person', x: 81, y: 52, label: 'Talk to customer', text: 'Can you double-check the label on my bottle?' }
          ]
        };
      } else if (careerId === 'veterinarian') {
        base = {
          startX: 16, startY: 82, standX: 30, standY: 82, subjectX: 46, subjectY: 48, clueX: 46, clueY: 63, clueText: 'Slippery metal table!',
          hotspots: [
            { id: 'subject', kind: 'subject', x: 46, y: 46, label: 'Check Barnaby', text: 'His ears are flat and he is shaking a little.' },
            { id: 'person', kind: 'person', x: 79, y: 50, label: 'Talk to owner', text: 'Barnaby has never been here. He is a little scared.' },
            { id: 'object', kind: 'object', x: 46, y: 66, label: 'Check exam table', text: 'The table is cold and slippery. A mat helps!' }
          ]
        };
      } else {
        base = {
          startX: 16, startY: 82, standX: 34, standY: 82, subjectX: 47, subjectY: 52, clueX: 47, clueY: 46, clueText: 'Patient looks nervous!',
          personPos: { x: 80, y: 51 },
          hotspots: [
            { id: 'subject', kind: 'subject', x: 47, y: 48, label: 'Check patient', text: 'Listen calmly before starting the checkup.' },
            { id: 'person', kind: 'person', x: 80, y: 51, label: 'Talk to parent', text: 'My child feels calmer when we go step by step.' },
            { id: 'object', kind: 'object', x: 89, y: 26, label: 'Check wall chart', text: 'Calm steps and clear notes help every visit.' }
          ]
        };
      }
    } else if (arch === 'classroom-studio') {
      base = {
        startX: 16, startY: 84, standX: 30, standY: 84, subjectX: 47, subjectY: 62, clueX: 47, clueY: 32, clueText: 'Check the board clues!',
        personPos: { x: 81, y: 55 },
        hotspots: [
          { id: 'object', kind: 'object', x: 50, y: 31, label: 'Check board', text: 'Picture steps make directions easy for everyone.' },
          { id: 'subject', kind: 'subject', x: 47, y: 62, label: 'Check students', text: 'Some kids learn best when they see a quiet example.' },
          { id: 'person', kind: 'person', x: 81, y: 55, label: 'Talk to helper', text: 'A clear picture step helps the class follow along!' }
        ]
      };
    } else if (arch === 'space-aero') {
      base = {
        startX: 34, startY: 82, standX: 28, standY: 82, subjectX: 24, subjectY: 52, clueX: 24, clueY: 46, clueText: 'Pouches are floating!',
        personPos: { x: 69, y: 51 },
        hotspots: [
          { id: 'object', kind: 'object', x: 24, y: 48, label: 'Check pouches', text: 'Loose tools float away! Straps keep them safe.' },
          { id: 'subject', kind: 'subject', x: 54, y: 40, label: 'Check viewport', text: 'Check the crew list one step at a time.' },
          { id: 'person', kind: 'person', x: 69, y: 51, label: 'Talk to crewmate', text: 'Let us strap everything down and check the list together!' }
        ]
      };
    } else if (arch === 'building-workshop') {
      base = {
        startX: 15, startY: 84, standX: 34, standY: 84, subjectX: 50, subjectY: 58, clueX: 50, clueY: 66, clueText: 'Deck is bending!',
        personPos: { x: 86, y: 52 },
        hotspots: [
          { id: 'subject', kind: 'subject', x: 50, y: 60, label: 'Check structure', text: 'The middle bends most when weight pushes down!' },
          { id: 'object', kind: 'object', x: 21, y: 28, label: 'Check blueprint', text: 'A strong support under the center keeps it steady.' },
          { id: 'person', kind: 'person', x: 86, y: 52, label: 'Talk to teammate', text: 'Let us check where the weight pushes down most!' }
        ]
      };
    } else if (arch === 'kitchen-bakery') {
      base = {
        startX: 16, startY: 84, standX: 42, standY: 84, subjectX: 58, subjectY: 54, clueX: 70, clueY: 52, clueText: 'Label is missing!',
        personPos: { x: 85, y: 52 },
        hotspots: [
          { id: 'object', kind: 'object', x: 70, y: 50, label: 'Check label', text: 'Check allergen labels before serving any food!' },
          { id: 'subject', kind: 'subject', x: 34, y: 52, label: 'Check bowls', text: 'Clean tools keep safe foods separate.' },
          { id: 'person', kind: 'person', x: 85, y: 52, label: 'Talk to diner', text: 'Please check the labels so everyone eats safely!' }
        ]
      };
    } else if (arch === 'safety-plaza') {
      base = {
        startX: 18, startY: 84, standX: 34, standY: 84, subjectX: 48, subjectY: 62, clueX: 38, clueY: 74, clueText: 'Keep crosswalk clear!',
        personPos: { x: 82, y: 52 },
        hotspots: [
          { id: 'object', kind: 'object', x: 38, y: 72, label: 'Check crosswalk', text: 'Look both ways and keep paths clear for helpers.' },
          { id: 'subject', kind: 'subject', x: 54, y: 56, label: 'Check safety zone', text: 'Clear signals help everyone stay calm and safe.' },
          { id: 'person', kind: 'person', x: 82, y: 52, label: 'Talk to neighbor', text: 'Clear paths and calm signals help everyone stay safe!' }
        ]
      };
    } else if (arch === 'art-fashion-photo') {
      base = {
        startX: 18, startY: 84, standX: 36, standY: 84, subjectX: 50, subjectY: 50, clueX: 50, clueY: 48, clueText: 'Add bold color clues!',
        personPos: { x: 81, y: 52 },
        hotspots: [
          { id: 'subject', kind: 'subject', x: 50, y: 48, label: 'Check canvas', text: 'Try balancing bright shapes with empty space.' },
          { id: 'object', kind: 'object', x: 22, y: 27, label: 'Check sketches', text: 'Pick one clear idea so your story stands out.' },
          { id: 'person', kind: 'person', x: 81, y: 52, label: 'Talk to client', text: 'I want something bold and easy to understand!' }
        ]
      };
    } else if (arch === 'nature-garden-ocean') {
      base = {
        startX: 18, startY: 84, standX: 36, standY: 84, subjectX: 50, subjectY: 60, clueX: 50, clueY: 60, clueText: 'Help plants grow!',
        personPos: { x: 84, y: 52 },
        hotspots: [
          { id: 'subject', kind: 'subject', x: 50, y: 58, label: 'Check habitat', text: 'Fresh water, soil, and sunlight help living things thrive.' },
          { id: 'object', kind: 'object', x: 34, y: 74, label: 'Check ground', text: 'Gentle care protects small roots and animals.' },
          { id: 'person', kind: 'person', x: 84, y: 52, label: 'Talk to volunteer', text: 'Fresh water and gentle care help everything thrive!' }
        ]
      };
    } else if (arch === 'tech-lab') {
      base = {
        startX: 18, startY: 84, standX: 44, standY: 84, subjectX: 61, subjectY: 50, clueX: 61, clueY: 42, clueText: 'Robot needs a check!',
        personPos: { x: 85, y: 52 },
        hotspots: [
          { id: 'subject', kind: 'subject', x: 61, y: 45, label: 'Check robot', text: 'Test one small change at a time and watch carefully.' },
          { id: 'object', kind: 'object', x: 28, y: 46, label: 'Check screen', text: 'Keep passwords and private clues safe.' },
          { id: 'person', kind: 'person', x: 85, y: 52, label: 'Talk to user', text: 'Can you test one small fix and check that it feels clear?' }
        ]
      };
    } else {
      base = {
        startX: 16, startY: 84, standX: 36, standY: 84, subjectX: 50, subjectY: 56, clueX: 48, clueY: 52, clueText: 'Compare both test pots!',
        personPos: { x: 84, y: 52 },
        hotspots: [
          { id: 'subject', kind: 'subject', x: 40, y: 52, label: 'Compare pots', text: 'Keep everything fair—change only one thing!' },
          { id: 'object', kind: 'object', x: 66, y: 52, label: 'Check beaker', text: 'Write down what you see before guessing.' },
          { id: 'person', kind: 'person', x: 84, y: 52, label: 'Talk to partner', text: 'Let us change just one thing so our test stays fair!' }
        ]
      };
    }
    base.hotspots = buildScenarioHotspots(careerId, scenarioId, arch, base, scenario);
    return base;
  }

  global.KIDVENTURE_STORY_SCENES = {
    deriveVisualState: deriveVisualState,
    renderStorySceneSvg: renderStorySceneSvg,
    getSceneLayout: getSceneLayout
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 3: Game Stage
// ---------------------------------------------------------------------
// Kidventure Career Quest — Interactive 2D Workplace Game Stage
// Lets the mentor WALK around the room (tap/click anywhere, Arrow/WASD keys, or touch pad),
// inspect glowing clue hotspots inside the scene, carry tools to the subject,
// and ACT OUT decisions live with animated subject reactions and optional soft sound effects.
(function (global) {
  var state = {
    x: 16,
    y: 82,
    facing: 1, // 1 = right, -1 = left
    busy: false,
    timers: [],
    keyHandler: null,
    lastScenarioId: ''
  };

  function clearTimers(stageEl) {
    for (var i = 0; i < state.timers.length; i++) {
      clearTimeout(state.timers[i]);
    }
    state.timers = [];
    state.busy = false;
    if (stageEl && stageEl.classList) {
      stageEl.classList.remove('is-reacting');
      stageEl.classList.remove('is-playing-cutscene');
    }
  }

  function pulseReacting(stageEl, durationMs) {
    if (!stageEl || !stageEl.classList) return;
    stageEl.classList.remove('is-reacting');
    void stageEl.offsetWidth;
    stageEl.classList.add('is-reacting');
    later(function () {
      if (stageEl && stageEl.classList) {
        stageEl.classList.remove('is-reacting');
      }
    }, durationMs || 1650);
  }

  function later(fn, ms) {
    var id = setTimeout(fn, ms);
    state.timers.push(id);
    return id;
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function playTone(kind, isMuted) {
    if (isMuted) return;
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var now = ctx.currentTime;

      function note(freq, start, dur, vol, type) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(vol, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.02);
      }

      if (kind === 'step') {
        note(240, 0, 0.05, 0.02, 'triangle');
      } else if (kind === 'clue') {
        note(587, 0, 0.1, 0.05, 'sine');
        note(880, 0.08, 0.16, 0.05, 'sine');
      } else if (kind === 'happy') {
        note(523, 0, 0.12, 0.06, 'sine');
        note(659, 0.1, 0.12, 0.06, 'sine');
        note(784, 0.2, 0.22, 0.06, 'sine');
      } else if (kind === 'oops') {
        note(310, 0, 0.14, 0.06, 'triangle');
        note(230, 0.12, 0.22, 0.06, 'triangle');
      } else if (kind === 'pop') {
        note(480, 0, 0.07, 0.05, 'sine');
        note(720, 0.05, 0.1, 0.05, 'sine');
      }
      setTimeout(function () { try { ctx.close(); } catch (_e) {} }, 600);
    } catch (_e) {}
  }

  function applyMentorTransform(mentorEl, fast) {
    if (!mentorEl) return;
    mentorEl.style.transitionDuration = fast ? '0.32s' : '0.68s';
    mentorEl.style.left = state.x + '%';
    mentorEl.style.top = state.y + '%';
    mentorEl.setAttribute('data-facing', state.facing < 0 ? 'left' : 'right');
  }

  function spawnDustPuff(stageEl, xPct, yPct) {
    if (!stageEl) return;
    var puff = document.createElement('span');
    puff.className = 'cq-step-puff';
    puff.style.left = xPct + '%';
    puff.style.top = (yPct + 3) + '%';
    stageEl.appendChild(puff);
    setTimeout(function () {
      if (puff.parentNode) puff.parentNode.removeChild(puff);
    }, 520);
  }

  function showBubble(stageEl, text, xPct, yPct, tone) {
    if (!stageEl) return;
    var old = stageEl.querySelector('.cq-actor-bubble');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    if (!text) return;
    var b = document.createElement('div');
    b.className = 'cq-actor-bubble' + (tone ? ' is-' + tone : '');
    b.setAttribute('role', 'status');
    b.setAttribute('aria-live', 'polite');
    b.textContent = text;
    b.style.left = clamp(xPct, 18, 82) + '%';
    b.style.top = clamp(yPct, 14, 62) + '%';
    stageEl.appendChild(b);
    return b;
  }

  function spawnFlyingProp(stageEl, iconSvg, fromX, fromY, toX, toY) {
    if (!stageEl || !iconSvg) return;
    var el = document.createElement('div');
    el.className = 'cq-flying-prop';
    el.innerHTML = iconSvg;
    el.style.left = fromX + '%';
    el.style.top = fromY + '%';
    stageEl.appendChild(el);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.style.left = toX + '%';
        el.style.top = toY + '%';
        el.classList.add('is-arriving');
      });
    });
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 880);
  }

  function walkTo(stageEl, mentorEl, targetX, targetY, opts) {
    if (!mentorEl) return;
    var o = opts || {};
    var nextX = clamp(targetX, 10, 86);
    var nextY = clamp(targetY, 68, 90);
    var dist = Math.abs(nextX - state.x) + Math.abs(nextY - state.y);
    if (nextX < state.x - 1) state.facing = -1;
    else if (nextX > state.x + 1) state.facing = 1;

    var prevX = state.x;
    var prevY = state.y;
    state.x = nextX;
    state.y = nextY;

    if (dist > 2) {
      mentorEl.classList.add('is-walking');
      spawnDustPuff(stageEl, prevX, prevY);
      playTone('step', o.muted);
    }
    applyMentorTransform(mentorEl, !!o.fast);

    later(function () {
      if (mentorEl) mentorEl.classList.remove('is-walking');
      if (typeof o.onArrive === 'function') o.onArrive();
    }, o.fast ? 340 : Math.min(720, Math.max(260, dist * 16)));
  }

  function attach(options) {
    clearTimers();
    if (state.keyHandler) {
      window.removeEventListener('keydown', state.keyHandler);
      state.keyHandler = null;
    }

    var opts = options || {};
    var stageEl = opts.stageEl;
    if (!stageEl) return;
    var mentorEl = stageEl.querySelector('[data-game-mentor="true"]');
    var layout = opts.layout || { startX: 16, startY: 82, standX: 33, standY: 82, subjectX: 50, subjectY: 50, clueX: 50, clueY: 56, clueText: 'Look closely!' };

    // Reset mentor position only when entering a brand-new scenario
    if (opts.scenarioId && opts.scenarioId !== state.lastScenarioId) {
      state.lastScenarioId = opts.scenarioId;
      state.x = layout.startX;
      state.y = layout.startY;
      state.facing = 1;
    } else {
      state.x = clamp(state.x, 10, 86);
      state.y = clamp(state.y, 68, 90);
    }

    if (mentorEl) {
      mentorEl.style.transitionDuration = '0s';
      mentorEl.style.left = state.x + '%';
      mentorEl.style.top = state.y + '%';
      mentorEl.setAttribute('data-facing', state.facing < 0 ? 'left' : 'right');
      // Force reflow before enabling smooth transitions
      void mentorEl.offsetWidth;
      mentorEl.style.transitionDuration = '0.68s';
    }

    // Tap/click anywhere in the room to walk the mentor there!
    stageEl.addEventListener('click', function (evt) {
      if (state.busy) return;
      if (evt.target && evt.target.closest && evt.target.closest('[data-scene-hotspot], [data-clue-hotspot], [data-skip-cutscene], button')) {
        return;
      }
      var rect = stageEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var clickXPct = ((evt.clientX - rect.left) / rect.width) * 100;
      var clickYPct = ((evt.clientY - rect.top) / rect.height) * 100;
      walkTo(stageEl, mentorEl, clickXPct, Math.max(70, clickYPct), { muted: opts.isMuted ? opts.isMuted() : false });
    });

    // Tappable character, visitor/owner, and object hotspots inside the scene
    var hotspotBtns = stageEl.querySelectorAll('[data-scene-hotspot]');
    for (var hi = 0; hi < hotspotBtns.length; hi++) {
      (function (btn) {
        btn.onclick = function (evt) {
          evt.stopPropagation();
          if (state.busy) return;
          var kind = btn.getAttribute('data-hotspot-kind') || 'object';
          var text = btn.getAttribute('data-hotspot-text') || layout.clueText || 'Look closely!';
          var hx = parseFloat(btn.getAttribute('data-hotspot-x')) || layout.subjectX;
          var hy = parseFloat(btn.getAttribute('data-hotspot-y')) || layout.subjectY;
          var id = btn.getAttribute('data-scene-hotspot') || kind;
          var walkX = kind === 'person' ? clamp(hx - 14, 14, 72) : clamp(hx - 14, 14, 68);
          var mutedNow = opts.isMuted ? opts.isMuted() : false;

          walkTo(stageEl, mentorEl, walkX, layout.standY, {
            muted: mutedNow,
            onArrive: function () {
              playTone(kind === 'person' ? 'pop' : 'clue', mutedNow);
              pulseReacting(stageEl, 1650);
              showBubble(stageEl, text, hx, hy - 14, kind === 'person' ? 'person' : 'clue');
              btn.classList.add('is-discovered');
              if (typeof opts.onHotspotUsed === 'function') opts.onHotspotUsed(kind, text, id);
              if (typeof opts.onClueFound === 'function' && kind !== 'person') opts.onClueFound(text);
              later(function () {
                var b = stageEl.querySelector('.cq-actor-bubble');
                if (b && b.parentNode) b.parentNode.removeChild(b);
              }, 3000);
            }
          });
        };
      })(hotspotBtns[hi]);
    }

    // Fallback clue hotspot inside the scene (if rendered without data-scene-hotspot)
    var clueBtn = stageEl.querySelector('[data-clue-hotspot="true"]');
    if (clueBtn) {
      clueBtn.onclick = function (evt) {
        evt.stopPropagation();
        if (state.busy) return;
        walkTo(stageEl, mentorEl, layout.standX, layout.standY, {
          muted: opts.isMuted ? opts.isMuted() : false,
          onArrive: function () {
            playTone('clue', opts.isMuted ? opts.isMuted() : false);
            pulseReacting(stageEl, 1600);
            showBubble(stageEl, layout.clueText, layout.subjectX, layout.subjectY - 18, 'clue');
            clueBtn.classList.add('is-discovered');
            if (typeof opts.onClueFound === 'function') opts.onClueFound(layout.clueText);
            later(function () {
              var b = stageEl.querySelector('.cq-actor-bubble');
              if (b && b.parentNode) b.parentNode.removeChild(b);
            }, 2600);
          }
        });
      };
    }

    // Optional compact walk pad (◀ ▶ Look) for mobile / younger players
    if (opts.controlsEl) {
      var leftBtn = opts.controlsEl.querySelector('[data-move="left"]');
      var rightBtn = opts.controlsEl.querySelector('[data-move="right"]');
      var checkBtn = opts.controlsEl.querySelector('[data-move="inspect"]');
      if (leftBtn) {
        leftBtn.onclick = function () {
          if (state.busy) return;
          walkTo(stageEl, mentorEl, state.x - 14, state.y, { fast: true, muted: opts.isMuted ? opts.isMuted() : false });
        };
      }
      if (rightBtn) {
        rightBtn.onclick = function () {
          if (state.busy) return;
          walkTo(stageEl, mentorEl, state.x + 14, state.y, { fast: true, muted: opts.isMuted ? opts.isMuted() : false });
        };
      }
      if (checkBtn) {
        checkBtn.onclick = function () {
          if (state.busy) return;
          if (hotspotBtns && hotspotBtns.length > 0) hotspotBtns[0].click();
          else if (clueBtn) clueBtn.click();
          else walkTo(stageEl, mentorEl, layout.standX, layout.standY, { muted: opts.isMuted ? opts.isMuted() : false });
        };
      }
    }

    // Keyboard Arrow / WASD movement when not typing in an input/textarea
    state.keyHandler = function (evt) {
      if (state.busy) return;
      var tag = evt.target && evt.target.tagName ? evt.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (evt.key === 'ArrowLeft' || evt.key === 'a' || evt.key === 'A') {
        evt.preventDefault();
        walkTo(stageEl, mentorEl, state.x - 12, state.y, { fast: true, muted: opts.isMuted ? opts.isMuted() : false });
      } else if (evt.key === 'ArrowRight' || evt.key === 'd' || evt.key === 'D') {
        evt.preventDefault();
        walkTo(stageEl, mentorEl, state.x + 12, state.y, { fast: true, muted: opts.isMuted ? opts.isMuted() : false });
      } else if (evt.key === 'ArrowUp' || evt.key === 'w' || evt.key === 'W') {
        evt.preventDefault();
        walkTo(stageEl, mentorEl, state.x, state.y - 6, { fast: true, muted: opts.isMuted ? opts.isMuted() : false });
      } else if (evt.key === 'ArrowDown' || evt.key === 's' || evt.key === 'S') {
        evt.preventDefault();
        walkTo(stageEl, mentorEl, state.x, state.y + 6, { fast: true, muted: opts.isMuted ? opts.isMuted() : false });
      }
    };
    window.addEventListener('keydown', state.keyHandler);
  }

  // Play an animated tool placement right on the stage (mentor walks over + prop flies in!)
  function playToolAction(opts) {
    var stageEl = opts && opts.stageEl;
    if (!stageEl) {
      if (opts && typeof opts.onDone === 'function') opts.onDone();
      return;
    }
    var mentorEl = stageEl.querySelector('[data-game-mentor="true"]');
    var layout = opts.layout || { standX: 33, standY: 82, subjectX: 50, subjectY: 50 };
    var muted = opts.isMuted ? opts.isMuted() : false;
    state.busy = true;

    walkTo(stageEl, mentorEl, layout.standX, layout.standY, {
      fast: true,
      muted: muted,
      onArrive: function () {
        if (mentorEl) mentorEl.classList.add('is-acting');
        pulseReacting(stageEl, 1400);
        spawnFlyingProp(stageEl, opts.iconSvg, state.x + 4, 76, layout.subjectX, layout.subjectY);
        showBubble(stageEl, opts.label || 'Ready!', layout.subjectX, layout.subjectY - 18, 'good');
        playTone('pop', muted);
        later(function () {
          if (mentorEl) mentorEl.classList.remove('is-acting');
          stageEl.classList.remove('is-reacting');
          state.busy = false;
          if (typeof opts.onDone === 'function') opts.onDone();
        }, 620);
      }
    });
  }

  // Play a mini animated decision cutscene right inside the room before advancing!
  function playDecisionCutscene(opts) {
    var stageEl = opts && opts.stageEl;
    if (!stageEl || (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      if (opts && typeof opts.onDone === 'function') opts.onDone();
      return;
    }
    var mentorEl = stageEl.querySelector('[data-game-mentor="true"]');
    var sceneLayer = stageEl.querySelector('[data-scene-layer="true"]');
    var layout = opts.layout || { standX: 33, standY: 82, subjectX: 50, subjectY: 50 };
    var isPositive = opts.quality === 'strong';
    var isOops = opts.quality === 'needs-repair';
    var muted = opts.isMuted ? opts.isMuted() : false;
    var finished = false;

    function finish() {
      if (finished) return;
      finished = true;
      clearTimers(stageEl);
      if (opts && typeof opts.onDone === 'function') opts.onDone();
    }

    clearTimers(stageEl);
    state.busy = true;
    stageEl.classList.add('is-playing-cutscene');
    stageEl.classList.add('is-reacting');

    // Add a subtle Skip button so kids/adults can jump ahead anytime
    var skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'cq-skip-cutscene-btn';
    skipBtn.setAttribute('data-skip-cutscene', 'true');
    skipBtn.textContent = 'Skip';
    skipBtn.onclick = function (e) {
      e.stopPropagation();
      finish();
    };
    stageEl.appendChild(skipBtn);

    showBubble(stageEl, isOops ? 'Moving fast...' : 'Going over...', state.x + 6, 46, isOops ? 'oops' : 'clue');

    walkTo(stageEl, mentorEl, layout.standX + (isOops ? 4 : 0), layout.standY, {
      fast: isOops,
      muted: muted,
      onArrive: function () {
        if (finished) return;
        if (mentorEl) mentorEl.classList.add(isOops ? 'is-oops' : 'is-acting');

        // Swap scene SVG live to show the IMMEDIATE animated reaction!
        if (sceneLayer && typeof opts.getReactionSvg === 'function') {
          sceneLayer.innerHTML = opts.getReactionSvg();
        }
        if (opts.iconSvg) {
          spawnFlyingProp(stageEl, opts.iconSvg, state.x + 6, 66, layout.subjectX, layout.subjectY);
        }

        var reactionText = opts.shortCaption || (isPositive ? 'That helped!' : (isOops ? 'Too fast!' : 'Let us check...'));
        showBubble(stageEl, reactionText, layout.subjectX, layout.subjectY - 18, isPositive ? 'good' : (isOops ? 'oops' : 'clue'));
        playTone(isPositive ? 'happy' : (isOops ? 'oops' : 'pop'), muted);

        later(function () {
          if (mentorEl) {
            mentorEl.classList.remove('is-acting');
            mentorEl.classList.remove('is-oops');
          }
          stageEl.classList.remove('is-playing-cutscene');
          stageEl.classList.remove('is-reacting');
          finish();
        }, 1600);
      }
    });
  }

  function getPosition() {
    return { x: state.x, y: state.y, facing: state.facing };
  }

  global.KIDVENTURE_GAME_STAGE = {
    attach: attach,
    playToolAction: playToolAction,
    playDecisionCutscene: playDecisionCutscene,
    getPosition: getPosition,
    clearTimers: clearTimers
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 4: Scene Archetypes
// ---------------------------------------------------------------------
// Kidventure Career Quest — Reusable Layered Pastel SVG Archetypes & Original 9 Scenario Configs
// Extends interactive illustrated workbenches to ALL 34 professions (102 scenarios) while keeping
// the 3 hand-crafted Engineer SVGs in career-interactive-scenes.js 100% untouched.
(function (global) {
  function escXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shortLabel(txt, max) {
    var s = String(txt || '');
    return s.length > (max || 18) ? s.slice(0, (max || 18) - 1) + '…' : s;
  }

  // Exact interactive workbench configs for the 9 original Doctor, Astronaut & Scientist scenarios.
  var CLASSIC_CONFIGS = {
    'doctor-worried-patient': {
      archetype: 'clinic-room', themeColor: '#14b8a6', accentColor: '#f472b6',
      title: 'Calm Exam Room Setup',
      instruction: 'Tap comfort tools to help Maya feel heard, relaxed, and safe, then run Check Room Comfort.',
      testButtonLabel: 'Check Room Comfort',
      testPassText: 'Maya feels calm, listened to, and welcomed with cozy care!',
      testFailText: 'Try adding the Cozy Comfort Blanket or Friendly Update Card so Maya relaxes.',
      objects: [
        { id:'cozy-blanket', label:'Cozy Blanket', shortDesc:'Warm calming comfort item', costResource:'comfortItems', costAmount:1, envPatch:{roomCalmness:'Cozy & Calm'}, issueMatchIds:['maya-still-nervous','trust-gap'], issueFixLabel:'Offered cozy blanket for comfort', doneLabel:'Shared cozy blanket', slot:0 },
        { id:'update-card', label:'Friendly Update Card', shortDesc:'Share clear waiting info', costResource:'timeBlocks', costAmount:1, envPatch:{checkInStatus:'Updated'}, issueMatchIds:['lobby-no-update','missing-handoff-context'], issueFixLabel:'Shared clear friendly update', doneLabel:'Shared clear update', slot:1 },
        { id:'listen-pad', label:'Story Listening Pad', shortDesc:'Show Maya you heard her', costResource:'teamChecks', costAmount:1, envPatch:{roomCalmness:'Heard'}, issueMatchIds:['maya-unheard','trust-gap'], issueFixLabel:'Listened carefully with notes', doneLabel:'Practiced calm listening', slot:2 },
        { id:'sticker-kit', label:'Star Helper Stickers', shortDesc:'Celebrate brave visits', costResource:'comfortItems', costAmount:1, envPatch:{checkInStatus:'Smiling'}, issueMatchIds:[], issueFixLabel:'Celebrated brave visit', doneLabel:'Prepared helper stickers', slot:3 }
      ]
    },
    'doctor-communicate-concern': {
      archetype: 'clinic-room', themeColor: '#0ea5e9', accentColor: '#34d399',
      title: 'Care Notes Desk',
      instruction: 'Prepare clear private notes so grown-ups get accurate helpful updates.',
      testButtonLabel: 'Verify Care Note',
      testPassText: 'Every detail is clear, private, and ready to share warmly with a grown-up!',
      testFailText: 'Add Clear Fact Notes and Quiet Privacy Folder before sharing updates.',
      objects: [
        { id:'fact-notes', label:'Clear Fact Notes', shortDesc:'Write only checked details', costResource:'noteCards', costAmount:1, envPatch:{deskClarity:'Clear'}, issueMatchIds:['concern-delayed','guessed-message'], issueFixLabel:'Wrote accurate checked note', doneLabel:'Wrote clear fact note', slot:0 },
        { id:'privacy-folder', label:'Privacy Folder', shortDesc:'Keep family details safe', costResource:'noteCards', costAmount:1, envPatch:{messageStatus:'Private'}, issueMatchIds:['privacy-slip'], issueFixLabel:'Protected message privacy', doneLabel:'Placed privacy folder', slot:1 },
        { id:'calm-timer', label:'Calm Pause Minute', shortDesc:'Double-check before speaking', costResource:'calmMinutes', costAmount:1, envPatch:{deskClarity:'Thoughtful'}, issueMatchIds:['guessed-message'], issueFixLabel:'Paused to verify details', doneLabel:'Paused calmly to check', slot:2 },
        { id:'adult-bell', label:'Grown-Up Check-In', shortDesc:'Loop in mentor promptly', costResource:'calmMinutes', costAmount:1, envPatch:{messageStatus:'Shared Safely'}, issueMatchIds:['concern-delayed'], issueFixLabel:'Alerted trusted mentor promptly', doneLabel:'Checked in with mentor', slot:3 }
      ]
    },
    'doctor-coordinate-support': {
      archetype: 'clinic-room', themeColor: '#6366f1', accentColor: '#fbbf24',
      title: 'Clinic Welcome Hub',
      instruction: 'Arrange calm seating, wide doorways, and balanced helpers for busy hours.',
      testButtonLabel: 'Check Lobby Flow',
      testPassText: 'Wide doorway, spaced cozy benches, and well-supported helpers keep everyone calm!',
      testFailText: 'Add Clear Doorway Zone and Balanced Helper Plan to smooth out busy lobby flow.',
      objects: [
        { id:'door-zone', label:'Clear Doorway Zone', shortDesc:'Keep walking paths open', costResource:'waitingChairs', costAmount:1, envPatch:{hubOrder:'Open'}, issueMatchIds:['doorway-crowded'], issueFixLabel:'Cleared busy doorway path', doneLabel:'Opened doorway walkway', slot:0 },
        { id:'spaced-seats', label:'Spaced Cozy Chairs', shortDesc:'Room for strollers & calm', costResource:'waitingChairs', costAmount:1, envPatch:{checkInStatus:'Comfortable'}, issueMatchIds:['bench-cramped'], issueFixLabel:'Spaced waiting seats kindly', doneLabel:'Spaced cozy chairs', slot:1 },
        { id:'helper-plan', label:'Balanced Helper Plan', shortDesc:'Share tasks fairly', costResource:'helpers', costAmount:1, envPatch:{hubOrder:'Balanced'}, issueMatchIds:['helper-overloaded'], issueFixLabel:'Balanced clinic helper duties', doneLabel:'Assigned balanced roles', slot:2 },
        { id:'quiet-corner', label:'Calm Signpost', shortDesc:'Guide families clearly', costResource:'helpers', costAmount:1, envPatch:{checkInStatus:'Smooth'}, issueMatchIds:[], issueFixLabel:'Guided families clearly', doneLabel:'Set welcome signpost', slot:3 }
      ]
    },
    'astronaut-organize-supplies': {
      archetype: 'space-aero', themeColor: '#0284c7', accentColor: '#fbbf24',
      title: 'Orbital Supply Bay',
      instruction: 'Strap pouches securely and label every kit so nothing floats loose in microgravity!',
      testButtonLabel: 'Run Zero-G Check',
      testPassText: 'Every snack, pouch, and checklist is strapped down tight and clearly labeled!',
      testFailText: 'Add Velcro Straps and Manifest Labels so supplies stay secure in orbit.',
      objects: [
        { id:'strap-lock', label:'Velcro Anchor Straps', shortDesc:'Keep pouches firmly anchored', costResource:'velcroStraps', costAmount:1, envPatch:{bayOrder:'Secured'}, issueMatchIds:['floating-pouch'], issueFixLabel:'Secured floating pouches safely', doneLabel:'Strapped cargo pouches', slot:0 },
        { id:'snack-front', label:'Easy-Reach Snack Bin', shortDesc:'Put daily kits up front', costResource:'velcroStraps', costAmount:1, envPatch:{bayOrder:'Handy'}, issueMatchIds:['buried-snacks'], issueFixLabel:'Moved daily snacks forward', doneLabel:'Organized daily snacks', slot:1 },
        { id:'manifest-tag', label:'Manifest Label Tags', shortDesc:'List what is inside cleanly', costResource:'labelTags', costAmount:1, envPatch:{checklistStatus:'Complete'}, issueMatchIds:['missing-manifest'], issueFixLabel:'Updated cargo manifest list', doneLabel:'Labeled supply manifest', slot:2 },
        { id:'net-pocket', label:'Quick Crew Net', shortDesc:'Tuck small pens safely', costResource:'labelTags', costAmount:1, envPatch:{bayOrder:'Shipshape'}, issueMatchIds:[], issueFixLabel:'Tidied loose small gear', doneLabel:'Added crew mesh net', slot:3 }
      ]
    },
    'astronaut-equipment-problem': {
      archetype: 'space-aero', themeColor: '#6366f1', accentColor: '#38bdf8',
      title: 'Cabin Alert Console',
      instruction: 'Check plugs calmly, balance power, and run step-by-step checklists.',
      testButtonLabel: 'Test Cabin Systems',
      testPassText: 'Steady green lights, balanced backup battery, and complete safety checklist!',
      testFailText: 'Check the Loose Plug Fix and Power Checklist to clear the blinking alert.',
      objects: [
        { id:'plug-seat', label:'Reseat Sensor Plug', shortDesc:'Click left cable snug', costResource:'checklistSteps', costAmount:1, envPatch:{cabinLight:'Steady Green'}, issueMatchIds:['loose-plug-left'], issueFixLabel:'Reseated loose left cable', doneLabel:'Fixed loose connector', slot:0 },
        { id:'battery-bal', label:'Backup Power Check', shortDesc:'Protect spare energy reserve', costResource:'batteryCells', costAmount:1, envPatch:{powerLevel:'Balanced'}, issueMatchIds:['backup-drain'], issueFixLabel:'Balanced backup battery draw', doneLabel:'Balanced reserve power', slot:1 },
        { id:'alert-log', label:'Alert Log Checklist', shortDesc:'Report alerts honestly', costResource:'checklistSteps', costAmount:1, envPatch:{cabinLight:'Verified'}, issueMatchIds:['hidden-alert'], issueFixLabel:'Logged cabin alert clearly', doneLabel:'Logged console alert', slot:2 },
        { id:'spare-cell', label:'Fresh Reserve Cell', shortDesc:'Ready backup unit', costResource:'batteryCells', costAmount:1, envPatch:{powerLevel:'Full'}, issueMatchIds:[], issueFixLabel:'Staged fresh backup cell', doneLabel:'Prepared reserve cell', slot:3 }
      ]
    },
    'astronaut-team-activity': {
      archetype: 'space-aero', themeColor: '#8b5cf6', accentColor: '#34d399',
      title: 'Observation Dome Lounge',
      instruction: 'Balance soft games, music, and rest so every crew member feels included and energized.',
      testButtonLabel: 'Preview Crew Hour',
      testPassText: 'Every crewmate smiles—fair turns, gentle music, and cozy rest time!',
      testFailText: 'Add the Soft Toss Ball and Rest Break Timer so everyone joins comfortably.',
      objects: [
        { id:'soft-game', label:'Zero-G Soft Ball', shortDesc:'Inclusive gentle floating game', costResource:'softBalls', costAmount:1, envPatch:{fairness:'Inclusive'}, issueMatchIds:['crew-left-out','morale-split'], issueFixLabel:'Picked game all crew can join', doneLabel:'Set up inclusive game', slot:0 },
        { id:'rest-slot', label:'Cozy Rest Timer', shortDesc:'Respect tired crewmates', costResource:'freeMinutes', costAmount:1, envPatch:{domeVibe:'Rested'}, issueMatchIds:['overtired-crew'], issueFixLabel:'Built in calm rest break', doneLabel:'Added calm rest slot', slot:1 },
        { id:'calm-music', label:'Cheerful Music Mix', shortDesc:'Warm upbeat dome mood', costResource:'musicMinutes', costAmount:1, envPatch:{domeVibe:'Joyful'}, issueMatchIds:['morale-split'], issueFixLabel:'Lifted crew morale kindly', doneLabel:'Queued upbeat music', slot:2 },
        { id:'team-circle', label:'Story Share Window', shortDesc:'Look at Earth together', costResource:'freeMinutes', costAmount:1, envPatch:{fairness:'United'}, issueMatchIds:[], issueFixLabel:'United team in observation dome', doneLabel:'Planned Earth-gazing pause', slot:3 }
      ]
    },
    'scientist-plant-growth': {
      archetype: 'science-discovery', themeColor: '#16a34a', accentColor: '#38bdf8',
      title: 'Fair Sprout Experiment Bench',
      instruction: 'Keep tests fair by changing just one thing, logging notes, and measuring water carefully.',
      testButtonLabel: 'Check Fair Test',
      testPassText: 'Measured water, clear baseline notes, and fair single-variable sprouts ready to grow!',
      testFailText: 'Add the Measured Water Cup and Baseline Chart to keep the experiment fair.',
      objects: [
        { id:'measured-cup', label:'Measured Water Cup', shortDesc:'Prevent soggy overwatering', costResource:'waterCups', costAmount:1, envPatch:{seedlingHealth:'Balanced'}, issueMatchIds:['soggy-pot-b'], issueFixLabel:'Measured gentle water amount', doneLabel:'Measured water fairly', slot:0 },
        { id:'one-var', label:'One-Change Rule Card', shortDesc:'Change only one variable', costResource:'notebookPages', costAmount:1, envPatch:{testFairness:'Controlled'}, issueMatchIds:['two-variables'], issueFixLabel:'Kept test to one variable', doneLabel:'Checked fair variable rule', slot:1 },
        { id:'baseline-log', label:'Day-1 Baseline Chart', shortDesc:'Record starting height first', costResource:'notebookPages', costAmount:1, envPatch:{testFairness:'Logged'}, issueMatchIds:['missing-baseline'], issueFixLabel:'Recorded starting height', doneLabel:'Logged day-1 baseline', slot:2 },
        { id:'sun-label', label:'Sunny Spot Markers', shortDesc:'Keep pots in matched light', costResource:'waterCups', costAmount:1, envPatch:{seedlingHealth:'Thriving'}, issueMatchIds:[], issueFixLabel:'Matched sunlight spacing', doneLabel:'Marked sunny spots', slot:3 }
      ]
    },
    'scientist-safe-materials': {
      archetype: 'science-discovery', themeColor: '#0ea5e9', accentColor: '#a855f7',
      title: 'Material Test Tray',
      instruction: 'Sort swatches neatly, measure equal drops, and log reuse options cleanly.',
      testButtonLabel: 'Run Drop Check',
      testPassText: 'Sorted samples, equal drops, and crisp reuse notes make results reliable!',
      testFailText: 'Add Sorted Sample Labels and Equal Dropper Count before testing materials.',
      objects: [
        { id:'sort-tags', label:'Sample Label Tags', shortDesc:'Keep fabrics separated', costResource:'sampleSquares', costAmount:1, envPatch:{benchTidy:'Labeled'}, issueMatchIds:['mixed-squares'], issueFixLabel:'Labeled every material square', doneLabel:'Sorted material tags', slot:0 },
        { id:'drop-count', label:'Equal Dropper Check', shortDesc:'Same water drops each time', costResource:'dropperCount', costAmount:1, envPatch:{fairDrops:'Exact'}, issueMatchIds:['wrong-material-job'], issueFixLabel:'Tested exact fair water drops', doneLabel:'Measured equal drops', slot:1 },
        { id:'reuse-card', label:'Reuse Notes Sheet', shortDesc:'Check eco-friendly options', costResource:'sampleSquares', costAmount:1, envPatch:{benchTidy:'Complete'}, issueMatchIds:['missing-reuse-data'], issueFixLabel:'Logged helpful reuse facts', doneLabel:'Recorded reuse notes', slot:2 },
        { id:'dry-blotter', label:'Cleanup Blotter', shortDesc:'Wipe tray neat after drops', costResource:'dropperCount', costAmount:1, envPatch:{fairDrops:'Tidy'}, issueMatchIds:[], issueFixLabel:'Tidied lab bench dry', doneLabel:'Staged cleanup blotter', slot:3 }
      ]
    },
    'scientist-environmental-observation': {
      archetype: 'science-discovery', themeColor: '#14b8a6', accentColor: '#fbbf24',
      title: 'Park Weather Station',
      instruction: 'Log sky clues carefully, stand in open breeze, and check sunny vs. shady zones.',
      testButtonLabel: 'Verify Weather Log',
      testPassText: 'Open-air wind ribbon, balanced shade & sun notes, and crisp verified weather data!',
      testFailText: 'Add Open Wind Ribbon and Balanced Site Map for trustworthy observations.',
      objects: [
        { id:'wind-ribbon', label:'Open Wind Ribbon', shortDesc:'Step clear of blocking walls', costResource:'ribbonChecks', costAmount:1, envPatch:{parkZone:'Open Breeze'}, issueMatchIds:['wall-blocked-breeze'], issueFixLabel:'Moved ribbon into open breeze', doneLabel:'Measured open wind', slot:0 },
        { id:'sky-chart', label:'Cloud & Sky Chart', shortDesc:'Record real observed facts', costResource:'chartCards', costAmount:1, envPatch:{weatherLog:'Accurate'}, issueMatchIds:['wrong-weather-guess'], issueFixLabel:'Replaced guess with observation', doneLabel:'Logged sky clues', slot:1 },
        { id:'both-zones', label:'Sun + Shade Check', shortDesc:'Avoid single-spot bias', costResource:'chartCards', costAmount:1, envPatch:{parkZone:'Balanced Zones'}, issueMatchIds:['site-bias-error'], issueFixLabel:'Compared sunny and shady zones', doneLabel:'Checked both park zones', slot:2 },
        { id:'ribbon-tie', label:'Anchor Marker Peg', shortDesc:'Keep ribbon safe from gusts', costResource:'ribbonChecks', costAmount:1, envPatch:{weatherLog:'Complete'}, issueMatchIds:[], issueFixLabel:'Secured wind ribbon neatly', doneLabel:'Anchored station peg', slot:3 }
      ]
    }
  };

  function getConfigForScenario(scenario) {
    if (!scenario) return null;
    if (typeof scenario === 'string') {
      if (CLASSIC_CONFIGS[scenario]) return CLASSIC_CONFIGS[scenario];
      var list = global.CAREER_SCENARIOS || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === scenario && list[i].interactiveConfig) return list[i].interactiveConfig;
      }
      return null;
    }
    if (CLASSIC_CONFIGS[scenario.id]) return CLASSIC_CONFIGS[scenario.id];
    if (scenario.interactiveConfig && Array.isArray(scenario.interactiveConfig.objects)) return scenario.interactiveConfig;
    return null;
  }

  // Draws one of 10 rich layered pastel SVG archetype environments, showing each of the 4
  // scenario-specific toggleable objects clearly appearing/disappearing in real time.
  var SLOT_POSITIONS = [
    { x: 64,  y: 112 },
    { x: 204, y: 112 },
    { x: 344, y: 112 },
    { x: 484, y: 112 }
  ];

  var ARCHETYPE_THEMES = {
    'clinic-room':         { bg:'#EAF8F6', wall:'#FFFDF9', floor:'#D6F0EA', accent:'#7AC8B9', motif:'clinic' },
    'classroom-studio':    { bg:'#F2EEFF', wall:'#FFFDF8', floor:'#E6DDFB', accent:'#9B8AFB', motif:'classroom' },
    'kitchen-bakery':      { bg:'#FFF2E6', wall:'#FFFBF4', floor:'#F8DFC4', accent:'#F59E0B', motif:'kitchen' },
    'safety-plaza':        { bg:'#EAF4FF', wall:'#FFFDF8', floor:'#D6E6F6', accent:'#3B82F6', motif:'plaza' },
    'art-fashion-photo':   { bg:'#FCEEF7', wall:'#FFFDFE', floor:'#F4DCEB', accent:'#EC4899', motif:'studio' },
    'nature-garden-ocean': { bg:'#E5F6EC', wall:'#F0FAFF', floor:'#C6EAD4', accent:'#16A34A', motif:'nature' },
    'building-workshop':   { bg:'#F6EFE4', wall:'#FFFBF2', floor:'#E9D6BE', accent:'#D97706', motif:'workshop' },
    'space-aero':          { bg:'#E6EEFA', wall:'#1E2A4A', floor:'#CBD8EE', accent:'#38BDF8', motif:'space' },
    'tech-lab':            { bg:'#E8F2FC', wall:'#F8FAFF', floor:'#D5E3F5', accent:'#6366F1', motif:'tech' },
    'science-discovery':   { bg:'#E6F7F4', wall:'#F8FEFC', floor:'#CCEBE5', accent:'#0EA5E9', motif:'science' }
  };

  function drawBackdropMotif(motif, accent) {
    if (motif === 'space') {
      return '<circle cx="80" cy="48" r="2.2" fill="#FFF7C2" /><circle cx="150" cy="36" r="1.8" fill="#FFFFFF" />' +
             '<circle cx="490" cy="46" r="2.5" fill="#FFF7C2" /><circle cx="565" cy="38" r="2" fill="#B9E5FC" />' +
             '<circle cx="540" cy="70" r="16" fill="#7DD3FC" fill-opacity="0.35" stroke="#BAE6FD" stroke-width="1.5" />';
    }
    if (motif === 'nature') {
      return '<circle cx="568" cy="54" r="24" fill="#FFE799" fill-opacity="0.85" />' +
             '<path d="M 46 72 Q 66 50 92 60 Q 112 48 134 62 L 134 74 L 46 74 Z" fill="#FFFFFF" fill-opacity="0.9" />' +
             '<path d="M 16 196 Q 160 176 320 192 T 624 188 L 624 218 L 16 218 Z" fill="#B6E3C6" />';
    }
    if (motif === 'clinic') {
      return '<rect x="52" y="42" width="38" height="38" rx="10" fill="#FFFFFF" stroke="#514168" stroke-width="1.8" stroke-opacity="0.22" />' +
             '<rect x="66" y="49" width="10" height="24" rx="3" fill="' + accent + '" />' +
             '<rect x="59" y="56" width="24" height="10" rx="3" fill="' + accent + '" />';
    }
    if (motif === 'kitchen') {
      return '<path d="M 52 50 Q 90 36 128 50 L 128 66 L 52 66 Z" fill="#FFE0B2" stroke="#514168" stroke-width="1.4" stroke-opacity="0.3" />' +
             '<circle cx="556" cy="58" r="18" fill="#FFE799" fill-opacity="0.7" />';
    }
    if (motif === 'classroom') {
      return '<rect x="44" y="40" width="96" height="44" rx="8" fill="#DDF3E8" stroke="#514168" stroke-width="1.8" stroke-opacity="0.35" />' +
             '<line x1="58" y1="54" x2="112" y2="54" stroke="#514168" stroke-width="2" stroke-opacity="0.3" stroke-linecap="round" />';
    }
    return '<rect x="48" y="44" width="82" height="36" rx="10" fill="' + accent + '" fill-opacity="0.16" />' +
           '<circle cx="566" cy="58" r="18" fill="' + accent + '" fill-opacity="0.2" />';
  }

  function renderObjectToken(obj, pos, placed, accent, idx) {
    var colors = ['#FFE799', '#B9E5FC', '#F7C6DF', '#C9EED9'];
    var fill = colors[idx % colors.length];
    var tx = pos.x;
    var ty = pos.y;
    var label = escXml(shortLabel(obj.label, 14));
    if (!placed) {
      return (
        '<g transform="translate(' + tx + ',' + ty + ')">' +
          '<rect x="0" y="0" width="96" height="92" rx="16" fill="#FFFFFF" fill-opacity="0.58" stroke="#514168" stroke-width="1.8" stroke-dasharray="5 5" stroke-opacity="0.55" />' +
          '<circle cx="48" cy="36" r="16" fill="#F1EEF8" stroke="#514168" stroke-width="1.4" stroke-dasharray="4 4" stroke-opacity="0.45" />' +
          '<text x="48" y="41" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="#7D7496">+</text>' +
          '<text x="48" y="72" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10.5" font-weight="700" fill="#6D6483">' + label + '</text>' +
        '</g>'
      );
    }
    var iconSvg = '';
    if (idx === 0) iconSvg = '<rect x="31" y="20" width="34" height="30" rx="8" fill="' + accent + '" stroke="#514168" stroke-width="2" /><path d="M 38 35 L 45 42 L 58 28" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />';
    else if (idx === 1) iconSvg = '<polygon points="48,18 65,48 31,48" fill="' + accent + '" stroke="#514168" stroke-width="2" stroke-linejoin="round" /><circle cx="48" cy="39" r="4" fill="#FFFFFF" />';
    else if (idx === 2) iconSvg = '<circle cx="48" cy="35" r="16" fill="' + accent + '" stroke="#514168" stroke-width="2" /><circle cx="48" cy="35" r="6" fill="#FFFFFF" />';
    else iconSvg = '<path d="M 48 18 L 53 30 L 66 31 L 56 39 L 59 52 L 48 45 L 37 52 L 40 39 L 30 31 L 43 30 Z" fill="' + accent + '" stroke="#514168" stroke-width="2" stroke-linejoin="round" />';

    return (
      '<g class="cq-svg-pop" transform="translate(' + tx + ',' + ty + ')">' +
        '<rect x="0" y="0" width="96" height="92" rx="16" fill="' + fill + '" stroke="#514168" stroke-width="2.4" />' +
        iconSvg +
        '<rect x="8" y="59" width="80" height="24" rx="10" fill="#FFFFFF" fill-opacity="0.92" stroke="#514168" stroke-width="1.3" />' +
        '<text x="48" y="75" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="10.2" font-weight="700" fill="#46375E">' + label + '</text>' +
      '</g>'
    );
  }

  function renderArchetypeSvg(scenario, state) {
    var cfg = getConfigForScenario(scenario);
    if (global.KIDVENTURE_STORY_SCENES && typeof global.KIDVENTURE_STORY_SCENES.renderStorySceneSvg === 'function') {
      var career = (typeof global.getCareerById === 'function' && scenario) ? global.getCareerById(scenario.careerId) : null;
      return global.KIDVENTURE_STORY_SCENES.renderStorySceneSvg(career, scenario, state);
    }
    if (!cfg) return '';
    var archKey = cfg.archetype || scenario.archetype || 'building-workshop';
    var theme = ARCHETYPE_THEMES[archKey] || ARCHETYPE_THEMES['building-workshop'];
    var accent = cfg.accentColor || theme.accent;
    var primary = cfg.themeColor || theme.accent;
    var placedMap = (state && state.placedObjects) || {};
    var objs = cfg.objects || [];
    var placedCount = 0;
    var tokens = objs.slice(0, 4).map(function (obj, idx) {
      var isOn = Boolean(placedMap[obj.id]);
      if (isOn) placedCount++;
      return renderObjectToken(obj, SLOT_POSITIONS[idx], isOn, idx % 2 === 0 ? primary : accent, idx);
    }).join('');

    var test = state && state.lastTestResult;
    var passed = test && test.status === 'pass';
    var wobbling = test && test.status === 'wobble';
    var bannerFill = passed ? '#DDF6E7' : (wobbling ? '#FFEAD7' : '#FFFFFF');
    var bannerText = passed
      ? 'Ready & Tested!'
      : (wobbling ? 'Add One Key Piece & Retest' : (placedCount > 0 ? (placedCount + ' Item' + (placedCount === 1 ? '' : 's') + ' Placed') : 'Tap Items Below to Set Up'));
    var animClass = passed ? 'cq-int-svg cq-svg-pass' : (wobbling ? 'cq-int-svg cq-svg-wobble' : 'cq-int-svg');
    var headerTextColor = theme.motif === 'space' ? '#FFFFFF' : '#514168';

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 264" role="img" aria-label="' + escXml(cfg.title || scenario.title || 'Interactive workbench') + '" class="' + animClass + '">' +
        '<rect x="0" y="0" width="640" height="264" rx="22" fill="' + theme.bg + '" />' +
        '<rect x="16" y="16" width="608" height="232" rx="18" fill="' + theme.wall + '" stroke="#514168" stroke-width="2" stroke-opacity="0.14" />' +
        drawBackdropMotif(theme.motif, accent) +
        '<rect x="16" y="184" width="608" height="64" rx="0" fill="' + theme.floor + '" />' +
        '<rect x="16" y="184" width="608" height="4" fill="#514168" fill-opacity="0.14" />' +
        // Status banner at top center
        '<rect x="184" y="28" width="272" height="32" rx="16" fill="' + bannerFill + '" stroke="#514168" stroke-width="1.8" />' +
        '<text x="320" y="49" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="#46375E">' + escXml(bannerText) + '</text>' +
        '<text x="320" y="88" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="' + headerTextColor + '">' + escXml(shortLabel(cfg.title || scenario.title, 42)) + '</text>' +
        // Workbench shelf line
        '<line x1="48" y1="208" x2="592" y2="208" stroke="#514168" stroke-width="3" stroke-opacity="0.18" stroke-linecap="round" />' +
        tokens +
        '<text x="320" y="232" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11.5" font-weight="700" fill="#514168">' +
          escXml(placedCount === 0 ? 'Use the buttons below to build your setup!' : (passed ? 'Great teamwork — everything passed cleanly!' : 'Press the Test button below to try your setup.')) +
        '</text>' +
      '</svg>'
    );
  }

  function runArchetypeTest(cfg, state) {
    if (!cfg) return null;
    var placedMap = (state && state.placedObjects) || {};
    var objs = cfg.objects || [];
    var totalPlaced = 0;
    var matchedKey = false;
    objs.forEach(function (o) {
      if (placedMap[o.id]) {
        totalPlaced++;
        if (Array.isArray(o.issueMatchIds) && o.issueMatchIds.length > 0) matchedKey = true;
      }
    });
    if (matchedKey || totalPlaced >= 2) {
      return {
        status: 'pass',
        headline: 'Setup passed beautifully!',
        detail: cfg.testPassText || 'Every chosen tool worked smoothly together!'
      };
    }
    return {
      status: 'wobble',
      headline: 'Almost ready — add one key helper!',
      detail: cfg.testFailText || 'Tap one or two highlighted pieces below, then test again.'
    };
  }

  global.KIDVENTURE_SCENE_ARCHETYPES = {
    CLASSIC_CONFIGS: CLASSIC_CONFIGS,
    ARCHETYPE_KEYS: Object.keys(ARCHETYPE_THEMES),
    getConfigForScenario: getConfigForScenario,
    renderArchetypeSvg: renderArchetypeSvg,
    runArchetypeTest: runArchetypeTest
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 5: Interactive Scenes
// ---------------------------------------------------------------------
// Kidventure Career Quest — Phase 3 Interactive Illustrated Environments
// Prioritizes all 3 Engineer scenarios with accessible click/tap/keyboard component toggles
// that immediately update layered pastel SVG scenes AND continuous fictional world state.
// Designed as a reusable registry so Doctor, Astronaut, and Scientist scenes can plug in later.

(function (global) {
  function escXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Defines interactive objects for each scenario (no decorative fake buttons!)
  var SCENE_DEFINITIONS = {
    'engineer-model-bridge': {
      title: 'Interactive Model Bridge Bench',
      subtitle: 'Tap or press Enter on parts to add or remove them, then run a gentle Light Cart Test.',
      testButtonLabel: 'Run Light Cart Test',
      testType: 'cart',
      objects: [
        {
          id: 'triangle-truss',
          label: 'Triangle Truss',
          shortDesc: 'Locks the center span flat against weight',
          costResource: 'woodSupports',
          costAmount: 1,
          envPatch: { bridgeStability: 'Braced & Strong' },
          issueMatchIds: ['bridge-dip', 'peeled-seam'],
          issueFixLabel: 'Added triangle truss to steady the middle span',
          doneLabel: 'Placed Triangle Truss on the bridge model'
        },
        {
          id: 'paper-arch',
          label: 'Folded Paper Arch',
          shortDesc: 'Spreads gentle weight smoothly underneath',
          costResource: 'tapeStrips',
          costAmount: 1,
          envPatch: { bridgeStability: 'Arch Supported' },
          issueMatchIds: ['bridge-dip', 'no-spare-supports'],
          issueFixLabel: 'Added folded paper arch to support the deck',
          doneLabel: 'Added Folded Paper Arch under the deck'
        },
        {
          id: 'gentle-ramp',
          label: 'Gentle Ramp Extension',
          shortDesc: 'Softens both ends for strollers and wheelchairs',
          costResource: 'woodSupports',
          costAmount: 1,
          envPatch: { walkwayClear: 'Accessible' },
          issueMatchIds: ['steep-ramps'],
          issueFixLabel: 'Extended gentle approach ramps for wheeled users',
          doneLabel: 'Extended Gentle Approach Ramps'
        },
        {
          id: 'side-guardrail',
          label: 'Side Guardrail',
          shortDesc: 'Guides toy carts cleanly along the bridge edge',
          costResource: 'tapeStrips',
          costAmount: 1,
          envPatch: { walkwayClear: 'Guided & Safe' },
          issueMatchIds: ['peeled-seam'],
          issueFixLabel: 'Secured side guardrail to guide crossing carts',
          doneLabel: 'Snapped Side Guardrails onto the edges'
        }
      ]
    },

    'engineer-accessible-playground': {
      title: 'Interactive Park Layout Table',
      subtitle: 'Build a welcoming playground where every friend can roll, play, and rest together.',
      testButtonLabel: 'Roll Test Marker',
      testType: 'park-roll',
      objects: [
        {
          id: 'smooth-path',
          label: 'Smooth Path Tiles',
          shortDesc: 'Replaces bumpy gravel with flat rolling tiles',
          costResource: 'pathTiles',
          costAmount: 1,
          envPatch: { parkAccess: 'Smooth & Open' },
          issueMatchIds: ['bumpy-gate', 'music-cutoff'],
          issueFixLabel: 'Swapped bumpy gate for smooth rolling path tiles',
          doneLabel: 'Laid Smooth Path Tiles through the park'
        },
        {
          id: 'shade-canopy',
          label: 'Shade Canopy',
          shortDesc: 'Adds cool pastel shade above the rest bench',
          costResource: 'shadePanels',
          costAmount: 1,
          envPatch: { playZones: 'Shaded & Cozy' },
          issueMatchIds: ['no-quiet-zone'],
          issueFixLabel: 'Placed cool shade canopy over the rest spot',
          doneLabel: 'Raised a pastel Shade Canopy'
        },
        {
          id: 'music-panel',
          label: 'Reachable Music Panel',
          shortDesc: 'Colorful chimes easy to play sitting or standing',
          costResource: 'pathTiles',
          costAmount: 1,
          envPatch: { playZones: 'Inclusive Fun' },
          issueMatchIds: ['music-cutoff'],
          issueFixLabel: 'Connected reachable music panel for everyone',
          doneLabel: 'Added Reachable Music Panel'
        },
        {
          id: 'quiet-nook',
          label: 'Quiet Sensory Nook',
          shortDesc: 'Soft bush corner for calm breaks away from noise',
          costResource: 'shadePanels',
          costAmount: 1,
          envPatch: { playZones: 'Active + Calm' },
          issueMatchIds: ['no-quiet-zone'],
          issueFixLabel: 'Created calm sensory nook with soft greenery',
          doneLabel: 'Built Quiet Sensory Nook'
        }
      ]
    },

    'engineer-neighborhood-drainage': {
      title: 'Interactive Rainy-Day Tray Model',
      subtitle: 'Clear leaves and guide pretend rain downhill into thirsty garden planters.',
      testButtonLabel: 'Gentle Splash Test',
      testType: 'splash',
      objects: [
        {
          id: 'clear-leaves',
          label: 'Clear Leaf Debris',
          shortDesc: 'Opens the blocked drain groove along the step',
          costResource: null,
          costAmount: 0,
          envPatch: { rainFlow: 'Unblocked' },
          issueMatchIds: ['trapped-puddle'],
          issueFixLabel: 'Cleared leaves so pretend rain can move freely',
          doneLabel: 'Cleared Leaf Debris from the drain groove'
        },
        {
          id: 'pebble-channel',
          label: 'Pebble Flow Channel',
          shortDesc: 'Guides downhill runoff smoothly away from sneakers',
          costResource: 'pebbleBags',
          costAmount: 1,
          envPatch: { rainFlow: 'Guided', sidewalkDryness: 'Draining' },
          issueMatchIds: ['trapped-puddle', 'corner-overflow'],
          issueFixLabel: 'Built pebble channel to guide water safely downhill',
          doneLabel: 'Laid Pebble Flow Channel downhill'
        },
        {
          id: 'rain-planter',
          label: 'Downhill Rain Planter',
          shortDesc: 'Sponge-soil flowers soak up puddles naturally',
          costResource: 'rainPlanters',
          costAmount: 1,
          envPatch: { sidewalkDryness: 'Dry & Tidy', rainFlow: 'Absorbing' },
          issueMatchIds: ['uphill-miss', 'corner-overflow'],
          issueFixLabel: 'Placed soaking rain planter at the downhill low spot',
          doneLabel: 'Placed Downhill Rain Planter'
        },
        {
          id: 'leaf-guard',
          label: 'Leaf Guard Screen',
          shortDesc: 'Keeps autumn leaves out of the drain groove',
          costResource: 'pebbleBags',
          costAmount: 1,
          envPatch: { rainFlow: 'Protected' },
          issueMatchIds: [],
          issueFixLabel: 'Added leaf guard screen for easy seasonal upkeep',
          doneLabel: 'Snapped Leaf Guard Screen over the groove'
        }
      ]
    }
  };

  function resolveDef(scenarioOrId) {
    var id = (typeof scenarioOrId === 'string') ? scenarioOrId : (scenarioOrId && scenarioOrId.id);
    if (id && SCENE_DEFINITIONS[id]) return SCENE_DEFINITIONS[id];
    var arch = global.KIDVENTURE_SCENE_ARCHETYPES;
    if (arch && typeof arch.getConfigForScenario === 'function') {
      var cfg = arch.getConfigForScenario(scenarioOrId);
      if (cfg) return cfg;
    }
    return null;
  }

  function hasInteractiveScene(scenarioOrId) {
    return !!resolveDef(scenarioOrId);
  }

  function getSceneDefinition(scenarioOrId) {
    return resolveDef(scenarioOrId);
  }

  function getObjectDefinitions(scenarioOrId) {
    var def = resolveDef(scenarioOrId);
    return def && Array.isArray(def.objects) ? def.objects : [];
  }

  function hasPlaced(state, objectId) {
    return !!(state && state.placedObjects && state.placedObjects[objectId]);
  }

  function evaluateBridgeTest(state) {
    var hasTruss = hasPlaced(state, 'triangle-truss');
    var hasArch = hasPlaced(state, 'paper-arch');
    var hasRamp = hasPlaced(state, 'gentle-ramp');
    var hasRail = hasPlaced(state, 'side-guardrail');
    if (hasTruss || hasArch) {
      return {
        status: 'pass',
        headline: 'Cart glided smoothly across!',
        detail: (hasRamp ? 'Gentle ramps let wheels roll right up' : 'The center span stayed flat and strong') +
          (hasRail ? ', guided neatly by the side guardrail!' : '!')
      };
    }
    return {
      status: 'wobble',
      headline: 'The bridge dipped slightly in the middle!',
      detail: 'Try adding a Triangle Truss or Folded Paper Arch underneath, then test again.'
    };
  }

  function evaluateParkTest(state) {
    var hasPath = hasPlaced(state, 'smooth-path');
    var hasShade = hasPlaced(state, 'shade-canopy');
    var hasMusic = hasPlaced(state, 'music-panel');
    var hasNook = hasPlaced(state, 'quiet-nook');
    if (hasPath) {
      var extras = [];
      if (hasShade) extras.push('cool shade');
      if (hasMusic) extras.push('reachable music');
      if (hasNook) extras.push('calm nook');
      return {
        status: 'pass',
        headline: 'Wheels rolled right through the park gate!',
        detail: extras.length
          ? 'Friends also enjoyed ' + extras.join(' and ') + '!'
          : 'Try adding a Shade Canopy or Reachable Music Panel to make it even cozier!'
      };
    }
    return {
      status: 'wobble',
      headline: 'The rolling marker bumped at the gravel gate!',
      detail: 'Tap Smooth Path Tiles to create a flat entrance for everyone.'
    };
  }

  function evaluateDrainageTest(state) {
    var cleared = hasPlaced(state, 'clear-leaves');
    var channel = hasPlaced(state, 'pebble-channel');
    var planter = hasPlaced(state, 'rain-planter');
    if (cleared && (channel || planter)) {
      return {
        status: 'pass',
        headline: 'Rainwater flowed cleanly to the garden!',
        detail: 'The sidewalk stayed dry while the thirsty flowers soaked up the gentle splash!'
      };
    }
    if (cleared) {
      return {
        status: 'partial',
        headline: 'Water started moving—still a small puddle!',
        detail: 'Add a Pebble Flow Channel or Downhill Rain Planter to catch the extra splash.'
      };
    }
    return {
      status: 'wobble',
      headline: 'Leaves slowed the drain and a puddle pooled!',
      detail: 'Try tapping Clear Leaf Debris first, then guide water into a planter.'
    };
  }

  function runSceneTest(scenarioId, state) {
    if (scenarioId === 'engineer-model-bridge') return evaluateBridgeTest(state);
    if (scenarioId === 'engineer-accessible-playground') return evaluateParkTest(state);
    if (scenarioId === 'engineer-neighborhood-drainage') return evaluateDrainageTest(state);
    var arch = global.KIDVENTURE_SCENE_ARCHETYPES;
    if (arch) {
      var cfg = arch.getConfigForScenario(scenarioId);
      if (cfg) return arch.runArchetypeTest(cfg, state);
    }
    return null;
  }

  // Updates worldState.placedObjects, resources, environmentStates, responsibilities, and validated issue resolution
  function applyObjectToggle(state, objectId, scenario) {
    if (!state || !scenario) return { ok: false, error: 'Scene not ready.' };
    var def = resolveDef(scenario);
    if (!def) return { ok: false, error: 'No interactive scene for this scenario.' };

    var obj = null;
    for (var i = 0; i < def.objects.length; i++) {
      if (def.objects[i].id === objectId) obj = def.objects[i];
    }
    if (!obj) return { ok: false, error: 'Component not found.' };

    var nextState = JSON.parse(JSON.stringify(state));
    if (!nextState.placedObjects) nextState.placedObjects = {};
    if (!nextState.objectActions) nextState.objectActions = [];

    var alreadyPlaced = !!nextState.placedObjects[objectId];
    var message = '';

    if (alreadyPlaced) {
      // Remove object & refund fictional supply
      delete nextState.placedObjects[objectId];
      if (obj.costResource && obj.costAmount > 0) {
        var curRefund = typeof nextState.resources[obj.costResource] === 'number'
          ? nextState.resources[obj.costResource] : 0;
        nextState.resources[obj.costResource] = curRefund + obj.costAmount;
      }
      nextState.objectActions.push({ action: 'remove', objectId: objectId });
      nextState.lastTestResult = null;
      message = 'Removed ' + obj.label + ' and placed it back in the workshop tray.';
      return { ok: true, state: nextState, message: message, placed: false };
    }

    // Adding object: check supply count only when costResource is used
    if (obj.costResource && obj.costAmount > 0) {
      var available = typeof nextState.resources[obj.costResource] === 'number'
        ? nextState.resources[obj.costResource] : 0;
      if (available < obj.costAmount) {
        return {
          ok: false,
          error: 'All ' + obj.costResource.replace(/([A-Z])/g, ' $1').toLowerCase() + ' are currently on the model! Tap another placed piece to swap it out.'
        };
      }
      nextState.resources[obj.costResource] = available - obj.costAmount;
    }

    nextState.placedObjects[objectId] = true;
    nextState.objectActions.push({ action: 'add', objectId: objectId });

    // Apply validated environment state patch
    if (obj.envPatch) {
      var eKeys = Object.keys(obj.envPatch);
      for (var k = 0; k < eKeys.length; k++) {
        nextState.environmentStates[eKeys[k]] = obj.envPatch[eKeys[k]];
      }
    }

    // Track responsibility once
    if (obj.doneLabel && nextState.completedResponsibilities.indexOf(obj.doneLabel) === -1) {
      nextState.completedResponsibilities.push(obj.doneLabel);
    }

    // Resolve ONLY matching open issues when the object truly addresses them
    var resolvedAny = false;
    if (Array.isArray(obj.issueMatchIds) && obj.issueMatchIds.length > 0 && nextState.unresolvedProblems.length > 0) {
      var remaining = [];
      for (var u = 0; u < nextState.unresolvedProblems.length; u++) {
        var prob = nextState.unresolvedProblems[u];
        if (obj.issueMatchIds.indexOf(prob.id) !== -1) {
          nextState.repairedIssues.push(prob.label + ' — ' + obj.issueFixLabel);
          resolvedAny = true;
        } else {
          remaining.push(prob);
        }
      }
      nextState.unresolvedProblems = remaining;
      if (resolvedAny) {
        nextState.characterStates.mentorPose = 'celebrating';
        nextState.characterStates.mentorExpression = 'proud';
      }
    }

    nextState.lastTestResult = null;
    message = resolvedAny
      ? obj.label + ' added — that fixed an earlier problem on the model!'
      : 'Added ' + obj.label + ' to the scene!';
    return { ok: true, state: nextState, message: message, placed: true, resolvedIssue: resolvedAny };
  }

  // ======================== LAYERED PASTEL SVG RENDERERS ========================

  function renderBridgeSvg(state) {
    var truss = hasPlaced(state, 'triangle-truss');
    var arch = hasPlaced(state, 'paper-arch');
    var ramp = hasPlaced(state, 'gentle-ramp');
    var rail = hasPlaced(state, 'side-guardrail');
    var test = state && state.lastTestResult;
    var wobbling = test && test.status === 'wobble';
    var passed = test && test.status === 'pass';

    var deckPath = wobbling
      ? 'M 145 148 Q 320 176 495 148 L 495 162 Q 320 190 145 162 Z'
      : 'M 145 148 L 495 148 L 495 162 L 145 162 Z';

    var cartX = passed ? 415 : (wobbling ? 290 : 172);
    var cartY = wobbling ? 140 : 120;

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="Interactive model bridge over a pretend pastel stream" class="cq-int-svg">' +
        // Workshop sky backdrop & pegboard dots
        '<rect x="0" y="0" width="640" height="280" rx="22" fill="#EAF6FE" />' +
        '<rect x="16" y="16" width="608" height="248" rx="18" fill="#FFF9EF" stroke="#514168" stroke-width="2" stroke-opacity="0.14" />' +
        '<circle cx="96" cy="54" r="22" fill="#FFE799" fill-opacity="0.55" />' +
        '<path d="M 46 66 Q 58 50 76 58 Q 88 46 106 58 Q 118 58 118 68 L 46 68 Z" fill="#FFFFFF" stroke="#514168" stroke-width="1.8" stroke-opacity="0.22" />' +
        // Stream water under bridge
        '<path d="M 150 220 Q 225 208 320 220 T 490 220 L 490 264 L 150 264 Z" fill="#A6DFF5" />' +
        '<path d="M 178 234 Q 214 226 250 234 T 322 234 T 394 234 T 462 234" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />' +
        '<path d="M 210 248 Q 250 242 290 248 T 370 248 T 430 248" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.8" />' +
        // Left & right grassy banks
        '<path d="M 16 148 L 155 148 Q 178 156 172 264 L 16 264 Z" fill="#C9EED9" stroke="#514168" stroke-width="2.2" />' +
        '<path d="M 485 148 L 624 148 L 624 264 L 468 264 Q 462 156 485 148 Z" fill="#C9EED9" stroke="#514168" stroke-width="2.2" />' +
        // Wooden abutments
        '<rect x="132" y="148" width="26" height="58" rx="6" fill="#EBD0B3" stroke="#514168" stroke-width="2.2" />' +
        '<rect x="482" y="148" width="26" height="58" rx="6" fill="#EBD0B3" stroke="#514168" stroke-width="2.2" />' +
        // Optional Gentle Ramp Extensions
        (ramp
          ? '<g aria-label="Gentle ramp extensions">' +
              '<polygon points="44,162 145,148 145,162" fill="#FFE799" stroke="#514168" stroke-width="2.2" stroke-linejoin="round" />' +
              '<polygon points="495,148 596,162 495,162" fill="#FFE799" stroke="#514168" stroke-width="2.2" stroke-linejoin="round" />' +
              '<line x1="78" y1="158" x2="132" y2="150" stroke="#514168" stroke-width="1.6" stroke-dasharray="5 5" />' +
              '<line x1="508" y1="150" x2="562" y2="158" stroke="#514168" stroke-width="1.6" stroke-dasharray="5 5" />' +
            '</g>'
          : '<g>' +
              '<rect x="116" y="148" width="18" height="14" rx="3" fill="#F8C6B4" stroke="#514168" stroke-width="1.8" />' +
              '<rect x="506" y="148" width="18" height="14" rx="3" fill="#F8C6B4" stroke="#514168" stroke-width="1.8" />' +
            '</g>') +
        // Optional Folded Paper Arch under deck
        (arch
          ? '<g aria-label="Folded paper arch support">' +
              '<path d="M 158 206 Q 320 112 482 206 L 464 214 Q 320 132 176 214 Z" fill="#F5E5FF" stroke="#514168" stroke-width="2.4" stroke-linejoin="round" />' +
              '<path d="M 218 182 L 218 162 M 320 162 L 320 148 M 422 182 L 422 162" stroke="#514168" stroke-width="2" />' +
            '</g>'
          : '') +
        // Optional Triangle Truss over & under span
        (truss
          ? '<g aria-label="Triangle truss reinforcement">' +
              '<polygon points="158,148 212,102 266,148" fill="none" stroke="#514168" stroke-width="3.2" stroke-linejoin="round" />' +
              '<polygon points="212,102 266,148 320,102" fill="none" stroke="#514168" stroke-width="3.2" stroke-linejoin="round" />' +
              '<polygon points="266,148 320,102 374,148" fill="none" stroke="#514168" stroke-width="3.2" stroke-linejoin="round" />' +
              '<polygon points="320,102 374,148 428,102" fill="none" stroke="#514168" stroke-width="3.2" stroke-linejoin="round" />' +
              '<polygon points="374,148 428,102 482,148" fill="none" stroke="#514168" stroke-width="3.2" stroke-linejoin="round" />' +
              '<line x1="212" y1="102" x2="428" y2="102" stroke="#7AC8B9" stroke-width="5" stroke-linecap="round" />' +
              '<line x1="212" y1="102" x2="428" y2="102" stroke="#514168" stroke-width="2" stroke-linecap="round" />' +
              '<circle cx="212" cy="102" r="4.5" fill="#FFE799" stroke="#514168" stroke-width="1.8" />' +
              '<circle cx="320" cy="102" r="4.5" fill="#FFE799" stroke="#514168" stroke-width="1.8" />' +
              '<circle cx="428" cy="102" r="4.5" fill="#FFE799" stroke="#514168" stroke-width="1.8" />' +
            '</g>'
          : '') +
        // Bridge Deck
        '<path d="' + deckPath + '" fill="#F8D8B0" stroke="#514168" stroke-width="2.6" stroke-linejoin="round" />' +
        // Optional Side Guardrail
        (rail
          ? '<g aria-label="Side guardrail">' +
              '<line x1="150" y1="132" x2="490" y2="132" stroke="#FFBEAE" stroke-width="5" stroke-linecap="round" />' +
              '<line x1="150" y1="132" x2="490" y2="132" stroke="#514168" stroke-width="1.8" stroke-linecap="round" />' +
              '<line x1="168" y1="132" x2="168" y2="148" stroke="#514168" stroke-width="2.4" />' +
              '<line x1="244" y1="132" x2="244" y2="148" stroke="#514168" stroke-width="2.4" />' +
              '<line x1="320" y1="132" x2="320" y2="148" stroke="#514168" stroke-width="2.4" />' +
              '<line x1="396" y1="132" x2="396" y2="148" stroke="#514168" stroke-width="2.4" />' +
              '<line x1="472" y1="132" x2="472" y2="148" stroke="#514168" stroke-width="2.4" />' +
            '</g>'
          : '') +
        // Toy Test Cart
        '<g transform="translate(' + cartX + ',' + cartY + ')">' +
          '<rect x="0" y="6" width="54" height="18" rx="7" fill="#FFAB9B" stroke="#514168" stroke-width="2.2" />' +
          '<rect x="10" y="-4" width="22" height="11" rx="4" fill="#B9E5FC" stroke="#514168" stroke-width="2" />' +
          '<circle cx="13" cy="24" r="6" fill="#FFE799" stroke="#514168" stroke-width="2.2" />' +
          '<circle cx="41" cy="24" r="6" fill="#FFE799" stroke="#514168" stroke-width="2.2" />' +
        '</g>' +
        // Friendly engineering teammate on right side
        '<g class="cq-scene-person" transform="translate(556,148) scale(0.84)">' +
          '<rect x="-12" y="54" width="10" height="30" rx="5" fill="#6F86A8" stroke="#514168" stroke-width="2.1"/>' +
          '<rect x="2" y="54" width="10" height="30" rx="5" fill="#6F86A8" stroke="#514168" stroke-width="2.1"/>' +
          '<path d="M-20 60 C-20 30 -14 18 0 18 C14 18 20 30 20 60 Z" fill="#A4E0CA" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
          '<circle cx="0" cy="0" r="16" fill="#E9B996" stroke="#514168" stroke-width="2.1"/>' +
          '<circle cx="-5" cy="-1" r="2" fill="#514168"/><circle cx="5" cy="-1" r="2" fill="#514168"/>' +
          '<path d="M-5 5 Q0 10 5 5" fill="none" stroke="#514168" stroke-width="1.9" stroke-linecap="round"/>' +
          '<path d="M-18 -5 A18 16 0 0 1 18 -5 Z" fill="#FFE799" stroke="#514168" stroke-width="2.1"/>' +
          '<rect x="-22" y="-7" width="44" height="6" rx="3" fill="#F7C97E" stroke="#514168" stroke-width="1.8"/>' +
        '</g>' +
        // Subtle status ribbon inside SVG
        '<rect x="210" y="28" width="220" height="30" rx="15" fill="' + (passed ? '#DDF6E7' : (wobbling ? '#FFEAD7' : '#FFFFFF')) + '" stroke="#514168" stroke-width="1.8" />' +
        '<text x="320" y="48" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="#514168">' +
          escXml(passed ? 'Smooth & Sturdy!' : (wobbling ? 'Needs Middle Support' : (truss || arch ? 'Reinforced — Ready to Test' : 'Tap Parts to Strengthen'))) +
        '</text>' +
      '</svg>'
    );
  }

  function renderPlaygroundSvg(state) {
    var hasPath = hasPlaced(state, 'smooth-path');
    var hasShade = hasPlaced(state, 'shade-canopy');
    var hasMusic = hasPlaced(state, 'music-panel');
    var hasNook = hasPlaced(state, 'quiet-nook');
    var test = state && state.lastTestResult;
    var passed = test && test.status === 'pass';

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="Interactive accessible playground layout model" class="cq-int-svg">' +
        '<rect x="0" y="0" width="640" height="280" rx="22" fill="#E3F5E9" />' +
        '<rect x="16" y="16" width="608" height="248" rx="18" fill="#E8F9EE" stroke="#514168" stroke-width="2" stroke-opacity="0.14" />' +
        // Soft park lawn curves
        '<ellipse cx="180" cy="190" rx="125" ry="54" fill="#D5F1DD" />' +
        '<ellipse cx="470" cy="160" rx="120" ry="62" fill="#D5F1DD" />' +
        // Entrance gate at left
        '<rect x="34" y="108" width="14" height="66" rx="5" fill="#EBD0B3" stroke="#514168" stroke-width="2" />' +
        '<rect x="34" y="182" width="14" height="16" rx="5" fill="#EBD0B3" stroke="#514168" stroke-width="2" />' +
        '<text x="46" y="96" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="#514168">Gate</text>' +
        // Path surface (smooth tiles vs bumpy gravel)
        (hasPath
          ? '<g aria-label="Smooth accessible path loop">' +
              '<path d="M 48 156 L 340 156 Q 430 156 460 118 L 540 118" fill="none" stroke="#FFEFC6" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" />' +
              '<path d="M 48 156 L 340 156 Q 430 156 460 118 L 540 118" fill="none" stroke="#514168" stroke-width="2.2" stroke-dasharray="14 14" stroke-linecap="round" />' +
              '<path d="M 285 156 L 285 212" fill="none" stroke="#FFEFC6" stroke-width="26" stroke-linecap="round" />' +
            '</g>'
          : '<g aria-label="Bumpy gravel entrance">' +
              '<rect x="48" y="138" width="150" height="36" rx="12" fill="#E6DAD0" stroke="#514168" stroke-width="1.8" stroke-dasharray="4 4" />' +
              '<circle cx="74" cy="150" r="5" fill="#C4B4A7" /><circle cx="98" cy="162" r="4" fill="#B5A397" />' +
              '<circle cx="122" cy="148" r="5" fill="#C4B4A7" /><circle cx="148" cy="160" r="5" fill="#B5A397" />' +
              '<circle cx="172" cy="150" r="4" fill="#C4B4A7" />' +
            '</g>') +
        // Swings (upper left)
        '<g transform="translate(150,48)">' +
          '<line x1="0" y1="62" x2="20" y2="8" stroke="#514168" stroke-width="3" stroke-linecap="round" />' +
          '<line x1="92" y1="62" x2="72" y2="8" stroke="#514168" stroke-width="3" stroke-linecap="round" />' +
          '<line x1="18" y1="8" x2="74" y2="8" stroke="#514168" stroke-width="4" stroke-linecap="round" />' +
          '<line x1="34" y1="8" x2="34" y2="46" stroke="#514168" stroke-width="1.8" />' +
          '<line x1="58" y1="8" x2="58" y2="46" stroke="#514168" stroke-width="1.8" />' +
          '<rect x="26" y="45" width="40" height="7" rx="3" fill="#FFBEAE" stroke="#514168" stroke-width="1.8" />' +
        '</g>' +
        // Bench (bottom center)
        '<g transform="translate(244,210)">' +
          '<rect x="0" y="0" width="84" height="22" rx="7" fill="#EBD0B3" stroke="#514168" stroke-width="2.2" />' +
          '<line x1="14" y1="22" x2="14" y2="34" stroke="#514168" stroke-width="2.4" />' +
          '<line x1="70" y1="22" x2="70" y2="34" stroke="#514168" stroke-width="2.4" />' +
        '</g>' +
        // Optional Shade Canopy over bench
        (hasShade
          ? '<g aria-label="Shade canopy">' +
              '<path d="M 220 202 Q 286 154 352 202 Z" fill="#C9E9FA" stroke="#514168" stroke-width="2.4" stroke-linejoin="round" />' +
              '<line x1="234" y1="200" x2="234" y2="236" stroke="#514168" stroke-width="2.4" />' +
              '<line x1="338" y1="200" x2="338" y2="236" stroke="#514168" stroke-width="2.4" />' +
            '</g>'
          : '') +
        // Optional Reachable Music Panel (upper right)
        (hasMusic
          ? '<g transform="translate(486,62)" aria-label="Reachable music panel">' +
              '<rect x="0" y="0" width="76" height="54" rx="12" fill="#FFF2B8" stroke="#514168" stroke-width="2.2" />' +
              '<rect x="12" y="12" width="10" height="30" rx="4" fill="#FFAB9B" stroke="#514168" stroke-width="1.6" />' +
              '<rect x="27" y="16" width="10" height="26" rx="4" fill="#9EDBD6" stroke="#514168" stroke-width="1.6" />' +
              '<rect x="42" y="10" width="10" height="32" rx="4" fill="#D5BEFF" stroke="#514168" stroke-width="1.6" />' +
              '<rect x="57" y="18" width="10" height="24" rx="4" fill="#A6E0C5" stroke="#514168" stroke-width="1.6" />' +
            '</g>'
          : '<g transform="translate(486,68)">' +
              '<rect x="0" y="0" width="76" height="44" rx="12" fill="#FFFFFF" fill-opacity="0.7" stroke="#514168" stroke-width="1.6" stroke-dasharray="5 5" />' +
              '<text x="38" y="26" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11" font-weight="800" fill="#625F70">Music Spot</text>' +
            '</g>') +
        // Optional Quiet Sensory Nook (bottom right)
        (hasNook
          ? '<g transform="translate(466,184)" aria-label="Quiet sensory nook">' +
              '<circle cx="18" cy="36" r="24" fill="#9ED7BE" stroke="#514168" stroke-width="2" />' +
              '<circle cx="96" cy="36" r="24" fill="#9ED7BE" stroke="#514168" stroke-width="2" />' +
              '<rect x="28" y="24" width="58" height="26" rx="12" fill="#F0E2FF" stroke="#514168" stroke-width="2.2" />' +
              '<text x="57" y="41" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="11" font-weight="700" fill="#514168">Calm</text>' +
            '</g>'
          : '') +
        // Friendly Rolling Marker
        '<g transform="translate(' + (passed ? 344 : 84) + ',142)">' +
          '<circle cx="14" cy="14" r="13" fill="#FFE799" stroke="#514168" stroke-width="2.4" />' +
          '<circle cx="10" cy="12" r="2" fill="#514168" />' +
          '<circle cx="18" cy="12" r="2" fill="#514168" />' +
          '<path d="M 9 18 Q 14 22 19 18" fill="none" stroke="#514168" stroke-width="1.8" stroke-linecap="round" />' +
        '</g>' +
        // Friendly engineering teammate on right side
        '<g class="cq-scene-person" transform="translate(560,118) scale(0.8)">' +
          '<rect x="-12" y="54" width="10" height="30" rx="5" fill="#6F86A8" stroke="#514168" stroke-width="2.1"/>' +
          '<rect x="2" y="54" width="10" height="30" rx="5" fill="#6F86A8" stroke="#514168" stroke-width="2.1"/>' +
          '<path d="M-20 60 C-20 30 -14 18 0 18 C14 18 20 30 20 60 Z" fill="#A4E0CA" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
          '<circle cx="0" cy="0" r="16" fill="#C98E6B" stroke="#514168" stroke-width="2.1"/>' +
          '<circle cx="-5" cy="-1" r="2" fill="#514168"/><circle cx="5" cy="-1" r="2" fill="#514168"/>' +
          '<path d="M-5 5 Q0 10 5 5" fill="none" stroke="#514168" stroke-width="1.9" stroke-linecap="round"/>' +
          '<path d="M-18 -5 A18 16 0 0 1 18 -5 Z" fill="#FFE799" stroke="#514168" stroke-width="2.1"/>' +
          '<rect x="-22" y="-7" width="44" height="6" rx="3" fill="#F7C97E" stroke="#514168" stroke-width="1.8"/>' +
        '</g>' +
        // Status banner
        '<rect x="210" y="26" width="220" height="28" rx="14" fill="' + (hasPath ? '#DDF6E7' : '#FFFFFF') + '" stroke="#514168" stroke-width="1.8" />' +
        '<text x="320" y="44" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12.5" font-weight="700" fill="#514168">' +
          escXml(hasPath ? 'Smooth Access Enabled!' : 'Gate Needs Smooth Tiles') +
        '</text>' +
      '</svg>'
    );
  }

  function renderDrainageSvg(state) {
    var cleared = hasPlaced(state, 'clear-leaves');
    var channel = hasPlaced(state, 'pebble-channel');
    var planter = hasPlaced(state, 'rain-planter');
    var guard = hasPlaced(state, 'leaf-guard');
    var test = state && state.lastTestResult;
    var splashTested = !!test;
    var happyFlow = cleared && (channel || planter);

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="Interactive neighborhood rain drainage tray model" class="cq-int-svg">' +
        '<rect x="0" y="0" width="640" height="280" rx="22" fill="#EAF6FE" />' +
        '<rect x="16" y="16" width="608" height="248" rx="18" fill="#F9FCFF" stroke="#514168" stroke-width="2" stroke-opacity="0.14" />' +
        // Soft rain clouds above
        '<path d="M 96 66 Q 112 42 138 54 Q 154 36 178 54 Q 196 54 196 70 L 96 70 Z" fill="#FFFFFF" stroke="#514168" stroke-width="2" stroke-opacity="0.35" />' +
        // Optional splash drops falling
        (splashTested
          ? '<g fill="#6EC1EA" stroke="#514168" stroke-width="1.2">' +
              '<path d="M 118 82 Q 112 92 118 96 Q 124 92 118 82 Z" />' +
              '<path d="M 148 92 Q 142 102 148 106 Q 154 102 148 92 Z" />' +
              '<path d="M 176 82 Q 170 92 176 96 Q 182 92 176 82 Z" />' +
            '</g>'
          : '') +
        // Sloping library steps (left) & sidewalk
        '<polygon points="16,120 140,120 180,148 470,196 470,264 16,264" fill="#EFEAE2" stroke="#514168" stroke-width="2.2" stroke-linejoin="round" />' +
        '<rect x="28" y="96" width="110" height="24" rx="5" fill="#EBD0B3" stroke="#514168" stroke-width="2" />' +
        '<text x="83" y="113" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="11.5" font-weight="700" fill="#514168">Library Step</text>' +
        // Soil bed on downhill right
        '<polygon points="452,196 624,196 624,264 452,264" fill="#C9EED9" stroke="#514168" stroke-width="2.2" />' +
        // Drain channel groove
        '<path d="M 186 150 L 456 206" fill="none" stroke="' + (channel ? '#C8E8F8' : '#D4CCC4') + '" stroke-width="' + (channel ? '22' : '14') + '" stroke-linecap="round" />' +
        (channel
          ? '<g aria-label="Pebble flow channel">' +
              '<circle cx="222" cy="158" r="5.5" fill="#D8D2CA" stroke="#514168" stroke-width="1.4" />' +
              '<circle cx="256" cy="166" r="6" fill="#E8E2D8" stroke="#514168" stroke-width="1.4" />' +
              '<circle cx="292" cy="172" r="5" fill="#D8D2CA" stroke="#514168" stroke-width="1.4" />' +
              '<circle cx="330" cy="180" r="6" fill="#E8E2D8" stroke="#514168" stroke-width="1.4" />' +
              '<circle cx="368" cy="188" r="5.5" fill="#D8D2CA" stroke="#514168" stroke-width="1.4" />' +
              '<circle cx="406" cy="196" r="6" fill="#E8E2D8" stroke="#514168" stroke-width="1.4" />' +
            '</g>'
          : '') +
        // Water flowing vs pooling puddle
        (happyFlow
          ? '<path d="M 184 150 L 452 206" fill="none" stroke="#6EC1EA" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round" />'
          : '<ellipse cx="212" cy="174" rx="' + (splashTested ? 68 : 48) + '" ry="' + (splashTested ? 18 : 13) + '" fill="#8ED3F2" fill-opacity="0.86" stroke="#514168" stroke-width="1.6" />') +
        // Leaf debris (shown ONLY if not cleared)
        (!cleared
          ? '<g aria-label="Leaf debris blocking drain">' +
              '<ellipse cx="206" cy="154" rx="14" ry="8" transform="rotate(-18 206 154)" fill="#F3B87A" stroke="#514168" stroke-width="1.8" />' +
              '<ellipse cx="228" cy="162" rx="13" ry="7" transform="rotate(24 228 162)" fill="#E69E73" stroke="#514168" stroke-width="1.8" />' +
              '<ellipse cx="192" cy="164" rx="11" ry="6" transform="rotate(10 192 164)" fill="#F7C988" stroke="#514168" stroke-width="1.8" />' +
            '</g>'
          : '') +
        // Optional Leaf Guard Screen
        (guard
          ? '<g transform="translate(174,136)" aria-label="Leaf guard screen">' +
              '<rect x="0" y="0" width="32" height="22" rx="6" fill="#FFFFFF" fill-opacity="0.88" stroke="#514168" stroke-width="2" />' +
              '<line x1="8" y1="2" x2="8" y2="20" stroke="#514168" stroke-width="1.5" />' +
              '<line x1="16" y1="2" x2="16" y2="20" stroke="#514168" stroke-width="1.5" />' +
              '<line x1="24" y1="2" x2="24" y2="20" stroke="#514168" stroke-width="1.5" />' +
            '</g>'
          : '') +
        // Optional Downhill Rain Planter
        (planter
          ? '<g transform="translate(468,166)" aria-label="Downhill rain planter">' +
              '<rect x="0" y="26" width="120" height="44" rx="10" fill="#EBD0B3" stroke="#514168" stroke-width="2.4" />' +
              '<rect x="8" y="20" width="104" height="14" rx="6" fill="#8C7466" stroke="#514168" stroke-width="1.8" />' +
              '<path d="M 32 22 L 32 2" stroke="#514168" stroke-width="2.4" />' +
              '<circle cx="32" cy="-2" r="10" fill="#FFBEAE" stroke="#514168" stroke-width="2" />' +
              '<path d="M 60 22 L 60 -6" stroke="#514168" stroke-width="2.4" />' +
              '<circle cx="60" cy="-10" r="12" fill="#FFE799" stroke="#514168" stroke-width="2" />' +
              '<path d="M 88 22 L 88 4" stroke="#514168" stroke-width="2.4" />' +
              '<circle cx="88" cy="0" r="10" fill="#D5BEFF" stroke="#514168" stroke-width="2" />' +
            '</g>'
          : '<g transform="translate(476,184)">' +
              '<rect x="0" y="24" width="106" height="32" rx="8" fill="#FFFFFF" fill-opacity="0.7" stroke="#514168" stroke-width="1.6" stroke-dasharray="5 5" />' +
              '<text x="53" y="44" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11" font-weight="800" fill="#625F70">Planter Spot</text>' +
            '</g>') +
        // Friendly engineering teammate on right side
        '<g class="cq-scene-person" transform="translate(566,112) scale(0.78)">' +
          '<rect x="-12" y="54" width="10" height="30" rx="5" fill="#6F86A8" stroke="#514168" stroke-width="2.1"/>' +
          '<rect x="2" y="54" width="10" height="30" rx="5" fill="#6F86A8" stroke="#514168" stroke-width="2.1"/>' +
          '<path d="M-20 60 C-20 30 -14 18 0 18 C14 18 20 30 20 60 Z" fill="#A4E0CA" stroke="#514168" stroke-width="2.3" stroke-linejoin="round"/>' +
          '<circle cx="0" cy="0" r="16" fill="#E9B996" stroke="#514168" stroke-width="2.1"/>' +
          '<circle cx="-5" cy="-1" r="2" fill="#514168"/><circle cx="5" cy="-1" r="2" fill="#514168"/>' +
          '<path d="M-5 5 Q0 10 5 5" fill="none" stroke="#514168" stroke-width="1.9" stroke-linecap="round"/>' +
          '<path d="M-18 -5 A18 16 0 0 1 18 -5 Z" fill="#FFE799" stroke="#514168" stroke-width="2.1"/>' +
          '<rect x="-22" y="-7" width="44" height="6" rx="3" fill="#F7C97E" stroke="#514168" stroke-width="1.8"/>' +
        '</g>' +
        // Status banner
        '<rect x="276" y="28" width="236" height="28" rx="14" fill="' + (happyFlow ? '#DDF6E7' : '#FFFFFF') + '" stroke="#514168" stroke-width="1.8" />' +
        '<text x="394" y="46" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12.5" font-weight="700" fill="#514168">' +
          escXml(happyFlow ? 'Sidewalk Dry & Flowers Happy!' : (!cleared ? 'Leaves Blocking Drain Groove' : 'Add Channel or Planter')) +
        '</text>' +
      '</svg>'
    );
  }

  function renderInteractiveSceneSvg(scenario, state) {
    if (!scenario) return '';
    if (scenario.id === 'engineer-model-bridge') return renderBridgeSvg(state);
    if (scenario.id === 'engineer-accessible-playground') return renderPlaygroundSvg(state);
    if (scenario.id === 'engineer-neighborhood-drainage') return renderDrainageSvg(state);
    var arch = global.KIDVENTURE_SCENE_ARCHETYPES;
    if (arch && typeof arch.renderArchetypeSvg === 'function') {
      return arch.renderArchetypeSvg(scenario, state);
    }
    return '';
  }

  global.KIDVENTURE_INTERACTIVE_SCENES = {
    hasInteractiveScene: hasInteractiveScene,
    getSceneDefinition: getSceneDefinition,
    getObjectDefinitions: getObjectDefinitions,
    applyObjectToggle: applyObjectToggle,
    runSceneTest: runSceneTest,
    renderInteractiveSceneSvg: renderInteractiveSceneSvg
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

