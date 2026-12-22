// =====================================================================
// Kidventure Career Quest — Mentors, Careers, Plain Language & Tool Glossary
// Combined cleanly from original Career Quest modules in exact load order.
// =====================================================================

// ---------------------------------------------------------------------
// PART 1: Mentor SVG Art
// ---------------------------------------------------------------------
// Kidventure Reusable Layered Human Mentor SVG System
// Designed directly from Hoot the Owl's visual DNA:
//   - Dark purple outline #514168 (3.5 outer / 3.0 eyes & collar / 2.4-2.8 props)
//   - Very large round expressive eyes (r=16 on rx=54 head) with exact double highlights
//   - Soft rosy cheeks (#FFD6E7 / #F8B9D5)
//   - Subtle fluffy side & crown hair tufts echoing Hoot's feather tufts (no owl ears/beaks/wings)
//   - Cream-colored chest/collar/scarf accents (#FFF8EE / #FFF6EA) echoing Hoot's belly feathers
//   - Friendly fictional adult mentor proportions (taller composed shoulders, coat/shirt/apron/suit layers)
//
// Supports reusable poses: greeting, speaking, thinking, pointing, listening, concern, celebrating, demonstrating
// Supports reusable expressions: friendly, smile, curious, proud, blink, concern

(function (global) {
  var INK = '#514168';
  var CREAM = '#FFF8EE';
  var CREAM_WARM = '#FFF6EA';

  function esc(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderSparkles(colors) {
    var c1 = (colors && colors[0]) || '#FFE58F';
    var c2 = (colors && colors[1]) || '#A9D9FA';
    var c3 = (colors && colors[2]) || '#F8B9D5';
    return (
      '<g data-layer="sparkles">' +
        '<circle cx="30" cy="60" r="4.5" fill="' + c1 + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="210" cy="68" r="4" fill="' + c2 + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<path d="M198 156L200.5 149L203 156L210 158.5L203 161L200.5 168L198 161L191 158.5L198 156Z" fill="' + c3 + '"/>' +
        '<path d="M38 158L40.2 152L42.5 158L48.5 160.2L42.5 162.5L40.2 168.5L38 162.5L32 160.2L38 158Z" fill="' + c1 + '"/>' +
      '</g>'
    );
  }

  function renderHairBack(style, color) {
    var c = esc(color);
    if (style === 'waves') {
      return (
        '<g data-layer="hair-back">' +
          '<path d="M58 76C52 44 82 22 120 22C158 22 188 44 182 76L186 116C188 134 172 142 154 138L86 138C68 142 52 134 54 116Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M56 54C44 40 50 28 68 38" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M184 54C196 40 190 28 172 38" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    if (style === 'bun') {
      return (
        '<g data-layer="hair-back">' +
          '<circle cx="120" cy="24" r="19" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5"/>' +
          '<path d="M62 76C60 44 86 24 120 24C154 24 180 44 178 76C178 106 162 120 144 120H96C78 120 62 106 62 76Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M58 58C48 44 54 34 68 42" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M182 58C192 44 186 34 172 42" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    if (style === 'ponytail') {
      return (
        '<g data-layer="hair-back">' +
          '<path d="M160 66C190 60 206 86 196 116C190 132 174 134 166 122C160 112 162 90 160 66Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M62 76C60 44 86 24 120 24C154 24 180 44 178 76C178 106 162 120 144 120H96C78 120 62 106 62 76Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M58 56C48 42 54 32 69 42" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    if (style === 'puffs') {
      return (
        '<g data-layer="hair-back">' +
          '<circle cx="62" cy="54" r="21" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5"/>' +
          '<circle cx="178" cy="54" r="21" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5"/>' +
          '<circle cx="84" cy="34" r="18" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5"/>' +
          '<circle cx="156" cy="34" r="18" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5"/>' +
          '<circle cx="120" cy="28" r="20" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5"/>' +
          '<path d="M62 76C62 48 86 30 120 30C154 30 178 48 178 76C178 102 162 114 148 114H92C78 114 62 102 62 76Z" fill="' + c + '"/>' +
        '</g>'
      );
    }
    if (style === 'bob') {
      return (
        '<g data-layer="hair-back">' +
          '<path d="M60 76C58 42 84 22 120 22C156 22 182 42 180 76L182 114C182 124 168 128 152 124H88C72 128 58 124 58 114Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M58 58C46 42 52 30 68 42" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M182 58C194 42 188 30 172 42" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    if (style === 'braids') {
      return (
        '<g data-layer="hair-back">' +
          '<ellipse cx="64" cy="116" rx="11" ry="20" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<ellipse cx="62" cy="144" rx="9" ry="16" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' +
          '<ellipse cx="176" cy="116" rx="11" ry="20" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<ellipse cx="178" cy="144" rx="9" ry="16" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' +
          '<rect x="55" y="128" width="16" height="6" rx="3" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
          '<rect x="169" y="128" width="16" height="6" rx="3" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
          '<path d="M62 76C60 44 86 24 120 24C154 24 180 44 178 76C178 104 162 118 144 118H96C78 118 62 104 62 76Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M58 56C46 42 54 30 68 42" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M182 56C194 42 186 30 172 42" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    if (style === 'hijab') {
      return (
        '<g data-layer="hair-back">' +
          '<path d="M56 78C56 38 84 20 120 20C156 20 184 38 184 78L188 128C188 148 160 156 120 156C80 156 52 148 52 128Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M74 126C90 140 150 140 166 126" stroke="' + CREAM + '" stroke-width="4" stroke-linecap="round" stroke-opacity="0.7"/>' +
        '</g>'
      );
    }
    if (style === 'curly-short') {
      return (
        '<g data-layer="hair-back">' +
          '<circle cx="72" cy="54" r="17" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3"/>' +
          '<circle cx="168" cy="54" r="17" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3"/>' +
          '<circle cx="92" cy="34" r="17" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3"/>' +
          '<circle cx="148" cy="34" r="17" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3"/>' +
          '<circle cx="120" cy="28" r="19" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3"/>' +
          '<path d="M62 72C62 46 86 28 120 28C154 28 178 46 178 72C178 88 172 96 164 98H76C68 96 62 88 62 72Z" fill="' + c + '"/>' +
        '</g>'
      );
    }
    if (style === 'side-swept') {
      return (
        '<g data-layer="hair-back">' +
          '<path d="M58 76C54 44 82 22 122 22C160 22 186 44 182 78C184 98 176 112 166 116H74C62 110 56 96 58 76Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M56 54C44 38 52 24 72 36" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3" stroke-linejoin="round"/>' +
          '<path d="M182 52C196 42 192 26 172 36" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    if (style === 'long-curls') {
      return (
        '<g data-layer="hair-back">' +
          '<circle cx="58" cy="100" r="17" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3"/>' +
          '<circle cx="60" cy="126" r="16" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3"/>' +
          '<circle cx="182" cy="100" r="17" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3"/>' +
          '<circle cx="180" cy="126" r="16" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3"/>' +
          '<path d="M58 76C54 42 82 22 120 22C158 22 186 42 182 76C184 106 170 124 152 126H88C70 124 56 106 58 76Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M56 54C44 40 52 26 70 38" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M184 54C196 40 188 26 170 38" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    // Default: 'tuft-crop' (neat short adult hair with subtle fluffy Hoot-inspired side tufts)
    return (
      '<g data-layer="hair-back">' +
        '<path d="M58 54C46 38 56 26 76 36" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3" stroke-linejoin="round"/>' +
        '<path d="M182 54C194 38 184 26 164 36" fill="' + c + '" stroke="' + INK + '" stroke-width="3.3" stroke-linejoin="round"/>' +
        '<path d="M62 74C62 42 86 24 120 24C154 24 178 42 178 74C178 90 172 98 164 98H76C68 98 62 90 62 74Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '</g>'
    );
  }

  function renderHairFront(style, color) {
    var c = esc(color);
    if (style === 'hijab') {
      return (
        '<g data-layer="hair-front">' +
          '<path d="M64 70C64 42 88 26 120 26C152 26 176 42 176 70C160 52 140 46 120 46C100 46 80 52 64 70Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M70 100C86 116 154 116 170 100" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-opacity="0.18"/>' +
        '</g>'
      );
    }
    if (style === 'curly-short' || style === 'puffs') {
      return (
        '<g data-layer="hair-front">' +
          '<path d="M66 64C72 44 90 36 108 44C116 40 124 40 132 44C150 36 168 44 174 64C160 52 142 50 120 56C98 50 80 52 66 64Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M110 34C114 24 126 24 130 34" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '</g>'
      );
    }
    if (style === 'waves' || style === 'bob' || style === 'braids' || style === 'long-curls') {
      return (
        '<g data-layer="hair-front">' +
          '<path d="M64 68C64 40 88 28 120 28C152 28 176 40 176 68C164 56 146 52 132 54C126 55 120 62 120 62C120 62 114 55 108 54C94 52 76 56 64 68Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<!-- Fluffy crown tuft echoing Hoot feather texture -->' +
          '<path d="M114 30C118 20 126 20 129 29" fill="' + c + '" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>' +
        '</g>'
      );
    }
    if (style === 'side-swept') {
      return (
        '<g data-layer="hair-front">' +
          '<path d="M64 68C66 36 92 24 124 26C156 28 176 42 176 66C156 54 134 46 108 48C88 50 74 56 64 68Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M134 30C140 19 152 20 154 31" fill="' + c + '" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>' +
        '</g>'
      );
    }
    // Side-part adult tuft bangs (bun, ponytail, tuft-crop)
    return (
      '<g data-layer="hair-front">' +
        '<path d="M64 66C66 38 92 26 122 26C150 26 174 38 176 66C162 52 146 48 130 50C114 48 92 50 64 66Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M104 30C110 19 124 19 128 28" fill="' + c + '" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>' +
      '</g>'
    );
  }

  function renderTorsoAndOutfit(cfg) {
    var outfit = esc(cfg.outfitColor);
    var accent = esc(cfg.accentColor);
    var pants = esc(cfg.pantsColor || '#DCEAF7');
    var shoe = esc(cfg.shoeColor || '#514168');
    var type = cfg.outfitType || 'coat';

    var legsHtml =
      '<g data-layer="legs">' +
        '<ellipse cx="101" cy="214" rx="14" ry="7.5" fill="' + shoe + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="139" cy="214" rx="14" ry="7.5" fill="' + shoe + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M90 190L88 210C88 214 113 214 113 210L114 190Z" fill="' + pants + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M126 190L127 210C127 214 152 214 152 210L150 190Z" fill="' + pants + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '</g>';

    var bodyBase =
      '<path d="M74 134C74 114 94 108 120 108C146 108 166 114 166 134L170 192C170 199 150 202 120 202C90 202 70 199 70 192Z" fill="' + outfit + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>';

    var details = '';
    var lapel = esc(cfg.lapelColor || CREAM);
    var neckDetail = cfg.neckDetail || '';
    if (type === 'coat') {
      // Cream or tinted lapel coat echoing Hoot's belly feathers with distinct undershirt & pockets
      details =
        '<path d="M100 112L120 152L140 112Z" fill="' + accent + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M120 152V201" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M97 112L86 144L109 151L120 146" fill="' + lapel + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M143 112L154 144L131 151L120 146" fill="' + lapel + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<rect x="82" y="166" width="22" height="19" rx="5" fill="' + lapel + '" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="136" y="166" width="22" height="19" rx="5" fill="' + lapel + '" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="113" cy="166" r="2.7" fill="' + accent + '" stroke="' + INK + '" stroke-width="1.6"/>' +
        '<circle cx="113" cy="182" r="2.7" fill="' + accent + '" stroke="' + INK + '" stroke-width="1.6"/>';
    } else if (type === 'apron') {
      details =
        '<path d="M88 124H152L158 198H82Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<rect x="90" y="110" width="9" height="18" rx="4" fill="' + accent + '" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="141" y="110" width="9" height="18" rx="4" fill="' + accent + '" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<path d="M80 156H160" stroke="' + accent + '" stroke-width="5.5" stroke-linecap="round"/>' +
        '<rect x="100" y="165" width="40" height="22" rx="6" fill="' + accent + '" fill-opacity="0.72" stroke="' + INK + '" stroke-width="2.2"/>';
    } else if (type === 'uniform') {
      details =
        '<path d="M102 112L120 138L138 112Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M76 176H164" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
        '<rect x="111" y="170" width="18" height="12" rx="4" fill="' + esc(cfg.buckleColor || '#FFE58F') + '" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<path d="M84 140H104M136 140H156" stroke="' + accent + '" stroke-width="5.5" stroke-linecap="round"/>' +
        '<circle cx="120" cy="152" r="2.8" fill="' + accent + '" stroke="' + INK + '" stroke-width="1.6"/>' +
        '<circle cx="120" cy="164" r="2.8" fill="' + accent + '" stroke="' + INK + '" stroke-width="1.6"/>';
    } else if (type === 'overalls') {
      details =
        '<path d="M88 112V136H152V112" stroke="' + accent + '" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M84 134H156L164 196H76Z" fill="' + accent + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="85" y="110" width="11" height="24" rx="4" fill="' + accent + '" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="144" y="110" width="11" height="24" rx="4" fill="' + accent + '" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="90.5" cy="134" r="3.4" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="149.5" cy="134" r="3.4" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<path d="M102 152H138V170C138 176 131 180 120 180C109 180 102 176 102 170Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    } else if (type === 'spacesuit') {
      details =
        '<rect x="86" y="108" width="68" height="15" rx="7.5" fill="' + accent + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="95" y="136" width="50" height="30" rx="10" fill="' + CREAM_WARM + '" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<polygon points="110,144 112.5,149 118,149.5 114,153 115,158.5 110,155.5 105,158.5 106,153 102,149.5 107.5,149" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.7" stroke-linejoin="round"/>' +
        '<circle cx="131" cy="147" r="3.4" fill="#F8B9D5" stroke="' + INK + '" stroke-width="1.7"/>' +
        '<circle cx="131" cy="157" r="3.4" fill="#A7E8C6" stroke="' + INK + '" stroke-width="1.7"/>' +
        '<rect x="73" y="178" width="94" height="10" rx="5" fill="' + accent + '" stroke="' + INK + '" stroke-width="2.4"/>';
    } else {
      // 'scarf' / smart-casual adult sweater & cream scalloped shirt (echoes Hoot's belly & scarf!)
      details =
        '<path d="M90 134C90 124 104 118 120 118C136 118 150 124 150 134C150 166 138 190 120 190C102 190 90 166 90 134Z" fill="' + CREAM + '"/>' +
        '<path d="M102 146C106 151 112 151 116 146M124 146C128 151 134 151 138 146" stroke="#DFCBB8" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M80 114C96 126 144 126 160 114C162 122 154 130 138 134C120 138 98 136 82 128C77 125 78 117 80 114Z" fill="' + accent + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M132 129L142 152C144 156 152 153 150 147L143 128" fill="' + accent + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
    }

    var neckHtml = '';
    if (neckDetail === 'tie') {
      neckHtml = '<path d="M116 115H124L127 142L120 150L113 142Z" fill="' + esc(cfg.neckColor || accent) + '" stroke="' + INK + '" stroke-width="2.1" stroke-linejoin="round"/>';
    } else if (neckDetail === 'bow') {
      neckHtml =
        '<path d="M108 114L120 120L108 126Z" fill="' + esc(cfg.neckColor || accent) + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<path d="M132 114L120 120L132 126Z" fill="' + esc(cfg.neckColor || accent) + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="120" cy="120" r="3.4" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="1.8"/>';
    } else if (neckDetail === 'lanyard') {
      neckHtml =
        '<path d="M104 112L120 152L136 112" fill="none" stroke="' + esc(cfg.neckColor || accent) + '" stroke-width="3.2" stroke-linecap="round"/>' +
        '<rect x="112" y="150" width="16" height="20" rx="4" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="115" y="154" width="10" height="5" rx="2" fill="' + esc(cfg.neckColor || accent) + '"/>';
    }

    return legsHtml + '<g data-layer="torso">' + bodyBase + details + neckHtml + '</g>';
  }

  function renderArms(pose, sleeveColor, skinColor) {
    var sleeve = esc(sleeveColor);
    var skin = esc(skinColor);
    var leftArm = '';
    var rightArm = '';

    if (pose === 'celebrating') {
      leftArm =
        '<path d="M76 132C58 126 42 108 46 92C50 82 62 84 66 96L74 120" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="52" cy="88" r="10.5" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
      rightArm =
        '<path d="M164 132C182 126 198 108 194 92C190 82 178 84 174 96L166 120" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="188" cy="88" r="10.5" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
    } else if (pose === 'thinking') {
      leftArm =
        '<path d="M76 132C56 140 50 160 60 174C68 182 78 174 80 160" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="66" cy="172" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
      rightArm =
        '<path d="M164 134C184 138 182 152 162 146C150 142 144 128 140 112" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="136" cy="108" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
    } else if (pose === 'pointing') {
      leftArm =
        '<path d="M76 132C56 140 50 160 60 174C68 182 78 174 80 160" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="66" cy="172" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
      rightArm =
        '<path d="M164 132C186 128 206 122 210 110C212 102 200 100 192 108L168 122" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="206" cy="106" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
    } else if (pose === 'demonstrating') {
      leftArm =
        '<path d="M76 132C56 140 48 158 58 170C66 178 78 172 80 158" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="60" cy="164" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
      rightArm =
        '<path d="M164 132C184 140 194 156 184 168C176 176 164 170 162 156" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="184" cy="158" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
    } else if (pose === 'listening') {
      leftArm =
        '<path d="M76 132C56 140 54 162 66 174C74 182 84 174 84 162" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="72" cy="172" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
      rightArm =
        '<path d="M164 132C184 132 194 114 186 98C182 90 172 94 172 104" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="178" cy="96" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
    } else if (pose === 'concern') {
      leftArm =
        '<path d="M76 132C58 144 62 164 80 168" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="84" cy="166" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
      rightArm =
        '<path d="M164 132C182 144 178 164 160 168" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="156" cy="166" r="10" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
    } else {
      // 'greeting' and 'speaking'
      leftArm =
        '<path d="M76 132C56 140 50 158 60 172C66 180 78 176 80 162" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="63" cy="171" r="10.2" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>';
      rightArm =
        '<path d="M164 132C184 126 198 110 194 94C190 84 178 86 174 98L166 120" fill="' + sleeve + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="187" cy="92" r="10.5" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<path d="M202 85C206 81 206 75 202 71" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>';
    }

    return '<g data-layer="arms" data-pose="' + esc(pose) + '">' + leftArm + rightArm + '</g>';
  }

  function renderFace(expression, hasGlasses, glassesColor, eyewearStyle) {
    var eyesHtml = '';
    if (expression === 'blink') {
      eyesHtml =
        '<ellipse cx="96" cy="76" rx="15.5" ry="15.5" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M84 78C90 84 102 84 108 78" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="144" cy="76" rx="15.5" ry="15.5" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M132 78C138 84 150 84 156 78" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    } else {
      var pupilShiftX = expression === 'curious' || expression === 'thinking' ? 2 : 0;
      var pupilShiftY = expression === 'curious' ? -1.5 : 0;
      eyesHtml =
        '<circle cx="96" cy="76" r="16" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="' + (96 + pupilShiftX) + '" cy="' + (76 + pupilShiftY) + '" r="9" fill="' + INK + '"/>' +
        '<circle cx="' + (92 + pupilShiftX) + '" cy="' + (72 + pupilShiftY) + '" r="3.6" fill="#FFFFFF"/>' +
        '<circle cx="' + (100 + pupilShiftX) + '" cy="' + (80 + pupilShiftY) + '" r="1.7" fill="#FFFFFF"/>' +
        '<circle cx="144" cy="76" r="16" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="' + (144 + pupilShiftX) + '" cy="' + (76 + pupilShiftY) + '" r="9" fill="' + INK + '"/>' +
        '<circle cx="' + (140 + pupilShiftX) + '" cy="' + (72 + pupilShiftY) + '" r="3.6" fill="#FFFFFF"/>' +
        '<circle cx="' + (148 + pupilShiftX) + '" cy="' + (80 + pupilShiftY) + '" r="1.7" fill="#FFFFFF"/>';
    }

    var browsHtml =
      '<path d="M84 56C89 52 98 52 103 55" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M137 55C142 52 151 52 156 56" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    if (expression === 'concern') {
      browsHtml =
        '<path d="M84 58C89 53 96 52 103 52" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M137 52C144 52 151 53 156 58" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    } else if (expression === 'curious') {
      browsHtml =
        '<path d="M84 54C89 49 98 49 103 53" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M137 56C142 53 151 53 156 57" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    }

    var mouthHtml = '<path d="M108 97C114 105 126 105 132 97" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    if (expression === 'speaking') {
      mouthHtml = '<ellipse cx="120" cy="99" rx="7" ry="5" fill="#F8B9D5" stroke="' + INK + '" stroke-width="2.6"/>';
    } else if (expression === 'proud') {
      mouthHtml = '<path d="M106 96C112 108 128 108 134 96Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
    } else if (expression === 'curious') {
      mouthHtml = '<path d="M113 99C117 97 123 97 127 99" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>';
    } else if (expression === 'concern') {
      mouthHtml = '<path d="M111 102C116 97 124 97 129 102" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>';
    }

    var glassesHtml = '';
    if (hasGlasses) {
      var gc = esc(glassesColor || INK);
      if (eyewearStyle === 'square') {
        glassesHtml =
          '<rect x="77" y="59" width="38" height="33" rx="10" fill="none" stroke="' + gc + '" stroke-width="2.8"/>' +
          '<rect x="125" y="59" width="38" height="33" rx="10" fill="none" stroke="' + gc + '" stroke-width="2.8"/>' +
          '<path d="M115 74H125" stroke="' + gc + '" stroke-width="2.8" stroke-linecap="round"/>';
      } else {
        glassesHtml =
          '<circle cx="96" cy="76" r="19" fill="none" stroke="' + gc + '" stroke-width="2.8"/>' +
          '<circle cx="144" cy="76" r="19" fill="none" stroke="' + gc + '" stroke-width="2.8"/>' +
          '<path d="M115 76H125" stroke="' + gc + '" stroke-width="2.8" stroke-linecap="round"/>';
      }
    }

    return (
      '<g data-layer="face" data-expression="' + esc(expression) + '">' +
        '<!-- Soft rosy cheeks matching Hoot -->' +
        '<ellipse cx="79" cy="92" rx="9" ry="5.5" fill="#FFD6E7" fill-opacity="0.9"/>' +
        '<ellipse cx="161" cy="92" rx="9" ry="5.5" fill="#FFD6E7" fill-opacity="0.9"/>' +
        browsHtml +
        eyesHtml +
        glassesHtml +
        '<!-- Gentle rounded human nose (no beak) -->' +
        '<path d="M117 87C118.5 89.8 121.5 89.8 123 87" stroke="' + INK + '" stroke-width="2.3" stroke-linecap="round"/>' +
        mouthHtml +
      '</g>'
    );
  }

  function renderHeadgear(type, color) {
    var c = esc(color || '#FFE58F');
    if (type === 'hardhat') {
      return (
        '<g data-layer="headgear">' +
          '<path d="M64 52C64 24 88 12 120 12C152 12 176 24 176 52Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M108 13C108 9 113 8 120 8C127 8 132 9 132 13V48H108Z" fill="' + CREAM + '" fill-opacity="0.65" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<rect x="56" y="47" width="128" height="11" rx="5.5" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
        '</g>'
      );
    }
    if (type === 'chef-hat') {
      return (
        '<g data-layer="headgear">' +
          '<circle cx="92" cy="24" r="18" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/>' +
          '<circle cx="120" cy="18" r="20" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/>' +
          '<circle cx="148" cy="24" r="18" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/>' +
          '<rect x="78" y="30" width="84" height="22" rx="7" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3"/>' +
        '</g>'
      );
    }
    if (type === 'fire-helmet') {
      return (
        '<g data-layer="headgear">' +
          '<path d="M64 52C64 22 88 12 120 12C152 12 176 22 176 52Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<rect x="52" y="46" width="136" height="11" rx="5.5" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<path d="M110 24H130V38C130 42 120 46 120 46C120 46 110 42 110 38Z" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    if (type === 'cap') {
      return (
        '<g data-layer="headgear">' +
          '<path d="M68 46C68 24 90 14 120 14C150 14 172 24 172 46Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>' +
          '<rect x="64" y="42" width="112" height="10" rx="5" fill="' + INK + '"/>' +
          '<polygon points="120,22 123,29 130,29 124,33 126,40 120,36 114,40 116,33 110,29 117,29" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.6"/>' +
        '</g>'
      );
    }
    if (type === 'beret') {
      return (
        '<g data-layer="headgear">' +
          '<ellipse cx="114" cy="28" rx="48" ry="18" transform="rotate(-8 114 28)" fill="' + c + '" stroke="' + INK + '" stroke-width="3.4"/>' +
          '<circle cx="108" cy="11" r="5" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6"/>' +
        '</g>'
      );
    }
    if (type === 'sunhat') {
      return (
        '<g data-layer="headgear">' +
          '<ellipse cx="120" cy="44" rx="68" ry="12" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<path d="M84 44C84 22 98 14 120 14C142 14 156 22 156 44Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<path d="M84 37H156" stroke="#A7E8C6" stroke-width="6"/>' +
        '</g>'
      );
    }
    if (type === 'goggles') {
      return (
        '<g data-layer="headgear">' +
          '<path d="M68 44H172" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>' +
          '<rect x="78" y="31" width="38" height="23" rx="11.5" fill="#A9D9FA" fill-opacity="0.72" stroke="' + INK + '" stroke-width="3"/>' +
          '<rect x="124" y="31" width="38" height="23" rx="11.5" fill="#A9D9FA" fill-opacity="0.72" stroke="' + INK + '" stroke-width="3"/>' +
          '<path d="M116 42H124" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<path d="M86 38C90 35 94 35 97 35M132 38C136 35 140 35 143 35" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>' +
        '</g>'
      );
    }
    if (type === 'headset') {
      return (
        '<g data-layer="headgear">' +
          '<path d="M62 72C62 32 88 18 120 18C152 18 178 32 178 72" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
          '<rect x="50" y="64" width="16" height="28" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' +
          '<rect x="174" y="64" width="16" height="28" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' +
          '<path d="M180 88C178 102 162 104 146 102" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
          '<circle cx="143" cy="102" r="4.5" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
        '</g>'
      );
    }
    if (type === 'nurse-cap') {
      return (
        '<g data-layer="headgear">' +
          '<path d="M88 38L94 18H146L152 38Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M120 22V34M114 28H126" stroke="' + c + '" stroke-width="3.6" stroke-linecap="round"/>' +
        '</g>'
      );
    }
    if (type === 'headband') {
      return (
        '<g data-layer="headgear">' +
          '<path d="M72 48C94 33 146 33 168 48" stroke="' + c + '" stroke-width="8" stroke-linecap="round"/>' +
        '</g>'
      );
    }
    return '';
  }

  function renderProp(propType, color) {
    var c = esc(color || '#A7E8C6');
    switch (propType) {
      case 'stethoscope':
        return (
          '<path d="M92 112C84 134 84 156 98 166" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M92 112C84 134 84 156 98 166" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M148 112C156 134 156 152 146 158" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M148 112C156 134 156 152 146 158" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>' +
          '<circle cx="101" cy="168" r="7.5" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.5"/>' +
          '<circle cx="101" cy="168" r="2.8" fill="#FFFFFF"/>'
        );
      case 'heart-badge':
        return '<path d="M134 152C134 148 139 146 142 149C145 146 150 148 150 152C150 157 142 162 142 162C142 162 134 157 134 152Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
      case 'book':
        return (
          '<g transform="translate(32,148) rotate(-10)">' +
            '<rect width="34" height="40" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="2.8"/>' +
            '<rect x="6" y="6" width="22" height="28" rx="3" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="1.8"/>' +
            '<path d="M10 15H24M10 22H20" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" stroke-opacity="0.6"/>' +
          '</g>'
        );
      case 'whisk':
        return (
          '<g transform="translate(36,138) rotate(-20)">' +
            '<rect x="9" y="26" width="8" height="28" rx="4" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4"/>' +
            '<ellipse cx="13" cy="16" rx="10" ry="14" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<line x1="13" y1="2" x2="13" y2="30" stroke="' + INK + '" stroke-width="2"/>' +
          '</g>'
        );
      case 'cupcake':
        return (
          '<g transform="translate(34,152) rotate(-8)">' +
            '<path d="M6 20H32L28 38H10Z" fill="#EBDCCB" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
            '<path d="M4 20C4 10 12 6 19 8C26 6 34 10 34 20Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
            '<circle cx="19" cy="6" r="4.5" fill="#F8B9D5" stroke="' + INK + '" stroke-width="2"/>' +
          '</g>'
        );
      case 'star-badge':
        return '<polygon points="142,138 145,144 152,145 147,150 148,156 142,153 136,156 137,150 132,145 139,144" fill="#FFE58F" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
      case 'blueprint':
        return (
          '<g transform="translate(32,154) rotate(-22)">' +
            '<rect width="38" height="18" rx="8" fill="#E3F3FE" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<ellipse cx="36" cy="9" rx="5" ry="9" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4"/>' +
            '<path d="M16 0V18" stroke="#FFE58F" stroke-width="4.5"/>' +
          '</g>'
        );
      case 'palette':
        return (
          '<g transform="translate(26,150) rotate(-14)">' +
            '<ellipse cx="22" cy="18" rx="20" ry="15" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<circle cx="12" cy="14" r="3.8" fill="#F8B9D5"/>' +
            '<circle cx="22" cy="10" r="3.8" fill="#FFE58F"/>' +
            '<circle cx="32" cy="15" r="3.8" fill="#A9D9FA"/>' +
            '<circle cx="18" cy="24" r="3.8" fill="#A7E8C6"/>' +
          '</g>'
        );
      case 'helmet-bubble':
        return (
          '<circle cx="52" cy="156" r="24" fill="#A9D9FA" fill-opacity="0.32" stroke="' + INK + '" stroke-width="3"/>' +
          '<path d="M38 142C44 136 54 134 62 137" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>' +
          '<path d="M33 168C40 176 64 176 71 168" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/>'
        );
      case 'leaf':
        return (
          '<g transform="translate(32,146) rotate(-20)">' +
            '<path d="M16 36C4 28 2 10 16 2C30 10 28 28 16 36Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
            '<line x1="16" y1="8" x2="16" y2="38" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
          '</g>'
        );
      case 'toothbrush':
        return (
          '<g transform="translate(34,138) rotate(-26)">' +
            '<rect x="6" y="14" width="7" height="36" rx="3.5" fill="' + c + '" stroke="' + INK + '" stroke-width="2.3"/>' +
            '<rect x="4" y="4" width="14" height="12" rx="4" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.3"/>' +
          '</g>'
        );
      case 'plane':
        return (
          '<g transform="translate(28,144) rotate(-14)">' +
            '<path d="M2 18L36 12L40 16L22 24L20 34L14 26L4 22Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '</g>'
        );
      case 'bricks':
        return (
          '<g transform="translate(28,154)">' +
            '<rect x="0" y="14" width="20" height="12" rx="3" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2"/>' +
            '<rect x="18" y="14" width="20" height="12" rx="3" fill="#FFD8BC" stroke="' + INK + '" stroke-width="2.2"/>' +
            '<rect x="9" y="2" width="20" height="12" rx="3" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.2"/>' +
          '</g>'
        );
      case 'beaker':
        return (
          '<g transform="translate(32,140)">' +
            '<path d="M12 0H26V14L36 34C38 38 35 42 30 42H8C3 42 0 38 2 34L12 14Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
            '<path d="M8 25H30L35 35C36 37 34 40 30 40H8C4 40 2 37 3 35Z" fill="' + c + '"/>' +
            '<rect x="9" y="-2" width="20" height="5" rx="2.5" fill="#A9D9FA" stroke="' + INK + '" stroke-width="2"/>' +
          '</g>'
        );
      case 'camera':
        return (
          '<g transform="translate(28,150)">' +
            '<rect x="0" y="8" width="38" height="26" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<rect x="12" y="2" width="14" height="8" rx="3" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.2"/>' +
            '<circle cx="19" cy="21" r="8" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4"/>' +
            '<circle cx="19" cy="21" r="4" fill="' + INK + '"/>' +
          '</g>'
        );
      case 'gear':
        return (
          '<g transform="translate(46,162)">' +
            '<circle cx="0" cy="0" r="14" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<circle cx="0" cy="0" r="5" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.2"/>' +
            '<circle cx="0" cy="-16" r="3.5" fill="' + c + '" stroke="' + INK + '" stroke-width="1.8"/>' +
            '<circle cx="0" cy="16" r="3.5" fill="' + c + '" stroke="' + INK + '" stroke-width="1.8"/>' +
            '<circle cx="-16" cy="0" r="3.5" fill="' + c + '" stroke="' + INK + '" stroke-width="1.8"/>' +
            '<circle cx="16" cy="0" r="3.5" fill="' + c + '" stroke="' + INK + '" stroke-width="1.8"/>' +
          '</g>'
        );
      case 'mic':
        return (
          '<g transform="translate(36,138) rotate(-14)">' +
            '<rect x="10" y="20" width="8" height="28" rx="4" fill="' + INK + '"/>' +
            '<circle cx="14" cy="14" r="11" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6"/>' +
          '</g>'
        );
      case 'laptop':
        return (
          '<g transform="translate(26,148)">' +
            '<rect x="2" y="2" width="38" height="24" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<rect x="7" y="7" width="28" height="14" rx="3" fill="' + CREAM + '"/>' +
            '<path d="M12 12H24M12 17H28" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
            '<rect x="0" y="26" width="42" height="6" rx="3" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2.2"/>' +
          '</g>'
        );
      case 'shield':
        return (
          '<g transform="translate(30,144)">' +
            '<path d="M18 0L34 8V22C34 32 18 40 18 40C18 40 2 32 2 22V8Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
            '<path d="M12 20L16 24L25 14" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</g>'
        );
      case 'robot':
        return (
          '<g transform="translate(28,142)">' +
            '<line x1="19" y1="0" x2="19" y2="8" stroke="' + INK + '" stroke-width="2.5"/>' +
            '<circle cx="19" cy="0" r="3.5" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.8"/>' +
            '<rect x="4" y="8" width="30" height="26" rx="9" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<circle cx="13" cy="19" r="3.5" fill="#FFFFFF" stroke="' + INK + '" stroke-width="1.8"/>' +
            '<circle cx="25" cy="19" r="3.5" fill="#FFFFFF" stroke="' + INK + '" stroke-width="1.8"/>' +
            '<path d="M13 27H25" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
          '</g>'
        );
      case 'bulb':
        return (
          '<g transform="translate(30,140)">' +
            '<circle cx="16" cy="16" r="14" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<rect x="10" y="28" width="12" height="9" rx="4" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.2"/>' +
          '</g>'
        );
      case 'controller':
        return (
          '<g transform="translate(24,152) rotate(-10)">' +
            '<rect width="42" height="24" rx="12" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<path d="M12 8V16M8 12H16" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
            '<circle cx="29" cy="10" r="2.8" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.6"/>' +
            '<circle cx="34" cy="15" r="2.8" fill="#F8B9D5" stroke="' + INK + '" stroke-width="1.6"/>' +
          '</g>'
        );
      case 'rocket':
        return (
          '<g transform="translate(32,136) rotate(-18)">' +
            '<path d="M14 0C24 12 24 28 18 38H10C4 28 4 12 14 0Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
            '<circle cx="14" cy="18" r="5" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
            '<path d="M8 32L2 40L10 38M20 32L26 40L18 38" fill="#F8B9D5" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
          '</g>'
        );
      case 'magnifier':
        return (
          '<g transform="translate(30,142) rotate(-18)">' +
            '<circle cx="16" cy="14" r="13" fill="#A9D9FA" fill-opacity="0.45" stroke="' + INK + '" stroke-width="2.8"/>' +
            '<line x1="25" y1="24" x2="34" y2="38" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>' +
            '<line x1="25" y1="24" x2="34" y2="38" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' +
          '</g>'
        );
      case 'wave':
        return (
          '<g transform="translate(26,154)">' +
            '<path d="M2 16C10 6 18 6 24 16C30 6 38 6 44 16" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>' +
            '<circle cx="24" cy="6" r="6" fill="#F8B9D5" stroke="' + INK + '" stroke-width="2"/>' +
          '</g>'
        );
      case 'wind':
        return (
          '<g transform="translate(46,162)">' +
            '<rect x="-3" y="2" width="6" height="26" rx="3" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2"/>' +
            '<ellipse cx="0" cy="-12" rx="4.5" ry="12" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
            '<ellipse cx="-11" cy="5" rx="4.5" ry="12" transform="rotate(-60 -11 5)" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
            '<ellipse cx="11" cy="5" rx="4.5" ry="12" transform="rotate(60 11 5)" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
            '<circle cx="0" cy="0" r="4" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
          '</g>'
        );
      case 'clipboard':
        return (
          '<g transform="translate(32,148) rotate(-10)">' +
            '<rect y="5" width="28" height="36" rx="6" fill="#EBDCCB" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<rect x="4" y="10" width="20" height="26" rx="3" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="1.8"/>' +
            '<rect x="8" y="1" width="12" height="7" rx="3" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
            '<path d="M8 19H20M8 25H16" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" stroke-opacity="0.6"/>' +
          '</g>'
        );
      case 'pill-bottle':
        return (
          '<g transform="translate(34,146)">' +
            '<rect y="8" width="26" height="32" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6"/>' +
            '<rect x="3" y="2" width="20" height="8" rx="3" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.2"/>' +
            '<rect x="4" y="18" width="18" height="12" rx="3" fill="#FFFFFF"/>' +
          '</g>'
        );
      case 'paw':
        return (
          '<g transform="translate(34,152)">' +
            '<circle cx="14" cy="20" r="8" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2"/>' +
            '<circle cx="6" cy="10" r="3.8" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
            '<circle cx="14" cy="6" r="3.8" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
            '<circle cx="22" cy="10" r="3.8" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
          '</g>'
        );
      case 'building':
        return (
          '<g transform="translate(30,144)">' +
            '<rect x="0" y="10" width="18" height="30" rx="4" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4"/>' +
            '<rect x="16" y="0" width="18" height="40" rx="4" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.4"/>' +
            '<rect x="21" y="7" width="8" height="6" rx="2" fill="#A9D9FA"/>' +
            '<rect x="21" y="18" width="8" height="6" rx="2" fill="#A9D9FA"/>' +
          '</g>'
        );
      case 'hanger':
        return (
          '<g transform="translate(28,150)">' +
            '<path d="M18 10C18 4 24 4 24 9C24 12 20 13 20 16" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
            '<path d="M2 28L20 16L38 28Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
          '</g>'
        );
      default:
        return '';
    }
  }

  function buildMentorSvg(design, options) {
    var d = design || {};
    var opts = options || {};
    var pose = opts.pose || d.defaultPose || 'greeting';
    var expression = opts.expression || d.defaultExpression || 'friendly';
    var skin = esc(d.skin || '#E8BE9E');
    var hairColor = esc(d.hairColor || '#9E8DC8');
    var hairStyle = d.hairStyle || 'waves';
    var sleeveColor = d.outfitType === 'overalls' ? d.outfitColor : (d.sleeveColor || d.outfitColor || '#FFFFFF');
    var cls = opts.className ? ' class="' + esc(opts.className) + '"' : '';
    var label = opts.alt ? ' role="img" aria-label="' + esc(opts.alt) + '"' : ' aria-hidden="true"';

    return (
      '<svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg"' + cls + label + '>' +
        '<ellipse cx="120" cy="220" rx="58" ry="8.5" fill="' + INK + '" fill-opacity="0.1"/>' +
        renderSparkles(d.sparkles) +
        renderHairBack(hairStyle, hairColor) +
        renderTorsoAndOutfit(d) +
        renderArms(pose, sleeveColor, skin) +
        (d.chestProp ? '<g data-layer="chest-prop">' + renderProp(d.chestProp, d.chestPropColor || d.accentColor) + '</g>' : '') +
        (d.prop ? '<g data-layer="hand-prop">' + renderProp(d.prop, d.propColor || d.accentColor) + '</g>' : '') +
        '<!-- Friendly adult neck -->' +
        '<rect x="108" y="102" width="24" height="16" rx="8" fill="' + skin + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<!-- Soft rounded ears -->' +
        '<circle cx="65" cy="78" r="9.5" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<circle cx="175" cy="78" r="9.5" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<!-- Hoot-inspired rounded head with softer adult chin balance -->' +
        '<path d="M66 74C66 44 90 30 120 30C150 30 174 44 174 74C174 102 152 117 120 117C88 117 66 102 66 74Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="3.5"/>' +
        renderHairFront(hairStyle, hairColor) +
        (d.headgear ? renderHeadgear(d.headgear, d.headgearColor) : '') +
        renderFace(expression, Boolean(d.glasses), d.glassesColor, d.eyewearStyle) +
      '</svg>'
    );
  }

  global.KIDVENTURE_MENTOR_POSES = [
    'greeting', 'speaking', 'thinking', 'pointing',
    'listening', 'concern', 'celebrating', 'demonstrating'
  ];
  global.KIDVENTURE_MENTOR_EXPRESSIONS = [
    'friendly', 'smile', 'curious', 'proud', 'blink', 'concern'
  ];
  global.buildMentorSvg = buildMentorSvg;
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 2: Career Catalog Data
// ---------------------------------------------------------------------
// Kidventure Career Quest — Authoritative Career Registry & Non-Duplicated Collections (34 Unique Professions)
// Reuses Kidventure's stored profile.age_group values: '6-8', '9-10', '11-12', '6-12'.
// Collections (zero duplicate profession entries!):
//   - everyone (For Everyone):              14 shared common professions
//   - broader (Broader Exploration 9-10):   11 additional professions
//   - specialized (Specialized 11-12):       9 additional professions
//   - all (All Careers):                    34 unique professions
//
// Add future professions by appending ONE entry to CAREER_LIBRARY.

var AGE_TIER_RANK = {
  '6-8': 1,
  '9-10': 2,
  '11-12': 3
};

var CAREER_COLLECTIONS = [
  {
    "id": "everyone",
    "label": "For Everyone",
    "shortLabel": "For Everyone",
    "badge": "Common Collection",
    "recommendedFor": "All ages",
    "total": 14,
    "cardBg": "#FFF5D6",
    "accentBg": "#FFE799",
    "badgeBg": "#C8E3A3",
    "description": "14 familiar community careers open to every explorer, with age-adapted adventures."
  },
  {
    "id": "broader",
    "label": "Broader Exploration",
    "shortLabel": "Ages 9–10 Set",
    "badge": "Recommended for Ages 9–10",
    "recommendedFor": "9-10",
    "total": 11,
    "cardBg": "#E3F2FA",
    "accentBg": "#B9DDF5",
    "badgeBg": "#F9BC92",
    "description": "11 additional science, design, media, and care careers (no duplicates from For Everyone)."
  },
  {
    "id": "specialized",
    "label": "Specialized Exploration",
    "shortLabel": "Ages 11–12 Set",
    "badge": "Recommended for Ages 11–12",
    "recommendedFor": "11-12",
    "total": 9,
    "cardBg": "#EFE6FA",
    "accentBg": "#CDB6EE",
    "badgeBg": "#A4E0CA",
    "description": "9 additional engineering, tech, innovation, and science careers (no duplicates)."
  },
  {
    "id": "all",
    "label": "All Careers",
    "shortLabel": "All Careers",
    "badge": "Complete Library",
    "recommendedFor": "all",
    "total": 34,
    "cardBg": "#E3F5E9",
    "accentBg": "#A4E0CA",
    "badgeBg": "#FFE799",
    "description": "All 34 unique Kidventure professions in one place, each with its own mentor."
  }
];

var CAREER_AGE_GROUPS = [
  {
    "id": "6-8",
    "label": "Ages 6–8",
    "shortLabel": "6–8",
    "total": 14,
    "recommendedCollection": "everyone",
    "headline": "Everyday Helpers & Curious Starters",
    "summary": "Recommends the For Everyone collection (14 shared careers), with gentler choices, short stories, and friendly guidance.",
    "cardBg": "#FFF5D6",
    "accentBg": "#FFE799",
    "badgeBg": "#C8E3A3",
    "owlTip": "Short, cozy adventures with 1 clear focus at a time!"
  },
  {
    "id": "9-10",
    "label": "Ages 9–10",
    "shortLabel": "9–10",
    "total": 11,
    "recommendedCollection": "broader",
    "headline": "Explorers, Makers & Problem Solvers",
    "summary": "Recommends Broader Exploration (11 additional careers), plus full access to For Everyone with richer trade-offs.",
    "cardBg": "#E3F2FA",
    "accentBg": "#B9DDF5",
    "badgeBg": "#F9BC92",
    "owlTip": "Balanced choices that compare two clues or needs!"
  },
  {
    "id": "11-12",
    "label": "Ages 11–12",
    "shortLabel": "11–12",
    "total": 9,
    "recommendedCollection": "specialized",
    "headline": "Innovators, Engineers & Future Leaders",
    "summary": "Recommends Specialized Exploration (9 additional careers), plus all shared careers with multi-step reasoning.",
    "cardBg": "#EFE6FA",
    "accentBg": "#CDB6EE",
    "badgeBg": "#A4E0CA",
    "owlTip": "Deeper planning with team, resource, and follow-through choices!"
  }
];

var CAREER_PALETTE_SWATCHES = [
  {
    "name": "Butter Yellow",
    "hex": "#FFE799"
  },
  {
    "name": "Honey",
    "hex": "#F7C97E"
  },
  {
    "name": "Apricot",
    "hex": "#F9BC92"
  },
  {
    "name": "Coral",
    "hex": "#F59E92"
  },
  {
    "name": "Rose",
    "hex": "#F4A9C1"
  },
  {
    "name": "Peach",
    "hex": "#FBD0B2"
  },
  {
    "name": "Lavender",
    "hex": "#CDB6EE"
  },
  {
    "name": "Periwinkle",
    "hex": "#A8B8EE"
  },
  {
    "name": "Cornflower Blue",
    "hex": "#8EAEE8"
  },
  {
    "name": "Glacier Blue",
    "hex": "#B9DDF5"
  },
  {
    "name": "Ocean Blue",
    "hex": "#83B7DA"
  },
  {
    "name": "Dusty Red",
    "hex": "#DA8E8B"
  },
  {
    "name": "Terracotta",
    "hex": "#DC9E83"
  },
  {
    "name": "Sand Beige",
    "hex": "#E5CFB5"
  },
  {
    "name": "Biscuit",
    "hex": "#DFBE9F"
  },
  {
    "name": "Pistachio",
    "hex": "#C8E3A3"
  },
  {
    "name": "Sage Green",
    "hex": "#A4C6A0"
  },
  {
    "name": "Seafoam",
    "hex": "#A4E0CA"
  },
  {
    "name": "Pale Olive",
    "hex": "#C2C88E"
  },
  {
    "name": "Orchid",
    "hex": "#D69ED8"
  },
  {
    "name": "Mulberry",
    "hex": "#BD88A8"
  },
  {
    "name": "Jade",
    "hex": "#87C7B2"
  },
  {
    "name": "Mauve",
    "hex": "#C99EB7"
  },
  {
    "name": "Wisteria",
    "hex": "#BBA4DF"
  },
  {
    "name": "Powder Blue",
    "hex": "#B2CEF0"
  },
  {
    "name": "Aqua",
    "hex": "#94DDD9"
  },
  {
    "name": "Cream Accent",
    "hex": "#FFF8EE"
  },
  {
    "name": "Hoot Outline",
    "hex": "#514168"
  }
];

var CAREER_CATEGORIES = [
  {
    "id": "helping-people",
    "label": "Helping People",
    "bg": "#FDE8F2"
  },
  {
    "id": "science-exploration",
    "label": "Science & Exploration",
    "bg": "#EFE4FC"
  },
  {
    "id": "building-technology",
    "label": "Building & Technology",
    "bg": "#E3F3FE"
  },
  {
    "id": "art-design",
    "label": "Art & Design",
    "bg": "#FFEBE0"
  },
  {
    "id": "food-nature",
    "label": "Food & Nature",
    "bg": "#E2F8EC"
  },
  {
    "id": "community-services",
    "label": "Community & Services",
    "bg": "#FFF7D6"
  },
  {
    "id": "business-innovation",
    "label": "Business & Innovation",
    "bg": "#F6ECE1"
  }
];

var CAREER_LIBRARY = [
  {
    "id": "doctor",
    "profession": "Doctor",
    "minAge": "6-8",
    "categoryId": "helping-people",
    "categoryLabel": "Helping People",
    "title": "Doctor",
    "playable": true,
    "cardBg": "#FCE5EE",
    "buttonBg": "#F4A9C1",
    "sceneSrc": "./images/scene-clinic.svg",
    "sceneAlt": "A sunny pastel doctor clinic with a window, heart sign, shelf, and plant",
    "descriptions": {
      "6-8": "Help people feel better.",
      "9-10": "Check in on patients, listen carefully, and help families stay healthy.",
      "11-12": "Care for patients through listening, teamwork, and healthy habits."
    },
    "safetyPolicy": "healthcare-no-diagnosis",
    "scenarios": [],
    "mentor": {
      "name": "Dr. Samira",
      "shortName": "Dr. Samira",
      "roleLabel": "Clinic Doctor",
      "greetings": {
        "6-8": "Hi! I'm Dr. Samira. Today you're joining my clinic team to help people feel better!",
        "9-10": "Welcome to my clinic! I'm Dr. Samira. Listening kindly helps us care for every patient.",
        "11-12": "Hello! I'm Dr. Samira. Today we'll see how doctors use curiosity, communication, and teamwork to support health."
      },
      "owlCheer": "Hoot says: Kind listening helps everyone feel safe!",
      "design": {
        "skin": "#D6A182",
        "hairStyle": "hijab",
        "hairColor": "#87C7B2",
        "outfitType": "coat",
        "outfitColor": "#FFF8EE",
        "lapelColor": "#FCE5EE",
        "accentColor": "#F4A9C1",
        "pantsColor": "#94DDD9",
        "shoeColor": "#5E7B82",
        "chestProp": "stethoscope",
        "chestPropColor": "#87C7B2",
        "prop": "clipboard",
        "propColor": "#F4A9C1",
        "defaultPose": "greeting",
        "defaultExpression": "friendly",
        "sparkles": [
          "#94DDD9",
          "#FFE799",
          "#F4A9C1"
        ]
      }
    },
    "accentBar": "#94DDD9",
    "palette": {
      "primary": "Rose",
      "primaryHex": "#F4A9C1",
      "secondary": "Aqua",
      "secondaryHex": "#94DDD9",
      "accent": "Cream",
      "accentHex": "#FFF8EE"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "Sunny Clinic Check-In Room",
      "Family Care Desk",
      "Clinic Welcome Team Hub"
    ],
    "learningObjectives": [
      "Listen kindly and notice feelings",
      "Share important concerns with a trusted grown-up",
      "Coordinate calm teamwork for visitors"
    ],
    "responsibilities": [
      "Welcome worried visitors warmly",
      "Check comfort and share notes with a grown-up",
      "Help teammates stay organized during busy clinic hours"
    ],
    "scenarioIds": [
      "doctor-worried-patient",
      "doctor-communicate-concern",
      "doctor-coordinate-support"
    ],
    "interactiveObjects": [
      "clipboard",
      "comfort-blanket",
      "clinic-schedule",
      "water-cup",
      "smile-chart"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "supportive-care"
    },
    "reflectionPrompts": [
      "How did listening carefully change the day?",
      "When is it smart to ask a trusted grown-up for help?"
    ]
  },
  {
    "id": "teacher",
    "profession": "Teacher",
    "minAge": "6-8",
    "categoryId": "helping-people",
    "categoryLabel": "Helping People",
    "title": "Teacher",
    "playable": false,
    "cardBg": "#FFF3CE",
    "buttonBg": "#F7C97E",
    "sceneSrc": "./images/scene-classroom.svg",
    "sceneAlt": "A warm pastel classroom with a chalkboard, books, and sunny window",
    "descriptions": {
      "6-8": "Help kids learn new things every day.",
      "9-10": "Plan fun lessons and help students discover their strengths.",
      "11-12": "Guide learners, encourage questions, and build a caring classroom community."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Ms. Hannah",
      "shortName": "Hannah",
      "roleLabel": "Classroom Teacher",
      "greetings": {
        "6-8": "Good morning! I'm Ms. Hannah. Let's help our class learn something exciting today!",
        "9-10": "Welcome in! I'm Ms. Hannah. Great teachers turn big ideas into fun discoveries.",
        "11-12": "Hello! I'm Ms. Hannah. Teaching is all about encouraging curiosity and helping every student shine."
      },
      "owlCheer": "Hoot says: Every question helps us grow smarter!",
      "design": {
        "skin": "#F1CAAE",
        "hairStyle": "bun",
        "hairColor": "#DC9E83",
        "outfitType": "scarf",
        "outfitColor": "#A4C6A0",
        "accentColor": "#F7C97E",
        "pantsColor": "#E5CFB5",
        "shoeColor": "#7E6455",
        "glasses": true,
        "glassesColor": "#514168",
        "eyewearStyle": "round",
        "prop": "book",
        "propColor": "#DC9E83",
        "defaultPose": "pointing",
        "defaultExpression": "smile",
        "sparkles": [
          "#F7C97E",
          "#A4C6A0",
          "#FBD0B2"
        ]
      }
    },
    "accentBar": "#A4C6A0",
    "palette": {
      "primary": "Honey",
      "primaryHex": "#F7C97E",
      "secondary": "Sage Green",
      "secondaryHex": "#A4C6A0",
      "accent": "Terracotta",
      "accentHex": "#DC9E83"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A warm pastel classroom with a chalkboard, books, and sunny window"
    ],
    "learningObjectives": [
      "Discover what a Teacher does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "book"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Teacher sounded most interesting to you?"
    ]
  },
  {
    "id": "chef",
    "profession": "Chef",
    "minAge": "6-8",
    "categoryId": "food-nature",
    "categoryLabel": "Food & Nature",
    "title": "Chef",
    "playable": false,
    "cardBg": "#FDE7D9",
    "buttonBg": "#F59E92",
    "sceneSrc": "./images/scene-kitchen.svg",
    "sceneAlt": "A cozy pastel kitchen with utensils, jars, and a sunny window",
    "descriptions": {
      "6-8": "Cook tasty meals for hungry guests.",
      "9-10": "Combine fresh ingredients and flavors to create delicious dishes.",
      "11-12": "Lead a kitchen team, plan balanced menus, and craft memorable meals."
    },
    "safetyPolicy": "kitchen-adult-help",
    "scenarios": [],
    "mentor": {
      "name": "Chef Marco",
      "shortName": "Marco",
      "roleLabel": "Head Chef",
      "greetings": {
        "6-8": "Hi there! I'm Chef Marco. Ready to imagine something yummy together?",
        "9-10": "Welcome to the kitchen! I'm Chef Marco. Cooking mixes creativity, flavor, and teamwork.",
        "11-12": "Good day! I'm Chef Marco. Today we'll look at how chefs plan menus and work together smoothly."
      },
      "owlCheer": "Hoot says: Always ask a grown-up before using the stove!",
      "design": {
        "skin": "#E0AE8D",
        "hairStyle": "tuft-crop",
        "hairColor": "#8C6D62",
        "outfitType": "apron",
        "outfitColor": "#F59E92",
        "accentColor": "#C8E3A3",
        "pantsColor": "#FFE799",
        "shoeColor": "#6B5650",
        "headgear": "chef-hat",
        "headgearColor": "#FFF8EE",
        "prop": "whisk",
        "propColor": "#F7C97E",
        "defaultPose": "celebrating",
        "defaultExpression": "proud",
        "sparkles": [
          "#F59E92",
          "#FFE799",
          "#C8E3A3"
        ]
      }
    },
    "accentBar": "#C8E3A3",
    "palette": {
      "primary": "Coral",
      "primaryHex": "#F59E92",
      "secondary": "Butter Yellow",
      "secondaryHex": "#FFE799",
      "accent": "Pistachio",
      "accentHex": "#C8E3A3"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A cozy pastel kitchen with utensils, jars, and a sunny window"
    ],
    "learningObjectives": [
      "Discover what a Chef does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "whisk"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Chef sounded most interesting to you?"
    ]
  },
  {
    "id": "firefighter",
    "profession": "Firefighter",
    "minAge": "6-8",
    "categoryId": "community-services",
    "categoryLabel": "Community & Services",
    "title": "Firefighter",
    "playable": false,
    "cardBg": "#F8E1E0",
    "buttonBg": "#DA8E8B",
    "sceneSrc": "./images/scene-community.svg",
    "sceneAlt": "A bright pastel neighborhood plaza with community buildings and sunshine",
    "descriptions": {
      "6-8": "Help keep our neighborhood safe.",
      "9-10": "Work as a team to respond to emergencies and teach fire safety.",
      "11-12": "Coordinate rescue readiness, community safety awareness, and fast teamwork."
    },
    "safetyPolicy": "emergency-awareness-only",
    "scenarios": [],
    "mentor": {
      "name": "Captain Tala",
      "shortName": "Tala",
      "roleLabel": "Fire Captain",
      "greetings": {
        "6-8": "Hi, friend! I'm Captain Tala. My team helps keep everyone safe and teaches safety rules!",
        "9-10": "Welcome! I'm Captain Tala. Firefighters rely on calm thinking, preparation, and trusting grown-up helpers.",
        "11-12": "Hello! I'm Captain Tala. We'll explore how emergency teams communicate clearly and protect communities."
      },
      "owlCheer": "Hoot says: In an emergency, always get a trusted adult!",
      "design": {
        "skin": "#CE9779",
        "hairStyle": "ponytail",
        "hairColor": "#7E565E",
        "outfitType": "uniform",
        "outfitColor": "#DA8E8B",
        "accentColor": "#FFE799",
        "buckleColor": "#FFE799",
        "pantsColor": "#8C686B",
        "shoeColor": "#514168",
        "headgear": "fire-helmet",
        "headgearColor": "#DA8E8B",
        "chestProp": "star-badge",
        "prop": "shield",
        "propColor": "#FFE799",
        "defaultPose": "greeting",
        "defaultExpression": "smile",
        "sparkles": [
          "#FFE799",
          "#DA8E8B",
          "#E5CFB5"
        ]
      }
    },
    "accentBar": "#FFE799",
    "palette": {
      "primary": "Dusty Red",
      "primaryHex": "#DA8E8B",
      "secondary": "Butter Yellow",
      "secondaryHex": "#FFE799",
      "accent": "Sand Beige",
      "accentHex": "#E5CFB5"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A bright pastel neighborhood plaza with community buildings and sunshine"
    ],
    "learningObjectives": [
      "Discover what a Firefighter does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "shield"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Firefighter sounded most interesting to you?"
    ]
  },
  {
    "id": "police-officer",
    "profession": "Police Officer",
    "minAge": "6-8",
    "categoryId": "community-services",
    "categoryLabel": "Community & Services",
    "title": "Police Officer",
    "playable": false,
    "cardBg": "#DFEAFB",
    "buttonBg": "#8EAEE8",
    "sceneSrc": "./images/scene-community.svg",
    "sceneAlt": "A calm pastel neighborhood community plaza",
    "descriptions": {
      "6-8": "Help neighbors and keep streets safe.",
      "9-10": "Support the community by listening, solving problems, and guiding traffic safely.",
      "11-12": "Promote community safety through communication, fairness, and teamwork."
    },
    "safetyPolicy": "emergency-awareness-only",
    "scenarios": [],
    "mentor": {
      "name": "Officer Omar",
      "shortName": "Omar",
      "roleLabel": "Community Officer",
      "greetings": {
        "6-8": "Hello! I'm Officer Omar. I help neighbors find their way and stay safe every day!",
        "9-10": "Hi there! I'm Officer Omar. A big part of my job is listening kindly and helping people solve problems.",
        "11-12": "Welcome! I'm Officer Omar. Community helpers focus on clear communication, fairness, and keeping places welcoming."
      },
      "owlCheer": "Hoot says: Calm words help solve big problems!",
      "design": {
        "skin": "#BA886B",
        "hairStyle": "curly-short",
        "hairColor": "#5D698B",
        "outfitType": "uniform",
        "outfitColor": "#8EAEE8",
        "accentColor": "#F7C97E",
        "buckleColor": "#F7C97E",
        "pantsColor": "#6D86B8",
        "shoeColor": "#46516E",
        "headgear": "cap",
        "headgearColor": "#8EAEE8",
        "chestProp": "star-badge",
        "defaultPose": "listening",
        "defaultExpression": "friendly",
        "sparkles": [
          "#F7C97E",
          "#B2CEF0",
          "#8EAEE8"
        ]
      }
    },
    "accentBar": "#F7C97E",
    "palette": {
      "primary": "Cornflower Blue",
      "primaryHex": "#8EAEE8",
      "secondary": "Honey",
      "secondaryHex": "#F7C97E",
      "accent": "Powder Blue",
      "accentHex": "#B2CEF0"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A calm pastel neighborhood community plaza"
    ],
    "learningObjectives": [
      "Discover what a Police Officer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "notebook"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Police Officer sounded most interesting to you?"
    ]
  },
  {
    "id": "veterinarian",
    "profession": "Veterinarian",
    "minAge": "6-8",
    "categoryId": "helping-people",
    "categoryLabel": "Helping People",
    "title": "Veterinarian",
    "playable": false,
    "cardBg": "#E3F5E9",
    "buttonBg": "#87C7B2",
    "sceneSrc": "./images/scene-clinic.svg",
    "sceneAlt": "A gentle pastel animal care clinic",
    "descriptions": {
      "6-8": "Help pets and animals feel happy and well.",
      "9-10": "Care for pets, check how animals are feeling, and teach families pet care.",
      "11-12": "Support animal wellness using gentle observation and teamwork with pet owners."
    },
    "safetyPolicy": "healthcare-no-diagnosis",
    "scenarios": [],
    "mentor": {
      "name": "Dr. Nina",
      "shortName": "Nina",
      "roleLabel": "Animal Doctor",
      "greetings": {
        "6-8": "Hi, animal friend! I'm Dr. Nina. Today we're helping pets feel cozy and cared for!",
        "9-10": "Welcome to my vet clinic! I'm Dr. Nina. Gentle voices help nervous pets relax.",
        "11-12": "Hello! I'm Dr. Nina. Veterinarians combine observation, patience, and kindness to care for animals."
      },
      "owlCheer": "Hoot says: Soft voices make furry friends brave!",
      "design": {
        "skin": "#F3CEB4",
        "hairStyle": "braids",
        "hairColor": "#C89270",
        "outfitType": "coat",
        "outfitColor": "#D8F0E6",
        "lapelColor": "#FFF8EE",
        "accentColor": "#F9BC92",
        "pantsColor": "#87C7B2",
        "shoeColor": "#5A7D70",
        "chestProp": "stethoscope",
        "chestPropColor": "#F9BC92",
        "prop": "paw",
        "propColor": "#F9BC92",
        "defaultPose": "greeting",
        "defaultExpression": "smile",
        "sparkles": [
          "#87C7B2",
          "#F9BC92",
          "#FFE799"
        ]
      }
    },
    "accentBar": "#F9BC92",
    "palette": {
      "primary": "Jade",
      "primaryHex": "#87C7B2",
      "secondary": "Apricot",
      "secondaryHex": "#F9BC92",
      "accent": "Cream",
      "accentHex": "#FFF8EE"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A gentle pastel animal care clinic"
    ],
    "learningObjectives": [
      "Discover what a Veterinarian does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "paw"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Veterinarian sounded most interesting to you?"
    ]
  },
  {
    "id": "engineer",
    "profession": "Engineer",
    "minAge": "6-8",
    "categoryId": "building-technology",
    "categoryLabel": "Building & Technology",
    "title": "Engineer",
    "playable": true,
    "cardBg": "#FFF1CA",
    "buttonBg": "#FFE799",
    "sceneSrc": "./images/scene-workshop.svg",
    "sceneAlt": "A bright pastel engineering workshop with a bridge blueprint and blocks",
    "descriptions": {
      "6-8": "Design and build clever things that work.",
      "9-10": "Plan, test, and improve creative solutions to real-world problems.",
      "11-12": "Apply design thinking and testing to invent reliable structures and tools."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Nadia",
      "shortName": "Nadia",
      "roleLabel": "Team Engineer",
      "greetings": {
        "6-8": "Good morning! I'm Nadia. Ready to imagine and build something awesome today?",
        "9-10": "Hey there! I'm Nadia, and today you're joining my engineering team. Ready to test big ideas?",
        "11-12": "Welcome! I'm Nadia. Engineers design, test, and improve ideas until they solve real problems."
      },
      "owlCheer": "Hoot says: Great builders love to test and try again!",
      "design": {
        "skin": "#E6B896",
        "hairStyle": "waves",
        "hairColor": "#7E679D",
        "outfitType": "overalls",
        "outfitColor": "#BBA4DF",
        "accentColor": "#83B7DA",
        "pantsColor": "#83B7DA",
        "shoeColor": "#514168",
        "headgear": "hardhat",
        "headgearColor": "#FFE799",
        "prop": "blueprint",
        "propColor": "#83B7DA",
        "defaultPose": "pointing",
        "defaultExpression": "friendly",
        "sparkles": [
          "#FFE799",
          "#83B7DA",
          "#BBA4DF"
        ]
      }
    },
    "accentBar": "#83B7DA",
    "palette": {
      "primary": "Butter Yellow",
      "primaryHex": "#FFE799",
      "secondary": "Ocean Blue",
      "secondaryHex": "#83B7DA",
      "accent": "Wisteria",
      "accentHex": "#BBA4DF"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "Maker Workshop",
      "Accessible Park Design Table",
      "Neighborhood Model Table"
    ],
    "learningObjectives": [
      "Test ideas safely before building",
      "Think about how everyone uses a space",
      "Balance strength, materials, and fairness"
    ],
    "responsibilities": [
      "Inspect models before testing",
      "Choose safe, helpful materials",
      "Listen to feedback and improve designs"
    ],
    "scenarioIds": [
      "engineer-model-bridge",
      "engineer-accessible-playground",
      "engineer-neighborhood-drainage"
    ],
    "interactiveObjects": [
      "blueprint",
      "wooden-blocks",
      "ramp-tile",
      "rain-tray",
      "testing-weights"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "design-iteration"
    },
    "reflectionPrompts": [
      "What did testing teach you that guessing could not?",
      "How did improving your first plan help everyone?"
    ]
  },
  {
    "id": "artist",
    "profession": "Artist",
    "minAge": "6-8",
    "categoryId": "art-design",
    "categoryLabel": "Art & Design",
    "title": "Artist",
    "playable": false,
    "cardBg": "#F7E2F7",
    "buttonBg": "#D69ED8",
    "sceneSrc": "./images/scene-studio.svg",
    "sceneAlt": "A colorful pastel art studio with framed prints and an easel",
    "descriptions": {
      "6-8": "Paint, draw, and share colorful ideas.",
      "9-10": "Use color, shape, and imagination to tell stories through art.",
      "11-12": "Create expressive artwork and visual stories using different tools and styles."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Theo",
      "shortName": "Theo",
      "roleLabel": "Studio Artist",
      "greetings": {
        "6-8": "Hi, creator! I'm Theo. Every drawing starts with one fun idea!",
        "9-10": "Welcome to my studio! I'm Theo. Artists turn feelings and ideas into color and shape.",
        "11-12": "Hello! I'm Theo. Let's explore how artists experiment with style, composition, and storytelling."
      },
      "owlCheer": "Hoot says: Every color you love belongs in your art!",
      "design": {
        "skin": "#F6D3BC",
        "hairStyle": "long-curls",
        "hairColor": "#E097AE",
        "outfitType": "apron",
        "outfitColor": "#D69ED8",
        "accentColor": "#F9BC92",
        "pantsColor": "#9BAED9",
        "shoeColor": "#6B5878",
        "headgear": "beret",
        "headgearColor": "#BD88A8",
        "prop": "palette",
        "propColor": "#D69ED8",
        "defaultPose": "celebrating",
        "defaultExpression": "proud",
        "sparkles": [
          "#D69ED8",
          "#FFE799",
          "#F9BC92"
        ]
      }
    },
    "accentBar": "#FFE799",
    "palette": {
      "primary": "Orchid",
      "primaryHex": "#D69ED8",
      "secondary": "Apricot",
      "secondaryHex": "#F9BC92",
      "accent": "Butter Yellow",
      "accentHex": "#FFE799"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A colorful pastel art studio with framed prints and an easel"
    ],
    "learningObjectives": [
      "Discover what a Artist does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "palette"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Artist sounded most interesting to you?"
    ]
  },
  {
    "id": "astronaut",
    "profession": "Astronaut",
    "minAge": "6-8",
    "categoryId": "science-exploration",
    "categoryLabel": "Science & Exploration",
    "title": "Astronaut",
    "playable": true,
    "cardBg": "#E9E2FB",
    "buttonBg": "#A8B8EE",
    "sceneSrc": "./images/scene-space-station.svg",
    "sceneAlt": "A cozy pastel space station observation deck with planets and stars",
    "descriptions": {
      "6-8": "Explore space and look at the stars.",
      "9-10": "Travel to orbit, run experiments, and solve puzzles with your crew.",
      "11-12": "Work on a space mission team conducting research and solving orbital challenges."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Commander Leo",
      "shortName": "Leo",
      "roleLabel": "Mission Commander",
      "greetings": {
        "6-8": "Welcome aboard! I'm Commander Leo. Ready to explore the stars together?",
        "9-10": "Hello, crew member! I'm Commander Leo. Teamwork keeps our space station humming!",
        "11-12": "Welcome to orbit! I'm Commander Leo. Astronauts combine calm problem-solving with science every day."
      },
      "owlCheer": "Hoot says: Teamwork shines bright in space!",
      "design": {
        "skin": "#AE7A5F",
        "hairStyle": "curly-short",
        "hairColor": "#6B74A8",
        "outfitType": "spacesuit",
        "outfitColor": "#FFF8EE",
        "accentColor": "#A8B8EE",
        "pantsColor": "#E7EEFC",
        "shoeColor": "#6E7BB0",
        "prop": "helmet-bubble",
        "propColor": "#B9DDF5",
        "defaultPose": "greeting",
        "defaultExpression": "smile",
        "sparkles": [
          "#A8B8EE",
          "#FFE799",
          "#F4A9C1"
        ]
      }
    },
    "accentBar": "#F4A9C1",
    "palette": {
      "primary": "Periwinkle",
      "primaryHex": "#A8B8EE",
      "secondary": "Glacier Blue",
      "secondaryHex": "#B9DDF5",
      "accent": "Rose",
      "accentHex": "#F4A9C1"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "Orbital Cargo Bay",
      "Station Control Deck",
      "Crew Lounge Dome"
    ],
    "learningObjectives": [
      "Stay calm and organized with limited space",
      "Double-check checklists before acting",
      "Support teammates in shared spaces"
    ],
    "responsibilities": [
      "Secure and label mission supplies",
      "Inspect friendly station alerts step by step",
      "Plan fair, fun crew routines"
    ],
    "scenarioIds": [
      "astronaut-organize-supplies",
      "astronaut-equipment-problem",
      "astronaut-team-activity"
    ],
    "interactiveObjects": [
      "supply-crate",
      "mission-checklist",
      "panel-dial",
      "water-pouch",
      "star-map"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "mission-readiness"
    },
    "reflectionPrompts": [
      "Why do checklists matter when you have limited supplies?",
      "How did teamwork help the crew solve a surprise?"
    ]
  },
  {
    "id": "farmer",
    "profession": "Farmer",
    "minAge": "6-8",
    "categoryId": "food-nature",
    "categoryLabel": "Food & Nature",
    "title": "Farmer",
    "playable": false,
    "cardBg": "#EDF4D4",
    "buttonBg": "#C2C88E",
    "sceneSrc": "./images/scene-nature.svg",
    "sceneAlt": "A sunny pastel farm with rolling green hills and a cozy barn",
    "descriptions": {
      "6-8": "Grow fresh food and care for the land.",
      "9-10": "Plant crops, watch the weather, and help gardens thrive.",
      "11-12": "Care for soil, water, and seasonal crops to feed communities sustainably."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Mateo",
      "shortName": "Mateo",
      "roleLabel": "Farm Guide",
      "greetings": {
        "6-8": "Howdy! I'm Mateo. Every big sunflower starts as one tiny seed!",
        "9-10": "Welcome to the farm! I'm Mateo. Caring for soil and sunshine helps food grow strong.",
        "11-12": "Hello! I'm Mateo. Modern farming blends nature care, observation, and smart planning."
      },
      "owlCheer": "Hoot says: Little seeds grow big with patience!",
      "design": {
        "skin": "#D9A582",
        "hairStyle": "tuft-crop",
        "hairColor": "#9EB37E",
        "outfitType": "overalls",
        "outfitColor": "#FBD0B2",
        "accentColor": "#C2C88E",
        "pantsColor": "#98AD6D",
        "shoeColor": "#785F4B",
        "headgear": "sunhat",
        "headgearColor": "#DFBE9F",
        "prop": "leaf",
        "propColor": "#A4C6A0",
        "defaultPose": "demonstrating",
        "defaultExpression": "friendly",
        "sparkles": [
          "#C2C88E",
          "#FFE799",
          "#DFBE9F"
        ]
      }
    },
    "accentBar": "#DC9E83",
    "palette": {
      "primary": "Pale Olive",
      "primaryHex": "#C2C88E",
      "secondary": "Biscuit",
      "secondaryHex": "#DFBE9F",
      "accent": "Terracotta",
      "accentHex": "#DC9E83"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A sunny pastel farm with rolling green hills and a cozy barn"
    ],
    "learningObjectives": [
      "Discover what a Farmer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "leaf"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Farmer sounded most interesting to you?"
    ]
  },
  {
    "id": "dentist",
    "profession": "Dentist",
    "minAge": "6-8",
    "categoryId": "helping-people",
    "categoryLabel": "Helping People",
    "title": "Dentist",
    "playable": false,
    "cardBg": "#DCF5F3",
    "buttonBg": "#94DDD9",
    "sceneSrc": "./images/scene-clinic.svg",
    "sceneAlt": "A bright friendly pastel dental care room",
    "descriptions": {
      "6-8": "Help keep smiles clean and bright.",
      "9-10": "Teach healthy brushing habits and care for strong teeth.",
      "11-12": "Support oral health through friendly education, prevention, and gentle care."
    },
    "safetyPolicy": "healthcare-no-diagnosis",
    "scenarios": [],
    "mentor": {
      "name": "Dr. Priya",
      "shortName": "Priya",
      "roleLabel": "Smile Dentist",
      "greetings": {
        "6-8": "Hello, bright smile! I'm Dr. Priya. Let's learn how we keep teeth super happy!",
        "9-10": "Welcome in! I'm Dr. Priya. Brushing and caring for teeth helps keep your whole body healthy.",
        "11-12": "Hi! I'm Dr. Priya. Dentistry is all about prevention, comfort, and helping patients feel confident."
      },
      "owlCheer": "Hoot says: Two minutes of brushing makes smiles sparkle!",
      "design": {
        "skin": "#C99071",
        "hairStyle": "side-swept",
        "hairColor": "#6EA9AA",
        "outfitType": "coat",
        "outfitColor": "#D8F4F2",
        "lapelColor": "#FFF8EE",
        "accentColor": "#CDB6EE",
        "pantsColor": "#94DDD9",
        "shoeColor": "#547A7D",
        "neckDetail": "lanyard",
        "neckColor": "#FBD0B2",
        "prop": "toothbrush",
        "propColor": "#F4A9C1",
        "defaultPose": "greeting",
        "defaultExpression": "proud",
        "sparkles": [
          "#94DDD9",
          "#CDB6EE",
          "#FFE799"
        ]
      }
    },
    "accentBar": "#CDB6EE",
    "palette": {
      "primary": "Aqua",
      "primaryHex": "#94DDD9",
      "secondary": "Lavender",
      "secondaryHex": "#CDB6EE",
      "accent": "Peach",
      "accentHex": "#FBD0B2"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A bright friendly pastel dental care room"
    ],
    "learningObjectives": [
      "Discover what a Dentist does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "toothbrush"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Dentist sounded most interesting to you?"
    ]
  },
  {
    "id": "pilot",
    "profession": "Pilot",
    "minAge": "6-8",
    "categoryId": "community-services",
    "categoryLabel": "Community & Services",
    "title": "Pilot",
    "playable": false,
    "cardBg": "#E0EEFA",
    "buttonBg": "#83B7DA",
    "sceneSrc": "./images/scene-community.svg",
    "sceneAlt": "A clear sunny pastel sky over a welcoming community",
    "descriptions": {
      "6-8": "Fly planes safely across the sky.",
      "9-10": "Check flight maps, weather, and instruments to guide passengers safely.",
      "11-12": "Navigate routes using checklists, weather awareness, and clear crew communication."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Captain Eva",
      "shortName": "Eva",
      "roleLabel": "Flight Captain",
      "greetings": {
        "6-8": "Ready for takeoff? I'm Captain Eva, and we fly safely above the fluffy clouds!",
        "9-10": "Welcome aboard! I'm Captain Eva. Before every flight, pilots check weather and safety lists.",
        "11-12": "Hello! I'm Captain Eva. Flying takes careful planning, teamwork, and staying calm under pressure."
      },
      "owlCheer": "Hoot says: Every smooth trip starts with a checklist!",
      "design": {
        "skin": "#ECC1A1",
        "hairStyle": "bob",
        "hairColor": "#C99F78",
        "outfitType": "uniform",
        "outfitColor": "#83B7DA",
        "accentColor": "#F7C97E",
        "buckleColor": "#F7C97E",
        "pantsColor": "#668FB0",
        "shoeColor": "#48596B",
        "neckDetail": "tie",
        "neckColor": "#E5CFB5",
        "headgear": "cap",
        "headgearColor": "#6D9BC0",
        "prop": "plane",
        "propColor": "#E5CFB5",
        "defaultPose": "pointing",
        "defaultExpression": "smile",
        "sparkles": [
          "#83B7DA",
          "#F7C97E",
          "#B9DDF5"
        ]
      }
    },
    "accentBar": "#F7C97E",
    "palette": {
      "primary": "Ocean Blue",
      "primaryHex": "#83B7DA",
      "secondary": "Sand Beige",
      "secondaryHex": "#E5CFB5",
      "accent": "Honey",
      "accentHex": "#F7C97E"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A clear sunny pastel sky over a welcoming community"
    ],
    "learningObjectives": [
      "Discover what a Pilot does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "plane"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Pilot sounded most interesting to you?"
    ]
  },
  {
    "id": "builder",
    "profession": "Builder",
    "minAge": "6-8",
    "categoryId": "building-technology",
    "categoryLabel": "Building & Technology",
    "title": "Builder",
    "playable": false,
    "cardBg": "#F7E4D3",
    "buttonBg": "#DC9E83",
    "sceneSrc": "./images/scene-workshop.svg",
    "sceneAlt": "A cheerful pastel construction workshop with blocks and blueprints",
    "descriptions": {
      "6-8": "Build sturdy homes, schools, and parks.",
      "9-10": "Measure carefully and team up to turn plans into safe buildings.",
      "11-12": "Follow blueprints, safety steps, and strong materials to construct real spaces."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Devon",
      "shortName": "Devon",
      "roleLabel": "Site Builder",
      "greetings": {
        "6-8": "Hey there! I'm Devon. Let's stack, measure, and build strong places together!",
        "9-10": "Welcome to the site! I'm Devon. Strong buildings begin with good teamwork and careful measuring.",
        "11-12": "Hi! I'm Devon. Builders turn drawings into safe spaces using precision and coordination."
      },
      "owlCheer": "Hoot says: Measure twice so your tower stands tall!",
      "design": {
        "skin": "#A57258",
        "hairStyle": "tuft-crop",
        "hairColor": "#8D634E",
        "outfitType": "overalls",
        "outfitColor": "#C8E3A3",
        "accentColor": "#DC9E83",
        "pantsColor": "#B37C63",
        "shoeColor": "#59443A",
        "headgear": "hardhat",
        "headgearColor": "#F7C97E",
        "prop": "bricks",
        "propColor": "#DC9E83",
        "defaultPose": "demonstrating",
        "defaultExpression": "friendly",
        "sparkles": [
          "#DC9E83",
          "#F7C97E",
          "#C8E3A3"
        ]
      }
    },
    "accentBar": "#C8E3A3",
    "palette": {
      "primary": "Terracotta",
      "primaryHex": "#DC9E83",
      "secondary": "Honey",
      "secondaryHex": "#F7C97E",
      "accent": "Pistachio",
      "accentHex": "#C8E3A3"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A cheerful pastel construction workshop with blocks and blueprints"
    ],
    "learningObjectives": [
      "Discover what a Builder does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "bricks"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Builder sounded most interesting to you?"
    ]
  },
  {
    "id": "baker",
    "profession": "Baker",
    "minAge": "6-8",
    "categoryId": "food-nature",
    "categoryLabel": "Food & Nature",
    "title": "Baker",
    "playable": false,
    "cardBg": "#FDE5D7",
    "buttonBg": "#FBD0B2",
    "sceneSrc": "./images/scene-kitchen.svg",
    "sceneAlt": "A sweet pastel bakery kitchen with a cake dome and jars",
    "descriptions": {
      "6-8": "Bake warm bread and joyful treats.",
      "9-10": "Measure ingredients carefully and decorate tasty cakes and pastries.",
      "11-12": "Use exact ratios, timing, and creativity to craft fresh baked goods."
    },
    "safetyPolicy": "kitchen-adult-help",
    "scenarios": [],
    "mentor": {
      "name": "Lina",
      "shortName": "Lina",
      "roleLabel": "Pastry Baker",
      "greetings": {
        "6-8": "Hi, sweet explorer! I'm Lina. Measuring flour and sugar feels a little like magic!",
        "9-10": "Welcome to the bakery! I'm Lina. Baking combines careful measuring with colorful decorating.",
        "11-12": "Hello! I'm Lina. Bakers use math, science, and creativity to get every batch just right."
      },
      "owlCheer": "Hoot says: Measuring carefully makes treats turn out great!",
      "design": {
        "skin": "#F5D4BE",
        "hairStyle": "puffs",
        "hairColor": "#E69AB2",
        "outfitType": "apron",
        "outfitColor": "#FBD0B2",
        "accentColor": "#BD88A8",
        "pantsColor": "#DFBE9F",
        "shoeColor": "#6E5263",
        "neckDetail": "bow",
        "neckColor": "#BD88A8",
        "prop": "cupcake",
        "propColor": "#F4A9C1",
        "defaultPose": "celebrating",
        "defaultExpression": "smile",
        "sparkles": [
          "#FBD0B2",
          "#BD88A8",
          "#FFE799"
        ]
      }
    },
    "accentBar": "#BD88A8",
    "palette": {
      "primary": "Peach",
      "primaryHex": "#FBD0B2",
      "secondary": "Mulberry",
      "secondaryHex": "#BD88A8",
      "accent": "Butter Yellow",
      "accentHex": "#FFE799"
    },
    "collectionId": "everyone",
    "workplaceTypes": [
      "A sweet pastel bakery kitchen with a cake dome and jars"
    ],
    "learningObjectives": [
      "Discover what a Baker does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "cupcake"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Baker sounded most interesting to you?"
    ]
  },
  {
    "id": "scientist",
    "profession": "Scientist",
    "minAge": "9-10",
    "categoryId": "science-exploration",
    "categoryLabel": "Science & Exploration",
    "title": "Scientist",
    "playable": true,
    "cardBg": "#E0F7EA",
    "buttonBg": "#A4E0CA",
    "sceneSrc": "./images/scene-science-lab.svg",
    "sceneAlt": "A cheerful pastel science lab with flasks, atom poster, and microscope",
    "descriptions": {
      "6-8": "Ask questions and test cool ideas.",
      "9-10": "Run safe experiments to discover how our world works.",
      "11-12": "Test hypotheses, collect evidence, and share discoveries carefully."
    },
    "safetyPolicy": "lab-safe-observation",
    "scenarios": [],
    "mentor": {
      "name": "Dr. Mei",
      "shortName": "Dr. Mei",
      "roleLabel": "Lab Scientist",
      "greetings": {
        "6-8": "Hello, explorer! I'm Dr. Mei. Let's look closely and discover something cool!",
        "9-10": "Welcome to my lab! I'm Dr. Mei. Every discovery begins with one curious question.",
        "11-12": "Hi! I'm Dr. Mei. Scientists test ideas carefully and learn just as much from surprises."
      },
      "owlCheer": "Hoot says: Every curious question is a clue!",
      "design": {
        "skin": "#F5D2BA",
        "hairStyle": "waves",
        "hairColor": "#6EB39C",
        "outfitType": "coat",
        "outfitColor": "#FFF8EE",
        "lapelColor": "#E0F7EA",
        "accentColor": "#D69ED8",
        "pantsColor": "#A4E0CA",
        "shoeColor": "#597A70",
        "headgear": "goggles",
        "headgearColor": "#A4E0CA",
        "prop": "beaker",
        "propColor": "#D69ED8",
        "defaultPose": "demonstrating",
        "defaultExpression": "curious",
        "sparkles": [
          "#A4E0CA",
          "#D69ED8",
          "#FFE799"
        ]
      }
    },
    "accentBar": "#D69ED8",
    "palette": {
      "primary": "Seafoam",
      "primaryHex": "#A4E0CA",
      "secondary": "Orchid",
      "secondaryHex": "#D69ED8",
      "accent": "Butter Yellow",
      "accentHex": "#FFE799"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "Sunny Greenhouse Lab",
      "Safe Materials Bench",
      "Park Weather Station"
    ],
    "learningObjectives": [
      "Observe carefully before deciding",
      "Change one thing at a time in fair tests",
      "Keep clear, honest notes about what happened"
    ],
    "responsibilities": [
      "Check plant or sample conditions first",
      "Compare safe everyday materials fairly",
      "Record and share clear observations"
    ],
    "scenarioIds": [
      "scientist-plant-growth",
      "scientist-safe-materials",
      "scientist-environmental-observation"
    ],
    "interactiveObjects": [
      "watering-can",
      "sun-notebook",
      "magnifier",
      "paper-cloth-samples",
      "weather-chart"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "fair-investigation"
    },
    "reflectionPrompts": [
      "What did you notice when you slowed down to observe?",
      "Why is changing one thing at a time helpful?"
    ]
  },
  {
    "id": "architect",
    "profession": "Architect",
    "minAge": "9-10",
    "categoryId": "building-technology",
    "categoryLabel": "Building & Technology",
    "title": "Architect",
    "playable": false,
    "cardBg": "#F2E7DA",
    "buttonBg": "#E5CFB5",
    "sceneSrc": "./images/scene-workshop.svg",
    "sceneAlt": "A bright design workshop with blueprints and models",
    "descriptions": {
      "6-8": "Draw plans for cozy homes and parks.",
      "9-10": "Design spaces that look wonderful and feel comfortable for people.",
      "11-12": "Balance art, safety, sunlight, and structure when planning real buildings."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Jonas",
      "shortName": "Jonas",
      "roleLabel": "Building Architect",
      "greetings": {
        "6-8": "Hi! I'm Jonas. I sketch homes and libraries before anyone builds them!",
        "9-10": "Welcome! I'm Jonas. Architects imagine how people move, play, and feel inside a space.",
        "11-12": "Hello! I'm Jonas. Good architecture blends creative design, light, comfort, and smart engineering."
      },
      "owlCheer": "Hoot says: Big spaces start as little sketches!",
      "design": {
        "skin": "#EBC3A6",
        "hairStyle": "side-swept",
        "hairColor": "#9B8674",
        "outfitType": "scarf",
        "outfitColor": "#E5CFB5",
        "accentColor": "#DC9E83",
        "pantsColor": "#7F9AB3",
        "shoeColor": "#5C514A",
        "glasses": true,
        "glassesColor": "#514168",
        "eyewearStyle": "square",
        "prop": "building",
        "propColor": "#83B7DA",
        "defaultPose": "thinking",
        "defaultExpression": "curious",
        "sparkles": [
          "#E5CFB5",
          "#83B7DA",
          "#DC9E83"
        ]
      }
    },
    "accentBar": "#83B7DA",
    "palette": {
      "primary": "Sand Beige",
      "primaryHex": "#E5CFB5",
      "secondary": "Ocean Blue",
      "secondaryHex": "#83B7DA",
      "accent": "Terracotta",
      "accentHex": "#DC9E83"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A bright design workshop with blueprints and models"
    ],
    "learningObjectives": [
      "Discover what a Architect does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "building"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Architect sounded most interesting to you?"
    ]
  },
  {
    "id": "mechanical-engineer",
    "profession": "Mechanical Engineer",
    "minAge": "9-10",
    "categoryId": "building-technology",
    "categoryLabel": "Building & Technology",
    "title": "Mechanical Engineer",
    "playable": false,
    "cardBg": "#E2EFF8",
    "buttonBg": "#B2CEF0",
    "sceneSrc": "./images/scene-workshop.svg",
    "sceneAlt": "A pastel mechanical studio with gears and workbenches",
    "descriptions": {
      "6-8": "Design machines that move and spin.",
      "9-10": "Build gears, wheels, and moving parts that make machines work smoothly.",
      "11-12": "Design, test, and improve mechanical systems from bicycles to wind turbines."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Tariq",
      "shortName": "Tariq",
      "roleLabel": "Mechanical Engineer",
      "greetings": {
        "6-8": "Hey! I'm Tariq. I love figuring out how wheels and gears move together!",
        "9-10": "Welcome! I'm Tariq. Mechanical engineers turn sketches into moving machines that help people.",
        "11-12": "Hi! I'm Tariq. Let's see how forces, gears, and testing make machines stronger and safer."
      },
      "owlCheer": "Hoot says: Small gears can move big things!",
      "design": {
        "skin": "#D39C7B",
        "hairStyle": "curly-short",
        "hairColor": "#667A94",
        "outfitType": "overalls",
        "outfitColor": "#F9BC92",
        "accentColor": "#B2CEF0",
        "pantsColor": "#7EA2CC",
        "shoeColor": "#514168",
        "headgear": "hardhat",
        "headgearColor": "#F9BC92",
        "prop": "gear",
        "propColor": "#C2C88E",
        "defaultPose": "demonstrating",
        "defaultExpression": "friendly",
        "sparkles": [
          "#B2CEF0",
          "#F9BC92",
          "#C2C88E"
        ]
      }
    },
    "accentBar": "#F9BC92",
    "palette": {
      "primary": "Powder Blue",
      "primaryHex": "#B2CEF0",
      "secondary": "Apricot",
      "secondaryHex": "#F9BC92",
      "accent": "Pale Olive",
      "accentHex": "#C2C88E"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A pastel mechanical studio with gears and workbenches"
    ],
    "learningObjectives": [
      "Discover what a Mechanical Engineer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "gear"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Mechanical Engineer sounded most interesting to you?"
    ]
  },
  {
    "id": "photographer",
    "profession": "Photographer",
    "minAge": "9-10",
    "categoryId": "art-design",
    "categoryLabel": "Art & Design",
    "title": "Photographer",
    "playable": false,
    "cardBg": "#FDECE0",
    "buttonBg": "#F9BC92",
    "sceneSrc": "./images/scene-studio.svg",
    "sceneAlt": "A bright pastel photography studio",
    "descriptions": {
      "6-8": "Take pictures that tell happy stories.",
      "9-10": "Notice light, angles, and tiny details to capture memorable moments.",
      "11-12": "Use framing, lighting, and storytelling to share moments from fresh perspectives."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Maya",
      "shortName": "Maya",
      "roleLabel": "Story Photographer",
      "greetings": {
        "6-8": "Say cheese! I'm Maya. Cameras help us save our favorite moments!",
        "9-10": "Hi! I'm Maya. Changing where you stand can turn an everyday moment into magic.",
        "11-12": "Welcome! I'm Maya. Photographers tell true stories using light, framing, and timing."
      },
      "owlCheer": "Hoot says: Always ask before taking someone’s picture!",
      "design": {
        "skin": "#E0AF91",
        "hairStyle": "bob",
        "hairColor": "#A66E64",
        "outfitType": "scarf",
        "outfitColor": "#F9BC92",
        "accentColor": "#C99EB7",
        "pantsColor": "#8A8296",
        "shoeColor": "#5A5266",
        "prop": "camera",
        "propColor": "#C99EB7",
        "defaultPose": "greeting",
        "defaultExpression": "smile",
        "sparkles": [
          "#F9BC92",
          "#C99EB7",
          "#B9DDF5"
        ]
      }
    },
    "accentBar": "#C99EB7",
    "palette": {
      "primary": "Apricot",
      "primaryHex": "#F9BC92",
      "secondary": "Mauve",
      "secondaryHex": "#C99EB7",
      "accent": "Glacier Blue",
      "accentHex": "#B9DDF5"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A bright pastel photography studio"
    ],
    "learningObjectives": [
      "Discover what a Photographer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "camera"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Photographer sounded most interesting to you?"
    ]
  },
  {
    "id": "marine-biologist",
    "profession": "Marine Biologist",
    "minAge": "9-10",
    "categoryId": "science-exploration",
    "categoryLabel": "Science & Exploration",
    "title": "Marine Biologist",
    "playable": false,
    "cardBg": "#DAF2F6",
    "buttonBg": "#83B7DA",
    "sceneSrc": "./images/scene-nature.svg",
    "sceneAlt": "A serene pastel ocean-inspired nature backdrop",
    "descriptions": {
      "6-8": "Explore sea creatures and ocean life.",
      "9-10": "Explore ocean life and protect sea creatures.",
      "11-12": "Study underwater ecosystems and help protect marine habitats and biodiversity."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Coral",
      "shortName": "Coral",
      "roleLabel": "Ocean Explorer",
      "greetings": {
        "6-8": "Hi! I'm Coral. Let's peek beneath the waves and meet ocean friends!",
        "9-10": "Welcome! I'm Coral. My job is to explore ocean life and help protect sea creatures.",
        "11-12": "Hello! I'm Coral. Marine biologists study reefs, currents, and sea life to keep oceans healthy."
      },
      "owlCheer": "Hoot says: Clean oceans help every sea creature thrive!",
      "design": {
        "skin": "#C89275",
        "hairStyle": "long-curls",
        "hairColor": "#5D9BB3",
        "outfitType": "scarf",
        "outfitColor": "#94DDD9",
        "accentColor": "#F59E92",
        "pantsColor": "#6C97B5",
        "shoeColor": "#4C6A7F",
        "headgear": "headband",
        "headgearColor": "#F59E92",
        "prop": "wave",
        "propColor": "#83B7DA",
        "defaultPose": "greeting",
        "defaultExpression": "proud",
        "sparkles": [
          "#B9DDF5",
          "#F59E92",
          "#94DDD9"
        ]
      }
    },
    "accentBar": "#F59E92",
    "palette": {
      "primary": "Glacier Blue",
      "primaryHex": "#B9DDF5",
      "secondary": "Coral",
      "secondaryHex": "#F59E92",
      "accent": "Aqua",
      "accentHex": "#94DDD9"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A serene pastel ocean-inspired nature backdrop"
    ],
    "learningObjectives": [
      "Discover what a Marine Biologist does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "wave"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Marine Biologist sounded most interesting to you?"
    ]
  },
  {
    "id": "fashion-designer",
    "profession": "Fashion Designer",
    "minAge": "9-10",
    "categoryId": "art-design",
    "categoryLabel": "Art & Design",
    "title": "Fashion Designer",
    "playable": false,
    "cardBg": "#F4E2EC",
    "buttonBg": "#C99EB7",
    "sceneSrc": "./images/scene-studio.svg",
    "sceneAlt": "A bright pastel fashion design studio",
    "descriptions": {
      "6-8": "Design colorful outfits for people to wear.",
      "9-10": "Sketch clothes, choose cozy fabrics, and match creative patterns.",
      "11-12": "Balance comfort, style, and sustainable materials to create wearable designs."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Zoe",
      "shortName": "Zoe",
      "roleLabel": "Fashion Designer",
      "greetings": {
        "6-8": "Hi! I'm Zoe. I sketch fun, comfy outfits using awesome colors!",
        "9-10": "Welcome to my atelier! I'm Zoe. Designing clothes means picking patterns and fabrics that fit people's lives.",
        "11-12": "Hello! I'm Zoe. Fashion designers blend creativity, comfort, and smart fabric choices."
      },
      "owlCheer": "Hoot says: Great style makes you feel comfy and proud!",
      "design": {
        "skin": "#F3CCB5",
        "hairStyle": "puffs",
        "hairColor": "#9E6A8F",
        "outfitType": "scarf",
        "outfitColor": "#C99EB7",
        "accentColor": "#C8E3A3",
        "pantsColor": "#8C687E",
        "shoeColor": "#594354",
        "headgear": "beret",
        "headgearColor": "#FFE799",
        "prop": "hanger",
        "propColor": "#F4A9C1",
        "defaultPose": "celebrating",
        "defaultExpression": "smile",
        "sparkles": [
          "#C99EB7",
          "#C8E3A3",
          "#FFE799"
        ]
      }
    },
    "accentBar": "#FFE799",
    "palette": {
      "primary": "Mauve",
      "primaryHex": "#C99EB7",
      "secondary": "Pistachio",
      "secondaryHex": "#C8E3A3",
      "accent": "Butter Yellow",
      "accentHex": "#FFE799"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A bright pastel fashion design studio"
    ],
    "learningObjectives": [
      "Discover what a Fashion Designer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "hanger"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Fashion Designer sounded most interesting to you?"
    ]
  },
  {
    "id": "journalist",
    "profession": "Journalist",
    "minAge": "9-10",
    "categoryId": "community-services",
    "categoryLabel": "Community & Services",
    "title": "Journalist",
    "playable": false,
    "cardBg": "#FBF1D9",
    "buttonBg": "#DFBE9F",
    "sceneSrc": "./images/scene-community.svg",
    "sceneAlt": "A lively pastel town square where stories happen",
    "descriptions": {
      "6-8": "Ask questions and share true stories.",
      "9-10": "Listen to neighbors, check facts, and write stories everyone can understand.",
      "11-12": "Investigate carefully, verify facts, and communicate true stories clearly."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Sam",
      "shortName": "Sam",
      "roleLabel": "News Reporter",
      "greetings": {
        "6-8": "Hi! I'm Sam. I ask great questions to share helpful news!",
        "9-10": "Hello! I'm Sam. Journalists listen closely and double-check facts before sharing a story.",
        "11-12": "Welcome! I'm Sam. Accurate storytelling helps communities stay informed and connected."
      },
      "owlCheer": "Hoot says: Good reporters check the facts first!",
      "design": {
        "skin": "#E6B799",
        "hairStyle": "tuft-crop",
        "hairColor": "#7C6459",
        "outfitType": "coat",
        "outfitColor": "#DFBE9F",
        "lapelColor": "#FFF8EE",
        "accentColor": "#8EAEE8",
        "pantsColor": "#6E7F9C",
        "shoeColor": "#514168",
        "neckDetail": "lanyard",
        "neckColor": "#F59E92",
        "glasses": true,
        "glassesColor": "#514168",
        "eyewearStyle": "round",
        "prop": "mic",
        "propColor": "#F59E92",
        "defaultPose": "speaking",
        "defaultExpression": "friendly",
        "sparkles": [
          "#DFBE9F",
          "#8EAEE8",
          "#F59E92"
        ]
      }
    },
    "accentBar": "#8EAEE8",
    "palette": {
      "primary": "Biscuit",
      "primaryHex": "#DFBE9F",
      "secondary": "Cornflower Blue",
      "secondaryHex": "#8EAEE8",
      "accent": "Coral",
      "accentHex": "#F59E92"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A lively pastel town square where stories happen"
    ],
    "learningObjectives": [
      "Discover what a Journalist does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "mic"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Journalist sounded most interesting to you?"
    ]
  },
  {
    "id": "nurse",
    "profession": "Nurse",
    "minAge": "9-10",
    "categoryId": "helping-people",
    "categoryLabel": "Helping People",
    "title": "Nurse",
    "playable": false,
    "cardBg": "#E3F2FA",
    "buttonBg": "#B9DDF5",
    "sceneSrc": "./images/scene-clinic.svg",
    "sceneAlt": "A calm pastel clinic room",
    "descriptions": {
      "6-8": "Take gentle care of people who need help.",
      "9-10": "Support patients with kindness, check-ins, and strong teamwork.",
      "11-12": "Care for patients alongside medical teams using empathy and clear communication."
    },
    "safetyPolicy": "healthcare-no-diagnosis",
    "scenarios": [],
    "mentor": {
      "name": "Nurse Ben",
      "shortName": "Ben",
      "roleLabel": "Care Nurse",
      "greetings": {
        "6-8": "Hi! I'm Nurse Ben. Helping people feel calm and cozy is my favorite part!",
        "9-10": "Welcome! I'm Nurse Ben. Nurses check in on patients and keep our whole care team connected.",
        "11-12": "Hello! I'm Nurse Ben. Today we'll explore how compassion and teamwork make clinics welcoming."
      },
      "owlCheer": "Hoot says: A friendly smile helps people feel braver!",
      "design": {
        "skin": "#F1C7AA",
        "hairStyle": "bun",
        "hairColor": "#6E9EC0",
        "outfitType": "uniform",
        "outfitColor": "#B9DDF5",
        "accentColor": "#A4E0CA",
        "buckleColor": "#F4A9C1",
        "pantsColor": "#8CB9D9",
        "shoeColor": "#5A748A",
        "headgear": "nurse-cap",
        "headgearColor": "#F4A9C1",
        "chestProp": "heart-badge",
        "chestPropColor": "#F4A9C1",
        "defaultPose": "listening",
        "defaultExpression": "friendly",
        "sparkles": [
          "#B9DDF5",
          "#F4A9C1",
          "#A4E0CA"
        ]
      }
    },
    "accentBar": "#F4A9C1",
    "palette": {
      "primary": "Glacier Blue",
      "primaryHex": "#B9DDF5",
      "secondary": "Rose",
      "secondaryHex": "#F4A9C1",
      "accent": "Seafoam",
      "accentHex": "#A4E0CA"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A calm pastel clinic room"
    ],
    "learningObjectives": [
      "Discover what a Nurse does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "notebook"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Nurse sounded most interesting to you?"
    ]
  },
  {
    "id": "product-designer",
    "profession": "Product Designer",
    "minAge": "9-10",
    "categoryId": "art-design",
    "categoryLabel": "Art & Design",
    "title": "Product Designer",
    "playable": false,
    "cardBg": "#EDE5FA",
    "buttonBg": "#CDB6EE",
    "sceneSrc": "./images/scene-innovation.svg",
    "sceneAlt": "A creative pastel product design studio",
    "descriptions": {
      "6-8": "Make everyday things easier and more fun.",
      "9-10": "Sketch and test toys, backpacks, and tools so people love using them.",
      "11-12": "Combine empathy, sketching, and testing to design useful everyday products."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Aria",
      "shortName": "Aria",
      "roleLabel": "Product Designer",
      "greetings": {
        "6-8": "Hi! I'm Aria. I think up comfy, clever designs for everyday things!",
        "9-10": "Welcome! I'm Aria. Product designers listen to what people need before sketching new ideas.",
        "11-12": "Hello! I'm Aria. Every thoughtful product starts by watching how people use it and improving it."
      },
      "owlCheer": "Hoot says: Great design starts with listening!",
      "design": {
        "skin": "#D9A587",
        "hairStyle": "ponytail",
        "hairColor": "#9E80C7",
        "outfitType": "scarf",
        "outfitColor": "#CDB6EE",
        "accentColor": "#FBD0B2",
        "pantsColor": "#7E709C",
        "shoeColor": "#514168",
        "glasses": true,
        "glassesColor": "#87C7B2",
        "eyewearStyle": "square",
        "prop": "bulb",
        "propColor": "#FFE799",
        "defaultPose": "thinking",
        "defaultExpression": "curious",
        "sparkles": [
          "#CDB6EE",
          "#FBD0B2",
          "#87C7B2"
        ]
      }
    },
    "accentBar": "#F9BC92",
    "palette": {
      "primary": "Lavender",
      "primaryHex": "#CDB6EE",
      "secondary": "Peach",
      "secondaryHex": "#FBD0B2",
      "accent": "Jade",
      "accentHex": "#87C7B2"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A creative pastel product design studio"
    ],
    "learningObjectives": [
      "Discover what a Product Designer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "bulb"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Product Designer sounded most interesting to you?"
    ]
  },
  {
    "id": "environmental-scientist",
    "profession": "Environmental Scientist",
    "minAge": "9-10",
    "categoryId": "food-nature",
    "categoryLabel": "Food & Nature",
    "title": "Environmental Scientist",
    "playable": false,
    "cardBg": "#E6F1E2",
    "buttonBg": "#A4C6A0",
    "sceneSrc": "./images/scene-nature.svg",
    "sceneAlt": "A lush pastel nature park with clean skies and hills",
    "descriptions": {
      "6-8": "Help keep trees, air, and rivers clean.",
      "9-10": "Study nature and help communities protect clean air, water, and wildlife.",
      "11-12": "Use observation and science to solve environmental challenges and protect habitats."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Sora",
      "shortName": "Sora",
      "roleLabel": "Nature Scientist",
      "greetings": {
        "6-8": "Hi! I'm Sora. Let's learn how we can take care of our green planet!",
        "9-10": "Welcome outdoors! I'm Sora. Every river and forest gives us clues about how nature is doing.",
        "11-12": "Hello! I'm Sora. Environmental scientists collect data to protect ecosystems for the future."
      },
      "owlCheer": "Hoot says: Small green choices help the whole Earth!",
      "design": {
        "skin": "#F0C8AC",
        "hairStyle": "braids",
        "hairColor": "#72996E",
        "outfitType": "scarf",
        "outfitColor": "#A4C6A0",
        "accentColor": "#F7C97E",
        "pantsColor": "#7B8C68",
        "shoeColor": "#56614A",
        "prop": "leaf",
        "propColor": "#C8E3A3",
        "defaultPose": "greeting",
        "defaultExpression": "smile",
        "sparkles": [
          "#A4C6A0",
          "#C2C88E",
          "#F7C97E"
        ]
      }
    },
    "accentBar": "#F7C97E",
    "palette": {
      "primary": "Sage Green",
      "primaryHex": "#A4C6A0",
      "secondary": "Pale Olive",
      "secondaryHex": "#C2C88E",
      "accent": "Honey",
      "accentHex": "#F7C97E"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A lush pastel nature park with clean skies and hills"
    ],
    "learningObjectives": [
      "Discover what a Environmental Scientist does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "leaf"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Environmental Scientist sounded most interesting to you?"
    ]
  },
  {
    "id": "pharmacist",
    "profession": "Pharmacist",
    "minAge": "9-10",
    "categoryId": "helping-people",
    "categoryLabel": "Helping People",
    "title": "Pharmacist",
    "playable": false,
    "cardBg": "#E2F2EC",
    "buttonBg": "#C8E3A3",
    "sceneSrc": "./images/scene-clinic.svg",
    "sceneAlt": "A neat pastel pharmacy and wellness room",
    "descriptions": {
      "6-8": "Help grown-ups keep medicine safe.",
      "9-10": "Help families understand safe health routines alongside doctors.",
      "11-12": "Double-check safety details and guide adults on safe wellness care."
    },
    "safetyPolicy": "healthcare-no-medication-advice",
    "scenarios": [],
    "mentor": {
      "name": "Dr. Kenji",
      "shortName": "Kenji",
      "roleLabel": "Community Pharmacist",
      "greetings": {
        "6-8": "Hello! I'm Dr. Kenji. Only grown-ups ever handle medicine, and I help keep them informed!",
        "9-10": "Welcome! I'm Dr. Kenji. Pharmacists double-check safety so families get the right guidance.",
        "11-12": "Hi! I'm Dr. Kenji. Precision, teamwork with doctors, and clear safety communication matter every day."
      },
      "owlCheer": "Hoot says: Always ask a trusted grown-up about medicine!",
      "design": {
        "skin": "#F2CCB0",
        "hairStyle": "side-swept",
        "hairColor": "#7B9E83",
        "outfitType": "coat",
        "outfitColor": "#FFF8EE",
        "lapelColor": "#ECF7DF",
        "accentColor": "#C8E3A3",
        "pantsColor": "#86A891",
        "shoeColor": "#597362",
        "neckDetail": "bow",
        "neckColor": "#BD88A8",
        "glasses": true,
        "glassesColor": "#514168",
        "eyewearStyle": "round",
        "prop": "pill-bottle",
        "propColor": "#BD88A8",
        "defaultPose": "demonstrating",
        "defaultExpression": "friendly",
        "sparkles": [
          "#C8E3A3",
          "#BD88A8",
          "#FFE799"
        ]
      }
    },
    "accentBar": "#BD88A8",
    "palette": {
      "primary": "Pistachio",
      "primaryHex": "#C8E3A3",
      "secondary": "Mulberry",
      "secondaryHex": "#BD88A8",
      "accent": "Cream",
      "accentHex": "#FFF8EE"
    },
    "collectionId": "broader",
    "workplaceTypes": [
      "A neat pastel pharmacy and wellness room"
    ],
    "learningObjectives": [
      "Discover what a Pharmacist does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "pill-bottle"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Pharmacist sounded most interesting to you?"
    ]
  },
  {
    "id": "civil-engineer",
    "profession": "Civil Engineer",
    "minAge": "11-12",
    "categoryId": "building-technology",
    "categoryLabel": "Building & Technology",
    "title": "Civil Engineer",
    "playable": false,
    "cardBg": "#EFE5D8",
    "buttonBg": "#C2C88E",
    "sceneSrc": "./images/scene-workshop.svg",
    "sceneAlt": "A pastel engineering studio featuring bridge blueprints",
    "descriptions": {
      "6-8": "Help plan strong bridges and roads.",
      "9-10": "Plan safe bridges, parks, and water systems for neighborhoods.",
      "11-12": "Design safe bridges, roads, and public systems that connect whole cities."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "David",
      "shortName": "David",
      "roleLabel": "Civil Engineer",
      "greetings": {
        "6-8": "Hi! I'm David. I help plan sturdy bridges so everyone can cross safely!",
        "9-10": "Welcome! I'm David. Civil engineers design roads, bridges, and parks for whole towns.",
        "11-12": "Hello! I'm David. Civil engineers balance strength, cost, and safety to build community infrastructure."
      },
      "owlCheer": "Hoot says: Great bridges keep communities connected!",
      "design": {
        "skin": "#BC8B70",
        "hairStyle": "tuft-crop",
        "hairColor": "#827264",
        "outfitType": "uniform",
        "outfitColor": "#E5CFB5",
        "accentColor": "#A4C6A0",
        "buckleColor": "#DC9E83",
        "pantsColor": "#8A7768",
        "shoeColor": "#52463E",
        "headgear": "hardhat",
        "headgearColor": "#E5CFB5",
        "prop": "blueprint",
        "propColor": "#DC9E83",
        "defaultPose": "pointing",
        "defaultExpression": "friendly",
        "sparkles": [
          "#E5CFB5",
          "#DC9E83",
          "#A4C6A0"
        ]
      }
    },
    "accentBar": "#DC9E83",
    "palette": {
      "primary": "Sand Beige",
      "primaryHex": "#E5CFB5",
      "secondary": "Terracotta",
      "secondaryHex": "#DC9E83",
      "accent": "Sage Green",
      "accentHex": "#A4C6A0"
    },
    "collectionId": "specialized",
    "workplaceTypes": [
      "A pastel engineering studio featuring bridge blueprints"
    ],
    "learningObjectives": [
      "Discover what a Civil Engineer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "blueprint"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Civil Engineer sounded most interesting to you?"
    ]
  },
  {
    "id": "software-engineer",
    "profession": "Software Engineer",
    "minAge": "11-12",
    "categoryId": "building-technology",
    "categoryLabel": "Building & Technology",
    "title": "Software Engineer",
    "playable": false,
    "cardBg": "#E1ECFC",
    "buttonBg": "#8EAEE8",
    "sceneSrc": "./images/scene-tech-hub.svg",
    "sceneAlt": "A friendly pastel software studio with clean screens and charts",
    "descriptions": {
      "6-8": "Write instructions that help computers do cool things.",
      "9-10": "Build helpful apps and programs step by step.",
      "11-12": "Create apps and programs that solve everyday problems."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Riya",
      "shortName": "Riya",
      "roleLabel": "Software Engineer",
      "greetings": {
        "6-8": "Hi! I'm Riya. I give computers friendly instructions to make fun apps!",
        "9-10": "Welcome! I'm Riya. Software engineers break big problems into tiny, logical steps.",
        "11-12": "Hey! I'm Riya. Today we'll explore how writing code turns everyday ideas into helpful apps."
      },
      "owlCheer": "Hoot says: Big programs are built one small step at a time!",
      "design": {
        "skin": "#D69E80",
        "hairStyle": "bob",
        "hairColor": "#5E79B5",
        "outfitType": "scarf",
        "outfitColor": "#8EAEE8",
        "accentColor": "#A4E0CA",
        "pantsColor": "#63769E",
        "shoeColor": "#46516E",
        "glasses": true,
        "glassesColor": "#514168",
        "eyewearStyle": "square",
        "prop": "laptop",
        "propColor": "#F59E92",
        "defaultPose": "demonstrating",
        "defaultExpression": "curious",
        "sparkles": [
          "#8EAEE8",
          "#A4E0CA",
          "#F59E92"
        ]
      }
    },
    "accentBar": "#A4E0CA",
    "palette": {
      "primary": "Cornflower Blue",
      "primaryHex": "#8EAEE8",
      "secondary": "Seafoam",
      "secondaryHex": "#A4E0CA",
      "accent": "Coral",
      "accentHex": "#F59E92"
    },
    "collectionId": "specialized",
    "workplaceTypes": [
      "A friendly pastel software studio with clean screens and charts"
    ],
    "learningObjectives": [
      "Discover what a Software Engineer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "laptop"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Software Engineer sounded most interesting to you?"
    ]
  },
  {
    "id": "cybersecurity-specialist",
    "profession": "Cybersecurity Specialist",
    "minAge": "11-12",
    "categoryId": "building-technology",
    "categoryLabel": "Building & Technology",
    "title": "Cybersecurity Specialist",
    "playable": false,
    "cardBg": "#EAE4FA",
    "buttonBg": "#BBA4DF",
    "sceneSrc": "./images/scene-tech-hub.svg",
    "sceneAlt": "A calm pastel digital safety studio",
    "descriptions": {
      "6-8": "Help keep passwords and devices safe.",
      "9-10": "Spot sneaky online tricks and protect private information.",
      "11-12": "Help keep people and information safe online."
    },
    "safetyPolicy": "cyber-defensive-safety-only",
    "scenarios": [],
    "mentor": {
      "name": "Amira",
      "shortName": "Amira",
      "roleLabel": "Digital Safety Guide",
      "greetings": {
        "6-8": "Hi! I'm Amira. I help keep computers safe like a friendly digital guard!",
        "9-10": "Welcome! I'm Amira. My job is spotting tricks and keeping private information safe online.",
        "11-12": "Hi! My job is to help keep people safe online. Today we'll explore how to spot problems and protect information!"
      },
      "owlCheer": "Hoot says: Keep your passwords secret and ask an adult if unsure!",
      "design": {
        "skin": "#CE987C",
        "hairStyle": "hijab",
        "hairColor": "#7E6BA8",
        "outfitType": "coat",
        "outfitColor": "#DDD3F5",
        "lapelColor": "#FFF8EE",
        "accentColor": "#87C7B2",
        "pantsColor": "#6F6494",
        "shoeColor": "#514168",
        "neckDetail": "lanyard",
        "neckColor": "#87C7B2",
        "prop": "shield",
        "propColor": "#87C7B2",
        "defaultPose": "greeting",
        "defaultExpression": "proud",
        "sparkles": [
          "#BBA4DF",
          "#87C7B2",
          "#B9DDF5"
        ]
      }
    },
    "accentBar": "#87C7B2",
    "palette": {
      "primary": "Wisteria",
      "primaryHex": "#BBA4DF",
      "secondary": "Jade",
      "secondaryHex": "#87C7B2",
      "accent": "Glacier Blue",
      "accentHex": "#B9DDF5"
    },
    "collectionId": "specialized",
    "workplaceTypes": [
      "A calm pastel digital safety studio"
    ],
    "learningObjectives": [
      "Discover what a Cybersecurity Specialist does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "shield"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Cybersecurity Specialist sounded most interesting to you?"
    ]
  },
  {
    "id": "robotics-engineer",
    "profession": "Robotics Engineer",
    "minAge": "11-12",
    "categoryId": "building-technology",
    "categoryLabel": "Building & Technology",
    "title": "Robotics Engineer",
    "playable": false,
    "cardBg": "#DDF4F1",
    "buttonBg": "#87C7B2",
    "sceneSrc": "./images/scene-tech-hub.svg",
    "sceneAlt": "A pastel robotics workshop with friendly sensors and screens",
    "descriptions": {
      "6-8": "Build friendly helper robots.",
      "9-10": "Connect motors, sensors, and simple code so robots can help out.",
      "11-12": "Design, build, and program smart machines that sense and assist in the real world."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Milo",
      "shortName": "Milo",
      "roleLabel": "Robotics Engineer",
      "greetings": {
        "6-8": "Hi! I'm Milo. Meet my helper robot buddy!",
        "9-10": "Welcome to the lab! I'm Milo. Robots combine building, sensors, and simple instructions.",
        "11-12": "Hello! I'm Milo. Robotics engineers blend mechanics, electronics, and code to solve tricky tasks."
      },
      "owlCheer": "Hoot says: Testing teaches a robot how to improve!",
      "design": {
        "skin": "#F0C5A7",
        "hairStyle": "curly-short",
        "hairColor": "#5B9E98",
        "outfitType": "overalls",
        "outfitColor": "#FFE799",
        "accentColor": "#87C7B2",
        "pantsColor": "#629E8B",
        "shoeColor": "#4B6E64",
        "headgear": "goggles",
        "headgearColor": "#DA8E8B",
        "prop": "robot",
        "propColor": "#94DDD9",
        "defaultPose": "demonstrating",
        "defaultExpression": "smile",
        "sparkles": [
          "#94DDD9",
          "#F7C97E",
          "#DA8E8B"
        ]
      }
    },
    "accentBar": "#F7C97E",
    "palette": {
      "primary": "Aqua",
      "primaryHex": "#94DDD9",
      "secondary": "Honey",
      "secondaryHex": "#F7C97E",
      "accent": "Dusty Red",
      "accentHex": "#DA8E8B"
    },
    "collectionId": "specialized",
    "workplaceTypes": [
      "A pastel robotics workshop with friendly sensors and screens"
    ],
    "learningObjectives": [
      "Discover what a Robotics Engineer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "robot"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Robotics Engineer sounded most interesting to you?"
    ]
  },
  {
    "id": "entrepreneur",
    "profession": "Entrepreneur",
    "minAge": "11-12",
    "categoryId": "business-innovation",
    "categoryLabel": "Business & Innovation",
    "title": "Entrepreneur",
    "playable": false,
    "cardBg": "#FBEED1",
    "buttonBg": "#F7C97E",
    "sceneSrc": "./images/scene-innovation.svg",
    "sceneAlt": "A sunny pastel innovation workspace with idea boards",
    "descriptions": {
      "6-8": "Turn helpful ideas into little projects.",
      "9-10": "Spot a need, make a smart plan, and share a new idea with others.",
      "11-12": "Spot community needs, plan creatively, and launch helpful new ideas or businesses."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Clara",
      "shortName": "Clara",
      "roleLabel": "Startup Founder",
      "greetings": {
        "6-8": "Hi! I'm Clara. I turn helpful ideas into real projects!",
        "9-10": "Welcome! I'm Clara. Entrepreneurs listen closely to what people need and plan creative solutions.",
        "11-12": "Hello! I'm Clara. Building a new venture takes imagination, planning, feedback, and teamwork."
      },
      "owlCheer": "Hoot says: Every big idea starts with helping someone!",
      "design": {
        "skin": "#E8BC9F",
        "hairStyle": "ponytail",
        "hairColor": "#A6754B",
        "outfitType": "coat",
        "outfitColor": "#F7C97E",
        "lapelColor": "#FFF8EE",
        "accentColor": "#BD88A8",
        "pantsColor": "#9C8472",
        "shoeColor": "#5E4F44",
        "neckDetail": "tie",
        "neckColor": "#BD88A8",
        "prop": "bulb",
        "propColor": "#FFE799",
        "defaultPose": "celebrating",
        "defaultExpression": "proud",
        "sparkles": [
          "#F7C97E",
          "#BD88A8",
          "#DFBE9F"
        ]
      }
    },
    "accentBar": "#BD88A8",
    "palette": {
      "primary": "Honey",
      "primaryHex": "#F7C97E",
      "secondary": "Mulberry",
      "secondaryHex": "#BD88A8",
      "accent": "Biscuit",
      "accentHex": "#DFBE9F"
    },
    "collectionId": "specialized",
    "workplaceTypes": [
      "A sunny pastel innovation workspace with idea boards"
    ],
    "learningObjectives": [
      "Discover what a Entrepreneur does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "bulb"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Entrepreneur sounded most interesting to you?"
    ]
  },
  {
    "id": "game-developer",
    "profession": "Game Developer",
    "minAge": "11-12",
    "categoryId": "business-innovation",
    "categoryLabel": "Business & Innovation",
    "title": "Game Developer",
    "playable": false,
    "cardBg": "#F2E2F7",
    "buttonBg": "#D69ED8",
    "sceneSrc": "./images/scene-innovation.svg",
    "sceneAlt": "A cheerful pastel game design studio with sticky notes and bright screens",
    "descriptions": {
      "6-8": "Imagine fun games, rules, and worlds.",
      "9-10": "Design characters, rules, and levels that are fair and fun to play.",
      "11-12": "Combine storytelling, art, rules, and coding to build interactive games."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Noah",
      "shortName": "Noah",
      "roleLabel": "Game Developer",
      "greetings": {
        "6-8": "Hey, player! I'm Noah. Let's invent fun worlds and fair game rules!",
        "9-10": "Welcome! I'm Noah. Game developers test their levels over and over so they feel joyful.",
        "11-12": "Hi! I'm Noah. Making a great game blends coding, visual art, pacing, and listening to players."
      },
      "owlCheer": "Hoot says: The best games are fun for everyone to try!",
      "design": {
        "skin": "#C48F73",
        "hairStyle": "tuft-crop",
        "hairColor": "#926CB5",
        "outfitType": "scarf",
        "outfitColor": "#D69ED8",
        "accentColor": "#94DDD9",
        "pantsColor": "#6F78AB",
        "shoeColor": "#514168",
        "headgear": "headset",
        "headgearColor": "#A8B8EE",
        "prop": "controller",
        "propColor": "#A8B8EE",
        "defaultPose": "greeting",
        "defaultExpression": "smile",
        "sparkles": [
          "#D69ED8",
          "#A8B8EE",
          "#94DDD9"
        ]
      }
    },
    "accentBar": "#94DDD9",
    "palette": {
      "primary": "Orchid",
      "primaryHex": "#D69ED8",
      "secondary": "Periwinkle",
      "secondaryHex": "#A8B8EE",
      "accent": "Aqua",
      "accentHex": "#94DDD9"
    },
    "collectionId": "specialized",
    "workplaceTypes": [
      "A cheerful pastel game design studio with sticky notes and bright screens"
    ],
    "learningObjectives": [
      "Discover what a Game Developer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "controller"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Game Developer sounded most interesting to you?"
    ]
  },
  {
    "id": "aerospace-engineer",
    "profession": "Aerospace Engineer",
    "minAge": "11-12",
    "categoryId": "science-exploration",
    "categoryLabel": "Science & Exploration",
    "title": "Aerospace Engineer",
    "playable": false,
    "cardBg": "#E3E7FC",
    "buttonBg": "#A8B8EE",
    "sceneSrc": "./images/scene-space-station.svg",
    "sceneAlt": "A pastel aerospace deck overlooking stars and planets",
    "descriptions": {
      "6-8": "Design planes and rockets that fly high.",
      "9-10": "Plan lightweight wings and spacecraft built for air and space.",
      "11-12": "Design and test aircraft, satellites, and spacecraft for safe flight."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Elena",
      "shortName": "Elena",
      "roleLabel": "Aerospace Engineer",
      "greetings": {
        "6-8": "Hi! I'm Elena. I design clever rockets and airplanes!",
        "9-10": "Welcome! I'm Elena. Aerospace engineers test how air moves over wings and rockets.",
        "11-12": "Hello! I'm Elena. Every spacecraft and plane starts with careful math, models, and testing."
      },
      "owlCheer": "Hoot says: Aim high and test every wing!",
      "design": {
        "skin": "#F3CDB4",
        "hairStyle": "bun",
        "hairColor": "#6775B8",
        "outfitType": "coat",
        "outfitColor": "#B2CEF0",
        "lapelColor": "#FFF8EE",
        "accentColor": "#F59E92",
        "pantsColor": "#6A79B0",
        "shoeColor": "#485178",
        "neckDetail": "lanyard",
        "neckColor": "#F59E92",
        "prop": "rocket",
        "propColor": "#F59E92",
        "defaultPose": "pointing",
        "defaultExpression": "proud",
        "sparkles": [
          "#A8B8EE",
          "#F59E92",
          "#FFE799"
        ]
      }
    },
    "accentBar": "#F59E92",
    "palette": {
      "primary": "Periwinkle",
      "primaryHex": "#A8B8EE",
      "secondary": "Coral",
      "secondaryHex": "#F59E92",
      "accent": "Butter Yellow",
      "accentHex": "#FFE799"
    },
    "collectionId": "specialized",
    "workplaceTypes": [
      "A pastel aerospace deck overlooking stars and planets"
    ],
    "learningObjectives": [
      "Discover what a Aerospace Engineer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "rocket"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Aerospace Engineer sounded most interesting to you?"
    ]
  },
  {
    "id": "renewable-energy-engineer",
    "profession": "Renewable Energy Engineer",
    "minAge": "11-12",
    "categoryId": "food-nature",
    "categoryLabel": "Food & Nature",
    "title": "Renewable Energy Engineer",
    "playable": false,
    "cardBg": "#E3F6E6",
    "buttonBg": "#A4E0CA",
    "sceneSrc": "./images/scene-nature.svg",
    "sceneAlt": "A bright pastel hillside with clean skies",
    "descriptions": {
      "6-8": "Use sun and wind to make clean power.",
      "9-10": "Design solar panels and wind turbines that power homes cleanly.",
      "11-12": "Build clean-energy systems using sunlight, wind, and smart engineering."
    },
    "safetyPolicy": "general-safe",
    "scenarios": [],
    "mentor": {
      "name": "Yusuf",
      "shortName": "Yusuf",
      "roleLabel": "Clean Energy Engineer",
      "greetings": {
        "6-8": "Hi! I'm Yusuf. Sunbeams and breezes help us make clean power!",
        "9-10": "Welcome! I'm Yusuf. We harness wind and sunshine to keep neighborhoods bright and green.",
        "11-12": "Hello! I'm Yusuf. Renewable energy engineers design smarter ways to store and share clean power."
      },
      "owlCheer": "Hoot says: Sunshine and wind are nature’s teamwork!",
      "design": {
        "skin": "#CE9675",
        "hairStyle": "side-swept",
        "hairColor": "#5E9A84",
        "outfitType": "overalls",
        "outfitColor": "#B2CEF0",
        "accentColor": "#A4E0CA",
        "pantsColor": "#6EA38D",
        "shoeColor": "#4E6E61",
        "prop": "wind",
        "propColor": "#C2C88E",
        "defaultPose": "demonstrating",
        "defaultExpression": "smile",
        "sparkles": [
          "#A4E0CA",
          "#FFE799",
          "#B2CEF0"
        ]
      }
    },
    "accentBar": "#FFE799",
    "palette": {
      "primary": "Seafoam",
      "primaryHex": "#A4E0CA",
      "secondary": "Pale Olive",
      "secondaryHex": "#C2C88E",
      "accent": "Powder Blue",
      "accentHex": "#B2CEF0"
    },
    "collectionId": "specialized",
    "workplaceTypes": [
      "A bright pastel hillside with clean skies"
    ],
    "learningObjectives": [
      "Discover what a Renewable Energy Engineer does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "wind"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Renewable Energy Engineer sounded most interesting to you?"
    ]
  },
  {
    "id": "forensic-scientist",
    "profession": "Forensic Scientist",
    "minAge": "11-12",
    "categoryId": "science-exploration",
    "categoryLabel": "Science & Exploration",
    "title": "Forensic Scientist",
    "playable": false,
    "cardBg": "#EFE1EB",
    "buttonBg": "#BD88A8",
    "sceneSrc": "./images/scene-science-lab.svg",
    "sceneAlt": "A clean pastel mystery-solving science lab",
    "descriptions": {
      "6-8": "Look at clues closely like a science detective.",
      "9-10": "Examine patterns and small clues to help answer puzzling questions.",
      "11-12": "Use careful observation, evidence, and science to solve real-world mysteries."
    },
    "safetyPolicy": "general-safe-no-graphic",
    "scenarios": [],
    "mentor": {
      "name": "Nadia K.",
      "shortName": "Nadia K.",
      "roleLabel": "Lab Detective",
      "greetings": {
        "6-8": "Hello! I'm Nadia K. I look closely at tiny clues to solve puzzles!",
        "9-10": "Welcome to the lab! I'm Nadia K. Forensic scientists piece together tiny clues using patience.",
        "11-12": "Hi! I'm Nadia K. Forensic science combines careful observation, logic, and fair evidence checking."
      },
      "owlCheer": "Hoot says: Tiny details often tell the biggest story!",
      "design": {
        "skin": "#E6B99B",
        "hairStyle": "braids",
        "hairColor": "#8C5E7B",
        "outfitType": "coat",
        "outfitColor": "#F2E6EE",
        "lapelColor": "#FFF8EE",
        "accentColor": "#B9DDF5",
        "pantsColor": "#7E6478",
        "shoeColor": "#514168",
        "glasses": true,
        "glassesColor": "#514168",
        "eyewearStyle": "round",
        "prop": "magnifier",
        "propColor": "#BD88A8",
        "defaultPose": "thinking",
        "defaultExpression": "curious",
        "sparkles": [
          "#BD88A8",
          "#B9DDF5",
          "#FFE799"
        ]
      }
    },
    "accentBar": "#B9DDF5",
    "palette": {
      "primary": "Mulberry",
      "primaryHex": "#BD88A8",
      "secondary": "Glacier Blue",
      "secondaryHex": "#B9DDF5",
      "accent": "Mauve",
      "accentHex": "#C99EB7"
    },
    "collectionId": "specialized",
    "workplaceTypes": [
      "A clean pastel mystery-solving science lab"
    ],
    "learningObjectives": [
      "Discover what a Forensic Scientist does each day",
      "Practice curiosity, kindness, and teamwork"
    ],
    "responsibilities": [
      "Explore tools and workspace",
      "Help people solve everyday challenges"
    ],
    "scenarioIds": [],
    "interactiveObjects": [
      "magnifier"
    ],
    "consequenceRules": {
      "supportsDelayedCarryover": true,
      "supportsRepair": true,
      "mode": "preview-only"
    },
    "reflectionPrompts": [
      "What part of being a Forensic Scientist sounded most interesting to you?"
    ]
  }
];

function normalizeAgeGroup(rawAgeGroup) {
  var val = String(rawAgeGroup || '').trim();
  if (val === '6-8' || val === '9-10' || val === '11-12' || val === '6-12') {
    return val;
  }
  return '6-8';
}

function getEffectiveTierForAge(ageGroup, explorationTier) {
  if (explorationTier === '6-8' || explorationTier === '9-10' || explorationTier === '11-12') {
    return explorationTier;
  }
  var normalized = normalizeAgeGroup(ageGroup);
  if (normalized === '6-12') {
    return '6-8';
  }
  return normalized;
}

function getRecommendedCollectionForAge(ageTier) {
  if (ageTier === '9-10') return 'broader';
  if (ageTier === '11-12') return 'specialized';
  return 'everyone';
}

function getCollectionById(collectionId) {
  for (var i = 0; i < CAREER_COLLECTIONS.length; i++) {
    if (CAREER_COLLECTIONS[i].id === collectionId) {
      return CAREER_COLLECTIONS[i];
    }
  }
  return CAREER_COLLECTIONS[0];
}

function getCareersByCollection(collectionId) {
  if (!collectionId || collectionId === 'all') {
    return CAREER_LIBRARY.slice();
  }
  var list = [];
  for (var i = 0; i < CAREER_LIBRARY.length; i++) {
    if (CAREER_LIBRARY[i].collectionId === collectionId) {
      list.push(CAREER_LIBRARY[i]);
    }
  }
  return list;
}

function getCollectionCount(collectionId) {
  return getCareersByCollection(collectionId).length;
}

// Legacy cumulative helper retained for mentor-comparison.html & backward compatibility
function getCareersForAge(ageGroup, explorationTier) {
  var tier = getEffectiveTierForAge(ageGroup, explorationTier);
  var maxRank = AGE_TIER_RANK[tier] || 1;
  var list = [];
  for (var i = 0; i < CAREER_LIBRARY.length; i++) {
    var career = CAREER_LIBRARY[i];
    var careerRank = AGE_TIER_RANK[career.minAge] || 1;
    if (careerRank <= maxRank) {
      list.push(career);
    }
  }
  return list;
}

function getCareerCountForAge(tier) {
  return getCareersForAge(tier).length;
}

function getCategoriesForCareers(careers) {
  var present = {};
  for (var i = 0; i < careers.length; i++) {
    present[careers[i].categoryId] = true;
  }
  var result = [];
  for (var j = 0; j < CAREER_CATEGORIES.length; j++) {
    if (present[CAREER_CATEGORIES[j].id]) {
      result.push(CAREER_CATEGORIES[j]);
    }
  }
  return result;
}

function getCareerDescription(career, ageGroup, explorationTier) {
  if (!career || !career.descriptions) return '';
  var tier = getEffectiveTierForAge(ageGroup, explorationTier);
  return career.descriptions[tier] || career.descriptions['6-8'] || '';
}

function getMentorGreeting(career, ageGroup, explorationTier) {
  if (!career || !career.mentor || !career.mentor.greetings) return '';
  var tier = getEffectiveTierForAge(ageGroup, explorationTier);
  return career.mentor.greetings[tier] || career.mentor.greetings['6-8'] || '';
}

function getCareerById(id) {
  for (var i = 0; i < CAREER_LIBRARY.length; i++) {
    if (CAREER_LIBRARY[i].id === id) {
      return CAREER_LIBRARY[i];
    }
  }
  return null;
}

function getCareerByProfession(professionName) {
  for (var i = 0; i < CAREER_LIBRARY.length; i++) {
    if (CAREER_LIBRARY[i].profession === professionName) {
      return CAREER_LIBRARY[i];
    }
  }
  return null;
}
;

// ---------------------------------------------------------------------
// PART 3: Plain Language Dictionary
// ---------------------------------------------------------------------
// Kidventure Career Quest — Phase 7 Plain-Language Copy Normalizer
// Cleans decorative filler adjectives (cozy, gentle, shiny, magical, lovely, bouncy, tiny, etc.)
// from display text across ALL 34 professions & 102 scenarios while preserving meaning-bearing
// descriptors (colors used as clues, sizes needed to compare, nut-free/safety terms, IDs).
(function (global) {
  var EXACT_REPLACEMENTS = [
    [/\bGentle Puppy Checkup\b/gi, 'Puppy Checkup'],
    [/\bNon-Slip Cozy Mat\b/gi, 'Mat'],
    [/\bCozy Comfort Blanket\b/gi, 'Blanket'],
    [/\bCozy Blanket\b/gi, 'Blanket'],
    [/\bTiny Reward Treats\b/gi, 'Treats'],
    [/\bWarm Stethoscope\b/gi, 'Stethoscope'],
    [/\bWellness Stamp Card\b/gi, 'Checkup Card'],
    [/\bHappy checkup sniff\b/gi, 'Let the puppy sniff'],
    [/\bCalm Pause Minute\b/gi, 'Pause and Check'],
    [/\bStar Helper Stickers\b/gi, 'Stickers'],
    [/\bFriendly Update Card\b/gi, 'Update Card'],
    [/\bStory Listening Pad\b/gi, 'Notepad'],
    [/\bStart your first professional responsibility\b/gi, "Let's start!"],
    [/\bPause and notice the clues before choosing what to do next\.?/gi, 'What do you notice?'],
    [/\bSafe paw grip\b/gi, 'Helps paws grip'],
    [/\bGentle heartbeat check\b/gi, 'Listen to heartbeat'],
    [/\bTrack healthy habits\b/gi, 'Track the checkup'],
    [/\bCozy mat ready\b/gi, 'Mat placed'],
    [/\bBarnaby the bouncy puppy\b/gi, 'Barnaby the puppy'],
    [/\bsuperstar\b/gi, 'star'],
    [/\bWonderful job!\b/gi, 'Nice work!'],
    [/\bAmazing work!\b/gi, 'Nice work!'],
    [/\bFantastic thinking!\b/gi, 'Good plan!'],
    [/\bOh, rushing up\b/gi, 'Moving fast'],
    [/\bfeel cozy\b/gi, 'feel safe'],
    [/\benergy joyful,\s*/gi, 'energy '],
    [/\bfluffy,\s*warm\b/gi, 'warm'],
    [/\blooks sparkly\b/gi, 'looks bright'],
    [/\bmake it cozy\b/gi, 'make it calm'],
  ];

  // Decorative adjectives that add reading noise without helping solve a task.
  // Intentionally DOES NOT strip: red/blue/green/yellow/etc. (often clues), left/right,
  // steep/flat/tall/short, heavy/light, wet/dry, hot/cold, loose/tight, nut-free, quiet (when a clue).
  var DECORATIVE_ADJECTIVE_RE =
    /\b(cozy|gentle|shiny|magical|lovely|bouncy|tiny|super|awesome|wonderful|cheerful|joyful|sparkly|fuzzy|fluffy|dreamy|adorable|delightful|marvelous|fabulous|exciting|bright-eyed|playful|sweet|toasty|snuggly|whimsical|brilliant|spectacular|terrific)\s+(?=[a-zA-Z])/gi;

  var STANDALONE_SOFT_RE =
    /\b(gently|softly|warmly|cheerfully|joyfully|happily|super\s+fast|super\s+calm)\b/gi;

  function simplifyText(text, options) {
    if (text === null || text === undefined) return '';
    var s = String(text);
    if (!s.trim()) return s;

    for (var i = 0; i < EXACT_REPLACEMENTS.length; i++) {
      s = s.replace(EXACT_REPLACEMENTS[i][0], EXACT_REPLACEMENTS[i][1]);
    }

    // Preserve capitalization of first letter when a leading adjective is dropped
    var startsWithUpper = /^[A-Z]/.test(s);
    s = s.replace(DECORATIVE_ADJECTIVE_RE, '');
    s = s.replace(STANDALONE_SOFT_RE, function (m) {
      var low = m.toLowerCase();
      if (low === 'super fast') return 'fast';
      if (low === 'super calm') return 'calm';
      return '';
    });

    // Clean spacing & punctuation artifacts
    s = s
      .replace(/\s{2,}/g, ' ')
      .replace(/\s+([.,!?;:])/g, '$1')
      .replace(/\(\s+/g, '(')
      .replace(/\s+\)/g, ')')
      .replace(/^[,\s]+/, '')
      .trim();

    if (startsWithUpper && s.length > 0) {
      s = s.charAt(0).toUpperCase() + s.slice(1);
    }

    // Optional short-label tightening for ages 6-8 buttons
    if (options && options.shortLabel && s.length > 42) {
      var parts = s.split(/[—–:;]/);
      if (parts[0] && parts[0].trim().length >= 8) {
        s = parts[0].trim();
      }
    }
    return s;
  }

  global.KIDVENTURE_PLAIN_LANG = {
    simplifyText: simplifyText
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 4: Tool Glossary
// ---------------------------------------------------------------------
// Kidventure Career Quest — Phase 7 First-Appearance Visual Career Vocabulary
// Shows unfamiliar job tools ONCE with their illustration, plain name, one-line meaning,
// and optional read-aloud. Never repeats after the learner has seen it.
(function (global) {
  var STORAGE_KEY = 'kidventure_cq_seen_vocab_v1';

  var GLOSSARY = [
    { key: 'stethoscope', match: /\b(steth|scope|stethoscope)\b/i, term: 'Stethoscope', icon: 'scope', def: 'A tool vets and doctors use to listen to the heart and lungs.' },
    { key: 'truss', match: /\b(truss|brace|braced)\b/i, term: 'Truss', icon: 'bridge', def: 'A triangle frame that makes a bridge stronger.' },
    { key: 'blueprint', match: /\bblueprint\b/i, term: 'Blueprint', icon: 'chart', def: 'A drawing that shows how to build something.' },
    { key: 'ramp', match: /\bramp\b/i, term: 'Ramp', icon: 'ramp', def: 'A sloped path so wheels can roll up or down.' },
    { key: 'velcro', match: /\b(velcro|strap|anchor)\b/i, term: 'Strap', icon: 'strap', def: 'A band that holds things in place so they do not float away.' },
    { key: 'manifest', match: /\bmanifest\b/i, term: 'Manifest', icon: 'chart', def: 'A list that shows what is packed inside.' },
    { key: 'allergen', match: /\b(allergen|allergy|nut-free)\b/i, term: 'Allergen Tag', icon: 'label', def: 'A label that warns if food has something that can make someone sick.' },
    { key: 'swale', match: /\bswale\b/i, term: 'Rain Garden', icon: 'sprout', def: 'A low planted spot that catches and slows down rainwater.' },
    { key: 'variable', match: /\bvariable\b/i, term: 'Variable', icon: 'magnifier', def: 'The one thing you change in a test to see what happens.' },
    { key: 'baseline', match: /\bbaseline\b/i, term: 'Baseline', icon: 'chart', def: 'A starting measurement you take before making a change.' },
    { key: 'passphrase', match: /\b(passphrase|phish|phishing)\b/i, term: 'Safety Check', icon: 'shield', def: 'Checking who sent a message before you click a link.' },
    { key: 'sensor', match: /\bsensor\b/i, term: 'Sensor', icon: 'robot', def: 'A part that helps a robot or machine notice light, sound, or touch.' },
    { key: 'solar', match: /\bsolar\b/i, term: 'Solar Panel', icon: 'solar', def: 'A flat board that turns sunlight into electricity.' },
    { key: 'mat', match: /\bsoft-mat\b|\bnon-slip\b/i, term: 'Mat', icon: 'mat', def: 'A flat pad that stops paws from slipping on a smooth table.' },
    { key: 'crosswalk', match: /\bcrosswalk\b/i, term: 'Crosswalk', icon: 'cone', def: 'The striped part of the street where people walk across.' },
    { key: 'magnifier', match: /\bmagnif/i, term: 'Magnifier', icon: 'magnifier', def: 'A glass lens that makes small details look bigger.' },
    { key: 'prototype', match: /\bprototype\b/i, term: 'Prototype', icon: 'wrench', def: 'A first test model you build to try out an idea.' }
  ];

  var memorySeen = {};

  function loadSeen() {
    try {
      if (typeof localStorage === 'undefined') return memorySeen;
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return memorySeen;
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : memorySeen;
    } catch (_e) {
      return memorySeen;
    }
  }

  function markSeen(key) {
    if (!key) return;
    var map = loadSeen();
    map[key] = true;
    memorySeen = map;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
      }
    } catch (_e) {}
  }

  function getFirstUnseenTerm(text) {
    var s = String(text || '');
    if (!s) return null;
    var seen = loadSeen();
    for (var i = 0; i < GLOSSARY.length; i++) {
      var entry = GLOSSARY[i];
      if (!seen[entry.key] && entry.match.test(s)) {
        return entry;
      }
    }
    return null;
  }

  function resetSeenForTest() {
    memorySeen = {};
    try {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_KEY);
    } catch (_e) {}
  }

  global.KIDVENTURE_TOOL_GLOSSARY = {
    GLOSSARY: GLOSSARY,
    getFirstUnseenTerm: getFirstUnseenTerm,
    markSeen: markSeen,
    resetSeenForTest: resetSeenForTest
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

