// Shared helper: signs Hoot's lines so api/voice.js only speaks text that already passed our safety checks
var crypto = require('crypto');

// A signed line can be turned into audio for 7 days, so Leda still reads a game that is played or resumed later
var VOICE_TOKEN_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;

// Longest line Hoot is allowed to say (keeps audio short and cheap)
var MAX_VOICE_LINE_LENGTH = 300;

// Most lines we sign for one game
var MAX_VOICE_LINES = 120;

// Parts of the AI's game JSON that Hoot says out loud
var SPOKEN_KEYS = ['say', 'ask', 'praise', 'finale', 'objective', 'text', 'makeItHarder'];

// Hoot's fixed show lines. They never come from the AI, so they need no signature.
// Keep this list exactly the same as HOOT_FIXED_LINES, HOOT_FIXED_LINES_AR, HOOT_LAB_LINES and the warm-ups in adventures.js.
// (The Big Lab's lines are added just below the list, from lab-hq-lines.js.)
var FIXED_LINES = [
  "Great job!",
  "Nice moves! You've got it!",
  "Wow, look at you go!",
  "Super! Keep it up!",
  "عمل رائع!",
  "حركات جميلة! أحسنتم!",
  "واو! رائع جدًا!",
  "Welcome back, inventor! Let's keep going.",
  "Next team, your turn to sketch!",
  "One team is finished! Keep building!",
  "Both teams are done! Time for the battle test!",
  "Who's playing today? Just you, or a whole group of friends?",
  "Hoo-hoo! Who's ready to play? Pick your players and your animals!",
  "Let's get ready to play! Owl Eyes on me!",
  "Hoo-hoo! Welcome to the show! Are you ready? Let's go!",
  "Lights, camera, play time! Owl Eyes on me!",
  "Yay, you're here! Let's get this game started!",
  "{player}, it's your turn! Hoo-hoo, ready? Yalla!",
  "Ooh, {player}, you're up! Show me what you've got!",
  "Next up... {player}! Let's go, go, go!",
  "{player}, this turn is all yours! Yalla!",
  "Drum roll, please... it's {player}'s turn!",
  "Hoo-hoo! {player}, your moment to shine!",
  "Ready, steady... go, {player}!",
  "All eyes on {player}! You can do it!",
  "Did {player} do it? Tap a button to tell me!",
  "Wing high-five! That's a point for {player}!",
  "Hoo-ray! {player} hops closer to the trophy!",
  "Amazing, {player}! One more point for you!",
  "Wow, wow, wow! Super job, {player}!",
  "Yes! {player} climbs up one more step!",
  "Fantastic, {player}! Up, up you go!",
  "Hoo-hoo! Brilliant move, {player}!",
  "You nailed it, {player}! One more point!",
  "Oops! That's okay. Owls always try again!",
  "So close! You'll get it next time!",
  "Aww, almost! Every try makes you better!",
  "No worries! Even owls need a few tries!",
  "Not this time, but you're getting closer!",
  "Whoopsie! Shake it off and try again!",
  "That was a brave try! Next time for sure!",
  "Hmm, almost had it! Keep going!",
  "We have a winner! Hoo-hoo-hooray for {player}!",
  "Trophy time! {player} wins the game! Hoo-ray!",
  "Yay! {player} made it to the top! What a champion!",
  "Hip, hip, hooray! {player} wins! Wing high-fives for everyone!",
  "Confetti time! {player} is the winner!",
  "Let's try it once together! It's just practice, so no points yet!",
  "Practice round! Let's try it together first. No points yet!",
  "First, a little practice! Watch and try it with me!",
  "Great practice! Now let's play for real! Yalla!",
  "You've got it! Now it's time for the real game!",
  "Practice done! Let's play for points! Yalla!",
  "Ding, ding! Time's up! No point this time. Tap Missed It!",
  "Time's up! So close! Tap Missed It, and try again next time!",
  "Whoa, time's up! No point this turn. Tap Missed It!",
  "Beep, beep! Time's up! Tap Missed It, and get ready for another try!",
  "One more thing from your photo! Put it on the floor. That is your start spot!",
  "Do it before the time runs out, and you get 1 point!",
  "Go play with your real things! Then tap a button to tell me how it went!",
  "Time to play for real! Come back and tap to tell me what happened!",
  "Off you go! Play with your things, then tap a button for me!",
  "Your turn to play for real! Tap a button when you're done!",
  "Go, go, go! Play it for real, then tell me how it went!",
  "Put the screen down and play! I'll wait right here!",
  "Two in a row, {player}! You're on a roll!",
  "Ooh, two points in a row! Keep it up, {player}!",
  "Double point streak! Look at {player} go!",
  "{player} is on fire! Two in a row!",
  "Three in a row! {player} is unstoppable!",
  "Wow! A super streak for {player}!",
  "Rainbow streak! {player} keeps on winning points!",
  "Hoo-hoo! {player} can't be stopped!",
  "Three in a row! {player} gets a streak shield!",
  "Super streak! {player} earns a shiny shield!",
  "Phew! The streak shield keeps {player} safe this time!",
  "Shield power! {player} stays right where they are!",
  "Whoops! {player} slides down one step. You can climb back up!",
  "Wheee! Down one step, {player}. Let's climb again!",
  "Uh-oh, a little slide for {player}! Try again next turn!",
  "Easy mode! Nice and relaxed. Let's have fun!",
  "We're playing easy mode! Take your time and enjoy!",
  "Medium mode! A little tricky, but you can do it!",
  "We're playing medium mode! Ready for a challenge?",
  "Hard mode! Ooh, brave explorers! If you miss, you slide down a step!",
  "Hard mode, wow! Miss a turn and you slide down. Be careful!",
  "Yaaay! Hooray!",
  "Yay, yay, yay!",
  "Woo-hoo! Yaaay!",
  "Award time! Everybody gets a badge today!",
  "And now, the awards! Everyone was amazing!",
  "Badge time! Let's cheer for every player!",
  "Award time! You earned a badge today!",
  "And now, your award! You were amazing!",
  "Badge time! Let's cheer for you!",
  "Want a new game with the same things? Tap Try This Next!",
  "I have another idea for your things! Tap Try This Next!",
  "مَن سيلعب اليوم؟ أنت وحدك، أم مع مجموعة من الأصدقاء؟",
  "هوو هوو! مَن مستعد للعب؟ اختاروا اللاعبين والحيوانات!",
  "هيا نستعد للعب! عيون البومة عليّ!",
  "هوو هوو! أهلًا بكم في العرض! هل أنتم مستعدون؟ هيا بنا!",
  "أضواء، كاميرا، وقت اللعب!",
  "رائع، أنتم هنا! لنبدأ اللعبة!",
  "{player}، جاء دورك! هوو هوو، مستعد؟ يلا!",
  "{player}، دورك الآن! أرنا ما لديك!",
  "التالي هو... {player}! هيا، هيا، هيا!",
  "{player}، هذا الدور كله لك! يلا!",
  "قرع الطبول من فضلكم... إنه دور {player}!",
  "كل العيون على {player}! تستطيع فعلها!",
  "هل نجح {player}؟ اضغط زرًا وأخبرني!",
  "{player} يحصل على نقطة! كفّ عالٍ بالجناح!",
  "هوراي! {player} يقترب من الكأس!",
  "{player}، رائع! نقطة أخرى لك!",
  "واو، واو، واو! {player}، عمل رائع!",
  "نعم! {player} يصعد خطوة أخرى!",
  "{player}، مذهل! إلى الأعلى!",
  "أوبس! لا بأس. البوم يحاول دائمًا من جديد!",
  "كدت تنجح! في المرة القادمة بالتأكيد!",
  "تقريبًا! كل محاولة تجعلك أفضل!",
  "لا تقلق! حتى البوم يحتاج إلى عدة محاولات!",
  "ليس هذه المرة، لكنك تقترب!",
  "كانت محاولة شجاعة! استمر!",
  "{player} هو الفائز! هوو هوو هوراي!",
  "وقت الكأس! {player} يفوز باللعبة!",
  "ياي! {player} وصل إلى القمة! يا له من بطل!",
  "هيب هيب هوراي! {player} يفوز!",
  "لنجرّبها معًا مرة واحدة! إنها مجرد تجربة، لا نقاط بعد!",
  "جولة تدريب! لنجرّب معًا أولًا، بلا نقاط!",
  "تدريب رائع! الآن لنلعب بجد! يلا!",
  "فهمتها! حان وقت اللعبة الحقيقية!",
  "دينغ دينغ! انتهى الوقت! لا نقطة هذه المرة. حاول في الدور القادم!",
  "انتهى الوقت! كدت تنجح! حاول مرة أخرى في الدور القادم!",
  "بيب بيب! انتهى الوقت! استعد لمحاولة جديدة!",
  "بقي شيء من صورتك! ضعه على الأرض. هنا تبدأ!",
  "افعلها قبل انتهاء الوقت لتحصل على نقطة!",
  "اذهب والعب بأغراضك الحقيقية! ثم اضغط زرًا وأخبرني!",
  "حان وقت اللعب الحقيقي! عُد واضغط زرًا لتخبرني!",
  "ضع الشاشة جانبًا والعب! سأنتظرك هنا!",
  "هيا، هيا! العبها بجد، ثم أخبرني كيف جرت!",
  "{player}، نقطتان متتاليتان! أنت رائع!",
  "{player} مشتعل! نقطتان على التوالي!",
  "سلسلة مزدوجة! انظروا إلى {player}!",
  "ثلاث نقاط متتالية! لا أحد يوقف {player}!",
  "واو! {player} في سلسلة خارقة!",
  "سلسلة قوس قزح! {player} يواصل الفوز!",
  "ثلاث على التوالي! {player} يحصل على درع السلسلة!",
  "سلسلة خارقة! {player} يربح درعًا لامعًا!",
  "فيو! درع السلسلة يحمي {player} هذه المرة!",
  "قوة الدرع! {player} يبقى في مكانه!",
  "أوبس! {player} ينزلق خطوة إلى الأسفل. تستطيع الصعود من جديد!",
  "{player} ينزل خطوة. لنصعد من جديد!",
  "انزلاقة صغيرة! {player}، حاول في الدور القادم!",
  "المستوى السهل! بهدوء ومرح. لنستمتع!",
  "نلعب المستوى السهل! خذوا وقتكم واستمتعوا!",
  "المستوى المتوسط! صعب قليلًا، لكنكم تستطيعون!",
  "نلعب المستوى المتوسط! مستعدون للتحدي؟",
  "المستوى الصعب! يا لكم من أبطال شجعان! إذا أخطأت، تنزل خطوة!",
  "المستوى الصعب، واو! مَن يخطئ ينزل خطوة. انتبهوا!",
  "يااااي! هوراي!",
  "ياي، ياي، ياي!",
  "ووهوو! يااااي!",
  "وقت الجوائز! كل واحد يحصل على شارة اليوم!",
  "والآن، الجوائز! الجميع كانوا رائعين!",
  "وقت الجوائز! لقد ربحت شارة اليوم!",
  "والآن، جائزتك! كنت رائعًا!",
  "وقت الشارات! لنصفق لك!",
  "هل تريد لعبة جديدة بنفس الأغراض؟ اضغط جرّب التالية!",
  "عندي فكرة أخرى لأغراضك! اضغط جرّب التالية!",
  "Hoo-hoo! A new client needs you, inventor!",
  "Ding dong! Someone needs a clever inventor!",
  "Flip your secret materials!",
  "Real inventors build with what they have.",
  "Draw it before you build it!",
  "Sketch your idea first. Arrows show your thinking!",
  "Build time, inventor! Have fun!",
  "Let's build! Take your time.",
  "Halfway there! Try one quick test.",
  "Halfway! Tests find weak spots.",
  "Time's up! Let's test it!",
  "Test time! Try it 5 times.",
  "Let's test it! 5 tries.",
  "It worked! Hoo-hoo!",
  "Yes! Great try!",
  "Wow, it held!",
  "Oops! Now you know the weak spot.",
  "That's okay! Inventors learn from this.",
  "Hmm! What could make it stronger?",
  "You hit the target! Amazing!",
  "Fix the weak spot, then test again!",
  "Show me your invention!",
  "Drumroll, please!",
  "Twist card! Can your invention handle it?",
  "Mission complete! You did it!",
  "Hoo-hoo! Your client is so happy!",
  "New badge! Way to go!",
  "You ranked up, inventor!",
  "Two teams, one mission. Ready, set, build!",
  "What a battle! Give the winners a big cheer!",
  "And the trophy goes to... the winners! Hoo-ray!",
  "Ready, set, build! Who will finish first?",
  "Battle test! Take turns, 5 tries each.",
  "Everyone wins an award! Which idea would you borrow?",
  "Warm-up time! Stand up and flap your wings with me! One, two, three!",
  "Super wiggling! Now we're all warmed up!",
  "Warm-up time! Wiggle your fingers like happy little worms!",
  "Wiggly-wonderful!",
  "Warm-up time! Stretch up tall like a giraffe, then curl up small like a mouse!",
  "Big and small, you did it all!",
  "Warm-up time! March in place like a band. Left, right, left, right!",
  "What a super parade!",
  "Warm-up time! Spin your arms like a windmill, round and round!",
  "Whoosh! Great spinning!",
  "Warm-up time! Tiptoe in place like a sneaky owl. Shh!",
  "So sneaky! I didn't hear a thing!",
  "Warm-up time! Shake your hands, shake your feet, shake your whole body!",
  "Shake-tastic! You're ready!",
  "وقت الإحماء! قف ورفرف بجناحيك معي! واحد، اثنان، ثلاثة!",
  "تحريك رائع! الآن نحن مستعدون!",
  "وقت الإحماء! حرّك أصابعك مثل ديدان سعيدة!",
  "رائع جدًا!",
  "وقت الإحماء! تمدّد عاليًا مثل الزرافة، ثم انكمش صغيرًا مثل الفأر!",
  "كبير وصغير، أحسنت!",
  "وقت الإحماء! سِر في مكانك مثل الفرقة. يمين، يسار، يمين، يسار!",
  "يا له من استعراض رائع!",
  "وقت الإحماء! لفّ ذراعيك مثل طاحونة الهواء!",
  "ووش! دوران رائع!",
  "وقت الإحماء! امشِ على أطراف أصابعك مثل بومة متسللة. شششش!",
  "متسلل جدًا! لم أسمع شيئًا!",
  "وقت الإحماء! هزّ يديك، هزّ قدميك، هزّ جسمك كله!",
  "هزّ رائع! أنت مستعد!",
  "Ooh, brave dare! Get it right for two big points, or miss and lose one!",
  "Whoa, super dare! Get it right for two big points, or miss and drop two!",
  "Mega dare! Get it right for two big points, or miss and drop back down!",
  "Safe mode is back! Get it right for one point!",
  "Bonus twist! Use only one hand for your whole turn!",
  "Bonus twist! Swap hands! Use your other hand this time!",
  "Bonus twist! Hum a happy song for your whole turn!",
  "Bonus twist! Flap your wings like Hoot three times before you go!",
  "Bonus twist! Stand on your tiptoes for your whole turn!",
  "Bonus twist! Count down from five out loud before you go!",
  "Bonus twist! Freeze like a statue for three seconds after your move!",
  "Bonus twist! Say your plan out loud first, then try it!",
  "Bonus twist! Take one big step back from your spot!",
  "Bonus twist! Close your eyes for three seconds, then make your move!",
  "Bonus twist! Stand on one foot for your whole turn!",
  "Bonus twist! Try to finish in half the time!",
  "Bonus twist! Look away for five seconds, then try from memory!",
  "Bonus twist! Guess out loud how many seconds it will take first!",
  "Bonus twist! Play this whole turn super quiet, with no words!",
  "Bonus twist! Now do one move backwards at the end!",
  "Bonus twist! Move in slow motion, then hold still for three seconds!",
  "Bonus twist! Guess your time first, then try to beat your guess!",
  "Bonus twist! Look for four seconds, close your eyes, and give it a try!",
  "Bonus twist! Finish in two fewer tries or touches than before!",
  "Bonus twist! Play the steps backwards, from last to first!",
  "Bonus twist! Try it ten seconds faster, without wobbling!",
  "Bonus twist! Big kids take one giant step back; little kids take one baby step back!",
  "Bonus twist! Call out your guess first. You only score if you get close!",
  "Bonus twist! Zero wobbles! If it falls twice, start the step again!",
  "Bonus twist! Say the steps backwards before you start!",
  "Bonus twist! Do your whole move up on your tiptoes!"
];


