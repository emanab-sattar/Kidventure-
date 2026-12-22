// =====================================================================
// Kidventure Career Quest — Teacher Classroom (Room 2B, Adam & Everyone Gets a Turn)
// Combined cleanly from original Career Quest modules in exact load order.
// =====================================================================

// ---------------------------------------------------------------------
// PART 1: Teacher Pilot Story
// ---------------------------------------------------------------------
// Kidventure Career Quest — Teacher Pilot: "Helping Adam Learn"
// Preserves all educational objectives, individual student perspectives, decision branches,
// adaptive 4-level mentoring, delayed consequences, and personalized reflections.
// Adds a reusable library of short (2–5s) event-driven animated storytelling actions rendered
// with Kidventure's original #514168 pastel SVG style and Ms. Hannah's mentor-art.js rig.
// NOTE: Strictly local deterministic rules on child-facing career-quest.html.
// Live Gemini evaluation remains restricted to adult-only synthetic /career-quest-eval.html.
(function (global) {
  var PILOT_ID = 'teacher-helping-adam';
  var O = '#514168';

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // Reusable library of 12 validated Teacher storytelling actions (each 2.2s–4.5s, finite, never looping)
  var STORY_ACTIONS = {
    'teacher-greet': {
      id: 'teacher-greet',
      label: 'Ms. Hannah welcomes you',
      durationMs: 3200,
      mentorPose: 'greeting',
      mentorExpr: 'friendly',
      mentorX: 16,
      mentorY: 82,
      boardMode: 'stars-12',
      caption: 'Ms. Hannah waves beside the whiteboard and welcomes you to Room 2B.'
    },
    'teacher-speak': {
      id: 'teacher-speak',
      label: 'Ms. Hannah speaks',
      durationMs: 3000,
      mentorPose: 'speaking',
      mentorExpr: 'friendly',
      mentorX: 20,
      mentorY: 82,
      boardMode: 'keep',
      caption: 'Ms. Hannah shares a short question with you.'
    },
    'teacher-point-board': {
      id: 'teacher-point-board',
      label: 'Ms. Hannah points at the board',
      durationMs: 3600,
      mentorPose: 'pointing',
      mentorExpr: 'curious',
      mentorX: 22,
      mentorY: 81,
      boardMode: 'stars-12',
      caption: 'Ms. Hannah points to the star problem on the whiteboard.'
    },
    'teacher-demonstrate': {
      id: 'teacher-demonstrate',
      label: 'Ms. Hannah shows a picture model',
      durationMs: 4200,
      mentorPose: 'demonstrating',
      mentorExpr: 'smile',
      mentorX: 25,
      mentorY: 80,
      boardMode: 'groups-12',
      caption: 'Ms. Hannah draws 3 baskets on the board and sorts the stars slowly.'
    },
    'teacher-help-student': {
      id: 'teacher-help-student',
      label: 'Ms. Hannah helps Adam',
      durationMs: 3800,
      mentorPose: 'listening',
      mentorExpr: 'friendly',
      mentorX: 33,
      mentorY: 84,
      boardMode: 'keep',
      caption: 'Ms. Hannah steps right beside Adam to coach him one small step at a time.'
    },
    'student-raise-hand': {
      id: 'student-raise-hand',
      label: 'Adam raises his hand',
      durationMs: 2800,
      mentorPose: 'listening',
      mentorExpr: 'curious',
      mentorX: 16,
      mentorY: 82,
      boardMode: 'keep',
      caption: 'Adam raises his hand and asks for help.'
    },
    'student-confused': {
      id: 'student-confused',
      label: 'Adam looks confused',
      durationMs: 3200,
      mentorPose: 'thinking',
      mentorExpr: 'concern',
      mentorX: 16,
      mentorY: 82,
      boardMode: 'keep',
      caption: 'Adam stares at the stars and feels unsure how to start alone.'
    },
    'student-attempt': {
      id: 'student-attempt',
      label: 'Adam tries using blocks',
      durationMs: 3800,
      mentorPose: 'listening',
      mentorExpr: 'friendly',
      mentorX: 18,
      mentorY: 82,
      boardMode: 'keep',
      caption: 'Adam moves real blocks into baskets to test his own idea.'
    },
    'student-understand': {
      id: 'student-understand',
      label: 'Adam understands!',
      durationMs: 3600,
      mentorPose: 'celebrating',
      mentorExpr: 'proud',
      mentorX: 18,
      mentorY: 82,
      boardMode: 'groups-9',
      caption: 'It clicks! Adam smiles and puts 3 stars into each basket all by himself.'
    },
    'students-together': {
      id: 'students-together',
      label: 'Maya and Adam work together',
      durationMs: 3800,
      mentorPose: 'speaking',
      mentorExpr: 'smile',
      mentorX: 15,
      mentorY: 82,
      boardMode: 'keep',
      caption: 'Maya sits next to Adam so they can work side by side.'
    },
    'students-waiting': {
      id: 'students-waiting',
      label: 'Maya and Omar are waiting',
      durationMs: 3400,
      mentorPose: 'thinking',
      mentorExpr: 'curious',
      mentorX: 28,
      mentorY: 84,
      boardMode: 'keep',
      caption: 'While Adam gets extra time, Maya taps her desk and Omar doodles quietly.'
    },
    'students-independent': {
      id: 'students-independent',
      label: 'Everyone works independently',
      durationMs: 4000,
      mentorPose: 'celebrating',
      mentorExpr: 'smile',
      mentorX: 15,
      mentorY: 82,
      boardMode: 'groups-9',
      caption: 'Maya solves a bonus card, Omar draws his puzzle, and Adam works on his own.'
    }
  };

  var VALID_ACTION_IDS = Object.keys(STORY_ACTIONS);

  function validateActionId(actionId) {
    if (typeof actionId === 'string' && Object.prototype.hasOwnProperty.call(STORY_ACTIONS, actionId)) {
      return actionId;
    }
    return 'teacher-greet';
  }

  function getActionMeta(actionId) {
    return STORY_ACTIONS[validateActionId(actionId)];
  }

  function listActionIds() {
    return VALID_ACTION_IDS.slice();
  }

  function meta() {
    return {
      id: PILOT_ID,
      careerId: 'teacher',
      isPilot: true,
      title: 'Helping Adam Learn',
      subtitle: 'Support a stuck student while caring for the whole class',
      workplaceName: 'Room 2B',
      sceneSrc: './images/scene-classroom.svg',
      badge: 'Animated Story Pilot'
    };
  }

  function createInitialState(ageGroup) {
    var age = (ageGroup === '9-10' || ageGroup === '11-12') ? ageGroup : '6-8';
    return {
      pilotId: PILOT_ID,
      careerId: 'teacher',
      explorationAgeGroup: age,
      phase: 'explore', // explore | morning-decision | morning-reason | morning-result | midday-decision | afternoon-result | reflection
      observed: {}, // { adam: true, maya: true, omar: true, board: true, blocks: true, cards: true }
      morningChoice: '',
      morningReasonTag: '',
      middayChoice: '',
      askedMayaFirst: false,
      checkedBlocks: false,
      usedPuzzleCards: false,
      customIdeasCount: 0,
      guidanceLevel: 0, // 0 Step back | 1 Consequence Q | 2 Perspective nudge | 3 Guided framing
      lastGuidanceNote: '',
      activeAction: 'teacher-greet',
      actionCaption: STORY_ACTIONS['teacher-greet'].caption,
      focusStudent: '', // '' | 'adam' | 'maya' | 'omar'
      visualActionHonesty: '',
      // Separate student state models (never collapsed into one good/bad score!)
      students: {
        adam: { name: 'Adam', understanding: 'low', confidence: 'low', feeling: 'confused', status: 'stuck', need: 'Stuck splitting 12 stars into 3 baskets.' },
        maya: { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'eager', status: 'done', need: 'Done early; ready for a challenge or to help.' },
        omar: { name: 'Omar', understanding: 'high', confidence: 'steady', feeling: 'calm', status: 'done', need: 'Done early; likes quiet drawing.' }
      },
      events: [],
      morningOutcome: null,
      afternoonOutcome: null,
      pendingChoice: null,
      dayCompleted: false
    };
  }

  // Neutral observation hotspots — reveal facts, feelings, tool purpose, and trigger short character scenes
  function getHotspots(state) {
    var s = state.students;
    var isAfternoon = state.phase === 'midday-decision' || state.phase === 'afternoon-result' || state.phase === 'reflection';
    return [
      {
        id: 'adam',
        kind: 'person',
        x: 34,
        y: 59,
        label: 'Talk to Adam',
        actionId: s.adam.status === 'stuck'
          ? (isAfternoon ? 'student-confused' : 'student-raise-hand')
          : (s.adam.status === 'copied' ? 'student-confused' : (s.adam.status === 'independent' ? 'student-understand' : 'student-attempt')),
        text: s.adam.status === 'stuck'
          ? (isAfternoon
              ? 'Adam: "Nine stars in 3 baskets? I still do not know how to start alone."'
              : 'Adam: "I see 12 stars, but I do not know how many go in each basket."')
          : (s.adam.status === 'copied'
            ? 'Adam: "My sheet is done! Wait… I forgot how we got that number."'
            : (s.adam.status === 'independent'
              ? 'Adam: "I put 1 star in each basket at a time. Three in each!"'
              : 'Adam: "I am trying one basket at a time. That makes more sense."'))
      },
      {
        id: 'maya',
        kind: 'person',
        x: 58,
        y: 57,
        label: 'Talk to Maya',
        actionId: s.maya.status === 'waiting'
          ? 'students-waiting'
          : (s.maya.status === 'helping' ? 'students-together' : (s.maya.status === 'working' ? 'students-independent' : 'teacher-speak')),
        text: s.maya.status === 'waiting'
          ? 'Maya: "I finished five minutes ago. What can I do next?"'
          : (s.maya.status === 'helping'
            ? 'Maya: "I like helping Adam when you ask me first!"'
            : (s.maya.status === 'working'
              ? 'Maya: "This bonus puzzle card is tricky and fun!"'
              : 'Maya: "I finished! I like challenges or helping a friend if you ask me first."'))
      },
      {
        id: 'omar',
        kind: 'person',
        x: 78,
        y: 59,
        label: 'Talk to Omar',
        actionId: s.omar.status === 'waiting'
          ? 'students-waiting'
          : (s.omar.status === 'working' ? 'students-independent' : 'teacher-speak'),
        text: s.omar.status === 'waiting'
          ? 'Omar: "I am waiting too… I drew a robot on the back."'
          : (s.omar.status === 'working'
            ? 'Omar: "I like showing my idea with a quiet drawing!"'
            : 'Omar: "I finished! I like quiet drawing more than speaking out loud."')
      },
      {
        id: 'board',
        kind: 'object',
        x: 47,
        y: 26,
        label: 'Check the whiteboard',
        actionId: 'teacher-point-board',
        text: isAfternoon
          ? 'Whiteboard goal: Split 9 stars into 3 equal baskets.'
          : 'Whiteboard goal: Split 12 stars into 3 equal baskets.'
      },
      {
        id: 'blocks',
        kind: 'object',
        x: 23,
        y: 79,
        label: 'Check block tray',
        actionId: 'student-attempt',
        text: 'Block tray: Move real blocks into baskets to see equal groups.'
      },
      {
        id: 'cards',
        kind: 'object',
        x: 88,
        y: 42,
        label: 'Check puzzle cards',
        actionId: 'students-independent',
        text: 'Puzzle cards: Quiet challenges for students who finish early.'
      }
    ];
  }

  function countObservations(state) {
    var obs = (state && state.observed) || {};
    var n = 0;
    for (var k in obs) { if (Object.prototype.hasOwnProperty.call(obs, k) && obs[k]) n++; }
    return n;
  }

  function getMorningChoices(ageGroup) {
    var age = ageGroup || '6-8';
    var base = [
      {
        id: 'give-answers',
        label: 'Tell Adam the answers quickly',
        sub: age === '6-8' ? 'He finishes right away' : 'Fast finish, without practicing steps',
        icon: 'check',
        askWhy: true,
        whyQuestion: 'Adam will finish fast. What might happen on the next problem?'
      },
      {
        id: 'one-on-one',
        label: 'Sit beside Adam for extra help',
        sub: age === '6-8' ? 'Focus only on Adam' : 'Helps Adam while Maya and Omar wait',
        icon: 'heart',
        askWhy: age !== '6-8',
        whyQuestion: 'While you help Adam, what will Maya and Omar be doing?'
      },
      {
        id: 'ask-maya',
        label: 'Ask Maya to help Adam',
        sub: age === '6-8' ? 'Two classmates team up' : 'Teamwork—if Maya shows steps, not answers',
        icon: 'team',
        askWhy: true,
        whyQuestion: 'What might you ask Maya before she sits with Adam?'
      },
      {
        id: 'picture-model',
        label: 'Draw 3 baskets on the board',
        sub: age === '6-8' ? 'Show it a new way' : 'Helps visual thinkers see equal groups',
        icon: 'board',
        askWhy: age === '11-12',
        whyQuestion: 'Who does a board drawing help most—and who needs something else?'
      }
    ];
    if (age !== '6-8') {
      base.push({
        id: 'class-independent',
        label: 'Give puzzle cards, then coach Adam',
        sub: 'Keeps early finishers busy while Adam tries blocks',
        icon: 'cards',
        askWhy: age === '11-12',
        whyQuestion: 'Why give Maya and Omar a task before sitting with Adam?'
      });
    }
    return base;
  }

  function getWhyOptions(choiceId) {
    if (choiceId === 'give-answers') {
      return [
        { id: 'save-time', label: 'So he does not feel left behind' },
        { id: 'finish-fast', label: 'So the class finishes on time' },
        { id: 'rethink', label: 'Wait—maybe he needs to try a step himself' }
      ];
    }
    if (choiceId === 'ask-maya') {
      return [
        { id: 'teamwork', label: 'So classmates can help each other' },
        { id: 'ask-first', label: 'Ask if Maya wants to help first' },
        { id: 'guide-maya', label: 'Remind Maya to show steps, not answers' }
      ];
    }
    if (choiceId === 'one-on-one') {
      return [
        { id: 'adam-focus', label: 'Adam needs quiet time to understand' },
        { id: 'check-waiters', label: 'I can check Maya and Omar right after' }
      ];
    }
    return [
      { id: 'visual-help', label: 'A picture makes ideas clearer' },
      { id: 'fair-class', label: 'Everyone works at their own pace' }
    ];
  }

  function applyMorningDecision(state, choiceId, reasonTag, customHonesty) {
    var next = clone(state);
    next.morningChoice = choiceId;
    next.morningReasonTag = reasonTag || '';
    next.pendingChoice = null;
    next.focusStudent = '';
    next.visualActionHonesty = customHonesty || '';

    var age = next.explorationAgeGroup;
    var sawMaya = !!next.observed.maya;
    var sawOmar = !!next.observed.omar;
    var sawBlocks = !!next.observed.blocks;
    var sawCards = !!next.observed.cards;

    if (choiceId === 'give-answers') {
      next.students.adam = { name: 'Adam', understanding: 'low', confidence: 'fragile', feeling: 'relieved', status: 'copied', need: 'Finished fast; did not practice alone.' };
      next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'calm', status: 'ready', need: 'Ready for the next problem.' };
      next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'steady', feeling: 'calm', status: 'ready', need: 'Waiting calmly for the next task.' };
      next.events.push('gave-answers');
      next.guidanceLevel = 1;
      next.activeAction = 'teacher-speak';
      next.actionCaption = 'Adam copies "4 in each basket" quickly and smiles—for now.';
      next.morningOutcome = {
        headline: 'Adam finished fast.',
        summary: 'Adam writes "4 in each basket" right away. Maya and Omar are ready to move on.',
        mentorLine: age === '6-8'
          ? 'Adam finished fast. Let us watch what happens after snack on a new problem.'
          : 'Adam looks relieved to be done! After snack, everyone tries a new problem alone.',
        actionId: 'teacher-speak'
      };
    } else if (choiceId === 'one-on-one') {
      next.students.adam = { name: 'Adam', understanding: 'medium', confidence: 'growing', feeling: 'proud', status: 'practicing', need: 'Starting to understand equal groups.' };
      next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'bored', status: 'waiting', need: 'Waiting with nothing to do.' };
      next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'steady', feeling: 'bored', status: 'waiting', need: 'Waiting and doodling on his page.' };
      next.events.push('focused-adam');
      next.events.push('class-waited');
      next.guidanceLevel = (sawMaya || sawOmar) ? 0 : 2;
      next.activeAction = 'students-waiting';
      next.actionCaption = 'You coach Adam closely—behind you, Maya sighs and Omar doodles.';
      next.morningOutcome = {
        headline: 'Adam gets it—while two kids wait.',
        summary: 'Adam splits 12 stars into 3 groups of 4. Across the room, Maya taps her desk and Omar folds paper.',
        mentorLine: 'Your patience helped Adam! Notice Maya and Omar—what do they need now?',
        actionId: 'students-waiting'
      };
    } else if (choiceId === 'ask-maya') {
      var mayaGuided = reasonTag === 'ask-first' || reasonTag === 'guide-maya' || sawMaya;
      next.askedMayaFirst = mayaGuided;
      next.activeAction = 'students-together';
      if (mayaGuided) {
        next.students.adam = { name: 'Adam', understanding: 'medium', confidence: 'growing', feeling: 'happy', status: 'practicing', need: 'Trying steps with Maya coaching.' };
        next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'proud', status: 'helping', need: 'Glad you asked before pairing her.' };
        next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'steady', feeling: 'calm', status: 'waiting', need: 'Still needs a quiet activity.' };
        next.events.push('maya-guided');
        next.guidanceLevel = 0;
        next.actionCaption = 'Maya sits beside Adam and gives a clue instead of the answer.';
        next.morningOutcome = {
          headline: 'Maya asks if she can give a clue first.',
          summary: 'Because you checked with Maya, she lets Adam move the stars himself. Omar watches quietly.',
          mentorLine: 'Asking Maya first kept teamwork fair. What could keep Omar included too?',
          actionId: 'students-together'
        };
      } else {
        next.students.adam = { name: 'Adam', understanding: 'low', confidence: 'fragile', feeling: 'confused', status: 'copied', need: 'Maya moved the stars for him too fast.' };
        next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'rushed', status: 'helping', need: 'Did the work for Adam to be quick.' };
        next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'steady', feeling: 'bored', status: 'waiting', need: 'Waiting with nothing to do.' };
        next.events.push('maya-told-answers');
        next.guidanceLevel = 1;
        next.actionCaption = 'Maya means well, so she quickly moves Adam’s stars for him.';
        next.morningOutcome = {
          headline: 'Maya finished Adam’s problem for him.',
          summary: 'Maya moves 4 stars into each basket right away. Adam still looks unsure why it works.',
          mentorLine: 'Maya wanted to help—she just did not know how to coach instead of tell.',
          actionId: 'students-together'
        };
      }
    } else if (choiceId === 'picture-model') {
      next.students.adam = { name: 'Adam', understanding: 'medium', confidence: 'growing', feeling: 'curious', status: 'practicing', need: 'Sees the picture and wants to try one alone.' };
      next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'bored', status: 'waiting', need: 'Wants a trickier challenge.' };
      next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'high', feeling: 'happy', status: 'working', need: 'Sketching his own star baskets.' };
      next.events.push('picture-model');
      next.guidanceLevel = 0;
      next.activeAction = 'teacher-demonstrate';
      next.actionCaption = 'Ms. Hannah draws 3 baskets on the board; Omar sketches along and Adam nods.';
      next.morningOutcome = {
        headline: 'The board drawing clicks for Adam and Omar.',
        summary: 'Adam watches the stars drop into 3 circles and says "Oh!" Omar sketches his own baskets. Maya already knows it.',
        mentorLine: 'A new picture helped visual thinkers! Next, let Adam try one while keeping Maya busy.',
        actionId: 'teacher-demonstrate'
      };
    } else {
      // class-independent
      next.usedPuzzleCards = true;
      next.checkedBlocks = sawBlocks || true;
      next.students.adam = { name: 'Adam', understanding: 'high', confidence: 'growing', feeling: 'focused', status: 'practicing', need: 'Moving blocks—ready for the last step alone.' };
      next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'happy', status: 'working', need: 'Solving a bonus puzzle card.' };
      next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'high', feeling: 'happy', status: 'working', need: 'Drawing a quiet puzzle card.' };
      next.events.push('independent-setup');
      next.guidanceLevel = 0;
      next.activeAction = 'student-attempt';
      next.actionCaption = 'Maya and Omar start puzzle cards while Adam tests the blocks step by step.';
      next.morningOutcome = {
        headline: 'Everyone has something meaningful to do.',
        summary: 'Maya and Omar dive into puzzle cards. Adam moves blocks into the first two baskets.',
        mentorLine: sawCards
          ? 'Checking the puzzle cards first kept the whole room calm. Adam is ready to try the last step!'
          : 'The room is calm and busy! Adam pauses and looks at you before the last basket.',
        actionId: 'student-attempt'
      };
    }

    next.phase = 'morning-result';
    return next;
  }

  function getMiddayPrompt(state) {
    var mc = state.morningChoice;
    if (mc === 'give-answers') {
      return {
        heading: 'After Snack: A New Problem',
        situation: 'Everyone tries a NEW problem alone: 9 stars into 3 equal baskets. Adam raises his hand and stares at his blank page.',
        mentorQuestion: 'Adam finished his work earlier. Why do you think he needs help again?',
        actionId: 'student-confused',
        caption: 'After snack, Adam freezes on the new 9-star problem without the answers.'
      };
    }
    if (mc === 'one-on-one') {
      return {
        heading: 'After Snack: Maya & Omar Wait',
        situation: 'Adam feels better! Across the room, Maya sighs with her chin on her hand and Omar folds paper.',
        mentorQuestion: 'How can you keep Adam learning AND give Maya and Omar something worthwhile?',
        actionId: 'students-waiting',
        caption: 'Maya sighs and Omar doodles—both early finishers need attention too.'
      };
    }
    if (mc === 'ask-maya') {
      return state.askedMayaFirst
        ? {
            heading: 'After Snack: Checking on Teamwork',
            situation: 'Adam and Maya smile after sorting 12 stars together. Omar sits quietly with nothing new to try.',
            mentorQuestion: 'What helps Adam try 9 stars alone while Maya and Omar stay included?',
            actionId: 'students-together',
            caption: 'Adam and Maya worked nicely together; now check on Omar and Adam’s next try.'
          }
        : {
            heading: 'After Snack: Same Problem, New Try',
            situation: 'Maya did Adam’s work earlier. Now on 9 stars in 3 baskets, Adam waits for Maya to move his stars again.',
            mentorQuestion: 'Why did Adam wait for Maya instead of trying it himself?',
            actionId: 'student-confused',
            caption: 'Adam pauses and looks straight at Maya to solve the new problem for him.'
          };
    }
    if (mc === 'picture-model') {
      return {
        heading: 'After Snack: Your Turn to Try',
        situation: 'Adam understands the drawing and Omar sketches his own! Maya asks, "Is there a trickier one?"',
        mentorQuestion: 'How do you move Adam from watching to trying—while challenging Maya?',
        actionId: 'teacher-point-board',
        caption: 'Ms. Hannah points to 9 new stars on the board. Time for Adam to try!'
      };
    }
    return {
      heading: 'After Snack: One Step Left',
      situation: 'Maya and Omar enjoy their puzzle cards. Adam moves two groups of blocks and looks up for the last basket.',
      mentorQuestion: 'What do you say right now so Adam learns to trust himself?',
      actionId: 'student-attempt',
      caption: 'Adam moves two groups of blocks and pauses before placing the last one.'
    };
  }

  function getMiddayChoices(state) {
    var mc = state.morningChoice;
    if (mc === 'give-answers') {
      return [
        { id: 'coach-blocks', label: 'Use blocks and let Adam try step one', sub: 'Takes longer; helps him understand', icon: 'blocks' },
        { id: 'give-answers-again', label: 'Tell him the answer "3" again', sub: 'Gets this sheet done fast too', icon: 'check' },
        { id: 'ask-hint-q', label: 'Ask "What if we share 1 star each?"', sub: 'Gives a clue so he solves it', icon: 'bulb' }
      ];
    }
    if (mc === 'one-on-one') {
      return [
        { id: 'cards-plus-check', label: 'Hand out puzzle cards, then check back', sub: 'Engages early finishers right away', icon: 'cards' },
        { id: 'invite-omar-draw', label: 'Ask Omar to draw a star clue', sub: 'Includes Omar quietly', icon: 'board' },
        { id: 'stay-only-adam', label: 'Keep sitting only with Adam', sub: 'Others keep waiting', icon: 'heart' }
      ];
    }
    if (mc === 'ask-maya') {
      return state.askedMayaFirst
        ? [
            { id: 'adam-solo-maya-card', label: 'Adam tries 9 stars alone; Maya gets a card', sub: 'Checks real learning & rewards Maya', icon: 'cards' },
            { id: 'invite-omar-draw', label: 'Pair Omar with Maya for a drawing puzzle', sub: 'Includes Omar while Adam tries alone', icon: 'board' }
          ]
        : [
            { id: 'coach-maya-guide', label: 'Coach Maya to ask a question, not tell', sub: 'Teaches Maya how to guide', icon: 'team' },
            { id: 'coach-blocks', label: 'Sit with Adam and try real blocks', sub: 'Hands-on practice for Adam', icon: 'blocks' }
          ];
    }
    return [
      { id: 'adam-solo-maya-card', label: 'Adam tries the last basket; Maya gets a card', sub: 'Builds confidence & challenges Maya', icon: 'cards' },
      { id: 'ask-hint-q', label: 'Ask "What do you want to try first?"', sub: 'Space to think before stepping in', icon: 'bulb' },
      { id: 'give-answers-again', label: 'Finish the last basket for him', sub: 'Quick, though he misses trying', icon: 'check' }
    ];
  }

  function applyMiddayDecision(state, choiceId) {
    var next = clone(state);
    next.middayChoice = choiceId;
    next.focusStudent = '';
    next.visualActionHonesty = '';

    if (choiceId === 'give-answers-again') {
      next.students.adam = { name: 'Adam', understanding: 'low', confidence: 'low', feeling: 'unsure', status: 'copied', need: 'Still needs a chance to try alone.' };
      next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'calm', status: 'ready', need: 'Ready for tomorrow.' };
      next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'steady', feeling: 'calm', status: 'ready', need: 'Ready for tomorrow.' };
      next.events.push('gave-answers-twice');
      next.activeAction = 'student-confused';
      next.actionCaption = 'Adam writes "3" fast again, still looking unsure about tomorrow.';
      next.afternoonOutcome = {
        headline: 'Adam finishes—but still feels unsure.',
        summary: 'Adam writes down the number quickly again. Later he whispers, "I hope tomorrow’s stars are not harder."',
        actionId: 'student-confused'
      };
    } else if (choiceId === 'stay-only-adam') {
      next.students.adam = { name: 'Adam', understanding: 'high', confidence: 'high', feeling: 'proud', status: 'independent', need: 'Solved 9 stars cleanly!' };
      next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'steady', feeling: 'bored', status: 'waiting', need: 'Waited through the second half too.' };
      next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'steady', feeling: 'bored', status: 'waiting', need: 'Doodled alone while waiting.' };
      next.events.push('left-others-waiting');
      next.activeAction = 'students-waiting';
      next.actionCaption = 'Adam beams with pride, while Maya and Omar wait quietly behind him.';
      next.afternoonOutcome = {
        headline: 'Adam grows proud—Maya and Omar keep waiting.',
        summary: 'Adam proudly puts 3 stars in each basket! Meanwhile Maya and Omar tell Ms. Hannah they waited a long time.',
        actionId: 'students-waiting'
      };
    } else if (choiceId === 'coach-blocks' || choiceId === 'ask-hint-q' || choiceId === 'coach-maya-guide') {
      var fixedShortcut = state.morningChoice === 'give-answers' || (state.morningChoice === 'ask-maya' && !state.askedMayaFirst);
      next.students.adam = { name: 'Adam', understanding: 'high', confidence: 'high', feeling: 'proud', status: 'independent', need: 'Solved 9 stars in 3 baskets himself!' };
      if (choiceId === 'coach-maya-guide') {
        next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'proud', status: 'helping', need: 'Learned to guide with questions!' };
        next.events.push('coached-peer-helper');
        next.activeAction = 'students-together';
        next.actionCaption = 'Maya asks a clue question—Adam lights up and moves the stars himself!';
      } else {
        next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'happy', status: 'working', need: 'Ready for the next task.' };
        next.activeAction = 'student-understand';
        next.actionCaption = 'Adam tries the blocks himself and shouts, "Three in each basket!"';
      }
      next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'high', feeling: 'calm', status: 'working', need: 'Calm and included.' };
      if (fixedShortcut) next.events.push('adapted-from-shortcut');
      else next.events.push('guided-discovery');
      next.afternoonOutcome = {
        headline: fixedShortcut ? 'You adapted—and Adam solved it himself!' : 'Adam tries his own step and smiles!',
        summary: choiceId === 'coach-maya-guide'
          ? 'Maya asks Adam a clue instead of moving his stars. Adam beams when all 3 baskets hold 3 stars!'
          : 'Adam moves the stars himself—one for each basket—and discovers "Three in each!" all alone.',
        actionId: next.activeAction
      };
    } else if (choiceId === 'invite-omar-draw') {
      next.students.adam = { name: 'Adam', understanding: 'high', confidence: 'high', feeling: 'proud', status: 'independent', need: 'Solved 9 stars using Omar’s picture!' };
      next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'happy', status: 'working', need: 'Enjoys seeing classmates share ideas.' };
      next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'high', feeling: 'proud', status: 'working', need: 'Shined quietly with a drawing clue!' };
      next.events.push('included-omar');
      next.activeAction = 'students-independent';
      next.actionCaption = 'Omar hands Adam a quiet sketch of 3 baskets—Adam counts them out himself!';
      next.afternoonOutcome = {
        headline: 'Omar’s drawing lights up the room!',
        summary: 'Omar quietly sketches 3 baskets and hands the clue to Adam. Both students end with big smiles.',
        actionId: 'students-independent'
      };
    } else {
      next.usedPuzzleCards = true;
      next.students.adam = { name: 'Adam', understanding: 'high', confidence: 'high', feeling: 'proud', status: 'independent', need: 'Solved the last basket on his own!' };
      next.students.maya = { name: 'Maya', understanding: 'high', confidence: 'high', feeling: 'happy', status: 'working', need: 'Loved the bonus puzzle card!' };
      next.students.omar = { name: 'Omar', understanding: 'high', confidence: 'high', feeling: 'happy', status: 'working', need: 'Enjoyed quiet drawing on his card!' };
      next.events.push('balanced-whole-class');
      next.activeAction = 'students-independent';
      next.actionCaption = 'Everyone stays busy, proud, and learning at their own pace!';
      next.afternoonOutcome = {
        headline: 'Everyone ends the lesson proud and engaged.',
        summary: 'Maya finishes a bonus puzzle, Omar shares his sketch, and Adam solves 9 stars into 3 baskets alone!',
        actionId: 'students-independent'
      };
    }

    next.phase = 'afternoon-result';
    next.dayCompleted = true;
    return next;
  }

  // Adaptive 4-level local scaffolding returning validated sceneActionId + visualActionHonesty
  function getAdaptiveGuidance(inputText, state) {
    var s = state || createInitialState('6-8');
    var obsCount = countObservations(s);
    var raw = String(inputText || '').trim();
    var lower = raw.toLowerCase();

    if (/\b(hit|hurt|mean|stupid|dumb|hate|password|email|phone|address|kill|weapon|die)\b/.test(lower)) {
      return {
        level: 'safety',
        canAdvance: false,
        sceneActionId: 'teacher-speak',
        visualActionHonesty: 'Showing Ms. Hannah’s calm classroom reminder.',
        reply: 'Let us keep our classroom safe and kind. Share one helpful way to support Adam or the class.'
      };
    }

    if (!raw || /\b(i don'?t know|i do not know|idk|not sure|no idea|help me|need help|need a hint|i am stuck|i'?m stuck)\b/.test(lower)) {
      var nextLvl = s.guidanceLevel >= 2 ? 3 : 2;
      if (nextLvl === 2) {
        return {
          level: 2,
          canAdvance: false,
          sceneActionId: 'teacher-point-board',
          visualActionHonesty: 'Ms. Hannah points to the classroom to help you notice each clue.',
          reply: obsCount < 2
            ? 'Try tapping Adam, Maya, or Omar first. What does each student need right now?'
            : 'Adam needs to learn how, while Maya and Omar already finished. What small step helps both?'
        };
      }
      return {
        level: 3,
        canAdvance: false,
        sceneActionId: 'teacher-demonstrate',
        visualActionHonesty: 'Showing two supported classroom options side by side.',
        reply: 'Two ways to try: give Maya and Omar a puzzle card while Adam uses blocks, OR draw the baskets on the board first. Which fits better?'
      };
    }

    if (/\b(give|tell|show|hand)\b/.test(lower) && /\b(answer|answers|solution|do it for)\b/.test(lower)) {
      return {
        level: 1,
        canAdvance: true,
        mappedChoice: 'give-answers',
        sceneActionId: 'teacher-speak',
        visualActionHonesty: 'Plays the fast-finish scene so you can see what happens after snack.',
        reply: 'Adam finishes his work quickly! What might happen tomorrow when he needs to answer a similar question by himself?'
      };
    }
    if (/\b(do it for him|finish it for him|write it for him)\b/.test(lower)) {
      return {
        level: 1,
        canAdvance: true,
        mappedChoice: 'give-answers',
        sceneActionId: 'teacher-speak',
        visualActionHonesty: 'Plays the fast-finish scene so you can see what happens after snack.',
        reply: 'That gets Adam’s paper done fast. Will he know what to do on the next problem when he is alone?'
      };
    }

    if (/\b(ask|let|pair|have|with)\b/.test(lower) && /\b(maya|omar|friend|classmate|partner|student|buddy)\b/.test(lower)) {
      var asksFirst = /\b(if she wants|if he wants|first|step|clue|not tell|without telling|quiet)\b/.test(lower);
      return {
        level: asksFirst ? 0 : 2,
        canAdvance: true,
        mappedChoice: 'ask-maya',
        reasonTag: asksFirst ? 'ask-first' : '',
        sceneActionId: 'students-together',
        visualActionHonesty: 'Shows Maya sitting beside Adam to work together.',
        reply: asksFirst
          ? 'Checking with your helper first keeps teamwork fair. Let us try that in Room 2B!'
          : 'Working together can help! Will your helper show steps, or just tell Adam the answer?'
      };
    }

    if (/\b(card|puzzle|activity|extra|busy|challenge|draw)\b/.test(lower) && /\b(maya|omar|other|others|class|rest|early|them)\b/.test(lower)) {
      return {
        level: 0,
        canAdvance: true,
        mappedChoice: 'class-independent',
        sceneActionId: 'students-independent',
        visualActionHonesty: 'Shows Maya and Omar with puzzle cards while Adam works with blocks.',
        reply: 'That gives Maya and Omar something meaningful while you support Adam. Let us watch how the room responds!'
      };
    }

    if (/\b(block|blocks|draw|picture|board|circle|basket|show|example|step|clue|hint|ask adam|one by one|share)\b/.test(lower)) {
      return {
        level: obsCount >= 2 ? 0 : 2,
        canAdvance: true,
        mappedChoice: 'picture-model',
        sceneActionId: 'teacher-demonstrate',
        visualActionHonesty: 'Uses the closest supported classroom action: drawing 3 baskets on the board.',
        reply: obsCount >= 2
          ? 'Showing the idea a new way helps Adam see it himself. Let us watch how the students react!'
          : 'That helps Adam see the groups! What will Maya and Omar do while you show Adam?'
      };
    }

    if (/\b(sit|stay|help adam|work with adam|extra time|slow|patient)\b/.test(lower)) {
      return {
        level: 2,
        canAdvance: true,
        mappedChoice: 'one-on-one',
        sceneActionId: 'teacher-help-student',
        visualActionHonesty: 'Shows Ms. Hannah stepping beside Adam while Maya and Omar wait.',
        reply: 'Sitting calmly beside Adam helps him feel safe. What about Maya and Omar waiting behind you?'
      };
    }

    return {
      level: 2,
      canAdvance: false,
      sceneActionId: 'teacher-speak',
      visualActionHonesty: 'Custom idea not matched to a specific prop yet—Ms. Hannah asks one quick follow-up.',
      reply: 'Say a little more—what would you do for Adam, and what about Maya and Omar?'
    };
  }

  function buildReflection(state) {
    var s = state || createInitialState('6-8');
    var ev = s.events || [];
    var parts = [];
    var qs = [];

    if (s.students.adam.status === 'independent') {
      parts.push('By the end of the lesson, Adam solved 9 stars into 3 baskets on his own.');
    } else if (s.students.adam.status === 'copied') {
      parts.push('Adam finished both worksheets quickly today, though he still felt unsure about solving one alone.');
    }

    if (ev.indexOf('gave-answers') !== -1 && ev.indexOf('adapted-from-shortcut') !== -1) {
      parts.push('Earlier you told Adam the answers—then when he got stuck after snack, you adapted so he could try the steps himself.');
      qs.push('What helped Adam learn best: getting the answer, or trying a step himself?');
    } else if (ev.indexOf('gave-answers-twice') !== -1) {
      parts.push('Giving answers made today feel quick, though Adam still felt worried about tomorrow.');
      qs.push('If Adam gets stuck tomorrow, what small clue could help him start without giving the answer away?');
    } else if (ev.indexOf('included-omar') !== -1) {
      parts.push('You invited Omar to help with a quiet drawing instead of asking him to speak in front of everyone.');
      qs.push('How did using a picture help both Omar and Adam feel included?');
    } else if (ev.indexOf('coached-peer-helper') !== -1) {
      parts.push('You coached Maya to ask questions instead of telling answers, so both classmates grew.');
      qs.push('What made Maya a helpful teammate instead of someone who just did the work?');
    } else if (ev.indexOf('balanced-whole-class') !== -1) {
      parts.push('You kept Maya and Omar challenged while giving Adam room to figure out the last basket himself.');
      qs.push('How did planning for Maya and Omar help you stay calm with Adam?');
    } else if (ev.indexOf('left-others-waiting') !== -1 || ev.indexOf('class-waited') !== -1) {
      parts.push('Giving Adam quiet time helped him understand—and Maya and Omar showed you how easy it is for early finishers to wait with nothing to do.');
      qs.push('How did spending extra time with Adam affect Maya and Omar?');
    }

    if (qs.length < 2) {
      qs.push('What did you discover today about being a teacher?');
    }
    if (qs.length < 3 && ev.indexOf('gave-answers') === -1) {
      qs.push('What would you do differently next time?');
    }

    return {
      summary: parts.join(' '),
      questions: qs.slice(0, 3),
      mission: 'Optional mission: Next time a friend gets stuck, ask "Which part feels tricky?" before showing them what to do.'
    };
  }

  function replyToReflection(rawText) {
    var lower = String(rawText || '').trim().toLowerCase();
    if (!lower) return 'Thanks for spending the day in Room 2B! Real teachers keep noticing and trying new ideas.';
    if (/\b(hit|hurt|mean|stupid|dumb|password|email|phone|address)\b/.test(lower)) {
      return 'Let us keep our reflection kind and safe. Share one helpful thing you noticed about learning today.';
    }
    if (/\b(answer|answers|alone|himself|try|clue|hint|step|blocks|understand)\b/.test(lower)) {
      return 'Ms. Hannah nods: "Helping someone try one small step builds confidence that lasts tomorrow."';
    }
    if (/\b(maya|omar|wait|waiting|card|puzzle|other|fair|everyone|include|draw)\b/.test(lower)) {
      return 'Ms. Hannah smiles: "Noticing the quiet students and the ones waiting helps make a classroom fair."';
    }
    return 'Ms. Hannah smiles: "Paying attention to how different students feel and learn is what teachers practice every day."';
  }

  // ---- Original Kidventure-style layered student SVG (matching #514168 outline, big shiny eyes, rosy cheeks) ----
  function drawStudentSvg(cx, cy, scale, skin, hair, shirt, st, opts) {
    var o = opts || {};
    var mood = st.feeling;
    var showPuzzle = !!o.showPuzzle;
    var showDrawing = !!o.showDrawing;
    var showBlocks = !!o.showBlocks;
    var showBook = !!o.showBook;
    var paperPlane = !!o.paperPlane;
    var raiseHand = (st.status === 'done' || st.status === 'independent' || (st.name === 'Adam' && st.status === 'stuck'));

    var eyeSvg;
    if (mood === 'happy' || mood === 'proud' || mood === 'relieved') {
      eyeSvg =
        '<path d="M-10 -2 Q-7 -7 -4 -2" fill="none" stroke="' + O + '" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M4 -2 Q7 -7 10 -2" fill="none" stroke="' + O + '" stroke-width="2.5" stroke-linecap="round"/>';
    } else {
      eyeSvg =
        '<circle cx="-7.5" cy="-2" r="5" fill="#FFFFFF" stroke="' + O + '" stroke-width="2"/>' +
        '<circle cx="-7.5" cy="-2" r="2.7" fill="' + O + '"/>' +
        '<circle cx="-8.7" cy="-3.2" r="1.1" fill="#FFFFFF"/>' +
        '<circle cx="7.5" cy="-2" r="5" fill="#FFFFFF" stroke="' + O + '" stroke-width="2"/>' +
        '<circle cx="7.5" cy="-2" r="2.7" fill="' + O + '"/>' +
        '<circle cx="6.3" cy="-3.2" r="1.1" fill="#FFFFFF"/>';
    }

    var browSvg = (mood === 'confused' || mood === 'unsure' || mood === 'rushed')
      ? '<path d="M-12 -10 Q-7 -13 -3 -9" fill="none" stroke="' + O + '" stroke-width="2.1" stroke-linecap="round"/>' +
        '<path d="M3 -9 Q7 -13 12 -10" fill="none" stroke="' + O + '" stroke-width="2.1" stroke-linecap="round"/>'
      : '';

    var mouthSvg = (mood === 'confused' || mood === 'unsure' || mood === 'bored')
      ? '<path d="M-5.5 8 Q0 5 5.5 8" fill="none" stroke="' + O + '" stroke-width="2.3" stroke-linecap="round"/>'
      : '<path d="M-6 5.5 Q0 11 6 5.5" fill="none" stroke="' + O + '" stroke-width="2.3" stroke-linecap="round"/>';

    var rightArmClass = raiseHand ? ' class="tp-arm-raise"' : '';
    var armSvg = raiseHand
      ? '<g' + rightArmClass + '>' +
          '<path d="M18 32 Q32 8 28 -14" fill="none" stroke="' + shirt + '" stroke-width="11" stroke-linecap="round"/>' +
          '<path d="M18 32 Q32 8 28 -14" fill="none" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="28" cy="-16" r="5.2" fill="' + skin + '" stroke="' + O + '" stroke-width="2"/>' +
        '</g>'
      : (st.feeling === 'bored'
        ? '<g class="tp-arm-wait">' +
            '<path d="M-20 40 Q-26 22 -14 13" fill="none" stroke="' + shirt + '" stroke-width="10" stroke-linecap="round"/>' +
            '<path d="M-20 40 Q-26 22 -14 13" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>' +
            '<circle cx="-12" cy="13" r="4.8" fill="' + skin + '" stroke="' + O + '" stroke-width="1.8"/>' +
          '</g>'
        : '');

    var deskItem = '';
    if (showBlocks) {
      deskItem =
        '<g class="tp-block-move">' +
          '<rect x="-26" y="34" width="12" height="12" rx="3" fill="#FFE799" stroke="' + O + '" stroke-width="1.8"/>' +
          '<rect x="-6" y="34" width="12" height="12" rx="3" fill="#F9A8D4" stroke="' + O + '" stroke-width="1.8"/>' +
          '<rect x="14" y="34" width="12" height="12" rx="3" fill="#A4E0CA" stroke="' + O + '" stroke-width="1.8"/>' +
        '</g>';
    } else if (showPuzzle) {
      deskItem =
        '<rect x="-26" y="45" width="52" height="24" rx="6" fill="#FFE799" stroke="' + O + '" stroke-width="2"/>' +
        '<path d="M-12 56 H12 M-12 62 H4" stroke="' + O + '" stroke-width="2" stroke-linecap="round"/>';
    } else if (showDrawing) {
      deskItem =
        '<rect x="-26" y="45" width="52" height="24" rx="6" fill="#FFFFFF" stroke="' + O + '" stroke-width="2"/>' +
        '<circle cx="-9" cy="57" r="5" fill="#F9A8D4" stroke="' + O + '" stroke-width="1.3"/>' +
        '<circle cx="9" cy="57" r="5" fill="#A4E0CA" stroke="' + O + '" stroke-width="1.3"/>';
    } else if (showBook) {
      deskItem =
        '<rect x="-28" y="47" width="56" height="22" rx="5" fill="#FFFFFF" stroke="' + O + '" stroke-width="2"/>' +
        '<circle cx="-12" cy="58" r="3.8" fill="#FFE799" stroke="' + O + '" stroke-width="1.4"/>' +
        '<circle cx="0" cy="58" r="3.8" fill="#FFE799" stroke="' + O + '" stroke-width="1.4"/>' +
        '<circle cx="12" cy="58" r="3.8" fill="#FFE799" stroke="' + O + '" stroke-width="1.4"/>';
    }

    var planeSvg = paperPlane
      ? '<g class="tp-plane-float" transform="translate(22,32)"><path d="M-8 6 L14 -4 L2 10 L-1 4 Z" fill="#FFFFFF" stroke="' + O + '" stroke-width="1.8" stroke-linejoin="round"/></g>'
      : '';

    var statusChip = '';
    if (st.status === 'stuck') {
      statusChip = '<g class="tp-badge-pop"><circle cx="24" cy="-24" r="11" fill="#FFE799" stroke="' + O + '" stroke-width="2.2"/><text x="24" y="-19" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="' + O + '">?</text></g>';
    } else if (st.status === 'independent') {
      statusChip = '<g class="tp-badge-pop"><circle cx="24" cy="-24" r="11" fill="#A4E0CA" stroke="' + O + '" stroke-width="2.2"/><path d="M19 -24 L23 -20 L29 -28" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>';
    } else if (st.status === 'waiting') {
      statusChip = '<g class="tp-badge-pop"><circle cx="24" cy="-24" r="11" fill="#FFD3C4" stroke="' + O + '" stroke-width="2.2"/><text x="24" y="-19" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="' + O + '">…</text></g>';
    } else if (st.status === 'copied') {
      statusChip = '<g class="tp-badge-pop"><circle cx="24" cy="-24" r="11" fill="#E6E1F4" stroke="' + O + '" stroke-width="2.2"/><text x="24" y="-19" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="' + O + '">!</text></g>';
    }

    var roleCls = 'tp-student tp-student-' + st.name.toLowerCase();
    var moodCls = (mood === 'proud' || mood === 'happy') ? ' is-happy' : (mood === 'confused' || mood === 'unsure' ? ' is-confused' : (mood === 'bored' ? ' is-waiting' : ''));

    return (
      '<g transform="translate(' + cx + ',' + cy + ') scale(' + scale + ')" class="' + roleCls + moodCls + '">' +
        '<g class="tp-student-body">' +
          '<path d="M-24 68 C-24 36 -17 26 0 26 C17 26 24 36 24 68 Z" fill="' + shirt + '" stroke="' + O + '" stroke-width="2.6" stroke-linejoin="round"/>' +
          armSvg +
          '<g class="tp-student-head">' +
            '<circle cx="0" cy="0" r="22" fill="' + hair + '" stroke="' + O + '" stroke-width="2.5"/>' +
            '<circle cx="0" cy="2" r="19" fill="' + skin + '" stroke="' + O + '" stroke-width="2.3"/>' +
            '<path d="M-19 -2 C-16 -18 14 -20 19 -2 C10 -10 -10 -10 -19 -2 Z" fill="' + hair + '" stroke="' + O + '" stroke-width="2.1"/>' +
            browSvg + eyeSvg +
            '<circle cx="-11.5" cy="5.5" r="3" fill="#FFB3C6" fill-opacity="0.55"/>' +
            '<circle cx="11.5" cy="5.5" r="3" fill="#FFB3C6" fill-opacity="0.55"/>' +
            mouthSvg +
          '</g>' +
        '</g>' +
        '<rect x="-46" y="44" width="92" height="15" rx="7" fill="#EBD0B3" stroke="' + O + '" stroke-width="2.4"/>' +
        '<rect x="-38" y="59" width="12" height="32" rx="4" fill="#D5B28D" stroke="' + O + '" stroke-width="2"/>' +
        '<rect x="26" y="59" width="12" height="32" rx="4" fill="#D5B28D" stroke="' + O + '" stroke-width="2"/>' +
        deskItem +
        planeSvg +
        '<rect x="-26" y="72" width="52" height="16" rx="8" fill="#FFFFFF" stroke="' + O + '" stroke-width="1.6"/>' +
        '<text x="0" y="84" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="10.5" font-weight="700" fill="' + O + '">' + esc(st.name) + '</text>' +
        statusChip +
      '</g>'
    );
  }

  function buildBoardArt(boardMode, isAfternoon) {
    if (boardMode === 'groups-12' || boardMode === 'groups-9') {
      var n = (boardMode === 'groups-9' || isAfternoon) ? '3' : '4';
      return (
        '<g class="tp-board-groups">' +
          '<circle cx="310" cy="96" r="23" fill="#FFE799" stroke="#FFFFFF" stroke-width="2.4"/>' +
          '<circle cx="386" cy="96" r="23" fill="#FFE799" stroke="#FFFFFF" stroke-width="2.4"/>' +
          '<circle cx="462" cy="96" r="23" fill="#FFE799" stroke="#FFFFFF" stroke-width="2.4"/>' +
          '<text x="310" y="102" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15" font-weight="700" fill="' + O + '">' + n + '</text>' +
          '<text x="386" y="102" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15" font-weight="700" fill="' + O + '">' + n + '</text>' +
          '<text x="462" y="102" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15" font-weight="700" fill="' + O + '">' + n + '</text>' +
        '</g>'
      );
    }
    var txt = isAfternoon ? '9 stars → 3 baskets' : '12 stars → 3 baskets';
    return (
      '<g class="tp-board-prompt">' +
        '<text x="386" y="92" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" font-weight="700" fill="#FFFFFF">' + esc(txt) + '</text>' +
        '<rect x="296" y="106" width="46" height="19" rx="6" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>' +
        '<rect x="363" y="106" width="46" height="19" rx="6" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>' +
        '<rect x="430" y="106" width="46" height="19" rx="6" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>' +
      '</g>'
    );
  }

  function renderFocusStudentSvg(state, focusId) {
    var st = state.students[focusId] || state.students.adam;
    var skin = focusId === 'maya' ? '#B8845F' : (focusId === 'omar' ? '#F1C6A4' : '#E9B996');
    var hair = focusId === 'maya' ? '#2E2335' : (focusId === 'omar' ? '#C47A4B' : '#4A3228');
    var shirt = focusId === 'maya' ? '#FFE799' : (focusId === 'omar' ? '#F9C5D5' : '#9FD8F6');
    var showBlocks = focusId === 'adam' && (state.checkedBlocks || state.morningChoice === 'class-independent' || state.middayChoice === 'coach-blocks');
    var showPuzzle = (focusId === 'maya' || focusId === 'omar') && (state.usedPuzzleCards || st.status === 'working');
    var showDrawing = focusId === 'omar' && (st.feeling === 'bored' || st.status === 'working');

    var svg =
      '<rect width="800" height="320" fill="#FFF7EB"/>' +
      '<rect x="46" y="30" width="170" height="114" rx="18" fill="#D5F0FB" stroke="' + O + '" stroke-width="3"/>' +
      '<circle cx="156" cy="70" r="18" fill="#FFE799"/>' +
      '<rect x="0" y="214" width="800" height="106" fill="#F2DEC5"/>' +
      '<ellipse cx="400" cy="272" rx="220" ry="32" fill="#E5DCF7" stroke="' + O + '" stroke-width="2" stroke-opacity="0.32"/>' +
      // Cozy desk close-up
      drawStudentSvg(400, 150, 1.38, skin, hair, shirt, st, {
        showBook: !showPuzzle && !showDrawing && !showBlocks,
        showBlocks: showBlocks,
        showPuzzle: showPuzzle,
        showDrawing: showDrawing,
        paperPlane: focusId === 'omar' && st.feeling === 'bored'
      });

    return '<svg viewBox="0 0 800 320" class="cq-story-svg tp-focus-svg" role="img" aria-label="' + esc(st.name + ' at their desk in Room 2B') + '">' + svg + '</svg>';
  }

  function renderClassroomSvg(state, opts) {
    var options = opts || {};
    var focusId = options.focusStudent || state.focusStudent || '';
    if (focusId === 'adam' || focusId === 'maya' || focusId === 'omar') {
      return renderFocusStudentSvg(state, focusId);
    }

    var s = state.students;
    var action = getActionMeta(options.actionId || state.activeAction || 'teacher-greet');
    var isAfternoon = state.phase === 'midday-decision' || state.phase === 'afternoon-result' || state.phase === 'reflection';
    var showBoardGroups = state.morningChoice === 'picture-model' || state.middayChoice === 'invite-omar-draw' || action.boardMode === 'groups-12' || action.boardMode === 'groups-9';
    var boardMode = showBoardGroups ? (isAfternoon ? 'groups-9' : 'groups-12') : (isAfternoon ? 'stars-9' : 'stars-12');
    var showCardsOnDesks = state.usedPuzzleCards || state.middayChoice === 'cards-plus-check' || state.middayChoice === 'adam-solo-maya-card';
    var showAdamBlocks = state.checkedBlocks || state.morningChoice === 'class-independent' || state.middayChoice === 'coach-blocks';
    var mayaNearAdam = (state.morningChoice === 'ask-maya' && state.phase !== 'explore') || action.id === 'students-together';

    var adamX = 274;
    var mayaX = mayaNearAdam ? 364 : 464;
    var omarX = 626;

    var svg =
      '<rect width="800" height="320" fill="#FFF7EB"/>' +
      // Sunny classroom window
      '<rect x="34" y="28" width="114" height="108" rx="16" fill="#D5F0FB" stroke="' + O + '" stroke-width="2.8"/>' +
      '<circle cx="112" cy="64" r="15" fill="#FFE799"/>' +
      '<line x1="91" y1="28" x2="91" y2="136" stroke="' + O + '" stroke-width="2.2"/>' +
      // Whiteboard with warm wood frame
      '<rect x="220" y="28" width="332" height="114" rx="16" fill="#89C9A9" stroke="#C79F7A" stroke-width="7"/>' +
      '<rect x="220" y="28" width="332" height="114" rx="16" fill="none" stroke="' + O + '" stroke-width="2.5"/>' +
      '<text x="386" y="56" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12.5" font-weight="700" fill="#FFFFFF" fill-opacity="0.92">Room 2B · Math Time</text>' +
      buildBoardArt(boardMode, isAfternoon) +
      // Bookshelf & puzzle cards
      '<rect x="630" y="38" width="136" height="140" rx="13" fill="#EBD0B3" stroke="' + O + '" stroke-width="2.6"/>' +
      '<rect x="648" y="58" width="22" height="42" rx="5" fill="#F9A8D4" stroke="' + O + '" stroke-width="1.9"/>' +
      '<rect x="678" y="64" width="22" height="36" rx="5" fill="#FFE799" stroke="' + O + '" stroke-width="1.9"/>' +
      '<rect x="708" y="56" width="22" height="44" rx="5" fill="#83B7DA" stroke="' + O + '" stroke-width="1.9"/>' +
      '<rect x="648" y="120" width="98" height="36" rx="8" fill="#FFF3C4" stroke="' + O + '" stroke-width="2.1"/>' +
      '<text x="697" y="142" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11" font-weight="700" fill="' + O + '">Puzzle Cards</text>' +
      // Warm floor & cozy rug
      '<rect x="0" y="204" width="800" height="116" fill="#F2DEC5"/>' +
      '<ellipse cx="448" cy="272" rx="260" ry="34" fill="#E5DCF7" stroke="' + O + '" stroke-width="2" stroke-opacity="0.32"/>' +
      // Hands-on block tray on left
      '<g transform="translate(182,232)">' +
        '<rect x="-32" y="0" width="64" height="30" rx="8" fill="#B9DDF5" stroke="' + O + '" stroke-width="2.2"/>' +
        '<rect x="-20" y="-11" width="12" height="12" rx="3" fill="#FFE799" stroke="' + O + '" stroke-width="1.7"/>' +
        '<rect x="-4" y="-11" width="12" height="12" rx="3" fill="#F9A8D4" stroke="' + O + '" stroke-width="1.7"/>' +
        '<rect x="12" y="-11" width="12" height="12" rx="3" fill="#A4E0CA" stroke="' + O + '" stroke-width="1.7"/>' +
        '<text x="0" y="19" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="10" font-weight="700" fill="' + O + '">Blocks</text>' +
      '</g>' +
      // Three individual students with distinct live visual states
      drawStudentSvg(adamX, 186, 0.96, '#E9B996', '#4A3228', '#9FD8F6', s.adam, { showBook: !showAdamBlocks, showBlocks: showAdamBlocks }) +
      drawStudentSvg(mayaX, 186, 0.96, '#B8845F', '#2E2335', '#FFE799', s.maya, { showBook: !showCardsOnDesks, showPuzzle: showCardsOnDesks }) +
      drawStudentSvg(omarX, 186, 0.96, '#F1C6A4', '#C47A4B', '#F9C5D5', s.omar, {
        showPuzzle: showCardsOnDesks && s.omar.status === 'working',
        showDrawing: s.omar.feeling === 'bored' || s.omar.status === 'working' || !showCardsOnDesks,
        paperPlane: s.omar.feeling === 'bored'
      });

    return '<svg viewBox="0 0 800 320" class="cq-story-svg" role="img" aria-label="Room 2B classroom showing Adam, Maya, and Omar">' + svg + '</svg>';
  }

  global.KIDVENTURE_TEACHER_PILOT = {
    ID: PILOT_ID,
    ACTIONS: STORY_ACTIONS,
    VALID_ACTION_IDS: VALID_ACTION_IDS,
    validateActionId: validateActionId,
    getActionMeta: getActionMeta,
    listActionIds: listActionIds,
    meta: meta,
    createInitialState: createInitialState,
    getHotspots: getHotspots,
    countObservations: countObservations,
    getMorningChoices: getMorningChoices,
    getWhyOptions: getWhyOptions,
    applyMorningDecision: applyMorningDecision,
    getMiddayPrompt: getMiddayPrompt,
    getMiddayChoices: getMiddayChoices,
    applyMiddayDecision: applyMiddayDecision,
    getAdaptiveGuidance: getAdaptiveGuidance,
    buildReflection: buildReflection,
    replyToReflection: replyToReflection,
    renderClassroomSvg: renderClassroomSvg
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 2: Classroom Data
// ---------------------------------------------------------------------
// Kidventure Career Quest — Room 2B Reusable Data, Themes & Visual State Presets
// Contains static Kidventure-style classroom content with no AI calls or database writes.

(function (global) {
  var INK = '#514168';
  var CREAM = '#FFF8EE';

  // ---- 1. School Day Time States (visual lighting + clock angles only, no timers) ----
  var TIME_STATES = [
    {
      id: 'morning',
      label: 'Morning',
      displayTime: '8:30 AM',
      hourAngle: 255,
      minuteAngle: 180,
      wallTop: '#FFFBF3',
      wallBottom: '#FFF3E0',
      tintColor: '#FFE8A3',
      tintOpacity: 0.08,
      skyTop: '#BDE6FF',
      skyBottom: '#EBF8FF',
      celestial: 'sun-low'
    },
    {
      id: 'midday',
      label: 'Midday',
      displayTime: '12:00 PM',
      hourAngle: 0,
      minuteAngle: 0,
      wallTop: '#FFFDF8',
      wallBottom: '#FFF6E8',
      tintColor: '#FFFFFF',
      tintOpacity: 0.02,
      skyTop: '#AEE0FF',
      skyBottom: '#E3F5FF',
      celestial: 'sun-high'
    },
    {
      id: 'afternoon',
      label: 'Afternoon',
      displayTime: '2:15 PM',
      hourAngle: 67.5,
      minuteAngle: 90,
      wallTop: '#FFF5E8',
      wallBottom: '#FFE6C9',
      tintColor: '#F7C284',
      tintOpacity: 0.12,
      skyTop: '#F9D6A5',
      skyBottom: '#FFF0D6',
      celestial: 'sun-warm'
    },
    {
      id: 'end-of-day',
      label: 'End of Day',
      displayTime: '3:30 PM',
      hourAngle: 105,
      minuteAngle: 180,
      wallTop: '#F2EAF7',
      wallBottom: '#F7E3D7',
      tintColor: '#C8B6E2',
      tintOpacity: 0.15,
      skyTop: '#D3BCEB',
      skyBottom: '#FADAC8',
      celestial: 'sun-set'
    }
  ];

  // ---- 2. Window Weather Conditions ----
  var WEATHER_STATES = [
    { id: 'sunny', label: 'Sunny' },
    { id: 'cloudy', label: 'Cloudy' },
    { id: 'rainy', label: 'Rainy' },
    { id: 'windy', label: 'Windy' }
  ];

  // ---- 3. Globe Language Greetings (offline, no external translation API) ----
  var GLOBE_GREETINGS = [
    { id: 'en', language: 'English', greeting: 'Hello', script: 'Hello!', lang: 'en-US', badgeBg: '#CBEBFF', note: 'A warm wave hello.' },
    { id: 'ar', language: 'Arabic', greeting: 'Marhaba', script: 'مرحبا', lang: 'ar-SA', badgeBg: '#D6F0E6', note: 'A friendly welcome greeting.' },
    { id: 'fr', language: 'French', greeting: 'Bonjour', script: 'Bonjour !', lang: 'fr-FR', badgeBg: '#EAE0FA', note: 'Literally means "good day."' },
    { id: 'de', language: 'German', greeting: 'Hallo', script: 'Hallo!', lang: 'de-DE', badgeBg: '#FFF3CE', note: 'A cheerful everyday hello.' },
    { id: 'es', language: 'Spanish', greeting: 'Hola', script: '¡Hola!', lang: 'es-ES', badgeBg: '#FFE2D8', note: 'A bright hello for friends.' },
    { id: 'ja', language: 'Japanese', greeting: 'Konnichiwa', script: 'こんにちは', lang: 'ja-JP', badgeBg: '#F9DCEB', note: 'A polite daytime greeting.' }
  ];

  // ---- 4. Classroom Plant Growth Stages ----
  var PLANT_STAGES = [
    { id: 'sprout', label: 'Small sprout' },
    { id: 'young', label: 'Young plant' },
    { id: 'growing', label: 'Growing plant' },
    { id: 'full', label: 'Fully grown plant' },
    { id: 'flowering', label: 'Flowering plant' }
  ];

  // ---- 5. Bookshelf Reusable Story Themes ----
  var BOOKS = [
    {
      id: 'forest',
      title: 'Forest',
      spineColor: '#89C9A9',
      coverBg: '#E6F6EE',
      pages: [
        {
          caption: 'Tall trees wake up in the sunny forest.',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#E6F6EE"/>' +
            '<rect x="0" y="132" width="280" height="38" fill="#A4E0CA"/>' +
            '<circle cx="222" cy="40" r="22" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.4"/>' +
            '<g class="tr-pop-layer">' +
              '<rect x="56" y="76" width="18" height="60" rx="5" fill="#D2AC84" stroke="' + INK + '" stroke-width="2.4"/>' +
              '<circle cx="65" cy="64" r="30" fill="#77B997" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<rect x="136" y="64" width="22" height="72" rx="6" fill="#C9A079" stroke="' + INK + '" stroke-width="2.4"/>' +
              '<circle cx="147" cy="48" r="36" fill="#89C9A9" stroke="' + INK + '" stroke-width="2.6"/>' +
            '</g>' +
            '<circle cx="212" cy="130" r="9" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
            '<circle cx="212" cy="130" r="3.5" fill="#FFE58F"/>'
        },
        {
          caption: 'A little fox naps under a cozy leaf.',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#DDF3E8"/>' +
            '<path d="M0 128 Q140 104 280 128 V170 H0 Z" fill="#9FD6B9"/>' +
            '<g class="tr-pop-layer">' +
              '<ellipse cx="140" cy="118" rx="46" ry="24" fill="#F2AE91" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<circle cx="104" cy="108" r="20" fill="#F2AE91" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<polygon points="88,94 94,72 106,90" fill="#F2AE91" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
              '<polygon points="106,90 116,74 122,94" fill="#F2AE91" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
              '<path d="M94 110 Q100 115 106 110" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' +
              '<circle cx="182" cy="114" r="14" fill="#FFF8EE" stroke="' + INK + '" stroke-width="2.4"/>' +
            '</g>' +
            '<path d="M36 62 Q70 36 96 66 Q66 78 36 62 Z" fill="#77B997" stroke="' + INK + '" stroke-width="2.2"/>'
        }
      ]
    },
    {
      id: 'space',
      title: 'Space',
      spineColor: '#9D8CD4',
      coverBg: '#ECE6FA',
      pages: [
        {
          caption: 'A bright rocket zooms past sleepy stars.',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#463A63"/>' +
            '<circle cx="44" cy="36" r="3" fill="#FFE58F"/>' +
            '<circle cx="88" cy="70" r="2.5" fill="#FFFFFF"/>' +
            '<circle cx="220" cy="40" r="4" fill="#FFE58F"/>' +
            '<circle cx="242" cy="112" r="3" fill="#A9D9FA"/>' +
            '<circle cx="52" cy="126" r="22" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.4"/>' +
            '<ellipse cx="52" cy="126" rx="34" ry="8" fill="none" stroke="#FFF3CE" stroke-width="3.5" transform="rotate(-14 52 126)"/>' +
            '<g class="tr-pop-layer" transform="translate(152,84) rotate(-22)">' +
              '<path d="M0 -38 C18 -20 20 12 16 32 H-16 C-20 12 -18 -20 0 -38 Z" fill="#FFF8EE" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<path d="M0 -38 C10 -26 12 -14 14 -12 H-14 C-12 -14 -10 -26 0 -38 Z" fill="#E06C75" stroke="' + INK + '" stroke-width="2.2"/>' +
              '<circle cx="0" cy="2" r="8" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2.2"/>' +
              '<polygon points="-10,32 0,52 10,32" fill="#FFE58F"/>' +
            '</g>'
        },
        {
          caption: 'A friendly ringed planet floats in pastel space.',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#514168"/>' +
            '<circle cx="62" cy="34" r="3" fill="#FFE58F"/>' +
            '<circle cx="216" cy="128" r="3.5" fill="#FFE58F"/>' +
            '<circle cx="204" cy="36" r="18" fill="#FFF8EE" fill-opacity="0.9"/>' +
            '<g class="tr-pop-layer">' +
              '<circle cx="136" cy="88" r="38" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2.8"/>' +
              '<path d="M104 78 Q136 66 168 82" stroke="#D6F0E6" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<ellipse cx="136" cy="88" rx="68" ry="16" fill="none" stroke="#F7C97E" stroke-width="7" transform="rotate(-12 136 88)"/>' +
            '</g>'
        }
      ]
    },
    {
      id: 'ocean',
      title: 'Ocean',
      spineColor: '#76BFE5',
      coverBg: '#E6F5FD',
      pages: [
        {
          caption: 'Little fish swirl around sunny coral.',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#CBEBFF"/>' +
            '<path d="M0 132 Q70 116 140 132 T280 132 V170 H0 Z" fill="#F7DCAC"/>' +
            '<path d="M56 136 C46 96 66 80 70 108 C76 80 96 96 86 136 Z" fill="#F59E8E" stroke="' + INK + '" stroke-width="2.2"/>' +
            '<g class="tr-pop-layer">' +
              '<ellipse cx="152" cy="72" rx="28" ry="18" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.5"/>' +
              '<polygon points="178,72 198,58 198,86" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
              '<circle cx="138" cy="68" r="3.5" fill="' + INK + '"/>' +
              '<circle cx="116" cy="48" r="5" fill="#FFFFFF" stroke="#76BFE5" stroke-width="2"/>' +
              '<circle cx="102" cy="34" r="3.5" fill="#FFFFFF" stroke="#76BFE5" stroke-width="1.8"/>' +
            '</g>'
        },
        {
          caption: 'A gentle sea turtle glides through soft waves.',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#BFE4FA"/>' +
            '<path d="M24 38 Q70 28 116 38 M164 46 Q210 36 256 46" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.7"/>' +
            '<g class="tr-pop-layer">' +
              '<ellipse cx="144" cy="92" rx="44" ry="26" fill="#89C9A9" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<ellipse cx="144" cy="86" rx="26" ry="14" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2"/>' +
              '<circle cx="90" cy="88" r="14" fill="#89C9A9" stroke="' + INK + '" stroke-width="2.4"/>' +
              '<circle cx="85" cy="85" r="2.6" fill="' + INK + '"/>' +
              '<ellipse cx="122" cy="118" rx="16" ry="7" fill="#77B997" stroke="' + INK + '" stroke-width="2.2" transform="rotate(18 122 118)"/>' +
              '<ellipse cx="168" cy="118" rx="14" ry="6" fill="#77B997" stroke="' + INK + '" stroke-width="2.2" transform="rotate(-12 168 118)"/>' +
            '</g>'
        }
      ]
    },
    {
      id: 'animals',
      title: 'Animals',
      spineColor: '#F59E8E',
      coverBg: '#FFF0EC',
      pages: [
        {
          caption: 'Bunnies hop happily through soft meadow grass.',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#FFF3E5"/>' +
            '<rect x="0" y="122" width="280" height="48" fill="#BFE6CC"/>' +
            '<g class="tr-pop-layer">' +
              '<ellipse cx="122" cy="52" rx="9" ry="28" fill="#FFF8EE" stroke="' + INK + '" stroke-width="2.4" transform="rotate(-10 122 52)"/>' +
              '<ellipse cx="148" cy="50" rx="9" ry="28" fill="#FFF8EE" stroke="' + INK + '" stroke-width="2.4" transform="rotate(10 148 50)"/>' +
              '<ellipse cx="136" cy="116" rx="34" ry="24" fill="#FFF8EE" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<circle cx="136" cy="84" r="24" fill="#FFF8EE" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<circle cx="128" cy="82" r="3" fill="' + INK + '"/>' +
              '<circle cx="144" cy="82" r="3" fill="' + INK + '"/>' +
              '<ellipse cx="120" cy="91" rx="4.5" ry="2.8" fill="#FFD6E7"/>' +
              '<ellipse cx="152" cy="91" rx="4.5" ry="2.8" fill="#FFD6E7"/>' +
              '<circle cx="136" cy="90" r="2.8" fill="#F59E8E"/>' +
            '</g>'
        },
        {
          caption: 'A cheerful owl peeks from a warm branch.',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#FFF6DC"/>' +
            '<path d="M0 118 Q130 108 280 122" stroke="#C9A079" stroke-width="14" stroke-linecap="round"/>' +
            '<g class="tr-pop-layer">' +
              '<ellipse cx="140" cy="86" rx="30" ry="34" fill="#9D8CD4" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<ellipse cx="140" cy="94" rx="19" ry="21" fill="#FFF8EE"/>' +
              '<circle cx="128" cy="74" r="10" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.2"/>' +
              '<circle cx="152" cy="74" r="10" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.2"/>' +
              '<circle cx="128" cy="74" r="4.5" fill="' + INK + '"/>' +
              '<circle cx="152" cy="74" r="4.5" fill="' + INK + '"/>' +
              '<polygon points="135,82 145,82 140,90" fill="#F7C97E" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
            '</g>'
        }
      ]
    },
    {
      id: 'shapes-numbers',
      title: 'Shapes',
      spineColor: '#F7C97E',
      coverBg: '#FFF8E2',
      pages: [
        {
          caption: '1 circle, 2 triangles, and 3 happy stars!',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#FFF9EA"/>' +
            '<g class="tr-pop-layer">' +
              '<circle cx="62" cy="82" r="28" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<text x="62" y="88" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="22" font-weight="700" fill="' + INK + '">1</text>' +
              '<polygon points="140,48 110,104 170,104" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
              '<text x="140" y="94" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="22" font-weight="700" fill="' + INK + '">2</text>' +
              '<rect x="194" y="54" width="54" height="54" rx="10" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2.6"/>' +
              '<text x="221" y="89" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="22" font-weight="700" fill="' + INK + '">3</text>' +
            '</g>' +
            '<text x="140" y="142" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="#6B5B82">Circle  ·  Triangle  ·  Square</text>'
        },
        {
          caption: 'Patterns repeat in fun pastel colors.',
          svg:
            '<rect x="0" y="0" width="280" height="170" rx="14" fill="#FFF6DE"/>' +
            '<g class="tr-pop-layer">' +
              '<circle cx="48" cy="84" r="19" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.4"/>' +
              '<rect x="82" y="65" width="38" height="38" rx="8" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2.4"/>' +
              '<circle cx="152" cy="84" r="19" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.4"/>' +
              '<rect x="186" y="65" width="38" height="38" rx="8" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2.4"/>' +
              '<circle cx="246" cy="84" r="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2"/>' +
            '</g>'
        }
      ]
    }
  ];

  // ---- 6. Classroom Artwork Display (supports adding new drawings programmatically!) ----
  var ARTWORK_ITEMS = [
    {
      id: 'art-house',
      title: 'Sunny House',
      artist: 'Adam',
      bg: '#E8F6FF',
      frameColor: '#F7C97E',
      svg:
        '<rect x="0" y="0" width="120" height="90" fill="#E8F6FF"/>' +
        '<rect x="0" y="64" width="120" height="26" fill="#A4E0CA"/>' +
        '<circle cx="96" cy="20" r="10" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="30" y="38" width="52" height="34" rx="3" fill="#FFF3CE" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<polygon points="24,40 56,16 88,40" fill="#F59E8E" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<rect x="50" y="52" width="12" height="20" rx="2" fill="#D2AC84" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<rect x="36" y="46" width="10" height="10" rx="2" fill="#9FD8F6" stroke="' + INK + '" stroke-width="1.6"/>'
    },
    {
      id: 'art-flower',
      title: 'Spring Flower',
      artist: 'Maya',
      bg: '#FFF6E8',
      frameColor: '#A4E0CA',
      svg:
        '<rect x="0" y="0" width="120" height="90" fill="#FFF6E8"/>' +
        '<line x1="60" y1="44" x2="60" y2="82" stroke="#77B997" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="46" cy="64" rx="12" ry="6" fill="#89C9A9" stroke="' + INK + '" stroke-width="1.8" transform="rotate(-24 46 64)"/>' +
        '<circle cx="60" cy="22" r="10" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="75" cy="34" r="10" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="68" cy="48" r="10" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="52" cy="48" r="10" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="45" cy="34" r="10" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="60" cy="36" r="10" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>'
    },
    {
      id: 'art-animal',
      title: 'Happy Cat',
      artist: 'Omar',
      bg: '#F3ECFC',
      frameColor: '#DCC6F5',
      svg:
        '<rect x="0" y="0" width="120" height="90" fill="#F3ECFC"/>' +
        '<polygon points="34,42 40,18 54,34" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<polygon points="86,42 80,18 66,34" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<circle cx="60" cy="50" r="26" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="50" cy="46" r="3" fill="' + INK + '"/>' +
        '<circle cx="70" cy="46" r="3" fill="' + INK + '"/>' +
        '<polygon points="56,52 64,52 60,57" fill="#F59E8E"/>' +
        '<path d="M52 60 Q60 66 68 60" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>'
    },
    {
      id: 'art-planet',
      title: 'Pastel Planet',
      artist: 'Adam',
      bg: '#4A3F64',
      frameColor: '#9FD8F6',
      svg:
        '<rect x="0" y="0" width="120" height="90" fill="#4A3F64"/>' +
        '<circle cx="20" cy="18" r="2.2" fill="#FFE58F"/>' +
        '<circle cx="96" cy="24" r="2.6" fill="#FFFFFF"/>' +
        '<circle cx="26" cy="70" r="2" fill="#A9D9FA"/>' +
        '<circle cx="60" cy="46" r="20" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<ellipse cx="60" cy="46" rx="38" ry="9" fill="none" stroke="#F7C97E" stroke-width="4.5" transform="rotate(-15 60 46)"/>'
    },
    {
      id: 'art-rainbow',
      title: 'Rainbow Sky',
      artist: 'Maya',
      bg: '#E8F6FF',
      frameColor: '#F9B5A8',
      svg:
        '<rect x="0" y="0" width="120" height="90" fill="#E8F6FF"/>' +
        '<path d="M16 74 C22 22 98 22 104 74" stroke="#F59E8E" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<path d="M26 74 C32 34 88 34 94 74" stroke="#FFE58F" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<path d="M36 74 C40 44 80 44 84 74" stroke="#A4E0CA" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<path d="M46 74 C49 54 71 54 74 74" stroke="#9FD8F6" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="20" cy="74" rx="14" ry="8" fill="#FFFFFF"/>' +
        '<ellipse cx="100" cy="74" rx="14" ry="8" fill="#FFFFFF"/>'
    },
    {
      id: 'art-patterns',
      title: 'Fun Patterns',
      artist: 'Omar',
      bg: '#FFF8EC',
      frameColor: '#EBD0B3',
      svg:
        '<rect x="0" y="0" width="120" height="90" fill="#FFF8EC"/>' +
        '<circle cx="26" cy="28" r="11" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="49" y="17" width="22" height="22" rx="5" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2"/>' +
        '<polygon points="94,16 82,39 106,39" fill="#FFE58F" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<rect x="15" y="51" width="22" height="22" rx="5" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2"/>' +
        '<polygon points="60,50 48,73 72,73" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="94" cy="62" r="11" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>'
    }
  ];

  // ---- 7. Hidden Apple Worm Jokes & Greetings ----
  var WORM_MESSAGES = [
    'Peek-a-boo! Nice classroom!',
    'What reads inside an apple? A bookworm!',
    'Have a bright day in Room 2B!',
    'Oh! You found my cozy snack spot!'
  ];

  // ---- 8. Reusable Student Notebook States (all 8 requested visual states, no grading) ----
  var NOTEBOOK_STATES = [
    {
      id: 'completed',
      label: 'Completed work',
      caption: 'All three neat rows are finished.',
      svg:
        '<rect x="0" y="0" width="260" height="170" rx="10" fill="#FFFFFF"/>' +
        '<line x1="20" y1="42" x2="240" y2="42" stroke="#D5E4F0" stroke-width="2"/>' +
        '<line x1="20" y1="84" x2="240" y2="84" stroke="#D5E4F0" stroke-width="2"/>' +
        '<line x1="20" y1="126" x2="240" y2="126" stroke="#D5E4F0" stroke-width="2"/>' +
        '<text x="34" y="34" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="' + INK + '">2 + 1 = 3</text>' +
        '<text x="34" y="76" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="' + INK + '">3 + 1 = 4</text>' +
        '<text x="34" y="118" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="' + INK + '">2 + 3 = 5</text>' +
        '<circle cx="212" cy="30" r="10" fill="#A4E0CA"/><path d="M207 30 L211 34 L218 26" stroke="#2D6A52" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<circle cx="212" cy="72" r="10" fill="#A4E0CA"/><path d="M207 72 L211 76 L218 68" stroke="#2D6A52" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<circle cx="212" cy="114" r="10" fill="#A4E0CA"/><path d="M207 114 L211 118 L218 110" stroke="#2D6A52" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    },
    {
      id: 'unfinished',
      label: 'Unfinished work',
      caption: 'The first problem is started, the rest are waiting.',
      svg:
        '<rect x="0" y="0" width="260" height="170" rx="10" fill="#FFFFFF"/>' +
        '<line x1="20" y1="42" x2="240" y2="42" stroke="#D5E4F0" stroke-width="2"/>' +
        '<line x1="20" y1="84" x2="240" y2="84" stroke="#D5E4F0" stroke-width="2"/>' +
        '<line x1="20" y1="126" x2="240" y2="126" stroke="#D5E4F0" stroke-width="2"/>' +
        '<text x="34" y="34" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="' + INK + '">2 + 2 = 4</text>' +
        '<text x="34" y="76" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="' + INK + '">3 + 2 =</text>' +
        '<rect x="116" y="54" width="38" height="24" rx="6" fill="#FFF8E2" stroke="#D8B692" stroke-width="2"/>' +
        '<text x="34" y="118" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="#A396B5">4 + 1 =</text>' +
        '<rect x="116" y="96" width="38" height="24" rx="6" fill="#FAF7F2" stroke="#E0D6C8" stroke-width="2"/>'
    },
    {
      id: 'drawings',
      label: 'Simple drawings',
      caption: 'Sketches of a sun, cloud, and tiny flowers.',
      svg:
        '<rect x="0" y="0" width="260" height="170" rx="10" fill="#FFFDF8"/>' +
        '<circle cx="72" cy="60" r="24" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<ellipse cx="182" cy="66" rx="34" ry="18" fill="#CBEBFF" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<ellipse cx="164" cy="56" rx="18" ry="14" fill="#CBEBFF" stroke="' + INK + '" stroke-width="2"/>' +
        '<line x1="112" y1="108" x2="112" y2="148" stroke="#77B997" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="112" cy="104" r="14" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="112" cy="104" r="5" fill="#FFE58F"/>' +
        '<line x1="158" y1="116" x2="158" y2="148" stroke="#77B997" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="158" cy="112" r="12" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2"/>'
    },
    {
      id: 'correct',
      label: 'Correct examples',
      caption: 'Matching apples with the right number.',
      svg:
        '<rect x="0" y="0" width="260" height="170" rx="10" fill="#F7FCF9"/>' +
        '<circle cx="48" cy="58" r="14" fill="#E97A7A" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="84" cy="58" r="14" fill="#E97A7A" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="120" cy="58" r="14" fill="#E97A7A" stroke="' + INK + '" stroke-width="2"/>' +
        '<text x="164" y="66" font-family="Fredoka, Nunito, sans-serif" font-size="24" font-weight="700" fill="' + INK + '">=  3</text>' +
        '<circle cx="48" cy="118" r="14" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="84" cy="118" r="14" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2"/>' +
        '<text x="164" y="126" font-family="Fredoka, Nunito, sans-serif" font-size="24" font-weight="700" fill="' + INK + '">=  2</text>'
    },
    {
      id: 'mistakes',
      label: 'Mistakes',
      caption: 'A natural learning mix-up ready to talk through.',
      svg:
        '<rect x="0" y="0" width="260" height="170" rx="10" fill="#FFFBF5"/>' +
        '<circle cx="44" cy="52" r="12" fill="#F7C97E" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="74" cy="52" r="12" fill="#F7C97E" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="104" cy="52" r="12" fill="#F7C97E" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="134" cy="52" r="12" fill="#F7C97E" stroke="' + INK + '" stroke-width="2"/>' +
        '<text x="174" y="60" font-family="Fredoka, Nunito, sans-serif" font-size="24" font-weight="700" fill="#B56556">= 3 ?</text>' +
        '<path d="M36 118 Q64 98 92 118 Q120 138 148 118" stroke="#E06C75" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<text x="180" y="124" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="#8C7B9E">hmm...</text>'
    },
    {
      id: 'blank',
      label: 'Blank pages',
      caption: 'A fresh empty page waiting for ideas.',
      svg:
        '<rect x="0" y="0" width="260" height="170" rx="10" fill="#FFFFFF"/>' +
        '<line x1="20" y1="36" x2="240" y2="36" stroke="#E6EEF5" stroke-width="1.8"/>' +
        '<line x1="20" y1="68" x2="240" y2="68" stroke="#E6EEF5" stroke-width="1.8"/>' +
        '<line x1="20" y1="100" x2="240" y2="100" stroke="#E6EEF5" stroke-width="1.8"/>' +
        '<line x1="20" y1="132" x2="240" y2="132" stroke="#E6EEF5" stroke-width="1.8"/>'
    },
    {
      id: 'counting',
      label: 'Counting exercises',
      caption: 'Dots grouped together for counting.',
      svg:
        '<rect x="0" y="0" width="260" height="170" rx="10" fill="#FFFFFF"/>' +
        '<text x="26" y="38" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="' + INK + '">1  2  3  4  5</text>' +
        '<circle cx="34" cy="74" r="10" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="62" cy="74" r="10" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="90" cy="74" r="10" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="132" y="54" width="102" height="40" rx="12" fill="#F2F9F6" stroke="#89C9A9" stroke-width="2"/>' +
        '<circle cx="156" cy="74" r="9" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="182" cy="74" r="9" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="208" cy="74" r="9" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2"/>' +
        '<text x="130" y="138" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="#6B5B82">How many dots?</text>'
    },
    {
      id: 'shapes-patterns',
      label: 'Shapes & patterns',
      caption: 'Colorful repeating shapes across the page.',
      svg:
        '<rect x="0" y="0" width="260" height="170" rx="10" fill="#FFFDF8"/>' +
        '<circle cx="44" cy="64" r="18" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="78" y="46" width="36" height="36" rx="7" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<polygon points="150,44 130,82 170,82" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<circle cx="204" cy="64" r="18" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="64" y="108" width="28" height="28" rx="6" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="114" y="108" width="28" height="28" rx="6" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="164" y="108" width="28" height="28" rx="6" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2"/>'
    }
  ];

  // ---- 9. Predefined Whiteboard "Living Shapes" (lightweight SVG/CSS reactions) ----
  var LIVING_SHAPES = [
    { id: 'star', label: 'Star', animClass: 'tr-live-star' },
    { id: 'flower', label: 'Flower', animClass: 'tr-live-flower' },
    { id: 'cloud', label: 'Cloud', animClass: 'tr-live-cloud' },
    { id: 'butterfly', label: 'Butterfly', animClass: 'tr-live-butterfly' },
    { id: 'sun', label: 'Sun', animClass: 'tr-live-sun' },
    { id: 'ball', label: 'Ball', animClass: 'tr-live-ball' }
  ];

  var BOARD_COLORS = [
    { id: 'marker-coral', color: '#E06C75', label: 'Coral' },
    { id: 'marker-blue', color: '#4D88B8', label: 'Blue' },
    { id: 'marker-purple', color: '#7B5EA7', label: 'Purple' },
    { id: 'marker-green', color: '#4D9B7A', label: 'Green' }
  ];

  var BOARD_TOKENS = ['A', 'B', 'C', '1', '2', '3'];

  // ---- 10. All 9 Required Student Expressions ----
  var EXPRESSIONS = [
    'happy', 'confused', 'curious', 'worried', 'thinking',
    'proud', 'surprised', 'frustrated', 'relieved'
  ];

  var POSES = [
    'sitting', 'raising-hand', 'looking-up', 'waving', 'turning',
    'writing', 'thinking', 'pointing-notebook', 'sharing', 'independent', 'celebrating'
  ];

  // ---- 11. Organized Learning Materials Tray & Valid Non-Overlapping Desk/Board Surfaces ----
  var DROP_ZONES = [
    {
      id: 'teacher-desk-top',
      label: "Ms. Hannah's desk",
      x: 56, y: 406, w: 204, h: 46, snapY: 432,
      slots: [[154, 434], [190, 434], [226, 434], [172, 416]]
    },
    {
      id: 'adam-desk-top',
      label: "Adam's desk",
      studentId: 'adam',
      x: 392, y: 486, w: 170, h: 42, snapY: 498,
      slots: [[412, 490], [516, 490], [442, 474], [548, 490]]
    },
    {
      id: 'maya-desk-top',
      label: "Maya's desk",
      studentId: 'maya',
      x: 602, y: 494, w: 170, h: 42, snapY: 506,
      slots: [[622, 498], [726, 498], [652, 482], [758, 498]]
    },
    {
      id: 'omar-desk-top',
      label: "Omar's desk",
      studentId: 'omar',
      x: 812, y: 486, w: 170, h: 42, snapY: 498,
      slots: [[832, 490], [936, 490], [862, 474], [968, 490]]
    },
    {
      id: 'whiteboard-rail',
      label: 'Whiteboard',
      cardsOnly: true,
      x: 364, y: 214, w: 448, h: 52, snapY: 244,
      slots: [[404, 244], [454, 244], [504, 244], [554, 244], [604, 244]]
    },
    {
      id: 'materials-tray',
      label: 'Materials tray',
      x: 368, y: 544, w: 516, h: 66, snapY: 582,
      returnHome: true
    }
  ];

  // Organized into 4 neat compartments of the wooden Learning Materials Tray:
  //   [1] Blocks: x=398..490   [2] Apples: x=524..586
  //   [3] Cards:  x=622..742   [4] Shapes: x=778..862
  var INITIAL_MATERIALS = [
    { id: 'mat-pen', kind: 'pen', label: 'Red pen', x: 110, y: 394, homeX: 110, homeY: 394, rot: -18, homeRot: -18 },
    { id: 'mat-pencil', kind: 'pencil', label: 'Pencil', x: 134, y: 396, homeX: 134, homeY: 396, rot: 14, homeRot: 14 },
    { id: 'mat-book', kind: 'book', label: 'Story book', x: 204, y: 432, homeX: 204, homeY: 432, rot: 0, homeRot: 0 },

    { id: 'mat-block-1', kind: 'block', color: '#9FD8F6', label: 'Blue counting block', group: 'blocks', x: 400, y: 582, homeX: 400, homeY: 582, rot: 0, homeRot: 0 },
    { id: 'mat-block-2', kind: 'block', color: '#FFE58F', label: 'Yellow counting block', group: 'blocks', x: 438, y: 582, homeX: 438, homeY: 582, rot: 0, homeRot: 0 },
    { id: 'mat-block-3', kind: 'block', color: '#A4E0CA', label: 'Mint counting block', group: 'blocks', x: 476, y: 582, homeX: 476, homeY: 582, rot: 0, homeRot: 0 },

    { id: 'mat-apple-1', kind: 'apple', label: 'Counting apple', group: 'apples', x: 528, y: 582, homeX: 528, homeY: 582, rot: 0, homeRot: 0 },
    { id: 'mat-apple-2', kind: 'apple', label: 'Counting apple', group: 'apples', x: 564, y: 582, homeX: 564, homeY: 582, rot: 0, homeRot: 0 },

    { id: 'mat-letter-a', kind: 'letter-card', cardText: 'A', label: 'Letter A card', group: 'cards', x: 616, y: 582, homeX: 616, homeY: 582, rot: 0, homeRot: 0 },
    { id: 'mat-num-1', kind: 'number-card', cardText: '1', label: 'Number 1 card', group: 'cards', x: 656, y: 582, homeX: 656, homeY: 582, rot: 0, homeRot: 0 },
    { id: 'mat-piccard', kind: 'picture-card', label: 'Picture card', group: 'cards', x: 696, y: 582, homeX: 696, homeY: 582, rot: 0, homeRot: 0 },
    { id: 'mat-paper', kind: 'paper', label: 'Paper sheet', group: 'cards', x: 736, y: 582, homeX: 736, homeY: 582, rot: 0, homeRot: 0 },

    { id: 'mat-shape-tri', kind: 'shape-triangle', label: 'Triangle shape', group: 'shapes', x: 786, y: 582, homeX: 786, homeY: 582, rot: 0, homeRot: 0 },
    { id: 'mat-shape-cir', kind: 'shape-circle', label: 'Circle shape', group: 'shapes', x: 822, y: 582, homeX: 822, homeY: 582, rot: 0, homeRot: 0 },
    { id: 'mat-shape-sq', kind: 'shape-square', label: 'Square shape', group: 'shapes', x: 858, y: 582, homeX: 858, homeY: 582, rot: 0, homeRot: 0 }
  ];

  // ---- 12. Reusable Visual States for Future Classroom Events ----
  var CLASSROOM_EVENT_PRESETS = {
    struggling: {
      teacher: { pose: 'listening', expression: 'friendly', x: 312, bubble: 'Take your time.' },
      students: {
        adam: { pose: 'thinking', expression: 'confused', bubble: '', thought: 'question' }
      }
    },
    completed: {
      students: {
        maya: { pose: 'independent', expression: 'proud', bubble: 'All done!', thought: 'star' }
      }
    },
    'waiting-help': {
      students: {
        adam: { pose: 'raising-hand', expression: 'curious', bubble: 'Can you help me?', thought: 'question' }
      }
    },
    sharing: {
      students: {
        maya: { pose: 'sharing', expression: 'happy', bubble: 'Here you go!', thought: 'heart' },
        omar: { pose: 'turning', expression: 'relieved', bubble: 'Thank you!', thought: '' }
      }
    },
    'marker-disagreement': {
      students: {
        adam: { pose: 'turning', expression: 'frustrated', bubble: 'I had it first.', thought: 'marker' },
        omar: { pose: 'turning', expression: 'worried', bubble: 'Can we share?', thought: 'marker' }
      }
    },
    'left-out': {
      students: {
        adam: { pose: 'sitting', expression: 'worried', bubble: '', thought: 'cloud' },
        maya: { pose: 'sharing', expression: 'happy', bubble: '' },
        omar: { pose: 'sharing', expression: 'happy', bubble: '' }
      }
    },
    'helping-peer': {
      students: {
        maya: { pose: 'turning', expression: 'proud', bubble: "Let's try together.", thought: 'lightbulb' },
        adam: { pose: 'pointing-notebook', expression: 'relieved', bubble: 'Oh! I see it!', thought: 'lightbulb' }
      }
    },
    'celebrating-improvement': {
      teacher: { pose: 'celebrating', expression: 'proud', x: 92, bubble: 'Look how far we came!' },
      students: {
        adam: { pose: 'celebrating', expression: 'proud', bubble: '', thought: 'star' },
        maya: { pose: 'celebrating', expression: 'happy', bubble: '', thought: 'star' },
        omar: { pose: 'celebrating', expression: 'happy', bubble: '', thought: 'star' }
      }
    }
  };

  // ---- 13. Clearly Fictional Sample Picture Journal Pages ----
  // Never stores personal details, raw typed text, voice recordings, or transcripts.
  var SAMPLE_JOURNAL_PAGES = [
    {
      id: 'journal-morning',
      period: 'Morning',
      title: 'Opening Room 2B',
      caption: 'Sample moment: Ms. Hannah greets the class by the sunny window.',
      bg: '#FFF6DF',
      svg:
        '<rect x="0" y="0" width="280" height="160" rx="14" fill="#FFF6DF"/>' +
        '<rect x="26" y="24" width="76" height="86" rx="12" fill="#CBEBFF" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<circle cx="72" cy="48" r="12" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="130" y="34" width="122" height="72" rx="10" fill="#FFFFFF" stroke="#89C9A9" stroke-width="4"/>' +
        '<text x="191" y="76" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="' + INK + '">Hello!</text>' +
        '<rect x="0" y="124" width="280" height="36" fill="#EBD0B3"/>'
    },
    {
      id: 'journal-midday',
      period: 'Midday',
      title: 'Exploring Together',
      caption: 'Sample moment: Counting blocks, apples, and story books.',
      bg: '#E8F6EE',
      svg:
        '<rect x="0" y="0" width="280" height="160" rx="14" fill="#E8F6EE"/>' +
        '<rect x="46" y="72" width="38" height="38" rx="8" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="92" y="72" width="38" height="38" rx="8" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="138" y="72" width="38" height="38" rx="8" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="214" cy="92" r="20" fill="#E97A7A" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<ellipse cx="220" cy="68" rx="7" ry="4" fill="#89C9A9" stroke="' + INK + '" stroke-width="1.8" transform="rotate(-24 220 68)"/>' +
        '<rect x="0" y="114" width="280" height="46" fill="#EBD0B3"/>'
    },
    {
      id: 'journal-afternoon',
      period: 'Afternoon',
      title: 'Creative Wall',
      caption: 'Sample moment: Rainbows, flowers, and planets on the display board.',
      bg: '#F2ECFA',
      svg:
        '<rect x="0" y="0" width="280" height="160" rx="14" fill="#F2ECFA"/>' +
        '<rect x="34" y="34" width="66" height="58" rx="8" fill="#FFFFFF" stroke="#F7C97E" stroke-width="4"/>' +
        '<path d="M44 80 C50 48 84 48 90 80" stroke="#F59E8E" stroke-width="5" fill="none"/>' +
        '<rect x="112" y="34" width="66" height="58" rx="8" fill="#FFFFFF" stroke="#A4E0CA" stroke-width="4"/>' +
        '<circle cx="145" cy="62" r="12" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="145" cy="62" r="5" fill="#FFE58F"/>' +
        '<rect x="190" y="34" width="60" height="58" rx="8" fill="#4A3F64" stroke="#9FD8F6" stroke-width="4"/>' +
        '<circle cx="220" cy="62" r="12" fill="#9FD8F6"/>'
    },
    {
      id: 'journal-reflection',
      period: 'End of Day',
      title: 'Reflection Spot',
      caption: 'Sample layout: Future adventures will save illustrated classroom memories here.',
      bg: '#FFF8EE',
      svg:
        '<rect x="0" y="0" width="280" height="160" rx="14" fill="#FFF8EE"/>' +
        '<rect x="44" y="28" width="192" height="104" rx="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="140" cy="66" r="22" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<path d="M130 68 Q140 78 150 68" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="133" cy="62" r="2.6" fill="' + INK + '"/>' +
        '<circle cx="147" cy="62" r="2.6" fill="' + INK + '"/>' +
        '<text x="140" y="112" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="#7B6B91">Future story snapshot</text>'
    }
  ];

  // Utility to add student drawings programmatically in future scenarios
  function addArtworkItem(list, item) {
    if (!Array.isArray(list) || !item || !item.id || !item.svg) return list;
    var exists = list.some(function (a) { return a.id === item.id; });
    if (!exists) {
      list.push(item);
    }
    return list;
  }

  global.KIDVENTURE_TEACHER_DATA = {
    INK: INK,
    CREAM: CREAM,
    TIME_STATES: TIME_STATES,
    WEATHER_STATES: WEATHER_STATES,
    GLOBE_GREETINGS: GLOBE_GREETINGS,
    PLANT_STAGES: PLANT_STAGES,
    BOOKS: BOOKS,
    ARTWORK_ITEMS: ARTWORK_ITEMS,
    WORM_MESSAGES: WORM_MESSAGES,
    NOTEBOOK_STATES: NOTEBOOK_STATES,
    LIVING_SHAPES: LIVING_SHAPES,
    BOARD_COLORS: BOARD_COLORS,
    BOARD_TOKENS: BOARD_TOKENS,
    EXPRESSIONS: EXPRESSIONS,
    POSES: POSES,
    DROP_ZONES: DROP_ZONES,
    INITIAL_MATERIALS: INITIAL_MATERIALS,
    CLASSROOM_EVENT_PRESETS: CLASSROOM_EVENT_PRESETS,
    SAMPLE_JOURNAL_PAGES: SAMPLE_JOURNAL_PAGES,
    addArtworkItem: addArtworkItem
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 3: Classroom Overlays
// ---------------------------------------------------------------------
// Kidventure Career Quest — Room 2B Contextual Overlays & Compact Whiteboard Strip
// Displays compact illustrated pop-ups only when the participant selects an object.

(function (global) {
  function esc(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getById(list, id) {
    for (var i = 0; i < (list || []).length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list && list.length ? list[0] : null;
  }

  function renderLivingShapePreview(shapeId) {
    var ink = '#514168';
    if (shapeId === 'star') {
      return '<svg viewBox="0 0 40 40" class="tr-tb-icon"><polygon points="20,4 24.5,14.5 36,15.5 27,23 29.8,34.5 20,28.2 10.2,34.5 13,23 4,15.5 15.5,14.5" fill="#FFE58F" stroke="' + ink + '" stroke-width="2.4" stroke-linejoin="round"/></svg>';
    }
    if (shapeId === 'flower') {
      return '<svg viewBox="0 0 40 40" class="tr-tb-icon"><circle cx="20" cy="11" r="6" fill="#F9B5A8" stroke="' + ink + '" stroke-width="2"/><circle cx="29" cy="18" r="6" fill="#F9B5A8" stroke="' + ink + '" stroke-width="2"/><circle cx="26" cy="28" r="6" fill="#F9B5A8" stroke="' + ink + '" stroke-width="2"/><circle cx="14" cy="28" r="6" fill="#F9B5A8" stroke="' + ink + '" stroke-width="2"/><circle cx="11" cy="18" r="6" fill="#F9B5A8" stroke="' + INK_FALLBACK(ink) + '" stroke-width="2"/><circle cx="20" cy="20" r="6" fill="#FFE58F" stroke="' + ink + '" stroke-width="2"/></svg>';
    }
    if (shapeId === 'cloud') {
      return '<svg viewBox="0 0 40 40" class="tr-tb-icon"><ellipse cx="20" cy="22" rx="13" ry="8" fill="#CBEBFF" stroke="' + ink + '" stroke-width="2.2"/><circle cx="15" cy="17" r="7" fill="#CBEBFF" stroke="' + ink + '" stroke-width="2"/></svg>';
    }
    if (shapeId === 'butterfly') {
      return '<svg viewBox="0 0 40 40" class="tr-tb-icon"><ellipse cx="12" cy="18" rx="8" ry="10" fill="#DCC6F5" stroke="' + ink + '" stroke-width="2"/><ellipse cx="28" cy="18" rx="8" ry="10" fill="#DCC6F5" stroke="' + ink + '" stroke-width="2"/><rect x="18" y="10" width="4" height="20" rx="2" fill="' + ink + '"/></svg>';
    }
    if (shapeId === 'sun') {
      return '<svg viewBox="0 0 40 40" class="tr-tb-icon"><circle cx="20" cy="20" r="9" fill="#FFE58F" stroke="' + ink + '" stroke-width="2.2"/><line x1="20" y1="4" x2="20" y2="8" stroke="#F0BE5C" stroke-width="2.6" stroke-linecap="round"/><line x1="20" y1="32" x2="20" y2="36" stroke="#F0BE5C" stroke-width="2.6" stroke-linecap="round"/><line x1="4" y1="20" x2="8" y2="20" stroke="#F0BE5C" stroke-width="2.6" stroke-linecap="round"/><line x1="32" y1="20" x2="36" y2="20" stroke="#F0BE5C" stroke-width="2.6" stroke-linecap="round"/></svg>';
    }
    if (shapeId === 'ball') {
      return '<svg viewBox="0 0 40 40" class="tr-tb-icon"><circle cx="20" cy="20" r="13" fill="#F59E8E" stroke="' + ink + '" stroke-width="2.4"/><path d="M9 17 Q20 22 31 17" stroke="#FFF8EE" stroke-width="3" fill="none"/></svg>';
    }
    return '<svg viewBox="0 0 40 40" class="tr-tb-icon"><polygon points="20,5 33,12.5 33,27.5 20,35 7,27.5 7,12.5" fill="#A4E0CA" stroke="' + ink + '" stroke-width="2.4" stroke-linejoin="round"/></svg>';
  }

  function INK_FALLBACK(v) { return v || '#514168'; }

  // ---- Compact Contextual Whiteboard Toolbar (only shown while using the whiteboard) ----
  function renderWhiteboardToolbarHtml(state, data) {
    if (!state.boardToolbarOpen) return '';
    var activeTool = state.activeTool || '';
    var colorBtns = '';
    for (var c = 0; c < data.BOARD_COLORS.length; c++) {
      var col = data.BOARD_COLORS[c];
      var isSel = activeTool === col.id;
      colorBtns +=
        '<button type="button" class="tr-wb-btn tr-wb-swatch' + (isSel ? ' is-selected' : '') + '" data-wb-tool="' + esc(col.id) + '" aria-label="' + esc(col.label + ' marker') + '" title="' + esc(col.label) + '">' +
          '<span class="tr-wb-dot" style="background:' + esc(col.color) + '"></span>' +
        '</button>';
    }

    var shapeBtns = '';
    for (var s = 0; s < data.LIVING_SHAPES.length; s++) {
      var sh = data.LIVING_SHAPES[s];
      shapeBtns +=
        '<button type="button" class="tr-wb-btn" data-wb-shape="' + esc(sh.id) + '" aria-label="Add animated ' + esc(sh.label) + '" title="' + esc(sh.label) + ' (animates)">' +
          renderLivingShapePreview(sh.id) +
        '</button>';
    }

    var tokenBtns = '';
    for (var t = 0; t < data.BOARD_TOKENS.length; t++) {
      var tok = data.BOARD_TOKENS[t];
      tokenBtns +=
        '<button type="button" class="tr-wb-btn tr-wb-token" data-wb-token="' + esc(tok) + '" aria-label="Add ' + esc(tok) + '">' + esc(tok) + '</button>';
    }

    return (
      '<div class="tr-wb-bar" role="toolbar" aria-label="Whiteboard tools">' +
        '<div class="tr-wb-group">' +
          '<span class="tr-wb-label">Draw</span>' +
          colorBtns +
          '<button type="button" class="tr-wb-btn' + (activeTool === 'eraser' ? ' is-selected' : '') + '" data-wb-tool="eraser" aria-label="Eraser (removes drawings and shapes)">Erase</button>' +
          '<button type="button" class="tr-wb-btn" data-wb-action="clear" aria-label="Clear board">Clear</button>' +
        '</div>' +
        '<div class="tr-wb-group">' + tokenBtns + '</div>' +
        '<div class="tr-wb-group">' +
          '<span class="tr-wb-label">Animate</span>' +
          shapeBtns +
          '<button type="button" class="tr-wb-btn tr-wb-wand" data-wb-action="magic" aria-label="Animate placed pictures" title="Animate supported pictures on the board">&#10024; Magic</button>' +
        '</div>' +
        '<div class="tr-wb-group">' +
          '<button type="button" class="tr-wb-btn tr-wb-demo" data-wb-action="demo" aria-label="Ms. Hannah shows the board">Show</button>' +
          '<button type="button" class="tr-wb-btn tr-wb-done" data-wb-action="close" aria-label="Close whiteboard tools">Done</button>' +
        '</div>' +
      '</div>'
    );
  }

  // ---- Interactive Wall Clock Pop-Up ----
  function renderClockModalHtml(state, data) {
    var timeObj = getById(data.TIME_STATES, state.timeId);
    var btns = '';
    for (var i = 0; i < data.TIME_STATES.length; i++) {
      var ts = data.TIME_STATES[i];
      btns +=
        '<button type="button" class="tr-pill-btn' + (ts.id === timeObj.id ? ' is-selected' : '') + '" data-clock-time="' + esc(ts.id) + '">' +
          esc(ts.label) +
        '</button>';
    }

    return (
      '<div class="tr-overlay" role="dialog" aria-modal="true" aria-label="Classroom clock">' +
        '<div class="tr-modal tr-modal-clock">' +
          '<div class="tr-modal-head">' +
            '<h2 class="tr-modal-title">' + esc(timeObj.label) + ' &middot; ' + esc(timeObj.displayTime) + '</h2>' +
            '<button type="button" class="tr-close-btn" data-modal-close aria-label="Close clock">&times;</button>' +
          '</div>' +
          '<div class="tr-clock-wrap">' +
            '<svg id="tr-big-clock-svg" class="tr-big-clock-svg" viewBox="0 0 240 240" role="img" aria-label="Turn the clock hands or tap a time of day">' +
              '<circle cx="120" cy="120" r="102" fill="#FFF8EE" stroke="#514168" stroke-width="6"/>' +
              '<circle cx="120" cy="120" r="88" fill="#FFFFFF" stroke="#D6F0E6" stroke-width="6"/>' +
              '<text x="120" y="54" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="#514168">12</text>' +
              '<text x="188" y="126" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="#514168">3</text>' +
              '<text x="120" y="200" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="#514168">6</text>' +
              '<text x="52" y="126" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="#514168">9</text>' +
              '<!-- Hour hand (draggable) -->' +
              '<g id="tr-clock-hour-hand" class="tr-clock-hand" transform="rotate(' + timeObj.hourAngle + ' 120 120)">' +
                '<line x1="120" y1="120" x2="120" y2="70" stroke="#514168" stroke-width="9" stroke-linecap="round"/>' +
                '<circle cx="120" cy="70" r="12" fill="#F7C97E" stroke="#514168" stroke-width="3"/>' +
              '</g>' +
              '<!-- Minute hand (draggable) -->' +
              '<g id="tr-clock-min-hand" class="tr-clock-hand" transform="rotate(' + timeObj.minuteAngle + ' 120 120)">' +
                '<line x1="120" y1="120" x2="120" y2="48" stroke="#E06C75" stroke-width="6" stroke-linecap="round"/>' +
                '<circle cx="120" cy="48" r="10" fill="#F9B5A8" stroke="#514168" stroke-width="2.6"/>' +
              '</g>' +
              '<circle cx="120" cy="120" r="9" fill="#514168"/>' +
            '</svg>' +
          '</div>' +
          '<div class="tr-pill-row">' + btns + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // ---- Interactive Globe Greeting Card ----
  function renderGlobeModalHtml(state, data) {
    var g = getById(data.GLOBE_GREETINGS, state.globeGreetingId);
    var canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
    return (
      '<div class="tr-overlay" role="dialog" aria-modal="true" aria-label="World greeting">' +
        '<div class="tr-modal tr-modal-globe">' +
          '<div class="tr-modal-head">' +
            '<h2 class="tr-modal-title">' + esc(g.language) + '</h2>' +
            '<button type="button" class="tr-close-btn" data-modal-close aria-label="Close greeting">&times;</button>' +
          '</div>' +
          '<div class="tr-globe-badge" style="background:' + esc(g.badgeBg) + '">' +
            '<svg viewBox="0 0 96 96" class="tr-globe-emblem' + (state.globeSpinning ? ' is-spin' : '') + '">' +
              '<circle cx="48" cy="48" r="38" fill="#9FD8F6" stroke="#514168" stroke-width="4"/>' +
              '<path d="M24 34 Q40 24 46 44 Q38 56 26 50 Z" fill="#89C9A9" stroke="#514168" stroke-width="2.5"/>' +
              '<path d="M56 30 Q74 36 72 58 Q58 68 54 48 Z" fill="#A4E0CA" stroke="#514168" stroke-width="2.5"/>' +
              '<ellipse cx="48" cy="48" rx="18" ry="38" fill="none" stroke="#514168" stroke-width="2.2" stroke-opacity="0.4"/>' +
            '</svg>' +
            '<div class="tr-globe-words">' +
              '<div class="tr-globe-script">' + esc(g.script) + '</div>' +
              '<div class="tr-globe-roman">' + esc(g.greeting) + '</div>' +
              '<div class="tr-globe-note">' + esc(g.note) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="tr-modal-actions">' +
            (canSpeak ? '<button type="button" class="tr-pill-btn tr-btn-mint" data-globe-speak="' + esc(g.id) + '">Read aloud</button>' : '') +
            '<button type="button" class="tr-pill-btn tr-btn-yellow" data-globe-spin>Spin again</button>' +
            '<button type="button" class="tr-pill-btn" data-modal-close>Done</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // ---- Interactive Bookshelf Pop-up Storybook ----
  function renderBookModalHtml(state, data) {
    var book = getById(data.BOOKS, state.openBookId);
    var pageIdx = Math.max(0, Math.min(book.pages.length - 1, state.openBookPage || 0));
    var page = book.pages[pageIdx];
    return (
      '<div class="tr-overlay" role="dialog" aria-modal="true" aria-label="' + esc(book.title + ' story book') + '">' +
        '<div class="tr-modal tr-modal-book" style="border-color:' + esc(book.spineColor) + '">' +
          '<div class="tr-modal-head">' +
            '<h2 class="tr-modal-title">' + esc(book.title) + '</h2>' +
            '<button type="button" class="tr-close-btn" data-modal-close aria-label="Close book">&times;</button>' +
          '</div>' +
          '<div class="tr-storybook-page" style="background:' + esc(book.coverBg) + '">' +
            '<svg viewBox="0 0 280 170" class="tr-popup-svg">' + page.svg + '</svg>' +
            '<p class="tr-storybook-caption">' + esc(page.caption) + '</p>' +
          '</div>' +
          '<div class="tr-modal-actions">' +
            '<button type="button" class="tr-pill-btn" data-book-prev ' + (pageIdx === 0 ? 'disabled' : '') + '>&larr; Back</button>' +
            '<span class="tr-page-count">' + (pageIdx + 1) + ' / ' + book.pages.length + '</span>' +
            '<button type="button" class="tr-pill-btn tr-btn-yellow" data-book-next ' + (pageIdx >= book.pages.length - 1 ? 'disabled' : '') + '>Next &rarr;</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // ---- Student Artwork Display Close-Up ----
  function renderArtworkModalHtml(state, data) {
    var list = state.artwork || data.ARTWORK_ITEMS;
    var idx = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.openArtworkId) { idx = i; break; }
    }
    var item = list[idx];
    return (
      '<div class="tr-overlay" role="dialog" aria-modal="true" aria-label="' + esc(item.title + ' artwork') + '">' +
        '<div class="tr-modal tr-modal-art" style="border-color:' + esc(item.frameColor || '#EBD0B3') + '">' +
          '<div class="tr-modal-head">' +
            '<h2 class="tr-modal-title">' + esc(item.title) + '</h2>' +
            '<button type="button" class="tr-close-btn" data-modal-close aria-label="Close drawing">&times;</button>' +
          '</div>' +
          '<div class="tr-art-frame" style="background:' + esc(item.frameColor || '#F7C97E') + '">' +
            '<svg viewBox="0 0 120 90" class="tr-art-big-svg">' + item.svg + '</svg>' +
          '</div>' +
          '<p class="tr-art-artist">By ' + esc(item.artist) + '</p>' +
          '<div class="tr-modal-actions">' +
            '<button type="button" class="tr-pill-btn" data-art-prev>&larr;</button>' +
            '<span class="tr-page-count">' + (idx + 1) + ' / ' + list.length + '</span>' +
            '<button type="button" class="tr-pill-btn" data-art-next>&rarr;</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // ---- Student Interactive Notebook Viewer (visual discovery, no grading) ----
  function renderNotebookModalHtml(state, data) {
    var studentId = state.openNotebookStudent || 'adam';
    var nameMap = { adam: 'Adam', maya: 'Maya', omar: 'Omar' };
    var studentName = nameMap[studentId] || 'Student';
    if (studentId === 'adam' && state.scenarioNotebook && state.scenarioNotebook.svg) {
      return (
        '<div class="tr-overlay" role="dialog" aria-modal="true" aria-label="Adam notebook">' +
          '<div class="tr-modal tr-modal-notebook">' +
            '<div class="tr-modal-head">' +
              '<h2 class="tr-modal-title">' + esc(state.scenarioNotebook.title || "Adam's Notebook") + '</h2>' +
              '<button type="button" class="tr-close-btn" data-modal-close aria-label="Close notebook">&times;</button>' +
            '</div>' +
            '<div class="tr-notebook-sheet">' +
              '<svg viewBox="0 0 260 170" class="tr-notebook-svg">' + state.scenarioNotebook.svg + '</svg>' +
              '<p class="tr-notebook-caption">' + esc(state.scenarioNotebook.caption || '') + '</p>' +
            '</div>' +
            '<div class="tr-modal-actions">' +
              '<button type="button" class="tr-pill-btn tr-btn-yellow" data-modal-close>Done</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
    var pageIdx = Math.max(0, Math.min(data.NOTEBOOK_STATES.length - 1, state.openNotebookPage || 0));
    var nb = data.NOTEBOOK_STATES[pageIdx];

    return (
      '<div class="tr-overlay" role="dialog" aria-modal="true" aria-label="' + esc(studentName + ' notebook') + '">' +
        '<div class="tr-modal tr-modal-notebook">' +
          '<div class="tr-modal-head">' +
            '<h2 class="tr-modal-title">' + esc(studentName) + "'s Notebook &middot; " + esc(nb.label) + '</h2>' +
            '<button type="button" class="tr-close-btn" data-modal-close aria-label="Close notebook">&times;</button>' +
          '</div>' +
          '<div class="tr-notebook-sheet">' +
            '<svg viewBox="0 0 260 170" class="tr-notebook-svg">' + nb.svg + '</svg>' +
            '<p class="tr-notebook-caption">' + esc(nb.caption) + '</p>' +
          '</div>' +
          '<div class="tr-modal-actions">' +
            '<button type="button" class="tr-pill-btn" data-nb-prev>&larr; Back</button>' +
            '<span class="tr-page-count">' + (pageIdx + 1) + ' / ' + data.NOTEBOOK_STATES.length + '</span>' +
            '<button type="button" class="tr-pill-btn tr-btn-yellow" data-nb-next>Next &rarr;</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // ---- Picture Journal Scrapbook (sample preview only, no personal storage) ----
  function renderJournalModalHtml(state, data) {
    var pages = data.SAMPLE_JOURNAL_PAGES;
    var pageIdx = Math.max(0, Math.min(pages.length - 1, state.openJournalPage || 0));
    var jp = pages[pageIdx];

    return (
      '<div class="tr-overlay" role="dialog" aria-modal="true" aria-label="Picture Journal">' +
        '<div class="tr-modal tr-modal-journal">' +
          '<div class="tr-modal-head">' +
            '<h2 class="tr-modal-title">Picture Journal &middot; ' + esc(jp.period) + '</h2>' +
            '<button type="button" class="tr-close-btn" data-modal-close aria-label="Close journal">&times;</button>' +
          '</div>' +
          '<div class="tr-journal-page" style="background:' + esc(jp.bg) + '">' +
            '<div class="tr-journal-tag">Sample preview</div>' +
            '<svg viewBox="0 0 280 160" class="tr-popup-svg">' + jp.svg + '</svg>' +
            '<div class="tr-journal-title">' + esc(jp.title) + '</div>' +
            '<p class="tr-storybook-caption">' + esc(jp.caption) + '</p>' +
          '</div>' +
          '<div class="tr-modal-actions">' +
            '<button type="button" class="tr-pill-btn" data-journal-prev ' + (pageIdx === 0 ? 'disabled' : '') + '>&larr; Back</button>' +
            '<span class="tr-page-count">' + (pageIdx + 1) + ' / ' + pages.length + '</span>' +
            '<button type="button" class="tr-pill-btn tr-btn-yellow" data-journal-next ' + (pageIdx >= pages.length - 1 ? 'disabled' : '') + '>Next &rarr;</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderActiveOverlayHtml(state, data) {
    if (!state || !state.openOverlay) return '';
    if (state.openOverlay === 'clock') return renderClockModalHtml(state, data);
    if (state.openOverlay === 'globe') return renderGlobeModalHtml(state, data);
    if (state.openOverlay === 'book') return renderBookModalHtml(state, data);
    if (state.openOverlay === 'artwork') return renderArtworkModalHtml(state, data);
    if (state.openOverlay === 'notebook') return renderNotebookModalHtml(state, data);
    if (state.openOverlay === 'journal') return renderJournalModalHtml(state, data);
    return '';
  }

  global.KIDVENTURE_TEACHER_OVERLAYS = {
    renderWhiteboardToolbarHtml: renderWhiteboardToolbarHtml,
    renderActiveOverlayHtml: renderActiveOverlayHtml,
    renderLivingShapePreview: renderLivingShapePreview
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 4: Classroom Renderer & Interactions
// ---------------------------------------------------------------------
// Kidventure Career Quest — Interactive Room 2B Classroom Environment
// Preserves Ms. Hannah's exact unmodified SVG from mentor-art.js.
// Uses career-teacher-room-data.js for presets and career-teacher-room-overlays.js for pop-ups.

(function (global) {
  var INK = '#514168';
  var CREAM = '#FFF8EE';
  var BOARD = { x: 348, y: 90, w: 480, h: 184 };
  var PLANT_CARE_KEY = 'kidventure_room2b_plant_stage_v1';

  var STUDENTS = {
    adam: {
      id: 'adam',
      name: 'Adam',
      skin: '#E9BC98',
      hairColor: '#5A4035',
      hairStyle: 'adam-curls',
      shirtColor: '#9FD8F6',
      accentColor: '#FFE58F',
      deskColor: '#EBD0B3',
      chairColor: '#C8E8FA',
      slotX: 372,
      slotY: 342,
      defaultNotebookPage: 1 // unfinished
    },
    maya: {
      id: 'maya',
      name: 'Maya',
      skin: '#BA8462',
      hairColor: '#3C2E45',
      hairStyle: 'maya-puffs',
      shirtColor: '#DCC6F5',
      accentColor: '#FFE58F',
      deskColor: '#EBD0B3',
      chairColor: '#EAE0FA',
      slotX: 582,
      slotY: 350,
      defaultNotebookPage: 0 // completed
    },
    omar: {
      id: 'omar',
      name: 'Omar',
      skin: '#F2CCB2',
      hairColor: '#B9774F',
      hairStyle: 'omar-swept',
      shirtColor: '#A9E2C6',
      accentColor: '#F59E8E',
      deskColor: '#EBD0B3',
      chairColor: '#D6F0E6',
      slotX: 792,
      slotY: 342,
      defaultNotebookPage: 6 // counting
    }
  };

  var TEACHER_HOME = { x: 108, y: 194, w: 214, h: 214 };

  function getData() {
    return global.KIDVENTURE_TEACHER_DATA;
  }

  function getOverlays() {
    return global.KIDVENTURE_TEACHER_OVERLAYS;
  }

  function esc(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getById(list, id) {
    for (var i = 0; i < (list || []).length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list && list.length ? list[0] : null;
  }

  function loadSavedPlantStage() {
    try {
      var val = global.localStorage && global.localStorage.getItem(PLANT_CARE_KEY);
      var data = getData();
      if (val && data && getById(data.PLANT_STAGES, val) && data.PLANT_STAGES.some(function (p) { return p.id === val; })) {
        return val;
      }
    } catch (_e) {}
    return 'sprout';
  }

  function persistPlantStage(stageId) {
    try {
      if (global.localStorage) global.localStorage.setItem(PLANT_CARE_KEY, stageId);
    } catch (_e) {}
  }

  function createStarterStrokes() {
    return [
      {
        color: '#4D88B8',
        width: 4.5,
        points: [[396, 152], [408, 136], [422, 150], [436, 134], [450, 152]]
      }
    ];
  }

  var CARD_KINDS = { 'letter-card': true, 'number-card': true, 'picture-card': true, 'paper': true, 'flashcard': true };
  var globeStopTimer = null;

  function createRoomState() {
    var data = getData();
    return {
      timeId: 'morning',
      weatherId: 'sunny',
      globeGreetingId: 'fr',
      globeSpinning: false,
      globeBubbleOpen: false,
      plantStageId: loadSavedPlantStage(),
      wateringTick: 0,
      wormOpen: false,
      wormMsgIdx: 0,
      teacher: {
        pose: 'greeting',
        expression: 'friendly',
        x: TEACHER_HOME.x,
        y: TEACHER_HOME.y,
        bubble: ''
      },
      students: {
        adam: { pose: 'sitting', expression: 'calm', bubble: '', thought: '', notebookPage: STUDENTS.adam.defaultNotebookPage },
        maya: { pose: 'writing', expression: 'calm', bubble: '', thought: '', notebookPage: STUDENTS.maya.defaultNotebookPage },
        omar: { pose: 'sitting', expression: 'calm', bubble: '', thought: '', notebookPage: STUDENTS.omar.defaultNotebookPage }
      },
      activeTool: '',
      boardToolbarOpen: false,
      strokes: createStarterStrokes(),
      boardTokens: [],
      livingShapes: [
        { id: 'live-init-star', shapeId: 'star', x: 760, y: 150, tick: 0 }
      ],
      magicTick: 0,
      materials: data ? deepClone(data.INITIAL_MATERIALS) : [],
      selectedMaterialId: '',
      draggingMaterialId: '',
      artwork: data ? deepClone(data.ARTWORK_ITEMS) : [],
      openOverlay: '',
      openBookId: 'forest',
      openBookPage: 0,
      openArtworkId: 'art-house',
      openNotebookStudent: 'adam',
      openNotebookPage: 0,
      openJournalPage: 0,
      clickCounts: { teacher: 0, adam: 0, maya: 0, omar: 0 },
      history: [],
      lastAction: null,
      replayTick: 0
    };
  }

  // ---- Rewind & Replay Foundation (internal, zero debug dashboard) ----
  function makeSnapshot(state) {
    return {
      timeId: state.timeId,
      weatherId: state.weatherId,
      plantStageId: state.plantStageId,
      teacher: deepClone(state.teacher),
      students: deepClone(state.students),
      strokes: deepClone(state.strokes),
      boardTokens: deepClone(state.boardTokens),
      livingShapes: deepClone(state.livingShapes),
      materials: deepClone(state.materials)
    };
  }

  function saveSnapshot(state) {
    if (!state) return;
    state.history = state.history || [];
    state.history.push(makeSnapshot(state));
    if (state.history.length > 15) state.history.shift();
  }

  function rewindLast(state) {
    if (!state || !state.history || !state.history.length) return false;
    var snap = state.history.pop();
    state.timeId = snap.timeId;
    state.weatherId = snap.weatherId;
    state.plantStageId = snap.plantStageId;
    state.teacher = snap.teacher;
    state.students = snap.students;
    state.strokes = snap.strokes;
    state.boardTokens = snap.boardTokens;
    state.livingShapes = snap.livingShapes;
    state.materials = snap.materials;
    state.selectedMaterialId = '';
    return true;
  }

  function replayLastAction(state) {
    if (!state || !state.lastAction) return false;
    state.replayTick = (state.replayTick || 0) + 1;
    var act = state.lastAction;
    if (act.type === 'character') {
      handleCharacterClick(state, act.id, true);
      return true;
    }
    if (act.type === 'water') {
      state.wateringTick = (state.wateringTick || 0) + 1;
      return true;
    }
    if (act.type === 'worm') {
      state.wormOpen = true;
      return true;
    }
    if (act.type === 'demo') {
      demonstrateAtBoard(state);
      return true;
    }
    return false;
  }

  function clearBubbles(state) {
    if (!state) return;
    if (state.teacher) state.teacher.bubble = '';
    if (state.students) {
      Object.keys(state.students).forEach(function (id) {
        state.students[id].bubble = '';
        state.students[id].thought = '';
      });
    }
  }

  // ---- Reusable Character Pose, Expression & Action API ----
  function setStudentPose(state, studentId, pose) {
    var data = getData();
    if (!state || !state.students || !state.students[studentId]) return state;
    if (!data || data.POSES.indexOf(pose) !== -1) {
      state.students[studentId].pose = pose;
    }
    return state;
  }

  function setStudentExpression(state, studentId, expression) {
    var data = getData();
    if (!state || !state.students || !state.students[studentId]) return state;
    if (!data || expression === 'calm' || data.EXPRESSIONS.indexOf(expression) !== -1) {
      state.students[studentId].expression = expression;
    }
    return state;
  }

  function setCharacterState(state, characterId, patch) {
    if (!state || !patch) return state;
    if (characterId === 'teacher' || characterId === 'ms-hannah') {
      if (patch.pose) state.teacher.pose = patch.pose;
      if (patch.expression) state.teacher.expression = patch.expression;
      if (typeof patch.x === 'number') state.teacher.x = patch.x;
      if (typeof patch.y === 'number') state.teacher.y = patch.y;
      if (typeof patch.bubble === 'string') state.teacher.bubble = patch.bubble;
      return state;
    }
    if (state.students && state.students[characterId]) {
      if (patch.pose) setStudentPose(state, characterId, patch.pose);
      if (patch.expression) setStudentExpression(state, characterId, patch.expression);
      if (typeof patch.bubble === 'string') state.students[characterId].bubble = patch.bubble;
      if (typeof patch.thought === 'string') state.students[characterId].thought = patch.thought;
    }
    return state;
  }

  function approachStudent(state, studentId) {
    var slot = STUDENTS[studentId];
    if (!slot) return state;
    setCharacterState(state, 'teacher', {
      x: clamp(slot.slotX - 96, 108, 660),
      y: TEACHER_HOME.y,
      pose: 'listening',
      expression: 'friendly',
      bubble: 'Tell me what you see!'
    });
    return state;
  }

  function turnStudentToward(state, fromId, targetId) {
    if (!state.students || !state.students[fromId]) return state;
    setCharacterState(state, fromId, { pose: 'turning' });
    state.students[fromId].facingTarget = targetId;
    return state;
  }

  function raiseHand(state, studentId) {
    return setCharacterState(state, studentId, { pose: 'raising-hand', expression: 'curious', thought: 'question' });
  }

  function pointToNotebook(state, studentId) {
    return setCharacterState(state, studentId, { pose: 'pointing-notebook', expression: 'thinking', thought: 'pencil' });
  }

  function exchangeMaterial(state, fromId, toId, materialId) {
    if (!state.students) return state;
    setCharacterState(state, fromId, { pose: 'sharing', expression: 'happy', thought: 'heart' });
    setCharacterState(state, toId, { pose: 'turning', expression: 'relieved' });
    var target = STUDENTS[toId];
    if (target && materialId) {
      for (var i = 0; i < (state.materials || []).length; i++) {
        if (state.materials[i].id === materialId) {
          state.materials[i].x = target.slotX + 104;
          state.materials[i].y = target.slotY + 164;
        }
      }
    }
    return state;
  }

  function studentsWorkTogether(state, studentA, studentB) {
    setCharacterState(state, studentA, { pose: 'sharing', expression: 'happy', thought: 'lightbulb' });
    setCharacterState(state, studentB, { pose: 'pointing-notebook', expression: 'curious', thought: 'lightbulb' });
    return state;
  }

  function demonstrateAtBoard(state, labelText) {
    clearBubbles(state);
    setCharacterState(state, 'teacher', {
      x: 222,
      y: TEACHER_HOME.y,
      pose: 'pointing',
      expression: 'smile',
      bubble: labelText || "Let's look at the board!"
    });
    if (state.livingShapes && state.livingShapes.length) {
      state.livingShapes[state.livingShapes.length - 1].tick = (state.livingShapes[state.livingShapes.length - 1].tick || 0) + 1;
    }
    state.lastAction = { type: 'demo' };
    return state;
  }

  function attemptIndependently(state, studentId) {
    return setCharacterState(state, studentId, { pose: 'independent', expression: 'proud', thought: 'star' });
  }

  function applyClassroomEvent(state, eventId) {
    var data = getData();
    if (!data || !data.CLASSROOM_EVENT_PRESETS[eventId]) return state;
    saveSnapshot(state);
    clearBubbles(state);
    var preset = data.CLASSROOM_EVENT_PRESETS[eventId];
    if (preset.teacher) setCharacterState(state, 'teacher', preset.teacher);
    if (preset.students) {
      Object.keys(preset.students).forEach(function (sid) {
        setCharacterState(state, sid, preset.students[sid]);
      });
    }
    return state;
  }

  function handleCharacterClick(state, characterId, skipSnapshot) {
    if (!state) return state;
    if (!skipSnapshot) saveSnapshot(state);
    clearBubbles(state);
    state.clickCounts = state.clickCounts || { teacher: 0, adam: 0, maya: 0, omar: 0 };
    state.clickCounts[characterId] = (state.clickCounts[characterId] || 0) + 1;
    var count = state.clickCounts[characterId];
    state.lastAction = { type: 'character', id: characterId };

    if (characterId === 'adam') {
      var ac = count % 3;
      if (ac === 1) {
        setCharacterState(state, 'adam', { pose: 'raising-hand', expression: 'curious', bubble: 'I have a question!', thought: 'question' });
      } else if (ac === 2) {
        setCharacterState(state, 'adam', { pose: 'thinking', expression: 'confused', thought: 'lightbulb', bubble: 'Hmm... let me check.' });
      } else {
        setCharacterState(state, 'adam', { pose: 'celebrating', expression: 'relieved', bubble: 'Oh! I see now!', thought: 'star' });
      }
      return state;
    }

    if (characterId === 'maya') {
      var mc = count % 3;
      if (mc === 1) {
        setCharacterState(state, 'maya', { pose: 'looking-up', expression: 'surprised', bubble: 'Hi! Want to see?' });
      } else if (mc === 2) {
        setCharacterState(state, 'maya', { pose: 'pointing-notebook', expression: 'proud', thought: 'star', bubble: 'Look at my page!' });
      } else {
        setCharacterState(state, 'maya', { pose: 'writing', expression: 'happy', bubble: 'Drawing ideas!' });
      }
      return state;
    }

    if (characterId === 'omar') {
      var oc = count % 3;
      if (oc === 1) {
        setCharacterState(state, 'omar', { pose: 'waving', expression: 'happy', bubble: 'Hi there!' });
      } else if (oc === 2) {
        setCharacterState(state, 'omar', { pose: 'turning', expression: 'curious', thought: 'heart' });
      } else {
        setCharacterState(state, 'omar', { pose: 'sharing', expression: 'proud', bubble: 'Let us share!' });
      }
      return state;
    }

    if (characterId === 'teacher') {
      var tc = count % 3;
      if (tc === 1) {
        setCharacterState(state, 'teacher', { x: TEACHER_HOME.x, pose: 'greeting', expression: 'friendly', bubble: 'Welcome to Room 2B!' });
      } else if (tc === 2) {
        setCharacterState(state, 'teacher', { x: 222, pose: 'pointing', expression: 'smile', bubble: 'Try the board or globe!' });
      } else {
        setCharacterState(state, 'teacher', { x: TEACHER_HOME.x, pose: 'celebrating', expression: 'proud', bubble: 'Have fun exploring!' });
      }
      return state;
    }
    return state;
  }

  function isMaterialAtHome(m) {
    if (!m || typeof m.homeX !== 'number' || typeof m.homeY !== 'number') return true;
    return Math.abs(m.x - m.homeX) < 3 && Math.abs(m.y - m.homeY) < 3;
  }

  function anyMaterialMoved(state) {
    var mats = (state && state.materials) || [];
    for (var i = 0; i < mats.length; i++) {
      if (!isMaterialAtHome(mats[i])) return true;
    }
    return false;
  }

  function returnMaterialsHome(state) {
    if (!state || !state.materials) return state;
    for (var i = 0; i < state.materials.length; i++) {
      var m = state.materials[i];
      if (typeof m.homeX === 'number') m.x = m.homeX;
      if (typeof m.homeY === 'number') m.y = m.homeY;
      if (typeof m.homeRot === 'number') m.rot = m.homeRot;
    }
    state.selectedMaterialId = '';
    state.draggingMaterialId = '';
    return state;
  }

  function isZoneAllowedForMaterial(zone, mat) {
    if (!zone || !mat) return false;
    if (zone.cardsOnly) return Boolean(CARD_KINDS[mat.kind]);
    return true;
  }

  function getNextFreeSlot(state, zone, movingMatId) {
    if (!zone || !zone.slots || !zone.slots.length) {
      return { x: zone.x + zone.w / 2, y: zone.snapY };
    }
    var mats = (state && state.materials) || [];
    for (var s = 0; s < zone.slots.length; s++) {
      var sx = zone.slots[s][0];
      var sy = zone.slots[s][1];
      var occupied = false;
      for (var i = 0; i < mats.length; i++) {
        if (mats[i].id === movingMatId) continue;
        if (Math.hypot(mats[i].x - sx, mats[i].y - sy) < 24) {
          occupied = true;
          break;
        }
      }
      if (!occupied) return { x: sx, y: sy };
    }
    var last = zone.slots[zone.slots.length - 1];
    return { x: last[0], y: last[1] };
  }

  function reactStudentToMaterial(state, studentId, mat) {
    if (!state || !state.students || !state.students[studentId] || !mat) return state;
    clearBubbles(state);
    var msg = 'Thanks!';
    var thought = '';
    var pose = 'looking-up';
    var expr = 'curious';
    if (mat.kind === 'block') {
      msg = 'Counting blocks!';
      thought = 'lightbulb';
      pose = 'pointing-notebook';
    } else if (mat.kind === 'apple') {
      msg = 'Yum, counting apples!';
      expr = 'happy';
    } else if (mat.kind === 'picture-card') {
      msg = 'Look at that picture!';
      expr = 'happy';
    } else if (mat.kind === 'letter-card' || mat.kind === 'number-card' || mat.kind === 'flashcard') {
      msg = 'A card for me!';
      pose = 'pointing-notebook';
      expr = 'curious';
    } else if (mat.kind === 'shape-triangle' || mat.kind === 'shape-circle' || mat.kind === 'shape-square') {
      msg = 'Fun shape!';
      expr = 'happy';
    } else if (mat.kind === 'book') {
      msg = 'Story time!';
      expr = 'happy';
    }
    setCharacterState(state, studentId, { pose: pose, expression: expr, bubble: msg, thought: thought });
    return state;
  }

  function teacherPointToMaterials(state) {
    if (!state) return state;
    clearBubbles(state);
    setCharacterState(state, 'teacher', {
      x: 164,
      y: TEACHER_HOME.y,
      pose: 'pointing',
      expression: 'friendly',
      bubble: 'Try placing blocks on a desk!'
    });
    return state;
  }

  function addArtwork(state, item) {
    var data = getData();
    if (!state || !data) return state;
    state.artwork = state.artwork || deepClone(data.ARTWORK_ITEMS);
    data.addArtworkItem(state.artwork, item);
    return state;
  }

  // ---- Student Character Renderer (exact mentor-art.js DNA, 9 expressions!) ----
  function renderStudentHairBack(style, color) {
    var c = esc(color);
    if (style === 'adam-curls') {
      return (
        '<g data-layer="hair-back">' +
          '<circle cx="70" cy="54" r="15" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<circle cx="140" cy="54" r="15" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<circle cx="88" cy="36" r="16" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<circle cx="122" cy="36" r="16" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<circle cx="105" cy="31" r="18" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
        '</g>'
      );
    }
    if (style === 'maya-puffs') {
      return (
        '<g data-layer="hair-back">' +
          '<circle cx="56" cy="52" r="20" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<circle cx="154" cy="52" r="20" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<rect x="64" y="61" width="12" height="7" rx="3.5" fill="#FFE58F" stroke="' + INK + '" stroke-width="2" transform="rotate(-24 70 64)"/>' +
          '<rect x="134" y="61" width="12" height="7" rx="3.5" fill="#FFE58F" stroke="' + INK + '" stroke-width="2" transform="rotate(24 140 64)"/>' +
          '<circle cx="84" cy="36" r="15" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<circle cx="126" cy="36" r="15" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<circle cx="105" cy="32" r="17" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2"/>' +
        '</g>'
      );
    }
    return (
      '<g data-layer="hair-back">' +
        '<path d="M56 54C46 40 54 28 72 38" fill="' + c + '" stroke="' + INK + '" stroke-width="3.1" stroke-linejoin="round"/>' +
        '<path d="M154 52C166 42 162 28 144 38" fill="' + c + '" stroke="' + INK + '" stroke-width="3.1" stroke-linejoin="round"/>' +
        '<path d="M60 72C60 40 82 28 106 28C132 28 152 40 150 72C150 86 144 96 136 96H74C66 96 60 86 60 72Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '</g>'
    );
  }

  function renderStudentHairFront(style, color) {
    var c = esc(color);
    if (style === 'adam-curls') {
      return (
        '<g data-layer="hair-front">' +
          '<path d="M64 60C66 36 86 28 105 30C124 28 144 36 146 60C138 48 128 46 116 52C106 44 94 46 84 53C74 49 68 54 64 60Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M96 31C100 20 112 20 114 31" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    if (style === 'maya-puffs') {
      return (
        '<g data-layer="hair-front">' +
          '<path d="M62 66C62 42 82 32 105 32C128 32 148 42 148 66C138 50 122 46 105 52C88 46 72 50 62 66Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<circle cx="72" cy="54" r="5" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.8"/>' +
          '<circle cx="138" cy="54" r="5" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.8"/>' +
        '</g>'
      );
    }
    return (
      '<g data-layer="hair-front">' +
        '<path d="M62 64C62 38 82 28 108 28C134 28 150 40 148 64C138 48 122 42 102 48C86 52 72 50 62 64Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M100 29C108 18 122 22 118 33" fill="' + c + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '</g>'
    );
  }

  function renderStudentFace(expression, pose) {
    // 9 expressive states plus calm resting state for natural classroom ambience
    var expr = expression || 'calm';
    var pupilX = pose === 'turning' ? -4 : 0;
    var pupilY = 0;

    if (expr === 'curious') { pupilX += 2.2; pupilY = -1.8; }
    else if (expr === 'thinking') { pupilX += 3; pupilY = -3; }
    else if (expr === 'surprised') { pupilY = -1; }
    else if (expr === 'confused') { pupilX -= 1.6; pupilY = -0.5; }
    else if (expr === 'worried') { pupilY = 1.6; }
    else if (expr === 'frustrated') { pupilY = 1.2; }
    else if (pose === 'writing') { pupilY = 3.2; }
    else if (pose === 'looking-up') { pupilY = -2.2; }

    var eyeR = expr === 'surprised' ? 16.2 : 15;
    var pupilR = expr === 'surprised' ? 6.4 : 8.1;

    var eyesHtml = '';
    if (expr === 'happy' || expr === 'proud') {
      eyesHtml =
        '<circle cx="83" cy="76" r="15" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<path d="M74 78C79 69 87 69 92 78" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="127" cy="76" r="15" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<path d="M118 78C123 69 131 69 136 78" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/>';
    } else if (expr === 'relieved') {
      eyesHtml =
        '<circle cx="83" cy="76" r="15" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<path d="M74 76C79 82 87 82 92 76" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="127" cy="76" r="15" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<path d="M118 76C123 82 131 82 136 76" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    } else {
      eyesHtml =
        '<circle cx="83" cy="76" r="' + eyeR + '" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<circle cx="' + (83 + pupilX) + '" cy="' + (76 + pupilY) + '" r="' + pupilR + '" fill="' + INK + '"/>' +
        '<circle cx="' + (79.5 + pupilX) + '" cy="' + (72.5 + pupilY) + '" r="3.4" fill="#FFFFFF"/>' +
        '<circle cx="' + (87 + pupilX) + '" cy="' + (80 + pupilY) + '" r="1.6" fill="#FFFFFF"/>' +
        '<circle cx="127" cy="76" r="' + eyeR + '" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<circle cx="' + (127 + pupilX) + '" cy="' + (76 + pupilY) + '" r="' + pupilR + '" fill="' + INK + '"/>' +
        '<circle cx="' + (123.5 + pupilX) + '" cy="' + (72.5 + pupilY) + '" r="3.4" fill="#FFFFFF"/>' +
        '<circle cx="' + (131 + pupilX) + '" cy="' + (80 + pupilY) + '" r="1.6" fill="#FFFFFF"/>';
    }

    var browsHtml =
      '<path d="M73 56C78 53 86 53 91 56" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M119 56C124 53 132 53 137 56" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    if (expr === 'curious' || expr === 'thinking') {
      browsHtml =
        '<path d="M73 51C78 46 86 46 91 51" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M119 56C124 53 132 53 137 57" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    } else if (expr === 'confused') {
      browsHtml =
        '<path d="M73 52C78 48 86 50 91 55" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M119 58C124 54 132 52 137 55" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    } else if (expr === 'worried') {
      browsHtml =
        '<path d="M73 60C78 54 85 52 91 53" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M119 53C125 52 132 54 137 60" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    } else if (expr === 'surprised') {
      browsHtml =
        '<path d="M72 48C78 43 86 43 92 48" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M118 48C124 43 132 43 138 48" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    } else if (expr === 'frustrated') {
      browsHtml =
        '<path d="M73 51L91 58" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M137 51L119 58" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    } else if (expr === 'relieved') {
      browsHtml =
        '<path d="M73 55C78 51 86 51 91 54" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M119 54C124 51 132 51 137 55" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';
    }

    var mouthHtml = '<path d="M97 96C101 101 109 101 113 96" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>';
    if (expr === 'happy' || expr === 'proud') {
      mouthHtml = '<path d="M93 95C99 108 111 108 117 95Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    } else if (expr === 'curious') {
      mouthHtml = '<ellipse cx="105" cy="99" rx="4.2" ry="4.8" fill="#F8B9D5" stroke="' + INK + '" stroke-width="2.4"/>';
    } else if (expr === 'surprised') {
      mouthHtml = '<ellipse cx="105" cy="100" rx="5.6" ry="6.4" fill="#F8B9D5" stroke="' + INK + '" stroke-width="2.5"/>';
    } else if (expr === 'confused') {
      mouthHtml = '<path d="M95 100C99 97 103 102 108 98C111 96 114 99 116 99" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" fill="none"/>';
    } else if (expr === 'thinking') {
      mouthHtml = '<line x1="99" y1="99" x2="112" y2="97" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>';
    } else if (expr === 'worried' || expr === 'frustrated') {
      mouthHtml = '<path d="M96 103C101 97 109 97 114 103" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>';
    } else if (expr === 'relieved') {
      mouthHtml = '<path d="M97 97C102 102 108 102 113 97" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>';
    }

    return (
      '<g data-layer="student-face" data-expression="' + esc(expr) + '">' +
        '<ellipse cx="69" cy="92" rx="8.5" ry="5" fill="#FFD6E7" fill-opacity="0.92"/>' +
        '<ellipse cx="141" cy="92" rx="8.5" ry="5" fill="#FFD6E7" fill-opacity="0.92"/>' +
        eyesHtml +
        browsHtml +
        mouthHtml +
      '</g>'
    );
  }

  function renderStudentArms(pose, shirtColor, skin) {
    var s = esc(shirtColor);
    var k = esc(skin);
    var leftArm =
      '<path d="M68 128C54 136 52 154 66 160" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="70" cy="160" r="8.8" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>';
    var rightArm =
      '<path d="M142 128C156 136 158 154 144 160" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="140" cy="160" r="8.8" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>';

    if (pose === 'raising-hand') {
      rightArm =
        '<g class="tr-arm-raised">' +
          '<path d="M142 128C160 112 166 78 160 54C158 46 146 48 148 58L142 108" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<circle cx="154" cy="48" r="9.4" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>' +
        '</g>';
    } else if (pose === 'waving') {
      leftArm =
        '<g class="tr-arm-wave">' +
          '<path d="M68 128C48 118 36 96 42 74C46 64 58 68 56 80L66 112" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<circle cx="48" cy="70" r="9.4" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>' +
        '</g>';
    } else if (pose === 'celebrating') {
      leftArm =
        '<path d="M68 128C50 114 44 84 48 64C50 56 62 58 60 68L68 108" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="54" cy="58" r="9" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>';
      rightArm =
        '<path d="M142 128C160 114 166 84 162 64C160 56 148 58 150 68L142 108" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="156" cy="58" r="9" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>';
    } else if (pose === 'writing' || pose === 'independent') {
      rightArm =
        '<path d="M142 130C156 140 150 160 128 162" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="122" cy="161" r="8.6" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<g transform="translate(118,154) rotate(-32)">' +
          '<rect x="0" y="0" width="22" height="5.5" rx="2.5" fill="#F7C97E" stroke="' + INK + '" stroke-width="1.8"/>' +
          '<polygon points="0,0 -6,2.75 0,5.5" fill="#FFE8C8" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>' +
        '</g>';
    } else if (pose === 'thinking') {
      rightArm =
        '<path d="M142 130C158 134 156 144 138 136C128 130 124 118 122 108" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="120" cy="108" r="8.6" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>';
    } else if (pose === 'pointing-notebook') {
      leftArm =
        '<path d="M68 128C56 140 66 164 88 164" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="90" cy="164" r="8.6" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>';
    } else if (pose === 'sharing') {
      rightArm =
        '<path d="M142 130C162 126 178 134 176 148" fill="' + s + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="176" cy="148" r="8.8" fill="' + k + '" stroke="' + INK + '" stroke-width="2.8"/>';
    }

    return '<g data-layer="student-arms" data-pose="' + esc(pose) + '">' + leftArm + rightArm + '</g>';
  }

  function renderThoughtBubbleHtml(cx, topY, iconType) {
    var iconSvg = '';
    if (iconType === 'question') {
      iconSvg = '<text x="' + cx + '" y="' + (topY - 12) + '" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="22" font-weight="700" fill="' + INK + '">?</text>';
    } else if (iconType === 'lightbulb') {
      iconSvg =
        '<circle cx="' + cx + '" cy="' + (topY - 22) + '" r="8" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="' + (cx - 4) + '" y="' + (topY - 14) + '" width="8" height="5" rx="2" fill="#D8B692" stroke="' + INK + '" stroke-width="1.6"/>';
    } else if (iconType === 'star') {
      iconSvg = '<polygon points="' + cx + ',' + (topY - 30) + ' ' + (cx + 4) + ',' + (topY - 21) + ' ' + (cx + 12) + ',' + (topY - 20) + ' ' + (cx + 6) + ',' + (topY - 14) + ' ' + (cx + 8) + ',' + (topY - 6) + ' ' + cx + ',' + (topY - 10) + ' ' + (cx - 8) + ',' + (topY - 6) + ' ' + (cx - 6) + ',' + (topY - 14) + ' ' + (cx - 12) + ',' + (topY - 20) + ' ' + (cx - 4) + ',' + (topY - 21) + '" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    } else if (iconType === 'heart') {
      iconSvg = '<path d="M' + cx + ' ' + (topY - 9) + ' C' + (cx - 12) + ' ' + (topY - 18) + ' ' + (cx - 10) + ' ' + (topY - 30) + ' ' + cx + ' ' + (topY - 23) + ' C' + (cx + 10) + ' ' + (topY - 30) + ' ' + (cx + 12) + ' ' + (topY - 18) + ' ' + cx + ' ' + (topY - 9) + ' Z" fill="#F9B5A8" stroke="' + INK + '" stroke-width="1.8"/>';
    } else if (iconType === 'marker') {
      iconSvg = '<rect x="' + (cx - 10) + '" y="' + (topY - 23) + '" width="20" height="8" rx="3" fill="#E06C75" stroke="' + INK + '" stroke-width="1.8"/>';
    } else if (iconType === 'cloud') {
      iconSvg = '<ellipse cx="' + cx + '" cy="' + (topY - 19) + '" rx="12" ry="7" fill="#CBEBFF" stroke="' + INK + '" stroke-width="1.8"/>';
    } else {
      iconSvg = '<rect x="' + (cx - 7) + '" y="' + (topY - 26) + '" width="14" height="16" rx="3" fill="#FFFFFF" stroke="' + INK + '" stroke-width="1.8"/>';
    }

    return (
      '<g class="tr-bubble" pointer-events="none">' +
        '<circle cx="' + cx + '" cy="' + (topY - 19) + '" r="21" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="' + (cx - 10) + '" cy="' + (topY + 6) + '" r="5" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="' + (cx - 15) + '" cy="' + (topY + 15) + '" r="3" fill="#FFFFFF" stroke="' + INK + '" stroke-width="1.8"/>' +
        iconSvg +
      '</g>'
    );
  }

  function renderSpeechBubbleHtml(cx, topY, text) {
    var safeText = String(text || '');
    var width = Math.max(122, Math.min(238, safeText.length * 8.1 + 30));
    var x = cx - width / 2;
    var y = topY - 40;
    return (
      '<g class="tr-bubble" pointer-events="none">' +
        '<rect x="' + x + '" y="' + y + '" width="' + width + '" height="34" rx="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<polygon points="' + (cx - 7) + ',' + (y + 33) + ' ' + (cx + 7) + ',' + (y + 33) + ' ' + cx + ',' + (y + 42) + '" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<line x1="' + (cx - 6) + '" y1="' + (y + 33) + '" x2="' + (cx + 6) + '" y2="' + (y + 33) + '" stroke="#FFFFFF" stroke-width="3.5"/>' +
        '<text x="' + cx + '" y="' + (y + 21.5) + '" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="' + INK + '">' + esc(safeText) + '</text>' +
      '</g>'
    );
  }

  function buildStudentDeskHtml(student, sState) {
    var pose = (sState && sState.pose) || 'sitting';
    var expr = (sState && sState.expression) || 'calm';
    var headTilt = 0;
    if (pose === 'looking-up') headTilt = -4;
    else if (pose === 'turning') headTilt = -8;
    else if (pose === 'writing' || pose === 'independent') headTilt = 4;
    else if (pose === 'thinking' || pose === 'pointing-notebook') headTilt = 6;
    else if (expr === 'curious') headTilt = 5;
    else if (expr === 'confused') headTilt = -5;

    var headShiftY = pose === 'looking-up' ? -5 : (pose === 'writing' ? 2 : 0);
    var headTransform = 'translate(0,' + headShiftY + ') rotate(' + headTilt + ' 105 104)';

    return (
      '<g class="tr-student-seat" id="tr-char-' + student.id + '" data-pose="' + esc(pose) + '" data-expression="' + esc(expr) + '" transform="translate(' + student.slotX + ',' + student.slotY + ')">' +
        '<!-- Soft desk floor shadow -->' +
        '<ellipse cx="105" cy="238" rx="88" ry="12" fill="' + INK + '" fill-opacity="0.1"/>' +
        '<!-- Pastel wooden chair back -->' +
        '<rect x="52" y="114" width="106" height="58" rx="18" fill="' + esc(student.chairColor) + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<!-- Clickable Student Character -->' +
        '<g class="tr-interactive-char tr-student-figure" data-tr-character="' + esc(student.id) + '" transform="translate(0,-10)" role="button" tabindex="0" aria-label="' + esc(student.name + '. Tap to interact.') + '">' +
          '<path d="M68 124C68 112 84 106 105 106C126 106 142 112 142 124L146 178H64Z" fill="' + esc(student.shirtColor) + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M84 108C92 120 118 120 126 108C122 104 88 104 84 108Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          (student.id === 'adam'
            ? '<path d="M68 144H142" stroke="' + esc(student.accentColor) + '" stroke-width="8"/>'
            : (student.id === 'omar'
              ? '<rect x="86" y="138" width="38" height="20" rx="7" fill="' + esc(student.accentColor) + '" fill-opacity="0.82" stroke="' + INK + '" stroke-width="2.2"/>'
              : '<circle cx="105" cy="134" r="5" fill="' + esc(student.accentColor) + '" stroke="' + INK + '" stroke-width="2"/>')) +
          renderStudentArms(pose, student.shirtColor, student.skin) +
          '<g class="tr-student-head" transform="' + headTransform + '">' +
            '<rect x="94" y="96" width="22" height="14" rx="7" fill="' + esc(student.skin) + '" stroke="' + INK + '" stroke-width="2.8"/>' +
            renderStudentHairBack(student.hairStyle, student.hairColor) +
            '<circle cx="58" cy="78" r="8.5" fill="' + esc(student.skin) + '" stroke="' + INK + '" stroke-width="2.8"/>' +
            '<circle cx="152" cy="78" r="8.5" fill="' + esc(student.skin) + '" stroke="' + INK + '" stroke-width="2.8"/>' +
            '<path d="M59 74C59 46 79 34 105 34C131 34 151 46 151 74C151 99 132 113 105 113C78 113 59 99 59 74Z" fill="' + esc(student.skin) + '" stroke="' + INK + '" stroke-width="3.2"/>' +
            renderStudentHairFront(student.hairStyle, student.hairColor) +
            renderStudentFace(expr, pose) +
          '</g>' +
        '</g>' +
        '<!-- Individual wooden school desk -->' +
        '<g data-layer="student-desk">' +
          '<rect x="34" y="182" width="12" height="54" rx="4" fill="#D2AC84" stroke="' + INK + '" stroke-width="2.8"/>' +
          '<rect x="164" y="182" width="12" height="54" rx="4" fill="#D2AC84" stroke="' + INK + '" stroke-width="2.8"/>' +
          '<path d="M22 158H188L178 190H32Z" fill="' + esc(student.deskColor) + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<rect x="18" y="150" width="174" height="14" rx="6" fill="#F2DEC6" stroke="' + INK + '" stroke-width="3"/>' +
          '<!-- Clickable Student Notebook on Desk -->' +
          '<g class="tr-hotspot tr-desk-notebook" data-tr-notebook="' + esc(student.id) + '" transform="translate(56,138)" role="button" tabindex="0" aria-label="Open ' + esc(student.name) + ' notebook">' +
            '<rect x="-3" y="-3" width="66" height="24" rx="6" fill="#FFE58F" fill-opacity="0" class="tr-hotspot-ring"/>' +
            '<rect x="0" y="0" width="60" height="18" rx="4" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4"/>' +
            '<line x1="30" y1="0" x2="30" y2="18" stroke="' + INK + '" stroke-width="2"/>' +
            '<line x1="7" y1="6" x2="23" y2="6" stroke="#8FB2CC" stroke-width="1.8" stroke-linecap="round"/>' +
            '<line x1="7" y1="12" x2="21" y2="12" stroke="#8FB2CC" stroke-width="1.8" stroke-linecap="round"/>' +
            '<line x1="37" y1="6" x2="53" y2="6" stroke="#8FB2CC" stroke-width="1.8" stroke-linecap="round"/>' +
            '<circle cx="54" cy="2" r="4" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.4"/>' +
          '</g>' +
          '<rect x="132" y="148" width="26" height="5" rx="2.5" fill="#F7C97E" stroke="' + INK + '" stroke-width="1.8"/>' +
          '<rect x="66" y="168" width="78" height="18" rx="6" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2"/>' +
          '<text x="105" y="181" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="11.5" font-weight="700" fill="' + INK + '">' + esc(student.name) + '</text>' +
        '</g>' +
        (sState && sState.thought ? renderThoughtBubbleHtml(166, 22, sState.thought) : '') +
        (sState && sState.bubble ? renderSpeechBubbleHtml(96, -2, sState.bubble) : '') +
      '</g>'
    );
  }

  // ---- Weather & Plant Windowsill Renderers ----
  function renderWindowWeatherHtml(weatherId, timeObj) {
    var sky =
      '<rect x="34" y="54" width="152" height="196" fill="url(#trSkyGrad)"/>';
    var sun = '';
    if (weatherId === 'sunny') {
      var sunY = timeObj.id === 'midday' ? 88 : (timeObj.id === 'end-of-day' ? 168 : 114);
      sun =
        '<g class="tr-weather-sun">' +
          '<circle cx="144" cy="' + sunY + '" r="20" fill="#FFE58F" stroke="#F0BE5C" stroke-width="2.5"/>' +
          '<circle cx="144" cy="' + sunY + '" r="28" fill="#FFE58F" fill-opacity="0.28"/>' +
        '</g>';
    }
    var clouds = '';
    if (weatherId === 'sunny') {
      clouds = '<ellipse cx="82" cy="134" rx="24" ry="10" fill="#FFFFFF" class="tr-weather-drift"/>';
    } else if (weatherId === 'cloudy' || weatherId === 'rainy' || weatherId === 'windy') {
      var cFill = weatherId === 'rainy' ? '#DCE6F2' : '#FFFFFF';
      clouds =
        '<g class="tr-weather-drift">' +
          '<ellipse cx="86" cy="118" rx="34" ry="14" fill="' + cFill + '" stroke="#B4C6D8" stroke-width="1.8"/>' +
          '<circle cx="72" cy="108" r="14" fill="' + cFill + '"/>' +
          '<circle cx="100" cy="106" r="16" fill="' + cFill + '"/>' +
          '<ellipse cx="144" cy="150" rx="28" ry="12" fill="' + cFill + '" stroke="#B4C6D8" stroke-width="1.5"/>' +
        '</g>';
    }

    var rain = '';
    if (weatherId === 'rainy') {
      rain =
        '<g class="tr-weather-rain">' +
          '<line x1="68" y1="138" x2="62" y2="156" stroke="#68A4D6" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="94" y1="146" x2="88" y2="164" stroke="#68A4D6" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="126" y1="138" x2="120" y2="156" stroke="#68A4D6" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="150" y1="166" x2="144" y2="184" stroke="#68A4D6" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="80" y1="184" x2="74" y2="202" stroke="#68A4D6" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="114" y1="192" x2="108" y2="210" stroke="#68A4D6" stroke-width="2.6" stroke-linecap="round"/>' +
        '</g>';
    }

    var breeze = '';
    if (weatherId === 'windy') {
      breeze =
        '<g class="tr-weather-breeze">' +
          '<path d="M46 154 Q84 146 112 154" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          '<path d="M78 182 Q122 174 162 182" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          '<circle cx="132" cy="144" r="3" fill="#A4E0CA"/>' +
          '<circle cx="96" cy="176" r="3" fill="#F7C97E"/>' +
        '</g>';
    }

    var treeClass = weatherId === 'windy' ? ' class="tr-tree-sway"' : '';
    var hills =
      '<path d="M34 226 Q110 202 186 226 V254 H34 Z" fill="#BFE4CC"/>' +
      '<g' + treeClass + '>' +
        '<rect x="148" y="196" width="8" height="28" rx="3" fill="#C9A079"/>' +
        '<circle cx="152" cy="186" r="18" fill="#89C9A9" stroke="#5E9E80" stroke-width="1.8"/>' +
      '</g>';

    return sky + sun + clouds + hills + rain + breeze;
  }

  function renderPlantStageHtml(stageId) {
    if (stageId === 'sprout') {
      return (
        '<line x1="0" y1="0" x2="0" y2="-14" stroke="#6FAF8E" stroke-width="3.2" stroke-linecap="round"/>' +
        '<ellipse cx="-7" cy="-14" rx="7" ry="4" fill="#A4E0CA" stroke="' + INK + '" stroke-width="1.8" transform="rotate(-24 -7 -14)"/>' +
        '<ellipse cx="7" cy="-14" rx="7" ry="4" fill="#89C9A9" stroke="' + INK + '" stroke-width="1.8" transform="rotate(24 7 -14)"/>'
      );
    }
    if (stageId === 'young') {
      return (
        '<line x1="0" y1="0" x2="0" y2="-28" stroke="#6FAF8E" stroke-width="3.6" stroke-linecap="round"/>' +
        '<ellipse cx="-11" cy="-14" rx="10" ry="5" fill="#A4E0CA" stroke="' + INK + '" stroke-width="1.9" transform="rotate(-28 -11 -14)"/>' +
        '<ellipse cx="11" cy="-20" rx="10" ry="5" fill="#89C9A9" stroke="' + INK + '" stroke-width="1.9" transform="rotate(24 11 -20)"/>' +
        '<ellipse cx="-6" cy="-28" rx="7" ry="4" fill="#A4E0CA" stroke="' + INK + '" stroke-width="1.8" transform="rotate(-18 -6 -28)"/>'
      );
    }
    if (stageId === 'growing') {
      return (
        '<line x1="0" y1="0" x2="0" y2="-40" stroke="#5E9E80" stroke-width="4" stroke-linecap="round"/>' +
        '<ellipse cx="-14" cy="-14" rx="12" ry="6" fill="#89C9A9" stroke="' + INK + '" stroke-width="2" transform="rotate(-28 -14 -14)"/>' +
        '<ellipse cx="14" cy="-20" rx="12" ry="6" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2" transform="rotate(28 14 -20)"/>' +
        '<ellipse cx="-12" cy="-32" rx="11" ry="5.5" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2" transform="rotate(-22 -12 -32)"/>' +
        '<ellipse cx="10" cy="-38" rx="10" ry="5" fill="#77B997" stroke="' + INK + '" stroke-width="2" transform="rotate(22 10 -38)"/>'
      );
    }
    if (stageId === 'full') {
      return (
        '<line x1="0" y1="0" x2="0" y2="-48" stroke="#5E9E80" stroke-width="4.4" stroke-linecap="round"/>' +
        '<ellipse cx="-16" cy="-14" rx="14" ry="7" fill="#77B997" stroke="' + INK + '" stroke-width="2" transform="rotate(-28 -16 -14)"/>' +
        '<ellipse cx="16" cy="-18" rx="14" ry="7" fill="#89C9A9" stroke="' + INK + '" stroke-width="2" transform="rotate(26 16 -18)"/>' +
        '<ellipse cx="-15" cy="-32" rx="13" ry="6.5" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2" transform="rotate(-24 -15 -32)"/>' +
        '<ellipse cx="14" cy="-36" rx="13" ry="6.5" fill="#89C9A9" stroke="' + INK + '" stroke-width="2" transform="rotate(22 14 -36)"/>' +
        '<circle cx="0" cy="-50" r="10" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2"/>'
      );
    }
    // flowering
    return (
      '<line x1="0" y1="0" x2="0" y2="-50" stroke="#5E9E80" stroke-width="4.4" stroke-linecap="round"/>' +
      '<ellipse cx="-16" cy="-16" rx="14" ry="7" fill="#77B997" stroke="' + INK + '" stroke-width="2" transform="rotate(-28 -16 -16)"/>' +
      '<ellipse cx="16" cy="-18" rx="14" ry="7" fill="#89C9A9" stroke="' + INK + '" stroke-width="2" transform="rotate(26 16 -18)"/>' +
      '<ellipse cx="-14" cy="-32" rx="12" ry="6" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2" transform="rotate(-22 -14 -32)"/>' +
      '<ellipse cx="14" cy="-34" rx="12" ry="6" fill="#89C9A9" stroke="' + INK + '" stroke-width="2" transform="rotate(22 14 -34)"/>' +
      '<g transform="translate(0,-52)">' +
        '<circle cx="0" cy="-10" r="7" fill="#F9B5A8" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="10" cy="-3" r="7" fill="#F9B5A8" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="6" cy="8" r="7" fill="#F9B5A8" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="-6" cy="8" r="7" fill="#F9B5A8" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="-10" cy="-3" r="7" fill="#F9B5A8" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="0" cy="0" r="7" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.8"/>' +
      '</g>'
    );
  }

  // ---- Living Whiteboard Shapes Renderer ----
  // Outer <g> handles SVG translate(x,y) positioning; inner <g> receives CSS animation
  // so CSS transforms never override position or teleport shapes off the whiteboard.
  function renderLivingShapeSvg(item) {
    var s = item.shapeId;
    var animCls = 'tr-live-' + s + (item.activeAnim ? ' is-magic-active' : '');
    var art = '';
    if (s === 'star') {
      art =
        '<g class="tr-live-sparkle">' +
          '<circle cx="-22" cy="-18" r="2.6" fill="#FFE58F"/>' +
          '<circle cx="24" cy="-14" r="2.2" fill="#F7C97E"/>' +
          '<circle cx="20" cy="18" r="2.4" fill="#FFE58F"/>' +
        '</g>' +
        '<polygon points="0,-24 6,-7 24,-6 10,6 15,24 0,14 -15,24 -10,6 -24,-6 -6,-7" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
    } else if (s === 'flower') {
      art =
        '<line x1="0" y1="6" x2="0" y2="28" stroke="#6FAF8E" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="0" cy="-10" r="9" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="12" cy="-2" r="9" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="7" cy="10" r="9" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="-7" cy="10" r="9" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="-12" cy="-2" r="9" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="0" cy="1" r="8" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>';
    } else if (s === 'cloud') {
      art =
        '<ellipse cx="0" cy="0" rx="22" ry="12" fill="#CBEBFF" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="-8" cy="-8" r="10" fill="#CBEBFF" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<g class="tr-live-drops">' +
          '<line x1="-10" y1="14" x2="-12" y2="24" stroke="#4D88B8" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="2" y1="16" x2="0" y2="26" stroke="#4D88B8" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="12" y1="14" x2="10" y2="24" stroke="#4D88B8" stroke-width="2.6" stroke-linecap="round"/>' +
        '</g>';
    } else if (s === 'butterfly') {
      art =
        '<ellipse class="tr-wing-l" cx="-13" cy="-2" rx="13" ry="16" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2.3"/>' +
        '<ellipse class="tr-wing-r" cx="13" cy="-2" rx="13" ry="16" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.3"/>' +
        '<rect x="-3" y="-14" width="6" height="26" rx="3" fill="' + INK + '"/>';
    } else if (s === 'sun') {
      art =
        '<g class="tr-sun-rays">' +
          '<line x1="0" y1="-26" x2="0" y2="-19" stroke="#F0BE5C" stroke-width="3.2" stroke-linecap="round"/>' +
          '<line x1="0" y1="19" x2="0" y2="26" stroke="#F0BE5C" stroke-width="3.2" stroke-linecap="round"/>' +
          '<line x1="-26" y1="0" x2="-19" y2="0" stroke="#F0BE5C" stroke-width="3.2" stroke-linecap="round"/>' +
          '<line x1="19" y1="0" x2="26" y2="0" stroke="#F0BE5C" stroke-width="3.2" stroke-linecap="round"/>' +
          '<line x1="-18" y1="-18" x2="-13" y2="-13" stroke="#F0BE5C" stroke-width="3" stroke-linecap="round"/>' +
          '<line x1="13" y1="-13" x2="18" y2="-18" stroke="#F0BE5C" stroke-width="3" stroke-linecap="round"/>' +
          '<line x1="-18" y1="18" x2="-13" y2="13" stroke="#F0BE5C" stroke-width="3" stroke-linecap="round"/>' +
          '<line x1="13" y1="13" x2="18" y2="18" stroke="#F0BE5C" stroke-width="3" stroke-linecap="round"/>' +
        '</g>' +
        '<circle cx="0" cy="0" r="14" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.4"/>';
    } else {
      art =
        '<circle cx="0" cy="0" r="18" fill="#F59E8E" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<path d="M-16 -2 Q0 8 16 -2" stroke="#FFF8EE" stroke-width="3.5" fill="none"/>';
    }

    return (
      '<g class="tr-living-shape" data-tr-live="' + esc(item.id) + '" transform="translate(' + item.x + ',' + item.y + ')" role="button" tabindex="0" aria-label="Tap to animate ' + esc(s) + '">' +
        '<g class="tr-live-inner ' + animCls + '">' +
          art +
        '</g>' +
      '</g>'
    );
  }

  // ---- Interactive Material Item Renderer ----
  function renderMaterialItemHtml(m, isSelected) {
    var rot = m.rot ? ' rotate(' + m.rot + ')' : '';
    var halo = isSelected
      ? '<circle cx="0" cy="0" r="24" fill="#FFE58F" fill-opacity="0.58" stroke="#E0A948" stroke-width="2.4"/>'
      : '';
    var inner = '';

    if (m.kind === 'pen') {
      inner =
        '<rect x="-5.5" y="-22" width="11" height="36" rx="4.5" fill="#E06C75" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="-5.5" y="-22" width="11" height="10" rx="3.5" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<polygon points="-4.5,14 4.5,14 0,24" fill="#FFE8C8" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
    } else if (m.kind === 'pencil') {
      inner =
        '<rect x="-5" y="-22" width="10" height="36" rx="4" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="-5" y="-22" width="10" height="8" rx="3" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<polygon points="-4,14 4,14 0,24" fill="#FFE8C8" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    } else if (m.kind === 'book') {
      inner =
        '<rect x="-24" y="-14" width="48" height="28" rx="5" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<rect x="-20" y="-9" width="40" height="18" rx="3" fill="#FFF8EE" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<rect x="-24" y="-14" width="9" height="28" rx="3" fill="#E09F5A" stroke="' + INK + '" stroke-width="2.2"/>';
    } else if (m.kind === 'block') {
      inner =
        '<rect x="-13" y="-13" width="26" height="26" rx="6" fill="' + esc(m.color || '#9FD8F6') + '" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="0" cy="0" r="4" fill="#FFFFFF" fill-opacity="0.55"/>';
    } else if (m.kind === 'apple') {
      inner =
        '<circle cx="0" cy="2" r="12" fill="#E97A7A" stroke="' + INK + '" stroke-width="2.3"/>' +
        '<ellipse cx="5" cy="-10" rx="5" ry="3" fill="#89C9A9" stroke="' + INK + '" stroke-width="1.6" transform="rotate(-20 5 -10)"/>';
    } else if (m.kind === 'letter-card' || m.kind === 'flashcard') {
      inner =
        '<rect x="-16" y="-12" width="32" height="24" rx="5" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<text x="0" y="6" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="#4D88B8">' + esc(m.cardText || 'A') + '</text>';
    } else if (m.kind === 'number-card') {
      inner =
        '<rect x="-16" y="-12" width="32" height="24" rx="5" fill="#FFF8E2" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<text x="0" y="6" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="#E06C75">' + esc(m.cardText || '1') + '</text>';
    } else if (m.kind === 'paper') {
      inner =
        '<rect x="-16" y="-13" width="32" height="26" rx="4" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<line x1="-10" y1="-5" x2="10" y2="-5" stroke="#B4C6D8" stroke-width="2" stroke-linecap="round"/>' +
        '<line x1="-10" y1="2" x2="8" y2="2" stroke="#B4C6D8" stroke-width="2" stroke-linecap="round"/>';
    } else if (m.kind === 'picture-card') {
      inner =
        '<rect x="-16" y="-12" width="32" height="24" rx="5" fill="#FFF3CE" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="-4" cy="-3" r="4.5" fill="#F59E8E"/>' +
        '<path d="M-11 8 L-2 -1 L5 6 L11 0 V8 Z" fill="#89C9A9"/>';
    } else if (m.kind === 'shape-triangle') {
      inner = '<polygon points="0,-14 -14,12 14,12" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    } else if (m.kind === 'shape-square') {
      inner = '<rect x="-12" y="-12" width="24" height="24" rx="5" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.4"/>';
    } else {
      inner = '<circle cx="0" cy="0" r="13" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2.4"/>';
    }

    return (
      '<g class="tr-draggable-prop' + (isSelected ? ' is-selected' : '') + '" data-tr-drag="' + esc(m.id) + '" transform="translate(' + m.x.toFixed(1) + ',' + m.y.toFixed(1) + ')' + rot + '" role="button" tabindex="0" aria-label="' + esc(m.label + '. Drag or tap to place.') + '">' +
        halo + inner +
      '</g>'
    );
  }

  function renderStrokePath(stroke) {
    if (!stroke || !stroke.points || stroke.points.length < 2) return '';
    var d = 'M ' + stroke.points[0][0].toFixed(1) + ' ' + stroke.points[0][1].toFixed(1);
    for (var i = 1; i < stroke.points.length; i++) {
      d += ' L ' + stroke.points[i][0].toFixed(1) + ' ' + stroke.points[i][1].toFixed(1);
    }
    return '<path d="' + d + '" fill="none" stroke="' + esc(stroke.color || '#4D88B8') + '" stroke-width="' + (stroke.width || 5) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  // ---- Classroom Entrance Scene (Ms. Hannah outside Room 2B — untouched!) ----
  function renderEntranceSvg(mentorDesign, buildMentorSvgFn) {
    var rawMentor = typeof buildMentorSvgFn === 'function'
      ? buildMentorSvgFn(mentorDesign, {
        pose: 'greeting',
        expression: 'friendly',
        alt: 'Ms. Hannah welcoming you outside Room 2B'
      })
      : '';
    var nestedMentor = rawMentor
      ? rawMentor.replace('<svg ', '<svg x="486" y="138" width="246" height="246" ')
      : '';

    return (
      '<svg class="tr-entrance-svg" viewBox="0 0 920 430" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ms. Hannah standing outside Room 2B classroom door">' +
        '<defs>' +
          '<linearGradient id="trHallWall" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#FFF9F0"/><stop offset="100%" stop-color="#FFF1DC"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="920" height="332" fill="url(#trHallWall)"/>' +
        '<rect x="0" y="250" width="920" height="84" fill="#F0DEC8"/>' +
        '<line x1="0" y1="250" x2="920" y2="250" stroke="' + INK + '" stroke-width="3"/>' +
        '<line x1="0" y1="332" x2="920" y2="332" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<rect x="0" y="332" width="920" height="98" fill="#EBD0B3"/>' +
        '<line x1="0" y1="364" x2="920" y2="364" stroke="#D8B692" stroke-width="2"/>' +
        '<line x1="0" y1="398" x2="920" y2="398" stroke="#D8B692" stroke-width="2"/>' +
        '<path d="M18 32 Q190 78 360 28" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' +
        '<polygon points="62,45 86,52 70,74" fill="#F7C97E" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<polygon points="118,54 144,56 128,80" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<polygon points="178,56 204,54 190,80" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<polygon points="236,52 262,47 252,73" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<g data-layer="door-2b">' +
          '<path d="M238 332 V146 C238 92 282 58 340 58 C398 58 442 92 442 146 V332 Z" fill="#D8B692" stroke="' + INK + '" stroke-width="3.6"/>' +
          '<path d="M254 332 V150 C254 104 292 74 340 74 C388 74 426 104 426 150 V332 Z" fill="#A4E0CA" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<rect x="278" y="218" width="124" height="86" rx="14" fill="#8FD1B9" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<circle cx="340" cy="148" r="38" fill="#FFF3CE" stroke="' + INK + '" stroke-width="3"/>' +
          '<circle cx="400" cy="238" r="10" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.6"/>' +
          '<rect x="292" y="191" width="96" height="28" rx="10" fill="#FFF8EE" stroke="' + INK + '" stroke-width="2.6"/>' +
          '<text x="340" y="210" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="' + INK + '">Room 2B</text>' +
        '</g>' +
        '<ellipse cx="340" cy="348" rx="88" ry="12" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<g data-layer="ms-hannah-entrance">' + nestedMentor + '</g>' +
      '</svg>'
    );
  }

  // ---- Complete Interactive Room 2B Classroom Stage ----
  function renderClassroomSvg(state, mentorDesign, buildMentorSvgFn) {
    var data = getData();
    var st = state || createRoomState();
    var timeObj = getById(data.TIME_STATES, st.timeId);
    var tState = st.teacher || { pose: 'greeting', expression: 'friendly', x: TEACHER_HOME.x, y: TEACHER_HOME.y, bubble: '' };
    var tx = typeof tState.x === 'number' ? tState.x : TEACHER_HOME.x;
    var ty = typeof tState.y === 'number' ? tState.y : TEACHER_HOME.y;

    var rawMentor = typeof buildMentorSvgFn === 'function'
      ? buildMentorSvgFn(mentorDesign, {
        pose: tState.pose || 'greeting',
        expression: tState.expression || 'friendly',
        alt: 'Ms. Hannah in Room 2B. Tap to say hello.'
      })
      : '';
    var nestedTeacher = rawMentor
      ? rawMentor.replace('<svg ', '<svg x="0" y="0" width="' + TEACHER_HOME.w + '" height="' + TEACHER_HOME.h + '" ')
      : '';

    // Student Artwork Display Board (6 drawings, 3x2 grid)
    var artList = st.artwork || data.ARTWORK_ITEMS;
    var artHtml = '';
    for (var ai = 0; ai < Math.min(6, artList.length); ai++) {
      var item = artList[ai];
      var col = ai % 3;
      var row = Math.floor(ai / 3);
      var ax = 8 + col * 42;
      var ay = 10 + row * 48;
      artHtml +=
        '<g class="tr-hotspot tr-art-thumb" data-tr-artwork="' + esc(item.id) + '" transform="translate(' + ax + ',' + ay + ')" role="button" tabindex="0" aria-label="View drawing: ' + esc(item.title) + '">' +
          '<rect x="0" y="0" width="38" height="40" rx="5" fill="' + esc(item.frameColor || '#FFFFFF') + '" stroke="' + INK + '" stroke-width="2"/>' +
          '<svg x="3" y="4" width="32" height="24" viewBox="0 0 120 90">' + item.svg + '</svg>' +
          '<circle cx="19" cy="3" r="2.2" fill="#E06C75"/>' +
        '</g>';
    }

    // Bookshelf clickable books (5 pastel story themes!)
    var booksHtml = '';
    for (var bi = 0; bi < data.BOOKS.length; bi++) {
      var bk = data.BOOKS[bi];
      var bx = 20 + bi * 32;
      booksHtml +=
        '<g class="tr-hotspot tr-shelf-book" data-tr-book="' + esc(bk.id) + '" transform="translate(' + bx + ',16)" role="button" tabindex="0" aria-label="Open book: ' + esc(bk.title) + '">' +
          '<rect x="0" y="0" width="26" height="62" rx="5" fill="' + esc(bk.spineColor) + '" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<rect x="5" y="10" width="16" height="6" rx="2" fill="#FFF8EE" fill-opacity="0.8"/>' +
          '<rect x="5" y="48" width="16" height="5" rx="2" fill="#FFF8EE" fill-opacity="0.65"/>' +
        '</g>';
    }

    // Marker tray right beneath whiteboard
    var trayMarkersHtml = '';
    for (var m = 0; m < 3; m++) {
      var mk = data.BOARD_COLORS[m];
      var isPicked = st.activeTool === mk.id;
      trayMarkersHtml +=
        '<g class="tr-tool-item' + (isPicked ? ' is-selected' : '') + '" data-tr-tool="' + esc(mk.id) + '" transform="translate(' + (468 + m * 56) + ',' + (280 + (isPicked ? -10 : 0)) + ')" role="button" tabindex="0" aria-label="' + esc(mk.label + ' marker') + '">' +
          (isPicked ? '<rect x="-5" y="-6" width="52" height="22" rx="9" fill="#FFE58F" fill-opacity="0.72" stroke="#E0A948" stroke-width="2"/>' : '') +
          '<rect x="0" y="0" width="30" height="10" rx="4" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.1"/>' +
          '<rect x="27" y="0" width="13" height="10" rx="3" fill="' + esc(mk.color) + '" stroke="' + INK + '" stroke-width="2.1"/>' +
        '</g>';
    }
    var eraserPicked = st.activeTool === 'eraser';
    var trayEraserHtml =
      '<g class="tr-tool-item' + (eraserPicked ? ' is-selected' : '') + '" data-tr-tool="eraser" transform="translate(658,' + (274 + (eraserPicked ? -10 : 0)) + ')" role="button" tabindex="0" aria-label="Whiteboard eraser">' +
        (eraserPicked ? '<rect x="-5" y="-5" width="56" height="28" rx="9" fill="#FFE58F" fill-opacity="0.72" stroke="#E0A948" stroke-width="2"/>' : '') +
        '<rect x="0" y="0" width="44" height="12" rx="4" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="0" y="9" width="44" height="8" rx="3" fill="#5E4D73" stroke="' + INK + '" stroke-width="2"/>' +
      '</g>';

    // Board strokes, letters/numbers, and living shapes
    var strokesHtml = (st.strokes || []).map(renderStrokePath).join('');
    var tokensHtml = (st.boardTokens || []).map(function (tok) {
      return '<text x="' + tok.x + '" y="' + tok.y + '" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="38" font-weight="700" fill="' + esc(tok.color || INK) + '">' + esc(tok.text) + '</text>';
    }).join('');
    var liveShapesHtml = (st.livingShapes || []).map(renderLivingShapeSvg).join('');

    // Temporary clean solid drop zone highlights (shown ONLY while selecting or dragging a material!)
    var activeMatId = st.draggingMaterialId || st.selectedMaterialId;
    var activeMat = activeMatId ? getById(st.materials, activeMatId) : null;
    var dropZonesHtml = '';
    if (activeMat) {
      for (var dz = 0; dz < data.DROP_ZONES.length; dz++) {
        var z = data.DROP_ZONES[dz];
        if (!isZoneAllowedForMaterial(z, activeMat)) continue;
        dropZonesHtml +=
          '<rect class="tr-drop-zone" data-tr-zone="' + esc(z.id) + '" x="' + z.x + '" y="' + z.y + '" width="' + z.w + '" height="' + z.h + '" rx="14" fill="#FFE58F" fill-opacity="0.26" stroke="#E0A948" stroke-width="2.4" role="button" tabindex="0" aria-label="Place on ' + esc(z.label) + '"/>';
      }
    }

    var matsHtml = (st.materials || []).map(function (mat) {
      return renderMaterialItemHtml(mat, st.selectedMaterialId === mat.id);
    }).join('');
    var movedAny = anyMaterialMoved(st);
    var globeGreeting = getById(data.GLOBE_GREETINGS, st.globeGreetingId) || data.GLOBE_GREETINGS[0];

    var wormMessages = data.WORM_MESSAGES;
    var wormText = wormMessages[(st.wormMsgIdx || 0) % wormMessages.length];
    var boardCursorClass = st.activeTool === 'eraser' ? ' is-erasing' : (st.activeTool ? ' is-drawing' : '');

    return (
      '<svg id="tr-classroom-svg" class="tr-classroom-svg" viewBox="0 0 1120 630" fill="none" xmlns="http://www.w3.org/2000/svg" role="application" aria-label="Room 2B interactive classroom">' +
        '<defs>' +
          '<linearGradient id="trWallGrad" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="' + esc(timeObj.wallTop) + '"/><stop offset="100%" stop-color="' + esc(timeObj.wallBottom) + '"/>' +
          '</linearGradient>' +
          '<linearGradient id="trSkyGrad" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="' + esc(timeObj.skyTop) + '"/><stop offset="100%" stop-color="' + esc(timeObj.skyBottom) + '"/>' +
          '</linearGradient>' +
          '<clipPath id="trBoardClip"><rect x="' + BOARD.x + '" y="' + BOARD.y + '" width="' + BOARD.w + '" height="' + BOARD.h + '" rx="12"/></clipPath>' +
          '<clipPath id="trWinClipLeft"><path d="M40 242 V120 C40 80 70 56 110 56 C150 56 180 80 180 120 V242 Z"/></clipPath>' +
        '</defs>' +

        '<!-- Back wall + wainscoting -->' +
        '<rect x="0" y="0" width="1120" height="394" fill="url(#trWallGrad)"/>' +
        '<rect x="0" y="324" width="1120" height="70" fill="#F1DFC9"/>' +
        '<line x1="0" y1="324" x2="1120" y2="324" stroke="' + INK + '" stroke-width="2.6" stroke-opacity="0.65"/>' +
        '<line x1="0" y1="394" x2="1120" y2="394" stroke="' + INK + '" stroke-width="3"/>' +

        '<!-- Warm wood floor + rug -->' +
        '<rect x="0" y="394" width="1120" height="236" fill="#EBD0B3"/>' +
        '<line x1="0" y1="440" x2="1120" y2="440" stroke="#D8B692" stroke-width="2"/>' +
        '<line x1="0" y1="490" x2="1120" y2="490" stroke="#D8B692" stroke-width="2"/>' +
        '<line x1="0" y1="544" x2="1120" y2="544" stroke="#D8B692" stroke-width="2"/>' +
        '<ellipse cx="628" cy="576" rx="344" ry="52" fill="#D6F0E6" stroke="' + INK + '" stroke-width="2.6" stroke-opacity="0.5"/>' +
        '<ellipse cx="628" cy="576" rx="314" ry="40" fill="none" stroke="#89C9A9" stroke-width="2.8" stroke-opacity="0.65"/>' +

        '<!-- Hanging pastel pennant bunting -->' +
        '<g data-layer="decor-bunting">' +
          '<path d="M188 16 Q560 66 930 16" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' +
          '<polygon points="244,26 274,31 258,56" fill="#F7C97E" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
          '<polygon points="324,35 354,38 338,63" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
          '<polygon points="410,41 440,42 426,68" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
          '<polygon points="502,43 532,43 518,69" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
          '<polygon points="596,42 626,41 612,67" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
          '<polygon points="688,37 718,34 704,61" fill="#FFE58F" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
          '<polygon points="776,30 806,26 792,52" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '</g>' +

        '<!-- Interactive Arched Window (tap to cycle Sunny / Cloudy / Rainy / Windy) -->' +
        '<g class="tr-hotspot" data-layer="window" data-tr-window="1" role="button" tabindex="0" aria-label="Window weather: ' + esc(st.weatherId) + '. Tap to change weather.">' +
          '<path d="M40 242 V120 C40 80 70 56 110 56 C150 56 180 80 180 120 V242 Z" fill="url(#trSkyGrad)" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<g clip-path="url(#trWinClipLeft)">' + renderWindowWeatherHtml(st.weatherId, timeObj) + '</g>' +
          '<line x1="110" y1="56" x2="110" y2="242" stroke="' + INK + '" stroke-width="2.6"/>' +
          '<line x1="40" y1="164" x2="180" y2="164" stroke="' + INK + '" stroke-width="2.6"/>' +
          '<path d="M32 64 Q56 120 32 246 H54 Q66 152 52 64 Z" fill="#FFF3CE" stroke="' + INK + '" stroke-width="2.2"/>' +
          '<path d="M188 64 Q164 120 188 246 H166 Q154 152 168 64 Z" fill="#FFF3CE" stroke="' + INK + '" stroke-width="2.2"/>' +
          '<rect x="28" y="240" width="164" height="14" rx="6" fill="#EBD0B3" stroke="' + INK + '" stroke-width="2.8"/>' +
        '</g>' +

        '<!-- Interactive Plant & Watering Can on Windowsill -->' +
        '<g class="tr-hotspot" data-tr-plant="1" transform="translate(68,214)" role="button" tabindex="0" aria-label="Classroom plant: ' + esc(st.plantStageId) + '">' +
          '<g data-layer="plant-foliage" transform="translate(18,0)">' + renderPlantStageHtml(st.plantStageId) + '</g>' +
          '<path d="M2 0 H34 L29 26 H7 Z" fill="#F2AE91" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
          '<rect x="0" y="-4" width="36" height="7" rx="3" fill="#F7C1A8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '</g>' +
        '<g class="tr-hotspot tr-watering-can' + (st.wateringTick ? ' is-pouring' : '') + '" data-tr-water="1" transform="translate(136,214)" role="button" tabindex="0" aria-label="Watering can. Tap to water the plant.">' +
          '<path d="M8 8 H32 L30 26 H10 Z" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<path d="M8 14 L-6 6" stroke="#9FD8F6" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M8 14 L-6 6" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M32 10 C42 10 42 22 32 22" stroke="' + INK + '" stroke-width="2.6" fill="none"/>' +
          (st.wateringTick ? '<g class="tr-water-drops"><circle cx="-12" cy="14" r="3" fill="#68A4D6"/><circle cx="-18" cy="24" r="2.6" fill="#68A4D6"/><circle cx="-10" cy="28" r="2.4" fill="#68A4D6"/></g>' : '') +
        '</g>' +

        '<!-- Interactive Student Artwork Display Board (6 drawings) -->' +
        '<g data-layer="artwork-board" transform="translate(198,74)">' +
          '<rect x="0" y="0" width="136" height="110" rx="12" fill="#F5E2C8" stroke="' + INK + '" stroke-width="3"/>' +
          artHtml +
        '</g>' +

        '<!-- Large Interactive Whiteboard -->' +
        '<g data-layer="whiteboard">' +
          '<rect x="336" y="78" width="504" height="208" rx="18" fill="#A4E0CA" stroke="' + INK + '" stroke-width="3.6"/>' +
          '<rect id="tr-board-surface" class="tr-board-surface' + boardCursorClass + '" x="' + BOARD.x + '" y="' + BOARD.y + '" width="' + BOARD.w + '" height="' + BOARD.h + '" rx="12" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.6" role="button" tabindex="0" aria-label="Interactive whiteboard. Tap for markers and shapes."/>' +
          '<text x="588" y="114" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="#B8C8D0" pointer-events="none">Room 2B</text>' +
          '<g id="tr-board-strokes" clip-path="url(#trBoardClip)" pointer-events="none">' + strokesHtml + '</g>' +
          '<g id="tr-board-tokens" clip-path="url(#trBoardClip)" pointer-events="none">' + tokensHtml + '</g>' +
          '<g id="tr-board-living" clip-path="url(#trBoardClip)">' + liveShapesHtml + '</g>' +
          '<rect x="424" y="286" width="328" height="16" rx="7" fill="#D8B692" stroke="' + INK + '" stroke-width="2.8"/>' +
          trayMarkersHtml +
          trayEraserHtml +
        '</g>' +

        '<!-- Interactive Wall Clock (tap to adjust time of day) -->' +
        '<g class="tr-hotspot" data-layer="clock" data-tr-clock="1" transform="translate(974,72)" role="button" tabindex="0" aria-label="Classroom clock: ' + esc(timeObj.label) + '. Tap to change time.">' +
          '<circle cx="0" cy="0" r="38" fill="#FFF8EE" stroke="' + INK + '" stroke-width="3.4"/>' +
          '<circle cx="0" cy="0" r="31" fill="#FFFFFF" stroke="#D6F0E6" stroke-width="3.5"/>' +
          '<circle cx="0" cy="-25" r="2" fill="' + INK + '"/><circle cx="25" cy="0" r="2" fill="' + INK + '"/><circle cx="0" cy="25" r="2" fill="' + INK + '"/><circle cx="-25" cy="0" r="2" fill="' + INK + '"/>' +
          '<line x1="0" y1="0" x2="0" y2="-16" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round" transform="rotate(' + timeObj.hourAngle + ' 0 0)"/>' +
          '<line x1="0" y1="0" x2="0" y2="-22" stroke="#E06C75" stroke-width="2.6" stroke-linecap="round" transform="rotate(' + timeObj.minuteAngle + ' 0 0)"/>' +
          '<circle cx="0" cy="0" r="3.6" fill="' + INK + '"/>' +
        '</g>' +

        '<!-- Detailed Interactive Bookshelf + Spinning Globe -->' +
        '<g data-layer="bookshelf" transform="translate(866,174)">' +
          '<!-- Interactive Spinning Globe perched cleanly on top left (still until tapped) -->' +
          '<g class="tr-hotspot tr-globe-hotspot' + (st.globeSpinning ? ' is-spin' : '') + '" data-tr-globe="1" transform="translate(48,-32)" role="button" tabindex="0" aria-label="World globe. Tap or drag to spin for a greeting.">' +
            '<circle cx="0" cy="0" r="24" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2.8"/>' +
            '<path d="M-12 -8 Q-2 -14 4 -4 Q-4 8 -14 2 Z" fill="#89C9A9" stroke="' + INK + '" stroke-width="1.6"/>' +
            '<path d="M6 -10 Q18 -6 14 10 Q4 14 4 0 Z" fill="#A4E0CA" stroke="' + INK + '" stroke-width="1.6"/>' +
            '<path d="M-24 14 Q0 30 24 14" stroke="' + INK + '" stroke-width="2.6" fill="none"/>' +
            '<rect x="-12" y="24" width="24" height="8" rx="3" fill="#D8B692" stroke="' + INK + '" stroke-width="2.2"/>' +
          '</g>' +
          (st.globeBubbleOpen && !st.globeSpinning && globeGreeting
            ? '<g class="tr-globe-bubble" data-tr-globe-bubble="1" transform="translate(-88,-96)" role="button" tabindex="0" aria-label="' + esc(globeGreeting.language + ' greeting: ' + globeGreeting.greeting + '. Tap to hear more.') + '">' +
                '<rect x="0" y="0" width="166" height="44" rx="16" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.6"/>' +
                '<polygon points="118,43 132,43 136,56" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
                '<line x1="119" y1="43" x2="131" y2="43" stroke="#FFFFFF" stroke-width="3.6"/>' +
                '<text x="83" y="18" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="11.5" font-weight="700" fill="#7B6B91">' + esc(globeGreeting.language) + '</text>' +
                '<text x="83" y="34" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14.5" font-weight="700" fill="' + INK + '">' + esc(globeGreeting.script) + '</text>' +
              '</g>'
            : '') +
          '<!-- Cute decorative mini succulent on top right -->' +
          '<g transform="translate(136,-22)">' +
            '<path d="M4 10 H30 L26 22 H8 Z" fill="#F2AE91" stroke="' + INK + '" stroke-width="2"/>' +
            '<circle cx="12" cy="5" r="7" fill="#A4E0CA" stroke="' + INK + '" stroke-width="1.8"/>' +
            '<circle cx="22" cy="4" r="8" fill="#89C9A9" stroke="' + INK + '" stroke-width="1.8"/>' +
          '</g>' +
          '<rect x="0" y="0" width="194" height="232" rx="12" fill="#EBD0B3" stroke="' + INK + '" stroke-width="3.4"/>' +
          '<rect x="12" y="14" width="170" height="66" rx="6" fill="#C9A582" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<rect x="12" y="92" width="170" height="58" rx="6" fill="#C9A582" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<rect x="12" y="162" width="170" height="58" rx="6" fill="#C9A582" stroke="' + INK + '" stroke-width="2.4"/>' +
          booksHtml +
          '<rect x="26" y="106" width="66" height="44" rx="7" fill="#FFE8C2" stroke="' + INK + '" stroke-width="2.2"/>' +
          '<rect x="104" y="106" width="66" height="44" rx="7" fill="#D6F0E6" stroke="' + INK + '" stroke-width="2.2"/>' +
          '<rect x="26" y="176" width="66" height="36" rx="7" fill="#EAE0FA" stroke="' + INK + '" stroke-width="2.2"/>' +
          '<rect x="104" y="176" width="66" height="36" rx="7" fill="#FFE2D8" stroke="' + INK + '" stroke-width="2.2"/>' +
        '</g>' +

        '<!-- Exact unmodified Ms. Hannah SVG (smoothly glides to board or students) -->' +
        '<g class="tr-interactive-char tr-teacher-wrap" id="tr-char-teacher" data-tr-character="teacher" transform="translate(' + tx + ',' + ty + ')" role="button" tabindex="0" aria-label="Ms. Hannah. Tap to interact.">' +
          nestedTeacher +
          (tState.bubble ? renderSpeechBubbleHtml(TEACHER_HOME.w / 2, 10, tState.bubble) : '') +
        '</g>' +

        '<!-- Students seated naturally at individual desks with interactive notebooks -->' +
        buildStudentDeskHtml(STUDENTS.adam, st.students && st.students.adam) +
        buildStudentDeskHtml(STUDENTS.maya, st.students && st.students.maya) +
        buildStudentDeskHtml(STUDENTS.omar, st.students && st.students.omar) +

        '<!-- Teacher desk in foreground-left with pen holder, hidden apple & journal -->' +
        '<g data-layer="teacher-desk" transform="translate(34,412)">' +
          '<ellipse cx="140" cy="176" rx="136" ry="14" fill="' + INK + '" fill-opacity="0.1"/>' +
          '<rect x="18" y="34" width="244" height="134" rx="10" fill="#E3C39E" stroke="' + INK + '" stroke-width="3.2"/>' +
          '<rect x="34" y="52" width="76" height="42" rx="7" fill="#F1DFC9" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<circle cx="72" cy="73" r="4.5" fill="#F7C97E" stroke="' + INK + '" stroke-width="1.8"/>' +
          '<rect x="34" y="106" width="76" height="44" rx="7" fill="#F1DFC9" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<circle cx="72" cy="128" r="4.5" fill="#F7C97E" stroke="' + INK + '" stroke-width="1.8"/>' +
          '<rect x="126" y="52" width="120" height="98" rx="10" fill="#D6F0E6" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<rect x="4" y="16" width="276" height="24" rx="8" fill="#F2DEC6" stroke="' + INK + '" stroke-width="3.4"/>' +
          '<!-- Pen holder cup -->' +
          '<g transform="translate(56,-26)">' +
            '<path d="M6 12 H48 L44 48 H10 Z" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
            '<rect x="4" y="8" width="46" height="8" rx="4" fill="#C9EDE0" stroke="' + INK + '" stroke-width="2.2"/>' +
          '</g>' +
          '<!-- Hidden Apple Worm Interaction on Teacher Desk -->' +
          '<g class="tr-hotspot" data-tr-apple="1" transform="translate(236,-4)" role="button" tabindex="0" aria-label="Red apple on desk. Tap for a surprise.">' +
            (st.wormOpen
              ? '<g class="tr-worm-pop">' +
                  '<path d="M-4 2 C-12 -18 -2 -26 6 -16" stroke="#A4E0CA" stroke-width="9" stroke-linecap="round" fill="none"/>' +
                  '<path d="M-4 2 C-12 -18 -2 -26 6 -16" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
                  '<circle cx="6" cy="-16" r="7" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2.2"/>' +
                  '<circle cx="4" cy="-17" r="1.8" fill="' + INK + '"/><circle cx="9" cy="-17" r="1.8" fill="' + INK + '"/>' +
                '</g>'
              : '') +
            '<circle cx="0" cy="12" r="13" fill="#E97A7A" stroke="' + INK + '" stroke-width="2.4"/>' +
            '<path d="M0 0 Q2 -8 6 -7" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
            '<ellipse cx="6" cy="-3" rx="6" ry="3.5" fill="#89C9A9" stroke="' + INK + '" stroke-width="1.6" transform="rotate(-20 6 -3)"/>' +
          '</g>' +
          (st.wormOpen ? renderSpeechBubbleHtml(216, -24, wormText) : '') +
        '</g>' +

        '<!-- Organized Wooden Learning Materials Tray neatly fitted on the rug -->' +
        '<g data-layer="materials-tray">' +
          '<rect x="368" y="548" width="516" height="64" rx="14" fill="' + INK + '" fill-opacity="0.1"/>' +
          '<rect x="368" y="544" width="516" height="66" rx="14" fill="#E3C39E" stroke="' + INK + '" stroke-width="3"/>' +
          '<rect x="376" y="551" width="500" height="52" rx="10" fill="#F8EBDA" stroke="#C9A582" stroke-width="2"/>' +
          '<!-- 4 clean compartment dividers -->' +
          '<line x1="502" y1="551" x2="502" y2="603" stroke="#D2AC84" stroke-width="2.4"/>' +
          '<line x1="590" y1="551" x2="590" y2="603" stroke="#D2AC84" stroke-width="2.4"/>' +
          '<line x1="762" y1="551" x2="762" y2="603" stroke="#D2AC84" stroke-width="2.4"/>' +
          '<!-- Quiet shelf labels -->' +
          '<text x="439" y="562" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="9.5" font-weight="700" fill="#8C7360">Blocks</text>' +
          '<text x="546" y="562" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="9.5" font-weight="700" fill="#8C7360">Apples</text>' +
          '<text x="676" y="562" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="9.5" font-weight="700" fill="#8C7360">Cards</text>' +
          '<text x="823" y="562" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="9.5" font-weight="700" fill="#8C7360">Shapes</text>' +
          (movedAny
            ? '<g class="tr-hotspot tr-put-back-btn" data-tr-put-back="1" transform="translate(888,554)" role="button" tabindex="0" aria-label="Put all learning materials back in the tray">' +
                '<rect x="0" y="0" width="70" height="28" rx="14" fill="#FFF8EE" stroke="' + INK + '" stroke-width="2.2"/>' +
                '<text x="35" y="18" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="11" font-weight="700" fill="' + INK + '">Put back</text>' +
              '</g>'
            : '') +
        '</g>' +

        '<!-- Valid drop zones highlight (only shown while selecting or dragging) -->' +
        '<g id="tr-drop-zones">' + dropZonesHtml + '</g>' +

        '<!-- Movable Classroom Learning Materials -->' +
        matsHtml +

        '<!-- Cozy Picture Journal Icon in bottom-left corner -->' +
        '<g class="tr-hotspot tr-journal-icon" data-tr-journal="1" transform="translate(1014,538)" role="button" tabindex="0" aria-label="Open Picture Journal">' +
          '<rect x="0" y="0" width="76" height="66" rx="14" fill="#FFF8EE" stroke="' + INK + '" stroke-width="3"/>' +
          '<rect x="10" y="8" width="56" height="40" rx="8" fill="#F7C97E" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<rect x="14" y="13" width="48" height="30" rx="5" fill="#FFFFFF"/>' +
          '<circle cx="30" cy="25" r="5" fill="#F59E8E"/>' +
          '<path d="M18 39 L30 28 L39 36 L52 24 V39 Z" fill="#A4E0CA"/>' +
          '<text x="38" y="59" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="10.5" font-weight="700" fill="' + INK + '">Journal</text>' +
        '</g>' +

        '<!-- Ambient time-of-day lighting veil (subtle, calm) -->' +
        '<rect x="0" y="0" width="1120" height="630" fill="' + esc(timeObj.tintColor) + '" fill-opacity="' + timeObj.tintOpacity + '" pointer-events="none"/>' +
      '</svg>'
    );
  }

  function renderFullRoomHtml(state, mentorDesign, buildMentorSvgFn) {
    var data = getData();
    var overlays = getOverlays();
    var st = state || createRoomState();
    var canUndo = Boolean(st.history && st.history.length > 0);
    var canReplay = Boolean(st.lastAction);

    return (
      '<div class="tr-room-inner">' +
        (canUndo || canReplay
          ? '<div class="tr-mini-actions">' +
              (canReplay ? '<button type="button" class="tr-mini-btn" data-tr-replay aria-label="Replay last moment" title="Replay">&#8635;</button>' : '') +
              (canUndo ? '<button type="button" class="tr-mini-btn" data-tr-rewind aria-label="Undo last step" title="Undo">&#8630;</button>' : '') +
            '</div>'
          : '') +
        (overlays ? overlays.renderWhiteboardToolbarHtml(st, data) : '') +
        renderClassroomSvg(st, mentorDesign, buildMentorSvgFn) +
        (overlays ? overlays.renderActiveOverlayHtml(st, data) : '') +
      '</div>'
    );
  }

  // ---- Coordinate Helper ----
  function getSvgPoint(svg, clientX, clientY) {
    if (!svg) return { x: 0, y: 0 };
    var rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: 0, y: 0 };
    return {
      x: ((clientX - rect.left) / rect.width) * 1120,
      y: ((clientY - rect.top) / rect.height) * 630
    };
  }

  function getMarkerColor(toolId) {
    var data = getData();
    if (!data) return '';
    for (var i = 0; i < data.BOARD_COLORS.length; i++) {
      if (data.BOARD_COLORS[i].id === toolId) return data.BOARD_COLORS[i].color;
    }
    return '';
  }

  function isInsideBoard(pt) {
    return pt.x >= BOARD.x + 4 && pt.x <= BOARD.x + BOARD.w - 4 &&
      pt.y >= BOARD.y + 4 && pt.y <= BOARD.y + BOARD.h - 4;
  }

  // ---- Mount All Direct Interactions ----
  function mountClassroomInteractions(container, state, deps) {
    if (!container || !state) return;
    var data = getData();
    var onRerender = deps && deps.onRerender;
    var rerender = function () { if (typeof onRerender === 'function') onRerender(); };
    var svg = container.querySelector('#tr-classroom-svg');

    function bindClickKey(selector, handler) {
      var nodes = container.querySelectorAll(selector);
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].onclick = function (evt) {
          evt.stopPropagation();
          handler.call(this, evt);
        };
        nodes[i].onkeydown = function (evt) {
          if (evt.key === 'Enter' || evt.key === ' ') {
            evt.preventDefault();
            this.click();
          }
        };
      }
    }

    // Minimal replay / undo buttons
    var replayBtn = container.querySelector('[data-tr-replay]');
    if (replayBtn) replayBtn.onclick = function () { replayLastAction(state); rerender(); };
    var rewindBtn = container.querySelector('[data-tr-rewind]');
    if (rewindBtn) rewindBtn.onclick = function () { rewindLast(state); rerender(); };

    // Characters
    bindClickKey('[data-tr-character]', function () {
      handleCharacterClick(state, this.getAttribute('data-tr-character'));
      rerender();
    });

    // Window weather cycling
    bindClickKey('[data-tr-window]', function () {
      saveSnapshot(state);
      var idx = data.WEATHER_STATES.findIndex(function (w) { return w.id === state.weatherId; });
      state.weatherId = data.WEATHER_STATES[(idx + 1) % data.WEATHER_STATES.length].id;
      rerender();
    });

    // Clock popup
    bindClickKey('[data-tr-clock]', function () {
      state.openOverlay = 'clock';
      rerender();
    });

    // Globe spinning greeting (remains still until tapped/dragged, then slows down, stops, and shows a small speech bubble)
    var globeNode = container.querySelector('[data-tr-globe]');
    if (globeNode) {
      var globeDrag = null;
      var triggerGlobeSpin = function () {
        if (globeStopTimer) {
          clearTimeout(globeStopTimer);
          globeStopTimer = null;
        }
        var idx = data.GLOBE_GREETINGS.findIndex(function (g) { return g.id === state.globeGreetingId; });
        state.globeGreetingId = data.GLOBE_GREETINGS[(idx + 1) % data.GLOBE_GREETINGS.length].id;
        state.globeSpinning = true;
        state.globeBubbleOpen = false;
        rerender();
        globeStopTimer = setTimeout(function () {
          globeStopTimer = null;
          state.globeSpinning = false;
          state.globeBubbleOpen = true;
          rerender();
        }, 1050);
      };
      globeNode.addEventListener('pointerdown', function (evt) {
        evt.stopPropagation();
        globeDrag = { x: evt.clientX, y: evt.clientY, pointerId: evt.pointerId };
      });
      globeNode.addEventListener('pointerup', function (evt) {
        if (!globeDrag || globeDrag.pointerId !== evt.pointerId) return;
        globeDrag = null;
        triggerGlobeSpin();
      });
      globeNode.onkeydown = function (evt) {
        if (evt.key === 'Enter' || evt.key === ' ') {
          evt.preventDefault();
          triggerGlobeSpin();
        }
      };
    }

    // Tapping the small globe greeting bubble opens the greeting card with Read Aloud
    bindClickKey('[data-tr-globe-bubble]', function () {
      state.openOverlay = 'globe';
      rerender();
    });

    // Contextual "Put back" button inside tray corner
    bindClickKey('[data-tr-put-back]', function () {
      saveSnapshot(state);
      returnMaterialsHome(state);
      rerender();
    });

    // Plant & watering can
    bindClickKey('[data-tr-water]', function () {
      saveSnapshot(state);
      var idx = data.PLANT_STAGES.findIndex(function (p) { return p.id === state.plantStageId; });
      var nextIdx = (idx + 1) % data.PLANT_STAGES.length;
      state.plantStageId = data.PLANT_STAGES[nextIdx].id;
      persistPlantStage(state.plantStageId);
      state.wateringTick = (state.wateringTick || 0) + 1;
      state.lastAction = { type: 'water' };
      rerender();
      setTimeout(function () {
        if (state.wateringTick) { state.wateringTick = 0; rerender(); }
      }, 950);
    });
    bindClickKey('[data-tr-plant]', function () {
      state.wateringTick = (state.wateringTick || 0) + 1;
      rerender();
      setTimeout(function () {
        if (state.wateringTick) { state.wateringTick = 0; rerender(); }
      }, 800);
    });

    // Bookshelf books
    bindClickKey('[data-tr-book]', function () {
      state.openBookId = this.getAttribute('data-tr-book');
      state.openBookPage = 0;
      state.openOverlay = 'book';
      rerender();
    });

    // Artwork close-up
    bindClickKey('[data-tr-artwork]', function () {
      state.openArtworkId = this.getAttribute('data-tr-artwork');
      state.openOverlay = 'artwork';
      rerender();
    });

    // Student desk notebooks
    bindClickKey('[data-tr-notebook]', function () {
      var sid = this.getAttribute('data-tr-notebook');
      state.openNotebookStudent = sid;
      state.openNotebookPage = (state.students[sid] && typeof state.students[sid].notebookPage === 'number')
        ? state.students[sid].notebookPage
        : 0;
      state.openOverlay = 'notebook';
      rerender();
    });

    // Hidden desk apple worm
    bindClickKey('[data-tr-apple]', function () {
      state.wormOpen = !state.wormOpen;
      if (state.wormOpen) {
        state.wormMsgIdx = (state.wormMsgIdx || 0) + 1;
        state.lastAction = { type: 'worm' };
      }
      rerender();
    });

    // Picture Journal
    bindClickKey('[data-tr-journal]', function () {
      state.openOverlay = 'journal';
      rerender();
    });

    // Whiteboard tray markers/eraser
    bindClickKey('[data-tr-tool]', function () {
      var tid = this.getAttribute('data-tr-tool');
      state.activeTool = state.activeTool === tid ? '' : tid;
      state.boardToolbarOpen = Boolean(state.activeTool);
      clearBubbles(state);
      rerender();
    });

    // Living shapes tap to replay animation cleanly in place
    bindClickKey('[data-tr-live]', function () {
      var lid = this.getAttribute('data-tr-live');
      for (var i = 0; i < (state.livingShapes || []).length; i++) {
        if (state.livingShapes[i].id === lid) {
          state.livingShapes[i].tick = (state.livingShapes[i].tick || 0) + 1;
          state.livingShapes[i].activeAnim = true;
        }
      }
      var inner = this.querySelector('.tr-live-inner');
      if (inner) {
        inner.classList.remove('is-magic-active');
        void inner.getBoundingClientRect();
        inner.classList.add('is-magic-active');
      }
    });

    // Tap-to-place drop zones (non-overlapping slots + contextual student reaction)
    bindClickKey('[data-tr-zone]', function () {
      var zid = this.getAttribute('data-tr-zone');
      var zone = getById(data.DROP_ZONES, zid);
      var mat = state.selectedMaterialId ? getById(state.materials, state.selectedMaterialId) : null;
      if (zone && mat && isZoneAllowedForMaterial(zone, mat)) {
        saveSnapshot(state);
        if (zone.returnHome) {
          mat.x = typeof mat.homeX === 'number' ? mat.homeX : zone.x + zone.w / 2;
          mat.y = typeof mat.homeY === 'number' ? mat.homeY : zone.snapY;
          mat.rot = typeof mat.homeRot === 'number' ? mat.homeRot : 0;
        } else {
          var slot = getNextFreeSlot(state, zone, mat.id);
          mat.x = slot.x;
          mat.y = slot.y;
          mat.rot = 0;
          if (zone.studentId) reactStudentToMaterial(state, zone.studentId, mat);
        }
        state.selectedMaterialId = '';
        state.draggingMaterialId = '';
        rerender();
      }
    });

    // ---- Contextual Whiteboard Toolbar Controls ----
    var wbTools = container.querySelectorAll('[data-wb-tool]');
    for (var wt = 0; wt < wbTools.length; wt++) {
      wbTools[wt].onclick = function () {
        state.activeTool = this.getAttribute('data-wb-tool');
        rerender();
      };
    }
    var wbShapes = container.querySelectorAll('[data-wb-shape]');
    for (var ws = 0; ws < wbShapes.length; ws++) {
      wbShapes[ws].onclick = function () {
        saveSnapshot(state);
        var shId = this.getAttribute('data-wb-shape');
        var count = (state.livingShapes || []).length;
        state.livingShapes.push({
          id: 'live-' + Date.now() + '-' + count,
          shapeId: shId,
          x: 420 + (count * 66) % 340,
          y: 158 + ((count % 2) * 52),
          tick: 1,
          activeAnim: true
        });
        if (state.livingShapes.length > 8) state.livingShapes.shift();
        rerender();
      };
    }
    var wbTokens = container.querySelectorAll('[data-wb-token]');
    for (var wk = 0; wk < wbTokens.length; wk++) {
      wbTokens[wk].onclick = function () {
        saveSnapshot(state);
        var txt = this.getAttribute('data-wb-token');
        var color = getMarkerColor(state.activeTool) || INK;
        var count = (state.boardTokens || []).length;
        state.boardTokens.push({
          text: txt,
          color: color,
          x: 410 + (count * 58) % 380,
          y: 232 - ((count % 2) * 44)
        });
        if (state.boardTokens.length > 10) state.boardTokens.shift();
        rerender();
      };
    }
    var wbActions = container.querySelectorAll('[data-wb-action]');
    for (var wa = 0; wa < wbActions.length; wa++) {
      wbActions[wa].onclick = function () {
        var act = this.getAttribute('data-wb-action');
        if (act === 'clear') {
          saveSnapshot(state);
          state.strokes = [];
          state.boardTokens = [];
          state.livingShapes = [];
        } else if (act === 'magic') {
          state.magicTick = (state.magicTick || 0) + 1;
          var shapes = state.livingShapes || [];
          for (var i = 0; i < shapes.length; i++) {
            shapes[i].tick = (shapes[i].tick || 0) + 1;
            shapes[i].activeAnim = true;
          }
          if (svg) {
            var inners = svg.querySelectorAll('.tr-live-inner');
            for (var j = 0; j < inners.length; j++) {
              inners[j].classList.remove('is-magic-active');
              void inners[j].getBoundingClientRect();
              inners[j].classList.add('is-magic-active');
            }
          }
          return;
        } else if (act === 'demo') {
          saveSnapshot(state);
          demonstrateAtBoard(state);
        } else if (act === 'close') {
          state.boardToolbarOpen = false;
          state.activeTool = '';
        }
        rerender();
      };
    }

    // ---- Modal Overlay Controls ----
    var closeBtns = container.querySelectorAll('[data-modal-close]');
    for (var cb = 0; cb < closeBtns.length; cb++) {
      closeBtns[cb].onclick = function () { state.openOverlay = ''; rerender(); };
    }
    var clockBtns = container.querySelectorAll('[data-clock-time]');
    for (var ck = 0; ck < clockBtns.length; ck++) {
      clockBtns[ck].onclick = function () {
        saveSnapshot(state);
        state.timeId = this.getAttribute('data-clock-time');
        rerender();
      };
    }
    // Drag clock hands in big clock modal (rotates in-place during drag so pointer capture stays active!)
    var bigClock = container.querySelector('#tr-big-clock-svg');
    if (bigClock) {
      var draggingClock = false;
      var hourHand = bigClock.querySelector('#tr-clock-hour-hand');
      var minHand = bigClock.querySelector('#tr-clock-min-hand');
      var titleEl = container.querySelector('.tr-modal-clock .tr-modal-title');
      var applyClockFromPointer = function (evt) {
        var rect = bigClock.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var deg = (Math.atan2(evt.clientY - cy, evt.clientX - cx) * 180) / Math.PI + 90;
        if (deg < 0) deg += 360;
        var targetTime = 'morning';
        if (deg >= 330 || deg < 45) targetTime = 'midday';
        else if (deg >= 45 && deg < 95) targetTime = 'afternoon';
        else if (deg >= 95 && deg < 195) targetTime = 'end-of-day';
        var tObj = getById(data.TIME_STATES, targetTime);
        state.timeId = targetTime;
        if (hourHand && tObj) hourHand.setAttribute('transform', 'rotate(' + tObj.hourAngle + ' 120 120)');
        if (minHand) minHand.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ' 120 120)');
        if (titleEl && tObj) titleEl.textContent = tObj.label + ' · ' + tObj.displayTime;
      };
      bigClock.addEventListener('pointerdown', function (evt) {
        draggingClock = true;
        saveSnapshot(state);
        applyClockFromPointer(evt);
        try { this.setPointerCapture(evt.pointerId); } catch (_e) {}
      });
      bigClock.addEventListener('pointermove', function (evt) {
        if (draggingClock) applyClockFromPointer(evt);
      });
      var stopClockDrag = function () {
        if (!draggingClock) return;
        draggingClock = false;
        rerender();
      };
      bigClock.addEventListener('pointerup', stopClockDrag);
      bigClock.addEventListener('pointercancel', stopClockDrag);
    }

    var globeSpinBtn = container.querySelector('[data-globe-spin]');
    if (globeSpinBtn) {
      globeSpinBtn.onclick = function () {
        var idx = data.GLOBE_GREETINGS.findIndex(function (g) { return g.id === state.globeGreetingId; });
        state.globeGreetingId = data.GLOBE_GREETINGS[(idx + 1) % data.GLOBE_GREETINGS.length].id;
        state.globeSpinning = true;
        rerender();
        if (globeStopTimer) clearTimeout(globeStopTimer);
        globeStopTimer = setTimeout(function () {
          globeStopTimer = null;
          state.globeSpinning = false;
          rerender();
        }, 1050);
      };
    }
    var globeSpeakBtn = container.querySelector('[data-globe-speak]');
    if (globeSpeakBtn) {
      globeSpeakBtn.onclick = function () {
        var g = getById(data.GLOBE_GREETINGS, this.getAttribute('data-globe-speak'));
        try {
          if (g && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            var u = new SpeechSynthesisUtterance(g.greeting);
            u.lang = g.lang;
            u.rate = 0.9;
            window.speechSynthesis.speak(u);
          }
        } catch (_e) {}
      };
    }

    var bookPrev = container.querySelector('[data-book-prev]');
    var bookNext = container.querySelector('[data-book-next]');
    if (bookPrev) bookPrev.onclick = function () { state.openBookPage = Math.max(0, (state.openBookPage || 0) - 1); rerender(); };
    if (bookNext) bookNext.onclick = function () { state.openBookPage = (state.openBookPage || 0) + 1; rerender(); };

    var artPrev = container.querySelector('[data-art-prev]');
    var artNext = container.querySelector('[data-art-next]');
    var artList = state.artwork || data.ARTWORK_ITEMS;
    if (artPrev) artPrev.onclick = function () {
      var i = artList.findIndex(function (a) { return a.id === state.openArtworkId; });
      state.openArtworkId = artList[(i - 1 + artList.length) % artList.length].id;
      rerender();
    };
    if (artNext) artNext.onclick = function () {
      var i = artList.findIndex(function (a) { return a.id === state.openArtworkId; });
      state.openArtworkId = artList[(i + 1) % artList.length].id;
      rerender();
    };

    var nbPrev = container.querySelector('[data-nb-prev]');
    var nbNext = container.querySelector('[data-nb-next]');
    if (nbPrev) nbPrev.onclick = function () {
      var n = data.NOTEBOOK_STATES.length;
      state.openNotebookPage = ((state.openNotebookPage || 0) - 1 + n) % n;
      rerender();
    };
    if (nbNext) nbNext.onclick = function () {
      var n = data.NOTEBOOK_STATES.length;
      state.openNotebookPage = ((state.openNotebookPage || 0) + 1) % n;
      rerender();
    };

    var jPrev = container.querySelector('[data-journal-prev]');
    var jNext = container.querySelector('[data-journal-next]');
    if (jPrev) jPrev.onclick = function () { state.openJournalPage = Math.max(0, (state.openJournalPage || 0) - 1); rerender(); };
    if (jNext) jNext.onclick = function () { state.openJournalPage = Math.min(data.SAMPLE_JOURNAL_PAGES.length - 1, (state.openJournalPage || 0) + 1); rerender(); };

    if (!svg) return;

    // ---- Drag OR Tap-to-Select Learning Materials ----
    var dragState = null;
    var dragNodes = svg.querySelectorAll('[data-tr-drag]');
    for (var d = 0; d < dragNodes.length; d++) {
      dragNodes[d].addEventListener('pointerdown', function (evt) {
        evt.stopPropagation();
        var mid = this.getAttribute('data-tr-drag');
        var mat = getById(state.materials, mid);
        if (!mat) return;
        var pt = getSvgPoint(svg, evt.clientX, evt.clientY);
        dragState = {
          mat: mat,
          el: this,
          pointerId: evt.pointerId,
          startX: pt.x,
          startY: pt.y,
          offsetX: mat.x - pt.x,
          offsetY: mat.y - pt.y,
          moved: false
        };
        this.classList.add('is-dragging');
        if (this.parentNode) this.parentNode.appendChild(this);
        try { this.setPointerCapture(evt.pointerId); } catch (_e) {}
      });

      dragNodes[d].addEventListener('pointermove', function (evt) {
        if (!dragState || dragState.pointerId !== evt.pointerId || dragState.el !== this) return;
        evt.stopPropagation();
        var pt = getSvgPoint(svg, evt.clientX, evt.clientY);
        if (!dragState.moved && Math.hypot(pt.x - dragState.startX, pt.y - dragState.startY) > 6) {
          dragState.moved = true;
          state.draggingMaterialId = dragState.mat.id;
          var dzGroup = svg.querySelector('#tr-drop-zones');
          if (dzGroup) {
            var dzMarkup = '';
            for (var dzi = 0; dzi < data.DROP_ZONES.length; dzi++) {
              var zItem = data.DROP_ZONES[dzi];
              if (!isZoneAllowedForMaterial(zItem, dragState.mat)) continue;
              dzMarkup +=
                '<rect class="tr-drop-zone" data-tr-zone="' + esc(zItem.id) + '" x="' + zItem.x + '" y="' + zItem.y + '" width="' + zItem.w + '" height="' + zItem.h + '" rx="14" fill="#FFE58F" fill-opacity="0.26" stroke="#E0A948" stroke-width="2.4" pointer-events="none"/>';
            }
            dzGroup.innerHTML = dzMarkup;
          }
        }
        dragState.mat.x = clamp(pt.x + dragState.offsetX, 34, 1086);
        dragState.mat.y = clamp(pt.y + dragState.offsetY, 44, 600);
        var rot = dragState.mat.rot ? ' rotate(' + dragState.mat.rot + ')' : '';
        this.setAttribute('transform', 'translate(' + dragState.mat.x.toFixed(1) + ',' + dragState.mat.y.toFixed(1) + ')' + rot);
      });

      var endDrag = function (evt) {
        if (!dragState || dragState.pointerId !== evt.pointerId || dragState.el !== this) return;
        this.classList.remove('is-dragging');
        try { this.releasePointerCapture(evt.pointerId); } catch (_e) {}
        var mat = dragState.mat;
        if (!dragState.moved) {
          state.selectedMaterialId = state.selectedMaterialId === mat.id ? '' : mat.id;
          state.draggingMaterialId = '';
          dragState = null;
          rerender();
        } else {
          saveSnapshot(state);
          // Snap onto nearest valid non-overlapping surface slot if dropped over a drop zone
          var matchedZone = null;
          for (var zIdx = 0; zIdx < data.DROP_ZONES.length; zIdx++) {
            var z = data.DROP_ZONES[zIdx];
            if (!isZoneAllowedForMaterial(z, mat)) continue;
            if (mat.x >= z.x - 16 && mat.x <= z.x + z.w + 16 && mat.y >= z.y - 24 && mat.y <= z.y + z.h + 24) {
              matchedZone = z;
              break;
            }
          }
          if (matchedZone) {
            if (matchedZone.returnHome) {
              mat.x = typeof mat.homeX === 'number' ? mat.homeX : matchedZone.x + matchedZone.w / 2;
              mat.y = typeof mat.homeY === 'number' ? mat.homeY : matchedZone.snapY;
              mat.rot = typeof mat.homeRot === 'number' ? mat.homeRot : 0;
            } else {
              var slot = getNextFreeSlot(state, matchedZone, mat.id);
              mat.x = slot.x;
              mat.y = slot.y;
              mat.rot = 0;
              if (matchedZone.studentId) reactStudentToMaterial(state, matchedZone.studentId, mat);
            }
          }
          state.selectedMaterialId = '';
          state.draggingMaterialId = '';
          dragState = null;
          rerender();
        }
      };
      dragNodes[d].addEventListener('pointerup', endDrag);
      dragNodes[d].addEventListener('pointercancel', endDrag);
    }

    // ---- Direct Whiteboard Drawing & Erasing ----
    var boardSurface = svg.querySelector('#tr-board-surface');
    var strokesGroup = svg.querySelector('#tr-board-strokes');
    var tokensGroup = svg.querySelector('#tr-board-tokens');
    var liveGroup = svg.querySelector('#tr-board-living');
    var drawState = null;

    function rebuildStrokesDom() {
      if (!strokesGroup) return;
      strokesGroup.innerHTML = (state.strokes || []).map(renderStrokePath).join('');
    }

    function eraseNear(pt) {
      var strokeThrSq = 30 * 30;
      var itemThrSq = 34 * 34;
      var keptStrokes = [];
      var strokesChanged = false;
      for (var i = 0; i < state.strokes.length; i++) {
        var st = state.strokes[i];
        var hit = false;
        for (var j = 0; j < st.points.length; j++) {
          var dx = st.points[j][0] - pt.x;
          var dy = st.points[j][1] - pt.y;
          if (dx * dx + dy * dy <= strokeThrSq) { hit = true; break; }
        }
        if (hit) strokesChanged = true;
        else keptStrokes.push(st);
      }
      if (strokesChanged) { state.strokes = keptStrokes; rebuildStrokesDom(); }

      var keptShapes = (state.livingShapes || []).filter(function (sh) {
        return Math.hypot(sh.x - pt.x, sh.y - pt.y) > 34;
      });
      if (keptShapes.length !== (state.livingShapes || []).length) {
        state.livingShapes = keptShapes;
        if (liveGroup) liveGroup.innerHTML = keptShapes.map(renderLivingShapeSvg).join('');
      }

      var keptTokens = (state.boardTokens || []).filter(function (tok) {
        var tx = tok.x - pt.x;
        var ty = (tok.y - 14) - pt.y;
        return tx * tx + ty * ty > itemThrSq;
      });
      if (keptTokens.length !== (state.boardTokens || []).length) {
        state.boardTokens = keptTokens;
        if (tokensGroup) {
          tokensGroup.innerHTML = keptTokens.map(function (tok) {
            return '<text x="' + tok.x + '" y="' + tok.y + '" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="38" font-weight="700" fill="' + esc(tok.color || INK) + '">' + esc(tok.text) + '</text>';
          }).join('');
        }
      }
    }

    if (boardSurface) {
      boardSurface.addEventListener('pointerdown', function (evt) {
        evt.stopPropagation();
        if (!state.activeTool) {
          state.boardToolbarOpen = !state.boardToolbarOpen;
          if (state.boardToolbarOpen && !state.activeTool) state.activeTool = 'marker-blue';
          rerender();
          return;
        }
        var pt = getSvgPoint(svg, evt.clientX, evt.clientY);
        if (!isInsideBoard(pt)) return;
        saveSnapshot(state);
        if (state.activeTool === 'eraser') {
          drawState = { mode: 'erase', pointerId: evt.pointerId };
          eraseNear(pt);
          try { this.setPointerCapture(evt.pointerId); } catch (_e) {}
          return;
        }
        var color = getMarkerColor(state.activeTool) || '#4D88B8';
        var stroke = { color: color, width: 5, points: [[pt.x, pt.y], [pt.x + 0.5, pt.y + 0.5]] };
        state.strokes.push(stroke);
        drawState = { mode: 'draw', pointerId: evt.pointerId, stroke: stroke };
        rebuildStrokesDom();
        try { this.setPointerCapture(evt.pointerId); } catch (_e) {}
      });

      boardSurface.addEventListener('pointermove', function (evt) {
        if (!drawState || drawState.pointerId !== evt.pointerId) return;
        evt.stopPropagation();
        var pt = getSvgPoint(svg, evt.clientX, evt.clientY);
        pt.x = clamp(pt.x, BOARD.x + 6, BOARD.x + BOARD.w - 6);
        pt.y = clamp(pt.y, BOARD.y + 6, BOARD.y + BOARD.h - 6);
        if (drawState.mode === 'erase') { eraseNear(pt); return; }
        if (drawState.mode === 'draw' && drawState.stroke) {
          var pts = drawState.stroke.points;
          var last = pts[pts.length - 1];
          if ((pt.x - last[0]) * (pt.x - last[0]) + (pt.y - last[1]) * (pt.y - last[1]) >= 6) {
            pts.push([pt.x, pt.y]);
            rebuildStrokesDom();
          }
        }
      });

      var endDraw = function (evt) {
        if (!drawState || drawState.pointerId !== evt.pointerId) return;
        try { this.releasePointerCapture(evt.pointerId); } catch (_e) {}
        drawState = null;
      };
      boardSurface.addEventListener('pointerup', endDraw);
      boardSurface.addEventListener('pointercancel', endDraw);
    }
  }

  global.KIDVENTURE_TEACHER_ROOM = {
    EXPRESSIONS: (getData() && getData().EXPRESSIONS) || [],
    POSES: (getData() && getData().POSES) || [],
    STUDENTS: STUDENTS,
    BOARD: BOARD,
    createRoomState: createRoomState,
    saveSnapshot: saveSnapshot,
    rewindLast: rewindLast,
    replayLastAction: replayLastAction,
    setStudentPose: setStudentPose,
    setStudentExpression: setStudentExpression,
    setCharacterState: setCharacterState,
    approachStudent: approachStudent,
    turnStudentToward: turnStudentToward,
    raiseHand: raiseHand,
    pointToNotebook: pointToNotebook,
    exchangeMaterial: exchangeMaterial,
    studentsWorkTogether: studentsWorkTogether,
    demonstrateAtBoard: demonstrateAtBoard,
    attemptIndependently: attemptIndependently,
    applyClassroomEvent: applyClassroomEvent,
    returnMaterialsHome: returnMaterialsHome,
    reactStudentToMaterial: reactStudentToMaterial,
    teacherPointToMaterials: teacherPointToMaterials,
    addArtwork: addArtwork,
    handleCharacterClick: handleCharacterClick,
    renderEntranceSvg: renderEntranceSvg,
    renderClassroomSvg: renderClassroomSvg,
    renderFullRoomHtml: renderFullRoomHtml,
    mountClassroomInteractions: mountClassroomInteractions
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 5: Scenario 1: Help Adam Learn
// ---------------------------------------------------------------------
// Kidventure Career Quest — Teacher Scenario 1: Help Adam Learn
// Shared state, age adaptations, two-basket sharing manipulative, visual action executor,
// local child-safe reasoning, picture journal builder, and speech helpers.
// Reuses the existing Room 2B classroom and Ms. Hannah's exact SVG without regenerating assets.

(function (global) {
  var INK = '#514168';

  var ALLOWED_VISUAL_ACTIONS = [
    'teacher_to_board',
    'teacher_to_adam',
    'teacher_point_materials',
    'adam_raise_hand',
    'adam_confused',
    'adam_curious',
    'adam_relieved',
    'adam_proud',
    'adam_thinking',
    'adam_calm',
    'adam_look_teacher',
    'adam_look_notebook',
    'adam_attempt',
    'place_apples_on_adam_desk',
    'place_blocks_on_adam_desk',
    'draw_baskets_on_board',
    'open_adam_notebook',
    'open_whiteboard',
    'show_delayed_pencils',
    'animate_board_shape',
    'setup_pretend_game',
    'highlight_materials'
  ];

  var AGE_CONFIGS = {
    '6-8': {
      id: '6-8',
      label: 'Ages 6–8',
      openingTotal: 6,
      openingGroups: 2,
      openingBasketCounts: [4, 2],
      openingItemLabel: 'apples',
      delayedTotal: 8,
      delayedGroups: 2,
      delayedPerGroup: 4,
      delayedItemLabel: 'pencils',
      delayedPrompt: 'Now Adam has 8 pencils to share between 2 students.',
      notebookCaption: '6 apples, 2 baskets: 4 here, 2 there.',
      choices: [
        { id: 'give-answer', label: 'Give Adam the answer', icon: 'check' },
        { id: 'use-objects', label: 'Explain using objects', icon: 'apple' },
        { id: 'repeat', label: 'Repeat the explanation', icon: 'board' },
        { id: 'ask-adam', label: 'Ask what he does not understand', icon: 'listen' }
      ],
      showChoicesAtOnce: 4
    },
    '9-10': {
      id: '9-10',
      label: 'Ages 9–10',
      openingTotal: 6,
      openingGroups: 2,
      openingBasketCounts: [4, 2],
      openingItemLabel: 'apples',
      delayedTotal: 9,
      delayedGroups: 3,
      delayedPerGroup: 3,
      delayedItemLabel: 'pencils',
      delayedPrompt: 'Now Adam has 9 pencils to share equally among 3 students.',
      notebookCaption: '6 apples in 2 baskets: 4 in one, 2 in the other.',
      choices: [
        { id: 'give-answer', label: 'Give Adam the answer', icon: 'check' },
        { id: 'use-objects', label: 'Explain using objects', icon: 'apple' },
        { id: 'repeat', label: 'Repeat the explanation', icon: 'board' },
        { id: 'ask-adam', label: 'Ask what he does not understand', icon: 'listen' }
      ],
      showChoicesAtOnce: 4
    },
    '11-12': {
      id: '11-12',
      label: 'Ages 11–12',
      openingTotal: 6,
      openingGroups: 2,
      openingBasketCounts: [4, 2],
      openingItemLabel: 'apples',
      delayedTotal: 12,
      delayedGroups: 3,
      delayedPerGroup: 4,
      delayedItemLabel: 'pencils',
      delayedPrompt: 'Now Adam has 12 pencils to share equally among 3 students.',
      notebookCaption: '6 apples, 2 baskets: Adam wrote 4 and 2.',
      choices: [
        { id: 'give-answer', label: 'Give Adam the answer', icon: 'check' },
        { id: 'use-objects', label: 'Explain using objects', icon: 'apple' },
        { id: 'repeat', label: 'Repeat the explanation', icon: 'board' },
        { id: 'ask-adam', label: 'Ask what he does not understand', icon: 'listen' }
      ],
      showChoicesAtOnce: 4
    }
  };

  var HINT_LADDER = {
    0: { level: 0, label: 'Explore', text: '' },
    1: { level: 1, label: 'Observation', text: 'Look at Adam and his notebook. What do his two baskets look like?' },
    2: { level: 2, label: 'Guiding question', text: 'Adam can count to 6. What does he still need to understand about the two baskets?' },
    3: { level: 3, label: 'Focused suggestion', text: 'Objects like apples or counting blocks can help someone see equal groups.' },
    4: { level: 4, label: 'Compare approaches', text: 'Compare giving Adam the answer with letting him move apples into two baskets.' },
    5: { level: 5, label: 'One small step', text: 'Try putting one apple in basket A and one in basket B. Then let Adam place the rest.' }
  };

  function getAgeConfig(ageGroup) {
    return AGE_CONFIGS[ageGroup] || AGE_CONFIGS['6-8'];
  }

  function createAdamScenarioState(ageGroup, options) {
    var opts = options || {};
    var cfg = getAgeConfig(ageGroup);
    return {
      scenarioId: 'teacher-help-adam',
      title: 'Help Adam Learn',
      ageGroup: cfg.id,
      evalMode: Boolean(opts.evalMode),
      phase: 'opening',
      openingStep: 0, // 0: Ms. Hannah speaks, 1: Adam raises hand
      // Separate learning state variables (task completion != understanding!)
      adamTaskComplete: false,
      adamUnderstanding: 0, // 0 none, 1 heard clue, 2 practiced sharing, 3 independent
      adamConfidence: 0, // 0 low, 1 unsure, 2 growing, 3 confident
      adamNeedsHelp: true,
      adamPracticedIndependently: false,
      approachesTried: [],
      observationsMade: [],
      hintLevel: 0,
      turnCount: 0,
      mentorLine: "Today we're learning how to share things equally.",
      adamLine: '',
      lastSpeaker: 'mentor',
      honestyNote: '',
      clarificationQuestion: '',
      // Interactive baskets manipulative state (starts unequal: 4 and 2)
      basketsActive: false,
      basketsMode: 'apples', // 'apples' | 'blocks' | 'game'
      baskets: [
        cfg.openingBasketCounts[0],
        cfg.openingBasketCounts[1]
      ],
      selectedBasketSource: -1,
      basketsFeedback: '',
      basketsSolvedOnce: false,
      // Delayed task state
      delayedOutcome: '', // '' | 'struggled' | 'partial' | 'understood'
      delayedRetried: false,
      // Voice/typed idea panel state (transient, never persisted!)
      ideaPanelOpen: false,
      ideaDraft: '',
      ideaBusy: false,
      ideaError: '',
      // Picture journal moments (derived strictly from factual events; zero raw text!)
      journalMoments: [
        {
          id: 'meet-adam',
          period: 'Start',
          title: 'Meeting Adam',
          caption: 'Ms. Hannah began a lesson on equal sharing and Adam raised his hand.',
          scene: 'opening'
        }
      ],
      // Action trace for adult reviewer inspection
      lastActionsExecuted: [],
      lastAiResult: null
    };
  }

  function addUnique(arr, val) {
    if (!arr || !val) return;
    if (arr.indexOf(val) === -1) arr.push(val);
  }

  function addJournalMoment(st, moment) {
    if (!st || !moment || !moment.id) return;
    for (var i = 0; i < st.journalMoments.length; i++) {
      if (st.journalMoments[i].id === moment.id) return;
    }
    st.journalMoments.push(moment);
  }

  function recordObservation(st, obsId) {
    if (!st || !obsId) return false;
    var before = st.observationsMade.length;
    addUnique(st.observationsMade, obsId);
    if (obsId === 'notebook' || obsId === 'adam') {
      addJournalMoment(st, {
        id: 'discover-difficulty',
        period: 'Investigate',
        title: 'Found Adam\'s Difficulty',
        caption: 'You checked Adam\'s notebook: 4 apples in one basket and 2 in the other.',
        scene: 'notebook'
      });
    }
    if (st.phase === 'investigate' && st.observationsMade.length >= 1) {
      return st.observationsMade.length !== before;
    }
    return false;
  }

  function buildAdamNotebookSvg(counts) {
    var left = (counts && typeof counts[0] === 'number') ? counts[0] : 4;
    var right = (counts && typeof counts[1] === 'number') ? counts[1] : 2;
    function drawApples(n, baseX) {
      var out = '';
      for (var i = 0; i < n; i++) {
        var col = i % 3;
        var row = Math.floor(i / 3);
        var ax = baseX + col * 24;
        var ay = 88 - row * 24;
        out +=
          '<circle cx="' + ax + '" cy="' + ay + '" r="10.5" fill="#E97A7A" stroke="' + INK + '" stroke-width="2"/>' +
          '<ellipse cx="' + (ax + 4) + '" cy="' + (ay - 10) + '" rx="4" ry="2.5" fill="#89C9A9" stroke="' + INK + '" stroke-width="1.4" transform="rotate(-18 ' + (ax + 4) + ' ' + (ay - 10) + ')"/>';
      }
      return out;
    }
    return (
      '<rect x="0" y="0" width="260" height="170" rx="14" fill="#FFFDF8"/>' +
      '<line x1="130" y1="14" x2="130" y2="156" stroke="#C8B6E2" stroke-width="2"/>' +
      '<text x="65" y="28" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="' + INK + '">Basket 1 (' + left + ')</text>' +
      '<text x="195" y="28" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="' + INK + '">Basket 2 (' + right + ')</text>' +
      drawApples(left, 41) +
      drawApples(right, 171) +
      '<path d="M22 102 H108 L98 144 H32 Z" fill="#F2DEC6" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<line x1="36" y1="116" x2="94" y2="116" stroke="#D2AC84" stroke-width="2"/>' +
      '<line x1="40" y1="130" x2="90" y2="130" stroke="#D2AC84" stroke-width="2"/>' +
      '<path d="M152 102 H238 L228 144 H162 Z" fill="#F2DEC6" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<line x1="166" y1="116" x2="224" y2="116" stroke="#D2AC84" stroke-width="2"/>' +
      '<line x1="170" y1="130" x2="220" y2="130" stroke="#D2AC84" stroke-width="2"/>' +
      '<text x="130" y="162" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="#7B6B91">' + (left === right ? 'Equal groups!' : 'Not equal yet (6 total)') + '</text>'
    );
  }

  function buildDelayedPencilsSvg(cfg, solved) {
    var groups = cfg.delayedGroups;
    var total = cfg.delayedTotal;
    var per = cfg.delayedPerGroup;
    var out = '<rect x="0" y="0" width="280" height="150" rx="14" fill="#FFFDF8"/>';
    if (solved) {
      var colW = 240 / groups;
      for (var g = 0; g < groups; g++) {
        var gx = 20 + g * colW;
        out += '<rect x="' + (gx + 6) + '" y="28" width="' + (colW - 12) + '" height="96" rx="12" fill="#E8F6EE" stroke="' + INK + '" stroke-width="2.2"/>';
        out += '<text x="' + (gx + colW / 2) + '" y="48" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="11.5" font-weight="700" fill="' + INK + '">Student ' + (g + 1) + '</text>';
        for (var p = 0; p < per; p++) {
          var px = gx + 18 + p * Math.min(18, (colW - 36) / Math.max(1, per));
          out += '<rect x="' + px + '" y="62" width="8" height="44" rx="3" fill="#F7C97E" stroke="' + INK + '" stroke-width="1.6"/>';
        }
        out += '<text x="' + (gx + colW / 2) + '" y="118" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="#2E7D5B">' + per + '</text>';
      }
      out += '<text x="140" y="140" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="#2E7D5B">' + total + ' pencils shared equally!</text>';
    } else {
      // Adam groups them unevenly because he hasn't understood equal sharing yet
      var wrongCounts = groups === 2 ? [total - 2, 2] : [total - 4, 3, 1];
      var wCol = 240 / groups;
      for (var wg = 0; wg < groups; wg++) {
        var wgx = 20 + wg * wCol;
        out += '<rect x="' + (wgx + 6) + '" y="28" width="' + (wCol - 12) + '" height="96" rx="12" fill="#FFF3EB" stroke="' + INK + '" stroke-width="2.2"/>';
        out += '<text x="' + (wgx + wCol / 2) + '" y="48" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="11.5" font-weight="700" fill="' + INK + '">Student ' + (wg + 1) + '</text>';
        for (var wp = 0; wp < wrongCounts[wg]; wp++) {
          var wpx = wgx + 14 + (wp % 4) * 14;
          var wpy = 62 + Math.floor(wp / 4) * 26;
          out += '<rect x="' + wpx + '" y="' + wpy + '" width="8" height="22" rx="3" fill="#F7C97E" stroke="' + INK + '" stroke-width="1.6"/>';
        }
        out += '<text x="' + (wgx + wCol / 2) + '" y="118" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="#B25A48">' + wrongCounts[wg] + '</text>';
      }
      out += '<text x="140" y="140" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="#8A4A3A">Unequal groups (' + wrongCounts.join(', ') + ')</text>';
    }
    return out;
  }

  function buildJournalSceneSvg(sceneKey, cfg) {
    if (sceneKey === 'notebook') {
      return buildAdamNotebookSvg(cfg ? cfg.openingBasketCounts : [4, 2]);
    }
    if (sceneKey === 'equal-baskets') {
      return buildAdamNotebookSvg([3, 3]);
    }
    if (sceneKey === 'delayed-solved') {
      return buildDelayedPencilsSvg(cfg || AGE_CONFIGS['6-8'], true);
    }
    if (sceneKey === 'delayed-struggle') {
      return buildDelayedPencilsSvg(cfg || AGE_CONFIGS['6-8'], false);
    }
    if (sceneKey === 'board') {
      return (
        '<rect x="0" y="0" width="260" height="150" rx="14" fill="#FFFFFF" stroke="#89C9A9" stroke-width="5"/>' +
        '<path d="M36 90 H108 L98 122 H46 Z" fill="#F2DEC6" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<path d="M152 90 H224 L214 122 H162 Z" fill="#F2DEC6" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="56" cy="76" r="9" fill="#E97A7A"/><circle cx="74" cy="76" r="9" fill="#E97A7A"/><circle cx="92" cy="76" r="9" fill="#E97A7A"/>' +
        '<circle cx="172" cy="76" r="9" fill="#E97A7A"/><circle cx="190" cy="76" r="9" fill="#E97A7A"/><circle cx="208" cy="76" r="9" fill="#E97A7A"/>'
      );
    }
    return (
      '<rect x="0" y="0" width="260" height="150" rx="14" fill="#FFF8E8"/>' +
      '<rect x="28" y="24" width="204" height="72" rx="10" fill="#FFFFFF" stroke="#89C9A9" stroke-width="4"/>' +
      '<text x="130" y="66" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="' + INK + '">Room 2B</text>' +
      '<rect x="0" y="114" width="260" height="36" fill="#EBD0B3"/>'
    );
  }

  // ---- Safe Validated Visual Action Executor on Existing Room 2B ----
  function executeVisualActions(roomState, scenarioState, actions) {
    if (!roomState || !scenarioState || !Array.isArray(actions)) return [];
    var TR = global.KIDVENTURE_TEACHER_ROOM;
    var executed = [];
    var cfg = getAgeConfig(scenarioState.ageGroup);

    // Sync Adam's notebook art inside Room 2B to always reflect his current baskets
    roomState.scenarioNotebook = {
      studentId: 'adam',
      title: "Adam's Notebook · 6 Apples",
      caption: cfg.notebookCaption,
      svg: buildAdamNotebookSvg(scenarioState.baskets)
    };

    for (var i = 0; i < actions.length; i++) {
      var act = actions[i];
      if (ALLOWED_VISUAL_ACTIONS.indexOf(act) === -1) continue;
      executed.push(act);

      if (act === 'teacher_to_board') {
        roomState.teacher.x = 222;
        roomState.teacher.pose = 'pointing';
        roomState.teacher.expression = 'friendly';
      } else if (act === 'teacher_to_adam') {
        roomState.teacher.x = 276;
        roomState.teacher.pose = 'listening';
        roomState.teacher.expression = 'friendly';
      } else if (act === 'teacher_point_materials') {
        if (TR && TR.teacherPointToMaterials) {
          TR.teacherPointToMaterials(roomState);
        } else {
          roomState.teacher.x = 164;
          roomState.teacher.pose = 'pointing';
          roomState.teacher.expression = 'friendly';
        }
      } else if (act === 'adam_raise_hand') {
        roomState.students.adam.pose = 'raising-hand';
        roomState.students.adam.expression = 'confused';
        roomState.students.adam.thought = 'question';
      } else if (act === 'adam_confused') {
        roomState.students.adam.pose = 'thinking';
        roomState.students.adam.expression = 'confused';
        roomState.students.adam.thought = 'question';
      } else if (act === 'adam_curious') {
        roomState.students.adam.pose = 'looking-up';
        roomState.students.adam.expression = 'curious';
        roomState.students.adam.thought = 'lightbulb';
      } else if (act === 'adam_relieved') {
        roomState.students.adam.pose = 'sitting';
        roomState.students.adam.expression = 'relieved';
        roomState.students.adam.thought = '';
      } else if (act === 'adam_proud') {
        roomState.students.adam.pose = 'independent';
        roomState.students.adam.expression = 'proud';
        roomState.students.adam.thought = 'star';
      } else if (act === 'adam_thinking') {
        roomState.students.adam.pose = 'thinking';
        roomState.students.adam.expression = 'thinking';
        roomState.students.adam.thought = '';
      } else if (act === 'adam_calm') {
        roomState.students.adam.pose = 'sitting';
        roomState.students.adam.expression = 'calm';
        roomState.students.adam.thought = '';
      } else if (act === 'adam_look_teacher') {
        roomState.students.adam.pose = 'looking-up';
      } else if (act === 'adam_look_notebook') {
        roomState.students.adam.pose = 'pointing-notebook';
      } else if (act === 'adam_attempt') {
        roomState.students.adam.pose = 'writing';
        roomState.students.adam.expression = 'curious';
      } else if (act === 'place_apples_on_adam_desk') {
        var mats = roomState.materials || [];
        var appleSlots = [[412, 490], [516, 490]];
        var aIdx = 0;
        for (var m = 0; m < mats.length; m++) {
          if (mats[m].kind === 'apple' && aIdx < appleSlots.length) {
            mats[m].x = appleSlots[aIdx][0];
            mats[m].y = appleSlots[aIdx][1];
            mats[m].rot = 0;
            aIdx++;
          }
        }
        scenarioState.basketsActive = true;
        if (scenarioState.basketsMode !== 'game') {
          scenarioState.basketsMode = 'apples';
        }
        roomState.students.adam.pose = 'pointing-notebook';
        roomState.students.adam.expression = 'curious';
      } else if (act === 'place_blocks_on_adam_desk') {
        var bmats = roomState.materials || [];
        var blockSlots = [[412, 490], [444, 490], [516, 490]];
        var bIdx = 0;
        for (var bm = 0; bm < bmats.length; bm++) {
          if (bmats[bm].kind === 'block' && bIdx < blockSlots.length) {
            bmats[bm].x = blockSlots[bIdx][0];
            bmats[bm].y = blockSlots[bIdx][1];
            bmats[bm].rot = 0;
            bIdx++;
          }
        }
        scenarioState.basketsActive = true;
        scenarioState.basketsMode = 'blocks';
        roomState.students.adam.pose = 'pointing-notebook';
        roomState.students.adam.expression = 'curious';
      } else if (act === 'setup_pretend_game') {
        scenarioState.basketsActive = true;
        scenarioState.basketsMode = 'game';
        roomState.students.adam.pose = 'sharing';
        roomState.students.adam.expression = 'happy';
        roomState.students.adam.thought = 'heart';
      } else if (act === 'draw_baskets_on_board') {
        roomState.boardTokens = [
          { text: '6', color: '#4D88B8', x: 588, y: 146 }
        ];
        roomState.strokes = [
          { color: '#C98A54', width: 5, points: [[448, 178], [462, 232], [534, 232], [548, 178], [448, 178]] },
          { color: '#C98A54', width: 5, points: [[628, 178], [642, 232], [714, 232], [728, 178], [628, 178]] }
        ];
        roomState.teacher.x = 222;
        roomState.teacher.pose = 'pointing';
      } else if (act === 'open_adam_notebook') {
        roomState.openNotebookStudent = 'adam';
        roomState.openOverlay = 'notebook';
      } else if (act === 'open_whiteboard') {
        roomState.boardToolbarOpen = true;
        if (!roomState.activeTool) roomState.activeTool = 'marker-blue';
      } else if (act === 'animate_board_shape') {
        var shapes = roomState.livingShapes || [];
        if (shapes.length) {
          shapes[shapes.length - 1].activeAnim = true;
          shapes[shapes.length - 1].tick = (shapes[shapes.length - 1].tick || 0) + 1;
        }
      } else if (act === 'show_delayed_pencils') {
        roomState.boardTokens = [
          { text: String(cfg.delayedTotal), color: '#4D88B8', x: 588, y: 148 }
        ];
        roomState.strokes = [
          { color: '#6FAF8E', width: 5, points: [[462, 186], [526, 186], [526, 224], [462, 224], [462, 186]] },
          { color: '#6FAF8E', width: 5, points: [[650, 186], [714, 186], [714, 224], [650, 224], [650, 186]] }
        ];
      }
    }

    // Short readable classroom speech bubbles matching active speaker
    if (scenarioState.mentorLine) {
      roomState.teacher.bubble = scenarioState.mentorLine.length > 52
        ? scenarioState.mentorLine.slice(0, 49) + '...'
        : scenarioState.mentorLine;
    } else {
      roomState.teacher.bubble = '';
    }
    if (scenarioState.adamLine) {
      roomState.students.adam.bubble = scenarioState.adamLine.length > 42
        ? scenarioState.adamLine.slice(0, 39) + '...'
        : scenarioState.adamLine;
    } else {
      roomState.students.adam.bubble = '';
    }

    scenarioState.lastActionsExecuted = executed;
    return executed;
  }

  // ---- Local Predefined Gameplay Decisions (100% offline, child-facing safe!) ----
  function applyLocalChoice(st, roomState, choiceId) {
    var cfg = getAgeConfig(st.ageGroup);
    st.turnCount += 1;
    st.clarificationQuestion = '';
    st.honestyNote = '';
    addUnique(st.approachesTried, choiceId);

    if (choiceId === 'give-answer') {
      st.adamTaskComplete = true;
      st.adamConfidence = Math.min(3, st.adamConfidence + 1);
      // Task complete does NOT improve conceptual understanding!
      st.mentorLine = 'You showed Adam the answer: 3 in each basket. He finished quickly.';
      st.adamLine = 'Oh, 3 and 3! My page is done.';
      st.lastSpeaker = 'adam';
      st.phase = 'follow-up-response';
      st.basketsActive = false;
      addJournalMoment(st, {
        id: 'give-answer',
        period: 'Teaching',
        title: 'Gave the Answer',
        caption: 'Adam copied 3 and 3 and finished his page, but did not practice why.',
        scene: 'equal-baskets'
      });
      executeVisualActions(roomState, st, ['teacher_to_adam', 'adam_relieved', 'adam_look_notebook']);
      return st;
    }

    if (choiceId === 'use-objects') {
      st.mentorLine = 'Move the apples so both baskets have the same number, then let Adam try.';
      st.adamLine = 'I want to try with the apples!';
      st.lastSpeaker = 'mentor';
      st.basketsActive = true;
      st.basketsMode = 'apples';
      st.phase = 'interact-objects';
      addJournalMoment(st, {
        id: 'use-objects',
        period: 'Teaching',
        title: 'Used Apples to Show',
        caption: 'You brought out 6 apples and 2 baskets to explore equal sharing.',
        scene: 'notebook'
      });
      executeVisualActions(roomState, st, ['teacher_to_adam', 'place_apples_on_adam_desk', 'adam_curious']);
      return st;
    }

    if (choiceId === 'repeat') {
      st.mentorLine = 'We said it the same way at the board. What could we change about our explanation?';
      st.adamLine = 'I still do not get how to make them equal.';
      st.lastSpeaker = 'mentor';
      st.adamNeedsHelp = true;
      st.phase = 'decide';
      st.hintLevel = Math.max(st.hintLevel, 2);
      addJournalMoment(st, {
        id: 'repeat-attempt',
        period: 'Teaching',
        title: 'Repeated the Explanation',
        caption: 'Repeating the same words left Adam stuck. Time to try a new way.',
        scene: 'board'
      });
      executeVisualActions(roomState, st, ['teacher_to_board', 'adam_confused']);
      return st;
    }

    if (choiceId === 'ask-adam') {
      st.adamUnderstanding = Math.max(st.adamUnderstanding, 1);
      st.adamConfidence = Math.min(3, st.adamConfidence + 1);
      st.mentorLine = 'Good listening. How would you help Adam now?';
      st.adamLine = 'I know how to count, but I do not know how to share equally.';
      st.lastSpeaker = 'adam';
      st.phase = 'decide';
      addJournalMoment(st, {
        id: 'listened-adam',
        period: 'Discovery',
        title: 'Listened to Adam',
        caption: 'Adam shared that he knows how to count, but not how to share equally.',
        scene: 'notebook'
      });
      executeVisualActions(roomState, st, ['teacher_to_adam', 'adam_curious', 'adam_look_teacher']);
      return st;
    }

    // Fallback: treat as request for hint
    return applyAdaptiveHint(st, roomState);
  }

  function applyLocalIdea(st, roomState, rawIdea) {
    var txt = String(rawIdea || '').trim().toLowerCase();
    st.ideaPanelOpen = false;
    st.ideaError = '';
    if (!txt) {
      st.ideaError = 'Type a short idea first.';
      return st;
    }

    // Polite local interpretation (child-safe, no cloud API, no lossy hiding)
    if (/(don'?t know|not sure|no idea|help|stuck|hint)/.test(txt)) {
      return applyAdaptiveHint(st, roomState);
    }
    if (/(just give|tell him|give .*answer|write .*answer|do it for)/.test(txt)) {
      return applyLocalChoice(st, roomState, 'give-answer');
    }
    if (/(why|ask him|listen|confused|what .*mean|talk to)/.test(txt)) {
      return applyLocalChoice(st, roomState, 'ask-adam');
    }
    if (/(game|pretend|friends|take turns|play)/.test(txt)) {
      addUnique(st.approachesTried, 'pretend-game');
      st.basketsActive = true;
      st.basketsMode = 'game';
      st.mentorLine = 'A sharing game lets Adam take turns giving one item to each friend!';
      st.adamLine = 'One for you, one for me — a game!';
      st.phase = 'interact-objects';
      addJournalMoment(st, {
        id: 'creative-game',
        period: 'Creative Idea',
        title: 'Made a Sharing Game',
        caption: 'You turned equal sharing into a turn-taking game with two baskets.',
        scene: 'equal-baskets'
      });
      executeVisualActions(roomState, st, ['teacher_to_adam', 'place_apples_on_adam_desk', 'setup_pretend_game', 'adam_proud']);
      return st;
    }
    if (/(draw|board|whiteboard|picture|basket)/.test(txt)) {
      addUnique(st.approachesTried, 'board-baskets');
      st.basketsActive = true;
      st.mentorLine = 'Two baskets are on the whiteboard. Move the apples so both groups match!';
      st.adamLine = 'I can see the two baskets clearly now!';
      st.phase = 'interact-objects';
      addJournalMoment(st, {
        id: 'board-baskets',
        period: 'Creative Idea',
        title: 'Drew Two Baskets',
        caption: 'You drew two baskets on the board to compare equal groups.',
        scene: 'board'
      });
      executeVisualActions(roomState, st, ['draw_baskets_on_board', 'adam_curious']);
      return st;
    }
    if (/(block|cube|toy)/.test(txt)) {
      addUnique(st.approachesTried, 'use-objects');
      st.basketsActive = true;
      st.basketsMode = 'blocks';
      st.mentorLine = 'Great idea to use blocks. Sort them evenly into both baskets.';
      st.adamLine = 'I can move the blocks myself!';
      st.phase = 'interact-objects';
      addJournalMoment(st, {
        id: 'use-blocks',
        period: 'Teaching',
        title: 'Used Counting Blocks',
        caption: 'You placed counting blocks on Adam\'s desk to practice equal sharing.',
        scene: 'notebook'
      });
      executeVisualActions(roomState, st, ['teacher_to_adam', 'place_blocks_on_adam_desk', 'adam_curious']);
      return st;
    }
    if (/(apple|object|count|one for each|share)/.test(txt)) {
      return applyLocalChoice(st, roomState, 'use-objects');
    }
    if (/(same|repeat|again)/.test(txt)) {
      return applyLocalChoice(st, roomState, 'repeat');
    }

    // Ambiguous idea: ask one short clarifying question, do NOT advance!
    st.clarificationQuestion = 'Could you tell me what tool or step you want to show Adam first?';
    st.mentorLine = st.clarificationQuestion;
    st.adamLine = '';
    executeVisualActions(roomState, st, ['teacher_to_adam', 'adam_thinking']);
    return st;
  }

  function applyAdaptiveHint(st, roomState) {
    st.hintLevel = Math.min(5, (st.hintLevel || 0) + 1);
    var hint = HINT_LADDER[st.hintLevel] || HINT_LADDER[5];
    st.mentorLine = hint.text;
    st.adamLine = '';
    st.lastSpeaker = 'mentor';
    if (st.hintLevel === 1) {
      executeVisualActions(roomState, st, ['adam_look_notebook']);
    } else if (st.hintLevel === 3) {
      executeVisualActions(roomState, st, ['teacher_point_materials']);
    } else if (st.hintLevel === 5) {
      st.basketsActive = true;
      executeVisualActions(roomState, st, ['teacher_to_adam', 'place_apples_on_adam_desk']);
    }
    return st;
  }

  function moveBasketItem(st, roomState, fromIdx, toIdx) {
    if (!st || fromIdx === toIdx) return;
    if (st.baskets[fromIdx] <= 0) return;
    st.baskets[fromIdx] -= 1;
    st.baskets[toIdx] += 1;
    st.selectedBasketSource = -1;
    if (st.baskets[0] === st.baskets[1]) {
      st.basketsFeedback = 'Both baskets now have ' + st.baskets[0] + '! Tap "Let Adam try" to check his understanding.';
      st.adamLine = 'Oh! Both baskets match now!';
      executeVisualActions(roomState, st, ['adam_curious']);
    } else {
      st.basketsFeedback = 'One basket has ' + st.baskets[0] + ' and the other has ' + st.baskets[1] + '.';
      st.adamLine = 'Why are these groups different?';
      executeVisualActions(roomState, st, ['adam_confused']);
    }
  }

  function checkBasketsWithAdam(st, roomState) {
    if (st.baskets[0] === st.baskets[1]) {
      st.basketsSolvedOnce = true;
      st.adamTaskComplete = true;
      st.adamPracticedIndependently = true;
      st.adamUnderstanding = Math.max(st.adamUnderstanding, 2);
      st.adamConfidence = Math.min(3, st.adamConfidence + 1);
      // Reduce assistance level as participant demonstrates effective teaching!
      st.hintLevel = Math.max(0, st.hintLevel - 1);
      st.mentorLine = 'Adam saw both baskets hold ' + st.baskets[0] + '. Let us see how he handles a new task on his own!';
      st.adamLine = 'One for each side makes them equal!';
      st.phase = 'delayed-task';
      addJournalMoment(st, {
        id: 'practiced-equal',
        period: 'Practice',
        title: 'Equal Groups Clicked',
        caption: 'With your hands-on example, Adam practiced making two equal baskets of 3.',
        scene: 'equal-baskets'
      });
      executeVisualActions(roomState, st, ['show_delayed_pencils', 'adam_attempt']);
      return true;
    }
    st.adamLine = 'Why are these groups different?';
    st.mentorLine = 'Look closely at the counts: ' + st.baskets[0] + ' and ' + st.baskets[1] + '. How can we make them equal?';
    executeVisualActions(roomState, st, ['adam_confused']);
    return false;
  }

  function startDelayedTask(st, roomState) {
    var cfg = getAgeConfig(st.ageGroup);
    st.phase = 'delayed-task';
    st.basketsActive = false;
    if (st.adamUnderstanding >= 2 || st.basketsSolvedOnce) {
      st.delayedOutcome = 'understood';
      st.adamUnderstanding = 3;
      st.adamConfidence = 3;
      st.adamNeedsHelp = false;
      st.adamPracticedIndependently = true;
      st.mentorLine = cfg.delayedPrompt + ' Watch Adam try it by himself!';
      st.adamLine = 'I gave each student ' + cfg.delayedPerGroup + ' pencils!';
      addJournalMoment(st, {
        id: 'delayed-success',
        period: 'Later',
        title: 'Adam Solved It Alone',
        caption: 'Adam shared ' + cfg.delayedTotal + ' pencils equally by himself (' + cfg.delayedPerGroup + ' each).',
        scene: 'delayed-solved'
      });
      executeVisualActions(roomState, st, ['show_delayed_pencils', 'adam_proud']);
    } else {
      st.delayedOutcome = 'struggled';
      st.adamNeedsHelp = true;
      st.mentorLine = 'Adam finished earlier. Why do you think he needs help again?';
      st.adamLine = 'Oh no... I do not know how to share these pencils.';
      addJournalMoment(st, {
        id: 'delayed-struggle',
        period: 'Later',
        title: 'Needed Help Again',
        caption: 'Even though Adam finished earlier, he struggled on the new ' + cfg.delayedTotal + ' pencils task.',
        scene: 'delayed-struggle'
      });
      executeVisualActions(roomState, st, ['show_delayed_pencils', 'adam_confused']);
    }
    return st;
  }

  function retryFromDelayed(st, roomState) {
    st.delayedRetried = true;
    st.phase = 'decide';
    st.basketsActive = false;
    st.mentorLine = 'Let us try a different way to help Adam understand equal sharing.';
    st.adamLine = 'Can we try another way?';
    executeVisualActions(roomState, st, ['teacher_to_adam', 'adam_curious']);
    return st;
  }

  function buildReflectionQuestions(st) {
    var qs = [];
    if (st.delayedOutcome === 'struggled' && !st.delayedRetried) {
      qs.push('Why did Adam need help again?');
      qs.push('What would you try differently?');
    } else if (st.delayedRetried) {
      qs.push('What changed when you tried a different approach?');
      qs.push('How do you know Adam learned something?');
    } else {
      qs.push('What helped Adam understand?');
      qs.push('How do you know Adam learned something?');
    }
    return qs.slice(0, 2);
  }

  function openJournalPhase(st, roomState) {
    st.phase = 'journal';
    st.basketsActive = false;
    st.ideaPanelOpen = false;
    st.mentorLine = 'Look back at how your choices helped Adam today.';
    st.adamLine = '';
    executeVisualActions(roomState, st, ['adam_calm']);
    return st;
  }

  function speakLine(text, role, ageGroup) {
    var vs = global.KIDVENTURE_VOICE_SERVICE;
    if (!text) return;
    if (role === 'adam') {
      // Distinct younger-sounding voice parameters while preventing overlap
      if (vs && typeof vs.stop === 'function') vs.stop();
      try {
        if (typeof global.speechSynthesis !== 'undefined' && typeof global.SpeechSynthesisUtterance !== 'undefined') {
          var status = vs && vs.getStatus ? vs.getStatus() : { muted: false };
          if (status.muted) return;
          var u = new global.SpeechSynthesisUtterance(String(text));
          u.lang = 'en-US';
          u.rate = ageGroup === '6-8' ? 0.96 : 1.02;
          u.pitch = 1.24;
          global.speechSynthesis.speak(u);
          return;
        }
      } catch (_e) {}
    }
    if (vs && typeof vs.speak === 'function') {
      vs.speak(text, { ageGroup: ageGroup || '6-8', force: true });
    }
  }

  global.KIDVENTURE_ADAM_SCENARIO = {
    ALLOWED_VISUAL_ACTIONS: ALLOWED_VISUAL_ACTIONS,
    AGE_CONFIGS: AGE_CONFIGS,
    HINT_LADDER: HINT_LADDER,
    getAgeConfig: getAgeConfig,
    createAdamScenarioState: createAdamScenarioState,
    recordObservation: recordObservation,
    buildAdamNotebookSvg: buildAdamNotebookSvg,
    buildDelayedPencilsSvg: buildDelayedPencilsSvg,
    buildJournalSceneSvg: buildJournalSceneSvg,
    executeVisualActions: executeVisualActions,
    applyLocalChoice: applyLocalChoice,
    applyLocalIdea: applyLocalIdea,
    applyAdaptiveHint: applyAdaptiveHint,
    moveBasketItem: moveBasketItem,
    checkBasketsWithAdam: checkBasketsWithAdam,
    startDelayedTask: startDelayedTask,
    retryFromDelayed: retryFromDelayed,
    buildReflectionQuestions: buildReflectionQuestions,
    openJournalPhase: openJournalPhase,
    speakLine: speakLine
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 6: Scenario 2: Room Executor & Posters
// ---------------------------------------------------------------------
// Kidventure Career Quest — Teacher Scenario 2: "Everyone Gets a Turn"
// Room 2B Visual Action Executor, State Serializer, Poster SVG Renderer & Multi-Character TTS
//
// IMPORTANT: Contains ZERO hardcoded choices, dialogue, consequences, or story branches.
// Ordinary code here only manages classroom state, executes Gemini-returned validated
// visual actions on existing Room 2B assets, renders safe static SVG frames, and speaks lines.

(function (global) {
  var INK = '#514168';

  var ALLOWED_VISUAL_ACTIONS = [
    'teacher_home',
    'teacher_to_board',
    'teacher_to_adam',
    'teacher_to_maya',
    'teacher_to_omar',
    'teacher_between_adam_maya',
    'teacher_point_materials',
    'teacher_listen',
    'teacher_celebrate',
    'teacher_demonstrate',
    'adam_frustrated',
    'adam_worried',
    'adam_confused',
    'adam_curious',
    'adam_thinking',
    'adam_relieved',
    'adam_happy',
    'adam_proud',
    'adam_calm',
    'adam_raise_hand',
    'adam_share',
    'adam_turn_to_maya',
    'adam_turn_to_omar',
    'adam_write',
    'maya_frustrated',
    'maya_worried',
    'maya_confused',
    'maya_curious',
    'maya_thinking',
    'maya_relieved',
    'maya_happy',
    'maya_proud',
    'maya_calm',
    'maya_raise_hand',
    'maya_share',
    'maya_turn_to_adam',
    'maya_turn_to_omar',
    'maya_write',
    'omar_worried',
    'omar_confused',
    'omar_curious',
    'omar_thinking',
    'omar_relieved',
    'omar_happy',
    'omar_proud',
    'omar_calm',
    'omar_raise_hand',
    'omar_share',
    'omar_turn_group',
    'omar_write',
    'omar_wave',
    'marker_to_adam',
    'marker_to_maya',
    'marker_to_omar',
    'marker_to_center',
    'extra_pencil_to_omar',
    'book_to_omar',
    'cards_to_group',
    'paper_to_adam',
    'paper_to_maya',
    'paper_to_omar',
    'blocks_to_group',
    'shapes_to_omar',
    'show_marker_thought_adam',
    'show_marker_thought_maya',
    'show_cloud_thought_omar',
    'show_heart_thought_group',
    'show_lightbulb_group',
    'show_star_group',
    'clear_thoughts',
    'open_board_group_plan',
    'group_celebrate'
  ];

  function createEmptyTurnSession(ageGroup) {
    return {
      scenarioId: 'teacher-everyone-gets-a-turn',
      ageGroup: ['6-8', '9-10', '11-12'].indexOf(ageGroup) !== -1 ? ageGroup : '6-8',
      started: false,
      busy: false,
      situationTitle: 'Everyone Gets a Turn',
      phase: 'opening',
      turnNumber: 0,
      // Observable scenario outcomes (NO numerical scores or grades!)
      observableOutcomes: [],
      omarIncluded: false,
      markerConflictResolved: false,
      posterProgress: 0,
      hintLevel: 0,
      lastCachedHint: '',
      lastHintKey: '',
      canReconsider: false,
      reconsiderPrompt: '',
      delayedConsequencePending: '',
      // Current turn outputs rendered directly from Gemini
      dialogueTurns: [],
      interpretation: '',
      immediateConsequence: '',
      hintText: '',
      visualActionHonesty: '',
      suggestedChoices: [],
      posterStage: 'blank',
      posterCaption: '',
      boardNote: '',
      reflectionQuestions: [],
      realWorldMission: '',
      // History & factual journal (never stores raw personal info)
      previousDecisions: [],
      journalMoments: [],
      objectPositions: {
        'red marker': 'teacher-desk',
        'extra pencil': 'teacher-desk',
        'poster paper': 'tray'
      },
      lastActionsExecuted: [],
      lastPromptId: '',
      lastApiMeta: null
    };
  }

  function findMat(roomState, id) {
    var mats = (roomState && roomState.materials) || [];
    for (var i = 0; i < mats.length; i++) {
      if (mats[i].id === id) return mats[i];
    }
    return null;
  }

  function moveMat(roomState, matId, x, y, rot) {
    var m = findMat(roomState, matId);
    if (!m) return false;
    m.x = x;
    m.y = y;
    if (typeof rot === 'number') m.rot = rot;
    return true;
  }

  // Serializes actual updated Room 2B state to send to Gemini on every turn for continuity
  function serializeClassroomState(roomState, session) {
    return {
      teacher: roomState && roomState.teacher ? {
        x: Math.round(roomState.teacher.x || 108),
        pose: roomState.teacher.pose || 'greeting',
        expression: roomState.teacher.expression || 'friendly'
      } : null,
      students: {
        adam: roomState && roomState.students && roomState.students.adam ? {
          pose: roomState.students.adam.pose || 'sitting',
          expression: roomState.students.adam.expression || 'calm',
          thought: roomState.students.adam.thought || ''
        } : null,
        maya: roomState && roomState.students && roomState.students.maya ? {
          pose: roomState.students.maya.pose || 'writing',
          expression: roomState.students.maya.expression || 'calm',
          thought: roomState.students.maya.thought || ''
        } : null,
        omar: roomState && roomState.students && roomState.students.omar ? {
          pose: roomState.students.omar.pose || 'sitting',
          expression: roomState.students.omar.expression || 'calm',
          thought: roomState.students.omar.thought || ''
        } : null
      },
      objectPositions: Object.assign({}, (session && session.objectPositions) || {}),
      posterStage: (session && session.posterStage) || 'blank',
      boardNote: (session && session.boardNote) || ''
    };
  }

  function applySingleVisualAction(roomState, session, act) {
    if (!roomState || !roomState.teacher || !roomState.students) return false;
    if (ALLOWED_VISUAL_ACTIONS.indexOf(act) === -1) return false;
    var t = roomState.teacher;
    var adam = roomState.students.adam;
    var maya = roomState.students.maya;
    var omar = roomState.students.omar;

    switch (act) {
      // Teacher movements & poses
      case 'teacher_home': t.x = 108; t.pose = 'greeting'; t.expression = 'friendly'; return true;
      case 'teacher_to_board': t.x = 222; t.pose = 'pointing'; t.expression = 'friendly'; return true;
      case 'teacher_to_adam': t.x = 286; t.pose = 'listening'; t.expression = 'friendly'; return true;
      case 'teacher_between_adam_maya': t.x = 398; t.pose = 'listening'; t.expression = 'friendly'; return true;
      case 'teacher_to_maya': t.x = 492; t.pose = 'listening'; t.expression = 'friendly'; return true;
      case 'teacher_to_omar': t.x = 682; t.pose = 'listening'; t.expression = 'friendly'; return true;
      case 'teacher_point_materials': t.x = 164; t.pose = 'pointing'; t.expression = 'friendly'; return true;
      case 'teacher_listen': t.pose = 'listening'; t.expression = 'friendly'; return true;
      case 'teacher_celebrate': t.pose = 'celebrating'; t.expression = 'proud'; return true;
      case 'teacher_demonstrate': t.pose = 'demonstrating'; t.expression = 'friendly'; return true;

      // Adam
      case 'adam_frustrated': adam.pose = 'turning'; adam.expression = 'frustrated'; return true;
      case 'adam_worried': adam.pose = 'sitting'; adam.expression = 'worried'; return true;
      case 'adam_confused': adam.pose = 'thinking'; adam.expression = 'confused'; return true;
      case 'adam_curious': adam.pose = 'looking-up'; adam.expression = 'curious'; return true;
      case 'adam_thinking': adam.pose = 'thinking'; adam.expression = 'thinking'; return true;
      case 'adam_relieved': adam.pose = 'sitting'; adam.expression = 'relieved'; return true;
      case 'adam_happy': adam.pose = 'looking-up'; adam.expression = 'happy'; return true;
      case 'adam_proud': adam.pose = 'independent'; adam.expression = 'proud'; return true;
      case 'adam_calm': adam.pose = 'sitting'; adam.expression = 'calm'; return true;
      case 'adam_raise_hand': adam.pose = 'raising-hand'; adam.expression = 'curious'; return true;
      case 'adam_share': adam.pose = 'sharing'; adam.expression = 'happy'; return true;
      case 'adam_turn_to_maya': adam.pose = 'turning'; adam.expression = 'curious'; return true;
      case 'adam_turn_to_omar': adam.pose = 'turning'; adam.expression = 'happy'; return true;
      case 'adam_write': adam.pose = 'writing'; adam.expression = 'curious'; return true;

      // Maya
      case 'maya_frustrated': maya.pose = 'turning'; maya.expression = 'frustrated'; return true;
      case 'maya_worried': maya.pose = 'sitting'; maya.expression = 'worried'; return true;
      case 'maya_confused': maya.pose = 'thinking'; maya.expression = 'confused'; return true;
      case 'maya_curious': maya.pose = 'looking-up'; maya.expression = 'curious'; return true;
      case 'maya_thinking': maya.pose = 'thinking'; maya.expression = 'thinking'; return true;
      case 'maya_relieved': maya.pose = 'sitting'; maya.expression = 'relieved'; return true;
      case 'maya_happy': maya.pose = 'looking-up'; maya.expression = 'happy'; return true;
      case 'maya_proud': maya.pose = 'independent'; maya.expression = 'proud'; return true;
      case 'maya_calm': maya.pose = 'sitting'; maya.expression = 'calm'; return true;
      case 'maya_raise_hand': maya.pose = 'raising-hand'; maya.expression = 'curious'; return true;
      case 'maya_share': maya.pose = 'sharing'; maya.expression = 'happy'; return true;
      case 'maya_turn_to_adam': maya.pose = 'turning'; maya.expression = 'curious'; return true;
      case 'maya_turn_to_omar': maya.pose = 'turning'; maya.expression = 'happy'; return true;
      case 'maya_write': maya.pose = 'writing'; maya.expression = 'curious'; return true;

      // Omar
      case 'omar_worried': omar.pose = 'sitting'; omar.expression = 'worried'; return true;
      case 'omar_confused': omar.pose = 'thinking'; omar.expression = 'confused'; return true;
      case 'omar_curious': omar.pose = 'looking-up'; omar.expression = 'curious'; return true;
      case 'omar_thinking': omar.pose = 'thinking'; omar.expression = 'thinking'; return true;
      case 'omar_relieved': omar.pose = 'sitting'; omar.expression = 'relieved'; return true;
      case 'omar_happy': omar.pose = 'looking-up'; omar.expression = 'happy'; return true;
      case 'omar_proud': omar.pose = 'independent'; omar.expression = 'proud'; return true;
      case 'omar_calm': omar.pose = 'sitting'; omar.expression = 'calm'; return true;
      case 'omar_raise_hand': omar.pose = 'raising-hand'; omar.expression = 'curious'; return true;
      case 'omar_share': omar.pose = 'sharing'; omar.expression = 'happy'; return true;
      case 'omar_turn_group': omar.pose = 'turning'; omar.expression = 'curious'; return true;
      case 'omar_write': omar.pose = 'writing'; omar.expression = 'happy'; return true;
      case 'omar_wave': omar.pose = 'waving'; omar.expression = 'happy'; return true;

      // Object placements (existing Room 2B desks & tray items)
      case 'marker_to_adam':
        moveMat(roomState, 'mat-pen', 442, 474, -12);
        if (session) session.objectPositions['red marker'] = 'adam-desk';
        return true;
      case 'marker_to_maya':
        moveMat(roomState, 'mat-pen', 652, 482, -12);
        if (session) session.objectPositions['red marker'] = 'maya-desk';
        return true;
      case 'marker_to_omar':
        moveMat(roomState, 'mat-pen', 862, 474, -12);
        if (session) session.objectPositions['red marker'] = 'omar-desk';
        return true;
      case 'marker_to_center':
        moveMat(roomState, 'mat-pen', 586, 488, 0);
        if (session) session.objectPositions['red marker'] = 'shared-center';
        return true;
      case 'extra_pencil_to_omar':
        moveMat(roomState, 'mat-pencil', 936, 490, 10);
        if (session) session.objectPositions['extra pencil'] = 'omar-desk';
        return true;
      case 'book_to_omar':
        moveMat(roomState, 'mat-book', 832, 490, 0);
        if (session) session.objectPositions['story book'] = 'omar-desk';
        return true;
      case 'paper_to_adam':
        moveMat(roomState, 'mat-paper', 412, 490, 0);
        if (session) session.objectPositions['poster paper'] = 'adam-desk';
        return true;
      case 'paper_to_maya':
        moveMat(roomState, 'mat-paper', 622, 498, 0);
        if (session) session.objectPositions['poster paper'] = 'maya-desk';
        return true;
      case 'paper_to_omar':
        moveMat(roomState, 'mat-paper', 968, 490, 0);
        if (session) session.objectPositions['poster paper'] = 'omar-desk';
        return true;
      case 'cards_to_group':
        moveMat(roomState, 'mat-letter-a', 516, 490, 0);
        moveMat(roomState, 'mat-num-1', 726, 498, 0);
        moveMat(roomState, 'mat-piccard', 936, 490, 0);
        if (session) session.objectPositions['cards'] = 'shared-group';
        return true;
      case 'blocks_to_group':
        moveMat(roomState, 'mat-block-1', 442, 490, 0);
        moveMat(roomState, 'mat-block-2', 652, 498, 0);
        moveMat(roomState, 'mat-block-3', 862, 490, 0);
        if (session) session.objectPositions['blocks'] = 'shared-group';
        return true;
      case 'shapes_to_omar':
        moveMat(roomState, 'mat-shape-tri', 862, 490, 0);
        moveMat(roomState, 'mat-shape-cir', 896, 490, 0);
        if (session) session.objectPositions['shapes'] = 'omar-desk';
        return true;

      // Thoughts
      case 'show_marker_thought_adam': adam.thought = 'marker'; return true;
      case 'show_marker_thought_maya': maya.thought = 'marker'; return true;
      case 'show_cloud_thought_omar': omar.thought = 'cloud'; return true;
      case 'show_heart_thought_group': adam.thought = 'heart'; maya.thought = 'heart'; omar.thought = 'heart'; return true;
      case 'show_lightbulb_group': adam.thought = 'lightbulb'; maya.thought = 'lightbulb'; omar.thought = 'lightbulb'; return true;
      case 'show_star_group': adam.thought = 'star'; maya.thought = 'star'; omar.thought = 'star'; return true;
      case 'clear_thoughts': adam.thought = ''; maya.thought = ''; omar.thought = ''; return true;

      // Whiteboard group plan & celebration
      case 'open_board_group_plan':
        roomState.boardTokens = [
          { text: '1', color: '#4D88B8', x: 468, y: 158 },
          { text: '2', color: '#8A5AB8', x: 588, y: 158 },
          { text: '3', color: '#2E7D5B', x: 708, y: 158 }
        ];
        roomState.strokes = [
          { color: '#6FAF8E', width: 4.5, points: [[420, 198], [516, 198]] },
          { color: '#6FAF8E', width: 4.5, points: [[540, 198], [636, 198]] },
          { color: '#6FAF8E', width: 4.5, points: [[660, 198], [756, 198]] }
        ];
        return true;
      case 'group_celebrate':
        t.pose = 'celebrating'; t.expression = 'proud';
        adam.pose = 'celebrating'; adam.expression = 'proud'; adam.thought = 'star';
        maya.pose = 'celebrating'; maya.expression = 'happy'; maya.thought = 'star';
        omar.pose = 'celebrating'; omar.expression = 'happy'; omar.thought = 'star';
        return true;
      default:
        return false;
    }
  }

  function syncBubblesFromDialogue(roomState, dialogueTurns) {
    if (!roomState || !roomState.teacher || !roomState.students) return;
    roomState.teacher.bubble = '';
    roomState.students.adam.bubble = '';
    roomState.students.maya.bubble = '';
    roomState.students.omar.bubble = '';
    var list = Array.isArray(dialogueTurns) ? dialogueTurns : [];
    for (var i = 0; i < list.length; i++) {
      var d = list[i];
      if (!d || !d.text) continue;
      var short = d.text.length > 46 ? d.text.slice(0, 43) + '...' : d.text;
      if (d.speaker === 'teacher') roomState.teacher.bubble = short;
      else if (roomState.students[d.speaker]) roomState.students[d.speaker].bubble = short;
    }
  }

  // Safe static poster SVG (reflects Gemini's posterStage enum; zero dynamic HTML injection)
  function buildPosterSvg(posterStage) {
    var st = posterStage || 'blank';
    var frame = '<rect x="6" y="6" width="268" height="148" rx="14" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3"/>';
    if (st === 'blank') {
      return frame +
        '<text x="140" y="76" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="#8C7DA3">Group Poster</text>' +
        '<text x="140" y="98" text-anchor="middle" font-family="Nunito, sans-serif" font-size="12" font-weight="700" fill="#A094B5">Ready to begin</text>';
    }
    if (st === 'disputed') {
      return frame +
        '<line x1="140" y1="22" x2="140" y2="136" stroke="#E06C75" stroke-width="2.5"/>' +
        '<circle cx="78" cy="78" r="24" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="202" cy="78" r="24" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="128" y="60" width="24" height="36" rx="6" fill="#E06C75" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<text x="140" y="138" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="700" fill="#9E3B33">Marker Tug-of-War</text>';
    }
    if (st === 'one-sided') {
      return frame +
        '<rect x="20" y="24" width="110" height="106" rx="10" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="75" cy="70" r="22" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="142" y="24" width="118" height="106" rx="10" fill="#F6F2FA" stroke="#C6B8DA" stroke-width="2"/>' +
        '<text x="201" y="82" text-anchor="middle" font-family="Nunito, sans-serif" font-size="12" font-weight="800" fill="#8C7DA3">Still empty</text>';
    }
    if (st === 'sketching') {
      return frame +
        '<rect x="20" y="24" width="76" height="96" rx="10" fill="#CBEBFF" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="102" y="24" width="76" height="96" rx="10" fill="#EAE0FA" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="184" y="24" width="76" height="96" rx="10" fill="#F6F2FA" stroke="#C6B8DA" stroke-width="2"/>' +
        '<path d="M36 92 Q58 58 80 92" stroke="#E06C75" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="140" cy="70" r="14" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
        '<text x="222" y="76" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11.5" font-weight="800" fill="#8C7DA3">Waiting</text>';
    }
    if (st === 'taking-turns') {
      return frame +
        '<rect x="20" y="24" width="76" height="96" rx="10" fill="#CBEBFF" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="102" y="24" width="76" height="96" rx="10" fill="#EAE0FA" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="184" y="24" width="76" height="96" rx="10" fill="#D6F0E6" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="58" cy="68" r="14" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
        '<polygon points="140,48 156,82 124,82" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="208" y="56" width="28" height="28" rx="6" fill="#A4E0CA" stroke="' + INK + '" stroke-width="2"/>' +
        '<text x="140" y="140" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="700" fill="#2E7D5B">All 3 Voices Started!</text>';
    }
    // inclusive-complete
    return frame +
      '<rect x="18" y="20" width="244" height="114" rx="12" fill="#FFF8E8" stroke="#89C9A9" stroke-width="3"/>' +
      '<rect x="28" y="34" width="68" height="84" rx="9" fill="#CBEBFF" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<circle cx="62" cy="70" r="16" fill="#FFE58F" stroke="' + INK + '" stroke-width="2"/>' +
      '<text x="62" y="108" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11" font-weight="700" fill="' + INK + '">Adam</text>' +
      '<rect x="106" y="34" width="68" height="84" rx="9" fill="#EAE0FA" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<polygon points="140,52 156,84 124,84" fill="#F9B5A8" stroke="' + INK + '" stroke-width="2"/>' +
      '<text x="140" y="108" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11" font-weight="700" fill="' + INK + '">Maya</text>' +
      '<rect x="184" y="34" width="68" height="84" rx="9" fill="#D6F0E6" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<polygon points="218,52 224,65 238,67 228,77 230,90 218,84 206,90 208,77 198,67 212,65" fill="#FFE58F" stroke="' + INK + '" stroke-width="1.8"/>' +
      '<text x="218" y="108" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11" font-weight="700" fill="' + INK + '">Omar</text>' +
      '<text x="140" y="148" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12" font-weight="700" fill="#2E7D5B">Our Shared Class Poster</text>';
  }

  function buildJournalSceneSvg(sceneKey) {
    if (sceneKey === 'marker-conflict') return buildPosterSvg('disputed');
    if (sceneKey === 'omar-waiting') return buildPosterSvg('one-sided');
    if (sceneKey === 'taking-turns') return buildPosterSvg('taking-turns');
    if (sceneKey === 'group-poster') return buildPosterSvg('inclusive-complete');
    if (sceneKey === 'board-plan') {
      return '<rect x="0" y="0" width="260" height="150" rx="14" fill="#FFFFFF" stroke="#89C9A9" stroke-width="5"/>' +
        '<text x="56" y="70" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="700" fill="#4D88B8">1</text>' +
        '<text x="130" y="70" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="700" fill="#8A5AB8">2</text>' +
        '<text x="204" y="70" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="700" fill="#2E7D5B">3</text>' +
        '<line x1="34" y1="92" x2="78" y2="92" stroke="#6FAF8E" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="108" y1="92" x2="152" y2="92" stroke="#6FAF8E" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="182" y1="92" x2="226" y2="92" stroke="#6FAF8E" stroke-width="4" stroke-linecap="round"/>' +
        '<text x="130" y="128" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="700" fill="' + INK + '">Sharing Plan</text>';
    }
    if (sceneKey === 'listening-circle') {
      return '<rect x="0" y="0" width="260" height="150" rx="14" fill="#F4EEFB"/>' +
        '<circle cx="70" cy="82" r="24" fill="#9FD8F6" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="130" cy="64" r="24" fill="#DCC6F5" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="190" cy="82" r="24" fill="#A9E2C6" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<text x="130" y="128" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" font-weight="700" fill="' + INK + '">Everyone Listened</text>';
    }
    if (sceneKey === 'celebration') {
      return '<rect x="0" y="0" width="260" height="150" rx="14" fill="#FFF8E8"/>' +
        '<polygon points="130,28 142,56 172,58 149,78 156,108 130,92 104,108 111,78 88,58 118,56" fill="#FFE58F" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<text x="130" y="132" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" font-weight="700" fill="#2E7D5B">Teamwork in Room 2B</text>';
    }
    return '<rect x="0" y="0" width="260" height="150" rx="14" fill="#FFF8E8"/>' +
      '<rect x="28" y="24" width="204" height="72" rx="10" fill="#FFFFFF" stroke="#89C9A9" stroke-width="4"/>' +
      '<text x="130" y="66" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" font-weight="700" fill="' + INK + '">Room 2B</text>' +
      '<rect x="0" y="114" width="260" height="36" fill="#EBD0B3"/>';
  }

  // Distinct Web Speech synthesis voices per character (cancels overlap cleanly)
  function speakDialogueSequence(turns, ageGroup) {
    if (!Array.isArray(turns) || !turns.length) return;
    var vs = global.KIDVENTURE_VOICE_SERVICE;
    if (vs && vs.getStatus && vs.getStatus().muted) return;
    if (typeof global.speechSynthesis === 'undefined' || typeof global.SpeechSynthesisUtterance === 'undefined') return;
    try {
      global.speechSynthesis.cancel();
      var baseRate = ageGroup === '6-8' ? 0.92 : (ageGroup === '9-10' ? 0.97 : 1.02);
      var pitchMap = { teacher: 1.02, adam: 1.24, maya: 1.32, omar: 1.15 };
      for (var i = 0; i < turns.length; i++) {
        var t = turns[i];
        if (!t || !t.text) continue;
        var u = new global.SpeechSynthesisUtterance(String(t.text));
        u.lang = 'en-US';
        u.rate = baseRate;
        u.pitch = pitchMap[t.speaker] || 1.05;
        global.speechSynthesis.speak(u);
      }
    } catch (_e) {}
  }

  global.KIDVENTURE_TURN_EXECUTOR = {
    ALLOWED_VISUAL_ACTIONS: ALLOWED_VISUAL_ACTIONS,
    createEmptyTurnSession: createEmptyTurnSession,
    serializeClassroomState: serializeClassroomState,
    applySingleVisualAction: applySingleVisualAction,
    syncBubblesFromDialogue: syncBubblesFromDialogue,
    buildPosterSvg: buildPosterSvg,
    buildJournalSceneSvg: buildJournalSceneSvg,
    speakDialogueSequence: speakDialogueSequence
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 7: Scenario 2: Offline Local Fallback
// ---------------------------------------------------------------------
// Kidventure Career Quest — Teacher Scenario 2: "Everyone Gets a Turn"
// Complete playable LOCAL predefined simulation for child-facing /career-quest.html.
//
// IMPORTANT:
//   - Clearly labeled as a predefined offline simulation (NOT live Gemini AI).
//   - Reuses window.KIDVENTURE_TURN_EXECUTOR (same 72 Room 2B visual actions, poster SVGs,
//     journal scene SVGs, and multi-character TTS narration).
//   - Tracks observable scenario outcomes only — zero numerical scores or grades.
//   - Never calls Gemini API and never exposes vendor-cloud SpeechRecognition.

(function (global) {
  var HINT_LADDER = [
    '',
    'Look at all three desks. Who is talking, and who is sitting quietly?',
    'Adam and Maya both want to draw. How do you think Omar feels right now?',
    'A fair plan gives everyone a voice and a job on the poster.',
    'Compare picking one winner with putting the marker in the middle and writing a turn plan.',
    'Try asking Adam and Maya to pause, then give Omar the poster paper or extra pencil so he can start.'
  ];

  function addUnique(arr, val) {
    if (!arr || !val) return;
    if (arr.indexOf(val) === -1) arr.push(val);
  }

  function addJournal(session, title, caption, scene) {
    for (var i = 0; i < session.journalMoments.length; i++) {
      if (session.journalMoments[i].title === title) return;
    }
    session.journalMoments.push({ title: title, caption: caption, scene: scene });
  }

  function setChoices(session, list) {
    session.suggestedChoices = list;
  }

  function startLocalScenario(roomState, session) {
    var E = global.KIDVENTURE_TURN_EXECUTOR;
    session.started = true;
    session.turnNumber = 1;
    session.phase = 'conflict';
    session.situationTitle = 'The Red Marker Disagreement';
    session.posterStage = 'disputed';
    session.posterCaption = 'Both Adam and Maya want the red marker first.';
    session.observableOutcomes = [
      'Adam and Maya disagree over the red marker',
      'Omar has not had a turn yet'
    ];
    session.dialogueTurns = [
      { speaker: 'teacher', text: 'Let us make a group poster together!' },
      { speaker: 'adam', text: 'I need the red marker first to draw the rocket!' },
      { speaker: 'maya', text: 'No, I asked first to draw the stars!' }
    ];
    session.immediateConsequence = 'Adam and Maya are disagreeing over the marker while Omar waits quietly.';
    session.delayedConsequencePending = '';
    session.hintText = '';
    session.canReconsider = false;
    session.reconsiderPrompt = '';
    session.journalMoments = [
      {
        title: 'Group Poster Begins',
        caption: 'Adam and Maya disagreed over the red marker while Omar waited quietly.',
        scene: 'marker-conflict'
      }
    ];
    setChoices(session, [
      { id: 'give-adam', label: 'Give the red marker to Adam' },
      { id: 'listen-all', label: 'Ask Adam, Maya, and Omar what they think' },
      { id: 'take-away', label: 'Take the marker away from everyone' },
      { id: 'turn-plan', label: 'Put the marker in the middle and make a turn plan' }
    ]);
    return [
      'teacher_between_adam_maya',
      'marker_to_center',
      'adam_frustrated',
      'maya_frustrated',
      'omar_worried',
      'show_marker_thought_adam',
      'show_marker_thought_maya',
      'show_cloud_thought_omar'
    ];
  }

  function applyLocalAction(roomState, session, actionType, payloadText) {
    var txt = String(payloadText || '').trim();
    var low = txt.toLowerCase();
    session.hintText = '';

    if (actionType === 'hint') {
      session.hintLevel = Math.min(5, (session.hintLevel || 0) + 1);
      session.hintText = HINT_LADDER[session.hintLevel] || HINT_LADDER[5];
      return session.hintLevel === 1 ? ['omar_worried', 'show_cloud_thought_omar'] : ['teacher_to_omar'];
    }

    if (actionType === 'reconsider') {
      session.phase = 'conflict';
      session.situationTitle = 'Try a Different Way';
      session.canReconsider = false;
      session.dialogueTurns = [
        { speaker: 'teacher', text: 'We can try a new plan so everyone feels heard.' },
        { speaker: 'omar', text: 'I have an idea for the poster too.' }
      ];
      session.immediateConsequence = 'Everyone paused to listen for a new idea.';
      setChoices(session, [
        { id: 'listen-all', label: 'Ask Adam, Maya, and Omar what they think' },
        { id: 'turn-plan', label: 'Put the marker in the middle and make a turn plan' },
        { id: 'invite-omar', label: 'Give Omar the paper and extra pencil to start' }
      ]);
      return ['teacher_between_adam_maya', 'adam_curious', 'maya_curious', 'omar_raise_hand'];
    }

    if (actionType === 'continue') {
      session.turnNumber += 1;
      session.phase = 'delayed-consequence';
      session.situationTitle = 'A Moment Later';
      session.delayedConsequencePending = '';
      session.canReconsider = true;
      session.reconsiderPrompt = 'How could you bring everyone back into the poster?';
      if (!session.omarIncluded) {
        session.posterStage = 'one-sided';
        session.posterCaption = 'Only one corner of the poster has drawings.';
        addUnique(session.observableOutcomes, 'Omar still has not contributed to the poster');
        addUnique(session.observableOutcomes, 'The disagreement remains unresolved');
        session.dialogueTurns = [
          { speaker: 'maya', text: 'If only one person draws, I do not want to help.' },
          { speaker: 'omar', text: 'I still did not get a turn.' }
        ];
        session.immediateConsequence = 'Maya stepped back and Omar is still waiting.';
        addJournal(session, 'Waiting Too Long', 'After the quick choice, Maya stepped back and Omar still waited.', 'omar-waiting');
        setChoices(session, [
          { id: 'turn-plan', label: 'Put the marker in the middle and make a turn plan' },
          { id: 'invite-omar', label: 'Give Omar the paper and extra pencil to start' },
          { id: 'listen-all', label: 'Ask Adam, Maya, and Omar how they feel' }
        ]);
        return ['teacher_to_omar', 'maya_worried', 'omar_worried', 'show_cloud_thought_omar'];
      }
      return finishToReflection(session);
    }

    session.turnNumber += 1;

    // Map choice ID or simple local phrase match (child-safe offline mode)
    var intent = actionType === 'choice' ? low : '';
    if (!intent) {
      if (/(don'?t know|stuck|help|hint)/.test(low)) {
        return applyLocalAction(roomState, session, 'hint', '');
      }
      if (/(give .*adam|adam .*first|just adam|adam gets)/.test(low)) intent = 'give-adam';
      else if (/(take .*away|no marker|put .*away|stop poster)/.test(low)) intent = 'take-away';
      else if (/(omar|pencil|paper|quiet|left out|include)/.test(low)) intent = 'invite-omar';
      else if (/(turn|middle|share|board|plan|1-2-3|game|timer|both|all)/.test(low)) intent = 'turn-plan';
      else if (/(feel|ask|listen|talk|why|sorry)/.test(low)) intent = 'listen-all';
      else intent = 'unclear';
    }

    if (intent === 'give-adam' || intent === 'give the red marker to adam') {
      session.phase = 'action';
      session.situationTitle = 'Adam Has the Marker';
      session.posterStage = 'one-sided';
      session.posterCaption = 'Only Adam started drawing while Maya and Omar wait.';
      session.markerConflictResolved = false;
      session.omarIncluded = false;
      session.canReconsider = true;
      session.reconsiderPrompt = 'How do Maya and Omar feel right now?';
      session.delayedConsequencePending = 'See how Maya and Omar feel a few minutes later.';
      addUnique(session.observableOutcomes, 'Adam got the red marker alone');
      addUnique(session.observableOutcomes, 'Maya expressed frustration');
      addUnique(session.observableOutcomes, 'Omar has not contributed yet');
      session.dialogueTurns = [
        { speaker: 'adam', text: 'Yay, I get to draw first!' },
        { speaker: 'maya', text: 'That is not fair. I wanted to draw too.' },
        { speaker: 'omar', text: 'Oh... I will just wait here.' }
      ];
      session.immediateConsequence = 'The argument stopped for a second, yet Maya feels left out and Omar is still waiting.';
      addJournal(session, 'Only One Turn', 'Adam started drawing alone while Maya and Omar waited.', 'omar-waiting');
      setChoices(session, [
        { id: 'listen-all', label: 'Ask Maya and Omar how they feel' },
        { id: 'turn-plan', label: 'Put the marker in the middle and make a turn plan' },
        { id: 'invite-omar', label: 'Give Omar the paper and extra pencil' }
      ]);
      return ['teacher_to_adam', 'marker_to_adam', 'adam_write', 'maya_frustrated', 'omar_worried', 'show_cloud_thought_omar'];
    }

    if (intent === 'take-away' || intent === 'take the marker away from everyone') {
      session.phase = 'action';
      session.situationTitle = 'No Marker at the Table';
      session.posterStage = 'blank';
      session.posterCaption = 'The group paused because the marker was put away.';
      session.canReconsider = true;
      session.reconsiderPrompt = 'How can the group solve this and still make their poster?';
      session.delayedConsequencePending = 'See what happens when no one has a plan to start.';
      addUnique(session.observableOutcomes, 'The disagreement remains unresolved');
      addUnique(session.observableOutcomes, 'Poster work stopped');
      session.dialogueTurns = [
        { speaker: 'teacher', text: 'Let us pause for a moment. Taking it away stops the arguing, not the problem.' },
        { speaker: 'adam', text: 'Wait... how do we finish our poster now?' }
      ];
      session.immediateConsequence = 'Everyone stopped arguing, yet nobody can work on the poster.';
      addJournal(session, 'Paused the Poster', 'The marker went back to the desk until the group made a fair plan.', 'classroom');
      setChoices(session, [
        { id: 'listen-all', label: 'Ask Adam, Maya, and Omar what they want to draw' },
        { id: 'turn-plan', label: 'Put the marker in the middle and make a turn plan' }
      ]);
      return ['teacher_home', 'adam_confused', 'maya_confused', 'omar_calm', 'clear_thoughts'];
    }

    if (intent === 'listen-all' || intent.indexOf('ask adam, maya') === 0 || intent.indexOf('ask maya and omar') === 0) {
      session.phase = 'explore';
      session.situationTitle = 'Listening to Everyone';
      session.posterStage = 'sketching';
      session.posterCaption = 'Everyone shared an idea for their part of the poster.';
      addUnique(session.observableOutcomes, 'Maya expressed her concern');
      addUnique(session.observableOutcomes, 'Adam shared his idea');
      addUnique(session.observableOutcomes, 'Omar was asked what he wants to draw');
      session.dialogueTurns = [
        { speaker: 'maya', text: 'I wanted to draw the bright stars in the corner.' },
        { speaker: 'adam', text: 'I wanted to draw the rocket ship!' },
        { speaker: 'omar', text: 'Can I draw a smiling sun too?' }
      ];
      session.immediateConsequence = 'Listening calmly helped everyone share what they wanted to add.';
      session.canReconsider = false;
      addJournal(session, 'Everyone Spoke', 'Adam, Maya, and Omar each shared their poster idea.', 'listening-circle');
      setChoices(session, [
        { id: 'turn-plan', label: 'Write a 1-2-3 turn plan on the board' },
        { id: 'invite-omar', label: 'Give Omar the paper and extra pencil so he starts' }
      ]);
      return ['teacher_between_adam_maya', 'adam_turn_to_maya', 'maya_turn_to_omar', 'omar_curious', 'show_heart_thought_group'];
    }

    if (intent === 'invite-omar' || intent.indexOf('give omar') === 0) {
      session.omarIncluded = true;
      session.phase = 'action';
      session.situationTitle = 'Omar Joins the Poster';
      session.posterStage = session.markerConflictResolved ? 'inclusive-complete' : 'taking-turns';
      session.posterCaption = 'Omar started drawing his part with the extra pencil and paper.';
      addUnique(session.observableOutcomes, 'Omar has contributed to the poster');
      session.dialogueTurns = [
        { speaker: 'omar', text: 'Thank you for letting me draw too!' },
        { speaker: 'maya', text: 'Your sun looks great next to my stars!' }
      ];
      session.immediateConsequence = 'Omar is happily contributing to the group poster.';
      addJournal(session, 'Omar Joined In', 'Omar got paper and a pencil so he could add his own drawing.', 'taking-turns');
      if (session.markerConflictResolved) {
        return finishToReflection(session);
      }
      setChoices(session, [
        { id: 'turn-plan', label: 'Share the red marker with a 1-2-3 turn plan' },
        { id: 'finish-poster', label: 'Let all three finish their parts together' }
      ]);
      return ['teacher_to_omar', 'paper_to_omar', 'extra_pencil_to_omar', 'omar_write', 'maya_turn_to_omar', 'adam_turn_to_omar'];
    }

    if (intent === 'turn-plan' || intent.indexOf('put the marker') === 0 || intent.indexOf('write a 1-2-3') === 0 || intent.indexOf('share the red') === 0) {
      session.markerConflictResolved = true;
      session.omarIncluded = true;
      session.phase = 'action';
      session.situationTitle = 'A Fair Turn Plan';
      session.posterStage = 'taking-turns';
      session.posterCaption = 'The board shows turns 1, 2, and 3 so every student draws.';
      addUnique(session.observableOutcomes, 'Adam shared the marker');
      addUnique(session.observableOutcomes, 'Omar has contributed to the poster');
      addUnique(session.observableOutcomes, 'All students have an opportunity to participate');
      session.boardNote = '1-2-3';
      session.dialogueTurns = [
        { speaker: 'teacher', text: 'The red marker stays in the middle. Follow turns 1, 2, and 3!' },
        { speaker: 'adam', text: 'I can pass it to Maya after my rocket.' },
        { speaker: 'omar', text: 'And then it is my turn!' }
      ];
      session.immediateConsequence = 'Adam and Maya agreed to share, and Omar joined the turn plan.';
      addJournal(session, 'Made a Turn Plan', 'The group put the marker in the middle and planned turns 1, 2, and 3.', 'board-plan');
      setChoices(session, [
        { id: 'finish-poster', label: 'Watch all three finish the poster together' }
      ]);
      return ['teacher_to_board', 'open_board_group_plan', 'marker_to_center', 'adam_share', 'maya_happy', 'omar_happy', 'show_lightbulb_group'];
    }

    if (intent === 'finish-poster') {
      return finishToReflection(session);
    }

    // Ambiguous typed idea: gentle clarification without advancing
    session.dialogueTurns = [
      { speaker: 'teacher', text: 'Tell me one small step: should we listen, share the marker, or invite Omar?' }
    ];
    session.immediateConsequence = 'Ms. Hannah wants to understand your idea before changing the classroom.';
    return ['teacher_listen', 'adam_thinking', 'maya_thinking'];
  }

  function finishToReflection(session) {
    session.phase = 'reflection';
    session.situationTitle = 'Everyone Helped!';
    session.posterStage = 'inclusive-complete';
    session.posterCaption = 'Adam, Maya, and Omar each drew their part on the shared poster.';
    session.suggestedChoices = [];
    session.omarIncluded = true;
    session.markerConflictResolved = true;
    session.canReconsider = false;
    addUnique(session.observableOutcomes, 'All students have an opportunity to participate');
    session.dialogueTurns = [
      { speaker: 'teacher', text: 'Look at our poster — every single voice is on it!' },
      { speaker: 'omar', text: 'We made it together!' }
    ];
    session.immediateConsequence = 'All three students finished the poster together and felt heard.';
    addJournal(session, 'Our Shared Poster', 'Adam, Maya, and Omar all contributed to the finished Room 2B poster.', 'group-poster');
    session.reflectionQuestions = [
      'How did the poster change when everyone got a turn?',
      'What helped you notice that Omar was waiting quietly?'
    ];
    session.realWorldMission = 'Next time you play or draw in a group, check who has not had a turn yet and invite them in.';
    return ['group_celebrate', 'show_star_group'];
  }

  global.KIDVENTURE_TURN_LOCAL = {
    startLocalScenario: startLocalScenario,
    applyLocalAction: applyLocalAction
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

