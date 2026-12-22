// =====================================================================
// Kidventure Career Quest — All Scenario Data & Builders
// Combined cleanly from original Career Quest modules in exact load order.
// =====================================================================

// ---------------------------------------------------------------------
// PART 1: Base Scenarios Data
// ---------------------------------------------------------------------
// Kidventure Career Quest — Phase 2 Reusable Scenario Templates (Local Offline Engine)
// 12 genuinely distinct scenarios (3 each for Doctor, Engineer, Astronaut, Scientist).
// Every scenario uses strictly fictional, safe, supportive day-in-the-life situations:
//   - No medical diagnoses, medication instructions, hazardous emergencies, or dangerous experiments.
//   - Separate ageProfiles ('6-8', '9-10', '11-12') adapt language, consideration count,
//     choice complexity, mentor guidance, visual explanations, consequences, and reflections.
//   - Ready for Phase 3 features (interactiveObjects, selectableMaterials, hintTiers, original ideas)
//     via structured metadata slots without fake buttons or unapproved external AI calls.

(function (global) {
  function makeAgeMap(c68, c910, c1112) {
    return { '6-8': c68, '9-10': c910, '11-12': c1112 };
  }

  // Helper to build a clean scenario with full 12-stage connected day structure
  var CAREER_SCENARIOS = [
    // ======================== DOCTOR (3 Scenarios) ========================
    {
      id: 'doctor-worried-patient',
      careerId: 'doctor',
      title: 'Comfort a Worried Visitor',
      subtitle: 'Help a nervous fictional patient feel heard and calm before their check-in.',
      workplaceName: 'Sunny Clinic Check-In Room',
      sceneSrc: './images/scene-clinic.svg',
      sceneAlt: 'Sunny pastel clinic check-in room with heart poster and window',
      safetyMode: 'healthcare-no-diagnosis',
      durationLabel: '12-step day · Local Engine',
      initialResources: { timeBlocks: 3, comfortItems: 2, teamChecks: 2 },
      initialCharacters: { visitorMood: 'Worried', teamTrust: 'Steady', mentorPose: 'greeting', mentorExpression: 'friendly' },
      initialEnvironment: { roomCalmness: 'Quiet', checkInStatus: 'Waiting' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['comfort-blanket', 'feelings-chart', 'water-cup'],
        selectableMaterials: ['warm-light', 'picture-card', 'quiet-corner'],
        hintTiers: ['Think about how you feel in a new room.', 'Which choice helps someone feel safe first?', 'Listening kindly before rushing builds trust.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Kind Listening',
          considerations: ['Help our visitor feel safe and calm'],
          introLine: 'Our fictional friend Maya feels shy in the clinic room. Let us help her feel cozy!',
          workplaceTip: 'In a clinic, a soft smile and calm voice help people relax.',
          responsibility: 'Welcome Maya kindly and listen before checking the list.',
          morningChallenge: 'Maya hides behind her backpack because the room looks new.',
          morningChoices: [
            {
              id: 'listen-first',
              label: 'Sit softly and ask what makes her feel cozy',
              summary: 'Takes one minute to help Maya relax first.',
              quality: 'strong',
              responsibilityDone: 'Listened kindly to Maya',
              immediateText: 'Maya smiles a little and hugs her stuffed bear. She feels much safer!',
              resourceDelta: { comfortItems: -1 },
              charDelta: { visitorMood: 'Calm', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { roomCalmness: 'Cozy', checkInStatus: 'Ready' },
              issueAdded: null
            },
            {
              id: 'rush-checklist',
              label: 'Read the clipboard list quickly right away',
              summary: 'Finishes paperwork fast, even though Maya is still nervous.',
              quality: 'needs-repair',
              responsibilityDone: 'Read the clinic checklist fast',
              immediateText: 'The list is done, but Maya still looks tense and quiet.',
              resourceDelta: { timeBlocks: -1 },
              charDelta: { visitorMood: 'Still Nervous', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { roomCalmness: 'Rushed', checkInStatus: 'Tense' },
              issueAdded: { id: 'maya-still-nervous', label: 'Maya still feels nervous about the room', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'Because Maya feels calm now, she wants to help pick a friendly sticker for the welcome desk!',
          middayPromptUnresolved: 'Later, Maya still clutches her backpack tightly. Skipping the cozy hello left her feeling unsure.',
          middayChoices: [
            {
              id: 'show-tools-gently',
              label: 'Show the friendly welcome corner at her pace',
              summary: 'Lets Maya feel included in the clinic visit.',
              quality: 'strong',
              resultText: 'Maya laughs when she sees the pastel wall art and feels proud of herself!',
              charDelta: { visitorMood: 'Happy', teamTrust: 'High', mentorPose: 'greeting', mentorExpression: 'smile' },
              envDelta: { roomCalmness: 'Bright & Calm' }
            },
            {
              id: 'wave-and-share',
              label: 'Invite a grown-up helper to sit beside Maya',
              summary: 'Extra kindness makes the room feel welcoming.',
              quality: 'strong',
              resultText: 'With a trusted grown-up nearby, Maya relaxes and waves at everyone.',
              charDelta: { visitorMood: 'Supported', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'friendly' },
              envDelta: { roomCalmness: 'Cozy' }
            }
          ],
          afternoonTask: 'Before Maya heads home, help make a cozy welcome card for the next visitor.',
          repairPrompt: 'Would you like to pause, apologize kindly for rushing earlier, and offer Maya a feelings chart?',
          repairChoices: [
            { id: 'repair-yes', label: 'Offer a warm apology and the feelings chart', resultText: 'Maya brightens up right away! It is always okay to slow down and try again.', repairsIssue: true },
            { id: 'repair-note', label: 'Ask Dr. Samira to help you check in together', resultText: 'Working with Dr. Samira helps Maya feel heard and supported.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'What helped Maya feel safe in the sunny clinic room?',
            'How does smiling and listening help someone who is worried?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Comfort & Time',
          considerations: ['Help Maya feel heard', 'Keep the morning check-in running smoothly'],
          introLine: 'Today we balance kind communication with a busy morning schedule at the check-in room.',
          workplaceTip: 'Doctors explain each simple step aloud so visitors know what happens next.',
          responsibility: 'Introduce yourself clearly, check comfort, and plan a smooth handoff to a grown-up.',
          morningChallenge: 'Maya is nervous and another family is also waiting in the lobby.',
          morningChoices: [
            {
              id: 'calm-plan-both',
              label: 'Greet Maya calmly and let the next family know the wait time',
              summary: 'Balances kindness for Maya with clear updates for others.',
              quality: 'strong',
              responsibilityDone: 'Balanced Maya comfort and lobby update',
              immediateText: 'Both families feel respected. Maya takes a deep breath and smiles!',
              resourceDelta: { timeBlocks: -1, teamChecks: -1 },
              charDelta: { visitorMood: 'Calm & Heard', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { roomCalmness: 'Balanced', checkInStatus: 'On Track' },
              issueAdded: null
            },
            {
              id: 'comfort-only',
              label: 'Spend extra time comforting Maya without updating the lobby',
              summary: 'Maya feels great, though the waiting desk gets confused.',
              quality: 'mixed',
              responsibilityDone: 'Comforted Maya warmly',
              immediateText: 'Maya relaxes completely, but the second family starts wondering when they are next.',
              resourceDelta: { comfortItems: -1 },
              charDelta: { visitorMood: 'Calm', teamTrust: 'Needs Check', mentorPose: 'thinking', mentorExpression: 'curious' },
              envDelta: { roomCalmness: 'Quiet', checkInStatus: 'Delayed' },
              issueAdded: { id: 'lobby-no-update', label: 'Waiting family did not get a schedule update', severity: 'moderate' }
            },
            {
              id: 'skip-comfort',
              label: 'Hurry through the checklist to stay strictly on time',
              summary: 'Saves minutes now, but leaves Maya feeling unheard.',
              quality: 'needs-repair',
              responsibilityDone: 'Checked off morning forms rapidly',
              immediateText: 'The schedule looks fast, yet Maya grows quiet and anxious about asking questions.',
              resourceDelta: { timeBlocks: 0 },
              charDelta: { visitorMood: 'Anxious', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { roomCalmness: 'Rushed', checkInStatus: 'Tense' },
              issueAdded: { id: 'maya-unheard', label: 'Maya did not get a chance to share her worry', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'With both families informed, the team runs smoothly and Maya asks curious questions about the clinic posters.',
          middayPromptUnresolved: 'Because we skipped a key check-in step earlier, midday feels bumpier and someone still needs reassurance.',
          middayChoices: [
            {
              id: 'explain-next-step',
              label: 'Share a clear two-step plan using simple words',
              summary: 'Reduces surprises for everyone waiting.',
              quality: 'strong',
              resultText: 'Knowing what comes next lowers stress across the whole check-in room.',
              charDelta: { visitorMood: 'Confident', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { roomCalmness: 'Organized' }
            },
            {
              id: 'pair-with-helper',
              label: 'Ask a clinic teammate to share updates with the lobby',
              summary: 'Uses teamwork so nobody gets overlooked.',
              quality: 'strong',
              resultText: 'Your teammate handles the lobby update while you stay calm and focused.',
              charDelta: { visitorMood: 'Supported', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'smile' },
              envDelta: { roomCalmness: 'Steady' }
            }
          ],
          afternoonTask: 'Update the welcome board so future visitors can see the simple check-in steps.',
          repairPrompt: 'An earlier morning trade-off left a loose end. How would you like to improve it now?',
          repairChoices: [
            { id: 'repair-update', label: 'Give a kind, honest update and invite questions', resultText: 'Families appreciate honesty and calm kindness! Everything gets back on track.', repairsIssue: true },
            { id: 'repair-team', label: 'Review the check-in order with Dr. Samira to improve next time', resultText: 'Great reflection! Dr. Samira notes your plan for tomorrow morning.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'How did balancing feelings and time change what happened at midday?',
            'Why is giving a short wait-time update helpful to families?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Empathy, Fairness & Communication',
          considerations: ['Build trust with a worried visitor', 'Keep communication fair across families', 'Coordinate clearly with adult teammates'],
          introLine: 'Real clinic days require balancing empathy, time limits, and clear team communication—without ever guessing or diagnosing.',
          workplaceTip: 'Clear handoffs to qualified adults keep every visitor supported and safe.',
          responsibility: 'Design a calm check-in flow that honors emotions while keeping the team informed.',
          morningChallenge: 'Maya is hesitant to speak up, a second family needs an update, and a clinic helper asks for your status note.',
          morningChoices: [
            {
              id: 'full-handoff-plan',
              label: 'Use a calm 3-part check-in: listen, update the lobby, log a neutral note',
              summary: 'Coordinates comfort, fairness, and safe adult handoff.',
              quality: 'strong',
              responsibilityDone: 'Coordinated empathy, update, and adult note',
              immediateText: 'Everyone knows the plan. Maya feels respected and the adult team has accurate, neutral notes.',
              resourceDelta: { timeBlocks: -1, teamChecks: -1 },
              charDelta: { visitorMood: 'Respected', teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { roomCalmness: 'Smooth', checkInStatus: 'Coordinated' },
              issueAdded: null
            },
            {
              id: 'notes-only',
              label: 'Focus mostly on accurate desk notes before checking feelings',
              summary: 'Paperwork is sharp, yet Maya stays uneasy about speaking.',
              quality: 'mixed',
              responsibilityDone: 'Logged neat desk notes',
              immediateText: 'Teammates appreciate the tidy notes, though Maya still feels nervous sharing her worry.',
              resourceDelta: { teamChecks: -1 },
              charDelta: { visitorMood: 'Hesitant', teamTrust: 'Steady', mentorPose: 'thinking', mentorExpression: 'curious' },
              envDelta: { roomCalmness: 'Quiet', checkInStatus: 'Partial' },
              issueAdded: { id: 'trust-gap', label: 'Maya still needs reassurance before talking with a grown-up', severity: 'moderate' }
            },
            {
              id: 'speed-first',
              label: 'Move quickly through both check-ins to save clinic time',
              summary: 'Keeps time blocks intact, but skips listening and clear handoff notes.',
              quality: 'needs-repair',
              responsibilityDone: 'Completed rapid morning greeting',
              immediateText: 'The desk looks fast on paper, but teammates lack context and Maya feels brushed aside.',
              resourceDelta: { timeBlocks: 0 },
              charDelta: { visitorMood: 'Discouraged', teamTrust: 'Low', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { roomCalmness: 'Hurried', checkInStatus: 'Unclear' },
              issueAdded: { id: 'missing-handoff-context', label: 'Incomplete handoff notes created midday confusion', severity: 'high' }
            }
          ],
          middayPromptResolved: 'Your structured morning plan prevents confusion at midday. A new volunteer asks how you kept everyone calm.',
          middayPromptUnresolved: 'The morning shortcut shows up at midday: the clinic helper needs clearer details before welcoming the next family.',
          middayChoices: [
            {
              id: 'neutral-summary',
              label: 'Share a calm, factual update with a qualified adult',
              summary: 'Avoids guessing while ensuring accurate teamwork.',
              quality: 'strong',
              resultText: 'Your adult teammate thanks you for reporting feelings clearly without guessing.',
              charDelta: { visitorMood: 'Supported', teamTrust: 'Very High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { roomCalmness: 'Well-Coordinated' }
            },
            {
              id: 'reset-check-in',
              label: 'Add a 2-minute quiet greeting step to the clinic board',
              summary: 'Fixes the process so future families benefit too.',
              quality: 'strong',
              resultText: 'Small system improvements help the entire clinic stay welcoming on busy days.',
              charDelta: { visitorMood: 'Valued', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { roomCalmness: 'Organized' }
            }
          ],
          afternoonTask: 'Review how you communicated today and identify one habit that protects trust without slowing the team.',
          repairPrompt: 'How would you repair the earlier morning gap so the team and Maya both end the day supported?',
          repairChoices: [
            { id: 'repair-apology-log', label: 'Check back in warmly and update the neutral handoff note', resultText: 'Repairing trust directly builds stronger teams and calmer care.', repairsIssue: true },
            { id: 'repair-mentor-debrief', label: 'Debrief with Dr. Samira to redesign the morning checklist', resultText: 'Turning a mistake into a better checklist shows real leadership.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is it important to report factual comfort notes instead of guessing?',
            'How did one morning trade-off create ripple effects later in the day?'
          ]
        }
      }
    },

    {
      id: 'doctor-communicate-concern',
      careerId: 'doctor',
      title: 'Share a Concern with a Grown-Up',
      subtitle: 'Practice passing a fictional friend’s comfort note to a trusted adult clearly.',
      workplaceName: 'Family Care Desk',
      sceneSrc: './images/scene-clinic.svg',
      sceneAlt: 'Warm family care desk inside a pastel clinic',
      safetyMode: 'healthcare-no-diagnosis',
      durationLabel: '12-step day · Local Engine',
      initialResources: { noteCards: 3, calmMinutes: 2 },
      initialCharacters: { visitorMood: 'Unsure', teamTrust: 'Steady', mentorPose: 'listening', mentorExpression: 'friendly' },
      initialEnvironment: { deskClarity: 'Tidy', messageStatus: 'Pending' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['note-card', 'adult-desk-bell', 'feelings-wheel'],
        selectableMaterials: ['simple-note', 'drawing-card'],
        hintTiers: ['Kids never have to solve health questions alone.', 'Trusted adults need clear, honest details.', 'Short notes are easier to remember!']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Asking a Trusted Adult',
          considerations: ['Share what your friend said with a trusted grown-up'],
          introLine: 'Our story friend Leo says his tummy feels fluttery before school. Let us tell a trusted grown-up!',
          workplaceTip: 'Helpers listen first and then bring a caring grown-up right over.',
          responsibility: 'Remember Leo’s exact words and share them with Dr. Samira.',
          morningChallenge: 'Leo whispers he feels nervous and tired, and does not want to forget to tell someone.',
          morningChoices: [
            {
              id: 'share-clear-words',
              label: 'Walk with Leo to share his exact words with Dr. Samira',
              summary: 'Brings a qualified grown-up in right away.',
              quality: 'strong',
              responsibilityDone: 'Shared Leo’s concern with Dr. Samira',
              immediateText: 'Dr. Samira thanks both of you! Leo feels relieved he did not have to carry the worry alone.',
              resourceDelta: { calmMinutes: -1 },
              charDelta: { visitorMood: 'Relieved', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { deskClarity: 'Clear', messageStatus: 'Delivered' },
              issueAdded: null
            },
            {
              id: 'wait-until-later',
              label: 'Say “Maybe tell someone later” and tidy the desk first',
              summary: 'Leaves the concern waiting until midday.',
              quality: 'needs-repair',
              responsibilityDone: 'Tidied note cards first',
              immediateText: 'The desk looks neat, but Leo still holds onto his worry.',
              resourceDelta: { noteCards: -1 },
              charDelta: { visitorMood: 'Worried', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { deskClarity: 'Tidy', messageStatus: 'Delayed' },
              issueAdded: { id: 'concern-delayed', label: 'Leo’s message still needs to reach a trusted adult', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'Dr. Samira checks in warmly with Leo’s family, and Leo draws a thank-you sun on a note card.',
          middayPromptUnresolved: 'At midday, Leo still looks tired and asks if anyone remembered to tell Dr. Samira.',
          middayChoices: [
            {
              id: 'sit-and-share',
              label: 'Walk together right now to share the note card',
              summary: 'Connects Leo with a helpful adult immediately.',
              quality: 'strong',
              resultText: 'Dr. Samira listens kindly and says asking for help is always the smart choice!',
              charDelta: { visitorMood: 'Safe', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'smile' },
              envDelta: { messageStatus: 'Delivered' }
            },
            {
              id: 'use-feelings-card',
              label: 'Let Leo point to a feelings picture to help explain',
              summary: 'Makes sharing feelings easier when words feel hard.',
              quality: 'strong',
              resultText: 'The feelings picture helps Leo explain in a calm, easy way.',
              charDelta: { visitorMood: 'Understood', teamTrust: 'High', mentorPose: 'greeting', mentorExpression: 'friendly' },
              envDelta: { deskClarity: 'Clear' }
            }
          ],
          afternoonTask: 'Help put fresh note cards on the Family Care Desk so kids can ask for help easily.',
          repairPrompt: 'If a message waits too long, what is the kindest thing to do?',
          repairChoices: [
            { id: 'repair-deliver', label: 'Tell the trusted adult right away and say sorry for waiting', resultText: 'Leo smiles big! Speaking up now makes everything better.', repairsIssue: true },
            { id: 'repair-buddy', label: 'Use a bright helper card so messages are never forgotten', resultText: 'Smart idea! Bright helper cards keep important notes easy to spot.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is it helpful to tell a trusted grown-up right away?',
            'What can help when someone feels shy about speaking?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Accuracy & Kindness',
          considerations: ['Keep the message factual (no guessing)', 'Keep Leo calm while waiting'],
          introLine: 'Passing along a message accurately—without guessing causes—helps adults give the best support.',
          workplaceTip: 'Write down only what the visitor said, not guesses.',
          responsibility: 'Record a neutral, clear note card for Dr. Samira and keep Leo reassured.',
          morningChallenge: 'Leo describes feeling overwhelmed and asks you to promise nothing is wrong.',
          morningChoices: [
            {
              id: 'factual-supportive',
              label: 'Write Leo’s exact words and invite Dr. Samira to listen with him',
              summary: 'Honest, supportive, and safe without guessing.',
              quality: 'strong',
              responsibilityDone: 'Wrote clear note without guessing',
              immediateText: 'Dr. Samira gets the exact info needed, and Leo feels safe knowing an adult is helping.',
              resourceDelta: { noteCards: -1 },
              charDelta: { visitorMood: 'Reassured', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { deskClarity: 'Clear', messageStatus: 'Verified' },
              issueAdded: null
            },
            {
              id: 'guess-answer',
              label: 'Try to guess the cause yourself to cheer Leo up faster',
              summary: 'Means well, but guessing can miss what Leo truly needs.',
              quality: 'needs-repair',
              responsibilityDone: 'Tried to reassure Leo by guessing',
              immediateText: 'Leo feels a bit better for a moment, yet Dr. Samira still lacks the real message.',
              resourceDelta: { calmMinutes: -1 },
              charDelta: { visitorMood: 'Confused', teamTrust: 'Needs Check', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { deskClarity: 'Mixed', messageStatus: 'Incomplete' },
              issueAdded: { id: 'guessed-message', label: 'Message included a guess instead of Leo’s exact words', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Dr. Samira praises your factual note and shows how clear listening saves time for everyone.',
          middayPromptUnresolved: 'At midday, the adult helper notices the message missed Leo’s own words and asks you to double-check.',
          middayChoices: [
            {
              id: 'read-back',
              label: 'Read the note back gently with Leo to confirm accuracy',
              summary: 'Fixes misunderstandings respectfully.',
              quality: 'strong',
              resultText: 'Leo says, “Yes, that is exactly what I meant!”',
              charDelta: { visitorMood: 'Heard', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'smile' },
              envDelta: { deskClarity: 'Clear' }
            },
            {
              id: 'keep-it-simple',
              label: 'Use three short bullet points for the adult handoff',
              summary: 'Makes important updates quick and clear to read.',
              quality: 'strong',
              resultText: 'Short, accurate bullets help Dr. Samira respond calmly right away.',
              charDelta: { visitorMood: 'Supported', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { messageStatus: 'Verified' }
            }
          ],
          afternoonTask: 'Organize the Family Care Desk reminder sheet so helpers know to stick to exact words.',
          repairPrompt: 'How would you fix an unclear or guessed note so Leo gets the right support?',
          repairChoices: [
            { id: 'repair-clarify', label: 'Correct the note with Leo’s exact words and share openly', resultText: 'Honesty fixes mix-ups fast and builds strong trust!', repairsIssue: true },
            { id: 'repair-checklist', label: 'Adopt a “No Guessing” check before passing notes', resultText: 'Dr. Samira adds your rule to the desk guide.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is repeating a person’s exact words safer than guessing?',
            'How can you be comforting and honest at the same time?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Boundaries, Clarity & Privacy',
          considerations: ['Never guess or give medical advice', 'Keep details respectful and private', 'Deliver timely factual updates'],
          introLine: 'Responsible communicators respect privacy, stay within their role, and connect people to qualified adults.',
          workplaceTip: 'Protect privacy: share concerns directly with the authorized adult, not out loud in the lobby.',
          responsibility: 'Handle a sensitive fictional concern privately, accurately, and calmly.',
          morningChallenge: 'Leo whispers a worry near the busy lobby. Another visitor asks curiously what is going on.',
          morningChoices: [
            {
              id: 'private-factual',
              label: 'Protect privacy, note Leo’s words, and hand the note privately to Dr. Samira',
              summary: 'Honors privacy, accuracy, and safe adult boundaries.',
              quality: 'strong',
              responsibilityDone: 'Delivered private factual handoff',
              immediateText: 'Leo trusts you immediately, privacy stays protected, and Dr. Samira responds promptly.',
              resourceDelta: { noteCards: -1 },
              charDelta: { visitorMood: 'Trusted', teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { deskClarity: 'Private & Clear', messageStatus: 'Verified' },
              issueAdded: null
            },
            {
              id: 'speak-too-loud',
              label: 'Explain the note aloud at the busy front desk to save a trip',
              summary: 'Fast delivery, but misses privacy in a shared space.',
              quality: 'needs-repair',
              responsibilityDone: 'Passed concern aloud at the desk',
              immediateText: 'The message arrived quickly, yet Leo looks embarrassed because others overheard.',
              resourceDelta: { calmMinutes: 0 },
              charDelta: { visitorMood: 'Embarrassed', teamTrust: 'Low', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { deskClarity: 'Too Loud', messageStatus: 'Needs Care' },
              issueAdded: { id: 'privacy-slip', label: 'A private concern was shared too loudly in the lobby', severity: 'high' }
            }
          ],
          middayPromptResolved: 'Your careful privacy habit sets a respectful tone across the whole Family Care Desk.',
          middayPromptUnresolved: 'At midday, Leo seems reluctant to share any more thoughts after being overheard earlier.',
          middayChoices: [
            {
              id: 'quiet-space',
              label: 'Invite Leo to use a folded note card at the quiet side table',
              summary: 'Restores comfort and respectful privacy.',
              quality: 'strong',
              resultText: 'Leo smiles in relief and shares his full thoughts comfortably.',
              charDelta: { visitorMood: 'Respected', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'friendly' },
              envDelta: { deskClarity: 'Private & Clear' }
            },
            {
              id: 'role-boundary',
              label: 'Politely remind curious bystanders that visitor details stay private',
              summary: 'Models safe, respectful boundaries calmly.',
              quality: 'strong',
              resultText: 'Everyone nods respectfully, keeping the lobby welcoming for all families.',
              charDelta: { visitorMood: 'Safe', teamTrust: 'Very High', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { deskClarity: 'Protected' }
            }
          ],
          afternoonTask: 'Help set up a “Private Note Tray” at the clinic desk for future visitors.',
          repairPrompt: 'If privacy slips by accident, how can a thoughtful helper rebuild trust?',
          repairChoices: [
            { id: 'repair-apologize-privacy', label: 'Apologize sincerely to Leo and switch to private folded notes', resultText: 'Sincere accountability rebuilds trust better than excuses.', repairsIssue: true },
            { id: 'repair-sign', label: 'Place a gentle “Quiet Care Zone” reminder beside the desk', resultText: 'A thoughtful room design prevents the same slip tomorrow.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why does privacy help people ask for support honestly?',
            'What makes an update both respectful and clearly within your role?'
          ]
        }
      }
    },

    {
      id: 'doctor-coordinate-support',
      careerId: 'doctor',
      title: 'Coordinate Clinic Visitor Support',
      subtitle: 'Organize calm team help when three friendly visitors arrive at once.',
      workplaceName: 'Clinic Welcome Team Hub',
      sceneSrc: './images/scene-clinic.svg',
      sceneAlt: 'Clinic welcome hub with calm seating and pastel boards',
      safetyMode: 'healthcare-no-diagnosis',
      durationLabel: '12-step day · Local Engine',
      initialResources: { helpers: 2, waitingChairs: 3 },
      initialCharacters: { visitorMood: 'Busy', teamTrust: 'Steady', mentorPose: 'pointing', mentorExpression: 'friendly' },
      initialEnvironment: { hubOrder: 'Filling Up', checkInStatus: 'Busy' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['team-board', 'seat-tags', 'quiet-books'],
        selectableMaterials: ['color-tag', 'welcome-sign'],
        hintTiers: ['Teamwork spreads busy tasks evenly.', 'Clear signs help visitors know where to relax.', 'Check in on the calmest flow for everyone.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Sharing Helper Tasks',
          considerations: ['Make sure every visitor has a comfy spot'],
          introLine: 'Three storybook visitors arrived together! Let us team up to make everyone feel welcome.',
          workplaceTip: 'Asking a teammate to help keeps the room happy and calm.',
          responsibility: 'Give each visitor a comfy welcome seat and a friendly greeting.',
          morningChallenge: 'All three visitors walk in at the same time looking for chairs.',
          morningChoices: [
            {
              id: 'share-seats-team',
              label: 'Greet all three kindly and ask a helper to pass picture books',
              summary: 'Uses teamwork so nobody feels left waiting alone.',
              quality: 'strong',
              responsibilityDone: 'Welcomed all three visitors together',
              immediateText: 'Everyone finds a cozy seat and enjoys a picture book while waiting.',
              resourceDelta: { helpers: -1 },
              charDelta: { visitorMood: 'Cozy', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { hubOrder: 'Calm & Tidy', checkInStatus: 'Smooth' },
              issueAdded: null
            },
            {
              id: 'help-one-forget-rest',
              label: 'Only chat with the first visitor and let others figure it out',
              summary: 'First visitor is happy, but two visitors feel unsure where to sit.',
              quality: 'needs-repair',
              responsibilityDone: 'Welcomed the first visitor',
              immediateText: 'The first guest smiles, while the other two stand near the door looking puzzled.',
              resourceDelta: { helpers: 0 },
              charDelta: { visitorMood: 'Mixed', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { hubOrder: 'Crowded Doorway', checkInStatus: 'Uneven' },
              issueAdded: { id: 'doorway-crowded', label: 'Two visitors still need comfy seats and a hello', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'The calm seating plan helps everyone smile and share stories while Dr. Samira greets them.',
          middayPromptUnresolved: 'At midday, the doorway is still a bit crowded because two guests never got a seat sign.',
          middayChoices: [
            {
              id: 'show-cozy-corner',
              label: 'Point warmly to the sunny reading chairs',
              summary: 'Gives every waiting family a clear, comfy spot.',
              quality: 'strong',
              resultText: 'The doorway clears up quickly and everyone settles in happily.',
              charDelta: { visitorMood: 'Relaxed', teamTrust: 'High', mentorPose: 'greeting', mentorExpression: 'smile' },
              envDelta: { hubOrder: 'Calm & Tidy' }
            },
            {
              id: 'pair-helpers',
              label: 'Team up with the helper desk to greet arrivals in pairs',
              summary: 'Makes welcoming twice as smooth.',
              quality: 'strong',
              resultText: 'With two friendly helpers, every guest gets a warm hello!',
              charDelta: { visitorMood: 'Welcomed', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'friendly' },
              envDelta: { checkInStatus: 'Smooth' }
            }
          ],
          afternoonTask: 'Set the chairs back neatly for tomorrow’s clinic families.',
          repairPrompt: 'How can you make sure the visitors by the doorway feel just as welcomed?',
          repairChoices: [
            { id: 'repair-welcome-all', label: 'Walk over with a warm hello and help them pick chairs', resultText: 'Everyone feels included now! Teamwork makes the room shine.', repairsIssue: true },
            { id: 'repair-sign-seat', label: 'Put up a colorful “Cozy Seats Here” arrow', resultText: 'Now every new guest can spot a chair right away.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'How did teaming up make welcoming three visitors easier?',
            'What makes a waiting room feel friendly?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Comfort & Flow',
          considerations: ['Give each visitor what helps them calm down', 'Avoid crowding the doorway'],
          introLine: 'Different visitors need different kinds of comfort. Let us coordinate helpers thoughtfully.',
          workplaceTip: 'A quiet corner and a cheerful book table can both help at the same time.',
          responsibility: 'Match each waiting group with a helpful spot without crowding the desk.',
          morningChallenge: 'One visitor loves quiet reading, one wants a space near the window, and a third needs a seat near the desk.',
          morningChoices: [
            {
              id: 'match-zones',
              label: 'Guide each visitor to a matching zone and post a clear board map',
              summary: 'Fits everyone’s comfort needs smoothly.',
              quality: 'strong',
              responsibilityDone: 'Matched visitors to calm support zones',
              immediateText: 'All three guests feel thought of, and the clinic hub flows effortlessly!',
              resourceDelta: { helpers: -1 },
              charDelta: { visitorMood: 'Comfortable', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { hubOrder: 'Zoned & Calm', checkInStatus: 'Balanced' },
              issueAdded: null
            },
            {
              id: 'same-spot-all',
              label: 'Send everyone to the same corner bench to keep it simple',
              summary: 'Easy to assign, though the quiet visitor gets distracted.',
              quality: 'needs-repair',
              responsibilityDone: 'Grouped all guests on one bench',
              immediateText: 'Nobody is standing, yet the bench feels cramped for three different preferences.',
              resourceDelta: { helpers: 0 },
              charDelta: { visitorMood: 'Crowded', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { hubOrder: 'Cramped', checkInStatus: 'Unbalanced' },
              issueAdded: { id: 'bench-cramped', label: 'Quiet visitor needs a calmer spot away from the chatter', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Your zone map works so well that helpers easily greet two new families without stress.',
          middayPromptUnresolved: 'At midday, the shared bench gets noisy and the quiet visitor covers their ears.',
          middayChoices: [
            {
              id: 'open-quiet-nook',
              label: 'Offer the soft cushion nook by the window',
              summary: 'Balances everyone’s comfort preferences.',
              quality: 'strong',
              resultText: 'Both groups relax happily in spaces that suit them best!',
              charDelta: { visitorMood: 'Calm', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { hubOrder: 'Balanced' }
            },
            {
              id: 'ask-helper-refresh',
              label: 'Have a helper organize a small calm-book basket',
              summary: 'Helps waiting visitors stay engaged quietly.',
              quality: 'strong',
              resultText: 'The calm-book basket turns waiting time into cozy reading time.',
              charDelta: { visitorMood: 'Engaged', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'friendly' },
              envDelta: { hubOrder: 'Peaceful' }
            }
          ],
          afternoonTask: 'Sketch a simple room label key so tomorrow’s helpers know every cozy zone.',
          repairPrompt: 'How could you adjust the seating plan so everyone feels comfortable?',
          repairChoices: [
            { id: 'repair-rezone', label: 'Politely offer quieter seats and spread chairs apart', resultText: 'A tiny layout change makes a huge comfort difference!', repairsIssue: true },
            { id: 'repair-ask-pref', label: 'Ask each visitor whether they prefer quiet or window seating', resultText: 'Asking first helps us match people much better.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why does offering a quiet option matter in a shared room?',
            'How did room zones improve the whole afternoon?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Access, Team Load & Fairness',
          considerations: ['Keep walkways clear and accessible', 'Share helper workload evenly', 'Communicate wait expectations clearly'],
          introLine: 'Coordinating support means planning fair systems so both visitors and teammates stay calm.',
          workplaceTip: 'Leave wide, clear walkways for strollers, wheelchairs, and hurried helpers.',
          responsibility: 'Set up an accessible, fair flow across three clinic zones with two teammates.',
          morningChallenge: 'A busy morning surge fills the hub, blocking part of the walkway while one teammate handles everything alone.',
          morningChoices: [
            {
              id: 'delegate-accessible',
              label: 'Clear the walkway, split zones between two helpers, and share updates',
              summary: 'Balances accessibility, fairness, and clear teamwork.',
              quality: 'strong',
              responsibilityDone: 'Balanced access, staffing, and updates',
              immediateText: 'Walkways stay wide open, teammates avoid burnout, and every guest feels respected!',
              resourceDelta: { helpers: -2 },
              charDelta: { visitorMood: 'Supported', teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { hubOrder: 'Accessible & Smooth', checkInStatus: 'Balanced' },
              issueAdded: null
            },
            {
              id: 'one-helper-only',
              label: 'Keep the walkway mostly open but let one teammate handle all greetings',
              summary: 'Spaces look tidy, yet the teammate grows overwhelmed.',
              quality: 'needs-repair',
              responsibilityDone: 'Tidied chairs without sharing team roles',
              immediateText: 'The lobby looks fine briefly, but your teammate misses updates as more families arrive.',
              resourceDelta: { helpers: -1 },
              charDelta: { visitorMood: 'Waiting Long', teamTrust: 'Low', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { hubOrder: 'Uneven', checkInStatus: 'Bottlenecked' },
              issueAdded: { id: 'helper-overloaded', label: 'One teammate is carrying too many tasks at once', severity: 'high' }
            }
          ],
          middayPromptResolved: 'Your balanced team plan handles midday smoothly, leaving time for extra smiles and check-ins.',
          middayPromptUnresolved: 'By midday, the single helper is stretched thin and two families have not heard an update.',
          middayChoices: [
            {
              id: 'rebalance-roles',
              label: 'Swap into clear roles: one greets, one updates the board',
              summary: 'Fixes the bottleneck with fair teamwork.',
              quality: 'strong',
              resultText: 'Splitting jobs cuts wait confusion in half within minutes.',
              charDelta: { visitorMood: 'Reassured', teamTrust: 'Very High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { checkInStatus: 'Smooth' }
            },
            {
              id: 'accessible-check',
              label: 'Do a quick walkway sweep so strollers and wheelchairs glide through',
              summary: 'Protects access and comfort for every visitor.',
              quality: 'strong',
              resultText: 'Clear walkways make the hub calmer and safer for everyone.',
              charDelta: { visitorMood: 'Welcome', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { hubOrder: 'Accessible & Smooth' }
            }
          ],
          afternoonTask: 'Create a mini shift checklist so tomorrow’s team balances roles from minute one.',
          repairPrompt: 'How do you fix an uneven team workload kindly and effectively?',
          repairChoices: [
            { id: 'repair-share-load', label: 'Step in immediately, thank your teammate, and split duties', resultText: 'Good leaders notice overload and share the load early.', repairsIssue: true },
            { id: 'repair-board', label: 'Post clear role magnets so anyone can jump in cleanly', resultText: 'Visual coordination keeps busy hubs calm and fair.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'How did splitting roles improve both visitor mood and teammate trust?',
            'What makes a clinic waiting hub truly accessible for everyone?'
          ]
        }
      }
    },

    // ======================== ENGINEER (3 Scenarios) ========================
    {
      id: 'engineer-model-bridge',
      careerId: 'engineer',
      title: 'Improve a Model Bridge',
      subtitle: 'Inspect, reinforce, and test a lightweight wooden model bridge over a pretend stream.',
      workplaceName: 'Maker Workshop',
      sceneSrc: './images/scene-workshop.svg',
      sceneAlt: 'Sunny pastel engineering workshop with blueprints and gears',
      safetyMode: 'safe-maker-models',
      durationLabel: '12-step day · Local Engine',
      initialResources: { woodSupports: 3, tapeStrips: 2, testWeights: 2 },
      initialCharacters: { teamTrust: 'Steady', neighborMood: 'Excited', mentorPose: 'pointing', mentorExpression: 'friendly' },
      initialEnvironment: { bridgeStability: 'Untested', walkwayClear: 'Ready' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['blueprint-roll', 'triangle-brace', 'toy-cart'],
        selectableMaterials: ['cardboard-arch', 'craft-sticks', 'foam-block'],
        hintTiers: ['Look at the middle of the bridge first.', 'Triangles spread weight better than flat strips!', 'Test with a light toy before a heavy one.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Test Before Crossing',
          considerations: ['Help the model bridge hold a toy cart safely'],
          introLine: 'We are building a model bridge for a little toy cart! Let us check if it feels sturdy.',
          workplaceTip: 'Engineers test with light toys first so they can fix wobbly spots.',
          responsibility: 'Look under the model bridge before rolling the toy cart across.',
          morningChallenge: 'The middle of the paper bridge bends slightly when you tap it gently.',
          morningChoices: [
            {
              id: 'add-brace-first',
              label: 'Inspect under the bridge and add a folded support',
              summary: 'Fixes the wobbly middle before testing.',
              quality: 'strong',
              responsibilityDone: 'Inspected and braced the model bridge',
              immediateText: 'Nice catch! The folded support makes the bridge feel strong and flat.',
              resourceDelta: { woodSupports: -1 },
              charDelta: { neighborMood: 'Cheering', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { bridgeStability: 'Sturdy' },
              issueAdded: null
            },
            {
              id: 'skip-inspection',
              label: 'Skip the check and roll the toy cart right away',
              summary: 'Skips morning inspection to finish quickly.',
              quality: 'needs-repair',
              responsibilityDone: 'Rolled the toy cart quickly',
              immediateText: 'The cart makes it halfway, then the bridge dips like a soft hammock!',
              resourceDelta: { testWeights: -1 },
              charDelta: { neighborMood: 'Surprised', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { bridgeStability: 'Wobbly' },
              issueAdded: { id: 'bridge-dip', label: 'Skipped inspection left a sag in the middle span', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'Your braced bridge holds the first toy cart easily! Now two toy carts want to pass together.',
          middayPromptUnresolved: 'At midday, the sag from our skipped morning check makes the heavier toy cart tilt!',
          middayChoices: [
            {
              id: 'add-triangle',
              label: 'Add two triangle supports under the sides',
              summary: 'Makes the bridge extra strong for heavier loads.',
              quality: 'strong',
              resultText: 'Triangles lock the bridge flat and both toy carts glide right across!',
              charDelta: { neighborMood: 'Happy', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { bridgeStability: 'Strong' }
            },
            {
              id: 'spread-carts',
              label: 'Send one toy cart across at a time while checking',
              summary: 'Keeps the test gentle and safe.',
              quality: 'strong',
              resultText: 'One at a time keeps the bridge smooth while you plan an even stronger deck.',
              charDelta: { neighborMood: 'Proud', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { bridgeStability: 'Steady' }
            }
          ],
          afternoonTask: 'Sketch a sunny star on the blueprint next to the support that worked best.',
          repairPrompt: 'Would you like to reinforce the sagging middle spot so the bridge finishes strong?',
          repairChoices: [
            { id: 'repair-brace', label: 'Place a fresh folded arch underneath and re-test gently', resultText: 'Yay! Now the toy cart rolls across smoothly with zero wobble.', repairsIssue: true },
            { id: 'repair-check', label: 'Measure both ends with Nadia to balance the weight', resultText: 'Both sides match now—great teamwork!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why did checking under the bridge first help so much?',
            'What shape helped hold the toy carts steady?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Strength & Materials',
          considerations: ['Keep the span sturdy under load', 'Save limited wood supports for later'],
          introLine: 'Every engineer balances strength with limited materials. Let us test smartly!',
          workplaceTip: 'A single well-placed triangle brace can beat piling extra blocks randomly.',
          responsibility: 'Inspect the weak span and pick the best reinforcement using limited supplies.',
          morningChallenge: 'Our model bridge flexes at center span and we only have 3 wood supports for the whole day.',
          morningChoices: [
            {
              id: 'smart-inspection',
              label: 'Inspect flex points and place 1 triangle truss at the center',
              summary: 'Strengthens the weakest point while saving 2 supports.',
              quality: 'strong',
              responsibilityDone: 'Diagnosed flex point with 1 truss',
              immediateText: 'Flex drops right away, and you still have 2 wood supports saved for midday!',
              resourceDelta: { woodSupports: -1 },
              charDelta: { neighborMood: 'Impressed', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { bridgeStability: 'Reinforced' },
              issueAdded: null
            },
            {
              id: 'use-all-supports',
              label: 'Use all 3 wood supports right now to make it extra chunky',
              summary: 'Strong right now, but leaves zero supports for afternoon surprises.',
              quality: 'mixed',
              responsibilityDone: 'Reinforced bridge heavily',
              immediateText: 'The bridge is rock solid this morning, though our workshop crate is now empty of wood supports.',
              resourceDelta: { woodSupports: -3 },
              charDelta: { neighborMood: 'Excited', teamTrust: 'Steady', mentorPose: 'thinking', mentorExpression: 'curious' },
              envDelta: { bridgeStability: 'Heavy' },
              issueAdded: { id: 'no-spare-supports', label: 'All wood supports used before the afternoon side-ramp test', severity: 'moderate' }
            },
            {
              id: 'skip-check-fast',
              label: 'Skip inspection and start loading test weights immediately',
              summary: 'Saves morning minutes, risking a hidden weak seam.',
              quality: 'needs-repair',
              responsibilityDone: 'Tested without inspecting seams',
              immediateText: 'One taped seam peels loose under weight, leaving the deck tilted.',
              resourceDelta: { tapeStrips: -1 },
              charDelta: { neighborMood: 'Unsure', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { bridgeStability: 'Tilted' },
              issueAdded: { id: 'peeled-seam', label: 'Unchecked seam peeled loose during morning test', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Because you saved resources and checked seams, adapting the bridge for a side bike-path model is easy!',
          middayPromptUnresolved: 'At midday, Nadia asks to add a side walkway—and our morning choice affects what supplies we still have!',
          middayChoices: [
            {
              id: 'repurpose-tape',
              label: 'Use folded paper arches + tape strips to spread weight evenly',
              summary: 'Solves the challenge creatively using leftover supplies.',
              quality: 'strong',
              resultText: 'Clever geometry turns simple folded strips into a strong walkway support!',
              charDelta: { neighborMood: 'Delighted', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { bridgeStability: 'Balanced' }
            },
            {
              id: 'light-test-sequence',
              label: 'Test step-by-step from light to medium weights',
              summary: 'Finds the exact point that needs tweaking without wasting supplies.',
              quality: 'strong',
              resultText: 'Step-by-step testing keeps the deck flat and proves your fix works.',
              charDelta: { neighborMood: 'Confident', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { bridgeStability: 'Verified' }
            }
          ],
          afternoonTask: 'Record which design shape held the most weight per wood support used.',
          repairPrompt: 'Time to polish our earlier trade-off! How do you want to improve the model bridge?',
          repairChoices: [
            { id: 'repair-seam', label: 'Re-tape the seam symmetrically and add a gentle test check', resultText: 'Now both edges carry equal weight with zero tilt!', repairsIssue: true },
            { id: 'repair-share', label: 'Redistribute one support from the ends toward the center', resultText: 'Smart re-balancing gives strong support without needing extra wood!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'How did saving spare supports help when a new request arrived at midday?',
            'Why do engineers test gradually instead of all at once?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Load, Budget & Accessibility',
          considerations: ['Keep the span stable under changing loads', 'Budget limited materials across the day', 'Ensure gentle ramp slopes for wheelchairs & strollers'],
          introLine: 'Great engineering bridges are not only strong—they are efficient, testable, and welcoming for every user.',
          workplaceTip: 'Measure both mid-span deflection and approach slope before declaring a design ready.',
          responsibility: 'Run a structured baseline inspection and balance material budget with accessibility.',
          morningChallenge: 'Your blueprint must carry a rolling test cart smoothly while keeping ramp slopes gentle and saving parts for midday feedback.',
          morningChoices: [
            {
              id: 'baseline-truss-budget',
              label: 'Log a baseline flex check, build a triangle truss, and reserve 2 supports',
              summary: 'Protects stability, budget, and future redesign flexibility.',
              quality: 'strong',
              responsibilityDone: 'Completed baseline check and efficient truss',
              immediateText: 'Strong data, minimal flex, and full readiness for community feedback!',
              resourceDelta: { woodSupports: -1 },
              charDelta: { neighborMood: 'Impressed', teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { bridgeStability: 'Optimal', walkwayClear: 'Accessible' },
              issueAdded: null
            },
            {
              id: 'steep-strong',
              label: 'Build a tall arch with low flex, even though the ramps are steep',
              summary: 'Handles weight well, yet strollers and wheelchairs struggle at the ends.',
              quality: 'needs-repair',
              responsibilityDone: 'Built tall arch for weight only',
              immediateText: 'The center holds strong, but the toy wheelchair rolls backward on the steep ramp.',
              resourceDelta: { woodSupports: -2 },
              charDelta: { neighborMood: 'Concerned', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { bridgeStability: 'Strong', walkwayClear: 'Too Steep' },
              issueAdded: { id: 'steep-ramps', label: 'Approach ramps are too steep for smooth wheelchair access', severity: 'high' }
            }
          ],
          middayPromptResolved: 'Your accessible ramps and reserved supports let you add safety railings in record time!',
          middayPromptUnresolved: 'At midday, a community reviewer tests with a wheeled cart and flags the steep approach ramp.',
          middayChoices: [
            {
              id: 'lengthen-ramps',
              label: 'Extend both approach ramps for a gentler slope',
              summary: 'Makes crossing easy and fair for every wheeled user.',
              quality: 'strong',
              resultText: 'Smooth rolling! Both strollers and wheelchairs cross effortlessly.',
              charDelta: { neighborMood: 'Thrilled', teamTrust: 'Very High', mentorPose: 'demonstrating', mentorExpression: 'proud' },
              envDelta: { walkwayClear: 'Accessible' }
            },
            {
              id: 'add-side-guards',
              label: 'Add lightweight edge curbs and test balance again',
              summary: 'Improves guidance while preserving material budget.',
              quality: 'strong',
              resultText: 'Edge curbs guide wheels straight along the deck without wasting supports.',
              charDelta: { neighborMood: 'Confident', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { bridgeStability: 'Verified' }
            }
          ],
          afternoonTask: 'Complete a one-page test summary comparing morning baseline vs. final accessible design.',
          repairPrompt: 'How will you revise the earlier design trade-off before presenting to the neighborhood panel?',
          repairChoices: [
            { id: 'repair-slope', label: 'Lower the arch slightly and extend gentle ramps on both sides', resultText: 'Now strength AND accessibility work together harmoniously!', repairsIssue: true },
            { id: 'repair-feedback-loop', label: 'Invite testers to roll again and confirm zero bumps', resultText: 'Closing the feedback loop is real-world engineering!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is a strong bridge still incomplete if its ramps are too steep?',
            'How did reserving resources give you better options at midday?'
          ]
        }
      }
    },

    {
      id: 'engineer-accessible-playground',
      careerId: 'engineer',
      title: 'Plan an Accessible Playground',
      subtitle: 'Design a park model where kids of different abilities can play together.',
      workplaceName: 'Accessible Park Design Table',
      sceneSrc: './images/scene-workshop.svg',
      sceneAlt: 'Workshop table with colorful park layout blueprints',
      safetyMode: 'safe-maker-models',
      durationLabel: '12-step day · Local Engine',
      initialResources: { pathTiles: 3, shadePanels: 2 },
      initialCharacters: { kidGroupMood: 'Curious', teamTrust: 'Steady', mentorPose: 'greeting', mentorExpression: 'friendly' },
      initialEnvironment: { parkAccess: 'Drafting', playZones: 'Open' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['ramp-tile', 'sensory-panel', 'shade-canopy'],
        selectableMaterials: ['smooth-tile', 'grass-mat', 'wood-chips'],
        hintTiers: ['Can wheels roll smoothly over the path?', 'Shady benches help people rest!', 'Ask what helps everyone join the fun.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Smooth Paths for Everyone',
          considerations: ['Help every friend reach the play area easily'],
          introLine: 'Let us design a park model where every friend—including friends who use wheelchairs—can roll right in!',
          workplaceTip: 'Smooth flat paths help strollers, scooters, and wheelchairs alike.',
          responsibility: 'Choose a surface for the playground path model.',
          morningChallenge: 'We have smooth path tiles and bumpy pretend gravel for the entrance.',
          morningChoices: [
            {
              id: 'smooth-entrance',
              label: 'Lay down smooth path tiles right to the swings and slide',
              summary: 'Easy for wheels and sneakers to move on.',
              quality: 'strong',
              responsibilityDone: 'Built smooth playground entrance',
              immediateText: 'Every little figure rolls smoothly straight to the play spot!',
              resourceDelta: { pathTiles: -1 },
              charDelta: { kidGroupMood: 'Joyful', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { parkAccess: 'Smooth & Open' },
              issueAdded: null
            },
            {
              id: 'bumpy-path',
              label: 'Use bumpy pretend gravel because it looks sparkly',
              summary: 'Pretty at first, yet tricky for rolling wheels.',
              quality: 'needs-repair',
              responsibilityDone: 'Placed bumpy entrance path',
              immediateText: 'The sparkly gravel looks fun, but the toy wheelchair gets stuck at the gate.',
              resourceDelta: { pathTiles: 0 },
              charDelta: { kidGroupMood: 'Stuck', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { parkAccess: 'Bumpy Gate' },
              issueAdded: { id: 'bumpy-gate', label: 'Toy wheelchair cannot roll past the sparkly gravel gate', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'With the entrance open to all, kids ask where they can rest when the pretend sun feels warm.',
          middayPromptUnresolved: 'At midday, friends want to play together—but one friend is still waiting outside the bumpy gate!',
          middayChoices: [
            {
              id: 'add-shade-bench',
              label: 'Place a cool shade canopy beside a friendly bench',
              summary: 'Gives everyone a comfy spot to rest together.',
              quality: 'strong',
              resultText: 'Kids love chatting under the cool pastel shade!',
              charDelta: { kidGroupMood: 'Happy', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { playZones: 'Shady & Cozy' }
            },
            {
              id: 'add-sensory-board',
              label: 'Put a colorful music panel at easy reach height',
              summary: 'Fun whether sitting or standing.',
              quality: 'strong',
              resultText: 'Everyone taps happy tunes together on the reachable panel!',
              charDelta: { kidGroupMood: 'Excited', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'proud' },
              envDelta: { playZones: 'Inclusive' }
            }
          ],
          afternoonTask: 'Wave your blueprint to show the sunny park is ready for every friend.',
          repairPrompt: 'Shall we swap out the bumpy gravel gate for smooth tiles so everyone can play together?',
          repairChoices: [
            { id: 'repair-smooth-gate', label: 'Swap in smooth path tiles across the whole doorway', resultText: 'Woohoo! Every friend rolls inside together!', repairsIssue: true },
            { id: 'repair-ramp-check', label: 'Test the gate again with Nadia’s rolling toy', resultText: 'Zero bumps—smooth sailing into the park!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is a smooth path better than sparkly bumps at a park gate?',
            'What made our playground fun for all friends?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Access & Shade Comfort',
          considerations: ['Connect every zone with smooth routes', 'Provide rest and shade spots'],
          introLine: 'A welcoming park links every zone smoothly and includes calm rest corners.',
          workplaceTip: 'Think about the full trip from the park gate to the play deck and back.',
          responsibility: 'Plan accessible paths plus a shady spot using limited tiles and canopies.',
          morningChallenge: 'Your park layout needs both a smooth entrance and access to the music garden.',
          morningChoices: [
            {
              id: 'loop-path',
              label: 'Connect gate, swings, and music garden with one smooth loop',
              summary: 'Saves tiles while linking all zones seamlessly.',
              quality: 'strong',
              responsibilityDone: 'Linked all zones with smooth loop',
              immediateText: 'Everyone glides from zone to zone with no dead ends!',
              resourceDelta: { pathTiles: -2 },
              charDelta: { kidGroupMood: 'Included', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { parkAccess: 'Connected Loop' },
              issueAdded: null
            },
            {
              id: 'swings-only',
              label: 'Connect only the swings and leave the music garden across grass',
              summary: 'Saves tiles now, but leaves the music garden harder to reach.',
              quality: 'needs-repair',
              responsibilityDone: 'Built short path to swings only',
              immediateText: 'Swings are easy to reach, while the music garden stays cut off by soft grass.',
              resourceDelta: { pathTiles: -1 },
              charDelta: { kidGroupMood: 'Left Out', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { parkAccess: 'Partial' },
              issueAdded: { id: 'music-cutoff', label: 'Music garden has no smooth connector path', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Kids move freely along the loop and ask for a shaded quiet spot to recharge.',
          middayPromptUnresolved: 'At midday, friends head for the music garden, leaving rolling guests behind on the grass.',
          middayChoices: [
            {
              id: 'shade-and-turn',
              label: 'Add a shade canopy beside a wide turning circle',
              summary: 'Lets wheelchairs turn easily while resting out of the sun.',
              quality: 'strong',
              resultText: 'Families cheer for the thoughtful turning space and cool shade!',
              charDelta: { kidGroupMood: 'Relaxed', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { playZones: 'Shaded & Accessible' }
            },
            {
              id: 'clear-symbols',
              label: 'Add simple picture signs so all readers find their way',
              summary: 'Helps younger kids and multilingual families navigate easily.',
              quality: 'strong',
              resultText: 'Clear icons make the whole park welcoming at a glance.',
              charDelta: { kidGroupMood: 'Confident', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'friendly' },
              envDelta: { playZones: 'Clear & Friendly' }
            }
          ],
          afternoonTask: 'Check your park model from gate to shade bench to make sure no zone is isolated.',
          repairPrompt: 'How would you finish the missing connection so no friend is left out of the music garden?',
          repairChoices: [
            { id: 'repair-link-music', label: 'Extend smooth tiles directly to the music garden', resultText: 'Now every zone is part of one joyful loop!', repairsIssue: true },
            { id: 'repair-map-check', label: 'Trace every route with a rolling marker to confirm zero gaps', resultText: 'Testing the whole path catches hidden gaps fast!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'How did connecting every zone change how kids played together?',
            'Why do turning circles and shade matter alongside swings?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Access, Sensory Balance & Budget',
          considerations: ['Continuous step-free routes', 'Active AND quiet sensory zones', 'Smart use of limited tiles and shade panels'],
          introLine: 'Inclusive design considers mobility, sensory comfort, social connection, and material budgets together.',
          workplaceTip: 'Place quiet sensory nooks slightly away from loud slides while keeping them connected by smooth paths.',
          responsibility: 'Balance active play, calm retreats, and continuous access on a tight model budget.',
          morningChallenge: 'We have 3 path tiles and 2 shade panels to serve both energetic climbers and kids sensitive to loud noise.',
          morningChoices: [
            {
              id: 'balanced-zoned-park',
              label: 'Build one central accessible spine linking active play and a quiet shaded nook',
              summary: 'Uses 2 tiles + 1 canopy efficiently while honoring every need.',
              quality: 'strong',
              responsibilityDone: 'Balanced mobility, sensory zones, and budget',
              immediateText: 'Every user finds a welcoming zone, and you still keep reserves for midday feedback!',
              resourceDelta: { pathTiles: -2, shadePanels: -1 },
              charDelta: { kidGroupMood: 'Thriving', teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { parkAccess: 'Step-Free Spine', playZones: 'Balanced' },
              issueAdded: null
            },
            {
              id: 'all-loud-zone',
              label: 'Spend both canopies over the loud central deck only',
              summary: 'Great shade for energetic play, yet no calm retreat exists.',
              quality: 'needs-repair',
              responsibilityDone: 'Shaded only the high-energy zone',
              immediateText: 'The center is cool and busy, though kids wanting a quiet break have nowhere comfortable to go.',
              resourceDelta: { pathTiles: -2, shadePanels: -2 },
              charDelta: { kidGroupMood: 'Overwhelmed', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { parkAccess: 'Open', playZones: 'Too Loud' },
              issueAdded: { id: 'no-quiet-zone', label: 'No calm shaded zone exists for sensory breaks', severity: 'high' }
            }
          ],
          middayPromptResolved: 'At midday, parents ask to add simple picture signs—easy since you kept resources in reserve!',
          middayPromptUnresolved: 'At midday, a tester says the park feels exciting for 10 minutes but exhausting without a calm nook.',
          middayChoices: [
            {
              id: 'edge-seating',
              label: 'Carve out a peaceful corner bench bordered by soft bushes',
              summary: 'Low-cost acoustic buffer that keeps everyone connected.',
              quality: 'strong',
              resultText: 'Kids take quick calm breaths and happily rejoin play when ready!',
              charDelta: { kidGroupMood: 'Balanced', teamTrust: 'Very High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { playZones: 'Active + Calm' }
            },
            {
              id: 'visual-wayfinding',
              label: 'Add color-coded quiet/active icons on the path map',
              summary: 'Empowers kids to pick the zone that fits them best.',
              quality: 'strong',
              resultText: 'Clear choices make the whole park feel thoughtful and respectful.',
              charDelta: { kidGroupMood: 'Empowered', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { parkAccess: 'Well-Guided' }
            }
          ],
          afternoonTask: 'Summarize how budget planning let you serve both active and quiet play needs.',
          repairPrompt: 'How would you rebalance the canopies or layout so quiet-break users feel included?',
          repairChoices: [
            { id: 'repair-move-canopy', label: 'Move one canopy over a quiet side bench with smooth access', resultText: 'Balanced design gives everyone shade AND choice!', repairsIssue: true },
            { id: 'repair-buffer', label: 'Add pastel plant dividers to soften noise near the resting nook', resultText: 'Smart layout turns a busy park into a comfortable shared space.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'How does designing for sensory differences help ALL park visitors?',
            'Why is keeping one resource in reserve smart during community feedback?'
          ]
        }
      }
    },

    {
      id: 'engineer-neighborhood-drainage',
      careerId: 'engineer',
      title: 'Solve a Rainy-Day Drainage Challenge',
      subtitle: 'Keep a pretend park sidewalk dry using smart channels and water-soaking planters.',
      workplaceName: 'Neighborhood Model Table',
      sceneSrc: './images/scene-workshop.svg',
      sceneAlt: 'Engineering table with a pastel neighborhood rain tray model',
      safetyMode: 'safe-maker-models',
      durationLabel: '12-step day · Local Engine',
      initialResources: { rainPlanters: 3, pebbleBags: 2 },
      initialCharacters: { neighborMood: 'Curious', teamTrust: 'Steady', mentorPose: 'thinking', mentorExpression: 'curious' },
      initialEnvironment: { sidewalkDryness: ' Damp', rainFlow: 'Slow' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['rain-tray', 'pebble-channel', 'garden-bed'],
        selectableMaterials: ['sponge-soil', 'smooth-tray', 'pebble-strip'],
        hintTiers: ['Watch which way water flows downhill!', 'Plants and soil soak up gentle rain.', 'Clear leaves from the little tray channel.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Watch Where Water Goes',
          considerations: ['Keep the pretend park walkway puddle-free'],
          introLine: 'A pretend rain shower left puddles on our tiny sidewalk! Let us guide the water safely into garden beds.',
          workplaceTip: 'Pour just a splash of water to watch which way it rolls downhill.',
          responsibility: 'Check where the pretend puddle collects before adding planters.',
          morningChallenge: 'Leaf confetti sits over the tiny drain groove while rain drops start falling.',
          morningChoices: [
            {
              id: 'clear-and-plant',
              label: 'Clear the leaf confetti and place a sponge-soil planter nearby',
              summary: 'Lets water flow straight into thirsty plants!',
              quality: 'strong',
              responsibilityDone: 'Cleared groove and added rain planter',
              immediateText: 'Splash! The water slips past the walkway and waters the happy flowers!',
              resourceDelta: { rainPlanters: -1 },
              charDelta: { neighborMood: 'Smiling', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { sidewalkDryness: 'Dry & Tidy', rainFlow: 'Smooth' },
              issueAdded: null
            },
            {
              id: 'block-with-wall',
              label: 'Put a tiny block right in front of the puddle to hide it',
              summary: 'Water stays trapped behind the block.',
              quality: 'needs-repair',
              responsibilityDone: 'Blocked puddle with a tiny wall',
              immediateText: 'Uh-oh! The water pools behind the block and peeks onto the sidewalk.',
              resourceDelta: { pebbleBags: 0 },
              charDelta: { neighborMood: 'Puzzled', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { sidewalkDryness: 'Splashy', rainFlow: 'Blocked' },
              issueAdded: { id: 'trapped-puddle', label: 'Tiny wall trapped pretend rain on the walkway', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'The sunny flowers drink up the rain, and neighbors ask where to put a second planter.',
          middayPromptUnresolved: 'At midday, the second gentle splash fills up behind the tiny wall even more!',
          middayChoices: [
            {
              id: 'pebble-channel',
              label: 'Make a smooth pebble strip leading downhill to the garden',
              summary: 'Guides water gently where plants need it.',
              quality: 'strong',
              resultText: 'The pretend puddle shrinks right away and flows neatly to the trees!',
              charDelta: { neighborMood: 'Happy', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { sidewalkDryness: 'Dry', rainFlow: 'Guided' }
            },
            {
              id: 'add-flower-bed',
              label: 'Place a bright rain planter at the bottom corner',
              summary: 'Soaks up extra drops like a cozy sponge.',
              quality: 'strong',
              resultText: 'The planter drinks up the splash and keeps sneakers dry!',
              charDelta: { neighborMood: 'Cheering', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { sidewalkDryness: 'Dry' }
            }
          ],
          afternoonTask: 'Check the model one more time with a tiny watering drop to see it sparkle dry.',
          repairPrompt: 'Shall we open up that tiny block wall and send the water to the plants instead?',
          repairChoices: [
            { id: 'repair-open-channel', label: 'Remove the wall and add a friendly pebble channel', resultText: 'Now the sidewalk stays dry and the flowers get a drink!', repairsIssue: true },
            { id: 'repair-sponge-test', label: 'Add a second planter beside the corner and test', resultText: 'Both planters work together smoothly!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why did guiding water to plants work better than blocking it?',
            'What helped you see which way the pretend rain moved?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Flow Path & Soak-Up',
          considerations: ['Keep paths dry downhill', 'Reuse rainwater for plants'],
          introLine: 'Smart drainage turns extra rainwater into a helpful drink for neighborhood greenery.',
          workplaceTip: 'Combining a clear channel with soaking soil beats relying on just one fix.',
          responsibility: 'Map the downhill slope and place planters where water naturally collects.',
          morningChallenge: 'Our rain tray slopes toward the library walkway, with limited planters and pebbles.',
          morningChoices: [
            {
              id: 'slope-plus-planter',
              label: 'Test the slope, clear debris, and place 1 pebble strip + 1 rain planter',
              summary: 'Guides and absorbs water smoothly while saving supplies.',
              quality: 'strong',
              responsibilityDone: 'Mapped slope with channel and planter',
              immediateText: 'Water glides neatly past the walkway and soaks into the garden bed!',
              resourceDelta: { rainPlanters: -1, pebbleBags: -1 },
              charDelta: { neighborMood: 'Relieved', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { sidewalkDryness: 'Dry', rainFlow: 'Balanced' },
              issueAdded: null
            },
            {
              id: 'planter-uphill',
              label: 'Put planters uphill because the sunny corner looks pretty',
              summary: 'Looks cheerful, though downhill water misses the planter completely.',
              quality: 'needs-repair',
              responsibilityDone: 'Placed decorative uphill planter',
              immediateText: 'Water runs straight past the uphill planter and gathers at the lower step.',
              resourceDelta: { rainPlanters: -1 },
              charDelta: { neighborMood: 'Surprised', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { sidewalkDryness: 'Puddled', rainFlow: 'Bypassed' },
              issueAdded: { id: 'uphill-miss', label: 'Uphill planter misses downhill runoff at the lower step', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Your channel passes the midday sprinkle test! Neighbors ask about keeping drains clear in autumn.',
          middayPromptUnresolved: 'At midday, runoff collects at the lower library step right where people step out.',
          middayChoices: [
            {
              id: 'relocate-low',
              label: 'Move a rain planter right to the low spot where puddles gather',
              summary: 'Catches runoff right where gravity sends it.',
              quality: 'strong',
              resultText: 'Gravity does the hard work now—the library step dries fast!',
              charDelta: { neighborMood: 'Impressed', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { sidewalkDryness: 'Dry' }
            },
            {
              id: 'leaf-guard',
              label: 'Add a simple leaf-catcher screen idea to the morning plan',
              summary: 'Stops future puddles before they start.',
              quality: 'strong',
              resultText: 'Keeping leaves out saves neighbors lots of puddle-jumping.',
              charDelta: { neighborMood: 'Confident', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'friendly' },
              envDelta: { rainFlow: 'Protected' }
            }
          ],
          afternoonTask: 'Sketch arrows showing how water travels downhill from sidewalk to garden.',
          repairPrompt: 'How will you reposition the earlier uphill fix so it catches real runoff?',
          repairChoices: [
            { id: 'repair-move-downhill', label: 'Connect a pebble channel to a downhill garden bed', resultText: 'Smart gravity teamwork keeps the path dry!', repairsIssue: true },
            { id: 'repair-retest', label: 'Run a second splash test to confirm zero pooling', resultText: 'Verified dry—ready for the neighborhood showcase!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why does slope matter when placing rain gardens?',
            'How does combining pebbles and soil handle rain better than one alone?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Gravity, Absorption & Maintenance',
          considerations: ['Follow natural elevation slopes', 'Combine fast drainage with slow absorption', 'Plan simple seasonal upkeep'],
          introLine: 'Civil and environmental engineers balance gravity, absorption, and easy upkeep to keep streets dry.',
          workplaceTip: 'Systems that are easy to clear after autumn leaves last much longer.',
          responsibility: 'Design a low-maintenance stormwater model using limited beds and gravel strips.',
          morningChallenge: 'A double-rain test hits the sloping plaza; both the library corner and bus bench risk puddling.',
          morningChoices: [
            {
              id: 'bioswale-system',
              label: 'Trace contours first, add a gravel swale to two downhill rain gardens, save 1 bed',
              summary: 'Handles both spots with capacity left for midday adjustments.',
              quality: 'strong',
              responsibilityDone: 'Built contour-matched rain garden system',
              immediateText: 'Even a heavy pretend rain clears cleanly without flooding the bench or walkway!',
              resourceDelta: { rainPlanters: -2, pebbleBags: -1 },
              charDelta: { neighborMood: 'Impressed', teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { sidewalkDryness: 'Clear', rainFlow: 'Optimized' },
              issueAdded: null
            },
            {
              id: 'sealed-channel-only',
              label: 'Pave a slick straight trough rushing water fast to one corner',
              summary: 'Clears the plaza briefly, yet overflows the corner planter.',
              quality: 'needs-repair',
              responsibilityDone: 'Directed fast runoff to a single corner',
              immediateText: 'The center dries quickly, but the single corner overflows when water arrives all at once.',
              resourceDelta: { pebbleBags: -2 },
              charDelta: { neighborMood: 'Concerned', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { sidewalkDryness: 'Corner Flood', rainFlow: 'Too Fast' },
              issueAdded: { id: 'corner-overflow', label: 'Fast runoff overwhelmed the single corner garden', severity: 'high' }
            }
          ],
          middayPromptResolved: 'With steady absorption, you spend midday designing a quick seasonal sweep card for neighbors.',
          middayPromptUnresolved: 'At midday, the second surge floods the single corner planter because water arrived too quickly.',
          middayChoices: [
            {
              id: 'split-and-slow',
              label: 'Split runoff into two slower gravel strips with sponge beds',
              summary: 'Slows, spreads, and soaks rainwater evenly.',
              quality: 'strong',
              resultText: 'Overflow vanishes! Both gardens soak evenly without washing out soil.',
              charDelta: { neighborMood: 'Delighted', teamTrust: 'Very High', mentorPose: 'demonstrating', mentorExpression: 'proud' },
              envDelta: { rainFlow: 'Slow & Even', sidewalkDryness: 'Dry' }
            },
            {
              id: 'upkeep-plan',
              label: 'Create a 5-minute autumn leaf-sweep check for community helpers',
              summary: 'Keeps the drainage channels working season after season.',
              quality: 'strong',
              resultText: 'Great maintenance turns a one-day model into a lasting community fix!',
              charDelta: { neighborMood: 'Confident', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { rainFlow: 'Sustainable' }
            }
          ],
          afternoonTask: 'Document how slowing water down protects both sidewalks and garden soil.',
          repairPrompt: 'How do you fix a fast single-corner overflow using sustainable design?',
          repairChoices: [
            { id: 'repair-slow-spread', label: 'Add a second planter and curved pebbles to slow flow speed', resultText: 'Slow, spread, soak—textbook stormwater engineering!', repairsIssue: true },
            { id: 'repair-verify-flow', label: 'Re-run the double-rain test and record zero overflow', resultText: 'Clean results confirm your improved design works!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is slowing water down often smarter than pushing it faster?',
            'Why should engineers plan for autumn leaves and upkeep on day one?'
          ]
        }
      }
    },

    // ======================== ASTRONAUT (3 Scenarios) ========================
    {
      id: 'astronaut-organize-supplies',
      careerId: 'astronaut',
      title: 'Organize Mission Supplies',
      subtitle: 'Secure, label, and balance pretend cargo crates inside the orbital bay.',
      workplaceName: 'Orbital Cargo Bay',
      sceneSrc: './images/scene-space-station.svg',
      sceneAlt: 'Cozy pastel space station cargo bay looking out at stars',
      safetyMode: 'safe-fictional-space',
      durationLabel: '12-step day · Local Engine',
      initialResources: { velcroStraps: 3, labelTags: 2 },
      initialCharacters: { crewMood: 'Excited', teamTrust: 'Steady', mentorPose: 'greeting', mentorExpression: 'friendly' },
      initialEnvironment: { bayOrder: 'Unpacked', checklistStatus: 'Open' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['supply-crate', 'label-tag', 'velcro-strap'],
        selectableMaterials: ['color-label', 'soft-pouch', 'net-band'],
        hintTiers: ['Things float away without straps in space!', 'Labels help teammates find items fast.', 'Check the list before closing the crate.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Strap & Label Safely',
          considerations: ['Keep floating gear tucked safely in place'],
          introLine: 'Our space snacks and science notebooks float if we forget to strap them down!',
          workplaceTip: 'A friendly label helps every astronaut find what they need quickly.',
          responsibility: 'Secure the snack pouch and science notebook before mission check.',
          morningChallenge: 'Two crates are open and the gentle crew bell rings for morning check.',
          morningChoices: [
            {
              id: 'strap-and-label',
              label: 'Strap down the pouches and stick bright picture labels on each crate',
              summary: 'Keeps everything neat and easy to find.',
              quality: 'strong',
              responsibilityDone: 'Strapped and labeled mission crates',
              immediateText: 'Nothing drifts away! Commander Theo gives you a sparkling high-five.',
              resourceDelta: { velcroStraps: -1, labelTags: -1 },
              charDelta: { crewMood: 'Proud', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { bayOrder: 'Secured', checklistStatus: 'Complete' },
              issueAdded: null
            },
            {
              id: 'stack-without-straps',
              label: 'Stack the crates quickly without straps to finish faster',
              summary: 'Looks tidy for a second, until things start gently drifting.',
              quality: 'needs-repair',
              responsibilityDone: 'Stacked crates without straps',
              immediateText: 'Oops! A snack pouch gently floats up near the porthole window!',
              resourceDelta: { velcroStraps: 0 },
              charDelta: { crewMood: 'Giggling', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { bayOrder: 'Floating Gear', checklistStatus: 'Incomplete' },
              issueAdded: { id: 'floating-pouch', label: 'Unstrapped snack pouch drifted loose in the cargo bay', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'Your neatly strapped bay helps the crew grab lunch in seconds and start stargazing!',
          middayPromptUnresolved: 'At midday lunch time, the crew has to chase the drifting snack pouch before eating!',
          middayChoices: [
            {
              id: 'check-all-bands',
              label: 'Do a happy buddy-check on every strap together',
              summary: 'Makes sure nothing else drifts loose.',
              quality: 'strong',
              resultText: 'Every crate passes with flying colors!',
              charDelta: { crewMood: 'Safe & Happy', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { bayOrder: 'Secured' }
            },
            {
              id: 'sort-by-color',
              label: 'Group food, tools, and books by pastel color tags',
              summary: 'Makes finding items quick and fun.',
              quality: 'strong',
              resultText: 'Even sleepy astronauts spot their water pouch instantly!',
              charDelta: { crewMood: 'Excited', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'friendly' },
              envDelta: { checklistStatus: 'Complete' }
            }
          ],
          afternoonTask: 'Close the cargo log with a tidy checkmark before bedtime orbit.',
          repairPrompt: 'Shall we catch the floating snack pouch and strap it snugly inside its crate?',
          repairChoices: [
            { id: 'repair-strap-now', label: 'Gently tuck the pouch in and snap two straps closed', resultText: 'Secured safely! Ready for smooth floating!', repairsIssue: true },
            { id: 'repair-buddy-tag', label: 'Add a bright star sticker so everyone sees the strap check', resultText: 'Smart reminder for tomorrow’s cargo crew!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why do astronauts strap things down even when they look neatly stacked?',
            'How do bright labels help a whole crew?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Access & Balance',
          considerations: ['Secure items against drifting', 'Place daily items near the front hatch'],
          introLine: 'Space stations are cozy, so smart packing keeps daily supplies close and rare items tucked deep.',
          workplaceTip: 'Put today’s water and checklists up front so you never have to unpack everything.',
          responsibility: 'Pack daily supplies for fast access while keeping spare gear strapped tightly.',
          morningChallenge: 'We have limited straps and three types of cargo: daily snacks, science tools, and spare blankets.',
          morningChoices: [
            {
              id: 'zone-and-strap',
              label: 'Place daily items up front, blankets in back, and strap every loose latch',
              summary: 'Saves straps and makes lunch quick to reach.',
              quality: 'strong',
              responsibilityDone: 'Packed by frequency and secured latches',
              immediateText: 'Crew grabs daily supplies in two seconds with zero clutter!',
              resourceDelta: { velcroStraps: -2, labelTags: -1 },
              charDelta: { crewMood: 'Focused', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { bayOrder: 'Smartly Zoned', checklistStatus: 'Verified' },
              issueAdded: null
            },
            {
              id: 'buried-daily',
              label: 'Pack daily snacks at the very back behind spare blankets',
              summary: 'Everything is strapped, yet hard to grab at lunch.',
              quality: 'needs-repair',
              responsibilityDone: 'Strapped crates without access order',
              immediateText: 'All latches hold well, though reaching snacks requires moving three crates later.',
              resourceDelta: { velcroStraps: -2 },
              charDelta: { crewMood: 'Mildly Frustrated', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { bayOrder: 'Hard to Reach', checklistStatus: 'Needs Reorder' },
              issueAdded: { id: 'buried-snacks', label: 'Daily snacks are buried behind deep storage blankets', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Your front-hatch layout saves valuable crew minutes for a fun planet observation!',
          middayPromptUnresolved: 'At midday, hungry astronauts must unload three deep crates just to find lunch pouches.',
          middayChoices: [
            {
              id: 'front-rail-swap',
              label: 'Move daily water and snack pouches onto the front clip rail',
              summary: 'Keeps midday energy high and bay tidy.',
              quality: 'strong',
              resultText: 'Tomorrow’s lunch is now one easy grab away!',
              charDelta: { crewMood: 'Happy', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { bayOrder: 'Smartly Zoned' }
            },
            {
              id: 'inventory-card',
              label: 'Clip a quick map showing what lives in each drawer',
              summary: 'Saves teammates from opening every box.',
              quality: 'strong',
              resultText: 'The bay map keeps the whole crew smiling and organized!',
              charDelta: { crewMood: 'Organized', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { checklistStatus: 'Verified' }
            }
          ],
          afternoonTask: 'Update the station supply card with how many straps remain for next week.',
          repairPrompt: 'How do you want to reorganize the deep crates so lunch never slows the crew again?',
          repairChoices: [
            { id: 'repair-swap-front', label: 'Swap snacks to the front drawer and label both sides', resultText: 'Clever swap—zero wasted unpacking tomorrow!', repairsIssue: true },
            { id: 'repair-map', label: 'Hang a color-coded cargo map right by the hatch', resultText: 'Any crew member can locate gear in seconds.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why does putting daily items up front save energy in a small space?',
            'What changed when crates were packed by frequency of use?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Safety, Mass Balance & Inventory',
          considerations: ['Secure all items for microgravity', 'Distribute heavy crates evenly', 'Keep an accurate crew inventory'],
          introLine: 'Cargo officers balance crew safety, even crate balance, and exact inventory counts.',
          workplaceTip: 'Always reserve at least one strap for unexpected mid-mission deliveries.',
          responsibility: 'Execute a balanced, logged cargo pack while saving backup straps.',
          morningChallenge: 'A resupply bundle arrives with heavy water kits, light snacks, and delicate glass-free science sensors.',
          morningChoices: [
            {
              id: 'balanced-logged-pack',
              label: 'Balance heavy kits low-center, cushion sensors, log counts, reserve 1 strap',
              summary: 'Covers safety, balance, inventory, and spare reserves.',
              quality: 'strong',
              responsibilityDone: 'Balanced, cushioned, and logged full manifest',
              immediateText: 'Bay checks hit 100%, and your spare strap stays ready for afternoon science work!',
              resourceDelta: { velcroStraps: -2, labelTags: -2 },
              charDelta: { crewMood: 'Confident', teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { bayOrder: 'Balanced & Logged', checklistStatus: 'Verified' },
              issueAdded: null
            },
            {
              id: 'skip-manifest',
              label: 'Strap everything fast without updating the inventory log',
              summary: 'Physical bay is neat, yet teammates cannot verify supply counts.',
              quality: 'needs-repair',
              responsibilityDone: 'Secured crates without logging quantities',
              immediateText: 'Later, Mission Control asks how many water kits remain—and nobody knows for sure.',
              resourceDelta: { velcroStraps: -3 },
              charDelta: { crewMood: 'Uncertain', teamTrust: 'Low', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { bayOrder: 'Secured', checklistStatus: 'Missing Log' },
              issueAdded: { id: 'missing-manifest', label: 'Unlogged inventory leaves crew unsure of supply counts', severity: 'high' }
            }
          ],
          middayPromptResolved: 'Because your inventory is verified, midday mission planning takes half the usual time!',
          middayPromptUnresolved: 'At midday, the crew has to reopen sealed crates to double-check missing water kit counts.',
          middayChoices: [
            {
              id: 'quick-audit',
              label: 'Run a calm two-person check-and-count audit',
              summary: 'Catches errors quickly when one reads and one writes.',
              quality: 'strong',
              resultText: 'Your two-person count matches cleanly and restores team confidence!',
              charDelta: { crewMood: 'Assured', teamTrust: 'Very High', mentorPose: 'listening', mentorExpression: 'smile' },
              envDelta: { checklistStatus: 'Verified' }
            },
            {
              id: 'label-reserve',
              label: 'Mark one pouch clearly as “Emergency Backup Strap”',
              summary: 'Prevents running out during surprise adjustments.',
              quality: 'strong',
              resultText: 'Reserve planning keeps the whole station calm and ready.',
              charDelta: { crewMood: 'Prepared', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { bayOrder: 'Ready' }
            }
          ],
          afternoonTask: 'Send a concise end-of-day manifest note showing exact stock levels.',
          repairPrompt: 'How will you close the unlogged inventory gap cleanly?',
          repairChoices: [
            { id: 'repair-audit', label: 'Complete the missing tally sheet and tag outside counts', resultText: 'Outside tallies prevent anyone from unpacking crates blindly!', repairsIssue: true },
            { id: 'repair-dual-check', label: 'Adopt a quick two-person sign-off before sealing latches', resultText: 'Buddy verification catches missed items every single time.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'How did skipping the inventory log affect the crew hours later?',
            'Why do astronauts pair up for two-person checklists?'
          ]
        }
      }
    },

    {
      id: 'astronaut-equipment-problem',
      careerId: 'astronaut',
      title: 'Check an Equipment Alert',
      subtitle: 'Stay calm, follow checklists, and inspect a blinking cabin-light alert step by step.',
      workplaceName: 'Station Control Deck',
      sceneSrc: './images/scene-space-station.svg',
      sceneAlt: 'Pastel station control deck with friendly star screens',
      safetyMode: 'safe-fictional-space',
      durationLabel: '12-step day · Local Engine',
      initialResources: { batteryCells: 3, checklistSteps: 2 },
      initialCharacters: { crewMood: 'Alert', teamTrust: 'Steady', mentorPose: 'thinking', mentorExpression: 'curious' },
      initialEnvironment: { cabinLight: 'Blinking', powerLevel: 'Steady' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['control-panel', 'lamp-switch', 'checklist-tablet'],
        selectableMaterials: ['spare-cell', 'dimmer-dial'],
        hintTiers: ['Slow down and read the screen first!', 'Check simple switches before changing big parts.', 'Tell your teammate what you see.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Check Calmly First',
          considerations: ['Read the friendly checklist before tapping buttons'],
          introLine: 'A little pretend reading lamp in the dome is blinking! Let us stay calm and inspect gently.',
          workplaceTip: 'Astronauts pause, breathe, and check step 1 first.',
          responsibility: 'Check the friendly screen checklist before switching parts.',
          morningChallenge: 'The soft star-lamp blinks amber while you finish reading.',
          morningChoices: [
            {
              id: 'read-checklist',
              label: 'Pause, read the lamp checklist, and check the plug',
              summary: 'Finds the simple loose click safely!',
              quality: 'strong',
              responsibilityDone: 'Followed lamp checklist calmly',
              immediateText: 'Click! It was just a gentle loose cable—the cozy lamp glows bright again!',
              resourceDelta: { checklistSteps: -1 },
              charDelta: { crewMood: 'Relieved', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { cabinLight: 'Warm & Steady' },
              issueAdded: null
            },
            {
              id: 'swap-battery-fast',
              label: 'Swap in a brand-new battery without checking first',
              summary: 'Uses a battery cell we might need later.',
              quality: 'needs-repair',
              responsibilityDone: 'Swapped battery without checking',
              immediateText: 'The lamp still blinks softly because the plug was loose—and now we used a spare battery!',
              resourceDelta: { batteryCells: -1 },
              charDelta: { crewMood: 'Puzzled', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { cabinLight: 'Still Blinking' },
              issueAdded: { id: 'loose-plug-left', label: 'Loose lamp plug still needs a calm check', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'With the lamp steady, the crew uses the warm dome for afternoon drawing!',
          middayPromptUnresolved: 'At midday, the dome lamp blinks again because the loose plug was never clicked snug.',
          middayChoices: [
            {
              id: 'click-plug-snug',
              label: 'Follow step 1 calmly and click the lamp plug snugly',
              summary: 'Solves the real problem cleanly.',
              quality: 'strong',
              resultText: 'The star-lamp shines steadily for everyone!',
              charDelta: { crewMood: 'Cheering', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { cabinLight: 'Warm & Steady' }
            },
            {
              id: 'tell-mission-buddy',
              label: 'Tell Commander Theo what you noticed before changing anything else',
              summary: 'Teamwork catches tiny mistakes.',
              quality: 'strong',
              resultText: 'Together you spot the loose plug right away!',
              charDelta: { crewMood: 'Supported', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'friendly' },
              envDelta: { powerLevel: 'Saved' }
            }
          ],
          afternoonTask: 'Place the saved battery cell safely back in its charging dock.',
          repairPrompt: 'How can we fix the blinking lamp and keep our battery power saved?',
          repairChoices: [
            { id: 'repair-check-plug', label: 'Check the plug first and put the battery back on charge', resultText: 'Smart calm thinking fixed the lamp AND saved power!', repairsIssue: true },
            { id: 'repair-step-card', label: 'Tape a cheerful “Check Step 1!” star beside the lamp', resultText: 'Now everyone remembers to inspect before swapping.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why did slowing down help solve the blinking lamp faster?',
            'What is a good first step when something looks surprising?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Diagnosis & Power',
          considerations: ['Find the actual cause calmly', 'Conserve spare battery cells'],
          introLine: 'Checking the simplest cause first saves both time and limited station power.',
          workplaceTip: 'Read the status indicator carefully before replacing equipment.',
          responsibility: 'Diagnose a blinking dome light alert while saving spare cells.',
          morningChallenge: 'A yellow lamp indicator blinks during a busy deck shift; spare battery cells are limited.',
          morningChoices: [
            {
              id: 'inspect-switch-first',
              label: 'Test the toggle and connector before touching spare batteries',
              summary: 'Finds the loose connector with zero wasted power.',
              quality: 'strong',
              responsibilityDone: 'Diagnosed root cause cleanly',
              immediateText: 'Snapping the connector fixes the alert immediately, saving all 3 battery cells!',
              resourceDelta: { checklistSteps: -1 },
              charDelta: { crewMood: 'Confident', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { cabinLight: 'Steady', powerLevel: 'Full' },
              issueAdded: null
            },
            {
              id: 'switch-to-backup',
              label: 'Switch directly to backup battery power to stop the blinking',
              summary: 'Stops the blink for now, while draining backup reserves.',
              quality: 'needs-repair',
              responsibilityDone: 'Switched to backup power early',
              immediateText: 'The light looks fine briefly, though our spare battery gauge drops unexpectedly.',
              resourceDelta: { batteryCells: -1 },
              charDelta: { crewMood: 'Unsure', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { cabinLight: 'Running on Backup', powerLevel: 'Lower' },
              issueAdded: { id: 'backup-drain', label: 'Backup cell is draining because root cause stays unchecked', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Your full battery reserve makes midday science cameras run smoothly with zero worry!',
          middayPromptUnresolved: 'At midday, the science camera needs power—and our spare gauge is lower than planned.',
          middayChoices: [
            {
              id: 'dim-and-check',
              label: 'Inspect the main connector calmly and restore normal power',
              summary: 'Stops the unnecessary backup drain immediately.',
              quality: 'strong',
              resultText: 'Main power returns smoothly and the backup cell rests ready!',
              charDelta: { crewMood: 'Proud', teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { powerLevel: 'Recovered' }
            },
            {
              id: 'log-observation',
              label: 'Note the exact blink pattern in the crew log for review',
              summary: 'Helps teammates spot patterns faster next time.',
              quality: 'strong',
              resultText: 'Clear logs help engineers keep the station running brightly.',
              charDelta: { crewMood: 'Organized', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { cabinLight: 'Monitored' }
            }
          ],
          afternoonTask: 'Verify power readings across all three dome corners before evening shift.',
          repairPrompt: 'How do you fix the early backup drain so the science team stays powered?',
          repairChoices: [
            { id: 'repair-main-line', label: 'Inspect the loose latch and switch cleanly back off backup', resultText: 'Power levels bounce back—great troubleshooting!', repairsIssue: true },
            { id: 'repair-checklist-order', label: 'Place “Check Connector First” at the top of the deck card', resultText: 'Clear order stops quick fixes from wasting reserves.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is fixing the root cause better than staying on backup power?',
            'How did saving batteries help the science team later?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Diagnostics, Power & Team Status',
          considerations: ['Follow logical diagnostic order', 'Preserve station power margin', 'Keep the crew calmly informed'],
          introLine: 'On a real station, calm troubleshooting protects both limited power and crew trust.',
          workplaceTip: 'Change one variable at a time and announce each step clearly to your crew.',
          responsibility: 'Isolate a minor lighting sensor alert without disrupting midday experiments.',
          morningChallenge: 'The dome lamp flashes amber while your crewmate awaits a status call on the science deck.',
          morningChoices: [
            {
              id: 'isolate-and-brief',
              label: 'Log the blink code, inspect the connector calmly, and brief your crewmate',
              summary: 'Solves the cause, protects power margin, and preserves trust.',
              quality: 'strong',
              responsibilityDone: 'Isolated alert and briefed team clearly',
              immediateText: 'You catch a loose latch in 60 seconds, keep 100% power margin, and your crewmate stays calm!',
              resourceDelta: { checklistSteps: -1 },
              charDelta: { crewMood: 'Focused', teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { cabinLight: 'Verified', powerLevel: 'Full' },
              issueAdded: null
            },
            {
              id: 'mute-without-brief',
              label: 'Mute the alert indicator silently without logging or briefing',
              summary: 'Quiets the room momentarily, hiding the issue from teammates.',
              quality: 'needs-repair',
              responsibilityDone: 'Muted indicator without investigation',
              immediateText: 'The deck feels quiet briefly, but teammates assume the lamp is healthy when it is not.',
              resourceDelta: { batteryCells: -1 },
              charDelta: { crewMood: 'Confused', teamTrust: 'Low', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { cabinLight: 'Unverified', powerLevel: 'Dropping' },
              issueAdded: { id: 'hidden-alert', label: 'Muted indicator left the team unaware of an active issue', severity: 'high' }
            }
          ],
          middayPromptResolved: 'Your clear briefing lets the science deck run uninterrupted with a glowing, reliable dome.',
          middayPromptUnresolved: 'At midday, the muted alert leaves a teammate surprised when the reading lamp dims during their log.',
          middayChoices: [
            {
              id: 'transparent-brief',
              label: 'Share an honest update, inspect the latch, and restore normal glow',
              summary: 'Fixes both the hardware check and crew transparency.',
              quality: 'strong',
              resultText: 'Your honest update earns immediate respect and solves the dip!',
              charDelta: { crewMood: 'Trusted', teamTrust: 'Very High', mentorPose: 'listening', mentorExpression: 'smile' },
              envDelta: { cabinLight: 'Verified', powerLevel: 'Stable' }
            },
            {
              id: 'post-diagnostic',
              label: 'Post a clear 3-step troubleshooting flow on the deck wall',
              summary: 'Eliminates guesswork for every shift.',
              quality: 'strong',
              resultText: 'Shared procedures turn individual lessons into station strength.',
              charDelta: { crewMood: 'Confident', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { powerLevel: 'Protected' }
            }
          ],
          afternoonTask: 'Close the shift with a crisp status note confirming power margin and latch status.',
          repairPrompt: 'How do you rebuild trust after muting an alert earlier?',
          repairChoices: [
            { id: 'repair-honest-log', label: 'Be transparent with the crew, fix the root latch, and re-enable alert', resultText: 'Transparency + solid diagnostics keep crews safe and strong.', repairsIssue: true },
            { id: 'repair-rule', label: 'Commit to “Inspect & Brief Before Clearing” on future shifts', resultText: 'Great habit! Clear communication prevents surprises.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is muting a warning without checking riskier than pausing to read it?',
            'How does honest status sharing support a teammate’s work?'
          ]
        }
      }
    },

    {
      id: 'astronaut-team-activity',
      careerId: 'astronaut',
      title: 'Plan a Zero-Gravity Team Activity',
      subtitle: 'Design a fair, calming crew game using limited shared lounge resources.',
      workplaceName: 'Crew Lounge Dome',
      sceneSrc: './images/scene-space-station.svg',
      sceneAlt: 'Warm pastel crew lounge dome with star views',
      safetyMode: 'safe-fictional-space',
      durationLabel: '12-step day · Local Engine',
      initialResources: { softBalls: 2, musicMinutes: 2, freeMinutes: 2 },
      initialCharacters: { crewMood: 'Tired', teamTrust: 'Steady', mentorPose: 'greeting', mentorExpression: 'friendly' },
      initialEnvironment: { domeVibe: 'Quiet', fairness: 'Open' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['star-map', 'soft-ball', 'music-player'],
        selectableMaterials: ['story-cards', 'soft-foam-ball'],
        hintTiers: ['Make sure everyone can play together!', 'Floating games stay gentle and safe.', 'Ask teammates what feels fun today.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Everyone Gets a Turn',
          considerations: ['Pick a cozy floating activity all three friends enjoy'],
          introLine: 'After a busy morning, our crew wants a gentle space game where every friend gets a turn!',
          workplaceTip: 'Soft floating games keep the dome safe and giggly.',
          responsibility: 'Ask each teammate what kind of fun helps them relax.',
          morningChallenge: 'One astronaut wants music, one wants a story, and one wants a soft catch game.',
          morningChoices: [
            {
              id: 'ask-and-mix',
              label: 'Pick soft floating catch with quiet space music so everyone joins',
              summary: 'Mixes gentle movement and cozy tunes.',
              quality: 'strong',
              responsibilityDone: 'Asked crew and combined calm ideas',
              immediateText: 'Everyone giggles floating after the slow foam ball while soft music plays!',
              resourceDelta: { softBalls: -1, musicMinutes: -1 },
              charDelta: { crewMood: 'Giggly', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { domeVibe: 'Cheerful', fairness: 'High' },
              issueAdded: null
            },
            {
              id: 'pick-only-one',
              label: 'Pick your own favorite game without asking the crew',
              summary: 'Skips asking teammates what they feel like doing.',
              quality: 'needs-repair',
              responsibilityDone: 'Picked one activity solo',
              immediateText: 'One friend plays eagerly while the other two drift quietly by the window.',
              resourceDelta: { freeMinutes: -1 },
              charDelta: { crewMood: 'Mixed', teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { domeVibe: 'Uneven', fairness: 'Low' },
              issueAdded: { id: 'crew-left-out', label: 'Two crewmates still want a turn choosing', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'Because everyone felt heard, the crew laughs together and shares cozy star stories!',
          middayPromptUnresolved: 'At midday, two crewmates still look sleepy because their ideas were skipped.',
          middayChoices: [
            {
              id: 'story-circle',
              label: 'Float in a cozy circle and trade favorite planet wishes',
              summary: 'Every single astronaut gets a speaking turn.',
              quality: 'strong',
              resultText: 'Everyone smiles big hearing each friend’s favorite star wish!',
              charDelta: { crewMood: 'Connected', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'smile' },
              envDelta: { fairness: 'High' }
            },
            {
              id: 'take-turns-dj',
              label: 'Let each astronaut pick one calm song',
              summary: 'Shares the joy fairly across the crew.',
              quality: 'strong',
              resultText: 'Everyone dances gently in slow space loops!',
              charDelta: { crewMood: 'Happy', teamTrust: 'High', mentorPose: 'greeting', mentorExpression: 'friendly' },
              envDelta: { domeVibe: 'Warm' }
            }
          ],
          afternoonTask: 'Tuck the soft ball into its velcro pocket before dinner.',
          repairPrompt: 'How would you invite the two quiet crewmates right back into the fun?',
          repairChoices: [
            { id: 'repair-let-choose', label: 'Ask them to pick the next gentle game together', resultText: 'Big smiles all around—fair turns make teams sparkle!', repairsIssue: true },
            { id: 'repair-apology-circle', label: 'Say sorry for not asking earlier and start a story turn', resultText: 'Kind honesty brings everyone right back together!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'How did asking everyone first change the mood of the crew?',
            'Why is taking turns extra important when living together in space?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Fairness & Energy',
          considerations: ['Include every crewmate’s preference', 'Keep energy calm before afternoon work'],
          introLine: 'A great crew planner balances fun, fairness, and keeping enough energy for afternoon tasks.',
          workplaceTip: 'Mix one active round with one relaxing wind-down round.',
          responsibility: 'Schedule a short crew break using limited lounge minutes and gear.',
          morningChallenge: 'Your crew has just 2 break blocks and three different activity wishes.',
          morningChoices: [
            {
              id: 'two-round-blend',
              label: 'Run a 1-block soft floating game, then 1-block calm star story',
              summary: 'Gives everyone a favorite AND leaves energy steady.',
              quality: 'strong',
              responsibilityDone: 'Balanced active and calm break blocks',
              immediateText: 'Crew energy bounces right back without getting too rowdy for afternoon work!',
              resourceDelta: { softBalls: -1, freeMinutes: -2 },
              charDelta: { crewMood: 'Recharged', teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { domeVibe: 'Balanced', fairness: 'High' },
              issueAdded: null
            },
            {
              id: 'all-high-energy',
              label: 'Spend both blocks on nonstop fast floating tag',
              summary: 'Super energetic, though tired crewmates get bumped out.',
              quality: 'needs-repair',
              responsibilityDone: 'Ran high-energy tag only',
              immediateText: 'Two astronauts feel breathless while the quiet crewmate sits out the whole break.',
              resourceDelta: { freeMinutes: -2 },
              charDelta: { crewMood: 'Over-Tired', teamTrust: 'Needs Check', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { domeVibe: 'Chaotic', fairness: 'Low' },
              issueAdded: { id: 'overtired-crew', label: 'Quiet crewmate missed out and team feels wiped out', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Your recharged team breezes through afternoon checklist practice with big grins.',
          middayPromptUnresolved: 'At midday, crew focus feels low because the break left everyone tired and uneven.',
          middayChoices: [
            {
              id: 'calm-breath-music',
              label: 'Take 2 quiet minutes gazing at Earth with gentle music',
              summary: 'Resets crew energy calmly and together.',
              quality: 'strong',
              resultText: 'Breathing together brings calm focus straight back to the dome.',
              charDelta: { crewMood: 'Calm', teamTrust: 'High', mentorPose: 'listening', mentorExpression: 'smile' },
              envDelta: { domeVibe: 'Peaceful' }
            },
            {
              id: 'rotate-lead',
              label: 'Let the quiet crewmate lead the afternoon team warm-up',
              summary: 'Restores fairness and lifts morale.',
              quality: 'strong',
              resultText: 'Their calm trivia game makes everyone laugh and refocus!',
              charDelta: { crewMood: 'Included', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { fairness: 'Restored' }
            }
          ],
          afternoonTask: 'Post a balanced “Active + Calm” break wheel on the lounge board.',
          repairPrompt: 'How would you rebalance the break so every astronaut leaves refreshed?',
          repairChoices: [
            { id: 'repair-cool-down', label: 'Add a quiet wind-down round chosen by the teammate who sat out', resultText: 'Now everyone gets both fun and real rest!', repairsIssue: true },
            { id: 'repair-wheel', label: 'Build a fair turn wheel for the rest of the mission', resultText: 'Predictable turns keep morale high all week long!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is a calm wind-down useful after an exciting game?',
            'How did balancing two wishes keep the afternoon smooth?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Morale, Inclusion & Resources',
          considerations: ['Honor introverted and energetic crew styles', 'Stay within time & gear budgets', 'Support afternoon mission focus'],
          introLine: 'On long missions, team morale depends on inclusive planning that respects limited time and energy.',
          workplaceTip: 'Co-designing schedules together boosts follow-through far better than top-down picks.',
          responsibility: 'Plan an inclusive crew routine with limited minutes, music slots, and foam gear.',
          morningChallenge: 'Half the crew wants active movement, half wants quiet journaling, and afternoon docking sims start soon.',
          morningChoices: [
            {
              id: 'choice-stations',
              label: 'Split 2 gentle stations (floating toss + quiet music view) then regroup',
              summary: 'Honors both energy styles within time and gear limits.',
              quality: 'strong',
              responsibilityDone: 'Co-designed dual-station crew break',
              immediateText: 'Everyone recharges their way and regroups energized for the simulation!',
              resourceDelta: { softBalls: -1, musicMinutes: -1, freeMinutes: -2 },
              charDelta: { crewMood: 'Energized', teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { domeVibe: 'Respectful', fairness: 'High' },
              issueAdded: null
            },
            {
              id: 'force-single-mode',
              label: 'Mandate one loud group game so everyone does the exact same thing',
              summary: 'Simple to announce, yet frustrates tired teammates.',
              quality: 'needs-repair',
              responsibilityDone: 'Assigned single loud group break',
              immediateText: 'Morale splits—half laugh, while half feel unheard right before focused team tasks.',
              resourceDelta: { musicMinutes: -2, freeMinutes: -2 },
              charDelta: { crewMood: 'Split', teamTrust: 'Low', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { domeVibe: 'Strained', fairness: 'Low' },
              issueAdded: { id: 'morale-split', label: 'Half the crew felt unheard before the afternoon simulation', severity: 'high' }
            }
          ],
          middayPromptResolved: 'High crew trust powers an effortless afternoon simulation with smooth handoffs.',
          middayPromptUnresolved: 'At midday, team communication feels stiffer because earlier break preferences were ignored.',
          middayChoices: [
            {
              id: 'crew-retro',
              label: 'Hold a quick 1-minute vote asking what everyone needs next',
              summary: 'Gives quiet voices an equal say immediately.',
              quality: 'strong',
              resultText: 'Team warmth returns once everyone knows their preferences count.',
              charDelta: { crewMood: 'Heard', teamTrust: 'Very High', mentorPose: 'listening', mentorExpression: 'smile' },
              envDelta: { fairness: 'Restored' }
            },
            {
              id: 'prep-quiet-nook',
              label: 'Reserve the star-window nook for quiet recharge breaks',
              summary: 'Prevents future mismatches on busy mission days.',
              quality: 'strong',
              resultText: 'Having clear options lowers tension across the entire station.',
              charDelta: { crewMood: 'Balanced', teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { domeVibe: 'Harmonious' }
            }
          ],
          afternoonTask: 'Draft next week’s flexible crew break template with both active and quiet choices.',
          repairPrompt: 'How do you rebuild morale when a group plan left teammates out?',
          repairChoices: [
            { id: 'repair-listen-vote', label: 'Acknowledge the miss openly and co-pick tomorrow’s options', resultText: 'Shared ownership turns a rough morning into a stronger crew!', repairsIssue: true },
            { id: 'repair-flexible', label: 'Offer opt-in stations instead of one-size-fits-all rules', resultText: 'Flexible structure keeps diverse teams thriving.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why does “fair” sometimes mean offering two choices instead of one?',
            'How does team morale affect focus on serious tasks later?'
          ]
        }
      }
    },

    // ======================== SCIENTIST (3 Scenarios) ========================
    {
      id: 'scientist-plant-growth',
      careerId: 'scientist',
      title: 'Investigate Plant Growth',
      subtitle: 'Observe sunny seedlings carefully and run a fair, gentle watering test.',
      workplaceName: 'Sunny Greenhouse Lab',
      sceneSrc: './images/scene-science-lab.svg',
      sceneAlt: 'Bright pastel greenhouse and science lab with plants and beakers',
      safetyMode: 'safe-everyday-science',
      durationLabel: '12-step day · Local Engine',
      initialResources: { waterCups: 3, notebookPages: 2 },
      initialCharacters: { mentorTrust: 'Steady', plantMood: 'Thirsty?', mentorPose: 'demonstrating', mentorExpression: 'curious' },
      initialEnvironment: { seedlingHealth: 'Needs Check', testFairness: 'Open' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['seedling-pots', 'watering-can', 'sun-chart'],
        selectableMaterials: ['sunny-shelf', 'shade-shelf', 'water-dropper'],
        hintTiers: ['Look at the soil before adding water!', 'Compare two pots by changing just one thing.', 'Draw or write what you see honestly.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Look First, Water Gently',
          considerations: ['Check which pot feels dry before pouring water'],
          introLine: 'Our two little classroom bean sprouts look different today! Let us observe them like detectives.',
          workplaceTip: 'Touch the soil gently and peek at the leaves first.',
          responsibility: 'Check Pot A and Pot B before picking up the watering can.',
          morningChallenge: 'Pot A looks dry and droopy; Pot B already looks damp and dark.',
          morningChoices: [
            {
              id: 'check-then-water-a',
              label: 'Observe both pots and give gentle water only to dry Pot A',
              summary: 'Helps the thirsty plant without soaking the damp one.',
              quality: 'strong',
              responsibilityDone: 'Checked soil and watered Pot A gently',
              immediateText: 'Pot A perks right up while Pot B stays cozy and just right!',
              resourceDelta: { waterCups: -1 },
              charDelta: { mentorTrust: 'High', plantMood: 'Perky!', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { seedlingHealth: 'Happy & Green', testFairness: 'Fair' },
              issueAdded: null
            },
            {
              id: 'pour-both-fast',
              label: 'Pour lots of water into both pots without checking first',
              summary: 'Too much water makes Pot B soggy.',
              quality: 'needs-repair',
              responsibilityDone: 'Watered both pots without checking',
              immediateText: 'Oops! Pot B has a tiny puddle sitting right on top of its soil.',
              resourceDelta: { waterCups: -2 },
              charDelta: { mentorTrust: 'Steady', plantMood: 'Too Soggy', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { seedlingHealth: 'Overwatered', testFairness: 'Mixed' },
              issueAdded: { id: 'soggy-pot-b', label: 'Pot B got soggy from skipping the soil check', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'Both seedlings glow in the sunny window! Let us draw their tiny leaves in the lab book.',
          middayPromptUnresolved: 'At midday, Pot B still looks extra soggy on its saucer.',
          middayChoices: [
            {
              id: 'move-to-breeze',
              label: 'Pour off the saucer puddle gently and give Pot B sunny air',
              summary: 'Helps the soil dry out comfortably.',
              quality: 'strong',
              resultText: 'Pot B breathes easier and stands tall again!',
              charDelta: { mentorTrust: 'High', plantMood: 'Recovering', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { seedlingHealth: 'Steady' }
            },
            {
              id: 'draw-leaves',
              label: 'Sketch both pots in your sunny science notebook',
              summary: 'Helps remember how each plant looked today.',
              quality: 'strong',
              resultText: 'Your colorful leaf sketches show real detective eyes!',
              charDelta: { mentorTrust: 'High', plantMood: 'Happy', mentorPose: 'demonstrating', mentorExpression: 'friendly' },
              envDelta: { testFairness: 'Logged' }
            }
          ],
          afternoonTask: 'Set a tiny sun sticker next to the window spot both sprouts loved best.',
          repairPrompt: 'Shall we gently tip off the extra saucer water and check soil first next time?',
          repairChoices: [
            { id: 'repair-tip-saucer', label: 'Tip out extra water and place a sunny reminder tag', resultText: 'Great save! Checking first keeps plants smiling.', repairsIssue: true },
            { id: 'repair-ask-maya', label: 'Measure soil dampness with Dr. Maya using a wooden craft stick', resultText: 'Smart detective trick for healthy seedlings!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why did checking the soil first matter?',
            'How can you tell when a plant already has enough water?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Fair Test & Records',
          considerations: ['Change only one thing at a time', 'Record observations clearly'],
          introLine: 'A fair science test changes just ONE condition so you know what truly made the difference.',
          workplaceTip: 'Keep both pots’ water identical if you are testing sunlight!',
          responsibility: 'Set up a fair sunlight comparison between Pot A and Pot B.',
          morningChallenge: 'We want to know if seedlings grow taller on the sunny shelf or the shady shelf.',
          morningChoices: [
            {
              id: 'one-variable',
              label: 'Give both pots the exact same water and test ONLY sun vs. shade',
              summary: 'Creates a true fair test with clear results.',
              quality: 'strong',
              responsibilityDone: 'Designed fair one-variable plant test',
              immediateText: 'Awesome science! Now any height change points clearly to sunlight!',
              resourceDelta: { waterCups: -1, notebookPages: -1 },
              charDelta: { mentorTrust: 'High', plantMood: 'Thriving', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { seedlingHealth: 'Healthy', testFairness: 'True Fair Test' },
              issueAdded: null
            },
            {
              id: 'change-both',
              label: 'Give sunny Pot A extra water AND move shady Pot B into a dark box',
              summary: 'Changes water AND light at the same time.',
              quality: 'needs-repair',
              responsibilityDone: 'Changed both light and water together',
              immediateText: 'Later, we will not know whether light OR extra water caused the difference!',
              resourceDelta: { waterCups: -2 },
              charDelta: { mentorTrust: 'Needs Check', plantMood: 'Mixed', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { seedlingHealth: 'Uneven', testFairness: 'Unfair Test' },
              issueAdded: { id: 'two-variables', label: 'Changing water and light together made results unclear', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Your fair-test chart clearly tracks leaf direction and steady moisture!',
          middayPromptUnresolved: 'At midday, classmates look at the chart and ask: “Wait, did sunlight or extra water win?”',
          middayChoices: [
            {
              id: 'measure-height',
              label: 'Measure both stems gently with a ruler and write exact numbers',
              summary: 'Adds clear facts to your science log.',
              quality: 'strong',
              resultText: 'Numbers make comparing day 1 and day 2 super easy!',
              charDelta: { mentorTrust: 'High', plantMood: 'Measured', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { testFairness: 'Documented' }
            },
            {
              id: 'label-pots',
              label: 'Mark exact water spoonfuls right on each pot tag',
              summary: 'Stops accidental mismatches tomorrow.',
              quality: 'strong',
              resultText: 'Clear tags keep your whole lab team synced!',
              charDelta: { mentorTrust: 'High', plantMood: 'Organized', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { testFairness: 'Controlled' }
            }
          ],
          afternoonTask: 'Share one clear sentence about what you actually observed—not just what you guessed.',
          repairPrompt: 'How do you reset a test when two things changed at once?',
          repairChoices: [
            { id: 'repair-reset-fair', label: 'Match water amounts equally and start a clean Day 1 note', resultText: 'Real scientists love honest resets—now your test is trustworthy!', repairsIssue: true },
            { id: 'repair-label-note', label: 'Note “mixed test” honestly in the log before retrying', resultText: 'Honest records help everyone learn faster!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why does changing two things at once confuse a science test?',
            'How does writing honest notes help future scientists?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Controls, Repeats & Evidence',
          considerations: ['Keep a controlled baseline pot', 'Log measurable evidence', 'Avoid jumping to conclusions too early'],
          introLine: 'Strong investigations rely on fair controls, exact notes, and patience before claiming conclusions.',
          workplaceTip: 'One sunny afternoon observation is a clue—not yet proof!',
          responsibility: 'Plan a controlled seedling comparison with repeatable measurements.',
          morningChallenge: 'We want to compare sunny window growth vs. indirect shelf light using just 2 notebook pages and 3 water cups.',
          morningChoices: [
            {
              id: 'controlled-plan',
              label: 'Set equal water & soil, measure baseline height, and define a 5-day log',
              summary: 'Clean control, measurable baseline, and patient timeline.',
              quality: 'strong',
              responsibilityDone: 'Established controlled multi-day plant study',
              immediateText: 'Your lab sheet is crystal clear—every measurement will be meaningful!',
              resourceDelta: { waterCups: -1, notebookPages: -1 },
              charDelta: { mentorTrust: 'Very High', plantMood: 'Monitored', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { seedlingHealth: 'Optimal', testFairness: 'Controlled' },
              issueAdded: null
            },
            {
              id: 'claim-early',
              label: 'Skip baseline height and announce “Sun ALWAYS wins!” after 1 hour',
              summary: 'Skips baseline measurement and jumps to conclusions.',
              quality: 'needs-repair',
              responsibilityDone: 'Announced early guess without baseline',
              immediateText: 'Without a starting height, later teammates cannot tell how much each sprout actually grew.',
              resourceDelta: { notebookPages: 0 },
              charDelta: { mentorTrust: 'Low', plantMood: 'Unknown Growth', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { seedlingHealth: 'Unmeasured', testFairness: 'No Baseline' },
              issueAdded: { id: 'missing-baseline', label: 'No starting measurement was logged to prove growth', severity: 'high' }
            }
          ],
          middayPromptResolved: 'Your controlled data reveals tiny leaf angle shifts you can track accurately all week.',
          middayPromptUnresolved: 'At midday, classmates ask how many millimeters Pot A grew—and there is no starting line!',
          middayChoices: [
            {
              id: 'log-baseline-now',
              label: 'Record exact height, soil feel, and leaf count right now as T=0',
              summary: 'Gives reliable evidence going forward.',
              quality: 'strong',
              resultText: 'Great recovery! Now every future reading has a solid comparison point.',
              charDelta: { mentorTrust: 'Very High', plantMood: 'Tracked', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { testFairness: 'Reset & Fair' }
            },
            {
              id: 'revise-statement',
              label: 'Change the claim to a testable prediction (“We think…”) ',
              summary: 'Separates guesses from proven facts.',
              quality: 'strong',
              resultText: 'Clear scientific language keeps everyone honest and curious.',
              charDelta: { mentorTrust: 'High', plantMood: 'Clear', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { testFairness: 'Honest' }
            }
          ],
          afternoonTask: 'Write a short reflection separating what you observed today from what still needs days to test.',
          repairPrompt: 'How do you strengthen an investigation after jumping ahead too quickly?',
          repairChoices: [
            { id: 'repair-add-baseline', label: 'Record a true starting measurement and label early notes as prediction', resultText: 'Science thrives on honest corrections!', repairsIssue: true },
            { id: 'repair-peer-check', label: 'Invite Dr. Maya to review your control checklist before Day 2', resultText: 'Peer checks catch blind spots before data gets noisy.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is a baseline measurement essential before judging growth?',
            'What is the difference between a prediction and evidence?'
          ]
        }
      }
    },

    {
      id: 'scientist-safe-materials',
      careerId: 'scientist',
      title: 'Compare Safe Everyday Materials',
      subtitle: 'Test paper towel, cotton cloth, and waxed paper to see which holds water best.',
      workplaceName: 'Safe Materials Bench',
      sceneSrc: './images/scene-science-lab.svg',
      sceneAlt: 'Clean pastel science lab bench with everyday sample squares',
      safetyMode: 'safe-everyday-science',
      durationLabel: '12-step day · Local Engine',
      initialResources: { sampleSquares: 3, dropperCount: 2 },
      initialCharacters: { mentorTrust: 'Steady', curiosity: 'High', mentorPose: 'greeting', mentorExpression: 'friendly' },
      initialEnvironment: { benchTidy: 'Ready', fairDrops: 'Pending' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['paper-towel', 'cotton-cloth', 'waxed-paper'],
        selectableMaterials: ['dropper', 'timer-sand'],
        hintTiers: ['Use the same number of drops on each square.', 'Watch if water soaks in or rolls off.', 'Keep samples spaced apart so they do not touch.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Same Drops, Safe Bench',
          considerations: ['Put the same tiny drop on each material'],
          introLine: 'Which pretend raincoat material keeps water OFF? Let us test safe everyday squares gently!',
          workplaceTip: 'Space the squares apart so drops stay neat on each one.',
          responsibility: 'Place the squares nicely apart before dropping water.',
          morningChallenge: 'Paper towel, cotton cloth, and waxed paper sit together on the tray.',
          morningChoices: [
            {
              id: 'equal-drops',
              label: 'Space them apart and place 2 gentle drops on each square',
              summary: 'Easy to see which material soaks and which blocks water!',
              quality: 'strong',
              responsibilityDone: 'Spaced squares and tested equally',
              immediateText: 'Look! Drops bead up on waxed paper and soak right into the paper towel!',
              resourceDelta: { dropperCount: -1 },
              charDelta: { mentorTrust: 'High', curiosity: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { benchTidy: 'Neat', fairDrops: 'Equal (2 each)' },
              issueAdded: null
            },
            {
              id: 'puddle-together',
              label: 'Overlap the squares and splash different amounts on each',
              summary: 'Water sneaks from one square to another.',
              quality: 'needs-repair',
              responsibilityDone: 'Splashed overlapping squares',
              immediateText: 'Oh! The cotton and paper towel soaked together, so we cannot tell them apart.',
              resourceDelta: { sampleSquares: -1 },
              charDelta: { mentorTrust: 'Steady', curiosity: 'Confused', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { benchTidy: 'Splashy', fairDrops: 'Uneven' },
              issueAdded: { id: 'mixed-squares', label: 'Overlapping wet squares mixed up the test results', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'Your clean comparison proves waxed paper blocks drops best for our pretend mini umbrella!',
          middayPromptUnresolved: 'At midday, the mixed-up wet pile makes it tricky to remember which square soaked fastest.',
          middayChoices: [
            {
              id: 'dry-retest',
              label: 'Set out fresh dry squares far apart and count 2 drops aloud',
              summary: 'Gives a crystal-clear picture right away.',
              quality: 'strong',
              resultText: 'Now everyone sees the beads rolling off waxed paper!',
              charDelta: { mentorTrust: 'High', curiosity: 'High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { benchTidy: 'Neat', fairDrops: 'Equal (2 each)' }
            },
            {
              id: 'draw-beads',
              label: 'Draw little water drops beside each square name',
              summary: 'Helps remember what happened after the tray dries.',
              quality: 'strong',
              resultText: 'Your picture chart tells the whole story clearly!',
              charDelta: { mentorTrust: 'High', curiosity: 'Proud', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { fairDrops: 'Recorded' }
            }
          ],
          afternoonTask: 'Wipe the plastic tray dry so the bench gleams for the next curious kid.',
          repairPrompt: 'Shall we try again with dry squares spaced neatly apart?',
          repairChoices: [
            { id: 'repair-space-squares', label: 'Space fresh squares apart and count drops carefully', resultText: 'Every square gets a fair test now—awesome detective work!', repairsIssue: true },
            { id: 'repair-label-tray', label: 'Draw 3 tidy circles on the tray mat to keep them separate', resultText: 'Now nothing overlaps during testing!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Which material kept the water drops sitting on top like tiny beads?',
            'Why did spacing the squares apart help?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Fair Testing & Purpose',
          considerations: ['Keep drop count and height consistent', 'Match each material to its best job'],
          introLine: 'Different jobs need different materials—absorbers for spills, blockers for raincoats!',
          workplaceTip: 'Test both “how fast it soaks” and “how strong it feels when damp.”',
          responsibility: 'Compare all three safe materials fairly before recommending one.',
          morningChallenge: 'We want to pick one material for a mini rain cover AND one for wiping spills.',
          morningChoices: [
            {
              id: 'fair-timed-test',
              label: 'Label spots, drop 3 drops from the same height, and time absorption',
              summary: 'Matches evidence accurately to both jobs.',
              quality: 'strong',
              responsibilityDone: 'Ran consistent height and drop test',
              immediateText: 'Waxed paper clearly blocks water while cotton cloth wipes spills without tearing!',
              resourceDelta: { dropperCount: -1 },
              charDelta: { mentorTrust: 'High', curiosity: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { benchTidy: 'Organized', fairDrops: 'Controlled' },
              issueAdded: null
            },
            {
              id: 'pick-by-color',
              label: 'Pick the prettiest square for both jobs without finishing the drop test',
              summary: 'Skips testing how each handles water.',
              quality: 'needs-repair',
              responsibilityDone: 'Picked materials by looks alone',
              immediateText: 'A pretty paper towel tears quickly on the rain cover test!',
              resourceDelta: { sampleSquares: -1 },
              charDelta: { mentorTrust: 'Needs Check', curiosity: 'Surprised', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { benchTidy: 'Messy', fairDrops: 'Skipped' },
              issueAdded: { id: 'wrong-material-job', label: 'Untested pick tore during the damp-strength check', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Your evidence table clearly recommends waxed paper for rain covers and cotton for spills.',
          middayPromptUnresolved: 'At midday, the untested material tears under our gentle damp check.',
          middayChoices: [
            {
              id: 'match-evidence',
              label: 'Re-run 3-drop timing and match each material to its strength',
              summary: 'Turns surprise into reliable evidence.',
              quality: 'strong',
              resultText: 'Both mini-projects now use the ideal safe material!',
              charDelta: { mentorTrust: 'High', curiosity: 'High', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { fairDrops: 'Controlled' }
            },
            {
              id: 'reuse-check',
              label: 'Test which damp square dries nicely for reuse',
              summary: 'Connects science to caring for the Earth.',
              quality: 'strong',
              resultText: 'Cotton cloth wins for reusable cleanups!',
              charDelta: { mentorTrust: 'High', curiosity: 'Thoughtful', mentorPose: 'pointing', mentorExpression: 'proud' },
              envDelta: { benchTidy: 'Sustainable' }
            }
          ],
          afternoonTask: 'Write a 2-row comparison chart pairing material properties with smart uses.',
          repairPrompt: 'How do you fix a recommendation picked by looks instead of evidence?',
          repairChoices: [
            { id: 'repair-test-first', label: 'Run the fair drop check and swap to the right material', resultText: 'Evidence beats guessing every single time!', repairsIssue: true },
            { id: 'repair-note-both', label: 'Add a “damp tear” column to our lab notebook', resultText: 'Now strength AND soakiness are both tested!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why is there no single “best” material for every job?',
            'How did consistent drop height make the test fairer?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Variables, Durability & Waste',
          considerations: ['Standardize volume, height & wait time', 'Evaluate wet durability', 'Consider reusability/waste'],
          introLine: 'Material scientists test performance, durability, and environmental footprint side by side.',
          workplaceTip: 'Note reusable vs. single-use trade-offs in your final recommendation.',
          responsibility: 'Execute a repeatable 3-trial matrix on safe everyday samples.',
          morningChallenge: 'We need a recommendation covering water resistance, tear resistance, and reusability.',
          morningChoices: [
            {
              id: 'full-matrix',
              label: 'Standardize 3 drops, time 30s, check gentle tug, and note reuse score',
              summary: 'Covers fairness, durability, and sustainability.',
              quality: 'strong',
              responsibilityDone: 'Completed 3-criteria material matrix',
              immediateText: 'Your dataset shows clear winners and explains trade-offs with zero bias!',
              resourceDelta: { dropperCount: -1 },
              charDelta: { mentorTrust: 'Very High', curiosity: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { benchTidy: 'Lab-Ready', fairDrops: 'Standardized' },
              issueAdded: null
            },
            {
              id: 'single-metric',
              label: 'Check only water soakiness and ignore tear strength & reuse',
              summary: 'Misses important real-world trade-offs.',
              quality: 'needs-repair',
              responsibilityDone: 'Tested absorption only',
              immediateText: 'Later, classmates point out paper towel creates waste and tears easily when wet.',
              resourceDelta: { sampleSquares: -1 },
              charDelta: { mentorTrust: 'Steady', curiosity: 'Challenged', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { benchTidy: 'Incomplete', fairDrops: 'Partial' },
              issueAdded: { id: 'missing-reuse-data', label: 'Recommendation ignored durability and single-use waste', severity: 'high' }
            }
          ],
          middayPromptResolved: 'Your balanced rubric lets the class choose smarter reusable tools for lab cleanups.',
          middayPromptUnresolved: 'At midday, classmates ask why durability and waste were missing from your summary.',
          middayChoices: [
            {
              id: 'add-durability-col',
              label: 'Add wet-durability and reuse columns to your chart',
              summary: 'Turns a partial answer into a strong engineering recommendation.',
              quality: 'strong',
              resultText: 'Cotton shines as the durable, washable cleanup winner!',
              charDelta: { mentorTrust: 'Very High', curiosity: 'High', mentorPose: 'demonstrating', mentorExpression: 'proud' },
              envDelta: { fairDrops: 'Standardized' }
            },
            {
              id: 'repeat-trial',
              label: 'Run a quick second trial to confirm your first observations match',
              summary: 'Increases trust in your results.',
              quality: 'strong',
              resultText: 'Consistent results prove your process works!',
              charDelta: { mentorTrust: 'High', curiosity: 'Focused', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { benchTidy: 'Verified' }
            }
          ],
          afternoonTask: 'Summarize how balancing performance with waste changed your final recommendation.',
          repairPrompt: 'How will you round out an incomplete single-metric recommendation?',
          repairChoices: [
            { id: 'repair-add-criteria', label: 'Test durability + reuse and revise the recommendation openly', resultText: 'Updating answers when new evidence arrives is real science!', repairsIssue: true },
            { id: 'repair-tradeoff', label: 'Explain pros and cons clearly for all three samples', resultText: 'Honest trade-off charts help teams make smarter decisions.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why should real recommendations look beyond a single measurement?',
            'How does reusability change the winner between paper towel and cotton?'
          ]
        }
      }
    },

    {
      id: 'scientist-environmental-observation',
      careerId: 'scientist',
      title: 'Explore a Park Weather Observation',
      subtitle: 'Log sky, wind, and shade readings to understand a sunny park habitat.',
      workplaceName: 'Park Weather Station',
      sceneSrc: './images/scene-nature.svg',
      sceneAlt: 'Sunny green park station with plants and soft clouds',
      safetyMode: 'safe-everyday-science',
      durationLabel: '12-step day · Local Engine',
      initialResources: { chartCards: 3, ribbonChecks: 2 },
      initialCharacters: { mentorTrust: 'Steady', observerFocus: 'Ready', mentorPose: 'pointing', mentorExpression: 'friendly' },
      initialEnvironment: { weatherLog: 'Blank', parkZone: 'Sunny' },
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: ['wind-ribbon', 'cloud-chart', 'shade-spot'],
        selectableMaterials: ['pastel-ribbon', 'weather-sticker'],
        hintTiers: ['Look at both the sky and the tree leaves.', 'Notice how shade feels cooler than sun.', 'Record the exact time for each clue.']
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: Use Eyes & Gentle Clues',
          considerations: ['Spot sky, breeze, and shade clues in the park'],
          introLine: 'Our park wind ribbon is dancing! Let us log today’s friendly weather clues together.',
          workplaceTip: 'Pause quietly and look at clouds, leaves, and sunshine.',
          responsibility: 'Record the morning sky and breeze clues on the chart card.',
          morningChallenge: 'Puffy clouds drift by while the breeze gently sways the pastel ribbon.',
          morningChoices: [
            {
              id: 'log-all-clues',
              label: 'Check sky clouds, ribbon breeze, and sunny spot calmly',
              summary: 'Gives a cheerful, complete morning weather picture.',
              quality: 'strong',
              responsibilityDone: 'Logged morning sky and breeze clues',
              immediateText: 'Your card shows fluffy clouds, soft breeze, and warm sun—so clear!',
              resourceDelta: { chartCards: -1, ribbonChecks: -1 },
              charDelta: { mentorTrust: 'High', observerFocus: 'Sharp', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { weatherLog: 'Complete', parkZone: 'Breezy & Sunny' },
              issueAdded: null
            },
            {
              id: 'guess-indoors',
              label: 'Draw a sunny sticker without stepping outside to check',
              summary: 'Misses the puffy clouds and breeze clues!',
              quality: 'needs-repair',
              responsibilityDone: 'Guessed weather without checking',
              immediateText: 'Oops! When you peek outside later, it is breezy and partly cloudy—not plain sun!',
              resourceDelta: { chartCards: -1 },
              charDelta: { mentorTrust: 'Steady', observerFocus: 'Distracted', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { weatherLog: 'Inaccurate', parkZone: 'Partly Cloudy' },
              issueAdded: { id: 'wrong-weather-guess', label: 'Sticker guessed sun instead of checking clouds and breeze', severity: 'gentle' }
            }
          ],
          middayPromptResolved: 'At midday, compare your morning ribbon clue with the calmer afternoon breeze!',
          middayPromptUnresolved: 'At midday, the chart looks mixed up because morning clouds were never recorded.',
          middayChoices: [
            {
              id: 'compare-shade',
              label: 'Notice how cool the tree shade feels compared to the sunny bench',
              summary: 'Shows how trees help animals and kids stay cool.',
              quality: 'strong',
              resultText: 'What a fun discovery! Trees make cozy cool pockets in the park.',
              charDelta: { mentorTrust: 'High', observerFocus: 'Curious', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { weatherLog: 'Updated' }
            },
            {
              id: 'add-cloud-sticker',
              label: 'Stick the exact puffy cloud icon matching the real sky',
              summary: 'Keeps the park chart honest and clear.',
              quality: 'strong',
              resultText: 'Anyone reading your card knows what the park really looked like!',
              charDelta: { mentorTrust: 'High', observerFocus: 'Sharp', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { weatherLog: 'Accurate' }
            }
          ],
          afternoonTask: 'Wave goodbye to the fluttering ribbon and hang up your sunny-day chart.',
          repairPrompt: 'Shall we peek outside right now and update our morning guess with real clues?',
          repairChoices: [
            { id: 'repair-check-real', label: 'Swap the sticker to match the clouds and breeze we see', resultText: 'Observing with real eyes always beats guessing!', repairsIssue: true },
            { id: 'repair-note-both', label: 'Add a tiny note showing we checked twice today', resultText: 'Double-checking makes great scientists!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'What changed when you checked the sky instead of guessing?',
            'Why do kids and birds like shady trees on sunny days?'
          ]
        },
        '9-10': {
          focusLabel: '2 Considerations: Timing & Comparison',
          considerations: ['Log exact observation times', 'Compare sun vs. shade pockets'],
          introLine: 'Weather changes across a day—comparing morning and midday clues reveals hidden patterns.',
          workplaceTip: 'Check the exact same bench and ribbon spot each time for a fair comparison.',
          responsibility: 'Record morning baseline readings from the same marked spot.',
          morningChallenge: 'We want to see whether the park breeze picks up or calms down from morning to midday.',
          morningChoices: [
            {
              id: 'same-spot-time',
              label: 'Stand at the marked post, note time, sky, and ribbon angle',
              summary: 'Creates a reliable morning reading to compare later.',
              quality: 'strong',
              responsibilityDone: 'Recorded timed reading at marked post',
              immediateText: 'Clear time + exact location makes midday comparison effortless!',
              resourceDelta: { chartCards: -1, ribbonChecks: -1 },
              charDelta: { mentorTrust: 'High', observerFocus: 'Sharp', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { weatherLog: 'Timed Baseline', parkZone: 'Measured' },
              issueAdded: null
            },
            {
              id: 'random-spot',
              label: 'Skip the time stamp and check behind the brick wall out of the wind',
              summary: 'The wall blocks the real breeze reading.',
              quality: 'needs-repair',
              responsibilityDone: 'Checked breeze behind a wind-blocking wall',
              immediateText: 'The ribbon barely moved—not because the park is calm, but because the wall blocked it!',
              resourceDelta: { chartCards: -1 },
              charDelta: { mentorTrust: 'Needs Check', observerFocus: 'Unsure', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { weatherLog: 'Blocked Spot', parkZone: 'Skewed' },
              issueAdded: { id: 'wall-blocked-breeze', label: 'Wall blocked breeze so morning reading was skewed', severity: 'moderate' }
            }
          ],
          middayPromptResolved: 'Checking the same post at midday cleanly reveals how the breeze and clouds shifted!',
          middayPromptUnresolved: 'At midday in the open park, the ribbon waves wildly—totally different from the wall-blocked guess.',
          middayChoices: [
            {
              id: 'open-recheck',
              label: 'Move to the open marked post and log a clean time-stamped reading',
              summary: 'Fixes the comparison spot honestly.',
              quality: 'strong',
              resultText: 'Great adjustment! Now your notes reflect the real park breeze.',
              charDelta: { mentorTrust: 'High', observerFocus: 'Sharp', mentorPose: 'demonstrating', mentorExpression: 'smile' },
              envDelta: { weatherLog: 'Corrected' }
            },
            {
              id: 'compare-microclimate',
              label: 'Compare sunny grass vs. shady tree edge temperatures qualitatively',
              summary: 'Shows how plants shape tiny local weather pockets.',
              quality: 'strong',
              resultText: 'Noting sun vs. shade explains why bugs and birds cluster near trees!',
              charDelta: { mentorTrust: 'High', observerFocus: 'Curious', mentorPose: 'pointing', mentorExpression: 'friendly' },
              envDelta: { parkZone: 'Mapped' }
            }
          ],
          afternoonTask: 'Summarize one morning-to-midday pattern using your timed chart cards.',
          repairPrompt: 'How would you correct a reading taken behind a wind-blocking wall?',
          repairChoices: [
            { id: 'repair-flag-wall', label: 'Mark the morning note “wall-blocked” and use the open post next time', resultText: 'Labeling quirky notes keeps your science log trustworthy!', repairsIssue: true },
            { id: 'repair-map-post', label: 'Draw a quick X marking the true open reading spot', resultText: 'Now every helper checks the exact same spot.', repairsIssue: true }
          ],
          reflectionQuestions: [
            'Why did standing behind a wall change the wind reading?',
            'Why do scientists check the exact same spot every time?'
          ]
        },
        '11-12': {
          focusLabel: '3 Considerations: Site Bias, Evidence & Habitat',
          considerations: ['Eliminate site bias (walls/shade)', 'Track multiple indicators consistently', 'Connect observations gently to local habitat'],
          introLine: 'Field scientists separate true weather shifts from measurement mistakes caused by where they stand.',
          workplaceTip: 'Pair qualitative clues (cloud cover, ribbon movement) with clear location notes.',
          responsibility: 'Build a repeatable morning-to-afternoon field sheet free from site bias.',
          morningChallenge: 'We are tracking how breeze, shade, and cloud cover affect where park birds perch across the day.',
          morningChoices: [
            {
              id: 'bias-free-protocol',
              label: 'Pick an open marker, log time + clouds + breeze + bird spots consistently',
              summary: 'Captures unbiased multi-clue habitat evidence.',
              quality: 'strong',
              responsibilityDone: 'Logged unbiased multi-clue field data',
              immediateText: 'Clear, consistent notes reveal where birds prefer to rest as light moves!',
              resourceDelta: { chartCards: -1, ribbonChecks: -1 },
              charDelta: { mentorTrust: 'Very High', observerFocus: 'Precise', mentorPose: 'celebrating', mentorExpression: 'proud' },
              envDelta: { weatherLog: 'Bias-Free', parkZone: 'Tracked' },
              issueAdded: null
            },
            {
              id: 'spot-jump',
              label: 'Record only bird counts and switch locations whenever it feels sunny',
              summary: 'Mixes weather effects with changing viewpoints.',
              quality: 'needs-repair',
              responsibilityDone: 'Switched viewpoints without context',
              immediateText: 'Later, nobody knows whether birds moved because of weather or because you moved spots!',
              resourceDelta: { chartCards: -1 },
              charDelta: { mentorTrust: 'Low', observerFocus: 'Inconsistent', mentorPose: 'concern', mentorExpression: 'concern' },
              envDelta: { weatherLog: 'Site Bias', parkZone: 'Unclear' },
              issueAdded: { id: 'site-bias-error', label: 'Changing viewpoints skewed the habitat comparison', severity: 'high' }
            }
          ],
          middayPromptResolved: 'Your clean field protocol lets classmates repeat the exact same survey tomorrow!',
          middayPromptUnresolved: 'At midday, classmates spot the shifting viewpoints and question the bird pattern.',
          middayChoices: [
            {
              id: 'document-bias',
              label: 'Note location bias honestly and lock one fixed post for afternoon logs',
              summary: 'Restores credibility immediately.',
              quality: 'strong',
              resultText: 'Your honest correction makes the afternoon log clear and repeatable!',
              charDelta: { mentorTrust: 'Very High', observerFocus: 'Precise', mentorPose: 'demonstrating', mentorExpression: 'proud' },
              envDelta: { weatherLog: 'Corrected' }
            },
            {
              id: 'separate-facts',
              label: 'Split your sheet into “What I Saw” vs. “What I Wonder Next”',
              summary: 'Keeps field evidence separate from interpretations.',
              quality: 'strong',
              resultText: 'Clear separation turns curious questions into smart next experiments.',
              charDelta: { mentorTrust: 'High', observerFocus: 'Analytical', mentorPose: 'pointing', mentorExpression: 'smile' },
              envDelta: { parkZone: 'Clear' }
            }
          ],
          afternoonTask: 'Write one thoughtful follow-up question for tomorrow’s field team.',
          repairPrompt: 'How do you repair a field dataset affected by moving observation spots?',
          repairChoices: [
            { id: 'repair-flag-site', label: 'Label shifted entries clearly and lock a single spot going forward', resultText: 'Transparent correction protects scientific honesty!', repairsIssue: true },
            { id: 'repair-repeat', label: 'Invite a classmate to verify afternoon readings from the same marker', resultText: 'Repeatable spots build reliable habitat knowledge!', repairsIssue: true }
          ],
          reflectionQuestions: [
            'How can standing in a different spot create a misleading pattern?',
            'Why is documenting a mistake openly valuable for the next observer?'
          ]
        }
      }
    }
  ];

  function getScenariosForCareer(careerId) {
    var list = [];
    for (var i = 0; i < CAREER_SCENARIOS.length; i++) {
      if (CAREER_SCENARIOS[i].careerId === careerId) {
        list.push(CAREER_SCENARIOS[i]);
      }
    }
    return list;
  }

  function getScenarioById(scenarioId) {
    for (var i = 0; i < CAREER_SCENARIOS.length; i++) {
      if (CAREER_SCENARIOS[i].id === scenarioId) {
        return CAREER_SCENARIOS[i];
      }
    }
    return null;
  }

  global.CAREER_SCENARIOS = CAREER_SCENARIOS;
  global.getScenariosForCareer = getScenariosForCareer;
  global.getScenarioById = getScenarioById;
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 2: Scenario Builder Helpers
// ---------------------------------------------------------------------
// Kidventure Career Quest — Shared Scenario Blueprint Compiler (34 Professions / 102 Scenarios)
// Turns concise, profession-specific scenario blueprints into full 12-stage, 3-age-profile
// scenario objects matching the exact schema used by career-scenarios-data.js & career-adventure-engine.js.

(function (global) {
  function compileScenario(bp) {
    var mentor = bp.mentor || 'your mentor';
    var wName = bp.workplace;
    var rKey = bp.resKey;
    var r2Key = bp.res2Key || null;
    var initRes = {};
    initRes[rKey] = 3;
    if (r2Key) initRes[r2Key] = 2;

    var envKey = bp.envKey || 'stationStatus';
    var initEnv = {};
    initEnv[envKey] = bp.envStart || 'Ready';

    var cKey = bp.charKey || 'teamMood';
    var initChars = {};
    initChars[cKey] = 'Curious';
    initChars.teamTrust = 'Steady';
    initChars.mentorPose = 'greeting';
    initChars.mentorExpression = 'friendly';

    var goodResDelta = {};
    goodResDelta[rKey] = -1;
    var mixResDelta = {};
    mixResDelta[rKey] = 0;

    var goodEnv = {};
    goodEnv[envKey] = bp.envGood || 'Great';
    var badEnv = {};
    badEnv[envKey] = bp.envBad || 'Needs Check';

    var d68 = bp.d68 || {};
    var d910 = bp.d910 || {};
    var d1112 = bp.d1112 || {};

    return {
      id: bp.id,
      careerId: bp.careerId,
      title: bp.title,
      subtitle: bp.subtitle,
      workplaceName: wName,
      sceneSrc: bp.sceneSrc,
      sceneAlt: bp.sceneAlt || (wName + ' illustration'),
      safetyMode: bp.safetyMode || 'general-safe',
      archetype: bp.archetype || 'building-workshop',
      interactiveConfig: bp.interactiveConfig || null,
      skillsPracticed: bp.skills || ['Observation', 'Kindness', 'Problem solving'],
      practicalActivity: bp.activity || 'Talk with a grown-up about one real-life way people use this skill.',
      initialResources: initRes,
      initialCharacters: initChars,
      initialEnvironment: initEnv,
      phase3Slots: {
        supportsOriginalIdea: true,
        supportsVoice: false,
        interactiveObjects: bp.objects || [],
        selectableMaterials: [],
        hintTiers: bp.hints || [
          'Look closely at what needs help most right now.',
          'Think about the calmest, safest first step.',
          'Check how your choice helps everyone involved.'
        ]
      },
      ageProfiles: {
        '6-8': {
          focusLabel: '1 Focus: ' + bp.focus68,
          considerations: [bp.focus68],
          introLine: d68.intro || bp.intro68,
          workplaceTip: bp.tip68,
          responsibility: bp.resp68,
          morningChallenge: bp.chall68,
          morningChoices: [
            {
              id: bp.goodId || 'strong-step',
              label: bp.goodLabel68,
              summary: bp.goodSum68,
              quality: 'strong',
              responsibilityDone: bp.goodDone,
              immediateText: bp.goodResult68,
              resourceDelta: goodResDelta,
              charDelta: Object.assign({ teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' }, (function(){ var o={}; o[cKey]='Happy'; return o; })()),
              envDelta: goodEnv,
              issueAdded: null
            },
            {
              id: bp.badId || 'rush-step',
              label: bp.badLabel68,
              summary: bp.badSum68,
              quality: 'needs-repair',
              responsibilityDone: bp.badDone,
              immediateText: bp.badResult68,
              resourceDelta: mixResDelta,
              charDelta: Object.assign({ teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' }, (function(){ var o={}; o[cKey]='Unsure'; return o; })()),
              envDelta: badEnv,
              issueAdded: { id: bp.issueId, label: bp.issueLabel, severity: 'gentle' }
            }
          ],
          middayPromptResolved: bp.midOk68,
          middayPromptUnresolved: bp.midBad68,
          middayChoices: [
            {
              id: 'mid-a',
              label: bp.midALabel68,
              summary: bp.midASum68,
              quality: 'strong',
              resultText: bp.midARes68,
              charDelta: Object.assign({ teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' }, (function(){ var o={}; o[cKey]='Proud'; return o; })()),
              envDelta: goodEnv
            },
            {
              id: 'mid-b',
              label: bp.midBLabel68,
              summary: bp.midBSum68,
              quality: 'strong',
              resultText: bp.midBRes68,
              charDelta: Object.assign({ teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'friendly' }, (function(){ var o={}; o[cKey]='Supported'; return o; })()),
              envDelta: goodEnv
            }
          ],
          afternoonTask: bp.aft68,
          repairPrompt: bp.repPrompt68,
          repairChoices: [
            { id: 'repair-a', label: bp.repALabel, resultText: bp.repARes, repairsIssue: true },
            { id: 'repair-b', label: bp.repBLabel, resultText: bp.repBRes, repairsIssue: true }
          ],
          reflectionQuestions: bp.ref68
        },
        '9-10': {
          focusLabel: '2 Considerations: ' + bp.focus910,
          considerations: bp.cons910,
          introLine: d910.intro || bp.intro910,
          workplaceTip: bp.tip910,
          responsibility: bp.resp910,
          morningChallenge: bp.chall910,
          morningChoices: [
            {
              id: bp.goodId || 'strong-step',
              label: bp.goodLabel910,
              summary: bp.goodSum910,
              quality: 'strong',
              responsibilityDone: bp.goodDone,
              immediateText: bp.goodResult910,
              resourceDelta: goodResDelta,
              charDelta: Object.assign({ teamTrust: 'High', mentorPose: 'celebrating', mentorExpression: 'proud' }, (function(){ var o={}; o[cKey]='Confident'; return o; })()),
              envDelta: goodEnv,
              issueAdded: null
            },
            {
              id: 'mixed-step',
              label: bp.mixLabel910,
              summary: bp.mixSum910,
              quality: 'mixed',
              responsibilityDone: bp.mixDone || bp.badDone,
              immediateText: bp.mixResult910,
              resourceDelta: goodResDelta,
              charDelta: Object.assign({ teamTrust: 'Needs Check', mentorPose: 'thinking', mentorExpression: 'curious' }, (function(){ var o={}; o[cKey]='Waiting'; return o; })()),
              envDelta: badEnv,
              issueAdded: { id: bp.issueId, label: bp.issueLabel, severity: 'moderate' }
            },
            {
              id: bp.badId || 'rush-step',
              label: bp.badLabel910,
              summary: bp.badSum910,
              quality: 'needs-repair',
              responsibilityDone: bp.badDone,
              immediateText: bp.badResult910,
              resourceDelta: mixResDelta,
              charDelta: Object.assign({ teamTrust: 'Steady', mentorPose: 'concern', mentorExpression: 'concern' }, (function(){ var o={}; o[cKey]='Stuck'; return o; })()),
              envDelta: badEnv,
              issueAdded: { id: bp.issueId, label: bp.issueLabel, severity: 'moderate' }
            }
          ],
          middayPromptResolved: bp.midOk910,
          middayPromptUnresolved: bp.midBad910,
          middayChoices: [
            {
              id: 'mid-a',
              label: bp.midALabel910,
              summary: bp.midASum910,
              quality: 'strong',
              resultText: bp.midARes910,
              charDelta: Object.assign({ teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' }, (function(){ var o={}; o[cKey]='Impressed'; return o; })()),
              envDelta: goodEnv
            },
            {
              id: 'mid-b',
              label: bp.midBLabel910,
              summary: bp.midBSum910,
              quality: 'strong',
              resultText: bp.midBRes910,
              charDelta: Object.assign({ teamTrust: 'High', mentorPose: 'demonstrating', mentorExpression: 'proud' }, (function(){ var o={}; o[cKey]='Balanced'; return o; })()),
              envDelta: goodEnv
            }
          ],
          afternoonTask: bp.aft910,
          repairPrompt: bp.repPrompt910,
          repairChoices: [
            { id: 'repair-a', label: bp.repALabel, resultText: bp.repARes, repairsIssue: true },
            { id: 'repair-b', label: bp.repBLabel, resultText: bp.repBRes, repairsIssue: true }
          ],
          reflectionQuestions: bp.ref910
        },
        '11-12': {
          focusLabel: '3 Considerations: ' + bp.focus1112,
          considerations: bp.cons1112,
          introLine: d1112.intro || bp.intro1112,
          workplaceTip: bp.tip1112,
          responsibility: bp.resp1112,
          morningChallenge: bp.chall1112,
          morningChoices: [
            {
              id: bp.goodId || 'strong-step',
              label: bp.goodLabel1112,
              summary: bp.goodSum1112,
              quality: 'strong',
              responsibilityDone: bp.goodDone,
              immediateText: bp.goodResult1112,
              resourceDelta: goodResDelta,
              charDelta: Object.assign({ teamTrust: 'Very High', mentorPose: 'celebrating', mentorExpression: 'proud' }, (function(){ var o={}; o[cKey]='Respected'; return o; })()),
              envDelta: goodEnv,
              issueAdded: null
            },
            {
              id: bp.badId || 'rush-step',
              label: bp.badLabel1112,
              summary: bp.badSum1112,
              quality: 'needs-repair',
              responsibilityDone: bp.badDone,
              immediateText: bp.badResult1112,
              resourceDelta: mixResDelta,
              charDelta: Object.assign({ teamTrust: 'Low', mentorPose: 'concern', mentorExpression: 'concern' }, (function(){ var o={}; o[cKey]='Concerned'; return o; })()),
              envDelta: badEnv,
              issueAdded: { id: bp.issueId, label: bp.issueLabel, severity: 'high' }
            }
          ],
          middayPromptResolved: bp.midOk1112,
          middayPromptUnresolved: bp.midBad1112,
          middayChoices: [
            {
              id: 'mid-a',
              label: bp.midALabel1112,
              summary: bp.midASum1112,
              quality: 'strong',
              resultText: bp.midARes1112,
              charDelta: Object.assign({ teamTrust: 'Very High', mentorPose: 'demonstrating', mentorExpression: 'proud' }, (function(){ var o={}; o[cKey]='Thriving'; return o; })()),
              envDelta: goodEnv
            },
            {
              id: 'mid-b',
              label: bp.midBLabel1112,
              summary: bp.midBSum1112,
              quality: 'strong',
              resultText: bp.midBRes1112,
              charDelta: Object.assign({ teamTrust: 'High', mentorPose: 'pointing', mentorExpression: 'smile' }, (function(){ var o={}; o[cKey]='Supported'; return o; })()),
              envDelta: goodEnv
            }
          ],
          afternoonTask: bp.aft1112,
          repairPrompt: bp.repPrompt1112,
          repairChoices: [
            { id: 'repair-a', label: bp.repALabel, resultText: bp.repARes, repairsIssue: true },
            { id: 'repair-b', label: bp.repBLabel, resultText: bp.repBRes, repairsIssue: true }
          ],
          reflectionQuestions: bp.ref1112
        }
      }
    };
  }

  function registerScenarioPack(blueprints) {
    if (!Array.isArray(global.CAREER_SCENARIOS)) {
      global.CAREER_SCENARIOS = [];
    }
    var existing = {};
    for (var i = 0; i < global.CAREER_SCENARIOS.length; i++) {
      existing[global.CAREER_SCENARIOS[i].id] = true;
    }
    for (var b = 0; b < blueprints.length; b++) {
      var compiled = compileScenario(blueprints[b]);
      if (!existing[compiled.id]) {
        global.CAREER_SCENARIOS.push(compiled);
        existing[compiled.id] = true;
      }
    }
    syncCareerLibrary();
  }

  // Ensures every career in CAREER_LIBRARY with >=1 scenario is playable and exposes scenarioIds
  function syncCareerLibrary() {
    if (!Array.isArray(global.CAREER_LIBRARY) || !Array.isArray(global.CAREER_SCENARIOS)) return;
    var byCareer = {};
    for (var i = 0; i < global.CAREER_SCENARIOS.length; i++) {
      var sc = global.CAREER_SCENARIOS[i];
      if (!byCareer[sc.careerId]) byCareer[sc.careerId] = [];
      byCareer[sc.careerId].push(sc.id);
    }
    for (var c = 0; c < global.CAREER_LIBRARY.length; c++) {
      var career = global.CAREER_LIBRARY[c];
      if (byCareer[career.id] && byCareer[career.id].length > 0) {
        career.playable = true;
        career.scenarioIds = byCareer[career.id];
      }
    }
  }

  global.KIDVENTURE_SCENARIO_BUILDER = {
    compileScenario: compileScenario,
    registerScenarioPack: registerScenarioPack,
    syncCareerLibrary: syncCareerLibrary
  };
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 3: Everyone Scenarios
// ---------------------------------------------------------------------
// Kidventure Career Quest — Shared / Everyone Collection Scenario Pack (11 careers x 3 = 33 scenarios)
// Completes all 14 Common professions alongside Doctor, Engineer, and Astronaut in career-scenarios-data.js.
(function (global) {
  var CONSUMABLE_RE = /(treat|snack|seed|water|flour|frosting|produce|paint|sticker|badge|tape|strip|plank|wood|pebble|battery|cell|coin|ticket|bandage|swab|cup|drop|label|tag|card|sheet|note|strap|sample|crumb|ingredient|dough|soil|mulch|soap|cloth|patch|tile|cone)/i;

  function expand(d) {
    var objs = d.objs.map(function (o, idx) {
      var explicitCost = (typeof o[3] === 'number') ? o[3] : 1;
      var labelText = String(o[0] || '') + ' ' + String(o[1] || '');
      var isNonConsumable = /(mat|scope|stethoscope|table|bench|mirror|chart|board|sign|canopy|tent|cone|helmet|vest|hose|paddle|map|net|bin|box|rack|desk|easel|tripod|camera|lamp|sensor|solar|turbine|wheel|scale|display|station|cushion|pillow|rug|nook|zone|path|loop|chair|seat|book|pad|folder|timer|bell|plan|checklist|log|kit|tool|spoon|whisk|bowl|pan|tray|apron|brush|comb|glove|gear|clip|gauge|meter|panel)/i.test(labelText);
      var consumes = explicitCost > 0 && CONSUMABLE_RE.test(labelText) && !isNonConsumable;
      return {
        id: o[0], label: o[1], shortDesc: o[2],
        costResource: consumes ? d.res : null,
        costAmount: consumes ? explicitCost : 0,
        envPatch: o[4] || {}, issueMatchIds: o[5] || [],
        issueFixLabel: o[6] || o[1], doneLabel: o[7] || (o[1] + ' ready'),
        slot: idx
      };
    });
    return {
      id: d.id, careerId: d.career, mentor: d.mentor,
      title: d.title, subtitle: d.sub, workplace: d.wp,
      sceneSrc: './images/' + d.scene,
      safetyMode: d.safe || 'general-safe',
      archetype: d.arch,
      skills: d.skills, activity: d.act,
      resKey: d.res, res2Key: d.res2,
      envKey: d.env, envStart: 'Ready', envGood: 'Smooth', envBad: 'Needs Check',
      charKey: 'guestMood',
      issueId: d.iss[0], issueLabel: d.iss[1],
      objects: objs.map(function (o) { return o.label; }),
      interactiveConfig: {
        archetype: d.arch,
        themeColor: d.color || '#7c6ee6',
        accentColor: d.accent || '#38bdf8',
        title: d.title,
        instruction: d.inst || ('Tap items below to set up the ' + d.wp.toLowerCase() + ', then press Test.'),
        testButtonLabel: d.testBtn || 'Test Our Setup',
        testPassText: d.testPass,
        testFailText: d.testFail,
        objects: objs
      },
      hints: d.hints,
      focus68: d.f[0], focus910: d.f[1], focus1112: d.f[2],
      cons910: d.f[1].split(' & '), cons1112: d.f[2].split(', '),
      intro68: d.intro + ' Let us take one calm step together!',
      intro910: d.intro + ' Think about two things that matter most today.',
      intro1112: d.intro + ' We will balance quality, fairness, and clear teamwork.',
      tip68: d.tip, tip910: d.tip + ' Pause and check the details before rushing.',
      tip1112: d.tip + ' Weigh how your choice affects everyone over the whole day.',
      resp68: d.resp, resp910: d.resp + ' Keep track of supplies and team needs.',
      resp1112: d.resp + ' Plan carefully so no one gets left out.',
      chall68: d.chall, chall910: d.chall + ' Remember to check both ' + d.f[1].toLowerCase() + '.',
      chall1112: d.chall + ' Balance ' + d.f[2].toLowerCase() + '.',
      goodId: 'careful-plan', goodLabel68: d.g[0], goodSum68: d.g[1], goodResult68: d.g[2],
      goodLabel910: d.g[0], goodSum910: d.g[1], goodResult910: d.g[2] + ' Everyone notices your thoughtful planning.',
      goodLabel1112: d.g[0], goodSum1112: d.g[1], goodResult1112: d.g[2] + ' Your balanced plan earns strong trust.',
      goodDone: d.g[3] || d.g[0],
      mixLabel910: d.m[0], mixSum910: d.m[1], mixResult910: d.m[2], mixDone: d.m[0],
      badId: 'quick-skip', badLabel68: d.b[0], badSum68: d.b[1], badResult68: d.b[2],
      badLabel910: d.b[0], badSum910: d.b[1], badResult910: d.b[2],
      badLabel1112: d.b[0], badSum1112: d.b[1], badResult1112: d.b[2],
      badDone: d.b[3] || d.b[0],
      midOk68: d.midOk, midOk910: d.midOk + ' Now let us make the afternoon even better.',
      midOk1112: d.midOk + ' Your early preparation gives us room to refine the details.',
      midBad68: d.midBad, midBad910: d.midBad + ' Let us handle the surprise without blaming anyone.',
      midBad1112: d.midBad + ' Strong teams solve earlier gaps calmly and transparently.',
      midALabel68: d.ma[0], midASum68: d.ma[1], midARes68: d.ma[2],
      midALabel910: d.ma[0], midASum910: d.ma[1], midARes910: d.ma[2],
      midALabel1112: d.ma[0], midASum1112: d.ma[1], midARes1112: d.ma[2],
      midBLabel68: d.mb[0], midBSum68: d.mb[1], midBRes68: d.mb[2],
      midBLabel910: d.mb[0], midBSum910: d.mb[1], midBRes910: d.mb[2],
      midBLabel1112: d.mb[0], midBSum1112: d.mb[1], midBRes1112: d.mb[2],
      aft68: d.aft, aft910: d.aft + ' Check our supplies and finish smoothly.',
      aft1112: d.aft + ' Double-check everything so the day ends reliably.',
      repPrompt68: d.repP, repPrompt910: d.repP + ' Pick a gentle way to fix it.',
      repPrompt1112: d.repP + ' Repairing the issue now helps the whole community trust us.',
      repALabel: d.ra[0], repARes: d.ra[1],
      repBLabel: d.rb[0], repBRes: d.rb[1],
      ref68: d.ref, ref910: d.ref.concat(['What happened later because of your first choice?']),
      ref1112: d.ref.concat(['How did balancing multiple needs change your plan?', 'What would you try differently next time?'])
    };
  }

  var RAW = [
    // --- TEACHER (3) ---
    { id:'teacher-reading-circle', career:'teacher', mentor:'Ms. Hannah', title:'Inclusive Reading Circle', sub:'Welcome every reader at their own pace', wp:'Sunny Classroom', scene:'scene-classroom.svg', arch:'classroom-studio', color:'#7c6ee6', accent:'#fbbf24', res:'activityCards', res2:'quietCorners', env:'roomCalm',
      skills:['Listening','Patience','Fairness'], act:'Read a short story aloud with a family member and ask which character they liked best.',
      iss:['shy-reader','A shy student needs a cozy reading choice'],
      objs:[['big-book','Picture Book Set','Large print for all',1,{roomCalm:'Cozy'},['shy-reader'],'Picture books ready'],['cushion-mat','Reading Cushions','Soft seating circle',1,{roomCalm:'Warm'}],['word-cards','Helper Word Cards','Easy picture clues',1,{roomCalm:'Helpful'}],['chime-bell','Gentle Chime','Calm turn signal',0,{roomCalm:'Calm'}]],
      testBtn:'Preview Reading Circle', testPass:'Every seat feels cozy, clear, and welcoming for shy and confident readers alike!', testFail:'Add the Picture Book Set so every reader can follow the story together.',
      hints:['Think about a student who feels nervous reading out loud.','Picture clues and soft cushions make stories welcoming.','Choose a calm option that lets everyone join with pride.'],
      f:['Comfort','Comfort & Fairness','Inclusion, pacing, and classroom confidence'],
      intro:'Morning! Today is our big story circle in Room 2B.', tip:'A warm welcome helps every learner feel brave.', resp:'Set up a kind reading circle where all students can participate.',
      chall:'One student looks shy about reading out loud in front of everyone.',
      g:['Invite partner reading','Let kids read in cozy pairs first','Smiles spread across the circle as shy readers join happily!','Started calm partner reading'],
      m:['Pick only loud volunteers','Call on eager hands right away','A few kids shine, while quieter learners feel left out.'],
      b:['Ask the shy student first','Call them up immediately','They freeze quietly and need gentle reassurance later.','Called up a nervous reader'],
      midOk:'Our cozy reading circle is humming happily! Now a student finishes early.', midBad:'Remember our quiet student who paused earlier? Let us check in warmly before group sharing.',
      ma:['Offer a drawing response','Let early finishers sketch the scene','Creative drawings decorate the wall!'], mb:['Invite a buddy read','Pair them kindly with a friend','Both readers laugh and share new words!'],
      aft:'Time to wrap up with a cheerful reflection circle and put books neatly away.', repP:'Our shy reader still feels unsure about sharing.',
      ra:['Share together in a small whisper group','They smile and read their favorite line proudly!'], rb:['Let them show a picture clue instead','The whole class cheers for their great idea!'],
      ref:['How did you help everyone feel included today?','What makes a story circle feel safe and fun?'] },

    { id:'teacher-science-fair', career:'teacher', mentor:'Ms. Hannah', title:'Hands-On Science Morning', sub:'Turn curious questions into safe mini-experiments', wp:'Discovery Classroom', scene:'scene-classroom.svg', arch:'classroom-studio', color:'#38bdf8', accent:'#34d399', res:'activityCards', res2:'supplyBins', env:'tableOrder',
      skills:['Curiosity','Organization','Teamwork'], act:'Sort five household objects by whether they float gently in a bowl of water with a grown-up.',
      iss:['mixed-supplies','Two groups are missing clear sorting trays'],
      objs:[['sort-trays','Sorting Trays','Keep supplies tidy',1,{tableOrder:'Neat'},['mixed-supplies'],'Trays organized'],['mag-glass','Hand Magnifiers','Look closely at leaves',1,{tableOrder:'Focused'}],['pencil-cups','Observation Sheets','Draw what you notice',1,{tableOrder:'Ready'}],['towel-roll','Paper Towels','Easy splash cleanup',0,{tableOrder:'Safe'}]],
      testBtn:'Check Science Tables', testPass:'Every table has clear trays, magnifiers, and tidy cleanup gear!', testFail:'Place the Sorting Trays so teams do not mix up their leaf samples.',
      hints:['Look at what keeps messy experiments calm and clear.','Every team needs its own tray to compare results fairly.','Tidy tables make discoveries easier to notice.'],
      f:['Clear setup','Setup & Sharing','Fair access, safety rules, and curiosity'],
      intro:'Today our class explores leaves, seeds, and smooth pebbles!', tip:'Clear labels help teams share without bumping elbows.', resp:'Help four curious tables observe safely and share what they discover.',
      chall:'Two tables reached for the same bowl of leaves at once.',
      g:['Split leaves into labeled trays','Give every group its own tidy set','Every team leans in excitedly and sketches clear observations!','Labeled trays for every table'],
      m:['Share one giant pile','Tell groups to take turns quickly','Kids wait in line and lose observation time.'],
      b:['Start without sorting','Jump straight to sketching','Samples get mixed up and two tables feel confused.','Started with mixed supplies'],
      midOk:'Great teamwork! A group asks a surprising question about why one leaf feels fuzzy.', midBad:'Two tables still have mixed-up leaves—time to sort them kindly together.',
      ma:['Pause to compare textures','Invite everyone to gently touch and describe','Kids discover three brand-new leaf patterns!'], mb:['Sketch it on the board','Turn their question into a class wonder list','Everyone beams seeing their curiosity celebrated!'],
      aft:'Help teams share one favorite discovery and reset the tables for lunch.', repP:'Two teams still have mixed samples on their desks.',
      ra:['Reset with quick color labels','Both tables grin and finish their leaf charts!'], rb:['Combine discoveries on one poster','The class builds a huge team leaf chart!'],
      ref:['Why does sorting tools first help everyone learn?','Which discovery surprised you most?'] },

    { id:'teacher-rainy-recess', career:'teacher', mentor:'Ms. Hannah', title:'Rainy-Day Indoor Play', sub:'Keep energy joyful, calm, and fair indoors', wp:'Cozy Homeroom', scene:'scene-classroom.svg', arch:'classroom-studio', color:'#f59e0b', accent:'#a78bfa', res:'activityCards', res2:'quietCorners', env:'roomCalm',
      skills:['Adaptability','Fairness','Creativity'], act:'Invent a quiet 5-minute indoor stretch game with your family.',
      iss:['noisy-corner','Indoor games got crowded in one corner'],
      objs:[['zone-tape','Floor Zone Cards','Mark game spaces',1,{roomCalm:'Spaced'},['noisy-corner'],'Zones spaced out'],['board-game','Team Board Game','Quiet turn-taking',1,{roomCalm:'Playful'}],['sketch-pad','Doodle Station','Calm art break',1,{roomCalm:'Peaceful'}],['music-box','Soft Chime Timer','Fair game rotations',0,{roomCalm:'Balanced'}]],
      testBtn:'Test Play Zones', testPass:'Art, games, and movement each have safe breathing room!', testFail:'Add Floor Zone Cards so active games do not crowd the quiet art table.',
      hints:['Not every kid wants a loud game on a rainy day.','Splitting the room into zones keeps everyone happy.','Clear turn timers prevent grumpy arguments.'],
      f:['Calm options','Space & Fairness','Energy balance, noise levels, and choice'],
      intro:'Rain just tapped the windows—recess moves inside today!', tip:'Offering both active and quiet choices keeps smiles bright.', resp:'Turn a rainy surprise into a fun, safe indoor recess.',
      chall:'Half the class wants to stretch and move, while half wants quiet games.',
      g:['Create three cozy play zones','Art, board games, and gentle stretches','Everyone finds a spot they love and giggles echo nicely!','Created balanced play zones'],
      m:['Pick one loud class game','Have everyone play the same race','Quiet kids cover their ears and sit aside.'],
      b:['Open everything at once','Skip setting simple room rules','Corners get crowded and blocks tumble over.','Skipped room zone rules'],
      midOk:'What a joyful rainy recess! Now the board-game line has four waiting friends.', midBad:'The crowded block corner needs a calm reset before bell time.',
      ma:['Start a quick rotation chime','Swap turns kindly every five minutes','Every friend gets a fair turn!'], mb:['Open a second puzzle table','Add a fast team jigsaw nearby','Extra friends cheer and join right in!'],
      aft:'Guide a calm two-minute tidy-up song before afternoon math.', repP:'Blocks spilled across the doorway during indoor play.',
      ra:['Turn cleanup into a color-sorting game','Kids giggle and clear the path in seconds!'], rb:['Set up a cozy basket station','Everyone drops blocks neatly inside!'],
      ref:['How did offering choices help on a surprise rainy day?','Which indoor activity sounded most fun to you?'] },

    // --- CHEF (3) ---
    { id:'chef-allergy-lunch', career:'chef', mentor:'Chef Marco', title:'School-Trip Picnic Prep', sub:'Cook tasty lunches with clear allergen labels', wp:'Sunny Kitchen', scene:'scene-kitchen.svg', arch:'kitchen-bakery', color:'#ef4444', accent:'#fbbf24', res:'freshProduce', res2:'cleanBoards', env:'kitchenOrder',
      skills:['Carefulness','Hygiene','Organization'], act:'Check labels on two snacks in your kitchen with a grown-up to see what ingredients are inside.',
      iss:['label-mix','One picnic tray still needs a clear allergen tag'],
      objs:[['prep-board','Color Cutting Boards','Separate food safely',1,{kitchenOrder:'Safe'},['label-mix'],'Boards separated'],['label-flags','Ingredient Label Flags','Clear nut-free tags',1,{kitchenOrder:'Labeled'},['label-mix'],'Tags applied'],['fresh-veggies','Crisp Veggie Cups','Colorful crunch snack',1,{kitchenOrder:'Fresh'}],['cool-pack','Chilled Picnic Pack','Keep food cool',0,{kitchenOrder:'Chilled'}]],
      testBtn:'Inspect Picnic Trays', testPass:'Every board is separated, veggies are crisp, and every tray has a clear tag!', testFail:'Place Color Cutting Boards and Label Flags so every allergy-safe lunch stays clear.',
      hints:['Think about a friend who cannot eat nuts or dairy.','Separate boards and big clear tags keep everyone safe.','Check labels before packing lunch boxes.'],
      f:['Clear labels','Allergen Safety & Taste','Cross-contact prevention, labeling, and freshness'],
      intro:'Welcome to the kitchen! We are packing colorful picnic lunches for a field trip.', tip:'Good chefs care as much about safety as delicious flavor.', resp:'Prepare fresh, clearly labeled lunches so every child eats happily.',
      chall:'Two students need nut-free lunches, and trays look nearly identical.',
      g:['Prep nut-free tray first with tags','Use a clean board and big bright flag','Every lunch box looks delicious, safe, and easy to spot!','Tagged nut-free lunches cleanly'],
      m:['Mix trays and check later','Wait until packing time to sort','We have to pause and re-check half the sandwiches!'],
      b:['Stack every tray together','Skip labels to finish faster','Trays look identical and nobody can tell which is safe.','Skipped clear allergen labels'],
      midOk:'Crisp and organized! Next, a hungry group asks for a warm veggie wrap.', midBad:'Our unlabeled tray needs a careful check before it leaves the counter.',
      ma:['Build colorful rainbow wraps','Layer crunchy veggies with mild sauce','Kids cheer for the bright rainbow swirls!'], mb:['Offer build-your-own cups','Let guests pick their favorite toppings','Everyone smiles making a custom snack!'],
      aft:'Pack the chilled coolers and wipe counters sparkling clean.', repP:'One picnic tray is still missing its ingredient flag.',
      ra:['Remake it on a fresh clean board','Zero doubt—every friend eats safely and happily!'], rb:['Place it in a clearly marked green bin','Teachers spot the safe lunches instantly!'],
      ref:['Why are clear labels just as important as tasty recipes?','What colorful snack would you add to a picnic?'] },

    { id:'chef-tasting-menu', career:'chef', mentor:'Chef Marco', title:'Community Harvest Soup', sub:'Balance herbs, textures, and cozy flavors', wp:'Neighborhood Bistro', scene:'scene-kitchen.svg', arch:'kitchen-bakery', color:'#f97316', accent:'#34d399', res:'freshProduce', res2:'spiceJars', env:'kitchenOrder',
      skills:['Creativity','Tasting','Balance'], act:'Ask your family what cozy soup ingredient reminds them of home.',
      iss:['too-salty','The sample pot tastes a bit too strong'],
      objs:[['veggie-basket','Garden Veggies','Carrots & squash',1,{kitchenOrder:'Bright'}],['herb-pot','Fresh Herb Sprig','Gentle aroma finish',1,{kitchenOrder:'Fragrant'},['too-salty'],'Flavors balanced'],['taste-spoon','Clean Tasting Spoons','Taste as you cook',1,{kitchenOrder:'Checked'},['too-salty'],'Tasted carefully'],['bread-basket','Warm Bread Basket','Cozy soup side',0,{kitchenOrder:'Welcoming'}]],
      testBtn:'Taste the Broth', testPass:'Oh yum! Balanced veggies, gentle herbs, and warm bread ready for neighbors!', testFail:'Add Clean Tasting Spoons or Fresh Herb Sprigs to check and balance the soup.',
      hints:['Real chefs taste small spoonfuls before adding more seasoning.','Sweet carrots and fresh herbs soften strong flavors.','Keep spoons clean every time you taste.'],
      f:['Tasting carefully','Flavor & Teamwork','Balancing seasoning, waste reduction, and timing'],
      intro:'Neighbors are coming for our cozy autumn harvest soup!', tip:'Add seasonings a pinch at a time—you can always add more, never take it out.', resp:'Cook a hearty soup that makes every neighbor feel at home.',
      chall:'Our soup pot smells yummy, so we need to check the seasoning.',
      g:['Taste a clean spoonful first','Check before sprinkling herbs','Just right! The broth tastes warm, bright, and comforting.','Tasted before seasoning'],
      m:['Add extra spices by guessing','Dump a full scoop right away','The broth tastes a little too strong and needs balancing.'],
      b:['Skip tasting altogether','Pour straight into bowls','Neighbors notice the flavor feels uneven.','Served without tasting'],
      midOk:'Our soup smells incredible! A guest asks for a softer texture for Grandma.', midBad:'Our soup tastes a bit bold—time to gently soften it before serving.',
      ma:['Blend a cozy creamy cup','Smooth a small portion warmly','Grandma beams at the silky harvest bowl!'], mb:['Serve extra soft veggies on the side','Offer gentle toppings everyone loves','Every table feels thoughtfully cared for!'],
      aft:'Garnish bowls neatly and send a cheerful thank-you to our local farm.', repP:'The soup tastes stronger than our cozy recipe.',
      ra:['Simmer with mild extra broth','The flavor balances right back to perfection!'], rb:['Add sweet carrots and mild squash','Neighbors rave about the warm sweet finish!'],
      ref:['Why do chefs taste small amounts as they cook?','Which vegetable would you put in your harvest soup?'] },

    { id:'chef-breakfast-rush', career:'chef', mentor:'Chef Marco', title:'Sunday Pancake Morning', sub:'Coordinate timing so every table eats warm', wp:'Corner Cafe Kitchen', scene:'scene-kitchen.svg', arch:'kitchen-bakery', color:'#eab308', accent:'#ef4444', res:'freshProduce', res2:'cleanBoards', env:'kitchenOrder',
      skills:['Timing','Calmness','Teamwork'], act:'Help set napkins and forks cleanly before a family meal.',
      iss:['cold-stack','One table received cool pancakes'],
      objs:[['griddle-set','Warm Griddle Pan','Golden even heat',1,{kitchenOrder:'Warm'},['cold-stack'],'Warm heat ready'],['berry-bowl','Fresh Berry Bowl','Bright fruit topping',1,{kitchenOrder:'Colorful'}],['plate-warmer','Warm Plate Stack','Keep stacks cozy',1,{kitchenOrder:'Toasty'},['cold-stack'],'Plates warmed'],['maple-jug','Maple Pitcher','Serve at the table',0,{kitchenOrder:'Ready'}]],
      testBtn:'Check Breakfast Pass', testPass:'Warm plates, golden stacks, and bright berries are hitting every table on time!', testFail:'Turn on the Warm Plate Stack so pancakes stay cozy until served.',
      hints:['Warm plates keep breakfast tasty during busy mornings.','Calm prep order beats rushing three orders at once.','Work smoothly with your kitchen helper.'],
      f:['Staying calm','Timing & Warmth','Order sequence, heat safety, and guest care'],
      intro:'It is sunny Sunday morning and families are lining up for berry pancakes!', tip:'A calm kitchen moves faster than a hurried kitchen.', resp:'Keep pancake orders smooth, golden, and warm for smiling guests.',
      chall:'Three families order pancakes at the exact same minute.',
      g:['Cook batches in order on warm plates','Group orders cleanly and steady','Every table receives fluffy, warm pancakes together!','Timed pancake batches calmly'],
      m:['Cook everything super high heat','Rush the griddle to go faster','A few edges get too dark and need trimming.'],
      b:['Start random toppings first','Forget the plate warmer','Stacks cool down while toppings wait.','Served pancakes cool'],
      midOk:'Pancakes are flying out golden! A kid asks for a funny animal shape.', midBad:'Table 2 got slightly cool pancakes—let us brighten their morning kindly.',
      ma:['Make a smiling bear pancake','Add berry ears and a banana smile','The whole table giggles and claps!'], mb:['Serve a fresh fruit rainbow side','Arrange colorful slices like a star','Kids cheer for the sunny plate!'],
      aft:'Wipe the griddle after it cools and thank the cafe team.', repP:'Table 2 still has a cool pancake plate.',
      ra:['Swap in a fresh warm stack right away','They smile warmly and thank you!'], rb:['Add extra warm berry compote','The breakfast feels special and cozy!'],
      ref:['How did keeping calm help during a busy morning?','What fun pancake shape would you invent?'] },

    // --- FIREFIGHTER (3) ---
    { id:'firefighter-school-drill', career:'firefighter', mentor:'Captain Tala', title:'Calm School Safety Walk', sub:'Help kids practice calm exits and meeting spots', wp:'Neighborhood Firehouse', scene:'scene-community.svg', arch:'safety-plaza', color:'#ef4444', accent:'#fbbf24', res:'safetyCones', res2:'checklists', env:'plazaReady',
      skills:['Calmness','Leadership','Preparation'], act:'Draw a simple map of your family meeting spot outside with a grown-up.',
      iss:['blocked-sign','One hallway exit sign is hard to spot'],
      objs:[['exit-sign','Bright Exit Map','Clear walking arrows',1,{plazaReady:'Clear'},['blocked-sign'],'Exit sign clear'],['cone-line','Safety Cones','Mark meeting spot',1,{plazaReady:'Marked'},['blocked-sign'],'Meeting spot marked'],['horn-check','Gentle Practice Bell','Calm walk signal',1,{plazaReady:'Tested'}],['water-jug','Water Cooler','Hydration break',0,{plazaReady:'Ready'}]],
      testBtn:'Walk the Practice Route', testPass:'Clear signs, open walkways, and a bright meeting spot make everyone feel brave!', testFail:'Add Bright Exit Map and Safety Cones so students know exactly where to gather.',
      hints:['Calm walking keeps everyone safe—no running needed.','Clear meeting signs help teachers count heads quickly.','Always keep doorways wide open.'],
      f:['Calm walking','Clear Routes & Counting','Emergency preparedness, calm tone, and accessibility'],
      intro:'Today we visit a neighborhood school to lead a friendly, calm safety walk!', tip:'A calm voice helps everyone feel safe and confident.', resp:'Show students how simple practice keeps the whole school prepared.',
      chall:'A stack of cardboard art boxes sits near the practice door.',
      g:['Move boxes aside cleanly first','Clear the doorway before starting','Everyone walks smoothly outside and cheers at the meeting tree!','Cleared practice exit first'],
      m:['Walk around the boxes','Leave them there for today','Students squeeze past slowly and notice the clutter.'],
      b:['Ignore the boxes completely','Start the bell right away','The path stalls and we have to stop the practice.','Left doorway cluttered'],
      midOk:'What a calm, super-smooth practice! Students ask how firefighters sleep at the station.', midBad:'Let us clear those boxes together so every student can see an open path.',
      ma:['Give a quick friendly truck tour','Show the bright hoses and clean cab','Kids wave excitedly and ask great questions!'], mb:['Teach the family meeting spot rule','Remind everyone to stay calm and together','Students proudly share their ideas!'],
      aft:'Check our gear clipboard and return calmly to the firehouse.', repP:'The practice hallway still had boxes near the door.',
      ra:['Carry boxes neatly to the art closet','Doorway is wide open and safe!'], rb:['Add a bright floor tape reminder','Everyone remembers to keep exits clear!'],
      ref:['Why do calm practice walks help people feel brave?','Who is a helper you can listen to during a drill?'] },

    { id:'firefighter-gear-check', career:'firefighter', mentor:'Captain Tala', title:'Morning Station Gear Check', sub:'Keep hoses, boots, and helmets ready to help', wp:'Bright Station Bay', scene:'scene-community.svg', arch:'safety-plaza', color:'#f97316', accent:'#38bdf8', res:'safetyCones', res2:'checklists', env:'plazaReady',
      skills:['Reliability','Checking','Teamwork'], act:'Tidy your shoes or backpack near the door so you are ready for tomorrow.',
      iss:['tangled-hose','One practice hose still needs a neat coil'],
      objs:[['helmet-rack','Helmet Rack','Clean visor checks',1,{plazaReady:'Tidy'}],['hose-coil','Coiled Practice Hose','Zero twists or knots',1,{plazaReady:'Ready'},['tangled-hose'],'Hose coiled neatly'],['boot-line','Ready Boot Row','Lined up neatly',1,{plazaReady:'Orderly'}],['checklist-pad','Morning Checklist','Check every box',1,{plazaReady:'Verified'},['tangled-hose'],'Checklist complete']],
      testBtn:'Run Morning Inspection', testPass:'Every helmet gleams, hoses are coiled cleanly, and the checklist is signed!', testFail:'Check the Coiled Practice Hose and Morning Checklist before finishing inspection.',
      hints:['Checking equipment when everything is calm saves time later.','Neat coils prevent trips and keep hoses working smoothly.','Team checklists catch small things nobody wants to miss.'],
      f:['Neat gear','Readiness & Teamwork','Preventive checks, accountability, and equipment care'],
      intro:'Good morning, crew! Before the sun rises high, we inspect our station bay.', tip:'Helpers take pride in keeping their tools tidy and checked.', resp:'Make sure every practice tool is clean, organized, and ready.',
      chall:'A practice hose was left loosely coiled after yesterday’s sunny wash.',
      g:['Roll the hose into a neat flat coil','Check it together with a teammate','Sparkling neat! Now nobody can trip in the bay.','Coiled hose neatly'],
      m:['Tuck it behind the truck','Push it out of sight','Later we have to search for it during inspection.'],
      b:['Skip checking the hose','Mark the sheet done early','A tangled hose catches on the bay wheel later.','Skipped hose check'],
      midOk:'Top-notch morning check! A neighbor drops by with a curious toddler.', midBad:'Let us finish neatly coiling that hose before greeting our visitors.',
      ma:['Wave and show a shiny helmet','Share how helmets protect helpers','The toddler grins ear to ear!'], mb:['Hand out colorful safety stickers','Thank the neighbor for saying hello','Warm community waves fill the bay!'],
      aft:'Sign off the morning board and refill the water bottles.', repP:'The practice hose is still tangled by the bay door.',
      ra:['Team-coil it neatly with your mentor','It sits crisp and straight on the rack!'], rb:['Rinse and hang it on the drying hook','Clean, dry, and ready for tomorrow!'],
      ref:['Why do firefighters check clean gear every morning?','What is one thing you like keeping neat at home?'] },

    { id:'firefighter-community-fair', career:'firefighter', mentor:'Captain Tala', title:'Park Safety Fun Fair', sub:'Teach families playful smoke-alarm habits', wp:'Sunny Town Park', scene:'scene-community.svg', arch:'safety-plaza', color:'#dc2626', accent:'#34d399', res:'safetyCones', res2:'checklists', env:'plazaReady',
      skills:['Communication','Friendliness','Safety'], act:'Ask a grown-up where your home’s smoke alarm is and when it gets tested.',
      iss:['empty-booth','Families need clear picture cards at the booth'],
      objs:[['tent-canopy','Shade Canopy','Cool welcoming booth',1,{plazaReady:'Shaded'}],['alarm-demo','Beep-Check Display','Friendly alarm facts',1,{plazaReady:'Clear'},['empty-booth'],'Display ready'],['sticker-roll','Junior Helper Badges','Fun keepsake stickers',1,{plazaReady:'Cheerful'}],['cone-zone','Safe Demo Path','Room for strollers',0,{plazaReady:'Accessible'},['empty-booth'],'Path open']],
      testBtn:'Open the Fair Booth', testPass:'Shade, picture cards, stroller space, and stickers welcome every family!', testFail:'Place the Beep-Check Display so visitors can learn simple home safety tips.',
      hints:['Simple pictures help young kids remember safety tips easily.','Keep walkways wide enough for strollers and wheelchairs.','A warm smile invites families to ask questions.'],
      f:['Friendly tips','Clarity & Accessibility','Public education, inclusivity, and community trust'],
      intro:'Welcome to the Sunny Park Safety Fair! Families are strolling over to learn.', tip:'Keep safety tips positive, simple, and easy to remember.', resp:'Host a friendly booth teaching families how smoke alarms keep homes safe.',
      chall:'Kids look shy at first and pass by the table quietly.',
      g:['Invite them with a sticker chart','Make learning a friendly game','Families gather round smiling and asking great questions!','Made a friendly sticker game'],
      m:['Read from a long rule sheet','List lots of rules aloud','Younger kids lose focus quickly and wander off.'],
      b:['Wait silently behind the table','Hope visitors ask first','Only a few families pause at the booth.','Waited silently'],
      midOk:'What a lively booth! A grandparent asks for a large-print tip card.', midBad:'Let us freshen our picture cards so every family understands easily.',
      ma:['Share a bold picture card','Clear icons for testing alarms monthly','Grandparent thanks you warmly!'], mb:['Sketch a quick home-plan tip','Simple fridge reminder for families','Kids hold it up proudly!'],
      aft:'Pack the booth neatly and thank park volunteers.', repP:'Visitors passed by because the table lacked clear visuals.',
      ra:['Arrange bright picture signs up front','Families stop right away and smile!'], rb:['Greet kids with junior helper badges','Laughter fills the safety tent!'],
      ref:['What makes a safety message easy to remember?','How did welcoming everyone help the booth shine?'] },

    // --- POLICE OFFICER (3) ---
    { id:'police-crosswalk-morning', career:'police-officer', mentor:'Officer Omar', title:'Morning Crosswalk Helper', sub:'Keep walking routes calm, bright, and fair', wp:'Maple Street School', scene:'scene-community.svg', arch:'safety-plaza', color:'#2563eb', accent:'#fbbf24', res:'safetyCones', res2:'checklists', env:'plazaReady',
      skills:['Attentiveness','Kindness','Fairness'], act:'Practice looking left, right, and left again with a grown-up before crossing.',
      iss:['rushed-bikes','Bikers and walkers need clear waiting lines'],
      objs:[['stop-paddle','Bright Crossing Sign','Easy to see far away',1,{plazaReady:'Visible'}],['vest-gear','High-Vis Vest','Shines in morning light',1,{plazaReady:'Bright'}],['line-cones','Waiting Line Cones','Keeps feet back safely',1,{plazaReady:'Spaced'},['rushed-bikes'],'Lines marked'],['bike-rack','Bike Walk Zone Card','Remind riders to walk',0,{plazaReady:'Friendly'},['rushed-bikes'],'Walk zone marked']],
      testBtn:'Check Crosswalk Setup', testPass:'Clear signs, high-vis gear, and tidy waiting lines keep every walker safe!', testFail:'Place Waiting Line Cones so bikes and walkers have calm space.',
      hints:['Bright vests help drivers spot helpers right away.','Ask cyclists to walk bikes politely through crowded crossings.','Eye contact and calm hand signals help everyone.'],
      f:['Watchful eyes','Visibility & Courtesy','Pedestrian safety, pacing, and clear signals'],
      intro:'Good morning! Kids, parents, and cyclists are heading to school on Maple Street.', tip:'A friendly wave and clear signal keep mornings calm and safe.', resp:'Guide walkers, strollers, and bikes smoothly across the street.',
      chall:'A rush of scooters zooms right up to the curb edge.',
      g:['Hold a calm sign and wave softly','Ask riders to pause behind cones','Everyone slows down, waves thank you, and crosses safely!','Set calm waiting line'],
      m:['Wave everyone across quickly','Try to hurry both groups together','Scooters bump close to backpacks at the curb.'],
      b:['Look at your notebook first','Wait until the crowd grows','The curb gets tangled and needs sorting out.','Missed guiding early curb rush'],
      midOk:'Smooth morning crossing! A new kindergartner looks hesitant at the curb.', midBad:'Let us guide our waiting line nicely so scooters and walkers share smoothly.',
      ma:['Smile and walk beside them','Offer a calm reassuring thumbs-up','The kindergartner beams with pride!'], mb:['Invite their buddy to cross too','Walk across together at a steady pace','Both wave happily from the sidewalk!'],
      aft:'Count the cones back in and share a friendly high-five with the principal.', repP:'Scooters still crowd near the curb edge.',
      ra:['Place a bright walk-your-wheels sign','Riders cheer and hop off neatly!'], rb:['Set a gentle chalk waiting line','Every kid stands proudly behind it!'],
      ref:['How did gentle signals help busy morning traffic?','What helps you feel safe walking near streets?'] },

    { id:'police-lost-puppy', career:'police-officer', mentor:'Officer Omar', title:'Lost Park Buddy Reunion', sub:'Reunite a missing stuffed bear kindly and calmly', wp:'Town Square Plaza', scene:'scene-community.svg', arch:'safety-plaza', color:'#0ea5e9', accent:'#a78bfa', res:'checklists', res2:'mapPins', env:'plazaReady',
      skills:['Listening','Empathy','Observation'], act:'Notice three helpful clues on a favorite toy so you could describe it clearly.',
      iss:['missed-clue','One bench clue was not checked yet'],
      objs:[['clue-pad','Notebook & Pencil','List helpful clues',1,{plazaReady:'Noted'},['missed-clue'],'Clues written'],['lost-box','Safe Lost-&-Found Bin','Protect found items',1,{plazaReady:'Protected'}],['park-map','Town Park Map','Spot places visited',1,{plazaReady:'Mapped'},['missed-clue'],'Route mapped'],['kind-tag','Owner Claim Tag','Match carefully',0,{plazaReady:'Verified'}]],
      testBtn:'Review Search Clues', testPass:'Every clue is mapped, written down, and ready for a happy reunion!', testFail:'Add the Notebook or Park Map so we do not miss where the bear might be.',
      hints:['Calm listening helps upset visitors remember where they walked.','Retracing the path step by step finds clues faster.','Kindness matters just as much as sharp detective eyes.'],
      f:['Careful listening','Listening & Checking Clues','Empathy, methodical search, and verification'],
      intro:'A young visitor lost their favorite blue ribbon teddy near Town Square!', tip:'Start with a calm smile and write down the last place they remember.', resp:'Listen closely, trace clues kindly, and help return the lost bear.',
      chall:'Two neighbors think they saw a blue bear in opposite corners.',
      g:['Map both spots calmly first','Check each clue one by one','Aha! Under the fountain bench sits the smiling ribbon bear!','Mapped clues calmly'],
      m:['Pick only the closest bench','Guess quickly without writing notes','We miss the second clue and have to circle back.'],
      b:['Send everyone running around','Search with no map or plan','Helpers check the same spot twice and miss the bear.','Searched without a plan'],
      midOk:'Hooray—the teddy is safe! Now let us verify the owner tag nicely.', midBad:'Let us re-check the map gently to spot the bench we skipped.',
      ma:['Check the blue ribbon clue','Match the detail carefully','A joyful reunion hug lights up the square!'], mb:['Share a calm lost-item tip card','Remind families to add name tags','Everyone smiles at the clever idea!'],
      aft:'Log the happy return in the community binder and tidy the desk.', repP:'We skipped checking the fountain bench on the map.',
      ra:['Walk together to the fountain spot','Found it tucked safely on the wooden seat!'], rb:['Ask the park gardener calmly','They kept it dry right inside the booth!'],
      ref:['Why does writing down clues help solve a problem?','How did kindness help the upset visitor feel better?'] },

    { id:'police-bike-clinic', career:'police-officer', mentor:'Officer Omar', title:'Neighborhood Bike Clinic', sub:'Help riders check helmets, bells, and reflectors', wp:'Community Courtyard', scene:'scene-community.svg', arch:'safety-plaza', color:'#1d4ed8', accent:'#34d399', res:'safetyCones', res2:'checklists', env:'plazaReady',
      skills:['Coaching','Attention to Detail','Community'], act:'Check with a grown-up if your bike or scooter helmet sits level above your eyebrows.',
      iss:['loose-strap','One rider needs a helmet strap reminder'],
      objs:[['helmet-mirror','Fit-Check Mirror','Level helmet check',1,{plazaReady:'Fitted'},['loose-strap'],'Helmet checked'],['bell-bin','Shiny Bell Display','Friendly alert ring',1,{plazaReady:'Polite'}],['reflector-set','Bright Reflector Clips','Evening glow safety',1,{plazaReady:'Visible'}],['chalk-course','Chalk Practice Loop','Gentle turn practice',0,{plazaReady:'Fun'}]],
      testBtn:'Test Bike Station', testPass:'Mirrors, bells, reflectors, and chalk turns make every rider feel confident!', testFail:'Place the Fit-Check Mirror so riders can check their helmet sits snug and level.',
      hints:['A great helmet check is gentle: snug chin strap and level front.','Friendly bike bells tell walkers “coming by on your left!”','Practice loops help new riders feel proud.'],
      f:['Snug helmets','Gear Fit & Courtesy','Practical safety checks, encouragement, and sharing paths'],
      intro:'It is Saturday bike-check morning! Kids are rolling into the courtyard.', tip:'Celebrate every rider who checks their helmet and rings a polite bell.', resp:'Run a cheerful station for safe helmets, bells, and smooth turns.',
      chall:'A speedy rider wants to try the loop before buckling their chin strap.',
      g:['Pause kindly with the mirror','Buckle snug before rolling','They grin, check the click, and glide smoothly around the loop!','Checked helmet fit first'],
      m:['Let them do one fast lap','Say check it next lap','Their helmet tilts back and blocks their eyes slightly.'],
      b:['Skip the mirror station','Wave riders straight onto the loop','A crooked helmet slips during a gentle stop.','Skipped helmet fit check'],
      midOk:'Awesome riding! A little rider asks how to share paths with dogs and walkers.', midBad:'Let us gently remind our rider to adjust their helmet before the next lap.',
      ma:['Practice the friendly bell ring','Ring early and slow down kindly','Kids laugh testing their cheerful bells!'], mb:['Teach a simple wave signal','Show how to pass with lots of room','Everyone rides respectfully!'],
      aft:'Sweep up extra chalk dust and high-five our junior bike helpers.', repP:'One rider’s helmet still sits too far back.',
      ra:['Check the two-finger forehead rule','Perfect level fit—ready to roll!'], rb:['Adjust the chin clip gently together','Snug, comfy, and safe!'],
      ref:['How does a snug helmet help every bike ride?','Why is sharing the path kindly important?'] },

    // --- VETERINARIAN (3) ---
    { id:'vet-puppy-checkup', career:'veterinarian', mentor:'Dr. Nina', title:'Puppy Checkup', sub:'Help a nervous puppy feel calm during a checkup', wp:'Paws & Care Clinic', scene:'scene-clinic.svg', arch:'clinic-room', color:'#14b8a6', accent:'#f472b6', res:'calmTreats', res2:'cleanTowels', env:'animalCalm',
      skills:['Patience','Observation','Care'], act:'Practice moving slowly and speaking quietly near a pet or stuffed animal.',
      iss:['wiggly-pup','The puppy still feels nervous on the metal table'],
      objs:[['soft-mat','Mat','Keeps paws from slipping',1,{animalCalm:'Steady'},['wiggly-pup'],'Mat ready'],['treat-jar','Treats','Let the puppy sniff first',1,{animalCalm:'Trusting'},['wiggly-pup'],'Treats ready'],['toy-scope','Stethoscope','Listen to the heartbeat',1,{animalCalm:'Calm'}],['paw-chart','Checkup Card','Write down checkup notes',0,{animalCalm:'Happy'}]],
      testBtn:'Check Exam Table', testPass:'The mat, treats, and stethoscope are ready for the checkup.', testFail:'Put the Mat and Treats on the table so the puppy feels steady.',
      hints:['Cold, slippery tables make pets feel nervous.','A mat and slow moves help a puppy feel safe.','Let a puppy sniff your hand before touching it.'],
      f:['Calm paws','Comfort & Observation','Slow handling, clean tools, and clear owner notes'],
      intro:'This is Barnaby the puppy. It is his first visit to the clinic.', tip:'Quiet voices and a mat help nervous pets relax.', resp:'Help Barnaby feel calm and finish his checkup.',
      chall:'Barnaby flattens his ears when he hears the metal table.',
      g:['Put a mat down and let him sniff','Move slowly and speak quietly','Barnaby wags his tail and sits still on the mat.','Used mat and slow start'],
      m:['Put him straight on the metal table','Check quickly to finish fast','His paws slip and he whimpers.'],
      b:['Reach straight for his ears','Skip letting him sniff first','Barnaby hides under the blanket and needs a break.','Rushed the checkup'],
      midOk:'Barnaby is calm now. His owner asks how often to walk him.', midBad:'Barnaby still looks nervous. Let us slow down before using the stethoscope.',
      ma:['Give a walk chart','Two short walks each day','The owner thanks you and takes the card.'], mb:['Give a sticker for the visit','Thank Barnaby for sitting still','The owner smiles and takes a photo.'],
      aft:'Wipe the mat clean and say goodbye to Barnaby.', repP:'Barnaby feels nervous on the metal table.',
      ra:['Do the checkup on a floor rug','Barnaby relaxes right away.'], rb:['Let his owner stay close','Barnaby calms down quickly.'],
      ref:['Why does moving slowly help animals feel safe?','How can you help a nervous pet calm down?'] },

    { id:'vet-kitten-paw', career:'veterinarian', mentor:'Dr. Nina', title:'Curious Kitten Splinter Check', sub:'Check a tiny sticker burr safely and gently', wp:'Sunbeam Vet Room', scene:'scene-clinic.svg', arch:'clinic-room', color:'#ec4899', accent:'#38bdf8', res:'calmTreats', res2:'cleanTowels', env:'animalCalm',
      skills:['Carefulness','Cleanliness','Kindness'], act:'Make a cozy pretend blanket nest for a stuffed cat or dog.',
      iss:['shy-kitten','The kitten tucked her paw under her chin'],
      objs:[['blanket-wrap','Warm Towel Wrap','Cozy purr burrito',1,{animalCalm:'Snug'},['shy-kitten'],'Cozy wrap ready'],['soft-light','Gentle Lamp','Look clearly at paws',1,{animalCalm:'Clear'}],['brush-comb','Soft Fur Brush','Tidy garden burrs',1,{animalCalm:'Neat'},['shy-kitten'],'Burrs checked'],['purr-card','Home Care Guide','Calm indoor tips',0,{animalCalm:'Supported'}]],
      testBtn:'Check Kitten Nest', testPass:'Warm blanket, gentle light, and soft brush make checking tiny paws easy!', testFail:'Add the Warm Towel Wrap so our kitten feels snug and safe.',
      hints:['A warm soft towel helps shy kittens feel cozy and secure.','Good lighting lets helpers inspect gently without guessing.','Always reassure the pet owner too.'],
      f:['Cozy wrap','Comfort & Cleanliness','Safe restraint alternatives, lighting, and aftercare'],
      intro:'Mochi the kitten stepped into a fuzzy garden burr during afternoon playtime!', tip:'A gentle towel nest helps little paws feel safe while we look.', resp:'Keep Mochi calm while gently brushing away the fuzzy burr.',
      chall:'Mochi hides inside her carrier whenever she sees the bright clinic light.',
      g:['Dim the room and offer a warm towel','Move calmly at Mochi’s pace','Mochi begins purring softly as we brush the fuzzy burr away!','Cozy towel wrap worked'],
      m:['Tip the carrier gently forward','Coax her out in a bright room','She darts quickly toward the corner shelf.'],
      b:['Reach straight into the carrier','Try to grab the burr fast','Mochi hisses gently and needs quiet rest time.','Rushed kitten out of carrier'],
      midOk:'Soft purrs fill the room! Mochi’s kid asks how to keep garden burrs off fur.', midBad:'Mochi is tucked tightly in a corner—time for calm voices and soft blankets.',
      ma:['Show gentle daily brushing','Two soft strokes keep fur smooth','Mochi purrs like a tiny motor!'], mb:['Suggest a cozy porch blanket','Keep playtime tidy and burr-free','Owner loves the easy home tip!'],
      aft:'Record Mochi’s happy checkup and clean our brush thoroughly.', repP:'Mochi still tucks her paw nervously away.',
      ra:['Wrap her warmly with her owner near','She relaxes and lets us check softly!'], rb:['Give her a quiet sniff break first','Her ears perk up curiously!'],
      ref:['How did a cozy towel change the kitten’s mood?','What gentle steps helped you finish the check?'] },

    { id:'vet-shelter-morning', career:'veterinarian', mentor:'Dr. Nina', title:'Shelter Wellness Morning', sub:'Organize cozy beds, water bowls, and healthy routines', wp:'Happy Tails Shelter', scene:'scene-clinic.svg', arch:'clinic-room', color:'#10b981', accent:'#fbbf24', res:'cleanTowels', res2:'calmTreats', env:'animalCalm',
      skills:['Routine','Organization','Empathy'], act:'Check that a family pet’s water bowl—or a houseplant—gets fresh water today.',
      iss:['missed-bowl','One quiet kennel needs fresh water and a label'],
      objs:[['water-bowl','Fresh Water Bowls','Cool clean refills',1,{animalCalm:'Refreshed'},['missed-bowl'],'Water refilled'],['bed-mat','Clean Fleece Beds','Cozy morning naps',1,{animalCalm:'Comfy'}],['name-tag','Diet & Care Cards','Clear feeding info',1,{animalCalm:'Organized'},['missed-bowl'],'Care cards set'],['quiet-chime','Calm Music Player','Soothing shelter sound',0,{animalCalm:'Peaceful'}]],
      testBtn:'Check Shelter Rooms', testPass:'Fresh bowls, cozy fleece beds, and clear care cards make every pet smile!', testFail:'Place Fresh Water Bowls and Diet Cards so no animal gets skipped.',
      hints:['Care cards ensure every animal gets the exact right snack.','Quiet voices keep the whole shelter peaceful.','Start fresh at the first kennel and go in order.'],
      f:['Fresh water','Routine & Care Cards','Systematic rounds, sanitation, and animal enrichment'],
      intro:'Good morning at Happy Tails Shelter! Dogs, cats, and bunnies are waking up.', tip:'Going door-to-door in order guarantees no animal ever gets skipped.', resp:'Complete a calm, organized morning care round for all shelter pets.',
      chall:'Two volunteers start at opposite ends and forget who checked the bunny room.',
      g:['Follow one clear checklist in order','Check each card and sign it','Every water bowl sparkles and bunnies munch happily!','Followed checklist in order'],
      m:['Split randomly without tags','Check whichever door looks busy','One quiet corner gets missed until midday.'],
      b:['Skip writing on the care cards','Rely on memory alone','Later we have to re-check every room twice.','Skipped care card checks'],
      midOk:'Happy purrs and thumps everywhere! A visitor arrives hoping to learn about adopting.', midBad:'Let us check that quiet bunny room right away and fill their fresh bowl.',
      ma:['Introduce our calm care routine','Show how love and consistency matter','The visitor smiles asking thoughtful questions!'], mb:['Point out each pet’s favorite toy','Help families see each personality','Tails wag eagerly by the gate!'],
      aft:'Hang the clean towels to dry and double-check all doors latched softly.', repP:'One quiet kennel missed its morning card check.',
      ra:['Refresh water and sign the card now','Bunny hops straight over happily!'], rb:['Add a bright clip to completed doors','Nobody will ever double-skip again!'],
      ref:['How does a checklist keep a busy shelter fair?','Which shelter job looked most rewarding?'] },

    // --- ARTIST (3) ---
    { id:'artist-park-mural', career:'artist', mentor:'Theo', title:'Sunny Park Community Mural', sub:'Blend joyful colors everyone helped imagine', wp:'Bright Art Studio', scene:'scene-studio.svg', arch:'art-fashion-photo', color:'#ec4899', accent:'#fbbf24', res:'paintSets', res2:'sketchSheets', env:'studioFlow',
      skills:['Creativity','Collaboration','Color Sense'], act:'Draw a tiny picture using only three happy colors that remind you of your neighborhood.',
      iss:['muddy-paint','One color tray got blended too dark'],
      objs:[['paint-palette','Fresh Paint Palette','Clear sunny hues',1,{studioFlow:'Bright'},['muddy-paint'],'Fresh palette ready'],['sketch-board','Mural Chalk Plan','Map shapes first',1,{studioFlow:'Planned'}],['brush-jar','Clean Brush Jar','Rinse between colors',1,{studioFlow:'Tidy'},['muddy-paint'],'Brushes rinsed'],['apron-rack','Smock & Apron Set','Paint worry-free',0,{studioFlow:'Ready'}]],
      testBtn:'Preview Color Wall', testPass:'Clear sketches, bright hues, and rinsed brushes bring the community mural to life!', testFail:'Set out the Fresh Paint Palette and Clean Brush Jar so colors stay bright.',
      hints:['Light sketches first make painting feel calm and confident.','Rinsing brushes keeps yellow sunny instead of turning muddy.','Leave room for every helper’s brushstroke.'],
      f:['Clean brushes','Color & Collaboration','Planning layout, color mixing, and shared ownership'],
      intro:'Neighbors asked us to paint a cheerful park mural full of flowers and kites!', tip:'Rinsing your brush between colors keeps every hue singing brightly.', resp:'Plan and paint a bright mural that welcomes every neighbor.',
      chall:'Two helpers dip into the yellow paint with green-tipped brushes.',
      g:['Set rinse jars and sketch zones','Guide everyone gently','Bright golden kites soar cleanly across a sky-blue wall!','Kept brushes clean and planned'],
      m:['Keep painting over the smudge','Fix it later with extra paint','The sunny sky turns a bit murky in one corner.'],
      b:['Skip sketching the mural first','Let everyone paint right away','Two kites overlap the friendly reading tree.','Painted without a layout plan'],
      midOk:'What a radiant wall! A young neighbor asks to add a tiny ladybug.', midBad:'Our sky corner looks muddy—let us brighten it with a gentle layered coat.',
      ma:['Paint a proud red ladybug leaf','Celebrate the smallest detail','Kids sprint over to find the hidden bug!'], mb:['Let neighbors add tiny star dots','Invite community signatures at the base','Everyone grins finding their own mark!'],
      aft:'Wash brushes carefully and admire the sunny park wall together.', repP:'One sunny patch still looks a little muddy.',
      ra:['Layer crisp pale blue once dry','Good as new—fresh and glowing!'], rb:['Turn it into a cozy cloud bush','So clever—it fits the garden perfectly!'],
      ref:['How did planning shapes first help the whole team?','What detail would you add to a neighborhood mural?'] },

    { id:'artist-gallery-show', career:'artist', mentor:'Theo', title:'Mini Art Show Setup', sub:'Display every artwork clearly at kid-friendly height', wp:'Corner Art Gallery', scene:'scene-studio.svg', arch:'art-fashion-photo', color:'#8b5cf6', accent:'#34d399', res:'sketchSheets', res2:'paintSets', env:'studioFlow',
      skills:['Respect','Design','Organization'], act:'Hang or prop up one drawing at home with a neat title card next to it.',
      iss:['high-frame','Smaller guests cannot see the top drawings'],
      objs:[['easel-stand','Kid-Height Easels','Easy viewing height',1,{studioFlow:'Visible'},['high-frame'],'Height adjusted'],['title-cards','Artist Name Cards','Credit every creator',1,{studioFlow:'Proud'}],['lamp-glow','Warm Gallery Lights','Even soft brightness',1,{studioFlow:'Glowing'}],['guest-book','Kind Notes Book','Leave happy feedback',0,{studioFlow:'Welcoming'},['high-frame'],'Notes ready']],
      testBtn:'Walk the Gallery', testPass:'Every piece sits at eye level with warm light and a proud artist card!', testFail:'Place Kid-Height Easels so younger visitors can admire every painting.',
      hints:['Think about how tall your smallest guest is.','Name cards celebrate every artist’s hard work.','Leave walking space so visitors never bump artwork.'],
      f:['Eye-level art','Height & Credit','Accessibility, spatial flow, and celebrating effort'],
      intro:'Tonight families visit our studio for the first Mini Art Show!', tip:'Good galleries make every visitor—tall or small—feel invited.', resp:'Arrange paintings, labels, and lighting so every artist shines.',
      chall:'We hang a row of paintings way up high near the ceiling.',
      g:['Lower frames to comfortable height','Check from a kid’s point of view','Every smile lights up as kids spot their paintings clearly!','Hung art at kid-friendly height'],
      m:['Lower only one wall','Leave the back row up high','Shorter guests have to tiptoe for half the room.'],
      b:['Skip writing artist name cards','Hang pictures quickly without labels','Visitors cannot tell who painted each story.','Skipped artist name cards'],
      midOk:'What a warm gallery glow! A shy artist hides behind their painting.', midBad:'Let us add clear labels and lower our back row so everyone feels proud.',
      ma:['Read their story idea gently','Ask what part they loved making','They beam proudly telling guests!'], mb:['Point out their cheerful color mix','Highlight a kind note in the book','Confidence sparkles across their face!'],
      aft:'Gather kind guest notes and turn lights softly down.', repP:'Some paintings still sit too high for little siblings.',
      ra:['Move two pieces onto low easels','Everyone sees clearly and smiles!'], rb:['Add a tidy photo viewing booklet','Even wheelchair guests enjoy every detail!'],
      ref:['Why do name cards and eye-level displays matter?','What kind note would you write for a friend’s art?'] },

    { id:'artist-clay-shapes', career:'artist', mentor:'Theo', title:'Storybook Clay Creatures', sub:'Shape gentle sculptures that stand steady on their own', wp:'Clay & Craft Loft', scene:'scene-studio.svg', arch:'art-fashion-photo', color:'#f59e0b', accent:'#ec4899', res:'paintSets', res2:'sketchSheets', env:'studioFlow',
      skills:['Patience','3D Thinking','Repairing'], act:'Roll a ball of dough or crumpled foil and see how wide a base keeps it steady.',
      iss:['wobbly-legs','One playful clay owl tips over easily'],
      objs:[['clay-mat','Work Mat','Keep tables smooth',1,{studioFlow:'Neat'}],['wide-base','Sturdy Clay Base','Help shapes stand tall',1,{studioFlow:'Steady'},['wobbly-legs'],'Base reinforced'],['loop-tool','Smooth Shaping Tool','Carve tiny textures',1,{studioFlow:'Detailed'}],['damp-cloth','Damp Cloth','Keep clay soft',0,{studioFlow:'Supple'},['wobbly-legs'],'Clay smoothed']],
      testBtn:'Test Clay Balance', testPass:'Firm bases and smooth seams help every creature stand tall and proud!', testFail:'Add the Sturdy Clay Base so your creature does not wobble or tip.',
      hints:['Tall clay figures need wide feet or a sturdy base.','Smoothing seams gently stops parts from popping off later.','Small mistakes can always be reshaped calmly.'],
      f:['Sturdy base','Balance & Smooth Seams','Structural stability, tactile craft, and patience'],
      intro:'Today we sculpt tiny friendly owls and turtles out of air-dry clay!', tip:'Always build a strong, flat base before adding tall ears or wings.', resp:'Shape cheerful clay creatures that stand steady on the drying shelf.',
      chall:'A tall clay owl keeps leaning gently onto its beak.',
      g:['Widen the feet and press softly','Test balance after each step','Success! The smiling owl stands tall and proud!','Built a sturdy balanced base'],
      m:['Lean it against a cup','Prop it up instead of shaping','It looks steady now but tips when moved.'],
      b:['Add bigger wings on top','Make the head even heavier','It tumbles gently onto the soft mat.','Added top-heavy wings'],
      midOk:'Our clay friends look awesome! A friend’s turtle shell cracks slightly at the edge.', midBad:'Our owl still leans forward—let us widen its base before drying time.',
      ma:['Smooth gently with a damp finger','Blend the seam until silky','The crack vanishes like magic!'], mb:['Press a pretty leaf pattern over it','Turn the seam into art texture','Now it looks one-of-a-kind!'],
      aft:'Place creatures carefully on wax paper to dry overnight.', repP:'Our owl still wobbles slightly on its feet.',
      ra:['Press a cozy leaf pedestal underneath','Super sturdy and adorable!'], rb:['Reshape slightly wider feet together','Stands steady on the shelf!'],
      ref:['Why does a strong base matter in both art and building?','What creature would you sculpt next?'] },

    // --- FARMER (3) ---
    { id:'farmer-morning-water', career:'farmer', mentor:'Mateo', title:'Morning Garden Watering', sub:'Give thirsty seedlings just the right gentle drink', wp:'Sunrise Family Farm', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#16a34a', accent:'#38bdf8', res:'waterCans', res2:'seedPackets', env:'fieldHealth',
      skills:['Care','Observation','Sustainability'], act:'Touch the soil of a potted plant with a grown-up to see if it feels dry or damp.',
      iss:['dry-row','One sunny sprout row still looks thirsty'],
      objs:[['water-can','Gentle Sprinkler Can','Soft rain-like drops',1,{fieldHealth:'Watered'},['dry-row'],'Rows watered'],['soil-check','Moisture Meter Stick','Test before watering',1,{fieldHealth:'Checked'},['dry-row'],'Soil checked'],['mulch-bag','Straw Mulch Layer','Keep soil cool',1,{fieldHealth:'Protected'}],['sun-hat','Shade Hat & Gloves','Stay cool outside',0,{fieldHealth:'Safe'}]],
      testBtn:'Check Soil Moisture', testPass:'Damp soil, cool mulch, and gentle drops help every little sprout stretch up!', testFail:'Use the Gentle Sprinkler Can or Moisture Stick to check the thirsty row.',
      hints:['Always feel the soil before watering—too much water is as tricky as too little.','Water early in the morning before the bright sun warms up.','Mulch acts like a cozy hat for plant roots.'],
      f:['Gentle drops','Water Balance & Timing','Soil moisture sensing, water conservation, and morning timing'],
      intro:'Good morning on Sunrise Farm! Dew sparkles on our row of tiny bean sprouts.', tip:'Check the soil first—water the roots gently, not just the leaves.', resp:'Keep every garden row refreshed without wasting precious water.',
      chall:'The sunny tomato row feels dry while the shaded lettuce is already damp.',
      g:['Check each row before watering','Water dry roots with soft drops','Tomato leaves perk right up and water stays saved!','Checked soil before watering'],
      m:['Spray the whole patch fast','Give every row the exact same splash','Lettuce gets soggy puddles while tomatoes stay thirsty.'],
      b:['Wait until hot noon','Delay watering for hours','Tiny leaves droop softly in the warm breeze.','Waited until noon sun'],
      midOk:'Every sprout looks crisp and happy! We spot two friendly ladybugs on a leaf.', midBad:'Our sunny row still feels dry—let us tuck in gentle water and straw mulch.',
      ma:['Thank our ladybug helpers','Point out how they protect leaves','Kids cheer for nature’s tiny guardians!'], mb:['Sketch the sprout height today','Track weekly growth on the board','Watching growth feels so exciting!'],
      aft:'Hang the watering cans upside-down to drain cleanly.', repP:'The sunny row still drooped after morning chores.',
      ra:['Soak slowly right beside the roots','Leaves perk back up by lunch!'], rb:['Add cozy straw mulch around stems','Soil stays cool and moist!'],
      ref:['Why do farmers check soil before watering?','How do tiny helpers like ladybugs aid a farm?'] },

    { id:'farmer-harvest-market', career:'farmer', mentor:'Mateo', title:'Harvest Basket Market', sub:'Pick ripe produce gently and share crisp food', wp:'Farmstand Meadow', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#65a30d', accent:'#f97316', res:'harvestCrates', res2:'seedPackets', env:'fieldHealth',
      skills:['Sorting','Gentleness','Honesty'], act:'Sort a fruit bowl by color or ripeness with your family.',
      iss:['bruised-peaches','Soft berries got packed under heavy squash'],
      objs:[['soft-basket','Lined Berry Basket','Protect soft fruit',1,{fieldHealth:'Gentle'},['bruised-peaches'],'Soft fruit safe'],['heavy-crate','Sturdy Squash Crate','Heavy veggies low',1,{fieldHealth:'Sorted'},['bruised-peaches'],'Crates stacked smart'],['farm-sign','Fresh Sign Board','Clear friendly prices',1,{fieldHealth:'Welcoming'}],['shade-tarp','Canopy Shade Cloth','Keep greens crisp',0,{fieldHealth:'Cool'}]],
      testBtn:'Inspect Market Stand', testPass:'Heavy veggies sit low, soft berries shine on top, and shade keeps greens crisp!', testFail:'Add the Lined Berry Basket and Sturdy Squash Crate so nothing gets squished.',
      hints:['Pack heavy vegetables on the bottom and delicate fruit on top.','Shade keeps leafy greens fresh and crunchy.','Clear labels help neighbors pick what they love.'],
      f:['Gentle packing','Sorting & Freshness','Produce protection, display clarity, and reducing waste'],
      intro:'Neighbors are biking over for Saturday Farmstand morning!', tip:'Pack like a careful puzzle: heavy on the bottom, delicate on top.', resp:'Harvest, sort, and display crisp veggies without bruising soft fruit.',
      chall:'Someone piled big round pumpkins right beside ripe strawberries.',
      g:['Put soft berries in top lined baskets','Keep heavy crates low and sturdy','Every strawberry shines red and juicy for market day!','Packed heavy low, soft high'],
      m:['Set everything in one big basket','Sort only after neighbors arrive','A few bottom berries look squished.'],
      b:['Stack heavy squash above berries','Skip the lined baskets','Juice spots appear and we lose tasty snacks.','Stacked squash over berries'],
      midOk:'What a gorgeous farmstand! A neighbor asks what to cook with bright snap peas.', midBad:'Let us gently sort out those squished berries so every basket looks fresh.',
      ma:['Share a crunchy raw snack tip','Suggest eating sweet peas fresh','They smile buying a big crisp bag!'], mb:['Offer a recipe card from the kitchen','Simple stir-fry note for families','Neighbors thank you warmly!'],
      aft:'Compost soft stems cleanly and count our empty crates.', repP:'A few strawberries sat beneath heavy veggies.',
      ra:['Move berries to a fresh padded tray','Sweet and safe for shoppers!'], rb:['Set aside bruised ones for jam','Zero food wasted—smart thinking!'],
      ref:['How does careful sorting prevent food waste?','What farm fruit or veggie is your favorite?'] },

    { id:'farmer-pollinator-bed', career:'farmer', mentor:'Mateo', title:'Bee & Butterfly Border', sub:'Plant cheerful flowers to welcome helpful pollinators', wp:'Meadow Edge Garden', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#eab308', accent:'#16a34a', res:'seedPackets', res2:'waterCans', env:'fieldHealth',
      skills:['Stewardship','Patience','Ecosystems'], act:'Look out a window and count how many different colors of flowers or leaves you see.',
      iss:['bare-edge','Pollinators need varied blossoms near the crops'],
      objs:[['flower-mix','Native Flower Seeds','Bright bee magnets',1,{fieldHealth:'Blooming'},['bare-edge'],'Flowers planted'],['bee-bath','Shallow Bee Bath','Pebbles for landing',1,{fieldHealth:'Welcoming'},['bare-edge'],'Landing stones added'],['garden-label','Plant Marker Sticks','Track where seeds grow',1,{fieldHealth:'Labeled'}],['compost-scoop','Rich Compost Scoop','Healthy soil food',0,{fieldHealth:'Nourished'}]],
      testBtn:'Check Pollinator Strip', testPass:'Sunny blooms, cozy landing stones, and rich soil invite busy bees and butterflies!', testFail:'Plant Native Flower Seeds and the Shallow Bee Bath to welcome pollinators.',
      hints:['Bees love shallow dishes with pebbles so they can sip safely.','Flowers beside vegetables help pumpkins and berries grow.','A mix of bloom colors welcomes many friendly insects.'],
      f:['Flower seeds','Flowers & Safe Water','Biodiversity, pollinator habitat, and gentle gardening'],
      intro:'Today we plant a sunny wildflower strip beside our pumpkin patch!', tip:'Bees and butterflies are our farm’s best helpers.', resp:'Build a safe, colorful border that feeds helpful pollinators.',
      chall:'Bees need a safe spot to drink water without getting wet wings.',
      g:['Set pebbles in a shallow saucer','Give bees dry landing spots','Butterflies flutter happily down to sip safely!','Built safe pebble water dish'],
      m:['Fill a deep open bucket','Leave smooth deep water','Small insects cannot rest safely on the edge.'],
      b:['Skip flowers and plant plain grass','Keep the border empty','Fewer pollinators visit our pumpkin blossoms.','Left border empty'],
      midOk:'A butterfly just landed right on our sunny marigold! Let us mark the rows.', midBad:'Our pollinators still need a safe landing spot—let us add smooth stones.',
      ma:['Write cheerful wooden seed markers','Label every flower variety','Visitors love learning flower names!'], mb:['Sketch our first butterfly visitor','Start a farm nature journal','Kids beam drawing colorful wings!'],
      aft:'Water the new flower seeds softly like a spring drizzle.', repP:'Bees have nowhere safe to land near the water.',
      ra:['Place flat sunny stones inside the dish','Safe sips right away!'], rb:['Add a mossy twig bridge across','Clever and natural!'],
      ref:['How do flowers and bees help farmers grow food?','What tiny creature helps nature in your neighborhood?'] },

    // --- DENTIST (3) ---
    { id:'dentist-first-visit', career:'dentist', mentor:'Dr. Priya', title:'Brave First Smile Visit', sub:'Make a curious child’s first checkup fun and calm', wp:'Bright Smile Clinic', scene:'scene-clinic.svg', arch:'clinic-room', color:'#38bdf8', accent:'#f472b6', res:'brushKits', res2:'calmCards', env:'smileTrust',
      skills:['Reassurance','Clarity','Gentleness'], act:'Smile in the mirror and count to 20 slowly while pretending to brush gently in circles.',
      iss:['chair-jitters','A young guest feels unsure about the chair ride'],
      objs:[['demo-mirror','Show-&-Tell Mirror','Let kids look first',1,{smileTrust:'Curious'},['chair-jitters'],'Showed tools first'],['sunny-glasses','Cozy Sunglasses','Block bright lamp light',1,{smileTrust:'Comfy'},['chair-jitters'],'Eyes shaded'],['count-card','Tooth Counter Chart','Celebrate every tooth',1,{smileTrust:'Proud'}],['brush-gift','Rainbow Brush Kit','Fun take-home tool',0,{smileTrust:'Happy'}]],
      testBtn:'Check Smile Room', testPass:'Cozy sunglasses, a show-and-tell mirror, and a rainbow brush kit make smiles sparkle!', testFail:'Place the Show-&-Tell Mirror and Cozy Sunglasses so our guest feels relaxed.',
      hints:['Show every tool politely before using it—no surprises!','Fun sunglasses make bright checkup lamps feel cool.','Gentle counting turns checkups into a playful game.'],
      f:['Show first','Comfort & Fun','Tell-show-do communication, lighting comfort, and trust'],
      intro:'Today Maya visits the dentist for her very first big-kid smile check!', tip:'When kids see and hear what comes next, nerves melt into giggles.', resp:'Turn a first checkup into a calm, proud, smiling adventure.',
      chall:'Maya peeks nervously at the shiny spinning checkup chair.',
      g:['Let her test the chair button gently','Explain every sound like a spaceship','Maya giggles and takes a ride like an astronaut!','Used tell-show-do smoothly'],
      m:['Raise the chair right away','Skip the quick introduction','She surprises easily and wants a pause.'],
      b:['Shine the bright lamp first','Forget the cozy sunglasses','Maya squints and feels unsure about continuing.','Forgot comfort sunglasses'],
      midOk:'What a sparkly smile! Now Maya asks how long to brush every night.', midBad:'Maya still feels shy—let us pause and let her hold the tiny mirror first.',
      ma:['Sing a two-minute circle game','Brush gently like tiny clouds','Maya laughs counting her brush steps!'], mb:['Pick a bright sticker reward','Celebrate her super brave visit','She beams showing Mom her sticker!'],
      aft:'Wipe the mirror sparkling clean and wave goodbye to a happy smile.', repP:'The bright light made Maya squint gently.',
      ra:['Offer fun tinted sunglasses','Instant cool smile!'], rb:['Angle the lamp softly from the side','Comfy and calm right away!'],
      ref:['How does explaining steps first help people feel brave?','What makes brushing teeth more fun?'] },

    { id:'dentist-sugar-detective', career:'dentist', mentor:'Dr. Priya', title:'Smile Snack Detective', sub:'Help families spot crunchy tooth-friendly snacks', wp:'Smile Discovery Corner', scene:'scene-clinic.svg', arch:'clinic-room', color:'#06b6d4', accent:'#fbbf24', res:'brushKits', res2:'calmCards', env:'smileTrust',
      skills:['Teaching','Positivity','Healthy Habits'], act:'Pick one crunchy fruit or veggie snack today and drink a glass of water after.',
      iss:['confusing-chart','The snack poster looks crowded and unclear'],
      objs:[['apple-model','Crunchy Snack Cards','Apples, cheese & carrots',1,{smileTrust:'Clear'},['confusing-chart'],'Snack cards clear'],['water-cup','Sparkle Water Guide','Rinse gently after sweets',1,{smileTrust:'Helpful'}],['big-teeth','Giant Tooth Model','Practice tiny circles',1,{smileTrust:'Fun'}],['timer-sand','Two-Minute Sand Timer','Easy brushing rhythm',0,{smileTrust:'Playful'},['confusing-chart'],'Timer ready']],
      testBtn:'Check Teaching Table', testPass:'Clear snack cards, a giant tooth model, and a sand timer make healthy habits click!', testFail:'Set out the Crunchy Snack Cards so kids can easily compare everyday snacks.',
      hints:['Celebrate smart everyday swaps instead of scaring kids about treats.','Drinking plain water helps rinse teeth between meals.','Two minutes goes fast with a fun sand timer!'],
      f:['Clear snacks','Positivity & Clarity','Practical nutrition habits, water rinsing, and visual learning'],
      intro:'Kids are visiting our clinic booth to play Smile Snack Detective!', tip:'Keep food talk upbeat—water and crunchy snacks are everyday superheroes.', resp:'Help families choose fun tooth-friendly snacks and water breaks.',
      chall:'A kid wonders if they can never have a birthday cupcake again.',
      g:['Share the happy balance rule','Enjoy treats, drink water, brush gently','Huge grins! Kids love knowing balance beats rules.','Taught friendly balance rule'],
      m:['Say treats are totally banned','Make snacks sound scary','Kids look discouraged and quiet.'],
      b:['Skip talking about water','Leave the chart crowded','Families feel confused about simple daily steps.','Left snack tips confusing'],
      midOk:'Families love the detective game! A younger brother asks to try brushing the giant tooth.', midBad:'Let us simplify the snack board into big cheerful pictures.',
      ma:['Let him brush the giant model','Practice gentle circles together','He cheers proudly at every sparkly spot!'], mb:['Hand out a water-sip sticker card','Track crisp water breaks for a week','Kids race happily to fill it!'],
      aft:'Pack the tooth model cleanly and high-five our smile detectives.', repP:'Our snack poster still looks crowded with tiny text.',
      ra:['Sort into colorful picture pairs','Easy to read in one glance!'], rb:['Add green everyday stars','Kids immediately spot crunch heroes!'],
      ref:['Why is teaching happy balance better than scary rules?','What crunchy snack helps your smile feel fresh?'] },

    { id:'dentist-brush-workshop', career:'dentist', mentor:'Dr. Priya', title:'Kindergarten Brush Club', sub:'Lead a cheerful group brushing rhythm demo', wp:'Community Learning Room', scene:'scene-clinic.svg', arch:'clinic-room', color:'#22d3ee', accent:'#a78bfa', res:'brushKits', res2:'calmCards', env:'smileTrust',
      skills:['Leadership','Rhythm','Inclusivity'], act:'Notice whether soft gentle circles feel nicer on teeth than scrubbing hard.',
      iss:['rushed-scrub','Kids are scrubbing way too fast'],
      objs:[['soft-brush','Extra-Soft Brush Demo','Gentle on gums',1,{smileTrust:'Gentle'},['rushed-scrub'],'Gentle motion shown'],['puppet-pal','Smiling Dino Puppet','Makes demos silly',1,{smileTrust:'Joyful'}],['song-card','Two-Minute Tune','Steady friendly pace',1,{smileTrust:'Rhythmic'},['rushed-scrub'],'Calm pace set'],['take-bag','Home Brush Pouches','Ready for backpacks',0,{smileTrust:'Excited'}]],
      testBtn:'Preview Brush Club', testPass:'A giggling dino puppet, gentle pace card, and soft brushes turn brushing into a song!', testFail:'Add the Extra-Soft Brush Demo and Two-Minute Tune so kids learn gentle circles.',
      hints:['Hard scrubbing isn’t better—soft circles tickle teeth clean!','A silly puppet helps young listeners pay close attention.','Check both back teeth and front smiles gently.'],
      f:['Gentle circles','Pace & Fun','Motor-skill coaching, gum safety, and engaging demos'],
      intro:'Twenty excited kindergarteners are sitting on the rug for Brush Club!', tip:'Show, giggle, and practice together—tiny hands learn fast.', resp:'Teach a whole class how to brush softly and happily for two minutes.',
      chall:'Kids start zooming their demo brushes super fast across the air.',
      g:['Slow down with a gentle cloud song','Trace slow tiny circles together','Everyone hums along moving smoothly like calm clouds!','Slowed down with gentle song'],
      m:['Let them scrub fast for fun','Tell them just go faster','Kids miss the tricky back teeth corners.'],
      b:['Skip the dino puppet demo','Just read steps from a sheet','Half the rug gets wiggly and misses the lesson.','Read steps without visual demo'],
      midOk:'What a happy class! One child asks how much toothpaste fits on a brush.', midBad:'Let us gently slow the brushing speed so every smile stays comfy.',
      ma:['Show a tiny pea-sized dot','Simple visual kids remember easily','Everyone holds up one tiny fingertip!'], mb:['Cheer the back-tooth explorers','Remind kids to visit every corner','Big proud grins fill the rug!'],
      aft:'Pass out rainbow pouches neatly and thank the teacher.', repP:'Kids still scrub quickly in straight lines.',
      ra:['Trace sleepy turtle circles together','Giggles and calm smooth motions!'], rb:['Use the smiling dino to model gentle waves','Every kid copies perfectly!'],
      ref:['Why are gentle circles better than fast scrubbing?','How did music or puppets make learning easier?'] },

    // --- PILOT (3) ---
    { id:'pilot-preflight-check', career:'pilot', mentor:'Captain Eva', title:'Sunny Preflight Walkaround', sub:'Inspect plane checklists cleanly before welcoming guests', wp:'Harbor Airfield', scene:'scene-community.svg', arch:'space-aero', color:'#0ea5e9', accent:'#fbbf24', res:'checklists', res2:'weatherMaps', env:'flightReady',
      skills:['Precision','Safety First','Teamwork'], act:'Make a quick 3-item checklist before packing a backpack or heading outside.',
      iss:['missed-weather','One wind note still needs checking on the map'],
      objs:[['walk-pad','Preflight Checklist','Step-by-step review',1,{flightReady:'Checked'}],['weather-board','Cloud & Wind Chart','Plan a smooth path',1,{flightReady:'Clear'},['missed-weather'],'Weather checked'],['wing-flags','Bright Marker Cones','Safe ramp space',1,{flightReady:'Safe'}],['radio-headset','Clear Headset','Talk with tower',1,{flightReady:'Linked'},['missed-weather'],'Tower synced']],
      testBtn:'Run Preflight Check', testPass:'Checklist signed, clouds mapped, and tower linked—smooth skies ahead!', testFail:'Check the Cloud & Wind Chart and Clear Headset before taxiing out.',
      hints:['Real pilots never skip a single line on a checklist.','Checking wind and clouds early makes rides smoother for everyone.','Safety beats speed every single time.'],
      f:['Checklists first','Weather & Checklist','Aviation discipline, cross-checks, and calm communication'],
      intro:'Blue skies over Harbor Airfield! Let us inspect our sunny commuter plane.', tip:'Good pilots slow down to check everything twice.', resp:'Complete a calm preflight check so passengers enjoy a safe, smooth flight.',
      chall:'A light breeze shifts while the boarding team finishes loading bags.',
      g:['Recheck the wind chart with tower','Confirm the calmest takeoff plan','Tower clears us with a smile for a silky smooth departure!','Verified wind chart calmly'],
      m:['Keep the old weather note','Assume it stayed the same','We have to pause at the runway edge to double-check.'],
      b:['Skip the final line to stay early','Ignore the gentle wind shift','Our checklist feels incomplete and we must return to gate.','Skipped weather cross-check'],
      midOk:'Smooth climbing over sparkling clouds! A young passenger asks to hear about clouds.', midBad:'Our wind note needs a calm update with our ground helper before moving.',
      ma:['Share a friendly cloud announcement','Point out fluffy cumulus shapes','Passengers gaze out smiling!'], mb:['Invite kids to spot the harbor','Share a calm travel update','Everyone cheers softly at the view!'],
      aft:'Log our smooth arrival and thank the ground crew.', repP:'We still need to confirm our weather note with the tower.',
      ra:['Call tower clearly and update chart','Instant green check for smooth skies!'], rb:['Read both lines aloud with co-pilot','Teamwork catches every detail!'],
      ref:['Why do pilots use checklists even when they fly every day?','What would you enjoy seeing from above the clouds?'] },

    { id:'pilot-weather-detour', career:'pilot', mentor:'Captain Eva', title:'Cloudy Detour Route', sub:'Guide passengers gently around bumpy rain clouds', wp:'Skyline Flight Deck', scene:'scene-community.svg', arch:'space-aero', color:'#0284c7', accent:'#a78bfa', res:'weatherMaps', res2:'checklists', env:'flightReady',
      skills:['Calmness','Flexibility','Communication'], act:'Notice three shapes you can see in clouds outside today.',
      iss:['bumpy-route','A tall rain cloud sits along the planned line'],
      objs:[['route-map','Updated Flight Map','Plot gentle detour',1,{flightReady:'Smooth'},['bumpy-route'],'Detour mapped'],['cabin-mic','Cabin Greeting Mic','Calm friendly update',1,{flightReady:'Reassured'}],['radar-screen','Cloud View Display','Spot smooth sky early',1,{flightReady:'Clear'},['bumpy-route'],'Clouds spotted'],['fuel-card','Extra Margin Card','Confirm safe detour',0,{flightReady:'Balanced'}]],
      testBtn:'Test Flight Path', testPass:'Clear detour around the cloud bank with plenty of margin and calm cabin updates!', testFail:'Check the Updated Flight Map and Cloud View Display to steer into smooth air.',
      hints:['Steering around bumpy clouds keeps passengers happy and coffee unspilled!','A short calm announcement explains why the ride takes 5 extra minutes.','Check our route margin before changing course.'],
      f:['Smooth detour','Smooth Air & Calm News','Dynamic route planning, margin checking, and passenger trust'],
      intro:'We are cruising calmly toward Sunny Bay when tall puffy rain clouds appear ahead!', tip:'Passengers love hearing a calm, clear voice from the flight deck.', resp:'Plot a gentle detour around bumpy weather and keep everyone smiling.',
      chall:'Flying straight through the cloud adds gentle bumps; detouring adds 5 minutes.',
      g:['Take the smooth sunny detour','Tell passengers warmly why','Clear blue skies appear and everyone relaxes with smiles!','Chose smooth detour with calm update'],
      m:['Wait until right beside the cloud','Turn suddenly later','Passengers notice a quick wiggle before hearing why.'],
      b:['Keep flying straight toward bumps','Stay quiet on the intercom','Guests wonder why the ride feels bumpy.','Skipped detour and update'],
      midOk:'What a silky ride! A curious traveler asks why the sky looks brighter up high.', midBad:'Let us guide calmly toward clear air and share a reassuring note.',
      ma:['Explain how we fly above weather','Calm, joyful science in the sky','Everyone smiles learning something new!'], mb:['Point out a shining rainbow curve','Wish Sunny Bay visitors a fun trip','Happy applause ripples softly!'],
      aft:'Touch down gently and welcome families to sunny skies.', repP:'Guests have not heard why our path curved gently.',
      ra:['Give a warm clear cabin update','Everyone relaxes and enjoys the view!'], rb:['Coordinate smooth arrival time with ground','Zero hassle for waiting families!'],
      ref:['Why is arriving 5 minutes later often smarter than rushing?','How does a calm update help travelers feel safe?'] },

    { id:'pilot-kid-welcome', career:'pilot', mentor:'Captain Eva', title:'First-Time Flyer Welcome', sub:'Help a nervous kid turn takeoff jitters into wonder', wp:'Boarding Gate 4', scene:'scene-community.svg', arch:'space-aero', color:'#38bdf8', accent:'#34d399', res:'checklists', res2:'weatherMaps', env:'flightReady',
      skills:['Empathy','Kindness','Hospitality'], act:'Draw a cheerful window view of what you would love to fly over.',
      iss:['gate-nerves','A first-time flyer looks nervous near the door'],
      objs:[['wing-pin','Junior Flyer Wings','Special welcome pin',1,{flightReady:'Smiling'},['gate-nerves'],'Smiles started'],['map-card','Window Spotter Map','Spot rivers & clouds',1,{flightReady:'Curious'},['gate-nerves'],'Curiosity sparked'],['ear-pads','Cozy Ear Covers','Soft engine sound',1,{flightReady:'Comfy'}],['flight-book','Logbook Stamp','Celebrate the trip',0,{flightReady:'Proud'}]],
      testBtn:'Check Welcome Gate', testPass:'Junior wings, a spotter map, and cozy ear covers make first flights magical!', testFail:'Share the Junior Flyer Wings and Window Spotter Map to spark curiosity.',
      hints:['First-time flyers relax when they know what gentle hums to expect.','Turning a flight into a cloud-spotting game makes minutes fly!','A warm welcome sets the mood for the whole trip.'],
      f:['Warm welcome','Kindness & Clarity','Passenger care, sensory comfort, and confidence building'],
      intro:'Boarding starts at Gate 4, and Leo is taking his very first airplane ride!', tip:'Curiosity is the best medicine for jitters.', resp:'Welcome Leo warmly so his first trip feels exciting and safe.',
      chall:'Leo grips his teddy tightly when he hears the gentle gate ramp hum.',
      g:['Invite him to peek at the flight deck','Explain friendly sounds warmly','Leo’s eyes sparkle and he asks to count the clouds!','Welcomed Leo calmly'],
      m:['Give a quick wave from afar','Keep rushing boarding lines','Leo still looks unsure walking to his seat.'],
      b:['Skip explaining the soft hums','Close the door quietly','Every little beep surprises him during boarding.','Skipped reassuring greeting'],
      midOk:'Leo is giggling spotting tiny bridges below! Time for landing prep.', midBad:'Let us send a friendly sticker map to Leo’s seat before departure.',
      ma:['Stamp his Junior Flyer card','Celebrate his brave first flight','Leo grins showing the whole row!'], mb:['Point out the sparkling clouds','Explain the soft swoosh of landing','He claps proudly at touchdown!'],
      aft:'Stand by the door waving goodbye to smiling travelers.', repP:'Leo still looks shy about the soft landing swoosh.',
      ra:['Share a friendly note about wheels down','Leo nods calmly and counts down!'], rb:['Offer cozy ear pads for comfort','Smooth quiet smile all the way home!'],
      ref:['How did turning fear into curiosity help Leo?','What would you tell a friend taking their first flight?'] },

    // --- BUILDER (3) ---
    { id:'builder-birdhouse-deck', career:'builder', mentor:'Devon', title:'Community Garden Bench', sub:'Measure twice and build a smooth, sturdy park bench', wp:'Sunny Woodshop', scene:'scene-workshop.svg', arch:'building-workshop', color:'#d97706', accent:'#34d399', res:'woodPlanks', res2:'toolKits', env:'buildStrength',
      skills:['Measuring','Patience','Craftsmanship'], act:'Measure the length of a book using your hand-spans and compare with a friend.',
      iss:['uneven-leg','One bench leg sits slightly shorter than the others'],
      objs:[['tape-measure','Measuring Tape','Measure twice, cut once',1,{buildStrength:'Exact'},['uneven-leg'],'Lengths matched'],['sand-block','Smooth Sand Block','Zero rough splinters',1,{buildStrength:'Smooth'}],['brace-bar','Sturdy Cross Brace','Stop side wobbles',1,{buildStrength:'Solid'},['uneven-leg'],'Bench steady'],['goggles-set','Safety Goggles','Protect busy eyes',0,{buildStrength:'Safe'}]],
      testBtn:'Test Bench Balance', testPass:'Matched legs, silky smooth edges, and a solid brace—ready for sunny park chats!', testFail:'Use the Measuring Tape and Sturdy Cross Brace so the bench sits rock steady.',
      hints:['Measuring twice keeps all four legs the exact same height!','Sanding edges keeps sleeves and fingers safe from splinters.','Always wear safety goggles when building.'],
      f:['Measure twice','Accuracy & Smooth Finish','Precision measuring, stability bracing, and safety gear'],
      intro:'Neighbors asked our woodshop to build a cozy bench for the flower garden!', tip:'Smooth corners and steady legs make furniture last for years.', resp:'Measure, brace, and sand a sturdy bench for every neighbor.',
      chall:'Two bench legs look almost the same—one is slightly shorter!',
      g:['Measure all four side-by-side first','Match carefully before fastening','Click—all four legs sit flat with zero wobble!','Measured all legs accurately'],
      m:['Fasten first and shim later','Skip checking with tape','The bench rocks gently when someone leans.'],
      b:['Eyeball the lengths quickly','Forget sanding the armrest edge','The seat tilts slightly and feels rough to touch.','Skipped measuring and sanding'],
      midOk:'Rock solid and silky smooth! Neighbors ask where to place it for shade.', midBad:'Our bench still rocks slightly—let us square the legs and smooth the edge.',
      ma:['Set it beside the blooming apple tree','Cool afternoon shade for readers','Neighbors smile testing it out!'], mb:['Paint a cheerful sunflower stencil','Bright art welcomes everyone','Kids grin spotting the sunny seat!'],
      aft:'Sweep sawdust neatly and hang goggles on their hooks.', repP:'The bench still leans slightly on one corner.',
      ra:['Trim and match the leg with tape','Flat and rock steady right away!'], rb:['Add a tidy leveling foot pad','Zero wobble on garden stone!'],
      ref:['Why do builders say “measure twice, cut once”?','How does sanding edges show care for people?'] },

    { id:'builder-library-shelf', career:'builder', mentor:'Devon', title:'Little Free Book Nook', sub:'Build a weather-friendly shelf for sharing stories', wp:'Town Carpentry Yard', scene:'scene-workshop.svg', arch:'building-workshop', color:'#b45309', accent:'#38bdf8', res:'woodPlanks', res2:'toolKits', env:'buildStrength',
      skills:['Planning','Weather Care','Community'], act:'Stack five books neatly and check how wide a shelf keeps them from tipping.',
      iss:['leaky-roof','Raindrops could sneak onto the book shelf'],
      objs:[['roof-slope','Sloped Weather Roof','Sheds rain cleanly',1,{buildStrength:'Dry'},['leaky-roof'],'Roof protects books'],['clear-door','Clear Latch Door','Easy for small hands',1,{buildStrength:'Easy'}],['seal-coat','Water-Safe Finish','Protects wood grain',1,{buildStrength:'Sealed'},['leaky-roof'],'Wood sealed'],['low-post','Accessible Post Height','Everyone reaches books',0,{buildStrength:'Inclusive'}]],
      testBtn:'Test Rain Protection', testPass:'Sloped roof, sealed wood, and a gentle door keep neighborhood stories cozy and dry!', testFail:'Add the Sloped Weather Roof and Water-Safe Finish so rain rolls safely away.',
      hints:['Sloped roofs let raindrops slide off instead of pooling.','A clear latch lets readers see books while keeping wind out.','Set the box low enough so kids can reach comfortably!'],
      f:['Rain roof','Dry Books & Easy Reach','Weatherproofing, accessibility, and durability'],
      intro:'Today we build a cheerful Little Free Library box for Oak Street!', tip:'Think about sunny days, rainy days, and little readers reaching up.', resp:'Build a sturdy, rain-safe outdoor nook full of neighborhood stories.',
      chall:'A flat wooden roof looks simpler, but rain could pool on top.',
      g:['Angle the roof with a slight slope','Add a neat overhanging edge','Water rolls right off while books stay crisp and dry!','Built sloped rainproof roof'],
      m:['Keep it flat with thin paint','Hope the rain stays light','Puddles rest on top after a shower.'],
      b:['Leave the front wide open','Skip the door latch','Windy breezes peek inside and ruffle pages.','Skipped weather protection'],
      midOk:'What a charming book nook! A neighbor drops off three picture books.', midBad:'Let us add a sloped roof strip so stories stay dry during spring showers.',
      ma:['Put picture books on the low shelf','Little readers grab favorites easily','Two kids cheer finding dinosaur tales!'], mb:['Paint a cheerful welcome plaque','Invite neighbors to share kindly','Smiles gather around Oak Street!'],
      aft:'Pack tools neatly and brush off wood shavings.', repP:'Water could still sneak onto the top shelf.',
      ra:['Add a sloped cedar shingle cap','Dry and cozy inside!'], rb:['Seal every seam with weather coat','Built to last through seasons!'],
      ref:['How does a simple roof slope protect books?','What favorite story would you share in a book nook?'] },

    { id:'builder-stage-steps', career:'builder', mentor:'Devon', title:'School Play Painted Steps', sub:'Build safe, sturdy risers for the class puppet show', wp:'School Multipurpose Room', scene:'scene-workshop.svg', arch:'building-workshop', color:'#92400e', accent:'#ec4899', res:'woodPlanks', res2:'toolKits', env:'buildStrength',
      skills:['Safety','Teamwork','Precision'], act:'Count the stairs in a building or draw a sturdy triangle brace that keeps shelves upright.',
      iss:['slip-edge','Step edges need grip tape and clear stripes'],
      objs:[['grip-tape','Bright Grip Strips','Prevent sneaky slips',1,{buildStrength:'Grippy'},['slip-edge'],'Edges safe'],['side-rail','Helpful Hand Rail','Steady climbing support',1,{buildStrength:'Steady'},['slip-edge'],'Rail secured'],['brace-wedge','Solid Stage Braces','Zero shake underneath',1,{buildStrength:'Strong'}],['broom-kit','Cleanup Sweep Kit','Keep stage dust-free',0,{buildStrength:'Neat'}]],
      testBtn:'Test Puppet Stage', testPass:'Solid braces, bright grip strips, and a steady rail—showtime feels super safe!', testFail:'Place Bright Grip Strips and a Helpful Hand Rail before performers step up.',
      hints:['High-visibility strips help performers see every step edge.','Sturdy triangle braces keep risers quiet and wiggle-free.','Sweep loose screws or dust away before rehearsal.'],
      f:['Steady steps','Grip & Bracing','Fall prevention, weight support, and clear edge contrast'],
      intro:'The class puppet show opens tomorrow and we are setting up their bright mini-stage!', tip:'Strong hidden braces make every step feel rock solid.', resp:'Build sturdy, non-slip stage steps so young actors shine safely.',
      chall:'Smooth painted steps look pretty, though socks can slide slightly.',
      g:['Add bright grip tape on each edge','Test firmly before rehearsal','Performers step up easily and bounce proudly!','Added bright grip strips'],
      m:['Leave the front step plain','Tell actors to tread carefully','A sock slides slightly during rehearsal.'],
      b:['Skip adding the side rail','Stack risers without bracing','The stairs wobble gently when two kids climb.','Skipped bracing and rail'],
      midOk:'What a rock-solid stage! Actors ask for a handy shelf behind the curtain.', midBad:'Let us add grip edges and check every brace before curtain call.',
      ma:['Bolt a neat puppet-prop shelf','Keep stars and crowns right at hand','Actors cheer at the clever helper!'], mb:['Tape glowing backstage spots','Help kids find their places easily','Rehearsal flows like magic!'],
      aft:'Do a final sweep for zero loose nails and test every screw.', repP:'The stage edge still feels slippery under socks.',
      ra:['Press bright non-slip tape on every edge','Safe traction and crisp visibility!'], rb:['Tighten the side rail firmly','Steady climbing for everyone!'],
      ref:['Why are invisible supports underneath just as important as paint?','How does teamwork help build bigger things safely?'] },

    // --- BAKER (3) ---
    { id:'baker-morning-rolls', career:'baker', mentor:'Lina', title:'Warm Cinnamon Roll Morning', sub:'Time rising dough so trays emerge golden and fluffy', wp:'Honeybee Bakery', scene:'scene-kitchen.svg', arch:'kitchen-bakery', color:'#ec4899', accent:'#f59e0b', res:'flourBins', res2:'frostingJars', env:'bakeryOrder',
      skills:['Patience','Measuring','Warmth'], act:'Look at a measuring cup with a grown-up and talk about why baking loves exact scoops.',
      iss:['flat-rolls','One tray rushed into the oven before rising'],
      objs:[['rise-bowl','Cozy Rising Bowl','Warm towel nap time',1,{bakeryOrder:'Fluffy'},['flat-rolls'],'Dough risen nicely'],['measure-cup','Exact Measuring Cups','Level scoops every time',1,{bakeryOrder:'Balanced'}],['tray-paper','Parchment Sheet','Zero sticky bottoms',1,{bakeryOrder:'Clean'}],['timer-bell','Bakery Timer','Golden crust alert',0,{bakeryOrder:'Golden'},['flat-rolls'],'Timer checked']],
      testBtn:'Peek in the Oven', testPass:'Fluffy dough, exact scoops, and a golden timer—the bakery smells heavenly!', testFail:'Give dough time in the Cozy Rising Bowl and set the Bakery Timer.',
      hints:['Warm dough needs a quiet nap to grow soft and fluffy.','Baking loves level measuring cups—not overflowing hills!','A timer saves golden rolls from getting too toasty.'],
      f:['Rising time','Measuring & Patience','Yeast timing, accurate ratios, and oven safety'],
      intro:'Sunrise at Honeybee Bakery! Early neighbors love warm cinnamon swirls.', tip:'You cannot rush fluffy dough—patience is the secret ingredient.', resp:'Measure carefully, let dough rise cozy, and bake golden morning rolls.',
      chall:'A long morning line makes it tempting to bake dough before it finishes rising.',
      g:['Let dough rest the full cozy nap','Set a clear timer for the oven','Fluffy, pillowy swirls emerge golden and smell like magic!','Let dough rise patiently'],
      m:['Bake early to move faster','Open the oven too soon','The swirls turn out smaller and less fluffy.'],
      b:['Skip leveling the flour cup','Guess the sugar spoonfuls','The dough feels too firm and needs adjusting.','Guessed baking measurements'],
      midOk:'Mmm, golden swirls! A neighbor asks for a gentle frosting drizzle.', midBad:'Let us give tray two its full cozy rest so the afternoon batch is extra fluffy.',
      ma:['Swirl light vanilla icing','Warm glossy ribbons on top','Neighbors smile at the first bite!'], mb:['Offer extra cinnamon sugar dust','Cozy fragrance fills the block','Everyone cheers for Honeybee Bakery!'],
      aft:'Cool racks safely and wipe flour dust cleanly off the counter.', repP:'Tray one baked slightly firm and flat.',
      ra:['Brush gently with warm glaze','Soft, sweet, and delicious!'], rb:['Give batch two a warm towel rest','Tall fluffy swirls win smiles!'],
      ref:['Why does baking need patience more than rushing?','What yummy aroma reminds you of a cozy kitchen?'] },

    { id:'baker-allergy-cupcakes', career:'baker', mentor:'Lina', title:'Celebration Cupcake Box', sub:'Bake a bright birthday set everyone can share safely', wp:'Ribbon Cake Shop', scene:'scene-kitchen.svg', arch:'kitchen-bakery', color:'#f472b6', accent:'#38bdf8', res:'flourBins', res2:'frostingJars', env:'bakeryOrder',
      skills:['Thoughtfulness','Attention','Creativity'], act:'Sketch a colorful birthday cupcake design using your favorite shapes and sprinkles.',
      iss:['mixed-box','One dairy-free cupcake needs a separate star box'],
      objs:[['star-box','Separate Star Box','Clear safe packing',1,{bakeryOrder:'Safe'},['mixed-box'],'Boxes separated'],['piping-bag','Clean Piping Bag','Pretty frosting swirls',1,{bakeryOrder:'Festive'}],['tag-card','Flavor Label Card','Easy allergen guide',1,{bakeryOrder:'Labeled'},['mixed-box'],'Labels clear'],['sprinkle-jar','Rainbow Sprinkles','Joyful final pop',0,{bakeryOrder:'Cheerful'}]],
      testBtn:'Inspect Cake Boxes', testPass:'Sparkly swirls, crisp labels, and a separate star box mean every guest celebrates!', testFail:'Use the Separate Star Box and Flavor Label Card so everyone eats safely.',
      hints:['Pack allergy-friendly cupcakes in their own clearly labeled box.','Keep frosting tools clean between regular and dairy-free batches.','A cheerful design makes every guest feel equally special!'],
      f:['Clear boxes','Safety & Joy','Allergen separation, frosting hygiene, and inclusive celebration'],
      intro:'Today we decorate a rainbow birthday order with one special dairy-free box!', tip:'Special cupcakes should look just as joyful as every other treat.', resp:'Decorate bright cupcakes and pack allergy-safe boxes with zero mix-ups.',
      chall:'Both regular and dairy-free cupcakes have matching white frosting.',
      g:['Box dairy-free separately with a star','Match pretty swirls on both','Every birthday guest grabs a safe, gorgeous cupcake!','Separated and labeled clearly'],
      m:['Set them in one tray corner','Point out which row is which','One bump slides them close together.'],
      b:['Skip flavor cards completely','Pack fast to finish early','Parents pause unsure which cupcake is safe.','Skipped box separation'],
      midOk:'What festive cupcakes! A shy kid asks for a tiny blue star on top.', midBad:'Let us separate that special box clearly so there is zero guessing at the party.',
      ma:['Pipe a bright sky-blue star','Match every joyful detail','The birthday kid beams with delight!'], mb:['Tuck a sweet birthday note card','Share clear ingredient kindness','Parents thank you sincerely!'],
      aft:'Rinse piping tips spotless and sweep stray sparkles.', repP:'Matching white cupcakes sit side-by-side with no tag.',
      ra:['Move dairy-free treats to a fresh box','Zero doubt—bright star label added!'], rb:['Add a cute colored wrapper ring','Instantly clear and super festive!'],
      ref:['How does careful labeling make celebrations welcoming?','What cupcake decoration would you invent?'] },

    { id:'baker-bread-share', career:'baker', mentor:'Lina', title:'Neighborhood Bread Basket', sub:'Bake warm loaves and share extra evenly with friends', wp:'Village Hearth', scene:'scene-kitchen.svg', arch:'kitchen-bakery', color:'#d97706', accent:'#fbbf24', res:'flourBins', res2:'frostingJars', env:'bakeryOrder',
      skills:['Sharing','Counting','Respect'], act:'Count evenly how many slices or crackers two friends would share from a small snack.',
      iss:['uneven-share','One basket ran short before the last table'],
      objs:[['loaf-rack','Cooling Wire Rack','Keep crusts crisp',1,{bakeryOrder:'Crisp'}],['count-sheet','Basket Tally Card','Fair count for all',1,{bakeryOrder:'Fair'},['uneven-share'],'Tally verified'],['cloth-wrap','Linen Bread Cloth','Keep loaves cozy',1,{bakeryOrder:'Warm'}],['paper-bag','Share Paper Bags','Easy takeaway pack',0,{bakeryOrder:'Packed'},['uneven-share'],'Shares balanced']],
      testBtn:'Check Share Baskets', testPass:'Crisp warm loaves, fair tallies, and cozy cloths ensure every table gets a loaf!', testFail:'Check the Basket Tally Card so no neighbor basket runs short.',
      hints:['Counting loaves before packing ensures every family gets a fair share.','Cooling on wire racks keeps bottom crusts wonderfully crisp.','Cloth wraps hold gentle warmth without making bread soggy.'],
      f:['Fair count','Sharing & Crust Care','Batch allocation, cooling physics, and community generosity'],
      intro:'It is Friday Community Bread Day—every street receives warm loaves!', tip:'Count first, pack evenly, and everyone takes home a warm smile.', resp:'Cool, count, and pack golden loaves fairly for every neighbor basket.',
      chall:'Four baskets are ready, and Basket 1 grabs two extra loaves by mistake.',
      g:['Use a tally card for every basket','Double-check count before tying','Every single basket holds the exact same warm welcome!','Counted baskets fairly'],
      m:['Pack fast without tallying','See what is left at the end','Basket 4 ends up looking smaller than the rest.'],
      b:['Stack hot loaves straight into bags','Skip the wire cooling rack','Steam softens the crunchy golden crust.','Skipped cooling rack'],
      midOk:'Every basket is warm, crisp, and fair! A neighbor offers a jar of honey.', midBad:'Basket 4 still looks short—let us balance the loaves kindly now.',
      ma:['Tie a cheerful thank-you ribbon','Share warm words across the porch','Smiles spread down the whole street!'], mb:['Include a simple toast recipe note','Suggest honey and sliced pears','Neighbors rave about the cozy idea!'],
      aft:'Brush flour neatly into the compost bin and wipe the rack.', repP:'Basket 4 ran one loaf short of the others.',
      ra:['Rebalance evenly with a fresh loaf','Every family feels warmly remembered!'], rb:['Add two golden morning buns','Even better—zero table left out!'],
      ref:['Why does counting fairly help a community share?','How does sharing warm food bring neighbors together?'] }
  ];

  if (global.KIDVENTURE_SCENARIO_BUILDER) {
    global.KIDVENTURE_SCENARIO_BUILDER.registerScenarioPack(RAW.map(expand));
  }
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 4: Broader Scenarios
// ---------------------------------------------------------------------
// Kidventure Career Quest — Broader Careers Collection Scenario Pack (10 careers x 3 = 30 scenarios)
// Completes all 11 Broader professions alongside Scientist in career-scenarios-data.js.
(function (global) {
  var CONSUMABLE_RE = /(treat|snack|seed|water|flour|frosting|produce|paint|sticker|badge|tape|strip|plank|wood|pebble|battery|cell|coin|ticket|bandage|swab|cup|drop|label|tag|card|sheet|note|strap|sample|crumb|ingredient|dough|soil|mulch|soap|cloth|patch|tile|cone)/i;

  function expand(d) {
    var objs = d.objs.map(function (o, idx) {
      var explicitCost = (typeof o[3] === 'number') ? o[3] : 1;
      var labelText = String(o[0] || '') + ' ' + String(o[1] || '');
      var isNonConsumable = /(mat|scope|stethoscope|table|bench|mirror|chart|board|sign|canopy|tent|cone|helmet|vest|hose|paddle|map|net|bin|box|rack|desk|easel|tripod|camera|lamp|sensor|solar|turbine|wheel|scale|display|station|cushion|pillow|rug|nook|zone|path|loop|chair|seat|book|pad|folder|timer|bell|plan|checklist|log|kit|tool|spoon|whisk|bowl|pan|tray|apron|brush|comb|glove|gear|clip|gauge|meter|panel)/i.test(labelText);
      var consumes = explicitCost > 0 && CONSUMABLE_RE.test(labelText) && !isNonConsumable;
      return {
        id: o[0], label: o[1], shortDesc: o[2],
        costResource: consumes ? d.res : null,
        costAmount: consumes ? explicitCost : 0,
        envPatch: o[4] || {}, issueMatchIds: o[5] || [],
        issueFixLabel: o[6] || o[1], doneLabel: o[7] || (o[1] + ' ready'),
        slot: idx
      };
    });
    return {
      id: d.id, careerId: d.career, mentor: d.mentor,
      title: d.title, subtitle: d.sub, workplace: d.wp,
      sceneSrc: './images/' + d.scene,
      safetyMode: d.safe || 'general-safe',
      archetype: d.arch,
      skills: d.skills, activity: d.act,
      resKey: d.res, res2Key: d.res2,
      envKey: d.env, envStart: 'Ready', envGood: 'Smooth', envBad: 'Needs Check',
      charKey: 'guestMood',
      issueId: d.iss[0], issueLabel: d.iss[1],
      objects: objs.map(function (o) { return o.label; }),
      interactiveConfig: {
        archetype: d.arch,
        themeColor: d.color || '#7c6ee6',
        accentColor: d.accent || '#38bdf8',
        title: d.title,
        instruction: d.inst || ('Tap items below to prepare the ' + d.wp.toLowerCase() + ', then press Test.'),
        testButtonLabel: d.testBtn || 'Test Our Plan',
        testPassText: d.testPass,
        testFailText: d.testFail,
        objects: objs
      },
      hints: d.hints,
      focus68: d.f[0], focus910: d.f[1], focus1112: d.f[2],
      cons910: d.f[1].split(' & '), cons1112: d.f[2].split(', '),
      intro68: d.intro + ' Let us take one calm step together!',
      intro910: d.intro + ' Think about two things that matter most today.',
      intro1112: d.intro + ' We will balance quality, fairness, and smart evidence.',
      tip68: d.tip, tip910: d.tip + ' Pause and check the details before rushing.',
      tip1112: d.tip + ' Consider how your choice shapes the whole project.',
      resp68: d.resp, resp910: d.resp + ' Track resources and team needs carefully.',
      resp1112: d.resp + ' Plan thoughtfully so every user benefits.',
      chall68: d.chall, chall910: d.chall + ' Remember to weigh ' + d.f[1].toLowerCase() + '.',
      chall1112: d.chall + ' Balance ' + d.f[2].toLowerCase() + '.',
      goodId: 'careful-plan', goodLabel68: d.g[0], goodSum68: d.g[1], goodResult68: d.g[2],
      goodLabel910: d.g[0], goodSum910: d.g[1], goodResult910: d.g[2] + ' Everyone notices your thoughtful planning.',
      goodLabel1112: d.g[0], goodSum1112: d.g[1], goodResult1112: d.g[2] + ' Your balanced approach earns strong confidence.',
      goodDone: d.g[3] || d.g[0],
      mixLabel910: d.m[0], mixSum910: d.m[1], mixResult910: d.m[2], mixDone: d.m[0],
      badId: 'quick-skip', badLabel68: d.b[0], badSum68: d.b[1], badResult68: d.b[2],
      badLabel910: d.b[0], badSum910: d.b[1], badResult910: d.b[2],
      badLabel1112: d.b[0], badSum1112: d.b[1], badResult1112: d.b[2],
      badDone: d.b[3] || d.b[0],
      midOk68: d.midOk, midOk910: d.midOk + ' Now let us make the next step even stronger.',
      midOk1112: d.midOk + ' Early preparation gives us room to refine details.',
      midBad68: d.midBad, midBad910: d.midBad + ' Let us solve the hiccup calmly together.',
      midBad1112: d.midBad + ' Great teams diagnose earlier gaps honestly and fix them.',
      midALabel68: d.ma[0], midASum68: d.ma[1], midARes68: d.ma[2],
      midALabel910: d.ma[0], midASum910: d.ma[1], midARes910: d.ma[2],
      midALabel1112: d.ma[0], midASum1112: d.ma[1], midARes1112: d.ma[2],
      midBLabel68: d.mb[0], midBSum68: d.mb[1], midBRes68: d.mb[2],
      midBLabel910: d.mb[0], midBSum910: d.mb[1], midBRes910: d.mb[2],
      midBLabel1112: d.mb[0], midBSum1112: d.mb[1], midBRes1112: d.mb[2],
      aft68: d.aft, aft910: d.aft + ' Double-check supplies before wrapping up.',
      aft1112: d.aft + ' Review quality so everything holds up reliably.',
      repPrompt68: d.repP, repPrompt910: d.repP + ' Choose a practical fix.',
      repPrompt1112: d.repP + ' Fixing this clearly strengthens trust in our work.',
      repALabel: d.ra[0], repARes: d.ra[1],
      repBLabel: d.rb[0], repBRes: d.rb[1],
      ref68: d.ref, ref910: d.ref.concat(['What happened later because of your first choice?']),
      ref1112: d.ref.concat(['How did balancing tradeoffs shape your design?', 'What would you test next time?'])
    };
  }

  var RAW = [
    // --- ARCHITECT (3) ---
    { id:'architect-sunny-library', career:'architect', mentor:'Jonas', title:'Daylight Reading Room', sub:'Bring natural sunlight and cozy nooks into a town library', wp:'Architecture Studio', scene:'scene-workshop.svg', arch:'building-workshop', color:'#6366f1', accent:'#fbbf24', res:'blueprints', res2:'scaleModels', env:'designFlow',
      skills:['Spatial Thinking','Listening','Inclusivity'], act:'Notice which window in your home brings in the softest reading light.',
      iss:['dark-corner','The back reading nook feels too dim for storybooks'],
      objs:[['sky-window','High Clerestory Window','Soft bouncing daylight',1,{designFlow:'Bright'},['dark-corner'],'Sunlight added'],['ramp-entry','Smooth Wide Entry','Easy for wheelchairs & strollers',1,{designFlow:'Accessible'}],['quiet-alcove','Acoustic Book Nook','Hushed cozy seating',1,{designFlow:'Calm'}],['shade-fin','Sun Shade Louvers','Block harsh glare',0,{designFlow:'Balanced'},['dark-corner'],'Glare softened']],
      testBtn:'Test Daylight Model', testPass:'Soft sunlight fills every bookshelf with zero glare and wide smooth doorways!', testFail:'Add the High Clerestory Window to brighten the dim reading nook.',
      hints:['High windows bounce daylight gently deep into a room.','Good libraries feel welcoming for strollers, kids, and grandparents.','Shade fins keep bright sun from glaring on pages.'],
      f:['Soft daylight','Light & Access','Daylighting, acoustics, and universal accessibility'],
      intro:'Neighbors asked us to redesign the kids’ wing of the town library!', tip:'Great buildings serve the sunlight, the wind, and every person walking inside.', resp:'Shape a bright, calm reading room that welcomes every visitor.',
      chall:'The back bookshelf sits in shadow while the front windows get harsh glare.',
      g:['Add high windows plus gentle shades','Check light on our cardboard model','Every shelf glows softly—even the back cozy corner!','Added high daylight windows'],
      m:['Add one giant front window','Skip shading the sunny side','Front tables squint while back corners stay dim.'],
      b:['Keep walls solid with tiny lamps','Ignore natural sun angles','The room feels dark and uses extra daytime energy.','Skipped daylight layout'],
      midOk:'What a luminous library! A parent asks where a quiet stroller path fits.', midBad:'Let us brighten that back corner using soft high windows on our model.',
      ma:['Widen the central aisle softly','Clear curved paths between shelves','Strollers and friends glide past easily!'], mb:['Tuck a cozy reading bench below','Sun-dappled window seat','Kids race happily to claim a spot!'],
      aft:'Present our scale model cleanly and note neighbors’ smiles.', repP:'The back reading nook still sits in shadow.',
      ra:['Rotate a tiny skylight shaft over the nook','Golden daylight spills right onto the pages!'], rb:['Add bright matte cream wall paint','Soft light bounces twice as far!'],
      ref:['How do architects use sunlight as a building tool?','What cozy corner would you design in a dream library?'] },

    { id:'architect-courtyard-shade', career:'architect', mentor:'Jonas', title:'Shaded School Courtyard', sub:'Cool a sunny play yard using trees, breezeways, and seating', wp:'Design Draft Table', scene:'scene-workshop.svg', arch:'building-workshop', color:'#0ea5e9', accent:'#34d399', res:'blueprints', res2:'scaleModels', env:'designFlow',
      skills:['Climate Thinking','Sketching','Teamwork'], act:'Compare the temperature of a sunny sidewalk vs. a shady spot under a tree with a grown-up.',
      iss:['hot-bench','Midday benches sit in full hot sun'],
      objs:[['shade-tree','Shade Tree Canopy','Natural cool breeze',1,{designFlow:'Cool'},['hot-bench'],'Shade added'],['pergola-slats','Slatted Wood Pergola','Pretty dappled shade',1,{designFlow:'Shaded'},['hot-bench'],'Overhead shade set'],['water-station','Refill Bottle Fountain','Fresh cool drinks',1,{designFlow:'Refreshing'}],['wind-path','Open Breeze Corridor','Let cool air flow',0,{designFlow:'Airy'}]],
      testBtn:'Run Sun & Shade Check', testPass:'Dappled shade, cool trees, and open breeze paths make lunchtime super comfy!', testFail:'Place the Shade Tree Canopy or Wood Pergola over the sunny lunch benches.',
      hints:['Trees cool a courtyard naturally while inviting birds.','Open walkways let gentle afternoon breezes glide through.','Sketch morning and afternoon shadows before finalizing!'],
      f:['Cool shade','Shade & Breeze','Microclimate design, airflow, and durable seating'],
      intro:'Students say the school lunch courtyard gets way too bright and warm at noon!', tip:'Shade and breeze turn hot yards into everyone’s favorite hangout.', resp:'Redesign the courtyard so benches feel cool, bright, and breezy.',
      chall:'Our lunch benches sit smack in the sunniest strip of concrete.',
      g:['Place trees and a pergola over seating','Leave an open breeze lane','Lunchtime feels 10 degrees cooler and buzzing with laughter!','Shaded seating and airflow'],
      m:['Paint benches lighter colors only','Leave them under direct sun','Seats look brighter but stay pretty warm at noon.'],
      b:['Build tall solid walls around lunch','Block the summer breeze completely','Air traps inside and the yard feels stuffy.','Blocked natural breeze'],
      midOk:'What a breezy oasis! Teachers suggest adding a quiet chalk-art wall.', midBad:'Our lunch benches still need cool shade overhead before opening day.',
      ma:['Angle benches beside the shade wall','Bonus drawing space in cool shade','Students cheer sketching together!'], mb:['Plant low herb boxes along paths','Soft scents and cheerful green edges','The whole yard feels alive!'],
      aft:'Stamp our approved courtyard plan and share with the student council.', repP:'The benches still bake in bright midday sun.',
      ra:['Move benches under the pergola frame','Instant dappled comfort!'], rb:['Add two leafy shade trees along the west','Afternoon cool arrives naturally!'],
      ref:['How do buildings work together with trees and breezes?','What makes an outdoor school space feel inviting?'] },

    { id:'architect-tiny-home', career:'architect', mentor:'Jonas', title:'Smart Tiny Home Layout', sub:'Fit sleeping, studying, and storage neatly in one small room', wp:'Model Workshop', scene:'scene-workshop.svg', arch:'building-workshop', color:'#8b5cf6', accent:'#f472b6', res:'scaleModels', res2:'blueprints', env:'designFlow',
      skills:['Problem Solving','Measuring','Creativity'], act:'Sketch a tiny cozy reading fort showing where a cushion, book, and lamp would fit.',
      iss:['crowded-door','The front door bumps right into the desk'],
      objs:[['loft-bed','Cozy Loft Bed','Frees floor space below',1,{designFlow:'Spacious'}],['fold-desk','Fold-Down Study Desk','Opens when needed',1,{designFlow:'Flexible'},['crowded-door'],'Door swings clear'],['wall-shelf','Vertical Wall Cubbies','Use tall wall space',1,{designFlow:'Tidy'}],['door-arc','Clear Door Swing Plan','Test doorway clearance',1,{designFlow:'Open'},['crowded-door'],'Clearance fixed']],
      testBtn:'Test Room Layout', testPass:'Every door swings wide, walls hold tidy gear, and the floor feels open and airy!', testFail:'Check the Fold-Down Desk and Clear Door Swing Plan so doors never bump.',
      hints:['Always draw the curved swing of a door before placing furniture!','Smart vertical storage frees up sunny walking floor.','Multi-use furniture makes small spaces feel twice as big.'],
      f:['Clear doors','Space & Storage','Circulation clearance, ergonomics, and modular layout'],
      intro:'Today we design a clever tiny home model for a visiting park ranger!', tip:'Small spaces feel huge when every door swings freely and walls work smart.', resp:'Arrange bed, desk, and shelves cleanly inside our tiny floor plan.',
      chall:'Our study desk sits right where the front door wants to open.',
      g:['Swap to a fold-down desk away from door','Check door arc on our blueprint','Smooth entry! The tiny room feels cozy, airy, and clever.','Cleared doorway swing cleanly'],
      m:['Move the desk halfway sideways','Leave a narrow squeeze gap','Carrying a backpack inside feels awkward.'],
      b:['Place furniture before drawing door swing','Skip checking clearance','The door bangs straight into the desk corner!','Skipped door swing check'],
      midOk:'What a clever layout! The ranger asks where wet hiking boots should dry.', midBad:'Our door still bumps the desk—let us shift it to the sunny side wall.',
      ma:['Add a tidy cubby bench by the entry','Mud stays neatly outside the rug','The ranger grins at the smart spot!'], mb:['Use under-step pullout drawers','Zero wasted stair space','Every square inch sparkles with purpose!'],
      aft:'Photograph the finished model cleanly for our studio portfolio.', repP:'The front door still hits the desk corner.',
      ra:['Mount a sleek fold-down wall desk','Wide open entry in one flip!'], rb:['Shift desk beneath the window','Bright study light and clear doorway!'],
      ref:['Why do architects test door swings on paper first?','What clever multi-use item would you invent?'] },

    // --- MECHANICAL ENGINEER (3) ---
    { id:'mech-soapbox-cart', career:'mechanical-engineer', mentor:'Tariq', title:'Smooth Rolling Derby Cart', sub:'Cut friction and keep wheels rolling straight and steady', wp:'Maker Garage', scene:'scene-workshop.svg', arch:'building-workshop', color:'#f97316', accent:'#38bdf8', res:'gearSets', res2:'wrenchKits', env:'machineRun',
      skills:['Testing','Friction Thinking','Persistence'], act:'Roll a toy car across smooth floor vs. a soft rug to notice which slows it faster.',
      iss:['rubbing-wheel','One front wheel rubs slightly against the frame'],
      objs:[['washer-spacer','Smooth Washer Spacers','Stop wheel rubbing',1,{machineRun:'Free'},['rubbing-wheel'],'Friction reduced'],['straight-axle','Aligned Steel Axle','Roll dead straight',1,{machineRun:'Straight'},['rubbing-wheel'],'Axle aligned'],['soft-grip','Foam Handle Grip','Easy safe steering',1,{machineRun:'Controlled'}],['flag-check','Test Ramp Flags','Safe slow run zone',0,{machineRun:'Tested'}]],
      testBtn:'Test Roll the Cart', testPass:'Silent smooth wheels, zero rubbing, and straight steering all the way down the lane!', testFail:'Add Smooth Washer Spacers and an Aligned Axle so the wheel spins freely.',
      hints:['A rubbing wheel steals speed and turns the cart sideways.','Tiny smooth washers keep wheels clear of the wooden frame.','Change one part at a time when testing so you see what helped!'],
      f:['Free wheels','Alignment & Friction','Friction reduction, alignment checks, and iterative testing'],
      intro:'Our neighborhood team is tuning a wooden derby cart for Saturday’s gentle ramp!', tip:'Good engineers test slowly first and listen closely for rubs or squeaks.', resp:'Make all four wheels roll smoothly, straight, and safely.',
      chall:'The front-left wheel squeaks and drifts gently toward the cones.',
      g:['Add a smooth washer and align axle','Roll-test gently again','Zoom! Silent, straight glide right between the flags!','Fixed wheel alignment and rub'],
      m:['Push harder to test it','Ignore the little squeak','It still curves near the end of the ramp.'],
      b:['Tighten every bolt extra hard','Squeeze the wheel tighter','Now the wheel barely spins at all!','Over-tightened rubbing wheel'],
      midOk:'What a silky roll! Kids ask why wide axles keep carts upright.', midBad:'That left wheel still rubs—let us space it cleanly before our group roll.',
      ma:['Show how a wider base stops tipping','Simple physics kids love seeing','Everyone nods with wide eyes!'], mb:['Mark axle center lines neatly','Easy repair guide for future builders','Teammates cheer for clean notes!'],
      aft:'Log our smooth test roll and store wrenches back on the pegboard.', repP:'The front wheel still rubs against the frame.',
      ra:['Slip a flat washer spacer onto the axle','Spins effortlessly like butter!'], rb:['Loosen half a turn and lock safely','Free silent roll right away!'],
      ref:['How did listening for a tiny squeak solve a big problem?','Why do engineers test one change at a time?'] },

    { id:'mech-windmill-toy', career:'mechanical-engineer', mentor:'Tariq', title:'Pinwheel Fan Lift', sub:'Angle lightweight blades to spin smoothly in a gentle breeze', wp:'Motion Lab', scene:'scene-workshop.svg', arch:'building-workshop', color:'#0ea5e9', accent:'#34d399', res:'gearSets', res2:'wrenchKits', env:'machineRun',
      skills:['Experimenting','Balance','Curiosity'], act:'Blow gently on a folded paper strip vs. a flat card to see which catches air better.',
      iss:['heavy-blade','One blade sits uneven and stops the spin'],
      objs:[['angled-blades','Balanced Curved Blades','Catch soft breeze cleanly',1,{machineRun:'Spinning'},['heavy-blade'],'Blades balanced'],['low-hub','Smooth Center Hub','Easy gentle spin',1,{machineRun:'Smooth'}],['counter-weight','Tiny Balance Clip','Even out blade weight',1,{machineRun:'Even'},['heavy-blade'],'Weight balanced'],['fan-test','Soft Desk Fan','Repeatable breeze test',0,{machineRun:'Verified'}]],
      testBtn:'Test Gentle Breeze', testPass:'Balanced angled blades spin effortlessly in even the softest breeze!', testFail:'Install Balanced Curved Blades and the Balance Clip to fix the wobble.',
      hints:['Flat blades push air back instead of catching it at an angle.','Matching weight on opposite sides stops wobbly spinning.','A gentle fan gives you a fair, repeatable test!'],
      f:['Angled blades','Balance & Breeze','Blade pitch, rotational balance, and repeatable testing'],
      intro:'Today we craft a classroom tabletop wind-lift machine using lightweight blades!', tip:'Balance makes machines whisper-quiet and super efficient.', resp:'Tune four angled blades so a soft breeze spins our lift smoothly.',
      chall:'Our wheel swings back and forth instead of spinning all the way around.',
      g:['Match blade angles and add balance clip','Test with a soft steady breeze','Whoa—round and round it glides lifting the tiny paper bucket!','Balanced angled blades'],
      m:['Make blades bigger on one side','Leave angles slightly tilted','It starts spinning then wobbles after two turns.'],
      b:['Use thick heavy cardboard','Leave blades completely flat','The gentle breeze cannot get it moving at all.','Used heavy flat blades'],
      midOk:'Spinning like a dream! Students ask how to lift two tiny marbles smoothly.', midBad:'Let us even out those blade weights so the wheel spins effortlessly.',
      ma:['Swap to a smaller smooth gear','Trades speed for gentle extra lift','Two marbles glide smoothly upward!'], mb:['Sketch our blade angle notes','Share the recipe with classmates','Everyone takes proud notes!'],
      aft:'Pack our tiny blades flat so nothing bends overnight.', repP:'One heavy side still stops the smooth spin.',
      ra:['Trim one side to match exact weight','Spins smoothly right away!'], rb:['Add a tiny balance clip opposite','Perfectly even gentle glide!'],
      ref:['Why does balance matter on spinning fans and bike wheels?','What did testing with a gentle fan show you?'] },

    { id:'mech-grabber-arm', career:'mechanical-engineer', mentor:'Tariq', title:'Helper Reach Grabber', sub:'Design an easy-squeeze arm to pick up soft toys safely', wp:'Invention Bench', scene:'scene-workshop.svg', arch:'building-workshop', color:'#6366f1', accent:'#fbbf24', res:'gearSets', res2:'wrenchKits', env:'machineRun',
      skills:['Empathy','Lever Thinking','Iterating'], act:'Try picking up a marshmallow or cotton ball using two pencils like simple levers.',
      iss:['slippy-claw','Smooth plastic tips keep dropping the soft toy'],
      objs:[['foam-tips','Soft Grippy Pads','Hold toys without slipping',1,{machineRun:'Grippy'},['slippy-claw'],'Grip pads added'],['pivot-pin','Smooth Brass Pivot','Easy gentle squeeze',1,{machineRun:'Easy'}],['wrist-loop','Comfy Handle Loop','Less hand effort',1,{machineRun:'Helpful'}],['test-plush','Soft Test Plushie','Check gentle grip',0,{machineRun:'Passed'},['slippy-claw'],'Lift tested']],
      testBtn:'Test Toy Pickup', testPass:'Soft padded tips and an easy pivot lift the plushie gently on the very first try!', testFail:'Add Soft Grippy Pads so the grabber stops dropping slippery objects.',
      hints:['Hard slick tips drop toys; soft rubber or foam pads add gentle grip!','A smooth pivot pin helps small hands squeeze without getting tired.','Always test with something soft and safe first.'],
      f:['Soft grip','Grip & Easy Squeeze','Leverage, friction surfaces, and ergonomic comfort'],
      intro:'Grandpa’s garden club asked for a light helper arm to pick up fallen foam balls!', tip:'Every great tool should feel comfortable in the hand that uses it.', resp:'Tune a lightweight grabber that squeezes gently and holds firmly.',
      chall:'Smooth bare sticks drop the soft toy every single time.',
      g:['Wrap soft grippy pads on the tips','Oil the pivot slightly for easy pull','Pluck! Holds the foam ball gently with zero squeezing strain!','Added soft pads and smooth pivot'],
      m:['Squeeze twice as hard','Keep smooth bare tips','Hands get tired fast and toys still wiggle loose.'],
      b:['Use extra heavy steel handles','Skip testing with a real grip','The tool feels too heavy to hold comfortably.','Built overly heavy handle'],
      midOk:'Awesome grip! A helper wonders if it works for a lightweight glove too.', midBad:'Our tips still feel slick—let us add soft textured pads before delivery.',
      ma:['Test picking up a light garden glove','Check hold and gentle release','Works smoothly on the first try!'], mb:['Add a cheerful wrist ribbon','Easy to hang on a hook','Grandpa smiles big testing it!'],
      aft:'Wipe the handle clean and sketch version 2 improvements.', repP:'Smooth tips keep dropping our test plushie.',
      ra:['Stick soft foam grip strips on both jaws','Holds gently like magic!'], rb:['Add curved rubber sleeves to tips','Steady hold with half the effort!'],
      ref:['How can a tiny surface change make a tool much better?','Who in your life could a helpful invention support?'] },

    // --- PHOTOGRAPHER (3) ---
    { id:'photo-park-portraits', career:'photographer', mentor:'Maya', title:'Golden-Hour Family Photos', sub:'Use soft window light and kindness for natural smiles', wp:'Daylight Photo Studio', scene:'scene-studio.svg', arch:'art-fashion-photo', color:'#a855f7', accent:'#fbbf24', res:'filmCards', res2:'lightBoards', env:'shotQuality',
      skills:['Patience','Observation','Kindness'], act:'Stand near a window and notice how soft side-light gently lights one side of your hand.',
      iss:['squint-sun','Bright direct sun makes kids squint awkwardly'],
      objs:[['shade-spot','Open Shade Backdrop','Soft glowing eyes',1,{shotQuality:'Soft'},['squint-sun'],'Harsh glare solved'],['bounce-card','White Bounce Board','Fill gentle shadows',1,{shotQuality:'Balanced'},['squint-sun'],'Light softened'],['silly-prop','Cheerful Plush Prompt','Real joyful giggles',1,{shotQuality:'Natural'}],['clean-lens','Lens Wipe Cloth','Crisp clear focus',0,{shotQuality:'Sharp'}]],
      testBtn:'Preview Test Shot', testPass:'Soft open shade, sparkling eyes, crisp focus, and real happy giggles!', testFail:'Move into the Open Shade Backdrop or add the White Bounce Board to stop squinting.',
      hints:['Direct bright sunlight makes everyone squint—step into soft shade instead!','Real laughs beat stiff “say cheese” smiles every single time.','Always wipe the lens and check the background for clutter.'],
      f:['Soft shade','Shade & Real Smiles','Natural lighting, consent, and candid storytelling'],
      intro:'Today a cheerful family visits the park for sunny portraits!', tip:'Look behind your subject too—keep trash cans and poles out of the frame.', resp:'Guide lighting and playful prompts for warm, natural family photos.',
      chall:'The bright midday sun makes the little sister blink and squint.',
      g:['Step gently under a shady tree','Play a silly animal-sound prompt','Click! Glowing eyes and the happiest real giggle ever!','Moved into soft shade'],
      m:['Keep them in full sun quickly','Tell them just open eyes wide','They try hard but look uncomfortable in the shot.'],
      b:['Shoot straight toward the bright sun','Forget checking the background','Faces turn dark shadows against a blazing sky.','Shot backlit in harsh sun'],
      midOk:'Magazine-worthy glow! Grandpa asks to join on a comfy bench.', midBad:'Kids are still squinting—let us step two paces into open tree shade.',
      ma:['Frame everyone together at eye level','Warm balanced family circle','Everyone gasps smiling at the preview!'], mb:['Take a quick silly jump bonus frame','Capture joyful energy','Pure laughter wins the day!'],
      aft:'Back up memory cards carefully and share the best prints.', repP:'Harsh sunlight still causes squinty smiles.',
      ra:['Guide family under leafy porch shade','Instant sparkling soft light!'], rb:['Angle a gentle diffuser scrim overhead','Dreamy even portrait glow!'],
      ref:['How does soft shade change a photo’s feeling?','Why is asking politely before snapping photos important?'] },

    { id:'photo-nature-macro', career:'photographer', mentor:'Maya', title:'Backyard Nature Close-Up', sub:'Capture tiny dewdrops and petals without disturbing critters', wp:'Meadow Trail', scene:'scene-studio.svg', arch:'art-fashion-photo', color:'#10b981', accent:'#38bdf8', res:'filmCards', res2:'lightBoards', env:'shotQuality',
      skills:['Stillness','Respect for Nature','Framing'], act:'Hold your hands steady like a tripod and count slowly to five without wiggling.',
      iss:['blurry-petal','Breezy movement makes the close-up look blurry'],
      objs:[['mini-tripod','Mini Steady Tripod','Zero hand shake',1,{shotQuality:'Crisp'},['blurry-petal'],'Camera steadied'],['focus-ring','Clean Focus Check','Sharp tiny dewdrops',1,{shotQuality:'Detailed'},['blurry-petal'],'Focus locked'],['kneel-mat','Dry Kneeling Pad','Stay cozy at eye level',1,{shotQuality:'Steady'}],['respect-rule','No-Touch Nature Card','Keep flowers safe',0,{shotQuality:'Kind'}]],
      testBtn:'Check Macro Frame', testPass:'Steady tripod, crisp sparkling dewdrops, and happy untouched blossoms!', testFail:'Set up the Mini Steady Tripod and Clean Focus Check for razor-sharp petals.',
      hints:['Leave flowers rooted and bugs undisturbed—observe gently from a safe space!','Steady elbows or a tiny tripod erase blurry camera shake.','Get low to match the flower’s world.'],
      f:['Steady camera','Sharpness & Nature Care','Stability, focus, and ethical wildlife photography'],
      intro:'Morning dew sparkles across the meadow—time for our Nature Close-Up Gallery!', tip:'Great nature photographers leave not even a crushed daisy behind.', resp:'Frame sharp tiny details while keeping every plant and insect safe.',
      chall:'A soft breeze bends our flower stem slightly making test photos blurry.',
      g:['Wait calmly for a still moment on tripod','Lock crisp focus patiently','Crystal clear! Every tiny dewdrop reflects the morning sky!','Waited calmly with steady tripod'],
      m:['Grab the flower stem with fingers','Bend it close to the lens','It photographs fast though one petal creases slightly.'],
      b:['Snap quickly while walking','Skip checking sharp focus','All five frames come out fuzzy on review.','Snapped blurry handheld shots'],
      midOk:'Stunning dewdrop sparkle! A friend spots a tiny snail on mossy bark.', midBad:'Our petal frame is still soft—let us steady on a tripod and wait one breath.',
      ma:['Photograph the snail from a polite distance','Capture swirling shell patterns','Zero disturbance and magical detail!'], mb:['Compare light angle on two shots','See how side-light pops texture','Friends cheer at the crisp art!'],
      aft:'Pack our kneeling pad and leave the meadow spotless.', repP:'Gentle breeze still blurs our macro flower.',
      ra:['Use faster shutter timing in bright shade','Crisp frozen morning sparkles!'], rb:['Set the mini tripod low against the wind','Rock steady tiny wonders!'],
      ref:['How does patience help capture nature clearly?','Why do photographers avoid touching wildflowers or critters?'] },

    { id:'photo-story-series', career:'photographer', mentor:'Maya', title:'Neighborhood Storyboard', sub:'Tell a bakery’s morning story in three thoughtful frames', wp:'Corner Main Street', scene:'scene-studio.svg', arch:'art-fashion-photo', color:'#ec4899', accent:'#0ea5e9', res:'filmCards', res2:'lightBoards', env:'shotQuality',
      skills:['Storytelling','Planning','Consent'], act:'Line up three toys to tell a beginning, middle, and happy ending story.',
      iss:['missing-wide','Close-ups look pretty but skip showing where we are'],
      objs:[['shot-list','3-Frame Story Plan','Wide, action & happy detail',1,{shotQuality:'Story'},['missing-wide'],'Story arc planned'],['ask-card','Ask-First Checklist','Respect every face',1,{shotQuality:'Respectful'}],['wide-lens','Wide Scene Frame','Show the cozy street',1,{shotQuality:'Complete'},['missing-wide'],'Wide shot added'],['caption-pad','Short Caption Notes','Explain who & why',0,{shotQuality:'Clear'}]],
      testBtn:'Review Story Strip', testPass:'Wide bakery sign, warm action hands, and crisp captions tell a complete story!', testFail:'Add the 3-Frame Story Plan and Wide Scene Frame so viewers see the whole setting.',
      hints:['A great photo story uses Wide (where), Action (what), and Detail (feeling)!','Always ask politely before photographing someone working.','Short captions help viewers remember the people behind the photo.'],
      f:['3 photo story','Story Arc & Consent','Visual narrative structure, respect, and clear captions'],
      intro:'The town newsletter asked for three photos celebrating Honeybee Bakery’s morning!', tip:'Beginning, middle, and smile—three photos beat twenty repeats.', resp:'Capture a respectful three-photo story with crisp captions.',
      chall:'We took six close-ups of muffins, yet none show the cozy bakery or baker!',
      g:['Ask permission and shoot wide, action, detail','Write clear friendly captions','Every reader feels like they can smell warm bread on Main Street!','Captured balanced 3-shot story'],
      m:['Keep shooting extra muffin angles','Wait to pick captions later','The story misses the people who bake the magic.'],
      b:['Snap photos without saying hello','Skip the shot plan completely','We interrupt baking and get blurry rushed frames.','Skipped permission and plan'],
      midOk:'What a joyful photo story! The baker asks if we can include their flour hands.', midBad:'Our set still needs a wide establishing view of the warm sunny bakery.',
      ma:['Snap flour-dusted hands shaping rolls','Pure warm craftsmanship detail','Readers adore the authentic heart!'], mb:['Write warm respectful captions','Credit everyone who helped','The whole street beams reading it!'],
      aft:'Deliver the approved folder cleanly and send a thank-you print.', repP:'Readers cannot tell where the muffins were baked.',
      ra:['Step back for a sunlit storefront wide shot','Instantly grounds the entire story!'], rb:['Frame the baker smiling beneath the sign','Warm human story shines bright!'],
      ref:['How do wide, action, and detail shots work together?','Why should photographers always ask before taking someone’s photo?'] },

    // --- MARINE BIOLOGIST (3) ---
    { id:'marine-tidepool-count', career:'marine-biologist', mentor:'Coral', title:'Gentle Tidepool Explorer', sub:'Count starfish and anemones carefully without poking them', wp:'Rocky Cove Lab', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#0ea5e9', accent:'#2dd4bf', res:'fieldSheets', res2:'sampleJars', env:'reefHealth',
      skills:['Observation','Respect','Data Care'], act:'Watch a bug, bird, or leaf quietly for 60 seconds without touching it and list 2 things you notice.',
      iss:['sloshed-pool','Rushed footsteps startled crabs and muddied water'],
      objs:[['count-slate','Waterproof Tally Slate','Draw & count critters',1,{reefHealth:'Recorded'},['sloshed-pool'],'Observations neat'],['bare-rock','Dry Footing Map','Step only on bare rock',1,{reefHealth:'Protected'},['sloshed-pool'],'Habitats untouched'],['look-viewer','Surface Look Scope','Peek gently from above',1,{reefHealth:'Clear'}],['guide-book','Species Spotter Guide','Identify safely',0,{reefHealth:'Learned'}]],
      testBtn:'Check Tidepool Walk', testPass:'Dry rocks stepped cleanly, crystal water, and accurate tally counts!', testFail:'Check the Dry Footing Map so everyone walks gently around living tidepools.',
      hints:['Step only on bare dry rock—tiny barnacles and mussels live on wet ledges!','Look with curious eyes, never fingers, so ocean creatures stay safe.','Counting carefully year after year helps protect our shores.'],
      f:['Look only','Safe Steps & Counting','Intertidal conservation, non-invasive surveys, and field logging'],
      intro:'Low tide reveals shimmering pools full of bright sea stars and shy crabs!', tip:'Be a quiet guest in ocean neighborhoods—eyes observe, rocks stay still.', resp:'Record every creature living in our cove safely and accurately.',
      chall:'Two excited helpers step right across slippery seaweed hiding baby snails.',
      g:['Follow the dry bare-rock trail','Look gently from the rim','Crystal clear water! We spot six orange stars and tiny hermit crabs!','Stepped on bare rock only'],
      m:['Walk quickly through shallow spots','Tell everyone just be fast','Silt swirls up so counting becomes hard.'],
      b:['Lift flat rocks to peek underneath','Skip putting them back gently','Tiny creatures lose their shady hiding roof!','Disturbed shelter rocks'],
      midOk:'Incredible survey! A young visitor asks why sea stars hold tight to rocks.', midBad:'Our pool looks cloudy—let us step back to dry stone and let silt settle.',
      ma:['Explain gentle tube-feet suction','Wonder-filled real ocean science','Kids gasp watching softly!'], mb:['Sketch a star without touching','Add colors to the cove field log','Future scientists beam with pride!'],
      aft:'Double-check our tally sheet and rinse boots far from delicate pools.', repP:'Ripples muddied our view of the tidepool.',
      ra:['Pause quietly on dry rock for two minutes','Water settles clear as glass!'], rb:['Use the surface look scope gently','Spot every tiny shell crystal clear!'],
      ref:['How do quiet footsteps protect tiny tidepool homes?','What ocean creature would you love to sketch?'] },

    { id:'marine-reef-cleanup', career:'marine-biologist', mentor:'Coral', title:'Sunny Beach Sorting Day', sub:'Sort washed-up litter safely so sea turtles stay healthy', wp:'Coral Bay Beach', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#14b8a6', accent:'#fbbf24', res:'fieldSheets', res2:'sampleJars', env:'reefHealth',
      skills:['Stewardship','Sorting','Teamwork'], act:'Check if you can swap one single-use wrapper or bag for a reusable container this week.',
      iss:['mixed-trash','Natural driftwood got mixed into cleanup bags'],
      objs:[['grab-tongs','Safety Reacher Tongs','Pick litter cleanly',1,{reefHealth:'Cleaner'}],['sort-bins','Labeled Recycle Bins','Sort plastics vs. caps',1,{reefHealth:'Sorted'},['mixed-trash'],'Bins labeled clearly'],['data-card','Shore Litter Log','Track what washes up',1,{reefHealth:'Tracked'},['mixed-trash'],'Counts recorded'],['shell-sign','Leave-Shells Card','Keep kelp & shells home',0,{reefHealth:'Natural'}]],
      testBtn:'Audit Beach Station', testPass:'Clear bins, kelp left safe for shorebirds, and helpful data ready for town planners!', testFail:'Add Labeled Recycle Bins and the Shore Litter Log so cleanup teaches real solutions.',
      hints:['Kelp and seashells belong on the beach—they feed shorebirds and protect sand!','Writing down what we find helps towns stop litter before it reaches water.','Always wear sturdy gloves or use reacher tongs.'],
      f:['Sort smart','Sort Litter & Keep Shells','Marine debris data, coastal ecology, and prevention'],
      intro:'Volunteers gathered on Coral Bay for a sunny Saturday shoreline cleanup!', tip:'Cleanup data is a superpower—it helps stop trash before it reaches waves.', resp:'Sort found litter safely while leaving natural shells and seaweed home.',
      chall:'A helper tosses seaweed and pretty shells straight into the trash bag.',
      g:['Keep seaweed safe and sort plastics','Record every item type on our log','Clean golden sand and helpful clues to stop litter at school!','Sorted litter and kept nature'],
      m:['Bag everything together fast','Skip sorting until later','Natural sand homes end up missing from the beach.'],
      b:['Forget writing down what we found','Skip the labeled recycle bins','Next week we have no clue where the litter came from.','Skipped data tally log'],
      midOk:'What a sparkling shoreline! A kid finds one bottle cap and asks why it matters.', midBad:'Our bags still hold natural kelp—let us return nature gently to the tide line.',
      ma:['Explain how turtles mistake caps for snacks','Gentle hopeful ocean care','Kids eagerly share reuse ideas!'], mb:['Graph our top three found items','Simple visual chart for town park','Neighbors promise reusable bottles!'],
      aft:'Recycle sorted bins responsibly and wash tongs clean.', repP:'Natural shells and seaweed landed inside the trash bag.',
      ra:['Brush sand off shells back on shore','Crabs and shorebirds cheer!'], rb:['Add a bright Leave-Nature-Home sign','Volunteers sort accurately every time!'],
      ref:['Why does recording litter types help prevent future trash?','How is seaweed helpful on a healthy beach?'] },

    { id:'marine-turtle-lights', career:'marine-biologist', mentor:'Coral', title:'Starlight Turtle Watch', sub:'Dim bright boardwalk bulbs so hatchlings follow moonlight', wp:'Starlight Nest Cove', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#1e3a8a', accent:'#38bdf8', res:'fieldSheets', res2:'sampleJars', env:'reefHealth',
      skills:['Problem Solving','Protection','Teamwork'], act:'Step into a dim room at night with a grown-up and notice how bright a tiny flashlight looks.',
      iss:['glare-lamp','One white porch lamp shines brighter than moonlight'],
      objs:[['amber-cover','Turtle-Safe Amber Hood','Gentle warm downward glow',1,{reefHealth:'Safe'},['glare-lamp'],'Glare softened'],['rope-path','Protective Nest Rope','Clear respectful distance',1,{reefHealth:'Guarded'}],['moon-card','Starlight Rule Sign','Remind beach visitors',1,{reefHealth:'Clear'},['glare-lamp'],'Neighbors guided'],['quiet-scope','Low-Glow Binoculars','Watch without shining',0,{reefHealth:'Calm'}]],
      testBtn:'Check Night Boardwalk', testPass:'Warm amber glow downward, guarded nest sand, and bright moon reflection over the waves!', testFail:'Fit the Turtle-Safe Amber Hood to guide hatchlings cleanly toward the ocean.',
      hints:['Baby sea turtles head straight toward the brightest horizon—usually moonlight on waves!','Shielding bulbs downward keeps sidewalks safe AND protects ocean paths.','Stay quiet and keep flashlights off near nests.'],
      f:['Low amber glow','Moonlight & Kind Signs','Light pollution mitigation, signage, and wildlife ethics'],
      intro:'Tonight tiny sea turtle hatchlings may emerge beneath the silver moon!', tip:'A shielded warm light keeps paths cozy for humans and dark for waves.', resp:'Protect our sandy nest line and dim bright glare facing the water.',
      chall:'A boardwalk porch lamp beams bright white straight across the sand.',
      g:['Shield the lamp warm and downward','Share friendly starlight signs','Waves glitter brightest—hatchlings scurry safely straight to sea!','Shielded boardwalk glare safely'],
      m:['Turn on only half the lights','Leave one bright lamp facing water','Sand stays slightly brighter than the ocean line.'],
      b:['Shine flashlights to help them see','Stand right beside the nest','Bright beams confuse hatchlings and turn them inland.','Shined bright beams toward nest'],
      midOk:'What a magical silver night! A beach walker asks why curtains help too.', midBad:'That white porch lamp still shines across sand—time to angle it gently down.',
      ma:['Share the simple Curtains-After-Dark tip','Easy win for beach homes','Neighbors happily pledge to help!'], mb:['Record our safe moonlit tally','Add to our coastal sanctuary map','Team cheers softly under the stars!'],
      aft:'Check nest signs are neat and leave the quiet beach undisturbed.', repP:'White glare still spills toward the turtle nest.',
      ra:['Snap on a turtle-safe amber shield','Path stays visible and waves shine brightest!'], rb:['Draw cozy evening blinds calmly','Soft moonlight rules the cove!'],
      ref:['How can a tiny lamp cover make a huge difference for wildlife?','What simple habit helps night creatures near your home?'] },

    // --- FASHION DESIGNER (3) ---
    { id:'fashion-rain-cape', career:'fashion-designer', mentor:'Zoe', title:'Playful Kids Rain Cape', sub:'Design a comfy, bright jacket that splashes cleanly in puddles', wp:'Bright Design Loft', scene:'scene-studio.svg', arch:'art-fashion-photo', color:'#ec4899', accent:'#38bdf8', res:'fabricSwatches', res2:'sketchSheets', env:'garmentFit',
      skills:['User Empathy','Material Choice','Creativity'], act:'Feel two different shirts in your drawer and notice which feels softer, warmer, or breezier.',
      iss:['stiff-fabric','Heavy stiff material stops arms from swinging freely'],
      objs:[['water-fabric','Light Splash Fabric','Dry AND easy movement',1,{garmentFit:'Breezy'},['stiff-fabric'],'Flexible cloth picked'],['bright-stripe','Glow Safety Trim','Visible on gray days',1,{garmentFit:'Visible'}],['easy-snap','Large Easy Snaps','Fast for small fingers',1,{garmentFit:'Easy'},['stiff-fabric'],'Easy snaps added'],['hood-brim','Soft Curved Hood','Keeps glasses dry',0,{garmentFit:'Smart'}]],
      testBtn:'Test Rain Cape Fit', testPass:'Stretchy splash fabric, bright trim, and easy snaps make rainy walks joyful!', testFail:'Pick Light Splash Fabric and Large Easy Snaps for comfy puddle-jumping.',
      hints:['Kids need clothes that let arms reach, climb, and jump freely!','Bright reflective strips help drivers spot rainy-day walkers.','Big easy snaps beat tiny tricky buttons for wet fingers.'],
      f:['Soft dry cloth','Movement & Safety','Textile performance, visibility, and child-friendly fasteners'],
      intro:'Today we design a cheerful kids’ rain cape for puddle-jumping adventures!', tip:'Real style feels awesome to wear AND solves an everyday problem.', resp:'Pick fabrics, bright trims, and closures that kids love putting on.',
      chall:'Our shiny blue sample fabric looks cool, yet feels stiff like cardboard.',
      g:['Swap to soft waterproof cloth','Test jumping jacks in our sample','Swish! Comfy, splash-proof, and super bright on cloudy days!','Picked flexible splash fabric'],
      m:['Keep stiff fabric and add wider sleeves','Hope it softens after washing','Kids still feel boxy lifting backpacks.'],
      b:['Add tiny metal buttons on wet cuffs','Skip bright safety trim','Cold fingers struggle closing the cape on rainy mornings.','Skipped easy snaps and trim'],
      midOk:'What a snazzy cape! A kid wearing glasses asks how to keep raindrops off.', midBad:'Our sample still feels stiff—let us swap to breathable flexible fabric.',
      ma:['Shape a gently curved hood visor','Rain beads right past eyeglasses','Kids cheer trying it in the mirror!'], mb:['Sew a cheerful rainbow pocket flap','Cozy home for dry mittens','Every tester votes five stars!'],
      aft:'Pin swatches neatly to our mood board and tidy pattern scissors.', repP:'Kids struggle bending arms inside the stiff cape.',
      ra:['Switch to light coated cotton','Moves like a breeze and sheds rain!'], rb:['Add roomy raglan sleeve seams','Instant playground freedom!'],
      ref:['Why does testing how clothes move matter as much as color?','What clever pocket would you add to a rain jacket?'] },

    { id:'fashion-school-sensory', career:'fashion-designer', mentor:'Zoe', title:'Tag-Free Cozy Hoodie', sub:'Craft soft everyday outfits friendly to sensitive skin', wp:'Comfort Sewing Studio', scene:'scene-studio.svg', arch:'art-fashion-photo', color:'#a855f7', accent:'#34d399', res:'fabricSwatches', res2:'sketchSheets', env:'garmentFit',
      skills:['Empathy','Attention to Detail','Inclusion'], act:'Check the seam inside a sock or sweater to notice what makes clothes comfy or scratchy.',
      iss:['itchy-tag','Scratchy neck label bothers sensitive skin'],
      objs:[['soft-knit','Brushed Cotton Knit','Cloud-soft feel',1,{garmentFit:'Soft'},['itchy-tag'],'Soft fabric chosen'],['printed-label','Tag-Free Stamp Label','Zero neck itch',1,{garmentFit:'Gentle'},['itchy-tag'],'Scratchy tag removed'],['flat-seam','Flat Smooth Seams','No bumpy edges',1,{garmentFit:'Comfy'}],['thumb-cuff','Cozy Thumb Loops','Keep sleeves tidy',0,{garmentFit:'Snug'}]],
      testBtn:'Feel-Test Hoodie', testPass:'Cloud-soft knit, zero scratchy tags, and smooth flat seams everyone adores!', testFail:'Choose the Tag-Free Stamp Label and Brushed Cotton Knit for gentle comfort.',
      hints:['Tiny rough tags can ruin an otherwise favorite shirt!','Flat seams lie softly against wrists and shoulders.','Always ask wearers what feels comfy before sewing 100 hoodies.'],
      f:['No itchy tags','Softness & Smooth Seams','Sensory-friendly apparel, inclusive sizing, and comfort testing'],
      intro:'A local school asked us to redesign their cozy spirit hoodie for every student!', tip:'Great designers listen closely to the people who wear their clothes.', resp:'Make a soft, itch-free hoodie students happily reach for every morning.',
      chall:'Our prototype looks sharp, though three testers tug at the stiff neck tag.',
      g:['Switch to printed tag-free label','Sew flat smooth shoulder seams','Ah! Testers sigh smiling—it feels like wearing a warm cloud!','Made it tag-free and soft'],
      m:['Trim the tag slightly shorter','Leave the rough edge sewn in','It actually pokes even more after one wash!'],
      b:['Skip testing with real kids','Choose crisp stiff polyester','Several kids push the hoodie to the back of their closet.','Skipped wearer feel-test'],
      midOk:'Every kid wants to keep the sample on! A student asks for cozy warm hands.', midBad:'That scratchy tag still pokes—let us print the size smoothly inside instead.',
      ma:['Add a soft brushed kangaroo pocket','Cozy spot for chilly morning walks','Smiles spread across the whole class!'], mb:['Offer cheerful calm color choices','Sunny blue, lavender, and sage','Every personality shines comfortably!'],
      aft:'Record our approved comfort checklist cleanly on the spec sheet.', repP:'The neck label still scratches sensitive skin.',
      ra:['Replace with smooth ink stamp label','Zero tickles or pokes!'], rb:['Bind collar neatly with soft cotton tape','Silky smooth all day long!'],
      ref:['How did listening to comfort feedback improve the design?','What tiny detail makes your favorite outfit feel cozy?'] },

    { id:'fashion-upcycle-tote', career:'fashion-designer', mentor:'Zoe', title:'Upcycled Patchwork Tote', sub:'Turn leftover fabric scraps into sturdy reusable bags', wp:'Reuse Craft Corner', scene:'scene-studio.svg', arch:'art-fashion-photo', color:'#10b981', accent:'#f59e0b', res:'fabricSwatches', res2:'sketchSheets', env:'garmentFit',
      skills:['Sustainability','Creativity','Durability'], act:'Think of one old shirt or paper box at home you could turn into something fun and useful.',
      iss:['weak-handle','Single thin strap stretches under heavy library books'],
      objs:[['scrap-patch','Woven Denim Scraps','Strong bright collage',1,{garmentFit:'Strong'}],['box-stitch','X-Stitch Strap Anchor','Hold heavy books',1,{garmentFit:'Sturdy'},['weak-handle'],'Straps reinforced'],['lining-cloth','Cotton Inner Lining','Hide messy seams',1,{garmentFit:'Neat'}],['pocket-loop','Outer Key Pocket','Handy small stash',0,{garmentFit:'Clever'},['weak-handle'],'Pocket balanced']],
      testBtn:'Test Book Load', testPass:'Strong reinforced straps, bright denim patches, and a neat lining carry books cleanly!', testFail:'Add X-Stitch Strap Anchors so handles stay strong under heavy library books.',
      hints:['An X-shaped stitch box spreads heavy weight smoothly across fabric.','Upcycling keeps bright fabric scraps out of landfills.','Mixing textures makes every reusable bag wonderfully unique!'],
      f:['Strong straps','Strength & Reuse','Circular design, seam reinforcement, and scrap creativity'],
      intro:'Today we transform clean leftover cloth scraps into library book totes!', tip:'Sustainable fashion is clever, sturdy, and full of joyful personality.', resp:'Design and reinforce a cheerful upcycled bag built for real books.',
      chall:'Our bright patchwork tote looks great, yet its thin handle sags with 4 books.',
      g:['Double-layer straps with X-stitching','Test safely with sturdy books','Zero sag! Ready for dozens of joyful library trips!','Reinforced handles with X-stitch'],
      m:['Sew one extra straight line only','Skip testing with books','The corner seam pops loose gently on day two.'],
      b:['Use stretchy T-shirt strips as straps','Skip inner backing','The bag hangs almost down to the floor!','Used stretchy weak straps'],
      midOk:'What a rock-solid tote! A shopper asks how to wash patchwork gently.', midBad:'Our strap still stretches—let us reinforce it with strong box stitching.',
      ma:['Stitch a cute care-instruction patch','Cold gentle wash keeps colors bright','Friends love the clear tip!'], mb:['Sew matching leftover mini-pouches','Zero fabric scraps wasted','Every neighbor grins choosing one!'],
      aft:'Sort leftover threads and tiny swatches into the reuse bin.', repP:'The handle still pulls loose under book weight.',
      ra:['Add strong X-box reinforcement squares','Holds six picture books smoothly!'], rb:['Swap in wide sturdy denim straps','Comfy on shoulders and super strong!'],
      ref:['Why does reinforcing stress points make reuse bags last longer?','What colorful scrap pattern would you design?'] },

    // --- JOURNALIST (3) ---
    { id:'journalist-fact-check', career:'journalist', mentor:'Sam', title:'School Paper Fact Check', sub:'Check dates, quotes, and names carefully before printing', wp:'Young Newsroom', scene:'scene-community.svg', arch:'classroom-studio', color:'#2563eb', accent:'#fbbf24', res:'notebooks', res2:'factCards', env:'storyTrust',
      skills:['Accuracy','Curiosity','Honesty'], act:'Tell a family member one true fact and double-check together where you learned it.',
      iss:['wrong-date','The poster and interview list two different concert days'],
      objs:[['fact-sheet','Two-Source Check Card','Confirm every detail',1,{storyTrust:'Verified'},['wrong-date'],'Dates checked'],['quote-pad','Careful Quote Notes','Match exact words',1,{storyTrust:'Accurate'}],['spell-check','Name Spelling List','Respect every person',1,{storyTrust:'Respectful'}],['desk-lamp','Clear Proofread Desk','Catch typos calmly',0,{storyTrust:'Clean'},['wrong-date'],'Proofread done']],
      testBtn:'Check Print Proof', testPass:'Every date matches, names are spelled right, and sources are verified!', testFail:'Check the Two-Source Check Card so readers never get confused by the wrong day.',
      hints:['Always confirm big facts—like dates and times—with two reliable sources!','Double-check how people spell their own names.','Getting it RIGHT beats getting it out FIRST.'],
      f:['Check facts','Sources & Accuracy','Fact verification, accurate quoting, and editorial integrity'],
      intro:'Extra, extra! Our school newspaper prints the Spring Music Night story today!', tip:'Readers trust journalists who slow down and double-check every fact.', resp:'Verify dates, names, and quotes accurately before our paper prints.',
      chall:'One flyer says Friday concert, while a student mentions Thursday!',
      g:['Check directly with the music teacher','Update both date and note cleanly','Aha—it is Friday! Families show up right on time smiling!','Verified date with music teacher'],
      m:['Pick whichever flyer looked newest','Print a quick guess to finish','Half the parents check two different calendars!'],
      b:['Rush straight to the printer','Skip checking names and dates','We have to hand out correction slips all morning.','Printed unverified date'],
      midOk:'Rock-solid reporting! The drummer shares an awesome extra quote.', midBad:'Our date still conflicts—time to verify directly before hitting print.',
      ma:['Read their exact quote back to confirm','Honest respectful journalism','The drummer beams seeing true words!'], mb:['Add clear concert doors-open time','Extra helpful detail for families','Principal praises your thoughtful article!'],
      aft:'File our clean notes in the newsroom folder for next month’s issue.', repP:'Our story still lists a conflicting concert day.',
      ra:['Confirm Friday with the teacher and update','Clear accurate front page!'], rb:['Add a tiny Checked-By star sign-off','Builds pride across the whole newsroom!'],
      ref:['Why is being accurate better than rushing first?','How does double-checking names show respect?'] },

    { id:'journalist-fair-interview', career:'journalist', mentor:'Sam', title:'Park Garden Interview', sub:'Listen warmly to two neighbors’ ideas for a new park', wp:'Sunny News Corner', scene:'scene-community.svg', arch:'classroom-studio', color:'#0ea5e9', accent:'#34d399', res:'notebooks', res2:'factCards', env:'storyTrust',
      skills:['Listening','Fairness','Open Questions'], act:'Ask someone at home a question starting with “What do you enjoy most about…” and listen quietly.',
      iss:['one-sided','The story only interviewed one park group'],
      objs:[['open-cards','Open Question Cards','Why & how questions',1,{storyTrust:'Thoughtful'}],['two-voices','Balanced Voices List','Include kids & elders',1,{storyTrust:'Fair'},['one-sided'],'Both voices heard'],['calm-mic','Polite Recording Notes','Take clear turns',1,{storyTrust:'Kind'}],['summary-box','Shared Common Ground','Highlight helpful ideas',0,{storyTrust:'Balanced'},['one-sided'],'Story balanced']],
      testBtn:'Review Balanced Story', testPass:'Multiple voices heard kindly, open questions asked, and clear fair reporting!', testFail:'Check the Balanced Voices List so kids, gardeners, and elders all get heard.',
      hints:['Ask open “what” and “why” questions instead of simple yes/no ones.','Fair stories listen warmly to more than one point of view!','Summarize back politely to make sure you understood correctly.'],
      f:['Both sides','Fairness & Open Questions','Balanced reporting, active listening, and neutral framing'],
      intro:'Neighbors have fun ideas for Oak Park—some want swings, others want shade benches!', tip:'Good reporters listen more than they talk.', resp:'Interview multiple park visitors fairly and write a helpful balanced article.',
      chall:'We talked to three skateboarders, yet forgot to ask seniors or gardeners.',
      g:['Invite gardeners and families too','Share everyone’s helpful ideas fairly','Neighbors smile reading each other’s hopes—and plan BOTH!','Included multiple community voices'],
      m:['Mention only one short side note','Skip asking quiet neighbors','The park article feels a little incomplete.'],
      b:['Ask tricky leading questions','Only interview the loudest friend','Readers feel their ideas were ignored.','Wrote one-sided story'],
      midOk:'What a thoughtful fair piece! One neighbor discovers a shared love for shade.', midBad:'Our draft still misses quieter voices—let us ask one more group kindly.',
      ma:['Highlight where ideas overlap nicely','Shady benches right beside new swings','Community cheers the smart teamwork!'], mb:['Invite letters for next week’s page','Keep the neighborhood talking kindly','Readers love having a voice!'],
      aft:'Thank every person we interviewed with a friendly wave.', repP:'Our story only shares one group’s park wish.',
      ra:['Add a short chat with local gardeners','Warm balanced reporting right away!'], rb:['Include a kid corner drawing quote','Every age shines on the page!'],
      ref:['How do open questions spark better stories?','Why should a good reporter listen to different views?'] },

    { id:'journalist-clear-headline', career:'journalist', mentor:'Sam', title:'Kind & Clear Headlines', sub:'Write honest titles that inform readers instead of scaring them', wp:'Town Press Desk', scene:'scene-community.svg', arch:'classroom-studio', color:'#6366f1', accent:'#ec4899', res:'factCards', res2:'notebooks', env:'storyTrust',
      skills:['Word Choice','Clarity','Integrity'], act:'Rewrite the silly alarm title “Giant Splash!” into a calm true headline about a sunny puddle.',
      iss:['exaggerated-title','The draft headline sounds scary instead of helpful'],
      objs:[['calm-title','Honest Clear Headline','Match the real facts',1,{storyTrust:'Honest'},['exaggerated-title'],'Headline clarified'],['key-facts','Who-What-When Lead','First sentence clarity',1,{storyTrust:'Clear'}],['photo-credit','Credit Photo Artist','Thank every creator',1,{storyTrust:'Kind'}],['read-test','Read-Aloud Check','Easy for every age',0,{storyTrust:'Friendly'},['exaggerated-title'],'Tone checked']],
      testBtn:'Test Front Page', testPass:'Honest headline, crisp opening sentence, and full photo credit—readers love it!', testFail:'Choose Honest Clear Headline so the title matches what actually happened.',
      hints:['A great headline tells the exact truth clearly—no dramatic exaggeration!','Put the key who, what, and when right in the first sentence.','Always credit the friend who drew or snapped the photo.'],
      f:['Honest titles','Clarity & Tone','Anti-clickbait headlines, concise leads, and attribution'],
      intro:'The town’s new solar bike path opens, and we need a truthful sparkling headline!', tip:'Kind, honest headlines earn lasting trust from readers.', resp:'Choose a clear title, write a crisp opening, and credit teammates.',
      chall:'A teammate jokes: “Let us write ‘SHOCKING CHANGES ON MAPLE STREET!’”',
      g:['Pick a clear joyful true headline','“New Solar Bike Path Opens Saturday”','Every reader knows instantly what to celebrate and when!','Wrote clear honest headline'],
      m:['Keep one dramatic word','Explain the truth halfway down','A few readers worry before reaching paragraph two.'],
      b:['Use scary mystery wording','Skip naming the street or day','People feel tricked and lose trust in our paper.','Used clickbait mystery title'],
      midOk:'Crisp, sunny, and trustworthy! Let us polish the photo caption too.', midBad:'That headline still sounds overly dramatic—time to make it clear and honest.',
      ma:['Add Maya’s photographer credit','Celebrate our whole news team','Maya beams seeing her name in print!'], mb:['Include a simple weekend map tip','Help families try the new path','Neighbors bike out happily!'],
      aft:'Pin our published front page gently onto the bulletin board.', repP:'Readers still think the title sounds alarmist.',
      ra:['Trim exaggerated words cleanly','Instant friendly trust!'], rb:['Read the title aloud to check tone','Calm, bright, and accurate!'],
      ref:['Why should headlines match the real story inside?','How does crediting helpers build a strong team?'] },

    // --- NURSE (3) ---
    { id:'nurse-comfort-corner', career:'nurse', mentor:'Nurse Ben', title:'Calm Clinic Welcome', sub:'Make a nervous kid’s routine wellness check cozy and gentle', wp:'Community Care Clinic', scene:'scene-clinic.svg', arch:'clinic-room', color:'#14b8a6', accent:'#38bdf8', res:'comfortKits', res2:'careCharts', env:'patientCalm',
      skills:['Kindness','Communication','Hygiene'], act:'Practice taking three slow “smell the flower, blow the pinwheel” calm breaths.',
      iss:['chilly-nerves','A young visitor feels nervous waiting in the room'],
      objs:[['hand-wash','Clean Soap Station','Fresh start always',1,{patientCalm:'Safe'}],['warm-blanket','Cozy Warm Blanket','Gentle room comfort',1,{patientCalm:'Comfy'},['chilly-nerves'],'Comfort offered'],['breath-card','Calm Pinwheel Card','Fun slow breaths',1,{patientCalm:'Calm'},['chilly-nerves'],'Nerves soothed'],['chart-board','Neat Check-In Pad','Listen carefully first',0,{patientCalm:'Organized'}]],
      testBtn:'Check Wellness Room', testPass:'Clean hands, cozy blanket, calm breaths, and a warm smile welcome every guest!', testFail:'Place the Cozy Warm Blanket and Calm Pinwheel Card to help nerves melt away.',
      hints:['Clean hands and a warm greeting start every clinic visit right.','Slow fun breathing helps worried shoulders drop quickly.','Always explain simple steps warmly—never diagnose or guess.'],
      f:['Warm welcome','Clean Hands & Calm','Patient comfort, hand hygiene, and reassuring communication'],
      intro:'Today we welcome a shy 7-year-old visiting for a routine height-and-smile check!', tip:'Kind listening makes people feel safe before any tool even appears.', resp:'Set up a clean, warm room and guide calm breathing gently.',
      chall:'Our visitor looks worried peeking at the tall height wall.',
      g:['Wash hands, greet warmly, offer breaths','Let them pick a sticker chart first','Their shoulders relax and they stand tall smiling proudly!','Offered warm calm welcome'],
      m:['Move quickly through the check','Say don’t worry and rush ahead','They still grip Mom’s hand nervously.'],
      b:['Skip explaining the simple steps','Forget to offer the cozy blanket','The room feels chilly and unfamiliar.','Skipped simple reassuring steps'],
      midOk:'What a confident smile! Their parent asks for healthy bedtime tips.', midBad:'Our young guest still feels tense—let us pause for one calm pinwheel breath.',
      ma:['Share a cozy water-and-story card','Simple gentle bedtime habit','Parent grins thanking Nurse Ben!'], mb:['Offer a tiny star achievement badge','Celebrate being brave and curious','Proud high-five fills the room!'],
      aft:'Wipe surfaces neatly and update the room check-in sheet.', repP:'Our guest still looks tense near the measuring wall.',
      ra:['Invite them to measure their teddy first','Giggles turn nerves into curiosity!'], rb:['Offer a cozy blanket and slow breaths','Calm smiles right away!'],
      ref:['How do simple breathing games help worried feelings?','Why do nurses always wash hands before greeting someone?'] },

    { id:'nurse-hydration-tent', career:'nurse', mentor:'Nurse Ben', title:'Field-Day Water Station', sub:'Keep runners cool, shaded, and refreshed during sunny games', wp:'School Field Day', scene:'scene-clinic.svg', arch:'clinic-room', color:'#06b6d4', accent:'#fbbf24', res:'comfortKits', res2:'careCharts', env:'patientCalm',
      skills:['Preparation','Observation','Care'], act:'Fill a reusable water bottle before playing outside on a sunny afternoon.',
      iss:['empty-shade','Runners need cool shade and water between races'],
      objs:[['shade-tent','Cool Shade Canopy','Rest out of bright sun',1,{patientCalm:'Cool'},['empty-shade'],'Shade set up'],['water-jug','Refill Water Cups','Fresh cool hydration',1,{patientCalm:'Refreshed'},['empty-shade'],'Water ready'],['rest-bench','Comfy Rest Bench','Sit and catch breath',1,{patientCalm:'Steady'}],['smile-check','Friendly Break Sign','Remind kids to pause',0,{patientCalm:'Cared For'}]],
      testBtn:'Test Rest Tent', testPass:'Cool canopy, crisp water refills, and cozy benches keep field day happy and safe!', testFail:'Place the Cool Shade Canopy and Refill Water Cups before races begin.',
      hints:['Drink water BEFORE feeling super thirsty on sunny days!','Shade benches help warm runners cool down peacefully.','Encourage friends to rest proudly whenever their body asks.'],
      f:['Water & shade','Hydration & Rest','Preventive wellness, heat comfort, and teamwork'],
      intro:'Sunny school Field Day starts soon and kids are bursting with energy!', tip:'Water breaks keep energy high and smiles wide all afternoon.', resp:'Run a cheerful shade-and-water station keeping every player refreshed.',
      chall:'Two enthusiastic teams want to skip breaks and run four races straight.',
      g:['Invite teams for a fun cheer-water pause','Track cool breaks on our sign','Energy stays bright and every friend finishes smiling!','Built cheerful water pauses'],
      m:['Set cups far past the finish line','Let only tired kids stop','Warm runners forget to sip between relays.'],
      b:['Skip setting up the shade canopy','Keep water tucked indoors','Kids have to hunt down drinks in full sun.','Skipped shade and cups'],
      midOk:'Every runner feels fresh and cheerful! A kind friend shares a high-five.', midBad:'Runners look rosy-warm—time to invite everyone into cool shade with water.',
      ma:['Lead a quick cool-down stretch','Gentle breeze and happy cheers','Everyone feels ready for the trophy wave!'], mb:['Hand out Sun-Smart Stickers','Celebrate smart water habits','Teams proudly stick them on shirts!'],
      aft:'Pack unused paper cups neatly and wipe the bench clean.', repP:'Kids are lining up right in hot sun without water.',
      ra:['Open the canopy and pass cool water','Instant relief and big smiles!'], rb:['Ring a cheerful water-break chime','Whole teams hydrate together!'],
      ref:['Why does resting in shade help you play better?','How can you remind friends gently to take water breaks?'] },

    { id:'nurse-germ-busters', career:'nurse', mentor:'Nurse Ben', title:'Handwashing Club Demo', sub:'Teach fun 20-second soap bubbles to keep classrooms healthy', wp:'Elementary Commons', scene:'scene-clinic.svg', arch:'clinic-room', color:'#38bdf8', accent:'#a78bfa', res:'careCharts', res2:'comfortKits', env:'patientCalm',
      skills:['Teaching','Hygiene','Positivity'], act:'Wash your hands with warm soap slowly while humming a cheerful 20-second song.',
      iss:['missed-thumbs','Quick rinses leave thumbs and fingertips unwashed'],
      objs:[['soap-foam','Gentle Foamy Soap','Make fun cloud bubbles',1,{patientCalm:'Clean'},['missed-thumbs'],'Soap ready'],['song-poster','20-Second Tune Sign','Easy joyful timer',1,{patientCalm:'Rhythmic'},['missed-thumbs'],'Steps clear'],['dry-towels','Clean Paper Towels','Dry thoroughly after',1,{patientCalm:'Fresh'}],['star-chart','Healthy Hands Chart','Celebrate great habits',0,{patientCalm:'Proud'}]],
      testBtn:'Preview Demo Table', testPass:'Foamy bubbles, a catchy song poster, and clean towels teach healthy thumbs fast!', testFail:'Set out Gentle Foamy Soap and the 20-Second Tune Sign so kids remember every spot.',
      hints:['Quick 3-second splashes miss thumbs, backs of hands, and fingertips!','Singing a cheerful verse makes 20 seconds fly right by.','Patting hands dry keeps skin happy and clean.'],
      f:['20 seconds','Bubbles & Thumbs','Everyday hygiene education, clear modeling, and joy'],
      intro:'Today we host Handwashing Club so the whole class stays feeling awesome!', tip:'When healthy habits feel like a game, kids remember them for life.', resp:'Show cheerful bubble steps covering palms, backs, and thumbs.',
      chall:'Most kids splash quickly for 3 seconds and forget their thumbs completely.',
      g:['Teach thumb-twists with a silly song','Check palms, backs, and wrists together','Bubble giggles fill the room and every thumb gleams!','Modeled full 20-second song'],
      m:['Say wash longer loudly','Skip showing where soap goes','Kids still miss the same tricky spots.'],
      b:['Hand out dry towels with no soap','Rush straight back to class','Hands stay only half-clean after snack time.','Skipped foamy soap demo'],
      midOk:'Sparkling hands everywhere! A student asks when washing helps most.', midBad:'Thumbs still look speedy—let us do one cheerful wiggle song together.',
      ma:['Share simple before-snack reminders','Easy visual door badge','Kids proudly spot it all week!'], mb:['Teach gentle elbow sneeze catches','Kind superhero habit for classmates','Laughter and proud demonstrations!'],
      aft:'Wipe splash drops dry around the sink and refill soap.', repP:'Kids still rinse off quickly without scrubbing thumbs.',
      ra:['Lead a slow bubbly turtle-twist game','Every single finger gets foamy!'], rb:['Point out the cheerful picture steps','Students copy cleanly and smile!'],
      ref:['Which hand spots are easiest to forget when rushing?','What fun song lasts about 20 seconds?'] },

    // --- PRODUCT DESIGNER (3) ---
    { id:'prod-easy-lunchbox', career:'product-designer', mentor:'Aria', title:'Easy-Open Lunchbox Latch', sub:'Design a spill-safe box even tiny fingers pop open happily', wp:'Prototype Studio', scene:'scene-innovation.svg', arch:'tech-lab', color:'#8b5cf6', accent:'#34d399', res:'prototypes', res2:'feedbackNotes', env:'uxQuality',
      skills:['Empathy','Prototyping','Listening'], act:'Look at a plastic food container at home and check if its lid is easy or tricky to open.',
      iss:['tight-latch','Stiff tiny clip frustrates first-grade hands'],
      objs:[['big-tab','Wide Flip-Tab Latch','Easy one-finger lift',1,{uxQuality:'Easy'},['tight-latch'],'Latch eased'],['silicone-seal','Soft Leak Ring','Keep applesauce inside',1,{uxQuality:'Neat'}],['divider-tray','Removable Snack Cups','Keep crackers crisp',1,{uxQuality:'Tidy'}],['kid-card','Tester Feedback Notes','Listen to real users',0,{uxQuality:'Tested'},['tight-latch'],'Tested with kids']],
      testBtn:'Test Lunchbox Prototype', testPass:'Easy wide latch, zero leaks, and crisp divided snacks—kids open it solo!', testFail:'Attach the Wide Flip-Tab Latch and Tester Feedback Notes to fix the stiff clip.',
      hints:['Design for the smallest hand that needs to open the latch!','Keep crackers dry away from juicy fruit slices.','Real testing catches surprises sketches never show.'],
      f:['Easy latch','Ease & Zero Leaks','Human-centered design, usability testing, and food freshness'],
      intro:'Students told us their lunchboxes are either too hard to open or leak grapes!', tip:'Watch how someone actually uses a product—their struggle is your clue.', resp:'Prototype a tidy, spill-safe lunchbox kids open proudly by themselves.',
      chall:'Our first pretty clip is way too tight for little kindergarten fingers.',
      g:['Widen the tab and test with kids','Balance gentle snap with tight seal','Pop! Opens smoothly every time and zero spilled yogurt!','Redesigned wide easy latch'],
      m:['Keep the tiny clip and print directions','Hope kids get used to it','Lunchtime lines still need grown-up help.'],
      b:['Make the lid loose to open easier','Skip checking for leaks','Juice slips out onto napkins inside backpacks.','Skipped leak-ring testing'],
      midOk:'Five stars from testers! One student asks where a fork fits cleanly.', midBad:'Our latch still feels stiff—let us widen the grip tab and retest softly.',
      ma:['Snap a comfy reusable spork slot','Everything stays neatly in one place','Kids cheer finding the clever clip!'], mb:['Offer joyful color-swap bands','Every kid personalizes their box','Smiles beam across the cafeteria!'],
      aft:'Photograph our winning prototype and save tester notes cleanly.', repP:'Little fingers still pinch hard trying to pop the clip.',
      ra:['Add a wide textured thumb tab','Opens effortlessly on try one!'], rb:['Soften clip tension slightly with a ring','Easy snap AND splash-safe seal!'],
      ref:['Why does testing with real users beat guessing?','What everyday item would you redesign to be easier?'] },

    { id:'prod-quiet-timer', career:'product-designer', mentor:'Aria', title:'Gentle Focus Desk Timer', sub:'Help kids see time passing calmly without loud buzzing scares', wp:'Idea Lab', scene:'scene-innovation.svg', arch:'tech-lab', color:'#0ea5e9', accent:'#fbbf24', res:'prototypes', res2:'feedbackNotes', env:'uxQuality',
      skills:['Accessibility','Clarity','Calm Design'], act:'Draw a friendly clock face that shows “5 minutes left” using a bright color slice.',
      iss:['startling-beep','Loud sharp alarm surprises sensitive listeners'],
      objs:[['color-arc','Shrinking Color Slice','See time peacefully',1,{uxQuality:'Clear'}],['soft-chime','Gentle Warm Chime','No jarring buzzer',1,{uxQuality:'Calm'},['startling-beep'],'Alarm softened'],['glow-option','Subtle Light Pulse','Great for deaf/quiet rooms',1,{uxQuality:'Inclusive'},['startling-beep'],'Visual alert added'],['big-dial','Chunky Easy Dial','Smooth twist setup',0,{uxQuality:'Simple'}]],
      testBtn:'Test Focus Timer', testPass:'Clear color slice, gentle warm chime, and soft glow alert work for every kid!', testFail:'Add the Gentle Warm Chime and Subtle Light Pulse to replace the loud buzzer.',
      hints:['Visual color slices help kids feel time passing without reading tiny numbers.','Offering both gentle sound AND soft light includes more learners!','Calmer alerts help classrooms transition smoothly.'],
      f:['Gentle chime','Visuals & Inclusion','Accessible UX, sensory-friendly alerts, and clarity'],
      intro:'Teachers asked for a calm tabletop timer that shows reading time smoothly!', tip:'Inclusive design gives everyone a gentle way to understand what comes next.', resp:'Design a clear, calm timer with visual progress and kind alerts.',
      chall:'Our early prototype blares a harsh screech that startles everyone mid-story.',
      g:['Pair shrinking color arc with soft chime','Add gentle light pulse option','Heads lift calmly smiling when story time wraps up!','Added visual arc and soft chime'],
      m:['Keep the harsh beep slightly quieter','Skip adding a visual option','Quiet classrooms still flinch slightly at finish.'],
      b:['Remove both sound and lights','Use tiny black numbers only','Kids across the rug cannot tell when time is up.','Removed clear feedback cues'],
      midOk:'Every classroom wants one! A student asks if colorblind friends see it clearly.', midBad:'That alert still startles—time to swap in a warm chime and gentle light.',
      ma:['Pair high-contrast patterns with color','Works clearly for every eye','Inclusive thinkers cheer loudly!'], mb:['Make a chunky twist handle for kids','Simple enough to set solo','Students proudly lead transitions!'],
      aft:'Record every design tradeoff clearly for the next prototype.', repP:'The ending beep still feels harsh in quiet rooms.',
      ra:['Swap in a gentle singing-bowl chime','Peaceful joyful finish!'], rb:['Add a soft rainbow glow ring','Works even with sound off!'],
      ref:['How did offering sight AND sound help more students?','Why do calm transitions feel better than jarring buzzers?'] },

    { id:'prod-rainy-backpack', career:'product-designer', mentor:'Aria', title:'Balanced School Backpack', sub:'Distribute book weight comfortably with neat smart pockets', wp:'User Craft Studio', scene:'scene-innovation.svg', arch:'tech-lab', color:'#ec4899', accent:'#6366f1', res:'prototypes', res2:'feedbackNotes', env:'uxQuality',
      skills:['Ergonomics','Testing','Organization'], act:'Notice whether wearing a backpack with two padded straps feels steadier than one.',
      iss:['bottle-slip','Water bottle keeps sliding out during gentle jogs'],
      objs:[['padded-straps','Wide Padded Straps','Gentle shoulder balance',1,{uxQuality:'Balanced'}],['elastic-pocket','Snug Bottle Pocket','Holds flasks securely',1,{uxQuality:'Secure'},['bottle-slip'],'Bottle secured'],['chest-clip','Helpful Chest Clip','Stop sliding straps',1,{uxQuality:'Steady'}],['glow-strip','Bright Evening Strip','Walk home visible',0,{uxQuality:'Safe'},['bottle-slip'],'Visibility boosted']],
      testBtn:'Test Loaded Pack', testPass:'Balanced weight, snug bottle pocket, padded straps, and bright evening glow!', testFail:'Add the Snug Bottle Pocket so drinks stay tucked safely on the walk home.',
      hints:['Keeping heavy books closest to your back makes bags feel much lighter!','Elastic snug side pockets keep bottles upright on stairs.','Wide padded straps treat shoulders kindly.'],
      f:['Snug pockets','Comfort & Safety','Ergonomics, load distribution, and everyday durability'],
      intro:'Kids asked us to redesign a school backpack that stops drooping and spilling bottles!', tip:'Good design carries heavy loads gently and keeps daily things easy to grab.', resp:'Balance weight, pad straps, and secure water bottles cleanly.',
      chall:'During a test jog across the hall, the water bottle clatters onto the floor.',
      g:['Swap to snug deep elastic pocket','Add padded straps and chest clip','Smooth jog! Bottle stays tucked and shoulders feel light!','Secured bottle and padded pack'],
      m:['Make the pocket deeper only','Keep loose wide fabric','Bottle still wobbles sideways when bending.'],
      b:['Put one thin shiny strap','Ignore balancing heavy books','One shoulder tires out halfway to school!','Ignored comfort balance'],
      midOk:'What a comfy pack! Testers ask for a quick bus-pass clip near the front.', midBad:'That bottle still wiggles loose—let us deepen and snug the side sleeve.',
      ma:['Sew an easy front badge loop','No digging through books at the curb','Kids cheer grabbing passes fast!'], mb:['Add soft bright interior lining','Find tiny pencils in one glance','Parents smile at zero lost notes!'],
      aft:'Tidy sketches and thank our student testers for honest feedback.', repP:'Water bottles still slide out when leaning forward.',
      ra:['Stitch a snug elastic drawstring rim','Locks cleanly on every hop!'], rb:['Add an inner bottle divider sleeve','Stands tall right against the back!'],
      ref:['How do tiny comfort upgrades make school mornings better?','Where would you put the most important pocket on a bag?'] },

    // --- ENVIRONMENTAL SCIENTIST (3) ---
    { id:'env-school-compost', career:'environmental-scientist', mentor:'Sora', title:'Lunchroom Compost Station', sub:'Turn apple cores and paper napkins back into rich garden soil', wp:'Green Campus Lab', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#16a34a', accent:'#fbbf24', res:'sampleKits', res2:'signBoards', env:'ecoBalance',
      skills:['Systems Thinking','Sorting','Stewardship'], act:'Name two things from a kitchen snack that belong in compost vs. recycling.',
      iss:['plastic-mix','Plastic forks keep landing inside the green compost bin'],
      objs:[['green-sign','Big Picture Sort Signs','Apples vs. plastics',1,{ecoBalance:'Clear'},['plastic-mix'],'Signs clarified'],['bin-trio','3-Bin Color Row','Compost, recycle, trash',1,{ecoBalance:'Sorted'},['plastic-mix'],'Bins clearly color-coded'],['soil-jar','Finished Soil Sample','Show compost magic!',1,{ecoBalance:'Inspiring'}],['helper-badge','Eco Helper Badges','Friendly peer guides',0,{ecoBalance:'Teamwork'}]],
      testBtn:'Audit Lunch Station', testPass:'Crystal picture signs, color-coded bins, and real soil jars inspire smart sorting!', testFail:'Add Big Picture Sort Signs and the 3-Bin Color Row so plastics stay out of compost.',
      hints:['Pictures beat long rules when lunch lines move quickly!','Putting a jar of real rich compost soil shows kids WHY sorting helps.','Friendly student helpers make new habits fun, not stressful.'],
      f:['Picture signs','Sorting & Soil Magic','Waste diversion, visual affordance, and behavior design'],
      intro:'Our school wants to turn lunch food scraps into garden soil for spring veggies!', tip:'Make the right choice the easiest, clearest choice in the room.', resp:'Set up an easy-to-follow sorting station keeping plastics out of compost.',
      chall:'A busy lunch rush drops two shiny plastic forks straight into the green bin.',
      g:['Add bright picture signs beside bins','Show a jar of dark garden soil','Kids grin sorting accurately on the very first pass!','Clarified picture sorting signs'],
      m:['Move bins farther apart','Write a tiny paragraph sign','Kids hurry past without reading the fine print.'],
      b:['Put identical plain gray bins','Skip labeling completely','Compost and wrappers mix into one messy pile.','Left bins unlabeled'],
      midOk:'What a spotless sorting line! Students wonder how worms help soil.', midBad:'Plastics still peek inside the green bin—let us add clear photo labels.',
      ma:['Display a mini worm-helper poster','Celebrate nature’s tiny recyclers','Kids laugh saying thanks to worms!'], mb:['Invite green-team bin greeters','Cheerful thumbs-up during lunch','Whole cafeteria feels proud!'],
      aft:'Weigh today’s saved compost bucket cleanly for our school eco chart.', repP:'Kids still accidentally drop wrappers in the compost.',
      ra:['Stick big clear food photos right above lids','Instantly clear at one glance!'], rb:['Give the green bin a bright leaf flap','Zero mix-ups even during rush!'],
      ref:['Why do big pictures work better than long rules at lunch?','How do food scraps help tomorrow’s garden?'] },

    { id:'env-creek-water-test', career:'environmental-scientist', mentor:'Sora', title:'Sunny Creek Health Check', sub:'Observe clarity, shade, and tiny creek bugs safely from shore', wp:'Willow Creek Bank', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#0ea5e9', accent:'#16a34a', res:'sampleKits', res2:'signBoards', env:'ecoBalance',
      skills:['Observation','Data Logging','Curiosity'], act:'Draw a clean creek bank showing how tree roots hold soil steady when rain falls.',
      iss:['muddy-bank','Bare soil along one path washes mud into the creek'],
      objs:[['clarity-tube','Water Clarity Viewer','Measure clean clearness',1,{ecoBalance:'Measured'}],['temp-probe','Water Thermometer','Cool shaded streams',1,{ecoBalance:'Logged'}],['native-grass','Root-Holding Grass Plugs','Keep soil on the bank',1,{ecoBalance:'Protected'},['muddy-bank'],'Bank stabilized'],['map-board','Creek Data Map','Record every spot',1,{ecoBalance:'Mapped'},['muddy-bank'],'Sites tracked']],
      testBtn:'Test Creek Results', testPass:'Clear cool water, strong grass roots, and mapped notes show a thriving creek!', testFail:'Place Root-Holding Grass Plugs and the Creek Data Map to stop muddy runoff.',
      hints:['Plant roots act like gentle underground nets holding soil steady!','Cool shaded creeks keep fish and frogs comfy in summer.','Clear records let scientists notice improvements every season.'],
      f:['Plant roots','Clarity & Data','Watershed health, erosion control, and citizen science'],
      intro:'Today we check how healthy Willow Creek looks after spring showers!', tip:'Healthy banks and shady trees keep streams sparkling clean.', resp:'Measure stream clarity safely and protect a bare muddy slope.',
      chall:'One trail spot has bare dirt crumbling softly into the water.',
      g:['Log clarity and plant native grass plugs','Mark the spot on our map','Roots knit the bank steady and water clears beautifully!','Stabilized muddy creek bank'],
      m:['Only record the clear pool upstream','Skip noting the muddy spot','Downstream data misses the real problem.'],
      b:['Walk straight down the muddy slope','Loosen more soil underfoot','Extra silt drifts downstream past the pebbles.','Disturbed bare creek bank'],
      midOk:'Sparkling creek readings! A young helper spots a zippy water strider.', midBad:'Our muddy slope still trickles dirt—time to add grass plugs and protect roots.',
      ma:['Point out bugs mean healthy water','Exciting real-world clue','Everyone cheers for tiny bio-clues!'], mb:['Sketch our shaded tree edge','Compare sunny vs. cool temperatures','Smart science notes shine bright!'],
      aft:'Rinse sampling cups cleanly away from the stream and store data safely.', repP:'Bare soil still crumbles into Willow Creek.',
      ra:['Tuck deep-rooted native grass along the edge','Natural green net holds tight!'], rb:['Add a tidy stepping-stone trail border','Boots stay off fragile roots!'],
      ref:['How do plant roots protect fish and clean water?','What clues tell scientists a creek is healthy?'] },

    { id:'env-tree-shade-map', career:'environmental-scientist', mentor:'Sora', title:'Neighborhood Tree Map', sub:'Find the sunniest sidewalks needing cool leafy canopy trees', wp:'Community Park Office', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#10b981', accent:'#38bdf8', res:'signBoards', res2:'sampleKits', env:'ecoBalance',
      skills:['Mapping','Equity','Planning'], act:'Count how many shady trees grow along the street closest to your home.',
      iss:['bare-walk','The sunny bus-stop block has zero shade trees'],
      objs:[['shade-map','Sidewalk Shade Map','Spot sunny hot blocks',1,{ecoBalance:'Mapped'},['bare-walk'],'Gaps spotted'],['sapling-pick','Native Sapling Guide','Right tree, right spot',1,{ecoBalance:'Smart'},['bare-walk'],'Trees matched'],['water-bag','Slow-Drip Water Bag','Help young roots grow',1,{ecoBalance:'Thriving'}],['clear-sign','Care Partner Tags','Neighbors adopt trees',0,{ecoBalance:'Community'}]],
      testBtn:'Review Tree Plan', testPass:'Sunny blocks mapped, native saplings picked, and neighbor watering teams ready!', testFail:'Use the Sidewalk Shade Map and Native Sapling Guide to cool the bare bus-stop block.',
      hints:['Plant shade where people walk and wait—like bus stops and playgrounds!','Pick native trees that fit nicely without bumping wires or sidewalks.','Young saplings love slow deep waterings from kind neighbors.'],
      f:['Sunny gaps','Shade Equity & Care','Urban forestry, species fit, and community stewardship'],
      intro:'The town gave our team ten young shade trees to plant on neighborhood streets!', tip:'Fair mapping helps the warmest bare blocks cool down first.', resp:'Map sun-baked walks and match each sapling to a caring neighbor block.',
      chall:'The leafy park already has plenty of shade, while the bus stop sits completely bare.',
      g:['Prioritize the sunny bus-stop block','Match small native canopy trees','Cool dappled shade welcomes waiting families every day!','Prioritized bare sunny blocks'],
      m:['Split trees evenly on every block','Even already shady streets get extra','The warmest walkway still waits years for shade.'],
      b:['Plant tall trees right under wires','Skip checking root space','Future branches bump power lines quickly.','Ignored right-tree-right-place'],
      midOk:'What a cool neighborhood map! Kids volunteer to water the bus-stop sapling.', midBad:'Our bare bus stop still lacks shade—let us shift trees where heat hits hardest.',
      ma:['Hang a cheerful Adopt-a-Tree tag','Neighbors beam sharing care turns','Young saplings thrive fast!'], mb:['Measure sidewalk room cleanly','Ensure wide stroller clearance','Safe green walks for everyone!'],
      aft:'Deliver our clear planting map to the city parks desk.', repP:'The warmest bus-stop block still sits without shade.',
      ra:['Assign three native saplings to the stop','Instant future oasis!'], rb:['Add slow-drip bags for easy watering','Strong roots guaranteed!'],
      ref:['Why should sunny bare blocks get shade trees first?','How does caring for one young tree help a whole street?'] },

    // --- PHARMACIST (3) ---
    { id:'pharm-label-clarity', career:'pharmacist', mentor:'Dr. Kenji', title:'Clear Care-Label Check', sub:'Double-check pretend vitamin bottles so directions read easily', wp:'Sunny Apothecary Desk', scene:'scene-clinic.svg', arch:'clinic-room', color:'#0ea5e9', accent:'#34d399', res:'labelCards', res2:'checklists', env:'careSafety',
      skills:['Precision','Reading','Safety'], act:'Notice how big clear fonts make instructions easier to read than tiny crowded words.',
      iss:['tiny-print','Grandpa cannot read the small crowded label line'],
      objs:[['big-label','Large-Print Sticker','Easy clear reading',1,{careSafety:'Clear'},['tiny-print'],'Print enlarged'],['icon-guide','Sun/Moon Time Icons','Simple morning vs. night',1,{careSafety:'Simple'},['tiny-print'],'Icons added'],['safety-cap','Child-Safe Twist Cap','Keep curious kids safe',1,{careSafety:'Safe'}],['check-list','Two-Step Verify Pad','Always double-check',0,{careSafety:'Verified'}]],
      testBtn:'Verify Label Tray', testPass:'Large clear text, sun/moon icons, child-safe cap, and verified check sheet!', testFail:'Apply the Large-Print Sticker and Sun/Moon Time Icons so directions are unmistakable.',
      hints:['Real pharmacists double-check every single label—zero guessing!','Simple sun and moon icons help any family understand timing fast.','Safety note: only trusted grown-ups ever give medicines or vitamins.'],
      f:['Clear labels','Double-Check & Icons','Clear labeling, literacy accessibility, and safety habits'],
      intro:'Today we practice pharmacist precision with pretend wellness vitamin boxes!', tip:'Clear big letters prevent mix-ups and keep every family confident.', resp:'Make pretend care labels easy to read, check twice, and store safely.',
      chall:'Our sample card prints morning vs. evening in super tiny gray text.',
      g:['Upgrade to large print + sun/moon icons','Verify every line with a partner','Crystal clear! Every family reads it smoothly in one glance!','Upgraded to large-print icons'],
      m:['Underline the tiny words only','Keep the cramped layout','Older eyes still have to squint carefully.'],
      b:['Skip the double-check sheet','Hand over boxes quickly','A mismatched sticker slips right onto the counter!','Skipped double-check review'],
      midOk:'Spotless accuracy! A parent asks where to store bottles safely away from kids.', midBad:'That label print is still tiny—let us enlarge it clearly before finishing.',
      ma:['Share a high-shelf safety tip','Grown-ups only—smart home rule','Parents nod appreciatively!'], mb:['Offer a simple sticker check chart','Helpful calm routine reminder','Families smile feeling supported!'],
      aft:'Tidy the pretend sample tray and lock safety cabinets neatly.', repP:'Directions are still hard to read in dim light.',
      ra:['Print bold high-contrast black-on-white','Sparkling readable clarity!'], rb:['Add cheerful morning-sun icons','Easy for everyone to follow!'],
      ref:['Why do pharmacists check labels twice even when busy?','Who should always handle medicines and vitamins at home?'] },

    { id:'pharm-storage-temp', career:'pharmacist', mentor:'Dr. Kenji', title:'Cool Storage Check', sub:'Keep pretend wellness supplies neat, dry, and properly stored', wp:'Organized Supply Room', scene:'scene-clinic.svg', arch:'clinic-room', color:'#14b8a6', accent:'#fbbf24', res:'checklists', res2:'labelCards', env:'careSafety',
      skills:['Organization','Checking','Responsibility'], act:'Check the pantry or fridge with a grown-up to see why some snacks stay cool while others stay dry.',
      iss:['warm-shelf','Sunbeams warm the cool-storage supply basket'],
      objs:[['cool-box','Chilled Storage Bin','Keep cool items cool',1,{careSafety:'Cool'},['warm-shelf'],'Moved out of sun'],['temp-log','Daily Temp Log Sheet','Track safe readings',1,{careSafety:'Logged'},['warm-shelf'],'Temp checked'],['dry-tray','Cool Dry Shelf','Clear spacing & airflow',1,{careSafety:'Dry'}],['date-sort','Date-Order Front Line','Oldest safe date first',0,{careSafety:'Sorted'}]],
      testBtn:'Inspect Storage Room', testPass:'Cool items shaded and chilled, logs signed, and dates lined up cleanly!', testFail:'Place the Chilled Storage Bin and Daily Temp Log Sheet away from sunny glare.',
      hints:['Sunlight warming a shelf can spoil delicate supplies silently!','Signing a daily temperature log spots issues early.','Never touch or taste unknown bottles—always ask a trusted grown-up.'],
      f:['Cool & dry','Logs & Date Order','Storage integrity, cold-chain habits, and inventory order'],
      intro:'Morning at the pharmacy! Today we check our pretend clinic supply shelves.', tip:'Every item has a happy home—cool, dry, shaded, and clearly dated.', resp:'Verify safe shelf temperatures and sort dates cleanly from front to back.',
      chall:'A bright morning sunbeam shines right onto our cool-storage shelf.',
      g:['Move cool basket into shade & log temp','Check dates carefully in order','Every shelf reads crisp, cool, and cleanly organized!','Moved supply away from sun'],
      m:['Close half the curtain only','Check the temperature next week','The basket still warms up at noon.'],
      b:['Skip logging today’s reading','Push newer boxes in front','Older supplies sit forgotten at the back!','Skipped temperature log'],
      midOk:'Textbook tidy shelves! A new intern asks why dates go front-to-back.', midBad:'Sun still touches that shelf—let us move the bin gently into cool shade.',
      ma:['Explain first-expiring-first-out simply','Prevents waste and keeps quality high','The intern smiles writing a note!'], mb:['Label shelf zones with clear colors','Blue for cool, green for dry','Zero sorting mistakes all week!'],
      aft:'Sign off the morning binder and wash hands cleanly.', repP:'Our cool-storage tray still sits in warm window light.',
      ra:['Shift tray inside the cool cabinet','Instant safe steady temperature!'], rb:['Draw UV shades and check thermometer','Verified cool all afternoon!'],
      ref:['Why does where you store things matter so much?','What did checking dates in order help prevent?'] },

    { id:'pharm-allergy-check', career:'pharmacist', mentor:'Dr. Kenji', title:'Friendly Allergy Check-In', sub:'Ask clear caring questions before handing out wellness supplies', wp:'Neighborhood Care Counter', scene:'scene-clinic.svg', arch:'clinic-room', color:'#6366f1', accent:'#f472b6', res:'labelCards', res2:'checklists', env:'careSafety',
      skills:['Listening','Safety','Respect'], act:'Practice asking one polite clarifying question before helping a friend pick a snack.',
      iss:['missed-allergy','A pretend flavor allergy note was skipped during pickup'],
      objs:[['ask-card','Gentle Question Card','Check allergies politely',1,{careSafety:'Checked'},['missed-allergy'],'Allergies checked'],['name-match','Two-Point Name Match','Confirm right family',1,{careSafety:'Verified'},['missed-allergy'],'Right bag matched'],['flavor-tag','Clear Flavor Sticker','Flag dye or fruit notes',1,{careSafety:'Clear'}],['calm-counter','Private Quiet Desk','Respect family privacy',0,{careSafety:'Respectful'}]],
      testBtn:'Test Pickup Flow', testPass:'Polite questions, verified names, quiet desk, and clear ingredient tags!', testFail:'Use the Gentle Question Card and Two-Point Name Match before finishing pickup.',
      hints:['A calm question like “Do you have any allergies we should double-check?” protects families.','Verify names quietly—respecting privacy makes everyone feel safe.','Always pause and ask a grown-up mentor when unsure!'],
      f:['Ask kindly','Privacy & Two Checks','Verification habits, allergen awareness, and respectful service'],
      intro:'Today we practice helping families at our friendly pretend wellness counter!', tip:'Kind questions and quiet spaces build deep neighborhood trust.', resp:'Check allergies warmly, confirm the right name, and flag flavor notes.',
      chall:'Two bags share almost the exact same last name during afternoon pickup!',
      g:['Check full name quietly + ask allergies','Match the bright flavor sticker','Safe smile! Right family gets the exact right pretend kit!','Verified full name and allergy note'],
      m:['Grab the top bag quickly','Call out the last name loudly','A mix-up almost happens before catching it!'],
      b:['Skip asking the allergy question','Assume everything is the same','We miss a fruit-flavor preference note!','Skipped allergy check-in'],
      midOk:'What caring, sharp work! A shy customer smiles thankful for quiet respect.', midBad:'Two bags still look alike—time to double-check both full names carefully.',
      ma:['Offer a bright picture reminder sheet','Easy calm summary for home','Customer leaves feeling cared for!'], mb:['Store similar names in separate bins','Stops future mix-ups cleanly','Mentor praises your smart idea!'],
      aft:'Wipe the quiet counter spotless and check tomorrow’s reminder pad.', repP:'We handed over a bag without confirming the full name.',
      ra:['Pause kindly and match both details','Zero doubt—right bag, happy family!'], rb:['Add colored alphabetical dividers','Instant clarity during busy hours!'],
      ref:['How do two quick checks prevent big mix-ups?','Why does keeping family questions quiet show respect?'] }
  ];

  if (global.KIDVENTURE_SCENARIO_BUILDER) {
    global.KIDVENTURE_SCENARIO_BUILDER.registerScenarioPack(RAW.map(expand));
  }
})(typeof window !== 'undefined' ? window : globalThis);
;

// ---------------------------------------------------------------------
// PART 5: Specialized Scenarios
// ---------------------------------------------------------------------
// Kidventure Career Quest — Specialized Careers Collection Scenario Pack (9 careers x 3 = 27 scenarios)
// Completes all 34 professions alongside career-scenarios-data.js, everyone, and broader packs (102 total scenarios).
(function (global) {
  var CONSUMABLE_RE = /(treat|snack|seed|water|flour|frosting|produce|paint|sticker|badge|tape|strip|plank|wood|pebble|battery|cell|coin|ticket|bandage|swab|cup|drop|label|tag|card|sheet|note|strap|sample|crumb|ingredient|dough|soil|mulch|soap|cloth|patch|tile|cone)/i;

  function expand(d) {
    var objs = d.objs.map(function (o, idx) {
      var explicitCost = (typeof o[3] === 'number') ? o[3] : 1;
      var labelText = String(o[0] || '') + ' ' + String(o[1] || '');
      var isNonConsumable = /(mat|scope|stethoscope|table|bench|mirror|chart|board|sign|canopy|tent|cone|helmet|vest|hose|paddle|map|net|bin|box|rack|desk|easel|tripod|camera|lamp|sensor|solar|turbine|wheel|scale|display|station|cushion|pillow|rug|nook|zone|path|loop|chair|seat|book|pad|folder|timer|bell|plan|checklist|log|kit|tool|spoon|whisk|bowl|pan|tray|apron|brush|comb|glove|gear|clip|gauge|meter|panel)/i.test(labelText);
      var consumes = explicitCost > 0 && CONSUMABLE_RE.test(labelText) && !isNonConsumable;
      return {
        id: o[0], label: o[1], shortDesc: o[2],
        costResource: consumes ? d.res : null,
        costAmount: consumes ? explicitCost : 0,
        envPatch: o[4] || {}, issueMatchIds: o[5] || [],
        issueFixLabel: o[6] || o[1], doneLabel: o[7] || (o[1] + ' ready'),
        slot: idx
      };
    });
    return {
      id: d.id, careerId: d.career, mentor: d.mentor,
      title: d.title, subtitle: d.sub, workplace: d.wp,
      sceneSrc: './images/' + d.scene,
      safetyMode: d.safe || 'general-safe',
      archetype: d.arch,
      skills: d.skills, activity: d.act,
      resKey: d.res, res2Key: d.res2,
      envKey: d.env, envStart: 'Ready', envGood: 'Smooth', envBad: 'Needs Check',
      charKey: 'guestMood',
      issueId: d.iss[0], issueLabel: d.iss[1],
      objects: objs.map(function (o) { return o.label; }),
      interactiveConfig: {
        archetype: d.arch,
        themeColor: d.color || '#6366f1',
        accentColor: d.accent || '#38bdf8',
        title: d.title,
        instruction: d.inst || ('Tap items below to prepare the ' + d.wp.toLowerCase() + ', then press Test.'),
        testButtonLabel: d.testBtn || 'Test Our System',
        testPassText: d.testPass,
        testFailText: d.testFail,
        objects: objs
      },
      hints: d.hints,
      focus68: d.f[0], focus910: d.f[1], focus1112: d.f[2],
      cons910: d.f[1].split(' & '), cons1112: d.f[2].split(', '),
      intro68: d.intro + ' Let us solve it one step at a time!',
      intro910: d.intro + ' Think about two things that matter most today.',
      intro1112: d.intro + ' We will balance reliability, fairness, and smart tradeoffs.',
      tip68: d.tip, tip910: d.tip + ' Pause and check your plan before building.',
      tip1112: d.tip + ' Consider how each decision holds up over time.',
      resp68: d.resp, resp910: d.resp + ' Track resources and team needs carefully.',
      resp1112: d.resp + ' Plan thoughtfully so everyone stays safe and supported.',
      chall68: d.chall, chall910: d.chall + ' Weigh ' + d.f[1].toLowerCase() + '.',
      chall1112: d.chall + ' Balance ' + d.f[2].toLowerCase() + '.',
      goodId: 'careful-plan', goodLabel68: d.g[0], goodSum68: d.g[1], goodResult68: d.g[2],
      goodLabel910: d.g[0], goodSum910: d.g[1], goodResult910: d.g[2] + ' Your careful approach pays off later too.',
      goodLabel1112: d.g[0], goodSum1112: d.g[1], goodResult1112: d.g[2] + ' Strong systems thinking builds lasting trust.',
      goodDone: d.g[3] || d.g[0],
      mixLabel910: d.m[0], mixSum910: d.m[1], mixResult910: d.m[2], mixDone: d.m[0],
      badId: 'quick-skip', badLabel68: d.b[0], badSum68: d.b[1], badResult68: d.b[2],
      badLabel910: d.b[0], badSum910: d.b[1], badResult910: d.b[2],
      badLabel1112: d.b[0], badSum1112: d.b[1], badResult1112: d.b[2],
      badDone: d.b[3] || d.b[0],
      midOk68: d.midOk, midOk910: d.midOk + ' Now let us make it even stronger.',
      midOk1112: d.midOk + ' Early rigor gives us space to refine key details.',
      midBad68: d.midBad, midBad910: d.midBad + ' Let us repair the weak spot calmly.',
      midBad1112: d.midBad + ' Good specialists troubleshoot gaps honestly without blame.',
      midALabel68: d.ma[0], midASum68: d.ma[1], midARes68: d.ma[2],
      midALabel910: d.ma[0], midASum910: d.ma[1], midARes910: d.ma[2],
      midALabel1112: d.ma[0], midASum1112: d.ma[1], midARes1112: d.ma[2],
      midBLabel68: d.mb[0], midBSum68: d.mb[1], midBRes68: d.mb[2],
      midBLabel910: d.mb[0], midBSum910: d.mb[1], midBRes910: d.mb[2],
      midBLabel1112: d.mb[0], midBSum1112: d.mb[1], midBRes1112: d.mb[2],
      aft68: d.aft, aft910: d.aft + ' Verify our checklist before finishing.',
      aft1112: d.aft + ' Document our test notes clearly for the next team.',
      repPrompt68: d.repP, repPrompt910: d.repP + ' Choose a sturdy fix.',
      repPrompt1112: d.repP + ' Resolving this properly makes the whole system trustworthy.',
      repALabel: d.ra[0], repARes: d.ra[1],
      repBLabel: d.rb[0], repBRes: d.rb[1],
      ref68: d.ref, ref910: d.ref.concat(['What happened later because of your first choice?']),
      ref1112: d.ref.concat(['What system tradeoff stood out most?', 'How would you test this even better next time?'])
    };
  }

  var RAW = [
    // --- CIVIL ENGINEER (3) ---
    { id:'civil-park-footpath', career:'civil-engineer', mentor:'David', title:'Rain-Safe Park Footpath', sub:'Keep walking trails firm, level, and puddle-free after storms', wp:'City Planning Yard', scene:'scene-workshop.svg', arch:'building-workshop', color:'#0ea5e9', accent:'#34d399', res:'blueprints', res2:'materialCrates', env:'pathState',
      skills:['Drainage','Accessibility','Planning'], act:'Pour a spoon of water on a tilted book vs. a flat tray to watch where water flows.',
      iss:['puddle-dip','Low spot collects muddy puddles after rain'],
      objs:[['gravel-base','Crushed Stone Base','Strong firm foundation',1,{pathState:'Solid'},['puddle-dip'],'Base raised'],['gentle-slope','Side Rain Slope','Guides water away',1,{pathState:'Dry'},['puddle-dip'],'Slope angled'],['smooth-curb','Step-Free Curb Ramp','Smooth for strollers & wheels',1,{pathState:'Accessible'}],['drain-swale','Rain Garden Strip','Soaks runoff naturally',0,{pathState:'Green'}]],
      testBtn:'Run Rainwater Test', testPass:'Water glides into the rain garden, leaving a rock-solid, dry, wheel-friendly path!', testFail:'Add the Crushed Stone Base and Side Rain Slope so puddles stop forming.',
      hints:['A tiny side slope sends rain off trails before mud forms!','Sturdy stone underneath stops paths from sinking over winter.','Rain gardens drink extra water cleanly while blooming prettily.'],
      f:['Gentle slope','Drainage & Smooth Access','Foundation layers, runoff grading, and universal design'],
      intro:'Neighbors say the Maple Park path turns muddy after every light shower!', tip:'Water always runs downhill—design paths so rain takes the smart exit.', resp:'Raise low spots, add gentle drainage, and keep the trail wheel-friendly.',
      chall:'Flat dirt looks cheaper today, yet puddles always pool right at the swing gate.',
      g:['Build stone base with gentle side slope','Plant a grassy rain swale beside it','Rain trickles neatly into flowers while boots stay dry!','Added sloped stone base'],
      m:['Pour dry gravel on top of mud','Skip fixing the low dip','Puddles sneak right back after two showers.'],
      b:['Build flat curbs with zero exit','Trap rain right on the trail','The walkway becomes a giant shiny pond!','Trapped rain on flat path'],
      midOk:'Dry, smooth, and gorgeous! A wheelchair user smiles rolling right through.', midBad:'That low spot still puddles—let us grade a calm side slope into grass.',
      ma:['Widen the turn near the benches','Comfy room for side-by-side friends','Neighbors walk chatting easily!'], mb:['Add subtle glowing path edge markers','Easy guidance on misty evenings','Smiles across every age!'],
      aft:'Check our drainage sketch and file the city inspection notes.', repP:'Water still pools right outside the park gate.',
      ra:['Raise the dip with firm packed gravel','Instant dry steady footing!'], rb:['Cut a shallow flower-lined rain channel','Pretty and dry year-round!'],
      ref:['How does a tiny invisible slope prevent big puddles?','Who benefits from smooth step-free park trails?'] },

    { id:'civil-safe-crossing', career:'civil-engineer', mentor:'David', title:'School-Route Sidewalk Plan', sub:'Design wider corners, bright ramps, and clear lines of sight', wp:'Street Design Studio', scene:'scene-workshop.svg', arch:'building-workshop', color:'#2563eb', accent:'#fbbf24', res:'blueprints', res2:'materialCrates', env:'pathState',
      skills:['Safety','Mapping','Community'], act:'Look at a street corner picture and circle where wide ramps and clear sightlines help.',
      iss:['hidden-corner','Tall bushes block kids’ view at the crosswalk'],
      objs:[['curb-bulb','Wider Corner Bulb','Shorter crossing step',1,{pathState:'Safer'}],['low-planter','Low Flower Borders','Clear open sightlines',1,{pathState:'Visible'},['hidden-corner'],'View cleared'],['tactile-pad','Bumpy Edge Tiles','Help blind pedestrians',1,{pathState:'Inclusive'}],['paint-zebra','High-Contrast Stripes','Bright clear crosswalk',0,{pathState:'Bright'},['hidden-corner'],'Crossing clear']],
      testBtn:'Test Corner View', testPass:'Short crossing distance, wide open sightlines, tactile tiles, and bright stripes!', testFail:'Swap tall shrubs for Low Flower Borders so drivers and kids spot each other clearly.',
      hints:['Keep tall bushes away from corners so short kids can see cleanly!','Bumpy edge tiles let blind walkers feel right where the sidewalk meets the road.','Shorter crossings give walkers calmer extra time.'],
      f:['Clear view','Sightlines & Access','Crossing geometry, sight triangles, and tactile safety'],
      intro:'Today we redesign a busy corner right beside Oak Elementary School!', tip:'Design streets for the youngest walker and every neighbor stays safer.', resp:'Open sightlines, shorten the crossing, and add clear tactile cues.',
      chall:'Pretty tall hedges sit right on the corner hiding young students waiting to cross.',
      g:['Trim/replace with low bright blooms','Add tactile tiles and crisp stripes','Crystal-clear views and cheerful safe morning walks!','Opened corner sightlines'],
      m:['Keep half the tall hedge','Add a tiny warning sign','Shorter kids still step forward to peek past leaves.'],
      b:['Skip adding bumpy curb tiles','Leave corners narrow and crowded','Families bunch up uncomfortably at the curb edge.','Skipped accessibility tiles'],
      midOk:'What a gold-star school corner! Parents cheer how calm drop-off feels.', midBad:'Corner hedges still block the view—time to lower them into cheerful flowers.',
      ma:['Check crossing time for slow walkers','Add generous calm crossing pace','Grandparents cross comfortably!'], mb:['Sketch neat bike-rack parking away from curb','Keep corners clutter-free','Zero tangled scooters!'],
      aft:'Stamp the approved street blueprint and share at the PTA board.', repP:'Short students still cannot see cleanly past corner bushes.',
      ra:['Swap in low native lavender borders','Wide sunny view and buzzing bees!'], rb:['Shift planter back 10 feet from curb','Instant clear sight triangle!'],
      ref:['Why do corner sightlines matter especially for kids?','How do bumpy curb tiles help neighbors?'] },

    { id:'civil-water-tank', career:'civil-engineer', mentor:'David', title:'Garden Rain-Barrel System', sub:'Collect rooftop rain neatly to water our town’s flower beds', wp:'Civic Water Yard', scene:'scene-workshop.svg', arch:'building-workshop', color:'#0284c7', accent:'#34d399', res:'materialCrates', res2:'blueprints', env:'pathState',
      skills:['Conservation','Systems','Stability'], act:'Watch how a funnel guides water cleanly into a cup with zero splashing.',
      iss:['tippy-barrel','A full water barrel needs a flat level sturdy pad'],
      objs:[['level-pad','Solid Level Base','Hold heavy water safely',1,{pathState:'Stable'},['tippy-barrel'],'Base stabilized'],['leaf-screen','Mesh Leaf Screen','Keep bugs & leaves out',1,{pathState:'Clean'}],['overflow-pipe','Safe Overflow Spout','Guide extra rain to grass',1,{pathState:'Balanced'},['tippy-barrel'],'Overflow set'],['spigot-tap','Low Garden Spigot','Easy watering-can fill',0,{pathState:'Handy'}]],
      testBtn:'Test Rain Collection', testPass:'Rock-solid pad, leaf screen, neat overflow, and an easy spigot fill cans smoothly!', testFail:'Place the Solid Level Base and Safe Overflow Spout before filling the barrel.',
      hints:['Water is super heavy—always place barrels on flat solid ground!','A fine mesh screen stops falling leaves from clogging the spout.','Plan where extra water goes when the barrel gets full.'],
      f:['Flat sturdy pad','Clean Filter & Overflow','Load bearing, filtration, and overflow routing'],
      intro:'Our community garden wants to capture sunny-roof rain in sturdy blue barrels!', tip:'Plan for what happens when the system is FULL—not just half empty.', resp:'Set up a safe, clean, steady rain-barrel system for the whole garden.',
      chall:'Our test barrel leans slightly on soft mulch right near the wooden fence.',
      g:['Build a flat stone pad + overflow spout','Snap mesh screen over top inlet','Zero lean, sparkling rain water, and happy blooming beds!','Built level base and overflow'],
      m:['Prop one side with a twig','Skip the overflow pipe','Water still spills sideways soaking the fence base.'],
      b:['Leave the lid wide open','Forget leaf screening','Twigs clog the tap during the very first storm.','Skipped leaf mesh screen'],
      midOk:'Every drop goes to work! Gardeners cheer how quick watering feels.', midBad:'That barrel still tilts on mulch—let us level it firmly before rain arrives.',
      ma:['Paint a friendly wave level line','Easy to see how full it is','Kids love checking rain savings!'], mb:['Attach a neat watering-can hook','Tidy garden corner every day','Volunteers grin smiling wide!'],
      aft:'Log our clean setup and write a simple winter drain reminder.', repP:'Full water pressure still tilts the barrel slightly.',
      ra:['Lay a flat solid paver pad underneath','Rock solid and level!'], rb:['Add a gentle anchor strap beside wall','Zero wobble even when brimming!'],
      ref:['Why is it smart to plan an overflow path before storms?','How heavy does saved rainwater get?'] },

    // --- SOFTWARE ENGINEER (3) ---
    { id:'software-bug-hunt', career:'software-engineer', mentor:'Riya', title:'Quiz App Bug Detective', sub:'Trace a sneaky score bug calmly one small line at a time', wp:'Bright Code Hub', scene:'scene-tech-hub.svg', arch:'tech-lab', color:'#6366f1', accent:'#34d399', res:'testRuns', res2:'codeCards', env:'appHealth',
      skills:['Debugging','Logic','Patience'], act:'Write down the exact 4 steps for making a peanut-butter or jam sandwich so a robot wouldn’t mix them up.',
      iss:['double-point','One button adds points twice instead of once'],
      objs:[['step-trace','Step-by-Step Trace','Read one action at a time',1,{appHealth:'Traced'},['double-point'],'Bug found'],['unit-test','Quick Mini-Test','Catch repeat bugs early',1,{appHealth:'Verified'},['double-point'],'Test passed'],['backup-save','Clean Save Point','Safe copy before editing',1,{appHealth:'Safe'}],['note-log','Clear Fix Note','Help teammates later',0,{appHealth:'Documented'}]],
      testBtn:'Run Mini Tests', testPass:'Every button adds once, zero double-clicks, and our mini-test turns bright green!', testFail:'Run the Step-by-Step Trace and Quick Mini-Test to confirm the fix works.',
      hints:['Save a clean copy BEFORE changing code so you can always step back!','Read steps slowly one by one instead of changing five things at once.','Write a tiny automatic test so the bug never sneaks back.'],
      f:['Check steps','Trace & Test','Systematic debugging, regression tests, and clean notes'],
      intro:'Students love our Animal Trivia game—except one button gives double stars!', tip:'Bugs aren’t scary—they are just tiny puzzles waiting for calm detective eyes.', resp:'Find why stars double up, fix it safely, and test it cleanly.',
      chall:'Two teammates guess different fixes and want to change ten lines at once.',
      g:['Save backup, trace step-by-step, test','Change one tiny line cleanly','Green checkmarks! Every single quiz question counts right!','Traced and fixed one bug calmly'],
      m:['Change three guesses quickly','Skip writing a quick test','It works once though nobody knows which line fixed it.'],
      b:['Delete the button and start over','Skip saving a working copy','Half the quiz stops working until we rebuild!','Changed code without backup'],
      midOk:'Green tests everywhere! A teacher asks if slow readers get calm time.', midBad:'Our double-star bug still sneaks back—let us trace that single event line.',
      ma:['Pause the timer option cleanly','Friendly for every learner speed','Students cheer playing calmly!'], mb:['Add clear bug-fix notes for Riya','Future helpers understand instantly','Great engineering habit!'],
      aft:'Push our clean tested fix to the practice branch and celebrate.', repP:'Clicking fast still doubles quiz stars.',
      ra:['Disable extra click while saving answer','Clean exact count every single time!'], rb:['Reset event listener properly on load','Zero duplicates ever again!'],
      ref:['Why does changing one thing at a time help find bugs faster?','How do mini-tests protect future updates?'] },

    { id:'software-accessible-ui', career:'software-engineer', mentor:'Riya', title:'Reading App For All Eyes', sub:'Add big clear text, strong contrast, and keyboard support', wp:'Inclusive Code Lab', scene:'scene-tech-hub.svg', arch:'tech-lab', color:'#0ea5e9', accent:'#a855f7', res:'codeCards', res2:'testRuns', env:'appHealth',
      skills:['Accessibility','Empathy','Testing'], act:'Try navigating a web page or story menu on a computer using only Tab and Enter keys.',
      iss:['pale-text','Light gray letters on white are hard to read'],
      objs:[['bold-contrast','High-Contrast Colors','Crisp readable words',1,{appHealth:'Readable'},['pale-text'],'Contrast fixed'],['key-nav','Keyboard Focus Ring','Move smoothly without mouse',1,{appHealth:'Accessible'}],['alt-words','Image Picture Labels','Screen readers describe art',1,{appHealth:'Inclusive'},['pale-text'],'Alt labels added'],['zoom-check','Large-Text Test','Check 200% zoom cleanly',0,{appHealth:'Clear'}]],
      testBtn:'Test Accessibility', testPass:'Sharp contrast, glowing keyboard focus, picture labels, and clean zoom layout!', testFail:'Turn on High-Contrast Colors and Image Picture Labels so every reader shines.',
      hints:['Pale gray text looks trendy yet tires eyes quickly—dark crisp text wins!','Picture descriptions help blind readers enjoy every illustration too.','Test zooming big so buttons never overlap words.'],
      f:['Clear text','Contrast & Keyboards','WCAG readability, semantic labels, and keyboard navigation'],
      intro:'Today we polish a cozy digital storybook so every kid reads effortlessly!', tip:'Great software opens the front door wide for every reader.', resp:'Upgrade colors, keyboard focus, and picture labels without breaking layouts.',
      chall:'Our pastel button looks soft, yet young readers squint reading white letters on pale pink.',
      g:['Darken text for crisp contrast + add labels','Test tabbing with keyboard only','Sparkling readability! Every word pops gently off the page!','Fixed contrast and labels'],
      m:['Make the font bold only','Keep low-contrast pale pink','Some eyes still struggle in sunny classrooms.'],
      b:['Skip adding picture descriptions','Ignore keyboard focus outlines','Friends using screen readers miss half the story!','Skipped alt text and focus'],
      midOk:'What a welcoming reader app! A kid loves zooming in on tiny details.', midBad:'Text still feels faint—let us boost contrast and add clear picture labels.',
      ma:['Add a gentle font-size toggle','Comfy reading on every screen','Kids grin picking their favorite size!'], mb:['Verify cozy dark-mode colors too','Restful evening story time','Parents send happy notes!'],
      aft:'Log our inclusive checklist cleanly for every future app update.', repP:'Low-contrast text still strains young eyes.',
      ra:['Pair deep navy text on soft cream','Calm crisp readability instantly!'], rb:['Add crisp focus borders around buttons','Effortless keyboard exploring!'],
      ref:['How does high contrast help kids in bright classrooms?','Why do picture descriptions matter for every app?'] },

    { id:'software-save-safe', career:'software-engineer', mentor:'Riya', title:'Story Builder Auto-Save', sub:'Protect kids’ creative stories when Wi-Fi blinks off', wp:'Cloud Craft Studio', scene:'scene-tech-hub.svg', arch:'tech-lab', color:'#14b8a6', accent:'#fbbf24', res:'testRuns', res2:'codeCards', env:'appHealth',
      skills:['Reliability','Planning','User Care'], act:'Think of a time a drawing or tower stayed safe because you set it in a steady spot.',
      iss:['lost-draft','Refreshing the page accidentally wipes a half-written story'],
      objs:[['local-save','Gentle Auto-Save','Keeps drafts safe offline',1,{appHealth:'Protected'},['lost-draft'],'Auto-save added'],['undo-btn','Friendly Undo Button','Step back calmly',1,{appHealth:'Forgiving'}],['offline-note','Calm Retry Banner','Clear honest status',1,{appHealth:'Honest'},['lost-draft'],'Safe error handled'],['corrupt-guard','Safe Load Check','Never crash on bad save',0,{appHealth:'Steady'}]],
      testBtn:'Test Refresh & Offline', testPass:'Draft stays safe across refresh, undo works smoothly, and offline mode stays calm!', testFail:'Enable Gentle Auto-Save and Safe Load Check so no story disappears.',
      hints:['Imagine writing a cool story and losing it to a blip—auto-save prevents tears!','Handle broken or empty saves calmly instead of showing scary errors.','A friendly Undo button encourages brave creativity.'],
      f:['Auto-save','Undo & Offline Care','Graceful degradation, error recovery, and data safety'],
      intro:'Kids are writing fairy tales in our Story Builder—what if the tablet sleeps?', tip:'Software should be forgiving like a cozy notebook with an eraser.', resp:'Add reliable auto-save, gentle undo, and calm recovery when offline.',
      chall:'A student accidentally taps Refresh and gasps as their dragon chapter vanishes!',
      g:['Save locally on pause + test refresh','Guard against blank or broken saves','Phew! Refresh the tab and every dragon word pops right back!','Added safe auto-save recovery'],
      m:['Show a tiny warning popup only','Still lose text if someone slips','Rushed clicks still erase hard work sometimes.'],
      b:['Only save when clicking Finish','Skip offline testing','Wi-Fi blinks drop entire unfinished stories!','Only saved at final click'],
      midOk:'Every story stays rock safe! Kids cheer testing the Undo button.', midBad:'Refreshing still wipes drafts—let us wire safe local saving right away.',
      ma:['Add a soft Saved checkmark','Quiet calm reassurance','Young writers breathe happily!'], mb:['Test turning Wi-Fi off smoothly','Zero ugly crash screens','Rock-solid engineering!'],
      aft:'Confirm zero private info is exposed and verify our backup tests pass.', repP:'A page refresh still clears unfinished writing.',
      ra:['Save draft automatically after short pauses','Reloads cleanly every single time!'], rb:['Add a gentle Restore Draft prompt','Zero lost imaginations!'],
      ref:['Why does planning for mistakes make apps feel safer?','How does auto-save encourage creativity?'] },

    // --- CYBERSECURITY SPECIALIST (3) ---
    { id:'cyber-password-shield', career:'cybersecurity-specialist', mentor:'Amira', title:'Strong Passphrase Fort', sub:'Build easy-to-remember word phrases that keep accounts safe', wp:'Safe Digital Hub', scene:'scene-tech-hub.svg', arch:'tech-lab', color:'#0ea5e9', accent:'#34d399', res:'shieldTokens', res2:'checklists', env:'netSafety',
      skills:['Safety','Pattern Thinking','Privacy'], act:'Make up a silly 3-word pretend passphrase like “Purple-Waffle-Moon!” (do not share real passwords!).',
      iss:['weak-key','Team account still uses a tiny guessable code'],
      objs:[['phrase-card','3-Word Passphrase','Long & easy to remember',1,{netSafety:'Strong'},['weak-key'],'Passphrase upgraded'],['unique-tag','One Per Account Rule','No reusing secrets',1,{netSafety:'Unique'}],['parent-vault','Trusted Adult Keeper','Save safely with grown-ups',1,{netSafety:'Private'},['weak-key'],'Kept private'],['lock-check','Auto-Lock Screen','Lock when stepping away',0,{netSafety:'Guarded'}]],
      testBtn:'Test Account Shield', testPass:'Long memorable passphrase, unique per app, saved with trusted grown-ups, auto-locked!', testFail:'Use the 3-Word Passphrase and Trusted Adult Keeper to replace weak codes.',
      hints:['Long silly word phrases beat tiny passwords like “1234” or pet names!','Never share real passwords with friends, strangers, or pop-up boxes.','Always ask a trusted grown-up before creating or changing accounts.'],
      f:['Long phrase','Unique & Private','Authentication hygiene, privacy, and secret management'],
      intro:'Today our school robotics club picks a safe login passphrase together!', tip:'Strong shields are silly in your head and mysterious to everyone else.', resp:'Upgrade weak predictable codes into long memorable, private passphrases.',
      chall:'Someone suggests using “robot123” because it is quick to type.',
      g:['Build a long unique 3-word phrase','Keep it private with a grown-up','Strong green shield! Easy to remember and super hard to guess!','Upgraded to strong passphrase'],
      m:['Add one extra number to “robot”','Reuse it on two games','Still easy for guesses to spot and share across apps.'],
      b:['Tape the password onto the monitor','Share it in group chat','Everyone passing by can read our secret code!','Exposed secret password openly'],
      midOk:'Rock-solid shield! A friend asks if they should tell their best buddy their login.', midBad:'That weak code is easy to guess—let us upgrade to a fun 3-word phrase.',
      ma:['Explain why secrets stay private','Trust grows with safe habits','Club cheers picking smart rules!'], mb:['Practice locking tablets when done','One quick tap protects work','Clean digital safety habit!'],
      aft:'Check zero sticky notes remain near shared lab computers.', repP:'A tiny guessable password still guards the club account.',
      ra:['Swap in a silly 3-word phrase + symbol','Huge strength boost right away!'], rb:['Store safely in family grown-up notebook','Private and never forgotten!'],
      ref:['Why are silly word phrases stronger than short codes?','Who is the only person you should share a password with?'] },

    { id:'cyber-message-clues', career:'cybersecurity-specialist', mentor:'Amira', title:'Spot the Tricky Message', sub:'Check sender clues calmly before clicking surprise links', wp:'Club Safety Desk', scene:'scene-tech-hub.svg', arch:'tech-lab', color:'#6366f1', accent:'#f59e0b', res:'shieldTokens', res2:'checklists', env:'netSafety',
      skills:['Critical Thinking','Caution','Asking Help'], act:'Name two clues that tell you a note or letter really came from someone you know.',
      iss:['tricky-link','A flashy “Free Trophy!” popup asks for private info'],
      objs:[['sender-lens','Sender Clue Check','Spot odd spellings',1,{netSafety:'Alert'},['tricky-link'],'Clues spotted'],['pause-card','Pause-Before-Click Rule','Slow beats rushed',1,{netSafety:'Calm'}],['adult-bell','Ask a Grown-Up Bell','Check unsure notes together',1,{netSafety:'Supported'},['tricky-link'],'Asked trusted adult'],['close-safe','Safe Close Button','Exit popups cleanly',0,{netSafety:'Clean'}]],
      testBtn:'Review Message Test', testPass:'Paused calmly, checked sender clues, never shared info, and asked a grown-up!', testFail:'Use the Sender Clue Check and Ask a Grown-Up Bell before clicking unknown links.',
      hints:['Real friends and games never demand secret passwords for a “FREE PRIZE!”','Urgent “CLICK NOW!” banners are big bright warning clues.','When unsure, pause and show a trusted adult—you did nothing wrong!'],
      f:['Check sender','Pause & Ask','Phishing recognition, social-engineering awareness, and help-seeking'],
      intro:'Whoa! A flashing message popped onto the club tablet promising 1,000 golden coins!', tip:'Curiosity is awesome—just pause and ask a grown-up before tapping surprises.', resp:'Inspect suspicious clues safely and protect kids’ private information.',
      chall:'The popup counts down “ACT IN 10 SECONDS!” and asks for a home address.',
      g:['Pause, check odd spelling, ask adult','Never type private info','High-five! Spotting the red flags kept the whole club safe!','Paused and checked with adult'],
      m:['Close it without mentioning it','Leave it popping up for others','The next kid might feel tempted to click.'],
      b:['Click quickly before timer ends','Type your nickname and school','Oops—private info should never go into surprise boxes!','Clicked rushed surprise link'],
      midOk:'Sharp detective eyes! Let us list 3 easy red flags for the club wall.', midBad:'That popup still asks for private details—always pause and call a grown-up.',
      ma:['Make a Stop-Check-Ask mini poster','Urgent pressure = red flag!','Kids memorize it instantly!'], mb:['Practice checking strange sender names','Spot weird extra letters calmly','Everyone feels confident and calm!'],
      aft:'Log the harmless practice example in our digital-citizenship binder.', repP:'We tapped near a flashing prize banner without checking.',
      ra:['Close safely and alert a teacher','Zero harm and strong learning!'], rb:['Point out the odd spelling clue to friends','Whole club levels up!'],
      ref:['Why do tricky messages try to make you feel rushed?','What should you always do if a popup feels weird?'] },

    { id:'cyber-backup-buddy', career:'cybersecurity-specialist', mentor:'Amira', title:'School Project Backup Plan', sub:'Keep photos, art, and coding projects safe from surprise glitches', wp:'Digital Safety Vault', scene:'scene-tech-hub.svg', arch:'tech-lab', color:'#14b8a6', accent:'#38bdf8', res:'checklists', res2:'shieldTokens', env:'netSafety',
      skills:['Preparation','Privacy','Organization'], act:'Think of two favorite drawings or projects you would want saved in two safe places.',
      iss:['single-copy','Our whole class video sits on only one fragile drive'],
      objs:[['second-copy','Safe Second Backup','Two places beat one',1,{netSafety:'Backed Up'},['single-copy'],'Backup made'],['update-gear','Clean Device Updates','Keep shields fresh',1,{netSafety:'Current'}],['privacy-check','Share-Less Setting','Keep kid names private',1,{netSafety:'Private'}],['test-restore','Restore Practice Check','Confirm backup opens!',0,{netSafety:'Verified'},['single-copy'],'Backup tested']],
      testBtn:'Test Backup Recovery', testPass:'Two safe copies, verified restore, current updates, and private sharing settings!', testFail:'Make a Safe Second Backup and run the Restore Practice Check.',
      hints:['A backup you never test opening might surprise you later!','Keep updates fresh so devices stay healthy and shielded.','Share only what is needed—keep full names and addresses private.'],
      f:['Two copies','Test Backup & Privacy','Data resilience, updates, and least-sharing privacy'],
      intro:'Our class filmed a joyful science showcase—let us keep it safe forever!', tip:'If a project matters, keep a second clean copy and check that it opens.', resp:'Set up clean backups, privacy limits, and fresh updates for the showcase.',
      chall:'All week’s footage lives on one tiny thumb drive sitting by a juice cup.',
      g:['Save a second copy + test opening it','Set sharing to classroom-only','Phew! Even if a drive gets lost, every smile stays safe!','Made and verified backup'],
      m:['Move it away from the juice cup','Keep just one copy anyway','Still risky if the drive accidentally stops working.'],
      b:['Upload it to a public open folder','Skip privacy checks','Strangers could view student faces without permission!','Skipped privacy settings'],
      midOk:'Textbook safe digital care! A classmate asks why updates pop up.', midBad:'We still have only one copy—let us make a verified backup right now.',
      ma:['Explain updates patch tiny cracks','Simple cozy house-repair analogy','Everyone nods appreciating updates!'], mb:['Double-check private school links','Zero full names exposed','Principal praises your safety habits!'],
      aft:'Store our labeled drive neatly inside the dry classroom drawer.', repP:'Our showcase still depends on one single drive.',
      ra:['Copy to approved school drive & test','Safe, private, and verified!'], rb:['Add a clear date label to both copies','Easy to find next semester!'],
      ref:['Why should you test opening a backup right after saving it?','How does keeping class projects private protect students?'] },

    // --- ROBOTICS ENGINEER (3) ---
    { id:'robotics-line-bot', career:'robotics-engineer', mentor:'Milo', title:'Library Book Helper Bot', sub:'Tune gentle sensors so a small rolling bot follows tape smoothly', wp:'Bot Workshop', scene:'scene-tech-hub.svg', arch:'tech-lab', color:'#6366f1', accent:'#38bdf8', res:'sensorKits', res2:'batteryPacks', env:'botStatus',
      skills:['Calibration','Persistence','Testing'], act:'Walk slowly along a straight floor tile line looking only down vs. slightly ahead to feel the difference.',
      iss:['wobbly-path','The helper bot zigzags wildly off the blue tape'],
      objs:[['eye-sensor','Calibrated Line Sensor','See tape contrast clearly',1,{botStatus:'Focused'},['wobbly-path'],'Sensor tuned'],['bump-pad','Soft Foam Bumper','Gentle safe stops',1,{botStatus:'Gentle'}],['slow-code','Smooth Gentle Speed','No jerky overshoot',1,{botStatus:'Steady'},['wobbly-path'],'Speed smoothed'],['test-loop','Practice Floor Track','Verify turns safely',0,{botStatus:'Tested'}]],
      testBtn:'Run Bot Track Test', testPass:'Calibrated eye sensor, gentle speed, soft bumper—smooth gliding straight to the shelf!', testFail:'Tune the Calibrated Line Sensor and Smooth Gentle Speed to cure the zigzag.',
      hints:['Robots move fast, so turning too sharply causes funny zigzags!','Check sensor height and room brightness before blaming the code.','Always pad rolling corners softly for classroom safety.'],
      f:['Gentle speed','Sensor & Bump Safety','Sensor calibration, control tuning, and safe classroom speed'],
      intro:'Today we tune Rollo, our tiny rolling cart that delivers picture books!', tip:'Calm steady speed beats frantic racing on every single track.', resp:'Calibrate Rollo’s line sensor and gentle turns for smooth delivery.',
      chall:'Rollo speeds up straight into curves and wiggles off the blue path.',
      g:['Slow down + calibrate sensor height','Run a calm test lap first','Smooth as silk! Rollo glides gently around every turn!','Calibrated sensor and speed'],
      m:['Keep fast speed and tape wider lines','Band-aid fix the track','Rollo still wobbles at sharper library corners.'],
      b:['Turn speed up to max power','Skip testing with foam bumper','Rollo bumps softly into a cardboard reading tower!','Skipped gentle speed and bumper'],
      midOk:'What a polite little bot! Students cheer watching it pause gently.', midBad:'Rollo still zigzags—let us tune sensor contrast and slow those turns.',
      ma:['Add a cheerful delivery chime','Gentle polite alert when arriving','Kids giggle waving thanks!'], mb:['Write down winning speed numbers','Easy tuning guide for next team','Clean robotics notes!'],
      aft:'Plug Rollo safely onto the charging dock and log test results.', repP:'Rollo still overshoots curves and drifts sideways.',
      ra:['Lower motor turn strength gently','Glides smoothly like a train on rails!'], rb:['Re-center sensor 1 cm above bright tape','Spots the line crystal clear!'],
      ref:['Why does slowing down often help robots finish faster?','What did checking sensor height teach you?'] },

    { id:'robotics-gentle-gripper', career:'robotics-engineer', mentor:'Milo', title:'Soft Fruit Picker Arm', sub:'Adjust grip strength so a robot arm moves blocks without crushing foam', wp:'Servo Lab', scene:'scene-tech-hub.svg', arch:'tech-lab', color:'#14b8a6', accent:'#fbbf24', res:'sensorKits', res2:'batteryPacks', env:'botStatus',
      skills:['Calibration','Empathy','Testing'], act:'Pick up a paper cup gently without squishing its sides—notice how much pressure is just right.',
      iss:['squish-grip','Claw closes too tight on soft practice balls'],
      objs:[['force-limit','Gentle Grip Limit','Stop squeezing softly',1,{botStatus:'Delicate'},['squish-grip'],'Force limited'],['foam-jaw','Padded Gripper Fingers','Cushion fragile items',1,{botStatus:'Padded'},['squish-grip'],'Pads added'],['home-reset','Safe Park Position','Tuck arm safely when idle',1,{botStatus:'Neat'}],['sponge-test','Soft Test Sponge','Practice zero damage',0,{botStatus:'Safe'}]],
      testBtn:'Test Gentle Lift', testPass:'Foam jaws and gentle force limits lift the soft sponge cleanly without a single squish!', testFail:'Add the Gentle Grip Limit and Padded Gripper Fingers to protect soft items.',
      hints:['Hard pinching crushes berries—start with soft foam and light limits!','Always test with a harmless sponge before touching delicate objects.','A tidy park position stops arms from bumping bystanders.'],
      f:['Soft squeeze','Padding & Safe Test','Actuator force limits, compliant grippers, and safe testing'],
      intro:'Meet Pip, our tabletop robot arm practicing gentle block-and-sponge sorting!', tip:'Strength is cool, yet gentle control is real robotics mastery.', resp:'Tune Pip’s claw to lift soft items smoothly without squishing.',
      chall:'Our claw squeezes the practice sponge flat like a pancake!',
      g:['Add padded jaws + gentle stop limit','Test softly one notch at a time','Ta-da! Lifts gently, sets down quietly, zero squish marks!','Calibrated gentle foam gripper'],
      m:['Move faster so it holds less time','Still keeps full squeezing force','The sponge still gets squished on pickup.'],
      b:['Swap soft sponge for a brick','Ignore teaching gentle control','We never learn if the arm works for fragile things!','Skipped gentle control test'],
      midOk:'Incredible precision! Kids gasp watching it balance a paper cup.', midBad:'Claw still squeezes too tightly—let us lower grip force and pad the jaws.',
      ma:['Try lifting an empty paper cup gently','Bonus delicacy challenge','Zero dents—huge lab applause!'], mb:['Label our safe grip dial clearly','Easy for any student to reuse','Smart safe documentation!'],
      aft:'Return Pip to its calm parked pose and unplug test batteries.', repP:'The gripper still pinches soft foam too hard.',
      ra:['Lower motor torque ceiling smoothly','Holds light as a feather!'], rb:['Attach curved silicone finger sleeves','Even gentler grip with less effort!'],
      ref:['Why is gentle precision harder—and smarter—than pure strength?','Where in real life would a gentle robot arm help people?'] },

    { id:'robotics-power-check', career:'robotics-engineer', mentor:'Milo', title:'Classroom Bot Battery Check', sub:'Keep rechargeable bots cool, charged, and tidy for Monday club', wp:'Maker Charging Bay', scene:'scene-tech-hub.svg', arch:'tech-lab', color:'#f59e0b', accent:'#6366f1', res:'batteryPacks', res2:'sensorKits', env:'botStatus',
      skills:['Safety','Organization','Reliability'], act:'Check how neatly a phone or lamp cord rests so nobody trips over it.',
      iss:['tangled-cord','Charging cables cross the walkway near the bench'],
      objs:[['cord-tray','Neat Cable Clips','Keep floor walkways clear',1,{botStatus:'Tidy'},['tangled-cord'],'Cords cleared'],['charge-log','Battery Charge Chart','Track healthy full packs',1,{botStatus:'Ready'}],['cool-space','Open Airy Rack','Never cover warm chargers',1,{botStatus:'Cool'},['tangled-cord'],'Airflow safe'],['stop-switch','Clear Power Switch','Safe easy shutoff',0,{botStatus:'Safe'}]],
      testBtn:'Inspect Charging Bay', testPass:'Tucked cables, cool airy shelf, clear shutoff switch, and labeled ready packs!', testFail:'Install Neat Cable Clips and Open Airy Rack for a trip-free cool charging bay.',
      hints:['Always give charging batteries breathing room so they stay cool!','Tucked cords stop trips and keep plugs from snapping loose.','Check battery tags so Monday club starts with full smiles.'],
      f:['Tidy cords','Airflow & Labels','Electrical safety, thermal spacing, and lab maintenance'],
      intro:'Friday wrap-up! Eight club bots need safe charging before Monday’s workshop.', tip:'Safe labs stay cool, tidy, and easy to shut off calmly.', resp:'Organize cables, space chargers safely, and track battery readiness.',
      chall:'Two loose cables stretch right across the floor beside a sunny backpack rack.',
      g:['Clip cords neatly along an airy shelf','Tag charged packs cleanly','Trip-free floor, cool chargers, and 8 happy bots ready for Monday!','Tidied cables with cool airflow'],
      m:['Push cords under a fabric mat','Hides them though traps warmth','Warm plugs sit hidden and still bump feet.'],
      b:['Stack chargers tightly inside a box','Skip checking for warmth','Crowded chargers hold heat inside with zero airflow!','Blocked charger airflow'],
      midOk:'Spotless maker bay! A younger helper asks why we leave space between packs.', midBad:'Loose cords still cross the aisle—let us clip them safely off the floor.',
      ma:['Explain batteries like breathing room','Cool tools stay happy and reliable','Kids remember the rule forever!'], mb:['Make green Ready tags for charged bots','Zero surprises Monday morning','Teamwork high-fives!'],
      aft:'Confirm main bench switch and tidy spare nuts into labeled bins.', repP:'Cables still loop across the walking lane.',
      ra:['Route neatly behind desk with clips','Clear safe walkway immediately!'], rb:['Space chargers on open metal tray','Cool airflow and super tidy!'],
      ref:['Why should chargers never be buried under cloth or books?','How does tidy lab prep help the next team?'] },

    // --- ENTREPRENEUR (3) ---
    { id:'entrep-lemonade-plan', career:'entrepreneur', mentor:'Clara', title:'Sunny Lemonade Stand', sub:'Listen to neighbors, price fairly, and waste less fresh fruit', wp:'Neighborhood Corner', scene:'scene-innovation.svg', arch:'kitchen-bakery', color:'#eab308', accent:'#ec4899', res:'budgetCoins', res2:'ideaCards', env:'shopTrust',
      skills:['Listening','Fair Math','Planning'], act:'Ask two family members what makes a snack stand feel welcoming and fair.',
      iss:['no-cups','Ran short on shade and water cups during warm rush'],
      objs:[['price-sign','Simple Clear Menu','Friendly honest pricing',1,{shopTrust:'Clear'}],['budget-pad','Supply Cost Tally','Plan coins smartly',1,{shopTrust:'Balanced'}],['shade-umbrella','Cool Stand Umbrella','Happy guests & team',1,{shopTrust:'Comfy'},['no-cups'],'Stand shaded'],['reusable-jug','Extra Water & Cups','Keep guests refreshed',0,{shopTrust:'Generous'},['no-cups'],'Cups stocked']],
      testBtn:'Preview Stand Plan', testPass:'Honest menu, tidy budget tally, sunny shade umbrella, and extra cups ready!', testFail:'Check the Shade Umbrella and Extra Water Cups before opening the stand.',
      hints:['Count supply costs first so you choose a fair price without losing coins!','Ask neighbors what flavor they love BEFORE squeezing 50 lemons.','A tidy smile and clean table win repeat visitors every time.'],
      f:['Fair plan','Budget & Kindness','Customer discovery, basic unit costs, and resource planning'],
      intro:'Saturday sun shines bright—time to plan our neighborhood lemonade pop-up!', tip:'Great founders solve a real neighbor wish instead of guessing.', resp:'Balance budget, fair prices, clean service, and happy thirsty guests.',
      chall:'We spend nearly all our coins on fancy paper flags before checking cup supply.',
      g:['Buy essentials first + track budget','Save flags for after checking profit','Guests cheer cool mint lemonade and every penny balances!','Prioritized essentials in budget'],
      m:['Spend half on flags and half on cups','Hope afternoon lines stay small','We almost run out right during the sunny rush!'],
      b:['Skip writing down costs at all','Guess prices on the spot','Oops—our lemonade sells for less than lemons cost!','Skipped cost tally completely'],
      midOk:'Happy buzzing stand! A neighbor suggests adding a mild unsweetened option.', midBad:'Shady comfort and cups still run tight—let us adjust neatly right now.',
      ma:['Offer crisp lemon-water splash','Welcomes every neighbor’s taste','Three extra families smile joining!'], mb:['Give cute thank-you doodles on cups','Warm personal touch','Word spreads down the whole block!'],
      aft:'Count coins neatly, clean every drop, and recycle peels.', repP:'We ran low on shade and extra paper cups.',
      ra:['Borrow a patio umbrella & spare cups','Cool joyful stand all afternoon!'], rb:['Add a tidy pitcher refill station','Zero spills and happy guests!'],
      ref:['Why should essential tools come before fancy decorations?','How did listening to neighbors improve your stand?'] },

    { id:'entrep-bookmark-shop', career:'entrepreneur', mentor:'Clara', title:'Handmade Bookmark Stall', sub:'Turn customer feedback into sturdy joyful reading gifts', wp:'School Craft Fair', scene:'scene-innovation.svg', arch:'art-fashion-photo', color:'#a855f7', accent:'#34d399', res:'ideaCards', res2:'budgetCoins', env:'shopTrust',
      skills:['Feedback','Quality','Honesty'], act:'Ask a friend which color or animal they would pick on a handmade bookmark.',
      iss:['curled-edge','Thin paper bookmarks bend inside backpacks'],
      objs:[['thick-card','Sturdy Cardstock Base','Zero bent corners',1,{shopTrust:'Durable'},['curled-edge'],'Material upgraded'],['ribbon-tie','Neatly Knotted Ribbon','Easy page finder',1,{shopTrust:'Polished'}],['sample-poll','Reader Vote Board','Ask before making 30',1,{shopTrust:'Smart'},['curled-edge'],'Tested preferences'],['display-box','Tidy Upright Stand','Easy browsing view',0,{shopTrust:'Welcoming'}]],
      testBtn:'Review Stall Samples', testPass:'Sturdy cardstock, ribbon loops, reader-picked themes, and an inviting upright display!', testFail:'Switch to Sturdy Cardstock Base and check the Reader Vote Board first.',
      hints:['Make 3 tiny test samples and ask friends before making 30!','Sturdy quality earns happy word-of-mouth faster than flashy ads.','Show honest pride in how long each handmade piece takes.'],
      f:['Test 3 first','Quality & Feedback','MVP prototyping, customer polling, and quality assurance'],
      intro:'The School Craft Fair opens tomorrow and our bookmark team has bright ideas!', tip:'Ask first, craft sturdy, and watch smiles sell your table naturally.', resp:'Test themes with readers and craft durable bookmarks people cherish.',
      chall:'Our first thin-paper owl curls up gently after one trip in a backpack.',
      g:['Upgrade to thick cardstock + poll kids','Test folding slightly before sale','Readers cheer picking sturdy starry owls and cheerful ribbons!','Polled readers and upgraded paper'],
      m:['Make 30 thin ones anyway','Tell buyers keep them flat','A few edges bend quickly after the fair.'],
      b:['Guess random colors with zero asking','Skip displaying samples','Shoppers walk past unsure what is inside the box.','Skipped polling and samples'],
      midOk:'What a buzzing craft table! A kid asks for a glowing dinosaur theme next.', midBad:'Bookmarks still feel flimsy—let us reinforce our next batch with sturdy stock.',
      ma:['Sketch a quick custom dinosaur card','Listen eagerly to bright wishes','Customer grins ear to ear!'], mb:['Wrap orders with tiny kind notes','Build lasting trust','Friends tell friends all afternoon!'],
      aft:'Count supplies left over and thank our fair teammates.', repP:'Thin paper samples still curl inside books.',
      ra:['Back them with recycled cereal-box card','Super sturdy and eco-clever!'], rb:['Add a neat protective laminate corner','Lasts through 20 chapter books!'],
      ref:['Why is making 3 samples smarter than making 30 right away?','What handmade product would you share at a craft fair?'] },

    { id:'entrep-toy-swap', career:'entrepreneur', mentor:'Clara', title:'Kindness Toy & Book Swap', sub:'Design a fair ticket exchange so every child takes home joy', wp:'Community Hall', scene:'scene-innovation.svg', arch:'classroom-studio', color:'#14b8a6', accent:'#fbbf24', res:'ideaCards', res2:'budgetCoins', env:'shopTrust',
      skills:['Fairness','Community','Organization'], act:'Pick one gently used book you already loved reading that another kid might enjoy.',
      iss:['unfair-grab','Early birds grabbed every favorite before latecomers arrived'],
      objs:[['swap-tickets','Fair Swap Tickets','One-for-one kindness',1,{shopTrust:'Fair'},['unfair-grab'],'Fair tickets added'],['check-table','Clean Piece Check','Complete tidy items only',1,{shopTrust:'Quality'}],['age-zones','Age-Grouped Tables','Easy browsing for all',1,{shopTrust:'Organized'},['unfair-grab'],'Tables sorted'],['free-corner','Open Welcome Basket','Kids with none still join',0,{shopTrust:'Kind'}]],
      testBtn:'Test Swap Rules', testPass:'Fair tickets, clean checks, clear age tables, and a welcome basket include every child!', testFail:'Add Fair Swap Tickets and Age-Grouped Tables so late arrivals smile too.',
      hints:['A great community idea leaves NOBODY out—add a small welcome basket!','Fair one-for-one tickets stop rushed grabbing right at the door.','Check items are clean and complete before putting them on display.'],
      f:['Fair tickets','Cleanliness & Inclusion','Social entrepreneurship, equitable rules, and logistics'],
      intro:'Neighbors asked us to organize a free Book & Toy Swap at the Community Hall!', tip:'A thoughtful rule makes events calmer, fairer, and ten times happier.', resp:'Design fair tickets, age tables, and an inclusive corner for every family.',
      chall:'Two eager groups arrive early and ask to scoop up whole stacks at once.',
      g:['Use fair tickets + keep a welcome basket','Group neatly by age on tables','Every single child—early or late—skips home hugging a treasure!','Added fair ticket exchange'],
      m:['Let early birds take three extra','Hope extra donations show up later','Later families find nearly empty tables.'],
      b:['Open doors with no swap plan','Skip checking if puzzles have pieces','Guests rush and miss pieces inside boxes.','Skipped swap structure'],
      midOk:'What a joyful hall! A shy sibling forgot a book to swap.', midBad:'Tables look uneven—let us set up fair tickets and group shelves cleanly.',
      ma:['Welcome them warmly to the open basket','Nobody leaves empty-handed','Biggest grin of the whole afternoon!'], mb:['Pair kids gently to trade recommendations','Share stories behind favorite books','New friendships bloom instantly!'],
      aft:'Donate leftover treasures neatly to the local reading center.', repP:'Early rush left some later kids without choices.',
      ra:['Hold half the goodies for a wave-two refresh','Fresh smiles all afternoon!'], rb:['Set simple 2-ticket limit per visitor','Fair, calm, and joyful!'],
      ref:['How do simple fair rules make community events kinder?','Why was adding an open welcome basket so meaningful?'] },

    // --- GAME DEVELOPER (3) ---
    { id:'gamedev-fair-level', career:'game-developer', mentor:'Noah', title:'Playtest Jump Level', sub:'Balance platform gaps so players feel proud instead of stuck', wp:'Indies Play Lab', scene:'scene-innovation.svg', arch:'tech-lab', color:'#8b5cf6', accent:'#fbbf24', res:'playtests', res2:'sketchCards', env:'gameFun',
      skills:['Empathy','Balancing','Testing'], act:'Draw a simple 3-step treasure map on paper where the first jump is easy and the last is a fun surprise.',
      iss:['impossible-gap','Jump 2 sits wider than the hero can actually leap'],
      objs:[['easy-ramp','Gentle First Step','Learn safely by doing',1,{gameFun:'Welcoming'}],['gap-fix','Balanced Jump Spacing','Fair reachable challenge',1,{gameFun:'Fair'},['impossible-gap'],'Jump fixed'],['check-flag','Mid-Level Rest Flag','Retry without frustration',1,{gameFun:'Kind'},['impossible-gap'],'Checkpoint added'],['hint-glow','Subtle Sparkle Cue','Show the way visually',0,{gameFun:'Clear'}]],
      testBtn:'Run Kid Playtest', testPass:'Easy start, fair leaps, cozy rest flag, and sparkling cues—players cheer “One more try!”', testFail:'Fix Balanced Jump Spacing and add the Mid-Level Rest Flag so nobody gets stuck.',
      hints:['Watch playtesters quietly without telling them where to go—their confusion is gold!','Put a checkpoint flag right before tricky jumps to keep smiles high.','Teach new moves in a safe easy spot BEFORE adding speed.'],
      f:['Fair jumps','Checkpoints & Cues','Level design difficulty curve, affordances, and playtesting'],
      intro:'Today kids playtest level 1 of our cozy Cloud-Hopper platform game!', tip:'A great game challenges brains while always cheering players onward.', resp:'Watch playtesters carefully and tune jumps, cues, and rest flags.',
      chall:'Four players laugh on jump 1, then fall softly on jump 2 every single time!',
      g:['Pull jump 2 closer + add checkpoint','Watch quietly to confirm smiles','Woohoo! All four cheer leaping right across on try two!','Balanced jump and checkpoint'],
      m:['Tell players just hold jump longer','Leave the wide gap as is','New kids still get stuck without you beside them.'],
      b:['Make the gap even wider for pros','Skip the checkpoint flag','Players sigh and stop playing before the fun castle!','Left unfair gap unchanged'],
      midOk:'Giggles and cheering! One player asks if there is a secret sunny flower.', midBad:'Jump 2 still traps players—let us nudge it closer and add a rest flag.',
      ma:['Hide a cheerful optional sparkle berry','Rewards curious explorers safely','Kids jump happily finding secrets!'], mb:['Add a warm victory drum sound','Celebrates finishing the stage','High-fives erupt in the lab!'],
      aft:'Save our tuned level chart cleanly for the art team.', repP:'Players still miss jump 2 repeatedly.',
      ra:['Shorten the gap by two smooth tiles','Perfect joyful rhythm immediately!'], rb:['Drop a friendly bouncy cloud midway','Even funnier and totally fair!'],
      ref:['Why should game makers watch players instead of giving hints?','How do rest flags keep hard levels fun?'] },

    { id:'gamedev-kind-controls', career:'game-developer', mentor:'Noah', title:'Easy Controls & Calm Pause', sub:'Make buttons roomy, clear, and easy for every player hand', wp:'Cozy Game Desk', scene:'scene-innovation.svg', arch:'tech-lab', color:'#0ea5e9', accent:'#ec4899', res:'playtests', res2:'sketchCards', env:'gameFun',
      skills:['Accessibility','Design','Listening'], act:'Sketch 3 big friendly game icons (Play, Pause, Sound) with zero words needed.',
      iss:['tiny-buttons','Small crowded buttons cause accidental taps'],
      objs:[['big-icons','Roomy Clear Buttons','Zero thumb mix-ups',1,{gameFun:'Easy'},['tiny-buttons'],'Buttons enlarged'],['pause-key','Calm Pause Button','Take breaks anytime',1,{gameFun:'Respectful'}],['sound-toggle','Gentle Mute Switch','Play quiet or loud',1,{gameFun:'Flexible'}],['color-shapes','Shape + Color Match','Clear for colorblind eyes',0,{gameFun:'Inclusive'},['tiny-buttons'],'Shapes added']],
      testBtn:'Test Control Screen', testPass:'Roomy clear buttons, instant pause, mute toggle, and distinct shapes for every eye!', testFail:'Enable Roomy Clear Buttons and Shape + Color Match so taps stay spot-on.',
      hints:['Pair distinct shapes (star, circle, triangle) with colors so everyone matches effortlessly!','A calm pause button respects dinner time and quiet breaks.','Spaced buttons prevent oops-taps on small tablets.'],
      f:['Big buttons','Shapes & Calm Pause','UI ergonomics, colorblind accessibility, and player wellbeing'],
      intro:'Our matching puzzle is almost done—let us polish its buttons for small hands!', tip:'If a button needs guessing, make it bigger, clearer, and spaced nicely.', resp:'Upgrade icon sizes, add shape pairs, and include calm pause/mute controls.',
      chall:'Two tiny corner buttons sit right next to each other causing oops resets.',
      g:['Enlarge and separate buttons cleanly','Pair shapes alongside bright colors','Zero oops taps! Every player navigates confidently solo!','Enlarged controls with shapes'],
      m:['Keep tiny buttons, add tiny labels','Still tough on smaller screens','Thumbs keep tapping the neighbor icon.'],
      b:['Use red vs. green circles only','Skip the Pause button','Colorblind players struggle matching gems smoothly!','Skipped shape and pause cues'],
      midOk:'What a silky polished game! A parent loves the instant quiet mute icon.', midBad:'Corner buttons still crowd closely—time to space them out clearly.',
      ma:['Add a soft button-click bounce','Tactile joyful feedback','Kids giggle testing every switch!'], mb:['Test with both mouse and touch','Smooth on tablets and laptops','Great polish across devices!'],
      aft:'Record our clean icon guide for the whole studio.', repP:'Players still accidentally hit Reset instead of Pause.',
      ra:['Move Reset behind a friendly confirm prompt','Zero accidental lost puzzles!'], rb:['Space Pause boldly with a distinct square','Easy one-tap calm breaks!'],
      ref:['Why does pairing shapes with colors help more players?','Why should every game include an easy Pause button?'] },

    { id:'gamedev-story-world', career:'game-developer', mentor:'Noah', title:'Cozy Village Side-Quest', sub:'Craft a memorable character moment with zero violence', wp:'Story Board Wall', scene:'scene-innovation.svg', arch:'tech-lab', color:'#10b981', accent:'#a855f7', res:'sketchCards', res2:'playtests', env:'gameFun',
      skills:['Storytelling','Creativity','Tone'], act:'Invent a kind 1-sentence quest for a friendly fox delivering lost muffins in a rainy woods.',
      iss:['confusing-goal','Players wander unsure which villager needs the parcel'],
      objs:[['quest-map','Clear Cozy Signpost','Show warm direction',1,{gameFun:'Guided'},['confusing-goal'],'Goal clarified'],['kind-dialog','Short Snappy Lines','Fun easy reading',1,{gameFun:'Lively'}],['reward-hat','Silly Thank-You Hat','Joyful non-violent prize',1,{gameFun:'Cheerful'}],['journal-pin','Mini Quest Note','Track where you left off',0,{gameFun:'Clear'},['confusing-goal'],'Notes added']],
      testBtn:'Walk Through Quest', testPass:'Clear friendly signposts, snappy dialogue, silly hat reward, and cozy memories!', testFail:'Place the Clear Cozy Signpost and Mini Quest Note so players know where to help.',
      hints:['Short cheerful 1-2 line bubbles keep players smiling and reading eagerly!','Signposts, glowing windows, and friendly waves guide without bossy arrows.','Funny hats and town celebrations make unforgettable rewards!'],
      f:['Clear goal','Short Lines & Joy','Narrative clarity, pacing, and wholesome game rewards'],
      intro:'Time to write a heartwarming village side-quest about finding a lost kite!', tip:'Show personality in tiny touches—one funny joke beats a whole page of text.', resp:'Make the quest goal obvious, dialogue breezy, and reward joyful.',
      chall:'Our baker speaks ten huge paragraphs, and players forget where the kite flew!',
      g:['Trim into 2 witty lines + signpost','Reward players with a tiny kite pin','Players grin reading every word and sprint straight to help!','Tightened story and signpost'],
      m:['Keep long speech + highlight one word','Still feels slow to read aloud','Younger kids skip past half the charm.'],
      b:['Remove hints completely','Drop players with zero clue','Testers wander in circles feeling lost.','Removed clear visual cues'],
      midOk:'What a cozy story world! Testers adore showing off their tiny kite pin.', midBad:'Players still wonder where to go next—let us add a bright wooden signpost.',
      ma:['Add a fluttering ribbon trail','Subtle magical environmental clue','Pure delight discovering the tree!'], mb:['Make villagers wave warmly after','World feels alive and grateful','Players smile walking through town!'],
      aft:'Pin finished story cards neatly beside the level map.', repP:'Explorers still miss which lane hides the kite.',
      ra:['Point a cheerful wind-vane toward the hill','Crystal clear and super cute!'], rb:['Add a tidy quest-note icon in corner','Zero wandering lost!'],
      ref:['How does shortening text actually make stories MORE fun?','What kind reward would you put in a cozy game?'] },

    // --- AEROSPACE ENGINEER (3) ---
    { id:'aero-glider-wings', career:'aerospace-engineer', mentor:'Elena', title:'Paper Glider Stability', sub:'Balance nose weight and wing symmetry for smooth gentle glides', wp:'Flight Test Hangar', scene:'scene-space-station.svg', arch:'space-aero', color:'#0284c7', accent:'#fbbf24', res:'blueprintSheets', res2:'testModels', env:'flightTrim',
      skills:['Symmetry','Testing','Physics'], act:'Fold a quick paper glider and notice if folding tiny upturned wingtips keeps it steadier.',
      iss:['nose-flip','Light nose loops upward then drops gently backward'],
      objs:[['sym-wings','Symmetric Wing Folds','Equal left & right lift',1,{flightTrim:'Balanced'}],['nose-clip','Tiny Nose Paperclip','Steady forward glide',1,{flightTrim:'Steady'},['nose-flip'],'Balance fixed'],['wing-tips','Subtle Winglet Flaps','Stop sideways wobble',1,{flightTrim:'Straight'},['nose-flip'],'Wobble tamed'],['wind-strip','Safe Indoor Glide Lane','Clear open test path',0,{flightTrim:'Tested'}]],
      testBtn:'Test Glider Flight', testPass:'Even wings, steady nose balance, and calm winglets glide gracefully across the room!', testFail:'Add the Tiny Nose Paperclip and Subtle Winglet Flaps to smooth out the loop.',
      hints:['Left and right wings should mirror each other cleanly!','A tiny nose weight often fixes a glider that tilts straight up and stalls.','Always throw gently into an open safe lane away from faces.'],
      f:['Even wings','Nose Balance & Test','Aerodynamic stability, center of mass, and controlled trials'],
      intro:'Today in the hangar we tune lightweight foam gliders for the longest smooth glide!', tip:'Change one small fold at a time so you learn exactly what made it fly farther.', resp:'Balance wings and nose mass for a graceful, straight, repeatable flight.',
      chall:'Our first glider climbs steeply up, pauses midair, and dips nose-first!',
      g:['Add one tiny paperclip on the nose','Test gently three times in a row','Whoa—long, level, silky glide right to the far floor cone!','Balanced nose mass smoothly'],
      m:['Throw twice as hard','Keep nose super light','It zooms higher then still flips upward.'],
      b:['Bend one wing way higher','Skip checking symmetry','The glider spins in a tight sideways circle!','Built uneven wings'],
      midOk:'Silky hangar glide! Students marvel at tiny upturned wingtips.', midBad:'Our glider still pitches up—time to balance the nose cleanly.',
      ma:['Compare distances on a floor chart','Real data wins every debate','Kids cheer spotting the trend!'], mb:['Sketch our winning fold template','Easy blueprint for classmates','Proud science posters!'],
      aft:'Store our foam models flat on the rack so wings never warp.', repP:'Glider still loops upward and stalls.',
      ra:['Add a gentle nose balance clip','Smooth graceful straight glide!'], rb:['Slightly trim rear elevator flat','Steady calm air path!'],
      ref:['Why does testing one change at a time matter in flight design?','How does nose balance stop stalling?'] },

    { id:'aero-parachute-drop', career:'aerospace-engineer', mentor:'Elena', title:'Gentle Landing Parachute', sub:'Slow a pretend rover egg-capsule gently to a soft cushion touch', wp:'Drop-Test Atrium', scene:'scene-space-station.svg', arch:'space-aero', color:'#6366f1', accent:'#34d399', res:'testModels', res2:'blueprintSheets', env:'flightTrim',
      skills:['Drag Thinking','Precision','Teamwork'], act:'Drop a flat tissue vs. a crumpled tissue side-by-side to feel air drag gently slow it.',
      iss:['sway-drop','Solid chute traps air sideways and swings like a pendulum'],
      objs:[['vent-hole','Small Center Air Vent','Stops wild swinging',1,{flightTrim:'Steady'},['sway-drop'],'Sway reduced'],['even-strings','Equal-Length Cords','Level flat canopy',1,{flightTrim:'Level'},['sway-drop'],'Strings matched'],['soft-cradle','Foam Capsule Cushion','Protects payload inside',1,{flightTrim:'Safe'}],['clear-zone','Marked Drop Mat','Clear watchers safely',0,{flightTrim:'Clear'}]],
      testBtn:'Test Capsule Drop', testPass:'Tiny vent keeps it level, equal cords hold steady, and foam lands the egg softly!', testFail:'Add the Small Center Air Vent and Equal-Length Cords to stop sideways swinging.',
      hints:['A tiny center hole lets trapped air escape calmly—stopping wild swings!','Match all four string lengths so the canopy catches air evenly.','Cushion payloads gently as a backup safety layer.'],
      f:['Equal cords','Air Vent & Cushion','Aerodynamic drag, symmetric rigging, and safe landing'],
      intro:'Time to test our mini landing parachute designed for a pretend science capsule!', tip:'Even strings and a tiny top vent turn bumpy drops into floating feathers.', resp:'Rig a calm, level parachute that lands our pretend payload safely.',
      chall:'Our solid round chute rocks wildly back and forth on the way down.',
      g:['Snip a tiny center vent + match strings','Drop safely onto our marked mat','Floats straight down like a dandelion seed—100% gentle touch!','Added vent and matched cords'],
      m:['Make cords thicker on one side','Skip the center air vent','Canopy still tilts sideways near the floor.'],
      b:['Use a heavy small plastic bag','Ignore soft capsule padding','Drops way too fast onto the mat!','Used small heavy chute'],
      midOk:'Textbook soft landing! The crowd erupts in amazed applause.', midBad:'That canopy still swings sideways—let us add a small center vent.',
      ma:['Measure fall time carefully','Slower steady descent confirmed','Everyone logs proud numbers!'], mb:['Sketch our capsule diagram neatly','Teach next year’s junior crew','Inspiring engineering notes!'],
      aft:'Untangle cords carefully and coil chutes flat inside their bag.', repP:'Our parachute still swings side-to-side during descent.',
      ra:['Trim a tiny balanced center vent','Straight calm feather drop!'], rb:['Re-knot four strings to identical length','Perfect flat canopy!'],
      ref:['Why does a tiny hole actually make a parachute STEADIER?','How did padding backup the parachute’s job?'] },

    { id:'aero-solar-probe', career:'aerospace-engineer', mentor:'Elena', title:'Sunny Orbit Satellite', sub:'Pack fragile solar wings neat and light for a rocket ride', wp:'Clean Assembly Bay', scene:'scene-space-station.svg', arch:'space-aero', color:'#0ea5e9', accent:'#a855f7', res:'blueprintSheets', res2:'testModels', env:'flightTrim',
      skills:['Weight Thinking','Cleanliness','Planning'], act:'Pack a tiny snack box carefully so fragile crackers stay tucked without wasting space.',
      iss:['loose-wing','One folding wing model wiggles during gentle shake test'],
      objs:[['fold-hinge','Smooth Folding Hinges','Pack small, open wide',1,{flightTrim:'Compact'}],['latch-pin','Secure Launch Latch','Zero wiggle during launch',1,{flightTrim:'Locked'},['loose-wing'],'Hinge locked'],['foil-wrap','Shiny Thermal Shield','Protect against space cold',1,{flightTrim:'Shielded'}],['light-frame','Hollow Light Truss','Save rocket launch mass',0,{flightTrim:'Light'},['loose-wing'],'Mass balanced']],
      testBtn:'Run Shake & Unfold Test', testPass:'Compact, feather-light, locked tight for shake, and opens wide toward the sun!', testFail:'Secure the Launch Latch and Hollow Light Truss so wings stay snug during lift.',
      hints:['Rockets love lightweight clever packages that unfold big in space!','A tiny sturdy latch stops wings rattling before orbit.','Clean dust-free rooms protect delicate shiny solar panels.'],
      f:['Snug fold','Light & Locked','Packaging mass, deployment latches, and cleanroom habits'],
      intro:'Our classroom’s pretend weather satellite needs to fit snugly inside a slim tube!', tip:'Every extra gram counts—fold smart, lock secure, keep it light.', resp:'Balance light frames, thermal foil, and crisp unfolding hinges.',
      chall:'During a gentle cardboard shake test, one solar wing pops open early!',
      g:['Add launch latch + keep truss light','Test shake then smooth unfold','Rock solid on shake, unfolds wide like butterfly wings on cue!','Secured launch latch cleanly'],
      m:['Tape wings heavily with thick glue','Makes unfolding slow later','Extra mass weighs down our pretend rocket!'],
      b:['Skip testing the shake completely','Leave hinges unlocked','Wings rattle straight against the tube walls!','Skipped shake verification'],
      midOk:'Mission-ready sparkle! Kids cheer unfolding both golden wings smoothly.', midBad:'A wing still pops early—let us snap on a proper release latch.',
      ma:['Check shiny foil reflects glare evenly','Protects instruments in orbit','Awesome space science moment!'], mb:['Write clean step-by-step unfold cards','Clear checklist for mission control','Ready for lift-off!'],
      aft:'Place our model cleanly under its dust cover for tomorrow’s show.', repP:'Wings still rattle open during gentle shaking.',
      ra:['Snap twin locking pins along the fold','Stays rock solid until cue!'], rb:['Balance both wing masses evenly','Zero sideways wobble!'],
      ref:['Why must satellites fold small before unfolding big in space?','How does clean dust-free prep protect solar panels?'] },

    // --- RENEWABLE ENERGY ENGINEER (3) ---
    { id:'energy-solar-roof', career:'renewable-energy-engineer', mentor:'Yusuf', title:'Sunny School Roof Array', sub:'Angle solar panels toward bright clear skies away from tree shade', wp:'Green Energy Lab', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#eab308', accent:'#16a34a', res:'panelPlans', res2:'meterLogs', env:'powerGrid',
      skills:['Observation','Math Thinking','Stewardship'], act:'Notice which side of your home gets the longest warm sunshine during the day.',
      iss:['tree-shadow','One tall oak casts shade across half the solar row'],
      objs:[['sun-map','Daily Shade Tracker','Spot longest sun hours',1,{powerGrid:'Sunny'},['tree-shadow'],'Shade avoided'],['tilt-rack','Smart Panel Angle','Catch sunlight cleanly',1,{powerGrid:'Angled'},['tree-shadow'],'Angle tuned'],['clean-brush','Soft Dust Brush','Keep glass sparkling',1,{powerGrid:'Bright'}],['display-meter','Lobby Sun Screen','Share energy wins!',0,{powerGrid:'Inspiring'}]],
      testBtn:'Check Sun Harvest', testPass:'Zero shade, crisp tilt angle, clean glass, and a smiling school lobby energy chart!', testFail:'Check the Daily Shade Tracker and Smart Panel Angle to keep panels out of shadow.',
      hints:['Even one tiny shadow across a corner can dim a solar panel’s output!','Tilting panels gently catches sunlight across more seasons.','Show students how much sunny power their roof makes right in the hallway!'],
      f:['Avoid shade','Angle & Clean Glass','Solar siting, shading loss, and public energy literacy'],
      intro:'Oak School wants clean roof panels powering their cheerful library lights!', tip:'Track shadows first—sunlight hours are free magic waiting to be caught.', resp:'Position clean angled panels in full sun without trimming healthy shade trees.',
      chall:'Our south-east corner looks handy, yet a healthy oak shades it every afternoon.',
      g:['Shift array to bright sunny roof zone','Keep the shade tree safe & happy','Full clean sunshine AND a cool leafy playground tree below!','Placed array in unshaded sun'],
      m:['Cut branches off the shade tree','Lose cool playground shade','Better light yet hotter benches for recess!'],
      b:['Install right inside the oak shadow','Skip reading daily shadow logs','Half the panels nap quietly every afternoon!','Ignored afternoon shadow'],
      midOk:'Shining green energy! Students cheer watching the lobby meter climb.', midBad:'Afternoon shade still dims row two—let us shift it gently to clear sun.',
      ma:['Build a bright kid-friendly counter','“Today powered 400 reading lamps!”','Whole school beams with pride!'], mb:['Schedule gentle rain-and-brush checks','Clean glass captures maximum rays','Smart long-term care!'],
      aft:'Record our clean blueprint and check roof safety latches.', repP:'Afternoon tree shade still dims half the panels.',
      ra:['Move row two onto the bright west bay','Clean full harvest all afternoon!'], rb:['Group panels on unshaded smart wiring','Keep power steady even in dappled sun!'],
      ref:['How can we add solar energy AND protect shade trees?','Why does checking shadows at different hours help?'] },

    { id:'energy-wind-hill', career:'renewable-energy-engineer', mentor:'Yusuf', title:'Breezy Ridge Wind Map', sub:'Place quiet turbines where steady breezes blow away from bird paths', wp:'Meadow Wind Office', scene:'scene-nature.svg', arch:'nature-garden-ocean', color:'#0ea5e9', accent:'#34d399', res:'panelPlans', res2:'meterLogs', env:'powerGrid',
      skills:['Mapping','Wildlife Care','Teamwork'], act:'Hold a light ribbon outside gently to notice which way the breeze flows best.',
      iss:['bird-corridor','Planned spot sits right along a migrating songbird lane'],
      objs:[['wind-sock','Steady Breeze Logger','Find smooth clean wind',1,{powerGrid:'Breezy'}],['bird-map','Songbird Flight Map','Protect winged neighbors',1,{powerGrid:'Safe'},['bird-corridor'],'Birds protected'],['quiet-spacing','Quiet Home Distance','Respect town neighbors',1,{powerGrid:'Peaceful'}],['steady-base','Firm Wind Tower Base','Safe solid footing',0,{powerGrid:'Solid'},['bird-corridor'],'Site shifted safely']],
      testBtn:'Review Wind Plan', testPass:'Steady clean wind, open songbird lane, peaceful home spacing, and rock-solid footings!', testFail:'Check the Songbird Flight Map so turbines share the sky kindly with wildlife.',
      hints:['Clean energy protects nature best when we map bird paths BEFORE building!','Open smooth ridges carry steadier breezes than gusty tree pockets.','Listen warmly to nearby farms and neighbors when spacing towers.'],
      f:['Safe sky','Wind & Birds','Clean energy siting, wildlife corridors, and community consent'],
      intro:'Neighbors asked us to place two clean wind turbines on Sunny Ridge!', tip:'Good engineers listen to BOTH wind charts and wildlife maps.', resp:'Choose a breezy, peaceful spot far from bird corridors and cozy homes.',
      chall:'Our windiest dot on the map overlaps right with the seasonal songbird flyway.',
      g:['Shift towers to the breezy clear ridge','Confirm steady wind + happy birds','Clean power spins smoothly AND songbirds glide freely by!','Protected songbird corridor'],
      m:['Keep towers near the lane with paint','Skip checking extra ridge spots','Still adds unnecessary risk during spring migration.'],
      b:['Build before consulting wildlife maps','Ignore neighbor noise distance','Community loses trust in clean energy projects!','Skipped wildlife and neighbor maps'],
      midOk:'What a harmony-filled ridge! Local kids draw turbine-and-bird posters.', midBad:'Our pin still sits near the flyway—let us shift cleanly to open wind.',
      ma:['Add friendly viewing trail sign','Teach how wind spins generators','Families bike up smiling!'], mb:['Pair wind with roof solar plans','Steady sunny + breezy combo','Super smart energy mix!'],
      aft:'Deliver our respectful ridge map to the town green council.', repP:'Planned tower still crowds the bird corridor.',
      ra:['Move slightly east onto open clear ridge','Steady breeze and safe migration!'], rb:['Add smart slow-down pause sensors','Extra care during peak flock days!'],
      ref:['How do clean wind AND wildlife protection work together?','Why should engineers listen to local neighbors?'] },

    { id:'energy-battery-bank', career:'renewable-energy-engineer', mentor:'Yusuf', title:'Rainy-Day Energy Storage', sub:'Save sunny afternoon power safely to light evening town paths', wp:'Community Microgrid Room', scene:'scene-nature.svg', arch:'tech-lab', color:'#10b981', accent:'#f59e0b', res:'meterLogs', res2:'panelPlans', env:'powerGrid',
      skills:['Balancing','Saving','Systems'], act:'Notice one easy habit at home—like turning off lights in empty rooms—that stretches energy further.',
      iss:['empty-night','All solar power spent early leaves dusk lamps dim'],
      objs:[['storage-pack','Safe Solar Battery','Save extra afternoon sun',1,{powerGrid:'Stored'},['empty-night'],'Power saved'],['led-bulbs','Low-Energy LED Lamps','Bright glow, tiny draw',1,{powerGrid:'Efficient'},['empty-night'],'Energy stretched'],['shade-vent','Cool Battery Vent','Keep packs happy & cool',1,{powerGrid:'Safe'}],['save-sign','Turn-Off Reminder','Celebrate smart saving',0,{powerGrid:'Wise'}]],
      testBtn:'Test Evening Lamps', testPass:'Charged reserve battery, cozy low-energy LEDs, cool vents—every evening path glows!', testFail:'Install the Safe Solar Battery and Low-Energy LED Lamps to stretch sunset power.',
      hints:['Saving energy first means we need smaller batteries to light the whole park!','Storing sunny afternoon extra power keeps twilight walks sparkling.','Always vent energy cabinets cleanly so they stay cool and steady.'],
      f:['Save & store','LEDs & Cool Vents','Energy efficiency, load balancing, and thermal safety'],
      intro:'Our park lights run on pure sunshine—now let us keep them glowing after sunset!', tip:'Use less first, store smart second, stay cool always.', resp:'Balance efficient LED lamps with a cool ventilated sunset storage pack.',
      chall:'Old warm park bulbs drain our entire sunny day’s savings before bedtime.',
      g:['Swap to LEDs + add cool reserve pack','Test full dusk-to-dawn schedule','Sparkling golden walkways all evening—zero grid strain!','Combined LEDs with storage'],
      m:['Buy bigger battery only','Keep wasteful old warm bulbs','Costs double while still wasting precious power.'],
      b:['Seal battery inside a hot tight box','Skip testing after sunset','Overheated packs switch off right at dusk!','Blocked cooling vents'],
      midOk:'What a gleaming smart park! Neighbors admire the cool moonlit trail.', midBad:'Bulbs still drain reserve power too fast—time to swap in crisp LEDs.',
      ma:['Add gentle motion-dim path glow','Bright when walkers pass, calm when quiet','Energy lasts twice as long!'], mb:['Post fun energy-saving stickers','Kids copy smart habits home','Whole block shines brighter!'],
      aft:'Log our clean charge graph and verify cabinet doors latch safely.', repP:'Park lamps dim out before evening walks finish.',
      ra:['Upgrade bulbs to crisp low-draw LEDs','Instant bright glow all night!'], rb:['Open cool side vents on reserve box','Safe steady power delivery!'],
      ref:['Why is wasting less power smarter than just buying bigger batteries?','How can solar energy help after the sun goes down?'] },

    // --- FORENSIC SCIENTIST (3) ---
    { id:'forensic-cookie-mystery', career:'forensic-scientist', mentor:'Nadia K.', title:'Missing Trophy Cookie Case', sub:'Match playful crumbs, paint smudges, and notes without jumping to conclusions', wp:'Junior Evidence Lab', scene:'scene-science-lab.svg', arch:'science-discovery', color:'#6366f1', accent:'#38bdf8', res:'clueTags', res2:'magnifiers', env:'caseClarity',
      skills:['Evidence First','Fairness','Observation'], act:'Look at a shoe sole pattern on paper or snow and notice how unique treads tell clues.',
      iss:['rushed-blame','Someone guessed who took the cookie before checking clues'],
      objs:[['mag-lens','Clean Magnifier','Spot tiny oat crumbs',1,{caseClarity:'Clear'}],['clue-bag','Labeled Clue Envelopes','Keep samples clean',1,{caseClarity:'Sorted'},['rushed-blame'],'Clues organized'],['time-line','Polite Event Timeline','Check who visited when',1,{caseClarity:'Fair'},['rushed-blame'],'Timeline built'],['note-pad','Fact vs. Guess Chart','Separate truth from rumor',0,{caseClarity:'Honest'}]],
      testBtn:'Review Evidence Board', testPass:'Clean labeled crumbs, clear timeline, and facts checked—turns out the puppy nudged the tray!', testFail:'Check the Labeled Clue Envelopes and Polite Event Timeline before deciding.',
      hints:['Real scientists NEVER blame someone just because they walked nearby!','Write down facts separately from guesses.','Tiny low crumbs often tell a funny surprising story—like a hungry mascot!'],
      f:['Facts first','Timeline & Clean Clues','Evidence preservation, bias avoidance, and logical deduction'],
      intro:'Funny mystery in the breakroom—our giant blue-ribbon cookie vanished off the low table!', tip:'Clues tell the truth when we stay patient, fair, and organized.', resp:'Collect neat sample tags and map a fair timeline before guessing.',
      chall:'Two teammates immediately point at the baker just because they have flour on their apron.',
      g:['Log facts calmly + check crumb height','Follow the tiny paw-height trail','Case solved laughing! Barnaby the visiting puppy nudged the plate!','Followed fair clues to truth'],
      m:['Keep blaming flour lightly','Skip writing the timeline','We almost missed the funny trail right under the table!'],
      b:['Mix all crumbs in one bag','Guess loudly in front of everyone','Contaminated clues hide who actually moved the plate!','Blamed before checking facts'],
      midOk:'What a fair, brilliant solve! Everyone cheers zero unfair blame.', midBad:'Our guess still lacks proof—let us organize labeled clues and check timing.',
      ma:['Show why low crumbs ruled out tall reach','Pure awesome logical deduction','Whole lab applauds!'], mb:['Move treat trays higher next visit','Simple friendly prevention','Barnaby gets a safe dog biscuit!'],
      aft:'Seal our clean evidence folder and write a cheerful case summary.', repP:'Teammates still argue over guesses with no timeline.',
      ra:['Build a neat minute-by-minute board','Facts sparkle clearly right away!'], rb:['Inspect crumb heights with magnifier','Puppy clue jumps right out!'],
      ref:['Why should scientists check ALL clues before blaming anyone?','What is the difference between a fact and a guess?'] },

    { id:'forensic-ink-match', career:'forensic-scientist', mentor:'Nadia K.', title:'Mysterious Thank-You Note', sub:'Match paper texture and colored ink patterns to thank our secret artist', wp:'Discovery Lab Bench', scene:'scene-science-lab.svg', arch:'science-discovery', color:'#a855f7', accent:'#34d399', res:'clueTags', res2:'magnifiers', env:'caseClarity',
      skills:['Comparison','Precision','Curiosity'], act:'Draw a tiny dot with two different black markers on coffee filter paper and dab water nearby (with a grown-up) to watch colors separate!',
      iss:['smudged-note','Two markers look black, yet hide different color streaks'],
      objs:[['paper-test','Color-Split Test Strip','Compare marker inks',1,{caseClarity:'Matched'},['smudged-note'],'Inks compared'],['control-card','Known Sample Card','Compare against originals',1,{caseClarity:'Verified'},['smudged-note'],'Control matched'],['clean-tweezers','Clean Sample Tweezers','Keep cards smudge-free',1,{caseClarity:'Neat'}],['light-table','Bright Check Lamp','Inspect paper grain clearly',0,{caseClarity:'Sharp'}]],
      testBtn:'Compare Ink Strips', testPass:'Clean tweezers, known marker samples, and bright lamp reveal the smiling secret artist!', testFail:'Use the Color-Split Test Strip and Known Sample Card to compare fairly.',
      hints:['Always test a known sample side-by-side—a control makes science fair!','Even identical-looking black markers often hide secret blues or purples.','Handle paper by its edges so smudges never spoil clues.'],
      f:['Control test','Compare & Clean Hands','Chromatography basics, controlled comparison, and chain of care'],
      intro:'Someone left a sweet painted Thank-You card on the library desk—let us find out who to thank!', tip:'Compare unknowns against a clean known sample every single time.', resp:'Use gentle harmless marker comparison to match our mystery artist kindly.',
      chall:'Two club black markers look identical to bare eyes on white paper.',
      g:['Run side-by-side known sample strips','Match clean color trails calmly','Aha! The blue-edged trail matches Ms. Hannah’s classroom marker!','Compared clean control strips'],
      m:['Pick the darkest-looking marker','Skip comparing known samples','Guesswork might thank the wrong room!'],
      b:['Drip water straight onto the original card','Ignore keeping a clean record','Oops—the pretty thank-you doodle smears slightly!','Tested directly on original'],
      midOk:'Spot-on joyful science! Kids cheer delivering a thank-you flower.', midBad:'Markers still look alike—time to test clean strips beside known controls.',
      ma:['Explain how hidden pigments separate','Awesome kid-safe chemistry','Wide amazed smiles fill the lab!'], mb:['Keep the original card crisp in a sleeve','Respectful clue care','Pro lab habits!'],
      aft:'Record our clean comparison photo and tidy droppers dry.', repP:'We tested without matching against a known marker.',
      ra:['Run all 3 club pens side-by-side','Instant crystal-clear match!'], rb:['Inspect paper texture softly under lamp','Matched fiber pattern cleanly!'],
      ref:['Why do scientists never test directly on the ONLY copy of a clue?','How did a control sample make your match trustworthy?'] },

    { id:'forensic-garden-print', career:'forensic-scientist', mentor:'Nadia K.', title:'Lost Ribbon Trail Mystery', sub:'Follow muddy shoe-tread clues gently to return the fair’s missing mascot pin', wp:'Courtyard Lab Table', scene:'scene-science-lab.svg', arch:'science-discovery', color:'#14b8a6', accent:'#fbbf24', res:'magnifiers', res2:'clueTags', env:'caseClarity',
      skills:['Measurement','Pattern Spotting','Teamwork'], act:'Compare the length of two family shoes with a ruler and sketch their tread shapes.',
      iss:['mixed-prints','Several helpers walked across the same flower bed'],
      objs:[['scale-ruler','Photo Scale Ruler','Measure exact print size',1,{caseClarity:'Measured'},['mixed-prints'],'Sizes logged'],['tread-sketch','Tread Pattern Chart','Match zigzag vs. waves',1,{caseClarity:'Matched'},['mixed-prints'],'Patterns sorted'],['map-pins','Courtyard Grid Map','Mark where clues sat',1,{caseClarity:'Mapped'}],['clean-tag','Photo Number Flags','Never disturb prints',0,{caseClarity:'Documented'}]],
      testBtn:'Check Clue Map', testPass:'Exact scale ruler, neat tread chart, and numbered photos lead straight to the missing pin!', testFail:'Place the Photo Scale Ruler and Tread Pattern Chart to measure prints accurately.',
      hints:['Always put a ruler beside a clue photo so you remember its real size!','Number every print before walking nearby so shoes never smudge them.','Notice how zigzags, waves, and smooth boots tell totally different paths.'],
      f:['Use a ruler','Number & Match','Scale documentation, pattern classification, and spatial mapping'],
      intro:'The shiny Science Fair mascot pin slipped off near the sunny garden bed!', tip:'Measure first, photograph second, walk neatly around third.', resp:'Map harmless muddy boot prints carefully to retrace where the pin dropped.',
      chall:'Three friends walk over to help search and nearly step right across the soft prints.',
      g:['Mark flags, measure with ruler, map trail','Walk gently beside the bed','Bingo! Right beside the watering tap sparkles the shiny mascot pin!','Mapped and measured trail cleanly'],
      m:['Eyeball boot size from standing up','Skip setting the ruler down','Hard to match tiny prints later without measurements.'],
      b:['Let everyone crisscross the dirt bed','Skip numbering print spots','Fresh tracks overlap the original path!','Overlapped original tracks'],
      midOk:'What a sparkly discovery! Everyone cheers the sharp careful mapping.', midBad:'Prints still look muddled—time to place number flags and measure cleanly.',
      ma:['Show how the grid map narrowed the search','Fast calm detective teamwork','High-fives around the bench!'], mb:['Attach a sturdy pin-keeper clasp','Stops future lost badges','Clever prevention!'],
      aft:'Clean muddy rulers neatly and file our happy case report.', repP:'We skipped recording the real size beside the print.',
      ra:['Place a ruler right next to the track','Exact size locked clearly!'], rb:['Draw zigzag tread details neatly','Matches the gardener’s path in seconds!'],
      ref:['Why do scientists put a ruler next to clues in photos?','How did staying off the soft soil protect the mystery?'] }
  ];

  if (global.KIDVENTURE_SCENARIO_BUILDER) {
    global.KIDVENTURE_SCENARIO_BUILDER.registerScenarioPack(RAW.map(expand));
  }
})(typeof window !== 'undefined' ? window : globalThis);
;