// Hoot always uses the Leda voice.
var HOOT_VOICES = ['Leda'];

function isHootVoice(name) {
  return HOOT_VOICES.indexOf(name) !== -1;
}

// The only names that can replace {player} when Hoot speaks (nicknames are never sent)
var PLAYER_LABELS = [
  "Player 1",
  "Player 2",
  "Player 3",
  "Player 4",
  "Player 5",
  "Player 6",
  "Player 7",
  "Player 8",
  "Team 1",
  "Team 2",
  "Team 3",
  "Team 4",
  "Superstar",
  "Champ",
  "Little Explorer",
  "Smarty",
  "Sunshine",
  "Rockstar",
  "Buddy",
  "Brave Builder",
  "Clever Cookie",
  "Shooting Star",
  "Explorers",
  "Friends",
  "Superstars",
  "Champs",
  "اللاعب 1",
  "اللاعب 2",
  "اللاعب 3",
  "اللاعب 4",
  "اللاعب 5",
  "اللاعب 6",
  "اللاعب 7",
  "اللاعب 8",
  "الفريق 1",
  "الفريق 2",
  "الفريق 3",
  "الفريق 4",
  "بطلنا",
  "نجمنا",
  "مستكشفنا الصغير",
  "عبقرينا",
  "شمسنا",
  "صديقنا",
  "فناننا",
  "بانينا الشجاع",
  "نجمتنا",
  "بطلتنا",
  "أبطالنا",
  "أصدقائي",
  "نجومنا",
  "مستكشفينا"
];

function getSigningSecret() {
  var secret = process.env.VOICE_SIGNING_SECRET;
  if (!secret || secret.length < 32) {
    return '';
  }
  return secret;
}

function isFixedLine(text) {
  return FIXED_LINES.indexOf(text) !== -1;
}

// Puts a safe player label where {player} is written
function fillPlayer(text, playerLabel) {
  var label = PLAYER_LABELS.indexOf(playerLabel) !== -1 ? playerLabel : 'Superstar';
  return String(text).replace(/\{player\}/g, label);
}

// Makes the HMAC for one line, tied to the logged-in user and an expiry time
function makeSignature(secret, userId, expiresAt, text) {
  return crypto
    .createHmac('sha256', secret)
    .update(String(userId) + '|' + String(expiresAt) + '|' + String(text))
    .digest('hex');
}

// Returns a token like "1767225600000.ab12..." or '' if voice is not configured
function signVoiceLine(userId, text, nowMs) {
  var secret = getSigningSecret();
  if (!secret || !userId || typeof text !== 'string') {
    return '';
  }
  if (!text.trim() || text.length > MAX_VOICE_LINE_LENGTH) {
    return '';
  }
  var expiresAt = (nowMs || Date.now()) + VOICE_TOKEN_LIFETIME_MS;
  return expiresAt + '.' + makeSignature(secret, userId, expiresAt, text);
}

// Checks that a token was made by us, for this user, for this exact text, and has not expired
function checkVoiceToken(userId, text, token, nowMs) {
  var secret = getSigningSecret();
  if (!secret || !userId || typeof text !== 'string' || typeof token !== 'string') {
    return false;
  }
  if (!text.trim() || text.length > MAX_VOICE_LINE_LENGTH) {
    return false;
  }

  var dotIndex = token.indexOf('.');
  if (dotIndex <= 0) {
    return false;
  }
  var expiresAt = Number(token.slice(0, dotIndex));
  var givenSignature = token.slice(dotIndex + 1);
  if (!isFinite(expiresAt) || expiresAt < (nowMs || Date.now())) {
    return false;
  }
  if (!/^[0-9a-f]{64}$/.test(givenSignature)) {
    return false;
  }

  var expectedSignature = makeSignature(secret, userId, expiresAt, text);
  return crypto.timingSafeEqual(Buffer.from(givenSignature, 'hex'), Buffer.from(expectedSignature, 'hex'));
}

// Collects every spoken line ("say", "ask", "praise", "finale", "objective", "text", "makeItHarder") anywhere in the game JSON
function collectSpokenLines(value, found, depth) {
  if (!value || typeof value !== 'object' || depth > 6 || found.length >= MAX_VOICE_LINES) {
    return;
  }
  var keys = Object.keys(value);
  for (var i = 0; i < keys.length; i++) {
    var item = value[keys[i]];
    if (typeof item === 'string' && SPOKEN_KEYS.indexOf(keys[i]) !== -1) {
      var trimmed = item.trim();
      if (trimmed && found.indexOf(trimmed) === -1 && found.length < MAX_VOICE_LINES) {
        found.push(trimmed);
      }
    } else if (item && typeof item === 'object') {
      collectSpokenLines(item, found, depth + 1);
    }
  }
}

// The same small word swaps as soloizeHootLine() in game-inventor.html (for a child playing alone)
function soloizeLine(text) {
  return String(text || '')
    .replace(/\bthe leader\b/gi, 'you')
    .replace(/\banother player\b/gi, 'your target')
    .replace(/\bthe other players\b/gi, 'you')
    .replace(/\bother players\b/gi, 'you')
    .trim();
}

// Lines the page says together as one recording ("say" + "ask", "praise" + "ask"), and the lines for a child playing
// alone. One recording instead of two or three uses much less of Google's daily limit.
function collectJoinedLines(parsed, found) {
  if (!parsed || typeof parsed !== 'object') return;
  function add(text) {
    var line = typeof text === 'string' ? text.trim() : '';
    if (line && line.length <= MAX_VOICE_LINE_LENGTH && found.indexOf(line) === -1 && found.length < MAX_VOICE_LINES) found.push(line);
  }
  function addWithAsk(line, ask) {
    if (typeof line !== 'string' || !line.trim()) return;
    if (typeof ask === 'string' && ask.trim()) add(line.trim() + ' ' + ask.trim());
    add(line);
  }
  addWithAsk(parsed.praise, parsed.ask);
  var solo = Array.isArray(parsed.soloTurn) ? parsed.soloTurn : [];
  ['setup', 'turn'].forEach(function (group) {
    (Array.isArray(parsed[group]) ? parsed[group] : []).slice(0, 6).forEach(function (step, i) {
      var hoot = step && step.hoot && typeof step.hoot === 'object' ? step.hoot : {};
      var say = hoot.say || (step && step.text);
      addWithAsk(say, hoot.ask);
      addWithAsk(soloizeLine(say), hoot.ask);
      if (group === 'turn') addWithAsk(solo[i], hoot.ask);
    });
  });
  solo.slice(0, 6).forEach(add);
}

// Finds Hoot's lines in the AI's JSON reply and signs each one.
// Returns { "line text": "token", ... } so the page can look a token up by its text.
function signHootLines(userId, aiText) {
  if (!getSigningSecret()) {
    return {};
  }
  var parsed = null;
  try {
    var firstBrace = aiText.indexOf('{');
    var lastBrace = aiText.lastIndexOf('}');
    parsed = JSON.parse(firstBrace !== -1 && lastBrace > firstBrace ? aiText.slice(firstBrace, lastBrace + 1) : aiText);
  } catch (error) {
    return {};
  }

  var lines = [];
  collectJoinedLines(parsed, lines);
  collectSpokenLines(parsed, lines, 0);

  var tokens = {};
  for (var i = 0; i < lines.length; i++) {
    var token = signVoiceLine(userId, lines[i]);
    if (token) {
      tokens[lines[i]] = token;
    }
  }
  return tokens;
}

module.exports = {
  signVoiceLine: signVoiceLine,
  checkVoiceToken: checkVoiceToken,
  signHootLines: signHootLines,
  isFixedLine: isFixedLine,
  fillPlayer: fillPlayer,
  FIXED_LINES: FIXED_LINES,
  PLAYER_LABELS: PLAYER_LABELS,
  HOOT_VOICES: HOOT_VOICES,
  isHootVoice: isHootVoice,
  MAX_VOICE_LINE_LENGTH: MAX_VOICE_LINE_LENGTH
};
